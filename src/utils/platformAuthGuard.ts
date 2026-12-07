import type { UserProfile } from '../types/account';
import { isDozentEmail } from './firebaseAuthHelpers';

export const AUTH_REQUIRED_PROMPT_DE =
  'Bitte melde dich an oder registriere dich, um diesen Bereich freizuschalten.';

export const AUTH_REQUIRED_PROMPT_AR =
  'يُرجى تسجيل الدخول أو إنشاء حساب جديد لفتح هذا القسم.';

export type PlatformAccessState =
  | 'admin'
  | 'approved'
  | 'pending'
  | 'blocked'
  | 'guest';

/**
 * Classifies the current user's platform-wide access level strictly based on
 * authentication state, Dozent allowlist, and Firestore `users/{uid}` status.
 */
export function resolvePlatformAccessState(
  user: UserProfile | null | undefined
): PlatformAccessState {
  if (!user) return 'guest';

  if (
    user.role === 'admin' ||
    user.firebaseRole === 'dozent' ||
    isDozentEmail(user.email)
  ) {
    return 'admin';
  }

  if (user.status === 'active') {
    return 'approved';
  }

  if (user.status === 'pending') {
    return 'pending';
  }

  return 'blocked';
}

/**
 * True only for Prof. Khalid (Admin/Dozent) or students explicitly approved
 * (`status === 'active'`) in Firestore `users/{uid}`.
 */
export function hasFullApprovedPlatformAccess(
  user: UserProfile | null | undefined
): boolean {
  const state = resolvePlatformAccessState(user);
  return state === 'admin' || state === 'approved';
}

/**
 * Enforces the strict "Übung Nr. 1 Gratis testen" preview rule:
 * - Approved students and Prof. Khalid can open all items.
 * - Guests and awaiting-approval students may ONLY open the very first item
 *   (`indexZeroBased === 0`) as a free preview.
 * - Blocked/paused/rejected accounts cannot open items.
 */
export function canAccessPreviewableItem(
  user: UserProfile | null | undefined,
  indexZeroBased: number
): boolean {
  const state = resolvePlatformAccessState(user);
  if (state === 'admin' || state === 'approved') return true;
  if (state === 'blocked') return false;
  return indexZeroBased === 0;
}

/**
 * Complete model exams & exam sets from Nr. 2 onwards are strictly locked
 * for guests and unapproved accounts.
 */
export function canAccessCompleteModelExam(
  user: UserProfile | null | undefined
): boolean {
  return hasFullApprovedPlatformAccess(user);
}

/**
 * The entire "Ausbildung & Bewerbungs-Studio" pillar is strictly locked
 * for unauthenticated guests and unapproved/pending/blocked accounts.
 */
export function canAccessCareerAusbildungPillar(
  user: UserProfile | null | undefined
): boolean {
  return hasFullApprovedPlatformAccess(user);
}

/**
 * Builds the exact German prompt shown in AuthModal when a guest clicks
 * a locked area or exercise.
 */
export function buildLockedAreaPrompt(areaName?: string): string {
  if (!areaName || !areaName.trim()) {
    return AUTH_REQUIRED_PROMPT_DE;
  }
  return `${AUTH_REQUIRED_PROMPT_DE} (${areaName.trim()})`;
}
