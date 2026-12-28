import {
  ArrowRight,
  Award,
  Bell,
  Briefcase,
  Compass,
  Crown,
  FileText,
  FolderLock,
  Home,
  Landmark,
  Lock,
  LogIn,
  LogOut,
  Play,
  Settings2,
  User,
  X,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import type { PublicVisitorSummary, UserProfile } from '../../types/account';
import type { DeutschlandSectionId } from '../../types/deutschlandCenter';
import type {
  ExamLevel,
  Exercise,
  ExerciseProgress,
  UiLanguage,
} from '../../types/exam';
import type { ExamCenterProvider } from '../../types/examCenter';
import type { GrammarVocabTabId } from '../../types/grammarWorksheets';
import type { LearningCenterLevel } from '../../types/learningCenter';
import type {
  LiveCefrLevel,
  LiveExamProvider,
  LiveExamSkill,
} from '../../types/liveAiGenerator';
import { isEntryHubLevel, type EntryHubLevel } from '../../utils/levelHubCatalog';
import {
  buildSplitScreenPracticePayload,
  type SkillExerciseCard,
  type SkillSubpageId,
  type SplitScreenPracticePayload,
} from '../../utils/skillSubpageLogic';
import {
  loadDashboardStore,
  recordDashboardActivity,
  saveDashboardStore,
  type DashboardActivityStore,
  type RoadmapStationId,
} from '../../utils/studentDashboardLogic';
import { BrandLogo } from '../BrandLogo';
import { DirectShareLinkButton } from '../common/DirectShareLinkButton';
import { FooterVisitorBar } from '../FooterVisitorBar';
import {
  parsePublicRouteFromLocation,
  PUBLIC_ROUTE_PATHS,
  serializePublicRoutePath,
  syncBrowserPublicPath,
} from '../../utils/publicRouteLogic';
import { OnboardingVideoModal } from '../OnboardingVideoModal';
import { FreemiumUnlockModal } from '../FreemiumUnlockModal';
import { QuickStartTestView } from '../levelHub/QuickStartTestView';
import { StudyPlanHangmanModal } from '../levelHub/StudyPlanHangmanModal';
import { emitLiveActivity } from '../../utils/liveMonitoringClient';
import {
  buildLockedAreaPrompt,
  hasFullApprovedPlatformAccess,
} from '../../utils/platformAuthGuard';
import { getTelcB2OfficialExamByNumber } from '../../data/telcB2OfficialCatalog';
import type {
  ActiveTelcB2AlleTeileExercise,
  TelcB2AlleTeileProgressMap,
  TelcB2GridSectionKey,
  TelcB2ModuleTabId,
} from '../../types/telcB2AlleTeile';
import type {
  TelcB2LesenTeil1ProgressMap,
  TelcB2LesenTeil1Topic,
} from '../../types/telcB2LesenTeil1';
import type { TelcB2SubtestTabId } from '../../types/telcB2Official';
import type {
  UnifiedExamLevel,
  UnifiedExamProvider,
  UnifiedExamTabId,
} from '../../types/unifiedExamTraining';
import {
  getHoerenTopicsBySection,
  isHoerenSection,
  isTelcB2GridTopicUnlocked,
  isTelcB2SchreibenTaskUnlocked,
  loadTelcB2AlleTeileProgress,
  mergeTelcB2AlleTeileProgress,
  pickMixedItem,
  saveTelcB2AlleTeileProgress,
  TELC_B2_GRID_SECTION_CONFIG,
  TELC_B2_LESEN_TEIL2_TOPICS,
  TELC_B2_LESEN_TEIL3_TOPICS,
  TELC_B2_SB_TEIL1_TOPICS,
  TELC_B2_SB_TEIL2_TOPICS,
  TELC_B2_SCHREIBEN_TASKS,
} from '../../utils/telcB2AlleTeileLogic';
import {
  loadTelcB2LesenTeil1Progress,
  mergeTelcB2LesenTeil1Progress,
  pickMixedTelcB2LesenTeil1Topic,
  saveTelcB2LesenTeil1Progress,
  TELC_B2_LESEN_TEIL1_TOPICS,
} from '../../utils/telcB2LesenTeil1Logic';
import { UnifiedExamTrainingView } from '../examTraining/UnifiedExamTrainingView';
import { TelcB2AlleTeileExerciseView } from '../telcB2Official/TelcB2AlleTeileExerciseView';
import { TelcB2LesenTeil1ExerciseView } from '../telcB2Official/TelcB2LesenTeil1ExerciseView';
import { TelcB2OfficialExamView } from '../telcB2Official/TelcB2OfficialExamView';
import { TelcLevelExamRunner } from '../telcLevels/TelcLevelExamRunner';
import type {
  TelcJuniorExam,
  TelcLevelProgressMap,
  TelcLevelTabId,
} from '../../types/telcLevels';
import {
  isTelcJuniorExamUnlocked,
  loadTelcLevelProgress,
  mergeTelcLevelProgress,
  saveTelcLevelProgress,
} from '../../utils/telcLevelEngine';
import type { ExamCenterLaunchOptions } from '../WelcomeScreen';
import { LiveAiExamTrainer } from '../liveAi/LiveAiExamTrainer';
import { B1TelcSpezialWorkspace } from '../telcSpezial/B1TelcSpezialWorkspace';
import { B2TelcSpezialWorkspace } from '../telcSpezial/B2TelcSpezialWorkspace';
import { B2TelcSpezial2Workspace } from '../telcSpezial/B2TelcSpezial2Workspace';
import { CareerAusbildungWorkspace } from './CareerAusbildungWorkspace';
import { ExamWorkspaceHub } from './ExamWorkspaceHub';
import {
  LearnLevelWorkspace,
  type LearnCategoryId,
} from './LearnLevelWorkspace';
import type { SelfStudyLevelAreaId } from '../../utils/selfStudyDrilldownLogic';
import { SplitScreenPracticeView } from './SplitScreenPracticeView';
import { TwoPathHomeView } from './TwoPathHomeView';
import {
  TwoPathExamProviderSelector,
  TwoPathLevelSelector,
} from './TwoPathStepSelector';

export interface StudentDashboardShellProps {
  exercises: Exercise[];
  progressMap: Record<string, ExerciseProgress>;
  vocabMasteryCount?: number;
  unreadNotifications?: number;
  visitorSummary: PublicVisitorSummary;
  currentUser: UserProfile | null;
  lang: UiLanguage;
  selectedHubLevel: EntryHubLevel | null;
  onSelectHubLevel: (level: EntryHubLevel | null) => void;
  onChangeLang?: (lang: UiLanguage) => void;
  onToggleNotifications?: () => void;
  onOpenVisitorDetails: () => void;
  onOpenLevelProviders: (level: ExamLevel) => void;
  onOpenC2Level?: () => void;
  onSelectExtraLevel: (level: ExamLevel) => void;
  onOpenLearningCenter: (level?: LearningCenterLevel) => void;
  onOpenExamCenter: (options: ExamCenterLaunchOptions) => void;
  onOpenDeutschlandCenter?: (section?: DeutschlandSectionId) => void;
  onOpenCareerStudio?: (tool?: 'home' | 'cv' | 'cover-letter') => void;
  onOpenVideoStudio?: () => void;
  onOpenDictationTrainer?: () => void;
  onOpenPronunciationTrainer?: () => void;
  onOpenGrammarVocab: (tab?: GrammarVocabTabId) => void;
  onOpenAusbildungMarokko?: () => void;
  grammarVocabLocked?: boolean;
  careerStudioLocked?: boolean;
  onOpenVipPortal?: () => void;
  onOpenRegister: () => void;
  onOpenLogin: (prompt?: string) => void;
  onOpenProfile: () => void;
  onOpenAdminFolder: () => void;
  onOpenDozentenStudio?: () => void;
  onOpenOralExaminer?: () => void;
  onOpenLeseprobe?: () => void;
  onOpenNewsroom?: () => void;
  onLogout: () => void;
  lockedLevelNotice?: string | null;
  onDismissLockedNotice?: () => void;
}

type TwoPathNavState =
  | { step: 'home' }
  | { step: 'learn-level' }
  | {
      step: 'learn-workspace';
      level: LiveCefrLevel;
      initialCategory?: LearnCategoryId | null;
    }
  | { step: 'exam-level' }
  | { step: 'exam-provider'; level: LiveCefrLevel }
  | {
      step: 'exam-workspace';
      level: LiveCefrLevel;
      provider: ExamCenterProvider;
      skill: SkillSubpageId | null;
    }
  | { step: 'career-hub' };

function toEntryHubLevel(level: LiveCefrLevel): EntryHubLevel {
  return isEntryHubLevel(level) ? level : 'B2';
}

interface InitialShellPublicRouteState {
  navState: TwoPathNavState;
  activeB1TelcSpezial: boolean;
  activeB2TelcSpezial: boolean;
  b2SpezialInitialMode: 'default' | 'schreiben';
  activeB2TelcSpezial2: boolean;
}

function resolveShellStateFromLocation(): InitialShellPublicRouteState {
  const fallback: InitialShellPublicRouteState = {
    navState: { step: 'home' },
    activeB1TelcSpezial: false,
    activeB2TelcSpezial: false,
    b2SpezialInitialMode: 'default',
    activeB2TelcSpezial2: false,
  };
  if (typeof window === 'undefined') return fallback;
  const parsed = parsePublicRouteFromLocation(
    window.location.pathname,
    window.location.search,
    window.location.hash
  );
  if (!parsed) return fallback;

  switch (parsed.kind) {
    case 'learn-level':
      return { ...fallback, navState: { step: 'learn-level' } };
    case 'learn-workspace':
      return { ...fallback, navState: { step: 'learn-workspace', level: parsed.level } };
    case 'exam-level':
      return { ...fallback, navState: { step: 'exam-level' } };
    case 'exam-provider':
      return { ...fallback, navState: { step: 'exam-provider', level: parsed.level } };
    case 'exam-workspace':
      return {
        ...fallback,
        navState: {
          step: 'exam-workspace',
          level: parsed.level,
          provider: parsed.provider,
          skill: parsed.skill,
        },
      };
    case 'telc-b1-spezial':
      return {
        ...fallback,
        navState: { step: 'exam-level' },
        activeB1TelcSpezial: true,
      };
    case 'telc-b2-spezial':
      return {
        ...fallback,
        navState: { step: 'exam-level' },
        activeB2TelcSpezial: true,
        b2SpezialInitialMode: 'default',
      };
    case 'telc-b2-schreiben':
      return {
        ...fallback,
        navState: { step: 'exam-level' },
        activeB2TelcSpezial: true,
        b2SpezialInitialMode: 'schreiben',
      };
    case 'telc-b2-spezial-2':
      return {
        ...fallback,
        navState: { step: 'exam-level' },
        activeB2TelcSpezial2: true,
      };
    case 'self-study-career':
      return {
        ...fallback,
        navState: { step: 'career-hub' },
      };
    default:
      return fallback;
  }
}

function getCanonicalPathForNavState(state: TwoPathNavState): string | null {
  switch (state.step) {
    case 'home':
      return PUBLIC_ROUTE_PATHS.home;
    case 'learn-level':
      return serializePublicRoutePath({ kind: 'learn-level' });
    case 'learn-workspace':
      return serializePublicRoutePath({ kind: 'learn-workspace', level: state.level });
    case 'exam-level':
      return serializePublicRoutePath({ kind: 'exam-level' });
    case 'exam-provider':
      return serializePublicRoutePath({ kind: 'exam-provider', level: state.level });
    case 'exam-workspace':
      return serializePublicRoutePath({
        kind: 'exam-workspace',
        level: state.level,
        provider: state.provider,
        skill: state.skill,
      });
    case 'career-hub':
      return PUBLIC_ROUTE_PATHS.selfStudyCareer;
  }
}

export function StudentDashboardShell({
  exercises,
  unreadNotifications = 0,
  visitorSummary,
  currentUser,
  lang,
  onSelectHubLevel,
  onChangeLang,
  onToggleNotifications,
  onOpenVisitorDetails,
  onOpenC2Level,
  onOpenExamCenter,
  onOpenDeutschlandCenter,
  onOpenCareerStudio,
  onOpenGrammarVocab,
  onOpenAusbildungMarokko,
  grammarVocabLocked = false,
  careerStudioLocked = false,
  onOpenVipPortal,
  onOpenRegister,
  onOpenLogin,
  onOpenProfile,
  onOpenAdminFolder,
  onOpenDozentenStudio,
  onOpenOralExaminer,
  onOpenLeseprobe,
  onOpenNewsroom,
  onLogout,
  lockedLevelNotice,
  onDismissLockedNotice,
}: StudentDashboardShellProps) {
  const isAdmin = currentUser?.role === 'admin';
  const userId = currentUser?.id ?? null;

  const [activityStore, setActivityStore] = useState<DashboardActivityStore>(() =>
    loadDashboardStore(userId)
  );

  const initialRouteState = resolveShellStateFromLocation();

  // Deep-link aware start state (defaults to the clean 3-Card Start Page)
  const [navState, setNavState] = useState<TwoPathNavState>(
    () => initialRouteState.navState
  );
  const [activePractice, setActivePractice] =
    useState<SplitScreenPracticePayload | null>(null);
  const [activeUnifiedExam, setActiveUnifiedExam] = useState<{
    provider: UnifiedExamProvider;
    level: UnifiedExamLevel;
    initialTab: UnifiedExamTabId;
  } | null>(null);
  const [activeLiveAiExam, setActiveLiveAiExam] = useState<{
    provider: LiveExamProvider;
    level: LiveCefrLevel;
    skill: LiveExamSkill;
  } | null>(null);
  const [activeTelcB2Official, setActiveTelcB2Official] = useState<{
    examId: string;
    initialTab: TelcB2SubtestTabId;
  } | null>(null);
  const [telcB2LesenT1Progress, setTelcB2LesenT1Progress] =
    useState<TelcB2LesenTeil1ProgressMap>(() => loadTelcB2LesenTeil1Progress(userId));
  const [telcB2AlleTeileProgress, setTelcB2AlleTeileProgress] =
    useState<TelcB2AlleTeileProgressMap>(() => loadTelcB2AlleTeileProgress(userId));
  const [telcJuniorProgress, setTelcJuniorProgress] = useState<TelcLevelProgressMap>(
    () => loadTelcLevelProgress(userId)
  );
  const [activeTelcJuniorExam, setActiveTelcJuniorExam] = useState<{
    exam: TelcJuniorExam;
    initialTab: TelcLevelTabId;
  } | null>(null);
  const [telcB2ActiveTab, setTelcB2ActiveTab] = useState<TelcB2ModuleTabId>('lesen-t1');
  const [activeTelcB2LesenT1, setActiveTelcB2LesenT1] = useState<{
    topic: TelcB2LesenTeil1Topic;
    isMixed: boolean;
  } | null>(null);
  const [activeTelcB2AlleTeile, setActiveTelcB2AlleTeile] =
    useState<ActiveTelcB2AlleTeileExercise | null>(null);
  const [activeB1TelcSpezial, setActiveB1TelcSpezial] = useState<boolean>(
    () => initialRouteState.activeB1TelcSpezial
  );
  const [activeB2TelcSpezial, setActiveB2TelcSpezial] = useState<boolean>(
    () => initialRouteState.activeB2TelcSpezial
  );
  const [b2SpezialInitialMode, setB2SpezialInitialMode] = useState<'default' | 'schreiben'>(
    () => initialRouteState.b2SpezialInitialMode
  );
  const [activeB2TelcSpezial2, setActiveB2TelcSpezial2] = useState<boolean>(
    () => initialRouteState.activeB2TelcSpezial2
  );

  // Sync Browser Back/Forward & hash navigation cleanly across all public sections
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const handleHistoryChange = () => {
      const next = resolveShellStateFromLocation();
      setActivePractice(null);
      setActiveUnifiedExam(null);
      setActiveLiveAiExam(null);
      setActiveTelcB2Official(null);
      setActiveTelcB2LesenT1(null);
      setActiveTelcB2AlleTeile(null);
      setActiveTelcJuniorExam(null);
      setActiveB1TelcSpezial(next.activeB1TelcSpezial);
      setActiveB2TelcSpezial(next.activeB2TelcSpezial);
      setB2SpezialInitialMode(next.b2SpezialInitialMode);
      setActiveB2TelcSpezial2(next.activeB2TelcSpezial2);
      setNavState(next.navState);
    };
    window.addEventListener('popstate', handleHistoryChange);
    window.addEventListener('hashchange', handleHistoryChange);
    return () => {
      window.removeEventListener('popstate', handleHistoryChange);
      window.removeEventListener('hashchange', handleHistoryChange);
    };
  }, []);

  const [hangmanModalLevel, setHangmanModalLevel] = useState<EntryHubLevel | null>(
    null
  );
  const [quickTestModal, setQuickTestModal] = useState<{
    open: boolean;
    level: EntryHubLevel;
    stationToComplete?: RoadmapStationId;
    titleDe: string;
  }>({ open: false, level: 'B1', titleDe: 'Kurztest' });
  const [careerModalOpen, setCareerModalOpen] = useState(false);
  const [onboardingOpen, setOnboardingOpen] = useState(false);
  const [approvalModalArea, setApprovalModalArea] = useState<string | null>(null);

  // Keep user activity store and TELC B2 progress in sync on login/logout
  useEffect(() => {
    setActivityStore(loadDashboardStore(userId));
    setTelcB2LesenT1Progress(loadTelcB2LesenTeil1Progress(userId));
    setTelcB2AlleTeileProgress(loadTelcB2AlleTeileProgress(userId));
  }, [userId]);

  const currentLevel: EntryHubLevel =
    navState.step === 'learn-workspace' ||
    navState.step === 'exam-provider' ||
    navState.step === 'exam-workspace'
      ? toEntryHubLevel(navState.level)
      : 'B1';

  const hasFullSkillAccess = hasFullApprovedPlatformAccess(currentUser);
  const firstName = currentUser?.fullName?.trim().split(/\s+/)[0] ?? null;

  const requestProtectedAccess = (areaLabel?: string) => {
    setApprovalModalArea(areaLabel || 'GoGermany Vollzugang');
  };

  // Report sub-navigation & exercise starts live into Firestore visitor monitoring
  useEffect(() => {
    if (activeLiveAiExam) {
      const prov =
        activeLiveAiExam.provider === 'goethe'
          ? 'Goethe'
          : activeLiveAiExam.provider === 'oesd'
            ? 'ÖSD'
            : 'TELC';
      emitLiveActivity({
        kind: 'activity',
        page: `Prüfungstraining · ${prov} ${activeLiveAiExam.level} (${activeLiveAiExam.skill})`,
        area: 'Prüfungszentrum',
        activity: `Startet ${prov} ${activeLiveAiExam.level} · ${activeLiveAiExam.skill}`,
        level: activeLiveAiExam.level,
        provider: activeLiveAiExam.provider,
      });
      return;
    }
    if (activePractice) {
      emitLiveActivity({
        kind: 'activity',
        page: `Übung · ${activePractice.level} (${activePractice.title})`,
        area: 'Deutsch-Lernzentrum',
        activity: `Startet Übung: ${activePractice.title}`,
        level: activePractice.level,
        provider: activePractice.provider,
      });
      return;
    }
    if (activeUnifiedExam) {
      emitLiveActivity({
        kind: 'activity',
        page: `Prüfungstraining · ${activeUnifiedExam.provider.toUpperCase()} ${activeUnifiedExam.level}`,
        area: 'Prüfungszentrum',
        activity: `Trainiert ${activeUnifiedExam.provider.toUpperCase()} ${activeUnifiedExam.level} (${activeUnifiedExam.initialTab})`,
        level: activeUnifiedExam.level,
        provider: activeUnifiedExam.provider,
      });
      return;
    }
    if (activeTelcB2Official) {
      emitLiveActivity({
        kind: 'activity',
        page: `TELC B2 Modellprüfung (${activeTelcB2Official.initialTab})`,
        area: 'Prüfungszentrum',
        activity: `Startet TELC B2 Modellprüfung`,
        level: 'B2',
        provider: 'telc',
      });
      return;
    }
    if (activeTelcB2LesenT1) {
      emitLiveActivity({
        kind: 'activity',
        page: `TELC B2 Lesen Teil 1 · ${activeTelcB2LesenT1.topic.topic}`,
        area: 'Prüfungszentrum',
        activity: `Übt TELC B2 Lesen T1: ${activeTelcB2LesenT1.topic.topic}`,
        level: 'B2',
        provider: 'telc',
      });
      return;
    }
    if (activeTelcB2AlleTeile) {
      emitLiveActivity({
        kind: 'activity',
        page: `TELC B2 · ${activeTelcB2AlleTeile.section}`,
        area: 'Prüfungszentrum',
        activity: `Übt TELC B2 (${activeTelcB2AlleTeile.section})`,
        level: 'B2',
        provider: 'telc',
      });
      return;
    }
    if (activeB1TelcSpezial) {
      emitLiveActivity({
        kind: 'activity',
        page: 'B1 telc Spezial · Teil 1–4',
        area: 'Prüfungszentrum',
        activity: 'Trainiert B1 telc Spezial (Teil 1–4)',
        level: 'B1',
        provider: 'telc',
      });
      return;
    }
    if (activeB2TelcSpezial) {
      emitLiveActivity({
        kind: 'activity',
        page: 'B2 telc Spezial · Teil 1–4',
        area: 'Prüfungszentrum',
        activity: 'Trainiert B2 telc Spezial (Teil 1–4)',
        level: 'B2',
        provider: 'telc',
      });
      return;
    }
    if (activeB2TelcSpezial2) {
      emitLiveActivity({
        kind: 'activity',
        page: 'B2 telc Spezial 2 · 71 Themen-Sets (Komplett)',
        area: 'Prüfungszentrum',
        activity: 'Trainiert B2 telc Spezial 2 (01–71)',
        level: 'B2',
        provider: 'telc',
      });
      return;
    }

    if (navState.step === 'learn-level') {
      emitLiveActivity({
        kind: 'pageview',
        page: 'Deutsch lernen · Niveauwahl',
        area: 'Deutsch-Lernzentrum',
        activity: 'Wählt Sprachniveau (A1–C2)',
      });
    } else if (navState.step === 'learn-workspace') {
      emitLiveActivity({
        kind: 'pageview',
        page: `Deutsch lernen · ${navState.level}`,
        area: 'Deutsch-Lernzentrum',
        activity: `Lernt Deutsch ${navState.level}`,
        level: navState.level,
      });
    } else if (navState.step === 'exam-level') {
      emitLiveActivity({
        kind: 'pageview',
        page: 'Prüfungsvorbereitung · Niveauwahl',
        area: 'Prüfungszentrum',
        activity: 'Wählt Prüfungsniveau (A1–C2)',
      });
    } else if (navState.step === 'exam-provider') {
      emitLiveActivity({
        kind: 'pageview',
        page: `Prüfungsvorbereitung · ${navState.level} Anbieter`,
        area: 'Prüfungszentrum',
        activity: `Wählt Anbieter für ${navState.level}`,
        level: navState.level,
      });
    } else if (navState.step === 'exam-workspace') {
      emitLiveActivity({
        kind: 'pageview',
        page: `Prüfungsvorbereitung · ${navState.provider.toUpperCase()} ${navState.level}`,
        area: 'Prüfungszentrum',
        activity: `Öffnet ${navState.provider.toUpperCase()} ${navState.level}`,
        level: navState.level,
        provider: navState.provider,
      });
    } else if (navState.step === 'career-hub') {
      emitLiveActivity({
        kind: 'pageview',
        page: 'Ausbildung & Bewerbungs-Studio',
        area: 'Deutschland-Zentrum',
        activity: 'Öffnet Ausbildung & Bewerbungs-Studio',
      });
    }
  }, [
    navState,
    activePractice,
    activeLiveAiExam,
    activeUnifiedExam,
    activeTelcB2Official,
    activeTelcB2LesenT1,
    activeTelcB2AlleTeile,
    activeB1TelcSpezial,
    activeB2TelcSpezial,
    activeB2TelcSpezial2,
  ]);

  const scrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const markActivity = (level: LiveCefrLevel, stationId?: RoadmapStationId) => {
    const legacy = toEntryHubLevel(level);
    const next = recordDashboardActivity(activityStore, legacy, stationId);
    setActivityStore(next);
    saveDashboardStore(userId, next);
  };

  const persistLevelSelection = (
    level: LiveCefrLevel,
    provider?: ExamCenterProvider
  ) => {
    const legacy = toEntryHubLevel(level);
    const updated: DashboardActivityStore = {
      ...activityStore,
      lastLevel: legacy,
      ...(provider ? { lastProvider: provider } : {}),
    };
    setActivityStore(updated);
    saveDashboardStore(userId, updated);
    onSelectHubLevel(legacy);
  };

  const navigateShellPublicState = (next: TwoPathNavState) => {
    setNavState(next);
    const canonicalPath = getCanonicalPathForNavState(next);
    if (canonicalPath) {
      syncBrowserPublicPath(canonicalPath, 'push');
    }
    scrollTop();
  };

  const openB1TelcSpezialView = () => {
    setActiveB2TelcSpezial(false);
    setActiveB2TelcSpezial2(false);
    setActiveB1TelcSpezial(true);
    syncBrowserPublicPath(PUBLIC_ROUTE_PATHS.telcB1Spezial, 'push');
    scrollTop();
  };

  const openB2TelcSpezialView = (mode: 'default' | 'schreiben' = 'default') => {
    setActiveB1TelcSpezial(false);
    setActiveB2TelcSpezial2(false);
    setB2SpezialInitialMode(mode);
    setActiveB2TelcSpezial(true);
    syncBrowserPublicPath(
      mode === 'schreiben'
        ? PUBLIC_ROUTE_PATHS.telcB2Schreiben
        : PUBLIC_ROUTE_PATHS.telcB2Spezial,
      'push'
    );
    scrollTop();
  };

  const openB2TelcSpezial2View = () => {
    setActiveB1TelcSpezial(false);
    setActiveB2TelcSpezial(false);
    setActiveB2TelcSpezial2(true);
    syncBrowserPublicPath(PUBLIC_ROUTE_PATHS.telcB2Spezial2, 'push');
    scrollTop();
  };

  const restoreNavStateUrlAfterSpecial = () => {
    const fallbackPath = getCanonicalPathForNavState(navState) ?? PUBLIC_ROUTE_PATHS.examLevel;
    syncBrowserPublicPath(fallbackPath, 'push');
    scrollTop();
  };

  const goHome = () => {
    setActivePractice(null);
    setActiveUnifiedExam(null);
    setActiveLiveAiExam(null);
    setActiveTelcB2Official(null);
    setActiveTelcB2LesenT1(null);
    setActiveTelcB2AlleTeile(null);
    setActiveB1TelcSpezial(false);
    setActiveB2TelcSpezial(false);
    setB2SpezialInitialMode('default');
    setActiveB2TelcSpezial2(false);
    setNavState({ step: 'home' });
    onSelectHubLevel(null);
    syncBrowserPublicPath(PUBLIC_ROUTE_PATHS.home, 'push');
    scrollTop();
  };

  const goToSelfStudyLevels = () => {
    setActivePractice(null);
    setActiveUnifiedExam(null);
    setActiveLiveAiExam(null);
    setActiveTelcB2Official(null);
    setActiveTelcB2LesenT1(null);
    setActiveTelcB2AlleTeile(null);
    setActiveB1TelcSpezial(false);
    setActiveB2TelcSpezial(false);
    setB2SpezialInitialMode('default');
    setActiveB2TelcSpezial2(false);
    syncBrowserPublicPath(PUBLIC_ROUTE_PATHS.selfStudy, 'push');
    setNavState({ step: 'home' });
    scrollTop();
  };

  const handleSelectSelfStudyLevelArea = (
    level: LiveCefrLevel,
    area: SelfStudyLevelAreaId
  ) => {
    persistLevelSelection(level);
    switch (area) {
      case 'grammatik':
        navigateShellPublicState({
          step: 'learn-workspace',
          level,
          initialCategory: 'grammatik',
        });
        return;
      case 'wortschatz':
        navigateShellPublicState({
          step: 'learn-workspace',
          level,
          initialCategory: 'wortschatz',
        });
        return;
      case 'uebungsblaetter':
        navigateShellPublicState({
          step: 'learn-workspace',
          level,
          initialCategory: 'uebungen',
        });
        return;
      case 'hoeren':
        navigateShellPublicState({
          step: 'exam-workspace',
          level,
          provider: 'telc',
          skill: 'hoeren',
        });
        return;
      case 'lesen':
        navigateShellPublicState({
          step: 'exam-workspace',
          level,
          provider: 'telc',
          skill: 'lesen',
        });
        return;
      case 'schreiben':
        navigateShellPublicState({
          step: 'exam-workspace',
          level,
          provider: 'telc',
          skill: 'schreiben',
        });
        return;
      case 'sprechen':
        if (level === 'B1' || level === 'B2') {
          if (currentUser && onOpenOralExaminer) {
            onOpenOralExaminer();
          } else {
            syncBrowserPublicPath(PUBLIC_ROUTE_PATHS.selfStudyOralExaminer, 'push');
          }
          return;
        }
        navigateShellPublicState({
          step: 'exam-workspace',
          level,
          provider: 'telc',
          skill: 'sprechen',
        });
        return;
      case 'pruefungstraining':
        navigateShellPublicState({
          step: 'exam-provider',
          level,
        });
        return;
    }
  };

  const openTelcB2AlleTeileById = (
    section: TelcB2GridSectionKey,
    topicId: string,
    isMixed = false
  ) => {
    if (section === 'lesenTeil2') {
      const topic = TELC_B2_LESEN_TEIL2_TOPICS.find((t) => t.id === topicId);
      if (topic) setActiveTelcB2AlleTeile({ section, topic, isMixed });
    } else if (section === 'lesenTeil3') {
      const topic = TELC_B2_LESEN_TEIL3_TOPICS.find((t) => t.id === topicId);
      if (topic) setActiveTelcB2AlleTeile({ section, topic, isMixed });
    } else if (section === 'sprachbausteineTeil1') {
      const topic = TELC_B2_SB_TEIL1_TOPICS.find((t) => t.id === topicId);
      if (topic) setActiveTelcB2AlleTeile({ section, topic, isMixed });
    } else if (section === 'sprachbausteineTeil2') {
      const topic = TELC_B2_SB_TEIL2_TOPICS.find((t) => t.id === topicId);
      if (topic) setActiveTelcB2AlleTeile({ section, topic, isMixed });
    } else {
      const topic = getHoerenTopicsBySection(section).find((t) => t.id === topicId);
      if (topic) setActiveTelcB2AlleTeile({ section, topic, isMixed });
    }
    scrollTop();
  };

  const startMixedTelcB2AlleTeile = (
    section: TelcB2GridSectionKey,
    excludeId?: string
  ) => {
    if (section === 'lesenTeil2') {
      const picked = pickMixedItem(
        TELC_B2_LESEN_TEIL2_TOPICS,
        (t) => isTelcB2GridTopicUnlocked(t, hasFullSkillAccess, isAdmin),
        telcB2AlleTeileProgress,
        excludeId
      );
      if (picked) setActiveTelcB2AlleTeile({ section, topic: picked, isMixed: true });
    } else if (section === 'lesenTeil3') {
      const picked = pickMixedItem(
        TELC_B2_LESEN_TEIL3_TOPICS,
        (t) => isTelcB2GridTopicUnlocked(t, hasFullSkillAccess, isAdmin),
        telcB2AlleTeileProgress,
        excludeId
      );
      if (picked) setActiveTelcB2AlleTeile({ section, topic: picked, isMixed: true });
    } else if (section === 'sprachbausteineTeil1') {
      const picked = pickMixedItem(
        TELC_B2_SB_TEIL1_TOPICS,
        (t) => isTelcB2GridTopicUnlocked(t, hasFullSkillAccess, isAdmin),
        telcB2AlleTeileProgress,
        excludeId
      );
      if (picked) setActiveTelcB2AlleTeile({ section, topic: picked, isMixed: true });
    } else if (section === 'sprachbausteineTeil2') {
      const picked = pickMixedItem(
        TELC_B2_SB_TEIL2_TOPICS,
        (t) => isTelcB2GridTopicUnlocked(t, hasFullSkillAccess, isAdmin),
        telcB2AlleTeileProgress,
        excludeId
      );
      if (picked) setActiveTelcB2AlleTeile({ section, topic: picked, isMixed: true });
    } else {
      const picked = pickMixedItem(
        getHoerenTopicsBySection(section),
        (t) => isTelcB2GridTopicUnlocked(t, hasFullSkillAccess, isAdmin),
        telcB2AlleTeileProgress,
        excludeId
      );
      if (picked) setActiveTelcB2AlleTeile({ section, topic: picked, isMixed: true });
    }
    scrollTop();
  };

  const startMixedTelcB2Schreiben = (excludeId?: string) => {
    const picked = pickMixedItem(
      TELC_B2_SCHREIBEN_TASKS,
      (t) => isTelcB2SchreibenTaskUnlocked(t, hasFullSkillAccess, isAdmin),
      telcB2AlleTeileProgress,
      excludeId
    );
    if (picked) {
      setActiveTelcB2AlleTeile({ section: 'schreiben', task: picked, isMixed: true });
      scrollTop();
    }
  };

  const launchCompleteExams = (
    level: LiveCefrLevel,
    provider: ExamCenterProvider = 'telc'
  ) => {
    if (!hasFullSkillAccess) {
      requestProtectedAccess(`Komplette Modellprüfungen (${provider.toUpperCase()} ${level})`);
      return;
    }
    markActivity(level);
    if (provider === 'telc' && (level === 'B1' || level === 'B2')) {
      onOpenExamCenter({
        level,
        provider: 'telc',
        tab: 'telc-sim',
        telcHubTab: 'exams',
      });
      return;
    }
    onOpenExamCenter({
      level,
      provider,
      tab: 'catalog',
    });
  };

  const handleStartSkillCard = (card: SkillExerciseCard) => {
    if (card.isSimulation || card.skill === 'komplett') {
      launchCompleteExams(card.level, card.provider);
      return;
    }
    const payload = buildSplitScreenPracticePayload(card);
    if (payload) {
      setActivePractice(payload);
      scrollTop();
    } else {
      launchCompleteExams(card.level, card.provider);
    }
  };

  const handleUnlockSkillCard = (card: SkillExerciseCard) => {
    requestProtectedAccess(`${card.title} (Deutsch ${card.level})`);
  };

  const handleOpenFullGrammar = (level: LiveCefrLevel) => {
    if (!hasFullSkillAccess || grammarVocabLocked) {
      requestProtectedAccess(`Grammatik-Arbeitsblätter (${level})`);
      return;
    }
    markActivity(level, 'grammar');
    onOpenGrammarVocab(toEntryHubLevel(level));
  };

  const handleOpenFullVocab = (level: LiveCefrLevel) => {
    if (!hasFullSkillAccess || grammarVocabLocked) {
      requestProtectedAccess(`Wortschatz-Training (${level})`);
      return;
    }
    markActivity(level, 'words');
    onOpenGrammarVocab('vocab');
  };

  // Shared modals rendered across both Home and sub-steps
  const renderSharedModals = () => (
    <>
      {/* HANGMAN VOCAB TRAINER (140+ WÖRTER A1–B2, FREE FOR GUESTS) */}
      {hangmanModalLevel && (
        <StudyPlanHangmanModal
          level={hangmanModalLevel}
          planLang={lang === 'ar' ? 'ar-darija' : 'de'}
          dayNumber={1}
          onClose={() => setHangmanModalLevel(null)}
          onCompleteDay={() => markActivity(hangmanModalLevel, 'words')}
          onOpenFullVocabHub={
            grammarVocabLocked ? undefined : () => onOpenGrammarVocab('vocab')
          }
        />
      )}

      {/* GUIDED QUICK TEST */}
      {quickTestModal.open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={quickTestModal.titleDe}
          data-testid="dashboard-quick-test-modal"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/70 p-3 sm:p-5 backdrop-blur-xs overflow-y-auto"
        >
          <div className="w-full max-w-[680px] rounded-3xl border border-white/15 bg-[#0E1B33] p-4 sm:p-6 shadow-2xl my-auto max-h-[92vh] overflow-y-auto">
            <QuickStartTestView
              level={quickTestModal.level}
              lang={lang}
              onBack={() =>
                setQuickTestModal({
                  open: false,
                  level: currentLevel,
                  titleDe: 'Kurztest',
                })
              }
              onFinished={() => {
                markActivity(
                  quickTestModal.level,
                  quickTestModal.stationToComplete ?? 'reading'
                );
              }}
              onContinueToTelc={() => {
                const lvl = quickTestModal.level;
                markActivity(lvl, quickTestModal.stationToComplete ?? 'reading');
                setQuickTestModal({
                  open: false,
                  level: lvl,
                  titleDe: 'Kurztest',
                });
                launchCompleteExams(lvl, 'telc');
              }}
            />
          </div>
        </div>
      )}

      {/* AUSBILDUNG & BEWERBUNGS-STUDIO MODAL */}
      {careerModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Ausbildung und Bewerbungs-Studio"
          data-testid="dashboard-career-modal"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/55 p-4 backdrop-blur-xs"
        >
          <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 text-[#162647] shadow-2xl space-y-4 max-h-[88vh] overflow-y-auto">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-lg font-extrabold text-[#162647]">
                  Ausbildung &amp; Bewerbungs-Studio
                </h2>
                <p dir="rtl" className="text-xs font-semibold text-slate-500">
                  التكوين المهني وملف التقديم في ألمانيا
                </p>
              </div>
              <button
                type="button"
                onClick={() => setCareerModalOpen(false)}
                aria-label="Schließen"
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100 cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="space-y-2">
              {onOpenAusbildungMarokko && (
                <button
                  type="button"
                  data-testid="career-modal-ausbildung-btn"
                  onClick={() => {
                    setCareerModalOpen(false);
                    onOpenAusbildungMarokko();
                  }}
                  className="w-full min-h-[48px] flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-[#F8FAFC] hover:border-[#C81E1E]/50 hover:bg-[#FEF2F2]/50 px-4 py-3 text-left text-sm font-bold text-[#162647] transition-colors cursor-pointer"
                >
                  <span className="flex items-center gap-2.5">
                    <Briefcase className="h-4 w-4 text-[#C81E1E]" aria-hidden="true" />
                    <span>Ausbildungsplätze für Marokkaner</span>
                  </span>
                  <ArrowRight className="h-4 w-4 text-slate-400" aria-hidden="true" />
                </button>
              )}

              {onOpenCareerStudio && (
                <button
                  type="button"
                  data-testid="career-modal-studio-btn"
                  onClick={() => {
                    setCareerModalOpen(false);
                    onOpenCareerStudio('home');
                  }}
                  className="w-full min-h-[48px] flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-[#F8FAFC] hover:border-[#162647]/40 px-4 py-3 text-left text-sm font-bold text-[#162647] transition-colors cursor-pointer"
                >
                  <span className="flex items-center gap-2.5">
                    <FileText className="h-4 w-4 text-[#162647]" aria-hidden="true" />
                    <span>Bewerbungs-Studio (CV &amp; Anschreiben)</span>
                    {careerStudioLocked && (
                      <Lock className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                    )}
                  </span>
                  <ArrowRight className="h-4 w-4 text-slate-400" aria-hidden="true" />
                </button>
              )}

              {onOpenDeutschlandCenter && (
                <button
                  type="button"
                  onClick={() => {
                    setCareerModalOpen(false);
                    onOpenDeutschlandCenter('karriere-hub');
                  }}
                  className="w-full min-h-[48px] flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-[#F8FAFC] hover:border-[#162647]/40 px-4 py-3 text-left text-sm font-bold text-[#162647] transition-colors cursor-pointer"
                >
                  <span className="flex items-center gap-2.5">
                    <Compass className="h-4 w-4 text-[#D97706]" aria-hidden="true" />
                    <span>Deutschland-Zentrum</span>
                  </span>
                  <ArrowRight className="h-4 w-4 text-slate-400" aria-hidden="true" />
                </button>
              )}

              <button
                type="button"
                onClick={() => {
                  setCareerModalOpen(false);
                  launchCompleteExams(currentLevel, 'goethe');
                }}
                className="w-full min-h-[48px] flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-[#F8FAFC] hover:border-[#162647]/40 px-4 py-3 text-left text-sm font-bold text-[#162647] transition-colors cursor-pointer"
              >
                <span className="flex items-center gap-2.5">
                  <Award className="h-4 w-4 text-[#D97706]" aria-hidden="true" />
                  <span>Goethe-Zertifikat ({currentLevel})</span>
                </span>
                <ArrowRight className="h-4 w-4 text-slate-400" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => {
                  setCareerModalOpen(false);
                  launchCompleteExams(currentLevel, 'oesd');
                }}
                className="w-full min-h-[48px] flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-[#F8FAFC] hover:border-[#162647]/40 px-4 py-3 text-left text-sm font-bold text-[#162647] transition-colors cursor-pointer"
              >
                <span className="flex items-center gap-2.5">
                  <Landmark className="h-4 w-4 text-[#162647]" aria-hidden="true" />
                  <span>ÖSD Prüfungen ({currentLevel})</span>
                </span>
                <ArrowRight className="h-4 w-4 text-slate-400" aria-hidden="true" />
              </button>

              {onOpenVipPortal && (
                <button
                  type="button"
                  onClick={() => {
                    setCareerModalOpen(false);
                    onOpenVipPortal();
                  }}
                  className="w-full min-h-[48px] flex items-center justify-between gap-3 rounded-xl border border-amber-200 bg-[#FFFBEB] hover:border-[#F59E0B] px-4 py-3 text-left text-sm font-bold text-[#162647] transition-colors cursor-pointer"
                >
                  <span className="flex items-center gap-2.5">
                    <Crown className="h-4 w-4 text-[#D97706]" aria-hidden="true" />
                    <span>VIP-Beratung mit Prof. Khalid</span>
                  </span>
                  <ArrowRight className="h-4 w-4 text-[#D97706]" aria-hidden="true" />
                </button>
              )}
            </div>

            <div className="pt-2 border-t border-slate-100 flex flex-wrap items-center justify-center gap-4 text-xs font-bold text-slate-600">
              <button
                type="button"
                onClick={() => {
                  setCareerModalOpen(false);
                  onOpenExamCenter({ level: 'C1', tab: 'catalog' });
                }}
                className="hover:text-[#C81E1E] cursor-pointer"
              >
                C1 Prüfungen
              </button>
              {onOpenC2Level && (
                <button
                  type="button"
                  onClick={() => {
                    setCareerModalOpen(false);
                    onOpenC2Level();
                  }}
                  className="hover:text-[#C81E1E] cursor-pointer"
                >
                  C2 Lernzentrum
                </button>
              )}
              <button
                type="button"
                onClick={() => {
                  setCareerModalOpen(false);
                  setOnboardingOpen(true);
                }}
                className="inline-flex items-center gap-1 hover:text-[#C81E1E] cursor-pointer"
              >
                <Play className="h-3 w-3 text-[#C81E1E]" aria-hidden="true" />
                <span>Erklärvideo</span>
              </button>
            </div>
          </div>
        </div>
      )}

      <OnboardingVideoModal
        isOpen={onboardingOpen}
        onClose={() => setOnboardingOpen(false)}
      />

      <FreemiumUnlockModal
        open={Boolean(approvalModalArea)}
        user={currentUser}
        areaLabel={approvalModalArea}
        onClose={() => setApprovalModalArea(null)}
        onOpenAuth={() => onOpenLogin(buildLockedAreaPrompt(approvalModalArea ?? undefined))}
        onBackToFreeSet={() => setApprovalModalArea(null)}
      />
    </>
  );

  // TELC B2 ALLE TEILE (LV2, LV3, SB1, SB2, HV1, HV2, HV3, SCHREIBEN) INTERACTIVE SPLIT-SCREEN VIEW
  if (activeTelcB2AlleTeile) {
    const currentTabForSection: TelcB2ModuleTabId =
      activeTelcB2AlleTeile.section === 'lesenTeil2'
        ? 'lesen-t2'
        : activeTelcB2AlleTeile.section === 'lesenTeil3'
          ? 'lesen-t3'
          : activeTelcB2AlleTeile.section === 'sprachbausteineTeil1'
            ? 'sb-t1'
            : activeTelcB2AlleTeile.section === 'sprachbausteineTeil2'
              ? 'sb-t2'
              : activeTelcB2AlleTeile.section === 'hoerverstehenTeil1'
                ? 'hoeren-t1'
                : activeTelcB2AlleTeile.section === 'hoerverstehenTeil2'
                  ? 'hoeren-t2'
                  : activeTelcB2AlleTeile.section === 'hoerverstehenTeil3'
                    ? 'hoeren-t3'
                    : 'schreiben';

    const currentItemId =
      activeTelcB2AlleTeile.section === 'schreiben'
        ? activeTelcB2AlleTeile.task.id
        : activeTelcB2AlleTeile.topic.id;

    return (
      <>
        <TelcB2AlleTeileExerciseView
          activeExercise={activeTelcB2AlleTeile}
          progressMap={telcB2AlleTeileProgress}
          hasFullAccess={hasFullSkillAccess}
          isAdmin={isAdmin}
          onBackToGrid={() => {
            setActiveTelcB2AlleTeile(null);
            setTelcB2ActiveTab(currentTabForSection);
            setNavState({
              step: 'exam-workspace',
              level: 'B2',
              provider: 'telc',
              skill: null,
            });
            scrollTop();
          }}
          onSelectExercise={(next) => {
            setActiveTelcB2AlleTeile(next);
            scrollTop();
          }}
          onNextMixed={() => {
            if (activeTelcB2AlleTeile.section === 'schreiben') {
              startMixedTelcB2Schreiben(currentItemId);
            } else {
              startMixedTelcB2AlleTeile(
                activeTelcB2AlleTeile.section,
                currentItemId
              );
            }
          }}
          onRequestUnlock={(sectionTitle, itemTitle) => {
            requestProtectedAccess(`TELC B2 · ${sectionTitle} (${itemTitle})`);
          }}
          onEvaluated={(evaluatedItemId, result) => {
            const updated = mergeTelcB2AlleTeileProgress(
              telcB2AlleTeileProgress,
              evaluatedItemId,
              result
            );
            setTelcB2AlleTeileProgress(updated);
            saveTelcB2AlleTeileProgress(userId, updated);
            const station: RoadmapStationId | undefined =
              result.section === 'lesenTeil2' || result.section === 'lesenTeil3'
                ? 'reading'
                : result.section === 'sprachbausteineTeil1' ||
                    result.section === 'sprachbausteineTeil2'
                  ? 'grammar'
                  : isHoerenSection(result.section)
                    ? 'listening'
                    : undefined;
            markActivity('B2', station);
          }}
        />
        {renderSharedModals()}
      </>
    );
  }

  // TELC B2 LESEN — TEIL 1 (46 THEMEN SPLIT-SCREEN EXERCISE VIEW)
  if (activeTelcB2LesenT1) {
    return (
      <>
        <TelcB2LesenTeil1ExerciseView
          topic={activeTelcB2LesenT1.topic}
          isMixedMode={activeTelcB2LesenT1.isMixed}
          progressMap={telcB2LesenT1Progress}
          hasFullAccess={hasFullSkillAccess}
          isAdmin={isAdmin}
          onBackToGrid={() => {
            setActiveTelcB2LesenT1(null);
            setTelcB2ActiveTab('lesen-t1');
            setNavState({
              step: 'exam-workspace',
              level: 'B2',
              provider: 'telc',
              skill: null,
            });
            scrollTop();
          }}
          onSelectTopic={(topic, mixed = false) => {
            setActiveTelcB2LesenT1({ topic, isMixed: mixed });
            scrollTop();
          }}
          onNextMixed={() => {
            const next = pickMixedTelcB2LesenTeil1Topic(
              TELC_B2_LESEN_TEIL1_TOPICS,
              telcB2LesenT1Progress,
              hasFullSkillAccess,
              isAdmin,
              activeTelcB2LesenT1.topic.id
            );
            if (next) {
              setActiveTelcB2LesenT1({ topic: next, isMixed: true });
              scrollTop();
            }
          }}
          onRequestUnlock={(topic) => {
            requestProtectedAccess(`TELC B2 · Lesen Teil 1 (${topic.topic})`);
          }}
          onEvaluated={(topic, result) => {
            const updated = mergeTelcB2LesenTeil1Progress(
              telcB2LesenT1Progress,
              topic.id,
              result
            );
            setTelcB2LesenT1Progress(updated);
            saveTelcB2LesenTeil1Progress(userId, updated);
            markActivity('B2', 'reading');
          }}
        />
        {renderSharedModals()}
      </>
    );
  }

  // OFFICIAL TELC DEUTSCH B2 (S10/S30) EXAM WORKSPACE (B2 PRÜFUNG 1 – 6)
  if (activeTelcB2Official) {
    return (
      <>
        <TelcB2OfficialExamView
          initialExamId={activeTelcB2Official.examId}
          initialTab={activeTelcB2Official.initialTab}
          hasFullAccess={hasFullSkillAccess}
          isAdmin={isAdmin}
          onBack={() => {
            setActiveTelcB2Official(null);
            scrollTop();
          }}
          onOpenLogin={onOpenLogin}
          onCompleteSubtest={(tab) => {
            const station: RoadmapStationId | undefined =
              tab === 'leseverstehen'
                ? 'reading'
                : tab === 'hoerverstehen'
                  ? 'listening'
                  : tab === 'sprachbausteine'
                    ? 'grammar'
                    : undefined;
            markActivity('B2', station);
          }}
        />
        {renderSharedModals()}
      </>
    );
  }

  // OFFICIAL TELC A1 / A2 / B1 EXAM & TRAINING RUNNER
  if (activeTelcJuniorExam) {
    return (
      <div className="min-h-screen bg-[#F4F6FA] px-4 sm:px-6 py-6 sm:py-8">
        <TelcLevelExamRunner
          exam={activeTelcJuniorExam.exam}
          initialTab={activeTelcJuniorExam.initialTab}
          onBack={() => {
            setActiveTelcJuniorExam(null);
            scrollTop();
          }}
          onSaveProgress={(examId, lvl, percent, passed, partId) => {
            setTelcJuniorProgress((prev) => {
              const next = mergeTelcLevelProgress(prev, examId, lvl, percent, passed, partId);
              saveTelcLevelProgress(userId, next);
              return next;
            });
            markActivity(lvl, 'reading');
          }}
        />
        {renderSharedModals()}
      </div>
    );
  }

  // LIVE KI EXAM TRAINING WORKSPACE (A1–C2 · TELC / GOETHE / ÖSD)
  if (activeLiveAiExam) {
    return (
      <div className="min-h-screen bg-[#F4F6FA] px-4 sm:px-6 py-6 sm:py-8">
        <LiveAiExamTrainer
          provider={activeLiveAiExam.provider}
          level={activeLiveAiExam.level}
          initialSkill={activeLiveAiExam.skill}
          hasFullAccess={hasFullSkillAccess}
          onRequestUnlock={requestProtectedAccess}
          onChangeProvider={(nextProv) =>
            setActiveLiveAiExam((prev) =>
              prev ? { ...prev, provider: nextProv } : prev
            )
          }
          onChangeLevel={(nextLvl) =>
            setActiveLiveAiExam((prev) =>
              prev ? { ...prev, level: nextLvl } : prev
            )
          }
          onBack={() => {
            setActiveLiveAiExam(null);
            scrollTop();
          }}
        />
        {renderSharedModals()}
      </div>
    );
  }

  // UNIFIED SPLIT-SCREEN EXAM TRAINING WORKSPACE (FULL-BLEED, ALL PROVIDERS & LEVELS A1–B2)
  if (activeUnifiedExam) {
    return (
      <>
        <UnifiedExamTrainingView
          provider={activeUnifiedExam.provider}
          level={activeUnifiedExam.level}
          initialTab={activeUnifiedExam.initialTab}
          hasFullAccess={hasFullSkillAccess}
          isAdmin={isAdmin}
          onBack={() => {
            setActiveUnifiedExam(null);
            scrollTop();
          }}
          onOpenLogin={onOpenLogin}
          onCompleteSection={(tab) => {
            const station: RoadmapStationId | undefined =
              tab === 'lesen'
                ? 'reading'
                : tab === 'hoeren'
                  ? 'listening'
                  : tab === 'sprachbausteine'
                    ? 'grammar'
                    : undefined;
            markActivity(activeUnifiedExam.level, station);
          }}
        />
        {renderSharedModals()}
      </>
    );
  }

  // STARTSEITE: GENAU 3 GROSSE, ÜBERSICHTLICHE HAUPTFLÄCHEN (DEUTSCH & ARABISCH)
  if (navState.step === 'home' && !activePractice) {
    return (
      <>
        <TwoPathHomeView
          currentUser={currentUser}
          visitorSummary={visitorSummary}
          lang={lang}
          unreadNotifications={unreadNotifications}
          onChangeLang={onChangeLang}
          onToggleNotifications={onToggleNotifications}
          onChooseLearnPath={() => {
            navigateShellPublicState({ step: 'learn-level' });
          }}
          onChooseExamPath={() => {
            navigateShellPublicState({ step: 'exam-level' });
          }}
          onSelectSelfStudyLevelArea={handleSelectSelfStudyLevelArea}
          onOpenCareerModal={() => {
            if (!currentUser) {
              syncBrowserPublicPath(PUBLIC_ROUTE_PATHS.selfStudyCareer, 'push');
              return;
            }
            if (!hasFullSkillAccess) {
              requestProtectedAccess('Ausbildung & Bewerbungs-Studio');
              return;
            }
            navigateShellPublicState({ step: 'career-hub' });
          }}
          onOpenLogin={onOpenLogin}
          onOpenRegister={onOpenRegister}
          onOpenProfile={onOpenProfile}
          onOpenAdminFolder={onOpenAdminFolder}
          onOpenDozentenStudio={onOpenDozentenStudio}
          onOpenOralExaminer={onOpenOralExaminer}
          onOpenLeseprobe={onOpenLeseprobe}
          onOpenNewsroom={onOpenNewsroom}
          onOpenVisitorDetails={onOpenVisitorDetails}
        />
        {renderSharedModals()}
      </>
    );
  }

  return (
    <div
      data-testid="student-dashboard-shell"
      className="min-h-screen flex flex-col justify-between bg-[#F4F6FA] text-[#162647]"
    >
      <div>
        {/* DUNKLE GOGERMANY MARKEN-NAVIGATIONSLEISTE AUF ALLEN UNTERSEITEN */}
        <header className="sticky top-0 z-30 border-b border-white/10 bg-[#0B1120]/95 backdrop-blur-md">
          <div className="mx-auto max-w-[1160px] px-4 sm:px-6 py-3 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <button
                type="button"
                data-testid="shell-logo-home-btn"
                onClick={goHome}
                aria-label="GoGermany – Zur Startseite"
                className="rounded-lg text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBBF24] cursor-pointer shrink-0"
              >
                <BrandLogo variant="dark" size="md" showSubtitle={false} />
              </button>

              <button
                type="button"
                data-testid="shell-home-link"
                onClick={goHome}
                className="hidden sm:inline-flex h-9 items-center gap-1.5 rounded-xl border border-white/12 bg-white/[0.06] hover:bg-white/12 px-3 text-xs font-extrabold text-slate-100 transition-colors cursor-pointer whitespace-nowrap"
              >
                <Home className="h-3.5 w-3.5 text-[#FBBF24]" aria-hidden="true" />
                <span>Startseite</span>
              </button>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              {(() => {
                const currentShellPublicPath = activeB1TelcSpezial
                  ? PUBLIC_ROUTE_PATHS.telcB1Spezial
                  : activeB2TelcSpezial
                    ? b2SpezialInitialMode === 'schreiben'
                      ? PUBLIC_ROUTE_PATHS.telcB2Schreiben
                      : PUBLIC_ROUTE_PATHS.telcB2Spezial
                    : activeB2TelcSpezial2
                      ? PUBLIC_ROUTE_PATHS.telcB2Spezial2
                      : getCanonicalPathForNavState(navState);

                if (!currentShellPublicPath) return null;

                const shareTitle = activeB1TelcSpezial
                  ? 'GoGermany · B1 telc Spezial'
                  : activeB2TelcSpezial
                    ? 'GoGermany · B2 telc Spezial'
                    : activeB2TelcSpezial2
                      ? 'GoGermany · B2 telc MASTERCLASS'
                      : navState.step === 'learn-workspace'
                        ? `GoGermany · Deutsch lernen ${navState.level}`
                        : navState.step === 'exam-workspace'
                          ? `GoGermany · ${navState.provider.toUpperCase()} ${navState.level}`
                          : navState.step === 'exam-provider'
                            ? `GoGermany · Prüfungen ${navState.level}`
                            : navState.step === 'exam-level'
                              ? 'GoGermany · Prüfungsvorbereitung (A1–C2)'
                              : 'GoGermany · Deutsch lernen (A1–C2)';

                return (
                  <DirectShareLinkButton
                    path={currentShellPublicPath}
                    shareTitle={shareTitle}
                    variant="dark"
                    size="sm"
                    showShareButton
                    hideLabelOnMobile
                    testId="shell-copy-link-btn"
                  />
                );
              })()}

              {onChangeLang && (
                <button
                  type="button"
                  data-testid="shell-lang-toggle-btn"
                  onClick={() => onChangeLang(lang === 'de' ? 'ar' : 'de')}
                  aria-label={lang === 'de' ? 'Auf Arabisch wechseln' : 'Auf Deutsch wechseln'}
                  className="inline-flex h-9 items-center justify-center rounded-xl border border-white/15 bg-white/[0.06] hover:bg-white/12 px-3 text-xs font-extrabold tracking-wider text-slate-100 transition-colors cursor-pointer whitespace-nowrap"
                >
                  {lang === 'de' ? 'AR' : 'DE'}
                </button>
              )}

              {isAdmin && onToggleNotifications && unreadNotifications > 0 && (
                <button
                  type="button"
                  data-testid="shell-notif-btn"
                  onClick={onToggleNotifications}
                  aria-label={`${unreadNotifications} Benachrichtigungen`}
                  className="relative inline-flex h-9 items-center gap-1 rounded-xl border border-white/15 bg-white/[0.06] hover:bg-white/12 px-2.5 text-xs font-extrabold text-slate-100 transition-colors cursor-pointer"
                >
                  <Bell className="h-4 w-4 text-[#FBBF24]" aria-hidden="true" />
                  <span className="tabular-nums text-[11px] font-black text-[#FBBF24]">
                    {unreadNotifications}
                  </span>
                </button>
              )}

              {currentUser && onOpenOralExaminer && (
                <button
                  type="button"
                  data-testid="shell-oral-examiner-btn"
                  onClick={onOpenOralExaminer}
                  className="hidden sm:inline-flex h-9 items-center gap-1.5 rounded-xl border border-[#FBBF24]/50 bg-[#C81E1E] hover:bg-[#A81818] px-3 text-xs font-extrabold text-white transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>🎤 KI-Prüfer</span>
                </button>
              )}

              {isAdmin && onOpenDozentenStudio && (
                <button
                  type="button"
                  data-testid="shell-dozenten-studio-btn"
                  onClick={onOpenDozentenStudio}
                  className="hidden md:inline-flex h-9 items-center gap-1.5 rounded-xl border border-[#FBBF24]/40 bg-[#FBBF24]/15 px-3 text-xs font-extrabold text-[#FDE68A] hover:bg-[#FBBF24]/25 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Settings2 className="h-3.5 w-3.5 text-[#FBBF24]" aria-hidden="true" />
                  <span>Studio</span>
                </button>
              )}

              {isAdmin && (
                <button
                  type="button"
                  data-testid="shell-admin-folder-btn"
                  onClick={onOpenAdminFolder}
                  className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-[#DC2626] hover:bg-[#B91C1C] px-3 text-xs font-extrabold text-white shadow-xs transition-colors cursor-pointer whitespace-nowrap"
                >
                  <FolderLock className="h-3.5 w-3.5 text-white" aria-hidden="true" />
                  <span>Dozent</span>
                </button>
              )}

              {currentUser ? (
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    data-testid="shell-profile-btn"
                    onClick={onOpenProfile}
                    title={currentUser.fullName}
                    className="inline-flex h-9 sm:h-10 items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.08] hover:bg-white/15 px-3 text-xs sm:text-sm font-bold text-white transition-colors cursor-pointer"
                  >
                    <User className="h-4 w-4 text-[#FBBF24]" aria-hidden="true" />
                    <span className="max-w-[110px] truncate">
                      {firstName ?? 'Mein Konto'}
                    </span>
                  </button>
                  <button
                    type="button"
                    data-testid="shell-logout-btn"
                    onClick={onLogout}
                    aria-label="Abmelden"
                    title="Abmelden"
                    className="inline-flex h-9 sm:h-10 w-9 sm:w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-slate-300 hover:bg-rose-500/20 hover:text-rose-200 hover:border-rose-400/40 transition-colors cursor-pointer"
                  >
                    <LogOut className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  data-testid="shell-login-btn"
                  onClick={() => onOpenLogin()}
                  className="inline-flex h-9 sm:h-10 items-center gap-1.5 rounded-xl bg-[#FBBF24] hover:bg-[#F59E0B] px-3.5 sm:px-4 text-xs sm:text-sm font-extrabold text-[#0B1120] shadow-xs transition-colors cursor-pointer whitespace-nowrap"
                >
                  <LogIn className="h-4 w-4" aria-hidden="true" />
                  <span className="sm:hidden">Anmelden</span>
                  <span className="hidden sm:inline">Anmelden / Registrieren</span>
                </button>
              )}
            </div>
          </div>
        </header>

        {/* MAIN STEP CONTAINER */}
        <main className="mx-auto w-full max-w-[1160px] px-4 sm:px-6 py-6 sm:py-8 space-y-5">
          {/* LOCKED ACCESS NOTICE (IF ANY) */}
          {lockedLevelNotice && (
            <div
              role="alert"
              className="flex items-start justify-between gap-3 rounded-2xl border border-amber-300 bg-[#FFFBEB] px-4 py-3 text-xs sm:text-sm text-[#162647] shadow-xs"
            >
              <span className="font-medium leading-relaxed">{lockedLevelNotice}</span>
              {onDismissLockedNotice && (
                <button
                  type="button"
                  onClick={onDismissLockedNotice}
                  aria-label="Hinweis schließen"
                  className="rounded-lg p-1 text-amber-800 hover:bg-amber-200/50 shrink-0 cursor-pointer"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>
          )}

          {/* ACTIVE SPLIT-SCREEN PRACTICE, B2 TELC SPEZIAL, OR CURRENT 2-WAY STEP */}
          {activeB1TelcSpezial ? (
            <B1TelcSpezialWorkspace
              hasFullAccess={hasFullSkillAccess}
              isAdmin={isAdmin}
              onBack={() => {
                setActiveB1TelcSpezial(false);
                restoreNavStateUrlAfterSpecial();
              }}
              onRequestUnlock={(areaLabel) => requestProtectedAccess(areaLabel)}
            />
          ) : activeB2TelcSpezial ? (
            <B2TelcSpezialWorkspace
              key={b2SpezialInitialMode}
              hasFullAccess={hasFullSkillAccess}
              isAdmin={isAdmin}
              initialPart={b2SpezialInitialMode === 'schreiben' ? 'schreiben' : 'lesen-1'}
              initialAutoOpenSchreiben={b2SpezialInitialMode === 'schreiben'}
              onBack={() => {
                setActiveB2TelcSpezial(false);
                setB2SpezialInitialMode('default');
                restoreNavStateUrlAfterSpecial();
              }}
              onRequestUnlock={(areaLabel) => requestProtectedAccess(areaLabel)}
            />
          ) : activeB2TelcSpezial2 ? (
            <B2TelcSpezial2Workspace
              hasFullAccess={hasFullSkillAccess}
              isAdmin={isAdmin}
              onBack={() => {
                setActiveB2TelcSpezial2(false);
                restoreNavStateUrlAfterSpecial();
              }}
              onRequestUnlock={(areaLabel) => requestProtectedAccess(areaLabel)}
            />
          ) : activePractice ? (
            <SplitScreenPracticeView
              payload={activePractice}
              onBack={() => {
                setActivePractice(null);
                scrollTop();
              }}
              onComplete={() => {
                const station: RoadmapStationId | undefined =
                  activePractice.skill === 'lesen'
                    ? 'reading'
                    : activePractice.skill === 'hoeren'
                      ? 'listening'
                      : activePractice.skill === 'sprachbausteine'
                        ? 'grammar'
                        : undefined;
                markActivity(activePractice.level, station);
              }}
            />
          ) : navState.step === 'learn-level' ? (
            <TwoPathLevelSelector
              mode="learn"
              onBackHome={goHome}
              onSelectLevel={(level) => {
                persistLevelSelection(level);
                navigateShellPublicState({ step: 'learn-workspace', level });
              }}
            />
          ) : navState.step === 'learn-workspace' ? (
            <LearnLevelWorkspace
              level={navState.level}
              initialCategory={navState.initialCategory ?? null}
              exercises={exercises}
              hasFullAccess={hasFullSkillAccess}
              grammarVocabLocked={grammarVocabLocked}
              onChangeLevel={(nextLevel) => {
                persistLevelSelection(nextLevel);
                navigateShellPublicState({
                  step: 'learn-workspace',
                  level: nextLevel,
                  initialCategory: navState.initialCategory ?? null,
                });
              }}
              onBackToLevels={goToSelfStudyLevels}
              onBackHome={goHome}
              onStartCard={handleStartSkillCard}
              onUnlockRequest={handleUnlockSkillCard}
              onUnlockArea={requestProtectedAccess}
              onOpenHangman={() => setHangmanModalLevel(toEntryHubLevel(navState.level))}
              onOpenFullGrammar={() => handleOpenFullGrammar(navState.level)}
              onOpenFullVocab={() => handleOpenFullVocab(navState.level)}
              onOpenQuickTest={() => {
                if (!hasFullSkillAccess) {
                  requestProtectedAccess(`Kurztest · Deutsch ${navState.level}`);
                  return;
                }
                setQuickTestModal({
                  open: true,
                  level: toEntryHubLevel(navState.level),
                  stationToComplete: 'grammar',
                  titleDe: `Kurztest · Deutsch ${navState.level}`,
                });
              }}
            />
          ) : navState.step === 'exam-level' ? (
            <TwoPathLevelSelector
              mode="exam"
              onBackHome={goHome}
              onSelectLevel={(level) => {
                persistLevelSelection(level);
                navigateShellPublicState({ step: 'exam-provider', level });
              }}
              onOpenB1TelcSpezial={openB1TelcSpezialView}
              onOpenB2TelcSpezial={() => openB2TelcSpezialView('default')}
              onOpenB2SchreibenSpezial={() => openB2TelcSpezialView('schreiben')}
              onOpenB2TelcSpezial2={openB2TelcSpezial2View}
            />
          ) : navState.step === 'exam-provider' ? (
            <TwoPathExamProviderSelector
              level={navState.level}
              onBackToLevels={goToSelfStudyLevels}
              onBackHome={goHome}
              onSelectProvider={(provider) => {
                persistLevelSelection(navState.level, provider);
                navigateShellPublicState({
                  step: 'exam-workspace',
                  level: navState.level,
                  provider,
                  skill: null,
                });
              }}
              onOpenB1TelcSpezial={openB1TelcSpezialView}
              onOpenB2TelcSpezial={() => openB2TelcSpezialView('default')}
              onOpenB2SchreibenSpezial={() => openB2TelcSpezialView('schreiben')}
              onOpenB2TelcSpezial2={openB2TelcSpezial2View}
            />
          ) : navState.step === 'exam-workspace' ? (
            <ExamWorkspaceHub
              level={navState.level}
              provider={navState.provider}
              activeSkill={navState.skill}
              exercises={exercises}
              hasFullAccess={hasFullSkillAccess}
              isAdmin={isAdmin}
              telcB2ActiveTab={telcB2ActiveTab}
              onChangeTelcB2Tab={(tab) => {
                setTelcB2ActiveTab(tab);
              }}
              telcB2LesenT1Progress={telcB2LesenT1Progress}
              telcB2AlleTeileProgress={telcB2AlleTeileProgress}
              telcJuniorProgress={telcJuniorProgress}
              onSelectSkill={(skill) => {
                navigateShellPublicState({ ...navState, skill });
              }}
              onOpenUnifiedTrainer={(tab) => {
                setActiveUnifiedExam({
                  provider: navState.provider,
                  level: toEntryHubLevel(navState.level),
                  initialTab: tab,
                });
                scrollTop();
              }}
              onOpenLiveAiExam={(skill) => {
                setActiveLiveAiExam({
                  provider: navState.provider,
                  level: navState.level,
                  skill,
                });
                scrollTop();
              }}
              onOpenTelcB2Official={(examIdOrNumber, initialTab = 'leseverstehen') => {
                const examId =
                  typeof examIdOrNumber === 'string'
                    ? examIdOrNumber
                    : getTelcB2OfficialExamByNumber(examIdOrNumber).id;
                setActiveTelcB2Official({ examId, initialTab });
                scrollTop();
              }}
              onOpenTelcJuniorExam={(exam, initialTab) => {
                if (!isTelcJuniorExamUnlocked(exam.examNumber, hasFullSkillAccess, isAdmin)) {
                  requestProtectedAccess(`TELC ${exam.level} · Modellprüfung ${exam.examNumber}`);
                  return;
                }
                setActiveTelcJuniorExam({ exam, initialTab });
                scrollTop();
              }}
              onOpenTelcB2LesenT1Topic={(topic, isMixed = false) => {
                setActiveTelcB2LesenT1({ topic, isMixed });
                scrollTop();
              }}
              onUnlockTelcB2LesenT1Topic={(topic) => {
                requestProtectedAccess(`TELC B2 · Lesen Teil 1 (${topic.topic})`);
              }}
              onOpenTelcB2AlleTeileTopic={(section, topicId) => {
                openTelcB2AlleTeileById(section, topicId, false);
              }}
              onStartMixedTelcB2AlleTeile={(section) => {
                if (!hasFullSkillAccess) {
                  requestProtectedAccess(`TELC B2 · ${TELC_B2_GRID_SECTION_CONFIG[section].titleDe}`);
                  return;
                }
                startMixedTelcB2AlleTeile(section);
              }}
              onUnlockTelcB2AlleTeileTopic={(section, topic) => {
                const sectionTitle = TELC_B2_GRID_SECTION_CONFIG[section].titleDe;
                requestProtectedAccess(`TELC B2 · ${sectionTitle} (${topic.topic})`);
              }}
              onOpenTelcB2SchreibenTask={(task) => {
                setActiveTelcB2AlleTeile({
                  section: 'schreiben',
                  task,
                  isMixed: false,
                });
                scrollTop();
              }}
              onStartMixedTelcB2Schreiben={() => {
                if (!hasFullSkillAccess) {
                  requestProtectedAccess('TELC B2 · Schreiben');
                  return;
                }
                startMixedTelcB2Schreiben();
              }}
              onUnlockTelcB2SchreibenTask={(task) => {
                requestProtectedAccess(`TELC B2 · Schreiben (${task.title})`);
              }}
              onChangeLevel={(nextLevel) => {
                persistLevelSelection(nextLevel, navState.provider);
                navigateShellPublicState({
                  step: 'exam-workspace',
                  level: nextLevel,
                  provider: navState.provider,
                  skill: navState.skill,
                });
              }}
              onChangeProvider={(nextProvider) => {
                persistLevelSelection(navState.level, nextProvider);
                navigateShellPublicState({
                  step: 'exam-workspace',
                  level: navState.level,
                  provider: nextProvider,
                  skill: navState.skill,
                });
              }}
              onBackToProviders={() => {
                navigateShellPublicState({ step: 'exam-provider', level: navState.level });
              }}
              onBackHome={goHome}
              onStartCard={handleStartSkillCard}
              onUnlockRequest={handleUnlockSkillCard}
              onUnlockArea={requestProtectedAccess}
              onOpenFullExamCenter={() =>
                launchCompleteExams(navState.level, navState.provider)
              }
              onOpenB1TelcSpezial={openB1TelcSpezialView}
              onOpenB2TelcSpezial={() => openB2TelcSpezialView('default')}
              onOpenB2SchreibenSpezial={() => openB2TelcSpezialView('schreiben')}
              onOpenB2TelcSpezial2={openB2TelcSpezial2View}
            />
          ) : navState.step === 'career-hub' ? (
            <CareerAusbildungWorkspace
              careerStudioLocked={careerStudioLocked}
              isLoggedIn={Boolean(currentUser)}
              onBackHome={goHome}
              onBackToLevels={goToSelfStudyLevels}
              onOpenAusbildungMarokko={onOpenAusbildungMarokko}
              onOpenCareerStudio={onOpenCareerStudio}
              onOpenDeutschlandCenter={
                onOpenDeutschlandCenter
                  ? () => onOpenDeutschlandCenter('karriere-hub')
                  : undefined
              }
              onOpenVipPortal={onOpenVipPortal}
              onOpenLogin={onOpenLogin}
            />
          ) : null}
        </main>
      </div>

      {/* EXISTING FOOTER & VISITOR BAR */}
      <div className="border-t border-slate-200/80 bg-white">
        <div className="mx-auto max-w-[1160px] px-4 sm:px-6 py-4">
          <FooterVisitorBar
            variant="light"
            visitorSummary={visitorSummary}
            isAdmin={isAdmin}
            onOpenVisitorDetails={onOpenVisitorDetails}
          />
        </div>
      </div>

      {renderSharedModals()}
    </div>
  );
}
