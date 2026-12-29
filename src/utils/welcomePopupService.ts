import { doc, getDoc, serverTimestamp, setDoc, updateDoc } from 'firebase/firestore';
import { db } from '../firebase';
import type { UserProfile } from '../types/account';
import { DEFAULT_CONTACT_SETTINGS } from './contactConfig';
import {
  isFirestoreQuotaCircuitOpen,
  isFirestoreQuotaError,
  markFirestoreQuotaExhausted,
} from './firestoreQuotaGuard';

export const WELCOME_POPUP_CONFIG_STORAGE_KEY = 'gogermany_welcome_popup_config_v1';
export const WELCOME_SEEN_STORAGE_PREFIX = 'gogermany_welcome_seen_v1_';
export const WELCOME_POPUP_EVENT = 'gogermany:welcome-popup-config-updated';

export interface WelcomePopupConfig {
  activeTitleDe: string;
  activeTitleAr: string;
  activeStep1: string;
  activeStep2: string;
  activeStep3: string;
  pendingTitleDe: string;
  pendingTitleAr: string;
  pendingNoticeDe: string;
  whatsappNumber: string;
}

export const DEFAULT_WELCOME_POPUP_CONFIG: WelcomePopupConfig = {
  activeTitleDe: 'Herzlich willkommen im Kurs, [Name]! Dein Zugang ist aktiv.',
  activeTitleAr: 'مرحباً بك في منصتنا يا [Name]! تم تفعيل حسابك بنجاح.',
  activeStep1: 'Wähle dein Niveau (A1, A2, B1 oder B2) unter Deutsch lernen.',
  activeStep2: 'Trainiere gezielt für TELC, Goethe oder ÖSD unter Prüfungsvorbereitung.',
  activeStep3: 'Nutze das Ausbildung- & Bewerbungs-Studio für deinen Weg nach Deutschland.',
  pendingTitleDe: 'Willkommen bei GoGermany, [Name]! Deine Registrierung ist eingegangen.',
  pendingTitleAr: 'مرحباً بك في GoGermany يا [Name]! تم استلام تسجيلك بنجاح.',
  pendingNoticeDe:
    'Du kannst die ersten Übungen sofort kostenlos testen. Für die vollständige Freischaltung aller Niveaus und telc-Prüfungen melde dich kurz bei Prof. Khalid.',
  whatsappNumber: DEFAULT_CONTACT_SETTINGS.whatsapp,
};

const WHATSAPP_PATTERN = /^[+0-9 ()-]{6,32}$/;

/**
 * Replaces the `[Name]` placeholder with the student's display name (fallback: "Teilnehmer").
 */
export function formatWelcomeTextWithName(
  template: string,
  studentName?: string | null
): string {
  const safeName = (studentName || '').trim() || 'Teilnehmer';
  return template.replace(/\[name\]/gi, safeName);
}

/**
 * Builds a prefilled WhatsApp link (`https://wa.me/...`) containing the student's name and email
 * so pending learners can request full account activation from Prof. Khalid in one tap.
 */
export function buildWelcomeWhatsAppRequestUrl(
  whatsappNumber: string,
  student: { fullName?: string | null; email?: string | null }
): string {
  const digits = (whatsappNumber || DEFAULT_CONTACT_SETTINGS.whatsapp).replace(/\D+/g, '');
  const safeDigits = digits.length >= 6 ? digits : '212607949632';
  const name = (student.fullName || '').trim() || 'Neuer Teilnehmer';
  const email = (student.email || '').trim();
  const details = email ? `Name: ${name}\nE-Mail: ${email}` : `Name: ${name}`;
  const message = `Hallo Prof. Khalid, ich habe mich gerade auf GoGermany (gogermany.club) registriert und bitte um die vollständige Freischaltung meines Kontos.\n${details}`;
  return `https://wa.me/${safeDigits}?text=${encodeURIComponent(message)}`;
}

/**
 * Validates and bounds welcome popup settings verbatim against `firebase-blueprint.json`
 * (`WelcomePopupSettings`) so Firestore rules and frontend stay 100% synchronized.
 */
