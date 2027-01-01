import {
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ClipboardCheck,
  Clock,
  FileCheck2,
  FileText,
  Headphones,
  Mic,
  Pause,
  PenLine,
  Play,
  Printer,
  RefreshCw,
  RotateCcw,
  Sparkles,
  Square,
  Volume2,
  X,
  XCircle,
} from 'lucide-react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import type {
  OesdB1CompletionRecord,
  OesdB1GeneratedWorksheet,
  OesdB1ModuleId,
  OesdB1TopicCard,
} from '../../types/oesdB1Library';
import { checkOesdB1AnswerMatch } from '../../utils/oesdB1LibraryLogic';
import { getLocalOesdB1WorksheetSync } from '../../utils/oesdB1WorksheetClient';

interface OesdB1WorksheetModalProps {
  card: OesdB1TopicCard;
  onClose: () => void;
  onMarkCompleted?: (
    moduleId: OesdB1ModuleId,
    topicId: string,
    record: OesdB1CompletionRecord
  ) => void;
}

type SheetViewTab = 'interactive' | 'solutions' | 'complete';

function renderModuleIcon(module: OesdB1ModuleId) {
  switch (module) {
    case 'lesen':
      return <BookOpen className="h-4 w-4" aria-hidden="true" />;
    case 'hoeren':
      return <Headphones className="h-4 w-4" aria-hidden="true" />;
    case 'schreiben':
      return <PenLine className="h-4 w-4" aria-hidden="true" />;
    case 'sprechen':
      return <Mic className="h-4 w-4" aria-hidden="true" />;
  }
}

