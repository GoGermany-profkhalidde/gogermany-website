import {
  ArrowLeft,
  ArrowRight,
  Award,
  Clock,
  GraduationCap,
  Landmark,
  ListChecks,
  Lock,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import type { Exercise } from '../../types/exam';
import type { ExamCenterProvider } from '../../types/examCenter';
import {
  assignUniqueExerciseImages,
  computeExerciseLibraryStats,
  extractUniqueTopics,
  getExerciseImage,
  getExerciseProgressStatus,
  type ExerciseStatusFilter,
} from '../../utils/exerciseImageLogic';
import type { EntryHubLevel } from '../../utils/levelHubCatalog';
import {
  buildSkillExerciseCards,
  getProviderDisplayName,
  getProviderShortName,
  getSkillHeadingDe,
  getSkillSubtitleDe,
  type DashboardProviderFilter,
  type SkillExerciseCard,
  type SkillPartFilter,
  type SkillSubpageId,
} from '../../utils/skillSubpageLogic';
import { ExerciseFilterStatsBar } from '../shared/ExerciseFilterStatsBar';
import { ExercisePreviewImage } from '../shared/ExercisePreviewImage';

interface SkillLibraryViewProps {
  level: EntryHubLevel;
  provider: DashboardProviderFilter;
  skill: SkillSubpageId;
  exercises: Exercise[];
  hasFullAccess: boolean;
  backLabelDe?: string;
  onBackToDashboard: () => void;
  onStartCard: (card: SkillExerciseCard) => void;
  onUnlockRequest: (card: SkillExerciseCard) => void;
  onOpenFullExamCenter: () => void;
}

const DEFAULT_PART_PILLS: { id: SkillPartFilter; label: string }[] = [
  { id: 'all', label: 'Alle' },
  { id: 'teil-1', label: 'Teil 1' },
  { id: 'teil-2', label: 'Teil 2' },
  { id: 'teil-3', label: 'Teil 3' },
  { id: 'simulation', label: 'Simulation' },
];

const TWO_PART_PILLS: { id: SkillPartFilter; label: string }[] = [
  { id: 'all', label: 'Alle' },
  { id: 'teil-1', label: 'Teil 1' },
  { id: 'teil-2', label: 'Teil 2' },
  { id: 'simulation', label: 'Simulation' },
];

function ProviderChipIcon({ provider }: { provider: ExamCenterProvider }) {
  if (provider === 'goethe') {
    return <Landmark className="h-3 w-3 shrink-0" aria-hidden="true" />;
  }
  if (provider === 'oesd') {
    return <Award className="h-3 w-3 shrink-0" aria-hidden="true" />;
  }
  return <GraduationCap className="h-3 w-3 shrink-0" aria-hidden="true" />;
}

function readLocalExerciseProgressMap(): Record<
  string,
  { completed?: boolean; score?: number; maxScore?: number }
> {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem('telc_b2_progress_v1');
    if (!raw) return {};
    const parsed = JSON.parse(raw) as unknown;
    return parsed && typeof parsed === 'object'
      ? (parsed as Record<string, { completed?: boolean; score?: number; maxScore?: number }>)
      : {};
  } catch {
    return {};
  }
}

