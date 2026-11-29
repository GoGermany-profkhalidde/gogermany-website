import { doc, getDoc, onSnapshot, serverTimestamp, setDoc } from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../firebase';
import {
  DEFAULT_GRAMMAR_VOCAB_ACCESS_SETTINGS,
  hashUnlockCode,
  sanitizeGrammarVocabAccessSettings,
  validateUnlockCodeInput,
  type GrammarVocabAccessSettings,
} from './grammarVocabAccessLogic';

const PUBLIC_ACCESS_DOC_PATH = 'site_settings/grammar_vocab_access';
const ADMIN_SECRET_DOC_PATH = 'site_settings/grammar_vocab_admin';

const publicAccessDocRef = () => doc(db, 'site_settings', 'grammar_vocab_access');
const adminSecretDocRef = () => doc(db, 'site_settings', 'grammar_vocab_admin');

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
 * Subscribes in real time to `/site_settings/grammar_vocab_access`.
 * Fails closed (`DEFAULT_GRAMMAR_VOCAB_ACCESS_SETTINGS`, i.e. locked) when the document
 * does not exist yet or Firestore is unreachable.
 */
export function subscribeGrammarVocabAccessSettings(
  onUpdate: (settings: GrammarVocabAccessSettings) => void
): () => void {
  return onSnapshot(
    publicAccessDocRef(),
    (snap) => {
      if (!snap.exists()) {
        onUpdate({ ...DEFAULT_GRAMMAR_VOCAB_ACCESS_SETTINGS });
        return;
      }
      const data = snap.data() as Record<string, unknown>;
      onUpdate(
        sanitizeGrammarVocabAccessSettings({
          publicEnabled: data.publicEnabled === true,
          hasUnlockCode: data.hasUnlockCode === true,
          unlockCodeHash: typeof data.unlockCodeHash === 'string' ? data.unlockCodeHash : '',
          codeVersion: typeof data.codeVersion === 'number' ? data.codeVersion : 0,
          updatedAt: toIsoTimestamp(data.updatedAt),
        })
      );
    },
    () => {
      // Fail-closed: never unlock if settings cannot be read
      onUpdate({ ...DEFAULT_GRAMMAR_VOCAB_ACCESS_SETTINGS });
    }
  );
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
