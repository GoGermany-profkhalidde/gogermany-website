import { ArrowLeft, Shuffle } from 'lucide-react';
import { useMemo, useState } from 'react';
import type { Lesen1Exercise } from '../../types/exam';
import { gradeAnswerMap, type GradingResult } from '../../utils/examLogic';
import { randomizeLesen1 } from '../../utils/exerciseVariants';
import {
  resolveExamTaskFeedback,
  type ExamEvidenceAnchor,
  type ResolvedExamExplanation,
} from '../../utils/examEvidenceEngine';
import {
  clearSlotAssignment,
  findSlotsUsingOption,
  handleBankOptionClick,
  handleDropOnSlot,
  handleSlotClick,
  resetDropAssignmentState,
  type DropAssignmentState,
} from '../../utils/interactiveDropLogic';
import { BrandLogo } from '../BrandLogo';
import {
  EvidenceHighlightedText,
  useEvidenceScrollFlash,
} from '../examEvidence/EvidenceHighlightedText';
import { EvidenceExplanationBox } from '../examEvidence/EvidenceExplanationBox';
import {
  DraggableBankOption,
  DropZoneSlot,
  ExerciseBottomActions,
  ExerciseHeaderBanner,
} from '../shared/UnifiedExerciseFrame';

interface LesenTeil1ViewProps {
  exercise: Lesen1Exercise;
  variantNotice?: string | null;
  onNextVariant?: () => void;
  onComplete: (score: number, maxScore: number) => void;
  onBackToCatalog: () => void;
  onBackToHome: () => void;
}

