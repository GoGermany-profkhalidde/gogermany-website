import React, { useMemo, useRef, useState } from 'react';
import {
  CheckCircle2,
  FileCheck2,
  Lightbulb,
  Printer,
  Table2,
  XCircle,
} from 'lucide-react';
import {
  GrammarTableColumn,
  GrammarTableRow,
  GrammarWorksheetAnswers,
  GrammarWorksheetTopic,
} from '../../types/grammarWorksheets';
import { evaluateGrammarWorksheet } from '../../utils/grammarWorksheetEngine';
import {
  ExerciseBottomActions,
  ExerciseHeaderBanner,
} from '../shared/UnifiedExerciseFrame';

interface GrammarTopicWorksheetCardProps {
  topic: GrammarWorksheetTopic;
  onPrintWorksheet: (topic: GrammarWorksheetTopic) => void;
  onPrintSolutions: (topic: GrammarWorksheetTopic) => void;
  worksheetPrintLabel?: string;
  solutionsPrintLabel?: string;
  badgeText?: string;
  onBackToHome?: () => void;
}

const COLUMN_HEADER_STYLES: Record<NonNullable<GrammarTableColumn['tone']>, string> = {
  default: 'bg-slate-100 text-[#0B1426]',
  nominativ: 'bg-sky-100 text-sky-950',
  akkusativ: 'bg-amber-100 text-amber-950',
  dativ: 'bg-emerald-100 text-emerald-950',
  genitiv: 'bg-violet-100 text-violet-950',
  accent: 'bg-[#0B1426] text-amber-300',
};

const ROW_HIGHLIGHT_STYLES: Record<NonNullable<GrammarTableRow['highlightTone']>, string> = {
  neutral: 'bg-white',
  blue: 'bg-sky-50/45',
  amber: 'bg-amber-50/50',
  emerald: 'bg-emerald-50/45',
  rose: 'bg-rose-50/45',
  violet: 'bg-violet-50/45',
};

const UMLAUT_CHARS = ['ä', 'ö', 'ü', 'ß', 'Ä', 'Ö', 'Ü'];

