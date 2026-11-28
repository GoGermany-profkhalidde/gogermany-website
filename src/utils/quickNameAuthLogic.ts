import { isDozentEmail } from './firebaseAuthHelpers';
import { STUDENT_INTERNAL_EMAIL_DOMAIN } from './studentLoginHelpers';

export const QUICK_STUDENT_SESSION_STORAGE_KEY = 'gogermany-quick-student-session-v1';
export const STUDENT_PIN_LENGTH = 6;

export const FREE_PREVIEW_BADGE = {
  ar: 'معاينة مجانية',
  de: 'Kostenlos testen',
  combined: 'معاينة مجانية / Kostenlos testen',
} as const;

export const QUICK_PIN_MISMATCH_ERROR = {
  de: 'Dieser Name ist bereits vergeben oder der 6-stellige Code stimmt nicht. Bitte füge deinen Nachnamen hinzu oder prüfe deinen Code.',
  ar: 'هذا الاسم مستخدم مسبقاً أو الرمز السري المكون من 6 أرقام غير صحيح. يرجى إضافة اسمك العائلي أو التحقق من الرمز.',
} as const;

export interface QuickStudentCredentials {
  displayName: string;
  canonicalKey: string;
  pin: string;
  authEmail: string;
  authKey: string;
}

export type QuickStudentNameValidation =
  | {
      ok: true;
      credentials: QuickStudentCredentials;
    }
  | {
      ok: false;
      reason:
        | 'empty'
        | 'too_short'
        | 'admin_email'
        | 'email_not_needed'
        | 'pin_empty'
        | 'pin_invalid';
      ar: string;
      de: string;
    };

export interface PersistedQuickStudentSession {
  uid: string;
  displayName: string;
  canonicalKey: string;
  savedAt: string;
}

export interface QuickPendingNoticeCopy {
  ar: string;
  de: string;
}

/**
 * Cleans a student's name input while preserving Arabic, Latin, and accented letters.
 */
export function normalizeQuickStudentName(raw: string): string {
  return (raw || '')
    .replace(/[\u0000-\u001F\u007F]/g, '')
    .trim()
    .replace(/\s+/g, ' ')
    .slice(0, 80);
}

/**
 * Normalizes a 6-digit student PIN: converts Arabic-Indic (٠-٩) and Persian (۰-۹) digits
 * to ASCII 0-9, strips all non-digit characters, and truncates to 6 digits.
 */
export function normalizeStudentPin(raw: string): string {
  if (!raw) return '';
  let ascii = '';
  for (let i = 0; i < raw.length; i += 1) {
    const code = raw.charCodeAt(i);
    if (code >= 0x30 && code <= 0x39) {
      ascii += raw[i];
    } else if (code >= 0x0660 && code <= 0x0669) {
      ascii += String.fromCharCode(code - 0x0660 + 0x30);
    } else if (code >= 0x06f0 && code <= 0x06f9) {
      ascii += String.fromCharCode(code - 0x06f0 + 0x30);
    }
  }
  return ascii.slice(0, STUDENT_PIN_LENGTH);
}

export function isValidStudentPin(raw: string): boolean {
  const normalized = normalizeStudentPin(raw);
  return /^[0-9]{6}$/.test(normalized);
}

/**
 * Produces a case-insensitive, Unicode-normalized lookup key so
 * "Mohammed Amrani", "  mohammed   amrani  ", and "MOHAMMED AMRANI" resolve to the same account.
 */
export function buildCanonicalQuickNameKey(raw: string): string {
  return normalizeQuickStudentName(raw)
    .normalize('NFKC')
    .toLowerCase();
}

/**
 * Deterministic 64-bit FNV-1a style dual-hash (16 lowercase hex characters)
 * supporting full Unicode (Arabic, Latin, umlauts) with zero external dependencies.
 */
