import {
  ArrowLeft,
  Award,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  Copy,
  HelpCircle,
  Layers,
  List,
  MessageCircle,
  Mic,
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
  PlacementTestModeId,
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
  PLACEMENT_PDF_MODE_META,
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
import { PlacementPdfBwPrintPortal } from './PlacementPdfBwPrintPortal';

interface HomePlacementTestViewProps {
  currentUser?: UserProfile | null;
  onOpenRegister?: () => void;
  onBack: () => void;
  onOpenLiveCourses: () => void;
  onOpenSelfStudy: () => void;
  onOpenSelfStudyModule?: (target: PlacementSelfStudyTarget) => void;
}

type QuestionDisplayMode = 'step' | 'list';
type ReviewFilterMode = 'mistakes' | 'all';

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
            className={`mx-1 inline-block min-w-[68px] rounded-md border-b-2 px-2 py-0.5 text-center font-extrabold align-baseline transition-colors ${blankClass}`}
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
  const [mode, setMode] = useState<PlacementTestModeId>('compact-a1-b2');
  const [includeC1Block, setIncludeC1Block] = useState(false);
  const [displayMode, setDisplayMode] = useState<QuestionDisplayMode>('step');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answersByMode, setAnswersByMode] = useState<
    Record<PlacementTestModeId, PlacementPdfAnswerMap>
  >({
    'compact-a1-b2': {},
    'full-schneider': {},
    'full-sicher': {},
  });
  const [evaluatedModes, setEvaluatedModes] = useState<
    Record<PlacementTestModeId, boolean>
  >({
    'compact-a1-b2': false,
    'full-schneider': false,
    'full-sicher': false,
  });
  const [reviewFilter, setReviewFilter] = useState<ReviewFilterMode>('mistakes');
  const [linkCopied, setLinkCopied] = useState(false);

  const resultSectionRef = useRef<HTMLDivElement | null>(null);
  const copyFeedbackTimerRef = useRef<number | null>(null);
  const previousTitleRef = useRef<string | null>(null);

  const activeQuestions = useMemo(
    () => getQuestionsForPlacementMode(mode, includeC1Block),
    [mode, includeC1Block]
  );

  const activeAnswers = answersByMode[mode];
  const isEvaluated = evaluatedModes[mode];

  // Ensure currentIndex stays in bounds when toggling C1 block or switching modes
  const safeIndex =
    activeQuestions.length > 0
      ? Math.min(currentIndex, activeQuestions.length - 1)
      : 0;
  const activeQuestion: PlacementPdfQuestion | undefined =
    activeQuestions[safeIndex];

  const progress = useMemo(
    () => computePlacementPdfProgress(activeQuestions, activeAnswers),
    [activeQuestions, activeAnswers]
  );

  const evaluation = useMemo(
    () =>
      isEvaluated
        ? evaluatePlacementPdfTest(
            mode,
            activeQuestions,
            activeAnswers,
            includeC1Block
          )
        : null,
    [isEvaluated, mode, activeQuestions, activeAnswers, includeC1Block]
  );

  // Band jump sections (first question index per subBand/cefr)
  const bandJumpEntries = useMemo(() => {
    const seen = new Map<
      string,
      { key: string; label: string; firstIndex: number; count: number; done: number }
    >();
    activeQuestions.forEach((q, idx) => {
      const key = mode === 'full-sicher' ? q.subBand : q.cefr;
      const existing = seen.get(key);
      const val = activeAnswers[q.id];
      const isDone = val === 'skipped' || typeof val === 'number';
      if (!existing) {
        seen.set(key, {
          key,
          label: key,
          firstIndex: idx,
          count: 1,
          done: isDone ? 1 : 0,
        });
      } else {
        existing.count += 1;
        if (isDone) existing.done += 1;
      }
    });
    return Array.from(seen.values());
  }, [activeQuestions, activeAnswers, mode]);

  useEffect(() => {
    return () => {
      if (copyFeedbackTimerRef.current !== null) {
        window.clearTimeout(copyFeedbackTimerRef.current);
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

  const handleSwitchMode = (nextMode: PlacementTestModeId) => {
    setMode(nextMode);
    setCurrentIndex(0);
    if (nextMode !== 'compact-a1-b2') {
      setDisplayMode('step');
    }
  };

  const handleSelectOption = (questionId: string, optionIndex: 0 | 1 | 2 | 3) => {
    setAnswersByMode((prev) => ({
      ...prev,
      [mode]: {
        ...prev[mode],
        [questionId]: optionIndex,
      },
    }));
  };

  const handleSkipQuestion = (questionId: string, advanceIfStep: boolean) => {
    setAnswersByMode((prev) => ({
      ...prev,
      [mode]: {
        ...prev[mode],
        [questionId]: 'skipped',
      },
    }));
    if (advanceIfStep && safeIndex < activeQuestions.length - 1) {
      setCurrentIndex(safeIndex + 1);
    }
  };

  const handleEvaluate = () => {
    setEvaluatedModes((prev) => ({
      ...prev,
      [mode]: true,
    }));
    setReviewFilter('mistakes');
    window.setTimeout(() => {
      resultSectionRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }, 45);
  };

  const handleRestartCurrentMode = () => {
    setAnswersByMode((prev) => ({
      ...prev,
      [mode]: {},
    }));
    setEvaluatedModes((prev) => ({
      ...prev,
      [mode]: false,
    }));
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

  const activeModeMeta = PLACEMENT_PDF_MODE_META[mode];
  const isFullPdfMode = mode === 'full-schneider' || mode === 'full-sicher';

  const currentBandKey = activeQuestion
    ? mode === 'full-sicher'
      ? activeQuestion.subBand
      : activeQuestion.cefr
    : '';

  const reviewItems = useMemo(() => {
    if (!evaluation) return [];
    if (reviewFilter === 'mistakes') {
      return evaluation.mistakes;
    }
    return activeQuestions.map((question, idx) => {
      const val = activeAnswers[question.id];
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
  }, [evaluation, reviewFilter, activeQuestions, activeAnswers]);

  return (
    <div data-testid="home-placement-test-view" className="w-full">
      {/* 1. STICKY HEADER */}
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
                  Einstufungstest Deutsch (A1–C2)
                </p>
              </div>
            </div>

            {/* Live-Fortschritt */}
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
                    {progress.skippedCount > 0
                      ? ` (${progress.skippedCount} überspr.)`
                      : ''}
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
      <div className="mx-auto max-w-5xl px-4 sm:px-6 pt-6 sm:pt-8 pb-16 space-y-6 sm:space-y-8">
        {/* 2. KOPFBEREICH + MODUS-AUSWAHL (MODUS A / MODUS B) */}
        <section
          aria-label="Übersicht Einstufungstest Deutsch A1–C2"
          className="rounded-2xl border border-white/12 bg-[#1E293B]/90 p-5 sm:p-7 shadow-[0_12px_32px_rgba(0,0,0,0.3)] space-y-5"
        >
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
            <div className="flex items-start gap-3.5 min-w-0">
              <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#0F172A] text-[#F87171] border border-[#F87171]/35">
                <ClipboardCheck className="h-6 w-6" aria-hidden="true" />
              </span>
              <div className="space-y-1.5 min-w-0">
                <h1 className="font-display text-2xl sm:text-3xl font-black tracking-tight text-white">
                  Einstufungstest Deutsch{' '}
                  <span className="whitespace-nowrap">(A1–B2/C1)</span>{' '}
                  <span className="text-[#FBBF24] whitespace-nowrap">· gogermany.club</span>
                </h1>
                <p
                  dir="rtl"
                  lang="ar"
                  className="text-sm sm:text-base font-bold text-[#FBBF24] text-left"
                >
                  اختبار تحديد المستوى الشامل في اللغة الألمانية (A1–C2) مجاناً وبشكل محلي 100%
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:items-end gap-2.5 shrink-0">
              <div className="text-xs font-semibold text-slate-300 sm:text-right space-y-0.5 tabular-nums">
                <p className="text-white font-extrabold">
                  100 % lokal · Keine KI-Pflicht
                </p>
                <p>Schneider (1–150) &amp; Sicher! (1–75)</p>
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

          {/* MODUS A & MODUS B KARTEN */}
          <div
            data-testid="placement-mode-switcher"
            className="grid grid-cols-1 md:grid-cols-2 gap-3.5"
          >
            {/* Modus A */}
            <button
              type="button"
              data-testid="placement-mode-compact-btn"
              onClick={() => handleSwitchMode('compact-a1-b2')}
              className={`rounded-xl border p-4 text-left transition-all cursor-pointer space-y-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBBF24] ${
                mode === 'compact-a1-b2'
                  ? 'border-[#FBBF24] bg-[#0F172A] shadow-[0_6px_22px_rgba(251,191,36,0.16)]'
                  : 'border-white/12 bg-[#0F172A]/65 hover:border-[#FBBF24]/45'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-extrabold tracking-wide text-[#FBBF24]">
                  MODUS A · SCHNELLTEST
                </span>
                <span className="text-xs font-extrabold text-emerald-300 tabular-nums">
                  {includeC1Block ? '50 Fragen (A1–C1)' : '40 Fragen (A1–B2)'}
                </span>
              </div>
              <p className="font-display text-base sm:text-lg font-black text-white">
                Kompakt A1–B2 (40 Fragen)
              </p>
              <p className="text-xs text-slate-300 leading-relaxed">
                Kuratiert aus <strong className="text-slate-100">Schneider</strong> (A1/A2/B1) &amp;{' '}
                <strong className="text-slate-100">Sicher! Hueber</strong> (B1+/B2.1/B2.2) — ideal für schnelle Online-Einstufung.
              </p>
              <p
                dir="rtl"
                lang="ar"
                className="text-xs font-semibold text-[#FBBF24]/90 text-right"
              >
                اختبار سريع منسّق (A1–B2) + خيار إضافة قسم C1
              </p>
            </button>

            {/* Modus B */}
            <button
              type="button"
              data-testid="placement-mode-full-btn"
              onClick={() =>
                handleSwitchMode(
                  isFullPdfMode ? mode : 'full-schneider'
                )
              }
              className={`rounded-xl border p-4 text-left transition-all cursor-pointer space-y-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBBF24] ${
                isFullPdfMode
                  ? 'border-[#FBBF24] bg-[#0F172A] shadow-[0_6px_22px_rgba(251,191,36,0.16)]'
                  : 'border-white/12 bg-[#0F172A]/65 hover:border-[#FBBF24]/45'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-extrabold tracking-wide text-[#F87171]">
                  MODUS B · ORIGINAL-VOLLTEST
                </span>
                <span className="text-xs font-extrabold text-slate-200 tabular-nums">
                  150 oder 75 Fragen
                </span>
              </div>
              <p className="font-display text-base sm:text-lg font-black text-white">
                Volltest aus den PDFs
              </p>
              <p className="text-xs text-slate-300 leading-relaxed">
                Umschaltbar zwischen <strong className="text-slate-100">Schneider (1–150 · A1–C2)</strong> und{' '}
                <strong className="text-slate-100">Sicher! Hueber (1–75 · B1+–C1.1)</strong> mit Überspringen &amp; Zurück/Weiter.
              </p>
              <p
                dir="rtl"
                lang="ar"
                className="text-xs font-semibold text-[#FBBF24]/90 text-right"
              >
                الاختبار الكامل الأصلي من الملفين مع زر التخطي والتنقل
              </p>
            </button>
          </div>

          {/* MODUS-SPEZIFISCHE OPTIONEN (C1-Block Toggle für Modus A | Schneider/Sicher Umschalter für Modus B) */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-white/10">
            {mode === 'compact-a1-b2' ? (
              <label
                data-testid="placement-c1-toggle-label"
                className="inline-flex items-center gap-2.5 rounded-xl border border-white/12 bg-[#0F172A]/90 px-3.5 py-2.5 cursor-pointer hover:border-[#FBBF24]/50 transition-colors"
              >
                <input
                  type="checkbox"
                  data-testid="placement-c1-toggle"
                  checked={includeC1Block}
                  onChange={(e) => {
                    setIncludeC1Block(e.target.checked);
                    setCurrentIndex(0);
                  }}
                  className="h-4 w-4 accent-[#FBBF24] cursor-pointer"
                />
                <span className="text-xs sm:text-sm font-bold text-slate-100">
                  Optionalen C1-Block einschließen (+10 Fragen · gesamt 50)
                </span>
              </label>
            ) : (
              <div
                data-testid="placement-full-source-switcher"
                className="inline-flex flex-wrap items-center gap-2"
              >
                <button
                  type="button"
                  data-testid="placement-source-schneider-btn"
                  onClick={() => handleSwitchMode('full-schneider')}
                  className={`inline-flex h-10 items-center gap-2 rounded-xl border px-3.5 text-xs sm:text-sm font-extrabold transition-colors cursor-pointer ${
                    mode === 'full-schneider'
                      ? 'border-[#FBBF24] bg-[#FBBF24]/15 text-[#FBBF24]'
                      : 'border-white/12 bg-[#0F172A] text-slate-300 hover:text-white'
                  }`}
                >
                  <span>Schneider (1–150 · A1–C2)</span>
                </button>
                <button
                  type="button"
                  data-testid="placement-source-sicher-btn"
                  onClick={() => handleSwitchMode('full-sicher')}
                  className={`inline-flex h-10 items-center gap-2 rounded-xl border px-3.5 text-xs sm:text-sm font-extrabold transition-colors cursor-pointer ${
                    mode === 'full-sicher'
                      ? 'border-[#FBBF24] bg-[#FBBF24]/15 text-[#FBBF24]'
                      : 'border-white/12 bg-[#0F172A] text-slate-300 hover:text-white'
                  }`}
                >
                  <span>Sicher! Hueber (1–75 · B1+–C1.1)</span>
                </button>
              </div>
            )}

            {/* Ansicht umschalten: Schritt-für-Schritt vs Alle Fragen */}
            <div className="inline-flex items-center gap-1.5 rounded-xl border border-white/12 bg-[#0F172A] p-1 self-start sm:self-auto">
              <button
                type="button"
                data-testid="placement-view-step-btn"
                onClick={() => setDisplayMode('step')}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-extrabold transition-colors cursor-pointer ${
                  displayMode === 'step'
                    ? 'bg-[#FBBF24] text-[#0B1120]'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Einzelansicht</span>
              </button>
              <button
                type="button"
                data-testid="placement-view-list-btn"
                onClick={() => setDisplayMode('list')}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-extrabold transition-colors cursor-pointer ${
                  displayMode === 'list'
                    ? 'bg-[#FBBF24] text-[#0B1120]'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                <List className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Alle Fragen</span>
              </button>
            </div>
          </div>

          {/* Stufen-Sprungleiste */}
          <nav
            data-testid="placement-band-jump-bar"
            aria-label="Zu Stufe springen"
            className="flex flex-wrap items-center gap-2 pt-1"
          >
            {bandJumpEntries.map((entry) => {
              const isActive = currentBandKey === entry.key && displayMode === 'step';
              return (
                <button
                  key={entry.key}
                  type="button"
                  data-testid={`placement-jump-band-${entry.key}`}
                  onClick={() => {
                    setCurrentIndex(entry.firstIndex);
                    if (displayMode === 'list') {
                      document
                        .getElementById(`placement-q-card-${entry.firstIndex}`)
                        ?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    }
                  }}
                  className={`inline-flex items-center gap-2 rounded-xl border px-3 py-1.5 text-xs font-extrabold transition-colors cursor-pointer tabular-nums ${
                    isActive
                      ? 'border-[#FBBF24] bg-[#FBBF24]/15 text-[#FBBF24]'
                      : 'border-white/12 bg-[#0F172A]/80 text-slate-200 hover:border-[#FBBF24]/45'
                  }`}
                >
                  <span>{entry.label}</span>
                  <span className="text-[11px] text-slate-400">
                    {entry.done}/{entry.count}
                  </span>
                </button>
              );
            })}
          </nav>
        </section>

        {/* 3. AUSWERTUNG & EINSTUFUNG (NACH KLICK AUF "TEST AUSWERTEN") */}
        {isEvaluated && evaluation && (
          <div ref={resultSectionRef} className="scroll-mt-20 space-y-5">
            <section
              data-testid="placement-overall-result"
              aria-label="Auswertung Einstufungstest"
              className="rounded-2xl border border-[#FBBF24]/50 bg-[#1E293B]/95 p-5 sm:p-7 shadow-[0_16px_42px_rgba(0,0,0,0.42)] space-y-6"
            >
              {/* Kopf: Niveau-Empfehlung & Gesamtpunkte */}
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 border-b border-white/10 pb-5">
                <div className="space-y-1.5 min-w-0">
                  <p
                    data-testid="placement-entry-level-label"
                    className="text-xs font-extrabold tracking-wider text-[#FBBF24]"
                  >
                    Empfohlenes Niveau: {evaluation.recommendedBandLabelDe} · {evaluation.modeTitleDe} · gogermany.club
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

              {/* Balken pro Stufe */}
              <div
                data-testid="placement-level-bars"
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3"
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
                          {mode === 'full-sicher' ? ' (Ziel ≥ 20)' : ''}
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

              {/* Zweisprachige Zusammenfassung + gogermany.club Kurs- & Prüfungs-Tipp */}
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

              {/* Gast-Registrierung CTA */}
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

              {/* Aktionsbuttons: PDF (Schwarz-Weiß), Neu starten, Live-Kurs, Selbstlernen, WhatsApp */}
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
                  onClick={handleRestartCurrentMode}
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
                    Alle Fragen ({evaluation.totalQuestions})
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
                              Als „Weiß ich nicht / Überspringen“ markiert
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

        {/* 4. FRAGENBEREICH: EINZELANSICHT (SCHRITT-FÜR-SCHRITT) ODER LISTENANSICHT */}
        {displayMode === 'step' && activeQuestion ? (
          <section
            data-testid="placement-step-runner"
            aria-label="Aktuelle Einstufungsfrage"
            className="space-y-4"
          >
            {(() => {
              const val = activeAnswers[activeQuestion.id];
              const isSkipped = val === 'skipped';
              const selectedIdx = typeof val === 'number' ? val : undefined;
              const isCorrect =
                isEvaluated && selectedIdx === activeQuestion.correctIndex;
              const isWrong =
                isEvaluated &&
                typeof selectedIdx === 'number' &&
                selectedIdx !== activeQuestion.correctIndex;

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
                  className="rounded-2xl border border-white/14 bg-[#1E293B]/92 p-5 sm:p-7 shadow-[0_14px_34px_rgba(0,0,0,0.34)] space-y-5"
                >
                  {/* Meta-Zeile */}
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs border-b border-white/10 pb-3.5">
                    <div className="flex flex-wrap items-center gap-2 text-slate-300">
                      <span
                        data-testid="placement-question-counter"
                        className="font-display text-sm sm:text-base font-black text-[#FBBF24] tabular-nums"
                      >
                        Frage {safeIndex + 1} / {activeQuestions.length}
                      </span>
                      <span aria-hidden="true" className="text-slate-500">
                        ·
                      </span>
                      <span className="font-extrabold text-white">
                        Stufe {activeQuestion.subBand}
                      </span>
                      <span aria-hidden="true" className="text-slate-500">
                        ·
                      </span>
                      <span className="font-semibold text-slate-300">
                        {activeQuestion.category}
                      </span>
                      <span aria-hidden="true" className="text-slate-500">
                        ·
                      </span>
                      <span className="text-slate-400">
                        {activeQuestion.source === 'schneider'
                          ? `Schneider #${activeQuestion.sourceNumber}`
                          : `Sicher! #${activeQuestion.sourceNumber}`}
                      </span>
                    </div>

                    {isSkipped && (
                      <span className="inline-flex items-center gap-1 font-extrabold text-amber-300">
                        <SkipForward className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Übersprungen</span>
                      </span>
                    )}
                  </div>

                  {/* Fragetext */}
                  <p className="text-base sm:text-lg font-bold leading-relaxed text-white">
                    {renderPromptWithBlanks(
                      activeQuestion.promptDe,
                      typeof selectedIdx === 'number'
                        ? activeQuestion.options[selectedIdx]
                        : undefined,
                      blankState
                    )}
                  </p>

                  {/* 4 Antwortoptionen A–D */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {activeQuestion.options.map((opt, optIdx) => {
                      const typedIdx = optIdx as 0 | 1 | 2 | 3;
                      const isChosen = selectedIdx === typedIdx;
                      const isSolution =
                        activeQuestion.correctIndex === typedIdx;

                      let btnStyle =
                        'border-white/12 bg-[#0F172A]/90 text-slate-100 hover:border-[#FBBF24]/55 hover:bg-[#162137]';

                      if (!isEvaluated) {
                        if (isChosen) {
                          btnStyle =
                            'border-[#FBBF24] bg-[#FBBF24]/15 text-white shadow-[0_4px_16px_rgba(251,191,36,0.16)]';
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
                          className={`flex min-h-[52px] items-center gap-3 rounded-xl border px-4 py-3 text-left text-sm font-bold transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBBF24] ${btnStyle}`}
                        >
                          <span
                            className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-black ${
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

                  {/* Navigation: Zurück | Weiß ich nicht / Überspringen | Weiter / Auswerten */}
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5 pt-3 border-t border-white/10">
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
                      onClick={() =>
                        handleSkipQuestion(activeQuestion.id, true)
                      }
                      className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-amber-400/45 bg-amber-500/10 hover:bg-amber-500/20 px-4 text-xs sm:text-sm font-extrabold text-amber-200 transition-colors cursor-pointer"
                    >
                      <HelpCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Weiß ich nicht / Überspringen</span>
                    </button>

                    {safeIndex < activeQuestions.length - 1 ? (
                      <button
                        type="button"
                        data-testid="placement-next-btn"
                        onClick={() =>
                          setCurrentIndex((prev) =>
                            Math.min(activeQuestions.length - 1, prev + 1)
                          )
                        }
                        className="inline-flex h-11 items-center justify-center gap-1.5 rounded-xl bg-[#FBBF24] hover:bg-[#F59E0B] px-5 text-xs sm:text-sm font-extrabold text-[#0B1120] transition-colors cursor-pointer"
                      >
                        <span>Weiter</span>
                        <ChevronRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                      </button>
                    ) : (
                      <button
                        type="button"
                        data-testid="placement-finish-step-btn"
                        onClick={handleEvaluate}
                        className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[#16A34A] hover:bg-[#15803D] px-5 text-xs sm:text-sm font-extrabold text-white transition-colors cursor-pointer"
                      >
                        <Award className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>Test auswerten</span>
                      </button>
                    )}
                  </div>
                </article>
              );
            })()}

            {/* Kompakte Aufgaben-Nummern-Leiste zum schnellen Springen */}
            <div className="rounded-2xl border border-white/10 bg-[#1E293B]/75 p-4 space-y-2.5">
              <div className="flex items-center justify-between text-xs font-bold text-slate-300">
                <span>
                  Direktauswahl ({activeModeMeta.shortLabelDe} · {activeQuestions.length} Aufgaben)
                </span>
                <span className="tabular-nums text-slate-400">
                  Beantwortet: {progress.answeredCount} · Übersprungen: {progress.skippedCount}
                </span>
              </div>
              <div className="flex flex-wrap gap-1.5 max-h-36 overflow-y-auto pr-1">
                {activeQuestions.map((q, idx) => {
                  const val = activeAnswers[q.id];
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
        ) : (
          /* LISTENANSICHT: ALLE FRAGEN UNTEREINANDER */
          <section
            data-testid="placement-list-runner"
            aria-label="Alle Fragen des Einstufungstests"
            className="space-y-3.5"
          >
            {activeQuestions.map((question, idx) => {
              const val = activeAnswers[question.id];
              const isSkipped = val === 'skipped';
              const selectedIdx = typeof val === 'number' ? val : undefined;
              const isCorrect =
                isEvaluated && selectedIdx === question.correctIndex;
              const isWrong =
                isEvaluated &&
                typeof selectedIdx === 'number' &&
                selectedIdx !== question.correctIndex;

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
                  key={question.id}
                  id={`placement-q-card-${idx}`}
                  data-testid={`placement-list-question-${idx + 1}`}
                  className={`rounded-xl border p-4 sm:p-5 space-y-3.5 bg-[#1E293B]/88 transition-colors ${
                    !isEvaluated
                      ? isSkipped
                        ? 'border-amber-400/40'
                        : typeof selectedIdx === 'number'
                          ? 'border-[#FBBF24]/40'
                          : 'border-white/10'
                      : isCorrect
                        ? 'border-emerald-400/55'
                        : isWrong
                          ? 'border-[#F87171]/60'
                          : 'border-amber-400/40'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <div className="flex items-center gap-2 text-slate-300">
                      <span className="font-display text-sm font-black text-[#FBBF24] tabular-nums">
                        #{idx + 1} / {activeQuestions.length}
                      </span>
                      <span aria-hidden="true" className="text-slate-500">
                        ·
                      </span>
                      <span className="font-extrabold text-white">
                        {question.subBand}
                      </span>
                      <span aria-hidden="true" className="text-slate-500">
                        ·
                      </span>
                      <span className="text-slate-400">{question.category}</span>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleSkipQuestion(question.id, false)}
                      className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-[11px] font-bold transition-colors cursor-pointer ${
                        isSkipped
                          ? 'border-amber-400 bg-amber-500/20 text-amber-200'
                          : 'border-white/12 bg-[#0F172A] text-slate-300 hover:border-amber-400/50 hover:text-amber-200'
                      }`}
                    >
                      <SkipForward className="h-3 w-3" aria-hidden="true" />
                      <span>Weiß ich nicht / Überspringen</span>
                    </button>
                  </div>

                  <p className="text-sm sm:text-base font-bold leading-relaxed text-white">
                    {renderPromptWithBlanks(
                      question.promptDe,
                      typeof selectedIdx === 'number'
                        ? question.options[selectedIdx]
                        : undefined,
                      blankState
                    )}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {question.options.map((opt, optIdx) => {
                      const typedIdx = optIdx as 0 | 1 | 2 | 3;
                      const isChosen = selectedIdx === typedIdx;
                      const isSolution = question.correctIndex === typedIdx;

                      let btnStyle =
                        'border-white/12 bg-[#0F172A]/85 text-slate-100 hover:border-[#FBBF24]/50';
                      if (!isEvaluated && isChosen) {
                        btnStyle =
                          'border-[#FBBF24] bg-[#FBBF24]/15 text-white';
                      } else if (isEvaluated && isSolution) {
                        btnStyle =
                          'border-emerald-400 bg-emerald-500/20 text-emerald-100';
                      } else if (isEvaluated && isChosen && !isSolution) {
                        btnStyle =
                          'border-[#F87171] bg-[#EF4444]/20 text-red-100';
                      }

                      return (
                        <button
                          key={optIdx}
                          type="button"
                          onClick={() =>
                            handleSelectOption(question.id, typedIdx)
                          }
                          className={`flex min-h-[46px] items-center gap-2.5 rounded-xl border px-3.5 py-2.5 text-left text-xs sm:text-sm font-bold transition-colors cursor-pointer ${btnStyle}`}
                        >
                          <span
                            className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-[11px] font-black ${
                              isChosen
                                ? 'bg-[#FBBF24] text-[#0B1120]'
                                : 'bg-white/10 text-slate-200'
                            }`}
                          >
                            {PLACEMENT_PDF_OPTION_LETTERS[typedIdx]}
                          </span>
                          <span>{opt}</span>
                        </button>
                      );
                    })}
                  </div>

                  {isEvaluated && (
                    <div className="rounded-lg border border-white/10 bg-[#0B1120]/85 p-3 space-y-1 text-xs">
                      <p className="text-slate-100">
                        <strong className="text-[#FBBF24]">DE:</strong>{' '}
                        {question.explanationDe}
                      </p>
                      <p
                        dir="rtl"
                        lang="ar"
                        className="text-[#FBBF24]/95 font-medium text-right"
                      >
                        {question.explanationAr}
                      </p>
                    </div>
                  )}
                </article>
              );
            })}

            {/* Unterer Auswerten-Button */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 rounded-2xl border border-white/12 bg-[#1E293B]/95 p-5">
              <div className="text-xs sm:text-sm text-slate-200">
                <strong className="text-white">
                  {progress.completedCount} von {progress.totalQuestions}
                </strong>{' '}
                Fragen bearbeitet — du kannst den Test jederzeit auswerten.
              </div>
              <button
                type="button"
                data-testid="placement-evaluate-bottom-btn"
                onClick={handleEvaluate}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[#16A34A] hover:bg-[#15803D] px-6 text-sm font-extrabold text-white shadow-[0_6px_18px_rgba(22,163,74,0.3)] transition-colors cursor-pointer"
              >
                <Award className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Test jetzt auswerten</span>
              </button>
            </div>
          </section>
        )}
      </div>

      {/* Verstecktes Schwarz-Weiß A4-Druckportal */}
      <PlacementPdfBwPrintPortal evaluation={evaluation} />
    </div>
  );
}
