import type { AccountRole, AccountStatus, FirestoreUserRole } from '../types/account';

export interface GrammarVocabAccessSettings {
  /** Globaler Schalter: "Rubrik Grammatik & Wortschatz für alle freigeben" (Standard: false / AUS) */
  publicEnabled: boolean;
  /** Ob Prof. Khalid aktuell einen persönlichen Freischaltcode hinterlegt hat */
  hasUnlockCode: boolean;
  /** SHA-256-Hash (64 Zeichen lowercase Hex) des normalisierten Freischaltcodes oder leerer String */
  unlockCodeHash: string;
  /** Wird bei jedem Ändern oder Entfernen des Freischaltcodes erhöht, um alte lokale Tokens zu invalidieren */
  codeVersion: number;
  updatedAt?: string;
}

export interface StoredGrammarVocabUnlock {
  hash: string;
  codeVersion: number;
  unlockedAt: string;
}

export type GrammarVocabAccessReason = 'admin' | 'global' | 'user' | 'code' | 'locked';

export interface GrammarVocabAccessDecision {
  allowed: boolean;
  reason: GrammarVocabAccessReason;
}

export const DEFAULT_GRAMMAR_VOCAB_ACCESS_SETTINGS: GrammarVocabAccessSettings = {
  publicEnabled: false,
  hasUnlockCode: false,
  unlockCodeHash: '',
  codeVersion: 0,
};

export const GRAMMAR_VOCAB_UNLOCK_STORAGE_KEY = 'gogermany_grammar_vocab_unlock_v1';
export const UNLOCK_CODE_MIN_LENGTH = 4;
export const UNLOCK_CODE_MAX_LENGTH = 64;
const SHA256_HEX_REGEX = /^[a-f0-9]{64}$/;

/**
 * Normalizes an unlock code by trimming outer whitespace, collapsing internal spaces,
 * and converting to uppercase so minor typing differences (case/spaces) don't block students.
 */
export function normalizeUnlockCode(raw: string): string {
  return raw.trim().replace(/\s+/g, ' ').toUpperCase();
}

export function validateUnlockCodeInput(raw: string): {
  valid: boolean;
  normalized: string;
  error?: string;
} {
  const normalized = normalizeUnlockCode(raw);
  if (normalized.length === 0) {
    return { valid: true, normalized: '' };
  }
  if (normalized.length < UNLOCK_CODE_MIN_LENGTH) {
    return {
      valid: false,
      normalized,
      error: `Der Freischaltcode muss mindestens ${UNLOCK_CODE_MIN_LENGTH} Zeichen lang sein.`,
    };
  }
  if (normalized.length > UNLOCK_CODE_MAX_LENGTH) {
    return {
      valid: false,
      normalized,
      error: `Der Freischaltcode darf maximal ${UNLOCK_CODE_MAX_LENGTH} Zeichen lang sein.`,
    };
  }
  // Allow printable characters only (no control chars)
  if (/[\u0000-\u001F\u007F]/.test(normalized)) {
    return {
      valid: false,
      normalized,
      error: 'Der Freischaltcode enthält ungültige Steuerzeichen.',
    };
  }
  return { valid: true, normalized };
}

/**
 * Generates an easy-to-share course unlock code (e.g. "GG-7K4M-9P2X") without ambiguous chars (0/O, 1/I).
 */
export function generateRandomUnlockCode(): string {
  const alphabet = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ';
  const pick = (count: number): string => {
    const bytes = new Uint8Array(count);
    if (typeof globalThis.crypto !== 'undefined' && typeof globalThis.crypto.getRandomValues === 'function') {
      globalThis.crypto.getRandomValues(bytes);
    } else {
      for (let i = 0; i < count; i += 1) {
        bytes[i] = Math.floor(Math.random() * 256);
      }
    }
    let out = '';
    for (let i = 0; i < count; i += 1) {
      out += alphabet[bytes[i] % alphabet.length];
    }
    return out;
  };
  return `GG-${pick(4)}-${pick(4)}`;
}

// Pure-TypeScript SHA-256 fallback for environments without Web Crypto Subtle (e.g. non-HTTPS LAN preview)
const SHA256_K = new Uint32Array([
  0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
  0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
  0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
  0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
  0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
  0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
  0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
  0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2,
]);

