import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  Check,
  CheckCircle2,
  Clock,
  Moon,
  Pause,
  Play,
  RotateCcw,
  Shuffle,
  Sun,
  Trash2,
  Volume2,
  X,
  XCircle,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import type {
  TelcB2LesenTeil1EvalResult,
  TelcB2LesenTeil1HeadingKey,
  TelcB2LesenTeil1ProgressMap,
  TelcB2LesenTeil1Topic,
} from '../../types/telcB2LesenTeil1';
import type { SavedVocabItem } from '../../types/unifiedExamTraining';
import {
  evaluateTelcB2LesenTeil1Submission,
  isTelcB2LesenTeil1TopicUnlocked,
  TELC_B2_LESEN_TEIL1_HEADING_KEYS,
  TELC_B2_LESEN_TEIL1_TIMER_SECONDS,
  TELC_B2_LESEN_TEIL1_TOPICS,
} from '../../utils/telcB2LesenTeil1Logic';
import {
  loadExamDarkMode,
  loadSavedExamVocab,
  removeExamVocabItem,
  saveExamDarkMode,
  saveExamVocabItem,
} from '../../utils/unifiedExamCustomStorage';
import {
  cleanWordToken,
  formatCountdownSeconds,
  lookupWordTranslation,
} from '../../utils/unifiedExamTrainingLogic';
import { BrandLogo } from '../BrandLogo';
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

export interface TelcB2LesenTeil1ExerciseViewProps {
  topic: TelcB2LesenTeil1Topic;
  isMixedMode?: boolean;
  progressMap: TelcB2LesenTeil1ProgressMap;
  hasFullAccess: boolean;
  isAdmin?: boolean;
  onBackToGrid: () => void;
  onSelectTopic: (topic: TelcB2LesenTeil1Topic, mixed?: boolean) => void;
  onNextMixed: () => void;
  onRequestUnlock: (topic: TelcB2LesenTeil1Topic) => void;
  onEvaluated: (topic: TelcB2LesenTeil1Topic, result: TelcB2LesenTeil1EvalResult) => void;
}

type FontScale = 'sm' | 'md' | 'lg';
type MobilePane = 'texts' | 'headings';