export function validateAndNormalizeWelcomePopupConfig(
  input: Partial<WelcomePopupConfig> | null | undefined
): {
  valid: boolean;
  config: WelcomePopupConfig;
  errorDe?: string;
} {
  const merged: WelcomePopupConfig = {
    activeTitleDe: (input?.activeTitleDe ?? DEFAULT_WELCOME_POPUP_CONFIG.activeTitleDe).trim(),
    activeTitleAr: (input?.activeTitleAr ?? DEFAULT_WELCOME_POPUP_CONFIG.activeTitleAr).trim(),
    activeStep1: (input?.activeStep1 ?? DEFAULT_WELCOME_POPUP_CONFIG.activeStep1).trim(),
    activeStep2: (input?.activeStep2 ?? DEFAULT_WELCOME_POPUP_CONFIG.activeStep2).trim(),
    activeStep3: (input?.activeStep3 ?? DEFAULT_WELCOME_POPUP_CONFIG.activeStep3).trim(),
    pendingTitleDe: (input?.pendingTitleDe ?? DEFAULT_WELCOME_POPUP_CONFIG.pendingTitleDe).trim(),
    pendingTitleAr: (input?.pendingTitleAr ?? DEFAULT_WELCOME_POPUP_CONFIG.pendingTitleAr).trim(),
    pendingNoticeDe: (
      input?.pendingNoticeDe ?? DEFAULT_WELCOME_POPUP_CONFIG.pendingNoticeDe
    ).trim(),
    whatsappNumber: (input?.whatsappNumber ?? DEFAULT_WELCOME_POPUP_CONFIG.whatsappNumber).trim(),
  };

  if (merged.activeTitleDe.length < 2 || merged.activeTitleDe.length > 200) {
    return {
      valid: false,
      config: merged,
      errorDe: 'Der deutsche Titel (Aktiv) muss zwischen 2 und 200 Zeichen lang sein.',
    };
  }
  if (merged.activeTitleAr.length < 2 || merged.activeTitleAr.length > 200) {
    return {
      valid: false,
      config: merged,
      errorDe: 'Der arabische Titel (Aktiv) muss zwischen 2 und 200 Zeichen lang sein.',
    };
  }
  if (
    merged.activeStep1.length < 2 ||
    merged.activeStep1.length > 260 ||
    merged.activeStep2.length < 2 ||
    merged.activeStep2.length > 260 ||
    merged.activeStep3.length < 2 ||
    merged.activeStep3.length > 260
  ) {
    return {
      valid: false,
      config: merged,
      errorDe: 'Jeder Schritt im 3-Schritte-Startplan muss zwischen 2 und 260 Zeichen lang sein.',
    };
  }
  if (merged.pendingTitleDe.length < 2 || merged.pendingTitleDe.length > 200) {
    return {
      valid: false,
      config: merged,
      errorDe: 'Der deutsche Titel (Wartend) muss zwischen 2 und 200 Zeichen lang sein.',
    };
  }
  if (merged.pendingTitleAr.length < 2 || merged.pendingTitleAr.length > 200) {
    return {
      valid: false,
      config: merged,
      errorDe: 'Der arabische Titel (Wartend) muss zwischen 2 und 200 Zeichen lang sein.',
    };
  }
  if (merged.pendingNoticeDe.length < 5 || merged.pendingNoticeDe.length > 500) {
    return {
      valid: false,
      config: merged,
      errorDe: 'Der Hinweistext für wartende Schüler muss zwischen 5 und 500 Zeichen lang sein.',
    };
  }
  if (
    !WHATSAPP_PATTERN.test(merged.whatsappNumber) ||
    merged.whatsappNumber.replace(/\D+/g, '').length < 6
  ) {
    return {
      valid: false,
      config: merged,
      errorDe: 'Bitte gib eine gültige WhatsApp-Nummer ein (z. B. +212607949632).',
    };
  }

  return { valid: true, config: merged };
}

/**
 * Pure predicate determining whether the automatic first-login welcome modal should appear.
 * Shows only once per student account (never for Admin/Dozent, never for paused/rejected/deleted,
 * never again once `welcomeSeen` is true in Firestore or localStorage).
 */
export function shouldShowFirstLoginWelcomeModal(
  user: Pick<UserProfile, 'id' | 'role' | 'status' | 'welcomeSeen'> | null | undefined,
  seenInLocalStorage: boolean
): boolean {
  if (!user || !user.id) return false;
  if (user.role !== 'student') return false;
  if (user.status !== 'active' && user.status !== 'pending') return false;
  if (user.welcomeSeen === true) return false;
  if (seenInLocalStorage) return false;
  return true;
}

export function hasSeenWelcomeLocally(uid: string): boolean {
  if (!uid) return false;
  try {
    if (typeof window === 'undefined' || !window.localStorage) return false;
    return window.localStorage.getItem(`${WELCOME_SEEN_STORAGE_PREFIX}${uid}`) === '1';
  } catch {
    return false;
  }
}

