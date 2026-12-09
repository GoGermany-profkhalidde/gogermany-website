import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  CheckCircle2,
  Clock,
  Moon,
  Pause,
  Play,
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
import {
  clearSlotAssignment,
  findSlotsUsingOption,
  handleBankOptionClick,
  handleDropOnSlot,
  handleSlotClick,
  type DropAssignmentState,
} from '../../utils/interactiveDropLogic';
import {
  DraggableBankOption,
  DropZoneSlot,
  ExerciseBottomActions,
  ExerciseHeaderBanner,
} from '../shared/UnifiedExerciseFrame';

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
  const [activeSlotKey, setActiveSlotKey] = useState<string | null>(null);
  const [pendingOptionKey, setPendingOptionKey] = useState<string | null>(null);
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
    setActiveSlotKey(null);
    setPendingOptionKey(null);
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

  const stringAnswers = useMemo(() => {
    const out: Record<string, string> = {};
    for (const [k, v] of Object.entries(answers)) {
      if (v) out[k] = v;
    }
    return out;
  }, [answers]);

  const applyDropState = (next: DropAssignmentState<string, string>) => {
    const converted: Record<number, TelcB2LesenTeil1HeadingKey | undefined> = {};
    for (const [k, v] of Object.entries(next.answers)) {
      converted[Number(k)] = v as TelcB2LesenTeil1HeadingKey;
    }
    setAnswers(converted);
    setActiveSlotKey(next.activeSlotKey);
    setPendingOptionKey(next.pendingOptionKey);
  };

  const handleDropSlot = (slotKey: string, optionKey: string) => {
    if (evalResult !== null) return;
    applyDropState(
      handleDropOnSlot(
        { answers: stringAnswers, activeSlotKey, pendingOptionKey },
        slotKey,
        optionKey
      )
    );
  };

  const handleClickSlot = (slotKey: string) => {
    if (evalResult !== null) return;
    applyDropState(
      handleSlotClick(
        { answers: stringAnswers, activeSlotKey, pendingOptionKey },
        slotKey
      )
    );
  };

  const handleClearSlot = (slotKey: string) => {
    if (evalResult !== null) return;
    applyDropState({
      answers: clearSlotAssignment(stringAnswers, slotKey),
      activeSlotKey: activeSlotKey === slotKey ? null : activeSlotKey,
      pendingOptionKey,
    });
  };

  const handleClickBankHeading = (optionKey: TelcB2LesenTeil1HeadingKey) => {
    if (evalResult !== null) return;
    const next = handleBankOptionClick(
      { answers: stringAnswers, activeSlotKey, pendingOptionKey },
      optionKey
    );
    applyDropState(next);
    if (next.pendingOptionKey !== null) {
      setMobilePane('texts');
    }
  };

  const handleEvaluate = () => {
    const result = evaluateTelcB2LesenTeil1Submission(topic, answers);
    setEvalResult(result);
    setActiveSlotKey(null);
    setPendingOptionKey(null);
    setTimerRunning(false);
    onEvaluated(topic, result);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReset = () => {
    clearFlash();
    setAnswers({});
    setActiveSlotKey(null);
    setPendingOptionKey(null);
    setEvalResult(null);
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
        <main className="mx-auto w-full max-w-[1400px] flex-1 px-3 sm:px-5 pt-4 sm:pt-6 pb-8 space-y-5">
          {/* 1. FULL-WIDTH ROUNDED COLORED HEADER BANNER */}
          <ExerciseHeaderBanner
            eyebrow={`TELC B2 · Lesen Teil 1 · Thema ${String(topic.number).padStart(2, '0')} von 46`}
            title={`Lesen Teil 1 – ${topic.topic}`}
            subtitleDe={`${topic.subtitle} · ${topic.instruction}`}
            rightSlot={
              prevProgress ? (
                <span className="rounded-xl bg-white/15 border border-white/20 px-3 py-1.5 text-xs font-extrabold text-white tabular-nums">
                  Bestleistung: {prevProgress.bestScore} / 5
                </span>
              ) : undefined
            }
          />

          {/* IMMEDIATE EVALUATION BANNER (SHOWN AFTER SUBMIT) */}
          {evalResult && (
            <section
              data-testid="lesen-t1-result-banner"
              aria-live="polite"
              className={`rounded-2xl border p-5 sm:p-6 shadow-xs space-y-3 ${
                evalResult.passed
                  ? 'border-emerald-300 dark:border-emerald-800/70 bg-emerald-50/80 dark:bg-emerald-950/40'
                  : 'border-amber-300 dark:border-amber-800/70 bg-amber-50/80 dark:bg-amber-950/40'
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
                    <h2 className="font-display text-lg sm:text-xl font-extrabold text-[#162647] dark:text-white">
                      {evalResult.passed
                        ? 'Bestanden — Sehr gute Arbeit!'
                        : 'Noch etwas üben — Schau dir die Lösungen an'}
                    </h2>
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
              </div>
            </section>
          )}

          {/* PENDING OPTION HELPER BAR */}
          {pendingOptionKey && !evalResult && (
            <div className="rounded-xl border border-amber-300 dark:border-amber-700 bg-amber-50 dark:bg-amber-950/50 px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm font-bold text-amber-950 dark:text-amber-100">
              <span>
                Überschrift <strong className="uppercase">{pendingOptionKey}</strong> gewählt – tippe jetzt links auf ein Feld{' '}
                <strong>„Antwort hier ablegen“</strong>.
              </span>
              <button
                type="button"
                onClick={() => setPendingOptionKey(null)}
                className="rounded-lg border border-amber-400 bg-white dark:bg-slate-900 px-2.5 py-1 text-xs font-extrabold text-amber-900 dark:text-amber-200 cursor-pointer"
              >
                Abbrechen
              </button>
            </div>
          )}

          {/* MOBILE PANE TOGGLE */}
          <div className="lg:hidden grid grid-cols-2 gap-1.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-1">
            <button
              type="button"
              onClick={() => setMobilePane('texts')}
              className={`h-9 rounded-lg text-xs font-extrabold cursor-pointer ${
                mobilePane === 'texts'
                  ? 'bg-[#1E3A6D] text-white'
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
                  ? 'bg-[#1E3A6D] text-white'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              10 Überschriften (a–j)
            </button>
          </div>

          {/* 2. TWO-COLUMN INTERACTIVE WORKSPACE: LEFT TEXT CARDS WITH DROPZONES | RIGHT STICKY HEADINGS */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            {/* LEFT COLUMN (SCROLLABLE): 5 White Text Cards with Colored Left Accent Stripe + Top Dropzone */}
            <div
              className={`lg:col-span-7 space-y-4 ${
                mobilePane === 'headings' ? 'hidden lg:block' : 'block'
              }`}
            >
              {topic.texts.map((item) => {
                const slotKey = String(item.id);
                const chosen = answers[item.id];
                const itemEval = evalResult?.items.find((e) => e.textId === item.id);
                const accentClass = itemEval
                  ? itemEval.isCorrect
                    ? 'border-l-emerald-500 border-emerald-200 dark:border-emerald-700'
                    : 'border-l-rose-500 border-rose-200 dark:border-rose-700'
                  : 'border-l-[#25509A] border-slate-200/90 dark:border-slate-800';

                return (
                  <article
                    key={item.id}
                    data-testid={`lesen-t1-text-card-${item.id}`}
                    className={`rounded-2xl border border-l-4 bg-white dark:bg-[#111827] p-5 shadow-[0_2px_10px_rgba(15,27,51,0.03)] transition-colors space-y-3.5 ${accentClass}`}
                  >
                    {/* Top DropZone ("Antwort hier ablegen") */}
                    <DropZoneSlot
                      slotKey={slotKey}
                      testId={`lesen-t1-text-${item.id}-dropzone`}
                      ariaLabel={`Antwortfeld für Text ${item.id}`}
                      assignedKey={chosen ?? null}
                      assignedLabel={chosen ? topic.headings[chosen] : null}
                      isActiveSlot={activeSlotKey === slotKey}
                      hasPendingOption={pendingOptionKey !== null}
                      pendingOptionHint={pendingOptionKey}
                      isEvaluated={evalResult !== null}
                      isCorrect={Boolean(itemEval?.isCorrect)}
                      correctKey={item.solution}
                      correctLabel={topic.headings[item.solution]}
                      isDark={isDark}
                      onDropOption={(optKey) => handleDropSlot(slotKey, optKey)}
                      onClickSlot={() => handleClickSlot(slotKey)}
                      onClearSlot={() => handleClearSlot(slotKey)}
                    />

                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 dark:border-slate-800 pb-2">
                      <div className="flex items-center gap-2.5">
                        <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-[#1E3A6D] dark:bg-blue-600 text-xs font-black text-white tabular-nums">
                          {item.id}
                        </span>
                        <h2 className="text-sm font-extrabold text-[#162647] dark:text-white">
                          Text {item.id}
                        </h2>
                      </div>
                      <span className="text-[11px] font-medium text-slate-400 dark:text-slate-500">
                        Wort anklicken = Übersetzen
                      </span>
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

                    {itemEval && lesen1Evidence.feedbackById.get(item.id) && (
                      <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
                        <EvidenceExplanationBox
                          feedback={lesen1Evidence.feedbackById.get(item.id)!}
                          isCorrect={itemEval.isCorrect}
                          isDark={isDark}
                          onShowInText={handleShowInText}
                        />
                      </div>
                    )}
                  </article>
                );
              })}
            </div>

            {/* RIGHT COLUMN (STICKY): 10 Draggable & Clickable Headings (a–j) */}
            <aside
              className={`lg:col-span-5 lg:sticky lg:top-[126px] ${
                mobilePane === 'texts' ? 'hidden lg:block' : 'block'
              }`}
            >
              <div className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-[#111827] p-5 shadow-[0_2px_12px_rgba(15,27,51,0.04)] space-y-3 lg:max-h-[calc(100vh-9rem)] lg:overflow-y-auto">
                <div className="border-b border-slate-100 dark:border-slate-800 pb-2.5">
                  <h2 className="font-display text-base sm:text-lg font-extrabold text-[#162647] dark:text-white">
                    Überschriften (a – j)
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    5 Überschriften passen · Ziehen oder antippen &amp; links ablegen.
                  </p>
                </div>

                <div className="space-y-2">
                  {TELC_B2_LESEN_TEIL1_HEADING_KEYS.map((key) => {
                    const usedSlots = findSlotsUsingOption(stringAnswers, key);
                    const usedInLabel =
                      usedSlots.length > 0
                        ? usedSlots.map((s) => `Text ${s}`).join(', ')
                        : null;
                    return (
                      <DraggableBankOption
                        key={key}
                        optionKey={key}
                        testId={`lesen-t1-heading-${key}`}
                        label={topic.headings[key]}
                        usedInLabel={usedInLabel}
                        isPending={pendingOptionKey === key}
                        isEvaluated={evalResult !== null}
                        isDark={isDark}
                        onClick={() => handleClickBankHeading(key)}
                      />
                    );
                  })}
                </div>
              </div>
            </aside>
          </div>

          {/* 3. THREE CENTERED BOTTOM ACTION BUTTONS */}
          <ExerciseBottomActions
            isEvaluated={evalResult !== null}
            answeredCount={answeredCount}
            totalCount={topic.texts.length}
            submitTestId="lesen-t1-evaluate-btn"
            resetTestId="lesen-t1-retry-btn"
            homeTestId="lesen-t1-return-grid-btn"
            isDark={isDark}
            onSubmit={handleEvaluate}
            onReset={handleReset}
            onBackToHome={onBackToGrid}
            extraAction={
              evalResult ? (
                isMixedMode ? (
                  <button
                    type="button"
                    data-testid="lesen-t1-next-mixed-result-btn"
                    onClick={onNextMixed}
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-[#1E3A6D] hover:bg-[#162647] px-5 py-2.5 text-sm font-extrabold text-white shadow-xs cursor-pointer"
                  >
                    <Shuffle className="h-4 w-4" aria-hidden="true" />
                    <span>Nächste gemischte Aufgabe</span>
                  </button>
                ) : nextUnlockedTopic ? (
                  <button
                    type="button"
                    data-testid="lesen-t1-next-topic-btn"
                    onClick={() => onSelectTopic(nextUnlockedTopic, false)}
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-[#1E3A6D] hover:bg-[#162647] px-5 py-2.5 text-sm font-extrabold text-white shadow-xs cursor-pointer"
                  >
                    <span>Nächstes Thema: {nextUnlockedTopic.topic}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                ) : null
              ) : null
            }
          />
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
