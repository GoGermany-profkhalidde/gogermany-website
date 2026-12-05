import {
  AlertCircle,
  ArrowRight,
  Check,
  HelpCircle,
  Lock,
  PenLine,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import type {
  TelcB2AlleTeileProgressMap,
  TelcB2SchreibenCategory,
  TelcB2SchreibenTask,
} from '../../types/telcB2AlleTeile';
import {
  calculateTelcB2SectionStats,
  getSchreibenTasksByCategory,
  isTelcB2SchreibenTaskUnlocked,
  TELC_B2_SCHREIBEN_MAX_POINTS,
  TELC_B2_SCHREIBEN_TASKS,
} from '../../utils/telcB2AlleTeileLogic';

export interface TelcB2SchreibenHubViewProps {
  progressMap: TelcB2AlleTeileProgressMap;
  hasFullAccess: boolean;
  isAdmin?: boolean;
  onSelectTask: (task: TelcB2SchreibenTask) => void;
  onStartMixed: () => void;
  onRequestUnlock: (task: TelcB2SchreibenTask) => void;
}

const CATEGORY_CARDS: {
  id: TelcB2SchreibenCategory;
  titleDe: string;
  titleAr: string;
  descriptionDe: string;
  descriptionAr: string;
  accentTop: string;
  iconBox: string;
  Icon: typeof AlertCircle;
}[] = [
  {
    id: 'Beschwerde',
    titleDe: 'Beschwerde',
    titleAr: 'شكاية',
    descriptionDe:
      'Formelle Beschwerdebriefe bei Mängeln im Sprachkurs, Hotel oder bei defekten Geräten — inkl. Leitpunkte, Redemittel & Wortzähler.',
    descriptionAr:
      'رسائل الشكاية الرسمية (دورة لغة، فندق، جهاز معطل) مع النقاط الأساسية والعبارات الجاهزة وعداد الكلمات.',
    accentTop: 'bg-[#C81E1E]',
    iconBox: 'bg-rose-50 text-[#C81E1E] border-rose-200/80',
    Icon: AlertCircle,
  },
  {
    id: 'Informationsanfrage',
    titleDe: 'Informationsanfrage',
    titleAr: 'طلب معلومات',
    descriptionDe:
      'Formelle Anfragen zu B2-Intensivkursen, Pflege-Ausbildung & Anerkennung oder Gruppenreisen — inkl. Strukturhilfe & Bewertung.',
    descriptionAr:
      'رسائل طلب المعلومات الرسمية (دورة مكثفة، التكوين المهني في التمريض، رحلات) مع خطوات الكتابة والتقييم الفوري.',
    accentTop: 'bg-[#162647]',
    iconBox: 'bg-[#EFF6FF] text-[#162647] border-blue-200/80',
    Icon: HelpCircle,
  },
];

export function TelcB2SchreibenHubView({
  progressMap,
  hasFullAccess,
  isAdmin = false,
  onSelectTask,
  onStartMixed,
  onRequestUnlock,
}: TelcB2SchreibenHubViewProps) {
  const [selectedCategory, setSelectedCategory] =
    useState<TelcB2SchreibenCategory | null>(null);

  const stats = useMemo(
    () =>
      calculateTelcB2SectionStats(
        TELC_B2_SCHREIBEN_TASKS.map((t) => t.id),
        progressMap
      ),
    [progressMap]
  );

  const handleTaskClick = (task: TelcB2SchreibenTask) => {
    if (isTelcB2SchreibenTaskUnlocked(task, hasFullAccess, isAdmin)) {
      onSelectTask(task);
    } else {
      onRequestUnlock(task);
    }
  };

  return (
    <section
      data-testid="telc-b2-schreiben-hub-view"
      className="space-y-5 pb-10"
    >
      {/* TOP STATUS & PROGRESS CARD */}
      <div className="rounded-2xl border border-slate-200/90 bg-white p-4 sm:p-6 shadow-[0_3px_14px_rgba(15,27,51,0.04)] space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FFFBEB] border border-amber-200/80 text-[#B45309]">
              <PenLine className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h2
                data-testid="telc-b2-heading-schreiben"
                className="font-display text-xl sm:text-2xl font-extrabold text-[#162647] tracking-tight"
              >
                Schreiben — Brief &amp; E-Mail (B2)
              </h2>
              <p className="text-xs sm:text-sm font-medium text-slate-500 tabular-nums">
                TELC B2 · 2 offizielle Aufgabentypen (Beschwerde &amp; Informationsanfrage) ·{' '}
                <strong className="text-[#162647]">
                  Max. {TELC_B2_SCHREIBEN_MAX_POINTS} Punkte pro Übung · Mind. 150 Wörter
                </strong>
              </p>
            </div>
          </div>

          <button
            type="button"
            data-testid="telc-b2-mixed-btn-schreiben"
            onClick={onStartMixed}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#C81E1E] hover:bg-[#AE1919] px-5 py-2.5 text-xs sm:text-sm font-extrabold text-white shadow-xs transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <span aria-hidden="true">🎲</span>
            <span>Gemischte Aufgabe starten</span>
          </button>
        </div>

        {/* PROGRESS BAR */}
        <div className="space-y-2 pt-1">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm">
            <span className="font-bold text-slate-600">Dein Fortschritt in Schreiben</span>
            <span
              data-testid="telc-b2-progress-label-schreiben"
              className="font-extrabold text-[#162647] tabular-nums"
            >
              {stats.passedCount} / {stats.totalCount} · {stats.percentComplete} %
            </span>
          </div>
          <div
            role="progressbar"
            aria-label="Fortschritt Schreiben"
            aria-valuenow={stats.passedCount}
            aria-valuemin={0}
            aria-valuemax={stats.totalCount}
            className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100 border border-slate-200/70"
          >
            <div
              className="h-full rounded-full bg-emerald-600 transition-all duration-300"
              style={{
                width: `${Math.max(stats.percentComplete, stats.passedCount > 0 ? 5 : 0)}%`,
              }}
            />
          </div>

          {!hasFullAccess && !isAdmin && (
            <p className="text-xs text-slate-500 pt-0.5">
              Die erste <strong>Beschwerde</strong> und die erste{' '}
              <strong>Informationsanfrage</strong> sind für Gäste kostenlos trainierbar. Alle
              weiteren Schreibaufgaben öffnen sich mit deinem GoGermany-Konto.
            </p>
          )}
        </div>
      </div>

      {/* 2 LARGE BILINGUAL SELECTION CARDS: BESCHWERDE / شكاية & INFORMATIONSANFRAGE / طلب معلومات */}
      <div
        data-testid="telc-b2-schreiben-category-grid"
        className="grid grid-cols-1 lg:grid-cols-2 gap-5"
      >
        {CATEGORY_CARDS.map((cat) => {
          const Icon = cat.Icon;
          const tasks = getSchreibenTasksByCategory(cat.id);
          const catStats = calculateTelcB2SectionStats(
            tasks.map((t) => t.id),
            progressMap
          );
          const isFocused = selectedCategory === cat.id;

          return (
            <div
              key={cat.id}
              data-testid={`telc-b2-schreiben-card-${cat.id}`}
              className={`relative overflow-hidden rounded-2xl border bg-white p-5 sm:p-6 shadow-[0_3px_14px_rgba(15,27,51,0.05)] transition-all space-y-5 ${
                isFocused
                  ? 'border-[#162647]/50 ring-2 ring-[#162647]/15'
                  : 'border-slate-200/90'
              }`}
            >
              <span
                aria-hidden="true"
                className={`absolute inset-x-0 top-0 h-1.5 ${cat.accentTop}`}
              />

              {/* Bilingual Category Header */}
              <button
                type="button"
                onClick={() =>
                  setSelectedCategory((prev) => (prev === cat.id ? null : cat.id))
                }
                className="w-full text-left flex items-start justify-between gap-3 pt-1 cursor-pointer group"
              >
                <div className="flex items-start gap-3">
                  <span
                    className={`inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border ${cat.iconBox}`}
                  >
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-baseline gap-2">
                      <h3 className="font-display text-xl sm:text-2xl font-extrabold text-[#162647] group-hover:text-[#C81E1E] transition-colors">
                        {cat.titleDe}
                      </h3>
                      <span
                        dir="rtl"
                        className="font-display text-lg sm:text-xl font-extrabold text-[#C81E1E]"
                      >
                        {cat.titleAr}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {cat.descriptionDe}
                    </p>
                    <p dir="rtl" className="text-xs font-semibold text-slate-500">
                      {cat.descriptionAr}
                    </p>
                  </div>
                </div>

                <span className="shrink-0 rounded-xl bg-[#F4F6FA] border border-slate-200/80 px-2.5 py-1 text-xs font-extrabold text-[#162647] tabular-nums">
                  {catStats.passedCount} / {catStats.totalCount}
                </span>
              </button>

              {/* Stored Writing Tasks for this Category */}
              <div className="space-y-2.5 pt-2 border-t border-slate-100">
                <p className="text-xs font-extrabold uppercase tracking-wide text-slate-400">
                  Hinterlegte Schreibaufgaben ({tasks.length})
                </p>

                {tasks.map((task, idx) => {
                  const unlocked = isTelcB2SchreibenTaskUnlocked(
                    task,
                    hasFullAccess,
                    isAdmin
                  );
                  const entry = progressMap[task.id];
                  const isPassed = Boolean(entry?.passed);
                  const isAttempted = Boolean(entry && !entry.passed);

                  return (
                    <button
                      key={task.id}
                      type="button"
                      data-testid={`telc-b2-schreiben-task-${task.id}`}
                      data-topic-unlocked={unlocked ? 'true' : 'false'}
                      data-topic-passed={isPassed ? 'true' : 'false'}
                      onClick={() => handleTaskClick(task)}
                      className={`group w-full flex items-center justify-between gap-3 rounded-xl border px-4 py-3.5 text-left transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C81E1E] ${
                        isPassed
                          ? 'border-emerald-200 bg-emerald-50/40 hover:border-emerald-400'
                          : unlocked
                            ? 'border-slate-200/90 bg-[#F8FAFC] hover:bg-white hover:border-[#162647]/45 hover:shadow-xs'
                            : 'border-slate-200/75 bg-[#F8FAFC]/60 hover:border-amber-300 hover:bg-white'
                      }`}
                    >
                      <div className="min-w-0 flex-1 space-y-1">
                        <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold text-slate-400 tabular-nums">
                          <span>Aufgabe {idx + 1}</span>
                          <span aria-hidden="true">·</span>
                          <span>Mind. {task.minWords} Wörter</span>
                          {unlocked && !hasFullAccess && !isAdmin && (
                            <span className="font-extrabold text-emerald-700">
                              · Kostenlos
                            </span>
                          )}
                        </div>
                        <p className="text-sm font-extrabold text-[#162647] leading-snug group-hover:text-[#C81E1E] transition-colors">
                          {task.title}
                        </p>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        {isPassed ? (
                          <span className="inline-flex h-9 w-9 flex-col items-center justify-center rounded-full border-2 border-emerald-500 bg-emerald-50 text-emerald-700">
                            <Check className="h-3 w-3 stroke-[3]" aria-hidden="true" />
                            <span className="text-[9px] font-black leading-none tabular-nums">
                              {entry.bestScore}/{TELC_B2_SCHREIBEN_MAX_POINTS}
                            </span>
                          </span>
                        ) : isAttempted ? (
                          <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border-2 border-amber-400 bg-amber-50 text-[10px] font-black text-amber-800 tabular-nums">
                            {entry?.bestScore ?? 0}/{TELC_B2_SCHREIBEN_MAX_POINTS}
                          </span>
                        ) : unlocked ? (
                          <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border-2 border-slate-200 bg-white text-[#162647] group-hover:border-[#C81E1E] group-hover:text-[#C81E1E] transition-colors">
                            <ArrowRight className="h-4 w-4" aria-hidden="true" />
                          </span>
                        ) : (
                          <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-400 group-hover:text-amber-600 group-hover:border-amber-300 transition-colors">
                            <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                          </span>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
