import { useMemo, useState } from 'react';
import type { Lesen2Exercise } from '../../types/exam';
import { gradeAnswerMap, type GradingResult } from '../../utils/examLogic';
import { randomizeLesen2 } from '../../utils/exerciseVariants';
import {
  resolveExamTaskFeedback,
  type ExamEvidenceAnchor,
  type ResolvedExamExplanation,
} from '../../utils/examEvidenceEngine';
import {
  EvidenceHighlightedText,
  useEvidenceScrollFlash,
} from '../examEvidence/EvidenceHighlightedText';
import { EvidenceExplanationBox } from '../examEvidence/EvidenceExplanationBox';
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
  const { activeAnchorId, jumpToEvidence, clearFlash } = useEvidenceScrollFlash();

  const fullText = useMemo(() => exercise.paragraphs.join('\n\n'), [exercise.paragraphs]);

  const { feedbackByNumber, evidenceAnchors } = useMemo(() => {
    const fbMap = new Map<number, ResolvedExamExplanation>();
    const anchors: ExamEvidenceAnchor[] = [];
    if (!result) return { feedbackByNumber: fbMap, evidenceAnchors: anchors };

    for (const q of exercise.questions) {
      const correctOpt = q.options.find((o) => o.key === q.correct);
      const fb = resolveExamTaskFeedback({
        kind: 'lesen-2',
        taskNumber: q.number,
        correctAnswerLabel: `${q.correct.toUpperCase()}) ${correctOpt?.text ?? ''}`,
        correctAnswerText: correctOpt?.text ?? '',
        promptText: q.prompt,
        sourceText: fullText,
        authoredExplanationDe: q.explanation,
        anchorIdPrefix: `l2-${exercise.id}`,
      });
      fbMap.set(q.number, fb);
      if (fb.evidenceQuote && fb.anchorId) {
        anchors.push({
          taskNumber: q.number,
          badgeLabel: `Aufgabe ${q.number}`,
          quote: fb.evidenceQuote,
          anchorId: fb.anchorId,
          isCorrect: result.details[q.number] === true,
        });
      }
    }
    return { feedbackByNumber: fbMap, evidenceAnchors: anchors };
  }, [exercise.id, exercise.questions, fullText, result]);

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
    clearFlash();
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
        <article className="rounded-2xl border border-slate-200 border-l-4 border-l-[#25509A] bg-white p-6 sm:p-8 shadow-sm lg:col-span-7">
          <h2 className="font-display text-lg font-bold text-[#162647]">Lesetext</h2>
          <div className="mt-4 space-y-4 text-[15px] leading-relaxed text-slate-800">
            {exercise.paragraphs.map((p, idx) => (
              <p key={idx}>
                <EvidenceHighlightedText
                  text={p}
                  anchors={result ? evidenceAnchors : []}
                  activeAnchorId={activeAnchorId}
                  keyPrefix={`l2-p-${idx}`}
                />
              </p>
            ))}
          </div>
        </article>

        {/* Questions */}
        <section aria-label="Verständnisfragen" className="space-y-4 lg:col-span-5">
          {exercise.questions.map((q) => {
            const isGraded = result !== null;
            const isCorrect = result?.details[q.number] === true;
            const chosen = answers[q.number];
            const feedback = feedbackByNumber.get(q.number);

            return (
              <div
                key={q.number}
                role="radiogroup"
                aria-labelledby={`lesen2-q-${q.number}`}
                className={`rounded-2xl border border-l-4 bg-white p-5 shadow-sm ${
                  isGraded
                    ? isCorrect
                      ? 'border-emerald-300 border-l-emerald-500'
                      : 'border-rose-300 border-l-rose-500'
                    : 'border-slate-200 border-l-[#25509A]'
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
                            if (result) {
                              setResult(null);
                              clearFlash();
                            }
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

                {isGraded && feedback && (
                  <EvidenceExplanationBox
                    feedback={feedback}
                    isCorrect={isCorrect}
                    onShowInText={(anchorId) => jumpToEvidence(anchorId)}
                  />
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
