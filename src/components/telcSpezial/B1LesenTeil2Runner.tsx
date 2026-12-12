import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Highlighter,
  Lock,
  Pause,
  Play,
  RotateCcw,
  Shuffle,
  Square,
  Trash2,
  Volume2,
  XCircle,
} from 'lucide-react';
import {
  B1_LESEN_TEIL2_EXERCISES,
  B1_LESEN_TEIL2_TOTAL,
} from '../../data/b1LesenTeil2Catalog';
import type {
  B1LesenTeil2Answers,
  B1LesenTeil2EvalResult,
  B1LesenTeil2Exercise,
  B1LesenTeil2OptionKey,
  B1LesenTeil2QuestionNumber,
} from '../../types/b1LesenTeil2';
import {
  B1_LESEN_TEIL2_OPTION_KEYS,
  B1_LESEN_TEIL2_QUESTION_NUMBERS,
  countAnsweredB1LesenTeil2,
  evaluateB1LesenTeil2,
  isB1LesenTeil2Unlocked,
  splitParagraphWithLesen2Evidence,
} from '../../utils/b1LesenTeil2Logic';
import { formatCountdownMmSs } from '../../utils/b1TelcSpezialLogic';

export interface B1LesenTeil2RunnerProps {
  exercise: B1LesenTeil2Exercise;
  hasFullAccess: boolean;
  isAdmin?: boolean;
  onBack: () => void;
  onSelectExercise: (target: B1LesenTeil2Exercise) => void;
  onPickRandom: () => void;
  onEvaluated: (result: B1LesenTeil2EvalResult) => void;
}

function pickGermanVoice(): SpeechSynthesisVoice | null {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return null;
  }
  const voices = window.speechSynthesis.getVoices();
  return (
    voices.find((v) => v.lang.toLowerCase() === 'de-de') ??
    voices.find((v) => v.lang.toLowerCase().startsWith('de')) ??
    null
  );
}

