import { useEffect, useMemo, useRef, useState } from 'react';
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
  Search,
  Shuffle,
  Square,
  Trash2,
  Volume2,
  X,
  XCircle,
} from 'lucide-react';
import {
  B1_LESEN_TEIL3_EXERCISES,
  B1_LESEN_TEIL3_TOTAL,
} from '../../data/b1LesenTeil3Catalog';
import type {
  B1LesenTeil3AdNumber,
  B1LesenTeil3AnswerKey,
  B1LesenTeil3Answers,
  B1LesenTeil3EvalResult,
  B1LesenTeil3Exercise,
  B1LesenTeil3SituationNumber,
} from '../../types/b1LesenTeil3';
import {
  B1_LESEN_TEIL3_ANSWER_OPTIONS,
  B1_LESEN_TEIL3_SITUATION_NUMBERS,
  countAnsweredB1LesenTeil3,
  evaluateB1LesenTeil3,
  filterB1LesenTeil3Ads,
  formatB1Lesen3Points,
  getAdEvaluationHighlights,
  isB1LesenTeil3Unlocked,
} from '../../utils/b1LesenTeil3Logic';
import { formatCountdownMmSs } from '../../utils/b1TelcSpezialLogic';

export interface B1LesenTeil3RunnerProps {
  exercise: B1LesenTeil3Exercise;
  hasFullAccess: boolean;
  isAdmin?: boolean;
  onBack: () => void;
  onSelectExercise: (target: B1LesenTeil3Exercise) => void;
  onPickRandom: () => void;
  onEvaluated: (result: B1LesenTeil3EvalResult) => void;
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

export function B1LesenTeil3Runner({
  exercise,
  hasFullAccess,
  isAdmin = false,
  onBack,
  onSelectExercise,
  onPickRandom,
  onEvaluated,
}: B1LesenTeil3RunnerProps) {
  const [answers, setAnswers] = useState<B1LesenTeil3Answers>({});
  const [evalResult, setEvalResult] = useState<B1LesenTeil3EvalResult | null>(
    null
  );

  // Countdown timer
  const [secondsLeft, setSecondsLeft] = useState(
    exercise.recommendedMinutes * 60
  );
  const [timerRunning, setTimerRunning] = useState(false);

  // Ad search & Wort-Markieren
  const [adSearch, setAdSearch] = useState('');
  const [highlightMode, setHighlightMode] = useState(false);
  const [highlightedWords, setHighlightedWords] = useState<
    Record<string, boolean>
  >({});
  const [focusedAdNumber, setFocusedAdNumber] =
    useState<B1LesenTeil3AdNumber | null>(null);

  // Audio playback (`de-DE`)
  const [playingTarget, setPlayingTarget] = useState<string | null>(null);
  const [speechRate, setSpeechRate] = useState<0.85 | 1>(1);

  const adCardRefs = useRef<Partial<Record<B1LesenTeil3AdNumber, HTMLElement | null>>>({});

  // Reset state whenever exercise changes
  useEffect(() => {
    setAnswers({});
    setEvalResult(null);
    setSecondsLeft(exercise.recommendedMinutes * 60);
    setTimerRunning(false);
    setAdSearch('');
    setHighlightedWords({});
    setFocusedAdNumber(null);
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

  // Stop speech synthesis on unmount
  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const stopSpeech = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setPlayingTarget(null);
  };

  const speakGerman = (targetKey: string, textToRead: string) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      return;
    }
    if (playingTarget === targetKey) {
      stopSpeech();
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(textToRead);
    utterance.lang = 'de-DE';
    utterance.rate = speechRate;
    const voice = pickGermanVoice();
    if (voice) utterance.voice = voice;
    utterance.onend = () => setPlayingTarget(null);
    utterance.onerror = () => setPlayingTarget(null);
    setPlayingTarget(targetKey);
    window.speechSynthesis.speak(utterance);
  };

  const handleToggleWord = (wordKey: string) => {
    if (!highlightMode) return;
    setHighlightedWords((prev) => ({
      ...prev,
      [wordKey]: !prev[wordKey],
    }));
  };

  const handleSelectAnswer = (
    sitNum: B1LesenTeil3SituationNumber,
    value: B1LesenTeil3AnswerKey | ''
  ) => {
    if (evalResult) return;
    setAnswers((prev) => {
      const next = { ...prev };
      if (!value) {
        delete next[sitNum];
      } else {
        next[sitNum] = value;
      }
      return next;
    });
  };

  const handleEvaluate = () => {
    const result = evaluateB1LesenTeil3(exercise, answers);
    setEvalResult(result);
    setTimerRunning(false);
    setAdSearch('');
    onEvaluated(result);
  };

  const handleReset = () => {
    setAnswers({});
    setEvalResult(null);
    setSecondsLeft(exercise.recommendedMinutes * 60);
    setTimerRunning(false);
    setFocusedAdNumber(null);
  };

  const scrollToAd = (adNum: B1LesenTeil3AdNumber) => {
    setAdSearch('');
    setFocusedAdNumber(adNum);
    window.setTimeout(() => {
      const el = adCardRefs.current[adNum];
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 60);
  };

  const answeredCount = useMemo(
    () => countAnsweredB1LesenTeil3(answers),
    [answers]
  );

  const markedCount = useMemo(
    () => Object.values(highlightedWords).filter(Boolean).length,
    [highlightedWords]
  );

  const visibleAds = useMemo(
    () => filterB1LesenTeil3Ads(exercise.ads, adSearch),
    [exercise.ads, adSearch]
  );

  const adHighlights = useMemo(
    () => getAdEvaluationHighlights(evalResult),
    [evalResult]
  );

  // Track which ads are already selected by user (to show subtle usage indicator)
  const chosenCountByAd = useMemo(() => {
    const counts: Partial<Record<B1LesenTeil3AdNumber, B1LesenTeil3SituationNumber[]>> = {};
    for (const sitNum of B1_LESEN_TEIL3_SITUATION_NUMBERS) {
      const val = answers[sitNum];
      if (val && val !== 'X') {
        counts[val] = [...(counts[val] ?? []), sitNum];
      }
    }
    return counts;
  }, [answers]);

  const currentIdx = B1_LESEN_TEIL3_EXERCISES.findIndex(
    (e) => e.id === exercise.id
  );
  const prevExercise =
    currentIdx > 0 ? B1_LESEN_TEIL3_EXERCISES[currentIdx - 1] : null;
  const nextExercise =
    currentIdx >= 0 && currentIdx < B1_LESEN_TEIL3_EXERCISES.length - 1
      ? B1_LESEN_TEIL3_EXERCISES[currentIdx + 1]
      : null;

  const evalBySituation = useMemo(() => {
    const map: Partial<
      Record<B1LesenTeil3SituationNumber, B1LesenTeil3EvalResult['items'][number]>
    > = {};
    evalResult?.items.forEach((item) => {
      map[item.number] = item;
    });
    return map;
  }, [evalResult]);

  const renderInteractiveText = (text: string, prefix: string) => {
    const tokens = text.split(/(\s+)/);
    const searchLower = adSearch.trim().toLowerCase();
    return tokens.map((tok, i) => {
      if (!tok.trim()) return <span key={`${prefix}-ws-${i}`}>{tok}</span>;
      const key = `${prefix}-${i}`;
      const isMarked = Boolean(highlightedWords[key]);
      const isSearchHit =
        Boolean(searchLower) && tok.toLowerCase().includes(searchLower);

      if (!highlightMode && !isMarked && !isSearchHit) {
        return <span key={key}>{tok}</span>;
      }
      return (
        <span
          key={key}
          onClick={() => handleToggleWord(key)}
          className={`rounded px-0.5 transition-colors ${
            highlightMode ? 'cursor-pointer hover:bg-amber-200/80' : ''
          } ${
            isMarked
              ? 'bg-amber-300/90 text-[#0B1426] font-semibold'
              : isSearchHit
                ? 'bg-yellow-200 text-[#0B1426] font-semibold'
                : ''
          }`}
        >
          {tok}
        </span>
      );
    });
  };

  return (
    <section
      data-testid="b1-lesen-teil3-runner"
      className="mx-auto max-w-7xl space-y-4"
    >
      {/* DARK NAVY / GOLD TOP BAR */}
      <header className="rounded-2xl border-2 border-[#FBBF24]/75 bg-gradient-to-br from-[#0B1426] via-[#0F1B33] to-[#162647] p-4 sm:p-5 text-white shadow-[0_10px_28px_rgba(11,20,38,0.25)] space-y-3.5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              data-testid="b1-lt3-back-btn"
              onClick={onBack}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.06] hover:bg-white/15 px-3 py-2 text-xs font-extrabold text-white transition-colors cursor-pointer"
            >
              <ArrowLeft className="h-3.5 w-3.5 text-[#FBBF24]" aria-hidden="true" />
              <span>Alle {B1_LESEN_TEIL3_TOTAL} Übungen</span>
            </button>

            <div className="min-w-0">
              <p className="text-[11px] font-black uppercase tracking-wider text-[#FBBF24]">
                ⭐ B1 TELC SPEZIAL · LESEN TEIL 3 · ÜBUNG{' '}
                {String(exercise.exerciseNumber).padStart(2, '0')} VON{' '}
                {B1_LESEN_TEIL3_TOTAL}
              </p>
              <h1 className="font-display text-lg sm:text-xl font-black tracking-tight text-white truncate">
                {exercise.title} — {exercise.themeSummary}
              </h1>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              data-testid="b1-lt3-prev-btn"
              disabled={!prevExercise}
              onClick={() => prevExercise && onSelectExercise(prevExercise)}
              className="inline-flex items-center gap-1 rounded-lg border border-white/15 bg-white/[0.06] hover:bg-white/15 disabled:opacity-40 disabled:cursor-not-allowed px-2.5 py-1.5 text-xs font-bold text-white transition-colors cursor-pointer"
            >
              <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Vorherige</span>
            </button>
            <button
              type="button"
              data-testid="b1-lt3-next-btn"
              disabled={!nextExercise}
              onClick={() => nextExercise && onSelectExercise(nextExercise)}
              className="inline-flex items-center gap-1 rounded-lg border border-white/15 bg-white/[0.06] hover:bg-white/15 disabled:opacity-40 disabled:cursor-not-allowed px-2.5 py-1.5 text-xs font-bold text-white transition-colors cursor-pointer"
            >
              <span>Nächste</span>
              {nextExercise &&
              !isB1LesenTeil3Unlocked(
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

        {/* TOOLBAR: PROGRESS DOTS · TIMER · WORT-MARKIEREN · AUDIO SPEED · RANDOM SET */}
        <div className="flex flex-wrap items-center justify-between gap-2.5 pt-1">
          <div className="flex flex-wrap items-center gap-2">
            {/* Progress counter + 10 dots */}
            <div
              data-testid="b1-lt3-progress-pill"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.07] px-3 py-1.5 text-xs font-extrabold tabular-nums"
            >
              <span className="text-[#FBBF24]">
                {answeredCount}/10
              </span>
              <span className="text-slate-200">beantwortet</span>
              <span className="inline-flex items-center gap-1 ml-1" aria-hidden="true">
                {B1_LESEN_TEIL3_SITUATION_NUMBERS.map((num) => {
                  const res = evalBySituation[num];
                  const answered = Boolean(answers[num]);
                  return (
                    <span
                      key={num}
                      className={`h-2 w-2 rounded-full ${
                        res
                          ? res.isCorrect
                            ? 'bg-emerald-400'
                            : 'bg-rose-400'
                          : answered
                            ? 'bg-[#FBBF24]'
                            : 'bg-white/25'
                      }`}
                    />
                  );
                })}
              </span>
            </div>

            {/* Countdown Timer */}
            <div
              data-testid="b1-lt3-timer"
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.07] px-2.5 py-1.5 text-xs font-extrabold tabular-nums"
            >
              <Clock className="h-3.5 w-3.5 text-[#FBBF24]" aria-hidden="true" />
              <span>{formatCountdownMmSs(secondsLeft)}</span>
              <button
                type="button"
                onClick={() => setTimerRunning((r) => !r)}
                aria-label={timerRunning ? 'Timer pausieren' : 'Timer starten'}
                className="rounded-md bg-white/10 hover:bg-white/20 p-1 text-white transition-colors cursor-pointer"
              >
                {timerRunning ? (
                  <Pause className="h-3 w-3" aria-hidden="true" />
                ) : (
                  <Play className="h-3 w-3" aria-hidden="true" />
                )}
              </button>
              <button
                type="button"
                onClick={() => {
                  setTimerRunning(false);
                  setSecondsLeft(exercise.recommendedMinutes * 60);
                }}
                aria-label="Timer zurücksetzen"
                className="rounded-md bg-white/10 hover:bg-white/20 p-1 text-white transition-colors cursor-pointer"
              >
                <RotateCcw className="h-3 w-3" aria-hidden="true" />
              </button>
            </div>

            {/* Wort-Markieren */}
            <button
              type="button"
              data-testid="b1-lt3-highlight-toggle"
              aria-pressed={highlightMode}
              onClick={() => setHighlightMode((v) => !v)}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-extrabold transition-colors cursor-pointer ${
                highlightMode
                  ? 'border-[#FBBF24] bg-[#FBBF24] text-[#0B1426]'
                  : 'border-white/15 bg-white/[0.07] hover:bg-white/15 text-white'
              }`}
            >
              <Highlighter className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Wort-Markieren</span>
            </button>

            {markedCount > 0 && (
              <button
                type="button"
                onClick={() => setHighlightedWords({})}
                className="inline-flex items-center gap-1 rounded-xl border border-white/15 bg-white/[0.07] hover:bg-white/15 px-2.5 py-1.5 text-xs font-bold text-slate-200 transition-colors cursor-pointer"
              >
                <Trash2 className="h-3 w-3" aria-hidden="true" />
                <span>{markedCount} löschen</span>
              </button>
            )}

            {/* Speech rate toggle */}
            <button
              type="button"
              onClick={() => setSpeechRate((r) => (r === 1 ? 0.85 : 1))}
              aria-label="Vorlesegeschwindigkeit umschalten"
              className="inline-flex items-center gap-1 rounded-xl border border-white/15 bg-white/[0.07] hover:bg-white/15 px-2.5 py-1.5 text-xs font-extrabold text-white transition-colors cursor-pointer tabular-nums"
            >
              <Volume2 className="h-3.5 w-3.5 text-[#FBBF24]" aria-hidden="true" />
              <span>{speechRate.toFixed(speechRate === 1 ? 1 : 2)}×</span>
            </button>

            {/* Random Set */}
            <button
              type="button"
              data-testid="b1-lt3-random-btn"
              onClick={onPickRandom}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#FBBF24] hover:bg-amber-300 px-3 py-1.5 text-xs font-black text-[#0B1426] transition-colors cursor-pointer"
            >
              <Shuffle className="h-3.5 w-3.5" aria-hidden="true" />
              <span>🎲 Zufälliges Set</span>
            </button>
          </div>
        </div>

        <p className="text-xs text-slate-300 border-t border-white/10 pt-2.5">
          <strong className="text-white">Aufgabe:</strong> Lesen Sie die 12
          Anzeigen links und die 10 Situationen (11–20) rechts. Welche Anzeige
          (1–12) passt zu welcher Situation? Gibt es keine passende Anzeige,
          wählen Sie <strong className="text-[#FBBF24]">X</strong>.
        </p>
      </header>

      {/* EVALUATION SUMMARY BANNER */}
      {evalResult && (
        <div
          data-testid="b1-lt3-eval-banner"
          className={`rounded-2xl border-2 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
            evalResult.passed
              ? 'border-emerald-500 bg-emerald-50/95 text-emerald-950'
              : 'border-rose-400 bg-rose-50/95 text-rose-950'
          }`}
        >
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              {evalResult.passed ? (
                <CheckCircle2
                  className="h-5 w-5 text-emerald-600 shrink-0"
                  aria-hidden="true"
                />
              ) : (
                <XCircle
                  className="h-5 w-5 text-rose-600 shrink-0"
                  aria-hidden="true"
                />
              )}
              <h2 className="font-display text-base sm:text-lg font-black">
                Auswertung: {evalResult.correctCount} von {evalResult.totalCount}{' '}
                richtig ({formatB1Lesen3Points(evalResult.points)}/
                {formatB1Lesen3Points(evalResult.maxPoints)} Punkte ·{' '}
                {evalResult.percent} %)
              </h2>
              <span
                className={`rounded-md px-2 py-0.5 text-[11px] font-black uppercase ${
                  evalResult.passed
                    ? 'bg-emerald-600 text-white'
                    : 'bg-rose-600 text-white'
                }`}
              >
                {evalResult.passed
                  ? 'Bestanden (≥ 60 %)'
                  : 'Weiter üben (< 60 %)'}
              </span>
            </div>
            <p className="text-xs font-medium opacity-90">
              Alle passenden Anzeigen sind links farbig markiert (grün = richtig
              / Lösung, rot = falsch gewählt) — inklusive Begründung auf Deutsch
              und Arabisch für alle 10 Situationen (auch bei X).
            </p>
            <p className="text-[11px] font-bold font-mono tracking-tight">
              Lösungsschlüssel:{' '}
              {exercise.situations
                .map((s) => `${s.number}=${s.solution}`)
                .join(' · ')}
            </p>
          </div>

          <button
            type="button"
            data-testid="b1-lt3-retry-btn"
            onClick={handleReset}
            className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl bg-[#0F1B33] hover:bg-[#162647] px-4 py-2.5 text-xs font-extrabold text-white transition-colors cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Neu starten</span>
          </button>
        </div>
      )}

      {/* SPLIT-SCREEN BODY: LEFT = 12 ADS GRID | RIGHT = 10 SITUATIONS (11-20) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* LEFT PANE: 12 ANZEIGEN KARTENRASTER */}
        <div
          data-testid="b1-lt3-ads-pane"
          className="lg:col-span-7 rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-xs space-y-4"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 border-b border-slate-100 pb-3">
            <div>
              <p className="text-[11px] font-black uppercase tracking-wider text-[#C81E1E]">
                {exercise.code} · LESEVERSTEHEN TEIL 3 (SELEKTIVES VERSTEHEN)
              </p>
              <h2 className="font-display text-base sm:text-lg font-extrabold text-[#162647]">
                Anzeigen 1 bis 12 ({visibleAds.length}/12 sichtbar)
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="relative w-full sm:w-52">
                <Search
                  className="h-3.5 w-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  data-testid="b1-lt3-ad-search"
                  value={adSearch}
                  onChange={(e) => setAdSearch(e.target.value)}
                  aria-label="Anzeigen durchsuchen"
                  placeholder="Anzeigen durchsuchen..."
                  className="w-full rounded-xl border border-slate-300 bg-slate-50/70 pl-8 pr-7 py-1.5 text-xs text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-[#0F1B33] focus:outline-none"
                />
                {adSearch && (
                  <button
                    type="button"
                    onClick={() => setAdSearch('')}
                    aria-label="Anzeigensuche leeren"
                    className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
                  >
                    <X className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                )}
              </div>

              <button
                type="button"
                data-testid="b1-lt3-speak-all-btn"
                onClick={() =>
                  speakGerman(
                    'all-ads',
                    exercise.ads
                      .map((ad) => `Anzeige ${ad.number}. ${ad.title}. ${ad.body}`)
                      .join(' ')
                  )
                }
                className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-extrabold transition-colors cursor-pointer ${
                  playingTarget === 'all-ads'
                    ? 'border-[#C81E1E] bg-[#C81E1E] text-white'
                    : 'border-slate-200 bg-slate-50 hover:bg-slate-100 text-[#162647]'
                }`}
              >
                {playingTarget === 'all-ads' ? (
                  <>
                    <Square className="h-3 w-3 fill-current" aria-hidden="true" />
                    <span>Stopp</span>
                  </>
                ) : (
                  <>
                    <Volume2 className="h-3.5 w-3.5 text-[#C81E1E]" aria-hidden="true" />
                    <span>🔊 Alle vorlesen</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {highlightMode && (
            <div className="rounded-xl border border-amber-300 bg-amber-50 px-3 py-2 text-xs font-semibold text-amber-950">
              🖍️ <strong>Wort-Markieren aktiv:</strong> Klicken Sie in den
              Anzeigen auf beliebige Schlüsselwörter, um sie gelb zu markieren.
            </div>
          )}

          {visibleAds.length === 0 ? (
            <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-6 text-center text-xs text-slate-600">
              Keine Anzeige enthält „{adSearch}“.{' '}
              <button
                type="button"
                onClick={() => setAdSearch('')}
                className="font-bold text-[#C81E1E] underline cursor-pointer"
              >
                Filter zurücksetzen
              </button>
            </div>
          ) : (
            <div
              data-testid="b1-lt3-ads-grid"
              className="grid grid-cols-1 sm:grid-cols-2 gap-3"
            >
              {visibleAds.map((ad) => {
                const hl = adHighlights[ad.number];
                const hasCorrect = hl.correctSituations.length > 0;
                const hasMissed = hl.missedSituations.length > 0;
                const hasWrong = hl.wronglyChosenBy.length > 0;
                const usedBy = chosenCountByAd[ad.number] ?? [];
                const isFocused = focusedAdNumber === ad.number;
                const isPlaying = playingTarget === `ad-${ad.number}`;

                let cardStyle =
                  'border-slate-200 bg-slate-50/55 hover:border-slate-300';
                if (evalResult) {
                  if (hasCorrect && !hasWrong) {
                    cardStyle =
                      'border-emerald-500 bg-emerald-50/75 ring-1 ring-emerald-400/50';
                  } else if (hasWrong && !hasCorrect && !hasMissed) {
                    cardStyle =
                      'border-rose-400 bg-rose-50/75 ring-1 ring-rose-300/60';
                  } else if (hasMissed) {
                    cardStyle =
                      'border-emerald-400 bg-emerald-50/55 ring-1 ring-emerald-300/50';
                  }
                } else if (usedBy.length > 0) {
                  cardStyle = 'border-[#0F1B33]/40 bg-blue-50/35';
                }

                return (
                  <article
                    key={ad.number}
                    ref={(node) => {
                      adCardRefs.current[ad.number] = node;
                    }}
                    data-testid={`b1-lt3-ad-card-${ad.number}`}
                    className={`rounded-xl border-2 p-3.5 flex flex-col justify-between gap-2 transition-all ${cardStyle} ${
                      isFocused ? 'ring-2 ring-[#FBBF24] shadow-md' : ''
                    }`}
                  >
                    <div className="space-y-1.5">
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="inline-flex items-center justify-center rounded-lg bg-[#0F1B33] px-2 py-0.5 text-[11px] font-black text-white tabular-nums">
                            Anzeige {ad.number}
                          </span>

                          {!evalResult && usedBy.length > 0 && (
                            <span className="rounded-md bg-[#FBBF24]/25 border border-[#FBBF24]/60 px-1.5 py-0.5 text-[10px] font-extrabold text-[#0B1426]">
                              Gewählt: #{usedBy.join(', #')}
                            </span>
                          )}

                          {evalResult &&
                            hl.correctSituations.map((sNum) => (
                              <span
                                key={`c-${sNum}`}
                                data-testid={`b1-lt3-ad-badge-correct-${sNum}`}
                                className="rounded-md bg-emerald-600 px-1.5 py-0.5 text-[10px] font-black text-white"
                              >
                                ✓ Aufgabe #{sNum}
                              </span>
                            ))}

                          {evalResult &&
                            hl.missedSituations.map((sNum) => (
                              <span
                                key={`m-${sNum}`}
                                data-testid={`b1-lt3-ad-badge-missed-${sNum}`}
                                className="rounded-md bg-emerald-700 px-1.5 py-0.5 text-[10px] font-black text-white"
                              >
                                → Lösung #{sNum}
                              </span>
                            ))}

                          {evalResult &&
                            hl.wronglyChosenBy.map((sNum) => (
                              <span
                                key={`w-${sNum}`}
                                data-testid={`b1-lt3-ad-badge-wrong-${sNum}`}
                                className="rounded-md bg-rose-600 px-1.5 py-0.5 text-[10px] font-black text-white"
                              >
                                ✗ Falsch #{sNum}
                              </span>
                            ))}
                        </div>

                        <button
                          type="button"
                          data-testid={`b1-lt3-speak-ad-${ad.number}`}
                          aria-label={`Anzeige ${ad.number} vorlesen`}
                          onClick={() =>
                            speakGerman(
                              `ad-${ad.number}`,
                              `Anzeige ${ad.number}. ${ad.title}. ${ad.body}`
                            )
                          }
                          className={`inline-flex shrink-0 items-center gap-1 rounded-lg border px-2 py-1 text-[11px] font-bold transition-colors cursor-pointer ${
                            isPlaying
                              ? 'border-[#C81E1E] bg-[#C81E1E] text-white'
                              : 'border-slate-200 bg-white hover:bg-slate-100 text-slate-700'
                          }`}
                        >
                          {isPlaying ? (
                            <Square className="h-3 w-3 fill-current" aria-hidden="true" />
                          ) : (
                            <Volume2
                              className="h-3 w-3 text-[#C81E1E]"
                              aria-hidden="true"
                            />
                          )}
                        </button>
                      </div>

                      <h3 className="text-xs sm:text-[13px] font-extrabold text-[#162647] leading-snug">
                        {renderInteractiveText(ad.title, `ad-${ad.number}-t`)}
                      </h3>

                      <p className="text-xs leading-relaxed text-slate-700">
                        {renderInteractiveText(ad.body, `ad-${ad.number}-b`)}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>

        {/* RIGHT PANE: 10 SITUATIONEN (AUFGABEN 11-20) */}
        <div
          data-testid="b1-lt3-situations-pane"
          className="lg:col-span-5 rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-xs space-y-3.5"
        >
          <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-3">
            <div>
              <h2 className="font-display text-base sm:text-lg font-extrabold text-[#162647]">
                Aufgaben 11–20 (1–12 oder X)
              </h2>
              <p className="text-[11px] text-slate-500">
                Wählen Sie je Situation die passende Anzeige oder{' '}
                <strong>X</strong> (keine passende Anzeige).
              </p>
            </div>
            <span className="shrink-0 rounded-lg bg-slate-100 px-2.5 py-1 text-[11px] font-extrabold text-slate-700 tabular-nums">
              2,5 Pkt. / Aufgabe
            </span>
          </div>

          <div className="space-y-3">
            {exercise.situations.map((sit) => {
              const selected = answers[sit.number] ?? '';
              const res = evalBySituation[sit.number];

              let sitCardClass = 'border-slate-200 bg-white';
              if (res) {
                sitCardClass = res.isCorrect
                  ? 'border-emerald-500 bg-emerald-50/45'
                  : 'border-rose-400 bg-rose-50/45';
              } else if (selected) {
                sitCardClass = 'border-[#0F1B33]/40 bg-slate-50/40';
              }

              return (
                <div
                  key={sit.number}
                  data-testid={`b1-lt3-sit-${sit.number}`}
                  className={`rounded-xl border-2 p-3.5 space-y-2.5 transition-colors ${sitCardClass}`}
                >
                  <div className="flex items-start justify-between gap-2.5">
                    <div className="flex items-start gap-2.5 min-w-0">
                      <span
                        className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-xs font-black tabular-nums ${
                          res
                            ? res.isCorrect
                              ? 'bg-emerald-600 text-white'
                              : 'bg-rose-600 text-white'
                            : 'bg-[#0F1B33] text-white'
                        }`}
                      >
                        {sit.number}
                      </span>
                      <p className="text-xs sm:text-[13px] font-semibold text-slate-900 leading-snug">
                        {sit.text}
                      </p>
                    </div>

                    <select
                      data-testid={`b1-lt3-select-${sit.number}`}
                      aria-label={`Anzeige für Aufgabe ${sit.number} wählen`}
                      disabled={Boolean(evalResult)}
                      value={selected}
                      onChange={(e) =>
                        handleSelectAnswer(
                          sit.number,
                          e.target.value as B1LesenTeil3AnswerKey | ''
                        )
                      }
                      className="shrink-0 rounded-lg border border-slate-300 bg-white px-2 py-1 text-xs font-extrabold text-[#162647] focus:border-[#0F1B33] focus:outline-none disabled:bg-slate-100 cursor-pointer"
                    >
                      <option value="">— Wahl —</option>
                      {B1_LESEN_TEIL3_ANSWER_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt === 'X' ? 'X (Keine)' : `Anzeige ${opt}`}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Quick-click buttons 1..12 + X */}
                  <div
                    role="group"
                    aria-label={`Schnellauswahl Aufgabe ${sit.number}`}
                    className="flex flex-wrap gap-1"
                  >
                    {B1_LESEN_TEIL3_ANSWER_OPTIONS.map((opt) => {
                      const isChosen = selected === opt;
                      const isOfficialCorrect = res && res.correct === opt;
                      const isWrongChoice = res && isChosen && !res.isCorrect;

                      let btnStyle =
                        'border-slate-200 bg-white text-slate-700 hover:border-[#0F1B33] hover:bg-slate-50';
                      if (res) {
                        if (isOfficialCorrect) {
                          btnStyle =
                            'border-emerald-600 bg-emerald-600 text-white shadow-xs';
                        } else if (isWrongChoice) {
                          btnStyle = 'border-rose-600 bg-rose-600 text-white';
                        } else {
                          btnStyle =
                            'border-slate-200 bg-slate-50 text-slate-400';
                        }
                      } else if (isChosen) {
                        btnStyle =
                          opt === 'X'
                            ? 'border-[#C81E1E] bg-[#C81E1E] text-white'
                            : 'border-[#0F1B33] bg-[#0F1B33] text-white';
                      } else if (opt === 'X') {
                        btnStyle =
                          'border-amber-300 bg-amber-50/70 text-amber-950 hover:border-[#C81E1E]';
                      }

                      return (
                        <button
                          key={opt}
                          type="button"
                          data-testid={`b1-lt3-btn-${sit.number}-${opt}`}
                          disabled={Boolean(evalResult)}
                          aria-pressed={isChosen}
                          onClick={() =>
                            handleSelectAnswer(
                              sit.number,
                              isChosen ? '' : opt
                            )
                          }
                          className={`min-w-[28px] h-7 px-1.5 rounded-lg border text-[11px] font-black transition-colors tabular-nums ${
                            evalResult ? 'cursor-default' : 'cursor-pointer'
                          } ${btnStyle}`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>

                  {/* POST-EVALUATION FEEDBACK (DE + AR, INCLUDING X) */}
                  {res && (
                    <div
                      data-testid={`b1-lt3-feedback-${sit.number}`}
                      className={`rounded-lg border p-2.5 space-y-1.5 text-xs ${
                        res.isCorrect
                          ? 'border-emerald-300 bg-emerald-50/90 text-emerald-950'
                          : 'border-rose-300 bg-rose-50/90 text-rose-950'
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1 font-extrabold">
                          {res.isCorrect ? (
                            <CheckCircle2
                              className="h-3.5 w-3.5 text-emerald-600"
                              aria-hidden="true"
                            />
                          ) : (
                            <XCircle
                              className="h-3.5 w-3.5 text-rose-600"
                              aria-hidden="true"
                            />
                          )}
                          <span>
                            {res.isCorrect
                              ? `Richtig (+2,5 Pkt.) · Lösung: ${
                                  res.correct === 'X'
                                    ? 'X (Keine passende Anzeige)'
                                    : `Anzeige ${res.correct}`
                                }`
                              : `Falsch · Gewählt: ${
                                  res.chosen ?? '—'
                                } · Richtig: ${
                                  res.correct === 'X'
                                    ? 'X (Keine passende Anzeige)'
                                    : `Anzeige ${res.correct}`
                                }`}
                          </span>
                        </span>

                        {res.correct !== 'X' && (
                          <button
                            type="button"
                            onClick={() =>
                              scrollToAd(res.correct as B1LesenTeil3AdNumber)
                            }
                            className="rounded-md bg-white/90 hover:bg-white border border-emerald-300 px-2 py-0.5 text-[10px] font-extrabold text-emerald-900 transition-colors cursor-pointer"
                          >
                            ← Anzeige {res.correct} zeigen
                          </button>
                        )}
                      </div>

                      <p className="text-[11px] leading-relaxed">
                        <strong>Begründung (DE):</strong> {res.explanationDe}
                      </p>
                      <p
                        dir="rtl"
                        className="text-[11px] leading-relaxed text-right font-medium"
                      >
                        <strong>التعليل:</strong> {res.explanationAr}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* ACTION BUTTONS */}
          <div className="pt-2 flex flex-wrap items-center gap-2.5 border-t border-slate-100">
            {!evalResult ? (
              <button
                type="button"
                data-testid="b1-lt3-evaluate-btn"
                onClick={handleEvaluate}
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 px-4 py-3 text-sm font-black text-white shadow-xs transition-colors cursor-pointer"
              >
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                <span>
                  Auswerten &amp; Anzeigen markieren ({answeredCount}/10)
                </span>
              </button>
            ) : (
              <button
                type="button"
                onClick={handleReset}
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-[#0F1B33] hover:bg-[#162647] px-4 py-3 text-sm font-black text-white transition-colors cursor-pointer"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                <span>Übung zurücksetzen</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
