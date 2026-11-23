import { useEffect, useRef, useState } from 'react';
import { CatalogScreen } from './components/CatalogScreen';
import { FooterVisitorBar } from './components/FooterVisitorBar';
import { NotificationPopover } from './components/NotificationPopover';
import { ProviderSelectionScreen } from './components/ProviderSelectionScreen';
import { ProviderWorkspaceScreen } from './components/ProviderWorkspaceScreen';
import { WelcomeScreen } from './components/WelcomeScreen';
import { ContactAdminModal } from './components/contact/ContactAdminModal';
import { FloatingWhatsAppButton } from './components/contact/FloatingWhatsAppButton';
import { LearningCenterScreen } from './components/learningCenter/LearningCenterScreen';
import { ContactProvider } from './context/ContactContext';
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
import type {
  LearningCenterCategory,
  LearningCenterLevel,
  LearningCenterProgress,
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
  toggleCompletedTopic,
  toggleFavoriteTopic,
  toggleLearnedWord,
  toggleReviewWord,
  updateLearningGoals,
} from './utils/learningCenterStorage';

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
  | {
      view: 'learning-center';
      initialLevel?: LearningCenterLevel;
      initialCategory?: LearningCenterCategory;
    };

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
    const requested = getInitialRequestedLevel();
    return requested && !isLevelReleased(requested)
      ? `Niveau ${requested} ist noch nicht freigeschaltet. Aktuell ist der Lernbereich A1 vollständig für dich geöffnet.`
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

  useEffect(() => {
    saveLearningCenterProgress(learningCenterProgress);
  }, [learningCenterProgress]);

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
                : route.view === 'learning-center'
                  ? 'Deutsch-Lernzentrum'
                  : 'Startseite';
    void recordWebsiteVisit(initialLabel, null)
      .then((summary) => {
        setVisitorSummary({
          totalVisits: summary.totalVisits,
          uniqueVisitors: summary.uniqueVisitors,
          todayVisits: summary.todayVisits,
        });
      })
      .catch(() => {});
  }, []);

  const handleChangeLang = (nextLang: UiLanguage) => {
    setUiLang(nextLang);
  };

  const handleChangeProvider = (nextProvider: ExamProvider) => {
    setPreferredProvider(nextProvider);
  };

  const handleMarkAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const handleOpenVisitorDetails = () => {};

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
    if (!canAccessLevel(level, false)) {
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
    if (!canAccessLevel(level, false)) {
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
    if (!canAccessLevel(exercise.level, false)) {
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
    if (!canAccessLevel(level, false)) {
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
  };

  const handleSaveWritingDraft = (exerciseId: string, text: string) => {
    const nextDrafts: Record<string, WritingDraftEntry> = {
      ...serverDrafts,
      [exerciseId]: { exerciseId, text, updatedAt: new Date().toISOString() },
    };
    setServerDrafts(nextDrafts);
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
  };

  const handleWritingEvaluationComplete = (ev: WritingAiEvaluation) => {
    const nextEvaluations = [ev, ...writingEvaluations.filter((x) => x.id !== ev.id)].slice(0, 30);
    setWritingEvaluations(nextEvaluations);
    handleSaveProgress(ev.taskId, ev.estimatedPercentage, 100);
  };

  const handleSpeakingFeedbackComplete = (fb: SpeakingAiFeedback) => {
    const nextFeedback = [fb, ...speakingEvaluations.filter((x) => x.id !== fb.id)].slice(0, 30);
    setSpeakingEvaluations(nextFeedback);
    handleSaveProgress(fb.taskId, fb.estimatedPercentage, 100);
  };

  const handleSaveSimulation = (record: ExamSimulationRecord) => {
    const nextSims = [record, ...simulationHistory].slice(0, 40);
    setSimulationHistory(nextSims);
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
  };

  const activeExercise =
    route.view === 'exercise'
      ? ALL_EXERCISES.find((e) => e.id === route.exerciseId)
      : undefined;

  const openClassicCategory = (level: PrepLevel, category?: string) => {
    if (!canAccessLevel(level, false)) {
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
    setLockedLevelNotice(null);
    setRoute({ view: 'learning-center', initialLevel, initialCategory });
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

  return (
    <ContactProvider>
      <NotificationPopover
        open={notifOpen}
        notifications={notifications}
        onClose={() => setNotifOpen(false)}
        onMarkAllRead={handleMarkAllRead}
        onSelectLevel={(lvl) => handleOpenLevelProviders(lvl)}
      />

      {/* Deutsch-Lernzentrum | مركز تعلم اللغة الألمانية (A1–C2) */}
      {route.view === 'learning-center' && (
        <LearningCenterScreen
          initialLevel={route.initialLevel}
          initialCategory={route.initialCategory}
          progress={learningCenterProgress}
          visitorSummary={visitorSummary}
          onToggleCompletedTopic={handleToggleLcTopic}
          onToggleLearnedWord={handleToggleLcLearnedWord}
          onToggleReviewWord={handleToggleLcReviewWord}
          onToggleFavorite={handleToggleLcFavorite}
          onSaveNote={handleSaveLcNote}
          onUpdateLearningGoals={handleUpdateLcGoals}
          onCompleteQuiz={handleCompleteLcQuiz}
          onUpdatePreferences={handleUpdateLcPreferences}
          onBackToGoGermany={() => setRoute({ view: 'welcome' })}
        />
      )}

      {/* Step 2: Provider Selection Page (telc, Goethe-Zertifikat, ÖSD) for A1–C1 */}
      {route.view === 'provider-select' && (
        <ProviderSelectionScreen
          level={route.level}
          exercises={ALL_EXERCISES}
          progressMap={progressMap}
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
          onOpenVisitorDetails={handleOpenVisitorDetails}
          onOpenLearningCenter={() => handleOpenLearningCenter(route.level)}
        />
      )}

      {/* Step 3: Dedicated Goethe-Zertifikat / ÖSD Workspace */}
      {route.view === 'provider-workspace' &&
        canAccessLevel(route.level, false) && (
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
        canAccessLevel(route.level, false) && (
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
        ((route.view === 'prep' ||
          route.view === 'catalog' ||
          route.view === 'exercise' ||
          route.view === 'provider-workspace') &&
          !canAccessLevel(route.level, false))) && (
        <WelcomeScreen
          exercises={ALL_EXERCISES}
          progressMap={progressMap}
          unreadNotifications={unreadCount}
          visitorSummary={visitorSummary}
          lang={uiLang}
          onChangeLang={handleChangeLang}
          onToggleNotifications={() => setNotifOpen((o) => !o)}
          onOpenVisitorDetails={handleOpenVisitorDetails}
          onOpenLevelProviders={handleOpenLevelProviders}
          onSelectExtraLevel={(lvl) => handleSelectLevel(lvl, true)}
          onOpenLearningCenter={(lvl) => handleOpenLearningCenter(lvl)}
          lockedLevelNotice={lockedLevelNotice}
          onDismissLockedNotice={() => setLockedLevelNotice(null)}
        />
      )}

      {route.view === 'catalog' &&
        canAccessLevel(route.level, false) && (
          <CatalogScreen
            level={route.level}
            exercises={ALL_EXERCISES}
            progressMap={progressMap}
            selectedCategory={selectedCategory}
            searchQuery={searchQuery}
            onlyExtra={onlyExtra}
            visitorSummary={visitorSummary}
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
        canAccessLevel(activeExercise.level, false) && (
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

      <FloatingWhatsAppButton />
      <ContactAdminModal />
    </ContactProvider>
  );
}
