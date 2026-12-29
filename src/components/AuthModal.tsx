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
  Copy,
  ExternalLink,
  Eye,
  EyeOff,
  KeyRound,
  Lock,
  LogIn,
  Mail,
  Scale,
  ShieldCheck,
  User,
  UserPlus,
  X,
} from 'lucide-react';
import type { LegalDocumentTab } from './LegalDocumentModal';
import { useEffect, useState, type FormEvent } from 'react';
import { auth, authPersistenceReady, googleProvider } from '../firebase';
import type { LanguageLevelCode } from '../types/account';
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
  buildLocalFallbackSession,
  isFirestoreQuotaError,
} from '../utils/firestoreQuotaGuard';
import {
  QUICK_PIN_MISMATCH_ERROR,
  STUDENT_PIN_LENGTH,
  buildQuickStudentCredentials,
  normalizeStudentPin,
  saveQuickStudentSession,
} from '../utils/quickNameAuthLogic';
import {
  ALL_REGISTRATION_LEVELS,
  mapSimpleAuthError,
  validateSimpleLoginInput,
  validateSimpleRegistrationInput,
  type TrilingualErrorMessage,
} from '../utils/studentLoginHelpers';

export type AuthModalMode = 'register' | 'login';
type StudentAuthTab = 'pin' | 'email';

export const PENDING_REG_PREFS_STORAGE_KEY = 'gogermany-pending-reg-prefs-v1';
export const PENDING_AUTH_MODE_STORAGE_KEY = 'gogermany-pending-auth-mode-v1';
export const PENDING_ADMIN_LOGIN_STORAGE_KEY = 'gogermany-pending-admin-login-v1';

export interface AuthStatusNotice {
  reason: BlockedAuthReason;
  email?: string;
  displayName?: string;
}

