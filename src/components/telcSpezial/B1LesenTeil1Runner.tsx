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
  B1_LESEN_TEIL1_EXERCISES,
  B1_LESEN_TEIL1_TOTAL,
} from '../../data/b1LesenTeil1Catalog';
import type {
  B1LesenTeil1Answers,
  B1LesenTeil1EvalResult,
  B1LesenTeil1Exercise,
  B1LesenTeil1HeadingKey,
} from '../../types/b1LesenTeil1';
import {
  countAssignedB1LesenTeil1,
  evaluateB1LesenTeil1,
  isB1LesenTeil1Unlocked,
  splitTextWithEvidence,
} from '../../utils/b1LesenTeil1Logic';
import { formatCountdownMmSs } from '../../utils/b1TelcSpezialLogic';

export interface B1LesenTeil1RunnerProps {
  exercise: B1LesenTeil1Exercise;
  hasFullAccess: boolean;
  isAdmin?: boolean;
  onBack: () => void;
  onSelectExercise: (target: B1LesenTeil1Exercise) => void;
  onPickRandom: () => void;
  onEvaluated: (result: B1LesenTeil1EvalResult) => void;
}

const TEXT_NUMBERS: readonly (1 | 2 | 3 | 4 | 5)[] = [1, 2, 3, 4, 5];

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

