import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  type DocumentData,
} from 'firebase/firestore';
import {
  auth,
  db,
  handleFirestoreError,
  isFirestoreQuotaCircuitOpen,
  isFirestoreQuotaError,
  markFirestoreQuotaExhausted,
  OperationType,
} from '../firebase';
import { DEFAULT_TELC_BULLETINS } from '../data/telcDefaultBulletins';
import type { TelcBulletin, TelcBulletinInput } from '../types/telcBulletins';
import {
  deriveSourceHostLabel,
  isTelcBulletinPubliclyVisible,
  mergeTelcBulletins,
  sanitizeTelcBulletinInput,
  sortTelcBulletinsDesc,
  VALID_TELC_BULLETIN_CATEGORIES,
  VALID_TELC_BULLETIN_LEVEL_TAGS,
  VALID_TELC_BULLETIN_STATUSES,
  validateTelcBulletinInput,
} from './telcBulletinLogic';

export const TELC_BULLETINS_COLLECTION = 'telc_bulletins';
const TELC_BULLETINS_CACHE_KEY = 'gogermany_telc_bulletins_cache_v1';

function parseTelcBulletinDoc(id: string, data: DocumentData): TelcBulletin | null {
  const titleDe = typeof data.titleDe === 'string' ? data.titleDe.trim() : '';
  const standLabel = typeof data.standLabel === 'string' ? data.standLabel.trim() : '';
  const summaryDe = typeof data.summaryDe === 'string' ? data.summaryDe.trim() : '';
  const summaryAr = typeof data.summaryAr === 'string' ? data.summaryAr.trim() : '';
  const sourceUrl = typeof data.sourceUrl === 'string' ? data.sourceUrl.trim() : '';
  const sourceLabel = typeof data.sourceLabel === 'string' ? data.sourceLabel.trim() : '';
  const marokkoNote = typeof data.marokkoNote === 'string' ? data.marokkoNote.trim() : '';
  const sortDate = typeof data.sortDate === 'string' ? data.sortDate.trim() : '';

  if (!titleDe || !summaryDe || !sourceUrl.startsWith('https://')) {
    return null;
  }

  const category = VALID_TELC_BULLETIN_CATEGORIES.includes(data.category)
    ? data.category
    : 'termine-fristen';
  const levelTag = VALID_TELC_BULLETIN_LEVEL_TAGS.includes(data.levelTag)
    ? data.levelTag
    : 'B1 / B2';
  const status = VALID_TELC_BULLETIN_STATUSES.includes(data.status)
    ? data.status
    : 'entwurf';

  return {
    id,
    titleDe,
    standLabel: standLabel || '12/2026',
    category,
    levelTag,
    status,
    sourceUrl,
    sourceLabel: sourceLabel || deriveSourceHostLabel(sourceUrl, 'telc.net'),
    summaryDe,
    summaryAr,
    marokkoNote: marokkoNote || undefined,
    sortDate: sortDate || new Date().toISOString().slice(0, 10),
    isDefaultSeed: false,
    createdByUid: typeof data.createdByUid === 'string' ? data.createdByUid : undefined,
  };
}

export function loadCachedTelcBulletins(): TelcBulletin[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(TELC_BULLETINS_CACHE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is TelcBulletin =>
        Boolean(item) &&
        typeof item === 'object' &&
        typeof (item as TelcBulletin).id === 'string' &&
        typeof (item as TelcBulletin).titleDe === 'string' &&
        isTelcBulletinPubliclyVisible(item as TelcBulletin)
    );
  } catch {
    return [];
  }
}

function saveCachedTelcBulletins(bulletins: TelcBulletin[]): void {
  if (typeof window === 'undefined') return;
  try {
    const released = bulletins.filter((b) => isTelcBulletinPubliclyVisible(b));
    window.localStorage.setItem(TELC_BULLETINS_CACHE_KEY, JSON.stringify(released));
  } catch {
    // ignore storage quota errors
  }
}

/**
 * Fetches publicly released telc bulletins ('bestaetigt' or 'hinweis') from Firestore
 * and merges them with GoGermany's curated defaults. Drafts ('entwurf') are never returned.
 */
export async function fetchPublicTelcBulletins(): Promise<TelcBulletin[]> {
  const cachedRemote = loadCachedTelcBulletins();
  if (isFirestoreQuotaCircuitOpen()) {
    return mergeTelcBulletins(cachedRemote, DEFAULT_TELC_BULLETINS);
  }

  try {
    const q = query(
      collection(db, TELC_BULLETINS_COLLECTION),
      where('status', 'in', ['bestaetigt', 'hinweis']),
      limit(40)
    );
    const snap = await getDocs(q);
    const remote: TelcBulletin[] = [];
    snap.forEach((docSnap) => {
      const parsed = parseTelcBulletinDoc(docSnap.id, docSnap.data());
      if (parsed && isTelcBulletinPubliclyVisible(parsed)) {
        remote.push(parsed);
      }
    });
    saveCachedTelcBulletins(remote);
    return mergeTelcBulletins(remote, DEFAULT_TELC_BULLETINS);
  } catch (err) {
    if (isFirestoreQuotaError(err)) {
      markFirestoreQuotaExhausted();
    }
    return mergeTelcBulletins(cachedRemote, DEFAULT_TELC_BULLETINS);
  }
}