export const GrammarTopicWorksheetCard: React.FC<GrammarTopicWorksheetCardProps> = ({
  topic,
  onPrintWorksheet,
  onPrintSolutions,
  worksheetPrintLabel = 'Arbeitsblatt drucken (ohne Lösungen)',
  solutionsPrintLabel = 'Lösungsblatt drucken',
  badgeText,
  onBackToHome,
}) => {
  const [answers, setAnswers] = useState<GrammarWorksheetAnswers>({});
  const [isEvaluated, setIsEvaluated] = useState(false);
  const lastFocusedGapRef = useRef<string | null>(null);
  const inputRefs = useRef<Record<string, HTMLInputElement | null>>({});

  const hasFillItems = useMemo(
    () => topic.items.some((item) => item.type === 'fill'),
    [topic.items]
  );

  const evaluation = useMemo(() => {
    if (!isEvaluated) return null;
    return evaluateGrammarWorksheet(topic, answers);
  }, [isEvaluated, topic, answers]);

  const handleChangeAnswer = (key: string, value: string) => {
    setAnswers((prev) => ({ ...prev, [key]: value }));
    if (isEvaluated) {
      setIsEvaluated(false);
    }
  };

  const handleInsertUmlaut = (char: string) => {
    const gapId = lastFocusedGapRef.current;
    if (!gapId) return;
    const inputEl = inputRefs.current[gapId];
    const current = answers[gapId] ?? '';
    const start = inputEl?.selectionStart ?? current.length;
    const end = inputEl?.selectionEnd ?? current.length;
    const nextValue = current.slice(0, start) + char + current.slice(end);
    handleChangeAnswer(gapId, nextValue);
    window.requestAnimationFrame(() => {
      if (inputEl) {
        inputEl.focus();
        inputEl.setSelectionRange(start + char.length, start + char.length);
      }
    });
  };

  const handleReset = () => {
    setAnswers({});
    setIsEvaluated(false);
  };

  return (
    <div className="space-y-6" data-testid={`grammar-topic-card-${topic.id}`}>
      {/* Unified Colored Header Banner + Dual Print/PDF Action Buttons */}
      <ExerciseHeaderBanner
        eyebrow={`${topic.levelLabel} · ${badgeText ?? `Thema ${topic.topicNumber}`}${topic.registerBadge ? ` · ${topic.registerBadge}` : ''}`}
        title={topic.title}
        subtitleDe={topic.subtitle}
        tone="navy"
        testId={`grammar-banner-${topic.id}`}
        rightSlot={
          <>
            <button
              type="button"
              data-testid={`print-worksheet-btn-${topic.id}`}
              onClick={() => onPrintWorksheet(topic)}
              className="inline-flex items-center gap-2 rounded-xl bg-[#FBBF24] px-3.5 py-2 text-xs sm:text-sm font-extrabold text-[#0B1426] hover:bg-amber-300 transition cursor-pointer shadow-xs"
            >
              <Printer className="w-4 h-4 shrink-0" />
              {worksheetPrintLabel}
            </button>
            <button
              type="button"
              data-testid={`print-solutions-btn-${topic.id}`}
              onClick={() => onPrintSolutions(topic)}
              className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-3.5 py-2 text-xs sm:text-sm font-extrabold text-white hover:bg-white/20 transition cursor-pointer"
            >
              <FileCheck2 className="w-4 h-4 text-[#FBBF24] shrink-0" />
              {solutionsPrintLabel}
            </button>
          </>
        }
      />

      {/* 1) Kompakt-Erklärung & farblich strukturierte Tabelle */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-5 shadow-xs">
        <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
          <Table2 className="w-5 h-5 text-[#C81E1E]" />
          <h3 className="text-base sm:text-lg font-extrabold text-[#0B1426]">
            1. Kompakt-Erklärung &amp; Grammatik-Tabelle
          </h3>
        </div>

        <div className="space-y-5">
          {topic.tables.map((table, idx) => (
            <div key={idx} className="space-y-2.5">
              <div>
                <h4 className="text-sm sm:text-base font-extrabold text-[#0B1426]">
                  {table.title}
                </h4>
                {table.subtitle && (
                  <p className="text-xs sm:text-sm text-slate-600 mt-0.5">{table.subtitle}</p>
                )}
              </div>

              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr className="border-b border-slate-200">
                      {table.columns.map((col) => (
                        <th
                          key={col.key}
                          className={`px-3.5 py-2.5 font-extrabold whitespace-nowrap ${
                            COLUMN_HEADER_STYLES[col.tone ?? 'default']
                          }`}
                        >
                          {col.label}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {table.rows.map((row, rIdx) => (
                      <tr
                        key={rIdx}
                        className={ROW_HIGHLIGHT_STYLES[row.highlightTone ?? 'neutral']}
                      >
                        {row.cells.map((cell, cIdx) => (
                          <td
                            key={cIdx}
                            className={`px-3.5 py-2.5 align-top leading-snug ${
                              cIdx === 0
                                ? 'font-extrabold text-[#0B1426] whitespace-nowrap'
                                : 'text-slate-800'
                            }`}
                          >
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {table.quickTip && (
                <div className="rounded-xl border border-amber-200 bg-amber-50/70 px-4 py-3 text-xs sm:text-sm text-amber-950 flex items-start gap-2.5">
                  <Lightbulb className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                  <span className="leading-relaxed">
                    <strong>Merktipp:</strong> {table.quickTip}
                  </span>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* 2) Interaktive Übung */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-5 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3">
          <div>
            <h3 className="text-base sm:text-lg font-extrabold text-[#0B1426]">
              2. Interaktive Übung: {topic.exerciseTitle}
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
              {topic.exerciseInstruction}
            </p>
          </div>

          {hasFillItems && (
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-[11px] font-bold text-slate-500 mr-1">Umlaute:</span>
              {UMLAUT_CHARS.map((ch) => (
                <button
                  key={ch}
                  type="button"
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => handleInsertUmlaut(ch)}
                  className="h-7 min-w-[28px] rounded-lg border border-slate-200 bg-[#F8FAFC] px-2 text-xs font-extrabold text-[#0B1426] hover:bg-slate-100 hover:border-slate-300 cursor-pointer"
                >
                  {ch}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Evaluation Result Banner */}
        {evaluation && (
          <div
            data-testid={`grammar-eval-banner-${topic.id}`}
            className={`rounded-xl border px-4 py-3.5 flex flex-wrap items-center justify-between gap-3 ${
              evaluation.passed
                ? 'border-emerald-300 bg-emerald-50 text-emerald-950'
                : 'border-amber-300 bg-amber-50 text-amber-950'
            }`}
          >
            <div className="flex items-center gap-2.5 text-sm font-extrabold">
              {evaluation.passed ? (
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
              ) : (
                <XCircle className="w-5 h-5 text-[#C81E1E] shrink-0" />
              )}
              <span>
                Ergebnis: {evaluation.correctItems} / {evaluation.totalItems} Aufgaben richtig (
                {evaluation.percentage.toFixed(1).replace('.', ',')} %)
              </span>
            </div>
            <span
              className={`rounded-lg px-2.5 py-1 text-xs font-extrabold ${
                evaluation.passed ? 'bg-emerald-600 text-white' : 'bg-[#C81E1E] text-white'
              }`}
            >
              {evaluation.percentage === 100
                ? 'Perfekt gelöst!'
                : evaluation.passed
                  ? 'Sicher bestanden (≥ 60 %)'
                  : 'Weiter üben & Erklärungen prüfen'}
            </span>
          </div>
        )}

        {/* Exercise Items */}
        <ol className="space-y-3.5">
          {topic.items.map((item) => {
            const itemEval = evaluation?.items.find((e) => e.itemId === item.id);

            return (
              <li
                key={item.id}
                data-testid={`grammar-item-${topic.id}-${item.id}`}
                className={`rounded-xl border border-l-4 p-4 transition ${
                  itemEval
                    ? itemEval.isCorrect
                      ? 'border-emerald-300 border-l-emerald-500 bg-emerald-50/40'
                      : 'border-rose-300 border-l-rose-500 bg-rose-50/40'
                    : 'border-slate-200 border-l-[#25509A] bg-white shadow-2xs'
                }`}
              >
                <div className="flex items-start gap-3">
                  <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[#0B1426] text-xs font-extrabold text-amber-300 mt-0.5">
                    {item.id}
                  </span>

                  <div className="flex-1 space-y-2.5 min-w-0">
                    {(item.topicTag || item.sublevelTag) && (
                      <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-bold text-slate-500">
                        {item.sublevelTag && (
                          <span className="rounded bg-slate-200/80 px-1.5 py-0.5 text-slate-700">
                            {item.sublevelTag}
                          </span>
                        )}
                        {item.topicTag && <span>{item.topicTag}</span>}
                      </div>
                    )}
                    {item.type === 'fill' ? (
                      <div className="text-sm sm:text-base text-slate-900 leading-loose flex flex-wrap items-baseline gap-y-1">
                        {item.segments.map((seg, segIdx) => {
                          const gap = item.gaps[segIdx];
                          const gapEval = itemEval?.gapResults?.find(
                            (g) => gap && g.gapId === gap.id
                          );
                          return (
                            <React.Fragment key={segIdx}>
                              {seg && <span className="whitespace-pre-wrap">{seg}</span>}
                              {gap && (
                                <input
                                  ref={(el) => {
                                    inputRefs.current[gap.id] = el;
                                  }}
                                  type="text"
                                  data-testid={`grammar-input-${gap.id}`}
                                  aria-label={`Aufgabe ${item.id} Lücke ${segIdx + 1}`}
                                  value={answers[gap.id] ?? ''}
                                  onFocus={() => {
                                    lastFocusedGapRef.current = gap.id;
                                  }}
                                  onChange={(e) => handleChangeAnswer(gap.id, e.target.value)}
                                  placeholder={gap.placeholder ?? '___'}
                                  className={`mx-1 inline-block w-36 sm:w-44 rounded-lg border bg-white px-2.5 py-1 text-sm font-bold text-[#0B1426] focus:outline-none focus:ring-2 focus:ring-[#0B1426]/25 ${
                                    gapEval
                                      ? gapEval.isCorrect
                                        ? 'border-emerald-500 bg-emerald-50 text-emerald-950'
                                        : 'border-[#C81E1E] bg-red-50 text-red-950'
                                      : 'border-slate-300'
                                  }`}
                                />
                              )}
                            </React.Fragment>
                          );
                        })}
                      </div>
                    ) : (
                      <div className="space-y-2.5">
                        <p className="text-sm sm:text-base font-medium text-slate-900 leading-relaxed">
                          {item.sentenceBefore}
                          <span className="inline-block mx-1 px-2.5 py-0.5 rounded-md border border-dashed border-slate-400 bg-white font-extrabold text-[#0B1426] text-xs sm:text-sm">
                            {answers[`mc-${item.id}`]
                              ? item.options.find((o) => o.key === answers[`mc-${item.id}`])?.label
                              : '________'}
                          </span>
                          {item.sentenceAfter}
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                          {item.options.map((opt) => {
                            const selected = answers[`mc-${item.id}`] === opt.key;
                            const isCorrectOpt = opt.key === item.correctKey;

                            let cls =
                              'border-slate-200 bg-white text-slate-800 hover:border-[#0B1426]';
                            if (isEvaluated) {
                              if (isCorrectOpt) {
                                cls = 'border-emerald-500 bg-emerald-50 text-emerald-950 font-bold';
                              } else if (selected && !isCorrectOpt) {
                                cls = 'border-[#C81E1E] bg-red-50 text-red-950';
                              } else {
                                cls = 'border-slate-200 bg-white/60 text-slate-500';
                              }
                            } else if (selected) {
                              cls = 'border-[#0B1426] bg-[#0B1426] text-white font-bold';
                            }

                            return (
                              <button
                                key={opt.key}
                                type="button"
                                data-testid={`grammar-mc-${topic.id}-${item.id}-${opt.key}`}
                                onClick={() => handleChangeAnswer(`mc-${item.id}`, opt.key)}
                                className={`rounded-lg border px-3 py-2 text-left text-xs sm:text-sm transition cursor-pointer flex items-center gap-2 ${cls}`}
                              >
                                <span
                                  className={`inline-flex h-5 w-5 shrink-0 items-center justify-center rounded text-[11px] font-extrabold ${
                                    selected && !isEvaluated
                                      ? 'bg-amber-300 text-[#0B1426]'
                                      : isEvaluated && isCorrectOpt
                                        ? 'bg-emerald-600 text-white'
                                        : 'bg-slate-100 text-slate-700'
                                  }`}
                                >
                                  {opt.key}
                                </span>
                                <span>{opt.label}</span>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {/* Per-Item Feedback & Explanation */}
                    {itemEval && (
                      <div className="pt-1 text-xs sm:text-sm space-y-0.5">
                        <p
                          className={`font-extrabold ${
                            itemEval.isCorrect ? 'text-emerald-800' : 'text-[#C81E1E]'
                          }`}
                        >
                          {itemEval.isCorrect
                            ? `✓ Richtig (${itemEval.correctDisplay})`
                            : `✗ Richtige Lösung: ${itemEval.correctDisplay}`}
                        </p>
                        <p className="text-slate-700 leading-relaxed">{itemEval.explanation}</p>
                      </div>
                    )}
                  </div>
                </div>
              </li>
            );
          })}
        </ol>

        {/* Unified 3-Button Bottom Action Bar */}
        <div className="pt-2">
          <ExerciseBottomActions
            isEvaluated={isEvaluated}
            answeredCount={
              topic.items.filter((it) =>
                it.type === 'fill'
                  ? it.gaps.every((g) => Boolean(answers[g.id]?.trim()))
                  : Boolean(answers[`mc-${it.id}`])
              ).length
            }
            totalCount={topic.items.length}
            submitTestId={`grammar-check-btn-${topic.id}`}
            resetTestId={`grammar-reset-btn-${topic.id}`}
            onSubmit={() => setIsEvaluated(true)}
            onReset={handleReset}
            onBackToHome={
              onBackToHome ??
              (() => {
                window.scrollTo({ top: 0, behavior: 'smooth' });
              })
            }
          />
          <p className="text-center text-xs font-semibold text-slate-500 -mt-14 mb-4">
            Tipp: Über die Druck-Buttons oben rechts können Sie dieses Blatt auch als PDF speichern.
          </p>
        </div>
      </section>
    </div>
  );
};
