import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  signInWithRedirect,
  signOut,
  updateProfile,
} from 'firebase/auth';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  ExternalLink,
  Eye,
  EyeOff,
  KeyRound,
  Lock,
  LogIn,
  ShieldCheck,
  User,
  X,
} from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import { auth, googleProvider } from '../firebase';
import type {
  ExamProvider,
  ExerciseProgress,
  UiLanguage,
} from '../types/exam';
import {
  getAccountAccessMessage,
  isDozentEmail,
  mapFirebaseAuthError,
  normalizeRegistrationPreferences,
  type BlockedAuthReason,
  type RegistrationPreferences,
} from '../utils/firebaseAuthHelpers';
import {
  authenticateFirestoreUserWithApproval,
  type HydratedFirebaseSession,
} from '../utils/firebaseUserService';
import {
  QUICK_PIN_MISMATCH_ERROR,
  STUDENT_PIN_LENGTH,
  buildQuickPendingNotice,
  buildQuickStudentCredentials,
  normalizeStudentPin,
  saveQuickStudentSession,
} from '../utils/quickNameAuthLogic';
import {
  mapSimpleAuthError,
  validateSimpleLoginInput,
  type TrilingualErrorMessage,
} from '../utils/studentLoginHelpers';

export type AuthModalMode = 'register' | 'login';

export const PENDING_REG_PREFS_STORAGE_KEY = 'gogermany-pending-reg-prefs-v1';
export const PENDING_AUTH_MODE_STORAGE_KEY = 'gogermany-pending-auth-mode-v1';

export interface AuthStatusNotice {
  reason: BlockedAuthReason;
  email?: string;
  displayName?: string;
}

interface AuthModalProps {
  open: boolean;
  initialMode?: AuthModalMode;
  lang?: UiLanguage;
  defaultProvider?: ExamProvider;
  accessPrompt?: string | null;
  initialError?: string | null;
  initialStatusNotice?: AuthStatusNotice | null;
  localProgressMap: Record<string, ExerciseProgress>;
  onAuthFlowStart?: () => void;
  onAuthFlowEnd?: () => void;
  onClose: () => void;
  onAuthenticated: (session: HydratedFirebaseSession) => void;
}

function GoogleLogoSvg() {
  return (
    <svg className="h-4.5 w-4.5 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.3h6.46a5.52 5.52 0 0 1-2.39 3.62v3h3.87c2.26-2.08 3.55-5.15 3.55-8.65z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.07 7.94-2.91l-3.87-3c-1.07.72-2.45 1.15-4.07 1.15-3.13 0-5.78-2.11-6.73-4.96H1.27v3.1A12 12 0 0 0 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.27 14.28A7.22 7.22 0 0 1 4.9 12c0-.79.14-1.56.37-2.28v-3.1H1.27A12 12 0 0 0 0 12c0 1.94.46 3.77 1.27 5.38l4-3.1z"
      />
      <path
        fill="#EA4335"
        d="M12 4.76c1.76 0 3.34.61 4.58 1.8l3.44-3.44C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.27 6.62l4 3.1c.95-2.85 3.6-4.96 6.73-4.96z"
      />
    </svg>
  );
}

function getFirebaseErrorCode(err: unknown): string {
  if (
    typeof err === 'object' &&
    err !== null &&
    'code' in err &&
    typeof (err as { code?: unknown }).code === 'string'
  ) {
    return (err as { code: string }).code;
  }
  return 'auth/unknown';
}

