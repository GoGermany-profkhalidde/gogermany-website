import {
  Timestamp,
  collection,
  deleteDoc,
  doc,
  getDocs,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore';
import { DEFAULT_EXCLUSIVE_OFFERS } from '../data/ausbildungMarokkoData';
import { OperationType, auth, db, handleFirestoreError } from '../firebase';
import type {
  AusbildungSector,
  ExclusiveOfferItem,
  ExclusiveOfferProgramType,
  SavedFavoriteItem,
} from '../types/ausbildungMarokko';
import type { CareerPresetId } from '../types/careerStudio';
import {
  isSafeHttpsUrl,
  parseFavoritesJson,
  sortExclusiveOffers,
} from './ausbildungMarokkoLogic';

const COLLECTION_NAME = 'ausbildung_marokko_offers';
const FAVORITES_STORAGE_KEY = 'gogermany_ausbildung_marokko_favorites_v1';
const EXCLUSIVE_CACHE_KEY = 'gogermany_ausbildung_marokko_exclusive_v1';

// ---------------------------------------------------------------------------
// Personal Merkliste & 4-Stage Bewerbungs-Tracker (LocalStorage)
// ---------------------------------------------------------------------------

export function loadSavedFavorites(): SavedFavoriteItem[] {
  if (typeof window === 'undefined') return [];
  try {
    return parseFavoritesJson(window.localStorage.getItem(FAVORITES_STORAGE_KEY));
  } catch {
    return [];
  }
}

export function saveSavedFavorites(items: SavedFavoriteItem[]): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(items));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

// ---------------------------------------------------------------------------
// Prof. Khalid's Exklusiv-Board (Firestore + LocalStorage cache + Default Seed)
// ---------------------------------------------------------------------------

function readCachedExclusiveOffers(): ExclusiveOfferItem[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(EXCLUSIVE_CACHE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is ExclusiveOfferItem =>
        Boolean(item) &&
        typeof item === 'object' &&
        typeof (item as ExclusiveOfferItem).id === 'string' &&
        typeof (item as ExclusiveOfferItem).title === 'string' &&
        isSafeHttpsUrl((item as ExclusiveOfferItem).applyUrl)
    );
  } catch {
    return [];
  }
}

function writeCachedExclusiveOffers(items: ExclusiveOfferItem[]): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(EXCLUSIVE_CACHE_KEY, JSON.stringify(items));
  } catch {
    // Ignore storage errors gracefully
  }
}

function toIsoString(val: unknown): string {
  if (val instanceof Timestamp) {
    return val.toDate().toISOString();
  }
  if (typeof val === 'string' && val.length >= 10) {
    return val;
  }
  return new Date().toISOString();
}

function mapDocToExclusiveOffer(
  id: string,
  data: Record<string, unknown>
): ExclusiveOfferItem | null {
  const applyUrl = typeof data.applyUrl === 'string' ? data.applyUrl : '';
  if (!isSafeHttpsUrl(applyUrl)) return null;

  const validSectors: Exclude<AusbildungSector, 'all'>[] = [
    'pflege',
    'hotel_gastro',
    'handwerk_technik',
    'logistik_transport',
    'handel_baeckerei',
  ];
  const sector = validSectors.includes(data.sector as Exclude<AusbildungSector, 'all'>)
    ? (data.sector as Exclude<AusbildungSector, 'all'>)
    : 'pflege';

  const validLevels: ExclusiveOfferItem['minLevel'][] = [
    'A2 (Vorbereitung)',
    'B1',
    'B1 / B2',
    'B2',
  ];
  const minLevel = validLevels.includes(data.minLevel as ExclusiveOfferItem['minLevel'])
    ? (data.minLevel as ExclusiveOfferItem['minLevel'])
    : 'B1';

  const validPrograms: ExclusiveOfferProgramType[] = [
    'Direktpartner',
    'GIZ / THAMM Marokko',
    'Klinikverbund',
    'Hotellerie-Recruiting',
    'Handwerk & Technik',
  ];
  const programType = validPrograms.includes(data.programType as ExclusiveOfferProgramType)
    ? (data.programType as ExclusiveOfferProgramType)
    : 'Direktpartner';

  const validPresets: CareerPresetId[] = [
    'pflege',
    'hotellerie',
    'technik',
    'studium',
    'fachkraft',
  ];
  const studioPresetId = validPresets.includes(data.studioPresetId as CareerPresetId)
    ? (data.studioPresetId as CareerPresetId)
    : 'pflege';

  return {
    id,
    title: typeof data.title === 'string' ? data.title : 'Ausbildungsplatz',
    titleAr: typeof data.titleAr === 'string' ? data.titleAr : '',
    employer: typeof data.employer === 'string' ? data.employer : 'Partnerbetrieb',
    location: typeof data.location === 'string' ? data.location : 'Deutschland',
    sector,
    minLevel,
    salaryInfo: typeof data.salaryInfo === 'string' ? data.salaryInfo : '',
    programType,
    benefits: Array.isArray(data.benefits)
      ? data.benefits.filter((b): b is string => typeof b === 'string').slice(0, 8)
      : [],
    summaryDe: typeof data.summaryDe === 'string' ? data.summaryDe : '',
    summaryAr: typeof data.summaryAr === 'string' ? data.summaryAr : '',
    applyUrl,
    isTopRecommendation: Boolean(data.isTopRecommendation),
    published: data.published !== false,
    professionForStudio:
      typeof data.professionForStudio === 'string' && data.professionForStudio.trim()
        ? data.professionForStudio
        : 'Pflegefachmann / Pflegefachfrau',
    studioPresetId,
    createdAtIso: toIsoString(data.createdAt),
    updatedAtIso: toIsoString(data.updatedAt),
  };
}

