import {
  ArrowLeft,
  Award,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Eye,
  Headphones,
  Highlighter,
  Pause,
  Play,
  RotateCcw,
  Volume2,
  XCircle,
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import {
  getSkillHeadingDe,
  type SplitScreenPracticePayload,
} from '../../utils/skillSubpageLogic';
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
  ExerciseBottomActions,
  ExerciseHeaderBanner,
} from '../shared/UnifiedExerciseFrame';

interface SplitScreenPracticeViewProps {
  payload: SplitScreenPracticePayload;
  onBack: () => void;
  onComplete: () => void;
}

const UMLAUT_BUTTONS = ['ä', 'ö', 'ü', 'ß', 'Ä', 'Ö', 'Ü'];

function formatTimer(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export function SplitScreenPracticeView({
  payload,
  onBack,
  onComplete,
}: SplitScreenPracticeViewProps) {
  // Toolbar tools: Markieren, Bedeutung, Timer
  const [highlightMode, setHighlightMode] = useState(false);
  const [highlightedIds, setHighlightedIds] = useState<string[]>([]);
  const [meaningOpen, setMeaningOpen] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(payload.durationMinutes * 60);
  const [timerRunning, setTimerRunning] = useState(true);

  // Reading / Listening answers
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  // Listening Audio Player (Web Speech API)
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [speechRate, setSpeechRate] = useState<0.85 | 1>(1);
  const [activeTranscriptIdx, setActiveTranscriptIdx] = useState(0);
  const [transcriptOpen, setTranscriptOpen] = useState(false);
  const playbackCancelledRef = useRef(false);

  // Writing / Speaking interactive state
  const [draftText, setDraftText] = useState('');
  const [checkedBullets, setCheckedBullets] = useState<number[]>([]);
  const [sampleOpen, setSampleOpen] = useState(false);
  const [manualCompleted, setManualCompleted] = useState(false);

  const { activeAnchorId, jumpToEvidence, clearFlash } = useEvidenceScrollFlash();

  // Reset state if exercise payload changes
  useEffect(() => {
    setHighlightMode(false);
    setHighlightedIds([]);
    setMeaningOpen(false);
    setSecondsLeft(payload.durationMinutes * 60);
    setTimerRunning(true);
    setAnswers({});
    setSubmitted(false);
    setIsPlayingAudio(false);
    setActiveTranscriptIdx(0);
    setTranscriptOpen(false);
    setDraftText('');
    setCheckedBullets([]);
    setSampleOpen(false);
    setManualCompleted(false);
    playbackCancelledRef.current = true;
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  }, [payload.id, payload.durationMinutes]);

  // Countdown timer
  useEffect(() => {
    if (!timerRunning) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning]);

  // Stop speech synthesis on unmount
  useEffect(() => {
    return () => {
      playbackCancelledRef.current = true;
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const toggleSentenceHighlight = (sentenceKey: string) => {
    if (!highlightMode) return;
    setHighlightedIds((prev) =>
      prev.includes(sentenceKey)
        ? prev.filter((id) => id !== sentenceKey)
        : [...prev, sentenceKey]
    );
  };

  // Audio playback helper
  const stopAudio = () => {
    playbackCancelledRef.current = true;
    setIsPlayingAudio(false);
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  };

  const playFromIndex = (startIndex: number, rate: 0.85 | 1 = speechRate) => {
    const lines = payload.audioTranscript ?? [];
    if (
      lines.length === 0 ||
      typeof window === 'undefined' ||
      !('speechSynthesis' in window)
    ) {
      return;
    }

    window.speechSynthesis.cancel();
    playbackCancelledRef.current = false;
    setIsPlayingAudio(true);

    const speakStep = (idx: number) => {
      if (playbackCancelledRef.current || idx >= lines.length) {
        setIsPlayingAudio(false);
        return;
      }
      setActiveTranscriptIdx(idx);
      const utter = new SpeechSynthesisUtterance(lines[idx].line);
      utter.lang = 'de-DE';
      utter.rate = rate;
      utter.onend = () => {
        if (!playbackCancelledRef.current) {
          speakStep(idx + 1);
        }
      };
      utter.onerror = () => {
        setIsPlayingAudio(false);
      };
      window.speechSynthesis.speak(utter);
    };

    speakStep(startIndex);
  };

  const handleToggleAudio = () => {
    if (isPlayingAudio) {
      stopAudio();
    } else {
      playFromIndex(activeTranscriptIdx);
    }
  };

  const handleRestartAudio = () => {
    stopAudio();
    setActiveTranscriptIdx(0);
    window.setTimeout(() => playFromIndex(0), 60);
  };

  const answeredCount = Object.keys(answers).length;
  const totalQuestions = payload.questions.length;

  const scoreSummary = useMemo(() => {
    if (!submitted || totalQuestions === 0) return null;
    let correct = 0;
    for (const q of payload.questions) {
      const chosen = (answers[q.id] ?? '').trim().toLowerCase();
      if (chosen === q.correctKey.trim().toLowerCase()) {
        correct += 1;
      }
    }
    const percent = Math.round((correct / totalQuestions) * 100);
    return { correct, total: totalQuestions, percent, passed: percent >= 60 };
  }, [submitted, totalQuestions, payload.questions, answers]);

  const handleCheckAnswers = () => {
    setSubmitted(true);
    setTimerRunning(false);
    onComplete();
  };

  const handleResetQuiz = () => {
    setAnswers({});
    setSubmitted(false);
    setSecondsLeft(payload.durationMinutes * 60);
    setTimerRunning(true);
    clearFlash();
  };

  const fullSourceText = useMemo(
    () => payload.sections.map((s) => s.sentences.join(' ')).join('\n'),
    [payload.sections]
  );

  const { feedbackByQuestionId, evidenceAnchors } = useMemo(() => {
    const map: Record<string, ResolvedExamExplanation> = {};
    const anchors: ExamEvidenceAnchor[] = [];
    if (!submitted || (payload.mode !== 'reading' && payload.mode !== 'listening')) {
      return { feedbackByQuestionId: map, evidenceAnchors: anchors };
    }
    const kind =
      payload.mode === 'listening'
        ? 'hoeren'
        : payload.skill === 'sprachbausteine'
          ? 'sprachbausteine-1'
          : 'lesen-2';

    for (const q of payload.questions) {
      const rightOpt = q.options.find(
        (o) => o.key.trim().toLowerCase() === q.correctKey.trim().toLowerCase()
      );
      const chosen = (answers[q.id] ?? '').trim().toLowerCase();
      const isCorrect = chosen === q.correctKey.trim().toLowerCase();
      const fb = resolveExamTaskFeedback({
        kind,
        taskNumber: q.number,
        correctAnswerLabel: rightOpt
          ? `${rightOpt.key.toUpperCase()}) ${rightOpt.label}`
          : q.correctKey.toUpperCase(),
        correctAnswerText: rightOpt?.label ?? q.correctKey,
        promptText: q.prompt,
        sourceText: fullSourceText,
        authoredExplanationDe: q.explanationDe,
        authoredExplanationAr: q.explanationAr,
        anchorIdPrefix: `split-${payload.id}`,
      });
      map[q.id] = fb;
      if (fb.anchorId && fb.evidenceQuote) {
        anchors.push({
          taskNumber: q.number,
          badgeLabel: fb.badgeLabel,
          quote: fb.evidenceQuote,
          anchorId: fb.anchorId,
          isCorrect,
        });
      }
    }
    return { feedbackByQuestionId: map, evidenceAnchors: anchors };
  }, [submitted, payload, answers, fullSourceText]);

  const wordCount = useMemo(() => {
    const trimmed = draftText.trim();
    if (!trimmed) return 0;
    return trimmed.split(/\s+/).length;
  }, [draftText]);

  const skillHeading = getSkillHeadingDe(payload.level, payload.skill, payload.provider);

  return (
    <section
      data-testid={`split-screen-practice-${payload.mode}`}
      className="space-y-4"
    >
      {/* FULL-WIDTH ROUNDED COLORED HEADER BANNER */}
      <ExerciseHeaderBanner
        eyebrow={`${payload.providerLabelDe} · Deutsch ${payload.level} · ${payload.partLabelDe}`}
        title={payload.title}
        subtitleDe={payload.instructionsDe}
        tone="navy"
        rightSlot={
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              data-testid="split-back-btn"
              onClick={() => {
                stopAudio();
                onBack();
              }}
              className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-white/25 bg-white/10 hover:bg-white/20 px-3 text-xs font-extrabold text-white transition-colors cursor-pointer"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Zurück zu {skillHeading}</span>
            </button>

            <button
              type="button"
              data-testid="split-tool-highlight"
              aria-pressed={highlightMode}
              onClick={() => setHighlightMode((v) => !v)}
              className={`inline-flex h-9 items-center gap-1.5 rounded-xl border px-3 text-xs font-extrabold transition-colors cursor-pointer ${
                highlightMode
                  ? 'border-amber-300 bg-amber-300 text-[#162647] shadow-2xs'
                  : 'border-white/25 bg-white/10 text-white hover:bg-white/20'
              }`}
            >
              <Highlighter
                className={`h-3.5 w-3.5 ${highlightMode ? 'text-[#162647]' : 'text-[#FBBF24]'}`}
                aria-hidden="true"
              />
              <span>Markieren</span>
            </button>

            <button
              type="button"
              data-testid="split-tool-meaning"
              aria-pressed={meaningOpen}
              onClick={() => setMeaningOpen((v) => !v)}
              className={`inline-flex h-9 items-center gap-1.5 rounded-xl border px-3 text-xs font-extrabold transition-colors cursor-pointer ${
                meaningOpen
                  ? 'border-[#FBBF24] bg-[#FBBF24] text-[#0B1426]'
                  : 'border-white/25 bg-white/10 text-white hover:bg-white/20'
              }`}
            >
              <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Bedeutung</span>
            </button>

            <div
              data-testid="split-tool-timer"
              className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-white/25 bg-white/10 px-3 text-xs font-extrabold text-white tabular-nums"
            >
              <Clock className="h-3.5 w-3.5 text-[#FBBF24]" aria-hidden="true" />
              <span>{formatTimer(secondsLeft)}</span>
              <button
                type="button"
                onClick={() => setTimerRunning((r) => !r)}
                aria-label={timerRunning ? 'Timer pausieren' : 'Timer starten'}
                className="ml-1 rounded p-0.5 text-blue-100 hover:bg-white/20 hover:text-white cursor-pointer"
              >
                {timerRunning ? (
                  <Pause className="h-3 w-3" aria-hidden="true" />
                ) : (
                  <Play className="h-3 w-3" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        }
      />

      {/* SPLIT-SCREEN MAIN GRID (LEFT: TEXT / AUDIO-PLAYER · RIGHT: INTERACTIVE TASKS) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-start">
        {/* LEFT PANE: READING PASSAGE OR LISTENING AUDIO PLAYER + MEANING DRAWER */}
        <div
          data-testid="split-left-pane"
          className="rounded-2xl border border-slate-200/90 bg-white p-5 sm:p-6 shadow-[0_2px_12px_rgba(15,27,51,0.04)] space-y-4 lg:sticky lg:top-5 lg:max-h-[calc(100vh-140px)] lg:overflow-y-auto"
        >
          {highlightMode && (
            <div className="rounded-xl border border-amber-300 bg-[#FFFBEB] px-3.5 py-2 text-xs font-bold text-amber-950 flex items-center justify-between gap-2">
              <span>
                Markier-Modus aktiv: Klicke auf einen Satz, um ihn gelb hervorzuheben.
              </span>
              {highlightedIds.length > 0 && (
                <button
                  type="button"
                  onClick={() => setHighlightedIds([])}
                  className="underline text-amber-800 hover:text-amber-950 shrink-0 cursor-pointer"
                >
                  Zurücksetzen
                </button>
              )}
            </div>
          )}

          {/* BEDEUTUNG (GERMAN-ARABIC VOCABULARY HELPER) */}
          {meaningOpen && (
            <div
              data-testid="split-meaning-panel"
              className="rounded-xl border border-blue-200/80 bg-[#EFF6FF]/70 p-4 space-y-2.5"
            >
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-extrabold text-[#162647]">
                  Wichtige Wörter &amp; Bedeutung ({payload.level})
                </p>
                <span dir="rtl" className="text-[11px] font-bold text-slate-600">
                  معاني الكلمات المهمة
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {payload.meanings.map((item) => (
                  <div
                    key={item.term}
                    className="rounded-xl border border-white bg-white px-3 py-2 text-xs shadow-2xs"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <strong className="text-[#162647]">{item.term}</strong>
                      <span dir="rtl" className="font-bold text-[#B45309]">
                        {item.meaningAr}
                      </span>
                    </div>
                    <p className="mt-0.5 text-[11px] text-slate-500 leading-snug">
                      {item.meaningDe}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* LISTENING AUDIO PLAYER */}
          {payload.mode === 'listening' && payload.audioTranscript && (
            <div
              data-testid="split-audio-player"
              className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-4 sm:p-5 space-y-4"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#C81E1E] text-white shadow-xs">
                    <Headphones className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-sm font-extrabold text-[#162647]">
                      Hörtext abspielen ({payload.level})
                    </p>
                    <p className="text-xs text-slate-500 tabular-nums">
                      Abschnitt {Math.min(activeTranscriptIdx + 1, payload.audioTranscript.length)}{' '}
                      von {payload.audioTranscript.length} · Deutsch (de-DE)
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    const nextRate = speechRate === 1 ? 0.85 : 1;
                    setSpeechRate(nextRate);
                    if (isPlayingAudio) {
                      playFromIndex(activeTranscriptIdx, nextRate);
                    }
                  }}
                  className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-extrabold text-[#162647] hover:bg-slate-100 cursor-pointer"
                >
                  {speechRate === 1 ? '1.0× Normal' : '0.85× Langsam'}
                </button>
              </div>

              {/* Audio Progress Bar */}
              <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#C81E1E] to-[#F59E0B] transition-all duration-300"
                  style={{
                    width: `${Math.max(
                      8,
                      Math.round(
                        ((activeTranscriptIdx + 1) /
                          Math.max(1, payload.audioTranscript.length)) *
                          100
                      )
                    )}%`,
                  }}
                />
              </div>

              {/* Player Controls */}
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  data-testid="split-audio-play-btn"
                  onClick={handleToggleAudio}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#C81E1E] hover:bg-[#AE1919] px-5 py-2.5 text-sm font-extrabold text-white shadow-xs transition-colors cursor-pointer"
                >
                  {isPlayingAudio ? (
                    <>
                      <Pause className="h-4 w-4" aria-hidden="true" />
                      <span>Pause</span>
                    </>
                  ) : (
                    <>
                      <Volume2 className="h-4 w-4" aria-hidden="true" />
                      <span>Audio starten</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleRestartAudio}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-100 px-3.5 py-2 text-xs font-extrabold text-[#162647] cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Von vorn</span>
                </button>

                <button
                  type="button"
                  data-testid="split-transcript-toggle"
                  onClick={() => setTranscriptOpen((o) => !o)}
                  className="ml-auto inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-100 px-3 py-2 text-xs font-bold text-[#162647] cursor-pointer"
                >
                  <span>{transcriptOpen ? 'Transkript ausblenden' : 'Transkript anzeigen'}</span>
                  {transcriptOpen ? (
                    <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                </button>
              </div>
            </div>
          )}

          {/* READING PASSAGE OR EXPANDED TRANSCRIPT / PROMPT SECTIONS */}
          {(payload.mode !== 'listening' || transcriptOpen) && (
            <div className="space-y-4">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                {payload.mode === 'listening'
                  ? 'Hörtext-Transkript'
                  : payload.mode === 'writing'
                    ? 'Aufgabenblatt & Information'
                    : payload.mode === 'speaking'
                      ? 'Prüfungsübersicht'
                      : payload.skill === 'sprachbausteine'
                        ? 'Lückentext · Sprachbausteine'
                        : payload.partLabelDe === 'Grammatik'
                          ? 'Grammatik · Regeln & Kontext'
                          : 'Lesetext'}
              </p>

              <p className="text-xs sm:text-sm text-slate-600 bg-[#F8FAFC] border border-slate-200/80 rounded-xl px-3.5 py-2.5">
                {payload.instructionsDe}
              </p>

              <div className="space-y-4">
                {payload.sections.map((section, sIdx) => (
                  <article
                    key={section.id}
                    className={`rounded-xl border border-l-4 p-4 space-y-1.5 ${
                      payload.mode === 'listening' &&
                      isPlayingAudio &&
                      activeTranscriptIdx === sIdx
                        ? 'border-[#C81E1E] border-l-[#C81E1E] bg-[#FFF8F8]'
                        : 'border-slate-200/80 border-l-[#25509A] bg-white'
                    }`}
                  >
                    {section.heading && (
                      <h3 className="text-xs font-extrabold uppercase tracking-wide text-[#C81E1E]">
                        {section.heading}
                      </h3>
                    )}
                    <p className="text-sm sm:text-[15px] leading-relaxed text-[#162647]">
                      {submitted && evidenceAnchors.length > 0 && !highlightMode ? (
                        <EvidenceHighlightedText
                          text={section.sentences.join(' ')}
                          anchors={evidenceAnchors}
                          activeAnchorId={activeAnchorId}
                          keyPrefix={`split-${section.id}`}
                        />
                      ) : (
                        section.sentences.map((sentence, idx) => {
                          const key = `${section.id}-${idx}`;
                          const isMarked = highlightedIds.includes(key);
                          return (
                            <span
                              key={key}
                              data-testid={
                                sIdx === 0 && idx === 0 ? 'split-first-sentence' : undefined
                              }
                              data-highlighted={isMarked ? 'true' : 'false'}
                              onClick={() => toggleSentenceHighlight(key)}
                              className={`transition-colors ${
                                highlightMode ? 'cursor-pointer hover:bg-amber-100/80 rounded' : ''
                              } ${
                                isMarked
                                  ? 'bg-amber-200/90 text-[#162647] rounded px-0.5 font-medium'
                                  : ''
                              }`}
                            >
                              {sentence}{' '}
                            </span>
                          );
                        })
                      )}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* RIGHT PANE: INTERACTIVE TASKS (READING/LISTENING QUIZ, WRITING PAD, OR SPEAKING GUIDE) */}
        <div
          data-testid="split-right-pane"
          className="rounded-2xl border border-slate-200/90 bg-white p-5 sm:p-6 shadow-[0_2px_12px_rgba(15,27,51,0.04)] space-y-5"
        >
          {(payload.mode === 'reading' || payload.mode === 'listening') && (
            <>
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
                <div>
                  <h3 className="font-display text-base sm:text-lg font-extrabold text-[#162647]">
                    Aufgaben · {payload.level}
                  </h3>
                  <p className="text-xs text-slate-500 tabular-nums">
                    {answeredCount} von {totalQuestions} Aufgaben beantwortet
                  </p>
                </div>

                {submitted && scoreSummary && (
                  <span
                    data-testid="split-score-badge"
                    className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-extrabold tabular-nums ${
                      scoreSummary.passed
                        ? 'bg-emerald-50 border border-emerald-200 text-emerald-800'
                        : 'bg-rose-50 border border-rose-200 text-[#C81E1E]'
                    }`}
                  >
                    <Award className="h-4 w-4" aria-hidden="true" />
                    <span>
                      {scoreSummary.correct} / {scoreSummary.total} richtig (
                      {scoreSummary.percent} %)
                    </span>
                  </span>
                )}
              </div>

              <div className="space-y-4">
                {payload.questions.map((q) => {
                  const chosen = answers[q.id];
                  const isCorrect =
                    submitted &&
                    chosen?.trim().toLowerCase() === q.correctKey.trim().toLowerCase();

                  return (
                    <div
                      key={q.id}
                      className={`rounded-2xl border border-slate-200/90 border-l-4 bg-white p-4 space-y-3 shadow-2xs transition-colors ${
                        submitted
                          ? isCorrect
                            ? 'border-l-emerald-500'
                            : 'border-l-rose-500'
                          : 'border-l-[#25509A]'
                      }`}
                    >
                      <p className="text-sm font-extrabold text-[#162647] leading-snug">
                        <span className="inline-flex h-6 w-6 mr-2 items-center justify-center rounded-lg bg-[#162647] text-xs font-extrabold text-white tabular-nums">
                          {q.number}
                        </span>
                        {q.prompt}
                      </p>

                      <div className="space-y-2">
                        {q.options.map((opt) => {
                          const isSelected = chosen === opt.key;
                          const isRight =
                            opt.key.trim().toLowerCase() ===
                            q.correctKey.trim().toLowerCase();

                          let btnStyle =
                            'border-slate-200 bg-white text-[#162647] hover:border-[#162647]/45';
                          if (submitted) {
                            if (isRight) {
                              btnStyle =
                                'border-emerald-500 bg-emerald-50 text-emerald-900 font-bold';
                            } else if (isSelected && !isRight) {
                              btnStyle =
                                'border-[#C81E1E] bg-rose-50 text-[#991B1B] font-bold';
                            } else {
                              btnStyle = 'border-slate-200 bg-white/70 text-slate-400';
                            }
                          } else if (isSelected) {
                            btnStyle =
                              'border-[#C81E1E] bg-[#FEF2F2] text-[#162647] ring-1 ring-[#C81E1E]/30 font-bold';
                          }

                          return (
                            <button
                              key={opt.key}
                              type="button"
                              disabled={submitted}
                              data-testid={`split-q-${q.number}-opt-${opt.key}`}
                              onClick={() =>
                                setAnswers((prev) => ({ ...prev, [q.id]: opt.key }))
                              }
                              className={`w-full min-h-[48px] flex items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 text-left text-xs sm:text-sm transition-all cursor-pointer disabled:cursor-default ${btnStyle}`}
                            >
                              <span className="flex items-center gap-2.5">
                                <span
                                  className={`inline-flex h-6 min-w-[24px] px-1.5 items-center justify-center rounded-md text-xs font-extrabold uppercase ${
                                    isSelected
                                      ? 'bg-[#C81E1E] text-white'
                                      : 'bg-slate-100 text-[#162647]'
                                  }`}
                                >
                                  {opt.key.length <= 2 ? opt.key : opt.key[0]}
                                </span>
                                <span className="leading-snug">{opt.label}</span>
                              </span>

                              {submitted && isRight && (
                                <CheckCircle2
                                  className="h-5 w-5 text-emerald-600 shrink-0"
                                  aria-hidden="true"
                                />
                              )}
                              {submitted && isSelected && !isRight && (
                                <XCircle
                                  className="h-5 w-5 text-[#C81E1E] shrink-0"
                                  aria-hidden="true"
                                />
                              )}
                            </button>
                          );
                        })}
                      </div>

                      {submitted && feedbackByQuestionId[q.id] && (
                        <EvidenceExplanationBox
                          feedback={feedbackByQuestionId[q.id]}
                          isCorrect={isCorrect}
                          onShowInText={(anchorId) =>
                            jumpToEvidence(anchorId, () => {
                              if (payload.mode === 'listening') {
                                setTranscriptOpen(true);
                              }
                            })
                          }
                          showInTextLabel={
                            payload.mode === 'listening'
                              ? 'Stelle im Hörtext zeigen'
                              : 'Stelle im Text zeigen'
                          }
                        />
                      )}
                    </div>
                  );
                })}
              </div>

              {/* THREE CENTERED BOTTOM ACTION BUTTONS */}
              <div className="pt-2">
                <ExerciseBottomActions
                  isEvaluated={submitted}
                  answeredCount={answeredCount}
                  totalCount={totalQuestions}
                  submitTestId="split-submit-btn"
                  onSubmit={handleCheckAnswers}
                  onReset={handleResetQuiz}
                  onBackToHome={() => {
                    stopAudio();
                    onBack();
                  }}
                />
              </div>
            </>
          )}

          {/* WRITING WORKSPACE */}
          {payload.mode === 'writing' && payload.writingPrompt && (
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2 pb-2 border-b border-slate-100">
                <h3 className="font-display text-base sm:text-lg font-extrabold text-[#162647]">
                  Dein Text · Deutsch {payload.level}
                </h3>
                <span className="rounded-lg bg-[#F4F6FA] px-2.5 py-1 text-xs font-extrabold text-[#162647] tabular-nums">
                  {wordCount} / {payload.writingPrompt.minWords} Wörter
                </span>
              </div>

              <div className="space-y-1.5">
                <p className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
                  Leitpunkte abhaken
                </p>
                {payload.writingPrompt.bullets.map((bullet, idx) => {
                  const done = checkedBullets.includes(idx);
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() =>
                        setCheckedBullets((prev) =>
                          prev.includes(idx)
                            ? prev.filter((i) => i !== idx)
                            : [...prev, idx]
                        )
                      }
                      className={`w-full flex items-start gap-2.5 rounded-xl border px-3 py-2 text-left text-xs font-semibold transition-colors cursor-pointer ${
                        done
                          ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                          : 'border-slate-200 bg-[#F8FAFC] text-[#162647]'
                      }`}
                    >
                      <CheckCircle2
                        className={`mt-0.5 h-4 w-4 shrink-0 ${
                          done ? 'text-emerald-600' : 'text-slate-300'
                        }`}
                        aria-hidden="true"
                      />
                      <span>{bullet}</span>
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                {UMLAUT_BUTTONS.map((ch) => (
                  <button
                    key={ch}
                    type="button"
                    onClick={() => setDraftText((prev) => `${prev}${ch}`)}
                    className="h-8 w-8 rounded-lg border border-slate-200 bg-[#F8FAFC] hover:bg-slate-100 text-xs font-extrabold text-[#162647] cursor-pointer"
                  >
                    {ch}
                  </button>
                ))}
              </div>

              <textarea
                value={draftText}
                onChange={(e) => setDraftText(e.target.value)}
                rows={9}
                placeholder="Sehr geehrte Damen und Herren, ..."
                className="w-full rounded-xl border border-slate-200 bg-[#FAFBFC] p-3.5 text-sm text-[#162647] focus:border-[#162647] focus:bg-white focus:outline-none"
              />

              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setSampleOpen((o) => !o)}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-slate-200 bg-[#F8FAFC] hover:bg-slate-100 px-4 py-2 text-xs font-extrabold text-[#162647] cursor-pointer"
                >
                  <Eye className="h-4 w-4" aria-hidden="true" />
                  <span>{sampleOpen ? 'Musterlösung schließen' : 'Musterlösung anzeigen'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setManualCompleted(true);
                    onComplete();
                  }}
                  className="ml-auto inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-[#C81E1E] hover:bg-[#AE1919] px-4 py-2 text-xs font-extrabold text-white cursor-pointer"
                >
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                  <span>{manualCompleted ? 'Gespeichert' : 'Als erledigt speichern'}</span>
                </button>
              </div>

              {payload.writingPrompt.redemittel && payload.writingPrompt.redemittel.length > 0 && (
                <div className="rounded-xl border border-amber-200/80 bg-[#FFFBEB] p-3.5 space-y-1">
                  <p className="text-xs font-extrabold text-[#92400E]">
                    Hilfreiche Redemittel ({payload.providerLabelDe} {payload.level})
                  </p>
                  <ul className="space-y-1 text-xs text-[#162647]">
                    {payload.writingPrompt.redemittel.slice(0, 5).map((phrase, idx) => (
                      <li key={idx}>• {phrase}</li>
                    ))}
                  </ul>
                </div>
              )}

              {sampleOpen && (
                <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 text-xs sm:text-sm text-[#162647] whitespace-pre-line leading-relaxed">
                  <p className="font-extrabold text-emerald-900 mb-2">
                    Musterlösung ({payload.providerLabelDe} {payload.level})
                  </p>
                  {payload.writingPrompt.sampleLetter}
                </div>
              )}
            </div>
          )}

          {/* SPEAKING WORKSPACE */}
          {payload.mode === 'speaking' && payload.speakingPrompt && (
            <div className="space-y-4">
              <h3 className="font-display text-base sm:text-lg font-extrabold text-[#162647] pb-2 border-b border-slate-100">
                Sprechaufgaben, Redemittel &amp; Beispiel-Dialog · {payload.providerLabelDe}{' '}
                {payload.level}
              </h3>

              <div className="space-y-3">
                {payload.speakingPrompt.tasks.map((task, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 space-y-2"
                  >
                    <h4 className="text-sm font-extrabold text-[#162647]">{task.heading}</h4>
                    <ul className="list-disc pl-4 space-y-1 text-xs sm:text-sm text-slate-600">
                      {task.prompts.map((p, pIdx) => (
                        <li key={pIdx}>{p}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              {/* BEISPIEL-DIALOG (PRÜFER / PARTNER A & B) */}
              {payload.speakingPrompt.sampleDialogue.length > 0 && (
                <div
                  data-testid="speaking-sample-dialogue"
                  className="rounded-xl border border-blue-200/80 bg-[#EFF6FF]/65 p-4 space-y-2.5"
                >
                  <p className="text-xs font-extrabold uppercase tracking-wider text-[#162647]">
                    Beispiel-Dialog ({payload.providerLabelDe} {payload.level})
                  </p>
                  <div className="space-y-2">
                    {payload.speakingPrompt.sampleDialogue.map((turn, tIdx) => (
                      <div
                        key={tIdx}
                        className="rounded-xl border border-white bg-white px-3.5 py-2.5 text-xs sm:text-sm shadow-2xs"
                      >
                        <span className="block text-[11px] font-extrabold text-[#C81E1E] mb-0.5">
                          {turn.speaker}
                        </span>
                        <p className="text-[#162647] leading-relaxed">{turn.text}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {payload.speakingPrompt.redemittel.length > 0 && (
                <div className="space-y-2">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
                    Nützliche Redemittel
                  </p>
                  {payload.speakingPrompt.redemittel.map((group, gIdx) => (
                    <div
                      key={gIdx}
                      className="rounded-xl border border-amber-200/80 bg-[#FFFBEB] p-3.5 space-y-1"
                    >
                      <p className="text-xs font-extrabold text-[#92400E]">{group.category}</p>
                      <ul className="space-y-1 text-xs text-[#162647]">
                        {group.phrases.map((phrase, phIdx) => (
                          <li key={phIdx}>• {phrase}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              )}

              <button
                type="button"
                onClick={() => {
                  setManualCompleted(true);
                  onComplete();
                }}
                className="w-full min-h-[46px] inline-flex items-center justify-center gap-2 rounded-xl bg-[#C81E1E] hover:bg-[#AE1919] px-4 py-2.5 text-sm font-extrabold text-white cursor-pointer"
              >
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                <span>
                  {manualCompleted
                    ? 'Sprechen-Übung gespeichert'
                    : 'Übung als erledigt speichern'}
                </span>
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
