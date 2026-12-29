import type { AccountStatus, UserProfile } from '../types/account';
import {
  formatDisplayContactForStudent,
  isSyntheticStudentEmail,
  looksLikePhoneNumber,
} from './studentLoginHelpers';

export interface BilingualMessage {
  de: string;
  ar: string;
}

export interface ApprovalNotificationContent {
  username: string;
  badgeLabel: string;
  dismissLabel: string;
  message: BilingualMessage;
}

export type AdminNotificationChannelState =
  | {
      channel: 'whatsapp';
      phoneDisplay: string;
      whatsappHref: string;
      badgeLabel: string;
    }
  | {
      channel: 'in_app';
      badgeLabel: string;
      statusLabel: string;
      isUnread: boolean;
      isApproved: boolean;
    };

/**
 * Resolves the friendly username (`[Benutzername]`) shown in approval and pending messages.
 * Prefers `loginIdentifier`, then stripped synthetic email prefix, then `fullName`.
 */
export function resolveStudentUsername(user: {
  loginIdentifier?: string | null;
  fullName?: string | null;
  email?: string | null;
}): string {
  const loginId = (user.loginIdentifier || '').trim();
  if (loginId) return loginId;

  const email = (user.email || '').trim();
  if (email && isSyntheticStudentEmail(email)) {
    const localPart = email.slice(0, email.indexOf('@')).trim();
    if (localPart) return localPart;
  }

  const fullName = (user.fullName || '').trim();
  if (fullName) return fullName;

  if (email) {
    const atIndex = email.indexOf('@');
    return atIndex > 0 ? email.slice(0, atIndex) : email;
  }

  return 'Teilnehmer';
}

/**
 * Determines whether a student account has a valid phone/WhatsApp number available
 * for direct external WhatsApp notification.
 */
export function hasStudentWhatsAppContact(user: {
  email: string;
  loginIdentifier?: string;
  phone?: string;
  fullName?: string;
  targetLevel?: string;
}): boolean {
  const contact = formatDisplayContactForStudent(user);
  return Boolean(contact.whatsappHref && contact.phoneDisplay);
}

/**
 * Determines whether a student registered with username-only (no real email and no phone/WhatsApp).
 */
export function isUsernameOnlyStudent(user: {
  email: string;
  loginIdentifier?: string;
  phone?: string;
}): boolean {
  const hasRealEmail = Boolean(user.email && !isSyntheticStudentEmail(user.email));
  if (hasRealEmail) return false;
  const rawPhone = (user.phone || '').trim();
  if (rawPhone && looksLikePhoneNumber(rawPhone)) return false;
  const rawLoginId = (user.loginIdentifier || '').trim();
  if (rawLoginId && looksLikePhoneNumber(rawLoginId)) return false;
  return true;
}

/**
 * Determines whether the prominent in-app approval notification card and top-bar badge
 * should be displayed for the currently signed-in user.
 */
export function shouldShowApprovalNotification(
  user: Pick<
    UserProfile,
    'role' | 'firebaseRole' | 'status' | 'isApproved' | 'approvalNotificationUnread'
  > | null
): boolean {
  if (!user) return false;
  if (user.role === 'admin' || user.firebaseRole === 'dozent') return false;
  const approved = user.isApproved === true || user.status === 'active';
  return approved && user.approvalNotificationUnread === true;
}

/**
 * Builds the exact German & Arabic in-app approval notification copy with `[Benutzername]`.
 */
export function buildApprovalNotificationContent(user: {
  loginIdentifier?: string | null;
  fullName?: string | null;
  email?: string | null;
}): ApprovalNotificationContent {
  const username = resolveStudentUsername(user);
  return {
    username,
    badgeLabel: 'Account freigeschaltet ✓',
    dismissLabel: 'Verstanden / تم الفهم',
    message: {
      de: `Hallo ${username}! Dein Account auf gogermany.club wurde freigeschaltet. Du kannst ab sofort alle Bereiche (Deutsch-Lernzentrum A1–C2, Prüfungszentrum & Deutschland-Zentrum) nutzen. Viel Erfolg beim Lernen! – Prof. Khalid`,
      ar: `مرحباً ${username}! تم تفعيل حسابك على منصة gogermany.club بنجاح. يمكنك الآن الدخول والاستفادة من جميع الأقسام والدروس والامتحانات. بالتوفيق! – الأستاذ خالد`,
    },
  };
}

/**
 * Builds the exact German & Arabic waiting message shown when a pending student tries to log in
 * (or right after registration) before Prof. Khalid approves their account.
 */
export function buildPendingApprovalWaitingMessage(
  usernameOrHandle?: string | null
): BilingualMessage {
  const cleanName = (usernameOrHandle || '').trim() || 'Benutzer';
  return {
    de: `Dein Account (${cleanName}) wartet auf die Freischaltung durch Prof. Khalid. Logge dich später einfach wieder mit deinem Namen ein – du erhältst hier direkt die Bestätigung.`,
    ar: `حسابك (${cleanName}) في انتظار التفعيل من طرف الأستاذ خالد. أعد تسجيل الدخول باسمك لاحقاً وستظهر لك رسالة التفعيل هنا مباشرة.`,
  };
}

/**
 * Computes whether Prof. Khalid's admin view should show the WhatsApp notification button
 * or the In-App notification status indicator for a given student.
 */
export function resolveAdminStudentNotificationState(student: {
  email: string;
  loginIdentifier?: string;
  phone?: string;
  fullName?: string;
  targetLevel?: string;
  status: AccountStatus;
  isApproved?: boolean;
  approvalNotificationUnread?: boolean;
}): AdminNotificationChannelState {
  const contact = formatDisplayContactForStudent(student);
  if (contact.whatsappHref && contact.phoneDisplay) {
    return {
      channel: 'whatsapp',
      phoneDisplay: contact.phoneDisplay,
      whatsappHref: contact.whatsappHref,
      badgeLabel: 'Per WhatsApp benachrichtigen',
    };
  }

  const isApproved = student.isApproved === true || student.status === 'active';
  const isUnread = student.approvalNotificationUnread === true;

  let statusLabel = 'In-App-Benachrichtigung beim nächsten Login aktiv';
  if (isApproved && isUnread) {
    statusLabel = 'In-App-Benachrichtigung beim nächsten Login aktiv (ungelesen)';
  } else if (isApproved && student.approvalNotificationUnread === false) {
    statusLabel = 'In-App-Benachrichtigung vom Schüler bestätigt ✓';
  }

  return {
    channel: 'in_app',
    badgeLabel: 'In-App-Benachrichtigung beim nächsten Login aktiv',
    statusLabel,
    isUnread,
    isApproved,
  };
}

/**
 * Determines whether a Firestore admin status update is transitioning an account into
 * newly approved (`active`) status so that `approvalNotificationUnread = true` and
 * `approvedAt = serverTimestamp()` should be set without re-triggering on later edits.
 */
export function shouldTriggerApprovalNotificationOnAdminUpdate(params: {
  previousStatus?: AccountStatus | null;
  nextStatus?: AccountStatus;
}): boolean {
  if (params.nextStatus !== 'active') return false;
  return params.previousStatus !== 'active';
}
