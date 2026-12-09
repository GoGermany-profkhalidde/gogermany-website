import { useMemo, useState } from 'react';
import type { Lesen3Exercise } from '../../types/exam';
import { resolveExamTaskFeedback } from '../../utils/examEvidenceEngine';
import { gradeAnswerMap, type GradingResult } from '../../utils/examLogic';
import { randomizeLesen3 } from '../../utils/exerciseVariants';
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
import {
  DraggableBankOption,
  DropZoneSlot,
} from '../shared/UnifiedExerciseFrame';
import { ExerciseShell, GradingActions } from './ExerciseShell';

interface LesenTeil3ViewProps {
  exercise: Lesen3Exercise;
  variantNotice?: string | null;
  onNextVariant?: () => void;
  onComplete: (score: number, maxScore: number) => void;
  onBackToCatalog: () => void;
  onBackToHome: () => void;
}

const REPEATABLE_NO_MATCH_KEYS = ['X'] as const;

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

  const [dropState, setDropState] = useState<DropSelectionState>(() =>
    createDropSelectionState()
  );
  const [result, setResult] = useState<GradingResult | null>(null);

  const adLabelMap = useMemo(() => {
    const map: Record<string, string> = {
      X: 'Keine Anzeige passt (X)',
    };
    for (const ad of exercise.ads) {
      map[ad.key] = ad.headline;
    }
    return map;
  }, [exercise.ads]);

  const handleCheck = () => {
    const numericAnswers: Record<number, string> = {};
    const correctMap: Record<number, string> = {};
    for (const s of exercise.situations) {
      correctMap[s.number] = s.correctAd;
      const chosen = dropState.assignments[String(s.number)];
      if (chosen) {
        numericAnswers[s.number] = chosen;
      }
    }
    const graded = gradeAnswerMap(numericAnswers, correctMap);
    setResult(graded);
    onComplete(graded.score, graded.maxScore);
  };

  const handleReset = () => {
    setDropState(createDropSelectionState());
    setResult(null);
    setShuffleVersion((v) => v + 1);
  };

  const isGraded = result !== null;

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
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
        {/* Left: 10 Situations with top "Antwort hier ablegen" dropzones */}
        <section aria-label="Situationen 1 bis 10" className="space-y-4 lg:col-span-7">
          <div className="flex items-baseline justify-between">
            <h2 className="font-display text-base font-extrabold text-[#162647]">
              Situationen (1–{exercise.situations.length})
            </h2>
            <span className="text-xs font-bold text-slate-500">
              Anzeige ziehen oder antippen
            </span>
          </div>

          {exercise.situations.map((sit) => {
            const slotKey = String(sit.number);
            const assignedKey = dropState.assignments[slotKey] ?? null;
            const isCorrect = result?.details[sit.number] === true;
            const matchingAd = exercise.ads.find((a) => a.key === sit.correctAd);

            const feedback = isGraded
              ? resolveExamTaskFeedback({
                  kind: 'lesen-3',
                  taskNumber: sit.number,
                  correctAnswerLabel: `${sit.correctAd}) ${adLabelMap[sit.correctAd] ?? ''}`,
                  correctAnswerText: matchingAd?.headline ?? 'Keine Anzeige passt',
                  promptText: sit.text,
                  sourceText: matchingAd
                    ? `${matchingAd.headline}. ${matchingAd.body}`
                    : '',
                  authoredExplanationDe: sit.explanation,
                  isNoMatchX: sit.correctAd.toUpperCase() === 'X',
                })
              : null;

            return (
              <div
                key={sit.number}
                className={`rounded-2xl border border-slate-200/90 border-l-4 bg-white p-4 sm:p-5 shadow-xs space-y-3 transition-colors ${
                  isGraded
                    ? isCorrect
                      ? 'border-l-emerald-500'
                      : 'border-l-rose-500'
                    : 'border-l-[#25509A]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-[#1E3A6D]">
                    Situation {sit.number}
                  </span>
                </div>

                <DropZoneSlot
                  slotKey={slotKey}
                  ariaLabel={`Antwortfeld für Situation ${sit.number}`}
                  assignedKey={assignedKey}
                  assignedLabel={assignedKey ? adLabelMap[assignedKey] : null}
                  isActiveSlot={dropState.activeSlotKey === slotKey}
                  hasPendingOption={dropState.pendingOptionKey !== null}
                  pendingOptionHint={dropState.pendingOptionKey}
                  isEvaluated={isGraded}
                  isCorrect={isCorrect}
                  correctKey={sit.correctAd}
                  correctLabel={adLabelMap[sit.correctAd]}
                  onDropOption={(optionKey) => {
                    setDropState((prev) =>
                      applyOptionDrop(prev, slotKey, optionKey, REPEATABLE_NO_MATCH_KEYS)
                    );
                    if (result) setResult(null);
                  }}
                  onClickSlot={() => {
                    setDropState((prev) =>
                      applySlotClick(prev, slotKey, REPEATABLE_NO_MATCH_KEYS)
                    );
                    if (result) setResult(null);
                  }}
                  onClearSlot={() => {
                    setDropState((prev) => clearSlotSelection(prev, slotKey));
                    if (result) setResult(null);
                  }}
                />

                <p className="text-sm leading-relaxed text-slate-800">{sit.text}</p>

                {isGraded && feedback && (
                  <EvidenceExplanationBox
                    feedback={feedback}
                    isCorrect={isCorrect}
                  />
                )}
              </div>
            );
          })}
        </section>

        {/* Right sticky column: Classified Ads (A–L) + X */}
        <aside
          aria-label="Anzeigen A bis L"
          className="rounded-2xl border border-slate-200/90 bg-white p-4 sm:p-5 shadow-xs lg:col-span-5 lg:sticky lg:top-20 lg:max-h-[calc(100vh-110px)] lg:overflow-y-auto space-y-3"
        >
          <div className="flex items-baseline justify-between gap-2 border-b border-slate-100 pb-3">
            <div>
              <h2 className="font-display text-base font-extrabold text-[#162647]">
                Anzeigen (A–L &amp; X)
              </h2>
              <p className="text-xs text-slate-500">
                Ziehen oder antippen · „X“ falls keine Anzeige passt
              </p>
            </div>
            <span className="font-mono text-xs font-bold text-slate-500 tabular-nums shrink-0">
              {Object.keys(dropState.assignments).length} / {exercise.situations.length}
            </span>
          </div>

          <div className="space-y-2.5">
            {exercise.ads.map((ad) => {
              const usedSlots = getOptionUsageSlots(dropState.assignments, ad.key);
              const usedLabel =
                usedSlots.length > 0 ? `Sit. ${usedSlots.join(', ')}` : null;

              return (
                <DraggableBankOption
                  key={ad.key}
                  optionKey={ad.key}
                  label={ad.headline}
                  subContent={
                    <p className="whitespace-pre-line text-xs font-normal leading-relaxed opacity-85">
                      {ad.body}
                    </p>
                  }
                  usedInLabel={usedLabel}
                  isPending={dropState.pendingOptionKey === ad.key}
                  isEvaluated={isGraded}
                  onClick={() => {
                    setDropState((prev) =>
                      applyBankOptionClick(prev, ad.key, REPEATABLE_NO_MATCH_KEYS)
                    );
                  }}
                />
              );
            })}

            {/* Repeatable option X (Keine Anzeige passt) */}
            {(() => {
              const usedX = getOptionUsageSlots(dropState.assignments, 'X');
              const usedLabel = usedX.length > 0 ? `Sit. ${usedX.join(', ')}` : null;
              return (
                <DraggableBankOption
                  optionKey="X"
                  label="Keine Anzeige passt (X)"
                  subContent={
                    <p className="text-xs font-normal opacity-80">
                      Kann bei mehreren Situationen verwendet werden.
                    </p>
                  }
                  usedInLabel={usedLabel}
                  isPending={dropState.pendingOptionKey === 'X'}
                  isEvaluated={isGraded}
                  onClick={() => {
                    setDropState((prev) =>
                      applyBankOptionClick(prev, 'X', REPEATABLE_NO_MATCH_KEYS)
                    );
                  }}
                />
              );
            })()}
          </div>
        </aside>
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
