import { Fragment, useMemo, useState } from 'react';
import type { Sprachbausteine1Exercise } from '../../types/exam';
import { gradeAnswerMap, type GradingResult } from '../../utils/examLogic';
import { randomizeSprachbausteine1 } from '../../utils/exerciseVariants';
import { resolveExamTaskFeedback } from '../../utils/examEvidenceEngine';
import { EvidenceExplanationBox } from '../examEvidence/EvidenceExplanationBox';
import { ExerciseShell, GradingActions } from './ExerciseShell';

interface Sprachbausteine1ViewProps {
  exercise: Sprachbausteine1Exercise;
  variantNotice?: string | null;
  onNextVariant?: () => void;
  onComplete: (score: number, maxScore: number) => void;
  onBackToCatalog: () => void;
  onBackToHome: () => void;
}

export function Sprachbausteine1View({
  exercise: rawExercise,
  variantNotice,
  onNextVariant,
  onComplete,
  onBackToCatalog,
  onBackToHome,
}: Sprachbausteine1ViewProps) {
  const [shuffleVersion, setShuffleVersion] = useState(0);
  const exercise = useMemo(
    () => randomizeSprachbausteine1(rawExercise),
    [rawExercise, shuffleVersion]
  );

  const [answers, setAnswers] = useState<Record<number, 'a' | 'b' | 'c'>>({});
  const [result, setResult] = useState<GradingResult | null>(null);

  const gapByNumber = new Map(exercise.gaps.map((g) => [g.number, g]));
  const fullClozeText = useMemo(
    () => [exercise.salutation, ...exercise.paragraphs, exercise.closing].join('\n\n'),
    [exercise.closing, exercise.paragraphs, exercise.salutation]
  );

  const handleCheck = () => {
    const correctMap: Record<number, 'a' | 'b' | 'c'> = {};
    for (const g of exercise.gaps) {
      correctMap[g.number] = g.correct;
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

  const renderParagraphWithGaps = (text: string) => {
    const parts = text.split(/(\{\{\d+\}\})/g);
    return parts.map((part, idx) => {
      const match = part.match(/^\{\{(\d+)\}\}$/);
      if (!match) return <Fragment key={idx}>{part}</Fragment>;

      const num = Number(match[1]);
      const gap = gapByNumber.get(num);
      if (!gap) return <Fragment key={idx}>{part}</Fragment>;

      const selectedKey = answers[num];
      const selectedOption = gap.options.find((o) => o.key === selectedKey);
      const isGraded = result !== null;
      const isCorrect = result?.details[num] === true;

      return (
        <span
          key={idx}
          className={`mx-1 inline-flex items-center gap-1.5 rounded-lg border px-2 py-0.5 align-baseline font-mono text-xs font-semibold ${
            isGraded
              ? isCorrect
                ? 'border-emerald-400 bg-emerald-50 text-emerald-900'
                : 'border-rose-400 bg-rose-50 text-rose-900'
              : selectedOption
              ? 'border-[#162647]/60 bg-[#162647]/10 text-[#162647]'
              : 'border-dashed border-slate-400 bg-slate-100 text-slate-600'
          }`}
        >
          <span>{num}</span>
          {selectedOption && <span>· {selectedOption.text}</span>}
        </span>
      );
    });
  };

  return (
    <ExerciseShell
      level={exercise.level}
      categoryTitle="Sprachbausteine Teil 1"
      title={exercise.title}
      subtitle="Lesen Sie den Text und entscheiden Sie, welches Wort (a, b oder c) jeweils in die Lücke passt."
      variantNotice={variantNotice}
      onNextVariant={onNextVariant}
      nextVariantLabel="Neue Sprachbausteine"
      onBackToCatalog={onBackToCatalog}
      onBackToHome={onBackToHome}
    >
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Letter / Email Text */}
        <article className="rounded-2xl border border-slate-200 border-l-4 border-l-[#25509A] bg-white p-6 sm:p-8 shadow-sm lg:col-span-7">
          <p className="font-medium text-slate-900">{exercise.salutation}</p>
          <div className="mt-4 space-y-4 text-[15px] leading-relaxed text-slate-800">
            {exercise.paragraphs.map((p, idx) => (
              <p key={idx}>{renderParagraphWithGaps(p)}</p>
            ))}
          </div>
          <p className="mt-6 whitespace-pre-line font-medium text-slate-900">
            {exercise.closing}
          </p>
        </article>

        {/* Gap Choices */}
        <section aria-label="Lückenauswahl" className="space-y-3 lg:col-span-5">
          {exercise.gaps.map((gap) => {
            const isGraded = result !== null;
            const isCorrect = result?.details[gap.number] === true;
            const correctOpt = gap.options.find((o) => o.key === gap.correct);
            const feedback = isGraded
              ? resolveExamTaskFeedback({
                  kind: 'sprachbausteine-1',
                  taskNumber: gap.number,
                  gapNumber: gap.number,
                  correctAnswerLabel: `${gap.correct.toUpperCase()}) ${correctOpt?.text ?? ''}`,
                  correctAnswerText: correctOpt?.text ?? '',
                  otherOptions: gap.options
                    .filter((o) => o.key !== gap.correct)
                    .map((o) => o.text),
                  sourceText: fullClozeText,
                  authoredExplanationDe: gap.explanation,
                  anchorIdPrefix: `sb1-${exercise.id}`,
                })
              : null;

            return (
              <div
                key={gap.number}
                role="group"
                aria-labelledby={`sb1-gap-${gap.number}`}
                className={`rounded-2xl border border-l-4 bg-white p-4 shadow-sm ${
                  isGraded
                    ? isCorrect
                      ? 'border-emerald-300 border-l-emerald-500'
                      : 'border-rose-300 border-l-rose-500'
                    : 'border-slate-200 border-l-[#25509A]'
                }`}
              >
                <div className="flex items-center justify-between gap-4">
                  <span
                    id={`sb1-gap-${gap.number}`}
                    className="font-mono text-xs font-bold text-[#162647]"
                  >
                    Lücke {gap.number}
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {gap.options.map((opt) => {
                      const active = answers[gap.number] === opt.key;
                      const showRight = isGraded && opt.key === gap.correct;
                      const showWrong = isGraded && active && opt.key !== gap.correct;
                      return (
                        <button
                          key={opt.key}
                          type="button"
                          onClick={() => {
                            setAnswers((prev) => ({
                              ...prev,
                              [gap.number]: opt.key,
                            }));
                            if (result) setResult(null);
                          }}
                          className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                            showRight
                              ? 'border-emerald-500 bg-emerald-50 text-emerald-900'
                              : showWrong
                              ? 'border-rose-500 bg-rose-50 text-rose-900'
                              : active
                              ? 'border-[#162647] bg-[#162647] text-white'
                              : 'border-slate-200 bg-slate-50 text-slate-800 hover:border-[#162647]/50 hover:bg-amber-50/50'
                          }`}
                        >
                          {opt.key}) {opt.text}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {isGraded && feedback && (
                  <EvidenceExplanationBox feedback={feedback} isCorrect={isCorrect} />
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
        nextVariantLabel="Neue Sprachbausteine"
        onBackToCatalog={onBackToCatalog}
      />
    </ExerciseShell>
  );
}
