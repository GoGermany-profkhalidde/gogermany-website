import { Check, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import type { Lesen2Exercise } from '../../types/exam';
import { gradeAnswerMap, type GradingResult } from '../../utils/examLogic';
import { randomizeLesen2 } from '../../utils/exerciseVariants';
import { ExerciseShell, GradingActions } from './ExerciseShell';

interface LesenTeil2ViewProps {
  exercise: Lesen2Exercise;
  variantNotice?: string | null;
  onNextVariant?: () => void;
  onComplete: (score: number, maxScore: number) => void;
  onBackToCatalog: () => void;
  onBackToHome: () => void;
}

export function LesenTeil2View({
  exercise: rawExercise,
  variantNotice,
  onNextVariant,
  onComplete,
  onBackToCatalog,
  onBackToHome,
}: LesenTeil2ViewProps) {
  const [shuffleVersion, setShuffleVersion] = useState(0);
  const exercise = useMemo(
    () => randomizeLesen2(rawExercise),
    [rawExercise, shuffleVersion]
  );

  const [answers, setAnswers] = useState<Record<number, 'a' | 'b' | 'c'>>({});
  const [result, setResult] = useState<GradingResult | null>(null);

  const handleCheck = () => {
    const correctMap: Record<number, 'a' | 'b' | 'c'> = {};
    for (const q of exercise.questions) {
      correctMap[q.number] = q.correct;
    }
    const graded = gradeAnswerMap(answers, correctMap);
    setResult(graded);
    onComplete(graded.score, graded.maxScore);
  };

  const handleReset = () => {
    setAnswers({});
    setResult(null);
    setShuffleVersion((v) => v + 1);
  };

  return (
    <ExerciseShell
      level={exercise.level}
      categoryTitle="Lesen Teil 2"
      title={exercise.title}
      subtitle={exercise.subtitle}
      variantNotice={variantNotice}
      onNextVariant={onNextVariant}
      nextVariantLabel="Neuer Text"
      onBackToCatalog={onBackToCatalog}
      onBackToHome={onBackToHome}
    >
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Reading Passage */}
        <article className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 lg:col-span-7">
          <h2 className="font-display text-lg font-bold text-slate-900">Lesetext</h2>
          <div className="mt-4 space-y-4 text-[15px] leading-relaxed text-slate-800">
            {exercise.paragraphs.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>
        </article>

        {/* Questions */}
        <section aria-label="Verständnisfragen" className="space-y-4 lg:col-span-5">
          {exercise.questions.map((q) => {
            const isGraded = result !== null;
            const isCorrect = result?.details[q.number] === true;
            const chosen = answers[q.number];

            return (
              <div
                key={q.number}
                role="radiogroup"
                aria-labelledby={`lesen2-q-${q.number}`}
                className={`rounded-2xl border bg-white p-5 ${
                  isGraded
                    ? isCorrect
                      ? 'border-emerald-300'
                      : 'border-rose-300'
                    : 'border-slate-200'
                }`}
              >
                <h3
                  id={`lesen2-q-${q.number}`}
                  className="font-display text-sm font-bold text-slate-900"
                >
                  {q.number}. {q.prompt}
                </h3>
                <div className="mt-3 space-y-2">
                  {q.options.map((opt) => {
                    const selected = chosen === opt.key;
                    const showRight = isGraded && opt.key === q.correct;
                    const showWrong = isGraded && selected && opt.key !== q.correct;

                    return (
                      <label
                        key={opt.key}
                        className={`flex cursor-pointer items-start gap-3 rounded-xl border px-3.5 py-2.5 text-sm transition-colors ${
                          showRight
                            ? 'border-emerald-400 bg-emerald-50 text-emerald-950'
                            : showWrong
                            ? 'border-rose-400 bg-rose-50 text-rose-950'
                            : selected
                            ? 'border-[#162647] bg-amber-50/70 text-[#162647]'
                            : 'border-slate-200 bg-slate-50/60 text-slate-800 hover:border-slate-300'
                        }`}
                      >
                        <input
                          type="radio"
                          name={`q-${q.number}`}
                          value={opt.key}
                          checked={selected}
                          onChange={() => {
                            setAnswers((prev) => ({ ...prev, [q.number]: opt.key }));
                            if (result) setResult(null);
                          }}
                          className="mt-1 h-4 w-4 accent-[#162647]"
                        />
                        <span>
                          <strong className="font-mono text-xs uppercase text-slate-500">
                            {opt.key}){' '}
                          </strong>
                          {opt.text}
                        </span>
                      </label>
                    );
                  })}
                </div>

                {isGraded && (
                  <div
                    className={`mt-3 flex items-start gap-2 rounded-lg p-2.5 text-xs ${
                      isCorrect
                        ? 'bg-emerald-50 text-emerald-900'
                        : 'bg-rose-50 text-rose-900'
                    }`}
                  >
                    {isCorrect ? (
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" aria-hidden="true" />
                    ) : (
                      <X className="mt-0.5 h-4 w-4 shrink-0 text-rose-700" aria-hidden="true" />
                    )}
                    <div>
                      <span className="font-semibold">
                        {isCorrect ? 'Richtig' : `Falsch (Lösung: ${q.correct.toUpperCase()})`}
                      </span>{' '}
                      — {q.explanation}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </section>
      </div>

      <GradingActions
        result={result}
        onCheck={handleCheck}
        onReset={handleReset}
        onNextVariant={onNextVariant}
        nextVariantLabel="Neuer Text üben"
        onBackToCatalog={onBackToCatalog}
      />
    </ExerciseShell>
  );
}
