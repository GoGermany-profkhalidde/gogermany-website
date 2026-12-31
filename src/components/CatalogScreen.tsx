import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  ClipboardCheck,
  FileText,
  Headphones,
  Layers,
  Lightbulb,
  ListChecks,
  Lock,
  MessageSquare,
  Search,
  Shuffle,
} from 'lucide-react';
import { useMemo } from 'react';
import { CATEGORY_META } from '../data/categories';
import type { PublicVisitorSummary, UserProfile } from '../types/account';
import type {
  ExamLevel,
  Exercise,
  ExerciseProgress,
} from '../types/exam';
import {
  canAccessLevel,
  computeLevelStats,
  filterExercises,
  type CategoryFilter,
} from '../utils/examLogic';
import { assignUniqueExerciseImages } from '../utils/exerciseImageLogic';
import {
  isDynamicTextCategory,
  type DynamicTextCategory,
} from '../utils/exerciseVariants';
import { BrandLogo } from './BrandLogo';
import { FooterVisitorBar } from './FooterVisitorBar';
import { ExercisePreviewImage } from './shared/ExercisePreviewImage';

interface CatalogScreenProps {
  level: ExamLevel;
  exercises: Exercise[];
  progressMap: Record<string, ExerciseProgress>;
  selectedCategory: CategoryFilter;
  searchQuery: string;
  onlyExtra: boolean;
  visitorSummary: PublicVisitorSummary;
  currentUser?: UserProfile | null;
  onChangeLevel: (level: ExamLevel) => void;
  onChangeCategory: (category: CategoryFilter) => void;
  onChangeSearch: (query: string) => void;
  onToggleOnlyExtra: (next: boolean) => void;
  onSelectExercise: (exercise: Exercise) => void;
  onStartRandomCategory: (level: ExamLevel, category: DynamicTextCategory) => void;
  onOpenVisitorDetails: () => void;
  onBackToProviders?: () => void;
  onGoHome: () => void;
  onOpenLearningCenter: () => void;
  lockedLevelNotice?: string | null;
  onDismissLockedNotice?: () => void;
}

const LEVELS: ExamLevel[] = ['A1', 'A2', 'B1', 'B2', 'C1'];

