import {
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Circle,
  Clock,
  Lock,
  Sparkles,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import type { UiLanguage } from '../../types/exam';
import type { EntryHubLevel } from '../../utils/levelHubCatalog';
import {
  canOpenStudyPlanDay,
  computeStudyPlanProgress,
  getStudyPlanForLevel,
  isStudyPlanDayFreeForGuest,
  loadStudyPlanProgress,
  markStudyPlanDayCompleted,
  saveStudyPlanProgress,
  STUDY_PLAN_BADGE_META,
  toggleStudyPlanDay,
  type StudyPlanDay,
  type StudyPlanLanguage,
  type StudyPlanProgressMap,
} from '../../utils/studyPlanData';
import { StudyPlanHangmanModal } from './StudyPlanHangmanModal';

interface LevelStudyPlanCardProps {
  level: EntryHubLevel;
  userId?: string | null;
  isAuthenticated: boolean;
  levelUnlocked: boolean;
  uiLang: UiLanguage;
  onLaunchDayTarget: (day: StudyPlanDay) => void;
  onRequireLogin: (prompt: string) => void;
  onOpenFullVocabHub?: () => void;
}

type WeekFilter = 'all' | 'w1' | 'w2' | 'w3' | 'w4';

const WEEK_FILTERS: Array<{
  id: WeekFilter;
  labelDe: string;
  labelAr: string;
  min: number;
  max: number;
}> = [
  { id: 'all', labelDe: 'Alle 30 Tage', labelAr: 'كل 30 يوم', min: 1, max: 30 },
  { id: 'w1', labelDe: 'Tage 1–7', labelAr: 'أيام 1–7', min: 1, max: 7 },
  { id: 'w2', labelDe: 'Tage 8–15', labelAr: 'أيام 8–15', min: 8, max: 15 },
  { id: 'w3', labelDe: 'Tage 16–23', labelAr: 'أيام 16–23', min: 16, max: 23 },
  { id: 'w4', labelDe: 'Tage 24–30', labelAr: 'أيام 24–30', min: 24, max: 30 },
];

export function LevelStudyPlanCard({
  level,
  userId,
  isAuthenticated,
  levelUnlocked,
  uiLang,
  onLaunchDayTarget,
  onRequireLogin,
  onOpenFullVocabHub,
}: LevelStudyPlanCardProps) {
  const plan = useMemo(() => getStudyPlanForLevel(level), [level]);
  const [expanded, setExpanded] = useState(false);
  const [planLang, setPlanLang] = useState<StudyPlanLanguage>(
    uiLang === 'ar' ? 'ar-darija' : 'de'
  );
  const [weekFilter, setWeekFilter] = useState<WeekFilter>('all');
  const [progressMap, setProgressMap] = useState<StudyPlanProgressMap>(() =>
    loadStudyPlanProgress(userId)
  );
  const [hangmanDay, setHangmanDay] = useState<StudyPlanDay | null>(null);

  // Reload profile-scoped progress when user switches account
  useEffect(() => {
    setProgressMap(loadStudyPlanProgress(userId));
  }, [userId]);

  // Reset week filter cleanly when switching between A1/A2/B1/B2
  useEffect(() => {
    setWeekFilter('all');
  }, [level]);

  const progress = useMemo(
    () => computeStudyPlanProgress(level, progressMap),
    [level, progressMap]
  );

  const visibleDays = useMemo(() => {
    if (plan.totalDays <= 15 || weekFilter === 'all') return plan.days;
    const range = WEEK_FILTERS.find((w) => w.id === weekFilter);
    if (!range) return plan.days;
    return plan.days.filter((d) => d.dayNumber >= range.min && d.dayNumber <= range.max);
  }, [plan, weekFilter]);

  const updateProgress = (next: StudyPlanProgressMap) => {
    setProgressMap(next);
    saveStudyPlanProgress(userId, next);
  };

  const handleToggleComplete = (dayNumber: number) => {
    const allowed = canOpenStudyPlanDay(dayNumber, isAuthenticated, levelUnlocked);
    if (!allowed) {
      onRequireLogin(
        `Tag ${dayNumber} im ${level}-Lernplan: Melde dich mit deinem GoGermany-Konto an, um alle Tage freizuschalten · اليوم ${dayNumber}: سجّل الدخول بحساب GoGermany لفتح جميع أيام الخطة.`
      );
      return;
    }
    updateProgress(toggleStudyPlanDay(progressMap, level, dayNumber));
  };

  const handleOpenDay = (day: StudyPlanDay) => {
    const allowed = canOpenStudyPlanDay(day.dayNumber, isAuthenticated, levelUnlocked);
    if (!allowed) {
      onRequireLogin(
        `Tag 1 & Tag 2 sind kostenlos testbar. Für Tag ${day.dayNumber} (${day.titleDe}) melde dich bitte mit deinem GoGermany-Konto an · اليوم 1 و 2 مجانيان للتجربة. لفتح اليوم ${day.dayNumber} يرجى تسجيل الدخول بحسابك في GoGermany.`
      );
      return;
    }

    if (day.target.kind === 'hangman') {
      setHangmanDay(day);
      return;
    }

    // Mark day completed when launched and navigate directly into the matching GoGermany module
    updateProgress(markStudyPlanDayCompleted(progressMap, level, day.dayNumber));
    onLaunchDayTarget(day);
  };

  const isArPlan = planLang === 'ar-darija';
  const isUiAr = uiLang === 'ar';

  const progressLabel = isArPlan
    ? `تم إنجاز ${progress.completedCount} من ${progress.totalDays} يوم (${progress.percent}%)`
    : `Tag ${progress.completedCount} von ${progress.totalDays} abgeschlossen (${progress.percent} %)`;

  return (
    <section
      data-testid={`study-plan-card-${level}`}
      aria-label={isUiAr ? plan.bannerTitleAr : plan.bannerTitleDe}
      className="rounded-2xl border border-[#FBBF24]/40 bg-[#152444] overflow-hidden shadow-sm"
    >
      {/* COMPACT CLICKABLE HEADER BANNER */}
      <button
        type="button"
        data-testid={`study-plan-toggle-${level}`}
        aria-expanded={expanded}
        onClick={() => setExpanded((prev) => !prev)}
        className="w-full text-left p-4 sm:p-5 hover:bg-white/[0.03] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#FBBF24]"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-start gap-3 min-w-0">
            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FBBF24]/15 border border-[#FBBF24]/35 text-[#FBBF24] mt-0.5">
              <CalendarDays className="h-5 w-5" aria-hidden="true" />
            </span>

            <div className="min-w-0 space-y-1">
              <div className="flex flex-wrap items-center gap-2 text-[11px] font-extrabold text-[#FBBF24]">
                <span>
                  {plan.totalDays === 30
                    ? `30-TAGE-LERNPLAN · ${level}`
                    : `15-TAGE TELC-SPRINT · ${level}`}
                </span>
                <span aria-hidden="true" className="text-slate-500">
                  ·
                </span>
                <span className="text-emerald-300 font-bold">
                  {isUiAr ? 'اليوم 1 و 2 مجانيان' : 'Tag 1 & 2 kostenlos testen'}
                </span>
              </div>

              <h2 className="font-display text-sm sm:text-base font-extrabold text-white leading-snug">
                {isUiAr ? plan.bannerTitleAr : plan.bannerTitleDe}
              </h2>

              <p className="text-xs text-slate-300 leading-relaxed">
                {isUiAr ? plan.bannerSubtitleAr : plan.bannerSubtitleDe}
              </p>
            </div>
          </div>

          <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0 pt-1 sm:pt-0">
            <div className="text-left sm:text-right">
              <p className="text-xs font-extrabold text-white tabular-nums">
                {progress.completedCount} / {progress.totalDays}{' '}
                {isUiAr ? 'يوم' : 'Tage'}
              </p>
              <p className="text-[11px] font-semibold text-[#FBBF24]">
                {expanded
                  ? isUiAr
                    ? 'إخفاء الخطة'
                    : 'Zuklappen'
                  : isUiAr
                    ? 'فتح الخطة'
                    : 'Lernplan öffnen'}
              </p>
            </div>
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-[#0B1426]/60 text-[#FBBF24]">
              {expanded ? (
                <ChevronUp className="h-4 w-4" aria-hidden="true" />
              ) : (
                <ChevronDown className="h-4 w-4" aria-hidden="true" />
              )}
            </span>
          </div>
        </div>

        {/* Compact Progress Strip on Collapsed Banner */}
        <div className="mt-3.5 h-1.5 w-full overflow-hidden rounded-full bg-[#0B1426]">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#C81E1E] to-[#FBBF24] transition-all duration-300"
            style={{ width: `${progress.percent}%` }}
          />
        </div>
      </button>

      {/* EXPANDED INTERACTIVE STUDY PLAN */}
      {expanded && (
        <div
          data-testid={`study-plan-body-${level}`}
          className="border-t border-white/10 bg-[#0E1B33]/85 p-4 sm:p-6 space-y-5"
        >
          {/* Progress Header + Language Switcher (Deutsch / عربي-Darija) */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 rounded-xl border border-white/10 bg-[#132240] p-4">
            <div className="space-y-2 flex-1 min-w-0">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p
                  data-testid={`study-plan-progress-label-${level}`}
                  className="text-xs sm:text-sm font-extrabold text-white tabular-nums"
                >
                  {progressLabel}
                </p>
                {progress.nextDayNumber !== null && (
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#FBBF24]">
                    <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>
                      {isArPlan
                        ? `المرحلة التالية: اليوم ${progress.nextDayNumber}`
                        : `Nächster Schritt: Tag ${progress.nextDayNumber}`}
                    </span>
                  </span>
                )}
              </div>

              <div className="h-2 w-full overflow-hidden rounded-full bg-[#0B1426]">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#C81E1E] via-amber-500 to-[#FBBF24] transition-all duration-300"
                  style={{ width: `${progress.percent}%` }}
                />
              </div>
            </div>

            {/* Description Language Toggle: Deutsch / عربي-Darija */}
            <div
              role="group"
              aria-label="Sprache der Tagesbeschreibungen"
              className="inline-flex self-start md:self-center items-center rounded-xl border border-white/15 bg-[#0B1426] p-1 shrink-0"
            >
              <button
                type="button"
                data-testid="study-plan-lang-de"
                onClick={() => setPlanLang('de')}
                className={`min-h-[34px] rounded-lg px-3 py-1 text-xs font-extrabold transition-colors cursor-pointer whitespace-nowrap ${
                  planLang === 'de'
                    ? 'bg-[#C81E1E] text-white'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                Deutsch
              </button>
              <button
                type="button"
                data-testid="study-plan-lang-ar"
                onClick={() => setPlanLang('ar-darija')}
                className={`min-h-[34px] rounded-lg px-3 py-1 text-xs font-extrabold transition-colors cursor-pointer whitespace-nowrap ${
                  planLang === 'ar-darija'
                    ? 'bg-[#C81E1E] text-white'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                عربي · Darija
              </button>
            </div>
          </div>

          {/* Week Filter Tabs for 30-Day Plans (A1 & A2) */}
          {plan.totalDays === 30 && (
            <div
              role="tablist"
              aria-label="Wochenfilter"
              className="flex flex-wrap items-center gap-1.5"
            >
              {WEEK_FILTERS.map((wf) => {
                const active = weekFilter === wf.id;
                return (
                  <button
                    key={wf.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    data-testid={`study-plan-week-${wf.id}`}
                    onClick={() => setWeekFilter(wf.id)}
                    className={`min-h-[36px] rounded-lg border px-3 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                      active
                        ? 'border-[#FBBF24] bg-[#FBBF24] text-[#0B1426]'
                        : 'border-white/12 bg-[#132240] text-slate-300 hover:border-white/30 hover:text-white'
                    }`}
                  >
                    {isArPlan ? wf.labelAr : wf.labelDe}
                  </button>
                );
              })}
            </div>
          )}

          {/* 2-COLUMN DAY CARDS GRID */}
          <div
            data-testid={`study-plan-grid-${level}`}
            className="grid grid-cols-1 sm:grid-cols-2 gap-3"
          >
            {visibleDays.map((day) => {
              const isDone = progress.completedSet.has(day.dayNumber);
              const isFreeGuestDay = isStudyPlanDayFreeForGuest(day.dayNumber);
              const isAllowed = canOpenStudyPlanDay(
                day.dayNumber,
                isAuthenticated,
                levelUnlocked
              );
              const isNext = progress.nextDayNumber === day.dayNumber;
              const badgeMeta = STUDY_PLAN_BADGE_META[day.badge];

              return (
                <div
                  key={day.dayNumber}
                  data-testid={`study-plan-day-${level}-${day.dayNumber}`}
                  className={`group flex flex-col justify-between rounded-2xl border p-4 transition-all duration-150 ${
                    isDone
                      ? 'border-emerald-400/45 bg-emerald-950/25'
                      : isNext
                        ? 'border-[#FBBF24]/60 bg-[#152444]'
                        : isAllowed
                          ? 'border-white/12 bg-[#132240] hover:border-white/30'
                          : 'border-white/10 bg-[#101C36]/80'
                  }`}
                >
                  {/* Top Row: Day Number + Colored Module Badge + Status/Toggle */}
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2 min-w-0">
                        <span className="font-display text-xs font-extrabold text-white tabular-nums">
                          {isArPlan ? `اليوم ${day.dayNumber}` : `Tag ${day.dayNumber}`}
                        </span>
                        <span
                          className={`inline-flex items-center rounded-md border px-2 py-0.5 text-[11px] font-extrabold ${badgeMeta.chipClass}`}
                        >
                          {isArPlan ? badgeMeta.labelAr : badgeMeta.labelDe}
                        </span>
                        {!isAuthenticated && isFreeGuestDay && (
                          <span className="text-[11px] font-bold text-emerald-300">
                            {isArPlan ? 'مجاني' : 'Kostenlos'}
                          </span>
                        )}
                      </div>

                      {/* Completion Check Toggle Button */}
                      <button
                        type="button"
                        data-testid={`study-plan-check-${level}-${day.dayNumber}`}
                        onClick={() => handleToggleComplete(day.dayNumber)}
                        aria-label={
                          isDone
                            ? `Tag ${day.dayNumber} erledigt`
                            : `Tag ${day.dayNumber} als erledigt markieren`
                        }
                        title={
                          isDone
                            ? 'Als offen markieren'
                            : 'Als erledigt markieren'
                        }
                        className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg hover:bg-white/10 transition-colors cursor-pointer"
                      >
                        {isDone ? (
                          <CheckCircle2
                            className="h-5 w-5 text-emerald-400"
                            aria-hidden="true"
                          />
                        ) : !isAllowed ? (
                          <Lock
                            className="h-4 w-4 text-slate-400"
                            aria-hidden="true"
                          />
                        ) : (
                          <Circle
                            className="h-4 w-4 text-slate-400 group-hover:text-[#FBBF24]"
                            aria-hidden="true"
                          />
                        )}
                      </button>
                    </div>

                    {/* Title & Description (DE or عربي-Darija) */}
                    <div
                      dir={isArPlan ? 'rtl' : 'ltr'}
                      className={isArPlan ? 'text-right space-y-1' : 'text-left space-y-1'}
                    >
                      <h3 className="font-display text-sm sm:text-[15px] font-extrabold text-white leading-snug">
                        {isArPlan ? day.titleArDarija : day.titleDe}
                      </h3>
                      <p className="text-xs leading-relaxed text-slate-300">
                        {isArPlan ? day.descArDarija : day.descDe}
                      </p>
                    </div>
                  </div>

                  {/* Bottom Action Row */}
                  <div className="mt-3.5 pt-3 border-t border-white/10 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-400 tabular-nums">
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>
                        {isArPlan ? `~${day.durationMin} دقيقة` : `~${day.durationMin} Min.`}
                      </span>
                    </span>

                    <button
                      type="button"
                      data-testid={`study-plan-launch-${level}-${day.dayNumber}`}
                      onClick={() => handleOpenDay(day)}
                      className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-extrabold transition-colors cursor-pointer ${
                        !isAllowed
                          ? 'border border-white/15 bg-white/5 text-slate-300 hover:border-[#FBBF24]/60 hover:text-[#FBBF24]'
                          : isDone
                            ? 'bg-emerald-500/20 text-emerald-200 hover:bg-emerald-500/30'
                            : 'bg-[#FBBF24] text-[#0B1426] hover:bg-amber-300'
                      }`}
                    >
                      {!isAllowed ? (
                        <>
                          <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{isArPlan ? 'فتح بالحساب' : 'Mit Konto öffnen'}</span>
                        </>
                      ) : (
                        <>
                          <span>
                            {isDone
                              ? isArPlan
                                ? 'إعادة التدريب'
                                : 'Nochmal üben'
                              : isArPlan
                                ? 'ابدأ الآن'
                                : 'Modul starten'}
                          </span>
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </>
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* BUILT-IN HANGMAN WORTSCHATZ MODAL FOR REVIEW DAYS */}
      {hangmanDay && (
        <StudyPlanHangmanModal
          level={level}
          planLang={planLang}
          dayNumber={hangmanDay.dayNumber}
          onClose={() => setHangmanDay(null)}
          onCompleteDay={() => {
            updateProgress(
              markStudyPlanDayCompleted(progressMap, level, hangmanDay.dayNumber)
            );
          }}
          onOpenFullVocabHub={onOpenFullVocabHub}
        />
      )}
    </section>
  );
}