function sha256FallbackHex(input: string): string {
  const bytes = new TextEncoder().encode(input);
  const bitLen = bytes.length * 8;
  const paddedLen = Math.ceil((bytes.length + 9) / 64) * 64;
  const padded = new Uint8Array(paddedLen);
  padded.set(bytes);
  padded[bytes.length] = 0x80;
  const view = new DataView(padded.buffer);
  view.setUint32(paddedLen - 8, Math.floor(bitLen / 0x100000000), false);
  view.setUint32(paddedLen - 4, bitLen >>> 0, false);

  let h0 = 0x6a09e667;
  let h1 = 0xbb67ae85;
  let h2 = 0x3c6ef372;
  let h3 = 0xa54ff53a;
  let h4 = 0x510e527f;
  let h5 = 0x9b05688c;
  let h6 = 0x1f83d9ab;
  let h7 = 0x5be0cd19;

  const w = new Uint32Array(64);
  const rotr = (x: number, n: number) => (x >>> n) | (x << (32 - n));

  for (let offset = 0; offset < paddedLen; offset += 64) {
    for (let i = 0; i < 16; i += 1) {
      w[i] = view.getUint32(offset + i * 4, false);
    }
    for (let i = 16; i < 64; i += 1) {
      const s0 = rotr(w[i - 15], 7) ^ rotr(w[i - 15], 18) ^ (w[i - 15] >>> 3);
      const s1 = rotr(w[i - 2], 17) ^ rotr(w[i - 2], 19) ^ (w[i - 2] >>> 10);
      w[i] = (w[i - 16] + s0 + w[i - 7] + s1) >>> 0;
    }

    let a = h0;
    let b = h1;
    let c = h2;
    let d = h3;
    let e = h4;
    let f = h5;
    let g = h6;
    let h = h7;

    for (let i = 0; i < 64; i += 1) {
      const s1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25);
      const ch = (e & f) ^ (~e & g);
      const temp1 = (h + s1 + ch + SHA256_K[i] + w[i]) >>> 0;
      const s0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22);
      const maj = (a & b) ^ (a & c) ^ (b & c);
      const temp2 = (s0 + maj) >>> 0;

      h = g;
      g = f;
      f = e;
      e = (d + temp1) >>> 0;
      d = c;
      c = b;
      b = a;
      a = (temp1 + temp2) >>> 0;
    }

    h0 = (h0 + a) >>> 0;
    h1 = (h1 + b) >>> 0;
    h2 = (h2 + c) >>> 0;
    h3 = (h3 + d) >>> 0;
    h4 = (h4 + e) >>> 0;
    h5 = (h5 + f) >>> 0;
    h6 = (h6 + g) >>> 0;
    h7 = (h7 + h) >>> 0;
  }

  return [h0, h1, h2, h3, h4, h5, h6, h7]
    .map((v) => v.toString(16).padStart(8, '0'))
    .join('');
}

/**
 * Computes a domain-separated SHA-256 hex digest of the normalized unlock code.
 * Plaintext codes are never exposed to unauthenticated visitors in Firestore.
 */
export async function hashUnlockCode(rawCode: string): Promise<string> {
  const normalized = normalizeUnlockCode(rawCode);
  if (!normalized) return '';
  const payload = `gogermany:grammar-vocab:v1:${normalized}`;

  if (
    typeof globalThis.crypto !== 'undefined' &&
    typeof globalThis.crypto.subtle?.digest === 'function'
  ) {
    const encoded = new TextEncoder().encode(payload);
    const buffer = await globalThis.crypto.subtle.digest('SHA-256', encoded);
    return Array.from(new Uint8Array(buffer))
      .map((byte) => byte.toString(16).padStart(2, '0'))
      .join('');
  }

  return sha256FallbackHex(payload);
}

function timingSafeEqualHex(a: string, b: string): boolean {
  if (a.length !== b.length || a.length === 0) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i += 1) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return diff === 0;
}

export function sanitizeGrammarVocabAccessSettings(
  raw: Partial<GrammarVocabAccessSettings> | null | undefined
): GrammarVocabAccessSettings {
  if (!raw || typeof raw !== 'object') {
    return { ...DEFAULT_GRAMMAR_VOCAB_ACCESS_SETTINGS };
  }
  const publicEnabled = raw.publicEnabled === true;
  const unlockCodeHash =
    typeof raw.unlockCodeHash === 'string' && SHA256_HEX_REGEX.test(raw.unlockCodeHash)
      ? raw.unlockCodeHash
      : '';
  const hasUnlockCode = raw.hasUnlockCode === true && unlockCodeHash.length === 64;
  const codeVersion =
    typeof raw.codeVersion === 'number' && Number.isInteger(raw.codeVersion) && raw.codeVersion >= 0
      ? raw.codeVersion
      : 0;
  return {
    publicEnabled,
    hasUnlockCode,
    unlockCodeHash: hasUnlockCode ? unlockCodeHash : '',
    codeVersion,
    updatedAt: typeof raw.updatedAt === 'string' ? raw.updatedAt : undefined,
  };
}

