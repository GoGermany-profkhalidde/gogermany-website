import type { ContactSettings, ContactValidationResult } from '../types/contact';

export const CONTACT_STORAGE_KEY = 'gogermany-contact-settings-v1';

export const ALLOWED_CONTACT_ADMIN_EMAILS: readonly string[] = [
  'prof.khalid.de@gmail.com',
  'khalid@example.com',
];

export const DEFAULT_CONTACT_SETTINGS: Readonly<ContactSettings> = {
  name: 'Prof. Khalid',
  phone: '+212607949632',
  email: 'prof.khalid.de@gmail.com',
  whatsapp: '+212607949632',
  telegram: 'https://t.me/ProfKhalidde',
  instagram: 'gogermany2',
};

const MAX_LENGTHS = {
  name: 100,
  phone: 32,
  email: 254,
  whatsapp: 32,
  telegram: 120,
  instagram: 120,
} as const;

export function isAllowedContactAdminEmail(email: string | null | undefined): boolean {
  if (!email) return false;
  return ALLOWED_CONTACT_ADMIN_EMAILS.includes(email.trim().toLowerCase());
}

/**
 * Strips leading/trailing whitespace and removes control characters.
 */
function cleanText(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.replace(/[\u0000-\u001F\u007F]/g, '').trim().slice(0, maxLen);
}

/**
 * Sanitizes incoming contact settings, falling back to defaults only when a field is undefined.
 */
export function sanitizeContactSettings(
  input: Partial<ContactSettings> | null | undefined
): ContactSettings {
  const src = input ?? {};
  return {
    name:
      src.name !== undefined
        ? cleanText(src.name, MAX_LENGTHS.name)
        : DEFAULT_CONTACT_SETTINGS.name,
    phone:
      src.phone !== undefined
        ? cleanText(src.phone, MAX_LENGTHS.phone)
        : DEFAULT_CONTACT_SETTINGS.phone,
    email:
      src.email !== undefined
        ? cleanText(src.email, MAX_LENGTHS.email)
        : DEFAULT_CONTACT_SETTINGS.email,
    whatsapp:
      src.whatsapp !== undefined
        ? cleanText(src.whatsapp, MAX_LENGTHS.whatsapp)
        : DEFAULT_CONTACT_SETTINGS.whatsapp,
    telegram:
      src.telegram !== undefined
        ? cleanText(src.telegram, MAX_LENGTHS.telegram)
        : DEFAULT_CONTACT_SETTINGS.telegram,
    instagram:
      src.instagram !== undefined
        ? cleanText(src.instagram, MAX_LENGTHS.instagram)
        : DEFAULT_CONTACT_SETTINGS.instagram,
    ...(typeof src.updatedAt === 'string' && src.updatedAt.trim()
      ? { updatedAt: src.updatedAt.trim() }
      : {}),
  };
}

/**
 * Builds a valid `tel:` href (e.g. `tel:+212607949632`), or returns null if invalid.
 */
export function buildTelHref(phone: string): string | null {
  const trimmed = phone.trim();
  if (!trimmed) return null;
  const hasPlus = trimmed.startsWith('+');
  const digits = trimmed.replace(/\D/g, '');
  if (digits.length < 6 || digits.length > 18) return null;
  return `tel:${hasPlus ? '+' : ''}${digits}`;
}

/**
 * Builds a valid `mailto:` href (e.g. `mailto:prof.khalid.de@gmail.com`), or returns null if invalid.
 */
export function buildMailtoHref(email: string): string | null {
  const trimmed = email.trim();
  if (!trimmed || trimmed.length > MAX_LENGTHS.email) return null;
  const emailRegex = /^[^\s@<>()[\]\\,;:"]+@[^\s@<>()[\]\\,;:"']+\.[^\s@<>()[\]\\,;:"']{2,}$/;
  if (!emailRegex.test(trimmed)) return null;
  return `mailto:${trimmed}`;
}

