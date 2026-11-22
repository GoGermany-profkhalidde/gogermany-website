import { Check, Eraser, X } from 'lucide-react';
import { Fragment, useMemo, useState } from 'react';
import type { Sprachbausteine2Exercise } from '../../types/exam';
import { gradeAnswerMap, type GradingResult } from '../../utils/examLogic';
import { randomizeSprachbausteine2 } from '../../utils/exerciseVariants';
import { ExerciseShell, GradingActions } from './ExerciseShell';

interface Sprachbausteine2ViewProps {
  exercise: Sprachbausteine2Exercise;
  variantNotice?: string | null;
  onNextVariant?: () => void;
  onComplete: (score: number, maxScore: number) => void;
  onBackToCatalog: () => void;
  onBackToHome: () => void;
}

export function Sprachbausteine2View({
  exercise: rawExercise,
  variantNotice,
  onNextVariant,
  onComplete,
  onBackToCatalog,
  onBackToHome,
}: Sprachbausteine2ViewProps) {
  const [shuffleVersion, setShuffleVersion] = useState(0);
  const exercise = useMemo(
    () => randomizeSprachbausteine2(rawExercise),
    [rawExercise, shuffleVersion]
  );

  const gapNumbers = Object.keys(exercise.solutions)
    .map(Number)
    .sort((a, b) => a - b);

  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [activeGap, setActiveGap] = useState<number>(gapNumbers[0] ?? 1);
  const [result, setResult] = useState<GradingResult | null>(null);

  const usedWords = new Set(Object.values(answers).map((w) => w.toLowerCase()));

  const assignWordToGap = (gapNum: number, word: string) => {
    const nextAnswers = { ...answers };
    // Remove word from another gap if already assigned so each word is used once cleanly
    for (const key of Object.keys(nextAnswers).map(Number)) {
      if (nextAnswers[key].toLowerCase() === word.toLowerCase()) {
        delete nextAnswers[key];
      }
    }
    nextAnswers[gapNum] = word;
    setAnswers(nextAnswers);
    if (result) setResult(null);

    // Advance activeGap to next empty gap
    const nextEmpty = gapNumbers.find((n) => n > gapNum && !nextAnswers[n]) ??
      gapNumbers.find((n) => !nextAnswers[n]);
    if (nextEmpty !== undefined) {
      setActiveGap(nextEmpty);
    }
  };

  const clearGap = (gapNum: number) => {
    const nextAnswers = { ...answers };
    delete nextAnswers[gapNum];
    setAnswers(nextAnswers);
    setActiveGap(gapNum);
    if (result) setResult(null);
  };

  const handleCheck = () => {
    const graded = gradeAnswerMap(answers, exercise.solutions);
    setResult(graded);
    onComplete(graded.score, graded.maxScore);
  };

  const handleReset = () => {
    setAnswers({});
    setActiveGap(gapNumbers[0] ?? 1);
    setResult(null);
    setShuffleVersion((v) => v + 1);
  };

  const renderParagraph = (text: string) => {
    const parts = text.split(/(\{\{\d+\}\})/g);
    return parts.map((part, idx) => {
      const match = part.match(/^\{\{(\d+)\}\}$/);
      if (!match) return <Fragment key={idx}>{part}</Fragment>;

      const gapNum = Number(match[1]);
      const assignedWord = answers[gapNum];
      const isSelected = activeGap === gapNum;
      const isGraded = result !== null;
      const isCorrect = result?.details[gapNum] === true;

      return (
        <button
          key={idx}
          type="button"
          onClick={() => {
            if (assignedWord && isSelected) {
              clearGap(gapNum);
            } else {
              setActiveGap(gapNum);
            }
          }}
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            e.preventDefault();
            const droppedWord = e.dataTransfer.getData('text/plain');
            if (droppedWord) {
              assignWordToGap(gapNum, droppedWord);
            }
          }}
          aria-label={
            assignedWord
              ? `Lücke ${gapNum}: ${assignedWord}`
              : `Lücke ${gapNum}: leer`
          }
          className={`mx-1 inline-flex min-w-[5.5rem] items-center justify-center gap-1.5 rounded-lg border px-2.5 py-0.5 align-baseline text-sm font-semibold transition-all ${
            isGraded
              ? isCorrect
                ? 'border-emerald-400 bg-emerald-50 text-emerald-900'
                : 'border-rose-400 bg-rose-50 text-rose-900'
              : isSelected
              ? 'border-[#162647] bg-amber-50 text-[#162647] ring-2 ring-[#EAB308]/50'
              : assignedWord
              ? 'border-slate-300 bg-[#162647]/10 text-[#162647] hover:border-[#162647]'
              : 'border-dashed border-slate-400 bg-slate-50 text-[#162647] hover:border-[#162647]'
          }`}
        >
          <span className="font-mono text-xs opacity-70">{gapNum}</span>
          {assignedWord && <span>{assignedWord}</span>}
        </button>
      );
    });
  };

  return (
    <ExerciseShell
      level={exercise.level}
      categoryTitle="Sprachbausteine Teil 2"
      title={exercise.title}
      subtitle="Klicken Sie auf eine Lücke im Text (oder ziehen Sie ein Wort) und wählen Sie den passenden Ausdruck aus der Wortliste."
      variantNotice={variantNotice}
      onNextVariant={onNextVariant}
      nextVariantLabel="Neue Sprachbausteine"
      onBackToCatalog={onBackToCatalog}
      onBackToHome={onBackToHome}
    >
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left: Text with interactive gaps */}
        <article className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 lg:col-span-8">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3 text-xs text-slate-500">
            <span>
              Aktive Lücke:{' '}
              <strong className="font-mono text-[#C81E1E]">Nr. {activeGap}</strong>
            </span>
            {answers[activeGap] && (
              <button
                type="button"
                onClick={() => clearGap(activeGap)}
                className="inline-flex items-center gap-1 font-medium text-slate-600 hover:text-rose-700"
              >
                <Eraser className="h-3.5 w-3.5" aria-hidden="true" />
                Lücke {activeGap} leeren
              </button>
            )}
          </div>

          <div className="space-y-4 text-[15px] leading-8 text-slate-800">
            {exercise.paragraphs.map((p, idx) => (
              <p key={idx}>{renderParagraph(p)}</p>
            ))}
          </div>

          {result && (
            <div className="mt-8 border-t border-slate-200 pt-6">
              <h2 className="font-display text-base font-bold text-slate-900">
                Auswertung &amp; Erklärungen
              </h2>
              <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {gapNumbers.map((num) => {
                  const isCorrect = result.details[num] === true;
                  return (
                    <div
                      key={num}
                      className={`flex items-start gap-2 rounded-xl border p-3 text-xs ${
                        isCorrect
                          ? 'border-emerald-200 bg-emerald-50 text-emerald-950'
                          : 'border-rose-200 bg-rose-50 text-rose-950'
                      }`}
                    >
                      {isCorrect ? (
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" aria-hidden="true" />
                      ) : (
                        <X className="mt-0.5 h-4 w-4 shrink-0 text-rose-700" aria-hidden="true" />
                      )}
                      <div>
                        <p className="font-semibold">
                          Lücke {num}: {exercise.solutions[num]}
                          {!isCorrect && answers[num] && (
                            <span className="ml-1.5 font-normal opacity-80">
                              (Ihre Wahl: {answers[num]})
                            </span>
                          )}
                        </p>
                        <p className="mt-0.5 opacity-90">
                          {exercise.explanations[num]}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </article>

        {/* Right: Word Bank matching deuropa.app */}
        <aside
          aria-label="Wortliste"
          className="rounded-2xl border border-slate-200 bg-white p-5 lg:col-span-4 lg:sticky lg:top-20 lg:self-start"
        >
          <div className="flex items-baseline justify-between border-b border-slate-100 pb-3">
            <h2 className="font-display text-base font-bold text-slate-900">
              Wortliste
            </h2>
            <span className="font-mono text-xs text-slate-500 tabular-nums">
              {Object.keys(answers).length} / {gapNumbers.length} belegt
            </span>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2 lg:grid-cols-1">
            {exercise.wordBank.map((word) => {
              const isUsed = usedWords.has(word.toLowerCase());
              return (
                <button
                  key={word}
                  type="button"
                  draggable
                  onDragStart={(e) => e.dataTransfer.setData('text/plain', word)}
                  onClick={() => assignWordToGap(activeGap, word)}
                  className={`flex items-center justify-between rounded-xl border px-4 py-2.5 text-sm font-medium transition-colors ${
                    isUsed
                      ? 'border-amber-300 bg-amber-50/70 text-[#162647]'
                      : 'border-slate-200 bg-slate-100/80 text-slate-800 hover:border-[#162647]/60 hover:bg-slate-100'
                  }`}
                >
                  <span>{word}</span>
                  {isUsed && (
                    <span className="text-[11px] font-semibold text-[#C81E1E]">
                      verwendet
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </aside>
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
