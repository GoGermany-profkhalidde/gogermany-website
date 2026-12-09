import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Mic,
  Play,
  RefreshCw,
  RotateCcw,
  Trophy,
  XCircle,
} from 'lucide-react';
import type {
  BilingualDisplayMode,
  LearningCenterLevel,
  QuizDifficulty,
  QuizModeFilter,
  QuizQuestion,
} from '../../types/learningCenter';
import {
  QUIZ_MODE_OPTIONS,
  buildQuestionPool,
  generateQuizSession,
  gradeQuizAnswer,
  type QuizGradeResult,
  type QuizUserAnswer,
} from '../../utils/learningCenterQuiz';
import {
  clearSlotAssignment,
  findSlotsUsingOption,
  handleBankOptionClick,
  handleDropOnSlot,
  handleSlotClick,
} from '../../utils/interactiveDropLogic';
import {
  DraggableBankOption,
  DropZoneSlot,
  ExerciseBottomActions,
  ExerciseHeaderBanner,
} from '../shared/UnifiedExerciseFrame';

interface QuizCenterViewProps {
  level: LearningCenterLevel;
  initialMode?: QuizModeFilter;
  displayMode: BilingualDisplayMode;
  seenQuestionIds: string[];
  onCompleteQuiz: (payload: {
    level: LearningCenterLevel;
    mode: QuizModeFilter;
    difficulty: QuizDifficulty;
    questions: QuizQuestion[];
    wrongQuestions: QuizQuestion[];
  }) => void;
  onOpenPronunciationTrainer?: () => void;
}

const FORMAT_LABELS: Record<QuizQuestion['format'], { de: string; ar: string }> = {
  'multiple-choice': { de: 'Multiple Choice', ar: 'اختيار من متعدد' },
  'fill-blank': { de: 'Lückentext', ar: 'ملء الفراغ' },
  'sentence-order': { de: 'Satzbau', ar: 'تركيب الجملة' },
  'true-false': { de: 'Richtig oder Falsch', ar: 'صح أم خطأ' },
  matching: { de: 'Zuordnung', ar: 'مطابقة' },
  translation: { de: 'Übersetzung', ar: 'ترجمة' },
  'article-training': { de: 'Artikeltraining', ar: 'تدريب أدوات التعريف' },
  'verb-conjugation': { de: 'Verbkonjugation', ar: 'تصريف الأفعال' },
};

function deterministicShuffle<T>(items: T[], seedStr: string): T[] {
  const arr = [...items];
  let seed = 0;
  for (let i = 0; i < seedStr.length; i++) {
    seed = (seed * 31 + seedStr.charCodeAt(i)) % 9973;
  }
  for (let i = arr.length - 1; i > 0; i--) {
    seed = (seed * 1103515245 + 12345) % 2147483647;
    const j = seed % (i + 1);
    const tmp = arr[i];
    arr[i] = arr[j];
    arr[j] = tmp;
  }
  return arr;
}

