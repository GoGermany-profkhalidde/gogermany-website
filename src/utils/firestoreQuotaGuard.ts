import type { UserProfile } from '../types/account';
import type { ExerciseProgress } from '../types/exam';
import type { HydratedFirebaseSession } from './firebaseUserService';
import {
  ALL_CEFR_LEVELS,
  isDozentEmail,
  normalizeAuthEmail,
  resolveFirebaseUserRole,
  sanitizePhotoUrl,
  sanitizeUserName,
} from './firebaseAuthHelpers';

export interface SimpleStorageLike {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
}

export const FIRESTORE_QUOTA_CIRCUIT_KEY = 'gogermany_fs_quota_circuit_v1';
export const CACHED_USER_SESSION_KEY = 'gogermany_cached_user_session_v1';
export const SESSION_USER_FETCHED_KEY = 'gogermany_user_fetched_session_v1';

/** Keep quota circuit open for 30 minutes per session so we never spam 429s */
const QUOTA_CIRCUIT_TTL_MS = 30 * 60 * 1000;

let memoryQuotaOpenUntil = 0;
const memoryFetchedUids = new Set<string>();

export const LIVE_MONITORING_PAUSED_MESSAGE = 'Live-Statistik pausiert bis zum täglichen Reset';

export class FirestoreQuotaFallbackError extends Error {
  readonly code = 'resource-exhausted';
  readonly isQuotaError = true;

  constructor(message = LIVE_MONITORING_PAUSED_MESSAGE) {
    super(message);
    this.name = 'FirestoreQuotaFallbackError';
  }
}

function getSafeLocalStorage(custom?: SimpleStorageLike): SimpleStorageLike | null {
  if (custom) return custom;
  try {
    if (typeof globalThis !== 'undefined' && 'localStorage' in globalThis && globalThis.localStorage) {
      return globalThis.localStorage;
    }
  } catch {
    return null;
  }
  return null;
}

function getSafeSessionStorage(custom?: SimpleStorageLike): SimpleStorageLike | null {
  if (custom) return custom;
  try {
    if (
      typeof globalThis !== 'undefined' &&
      'sessionStorage' in globalThis &&
      globalThis.sessionStorage
    ) {
      return globalThis.sessionStorage;
    }
  } catch {
    return null;
  }
  return null;
}

/**
 * Reliably detects Firestore daily read/write quota exhaustion (`resource-exhausted`,
 * `Quota limit exceeded`, `Free daily read units`, HTTP 429), including JSON-wrapped
 * `FirestoreErrorInfo` strings. Never misclassifies `permission-denied` as a quota error.
 */
export function isFirestoreQuotaError(error: unknown): boolean {
  if (!error) return false;
  if (error instanceof FirestoreQuotaFallbackError) return true;

  const code =
    typeof error === 'object' &&
    error !== null &&
    'code' in error &&
    typeof (error as { code?: unknown }).code === 'string'
      ? (error as { code: string }).code.toLowerCase()
      : '';

  if (code.includes('resource-exhausted') || code.includes('quota')) {
    return true;
  }

  let message =
    error instanceof Error
      ? error.message
      : typeof error === 'string'
        ? error
        : typeof error === 'object' && error !== null && 'message' in error
          ? String((error as { message?: unknown }).message)
          : '';

  if (message.startsWith('{') && message.includes('"error"')) {
    try {
      const parsed = JSON.parse(message) as { error?: unknown };
      if (typeof parsed.error === 'string') {
        message = parsed.error;
      }
    } catch {
      // inspect original string below
    }
  }

  const lower = message.toLowerCase();
  return (
    lower.includes('quota limit exceeded') ||
    lower.includes('quota exceeded') ||
    lower.includes('resource-exhausted') ||
    lower.includes('resource_exhausted') ||
    lower.includes('free daily read units') ||
    lower.includes('free daily write units') ||
    lower.includes('too many requests')
  );
}

export function markFirestoreQuotaExhausted(
  customSessionStorage?: SimpleStorageLike,
  nowMs = Date.now()
): void {
  const until = nowMs + QUOTA_CIRCUIT_TTL_MS;
  memoryQuotaOpenUntil = until;
  const storage = getSafeSessionStorage(customSessionStorage);
  if (!storage) return;
  try {
    storage.setItem(FIRESTORE_QUOTA_CIRCUIT_KEY, String(until));
  } catch {
    // ignore storage errors
  }
}

export function isFirestoreQuotaCircuitOpen(
  customSessionStorage?: SimpleStorageLike,
  nowMs = Date.now()
): boolean {
  if (memoryQuotaOpenUntil > nowMs) {
    return true;
  }
  const storage = getSafeSessionStorage(customSessionStorage);
  if (!storage) return false;
  try {
    const raw = storage.getItem(FIRESTORE_QUOTA_CIRCUIT_KEY);
    if (!raw) return false;
    const until = Number(raw);
    if (Number.isFinite(until) && until > nowMs) {
      memoryQuotaOpenUntil = until;
      return true;
    }
    storage.removeItem(FIRESTORE_QUOTA_CIRCUIT_KEY);
  } catch {
    return false;
  }
  return false;
}

export function resetFirestoreQuotaCircuit(customSessionStorage?: SimpleStorageLike): void {
  memoryQuotaOpenUntil = 0;
  memoryFetchedUids.clear();
  const storage = getSafeSessionStorage(customSessionStorage);
  if (!storage) return;
  try {
    storage.removeItem(FIRESTORE_QUOTA_CIRCUIT_KEY);
    storage.removeItem(SESSION_USER_FETCHED_KEY);
  } catch {
    // ignore
  }
}

