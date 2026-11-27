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
  Phone,
  ShieldCheck,
  Sparkles,
  User,
  UserPlus,
  X,
} from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import { auth, googleProvider } from '../firebase';
import type { LanguageLevelCode } from '../types/account';
import type {
  ExamProvider,
  ExerciseProgress,
  UiLanguage,
} from '../types/exam';
import {
  getAccountAccessMessage,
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
  ALL_REGISTRATION_LEVELS,
  mapSimpleAuthError,
  validateSimpleLoginInput,
  validateSimpleRegistrationInput,
  type TrilingualErrorMessage,
} from '../utils/studentLoginHelpers';
import { buildPendingApprovalWaitingMessage } from '../utils/approvalNotificationLogic';

export type AuthModalMode = 'register' | 'login';

export const PENDING_REG_PREFS_STORAGE_KEY = 'gogermany-pending-reg-prefs-v1';
export const PENDING_AUTH_MODE_STORAGE_KEY = 'gogermany-pending-auth-mode-v1';

export interface AuthStatusNotice {
  reason: BlockedAuthReason;
  email?: string;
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

export function AuthModal({
  open,
  initialMode = 'register',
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
  const [mode, setMode] = useState<AuthModalMode>(initialMode);

  // Simple no-email form state
  const [fullName, setFullName] = useState('');
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [targetLevel, setTargetLevel] = useState<LanguageLevelCode>('A1');

  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [trilingualError, setTrilingualError] = useState<TrilingualErrorMessage | null>(null);
  const [suggestSwitchToLogin, setSuggestSwitchToLogin] = useState(false);
  const [suggestSwitchToRegister, setSuggestSwitchToRegister] = useState(false);
  const [providerDisabledError, setProviderDisabledError] = useState(false);

  const [statusNotice, setStatusNotice] = useState<AuthStatusNotice | null>(initialStatusNotice);
  const [unauthorizedDomain, setUnauthorizedDomain] = useState<string | null>(null);
  const [copiedDomain, setCopiedDomain] = useState(false);

  const isAr = lang === 'ar';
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
    setSuggestSwitchToLogin(false);
    setSuggestSwitchToRegister(false);
    setProviderDisabledError(false);
    setStatusNotice(null);
    setUnauthorizedDomain(null);
    setCopiedDomain(false);
  };

  useEffect(() => {
    if (!open) return;
    setMode(initialMode);
    setError(initialError || null);
    setTrilingualError(null);
    setSuggestSwitchToLogin(false);
    setSuggestSwitchToRegister(false);
    setProviderDisabledError(false);
    setStatusNotice(initialStatusNotice || null);
    setUnauthorizedDomain(null);
    setCopiedDomain(false);
    setShowPassword(false);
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

  const buildGoogleRegistrationPrefs = (): RegistrationPreferences | null => {
    if (mode !== 'register') return null;
    return normalizeRegistrationPreferences({
      displayName: fullName,
      targetLevel,
      preferredProvider: defaultProvider,
      uiLanguage: lang,
      authMethod: 'google',
    });
  };

  const handleSimpleRegisterSubmit = async (e: FormEvent) => {
    e.preventDefault();
    clearFeedback();

    const validation = validateSimpleRegistrationInput({
      fullName,
      identifier,
      password,
      targetLevel,
    });

    if (!validation.ok) {
      setTrilingualError(validation.error);
      return;
    }

    setLoading(true);
    onAuthFlowStart?.();

    try {
      const credential = await createUserWithEmailAndPassword(
        auth,
        validation.authEmail,
        validation.password
      );

      await updateProfile(credential.user, {
        displayName: validation.fullName,
      }).catch(() => {});

      const registrationPrefs = normalizeRegistrationPreferences({
        displayName: validation.fullName,
        targetLevel: validation.targetLevel,
        preferredProvider: defaultProvider,
        uiLanguage: lang,
        loginIdentifier: validation.loginIdentifier,
        phone: validation.phone,
        authMethod: 'password',
      });

      const result = await authenticateFirestoreUserWithApproval(credential.user, {
        mode: 'register',
        localProgressMap,
        registrationPrefs,
      });

      if (result.outcome === 'approved') {
        onAuthenticated(result.session);
        onClose();
        return;
      }

      // Account created in pending status -> sign out until Prof. Khalid approves
      await signOut(auth).catch(() => {});
      setPassword('');
      setStatusNotice({
        reason: result.outcome,
        email: validation.loginIdentifier,
      });
    } catch (err) {
      const mapped = mapSimpleAuthError(err, 'register');
      setTrilingualError(mapped.error);
      setSuggestSwitchToLogin(Boolean(mapped.suggestSwitchToLogin));
      setProviderDisabledError(Boolean(mapped.isProviderDisabled));
    } finally {
      onAuthFlowEnd?.();
      setLoading(false);
    }
  };

  const handleSimpleLoginSubmit = async (e: FormEvent) => {
    e.preventDefault();
    clearFeedback();

    const validation = validateSimpleLoginInput({
      identifier,
      password,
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
      setSuggestSwitchToRegister(Boolean(mapped.suggestSwitchToRegister));
      setProviderDisabledError(Boolean(mapped.isProviderDisabled));
    } finally {
      onAuthFlowEnd?.();
      setLoading(false);
    }
  };

  const handleGoogleContinue = async () => {
    clearFeedback();
    setGoogleLoading(true);
    const prefs = buildGoogleRegistrationPrefs();
    onAuthFlowStart?.();

    try {
      const credential = await signInWithPopup(auth, googleProvider);
      const result = await authenticateFirestoreUserWithApproval(credential.user, {
        mode,
        localProgressMap,
        registrationPrefs: prefs,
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
            sessionStorage.setItem(PENDING_AUTH_MODE_STORAGE_KEY, mode);
            if (prefs) {
              sessionStorage.setItem(
                PENDING_REG_PREFS_STORAGE_KEY,
                JSON.stringify(prefs)
              );
            } else {
              sessionStorage.removeItem(PENDING_REG_PREFS_STORAGE_KEY);
            }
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

  const resolvedNoticeContent = statusNotice
    ? getAccountAccessMessage(statusNotice.reason, lang)
    : null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-2.5 sm:p-4 backdrop-blur-xs overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
      data-testid="auth-modal"
    >
      <div className="my-auto w-full max-w-md rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-2xl">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-3">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#C81E1E]">
              {isAr
                ? 'GOGERMANY · تسجيل سريع بدون بريد إلكتروني'
                : 'GOGERMANY · Einfacher Zugang'}
            </p>
            <h2
              id="auth-modal-title"
              className="mt-0.5 font-display text-xl font-bold text-[#0B1426]"
            >
              {mode === 'register'
                ? isAr
                  ? 'إنشاء حساب مجاني في ثوانٍ'
                  : 'Kostenlos registrieren'
                : isAr
                  ? 'تسجيل الدخول'
                  : 'Anmelden'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            disabled={busy}
            data-testid="auth-modal-close"
            aria-label={isAr ? 'إغلاق نافذة التسجيل' : 'Registrierungsfenster schließen'}
            className="rounded-lg p-1.5 text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 disabled:opacity-50"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Mode Switcher: Registrieren vs Anmelden */}
        <div
          role="tablist"
          aria-label={isAr ? 'اختر التسجيل أو الدخول' : 'Registrieren oder Anmelden'}
          className="mt-3 grid grid-cols-2 gap-1 rounded-xl bg-slate-100 p-1"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'register'}
            data-testid="auth-tab-register"
            onClick={() => {
              setMode('register');
              setPassword('');
              clearFeedback();
            }}
            className={`inline-flex items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-xs font-bold ${
              mode === 'register'
                ? 'bg-[#0B1426] text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <UserPlus className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{isAr ? 'حساب جديد' : 'Registrieren'}</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'login'}
            data-testid="auth-tab-login"
            onClick={() => {
              setMode('login');
              setPassword('');
              clearFeedback();
            }}
            className={`inline-flex items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-xs font-bold ${
              mode === 'login'
                ? 'bg-[#0B1426] text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <LogIn className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{isAr ? 'تسجيل الدخول' : 'Anmelden'}</span>
          </button>
        </div>

        {/* Approval / Pending / Not-Registered Status Banner */}
        {statusNotice && resolvedNoticeContent && (
          <div
            role="status"
            data-testid="auth-approval-status-banner"
            className={`mt-3.5 rounded-xl border p-3.5 text-xs leading-relaxed ${
              statusNotice.reason === 'pending_new'
                ? 'border-emerald-200 bg-emerald-50 text-emerald-950'
                : statusNotice.reason === 'rejected' || statusNotice.reason === 'deleted'
                  ? 'border-red-200 bg-red-50 text-red-950'
                  : 'border-amber-200 bg-amber-50 text-amber-950'
            }`}
          >
            <div className="flex items-start gap-2.5">
              {statusNotice.reason === 'pending_new' ? (
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600"
                  aria-hidden="true"
                />
              ) : statusNotice.reason === 'pending_existing' ? (
                <Clock
                  className="mt-0.5 h-4 w-4 shrink-0 text-amber-600"
                  aria-hidden="true"
                />
              ) : (
                <AlertCircle
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#C81E1E]"
                  aria-hidden="true"
                />
              )}
              <div className="min-w-0 flex-1 space-y-1.5">
                <p className="font-bold">{resolvedNoticeContent.title}</p>
                {statusNotice.reason === 'pending_existing' ||
                statusNotice.reason === 'pending_new' ? (
                  (() => {
                    const waitingMsg = buildPendingApprovalWaitingMessage(statusNotice.email);
                    return (
                      <div
                        data-testid="pending-waiting-bilingual-notice"
                        className="space-y-1.5"
                      >
                        <p className="font-medium leading-relaxed">{waitingMsg.de}</p>
                        <p
                          dir="rtl"
                          className="border-t border-current/15 pt-1.5 text-right font-semibold leading-relaxed"
                        >
                          {waitingMsg.ar}
                        </p>
                      </div>
                    );
                  })()
                ) : (
                  <p>{resolvedNoticeContent.body}</p>
                )}
                {statusNotice.email &&
                  statusNotice.reason !== 'pending_existing' &&
                  statusNotice.reason !== 'pending_new' && (
                    <p className="font-mono text-[11px] opacity-85">
                      {statusNotice.email}
                    </p>
                  )}

                {statusNotice.reason === 'not_registered' && (
                  <button
                    type="button"
                    data-testid="switch-to-register-btn"
                    onClick={() => {
                      setMode('register');
                      clearFeedback();
                    }}
                    className="mt-2 inline-flex items-center gap-1.5 rounded-lg bg-[#0B1426] px-3 py-1.5 text-[11px] font-bold text-white transition hover:bg-[#132240]"
                  >
                    <UserPlus className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>
                      {isAr ? 'الانتقال إلى إنشاء حساب' : 'Jetzt zuerst registrieren'}
                    </span>
                  </button>
                )}

                {(statusNotice.reason === 'pending_new' ||
                  statusNotice.reason === 'pending_existing') && (
                  <button
                    type="button"
                    onClick={onClose}
                    className="mt-2 inline-flex items-center gap-1.5 rounded-lg border border-current/20 bg-white/80 px-3 py-1.5 text-[11px] font-bold transition hover:bg-white"
                  >
                    <span>
                      {isAr ? 'العودة إلى الصفحة الرئيسية' : 'Zurück zur Startseite'}
                    </span>
                  </button>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Access Prompt (when gated section opened the modal) */}
        {accessPrompt && !statusNotice && (
          <div
            role="status"
            className="mt-3.5 flex items-start gap-2 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs leading-relaxed text-amber-950"
          >
            <Lock
              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#B45309]"
              aria-hidden="true"
            />
            <span>{accessPrompt}</span>
          </div>
        )}

        {/* Trilingual Error Alert (Simple No-Email Validation / Firebase Errors) */}
        {trilingualError && (
          <div
            role="alert"
            data-testid="simple-auth-error"
            className="mt-3.5 rounded-xl border border-red-200 bg-red-50 px-3.5 py-3 text-xs text-red-950 space-y-1.5"
          >
            <div className="flex items-start gap-2">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#C81E1E]" aria-hidden="true" />
              <div className="min-w-0 flex-1 space-y-1">
                <p className="font-bold text-[#991B1B]">{trilingualError.de}</p>
                <p dir="rtl" className="text-[11px] font-medium text-red-900/90">
                  {trilingualError.ar}
                </p>
                <p className="text-[11px] text-red-800/90">{trilingualError.fr}</p>
              </div>
            </div>

            {suggestSwitchToLogin && (
              <div className="pt-1">
                <button
                  type="button"
                  data-testid="error-switch-to-login-btn"
                  onClick={() => {
                    setMode('login');
                    clearFeedback();
                  }}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#0B1426] px-3 py-1.5 text-[11px] font-bold text-white transition hover:bg-[#162647]"
                >
                  <LogIn className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Jetzt anmelden / تسجيل الدخول</span>
                </button>
              </div>
            )}

            {suggestSwitchToRegister && (
              <div className="pt-1">
                <button
                  type="button"
                  data-testid="error-switch-to-register-btn"
                  onClick={() => {
                    setMode('register');
                    clearFeedback();
                  }}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#0B1426] px-3 py-1.5 text-[11px] font-bold text-white transition hover:bg-[#162647]"
                >
                  <UserPlus className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Neues Konto erstellen / إنشاء حساب</span>
                </button>
              </div>
            )}

            {providerDisabledError && (
              <div className="border-t border-red-200/80 pt-2">
                <a
                  href={firebaseAuthProvidersUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[11px] font-bold text-[#0B1426] underline underline-offset-2 hover:text-[#C81E1E]"
                >
                  <span>Firebase Sign-in method (E-Mail/Passwort) öffnen</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              </div>
            )}
          </div>
        )}

        {/* Google / Generic Auth Error Alert */}
        {error && (
          <div
            role="alert"
            className="mt-3.5 rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-[#C81E1E]"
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
                    className="inline-flex shrink-0 items-center gap-1 rounded border border-slate-200 bg-slate-50 px-2 py-1 text-[11px] font-semibold text-[#162647] transition-colors hover:bg-slate-100"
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

        {/* Main Form: Register (4 Simple Fields, No Email Required) vs Login (2 Simple Fields) */}
        {mode === 'register' ? (
          <form
            onSubmit={handleSimpleRegisterSubmit}
            noValidate
            className="mt-3 space-y-2.5 sm:space-y-3"
            data-testid="registration-form-fields"
          >
            {/* Prominent Trilingual No-Email Banner (DE · AR · FR) */}
            <div
              data-testid="no-email-notice"
              className="rounded-xl border border-emerald-200 bg-emerald-50/85 px-3 py-2 text-[11px] leading-snug text-emerald-950 space-y-0.5"
            >
              <p className="flex items-start gap-1.5 font-bold text-emerald-900">
                <Sparkles
                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-700"
                  aria-hidden="true"
                />
                <span>
                  Keine E-Mail-Adresse erforderlich! Einfach Name, Telefonnummer (oder
                  Benutzername) und Passwort eingeben.
                </span>
              </p>
              <p dir="rtl" className="text-emerald-900/90 font-medium">
                لا حاجة لبريد إلكتروني! فقط أدخل اسمك، رقم الهاتف (أو اسم المستخدم) وكلمة المرور.
              </p>
              <p className="text-emerald-800/90">
                Aucune adresse e-mail requise ! Entrez simplement votre nom, numéro de téléphone (ou
                nom d’utilisateur) et mot de passe.
              </p>
            </div>

            {/* Field 1: Full Name */}
            <div className="space-y-1">
              <label
                htmlFor="reg-full-name"
                className="flex items-center gap-1.5 text-xs font-semibold text-slate-800"
              >
                <User className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                <span>
                  {isAr ? 'الاسم الكامل *' : '1. Vollständiger Name *'}
                </span>
              </label>
              <input
                id="reg-full-name"
                type="text"
                autoComplete="name"
                maxLength={120}
                value={fullName}
                onChange={(e) => {
                  setFullName(e.target.value);
                  if (trilingualError) setTrilingualError(null);
                }}
                data-testid="reg-full-name-input"
                placeholder={isAr ? 'مثال: خديجة الحسناوي' : 'z. B. Khadija Hassnaoui'}
                className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0B1426] focus:bg-white focus:outline-none"
              />
            </div>

            {/* Field 2: Username or WhatsApp / Phone Number */}
            <div className="space-y-1">
              <label
                htmlFor="reg-identifier"
                className="flex items-center gap-1.5 text-xs font-semibold text-slate-800"
              >
                <Phone className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                <span>
                  {isAr
                    ? 'اسم المستخدم أو رقم واتساب / الهاتف *'
                    : '2. Benutzername oder WhatsApp-/Telefonnummer *'}
                </span>
              </label>
              <input
                id="reg-identifier"
                type="text"
                autoComplete="username"
                maxLength={120}
                value={identifier}
                onChange={(e) => {
                  setIdentifier(e.target.value);
                  if (trilingualError) setTrilingualError(null);
                }}
                data-testid="reg-identifier-input"
                placeholder={
                  isAr
                    ? 'مثال: khadija22 أو 0612345678 (بدون بريد إلكتروني)'
                    : 'z. B. khadija22 oder 0612345678'
                }
                className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0B1426] focus:bg-white focus:outline-none"
              />
              <p className="text-[11px] text-slate-500">
                {isAr
                  ? 'يمكنك اختيار أي اسم مستخدم أو رقم هاتف — لا يلزم بريد إلكتروني.'
                  : 'Frei wählbar (z. B. WhatsApp-Nummer) – keine E-Mail nötig.'}
              </p>
            </div>

            {/* Field 3: Password or 6-Digit PIN */}
            <div className="space-y-1">
              <label
                htmlFor="reg-password"
                className="flex items-center gap-1.5 text-xs font-semibold text-slate-800"
              >
                <KeyRound className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                <span>
                  {isAr
                    ? 'كلمة المرور أو رمز PIN من 6 أرقام *'
                    : '3. Passwort oder 6-stelliger PIN *'}
                </span>
              </label>
              <div className="relative">
                <input
                  id="reg-password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="new-password"
                  minLength={6}
                  maxLength={128}
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (trilingualError) setTrilingualError(null);
                  }}
                  data-testid="reg-password-input"
                  placeholder={isAr ? '6 أحرف أو أرقام على الأقل' : 'Mind. 6 Zeichen oder Ziffern'}
                  className="w-full rounded-lg border border-slate-300 bg-slate-50 py-2 pl-3 pr-10 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0B1426] focus:bg-white focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={
                    showPassword
                      ? isAr
                        ? 'إخفاء كلمة المرور'
                        : 'Passwort verbergen'
                      : isAr
                        ? 'إظهار كلمة المرور'
                        : 'Passwort anzeigen'
                  }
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

            {/* Field 4: Desired CEFR Level (A1 – C2) */}
            <div className="space-y-1">
              <span className="block text-xs font-semibold text-slate-800">
                {isAr ? '4. المستوى المطلوب (A1–C2)' : '4. Gewünschtes Sprachniveau'}
              </span>
              <div className="grid grid-cols-6 gap-1.5">
                {ALL_REGISTRATION_LEVELS.map((lvl) => (
                  <button
                    key={lvl}
                    type="button"
                    data-testid={`reg-level-${lvl}`}
                    aria-pressed={targetLevel === lvl}
                    onClick={() => setTargetLevel(lvl)}
                    className={`rounded-lg border py-2 text-xs font-bold transition ${
                      targetLevel === lvl
                        ? 'border-[#C81E1E] bg-[#C81E1E] text-white shadow-xs'
                        : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300 hover:bg-slate-100'
                    }`}
                  >
                    {lvl}
                  </button>
                ))}
              </div>
            </div>

            {/* Primary Submit CTA */}
            <button
              type="submit"
              disabled={busy}
              data-testid="simple-register-submit-btn"
              className="mt-1 flex w-full items-center justify-center gap-2 rounded-xl bg-[#C81E1E] px-4 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#A81818] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C81E1E] disabled:cursor-not-allowed disabled:opacity-60"
            >
              <UserPlus className="h-4 w-4" aria-hidden="true" />
              <span>
                {loading
                  ? isAr
                    ? 'جارٍ إنشاء الحساب...'
                    : 'Konto wird erstellt...'
                  : isAr
                    ? 'إنشاء الحساب مجاناً'
                    : 'Kostenlos registrieren'}
              </span>
            </button>

            <div
              data-testid="register-approval-steps"
              className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-[11px] text-slate-600 flex items-start gap-1.5"
            >
              <ShieldCheck
                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0B1426]"
                aria-hidden="true"
              />
              <span>
                {isAr
                  ? 'بعد التسجيل يراجع الأستاذ خالد طلبك ويفعّل حسابك للدخول إلى مركز التعلم والامتحانات.'
                  : 'Nach deiner Registrierung bestätigt Prof. Khalid dein Konto – danach sind Lern- & Prüfungszentrum für dich freigeschaltet.'}
              </span>
            </div>
          </form>
        ) : (
          <form
            onSubmit={handleSimpleLoginSubmit}
            noValidate
            className="mt-3.5 space-y-3"
            data-testid="login-form-fields"
          >
            {/* Login Field 1: Username, Phone Number or Email */}
            <div className="space-y-1">
              <label
                htmlFor="login-identifier"
                className="flex items-center gap-1.5 text-xs font-semibold text-slate-800"
              >
                <Phone className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                <span>
                  {isAr
                    ? 'اسم المستخدم أو رقم الهاتف أو البريد الإلكتروني'
                    : 'Benutzername, Telefonnummer oder E-Mail'}
                </span>
              </label>
              <input
                id="login-identifier"
                type="text"
                autoComplete="username"
                maxLength={160}
                value={identifier}
                onChange={(e) => {
                  setIdentifier(e.target.value);
                  if (trilingualError) setTrilingualError(null);
                }}
                data-testid="login-identifier-input"
                placeholder={
                  isAr
                    ? 'مثال: khadija22 أو 0612345678'
                    : 'z. B. khadija22, 0612345678 oder E-Mail'
                }
                className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0B1426] focus:bg-white focus:outline-none"
              />
            </div>

            {/* Login Field 2: Password / PIN */}
            <div className="space-y-1">
              <label
                htmlFor="login-password"
                className="flex items-center gap-1.5 text-xs font-semibold text-slate-800"
              >
                <KeyRound className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                <span>{isAr ? 'كلمة المرور أو PIN' : 'Passwort / PIN'}</span>
              </label>
              <div className="relative">
                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  maxLength={128}
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (trilingualError) setTrilingualError(null);
                  }}
                  data-testid="login-password-input"
                  placeholder={isAr ? 'أدخل كلمة المرور أو رمز PIN' : 'Dein Passwort oder 6-stelliger PIN'}
                  className="w-full rounded-lg border border-slate-300 bg-slate-50 py-2 pl-3 pr-10 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0B1426] focus:bg-white focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={
                    showPassword
                      ? isAr
                        ? 'إخفاء كلمة المرور'
                        : 'Passwort verbergen'
                      : isAr
                        ? 'إظهار كلمة المرور'
                        : 'Passwort anzeigen'
                  }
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

            {/* Primary Login CTA */}
            <button
              type="submit"
              disabled={busy}
              data-testid="simple-login-submit-btn"
              className="mt-1 flex w-full items-center justify-center gap-2 rounded-xl bg-[#0B1426] px-4 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#162647] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B1426] disabled:cursor-not-allowed disabled:opacity-60"
            >
              <LogIn className="h-4 w-4" aria-hidden="true" />
              <span>
                {loading
                  ? isAr
                    ? 'جارٍ تسجيل الدخول...'
                    : 'Anmeldung läuft...'
                  : isAr
                    ? 'تسجيل الدخول'
                    : 'Anmelden'}
              </span>
            </button>

            <div
              data-testid="login-approval-info"
              className="rounded-lg border border-amber-200 bg-amber-50/80 px-3 py-2 text-[11px] leading-relaxed text-amber-950 flex items-start gap-2"
            >
              <ShieldCheck
                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-700"
                aria-hidden="true"
              />
              <span>
                {isAr
                  ? 'ملاحظة: تسجيل الدخول يعمل بعد إتمام التسجيل وموافقة الأستاذ خالد.'
                  : 'Hinweis: Der Login ist nach deiner Registrierung und Freigabe durch Prof. Khalid aktiv.'}
              </span>
            </div>
          </form>
        )}

        {/* Secondary Google Sign-In Divider & Button (Preserves Prof. Khalid Admin & Existing Google Users) */}
        <div className="my-3 sm:my-4 flex items-center gap-3">
          <div className="h-px flex-1 bg-slate-200" aria-hidden="true" />
          <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
            {isAr ? 'أو' : 'oder'}
          </span>
          <div className="h-px flex-1 bg-slate-200" aria-hidden="true" />
        </div>

        <button
          type="button"
          data-testid="google-signin-button"
          onClick={handleGoogleContinue}
          disabled={busy}
          className="flex w-full items-center justify-center gap-2.5 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-bold text-[#0B1426] shadow-2xs transition-all hover:border-[#0B1426]/40 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B1426] disabled:cursor-not-allowed disabled:opacity-60"
        >
          <GoogleLogoSvg />
          <span>
            {googleLoading
              ? isAr
                ? 'جارٍ الاتصال بـ Google...'
                : 'Verbindung mit Google läuft...'
              : mode === 'register'
                ? isAr
                  ? 'التسجيل عبر Google (اختياري)'
                  : 'Optional mit Google registrieren'
                : isAr
                  ? 'تسجيل الدخول عبر Google (الأستاذ / حساب Google)'
                  : 'Mit Google anmelden (Dozent / Google-Konto)'}
          </span>
        </button>

        {mode === 'login' ? (
          <p className="mt-3 text-center text-xs text-slate-600">
            {isAr ? 'ليس لديك حساب بعد؟ ' : 'Noch kein Konto? '}
            <button
              type="button"
              onClick={() => {
                setMode('register');
                clearFeedback();
              }}
              className="font-bold text-[#C81E1E] underline underline-offset-2 hover:text-[#0B1426]"
            >
              {isAr ? 'سجّل مجاناً بدون بريد إلكتروني' : 'Jetzt ohne E-Mail registrieren'}
            </button>
          </p>
        ) : (
          <p className="mt-3 text-center text-xs text-slate-600">
            {isAr ? 'لديك حساب بالفعل؟ ' : 'Schon registriert? '}
            <button
              type="button"
              onClick={() => {
                setMode('login');
                clearFeedback();
              }}
              className="font-bold text-[#0B1426] underline underline-offset-2 hover:text-[#C81E1E]"
            >
              {isAr ? 'تسجيل الدخول هنا' : 'Hier anmelden'}
            </button>
          </p>
        )}
      </div>
    </div>
  );
}