export function computeDeterministicNameHash(canonicalKey: string): string {
  let h1 = 0x811c9dc5;
  let h2 = 0x9e3779b9;
  for (let i = 0; i < canonicalKey.length; i += 1) {
    const code = canonicalKey.charCodeAt(i);
    h1 ^= code;
    h1 = Math.imul(h1, 0x01000193);
    h2 ^= code + i * 31;
    h2 = Math.imul(h2, 0x85ebca6b);
  }
  const hex1 = (h1 >>> 0).toString(16).padStart(8, '0');
  const hex2 = (h2 >>> 0).toString(16).padStart(8, '0');
  return `${hex1}${hex2}`;
}

function buildSafeAsciiSlug(canonicalKey: string): string {
  const slug = canonicalKey
    .replace(/ä/g, 'ae')
    .replace(/ö/g, 'oe')
    .replace(/ü/g, 'ue')
    .replace(/ß/g, 'ss')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 24);
  return slug.length >= 2 ? slug : 'student';
}

/**
 * Validates the student Name + 6-digit PIN input and derives deterministic Firebase-compatible
 * credentials:
 * - `authEmail` depends ONLY on the case-insensitive canonical name (so duplicate names with a
 *   different PIN collide cleanly in Firebase Auth and return `auth/email-already-in-use`).
 * - `authKey` binds BOTH the name hash AND the exact 6-digit PIN so login succeeds ONLY when
 *   name + exact 6-digit PIN match.
 */
export function buildQuickStudentCredentials(
  rawName: string,
  rawPin: string
): QuickStudentNameValidation {
  const displayName = normalizeQuickStudentName(rawName);

  if (!displayName) {
    return {
      ok: false,
      reason: 'empty',
      ar: 'يرجى كتابة اسمك الكامل للمتابعة (مثال: Mohammed Amrani).',
      de: 'Bitte gib deinen vollständigen Namen ein (z. B. Mohammed Amrani).',
    };
  }

  if (isDozentEmail(displayName)) {
    return {
      ok: false,
      reason: 'admin_email',
      ar: 'هذا البريد مخصص للأستاذ خالد. استخدم رابط Admin-Login في الأسفل.',
      de: 'Diese Adresse gehört zum Admin-Bereich. Bitte nutze unten „Admin-Login (Prof. Khalid)“.',
    };
  }

  if (displayName.includes('@')) {
    return {
      ok: false,
      reason: 'email_not_needed',
      ar: 'لا حاجة للبريد الإلكتروني! اكتب اسمك الكامل فقط (مثال: Mohammed Amrani).',
      de: 'Keine E-Mail nötig! Gib einfach deinen vollständigen Namen ein (z. B. Mohammed Amrani).',
    };
  }

  // Count visible letter/digit characters (supports Arabic, Latin, numbers)
  const meaningfulChars = displayName.replace(/[^\p{L}\p{N}]/gu, '');
  if (meaningfulChars.length < 2) {
    return {
      ok: false,
      reason: 'too_short',
      ar: 'يرجى كتابة اسمك الكامل (حرفان على الأقل).',
      de: 'Bitte gib mindestens 2 Buchstaben für deinen Namen ein.',
    };
  }

  const pin = normalizeStudentPin(rawPin);
  if (!pin) {
    return {
      ok: false,
      reason: 'pin_empty',
      ar: 'يرجى إدخال رمز سري مكون من 6 أرقام (مثال: 123456).',
      de: 'Bitte gib einen 6-stelligen Geheimcode (PIN) ein (z. B. 123456).',
    };
  }

  if (pin.length !== STUDENT_PIN_LENGTH) {
    return {
      ok: false,
      reason: 'pin_invalid',
      ar: 'يجب أن يتكون الرمز السري من 6 أرقام بالضبط (مثال: 123456).',
      de: 'Der Geheimcode muss genau 6 Ziffern lang sein (z. B. 123456).',
    };
  }

  const canonicalKey = buildCanonicalQuickNameKey(displayName);
  const hash16 = computeDeterministicNameHash(canonicalKey);
  const slug = buildSafeAsciiSlug(canonicalKey);
  const authEmail = `q.${slug}.${hash16}@${STUDENT_INTERNAL_EMAIL_DOMAIN}`;
  const authKey = `GGpin6_${hash16}_${pin}`;

  return {
    ok: true,
    credentials: {
      displayName,
      canonicalKey,
      pin,
      authEmail,
      authKey,
    },
  };
}