export function LesenTeil1View({
  exercise: rawExercise,
  variantNotice,
  onNextVariant,
  onComplete,
  onBackToCatalog,
  onBackToHome,
}: LesenTeil1ViewProps) {
  const [shuffleVersion, setShuffleVersion] = useState(0);
  const exercise = useMemo(
    () => randomizeLesen1(rawExercise),
    [rawExercise, shuffleVersion]
  );

  const [dropState, setDropState] = useState<DropAssignmentState<string, string>>(
    () => resetDropAssignmentState<string, string>()
  );
  const [result, setResult] = useState<GradingResult | null>(null);
  const { activeAnchorId, jumpToEvidence, clearFlash } = useEvidenceScrollFlash();

  const headlineMap = useMemo(
    () => new Map(exercise.headlines.map((h) => [h.key, h])),
    [exercise.headlines]
  );

  const numericAnswers = useMemo(() => {
    const map: Record<number, string> = {};
    for (const [slotStr, val] of Object.entries(dropState.answers)) {
      map[Number(slotStr)] = val;
    }
    return map;
  }, [dropState.answers]);

  const evidenceByNumber = useMemo(() => {
    const out = new Map<
      number,
      { feedback: ResolvedExamExplanation; anchors: ExamEvidenceAnchor[] }
    >();
    if (!result) return out;

    for (const item of exercise.texts) {
      const correctHeadlineObj = headlineMap.get(item.correctHeadline);
      const correctLabel = correctHeadlineObj
        ? `${correctHeadlineObj.key.toUpperCase()}) ${correctHeadlineObj.text}`
        : item.correctHeadline.toUpperCase();
      const isCorrect = result.details[item.number] === true;

      const feedback = resolveExamTaskFeedback({
        kind: 'lesen-1',
        taskNumber: item.number,
        correctAnswerLabel: correctLabel,
        correctAnswerText: correctHeadlineObj?.text ?? item.correctHeadline,
        sourceText: item.content,
        authoredExplanationDe: item.explanation,
        anchorIdPrefix: `lesen1-std-${exercise.id}`,
      });

      const anchors: ExamEvidenceAnchor[] =
        feedback.evidenceQuote && feedback.anchorId
          ? [
              {
                taskNumber: item.number,
                badgeLabel: feedback.badgeLabel,
                quote: feedback.evidenceQuote,
                anchorId: feedback.anchorId,
                isCorrect,
              },
            ]
          : [];

      out.set(item.number, { feedback, anchors });
    }
    return out;
  }, [result, exercise.texts, exercise.id, headlineMap]);

  const handleCheck = () => {
    const correctMap: Record<number, string> = {};
    for (const t of exercise.texts) {
      correctMap[t.number] = t.correctHeadline;
    }
    const graded = gradeAnswerMap(numericAnswers, correctMap);
    setResult(graded);
    onComplete(graded.score, graded.maxScore);
  };

  const handleReset = () => {
    setDropState(resetDropAssignmentState<string, string>());
    setResult(null);
    clearFlash();
    setShuffleVersion((v) => v + 1);
  };

  const formattedTitle = exercise.title.replace(/\n/g, ' ');
  const isGraded = result !== null;

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900">
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#111E36] text-white">
        <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-6 px-4 py-3 sm:px-6">
          <button
            type="button"
            onClick={onBackToHome}
            className="rounded-lg focus-visible:outline-2 focus-visible:outline-[#FBBF24] shrink-0"
          >
            <BrandLogo variant="dark" size="sm" />
          </button>

          <div className="hidden items-center gap-2 text-sm text-slate-300 md:flex">
            <span>{exercise.level}</span>
            <span aria-hidden="true">·</span>
            <span>Lesen Teil 1</span>
            <span aria-hidden="true">·</span>
            <span className="max-w-xs truncate font-medium text-[#FBBF24]">
              {formattedTitle}
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {onNextVariant && (
              <button
                type="button"
                onClick={onNextVariant}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#C81E1E] px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#DC2626] focus-visible:outline-2 focus-visible:outline-[#FBBF24] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Shuffle className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Neuer Text</span>
              </button>
            )}
            <button
              type="button"
              onClick={onBackToCatalog}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-white/10 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-[#FBBF24] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Zurück zu {exercise.level}</span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[1400px] px-4 py-6 sm:px-6 space-y-6">
        {/* Full-Width Rounded Colored Header Banner */}
        <ExerciseHeaderBanner
          eyebrow={`GOGERMANY · TELC ${exercise.level} · Lesen Teil 1`}
          title={`Lesen Teil 1 – ${formattedTitle}`}
          subtitleDe={exercise.instructions}
          tone="navy"
          rightSlot={
            <div className="flex flex-wrap items-center gap-2">
              {variantNotice && (
                <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#FBBF24]/40 bg-[#FBBF24]/15 px-2.5 py-1.5 text-xs font-bold text-[#FDE68A]">
                  <Shuffle className="h-3 w-3 shrink-0" aria-hidden="true" />
                  <span>{variantNotice}</span>
                </span>
              )}
              {onNextVariant && (
                <button
                  type="button"
                  onClick={onNextVariant}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-white/25 bg-white/10 px-3.5 py-2 text-xs font-bold text-white transition-colors hover:border-[#FBBF24] hover:bg-white/20 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Shuffle className="h-3.5 w-3.5 text-[#FBBF24]" aria-hidden="true" />
                  <span>Neuer Text</span>
                </button>
              )}
            </div>
          }
        />

        {/* Two-Column Workspace */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
          {/* Left column: 5 text cards with left accent stripe & dashed dropzones */}
          <section
            aria-label="Kurztexte 1 bis 5"
            className="space-y-4 lg:col-span-7"
          >
            {exercise.texts.map((item) => {
              const slotKey = String(item.number);
              const assignedKey = dropState.answers[slotKey] ?? null;
              const assignedHeadline = assignedKey
                ? headlineMap.get(assignedKey)
                : undefined;
              const isCorrect = result?.details[item.number] === true;
              const correctHeadlineObj = headlineMap.get(item.correctHeadline);
              const evEntry = evidenceByNumber.get(item.number);

              return (
                <article
                  key={item.number}
                  className={`rounded-2xl border border-l-4 bg-white p-4 sm:p-5 shadow-xs transition-colors space-y-3.5 ${
                    isGraded
                      ? isCorrect
                        ? 'border-emerald-300 border-l-emerald-500 bg-emerald-50/15'
                        : 'border-rose-300 border-l-rose-500 bg-rose-50/15'
                      : dropState.activeSlotKey === slotKey
                        ? 'border-[#25509A] border-l-[#25509A] ring-2 ring-[#25509A]/15'
                        : 'border-slate-200 border-l-[#25509A]'
                  }`}
                >
                  <DropZoneSlot
                    slotKey={slotKey}
                    ariaLabel={`Antwort hier ablegen für Text ${item.number}`}
                    assignedKey={assignedKey}
                    assignedLabel={assignedHeadline?.text ?? null}
                    isActiveSlot={dropState.activeSlotKey === slotKey}
                    hasPendingOption={Boolean(dropState.pendingOptionKey)}
                    pendingOptionHint={dropState.pendingOptionKey}
                    isEvaluated={isGraded}
                    isCorrect={isCorrect}
                    correctKey={item.correctHeadline}
                    correctLabel={correctHeadlineObj?.text}
                    onDropOption={(droppedKey) => {
                      if (isGraded || !headlineMap.has(droppedKey)) return;
                      setDropState((prev) =>
                        handleDropOnSlot(prev, slotKey, droppedKey)
                      );
                    }}
                    onClickSlot={() => {
                      if (isGraded) return;
                      setDropState((prev) => handleSlotClick(prev, slotKey));
                    }}
                    onClearSlot={() => {
                      if (isGraded) return;
                      setDropState((prev) => ({
                        ...prev,
                        answers: clearSlotAssignment(prev.answers, slotKey),
                        activeSlotKey: slotKey,
                        pendingOptionKey: null,
                      }));
                    }}
                  />

                  <div className="flex items-start gap-2.5">
                    <span className="inline-flex h-6 min-w-[26px] shrink-0 items-center justify-center rounded-md bg-[#162647] px-1.5 text-xs font-black text-white mt-0.5">
                      {item.number}
                    </span>
                    <p className="whitespace-pre-line text-sm leading-relaxed text-slate-800">
                      <EvidenceHighlightedText
                        text={item.content}
                        anchors={evEntry?.anchors ?? []}
                        activeAnchorId={activeAnchorId}
                        keyPrefix={`l1-txt-${item.number}`}
                      />
                    </p>
                  </div>

                  {isGraded && evEntry && (
                    <EvidenceExplanationBox
                      feedback={evEntry.feedback}
                      isCorrect={isCorrect}
                      onShowInText={(anchorId) => jumpToEvidence(anchorId)}
                    />
                  )}
                </article>
              );
            })}
          </section>

          {/* Right column: Sticky white collection card with stacked option buttons */}
          <aside
            aria-label="Überschriften zum Zuordnen"
            className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-xs lg:col-span-5 lg:sticky lg:top-20 lg:self-start space-y-3"
          >
            <div className="border-b border-slate-100 pb-2.5">
              <h2 className="text-sm font-extrabold text-[#162647]">
                Überschriften (a–j)
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Ziehen Sie eine Überschrift auf ein Feld links oder tippen Sie sie an.
              </p>
            </div>
            <div className="space-y-2">
              {exercise.headlines.map((h) => {
                const usedSlots = findSlotsUsingOption(dropState.answers, h.key);
                const usedLabel =
                  usedSlots.length > 0
                    ? usedSlots.map((s) => `Text ${s}`).join(', ')
                    : null;

                return (
                  <DraggableBankOption
                    key={h.key}
                    optionKey={h.key}
                    label={h.text}
                    usedInLabel={usedLabel}
                    isPending={dropState.pendingOptionKey === h.key}
                    isEvaluated={isGraded}
                    onClick={() => {
                      if (isGraded) return;
                      setDropState((prev) => handleBankOptionClick(prev, h.key));
                    }}
                  />
                );
              })}
            </div>
          </aside>
        </div>

        {/* Grading Result Banner */}
        {result && (
          <div
            role="status"
            aria-live="polite"
            data-testid="grading-result"
            className={`mx-auto flex max-w-3xl flex-col gap-3 rounded-2xl border p-4 sm:p-5 shadow-xs sm:flex-row sm:items-center sm:justify-between ${
              result.passed
                ? 'border-emerald-300 bg-emerald-50 text-emerald-950'
                : 'border-amber-300 bg-amber-50 text-amber-950'
            }`}
          >
            <div>
              <p className="font-display text-base font-bold tabular-nums">
                Ergebnis: {result.score} von {result.maxScore} Punkten (
                {result.percentage}%)
              </p>
              <p className="mt-0.5 text-sm">
                {result.passed
                  ? 'Bestanden (mindestens 60% erreicht). Alle Belegstellen und zweisprachigen Erklärungen sind oben eingeblendet.'
                  : 'Noch unter 60%. Prüfen Sie die markierten Belegstellen und Erklärungen und versuchen Sie es gern erneut.'}
              </p>
            </div>
            {onNextVariant && (
              <button
                type="button"
                onClick={onNextVariant}
                className="inline-flex items-center gap-1.5 self-start rounded-xl bg-[#1E3A6D] px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-[#162647] sm:self-center whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Shuffle className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Neuer Text üben</span>
              </button>
            )}
          </div>
        )}

        {/* Three Centered Bottom Action Buttons */}
        <ExerciseBottomActions
          isEvaluated={isGraded}
          answeredCount={Object.keys(dropState.answers).length}
          totalCount={exercise.texts.length}
          onSubmit={handleCheck}
          onReset={handleReset}
          onBackToHome={onBackToHome}
          extraAction={
            onNextVariant ? (
              <button
                type="button"
                onClick={onNextVariant}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[#1E3A6D]/30 bg-white px-4 py-2.5 text-sm font-bold text-[#1E3A6D] hover:bg-blue-50 transition cursor-pointer"
              >
                <Shuffle className="h-4 w-4" aria-hidden="true" />
                <span>Neuer Text</span>
              </button>
            ) : undefined
          }
        />
      </main>
    </div>
  );
}