export function SkillLibraryView({
  level,
  provider,
  skill,
  exercises,
  hasFullAccess,
  backLabelDe,
  onBackToDashboard,
  onStartCard,
  onUnlockRequest,
  onOpenFullExamCenter,
}: SkillLibraryViewProps) {
  const [partFilter, setPartFilter] = useState<SkillPartFilter>('all');
  const [statusFilter, setStatusFilter] = useState<ExerciseStatusFilter>('all');
  const [selectedTopic, setSelectedTopic] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    setPartFilter('all');
    setStatusFilter('all');
    setSelectedTopic('all');
    setSearchQuery('');
  }, [skill, level, provider]);

  const localProgressMap = useMemo(() => readLocalExerciseProgressMap(), [skill, level]);

  const allSkillCards = useMemo(
    () => buildSkillExerciseCards(exercises, level, skill, 'all', provider),
    [exercises, level, skill, provider]
  );

  const partFilteredCards = useMemo(
    () => buildSkillExerciseCards(exercises, level, skill, partFilter, provider),
    [exercises, level, skill, partFilter, provider]
  );

  const enrichedCards = useMemo(
    () =>
      partFilteredCards.map((card) => {
        const imgSpec = getExerciseImage(card.title, card.subtitle, skill);
        const prog = card.exercise?.id ? localProgressMap[card.exercise.id] : undefined;
        const completed = Boolean(prog?.completed);
        const percent =
          completed && prog && typeof prog.maxScore === 'number' && prog.maxScore > 0
            ? Math.round(((prog.score ?? 0) / prog.maxScore) * 100)
            : null;
        return {
          card,
          topicLabel: imgSpec.topicLabelDe,
          completed,
          percent,
          status: getExerciseProgressStatus(completed, percent),
        };
      }),
    [partFilteredCards, localProgressMap, skill]
  );

  const allTopics = useMemo(
    () =>
      extractUniqueTopics(
        allSkillCards.map((c) => getExerciseImage(c.title, c.subtitle, skill).topicLabelDe)
      ),
    [allSkillCards, skill]
  );

  const libraryStats = useMemo(
    () =>
      computeExerciseLibraryStats(
        level,
        allSkillCards.map((c) => {
          const prog = c.exercise?.id ? localProgressMap[c.exercise.id] : undefined;
          const completed = Boolean(prog?.completed);
          const percent =
            completed && prog && typeof prog.maxScore === 'number' && prog.maxScore > 0
              ? Math.round(((prog.score ?? 0) / prog.maxScore) * 100)
              : null;
          return { completed, percent };
        })
      ),
    [allSkillCards, level, localProgressMap]
  );

  const partPills =
    skill === 'schreiben' || skill === 'sprachbausteine' ? TWO_PART_PILLS : DEFAULT_PART_PILLS;

  const partTabs = useMemo(
    () =>
      skill === 'komplett'
        ? undefined
        : partPills.map((pill) => ({
            id: pill.id,
            label: pill.label,
            count: buildSkillExerciseCards(exercises, level, skill, pill.id, provider).length,
          })),
    [skill, partPills, exercises, level, provider]
  );

  const visibleEntries = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return enrichedCards.filter((entry) => {
      if (statusFilter !== 'all' && entry.status !== statusFilter) return false;
      if (selectedTopic !== 'all' && entry.topicLabel !== selectedTopic) return false;
      if (!q) return true;
      return (
        entry.card.title.toLowerCase().includes(q) ||
        entry.card.subtitle.toLowerCase().includes(q) ||
        entry.card.partLabelDe.toLowerCase().includes(q) ||
        entry.topicLabel.toLowerCase().includes(q)
      );
    });
  }, [enrichedCards, statusFilter, selectedTopic, searchQuery]);

  const uniqueImageMap = useMemo(
    () =>
      assignUniqueExerciseImages(
        visibleEntries.map(({ card }) => ({
          id: card.id,
          title: card.title,
          topic: card.subtitle,
          skill: skill === 'komplett' ? card.provider : skill,
          explicitImage: card.exercise?.image,
        }))
      ),
    [visibleEntries, skill]
  );

  return (
    <section
      data-testid={`skill-library-${skill}-${level}`}
      data-provider={provider}
      className="space-y-5"
    >
      {/* HEADER CARD WITH CLEAR LEVEL + PROVIDER HEADING */}
      <div className="rounded-2xl border border-slate-200/85 bg-white p-5 sm:p-6 shadow-[0_2px_12px_rgba(15,27,51,0.04)] space-y-3">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-1.5">
            <button
              type="button"
              data-testid="skill-back-dashboard-btn"
              onClick={onBackToDashboard}
              className="inline-flex items-center gap-1.5 text-xs font-extrabold text-slate-500 hover:text-[#162647] transition-colors cursor-pointer"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{backLabelDe ?? `Zurück zur Übersicht (${level})`}</span>
            </button>

            <div className="flex items-center gap-2 flex-wrap">
              <h2
                data-testid="skill-library-heading"
                className="font-display text-xl sm:text-2xl font-extrabold text-[#162647]"
              >
                {getSkillHeadingDe(level, skill, provider)}
              </h2>
              <span className="text-xs font-extrabold text-slate-400">
                · Niveau {level} · {getProviderDisplayName(provider)}
              </span>
            </div>

            <p className="text-xs sm:text-sm text-slate-600 max-w-2xl">
              {getSkillSubtitleDe(level, skill, provider)}
            </p>
          </div>

          <button
            type="button"
            data-testid="skill-open-exam-center-btn"
            onClick={onOpenFullExamCenter}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-[#F8FAFC] hover:border-[#162647]/40 hover:bg-slate-100 px-3.5 py-2 text-xs font-extrabold text-[#162647] transition-colors cursor-pointer"
          >
            <GraduationCap className="h-4 w-4 text-[#C81E1E]" aria-hidden="true" />
            <span>Komplettes {level} Prüfungszentrum</span>
          </button>
        </div>
      </div>

      {/* 4 KPI CARDS + PART TABS + STATUS FILTER + THEMEN DROPDOWN + SEARCH */}
      <ExerciseFilterStatsBar
        stats={libraryStats}
        partTabs={partTabs}
        activePartId={partFilter}
        onChangePartId={(id) => setPartFilter(id as SkillPartFilter)}
        statusFilter={statusFilter}
        onChangeStatusFilter={setStatusFilter}
        topics={allTopics}
        selectedTopic={selectedTopic}
        onChangeTopic={setSelectedTopic}
        searchQuery={searchQuery}
        onChangeSearchQuery={setSearchQuery}
        searchPlaceholder="Übungen nach Thema oder Titel suchen…"
        shownCount={visibleEntries.length}
        testIdPrefix={`skill-${skill}`}
      />

      {/* 4-COLUMN EXERCISE CARD GRID (Desktop: 4 · Tablet: 2 · Mobile: 1) */}
      {visibleEntries.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center space-y-2">
          <p className="font-display text-base font-extrabold text-[#162647]">
            Keine passenden Übungen gefunden
          </p>
          <p className="text-xs text-slate-600">
            Passe Suchbegriff, Thema oder Status-Filter an, um alle Übungen anzuzeigen.
          </p>
          <button
            type="button"
            onClick={() => {
              setPartFilter('all');
              setStatusFilter('all');
              setSelectedTopic('all');
              setSearchQuery('');
            }}
            className="mt-2 inline-flex items-center rounded-xl bg-[#0F2B5B] px-4 py-2 text-xs font-extrabold text-white cursor-pointer"
          >
            Filter zurücksetzen
          </button>
        </div>
      ) : (
        <div
          data-testid="skill-cards-grid"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {visibleEntries.map(({ card, completed, percent }, index) => {
            const isUnlocked = card.isFreePreview || hasFullAccess;
            const providerLabel = getProviderShortName(card.provider);

            return (
              <article
                key={card.id}
                data-testid={`skill-card-${index}`}
                data-card-provider={card.provider}
                className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-[0_2px_12px_rgba(15,27,51,0.04)] hover:-translate-y-0.5 hover:shadow-[0_10px_24px_rgba(15,27,51,0.09)] transition-all"
              >
                {/* Top: 16:9 Unique Topic Preview Image with subtle Kostenlos / Pro badge */}
                <ExercisePreviewImage
                  title={card.title}
                  topic={card.subtitle}
                  skill={skill === 'komplett' ? card.provider : skill}
                  resolvedImage={uniqueImageMap[card.id]}
                  explicitImage={card.exercise?.image}
                  accessBadge={
                    card.isFreePreview ? 'free' : isUnlocked ? 'unlocked' : 'pro'
                  }
                  isCompleted={completed}
                  completedPercent={percent}
                />

                {/* Middle + Bottom */}
                <div className="flex-1 flex flex-col justify-between p-4 space-y-3.5">
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-extrabold">
                      <span className="inline-flex items-center rounded-md bg-slate-100 px-2 py-0.5 text-[#0F2B5B]">
                        {card.partLabelDe}
                      </span>
                      <span className="inline-flex items-center gap-1 text-slate-500">
                        <ProviderChipIcon provider={card.provider} />
                        <span>
                          {providerLabel} {level}
                        </span>
                      </span>
                    </div>

                    <h3 className="font-display text-sm font-extrabold text-[#162647] leading-snug line-clamp-2">
                      {card.title}
                    </h3>
                    <p className="text-xs text-slate-500 leading-relaxed line-clamp-2">
                      {card.subtitle}
                    </p>
                  </div>

                  <div className="space-y-2.5">
                    <div className="flex items-center gap-3 text-[11px] font-semibold text-slate-500 tabular-nums">
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                        <span>ca. {card.durationMinutes} Min.</span>
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <ListChecks className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                        <span>
                          {card.questionCount}{' '}
                          {skill === 'komplett'
                            ? 'Teile'
                            : skill === 'schreiben'
                              ? 'Punkte'
                              : skill === 'sprechen'
                                ? 'Impulse'
                                : skill === 'sprachbausteine'
                                  ? 'Lücken'
                                  : 'Fragen'}
                        </span>
                      </span>
                    </div>

                    {isUnlocked ? (
                      <button
                        type="button"
                        data-testid={`skill-card-start-${index}`}
                        onClick={() => onStartCard(card)}
                        className="w-full min-h-[40px] inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#0F2B5B] hover:bg-[#163B77] px-3.5 py-2 text-xs font-extrabold text-white shadow-xs transition-colors cursor-pointer"
                      >
                        <span>
                          {card.isSimulation || skill === 'komplett'
                            ? 'Modelltest starten'
                            : 'Übung starten'}
                        </span>
                        <ArrowRight
                          className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </button>
                    ) : (
                      <button
                        type="button"
                        data-testid={`skill-card-lock-${index}`}
                        onClick={() => onUnlockRequest(card)}
                        className="w-full min-h-[40px] inline-flex items-center justify-center gap-1.5 rounded-xl border border-amber-300 bg-amber-50/70 hover:bg-amber-100/80 px-3.5 py-2 text-xs font-extrabold text-amber-950 transition-colors cursor-pointer"
                      >
                        <Lock className="h-3.5 w-3.5 text-amber-700" aria-hidden="true" />
                        <span>Pro-Inhalt freischalten</span>
                      </button>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
