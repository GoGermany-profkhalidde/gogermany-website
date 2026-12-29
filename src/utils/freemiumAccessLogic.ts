import type { UserProfile } from '../types/account';
import {
  hasFullApprovedPlatformAccess,
  resolvePlatformAccessState,
} from './platformAuthGuard';

export type FreemiumModuleId =
  | 'b1-telc-spezial'
  | 'b1-lesen-t1'
  | 'b1-lesen-t2'
  | 'b1-lesen-t3'
  | 'b1-sprechen-t2'
  | 'b1-sprechen-t3'
  | 'b2-telc-masterclass'
  | 'b2-masterclass-lesen-sb'
  | 'b2-masterclass-hoeren'
  | 'b2-masterclass-muendlich'
  | 'b2-masterclass-schreiben'
  | 'b2-spezial-training'
  | 'telc-a2'
  | 'dozenten-studio'
  | 'admin'
  | (string & {});

export const FREEMIUM_WHATSAPP_NUMBER = '212607949632';

export const FREEMIUM_WHATSAPP_MESSAGE =
  'Hallo Prof. Khalid, ich möchte meinen Account auf gogermany.club freischalten lassen.';

const ADMIN_ONLY_MODULES = new Set<string>(['dozenten-studio', 'admin']);

/**
 * Central Freemium / Schnupper-Sperre rule across the entire gogermany.club platform.
 *
 * - Admin (Prof. Khalid): Everything is always unlocked (including Dozenten-Studio & Druckzentrale).
 * - Approved participants (`status === 'active'` in Firestore): Full access to all student modules,
 *   sets, audios and topics, but NO access to the Admin / Dozenten-Studio area.
 * - Guests (not logged in) & pending/unapproved users:
 *   - FREE to sample (`false`): Strictly the 1st item (`itemIndex === 0` / Set 01 / Thema 01) in every module.
 *   - LOCKED (`true`): All items from Nr. 02 (`itemIndex >= 1`) onward, invalid/negative indices,
 *     and the entire Dozenten-Studio / Admin area.
 * - Blocked accounts (`blocked` / `rejected` / `paused`): Locked everywhere.
 */
export function isLocked(
  moduleId: FreemiumModuleId,
  itemIndex: number,
  user: UserProfile | null | undefined
): boolean {
  const accessState = resolvePlatformAccessState(user);

  if (accessState === 'admin') {
    return false;
  }

  if (ADMIN_ONLY_MODULES.has(moduleId)) {
    return true;
  }

  if (accessState === 'approved') {
    return false;
  }

  if (accessState === 'blocked') {
    return true;
  }

  // Guests and pending/unapproved users: strictly index === 0 (Set 01 / Thema 01) is free.
  if (!Number.isInteger(itemIndex)) {
    return true;
  }

  return itemIndex !== 0;
}

/**
 * Convenience wrapper for 1-based set/topic numbers (e.g. Set 01 -> itemIndex 0).
 */
export function isItemNumberLocked(
  moduleId: FreemiumModuleId,
  itemNumberOneBased: number,
  user: UserProfile | null | undefined
): boolean {
  if (!Number.isInteger(itemNumberOneBased)) {
    return true;
  }
  return isLocked(moduleId, itemNumberOneBased - 1, user);
}

/**
 * Flag-based variant for workspace components that already receive
 * `(hasFullAccess, isAdmin)` derived from `hasFullApprovedPlatformAccess` / `isDozentUser`.
 */
export function isIndexLockedByFlags(
  moduleId: FreemiumModuleId,
  itemIndex: number,
  hasFullAccess: boolean,
  isAdmin = false
): boolean {
  if (isAdmin) {
    return false;
  }
  if (ADMIN_ONLY_MODULES.has(moduleId)) {
    return true;
  }
  if (hasFullAccess) {
    return false;
  }
  if (!Number.isInteger(itemIndex)) {
    return true;
  }
  return itemIndex !== 0;
}

/**
 * Guests & unapproved users cannot use "🎲 Zufälliges Set" to jump into locked sets >= 02.
 */
export function canUseRandomSetButton(
  hasFullAccess: boolean,
  isAdmin = false
): boolean {
  return Boolean(isAdmin || hasFullAccess);
}

