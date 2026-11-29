import type { UserProfile } from '../types/account';

export interface CareerStudioAccessSettings {
  /** Global admin toggle: if true, all visitors can access Bewerbungs-Studio without a code. Defaults to false. */
  publicEnabled: boolean;
  /** Whether a personal unlock code is currently configured. */
  hasUnlockCode: boolean;
  /** Lowercase SHA-256 hex digest of the normalized unlock code (domain-separated). Never stores plaintext. */
  unlockCodeHash: string;
  /** Monotonic version incremented whenever Prof. Khalid changes or clears the code. */
  codeVersion: number;
  updatedAt?: string;
}

export interface StoredCareerStudioUnlock {
  hash: string;
  codeVersion: number;
  unlockedAt: string;
}

export type CareerStudioAccessReason =
  | 'admin'
  | 'global-enabled'
  | 'user-approved'
  | 'code-unlocked'
  | 'locked';

export interface CareerStudioAccessDecision {
  allowed: boolean;
  reason: CareerStudioAccessReason;
}

export const CAREER_STUDIO_UNLOCK_STORAGE_KEY = 'gogermany_career_studio_unlock_v1';

export const DEFAULT_CAREER_STUDIO_ACCESS_SETTINGS: CareerStudioAccessSettings = {
  publicEnabled: false,
  hasUnlockCode: false,
  unlockCodeHash: '',
  codeVersion: 0,
};

const CODE_HASH_PREFIX = 'gogermany:career-studio:v1:';
const HEX_64_REGEX = /^[a-f0-9]{64}$/;

export function normalizeCareerStudioUnlockCode(raw: string): string {
  return raw.trim().replace(/\s+/g, ' ').toUpperCase();
}

export function isAdminAccountForCareerStudio(user: UserProfile | null | undefined): boolean {
  if (!user) return false;
  return user.role === 'admin' || user.firebaseRole === 'dozent';
}

