import {
  ArrowLeft,
  BookOpen,
  Clock,
  GraduationCap,
  Headphones,
  ListChecks,
  Lock,
  MessageCircle,
  PenLine,
  Play,
  Sparkles,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import type { Exercise } from '../../types/exam';
import type { EntryHubLevel } from '../../utils/levelHubCatalog';
import {
  buildSkillExerciseCards,
  getSkillHeadingDe,
  getSkillSubtitleDe,
  type SkillExerciseCard,
  type SkillPartFilter,
  type SkillSubpageId,
} from '../../utils/skillSubpageLogic';

interface SkillLibraryViewProps {
  level: EntryHubLevel;
  skill: SkillSubpageId;
  exercises: Exercise[];
  hasFullAccess: boolean;
  onBackToDashboard: () => void;
  onStartCard: (card: SkillExerciseCard) => void;
  onUnlockRequest: (card: SkillExerciseCard) => void;
  onOpenFullExamCenter: () => void;
}

const PART_PILLS: { id: SkillPartFilter; label: string }[] = [
  { id: 'all', label: 'Alle' },
  { id: 'teil-1', label: 'Teil 1' },
  { id: 'teil-2', label: 'Teil 2' },
  { id: 'teil-3', label: 'Teil 3' },
  { id: 'simulation', label: 'Simulation' },
];

const SKILL_VISUALS: Record<
  SkillSubpageId,
  {
    headerGrad: string;
    iconBg: string;
    pillActive: string;
    Icon: typeof Headphones;
  }
> = {
  hoeren: {
    headerGrad: 'from-[#162647] via-[#1E3563] to-[#C81E1E]',
    iconBg: 'bg-white/15 text-white border-white/25',
    pillActive: 'bg-[#C81E1E] text-white shadow-xs',
    Icon: Headphones,
  },
  lesen: {
    headerGrad: 'from-[#162647] to-[#264178]',
    iconBg: 'bg-white/15 text-[#FBBF24] border-white/20',
    pillActive: 'bg-[#162647] text-white shadow-xs',
    Icon: BookOpen,
  },
  schreiben: {
    headerGrad: 'from-[#92400E] via-[#B45309] to-[#D97706]',
    iconBg: 'bg-white/15 text-white border-white/25',
    pillActive: 'bg-[#B45309] text-white shadow-xs',
    Icon: PenLine,
  },
  sprechen: {
    headerGrad: 'from-[#0F3D3E] via-[#0F5132] to-[#059669]',
    iconBg: 'bg-white/15 text-white border-white/25',
    pillActive: 'bg-emerald-700 text-white shadow-xs',
    Icon: MessageCircle,
  },
};

export function SkillLibraryView({
  level,
  skill,
  exercises,
  hasFullAccess,
  onBackToDashboard,
  onStartCard,
  onUnlockRequest,
  onOpenFullExamCenter,
}: SkillLibraryViewProps) {
  const [partFilter, setPartFilter] = useState<SkillPartFilter>('all');

  const cards = useMemo(
    () => buildSkillExerciseCards(exercises, level, skill, partFilter),
    [exercises, level, skill, partFilter]
  );

  const visual = SKILL_VISUALS[skill];
  const SkillIcon = visual.Icon;

  return (
    <section
      data-testid={`skill-library-${skill}-${level}`}
      className="space-y-5"
    >
      {/* HEADER CARD WITH CLEAR LEVEL HEADING + TEIL-PILLS */}
      <div className="rounded-2xl border border-slate-200/85 bg-white p-5 sm:p-6 shadow-[0_2px_12px_rgba(15,27,51,0.04)] space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-1.5">
            <button
              type="button"
              data-testid="skill-back-dashboard-btn"
              onClick={onBackToDashboard}
              className="inline-flex items-center gap-1.5 text-xs font-extrabold text-slate-500 hover:text-[#162647] transition-colors cursor-pointer"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Zurück zum Dashboard ({level})</span>
            </button>

            <div className="flex items-center gap-2.5 flex-wrap">
              <h2 className="font-display text-xl sm:text-2xl font-extrabold text-[#162647]">
                {getSkillHeadingDe(level, skill)}
              </h2>
              <span className="inline-flex items-center rounded-lg bg-[#FEF2F2] border border-[#C81E1E]/25 px-2.5 py-0.5 text-xs font-extrabold text-[#C81E1E]">
                Niveau {level}
              </span>
            </div>

            <p className="text-xs sm:text-sm text-slate-600 max-w-2xl">
              {getSkillSubtitleDe(level, skill)}
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenFullExamCenter}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-[#F8FAFC] hover:border-[#162647]/40 hover:bg-slate-100 px-3.5 py-2 text-xs font-extrabold text-[#162647] transition-colors cursor-pointer"
          >
            <GraduationCap className="h-4 w-4 text-[#C81E1E]" aria-hidden="true" />
            <span>Komplettes {level} Prüfungszentrum</span>
          </button>
        </div>

        {/* TEIL-PILLS: [ Alle | Teil 1 | Teil 2 | Teil 3 | Simulation ] */}
        <div
          role="tablist"
          aria-label="Prüfungsteil filtern"
          className="flex flex-wrap items-center gap-2 pt-1 border-t border-slate-100"
        >
          {PART_PILLS.map((pill) => {
            const active = partFilter === pill.id;
            return (
              <button
                key={pill.id}
                type="button"
                role="tab"
                aria-selected={active}
                data-testid={`skill-part-pill-${pill.id}`}
                onClick={() => setPartFilter(pill.id)}
                className={`h-9 px-3.5 rounded-xl text-xs sm:text-sm font-extrabold transition-all cursor-pointer ${
                  active
                    ? visual.pillActive
                    : 'bg-[#F4F6FA] text-slate-600 hover:bg-slate-200/70 hover:text-[#162647]'
                }`}
              >
                {pill.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* 3-COLUMN EXERCISE CARD GRID (COLORED VECTOR ICON HEADER, NO CARTOONS) */}
      <div
        data-testid="skill-cards-grid"
        className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4"
      >
        {cards.map((card, index) => {
          const isUnlocked = card.isFreePreview || hasFullAccess;

          return (
            <article
              key={card.id}
              data-testid={`skill-card-${index}`}
              className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-[0_2px_12px_rgba(15,27,51,0.04)] hover:shadow-[0_8px_24px_rgba(15,27,51,0.08)] transition-all"
            >
              {/* Colored Vector-Icon Header (Serious & Clean, Zero Cartoons) */}
              <div
                className={`relative bg-gradient-to-br ${visual.headerGrad} px-4 py-4 text-white`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border ${visual.iconBg}`}
                  >
                    {card.isSimulation ? (
                      <GraduationCap className="h-5 w-5" aria-hidden="true" />
                    ) : (
                      <SkillIcon className="h-5 w-5" aria-hidden="true" />
                    )}
                  </span>

                  <div className="flex items-center gap-1.5">
                    <span className="rounded-lg bg-white/15 px-2.5 py-1 text-[11px] font-extrabold text-white backdrop-blur-xs">
                      {level} · {card.partLabelDe}
                    </span>
                    {card.isFreePreview ? (
                      <span className="inline-flex items-center gap-1 rounded-lg bg-[#FBBF24] px-2 py-1 text-[11px] font-extrabold text-[#162647]">
                        <Sparkles className="h-3 w-3" aria-hidden="true" />
                        <span>Frei</span>
                      </span>
                    ) : !isUnlocked ? (
                      <span
                        aria-label="Vollzugang erforderlich"
                        className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-black/25 text-amber-200"
                      >
                        <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                    ) : null}
                  </div>
                </div>
              </div>

              {/* Card Body */}
              <div className="flex-1 flex flex-col justify-between p-4 sm:p-5 space-y-4">
                <div className="space-y-1.5">
                  <h3 className="font-display text-sm sm:text-base font-extrabold text-[#162647] leading-snug line-clamp-2">
                    {card.title}
                  </h3>
                  <p className="text-xs text-slate-500 leading-relaxed line-clamp-2">
                    {card.subtitle}
                  </p>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center gap-3 text-[11px] font-semibold text-slate-500 tabular-nums">
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                      <span>ca. {card.durationMinutes} Min.</span>
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <ListChecks className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                      <span>
                        {card.questionCount}{' '}
                        {skill === 'schreiben'
                          ? 'Leitpunkte'
                          : skill === 'sprechen'
                            ? 'Aufgaben'
                            : 'Fragen'}
                      </span>
                    </span>
                  </div>

                  {isUnlocked ? (
                    <button
                      type="button"
                      data-testid={`skill-card-start-${index}`}
                      onClick={() => onStartCard(card)}
                      className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 rounded-xl bg-[#C81E1E] hover:bg-[#AE1919] px-4 py-2.5 text-xs sm:text-sm font-extrabold text-white shadow-xs transition-colors cursor-pointer"
                    >
                      <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                      <span>Übung starten</span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      data-testid={`skill-card-lock-${index}`}
                      onClick={() => onUnlockRequest(card)}
                      className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-[#F8FAFC] hover:border-[#162647]/40 hover:bg-slate-100 px-4 py-2.5 text-xs sm:text-sm font-extrabold text-[#162647] transition-colors cursor-pointer"
                    >
                      <Lock className="h-4 w-4 text-[#D97706]" aria-hidden="true" />
                      <span>Vollzugang freischalten</span>
                    </button>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