export function CatalogScreen({
  level,
  exercises,
  progressMap,
  selectedCategory,
  searchQuery,
  onlyExtra,
  visitorSummary,
  currentUser = null,
  onChangeLevel,
  onChangeCategory,
  onChangeSearch,
  onToggleOnlyExtra,
  onSelectExercise,
  onStartRandomCategory,
  onOpenVisitorDetails,
  onBackToProviders,
  onGoHome,
  onOpenLearningCenter,
  lockedLevelNotice,
  onDismissLockedNotice,
}: CatalogScreenProps) {
  const stats = computeLevelStats(exercises, progressMap, level);
  const filtered = filterExercises(exercises, {
    level,
    category: selectedCategory,
    query: searchQuery,
    onlyExtra,
  });

  const groupedSections = CATEGORY_META.map((meta) => ({
    meta,
    items: filtered.filter((ex) => ex.category === meta.id),
  })).filter((group) => group.items.length > 0);

  const uniqueImageMap = useMemo(
    () =>
      assignUniqueExerciseImages(
        filtered.map((exercise) => ({
          id: exercise.id,
          title: exercise.title,
          topic:
            'subtitle' in exercise
              ? exercise.subtitle
              : 'summary' in exercise
                ? exercise.summary
                : exercise.category,
          skill: exercise.category,
          explicitImage: exercise.image,
        }))
      ),
    [filtered]
  );

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900">
      {/* Strict 3-zone Top Bar */}
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#111E36] text-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3.5 sm:gap-8 sm:px-6">
          <button
            type="button"
            onClick={onGoHome}
            className="rounded-lg focus-visible:outline-2 focus-visible:outline-[#FBBF24] shrink-0"
          >
            <BrandLogo variant="dark" showSubtitle size="sm" />
          </button>

          <nav
            aria-label="Prüfungsbereiche"
            className="hidden items-center gap-4 text-xs font-medium text-slate-300 md:flex lg:gap-5 lg:text-sm"
          >
            <button
              type="button"
              onClick={() => onChangeCategory('alle')}
              className={`transition-colors hover:text-white whitespace-nowrap shrink-0 ${
                selectedCategory === 'alle' ? 'font-bold text-[#FBBF24]' : ''
              }`}
            >
              Alle Module
            </button>
            <button
              type="button"
              onClick={() => onChangeCategory('modelltest')}
              className={`transition-colors hover:text-white whitespace-nowrap shrink-0 ${
                selectedCategory === 'modelltest' ? 'font-bold text-[#FBBF24]' : ''
              }`}
            >
              Modelltests
            </button>
            <button
              type="button"
              onClick={() => onChangeCategory('lesen-alle')}
              className={`transition-colors hover:text-white whitespace-nowrap shrink-0 ${
                selectedCategory === 'lesen-alle' || selectedCategory.startsWith('lesen-')
                  ? 'font-bold text-[#FBBF24]'
                  : ''
              }`}
            >
              Lesen
            </button>
            <button
              type="button"
              onClick={() => onChangeCategory('sprachbausteine-alle')}
              className={`transition-colors hover:text-white whitespace-nowrap shrink-0 ${
                selectedCategory === 'sprachbausteine-alle' ||
                selectedCategory.startsWith('sprachbausteine-')
                  ? 'font-bold text-[#FBBF24]'
                  : ''
              }`}
            >
              Sprachbausteine
            </button>
            <button
              type="button"
              onClick={() => onChangeCategory('hoeren')}
              className={`transition-colors hover:text-white whitespace-nowrap shrink-0 ${
                selectedCategory === 'hoeren' ? 'font-bold text-[#FBBF24]' : ''
              }`}
            >
              Hören
            </button>
            <button
              type="button"
              onClick={() => onChangeCategory('grammatik')}
              className={`transition-colors hover:text-white whitespace-nowrap shrink-0 ${
                selectedCategory === 'grammatik' ? 'font-bold text-[#FBBF24]' : ''
              }`}
            >
              Grammatik
            </button>
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            {onBackToProviders && (
              <button
                type="button"
                data-testid="catalog-back-to-providers"
                onClick={onBackToProviders}
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-white/10 px-3 py-2 text-xs font-semibold text-white transition-colors hover:border-[#FBBF24]/60 hover:text-[#FBBF24] whitespace-nowrap shrink-0"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">Anbieter wechseln</span>
              </button>
            )}
            <button
              type="button"
              onClick={onGoHome}
              className="rounded-lg border border-white/20 bg-white/10 px-3 py-2 text-xs font-semibold text-white transition-colors hover:border-[#FBBF24]/60 hover:text-[#FBBF24] whitespace-nowrap shrink-0"
            >
              Startseite
            </button>
            <button
              type="button"
              onClick={onOpenLearningCenter}
              data-testid="open-learning-center-btn"
              aria-label="Deutsch-Lernzentrum | مركز تعلم اللغة الألمانية"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#FBBF24]/60 bg-[#C81E1E] px-3 py-2 text-xs font-bold text-white transition-colors hover:bg-[#DC2626] whitespace-nowrap shrink-0"
            >
              <BookOpen className="h-3.5 w-3.5 text-[#FBBF24] shrink-0" aria-hidden="true" />
              <span className="sm:hidden">Lernzentrum</span>
              <span className="hidden sm:inline">Deutsch-Lernzentrum</span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        {/* Clean Navy Hero Banner + Filter Control Bar */}
        <section className="overflow-hidden rounded-xl border border-slate-200 bg-white">
          <div className="flex flex-col gap-5 bg-gradient-to-r from-[#111F38] via-[#162647] to-[#1F3560] px-6 py-6 text-white lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#FBBF24]">
                GOGERMANY · Getrennte Prüfungsvorbereitung · telc {level}
              </p>
              <h1 className="mt-1 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                telc Deutsch {level} — Prüfungsvorbereitung
              </h1>
            </div>

            <div className="grid grid-cols-2 gap-x-6 gap-y-3 sm:flex sm:flex-wrap sm:items-center sm:gap-6">
              <div>
                <p className="text-xs text-slate-300">Bearbeitet</p>
                <p className="font-mono text-base font-semibold text-white tabular-nums">
                  {stats.completedCount} / {stats.totalExercises}
                </p>
              </div>
              <div className="hidden h-7 w-px bg-white/15 sm:block" aria-hidden="true" />
              <div>
                <p className="text-xs text-slate-300">Extraübungen</p>
                <p className="font-mono text-base font-semibold text-[#FBBF24] tabular-nums">
                  {stats.extraCount}
                </p>
              </div>
              <div className="hidden h-7 w-px bg-white/15 sm:block" aria-hidden="true" />
              <div>
                <p className="text-xs text-slate-300">Fortschritt</p>
                <p className="font-mono text-base font-semibold text-[#F87171] tabular-nums">
                  {stats.completionRate}%
                </p>
              </div>
              {stats.completedCount > 0 && (
                <>
                  <div className="hidden h-7 w-px bg-white/15 sm:block" aria-hidden="true" />
                  <div>
                    <p className="text-xs text-slate-300">Durchschnitt</p>
                    <p className="font-mono text-base font-semibold text-emerald-300 tabular-nums">
                      {stats.averagePercentage}%
                    </p>
                  </div>
                </>
              )}
            </div>
          </div>

          <div className="p-6 pt-5">
            <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex flex-wrap items-center gap-3">
                <div
                  role="group"
                  aria-label="Sprachniveau wählen"
                  className="inline-flex w-fit items-center gap-1 rounded-lg bg-slate-100 p-1"
                >
                  {LEVELS.map((lvl) => {
                    const locked = !canAccessLevel(lvl, Boolean(currentUser), currentUser?.role, {
                      status: currentUser?.status,
                      allowedLevels: currentUser?.allowedLevels,
                    });
                    return (
                      <button
                        key={lvl}
                        type="button"
                        onClick={() => onChangeLevel(lvl)}
                        title={
                          locked
                            ? `${lvl} — Noch nicht freigeschaltet`
                            : `TELC ${lvl}`
                        }
                        className={`inline-flex items-center gap-1 rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                          level === lvl
                            ? 'bg-[#162647] text-white'
                            : locked
                              ? 'text-slate-400 hover:text-slate-600'
                              : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        {locked && (
                          <Lock className="h-3 w-3 text-[#B45309]" aria-hidden="true" />
                        )}
                        <span>{lvl}</span>
                      </button>
                    );
                  })}
                </div>
                {lockedLevelNotice && (
                  <div
                    role="status"
                    className="flex items-center gap-2 rounded-lg border border-amber-300 bg-amber-50 px-3 py-1.5 text-xs font-medium text-amber-900"
                  >
                    <Lock className="h-3.5 w-3.5 shrink-0 text-amber-700" aria-hidden="true" />
                    <span>{lockedLevelNotice}</span>
                    {onDismissLockedNotice && (
                      <button
                        type="button"
                        onClick={onDismissLockedNotice}
                        className="ml-1 font-bold text-amber-800 hover:underline"
                      >
                        ×
                      </button>
                    )}
                  </div>
                )}

                <button
                  type="button"
                  aria-pressed={onlyExtra}
                  onClick={() => onToggleOnlyExtra(!onlyExtra)}
                  className={`rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 tabular-nums ${
                    onlyExtra
                      ? 'border-[#C81E1E] bg-[#C81E1E] text-white'
                      : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  Nur Extraübungen ({stats.extraCount})
                </button>
              </div>

              <div className="relative w-full lg:max-w-xs">
                <label htmlFor="exercise-search" className="sr-only">
                  Thema suchen
                </label>
                <Search
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                  aria-hidden="true"
                />
                <input
                  id="exercise-search"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => onChangeSearch(e.target.value)}
                  placeholder="Thema suchen (z. B. Alltag, KI, Wohnen)..."
                  className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#162647] focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            {/* Kategorien von Übungen (Quick Icon-Tile Grid inspired by TELC preparation structure) */}
            <div className="mt-5 border-t border-slate-100 pt-5">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Kategorien von Übungen · {level} TELC
                </p>
                {selectedCategory !== 'alle' && (
                  <button
                    type="button"
                    onClick={() => onChangeCategory('alle')}
                    className="text-xs font-semibold text-[#C81E1E] hover:underline"
                  >
                    Alle Kategorien anzeigen
                  </button>
                )}
              </div>

              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {[
                  {
                    id: 'modelltest' as CategoryFilter,
                    label: 'Modelltest',
                    sub: `${exercises.filter((e) => e.level === level && e.category === 'modelltest').length} Prüfungen`,
                    Icon: ClipboardCheck,
                    activeCheck: selectedCategory === 'modelltest',
                  },
                  {
                    id: 'hoeren' as CategoryFilter,
                    label: 'Hören',
                    sub: `${exercises.filter((e) => e.level === level && e.category === 'hoeren').length} Tests`,
                    Icon: Headphones,
                    activeCheck: selectedCategory === 'hoeren',
                  },
                  {
                    id: 'lesen-alle' as CategoryFilter,
                    label: 'Lesen',
                    sub: `${exercises.filter((e) => e.level === level && e.category.startsWith('lesen-')).length} Tests`,
                    Icon: BookOpen,
                    activeCheck:
                      selectedCategory === 'lesen-alle' ||
                      selectedCategory.startsWith('lesen-'),
                  },
                  {
                    id: 'sprachbausteine-alle' as CategoryFilter,
                    label: 'Sprachbausteine',
                    sub: `${exercises.filter((e) => e.level === level && e.category.startsWith('sprachbausteine-')).length} Tests`,
                    Icon: Layers,
                    activeCheck:
                      selectedCategory === 'sprachbausteine-alle' ||
                      selectedCategory.startsWith('sprachbausteine-'),
                  },
                  {
                    id: 'schreiben' as CategoryFilter,
                    label: 'Schreiben',
                    sub: `${exercises.filter((e) => e.level === level && e.category === 'schreiben').length} Themen`,
                    Icon: FileText,
                    activeCheck: selectedCategory === 'schreiben',
                  },
                  {
                    id: 'sprechen' as CategoryFilter,
                    label: 'Sprechen',
                    sub: `${exercises.filter((e) => e.level === level && e.category === 'sprechen').length} Teile`,
                    Icon: MessageSquare,
                    activeCheck: selectedCategory === 'sprechen',
                  },
                  {
                    id: 'grammatik' as CategoryFilter,
                    label: 'Grammatik',
                    sub: `${exercises.filter((e) => e.level === level && e.category === 'grammatik').length} Tests`,
                    Icon: ListChecks,
                    activeCheck: selectedCategory === 'grammatik',
                  },
                  {
                    id: 'tipps' as CategoryFilter,
                    label: 'Unsere Tipps',
                    sub: `${exercises.filter((e) => e.level === level && e.category === 'tipps').length} Guides`,
                    Icon: Lightbulb,
                    activeCheck: selectedCategory === 'tipps',
                  },
                ].map(({ id, label, sub, Icon, activeCheck }) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => onChangeCategory(activeCheck ? 'alle' : id)}
                    aria-pressed={activeCheck}
                    className={`group flex flex-col items-start gap-2.5 overflow-hidden rounded-xl border p-3 text-left transition-all focus-visible:outline-2 focus-visible:outline-[#162647] sm:flex-row sm:items-center sm:gap-3 sm:p-3.5 ${
                      activeCheck
                        ? 'border-[#162647] bg-[#162647] text-white shadow-sm'
                        : 'border-slate-200 bg-slate-50/70 text-slate-900 hover:border-[#C81E1E]/60 hover:bg-white'
                    }`}
                  >
                    <span
                      className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg sm:h-9 sm:w-9 ${
                        activeCheck
                          ? 'bg-white/15 text-[#FBBF24]'
                          : 'border border-slate-200 bg-white text-[#C81E1E]'
                      }`}
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0 w-full">
                      <span className="block break-words text-[12.5px] font-bold leading-snug sm:text-[13px]">{label}</span>
                      <span
                        className={`block text-[11px] tabular-nums ${
                          activeCheck ? 'text-slate-300' : 'text-slate-500'
                        }`}
                      >
                        {sub}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Category Sub-Filter Pills */}
            <div className="mt-3 flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => onChangeCategory('alle')}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  selectedCategory === 'alle'
                    ? 'bg-[#162647] text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                Alle Bereiche
              </button>
              {CATEGORY_META.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => onChangeCategory(cat.id)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    selectedCategory === cat.id
                      ? 'bg-[#162647] text-white'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {cat.title}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Clean Module Sections */}
        {groupedSections.length === 0 ? (
          <div className="mt-6 rounded-xl border border-slate-200 bg-white p-12 text-center">
            <p className="font-display text-lg font-semibold text-slate-900">
              Keine passenden Übungen gefunden
            </p>
            <p className="mt-1 text-sm text-slate-600">
              Passen Sie den Suchbegriff an oder setzen Sie die Filter zurück.
            </p>
            <button
              type="button"
              onClick={() => {
                onChangeCategory('alle');
                onChangeSearch('');
                onToggleOnlyExtra(false);
              }}
              className="mt-4 rounded-lg bg-[#162647] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#1F3560]"
            >
              Filter zurücksetzen
            </button>
          </div>
        ) : (
          <div className="mt-6 space-y-6">
            {groupedSections.map(({ meta, items }) => (
              <section
                key={meta.id}
                aria-labelledby={`section-${meta.id}`}
                className="rounded-xl border border-slate-200 bg-white p-6"
              >
                <div className="flex flex-col gap-2 border-b border-slate-100 pb-4 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h2
                      id={`section-${meta.id}`}
                      className="font-display text-lg font-bold text-[#162647]"
                    >
                      {meta.title}
                    </h2>
                    <p className="text-xs text-slate-500">{meta.subtitle}</p>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    {isDynamicTextCategory(meta.id) && items.length > 1 && (() => {
                      const dynamicCategory = meta.id;
                      return (
                        <button
                          type="button"
                          onClick={() => onStartRandomCategory(level, dynamicCategory)}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-[#C81E1E]/30 bg-red-50/70 px-3 py-1.5 text-xs font-semibold text-[#C81E1E] transition-colors hover:bg-[#C81E1E] hover:text-white whitespace-nowrap shrink-0"
                        >
                          <Shuffle className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>
                            {dynamicCategory.startsWith('lesen-')
                              ? 'Neuer Zufallstext'
                              : 'Neue Zufallsaufgabe'}
                          </span>
                        </button>
                      );
                    })()}
                    <span className="font-mono text-xs text-slate-500 tabular-nums shrink-0">
                      {items.length} {items.length === 1 ? 'Modul' : 'Module'}
                    </span>
                  </div>
                </div>

                <div className="mt-5">
                  {meta.id === 'hoeren' ? (
                    <div className="space-y-6">
                      {[
                        {
                          label: 'Teil 1 · Globalverstehen',
                          filter: (ex: Exercise) =>
                            ex.category === 'hoeren' && !ex.groupLabel && ex.part === 1,
                        },
                        {
                          label: 'Teil 2 · Detailverstehen',
                          filter: (ex: Exercise) =>
                            ex.category === 'hoeren' && !ex.groupLabel && ex.part === 2,
                        },
                        {
                          label: 'Teil 3 · Selektives Verstehen',
                          filter: (ex: Exercise) =>
                            ex.category === 'hoeren' && !ex.groupLabel && ex.part === 3,
                        },
                        {
                          label: 'Türkei Hören (المواضيع الجديدة)',
                          filter: (ex: Exercise) =>
                            ex.category === 'hoeren' && Boolean(ex.groupLabel),
                        },
                      ]
                        .map((sub) => ({
                          label: sub.label,
                          subItems: items.filter(sub.filter),
                        }))
                        .filter((sub) => sub.subItems.length > 0)
                        .map((sub) => (
                          <div key={sub.label}>
                            <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-500">
                              {sub.label}
                            </h3>
                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                              {sub.subItems.map((exercise) => {
                                const prog = progressMap[exercise.id];
                                const pct =
                                  prog && prog.maxScore > 0
                                    ? Math.round((prog.score / prog.maxScore) * 100)
                                    : null;
                                const questionCount =
                                  exercise.category === 'hoeren'
                                    ? exercise.statements.length
                                    : 0;
                                const partTag =
                                  exercise.category === 'hoeren' && exercise.part
                                    ? `Teil ${exercise.part}`
                                    : 'Hören';

                                return (
                                  <article
                                    key={exercise.id}
                                    className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-[0_2px_10px_rgba(15,43,91,0.04)] transition-all hover:-translate-y-0.5 hover:border-[#0F2B5B]/45 hover:shadow-[0_10px_24px_rgba(15,43,91,0.09)]"
                                  >
                                    <ExercisePreviewImage
                                      title={exercise.title}
                                      topic={sub.label}
                                      skill="hoeren"
                                      resolvedImage={uniqueImageMap[exercise.id]}
                                      explicitImage={exercise.image}
                                      accessBadge={exercise.isExtra ? 'unlocked' : 'free'}
                                      accessLabelDe={exercise.isExtra ? 'Extra' : 'Kostenlos'}
                                      isCompleted={Boolean(prog?.completed)}
                                      completedPercent={pct}
                                    />

                                    <div className="flex flex-1 flex-col justify-between gap-3 p-4">
                                      <div className="space-y-1.5">
                                        <div className="flex items-center gap-1.5">
                                          <span className="inline-flex items-center rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-extrabold text-[#0F2B5B]">
                                            {partTag}
                                          </span>
                                          <span className="text-[11px] font-semibold text-slate-500 tabular-nums">
                                            Audio · {questionCount} Fragen
                                          </span>
                                        </div>
                                        <h4 className="font-display text-sm font-extrabold text-[#0F2B5B] leading-snug line-clamp-2">
                                          {exercise.title}
                                        </h4>
                                      </div>

                                      <button
                                        type="button"
                                        onClick={() => onSelectExercise(exercise)}
                                        className="w-full min-h-[38px] inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#0F2B5B] hover:bg-[#163B77] px-3 py-2 text-xs font-extrabold text-white transition-colors cursor-pointer"
                                      >
                                        <span>Übung starten</span>
                                        <ArrowRight
                                          className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                                          aria-hidden="true"
                                        />
                                      </button>
                                    </div>
                                  </article>
                                );
                              })}
                            </div>
                          </div>
                        ))}
                    </div>
                  ) : meta.id === 'modelltest' || meta.id === 'tipps' ? (
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                      {items.map((exercise) => {
                        const prog = progressMap[exercise.id];
                        const pct =
                          prog && prog.maxScore > 0
                            ? Math.round((prog.score / prog.maxScore) * 100)
                            : null;
                        const detailText =
                          exercise.category === 'modelltest'
                            ? `${exercise.durationMinutes} Min. · ${exercise.subtitle}`
                            : exercise.category === 'tipps'
                            ? exercise.summary
                            : '';

                        return (
                          <article
                            key={exercise.id}
                            className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-[0_2px_10px_rgba(15,43,91,0.04)] transition-all hover:-translate-y-0.5 hover:border-[#0F2B5B]/45 hover:shadow-[0_10px_24px_rgba(15,43,91,0.09)]"
                          >
                            <ExercisePreviewImage
                              title={exercise.title}
                              topic={detailText}
                              skill={meta.id}
                              resolvedImage={uniqueImageMap[exercise.id]}
                              explicitImage={exercise.image}
                              accessBadge={exercise.isExtra ? 'unlocked' : 'free'}
                              accessLabelDe={exercise.isExtra ? 'Extra' : 'Kostenlos'}
                              isCompleted={Boolean(prog?.completed)}
                              completedPercent={pct}
                            />

                            <div className="flex flex-1 flex-col justify-between gap-3 p-4">
                              <div className="space-y-1.5">
                                <span className="inline-flex items-center rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-extrabold text-[#0F2B5B]">
                                  {meta.id === 'modelltest' ? 'Modelltest' : 'Tipps & Guide'}
                                </span>
                                <h3 className="font-display text-sm font-extrabold text-[#0F2B5B] leading-snug line-clamp-2">
                                  {exercise.title}
                                </h3>
                                <p className="line-clamp-2 text-xs leading-relaxed text-slate-600">
                                  {detailText}
                                </p>
                              </div>

                              <button
                                type="button"
                                onClick={() => onSelectExercise(exercise)}
                                className="w-full min-h-[38px] inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#0F2B5B] hover:bg-[#163B77] px-3 py-2 text-xs font-extrabold text-white transition-colors cursor-pointer"
                              >
                                <span>
                                  {meta.id === 'modelltest' ? 'Übung starten' : 'Tipps öffnen'}
                                </span>
                                <ArrowRight
                                  className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                                  aria-hidden="true"
                                />
                              </button>
                            </div>
                          </article>
                        );
                      })}
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                      {items.map((exercise) => {
                        const prog = progressMap[exercise.id];
                        const pct =
                          prog && prog.maxScore > 0
                            ? Math.round((prog.score / prog.maxScore) * 100)
                            : null;

                        return (
                          <article
                            key={exercise.id}
                            className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-[0_2px_10px_rgba(15,43,91,0.04)] transition-all hover:-translate-y-0.5 hover:border-[#0F2B5B]/45 hover:shadow-[0_10px_24px_rgba(15,43,91,0.09)]"
                          >
                            <ExercisePreviewImage
                              title={exercise.title}
                              topic={meta.title}
                              skill={exercise.category}
                              resolvedImage={uniqueImageMap[exercise.id]}
                              explicitImage={exercise.image}
                              accessBadge={exercise.isExtra ? 'unlocked' : 'free'}
                              accessLabelDe={exercise.isExtra ? 'Extra' : 'Kostenlos'}
                              isCompleted={Boolean(prog?.completed)}
                              completedPercent={pct}
                            />

                            <div className="flex flex-1 flex-col justify-between gap-3 p-4">
                              <div className="space-y-1.5">
                                <span className="inline-flex items-center rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-extrabold text-[#0F2B5B]">
                                  {meta.title}
                                </span>
                                <h3 className="font-display text-sm font-extrabold leading-snug text-[#0F2B5B] line-clamp-2 whitespace-pre-line">
                                  {exercise.title}
                                </h3>
                              </div>

                              <button
                                type="button"
                                onClick={() => onSelectExercise(exercise)}
                                className="w-full min-h-[38px] inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#0F2B5B] hover:bg-[#163B77] px-3 py-2 text-xs font-extrabold text-white transition-colors cursor-pointer"
                              >
                                <span>Übung starten</span>
                                <ArrowRight
                                  className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                                  aria-hidden="true"
                                />
                              </button>
                            </div>
                          </article>
                        );
                      })}
                    </div>
                  )}
                </div>
              </section>
            ))}
          </div>
        )}
      </main>

      <FooterVisitorBar
        variant="light"
        visitorSummary={visitorSummary}
        isAdmin={false}
        onOpenVisitorDetails={onOpenVisitorDetails}
      />
    </div>
  );
}