/**
 * Loads Prof. Khalid's Exklusiv-Board offers from Firestore (with LocalStorage fallback
 * and curated default seed offers so visitors always see rich, current Morocco programs).
 */
export async function listExclusiveOffers(isAdmin: boolean): Promise<ExclusiveOfferItem[]> {
  try {
    const colRef = collection(db, COLLECTION_NAME);
    // Visitors MUST filter by published == true to satisfy hardened Firestore allow list rules
    const q = isAdmin ? query(colRef) : query(colRef, where('published', '==', true));
    const snapshot = await getDocs(q);
    const firestoreItems: ExclusiveOfferItem[] = [];
    snapshot.forEach((docSnap) => {
      const mapped = mapDocToExclusiveOffer(
        docSnap.id,
        docSnap.data() as Record<string, unknown>
      );
      if (mapped) {
        firestoreItems.push(mapped);
      }
    });

    if (firestoreItems.length > 0) {
      const sorted = sortExclusiveOffers(firestoreItems);
      writeCachedExclusiveOffers(sorted);
      return sorted;
    }

    const cached = readCachedExclusiveOffers();
    if (cached.length > 0) {
      return sortExclusiveOffers(cached);
    }
    return sortExclusiveOffers(DEFAULT_EXCLUSIVE_OFFERS);
  } catch {
    const cached = readCachedExclusiveOffers();
    if (cached.length > 0) {
      return sortExclusiveOffers(cached);
    }
    return sortExclusiveOffers(DEFAULT_EXCLUSIVE_OFFERS);
  }
}

/**
 * Generates a Firestore-safe document ID matching ^[a-zA-Z0-9_\-]+$
 */
export function generateExclusiveOfferId(): string {
  const stamp = Date.now().toString(36);
  const rand = Math.random().toString(36).slice(2, 8);
  return `offer_${stamp}_${rand}`;
}

/**
 * Creates or updates an exclusive offer in Firestore (admin-only) and updates local cache.
 */
