import { useState } from 'react';
import {
  ArrowLeft,
  BarChart3,
  BookMarked,
  BookOpen,
  ClipboardCheck,
  Compass,
  FileText,
  GraduationCap,
  Headphones,
  Layers,
  ListTree,
  Menu,
  MessageCircle,
  MessageSquareQuote,
  Mic,
  PenTool,
  Repeat,
  Sparkles,
  Volume2,
  X,
} from 'lucide-react';
import type { PublicVisitorSummary } from '../../types/account';
import type { ExamLevel } from '../../types/exam';
import type {
  BilingualDisplayMode,
  LearningCenterCategory,
  LearningCenterProgress,
  QuizDifficulty,
  QuizModeFilter,
  QuizQuestion,
} from '../../types/learningCenter';
import {
  LEARNING_CENTER_CATEGORIES,
  LEARNING_CENTER_LEVELS,
  computeLearningCenterAnalytics,
} from '../../utils/learningCenterQuiz';
import { FooterVisitorBar } from '../FooterVisitorBar';
import { ExpressionsAndReferenceView } from './ExpressionsAndReferenceView';
import { GrammarLibraryView } from './GrammarLibraryView';
import { ProgressAndAiTutorView } from './ProgressAndAiTutorView';
import { QuizCenterView } from './QuizCenterView';
import { SkillLessonsView } from './SkillLessonsView';
import { VocabLibraryView } from './VocabLibraryView';

interface LearningCenterScreenProps {
  initialLevel?: ExamLevel;
  initialCategory?: LearningCenterCategory;
  progress: LearningCenterProgress;
  visitorSummary: PublicVisitorSummary;
  onToggleCompletedTopic: (topicId: string) => void;
  onToggleLearnedWord: (wordId: string) => void;
  onToggleReviewWord: (wordId: string) => void;
  onCompleteQuiz: (payload: {
    level: ExamLevel;
    mode: QuizModeFilter;
    difficulty: QuizDifficulty;
    questions: QuizQuestion[];
    wrongQuestions: QuizQuestion[];
  }) => void;
  onUpdatePreferences: (level: ExamLevel, category: LearningCenterCategory) => void;
  onBackToGoGermany: () => void;
}

type ActivePanel = LearningCenterCategory | 'progress' | 'ai-tutor';

const LEVEL_DESCRIPTIONS: Record<ExamLevel, { de: string; ar: string }> = {
  A1: { de: 'Anfänger', ar: 'مبتدئ' },
  A2: { de: 'Grundlagen', ar: 'أساسيات' },
  B1: { de: 'Mittelstufe', ar: 'متوسط' },
  B2: { de: 'Fortgeschr. Mittelstufe', ar: 'فوق المتوسط' },
  C1: { de: 'Fortgeschritten', ar: 'متقدم' },
};

function getCategoryIcon(id: LearningCenterCategory) {
  switch (id) {
    case 'grammatik':
      return BookOpen;
    case 'wortschatz':
      return BookMarked;
    case 'redewendungen':
      return MessageSquareQuote;
    case 'redemittel':
      return MessageCircle;
    case 'verben':
      return Repeat;
    case 'praepositionen':
      return Compass;
    case 'satzbau':
      return ListTree;
    case 'aussprache':
      return Volume2;
    case 'schreiben':
      return PenTool;
    case 'sprechen':
      return Mic;
    case 'hoeren':
      return Headphones;
    case 'lesen':
      return FileText;
    case 'quiz':
      return ClipboardCheck;
    case 'pruefungstipps':
      return GraduationCap;
    default:
      return Layers;
  }
}