export function markWelcomeSeenLocally(uid: string): void {
  if (!uid) return;
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.setItem(`${WELCOME_SEEN_STORAGE_PREFIX}${uid}`, '1');
    }
  } catch {
    // ignore storage failures
  }
}

/**
 * Marks `welcomeSeen = true` immediately in localStorage and asynchronously in Firestore `users/{uid}`
 * so the student is never prompted again across sessions or devices.
 */
export async function markWelcomeSeenForUser(uid: string): Promise<void> {
  if (!uid) return;
  markWelcomeSeenLocally(uid);
  if (isFirestoreQuotaCircuitOpen()) return;
  try {
    const userRef = doc(db, 'users', uid);
    await updateDoc(userRef, {
      welcomeSeen: true,
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    if (isFirestoreQuotaError(err)) {
      markFirestoreQuotaExhausted();
    }
    // Fail quietly: localStorage flag already prevents repeat popups on this device
  }
}

let sessionConfigFetched = false;
let sessionCachedConfig: WelcomePopupConfig | null = null;

export function loadCachedWelcomePopupConfig(): WelcomePopupConfig {
  if (sessionCachedConfig) return sessionCachedConfig;
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      return DEFAULT_WELCOME_POPUP_CONFIG;
    }
    const raw = window.localStorage.getItem(WELCOME_POPUP_CONFIG_STORAGE_KEY);
    if (!raw) return DEFAULT_WELCOME_POPUP_CONFIG;
    const parsed = JSON.parse(raw) as Partial<WelcomePopupConfig>;
    const checked = validateAndNormalizeWelcomePopupConfig(parsed);
    return checked.valid ? checked.config : DEFAULT_WELCOME_POPUP_CONFIG;
  } catch {
    return DEFAULT_WELCOME_POPUP_CONFIG;
  }
}

function writeCachedWelcomePopupConfig(config: WelcomePopupConfig): void {
  sessionCachedConfig = config;
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.setItem(WELCOME_POPUP_CONFIG_STORAGE_KEY, JSON.stringify(config));
    }
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent(WELCOME_POPUP_EVENT, { detail: { config } }));
    }
  } catch {
    // ignore storage errors
  }
}

/**
 * Fetches editable welcome modal settings from `/site_settings/welcome_popup` at most once
 * per browser session, falling back gracefully to localStorage or official GoGermany defaults.
 */
export async function fetchWelcomePopupConfig(
  forceRefresh = false
): Promise<WelcomePopupConfig> {
  if (sessionConfigFetched && !forceRefresh && sessionCachedConfig) {
    return sessionCachedConfig;
  }
  if (isFirestoreQuotaCircuitOpen()) {
    return loadCachedWelcomePopupConfig();
  }
  try {
    const ref = doc(db, 'site_settings', 'welcome_popup');
    const snap = await getDoc(ref);
    sessionConfigFetched = true;
    if (!snap.exists()) {
      return loadCachedWelcomePopupConfig();
    }
    const checked = validateAndNormalizeWelcomePopupConfig(
      snap.data() as Partial<WelcomePopupConfig>
    );
    const resolved = checked.valid ? checked.config : DEFAULT_WELCOME_POPUP_CONFIG;
    writeCachedWelcomePopupConfig(resolved);
    return resolved;
  } catch (err) {
    if (isFirestoreQuotaError(err)) {
      markFirestoreQuotaExhausted();
    }
    sessionConfigFetched = true;
    return loadCachedWelcomePopupConfig();
  }
}

/**
 * Saves updated welcome modal texts & WhatsApp number to Firestore `/site_settings/welcome_popup`
 * (Admin only) and updates local cache immediately.
 */
export async function saveWelcomePopupConfig(
  input: Partial<WelcomePopupConfig>
): Promise<{
  config: WelcomePopupConfig;
  savedToCloud: boolean;
}> {
  const checked = validateAndNormalizeWelcomePopupConfig(input);
  if (!checked.valid) {
    throw new Error(checked.errorDe || 'Bitte prüfe deine Eingaben für das Willkommens-Pop-up.');
  }

  writeCachedWelcomePopupConfig(checked.config);
  sessionConfigFetched = true;

  if (isFirestoreQuotaCircuitOpen()) {
    return { config: checked.config, savedToCloud: false };
  }

  try {
    const ref = doc(db, 'site_settings', 'welcome_popup');
    await setDoc(ref, {
      ...checked.config,
      updatedAt: serverTimestamp(),
    });
    return { config: checked.config, savedToCloud: true };
  } catch (err) {
    if (isFirestoreQuotaError(err)) {
      markFirestoreQuotaExhausted();
      return { config: checked.config, savedToCloud: false };
    }
    throw err;
  }
}
