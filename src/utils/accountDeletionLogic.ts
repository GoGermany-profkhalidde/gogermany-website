import type { UserProfile } from '../types/account';
import { isDozentEmail } from './firebaseAuthHelpers';
import { normalizeStudentPin, STUDENT_PIN_LENGTH } from './quickNameAuthLogic';
import { STUDENT_INTERNAL_EMAIL_DOMAIN } from './studentLoginHelpers';

export type AccountDeletionReauthKind = 'pin' | 'password' | 'google';

export interface BilingualDeletionMessage {
  de: string;
  ar: string;
}

export interface DeleteConfirmationValidation {
  ok: boolean;
  error?: BilingualDeletionMessage;
}

/**
 * Only non-admin student accounts may self-delete inside the app.
 * Admin/Dozent accounts (Prof. Khalid) are protected from accidental self-deletion.
 */
export function canSelfDeleteAccount(
  user: Pick<UserProfile, 'role' | 'firebaseRole' | 'email'> | null | undefined
): boolean {
  if (!user) return false;
  if (user.role === 'admin' || user.firebaseRole === 'dozent') return false;
  if (user.email && isDozentEmail(user.email)) return false;
  return true;
}

/**
 * Detects whether a Firebase Auth email belongs to a Name + 6-digit PIN student account
 * (`q.<slug>.<16-hex-hash>@student.gogermany.club`) and extracts the 16-hex hash if so.
 */
export function extractQuickPinHashFromEmail(email: string | null | undefined): string | null {
  if (!email) return null;
  const normalized = email.trim().toLowerCase();
  const escapedDomain = STUDENT_INTERNAL_EMAIL_DOMAIN.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const match = normalized.match(new RegExp(`^q\\.[^.]+\\.([0-9a-f]{16})@${escapedDomain}$`));
  return match ? match[1] : null;
}

/**
 * Determines which re-authentication method is needed if Firebase requires a fresh login
 * before deleting an account.
 */
export function detectAccountReauthKind(input: {
  email?: string | null;
  providerIds?: readonly string[];
}): AccountDeletionReauthKind {
  if (extractQuickPinHashFromEmail(input.email)) {
    return 'pin';
  }
  const providers = input.providerIds ?? [];
  if (providers.includes('google.com') && !providers.includes('password')) {
    return 'google';
  }
  return 'password';
}

/**
 * Derives the exact Firebase EmailAuthProvider password needed for re-authentication
 * given the user's raw input (either a 6-digit PIN for quick-PIN accounts or a regular password).
 */
export function resolveDeletionReauthPassword(
  authEmail: string | null | undefined,
  rawSecret: string
): { ok: true; password: string } | { ok: false; error: BilingualDeletionMessage } {
  const quickHash = extractQuickPinHashFromEmail(authEmail);
  if (quickHash) {
    const pin = normalizeStudentPin(rawSecret);
    if (pin.length !== STUDENT_PIN_LENGTH) {
      return {
        ok: false,
        error: {
          de: 'Bitte gib deinen 6-stelligen Geheimcode (PIN) zur Sicherheitsbestätigung ein.',
          ar: 'يرجى إدخال الرمز السري المكون من 6 أرقام لتأكيد الحذف.',
        },
      };
    }
    return { ok: true, password: `GGpin6_${quickHash}_${pin}` };
  }

  const trimmed = rawSecret ?? '';
  if (trimmed.length < 6) {
    return {
      ok: false,
      error: {
        de: 'Bitte gib dein Passwort (mindestens 6 Zeichen) zur Sicherheitsbestätigung ein.',
        ar: 'يرجى إدخال كلمة المرور (6 أحرف على الأقل) لتأكيد الحذف.',
      },
    };
  }
  return { ok: true, password: trimmed };
}

/**
 * Checks whether the Firebase session's lastSignInTime is fresh enough (within 4 minutes)
 * to execute `deleteUser()` without first triggering `auth/requires-recent-login`.
 */
export function isRecentSignInForDeletion(
  lastSignInTime: string | null | undefined,
  nowMs: number = Date.now(),
  maxAgeMs: number = 4 * 60 * 1000
): boolean {
  if (!lastSignInTime) return false;
  const parsed = Date.parse(lastSignInTime);
  if (!Number.isFinite(parsed)) return false;
  const age = nowMs - parsed;
  return age >= -60_000 && age <= maxAgeMs;
}

/**
 * Validates the user's explicit confirmation checkbox before irreversible deletion starts.
 */
export function validateDeleteConfirmation(acceptedIrreversible: boolean): DeleteConfirmationValidation {
  if (!acceptedIrreversible) {
    return {
      ok: false,
      error: {
        de: 'Bitte bestätige zuerst das Kontrollkästchen, dass dein Konto und alle Daten unwiderruflich gelöscht werden.',
        ar: 'يرجى تأكيد مربع الاختيار أولاً بأن حسابك وجميع بياناتك ستُحذف نهائياً دون إمكانية الاسترجاع.',
      },
    };
  }
  return { ok: true };
}

