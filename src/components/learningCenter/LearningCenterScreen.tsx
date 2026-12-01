import { useEffect, useMemo, useState } from 'react';
import { SelectionTranslateToggle } from '../translate/SelectionTranslateToggle';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BarChart3,
  BookA,
  BookMarked,
  BookOpen,
  Briefcase,
  CheckCheck,
  ClipboardCheck,
  Compass,
  FileCheck2,
  FileText,
  Film,
  Globe2,
  GraduationCap,
  Headphones,
  Home,
  Layers,
  Lightbulb,
  ListTree,
  Lock,
  Mail,
  Menu,
  MessageCircle,
  MessageSquare,
  MessageSquareQuote,
  MessagesSquare,
  Mic,
  PenTool,
  Repeat,
  Scale,
  Search,
  UserCheck,
  Volume2,
  X,
} from 'lucide-react';
import type { PublicVisitorSummary, UserProfile } from '../../types/account';
import type {
  BilingualDisplayMode,
  CustomVocabList,
  GlobalSearchResult,
  LearningCenterCategory,
  LearningCenterCmsTopic,
  LearningCenterLevel,
  LearningCenterProgress,
  LearningFontScale,
  PersonalLearningGoal,
  QuizDifficulty,
  QuizModeFilter,
  QuizQuestion,
} from '../../types/learningCenter';
import {
  LEARNING_CENTER_CATEGORIES,
  LEARNING_CENTER_LEVELS,
  LEARNING_CENTER_NAV_GROUPS,
  computeLearningCenterAnalytics,
} from '../../utils/learningCenterQuiz';
import { listPublishedLearningCenterCmsTopics } from '../../utils/learningCenterFirestore';
import { searchLearningCenterGlobally } from '../../utils/learningCenterSearch';
import { emitLiveActivity } from '../../utils/liveMonitoringClient';
import { FREE_PREVIEW_BADGE } from '../../utils/quickNameAuthLogic';
import { FooterVisitorBar } from '../FooterVisitorBar';
import { UserProfileBar } from '../UserProfileBar';
import { ExamProvidersHubView } from './ExamProvidersHubView';
import { ExpressionsAndReferenceView } from './ExpressionsAndReferenceView';
import { GrammarLibraryView } from './GrammarLibraryView';
import { ProgressAndAiTutorView } from './ProgressAndAiTutorView';
import { QuizCenterView } from './QuizCenterView';
import { SkillLessonsView } from './SkillLessonsView';
import {
  SpecializedHubView,
  type SpecializedHubCategory,
} from './SpecializedHubView';
import { ThematicLibraryView } from './ThematicLibraryView';
import { VocabLibraryView } from './VocabLibraryView';
import { InteractiveAcademyToolsView } from './InteractiveAcademyToolsView';
import {
  LEARNING_PATH_STEPS,
  resolveActiveLearningStep,
  type GuidedPathPanelId,
} from '../../utils/learningPathLogic';
import { BidiArabicText } from './BidiArabicText';
import { VideoStudioPlayerView } from './VideoStudioPlayerView';
import { DictationTrainerView } from './DictationTrainerView';

interface LearningCenterScreenProps {
  initialLevel?: LearningCenterLevel;
  initialCategory?: LearningCenterCategory;
  progress: LearningCenterProgress;
  visitorSummary: PublicVisitorSummary;
  currentUser?: UserProfile | null;
  isGuestPreview?: boolean;
  onToggleCompletedTopic: (topicId: string) => void;
  onToggleLearnedWord: (wordId: string) => void;
  onToggleReviewWord: (wordId: string) => void;
  onToggleFavorite: (itemId: string) => void;
  onSaveNote: (itemId: string, note: string) => void;
  onUpdateLearningGoals: (goals: Partial<PersonalLearningGoal>) => void;
  onUpdateCustomVocabLists?: (lists: CustomVocabList[]) => void;
  onChangeFontScale?: (scale: LearningFontScale) => void;
  onCompleteQuiz: (payload: {
    level: LearningCenterLevel;
    mode: QuizModeFilter;
    difficulty: QuizDifficulty;
    questions: QuizQuestion[];
    wrongQuestions: QuizQuestion[];
  }) => void;
  onUpdatePreferences: (
    level: LearningCenterLevel,
    category: LearningCenterCategory
  ) => void;
  onOpenExamCenter?: (level: LearningCenterLevel) => void;
  onOpenRegister?: () => void;
  onOpenLogin?: () => void;
  onRequireAuth?: (prompt?: string) => void;
  onOpenProfile?: () => void;
  onOpenAdminFolder?: () => void;
  onLogout?: () => void;
  onBackToGoGermany: () => void;
}

type ActivePanel =
  | LearningCenterCategory
  | 'progress'
  | 'academy-tools'
  | 'video-studio'
  | 'dictation';

const LEVEL_DESCRIPTIONS: Record<LearningCenterLevel, { de: string; ar: string }> = {
  A1: { de: 'Anfänger', ar: 'مبتدئ' },
  A2: { de: 'Grundlagen', ar: 'أساسيات' },
  B1: { de: 'Mittelstufe', ar: 'متوسط' },
  B2: { de: 'Fortgeschr. Mittelstufe', ar: 'فوق المتوسط' },
  C1: { de: 'Fortgeschritten', ar: 'متقدم' },
  C2: { de: 'Nahezu muttersprachlich', ar: 'إتقان متقدم' },
};

const SPECIALIZED_SET = new Set<SpecializedHubCategory>([
  'alltag-deutschland',
  'ausbildung-beruf',
  'studium-uni',
  'bewerbung-gespraech',
  'emails-briefe',
  'dialoge-rollenspiele',
  'diskussionen-debatten',
  'lernstrategien',
  'fehlerkorrektur',
  'umgangssprache',
  'landeskunde',
  'aussprachetraining',
]);

