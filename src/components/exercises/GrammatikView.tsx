import { BookOpen, CheckCircle2, XCircle } from 'lucide-react';
import { useState } from 'react';
import type { GrammatikExercise } from '../../types/exam';
import { gradeAnswerMap, type GradingResult } from '../../utils/examLogic';
import { resolveExamTaskFeedback } from '../../utils/examEvidenceEngine';
import { EvidenceExplanationBox } from '../examEvidence/EvidenceExplanationBox';
import { ExerciseShell, GradingActions } from './ExerciseShell';

interface GrammatikViewProps {
  exercise: GrammatikExercise;
  onComplete: (score: number, maxScore: number) => void;
  onBackToCatalog: () => void;
  onBackToHome: () => void;
}

export function GrammatikView({
  exercise,
  onComplete,
  onBackToCatalog,
  onBackToHome,
}: GrammatikViewProps) {
  const [answers, setAnswers] = useState<Record<number, 'a' | 'b' | 'c' | 'd'>>({});
  const [result, setResult] = useState<GradingResult | null>(null);

  const correctMap = Object.fromEntries(
    exercise.questions.map((q) => [q.number, q.correct])
  ) as Record<number, 'a' | 'b' | 'c' | 'd'>;

  const handleSelect = (qNum: number, key: 'a' | 'b' | 'c' | 'd') => {
    setAnswers((prev) => ({ ...prev, [qNum]: key }));
    if (result) setResult(null);
  };

  const handleCheck = () => {
    const res = gradeAnswerMap(answers, correctMap);
    setResult(res);
    onComplete(res.score, res.maxScore);
  };

  const handleReset = () => {
    setAnswers({});
    setResult(null);
  };

  return (
    <ExerciseShell
      level={exercise.level}
      categoryTitle="Grammatik"
      title={exercise.title}
      subtitle={`${exercise.topic} · ${exercise.questions.length} Prüfungsfragen mit Regelübersicht`}
      onBackToCatalog={onBackToCatalog}
      onBackToHome={onBackToHome}
    >
      {/* Grammar Rule Summary */}
      <section
        aria-label="Grammatikregel im Überblick"
        className="mb-6 rounded-2xl border border-slate-200 border-l-4 border-l-[#25509A] bg-white p-6 shadow-sm"
      >
        <div className="flex items-center gap-2.5">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#162647] text-[#FBBF24]">
            <BookOpen className="h-4 w-4" aria-hidden="true" />
          </span>
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#C81E1E]">
              Kurzregel · Niveau {exercise.level}
            </p>
            <h2 className="font-display text-base font-bold text-[#162647]">
              {exercise.topic}
            </h2>
          </div>
        </div>

        <p className="mt-3 text-sm leading-relaxed text-slate-700">
          {exercise.ruleSummary}
        </p>

        <ul className="mt-3 grid grid-cols-1 gap-2 md:grid-cols-2">
          {exercise.rulePoints.map((pt, idx) => (
            <li
              key={idx}
              className="rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs leading-relaxed text-slate-800"
            >
              {pt}
            </li>
          ))}
        </ul>
      </section>

      {/* Questions List */}
      <div className="space-y-4">
        {exercise.questions.map((q) => {
          const chosen = answers[q.number];
          const isEvaluated = result !== null;
          const isCorrect = isEvaluated && result.details[q.number];
          const correctOpt = q.options.find((o) => o.key === q.correct);
          const feedback = isEvaluated
            ? resolveExamTaskFeedback({
                kind: 'sprachbausteine-1',
                taskNumber: q.number,
                correctAnswerLabel: `${q.correct.toUpperCase()}) ${correctOpt?.text ?? ''}`,
                correctAnswerText: correctOpt?.text ?? '',
                otherOptions: q.options
                  .filter((o) => o.key !== q.correct)
                  .map((o) => o.text),
                promptText: q.prompt,
                authoredExplanationDe: q.explanation,
                anchorIdPrefix: `gram-${exercise.id}`,
              })
            : null;

          return (
            <section
              key={q.number}
              aria-label={`Aufgabe ${q.number}`}
              className={`rounded-2xl border border-l-4 bg-white p-5 shadow-sm transition-colors ${
                isEvaluated
                  ? isCorrect
                    ? 'border-emerald-300 border-l-emerald-500'
                    : 'border-rose-300 border-l-rose-500'
                  : 'border-slate-200 border-l-[#25509A]'
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <p className="text-[15px] font-semibold leading-snug text-slate-900">
                  <span className="mr-2 font-mono text-xs font-bold text-[#C81E1E] tabular-nums">
                    {String(q.number).padStart(2, '0')}.
                  </span>
                  {q.prompt}
                </p>
                {isEvaluated &&
                  (isCorrect ? (
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700"
                      aria-hidden="true"
                    />
                  ) : (
                    <XCircle
                      className="mt-0.5 h-5 w-5 shrink-0 text-rose-700"
                      aria-hidden="true"
                    />
                  ))}
              </div>

              <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {q.options.map((opt) => {
                  const selected = chosen === opt.key;
                  const optCorrect = isEvaluated && q.correct === opt.key;
                  const optWrongSelected = isEvaluated && selected && q.correct !== opt.key;

                  let styleClass =
                    'border-slate-200 bg-slate-50/70 text-slate-800 hover:border-[#162647] hover:bg-white';
                  if (optCorrect) {
                    styleClass =
                      'border-emerald-400 bg-emerald-50 font-semibold text-emerald-950';
                  } else if (optWrongSelected) {
                    styleClass = 'border-rose-400 bg-rose-50 text-rose-950';
                  } else if (selected) {
                    styleClass = 'border-[#162647] bg-[#162647] text-white';
                  }

                  return (
                    <button
                      key={opt.key}
                      type="button"
                      onClick={() => handleSelect(q.number, opt.key)}
                      aria-pressed={selected}
                      className={`flex items-center gap-3 rounded-lg border px-4 py-2.5 text-left text-sm transition-colors focus-visible:outline-2 focus-visible:outline-[#162647] ${styleClass}`}
                    >
                      <span
                        className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md font-mono text-xs font-bold uppercase ${
                          selected && !isEvaluated
                            ? 'bg-white/20 text-white'
                            : 'bg-white text-[#162647] border border-slate-200'
                        }`}
                      >
                        {opt.key}
                      </span>
                      <span>{opt.text}</span>
                    </button>
                  );
                })}
              </div>

              {isEvaluated && feedback && (
                <EvidenceExplanationBox feedback={feedback} isCorrect={isCorrect} />
              )}
            </section>
          );
        })}
      </div>

      <GradingActions
        result={result}
        onCheck={handleCheck}
        onReset={handleReset}
        onBackToCatalog={onBackToCatalog}
      />
    </ExerciseShell>
  );
}
