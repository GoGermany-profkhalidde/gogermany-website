import { getRedirectResult, onAuthStateChanged, signOut } from 'firebase/auth';
import { useEffect, useMemo, useRef, useState } from 'react';
import { AdminFolderScreen, type AdminFolderTab } from './components/AdminFolderScreen';
import { AuthModal } from './components/AuthModal';
import { auth } from './firebase';
import { CatalogScreen } from './components/CatalogScreen';
import { FooterVisitorBar } from './components/FooterVisitorBar';
import { GoGermanyAssistant } from './components/GoGermanyAssistant';
import { NotificationPopover } from './components/NotificationPopover';
import { ProviderSelectionScreen } from './components/ProviderSelectionScreen';
import { ProviderWorkspaceScreen } from './components/ProviderWorkspaceScreen';
import { WelcomeScreen } from './components/WelcomeScreen';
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
import { ProviderSimulationView } from './components/prep/ProviderSimulationView';
import { SpeakingExaminerView } from './components/prep/SpeakingExaminerView';
import { VocabTrainerView } from './components/prep/VocabTrainerView';
import { WritingTrainerView } from './components/prep/WritingTrainerView';
import { INITIAL_NOTIFICATIONS } from './data/categories';
import { ALL_EXERCISES } from './data/exercises';
import type {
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
  fetchPublishedLessons,
  recordWebsiteVisit,
} from './utils/apiClient';
import { mapFirebaseAuthError } from './utils/firebaseAuthHelpers';
import {
  ensureFirestoreUserDocument,
  syncFirestoreUserProgress,
  type HydratedFirebaseSession,
} from './utils/firebaseUserService';
import {
  canAccessLevel,
  isLevelReleased,
  type CategoryFilter,
} from './utils/examLogic';
import {
  isDynamicTextCategory,
  pickNextExerciseInPool,
  type DynamicTextCategory,
} from './utils/exerciseVariants';
import {
  buildAssistantStudentSummary,
  computePrepDashboardAnalytics,
} from './utils/prepAnalytics';

const PROGRESS_STORAGE_KEY = 'telc-pruefungen-progress-v1';
const NOTIF_STORAGE_KEY = 'telc-pruefungen-notifications-v1';
const SEEN_VARIANTS_STORAGE_KEY = 'telc-pruefungen-seen-variants-v1';
const UI_LANG_STORAGE_KEY = 'gogermany-ui-lang-v1';
const PROVIDER_STORAGE_KEY = 'gogermany-exam-provider-v1';
const VOCAB_MASTERY_STORAGE_KEY = 'gogermany-vocab-mastery-v1';

type ViewState =
  | { view: 'welcome' }
  | { view: 'provider-select'; level: ExamLevel }
  | { view: 'provider-workspace'; level: ExamLevel; provider: Exclude<ExamProvider, 'telc'> }
  | { view: 'prep'; level: PrepLevel; tab: PrepWorkspaceTab }
  | { view: 'catalog'; level: ExamLevel }
  | { view: 'exercise'; level: ExamLevel; exerciseId: string }
  | { view: 'admin' };

function isExamLevel(val: string | null): val is ExamLevel {
  return val === 'A1' || val === 'A2' || val === 'B1' || val === 'B2' || val === 'C1';
}

