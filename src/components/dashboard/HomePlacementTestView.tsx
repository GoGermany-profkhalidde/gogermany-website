import {
  ArrowLeft,
  Award,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  ClipboardCheck,
  Copy,
  FileDown,
  MessageCircle,
  Mic,
  RotateCcw,
  Star,
  UserPlus,
  Video,
  XCircle,
} from 'lucide-react';
import { Fragment, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  PLACEMENT_A1_B2_BANK,
  PLACEMENT_TEST_TITLE,
  type PlacementA1B2Question,
  type PlacementLevelId,
} from '../../data/placementTestA1B2Bank';
import {
  buildA1B2PlacementVoiceMessageWhatsAppHref,
  buildA1B2PlacementWhatsAppHref,
  buildPlacementDiagnosisPdfModel,
  clearPlacementLevelAnswers,
  computeOverallPlacementProgress,
  computePlacementLevelStats,
  evaluateFullPlacementTest,
  getQuestionsByLevel,
  PLACEMENT_LEVEL_META,
  PLACEMENT_LEVEL_ORDER,
  PLACEMENT_ORIENTATION_NOTICE,
  safeBuildPlacementDiagnosisReport,
  type PlacementAnswerMap,
  type PlacementSelfStudyTarget,
} from '../../utils/placementTestA1B2Logic';
import {
  copyDirectLinkToClipboard,
  getCurrentPlacementTestDirectUrl,
} from '../../utils/placementTestRouteLogic';
import type { UserProfile } from '../../types/account';
import {
  GUEST_DIRECT_LINK_REGISTER_BTN_DE,
  PLACEMENT_RESULT_REGISTER_CTA_AR,
  PLACEMENT_RESULT_REGISTER_CTA_DE,
} from '../../utils/guestDirectLinkWelcomeLogic';
import { PlacementDiagnosisA4PrintPortal } from './PlacementDiagnosisA4PrintPortal';
import { PlacementDiagnosisReportSection } from './PlacementDiagnosisReportSection';

