import { doc, getDoc, serverTimestamp, setDoc } from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../firebase';
import {
  isFirestoreQuotaCircuitOpen,
  isFirestoreQuotaError,
  markFirestoreQuotaExhausted,
} from './firestoreQuotaGuard';
import {
  DEFAULT_CAREER_STUDIO_ACCESS_SETTINGS,
  hashCareerStudioUnlockCode,
  normalizeCareerStudioUnlockCode,
  sanitizeCareerStudioAccessSettings,
  type CareerStudioAccessSettings,
} from './careerStudioAccessLogic';

const PUBLIC_ACCESS_DOC_PATH = 'site_settings/career_studio_access';
const ADMIN_SECRET_DOC_PATH = 'site_settings/career_studio_admin';
const CS_ACCESS_CACHE_KEY = 'gogermany_cs_access_cache_v1';
const CS_ACCESS_FETCHED_SESSION_KEY = 'gogermany_cs_access_fetched_v1';

export interface CareerStudioAdminSecret {
  unlockCodePlain: string;
  updatedAt?: string;
}

function loadCachedCareerStudioSettings(): CareerStudioAccessSettings | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(CS_ACCESS_CACHE_KEY);
    if (!raw) return null;
    return sanitizeCareerStudioAccessSettings(JSON.parse(raw) as Record<string, unknown>);
  } catch {
    return null;
  }
}

function saveCachedCareerStudioSettings(settings: CareerStudioAccessSettings): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(CS_ACCESS_CACHE_KEY, JSON.stringify(settings));
  } catch {
    // ignore
  }
}

/**
 * Loads `/site_settings/career_studio_access` at most once per browser session and caches
 * it in localStorage (no continuous onSnapshot listener to protect Firestore quota).
 */
export function subscribeCareerStudioAccessSettings(
  onUpdate: (settings: CareerStudioAccessSettings) => void
): () => void {
  let active = true;
  const cached = loadCachedCareerStudioSettings();
  if (cached) {
    onUpdate(cached);
  }

  const alreadyFetchedThisSession = (() => {
    if (typeof window === 'undefined') return false;
    try {
      return window.sessionStorage.getItem(CS_ACCESS_FETCHED_SESSION_KEY) === '1';
    } catch {
      return false;
    }
  })();

  if (isFirestoreQuotaCircuitOpen() || alreadyFetchedThisSession) {
    if (!cached) {
      onUpdate({ ...DEFAULT_CAREER_STUDIO_ACCESS_SETTINGS });
    }
    return () => {
      active = false;
    };
  }

  const ref = doc(db, 'site_settings', 'career_studio_access');
  void getDoc(ref)
    .then((snap) => {
      if (!active) return;
      try {
        window.sessionStorage.setItem(CS_ACCESS_FETCHED_SESSION_KEY, '1');
      } catch {
        // ignore
      }
      if (!snap.exists()) {
        const fallback = { ...DEFAULT_CAREER_STUDIO_ACCESS_SETTINGS };
        saveCachedCareerStudioSettings(fallback);
        onUpdate(fallback);
        return;
      }
      const raw = snap.data() as Record<string, unknown>;
      const next = sanitizeCareerStudioAccessSettings(raw);
      saveCachedCareerStudioSettings(next);
      onUpdate(next);
    })
    .catch((err) => {
      if (isFirestoreQuotaError(err)) {
        markFirestoreQuotaExhausted();
      }
      if (!active) return;
      onUpdate(cached ?? { ...DEFAULT_CAREER_STUDIO_ACCESS_SETTINGS });
    });

  return () => {
    active = false;
  };
}

/**
 * Reads the plaintext unlock code from the admin-only document `/site_settings/career_studio_admin`.
 * Only callable by allowlisted lecturers (`isDozent()`).
 */
export async function fetchCareerStudioAdminSecret(): Promise<CareerStudioAdminSecret> {
  const ref = doc(db, 'site_settings', 'career_studio_admin');
  try {
    const snap = await getDoc(ref);
    if (!snap.exists()) {
      return { unlockCodePlain: '' };
    }
    const data = snap.data() as Record<string, unknown>;
    return {
      unlockCodePlain: typeof data.unlockCodePlain === 'string' ? data.unlockCodePlain : '',
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, ADMIN_SECRET_DOC_PATH);
  }
}

/**
 * Updates both `/site_settings/career_studio_access` (public switch + SHA-256 hash)
 * and `/site_settings/career_studio_admin` (admin-only plaintext code).
 */
export async function saveCareerStudioAccessSettingsByDozent(params: {
  publicEnabled: boolean;
  unlockCodePlain: string;
  currentSettings: CareerStudioAccessSettings;
}): Promise<{ settings: CareerStudioAccessSettings; unlockCodePlain: string }> {
  const normalizedCode = normalizeCareerStudioUnlockCode(params.unlockCodePlain).slice(0, 64);

  if (normalizedCode.length > 0 && normalizedCode.length < 4) {
    throw new Error('Der Freischaltcode muss mindestens 4 Zeichen lang sein (oder leer zum Deaktivieren).');
  }

  const nextHash = normalizedCode ? await hashCareerStudioUnlockCode(normalizedCode) : '';
  const hasUnlockCode = nextHash.length === 64;
  const hashChanged = nextHash !== params.currentSettings.unlockCodeHash;
  const nextVersion = hashChanged
    ? Math.min((params.currentSettings.codeVersion || 0) + 1, 1000000)
    : params.currentSettings.codeVersion || 0;

  const publicRef = doc(db, 'site_settings', 'career_studio_access');
  const adminRef = doc(db, 'site_settings', 'career_studio_admin');

  const publicPayload = {
    publicEnabled: Boolean(params.publicEnabled),
    hasUnlockCode,
    unlockCodeHash: nextHash,
    codeVersion: nextVersion,
    updatedAt: serverTimestamp(),
  };

  const adminPayload = {
    unlockCodePlain: normalizedCode,
    updatedAt: serverTimestamp(),
  };

  try {
    await setDoc(publicRef, publicPayload);
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, PUBLIC_ACCESS_DOC_PATH);
  }

  try {
    await setDoc(adminRef, adminPayload);
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, ADMIN_SECRET_DOC_PATH);
  }

  return {
    settings: {
      publicEnabled: Boolean(params.publicEnabled),
      hasUnlockCode,
      unlockCodeHash: nextHash,
      codeVersion: nextVersion,
      updatedAt: new Date().toISOString(),
    },
    unlockCodePlain: normalizedCode,
  };
}