export function AuthModal({
  open,
  initialMode = 'login',
  lang = 'de',
  defaultProvider = 'telc',
  accessPrompt,
  initialError,
  initialStatusNotice = null,
  localProgressMap,
  onAuthFlowStart,
  onAuthFlowEnd,
  onClose,
  onAuthenticated,
}: AuthModalProps) {
  // Default view: 2-field student quick access (Name + 6-digit PIN); secondary view: discreet Admin-Login (Prof. Khalid)
  const [adminViewOpen, setAdminViewOpen] = useState(false);

  // Student Name + 6-digit PIN state
  const [studentName, setStudentName] = useState('');
  const [studentPin, setStudentPin] = useState('');
  const [showStudentPin, setShowStudentPin] = useState(false);
  const [quickValidationError, setQuickValidationError] = useState<{
    ar: string;
    de: string;
  } | null>(null);
  const [quickPendingName, setQuickPendingName] = useState<string | null>(null);
  const [quickPendingIsNew, setQuickPendingIsNew] = useState(false);

  // Admin (Prof. Khalid) & legacy password login state
  const [adminIdentifier, setAdminIdentifier] = useState('');
  const [adminPassword, setAdminPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [trilingualError, setTrilingualError] = useState<TrilingualErrorMessage | null>(null);
  const [providerDisabledError, setProviderDisabledError] = useState(false);
  const [statusNotice, setStatusNotice] = useState<AuthStatusNotice | null>(initialStatusNotice);
  const [unauthorizedDomain, setUnauthorizedDomain] = useState<string | null>(null);
  const [copiedDomain, setCopiedDomain] = useState(false);

  const busy = loading || googleLoading;
  const firebaseProjectId = auth.app.options.projectId;
  const firebaseAuthSettingsUrl = firebaseProjectId
    ? `https://console.firebase.google.com/project/${firebaseProjectId}/authentication/settings`
    : 'https://console.firebase.google.com/';
  const firebaseAuthProvidersUrl = firebaseProjectId
    ? `https://console.firebase.google.com/project/${firebaseProjectId}/authentication/providers`
    : 'https://console.firebase.google.com/';

  const clearFeedback = () => {
    setError(null);
    setTrilingualError(null);
    setQuickValidationError(null);
    setQuickPendingName(null);
    setQuickPendingIsNew(false);
    setProviderDisabledError(false);
    setStatusNotice(null);
    setUnauthorizedDomain(null);
    setCopiedDomain(false);
  };

  useEffect(() => {
    if (!open) return;
    setAdminViewOpen(false);
    setQuickValidationError(null);
    setQuickPendingName(null);
    setQuickPendingIsNew(false);
    setError(initialError || null);
    setTrilingualError(null);
    setProviderDisabledError(false);
    setStatusNotice(initialStatusNotice || null);
    setUnauthorizedDomain(null);
    setCopiedDomain(false);
    setShowPassword(false);
    setShowStudentPin(false);
    setStudentPin('');
    setLoading(false);
    setGoogleLoading(false);
  }, [open, initialMode, initialError, initialStatusNotice]);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && !busy) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, busy, onClose]);

  if (!open) return null;

  const handleCopyDomain = async () => {
    if (!unauthorizedDomain || !navigator.clipboard?.writeText) return;
    try {
      await navigator.clipboard.writeText(unauthorizedDomain);
      setCopiedDomain(true);
      window.setTimeout(() => setCopiedDomain(false), 2500);
    } catch {
      // Clipboard API may be unavailable in restricted frames
    }
  };

  /**
   * Unified 2-Field Student Access (Name + 6-Digit PIN, No Email):
   * - Matching Name + 6-digit PIN & approved -> Immediate login + persistent session.
   * - Matching Name + 6-digit PIN & pending -> Friendly bilingual waiting box.
   * - New Name + 6-digit PIN -> Auto-register as `pending` in Firestore (saving `studentPin`) + waiting box.
   * - Existing Name with DIFFERENT 6-digit PIN -> Denied with exact duplicate-name / wrong-PIN notice.
   */
  const handleQuickNameSubmit = async (e: FormEvent) => {
    e.preventDefault();
    clearFeedback();

    const trimmedRaw = studentName.trim();
    if (isDozentEmail(trimmedRaw)) {
      setAdminIdentifier(trimmedRaw);
      setAdminViewOpen(true);
      return;
    }

    const validation = buildQuickStudentCredentials(studentName, studentPin);
    if (!validation.ok) {
      setQuickValidationError({ ar: validation.ar, de: validation.de });
      return;
    }

    const { credentials } = validation;
    const registrationPrefs: RegistrationPreferences = normalizeRegistrationPreferences({
      displayName: credentials.displayName,
      targetLevel: 'A1',
      preferredProvider: defaultProvider,
      uiLanguage: lang,
      loginIdentifier: credentials.displayName,
      studentPin: credentials.pin,
      authMethod: 'password',
    });

    setLoading(true);
    onAuthFlowStart?.();

    try {
      // Step 1: Attempt sign-in for existing quick-access student (Case A or Case B)
      try {
        const existingCred = await signInWithEmailAndPassword(
          auth,
          credentials.authEmail,
          credentials.authKey
        );

        let result = await authenticateFirestoreUserWithApproval(existingCred.user, {
          mode: 'login',
          localProgressMap,
        });

        // If Firebase Auth account exists without a Firestore user doc, register as pending (Case C)
        if (result.outcome === 'not_registered') {
          result = await authenticateFirestoreUserWithApproval(existingCred.user, {
            mode: 'register',
            localProgressMap,
            registrationPrefs,
          });
        }

        if (result.outcome === 'approved') {
          // Case A: Approved -> stay logged in permanently via Firebase Auth + localStorage
          saveQuickStudentSession({
            uid: result.session.user.id,
            displayName: credentials.displayName,
          });
          onAuthenticated(result.session);
          onClose();
          return;
        }

        await signOut(auth).catch(() => {});

        if (result.outcome === 'pending_existing' || result.outcome === 'pending_new') {
          // Case B: Already registered and waiting for Prof. Khalid's approval
          setQuickPendingName(credentials.displayName);
          setQuickPendingIsNew(result.outcome === 'pending_new');
          return;
        }

        setStatusNotice({
          reason: result.outcome,
          email: credentials.displayName,
          displayName: credentials.displayName,
        });
        return;
      } catch (signInErr) {
        const code = getFirebaseErrorCode(signInErr);
        const shouldCreateNewAccount =
          code === 'auth/user-not-found' ||
          code === 'auth/invalid-credential' ||
          code === 'auth/wrong-password';

        if (!shouldCreateNewAccount) {
          throw signInErr;
        }
      }

      // Step 2: Case C — New name: auto-create pending student account for 1-click Admin approval
      const newCred = await createUserWithEmailAndPassword(
        auth,
        credentials.authEmail,
        credentials.authKey
      );

      await updateProfile(newCred.user, {
        displayName: credentials.displayName,
      }).catch(() => {});

      const regResult = await authenticateFirestoreUserWithApproval(newCred.user, {
        mode: 'register',
        localProgressMap,
        registrationPrefs,
      });

      if (regResult.outcome === 'approved') {
        saveQuickStudentSession({
          uid: regResult.session.user.id,
          displayName: credentials.displayName,
        });
        onAuthenticated(regResult.session);
        onClose();
        return;
      }

      await signOut(auth).catch(() => {});
      setQuickPendingName(credentials.displayName);
      setQuickPendingIsNew(true);
    } catch (err) {
      const code = getFirebaseErrorCode(err);
      if (code === 'auth/email-already-in-use') {
        setQuickValidationError({
          ar: QUICK_PIN_MISMATCH_ERROR.ar,
          de: QUICK_PIN_MISMATCH_ERROR.de,
        });
      } else if (code === 'auth/network-request-failed') {
        setQuickValidationError({
          ar: 'لا يوجد اتصال بالإنترنت حالياً. يرجى التحقق من الشبكة والمحاولة مجدداً.',
          de: 'Netzwerkfehler – bitte prüfe deine Internetverbindung und versuche es erneut.',
        });
      } else if (code === 'auth/too-many-requests') {
        setQuickValidationError({
          ar: 'محاولات كثيرة في وقت قصير. انتظر قليلاً ثم أعد المحاولة.',
          de: 'Zu viele Versuche in kurzer Zeit. Bitte warte kurz und versuche es erneut.',
        });
      } else {
        const mapped = mapSimpleAuthError(err, 'register');
        setTrilingualError(mapped.error);
        setProviderDisabledError(Boolean(mapped.isProviderDisabled));
      }
    } finally {
      onAuthFlowEnd?.();
      setLoading(false);
    }
  };

  /**
   * Prof. Khalid Admin (or legacy password account) Password Login
   */
  const handleAdminPasswordSubmit = async (e: FormEvent) => {
    e.preventDefault();
    clearFeedback();

    const validation = validateSimpleLoginInput({
      identifier: adminIdentifier,
      password: adminPassword,
    });

    if (!validation.ok) {
      setTrilingualError(validation.error);
      return;
    }

    setLoading(true);
    onAuthFlowStart?.();

    try {
      const credential = await signInWithEmailAndPassword(
        auth,
        validation.authEmail,
        validation.password
      );

      const result = await authenticateFirestoreUserWithApproval(credential.user, {
        mode: 'login',
        localProgressMap,
      });

      if (result.outcome === 'approved') {
        onAuthenticated(result.session);
        onClose();
        return;
      }

      await signOut(auth).catch(() => {});
      setStatusNotice({
        reason: result.outcome,
        email: validation.loginIdentifier,
      });
    } catch (err) {
      const mapped = mapSimpleAuthError(err, 'login');
      setTrilingualError(mapped.error);
      setProviderDisabledError(Boolean(mapped.isProviderDisabled));
    } finally {
      onAuthFlowEnd?.();
      setLoading(false);
    }
  };

  /**
   * Prof. Khalid Secure Google Admin Login
   */
  const handleGoogleAdminLogin = async () => {
    clearFeedback();
    setGoogleLoading(true);
    onAuthFlowStart?.();

    try {
      const credential = await signInWithPopup(auth, googleProvider);
      const result = await authenticateFirestoreUserWithApproval(credential.user, {
        mode: 'login',
        localProgressMap,
      });

      if (result.outcome === 'approved') {
        onAuthenticated(result.session);
        onClose();
        return;
      }

      await signOut(auth).catch(() => {});
      setStatusNotice({
        reason: result.outcome,
        email: result.email,
      });
    } catch (err) {
      const mapped = mapFirebaseAuthError(err);
      setError(mapped.message);
      if (mapped.unauthorizedDomain) {
        setUnauthorizedDomain(mapped.unauthorizedDomain);
      }

      if (mapped.shouldFallbackToRedirect) {
        try {
          try {
            sessionStorage.setItem(PENDING_AUTH_MODE_STORAGE_KEY, 'login');
            sessionStorage.removeItem(PENDING_REG_PREFS_STORAGE_KEY);
          } catch {
            // ignore storage failures
          }
          await signInWithRedirect(auth, googleProvider);
          return;
        } catch (redirectErr) {
          const mappedRedirect = mapFirebaseAuthError(redirectErr);
          setError(mappedRedirect.message);
          if (mappedRedirect.unauthorizedDomain) {
            setUnauthorizedDomain(mappedRedirect.unauthorizedDomain);
          }
        }
      }
    } finally {
      onAuthFlowEnd?.();
      setGoogleLoading(false);
    }
  };

  const pendingCopy = quickPendingName ? buildQuickPendingNotice(quickPendingName) : null;
  const resolvedNoticeContent = statusNotice
    ? getAccountAccessMessage(statusNotice.reason, lang)
    : null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 p-3 sm:p-4 backdrop-blur-xs overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
      data-testid="auth-modal"
    >
      <div className="my-auto w-full max-w-md rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-2xl">
        {/* Compact Modal Header */}
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0 flex-1 space-y-1">
            {!adminViewOpen ? (
              <>
                <h2
                  id="auth-modal-title"
                  dir="rtl"
                  lang="ar"
                  className="text-right text-lg sm:text-xl font-extrabold leading-snug text-[#0B1426]"
                >
                  الدخول السريع للمنصة (الاسم + رمز سري من 6 أرقام)
                </h2>
                <p
                  dir="ltr"
                  lang="de"
                  className="text-left text-sm font-semibold text-slate-600"
                >
                  Schnell-Zugang (Name + 6-stelliger Geheimcode)
                </p>
              </>
            ) : (
              <>
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#C81E1E]">
                  GoGermany · Dozentenbereich
                </p>
                <h2
                  id="auth-modal-title"
                  className="font-display text-xl font-bold text-[#0B1426]"
                >
                  Admin-Login (Prof. Khalid)
                </h2>
              </>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={busy}
            data-testid="auth-modal-close"
            aria-label="Fenster schließen / إغلاق النافذة"
            className="rounded-lg p-1.5 text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 disabled:opacity-50 shrink-0 cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Access Prompt when triggered by clicking a locked module/lesson */}
        {accessPrompt && !pendingCopy && !statusNotice && !adminViewOpen && (
          <div
            role="status"
            data-testid="auth-access-prompt"
            className="mt-4 flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50/90 px-3.5 py-2.5 text-xs leading-relaxed text-amber-950"
          >
            <Lock className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" aria-hidden="true" />
            <span className="font-medium">{accessPrompt}</span>
          </div>
        )}

        {/* DEFAULT VIEW: Ultra-Simple 1-Field Student Quick-Access Box */}
        {!adminViewOpen ? (
          <div className="mt-5 space-y-4" data-testid="quick-student-access-box">
            {/* Case B & Case C Calm Bilingual Pending Info Box */}
            {pendingCopy && (
              <div
                role="status"
                data-testid="quick-pending-notice"
                className={`rounded-2xl border p-4 space-y-3 ${
                  quickPendingIsNew
                    ? 'border-emerald-200 bg-emerald-50/90 text-emerald-950'
                    : 'border-amber-200 bg-amber-50/95 text-amber-950'
                }`}
              >
                <div className="flex items-start gap-2.5">
                  {quickPendingIsNew ? (
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600"
                      aria-hidden="true"
                    />
                  ) : (
                    <Clock
                      className="mt-0.5 h-5 w-5 shrink-0 text-amber-600"
                      aria-hidden="true"
                    />
                  )}
                  <div className="min-w-0 flex-1 space-y-2.5">
                    <p
                      dir="rtl"
                      lang="ar"
                      className="text-right text-sm sm:text-[15px] font-bold leading-relaxed"
                    >
                      {pendingCopy.ar}
                    </p>
                    <p
                      dir="ltr"
                      lang="de"
                      className="border-t border-current/15 pt-2 text-left text-xs sm:text-sm font-medium leading-relaxed"
                    >
                      {pendingCopy.de}
                    </p>
                  </div>
                </div>

                <div className="flex justify-end pt-1">
                  <button
                    type="button"
                    data-testid="quick-pending-ok-btn"
                    onClick={onClose}
                    className="rounded-xl bg-[#0B1426] px-4 py-2 text-xs sm:text-sm font-bold text-white transition hover:bg-[#162647] cursor-pointer"
                  >
                    حسناً / Verstanden
                  </button>
                </div>
              </div>
            )}

            {/* Non-pending status notices (paused / rejected / deleted) */}
            {statusNotice && resolvedNoticeContent && !pendingCopy && (
              <div
                role="status"
                data-testid="auth-approval-status-banner"
                className="rounded-xl border border-red-200 bg-red-50 p-3.5 text-xs leading-relaxed text-red-950"
              >
                <div className="flex items-start gap-2.5">
                  <AlertCircle
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#C81E1E]"
                    aria-hidden="true"
                  />
                  <div className="space-y-1">
                    <p className="font-bold">{resolvedNoticeContent.title}</p>
                    <p>{resolvedNoticeContent.body}</p>
                  </div>
                </div>
              </div>
            )}

            {/* Validation / Network Errors */}
            {quickValidationError && (
              <div
                role="alert"
                data-testid="quick-name-error"
                className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-3 text-xs text-red-950 space-y-1.5"
              >
                <p dir="rtl" lang="ar" className="text-right font-bold text-[#991B1B]">
                  {quickValidationError.ar}
                </p>
                <p dir="ltr" lang="de" className="text-left font-medium text-red-900">
                  {quickValidationError.de}
                </p>
              </div>
            )}

            {trilingualError && (
              <div
                role="alert"
                data-testid="simple-auth-error"
                className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-3 text-xs text-red-950 space-y-1.5"
              >
                <p dir="rtl" lang="ar" className="text-right font-bold text-[#991B1B]">
                  {trilingualError.ar}
                </p>
                <p dir="ltr" lang="de" className="text-left font-medium text-red-900">
                  {trilingualError.de}
                </p>
                {providerDisabledError && (
                  <a
                    href={firebaseAuthProvidersUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 pt-1 text-[11px] font-bold text-[#0B1426] underline"
                  >
                    <span>Firebase Sign-in method öffnen</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                )}
              </div>
            )}

            {/* 2-Field Form: Name + 6-Digit Secret Code (PIN) */}
            <form
              onSubmit={handleQuickNameSubmit}
              noValidate
              className="space-y-3.5"
              data-testid="quick-name-form"
            >
              <div className="space-y-1.5">
                <label
                  htmlFor="quick-student-name-input"
                  className="flex items-center justify-between gap-2 text-xs font-bold text-slate-700"
                >
                  <span dir="ltr" lang="de">
                    Vollständiger Name
                  </span>
                  <span dir="rtl" lang="ar">
                    الاسم الكامل
                  </span>
                </label>
                <div className="relative">
                  <User
                    className="pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400"
                    aria-hidden="true"
                  />
                  <input
                    id="quick-student-name-input"
                    type="text"
                    autoComplete="name"
                    autoFocus
                    maxLength={80}
                    value={studentName}
                    onChange={(e) => {
                      setStudentName(e.target.value);
                      if (quickValidationError) setQuickValidationError(null);
                      if (trilingualError) setTrilingualError(null);
                    }}
                    data-testid="quick-name-input"
                    placeholder="الاسم الكامل / Vollständiger Name (z. B. Mohammed Amrani)"
                    className="w-full rounded-xl border-2 border-slate-300 bg-slate-50 py-3 pl-10 pr-3.5 text-base font-medium text-slate-900 placeholder:text-[11px] sm:placeholder:text-xs placeholder:text-slate-400 focus:border-[#0B1426] focus:bg-white focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="quick-student-pin-input"
                  className="flex items-center justify-between gap-2 text-xs font-bold text-slate-700"
                >
                  <span dir="ltr" lang="de">
                    6-stelliger Geheimcode (PIN)
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <span dir="rtl" lang="ar">
                      رمز سري من 6 أرقام
                    </span>
                    <span className="font-mono text-[11px] font-semibold text-slate-400 tabular-nums">
                      {studentPin.length}/{STUDENT_PIN_LENGTH}
                    </span>
                  </span>
                </label>
                <div className="relative">
                  <KeyRound
                    className="pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400"
                    aria-hidden="true"
                  />
                  <input
                    id="quick-student-pin-input"
                    type={showStudentPin ? 'text' : 'password'}
                    inputMode="numeric"
                    pattern="[0-9]{6}"
                    autoComplete="one-time-code"
                    maxLength={STUDENT_PIN_LENGTH}
                    value={studentPin}
                    onChange={(e) => {
                      setStudentPin(normalizeStudentPin(e.target.value));
                      if (quickValidationError) setQuickValidationError(null);
                      if (trilingualError) setTrilingualError(null);
                    }}
                    data-testid="quick-pin-input"
                    placeholder="رمز سري من 6 أرقام / 6-stelliger Geheimcode (z. B. 123456)"
                    className="w-full rounded-xl border-2 border-slate-300 bg-slate-50 py-3 pl-10 pr-11 font-mono text-base font-bold tracking-widest text-slate-900 placeholder:font-sans placeholder:tracking-normal placeholder:text-[11px] sm:placeholder:text-xs placeholder:font-normal placeholder:text-slate-400 focus:border-[#0B1426] focus:bg-white focus:outline-none transition-colors tabular-nums"
                  />
                  <button
                    type="button"
                    data-testid="toggle-quick-pin-visibility"
                    onClick={() => setShowStudentPin((prev) => !prev)}
                    aria-label={
                      showStudentPin
                        ? 'Geheimcode verbergen / إخفاء الرمز السري'
                        : 'Geheimcode anzeigen / إظهار الرمز السري'
                    }
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-lg p-1.5 text-slate-500 transition-colors hover:bg-slate-200/70 hover:text-slate-800 cursor-pointer"
                  >
                    {showStudentPin ? (
                      <EyeOff className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Eye className="h-4 w-4" aria-hidden="true" />
                    )}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={busy}
                data-testid="quick-name-submit-btn"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#0B1426] px-5 py-3.5 text-base font-extrabold text-[#FBBF24] shadow-sm transition-colors hover:bg-[#162647] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B1426] disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer"
              >
                {loading ? (
                  <span>جارٍ التحقق... / Bitte warten...</span>
                ) : (
                  <>
                    <span dir="rtl" lang="ar">
                      دخول
                    </span>
                    <span aria-hidden="true" className="opacity-60">
                      /
                    </span>
                    <span dir="ltr" lang="de" className="inline-flex items-center gap-1">
                      <span>Weiter</span>
                      <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                    </span>
                  </>
                )}
              </button>
            </form>

            {/* Discreet bottom link for Prof. Khalid Admin Login */}
            <div className="border-t border-slate-100 pt-3.5 text-center">
              <button
                type="button"
                data-testid="open-admin-login-link"
                onClick={() => {
                  clearFeedback();
                  setAdminViewOpen(true);
                }}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 transition-colors hover:text-slate-700 cursor-pointer"
              >
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Admin-Login (Prof. Khalid)</span>
              </button>
            </div>
          </div>
        ) : (
          /* SECONDARY VIEW: Prof. Khalid Secure Admin Login (Google + Password) */
          <div className="mt-4 space-y-4" data-testid="admin-login-view">
            <button
              type="button"
              data-testid="back-to-student-login-btn"
              onClick={() => {
                clearFeedback();
                setAdminViewOpen(false);
              }}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 transition-colors hover:text-[#0B1426] cursor-pointer"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Zurück zum Schüler-Zugang / العودة لدخول التلاميذ</span>
            </button>

            {/* Status / Error Alerts inside Admin View */}
            {statusNotice && resolvedNoticeContent && (
              <div
                role="status"
                className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-950"
              >
                <p className="font-bold">{resolvedNoticeContent.title}</p>
                <p className="mt-1">{resolvedNoticeContent.body}</p>
              </div>
            )}

            {trilingualError && (
              <div
                role="alert"
                className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs text-red-950 space-y-1"
              >
                <p className="font-bold text-[#991B1B]">{trilingualError.de}</p>
                <p dir="rtl" lang="ar" className="text-right text-[11px]">
                  {trilingualError.ar}
                </p>
              </div>
            )}

            {error && (
              <div
                role="alert"
                className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-[#C81E1E]"
              >
                <p>{error}</p>
                {unauthorizedDomain && (
                  <div className="mt-2.5 space-y-2 border-t border-red-200/80 pt-2.5 font-normal text-slate-700">
                    <p className="leading-relaxed">
                      Trage diese Domain in der Firebase Console unter{' '}
                      <strong className="font-semibold text-[#162647]">
                        Authentication → Settings → Authorized domains
                      </strong>{' '}
                      ein:
                    </p>
                    <div className="flex items-center gap-2 rounded-md border border-red-200 bg-white px-2.5 py-1.5">
                      <code className="min-w-0 flex-1 truncate font-mono text-[11px] text-[#162647]">
                        {unauthorizedDomain}
                      </code>
                      <button
                        type="button"
                        onClick={handleCopyDomain}
                        className="inline-flex shrink-0 items-center gap-1 rounded border border-slate-200 bg-slate-50 px-2 py-1 text-[11px] font-semibold text-[#162647] hover:bg-slate-100"
                      >
                        {copiedDomain ? (
                          <>
                            <Check className="h-3 w-3 text-emerald-600" aria-hidden="true" />
                            <span>Kopiert</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3 w-3" aria-hidden="true" />
                            <span>Kopieren</span>
                          </>
                        )}
                      </button>
                    </div>
                    <a
                      href={firebaseAuthSettingsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-semibold text-[#162647] underline underline-offset-2 hover:text-[#C81E1E]"
                    >
                      <span>Firebase Authorized Domains öffnen</span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  </div>
                )}
              </div>
            )}

            {/* Primary Admin Option: Verified Google Sign-In */}
            <button
              type="button"
              data-testid="google-signin-button"
              onClick={handleGoogleAdminLogin}
              disabled={busy}
              className="flex w-full items-center justify-center gap-2.5 rounded-xl border-2 border-[#0B1426]/20 bg-white px-4 py-3 text-sm font-bold text-[#0B1426] shadow-2xs transition-all hover:border-[#0B1426] hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer"
            >
              <GoogleLogoSvg />
              <span>
                {googleLoading
                  ? 'Verbindung mit Google läuft...'
                  : 'Mit Google anmelden (Prof. Khalid Admin)'}
              </span>
            </button>

            <div className="flex items-center gap-3">
              <div className="h-px flex-1 bg-slate-200" aria-hidden="true" />
              <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                oder Passwort-Login
              </span>
              <div className="h-px flex-1 bg-slate-200" aria-hidden="true" />
            </div>

            {/* Secondary Admin / Legacy Password Form */}
            <form
              onSubmit={handleAdminPasswordSubmit}
              noValidate
              className="space-y-3"
              data-testid="admin-password-form"
            >
              <div className="space-y-1">
                <label
                  htmlFor="admin-login-identifier"
                  className="block text-xs font-semibold text-slate-800"
                >
                  E-Mail oder Benutzername
                </label>
                <input
                  id="admin-login-identifier"
                  type="text"
                  autoComplete="username"
                  maxLength={160}
                  value={adminIdentifier}
                  onChange={(e) => {
                    setAdminIdentifier(e.target.value);
                    if (trilingualError) setTrilingualError(null);
                  }}
                  data-testid="admin-identifier-input"
                  placeholder="prof.khalid.de@gmail.com"
                  className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0B1426] focus:bg-white focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label
                  htmlFor="admin-login-password"
                  className="flex items-center gap-1.5 text-xs font-semibold text-slate-800"
                >
                  <KeyRound className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                  <span>Passwort</span>
                </label>
                <div className="relative">
                  <input
                    id="admin-login-password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="current-password"
                    maxLength={128}
                    value={adminPassword}
                    onChange={(e) => {
                      setAdminPassword(e.target.value);
                      if (trilingualError) setTrilingualError(null);
                    }}
                    data-testid="admin-password-input"
                    placeholder="Passwort eingeben"
                    className="w-full rounded-lg border border-slate-300 bg-slate-50 py-2.5 pl-3 pr-10 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0B1426] focus:bg-white focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Passwort verbergen' : 'Passwort anzeigen'}
                    className="absolute right-2 top-1/2 -translate-y-1/2 rounded-md p-1.5 text-slate-500 hover:bg-slate-200/70 hover:text-slate-800"
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Eye className="h-4 w-4" aria-hidden="true" />
                    )}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={busy}
                data-testid="admin-password-submit-btn"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#0B1426] px-4 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#162647] disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer"
              >
                <LogIn className="h-4 w-4" aria-hidden="true" />
                <span>{loading ? 'Anmeldung läuft...' : 'Anmelden'}</span>
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