function getCategoryIcon(id: LearningCenterCategory) {
  switch (id) {
    case 'themenbibliothek':
      return Layers;
    case 'grammatik':
      return BookOpen;
    case 'wortschatz':
      return BookMarked;
    case 'verben':
      return Repeat;
    case 'redemittel':
      return MessageCircle;
    case 'sprechen':
      return Mic;
    case 'schreiben':
      return PenTool;
    case 'lesen':
      return FileText;
    case 'hoeren':
      return Headphones;
    case 'aussprache':
    case 'aussprachetraining':
      return Volume2;
    case 'alltag-deutschland':
      return Home;
    case 'pruefungsvorbereitung':
    case 'pruefungstipps':
      return GraduationCap;
    case 'telc':
    case 'goethe':
    case 'oesd':
      return Award;
    case 'ausbildung-beruf':
      return Briefcase;
    case 'studium-uni':
      return GraduationCap;
    case 'bewerbung-gespraech':
      return UserCheck;
    case 'emails-briefe':
      return Mail;
    case 'dialoge-rollenspiele':
      return MessagesSquare;
    case 'diskussionen-debatten':
      return Scale;
    case 'quiz':
      return ClipboardCheck;
    case 'modellpruefungen':
      return FileCheck2;
    case 'lernstrategien':
      return Lightbulb;
    case 'fehlerkorrektur':
      return CheckCheck;
    case 'woerterbuch':
      return BookA;
    case 'redewendungen':
      return MessageSquareQuote;
    case 'umgangssprache':
      return MessageSquare;
    case 'landeskunde':
      return Globe2;
    case 'praepositionen':
      return Compass;
    case 'satzbau':
      return ListTree;
    default:
      return Layers;
  }
}

