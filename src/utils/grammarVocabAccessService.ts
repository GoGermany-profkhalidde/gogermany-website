import { doc, getDoc, serverTimestamp, setDoc } from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../firebase';
import {
  isFirestoreQuotaCircuitOpen,
  isFirestoreQuotaError,
  markFirestoreQuotaExhausted,
} from './firestoreQuotaGuard';
import {
  DEFAULT_GRAMMAR_VOCAB_ACCESS_SETTINGS,
  hashUnlockCode,
  sanitizeGrammarVocabAccessSettings,
  validateUnlockCodeInput,
  type GrammarVocabAccessSettings,
} from './grammarVocabAccessLogic';

const PUBLIC_ACCESS_DOC_PATH = 'site_settings/grammar_vocab_access';
const ADMIN_SECRET_DOC_PATH = 'site_settings/grammar_vocab_admin';
const GV_ACCESS_CACHE_KEY = 'gogermany_gv_access_cache_v1';
const GV_ACCESS_FETCHED_SESSION_KEY = 'gogermany_gv_access_fetched_v1';

const publicAccessDocRef = () => doc(db, 'site_settings', 'grammar_vocab_access');
const adminSecretDocRef = () => doc(db, 'site_settings', 'grammar_vocab_admin');

function loadCachedGrammarVocabSettings(): GrammarVocabAccessSettings | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(GV_ACCESS_CACHE_KEY);
    if (!raw) return null;
    return sanitizeGrammarVocabAccessSettings(JSON.parse(raw) as Partial<GrammarVocabAccessSettings>);
  } catch {
    return null;
  }
}

function saveCachedGrammarVocabSettings(settings: GrammarVocabAccessSettings): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(GV_ACCESS_CACHE_KEY, JSON.stringify(settings));
  } catch {
    // ignore
  }
}

function toIsoTimestamp(value: unknown): string | undefined {
  if (typeof value === 'string') return value;
  if (
    typeof value === 'object' &&
    value !== null &&
    'toDate' in value &&
    typeof (value as { toDate?: unknown }).toDate === 'function'
  ) {
    try {
      return (value as { toDate: () => Date }).toDate().toISOString();
    } catch {
      return undefined;
    }
  }
  return undefined;
}

/**
 * Loads `/site_settings/grammar_vocab_access` at most once per browser session and caches
 * the result in localStorage (no continuous onSnapshot listener to protect Firestore quota).
 */
export function subscribeGrammarVocabAccessSettings(
  onUpdate: (settings: GrammarVocabAccessSettings) => void
): () => void {
  let active = true;
  const cached = loadCachedGrammarVocabSettings();
  if (cached) {
    onUpdate(cached);
  }

  const alreadyFetchedThisSession = (() => {
    if (typeof window === 'undefined') return false;
    try {
      return window.sessionStorage.getItem(GV_ACCESS_FETCHED_SESSION_KEY) === '1';
    } catch {
      return false;
    }
  })();

  if (isFirestoreQuotaCircuitOpen() || alreadyFetchedThisSession) {
    if (!cached) {
      onUpdate({ ...DEFAULT_GRAMMAR_VOCAB_ACCESS_SETTINGS });
    }
    return () => {
      active = false;
    };
  }

  void getDoc(publicAccessDocRef())
    .then((snap) => {
      if (!active) return;
      try {
        window.sessionStorage.setItem(GV_ACCESS_FETCHED_SESSION_KEY, '1');
      } catch {
        // ignore
      }
      if (!snap.exists()) {
        const fallback = { ...DEFAULT_GRAMMAR_VOCAB_ACCESS_SETTINGS };
        saveCachedGrammarVocabSettings(fallback);
        onUpdate(fallback);
        return;
      }
      const data = snap.data() as Record<string, unknown>;
      const next = sanitizeGrammarVocabAccessSettings({
        publicEnabled: data.publicEnabled === true,
        hasUnlockCode: data.hasUnlockCode === true,
        unlockCodeHash: typeof data.unlockCodeHash === 'string' ? data.unlockCodeHash : '',
        codeVersion: typeof data.codeVersion === 'number' ? data.codeVersion : 0,
        updatedAt: toIsoTimestamp(data.updatedAt),
      });
      saveCachedGrammarVocabSettings(next);
      onUpdate(next);
    })
    .catch((err) => {
      if (isFirestoreQuotaError(err)) {
        markFirestoreQuotaExhausted();
      }
      if (!active) return;
      onUpdate(cached ?? { ...DEFAULT_GRAMMAR_VOCAB_ACCESS_SETTINGS });
    });

  return () => {
    active = false;
  };
}

/**
 * Admin-only read of the plaintext unlock code stored in `/site_settings/grammar_vocab_admin`.
 * Firestore rules strictly restrict `get` on this document to `isDozent()`.
 */
export async function fetchGrammarVocabAdminSecret(): Promise<{ unlockCodePlain: string }> {
  try {
    const snap = await getDoc(adminSecretDocRef());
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
 * Admin-only update of both:
 * 1. `/site_settings/grammar_vocab_access` (publicEnabled flag + SHA-256 hash + version)
 * 2. `/site_settings/grammar_vocab_admin` (plaintext code readable exclusively by Prof. Khalid)
 */
export async function saveGrammarVocabAccessSettingsByDozent(params: {
  publicEnabled: boolean;
  unlockCodePlain: string;
  currentSettings: GrammarVocabAccessSettings;
}): Promise<{ settings: GrammarVocabAccessSettings; unlockCodePlain: string }> {
  const validation = validateUnlockCodeInput(params.unlockCodePlain);
  if (!validation.valid) {
    throw new Error(validation.error || 'Ungültiger Freischaltcode.');
  }

  const normalizedPlain = validation.normalized;
  const nextHash = normalizedPlain ? await hashUnlockCode(normalizedPlain) : '';
  const hasUnlockCode = normalizedPlain.length > 0 && nextHash.length === 64;
  const codeChanged =
    nextHash !== params.currentSettings.unlockCodeHash ||
    hasUnlockCode !== params.currentSettings.hasUnlockCode;
  const nextCodeVersion = codeChanged
    ? Math.min((params.currentSettings.codeVersion ?? 0) + 1, 1000000)
    : params.currentSettings.codeVersion ?? 0;

  try {
    await setDoc(publicAccessDocRef(), {
      publicEnabled: params.publicEnabled === true,
      hasUnlockCode,
      unlockCodeHash: nextHash,
      codeVersion: nextCodeVersion,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, PUBLIC_ACCESS_DOC_PATH);
  }

  try {
    await setDoc(adminSecretDocRef(), {
      unlockCodePlain: normalizedPlain,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, ADMIN_SECRET_DOC_PATH);
  }

  const nextSettings: GrammarVocabAccessSettings = {
    publicEnabled: params.publicEnabled === true,
    hasUnlockCode,
    unlockCodeHash: nextHash,
    codeVersion: nextCodeVersion,
    updatedAt: new Date().toISOString(),
  };

  return {
    settings: nextSettings,
    unlockCodePlain: normalizedPlain,
  };
}
