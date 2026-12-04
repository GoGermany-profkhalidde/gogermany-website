import {
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import type { UiLanguage } from '../../types/exam';
import type { EntryHubLevel } from '../../utils/levelHubCatalog';
import {
  buildQuickStartTestForLevel,
  evaluateQuickStartAnswer,
  getQuickStartProgress,
  summarizeQuickStartScore,
} from '../../utils/quickStartTestLogic';

interface QuickStartTestViewProps {
  level: EntryHubLevel;
  lang: UiLanguage;
  onBack: () => void;
  onContinueToTelc: () => void;
  onFinished?: (scorePercent: number) => void;
}

export function QuickStartTestView({
  level,
  lang,
  onBack,
  onContinueToTelc,
  onFinished,
}: QuickStartTestViewProps) {
  const isAr = lang === 'ar';
  const payload = useMemo(() => buildQuickStartTestForLevel(level, 5), [level]);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedKey, setSelectedKey] = useState<string | null>(null);
  const [checked, setChecked] = useState(false);
  const [results, setResults] = useState<boolean[]>([]);
  const [finished, setFinished] = useState(false);

  const questions = payload.questions;
  const currentQuestion = questions[currentIndex];
  const progress = getQuickStartProgress(currentIndex, questions.length);
  const summary = useMemo(() => summarizeQuickStartScore(results), [results]);

  const isCorrect =
    checked && currentQuestion
      ? evaluateQuickStartAnswer(currentQuestion, selectedKey)
      : false;

  const handlePrimaryAction = () => {
    if (!currentQuestion) return;

    if (!checked) {
      if (!selectedKey) return;
      const ok = evaluateQuickStartAnswer(currentQuestion, selectedKey);
      setChecked(true);
      setResults((prev) => [...prev, ok]);
      return;
    }

    if (currentIndex + 1 < questions.length) {
      setCurrentIndex((i) => i + 1);
      setSelectedKey(null);
      setChecked(false);
    } else {
      const finalSummary = summarizeQuickStartScore(results);
      setFinished(true);
      onFinished?.(finalSummary.percent);
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setSelectedKey(null);
    setChecked(false);
    setResults([]);
    setFinished(false);
  };

  if (finished) {
    return (
      <section
        data-testid={`quick-test-summary-${level}`}
        className="mx-auto max-w-[640px] space-y-6"
      >
        <button
          type="button"
          onClick={onBack}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-white/15 bg-white/[0.06] hover:bg-white/12 px-4 py-2 text-sm font-bold text-white transition-colors cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4 text-[#FBBF24]" aria-hidden="true" />
          <span>{isAr ? `العودة إلى ${level}` : `Zurück zu ${level}`}</span>
        </button>

        <div className="rounded-3xl border border-[#FBBF24]/45 bg-[#152444] p-6 sm:p-8 text-center space-y-5">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#FBBF24]/15 border border-[#FBBF24]/40 text-[#FBBF24]">
            <Award className="h-8 w-8" aria-hidden="true" />
          </div>

          <div className="space-y-1.5">
            <p className="text-xs font-extrabold uppercase tracking-wider text-[#FBBF24]">
              Test 1 · {level}
            </p>
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-white tabular-nums">
              {summary.correct} von {summary.total} richtig ({summary.percent} %)
            </h1>
            <p className="text-sm text-slate-300">
              {summary.passed
                ? 'Super gemacht! Du bist bereit für das echte telc-Prüfungstraining.'
                : 'Guter Start! Übe jetzt gezielt weiter — jeder Versuch macht dich sicherer.'}
            </p>
            <p dir="rtl" className="text-xs sm:text-sm text-amber-200/90">
              {summary.passed
                ? 'أحسنت! أنت الآن مستعد للانتقال إلى تدريبات امتحان telc.'
                : 'بداية جيدة! واصل التدريب الآن لتقوية إجاباتك خطوة بخطوة.'}
            </p>
          </div>

          <div className="pt-2 space-y-3">
            <button
              type="button"
              data-testid="quick-test-continue-telc-btn"
              onClick={onContinueToTelc}
              className="w-full min-h-[54px] inline-flex items-center justify-center gap-2 rounded-2xl bg-[#FBBF24] hover:bg-amber-300 px-6 py-3.5 text-base font-extrabold text-[#0B1426] transition-colors cursor-pointer"
            >
              <span>telc {level} Prüfung weiter üben</span>
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={handleRestart}
              className="inline-flex min-h-[42px] items-center justify-center gap-2 text-xs sm:text-sm font-bold text-slate-300 hover:text-white transition-colors cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>Test 1 noch einmal starten</span>
            </button>
          </div>
        </div>
      </section>
    );
  }

  if (!currentQuestion) {
    return null;
  }

  const isLastQuestion = currentIndex + 1 >= questions.length;

  return (
    <section
      data-testid={`quick-test-view-${level}`}
      className="mx-auto max-w-[640px] space-y-5"
    >
      {/* SIMPLE TOP BAR: Back + Progress ("Frage 1 von 5") */}
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-3">
          <button
            type="button"
            data-testid="quick-test-back-btn"
            onClick={onBack}
            className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-white/15 bg-white/[0.06] hover:bg-white/12 px-3.5 py-2 text-xs sm:text-sm font-bold text-white transition-colors cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4 text-[#FBBF24]" aria-hidden="true" />
            <span>{isAr ? `العودة إلى ${level}` : `Zurück zu ${level}`}</span>
          </button>

          <p
            data-testid="quick-test-progress-label"
            className="text-xs sm:text-sm font-extrabold text-[#FBBF24] tabular-nums"
          >
            {isAr ? progress.labelAr : progress.labelDe}
          </p>
        </div>

        {/* CLEAR PROGRESS BAR */}
        <div
          role="progressbar"
          aria-valuenow={progress.currentNumber}
          aria-valuemin={1}
          aria-valuemax={progress.total}
          aria-label={progress.labelDe}
          className="h-2 w-full overflow-hidden rounded-full bg-white/10"
        >
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#C81E1E] to-[#FBBF24] transition-all duration-300"
            style={{ width: `${progress.percent}%` }}
          />
        </div>
      </div>

      {/* READING PASSAGE (IF PRESENT) */}
      {currentQuestion.passageParagraphs.length > 0 && (
        <article className="rounded-2xl border border-white/12 bg-[#132240] p-4 sm:p-5 space-y-2.5">
          <p className="text-xs font-extrabold text-[#FBBF24]">
            {currentQuestion.passageTitle}
          </p>
          <div className="space-y-2 text-sm leading-relaxed text-slate-200 max-h-56 overflow-y-auto pr-1">
            {currentQuestion.passageParagraphs.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>
        </article>
      )}

      {/* FOCUSED QUESTION CARD */}
      <div className="rounded-2xl border border-white/15 bg-[#152444] p-5 sm:p-6 space-y-4">
        <h2 className="font-display text-base sm:text-lg font-extrabold text-white leading-snug">
          {currentQuestion.prompt}
        </h2>

        <div className="space-y-2.5" role="radiogroup" aria-label={currentQuestion.prompt}>
          {currentQuestion.options.map((opt) => {
            const isSelected = selectedKey === opt.key;
            const isRightOption =
              opt.key.trim().toLowerCase() ===
              currentQuestion.correctKey.trim().toLowerCase();

            let optionStyle =
              'border-white/15 bg-[#0E1B33] text-white hover:border-[#FBBF24]/70';
            if (checked) {
              if (isRightOption) {
                optionStyle =
                  'border-emerald-400 bg-emerald-500/20 text-emerald-100';
              } else if (isSelected && !isRightOption) {
                optionStyle =
                  'border-[#C81E1E] bg-[#C81E1E]/25 text-rose-100';
              } else {
                optionStyle = 'border-white/10 bg-[#0E1B33]/60 text-slate-400';
              }
            } else if (isSelected) {
              optionStyle =
                'border-[#FBBF24] bg-[#FBBF24]/15 text-white ring-1 ring-[#FBBF24]/60';
            }

            return (
              <button
                key={opt.key}
                type="button"
                role="radio"
                aria-checked={isSelected}
                disabled={checked}
                data-testid={`quick-test-option-${opt.key}`}
                onClick={() => setSelectedKey(opt.key)}
                className={`w-full min-h-[52px] flex items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left text-sm font-semibold transition-colors cursor-pointer disabled:cursor-default ${optionStyle}`}
              >
                <span className="flex items-start gap-3">
                  <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-white/20 bg-white/10 text-xs font-extrabold uppercase">
                    {opt.key}
                  </span>
                  <span className="leading-snug">{opt.label}</span>
                </span>

                {checked && isRightOption && (
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-400" aria-hidden="true" />
                )}
                {checked && isSelected && !isRightOption && (
                  <XCircle className="h-5 w-5 shrink-0 text-rose-400" aria-hidden="true" />
                )}
              </button>
            );
          })}
        </div>

        {/* INSTANT FEEDBACK AFTER CHECK */}
        {checked && (
          <div
            role="status"
            data-testid="quick-test-feedback"
            className={`rounded-xl border p-4 space-y-1.5 text-sm ${
              isCorrect
                ? 'border-emerald-400/45 bg-emerald-500/15 text-emerald-100'
                : 'border-[#C81E1E]/60 bg-[#C81E1E]/20 text-rose-100'
            }`}
          >
            <p className="font-extrabold">
              {isCorrect ? 'Richtig! / إجابة صحيحة' : 'Nicht ganz richtig / ليست الإجابة الصحيحة'}
            </p>
            <p className="text-xs sm:text-sm leading-relaxed text-white/95">
              {currentQuestion.explanationDe}
            </p>
            <p dir="rtl" className="text-xs sm:text-sm leading-relaxed text-amber-200/95">
              {currentQuestion.explanationAr}
            </p>
          </div>
        )}
      </div>

      {/* SINGLE BIG UNMISTAKABLE PRIMARY ACTION BUTTON (ALWAYS VISIBLE) */}
      <div className="sticky bottom-3 z-20 pt-1">
        <button
          type="button"
          data-testid="quick-test-primary-btn"
          disabled={!checked && !selectedKey}
          onClick={handlePrimaryAction}
          className={`w-full min-h-[56px] inline-flex items-center justify-center gap-2 rounded-2xl px-6 py-4 text-base font-extrabold shadow-xl transition-all cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed ${
            checked
              ? 'bg-[#C81E1E] hover:bg-[#DC2626] text-white'
              : 'bg-[#FBBF24] hover:bg-amber-300 text-[#0B1426]'
          }`}
        >
          {!checked ? (
            <span>Antwort prüfen</span>
          ) : isLastQuestion ? (
            <>
              <span>Ergebnis anzeigen</span>
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </>
          ) : (
            <>
              <span>Nächste Aufgabe</span>
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </>
          )}
        </button>
      </div>
    </section>
  );
}