export function LearningCenterScreen({
  initialLevel,
  initialCategory,
  progress,
  visitorSummary,
  currentUser = null,
  isGuestPreview = false,
  onToggleCompletedTopic,
  onToggleLearnedWord,
  onToggleReviewWord,
  onToggleFavorite,
  onSaveNote,
  onUpdateLearningGoals,
  onUpdateCustomVocabLists,
  onChangeFontScale,
  onCompleteQuiz,
  onUpdatePreferences,
  onOpenExamCenter,
  onOpenRegister,
  onOpenLogin,
  onRequireAuth,
  onOpenProfile,
  onOpenAdminFolder,
  onLogout,
  onBackToGoGermany,
}: LearningCenterScreenProps) {
  const [level, setLevel] = useState<LearningCenterLevel>(
    isGuestPreview ? 'A1' : initialLevel ?? progress.lastLevel ?? 'A1'
  );
  const resolvedInitialCategory =
    initialCategory ?? progress.lastCategory ?? 'themenbibliothek';
  const [activePanel, setActivePanel] = useState<ActivePanel>(
    isGuestPreview
      ? 'themenbibliothek'
      : resolvedInitialCategory === 'ai-tutor'
        ? 'themenbibliothek'
        : resolvedInitialCategory
  );
  const [highlightedItemId, setHighlightedItemId] = useState<string | null>(null);
  const [quizPresetMode, setQuizPresetMode] = useState<QuizModeFilter>('mixed');
  const [displayMode, setDisplayMode] = useState<BilingualDisplayMode>('both');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [cmsTopics, setCmsTopics] = useState<LearningCenterCmsTopic[]>([]);

  // Global search + Sidebar quick filter
  const [globalQuery, setGlobalQuery] = useState('');
  const [globalFocused, setGlobalFocused] = useState(false);
  const [sidebarFilter, setSidebarFilter] = useState('');

  useEffect(() => {
    let active = true;
    void listPublishedLearningCenterCmsTopics()
      .then((list) => {
        if (active) setCmsTopics(list);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const catMeta = LEARNING_CENTER_CATEGORIES.find((c) => c.id === activePanel);
    const topicLabel =
      activePanel === 'progress'
        ? 'Lernfortschritt'
        : activePanel === 'academy-tools'
          ? 'Akademie-Werkzeuge'
          : activePanel === 'video-studio'
            ? 'Interaktive Video-Lektionen'
            : activePanel === 'dictation'
              ? 'Interaktives Diktat-Training'
              : catMeta?.labelDe ?? String(activePanel);
    emitLiveActivity({
      kind: 'activity',
      page: `Deutsch-Lernzentrum · ${level} · ${topicLabel}`,
      area: 'Deutsch-Lernzentrum',
      activity: `Lernt gerade Deutsch ${level} (${topicLabel})`,
      level,
      courseTopic: `${topicLabel} (${level})`,
    });
  }, [level, activePanel]);

  const analytics = computeLearningCenterAnalytics(progress);
  const activeLevelSummary =
    analytics.levelSummaries.find((s) => s.level === level) ?? analytics.levelSummaries[0];

  const globalResults = useMemo(
    () => searchLearningCenterGlobally(globalQuery, 14, cmsTopics),
    [globalQuery, cmsTopics]
  );

  const fontScale: LearningFontScale = progress.fontScale ?? 'normal';
  const fontScaleClass =
    fontScale === 'xlarge'
      ? 'text-[17px] [&_p]:text-[16px] [&_p]:leading-relaxed [&_li]:text-[16px]'
      : fontScale === 'large'
        ? 'text-[15.5px] [&_p]:text-[15px] [&_li]:text-[15px]'
        : '';

  const filteredCategories = useMemo(() => {
    const q = sidebarFilter.trim().toLowerCase();
    if (!q) return LEARNING_CENTER_CATEGORIES;
    return LEARNING_CENTER_CATEGORIES.filter(
      (c) =>
        c.labelDe.toLowerCase().includes(q) ||
        c.labelAr.toLowerCase().includes(q) ||
        String(c.number) === q
    );
  }, [sidebarFilter]);

  const triggerGuestAuth = (prompt?: string) => {
    (onRequireAuth ?? onOpenLogin ?? onOpenRegister)?.(prompt);
  };

  const isPreviewAllowedPanel = (panel: ActivePanel): boolean =>
    panel === 'themenbibliothek' || panel === 'video-studio' || panel === 'dictation';

  const handleSelectLevel = (nextLevel: LearningCenterLevel) => {
    if (isGuestPreview && nextLevel !== 'A1') {
      triggerGuestAuth(
        `المستوى ${nextLevel} متاح بعد الدخول بالاسم فقط / Niveau ${nextLevel}: Gib einfach deinen Namen ein.`
      );
      return;
    }
    setLevel(nextLevel);
    setHighlightedItemId(null);
    if (
      activePanel !== 'progress' &&
      activePanel !== 'academy-tools' &&
      activePanel !== 'video-studio' &&
      activePanel !== 'dictation'
    ) {
      onUpdatePreferences(nextLevel, activePanel);
    }
  };

  const handleSelectCategory = (cat: ActivePanel, itemId?: string) => {
    if (isGuestPreview && !isPreviewAllowedPanel(cat)) {
      triggerGuestAuth(
        'هذا القسم متاح بعد الدخول بالاسم فقط / Dieser Bereich ist nach dem Schnell-Zugang (nur Name) freigeschaltet.'
      );
      return;
    }
    setActivePanel(cat);
    setHighlightedItemId(itemId ?? null);
    setMobileMenuOpen(false);
    if (
      cat !== 'progress' &&
      cat !== 'academy-tools' &&
      cat !== 'video-studio' &&
      cat !== 'dictation'
    ) {
      onUpdatePreferences(level, cat);
    }
  };

  const handleJumpFromSearch = (res: GlobalSearchResult) => {
    if (isGuestPreview) {
      setGlobalQuery('');
      setGlobalFocused(false);
      triggerGuestAuth(
        'للوصول إلى جميع نتائج البحث والمستويات (A1–C2)، أدخل اسمك فقط / Gib einfach deinen Namen ein, um alle Lektionen zu öffnen.'
      );
      return;
    }
    setLevel(res.level);
    setActivePanel(res.category);
    setHighlightedItemId(res.itemId);
    setGlobalQuery('');
    setGlobalFocused(false);
    onUpdatePreferences(res.level, res.category);
  };

  const openQuizWithMode = (mode: QuizModeFilter) => {
    setQuizPresetMode(mode);
    handleSelectCategory('quiz');
  };

  const isExamHub =
    activePanel === 'pruefungsvorbereitung' ||
    activePanel === 'telc' ||
    activePanel === 'goethe' ||
    activePanel === 'oesd' ||
    activePanel === 'modellpruefungen';

  const isSpecializedHub =
    activePanel !== 'progress' &&
    activePanel !== 'academy-tools' &&
    SPECIALIZED_SET.has(activePanel as SpecializedHubCategory);

  return (
    <div
      dir="ltr"
      className="min-h-screen flex flex-col justify-between bg-[#F8FAFC] text-slate-900"
      data-testid="learning-center-screen"
    >
      <div>
        {/* Unified Midnight Navy Top Header matching GoGermany */}
        <header className="sticky top-0 z-30 border-b border-white/10 bg-[#0B1426] text-white">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-3 py-3 sm:px-6 lg:px-8">
            <div className="flex items-center gap-2.5 min-w-0">
              <button
                type="button"
                onClick={onBackToGoGermany}
                data-testid="learning-center-back-btn"
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.06] px-2.5 py-1.5 text-xs font-semibold text-slate-100 hover:border-[#FBBF24]/60 hover:text-[#FBBF24] transition whitespace-nowrap shrink-0"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">GoGermany</span>
              </button>

              <div className="min-w-0">
                <h1 className="text-sm sm:text-base font-bold text-white truncate">
                  <span className="sm:hidden">Lernzentrum A1–C2</span>
                  <span className="hidden sm:inline">Deutsch-Lernzentrum A1–C2</span>{' '}
                  <span className="text-[#FBBF24] font-semibold hidden 2xl:inline">
                    | مركز تعلم اللغة الألمانية
                  </span>
                </h1>
              </div>
            </div>

            {/* Right Controls: Display Mode + Sofort-Übersetzen + Lernbibliothek + Mobile Menu */}
            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              <SelectionTranslateToggle
                variant="dark"
                compact
                testId="learning-center-translate-toggle-btn"
              />
              <div
                role="group"
                aria-label="Sprachdarstellung"
                className="hidden sm:flex items-center rounded-lg border border-white/15 bg-white/[0.06] p-0.5 text-xs"
              >
                {(
                  [
                    { id: 'both', label: 'DE + AR' },
                    { id: 'de', label: 'DE' },
                    { id: 'ar', label: 'العربية' },
                  ] as const
                ).map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    data-testid={`display-mode-${m.id}`}
                    onClick={() => setDisplayMode(m.id)}
                    className={`rounded-md px-2 py-1 font-semibold transition whitespace-nowrap ${
                      displayMode === m.id
                        ? 'bg-[#C81E1E] text-white'
                        : 'text-slate-200 hover:text-white'
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>

              {onChangeFontScale && (
                <div
                  role="group"
                  aria-label="Schriftgröße anpassen"
                  className="hidden xl:flex items-center rounded-lg border border-white/15 bg-white/[0.06] p-0.5 text-[11px]"
                >
                  {(
                    [
                      { id: 'normal', label: 'A' },
                      { id: 'large', label: 'A+' },
                      { id: 'xlarge', label: 'A++' },
                    ] as const
                  ).map((sz) => (
                    <button
                      key={sz.id}
                      type="button"
                      data-testid={`font-scale-${sz.id}`}
                      onClick={() => onChangeFontScale(sz.id)}
                      className={`rounded-md px-2 py-1 font-bold transition ${
                        fontScale === sz.id
                          ? 'bg-[#FBBF24] text-[#0B1426]'
                          : 'text-slate-200 hover:text-white'
                      }`}
                    >
                      {sz.label}
                    </button>
                  ))}
                </div>
              )}

              <button
                type="button"
                data-testid="lc-open-video-studio-btn"
                onClick={() => handleSelectCategory('video-studio')}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-bold transition whitespace-nowrap shrink-0 cursor-pointer ${
                  activePanel === 'video-studio'
                    ? 'border-[#FBBF24] bg-[#FBBF24] text-[#0B1426]'
                    : 'border-emerald-400/50 bg-emerald-500/15 text-emerald-100 hover:border-[#FBBF24] hover:bg-emerald-500/25'
                }`}
              >
                <Film className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="hidden md:inline">Video-Lektionen</span>
              </button>

              <button
                type="button"
                data-testid="lc-open-dictation-btn"
                onClick={() => handleSelectCategory('dictation')}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-bold transition whitespace-nowrap shrink-0 cursor-pointer ${
                  activePanel === 'dictation'
                    ? 'border-[#FBBF24] bg-[#FBBF24] text-[#0B1426]'
                    : 'border-teal-400/50 bg-teal-500/15 text-teal-100 hover:border-[#FBBF24] hover:bg-teal-500/25'
                }`}
              >
                <PenTool className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="hidden md:inline">Diktat-Training</span>
              </button>

              <button
                type="button"
                data-testid="lc-open-academy-tools-btn"
                onClick={() => handleSelectCategory('academy-tools')}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition whitespace-nowrap shrink-0 cursor-pointer ${
                  activePanel === 'academy-tools'
                    ? 'border-[#C81E1E] bg-[#C81E1E] text-white'
                    : 'border-white/15 bg-white/[0.06] text-slate-100 hover:border-[#FBBF24]/60'
                }`}
              >
                <Compass className="h-3.5 w-3.5 text-[#FBBF24]" />
                <span className="hidden md:inline">Einstufung &amp; Trainer</span>
              </button>

              {onOpenExamCenter && (
                <button
                  type="button"
                  data-testid="lc-open-exam-center-btn"
                  onClick={() => onOpenExamCenter(level)}
                  className="hidden sm:inline-flex items-center gap-1.5 rounded-lg border border-[#FBBF24]/50 bg-[#FBBF24]/15 px-2.5 py-1.5 text-xs font-bold text-[#FBBF24] hover:bg-[#FBBF24] hover:text-[#0B1426] transition whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <GraduationCap className="h-3.5 w-3.5" />
                  <span className="hidden xl:inline">Prüfungszentrum</span>
                </button>
              )}

              <button
                type="button"
                data-testid="open-progress-tab-btn"
                onClick={() => handleSelectCategory('progress')}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition whitespace-nowrap shrink-0 cursor-pointer ${
                  activePanel === 'progress'
                    ? 'border-[#FBBF24] bg-[#FBBF24] text-[#0B1426]'
                    : 'border-white/15 bg-white/[0.06] text-slate-100 hover:border-[#FBBF24]/60'
                }`}
              >
                <BarChart3 className="h-3.5 w-3.5" />
                <span className="hidden md:inline">Lernbibliothek</span>
              </button>

              {onOpenRegister && (
                <UserProfileBar
                  currentUser={currentUser}
                  compact
                  onOpenRegister={onOpenRegister}
                  onOpenProfile={onOpenProfile}
                  onOpenAdminFolder={onOpenAdminFolder ?? (() => {})}
                  onLogout={onLogout ?? (() => {})}
                />
              )}

              <button
                type="button"
                onClick={() => setMobileMenuOpen((o) => !o)}
                aria-label="Alle 30 Bereiche öffnen"
                data-testid="mobile-categories-toggle"
                className="inline-flex lg:hidden items-center justify-center rounded-lg border border-white/15 bg-white/[0.06] p-1.5 text-white"
              >
                {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
              </button>
            </div>
          </div>

          {/* Level Selector Subbar (A1–C2 — ALLE FREI ZUGÄNGLICH) + Globale Suche */}
          <div className="border-t border-white/10 bg-[#132240]">
            <div className="mx-auto flex max-w-7xl flex-col gap-2 px-3 py-2 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
              <div
                role="tablist"
                aria-label="Sprachniveaus A1 bis C2"
                className="flex items-center gap-1.5 overflow-x-auto pb-0.5 lg:pb-0 shrink-0"
              >
                {LEARNING_CENTER_LEVELS.map((lvl) => {
                  const active = lvl === level;
                  const lockedPreviewLevel = isGuestPreview && lvl !== 'A1';
                  return (
                    <button
                      key={lvl}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      data-testid={`lc-level-${lvl}`}
                      data-locked={lockedPreviewLevel ? 'true' : 'false'}
                      onClick={() => handleSelectLevel(lvl)}
                      className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition whitespace-nowrap shrink-0 cursor-pointer ${
                        active
                          ? 'bg-[#C81E1E] text-white'
                          : lockedPreviewLevel
                            ? 'bg-white/[0.04] text-slate-300 hover:bg-white/15 hover:text-[#FBBF24]'
                            : 'bg-white/[0.06] text-slate-200 hover:bg-white/15 hover:text-[#FBBF24]'
                      }`}
                    >
                      {lockedPreviewLevel && (
                        <Lock className="h-3 w-3 text-[#FBBF24]" aria-hidden="true" />
                      )}
                      <span>{lvl}</span>
                      <span className="hidden xl:inline font-normal opacity-90">
                        · {LEVEL_DESCRIPTIONS[lvl].de}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Global Search across all 30 areas (DE / AR / Darija) */}
              <div className="relative flex-1 lg:max-w-sm">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                <input
                  type="search"
                  data-testid="lc-global-search-input"
                  value={globalQuery}
                  onFocus={() => setGlobalFocused(true)}
                  onBlur={() => window.setTimeout(() => setGlobalFocused(false), 180)}
                  onChange={(e) => setGlobalQuery(e.target.value)}
                  placeholder="Alle 30 Bereiche durchsuchen (DE / العربية / Darija)..."
                  aria-label="Alle 30 Bereiche des Deutsch-Lernzentrums durchsuchen"
                  className="w-full rounded-lg border border-white/15 bg-white/10 py-1.5 pl-8 pr-3 text-xs text-white placeholder:text-slate-300 focus:border-[#FBBF24] focus:bg-[#0B1426] focus:outline-none"
                />

                {globalFocused && globalQuery.trim().length >= 2 && (
                  <div
                    data-testid="lc-global-search-results"
                    className="absolute right-0 left-0 top-full mt-1.5 z-50 max-h-80 overflow-y-auto rounded-xl border border-slate-200 bg-white text-slate-900 shadow-xl divide-y divide-slate-100"
                  >
                    {globalResults.length === 0 ? (
                      <div className="p-3 text-xs text-slate-600">
                        Keine Treffer für „{globalQuery}“. Bitte versuche einen anderen Suchbegriff oder ein anderes Niveau (A1–C2).
                      </div>
                    ) : (
                      globalResults.map((res) => (
                        <button
                          key={res.id}
                          type="button"
                          data-testid={`lc-search-result-${res.id}`}
                          onMouseDown={(e) => e.preventDefault()}
                          onClick={() => handleJumpFromSearch(res)}
                          className="w-full px-3.5 py-2.5 text-left hover:bg-slate-50 transition flex items-start justify-between gap-2"
                        >
                          <div className="min-w-0 space-y-0.5">
                            <p className="text-[11px] font-bold text-[#C81E1E]">
                              {res.level} · {res.categoryLabelDe}
                            </p>
                            <p dir="ltr" className="text-xs font-bold text-slate-950 truncate">
                              {res.titleDe}
                            </p>
                            <p dir="rtl" lang="ar" className="text-[11px] text-slate-600 truncate">
                              <BidiArabicText text={res.titleAr} />
                            </p>
                          </div>
                        </button>
                      ))
                    )}
                  </div>
                )}
              </div>

              <div className="hidden xl:flex items-center gap-2 text-xs text-slate-300 whitespace-nowrap shrink-0">
                <span>
                  {level}: <strong className="text-[#FBBF24]">{activeLevelSummary.overallPercent}%</strong>
                </span>
              </div>
            </div>
          </div>
        </header>

        {/* Mobile Category Drawer — All 30 Areas */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-b border-slate-200 bg-white px-4 py-4 space-y-3 max-h-[75vh] overflow-y-auto">
            <div className="flex items-center justify-between gap-2 pb-2 border-b border-slate-100">
              <span className="text-xs font-bold text-slate-700">Sprachanzeige</span>
              <div className="flex items-center gap-1">
                {(
                  [
                    { id: 'both', label: 'DE + AR' },
                    { id: 'de', label: 'DE' },
                    { id: 'ar', label: 'العربية' },
                  ] as const
                ).map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setDisplayMode(m.id)}
                    className={`rounded-md border px-2 py-1 text-xs font-semibold ${
                      displayMode === m.id
                        ? 'border-[#0B1426] bg-[#0B1426] text-white'
                        : 'border-slate-200 text-slate-700'
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => handleSelectCategory('video-studio')}
                className={`col-span-2 inline-flex items-center justify-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-extrabold transition ${
                  activePanel === 'video-studio'
                    ? 'border-[#FBBF24] bg-[#0B1426] text-[#FBBF24]'
                    : 'border-emerald-300 bg-emerald-50 text-[#0B1426]'
                }`}
              >
                <Film className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
                <span>Interaktive Video-Lektionen (A1–B2)</span>
              </button>
              <button
                type="button"
                onClick={() => handleSelectCategory('dictation')}
                className={`col-span-2 inline-flex items-center justify-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-extrabold transition ${
                  activePanel === 'dictation'
                    ? 'border-[#FBBF24] bg-[#0B1426] text-[#FBBF24]'
                    : 'border-teal-300 bg-teal-50 text-[#0B1426]'
                }`}
              >
                <PenTool className="h-3.5 w-3.5 text-teal-700" aria-hidden="true" />
                <span>✍️ Interaktives Diktat-Training (A1–B2)</span>
              </button>
              <button
                type="button"
                onClick={() => handleSelectCategory('academy-tools')}
                className={`inline-flex items-center justify-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-bold transition ${
                  activePanel === 'academy-tools'
                    ? 'border-[#C81E1E] bg-[#C81E1E] text-white'
                    : 'border-slate-200 bg-slate-50 text-[#0B1426]'
                }`}
              >
                <Compass className="h-3.5 w-3.5" />
                <span>Einstufung &amp; Trainer</span>
              </button>
              {onOpenExamCenter && (
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenExamCenter(level);
                  }}
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-amber-300 bg-amber-50 px-3 py-2 text-xs font-bold text-[#0B1426]"
                >
                  <GraduationCap className="h-3.5 w-3.5 text-[#C81E1E]" />
                  <span>Prüfungszentrum</span>
                </button>
              )}
            </div>

            {onChangeFontScale && (
              <div className="flex items-center justify-between gap-2 pb-2 border-b border-slate-100">
                <span className="text-xs font-bold text-slate-700">Schriftgröße</span>
                <div className="flex items-center gap-1">
                  {(
                    [
                      { id: 'normal', label: 'Normal' },
                      { id: 'large', label: 'Groß' },
                      { id: 'xlarge', label: 'Sehr groß' },
                    ] as const
                  ).map((sz) => (
                    <button
                      key={sz.id}
                      type="button"
                      onClick={() => onChangeFontScale(sz.id)}
                      className={`rounded-md border px-2 py-1 text-xs font-semibold ${
                        fontScale === sz.id
                          ? 'border-[#0B1426] bg-[#0B1426] text-white'
                          : 'border-slate-200 text-slate-700'
                      }`}
                    >
                      {sz.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <input
              type="search"
              value={sidebarFilter}
              onChange={(e) => setSidebarFilter(e.target.value)}
              placeholder="Bereich 1–30 filtern..."
              className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-1.5 text-xs text-slate-900"
            />

            <nav aria-label="30 Lernbereiche mobil" className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
              {filteredCategories.map((cat) => {
                const Icon = getCategoryIcon(cat.id);
                const active = activePanel === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => handleSelectCategory(cat.id)}
                    className={`flex items-center justify-between gap-2 rounded-lg px-3 py-2 text-left text-xs font-semibold transition ${
                      active
                        ? 'bg-[#0B1426] text-white'
                        : 'bg-slate-50 text-slate-800 hover:bg-slate-100'
                    }`}
                  >
                    <span className="flex items-center gap-2 min-w-0">
                      <Icon className="h-3.5 w-3.5 shrink-0" />
                      <span className="truncate">
                        {cat.number}. {cat.labelDe}
                      </span>
                    </span>
                    <span
                      dir="rtl"
                      lang="ar"
                      className={`text-[11px] shrink-0 ${
                        active ? 'text-[#FBBF24]' : 'text-slate-500'
                      }`}
                    >
                      {cat.labelAr}
                    </span>
                  </button>
                );
              })}
            </nav>
          </div>
        )}

        {/* Main Container: Guided 4-Step Learning Path + 2-Column Workspace */}
        <div className="mx-auto max-w-7xl px-3 py-5 sm:px-6 lg:px-8">
          {/* Guided 4-Step Learning Path Bar directly under the A1–C2 Level Bar */}
          {(() => {
            const activeStepNumber = resolveActiveLearningStep(activePanel);
            const activeStepDef = LEARNING_PATH_STEPS.find(
              (s) => s.step === activeStepNumber
            );

            const handleStepClick = (panelId: GuidedPathPanelId) => {
              if (panelId === 'quiz') {
                openQuizWithMode('mixed');
                return;
              }
              handleSelectCategory(panelId);
            };

            return (
              <section
                aria-label="Lernpfad Schritt für Schritt"
                data-testid="lc-guided-path"
                className="mb-5 rounded-2xl border border-slate-200 bg-white p-3.5 sm:p-4 shadow-sm"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-slate-100">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="inline-flex h-6 w-6 items-center justify-center rounded-lg bg-[#0B1426] text-[11px] font-extrabold text-[#FBBF24] shrink-0">
                      {level}
                    </span>
                    <h2 className="text-xs sm:text-sm font-extrabold text-[#0B1426] tracking-tight">
                      So lernst du hier Schritt für Schritt
                    </h2>
                  </div>
                  <p
                    dir="rtl"
                    lang="ar"
                    className="text-xs sm:text-sm font-bold text-[#C81E1E]"
                  >
                    كيف تتعلم هنا خطوة بخطوة
                  </p>
                </div>

                <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
                  {LEARNING_PATH_STEPS.map((step) => {
                    const isActive = activeStepNumber === step.step;
                    const isLockedForGuest =
                      isGuestPreview && !isPreviewAllowedPanel(step.defaultPanel);
                    return (
                      <button
                        key={step.step}
                        type="button"
                        data-testid={`lc-step-${step.step}`}
                        aria-current={isActive ? 'step' : undefined}
                        onClick={() => handleStepClick(step.defaultPanel)}
                        className={`group flex items-start justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-left transition cursor-pointer ${
                          isActive
                            ? 'border-[#0B1426] bg-[#0B1426] text-white shadow-sm ring-2 ring-[#FBBF24]/70'
                            : isLockedForGuest
                              ? 'border-slate-200 bg-slate-50/80 text-slate-700 hover:border-amber-400 hover:bg-amber-50/40'
                              : 'border-slate-200 bg-slate-50/70 text-slate-900 hover:border-[#0B1426]/40 hover:bg-white'
                        }`}
                      >
                        <div className="min-w-0 flex-1 space-y-0.5">
                          <div className="flex items-center gap-1.5">
                            <span aria-hidden="true" className="text-sm leading-none shrink-0">
                              {step.emoji}
                            </span>
                            <span
                              dir="rtl"
                              lang="ar"
                              className={`text-xs font-extrabold leading-snug ${
                                isActive ? 'text-[#FBBF24]' : 'text-[#C81E1E]'
                              }`}
                            >
                              {step.labelAr}
                            </span>
                          </div>
                          <p
                            dir="ltr"
                            lang="de"
                            className={`text-xs sm:text-[13px] font-bold leading-snug ${
                              isActive ? 'text-white' : 'text-slate-900'
                            }`}
                          >
                            {step.labelDe}
                          </p>
                        </div>
                        <span className="mt-0.5 shrink-0">
                          {isLockedForGuest ? (
                            <Lock
                              className="h-3.5 w-3.5 text-amber-600"
                              aria-hidden="true"
                            />
                          ) : (
                            <ArrowRight
                              className={`h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 ${
                                isActive ? 'text-[#FBBF24]' : 'text-slate-400'
                              }`}
                              aria-hidden="true"
                            />
                          )}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Contextual Quick Sub-Switch for Steps 1, 2 & 3 */}
                {activeStepDef && activeStepDef.subPanels.length > 0 && (
                  <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 pt-2.5 border-t border-slate-100">
                    <span className="text-[11px] font-semibold text-slate-500">
                      Schritt {activeStepDef.step} · Schnellwechsel:
                    </span>
                    <div className="flex flex-wrap items-center gap-1.5">
                      {activeStepDef.subPanels.map((sub) => {
                        const subActive = activePanel === sub.id;
                        const subLocked =
                          isGuestPreview && !isPreviewAllowedPanel(sub.id);
                        return (
                          <button
                            key={sub.id}
                            type="button"
                            data-testid={`lc-substep-${sub.id}`}
                            onClick={() => handleStepClick(sub.id)}
                            className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-bold transition cursor-pointer ${
                              subActive
                                ? 'border-[#C81E1E] bg-[#C81E1E] text-white'
                                : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-400 hover:bg-white'
                            }`}
                          >
                            {subLocked && (
                              <Lock className="h-3 w-3 text-amber-600" aria-hidden="true" />
                            )}
                            <span>{sub.labelDe}</span>
                            <span
                              aria-hidden="true"
                              className={subActive ? 'text-white/70' : 'text-slate-400'}
                            >
                              ·
                            </span>
                            <span
                              dir="rtl"
                              lang="ar"
                              className={`text-[11px] ${
                                subActive ? 'text-white/95' : 'text-slate-600'
                              }`}
                            >
                              {sub.labelAr}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </section>
            );
          })()}

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
            {/* Desktop Left Sidebar — All 30 Areas Grouped */}
            <aside className="hidden lg:block lg:col-span-3 sticky top-32">
              <nav
                aria-label="30 Lernbereiche des Deutsch-Lernzentrums"
                className="rounded-2xl border border-slate-200 bg-white p-2.5 space-y-2 max-h-[calc(100vh-9rem)] overflow-y-auto"
              >
                <div className="px-2 py-1.5 border-b border-slate-100 space-y-2">
                  <div>
                    <p className="text-xs font-bold text-slate-900">
                      {isGuestPreview
                        ? 'Schnupper-Modus · 1. Lektion frei'
                        : '30 Lernbereiche · A1–C2 offen'}
                    </p>
                    <p dir="rtl" lang="ar" className="text-[11px] text-slate-500">
                      {isGuestPreview
                        ? 'معاينة مجانية · الدرس الأول مفتوح بدون تسجيل'
                        : 'جميع الأقسام مفتوحة بالكامل لكل الطلاب'}
                    </p>
                  </div>
                  <input
                    type="search"
                    value={sidebarFilter}
                    onChange={(e) => setSidebarFilter(e.target.value)}
                    placeholder="Bereich filtern..."
                    aria-label="Lernbereiche filtern"
                    className="w-full rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs text-slate-900 placeholder:text-slate-400 focus:border-[#0B1426] focus:bg-white focus:outline-none"
                  />
                  <button
                    type="button"
                    data-testid="lc-sidebar-video-studio-btn"
                    onClick={() => handleSelectCategory('video-studio')}
                    className={`w-full rounded-xl px-2.5 py-2 text-left text-xs font-extrabold transition flex items-center justify-between gap-2 cursor-pointer ${
                      activePanel === 'video-studio'
                        ? 'bg-[#C81E1E] text-white shadow-sm'
                        : 'bg-gradient-to-r from-[#0B1426] to-[#163059] text-white hover:from-[#132240] hover:to-[#1E3A6D] ring-1 ring-[#FBBF24]/50'
                    }`}
                  >
                    <span className="inline-flex items-center gap-2 min-w-0">
                      <Film className="h-3.5 w-3.5 text-[#FBBF24] shrink-0" aria-hidden="true" />
                      <span className="truncate">Interaktive Video-Lektionen</span>
                    </span>
                    <span className="rounded bg-[#FBBF24] px-1.5 py-0.5 text-[9px] font-extrabold text-[#0B1426] shrink-0">
                      A1–B2
                    </span>
                  </button>
                  <button
                    type="button"
                    data-testid="lc-sidebar-dictation-btn"
                    onClick={() => handleSelectCategory('dictation')}
                    className={`w-full rounded-xl px-2.5 py-2 text-left text-xs font-extrabold transition space-y-0.5 cursor-pointer ${
                      activePanel === 'dictation'
                        ? 'bg-[#C81E1E] text-white shadow-sm'
                        : 'bg-teal-700 text-white hover:bg-teal-600'
                    }`}
                  >
                    <span className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-2 min-w-0">
                        <PenTool className="h-3.5 w-3.5 text-[#FBBF24] shrink-0" aria-hidden="true" />
                        <span className="truncate">Interaktives Diktat-Training</span>
                      </span>
                      <span className="rounded bg-[#FBBF24] px-1.5 py-0.5 text-[9px] font-extrabold text-[#0B1426] shrink-0">
                        A1–B2
                      </span>
                    </span>
                    <span
                      dir="rtl"
                      lang="ar"
                      className="block text-[10px] font-medium text-teal-100 text-right"
                    >
                      تدريب الإملاء التفاعلي مع التصحيح الفوري
                    </span>
                  </button>
                  <button
                    type="button"
                    data-testid="lc-sidebar-academy-tools-btn"
                    onClick={() => handleSelectCategory('academy-tools')}
                    className={`w-full rounded-xl px-2.5 py-2 text-left text-xs font-bold transition flex items-center justify-between gap-2 cursor-pointer ${
                      activePanel === 'academy-tools'
                        ? 'bg-[#C81E1E] text-white'
                        : 'bg-[#0B1426] text-white hover:bg-slate-800'
                    }`}
                  >
                    <span className="inline-flex items-center gap-2 min-w-0">
                      <Compass className="h-3.5 w-3.5 text-[#FBBF24] shrink-0" />
                      <span className="truncate">Einstufungstest &amp; Trainer</span>
                    </span>
                    <span className="text-[10px] font-extrabold text-[#FBBF24] shrink-0">PRO</span>
                  </button>
                </div>

                {LEARNING_CENTER_NAV_GROUPS.map((group) => {
                  const groupItems = filteredCategories.filter((c) => c.group === group.id);
                  if (groupItems.length === 0) return null;
                  return (
                    <div key={group.id} className="space-y-0.5 pt-1">
                      <p className="px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                        {group.titleDe}
                      </p>
                      {groupItems.map((cat) => {
                        const Icon = getCategoryIcon(cat.id);
                        const active = activePanel === cat.id;
                        return (
                          <button
                            key={cat.id}
                            type="button"
                            data-testid={`lc-cat-${cat.id}`}
                            onClick={() => handleSelectCategory(cat.id)}
                            className={`w-full rounded-xl px-2.5 py-2 text-left transition space-y-0.5 ${
                              active
                                ? 'bg-[#0B1426] text-white'
                                : 'text-slate-800 hover:bg-slate-100'
                            }`}
                          >
                            <span className="flex items-start gap-2 min-w-0">
                              <Icon
                                className={`h-3.5 w-3.5 mt-0.5 shrink-0 ${
                                  active ? 'text-[#FBBF24]' : 'text-slate-500'
                                }`}
                              />
                              <span className="text-xs font-semibold leading-snug">
                                {cat.number}. {cat.labelDe}
                              </span>
                            </span>
                            <span
                              dir="rtl"
                              lang="ar"
                              className={`block pl-5 text-[11px] leading-tight text-right ${
                                active ? 'text-[#FBBF24]/90' : 'text-slate-500'
                              }`}
                            >
                              {cat.labelAr}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  );
                })}
              </nav>
            </aside>

            {/* Right Main Learning Workspace */}
            <main className={`lg:col-span-9 min-w-0 pb-20 ${fontScaleClass}`}>
              {isGuestPreview && activePanel === 'themenbibliothek' && (
                <div
                  data-testid="lc-guest-preview-banner"
                  className="mb-5 flex flex-col gap-3 rounded-2xl border border-emerald-300 bg-emerald-50 p-4 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="space-y-1">
                    <p className="text-xs font-extrabold text-emerald-800">
                      {FREE_PREVIEW_BADGE.combined}
                    </p>
                    <p dir="rtl" lang="ar" className="text-right text-sm font-bold text-slate-900 sm:text-left">
                      أنت في وضع المعاينة المجانية: يمكنك فتح وتجربة الدرس الأول (A1) مجاناً. لفتح باقي الدروس والمستويات أدخل اسمك فقط.
                    </p>
                    <p className="text-xs text-slate-600">
                      Du testest die 1. Lektion (A1) kostenlos. Für alle weiteren Lektionen &amp; Niveaus (A1–C2) gib einfach deinen Namen ein.
                    </p>
                  </div>
                  <button
                    type="button"
                    data-testid="lc-preview-login-btn"
                    onClick={() => triggerGuestAuth()}
                    className="shrink-0 rounded-xl bg-[#0B1426] px-4 py-2.5 text-xs font-extrabold text-[#FBBF24] hover:bg-[#162647] transition whitespace-nowrap cursor-pointer"
                  >
                    دخول بالاسم / Mit Namen anmelden
                  </button>
                </div>
              )}

              {activePanel === 'themenbibliothek' && (
                <ThematicLibraryView
                  level={level}
                  displayMode={displayMode}
                  completedTopicIds={progress.completedTopicIds}
                  favoriteIds={progress.favoriteIds}
                  notesByTopicId={progress.notesByTopicId}
                  customVocabLists={progress.customVocabLists ?? []}
                  cmsTopics={cmsTopics}
                  isSignedIn={Boolean(currentUser)}
                  isGuestPreview={isGuestPreview}
                  initialTopicId={highlightedItemId}
                  onSelectLevel={handleSelectLevel}
                  onToggleCompleted={onToggleCompletedTopic}
                  onToggleFavorite={onToggleFavorite}
                  onSaveNote={onSaveNote}
                  onUpdateCustomVocabLists={onUpdateCustomVocabLists ?? (() => {})}
                  onOpenLogin={onOpenLogin}
                  onRequireAuth={triggerGuestAuth}
                  onAdvanceToStep2={() => handleSelectCategory('wortschatz')}
                />
              )}

              {activePanel === 'grammatik' && (
                <GrammarLibraryView
                  level={level}
                  displayMode={displayMode}
                  completedTopicIds={progress.completedTopicIds}
                  favoriteIds={progress.favoriteIds}
                  notesByTopicId={progress.notesByTopicId}
                  highlightedItemId={highlightedItemId}
                  onToggleComplete={onToggleCompletedTopic}
                  onToggleFavorite={onToggleFavorite}
                  onSaveNote={onSaveNote}
                  onStartGrammarQuiz={() => openQuizWithMode('grammar')}
                  onOpenSubReference={(cat) => handleSelectCategory(cat)}
                />
              )}

              {(activePanel === 'wortschatz' || activePanel === 'woerterbuch') && (
                <VocabLibraryView
                  mode={activePanel}
                  level={level}
                  displayMode={displayMode}
                  learnedWordIds={progress.learnedWordIds}
                  reviewWordIds={progress.reviewWordIds}
                  favoriteIds={progress.favoriteIds}
                  customVocabLists={progress.customVocabLists ?? []}
                  onToggleLearned={onToggleLearnedWord}
                  onToggleReview={onToggleReviewWord}
                  onToggleFavorite={onToggleFavorite}
                  onUpdateCustomVocabLists={onUpdateCustomVocabLists}
                  onStartVocabQuiz={() => openQuizWithMode('vocabulary')}
                />
              )}

              {(activePanel === 'redewendungen' ||
                activePanel === 'redemittel' ||
                activePanel === 'verben' ||
                activePanel === 'praepositionen') && (
                <ExpressionsAndReferenceView
                  section={activePanel}
                  level={level}
                  displayMode={displayMode}
                  onStartRelatedQuiz={(m) => openQuizWithMode(m)}
                />
              )}

              {(activePanel === 'satzbau' ||
                activePanel === 'aussprache' ||
                activePanel === 'schreiben' ||
                activePanel === 'sprechen' ||
                activePanel === 'hoeren' ||
                activePanel === 'lesen' ||
                activePanel === 'pruefungstipps') && (
                <SkillLessonsView
                  category={activePanel}
                  level={level}
                  displayMode={displayMode}
                  completedTopicIds={progress.completedTopicIds}
                  favoriteIds={progress.favoriteIds}
                  notesByTopicId={progress.notesByTopicId}
                  onToggleComplete={onToggleCompletedTopic}
                  onToggleFavorite={onToggleFavorite}
                  onSaveNote={onSaveNote}
                />
              )}

              {isExamHub && (
                <ExamProvidersHubView
                  mode={activePanel}
                  level={level}
                  displayMode={displayMode}
                  completedTopicIds={progress.completedTopicIds}
                  favoriteIds={progress.favoriteIds}
                  notesByTopicId={progress.notesByTopicId}
                  onToggleComplete={onToggleCompletedTopic}
                  onToggleFavorite={onToggleFavorite}
                  onSaveNote={onSaveNote}
                  onSelectCategory={(cat) => handleSelectCategory(cat)}
                  onStartQuiz={(m) => openQuizWithMode(m)}
                />
              )}

              {isSpecializedHub && (
                <SpecializedHubView
                  category={activePanel as SpecializedHubCategory}
                  level={level}
                  displayMode={displayMode}
                  userId={currentUser?.id ?? null}
                  completedTopicIds={progress.completedTopicIds}
                  favoriteIds={progress.favoriteIds}
                  notesByTopicId={progress.notesByTopicId}
                  onToggleComplete={onToggleCompletedTopic}
                  onToggleFavorite={onToggleFavorite}
                  onSaveNote={onSaveNote}
                />
              )}

              {activePanel === 'quiz' && (
                <QuizCenterView
                  level={level}
                  initialMode={quizPresetMode}
                  displayMode={displayMode}
                  seenQuestionIds={progress.seenQuestionIds}
                  onCompleteQuiz={onCompleteQuiz}
                  onOpenPronunciationTrainer={() => handleSelectCategory('aussprachetraining')}
                />
              )}

              {activePanel === 'video-studio' && (
                <VideoStudioPlayerView
                  initialLevel={level}
                  hasFullAccess={!isGuestPreview}
                  onRequireAuth={triggerGuestAuth}
                />
              )}

              {activePanel === 'dictation' && (
                <DictationTrainerView
                  initialLevel={level}
                  hasFullAccess={!isGuestPreview}
                  onRequireAuth={triggerGuestAuth}
                />
              )}

              {activePanel === 'academy-tools' && (
                <InteractiveAcademyToolsView
                  level={level}
                  displayMode={displayMode}
                  userId={currentUser?.id ?? null}
                  onApplyLevel={(recommended) => {
                    setLevel(recommended);
                    handleSelectCategory('grammatik');
                  }}
                  onOpenExamCenter={onOpenExamCenter}
                />
              )}

              {activePanel === 'progress' && (
                <ProgressAndAiTutorView
                  mode="progress"
                  level={level}
                  displayMode={displayMode}
                  progress={progress}
                  currentUser={currentUser}
                  onOpenLogin={onOpenLogin}
                  onOpenRegister={onOpenRegister}
                  onJumpTo={(targetLevel, targetCategory, itemId) => {
                    setLevel(targetLevel);
                    handleSelectCategory(targetCategory, itemId);
                  }}
                  onToggleFavorite={onToggleFavorite}
                  onSaveNote={onSaveNote}
                  onUpdateLearningGoals={onUpdateLearningGoals}
                />
              )}
            </main>
          </div>
        </div>
      </div>

      <FooterVisitorBar
        variant="light"
        visitorSummary={visitorSummary}
        isAdmin={false}
        onOpenVisitorDetails={() => {}}
      />
    </div>
  );
}