export function B1LesenTeil2Runner({
  exercise,
  hasFullAccess,
  isAdmin = false,
  onBack,
  onSelectExercise,
  onPickRandom,
  onEvaluated,
}: B1LesenTeil2RunnerProps) {
  const [answers, setAnswers] = useState<B1LesenTeil2Answers>({});
  const [evalResult, setEvalResult] = useState<B1LesenTeil2EvalResult | null>(
    null
  );

  // Countdown timer (default 20 minutes)
  const [secondsLeft, setSecondsLeft] = useState(
    exercise.recommendedMinutes * 60
  );
  const [timerRunning, setTimerRunning] = useState(false);

  // Wort-Markieren
  const [highlightMode, setHighlightMode] = useState(false);
  const [highlightedWords, setHighlightedWords] = useState<
    Record<string, boolean>
  >({});

  // Audio playback (`de-DE`): 'full' or paragraph index string
  const [playingTarget, setPlayingTarget] = useState<string | null>(null);
  const [speechRate, setSpeechRate] = useState<0.85 | 1>(1);

  // Reset state whenever exercise changes
  useEffect(() => {
    setAnswers({});
    setEvalResult(null);
    setSecondsLeft(exercise.recommendedMinutes * 60);
    setTimerRunning(false);
    setHighlightedWords({});
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setPlayingTarget(null);
  }, [exercise.id, exercise.recommendedMinutes]);

  // Countdown tick
  useEffect(() => {
    if (!timerRunning) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning]);

  // Stop speech on unmount
  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const stopAudio = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setPlayingTarget(null);
  };

  const handleToggleAudio = (targetId: string, content: string) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      return;
    }
    if (playingTarget === targetId) {
      stopAudio();
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(content);
    utterance.lang = 'de-DE';
    utterance.rate = speechRate;
    const voice = pickGermanVoice();
    if (voice) utterance.voice = voice;
    utterance.onend = () => setPlayingTarget(null);
    utterance.onerror = () => setPlayingTarget(null);
    setPlayingTarget(targetId);
    window.speechSynthesis.speak(utterance);
  };

  const toggleWordHighlight = (tokenId: string) => {
    if (!highlightMode) return;
    setHighlightedWords((prev) => ({
      ...prev,
      [tokenId]: !prev[tokenId],
    }));
  };

  const markedCount = useMemo(
    () => Object.values(highlightedWords).filter(Boolean).length,
    [highlightedWords]
  );

  const answeredCount = useMemo(
    () => countAnsweredB1LesenTeil2(answers),
    [answers]
  );

  const evidencesList = useMemo(
    () =>
      exercise.questions.map((q) => ({
        number: q.number,
        quote: q.evidenceQuote,
      })),
    [exercise.questions]
  );

  const handleSelectOption = (
    questionNumber: B1LesenTeil2QuestionNumber,
    optionKey: B1LesenTeil2OptionKey
  ) => {
    setAnswers((prev) => ({
      ...prev,
      [questionNumber]: optionKey,
    }));
    setEvalResult(null);
  };

  const handleEvaluate = () => {
    const result = evaluateB1LesenTeil2(exercise, answers);
    setEvalResult(result);
    setTimerRunning(false);
    onEvaluated(result);
  };

  const handleReset = () => {
    setAnswers({});
    setEvalResult(null);
    setSecondsLeft(exercise.recommendedMinutes * 60);
    setTimerRunning(false);
  };

  const currentIdx = B1_LESEN_TEIL2_EXERCISES.findIndex(
    (e) => e.id === exercise.id
  );
  const prevExercise =
    currentIdx > 0 ? B1_LESEN_TEIL2_EXERCISES[currentIdx - 1] : null;
  const nextExercise =
    currentIdx >= 0 && currentIdx < B1_LESEN_TEIL2_EXERCISES.length - 1
      ? B1_LESEN_TEIL2_EXERCISES[currentIdx + 1]
      : null;

  const fullArticleSpeechText = useMemo(() => {
    const parts = [exercise.articleTitle];
    if (exercise.articleSubtitle) parts.push(exercise.articleSubtitle);
    parts.push(...exercise.paragraphs);
    return parts.join('. ');
  }, [exercise.articleTitle, exercise.articleSubtitle, exercise.paragraphs]);

  const renderWords = (chunk: string, prefix: string) => {
    if (!chunk) return null;
    if (!highlightMode && markedCount === 0) {
      return chunk;
    }
    return chunk.split(/(\s+)/).map((part, idx) => {
      if (!part.trim()) return part;
      const tokenId = `${prefix}-${idx}`;
      const isMarked = Boolean(highlightedWords[tokenId]);
      return (
        <span
          key={tokenId}
          onClick={highlightMode ? () => toggleWordHighlight(tokenId) : undefined}
          className={`${
            highlightMode
              ? 'cursor-pointer hover:bg-amber-200/70 rounded px-0.5 transition-colors'
              : ''
          } ${isMarked ? 'bg-[#FDE047] text-slate-950 rounded px-0.5 font-semibold' : ''}`}
        >
          {part}
        </span>
      );
    });
  };

  return (
    <section
      data-testid="b1-lesen-teil2-runner"
      className="mx-auto max-w-6xl space-y-4"
    >
      {/* DARK NAVY TOP CONTROL BAR */}
      <div className="rounded-2xl border-2 border-[#FBBF24]/75 bg-gradient-to-r from-[#0B1426] via-[#0F1B33] to-[#162647] p-4 sm:p-5 text-white shadow-md space-y-3.5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              data-testid="b1-lt2-back-btn"
              onClick={() => {
                stopAudio();
                onBack();
              }}
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.07] hover:bg-white/15 px-3 py-2 text-xs font-extrabold text-white transition-colors cursor-pointer shrink-0"
            >
              <ArrowLeft className="h-4 w-4 text-[#FBBF24]" aria-hidden="true" />
              <span>Alle {B1_LESEN_TEIL2_TOTAL} Übungen</span>
            </button>
            <div className="min-w-0">
              <p className="text-[11px] font-black uppercase tracking-wider text-[#FBBF24]">
                ⭐ B1 TELC SPEZIAL · LESEN TEIL 2 · ÜBUNG{' '}
                {String(exercise.exerciseNumber).padStart(2, '0')} VON{' '}
                {B1_LESEN_TEIL2_TOTAL}
              </p>
              <h1 className="font-display text-base sm:text-xl font-black text-white truncate">
                {exercise.title} — {exercise.articleTitle}
              </h1>
            </div>
          </div>

          {/* RIGHT TOOLS: PROGRESS + TIMER + HIGHLIGHTER + AUDIO SPEED + RANDOM */}
          <div className="flex flex-wrap items-center gap-2">
            {/* PROGRESS COUNTER */}
            <div
              data-testid="b1-lt2-progress-counter"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.08] px-3 py-1.5 text-xs font-black tabular-nums"
            >
              <span className="text-[#FBBF24]">{answeredCount}/5</span>
              <span className="text-slate-200 hidden sm:inline">beantwortet</span>
              <span className="flex items-center gap-1" aria-hidden="true">
                {B1_LESEN_TEIL2_QUESTION_NUMBERS.map((n) => (
                  <span
                    key={n}
                    className={`h-2 w-2 rounded-full ${
                      answers[n] ? 'bg-emerald-400' : 'bg-white/25'
                    }`}
                  />
                ))}
              </span>
            </div>

            {/* COUNTDOWN TIMER */}
            <div
              data-testid="b1-lt2-timer"
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.08] px-3 py-1.5 text-xs font-black tabular-nums"
            >
              <Clock className="h-3.5 w-3.5 text-[#FBBF24]" aria-hidden="true" />
              <span>{formatCountdownMmSs(secondsLeft)}</span>
              <button
                type="button"
                aria-label={timerRunning ? 'Timer pausieren' : 'Timer starten'}
                onClick={() => setTimerRunning((r) => !r)}
                className="ml-1 rounded bg-white/15 hover:bg-white/25 p-1 text-white cursor-pointer"
              >
                {timerRunning ? (
                  <Pause className="h-3 w-3" />
                ) : (
                  <Play className="h-3 w-3" />
                )}
              </button>
              <button
                type="button"
                aria-label="Timer zurücksetzen"
                onClick={() => {
                  setTimerRunning(false);
                  setSecondsLeft(exercise.recommendedMinutes * 60);
                }}
                className="rounded bg-white/10 hover:bg-white/20 p-1 text-slate-300 cursor-pointer"
              >
                <RotateCcw className="h-3 w-3" />
              </button>
            </div>

            {/* WORT-MARKIER-TOOL */}
            <button
              type="button"
              data-testid="b1-lt2-highlight-toggle"
              aria-pressed={highlightMode}
              onClick={() => setHighlightMode((m) => !m)}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-extrabold transition-colors cursor-pointer ${
                highlightMode
                  ? 'bg-[#FBBF24] text-[#0B1426]'
                  : 'border border-white/15 bg-white/[0.08] text-white hover:bg-white/15'
              }`}
            >
              <Highlighter className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                Wort-Markieren{highlightMode ? ' AN' : ''}
                {markedCount > 0 ? ` (${markedCount})` : ''}
              </span>
            </button>

            {markedCount > 0 && (
              <button
                type="button"
                data-testid="b1-lt2-clear-highlights"
                onClick={() => setHighlightedWords({})}
                className="inline-flex items-center gap-1 rounded-xl border border-white/15 bg-white/[0.06] hover:bg-white/15 px-2.5 py-1.5 text-xs font-bold text-slate-200 cursor-pointer"
                title="Alle Wort-Markierungen löschen"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Löschen</span>
              </button>
            )}

            {/* AUDIO SPEED */}
            <button
              type="button"
              onClick={() => setSpeechRate((r) => (r === 1 ? 0.85 : 1))}
              className="inline-flex items-center gap-1 rounded-xl border border-white/15 bg-white/[0.08] hover:bg-white/15 px-2.5 py-1.5 text-xs font-bold text-slate-200 cursor-pointer tabular-nums"
              title="Vorlesegeschwindigkeit (de-DE)"
            >
              <Volume2 className="h-3.5 w-3.5 text-[#FBBF24]" aria-hidden="true" />
              <span>{speechRate === 1 ? '1.0×' : '0.85×'}</span>
            </button>

            {/* RANDOM SET */}
            <button
              type="button"
              data-testid="b1-lt2-random-btn"
              onClick={() => {
                stopAudio();
                onPickRandom();
              }}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#FBBF24] hover:bg-amber-300 px-3 py-1.5 text-xs font-black text-[#0B1426] transition-colors cursor-pointer"
            >
              <Shuffle className="h-3.5 w-3.5" aria-hidden="true" />
              <span>🎲 Zufälliges Set</span>
            </button>
          </div>
        </div>

        {/* SUB-BAR: INSTRUCTION + PREV/NEXT EXERCISE */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-white/10 text-xs">
          <p className="text-slate-300">
            <strong className="text-white">Aufgabe:</strong> Lesen Sie den Text links
            und lösen Sie die Aufgaben 6 bis 10 rechts. Wählen Sie bei jeder Aufgabe die
            richtige Lösung (A, B oder C).
          </p>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              disabled={!prevExercise}
              onClick={() => {
                if (prevExercise) {
                  stopAudio();
                  onSelectExercise(prevExercise);
                }
              }}
              className="inline-flex items-center gap-1 rounded-lg border border-white/15 bg-white/[0.06] hover:bg-white/15 disabled:opacity-40 px-2.5 py-1 text-[11px] font-bold text-white cursor-pointer disabled:cursor-not-allowed"
            >
              <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Vorherige</span>
            </button>
            <button
              type="button"
              disabled={!nextExercise}
              onClick={() => {
                if (nextExercise) {
                  stopAudio();
                  onSelectExercise(nextExercise);
                }
              }}
              className="inline-flex items-center gap-1 rounded-lg border border-white/15 bg-white/[0.06] hover:bg-white/15 disabled:opacity-40 px-2.5 py-1 text-[11px] font-bold text-white cursor-pointer disabled:cursor-not-allowed"
            >
              <span>Nächste</span>
              {nextExercise &&
              !isB1LesenTeil2Unlocked(
                nextExercise.exerciseNumber,
                hasFullAccess,
                isAdmin
              ) ? (
                <Lock className="h-3 w-3 text-[#FBBF24]" aria-hidden="true" />
              ) : (
                <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* EVALUATION RESULT BANNER */}
      {evalResult && (
        <div
          data-testid="b1-lt2-eval-banner"
          className={`rounded-2xl border-2 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
            evalResult.passed
              ? 'border-emerald-500 bg-emerald-50 text-emerald-950'
              : 'border-amber-400 bg-amber-50 text-amber-950'
          }`}
        >
          <div className="flex items-start gap-3">
            <CheckCircle2
              className={`h-6 w-6 shrink-0 mt-0.5 ${
                evalResult.passed ? 'text-emerald-600' : 'text-amber-600'
              }`}
              aria-hidden="true"
            />
            <div className="space-y-1">
              <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                <h2 className="font-display text-lg font-black">
                  Auswertung: {evalResult.correctCount} von {evalResult.totalCount}{' '}
                  richtig ({evalResult.points}/{evalResult.maxPoints} Punkte ·{' '}
                  {evalResult.percent} %)
                </h2>
                <span
                  className={`rounded-md px-2 py-0.5 text-[11px] font-black uppercase ${
                    evalResult.passed
                      ? 'bg-emerald-600 text-white'
                      : 'bg-amber-600 text-white'
                  }`}
                >
                  {evalResult.passed ? 'Bestanden (≥ 60 %)' : 'Weiter üben'}
                </span>
              </div>
              <p className="text-xs sm:text-sm font-medium">
                Alle Belegstellen (#6–#10) sind jetzt links direkt im Lesetext markiert
                — inklusive Begründung auf Deutsch und Arabisch.
              </p>
              <p className="text-xs font-extrabold tabular-nums">
                Lösungsschlüssel:{' '}
                {exercise.questions
                  .map((q) => `${q.number}=${q.solution}`)
                  .join(' · ')}
              </p>
            </div>
          </div>

          <button
            type="button"
            data-testid="b1-lt2-reset-btn"
            onClick={handleReset}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#0F1B33] hover:bg-[#162647] px-4 py-2.5 text-xs font-extrabold text-white transition-colors cursor-pointer shrink-0"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Neu starten</span>
          </button>
        </div>
      )}

      {/* SPLIT-SCREEN WORKSPACE */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* LEFT PANE: COMPLETE READING TEXT WITH [1], [2], [3]... + AUDIO + EVIDENCE HIGHLIGHTS */}
        <article
          data-testid="b1-lt2-left-pane"
          className="lg:col-span-7 rounded-2xl border-2 border-slate-200 bg-white p-5 sm:p-6 shadow-xs space-y-4"
        >
          {/* ARTICLE HEADER + FULL READ-ALOUD BUTTON */}
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 pb-3.5 border-b border-slate-200">
            <div className="space-y-1 min-w-0">
              <span className="inline-block text-[11px] font-black uppercase tracking-wider text-[#C81E1E]">
                {exercise.code} · Leseverstehen Teil 2 (Detailverstehen)
              </span>
              <h2 className="font-display text-lg sm:text-xl font-black text-[#162647] leading-snug">
                {exercise.articleTitle}
              </h2>
              {exercise.articleSubtitle && (
                <p className="text-xs sm:text-sm font-semibold text-slate-600">
                  {exercise.articleSubtitle}
                </p>
              )}
            </div>

            <button
              type="button"
              data-testid="b1-lt2-audio-full-btn"
              onClick={() => handleToggleAudio('full', fullArticleSpeechText)}
              aria-label={
                playingTarget === 'full'
                  ? 'Vorlesen des gesamten Textes stoppen'
                  : 'Ganzen Lesetext auf Deutsch vorlesen'
              }
              className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-extrabold transition-colors cursor-pointer ${
                playingTarget === 'full'
                  ? 'bg-[#C81E1E] text-white'
                  : 'border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-800'
              }`}
            >
              {playingTarget === 'full' ? (
                <>
                  <Square className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                  <span>Stopp</span>
                </>
              ) : (
                <>
                  <Volume2 className="h-3.5 w-3.5 text-[#C81E1E]" aria-hidden="true" />
                  <span>🔊 Ganzen Text vorlesen</span>
                </>
              )}
            </button>
          </div>

          {/* NUMBERED PARAGRAPHS [1], [2], [3]... */}
          <div className="space-y-4">
            {exercise.paragraphs.map((paragraph, index) => {
              const paraNum = index + 1;
              const targetKey = `p-${paraNum}`;
              const isPlaying = playingTarget === targetKey;
              const segments = evalResult
                ? splitParagraphWithLesen2Evidence(paragraph, evidencesList)
                : null;

              return (
                <div
                  key={paraNum}
                  data-testid={`b1-lt2-paragraph-${paraNum}`}
                  className="group rounded-xl border border-slate-100 bg-slate-50/40 p-3.5 sm:p-4 space-y-2 hover:border-slate-200 transition-colors"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      data-testid={`b1-lt2-paragraph-badge-${paraNum}`}
                      className="inline-flex h-6 min-w-7 items-center justify-center rounded-md bg-[#0F1B33] px-2 text-[11px] font-black text-[#FBBF24] tabular-nums"
                    >
                      [{paraNum}]
                    </span>
                    <button
                      type="button"
                      data-testid={`b1-lt2-audio-p-${paraNum}`}
                      onClick={() =>
                        handleToggleAudio(targetKey, `Absatz ${paraNum}. ${paragraph}`)
                      }
                      aria-label={
                        isPlaying
                          ? `Vorlesen von Absatz ${paraNum} stoppen`
                          : `Absatz ${paraNum} auf Deutsch vorlesen`
                      }
                      className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-bold transition-colors cursor-pointer ${
                        isPlaying
                          ? 'bg-[#C81E1E] text-white'
                          : 'border border-slate-200 bg-white hover:bg-slate-100 text-slate-700'
                      }`}
                    >
                      {isPlaying ? (
                        <>
                          <Square className="h-3 w-3 fill-current" aria-hidden="true" />
                          <span>Stopp</span>
                        </>
                      ) : (
                        <>
                          <Volume2
                            className="h-3 w-3 text-[#C81E1E]"
                            aria-hidden="true"
                          />
                          <span>🔊</span>
                        </>
                      )}
                    </button>
                  </div>

                  <p className="text-sm sm:text-[15px] leading-relaxed text-slate-800">
                    {segments
                      ? segments.map((seg, segIdx) => {
                          if (!seg.matchedQuestionNumber) {
                            return (
                              <span key={segIdx}>
                                {renderWords(seg.text, `p${paraNum}-s${segIdx}`)}
                              </span>
                            );
                          }
                          const qEval =
                            evalResult?.itemResults[seg.matchedQuestionNumber];
                          const isCorrect = qEval?.isCorrect ?? true;
                          return (
                            <mark
                              key={segIdx}
                              data-testid={`b1-lt2-evidence-q${seg.matchedQuestionNumber}`}
                              className={`rounded px-1 py-0.5 font-semibold ${
                                isCorrect
                                  ? 'bg-emerald-200/90 text-emerald-950'
                                  : 'bg-rose-200/90 text-rose-950'
                              }`}
                            >
                              <span
                                className={`mr-1 inline-block rounded px-1 py-0.2 text-[10px] font-black text-white align-middle ${
                                  isCorrect ? 'bg-emerald-700' : 'bg-rose-700'
                                }`}
                              >
                                #{seg.matchedQuestionNumber}
                              </span>
                              {renderWords(seg.text, `p${paraNum}-m${segIdx}`)}
                            </mark>
                          );
                        })
                      : renderWords(paragraph, `p${paraNum}`)}
                  </p>
                </div>
              );
            })}
          </div>
        </article>

        {/* RIGHT PANE: 5 MULTIPLE-CHOICE QUESTIONS (AUFGABEN 6-10) + EVALUATE CTA */}
        <aside
          data-testid="b1-lt2-right-pane"
          className="lg:col-span-5 lg:sticky lg:top-4 space-y-3.5"
        >
          <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-xs space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-display text-base font-extrabold text-[#162647]">
                Aufgaben 6–10 (A, B, C)
              </h2>
              <span className="text-[11px] font-bold text-slate-500">
                5 Punkte je Aufgabe
              </span>
            </div>

            <div className="space-y-3.5">
              {exercise.questions.map((q) => {
                const chosen = answers[q.number];
                const qEval = evalResult?.itemResults[q.number];

                return (
                  <div
                    key={q.number}
                    data-testid={`b1-lt2-question-card-${q.number}`}
                    className={`rounded-xl border-2 p-3.5 space-y-2.5 transition-colors ${
                      qEval
                        ? qEval.isCorrect
                          ? 'border-emerald-400 bg-emerald-50/40'
                          : 'border-rose-300 bg-rose-50/40'
                        : chosen
                          ? 'border-[#0F1B33]/40 bg-slate-50/40'
                          : 'border-slate-200 bg-white'
                    }`}
                  >
                    <div className="flex items-start gap-2">
                      <span className="inline-flex h-6 min-w-6 shrink-0 items-center justify-center rounded-md bg-[#0F1B33] px-1.5 text-xs font-black text-[#FBBF24] tabular-nums">
                        {q.number}
                      </span>
                      <p className="text-xs sm:text-[13px] font-extrabold text-[#162647] leading-snug pt-0.5">
                        {q.prompt}
                      </p>
                    </div>

                    <div
                      role="radiogroup"
                      aria-label={`Aufgabe ${q.number}`}
                      className="space-y-1.5"
                    >
                      {B1_LESEN_TEIL2_OPTION_KEYS.map((optKey) => {
                        const isSelected = chosen === optKey;
                        const isSolution = q.solution === optKey;

                        let optionClasses =
                          'border-slate-200 bg-white hover:border-[#0F1B33]/45 hover:bg-slate-50 text-slate-800';
                        let badgeClasses = 'bg-slate-100 text-slate-800';

                        if (qEval) {
                          if (isSolution) {
                            optionClasses =
                              'border-emerald-500 bg-emerald-50 text-emerald-950';
                            badgeClasses = 'bg-emerald-600 text-white';
                          } else if (isSelected && !isSolution) {
                            optionClasses =
                              'border-rose-400 bg-rose-50 text-rose-950';
                            badgeClasses = 'bg-rose-600 text-white';
                          } else {
                            optionClasses =
                              'border-slate-200 bg-white/60 text-slate-500';
                          }
                        } else if (isSelected) {
                          optionClasses =
                            'border-[#0F1B33] bg-[#0F1B33]/5 text-[#0F1B33] ring-1 ring-[#0F1B33]';
                          badgeClasses = 'bg-[#0F1B33] text-[#FBBF24]';
                        }

                        return (
                          <button
                            key={optKey}
                            type="button"
                            role="radio"
                            aria-checked={isSelected}
                            data-testid={`b1-lt2-q${q.number}-${optKey}`}
                            onClick={() => handleSelectOption(q.number, optKey)}
                            className={`w-full text-left rounded-lg border px-2.5 py-2 flex items-start gap-2.5 transition-all cursor-pointer ${optionClasses}`}
                          >
                            <span
                              className={`inline-flex h-5 w-5 shrink-0 items-center justify-center rounded text-[11px] font-black mt-0.5 ${badgeClasses}`}
                            >
                              {optKey}
                            </span>
                            <span className="text-xs font-semibold leading-snug">
                              {q.options[optKey]}
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    {/* POST-EVALUATION FEEDBACK (DE + AR) */}
                    {qEval && (
                      <div
                        data-testid={`b1-lt2-feedback-q${q.number}`}
                        className={`rounded-lg border p-2.5 text-[11px] space-y-1 ${
                          qEval.isCorrect
                            ? 'border-emerald-300 bg-emerald-50 text-emerald-950'
                            : 'border-rose-300 bg-rose-50 text-rose-950'
                        }`}
                      >
                        <div className="flex items-center gap-1.5 font-extrabold">
                          {qEval.isCorrect ? (
                            <CheckCircle2
                              className="h-3.5 w-3.5 text-emerald-600 shrink-0"
                              aria-hidden="true"
                            />
                          ) : (
                            <XCircle
                              className="h-3.5 w-3.5 text-rose-600 shrink-0"
                              aria-hidden="true"
                            />
                          )}
                          <span>
                            {qEval.isCorrect
                              ? `Richtig (+5 Pkt.) · Lösung ${q.solution}`
                              : `Falsch (gewählt: ${qEval.chosen ?? '—'}) · Richtig: ${q.solution}`}
                          </span>
                        </div>
                        <p className="text-slate-800 leading-relaxed">
                          <strong>Begründung (DE):</strong> {q.explanationDe}
                        </p>
                        <p
                          dir="rtl"
                          className="text-slate-700 leading-relaxed font-medium text-right"
                        >
                          <strong>التعليل:</strong> {q.explanationAr}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* EVALUATE CTA */}
            <div className="pt-2 border-t border-slate-100 flex flex-col gap-2">
              <button
                type="button"
                data-testid="b1-lt2-evaluate-btn"
                onClick={handleEvaluate}
                className="w-full h-11 inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-extrabold shadow-xs transition-colors cursor-pointer"
              >
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                <span>Auswerten &amp; Belegstellen zeigen</span>
              </button>
              <p className="text-[11px] text-center text-slate-500">
                Offizielle telc-B1-Wertung: 5 Punkte pro richtige Antwort (max. 25
                Punkte)
              </p>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