export function hasFetchedUserProfileThisSession(
  uid: string,
  customSessionStorage?: SimpleStorageLike
): boolean {
  if (!uid) return false;
  if (memoryFetchedUids.has(uid)) return true;
  const storage = getSafeSessionStorage(customSessionStorage);
  if (!storage) return false;
  try {
    const raw = storage.getItem(SESSION_USER_FETCHED_KEY);
    if (!raw) return false;
    const parsed: unknown = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.includes(uid)) {
      memoryFetchedUids.add(uid);
      return true;
    }
  } catch {
    return false;
  }
  return false;
}

export function markUserProfileFetchedThisSession(
  uid: string,
  customSessionStorage?: SimpleStorageLike
): void {
  if (!uid) return;
  memoryFetchedUids.add(uid);
  const storage = getSafeSessionStorage(customSessionStorage);
  if (!storage) return;
  try {
    const raw = storage.getItem(SESSION_USER_FETCHED_KEY);
    const existing: string[] = raw ? (JSON.parse(raw) as string[]) : [];
    const next = Array.from(new Set([...(Array.isArray(existing) ? existing : []), uid])).slice(-20);
    storage.setItem(SESSION_USER_FETCHED_KEY, JSON.stringify(next));
  } catch {
    // ignore
  }
}

export function saveCachedUserSession(
  session: HydratedFirebaseSession,
  customLocalStorage?: SimpleStorageLike
): void {
  const storage = getSafeLocalStorage(customLocalStorage);
  if (!storage || !session?.user?.id) return;
  try {
    storage.setItem(
      CACHED_USER_SESSION_KEY,
      JSON.stringify({
        cachedAt: Date.now(),
        uid: session.user.id,
        session: {
          ...session,
          isNewAccount: false,
        },
      })
    );
  } catch {
    // ignore quota errors in localStorage
  }
}

export function loadCachedUserSession(
  uid: string,
  customLocalStorage?: SimpleStorageLike
): HydratedFirebaseSession | null {
  if (!uid) return null;
  const storage = getSafeLocalStorage(customLocalStorage);
  if (!storage) return null;
  try {
    const raw = storage.getItem(CACHED_USER_SESSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as {
      uid?: unknown;
      session?: HydratedFirebaseSession;
    };
    if (parsed.uid !== uid || !parsed.session?.user?.id) {
      return null;
    }
    return {
      ...parsed.session,
      isNewAccount: false,
    };
  } catch {
    return null;
  }
}

export function clearCachedUserSession(
  customLocalStorage?: SimpleStorageLike,
  customSessionStorage?: SimpleStorageLike
): void {
  memoryFetchedUids.clear();
  const ls = getSafeLocalStorage(customLocalStorage);
  if (ls) {
    try {
      ls.removeItem(CACHED_USER_SESSION_KEY);
    } catch {
      // ignore
    }
  }
  const ss = getSafeSessionStorage(customSessionStorage);
  if (ss) {
    try {
      ss.removeItem(SESSION_USER_FETCHED_KEY);
    } catch {
      // ignore
    }
  }
}

/**
 * Builds a clean local fallback session when Firestore's daily read quota is exhausted,
 * using cached localStorage data first or synthesizing a safe local profile from Firebase Auth
 * so students and Prof. Khalid can immediately use Grammar & Exam trainers with zero errors.
 */
export function buildLocalFallbackSession(
  firebaseUser: {
    uid: string;
    email?: string | null;
    displayName?: string | null;
    photoURL?: string | null;
  },
  options?: {
    localProgressMap?: Record<string, ExerciseProgress>;
    storage?: SimpleStorageLike;
  }
): HydratedFirebaseSession {
  const cached = loadCachedUserSession(firebaseUser.uid, options?.storage);
  if (cached) {
    return {
      ...cached,
      progressMap:
        Object.keys(cached.progressMap || {}).length > 0
          ? cached.progressMap
          : (options?.localProgressMap ?? {}),
    };
  }

  const email = normalizeAuthEmail(firebaseUser.email);
  const fullName = sanitizeUserName(firebaseUser.displayName, email);
  const photoURL = sanitizePhotoUrl(firebaseUser.photoURL);
  const isDozent = isDozentEmail(email);
  const firebaseRole = resolveFirebaseUserRole(email);
  const nowIso = new Date().toISOString();

  const fallbackProfile: UserProfile = {
    id: firebaseUser.uid,
    fullName,
    email,
    photoURL,
    role: isDozent ? 'admin' : 'student',
    firebaseRole,
    status: isDozent ? 'active' : 'pending',
    allowedLevels: isDozent ? [...ALL_CEFR_LEVELS] : [],
    allowLearningCenter: isDozent,
    allowExamCenter: isDozent,
    allowGrammarVocab: isDozent,
    allowCareerStudio: isDozent,
    isApproved: isDozent,
    approvalNotificationUnread: false,
    targetLevel: 'B2',
    preferredProvider: 'telc',
    uiLanguage: 'de',
    createdAt: nowIso,
    updatedAt: nowIso,
  };

  const session: HydratedFirebaseSession = {
    user: fallbackProfile,
    isNewAccount: false,
    progressMap: options?.localProgressMap ?? {},
    writingDrafts: {},
    vocabMastery: {},
    writingEvaluations: [],
    speakingEvaluations: [],
    simulationHistory: [],
    assignments: [],
  };

  saveCachedUserSession(session, options?.storage);
  return session;
}