/**
 * Pure access control evaluator for "Grammatik & Wortschatz (A1–C2)" (including exercises,
 * A1–C2 generator, vocabulary lists, and all DIN A4 print/PDF functions).
 *
 * Fail-closed by default:
 * 1. Admin (Prof. Khalid / role 'admin' or 'dozent') ALWAYS has full access without code.
 * 2. Global switch `publicEnabled === true` grants access to all visitors.
 * 3. Active registered user with explicit `allowGrammarVocab === true` gets access.
 * 4. Visitor with a stored unlock token matching the current `unlockCodeHash` & `codeVersion` gets access.
 * 5. Otherwise: locked.
 */
export function canAccessGrammarVocab(params: {
  user?: {
    role?: AccountRole;
    firebaseRole?: FirestoreUserRole;
    status?: AccountStatus;
    allowGrammarVocab?: boolean;
  } | null;
  settings: GrammarVocabAccessSettings;
  storedUnlock?: StoredGrammarVocabUnlock | null;
}): GrammarVocabAccessDecision {
  const { user, settings, storedUnlock } = params;

  if (user && (user.role === 'admin' || user.firebaseRole === 'dozent')) {
    return { allowed: true, reason: 'admin' };
  }

  if (settings.publicEnabled === true) {
    return { allowed: true, reason: 'global' };
  }

  if (user && user.status === 'active' && user.allowGrammarVocab === true) {
    return { allowed: true, reason: 'user' };
  }

  if (
    settings.hasUnlockCode &&
    SHA256_HEX_REGEX.test(settings.unlockCodeHash) &&
    storedUnlock &&
    storedUnlock.codeVersion === settings.codeVersion &&
    SHA256_HEX_REGEX.test(storedUnlock.hash) &&
    timingSafeEqualHex(storedUnlock.hash, settings.unlockCodeHash)
  ) {
    return { allowed: true, reason: 'code' };
  }

  return { allowed: false, reason: 'locked' };
}

export async function verifyUnlockCodeAgainstSettings(
  rawCode: string,
  settings: GrammarVocabAccessSettings
): Promise<{ ok: boolean; unlockToken?: StoredGrammarVocabUnlock; error?: string }> {
  const normalized = normalizeUnlockCode(rawCode);
  if (!normalized) {
    return {
      ok: false,
      error: 'Bitte gib deinen persönlichen Freischaltcode ein.',
    };
  }

  if (!settings.hasUnlockCode || !SHA256_HEX_REGEX.test(settings.unlockCodeHash)) {
    return {
      ok: false,
      error:
        'Aktuell ist kein Freischaltcode hinterlegt. Bitte fordere die persönliche Freigabe direkt bei Prof. Khalid über WhatsApp oder Kontakt an.',
    };
  }

  const candidateHash = await hashUnlockCode(normalized);
  if (!timingSafeEqualHex(candidateHash, settings.unlockCodeHash)) {
    return {
      ok: false,
      error:
        'Dieser Freischaltcode ist ungültig oder abgelaufen. Bitte überprüfe den Code oder frage Prof. Khalid über WhatsApp.',
    };
  }

  return {
    ok: true,
    unlockToken: {
      hash: candidateHash,
      codeVersion: settings.codeVersion,
      unlockedAt: new Date().toISOString(),
    },
  };
}

export function loadStoredGrammarVocabUnlock(): StoredGrammarVocabUnlock | null {
  if (typeof window === 'undefined' || !window.localStorage) return null;
  try {
    const raw = window.localStorage.getItem(GRAMMAR_VOCAB_UNLOCK_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<StoredGrammarVocabUnlock>;
    if (
      typeof parsed?.hash === 'string' &&
      SHA256_HEX_REGEX.test(parsed.hash) &&
      typeof parsed?.codeVersion === 'number' &&
      Number.isInteger(parsed.codeVersion) &&
      parsed.codeVersion >= 0
    ) {
      return {
        hash: parsed.hash,
        codeVersion: parsed.codeVersion,
        unlockedAt: typeof parsed.unlockedAt === 'string' ? parsed.unlockedAt : new Date().toISOString(),
      };
    }
    return null;
  } catch {
    return null;
  }
}

export function saveStoredGrammarVocabUnlock(token: StoredGrammarVocabUnlock): void {
  if (typeof window === 'undefined' || !window.localStorage) return;
  try {
    window.localStorage.setItem(GRAMMAR_VOCAB_UNLOCK_STORAGE_KEY, JSON.stringify(token));
  } catch {
    // Ignore storage quota / private mode failures
  }
}

export function clearStoredGrammarVocabUnlock(): void {
  if (typeof window === 'undefined' || !window.localStorage) return;
  try {
    window.localStorage.removeItem(GRAMMAR_VOCAB_UNLOCK_STORAGE_KEY);
  } catch {
    // Ignore
  }
}
