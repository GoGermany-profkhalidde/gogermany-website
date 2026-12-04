import {
  ArrowRight,
  Award,
  BookA,
  BookMarked,
  BookOpen,
  Briefcase,
  CalendarDays,
  Check,
  CheckCircle2,
  ChevronRight,
  Compass,
  Crown,
  FileText,
  FolderLock,
  Gamepad2,
  GraduationCap,
  Headphones,
  HelpCircle,
  Home,
  Landmark,
  LayoutGrid,
  Lock,
  LogIn,
  LogOut,
  Menu,
  MessageCircle,
  PenLine,
  Play,
  Settings2,
  Sparkles,
  User,
  X,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import type { PublicVisitorSummary, UserProfile } from '../../types/account';
import type { DeutschlandSectionId } from '../../types/deutschlandCenter';
import type {
  ExamLevel,
  Exercise,
  ExerciseProgress,
  UiLanguage,
} from '../../types/exam';
import type { GrammarVocabTabId } from '../../types/grammarWorksheets';
import type { LearningCenterLevel } from '../../types/learningCenter';
import type { EntryHubLevel } from '../../utils/levelHubCatalog';
import {
  buildExpandedHangmanPool,
  buildSplitScreenPracticePayload,
  type SkillExerciseCard,
  type SkillSubpageId,
  type SplitScreenPracticePayload,
} from '../../utils/skillSubpageLogic';
import {
  buildStudentDashboardSnapshot,
  DASHBOARD_PRIMARY_LEVELS,
  loadDashboardStore,
  recordDashboardActivity,
  saveDashboardStore,
  type DashboardActivityStore,
  type RoadmapStationId,
} from '../../utils/studentDashboardLogic';
import { BrandLogo } from '../BrandLogo';
import { FooterVisitorBar } from '../FooterVisitorBar';
import { OnboardingVideoModal } from '../OnboardingVideoModal';
import { QuickStartTestView } from '../levelHub/QuickStartTestView';
import { StudyPlanHangmanModal } from '../levelHub/StudyPlanHangmanModal';
import type { ExamCenterLaunchOptions } from '../WelcomeScreen';
import { LevelEntryChooser } from './LevelEntryChooser';
import { SkillLibraryView } from './SkillLibraryView';
import { SplitScreenPracticeView } from './SplitScreenPracticeView';

export interface StudentDashboardShellProps {
  exercises: Exercise[];
  progressMap: Record<string, ExerciseProgress>;
  vocabMasteryCount?: number;
  visitorSummary: PublicVisitorSummary;
  currentUser: UserProfile | null;
  lang: UiLanguage;
  selectedHubLevel: EntryHubLevel | null;
  onSelectHubLevel: (level: EntryHubLevel | null) => void;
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
  onLogout: () => void;
  lockedLevelNotice?: string | null;
  onDismissLockedNotice?: () => void;
}

type DashboardActiveView = 'dashboard' | SkillSubpageId;

const LEVEL_SUBTITLES: Record<EntryHubLevel, { labelDe: string; labelAr: string }> = {
  A1: { labelDe: 'Anfänger · Start & Grundlagen', labelAr: 'المستوى الأول A1 · البداية' },
  A2: { labelDe: 'Grundstufe · Alltag & Beruf', labelAr: 'المستوى الثاني A2 · الحياة اليومية' },
  B1: { labelDe: 'Mittelstufe · telc · Goethe · ÖSD', labelAr: 'المستوى المتوسط B1 · الامتحان' },
  B2: { labelDe: 'Beruf & Prüfung · telc B2 & Ausbildung', labelAr: 'المستوى المتقدم B2 · المهنة والامتحان' },
};

function isCoreGermanLevel(lvl: unknown): lvl is EntryHubLevel {
  return lvl === 'A1' || lvl === 'A2' || lvl === 'B1' || lvl === 'B2';
}

export function StudentDashboardShell({
  exercises,
  progressMap,
  vocabMasteryCount = 0,
  visitorSummary,
  currentUser,
  lang,
  selectedHubLevel,
  onSelectHubLevel,
  onOpenVisitorDetails,
  onOpenC2Level,
  onOpenLearningCenter,
  onOpenExamCenter,
  onOpenDeutschlandCenter,
  onOpenCareerStudio,
  onOpenGrammarVocab,
  onOpenAusbildungMarokko,
  grammarVocabLocked = false,
  careerStudioLocked = false,
  onOpenVipPortal,
  onOpenLogin,
  onOpenProfile,
  onOpenAdminFolder,
  onOpenDozentenStudio,
  onLogout,
  lockedLevelNotice,
  onDismissLockedNotice,
}: StudentDashboardShellProps) {
  const isAdmin = currentUser?.role === 'admin';
  const userId = currentUser?.id ?? null;

  const [activityStore, setActivityStore] = useState<DashboardActivityStore>(() =>
    loadDashboardStore(userId)
  );

  // On first visit (no saved level & no selectedHubLevel), show the clean 4-level German chooser!
  const [chosenLevel, setChosenLevel] = useState<EntryHubLevel | null>(() => {
    if (selectedHubLevel) return selectedHubLevel;
    const saved = loadDashboardStore(userId).lastLevel;
    return isCoreGermanLevel(saved) ? saved : null;
  });

  const [activeView, setActiveView] = useState<DashboardActiveView>('dashboard');
  const [activePractice, setActivePractice] = useState<SplitScreenPracticePayload | null>(null);

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [hangmanOpen, setHangmanOpen] = useState(false);
  const [quickTestModal, setQuickTestModal] = useState<{
    open: boolean;
    stationToComplete?: RoadmapStationId;
    titleDe: string;
  }>({ open: false, titleDe: 'Tagesfrage' });
  const [careerModalOpen, setCareerModalOpen] = useState(false);
  const [onboardingOpen, setOnboardingOpen] = useState(false);

  // Sync activity store whenever user switches
  useEffect(() => {
    const loaded = loadDashboardStore(userId);
    setActivityStore(loaded);
  }, [userId]);

  // Sync if App passes selectedHubLevel explicitly
  useEffect(() => {
    if (selectedHubLevel && selectedHubLevel !== chosenLevel) {
      setChosenLevel(selectedHubLevel);
    }
  }, [selectedHubLevel, chosenLevel]);

  const activeLevel: EntryHubLevel = chosenLevel ?? 'B1';

  const hangmanTotalWords = useMemo(
    () => buildExpandedHangmanPool(activeLevel).totalWordsAllLevels,
    [activeLevel]
  );

  const snapshot = useMemo(
    () =>
      buildStudentDashboardSnapshot({
        level: activeLevel,
        exercises,
        progressMap,
        vocabMasteryCount,
        store: activityStore,
      }),
    [activeLevel, exercises, progressMap, vocabMasteryCount, activityStore]
  );

  const handleSelectLevel = (nextLevel: EntryHubLevel) => {
    setChosenLevel(nextLevel);
    setActivePractice(null);
    const updated: DashboardActivityStore = {
      ...activityStore,
      lastLevel: nextLevel,
    };
    setActivityStore(updated);
    saveDashboardStore(userId, updated);
    onSelectHubLevel(nextLevel);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleResetToLevelChooser = () => {
    setMobileMenuOpen(false);
    setActivePractice(null);
    setActiveView('dashboard');
    setChosenLevel(null);
    onSelectHubLevel(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const markActivity = (stationId?: RoadmapStationId) => {
    const next = recordDashboardActivity(activityStore, activeLevel, stationId);
    setActivityStore(next);
    saveDashboardStore(userId, next);
  };

  // Show clean, serious 4-level German chooser before a level is picked
  if (chosenLevel === null) {
    return (
      <LevelEntryChooser
        currentUser={currentUser}
        visitorSummary={visitorSummary}
        onChooseLevel={handleSelectLevel}
        onOpenLogin={onOpenLogin}
        onOpenProfile={onOpenProfile}
        onOpenAdminFolder={onOpenAdminFolder}
        onOpenDozentenStudio={onOpenDozentenStudio}
        onOpenVisitorDetails={onOpenVisitorDetails}
      />
    );
  }

  // Open in-shell Skill Subpage (Hören, Lesen, Schreiben, Sprechen)
  const openSkillSubpage = (skill: SkillSubpageId) => {
    setMobileMenuOpen(false);
    setActivePractice(null);
    setActiveView(skill);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openDashboardHome = () => {
    setMobileMenuOpen(false);
    setActivePractice(null);
    setActiveView('dashboard');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const launchCompleteExams = (provider: 'telc' | 'goethe' | 'oesd' = 'telc') => {
    setMobileMenuOpen(false);
    markActivity();
    if (provider === 'telc' && (activeLevel === 'B1' || activeLevel === 'B2')) {
      onOpenExamCenter({
        level: activeLevel,
        provider: 'telc',
        tab: 'telc-sim',
        telcHubTab: 'exams',
      });
      return;
    }
    onOpenExamCenter({
      level: activeLevel,
      provider,
      tab: 'catalog',
    });
  };

  const launchGrammar = () => {
    setMobileMenuOpen(false);
    if (grammarVocabLocked) {
      onOpenLogin(
        'Melde dich an, um alle Grammatik-Übungen und Arbeitsblätter zu öffnen.'
      );
      return;
    }
    markActivity('grammar');
    onOpenGrammarVocab(activeLevel);
  };

  const launchVocab = () => {
    setMobileMenuOpen(false);
    if (grammarVocabLocked) {
      onOpenLogin(
        'Melde dich an, um das komplette Wortschatz-Training zu öffnen — oder übe direkt kostenlos im Hangman-Spiel.'
      );
      return;
    }
    markActivity();
    onOpenGrammarVocab('vocab');
  };

  const launchHangman = () => {
    setMobileMenuOpen(false);
    setHangmanOpen(true);
  };

  const launchQuickTest = (
    titleDe: string,
    stationToComplete?: RoadmapStationId
  ) => {
    setMobileMenuOpen(false);
    setQuickTestModal({ open: true, titleDe, stationToComplete });
  };

  const handleStationClick = (stationId: RoadmapStationId) => {
    if (stationId === 'words') {
      launchHangman();
      return;
    }
    if (stationId === 'grammar') {
      if (!grammarVocabLocked) {
        launchGrammar();
      } else {
        launchQuickTest(`Grammatik-Übung · Deutsch ${activeLevel}`, 'grammar');
      }
      return;
    }
    if (stationId === 'reading') {
      openSkillSubpage('lesen');
      return;
    }
    openSkillSubpage('hoeren');
  };

  const handleStartSkillCard = (card: SkillExerciseCard) => {
    if (card.isSimulation) {
      launchCompleteExams('telc');
      return;
    }
    const payload = buildSplitScreenPracticePayload(card);
    if (payload) {
      setActivePractice(payload);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      launchCompleteExams('telc');
    }
  };

  const handleUnlockSkillCard = (card: SkillExerciseCard) => {
    onOpenLogin(
      `Melde dich an oder schalte dein GoGermany-Konto frei, um „${card.title}“ (Deutsch ${card.level}) und alle weiteren Übungen zu öffnen.`
    );
  };

  // Logged-in users / admins have full skill-card access; guests get Card 1 free + Lock on Card 2+
  const hasFullSkillAccess = Boolean(currentUser);

  // Pass-chance circular SVG gauge geometry
  const ringSize = 148;
  const strokeWidth = 11;
  const radius = (ringSize - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const ringProgressRatio = snapshot.passChance.isCalculated
    ? (snapshot.passChance.percent ?? 0) / 100
    : Math.max(
        0.06,
        (snapshot.passChance.totalMilestoneStations -
          snapshot.passChance.remainingStations) /
          snapshot.passChance.totalMilestoneStations
      );
  const strokeDashoffset = circumference * (1 - ringProgressRatio);

  const firstName = currentUser?.fullName?.trim().split(/\s+/)[0] ?? null;

  const navItemClass = (isActive: boolean) =>
    isActive
      ? 'w-full flex items-center gap-3 rounded-xl bg-[#162647] px-3.5 py-2.5 text-sm font-bold text-white shadow-xs cursor-pointer'
      : 'w-full flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-[#F4F6FA] hover:text-[#162647] transition-colors cursor-pointer';

  const renderSidebarNavigation = () => (
    <div className="flex h-full flex-col justify-between">
      <div className="space-y-5">
        {/* Brand Header (click logo to return to 4-level overview) */}
        <div className="flex items-center justify-between px-1">
          <button
            type="button"
            data-testid="sidebar-logo-btn"
            onClick={handleResetToLevelChooser}
            title="Zur 4-Niveaus-Auswahl (A1–B2)"
            aria-label="GoGermany – Zur Niveau-Auswahl"
            className="rounded-lg text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#162647] cursor-pointer"
          >
            <BrandLogo variant="light" size="md" showSubtitle={false} />
          </button>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(false)}
            aria-label="Menü schließen"
            className="lg:hidden inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-100 cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Navigation Links */}
        <nav aria-label="Hauptnavigation" className="space-y-5">
          <div>
            <button
              type="button"
              data-testid="sidebar-nav-dashboard"
              onClick={openDashboardHome}
              className={navItemClass(activeView === 'dashboard')}
            >
              <Home
                className={`h-4 w-4 shrink-0 ${
                  activeView === 'dashboard' ? 'text-[#FBBF24]' : 'text-[#162647]'
                }`}
                aria-hidden="true"
              />
              <span>Dashboard</span>
            </button>
          </div>

          {/* Section: Prüfungsvorbereitung ([gewähltes Niveau]) */}
          <div className="space-y-1">
            <p
              data-testid="sidebar-section-exam"
              className="px-3 text-[11px] font-extrabold uppercase tracking-wider text-slate-400"
            >
              Prüfungsvorbereitung ({activeLevel})
            </p>
            <button
              type="button"
              data-testid="sidebar-nav-hoeren"
              onClick={() => openSkillSubpage('hoeren')}
              className={navItemClass(activeView === 'hoeren')}
            >
              <Headphones
                className={`h-4 w-4 shrink-0 ${
                  activeView === 'hoeren' ? 'text-[#FBBF24]' : 'text-[#C81E1E]'
                }`}
                aria-hidden="true"
              />
              <span>Hören</span>
            </button>
            <button
              type="button"
              data-testid="sidebar-nav-lesen"
              onClick={() => openSkillSubpage('lesen')}
              className={navItemClass(activeView === 'lesen')}
            >
              <BookOpen
                className={`h-4 w-4 shrink-0 ${
                  activeView === 'lesen' ? 'text-[#FBBF24]' : 'text-[#162647]'
                }`}
                aria-hidden="true"
              />
              <span>Lesen</span>
            </button>
            <button
              type="button"
              data-testid="sidebar-nav-schreiben"
              onClick={() => openSkillSubpage('schreiben')}
              className={navItemClass(activeView === 'schreiben')}
            >
              <PenLine
                className={`h-4 w-4 shrink-0 ${
                  activeView === 'schreiben' ? 'text-[#FBBF24]' : 'text-[#D97706]'
                }`}
                aria-hidden="true"
              />
              <span>Schreiben</span>
            </button>
            <button
              type="button"
              data-testid="sidebar-nav-sprechen"
              onClick={() => openSkillSubpage('sprechen')}
              className={navItemClass(activeView === 'sprechen')}
            >
              <MessageCircle
                className={`h-4 w-4 shrink-0 ${
                  activeView === 'sprechen' ? 'text-[#FBBF24]' : 'text-emerald-600'
                }`}
                aria-hidden="true"
              />
              <span>Sprechen</span>
            </button>
            <button
              type="button"
              data-testid="sidebar-nav-exams"
              onClick={() => launchCompleteExams('telc')}
              className="w-full flex items-start gap-3 rounded-xl px-3.5 py-2.5 text-left text-sm font-semibold text-slate-700 hover:bg-[#FEF2F2] hover:text-[#C81E1E] transition-colors cursor-pointer"
            >
              <GraduationCap
                className="mt-0.5 h-4 w-4 text-[#C81E1E] shrink-0"
                aria-hidden="true"
              />
              <span className="leading-tight">
                <span className="block font-bold">Komplette Prüfungen</span>
                <span className="block text-[11px] font-medium text-slate-400">
                  telc · Goethe · ÖSD
                </span>
              </span>
            </button>
          </div>

          {/* Section: Lernen & Spielen ([gewähltes Niveau]) */}
          <div className="space-y-1">
            <p
              data-testid="sidebar-section-learn"
              className="px-3 text-[11px] font-extrabold uppercase tracking-wider text-slate-400"
            >
              Lernen &amp; Spielen ({activeLevel})
            </p>
            <button
              type="button"
              data-testid="sidebar-nav-grammatik"
              onClick={launchGrammar}
              className="w-full flex items-center justify-between gap-2 rounded-xl px-3.5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-[#F4F6FA] hover:text-[#162647] transition-colors cursor-pointer"
            >
              <span className="flex items-center gap-3">
                <BookMarked className="h-4 w-4 text-[#162647] shrink-0" aria-hidden="true" />
                <span>Grammatik</span>
              </span>
              {grammarVocabLocked && (
                <Lock className="h-3.5 w-3.5 text-slate-400 shrink-0" aria-hidden="true" />
              )}
            </button>
            <button
              type="button"
              data-testid="sidebar-nav-wortschatz"
              onClick={launchVocab}
              className="w-full flex items-center justify-between gap-2 rounded-xl px-3.5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-[#F4F6FA] hover:text-[#162647] transition-colors cursor-pointer"
            >
              <span className="flex items-center gap-3">
                <BookA className="h-4 w-4 text-[#D97706] shrink-0" aria-hidden="true" />
                <span>Wortschatz</span>
              </span>
              {grammarVocabLocked && (
                <Lock className="h-3.5 w-3.5 text-slate-400 shrink-0" aria-hidden="true" />
              )}
            </button>
            <button
              type="button"
              data-testid="sidebar-nav-hangman"
              onClick={launchHangman}
              className="w-full flex items-start gap-3 rounded-xl px-3.5 py-2.5 text-left text-sm font-semibold text-slate-700 hover:bg-emerald-50 hover:text-emerald-800 transition-colors cursor-pointer"
            >
              <Gamepad2
                className="mt-0.5 h-4 w-4 text-emerald-600 shrink-0"
                aria-hidden="true"
              />
              <span className="leading-tight">
                <span className="block font-bold">Hangman-Spiel</span>
                <span className="block text-[11px] font-medium text-slate-400">
                  {Math.max(140, hangmanTotalWords)} Wörter A1–B2
                </span>
              </span>
            </button>
          </div>
        </nav>
      </div>

      {/* Bottom Profile / Account & Prof. Khalid Admin Controls */}
      <div className="mt-6 pt-4 border-t border-slate-200/80 space-y-2.5">
        {isAdmin && (
          <div className="grid grid-cols-1 gap-1.5">
            {onOpenDozentenStudio && (
              <button
                type="button"
                data-testid="sidebar-dozenten-studio-btn"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenDozentenStudio();
                }}
                className="w-full flex items-center gap-2.5 rounded-xl bg-[#FEF3C7] border border-[#F59E0B]/40 px-3 py-2 text-xs font-extrabold text-[#162647] hover:bg-[#FDE68A] transition-colors cursor-pointer"
              >
                <Settings2 className="h-4 w-4 text-[#B45309] shrink-0" aria-hidden="true" />
                <span>Dozent-Studio</span>
              </button>
            )}
            <button
              type="button"
              data-testid="sidebar-admin-folder-btn"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenAdminFolder();
              }}
              className="w-full flex items-center gap-2.5 rounded-xl bg-slate-100 border border-slate-200 px-3 py-2 text-xs font-bold text-[#162647] hover:bg-slate-200/80 transition-colors cursor-pointer"
            >
              <FolderLock className="h-4 w-4 text-[#C81E1E] shrink-0" aria-hidden="true" />
              <span>Admin-Ordner</span>
            </button>
          </div>
        )}

        {currentUser ? (
          <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-3 space-y-2.5">
            <button
              type="button"
              data-testid="sidebar-profile-btn"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenProfile();
              }}
              className="w-full flex items-center gap-2.5 text-left cursor-pointer group"
            >
              <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#162647] text-xs font-extrabold text-[#FBBF24]">
                {currentUser.fullName
                  .split(/\s+/)
                  .slice(0, 2)
                  .map((p) => p[0]?.toUpperCase() ?? '')
                  .join('') || 'GG'}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-xs font-extrabold text-[#162647] group-hover:text-[#C81E1E] transition-colors">
                  {currentUser.fullName}
                </span>
                <span className="block text-[11px] font-medium text-slate-500">
                  Mein Konto
                </span>
              </span>
              <ChevronRight className="h-4 w-4 text-slate-400 shrink-0" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onLogout();
              }}
              className="w-full inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-600 hover:bg-rose-50 hover:text-[#C81E1E] hover:border-rose-200 transition-colors cursor-pointer"
            >
              <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Abmelden</span>
            </button>
          </div>
        ) : (
          <button
            type="button"
            data-testid="sidebar-login-btn"
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenLogin();
            }}
            className="w-full flex items-center justify-center gap-2 rounded-xl border border-[#162647]/20 bg-[#162647] hover:bg-[#1E335C] px-4 py-2.5 text-sm font-bold text-white shadow-xs transition-colors cursor-pointer"
          >
            <LogIn className="h-4 w-4 text-[#FBBF24]" aria-hidden="true" />
            <span>Anmelden / Konto</span>
          </button>
        )}
      </div>
    </div>
  );

  return (
    <div
      data-testid="student-dashboard-shell"
      className="min-h-screen bg-[#F4F6FA] text-[#162647] flex flex-col lg:flex-row"
    >
      {/* DESKTOP LEFT SIDEBAR */}
      <aside
        aria-label="Seitenleiste"
        data-testid="dashboard-left-sidebar"
        className="hidden lg:flex lg:w-[258px] lg:shrink-0 lg:flex-col lg:sticky lg:top-0 lg:h-screen lg:overflow-y-auto border-r border-slate-200/80 bg-white px-4 py-5"
      >
        {renderSidebarNavigation()}
      </aside>

      {/* MOBILE TOP BAR */}
      <header className="lg:hidden sticky top-0 z-30 border-b border-slate-200/90 bg-white/95 backdrop-blur-md px-4 py-3 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5 min-w-0">
          <button
            type="button"
            data-testid="mobile-menu-open-btn"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Navigation öffnen"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-[#162647] hover:bg-slate-100 cursor-pointer"
          >
            <Menu className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={handleResetToLevelChooser}
            aria-label="GoGermany – Zur Niveau-Auswahl"
            className="cursor-pointer"
          >
            <BrandLogo variant="light" size="sm" showSubtitle={false} />
          </button>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {isAdmin && onOpenDozentenStudio && (
            <button
              type="button"
              onClick={onOpenDozentenStudio}
              className="inline-flex h-9 items-center gap-1 rounded-xl bg-[#FEF3C7] border border-[#F59E0B]/40 px-2.5 text-xs font-extrabold text-[#162647] cursor-pointer"
            >
              <Settings2 className="h-3.5 w-3.5 text-[#B45309]" aria-hidden="true" />
              <span>Studio</span>
            </button>
          )}
          {currentUser ? (
            <button
              type="button"
              data-testid="mobile-profile-btn"
              onClick={onOpenProfile}
              className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-slate-200 bg-[#F4F6FA] px-3 text-xs font-bold text-[#162647] cursor-pointer"
            >
              <User className="h-3.5 w-3.5 text-[#C81E1E]" aria-hidden="true" />
              <span className="max-w-[90px] truncate">{firstName ?? 'Konto'}</span>
            </button>
          ) : (
            <button
              type="button"
              data-testid="header-login-btn"
              onClick={() => onOpenLogin()}
              className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-[#162647] px-3.5 text-xs font-bold text-white cursor-pointer"
            >
              <LogIn className="h-3.5 w-3.5 text-[#FBBF24]" aria-hidden="true" />
              <span>Anmelden</span>
            </button>
          )}
        </div>
      </header>

      {/* MOBILE SLIDE-OVER DRAWER */}
      {mobileMenuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Menü"
          className="lg:hidden fixed inset-0 z-50 flex"
        >
          <div
            className="fixed inset-0 bg-slate-900/45 backdrop-blur-xs"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="relative z-10 w-[280px] max-w-[84vw] h-full overflow-y-auto bg-white px-4 py-5 shadow-2xl">
            {renderSidebarNavigation()}
          </div>
        </div>
      )}

      {/* MAIN WORKSPACE + FOOTER */}
      <div className="flex-1 min-w-0 flex flex-col justify-between pb-20 lg:pb-0">
        <main className="w-full max-w-[1180px] mx-auto px-4 sm:px-6 lg:px-7 py-5 sm:py-6 space-y-5">
          {/* PERMANENT PROMINENT GERMAN LEVEL BAR ON EVERY PAGE */}
          <section
            aria-label="Deutsch-Niveau wählen"
            data-testid="persistent-level-bar"
            className="rounded-2xl border border-slate-200/90 bg-white px-4 py-3.5 sm:px-5 shadow-[0_2px_10px_rgba(15,27,51,0.04)] flex flex-col gap-3 md:flex-row md:items-center md:justify-between"
          >
            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
              <span className="text-xs sm:text-sm font-extrabold text-[#162647] whitespace-nowrap">
                Deutsch-Niveau wählen:
              </span>

              <div
                role="tablist"
                aria-label="Sprachniveau A1 bis B2"
                data-testid="dashboard-level-switcher"
                className="grid grid-cols-4 sm:inline-flex items-center gap-1.5 rounded-xl bg-[#F4F6FA] p-1 border border-slate-200/70 w-full sm:w-auto"
              >
                {DASHBOARD_PRIMARY_LEVELS.map((lvl) => {
                  const isSelected = activeLevel === lvl;
                  return (
                    <button
                      key={lvl}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      data-testid={`dash-level-${lvl}`}
                      onClick={() => handleSelectLevel(lvl)}
                      className={`sm:min-w-[54px] h-9 px-3 rounded-lg text-xs sm:text-sm font-extrabold transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-[#C81E1E] text-white shadow-sm shadow-[#C81E1E]/25'
                          : 'text-[#162647] hover:bg-white'
                      }`}
                    >
                      {lvl}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex items-center justify-between md:justify-end gap-2.5">
              <span
                data-testid="active-level-badge"
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#FEF2F2] border border-[#C81E1E]/25 px-3 py-1.5 text-xs font-extrabold text-[#C81E1E]"
              >
                <span className="h-2 w-2 rounded-full bg-[#C81E1E]" aria-hidden="true" />
                <span>Aktives Niveau: {activeLevel}</span>
              </span>

              <button
                type="button"
                data-testid="level-bar-all-levels-btn"
                onClick={handleResetToLevelChooser}
                className="text-xs font-bold text-slate-500 hover:text-[#162647] transition-colors cursor-pointer whitespace-nowrap"
              >
                Alle 4 Niveaus
              </button>
            </div>
          </section>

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

          {/* DYNAMIC MAIN BODY: SPLIT-SCREEN EXERCISE | SKILL 3-COLUMN GRID | MAIN DASHBOARD */}
          {activePractice ? (
            <SplitScreenPracticeView
              payload={activePractice}
              onBack={() => setActivePractice(null)}
              onComplete={() => {
                const station: RoadmapStationId | undefined =
                  activePractice.skill === 'lesen'
                    ? 'reading'
                    : activePractice.skill === 'hoeren'
                      ? 'listening'
                      : undefined;
                markActivity(station);
              }}
            />
          ) : activeView !== 'dashboard' ? (
            <SkillLibraryView
              level={activeLevel}
              skill={activeView}
              exercises={exercises}
              hasFullAccess={hasFullSkillAccess}
              onBackToDashboard={openDashboardHome}
              onStartCard={handleStartSkillCard}
              onUnlockRequest={handleUnlockSkillCard}
              onOpenFullExamCenter={() => launchCompleteExams('telc')}
            />
          ) : (
            <>
              {/* FRIENDLY LEVEL TITLE ROW */}
              <div className="space-y-0.5 px-0.5">
                <h1 className="font-display text-xl sm:text-2xl font-extrabold tracking-tight text-[#162647]">
                  {firstName
                    ? `Hallo ${firstName} – Deutsch ${activeLevel} Dashboard`
                    : `Deutsch ${activeLevel} – Dein Lern-Dashboard`}
                </h1>
                <p className="text-xs sm:text-sm font-medium text-slate-500">
                  {LEVEL_SUBTITLES[activeLevel].labelDe}
                  <span className="mx-1.5 text-slate-300" aria-hidden="true">
                    ·
                  </span>
                  <span dir="rtl" className="text-slate-600 font-semibold">
                    {LEVEL_SUBTITLES[activeLevel].labelAr}
                  </span>
                </p>
              </div>

              {/* TWO-COLUMN DASHBOARD CONTENT: CENTER CARDS + RIGHT PASS-CHANCE COLUMN */}
              <div className="grid grid-cols-1 xl:grid-cols-[minmax(0,1fr)_316px] gap-5 items-start">
                {/* CENTER COLUMN */}
                <div className="space-y-5 min-w-0">
                  {/* KARTE 1: MEIN PRÜFUNGSWEG – DEUTSCH [A1/A2/B1/B2] */}
                  <section
                    aria-label={`Mein Prüfungsweg – Deutsch ${activeLevel}`}
                    data-testid="dashboard-roadmap-card"
                    className="rounded-2xl border border-slate-200/85 bg-white p-5 sm:p-6 shadow-[0_2px_12px_rgba(15,27,51,0.04)] space-y-5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <h2 className="font-display text-lg font-extrabold text-[#162647]">
                          Mein Prüfungsweg – Deutsch {activeLevel}
                        </h2>
                        <p className="text-xs font-medium text-slate-500">
                          4 klare Schritte für deinen Erfolg in Deutsch {activeLevel}.
                        </p>
                      </div>
                      <span
                        data-testid="roadmap-progress-badge"
                        className="inline-flex items-center gap-1.5 rounded-xl bg-[#FEF3C7] border border-[#F59E0B]/30 px-3 py-1 text-xs font-extrabold text-[#92400E] tabular-nums"
                      >
                        <Sparkles className="h-3.5 w-3.5 text-[#D97706]" aria-hidden="true" />
                        <span>
                          {snapshot.completedStationsCount} / {snapshot.totalStationsCount}{' '}
                          Stationen geschafft
                        </span>
                      </span>
                    </div>

                    {/* 4 STATIONS WITH HORIZONTAL DASHED CONNECTOR LINE */}
                    <div className="relative pt-2">
                      <div
                        aria-hidden="true"
                        className="hidden sm:block absolute top-[34px] left-[12.5%] right-[12.5%] border-t-2 border-dashed border-slate-300 pointer-events-none z-0"
                      />

                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 relative z-10">
                        {snapshot.stations.map((station) => {
                          const StationIcon =
                            station.id === 'words'
                              ? BookA
                              : station.id === 'grammar'
                                ? BookMarked
                                : station.id === 'reading'
                                  ? BookOpen
                                  : Headphones;

                          return (
                            <button
                              key={station.id}
                              type="button"
                              data-testid={`roadmap-station-${station.id}`}
                              onClick={() => handleStationClick(station.id)}
                              className="group h-full flex flex-col items-center text-center cursor-pointer focus-visible:outline-none"
                            >
                              <span
                                className={`relative z-10 inline-flex h-13 w-13 shrink-0 items-center justify-center rounded-full border-2 transition-all duration-150 group-hover:scale-105 ${
                                  station.completed
                                    ? 'border-emerald-500 bg-emerald-500 text-white shadow-sm ring-4 ring-emerald-50'
                                    : station.isCurrent
                                      ? 'border-[#C81E1E] bg-[#C81E1E] text-white shadow-md shadow-[#C81E1E]/25 ring-4 ring-[#FEE2E2]'
                                      : 'border-slate-300 bg-white text-[#162647] ring-4 ring-white group-hover:border-[#162647]'
                                }`}
                              >
                                {station.completed ? (
                                  <Check className="h-5 w-5 stroke-[2.75]" aria-hidden="true" />
                                ) : (
                                  <StationIcon className="h-5 w-5" aria-hidden="true" />
                                )}
                                <span
                                  className={`absolute -top-1 -right-1 inline-flex h-5 w-5 items-center justify-center rounded-full text-[10px] font-extrabold tabular-nums ${
                                    station.completed
                                      ? 'bg-emerald-700 text-white'
                                      : station.isCurrent
                                        ? 'bg-[#FBBF24] text-[#162647]'
                                        : 'bg-slate-200 text-slate-700'
                                  }`}
                                >
                                  {station.index}
                                </span>
                              </span>

                              <div
                                className={`mt-3 w-full flex-1 flex flex-col justify-between rounded-xl border px-2.5 py-2.5 transition-colors ${
                                  station.isCurrent
                                    ? 'border-[#C81E1E]/40 bg-[#FFF7F7]'
                                    : station.completed
                                      ? 'border-emerald-200 bg-emerald-50/70'
                                      : 'border-slate-200/80 bg-[#F8FAFC] group-hover:border-slate-300 group-hover:bg-white'
                                }`}
                              >
                                <div>
                                  <span className="block text-xs sm:text-[13px] font-extrabold text-[#162647] leading-snug">
                                    {station.titleDe}
                                  </span>
                                  <span
                                    dir="rtl"
                                    className="mt-0.5 block text-[11px] font-medium text-slate-500 leading-tight"
                                  >
                                    {station.titleAr}
                                  </span>
                                </div>

                                <span
                                  className={`mt-2 inline-block text-[11px] font-bold ${
                                    station.completed
                                      ? 'text-emerald-700'
                                      : station.isCurrent
                                        ? 'text-[#C81E1E]'
                                        : 'text-slate-400 group-hover:text-[#162647]'
                                  }`}
                                >
                                  {station.completed
                                    ? 'Erledigt'
                                    : station.isCurrent
                                      ? 'Jetzt starten →'
                                      : 'Öffnen →'}
                                </span>
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Progress strip */}
                    <div className="space-y-1.5 pt-1">
                      <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
                        <span>Fortschritt in Deutsch {activeLevel} · Etappe 1</span>
                        <span className="font-extrabold text-[#162647] tabular-nums">
                          {Math.round(
                            (snapshot.completedStationsCount / snapshot.totalStationsCount) *
                              100
                          )}{' '}
                          %
                        </span>
                      </div>
                      <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-[#C81E1E] to-[#F59E0B] transition-all duration-300"
                          style={{
                            width: `${Math.max(
                              6,
                              Math.round(
                                (snapshot.completedStationsCount /
                                  snapshot.totalStationsCount) *
                                  100
                              )
                            )}%`,
                          }}
                        />
                      </div>
                    </div>
                  </section>

                  {/* KARTE 2: DEIN GESAMTSTAND – DEUTSCH [A1/A2/B1/B2] */}
                  <section
                    aria-label={`Dein Gesamtstand – Deutsch ${activeLevel}`}
                    data-testid="dashboard-overview-card"
                    className="space-y-3"
                  >
                    <div className="flex items-center justify-between px-0.5">
                      <h2 className="font-display text-base sm:text-lg font-extrabold text-[#162647]">
                        Dein Gesamtstand – Deutsch {activeLevel}
                      </h2>
                      <button
                        type="button"
                        onClick={() => onOpenLearningCenter(activeLevel)}
                        className="text-xs font-bold text-[#162647] hover:text-[#C81E1E] transition-colors cursor-pointer"
                      >
                        Lernzentrum {activeLevel} →
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                      {/* 1. Wortschatz */}
                      <div className="rounded-2xl border border-slate-200/85 bg-white p-4 shadow-[0_2px_10px_rgba(15,27,51,0.03)] flex flex-col justify-between gap-3.5">
                        <div className="flex items-start justify-between gap-2">
                          <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#FEF3C7] text-[#D97706]">
                            <BookA className="h-5 w-5" aria-hidden="true" />
                          </span>
                          <span className="font-display text-xl font-extrabold text-[#162647] tabular-nums">
                            {snapshot.overall.vocabPercent} %
                          </span>
                        </div>

                        <div className="space-y-2">
                          <div>
                            <h3 className="text-sm font-extrabold text-[#162647]">
                              Wortschatz ({activeLevel})
                            </h3>
                            <p className="text-xs text-slate-500 tabular-nums">
                              {snapshot.overall.vocabDone} von {snapshot.overall.vocabTarget}{' '}
                              Wörtern geübt
                            </p>
                          </div>
                          <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                            <div
                              className="h-full rounded-full bg-[#F59E0B] transition-all duration-300"
                              style={{
                                width: `${Math.max(4, snapshot.overall.vocabPercent)}%`,
                              }}
                            />
                          </div>
                        </div>

                        <button
                          type="button"
                          data-testid="overview-vocab-link"
                          onClick={launchVocab}
                          className="inline-flex items-center justify-between text-xs font-extrabold text-[#162647] hover:text-[#C81E1E] pt-1 border-t border-slate-100 cursor-pointer"
                        >
                          <span>Zu den Wörtern</span>
                          <ChevronRight className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>

                      {/* 2. Grammatik */}
                      <div className="rounded-2xl border border-slate-200/85 bg-white p-4 shadow-[0_2px_10px_rgba(15,27,51,0.03)] flex flex-col justify-between gap-3.5">
                        <div className="flex items-start justify-between gap-2">
                          <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#162647]">
                            <BookMarked className="h-5 w-5" aria-hidden="true" />
                          </span>
                          <span className="font-display text-xl font-extrabold text-[#162647] tabular-nums">
                            {snapshot.overall.grammarPercent} %
                          </span>
                        </div>

                        <div className="space-y-2">
                          <div>
                            <h3 className="text-sm font-extrabold text-[#162647]">
                              Grammatik ({activeLevel})
                            </h3>
                            <p className="text-xs text-slate-500 tabular-nums">
                              {snapshot.overall.grammarDone} von{' '}
                              {snapshot.overall.grammarTarget} Übungen gelöst
                            </p>
                          </div>
                          <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                            <div
                              className="h-full rounded-full bg-[#162647] transition-all duration-300"
                              style={{
                                width: `${Math.max(4, snapshot.overall.grammarPercent)}%`,
                              }}
                            />
                          </div>
                        </div>

                        <button
                          type="button"
                          data-testid="overview-grammar-link"
                          onClick={launchGrammar}
                          className="inline-flex items-center justify-between text-xs font-extrabold text-[#162647] hover:text-[#C81E1E] pt-1 border-t border-slate-100 cursor-pointer"
                        >
                          <span>Zur Grammatik</span>
                          <ChevronRight className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>

                      {/* 3. Prüfungsübungen */}
                      <div className="rounded-2xl border border-slate-200/85 bg-white p-4 shadow-[0_2px_10px_rgba(15,27,51,0.03)] flex flex-col justify-between gap-3.5">
                        <div className="flex items-start justify-between gap-2">
                          <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#FEF2F2] text-[#C81E1E]">
                            <GraduationCap className="h-5 w-5" aria-hidden="true" />
                          </span>
                          <span className="font-display text-xl font-extrabold text-[#162647] tabular-nums">
                            {snapshot.overall.examsPercent} %
                          </span>
                        </div>

                        <div className="space-y-2">
                          <div>
                            <h3 className="text-sm font-extrabold text-[#162647]">
                              Prüfungsübungen ({activeLevel})
                            </h3>
                            <p className="text-xs text-slate-500 tabular-nums">
                              {snapshot.overall.examsDone} von {snapshot.overall.examsTotal}{' '}
                              Aufgaben erledigt
                            </p>
                          </div>
                          <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                            <div
                              className="h-full rounded-full bg-[#C81E1E] transition-all duration-300"
                              style={{
                                width: `${Math.max(4, snapshot.overall.examsPercent)}%`,
                              }}
                            />
                          </div>
                        </div>

                        <button
                          type="button"
                          data-testid="overview-exams-link"
                          onClick={() => openSkillSubpage('lesen')}
                          className="inline-flex items-center justify-between text-xs font-extrabold text-[#162647] hover:text-[#C81E1E] pt-1 border-t border-slate-100 cursor-pointer"
                        >
                          <span>Zu den Übungen</span>
                          <ChevronRight className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </section>

                  {/* UNTERE REIHE: LERNKALENDER + TÄGLICHE AKTIVITÄTEN */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    {/* LERNKALENDER */}
                    <section
                      aria-label="Lernkalender"
                      data-testid="dashboard-calendar-card"
                      className="rounded-2xl border border-slate-200/85 bg-white p-5 shadow-[0_2px_10px_rgba(15,27,51,0.03)] flex flex-col justify-between gap-4"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#162647]">
                            <CalendarDays className="h-4 w-4" aria-hidden="true" />
                          </span>
                          <div>
                            <h2 className="font-display text-base font-extrabold text-[#162647]">
                              Lernkalender
                            </h2>
                            <p className="text-[11px] font-medium text-slate-500">
                              Letzte 14 Tage
                            </p>
                          </div>
                        </div>
                        <span
                          data-testid="calendar-active-count"
                          className="rounded-xl bg-[#F4F6FA] px-2.5 py-1 text-xs font-extrabold text-[#162647] tabular-nums"
                        >
                          {snapshot.activeDaysIn14} / 14 Tage
                        </span>
                      </div>

                      <div className="grid grid-cols-7 gap-2">
                        {snapshot.calendarDays.map((cell) => (
                          <div
                            key={cell.isoDate}
                            data-testid={cell.isToday ? 'calendar-day-today' : undefined}
                            data-active={cell.isActive ? 'true' : 'false'}
                            title={`${cell.weekdayShort}, ${cell.isoDate}${
                              cell.isActive ? ' – Aktiv gelernt' : ''
                            }`}
                            className={`flex flex-col items-center justify-center rounded-xl py-2 px-1 border text-center transition-colors ${
                              cell.isActive
                                ? 'border-[#C81E1E] bg-[#C81E1E] text-white shadow-xs'
                                : cell.isToday
                                  ? 'border-[#162647] bg-[#EFF6FF] text-[#162647]'
                                  : 'border-slate-200/80 bg-[#F8FAFC] text-slate-500'
                            }`}
                          >
                            <span
                              className={`text-[10px] font-bold uppercase ${
                                cell.isActive
                                  ? 'text-rose-100'
                                  : cell.isToday
                                    ? 'text-[#162647]'
                                    : 'text-slate-400'
                              }`}
                            >
                              {cell.weekdayShort}
                            </span>
                            <span className="mt-0.5 text-xs font-extrabold tabular-nums">
                              {cell.dayOfMonth}
                            </span>
                          </div>
                        ))}
                      </div>

                      <p className="text-xs text-slate-500 leading-relaxed">
                        Jede erledigte Übung markiert deinen Lerntag automatisch im Kalender.
                      </p>
                    </section>

                    {/* TÄGLICHE AKTIVITÄTEN */}
                    <section
                      aria-label="Tägliche Aktivitäten"
                      data-testid="dashboard-activities-card"
                      className="rounded-2xl border border-slate-200/85 bg-white p-5 shadow-[0_2px_10px_rgba(15,27,51,0.03)] space-y-4"
                    >
                      <div>
                        <h2 className="font-display text-base font-extrabold text-[#162647]">
                          Tägliche Aktivitäten ({activeLevel})
                        </h2>
                        <p className="text-[11px] font-medium text-slate-500">
                          Kurze Impulse für jeden Tag
                        </p>
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <button
                          type="button"
                          data-testid="activity-tile-tagesfrage"
                          onClick={() =>
                            launchQuickTest(`Tagesfrage · Deutsch ${activeLevel}`, 'reading')
                          }
                          className="group flex flex-col justify-between text-left rounded-2xl border border-amber-200/90 bg-[#FFFBEB] hover:border-[#F59E0B] hover:bg-[#FEF3C7]/70 p-3.5 min-h-[104px] transition-all cursor-pointer"
                        >
                          <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-white text-[#D97706] shadow-2xs">
                            <HelpCircle className="h-4 w-4" aria-hidden="true" />
                          </span>
                          <div className="mt-2.5">
                            <span className="block text-sm font-extrabold text-[#162647]">
                              Tagesfrage
                            </span>
                            <span className="block text-[11px] font-medium text-slate-600">
                              5 schnelle Aufgaben
                            </span>
                          </div>
                        </button>

                        <button
                          type="button"
                          data-testid="activity-tile-wortquiz"
                          onClick={grammarVocabLocked ? launchHangman : launchVocab}
                          className="group flex flex-col justify-between text-left rounded-2xl border border-blue-200/80 bg-[#EFF6FF] hover:border-[#162647]/50 hover:bg-blue-100/60 p-3.5 min-h-[104px] transition-all cursor-pointer"
                        >
                          <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-white text-[#162647] shadow-2xs">
                            <BookA className="h-4 w-4" aria-hidden="true" />
                          </span>
                          <div className="mt-2.5">
                            <span className="block text-sm font-extrabold text-[#162647]">
                              Wortquiz
                            </span>
                            <span className="block text-[11px] font-medium text-slate-600">
                              Vokabeln festigen
                            </span>
                          </div>
                        </button>

                        <button
                          type="button"
                          data-testid="activity-tile-hangman"
                          onClick={launchHangman}
                          className="group flex flex-col justify-between text-left rounded-2xl border border-emerald-200/90 bg-[#ECFDF5] hover:border-emerald-400 hover:bg-emerald-100/70 p-3.5 min-h-[104px] transition-all cursor-pointer"
                        >
                          <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-white text-emerald-700 shadow-2xs">
                            <Gamepad2 className="h-4 w-4" aria-hidden="true" />
                          </span>
                          <div className="mt-2.5">
                            <span className="block text-sm font-extrabold text-[#162647]">
                              Hangman-Spiel
                            </span>
                            <span className="block text-[11px] font-medium text-slate-600">
                              {Math.max(140, hangmanTotalWords)} Wörter A1–B2
                            </span>
                          </div>
                        </button>

                        <button
                          type="button"
                          data-testid="activity-tile-ausbildung"
                          onClick={() => setCareerModalOpen(true)}
                          className="group flex flex-col justify-between text-left rounded-2xl border border-rose-200/90 bg-[#FEF2F2] hover:border-[#C81E1E]/60 hover:bg-rose-100/60 p-3.5 min-h-[104px] transition-all cursor-pointer"
                        >
                          <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-white text-[#C81E1E] shadow-2xs">
                            <Briefcase className="h-4 w-4" aria-hidden="true" />
                          </span>
                          <div className="mt-2.5">
                            <span className="block text-sm font-extrabold text-[#162647] leading-tight">
                              Ausbildung &amp; Bewerbung
                            </span>
                            <span className="block text-[11px] font-medium text-slate-600">
                              Stellen, CV &amp; mehr
                            </span>
                          </div>
                        </button>
                      </div>
                    </section>
                  </div>
                </div>

                {/* RIGHT SIDEBAR: BESTEHENSCHANCE + 4-SKILL-CHECKLISTE + DIREKTER START */}
                <aside
                  aria-label="Bestehenschance und nächster Schritt"
                  data-testid="dashboard-pass-chance-card"
                  className="rounded-2xl border border-slate-200/85 bg-white p-5 sm:p-6 shadow-[0_2px_12px_rgba(15,27,51,0.04)] space-y-5 xl:sticky xl:top-6"
                >
                  <div className="text-center space-y-3">
                    <div className="flex items-center justify-between">
                      <h2 className="font-display text-base font-extrabold text-[#162647]">
                        Bestehenschance
                      </h2>
                      <span className="rounded-lg bg-[#FEF2F2] px-2 py-0.5 text-[11px] font-extrabold text-[#C81E1E]">
                        Deutsch {activeLevel}
                      </span>
                    </div>

                    <div className="relative mx-auto flex h-[148px] w-[148px] items-center justify-center">
                      <svg
                        width={ringSize}
                        height={ringSize}
                        viewBox={`0 0 ${ringSize} ${ringSize}`}
                        className="-rotate-90"
                        aria-hidden="true"
                      >
                        <defs>
                          <linearGradient
                            id="ggPassRingGrad"
                            x1="0%"
                            y1="0%"
                            x2="100%"
                            y2="0%"
                          >
                            <stop offset="0%" stopColor="#C81E1E" />
                            <stop offset="100%" stopColor="#F59E0B" />
                          </linearGradient>
                        </defs>
                        <circle
                          cx={ringSize / 2}
                          cy={ringSize / 2}
                          r={radius}
                          fill="none"
                          stroke="#E9EEF5"
                          strokeWidth={strokeWidth}
                        />
                        <circle
                          cx={ringSize / 2}
                          cy={ringSize / 2}
                          r={radius}
                          fill="none"
                          stroke="url(#ggPassRingGrad)"
                          strokeWidth={strokeWidth}
                          strokeLinecap="round"
                          strokeDasharray={circumference}
                          strokeDashoffset={strokeDashoffset}
                          className="transition-all duration-500"
                        />
                      </svg>

                      <div className="absolute inset-0 flex flex-col items-center justify-center px-3 text-center">
                        {snapshot.passChance.isCalculated ? (
                          <>
                            <span className="font-display text-3xl font-extrabold text-[#162647] tabular-nums leading-none">
                              {snapshot.passChance.percent} %
                            </span>
                            <span className="mt-1 text-[11px] font-bold text-emerald-700">
                              Prüfungsprognose
                            </span>
                          </>
                        ) : (
                          <>
                            <span
                              data-testid="pass-chance-remaining"
                              className="font-display text-3xl font-extrabold text-[#162647] tabular-nums leading-none"
                            >
                              {snapshot.passChance.remainingStations}
                            </span>
                            <span className="mt-1 text-[11px] font-bold text-slate-500 leading-tight">
                              Stationen übrig
                            </span>
                          </>
                        )}
                      </div>
                    </div>

                    <p className="text-xs font-medium text-slate-600 leading-relaxed">
                      {snapshot.passChance.sublineDe}
                    </p>
                  </div>

                  {/* 4-FERTIGKEITEN-CHECKLISTE */}
                  <div className="pt-4 border-t border-slate-100 space-y-2.5">
                    <p className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
                      Prüfungsteile Deutsch {activeLevel}
                    </p>

                    <ul className="space-y-2">
                      {snapshot.skillsChecklist.map((skill) => (
                        <li
                          key={skill.id}
                          className="flex items-center justify-between gap-2 rounded-xl border border-slate-100 bg-[#F8FAFC] px-3 py-2.5"
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            {skill.completed ? (
                              <CheckCircle2
                                className="h-4 w-4 text-emerald-600 shrink-0"
                                aria-hidden="true"
                              />
                            ) : (
                              <span
                                aria-hidden="true"
                                className="h-4 w-4 rounded-full border-2 border-slate-300 bg-white shrink-0"
                              />
                            )}
                            <span className="text-sm font-bold text-[#162647] truncate">
                              {skill.labelDe}
                            </span>
                          </div>

                          <button
                            type="button"
                            data-testid={`skill-check-${skill.id}`}
                            onClick={() => openSkillSubpage(skill.id)}
                            className="inline-flex items-center gap-0.5 text-xs font-extrabold text-[#C81E1E] hover:text-[#991B1B] shrink-0 cursor-pointer"
                          >
                            <span>{skill.actionLabelDe}</span>
                            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* MAIN CTA */}
                  <div className="pt-2 space-y-2">
                    <button
                      type="button"
                      data-testid="dashboard-next-station-btn"
                      onClick={() => handleStationClick(snapshot.nextStation.id)}
                      className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 rounded-xl bg-[#C81E1E] hover:bg-[#AE1919] px-4 py-3 text-sm font-extrabold text-white shadow-md shadow-[#C81E1E]/20 transition-all active:scale-[0.99] cursor-pointer"
                    >
                      <span>Zur nächsten Station</span>
                      <ChevronRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <p className="text-center text-[11px] font-medium text-slate-500">
                      Nächster Schritt ({activeLevel}):{' '}
                      <strong className="text-[#162647]">
                        {snapshot.nextStation.titleDe}
                      </strong>
                    </p>
                  </div>
                </aside>
              </div>
            </>
          )}
        </main>

        {/* COMPACT LIGHT FOOTER */}
        <FooterVisitorBar
          variant="light"
          visitorSummary={visitorSummary}
          isAdmin={isAdmin}
          onOpenVisitorDetails={onOpenVisitorDetails}
        />
      </div>

      {/* MOBILE BOTTOM NAVIGATION BAR */}
      <nav
        aria-label="Mobile Navigation"
        data-testid="mobile-bottom-nav"
        className="lg:hidden fixed bottom-0 inset-x-0 z-30 border-t border-slate-200 bg-white/95 backdrop-blur-md px-2 py-1.5 grid grid-cols-5 gap-1"
      >
        <button
          type="button"
          onClick={openDashboardHome}
          className={`flex flex-col items-center justify-center gap-0.5 rounded-xl py-1 text-[10px] font-extrabold cursor-pointer ${
            activeView === 'dashboard' ? 'text-[#C81E1E]' : 'text-slate-600'
          }`}
        >
          <LayoutGrid className="h-4 w-4" aria-hidden="true" />
          <span>Dashboard</span>
        </button>
        <button
          type="button"
          onClick={() => openSkillSubpage('lesen')}
          className={`flex flex-col items-center justify-center gap-0.5 rounded-xl py-1 text-[10px] font-bold cursor-pointer ${
            activeView === 'lesen' ? 'text-[#C81E1E]' : 'text-slate-600'
          }`}
        >
          <BookOpen className="h-4 w-4" aria-hidden="true" />
          <span>Lesen</span>
        </button>
        <button
          type="button"
          onClick={() => openSkillSubpage('hoeren')}
          className={`flex flex-col items-center justify-center gap-0.5 rounded-xl py-1 text-[10px] font-bold cursor-pointer ${
            activeView === 'hoeren' ? 'text-[#C81E1E]' : 'text-slate-600'
          }`}
        >
          <Headphones className="h-4 w-4" aria-hidden="true" />
          <span>Hören</span>
        </button>
        <button
          type="button"
          onClick={launchHangman}
          className="flex flex-col items-center justify-center gap-0.5 rounded-xl py-1 text-[10px] font-bold text-slate-600 hover:text-[#162647] cursor-pointer"
        >
          <Gamepad2 className="h-4 w-4" aria-hidden="true" />
          <span>Hangman</span>
        </button>
        <button
          type="button"
          onClick={() => (currentUser ? onOpenProfile() : onOpenLogin())}
          className="flex flex-col items-center justify-center gap-0.5 rounded-xl py-1 text-[10px] font-bold text-slate-600 hover:text-[#162647] cursor-pointer"
        >
          <User className="h-4 w-4" aria-hidden="true" />
          <span>{currentUser ? 'Konto' : 'Login'}</span>
        </button>
      </nav>

      {/* INLINE MODAL: HANGMAN VOCAB TRAINER (140+ WÖRTER A1–B2, FREE FOR GUESTS) */}
      {hangmanOpen && (
        <StudyPlanHangmanModal
          level={activeLevel}
          planLang={lang === 'ar' ? 'ar-darija' : 'de'}
          dayNumber={1}
          onClose={() => setHangmanOpen(false)}
          onCompleteDay={() => markActivity('words')}
          onOpenFullVocabHub={
            grammarVocabLocked ? undefined : () => onOpenGrammarVocab('vocab')
          }
        />
      )}

      {/* INLINE MODAL: TAGESFRAGE / GUIDED QUICK TEST */}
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
              level={activeLevel}
              lang={lang}
              onBack={() => setQuickTestModal({ open: false, titleDe: 'Tagesfrage' })}
              onFinished={() => {
                markActivity(quickTestModal.stationToComplete ?? 'reading');
              }}
              onContinueToTelc={() => {
                markActivity(quickTestModal.stationToComplete ?? 'reading');
                setQuickTestModal({ open: false, titleDe: 'Tagesfrage' });
                launchCompleteExams('telc');
              }}
            />
          </div>
        </div>
      )}

      {/* INLINE MODAL: AUSBILDUNG, BEWERBUNG & WEITERE PRÜFUNGEN (GOETHE / ÖSD / C1 / C2) */}
      {careerModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Ausbildung, Bewerbung und weitere Angebote"
          data-testid="dashboard-career-modal"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/55 p-4 backdrop-blur-xs"
        >
          <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 text-[#162647] shadow-2xl space-y-4 max-h-[88vh] overflow-y-auto">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-lg font-extrabold text-[#162647]">
                  Ausbildung, Bewerbung &amp; mehr
                </h2>
                <p dir="rtl" className="text-xs font-semibold text-slate-500">
                  التكوين المهني، التقديم، Goethe و ÖSD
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
                  launchCompleteExams('goethe');
                }}
                className="w-full min-h-[48px] flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-[#F8FAFC] hover:border-[#162647]/40 px-4 py-3 text-left text-sm font-bold text-[#162647] transition-colors cursor-pointer"
              >
                <span className="flex items-center gap-2.5">
                  <Award className="h-4 w-4 text-[#D97706]" aria-hidden="true" />
                  <span>Goethe-Zertifikat ({activeLevel})</span>
                </span>
                <ArrowRight className="h-4 w-4 text-slate-400" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => {
                  setCareerModalOpen(false);
                  launchCompleteExams('oesd');
                }}
                className="w-full min-h-[48px] flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-[#F8FAFC] hover:border-[#162647]/40 px-4 py-3 text-left text-sm font-bold text-[#162647] transition-colors cursor-pointer"
              >
                <span className="flex items-center gap-2.5">
                  <Landmark className="h-4 w-4 text-[#162647]" aria-hidden="true" />
                  <span>ÖSD Prüfungen ({activeLevel})</span>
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
    </div>
  );
}
