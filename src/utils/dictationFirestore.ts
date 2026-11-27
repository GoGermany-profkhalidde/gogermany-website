import {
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
import { auth, db, handleFirestoreError, OperationType } from '../firebase';
import type { DictationExercise, DictationLevel } from '../types/dictation';
import { deleteDictationCustomAudio, saveDictationCustomAudio } from './dictationAudioStore';
import { validateAndNormalizeDictation } from './dictationLogic';

const DICTATION_COLLECTION = 'dictation_exercises';
const LOCAL_CUSTOM_DICTATIONS_KEY = 'gogermany_custom_dictations_v1';

interface FirestoreDictationDoc {
  id: string;
  level: DictationLevel;
  titleDe: string;
  titleAr: string;
  published: boolean;
  payloadJson: string;
  createdByUid: string;
  createdAt?: { toDate?: () => Date } | string;
  updatedAt?: { toDate?: () => Date } | string;
}

function toIsoTimestamp(val: unknown): string {
  if (!val) return new Date().toISOString();
  if (typeof val === 'string') return val;
  if (typeof val === 'object' && val !== null && 'toDate' in val) {
    const fn = (val as { toDate?: () => Date }).toDate;
    if (typeof fn === 'function') return fn().toISOString();
  }
  return new Date().toISOString();
}

function parseDocToDictation(raw: FirestoreDictationDoc): DictationExercise | null {
  try {
    const parsed = JSON.parse(raw.payloadJson) as Record<string, unknown>;
    return validateAndNormalizeDictation(
      {
        ...parsed,
        id: raw.id,
        level: raw.level,
        titleDe: raw.titleDe,
        titleAr: raw.titleAr,
        published: Boolean(raw.published),
        source: 'custom',
        createdAt: toIsoTimestamp(raw.createdAt),
        updatedAt: toIsoTimestamp(raw.updatedAt),
      },
      {
        id: raw.id,
        level: raw.level,
        source: 'custom',
        published: Boolean(raw.published),
      }
    );
  } catch {
    return null;
  }
}

export function loadLocalCustomDictations(): DictationExercise[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(LOCAL_CUSTOM_DICTATIONS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter((item): item is Record<string, unknown> => Boolean(item && typeof item === 'object'))
      .map((item) =>
        validateAndNormalizeDictation(item, {
          source: 'custom',
          published: true,
        })
      );
  } catch {
    return [];
  }
}

function saveLocalCustomDictations(items: DictationExercise[]): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(LOCAL_CUSTOM_DICTATIONS_KEY, JSON.stringify(items.slice(0, 80)));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

function stripLargeAudioForLocalStorage(item: DictationExercise): DictationExercise {
  if (!item.customAudioDataUrl || item.customAudioDataUrl.length <= 24000) return item;
  return { ...item, customAudioDataUrl: undefined };
}

export function upsertLocalCustomDictation(item: DictationExercise): void {
  const existing = loadLocalCustomDictations();
  const next = [
    stripLargeAudioForLocalStorage(item),
    ...existing.filter((d) => d.id !== item.id),
  ];
  saveLocalCustomDictations(next);
}

export function removeLocalCustomDictation(dictationId: string): void {
  const existing = loadLocalCustomDictations();
  saveLocalCustomDictations(existing.filter((d) => d.id !== dictationId));
}

function mergeDictationLists(
  primary: DictationExercise[],
  fallback: DictationExercise[]
): DictationExercise[] {
  const map = new Map<string, DictationExercise>();
  for (const item of fallback) map.set(item.id, item);
  for (const item of primary) map.set(item.id, item);
  return Array.from(map.values()).sort((a, b) =>
    (b.updatedAt ?? b.createdAt ?? '').localeCompare(a.updatedAt ?? a.createdAt ?? '')
  );
}

export async function listPublishedCustomDictations(): Promise<DictationExercise[]> {
  const localPublished = loadLocalCustomDictations().filter((d) => d.published);
  try {
    const q = query(collection(db, DICTATION_COLLECTION), where('published', '==', true));
    const snap = await getDocs(q);
    const remote = snap.docs
      .map((d) => parseDocToDictation(d.data() as FirestoreDictationDoc))
      .filter((item): item is DictationExercise => item !== null);
    return mergeDictationLists(remote, localPublished);
  } catch {
    return localPublished;
  }
}

export async function listAllCustomDictationsAdmin(): Promise<DictationExercise[]> {
  const localAll = loadLocalCustomDictations();
  try {
    const snap = await getDocs(collection(db, DICTATION_COLLECTION));
    const remote = snap.docs
      .map((d) => parseDocToDictation(d.data() as FirestoreDictationDoc))
      .filter((item): item is DictationExercise => item !== null);
    return mergeDictationLists(remote, localAll);
  } catch {
    return localAll;
  }
}

export async function saveDictationExercise(
  dictation: DictationExercise,
  isNew: boolean
): Promise<{ dictation: DictationExercise; savedToCloud: boolean }> {
  const normalized = validateAndNormalizeDictation(
    dictation as unknown as Record<string, unknown>,
    {
      id: dictation.id,
      level: dictation.level,
      source: 'custom',
      published: dictation.published,
    }
  );

  const nowIso = new Date().toISOString();
  const enriched: DictationExercise = {
    ...normalized,
    createdAt: normalized.createdAt ?? nowIso,
    updatedAt: nowIso,
  };

  // Persist full custom audio recording in IndexedDB (supports multi-MB .mp3/.wav/mic recordings)
  await saveDictationCustomAudio(enriched.id, enriched.customAudioDataUrl);
  upsertLocalCustomDictation(enriched);

  const uid = auth.currentUser?.uid;
  if (!uid) {
    return { dictation: enriched, savedToCloud: false };
  }

  const basePayload = {
    germanText: normalized.germanText,
    arabicTranslation: normalized.arabicTranslation,
    tipDe: normalized.tipDe,
    tipAr: normalized.tipAr,
  };
  const payloadWithAudio = normalized.customAudioDataUrl
    ? JSON.stringify({ ...basePayload, customAudioDataUrl: normalized.customAudioDataUrl })
    : JSON.stringify(basePayload);
  // Keep well below 120,000 byte Firestore rules limit; larger recordings stay safely in IndexedDB
  const payloadJson =
    payloadWithAudio.length <= 112000 ? payloadWithAudio : JSON.stringify(basePayload);

  const docRef = doc(db, DICTATION_COLLECTION, normalized.id);
  try {
    if (isNew) {
      await setDoc(docRef, {
        id: normalized.id,
        level: normalized.level,
        titleDe: normalized.titleDe,
        titleAr: normalized.titleAr,
        published: normalized.published,
        payloadJson,
        createdByUid: uid,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } else {
      await updateDoc(docRef, {
        level: normalized.level,
        titleDe: normalized.titleDe,
        titleAr: normalized.titleAr,
        published: normalized.published,
        payloadJson,
        updatedAt: serverTimestamp(),
      });
    }
    return { dictation: enriched, savedToCloud: true };
  } catch (err) {
    try {
      handleFirestoreError(
        err,
        isNew ? OperationType.CREATE : OperationType.UPDATE,
        `${DICTATION_COLLECTION}/${normalized.id}`
      );
    } catch {
      return { dictation: enriched, savedToCloud: false };
    }
  }
}

export async function toggleCustomDictationPublished(
  dictationId: string,
  published: boolean
): Promise<void> {
  const local = loadLocalCustomDictations();
  const target = local.find((d) => d.id === dictationId);
  if (target) {
    upsertLocalCustomDictation({ ...target, published, updatedAt: new Date().toISOString() });
  }
  if (!auth.currentUser?.uid) return;
  const docRef = doc(db, DICTATION_COLLECTION, dictationId);
  try {
    await updateDoc(docRef, {
      published,
      updatedAt: serverTimestamp(),
    });
  } catch {
    // Local state already updated
  }
}

export async function deleteCustomDictation(dictationId: string): Promise<void> {
  removeLocalCustomDictation(dictationId);
  await deleteDictationCustomAudio(dictationId);
  if (!auth.currentUser?.uid) return;
  const docRef = doc(db, DICTATION_COLLECTION, dictationId);
  try {
    await deleteDoc(docRef);
  } catch {
    // Local removal already applied
  }
}