/**
 * Admin-only fetch for Prof. Khalid inside the Dozenten-Studio (includes 'entwurf' drafts).
 */
export async function fetchAdminTelcBulletins(): Promise<TelcBulletin[]> {
  if (isFirestoreQuotaCircuitOpen()) {
    return loadCachedTelcBulletins();
  }
  try {
    const q = query(collection(db, TELC_BULLETINS_COLLECTION), limit(100));
    const snap = await getDocs(q);
    const items: TelcBulletin[] = [];
    snap.forEach((docSnap) => {
      const parsed = parseTelcBulletinDoc(docSnap.id, docSnap.data());
      if (parsed) {
        items.push(parsed);
      }
    });
    const sorted = sortTelcBulletinsDesc(items);
    saveCachedTelcBulletins(sorted);
    return sorted;
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, TELC_BULLETINS_COLLECTION);
  }
}

function generateSafeTelcBulletinId(): string {
  const ts = Date.now().toString(36);
  const rand = Math.random().toString(36).slice(2, 8);
  return `telc-${ts}-${rand}`;
}

export async function saveTelcBulletin(
  rawInput: TelcBulletinInput,
  existingId?: string
): Promise<TelcBulletin> {
  const uid = auth.currentUser?.uid;
  if (!uid) {
    throw new Error('Bitte als Prof. Khalid anmelden, um telc-Meldungen zu speichern.');
  }

  const validation = validateTelcBulletinInput(rawInput);
  if (!validation.valid) {
    throw new Error(validation.errors[0] || 'Ungültige Eingaben für die telc-Meldung.');
  }

  const clean = sanitizeTelcBulletinInput(rawInput);
  const isUpdate = Boolean(existingId && existingId.trim().length > 0);
  const bulletinId = isUpdate ? existingId!.trim() : generateSafeTelcBulletinId();
  const docPath = `${TELC_BULLETINS_COLLECTION}/${bulletinId}`;
  const ref = doc(db, TELC_BULLETINS_COLLECTION, bulletinId);

  const marokkoNote = clean.marokkoNote ?? '';
  const sourceLabel = clean.sourceLabel || deriveSourceHostLabel(clean.sourceUrl, 'telc.net');
  const sortDate = clean.sortDate || new Date().toISOString().slice(0, 10);

  try {
    if (isUpdate) {
      await updateDoc(ref, {
        titleDe: clean.titleDe,
        standLabel: clean.standLabel,
        category: clean.category,
        levelTag: clean.levelTag,
        status: clean.status,
        sourceUrl: clean.sourceUrl,
        sourceLabel,
        summaryDe: clean.summaryDe,
        summaryAr: clean.summaryAr,
        marokkoNote,
        sortDate,
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(ref, {
        id: bulletinId,
        titleDe: clean.titleDe,
        standLabel: clean.standLabel,
        category: clean.category,
        levelTag: clean.levelTag,
        status: clean.status,
        sourceUrl: clean.sourceUrl,
        sourceLabel,
        summaryDe: clean.summaryDe,
        summaryAr: clean.summaryAr,
        marokkoNote,
        sortDate,
        createdByUid: uid,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }

    const saved: TelcBulletin = {
      id: bulletinId,
      titleDe: clean.titleDe,
      standLabel: clean.standLabel,
      category: clean.category,
      levelTag: clean.levelTag,
      status: clean.status,
      sourceUrl: clean.sourceUrl,
      sourceLabel,
      summaryDe: clean.summaryDe,
      summaryAr: clean.summaryAr,
      marokkoNote: marokkoNote || undefined,
      sortDate,
      isDefaultSeed: false,
      createdByUid: uid,
    };

    const cached = loadCachedTelcBulletins().filter((b) => b.id !== bulletinId);
    if (isTelcBulletinPubliclyVisible(saved)) {
      cached.push(saved);
    }
    saveCachedTelcBulletins(sortTelcBulletinsDesc(cached));

    return saved;
  } catch (err) {
    handleFirestoreError(
      err,
      isUpdate ? OperationType.UPDATE : OperationType.CREATE,
      docPath
    );
  }
}

export async function deleteTelcBulletin(bulletinId: string): Promise<void> {
  const cleanId = bulletinId.trim();
  if (!cleanId) return;
  const docPath = `${TELC_BULLETINS_COLLECTION}/${cleanId}`;
  try {
    await deleteDoc(doc(db, TELC_BULLETINS_COLLECTION, cleanId));
    const nextCache = loadCachedTelcBulletins().filter((b) => b.id !== cleanId);
    saveCachedTelcBulletins(nextCache);
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, docPath);
  }
}