/**
 * Builds a valid `https://wa.me/<digits>` link (e.g. `https://wa.me/212607949632`),
 * stripping `+`, spaces, dashes, and international `00` prefix. Returns null if invalid.
 */
export function buildWhatsAppHref(whatsapp: string): string | null {
  const trimmed = whatsapp.trim();
  if (!trimmed) return null;
  let digits = trimmed.replace(/\D/g, '');
  if (digits.startsWith('00')) {
    digits = digits.slice(2);
  }
  if (digits.length < 7 || digits.length > 18) return null;
  return `https://wa.me/${digits}`;
}

/**
 * Resolves a Telegram profile link ONLY when the input is unambiguously a valid
 * Telegram @username (5-32 chars, letters/digits/underscores, starting with a letter)
 * or an explicit https://t.me/... / https://telegram.me/... URL.
 *
 * IMPORTANT: Never fabricates a link for display names containing spaces or dots
 * (such as "Prof. Khalid.de") — returns null in that case.
 */
export function resolveTelegramHref(telegram: string): string | null {
  const trimmed = telegram.trim();
  if (!trimmed) return null;

  // Reject unsafe schemes immediately
  if (/^(javascript|data|vbscript):/i.test(trimmed)) return null;

  // Case 1: Full t.me or telegram.me URL
  if (/^https?:\/\//i.test(trimmed)) {
    try {
      const parsed = new URL(trimmed);
      const host = parsed.hostname.toLowerCase();
      if (host !== 't.me' && host !== 'www.t.me' && host !== 'telegram.me' && host !== 'www.telegram.me') {
        return null;
      }
      const pathClean = parsed.pathname.replace(/^\/+|\/+$/g, '');
      // Accept valid public usernames or invite links (+hash)
      if (/^[A-Za-z][A-Za-z0-9_]{4,31}$/.test(pathClean) || /^\+[A-Za-z0-9_-]{8,64}$/.test(pathClean)) {
        return `https://t.me/${pathClean}`;
      }
      return null;
    } catch {
      return null;
    }
  }

  // Case 2: t.me/<username> without protocol
  const shortUrlMatch = trimmed.match(/^(?:www\.)?(?:t\.me|telegram\.me)\/([A-Za-z][A-Za-z0-9_]{4,31}|\+[A-Za-z0-9_-]{8,64})\/?$/i);
  if (shortUrlMatch) {
    return `https://t.me/${shortUrlMatch[1]}`;
  }

  // Case 3: Pure Telegram handle (@username or username) — NO spaces, NO dots
  const handleMatch = trimmed.match(/^@?([A-Za-z][A-Za-z0-9_]{4,31})$/);
  if (handleMatch) {
    return `https://t.me/${handleMatch[1]}`;
  }

  return null;
}

/**
 * Extracts a clean display label for Instagram (e.g. `@gogermany2`).
 */
export function formatInstagramDisplay(instagram: string): string {
  const trimmed = instagram.trim();
  if (!trimmed) return '';
  const urlMatch = trimmed.match(/^https?:\/\/(?:www\.)?instagram\.com\/([A-Za-z0-9._]{1,30})\/?(?:\?.*)?$/i);
  if (urlMatch) return `@${urlMatch[1]}`;
  const cleanHandle = trimmed.replace(/^@+/, '').replace(/\/+$/, '');
  return cleanHandle ? `@${cleanHandle}` : trimmed;
}

/**
 * Builds a valid Instagram profile URL (e.g. `https://www.instagram.com/gogermany2/`),
 * accepting `@handle`, `handle`, or a full `https://instagram.com/...` URL.
 */