export function LearningCenterScreen({
  initialLevel,
  initialCategory,
  progress,
  visitorSummary,
  onToggleCompletedTopic,
  onToggleLearnedWord,
  onToggleReviewWord,
  onCompleteQuiz,
  onUpdatePreferences,
  onBackToGoGermany,
}: LearningCenterScreenProps) {
  const [level, setLevel] = useState<ExamLevel>(initialLevel ?? progress.lastLevel ?? 'A1');
  const [activePanel, setActivePanel] = useState<ActivePanel>(
    initialCategory ?? progress.lastCategory ?? 'grammatik'
  );
  const [quizPresetMode, setQuizPresetMode] = useState<QuizModeFilter>('mixed');
  const [displayMode, setDisplayMode] = useState<BilingualDisplayMode>('both');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const analytics = computeLearningCenterAnalytics(progress);
  const activeLevelSummary =
    analytics.levelSummaries.find((s) => s.level === level) ?? analytics.levelSummaries[0];

  const handleSelectLevel = (nextLevel: ExamLevel) => {
    setLevel(nextLevel);
    if (activePanel !== 'progress' && activePanel !== 'ai-tutor') {
      onUpdatePreferences(nextLevel, activePanel);
    }
  };

  const handleSelectCategory = (cat: ActivePanel) => {
    setActivePanel(cat);
    setMobileMenuOpen(false);
    if (cat !== 'progress' && cat !== 'ai-tutor') {
      onUpdatePreferences(level, cat);
    }
  };

  const openQuizWithMode = (mode: QuizModeFilter) => {
    setQuizPresetMode(mode);
    handleSelectCategory('quiz');
  };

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
                  Deutsch-Lernzentrum{' '}
                  <span className="text-[#FBBF24] font-semibold hidden md:inline">
                    | مركز تعلم اللغة الألمانية
                  </span>
                </h1>
              </div>
            </div>

            {/* Right Controls: Display Mode + Progress + AI Tutor + Mobile Menu */}
            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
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

              <button
                type="button"
                data-testid="open-progress-tab-btn"
                onClick={() => handleSelectCategory('progress')}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition whitespace-nowrap shrink-0 ${
                  activePanel === 'progress'
                    ? 'border-[#FBBF24] bg-[#FBBF24] text-[#0B1426]'
                    : 'border-white/15 bg-white/[0.06] text-slate-100 hover:border-[#FBBF24]/60'
                }`}
              >
                <BarChart3 className="h-3.5 w-3.5" />
                <span className="hidden md:inline">Fortschritt</span>
              </button>

              <button
                type="button"
                data-testid="open-ai-tutor-tab-btn"
                onClick={() => handleSelectCategory('ai-tutor')}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition whitespace-nowrap shrink-0 ${
                  activePanel === 'ai-tutor'
                    ? 'border-[#FBBF24] bg-[#FBBF24] text-[#0B1426]'
                    : 'border-white/15 bg-white/[0.06] text-slate-100 hover:border-[#FBBF24]/60'
                }`}
              >
                <Sparkles className="h-3.5 w-3.5" />
                <span className="hidden md:inline">KI-Trainer</span>
              </button>

              <button
                type="button"
                onClick={() => setMobileMenuOpen((o) => !o)}
                aria-label="Bereiche öffnen"
                data-testid="mobile-categories-toggle"
                className="inline-flex lg:hidden items-center justify-center rounded-lg border border-white/15 bg-white/[0.06] p-1.5 text-white"
              >
                {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
              </button>
            </div>
          </div>

          {/* Level Selector Subbar (A1–C1) */}
          <div className="border-t border-white/10 bg-[#132240]">
            <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-3 py-2 sm:px-6 lg:px-8 overflow-x-auto">
              <div
                role="tablist"
                aria-label="Sprachniveaus A1 bis C1"
                className="flex items-center gap-1.5 shrink-0"
              >
                {LEARNING_CENTER_LEVELS.map((lvl) => {
                  const active = lvl === level;
                  return (
                    <button
                      key={lvl}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      data-testid={`lc-level-${lvl}`}
                      onClick={() => handleSelectLevel(lvl)}
                      className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition whitespace-nowrap shrink-0 ${
                        active
                          ? 'bg-[#C81E1E] text-white'
                          : 'bg-white/[0.06] text-slate-200 hover:bg-white/15 hover:text-[#FBBF24]'
                      }`}
                    >
                      <span>{lvl}</span>
                      <span className="hidden md:inline font-normal opacity-90">
                        · {LEVEL_DESCRIPTIONS[lvl].de}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="hidden md:flex items-center gap-3 text-xs text-slate-300 whitespace-nowrap shrink-0">
                <span>
                  Niveau {level}: <strong className="text-[#FBBF24]">{activeLevelSummary.overallPercent}%</strong>
                </span>
                <span>·</span>
                <span>
                  {analytics.learnedWordsCount}{' '}
                  {analytics.learnedWordsCount === 1 ? 'Wort' : 'Wörter'} gelernt
                </span>
              </div>
            </div>
          </div>
        </header>

        {/* Mobile Category Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-b border-slate-200 bg-white px-4 py-4 space-y-3">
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

            <nav aria-label="14 Lernbereiche mobil" className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
              {LEARNING_CENTER_CATEGORIES.map((cat) => {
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

        {/* Main 2-Column Workspace: Left 14-Category Navigation + Right Content Canvas */}
        <div className="mx-auto max-w-7xl px-3 py-6 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
            {/* Desktop Left Sidebar — All 14 Categories */}
            <aside className="hidden lg:block lg:col-span-3 sticky top-32">
              <nav
                aria-label="14 Lernbereiche des Deutsch-Lernzentrums"
                className="rounded-2xl border border-slate-200 bg-white p-2.5 space-y-1"
              >
                <div className="px-2.5 py-2 border-b border-slate-100 mb-1">
                  <p className="text-xs font-bold text-slate-900">14 Lernbereiche</p>
                  <p dir="rtl" lang="ar" className="text-[11px] text-slate-500">
                    أقسام مركز تعلم اللغة الألمانية
                  </p>
                </div>

                {LEARNING_CENTER_CATEGORIES.map((cat) => {
                  const Icon = getCategoryIcon(cat.id);
                  const active = activePanel === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      data-testid={`lc-cat-${cat.id}`}
                      onClick={() => handleSelectCategory(cat.id)}
                      className={`w-full flex items-center justify-between gap-2 rounded-xl px-2.5 py-2 text-left transition ${
                        active
                          ? 'bg-[#0B1426] text-white'
                          : 'text-slate-800 hover:bg-slate-100'
                      }`}
                    >
                      <span className="flex items-center gap-2 min-w-0">
                        <Icon
                          className={`h-4 w-4 shrink-0 ${
                            active ? 'text-[#FBBF24]' : 'text-slate-500'
                          }`}
                        />
                        <span className="text-xs font-semibold truncate">
                          {cat.number}. {cat.labelDe}
                        </span>
                      </span>
                      <span
                        dir="rtl"
                        lang="ar"
                        className={`text-[11px] shrink-0 ${
                          active ? 'text-slate-200' : 'text-slate-500'
                        }`}
                      >
                        {cat.labelAr}
                      </span>
                    </button>
                  );
                })}
              </nav>
            </aside>

            {/* Right Main Learning Workspace */}
            <main className="lg:col-span-9 min-w-0">
              {activePanel === 'grammatik' && (
                <GrammarLibraryView
                  level={level}
                  displayMode={displayMode}
                  completedTopicIds={progress.completedTopicIds}
                  onToggleComplete={onToggleCompletedTopic}
                  onStartGrammarQuiz={() => openQuizWithMode('grammar')}
                />
              )}

              {activePanel === 'wortschatz' && (
                <VocabLibraryView
                  level={level}
                  displayMode={displayMode}
                  learnedWordIds={progress.learnedWordIds}
                  reviewWordIds={progress.reviewWordIds}
                  onToggleLearned={onToggleLearnedWord}
                  onToggleReview={onToggleReviewWord}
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
                  onToggleComplete={onToggleCompletedTopic}
                />
              )}

              {activePanel === 'quiz' && (
                <QuizCenterView
                  level={level}
                  initialMode={quizPresetMode}
                  displayMode={displayMode}
                  seenQuestionIds={progress.seenQuestionIds}
                  onCompleteQuiz={onCompleteQuiz}
                />
              )}

              {(activePanel === 'progress' || activePanel === 'ai-tutor') && (
                <ProgressAndAiTutorView
                  mode={activePanel}
                  level={level}
                  displayMode={displayMode}
                  progress={progress}
                  onJumpTo={(targetLevel, targetCategory) => {
                    setLevel(targetLevel);
                    handleSelectCategory(targetCategory);
                  }}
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
