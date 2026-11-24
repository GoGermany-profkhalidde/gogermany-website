import { signInWithPopup, signInWithRedirect, signOut } from 'firebase/auth';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  ExternalLink,
  Lock,
  LogIn,
  ShieldCheck,
  UserPlus,
  X,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { auth, googleProvider } from '../firebase';
import type {
  ExamLevel,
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

const LEVELS: ExamLevel[] = ['A1', 'A2', 'B1', 'B2', 'C1'];
const PROVIDERS: { id: ExamProvider; label: string }[] = [
  { id: 'telc', label: 'telc' },
  { id: 'goethe', label: 'Goethe' },
  { id: 'oesd', label: 'ÖSD' },
];

function GoogleLogoSvg() {
  return (
    <svg className="h-5 w-5 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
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
  const [displayName, setDisplayName] = useState('');
  const [targetLevel, setTargetLevel] = useState<ExamLevel>('A1');
  const [preferredProvider, setPreferredProvider] = useState<ExamProvider>(defaultProvider);
  const [preferredLang, setPreferredLang] = useState<UiLanguage>(lang);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [statusNotice, setStatusNotice] = useState<AuthStatusNotice | null>(initialStatusNotice);
  const [unauthorizedDomain, setUnauthorizedDomain] = useState<string | null>(null);
  const [copiedDomain, setCopiedDomain] = useState(false);

  const isAr = lang === 'ar';
  const firebaseProjectId = auth.app.options.projectId;
  const firebaseAuthSettingsUrl = firebaseProjectId
    ? `https://console.firebase.google.com/project/${firebaseProjectId}/authentication/settings`
    : 'https://console.firebase.google.com/';

  useEffect(() => {
    if (!open) return;
    setMode(initialMode);
    setPreferredProvider(defaultProvider);
    setPreferredLang(lang);
    setError(initialError || null);
    setStatusNotice(initialStatusNotice || null);
    setUnauthorizedDomain(null);
    setCopiedDomain(false);
    setLoading(false);
  }, [open, initialMode, initialError, initialStatusNotice, defaultProvider, lang]);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && !loading) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, loading, onClose]);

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

  const buildRegistrationPrefs = (): RegistrationPreferences | null => {
    if (mode !== 'register') return null;
    return normalizeRegistrationPreferences({
      displayName,
      targetLevel,
      preferredProvider,
      uiLanguage: preferredLang,
    });
  };

  const handleGoogleContinue = async () => {
    setError(null);
    setStatusNotice(null);
    setUnauthorizedDomain(null);
    setCopiedDomain(false);
    setLoading(true);
    const prefs = buildRegistrationPrefs();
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

      // Account is not yet approved or not registered -> sign out immediately so no unapproved session remains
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
      setLoading(false);
    }
  };

  const resolvedNoticeContent = statusNotice
    ? getAccountAccessMessage(statusNotice.reason, lang)
    : null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/55 p-4 backdrop-blur-xs overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
      data-testid="auth-modal"
    >
      <div className="my-auto w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#C81E1E]">
              {isAr
                ? 'GOGERMANY · حساب المتعلم المجاني'
                : 'GOGERMANY · Benutzerkonto'}
            </p>
            <h2
              id="auth-modal-title"
              className="mt-1 font-display text-xl font-bold text-[#0B1426]"
            >
              {mode === 'register'
                ? isAr
                  ? 'إنشاء حساب جديد'
                  : 'Kostenlos registrieren'
                : isAr
                  ? 'تسجيل الدخول'
                  : 'Anmelden'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            disabled={loading}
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
          className="mt-4 grid grid-cols-2 gap-1 rounded-xl bg-slate-100 p-1"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'register'}
            data-testid="auth-tab-register"
            onClick={() => {
              setMode('register');
              setError(null);
              setStatusNotice(null);
            }}
            className={`inline-flex items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-xs font-bold transition ${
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
              setError(null);
              setStatusNotice(null);
            }}
            className={`inline-flex items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-xs font-bold transition ${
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
            className={`mt-4 rounded-xl border p-4 text-xs leading-relaxed ${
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
                <p>{resolvedNoticeContent.body}</p>
                {statusNotice.email && (
                  <p className="font-mono text-[11px] opacity-80">
                    {statusNotice.email}
                  </p>
                )}

                {statusNotice.reason === 'not_registered' && (
                  <button
                    type="button"
                    data-testid="switch-to-register-btn"
                    onClick={() => {
                      setMode('register');
                      setStatusNotice(null);
                      setError(null);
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
                      {isAr
                        ? 'فتح مركز تعلم الألمانية مجاناً'
                        : 'Weiter im freien Deutsch-Lernzentrum'}
                    </span>
                  </button>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Registration Preferences (only in Register tab) */}
        {mode === 'register' ? (
          <div className="mt-4 space-y-3.5" data-testid="registration-form-fields">
            <p className="text-xs leading-relaxed text-slate-600">
              {isAr
                ? 'سجّل مجاناً بحساب Google لحفظ تقدمك في جميع المستويات (A1–C2). بعد التسجيل يراجع الأستاذ خالد حسابك ويؤكده لتفعيل تسجيل الدخول.'
                : 'Erstelle dein kostenloses GoGermany-Konto mit Google (Gmail). Nach deiner Registrierung bestätigt Prof. Khalid dein Konto – anschließend ist der Login für dich freigeschaltet.'}
            </p>

            {/* Optional Display Name */}
            <div className="space-y-1">
              <label
                htmlFor="reg-display-name"
                className="block text-xs font-semibold text-slate-800"
              >
                {isAr
                  ? 'الاسم الظاهر (اختياري – وإلا يُستخدم اسم Google)'
                  : 'Dein Name (optional – sonst Google-Name)'}
              </label>
              <input
                id="reg-display-name"
                type="text"
                maxLength={120}
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                data-testid="reg-display-name-input"
                placeholder={isAr ? 'مثال: أمينة المنصوري' : 'z. B. Amina El Mansouri'}
                className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0B1426] focus:bg-white focus:outline-none"
              />
            </div>

            {/* Target CEFR Level */}
            <div className="space-y-1">
              <span className="block text-xs font-semibold text-slate-800">
                {isAr ? 'المستوى المستهدف' : 'Dein Zielniveau'}
              </span>
              <div className="grid grid-cols-5 gap-1.5">
                {LEVELS.map((lvl) => (
                  <button
                    key={lvl}
                    type="button"
                    data-testid={`reg-level-${lvl}`}
                    onClick={() => setTargetLevel(lvl)}
                    className={`rounded-lg border py-1.5 text-xs font-bold transition ${
                      targetLevel === lvl
                        ? 'border-[#C81E1E] bg-[#C81E1E] text-white'
                        : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300 hover:bg-slate-100'
                    }`}
                  >
                    {lvl}
                  </button>
                ))}
              </div>
            </div>

            {/* Exam Provider + UI Language */}
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <span className="block text-xs font-semibold text-slate-800">
                  {isAr ? 'الامتحان المفضّل' : 'Prüfungsziel'}
                </span>
                <div className="grid grid-cols-3 gap-1">
                  {PROVIDERS.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      data-testid={`reg-provider-${p.id}`}
                      onClick={() => setPreferredProvider(p.id)}
                      className={`rounded-lg border py-1.5 text-[11px] font-bold transition ${
                        preferredProvider === p.id
                          ? 'border-[#0B1426] bg-[#0B1426] text-white'
                          : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      {p.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-1">
                <span className="block text-xs font-semibold text-slate-800">
                  {isAr ? 'لغة الواجهة' : 'Sprache'}
                </span>
                <div className="grid grid-cols-2 gap-1">
                  {(
                    [
                      { id: 'de', label: 'Deutsch' },
                      { id: 'ar', label: 'العربية' },
                    ] as const
                  ).map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      data-testid={`reg-lang-${item.id}`}
                      onClick={() => setPreferredLang(item.id)}
                      className={`rounded-lg border py-1.5 text-[11px] font-bold transition ${
                        preferredLang === item.id
                          ? 'border-[#0B1426] bg-[#0B1426] text-white'
                          : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div
              data-testid="register-approval-steps"
              className="rounded-lg bg-slate-50 border border-slate-200 px-3 py-2.5 text-[11px] text-slate-700 space-y-1.5"
            >
              <p className="flex items-start gap-1.5 font-semibold text-[#0B1426]">
                <ShieldCheck className="mt-0.5 h-3.5 w-3.5 text-[#C81E1E] shrink-0" aria-hidden="true" />
                <span>
                  {isAr
                    ? 'خطوات التفعيل: 1. التسجيل عبر Google ← 2. تأكيد المشرف (الأستاذ خالد) ← 3. تسجيل الدخول متاح.'
                    : 'Ablauf: 1. Mit Google registrieren → 2. Bestätigung durch den Admin (Prof. Khalid) → 3. Login freigeschaltet.'}
                </span>
              </p>
              <p className="flex items-center gap-1.5 text-slate-600">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 shrink-0" aria-hidden="true" />
                <span>
                  {isAr
                    ? 'يُفتح مركز تعلم اللغة الألمانية ومركز الامتحانات والمستويات A1–C2 بعد التسجيل وتأكيد المشرف (الأستاذ خالد).'
                    : 'Deutsch-Lernzentrum, Prüfungszentrum A1–C2 & alle Sprachniveaus werden nach Bestätigung durch Prof. Khalid freigegeben.'}
                </span>
              </p>
            </div>
          </div>
        ) : (
          <div className="mt-4 space-y-3" data-testid="login-approval-info">
            <p className="text-sm leading-relaxed text-slate-600">
              {isAr
                ? 'سجّل الدخول بحساب Google (Gmail) الخاص بك لاستعادة تقدمك ومزامنة ملفك الشخصي.'
                : 'Melde dich mit deinem Google-Konto (Gmail) an, um deinen gespeicherten Lernfortschritt und dein Profil zu laden.'}
            </p>
            <div className="rounded-lg border border-amber-200 bg-amber-50/80 px-3 py-2.5 text-xs leading-relaxed text-amber-950 flex items-start gap-2">
              <ShieldCheck
                className="mt-0.5 h-4 w-4 shrink-0 text-amber-700"
                aria-hidden="true"
              />
              <span>
                {isAr
                  ? 'ملاحظة: تسجيل الدخول يعمل فقط بعد إتمام التسجيل وموافقة المشرف (الأستاذ خالد).'
                  : 'Hinweis: Der Login ist erst nach erfolgreicher Registrierung und Bestätigung durch den Admin (Prof. Khalid) möglich.'}
              </span>
            </div>
          </div>
        )}

        {accessPrompt && (
          <div
            role="status"
            className="mt-4 flex items-start gap-2 rounded-lg border border-amber-200 bg-amber-50 px-3.5 py-2.5 text-xs leading-relaxed text-amber-950"
          >
            <Lock
              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#B45309]"
              aria-hidden="true"
            />
            <span>{accessPrompt}</span>
          </div>
        )}

        {error && (
          <div
            role="alert"
            className="mt-4 rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-[#C81E1E]"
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

        {/* Primary Google Registration / Sign-In CTA */}
        <div className="mt-5">
          <button
            type="button"
            data-testid="google-signin-button"
            onClick={handleGoogleContinue}
            disabled={loading}
            className="flex w-full items-center justify-center gap-3 rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-bold text-[#0B1426] shadow-xs transition-all hover:border-[#0B1426]/40 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B1426] disabled:cursor-not-allowed disabled:opacity-60"
          >
            <GoogleLogoSvg />
            <span>
              {loading
                ? isAr
                  ? 'جارٍ الاتصال بـ Google...'
                  : 'Verbindung mit Google läuft...'
                : mode === 'register'
                  ? isAr
                    ? 'إرسال التسجيل عبر Google'
                    : 'Mit Google registrieren'
                  : isAr
                    ? 'تسجيل الدخول عبر Google'
                    : 'Mit Google anmelden'}
            </span>
          </button>
        </div>

        {mode === 'login' && (
          <p className="mt-3 text-center text-xs text-slate-600">
            {isAr ? 'ليس لديك حساب بعد؟ ' : 'Noch nicht registriert? '}
            <button
              type="button"
              onClick={() => {
                setMode('register');
                setError(null);
                setStatusNotice(null);
              }}
              className="font-bold text-[#C81E1E] underline underline-offset-2 hover:text-[#0B1426]"
            >
              {isAr ? 'سجّل أولاً هنا' : 'Zuerst hier registrieren'}
            </button>
          </p>
        )}

        <p className="mt-4 text-center text-[11px] leading-relaxed text-slate-500">
          {isAr
            ? 'محمي عبر Firebase Authentication · تفعيل الحساب بعد موافقة المشرف.'
            : 'Geschützt durch Firebase Authentication · Freischaltung nach Admin-Bestätigung.'}
        </p>
      </div>
    </div>
  );
}
