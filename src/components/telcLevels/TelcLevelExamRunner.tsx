import {
  ArrowLeft,
  Award,
  BookOpen,
  CheckCircle2,
  Clock,
  Eye,
  EyeOff,
  FileCheck2,
  Headphones,
  MessageCircle,
  Pause,
  PenLine,
  Play,
  Puzzle,
  RotateCcw,
  Square,
  Volume2,
  XCircle,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import type {
  TelcA1OfficialExam,
  TelcA2OfficialExam,
  TelcB1OfficialExam,
  TelcFormGap,
  TelcJuniorExam,
  TelcLevelScoreResult,
  TelcLevelTabId,
  TelcMcItem,
  TelcRfItem,
  TelcTranscriptLine,
} from '../../types/telcLevels';
import {
  evaluateTelcWritingDraft,
  isFormGapAnswerCorrect,
  scoreAnyTelcJuniorExam,
  TELC_LEVEL_FORMAT_META,
} from '../../utils/telcLevelEngine';
import {
  resolveExamTaskFeedback,
  type ExamEvidenceAnchor,
  type ResolvedExamExplanation,
} from '../../utils/examEvidenceEngine';
import { EvidenceExplanationBox } from '../examEvidence/EvidenceExplanationBox';
import {
  EvidenceHighlightedText,
  useEvidenceScrollFlash,
} from '../examEvidence/EvidenceHighlightedText';
import {
  DraggableBankOption,
  DropZoneSlot,
  ExerciseBottomActions,
  ExerciseHeaderBanner,
} from '../shared/UnifiedExerciseFrame';
import {
  applyBankOptionClick,
  applyOptionDrop,
  applySlotClick,
  clearSlotSelection,
  createDropSelectionState,
  getOptionUsageSlots,
  type DropSelectionState,
} from '../../utils/interactiveDropLogic';

export interface TelcLevelExamRunnerProps {
  exam: TelcJuniorExam;
  initialTab?: TelcLevelTabId;
  onBack: () => void;
  onSaveProgress?: (examId: string, level: TelcJuniorExam['level'], percent: number, passed: boolean, partId: string) => void;
}

type RunnerSectionId =
  | 'lesen'
  | 'sprachbausteine'
  | 'hoeren'
  | 'schreiben'
  | 'sprechen'
  | 'ergebnis';

function formatClock(totalSeconds: number): string {
  const mins = Math.floor(Math.max(0, totalSeconds) / 60);
  const secs = Math.max(0, totalSeconds) % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

/* ============================================================================
 * REUSABLE WEB SPEECH TTS AUDIO PLAYER FOR HÖREN (0.8x / 1.0x + TRANSCRIPT)
 * ========================================================================== */
function TelcTtsAudioBlock({
  blockId,
  title,
  transcript,
  anchors = [],
  activeAnchorId = null,
  forceOpenSignal = 0,
  autoResetSignal = 0,
}: {
  blockId: string;
  title: string;
  transcript: TelcTranscriptLine[];
  anchors?: ExamEvidenceAnchor[];
  activeAnchorId?: string | null;
  forceOpenSignal?: number;
  autoResetSignal?: number;
}) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeLineIdx, setActiveLineIdx] = useState<number>(-1);
  const [rate, setRate] = useState<0.8 | 1.0>(1.0);
  const [showTranscript, setShowTranscript] = useState(false);

  useEffect(() => {
    if (forceOpenSignal > 0) {
      setShowTranscript(true);
    }
  }, [forceOpenSignal]);

  useEffect(() => {
    if (autoResetSignal > 0) {
      setShowTranscript(false);
    }
  }, [autoResetSignal]);

  const stopSpeech = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsPlaying(false);
    setActiveLineIdx(-1);
  };

  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, [blockId]);

  const startSpeech = () => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      setShowTranscript(true);
      return;
    }
    window.speechSynthesis.cancel();
    setIsPlaying(true);

    let idx = 0;
    const speakNext = () => {
      if (idx >= transcript.length) {
        setIsPlaying(false);
        setActiveLineIdx(-1);
        return;
      }
      setActiveLineIdx(idx);
      const line = transcript[idx];
      const utter = new SpeechSynthesisUtterance(`${line.speaker}: ${line.text}`);
      utter.lang = 'de-DE';
      utter.rate = rate;
      utter.onend = () => {
        idx += 1;
        speakNext();
      };
      utter.onerror = () => {
        setIsPlaying(false);
        setActiveLineIdx(-1);
      };
      window.speechSynthesis.speak(utter);
    };
    speakNext();
  };

  return (
    <div className="rounded-xl border border-rose-200 bg-rose-50/60 p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#C81E1E] text-white">
            <Volume2 className="h-4 w-4" aria-hidden="true" />
          </span>
          <div>
            <p className="text-xs font-black uppercase tracking-wide text-[#C81E1E]">
              Audio-Wiedergabe (Deutsch)
            </p>
            <p className="text-sm font-extrabold text-[#162647]">{title}</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-lg border border-rose-200 bg-white p-0.5">
            {([0.8, 1.0] as const).map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setRate(r)}
                className={`px-2 py-1 rounded-md text-[11px] font-extrabold cursor-pointer ${
                  rate === r ? 'bg-[#162647] text-white' : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                {r === 0.8 ? '0.8x Langsam' : '1.0x Normal'}
              </button>
            ))}
          </div>

          {!isPlaying ? (
            <button
              type="button"
              data-testid={`audio-play-${blockId}`}
              onClick={startSpeech}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#C81E1E] hover:bg-[#AE1919] px-3.5 text-xs font-extrabold text-white cursor-pointer"
            >
              <Play className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Abspielen</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={stopSpeech}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#162647] hover:bg-slate-800 px-3.5 text-xs font-extrabold text-white cursor-pointer"
            >
              <Square className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Stoppen</span>
            </button>
          )}

          <button
            type="button"
            data-testid={`audio-transcript-toggle-${blockId}`}
            onClick={() => setShowTranscript((v) => !v)}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 px-3 text-xs font-extrabold text-[#162647] cursor-pointer"
          >
            {showTranscript ? (
              <>
                <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Transkript ausblenden</span>
              </>
            ) : (
              <>
                <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Transkript anzeigen</span>
              </>
            )}
          </button>
        </div>
      </div>

      {showTranscript && (
        <div className="rounded-xl border border-slate-200 bg-white p-3.5 space-y-2 max-h-72 overflow-y-auto">
          {transcript.map((line, i) => (
            <p
              key={`${blockId}-line-${i}`}
              className={`text-xs sm:text-sm leading-relaxed rounded-lg px-2.5 py-1.5 transition-colors ${
                activeLineIdx === i
                  ? 'bg-amber-100 text-[#162647] font-semibold'
                  : 'text-slate-700'
              }`}
            >
              <strong className="text-[#162647]">{line.speaker}:</strong>{' '}
              <EvidenceHighlightedText
                text={line.text}
                anchors={anchors}
                activeAnchorId={activeAnchorId}
                keyPrefix={`${blockId}-l${i}`}
              />
            </p>
          ))}
        </div>
      )}
    </div>
  );
}

/* ============================================================================
 * MC & R/F QUESTION RENDERERS
 * ========================================================================== */
function McQuestionList({
  items,
  answers,
  onSelect,
  showSolutions,
  feedbackByNumber,
  onShowInText,
  showInTextLabel = 'Stelle im Text zeigen',
}: {
  items: TelcMcItem[];
  answers: Record<number, string>;
  onSelect: (num: number, key: string) => void;
  showSolutions: boolean;
  feedbackByNumber?: Map<number, ResolvedExamExplanation>;
  onShowInText?: (anchorId: string) => void;
  showInTextLabel?: string;
}) {
  return (
    <div className="space-y-3">
      {items.map((item) => {
        const chosen = answers[item.number];
        const isCorrect = chosen === item.correctKey;
        const resolved = showSolutions
          ? feedbackByNumber?.get(item.number) ??
            resolveExamTaskFeedback({
              kind: 'lesen-2',
              taskNumber: item.number,
              correctAnswerLabel: `${item.correctKey.toUpperCase()}) ${item.options[item.correctKey]}`,
              correctAnswerText: item.options[item.correctKey],
              promptText: item.prompt,
              authoredEvidenceQuote: item.evidenceQuote,
              authoredExplanationDe: item.explanationDe,
              authoredExplanationAr: item.explanationAr,
            })
          : null;
        return (
          <div
            key={item.number}
            className={`rounded-2xl border border-l-4 bg-white p-4 space-y-2.5 shadow-xs ${
              showSolutions
                ? isCorrect
                  ? 'border-emerald-300 border-l-emerald-500'
                  : 'border-rose-300 border-l-rose-500'
                : 'border-slate-200 border-l-[#25509A]'
            }`}
          >
            <div className="flex items-start justify-between gap-2">
              <p className="text-sm font-extrabold text-[#162647]">
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-[#162647] text-white text-xs font-black mr-2">
                  {item.number}
                </span>
                {item.prompt}
              </p>
              {showSolutions && (
                <span
                  className={`shrink-0 inline-flex items-center gap-1 text-xs font-black ${
                    isCorrect ? 'text-emerald-700' : 'text-rose-700'
                  }`}
                >
                  {isCorrect ? <CheckCircle2 className="h-4 w-4" /> : <XCircle className="h-4 w-4" />}
                  Lösung: {item.correctKey.toUpperCase()}
                </span>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {(['a', 'b', 'c'] as const).map((k) => {
                const selected = chosen === k;
                let btnStyle = 'border-slate-200 bg-slate-50/70 text-slate-700 hover:border-[#162647]/40';
                if (showSolutions && k === item.correctKey) {
                  btnStyle = 'border-emerald-500 bg-emerald-50 text-emerald-900 font-bold';
                } else if (showSolutions && selected && k !== item.correctKey) {
                  btnStyle = 'border-rose-400 bg-rose-50 text-rose-900';
                } else if (selected) {
                  btnStyle = 'border-[#162647] bg-[#162647] text-white font-bold';
                }
                return (
                  <button
                    key={k}
                    type="button"
                    onClick={() => onSelect(item.number, k)}
                    className={`rounded-xl border px-3 py-2.5 text-left text-xs sm:text-sm transition-colors cursor-pointer ${btnStyle}`}
                  >
                    <span className="font-black uppercase mr-1.5">{k})</span>
                    {item.options[k]}
                  </button>
                );
              })}
            </div>

            {showSolutions && resolved && (
              <EvidenceExplanationBox
                feedback={resolved}
                isCorrect={isCorrect}
                onShowInText={onShowInText}
                showInTextLabel={showInTextLabel}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}

function RfQuestionList({
  items,
  answers,
  onSelect,
  showSolutions,
  plusMinusLabels = false,
  feedbackByNumber,
  onShowInText,
  activeAnchorId = null,
  showInTextLabel = 'Stelle im Text zeigen',
}: {
  items: TelcRfItem[];
  answers: Record<number, string>;
  onSelect: (num: number, key: string) => void;
  showSolutions: boolean;
  plusMinusLabels?: boolean;
  feedbackByNumber?: Map<number, ResolvedExamExplanation>;
  onShowInText?: (anchorId: string) => void;
  activeAnchorId?: string | null;
  showInTextLabel?: string;
}) {
  return (
    <div className="space-y-3">
      {items.map((item) => {
        const chosen = answers[item.number];
        const isCorrect = chosen === item.correctKey;
        const resolved = showSolutions
          ? feedbackByNumber?.get(item.number) ??
            resolveExamTaskFeedback({
              kind: 'hoeren',
              taskNumber: item.number,
              correctAnswerLabel:
                item.correctKey === 'richtig'
                  ? plusMinusLabels
                    ? 'Richtig (+)'
                    : 'Richtig'
                  : plusMinusLabels
                    ? 'Falsch (−)'
                    : 'Falsch',
              isTrueFalse: true,
              expectedBoolean: item.correctKey === 'richtig',
              promptText: item.statement,
              sourceText: item.contextText,
              authoredEvidenceQuote: item.evidenceQuote,
              authoredExplanationDe: item.explanationDe,
              authoredExplanationAr: item.explanationAr,
              anchorIdPrefix: 'telc-rf',
            })
          : null;
        const inlineContextAnchor: ExamEvidenceAnchor[] =
          showSolutions && item.contextText && resolved?.evidenceQuote && resolved.anchorId
            ? [
                {
                  taskNumber: item.number,
                  badgeLabel: resolved.badgeLabel,
                  quote: resolved.evidenceQuote,
                  anchorId: resolved.anchorId,
                  isCorrect,
                },
              ]
            : [];
        return (
          <div
            key={item.number}
            className={`rounded-2xl border border-l-4 bg-white p-4 space-y-2.5 shadow-xs ${
              showSolutions
                ? isCorrect
                  ? 'border-emerald-300 border-l-emerald-500'
                  : 'border-rose-300 border-l-rose-500'
                : 'border-slate-200 border-l-[#25509A]'
            }`}
          >
            {item.contextText && (
              <div className="rounded-lg border-2 border-dashed border-amber-300 bg-amber-50/70 px-3.5 py-2.5">
                {item.contextTitle && (
                  <p className="text-[11px] font-black uppercase tracking-wide text-amber-900">
                    {item.contextTitle}
                  </p>
                )}
                <p className="text-sm font-bold text-[#162647] mt-0.5">
                  <EvidenceHighlightedText
                    text={item.contextText}
                    anchors={inlineContextAnchor}
                    activeAnchorId={activeAnchorId}
                    keyPrefix={`rf-ctx-${item.number}`}
                  />
                </p>
              </div>
            )}

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <p className="text-sm font-bold text-[#162647]">
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-[#162647] text-white text-xs font-black mr-2">
                  {item.number}
                </span>
                {item.statement}
              </p>

              <div className="flex items-center gap-2 shrink-0">
                {(['richtig', 'falsch'] as const).map((k) => {
                  const selected = chosen === k;
                  let style = 'border-slate-200 bg-slate-50 text-slate-700 hover:border-[#162647]/40';
                  if (showSolutions && k === item.correctKey) {
                    style = 'border-emerald-500 bg-emerald-100 text-emerald-900 font-black';
                  } else if (showSolutions && selected && k !== item.correctKey) {
                    style = 'border-rose-400 bg-rose-100 text-rose-900 font-black';
                  } else if (selected) {
                    style = 'border-[#162647] bg-[#162647] text-white font-black';
                  }
                  return (
                    <button
                      key={k}
                      type="button"
                      onClick={() => onSelect(item.number, k)}
                      className={`h-9 px-3.5 rounded-lg border text-xs transition-colors cursor-pointer ${style}`}
                    >
                      {k === 'richtig'
                        ? plusMinusLabels
                          ? 'Richtig (+)'
                          : 'Richtig'
                        : plusMinusLabels
                          ? 'Falsch (−)'
                          : 'Falsch'}
                    </button>
                  );
                })}
              </div>
            </div>

            {showSolutions && resolved && (
              <EvidenceExplanationBox
                feedback={resolved}
                isCorrect={isCorrect}
                onShowInText={onShowInText}
                showInTextLabel={showInTextLabel}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}

function renderClozeWithGapEvidence(
  bodyWithGaps: string,
  showSolutions: boolean,
  activeAnchorId: string | null,
  solutionsByNum: Map<number, { word: string; isCorrect: boolean }>,
  anchorPrefix: string
) {
  const parts = bodyWithGaps.split(/(\[\d+\])/g);
  return parts.map((part, idx) => {
    const m = part.match(/^\[(\d+)\]$/);
    if (!m) return <span key={idx}>{part}</span>;
    const num = Number(m[1]);
    if (!showSolutions) {
      return (
        <span
          key={idx}
          className="inline-block mx-0.5 rounded-md bg-indigo-100 px-1.5 py-0.5 text-xs font-black text-indigo-900"
        >
          [{num}]
        </span>
      );
    }
    const sol = solutionsByNum.get(num);
    const anchorId = `${anchorPrefix}-task-${num}`;
    const isFlashing = activeAnchorId === anchorId;
    return (
      <mark
        key={idx}
        id={anchorId}
        data-testid={`evidence-mark-${num}`}
        data-evidence-active={isFlashing ? 'true' : 'false'}
        className={`inline-flex items-center gap-1 mx-1 rounded-md px-1.5 py-0.5 text-xs font-extrabold scroll-mt-24 transition-all ${
          isFlashing
            ? 'bg-amber-200 text-[#162647] ring-2 ring-amber-500 shadow-xs'
            : sol?.isCorrect
              ? 'bg-emerald-100 text-emerald-950 border border-emerald-400'
              : 'bg-amber-100 text-[#162647] border border-amber-400'
        }`}
      >
        <span
          className={`rounded-full px-1.5 py-0.5 text-[10px] font-black ${
            isFlashing
              ? 'bg-[#C81E1E] text-white'
              : sol?.isCorrect
                ? 'bg-emerald-700 text-white'
                : 'bg-[#162647] text-[#FBBF24]'
          }`}
        >
          [Aufgabe {num}]
        </span>
        <span>{sol?.word ?? `[${num}]`}</span>
      </mark>
    );
  });
}

/* ============================================================================
 * FORMULAR (A1 / A2 SCHREIBEN TEIL 1)
 * ========================================================================== */
function FormularSection({
  title,
  instruction,
  contextText,
  gaps,
  formAnswers,
  onChangeGap,
  showSolutions,
}: {
  title: string;
  instruction: string;
  contextText: string;
  gaps: TelcFormGap[];
  formAnswers: Record<number, string>;
  onChangeGap: (num: number, val: string) => void;
  showSolutions: boolean;
}) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4">
      <div>
        <span className="inline-block rounded-md bg-amber-100 px-2.5 py-0.5 text-[11px] font-black uppercase text-amber-900">
          Schreiben Teil 1 · Formular (5 Punkte)
        </span>
        <h3 className="font-display text-lg font-extrabold text-[#162647] mt-1">{title}</h3>
        <p className="text-xs text-slate-500 mt-0.5">{instruction}</p>
      </div>

      <div className="rounded-xl border border-blue-200/80 bg-blue-50/50 p-4 text-sm text-[#162647] leading-relaxed">
        {contextText}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {gaps.map((gap) => {
          const val = formAnswers[gap.number] ?? '';
          const ok = isFormGapAnswerCorrect(gap, val);
          return (
            <div key={gap.number} className="space-y-1">
              <label className="block text-xs font-extrabold text-[#162647]">
                ({gap.number}) {gap.label}
              </label>
              <input
                type="text"
                data-testid={`form-gap-${gap.number}`}
                value={val}
                onChange={(e) => onChangeGap(gap.number, e.target.value)}
                placeholder={gap.placeholder ?? 'Hier eintragen...'}
                className={`w-full h-10 rounded-xl border px-3 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-[#162647] ${
                  showSolutions
                    ? ok
                      ? 'border-emerald-500 bg-emerald-50 text-emerald-900'
                      : 'border-rose-400 bg-rose-50 text-rose-900'
                    : 'border-slate-300 bg-white text-[#162647]'
                }`}
              />
              {showSolutions && (
                <p className="text-[11px] font-bold text-emerald-800">
                  Musterlösung: {gap.displayAnswer}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ============================================================================
 * MAIN RUNNER COMPONENT
 * ========================================================================== */
export function TelcLevelExamRunner({
  exam,
  initialTab,
  onBack,
  onSaveProgress,
}: TelcLevelExamRunnerProps) {
  const meta = TELC_LEVEL_FORMAT_META[exam.level];
  const defaultSection: RunnerSectionId =
    initialTab && initialTab !== 'komplett'
      ? initialTab
      : exam.level === 'B1'
        ? 'lesen'
        : 'hoeren';

  const [section, setSection] = useState<RunnerSectionId>(defaultSection);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [formAnswers, setFormAnswers] = useState<Record<number, string>>({});
  const [writingDraft, setWritingDraft] = useState('');
  const [showModelWriting, setShowModelWriting] = useState(false);
  const [speakingPoints, setSpeakingPoints] = useState<number>(
    exam.level === 'B1' ? 54 : 11
  );
  const [showSolutions, setShowSolutions] = useState(false);
  const [result, setResult] = useState<TelcLevelScoreResult | null>(null);
  const [transcriptOpenSignal, setTranscriptOpenSignal] = useState(0);
  const [transcriptResetSignal, setTranscriptResetSignal] = useState(0);
  const { activeAnchorId, jumpToEvidence, clearFlash } = useEvidenceScrollFlash();

  const [secondsLeft, setSecondsLeft] = useState(meta.writtenMinutes * 60);
  const [timerRunning, setTimerRunning] = useState(false);

  useEffect(() => {
    if (!timerRunning) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning]);

  const setAnswer = (num: number, key: string) => {
    setAnswers((prev) => {
      if (!key) {
        const next = { ...prev };
        delete next[num];
        return next;
      }
      return { ...prev, [num]: key };
    });
  };

  const replaceAnswerKeys = (slotKeys: string[], nextSlotAssignments: Record<string, string>) => {
    setAnswers((prev) => {
      const next = { ...prev };
      slotKeys.forEach((sk) => {
        const n = Number(sk);
        if (nextSlotAssignments[sk]) {
          next[n] = nextSlotAssignments[sk];
        } else {
          delete next[n];
        }
      });
      return next;
    });
  };

  const writingMeta = useMemo(() => {
    if (exam.level === 'B1') {
      return {
        minWords: exam.schreiben.minWords,
        maxPoints: 45,
        leitpunkteCount: exam.schreiben.leitpunkte.length,
      };
    }
    return {
      minWords: exam.schreiben.teil2.minWords,
      maxPoints: 10,
      leitpunkteCount: exam.schreiben.teil2.leitpunkte.length,
    };
  }, [exam]);

  const writingEval = useMemo(
    () =>
      evaluateTelcWritingDraft(
        writingDraft,
        writingMeta.minWords,
        writingMeta.maxPoints,
        writingMeta.leitpunkteCount
      ),
    [writingDraft, writingMeta]
  );

  const handleEvaluate = () => {
    const computed = scoreAnyTelcJuniorExam(
      exam,
      answers,
      formAnswers,
      writingEval.estimatedPoints,
      speakingPoints
    );
    setResult(computed);
    setShowSolutions(true);
    setTranscriptOpenSignal((n) => n + 1);
    onSaveProgress?.(exam.id, exam.level, computed.percentage, computed.passed, 'full');
  };

  const handleReset = () => {
    clearFlash();
    setAnswers({});
    setFormAnswers({});
    setShowSolutions(false);
    setResult(null);
    setTranscriptResetSignal((n) => n + 1);
    setTimerRunning(false);
    setSecondsLeft(meta.writtenMinutes * 60);
  };

  const handleShowInText = (anchorId: string) => {
    jumpToEvidence(anchorId, () => {
      setTranscriptOpenSignal((n) => n + 1);
    });
  };

  const runnerTabs: { id: RunnerSectionId; label: string; Icon: typeof BookOpen }[] =
    exam.level === 'B1'
      ? [
          { id: 'lesen', label: 'Leseverstehen', Icon: BookOpen },
          { id: 'sprachbausteine', label: 'Sprachbausteine', Icon: Puzzle },
          { id: 'hoeren', label: 'Hörverstehen', Icon: Headphones },
          { id: 'schreiben', label: 'Schreiben', Icon: PenLine },
          { id: 'sprechen', label: 'Sprechen', Icon: MessageCircle },
          { id: 'ergebnis', label: 'Ergebnis', Icon: FileCheck2 },
        ]
      : [
          { id: 'hoeren', label: 'Hören', Icon: Headphones },
          { id: 'lesen', label: 'Lesen', Icon: BookOpen },
          { id: 'schreiben', label: 'Schreiben', Icon: PenLine },
          { id: 'sprechen', label: 'Sprechen', Icon: MessageCircle },
          { id: 'ergebnis', label: 'Ergebnis', Icon: FileCheck2 },
        ];

  const activeSectionLabel =
    runnerTabs.find((t) => t.id === section)?.label ?? 'Prüfungstraining';

  return (
    <div
      data-testid={`telc-level-exam-runner-${exam.id}`}
      className="mx-auto max-w-6xl space-y-5 pb-12"
    >
      {/* FULL-WIDTH ROUNDED COLORED HEADER BANNER */}
      <ExerciseHeaderBanner
        eyebrow={`${exam.label} · ${meta.officialName}`}
        title={`${activeSectionLabel} – ${exam.themeDe}`}
        subtitleDe={meta.passSummaryDe}
        tone="navy"
        testId="telc-level-banner"
        rightSlot={
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              data-testid="telc-runner-back-btn"
              onClick={onBack}
              className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-white/25 bg-white/10 hover:bg-white/20 px-3 text-xs font-extrabold text-white cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Zurück</span>
            </button>

            {/* TIMER */}
            <div className="inline-flex items-center gap-1.5 rounded-xl border border-white/25 bg-white/10 px-3 h-9 text-xs font-black text-white tabular-nums">
              <Clock className="h-3.5 w-3.5 text-[#FBBF24]" aria-hidden="true" />
              <span>{formatClock(secondsLeft)}</span>
              <button
                type="button"
                aria-label={timerRunning ? 'Timer pausieren' : 'Timer starten'}
                onClick={() => setTimerRunning((v) => !v)}
                className="ml-1 text-white hover:text-[#FBBF24] cursor-pointer"
              >
                {timerRunning ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              </button>
              <button
                type="button"
                aria-label="Timer zurücksetzen"
                onClick={() => {
                  setTimerRunning(false);
                  setSecondsLeft(meta.writtenMinutes * 60);
                }}
                className="text-blue-200 hover:text-white cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                setShowSolutions((v) => {
                  const next = !v;
                  if (next) setTranscriptOpenSignal((n) => n + 1);
                  else clearFlash();
                  return next;
                });
              }}
              className={`inline-flex h-9 items-center gap-1.5 rounded-xl border px-3 text-xs font-extrabold cursor-pointer ${
                showSolutions
                  ? 'border-emerald-300 bg-emerald-500/25 text-emerald-100'
                  : 'border-white/25 bg-white/10 text-white hover:bg-white/20'
              }`}
            >
              {showSolutions ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
              <span>{showSolutions ? 'Lösungen aktiv' : 'Lösungen zeigen'}</span>
            </button>
          </div>
        }
      />

      {/* SECTION TABS */}
      <div className="rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-xs">
        <div role="tablist" className="flex items-center gap-1.5 overflow-x-auto">
          {runnerTabs.map((t) => {
            const Icon = t.Icon;
            const active = section === t.id;
            return (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={active}
                data-testid={`runner-tab-${t.id}`}
                onClick={() => setSection(t.id)}
                className={`inline-flex h-9 shrink-0 items-center gap-1.5 rounded-xl px-3.5 text-xs font-extrabold cursor-pointer transition-colors ${
                  active
                    ? 'bg-[#162647] text-white'
                    : 'bg-[#F4F6FA] text-[#162647] hover:bg-slate-200/70'
                }`}
              >
                <Icon className={`h-3.5 w-3.5 ${active ? 'text-[#FBBF24]' : 'text-[#C81E1E]'}`} />
                <span>{t.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* INLINE EVALUATION SUMMARY BANNER WHEN EVALUATED */}
      {result && section !== 'ergebnis' && (
        <div
          data-testid="telc-runner-inline-result-banner"
          className={`rounded-2xl border p-4 flex flex-wrap items-center justify-between gap-3 ${
            result.passed
              ? 'border-emerald-300 bg-emerald-50 text-emerald-950'
              : 'border-amber-300 bg-amber-50 text-[#162647]'
          }`}
        >
          <div className="space-y-0.5">
            <p className="text-sm font-black">
              Auswertung abgeschlossen: {result.totalPoints} / {result.maxPoints} Punkte ({result.percentage} %)
            </p>
            <p className="text-xs opacity-85">
              Alle Belegstellen im Text sind markiert und unter jeder Aufgabe stehen zweisprachige Begründungen (DE + AR).
            </p>
          </div>
          <button
            type="button"
            onClick={() => setSection('ergebnis')}
            className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-[#162647] px-3.5 text-xs font-extrabold text-white cursor-pointer"
          >
            <Award className="h-4 w-4 text-[#FBBF24]" />
            <span>Gesamtergebnis ansehen</span>
          </button>
        </div>
      )}

      {/* ====================================================================
       * B1 SECTIONS
       * ================================================================== */}
      {exam.level === 'B1' && (
        <B1SectionRenderer
          exam={exam}
          section={section}
          answers={answers}
          onSelect={setAnswer}
          onReplaceSlotGroup={replaceAnswerKeys}
          showSolutions={showSolutions}
          activeAnchorId={activeAnchorId}
          onShowInText={handleShowInText}
          transcriptOpenSignal={transcriptOpenSignal}
          transcriptResetSignal={transcriptResetSignal}
          writingDraft={writingDraft}
          onChangeWriting={setWritingDraft}
          writingEval={writingEval}
          showModelWriting={showModelWriting}
          onToggleModelWriting={() => setShowModelWriting((v) => !v)}
          speakingPoints={speakingPoints}
          onChangeSpeakingPoints={setSpeakingPoints}
        />
      )}

      {/* ====================================================================
       * A2 SECTIONS
       * ================================================================== */}
      {exam.level === 'A2' && (
        <A2SectionRenderer
          exam={exam}
          section={section}
          answers={answers}
          onSelect={setAnswer}
          onReplaceSlotGroup={replaceAnswerKeys}
          formAnswers={formAnswers}
          onChangeFormGap={(n, v) => setFormAnswers((p) => ({ ...p, [n]: v }))}
          showSolutions={showSolutions}
          activeAnchorId={activeAnchorId}
          onShowInText={handleShowInText}
          transcriptOpenSignal={transcriptOpenSignal}
          transcriptResetSignal={transcriptResetSignal}
          writingDraft={writingDraft}
          onChangeWriting={setWritingDraft}
          writingEval={writingEval}
          showModelWriting={showModelWriting}
          onToggleModelWriting={() => setShowModelWriting((v) => !v)}
          speakingPoints={speakingPoints}
          onChangeSpeakingPoints={setSpeakingPoints}
        />
      )}

      {/* ====================================================================
       * A1 SECTIONS
       * ================================================================== */}
      {exam.level === 'A1' && (
        <A1SectionRenderer
          exam={exam}
          section={section}
          answers={answers}
          onSelect={setAnswer}
          formAnswers={formAnswers}
          onChangeFormGap={(n, v) => setFormAnswers((p) => ({ ...p, [n]: v }))}
          showSolutions={showSolutions}
          activeAnchorId={activeAnchorId}
          onShowInText={handleShowInText}
          transcriptOpenSignal={transcriptOpenSignal}
          transcriptResetSignal={transcriptResetSignal}
          writingDraft={writingDraft}
          onChangeWriting={setWritingDraft}
          writingEval={writingEval}
          showModelWriting={showModelWriting}
          onToggleModelWriting={() => setShowModelWriting((v) => !v)}
          speakingPoints={speakingPoints}
          onChangeSpeakingPoints={setSpeakingPoints}
        />
      )}

      {/* THREE CENTERED BOTTOM ACTION BUTTONS */}
      {section !== 'ergebnis' && (
        <ExerciseBottomActions
          isEvaluated={showSolutions}
          submitTestId="telc-runner-evaluate-btn"
          resetTestId="telc-runner-reset-btn"
          homeTestId="telc-runner-home-btn"
          onSubmit={handleEvaluate}
          onReset={handleReset}
          onBackToHome={onBack}
        />
      )}

      {/* ====================================================================
       * RESULTS SUMMARY TAB
       * ================================================================== */}
      {section === 'ergebnis' && (
        <div
          data-testid="telc-runner-result-panel"
          className="rounded-2xl border border-slate-200 bg-white p-6 space-y-5"
        >
          {(() => {
            const currentResult =
              result ??
              scoreAnyTelcJuniorExam(
                exam,
                answers,
                formAnswers,
                writingEval.estimatedPoints,
                speakingPoints
              );
            return (
              <>
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4">
                  <div className="space-y-1">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1 text-xs font-black uppercase ${
                        currentResult.passed
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-rose-100 text-rose-800'
                      }`}
                    >
                      <Award className="h-4 w-4" />
                      {currentResult.passed
                        ? `Bestanden · Note: ${currentResult.gradeDe}`
                        : 'Noch nicht bestanden (unter 60 %)'}
                    </span>
                    <h2 className="font-display text-2xl font-extrabold text-[#162647]">
                      {currentResult.totalPoints} / {currentResult.maxPoints} Punkte ({currentResult.percentage} %)
                    </h2>
                    <p className="text-xs text-slate-600">{meta.passSummaryDe}</p>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setShowSolutions(true);
                      setSection(exam.level === 'B1' ? 'lesen' : 'hoeren');
                    }}
                    className="inline-flex h-10 items-center gap-2 rounded-xl bg-[#162647] hover:bg-slate-800 px-4 text-xs font-extrabold text-white cursor-pointer"
                  >
                    <Eye className="h-4 w-4" />
                    <span>Alle Lösungen ansehen</span>
                  </button>
                </div>

                {exam.level === 'B1' && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div
                      className={`rounded-xl border p-4 ${
                        currentResult.writtenPassed
                          ? 'border-emerald-200 bg-emerald-50/70'
                          : 'border-rose-200 bg-rose-50/70'
                      }`}
                    >
                      <p className="text-xs font-black uppercase text-slate-600">
                        Schriftliche Prüfung (mind. 135 / 225)
                      </p>
                      <p className="text-xl font-extrabold text-[#162647] mt-1">
                        {currentResult.writtenPoints} / {currentResult.writtenMax} Pkt.
                      </p>
                    </div>
                    <div
                      className={`rounded-xl border p-4 ${
                        currentResult.oralPassed
                          ? 'border-emerald-200 bg-emerald-50/70'
                          : 'border-rose-200 bg-rose-50/70'
                      }`}
                    >
                      <p className="text-xs font-black uppercase text-slate-600">
                        Mündliche Prüfung (mind. 45 / 75)
                      </p>
                      <p className="text-xl font-extrabold text-[#162647] mt-1">
                        {currentResult.oralPoints} / {currentResult.oralMax} Pkt.
                      </p>
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {currentResult.breakdown.map((b) => (
                    <div
                      key={b.label}
                      className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-3.5"
                    >
                      <p className="text-xs font-bold text-slate-500">{b.label}</p>
                      <p className="text-lg font-black text-[#162647] mt-0.5">
                        {b.earned} / {b.max} Pkt.
                      </p>
                    </div>
                  ))}
                </div>
              </>
            );
          })()}
        </div>
      )}
    </div>
  );
}

