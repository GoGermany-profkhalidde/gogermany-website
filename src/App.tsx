import {
  getRedirectResult,
  onAuthStateChanged,
  signOut,
} from 'firebase/auth';
import { CheckCircle2, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { shouldShowApprovalNotification } from './utils/approvalNotificationLogic';
import {
  clearPendingDirectLinkRedirect,
  consumePendingDirectLinkRedirect,
  getDirectLinkAreaLabel,
  resolveCanonicalDirectLinkRedirect,
  savePendingDirectLinkRedirect,
  shouldGateDirectLinkForGuest,
} from './utils/guestDirectLinkWelcomeLogic';
import { GuestDirectLinkAuthGate } from './components/common/GuestDirectLinkAuthGate';
import {
  clearQuickStudentSession,
  saveQuickStudentSession,
} from './utils/quickNameAuthLogic';
import { AdminFolderScreen, type AdminFolderTab } from './components/AdminFolderScreen';
import {
  AuthModal,
  PENDING_ADMIN_LOGIN_STORAGE_KEY,
  PENDING_AUTH_MODE_STORAGE_KEY,
  PENDING_REG_PREFS_STORAGE_KEY,
  type AuthModalMode,
  type AuthStatusNotice,
} from './components/AuthModal';
import { CatalogScreen } from './components/CatalogScreen';
import { FooterVisitorBar } from './components/FooterVisitorBar';
import { NotificationPopover } from './components/NotificationPopover';
import { ProviderSelectionScreen } from './components/ProviderSelectionScreen';
import { ProviderWorkspaceScreen } from './components/ProviderWorkspaceScreen';
import { UserProfileModal } from './components/UserProfileModal';
import { FreemiumUnlockModal } from './components/FreemiumUnlockModal';
import { IntroVideoModal } from './components/IntroVideoModal';
import {
  markIntroVideoSeen,
  shouldShowIntroVideoOnLoad,
} from './utils/introVideoLogic';
import { isDirectUrlAllowedForUser } from './utils/freemiumAccessLogic';
import { FirstLoginWelcomeModal } from './components/FirstLoginWelcomeModal';
import { MaintenanceModeScreen } from './components/MaintenanceModeScreen';
import { WelcomeScreen } from './components/WelcomeScreen';
import { MAINTENANCE_MODE } from './config/maintenanceConfig';
import { shouldShowMaintenanceScreen } from './utils/maintenanceGateLogic';
import {
  fetchWelcomePopupConfig,
  hasSeenWelcomeLocally,
  loadCachedWelcomePopupConfig,
  markWelcomeSeenForUser,
  shouldShowFirstLoginWelcomeModal,
  WELCOME_POPUP_EVENT,
  type WelcomePopupConfig,
} from './utils/welcomePopupService';
import { ContactAdminModal } from './components/contact/ContactAdminModal';
import { FloatingWhatsAppButton } from './components/contact/FloatingWhatsAppButton';
import { LearningCenterScreen } from './components/learningCenter/LearningCenterScreen';
import { VideoStudioScreen } from './components/learningCenter/VideoStudioScreen';
import { DictationTrainerScreen } from './components/learningCenter/DictationTrainerScreen';
import {
  ExamCenterScreen,
  type ExamCenterTabId,
} from './components/examCenter/ExamCenterScreen';
import type { EntryHubLevel } from './utils/levelHubCatalog';
import { DeutschlandCenterScreen } from './components/deutschland/DeutschlandCenterScreen';
import { PronunciationTrainerScreen } from './components/pronunciation/PronunciationTrainerScreen';
import { GrammarVocabHubScreen } from './components/grammarWorksheets/GrammarVocabHubScreen';
import { GrammarVocabLockedScreen } from './components/grammarWorksheets/GrammarVocabLockedScreen';
import { BewerbungsStudioScreen } from './components/careerStudio/BewerbungsStudioScreen';
import { CareerStudioLockedScreen } from './components/careerStudio/CareerStudioLockedScreen';
import { DozentenStudioScreen } from './components/dozentenStudio/DozentenStudioScreen';
import { NewsroomView } from './components/newsroom/NewsroomView';
import type { GrammarStudioMainTab } from './types/dozentenGrammarStudio';
import { AusbildungMarokkoScreen } from './components/ausbildungMarokko/AusbildungMarokkoScreen';
import { VipPortalModal } from './components/vip/VipPortalModal';
import {
  LegalDocumentModal,
  type LegalDocumentTab,
} from './components/LegalDocumentModal';
import { PrivacyConsentNotice } from './components/PrivacyConsentNotice';
import { SelectionTranslatePopover } from './components/translate/SelectionTranslatePopover';
import { ContentProtectionGuard } from './components/protection/ContentProtectionGuard';
import { GlobalLogoWatermarkLayer } from './components/GlobalLogoWatermarkLayer';
import type { TelcArchivePartId } from './types/telcArchive';
import type { TelcHubTab } from './types/telcSimulator';
import { shouldBypassContentProtection } from './utils/contentProtectionLogic';
import {
  canAccessGrammarVocab,
  clearStoredGrammarVocabUnlock,
  DEFAULT_GRAMMAR_VOCAB_ACCESS_SETTINGS,
  loadStoredGrammarVocabUnlock,
  saveStoredGrammarVocabUnlock,
  type GrammarVocabAccessSettings,
  type StoredGrammarVocabUnlock,
} from './utils/grammarVocabAccessLogic';
import { subscribeGrammarVocabAccessSettings } from './utils/grammarVocabAccessService';
import {
  canAccessCareerStudio,
  clearStoredCareerStudioUnlock,
  DEFAULT_CAREER_STUDIO_ACCESS_SETTINGS,
  loadStoredCareerStudioUnlock,
  saveStoredCareerStudioUnlock,
  type CareerStudioAccessSettings,
  type StoredCareerStudioUnlock,
} from './utils/careerStudioAccessLogic';
import { subscribeCareerStudioAccessSettings } from './utils/careerStudioAccessService';
import { ContactProvider } from './context/ContactContext';
import type { DeutschlandSectionId } from './types/deutschlandCenter';
import type { ExamCenterLevel, ExamCenterProvider } from './types/examCenter';
import type { GrammarVocabTabId } from './types/grammarWorksheets';
import type { CareerPresetId, CareerStudioView } from './types/careerStudio';
import type { PronunciationCategoryId } from './types/pronunciationTrainer';
import { auth, authPersistenceReady } from './firebase';
import { GrammatikView } from './components/exercises/GrammatikView';
import { HoerenView } from './components/exercises/HoerenView';
import { LesenTeil1View } from './components/exercises/LesenTeil1View';
import { LesenTeil2View } from './components/exercises/LesenTeil2View';
import { LesenTeil3View } from './components/exercises/LesenTeil3View';
import { ModelltestView } from './components/exercises/ModelltestView';
import { SchreibenView } from './components/exercises/SchreibenView';
import { Sprachbausteine1View } from './components/exercises/Sprachbausteine1View';
import { Sprachbausteine2View } from './components/exercises/Sprachbausteine2View';
import { SprechenView } from './components/exercises/SprechenView';
import { TippsView } from './components/exercises/TippsView';
import { ExamTacticsView } from './components/prep/ExamTacticsView';
import { ExtendedListeningView } from './components/prep/ExtendedListeningView';
import { ExtendedReadingView } from './components/prep/ExtendedReadingView';
import { GrammarCourseView } from './components/prep/GrammarCourseView';
import {
  PrepDashboardScreen,
  type PrepWorkspaceTab,
} from './components/prep/PrepDashboardScreen';
import { PrepShellHeader } from './components/prep/PrepShellHeader';
import { DomainMoveNoticeBanner } from './components/DomainMoveNoticeBanner';
import { ProviderSimulationView } from './components/prep/ProviderSimulationView';
import { SpeakingExaminerView } from './components/prep/SpeakingExaminerView';
import { VocabTrainerView } from './components/prep/VocabTrainerView';
import { WritingTrainerView } from './components/prep/WritingTrainerView';
import { OralExaminerView } from './components/oralExaminer/OralExaminerView';
import { LehrbuchLeseprobeView } from './components/lehrbuch/LehrbuchLeseprobeView';
import { LeseprobeA1RouteView } from './components/lehrbuch/LeseprobeA1RouteView';
import { isLeseprobeUrlTarget } from './utils/lehrbuchLeseprobeLogic';
import { isLeseprobeA1RouteTarget } from './utils/leseprobeA1JsonLogic';
import {
  isNonHomePublicDeepLink,
  parsePublicRouteFromLocation,
  PUBLIC_ROUTE_CHANGE_EVENT,
  PUBLIC_ROUTE_PATHS,
  serializePublicRoutePath,
  syncBrowserPublicPath,
} from './utils/publicRouteLogic';
import { INITIAL_NOTIFICATIONS } from './data/categories';
import { ALL_EXERCISES } from './data/exercises';
import type {
  LanguageLevelCode,
  PublicVisitorSummary,
  UserProfile,
  WritingDraftEntry,
} from './types/account';
import type {
  CustomLessonRecord,
  ExamLevel,
  ExamProvider,
  ExamSimulationRecord,
  Exercise,
  ExerciseProgress,
  PrepLevel,
  SiteNotification,
  SpeakingAiFeedback,
  StudentAssignment,
  UiLanguage,
  VocabMasteryRecord,
  WritingAiEvaluation,
} from './types/exam';
import {
  fetchPublicVisitorSummary,
  fetchPublishedLessons,
} from './utils/apiClient';
import {
  sendLiveHeartbeat,
  sendLiveLeaveBeacon,
  setLiveMonitoringUserLabel,
  subscribePublicVisitorSummary,
  trackLiveMonitoringEvent,
  type ActivityBroadcastDetail,
} from './utils/liveMonitoringClient';
import {
  buildLockedAreaPrompt,
  hasFullApprovedPlatformAccess,
} from './utils/platformAuthGuard';
import type { MonitoringArea } from './types/liveMonitoring';
import {
  canAccessExamCenter,
  canAccessLearningCenter,
  canAccessLevel,
  isLevelReleased,
  type CategoryFilter,
} from './utils/examLogic';
import {
  isDynamicTextCategory,
  pickNextExerciseInPool,
  type DynamicTextCategory,
} from './utils/exerciseVariants';
import type {
  CustomVocabList,
  LearningCenterCategory,
  LearningCenterLevel,
  LearningCenterProgress,
  LearningFontScale,
  PersonalLearningGoal,
  QuizDifficulty,
  QuizModeFilter,
  QuizQuestion,
} from './types/learningCenter';
import {
  loadLearningCenterProgress,
  recordQuizAttempt,
  saveLearningCenterProgress,
  saveTopicNote,
  setLearningFontScale,
  toggleCompletedTopic,
  toggleFavoriteTopic,
  toggleLearnedWord,
  toggleReviewWord,
  updateCustomVocabLists,
  updateLearningGoals,
} from './utils/learningCenterStorage';
import {
  loadLearningCenterWorkspaceFromCloud,
  saveLearningCenterWorkspaceToCloud,
} from './utils/learningCenterFirestore';

import {
  isDozentEmail,
  mapFirebaseAuthError,
  type RegistrationPreferences,
} from './utils/firebaseAuthHelpers';
import {
  acknowledgeFirestoreApprovalNotification,
  authenticateFirestoreUserWithApproval,
  deleteOwnStudentAccountPermanently,
  syncFirestoreUserProgress,
  updateFirestoreOwnProfile,
  type HydratedFirebaseSession,
} from './utils/firebaseUserService';
import {
  buildLocalFallbackSession,
  clearCachedUserSession,
  isFirestoreQuotaCircuitOpen,
  isFirestoreQuotaError,
} from './utils/firestoreQuotaGuard';

const PROGRESS_STORAGE_KEY = 'telc-pruefungen-progress-v1';
const NOTIF_STORAGE_KEY = 'telc-pruefungen-notifications-v1';
const SEEN_VARIANTS_STORAGE_KEY = 'telc-pruefungen-seen-variants-v1';
const UI_LANG_STORAGE_KEY = 'gogermany-ui-lang-v1';
const PROVIDER_STORAGE_KEY = 'gogermany-exam-provider-v1';
const VOCAB_MASTERY_STORAGE_KEY = 'gogermany-vocab-mastery-v1';

type ViewState =
  | { view: 'welcome' }
  | { view: 'admin'; initialTab?: AdminFolderTab }
  | { view: 'dozenten-studio'; initialTab?: GrammarStudioMainTab }
  | { view: 'oral-examiner' }
  | { view: 'provider-select'; level: ExamLevel }
  | { view: 'provider-workspace'; level: ExamLevel; provider: Exclude<ExamProvider, 'telc'> }
  | { view: 'prep'; level: PrepLevel; tab: PrepWorkspaceTab }
  | { view: 'catalog'; level: ExamLevel }
  | { view: 'exercise'; level: ExamLevel; exerciseId: string }
  | {
      view: 'learning-center';
      initialLevel?: LearningCenterLevel;
      initialCategory?: LearningCenterCategory;
    }
  | {
      view: 'video-studio';
    }
  | {
      view: 'dictation-trainer';
    }
  | {
      view: 'exam-center';
      initialLevel?: ExamCenterLevel;
      initialProvider?: ExamCenterProvider;
      initialTab?: ExamCenterTabId;
      initialTelcHubTab?: TelcHubTab;
      initialTelcArchivePart?: TelcArchivePartId;
    }
  | {
      view: 'deutschland-center';
      initialSection?: DeutschlandSectionId;
    }
  | {
      view: 'pronunciation-trainer';
      initialCategory?: PronunciationCategoryId | 'all';
    }
  | {
      view: 'grammar-worksheets';
      initialTab?: GrammarVocabTabId;
    }
  | {
      view: 'career-studio';
      initialView?: CareerStudioView;
      prefillProfession?: string;
      prefillEmployer?: string;
      prefillPresetId?: CareerPresetId;
    }
  | {
      view: 'ausbildung-marokko';
    }
  | {
      view: 'lehrbuch-leseprobe';
    }
  | {
      view: 'leseprobe-a1';
    }
  | {
      view: 'newsroom';
    };

function isExamLevel(val: string | null): val is ExamLevel {
  return val === 'A1' || val === 'A2' || val === 'B1' || val === 'B2' || val === 'C1';
}

function isExamCenterLevel(val: string | null): val is ExamCenterLevel {
  return (
    val === 'A1' ||
    val === 'A2' ||
    val === 'B1' ||
    val === 'B2' ||
    val === 'C1' ||
    val === 'C2'
  );
}

function isExamCenterProvider(val: string | null): val is ExamCenterProvider {
  return val === 'goethe' || val === 'telc' || val === 'oesd';
}

function isDeutschlandSectionId(val: string | null): val is DeutschlandSectionId {
  return (
    val === 'news' ||
    val === 'ausbildung' ||
    val === 'arbeit' ||
    val === 'studium' ||
    val === 'visum' ||
    val === 'bewerbung' ||
    val === 'motivation' ||
    val === 'anerkennung' ||
    val === 'chancenkarte' ||
    val === 'leben' ||
    val === 'behoerden' ||
    val === 'assistent' ||
    val === 'service' ||
    val === 'dashboard'
  );
}

function getInitialRequestedLockedCenter(): 'learning-center' | 'exam-center' | null {
  if (typeof window !== 'undefined') {
    const params = new URLSearchParams(window.location.search);
    const viewParam = params.get('view');
    if (viewParam === 'exam-center') return 'exam-center';
    if (viewParam === 'learning-center') return 'learning-center';
  }
  return null;
}

function getInitialRequestedLevel(): ExamLevel | null {
  if (typeof window !== 'undefined') {
    if (
      isNonHomePublicDeepLink(
        window.location.pathname,
        window.location.search,
        window.location.hash
      )
    ) {
      return null;
    }
    const params = new URLSearchParams(window.location.search);
    if (
      params.get('view') === 'exam-center' ||
      params.get('view') === 'learning-center' ||
      params.get('view') === 'deutschland-center' ||
      params.get('view') === 'pronunciation-trainer' ||
      params.get('view') === 'ausbildung-marokko' ||
      params.get('view') === 'lehrbuch' ||
      params.get('view') === 'lehrbuch-a1-c2' ||
      params.get('view') === 'leseprobe' ||
      params.get('view') === 'lehrbuch-leseprobe' ||
      params.get('view') === 'leseprobe-a1' ||
      params.get('view') === 'einstufungstest' ||
      params.get('view') === 'placement-test' ||
      params.get('view') === 'newsroom' ||
      params.get('view') === 'aktuelles' ||
      params.get('view') === 'nachrichten'
    ) {
      return null;
    }
    if (params.get('autostart') === '1') {
      return 'B2';
    }
    const levelParam = params.get('level');
    if (isExamLevel(levelParam)) {
      return levelParam;
    }
  }
  return null;
}

function getInitialView(): ViewState {
  if (typeof window !== 'undefined') {
    const publicTarget = parsePublicRouteFromLocation(
      window.location.pathname,
      window.location.search,
      window.location.hash
    );
    if (publicTarget) {
      if (publicTarget.kind === 'leseprobe-a1') {
        return { view: 'leseprobe-a1' };
      }
      if (publicTarget.kind === 'lehrbuch' || publicTarget.kind === 'leseprobe') {
        return { view: 'lehrbuch-leseprobe' };
      }
      if (publicTarget.kind === 'newsroom') {
        return { view: 'newsroom' };
      }
      if (publicTarget.kind !== 'home') {
        return { view: 'welcome' };
      }
    }
    if (isLeseprobeA1RouteTarget(window.location.search, window.location.pathname)) {
      return { view: 'leseprobe-a1' };
    }
    if (isLeseprobeUrlTarget(window.location.search, window.location.pathname)) {
      return { view: 'lehrbuch-leseprobe' };
    }
    const params = new URLSearchParams(window.location.search);
    // Direkter URL-Zugriff auf gesperrte Sets, Dozenten-Studio, Admin oder
    // geschützte Vollzugangsbereiche ist für Gäste strikt blockiert.
    const urlGuard = isDirectUrlAllowedForUser(params, null);
    if (!urlGuard.allowed) {
      return { view: 'welcome' };
    }
    if (params.get('view') === 'pronunciation-trainer') {
      return {
        view: 'pronunciation-trainer',
        initialCategory: 'a1-grundlagen',
      };
    }
  }
  const requested = getInitialRequestedLevel();
  if (requested) {
    return { view: 'provider-select', level: requested };
  }
  return { view: 'welcome' };
}

export default function App() {
  const [route, setRoute] = useState<ViewState>(getInitialView);
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('alle');
  const [searchQuery, setSearchQuery] = useState('');
  const [onlyExtra, setOnlyExtra] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(null);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authModalMode, setAuthModalMode] = useState<AuthModalMode>('login');
  const [authAccessPrompt, setAuthAccessPrompt] = useState<string | null>(null);
  const [authInitialError, setAuthInitialError] = useState<string | null>(null);
  const [authInitialErrorCode, setAuthInitialErrorCode] = useState<string | null>(null);
  const [authInitialUnauthorizedDomain, setAuthInitialUnauthorizedDomain] = useState<string | null>(null);
  const [authInitialAdminView, setAuthInitialAdminView] = useState<boolean>(false);
  const [authStatusNotice, setAuthStatusNotice] = useState<AuthStatusNotice | null>(null);
  const [profileModalOpen, setProfileModalOpen] = useState(false);
  const [accountToast, setAccountToast] = useState<string | null>(null);
  const [approvalToastVisible, setApprovalToastVisible] = useState(false);
  const [privacyNoticeOpen, setPrivacyNoticeOpen] = useState(false);
  const [legalModalOpen, setLegalModalOpen] = useState(false);
  const [legalModalTab, setLegalModalTab] = useState<LegalDocumentTab>('datenschutz');
  const [firstLoginWelcomeOpen, setFirstLoginWelcomeOpen] = useState(false);
  const [localWelcomePreviewStatus, setLocalWelcomePreviewStatus] = useState<
    'active' | 'pending' | null
  >(() => {
    if (typeof window === 'undefined') return null;
    const isLocalHost =
      window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';
    if (!isLocalHost) return null;
    const param = new URLSearchParams(window.location.search).get('previewWelcomeModal');
    return param === 'active' || param === 'pending' ? param : null;
  });
  const [welcomePopupConfig, setWelcomePopupConfig] = useState<WelcomePopupConfig>(() =>
    loadCachedWelcomePopupConfig()
  );
  const hydratedUidRef = useRef<string | null>(null);
  const authActionInFlightRef = useRef(false);
  const approvalToastHandledUidRef = useRef<string | null>(null);
  const welcomePopupHandledUidRef = useRef<string | null>(null);
  const activeMonitoringContextRef = useRef<{
    page: string;
    area: MonitoringArea;
    activity: string;
    level?: string;
    provider?: 'goethe' | 'telc' | 'oesd';
  }>({
    page: 'Startseite',
    area: 'Startseite',
    activity: 'Besucht gerade die Startseite',
  });

  // Bilingual DE / AR UI Language + Preferred Exam Provider
  const [uiLang, setUiLang] = useState<UiLanguage>(() => {
    try {
      const saved = localStorage.getItem(UI_LANG_STORAGE_KEY);
      return saved === 'ar' ? 'ar' : 'de';
    } catch {
      return 'de';
    }
  });

  const [preferredProvider, setPreferredProvider] = useState<ExamProvider>(() => {
    try {
      const saved = localStorage.getItem(PROVIDER_STORAGE_KEY);
      return saved === 'goethe' || saved === 'oesd' || saved === 'telc' ? saved : 'telc';
    } catch {
      return 'telc';
    }
  });

  const [selectedHubLevel, setSelectedHubLevel] = useState<EntryHubLevel | null>(null);
  const [vipPortalOpen, setVipPortalOpen] = useState(false);
  const [approvalModalArea, setApprovalModalArea] = useState<string | null>(null);
  const [isIntroOpen, setIsIntroOpen] = useState<boolean>(() => {
    if (
      typeof window !== 'undefined' &&
      (isNonHomePublicDeepLink(
        window.location.pathname,
        window.location.search,
        window.location.hash
      ) ||
        isLeseprobeA1RouteTarget(window.location.search, window.location.pathname) ||
        isLeseprobeUrlTarget(window.location.search, window.location.pathname))
    ) {
      return false;
    }
    return shouldShowIntroVideoOnLoad();
  });

  const [publicLocation, setPublicLocation] = useState<{
    pathname: string;
    search: string;
    hash: string;
  }>(() => ({
    pathname: typeof window !== 'undefined' ? window.location.pathname : '/',
    search: typeof window !== 'undefined' ? window.location.search : '',
    hash: typeof window !== 'undefined' ? window.location.hash : '',
  }));
  const directLinkRedirectActiveRef = useRef(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const syncPublicRouteFromHistory = () => {
      const nextPathname = window.location.pathname;
      const nextSearch = window.location.search;
      const nextHash = window.location.hash;
      setPublicLocation((prev) =>
        prev.pathname === nextPathname &&
        prev.search === nextSearch &&
        prev.hash === nextHash
          ? prev
          : { pathname: nextPathname, search: nextSearch, hash: nextHash }
      );
      const target = parsePublicRouteFromLocation(
        nextPathname,
        nextSearch,
        nextHash
      );
      if (!target) return;
      if (target.kind !== 'home') {
        setIsIntroOpen(false);
      }
      if (target.kind === 'leseprobe-a1') {
        setRoute((prev) => (prev.view === 'leseprobe-a1' ? prev : { view: 'leseprobe-a1' }));
        return;
      }
      if (target.kind === 'lehrbuch' || target.kind === 'leseprobe') {
        setRoute((prev) =>
          prev.view === 'lehrbuch-leseprobe' ? prev : { view: 'lehrbuch-leseprobe' }
        );
        return;
      }
      if (target.kind === 'newsroom') {
        setRoute((prev) => (prev.view === 'newsroom' ? prev : { view: 'newsroom' }));
        return;
      }
      setRoute((prev) => (prev.view === 'welcome' ? prev : { view: 'welcome' }));
    };
    window.addEventListener('popstate', syncPublicRouteFromHistory);
    window.addEventListener('hashchange', syncPublicRouteFromHistory);
    window.addEventListener(PUBLIC_ROUTE_CHANGE_EVENT, syncPublicRouteFromHistory);
    return () => {
      window.removeEventListener('popstate', syncPublicRouteFromHistory);
      window.removeEventListener('hashchange', syncPublicRouteFromHistory);
      window.removeEventListener(PUBLIC_ROUTE_CHANGE_EVENT, syncPublicRouteFromHistory);
    };
  }, []);

  const showGuestDirectLinkGate = shouldGateDirectLinkForGuest({
    isLoggedIn: Boolean(currentUser),
    pathname: publicLocation.pathname,
    search: publicLocation.search,
    hash: publicLocation.hash,
  });

  // Remember the originally requested direct-link URL for guests so post-login/register
  // redirects bring them back to the exact area (even across OAuth full-page redirects).
  useEffect(() => {
    if (!showGuestDirectLinkGate) return;
    const canonicalTarget = resolveCanonicalDirectLinkRedirect(
      publicLocation.pathname,
      publicLocation.search,
      publicLocation.hash
    );
    if (canonicalTarget) {
      savePendingDirectLinkRedirect(canonicalTarget);
    }
    setIsIntroOpen(false);
  }, [
    showGuestDirectLinkGate,
    publicLocation.pathname,
    publicLocation.search,
    publicLocation.hash,
  ]);

  const [grammarVocabSettings, setGrammarVocabSettings] = useState<GrammarVocabAccessSettings>(
    DEFAULT_GRAMMAR_VOCAB_ACCESS_SETTINGS
  );
  const [storedGrammarUnlock, setStoredGrammarUnlock] = useState<StoredGrammarVocabUnlock | null>(
    () => loadStoredGrammarVocabUnlock()
  );
  const [careerStudioSettings, setCareerStudioSettings] = useState<CareerStudioAccessSettings>(
    DEFAULT_CAREER_STUDIO_ACCESS_SETTINGS
  );
  const [storedCareerStudioUnlock, setStoredCareerStudioUnlock] =
    useState<StoredCareerStudioUnlock | null>(() => loadStoredCareerStudioUnlock());
  const [serverDrafts, setServerDrafts] = useState<Record<string, WritingDraftEntry>>({});
  const [vocabMastery, setVocabMastery] = useState<Record<string, VocabMasteryRecord>>(() => {
    try {
      const raw = localStorage.getItem(VOCAB_MASTERY_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as Record<string, VocabMasteryRecord>) : {};
    } catch {
      return {};
    }
  });
  const [writingEvaluations, setWritingEvaluations] = useState<WritingAiEvaluation[]>([]);
  const [speakingEvaluations, setSpeakingEvaluations] = useState<SpeakingAiFeedback[]>([]);
  const [simulationHistory, setSimulationHistory] = useState<ExamSimulationRecord[]>([]);
  const [assignments, setAssignments] = useState<StudentAssignment[]>([]);
  const [customLessons, setCustomLessons] = useState<CustomLessonRecord[]>([]);
  const [lockedLevelNotice, setLockedLevelNotice] = useState<string | null>(() => {
    const lockedCenter = getInitialRequestedLockedCenter();
    if (lockedCenter === 'exam-center') {
      return 'Das Prüfungszentrum A1–C2 (Goethe · telc · ÖSD) ist gesperrt und wird erst nach Registrierung und Bestätigung durch Prof. Khalid freigegeben.';
    }
    if (lockedCenter === 'learning-center') {
      return 'Das Deutsch-Lernzentrum A1–C2 ist gesperrt und wird erst nach Registrierung und Bestätigung durch Prof. Khalid freigegeben.';
    }
    const requested = getInitialRequestedLevel();
    return requested && !isLevelReleased(requested)
      ? `Sprachniveau ${requested} ist gesperrt und wird erst nach Registrierung und Bestätigung durch Prof. Khalid freigegeben.`
      : null;
  });
  const [visitorSummary, setVisitorSummary] = useState<PublicVisitorSummary>({
    totalVisits: 0,
    uniqueVisitors: 0,
    todayVisits: 0,
  });
  const initialVisitRecordedRef = useRef(false);

  const [progressMap, setProgressMap] = useState<Record<string, ExerciseProgress>>(() => {
    try {
      const raw = localStorage.getItem(PROGRESS_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as Record<string, ExerciseProgress>) : {};
    } catch {
      return {};
    }
  });

  const [notifications, setNotifications] = useState<SiteNotification[]>(() => {
    try {
      const raw = localStorage.getItem(NOTIF_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as SiteNotification[]) : INITIAL_NOTIFICATIONS;
    } catch {
      return INITIAL_NOTIFICATIONS;
    }
  });

  const [seenByBucket, setSeenByBucket] = useState<Record<string, string[]>>(() => {
    try {
      const raw = localStorage.getItem(SEEN_VARIANTS_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as Record<string, string[]>) : {};
    } catch {
      return {};
    }
  });
  const [exerciseSessionNonce, setExerciseSessionNonce] = useState(0);
  const [variantNotice, setVariantNotice] = useState<string | null>(null);
  const [learningCenterProgress, setLearningCenterProgress] =
    useState<LearningCenterProgress>(() => loadLearningCenterProgress());
  const lcCloudHydratedUidRef = useRef<string | null>(null);

  useEffect(() => {
    saveLearningCenterProgress(learningCenterProgress);
  }, [learningCenterProgress]);

  // Hydrate learning center workspace from Firestore at most once per session when quota permits
  useEffect(() => {
    const uid = currentUser?.id;
    if (!uid) {
      lcCloudHydratedUidRef.current = null;
      return;
    }
    if (lcCloudHydratedUidRef.current === uid) return;
    if (isFirestoreQuotaCircuitOpen()) {
      lcCloudHydratedUidRef.current = uid;
      return;
    }
    let active = true;
    void loadLearningCenterWorkspaceFromCloud(uid)
      .then((cloud) => {
        if (!active) return;
        lcCloudHydratedUidRef.current = uid;
        if (!cloud) return;
        setLearningCenterProgress((prev) => ({
          ...prev,
          completedTopicIds: Array.from(
            new Set([...prev.completedTopicIds, ...(cloud.completedTopicIds ?? [])])
          ),
          learnedWordIds: Array.from(
            new Set([...prev.learnedWordIds, ...(cloud.learnedWordIds ?? [])])
          ),
          reviewWordIds: Array.from(
            new Set([...prev.reviewWordIds, ...(cloud.reviewWordIds ?? [])])
          ),
          favoriteIds: Array.from(
            new Set([...prev.favoriteIds, ...(cloud.favoriteIds ?? [])])
          ),
          notesByTopicId: {
            ...(cloud.notesByTopicId ?? {}),
            ...prev.notesByTopicId,
          },
          customVocabLists:
            prev.customVocabLists && prev.customVocabLists.length > 0
              ? prev.customVocabLists
              : (cloud.customVocabLists ?? []),
          fontScale: prev.fontScale || cloud.fontScale || 'normal',
        }));
      })
      .catch(() => {
        if (active) lcCloudHydratedUidRef.current = uid;
      });
    return () => {
      active = false;
    };
  }, [currentUser?.id]);

  // Debounced sync of learning center workspace back to Firestore (skipped in local/quota-protected mode)
  useEffect(() => {
    const uid = currentUser?.id;
    if (!uid || lcCloudHydratedUidRef.current !== uid || isFirestoreQuotaCircuitOpen()) return;
    const timer = window.setTimeout(() => {
      if (isFirestoreQuotaCircuitOpen()) return;
      void saveLearningCenterWorkspaceToCloud(uid, learningCenterProgress);
    }, 1200);
    return () => window.clearTimeout(timer);
  }, [currentUser?.id, learningCenterProgress]);

  // Sync HTML dir/lang for RTL Arabic support
  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.dir = uiLang === 'ar' ? 'rtl' : 'ltr';
      document.documentElement.lang = uiLang === 'ar' ? 'ar' : 'de';
    }
    try {
      localStorage.setItem(UI_LANG_STORAGE_KEY, uiLang);
    } catch {
      // ignore
    }
  }, [uiLang]);

  useEffect(() => {
    try {
      localStorage.setItem(PROVIDER_STORAGE_KEY, preferredProvider);
    } catch {
      // ignore
    }
  }, [preferredProvider]);

  useEffect(() => {
    try {
      localStorage.setItem(VOCAB_MASTERY_STORAGE_KEY, JSON.stringify(vocabMastery));
    } catch {
      // ignore
    }
  }, [vocabMastery]);

  const progressMapRef = useRef(progressMap);

  useEffect(() => {
    progressMapRef.current = progressMap;
    try {
      localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(progressMap));
    } catch {
      // ignore storage quota failures
    }
  }, [progressMap]);

  useEffect(() => {
    try {
      localStorage.setItem(NOTIF_STORAGE_KEY, JSON.stringify(notifications));
    } catch {
      // ignore storage quota failures
    }
  }, [notifications]);

  useEffect(() => {
    try {
      localStorage.setItem(
        SEEN_VARIANTS_STORAGE_KEY,
        JSON.stringify(seenByBucket)
      );
    } catch {
      // ignore storage quota failures
    }
  }, [seenByBucket]);

  // Load published custom lessons created by Prof. Khalid once on mount (never on every route transition)
  useEffect(() => {
    void fetchPublishedLessons()
      .then((res) => setCustomLessons(res.lessons))
      .catch(() => {});
  }, []);

  const unreadCount = notifications.filter((n) => !n.read).length;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [route]);

  // Real-time GDPR-safe visitor & activity tracking across route transitions
  useEffect(() => {
    const providerLabel = (p: ExamProvider) =>
      p === 'goethe' ? 'Goethe' : p === 'oesd' ? 'ÖSD' : 'telc';

    let page = 'Startseite';
    let area: MonitoringArea = 'Startseite';
    let activity = 'Besucht gerade die Startseite';
    let level: string | undefined;
    let provider: 'goethe' | 'telc' | 'oesd' | undefined;
    let courseTopic: string | undefined;
    let deutschlandSection: string | undefined;

    if (route.view === 'admin') {
      page = 'Dozentenbereich (Admin)';
      area = 'Konto & Anmeldung';
      activity = 'Öffnet den Dozentenbereich';
    } else if (route.view === 'learning-center') {
      level = route.initialLevel || learningCenterProgress.lastLevel || 'A1';
      page = `Deutsch-Lernzentrum · ${level}`;
      area = 'Deutsch-Lernzentrum';
      activity = `Lernt gerade Deutsch ${level}`;
      courseTopic = `Deutsch-Lernzentrum ${level}`;
    } else if (route.view === 'exam-center') {
      level = route.initialLevel || 'B1';
      provider = route.initialProvider;
      page = provider
        ? `Prüfungszentrum · ${providerLabel(provider)} ${level}`
        : `Prüfungszentrum · ${level}`;
      area = 'Prüfungszentrum';
      activity = provider
        ? `Öffnet ${providerLabel(provider)}-Prüfungsvorbereitung (${level})`
        : `Bearbeitet gerade eine ${level}-Prüfung`;
    } else if (route.view === 'deutschland-center') {
      page = 'Deutschland-Zentrum';
      area = 'Deutschland-Zentrum';
      activity = 'Liest gerade einen Deutschland-Artikel';
      deutschlandSection = route.initialSection || 'Deutschland-Nachrichten';
    } else if (route.view === 'pronunciation-trainer') {
      page = 'Aussprache & Sprechtrainer';
      area = 'Deutsch-Lernzentrum';
      activity = 'Trainiert Aussprache & Sprechen (Mikrofon)';
      courseTopic = 'Aussprache & Sprechtrainer A1–B2';
    } else if (route.view === 'provider-select') {
      level = route.level;
      page = `Prüfungswahl · ${route.level}`;
      area = 'Prüfungszentrum';
      activity = `Wählt Prüfungsanbieter für ${route.level}`;
    } else if (route.view === 'provider-workspace') {
      level = route.level;
      provider = route.provider;
      page = `${providerLabel(route.provider)} Prüfungsvorbereitung ${route.level}`;
      area = 'Prüfungszentrum';
      activity = `Öffnet ${providerLabel(route.provider)}-Prüfungsvorbereitung`;
    } else if (route.view === 'prep') {
      level = route.level;
      provider = preferredProvider;
      page = `Online-Kurse · ${route.level} (${route.tab})`;
      area = 'Online-Kurse';
      activity = `Öffnet Online-Kurse (${route.level})`;
      courseTopic = `Prüfungskurs ${route.level}`;
    } else if (route.view === 'catalog') {
      level = route.level;
      provider = 'telc';
      page = `telc Prüfungsvorbereitung ${route.level}`;
      area = 'Prüfungszentrum';
      activity = `Öffnet telc-Prüfungsvorbereitung`;
    } else if (route.view === 'exercise') {
      level = route.level;
      page = `Übung ${route.level}`;
      area = 'Prüfungszentrum';
      activity = `Bearbeitet gerade eine ${route.level}-Prüfung`;
    }

    activeMonitoringContextRef.current = { page, area, activity, level, provider };
    initialVisitRecordedRef.current = true;

    if (isFirestoreQuotaCircuitOpen()) {
      return;
    }

    void trackLiveMonitoringEvent({
      kind: 'pageview',
      page,
      area,
      activity,
      level,
      provider,
      courseTopic,
      deutschlandSection,
    }).then((summary) => {
      if (summary) {
        setVisitorSummary(summary);
      } else if (!isFirestoreQuotaCircuitOpen()) {
        void fetchPublicVisitorSummary()
          .then((fallbackSummary) => setVisitorSummary(fallbackSummary))
          .catch(() => {});
      }
    });
  }, [route, currentUser?.id]);

  // Keep live monitoring visitor label synced with signed-in student name
  useEffect(() => {
    setLiveMonitoringUserLabel(currentUser?.fullName ?? null);
  }, [currentUser?.fullName]);

  // Listen for fine-grained sub-navigation activity events, 30s live heartbeats & privacy modal
  useEffect(() => {
    const handleCustomActivity = (ev: Event) => {
      const detail = (ev as CustomEvent<ActivityBroadcastDetail>).detail;
      if (!detail || !detail.page) return;
      activeMonitoringContextRef.current = {
        page: detail.page,
        area: detail.area ?? activeMonitoringContextRef.current.area,
        activity: detail.activity,
        level: detail.level,
        provider: detail.provider,
      };
      if (isFirestoreQuotaCircuitOpen()) {
        return;
      }
      void trackLiveMonitoringEvent({
        kind: detail.kind ?? 'activity',
        page: detail.page,
        area: detail.area,
        activity: detail.activity,
        level: detail.level,
        provider: detail.provider,
        courseTopic: detail.courseTopic,
        deutschlandSection: detail.deutschlandSection,
      }).then((summary) => {
        if (summary) setVisitorSummary(summary);
      });
    };

    const handleOpenPrivacy = () => setPrivacyNoticeOpen(true);
    const handleOpenLegalModal = (event: Event) => {
      const detail = (event as CustomEvent<{ tab?: LegalDocumentTab }>).detail;
      setLegalModalTab(detail?.tab === 'impressum' ? 'impressum' : 'datenschutz');
      setLegalModalOpen(true);
    };

    window.addEventListener('gogermany:activity', handleCustomActivity);
    window.addEventListener('gogermany:open-privacy-notice', handleOpenPrivacy);
    window.addEventListener('gogermany:open-legal-modal', handleOpenLegalModal);

    // Automatic 30-second live heartbeat while tab is visible so active session duration & online presence stay real-time
    const heartbeatTimer = window.setInterval(() => {
      if (document.visibilityState === 'visible' && !isFirestoreQuotaCircuitOpen()) {
        void sendLiveHeartbeat(activeMonitoringContextRef.current);
      }
    }, 30_000);

    const handlePageHide = () => {
      if (!isFirestoreQuotaCircuitOpen()) {
        sendLiveLeaveBeacon(activeMonitoringContextRef.current.page);
      }
    };
    window.addEventListener('pagehide', handlePageHide);

    const unsubPublicStats = subscribePublicVisitorSummary((summary) => {
      setVisitorSummary(summary);
    });

    return () => {
      window.clearInterval(heartbeatTimer);
      window.removeEventListener('gogermany:activity', handleCustomActivity);
      window.removeEventListener('gogermany:open-privacy-notice', handleOpenPrivacy);
      window.removeEventListener('gogermany:open-legal-modal', handleOpenLegalModal);
      window.removeEventListener('pagehide', handlePageHide);
      unsubPublicStats();
    };
  }, []);

  const applyAuthenticatedSession = (
    session: HydratedFirebaseSession,
    options?: { openAdmin?: boolean }
  ) => {
    hydratedUidRef.current = session.user.id;
    setCurrentUser(session.user);
    setProgressMap(session.progressMap);
    setServerDrafts(session.writingDrafts);
    setVocabMastery(session.vocabMastery);
    setWritingEvaluations(session.writingEvaluations);
    setSpeakingEvaluations(session.speakingEvaluations);
    setSimulationHistory(session.simulationHistory);
    setAssignments(session.assignments);
    if (session.user.role === 'student') {
      saveQuickStudentSession({
        uid: session.user.id,
        displayName: session.user.loginIdentifier || session.user.fullName,
      });
    }
    if (session.user.preferredProvider) {
      setPreferredProvider(session.user.preferredProvider);
    }
    if (session.user.uiLanguage) {
      setUiLang(session.user.uiLanguage);
    }
    setLiveMonitoringUserLabel(session.user.fullName);

    const isSessionAdmin =
      session.user.role === 'admin' ||
      session.user.firebaseRole === 'dozent' ||
      isDozentEmail(session.user.email);
    if (options?.openAdmin && isSessionAdmin) {
      clearPendingDirectLinkRedirect();
      setIsIntroOpen(false);
      setAuthModalOpen(false);
      setRoute({ view: 'admin' });
    } else {
      const pendingRedirectPath = consumePendingDirectLinkRedirect();
      if (pendingRedirectPath) {
        directLinkRedirectActiveRef.current = true;
        setIsIntroOpen(false);
        setAuthModalOpen(false);
        syncBrowserPublicPath(pendingRedirectPath, 'replace');
        if (pendingRedirectPath === PUBLIC_ROUTE_PATHS.leseprobeA1) {
          setRoute({ view: 'leseprobe-a1' });
        } else if (
          pendingRedirectPath === PUBLIC_ROUTE_PATHS.lehrbuch ||
          pendingRedirectPath === PUBLIC_ROUTE_PATHS.leseprobe
        ) {
          setRoute({ view: 'lehrbuch-leseprobe' });
        } else if (pendingRedirectPath === PUBLIC_ROUTE_PATHS.newsroom) {
          setRoute({ view: 'newsroom' });
        } else if (pendingRedirectPath === PUBLIC_ROUTE_PATHS.selfStudyOralExaminer) {
          setRoute({ view: 'oral-examiner' });
        } else {
          setRoute({ view: 'welcome' });
        }
        if (typeof window !== 'undefined') {
          window.setTimeout(() => {
            window.dispatchEvent(new PopStateEvent('popstate'));
          }, 0);
        }
      }
    }

    if (!isFirestoreQuotaCircuitOpen()) {
      void trackLiveMonitoringEvent({
        kind: session.isNewAccount ? 'register' : 'login',
        page: session.isNewAccount ? 'Registrierung' : 'Anmeldung',
        area: 'Konto & Anmeldung',
        activity: session.isNewAccount
          ? `Neu registriert: ${session.user.fullName}`
          : `Angemeldet: ${session.user.fullName}`,
      }).then((summary) => {
        if (summary) setVisitorSummary(summary);
      });
    }
    if (session.isNewAccount) {
      const isPendingStudent =
        session.user.role !== 'admin' && session.user.status === 'pending';
      setAccountToast(
        session.user.uiLanguage === 'ar'
          ? isPendingStudent
            ? `مرحباً بك في GoGermany يا ${session.user.fullName}! تم تسجيل دخولك بنجاح. المجالات المحمية (القواعد والمفردات وأستوديو التقديم) تُفتح بعد تفعيل الأستاذ خالد.`
            : `مرحباً بك في GoGermany يا ${session.user.fullName}! تم إنشاء حسابك بنجاح.`
          : isPendingStudent
            ? `Willkommen bei GoGermany, ${session.user.fullName}! Du bist eingeloggt. Geschützte Bereiche (Grammatik & Wortschatz, Bewerbungs-Studio) werden nach Freischaltung durch Prof. Khalid geöffnet.`
            : `Willkommen bei GoGermany, ${session.user.fullName}! Dein Benutzerkonto wurde erfolgreich erstellt.`
      );
    }
  };

  // Persist Firebase Auth sessions across reloads (gogermany.club & Cloud Run) & complete redirect logins
  useEffect(() => {
    let active = true;

    const readPendingRegPrefs = (): RegistrationPreferences | null => {
      try {
        const raw = sessionStorage.getItem(PENDING_REG_PREFS_STORAGE_KEY);
        if (!raw) return null;
        sessionStorage.removeItem(PENDING_REG_PREFS_STORAGE_KEY);
        return JSON.parse(raw) as RegistrationPreferences;
      } catch {
        return null;
      }
    };

    const readPendingAuthMode = (): AuthModalMode | null => {
      try {
        const raw = sessionStorage.getItem(PENDING_AUTH_MODE_STORAGE_KEY);
        if (!raw) return null;
        sessionStorage.removeItem(PENDING_AUTH_MODE_STORAGE_KEY);
        return raw === 'register' || raw === 'login' ? raw : null;
      } catch {
        return null;
      }
    };

    const consumePendingAdminLoginFlag = (): boolean => {
      try {
        const raw = sessionStorage.getItem(PENDING_ADMIN_LOGIN_STORAGE_KEY);
        if (!raw) return false;
        sessionStorage.removeItem(PENDING_ADMIN_LOGIN_STORAGE_KEY);
        return raw === '1';
      } catch {
        return false;
      }
    };

    void authPersistenceReady
      .then(() => getRedirectResult(auth))
      .then(async (result) => {
        if (!active || !result?.user) return;
        const wasPendingAdminLogin = consumePendingAdminLoginFlag();
        authActionInFlightRef.current = true;
        try {
          const pendingPrefs = readPendingRegPrefs();
          const savedMode = readPendingAuthMode() ?? (pendingPrefs ? 'register' : 'login');
          let approvedSession: HydratedFirebaseSession | null = null;
          let blockedOutcome: AuthStatusNotice | null = null;

          try {
            const authResult = await authenticateFirestoreUserWithApproval(result.user, {
              mode: savedMode,
              localProgressMap: progressMapRef.current,
              registrationPrefs: pendingPrefs,
            });
            if (authResult.outcome === 'approved') {
              approvedSession = authResult.session;
            } else {
              blockedOutcome = {
                reason: authResult.outcome,
                email: authResult.email,
              };
            }
          } catch (firestoreErr) {
            if (isFirestoreQuotaError(firestoreErr) || isDozentEmail(result.user.email)) {
              approvedSession = buildLocalFallbackSession(result.user, {
                localProgressMap: progressMapRef.current,
              });
            } else {
              throw firestoreErr;
            }
          }

          if (!active) return;
          if (approvedSession) {
            const shouldOpenAdmin =
              wasPendingAdminLogin || isDozentEmail(approvedSession.user.email);
            applyAuthenticatedSession(approvedSession, { openAdmin: shouldOpenAdmin });
          } else if (blockedOutcome) {
            await signOut(auth).catch(() => {});
            setCurrentUser(null);
            setAuthStatusNotice(blockedOutcome);
            setAuthInitialAdminView(wasPendingAdminLogin);
            setAuthModalMode(savedMode);
            setIsIntroOpen(false);
            setAuthModalOpen(true);
          }
        } finally {
          authActionInFlightRef.current = false;
        }
      })
      .catch((err) => {
        if (!active) return;
        const wasPendingAdminLogin = consumePendingAdminLoginFlag();
        // Never surface Firestore quota errors as a modal alert; local fallback handles access silently
        if (isFirestoreQuotaError(err)) return;
        const mapped = mapFirebaseAuthError(err);
        setAuthInitialError(mapped.message);
        setAuthInitialErrorCode(mapped.code);
        setAuthInitialUnauthorizedDomain(mapped.unauthorizedDomain ?? null);
        setAuthInitialAdminView(wasPendingAdminLogin);
        setIsIntroOpen(false);
        setAuthModalOpen(true);
      });

    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      if (!active) return;
      if (!firebaseUser) {
        hydratedUidRef.current = null;
        setCurrentUser(null);
        return;
      }
      // Do not race with an active popup/password/redirect sign-in flow
      if (authActionInFlightRef.current) {
        return;
      }
      if (hydratedUidRef.current === firebaseUser.uid) {
        return;
      }
      void authenticateFirestoreUserWithApproval(firebaseUser, {
        mode: 'session-restore',
        localProgressMap: progressMapRef.current,
      })
        .then(async (authResult) => {
          if (!active) return;
          if (authResult.outcome === 'approved') {
            const shouldOpenAdmin =
              isDozentEmail(authResult.session.user.email) && consumePendingAdminLoginFlag();
            applyAuthenticatedSession(authResult.session, { openAdmin: shouldOpenAdmin });
          } else if (
            authResult.outcome === 'paused' ||
            authResult.outcome === 'rejected' ||
            authResult.outcome === 'deleted'
          ) {
            // Only explicitly suspended, rejected, or deleted accounts are signed out
            clearQuickStudentSession();
            clearCachedUserSession();
            hydratedUidRef.current = null;
            setCurrentUser(null);
            await signOut(auth).catch(() => {});
          }
        })
        .catch(() => {
          if (!active) return;
          // Graceful local fallback (never show technical JSON error boxes or sign out the user)
          const fallbackSession = buildLocalFallbackSession(firebaseUser, {
            localProgressMap: progressMapRef.current,
          });
          const shouldOpenAdmin =
            isDozentEmail(fallbackSession.user.email) && consumePendingAdminLoginFlag();
          applyAuthenticatedSession(fallbackSession, { openAdmin: shouldOpenAdmin });
        });
    });

    return () => {
      active = false;
      unsubscribe();
    };
  }, []);

  // One-time subtle approval toast top-right on the very first login after approval (auto-hides after 4s)
  useEffect(() => {
    if (!currentUser) {
      approvalToastHandledUidRef.current = null;
      setApprovalToastVisible(false);
      return;
    }
    if (!shouldShowApprovalNotification(currentUser)) return;
    if (approvalToastHandledUidRef.current === currentUser.id) return;

    approvalToastHandledUidRef.current = currentUser.id;
    setApprovalToastVisible(true);

    void acknowledgeFirestoreApprovalNotification(currentUser.id).catch(() => {});
    setCurrentUser((prev) =>
      prev && prev.id === currentUser.id
        ? { ...prev, approvalNotificationUnread: false }
        : prev
    );
  }, [currentUser]);

  useEffect(() => {
    if (!approvalToastVisible) return;
    const timer = window.setTimeout(() => {
      setApprovalToastVisible(false);
    }, 4000);
    return () => window.clearTimeout(timer);
  }, [approvalToastVisible]);

  // Keep welcome popup settings in sync with Dozenten-Studio edits
  useEffect(() => {
    const handleConfigUpdate = (event: Event) => {
      const customEvent = event as CustomEvent<{ config?: WelcomePopupConfig }>;
      if (customEvent.detail?.config) {
        setWelcomePopupConfig(customEvent.detail.config);
      } else {
        setWelcomePopupConfig(loadCachedWelcomePopupConfig());
      }
    };
    window.addEventListener(WELCOME_POPUP_EVENT, handleConfigUpdate);
    return () => window.removeEventListener(WELCOME_POPUP_EVENT, handleConfigUpdate);
  }, []);

  // Automatic personalized bilingual welcome popup strictly on a student's first login (welcomeSeen flag)
  useEffect(() => {
    if (!currentUser) {
      welcomePopupHandledUidRef.current = null;
      directLinkRedirectActiveRef.current = false;
      setFirstLoginWelcomeOpen(false);
      return;
    }
    if (directLinkRedirectActiveRef.current) {
      welcomePopupHandledUidRef.current = currentUser.id;
      directLinkRedirectActiveRef.current = false;
      return;
    }
    const localSeen = hasSeenWelcomeLocally(currentUser.id);
    if (!shouldShowFirstLoginWelcomeModal(currentUser, localSeen)) return;
    if (welcomePopupHandledUidRef.current === currentUser.id) return;

    welcomePopupHandledUidRef.current = currentUser.id;
    let active = true;
    void fetchWelcomePopupConfig().then((cfg) => {
      if (active) setWelcomePopupConfig(cfg);
    });
    setFirstLoginWelcomeOpen(true);
    return () => {
      active = false;
    };
  }, [currentUser]);

  const dismissFirstLoginWelcome = () => {
    setFirstLoginWelcomeOpen(false);
    if (currentUser?.id) {
      void markWelcomeSeenForUser(currentUser.id);
      setCurrentUser((prev) =>
        prev && prev.id === currentUser.id ? { ...prev, welcomeSeen: true } : prev
      );
    }
  };

  const openAuthModal = (mode: AuthModalMode, accessPrompt?: string | null) => {
    setAuthInitialError(null);
    setAuthInitialErrorCode(null);
    setAuthInitialUnauthorizedDomain(null);
    setAuthInitialAdminView(false);
    setAuthStatusNotice(null);
    setAuthAccessPrompt(accessPrompt ?? null);
    setAuthModalMode(mode);
    setAuthModalOpen(true);
    void trackLiveMonitoringEvent({
      kind: mode === 'register' ? 'register' : 'login',
      page: mode === 'register' ? 'Registrierung' : 'Anmeldung',
      area: 'Konto & Anmeldung',
      activity: mode === 'register' ? 'Registriert sich gerade' : 'Meldet sich an',
    });
  };

  const openAdminAuthModal = () => {
    setAuthInitialError(null);
    setAuthInitialErrorCode(null);
    setAuthInitialUnauthorizedDomain(null);
    setAuthInitialAdminView(true);
    setAuthStatusNotice(null);
    setAuthAccessPrompt(null);
    setAuthModalMode('login');
    setAuthModalOpen(true);
  };

  const handleLogout = () => {
    clearPendingDirectLinkRedirect();
    clearQuickStudentSession();
    clearCachedUserSession();
    hydratedUidRef.current = null;
    setCurrentUser(null);
    setProfileModalOpen(false);
    if (
      route.view === 'admin' ||
      route.view === 'learning-center' ||
      route.view === 'exam-center' ||
      route.view === 'deutschland-center' ||
      route.view === 'pronunciation-trainer' ||
      route.view === 'prep' ||
      route.view === 'catalog' ||
      route.view === 'exercise' ||
      route.view === 'provider-workspace'
    ) {
      setRoute({ view: 'welcome' });
    }
    void signOut(auth).catch(() => {});
  };

  const openLegalDocument = (tab: LegalDocumentTab) => {
    setLegalModalTab(tab);
    setLegalModalOpen(true);
  };

  const handleDeleteOwnAccount = async (options?: {
    reauthSecret?: string;
    reauthWithGoogle?: boolean;
  }): Promise<'deleted' | 'requires_recent_login'> => {
    const fbUser = auth.currentUser;
    if (!fbUser) {
      throw new Error('Kein aktives Konto angemeldet.');
    }

    authActionInFlightRef.current = true;
    try {
      const result = await deleteOwnStudentAccountPermanently(fbUser, options);
      if (result.outcome === 'requires_recent_login') {
        return 'requires_recent_login';
      }

      clearQuickStudentSession();
      clearCachedUserSession();
      clearStoredGrammarVocabUnlock();
      clearStoredCareerStudioUnlock();
      setStoredGrammarUnlock(null);
      setStoredCareerStudioUnlock(null);
      try {
        localStorage.removeItem(PROGRESS_STORAGE_KEY);
        localStorage.removeItem(VOCAB_MASTERY_STORAGE_KEY);
      } catch {
        // ignore storage errors
      }
      hydratedUidRef.current = null;
      setCurrentUser(null);
      setProgressMap({});
      setServerDrafts({});
      setVocabMastery({});
      setWritingEvaluations([]);
      setSpeakingEvaluations([]);
      setSimulationHistory([]);
      setAssignments([]);
      setProfileModalOpen(false);
      setRoute({ view: 'welcome' });
      setAccountToast(
        uiLang === 'ar'
          ? 'تم حذف حسابك وجميع بياناتك نهائياً من قاعدة البيانات.'
          : 'Dein Konto und alle zugehörigen Daten wurden dauerhaft aus der Datenbank gelöscht.'
      );
      return 'deleted';
    } finally {
      authActionInFlightRef.current = false;
    }
  };

  const handleSaveOwnProfile = async (patch: {
    fullName: string;
    targetLevel: LanguageLevelCode;
    preferredProvider: ExamProvider;
    uiLanguage: UiLanguage;
  }) => {
    if (!currentUser) return;
    try {
      await updateFirestoreOwnProfile(currentUser.id, patch);
    } catch (err) {
      if (!isFirestoreQuotaError(err)) {
        throw err;
      }
    }
    setCurrentUser((prev) =>
      prev
        ? {
            ...prev,
            fullName: patch.fullName,
            targetLevel: patch.targetLevel,
            preferredProvider: patch.preferredProvider,
            uiLanguage: patch.uiLanguage,
            updatedAt: new Date().toISOString(),
          }
        : null
    );
    setPreferredProvider(patch.preferredProvider);
    setUiLang(patch.uiLanguage);
  };

  const isDozentUser = Boolean(
    currentUser && (currentUser.firebaseRole === 'dozent' || currentUser.role === 'admin')
  );
  const showMaintenanceScreen = shouldShowMaintenanceScreen(
    MAINTENANCE_MODE,
    currentUser
  );
  const hasApprovedAccess = hasFullApprovedPlatformAccess(currentUser);

  const directUrlGuardCheckedRef = useRef(false);

  // Block direct URL bypass attempts to locked sets or Dozenten-Studio for guests/unapproved users
  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (isDozentUser) {
      setApprovalModalArea(null);
      return;
    }
    if (directUrlGuardCheckedRef.current) return;
    const params = new URLSearchParams(window.location.search);
    const guard = isDirectUrlAllowedForUser(params, currentUser);
    if (!guard.allowed) {
      directUrlGuardCheckedRef.current = true;
      setApprovalModalArea(guard.blockedAreaLabel || 'GoGermany Vollzugang');
      if (
        route.view === 'dozenten-studio' ||
        route.view === 'admin' ||
        route.view === 'career-studio' ||
        route.view === 'ausbildung-marokko' ||
        route.view === 'deutschland-center'
      ) {
        setRoute({ view: 'welcome' });
      }
      try {
        window.history.replaceState({}, document.title, window.location.pathname);
      } catch {
        // Ignore history restrictions in sandboxed contexts
      }
    }
  }, [currentUser, isDozentUser, route.view]);

  const handleRequestProtectedAccess = (areaLabel?: string) => {
    setApprovalModalArea(areaLabel || 'GoGermany Vollzugang');
  };

  const handleOpenAdminFolder = () => {
    if (!isDozentUser) return;
    setRoute({ view: 'admin' });
  };

  const handleOpenDozentenStudio = () => {
    if (!isDozentUser) return;
    setRoute({ view: 'dozenten-studio' });
  };

  const handleOpenOralExaminer = () => {
    if (!currentUser) {
      openAuthModal(
        'login',
        'Bitte melde dich an, um den kostenlosen KI-Prüfer (Mündlich telc B1 & B2) zu starten.'
      );
      return;
    }
    setRoute({ view: 'oral-examiner' });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenVipPortal = () => {
    if (!currentUser) {
      openAuthModal(
        'login',
        'بوابة VIP والمرافقة الخاصة — أدخل اسمك والرمز السري (6 أرقام) · VIP-Portal: Gib deinen Namen und 6-stelligen Code ein.'
      );
      return;
    }
    setVipPortalOpen(true);
    void trackLiveMonitoringEvent({
      kind: 'activity',
      page: 'VIP Prüfungsvorbereitung B1/B2',
      area: 'Prüfungszentrum',
      activity: 'Öffnet VIP Prüfungsvorbereitung & Beratung',
    });
  };

  const handleChangeLang = (nextLang: UiLanguage) => {
    setUiLang(nextLang);
    if (currentUser) {
      void syncFirestoreUserProgress(currentUser.id, { uiLanguage: nextLang }).catch(() => {});
    }
  };

  const handleChangeProvider = (nextProvider: ExamProvider) => {
    setPreferredProvider(nextProvider);
    if (currentUser) {
      void syncFirestoreUserProgress(currentUser.id, {
        preferredProvider: nextProvider,
      }).catch(() => {});
    }
  };

  const handleMarkAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const handleOpenVisitorDetails = () => {
    if (isDozentUser) {
      setRoute({ view: 'admin' });
    }
  };

  const hasLevelAccess = (level: LanguageLevelCode): boolean =>
    canAccessLevel(level, Boolean(currentUser), currentUser?.role, {
      status: currentUser?.status,
      allowedLevels: currentUser?.allowedLevels,
    });

  const hasLearningCenterAccess = (): boolean =>
    canAccessLearningCenter(Boolean(currentUser), currentUser?.role, {
      status: currentUser?.status,
      allowLearningCenter: currentUser?.allowLearningCenter,
    });

  const hasExamCenterAccess = (): boolean =>
    canAccessExamCenter(Boolean(currentUser), currentUser?.role, {
      status: currentUser?.status,
      allowExamCenter: currentUser?.allowExamCenter,
    });

  const showLockedCenterFeedback = (center: 'learning-center' | 'exam-center') => {
    const nameDe =
      center === 'learning-center'
        ? 'Das Deutsch-Lernzentrum A1–C2'
        : 'Das Prüfungszentrum A1–C2 (Goethe · telc · ÖSD)';
    const nameAr =
      center === 'learning-center'
        ? 'مركز تعلم اللغة الألمانية A1–C2'
        : 'مركز الامتحانات A1–C2 (Goethe · telc · ÖSD)';
    if (!currentUser) {
      setLockedLevelNotice(
        uiLang === 'ar'
          ? `${nameAr} مغلق حالياً. يُرجى التسجيل أولاً وانتظار تأكيد وموافقة الأستاذ خالد لفتح الوصول.`
          : `${nameDe} ist gesperrt. Bitte registriere dich zuerst — der Zugang wird erst nach Bestätigung und Freigabe durch Prof. Khalid geöffnet.`
      );
      return;
    }
    setLockedLevelNotice(
      uiLang === 'ar'
        ? `${nameAr} غير مُفعّل لحسابك بعد. يمكن للأستاذ خالد تفعيله لك من لوحة المشرف.`
        : `${nameDe} ist für dein Konto noch nicht freigegeben. Prof. Khalid kann den Zugang im Dozentenbereich für dich bestätigen.`
    );
  };

  const showLockedLevelFeedback = (level: LanguageLevelCode) => {
    if (!currentUser) {
      setLockedLevelNotice(
        uiLang === 'ar'
          ? `المستوى ${level} مغلق حالياً. يُرجى التسجيل أولاً وانتظار تأكيد وتفعيل الأستاذ خالد لفتح المستويات A1–C2 ومراكز التعلم والامتحانات.`
          : `Sprachniveau ${level} ist gesperrt. Bitte registriere dich zuerst — nach Bestätigung und Freigabe durch Prof. Khalid werden ${level} sowie deine Lern- und Prüfungsbereiche geöffnet.`
      );
      return;
    }
    setLockedLevelNotice(
      uiLang === 'ar'
        ? `المستوى ${level} غير مُفعّل لحسابك بعد. يمكن للأستاذ خالد فتحه لك من لوحة المشرف.`
        : `Sprachniveau ${level} ist für dein Konto noch nicht freigegeben. Prof. Khalid kann ${level} im Dozentenbereich für dich freischalten.`
    );
  };

  const handleOpenLevelProviders = (level: ExamLevel) => {
    if (!hasLevelAccess(level) && !currentUser) {
      openAuthModal(
        'login',
        `المستوى ${level} — أدخل اسمك فقط للدخول · Sprachniveau ${level}: Gib einfach deinen Namen ein.`
      );
      return;
    }
    setLockedLevelNotice(null);
    setRoute({ view: 'provider-select', level });
  };

  const handleOpenC2Level = () => {
    if (!hasLevelAccess('C2')) {
      if (!currentUser) {
        openAuthModal(
          'login',
          'المستوى C2 — أدخل اسمك فقط للدخول · Sprachniveau C2: Gib einfach deinen Namen ein.'
        );
        return;
      }
      showLockedLevelFeedback('C2');
      return;
    }
    setLockedLevelNotice(null);
    handleOpenLearningCenter('C2');
  };

  const handleSelectProviderFromStep2 = (level: ExamLevel, provider: ExamProvider) => {
    if (!hasLevelAccess(level)) {
      if (!currentUser) {
        openAuthModal(
          'login',
          `المستوى ${level} — أدخل اسمك فقط للدخول · Sprachniveau ${level}: Gib einfach deinen Namen ein.`
        );
        return;
      }
      showLockedLevelFeedback(level);
      return;
    }
    setLockedLevelNotice(null);
    handleChangeProvider(provider);
    if (level === 'B1' || level === 'B2') {
      setRoute({ view: 'prep', level, tab: 'dashboard' });
      return;
    }
    if (provider === 'telc') {
      setSelectedCategory('alle');
      setSearchQuery('');
      setOnlyExtra(false);
      setRoute({ view: 'catalog', level });
      return;
    }
    setRoute({ view: 'provider-workspace', level, provider });
  };

  const handleSelectLevel = (level: ExamLevel, extraOnly = false) => {
    if (!hasLevelAccess(level)) {
      if (!currentUser) {
        openAuthModal(
          'login',
          `تمارين ${level} الإضافية — أدخل اسمك فقط للدخول · Extraübungen ${level}: Gib einfach deinen Namen ein.`
        );
        return;
      }
      showLockedLevelFeedback(level);
      return;
    }
    setLockedLevelNotice(null);
    handleChangeProvider('telc');
    setSelectedCategory('alle');
    setSearchQuery('');
    setOnlyExtra(extraOnly);
    setRoute({ view: 'catalog', level });
  };

  const recordSeenVariant = (level: ExamLevel, category: DynamicTextCategory, id: string) => {
    const bucketKey = `${level}:${category}`;
    const poolSize = ALL_EXERCISES.filter(
      (e) => e.level === level && e.category === category
    ).length;
    setSeenByBucket((prev) => {
      const existing = prev[bucketKey] ?? [];
      const deduped = [...existing.filter((x) => x !== id), id];
      const trimmed =
        poolSize > 1 && deduped.length >= poolSize ? [id] : deduped;
      return { ...prev, [bucketKey]: trimmed };
    });
  };

  const launchDynamicExercise = (
    target: Exercise,
    notice: string | null
  ) => {
    if (isDynamicTextCategory(target.category)) {
      recordSeenVariant(target.level, target.category, target.id);
    }
    setVariantNotice(notice);
    setExerciseSessionNonce((n) => n + 1);
    setRoute({ view: 'exercise', level: target.level, exerciseId: target.id });
  };

  const handleSelectExercise = (exercise: Exercise) => {
    if (!hasLevelAccess(exercise.level)) {
      showLockedLevelFeedback(exercise.level);
      return;
    }
    if (isDynamicTextCategory(exercise.category)) {
      const bucketKey = `${exercise.level}:${exercise.category}`;
      const seenIds = seenByBucket[bucketKey] ?? [];
      const alreadyPracticed =
        progressMap[exercise.id]?.completed === true ||
        seenIds[seenIds.length - 1] === exercise.id;

      if (alreadyPracticed) {
        const pool = ALL_EXERCISES.filter(
          (e) => e.level === exercise.level && e.category === exercise.category
        );
        const completedIds = Object.values(progressMap)
          .filter((p) => p.completed)
          .map((p) => p.exerciseId);
        const fresh = pickNextExerciseInPool(pool, {
          currentId: exercise.id,
          seenIds,
          completedIds,
        });
        if (fresh && fresh.id !== exercise.id) {
          launchDynamicExercise(
            fresh,
            `Neue Variante geladen („${exercise.title.replace(/\n/g, ' ')}“ wurde bereits geübt)`
          );
          return;
        }
      }

      launchDynamicExercise(
        exercise,
        'Aufgaben & Reihenfolge wurden für diesen Durchlauf neu gemischt'
      );
      return;
    }

    setVariantNotice(null);
    setExerciseSessionNonce((n) => n + 1);
    setRoute({ view: 'exercise', level: exercise.level, exerciseId: exercise.id });
  };

  const handleNextVariant = (current: Exercise) => {
    if (!isDynamicTextCategory(current.category)) return;
    const pool = ALL_EXERCISES.filter(
      (e) => e.level === current.level && e.category === current.category
    );
    const bucketKey = `${current.level}:${current.category}`;
    const seenIds = seenByBucket[bucketKey] ?? [];
    const completedIds = Object.values(progressMap)
      .filter((p) => p.completed)
      .map((p) => p.exerciseId);

    const next = pickNextExerciseInPool(pool, {
      currentId: current.id,
      seenIds,
      completedIds,
    });
    if (next) {
      launchDynamicExercise(
        next,
        'Neuer Text & frisch gemischte Aufgaben geladen'
      );
    }
  };

  const handleStartRandomCategory = (
    level: ExamLevel,
    category: DynamicTextCategory
  ) => {
    if (!hasLevelAccess(level)) {
      showLockedLevelFeedback(level);
      return;
    }
    const pool = ALL_EXERCISES.filter(
      (e) => e.level === level && e.category === category
    );
    const bucketKey = `${level}:${category}`;
    const seenIds = seenByBucket[bucketKey] ?? [];
    const completedIds = Object.values(progressMap)
      .filter((p) => p.completed)
      .map((p) => p.exerciseId);

    const next = pickNextExerciseInPool(pool, {
      currentId: seenIds[seenIds.length - 1],
      seenIds,
      completedIds,
    });
    if (next) {
      launchDynamicExercise(
        next,
        'Zufällige neue Aufgabe geladen — jedes Mal andere Texte & Reihenfolge'
      );
    }
  };

  const handleSaveProgress = (
    exerciseId: string,
    score: number,
    maxScore: number
  ) => {
    const entry: ExerciseProgress = {
      exerciseId,
      completed: true,
      score,
      maxScore,
      lastUpdated: new Date().toISOString(),
    };
    const nextMap = {
      ...progressMapRef.current,
      [exerciseId]: entry,
    };
    setProgressMap(nextMap);
    if (currentUser) {
      void syncFirestoreUserProgress(currentUser.id, { progressMap: nextMap }).catch(() => {});
    }
  };

  const handleSaveWritingDraft = (exerciseId: string, text: string) => {
    const nextDrafts: Record<string, WritingDraftEntry> = {
      ...serverDrafts,
      [exerciseId]: { exerciseId, text, updatedAt: new Date().toISOString() },
    };
    setServerDrafts(nextDrafts);
    if (currentUser) {
      void syncFirestoreUserProgress(currentUser.id, { writingDrafts: nextDrafts }).catch(() => {});
    }
  };

  const handleUpdateVocabMastery = (
    wordId: string,
    status: VocabMasteryRecord['status']
  ) => {
    const prev = vocabMastery[wordId];
    const nextEntry: VocabMasteryRecord = {
      wordId,
      status,
      reviewCount: (prev?.reviewCount ?? 0) + 1,
      lastReviewedAt: new Date().toISOString(),
    };
    const nextMastery = { ...vocabMastery, [wordId]: nextEntry };
    setVocabMastery(nextMastery);
    if (currentUser) {
      void syncFirestoreUserProgress(currentUser.id, { vocabMastery: nextMastery }).catch(() => {});
    }
  };

  const handleWritingEvaluationComplete = (ev: WritingAiEvaluation) => {
    const nextEvaluations = [ev, ...writingEvaluations.filter((x) => x.id !== ev.id)].slice(0, 30);
    setWritingEvaluations(nextEvaluations);
    handleSaveProgress(ev.taskId, ev.estimatedPercentage, 100);
    if (currentUser) {
      void syncFirestoreUserProgress(currentUser.id, {
        writingEvaluations: nextEvaluations,
      }).catch(() => {});
    }
  };

  const handleSpeakingFeedbackComplete = (fb: SpeakingAiFeedback) => {
    const nextFeedback = [fb, ...speakingEvaluations.filter((x) => x.id !== fb.id)].slice(0, 30);
    setSpeakingEvaluations(nextFeedback);
    handleSaveProgress(fb.taskId, fb.estimatedPercentage, 100);
    if (currentUser) {
      void syncFirestoreUserProgress(currentUser.id, {
        speakingEvaluations: nextFeedback,
      }).catch(() => {});
    }
  };

  const handleSaveSimulation = (record: ExamSimulationRecord) => {
    const nextSims = [record, ...simulationHistory].slice(0, 40);
    setSimulationHistory(nextSims);
    if (currentUser) {
      void syncFirestoreUserProgress(currentUser.id, {
        simulationHistory: nextSims,
      }).catch(() => {});
    }
  };

  const handleUpdateAssignmentStatus = (
    id: string,
    status: StudentAssignment['status']
  ) => {
    const nextAssignments = assignments.map((a) =>
      a.id === id
        ? {
            ...a,
            status,
            completedAt: status === 'completed' ? new Date().toISOString() : a.completedAt,
          }
        : a
    );
    setAssignments(nextAssignments);
    if (currentUser) {
      void syncFirestoreUserProgress(currentUser.id, {
        assignments: nextAssignments,
      }).catch(() => {});
    }
  };

  const activeExercise =
    route.view === 'exercise'
      ? ALL_EXERCISES.find((e) => e.id === route.exerciseId)
      : undefined;

  const openClassicCategory = (level: PrepLevel, category?: string) => {
    if (!hasLevelAccess(level)) {
      showLockedLevelFeedback(level);
      return;
    }
    setSelectedCategory((category as CategoryFilter) || 'alle');
    setSearchQuery('');
    setOnlyExtra(false);
    setRoute({ view: 'catalog', level });
  };

  const handleOpenLearningCenter = (
    initialLevel?: LearningCenterLevel,
    initialCategory?: LearningCenterCategory
  ) => {
    if (hasLearningCenterAccess()) {
      setLockedLevelNotice(null);
      setRoute({ view: 'learning-center', initialLevel, initialCategory });
      return;
    }
    if (!currentUser) {
      // Schnupper-Modus für Gäste: 1. A1-Lektion, 1. Video & 1. Diktat kostenlos testbar
      setLockedLevelNotice(null);
      setRoute({
        view: 'learning-center',
        initialLevel: 'A1',
        initialCategory: 'themenbibliothek',
      });
      return;
    }
    showLockedCenterFeedback('learning-center');
  };

  const handleOpenExamCenter = (
    initialLevel?: ExamCenterLevel,
    initialProvider?: ExamCenterProvider,
    initialTab?: ExamCenterTabId,
    initialTelcHubTab?: TelcHubTab,
    initialTelcArchivePart?: TelcArchivePartId
  ) => {
    if (currentUser && !hasExamCenterAccess()) {
      showLockedCenterFeedback('exam-center');
      return;
    }
    setLockedLevelNotice(null);
    setRoute({
      view: 'exam-center',
      initialLevel: initialLevel || 'B2',
      initialProvider,
      initialTab,
      initialTelcHubTab,
      initialTelcArchivePart,
    });
  };

  const handleOpenDeutschlandCenter = (initialSection?: DeutschlandSectionId) => {
    if (!hasApprovedAccess) {
      handleRequestProtectedAccess('Deutschland-Zentrum');
      return;
    }
    setLockedLevelNotice(null);
    setRoute({
      view: 'deutschland-center',
      initialSection: initialSection || 'karriere-hub',
    });
  };

  const handleOpenAusbildungMarokko = () => {
    if (!hasApprovedAccess) {
      handleRequestProtectedAccess('Ausbildung & Bewerbungs-Studio');
      return;
    }
    setLockedLevelNotice(null);
    setRoute({ view: 'ausbildung-marokko' });
  };

  const handleOpenCareerStudio = (tool?: 'home' | 'cv' | 'cover-letter') => {
    if (!hasApprovedAccess) {
      handleRequestProtectedAccess('Ausbildung & Bewerbungs-Studio');
      return;
    }
    setLockedLevelNotice(null);
    setRoute({ view: 'career-studio', initialView: tool ?? 'home' });
  };

  const handleOpenVideoStudio = () => {
    setLockedLevelNotice(null);
    setRoute({ view: 'video-studio' });
  };

  const handleOpenDictationTrainer = () => {
    setLockedLevelNotice(null);
    setRoute({ view: 'dictation-trainer' });
  };

  const handleOpenPronunciationTrainer = (
    initialCategory?: PronunciationCategoryId | 'all'
  ) => {
    if (!hasApprovedAccess) {
      handleRequestProtectedAccess('Aussprache- & Sprechtrainer');
      return;
    }
    setLockedLevelNotice(null);
    setRoute({
      view: 'pronunciation-trainer',
      initialCategory: initialCategory || 'a1-grundlagen',
    });
  };

  const handleToggleLcTopic = (topicId: string) => {
    setLearningCenterProgress((prev) => toggleCompletedTopic(prev, topicId));
  };

  const handleToggleLcLearnedWord = (wordId: string) => {
    setLearningCenterProgress((prev) => toggleLearnedWord(prev, wordId));
  };

  const handleToggleLcReviewWord = (wordId: string) => {
    setLearningCenterProgress((prev) => toggleReviewWord(prev, wordId));
  };

  const handleToggleLcFavorite = (itemId: string) => {
    setLearningCenterProgress((prev) => toggleFavoriteTopic(prev, itemId));
  };

  const handleSaveLcNote = (itemId: string, note: string) => {
    setLearningCenterProgress((prev) => saveTopicNote(prev, itemId, note));
  };

  const handleUpdateLcGoals = (goals: Partial<PersonalLearningGoal>) => {
    setLearningCenterProgress((prev) => updateLearningGoals(prev, goals));
  };

  const handleUpdateLcCustomVocabLists = (lists: CustomVocabList[]) => {
    setLearningCenterProgress((prev) => updateCustomVocabLists(prev, lists));
  };

  const handleChangeLcFontScale = (scale: LearningFontScale) => {
    setLearningCenterProgress((prev) => setLearningFontScale(prev, scale));
  };

  const handleCompleteLcQuiz = (payload: {
    level: LearningCenterLevel;
    mode: QuizModeFilter;
    difficulty: QuizDifficulty;
    questions: QuizQuestion[];
    wrongQuestions: QuizQuestion[];
  }) => {
    setLearningCenterProgress((prev) => recordQuizAttempt(prev, payload));
  };

  const handleUpdateLcPreferences = (
    lastLevel: LearningCenterLevel,
    lastCategory: LearningCenterCategory
  ) => {
    setLearningCenterProgress((prev) => ({
      ...prev,
      lastLevel,
      lastCategory,
      updatedAt: new Date().toISOString(),
    }));
  };

  useEffect(() => {
    const unsub = subscribeGrammarVocabAccessSettings((nextSettings) => {
      setGrammarVocabSettings(nextSettings);
      setStoredGrammarUnlock((prev) => {
        if (!prev) return null;
        if (
          !nextSettings.hasUnlockCode ||
          prev.codeVersion !== nextSettings.codeVersion ||
          prev.hash !== nextSettings.unlockCodeHash
        ) {
          clearStoredGrammarVocabUnlock();
          return null;
        }
        return prev;
      });
    });
    return () => unsub();
  }, []);

  useEffect(() => {
    const unsub = subscribeCareerStudioAccessSettings((nextSettings) => {
      setCareerStudioSettings(nextSettings);
      setStoredCareerStudioUnlock((prev) => {
        if (!prev) return null;
        if (
          !nextSettings.hasUnlockCode ||
          prev.codeVersion !== nextSettings.codeVersion ||
          prev.hash !== nextSettings.unlockCodeHash
        ) {
          clearStoredCareerStudioUnlock();
          return null;
        }
        return prev;
      });
    });
    return () => unsub();
  }, []);

  const grammarVocabAccess = canAccessGrammarVocab({
    user: currentUser,
    settings: grammarVocabSettings,
    storedUnlock: storedGrammarUnlock,
  });

  const careerStudioAccess = canAccessCareerStudio({
    user: currentUser,
    settings: careerStudioSettings,
    storedUnlock: storedCareerStudioUnlock,
  });

  const handleUnlockGrammarVocabWithCode = (token: StoredGrammarVocabUnlock) => {
    saveStoredGrammarVocabUnlock(token);
    setStoredGrammarUnlock(token);
  };

  const handleUnlockCareerStudioWithCode = (token: StoredCareerStudioUnlock) => {
    saveStoredCareerStudioUnlock(token);
    setStoredCareerStudioUnlock(token);
  };

  const handleOpenContactSection = () => {
    setRoute({ view: 'welcome' });
    window.setTimeout(() => {
      const el = document.querySelector(
        '[data-testid="contact-section"], footer[aria-label*="Kontaktdaten"], footer'
      );
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'end' });
      }
    }, 150);
  };

  if (showMaintenanceScreen) {
    return (
      <ContactProvider>
        <MaintenanceModeScreen
          currentUser={currentUser}
          onOpenAdminLogin={openAdminAuthModal}
          onLogout={currentUser ? handleLogout : undefined}
        />

        <AuthModal
          open={authModalOpen}
          initialMode={authModalMode}
          initialAdminView={authInitialAdminView}
          lang={uiLang}
          defaultProvider={preferredProvider}
          accessPrompt={authAccessPrompt}
          initialError={authInitialError}
          initialErrorCode={authInitialErrorCode}
          initialUnauthorizedDomain={authInitialUnauthorizedDomain}
          initialStatusNotice={authStatusNotice}
          localProgressMap={progressMap}
          onAuthFlowStart={() => {
            authActionInFlightRef.current = true;
          }}
          onAuthFlowEnd={() => {
            authActionInFlightRef.current = false;
          }}
          onClose={() => {
            setAuthModalOpen(false);
            setAuthInitialError(null);
            setAuthInitialErrorCode(null);
            setAuthInitialUnauthorizedDomain(null);
            setAuthInitialAdminView(false);
            setAuthStatusNotice(null);
            setAuthAccessPrompt(null);
          }}
          onAuthenticated={applyAuthenticatedSession}
          onOpenLegalDocument={openLegalDocument}
        />

        <LegalDocumentModal
          open={legalModalOpen}
          initialTab={legalModalTab}
          onClose={() => setLegalModalOpen(false)}
        />
      </ContactProvider>
    );
  }

  if (showGuestDirectLinkGate) {
    const areaLabel = getDirectLinkAreaLabel(
      publicLocation.pathname,
      publicLocation.search,
      publicLocation.hash
    );
    const ensureSavedRedirect = () => {
      const canonical = resolveCanonicalDirectLinkRedirect(
        publicLocation.pathname,
        publicLocation.search,
        publicLocation.hash
      );
      if (canonical) {
        savePendingDirectLinkRedirect(canonical);
      }
    };

    return (
      <ContactProvider>
        <GuestDirectLinkAuthGate
          areaLabel={areaLabel}
          onOpenRegister={() => {
            ensureSavedRedirect();
            openAuthModal('register');
          }}
          onOpenLogin={() => {
            ensureSavedRedirect();
            openAuthModal('login');
          }}
          onGoSelfStudy={() => {
            clearPendingDirectLinkRedirect();
            syncBrowserPublicPath(PUBLIC_ROUTE_PATHS.selfStudy, 'push');
            setRoute({ view: 'welcome' });
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onGoHome={() => {
            clearPendingDirectLinkRedirect();
            syncBrowserPublicPath(PUBLIC_ROUTE_PATHS.home, 'push');
            setRoute({ view: 'welcome' });
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        />

        <AuthModal
          open={authModalOpen}
          initialMode={authModalMode}
          initialAdminView={authInitialAdminView}
          lang={uiLang}
          defaultProvider={preferredProvider}
          accessPrompt={authAccessPrompt}
          initialError={authInitialError}
          initialErrorCode={authInitialErrorCode}
          initialUnauthorizedDomain={authInitialUnauthorizedDomain}
          initialStatusNotice={authStatusNotice}
          localProgressMap={progressMap}
          onAuthFlowStart={() => {
            authActionInFlightRef.current = true;
          }}
          onAuthFlowEnd={() => {
            authActionInFlightRef.current = false;
          }}
          onClose={() => {
            setAuthModalOpen(false);
            setAuthInitialError(null);
            setAuthInitialErrorCode(null);
            setAuthInitialUnauthorizedDomain(null);
            setAuthInitialAdminView(false);
            setAuthStatusNotice(null);
            setAuthAccessPrompt(null);
          }}
          onAuthenticated={applyAuthenticatedSession}
          onOpenLegalDocument={openLegalDocument}
        />

        <LegalDocumentModal
          open={legalModalOpen}
          initialTab={legalModalTab}
          onClose={() => setLegalModalOpen(false)}
        />
      </ContactProvider>
    );
  }

  return (
    <ContactProvider>
      <GlobalLogoWatermarkLayer
        hideOnScreen={
          route.view === 'admin' ||
          route.view === 'lehrbuch-leseprobe' ||
          route.view === 'leseprobe-a1' ||
          route.view === 'newsroom'
        }
      />
      <NotificationPopover
        open={notifOpen}
        notifications={notifications}
        onClose={() => setNotifOpen(false)}
        onMarkAllRead={handleMarkAllRead}
        onSelectLevel={(lvl) => handleOpenLevelProviders(lvl)}
      />

      {approvalToastVisible && (
        <div
          role="status"
          aria-live="polite"
          data-testid="approval-toast"
          className="fixed gg-fixed-top-safe right-3 sm:right-4 z-50 flex items-center gap-2 rounded-xl border border-emerald-400/45 bg-[#0B1426]/95 px-3.5 py-2.5 text-xs sm:text-sm font-bold text-emerald-200 shadow-lg backdrop-blur-md"
        >
          <span dir="ltr" lang="de">
            ✓ Account aktiviert
          </span>
          <span aria-hidden="true" className="opacity-50">
            /
          </span>
          <span dir="rtl" lang="ar">
            تم تفعيل حسابك
          </span>
        </div>
      )}

      {accountToast && !approvalToastVisible && (
        <div
          role="status"
          data-testid="registration-success-toast"
          className="fixed gg-fixed-top-safe left-3 right-3 sm:left-auto sm:right-4 z-50 flex max-w-sm items-start gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-semibold text-emerald-950 shadow-lg"
        >
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
          <span className="flex-1 leading-relaxed">{accountToast}</span>
          <button
            type="button"
            onClick={() => setAccountToast(null)}
            aria-label="Hinweis schließen"
            className="rounded p-0.5 text-emerald-700 hover:bg-emerald-100"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      )}

      {/* Dozentenbereich (nur für autorisierte Dozenten-E-Mails) */}
      {route.view === 'admin' && isDozentUser && currentUser && (
        <AdminFolderScreen
          adminEmail={currentUser.email}
          adminName={currentUser.fullName}
          adminPhotoURL={currentUser.photoURL}
          initialTab={route.initialTab}
          onOpenGrammarVocab={() => setRoute({ view: 'grammar-worksheets' })}
          onOpenCareerStudio={() => setRoute({ view: 'career-studio', initialView: 'home' })}
          onOpenDozentenStudio={handleOpenDozentenStudio}
          onBackHome={() => setRoute({ view: 'welcome' })}
          onLogout={handleLogout}
        />
      )}

      {/* Exklusives Dozenten-Studio (Lektions- & Übungs-Generator) — NUR für Prof. Khalid Admin */}
      {route.view === 'dozenten-studio' && isDozentUser && currentUser && (
        <DozentenStudioScreen
          currentUser={currentUser}
          initialTab={route.initialTab}
          onBackAdmin={() => setRoute({ view: 'admin' })}
          onBackHome={() => setRoute({ view: 'welcome' })}
        />
      )}

      {/* Öffentlicher Bereich: Newsroom – Aktuelles aus Deutschland (/newsroom) */}
      {route.view === 'newsroom' && (
        <NewsroomView
          currentUser={currentUser}
          visitorSummary={visitorSummary}
          onBackHome={() => {
            syncBrowserPublicPath(PUBLIC_ROUTE_PATHS.home, 'push');
            setRoute({ view: 'welcome' });
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onOpenLogin={() => openAuthModal('login')}
          onOpenAdminNewsroom={
            isDozentUser
              ? () => {
                  setRoute({ view: 'dozenten-studio', initialTab: 'newsroom' });
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }
              : undefined
          }
          onOpenVisitorDetails={handleOpenVisitorDetails}
        />
      )}

      {/* Kostenloser KI-Prüfer (Mündlich telc B1 & B2) — zugänglich für alle angemeldeten Nutzer */}
      {route.view === 'oral-examiner' && currentUser && (
        <OralExaminerView
          currentUser={currentUser}
          onBackHome={() => setRoute({ view: 'welcome' })}
        />
      )}

      {/* Öffentliche Route `/leseprobe-a1`: GoGermany Lehrbuch Band 1 (A1 · Kapitel 1–3) + PDF-Download & Druck */}
      {route.view === 'leseprobe-a1' && (
        <LeseprobeA1RouteView
          currentUser={currentUser}
          onBackHome={() => {
            syncBrowserPublicPath(PUBLIC_ROUTE_PATHS.home, 'push');
            setRoute({ view: 'welcome' });
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onOpenLogin={() => openAuthModal('login')}
          onOpenRegister={() => openAuthModal('register')}
          onOpenCourseInquiry={handleOpenVipPortal}
        />
      )}

      {/* Öffentlicher Bereich: GoGermany Lehrbuch (A1–C2), Lösungsblätter & Prüfungstraining (/lehrbuch & /leseprobe) */}
      {route.view === 'lehrbuch-leseprobe' && (
        <LehrbuchLeseprobeView
          currentUser={currentUser}
          onBackHome={() => {
            syncBrowserPublicPath(PUBLIC_ROUTE_PATHS.home, 'push');
            setRoute({ view: 'welcome' });
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onOpenLogin={() => openAuthModal('login')}
          onOpenRegister={() => openAuthModal('register')}
          onOpenCourseInquiry={handleOpenVipPortal}
          onOpenExamCenter={(level, provider) => {
            const targetPath = serializePublicRoutePath({
              kind: 'exam-workspace',
              level,
              provider,
              skill: null,
            });
            syncBrowserPublicPath(targetPath, 'push');
            setRoute({ view: 'welcome' });
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        />
      )}

      {/* Interaktives Video-Lernstudio (A1–B2) — 1. Video im kostenlosen Schnupper-Modus, weitere nach Freischaltung */}
      {route.view === 'video-studio' && (
        <VideoStudioScreen
          visitorSummary={visitorSummary}
          isAdmin={isDozentUser}
          hasFullAccess={hasLearningCenterAccess()}
          onRequireAuth={(prompt) => openAuthModal('login', prompt)}
          onBackHome={() => setRoute({ view: 'welcome' })}
          onOpenLearningCenter={() => handleOpenLearningCenter()}
          onOpenAdminVideoStudio={
            isDozentUser ? () => setRoute({ view: 'admin', initialTab: 'video-studio' }) : undefined
          }
          onOpenVisitorDetails={handleOpenVisitorDetails}
        />
      )}

      {/* Geschützte Haupt-Rubrik: Grammatik & Wortschatz (A1–C2) mit Admin-Freigabe & Code-Schutz */}
      {route.view === 'grammar-worksheets' &&
        (grammarVocabAccess.allowed ? (
          <GrammarVocabHubScreen
            initialTab={route.initialTab}
            canPrint={isDozentUser}
            onRequestUnlock={handleRequestProtectedAccess}
            onBackHome={() => setRoute({ view: 'welcome' })}
          />
        ) : (
          <GrammarVocabLockedScreen
            settings={grammarVocabSettings}
            currentUser={currentUser}
            onUnlockedWithCode={handleUnlockGrammarVocabWithCode}
            onOpenContactSection={handleOpenContactSection}
            onOpenLogin={() => openAuthModal('login')}
            onBackHome={() => setRoute({ view: 'welcome' })}
          />
        ))}

      {/* Interaktives Diktat-Training (A1–B2) — 1. Diktat im kostenlosen Schnupper-Modus, weitere nach Freischaltung */}
      {route.view === 'dictation-trainer' && (
        <DictationTrainerScreen
          visitorSummary={visitorSummary}
          isAdmin={isDozentUser}
          hasFullAccess={hasLearningCenterAccess()}
          onRequireAuth={(prompt) => openAuthModal('login', prompt)}
          onBackHome={() => setRoute({ view: 'welcome' })}
          onOpenLearningCenter={() => handleOpenLearningCenter()}
          onOpenAdminDictation={
            isDozentUser ? () => setRoute({ view: 'admin', initialTab: 'dictation' }) : undefined
          }
          onOpenVisitorDetails={handleOpenVisitorDetails}
        />
      )}

      {/* Deutsch-Lernzentrum | مركز تعلم اللغة الألمانية (Gäste: 1. Lektion/Video/Diktat im Schnupper-Modus; Vollzugang nach Admin-Freischaltung) */}
      {route.view === 'learning-center' && (hasLearningCenterAccess() || !currentUser) && (
        <LearningCenterScreen
          initialLevel={route.initialLevel}
          initialCategory={route.initialCategory}
          progress={learningCenterProgress}
          visitorSummary={visitorSummary}
          currentUser={currentUser}
          isGuestPreview={!hasLearningCenterAccess()}
          onRequireAuth={(prompt) => openAuthModal('login', prompt)}
          onToggleCompletedTopic={handleToggleLcTopic}
          onToggleLearnedWord={handleToggleLcLearnedWord}
          onToggleReviewWord={handleToggleLcReviewWord}
          onToggleFavorite={handleToggleLcFavorite}
          onSaveNote={handleSaveLcNote}
          onUpdateLearningGoals={handleUpdateLcGoals}
          onUpdateCustomVocabLists={handleUpdateLcCustomVocabLists}
          onChangeFontScale={handleChangeLcFontScale}
          onCompleteQuiz={handleCompleteLcQuiz}
          onUpdatePreferences={handleUpdateLcPreferences}
          onOpenExamCenter={(lvl) => handleOpenExamCenter(lvl)}
          onOpenRegister={() => openAuthModal('register')}
          onOpenLogin={() => openAuthModal('login')}
          onOpenProfile={() => setProfileModalOpen(true)}
          onOpenAdminFolder={handleOpenAdminFolder}
          onLogout={handleLogout}
          onBackToGoGermany={() => setRoute({ view: 'welcome' })}
        />
      )}

      {/* GoGermany Prüfungszentrum A1–C2 (Goethe · telc · ÖSD) */}
      {route.view === 'exam-center' && (
        <ExamCenterScreen
          onBack={() => setRoute({ view: 'welcome' })}
          initialLevel={route.initialLevel || 'B2'}
          initialProvider={route.initialProvider}
          initialTab={route.initialTab || 'catalog'}
          initialTelcHubTab={route.initialTelcHubTab}
          initialTelcArchivePart={route.initialTelcArchivePart}
          studentUid={currentUser?.id}
          studentName={currentUser?.fullName}
          isAdmin={isDozentUser}
          hasFullAccess={hasApprovedAccess}
          onRequestUnlock={handleRequestProtectedAccess}
          onOpenAdminPanel={handleOpenAdminFolder}
          onOpenLearningCenter={(lvl) => handleOpenLearningCenter(lvl)}
        />
      )}

      {/* Eigenständige Highlight-Rubrik: Ausbildungsplätze für Marokkaner (Direkt & Aktuell — nur nach Freigabe) */}
      {route.view === 'ausbildung-marokko' && hasApprovedAccess && (
        <AusbildungMarokkoScreen
          isAdmin={isDozentUser}
          onBackHome={() => setRoute({ view: 'welcome' })}
          onOpenCareerStudioWithPrefill={({ profession, employer, presetId }) =>
            setRoute({
              view: 'career-studio',
              initialView: 'cover-letter',
              prefillProfession: profession,
              prefillEmployer: employer,
              prefillPresetId: presetId,
            })
          }
        />
      )}

      {/* GoGermany Bewerbungs-Studio (CV & Motivationsbrief – geschützt, erst nach Freischaltung durch Prof. Khalid) */}
      {route.view === 'career-studio' &&
        (careerStudioAccess.allowed ? (
          <BewerbungsStudioScreen
            initialView={route.initialView ?? 'home'}
            canPrint={isDozentUser || hasApprovedAccess}
            prefill={{
              ...(currentUser
                ? { fullName: currentUser.fullName, email: currentUser.email }
                : {}),
              ...(route.prefillProfession ? { targetProfession: route.prefillProfession } : {}),
              ...(route.prefillEmployer ? { targetEmployer: route.prefillEmployer } : {}),
              ...(route.prefillPresetId ? { presetId: route.prefillPresetId } : {}),
            }}
            onBackHome={() => setRoute({ view: 'welcome' })}
          />
        ) : (
          <CareerStudioLockedScreen
            settings={careerStudioSettings}
            currentUser={currentUser}
            onUnlockedWithCode={handleUnlockCareerStudioWithCode}
            onOpenContactSection={handleOpenContactSection}
            onOpenLogin={() => openAuthModal('login')}
            onBackHome={() => setRoute({ view: 'welcome' })}
          />
        ))}

      {/* GoGermany Deutschland-Zentrum (Ausbildung · Arbeit · Studium · Visum · Bewerbungen · Nachrichten) */}
      {route.view === 'deutschland-center' && hasApprovedAccess && (
        <DeutschlandCenterScreen
          initialSection={route.initialSection}
          initialLang={uiLang}
          onChangeLang={handleChangeLang}
          currentUser={currentUser}
          isAdmin={isDozentUser}
          onBackHome={() => setRoute({ view: 'welcome' })}
          onOpenAdminPanel={handleOpenAdminFolder}
          onOpenCareerStudio={(tool) => handleOpenCareerStudio(tool)}
        />
      )}

      {/* GoGermany Interaktiver Aussprache- & Sprechtrainer (A1–B2 · Pflege · Phonetik) */}
      {route.view === 'pronunciation-trainer' && hasApprovedAccess && (
        <PronunciationTrainerScreen
          initialCategory={route.initialCategory}
          currentUser={currentUser}
          visitorSummary={visitorSummary}
          lang={uiLang}
          onBackToHome={() => setRoute({ view: 'welcome' })}
          onOpenLearningCenter={() => handleOpenLearningCenter()}
          onOpenExamCenter={() => handleOpenExamCenter('B1')}
          onOpenRegister={() => openAuthModal('register')}
          onOpenProfile={() => setProfileModalOpen(true)}
          onOpenAdminFolder={handleOpenAdminFolder}
          onOpenVisitorDetails={handleOpenVisitorDetails}
          onLogout={handleLogout}
        />
      )}

      {/* Step 2: Provider Selection Page (telc, Goethe-Zertifikat, ÖSD) for A1–C1 */}
      {route.view === 'provider-select' && (
        <ProviderSelectionScreen
          level={route.level}
          exercises={ALL_EXERCISES}
          progressMap={progressMap}
          visitorSummary={visitorSummary}
          currentUser={currentUser}
          lang={uiLang}
          lockedNotice={lockedLevelNotice}
          onDismissLockedNotice={() => setLockedLevelNotice(null)}
          onChangeLang={handleChangeLang}
          onSelectProvider={handleSelectProviderFromStep2}
          onJumpToOpenA1={() => handleOpenLearningCenter()}
          onOpenRegister={() => openAuthModal('register')}
          onOpenLogin={() => openAuthModal('login')}
          onBackToLevels={() => {
            setLockedLevelNotice(null);
            setRoute({ view: 'welcome' });
          }}
          onOpenVisitorDetails={handleOpenVisitorDetails}
          onOpenLearningCenter={() => handleOpenLearningCenter(route.level)}
        />
      )}

      {/* Step 3: Dedicated Goethe-Zertifikat / ÖSD Workspace */}
      {route.view === 'provider-workspace' &&
        hasLevelAccess(route.level) && (
          <ProviderWorkspaceScreen
            level={route.level}
            provider={route.provider}
            progressMap={progressMap}
            visitorSummary={visitorSummary}
            lang={uiLang}
            onChangeLang={handleChangeLang}
            onSaveProgress={handleSaveProgress}
            onBackToProviders={() => handleOpenLevelProviders(route.level)}
            onGoHome={() => setRoute({ view: 'welcome' })}
            onOpenVisitorDetails={handleOpenVisitorDetails}
            onOpenLearningCenter={() => handleOpenLearningCenter(route.level)}
          />
        )}

      {/* B1 & B2 Comprehensive Prüfungsvorbereitung Workspace (Strictly Separate B1 / B2) */}
      {route.view === 'prep' &&
        hasLevelAccess(route.level) && (
          <div className="min-h-screen flex flex-col justify-between bg-[#F8FAFC] text-slate-900">
            <div>
              <PrepShellHeader
                level={route.level}
                provider={preferredProvider}
                activeTab={route.tab}
                lang={uiLang}
                onChangeLang={handleChangeLang}
                onSelectTab={(tab) => setRoute({ view: 'prep', level: route.level, tab })}
                onBackToProviders={() => handleOpenLevelProviders(route.level)}
                onGoHome={() => setRoute({ view: 'welcome' })}
                onOpenLearningCenter={() => handleOpenLearningCenter(route.level)}
              />

              <main className="pb-16">
              {route.tab === 'dashboard' && (
                <>
                  <div className="mx-auto max-w-6xl px-4 sm:px-6 pt-4 empty:hidden">
                    <DomainMoveNoticeBanner />
                  </div>
                  <PrepDashboardScreen
                  level={route.level}
                  provider={preferredProvider}
                  lang={uiLang}
                  studentName={undefined}
                  allExercises={ALL_EXERCISES}
                  progressMap={progressMap}
                  vocabMastery={vocabMastery}
                  writingEvaluations={writingEvaluations}
                  speakingEvaluations={speakingEvaluations}
                  simulationHistory={simulationHistory}
                  assignments={assignments}
                  customLessons={customLessons}
                  onBackToProviders={() => handleOpenLevelProviders(route.level)}
                  onChangeProvider={handleChangeProvider}
                  onOpenModule={(tab) => setRoute({ view: 'prep', level: route.level, tab })}
                  onOpenClassicCatalog={(cat) => openClassicCategory(route.level, cat)}
                  onUpdateAssignmentStatus={handleUpdateAssignmentStatus}
                  onSaveCustomLessonProgress={handleSaveProgress}
                  />
                </>
              )}

              {route.tab === 'wortschatz' && (
                <VocabTrainerView
                  level={route.level}
                  lang={uiLang}
                  vocabMastery={vocabMastery}
                  onUpdateMastery={handleUpdateVocabMastery}
                  onSaveQuizScore={handleSaveProgress}
                  onBack={() =>
                    setRoute({ view: 'prep', level: route.level, tab: 'dashboard' })
                  }
                />
              )}

              {route.tab === 'grammatik' && (
                <GrammarCourseView
                  level={route.level}
                  lang={uiLang}
                  progressMap={progressMap}
                  onSaveProgress={handleSaveProgress}
                  onOpenClassicGrammar={() => openClassicCategory(route.level, 'grammatik')}
                  onBack={() =>
                    setRoute({ view: 'prep', level: route.level, tab: 'dashboard' })
                  }
                />
              )}

              {route.tab === 'lesen' && (
                <ExtendedReadingView
                  level={route.level}
                  provider={preferredProvider}
                  lang={uiLang}
                  progressMap={progressMap}
                  onSaveProgress={handleSaveProgress}
                  onOpenClassicReading={() => openClassicCategory(route.level, 'lesen-1')}
                  onBack={() =>
                    setRoute({ view: 'prep', level: route.level, tab: 'dashboard' })
                  }
                />
              )}

              {route.tab === 'hoeren' && (
                <ExtendedListeningView
                  level={route.level}
                  provider={preferredProvider}
                  lang={uiLang}
                  progressMap={progressMap}
                  onSaveProgress={handleSaveProgress}
                  onOpenClassicListening={() => openClassicCategory(route.level, 'hoeren')}
                  onBack={() =>
                    setRoute({ view: 'prep', level: route.level, tab: 'dashboard' })
                  }
                />
              )}

              {route.tab === 'schreiben' && (
                <WritingTrainerView
                  level={route.level}
                  provider={preferredProvider}
                  lang={uiLang}
                  authToken={null}
                  savedDrafts={serverDrafts}
                  pastEvaluations={writingEvaluations}
                  onSaveDraft={handleSaveWritingDraft}
                  onEvaluationComplete={handleWritingEvaluationComplete}
                  onOpenClassicWriting={() => openClassicCategory(route.level, 'schreiben')}
                  onBack={() =>
                    setRoute({ view: 'prep', level: route.level, tab: 'dashboard' })
                  }
                />
              )}

              {route.tab === 'sprechen' && (
                <SpeakingExaminerView
                  level={route.level}
                  provider={preferredProvider}
                  lang={uiLang}
                  authToken={null}
                  onFeedbackComplete={handleSpeakingFeedbackComplete}
                  onOpenClassicSpeaking={() => openClassicCategory(route.level, 'sprechen')}
                  onBack={() =>
                    setRoute({ view: 'prep', level: route.level, tab: 'dashboard' })
                  }
                />
              )}

              {route.tab === 'simulation' && (
                <ProviderSimulationView
                  level={route.level}
                  provider={preferredProvider}
                  lang={uiLang}
                  authToken={null}
                  allExercises={ALL_EXERCISES}
                  onChangeProvider={handleChangeProvider}
                  onSaveSimulation={handleSaveSimulation}
                  onBack={() =>
                    setRoute({ view: 'prep', level: route.level, tab: 'dashboard' })
                  }
                />
              )}

              {route.tab === 'tactics' && (
                <ExamTacticsView
                  level={route.level}
                  provider={preferredProvider}
                  lang={uiLang}
                  onChangeProvider={handleChangeProvider}
                  onStartSimulation={() =>
                    setRoute({ view: 'prep', level: route.level, tab: 'simulation' })
                  }
                  onBack={() =>
                    setRoute({ view: 'prep', level: route.level, tab: 'dashboard' })
                  }
                />
              )}
              </main>
            </div>

            <FooterVisitorBar
              variant="light"
              visitorSummary={visitorSummary}
              isAdmin={false}
              onOpenVisitorDetails={handleOpenVisitorDetails}
            />
          </div>
        )}

      {(route.view === 'welcome' ||
        (route.view === 'admin' && !isDozentUser) ||
        (route.view === 'dozenten-studio' && !isDozentUser) ||
        (route.view === 'oral-examiner' && !currentUser) ||
        (route.view === 'learning-center' && !hasLearningCenterAccess() && Boolean(currentUser)) ||
        (route.view === 'ausbildung-marokko' && !hasApprovedAccess) ||
        (route.view === 'deutschland-center' && !hasApprovedAccess) ||
        (route.view === 'pronunciation-trainer' && !hasApprovedAccess) ||
        ((route.view === 'prep' ||
          route.view === 'catalog' ||
          route.view === 'exercise' ||
          route.view === 'provider-workspace') &&
          !hasLevelAccess(route.level))) && (
        <WelcomeScreen
          exercises={ALL_EXERCISES}
          progressMap={progressMap}
          vocabMasteryCount={Object.keys(vocabMastery).length}
          unreadNotifications={unreadCount}
          visitorSummary={visitorSummary}
          currentUser={currentUser}
          lang={uiLang}
          selectedHubLevel={selectedHubLevel}
          onSelectHubLevel={(lvl) => {
            setSelectedHubLevel(lvl);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onChangeLang={handleChangeLang}
          onToggleNotifications={() => setNotifOpen((o) => !o)}
          onOpenVisitorDetails={handleOpenVisitorDetails}
          onOpenLevelProviders={handleOpenLevelProviders}
          onOpenC2Level={handleOpenC2Level}
          onSelectExtraLevel={(lvl) => handleSelectLevel(lvl, true)}
          onOpenLearningCenter={(lvl) => handleOpenLearningCenter(lvl)}
          onOpenExamCenter={(opts) =>
            handleOpenExamCenter(
              opts.level,
              opts.provider,
              opts.tab,
              opts.telcHubTab,
              opts.telcArchivePart
            )
          }
          onOpenDeutschlandCenter={(sec) => handleOpenDeutschlandCenter(sec)}
          onOpenCareerStudio={(tool) => handleOpenCareerStudio(tool)}
          onOpenVideoStudio={handleOpenVideoStudio}
          onOpenDictationTrainer={handleOpenDictationTrainer}
          onOpenPronunciationTrainer={() => handleOpenPronunciationTrainer()}
          onOpenGrammarVocab={(tab) =>
            setRoute({ view: 'grammar-worksheets', initialTab: tab })
          }
          onOpenAusbildungMarokko={handleOpenAusbildungMarokko}
          grammarVocabLocked={!hasApprovedAccess || !grammarVocabAccess.allowed}
          careerStudioLocked={!hasApprovedAccess || !careerStudioAccess.allowed}
          onOpenVipPortal={handleOpenVipPortal}
          onOpenRegister={() => openAuthModal('register')}
          onOpenLogin={(prompt) => openAuthModal('login', prompt)}
          onOpenProfile={() => setProfileModalOpen(true)}
          onOpenAdminFolder={handleOpenAdminFolder}
          onOpenDozentenStudio={isDozentUser ? handleOpenDozentenStudio : undefined}
          onOpenOralExaminer={currentUser ? handleOpenOralExaminer : undefined}
          onOpenLeseprobe={() => {
            syncBrowserPublicPath(PUBLIC_ROUTE_PATHS.lehrbuch, 'push');
            setRoute({ view: 'lehrbuch-leseprobe' });
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onOpenNewsroom={() => {
            syncBrowserPublicPath(PUBLIC_ROUTE_PATHS.newsroom, 'push');
            setRoute({ view: 'newsroom' });
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onLogout={handleLogout}
          lockedLevelNotice={lockedLevelNotice}
          onDismissLockedNotice={() => setLockedLevelNotice(null)}
        />
      )}

      {route.view === 'catalog' &&
        hasLevelAccess(route.level) && (
          <CatalogScreen
            level={route.level}
            exercises={ALL_EXERCISES}
            progressMap={progressMap}
            selectedCategory={selectedCategory}
            searchQuery={searchQuery}
            onlyExtra={onlyExtra}
            visitorSummary={visitorSummary}
            currentUser={currentUser}
            onChangeLevel={(lvl) => handleSelectLevel(lvl, onlyExtra)}
            onChangeCategory={setSelectedCategory}
            onChangeSearch={setSearchQuery}
            onToggleOnlyExtra={setOnlyExtra}
            onSelectExercise={handleSelectExercise}
            onStartRandomCategory={handleStartRandomCategory}
            onOpenVisitorDetails={handleOpenVisitorDetails}
            onBackToProviders={() => handleOpenLevelProviders(route.level)}
            onGoHome={() =>
              route.level === 'B1' || route.level === 'B2'
                ? setRoute({ view: 'prep', level: route.level, tab: 'dashboard' })
                : setRoute({ view: 'welcome' })
            }
            onOpenLearningCenter={() => handleOpenLearningCenter(route.level)}
            lockedLevelNotice={lockedLevelNotice}
            onDismissLockedNotice={() => setLockedLevelNotice(null)}
          />
        )}

      {route.view === 'exercise' &&
        activeExercise &&
        hasLevelAccess(activeExercise.level) && (
          <>
            {activeExercise.category === 'lesen-1' && (
              <LesenTeil1View
                key={`${activeExercise.id}-${exerciseSessionNonce}`}
                exercise={activeExercise}
                variantNotice={variantNotice}
                onNextVariant={() => handleNextVariant(activeExercise)}
                onComplete={(s, m) => handleSaveProgress(activeExercise.id, s, m)}
                onBackToCatalog={() =>
                  setRoute({ view: 'catalog', level: activeExercise.level })
                }
                onBackToHome={() => setRoute({ view: 'welcome' })}
              />
            )}
            {activeExercise.category === 'lesen-2' && (
              <LesenTeil2View
                key={`${activeExercise.id}-${exerciseSessionNonce}`}
                exercise={activeExercise}
                variantNotice={variantNotice}
                onNextVariant={() => handleNextVariant(activeExercise)}
                onComplete={(s, m) => handleSaveProgress(activeExercise.id, s, m)}
                onBackToCatalog={() =>
                  setRoute({ view: 'catalog', level: activeExercise.level })
                }
                onBackToHome={() => setRoute({ view: 'welcome' })}
              />
            )}
            {activeExercise.category === 'lesen-3' && (
              <LesenTeil3View
                key={`${activeExercise.id}-${exerciseSessionNonce}`}
                exercise={activeExercise}
                variantNotice={variantNotice}
                onNextVariant={() => handleNextVariant(activeExercise)}
                onComplete={(s, m) => handleSaveProgress(activeExercise.id, s, m)}
                onBackToCatalog={() =>
                  setRoute({ view: 'catalog', level: activeExercise.level })
                }
                onBackToHome={() => setRoute({ view: 'welcome' })}
              />
            )}
            {activeExercise.category === 'sprachbausteine-1' && (
              <Sprachbausteine1View
                key={`${activeExercise.id}-${exerciseSessionNonce}`}
                exercise={activeExercise}
                variantNotice={variantNotice}
                onNextVariant={() => handleNextVariant(activeExercise)}
                onComplete={(s, m) => handleSaveProgress(activeExercise.id, s, m)}
                onBackToCatalog={() =>
                  setRoute({ view: 'catalog', level: activeExercise.level })
                }
                onBackToHome={() => setRoute({ view: 'welcome' })}
              />
            )}
            {activeExercise.category === 'sprachbausteine-2' && (
              <Sprachbausteine2View
                key={`${activeExercise.id}-${exerciseSessionNonce}`}
                exercise={activeExercise}
                variantNotice={variantNotice}
                onNextVariant={() => handleNextVariant(activeExercise)}
                onComplete={(s, m) => handleSaveProgress(activeExercise.id, s, m)}
                onBackToCatalog={() =>
                  setRoute({ view: 'catalog', level: activeExercise.level })
                }
                onBackToHome={() => setRoute({ view: 'welcome' })}
              />
            )}
            {activeExercise.category === 'hoeren' && (
              <HoerenView
                exercise={activeExercise}
                onComplete={(s, m) => handleSaveProgress(activeExercise.id, s, m)}
                onBackToCatalog={() =>
                  setRoute({ view: 'catalog', level: activeExercise.level })
                }
                onBackToHome={() => setRoute({ view: 'welcome' })}
              />
            )}
            {activeExercise.category === 'schreiben' && (
              <SchreibenView
                exercise={activeExercise}
                serverDraftText={serverDrafts[activeExercise.id]?.text}
                onSaveDraft={handleSaveWritingDraft}
                onComplete={(s, m) => handleSaveProgress(activeExercise.id, s, m)}
                onBackToCatalog={() =>
                  setRoute({ view: 'catalog', level: activeExercise.level })
                }
                onBackToHome={() => setRoute({ view: 'welcome' })}
              />
            )}
            {activeExercise.category === 'sprechen' && (
              <SprechenView
                exercise={activeExercise}
                isCompleted={progressMap[activeExercise.id]?.completed === true}
                onMarkCompleted={() => handleSaveProgress(activeExercise.id, 1, 1)}
                onBackToCatalog={() =>
                  setRoute({ view: 'catalog', level: activeExercise.level })
                }
                onBackToHome={() => setRoute({ view: 'welcome' })}
              />
            )}
            {activeExercise.category === 'grammatik' && (
              <GrammatikView
                exercise={activeExercise}
                onComplete={(s, m) => handleSaveProgress(activeExercise.id, s, m)}
                onBackToCatalog={() =>
                  setRoute({ view: 'catalog', level: activeExercise.level })
                }
                onBackToHome={() => setRoute({ view: 'welcome' })}
              />
            )}
            {activeExercise.category === 'tipps' && (
              <TippsView
                exercise={activeExercise}
                isCompleted={progressMap[activeExercise.id]?.completed === true}
                onMarkCompleted={() => handleSaveProgress(activeExercise.id, 1, 1)}
                onBackToCatalog={() =>
                  setRoute({ view: 'catalog', level: activeExercise.level })
                }
                onBackToHome={() => setRoute({ view: 'welcome' })}
              />
            )}
            {activeExercise.category === 'modelltest' && (
              <ModelltestView
                key={`${activeExercise.id}-${exerciseSessionNonce}`}
                exercise={activeExercise}
                allExercises={ALL_EXERCISES}
                previouslyCompleted={progressMap[activeExercise.id]?.completed === true}
                serverDraftText={serverDrafts[activeExercise.id]?.text}
                onSaveDraft={handleSaveWritingDraft}
                onComplete={(s, m) => handleSaveProgress(activeExercise.id, s, m)}
                onBackToCatalog={() =>
                  setRoute({ view: 'catalog', level: activeExercise.level })
                }
                onBackToHome={() => setRoute({ view: 'welcome' })}
              />
            )}
            <FooterVisitorBar
              variant="light"
              visitorSummary={visitorSummary}
              isAdmin={false}
              onOpenVisitorDetails={handleOpenVisitorDetails}
            />
          </>
        )}

      <AuthModal
        open={authModalOpen}
        initialMode={authModalMode}
        initialAdminView={authInitialAdminView}
        lang={uiLang}
        defaultProvider={preferredProvider}
        accessPrompt={authAccessPrompt}
        initialError={authInitialError}
        initialErrorCode={authInitialErrorCode}
        initialUnauthorizedDomain={authInitialUnauthorizedDomain}
        initialStatusNotice={authStatusNotice}
        localProgressMap={progressMap}
        onAuthFlowStart={() => {
          authActionInFlightRef.current = true;
        }}
        onAuthFlowEnd={() => {
          authActionInFlightRef.current = false;
        }}
        onClose={() => {
          setAuthModalOpen(false);
          setAuthInitialError(null);
          setAuthInitialErrorCode(null);
          setAuthInitialUnauthorizedDomain(null);
          setAuthInitialAdminView(false);
          setAuthStatusNotice(null);
          setAuthAccessPrompt(null);
        }}
        onAuthenticated={applyAuthenticatedSession}
        onOpenLegalDocument={openLegalDocument}
      />

      <UserProfileModal
        open={profileModalOpen}
        user={currentUser}
        completedCount={Object.values(progressMap).filter((p) => p.completed).length}
        lang={uiLang}
        onClose={() => setProfileModalOpen(false)}
        onSaveProfile={handleSaveOwnProfile}
        onOpenAdminFolder={handleOpenAdminFolder}
        onLogout={handleLogout}
        onDeleteAccount={handleDeleteOwnAccount}
        onOpenLegalDocument={openLegalDocument}
      />

      <FreemiumUnlockModal
        open={Boolean(approvalModalArea)}
        user={currentUser}
        areaLabel={approvalModalArea}
        onClose={() => setApprovalModalArea(null)}
        onOpenAuth={() =>
          openAuthModal('register', buildLockedAreaPrompt(approvalModalArea ?? undefined))
        }
        onBackToFreeSet={() => setApprovalModalArea(null)}
      />

      <FirstLoginWelcomeModal
        open={firstLoginWelcomeOpen || localWelcomePreviewStatus !== null}
        isPreview={localWelcomePreviewStatus !== null}
        user={
          currentUser ??
          (localWelcomePreviewStatus
            ? {
                fullName: 'Youssef Benali',
                email: 'youssef.benali@example.com',
                status: localWelcomePreviewStatus,
              }
            : null)
        }
        config={welcomePopupConfig}
        onClose={() => {
          if (localWelcomePreviewStatus !== null) {
            setLocalWelcomePreviewStatus(null);
            return;
          }
          dismissFirstLoginWelcome();
        }}
        onStartActive={() => {
          if (localWelcomePreviewStatus !== null) {
            setLocalWelcomePreviewStatus(null);
            return;
          }
          dismissFirstLoginWelcome();
          setRoute({ view: 'welcome' });
        }}
        onTryFreeExercises={() => {
          if (localWelcomePreviewStatus !== null) {
            setLocalWelcomePreviewStatus(null);
            handleOpenLearningCenter();
            return;
          }
          dismissFirstLoginWelcome();
          handleOpenLearningCenter();
        }}
      />

      <LegalDocumentModal
        open={legalModalOpen}
        initialTab={legalModalTab}
        onClose={() => setLegalModalOpen(false)}
      />

      <VipPortalModal
        open={vipPortalOpen}
        currentUser={currentUser}
        onClose={() => setVipPortalOpen(false)}
        onOpenLogin={() => openAuthModal('login')}
        onVipStatusChanged={(nextStatus) =>
          setCurrentUser((prev) => (prev ? { ...prev, vipStatus: nextStatus } : null))
        }
      />

      <IntroVideoModal
        isOpen={isIntroOpen}
        onClose={() => {
          markIntroVideoSeen();
          setIsIntroOpen(false);
        }}
      />

      <div className="gg-no-print">
        <SelectionTranslatePopover />
        <FloatingWhatsAppButton />
        <ContactAdminModal />
        <PrivacyConsentNotice
          forceOpen={privacyNoticeOpen}
          onCloseForceOpen={() => setPrivacyNoticeOpen(false)}
        />
        {route.view !== 'leseprobe-a1' && (
          <ContentProtectionGuard
            showWatermark={
              route.view !== 'welcome' &&
              route.view !== 'admin' &&
              route.view !== 'grammar-worksheets' &&
              route.view !== 'career-studio' &&
              route.view !== 'lehrbuch-leseprobe' &&
              route.view !== 'newsroom'
            }
            watermarkUserLabel={currentUser?.fullName || null}
            isAdminBypass={isDozentUser || shouldBypassContentProtection(currentUser)}
          />
        )}
      </div>
    </ContactProvider>
  );
}