export function QuizCenterView({
  level,
  initialMode = 'mixed',
  displayMode,
  seenQuestionIds,
  onCompleteQuiz,
  onOpenPronunciationTrainer,
}: QuizCenterViewProps) {
  const [mode, setMode] = useState<QuizModeFilter>(initialMode);
  const [difficulty, setDifficulty] = useState<QuizDifficulty>('alle');
  const [questionCount, setQuestionCount] = useState<number>(6);

  const [sessionQuestions, setSessionQuestions] = useState<QuizQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [phase, setPhase] = useState<'setup' | 'running' | 'summary'>('setup');

  // Current answer state per format
  const [textAnswer, setTextAnswer] = useState('');
  const [sentenceTokens, setSentenceTokens] = useState<{ idx: number; text: string }[]>([]);
  const [matchingAnswers, setMatchingAnswers] = useState<Record<string, string>>({});
  const [matchingActiveSlot, setMatchingActiveSlot] = useState<string | null>(null);
  const [matchingPendingOption, setMatchingPendingOption] = useState<string | null>(null);

  // Checked state for current question + accumulated results
  const [currentGrade, setCurrentGrade] = useState<QuizGradeResult | null>(null);
  const [resultsByQuestion, setResultsByQuestion] = useState<
    Record<string, { question: QuizQuestion; grade: QuizGradeResult }>
  >({});

  useEffect(() => {
    setMode(initialMode);
  }, [initialMode]);

  useEffect(() => {
    // Reset to setup cleanly when level changes
    setPhase('setup');
    setSessionQuestions([]);
    setCurrentGrade(null);
    setResultsByQuestion({});
  }, [level]);

  const showDe = displayMode === 'both' || displayMode === 'de';
  const showAr = displayMode === 'both' || displayMode === 'ar';

  const availablePoolCount = useMemo(
    () => buildQuestionPool(level, mode, difficulty).length,
    [level, mode, difficulty]
  );

  const activeQuestion = sessionQuestions[currentIndex];

  const resetQuestionInput = () => {
    setTextAnswer('');
    setSentenceTokens([]);
    setMatchingAnswers({});
    setMatchingActiveSlot(null);
    setMatchingPendingOption(null);
    setCurrentGrade(null);
  };

  const startNewQuiz = (onlyIds?: string[]) => {
    const generated = generateQuizSession({
      level,
      mode,
      difficulty,
      count: questionCount,
      seenQuestionIds,
      onlyQuestionIds: onlyIds,
    });
    if (generated.length === 0) return;
    setSessionQuestions(generated);
    setCurrentIndex(0);
    setResultsByQuestion({});
    resetQuestionInput();
    setPhase('running');
  };

  const shuffledSentencePool = useMemo(() => {
    if (!activeQuestion || activeQuestion.format !== 'sentence-order') return [];
    const tokens = activeQuestion.orderedTokens ?? [];
    const indexed = tokens.map((text, idx) => ({ idx, text }));
    const mixed = deterministicShuffle(indexed, `${activeQuestion.id}-${currentIndex}`);
    // Ensure it doesn't accidentally stay in exact original order if >= 2 tokens
    if (
      mixed.length >= 2 &&
      mixed.every((item, i) => item.text === tokens[i])
    ) {
      const tmp = mixed[0];
      mixed[0] = mixed[1];
      mixed[1] = tmp;
    }
    return mixed;
  }, [activeQuestion, currentIndex]);

  const shuffledMatchingRightOptions = useMemo(() => {
    if (!activeQuestion || activeQuestion.format !== 'matching') return [];
    const rights = (activeQuestion.matchingPairs ?? []).map((p) => p.right);
    return deterministicShuffle(rights, `${activeQuestion.id}-right`);
  }, [activeQuestion]);

  const canSubmitCurrent = (): boolean => {
    if (!activeQuestion) return false;
    if (activeQuestion.format === 'sentence-order') {
      return sentenceTokens.length === (activeQuestion.orderedTokens?.length ?? 0);
    }
    if (activeQuestion.format === 'matching') {
      const pairs = activeQuestion.matchingPairs ?? [];
      return pairs.length > 0 && pairs.every((p) => Boolean(matchingAnswers[p.id]));
    }
    return textAnswer.trim().length > 0;
  };

  const handleCheckCurrent = (overrideValue?: string) => {
    if (!activeQuestion || currentGrade) return;
    let payload: QuizUserAnswer;
    if (activeQuestion.format === 'sentence-order') {
      payload = sentenceTokens.map((t) => t.text);
    } else if (activeQuestion.format === 'matching') {
      payload = matchingAnswers;
    } else {
      payload = overrideValue !== undefined ? overrideValue : textAnswer;
      if (overrideValue !== undefined) {
        setTextAnswer(overrideValue);
      }
    }
    const grade = gradeQuizAnswer(activeQuestion, payload);
    setCurrentGrade(grade);
    setResultsByQuestion((prev) => ({
      ...prev,
      [activeQuestion.id]: { question: activeQuestion, grade },
    }));
  };

  const handleNextOrFinish = () => {
    if (currentIndex + 1 < sessionQuestions.length) {
      setCurrentIndex((i) => i + 1);
      resetQuestionInput();
      return;
    }
    const wrongQuestions = sessionQuestions.filter(
      (q) => !resultsByQuestion[q.id]?.grade.isCorrect
    );
    onCompleteQuiz({
      level,
      mode,
      difficulty,
      questions: sessionQuestions,
      wrongQuestions,
    });
    setPhase('summary');
  };

  /* -------------------- SETUP SCREEN -------------------- */
  if (phase === 'setup') {
    return (
      <div className="space-y-6">
        <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-5">
          <div className="border-b border-slate-100 pb-4">
            <h2 className="text-lg font-bold text-slate-950">
              Quiz- und Übungssystem · Niveau {level}
            </h2>
            {showAr && (
              <p dir="rtl" lang="ar" className="text-sm text-slate-600 mt-1">
                نظام اختبارات وتمارين شامل بـ 8 صيغ تفاعلية مع تصحيح فوري وشرح بالعربية والألمانية وإعادة الأسئلة الخاطئة
              </p>
            )}
          </div>

          {/* 1. Mode Grid */}
          <div className="space-y-2.5">
            <label className="block text-xs font-bold uppercase tracking-wide text-slate-500">
              1. Übungsformat / Testtyp wählen
            </label>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {QUIZ_MODE_OPTIONS.map((opt) => {
                const active = mode === opt.id;
                const count = buildQuestionPool(level, opt.id, difficulty).length;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    data-testid={`quiz-mode-${opt.id}`}
                    onClick={() => setMode(opt.id)}
                    className={`rounded-xl border p-3 text-left transition ${
                      active
                        ? 'border-[#0B1426] bg-[#0B1426] text-white'
                        : 'border-slate-200 bg-slate-50/70 text-slate-800 hover:border-slate-300 hover:bg-white'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span dir="ltr" className="text-sm font-semibold">
                        {opt.labelDe}
                      </span>
                      <span
                        className={`text-xs font-medium ${
                          active ? 'text-[#FBBF24]' : 'text-slate-500'
                        }`}
                      >
                        {count}
                      </span>
                    </div>
                    {showAr && (
                      <p
                        dir="rtl"
                        lang="ar"
                        className={`text-xs mt-1 ${
                          active ? 'text-slate-200' : 'text-slate-600'
                        }`}
                      >
                        {opt.labelAr}
                      </p>
                    )}
                  </button>
                );
              })}

              {onOpenPronunciationTrainer && (
                <button
                  type="button"
                  data-testid="quiz-mode-pronunciation-game"
                  onClick={onOpenPronunciationTrainer}
                  className="rounded-xl border border-[#FBBF24]/70 bg-[#0B1426] p-3 text-left text-white transition hover:bg-[#17284A] cursor-pointer"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span dir="ltr" className="inline-flex items-center gap-1.5 text-sm font-bold text-[#FBBF24]">
                      <Mic className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Aussprache- &amp; Sprechtrainer</span>
                    </span>
                    <span className="text-xs font-mono font-bold text-emerald-300">45</span>
                  </div>
                  {showAr && (
                    <p dir="rtl" lang="ar" className="text-xs mt-1 text-slate-200">
                      لعبة وتدريب النطق بالميكروفون والتصحيح الفوري
                    </p>
                  )}
                </button>
              )}
            </div>
          </div>

          {/* 2. Difficulty + Question Count */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 pt-2 border-t border-slate-100">
            <div className="space-y-2">
              <span className="block text-xs font-bold uppercase tracking-wide text-slate-500">
                2. Schwierigkeitsstufe
              </span>
              <div className="flex flex-wrap gap-2">
                {(
                  [
                    { id: 'alle', label: 'Alle Stufen' },
                    { id: 'leicht', label: 'Leicht' },
                    { id: 'mittel', label: 'Mittel' },
                    { id: 'schwer', label: 'Schwer' },
                  ] as const
                ).map((d) => (
                  <button
                    key={d.id}
                    type="button"
                    onClick={() => setDifficulty(d.id)}
                    className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                      difficulty === d.id
                        ? 'border-[#0B1426] bg-[#0B1426] text-white'
                        : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                    }`}
                  >
                    {d.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <span className="block text-xs font-bold uppercase tracking-wide text-slate-500">
                3. Anzahl der Fragen
              </span>
              <div className="flex flex-wrap gap-2">
                {[4, 6, 8, 12].map((num) => (
                  <button
                    key={num}
                    type="button"
                    onClick={() => setQuestionCount(num)}
                    className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                      questionCount === num
                        ? 'border-[#0B1426] bg-[#0B1426] text-white'
                        : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                    }`}
                  >
                    {num} Fragen
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Start Action */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-100">
            <p className="text-xs text-slate-600">
              Verfügbarer Fragenpool für <strong>{level}</strong>: {availablePoolCount} Aufgaben ·
              Neue Fragen bei jedem Durchgang
            </p>
            <button
              type="button"
              data-testid="start-quiz-btn"
              disabled={availablePoolCount === 0}
              onClick={() => startNewQuiz()}
              className="inline-flex items-center gap-2 rounded-xl bg-[#C81E1E] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#A61717] disabled:opacity-45 transition whitespace-nowrap"
            >
              <Play className="h-4 w-4" />
              <span>Quiz jetzt starten</span>
            </button>
          </div>
        </section>
      </div>
    );
  }

  /* -------------------- SUMMARY SCREEN -------------------- */
  if (phase === 'summary') {
    const entries = sessionQuestions.map((q) => ({
      question: q,
      grade: resultsByQuestion[q.id]?.grade ?? {
        isCorrect: false,
        displayUserAnswer: '—',
        displayCorrectAnswer: q.correctAnswer,
      },
    }));
    const correctCount = entries.filter((e) => e.grade.isCorrect).length;
    const total = entries.length;
    const percent = total > 0 ? Math.round((correctCount / total) * 100) : 0;
    const wrongIds = entries.filter((e) => !e.grade.isCorrect).map((e) => e.question.id);

    return (
      <div className="space-y-6" data-testid="quiz-summary-screen">
        <section className="rounded-2xl border border-slate-200 bg-white p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#0B1426] text-[#FBBF24]">
                <Trophy className="h-6 w-6" />
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-500">
                  Auswertung · Niveau {level}
                </p>
                <h2 className="text-xl font-bold text-slate-950">
                  {correctCount} von {total} Punkten ({percent}%)
                </h2>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {wrongIds.length > 0 && (
                <button
                  type="button"
                  data-testid="retry-wrong-btn"
                  onClick={() => startNewQuiz(wrongIds)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#C81E1E] px-4 py-2 text-xs font-semibold text-white hover:bg-[#A61717] transition whitespace-nowrap"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Falsche Antworten wiederholen ({wrongIds.length})</span>
                </button>
              )}
              <button
                type="button"
                onClick={() => startNewQuiz()}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#0B1426] px-4 py-2 text-xs font-semibold text-white hover:bg-[#162647] transition whitespace-nowrap"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                <span>Neues Quiz starten</span>
              </button>
              <button
                type="button"
                onClick={() => setPhase('setup')}
                className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition whitespace-nowrap"
              >
                Modus ändern
              </button>
            </div>
          </div>

          {/* Right/Wrong Breakdown */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold text-slate-900">
              Übersicht der richtigen und falschen Antworten · مراجعة الإجابات
            </h3>
            {entries.map((entry, idx) => (
              <div
                key={entry.question.id}
                className={`rounded-xl border p-4 space-y-2 ${
                  entry.grade.isCorrect
                    ? 'border-emerald-200 bg-emerald-50/40'
                    : 'border-rose-200 bg-rose-50/40'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="space-y-1">
                    {showDe && (
                      <p dir="ltr" lang="de" className="text-sm font-semibold text-slate-900">
                        {idx + 1}. {entry.question.promptDe}
                      </p>
                    )}
                    {showAr && (
                      <p dir="rtl" lang="ar" className="text-xs text-slate-700">
                        {entry.question.promptAr}
                      </p>
                    )}
                  </div>
                  {entry.grade.isCorrect ? (
                    <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0" />
                  ) : (
                    <XCircle className="h-5 w-5 text-rose-600 shrink-0" />
                  )}
                </div>

                <div className="text-xs space-y-1">
                  <p dir="ltr" className="text-slate-700">
                    <strong>Deine Antwort:</strong> {entry.grade.displayUserAnswer}
                  </p>
                  {!entry.grade.isCorrect && (
                    <p dir="ltr" className="text-emerald-800 font-semibold">
                      <strong>Richtige Lösung:</strong> {entry.grade.displayCorrectAnswer}
                    </p>
                  )}
                  {showDe && (
                    <p dir="ltr" lang="de" className="text-slate-700 pt-1">
                      {entry.question.explanationDe}
                    </p>
                  )}
                  {showAr && (
                    <p dir="rtl" lang="ar" className="text-slate-700 leading-relaxed">
                      {entry.question.explanationAr}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    );
  }

  /* -------------------- ACTIVE QUESTION SCREEN -------------------- */
  if (!activeQuestion) return null;
  const formatMeta = FORMAT_LABELS[activeQuestion.format];
  const progressPercent = Math.round(
    ((currentIndex + (currentGrade ? 1 : 0)) / sessionQuestions.length) * 100
  );
  const currentScore = Object.values(resultsByQuestion).filter(
    (r) => r.grade.isCorrect
  ).length;

  const matchingOptionEntries = shuffledMatchingRightOptions.map((text, idx) => ({
    key: String.fromCharCode(97 + idx),
    text,
  }));
  const matchingKeyToText = new Map(matchingOptionEntries.map((o) => [o.key, o.text]));
  const matchingTextToKey = new Map(matchingOptionEntries.map((o) => [o.text, o.key]));

  // Map matchingAnswers (pairId -> text) to key-based record for interactiveDropLogic
  const matchingKeyAnswers: Record<string, string> = {};
  for (const [pairId, rightText] of Object.entries(matchingAnswers)) {
    const k = matchingTextToKey.get(rightText);
    if (k) matchingKeyAnswers[pairId] = k;
  }

  const applyMatchingDropState = (next: {
    answers: Record<string, string>;
    activeSlotKey: string | null;
    pendingOptionKey: string | null;
  }) => {
    const mapped: Record<string, string> = {};
    for (const [pairId, optKey] of Object.entries(next.answers)) {
      const txt = matchingKeyToText.get(optKey);
      if (txt) mapped[pairId] = txt;
    }
    setMatchingAnswers(mapped);
    setMatchingActiveSlot(next.activeSlotKey);
    setMatchingPendingOption(next.pendingOptionKey);
  };

  return (
    <div className="space-y-5" data-testid="quiz-running-screen">
      {/* Unified Colored Header Banner */}
      <ExerciseHeaderBanner
        eyebrow={`Quiz-Zentrum · Niveau ${level} · Frage ${currentIndex + 1} von ${sessionQuestions.length} · ${activeQuestion.difficulty}`}
        title={`${formatMeta.de} – ${activeQuestion.topicLabelDe}`}
        subtitleAr={showAr ? formatMeta.ar : undefined}
        tone="indigo"
        testId="quiz-running-banner"
        rightSlot={
          <div className="flex items-center gap-2.5">
            <span className="rounded-lg border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-extrabold text-[#FDE68A] tabular-nums">
              Punkte: {currentScore} / {sessionQuestions.length}
            </span>
          </div>
        }
      />

      {/* Slim Progress Indicator */}
      <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200/80">
        <div
          className="h-full bg-[#25509A] transition-all duration-300"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      {/* Question Card */}
      <section
        className={`rounded-2xl border border-l-4 bg-white p-5 sm:p-6 space-y-5 shadow-xs transition-colors ${
          currentGrade
            ? currentGrade.isCorrect
              ? 'border-emerald-300 border-l-emerald-500'
              : 'border-rose-300 border-l-rose-500'
            : 'border-slate-200 border-l-[#25509A]'
        }`}
      >
        <div className="space-y-2">
          <p className="text-xs font-medium text-slate-500">
            {activeQuestion.topicLabelDe} · {formatMeta.de}
            {showAr ? ` · ${formatMeta.ar}` : ''}
          </p>
          {showDe && (
            <h3 dir="ltr" lang="de" className="text-lg font-bold text-slate-950 leading-snug">
              {activeQuestion.promptDe}
            </h3>
          )}
          {showAr && (
            <p dir="rtl" lang="ar" className="text-sm font-medium text-slate-700 leading-relaxed">
              {activeQuestion.promptAr}
            </p>
          )}
          {activeQuestion.contextSentence && (
            <p
              dir="ltr"
              lang="de"
              className="mt-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-base font-medium text-slate-900"
            >
              {activeQuestion.contextSentence}
            </p>
          )}
        </div>

        {/* FORMAT 1: Multiple Choice / True-False / Article-Training / Verb-Conjugation (with options) */}
        {(activeQuestion.format === 'multiple-choice' ||
          activeQuestion.format === 'true-false' ||
          activeQuestion.format === 'article-training' ||
          activeQuestion.format === 'verb-conjugation') &&
          activeQuestion.options && (
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {activeQuestion.options.map((opt) => {
                const isSelected = textAnswer === opt;
                const isCorrectOpt = opt === activeQuestion.correctAnswer;
                let cls =
                  'border-slate-200 bg-white text-slate-900 hover:border-[#0B1426] hover:bg-slate-50';
                if (currentGrade) {
                  if (isCorrectOpt) {
                    cls = 'border-emerald-500 bg-emerald-50 text-emerald-950 font-semibold';
                  } else if (isSelected && !isCorrectOpt) {
                    cls = 'border-rose-400 bg-rose-50 text-rose-900';
                  } else {
                    cls = 'border-slate-200 bg-white/60 text-slate-500';
                  }
                } else if (isSelected) {
                  cls = 'border-[#0B1426] bg-[#0B1426] text-white font-semibold';
                }
                return (
                  <button
                    key={opt}
                    type="button"
                    data-testid="quiz-option-btn"
                    disabled={Boolean(currentGrade)}
                    onClick={() => handleCheckCurrent(opt)}
                    className={`rounded-xl border px-4 py-3 text-left text-sm transition ${cls}`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
          )}

        {/* FORMAT 2: Fill-Blank & Translation */}
        {(activeQuestion.format === 'fill-blank' ||
          activeQuestion.format === 'translation') && (
          <div className="space-y-3">
            <input
              type="text"
              dir="ltr"
              lang="de"
              disabled={Boolean(currentGrade)}
              value={textAnswer}
              onChange={(e) => setTextAnswer(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && canSubmitCurrent() && !currentGrade) {
                  handleCheckCurrent();
                }
              }}
              placeholder="Antwort auf Deutsch eingeben..."
              aria-label="Antwort eingeben"
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 focus:border-[#0B1426] focus:outline-none disabled:bg-slate-50"
            />
          </div>
        )}

        {/* FORMAT 3: Sentence Order Builder */}
        {activeQuestion.format === 'sentence-order' && (
          <div className="space-y-4">
            <div
              dir="ltr"
              lang="de"
              className="min-h-[56px] rounded-xl border border-dashed border-slate-300 bg-slate-50 p-3 flex flex-wrap gap-2 items-center"
            >
              {sentenceTokens.length === 0 ? (
                <span className="text-xs text-slate-400">
                  Klicke unten auf die Wörter in der richtigen Reihenfolge...
                </span>
              ) : (
                sentenceTokens.map((tok) => (
                  <button
                    key={`selected-${tok.idx}`}
                    type="button"
                    disabled={Boolean(currentGrade)}
                    onClick={() =>
                      setSentenceTokens((prev) => prev.filter((x) => x.idx !== tok.idx))
                    }
                    className="rounded-lg border border-[#0B1426] bg-[#0B1426] px-3 py-1.5 text-sm font-medium text-white hover:bg-[#162647]"
                  >
                    {tok.text}
                  </button>
                ))
              )}
            </div>

            <div dir="ltr" lang="de" className="flex flex-wrap gap-2">
              {shuffledSentencePool.map((tok) => {
                const used = sentenceTokens.some((s) => s.idx === tok.idx);
                return (
                  <button
                    key={`pool-${tok.idx}`}
                    type="button"
                    disabled={used || Boolean(currentGrade)}
                    onClick={() => setSentenceTokens((prev) => [...prev, tok])}
                    className={`rounded-lg border px-3 py-1.5 text-sm font-medium transition ${
                      used
                        ? 'border-slate-200 bg-slate-100 text-slate-400'
                        : 'border-slate-300 bg-white text-slate-900 hover:border-[#0B1426]'
                    }`}
                  >
                    {tok.text}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* FORMAT 4: Matching Pairs (Unified 2-Column Drag & Drop + Click/Tap) */}
        {activeQuestion.format === 'matching' && activeQuestion.matchingPairs && (
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 items-start">
            <div className="lg:col-span-7 space-y-3">
              {activeQuestion.matchingPairs.map((pair, idx) => {
                const assignedText = matchingAnswers[pair.id];
                const assignedKey = assignedText ? matchingTextToKey.get(assignedText) ?? null : null;
                const correctKey = matchingTextToKey.get(pair.right);
                const isPairCorrect = assignedText === pair.right;
                const isEvaluated = Boolean(currentGrade);

                return (
                  <div
                    key={pair.id}
                    className={`rounded-xl border border-l-4 p-4 space-y-3 transition-colors ${
                      isEvaluated
                        ? isPairCorrect
                          ? 'border-emerald-300 border-l-emerald-500 bg-emerald-50/25'
                          : 'border-rose-300 border-l-rose-500 bg-rose-50/25'
                        : matchingActiveSlot === pair.id
                          ? 'border-[#25509A] border-l-[#25509A] bg-blue-50/20'
                          : 'border-slate-200 border-l-[#25509A] bg-white shadow-2xs'
                    }`}
                  >
                    <DropZoneSlot
                      slotKey={pair.id}
                      ariaLabel={`Antwort hier ablegen für ${pair.left}`}
                      assignedKey={assignedKey}
                      assignedLabel={assignedText}
                      isActiveSlot={matchingActiveSlot === pair.id}
                      hasPendingOption={Boolean(matchingPendingOption)}
                      pendingOptionHint={matchingPendingOption}
                      isEvaluated={isEvaluated}
                      isCorrect={isPairCorrect}
                      correctKey={correctKey}
                      correctLabel={pair.right}
                      onDropOption={(droppedKey) => {
                        if (isEvaluated || !matchingKeyToText.has(droppedKey)) return;
                        applyMatchingDropState(
                          handleDropOnSlot(
                            {
                              answers: matchingKeyAnswers,
                              activeSlotKey: matchingActiveSlot,
                              pendingOptionKey: matchingPendingOption,
                            },
                            pair.id,
                            droppedKey
                          )
                        );
                      }}
                      onClickSlot={() => {
                        if (isEvaluated) return;
                        applyMatchingDropState(
                          handleSlotClick(
                            {
                              answers: matchingKeyAnswers,
                              activeSlotKey: matchingActiveSlot,
                              pendingOptionKey: matchingPendingOption,
                            },
                            pair.id
                          )
                        );
                      }}
                      onClearSlot={() => {
                        if (isEvaluated) return;
                        applyMatchingDropState({
                          answers: clearSlotAssignment(matchingKeyAnswers, pair.id),
                          activeSlotKey: null,
                          pendingOptionKey: null,
                        });
                      }}
                    />

                    <div className="flex items-start gap-2.5">
                      <span className="inline-flex h-6 min-w-[24px] shrink-0 items-center justify-center rounded-md bg-[#162647] px-1.5 text-xs font-black text-white">
                        {idx + 1}
                      </span>
                      <p dir="ltr" lang="de" className="text-sm font-bold text-slate-900 leading-snug pt-0.5">
                        {pair.left}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <aside className="lg:col-span-5 lg:sticky lg:top-24 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs space-y-2.5">
              <div className="border-b border-slate-100 pb-2">
                <p className="text-xs font-extrabold uppercase tracking-wide text-[#162647]">
                  Antwort-Bausteine (Ziehen oder Antippen)
                </p>
              </div>
              <div className="space-y-2">
                {matchingOptionEntries.map((opt) => {
                  const usedSlots = findSlotsUsingOption(matchingKeyAnswers, opt.key);
                  const usedNumbers = usedSlots
                    .map((slotId) => {
                      const foundIdx = (activeQuestion.matchingPairs ?? []).findIndex(
                        (p) => p.id === slotId
                      );
                      return foundIdx >= 0 ? `#${foundIdx + 1}` : slotId;
                    })
                    .join(', ');

                  return (
                    <DraggableBankOption
                      key={opt.key}
                      optionKey={opt.key}
                      label={opt.text}
                      usedInLabel={usedNumbers || null}
                      isPending={matchingPendingOption === opt.key}
                      isEvaluated={Boolean(currentGrade)}
                      onClick={() => {
                        if (currentGrade) return;
                        applyMatchingDropState(
                          handleBankOptionClick(
                            {
                              answers: matchingKeyAnswers,
                              activeSlotKey: matchingActiveSlot,
                              pendingOptionKey: matchingPendingOption,
                            },
                            opt.key
                          )
                        );
                      }}
                    />
                  );
                })}
              </div>
            </aside>
          </div>
        )}

        {/* Instant Feedback & Bilingual Explanation */}
        {currentGrade && (
          <div
            data-testid="quiz-feedback-box"
            className={`rounded-xl border p-4 space-y-2 ${
              currentGrade.isCorrect
                ? 'border-emerald-200 bg-emerald-50 text-emerald-950'
                : 'border-rose-200 bg-rose-50 text-rose-950'
            }`}
          >
            <div className="flex items-center gap-2 text-sm font-bold">
              {currentGrade.isCorrect ? (
                <>
                  <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0" />
                  <span>Richtig! · إجابة صحيحة</span>
                </>
              ) : (
                <>
                  <XCircle className="h-5 w-5 text-rose-600 shrink-0" />
                  <span>
                    Nicht ganz richtig — Lösung:{' '}
                    <strong dir="ltr">{currentGrade.displayCorrectAnswer}</strong>
                  </span>
                </>
              )}
            </div>
            {showDe && (
              <p dir="ltr" lang="de" className="text-xs leading-relaxed">
                {activeQuestion.explanationDe}
              </p>
            )}
            {showAr && (
              <p dir="rtl" lang="ar" className="text-xs leading-loose">
                {activeQuestion.explanationAr}
              </p>
            )}
          </div>
        )}

      </section>

      {/* Unified Centered 3-Button Action Bar */}
      <ExerciseBottomActions
        isEvaluated={Boolean(currentGrade)}
        submitTestId="check-answer-btn"
        resetTestId="quiz-reset-btn"
        homeTestId="quiz-home-btn"
        onSubmit={() => handleCheckCurrent()}
        onReset={resetQuestionInput}
        onBackToHome={() => setPhase('setup')}
        extraAction={
          currentGrade ? (
            <button
              type="button"
              data-testid="next-question-btn"
              onClick={handleNextOrFinish}
              className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-[#1E3A6D] px-5 py-2.5 text-sm font-extrabold text-white hover:bg-[#162647] transition cursor-pointer"
            >
              <span>
                {currentIndex + 1 < sessionQuestions.length
                  ? 'Nächste Frage'
                  : 'Ergebnis anzeigen'}
              </span>
              <ArrowRight className="h-4 w-4" />
            </button>
          ) : undefined
        }
      />
    </div>
  );
}
