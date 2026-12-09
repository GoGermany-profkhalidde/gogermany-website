import { Eraser } from 'lucide-react';
import { Fragment, useMemo, useState } from 'react';
import type { Sprachbausteine2Exercise } from '../../types/exam';
import { resolveExamTaskFeedback } from '../../utils/examEvidenceEngine';
import { gradeAnswerMap, type GradingResult } from '../../utils/examLogic';
import { randomizeSprachbausteine2 } from '../../utils/exerciseVariants';
import {
  applyBankOptionClick,
  applyOptionDrop,
  applySlotClick,
  clearSlotSelection,
  createDropSelectionState,
  getOptionUsageSlots,
  type DropSelectionState,
} from '../../utils/interactiveDropLogic';
import { EvidenceExplanationBox } from '../examEvidence/EvidenceExplanationBox';
import { DraggableBankOption } from '../shared/UnifiedExerciseFrame';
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

  const gapNumbers = useMemo(
    () =>
      Object.keys(exercise.solutions)
        .map(Number)
        .sort((a, b) => a - b),
    [exercise.solutions]
  );

  const [dropState, setDropState] = useState<DropSelectionState>(() => ({
    ...createDropSelectionState(),
    activeSlotKey: gapNumbers[0] !== undefined ? String(gapNumbers[0]) : null,
  }));
  const [result, setResult] = useState<GradingResult | null>(null);

  const isGraded = result !== null;

  const advanceToNextEmpty = (
    nextState: DropSelectionState,
    currentGapNum?: number
  ): DropSelectionState => {
    if (nextState.activeSlotKey !== null || nextState.pendingOptionKey !== null) {
      return nextState;
    }
    const nextEmpty =
      (currentGapNum !== undefined
        ? gapNumbers.find((n) => n > currentGapNum && !nextState.assignments[String(n)])
        : undefined) ?? gapNumbers.find((n) => !nextState.assignments[String(n)]);
    return {
      ...nextState,
      activeSlotKey: nextEmpty !== undefined ? String(nextEmpty) : null,
    };
  };

  const handleDropWord = (gapNum: number, word: string) => {
    setDropState((prev) =>
      advanceToNextEmpty(applyOptionDrop(prev, String(gapNum), word), gapNum)
    );
    if (result) setResult(null);
  };

  const handleGapClick = (gapNum: number) => {
    if (isGraded) return;
    setDropState((prev) =>
      advanceToNextEmpty(applySlotClick(prev, String(gapNum)), gapNum)
    );
    if (result) setResult(null);
  };

  const handleClearGap = (gapNum: number) => {
    if (isGraded) return;
    setDropState((prev) => clearSlotSelection(prev, String(gapNum)));
    if (result) setResult(null);
  };

  const handleWordBankClick = (word: string) => {
    if (isGraded) return;
    setDropState((prev) => {
      const targetNum = prev.activeSlotKey ? Number(prev.activeSlotKey) : undefined;
      const next = applyBankOptionClick(prev, word);
      if (targetNum !== undefined && next.assignments[String(targetNum)] === word) {
        return advanceToNextEmpty(next, targetNum);
      }
      return next;
    });
    if (result) setResult(null);
  };

  const handleCheck = () => {
    const numericAnswers: Record<number, string> = {};
    for (const num of gapNumbers) {
      const val = dropState.assignments[String(num)];
      if (val) numericAnswers[num] = val;
    }
    const graded = gradeAnswerMap(numericAnswers, exercise.solutions);
    setResult(graded);
    onComplete(graded.score, graded.maxScore);
  };

  const handleReset = () => {
    setDropState({
      ...createDropSelectionState(),
      activeSlotKey: gapNumbers[0] !== undefined ? String(gapNumbers[0]) : null,
    });
    setResult(null);
    setShuffleVersion((v) => v + 1);
  };

  const activeGapNum = dropState.activeSlotKey ? Number(dropState.activeSlotKey) : null;
  const fullClozeText = useMemo(() => exercise.paragraphs.join('\n'), [exercise.paragraphs]);

  const renderParagraph = (text: string) => {
    const parts = text.split(/(\{\{\d+\}\})/g);
    return parts.map((part, idx) => {
      const match = part.match(/^\{\{(\d+)\}\}$/);
      if (!match) return <Fragment key={idx}>{part}</Fragment>;

      const gapNum = Number(match[1]);
      const slotKey = String(gapNum);
      const assignedWord = dropState.assignments[slotKey];
      const isSelected = dropState.activeSlotKey === slotKey;
      const hasPending = dropState.pendingOptionKey !== null;
      const isCorrect = result?.details[gapNum] === true;

      return (
        <button
          key={idx}
          type="button"
          disabled={isGraded}
          data-testid={`sb2-gap-${gapNum}`}
          onClick={() => handleGapClick(gapNum)}
          onDragOver={(e) => {
            if (!isGraded) e.preventDefault();
          }}
          onDrop={(e) => {
            if (isGraded) return;
            e.preventDefault();
            const droppedWord = e.dataTransfer.getData('text/plain');
            if (droppedWord) {
              handleDropWord(gapNum, droppedWord);
            }
          }}
          aria-label={
            assignedWord
              ? `Lücke ${gapNum}: ${assignedWord}`
              : `Lücke ${gapNum}: Antwort hier ablegen`
          }
          className={`mx-1 inline-flex min-w-[6rem] items-center justify-center gap-1.5 rounded-lg border-2 px-2.5 py-0.5 align-baseline text-sm font-bold transition-all cursor-pointer disabled:cursor-default ${
            isGraded
              ? isCorrect
                ? 'border-emerald-500 bg-emerald-50 text-emerald-900'
                : 'border-rose-500 bg-rose-50 text-rose-900'
              : isSelected
                ? 'border-dashed border-[#1E3A6D] bg-blue-50 text-[#162647] ring-2 ring-[#1E3A6D]/25'
                : hasPending && !assignedWord
                  ? 'border-dashed border-amber-500 bg-amber-50/70 text-amber-950'
                  : assignedWord
                    ? 'border-[#1E3A6D] bg-[#EFF6FF] text-[#162647] hover:bg-blue-100/70'
                    : 'border-dashed border-slate-300 bg-[#F8FAFC] text-slate-500 hover:border-[#25509A]'
          }`}
        >
          <span className="font-mono text-xs opacity-70">{gapNum}</span>
          <span>{assignedWord ?? 'ablegen'}</span>
        </button>
      );
    });
  };

  return (
    <ExerciseShell
      level={exercise.level}
      categoryTitle="Sprachbausteine Teil 2"
      title={exercise.title}
      subtitle="Ziehen Sie einen Baustein rechts in eine Lücke oder tippen Sie erst den Baustein (bzw. die Lücke) an."
      variantNotice={variantNotice}
      onNextVariant={onNextVariant}
      nextVariantLabel="Neue Sprachbausteine"
      onBackToCatalog={onBackToCatalog}
      onBackToHome={onBackToHome}
    >
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
        {/* Left: Text with interactive gaps + left accent stripe */}
        <article className="rounded-2xl border border-slate-200/90 border-l-4 border-l-[#25509A] bg-white p-6 sm:p-8 shadow-xs lg:col-span-8">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3 text-xs text-slate-500">
            <span>
              {dropState.pendingOptionKey ? (
                <>
                  Ausgewähltes Wort:{' '}
                  <strong className="text-[#1E3A6D]">„{dropState.pendingOptionKey}“</strong> — jetzt Lücke anklicken
                </>
              ) : activeGapNum !== null ? (
                <>
                  Aktive Lücke:{' '}
                  <strong className="font-mono text-[#1E3A6D]">Nr. {activeGapNum}</strong>
                </>
              ) : (
                'Wort rechts ziehen oder eine Lücke anklicken'
              )}
            </span>
            {activeGapNum !== null && dropState.assignments[String(activeGapNum)] && !isGraded && (
              <button
                type="button"
                onClick={() => handleClearGap(activeGapNum)}
                className="inline-flex items-center gap-1 font-bold text-slate-600 hover:text-rose-700 cursor-pointer"
              >
                <Eraser className="h-3.5 w-3.5" aria-hidden="true" />
                Lücke {activeGapNum} leeren
              </button>
            )}
          </div>

          <div className="space-y-4 text-[15px] leading-8 text-slate-800">
            {exercise.paragraphs.map((p, idx) => (
              <p key={idx}>{renderParagraph(p)}</p>
            ))}
          </div>

          {result && (
            <div className="mt-8 border-t border-slate-200 pt-6 space-y-3">
              <h2 className="font-display text-base font-extrabold text-[#162647]">
                Auswertung &amp; zweisprachige Erklärungen (DE + AR)
              </h2>
              <div className="grid grid-cols-1 gap-3">
                {gapNumbers.map((num) => {
                  const isCorrect = result.details[num] === true;
                  const chosen = dropState.assignments[String(num)];
                  const feedback = resolveExamTaskFeedback({
                    kind: 'sprachbausteine-2',
                    taskNumber: num,
                    gapNumber: num,
                    correctAnswerLabel: `Lücke ${num}: ${exercise.solutions[num]}${
                      !isCorrect && chosen ? ` (Ihre Wahl: ${chosen})` : ''
                    }`,
                    correctAnswerText: exercise.solutions[num],
                    sourceText: fullClozeText,
                    authoredExplanationDe: exercise.explanations[num],
                    otherOptions: exercise.wordBank,
                  });

                  return (
                    <div
                      key={num}
                      className={`rounded-2xl border border-slate-200/90 border-l-4 bg-white p-3.5 ${
                        isCorrect ? 'border-l-emerald-500' : 'border-l-rose-500'
                      }`}
                    >
                      <EvidenceExplanationBox
                        feedback={feedback}
                        isCorrect={isCorrect}
                      />
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </article>

        {/* Right sticky column: Unified DraggableBankOption Word Bank */}
        <aside
          aria-label="Wortliste"
          className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs lg:col-span-4 lg:sticky lg:top-20 lg:max-h-[calc(100vh-110px)] lg:overflow-y-auto"
        >
          <div className="flex items-baseline justify-between border-b border-slate-100 pb-3">
            <h2 className="font-display text-base font-extrabold text-[#162647]">
              Wortliste
            </h2>
            <span className="font-mono text-xs font-bold text-slate-500 tabular-nums">
              {Object.keys(dropState.assignments).length} / {gapNumbers.length} belegt
            </span>
          </div>

          <div className="mt-4 space-y-2">
            {exercise.wordBank.map((word, idx) => {
              const usedSlots = getOptionUsageSlots(dropState.assignments, word);
              const usedLabel =
                usedSlots.length > 0 ? `Lücke ${usedSlots.join(', ')}` : null;
              const letter = String.fromCharCode(97 + idx);

              return (
                <DraggableBankOption
                  key={word}
                  optionKey={word}
                  label={`${letter}) ${word}`}
                  usedInLabel={usedLabel}
                  isPending={dropState.pendingOptionKey === word}
                  isEvaluated={isGraded}
                  compact
                  onClick={() => handleWordBankClick(word)}
                />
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