export function buildInstagramHref(instagram: string): string | null {
  const trimmed = instagram.trim();
  if (!trimmed) return null;
  if (/^(javascript|data|vbscript):/i.test(trimmed)) return null;

  if (/^https?:\/\//i.test(trimmed)) {
    try {
      const parsed = new URL(trimmed);
      const host = parsed.hostname.toLowerCase();
      if (host !== 'instagram.com' && host !== 'www.instagram.com') {
        return null;
      }
      const handle = parsed.pathname.replace(/^\/+|\/+$/g, '');
      if (/^[A-Za-z0-9._]{1,30}$/.test(handle) && !handle.includes('..')) {
        return `https://www.instagram.com/${handle}/`;
      }
      return null;
    } catch {
      return null;
    }
  }

  const handle = trimmed.replace(/^@+/, '').replace(/\/+$/, '');
  if (/^[A-Za-z0-9._]{1,30}$/.test(handle) && !handle.includes('..')) {
    return `https://www.instagram.com/${handle}/`;
  }
  return null;
}

/**
 * Validates contact settings for the Admin editor.
 */
export function validateContactSettings(settings: ContactSettings): ContactValidationResult {
  const errors: ContactValidationResult['errors'] = {};

  if (!settings.name.trim()) {
    errors.name = 'Bitte gib einen Namen ein.';
  } else if (settings.name.trim().length > MAX_LENGTHS.name) {
    errors.name = `Der Name darf maximal ${MAX_LENGTHS.name} Zeichen lang sein.`;
  }

  if (!buildTelHref(settings.phone)) {
    errors.phone = 'Bitte gib eine gültige Telefonnummer ein (z. B. +212607949632).';
  }

  if (!buildMailtoHref(settings.email)) {
    errors.email = 'Bitte gib eine gültige E-Mail-Adresse ein.';
  }

  if (!buildWhatsAppHref(settings.whatsapp)) {
    errors.whatsapp = 'Bitte gib eine gültige WhatsApp-Nummer mit Ländervorwahl ein (z. B. +212607949632).';
  }

  if (!settings.telegram.trim()) {
    errors.telegram = 'Bitte gib einen Telegram-Namen, ein @Handle oder einen t.me-Link ein.';
  } else if (settings.telegram.trim().length > MAX_LENGTHS.telegram) {
    errors.telegram = `Maximal ${MAX_LENGTHS.telegram} Zeichen erlaubt.`;
  } else if (/^(javascript|data|vbscript):/i.test(settings.telegram.trim())) {
    errors.telegram = 'Ungültiges Link-Format für Telegram.';
  }

  if (!buildInstagramHref(settings.instagram)) {
    errors.instagram = 'Bitte gib einen gültigen Instagram-Benutzernamen oder Profil-Link ein (z. B. gogermany2).';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

/**
 * Loads cached or locally edited contact settings from localStorage.
 */
export function loadLocalContactSettings(): { settings: ContactSettings; hasLocalOverride: boolean } {
  if (typeof window === 'undefined') {
    return { settings: { ...DEFAULT_CONTACT_SETTINGS }, hasLocalOverride: false };
  }
  try {
    const raw = window.localStorage.getItem(CONTACT_STORAGE_KEY);
    if (!raw) {
      return { settings: { ...DEFAULT_CONTACT_SETTINGS }, hasLocalOverride: false };
    }
    const parsed = JSON.parse(raw) as Partial<ContactSettings>;
    const sanitized = sanitizeContactSettings(parsed);
    const validation = validateContactSettings(sanitized);
    if (!validation.valid) {
      return { settings: { ...DEFAULT_CONTACT_SETTINGS }, hasLocalOverride: false };
    }
    return { settings: sanitized, hasLocalOverride: true };
  } catch {
    return { settings: { ...DEFAULT_CONTACT_SETTINGS }, hasLocalOverride: false };
  }
}

export function saveLocalContactSettings(settings: ContactSettings): void {
  if (typeof window === 'undefined') return;
  try {
    const sanitized = sanitizeContactSettings(settings);
    window.localStorage.setItem(CONTACT_STORAGE_KEY, JSON.stringify(sanitized));
  } catch {
    // ignore storage quota failures
  }
}

export function clearLocalContactSettings(): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(CONTACT_STORAGE_KEY);
  } catch {
    // ignore
  }
}
