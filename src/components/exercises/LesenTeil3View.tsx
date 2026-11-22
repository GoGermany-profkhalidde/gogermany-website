import { Check, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import type { Lesen3Exercise } from '../../types/exam';
import { gradeAnswerMap, type GradingResult } from '../../utils/examLogic';
import { randomizeLesen3 } from '../../utils/exerciseVariants';
import { ExerciseShell, GradingActions } from './ExerciseShell';

interface LesenTeil3ViewProps {
  exercise: Lesen3Exercise;
  variantNotice?: string | null;
  onNextVariant?: () => void;
  onComplete: (score: number, maxScore: number) => void;
  onBackToCatalog: () => void;
  onBackToHome: () => void;
}

export function LesenTeil3View({
  exercise: rawExercise,
  variantNotice,
  onNextVariant,
  onComplete,
  onBackToCatalog,
  onBackToHome,
}: LesenTeil3ViewProps) {
  const [shuffleVersion, setShuffleVersion] = useState(0);
  const exercise = useMemo(
    () => randomizeLesen3(rawExercise),
    [rawExercise, shuffleVersion]
  );

  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [result, setResult] = useState<GradingResult | null>(null);

  const handleCheck = () => {
    const correctMap: Record<number, string> = {};
    for (const s of exercise.situations) {
      correctMap[s.number] = s.correctAd;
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
      categoryTitle="Lesen Teil 3"
      title={exercise.title}
      subtitle={exercise.instructions}
      variantNotice={variantNotice}
      onNextVariant={onNextVariant}
      nextVariantLabel="Neuer Text"
      onBackToCatalog={onBackToCatalog}
      onBackToHome={onBackToHome}
    >
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left: 10 Situations */}
        <section aria-label="Situationen 1 bis 10" className="space-y-3 lg:col-span-6">
          <h2 className="font-display text-base font-bold text-slate-900">
            Situationen (1–10)
          </h2>
          {exercise.situations.map((sit) => {
            const isGraded = result !== null;
            const isCorrect = result?.details[sit.number] === true;
            return (
              <div
                key={sit.number}
                className={`rounded-xl border bg-white p-4 ${
                  isGraded
                    ? isCorrect
                      ? 'border-emerald-300'
                      : 'border-rose-300'
                    : 'border-slate-200'
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <p className="text-sm leading-relaxed text-slate-800">
                    <span className="mr-2 font-mono font-bold text-[#162647]">
                      {sit.number}.
                    </span>
                    {sit.text}
                  </p>
                  <div className="shrink-0">
                    <label
                      htmlFor={`lesen3-sit-${sit.number}`}
                      className="sr-only"
                    >
                      Anzeige für Situation {sit.number}
                    </label>
                    <select
                      id={`lesen3-sit-${sit.number}`}
                      value={answers[sit.number] ?? ''}
                      onChange={(e) => {
                        setAnswers((prev) => ({
                          ...prev,
                          [sit.number]: e.target.value,
                        }));
                        if (result) setResult(null);
                      }}
                      className="rounded-lg border border-slate-300 bg-slate-50 px-2.5 py-1.5 font-mono text-sm font-semibold text-slate-900 focus:border-[#162647] focus:bg-white focus:outline-none"
                    >
                      <option value="">–</option>
                      {exercise.ads.map((ad) => (
                        <option key={ad.key} value={ad.key}>
                          {ad.key}
                        </option>
                      ))}
                      <option value="X">X (keine)</option>
                    </select>
                  </div>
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
                    <span>
                      <strong>
                        {isCorrect
                          ? `Richtig (${sit.correctAd})`
                          : `Falsch (Lösung: ${sit.correctAd})`}
                      </strong>{' '}
                      — {sit.explanation}
                    </span>
                  </div>
                )}
              </div>
            );
          })}
        </section>

        {/* Right: 12 Classified Ads */}
        <section aria-label="Anzeigen A bis L" className="space-y-3 lg:col-span-6">
          <div className="flex items-baseline justify-between">
            <h2 className="font-display text-base font-bold text-slate-900">
              Anzeigen (A–L)
            </h2>
            <span className="text-xs text-slate-500">
              Hinweis: „X“ wählen, wenn keine Anzeige passt
            </span>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {exercise.ads.map((ad) => (
              <article
                key={ad.key}
                className="rounded-xl border border-slate-200 bg-white p-4"
              >
                <div className="flex items-baseline gap-2">
                  <span className="font-mono text-sm font-bold text-[#C81E1E]">
                    {ad.key}
                  </span>
                  <h3 className="font-display text-sm font-bold text-slate-900">
                    {ad.headline}
                  </h3>
                </div>
                <p className="mt-2 whitespace-pre-line text-xs leading-relaxed text-slate-600">
                  {ad.body}
                </p>
              </article>
            ))}
          </div>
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