export function TelcB2LesenTeil1ExerciseView({
  topic,
  isMixedMode = false,
  progressMap,
  hasFullAccess,
  isAdmin = false,
  onBackToGrid,
  onSelectTopic,
  onNextMixed,
  onRequestUnlock,
  onEvaluated,
}: TelcB2LesenTeil1ExerciseViewProps) {
  const [answers, setAnswers] = useState<
    Record<number, TelcB2LesenTeil1HeadingKey | undefined>
  >({});
  const [activeTextId, setActiveTextId] = useState<number>(1);
  const [evalResult, setEvalResult] = useState<TelcB2LesenTeil1EvalResult | null>(null);
  const [mobilePane, setMobilePane] = useState<MobilePane>('texts');
  const [fontScale, setFontScale] = useState<FontScale>('md');
  const [isDark, setIsDark] = useState<boolean>(() => loadExamDarkMode());

  // Timer (15:00 default for Lesen Teil 1)
  const [secondsLeft, setSecondsLeft] = useState<number>(TELC_B2_LESEN_TEIL1_TIMER_SECONDS);
  const [timerRunning, setTimerRunning] = useState<boolean>(true);

  // Word translation & Merkliste
  const [savedVocab, setSavedVocab] = useState<SavedVocabItem[]>(() => loadSavedExamVocab());
  const [vocabDrawerOpen, setVocabDrawerOpen] = useState<boolean>(false);
  const [selectedWord, setSelectedWord] = useState<{
    word: string;
    translationAr: string;
    explanationDe: string;
  } | null>(null);

  const { activeAnchorId, jumpToEvidence, clearFlash } = useEvidenceScrollFlash();

  // Reset exercise state cleanly whenever topic changes
  useEffect(() => {
    clearFlash();
    setAnswers({});
    setActiveTextId(1);
    setEvalResult(null);
    setMobilePane('texts');
    setSecondsLeft(TELC_B2_LESEN_TEIL1_TIMER_SECONDS);
    setTimerRunning(true);
    setSelectedWord(null);
  }, [topic.id, clearFlash]);

  // Countdown tick
  useEffect(() => {
    if (!timerRunning || evalResult !== null) return;
    const handle = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(handle);
  }, [timerRunning, evalResult]);

  const answeredCount = useMemo(
    () => topic.texts.filter((t) => Boolean(answers[t.id])).length,
    [topic.texts, answers]
  );

  // Map headingKey -> textId where currently assigned
  const headingUsage = useMemo(() => {
    const usage: Partial<Record<TelcB2LesenTeil1HeadingKey, number>> = {};
    for (const item of topic.texts) {
      const chosen = answers[item.id];
      if (chosen) usage[chosen] = item.id;
    }
    return usage;
  }, [topic.texts, answers]);

  // Map headingKey -> expected textId after evaluation
  const expectedByHeading = useMemo(() => {
    const map: Partial<Record<TelcB2LesenTeil1HeadingKey, number>> = {};
    for (const item of topic.texts) {
      map[item.solution] = item.id;
    }
    return map;
  }, [topic.texts]);

  const nextUnlockedTopic = useMemo(() => {
    const idx = TELC_B2_LESEN_TEIL1_TOPICS.findIndex((t) => t.id === topic.id);
    if (idx < 0) return null;
    for (let i = idx + 1; i < TELC_B2_LESEN_TEIL1_TOPICS.length; i += 1) {
      const candidate = TELC_B2_LESEN_TEIL1_TOPICS[i];
      if (isTelcB2LesenTeil1TopicUnlocked(candidate, hasFullAccess, isAdmin)) {
        return candidate;
      }
    }
    return null;
  }, [topic.id, hasFullAccess, isAdmin]);

  const toggleDarkMode = () => {
    setIsDark((prev) => {
      const next = !prev;
      saveExamDarkMode(next);
      return next;
    });
  };

  const assignHeading = (textId: number, key: TelcB2LesenTeil1HeadingKey) => {
    if (evalResult !== null) return;
    setAnswers((prev) => {
      const next = { ...prev };
      // If clicking the already selected letter for this text, deselect it
      if (next[textId] === key) {
        delete next[textId];
        return next;
      }
      // Prevent accidental duplicate use of the same heading across two texts
      for (const existingId of Object.keys(next)) {
        const numericId = Number(existingId);
        if (next[numericId] === key) {
          delete next[numericId];
        }
      }
      next[textId] = key;
      return next;
    });
  };

  const handleEvaluate = () => {
    const result = evaluateTelcB2LesenTeil1Submission(topic, answers);
    setEvalResult(result);
    setTimerRunning(false);
    onEvaluated(topic, result);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReset = () => {
    clearFlash();
    setAnswers({});
    setEvalResult(null);
    setActiveTextId(1);
    setSecondsLeft(TELC_B2_LESEN_TEIL1_TIMER_SECONDS);
    setTimerRunning(true);
  };

  const lesen1Evidence = useMemo(() => {
    const feedbackById = new Map<number, ResolvedExamExplanation>();
    const anchorsById = new Map<number, ExamEvidenceAnchor[]>();
    if (!evalResult) return { feedbackById, anchorsById };

    for (const item of topic.texts) {
      const itemEval = evalResult.items.find((e) => e.textId === item.id);
      const headingText = topic.headings[item.solution] ?? '';
      const fb = resolveExamTaskFeedback({
        kind: 'lesen-1',
        taskNumber: item.id,
        correctAnswerLabel: `${item.solution.toUpperCase()}) ${headingText}`,
        correctAnswerText: headingText,
        sourceText: item.text,
        authoredEvidenceQuote: item.evidenceQuote,
        authoredExplanationDe: item.explanationDe,
        authoredExplanationAr: item.explanationAr,
        anchorIdPrefix: 'b2-l1',
      });
      feedbackById.set(item.id, fb);
      if (fb.evidenceQuote && fb.anchorId) {
        anchorsById.set(item.id, [
          {
            taskNumber: item.id,
            badgeLabel: fb.badgeLabel,
            quote: fb.evidenceQuote,
            anchorId: fb.anchorId,
            isCorrect: itemEval?.isCorrect,
          },
        ]);
      }
    }
    return { feedbackById, anchorsById };
  }, [evalResult, topic]);

  const handleShowInText = (anchorId: string) => {
    jumpToEvidence(anchorId, () => setMobilePane('texts'));
  };

  const handleWordClick = (rawToken: string) => {
    const cleaned = cleanWordToken(rawToken);
    if (!cleaned || cleaned.length < 2) return;
    const hit = lookupWordTranslation(cleaned);
    setSelectedWord({
      word: cleaned,
      translationAr: hit.translationAr,
      explanationDe: hit.explanationDe,
    });
  };

  const handleSaveSelectedWord = () => {
    if (!selectedWord) return;
    const updated = saveExamVocabItem({
      id: `lesen-t1-${selectedWord.word.toLowerCase()}-${Date.now()}`,
      word: selectedWord.word,
      translationAr: selectedWord.translationAr,
      explanationDe: selectedWord.explanationDe,
      level: 'B2',
      sourceSetTitle: `TELC B2 · Lesen Teil 1 · ${topic.topic}`,
      savedAt: new Date().toISOString(),
    });
    setSavedVocab(updated);
  };

  const handleRemoveVocab = (id: string) => {
    const updated = removeExamVocabItem(id);
    setSavedVocab(updated);
  };

  const speakWord = (text: string) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = 'de-DE';
    utter.rate = 0.95;
    window.speechSynthesis.speak(utter);
  };

  const renderClickableText = (text: string) => {
    const tokens = text.split(/(\s+)/);
    return tokens.map((token, idx) => {
      if (!token.trim()) return <span key={idx}>{token}</span>;
      return (
        <button
          key={idx}
          type="button"
          onClick={() => handleWordClick(token)}
          className="inline rounded px-0.5 -mx-0.5 text-left hover:bg-amber-100/90 dark:hover:bg-amber-500/25 transition-colors cursor-pointer"
        >
          {token}
        </button>
      );
    });
  };

  const textSizeClass =
    fontScale === 'sm'
      ? 'text-[13px] leading-relaxed'
      : fontScale === 'lg'
        ? 'text-[17px] leading-[1.75]'
        : 'text-[15px] leading-[1.68]';

  const prevProgress = progressMap[topic.id];

  return (
    <div
      data-testid="telc-b2-lesen-t1-exercise-view"
      data-topic-id={topic.id}
      className={isDark ? 'dark' : ''}
    >
      <div className="min-h-screen flex flex-col bg-[#F4F6FA] dark:bg-[#0B1120] text-[#162647] dark:text-slate-100 transition-colors">
        {/* STICKY TOP HEADER */}
        <header className="sticky top-0 z-30 border-b border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-[#0F172A]/95 backdrop-blur-md">
          <div className="mx-auto max-w-[1400px] px-3 sm:px-5 py-2.5 flex flex-wrap items-center justify-between gap-2.5">
            {/* Left: Back + Brand + Label */}
            <div className="flex items-center gap-2.5 min-w-0">
              <button
                type="button"
                data-testid="lesen-t1-back-grid-btn"
                onClick={onBackToGrid}
                className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-[#F8FAFC] dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 px-3 text-xs font-extrabold text-[#162647] dark:text-slate-100 transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>46 Themen</span>
              </button>

              <div className="hidden md:block shrink-0">
                <BrandLogo variant={isDark ? 'dark' : 'light'} size="sm" showSubtitle={false} />
              </div>

              <div className="min-w-0">
                <p className="text-xs sm:text-sm font-extrabold text-[#162647] dark:text-white truncate">
                  <span className="text-[#C81E1E] dark:text-rose-400">TELC B2</span> · Lesen — Teil 1
                  {isMixedMode ? ' · Gemischt' : ''}
                </p>
              </div>
            </div>

            {/* Right: Timer + Merkliste + Font + Dark Mode */}
            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              {/* Countdown Timer */}
              <div
                data-testid="lesen-t1-timer"
                className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-[#F8FAFC] dark:bg-slate-800 px-2.5 text-xs font-extrabold tabular-nums text-[#162647] dark:text-slate-100"
              >
                <Clock
                  className={`h-3.5 w-3.5 ${
                    secondsLeft <= 120 ? 'text-[#C81E1E]' : 'text-slate-500 dark:text-slate-400'
                  }`}
                  aria-hidden="true"
                />
                <span>{formatCountdownSeconds(secondsLeft)}</span>
                <button
                  type="button"
                  aria-label={timerRunning ? 'Timer pausieren' : 'Timer fortsetzen'}
                  onClick={() => setTimerRunning((r) => !r)}
                  className="ml-0.5 rounded p-0.5 text-slate-500 hover:text-[#162647] dark:text-slate-400 dark:hover:text-white cursor-pointer"
                >
                  {timerRunning ? (
                    <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <Play className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                </button>
              </div>

              {/* Merkliste */}
              <button
                type="button"
                data-testid="lesen-t1-merkliste-btn"
                onClick={() => setVocabDrawerOpen(true)}
                className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-[#F8FAFC] dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 px-2.5 text-xs font-extrabold text-[#162647] dark:text-slate-100 cursor-pointer whitespace-nowrap"
              >
                <Bookmark className="h-3.5 w-3.5 text-[#D97706]" aria-hidden="true" />
                <span className="hidden sm:inline">Merkliste</span>
                <span className="tabular-nums font-black text-amber-800 dark:text-amber-300">
                  ({savedVocab.length})
                </span>
              </button>

              {/* Font controls */}
              <div className="hidden sm:inline-flex items-center gap-0.5 rounded-xl bg-[#F8FAFC] dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-0.5">
                {(
                  [
                    { id: 'sm', label: 'A-' },
                    { id: 'md', label: 'A' },
                    { id: 'lg', label: 'A+' },
                  ] as const
                ).map((fs) => (
                  <button
                    key={fs.id}
                    type="button"
                    onClick={() => setFontScale(fs.id)}
                    className={`h-7 w-7 rounded-lg text-xs font-extrabold cursor-pointer ${
                      fontScale === fs.id
                        ? 'bg-[#162647] dark:bg-blue-600 text-white'
                        : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200/60 dark:hover:bg-slate-700'
                    }`}
                  >
                    {fs.label}
                  </button>
                ))}
              </div>

              {/* Dark/Light toggle */}
              <button
                type="button"
                data-testid="lesen-t1-darkmode-btn"
                onClick={toggleDarkMode}
                aria-label={isDark ? 'Heller Modus' : 'Dunkler Modus'}
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 dark:border-slate-700 bg-[#F8FAFC] dark:bg-slate-800 text-[#162647] dark:text-amber-300 hover:bg-slate-100 dark:hover:bg-slate-700 cursor-pointer"
              >
                {isDark ? (
                  <Sun className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Moon className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>

          {/* SUB-HEADER: TOPIC SWITCHER + MIXED BUTTON */}
          <div className="border-t border-slate-200/80 dark:border-slate-800 bg-[#F8FAFC] dark:bg-[#111827]">
            <div className="mx-auto max-w-[1400px] px-3 sm:px-5 py-2 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0 flex-1 sm:flex-initial">
                <label
                  htmlFor="lesen-t1-topic-select"
                  className="text-xs font-bold text-slate-500 dark:text-slate-400 shrink-0"
                >
                  Thema:
                </label>
                <select
                  id="lesen-t1-topic-select"
                  data-testid="lesen-t1-topic-select"
                  value={topic.id}
                  onChange={(e) => {
                    const target = TELC_B2_LESEN_TEIL1_TOPICS.find(
                      (item) => item.id === e.target.value
                    );
                    if (!target) return;
                    if (!isTelcB2LesenTeil1TopicUnlocked(target, hasFullAccess, isAdmin)) {
                      onRequestUnlock(target);
                      return;
                    }
                    onSelectTopic(target, false);
                  }}
                  className="h-9 min-w-0 w-full sm:w-auto sm:min-w-[270px] rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 text-xs font-extrabold text-[#162647] dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#C81E1E]"
                >
                  {TELC_B2_LESEN_TEIL1_TOPICS.map((item) => {
                    const unlocked = isTelcB2LesenTeil1TopicUnlocked(
                      item,
                      hasFullAccess,
                      isAdmin
                    );
                    const done = progressMap[item.id];
                    const scoreStr = done ? ` (${done.bestScore}/5)` : '';
                    return (
                      <option key={item.id} value={item.id}>
                        {String(item.number).padStart(2, '0')}. {item.topic}
                        {scoreStr}
                        {!unlocked ? ' 🔒' : item.freePreview ? ' · Frei' : ''}
                      </option>
                    );
                  })}
                </select>
              </div>

              <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                <span className="hidden md:inline font-semibold tabular-nums">
                  {answeredCount} / {topic.texts.length} zugeordnet · Max. 5 Punkte
                </span>
                <button
                  type="button"
                  data-testid="lesen-t1-next-mixed-header-btn"
                  onClick={onNextMixed}
                  className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-[#162647]/40 px-2.5 text-xs font-extrabold text-[#162647] dark:text-slate-100 cursor-pointer whitespace-nowrap"
                >
                  <Shuffle className="h-3.5 w-3.5 text-[#C81E1E]" aria-hidden="true" />
                  <span>Zufälliges Thema</span>
                </button>
              </div>
            </div>
          </div>
        </header>

        {/* WORD CLICK TRANSLATION BAR */}
        {selectedWord && (
          <div
            data-testid="lesen-t1-word-translator-bar"
            className="border-b border-amber-200 dark:border-amber-800/60 bg-amber-50 dark:bg-amber-950/60"
          >
            <div className="mx-auto max-w-[1400px] px-4 py-2 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-black text-[#162647] dark:text-amber-100">
                  {selectedWord.word}
                </span>
                <span aria-hidden="true" className="text-slate-400">
                  →
                </span>
                <span dir="rtl" className="font-bold text-amber-900 dark:text-amber-200">
                  {selectedWord.translationAr}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => speakWord(selectedWord.word)}
                  className="inline-flex items-center gap-1 rounded-lg border border-amber-300 dark:border-amber-700 bg-white dark:bg-slate-900 px-2.5 py-1 text-xs font-bold text-[#162647] dark:text-slate-100 cursor-pointer"
                >
                  <Volume2 className="h-3.5 w-3.5 text-[#C81E1E]" aria-hidden="true" />
                  <span>Anhören</span>
                </button>
                <button
                  type="button"
                  onClick={handleSaveSelectedWord}
                  className="inline-flex items-center gap-1 rounded-lg bg-[#162647] hover:bg-[#1F3560] px-2.5 py-1 text-xs font-bold text-white cursor-pointer"
                >
                  <Bookmark className="h-3.5 w-3.5 text-[#FBBF24]" aria-hidden="true" />
                  <span>+ Merkliste</span>
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedWord(null)}
                  aria-label="Übersetzung schließen"
                  className="rounded-lg p-1 text-slate-500 hover:bg-amber-200/60 cursor-pointer"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* MAIN SPLIT-SCREEN WORKSPACE */}
        <main className="mx-auto w-full max-w-[1400px] flex-1 px-3 sm:px-5 pt-4 sm:pt-6 pb-20 space-y-4">
          {/* IMMEDIATE EVALUATION BANNER (SHOWN AFTER SUBMIT) */}
          {evalResult && (
            <section
              data-testid="lesen-t1-result-banner"
              aria-live="polite"
              className={`rounded-2xl border p-5 sm:p-6 shadow-xs space-y-4 ${
                evalResult.passed
                  ? 'border-emerald-200 dark:border-emerald-800/70 bg-emerald-50/70 dark:bg-emerald-950/40'
                  : 'border-amber-200 dark:border-amber-800/70 bg-amber-50/70 dark:bg-amber-950/40'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-start gap-3">
                  {evalResult.passed ? (
                    <CheckCircle2
                      className="h-7 w-7 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                  ) : (
                    <XCircle
                      className="h-7 w-7 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                  )}
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="font-display text-lg sm:text-xl font-extrabold text-[#162647] dark:text-white">
                        {evalResult.passed
                          ? 'Bestanden — Sehr gute Arbeit!'
                          : 'Noch etwas üben — Schau dir die Lösungen an'}
                      </h2>
                    </div>
                    <p
                      data-testid="lesen-t1-result-score"
                      className="text-sm font-bold text-slate-700 dark:text-slate-200 tabular-nums"
                    >
                      Ergebnis: {evalResult.correctCount} / {evalResult.pointsPerExercise} Punkte
                      {' · '}
                      telc-Skala: {evalResult.officialPoints} / {evalResult.officialMaxPoints}{' '}
                      Punkte (Bestehensgrenze ab 3 / 5)
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    data-testid="lesen-t1-retry-btn"
                    onClick={handleReset}
                    className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 px-4 text-xs font-extrabold text-[#162647] dark:text-slate-100 cursor-pointer whitespace-nowrap"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Nochmal üben</span>
                  </button>

                  {isMixedMode ? (
                    <button
                      type="button"
                      data-testid="lesen-t1-next-mixed-result-btn"
                      onClick={onNextMixed}
                      className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-[#C81E1E] hover:bg-[#AE1919] px-4 text-xs font-extrabold text-white shadow-xs cursor-pointer whitespace-nowrap"
                    >
                      <Shuffle className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Nächste gemischte Aufgabe</span>
                    </button>
                  ) : nextUnlockedTopic ? (
                    <button
                      type="button"
                      data-testid="lesen-t1-next-topic-btn"
                      onClick={() => onSelectTopic(nextUnlockedTopic, false)}
                      className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-[#C81E1E] hover:bg-[#AE1919] px-4 text-xs font-extrabold text-white shadow-xs cursor-pointer whitespace-nowrap"
                    >
                      <span>Nächstes Thema: {nextUnlockedTopic.topic}</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  ) : null}

                  <button
                    type="button"
                    data-testid="lesen-t1-return-grid-btn"
                    onClick={onBackToGrid}
                    className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-[#162647] hover:bg-[#1F3560] px-4 text-xs font-extrabold text-white shadow-xs cursor-pointer whitespace-nowrap"
                  >
                    <span>Zurück zu den 46 Themen</span>
                  </button>
                </div>
              </div>
            </section>
          )}

          {/* MOBILE PANE TOGGLE */}
          <div className="lg:hidden grid grid-cols-2 gap-1.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-1">
            <button
              type="button"
              onClick={() => setMobilePane('texts')}
              className={`h-9 rounded-lg text-xs font-extrabold cursor-pointer ${
                mobilePane === 'texts'
                  ? 'bg-[#162647] dark:bg-blue-600 text-white'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              5 Texte (1–5)
            </button>
            <button
              type="button"
              onClick={() => setMobilePane('headings')}
              className={`h-9 rounded-lg text-xs font-extrabold cursor-pointer ${
                mobilePane === 'headings'
                  ? 'bg-[#C81E1E] text-white'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              10 Überschriften (a–j)
            </button>
          </div>

          {/* SPLIT-SCREEN: LEFT (5 TEXTS) + RIGHT (10 HEADINGS & EVALUATION) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            {/* LEFT PANE: TOPIC INTRO + 5 TEXTS */}
            <div
              className={`lg:col-span-7 space-y-4 ${
                mobilePane === 'headings' ? 'hidden lg:block' : 'block'
              }`}
            >
              {/* Topic Intro Card */}
              <div className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-[#111827] p-5 shadow-[0_2px_12px_rgba(15,27,51,0.04)] space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-xs font-bold text-slate-500 dark:text-slate-400 tabular-nums">
                    <span>Thema {String(topic.number).padStart(2, '0')} von 46</span>
                    <span aria-hidden="true">·</span>
                    <span>TELC B2</span>
                    <span aria-hidden="true">·</span>
                    <span>Max. 5 Punkte</span>
                    {topic.badge === 'NEU' && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="font-black text-[#C81E1E] dark:text-rose-400">NEU</span>
                      </>
                    )}
                  </div>
                  {prevProgress && (
                    <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400 tabular-nums">
                      Bestleistung: {prevProgress.bestScore} / 5
                    </span>
                  )}
                </div>

                <h1
                  data-testid="lesen-t1-active-topic-title"
                  className="font-display text-xl sm:text-2xl font-extrabold text-[#162647] dark:text-white tracking-tight"
                >
                  {topic.topic}
                </h1>
                <p className="text-xs sm:text-sm font-medium text-slate-600 dark:text-slate-300">
                  {topic.subtitle}
                </p>
                <p className="pt-2 border-t border-slate-100 dark:border-slate-800 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {topic.instruction}
                </p>
                <p className="text-[11px] font-medium text-slate-400 dark:text-slate-500">
                  Tipp: Klicke auf ein beliebiges Wort im Text, um es sofort auf Arabisch zu
                  übersetzen oder in deiner Merkliste zu speichern.
                </p>
              </div>

              {/* 5 Numbered Texts */}
              {topic.texts.map((item) => {
                const chosen = answers[item.id];
                const isActive = activeTextId === item.id;
                const itemEval = evalResult?.items.find((e) => e.textId === item.id);

                return (
                  <article
                    key={item.id}
                    data-testid={`lesen-t1-text-card-${item.id}`}
                    onClick={() => setActiveTextId(item.id)}
                    className={`rounded-2xl border bg-white dark:bg-[#111827] p-5 shadow-[0_2px_10px_rgba(15,27,51,0.03)] transition-colors space-y-3.5 ${
                      itemEval
                        ? itemEval.isCorrect
                          ? 'border-emerald-300 dark:border-emerald-700'
                          : 'border-rose-300 dark:border-rose-700'
                        : isActive
                          ? 'border-[#162647]/50 dark:border-blue-500/60'
                          : 'border-slate-200/90 dark:border-slate-800'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-[#162647] dark:bg-blue-600 text-xs font-black text-white tabular-nums">
                          {item.id}
                        </span>
                        <h2 className="text-sm font-extrabold text-[#162647] dark:text-white">
                          Text {item.id}
                        </h2>
                      </div>

                      {itemEval ? (
                        <span
                          className={`inline-flex items-center gap-1.5 text-xs font-extrabold ${
                            itemEval.isCorrect
                              ? 'text-emerald-700 dark:text-emerald-400'
                              : 'text-[#C81E1E] dark:text-rose-400'
                          }`}
                        >
                          {itemEval.isCorrect ? (
                            <>
                              <Check className="h-4 w-4" aria-hidden="true" />
                              <span>Richtig ({item.solution.toUpperCase()}) · +1 Pkt.</span>
                            </>
                          ) : (
                            <>
                              <X className="h-4 w-4" aria-hidden="true" />
                              <span>
                                Deine Wahl: {chosen ? chosen.toUpperCase() : '—'} · Lösung:{' '}
                                {item.solution.toUpperCase()}
                              </span>
                            </>
                          )}
                        </span>
                      ) : chosen ? (
                        <span className="text-xs font-extrabold text-[#162647] dark:text-blue-300">
                          Gewählt: Überschrift {chosen.toUpperCase()}
                        </span>
                      ) : (
                        <span className="text-xs font-medium text-slate-400">
                          Noch keine Überschrift gewählt
                        </span>
                      )}
                    </div>

                    <p className={`text-slate-700 dark:text-slate-200 ${textSizeClass}`}>
                      <EvidenceHighlightedText
                        text={item.text}
                        anchors={lesen1Evidence.anchorsById.get(item.id) ?? []}
                        activeAnchorId={activeAnchorId}
                        isDark={isDark}
                        renderInnerText={(slice) => renderClickableText(slice)}
                        keyPrefix={`b2-l1-t${item.id}`}
                      />
                    </p>

                    {/* Quick letter buttons a–j right under each text */}
                    <div className="pt-2.5 border-t border-slate-100 dark:border-slate-800 space-y-2">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 mr-1">
                          Überschrift:
                        </span>
                        {TELC_B2_LESEN_TEIL1_HEADING_KEYS.map((key) => {
                          const isSelected = chosen === key;
                          const usedElsewhere =
                            headingUsage[key] !== undefined && headingUsage[key] !== item.id;
                          const isExpectedAfterEval = evalResult && item.solution === key;
                          const isWrongSelectedAfterEval =
                            evalResult && isSelected && item.solution !== key;

                          let btnClass =
                            'bg-[#F4F6FA] dark:bg-slate-800 text-[#162647] dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:border-[#162647]/50';
                          if (isExpectedAfterEval) {
                            btnClass =
                              'bg-emerald-600 text-white border-emerald-600';
                          } else if (isWrongSelectedAfterEval) {
                            btnClass = 'bg-[#C81E1E] text-white border-[#C81E1E]';
                          } else if (isSelected) {
                            btnClass =
                              'bg-[#162647] dark:bg-blue-600 text-white border-[#162647] dark:border-blue-600';
                          } else if (usedElsewhere && !evalResult) {
                            btnClass =
                              'bg-slate-100 dark:bg-slate-800/50 text-slate-400 dark:text-slate-500 border-slate-200/70 dark:border-slate-800';
                          }

                          return (
                            <button
                              key={key}
                              type="button"
                              disabled={evalResult !== null}
                              data-testid={`lesen-t1-text-${item.id}-opt-${key}`}
                              aria-label={`Text ${item.id}: Überschrift ${key}`}
                              aria-pressed={isSelected}
                              onClick={(e) => {
                                e.stopPropagation();
                                setActiveTextId(item.id);
                                assignHeading(item.id, key);
                              }}
                              className={`h-8 w-8 rounded-lg border text-xs font-extrabold uppercase transition-colors cursor-pointer disabled:cursor-default ${btnClass}`}
                            >
                              {key}
                            </button>
                          );
                        })}
                      </div>

                      {/* Show matched heading preview line */}
                      {chosen && !evalResult && (
                        <p className="text-xs font-medium text-slate-600 dark:text-slate-300">
                          <span className="font-extrabold uppercase text-[#162647] dark:text-blue-300">
                            {chosen})
                          </span>{' '}
                          {topic.headings[chosen]}
                        </p>
                      )}

                      {itemEval && lesen1Evidence.feedbackById.get(item.id) && (
                        <EvidenceExplanationBox
                          feedback={lesen1Evidence.feedbackById.get(item.id)!}
                          isCorrect={itemEval.isCorrect}
                          isDark={isDark}
                          onShowInText={handleShowInText}
                        />
                      )}
                    </div>
                  </article>
                );
              })}
            </div>

            {/* RIGHT PANE: 10 HEADINGS (a–j) + EVALUATION CONTROL */}
            <aside
              className={`lg:col-span-5 lg:sticky lg:top-[126px] space-y-4 ${
                mobilePane === 'texts' ? 'hidden lg:block' : 'block'
              }`}
            >
              <div className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-[#111827] p-5 shadow-[0_2px_12px_rgba(15,27,51,0.04)] space-y-3.5">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <h2 className="font-display text-base sm:text-lg font-extrabold text-[#162647] dark:text-white">
                      10 Überschriften (a – j)
                    </h2>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      5 Überschriften passen · 5 bleiben übrig
                    </p>
                  </div>
                  {!evalResult && (
                    <span className="text-xs font-extrabold text-[#C81E1E] dark:text-rose-400">
                      Aktiv: Text {activeTextId}
                    </span>
                  )}
                </div>

                {/* Quick text target selector for clicking headings directly */}
                {!evalResult && (
                  <div className="flex items-center gap-1.5 p-1 rounded-xl bg-[#F4F6FA] dark:bg-slate-800/80 border border-slate-200/70 dark:border-slate-700">
                    <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 px-2 shrink-0">
                      Zuordnen zu:
                    </span>
                    {topic.texts.map((t) => {
                      const active = activeTextId === t.id;
                      const chosen = answers[t.id];
                      return (
                        <button
                          key={t.id}
                          type="button"
                          onClick={() => setActiveTextId(t.id)}
                          className={`flex-1 h-7 rounded-lg text-xs font-extrabold tabular-nums transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#162647] dark:bg-blue-600 text-white shadow-xs'
                              : chosen
                                ? 'bg-white dark:bg-slate-900 text-emerald-700 dark:text-emerald-400'
                                : 'text-slate-600 dark:text-slate-300 hover:bg-white/70 dark:hover:bg-slate-700'
                          }`}
                        >
                          {t.id}
                          {chosen ? `·${chosen.toUpperCase()}` : ''}
                        </button>
                      );
                    })}
                  </div>
                )}

                {/* Heading list a-j */}
                <div className="space-y-2">
                  {TELC_B2_LESEN_TEIL1_HEADING_KEYS.map((key) => {
                    const assignedTo = headingUsage[key];
                    const expectedFor = expectedByHeading[key];
                    const isUsed = assignedTo !== undefined;
                    const isCorrectHeading = evalResult !== null && expectedFor !== undefined;

                    return (
                      <button
                        key={key}
                        type="button"
                        disabled={evalResult !== null}
                        data-testid={`lesen-t1-heading-${key}`}
                        onClick={() => assignHeading(activeTextId, key)}
                        className={`w-full flex items-start gap-2.5 rounded-xl border px-3 py-2.5 text-left transition-colors cursor-pointer disabled:cursor-default ${
                          isCorrectHeading
                            ? 'border-emerald-300 dark:border-emerald-700 bg-emerald-50/70 dark:bg-emerald-950/35'
                            : isUsed
                              ? 'border-[#162647]/30 dark:border-blue-500/40 bg-[#EFF6FF]/60 dark:bg-blue-950/30'
                              : 'border-slate-200/80 dark:border-slate-800 bg-[#F8FAFC] dark:bg-slate-900/60 hover:border-[#162647]/40 hover:bg-white dark:hover:bg-slate-800'
                        }`}
                      >
                        <span
                          className={`mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-xs font-black uppercase ${
                            isCorrectHeading
                              ? 'bg-emerald-600 text-white'
                              : isUsed
                                ? 'bg-[#162647] dark:bg-blue-600 text-white'
                                : 'bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-[#162647] dark:text-slate-200'
                          }`}
                        >
                          {key}
                        </span>
                        <span className="flex-1 text-xs sm:text-[13px] font-semibold text-slate-700 dark:text-slate-200 leading-snug">
                          {topic.headings[key]}
                        </span>
                        {evalResult ? (
                          expectedFor !== undefined ? (
                            <span className="shrink-0 text-[11px] font-black text-emerald-700 dark:text-emerald-400 tabular-nums">
                              Text {expectedFor}
                            </span>
                          ) : null
                        ) : isUsed ? (
                          <span className="shrink-0 text-[11px] font-black text-[#162647] dark:text-blue-300 tabular-nums">
                            → T{assignedTo}
                          </span>
                        ) : null}
                      </button>
                    );
                  })}
                </div>

                {/* Action Footer */}
                <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-2.5">
                  <div className="flex items-center justify-between text-xs font-bold text-slate-500 dark:text-slate-400 tabular-nums">
                    <span>
                      Zugeordnet: {answeredCount} / {topic.texts.length}
                    </span>
                    <span>Max. 5 Punkte</span>
                  </div>

                  {!evalResult ? (
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        data-testid="lesen-t1-evaluate-btn"
                        onClick={handleEvaluate}
                        className="flex-1 min-h-[44px] inline-flex items-center justify-center gap-2 rounded-xl bg-[#C81E1E] hover:bg-[#AE1919] px-4 py-2.5 text-sm font-extrabold text-white shadow-xs transition-colors cursor-pointer"
                      >
                        <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                        <span>Jetzt auswerten</span>
                      </button>
                      <button
                        type="button"
                        onClick={handleReset}
                        aria-label="Auswahl zurücksetzen"
                        title="Auswahl zurücksetzen"
                        className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 dark:border-slate-700 bg-[#F8FAFC] dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 cursor-pointer"
                      >
                        <RotateCcw className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={handleReset}
                      className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-[#F8FAFC] dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 px-4 py-2.5 text-sm font-extrabold text-[#162647] dark:text-slate-100 transition-colors cursor-pointer"
                    >
                      <RotateCcw className="h-4 w-4" aria-hidden="true" />
                      <span>Übung neu starten</span>
                    </button>
                  )}
                </div>
              </div>
            </aside>
          </div>
        </main>

        {/* MERKLISTE DRAWER */}
        {vocabDrawerOpen && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Vokabel-Merkliste"
            className="fixed inset-0 z-50 flex justify-end bg-slate-900/50 backdrop-blur-xs"
          >
            <div className="w-full max-w-md bg-white dark:bg-[#0F172A] h-full shadow-2xl flex flex-col">
              <div className="flex items-center justify-between px-5 py-4 border-b border-slate-200 dark:border-slate-800">
                <div>
                  <h2 className="font-display text-base font-extrabold text-[#162647] dark:text-white">
                    Vokabel-Merkliste ({savedVocab.length})
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Gespeicherte Wörter aus deinem Prüfungstraining
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setVocabDrawerOpen(false)}
                  aria-label="Merkliste schließen"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 dark:border-slate-700 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto p-4 space-y-2.5">
                {savedVocab.length === 0 ? (
                  <p className="text-sm text-slate-500 dark:text-slate-400 text-center py-10">
                    Klicke auf ein Wort im Lesetext, um es zu übersetzen und hier zu speichern.
                  </p>
                ) : (
                  savedVocab.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-start justify-between gap-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-[#F8FAFC] dark:bg-slate-900 p-3"
                    >
                      <div className="min-w-0">
                        <p className="text-sm font-extrabold text-[#162647] dark:text-white">
                          {item.word}
                        </p>
                        <p dir="rtl" className="text-xs font-bold text-amber-800 dark:text-amber-300">
                          {item.translationAr}
                        </p>
                        <p className="text-[11px] text-slate-400 mt-0.5 truncate">
                          {item.sourceSetTitle}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleRemoveVocab(item.id)}
                        aria-label={`${item.word} entfernen`}
                        className="rounded-lg p-1.5 text-slate-400 hover:text-[#C81E1E] hover:bg-rose-50 dark:hover:bg-rose-950/40 cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