function getInitialRequestedLevel(): ExamLevel | null {
  if (typeof window !== 'undefined') {
    const params = new URLSearchParams(window.location.search);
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

  // Firebase Auth session (persists across reloads via onAuthStateChanged)
  const [authToken, setAuthToken] = useState<string | null>(null);
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(null);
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

  const [authModalOpen, setAuthModalOpen] = useState<boolean>(false);
  const [authModalError, setAuthModalError] = useState<string | null>(null);
  const [pendingLevelNav, setPendingLevelNav] = useState<{
    level: ExamLevel;
    extraOnly: boolean;
    preferPrep?: boolean;
  } | null>(null);
  const [authPromptMessage, setAuthPromptMessage] = useState<string | null>(null);
  const [lockedLevelNotice, setLockedLevelNotice] = useState<string | null>(() => {
    const requested = getInitialRequestedLevel();
    return requested && !isLevelReleased(requested)
      ? `Niveau ${requested} ist noch nicht freigeschaltet. Aktuell ist der Lernbereich A1 vollständig für dich geöffnet.`
      : null;
  });
  const [adminInitialTab, setAdminInitialTab] = useState<AdminFolderTab>('students');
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

  const latestProgressMapRef = useRef(progressMap);
  const hydratedUidRef = useRef<string | null>(null);

  useEffect(() => {
    latestProgressMapRef.current = progressMap;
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

  // Load published custom lessons created by Prof. Khalid
  useEffect(() => {
    void fetchPublishedLessons()
      .then((res) => setCustomLessons(res.lessons))
      .catch(() => {});
  }, [route.view]);

  const unreadCount = notifications.filter((n) => !n.read).length;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [route]);

  // Record initial website visit once per page load
  useEffect(() => {
    if (initialVisitRecordedRef.current) return;
    initialVisitRecordedRef.current = true;
    const initialLabel =
      route.view === 'provider-select'
        ? `Anbieterwahl ${route.level}`
        : route.view === 'provider-workspace'
          ? `${route.provider.toUpperCase()} ${route.level}`
          : route.view === 'prep'
            ? `Prüfungsvorbereitung ${route.level}`
            : route.view === 'catalog'
              ? `Katalog ${route.level}`
              : route.view === 'exercise'
                ? `Übung ${route.level}`
                : 'Startseite';
    void recordWebsiteVisit(initialLabel, authToken)
      .then((summary) => {
        setVisitorSummary({
          totalVisits: summary.totalVisits,
          uniqueVisitors: summary.uniqueVisitors,
          todayVisits: summary.todayVisits,
        });
      })
      .catch(() => {});
  }, []);

  // Keep Firebase Google login state across page reloads & handle redirect sign-in fallback
  useEffect(() => {
    let active = true;

    void getRedirectResult(auth).catch((err) => {
      if (!active) return;
      const mapped = mapFirebaseAuthError(err);
      setAuthModalError(mapped.message);
      setAuthModalOpen(true);
    });

    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      if (!active) return;

      if (!firebaseUser) {
        hydratedUidRef.current = null;
        setAuthToken(null);
        setCurrentUser(null);
        setServerDrafts({});
        setWritingEvaluations([]);
        setSpeakingEvaluations([]);
        setSimulationHistory([]);
        setAssignments([]);
        setRoute((prev) => {
          if (
            prev.view === 'admin' ||
            prev.view === 'prep' ||
            ((prev.view === 'catalog' ||
              prev.view === 'exercise' ||
              prev.view === 'provider-workspace') &&
              !canAccessLevel(prev.level, false))
          ) {
            return { view: 'welcome' };
          }
          return prev;
        });
        return;
      }

      // Refresh Firebase ID token in background
      void firebaseUser
        .getIdToken()
        .then((idToken) => {
          if (active) setAuthToken(idToken);
        })
        .catch(() => {});

      // Skip redundant Firestore hydration if AuthModal just hydrated this uid
      if (hydratedUidRef.current === firebaseUser.uid) {
        return;
      }

      hydratedUidRef.current = firebaseUser.uid;
      void ensureFirestoreUserDocument(firebaseUser, latestProgressMapRef.current)
        .then((session) => {
          if (!active) return;
          setCurrentUser(session.user);
          setProgressMap((prev) => ({ ...prev, ...session.progressMap }));
          setServerDrafts(session.writingDrafts);
          setVocabMastery((prev) => ({ ...prev, ...session.vocabMastery }));
          setWritingEvaluations(session.writingEvaluations);
          setSpeakingEvaluations(session.speakingEvaluations);
          setSimulationHistory(session.simulationHistory);
          setAssignments(session.assignments);
          if (session.user.preferredProvider) {
            setPreferredProvider(session.user.preferredProvider);
          }
          if (session.user.uiLanguage) {
            setUiLang(session.user.uiLanguage);
          }
        })
        .catch((err) => {
          console.error('Failed to restore Firebase user profile:', err);
          hydratedUidRef.current = null;
        });
    });

    return () => {
      active = false;
      unsubscribe();
    };
  }, []);

  const handleChangeLang = (nextLang: UiLanguage) => {
    setUiLang(nextLang);
    if (currentUser) {
      void syncFirestoreUserProgress(currentUser.id, { uiLanguage: nextLang }).catch(
        () => {}
      );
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
    if (currentUser?.role === 'admin') {
      setAdminInitialTab('activity');
      setRoute({ view: 'admin' });
    }
  };

  const handleAuthenticated = (session: HydratedFirebaseSession) => {
    hydratedUidRef.current = session.user.id;
    setCurrentUser(session.user);
    setAuthModalError(null);
    const pending = pendingLevelNav;
    setPendingLevelNav(null);
    setAuthPromptMessage(null);

    if (auth.currentUser) {
      void auth.currentUser
        .getIdToken()
        .then((idToken) => setAuthToken(idToken))
        .catch(() => {});
    }

    const merged = { ...progressMap, ...session.progressMap };
    setProgressMap(merged);
    setServerDrafts(session.writingDrafts);
    setVocabMastery((prev) => ({ ...prev, ...session.vocabMastery }));
    setWritingEvaluations(session.writingEvaluations);
    setSpeakingEvaluations(session.speakingEvaluations);
    setSimulationHistory(session.simulationHistory);
    setAssignments(session.assignments);
    if (session.user.preferredProvider) {
      setPreferredProvider(session.user.preferredProvider);
    }
    if (session.user.uiLanguage) {
      setUiLang(session.user.uiLanguage);
    }

    if (session.user.role === 'admin') {
      if (pending) {
        if (pending.preferPrep && (pending.level === 'B1' || pending.level === 'B2')) {
          setRoute({ view: 'prep', level: pending.level, tab: 'dashboard' });
        } else {
          setSelectedCategory('alle');
          setSearchQuery('');
          setOnlyExtra(pending.extraOnly);
          setRoute({ view: 'catalog', level: pending.level });
        }
      } else {
        setAdminInitialTab('students');
        setRoute({ view: 'admin' });
      }
      return;
    }

    if (pending && canAccessLevel(pending.level, true, session.user.role)) {
      if (pending.preferPrep && (pending.level === 'B1' || pending.level === 'B2')) {
        setRoute({ view: 'prep', level: pending.level, tab: 'dashboard' });
      } else {
        setSelectedCategory('alle');
        setSearchQuery('');
        setOnlyExtra(pending.extraOnly);
        setRoute({ view: 'catalog', level: pending.level });
      }
    }
  };

  const handleLogout = () => {
    hydratedUidRef.current = null;
    setAuthToken(null);
    setCurrentUser(null);
    setServerDrafts({});
    setWritingEvaluations([]);
    setSpeakingEvaluations([]);
    setSimulationHistory([]);
    setAssignments([]);
    setPendingLevelNav(null);
    setAuthPromptMessage(null);
    setAuthModalError(null);
    void signOut(auth).catch(() => {});
    if (
      route.view === 'admin' ||
      route.view === 'prep' ||
      ((route.view === 'catalog' ||
        route.view === 'exercise' ||
        route.view === 'provider-workspace') &&
        !canAccessLevel(route.level, false))
    ) {
      setRoute({ view: 'welcome' });
    }
  };

  const showLockedLevelFeedback = (level: ExamLevel) => {
    setLockedLevelNotice(
      uiLang === 'ar'
        ? `المستوى ${level} غير مفتوح بعد. حالياً المستوى A1 مفتوح بالكامل للتعلم.`
        : `Niveau ${level} ist noch nicht freigeschaltet. Aktuell ist der Lernbereich A1 vollständig für dich geöffnet.`
    );
  };

  const handleOpenLevelProviders = (level: ExamLevel) => {
    setLockedLevelNotice(null);
    setRoute({ view: 'provider-select', level });
  };

  const handleSelectProviderFromStep2 = (level: ExamLevel, provider: ExamProvider) => {
    if (!canAccessLevel(level, Boolean(currentUser), currentUser?.role)) {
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
    if (!canAccessLevel(level, Boolean(currentUser), currentUser?.role)) {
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
    if (!canAccessLevel(exercise.level, Boolean(currentUser), currentUser?.role)) {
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
    if (!canAccessLevel(level, Boolean(currentUser), currentUser?.role)) {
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
    const nextProgressMap = {
      ...progressMap,
      [exerciseId]: entry,
    };
    setProgressMap(nextProgressMap);

    if (currentUser) {
      void syncFirestoreUserProgress(currentUser.id, {
        progressMap: nextProgressMap,
      }).catch(() => {});
    }
  };

  const handleSaveWritingDraft = (exerciseId: string, text: string) => {
    const nextDrafts = {
      ...serverDrafts,
      [exerciseId]: { exerciseId, text, updatedAt: new Date().toISOString() },
    };
    setServerDrafts(nextDrafts);
    if (currentUser) {
      void syncFirestoreUserProgress(currentUser.id, {
        writingDrafts: nextDrafts,
      }).catch(() => {});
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
    const nextVocab = { ...vocabMastery, [wordId]: nextEntry };
    setVocabMastery(nextVocab);
    if (currentUser) {
      void syncFirestoreUserProgress(currentUser.id, {
        vocabMastery: nextVocab,
      }).catch(() => {});
    }
  };

  const handleWritingEvaluationComplete = (ev: WritingAiEvaluation) => {
    const nextList = [ev, ...writingEvaluations.filter((x) => x.id !== ev.id)].slice(0, 30);
    setWritingEvaluations(nextList);
    handleSaveProgress(ev.taskId, ev.estimatedPercentage, 100);
    if (currentUser) {
      void syncFirestoreUserProgress(currentUser.id, {
        writingEvaluations: nextList,
      }).catch(() => {});
    }
  };

  const handleSpeakingFeedbackComplete = (fb: SpeakingAiFeedback) => {
    const nextList = [fb, ...speakingEvaluations.filter((x) => x.id !== fb.id)].slice(0, 30);
    setSpeakingEvaluations(nextList);
    handleSaveProgress(fb.taskId, fb.estimatedPercentage, 100);
    if (currentUser) {
      void syncFirestoreUserProgress(currentUser.id, {
        speakingEvaluations: nextList,
      }).catch(() => {});
    }
  };

  const handleSaveSimulation = (record: ExamSimulationRecord) => {
    const nextHistory = [record, ...simulationHistory].slice(0, 40);
    setSimulationHistory(nextHistory);
    if (currentUser) {
      void syncFirestoreUserProgress(currentUser.id, {
        simulationHistory: nextHistory,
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
            completedAt:
              status === 'completed' ? new Date().toISOString() : a.completedAt,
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

  // Build personalized assistant context from active B1/B2 dashboard state
  const assistantContext = useMemo(() => {
    if (route.view === 'prep') {
      const analytics = computePrepDashboardAnalytics({
        level: route.level,
        provider: preferredProvider,
        allExercises: ALL_EXERCISES,
        progressMap,
        vocabMastery,
        writingEvaluations,
        speakingEvaluations,
        simulationHistory,
        assignments,
      });
      return {
        level: route.level,
        provider: preferredProvider,
        category: route.tab,
        studentSummary: buildAssistantStudentSummary(analytics),
      };
    }
    if (route.view === 'exercise' && activeExercise) {
      return {
        level: activeExercise.level,
        provider: preferredProvider,
        category: activeExercise.category,
        exerciseTitle: activeExercise.title,
      };
    }
    if (route.view === 'provider-workspace') {
      return {
        level: route.level,
        provider: route.provider,
      };
    }
    if (route.view === 'provider-select') {
      return {
        level: route.level,
        provider: preferredProvider,
      };
    }
    if (route.view === 'catalog') {
      return {
        level: route.level,
        provider: 'telc' as ExamProvider,
      };
    }
    return undefined;
  }, [
    route,
    preferredProvider,
    progressMap,
    vocabMastery,
    writingEvaluations,
    speakingEvaluations,
    simulationHistory,
    assignments,
    activeExercise,
  ]);

  const openClassicCategory = (level: PrepLevel, category?: string) => {
    if (!canAccessLevel(level, Boolean(currentUser), currentUser?.role)) {
      showLockedLevelFeedback(level);
      return;
    }
    setSelectedCategory((category as CategoryFilter) || 'alle');
    setSearchQuery('');
    setOnlyExtra(false);
    setRoute({ view: 'catalog', level });
  };

  return (
    <>
      <NotificationPopover
        open={notifOpen}
        notifications={notifications}
        onClose={() => setNotifOpen(false)}
        onMarkAllRead={handleMarkAllRead}
        onSelectLevel={(lvl) => handleOpenLevelProviders(lvl)}
      />

      <AuthModal
        open={authModalOpen}
        accessPrompt={authPromptMessage}
        initialError={authModalError}
        localProgressMap={progressMap}
        onClose={() => {
          setAuthModalOpen(false);
          setPendingLevelNav(null);
          setAuthPromptMessage(null);
          setAuthModalError(null);
        }}
        onAuthenticated={handleAuthenticated}
      />

      {route.view === 'admin' && currentUser?.role === 'admin' && (
        <AdminFolderScreen
          token={null}
          adminEmail={currentUser.email}
          adminName={currentUser.fullName}
          adminPhotoURL={currentUser.photoURL}
          initialTab={adminInitialTab}
          onBackHome={() => setRoute({ view: 'welcome' })}
          onLogout={handleLogout}
        />
      )}

      {/* Step 2: Provider Selection Page (telc, Goethe-Zertifikat, ÖSD) for A1–C1 */}
      {route.view === 'provider-select' && (
        <ProviderSelectionScreen
          level={route.level}
          exercises={ALL_EXERCISES}
          progressMap={progressMap}
          currentUser={currentUser}
          visitorSummary={visitorSummary}
          lang={uiLang}
          lockedNotice={lockedLevelNotice}
          onDismissLockedNotice={() => setLockedLevelNotice(null)}
          onChangeLang={handleChangeLang}
          onSelectProvider={handleSelectProviderFromStep2}
          onJumpToOpenA1={() => handleOpenLevelProviders('A1')}
          onBackToLevels={() => {
            setLockedLevelNotice(null);
            setRoute({ view: 'welcome' });
          }}
          onOpenAuth={() => {
            setPendingLevelNav(null);
            setAuthPromptMessage(null);
            setAuthModalError(null);
            setAuthModalOpen(true);
          }}
          onOpenAdminFolder={() => {
            setAdminInitialTab('students');
            setRoute({ view: 'admin' });
          }}
          onOpenVisitorDetails={handleOpenVisitorDetails}
          onLogout={handleLogout}
        />
      )}

      {/* Step 3: Dedicated Goethe-Zertifikat / ÖSD Workspace (A1 Open; A2/C1 Admin Preview) */}
      {route.view === 'provider-workspace' &&
        canAccessLevel(route.level, Boolean(currentUser), currentUser?.role) && (
          <ProviderWorkspaceScreen
            level={route.level}
            provider={route.provider}
            progressMap={progressMap}
            currentUser={currentUser}
            visitorSummary={visitorSummary}
            lang={uiLang}
            onChangeLang={handleChangeLang}
            onSaveProgress={handleSaveProgress}
            onBackToProviders={() => handleOpenLevelProviders(route.level)}
            onGoHome={() => setRoute({ view: 'welcome' })}
            onOpenAuth={() => {
              setPendingLevelNav(null);
              setAuthPromptMessage(null);
              setAuthModalError(null);
              setAuthModalOpen(true);
            }}
            onOpenAdminFolder={() => {
              setAdminInitialTab('students');
              setRoute({ view: 'admin' });
            }}
            onOpenVisitorDetails={handleOpenVisitorDetails}
            onLogout={handleLogout}
          />
        )}

      {/* B1 & B2 Comprehensive Prüfungsvorbereitung Workspace (Strictly Separate B1 / B2) */}
      {route.view === 'prep' &&
        canAccessLevel(route.level, Boolean(currentUser), currentUser?.role) && (
          <div className="min-h-screen flex flex-col justify-between bg-[#F8FAFC] text-slate-900">
            <div>
              <PrepShellHeader
                level={route.level}
                provider={preferredProvider}
                activeTab={route.tab}
                lang={uiLang}
                currentUser={currentUser}
                onChangeLang={handleChangeLang}
                onSelectTab={(tab) => setRoute({ view: 'prep', level: route.level, tab })}
                onBackToProviders={() => handleOpenLevelProviders(route.level)}
                onGoHome={() => setRoute({ view: 'welcome' })}
                onOpenAuth={() => {
                  setPendingLevelNav(null);
                  setAuthPromptMessage(null);
                  setAuthModalError(null);
                  setAuthModalOpen(true);
                }}
                onOpenAdmin={() => {
                  setAdminInitialTab('students');
                  setRoute({ view: 'admin' });
                }}
                onLogout={handleLogout}
              />

              <main className="pb-16">
              {route.tab === 'dashboard' && (
                <PrepDashboardScreen
                  level={route.level}
                  provider={preferredProvider}
                  lang={uiLang}
                  studentName={currentUser?.fullName}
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
              isAdmin={currentUser?.role === 'admin'}
              onOpenVisitorDetails={handleOpenVisitorDetails}
            />
          </div>
        )}

      {(route.view === 'welcome' ||
        ((route.view === 'prep' ||
          route.view === 'catalog' ||
          route.view === 'exercise' ||
          route.view === 'provider-workspace') &&
          !canAccessLevel(route.level, Boolean(currentUser), currentUser?.role))) && (
        <WelcomeScreen
          exercises={ALL_EXERCISES}
          progressMap={progressMap}
          unreadNotifications={unreadCount}
          currentUser={currentUser}
          visitorSummary={visitorSummary}
          lang={uiLang}
          onChangeLang={handleChangeLang}
          onToggleNotifications={() => setNotifOpen((o) => !o)}
          onOpenAuth={() => {
            setPendingLevelNav(null);
            setAuthPromptMessage(null);
            setAuthModalError(null);
            setAuthModalOpen(true);
          }}
          onOpenAdminFolder={() => {
            setAdminInitialTab('students');
            setRoute({ view: 'admin' });
          }}
          onOpenVisitorDetails={handleOpenVisitorDetails}
          onLogout={handleLogout}
          onOpenLevelProviders={handleOpenLevelProviders}
          onSelectExtraLevel={(lvl) => handleSelectLevel(lvl, true)}
          lockedLevelNotice={lockedLevelNotice}
          onDismissLockedNotice={() => setLockedLevelNotice(null)}
        />
      )}

      {route.view === 'catalog' &&
        canAccessLevel(route.level, Boolean(currentUser), currentUser?.role) && (
          <CatalogScreen
            level={route.level}
            exercises={ALL_EXERCISES}
            progressMap={progressMap}
            selectedCategory={selectedCategory}
            searchQuery={searchQuery}
            onlyExtra={onlyExtra}
            currentUser={currentUser}
            visitorSummary={visitorSummary}
            onChangeLevel={(lvl) => handleSelectLevel(lvl, onlyExtra)}
            onChangeCategory={setSelectedCategory}
            onChangeSearch={setSearchQuery}
            onToggleOnlyExtra={setOnlyExtra}
            onSelectExercise={handleSelectExercise}
            onStartRandomCategory={handleStartRandomCategory}
            onOpenAuth={() => {
              setPendingLevelNav(null);
              setAuthPromptMessage(null);
              setAuthModalError(null);
              setAuthModalOpen(true);
            }}
            onOpenAdminFolder={() => {
              setAdminInitialTab('students');
              setRoute({ view: 'admin' });
            }}
            onOpenVisitorDetails={handleOpenVisitorDetails}
            onLogout={handleLogout}
            onBackToProviders={() => handleOpenLevelProviders(route.level)}
            onGoHome={() =>
              route.level === 'B1' || route.level === 'B2'
                ? setRoute({ view: 'prep', level: route.level, tab: 'dashboard' })
                : setRoute({ view: 'welcome' })
            }
            lockedLevelNotice={lockedLevelNotice}
            onDismissLockedNotice={() => setLockedLevelNotice(null)}
          />
        )}

      {route.view === 'exercise' &&
        activeExercise &&
        canAccessLevel(activeExercise.level, Boolean(currentUser), currentUser?.role) && (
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
              isAdmin={currentUser?.role === 'admin'}
              onOpenVisitorDetails={handleOpenVisitorDetails}
            />
          </>
        )}

      {route.view !== 'admin' && (
        <GoGermanyAssistant pageContext={assistantContext} authToken={null} />
      )}
    </>
  );
}
