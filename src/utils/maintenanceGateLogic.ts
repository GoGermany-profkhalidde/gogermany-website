import type { UserProfile } from '../types/account';
import {
  buildWhatsAppHref,
  DEFAULT_CONTACT_SETTINGS,
  resolveTelegramHref,
} from './contactConfig';

export const MAINTENANCE_COPY = {
  kickerDe: 'GOGERMANY · WARTUNGSMODUS',
  headlineDe: 'Wir bauen für euch um!',
  bodyDe:
    'Wir bauen für euch um! gogermany.club wird gerade modernisiert und ist bald wieder mit neuen Online-Kursen, Einstufungstest und Prüfungsvorbereitung (A1–C2) für euch da.',
  bodyAr:
    'منصة GoGermany قيد التطوير حالياً! سنعود قريباً بحلة جديدة مع دروس مباشرة أونلاين، اختبار تحديد المستوى، والتحضير للامتحانات (A1–C2).',
  whatsappCtaDe: 'Fragen? Schreib Prof. Khalid auf WhatsApp',
  tiktokHandle: '@prof.khalid.de',
  tiktokUrl: 'https://www.tiktok.com/@prof.khalid.de',
  adminLoginLabel: 'Admin-Login',
} as const;

export function isMaintenanceAdminBypassUser(
  user: Pick<UserProfile, 'role' | 'firebaseRole'> | null | undefined
): boolean {
  if (!user) return false;
  return user.role === 'admin' || user.firebaseRole === 'dozent';
}

/**
 * Determines whether the "Under Construction" screen must be displayed.
 * - When `maintenanceEnabled` is false: always returns false (normal site for all).
 * - When `maintenanceEnabled` is true: returns false ONLY for authenticated Admin/Dozent users,
 *   and true for all guests and regular students.
 */
export function shouldShowMaintenanceScreen(
  maintenanceEnabled: boolean,
  user: Pick<UserProfile, 'role' | 'firebaseRole'> | null | undefined
): boolean {
  if (!maintenanceEnabled) return false;
  return !isMaintenanceAdminBypassUser(user);
}

export function getMaintenanceWhatsAppHref(
  whatsappNumber: string = DEFAULT_CONTACT_SETTINGS.whatsapp
): string {
  const baseHref =
    buildWhatsAppHref(whatsappNumber) ?? 'https://wa.me/212607949632';
  const msg =
    'Hallo Prof. Khalid, ich habe eine Frage zu gogermany.club und den neuen Online-Kursen.';
  return `${baseHref}?text=${encodeURIComponent(msg)}`;
}

export function getMaintenanceTelegramHref(
  telegram: string = DEFAULT_CONTACT_SETTINGS.telegram
): string {
  return resolveTelegramHref(telegram) ?? 'https://t.me/ProfKhalidde';
}