export async function persistExclusiveOffer(
  offer: ExclusiveOfferItem,
  isNew: boolean
): Promise<{ savedToCloud: boolean; offer: ExclusiveOfferItem }> {
  const nowIso = new Date().toISOString();
  const normalized: ExclusiveOfferItem = {
    ...offer,
    title: offer.title.trim().slice(0, 180),
    titleAr: offer.titleAr.trim().slice(0, 200),
    employer: offer.employer.trim().slice(0, 140),
    location: offer.location.trim().slice(0, 140),
    salaryInfo: offer.salaryInfo.trim().slice(0, 140),
    summaryDe: offer.summaryDe.trim().slice(0, 1200),
    summaryAr: offer.summaryAr.trim().slice(0, 1200),
    applyUrl: offer.applyUrl.trim().slice(0, 600),
    benefits: offer.benefits
      .map((b) => b.trim())
      .filter(Boolean)
      .slice(0, 8),
    professionForStudio: offer.professionForStudio.trim().slice(0, 140) || offer.title.trim().slice(0, 140),
    createdAtIso: isNew ? nowIso : offer.createdAtIso || nowIso,
    updatedAtIso: nowIso,
  };

  // Always update local cache immediately so UI feels snappy
  const currentCache = readCachedExclusiveOffers();
  const baseList = currentCache.length > 0 ? currentCache : DEFAULT_EXCLUSIVE_OFFERS;
  const nextLocal = sortExclusiveOffers([
    normalized,
    ...baseList.filter((item) => item.id !== normalized.id),
  ]);
  writeCachedExclusiveOffers(nextLocal);

  const uid = auth.currentUser?.uid;
  if (!uid) {
    return { savedToCloud: false, offer: normalized };
  }

  const docRef = doc(db, COLLECTION_NAME, normalized.id);
  const docPath = `${COLLECTION_NAME}/${normalized.id}`;

  try {
    if (isNew) {
      await setDoc(docRef, {
        id: normalized.id,
        title: normalized.title,
        titleAr: normalized.titleAr,
        employer: normalized.employer,
        location: normalized.location,
        sector: normalized.sector,
        minLevel: normalized.minLevel,
        salaryInfo: normalized.salaryInfo,
        programType: normalized.programType,
        benefits: normalized.benefits,
        summaryDe: normalized.summaryDe,
        summaryAr: normalized.summaryAr,
        applyUrl: normalized.applyUrl,
        isTopRecommendation: normalized.isTopRecommendation,
        published: normalized.published,
        professionForStudio: normalized.professionForStudio,
        studioPresetId: normalized.studioPresetId,
        createdByUid: uid,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } else {
      await updateDoc(docRef, {
        title: normalized.title,
        titleAr: normalized.titleAr,
        employer: normalized.employer,
        location: normalized.location,
        sector: normalized.sector,
        minLevel: normalized.minLevel,
        salaryInfo: normalized.salaryInfo,
        programType: normalized.programType,
        benefits: normalized.benefits,
        summaryDe: normalized.summaryDe,
        summaryAr: normalized.summaryAr,
        applyUrl: normalized.applyUrl,
        isTopRecommendation: normalized.isTopRecommendation,
        published: normalized.published,
        professionForStudio: normalized.professionForStudio,
        studioPresetId: normalized.studioPresetId,
        updatedAt: serverTimestamp(),
      });
    }
    return { savedToCloud: true, offer: normalized };
  } catch (err) {
    // If document did not exist in Firestore yet (e.g., editing a default seed offer), create it cleanly
    if (!isNew) {
      try {
        await setDoc(docRef, {
          id: normalized.id,
          title: normalized.title,
          titleAr: normalized.titleAr,
          employer: normalized.employer,
          location: normalized.location,
          sector: normalized.sector,
          minLevel: normalized.minLevel,
          salaryInfo: normalized.salaryInfo,
          programType: normalized.programType,
          benefits: normalized.benefits,
          summaryDe: normalized.summaryDe,
          summaryAr: normalized.summaryAr,
          applyUrl: normalized.applyUrl,
          isTopRecommendation: normalized.isTopRecommendation,
          published: normalized.published,
          professionForStudio: normalized.professionForStudio,
          studioPresetId: normalized.studioPresetId,
          createdByUid: uid,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
        return { savedToCloud: true, offer: normalized };
      } catch (createErr) {
        handleFirestoreError(createErr, OperationType.CREATE, docPath);
      }
    }
    handleFirestoreError(err, isNew ? OperationType.CREATE : OperationType.UPDATE, docPath);
  }
}

/**
 * Deletes an exclusive offer from Firestore (admin-only) and removes it from local cache.
 */
export async function removeExclusiveOffer(offerId: string): Promise<void> {
  const currentCache = readCachedExclusiveOffers();
  if (currentCache.length > 0) {
    writeCachedExclusiveOffers(currentCache.filter((item) => item.id !== offerId));
  }

  if (!auth.currentUser?.uid) return;
  const docPath = `${COLLECTION_NAME}/${offerId}`;
  try {
    await deleteDoc(doc(db, COLLECTION_NAME, offerId));
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, docPath);
  }
}