/**
 * Calm bilingual waiting notice shown for pending students (existing or newly registered).
 */
export function buildQuickPendingNotice(displayName: string): QuickPendingNoticeCopy {
  const safeName = normalizeQuickStudentName(displayName) || 'GoGermany';
  return {
    ar: `حسابك (${safeName}) مسجل بنجاح وفي انتظار التفعيل من الأستاذ خالد. أعد إدخال اسمك والرمز السري (6 أرقام) لاحقاً للدخول مباشرة.`,
    de: `Dein Konto (${safeName}) ist registriert und wartet auf die Freischaltung durch Prof. Khalid. Gib später einfach wieder deinen Namen und deinen 6-stelligen Code ein.`,
  };
}

/**
 * Persists non-sensitive metadata for an approved student session in localStorage
 * (never stores the raw 6-digit PIN; Firebase Auth persists the cryptographic session).
 */
export function saveQuickStudentSession(
  session: { uid: string; displayName: string },
  storage?: Pick<Storage, 'setItem'> | null
): PersistedQuickStudentSession | null {
  const targetStorage =
    storage ?? (typeof window !== 'undefined' ? window.localStorage : null);
  const cleanName = normalizeQuickStudentName(session.displayName);
  const cleanUid = (session.uid || '').trim();
  if (!cleanName || !cleanUid) return null;

  const payload: PersistedQuickStudentSession = {
    uid: cleanUid,
    displayName: cleanName,
    canonicalKey: buildCanonicalQuickNameKey(cleanName),
    savedAt: new Date().toISOString(),
  };

  try {
    targetStorage?.setItem(QUICK_STUDENT_SESSION_STORAGE_KEY, JSON.stringify(payload));
  } catch {
    // Ignore storage quota errors in restricted browsing modes
  }
  return payload;
}

export function loadQuickStudentSession(
  storage?: Pick<Storage, 'getItem'> | null
): PersistedQuickStudentSession | null {
  const targetStorage =
    storage ?? (typeof window !== 'undefined' ? window.localStorage : null);
  if (!targetStorage) return null;
  try {
    const raw = targetStorage.getItem(QUICK_STUDENT_SESSION_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<PersistedQuickStudentSession>;
    if (
      typeof parsed?.uid === 'string' &&
      parsed.uid.trim().length > 0 &&
      typeof parsed?.displayName === 'string' &&
      normalizeQuickStudentName(parsed.displayName).length >= 2
    ) {
      const displayName = normalizeQuickStudentName(parsed.displayName);
      return {
        uid: parsed.uid.trim(),
        displayName,
        canonicalKey:
          typeof parsed.canonicalKey === 'string' && parsed.canonicalKey.length > 0
            ? parsed.canonicalKey
            : buildCanonicalQuickNameKey(displayName),
        savedAt: typeof parsed.savedAt === 'string' ? parsed.savedAt : new Date().toISOString(),
      };
    }
    return null;
  } catch {
    return null;
  }
}

export function clearQuickStudentSession(
  storage?: Pick<Storage, 'removeItem'> | null
): void {
  const targetStorage =
    storage ?? (typeof window !== 'undefined' ? window.localStorage : null);
  try {
    targetStorage?.removeItem(QUICK_STUDENT_SESSION_STORAGE_KEY);
  } catch {
    // ignore
  }
}

/**
 * Free Preview Mode (Schnupper-Modus) gate:
 * Guests without login may freely use item #0 (1st video, 1st dictation, 1st A1 lesson).
 * Any subsequent item requires login via the Name + 6-digit PIN modal.
 */
export function isPreviewItemUnlocked(index: number, hasFullAccess: boolean): boolean {
  if (hasFullAccess) return true;
  return index === 0;
}

export function isPreviewItemByIdUnlocked(
  itemId: string,
  freePreviewId: string | null | undefined,
  hasFullAccess: boolean
): boolean {
  if (hasFullAccess) return true;
  if (!freePreviewId) return false;
  return itemId === freePreviewId;
}