/**
 * Printing / PDF export outside Dozenten-Studio is disabled for guests & unapproved users.
 * Admin (Prof. Khalid) always retains full print capability everywhere.
 */
export function canPrintOutsideDozentenStudio(
  user: UserProfile | null | undefined
): boolean {
  return resolvePlatformAccessState(user) === 'admin';
}

export interface DirectUrlGuardResult {
  allowed: boolean;
  blockedAreaLabel: string | null;
}

/**
 * Guards direct URL query parameters so guests & unapproved users cannot bypass
 * locks to open Dozenten-Studio, Admin, protected studios, or locked sets (>= 02).
 */
export function isDirectUrlAllowedForUser(
  params: URLSearchParams,
  user: UserProfile | null | undefined
): DirectUrlGuardResult {
  const accessState = resolvePlatformAccessState(user);

  if (accessState === 'admin') {
    return { allowed: true, blockedAreaLabel: null };
  }

  const rawView = (params.get('view') ?? '').trim().toLowerCase();
  if (
    rawView === 'lehrbuch' ||
    rawView === 'lehrbuch-a1-c2' ||
    rawView === 'lehrbuch-reihe' ||
    rawView === 'leseprobe' ||
    rawView === 'lehrbuch-leseprobe' ||
    rawView === 'leseprobe-a1' ||
    rawView === 'einstufungstest' ||
    rawView === 'placement-test' ||
    rawView === 'online-lernen' ||
    rawView === 'online-kurse' ||
    rawView === 'deutsch-online-lernen' ||
    rawView === 'selber-lernen' ||
    rawView === 'deutsch-selber-lernen' ||
    rawView === 'deutsch-lernen' ||
    rawView === 'pruefungen' ||
    rawView === 'pruefungsvorbereitung' ||
    rawView === 'telc-b1-spezial' ||
    rawView === 'telc-b2-spezial' ||
    rawView === 'telc-b2-schreiben' ||
    rawView === 'telc-b2-spezial-2' ||
    rawView === 'telc-b2-masterclass' ||
    rawView === 'newsroom' ||
    rawView === 'aktuelles' ||
    rawView === 'nachrichten'
  ) {
    return { allowed: true, blockedAreaLabel: null };
  }
  const rawDevPreview = (params.get('devPreview') ?? '').trim().toLowerCase();
  const hasDozentenFlag =
    params.has('dozentenStudio') ||
    params.has('dozenten-studio') ||
    params.has('admin') ||
    rawView === 'dozenten-studio' ||
    rawView === 'admin' ||
    rawDevPreview === 'dozenten-studio';

  if (hasDozentenFlag) {
    return {
      allowed: false,
      blockedAreaLabel: 'Dozenten-Studio & telc-Prüfungs-Druckzentrale (nur Admin)',
    };
  }

  const isApproved = hasFullApprovedPlatformAccess(user);

  if (
    !isApproved &&
    (rawView === 'career-studio' ||
      rawView === 'ausbildung-marokko' ||
      rawView === 'deutschland-center' ||
      rawView === 'grammar-worksheets')
  ) {
    return {
      allowed: false,
      blockedAreaLabel: 'Geschützter Vollzugangsbereich',
    };
  }

  if (!isApproved) {
    const numericTargetKeys = ['set', 'topic', 'exercise', 'item', 'theme', 'thema'];
    for (const key of numericTargetKeys) {
      const val = params.get(key);
      if (val !== null && val.trim() !== '') {
        const parsed = Number.parseInt(val.trim(), 10);
        if (!Number.isFinite(parsed) || parsed > 1 || parsed < 1) {
          return {
            allowed: false,
            blockedAreaLabel: `Übung / Set ${val.trim()} (Vollzugang erforderlich)`,
          };
        }
      }
    }
  }

  return { allowed: true, blockedAreaLabel: null };
}

/**
 * Builds the direct WhatsApp Business activation link with the exact prefilled German text.
 */
export function buildFreemiumWhatsAppHref(): string {
  return `https://wa.me/${FREEMIUM_WHATSAPP_NUMBER}?text=${encodeURIComponent(
    FREEMIUM_WHATSAPP_MESSAGE
  )}`;
}