export function OesdB1WorksheetModal({
  card,
  onClose,
  onMarkCompleted,
}: OesdB1WorksheetModalProps) {
  const buildRequest = useCallback(
    (seedSuffix: number) => ({
      module: card.module,
      part: card.part,
      topicId: card.id,
      topicTitleDe: card.titleDe,
      topicTitleAr: card.titleAr,
      categoryDe: card.categoryDe,
      focusDe: card.focusDe,
      taskFormatDe: card.taskFormatDe,
      variantSeed: seedSuffix === 1 ? 'initial' : `v${seedSuffix}`,
    }),
    [card]
  );

  const initialWorksheet = useMemo(
    () => getLocalOesdB1WorksheetSync(buildRequest(1), { forceRefresh: false }),
    [buildRequest]
  );

  const [worksheet, setWorksheet] = useState<OesdB1GeneratedWorksheet>(initialWorksheet);
  const [viewTab, setViewTab] = useState<SheetViewTab>('interactive');
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, string>>({});
  const [showEvaluation, setShowEvaluation] = useState(false);
  const [variantCounter, setVariantCounter] = useState(1);

  // Local Audio-Player (Web Speech API) & Collapsible Transkript-Fallback state for Hören
  const [audioStatus, setAudioStatus] = useState<'idle' | 'playing' | 'paused'>('idle');
  const [playbackRate, setPlaybackRate] = useState<0.85 | 1.0>(1.0);
  const [showTranscriptFallback, setShowTranscriptFallback] = useState(false);
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

  const isSpeechSupported =
    typeof window !== 'undefined' &&
    'speechSynthesis' in window &&
    typeof window.SpeechSynthesisUtterance !== 'undefined';

  const stopLocalAudio = useCallback(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // Ignore browser speech synthesis cancel errors
      }
    }
    utteranceRef.current = null;
    setAudioStatus('idle');
  }, []);

  const listeningScriptText = useMemo(() => {
    if (worksheet.solutionSheet.audioTranscript?.trim()) {
      return worksheet.solutionSheet.audioTranscript.trim();
    }
    return worksheet.passages
      .map((p) => `${p.title ? `${p.title}. ` : ''}${p.body}`)
      .join('\n\n')
      .trim();
  }, [worksheet]);

  const handleTogglePlayAudio = useCallback(() => {
    if (!isSpeechSupported || !listeningScriptText) return;
    const synth = window.speechSynthesis;

    if (audioStatus === 'playing') {
      try {
        synth.pause();
        setAudioStatus('paused');
      } catch {
        stopLocalAudio();
      }
      return;
    }

    if (audioStatus === 'paused') {
      try {
        synth.resume();
        setAudioStatus('playing');
      } catch {
        stopLocalAudio();
      }
      return;
    }

    try {
      synth.cancel();
      const utterance = new window.SpeechSynthesisUtterance(listeningScriptText);
      utterance.lang = 'de-DE';
      utterance.rate = playbackRate;
      const voices = synth.getVoices?.() ?? [];
      const germanVoice =
        voices.find((v) => v.lang.toLowerCase().startsWith('de-at')) ??
        voices.find((v) => v.lang.toLowerCase().startsWith('de-de')) ??
        voices.find((v) => v.lang.toLowerCase().startsWith('de'));
      if (germanVoice) {
        utterance.voice = germanVoice;
      }
      utterance.onend = () => {
        utteranceRef.current = null;
        setAudioStatus('idle');
      };
      utterance.onerror = () => {
        utteranceRef.current = null;
        setAudioStatus('idle');
      };
      utteranceRef.current = utterance;
      setAudioStatus('playing');
      synth.speak(utterance);
    } catch {
      stopLocalAudio();
    }
  }, [audioStatus, isSpeechSupported, listeningScriptText, playbackRate, stopLocalAudio]);

  const handleChangePlaybackRate = useCallback(
    (nextRate: 0.85 | 1.0) => {
      if (nextRate === playbackRate) return;
      stopLocalAudio();
      setPlaybackRate(nextRate);
    },
    [playbackRate, stopLocalAudio]
  );

  useEffect(() => {
    stopLocalAudio();
    setWorksheet(initialWorksheet);
    setSelectedAnswers({});
    setShowEvaluation(false);
    setShowTranscriptFallback(false);
    setViewTab('interactive');
    setVariantCounter(1);
  }, [initialWorksheet, stopLocalAudio]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        stopLocalAudio();
        onClose();
      }
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      stopLocalAudio();
      document.body.style.overflow = prevOverflow;
      document.body.classList.remove('gg-printing-oesd-b1-worksheet');
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [onClose, stopLocalAudio]);

  const solutionByNumber = useMemo(() => {
    const map = new Map<
      number,
      OesdB1GeneratedWorksheet['solutionSheet']['answers'][number]
    >();
    if (!worksheet) return map;
    for (const ans of worksheet.solutionSheet.answers) {
      map.set(ans.number, ans);
    }
    return map;
  }, [worksheet]);

  const gradableTasks = useMemo(
    () => (worksheet ? worksheet.tasks.filter((t) => t.options.length > 0) : []),
    [worksheet]
  );

  const evaluationStats = useMemo(() => {
    if (!worksheet) {
      return { answeredCount: 0, correctCount: 0, totalCount: 0, percent: 0 };
    }
    const totalCount = gradableTasks.length > 0 ? gradableTasks.length : worksheet.tasks.length;
    let answeredCount = 0;
    let correctCount = 0;

    if (gradableTasks.length > 0) {
      for (const task of gradableTasks) {
        const picked = selectedAnswers[task.number];
        if (picked) {
          answeredCount += 1;
          const sol = solutionByNumber.get(task.number);
          if (sol && checkOesdB1AnswerMatch(picked, sol.correctAnswer, task.taskType)) {
            correctCount += 1;
          }
        }
      }
    } else {
      answeredCount = totalCount;
      correctCount = totalCount;
    }

    const percent = totalCount > 0 ? Math.round((correctCount / totalCount) * 100) : 0;
    return { answeredCount, correctCount, totalCount, percent };
  }, [worksheet, gradableTasks, selectedAnswers, solutionByNumber]);

  const handleSelectOption = (taskNumber: number, option: string) => {
    setSelectedAnswers((prev) => ({ ...prev, [taskNumber]: option }));
  };

  const handleShowEvaluation = () => {
    setShowEvaluation(true);
    if (worksheet && onMarkCompleted) {
      onMarkCompleted(card.module, card.id, {
        completedAtIso: new Date().toISOString(),
        correctCount: evaluationStats.correctCount,
        totalCount: evaluationStats.totalCount,
        percent: evaluationStats.percent,
      });
    }
  };

  const handleResetAnswers = () => {
    setSelectedAnswers({});
    setShowEvaluation(false);
  };

  const handlePrintBlackAndWhite = () => {
    const previousTab = viewTab;
    setViewTab('complete');
    document.body.classList.add('gg-printing-oesd-b1-worksheet');

    const cleanup = () => {
      document.body.classList.remove('gg-printing-oesd-b1-worksheet');
      window.removeEventListener('afterprint', cleanup);
      if (previousTab !== 'complete') {
        setViewTab(previousTab);
      }
    };
    window.addEventListener('afterprint', cleanup);

    window.setTimeout(() => {
      window.print();
      window.setTimeout(() => {
        document.body.classList.remove('gg-printing-oesd-b1-worksheet');
      }, 1000);
    }, 80);
  };

  const handleRegenerate = () => {
    stopLocalAudio();
    const next = (variantCounter % 3) + 1;
    setVariantCounter(next);
    const nextWorksheet = getLocalOesdB1WorksheetSync(buildRequest(next), { forceRefresh: true });
    setWorksheet(nextWorksheet);
    setSelectedAnswers({});
    setShowEvaluation(false);
    setShowTranscriptFallback(false);
    setViewTab('interactive');
  };

  const formattedDate = new Intl.DateTimeFormat('de-DE', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  }).format(new Date());

  const showWorksheetSection = viewTab === 'interactive' || viewTab === 'complete';
  const showSolutionSection =
    viewTab === 'solutions' || viewTab === 'complete' || showEvaluation;

  const modalContent = (
    <div
      id="gg-oesd-b1-worksheet-print-root"
      data-testid="oesd-b1-worksheet-modal"
      role="dialog"
      aria-modal="true"
      aria-label={`ÖSD ZB1 Übung: ${card.titleDe}`}
      className="fixed inset-0 z-[120] bg-slate-900/75 overflow-y-auto print:static print:inset-auto print:bg-white print:overflow-visible"
    >
      <style>{`
        .gg-oesd-print-watermark {
          display: none;
        }
        @media print {
          @page {
            size: A4 portrait;
            margin: 13mm 14mm;
          }
          body.gg-printing-oesd-b1-worksheet > *:not(#gg-oesd-b1-worksheet-print-root) {
            display: none !important;
          }
          body.gg-printing-oesd-b1-worksheet,
          body.gg-printing-oesd-b1-worksheet html {
            background: #ffffff !important;
            color: #000000 !important;
            overflow: visible !important;
          }
          #gg-oesd-b1-worksheet-print-root {
            position: static !important;
            inset: auto !important;
            background: #ffffff !important;
            padding: 0 !important;
            overflow: visible !important;
            filter: grayscale(100%) contrast(1.08) !important;
            -webkit-print-color-adjust: exact;
            print-color-adjust: exact;
          }
          #gg-oesd-b1-worksheet-print-root * {
            color: #000000 !important;
            border-color: #222222 !important;
            background-color: transparent !important;
            box-shadow: none !important;
          }
          .gg-oesd-print-watermark {
            display: flex !important;
            position: fixed;
            inset: 0;
            align-items: center;
            justify-content: center;
            pointer-events: none;
            z-index: 0;
          }
          .gg-oesd-print-watermark-text {
            font-size: 46pt;
            font-weight: 800;
            letter-spacing: 0.14em;
            color: rgba(0, 0, 0, 0.065) !important;
            transform: rotate(-32deg);
            text-transform: uppercase;
            white-space: nowrap;
            user-select: none;
          }
          .gg-oesd-print-page {
            position: relative;
            z-index: 1;
            box-shadow: none !important;
            border: none !important;
            border-radius: 0 !important;
            padding: 0 !important;
            margin: 0 !important;
            max-width: none !important;
          }
          .gg-oesd-solution-page-break {
            break-before: page !important;
            page-break-before: always !important;
            margin-top: 0 !important;
          }
          .gg-oesd-avoid-break {
            break-inside: avoid !important;
            page-break-inside: avoid !important;
          }
        }
      `}</style>

      {/* Subtle Print-Only GoGermany Watermark */}
      <div className="gg-oesd-print-watermark" aria-hidden="true">
        <span className="gg-oesd-print-watermark-text">GoGermany.club</span>
      </div>

      {/* Sticky Screen-Only Control Bar */}
      <div className="sticky top-0 z-20 border-b border-slate-200 bg-[#0F2B5B] text-white shadow-md print:hidden">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/12 text-[#FDE68A] border border-[#D4AF37]/40">
              {renderModuleIcon(card.module)}
            </span>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-[#FDE68A]">
                <span>Trainings-Set · Stil ÖSD B1</span>
                <span>·</span>
                <span>
                  {card.displayCode
                    ? `${card.partLabelDe} · ${card.displayCode}`
                    : `${card.partLabelDe} · Nr. ${card.partIndex}`}
                </span>
                <span>·</span>
                <span>{card.taskFormatDe}</span>
              </div>
              <h2 className="font-display text-sm sm:text-base font-extrabold text-white truncate">
                {card.displayCode ? `${card.displayCode} ${card.titleDe}` : card.titleDe}
              </h2>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {worksheet && (
              <>
                <div
                  role="tablist"
                  aria-label="Ansicht wählen"
                  className="inline-flex items-center rounded-xl bg-white/10 p-1 border border-white/15"
                >
                  {(
                    [
                      { id: 'interactive' as const, label: 'Übung' },
                      { id: 'solutions' as const, label: 'Lösungsblatt' },
                      { id: 'complete' as const, label: 'Komplett' },
                    ] as const
                  ).map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={viewTab === tab.id}
                      data-testid={`oesd-ws-tab-${tab.id}`}
                      onClick={() => setViewTab(tab.id)}
                      className={`px-2.5 py-1.5 rounded-lg text-xs font-extrabold transition-colors cursor-pointer ${
                        viewTab === tab.id
                          ? 'bg-[#D4AF37] text-[#0F2B5B]'
                          : 'text-white/85 hover:text-white hover:bg-white/10'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  data-testid="oesd-ws-regenerate-btn"
                  onClick={handleRegenerate}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-white/25 bg-white/10 hover:bg-white/20 px-3 py-2 text-xs font-extrabold text-white transition-colors cursor-pointer"
                >
                  <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Neue Variante</span>
                </button>

                <button
                  type="button"
                  data-testid="oesd-ws-print-bw-btn"
                  onClick={handlePrintBlackAndWhite}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#D4AF37] hover:bg-[#EAB308] text-[#0F2B5B] px-3.5 py-2 text-xs font-extrabold shadow-xs transition-colors cursor-pointer"
                >
                  <Printer className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Lösungsblatt (PDF-Druckansicht in Schwarz-Weiß)</span>
                </button>
              </>
            )}

            <button
              type="button"
              data-testid="oesd-ws-close-btn"
              onClick={onClose}
              aria-label="Übungsfenster schließen"
              className="inline-flex items-center justify-center h-9 w-9 rounded-xl border border-white/20 bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="max-w-4xl mx-auto px-3 sm:px-6 py-6 sm:py-8 print:p-0 print:max-w-none">
        {worksheet && (
          <div className="space-y-6 print:space-y-0">

            {/* ==================== PAGE 1+: AUFGABENBLATT (INTERAKTIV + DRUCKBAR) ==================== */}
            {showWorksheetSection && (
              <article
                data-testid="oesd-ws-student-sheet"
                className="gg-oesd-print-page rounded-2xl border border-slate-200 bg-white shadow-xl p-6 sm:p-10 text-slate-900 space-y-6"
              >
                {/* DIN-A4 Official GoGermany × ÖSD ZB1 Header */}
                <header className="border-b-2 border-[#0F2B5B] pb-4 space-y-3">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="space-y-1">
                      <div className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-widest text-[#9A6F00]">
                        <Sparkles className="h-3.5 w-3.5 print:hidden" aria-hidden="true" />
                        <span>GoGermany.club · Prüfungsnahes Trainings-Set im Stil des ÖSD-Zertifikats B1</span>
                      </div>
                      <h1 className="font-display text-xl sm:text-2xl font-extrabold text-[#0F2B5B] leading-tight">
                        {worksheet.examStandard} — {worksheet.moduleLabelDe} ({worksheet.partLabelDe})
                      </h1>
                      <p className="text-sm font-bold text-slate-700">
                        {card.displayCode
                          ? `${card.displayCode} · ${worksheet.topicTitleDe}`
                          : `${card.partLabelDe} · Nr. ${card.partIndex}: ${worksheet.topicTitleDe}`}
                      </p>
                      <p dir="rtl" lang="ar" className="text-xs font-semibold text-[#9A6F00] text-left">
                        {worksheet.topicTitleAr}
                      </p>
                    </div>

                    <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-2.5 text-xs space-y-1 min-w-[200px]">
                      <div className="flex items-center justify-between gap-3">
                        <span className="font-semibold text-slate-500 flex items-center gap-1">
                          <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                          Richtzeit:
                        </span>
                        <span className="font-extrabold text-[#0F2B5B]">
                          ca. {worksheet.durationMinutes} Min.
                        </span>
                      </div>
                      <div className="flex items-center justify-between gap-3">
                        <span className="font-semibold text-slate-500">Aufgaben:</span>
                        <span className="font-extrabold text-[#0F2B5B]">
                          {worksheet.tasks.length} Aufgaben ({worksheet.maxPoints} Pkt.)
                        </span>
                      </div>
                      <div className="flex items-center justify-between gap-3">
                        <span className="font-semibold text-slate-500">Format:</span>
                        <span className="font-bold text-slate-700 text-right">
                          {card.taskFormatDe}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Print-ready Name / Datum / Ergebnis line */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 text-xs text-slate-700">
                    <div className="flex items-end gap-2">
                      <span className="font-bold shrink-0">Name:</span>
                      <span className="flex-1 border-b border-slate-400 h-4" />
                    </div>
                    <div className="flex items-end gap-2">
                      <span className="font-bold shrink-0">Datum:</span>
                      <span className="flex-1 border-b border-slate-400 text-center text-[11px] text-slate-500">
                        {formattedDate}
                      </span>
                    </div>
                    <div className="flex items-end gap-2">
                      <span className="font-bold shrink-0">Punkte:</span>
                      <span className="flex-1 border-b border-slate-400 text-right text-[11px] text-slate-500">
                        _____ / {worksheet.maxPoints}
                      </span>
                    </div>
                  </div>
                </header>

                {/* Task Instructions DE + AR */}
                <section className="rounded-xl border border-[#0F2B5B]/15 bg-[#F8FAFC] p-4 space-y-1.5">
                  <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#0F2B5B]">
                    <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Aufgabenstellung</span>
                  </div>
                  <p className="text-sm font-semibold text-slate-800 leading-relaxed">
                    {worksheet.instructionsDe}
                  </p>
                  <p dir="rtl" lang="ar" className="text-xs font-semibold text-slate-600 leading-relaxed">
                    {worksheet.instructionsAr}
                  </p>
                </section>

                {/* Stimulus / Texts / Anzeigen / Lesermeinungen */}
                <section className="space-y-4">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h2 className="font-display text-base sm:text-lg font-extrabold text-[#0F2B5B]">
                      {worksheet.stimulusHeading}
                    </h2>
                    {worksheet.contextNoteDe && (
                      <span className="text-xs font-semibold text-slate-500">
                        {worksheet.contextNoteDe}
                      </span>
                    )}
                  </div>

                  {worksheet.passages.length > 0 && (
                    <div
                      className={
                        worksheet.passages.length >= 4
                          ? 'grid grid-cols-1 md:grid-cols-2 gap-3.5'
                          : 'space-y-3.5'
                      }
                    >
                      {worksheet.passages.map((passage, idx) => (
                        <div
                          key={`${passage.label}-${idx}`}
                          className="gg-oesd-avoid-break rounded-xl border border-slate-200 bg-white p-4 space-y-1.5"
                        >
                          <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-1.5">
                            <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#9A6F00]">
                              {passage.label}
                            </span>
                            {passage.title && (
                              <span className="text-xs font-extrabold text-[#0F2B5B]">
                                {passage.title}
                              </span>
                            )}
                          </div>
                          <p className="text-sm text-slate-800 leading-relaxed whitespace-pre-line">
                            {passage.body}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}

                  {worksheet.module === 'hoeren' && (
                    <div
                      data-testid="oesd-hoeren-audio-panel"
                      className="print:hidden scroll-mt-24 rounded-2xl border border-[#0F2B5B]/20 bg-[#F8FAFC] p-4 space-y-3"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="flex items-center gap-2.5">
                          <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#0F2B5B] text-[#FDE68A]">
                            <Volume2 className="h-4 w-4" aria-hidden="true" />
                          </span>
                          <div>
                            <p className="font-display text-sm font-extrabold text-[#0F2B5B]">
                              Lokaler Audio-Player (Deutsch · Offline)
                            </p>
                            <p className="text-[11.5px] font-semibold text-slate-600">
                              {!isSpeechSupported
                                ? 'Sprachausgabe in diesem Browser nicht aktiv – nutze direkt das Transkript unten.'
                                : audioStatus === 'playing'
                                  ? `Wird vorgelesen (${playbackRate === 0.85 ? '0,85× Langsam' : '1,0× Normal'})…`
                                  : audioStatus === 'paused'
                                    ? 'Wiedergabe pausiert'
                                    : 'Sofort abspielbar ohne Server-Abhängigkeit · inkl. Transkript-Fallback'}
                            </p>
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-2">
                          {isSpeechSupported && (
                            <>
                              <button
                                type="button"
                                data-testid="oesd-hoeren-audio-play-btn"
                                onClick={handleTogglePlayAudio}
                                className="inline-flex items-center gap-1.5 rounded-xl bg-[#0F2B5B] hover:bg-[#163B77] text-white px-3.5 py-2 text-xs font-extrabold transition-colors cursor-pointer"
                              >
                                {audioStatus === 'playing' ? (
                                  <>
                                    <Pause className="h-3.5 w-3.5 text-[#FDE68A]" aria-hidden="true" />
                                    <span>Pause</span>
                                  </>
                                ) : (
                                  <>
                                    <Play className="h-3.5 w-3.5 text-[#FDE68A]" aria-hidden="true" />
                                    <span>
                                      {audioStatus === 'paused' ? 'Fortsetzen' : 'Hörtext abspielen'}
                                    </span>
                                  </>
                                )}
                              </button>

                              <button
                                type="button"
                                data-testid="oesd-hoeren-audio-stop-btn"
                                onClick={stopLocalAudio}
                                disabled={audioStatus === 'idle'}
                                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 disabled:opacity-45 disabled:cursor-not-allowed text-slate-700 px-3 py-2 text-xs font-extrabold transition-colors cursor-pointer"
                              >
                                <Square className="h-3 w-3" aria-hidden="true" />
                                <span>Stopp</span>
                              </button>

                              <div
                                role="group"
                                aria-label="Sprechgeschwindigkeit"
                                className="inline-flex items-center rounded-xl border border-slate-200 bg-white p-0.5"
                              >
                                <button
                                  type="button"
                                  data-testid="oesd-hoeren-audio-rate-slow"
                                  aria-pressed={playbackRate === 0.85}
                                  onClick={() => handleChangePlaybackRate(0.85)}
                                  className={`rounded-lg px-2.5 py-1.5 text-[11px] font-extrabold transition-colors cursor-pointer ${
                                    playbackRate === 0.85
                                      ? 'bg-[#D4AF37] text-[#0F2B5B]'
                                      : 'text-slate-600 hover:text-[#0F2B5B]'
                                  }`}
                                >
                                  0,85×
                                </button>
                                <button
                                  type="button"
                                  data-testid="oesd-hoeren-audio-rate-normal"
                                  aria-pressed={playbackRate === 1.0}
                                  onClick={() => handleChangePlaybackRate(1.0)}
                                  className={`rounded-lg px-2.5 py-1.5 text-[11px] font-extrabold transition-colors cursor-pointer ${
                                    playbackRate === 1.0
                                      ? 'bg-[#D4AF37] text-[#0F2B5B]'
                                      : 'text-slate-600 hover:text-[#0F2B5B]'
                                  }`}
                                >
                                  1,0×
                                </button>
                              </div>
                            </>
                          )}
                        </div>
                      </div>

                      {/* Collapsible Offline Transkript-Fallback */}
                      {listeningScriptText && (
                        <div className="border-t border-slate-200 pt-2.5">
                          <button
                            type="button"
                            data-testid="oesd-hoeren-transcript-toggle"
                            aria-expanded={showTranscriptFallback}
                            onClick={() => setShowTranscriptFallback((prev) => !prev)}
                            className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#0F2B5B] hover:text-[#163B77] cursor-pointer"
                          >
                            <FileText className="h-3.5 w-3.5 text-[#9A6F00]" aria-hidden="true" />
                            <span>
                              {showTranscriptFallback
                                ? 'Transkript ausblenden'
                                : 'Transkript anzeigen (Offline-Fallback zum Mitlesen)'}
                            </span>
                            <ChevronDown
                              className={`h-3.5 w-3.5 text-slate-500 transition-transform ${
                                showTranscriptFallback ? 'rotate-180' : ''
                              }`}
                              aria-hidden="true"
                            />
                          </button>

                          {showTranscriptFallback && (
                            <div
                              data-testid="oesd-hoeren-transcript-body"
                              className="mt-2.5 rounded-xl border border-slate-200 bg-white p-4 text-xs sm:text-sm text-slate-800 leading-relaxed whitespace-pre-line"
                            >
                              {listeningScriptText}
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  )}

                  {worksheet.guidelinePoints.length > 0 && (
                    <div className="gg-oesd-avoid-break rounded-xl border border-[#0F2B5B]/20 bg-[#EFF6FF]/60 p-4 space-y-2">
                      <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#0F2B5B]">
                        Wichtige Leitpunkte (ÖSD B1)
                      </h3>
                      <ul className="space-y-1.5 text-sm text-slate-800">
                        {worksheet.guidelinePoints.map((pt, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-[#0F2B5B] text-[11px] font-extrabold text-white mt-0.5">
                              {idx + 1}
                            </span>
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {worksheet.usefulPhrases.length > 0 && (
                    <div className="gg-oesd-avoid-break rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 space-y-2">
                      <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#9A6F00]">
                        Hilfreiche Redemittel (B1)
                      </h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-700">
                        {worksheet.usefulPhrases.map((phrase, idx) => (
                          <div
                            key={idx}
                            className="rounded-lg border border-slate-200 bg-white px-3 py-2 font-medium"
                          >
                            „{phrase}“
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </section>

                {/* Interactive Tasks */}
                <section className="space-y-3.5 pt-1">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-2">
                    <h3 className="font-display text-base font-extrabold text-[#0F2B5B]">
                      Aufgaben (1–{worksheet.tasks.length})
                    </h3>
                    <span className="text-xs font-bold text-slate-500 print:hidden">
                      {gradableTasks.length > 0
                        ? `${evaluationStats.answeredCount} / ${gradableTasks.length} beantwortet`
                        : `Gesamt: ${worksheet.maxPoints} Punkte`}
                    </span>
                  </div>

                  {/* Evaluation Score Summary Banner (Screen Only) */}
                  {showEvaluation && (
                    <div
                      data-testid="oesd-ws-evaluation-banner"
                      className={`print:hidden rounded-xl border p-4 flex flex-wrap items-center justify-between gap-3 ${
                        evaluationStats.percent >= 60
                          ? 'border-emerald-300 bg-emerald-50 text-emerald-950'
                          : 'border-amber-300 bg-amber-50 text-amber-950'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <CheckCircle2
                          className={`h-6 w-6 shrink-0 ${
                            evaluationStats.percent >= 60
                              ? 'text-emerald-600'
                              : 'text-amber-600'
                          }`}
                          aria-hidden="true"
                        />
                        <div>
                          <p className="font-display text-sm sm:text-base font-extrabold">
                            Auswertung: {evaluationStats.correctCount} von{' '}
                            {evaluationStats.totalCount} richtig ({evaluationStats.percent}%)
                          </p>
                          <p className="text-xs font-semibold opacity-85">
                            Übung wurde als „Erledigt“ markiert · Detaillierte Lösungen &amp;
                            Erklärungen findest du direkt unten und auf dem Lösungsblatt.
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={handleResetAnswers}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-current/25 bg-white/80 hover:bg-white px-3 py-1.5 text-xs font-extrabold cursor-pointer"
                      >
                        <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Neu versuchen</span>
                      </button>
                    </div>
                  )}

                  <ol className="space-y-3">
                    {worksheet.tasks.map((task) => {
                      const picked = selectedAnswers[task.number];
                      const sol = solutionByNumber.get(task.number);
                      const isCorrect =
                        showEvaluation && sol
                          ? checkOesdB1AnswerMatch(picked, sol.correctAnswer, task.taskType)
                          : null;

                      return (
                        <li
                          key={task.number}
                          data-testid={`oesd-ws-task-${task.number}`}
                          className={`gg-oesd-avoid-break rounded-xl border p-4 space-y-2.5 transition-colors ${
                            showEvaluation && task.options.length > 0
                              ? isCorrect
                                ? 'border-emerald-300 bg-emerald-50/35'
                                : 'border-rose-300 bg-rose-50/35'
                              : 'border-slate-200 bg-white'
                          }`}
                        >
                          <div className="flex items-start justify-between gap-3">
                            <div className="flex items-start gap-2.5">
                              <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[#0F2B5B] text-xs font-extrabold text-white mt-0.5">
                                {task.number}
                              </span>
                              <p className="text-sm font-semibold text-slate-900 leading-relaxed">
                                {task.prompt}
                              </p>
                            </div>
                            <span className="shrink-0 text-[11px] font-bold text-slate-500">
                              {task.points} Pkt.
                            </span>
                          </div>

                          {task.options.length > 0 ? (
                            <div
                              className={
                                task.options.length <= 3
                                  ? 'grid grid-cols-1 sm:grid-cols-3 gap-2 pl-8'
                                  : 'flex flex-wrap gap-2 pl-8'
                              }
                            >
                              {task.options.map((opt, optIdx) => {
                                const isSelected = picked === opt;
                                const isRightOption =
                                  showEvaluation &&
                                  sol &&
                                  checkOesdB1AnswerMatch(opt, sol.correctAnswer, task.taskType);

                                let optionClasses =
                                  'border-slate-200 bg-[#F8FAFC] text-slate-800 hover:border-[#0F2B5B]/55 hover:bg-white';
                                if (showEvaluation) {
                                  if (isRightOption) {
                                    optionClasses =
                                      'border-emerald-500 bg-emerald-100/80 text-emerald-950 font-extrabold';
                                  } else if (isSelected && !isRightOption) {
                                    optionClasses =
                                      'border-rose-400 bg-rose-100/80 text-rose-950 font-bold';
                                  }
                                } else if (isSelected) {
                                  optionClasses =
                                    'border-[#0F2B5B] bg-[#0F2B5B] text-white font-extrabold shadow-xs';
                                }

                                return (
                                  <button
                                    key={optIdx}
                                    type="button"
                                    data-testid={`oesd-ws-task-${task.number}-opt-${optIdx}`}
                                    aria-pressed={isSelected}
                                    onClick={() => handleSelectOption(task.number, opt)}
                                    className={`flex items-center gap-2 rounded-lg border px-3 py-2 text-xs font-semibold text-left transition-colors cursor-pointer ${optionClasses}`}
                                  >
                                    <span
                                      aria-hidden="true"
                                      className={`inline-flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-sm border ${
                                        isSelected && !showEvaluation
                                          ? 'border-[#D4AF37] bg-[#D4AF37]'
                                          : 'border-slate-400 bg-white'
                                      }`}
                                    />
                                    <span>{opt}</span>
                                  </button>
                                );
                              })}
                            </div>
                          ) : (
                            <div className="pl-8 pt-1 space-y-2.5">
                              <div className="border-b border-dashed border-slate-300 h-5" />
                              <div className="border-b border-dashed border-slate-300 h-5" />
                            </div>
                          )}

                          {/* Inline Evaluation Explanation (Screen Only) */}
                          {showEvaluation && sol && (
                            <div className="print:hidden ml-8 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs space-y-1">
                              <div className="flex flex-wrap items-center gap-2 font-extrabold">
                                {isCorrect ? (
                                  <span className="inline-flex items-center gap-1 text-emerald-700">
                                    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                                    Richtig!
                                  </span>
                                ) : (
                                  <span className="inline-flex items-center gap-1 text-rose-700">
                                    <XCircle className="h-3.5 w-3.5" aria-hidden="true" />
                                    Lösung: {sol.correctAnswer}
                                  </span>
                                )}
                              </div>
                              {sol.explanationDe && (
                                <p className="text-slate-700 leading-relaxed">{sol.explanationDe}</p>
                              )}
                              {sol.explanationAr && (
                                <p
                                  dir="rtl"
                                  lang="ar"
                                  className="text-slate-600 font-medium leading-relaxed"
                                >
                                  {sol.explanationAr}
                                </p>
                              )}
                            </div>
                          )}
                        </li>
                      );
                    })}
                  </ol>

                  {/* Action Footer Bar (Screen Only): Auswertung anzeigen + Schwarz-Weiß PDF */}
                  <div className="print:hidden pt-3 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200">
                    <button
                      type="button"
                      data-testid="oesd-ws-evaluate-btn"
                      onClick={handleShowEvaluation}
                      className="inline-flex items-center gap-2 rounded-xl bg-[#0F2B5B] hover:bg-[#163B77] text-white px-5 py-2.5 text-sm font-extrabold shadow-xs transition-colors cursor-pointer"
                    >
                      <ClipboardCheck className="h-4 w-4 text-[#FDE68A]" aria-hidden="true" />
                      <span>Auswertung anzeigen</span>
                    </button>

                    <button
                      type="button"
                      onClick={handlePrintBlackAndWhite}
                      className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-[#F8FAFC] hover:bg-white hover:border-[#0F2B5B] text-[#0F2B5B] px-4 py-2.5 text-xs sm:text-sm font-extrabold transition-colors cursor-pointer"
                    >
                      <Printer className="h-4 w-4" aria-hidden="true" />
                      <span>Lösungsblatt (PDF-Druckansicht in Schwarz-Weiß)</span>
                    </button>
                  </div>

                  {(worksheet.module === 'schreiben' || worksheet.module === 'sprechen') && (
                    <div className="gg-oesd-avoid-break rounded-xl border border-slate-300 bg-white p-4 space-y-3 mt-4">
                      <p className="text-xs font-extrabold uppercase tracking-wider text-[#0F2B5B]">
                        {worksheet.module === 'schreiben'
                          ? 'Antwortbogen — Ihr B1-Text'
                          : 'Notizen für Ihre mündliche Vorbereitung'}
                      </p>
                      <div className="space-y-4 pt-1">
                        {Array.from({ length: worksheet.module === 'schreiben' ? 10 : 6 }).map(
                          (_, lineIdx) => (
                            <div key={lineIdx} className="border-b border-slate-300 h-5" />
                          )
                        )}
                      </div>
                    </div>
                  )}
                </section>

                <footer className="border-t border-slate-200 pt-3 flex flex-wrap items-center justify-between gap-2 text-[11px] font-semibold text-slate-500">
                  <span>© GoGermany.club · ÖSD Zertifikat B1 (ZB1) Themen-Bibliothek</span>
                  <span>Lösungen siehe separates Lösungsblatt →</span>
                </footer>
              </article>
            )}

            {/* ==================== SEPARATE PAGE: LÖSUNGSBLATT ==================== */}
            {showSolutionSection && (
              <article
                data-testid="oesd-ws-solution-sheet"
                className={`gg-oesd-print-page rounded-2xl border-2 border-[#D4AF37]/70 bg-white shadow-xl p-6 sm:p-10 text-slate-900 space-y-6 ${
                  showWorksheetSection ? 'gg-oesd-solution-page-break' : ''
                }`}
              >
                <header className="border-b-2 border-[#D4AF37] pb-4 flex flex-wrap items-start justify-between gap-3">
                  <div className="space-y-1">
                    <div className="inline-flex items-center gap-1.5 rounded-md bg-[#0F2B5B] px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#FDE68A]">
                      <FileCheck2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Separates Lösungsblatt · Druckansicht Schwarz-Weiß</span>
                    </div>
                    <h2 className="font-display text-xl sm:text-2xl font-extrabold text-[#0F2B5B] pt-1">
                      {worksheet.solutionSheet.sheetTitleDe}
                    </h2>
                    <p className="text-xs font-bold text-slate-600">
                      {worksheet.examStandard} · {worksheet.moduleLabelDe} · {card.partLabelDe} · Nr.{' '}
                      {card.partIndex}: {worksheet.topicTitleDe}
                    </p>
                  </div>
                  <div className="text-right text-xs font-semibold text-slate-500">
                    <p className="font-extrabold text-[#0F2B5B]">GoGermany.club</p>
                    <p>Stand: {formattedDate}</p>
                  </div>
                </header>

                {/* Solutions Table */}
                <section className="space-y-3">
                  <h3 className="font-display text-base font-extrabold text-[#0F2B5B] flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                    <span>Lösungsschlüssel &amp; Begründungen (DE / AR)</span>
                  </h3>

                  <div className="space-y-2.5">
                    {worksheet.solutionSheet.answers.map((ans) => (
                      <div
                        key={ans.number}
                        className="gg-oesd-avoid-break rounded-xl border border-slate-200 bg-[#F8FAFC] p-3.5 space-y-1.5"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <span className="inline-flex h-6 w-6 items-center justify-center rounded-lg bg-[#0F2B5B] text-xs font-extrabold text-white">
                              {ans.number}
                            </span>
                            <span className="rounded-md bg-emerald-100 border border-emerald-300 px-2.5 py-0.5 text-xs font-extrabold text-emerald-900">
                              {ans.correctAnswer}
                            </span>
                          </div>
                          {ans.evidenceQuote && (
                            <span className="text-[11px] italic text-slate-500">
                              Beleg: „{ans.evidenceQuote}“
                            </span>
                          )}
                        </div>
                        {ans.explanationDe && (
                          <p className="text-xs sm:text-sm text-slate-800 leading-relaxed">
                            <strong className="text-[#0F2B5B]">DE:</strong> {ans.explanationDe}
                          </p>
                        )}
                        {ans.explanationAr && (
                          <p
                            dir="rtl"
                            lang="ar"
                            className="text-xs text-slate-700 leading-relaxed font-medium"
                          >
                            {ans.explanationAr}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </section>

                {/* Optional Audio Transcript for Hören */}
                {worksheet.solutionSheet.audioTranscript && (
                  <section className="gg-oesd-avoid-break rounded-xl border border-[#0F2B5B]/20 bg-[#EFF6FF]/45 p-4 space-y-2">
                    <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#0F2B5B]">
                      Vollständiges Hörtranskript (ÖSD ZB1)
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-800 leading-relaxed whitespace-pre-line">
                      {worksheet.solutionSheet.audioTranscript}
                    </p>
                  </section>
                )}

                {/* Optional Model Answer for Schreiben / Sprechen */}
                {worksheet.solutionSheet.modelAnswerDe && (
                  <section className="gg-oesd-avoid-break rounded-xl border border-emerald-200 bg-emerald-50/55 p-4 space-y-2">
                    <h3 className="text-xs font-extrabold uppercase tracking-wider text-emerald-900">
                      {worksheet.module === 'sprechen'
                        ? 'B1-Musterdialog / Musterpräsentation'
                        : 'B1-Musterlösung (Beispieltext)'}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-800 leading-relaxed whitespace-pre-line">
                      {worksheet.solutionSheet.modelAnswerDe}
                    </p>
                  </section>
                )}

                {/* Assessment Criteria & Exam Tip */}
                <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {worksheet.solutionSheet.assessmentCriteriaDe.length > 0 && (
                    <div className="gg-oesd-avoid-break rounded-xl border border-slate-200 bg-white p-4 space-y-2">
                      <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#0F2B5B]">
                        Bewertungskriterien (ÖSD B1)
                      </h3>
                      <ul className="space-y-1 text-xs text-slate-700 list-disc pl-4">
                        {worksheet.solutionSheet.assessmentCriteriaDe.map((crit, idx) => (
                          <li key={idx}>{crit}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div className="gg-oesd-avoid-break rounded-xl border border-amber-200 bg-amber-50/75 p-4 space-y-1.5">
                    <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#9A6F00]">
                      GoGermany Prüfungstipp
                    </h3>
                    <p className="text-xs text-slate-800 leading-relaxed font-medium">
                      {worksheet.solutionSheet.examTipDe}
                    </p>
                    <p
                      dir="rtl"
                      lang="ar"
                      className="text-xs text-slate-700 leading-relaxed font-semibold pt-1"
                    >
                      {worksheet.solutionSheet.examTipAr}
                    </p>
                  </div>
                </section>

                <footer className="border-t border-slate-200 pt-3 flex flex-wrap items-center justify-between gap-2 text-[11px] font-semibold text-slate-500">
                  <span>© GoGermany.club · Separates Lösungsblatt (Schwarz-Weiß-Druck)</span>
                  <span>ÖSD Zertifikat B1 (ZB1) · {worksheet.moduleLabelDe}</span>
                </footer>
              </article>
            )}
          </div>
        )}
      </div>
    </div>
  );

  return createPortal(modalContent, document.body);
}
