import { ArrowLeft, Check, Home, RotateCcw, Send, Shuffle, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import type { Lesen1Exercise } from '../../types/exam';
import { gradeAnswerMap, type GradingResult } from '../../utils/examLogic';
import { randomizeLesen1 } from '../../utils/exerciseVariants';
import { BrandLogo } from '../BrandLogo';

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

  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [activeSlot, setActiveSlot] = useState<number>(
    exercise.texts[0]?.number ?? 1
  );
  const [dragOverSlot, setDragOverSlot] = useState<number | null>(null);
  const [result, setResult] = useState<GradingResult | null>(null);

  const headlineMap = new Map(exercise.headlines.map((h) => [h.key, h]));

  const findSlotForHeadline = (headlineKey: string): number | undefined => {
    for (const [slotStr, key] of Object.entries(answers)) {
      if (key === headlineKey) return Number(slotStr);
    }
    return undefined;
  };

  const assignHeadlineToSlot = (slotNumber: number, headlineKey: string) => {
    const nextAnswers = { ...answers };
    const existingSlot = Object.entries(nextAnswers).find(
      ([, key]) => key === headlineKey
    )?.[0];
    const displacedKey = nextAnswers[slotNumber];

    if (existingSlot !== undefined) {
      const prevSlotNum = Number(existingSlot);
      if (prevSlotNum === slotNumber) return;
      if (displacedKey) {
        nextAnswers[prevSlotNum] = displacedKey;
      } else {
        delete nextAnswers[prevSlotNum];
      }
    }

    nextAnswers[slotNumber] = headlineKey;
    setAnswers(nextAnswers);
    if (result) setResult(null);

    const nextEmpty =
      exercise.texts.find(
        (t) => t.number > slotNumber && !nextAnswers[t.number]
      )?.number ??
      exercise.texts.find((t) => !nextAnswers[t.number])?.number;
    if (nextEmpty !== undefined) {
      setActiveSlot(nextEmpty);
    }
  };

  const clearSlot = (slotNumber: number) => {
    const nextAnswers = { ...answers };
    delete nextAnswers[slotNumber];
    setAnswers(nextAnswers);
    setActiveSlot(slotNumber);
    if (result) setResult(null);
  };

  const handleHeadlineClick = (headlineKey: string) => {
    const usedInSlot = findSlotForHeadline(headlineKey);
    if (usedInSlot !== undefined && usedInSlot === activeSlot) {
      clearSlot(usedInSlot);
      return;
    }
    assignHeadlineToSlot(activeSlot, headlineKey);
  };

  const handleCheck = () => {
    const correctMap: Record<number, string> = {};
    for (const t of exercise.texts) {
      correctMap[t.number] = t.correctHeadline;
    }
    const graded = gradeAnswerMap(answers, correctMap);
    setResult(graded);
    onComplete(graded.score, graded.maxScore);
  };

  const handleReset = () => {
    setAnswers({});
    setActiveSlot(1);
    setDragOverSlot(null);
    setResult(null);
    setShuffleVersion((v) => v + 1);
  };

  const formattedTitle = exercise.title.replace(/\n/g, ' ');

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
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#C81E1E] px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#DC2626] focus-visible:outline-2 focus-visible:outline-[#FBBF24] whitespace-nowrap shrink-0"
              >
                <Shuffle className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Neuer Text</span>
              </button>
            )}
            <button
              type="button"
              onClick={onBackToCatalog}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-white/10 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-[#FBBF24] whitespace-nowrap shrink-0"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Zurück zu {exercise.level}</span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[1400px] px-4 py-6 sm:px-6">
        <div className="mb-6 rounded-xl bg-gradient-to-r from-[#111F38] via-[#162647] to-[#1F3560] px-6 py-5 text-white">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#FBBF24]">
                GOGERMANY · TELC {exercise.level} · Lesen Teil 1
              </p>
              <h1 className="mt-1 font-display text-2xl font-bold tracking-tight text-white">
                {formattedTitle}
              </h1>
              <p className="mt-1 text-sm text-slate-300">{exercise.instructions}</p>
              {variantNotice && (
                <p className="mt-2 inline-flex items-center gap-1.5 rounded-md border border-[#FBBF24]/30 bg-[#FBBF24]/10 px-2.5 py-1 text-xs font-medium text-[#FDE68A]">
                  <Shuffle className="h-3 w-3 shrink-0" aria-hidden="true" />
                  <span>{variantNotice}</span>
                </p>
              )}
            </div>
            {onNextVariant && (
              <button
                type="button"
                onClick={onNextVariant}
                className="inline-flex items-center gap-1.5 self-start rounded-lg border border-white/20 bg-white/10 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:border-[#FBBF24] hover:bg-white/20 whitespace-nowrap shrink-0"
              >
                <Shuffle className="h-3.5 w-3.5 text-[#FBBF24]" aria-hidden="true" />
                <span>Neuer Text</span>
              </button>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left column: 5 text cards with dashed dropzones at top */}
          <section
            aria-label="Kurztexte 1 bis 5"
            className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5 lg:col-span-7"
          >
            <div className="space-y-4">
              {exercise.texts.map((item) => {
                const assignedKey = answers[item.number];
                const assignedHeadline = assignedKey
                  ? headlineMap.get(assignedKey)
                  : undefined;
                const isActive = activeSlot === item.number;
                const isDragOver = dragOverSlot === item.number;
                const isGraded = result !== null;
                const isCorrect = result?.details[item.number] === true;
                const correctHeadlineObj = headlineMap.get(item.correctHeadline);

                return (
                  <article
                    key={item.number}
                    className={`rounded-xl border border-l-4 bg-white p-4 shadow-xs transition-colors ${
                      isGraded
                        ? isCorrect
                          ? 'border-emerald-300 border-l-emerald-500 bg-emerald-50/15'
                          : 'border-rose-300 border-l-rose-500 bg-rose-50/15'
                        : isActive
                        ? 'border-slate-300 border-l-[#C81E1E] ring-1 ring-amber-300/70'
                        : 'border-slate-200 border-l-[#1D3561]'
                    }`}
                  >
                    {/* Dropzone */}
                    <div
                      onDragOver={(e) => {
                        e.preventDefault();
                        if (dragOverSlot !== item.number) {
                          setDragOverSlot(item.number);
                        }
                      }}
                      onDragLeave={() => {
                        if (dragOverSlot === item.number) {
                          setDragOverSlot(null);
                        }
                      }}
                      onDrop={(e) => {
                        e.preventDefault();
                        setDragOverSlot(null);
                        const droppedKey = e.dataTransfer.getData('text/plain');
                        if (droppedKey && headlineMap.has(droppedKey)) {
                          assignHeadlineToSlot(item.number, droppedKey);
                        }
                      }}
                    >
                      {assignedHeadline ? (
                        <div
                          draggable
                          onDragStart={(e) =>
                            e.dataTransfer.setData(
                              'text/plain',
                              assignedHeadline.key
                            )
                          }
                          onClick={() => setActiveSlot(item.number)}
                          className={`flex items-center justify-between gap-3 rounded-lg border px-4 py-2.5 text-sm font-medium shadow-xs cursor-grab active:cursor-grabbing transition-colors ${
                            isGraded
                              ? isCorrect
                                ? 'border-emerald-300 bg-emerald-50 text-emerald-950'
                                : 'border-rose-300 bg-rose-50 text-rose-950'
                              : 'border-[#1D3561]/30 bg-slate-100 text-slate-900 hover:bg-slate-200/80'
                          }`}
                        >
                          <span className="flex-1 text-center">
                            {assignedHeadline.text}
                          </span>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              clearSlot(item.number);
                            }}
                            aria-label={`Antwort für Text ${item.number} entfernen`}
                            className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-slate-500 transition-colors hover:bg-white hover:text-[#C81E1E]"
                          >
                            <X className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setActiveSlot(item.number)}
                          aria-label={`Antwort hier ablegen für Text ${item.number}`}
                          className={`w-full rounded-lg border-2 border-dashed px-4 py-2.5 text-center text-xs font-medium italic transition-colors sm:text-[13px] ${
                            isDragOver
                              ? 'border-[#C81E1E] bg-amber-50 text-[#162647]'
                              : isActive
                              ? 'border-[#1D3561]/70 bg-slate-100/90 text-[#162647]'
                              : 'border-slate-300 bg-slate-50/80 text-slate-500 hover:border-slate-400 hover:bg-slate-100/70'
                          }`}
                        >
                          Antwort hier ablegen
                        </button>
                      )}
                    </div>

                    {/* Text passage */}
                    <p className="mt-3 whitespace-pre-line text-[13.5px] leading-relaxed text-slate-700 sm:text-sm">
                      {item.content}
                    </p>

                    {/* Grading feedback */}
                    {isGraded && (
                      <div
                        className={`mt-3 flex items-start gap-2 rounded-lg p-3 text-xs ${
                          isCorrect
                            ? 'bg-emerald-50 text-emerald-900'
                            : 'bg-rose-50 text-rose-900'
                        }`}
                      >
                        {isCorrect ? (
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700"
                            aria-hidden="true"
                          />
                        ) : (
                          <X
                            className="mt-0.5 h-4 w-4 shrink-0 text-rose-700"
                            aria-hidden="true"
                          />
                        )}
                        <div>
                          <p className="font-semibold">
                            {isCorrect
                              ? 'Richtig'
                              : `Falsch — Richtige Antwort: ${
                                  correctHeadlineObj?.text ?? item.correctHeadline
                                }`}
                          </p>
                          <p className="mt-0.5 opacity-90">{item.explanation}</p>
                        </div>
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          </section>

          {/* Right column: 10 draggable & clickable headline bars */}
          <aside
            aria-label="Überschriften zum Zuordnen"
            className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5 lg:col-span-5 lg:sticky lg:top-20 lg:self-start"
          >
            <div className="space-y-2.5">
              {exercise.headlines.map((h) => {
                const usedInSlot = findSlotForHeadline(h.key);
                const isUsed = usedInSlot !== undefined;

                return (
                  <button
                    key={h.key}
                    type="button"
                    draggable
                    onDragStart={(e) => {
                      e.dataTransfer.setData('text/plain', h.key);
                    }}
                    onClick={() => handleHeadlineClick(h.key)}
                    aria-pressed={isUsed}
                    className={`flex w-full items-center justify-center gap-2 rounded-lg border px-4 py-2.5 text-center text-xs font-medium transition-all sm:text-[13px] ${
                      isUsed
                        ? 'border-dashed border-slate-300 bg-slate-100/80 text-slate-500 opacity-70 hover:opacity-100'
                        : 'cursor-grab border-slate-300/80 bg-[#E6E8EC] text-slate-800 shadow-[0_1px_1px_rgba(0,0,0,0.04)] hover:border-[#1D3561]/50 hover:bg-[#DCE2EE] active:cursor-grabbing'
                    }`}
                  >
                    <span className="flex-1">{h.text}</span>
                    {isUsed && (
                      <span className="rounded bg-[#162647]/10 px-1.5 py-0.5 font-mono text-[10px] font-bold text-[#162647]">
                        Text {usedInSlot}
                      </span>
                    )}
                  </button>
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
            className={`mx-auto mt-6 flex max-w-3xl flex-col gap-3 rounded-xl border p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between ${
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
                  ? 'Bestanden (mindestens 60% erreicht). Alle Erklärungen sind oben eingeblendet.'
                  : 'Noch unter 60%. Prüfen Sie die korrigierten Zuordnungen und versuchen Sie es gern erneut.'}
              </p>
            </div>
            {onNextVariant && (
              <button
                type="button"
                onClick={onNextVariant}
                className="inline-flex items-center gap-1.5 self-start rounded-lg bg-[#C81E1E] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#DC2626] sm:self-center whitespace-nowrap shrink-0"
              >
                <Shuffle className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Neuer Text üben</span>
              </button>
            )}
          </div>
        )}

        {/* Bottom centered action buttons */}
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3 pb-4">
          <button
            type="button"
            onClick={handleCheck}
            className="inline-flex items-center gap-2 rounded-lg bg-[#162647] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#1F3560] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#162647] sm:text-sm whitespace-nowrap shrink-0"
          >
            <Send className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Abschicken</span>
          </button>

          {onNextVariant && (
            <button
              type="button"
              onClick={onNextVariant}
              className="inline-flex items-center gap-2 rounded-lg border border-[#C81E1E]/30 bg-white px-5 py-2.5 text-xs font-semibold text-[#C81E1E] transition-colors hover:bg-red-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C81E1E] sm:text-sm whitespace-nowrap shrink-0"
            >
              <Shuffle className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Neuer Text</span>
            </button>
          )}

          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#162647] sm:text-sm whitespace-nowrap shrink-0"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Neu mischen</span>
          </button>

          <button
            type="button"
            onClick={onBackToCatalog}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-xs font-semibold text-[#162647] transition-colors hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#162647] sm:text-sm whitespace-nowrap shrink-0"
          >
            <Home className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Zurück zu {exercise.level}</span>
          </button>
        </div>
      </main>
    </div>
  );
}