interface AuthModalProps {
  open: boolean;
  initialMode?: AuthModalMode;
  initialAdminView?: boolean;
  lang?: UiLanguage;
  defaultProvider?: ExamProvider;
  accessPrompt?: string | null;
  initialError?: string | null;
  initialErrorCode?: string | null;
  initialUnauthorizedDomain?: string | null;
  initialStatusNotice?: AuthStatusNotice | null;
  localProgressMap: Record<string, ExerciseProgress>;
  onAuthFlowStart?: () => void;
  onAuthFlowEnd?: () => void;
  onClose: () => void;
  onAuthenticated: (
    session: HydratedFirebaseSession,
    options?: { openAdmin?: boolean }
  ) => void;
  onOpenLegalDocument?: (tab: LegalDocumentTab) => void;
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
  initialAdminView = false,
  lang = 'de',
  defaultProvider = 'telc',
  accessPrompt,
  initialError,
  initialErrorCode = null,
  initialUnauthorizedDomain = null,
  initialStatusNotice = null,
  localProgressMap,
  onAuthFlowStart,
  onAuthFlowEnd,
  onClose,
  onAuthenticated,
  onOpenLegalDocument,
}: AuthModalProps) {
  const [adminViewOpen, setAdminViewOpen] = useState(initialAdminView);
  const [studentTab, setStudentTab] = useState<StudentAuthTab>('pin');
  const [emailSubMode, setEmailSubMode] = useState<AuthModalMode>(initialMode);

  // Tab 1: Student Name + 6-digit PIN state
  const [studentName, setStudentName] = useState('');
  const [studentPin, setStudentPin] = useState('');
  const [showStudentPin, setShowStudentPin] = useState(false);
  const [quickValidationError, setQuickValidationError] = useState<{
    ar: string;
    de: string;
    suggestEmailTab?: boolean;
  } | null>(null);

  // Tab 2: Student E-Mail & Password (Login + Registration)
  const [emailFullName, setEmailFullName] = useState('');
  const [emailIdentifier, setEmailIdentifier] = useState('');
  const [emailPassword, setEmailPassword] = useState('');
  const [emailTargetLevel, setEmailTargetLevel] = useState<LanguageLevelCode>('B1');
  const [showEmailPassword, setShowEmailPassword] = useState(false);

  // Admin (Prof. Khalid) Password Login state
  const [adminIdentifier, setAdminIdentifier] = useState('');
  const [adminPassword, setAdminPassword] = useState('');
  const [showAdminPassword, setShowAdminPassword] = useState(false);

  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [googleErrorCode, setGoogleErrorCode] = useState<string | null>(null);
  const [offerManualRedirect, setOfferManualRedirect] = useState(false);
  const [trilingualError, setTrilingualError] = useState<TrilingualErrorMessage | null>(null);
  const [technicalDetail, setTechnicalDetail] = useState<string | null>(null);
  const [suggestSwitchToLogin, setSuggestSwitchToLogin] = useState(false);
  const [suggestSwitchToRegister, setSuggestSwitchToRegister] = useState(false);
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
    setGoogleErrorCode(null);
    setOfferManualRedirect(false);
    setTrilingualError(null);
    setTechnicalDetail(null);
    setSuggestSwitchToLogin(false);
    setSuggestSwitchToRegister(false);
    setQuickValidationError(null);
    setProviderDisabledError(false);
    setStatusNotice(null);
    setUnauthorizedDomain(null);
    setCopiedDomain(false);
  };

  useEffect(() => {
    if (!open) return;
    setAdminViewOpen(initialAdminView);
    setEmailSubMode(initialMode);
    setQuickValidationError(null);
    setError(initialError || null);
    setGoogleErrorCode(initialErrorCode || null);
    setOfferManualRedirect(Boolean(initialError && !initialUnauthorizedDomain));
    setTrilingualError(null);
    setTechnicalDetail(null);
    setSuggestSwitchToLogin(false);
    setSuggestSwitchToRegister(false);
    setProviderDisabledError(false);
    setStatusNotice(initialStatusNotice || null);
    setUnauthorizedDomain(initialUnauthorizedDomain || null);
    setCopiedDomain(false);
    setShowAdminPassword(false);
    setShowEmailPassword(false);
    setShowStudentPin(false);
    setStudentPin('');
    setLoading(false);
    setGoogleLoading(false);
  }, [
    open,
    initialMode,
    initialAdminView,
    initialError,
    initialErrorCode,
    initialUnauthorizedDomain,
    initialStatusNotice,
  ]);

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
   * Tab 1: Unified 2-Field Student Access (Name + 6-Digit PIN):
   * - Returning student (active OR pending) -> logs directly into account & persists session.
   * - New student -> registers in Firebase Auth + Firestore (`status: 'pending'`) and logs straight in.
   * - Existing name with DIFFERENT 6-digit PIN -> clear bilingual mismatch message.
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

    if (trimmedRaw.includes('@')) {
      setEmailIdentifier(trimmedRaw);
      setStudentTab('email');
      setEmailSubMode('login');
      return;
    }

    const validation = buildQuickStudentCredentials(studentName, studentPin);
    if (!validation.ok) {
      setQuickValidationError({
        ar: validation.ar,
        de: validation.de,
        suggestEmailTab: validation.reason === 'email_not_needed',
      });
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
      await authPersistenceReady;

      // Step 1: Try signing in as an existing Name + 6-digit PIN student
      try {
        const existingCred = await signInWithEmailAndPassword(
          auth,
          credentials.authEmail,
          credentials.authKey
        );

        const result = await authenticateFirestoreUserWithApproval(existingCred.user, {
          mode: 'login',
          localProgressMap,
          registrationPrefs,
        });

        if (result.outcome === 'approved') {
          saveQuickStudentSession({
            uid: result.session.user.id,
            displayName: credentials.displayName,
          });
          onAuthenticated(result.session);
          onClose();
          return;
        }

        await signOut(auth).catch(() => {});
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

      // Step 2: New student -> create Firebase Auth + Firestore record and log straight in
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
      setStatusNotice({
        reason: regResult.outcome,
        email: credentials.displayName,
        displayName: credentials.displayName,
      });
    } catch (err) {
      const code = getFirebaseErrorCode(err);
      if (code === 'auth/email-already-in-use') {
        setQuickValidationError({
          ar: QUICK_PIN_MISMATCH_ERROR.ar,
          de: QUICK_PIN_MISMATCH_ERROR.de,
        });
      } else if (isFirestoreQuotaError(err) && auth.currentUser) {
        onAuthenticated(buildLocalFallbackSession(auth.currentUser, { localProgressMap }));
        onClose();
        return;
      } else if (isFirestoreQuotaError(err)) {
        onClose();
        return;
      } else {
        const mapped = mapSimpleAuthError(err, 'register');
        setTrilingualError(mapped.error);
        setTechnicalDetail(mapped.technicalDetail ?? null);
        setProviderDisabledError(Boolean(mapped.isProviderDisabled));
      }
    } finally {
      onAuthFlowEnd?.();
      setLoading(false);
    }
  };

  /**
   * Tab 2: Student (and Admin) E-Mail & Password Login or Registration
   * Backed directly by Firebase Authentication + Firestore (no localStorage-only accounts).
   */
  const handleEmailPasswordSubmit = async (e: FormEvent) => {
    e.preventDefault();
    clearFeedback();

    if (emailSubMode === 'register') {
      const validation = validateSimpleRegistrationInput({
        fullName: emailFullName,
        identifier: emailIdentifier,
        password: emailPassword,
        targetLevel: emailTargetLevel,
      });

      if (!validation.ok) {
        setTrilingualError(validation.error);
        return;
      }

      const registrationPrefs: RegistrationPreferences = normalizeRegistrationPreferences({
        displayName: validation.fullName,
        targetLevel: validation.targetLevel,
        preferredProvider: defaultProvider,
        uiLanguage: lang,
        loginIdentifier: validation.loginIdentifier,
        phone: validation.phone,
        authMethod: 'password',
      });

      setLoading(true);
      onAuthFlowStart?.();

      try {
        await authPersistenceReady;
        const cred = await createUserWithEmailAndPassword(
          auth,
          validation.authEmail,
          validation.password
        );

        await updateProfile(cred.user, {
          displayName: validation.fullName,
        }).catch(() => {});

        const result = await authenticateFirestoreUserWithApproval(cred.user, {
          mode: 'register',
          localProgressMap,
          registrationPrefs,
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
          displayName: validation.fullName,
        });
      } catch (err) {
        if (isFirestoreQuotaError(err)) {
          if (auth.currentUser) {
            onAuthenticated(buildLocalFallbackSession(auth.currentUser, { localProgressMap }));
          }
          onClose();
          return;
        }
        const mapped = mapSimpleAuthError(err, 'register');
        setTrilingualError(mapped.error);
        setTechnicalDetail(mapped.technicalDetail ?? null);
        setSuggestSwitchToLogin(Boolean(mapped.suggestSwitchToLogin));
        setProviderDisabledError(Boolean(mapped.isProviderDisabled));
      } finally {
        onAuthFlowEnd?.();
        setLoading(false);
      }
      return;
    }

    // E-Mail & Password Login
    const validation = validateSimpleLoginInput({
      identifier: emailIdentifier,
      password: emailPassword,
    });

    if (!validation.ok) {
      setTrilingualError(validation.error);
      return;
    }

    setLoading(true);
    onAuthFlowStart?.();

    try {
      await authPersistenceReady;
      const credential = await signInWithEmailAndPassword(
        auth,
        validation.authEmail,
        validation.password
      );

      const fallbackPrefs: RegistrationPreferences = normalizeRegistrationPreferences({
        displayName: credential.user.displayName || validation.loginIdentifier,
        targetLevel: 'A1',
        preferredProvider: defaultProvider,
        uiLanguage: lang,
        loginIdentifier: validation.loginIdentifier,
        authMethod: 'password',
      });

      const result = await authenticateFirestoreUserWithApproval(credential.user, {
        mode: 'login',
        localProgressMap,
        registrationPrefs: fallbackPrefs,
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
      if (isFirestoreQuotaError(err)) {
        if (auth.currentUser) {
          onAuthenticated(buildLocalFallbackSession(auth.currentUser, { localProgressMap }));
        }
        onClose();
        return;
      }
      const mapped = mapSimpleAuthError(err, 'login');
      setTrilingualError(mapped.error);
      setTechnicalDetail(mapped.technicalDetail ?? null);
      setSuggestSwitchToRegister(Boolean(mapped.suggestSwitchToRegister));
      setProviderDisabledError(Boolean(mapped.isProviderDisabled));
    } finally {
      onAuthFlowEnd?.();
      setLoading(false);
    }
  };

  /**
   * Prof. Khalid Admin Password Login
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
      await authPersistenceReady;
      const credential = await signInWithEmailAndPassword(
        auth,
        validation.authEmail,
        validation.password
      );

      let sessionToApply: HydratedFirebaseSession | null = null;
      let blockedOutcome: AuthStatusNotice | null = null;

      try {
        const result = await authenticateFirestoreUserWithApproval(credential.user, {
          mode: 'login',
          localProgressMap,
        });
        if (result.outcome === 'approved') {
          sessionToApply = result.session;
        } else {
          blockedOutcome = {
            reason: result.outcome,
            email: validation.loginIdentifier,
          };
        }
      } catch (firestoreErr) {
        if (isFirestoreQuotaError(firestoreErr) || isDozentEmail(credential.user.email)) {
          sessionToApply = buildLocalFallbackSession(credential.user, { localProgressMap });
        } else {
          throw firestoreErr;
        }
      }

      if (sessionToApply) {
        onAuthenticated(sessionToApply, {
          openAdmin: isDozentEmail(sessionToApply.user.email),
        });
        onClose();
        return;
      }

      if (blockedOutcome) {
        await signOut(auth).catch(() => {});
        setStatusNotice(blockedOutcome);
      }
    } catch (err) {
      if (isFirestoreQuotaError(err)) {
        if (auth.currentUser) {
          onAuthenticated(buildLocalFallbackSession(auth.currentUser, { localProgressMap }), {
            openAdmin: isDozentEmail(auth.currentUser.email),
          });
        }
        onClose();
        return;
      }
      const mapped = mapSimpleAuthError(err, 'login');
      setTrilingualError(mapped.error);
      setTechnicalDetail(mapped.technicalDetail ?? null);
      setProviderDisabledError(Boolean(mapped.isProviderDisabled));
    } finally {
      onAuthFlowEnd?.();
      setLoading(false);
    }
  };

  /**
   * Starts the Google Redirect flow and marks pending Admin login in sessionStorage
   * so App.tsx opens the Admin area directly upon return.
   */
  const startGoogleAdminRedirect = async () => {
    try {
      sessionStorage.setItem(PENDING_AUTH_MODE_STORAGE_KEY, 'login');
      sessionStorage.setItem(PENDING_ADMIN_LOGIN_STORAGE_KEY, '1');
      sessionStorage.removeItem(PENDING_REG_PREFS_STORAGE_KEY);
    } catch {
      // ignore storage failures
    }
    await signInWithRedirect(auth, googleProvider);
  };

  const handleGoogleAdminRedirectFallback = async () => {
    clearFeedback();
    setGoogleLoading(true);
    onAuthFlowStart?.();
    try {
      await startGoogleAdminRedirect();
    } catch (redirectErr) {
      const mappedRedirect = mapFirebaseAuthError(redirectErr);
      setError(mappedRedirect.message);
      setGoogleErrorCode(mappedRedirect.code);
      setOfferManualRedirect(false);
      if (mappedRedirect.unauthorizedDomain) {
        setUnauthorizedDomain(mappedRedirect.unauthorizedDomain);
      }
      onAuthFlowEnd?.();
      setGoogleLoading(false);
    }
  };

  /**
   * Prof. Khalid Secure Google Admin Login (Popup first to preserve user gesture,
   * automatic Redirect fallback on popup/browser restrictions, isolated Firestore hydration)
   */
  const handleGoogleAdminLogin = async () => {
    clearFeedback();
    setGoogleLoading(true);
    onAuthFlowStart?.();

    // Step 1: Invoke signInWithPopup immediately inside the click gesture (no prior await!)
    // so Safari/Chrome/Firefox do not lose user activation and block the popup.
    let signedInUser = null;
    try {
      const credential = await signInWithPopup(auth, googleProvider);
      signedInUser = credential.user;
    } catch (popupErr) {
      const mapped = mapFirebaseAuthError(popupErr);

      if (mapped.shouldFallbackToRedirect) {
        setError(mapped.message);
        setGoogleErrorCode(mapped.code);
        try {
          await startGoogleAdminRedirect();
          return;
        } catch (redirectErr) {
          const mappedRedirect = mapFirebaseAuthError(redirectErr);
          setError(mappedRedirect.message);
          setGoogleErrorCode(mappedRedirect.code);
          setOfferManualRedirect(false);
          if (mappedRedirect.unauthorizedDomain) {
            setUnauthorizedDomain(mappedRedirect.unauthorizedDomain);
          }
          onAuthFlowEnd?.();
          setGoogleLoading(false);
          return;
        }
      }

      setError(mapped.message);
      setGoogleErrorCode(mapped.code);
      setOfferManualRedirect(mapped.canOfferManualRedirect);
      if (mapped.unauthorizedDomain) {
        setUnauthorizedDomain(mapped.unauthorizedDomain);
      }
      onAuthFlowEnd?.();
      setGoogleLoading(false);
      return;
    }

    // Step 2: Google Auth succeeded — hydrate Firestore profile cleanly without ever
    // misreporting a transient Firestore error as a Google login failure.
    try {
      let sessionToApply: HydratedFirebaseSession | null = null;
      let blockedOutcome: AuthStatusNotice | null = null;

      try {
        const result = await authenticateFirestoreUserWithApproval(signedInUser, {
          mode: 'login',
          localProgressMap,
        });
        if (result.outcome === 'approved') {
          sessionToApply = result.session;
        } else {
          blockedOutcome = {
            reason: result.outcome,
            email: result.email,
          };
        }
      } catch (firestoreErr) {
        if (isFirestoreQuotaError(firestoreErr) || isDozentEmail(signedInUser.email)) {
          sessionToApply = buildLocalFallbackSession(signedInUser, { localProgressMap });
        } else {
          throw firestoreErr;
        }
      }

      if (sessionToApply) {
        onAuthenticated(sessionToApply, {
          openAdmin: isDozentEmail(sessionToApply.user.email),
        });
        onClose();
        return;
      }

      if (blockedOutcome) {
        await signOut(auth).catch(() => {});
        setStatusNotice(blockedOutcome);
      }
    } catch (err) {
      const mapped = mapFirebaseAuthError(err);
      setError(mapped.message);
      setGoogleErrorCode(mapped.code);
      setOfferManualRedirect(mapped.canOfferManualRedirect);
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
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 p-3 sm:p-4 backdrop-blur-xs overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
      data-testid="auth-modal"
    >
      <div className="my-auto w-full max-w-md rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-2xl">
        {/* Modal Header */}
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
                  تسجيل الدخول أو إنشاء حساب
                </h2>
                <p
                  dir="ltr"
                  lang="de"
                  className="text-left text-sm font-semibold text-slate-600"
                >
                  Anmelden oder kostenlos registrieren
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
        {accessPrompt && !statusNotice && !adminViewOpen && (
          <div
            role="status"
            data-testid="auth-access-prompt"
            className="mt-4 flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50/90 px-3.5 py-2.5 text-xs leading-relaxed text-amber-950"
          >
            <Lock className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" aria-hidden="true" />
            <span className="font-medium">{accessPrompt}</span>
          </div>
        )}

        {/* STUDENT AUTH VIEW: Two Unblocked Login/Registration Methods */}
        {!adminViewOpen ? (
          <div className="mt-4 space-y-4" data-testid="quick-student-access-box">
            {/* Method Switcher: 6-Digit PIN vs E-Mail & Password */}
            <div
              role="tablist"
              aria-label="Anmeldemethode wählen"
              className="grid grid-cols-2 gap-1.5 rounded-xl border border-slate-200 bg-slate-100 p-1"
            >
              <button
                type="button"
                role="tab"
                aria-selected={studentTab === 'pin'}
                data-testid="auth-tab-pin"
                onClick={() => {
                  clearFeedback();
                  setStudentTab('pin');
                }}
                className={`flex flex-col items-center justify-center rounded-lg px-2.5 py-2 text-center transition cursor-pointer ${
                  studentTab === 'pin'
                    ? 'bg-[#0B1426] text-white shadow-xs'
                    : 'text-slate-600 hover:bg-white/70 hover:text-[#0B1426]'
                }`}
              >
                <span className="inline-flex items-center gap-1.5 text-xs font-bold">
                  <KeyRound className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>6-stelliger Code</span>
                </span>
                <span
                  dir="rtl"
                  lang="ar"
                  className={`text-[11px] font-semibold ${
                    studentTab === 'pin' ? 'text-[#FBBF24]' : 'text-slate-500'
                  }`}
                >
                  الاسم + 6 أرقام
                </span>
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={studentTab === 'email'}
                data-testid="auth-tab-email"
                onClick={() => {
                  clearFeedback();
                  setStudentTab('email');
                }}
                className={`flex flex-col items-center justify-center rounded-lg px-2.5 py-2 text-center transition cursor-pointer ${
                  studentTab === 'email'
                    ? 'bg-[#0B1426] text-white shadow-xs'
                    : 'text-slate-600 hover:bg-white/70 hover:text-[#0B1426]'
                }`}
              >
                <span className="inline-flex items-center gap-1.5 text-xs font-bold">
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>E-Mail & Passwort</span>
                </span>
                <span
                  dir="rtl"
                  lang="ar"
                  className={`text-[11px] font-semibold ${
                    studentTab === 'email' ? 'text-[#FBBF24]' : 'text-slate-500'
                  }`}
                >
                  البريد وكلمة المرور
                </span>
              </button>
            </div>

            {/* Blocked account notices (only paused / rejected / deleted) */}
            {statusNotice && resolvedNoticeContent && (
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

            {/* Quick PIN Validation Errors */}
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
                {quickValidationError.suggestEmailTab && (
                  <button
                    type="button"
                    onClick={() => {
                      setEmailIdentifier(studentName.trim());
                      clearFeedback();
                      setStudentTab('email');
                    }}
                    className="mt-1 inline-flex items-center gap-1 rounded-lg bg-[#0B1426] px-2.5 py-1 text-[11px] font-bold text-white cursor-pointer"
                  >
                    <span>Mit E-Mail & Passwort fortfahren</span>
                  </button>
                )}
              </div>
            )}

            {/* Firebase Auth / Firestore Bilingual Errors */}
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
                {technicalDetail && (
                  <p className="rounded-md bg-white/80 px-2 py-1 font-mono text-[10px] text-slate-600 break-all border border-red-100">
                    Detail: {technicalDetail}
                  </p>
                )}
                {studentTab === 'email' && suggestSwitchToLogin && (
                  <button
                    type="button"
                    onClick={() => {
                      clearFeedback();
                      setEmailSubMode('login');
                    }}
                    className="inline-flex items-center gap-1 rounded-lg bg-[#0B1426] px-2.5 py-1 text-[11px] font-bold text-white cursor-pointer"
                  >
                    <span>Zum Anmelden wechseln / تسجيل الدخول</span>
                  </button>
                )}
                {studentTab === 'email' && suggestSwitchToRegister && (
                  <button
                    type="button"
                    onClick={() => {
                      clearFeedback();
                      setEmailSubMode('register');
                    }}
                    className="inline-flex items-center gap-1 rounded-lg bg-[#0B1426] px-2.5 py-1 text-[11px] font-bold text-white cursor-pointer"
                  >
                    <span>Neues Konto erstellen / إنشاء حساب جديد</span>
                  </button>
                )}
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

            {/* TAB 1 FORM: Name + 6-Digit Student PIN */}
            {studentTab === 'pin' ? (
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

                <p className="text-[11px] leading-relaxed text-slate-500">
                  Neu hier? Gib einfach deinen Namen + Wunsch-Code (6 Ziffern) ein — dein Konto wird automatisch erstellt und eingeloggt.
                </p>

                <button
                  type="submit"
                  disabled={busy}
                  data-testid="quick-name-submit-btn"
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#0B1426] px-5 py-3.5 text-base font-extrabold text-[#FBBF24] shadow-sm transition-colors hover:bg-[#162647] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B1426] disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer"
                >
                  {loading ? (
                    <span>جارٍ الدخول... / Anmeldung läuft...</span>
                  ) : (
                    <>
                      <span dir="rtl" lang="ar">
                        دخول
                      </span>
                      <span aria-hidden="true" className="opacity-60">
                        /
                      </span>
                      <span dir="ltr" lang="de" className="inline-flex items-center gap-1">
                        <span>Anmelden</span>
                        <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                      </span>
                    </>
                  )}
                </button>
              </form>
            ) : (
              /* TAB 2 FORM: E-Mail & Password (Anmelden / Neu registrieren) */
              <div className="space-y-3.5" data-testid="email-password-auth-panel">
                <div className="grid grid-cols-2 gap-1.5 rounded-lg border border-slate-200 bg-slate-100 p-1">
                  <button
                    type="button"
                    data-testid="email-mode-login-btn"
                    onClick={() => {
                      clearFeedback();
                      setEmailSubMode('login');
                    }}
                    className={`rounded-md py-1.5 text-xs font-bold transition cursor-pointer ${
                      emailSubMode === 'login'
                        ? 'bg-white text-[#0B1426] ring-1 ring-slate-300 shadow-xs'
                        : 'text-slate-600 hover:text-[#0B1426]'
                    }`}
                  >
                    Anmelden / دخول
                  </button>
                  <button
                    type="button"
                    data-testid="email-mode-register-btn"
                    onClick={() => {
                      clearFeedback();
                      setEmailSubMode('register');
                    }}
                    className={`rounded-md py-1.5 text-xs font-bold transition cursor-pointer ${
                      emailSubMode === 'register'
                        ? 'bg-white text-[#0B1426] ring-1 ring-slate-300 shadow-xs'
                        : 'text-slate-600 hover:text-[#0B1426]'
                    }`}
                  >
                    Registrieren / حساب جديد
                  </button>
                </div>

                <form
                  onSubmit={handleEmailPasswordSubmit}
                  noValidate
                  className="space-y-3"
                  data-testid="email-password-form"
                >
                  {emailSubMode === 'register' && (
                    <div className="space-y-1">
                      <label
                        htmlFor="email-auth-fullname"
                        className="flex items-center justify-between gap-2 text-xs font-bold text-slate-700"
                      >
                        <span>Vollständiger Name</span>
                        <span dir="rtl" lang="ar">
                          الاسم الكامل
                        </span>
                      </label>
                      <input
                        id="email-auth-fullname"
                        type="text"
                        autoComplete="name"
                        maxLength={120}
                        value={emailFullName}
                        onChange={(e) => {
                          setEmailFullName(e.target.value);
                          if (trilingualError) setTrilingualError(null);
                        }}
                        data-testid="email-fullname-input"
                        placeholder="z. B. Sara Benali"
                        className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0B1426] focus:bg-white focus:outline-none"
                      />
                    </div>
                  )}

                  <div className="space-y-1">
                    <label
                      htmlFor="email-auth-identifier"
                      className="flex items-center justify-between gap-2 text-xs font-bold text-slate-700"
                    >
                      <span>E-Mail-Adresse (oder Benutzername)</span>
                      <span dir="rtl" lang="ar">
                        البريد الإلكتروني
                      </span>
                    </label>
                    <input
                      id="email-auth-identifier"
                      type="email"
                      autoComplete="email"
                      maxLength={160}
                      value={emailIdentifier}
                      onChange={(e) => {
                        setEmailIdentifier(e.target.value);
                        if (trilingualError) setTrilingualError(null);
                      }}
                      data-testid="email-identifier-input"
                      placeholder="name@beispiel.de"
                      className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0B1426] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1">
                    <label
                      htmlFor="email-auth-password"
                      className="flex items-center justify-between gap-2 text-xs font-bold text-slate-700"
                    >
                      <span>Passwort (mind. 6 Zeichen)</span>
                      <span dir="rtl" lang="ar">
                        كلمة المرور
                      </span>
                    </label>
                    <div className="relative">
                      <input
                        id="email-auth-password"
                        type={showEmailPassword ? 'text' : 'password'}
                        autoComplete={
                          emailSubMode === 'register' ? 'new-password' : 'current-password'
                        }
                        maxLength={128}
                        value={emailPassword}
                        onChange={(e) => {
                          setEmailPassword(e.target.value);
                          if (trilingualError) setTrilingualError(null);
                        }}
                        data-testid="email-password-input"
                        placeholder="Mindestens 6 Zeichen"
                        className="w-full rounded-xl border border-slate-300 bg-slate-50 py-2.5 pl-3.5 pr-10 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0B1426] focus:bg-white focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => setShowEmailPassword((prev) => !prev)}
                        aria-label={showEmailPassword ? 'Passwort verbergen' : 'Passwort anzeigen'}
                        className="absolute right-2 top-1/2 -translate-y-1/2 rounded-md p-1.5 text-slate-500 hover:bg-slate-200/70 hover:text-slate-800 cursor-pointer"
                      >
                        {showEmailPassword ? (
                          <EyeOff className="h-4 w-4" aria-hidden="true" />
                        ) : (
                          <Eye className="h-4 w-4" aria-hidden="true" />
                        )}
                      </button>
                    </div>
                  </div>

                  {emailSubMode === 'register' && (
                    <div className="space-y-1">
                      <span className="flex items-center justify-between text-xs font-bold text-slate-700">
                        <span>Zielniveau</span>
                        <span dir="rtl" lang="ar">
                          المستوى المستهدف
                        </span>
                      </span>
                      <div className="grid grid-cols-6 gap-1.5">
                        {ALL_REGISTRATION_LEVELS.map((lvl) => (
                          <button
                            key={lvl}
                            type="button"
                            onClick={() => setEmailTargetLevel(lvl)}
                            className={`rounded-lg border py-1.5 text-xs font-bold transition cursor-pointer ${
                              emailTargetLevel === lvl
                                ? 'border-[#C81E1E] bg-[#C81E1E] text-white'
                                : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                            }`}
                          >
                            {lvl}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={busy}
                    data-testid="email-password-submit-btn"
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#0B1426] px-5 py-3 text-sm sm:text-base font-extrabold text-[#FBBF24] shadow-sm transition-colors hover:bg-[#162647] disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer"
                  >
                    {loading ? (
                      <span>جارٍ المعالجة... / Bitte warten...</span>
                    ) : emailSubMode === 'register' ? (
                      <>
                        <UserPlus className="h-4 w-4" aria-hidden="true" />
                        <span>Konto erstellen / إنشاء حساب</span>
                      </>
                    ) : (
                      <>
                        <LogIn className="h-4 w-4" aria-hidden="true" />
                        <span>Anmelden / تسجيل الدخول</span>
                      </>
                    )}
                  </button>
                </form>
              </div>
            )}

            {/* Legal Notice Links (In-App Privacy Policy & Imprint — Apple & Google Store Compliance) */}
            <div
              className="rounded-xl border border-slate-200/80 bg-slate-50/80 px-3 py-2.5 text-center space-y-1.5"
              data-testid="auth-legal-links"
            >
              <p className="text-[11px] leading-snug text-slate-600">
                Mit Anmeldung / Registrierung gelten unsere Datenschutz- und Rechtshinweise:
              </p>
              <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs font-bold">
                <button
                  type="button"
                  data-testid="auth-open-datenschutz-btn"
                  onClick={() => {
                    if (onOpenLegalDocument) {
                      onOpenLegalDocument('datenschutz');
                    } else {
                      window.dispatchEvent(
                        new CustomEvent('gogermany:open-legal-modal', {
                          detail: { tab: 'datenschutz' },
                        })
                      );
                    }
                  }}
                  className="inline-flex items-center gap-1 text-[#0B1426] underline underline-offset-2 hover:text-[#C81E1E] cursor-pointer"
                >
                  <ShieldCheck className="h-3.5 w-3.5 text-[#162647]" aria-hidden="true" />
                  <span>Datenschutzerklärung / الخصوصية</span>
                </button>
                <span aria-hidden="true" className="text-slate-300">
                  ·
                </span>
                <button
                  type="button"
                  data-testid="auth-open-impressum-btn"
                  onClick={() => {
                    if (onOpenLegalDocument) {
                      onOpenLegalDocument('impressum');
                    } else {
                      window.dispatchEvent(
                        new CustomEvent('gogermany:open-legal-modal', {
                          detail: { tab: 'impressum' },
                        })
                      );
                    }
                  }}
                  className="inline-flex items-center gap-1 text-[#0B1426] underline underline-offset-2 hover:text-[#C81E1E] cursor-pointer"
                >
                  <Scale className="h-3.5 w-3.5 text-[#162647]" aria-hidden="true" />
                  <span>Impressum &amp; Kontakt / البيانات القانونية</span>
                </button>
              </div>
            </div>

            {/* Discreet bottom link for Prof. Khalid Admin Login */}
            <div className="border-t border-slate-100 pt-3 text-center">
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
                {technicalDetail && (
                  <p className="font-mono text-[10px] text-slate-600 break-all">
                    Detail: {technicalDetail}
                  </p>
                )}
              </div>
            )}

            {error && (
              <div
                role="alert"
                data-testid="admin-google-error-alert"
                className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-[#C81E1E]"
              >
                <p>{error}</p>
                {googleErrorCode && (
                  <p
                    data-testid="admin-google-error-code"
                    className="mt-1 font-mono text-[11px] font-semibold text-red-900/80"
                  >
                    Fehlercode: {googleErrorCode}
                  </p>
                )}
                {offerManualRedirect && !unauthorizedDomain && (
                  <button
                    type="button"
                    data-testid="google-redirect-fallback-btn"
                    onClick={handleGoogleAdminRedirectFallback}
                    disabled={busy}
                    className="mt-2 inline-flex items-center gap-1.5 rounded-lg border border-[#0B1426]/20 bg-white px-3 py-1.5 text-[11px] font-bold text-[#0B1426] hover:bg-slate-50 disabled:opacity-60 cursor-pointer"
                  >
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Direkt per Weiterleitung (Redirect) mit Google anmelden</span>
                  </button>
                )}
                {unauthorizedDomain && (
                  <div className="mt-2.5 space-y-2 border-t border-red-200/80 pt-2.5 font-normal text-slate-700">
                    <p className="leading-relaxed">
                      Trage diese Domain (z. B. <strong className="font-semibold text-[#162647]">gogermany.club</strong>) in der Firebase Console unter{' '}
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

            {/* Secondary Admin Password Form */}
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
                    type={showAdminPassword ? 'text' : 'password'}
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
                    onClick={() => setShowAdminPassword((prev) => !prev)}
                    aria-label={showAdminPassword ? 'Passwort verbergen' : 'Passwort anzeigen'}
                    className="absolute right-2 top-1/2 -translate-y-1/2 rounded-md p-1.5 text-slate-500 hover:bg-slate-200/70 hover:text-slate-800"
                  >
                    {showAdminPassword ? (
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
