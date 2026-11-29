import React, { useMemo, useRef, useState } from 'react';
import {
  CheckCircle2,
  FileCheck2,
  Lightbulb,
  Printer,
  RotateCcw,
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

interface GrammarTopicWorksheetCardProps {
  topic: GrammarWorksheetTopic;
  onPrintWorksheet: (topic: GrammarWorksheetTopic) => void;
  onPrintSolutions: (topic: GrammarWorksheetTopic) => void;
  worksheetPrintLabel?: string;
  solutionsPrintLabel?: string;
  badgeText?: string;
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
      {/* Topic Header + Dual Print/PDF Action Buttons (Top Right) */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-xs">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <div className="min-w-0 flex-1 space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-lg bg-[#0B1426] px-2.5 py-1 text-xs font-extrabold text-amber-300">
                {topic.levelLabel}
              </span>
              <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-extrabold text-slate-700">
                {badgeText ?? `Thema ${topic.topicNumber}`}
              </span>
              {topic.registerBadge && (
                <span className="rounded-lg border border-amber-300/70 bg-amber-50 px-2.5 py-1 text-xs font-bold text-amber-950">
                  {topic.registerBadge}
                </span>
              )}
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#0B1426] tracking-tight">
              {topic.title}
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">{topic.subtitle}</p>
          </div>

          {/* 3) Druck- & PDF-Buttons oben rechts bei jedem Arbeitsblatt */}
          <div className="flex flex-wrap lg:flex-nowrap shrink-0 items-center gap-2.5">
            <button
              type="button"
              data-testid={`print-worksheet-btn-${topic.id}`}
              onClick={() => onPrintWorksheet(topic)}
              className="inline-flex items-center gap-2 rounded-xl bg-[#0B1426] px-4 py-2.5 text-xs sm:text-sm font-extrabold text-amber-300 hover:bg-slate-800 transition cursor-pointer shadow-xs"
            >
              <Printer className="w-4 h-4 shrink-0" />
              {worksheetPrintLabel}
            </button>
            <button
              type="button"
              data-testid={`print-solutions-btn-${topic.id}`}
              onClick={() => onPrintSolutions(topic)}
              className="inline-flex items-center gap-2 rounded-xl border border-[#0B1426] bg-white px-4 py-2.5 text-xs sm:text-sm font-extrabold text-[#0B1426] hover:bg-slate-50 transition cursor-pointer"
            >
              <FileCheck2 className="w-4 h-4 text-[#C81E1E] shrink-0" />
              {solutionsPrintLabel}
            </button>
          </div>
        </div>
      </section>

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
                className={`rounded-xl border p-4 transition ${
                  itemEval
                    ? itemEval.isCorrect
                      ? 'border-emerald-300 bg-emerald-50/40'
                      : 'border-red-300 bg-red-50/40'
                    : 'border-slate-200 bg-[#F8FAFC]'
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

        {/* Check / Reset Action Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              data-testid={`grammar-check-btn-${topic.id}`}
              onClick={() => setIsEvaluated(true)}
              className="inline-flex items-center gap-2 rounded-xl bg-[#0B1426] px-5 py-2.5 text-sm font-extrabold text-amber-300 hover:bg-slate-800 transition cursor-pointer shadow-xs"
            >
              <CheckCircle2 className="w-4 h-4" />
              Lösungen prüfen
            </button>
            <button
              type="button"
              data-testid={`grammar-reset-btn-${topic.id}`}
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs sm:text-sm font-bold text-slate-700 hover:bg-slate-50 transition cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              Zurücksetzen
            </button>
          </div>

          <p className="text-xs font-semibold text-slate-500">
            Tipp: Über die Druck-Buttons oben rechts können Sie dieses Blatt auch als PDF speichern.
          </p>
        </div>
      </section>
    </div>
  );
};