export async function hashCareerStudioUnlockCode(rawCode: string): Promise<string> {
  const normalized = normalizeCareerStudioUnlockCode(rawCode);
  if (!normalized) return '';
  const data = new TextEncoder().encode(`${CODE_HASH_PREFIX}${normalized}`);
  const cryptoApi = globalThis.crypto;
  if (!cryptoApi?.subtle) {
    throw new Error('Web Crypto API (crypto.subtle) ist in diesem Browser nicht verfügbar.');
  }
  const digest = await cryptoApi.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

export function sanitizeCareerStudioAccessSettings(
  raw: Record<string, unknown> | null | undefined
): CareerStudioAccessSettings {
  if (!raw || typeof raw !== 'object') {
    return { ...DEFAULT_CAREER_STUDIO_ACCESS_SETTINGS };
  }
  const publicEnabled = raw.publicEnabled === true;
  const rawHash = typeof raw.unlockCodeHash === 'string' ? raw.unlockCodeHash.trim().toLowerCase() : '';
  const validHash = HEX_64_REGEX.test(rawHash) ? rawHash : '';
  const hasUnlockCode = raw.hasUnlockCode === true && validHash.length === 64;
  const codeVersion =
    typeof raw.codeVersion === 'number' && Number.isInteger(raw.codeVersion) && raw.codeVersion >= 0
      ? Math.min(raw.codeVersion, 1000000)
      : 0;

  return {
    publicEnabled,
    hasUnlockCode,
    unlockCodeHash: hasUnlockCode ? validHash : '',
    codeVersion,
    updatedAt: typeof raw.updatedAt === 'string' ? raw.updatedAt : undefined,
  };
}

/**
 * Pure access decision for the protected "GoGermany · Bewerbungs-Studio" section.
 * Fail-closed by default: visitors are blocked unless one of:
 *  1. Logged-in Admin / Dozent (Prof. Khalid) -> always unlocked
 *  2. Global admin toggle `publicEnabled === true`
 *  3. Registered & active student explicitly unlocked (`user.allowCareerStudio === true`)
 *  4. Valid stored unlock token matching current `unlockCodeHash` and `codeVersion`
 */
export function canAccessCareerStudio(params: {
  user: UserProfile | null | undefined;
  settings: CareerStudioAccessSettings;
  storedUnlock: StoredCareerStudioUnlock | null | undefined;
}): CareerStudioAccessDecision {
  const { user, settings, storedUnlock } = params;

  if (isAdminAccountForCareerStudio(user)) {
    return { allowed: true, reason: 'admin' };
  }

  if (settings.publicEnabled === true) {
    return { allowed: true, reason: 'global-enabled' };
  }

  if (
    user &&
    user.status === 'active' &&
    user.allowCareerStudio === true
  ) {
    return { allowed: true, reason: 'user-approved' };
  }

  if (
    settings.hasUnlockCode &&
    HEX_64_REGEX.test(settings.unlockCodeHash) &&
    storedUnlock &&
    storedUnlock.codeVersion === settings.codeVersion &&
    storedUnlock.hash === settings.unlockCodeHash
  ) {
    return { allowed: true, reason: 'code-unlocked' };
  }

  return { allowed: false, reason: 'locked' };
}

export async function verifyCareerStudioUnlockCode(
  inputCode: string,
  settings: CareerStudioAccessSettings
): Promise<{ ok: boolean; unlockToken?: StoredCareerStudioUnlock; error?: string }> {
  const normalized = normalizeCareerStudioUnlockCode(inputCode);
  if (!normalized) {
    return { ok: false, error: 'Bitte gib einen gültigen Freischaltcode ein.' };
  }
  if (!settings.hasUnlockCode || !HEX_64_REGEX.test(settings.unlockCodeHash)) {
    return {
      ok: false,
      error:
        'Aktuell ist kein Freischaltcode aktiv. Bitte frage die persönliche Freischaltung über WhatsApp oder Kontakt bei Prof. Khalid an.',
    };
  }

  const candidateHash = await hashCareerStudioUnlockCode(normalized);
  if (candidateHash !== settings.unlockCodeHash) {
    return {
      ok: false,
      error:
        'Der eingegebene Freischaltcode ist nicht gültig. Bitte prüfe die Schreibweise oder kontaktiere Prof. Khalid.',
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

export function generateRandomCareerStudioUnlockCode(): string {
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const bytes = new Uint8Array(6);
  if (globalThis.crypto?.getRandomValues) {
    globalThis.crypto.getRandomValues(bytes);
  } else {
    for (let i = 0; i < bytes.length; i += 1) {
      bytes[i] = Math.floor(Math.random() * 256);
    }
  }
  const part = Array.from(bytes)
    .map((b) => alphabet[b % alphabet.length])
    .join('');
  return `GG-CV-${part.slice(0, 3)}${part.slice(3)}`;
}

export function loadStoredCareerStudioUnlock(): StoredCareerStudioUnlock | null {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return null;
    const raw = window.localStorage.getItem(CAREER_STUDIO_UNLOCK_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<StoredCareerStudioUnlock>;
    if (
      typeof parsed?.hash === 'string' &&
      HEX_64_REGEX.test(parsed.hash) &&
      typeof parsed?.codeVersion === 'number' &&
      Number.isInteger(parsed.codeVersion)
    ) {
      return {
        hash: parsed.hash,
        codeVersion: parsed.codeVersion,
        unlockedAt: typeof parsed.unlockedAt === 'string' ? parsed.unlockedAt : '',
      };
    }
    return null;
  } catch {
    return null;
  }
}

export function saveStoredCareerStudioUnlock(token: StoredCareerStudioUnlock): void {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return;
    window.localStorage.setItem(CAREER_STUDIO_UNLOCK_STORAGE_KEY, JSON.stringify(token));
  } catch {
    // Ignore storage quota errors
  }
}

export function clearStoredCareerStudioUnlock(): void {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return;
    window.localStorage.removeItem(CAREER_STUDIO_UNLOCK_STORAGE_KEY);
  } catch {
    // Ignore storage errors
  }
}