interface HomePlacementTestViewProps {
  currentUser?: UserProfile | null;
  onOpenRegister?: () => void;
  onBack: () => void;
  onOpenLiveCourses: () => void;
  onOpenSelfStudy: () => void;
  onOpenSelfStudyModule?: (target: PlacementSelfStudyTarget) => void;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

function renderTextWithBlank(
  text: string,
  selectedOptionText: string | undefined,
  state: 'neutral' | 'selected' | 'correct' | 'wrong'
) {
  const parts = text.split(/_{3,}/);
  if (parts.length === 1) return text;

  const blankClass =
    state === 'correct'
      ? 'border-emerald-400 bg-emerald-500/20 text-emerald-200'
      : state === 'wrong'
        ? 'border-[#F87171] bg-[#EF4444]/20 text-red-200'
        : state === 'selected'
          ? 'border-[#FBBF24] bg-[#FBBF24]/15 text-[#FBBF24]'
          : 'border-slate-500/70 bg-[#0B1120] text-slate-400';

  return parts.map((segment, idx) => (
    <Fragment key={idx}>
      {segment}
      {idx < parts.length - 1 && (
        <span
          className={`mx-1 inline-block min-w-[72px] rounded-md border-b-2 px-2 py-0.5 text-center font-extrabold align-baseline transition-colors ${blankClass}`}
        >
          {selectedOptionText ?? '______'}
        </span>
      )}
    </Fragment>
  ));
}

export function HomePlacementTestView({
  currentUser = null,
  onOpenRegister,
  onBack,
  onOpenLiveCourses,
  onOpenSelfStudy,
  onOpenSelfStudyModule,
}: HomePlacementTestViewProps) {
  const [answersById, setAnswersById] = useState<PlacementAnswerMap>({});
  const [isAllEvaluated, setIsAllEvaluated] = useState(false);
  const [evaluatedLevels, setEvaluatedLevels] = useState<
    Record<PlacementLevelId, boolean>
  >({
    A1: false,
    A2: false,
    B1: false,
    B2: false,
  });
  const [activeJumpLevel, setActiveJumpLevel] = useState<PlacementLevelId>('A1');
  const [showAllExplanations, setShowAllExplanations] = useState(false);
  const [linkCopied, setLinkCopied] = useState(false);

  const overallResultRef = useRef<HTMLDivElement | null>(null);
  const copyFeedbackTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyFeedbackTimerRef.current !== null) {
        window.clearTimeout(copyFeedbackTimerRef.current);
      }
    };
  }, []);

  const handleCopyDirectLink = useCallback(async () => {
    const directUrl = getCurrentPlacementTestDirectUrl();
    const copied = await copyDirectLinkToClipboard(directUrl);
    if (!copied) return;
    setLinkCopied(true);
    if (copyFeedbackTimerRef.current !== null) {
      window.clearTimeout(copyFeedbackTimerRef.current);
    }
    copyFeedbackTimerRef.current = window.setTimeout(() => {
      setLinkCopied(false);
      copyFeedbackTimerRef.current = null;
    }, 2400);
  }, []);

  const questionsByLevel = useMemo(() => {
    const map: Record<PlacementLevelId, PlacementA1B2Question[]> = {
      A1: getQuestionsByLevel('A1', PLACEMENT_A1_B2_BANK),
      A2: getQuestionsByLevel('A2', PLACEMENT_A1_B2_BANK),
      B1: getQuestionsByLevel('B1', PLACEMENT_A1_B2_BANK),
      B2: getQuestionsByLevel('B2', PLACEMENT_A1_B2_BANK),
    };
    return map;
  }, []);

  const overallProgress = useMemo(
    () => computeOverallPlacementProgress(answersById, PLACEMENT_A1_B2_BANK),
    [answersById]
  );

  const levelStatsMap = useMemo(() => {
    return {
      A1: computePlacementLevelStats('A1', answersById, PLACEMENT_A1_B2_BANK),
      A2: computePlacementLevelStats('A2', answersById, PLACEMENT_A1_B2_BANK),
      B1: computePlacementLevelStats('B1', answersById, PLACEMENT_A1_B2_BANK),
      B2: computePlacementLevelStats('B2', answersById, PLACEMENT_A1_B2_BANK),
    };
  }, [answersById]);

  const fullEvaluation = useMemo(
    () =>
      isAllEvaluated
        ? evaluateFullPlacementTest(answersById, PLACEMENT_A1_B2_BANK)
        : null,
    [isAllEvaluated, answersById]
  );

  const diagnosisOutcome = useMemo(
    () =>
      isAllEvaluated
        ? safeBuildPlacementDiagnosisReport(answersById, PLACEMENT_A1_B2_BANK)
        : { report: null, errorMessage: null },
    [isAllEvaluated, answersById]
  );

  const diagnosisReport = diagnosisOutcome.report;
  const diagnosisError = diagnosisOutcome.errorMessage;

  const previousTitleRef = useRef<string | null>(null);

  const cleanupDiagnosisPrintMode = useCallback(() => {
    document.body.classList.remove('gg-printing-placement-diagnosis');
    if (previousTitleRef.current !== null) {
      document.title = previousTitleRef.current;
      previousTitleRef.current = null;
    }
  }, []);

  useEffect(() => {
    const handleAfterPrint = () => {
      cleanupDiagnosisPrintMode();
    };
    window.addEventListener('afterprint', handleAfterPrint);
    return () => {
      window.removeEventListener('afterprint', handleAfterPrint);
      cleanupDiagnosisPrintMode();
    };
  }, [cleanupDiagnosisPrintMode]);

  const handlePrintDiagnosisPdf = useCallback(() => {
    if (!fullEvaluation || !diagnosisReport) return;
    const pdfModel = buildPlacementDiagnosisPdfModel(
      fullEvaluation,
      diagnosisReport
    );
    if (previousTitleRef.current === null) {
      previousTitleRef.current = document.title;
    }
    document.title = pdfModel.documentTitle;
    document.body.classList.add('gg-printing-placement-diagnosis');

    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        window.print();
      });
    });
  }, [fullEvaluation, diagnosisReport]);

  const handleOpenWeakSpotModule = useCallback(
    (target: PlacementSelfStudyTarget) => {
      if (onOpenSelfStudyModule) {
        onOpenSelfStudyModule(target);
      } else {
        onOpenSelfStudy();
      }
    },
    [onOpenSelfStudyModule, onOpenSelfStudy]
  );

  const handleSelectOption = (questionId: string, optionIdx: number) => {
    setAnswersById((prev) => ({
      ...prev,
      [questionId]: optionIdx,
    }));
  };

  const handleEvaluateAll = () => {
    setIsAllEvaluated(true);
    setEvaluatedLevels({ A1: true, A2: true, B1: true, B2: true });
    window.setTimeout(() => {
      overallResultRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }, 40);
  };

  const handleEvaluateLevel = (level: PlacementLevelId) => {
    setEvaluatedLevels((prev) => ({
      ...prev,
      [level]: true,
    }));
  };

  const handleResetLevel = (level: PlacementLevelId) => {
    setAnswersById((prev) =>
      clearPlacementLevelAnswers(prev, level, PLACEMENT_A1_B2_BANK)
    );
    setEvaluatedLevels((prev) => ({
      ...prev,
      [level]: false,
    }));
  };

  const handleRestartAll = () => {
    setAnswersById({});
    setIsAllEvaluated(false);
    setEvaluatedLevels({ A1: false, A2: false, B1: false, B2: false });
    setShowAllExplanations(false);
    setActiveJumpLevel('A1');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleJumpToLevel = (level: PlacementLevelId) => {
    setActiveJumpLevel(level);
    const sectionEl = document.getElementById(PLACEMENT_LEVEL_META[level].sectionId);
    if (sectionEl) {
      sectionEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div
      data-testid="home-placement-test-view"
      className="w-full"
    >
      {/* 1. FESTE OBERZEILE (STICKY HEADER) DIREKT UNTER DEM GOGERMANY-HAUPTHEADER */}
      <div
        data-testid="placement-sticky-header"
        className="sticky top-[65px] sm:top-[69px] z-20 border-b border-white/12 bg-[#0F172A]/95 backdrop-blur-md shadow-[0_8px_24px_rgba(0,0,0,0.35)]"
      >
        <div className="mx-auto max-w-5xl px-3 sm:px-6 py-2.5 sm:py-3">
          <div className="flex items-center justify-between gap-2 sm:gap-5">
            {/* Links: ← Zurück + Titel */}
            <div className="flex items-center gap-2 sm:gap-3 min-w-0 shrink">
              <button
                type="button"
                data-testid="placement-test-back-btn"
                onClick={onBack}
                className="inline-flex h-9 sm:h-10 items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.06] hover:bg-white/12 hover:border-[#FBBF24]/55 px-2.5 sm:px-3.5 text-xs sm:text-sm font-extrabold text-slate-100 transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBBF24]"
              >
                <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Zurück</span>
              </button>

              <div className="hidden md:block min-w-0">
                <p className="font-display text-sm lg:text-base font-extrabold tracking-tight text-white truncate">
                  Einstufungstest Deutsch (A1–B2)
                </p>
              </div>
            </div>

            {/* Mitte: Live-Fortschritt in % mit Fortschrittsbalken */}
            <div className="flex-1 min-w-0 max-w-sm space-y-1">
              <div className="flex items-center justify-between gap-2 text-[11px] sm:text-xs font-bold">
                <span
                  data-testid="placement-live-progress"
                  className="text-slate-100 tabular-nums truncate"
                >
                  <span className="text-[#FBBF24] font-extrabold">
                    {overallProgress.answeredPercent} %
                  </span>{' '}
                  ·{' '}
                  <span className="sm:hidden">
                    {overallProgress.answeredCount}/{overallProgress.totalQuestions}
                  </span>
                  <span className="hidden sm:inline">
                    Beantwortet: {overallProgress.answeredCount} von{' '}
                    {overallProgress.totalQuestions}
                  </span>
                </span>
              </div>
              <div
                role="progressbar"
                aria-label="Testfortschritt"
                aria-valuenow={overallProgress.answeredPercent}
                aria-valuemin={0}
                aria-valuemax={100}
                className="h-1.5 sm:h-2 w-full overflow-hidden rounded-full bg-[#0B1120] border border-white/10"
              >
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#EF4444] via-[#FBBF24] to-[#22C55E] transition-all duration-200"
                  style={{
                    width: `${overallProgress.answeredPercent}%`,
                  }}
                />
              </div>
            </div>

            {/* Rechts: Button "Test auswerten" */}
            <button
              type="button"
              data-testid="placement-evaluate-top-btn"
              onClick={handleEvaluateAll}
              className="inline-flex h-9 sm:h-10 items-center gap-1.5 rounded-xl bg-[#16A34A] hover:bg-[#15803D] px-3 sm:px-4 text-xs sm:text-sm font-extrabold text-white shadow-[0_4px_16px_rgba(22,163,74,0.32)] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
            >
              <Award className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Test auswerten</span>
            </button>
          </div>
        </div>
      </div>

      {/* HAUPTINHALT */}
      <div className="mx-auto max-w-5xl px-4 sm:px-6 pt-6 sm:pt-8 pb-16 space-y-6 sm:space-y-8">
        {/* EINFÜHRUNGS-KOPF + NIVEAU-REITER [A1] [A2] [B1] [B2] */}
        <section
          aria-label="Übersicht Einstufungstest Deutsch (A1–B2)"
          className="rounded-2xl border border-white/12 bg-[#1E293B]/90 p-5 sm:p-7 shadow-[0_12px_32px_rgba(0,0,0,0.3)] space-y-5"
        >
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
            <div className="flex items-start gap-3.5 min-w-0">
              <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#0F172A] text-[#F87171] border border-[#F87171]/35">
                <ClipboardCheck className="h-6 w-6" aria-hidden="true" />
              </span>
              <div className="space-y-1.5 min-w-0">
                <h1 className="font-display text-2xl sm:text-3xl font-black tracking-tight text-white text-balance">
                  {PLACEMENT_TEST_TITLE}
                </h1>
                <p
                  dir="rtl"
                  lang="ar"
                  className="text-sm sm:text-base font-bold text-[#FBBF24] text-left"
                >
                  اختبار تحديد المستوى في اللغة الألمانية مجانًا (A1–B2 · 40 سؤالاً)
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:items-end gap-2.5 shrink-0">
              <div className="text-xs font-semibold text-slate-300 sm:text-right space-y-0.5 tabular-nums">
                <p className="text-white font-extrabold">4 Stufen · 40 Fragen</p>
                <p>A1 · A2 · B1 · B2 · Kostenlos</p>
              </div>
              <button
                type="button"
                data-testid="placement-copy-link-btn"
                onClick={() => void handleCopyDirectLink()}
                aria-label="Direktlink zum Einstufungstest kopieren"
                className={`inline-flex h-9 items-center justify-center gap-1.5 rounded-xl border px-3.5 text-xs font-extrabold transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBBF24] ${
                  linkCopied
                    ? 'border-emerald-400/60 bg-emerald-500/15 text-emerald-300'
                    : 'border-[#FBBF24]/50 bg-[#0F172A] hover:bg-[#162137] hover:border-[#FBBF24] text-[#FBBF24]'
                }`}
              >
                {linkCopied ? (
                  <>
                    <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>Link kopiert</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>Link kopieren</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Feine GoGermany Schwarz-Rot-Gold Trennlinie */}
          <div
            aria-hidden="true"
            className="flex h-1 w-32 overflow-hidden rounded-full"
          >
            <span className="flex-1 bg-[#334155]" />
            <span className="flex-1 bg-[#EF4444]" />
            <span className="flex-1 bg-[#FBBF24]" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs sm:text-sm leading-relaxed">
            <p className="text-slate-200">
              Beantworte die Fragen direkt untereinander durch Klick auf{' '}
              <strong className="text-white">A, B, C oder D</strong> — ganz ohne
              „Weiter“-Button. Klicke danach oben oder unten auf{' '}
              <strong className="text-emerald-300">„Test auswerten“</strong> für
              deine genaue Kursempfehlung.
            </p>
            <p
              dir="rtl"
              lang="ar"
              className="text-[#FBBF24]/95 font-medium text-right"
            >
              اختر الإجابة الصحيحة (A أو B أو C أو D) مباشرة تحت كل سؤال دون
              الحاجة لزر التالي، ثم اضغط على «تقييم الاختبار» للحصول على نتيجتك
              المفصلة والمستوى المناسب لك.
            </p>
          </div>

          {/* Abschnitt-Reiter / Sprungmarken [A1] [A2] [B1] [B2] */}
          <nav
            data-testid="placement-jump-tabs"
            aria-label="Zu Niveaustufe springen"
            className="pt-2 border-t border-white/10"
          >
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {PLACEMENT_LEVEL_ORDER.map((level) => {
                const stat = levelStatsMap[level];
                const isEvaluated = evaluatedLevels[level];
                const isActive = activeJumpLevel === level;

                return (
                  <button
                    key={level}
                    type="button"
                    data-testid={`placement-jump-${level}`}
                    onClick={() => handleJumpToLevel(level)}
                    className={`flex items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-left transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBBF24] ${
                      isActive
                        ? 'border-[#FBBF24] bg-[#FBBF24]/15 text-white shadow-[0_4px_16px_rgba(251,191,36,0.14)]'
                        : 'border-white/12 bg-[#0F172A]/85 text-slate-200 hover:border-[#FBBF24]/50 hover:bg-[#162137]'
                    }`}
                  >
                    <span className="font-display text-sm sm:text-base font-black text-white whitespace-nowrap">
                      Niveau {level}
                    </span>
                    <span
                      className={`text-xs font-extrabold tabular-nums whitespace-nowrap ${
                        isEvaluated
                          ? stat.mastered
                            ? 'text-emerald-300'
                            : 'text-[#F87171]'
                          : stat.answeredCount === stat.total
                            ? 'text-emerald-300'
                            : 'text-[#FBBF24]'
                      }`}
                    >
                      {isEvaluated
                        ? `${stat.scorePercent} %`
                        : `${stat.answeredCount}/${stat.total}`}
                    </span>
                  </button>
                );
              })}
            </div>
          </nav>
        </section>

        {/* GROSSE GESAMTERGEBNIS-BOX (NACH KLICK AUF "TEST AUSWERTEN") */}
        {isAllEvaluated && fullEvaluation && (
          <div className="space-y-4">
          <section
            ref={overallResultRef}
            data-testid="placement-overall-result"
            aria-label="Gesamtauswertung Einstufungstest"
            className="scroll-mt-40 rounded-2xl border border-[#FBBF24]/50 bg-[#1E293B]/95 p-5 sm:p-7 shadow-[0_16px_42px_rgba(0,0,0,0.42)] space-y-6"
          >
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 border-b border-white/10 pb-5">
              <div className="space-y-1.5 min-w-0">
                <p
                  data-testid="placement-entry-level-label"
                  className="text-xs font-extrabold tracking-wider text-[#FBBF24]"
                >
                  Einstiegsniveau: {fullEvaluation.recommendedLevel} · مستوى البداية · GoGermany Einstufungsergebnis
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-black tracking-tight text-white text-balance">
                  {fullEvaluation.recommendedTitleDe}
                </h2>
                <p
                  dir="rtl"
                  lang="ar"
                  className="text-sm sm:text-base font-bold text-[#FBBF24] text-left"
                >
                  {fullEvaluation.recommendedTitleAr}
                </p>
              </div>

              <div className="shrink-0 rounded-xl border border-white/12 bg-[#0F172A] px-5 py-3.5 text-center">
                <p className="font-display text-3xl font-black text-[#FBBF24] tabular-nums">
                  {fullEvaluation.overallScorePercent} %
                </p>
                <p className="text-xs font-bold text-slate-300 tabular-nums mt-0.5">
                  {fullEvaluation.totalCorrect} von {fullEvaluation.totalQuestions} richtig
                </p>
              </div>
            </div>

            {/* 4-Stufen-Auswertung (A1, A2, B1, B2) mit Prozentbalken & Markierung des Einstiegsniveaus */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {fullEvaluation.levelStats.map((stat) => {
                const isEntryLevel = fullEvaluation.recommendedLevel === stat.level;
                return (
                  <div
                    key={stat.level}
                    data-testid={`placement-summary-${stat.level}`}
                    data-entry-level={isEntryLevel ? 'true' : 'false'}
                    className={`rounded-xl border p-4 space-y-2.5 ${
                      isEntryLevel
                        ? 'border-[#FBBF24] bg-[#0F172A] shadow-[0_0_20px_rgba(251,191,36,0.16)]'
                        : 'border-white/10 bg-[#0F172A]/80'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-display text-base font-black text-white">
                        Niveau {stat.level}
                      </span>
                      <span
                        className={`text-sm font-black tabular-nums ${
                          stat.mastered ? 'text-emerald-400' : 'text-[#F87171]'
                        }`}
                      >
                        {stat.scorePercent} %
                      </span>
                    </div>

                    <div className="h-2 w-full overflow-hidden rounded-full bg-slate-800">
                      <div
                        className={`h-full rounded-full transition-all duration-300 ${
                          stat.mastered ? 'bg-emerald-400' : 'bg-[#EF4444]'
                        }`}
                        style={{ width: `${stat.scorePercent}%` }}
                      />
                    </div>

                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-semibold text-slate-300 tabular-nums">
                        {stat.correctCount} von {stat.total} richtig
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 font-extrabold ${
                          isEntryLevel
                            ? 'text-[#FBBF24]'
                            : stat.mastered
                              ? 'text-emerald-300'
                              : 'text-slate-400'
                        }`}
                      >
                        {isEntryLevel ? (
                          <>
                            <Star
                              className="h-3.5 w-3.5 shrink-0 fill-[#FBBF24] text-[#FBBF24]"
                              aria-hidden="true"
                            />
                            <span>Einstiegsniveau</span>
                          </>
                        ) : stat.mastered ? (
                          <>
                            <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            <span>Sicher</span>
                          </>
                        ) : (
                          <span>Üben</span>
                        )}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Zweisprachige Empfehlung */}
            <div className="rounded-xl border border-white/10 bg-[#0F172A]/75 p-4 sm:p-5 space-y-2.5">
              <p className="text-sm sm:text-[15px] leading-relaxed text-slate-100 font-medium">
                {fullEvaluation.summaryDe}
              </p>
              <p
                dir="rtl"
                lang="ar"
                className="border-t border-white/10 pt-2.5 text-sm sm:text-[15px] leading-relaxed font-semibold text-[#FBBF24] text-right"
              >
                {fullEvaluation.summaryAr}
              </p>
              <p className="text-xs font-bold text-slate-300 pt-1">
                {fullEvaluation.examHintDe}
              </p>
            </div>

            {/* Freundliche Registrierungsempfehlung am Ende des Tests (nur für Gäste) */}
            {!currentUser && onOpenRegister && (
              <div
                data-testid="placement-result-register-cta"
                className="rounded-xl border border-[#FBBF24]/45 bg-gradient-to-r from-[#131F3A] via-[#172544] to-[#131F3A] p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-[0_8px_24px_rgba(251,191,36,0.12)]"
              >
                <div className="space-y-1.5 min-w-0">
                  <p
                    data-testid="placement-result-register-cta-de"
                    className="text-sm sm:text-[15px] font-bold leading-relaxed text-white"
                  >
                    {PLACEMENT_RESULT_REGISTER_CTA_DE}
                  </p>
                  <p
                    dir="rtl"
                    lang="ar"
                    className="text-xs sm:text-sm font-medium leading-relaxed text-[#FBBF24] text-right"
                  >
                    {PLACEMENT_RESULT_REGISTER_CTA_AR}
                  </p>
                </div>

                <button
                  type="button"
                  data-testid="placement-result-register-btn"
                  onClick={onOpenRegister}
                  className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-xl bg-[#FBBF24] hover:bg-[#F59E0B] px-5 py-2.5 text-sm font-extrabold text-[#0B1120] shadow-[0_6px_18px_rgba(251,191,36,0.28)] transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBBF24]"
                >
                  <UserPlus className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{GUEST_DIRECT_LINK_REGISTER_BTN_DE}</span>
                </button>
              </div>
            )}

            {/* Die Haupt-Aktionsbuttons + PDF speichern + WhatsApp & Neustart */}
            <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 pt-1">
              <button
                type="button"
                data-testid="placement-book-live-course-btn"
                onClick={onOpenLiveCourses}
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-[#FBBF24] hover:bg-[#F59E0B] px-5 py-2.5 text-sm font-extrabold text-[#0B1120] shadow-[0_6px_20px_rgba(251,191,36,0.28)] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBBF24]"
              >
                <Video className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Live-Kurs buchen (Deutsch online lernen)</span>
              </button>

              <button
                type="button"
                data-testid="placement-free-practice-btn"
                onClick={onOpenSelfStudy}
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-emerald-400/45 bg-emerald-500/15 hover:bg-emerald-500/25 px-5 py-2.5 text-sm font-extrabold text-emerald-100 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
              >
                <BookOpen className="h-4 w-4 shrink-0 text-emerald-300" aria-hidden="true" />
                <span>Kostenlos üben (Deutsch selber lernen)</span>
              </button>

              <button
                type="button"
                data-testid="placement-jump-diagnosis-btn"
                onClick={() => {
                  document
                    .getElementById('placement-diagnosis-section')
                    ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-[#F87171]/55 bg-[#EF4444]/15 hover:bg-[#EF4444]/25 px-4 py-2.5 text-xs sm:text-sm font-extrabold text-[#FCA5A5] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F87171]"
              >
                <span>Diagnosebericht (Wo hängt es?)</span>
                <ChevronDown className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>

              <button
                type="button"
                data-testid="placement-save-pdf-btn"
                onClick={handlePrintDiagnosisPdf}
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-[#FBBF24]/55 bg-[#0F172A] hover:bg-[#162137] px-4 py-2.5 text-xs sm:text-sm font-extrabold text-[#FBBF24] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBBF24]"
              >
                <FileDown className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Ergebnis als PDF speichern</span>
              </button>

              <a
                href={buildA1B2PlacementWhatsAppHref(fullEvaluation)}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="placement-whatsapp-result-btn"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-[#16A34A] hover:bg-[#15803D] px-4 py-2.5 text-xs sm:text-sm font-extrabold text-white transition-colors"
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Ergebnis an Prof. Khalid (WhatsApp)</span>
              </a>

              <button
                type="button"
                data-testid="placement-restart-all-btn"
                onClick={handleRestartAll}
                className="inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-transparent hover:bg-white/10 px-4 py-2.5 text-xs sm:text-sm font-extrabold text-slate-300 hover:text-white transition-colors cursor-pointer"
              >
                <RotateCcw className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Gesamten Test neu starten</span>
              </button>
            </div>

            {/* Aufklappbare Gesamtübersicht aller 40 Erklärungen am Ende */}
            <div className="border-t border-white/10 pt-4 space-y-3">
              <button
                type="button"
                data-testid="placement-toggle-explanations-btn"
                aria-expanded={showAllExplanations}
                onClick={() => setShowAllExplanations((prev) => !prev)}
                className="flex w-full items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#0F172A]/85 hover:border-[#FBBF24]/45 px-4 py-3 text-left transition-colors cursor-pointer"
              >
                <span className="text-xs sm:text-sm font-extrabold text-white">
                  Alle {PLACEMENT_A1_B2_BANK.length} Lösungen &amp; Erklärungen anzeigen
                  <span className="ml-2 text-[#FBBF24] font-bold">
                    · عرض جميع الشروحات والحلول
                  </span>
                </span>
                {showAllExplanations ? (
                  <ChevronUp className="h-4 w-4 text-[#FBBF24] shrink-0" aria-hidden="true" />
                ) : (
                  <ChevronDown className="h-4 w-4 text-[#FBBF24] shrink-0" aria-hidden="true" />
                )}
              </button>

              {showAllExplanations && (
                <div
                  data-testid="placement-all-explanations-list"
                  className="grid grid-cols-1 md:grid-cols-2 gap-2.5 max-h-[460px] overflow-y-auto pr-1"
                >
                  {PLACEMENT_A1_B2_BANK.map((q) => {
                    const chosenIdx = answersById[q.id];
                    const isAnswered = typeof chosenIdx === 'number';
                    const isRight = isAnswered && chosenIdx === q.correctIndex;
                    return (
                      <div
                        key={q.id}
                        className={`rounded-xl border p-3.5 space-y-1.5 text-xs ${
                          isRight
                            ? 'border-emerald-400/40 bg-emerald-500/10'
                            : isAnswered
                              ? 'border-[#F87171]/45 bg-[#EF4444]/10'
                              : 'border-white/10 bg-[#0F172A]/75'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-extrabold text-[#FBBF24] tabular-nums">
                            #{q.globalNumber} · {q.level} ({q.numberInLevel}/10)
                          </span>
                          <span
                            className={`font-extrabold ${
                              isRight
                                ? 'text-emerald-300'
                                : isAnswered
                                  ? 'text-[#FCA5A5]'
                                  : 'text-slate-400'
                            }`}
                          >
                            {isRight
                              ? 'Richtig'
                              : isAnswered
                                ? 'Falsch'
                                : 'Offen'}
                          </span>
                        </div>
                        <p className="font-bold text-white leading-snug">
                          {q.sentenceDe}
                        </p>
                        <p className="text-slate-300">
                          Lösung:{' '}
                          <strong className="text-emerald-300">
                            {OPTION_LETTERS[q.correctIndex]}) {q.options[q.correctIndex]}
                          </strong>
                          {isAnswered && !isRight && (
                            <>
                              {' '}
                              · Deine Wahl:{' '}
                              <strong className="text-[#FCA5A5]">
                                {OPTION_LETTERS[chosenIdx]}) {q.options[chosenIdx]}
                              </strong>
                            </>
                          )}
                        </p>
                        <p className="text-slate-200 leading-relaxed">
                          {q.explanationDe}
                        </p>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </section>

          {/* DETAILLIERTER DIAGNOSEBERICHT (WO HÄNGT ES?) — IMMER SICHTBAR NACH "TEST AUSWERTEN" */}
          <PlacementDiagnosisReportSection
            diagnosis={diagnosisReport}
            errorMessage={diagnosisError}
            onOpenSelfStudyModule={handleOpenWeakSpotModule}
            onSaveResultPdf={handlePrintDiagnosisPdf}
          />

          {/* ZWEISPRACHIGER ORIENTIERUNGS-HINWEIS + SPRACHNACHRICHT AN PROF. KHALID (WHATSAPP) */}
          <aside
            data-testid="placement-orientation-voice-box"
            aria-label="Hinweis zur ersten Orientierung und Sprachnachricht für die Gruppeneinteilung"
            className="rounded-2xl border border-emerald-400/40 bg-[#1E293B]/95 p-5 sm:p-6 shadow-[0_12px_32px_rgba(0,0,0,0.34)] space-y-4"
          >
            <div className="flex items-start gap-3.5">
              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-emerald-400/40 bg-emerald-500/15 text-emerald-300">
                <Mic className="h-5 w-5" aria-hidden="true" />
              </span>
              <div className="space-y-1 min-w-0 flex-1">
                <h3 className="font-display text-base sm:text-lg font-extrabold text-white leading-snug">
                  {PLACEMENT_ORIENTATION_NOTICE.titleDe}
                </h3>
                <p
                  dir="rtl"
                  lang="ar"
                  className="text-xs sm:text-sm font-bold text-[#FBBF24] text-left leading-snug"
                >
                  {PLACEMENT_ORIENTATION_NOTICE.titleAr}
                </p>
              </div>
            </div>

            <div className="rounded-xl border border-white/10 bg-[#0F172A]/85 p-4 space-y-3">
              <p className="text-xs sm:text-sm leading-relaxed text-slate-100 font-medium">
                {PLACEMENT_ORIENTATION_NOTICE.bodyDe}
              </p>
              <p
                dir="rtl"
                lang="ar"
                className="border-t border-white/10 pt-3 text-xs sm:text-sm leading-relaxed font-semibold text-[#FBBF24] text-right"
              >
                {PLACEMENT_ORIENTATION_NOTICE.bodyAr}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-0.5">
              <a
                href={buildA1B2PlacementVoiceMessageWhatsAppHref(fullEvaluation)}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="placement-voice-whatsapp-btn"
                className="inline-flex min-h-[46px] items-center justify-center gap-2.5 rounded-xl bg-[#16A34A] hover:bg-[#15803D] px-5 py-3 text-xs sm:text-sm font-extrabold text-white shadow-[0_8px_22px_rgba(22,163,74,0.3)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
              >
                <Mic className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{PLACEMENT_ORIENTATION_NOTICE.buttonLabelDe}</span>
              </a>

              <p
                dir="rtl"
                lang="ar"
                className="text-xs font-bold text-emerald-300 sm:text-right"
              >
                {PLACEMENT_ORIENTATION_NOTICE.buttonLabelAr}
              </p>
            </div>
          </aside>
          </div>
        )}

        {/* 2. ALLE 4 NIVEAU-ABSCHNITTE (A1, A2, B1, B2) SAUBER GRUPPIERT UNTEREINANDER */}
        <div className="space-y-10">
          {PLACEMENT_LEVEL_ORDER.map((level) => {
            const meta = PLACEMENT_LEVEL_META[level];
            const levelQuestions = questionsByLevel[level];
            const stat = levelStatsMap[level];
            const isLevelEvaluated = evaluatedLevels[level];
            const barPercent = isLevelEvaluated
              ? stat.scorePercent
              : stat.answeredPercent;

            const barColorClass = isLevelEvaluated
              ? stat.mastered
                ? 'bg-emerald-400'
                : 'bg-[#EF4444]'
              : 'bg-gradient-to-r from-[#EF4444] to-[#FBBF24]';

            return (
              <section
                key={level}
                id={meta.sectionId}
                data-testid={`placement-section-${level}`}
                aria-labelledby={`${meta.sectionId}-heading`}
                className="scroll-mt-40 space-y-4"
              >
                {/* Stufen-Kopfzeile mit eigenem Prozent-Balken */}
                <div className="rounded-2xl border border-white/12 bg-[#1E293B]/95 p-5 sm:p-6 shadow-[0_10px_28px_rgba(0,0,0,0.28)] space-y-3.5">
                  <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                    <div className="space-y-1 min-w-0">
                      <h2
                        id={`${meta.sectionId}-heading`}
                        className="font-display text-xl sm:text-2xl font-black tracking-tight text-white"
                      >
                        {meta.titleDe}
                      </h2>
                      <p
                        dir="rtl"
                        lang="ar"
                        className="text-sm font-bold text-[#FBBF24] text-left"
                      >
                        {meta.titleAr}
                      </p>
                      <p className="text-xs sm:text-sm text-slate-300">
                        {meta.subtitleDe}
                      </p>
                    </div>

                    <div className="shrink-0 flex items-baseline gap-2 sm:flex-col sm:items-end tabular-nums">
                      <span
                        data-testid={`placement-level-percent-${level}`}
                        className={`font-display text-xl sm:text-2xl font-black ${
                          isLevelEvaluated
                            ? stat.mastered
                              ? 'text-emerald-400'
                              : 'text-[#F87171]'
                            : 'text-[#FBBF24]'
                        }`}
                      >
                        {barPercent} %
                      </span>
                      <span className="text-xs font-semibold text-slate-300">
                        {isLevelEvaluated
                          ? `${stat.correctCount} von ${stat.total} richtig`
                          : `${stat.answeredCount} von ${stat.total} beantwortet`}
                      </span>
                    </div>
                  </div>

                  {/* Stufen-Fortschritts-/Ergebnisbalken */}
                  <div
                    role="progressbar"
                    aria-label={`Fortschritt Niveau ${level}`}
                    aria-valuenow={barPercent}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    className="h-2.5 w-full overflow-hidden rounded-full bg-[#0B1120] border border-white/10"
                  >
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${barColorClass}`}
                      style={{ width: `${barPercent}%` }}
                    />
                  </div>
                </div>

                {/* Alle 10 Fragen dieser Stufe direkt untereinander */}
                <div className="space-y-3">
                  {levelQuestions.map((question) => {
                    const selectedIdx = answersById[question.id];
                    const hasAnswer = typeof selectedIdx === 'number';
                    const isCorrect =
                      hasAnswer && selectedIdx === question.correctIndex;
                    const isWrong = hasAnswer && !isCorrect;

                    const selectedText = hasAnswer
                      ? question.options[selectedIdx]
                      : undefined;
                    const blankState: 'neutral' | 'selected' | 'correct' | 'wrong' =
                      !hasAnswer
                        ? 'neutral'
                        : !isLevelEvaluated
                          ? 'selected'
                          : isCorrect
                            ? 'correct'
                            : 'wrong';

                    const cardBorderClass = !isLevelEvaluated
                      ? hasAnswer
                        ? 'border-[#FBBF24]/40'
                        : 'border-white/10'
                      : isCorrect
                        ? 'border-emerald-400/55'
                        : isWrong
                          ? 'border-[#F87171]/60'
                          : 'border-amber-400/35';

                    return (
                      <article
                        key={question.id}
                        data-testid={`placement-question-${question.id}`}
                        className={`rounded-xl border ${cardBorderClass} bg-[#1E293B]/88 p-4 sm:p-5 transition-colors space-y-3.5`}
                      >
                        {/* Fragen-Metazeile (clean unboxed text, kein Pill-Salat) */}
                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                          <div className="flex items-center gap-2 text-slate-300">
                            <span className="font-display text-sm font-black text-[#FBBF24] tabular-nums">
                              {question.numberInLevel} / 10
                            </span>
                            <span aria-hidden="true" className="text-slate-500">
                              ·
                            </span>
                            <span className="font-semibold text-slate-300 tabular-nums">
                              Frage {question.globalNumber} von {PLACEMENT_A1_B2_BANK.length}
                            </span>
                          </div>

                          {isLevelEvaluated && (
                            <span
                              className={`inline-flex items-center gap-1 font-extrabold ${
                                isCorrect
                                  ? 'text-emerald-300'
                                  : isWrong
                                    ? 'text-[#FCA5A5]'
                                    : 'text-[#FBBF24]'
                              }`}
                            >
                              {isCorrect ? (
                                <>
                                  <CheckCircle2
                                    className="h-4 w-4 shrink-0"
                                    aria-hidden="true"
                                  />
                                  <span>Richtig</span>
                                </>
                              ) : isWrong ? (
                                <>
                                  <XCircle
                                    className="h-4 w-4 shrink-0"
                                    aria-hidden="true"
                                  />
                                  <span>Falsch</span>
                                </>
                              ) : (
                                <span>Nicht beantwortet</span>
                              )}
                            </span>
                          )}
                        </div>

                        {/* Lückentext / Frage DE + AR */}
                        <div className="space-y-2">
                          <p className="text-base sm:text-[17px] font-bold text-white leading-relaxed">
                            {renderTextWithBlank(
                              question.sentenceDe,
                              selectedText,
                              blankState
                            )}
                          </p>

                          <p
                            dir="rtl"
                            lang="ar"
                            className="text-xs sm:text-sm font-medium text-[#FBBF24]/95 text-right"
                          >
                            {question.questionAr}
                          </p>
                        </div>

                        {/* 4 direkt anklickbare Multiple-Choice-Antworten (A, B, C, D) */}
                        <div
                          role="radiogroup"
                          aria-label={`Frage ${question.numberInLevel} Niveau ${level}`}
                          className="grid grid-cols-1 sm:grid-cols-2 gap-2.5"
                        >
                          {question.options.map((option, optionIdx) => {
                            const isSelected = selectedIdx === optionIdx;
                            const isCorrectOption = optionIdx === question.correctIndex;
                            const letter = OPTION_LETTERS[optionIdx];

                            let btnStyle =
                              'border-white/12 bg-[#0F172A]/85 text-slate-200 hover:border-[#FBBF24]/55 hover:bg-[#162137]';
                            let letterStyle = 'bg-white/10 text-slate-300';

                            if (!isLevelEvaluated) {
                              if (isSelected) {
                                btnStyle =
                                  'border-[#FBBF24] bg-[#FBBF24]/15 text-white shadow-[0_0_16px_rgba(251,191,36,0.16)]';
                                letterStyle = 'bg-[#FBBF24] text-[#0B1120]';
                              }
                            } else {
                              if (isCorrectOption) {
                                btnStyle =
                                  'border-emerald-400 bg-emerald-500/20 text-emerald-50';
                                letterStyle = 'bg-emerald-500 text-white';
                              } else if (isSelected && !isCorrectOption) {
                                btnStyle =
                                  'border-[#F87171] bg-[#EF4444]/20 text-red-50';
                                letterStyle = 'bg-[#EF4444] text-white';
                              } else {
                                btnStyle =
                                  'border-white/8 bg-[#0F172A]/45 text-slate-400 hover:border-white/20';
                                letterStyle = 'bg-white/5 text-slate-500';
                              }
                            }

                            return (
                              <button
                                key={option}
                                type="button"
                                role="radio"
                                aria-checked={isSelected}
                                data-testid={`placement-q-${question.id}-opt-${optionIdx}`}
                                onClick={() => handleSelectOption(question.id, optionIdx)}
                                className={`flex min-h-[44px] items-center justify-between gap-2.5 rounded-xl border px-3.5 py-2.5 text-left transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBBF24] ${btnStyle}`}
                              >
                                <span className="flex items-center gap-3 min-w-0">
                                  <span
                                    className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-black ${letterStyle}`}
                                  >
                                    {letter}
                                  </span>
                                  <span className="text-sm sm:text-[15px] font-bold leading-snug">
                                    {option}
                                  </span>
                                </span>

                                {isLevelEvaluated && isCorrectOption && (
                                  <span className="inline-flex items-center gap-1 text-xs font-extrabold text-emerald-300 shrink-0">
                                    <CheckCircle2
                                      className="h-4 w-4 shrink-0"
                                      aria-hidden="true"
                                    />
                                    <span>Richtig</span>
                                  </span>
                                )}

                                {isLevelEvaluated && isSelected && !isCorrectOption && (
                                  <span className="inline-flex items-center gap-1 text-xs font-extrabold text-[#FCA5A5] shrink-0">
                                    <XCircle
                                      className="h-4 w-4 shrink-0"
                                      aria-hidden="true"
                                    />
                                    <span>Falsch</span>
                                  </span>
                                )}
                              </button>
                            );
                          })}
                        </div>

                        {/* Kurze Grammatik-Erklärung nach Auswertung */}
                        {isLevelEvaluated && (
                          <div className="border-t border-white/10 pt-3 text-xs sm:text-sm">
                            <p className="text-slate-200 leading-relaxed">
                              <strong className="text-emerald-300">Erklärung:</strong>{' '}
                              {question.explanationDe}
                            </p>
                          </div>
                        )}
                      </article>
                    );
                  })}
                </div>

                {/* Ergebnis-Feld unter dem Niveau-Abschnitt + Button "Stufe neu starten" */}
                <div
                  data-testid={`placement-level-result-${level}`}
                  className="rounded-xl border border-white/12 bg-[#0F172A]/90 px-4 sm:px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="space-y-0.5">
                    {isLevelEvaluated ? (
                      <>
                        <p className="font-display text-base sm:text-lg font-black text-white tabular-nums">
                          Dein Ergebnis:{' '}
                          <span
                            className={
                              stat.mastered ? 'text-emerald-400' : 'text-[#F87171]'
                            }
                          >
                            {stat.scorePercent} % ({stat.correctCount} von {stat.total}{' '}
                            richtig)
                          </span>
                        </p>
                        <p
                          dir="rtl"
                          lang="ar"
                          className="text-xs font-semibold text-[#FBBF24] text-left"
                        >
                          نتيجتك في مستوى {level}: {stat.scorePercent}% ({stat.correctCount}{' '}
                          من {stat.total} إجابات صحيحة)
                        </p>
                      </>
                    ) : (
                      <>
                        <p className="font-display text-sm sm:text-base font-extrabold text-slate-100 tabular-nums">
                          Dein Ergebnis:{' '}
                          <span className="text-[#FBBF24]">
                            {stat.answeredCount} von {stat.total} beantwortet
                          </span>{' '}
                          <span className="text-slate-400 font-semibold text-xs sm:text-sm">
                            (für Punkte bitte auswerten)
                          </span>
                        </p>
                        <p
                          dir="rtl"
                          lang="ar"
                          className="text-xs font-medium text-slate-400 text-left"
                        >
                          أجبت على {stat.answeredCount} من {stat.total} في مستوى {level} — اضغط على تقييم لعرض نتيجتك
                        </p>
                      </>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    {!isLevelEvaluated && (
                      <button
                        type="button"
                        data-testid={`placement-eval-level-${level}`}
                        onClick={() => handleEvaluateLevel(level)}
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-[#16A34A] hover:bg-[#15803D] px-3.5 py-2 text-xs sm:text-sm font-extrabold text-white transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>Stufe {level} prüfen</span>
                      </button>
                    )}

                    <button
                      type="button"
                      data-testid={`placement-reset-level-${level}`}
                      onClick={() => handleResetLevel(level)}
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.06] hover:bg-white/12 hover:border-[#FBBF24]/50 px-3.5 py-2 text-xs sm:text-sm font-extrabold text-slate-100 transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <RotateCcw className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Stufe neu starten</span>
                    </button>
                  </div>
                </div>
              </section>
            );
          })}
        </div>

        {/* UNTERER AUSWERTUNGS-BLOCK */}
        <section
          aria-label="Test abschließen und auswerten"
          className="rounded-2xl border border-[#FBBF24]/35 bg-[#1E293B]/95 p-5 sm:p-6 shadow-[0_12px_32px_rgba(0,0,0,0.32)] flex flex-col sm:flex-row sm:items-center justify-between gap-4"
        >
          <div className="space-y-1">
            <h2 className="font-display text-lg sm:text-xl font-black text-white">
              Fertig mit dem Einstufungstest?
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 tabular-nums">
              Du hast aktuell{' '}
              <strong className="text-[#FBBF24]">
                {overallProgress.answeredCount} von {overallProgress.totalQuestions}
              </strong>{' '}
              Fragen beantwortet ({overallProgress.answeredPercent} %).
            </p>
            <p
              dir="rtl"
              lang="ar"
              className="text-xs sm:text-sm font-semibold text-[#FBBF24] text-left"
            >
              هل أنهيت الأسئلة؟ اضغط على «تقييم الاختبار» لمعرفة مستواك الموصى به فوراً.
            </p>
          </div>

          <button
            type="button"
            data-testid="placement-evaluate-bottom-btn"
            onClick={handleEvaluateAll}
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#16A34A] hover:bg-[#15803D] px-6 py-3 text-sm sm:text-base font-extrabold text-white shadow-[0_6px_22px_rgba(22,163,74,0.35)] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
          >
            <Award className="h-5 w-5 shrink-0" aria-hidden="true" />
            <span>Test auswerten</span>
          </button>
        </section>
      </div>

      {/* Verstecktes helles GoGermany DIN-A4-Briefpapier für "Ergebnis als PDF speichern" */}
      <PlacementDiagnosisA4PrintPortal
        evaluation={fullEvaluation}
        diagnosis={diagnosisReport}
      />
    </div>
  );
}