/* ============================================================================
 * B1 SECTION RENDERER
 * ========================================================================== */
function B1SectionRenderer({
  exam,
  section,
  answers,
  onSelect,
  onReplaceSlotGroup,
  showSolutions,
  activeAnchorId,
  onShowInText,
  transcriptOpenSignal,
  transcriptResetSignal,
  writingDraft,
  onChangeWriting,
  writingEval,
  showModelWriting,
  onToggleModelWriting,
  speakingPoints,
  onChangeSpeakingPoints,
}: {
  exam: TelcB1OfficialExam;
  section: RunnerSectionId;
  answers: Record<number, string>;
  onSelect: (num: number, key: string) => void;
  onReplaceSlotGroup: (slotKeys: string[], nextAssignments: Record<string, string>) => void;
  showSolutions: boolean;
  activeAnchorId: string | null;
  onShowInText: (anchorId: string) => void;
  transcriptOpenSignal: number;
  transcriptResetSignal: number;
  writingDraft: string;
  onChangeWriting: (v: string) => void;
  writingEval: ReturnType<typeof evaluateTelcWritingDraft>;
  showModelWriting: boolean;
  onToggleModelWriting: () => void;
  speakingPoints: number;
  onChangeSpeakingPoints: (v: number) => void;
}) {
  const [l1Selection, setL1Selection] = useState<{ pendingOptionKey: string | null; activeSlotKey: string | null }>({
    pendingOptionKey: null,
    activeSlotKey: null,
  });
  const [l3Selection, setL3Selection] = useState<{ pendingOptionKey: string | null; activeSlotKey: string | null }>({
    pendingOptionKey: null,
    activeSlotKey: null,
  });
  const [sb2Selection, setSb2Selection] = useState<{ pendingOptionKey: string | null; activeSlotKey: string | null }>({
    pendingOptionKey: null,
    activeSlotKey: null,
  });

  useEffect(() => {
    setL1Selection({ pendingOptionKey: null, activeSlotKey: null });
    setL3Selection({ pendingOptionKey: null, activeSlotKey: null });
    setSb2Selection({ pendingOptionKey: null, activeSlotKey: null });
  }, [exam.id, section, showSolutions]);

  if (section === 'lesen') {
    // Lesen Teil 2 anchors & feedback
    const t2ArticleFull = exam.leseverstehen.teil2.articleParagraphs.join('\n');
    const t2FeedbackByNumber = new Map<number, ResolvedExamExplanation>();
    const t2Anchors: ExamEvidenceAnchor[] = [];
    if (showSolutions) {
      exam.leseverstehen.teil2.questions.forEach((q) => {
        const fb = resolveExamTaskFeedback({
          kind: 'lesen-2',
          taskNumber: q.number,
          correctAnswerLabel: `${q.correctKey.toUpperCase()}) ${q.options[q.correctKey]}`,
          correctAnswerText: q.options[q.correctKey],
          promptText: q.prompt,
          sourceText: t2ArticleFull,
          authoredEvidenceQuote: q.evidenceQuote,
          authoredExplanationDe: q.explanationDe,
          authoredExplanationAr: q.explanationAr,
          anchorIdPrefix: 'telc-b1-l2',
        });
        t2FeedbackByNumber.set(q.number, fb);
        if (fb.evidenceQuote && fb.anchorId) {
          t2Anchors.push({
            taskNumber: q.number,
            badgeLabel: fb.badgeLabel,
            quote: fb.evidenceQuote,
            anchorId: fb.anchorId,
            isCorrect: answers[q.number] === q.correctKey,
          });
        }
      });
    }

    // Lesen Teil 3 anchors & feedback
    const t3FeedbackByNumber = new Map<number, ResolvedExamExplanation>();
    const t3AnchorsByAdKey = new Map<string, ExamEvidenceAnchor[]>();
    if (showSolutions) {
      exam.leseverstehen.teil3.situations.forEach((sit) => {
        const isNoMatchX = sit.correctKey.toLowerCase() === 'x';
        const matchingAd = exam.leseverstehen.teil3.ads.find((a) => a.key === sit.correctKey);
        const fb = resolveExamTaskFeedback({
          kind: 'lesen-3',
          taskNumber: sit.number,
          correctAnswerLabel: isNoMatchX
            ? 'X – Keine Anzeige passt'
            : `${sit.correctKey.toUpperCase()} – ${matchingAd?.title ?? ''}`,
          correctAnswerText: matchingAd ? `${matchingAd.title}. ${matchingAd.body}` : undefined,
          promptText: sit.text,
          sourceText: matchingAd?.body,
          isNoMatchX,
          authoredEvidenceQuote: sit.evidenceQuote,
          authoredExplanationDe: sit.explanationDe,
          authoredExplanationAr: sit.explanationAr,
          anchorIdPrefix: 'telc-b1-l3',
        });
        t3FeedbackByNumber.set(sit.number, fb);
        if (!isNoMatchX && fb.evidenceQuote && fb.anchorId) {
          const list = t3AnchorsByAdKey.get(sit.correctKey) ?? [];
          list.push({
            taskNumber: sit.number,
            badgeLabel: fb.badgeLabel,
            quote: fb.evidenceQuote,
            anchorId: fb.anchorId,
            isCorrect: answers[sit.number] === sit.correctKey,
          });
          t3AnchorsByAdKey.set(sit.correctKey, list);
        }
      });
    }

    // Interactive drop states for B1 Lesen Teil 1 & Teil 3
    const l1SlotKeys = exam.leseverstehen.teil1.texts.map((t) => String(t.number));
    const l1Assignments: Record<string, string> = {};
    l1SlotKeys.forEach((sk) => {
      const v = answers[Number(sk)];
      if (v) l1Assignments[sk] = v;
    });
    const l1DropState: DropSelectionState = {
      ...createDropSelectionState(l1Assignments),
      pendingOptionKey: l1Selection.pendingOptionKey,
      activeSlotKey: l1Selection.activeSlotKey,
    };
    const commitL1State = (next: DropSelectionState) => {
      setL1Selection({ pendingOptionKey: next.pendingOptionKey, activeSlotKey: next.activeSlotKey });
      onReplaceSlotGroup(l1SlotKeys, next.assignments);
    };

    const l3SlotKeys = exam.leseverstehen.teil3.situations.map((s) => String(s.number));
    const l3Assignments: Record<string, string> = {};
    l3SlotKeys.forEach((sk) => {
      const v = answers[Number(sk)];
      if (v) l3Assignments[sk] = v;
    });
    const l3DropState: DropSelectionState = {
      ...createDropSelectionState(l3Assignments),
      pendingOptionKey: l3Selection.pendingOptionKey,
      activeSlotKey: l3Selection.activeSlotKey,
    };
    const commitL3State = (next: DropSelectionState) => {
      setL3Selection({ pendingOptionKey: next.pendingOptionKey, activeSlotKey: next.activeSlotKey });
      onReplaceSlotGroup(l3SlotKeys, next.assignments);
    };

    return (
      <div className="space-y-6">
        {/* LESEN TEIL 1 — UNIFIED 2-COLUMN DRAG-DROP + TAP */}
        <div className="space-y-4">
          <div className="rounded-2xl border border-slate-200 bg-white px-5 py-3.5 shadow-xs">
            <span className="rounded-md bg-blue-100 px-2.5 py-0.5 text-[11px] font-black uppercase text-[#162647]">
              Leseverstehen Teil 1 · Globalverstehen (25 Punkte · Aufgaben 1–5)
            </span>
            <p className="text-xs text-slate-600 mt-1.5">{exam.leseverstehen.teil1.instructionDe}</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            {/* LEFT COLUMN (SCROLLABLE): TEXT CARDS WITH LEFT ACCENT + TOP DROPZONE */}
            <div className="lg:col-span-7 space-y-4">
              {exam.leseverstehen.teil1.texts.map((t) => {
                const slotKey = String(t.number);
                const chosen = l1Assignments[slotKey] ?? '';
                const ok = chosen === t.correctKey;
                const chosenHeading = exam.leseverstehen.teil1.headings.find((h) => h.key === chosen);
                const matchingHeading = exam.leseverstehen.teil1.headings.find(
                  (h) => h.key === t.correctKey
                );
                const resolved = showSolutions
                  ? resolveExamTaskFeedback({
                      kind: 'lesen-1',
                      taskNumber: t.number,
                      correctAnswerLabel: `${t.correctKey.toUpperCase()}) ${matchingHeading?.text ?? ''}`,
                      correctAnswerText: matchingHeading?.text,
                      sourceText: t.text,
                      authoredEvidenceQuote: t.evidenceQuote,
                      authoredExplanationDe: t.explanationDe,
                      authoredExplanationAr: t.explanationAr,
                      anchorIdPrefix: 'telc-b1-l1',
                    })
                  : null;
                const textAnchors: ExamEvidenceAnchor[] =
                  showSolutions && resolved?.evidenceQuote && resolved.anchorId
                    ? [
                        {
                          taskNumber: t.number,
                          badgeLabel: resolved.badgeLabel,
                          quote: resolved.evidenceQuote,
                          anchorId: resolved.anchorId,
                          isCorrect: ok,
                        },
                      ]
                    : [];

                return (
                  <article
                    key={t.number}
                    className={`rounded-2xl border border-l-4 bg-white p-4 sm:p-5 shadow-xs space-y-3 ${
                      showSolutions
                        ? ok
                          ? 'border-emerald-300 border-l-emerald-500'
                          : 'border-rose-300 border-l-rose-500'
                        : 'border-slate-200 border-l-[#25509A]'
                    }`}
                  >
                    <DropZoneSlot
                      slotKey={slotKey}
                      ariaLabel={`Antwortfeld für Text ${t.number}`}
                      assignedKey={chosen || null}
                      assignedLabel={chosenHeading?.text ?? null}
                      isActiveSlot={l1DropState.activeSlotKey === slotKey}
                      hasPendingOption={Boolean(l1DropState.pendingOptionKey)}
                      pendingOptionHint={l1DropState.pendingOptionKey}
                      isEvaluated={showSolutions}
                      isCorrect={ok}
                      correctKey={t.correctKey}
                      correctLabel={matchingHeading?.text}
                      onDropOption={(optKey) =>
                        commitL1State(applyOptionDrop(l1DropState, slotKey, optKey))
                      }
                      onClickSlot={() =>
                        commitL1State(applySlotClick(l1DropState, slotKey))
                      }
                      onClearSlot={() =>
                        commitL1State(clearSlotSelection(l1DropState, slotKey))
                      }
                    />

                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex h-6 items-center rounded-md bg-[#162647] px-2 text-xs font-black text-white">
                        Text {t.number}
                      </span>
                    </div>

                    <p className="text-sm text-slate-700 leading-relaxed">
                      <EvidenceHighlightedText
                        text={t.text}
                        anchors={textAnchors}
                        activeAnchorId={activeAnchorId}
                        keyPrefix={`b1-l1-${t.number}`}
                      />
                    </p>

                    {showSolutions && resolved && (
                      <EvidenceExplanationBox
                        feedback={resolved}
                        isCorrect={ok}
                        onShowInText={onShowInText}
                      />
                    )}
                  </article>
                );
              })}
            </div>

            {/* RIGHT COLUMN (STICKY): WHITE COLLECTION CARD WITH HEADING BUTTONS (a–j) */}
            <aside className="lg:col-span-5 lg:sticky lg:top-24 rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-xs space-y-3">
              <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-2.5">
                <h3 className="font-display text-sm font-extrabold text-[#162647]">
                  Überschriften (a–j)
                </h3>
                <span className="text-[11px] font-bold text-slate-500">
                  Ziehen oder anklicken
                </span>
              </div>
              <div className="space-y-2">
                {exam.leseverstehen.teil1.headings.map((h) => {
                  const usedSlots = getOptionUsageSlots(l1Assignments, h.key);
                  return (
                    <DraggableBankOption
                      key={h.key}
                      optionKey={h.key}
                      label={h.text}
                      usedInLabel={
                        usedSlots.length > 0 ? `Text ${usedSlots.join(', ')}` : null
                      }
                      isPending={l1DropState.pendingOptionKey === h.key}
                      isEvaluated={showSolutions}
                      onClick={() =>
                        commitL1State(applyBankOptionClick(l1DropState, h.key))
                      }
                    />
                  );
                })}
              </div>
            </aside>
          </div>
        </div>

        {/* LESEN TEIL 2 */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4">
          <div>
            <span className="rounded-md bg-blue-100 px-2.5 py-0.5 text-[11px] font-black uppercase text-[#162647]">
              Leseverstehen Teil 2 · Detailverstehen (25 Punkte · Aufgaben 6–10)
            </span>
            <h2 className="font-display text-lg font-extrabold text-[#162647] mt-1.5">
              {exam.leseverstehen.teil2.articleTitle}
            </h2>
            <p className="text-xs font-semibold text-slate-500">
              {exam.leseverstehen.teil2.articleSubtitle}
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 space-y-3 text-sm text-slate-700 leading-relaxed">
            {exam.leseverstehen.teil2.articleParagraphs.map((p, idx) => (
              <p key={idx}>
                <EvidenceHighlightedText
                  text={p}
                  anchors={t2Anchors}
                  activeAnchorId={activeAnchorId}
                  keyPrefix={`b1-l2-p${idx}`}
                />
              </p>
            ))}
          </div>
          <McQuestionList
            items={exam.leseverstehen.teil2.questions}
            answers={answers}
            onSelect={onSelect}
            showSolutions={showSolutions}
            feedbackByNumber={t2FeedbackByNumber}
            onShowInText={onShowInText}
          />
        </div>

        {/* LESEN TEIL 3 — UNIFIED 2-COLUMN DRAG-DROP + TAP */}
        <div className="space-y-4">
          <div className="rounded-2xl border border-slate-200 bg-white px-5 py-3.5 shadow-xs">
            <span className="rounded-md bg-blue-100 px-2.5 py-0.5 text-[11px] font-black uppercase text-[#162647]">
              Leseverstehen Teil 3 · Selektives Verstehen (25 Punkte · Aufgaben 11–20)
            </span>
            <p className="text-xs text-slate-600 mt-1">{exam.leseverstehen.teil3.instructionDe}</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            {/* LEFT COLUMN: SITUATIONS (11–20) WITH LEFT ACCENT + TOP DROPZONE */}
            <div className="lg:col-span-7 space-y-3.5">
              {exam.leseverstehen.teil3.situations.map((sit) => {
                const slotKey = String(sit.number);
                const chosen = l3Assignments[slotKey] ?? '';
                const ok = chosen === sit.correctKey;
                const chosenAd = exam.leseverstehen.teil3.ads.find((a) => a.key === chosen);
                const correctAd = exam.leseverstehen.teil3.ads.find((a) => a.key === sit.correctKey);
                const resolved = t3FeedbackByNumber.get(sit.number);
                return (
                  <article
                    key={sit.number}
                    className={`rounded-2xl border border-l-4 bg-white p-4 shadow-xs space-y-3 ${
                      showSolutions
                        ? ok
                          ? 'border-emerald-300 border-l-emerald-500'
                          : 'border-rose-300 border-l-rose-500'
                        : 'border-slate-200 border-l-[#25509A]'
                    }`}
                  >
                    <DropZoneSlot
                      slotKey={slotKey}
                      ariaLabel={`Antwortfeld für Situation ${sit.number}`}
                      assignedKey={chosen || null}
                      assignedLabel={
                        chosen === 'x'
                          ? 'Keine Anzeige passt'
                          : chosenAd?.title ?? null
                      }
                      isActiveSlot={l3DropState.activeSlotKey === slotKey}
                      hasPendingOption={Boolean(l3DropState.pendingOptionKey)}
                      pendingOptionHint={l3DropState.pendingOptionKey}
                      isEvaluated={showSolutions}
                      isCorrect={ok}
                      correctKey={sit.correctKey}
                      correctLabel={
                        sit.correctKey === 'x'
                          ? 'Keine Anzeige passt'
                          : correctAd?.title
                      }
                      onDropOption={(optKey) =>
                        commitL3State(applyOptionDrop(l3DropState, slotKey, optKey, ['x']))
                      }
                      onClickSlot={() =>
                        commitL3State(applySlotClick(l3DropState, slotKey, ['x']))
                      }
                      onClearSlot={() =>
                        commitL3State(clearSlotSelection(l3DropState, slotKey))
                      }
                    />

                    <p className="text-sm font-semibold text-[#162647] leading-relaxed">
                      <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-[#162647] text-white text-xs font-black mr-2">
                        {sit.number}
                      </span>
                      {sit.text}
                    </p>

                    {showSolutions && resolved && (
                      <EvidenceExplanationBox
                        feedback={resolved}
                        isCorrect={ok}
                        onShowInText={onShowInText}
                      />
                    )}
                  </article>
                );
              })}
            </div>

            {/* RIGHT COLUMN (STICKY): ADS (a–l) + X */}
            <aside className="lg:col-span-5 lg:sticky lg:top-24 rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-xs space-y-3 max-h-[80vh] overflow-y-auto">
              <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-2.5">
                <h3 className="font-display text-sm font-extrabold text-[#162647]">
                  Anzeigen (a–l &amp; X)
                </h3>
                <span className="text-[11px] font-bold text-slate-500">
                  Ziehen oder anklicken
                </span>
              </div>
              <div className="space-y-2">
                {exam.leseverstehen.teil3.ads.map((ad) => {
                  const usedSlots = getOptionUsageSlots(l3Assignments, ad.key);
                  return (
                    <DraggableBankOption
                      key={ad.key}
                      optionKey={ad.key}
                      label={ad.title}
                      subContent={
                        <p className="text-xs text-slate-600 leading-relaxed font-normal">
                          <EvidenceHighlightedText
                            text={ad.body}
                            anchors={t3AnchorsByAdKey.get(ad.key) ?? []}
                            activeAnchorId={activeAnchorId}
                            keyPrefix={`b1-l3-ad-${ad.key}`}
                          />
                        </p>
                      }
                      usedInLabel={
                        usedSlots.length > 0 ? `Sit. ${usedSlots.join(', ')}` : null
                      }
                      isPending={l3DropState.pendingOptionKey === ad.key}
                      isEvaluated={showSolutions}
                      onClick={() =>
                        commitL3State(applyBankOptionClick(l3DropState, ad.key, ['x']))
                      }
                    />
                  );
                })}
                <DraggableBankOption
                  optionKey="x"
                  label="X – Keine Anzeige passt (mehrfach nutzbar)"
                  usedInLabel={(() => {
                    const used = getOptionUsageSlots(l3Assignments, 'x');
                    return used.length > 0 ? `Sit. ${used.join(', ')}` : null;
                  })()}
                  isPending={l3DropState.pendingOptionKey === 'x'}
                  isEvaluated={showSolutions}
                  onClick={() =>
                    commitL3State(applyBankOptionClick(l3DropState, 'x', ['x']))
                  }
                />
              </div>
            </aside>
          </div>
        </div>
      </div>
    );
  }

  if (section === 'sprachbausteine') {
    const sb1Solutions = new Map<number, { word: string; isCorrect: boolean }>();
    exam.sprachbausteine.teil1.items.forEach((item) => {
      sb1Solutions.set(item.number, {
        word: item.options[item.correctKey],
        isCorrect: answers[item.number] === item.correctKey,
      });
    });

    const sb2Solutions = new Map<number, { word: string; isCorrect: boolean }>();
    exam.sprachbausteine.teil2.items.forEach((item) => {
      const rightWord =
        exam.sprachbausteine.teil2.wordBank.find((w) => w.key === item.correctKey)?.word ??
        item.correctKey.toUpperCase();
      sb2Solutions.set(item.number, {
        word: rightWord,
        isCorrect: answers[item.number] === item.correctKey,
      });
    });

    return (
      <div className="space-y-6">
        {/* SB TEIL 1 */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4">
          <div>
            <span className="rounded-md bg-indigo-100 px-2.5 py-0.5 text-[11px] font-black uppercase text-indigo-900">
              Sprachbausteine Teil 1 (15 Punkte · Lücken 21–30)
            </span>
            <h2 className="font-display text-lg font-extrabold text-[#162647] mt-1">
              {exam.sprachbausteine.teil1.title}
            </h2>
          </div>

          <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 whitespace-pre-line text-sm text-slate-800 leading-relaxed">
            {renderClozeWithGapEvidence(
              exam.sprachbausteine.teil1.bodyWithGaps,
              showSolutions,
              activeAnchorId,
              sb1Solutions,
              'telc-b1-sb1'
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {exam.sprachbausteine.teil1.items.map((item) => {
              const chosen = answers[item.number];
              const ok = chosen === item.correctKey;
              const resolved = showSolutions
                ? {
                    ...resolveExamTaskFeedback({
                      kind: 'sprachbausteine-1',
                      taskNumber: item.number,
                      correctAnswerLabel: `${item.correctKey.toUpperCase()}) ${item.options[item.correctKey]}`,
                      correctAnswerText: item.options[item.correctKey],
                      gapNumber: item.number,
                      sourceText: exam.sprachbausteine.teil1.bodyWithGaps,
                      authoredEvidenceQuote: item.evidenceQuote,
                      authoredExplanationDe: item.explanationDe,
                      authoredExplanationAr: item.explanationAr,
                      anchorIdPrefix: 'telc-b1-sb1',
                    }),
                    anchorId: `telc-b1-sb1-task-${item.number}`,
                  }
                : null;
              return (
                <div key={item.number} className="rounded-xl border border-slate-200 p-3 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-black text-[#162647]">Lücke [{item.number}]</span>
                    {showSolutions && (
                      <span className="text-xs font-black text-emerald-700">
                        Lösung: {item.correctKey.toUpperCase()}) {item.options[item.correctKey]}
                      </span>
                    )}
                  </div>
                  <div className="grid grid-cols-3 gap-1.5">
                    {(['a', 'b', 'c'] as const).map((k) => {
                      const active = chosen === k;
                      let cls = 'border-slate-200 bg-slate-50 text-slate-700 hover:border-indigo-400';
                      if (showSolutions && k === item.correctKey) {
                        cls = 'border-emerald-500 bg-emerald-100 text-emerald-900 font-black';
                      } else if (showSolutions && active && k !== item.correctKey) {
                        cls = 'border-rose-400 bg-rose-100 text-rose-900';
                      } else if (active) {
                        cls = 'border-[#162647] bg-[#162647] text-white font-bold';
                      }
                      return (
                        <button
                          key={k}
                          type="button"
                          onClick={() => onSelect(item.number, k)}
                          className={`rounded-lg border px-2 py-1.5 text-xs cursor-pointer ${cls}`}
                        >
                          {k}) {item.options[k]}
                        </button>
                      );
                    })}
                  </div>
                  {showSolutions && resolved && (
                    <EvidenceExplanationBox
                      feedback={resolved}
                      isCorrect={ok}
                      onShowInText={onShowInText}
                    />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* SB TEIL 2 — UNIFIED 2-COLUMN DRAG-DROP + TAP */}
        {(() => {
          const sb2SlotKeys = exam.sprachbausteine.teil2.items.map((it) => String(it.number));
          const sb2Assignments: Record<string, string> = {};
          sb2SlotKeys.forEach((sk) => {
            const v = answers[Number(sk)];
            if (v) sb2Assignments[sk] = v;
          });
          const sb2DropState: DropSelectionState = {
            ...createDropSelectionState(sb2Assignments),
            pendingOptionKey: sb2Selection.pendingOptionKey,
            activeSlotKey: sb2Selection.activeSlotKey,
          };
          const commitSb2State = (next: DropSelectionState) => {
            setSb2Selection({ pendingOptionKey: next.pendingOptionKey, activeSlotKey: next.activeSlotKey });
            onReplaceSlotGroup(sb2SlotKeys, next.assignments);
          };

          return (
            <div className="space-y-4">
              <div className="rounded-2xl border border-slate-200 bg-white px-5 py-3.5 shadow-xs">
                <span className="rounded-md bg-indigo-100 px-2.5 py-0.5 text-[11px] font-black uppercase text-indigo-900">
                  Sprachbausteine Teil 2 (15 Punkte · Lücken 31–40 · Wortkasten a–o)
                </span>
                <h2 className="font-display text-lg font-extrabold text-[#162647] mt-1">
                  {exam.sprachbausteine.teil2.title}
                </h2>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
                {/* LEFT COLUMN: CLOZE TEXT + GAP CARDS */}
                <div className="lg:col-span-7 space-y-4">
                  <div className="rounded-2xl border border-l-4 border-slate-200 border-l-[#25509A] bg-white p-5 whitespace-pre-line text-sm text-slate-800 leading-relaxed shadow-xs">
                    {renderClozeWithGapEvidence(
                      exam.sprachbausteine.teil2.bodyWithGaps,
                      showSolutions,
                      activeAnchorId,
                      sb2Solutions,
                      'telc-b1-sb2'
                    )}
                  </div>

                  <div className="space-y-3">
                    {exam.sprachbausteine.teil2.items.map((item) => {
                      const slotKey = String(item.number);
                      const chosen = sb2Assignments[slotKey] ?? '';
                      const ok = chosen === item.correctKey;
                      const chosenWord = exam.sprachbausteine.teil2.wordBank.find(
                        (w) => w.key === chosen
                      )?.word;
                      const rightWord =
                        exam.sprachbausteine.teil2.wordBank.find((w) => w.key === item.correctKey)
                          ?.word ?? item.correctKey.toUpperCase();
                      const resolved = showSolutions
                        ? {
                            ...resolveExamTaskFeedback({
                              kind: 'sprachbausteine-2',
                              taskNumber: item.number,
                              correctAnswerLabel: `${item.correctKey.toUpperCase()}) ${rightWord}`,
                              correctAnswerText: rightWord,
                              gapNumber: item.number,
                              sourceText: exam.sprachbausteine.teil2.bodyWithGaps,
                              authoredEvidenceQuote: item.evidenceQuote,
                              authoredExplanationDe: item.explanationDe,
                              authoredExplanationAr: item.explanationAr,
                              anchorIdPrefix: 'telc-b1-sb2',
                            }),
                            anchorId: `telc-b1-sb2-task-${item.number}`,
                          }
                        : null;
                      return (
                        <div
                          key={item.number}
                          className={`rounded-2xl border border-l-4 bg-white p-3.5 sm:p-4 shadow-xs space-y-2.5 ${
                            showSolutions
                              ? ok
                                ? 'border-emerald-300 border-l-emerald-500'
                                : 'border-rose-300 border-l-rose-500'
                              : 'border-slate-200 border-l-[#25509A]'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="inline-flex h-6 items-center rounded-md bg-[#162647] px-2 text-xs font-black text-white">
                              Lücke [{item.number}]
                            </span>
                          </div>
                          <DropZoneSlot
                            slotKey={slotKey}
                            compact
                            ariaLabel={`Antwortfeld für Lücke ${item.number}`}
                            assignedKey={chosen || null}
                            assignedLabel={chosenWord ?? null}
                            isActiveSlot={sb2DropState.activeSlotKey === slotKey}
                            hasPendingOption={Boolean(sb2DropState.pendingOptionKey)}
                            pendingOptionHint={sb2DropState.pendingOptionKey}
                            isEvaluated={showSolutions}
                            isCorrect={ok}
                            correctKey={item.correctKey}
                            correctLabel={rightWord}
                            onDropOption={(optKey) =>
                              commitSb2State(applyOptionDrop(sb2DropState, slotKey, optKey))
                            }
                            onClickSlot={() =>
                              commitSb2State(applySlotClick(sb2DropState, slotKey))
                            }
                            onClearSlot={() =>
                              commitSb2State(clearSlotSelection(sb2DropState, slotKey))
                            }
                          />
                          {showSolutions && resolved && (
                            <EvidenceExplanationBox
                              feedback={resolved}
                              isCorrect={ok}
                              onShowInText={onShowInText}
                            />
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* RIGHT COLUMN (STICKY): WORD BANK (a–o) */}
                <aside className="lg:col-span-5 lg:sticky lg:top-24 rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-xs space-y-3">
                  <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-2.5">
                    <h3 className="font-display text-sm font-extrabold text-[#162647]">
                      Wortkasten (a–o)
                    </h3>
                    <span className="text-[11px] font-bold text-slate-500">
                      Ziehen oder anklicken
                    </span>
                  </div>
                  <div className="space-y-1.5">
                    {exam.sprachbausteine.teil2.wordBank.map((w) => {
                      const usedSlots = getOptionUsageSlots(sb2Assignments, w.key);
                      return (
                        <DraggableBankOption
                          key={w.key}
                          optionKey={w.key}
                          label={w.word}
                          compact
                          usedInLabel={
                            usedSlots.length > 0 ? `[${usedSlots.join(', ')}]` : null
                          }
                          isPending={sb2DropState.pendingOptionKey === w.key}
                          isEvaluated={showSolutions}
                          onClick={() =>
                            commitSb2State(applyBankOptionClick(sb2DropState, w.key))
                          }
                        />
                      );
                    })}
                  </div>
                </aside>
              </div>
            </div>
          );
        })()}
      </div>
    );
  }

  if (section === 'hoeren') {
    const parts = [
      { key: 't1', badge: 'Hörverstehen Teil 1 · Globalverstehen (25 Pkt. · 41–45)', data: exam.hoerverstehen.teil1 },
      { key: 't2', badge: 'Hörverstehen Teil 2 · Detailverstehen (25 Pkt. · 46–55)', data: exam.hoerverstehen.teil2 },
      { key: 't3', badge: 'Hörverstehen Teil 3 · Selektives Verstehen (25 Pkt. · 56–60)', data: exam.hoerverstehen.teil3 },
    ];
    return (
      <div className="space-y-6">
        {parts.map((part) => {
          const transcriptText = part.data.transcript.map((l) => l.text).join('\n');
          const fbMap = new Map<number, ResolvedExamExplanation>();
          const anchors: ExamEvidenceAnchor[] = [];
          if (showSolutions) {
            part.data.statements.forEach((st) => {
              const fb = resolveExamTaskFeedback({
                kind: 'hoeren',
                taskNumber: st.number,
                correctAnswerLabel: st.correctKey === 'richtig' ? 'Richtig (+)' : 'Falsch (−)',
                isTrueFalse: true,
                expectedBoolean: st.correctKey === 'richtig',
                promptText: st.statement,
                sourceText: transcriptText,
                authoredEvidenceQuote: st.evidenceQuote,
                authoredExplanationDe: st.explanationDe,
                authoredExplanationAr: st.explanationAr,
                anchorIdPrefix: `telc-b1-h-${part.key}`,
              });
              fbMap.set(st.number, fb);
              if (fb.evidenceQuote && fb.anchorId) {
                anchors.push({
                  taskNumber: st.number,
                  badgeLabel: fb.badgeLabel,
                  quote: fb.evidenceQuote,
                  anchorId: fb.anchorId,
                  isCorrect: answers[st.number] === st.correctKey,
                });
              }
            });
          }
          return (
            <div key={part.key} className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4">
              <div>
                <span className="rounded-md bg-rose-100 px-2.5 py-0.5 text-[11px] font-black uppercase text-[#C81E1E]">
                  {part.badge}
                </span>
                <p className="text-xs text-slate-600 mt-1">{part.data.instructionDe}</p>
              </div>
              <TelcTtsAudioBlock
                blockId={`${exam.id}-${part.key}`}
                title={part.data.title}
                transcript={part.data.transcript}
                anchors={anchors}
                activeAnchorId={activeAnchorId}
                forceOpenSignal={transcriptOpenSignal}
                autoResetSignal={transcriptResetSignal}
              />
              <RfQuestionList
                items={part.data.statements}
                answers={answers}
                onSelect={onSelect}
                showSolutions={showSolutions}
                plusMinusLabels
                feedbackByNumber={fbMap}
                onShowInText={onShowInText}
                showInTextLabel="Stelle im Hörtext zeigen"
              />
            </div>
          );
        })}
      </div>
    );
  }

  if (section === 'schreiben') {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4">
        <div>
          <span className="rounded-md bg-amber-100 px-2.5 py-0.5 text-[11px] font-black uppercase text-amber-900">
            Schriftlicher Ausdruck · 30 Min. · 45 Punkte
          </span>
          <h2 className="font-display text-lg font-extrabold text-[#162647] mt-1">
            {exam.schreiben.title}
          </h2>
          <p className="text-xs text-slate-600 mt-0.5">{exam.schreiben.instructionDe}</p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 space-y-1.5">
          <p className="text-xs font-black text-slate-500">Von: {exam.schreiben.incomingSender}</p>
          <p className="whitespace-pre-line text-sm text-[#162647] leading-relaxed">
            {exam.schreiben.incomingText}
          </p>
        </div>

        <div className="rounded-xl border border-amber-200 bg-amber-50/50 p-4 space-y-2">
          <p className="text-xs font-black uppercase text-amber-900">4 Pflicht-Leitpunkte</p>
          <ul className="list-disc pl-5 text-xs sm:text-sm text-[#162647] space-y-1">
            {exam.schreiben.leitpunkte.map((pt, i) => (
              <li key={i}>{pt}</li>
            ))}
          </ul>
          <div className="pt-2 border-t border-amber-200/70">
            <p className="text-[11px] font-black uppercase text-slate-500 mb-1">Nützliche B1-Redemittel</p>
            <div className="flex flex-wrap gap-1.5">
              {exam.schreiben.redemittel.map((r, i) => (
                <span key={i} className="rounded-lg bg-white border border-amber-200 px-2.5 py-1 text-xs text-slate-700">
                  {r}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs font-extrabold">
            <span className="text-[#162647]">Deine E-Mail / Antwort</span>
            <span className={writingEval.meetsLength ? 'text-emerald-700' : 'text-amber-700'}>
              {writingEval.wordCount} Wörter (Ziel: mind. {exam.schreiben.minWords} Wörter) · Schätzung: {writingEval.estimatedPoints}/45 Pkt.
            </span>
          </div>
          <textarea
            data-testid="telc-writing-textarea"
            rows={10}
            value={writingDraft}
            onChange={(e) => onChangeWriting(e.target.value)}
            placeholder="Schreibe hier deine vollständige B1-E-Mail mit Anrede, allen vier Punkten und Gruß..."
            className="w-full rounded-xl border border-slate-300 bg-white p-3.5 text-sm text-[#162647] focus:outline-none focus:ring-2 focus:ring-[#162647]"
          />
          <p className="text-xs text-slate-600">{writingEval.feedbackDe}</p>
        </div>

        <button
          type="button"
          data-testid="telc-writing-model-btn"
          onClick={onToggleModelWriting}
          className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-emerald-300 bg-emerald-50 hover:bg-emerald-100 px-4 text-xs font-extrabold text-emerald-900 cursor-pointer"
        >
          {showModelWriting ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
          <span>{showModelWriting ? 'B1-Musterlösung ausblenden' : 'B1-Musterlösung anzeigen'}</span>
        </button>

        {showModelWriting && (
          <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-4 whitespace-pre-line text-sm text-[#162647] leading-relaxed">
            {exam.schreiben.modelSolution}
          </div>
        )}
      </div>
    );
  }

  if (section === 'sprechen') {
    const sp = exam.sprechen;
    return (
      <div className="space-y-5">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3">
          <span className="rounded-md bg-emerald-100 px-2.5 py-0.5 text-[11px] font-black uppercase text-emerald-900">
            {sp.teil1.title}
          </span>
          <p className="text-xs text-slate-600">{sp.teil1.instructionDe}</p>
          <div className="flex flex-wrap gap-2">
            {sp.teil1.prompts.map((p, i) => (
              <span key={i} className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-bold text-[#162647]">
                {p}
              </span>
            ))}
          </div>
          <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-3.5 space-y-1.5">
            <p className="text-[11px] font-black uppercase text-slate-500">Musterdialog</p>
            {sp.teil1.sampleDialogue.map((d, i) => (
              <p key={i} className="text-xs sm:text-sm text-slate-700">
                <strong className="text-[#162647]">{d.speaker}:</strong> {d.text}
              </p>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3">
          <span className="rounded-md bg-emerald-100 px-2.5 py-0.5 text-[11px] font-black uppercase text-emerald-900">
            {sp.teil2.title}
          </span>
          <h3 className="font-display text-base font-extrabold text-[#162647]">{sp.teil2.topicTitle}</h3>
          <blockquote className="rounded-xl border-l-4 border-[#C81E1E] bg-rose-50/50 px-4 py-3 text-sm font-semibold italic text-[#162647]">
            {sp.teil2.impulseStatement}
          </blockquote>
          <ul className="list-disc pl-5 text-xs sm:text-sm text-slate-700 space-y-1">
            {sp.teil2.partnerQuestions.map((q, i) => (
              <li key={i}>{q}</li>
            ))}
          </ul>
          <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-3.5 text-xs sm:text-sm text-slate-700 leading-relaxed">
            <strong className="text-[#162647] block mb-1">Musterbeitrag (B1):</strong>
            {sp.teil2.sampleAnswer}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3">
          <span className="rounded-md bg-emerald-100 px-2.5 py-0.5 text-[11px] font-black uppercase text-emerald-900">
            {sp.teil3.title}
          </span>
          <p className="text-sm font-bold text-[#162647]">{sp.teil3.scenario}</p>
          <ul className="list-disc pl-5 text-xs sm:text-sm text-slate-700 space-y-1">
            {sp.teil3.planningPoints.map((pt, i) => (
              <li key={i}>{pt}</li>
            ))}
          </ul>
          <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-3.5 space-y-1.5">
            <p className="text-[11px] font-black uppercase text-slate-500">Musterdialog Planung</p>
            {sp.teil3.sampleDialogue.map((d, i) => (
              <p key={i} className="text-xs sm:text-sm text-slate-700">
                <strong className="text-[#162647]">{d.speaker}:</strong> {d.text}
              </p>
            ))}
          </div>

          <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
            <label className="text-xs font-extrabold text-[#162647]">
              Selbsteinschätzung Mündlicher Ausdruck (0–75 Pkt., mind. 45 für Bestanden):{' '}
              <span className="text-[#C81E1E]">{speakingPoints} Pkt.</span>
            </label>
            <input
              type="range"
              min={0}
              max={75}
              value={speakingPoints}
              onChange={(e) => onChangeSpeakingPoints(Number(e.target.value))}
              className="w-52 accent-[#162647]"
            />
          </div>
        </div>
      </div>
    );
  }

  return null;
}

/* ============================================================================
 * A2 SECTION RENDERER
 * ========================================================================== */
function A2SectionRenderer({
  exam,
  section,
  answers,
  onSelect,
  onReplaceSlotGroup,
  formAnswers,
  onChangeFormGap,
  showSolutions,
  activeAnchorId,
  onShowInText,
  transcriptOpenSignal,
  transcriptResetSignal,
  writingDraft,
  onChangeWriting,
  writingEval,
  showModelWriting,
  onToggleModelWriting,
  speakingPoints,
  onChangeSpeakingPoints,
}: {
  exam: TelcA2OfficialExam;
  section: RunnerSectionId;
  answers: Record<number, string>;
  onSelect: (num: number, key: string) => void;
  onReplaceSlotGroup: (slotKeys: string[], nextAssignments: Record<string, string>) => void;
  formAnswers: Record<number, string>;
  onChangeFormGap: (num: number, val: string) => void;
  showSolutions: boolean;
  activeAnchorId: string | null;
  onShowInText: (anchorId: string) => void;
  transcriptOpenSignal: number;
  transcriptResetSignal: number;
  writingDraft: string;
  onChangeWriting: (v: string) => void;
  writingEval: ReturnType<typeof evaluateTelcWritingDraft>;
  showModelWriting: boolean;
  onToggleModelWriting: () => void;
  speakingPoints: number;
  onChangeSpeakingPoints: (v: number) => void;
}) {
  const [a2L3Sel, setA2L3Sel] = useState<{ pendingOptionKey: string | null; activeSlotKey: string | null }>({
    pendingOptionKey: null,
    activeSlotKey: null,
  });

  useEffect(() => {
    setA2L3Sel({ pendingOptionKey: null, activeSlotKey: null });
  }, [exam.id, section, showSolutions]);

  if (section === 'hoeren') {
    const h1Text = exam.hoeren.teil1.transcript.map((l) => l.text).join('\n');
    const h1Fb = new Map<number, ResolvedExamExplanation>();
    const h1Anchors: ExamEvidenceAnchor[] = [];
    const h2Text = exam.hoeren.teil2.transcript.map((l) => l.text).join('\n');
    const h2Fb = new Map<number, ResolvedExamExplanation>();
    const h2Anchors: ExamEvidenceAnchor[] = [];
    const h3Text = exam.hoeren.teil3.transcript.map((l) => l.text).join('\n');
    const h3Fb = new Map<number, ResolvedExamExplanation>();
    const h3Anchors: ExamEvidenceAnchor[] = [];

    if (showSolutions) {
      exam.hoeren.teil1.items.forEach((item) => {
        const fb = resolveExamTaskFeedback({
          kind: 'hoeren',
          taskNumber: item.number,
          correctAnswerLabel: `${item.correctKey.toUpperCase()}) ${item.options[item.correctKey]}`,
          correctAnswerText: item.options[item.correctKey],
          promptText: item.prompt,
          sourceText: h1Text,
          authoredEvidenceQuote: item.evidenceQuote,
          authoredExplanationDe: item.explanationDe,
          authoredExplanationAr: item.explanationAr,
          anchorIdPrefix: 'telc-a2-h1',
        });
        h1Fb.set(item.number, fb);
        if (fb.evidenceQuote && fb.anchorId) {
          h1Anchors.push({
            taskNumber: item.number,
            badgeLabel: fb.badgeLabel,
            quote: fb.evidenceQuote,
            anchorId: fb.anchorId,
            isCorrect: answers[item.number] === item.correctKey,
          });
        }
      });

      exam.hoeren.teil2.items.forEach((item) => {
        const opt = exam.hoeren.teil2.options.find((o) => o.key === item.correctKey);
        const fb = resolveExamTaskFeedback({
          kind: 'hoeren',
          taskNumber: item.number,
          correctAnswerLabel: `${item.correctKey.toUpperCase()}) ${opt?.label ?? ''}`,
          correctAnswerText: opt?.label,
          promptText: item.prompt,
          sourceText: h2Text,
          authoredEvidenceQuote: item.evidenceQuote,
          authoredExplanationDe: item.explanationDe,
          authoredExplanationAr: item.explanationAr,
          anchorIdPrefix: 'telc-a2-h2',
        });
        h2Fb.set(item.number, fb);
        if (fb.evidenceQuote && fb.anchorId) {
          h2Anchors.push({
            taskNumber: item.number,
            badgeLabel: fb.badgeLabel,
            quote: fb.evidenceQuote,
            anchorId: fb.anchorId,
            isCorrect: answers[item.number] === item.correctKey,
          });
        }
      });

      exam.hoeren.teil3.items.forEach((item) => {
        const fb = resolveExamTaskFeedback({
          kind: 'hoeren',
          taskNumber: item.number,
          correctAnswerLabel: `${item.correctKey.toUpperCase()}) ${item.options[item.correctKey]}`,
          correctAnswerText: item.options[item.correctKey],
          promptText: item.prompt,
          sourceText: h3Text,
          authoredEvidenceQuote: item.evidenceQuote,
          authoredExplanationDe: item.explanationDe,
          authoredExplanationAr: item.explanationAr,
          anchorIdPrefix: 'telc-a2-h3',
        });
        h3Fb.set(item.number, fb);
        if (fb.evidenceQuote && fb.anchorId) {
          h3Anchors.push({
            taskNumber: item.number,
            badgeLabel: fb.badgeLabel,
            quote: fb.evidenceQuote,
            anchorId: fb.anchorId,
            isCorrect: answers[item.number] === item.correctKey,
          });
        }
      });
    }

    return (
      <div className="space-y-6">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4">
          <span className="rounded-md bg-rose-100 px-2.5 py-0.5 text-[11px] font-black uppercase text-[#C81E1E]">
            Hören Teil 1 · 5 Alltagsansagen (5 Punkte · Aufgaben 1–5)
          </span>
          <p className="text-xs text-slate-600">{exam.hoeren.teil1.instructionDe}</p>
          <TelcTtsAudioBlock
            blockId={`${exam.id}-h1`}
            title="Hören Teil 1 – Durchsagen & Nachrichten"
            transcript={exam.hoeren.teil1.transcript}
            anchors={h1Anchors}
            activeAnchorId={activeAnchorId}
            forceOpenSignal={transcriptOpenSignal}
            autoResetSignal={transcriptResetSignal}
          />
          <McQuestionList
            items={exam.hoeren.teil1.items}
            answers={answers}
            onSelect={onSelect}
            showSolutions={showSolutions}
            feedbackByNumber={h1Fb}
            onShowInText={onShowInText}
            showInTextLabel="Stelle im Hörtext zeigen"
          />
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4">
          <span className="rounded-md bg-rose-100 px-2.5 py-0.5 text-[11px] font-black uppercase text-[#C81E1E]">
            Hören Teil 2 · Alltagsgespräch Zuordnung (5 Punkte · Aufgaben 6–10)
          </span>
          <p className="text-xs text-slate-600">{exam.hoeren.teil2.instructionDe}</p>
          <TelcTtsAudioBlock
            blockId={`${exam.id}-h2`}
            title={exam.hoeren.teil2.conversationTitle}
            transcript={exam.hoeren.teil2.transcript}
            anchors={h2Anchors}
            activeAnchorId={activeAnchorId}
            forceOpenSignal={transcriptOpenSignal}
            autoResetSignal={transcriptResetSignal}
          />
          <div className="flex flex-wrap gap-2 rounded-xl border border-slate-200 bg-[#F8FAFC] p-3">
            {exam.hoeren.teil2.options.map((opt) => (
              <span key={opt.key} className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-bold text-[#162647]">
                <strong className="text-[#C81E1E] uppercase">{opt.key})</strong> {opt.label}
              </span>
            ))}
          </div>
          <div className="space-y-2.5">
            {exam.hoeren.teil2.items.map((item) => {
              const chosen = answers[item.number] ?? '';
              const ok = chosen === item.correctKey;
              const resolved = h2Fb.get(item.number);
              return (
                <div key={item.number} className="rounded-xl border border-slate-200 p-3.5 space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-sm font-extrabold text-[#162647]">
                      <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-[#162647] text-white text-xs font-black mr-2">
                        {item.number}
                      </span>
                      {item.prompt}
                    </span>
                    <div className="flex items-center gap-2">
                      <select
                        value={chosen}
                        onChange={(e) => onSelect(item.number, e.target.value)}
                        className="h-9 rounded-lg border border-slate-300 bg-white px-2.5 text-xs font-bold text-[#162647]"
                      >
                        <option value="">Zuordnen…</option>
                        {exam.hoeren.teil2.options.map((o) => (
                          <option key={o.key} value={o.key}>
                            {o.key.toUpperCase()}) {o.label}
                          </option>
                        ))}
                      </select>
                      {showSolutions && (
                        <span className={`text-xs font-black ${ok ? 'text-emerald-700' : 'text-rose-700'}`}>
                          Lösung: {item.correctKey.toUpperCase()}
                        </span>
                      )}
                    </div>
                  </div>
                  {showSolutions && resolved && (
                    <EvidenceExplanationBox
                      feedback={resolved}
                      isCorrect={ok}
                      onShowInText={onShowInText}
                      showInTextLabel="Stelle im Hörtext zeigen"
                    />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4">
          <span className="rounded-md bg-rose-100 px-2.5 py-0.5 text-[11px] font-black uppercase text-[#C81E1E]">
            Hören Teil 3 · 5 kurze Gespräche (5 Punkte · Aufgaben 11–15)
          </span>
          <p className="text-xs text-slate-600">{exam.hoeren.teil3.instructionDe}</p>
          <TelcTtsAudioBlock
            blockId={`${exam.id}-h3`}
            title="Hören Teil 3 – Kurze Alltagsgespräche"
            transcript={exam.hoeren.teil3.transcript}
            anchors={h3Anchors}
            activeAnchorId={activeAnchorId}
            forceOpenSignal={transcriptOpenSignal}
            autoResetSignal={transcriptResetSignal}
          />
          <McQuestionList
            items={exam.hoeren.teil3.items}
            answers={answers}
            onSelect={onSelect}
            showSolutions={showSolutions}
            feedbackByNumber={h3Fb}
            onShowInText={onShowInText}
            showInTextLabel="Stelle im Hörtext zeigen"
          />
        </div>
      </div>
    );
  }

  if (section === 'lesen') {
    const l1BoardText = exam.lesen.teil1.boardFloors.map((f) => f.departments).join('\n');
    const l1Fb = new Map<number, ResolvedExamExplanation>();
    const l1Anchors: ExamEvidenceAnchor[] = [];
    const l2ArticleText = exam.lesen.teil2.articleParagraphs.join('\n');
    const l2Fb = new Map<number, ResolvedExamExplanation>();
    const l2Anchors: ExamEvidenceAnchor[] = [];
    const l3Fb = new Map<number, ResolvedExamExplanation>();
    const l3AnchorsByAdKey = new Map<string, ExamEvidenceAnchor[]>();

    if (showSolutions) {
      exam.lesen.teil1.items.forEach((item) => {
        const fb = resolveExamTaskFeedback({
          kind: 'lesen-2',
          taskNumber: item.number,
          correctAnswerLabel: `${item.correctKey.toUpperCase()}) ${item.options[item.correctKey]}`,
          correctAnswerText: item.options[item.correctKey],
          promptText: item.prompt,
          sourceText: l1BoardText,
          authoredEvidenceQuote: item.evidenceQuote,
          authoredExplanationDe: item.explanationDe,
          authoredExplanationAr: item.explanationAr,
          anchorIdPrefix: 'telc-a2-l1',
        });
        l1Fb.set(item.number, fb);
        if (fb.evidenceQuote && fb.anchorId) {
          l1Anchors.push({
            taskNumber: item.number,
            badgeLabel: fb.badgeLabel,
            quote: fb.evidenceQuote,
            anchorId: fb.anchorId,
            isCorrect: answers[item.number] === item.correctKey,
          });
        }
      });

      exam.lesen.teil2.items.forEach((item) => {
        const fb = resolveExamTaskFeedback({
          kind: 'lesen-2',
          taskNumber: item.number,
          correctAnswerLabel: item.correctKey === 'richtig' ? 'Richtig' : 'Falsch',
          isTrueFalse: true,
          expectedBoolean: item.correctKey === 'richtig',
          promptText: item.statement,
          sourceText: l2ArticleText,
          authoredEvidenceQuote: item.evidenceQuote,
          authoredExplanationDe: item.explanationDe,
          authoredExplanationAr: item.explanationAr,
          anchorIdPrefix: 'telc-a2-l2',
        });
        l2Fb.set(item.number, fb);
        if (fb.evidenceQuote && fb.anchorId) {
          l2Anchors.push({
            taskNumber: item.number,
            badgeLabel: fb.badgeLabel,
            quote: fb.evidenceQuote,
            anchorId: fb.anchorId,
            isCorrect: answers[item.number] === item.correctKey,
          });
        }
      });

      exam.lesen.teil3.situations.forEach((s) => {
        const matchingAd = exam.lesen.teil3.ads.find((a) => a.key === s.correctKey);
        const fb = resolveExamTaskFeedback({
          kind: 'lesen-3',
          taskNumber: s.number,
          correctAnswerLabel: `${s.correctKey.toUpperCase()}) ${matchingAd?.title ?? ''}`,
          correctAnswerText: matchingAd ? `${matchingAd.title}. ${matchingAd.body}` : undefined,
          promptText: s.text,
          sourceText: matchingAd?.body,
          authoredEvidenceQuote: s.evidenceQuote,
          authoredExplanationDe: s.explanationDe,
          authoredExplanationAr: s.explanationAr,
          anchorIdPrefix: 'telc-a2-l3',
        });
        l3Fb.set(s.number, fb);
        if (fb.evidenceQuote && fb.anchorId) {
          const list = l3AnchorsByAdKey.get(s.correctKey) ?? [];
          list.push({
            taskNumber: s.number,
            badgeLabel: fb.badgeLabel,
            quote: fb.evidenceQuote,
            anchorId: fb.anchorId,
            isCorrect: answers[s.number] === s.correctKey,
          });
          l3AnchorsByAdKey.set(s.correctKey, list);
        }
      });
    }

    return (
      <div className="space-y-6">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4">
          <span className="rounded-md bg-blue-100 px-2.5 py-0.5 text-[11px] font-black uppercase text-[#162647]">
            Lesen Teil 1 · Informationstafel (5 Punkte · Aufgaben 16–20)
          </span>
          <p className="text-xs text-slate-600">{exam.lesen.teil1.instructionDe}</p>
          <div className="rounded-xl border-2 border-[#162647]/20 bg-[#162647] text-white p-4 space-y-2.5">
            <p className="text-xs font-black uppercase tracking-wider text-[#FBBF24]">
              {exam.lesen.teil1.boardTitle}
            </p>
            <div className="divide-y divide-white/15">
              {exam.lesen.teil1.boardFloors.map((f) => (
                <div key={f.levelLabel} className="py-2 flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4 text-xs sm:text-sm">
                  <span className="font-black text-[#FBBF24] sm:w-44 shrink-0">{f.levelLabel}</span>
                  <span className="text-slate-100">
                    <EvidenceHighlightedText
                      text={f.departments}
                      anchors={l1Anchors}
                      activeAnchorId={activeAnchorId}
                      keyPrefix={`a2-l1-${f.levelLabel}`}
                    />
                  </span>
                </div>
              ))}
            </div>
          </div>
          <McQuestionList
            items={exam.lesen.teil1.items}
            answers={answers}
            onSelect={onSelect}
            showSolutions={showSolutions}
            feedbackByNumber={l1Fb}
            onShowInText={onShowInText}
          />
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4">
          <span className="rounded-md bg-blue-100 px-2.5 py-0.5 text-[11px] font-black uppercase text-[#162647]">
            Lesen Teil 2 · Zeitungstext (5 Punkte · Aufgaben 21–25)
          </span>
          <h3 className="font-display text-lg font-extrabold text-[#162647]">
            {exam.lesen.teil2.articleTitle}
          </h3>
          <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 space-y-2.5 text-sm text-slate-700 leading-relaxed">
            {exam.lesen.teil2.articleParagraphs.map((p, i) => (
              <p key={i}>
                <EvidenceHighlightedText
                  text={p}
                  anchors={l2Anchors}
                  activeAnchorId={activeAnchorId}
                  keyPrefix={`a2-l2-p${i}`}
                />
              </p>
            ))}
          </div>
          <RfQuestionList
            items={exam.lesen.teil2.items}
            answers={answers}
            onSelect={onSelect}
            showSolutions={showSolutions}
            feedbackByNumber={l2Fb}
            onShowInText={onShowInText}
          />
        </div>

        {/* A2 LESEN TEIL 3 — UNIFIED 2-COLUMN DRAG-DROP + TAP */}
        {(() => {
          const slotKeys = exam.lesen.teil3.situations.map((s) => String(s.number));
          const slotAssignments: Record<string, string> = {};
          slotKeys.forEach((sk) => {
            const v = answers[Number(sk)];
            if (v) slotAssignments[sk] = v;
          });
          const dropState: DropSelectionState = {
            ...createDropSelectionState(slotAssignments),
            pendingOptionKey: a2L3Sel.pendingOptionKey,
            activeSlotKey: a2L3Sel.activeSlotKey,
          };
          const commitA2L3 = (next: DropSelectionState) => {
            setA2L3Sel({ pendingOptionKey: next.pendingOptionKey, activeSlotKey: next.activeSlotKey });
            onReplaceSlotGroup(slotKeys, next.assignments);
          };

          return (
            <div className="space-y-4">
              <div className="rounded-2xl border border-slate-200 bg-white px-5 py-3.5 shadow-xs">
                <span className="rounded-md bg-blue-100 px-2.5 py-0.5 text-[11px] font-black uppercase text-[#162647]">
                  Lesen Teil 3 · Anzeigen a–h (5 Punkte · Aufgaben 26–30)
                </span>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
                <div className="lg:col-span-7 space-y-3.5">
                  {exam.lesen.teil3.situations.map((s) => {
                    const sk = String(s.number);
                    const chosen = slotAssignments[sk] ?? '';
                    const ok = chosen === s.correctKey;
                    const chosenAd = exam.lesen.teil3.ads.find((a) => a.key === chosen);
                    const correctAd = exam.lesen.teil3.ads.find((a) => a.key === s.correctKey);
                    const resolved = l3Fb.get(s.number);
                    return (
                      <article
                        key={s.number}
                        className={`rounded-2xl border border-l-4 bg-white p-4 shadow-xs space-y-3 ${
                          showSolutions
                            ? ok
                              ? 'border-emerald-300 border-l-emerald-500'
                              : 'border-rose-300 border-l-rose-500'
                            : 'border-slate-200 border-l-[#25509A]'
                        }`}
                      >
                        <DropZoneSlot
                          slotKey={sk}
                          ariaLabel={`Antwortfeld für Situation ${s.number}`}
                          assignedKey={chosen || null}
                          assignedLabel={chosenAd?.title ?? null}
                          isActiveSlot={dropState.activeSlotKey === sk}
                          hasPendingOption={Boolean(dropState.pendingOptionKey)}
                          pendingOptionHint={dropState.pendingOptionKey}
                          isEvaluated={showSolutions}
                          isCorrect={ok}
                          correctKey={s.correctKey}
                          correctLabel={correctAd?.title}
                          onDropOption={(optKey) =>
                            commitA2L3(applyOptionDrop(dropState, sk, optKey))
                          }
                          onClickSlot={() =>
                            commitA2L3(applySlotClick(dropState, sk))
                          }
                          onClearSlot={() =>
                            commitA2L3(clearSlotSelection(dropState, sk))
                          }
                        />
                        <p className="text-sm font-semibold text-[#162647]">
                          <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-[#162647] text-white text-xs font-black mr-2">
                            {s.number}
                          </span>
                          {s.text}
                        </p>
                        {showSolutions && resolved && (
                          <EvidenceExplanationBox
                            feedback={resolved}
                            isCorrect={ok}
                            onShowInText={onShowInText}
                          />
                        )}
                      </article>
                    );
                  })}
                </div>

                <aside className="lg:col-span-5 lg:sticky lg:top-24 rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-xs space-y-3">
                  <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-2.5">
                    <h3 className="font-display text-sm font-extrabold text-[#162647]">
                      Anzeigen (a–h)
                    </h3>
                    <span className="text-[11px] font-bold text-slate-500">
                      Ziehen oder anklicken
                    </span>
                  </div>
                  <div className="space-y-2">
                    {exam.lesen.teil3.ads.map((ad) => {
                      const usedSlots = getOptionUsageSlots(slotAssignments, ad.key);
                      return (
                        <DraggableBankOption
                          key={ad.key}
                          optionKey={ad.key}
                          label={ad.title}
                          subContent={
                            <p className="text-xs text-slate-600 font-normal">
                              <EvidenceHighlightedText
                                text={ad.body}
                                anchors={l3AnchorsByAdKey.get(ad.key) ?? []}
                                activeAnchorId={activeAnchorId}
                                keyPrefix={`a2-l3-ad-${ad.key}`}
                              />
                            </p>
                          }
                          usedInLabel={
                            usedSlots.length > 0 ? `Aufg. ${usedSlots.join(', ')}` : null
                          }
                          isPending={dropState.pendingOptionKey === ad.key}
                          isEvaluated={showSolutions}
                          onClick={() =>
                            commitA2L3(applyBankOptionClick(dropState, ad.key))
                          }
                        />
                      );
                    })}
                  </div>
                </aside>
              </div>
            </div>
          );
        })()}
      </div>
    );
  }

  if (section === 'schreiben') {
    return (
      <div className="space-y-6">
        <FormularSection
          title={exam.schreiben.teil1.formTitle}
          instruction={exam.schreiben.teil1.instructionDe}
          contextText={exam.schreiben.teil1.contextText}
          gaps={exam.schreiben.teil1.gaps}
          formAnswers={formAnswers}
          onChangeGap={onChangeFormGap}
          showSolutions={showSolutions}
        />

        <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4">
          <div>
            <span className="rounded-md bg-amber-100 px-2.5 py-0.5 text-[11px] font-black uppercase text-amber-900">
              Schreiben Teil 2 · Kurze Mitteilung / E-Mail (10 Punkte)
            </span>
            <p className="text-sm font-bold text-[#162647] mt-1.5">{exam.schreiben.teil2.situation}</p>
            <p className="text-xs text-slate-500">{exam.schreiben.teil2.instructionDe}</p>
          </div>
          <ul className="list-disc pl-5 text-xs sm:text-sm text-[#162647] space-y-1 rounded-xl border border-amber-200 bg-amber-50/50 p-3.5">
            {exam.schreiben.teil2.leitpunkte.map((p, i) => (
              <li key={i}>{p}</li>
            ))}
          </ul>
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-extrabold">
              <span className="text-[#162647]">Deine Nachricht</span>
              <span className={writingEval.meetsLength ? 'text-emerald-700' : 'text-amber-700'}>
                {writingEval.wordCount} Wörter (Ziel: mind. {exam.schreiben.teil2.minWords}) · {writingEval.estimatedPoints}/10 Pkt.
              </span>
            </div>
            <textarea
              data-testid="telc-writing-textarea"
              rows={7}
              value={writingDraft}
              onChange={(e) => onChangeWriting(e.target.value)}
              placeholder="Schreibe hier deine E-Mail zu allen drei Punkten..."
              className="w-full rounded-xl border border-slate-300 bg-white p-3.5 text-sm text-[#162647]"
            />
          </div>
          <button
            type="button"
            onClick={onToggleModelWriting}
            className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-emerald-300 bg-emerald-50 px-4 text-xs font-extrabold text-emerald-900 cursor-pointer"
          >
            {showModelWriting ? 'Musterlösung ausblenden' : 'A2-Musterlösung anzeigen'}
          </button>
          {showModelWriting && (
            <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-4 whitespace-pre-line text-sm text-[#162647]">
              {exam.schreiben.teil2.modelSolution}
            </div>
          )}
        </div>
      </div>
    );
  }

  if (section === 'sprechen') {
    const sp = exam.sprechen;
    return (
      <div className="space-y-5">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3">
          <span className="rounded-md bg-emerald-100 px-2.5 py-0.5 text-[11px] font-black uppercase text-emerald-900">
            {sp.teil1.title}
          </span>
          <p className="text-xs text-slate-600">{sp.teil1.instructionDe}</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {sp.teil1.keywordCards.map((c) => (
              <div key={c.keyword} className="rounded-xl border border-emerald-200 bg-emerald-50/40 p-3.5 space-y-1">
                <span className="inline-block rounded-md bg-[#162647] px-2 py-0.5 text-xs font-black text-[#FBBF24]">
                  {c.keyword}
                </span>
                <p className="text-xs font-bold text-[#162647] pt-1">Frage: {c.sampleQuestion}</p>
                <p className="text-xs text-slate-600">Antwort: {c.sampleAnswer}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3">
          <span className="rounded-md bg-emerald-100 px-2.5 py-0.5 text-[11px] font-black uppercase text-emerald-900">
            {sp.teil2.title}
          </span>
          <h3 className="font-display text-base font-extrabold text-[#162647]">{sp.teil2.topicCardTitle}</h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {sp.teil2.guidingPoints.map((pt, i) => (
              <div key={i} className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-2.5 text-xs font-bold text-[#162647] text-center">
                {pt}
              </div>
            ))}
          </div>
          <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-3.5 text-xs sm:text-sm text-slate-700 leading-relaxed">
            <strong className="text-[#162647] block mb-1">Musterantwort (A2):</strong>
            {sp.teil2.sampleMonologue}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3">
          <span className="rounded-md bg-emerald-100 px-2.5 py-0.5 text-[11px] font-black uppercase text-emerald-900">
            {sp.teil3.title}
          </span>
          <p className="text-sm font-bold text-[#162647]">{sp.teil3.scenario}</p>
          <p className="text-xs text-slate-600">Termin-Hinweis: {sp.teil3.scheduleHint}</p>
          <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-3.5 space-y-1.5">
            {sp.teil3.sampleDialogue.map((d, i) => (
              <p key={i} className="text-xs sm:text-sm text-slate-700">
                <strong className="text-[#162647]">{d.speaker}:</strong> {d.text}
              </p>
            ))}
          </div>
          <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
            <label className="text-xs font-extrabold text-[#162647]">
              Selbsteinschätzung Sprechen (0–15 Pkt.): <span className="text-[#C81E1E]">{speakingPoints} Pkt.</span>
            </label>
            <input
              type="range"
              min={0}
              max={15}
              value={speakingPoints}
              onChange={(e) => onChangeSpeakingPoints(Number(e.target.value))}
              className="w-48 accent-[#162647]"
            />
          </div>
        </div>
      </div>
    );
  }

  return null;
}

/* ============================================================================
 * A1 SECTION RENDERER
 * ========================================================================== */
function A1SectionRenderer({
  exam,
  section,
  answers,
  onSelect,
  formAnswers,
  onChangeFormGap,
  showSolutions,
  activeAnchorId,
  onShowInText,
  transcriptOpenSignal,
  transcriptResetSignal,
  writingDraft,
  onChangeWriting,
  writingEval,
  showModelWriting,
  onToggleModelWriting,
  speakingPoints,
  onChangeSpeakingPoints,
}: {
  exam: TelcA1OfficialExam;
  section: RunnerSectionId;
  answers: Record<number, string>;
  onSelect: (num: number, key: string) => void;
  formAnswers: Record<number, string>;
  onChangeFormGap: (num: number, val: string) => void;
  showSolutions: boolean;
  activeAnchorId: string | null;
  onShowInText: (anchorId: string) => void;
  transcriptOpenSignal: number;
  transcriptResetSignal: number;
  writingDraft: string;
  onChangeWriting: (v: string) => void;
  writingEval: ReturnType<typeof evaluateTelcWritingDraft>;
  showModelWriting: boolean;
  onToggleModelWriting: () => void;
  speakingPoints: number;
  onChangeSpeakingPoints: (v: number) => void;
}) {
  if (section === 'hoeren') {
    const h1Text = exam.hoeren.teil1.transcript.map((l) => l.text).join('\n');
    const h1Fb = new Map<number, ResolvedExamExplanation>();
    const h1Anchors: ExamEvidenceAnchor[] = [];
    const h2Text = exam.hoeren.teil2.transcript.map((l) => l.text).join('\n');
    const h2Fb = new Map<number, ResolvedExamExplanation>();
    const h2Anchors: ExamEvidenceAnchor[] = [];
    const h3Text = exam.hoeren.teil3.transcript.map((l) => l.text).join('\n');
    const h3Fb = new Map<number, ResolvedExamExplanation>();
    const h3Anchors: ExamEvidenceAnchor[] = [];

    if (showSolutions) {
      exam.hoeren.teil1.items.forEach((item) => {
        const fb = resolveExamTaskFeedback({
          kind: 'hoeren',
          taskNumber: item.number,
          correctAnswerLabel: `${item.correctKey.toUpperCase()}) ${item.options[item.correctKey]}`,
          correctAnswerText: item.options[item.correctKey],
          promptText: item.prompt,
          sourceText: h1Text,
          authoredEvidenceQuote: item.evidenceQuote,
          authoredExplanationDe: item.explanationDe,
          authoredExplanationAr: item.explanationAr,
          anchorIdPrefix: 'telc-a1-h1',
        });
        h1Fb.set(item.number, fb);
        if (fb.evidenceQuote && fb.anchorId) {
          h1Anchors.push({
            taskNumber: item.number,
            badgeLabel: fb.badgeLabel,
            quote: fb.evidenceQuote,
            anchorId: fb.anchorId,
            isCorrect: answers[item.number] === item.correctKey,
          });
        }
      });

      exam.hoeren.teil2.items.forEach((item) => {
        const fb = resolveExamTaskFeedback({
          kind: 'hoeren',
          taskNumber: item.number,
          correctAnswerLabel: item.correctKey === 'richtig' ? 'Richtig' : 'Falsch',
          isTrueFalse: true,
          expectedBoolean: item.correctKey === 'richtig',
          promptText: item.statement,
          sourceText: h2Text,
          authoredEvidenceQuote: item.evidenceQuote,
          authoredExplanationDe: item.explanationDe,
          authoredExplanationAr: item.explanationAr,
          anchorIdPrefix: 'telc-a1-h2',
        });
        h2Fb.set(item.number, fb);
        if (fb.evidenceQuote && fb.anchorId) {
          h2Anchors.push({
            taskNumber: item.number,
            badgeLabel: fb.badgeLabel,
            quote: fb.evidenceQuote,
            anchorId: fb.anchorId,
            isCorrect: answers[item.number] === item.correctKey,
          });
        }
      });

      exam.hoeren.teil3.items.forEach((item) => {
        const fb = resolveExamTaskFeedback({
          kind: 'hoeren',
          taskNumber: item.number,
          correctAnswerLabel: `${item.correctKey.toUpperCase()}) ${item.options[item.correctKey]}`,
          correctAnswerText: item.options[item.correctKey],
          promptText: item.prompt,
          sourceText: h3Text,
          authoredEvidenceQuote: item.evidenceQuote,
          authoredExplanationDe: item.explanationDe,
          authoredExplanationAr: item.explanationAr,
          anchorIdPrefix: 'telc-a1-h3',
        });
        h3Fb.set(item.number, fb);
        if (fb.evidenceQuote && fb.anchorId) {
          h3Anchors.push({
            taskNumber: item.number,
            badgeLabel: fb.badgeLabel,
            quote: fb.evidenceQuote,
            anchorId: fb.anchorId,
            isCorrect: answers[item.number] === item.correctKey,
          });
        }
      });
    }

    return (
      <div className="space-y-6">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4">
          <span className="rounded-md bg-rose-100 px-2.5 py-0.5 text-[11px] font-black uppercase text-[#C81E1E]">
            Hören Teil 1 · 6 kurze Alltagsgespräche (6 Punkte · Aufgaben 1–6)
          </span>
          <TelcTtsAudioBlock
            blockId={`${exam.id}-a1-h1`}
            title="Hören Teil 1 – Alltagsgespräche"
            transcript={exam.hoeren.teil1.transcript}
            anchors={h1Anchors}
            activeAnchorId={activeAnchorId}
            forceOpenSignal={transcriptOpenSignal}
            autoResetSignal={transcriptResetSignal}
          />
          <McQuestionList
            items={exam.hoeren.teil1.items}
            answers={answers}
            onSelect={onSelect}
            showSolutions={showSolutions}
            feedbackByNumber={h1Fb}
            onShowInText={onShowInText}
            showInTextLabel="Stelle im Hörtext zeigen"
          />
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4">
          <span className="rounded-md bg-rose-100 px-2.5 py-0.5 text-[11px] font-black uppercase text-[#C81E1E]">
            Hören Teil 2 · 4 Durchsagen (4 Punkte · Aufgaben 7–10)
          </span>
          <TelcTtsAudioBlock
            blockId={`${exam.id}-a1-h2`}
            title="Hören Teil 2 – Bahnhof, Flughafen & Supermarkt"
            transcript={exam.hoeren.teil2.transcript}
            anchors={h2Anchors}
            activeAnchorId={activeAnchorId}
            forceOpenSignal={transcriptOpenSignal}
            autoResetSignal={transcriptResetSignal}
          />
          <RfQuestionList
            items={exam.hoeren.teil2.items}
            answers={answers}
            onSelect={onSelect}
            showSolutions={showSolutions}
            feedbackByNumber={h2Fb}
            onShowInText={onShowInText}
            showInTextLabel="Stelle im Hörtext zeigen"
          />
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4">
          <span className="rounded-md bg-rose-100 px-2.5 py-0.5 text-[11px] font-black uppercase text-[#C81E1E]">
            Hören Teil 3 · 5 Telefonnachrichten (5 Punkte · Aufgaben 11–15)
          </span>
          <TelcTtsAudioBlock
            blockId={`${exam.id}-a1-h3`}
            title="Hören Teil 3 – Anrufbeantworter"
            transcript={exam.hoeren.teil3.transcript}
            anchors={h3Anchors}
            activeAnchorId={activeAnchorId}
            forceOpenSignal={transcriptOpenSignal}
            autoResetSignal={transcriptResetSignal}
          />
          <McQuestionList
            items={exam.hoeren.teil3.items}
            answers={answers}
            onSelect={onSelect}
            showSolutions={showSolutions}
            feedbackByNumber={h3Fb}
            onShowInText={onShowInText}
            showInTextLabel="Stelle im Hörtext zeigen"
          />
        </div>
      </div>
    );
  }

  if (section === 'lesen') {
    const l1TextsCombined = exam.lesen.teil1.texts.map((t) => t.body).join('\n');
    const l1Fb = new Map<number, ResolvedExamExplanation>();
    const l1Anchors: ExamEvidenceAnchor[] = [];

    if (showSolutions) {
      exam.lesen.teil1.items.forEach((item) => {
        const fb = resolveExamTaskFeedback({
          kind: 'lesen-2',
          taskNumber: item.number,
          correctAnswerLabel: item.correctKey === 'richtig' ? 'Richtig' : 'Falsch',
          isTrueFalse: true,
          expectedBoolean: item.correctKey === 'richtig',
          promptText: item.statement,
          sourceText: l1TextsCombined,
          authoredEvidenceQuote: item.evidenceQuote,
          authoredExplanationDe: item.explanationDe,
          authoredExplanationAr: item.explanationAr,
          anchorIdPrefix: 'telc-a1-l1',
        });
        l1Fb.set(item.number, fb);
        if (fb.evidenceQuote && fb.anchorId) {
          l1Anchors.push({
            taskNumber: item.number,
            badgeLabel: fb.badgeLabel,
            quote: fb.evidenceQuote,
            anchorId: fb.anchorId,
            isCorrect: answers[item.number] === item.correctKey,
          });
        }
      });
    }

    return (
      <div className="space-y-6">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4">
          <span className="rounded-md bg-blue-100 px-2.5 py-0.5 text-[11px] font-black uppercase text-[#162647]">
            Lesen Teil 1 · 2 kurze Nachrichten (5 Punkte · Aufgaben 16–20)
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {exam.lesen.teil1.texts.map((t) => (
              <div key={t.id} className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 space-y-1.5">
                <p className="text-xs font-black uppercase text-[#C81E1E]">{t.title}</p>
                <p className="whitespace-pre-line text-sm text-[#162647] leading-relaxed">
                  <EvidenceHighlightedText
                    text={t.body}
                    anchors={l1Anchors}
                    activeAnchorId={activeAnchorId}
                    keyPrefix={`a1-l1-${t.id}`}
                  />
                </p>
              </div>
            ))}
          </div>
          <RfQuestionList
            items={exam.lesen.teil1.items}
            answers={answers}
            onSelect={onSelect}
            showSolutions={showSolutions}
            feedbackByNumber={l1Fb}
            onShowInText={onShowInText}
          />
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4">
          <span className="rounded-md bg-blue-100 px-2.5 py-0.5 text-[11px] font-black uppercase text-[#162647]">
            Lesen Teil 2 · Internetanzeigen a oder b (5 Punkte · Aufgaben 21–25)
          </span>
          <div className="space-y-4">
            {exam.lesen.teil2.items.map((item) => {
              const chosen = answers[item.number];
              const ok = chosen === item.correctKey;
              const matchingAd = item.correctKey === 'a' ? item.adA : item.adB;
              const resolved = showSolutions
                ? resolveExamTaskFeedback({
                    kind: 'lesen-3',
                    taskNumber: item.number,
                    correctAnswerLabel: `Anzeige ${item.correctKey.toUpperCase()} (${matchingAd.title})`,
                    correctAnswerText: `${matchingAd.title}. ${matchingAd.body}`,
                    promptText: item.situation,
                    sourceText: matchingAd.body,
                    authoredEvidenceQuote: item.evidenceQuote,
                    authoredExplanationDe: item.explanationDe,
                    authoredExplanationAr: item.explanationAr,
                    anchorIdPrefix: 'telc-a1-l2',
                  })
                : null;
              const matchingAnchor: ExamEvidenceAnchor[] =
                showSolutions && resolved?.evidenceQuote && resolved.anchorId
                  ? [
                      {
                        taskNumber: item.number,
                        badgeLabel: resolved.badgeLabel,
                        quote: resolved.evidenceQuote,
                        anchorId: resolved.anchorId,
                        isCorrect: ok,
                      },
                    ]
                  : [];

              return (
                <div key={item.number} className="rounded-xl border border-slate-200 p-4 space-y-3">
                  <p className="text-sm font-extrabold text-[#162647]">
                    <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-[#162647] text-white text-xs font-black mr-2">
                      {item.number}
                    </span>
                    {item.situation}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {(
                      [
                        { key: 'a' as const, ad: item.adA },
                        { key: 'b' as const, ad: item.adB },
                      ]
                    ).map(({ key, ad }) => {
                      const active = chosen === key;
                      let cls = 'border-slate-200 bg-[#F8FAFC] hover:border-[#162647]/50';
                      if (showSolutions && key === item.correctKey) {
                        cls = 'border-emerald-500 bg-emerald-50';
                      } else if (showSolutions && active && key !== item.correctKey) {
                        cls = 'border-rose-400 bg-rose-50';
                      } else if (active) {
                        cls = 'border-[#162647] bg-blue-50/70 ring-1 ring-[#162647]';
                      }
                      return (
                        <button
                          key={key}
                          type="button"
                          onClick={() => onSelect(item.number, key)}
                          className={`rounded-xl border p-3.5 text-left space-y-1 cursor-pointer transition-all ${cls}`}
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-black uppercase text-[#C81E1E]">
                              Anzeige {key}
                            </span>
                            <span className="text-[11px] font-mono text-slate-500">{ad.url}</span>
                          </div>
                          <p className="text-sm font-extrabold text-[#162647]">{ad.title}</p>
                          <p className="text-xs text-slate-600">
                            <EvidenceHighlightedText
                              text={ad.body}
                              anchors={key === item.correctKey ? matchingAnchor : []}
                              activeAnchorId={activeAnchorId}
                              keyPrefix={`a1-l2-${item.number}-${key}`}
                            />
                          </p>
                        </button>
                      );
                    })}
                  </div>
                  {showSolutions && resolved && (
                    <EvidenceExplanationBox
                      feedback={resolved}
                      isCorrect={ok}
                      onShowInText={onShowInText}
                    />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4">
          <span className="rounded-md bg-blue-100 px-2.5 py-0.5 text-[11px] font-black uppercase text-[#162647]">
            Lesen Teil 3 · 5 Schilder & Hinweise (5 Punkte · Aufgaben 26–30)
          </span>
          <RfQuestionList
            items={exam.lesen.teil3.items}
            answers={answers}
            onSelect={onSelect}
            showSolutions={showSolutions}
            activeAnchorId={activeAnchorId}
            onShowInText={onShowInText}
          />
        </div>
      </div>
    );
  }

  if (section === 'schreiben') {
    return (
      <div className="space-y-6">
        <FormularSection
          title={exam.schreiben.teil1.formTitle}
          instruction={exam.schreiben.teil1.instructionDe}
          contextText={exam.schreiben.teil1.contextText}
          gaps={exam.schreiben.teil1.gaps}
          formAnswers={formAnswers}
          onChangeGap={onChangeFormGap}
          showSolutions={showSolutions}
        />

        <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4">
          <div>
            <span className="rounded-md bg-amber-100 px-2.5 py-0.5 text-[11px] font-black uppercase text-amber-900">
              Schreiben Teil 2 · Kurze E-Mail / Postkarte (~30 Wörter · 10 Punkte)
            </span>
            <p className="text-sm font-bold text-[#162647] mt-1.5">{exam.schreiben.teil2.situation}</p>
            <p className="text-xs text-slate-500">{exam.schreiben.teil2.instructionDe}</p>
          </div>
          <ul className="list-disc pl-5 text-xs sm:text-sm text-[#162647] space-y-1 rounded-xl border border-amber-200 bg-amber-50/50 p-3.5">
            {exam.schreiben.teil2.leitpunkte.map((p, i) => (
              <li key={i}>{p}</li>
            ))}
          </ul>
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-extrabold">
              <span className="text-[#162647]">Deine Nachricht</span>
              <span className={writingEval.meetsLength ? 'text-emerald-700' : 'text-amber-700'}>
                {writingEval.wordCount} Wörter (Ziel: ca. {exam.schreiben.teil2.minWords} Wörter) · {writingEval.estimatedPoints}/10 Pkt.
              </span>
            </div>
            <textarea
              data-testid="telc-writing-textarea"
              rows={6}
              value={writingDraft}
              onChange={(e) => onChangeWriting(e.target.value)}
              placeholder="Schreibe hier eine kurze E-Mail (ca. 30 Wörter) zu allen drei Punkten..."
              className="w-full rounded-xl border border-slate-300 bg-white p-3.5 text-sm text-[#162647]"
            />
          </div>
          <button
            type="button"
            onClick={onToggleModelWriting}
            className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-emerald-300 bg-emerald-50 px-4 text-xs font-extrabold text-emerald-900 cursor-pointer"
          >
            {showModelWriting ? 'Musterlösung ausblenden' : 'A1-Musterlösung anzeigen'}
          </button>
          {showModelWriting && (
            <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-4 whitespace-pre-line text-sm text-[#162647]">
              {exam.schreiben.teil2.modelSolution}
            </div>
          )}
        </div>
      </div>
    );
  }

  if (section === 'sprechen') {
    const sp = exam.sprechen;
    return (
      <div className="space-y-5">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3">
          <span className="rounded-md bg-emerald-100 px-2.5 py-0.5 text-[11px] font-black uppercase text-emerald-900">
            {sp.teil1.title}
          </span>
          <p className="text-xs text-slate-600">{sp.teil1.instructionDe}</p>
          <div className="flex flex-wrap gap-2">
            {sp.teil1.keywords.map((k) => (
              <span key={k} className="rounded-lg bg-[#162647] px-3 py-1 text-xs font-extrabold text-[#FBBF24]">
                {k}
              </span>
            ))}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
            <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-3">
              <strong className="text-[#162647]">Buchstabieren:</strong> {sp.teil1.spellWord}
            </div>
            <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-3">
              <strong className="text-[#162647]">Zahlen / Telefonnummer:</strong> {sp.teil1.phoneNumber}
            </div>
          </div>
          <div className="rounded-xl border border-emerald-200 bg-emerald-50/40 p-3.5 text-xs sm:text-sm text-[#162647]">
            <strong className="block mb-1">Muster-Vorstellung (A1):</strong>
            {sp.teil1.sampleIntro}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3">
          <span className="rounded-md bg-emerald-100 px-2.5 py-0.5 text-[11px] font-black uppercase text-emerald-900">
            {sp.teil2.title} · {sp.teil2.themeLabel}
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {sp.teil2.wordCards.map((c) => (
              <div key={c.word} className="rounded-xl border-2 border-slate-200 bg-[#F8FAFC] p-3.5 space-y-1">
                <span className="inline-block rounded-md bg-[#C81E1E] px-2.5 py-0.5 text-xs font-black text-white">
                  {c.word}
                </span>
                <p className="text-xs font-bold text-[#162647] pt-1">Frage: {c.sampleQuestion}</p>
                <p className="text-xs text-slate-600">Antwort: {c.sampleAnswer}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3">
          <span className="rounded-md bg-emerald-100 px-2.5 py-0.5 text-[11px] font-black uppercase text-emerald-900">
            {sp.teil3.title}
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {sp.teil3.pictureCards.map((c) => (
              <div key={c.cardLabel} className="rounded-xl border-2 border-amber-200 bg-amber-50/40 p-3.5 space-y-1.5">
                <div className="flex items-center gap-2">
                  <span className="text-2xl" aria-hidden="true">{c.iconCue}</span>
                  <span className="text-xs font-black text-[#162647] uppercase">{c.cardLabel}</span>
                </div>
                <p className="text-xs font-bold text-[#162647]">Bitte: {c.sampleRequest}</p>
                <p className="text-xs text-slate-600">Reaktion: {c.sampleReaction}</p>
              </div>
            ))}
          </div>
          <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
            <label className="text-xs font-extrabold text-[#162647]">
              Selbsteinschätzung Sprechen (0–15 Pkt.): <span className="text-[#C81E1E]">{speakingPoints} Pkt.</span>
            </label>
            <input
              type="range"
              min={0}
              max={15}
              value={speakingPoints}
              onChange={(e) => onChangeSpeakingPoints(Number(e.target.value))}
              className="w-48 accent-[#162647]"
            />
          </div>
        </div>
      </div>
    );
  }

  return null;
}
