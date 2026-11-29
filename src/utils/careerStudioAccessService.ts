import { doc, getDoc, onSnapshot, serverTimestamp, setDoc } from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../firebase';
import {
  DEFAULT_CAREER_STUDIO_ACCESS_SETTINGS,
  hashCareerStudioUnlockCode,
  normalizeCareerStudioUnlockCode,
  sanitizeCareerStudioAccessSettings,
  type CareerStudioAccessSettings,
} from './careerStudioAccessLogic';

const PUBLIC_ACCESS_DOC_PATH = 'site_settings/career_studio_access';
const ADMIN_SECRET_DOC_PATH = 'site_settings/career_studio_admin';

export interface CareerStudioAdminSecret {
  unlockCodePlain: string;
  updatedAt?: string;
}

/**
 * Live listener on the public access settings document `/site_settings/career_studio_access`.
 * Fails closed (`publicEnabled: false`) if the document does not exist or cannot be read.
 */
export function subscribeCareerStudioAccessSettings(
  onUpdate: (settings: CareerStudioAccessSettings) => void
): () => void {
  const ref = doc(db, 'site_settings', 'career_studio_access');
  return onSnapshot(
    ref,
    (snap) => {
      if (!snap.exists()) {
        onUpdate({ ...DEFAULT_CAREER_STUDIO_ACCESS_SETTINGS });
        return;
      }
      const raw = snap.data() as Record<string, unknown>;
      onUpdate(sanitizeCareerStudioAccessSettings(raw));
    },
    () => {
      // Fail closed on read error
      onUpdate({ ...DEFAULT_CAREER_STUDIO_ACCESS_SETTINGS });
    }
  );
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