export function B1LesenTeil1Runner({
  exercise,
  hasFullAccess,
  isAdmin = false,
  onBack,
  onSelectExercise,
  onPickRandom,
  onEvaluated,
}: B1LesenTeil1RunnerProps) {
  const [answers, setAnswers] = useState<B1LesenTeil1Answers>({});
  const [activeTextNumber, setActiveTextNumber] = useState<1 | 2 | 3 | 4 | 5>(1);
  const [evalResult, setEvalResult] = useState<B1LesenTeil1EvalResult | null>(
    null
  );

  // Timer (default 20 minutes)
  const [secondsLeft, setSecondsLeft] = useState(
    exercise.recommendedMinutes * 60
  );
  const [timerRunning, setTimerRunning] = useState(false);

  // Wort-Markieren
  const [highlightMode, setHighlightMode] = useState(false);
  const [highlightedWords, setHighlightedWords] = useState<
    Record<string, boolean>
  >({});

  // Audio playback (`de-DE`)
  const [playingTextNumber, setPlayingTextNumber] = useState<number | null>(
    null
  );
  const [speechRate, setSpeechRate] = useState<0.85 | 1>(1);

  // Reset state whenever exercise changes
  useEffect(() => {
    setAnswers({});
    setActiveTextNumber(1);
    setEvalResult(null);
    setSecondsLeft(exercise.recommendedMinutes * 60);
    setTimerRunning(false);
    setHighlightedWords({});
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setPlayingTextNumber(null);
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
    setPlayingTextNumber(null);
  };

  const handleToggleAudio = (textNum: 1 | 2 | 3 | 4 | 5, content: string) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      return;
    }
    if (playingTextNumber === textNum) {
      stopAudio();
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(`Text ${textNum}. ${content}`);
    utterance.lang = 'de-DE';
    utterance.rate = speechRate;
    const voice = pickGermanVoice();
    if (voice) utterance.voice = voice;
    utterance.onend = () => setPlayingTextNumber(null);
    utterance.onerror = () => setPlayingTextNumber(null);
    setPlayingTextNumber(textNum);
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

  const assignedCount = useMemo(
    () => countAssignedB1LesenTeil1(answers),
    [answers]
  );

  const headingAssignedTo = useMemo(() => {
    const map: Partial<Record<B1LesenTeil1HeadingKey, 1 | 2 | 3 | 4 | 5>> = {};
    for (const num of TEXT_NUMBERS) {
      const k = answers[num];
      if (k) map[k] = num;
    }
    return map;
  }, [answers]);

  const headingByKey = useMemo(() => {
    const map = {} as Record<B1LesenTeil1HeadingKey, string>;
    for (const h of exercise.headings) {
      map[h.key] = h.text;
    }
    return map;
  }, [exercise.headings]);

  const handleAssignHeading = (
    textNum: 1 | 2 | 3 | 4 | 5,
    headingKey: B1LesenTeil1HeadingKey | ''
  ) => {
    setAnswers((prev) => {
      const next: B1LesenTeil1Answers = { ...prev };
      if (!headingKey) {
        delete next[textNum];
        return next;
      }
      // Keep headings 1-to-1 when picking via cards/select: clear duplicate on another text
      for (const n of TEXT_NUMBERS) {
        if (n !== textNum && next[n] === headingKey) {
          delete next[n];
        }
      }
      next[textNum] = headingKey;
      return next;
    });
    setEvalResult(null);
  };

  const handleClickHeadingCard = (headingKey: B1LesenTeil1HeadingKey) => {
    const currentlyOnActive = answers[activeTextNumber] === headingKey;
    if (currentlyOnActive) {
      handleAssignHeading(activeTextNumber, '');
      return;
    }
    handleAssignHeading(activeTextNumber, headingKey);

    // Advance focus to next unassigned text for smooth workflow
    const nextUnassigned = TEXT_NUMBERS.find(
      (n) => n !== activeTextNumber && !answers[n]
    );
    if (nextUnassigned) {
      setActiveTextNumber(nextUnassigned);
    }
  };

  const handleEvaluate = () => {
    const result = evaluateB1LesenTeil1(exercise, answers);
    setEvalResult(result);
    setTimerRunning(false);
    onEvaluated(result);
  };

  const handleReset = () => {
    setAnswers({});
    setEvalResult(null);
    setActiveTextNumber(1);
    setSecondsLeft(exercise.recommendedMinutes * 60);
    setTimerRunning(false);
  };

  const currentIdx = B1_LESEN_TEIL1_EXERCISES.findIndex(
    (e) => e.id === exercise.id
  );
  const prevExercise =
    currentIdx > 0 ? B1_LESEN_TEIL1_EXERCISES[currentIdx - 1] : null;
  const nextExercise =
    currentIdx >= 0 && currentIdx < B1_LESEN_TEIL1_EXERCISES.length - 1
      ? B1_LESEN_TEIL1_EXERCISES[currentIdx + 1]
      : null;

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
      data-testid="b1-lesen-teil1-runner"
      className="mx-auto max-w-6xl space-y-4"
    >
      {/* DARK NAVY TOP CONTROL BAR */}
      <div className="rounded-2xl border-2 border-[#FBBF24]/75 bg-gradient-to-r from-[#0B1426] via-[#0F1B33] to-[#162647] p-4 sm:p-5 text-white shadow-md space-y-3.5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              data-testid="b1-lt1-back-btn"
              onClick={() => {
                stopAudio();
                onBack();
              }}
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.07] hover:bg-white/15 px-3 py-2 text-xs font-extrabold text-white transition-colors cursor-pointer shrink-0"
            >
              <ArrowLeft className="h-4 w-4 text-[#FBBF24]" aria-hidden="true" />
              <span>Alle {B1_LESEN_TEIL1_TOTAL} Übungen</span>
            </button>
            <div className="min-w-0">
              <p className="text-[11px] font-black uppercase tracking-wider text-[#FBBF24]">
                ⭐ B1 TELC SPEZIAL · LESEN TEIL 1 · ÜBUNG{' '}
                {String(exercise.exerciseNumber).padStart(2, '0')} VON{' '}
                {B1_LESEN_TEIL1_TOTAL}
              </p>
              <h1 className="font-display text-base sm:text-xl font-black text-white truncate">
                {exercise.title}
              </h1>
            </div>
          </div>

          {/* RIGHT TOOLS: PROGRESS + TIMER + HIGHLIGHTER + AUDIO SPEED + RANDOM */}
          <div className="flex flex-wrap items-center gap-2">
            {/* PROGRESS COUNTER */}
            <div
              data-testid="b1-lt1-progress-counter"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.08] px-3 py-1.5 text-xs font-black tabular-nums"
            >
              <span className="text-[#FBBF24]">{assignedCount}/5</span>
              <span className="text-slate-200 hidden sm:inline">zugeordnet</span>
              <span className="flex items-center gap-1" aria-hidden="true">
                {TEXT_NUMBERS.map((n) => (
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
              data-testid="b1-lt1-timer"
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
              data-testid="b1-lt1-highlight-toggle"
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
                data-testid="b1-lt1-clear-highlights"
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
              data-testid="b1-lt1-random-btn"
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
            <strong className="text-white">Aufgabe:</strong> Lesen Sie die 5 Texte
            links und ordnen Sie jedem Text die passende Überschrift (A–J) rechts zu.
            Jede Überschrift passt nur einmal.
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
              !isB1LesenTeil1Unlocked(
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
          data-testid="b1-lt1-eval-banner"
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
                Alle Belegstellen sind jetzt links im jeweiligen Text grün markiert —
                inklusive Begründung auf Deutsch und Arabisch.
              </p>
              <p className="text-xs font-extrabold tabular-nums">
                Lösungsschlüssel:{' '}
                {exercise.texts
                  .map((t) => `T${t.number}=${t.solution}`)
                  .join(' · ')}
              </p>
            </div>
          </div>

          <button
            type="button"
            data-testid="b1-lt1-reset-btn"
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
        {/* LEFT PANE: 5 READING TEXTS WITH [1]-[5], AUDIO BUTTONS & EVIDENCE HIGHLIGHTING */}
        <div
          data-testid="b1-lt1-left-pane"
          className="lg:col-span-7 space-y-4"
        >
          {exercise.texts.map((item) => {
            const chosenKey = answers[item.number] ?? '';
            const itemEval = evalResult?.itemResults[item.number];
            const isActive = activeTextNumber === item.number;
            const isPlaying = playingTextNumber === item.number;
            const evidenceSplit = evalResult
              ? splitTextWithEvidence(item.text, item.evidenceQuote)
              : null;

            return (
              <article
                key={item.number}
                data-testid={`b1-lt1-text-card-${item.number}`}
                className={`rounded-2xl border-2 bg-white p-4 sm:p-5 transition-all space-y-3 ${
                  itemEval
                    ? itemEval.isCorrect
                      ? 'border-emerald-400 shadow-xs'
                      : 'border-rose-300 shadow-xs'
                    : isActive
                      ? 'border-[#0F1B33] shadow-sm'
                      : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                {/* CARD HEADER: [N] BADGE + TEXT TITLE + AUDIO + STATUS */}
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <button
                      type="button"
                      data-testid={`b1-lt1-paragraph-badge-${item.number}`}
                      onClick={() => setActiveTextNumber(item.number)}
                      className={`inline-flex h-8 min-w-8 items-center justify-center rounded-lg px-2 text-xs font-black tabular-nums transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-[#0F1B33] text-[#FBBF24] ring-2 ring-[#FBBF24]/60'
                          : 'bg-slate-100 text-[#0F1B33] hover:bg-slate-200'
                      }`}
                      title={`Text ${item.number} zum Zuordnen auswählen`}
                    >
                      [{item.number}]
                    </button>
                    <h2 className="font-display text-sm sm:text-base font-extrabold text-[#162647]">
                      Text {item.number}
                    </h2>
                    {chosenKey && (
                      <span
                        className={`rounded-md px-2 py-0.5 text-xs font-black ${
                          itemEval
                            ? itemEval.isCorrect
                              ? 'bg-emerald-100 text-emerald-800'
                              : 'bg-rose-100 text-rose-800'
                            : 'bg-[#0F1B33]/10 text-[#0F1B33]'
                        }`}
                      >
                        Gewählt: {chosenKey}
                      </span>
                    )}
                  </div>

                  <button
                    type="button"
                    data-testid={`b1-lt1-audio-btn-${item.number}`}
                    onClick={() => handleToggleAudio(item.number, item.text)}
                    aria-label={
                      isPlaying
                        ? `Vorlesen von Text ${item.number} stoppen`
                        : `Text ${item.number} auf Deutsch vorlesen`
                    }
                    className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                      isPlaying
                        ? 'bg-[#C81E1E] text-white'
                        : 'border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-800'
                    }`}
                  >
                    {isPlaying ? (
                      <>
                        <Square className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                        <span>Stopp</span>
                      </>
                    ) : (
                      <>
                        <Volume2 className="h-3.5 w-3.5 text-[#C81E1E]" aria-hidden="true" />
                        <span>🔊 Vorlesen</span>
                      </>
                    )}
                  </button>
                </div>

                {/* READING TEXT WITH OPTIONAL HIGHLIGHTER & AUTOMATIC EVIDENCE MARKING */}
                <p className="text-sm sm:text-[15px] leading-relaxed text-slate-800">
                  {evidenceSplit && evidenceSplit.found ? (
                    <>
                      {renderWords(evidenceSplit.before, `t${item.number}-b`)}
                      <mark
                        data-testid={`b1-lt1-evidence-t${item.number}`}
                        className="rounded bg-emerald-200/90 px-1 py-0.5 font-semibold text-emerald-950"
                      >
                        <span className="mr-1 inline-block rounded bg-emerald-700 px-1 py-0.2 text-[10px] font-black text-white align-middle">
                          #{item.number}
                        </span>
                        {renderWords(evidenceSplit.match, `t${item.number}-m`)}
                      </mark>
                      {renderWords(evidenceSplit.after, `t${item.number}-a`)}
                    </>
                  ) : (
                    renderWords(item.text, `t${item.number}`)
                  )}
                </p>

                {/* INLINE DROPDOWN SELECTOR FOR QUICK ASSIGNMENT */}
                <div className="pt-2 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <label
                    htmlFor={`b1-lt1-select-${item.number}`}
                    className="text-xs font-bold text-slate-600"
                  >
                    Überschrift für Text {item.number}:
                  </label>
                  <select
                    id={`b1-lt1-select-${item.number}`}
                    data-testid={`b1-lt1-select-${item.number}`}
                    value={chosenKey}
                    onFocus={() => setActiveTextNumber(item.number)}
                    onChange={(e) =>
                      handleAssignHeading(
                        item.number,
                        e.target.value as B1LesenTeil1HeadingKey | ''
                      )
                    }
                    className="w-full sm:max-w-md rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-bold text-slate-900 focus:outline-none focus:border-[#0F1B33] cursor-pointer"
                  >
                    <option value="">— Überschrift A–J auswählen —</option>
                    {exercise.headings.map((h) => (
                      <option key={h.key} value={h.key}>
                        {h.key}) {h.text}
                      </option>
                    ))}
                  </select>
                </div>

                {/* EVALUATION FEEDBACK: SOLUTION + DE/AR EXPLANATION */}
                {itemEval && (
                  <div
                    data-testid={`b1-lt1-feedback-t${item.number}`}
                    className={`rounded-xl border p-3.5 text-xs space-y-1.5 ${
                      itemEval.isCorrect
                        ? 'border-emerald-300 bg-emerald-50/90 text-emerald-950'
                        : 'border-rose-300 bg-rose-50/90 text-rose-950'
                    }`}
                  >
                    <div className="flex items-center gap-1.5 font-extrabold">
                      {itemEval.isCorrect ? (
                        <CheckCircle2
                          className="h-4 w-4 text-emerald-600 shrink-0"
                          aria-hidden="true"
                        />
                      ) : (
                        <XCircle
                          className="h-4 w-4 text-rose-600 shrink-0"
                          aria-hidden="true"
                        />
                      )}
                      <span>
                        {itemEval.isCorrect
                          ? `Richtig (+5 Pkt.) · Lösung ${item.solution}: ${headingByKey[item.solution]}`
                          : `Falsch (gewählt: ${itemEval.chosen ?? '—'}) · Richtige Lösung ${item.solution}: ${headingByKey[item.solution]}`}
                      </span>
                    </div>
                    <p className="text-slate-800 leading-relaxed">
                      <strong>Begründung (DE):</strong> {item.explanationDe}
                    </p>
                    <p
                      dir="rtl"
                      className="text-slate-700 leading-relaxed font-medium text-right"
                    >
                      <strong>التعليل:</strong> {item.explanationAr}
                    </p>
                  </div>
                )}
              </article>
            );
          })}
        </div>

        {/* RIGHT PANE: CLICKABLE HEADING CARDS A-J + TARGET TEXT SELECTOR + EVALUATE CTA */}
        <aside
          data-testid="b1-lt1-right-pane"
          className="lg:col-span-5 lg:sticky lg:top-4 space-y-3"
        >
          <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-xs space-y-3.5">
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-display text-base font-extrabold text-[#162647]">
                  Überschriften (A–J)
                </h2>
                <span className="text-[11px] font-bold text-slate-500">
                  Klicken zum Zuordnen
                </span>
              </div>

              {/* ACTIVE TARGET TEXT PICKER */}
              <div
                role="group"
                aria-label="Aktiven Text für Zuordnung wählen"
                className="flex flex-wrap items-center gap-1.5"
              >
                <span className="text-[11px] font-bold text-slate-600 mr-1">
                  Aktiv:
                </span>
                {TEXT_NUMBERS.map((n) => {
                  const isCurrent = activeTextNumber === n;
                  const val = answers[n];
                  return (
                    <button
                      key={n}
                      type="button"
                      data-testid={`b1-lt1-target-t${n}`}
                      aria-pressed={isCurrent}
                      onClick={() => setActiveTextNumber(n)}
                      className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-extrabold transition-colors cursor-pointer ${
                        isCurrent
                          ? 'bg-[#0F1B33] text-[#FBBF24]'
                          : val
                            ? 'bg-emerald-50 border border-emerald-300 text-emerald-900 hover:bg-emerald-100'
                            : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                      }`}
                    >
                      <span>T{n}</span>
                      {val && (
                        <span className="rounded bg-white/20 px-1 text-[10px]">
                          {val}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 10 CLICKABLE HEADING CARDS A-J */}
            <div className="space-y-2">
              {exercise.headings.map((heading) => {
                const assignedNum = headingAssignedTo[heading.key];
                const isAssignedToActive = assignedNum === activeTextNumber;
                const isSolutionForAny = evalResult
                  ? exercise.texts.find((t) => t.solution === heading.key)
                  : undefined;

                return (
                  <button
                    key={heading.key}
                    type="button"
                    data-testid={`b1-lt1-heading-${heading.key}`}
                    onClick={() => handleClickHeadingCard(heading.key)}
                    className={`w-full text-left rounded-xl border p-3 flex items-start justify-between gap-2.5 transition-all cursor-pointer ${
                      evalResult && isSolutionForAny
                        ? 'border-emerald-400 bg-emerald-50/70'
                        : isAssignedToActive
                          ? 'border-[#0F1B33] bg-[#0F1B33]/5 ring-1 ring-[#0F1B33]'
                          : assignedNum
                            ? 'border-amber-300 bg-amber-50/50 hover:border-[#0F1B33]/40'
                            : 'border-slate-200 bg-white hover:border-[#0F1B33]/40 hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-start gap-2.5 min-w-0">
                      <span
                        className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-xs font-black ${
                          isAssignedToActive
                            ? 'bg-[#0F1B33] text-[#FBBF24]'
                            : assignedNum
                              ? 'bg-amber-400 text-[#0B1426]'
                              : 'bg-slate-100 text-slate-800'
                        }`}
                      >
                        {heading.key}
                      </span>
                      <span className="text-xs sm:text-[13px] font-semibold text-slate-800 leading-snug">
                        {heading.text}
                      </span>
                    </div>

                    <div className="flex flex-col items-end gap-1 shrink-0">
                      {assignedNum && (
                        <span className="rounded-md bg-[#0F1B33] px-1.5 py-0.5 text-[10px] font-black text-[#FBBF24]">
                          Text {assignedNum}
                        </span>
                      )}
                      {evalResult && isSolutionForAny && (
                        <span className="rounded-md bg-emerald-700 px-1.5 py-0.5 text-[10px] font-black text-white">
                          Lösung T{isSolutionForAny.number}
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* EVALUATE CTA */}
            <div className="pt-2 border-t border-slate-100 flex flex-col gap-2">
              <button
                type="button"
                data-testid="b1-lt1-evaluate-btn"
                onClick={handleEvaluate}
                className="w-full h-11 inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-extrabold shadow-xs transition-colors cursor-pointer"
              >
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                <span>Auswerten &amp; Belegstellen zeigen</span>
              </button>
              <p className="text-[11px] text-center text-slate-500">
                Offizielle telc-B1-Wertung: 5 Punkte pro richtige Zuordnung (max. 25
                Punkte)
              </p>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