/**
 * Extracts a Firebase error code if present.
 */
export function extractErrorCode(err: unknown): string {
  if (
    typeof err === 'object' &&
    err !== null &&
    'code' in err &&
    typeof (err as { code?: unknown }).code === 'string'
  ) {
    return (err as { code: string }).code;
  }
  return '';
}

export function isRequiresRecentLoginError(err: unknown): boolean {
  return extractErrorCode(err) === 'auth/requires-recent-login';
}

/**
 * Maps Firebase Auth / Firestore deletion errors to clear bilingual DE + AR user guidance.
 */
export function mapAccountDeletionError(
  err: unknown,
  reauthKind: AccountDeletionReauthKind = 'password'
): { message: BilingualDeletionMessage; needsReauth: boolean } {
  const code = extractErrorCode(err);

  if (code === 'auth/requires-recent-login') {
    return {
      needsReauth: true,
      message:
        reauthKind === 'pin'
          ? {
              de: 'Aus Sicherheitsgründen gib bitte noch einmal deinen 6-stelligen Geheimcode (PIN) ein, um die Löschung abzuschließen.',
              ar: 'لأسباب أمنية، يرجى إعادة إدخال الرمز السري (6 أرقام) لإتمام حذف الحساب نهائياً.',
            }
          : reauthKind === 'google'
            ? {
                de: 'Aus Sicherheitsgründen bestätige bitte kurz dein Google-Konto, um die Löschung abzuschließen.',
                ar: 'لأسباب أمنية، يرجى تأكيد حساب Google الخاص بك لإتمام حذف الحساب نهائياً.',
              }
            : {
                de: 'Aus Sicherheitsgründen gib bitte noch einmal dein Passwort ein, um die Löschung abzuschließen.',
                ar: 'لأسباب أمنية، يرجى إعادة إدخال كلمة المرور الخاصة بك لإتمام حذف الحساب نهائياً.',
              },
    };
  }

  if (
    code === 'auth/wrong-password' ||
    code === 'auth/invalid-credential' ||
    code === 'auth/invalid-login-credentials'
  ) {
    return {
      needsReauth: true,
      message:
        reauthKind === 'pin'
          ? {
              de: 'Der eingegebene 6-stellige Geheimcode stimmt nicht. Bitte prüfe deine Eingabe.',
              ar: 'الرمز السري المكون من 6 أرقام غير صحيح. يرجى التحقق والمحاولة مرة أخرى.',
            }
          : {
              de: 'Das eingegebene Passwort ist nicht korrekt. Bitte prüfe deine Eingabe.',
              ar: 'كلمة المرور المدخلة غير صحيحة. يرجى التحقق والمحاولة مرة أخرى.',
            },
    };
  }

  if (code === 'auth/popup-closed-by-user' || code === 'auth/cancelled-popup-request') {
    return {
      needsReauth: true,
      message: {
        de: 'Die Sicherheitsbestätigung wurde abgebrochen. Dein Konto wurde nicht gelöscht.',
        ar: 'تم إلغاء التحقق الأمني. لم يتم حذف حسابك.',
      },
    };
  }

  if (code === 'auth/network-request-failed') {
    return {
      needsReauth: false,
      message: {
        de: 'Keine Internetverbindung. Bitte prüfe deine Verbindung und versuche es erneut.',
        ar: 'لا يوجد اتصال بالإنترنت. يرجى التحقق من الشبكة والمحاولة مجدداً.',
      },
    };
  }

  if (code === 'auth/too-many-requests') {
    return {
      needsReauth: false,
      message: {
        de: 'Zu viele Versuche in kurzer Zeit. Bitte warte kurz und versuche es dann erneut.',
        ar: 'محاولات كثيرة في وقت قصير. يرجى الانتظار قليلاً ثم المحاولة مرة أخرى.',
      },
    };
  }

  if (code === 'permission-denied') {
    return {
      needsReauth: false,
      message: {
        de: 'Die Kontolöschung konnte wegen fehlender Berechtigung nicht abgeschlossen werden. Bitte melde dich neu an oder kontaktiere Prof. Khalid.',
        ar: 'تعذّر إتمام حذف الحساب بسبب صلاحيات قاعدة البيانات. يرجى إعادة تسجيل الدخول أو التواصل مع الأستاذ خالد.',
      },
    };
  }

  return {
    needsReauth: false,
    message: {
      de: 'Dein Konto konnte momentan nicht gelöscht werden. Bitte versuche es erneut oder kontaktiere Prof. Khalid über WhatsApp/E-Mail.',
      ar: 'تعذّر حذف الحساب في الوقت الحالي. يرجى المحاولة مجدداً أو التواصل مع الأستاذ خالد عبر واتساب أو البريد الإلكتروني.',
    },
  };
}
