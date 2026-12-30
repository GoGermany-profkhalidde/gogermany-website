import {
  ArrowLeft,
  Award,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Copy,
  FileText,
  GraduationCap,
  HelpCircle,
  MessageCircle,
  Mic,
  Play,
  Printer,
  RotateCcw,
  SkipForward,
  Star,
  UserPlus,
  Video,
  XCircle,
} from 'lucide-react';
import { Fragment, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { UserProfile } from '../../types/account';
import type {
  PlacementPdfAnswerMap,
  PlacementPdfQuestion,
} from '../../types/placementPdf';
import {
  GUEST_DIRECT_LINK_REGISTER_BTN_DE,
  PLACEMENT_RESULT_REGISTER_CTA_AR,
  PLACEMENT_RESULT_REGISTER_CTA_DE,
} from '../../utils/guestDirectLinkWelcomeLogic';
import {
  buildPlacementPdfVoiceWhatsAppHref,
  buildPlacementPdfWhatsAppHref,
  computePlacementPdfProgress,
  evaluatePlacementPdfTest,
  getQuestionsForPlacementMode,
  PLACEMENT_PDF_OPTION_LETTERS,
} from '../../utils/placementPdfEngine';
import {
  PLACEMENT_ORIENTATION_NOTICE,
  type PlacementSelfStudyTarget,
} from '../../utils/placementTestA1B2Logic';
import {
  copyDirectLinkToClipboard,
  getCurrentPlacementTestDirectUrl,
} from '../../utils/placementTestRouteLogic';
import { LOGO_SRC } from '../BrandLogo';
import { PlacementPdfBwPrintPortal } from './PlacementPdfBwPrintPortal';

interface HomePlacementTestViewProps {
  currentUser?: UserProfile | null;
  onOpenRegister?: () => void;
  onBack: () => void;
  onOpenLiveCourses: () => void;
  onOpenSelfStudy: () => void;
  onOpenSelfStudyModule?: (target: PlacementSelfStudyTarget) => void;
}

type ReviewFilterMode = 'mistakes' | 'all';

const LEVEL_BADGE_STYLES: Record<string, string> = {
  A1: 'border-[#FBBF24]/45 bg-[#FBBF24]/12 text-[#FBBF24]',
  A2: 'border-amber-400/45 bg-amber-500/12 text-amber-300',
  B1: 'border-emerald-400/45 bg-emerald-500/12 text-emerald-300',
  B2: 'border-sky-400/45 bg-sky-500/12 text-sky-300',
};

function renderPromptWithBlanks(
  text: string,
  selectedOptionText: string | undefined,
  state: 'neutral' | 'selected' | 'skipped' | 'correct' | 'wrong'
) {
  const parts = text.split(/_{3,}/);
  if (parts.length === 1) {
    return <span className="whitespace-pre-line">{text}</span>;
  }

  const blankValues =
    selectedOptionText && selectedOptionText.includes('...')
      ? selectedOptionText.split(/\s*\.{3}\s*/)
      : selectedOptionText
        ? [selectedOptionText]
        : [];

  const blankClass =
    state === 'correct'
      ? 'border-emerald-400 bg-emerald-500/20 text-emerald-200'
      : state === 'wrong'
        ? 'border-[#F87171] bg-[#EF4444]/20 text-red-200'
        : state === 'skipped'
          ? 'border-amber-400/70 bg-amber-500/15 text-amber-200'
          : state === 'selected'
            ? 'border-[#FBBF24] bg-[#FBBF24]/15 text-[#FBBF24]'
            : 'border-slate-500/70 bg-[#0B1120] text-slate-400';

  return parts.map((segment, idx) => {
    const filled =
      state === 'skipped'
        ? 'Übersprungen'
        : blankValues[idx] ?? blankValues[0] ?? '______';
    return (
      <Fragment key={idx}>
        <span className="whitespace-pre-line">{segment}</span>
        {idx < parts.length - 1 && (
          <span
            className={`mx-1 inline-block min-w-[72px] rounded-md border-b-2 px-2.5 py-0.5 text-center font-extrabold align-baseline transition-colors ${blankClass}`}
          >
            {filled}
          </span>
        )}
      </Fragment>
    );
  });
}

export function HomePlacementTestView({
  currentUser = null,
  onOpenRegister,
  onBack,
  onOpenLiveCourses,
  onOpenSelfStudy,
}: HomePlacementTestViewProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<PlacementPdfAnswerMap>({});
  const [isEvaluated, setIsEvaluated] = useState(false);
  const [reviewFilter, setReviewFilter] = useState<ReviewFilterMode>('mistakes');
  const [linkCopied, setLinkCopied] = useState(false);
  const [stageHighlighted, setStageHighlighted] = useState(false);

  const stageSectionRef = useRef<HTMLElement | null>(null);
  const resultSectionRef = useRef<HTMLDivElement | null>(null);
  const copyFeedbackTimerRef = useRef<number | null>(null);
  const highlightTimerRef = useRef<number | null>(null);
  const previousTitleRef = useRef<string | null>(null);

  const questions = useMemo(
    () => getQuestionsForPlacementMode('compact-a1-b2', false),
    []
  );

  const safeIndex =
    questions.length > 0 ? Math.min(currentIndex, questions.length - 1) : 0;
  const activeQuestion: PlacementPdfQuestion | undefined = questions[safeIndex];

  const progress = useMemo(
    () => computePlacementPdfProgress(questions, answers),
    [questions, answers]
  );

  const evaluation = useMemo(
    () =>
      isEvaluated
        ? evaluatePlacementPdfTest('compact-a1-b2', questions, answers, false)
        : null,
    [isEvaluated, questions, answers]
  );

  useEffect(() => {
    return () => {
      if (copyFeedbackTimerRef.current !== null) {
        window.clearTimeout(copyFeedbackTimerRef.current);
      }
      if (highlightTimerRef.current !== null) {
        window.clearTimeout(highlightTimerRef.current);
      }
    };
  }, []);

  const cleanupBwPrintMode = useCallback(() => {
    document.body.classList.remove('gg-printing-placement-bw');
    if (previousTitleRef.current !== null) {
      document.title = previousTitleRef.current;
      previousTitleRef.current = null;
    }
  }, []);

  useEffect(() => {
    const handleAfterPrint = () => {
      cleanupBwPrintMode();
    };
    window.addEventListener('afterprint', handleAfterPrint);
    return () => {
      window.removeEventListener('afterprint', handleAfterPrint);
      cleanupBwPrintMode();
    };
  }, [cleanupBwPrintMode]);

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

  const handleStartTest = useCallback(() => {
    // Springe zur ersten noch unbeantworteten Frage (oder Frage 1) und fokussiere die Bühne
    const firstOpenIndex = questions.findIndex((q) => answers[q.id] === undefined);
    if (firstOpenIndex >= 0) {
      setCurrentIndex(firstOpenIndex);
    }
    setStageHighlighted(true);
    if (highlightTimerRef.current !== null) {
      window.clearTimeout(highlightTimerRef.current);
    }
    highlightTimerRef.current = window.setTimeout(() => {
      setStageHighlighted(false);
      highlightTimerRef.current = null;
    }, 1100);

    stageSectionRef.current?.scrollIntoView({
      behavior: 'smooth',
      block: 'center',
    });
  }, [questions, answers]);

  const handleSelectOption = (questionId: string, optionIndex: 0 | 1 | 2 | 3) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: optionIndex,
    }));
  };

  const handleSkipQuestion = (questionId: string) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: 'skipped',
    }));
    if (safeIndex < questions.length - 1) {
      setCurrentIndex(safeIndex + 1);
    }
  };

  const handleEvaluate = () => {
    setIsEvaluated(true);
    setReviewFilter('mistakes');
    window.setTimeout(() => {
      resultSectionRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }, 45);
  };

  const handleRestart = () => {
    setAnswers({});
    setIsEvaluated(false);
    setCurrentIndex(0);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePrintBwPdf = useCallback(() => {
    if (!evaluation) return;
    if (previousTitleRef.current === null) {
      previousTitleRef.current = document.title;
    }
    document.title = `GoGermany_Einstufungstest_${evaluation.recommendedLevel}_gogermany.club`;
    document.body.classList.add('gg-printing-placement-bw');

    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        window.print();
      });
    });
  }, [evaluation]);

  const reviewItems = useMemo(() => {
    if (!evaluation) return [];
    if (reviewFilter === 'mistakes') {
      return evaluation.mistakes;
    }
    return questions.map((question, idx) => {
      const val = answers[question.id];
      const status: 'correct' | 'wrong' | 'skipped' | 'unanswered' =
        val === 'skipped'
          ? 'skipped'
          : typeof val === 'number'
            ? val === question.correctIndex
              ? 'correct'
              : 'wrong'
            : 'unanswered';
      return {
        questionNumber: idx + 1,
        question,
        userAnswer: val,
        status,
      };
    });
  }, [evaluation, reviewFilter, questions, answers]);

  const activeLevelBadgeStyle = activeQuestion
    ? LEVEL_BADGE_STYLES[activeQuestion.cefr] ?? LEVEL_BADGE_STYLES.A1
    : LEVEL_BADGE_STYLES.A1;

  return (
    <div data-testid="home-placement-test-view" className="w-full">
      {/* 1. FESTE OBERZEILE */}
      <div
        data-testid="placement-sticky-header"
        className="sticky top-0 z-20 border-b border-white/12 bg-[#0F172A]/95 backdrop-blur-md shadow-[0_8px_24px_rgba(0,0,0,0.35)]"
      >
        <div className="mx-auto max-w-5xl px-3 sm:px-6 py-2.5 sm:py-3">
          <div className="flex items-center justify-between gap-2 sm:gap-5">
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
                  Deutsch Einstufungstest
                </p>
              </div>
            </div>

            {/* Live-Fortschrittsbalken */}
            <div className="flex-1 min-w-0 max-w-sm space-y-1">
              <div className="flex items-center justify-between gap-2 text-[11px] sm:text-xs font-bold">
                <span
                  data-testid="placement-live-progress"
                  className="text-slate-100 tabular-nums truncate"
                >
                  <span className="text-[#FBBF24] font-extrabold">
                    {progress.progressPercent} %
                  </span>{' '}
                  ·{' '}
                  <span className="sm:hidden">
                    {progress.completedCount}/{progress.totalQuestions}
                  </span>
                  <span className="hidden sm:inline">
                    Bearbeitet: {progress.completedCount} von{' '}
                    {progress.totalQuestions}
                  </span>
                </span>
              </div>
              <div
                role="progressbar"
                aria-label="Testfortschritt"
                aria-valuenow={progress.progressPercent}
                aria-valuemin={0}
                aria-valuemax={100}
                className="h-1.5 sm:h-2 w-full overflow-hidden rounded-full bg-[#0B1120] border border-white/10"
              >
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#EF4444] via-[#FBBF24] to-[#22C55E] transition-all duration-200"
                  style={{ width: `${progress.progressPercent}%` }}
                />
              </div>
            </div>

            {/* Auswerten-Button */}
            <button
              type="button"
              data-testid="placement-evaluate-top-btn"
              onClick={handleEvaluate}
              className="inline-flex h-9 sm:h-10 items-center gap-1.5 rounded-xl bg-[#16A34A] hover:bg-[#15803D] px-3 sm:px-4 text-xs sm:text-sm font-extrabold text-white shadow-[0_4px_16px_rgba(22,163,74,0.32)] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
            >
              <Award className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Test auswerten</span>
            </button>
          </div>
        </div>
      </div>

      {/* HAUPTINHALT */}
      <div className="mx-auto max-w-5xl px-4 sm:px-6 pt-6 sm:pt-8 pb-16 space-y-6">
        {/* 2. EDLE KOPFKARTE MIT GOLD-AKZENTRAHMEN, PK/GOGERMANY-BRANDING & 3 KENNZAHLEN-KACHELN */}
        <section
          aria-label="Deutsch Einstufungstest Übersicht"
          className="relative overflow-hidden rounded-2xl border border-[#FBBF24]/35 bg-gradient-to-br from-[#162238] via-[#1B2942] to-[#0F172A] p-5 sm:p-7 shadow-[0_18px_44px_rgba(0,0,0,0.36)] space-y-6"
        >
          {/* Dezente Gold-Akzentlinie am oberen Rand */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#334155] via-[#EF4444] to-[#FBBF24]"
          />

          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
            {/* Links: PK / GoGermany Branding + Titel + Zweisprachiger Untertitel */}
            <div className="flex items-start gap-4 min-w-0">
              <div className="relative shrink-0">
                <img
                  src={LOGO_SRC}
                  alt="GoGermany · Prof. Khalid"
                  className="h-14 w-14 sm:h-16 sm:w-16 rounded-2xl object-cover border-2 border-[#FBBF24]/70 shadow-[0_6px_20px_rgba(251,191,36,0.22)]"
                />
                <span
                  aria-hidden="true"
                  className="absolute -bottom-1.5 -right-1.5 inline-flex h-6 min-w-[26px] items-center justify-center rounded-md border border-[#FBBF24]/80 bg-[#0B1120] px-1 text-[10px] font-black tracking-wider text-[#FBBF24] shadow-sm"
                >
                  PK
                </span>
              </div>

              <div className="space-y-1.5 min-w-0">
                <p className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#FBBF24]/90">
                  PK · GoGermany · gogermany.club
                </p>
                <h1
                  data-testid="placement-main-title"
                  className="font-display text-2xl sm:text-3xl font-black tracking-tight text-white leading-tight"
                >
                  Deutsch Einstufungstest
                </h1>
                <p
                  data-testid="placement-bilingual-subtitle"
                  className="text-xs sm:text-sm font-semibold text-slate-200 leading-relaxed"
                >
                  <span>A1–B2 · Kostenlos &amp; sofort · </span>
                  <span
                    dir="rtl"
                    lang="ar"
                    className="font-bold text-[#FBBF24] inline-block"
                  >
                    اختبار تحديد المستوى في اللغة الألمانية
                  </span>
                </p>
              </div>
            </div>

            {/* Rechts: Prominenter Primär-Button „Test starten“ + optional „Link kopieren“ */}
            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <button
                type="button"
                data-testid="placement-start-btn"
                onClick={handleStartTest}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[#FBBF24] hover:bg-[#F59E0B] px-5 text-sm font-extrabold text-[#0B1120] shadow-[0_8px_24px_rgba(251,191,36,0.3)] transition-all cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBBF24]"
              >
                <Play className="h-4 w-4 fill-current shrink-0" aria-hidden="true" />
                <span>
                  {progress.completedCount > 0 ? 'Test fortsetzen' : 'Test starten'}
                </span>
              </button>

              <button
                type="button"
                data-testid="placement-copy-link-btn"
                onClick={() => void handleCopyDirectLink()}
                aria-label="Direktlink zum Einstufungstest kopieren"
                className={`inline-flex h-11 items-center justify-center gap-1.5 rounded-xl border px-3.5 text-xs sm:text-sm font-extrabold transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBBF24] ${
                  linkCopied
                    ? 'border-emerald-400/60 bg-emerald-500/15 text-emerald-300'
                    : 'border-white/15 bg-[#0F172A]/85 hover:bg-[#162137] hover:border-[#FBBF24]/55 text-slate-100'
                }`}
              >
                {linkCopied ? (
                  <>
                    <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Link kopiert</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 shrink-0 text-[#FBBF24]" aria-hidden="true" />
                    <span>Link kopieren</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* 3 KLARE KENNZAHLEN-KACHELN STATT AUSWAHLBOXEN */}
          <div
            data-testid="placement-metrics-strip"
            className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1"
          >
            <div className="flex items-center gap-3.5 rounded-xl border border-white/10 bg-[#0F172A]/80 px-4 py-3.5">
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#FBBF24]/30 bg-[#FBBF24]/10 text-[#FBBF24]">
                <FileText className="h-5 w-5" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="font-display text-base font-black text-white leading-tight">
                  40 Fragen
                </p>
                <p className="text-xs font-medium text-slate-300 mt-0.5">
                  Grammatik &amp; Wortschatz
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3.5 rounded-xl border border-white/10 bg-[#0F172A]/80 px-4 py-3.5">
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-emerald-400/30 bg-emerald-500/10 text-emerald-300">
                <Clock className="h-5 w-5" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="font-display text-base font-black text-white leading-tight">
                  ca. 15 Min.
                </p>
                <p className="text-xs font-medium text-slate-300 mt-0.5">
                  Einzelansicht, Schritt für Schritt
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3.5 rounded-xl border border-white/10 bg-[#0F172A]/80 px-4 py-3.5">
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#F87171]/35 bg-[#EF4444]/10 text-[#F87171]">
                <GraduationCap className="h-5 w-5" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="font-display text-base font-black text-white leading-tight">
                  A1 – B2
                </p>
                <p className="text-xs font-medium text-slate-300 mt-0.5">
                  Sofortige Auswertung &amp; Empfehlung
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 3. AUSWERTUNG & EINSTUFUNG (NACH KLICK AUF "TEST AUSWERTEN") */}
        {isEvaluated && evaluation && (
          <div ref={resultSectionRef} className="scroll-mt-20 space-y-5">
            <section
              data-testid="placement-overall-result"
              aria-label="Auswertung Deutsch Einstufungstest"
              className="rounded-2xl border border-[#FBBF24]/50 bg-[#1E293B]/95 p-5 sm:p-7 shadow-[0_16px_42px_rgba(0,0,0,0.42)] space-y-6"
            >
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 border-b border-white/10 pb-5">
                <div className="space-y-1.5 min-w-0">
                  <p
                    data-testid="placement-entry-level-label"
                    className="text-xs font-extrabold tracking-wider text-[#FBBF24]"
                  >
                    Empfohlenes Niveau: {evaluation.recommendedBandLabelDe} · Deutsch Einstufungstest (A1–B2)
                  </p>
                  <h2 className="font-display text-2xl sm:text-3xl font-black tracking-tight text-white text-balance">
                    {evaluation.recommendedTitleDe}
                  </h2>
                  <p
                    dir="rtl"
                    lang="ar"
                    className="text-sm sm:text-base font-bold text-[#FBBF24] text-left"
                  >
                    {evaluation.recommendedTitleAr}
                  </p>
                </div>

                <div
                  data-testid="placement-total-score-card"
                  className="shrink-0 rounded-xl border border-white/12 bg-[#0F172A] px-5 py-3.5 text-center"
                >
                  <p className="font-display text-3xl font-black text-[#FBBF24] tabular-nums">
                    {evaluation.overallScorePercent} %
                  </p>
                  <p className="text-xs font-bold text-slate-200 tabular-nums mt-0.5">
                    {evaluation.totalCorrect} von {evaluation.totalQuestions} Punkten
                  </p>
                  <p className="text-[11px] font-semibold text-slate-400 tabular-nums mt-0.5">
                    Falsch: {evaluation.totalWrong} · Überspr.: {evaluation.skippedCount}
                  </p>
                </div>
              </div>

              <div
                data-testid="placement-level-bars"
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3"
              >
                {evaluation.bandStats.map((stat) => {
                  const isRecommended =
                    stat.bandKey === evaluation.recommendedBandLabelDe ||
                    stat.cefr === evaluation.recommendedLevel;
                  return (
                    <div
                      key={stat.bandKey}
                      data-testid={`placement-summary-${stat.bandKey}`}
                      className={`rounded-xl border p-4 space-y-2.5 ${
                        isRecommended
                          ? 'border-[#FBBF24] bg-[#0F172A] shadow-[0_0_20px_rgba(251,191,36,0.14)]'
                          : 'border-white/10 bg-[#0F172A]/80'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="min-w-0">
                          <p className="font-display text-sm sm:text-base font-black text-white truncate">
                            {stat.labelDe}
                          </p>
                          <p
                            dir="rtl"
                            lang="ar"
                            className="text-[11px] font-semibold text-slate-400 text-left"
                          >
                            {stat.labelAr}
                          </p>
                        </div>
                        <span
                          className={`text-sm font-black tabular-nums shrink-0 ${
                            stat.mastered ? 'text-emerald-400' : 'text-[#F87171]'
                          }`}
                        >
                          {stat.scorePercent} %
                        </span>
                      </div>

                      <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-800">
                        <div
                          className={`h-full rounded-full transition-all duration-300 ${
                            stat.mastered ? 'bg-emerald-400' : 'bg-[#EF4444]'
                          }`}
                          style={{ width: `${stat.scorePercent}%` }}
                        />
                      </div>

                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="font-semibold text-slate-300 tabular-nums">
                          {stat.correctCount} / {stat.total} richtig
                        </span>
                        <span
                          className={`inline-flex items-center gap-1 font-extrabold ${
                            stat.mastered
                              ? 'text-emerald-300'
                              : isRecommended
                                ? 'text-[#FBBF24]'
                                : 'text-slate-400'
                          }`}
                        >
                          {stat.mastered ? (
                            <>
                              <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                              <span>Sicher</span>
                            </>
                          ) : isRecommended ? (
                            <>
                              <Star
                                className="h-3.5 w-3.5 shrink-0 fill-[#FBBF24] text-[#FBBF24]"
                                aria-hidden="true"
                              />
                              <span>Empfohlen</span>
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

              <div className="rounded-xl border border-white/10 bg-[#0F172A]/80 p-4 sm:p-5 space-y-3">
                <p className="text-sm sm:text-[15px] leading-relaxed text-slate-100 font-medium">
                  {evaluation.summaryDe}
                </p>
                <p
                  dir="rtl"
                  lang="ar"
                  className="border-t border-white/10 pt-2.5 text-sm sm:text-[15px] leading-relaxed font-semibold text-[#FBBF24] text-right"
                >
                  {evaluation.summaryAr}
                </p>
                <div className="border-t border-white/10 pt-3 grid grid-cols-1 md:grid-cols-2 gap-3 text-xs sm:text-sm">
                  <div className="rounded-lg border border-emerald-400/25 bg-emerald-500/5 p-3 space-y-1.5">
                    <p className="font-bold text-emerald-300">
                      {evaluation.courseTipDe}
                    </p>
                    <p
                      dir="rtl"
                      lang="ar"
                      className="text-xs font-medium text-emerald-100/90 text-right"
                    >
                      {evaluation.courseTipAr}
                    </p>
                  </div>
                  <div className="rounded-lg border border-[#FBBF24]/25 bg-[#FBBF24]/5 p-3 space-y-1.5">
                    <p className="font-bold text-[#FBBF24]">
                      {evaluation.examTipDe}
                    </p>
                    <p
                      dir="rtl"
                      lang="ar"
                      className="text-xs font-medium text-amber-100/90 text-right"
                    >
                      {evaluation.examTipAr}
                    </p>
                  </div>
                </div>
              </div>

              {!currentUser && onOpenRegister && (
                <div
                  data-testid="placement-result-register-cta"
                  className="rounded-xl border border-[#FBBF24]/45 bg-gradient-to-r from-[#131F3A] via-[#172544] to-[#131F3A] p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="space-y-1.5 min-w-0">
                    <p className="text-sm sm:text-[15px] font-bold leading-relaxed text-white">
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
                    className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-xl bg-[#FBBF24] hover:bg-[#F59E0B] px-5 py-2.5 text-sm font-extrabold text-[#0B1120] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <UserPlus className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{GUEST_DIRECT_LINK_REGISTER_BTN_DE}</span>
                  </button>
                </div>
              )}

              <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 pt-1">
                <button
                  type="button"
                  data-testid="placement-print-bw-pdf-btn"
                  onClick={handlePrintBwPdf}
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-[#FBBF24] hover:bg-[#F59E0B] px-5 py-2.5 text-xs sm:text-sm font-extrabold text-[#0B1120] shadow-[0_6px_20px_rgba(251,191,36,0.28)] transition-colors cursor-pointer"
                >
                  <Printer className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Als PDF drucken (Schwarz-Weiß, tonerfreundlich)</span>
                </button>

                <button
                  type="button"
                  data-testid="placement-restart-all-btn"
                  onClick={handleRestart}
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-white/20 bg-[#0F172A] hover:bg-white/10 px-4 py-2.5 text-xs sm:text-sm font-extrabold text-white transition-colors cursor-pointer"
                >
                  <RotateCcw className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Neu starten</span>
                </button>

                <button
                  type="button"
                  data-testid="placement-book-live-course-btn"
                  onClick={onOpenLiveCourses}
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-[#FBBF24]/50 bg-[#FBBF24]/10 hover:bg-[#FBBF24]/20 px-4 py-2.5 text-xs sm:text-sm font-extrabold text-[#FBBF24] transition-colors cursor-pointer"
                >
                  <Video className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Live-Kurs buchen</span>
                </button>

                <button
                  type="button"
                  data-testid="placement-free-practice-btn"
                  onClick={onOpenSelfStudy}
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-emerald-400/45 bg-emerald-500/15 hover:bg-emerald-500/25 px-4 py-2.5 text-xs sm:text-sm font-extrabold text-emerald-100 transition-colors cursor-pointer"
                >
                  <BookOpen className="h-4 w-4 shrink-0 text-emerald-300" aria-hidden="true" />
                  <span>Kostenlos üben</span>
                </button>

                <a
                  href={buildPlacementPdfWhatsAppHref(evaluation)}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="placement-whatsapp-result-btn"
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-[#16A34A] hover:bg-[#15803D] px-4 py-2.5 text-xs sm:text-sm font-extrabold text-white transition-colors"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Ergebnis per WhatsApp senden</span>
                </a>
              </div>
            </section>

            {/* FEHLERÜBERSICHT MIT ERKLÄRUNG (DE + AR) */}
            <section
              data-testid="placement-mistakes-review"
              aria-label="Fehlerübersicht mit Erklärung Deutsch und Arabisch"
              className="scroll-mt-20 rounded-2xl border border-white/12 bg-[#1E293B]/95 p-5 sm:p-7 shadow-[0_12px_32px_rgba(0,0,0,0.34)] space-y-4"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
                <div>
                  <h3 className="font-display text-lg sm:text-xl font-black text-white">
                    Fehlerübersicht mit Erklärung (DE + AR)
                  </h3>
                  <p
                    dir="rtl"
                    lang="ar"
                    className="text-xs sm:text-sm font-bold text-[#FBBF24] text-left"
                  >
                    مراجعة الأخطاء والأسئلة المتخطّاة مع الشرح بالألمانية والعربية
                  </p>
                </div>

                <div className="inline-flex items-center gap-1.5 rounded-xl border border-white/12 bg-[#0F172A] p-1 self-start sm:self-auto">
                  <button
                    type="button"
                    data-testid="placement-review-filter-mistakes"
                    onClick={() => setReviewFilter('mistakes')}
                    className={`rounded-lg px-3 py-1.5 text-xs font-extrabold transition-colors cursor-pointer ${
                      reviewFilter === 'mistakes'
                        ? 'bg-[#EF4444] text-white'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    Fehler &amp; Übersprungen ({evaluation.mistakes.length})
                  </button>
                  <button
                    type="button"
                    data-testid="placement-review-filter-all"
                    onClick={() => setReviewFilter('all')}
                    className={`rounded-lg px-3 py-1.5 text-xs font-extrabold transition-colors cursor-pointer ${
                      reviewFilter === 'all'
                        ? 'bg-[#FBBF24] text-[#0B1120]'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    Alle Lösungen ({evaluation.totalQuestions})
                  </button>
                </div>
              </div>

              {reviewItems.length === 0 ? (
                <div className="rounded-xl border border-emerald-400/40 bg-emerald-500/10 p-5 text-center space-y-1.5">
                  <p className="text-base font-extrabold text-emerald-300">
                    Perfekt! 0 Fehler in diesem Test.
                  </p>
                  <p dir="rtl" lang="ar" className="text-sm font-bold text-emerald-200">
                    ممتاز! لا توجد أي أخطاء في هذا الاختبار.
                  </p>
                </div>
              ) : (
                <div className="space-y-3 max-h-[620px] overflow-y-auto pr-1">
                  {reviewItems.map((item) => {
                    const correctLetter =
                      PLACEMENT_PDF_OPTION_LETTERS[item.question.correctIndex];
                    const correctText =
                      item.question.options[item.question.correctIndex];
                    const isCorrect = item.status === 'correct';
                    const isWrong = item.status === 'wrong';
                    const isSkipped = item.status === 'skipped';

                    return (
                      <article
                        key={item.question.id}
                        data-testid={`placement-review-item-${item.questionNumber}`}
                        className={`rounded-xl border p-4 space-y-2 text-xs sm:text-sm ${
                          isCorrect
                            ? 'border-emerald-400/40 bg-emerald-500/10'
                            : isWrong
                              ? 'border-[#F87171]/50 bg-[#EF4444]/10'
                              : 'border-amber-400/35 bg-[#0F172A]/85'
                        }`}
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-extrabold text-[#FBBF24] tabular-nums">
                            #{item.questionNumber} · {item.question.subBand} ·{' '}
                            {item.question.category}
                          </span>
                          <span
                            className={`inline-flex items-center gap-1 font-extrabold ${
                              isCorrect
                                ? 'text-emerald-300'
                                : isWrong
                                  ? 'text-[#FCA5A5]'
                                  : 'text-amber-300'
                            }`}
                          >
                            {isCorrect ? (
                              <>
                                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                                <span>Richtig</span>
                              </>
                            ) : isWrong ? (
                              <>
                                <XCircle className="h-3.5 w-3.5" aria-hidden="true" />
                                <span>Falsch</span>
                              </>
                            ) : isSkipped ? (
                              <>
                                <SkipForward className="h-3.5 w-3.5" aria-hidden="true" />
                                <span>Übersprungen</span>
                              </>
                            ) : (
                              <span>Offen</span>
                            )}
                          </span>
                        </div>

                        <p className="font-bold text-white leading-snug whitespace-pre-line">
                          {item.question.promptDe}
                        </p>

                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs">
                          <span className="text-slate-300">
                            Richtige Lösung:{' '}
                            <strong className="text-emerald-300">
                              {correctLetter}) {correctText}
                            </strong>
                          </span>
                          {isWrong && typeof item.userAnswer === 'number' && (
                            <span className="text-slate-300">
                              Deine Wahl:{' '}
                              <strong className="text-[#FCA5A5]">
                                {PLACEMENT_PDF_OPTION_LETTERS[item.userAnswer]}){' '}
                                {item.question.options[item.userAnswer]}
                              </strong>
                            </span>
                          )}
                          {isSkipped && (
                            <span className="text-amber-300 font-semibold">
                              Als „Weiß ich nicht“ markiert
                            </span>
                          )}
                        </div>

                        <div className="rounded-lg border border-white/10 bg-[#0B1120]/80 p-3 space-y-1.5">
                          <p className="text-xs sm:text-sm text-slate-100 leading-relaxed">
                            <strong className="text-[#FBBF24]">DE:</strong>{' '}
                            {item.question.explanationDe}
                          </p>
                          <p
                            dir="rtl"
                            lang="ar"
                            className="border-t border-white/10 pt-1.5 text-xs sm:text-sm font-medium text-[#FBBF24]/95 text-right leading-relaxed"
                          >
                            {item.question.explanationAr}
                          </p>
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}
            </section>

            {/* ZWEISPRACHIGER ORIENTIERUNGS-HINWEIS + SPRACHNACHRICHT AN PROF. KHALID */}
            <aside
              data-testid="placement-orientation-voice-box"
              aria-label="Hinweis zur ersten Orientierung und Sprachnachricht"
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
                  href={buildPlacementPdfVoiceWhatsAppHref(evaluation)}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="placement-voice-whatsapp-btn"
                  className="inline-flex min-h-[46px] items-center justify-center gap-2.5 rounded-xl bg-[#16A34A] hover:bg-[#15803D] px-5 py-3 text-xs sm:text-sm font-extrabold text-white transition-colors"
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

        {/* 4. FRAGE-BÜHNE (1 FRAGE PRO KARTE, SCHLANKER FORTSCHRITTSBALKEN + STUFEN-BADGE) */}
        {activeQuestion && (
          <section
            ref={stageSectionRef}
            data-testid="placement-step-runner"
            aria-label="Aktuelle Einstufungsfrage"
            className="scroll-mt-20 space-y-4"
          >
            {(() => {
              const val = answers[activeQuestion.id];
              const isSkipped = val === 'skipped';
              const selectedIdx = typeof val === 'number' ? val : undefined;
              const isCorrect =
                isEvaluated && selectedIdx === activeQuestion.correctIndex;

              const blankState = isSkipped
                ? 'skipped'
                : typeof selectedIdx !== 'number'
                  ? 'neutral'
                  : !isEvaluated
                    ? 'selected'
                    : isCorrect
                      ? 'correct'
                      : 'wrong';

              return (
                <article
                  data-testid="placement-active-question-card"
                  className={`rounded-2xl border bg-[#1E293B]/95 p-6 sm:p-8 shadow-[0_16px_40px_rgba(0,0,0,0.36)] space-y-6 transition-all duration-300 ${
                    stageHighlighted
                      ? 'border-[#FBBF24] ring-2 ring-[#FBBF24]/30'
                      : 'border-white/14'
                  }`}
                >
                  {/* Kopf in der Karte: Frage X/40 + dezentes Stufen-Badge + schlanker Fortschrittsbalken */}
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2.5">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span
                          data-testid="placement-question-counter"
                          className="font-display text-sm sm:text-base font-black text-white tabular-nums"
                        >
                          Frage {safeIndex + 1}{' '}
                          <span className="text-slate-400 font-bold">
                            / {questions.length}
                          </span>
                        </span>

                        <span
                          data-testid="placement-current-level-badge"
                          className={`inline-flex items-center rounded-lg border px-2.5 py-0.5 text-xs font-extrabold tracking-wide ${activeLevelBadgeStyle}`}
                        >
                          Stufe {activeQuestion.cefr}
                        </span>

                        <span className="text-xs font-semibold text-slate-400">
                          {activeQuestion.category}
                        </span>
                      </div>

                      <div className="flex items-center gap-2 text-xs font-bold tabular-nums">
                        {isSkipped && (
                          <span className="inline-flex items-center gap-1 text-amber-300">
                            <SkipForward className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Übersprungen</span>
                          </span>
                        )}
                        <span className="text-slate-400">
                          {progress.completedCount}/{progress.totalQuestions} bearbeitet
                        </span>
                      </div>
                    </div>

                    {/* Schlanker Fortschrittsbalken oben in der Fragekarte */}
                    <div
                      data-testid="placement-card-progress-bar"
                      className="h-1.5 w-full overflow-hidden rounded-full bg-[#0B1120] border border-white/8"
                    >
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-[#EF4444] via-[#FBBF24] to-[#22C55E] transition-all duration-300"
                        style={{
                          width: `${Math.max(
                            progress.progressPercent,
                            Math.round(((safeIndex + 1) / questions.length) * 100)
                          )}%`,
                        }}
                      />
                    </div>
                  </div>

                  {/* Großzügige Aufgabenstellung */}
                  <div className="rounded-xl border border-white/8 bg-[#0F172A]/55 px-5 py-5 sm:px-6 sm:py-6">
                    <p className="text-base sm:text-xl font-bold leading-relaxed text-white">
                      {renderPromptWithBlanks(
                        activeQuestion.promptDe,
                        typeof selectedIdx === 'number'
                          ? activeQuestion.options[selectedIdx]
                          : undefined,
                        blankState
                      )}
                    </p>
                  </div>

                  {/* 4 klare A/B/C/D-Buttons */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {activeQuestion.options.map((opt, optIdx) => {
                      const typedIdx = optIdx as 0 | 1 | 2 | 3;
                      const isChosen = selectedIdx === typedIdx;
                      const isSolution =
                        activeQuestion.correctIndex === typedIdx;

                      let btnStyle =
                        'border-white/12 bg-[#0F172A]/90 text-slate-100 hover:border-[#FBBF24]/60 hover:bg-[#162238]';

                      if (!isEvaluated) {
                        if (isChosen) {
                          btnStyle =
                            'border-[#FBBF24] bg-[#FBBF24]/15 text-white shadow-[0_6px_18px_rgba(251,191,36,0.18)]';
                        }
                      } else if (isSolution) {
                        btnStyle =
                          'border-emerald-400 bg-emerald-500/20 text-emerald-100';
                      } else if (isChosen && !isSolution) {
                        btnStyle =
                          'border-[#F87171] bg-[#EF4444]/20 text-red-100';
                      }

                      return (
                        <button
                          key={optIdx}
                          type="button"
                          data-testid={`placement-step-option-${typedIdx}`}
                          onClick={() =>
                            handleSelectOption(activeQuestion.id, typedIdx)
                          }
                          className={`flex min-h-[58px] items-center gap-3.5 rounded-xl border px-4 py-3.5 text-left text-sm sm:text-base font-bold transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBBF24] ${btnStyle}`}
                        >
                          <span
                            className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-xs font-black ${
                              isChosen
                                ? 'bg-[#FBBF24] text-[#0B1120]'
                                : 'bg-white/10 text-slate-200'
                            }`}
                          >
                            {PLACEMENT_PDF_OPTION_LETTERS[typedIdx]}
                          </span>
                          <span className="leading-snug">{opt}</span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Direkte Erklärung nach Auswertung */}
                  {isEvaluated && (
                    <div className="rounded-xl border border-white/10 bg-[#0B1120]/90 p-4 space-y-1.5 text-xs sm:text-sm">
                      <p className="text-slate-100 leading-relaxed">
                        <strong className="text-[#FBBF24]">Erklärung:</strong>{' '}
                        {activeQuestion.explanationDe}
                      </p>
                      <p
                        dir="rtl"
                        lang="ar"
                        className="text-[#FBBF24]/95 font-medium text-right leading-relaxed"
                      >
                        {activeQuestion.explanationAr}
                      </p>
                    </div>
                  )}

                  {/* Navigation: Zurück | Weiß ich nicht | Weiter / Auswerten */}
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-4 border-t border-white/10">
                    <button
                      type="button"
                      data-testid="placement-prev-btn"
                      disabled={safeIndex === 0}
                      onClick={() =>
                        setCurrentIndex((prev) => Math.max(0, prev - 1))
                      }
                      className="inline-flex h-11 items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-[#0F172A] hover:bg-white/10 disabled:opacity-40 disabled:cursor-not-allowed px-4 text-xs sm:text-sm font-extrabold text-slate-100 transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Zurück</span>
                    </button>

                    <button
                      type="button"
                      data-testid="placement-skip-btn"
                      onClick={() => handleSkipQuestion(activeQuestion.id)}
                      className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-amber-400/45 bg-amber-500/10 hover:bg-amber-500/20 px-4 text-xs sm:text-sm font-extrabold text-amber-200 transition-colors cursor-pointer"
                    >
                      <HelpCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Weiß ich nicht</span>
                    </button>

                    {safeIndex < questions.length - 1 ? (
                      <button
                        type="button"
                        data-testid="placement-next-btn"
                        onClick={() =>
                          setCurrentIndex((prev) =>
                            Math.min(questions.length - 1, prev + 1)
                          )
                        }
                        className="inline-flex h-11 items-center justify-center gap-1.5 rounded-xl bg-[#FBBF24] hover:bg-[#F59E0B] px-5 text-xs sm:text-sm font-extrabold text-[#0B1120] shadow-[0_6px_18px_rgba(251,191,36,0.25)] transition-colors cursor-pointer"
                      >
                        <span>Weiter</span>
                        <ChevronRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                      </button>
                    ) : (
                      <button
                        type="button"
                        data-testid="placement-finish-step-btn"
                        onClick={handleEvaluate}
                        className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[#16A34A] hover:bg-[#15803D] px-5 text-xs sm:text-sm font-extrabold text-white shadow-[0_6px_18px_rgba(22,163,74,0.3)] transition-colors cursor-pointer"
                      >
                        <Award className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>Test auswerten</span>
                      </button>
                    )}
                  </div>
                </article>
              );
            })()}

            {/* Dezente 1–40 Fortschritts-Navigation */}
            <div className="rounded-2xl border border-white/10 bg-[#1E293B]/65 p-4 space-y-2.5">
              <div className="flex items-center justify-between text-xs font-bold text-slate-300">
                <span>Fragen 1 – 40 (A1 · A2 · B1 · B2)</span>
                <span className="tabular-nums text-slate-400">
                  Beantwortet: {progress.answeredCount} · Übersprungen:{' '}
                  {progress.skippedCount}
                </span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {questions.map((q, idx) => {
                  const val = answers[q.id];
                  const isCurrent = idx === safeIndex;
                  const isSkipped = val === 'skipped';
                  const isAnswered = typeof val === 'number';
                  const isRight =
                    isEvaluated && isAnswered && val === q.correctIndex;
                  const isWrong =
                    isEvaluated && isAnswered && val !== q.correctIndex;

                  let dotClass =
                    'border-white/10 bg-[#0F172A] text-slate-400 hover:border-white/30';
                  if (isCurrent) {
                    dotClass =
                      'border-[#FBBF24] bg-[#FBBF24] text-[#0B1120] font-black';
                  } else if (isRight) {
                    dotClass =
                      'border-emerald-400/60 bg-emerald-500/20 text-emerald-200';
                  } else if (isWrong) {
                    dotClass =
                      'border-[#F87171]/60 bg-[#EF4444]/20 text-red-200';
                  } else if (isSkipped) {
                    dotClass =
                      'border-amber-400/50 bg-amber-500/15 text-amber-200';
                  } else if (isAnswered) {
                    dotClass =
                      'border-[#FBBF24]/50 bg-[#FBBF24]/15 text-[#FBBF24]';
                  }

                  return (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() => setCurrentIndex(idx)}
                      aria-label={`Zu Frage ${idx + 1} springen`}
                      className={`h-7 min-w-[30px] rounded-md border px-1.5 text-[11px] font-bold tabular-nums transition-colors cursor-pointer ${dotClass}`}
                    >
                      {idx + 1}
                    </button>
                  );
                })}
              </div>
            </div>
          </section>
        )}
      </div>

      {/* Verstecktes Schwarz-Weiß A4-Druckportal */}
      <PlacementPdfBwPrintPortal evaluation={evaluation} />
    </div>
  );
}
