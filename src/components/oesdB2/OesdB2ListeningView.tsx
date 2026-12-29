import {
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  ClipboardCheck,
  FileText,
  Headphones,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { useState } from 'react';
import type {
  OesdB2ListeningGradeResult,
  OesdB2ListeningTableAnswer,
  OesdB2ModelTest,
  OesdB2TestUserAnswers,
  TrueFalseChoice,
} from '../../types/oesdB2ModelTests';
import { makeListeningCellKey } from '../../utils/oesdB2ModelTestsLogic';

interface OesdB2ListeningViewProps {
  test: OesdB2ModelTest;
  answers: OesdB2TestUserAnswers;
  grade: OesdB2ListeningGradeResult | null;
  onUpdateAnswers: (updater: (prev: OesdB2TestUserAnswers) => OesdB2TestUserAnswers) => void;
  onEvaluate: () => void;
  onReset: () => void;
}

export function OesdB2ListeningView({
  test,
  answers,
  grade,
  onUpdateAnswers,
  onEvaluate,
  onReset,
}: OesdB2ListeningViewProps) {
  const { listening } = test;
  const [showTranscript1, setShowTranscript1] = useState(false);
  const [showTranscript2, setShowTranscript2] = useState(false);

  const updateTableCell = (
    rowId: string,
    colIndex: number,
    updater: (prev: OesdB2ListeningTableAnswer) => OesdB2ListeningTableAnswer
  ) => {
    const key = makeListeningCellKey(rowId, colIndex);
    onUpdateAnswers((prev) => ({
      ...prev,
      listeningTask2: {
        ...prev.listeningTask2,
        [key]: updater(prev.listeningTask2[key] ?? {}),
      },
    }));
  };

  // Group task1 statements by sectionLabel in order
  const sections: Array<{ label: string; items: typeof listening.task1.statements }> = [];
  for (const st of listening.task1.statements) {
    const last = sections[sections.length - 1];
    if (last && last.label === st.sectionLabel) {
      last.items.push(st);
    } else {
      sections.push({ label: st.sectionLabel, items: [st] });
    }
  }

  return (
    <div data-testid="oesd-b2-listening-view" className="space-y-6">
      {/* Header & Score Summary */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50/80 px-4 py-3">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-[#0F2B5B]">
            Hörverstehen · {listening.durationLabel} · {listening.totalPoints} Punkte
          </p>
          <p className="text-xs text-slate-600 mt-0.5">
            Aufgabe 1 (Richtig / Falsch) · Aufgabe 2 (Tabelle ausfüllen) · Inklusive aufklappbarer Transkription als Hilfe ohne Audiodatei
          </p>
        </div>
        {grade && (
          <div
            data-testid="oesd-b2-listening-score-banner"
            className="inline-flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-extrabold text-emerald-900"
          >
            <CheckCircle2 className="h-4 w-4 text-emerald-600" aria-hidden="true" />
            <span>
              Ergebnis: {grade.totalPointsEarned} / {grade.totalMaxPoints} Punkte ({grade.percent}%)
            </span>
          </div>
        )}
      </div>

      {/* AUFGABE 1: RICHTIG / FALSCH */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-xs space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-3">
          <div>
            <div className="flex items-center gap-2">
              <Headphones className="h-4 w-4 text-[#0F2B5B]" aria-hidden="true" />
              <h3 className="text-base font-extrabold text-[#0F2B5B]">
                Aufgabe 1 · Richtig / Falsch ({listening.task1.points} Punkte · {listening.task1.trackLabel})
              </h3>
            </div>
            <p className="text-xs text-slate-600 mt-1">
              <strong>Situation:</strong> {listening.task1.situation} {listening.task1.instructions}
            </p>
          </div>
          {grade && (
            <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-extrabold text-[#0F2B5B]">
              {grade.task1.pointsEarned} / {grade.task1.maxPoints} Pkt.
            </span>
          )}
        </div>

        {/* Collapsible Transcript 1 */}
        <div className="rounded-xl border border-amber-200 bg-amber-50/60 overflow-hidden">
          <button
            type="button"
            data-testid="oesd-b2-toggle-transcript-1"
            aria-expanded={showTranscript1}
            onClick={() => setShowTranscript1((prev) => !prev)}
            className="w-full px-4 py-2.5 flex items-center justify-between gap-2 text-left text-xs font-extrabold text-[#78350F] hover:bg-amber-100/60 transition-colors cursor-pointer"
          >
            <span className="inline-flex items-center gap-2">
              <FileText className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>
                {showTranscript1
                  ? 'Transkription ausblenden (Aufgabe 1)'
                  : 'Transkription anzeigen · Hilfe ohne Audiodatei (Aufgabe 1)'}
              </span>
            </span>
            {showTranscript1 ? (
              <ChevronUp className="h-4 w-4 shrink-0" aria-hidden="true" />
            ) : (
              <ChevronDown className="h-4 w-4 shrink-0" aria-hidden="true" />
            )}
          </button>
          {showTranscript1 && (
            <div
              data-testid="oesd-b2-transcript-1-content"
              className="border-t border-amber-200 bg-white px-4 py-4 space-y-2.5 text-sm leading-relaxed text-slate-800 max-h-96 overflow-y-auto"
            >
              <p className="text-xs font-extrabold uppercase tracking-wider text-[#0F2B5B]">
                {listening.task1.transcriptTitle}
              </p>
              {listening.task1.transcriptIntro && (
                <p className="text-xs italic text-slate-600">{listening.task1.transcriptIntro}</p>
              )}
              {listening.task1.transcriptNote && (
                <p className="rounded-lg border border-blue-200 bg-blue-50 px-3 py-2 text-xs text-[#0F2B5B]">
                  {listening.task1.transcriptNote}
                </p>
              )}
              <div className="space-y-2 pt-1">
                {listening.task1.transcriptTurns.map((turn, idx) => (
                  <p key={idx}>
                    <strong className="text-[#0F2B5B]">{turn.speaker}:</strong> {turn.text}
                  </p>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* 10 R/F Statements grouped by Abschnitt */}
        <div className="space-y-4">
          {sections.map((sec) => (
            <div key={sec.label} className="space-y-2">
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#0F2B5B] bg-slate-100 px-3 py-1.5 rounded-lg">
                {sec.label}
              </h4>
              <div className="divide-y divide-slate-100 border border-slate-200 rounded-xl overflow-hidden">
                {sec.items.map((st) => {
                  const chosen = answers.listeningTask1[st.number];
                  const isChecked = grade !== null;
                  const isCorrect = grade?.task1.itemResults[String(st.number)] ?? false;
                  return (
                    <div
                      key={st.number}
                      className={`p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                        isChecked
                          ? isCorrect
                            ? 'bg-emerald-50/50'
                            : 'bg-rose-50/50'
                          : 'bg-white'
                      }`}
                    >
                      <div className="flex items-start gap-2.5 text-sm text-slate-800">
                        <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[#0F2B5B] text-white text-xs font-extrabold">
                          {st.number}
                        </span>
                        <div>
                          <p className="leading-snug">{st.statement}</p>
                          {isChecked && (
                            <p className="text-xs font-bold mt-1 flex items-center gap-1">
                              {isCorrect ? (
                                <>
                                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                                  <span className="text-emerald-700">
                                    Richtig ({st.correctAnswer === 'R' ? 'Richtig' : 'Falsch'})
                                  </span>
                                </>
                              ) : (
                                <>
                                  <XCircle className="h-3.5 w-3.5 text-rose-600" aria-hidden="true" />
                                  <span className="text-rose-700">
                                    Lösung: {st.correctAnswer === 'R' ? 'R (Richtig)' : 'F (Falsch)'}
                                  </span>
                                </>
                              )}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0 pl-8 sm:pl-0">
                        {(['R', 'F'] as TrueFalseChoice[]).map((choice) => {
                          const active = chosen === choice;
                          return (
                            <button
                              key={choice}
                              type="button"
                              aria-pressed={active}
                              aria-label={`Aussage ${st.number}: ${choice === 'R' ? 'Richtig' : 'Falsch'}`}
                              onClick={() =>
                                onUpdateAnswers((prev) => ({
                                  ...prev,
                                  listeningTask1: { ...prev.listeningTask1, [st.number]: choice },
                                }))
                              }
                              className={`min-w-[74px] rounded-lg border px-3 py-1.5 text-xs font-extrabold transition-colors cursor-pointer ${
                                active
                                  ? 'border-[#0F2B5B] bg-[#0F2B5B] text-white'
                                  : 'border-slate-300 bg-white text-slate-700 hover:border-[#0F2B5B]'
                              }`}
                            >
                              {choice === 'R' ? 'Richtig' : 'Falsch'}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* AUFGABE 2: TABELLE AUSFÜLLEN */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-xs space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-3">
          <div>
            <div className="flex items-center gap-2">
              <Headphones className="h-4 w-4 text-[#0F2B5B]" aria-hidden="true" />
              <h3 className="text-base font-extrabold text-[#0F2B5B]">
                Aufgabe 2 · Tabelle ausfüllen ({listening.task2.points} Punkte · {listening.task2.trackLabel})
              </h3>
            </div>
            <p className="text-xs text-slate-600 mt-1">
              <strong>Situation:</strong> {listening.task2.situation} {listening.task2.instructions}
            </p>
          </div>
          {grade && (
            <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-extrabold text-[#0F2B5B]">
              {grade.task2.correctItems}/{grade.task2.totalItems} Felder ({grade.task2.pointsEarned} /{' '}
              {grade.task2.maxPoints} Pkt.)
            </span>
          )}
        </div>

        {/* Collapsible Transcript 2 */}
        <div className="rounded-xl border border-amber-200 bg-amber-50/60 overflow-hidden">
          <button
            type="button"
            data-testid="oesd-b2-toggle-transcript-2"
            aria-expanded={showTranscript2}
            onClick={() => setShowTranscript2((prev) => !prev)}
            className="w-full px-4 py-2.5 flex items-center justify-between gap-2 text-left text-xs font-extrabold text-[#78350F] hover:bg-amber-100/60 transition-colors cursor-pointer"
          >
            <span className="inline-flex items-center gap-2">
              <FileText className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>
                {showTranscript2
                  ? 'Transkription ausblenden (Aufgabe 2)'
                  : 'Transkription anzeigen · Hilfe ohne Audiodatei (Aufgabe 2)'}
              </span>
            </span>
            {showTranscript2 ? (
              <ChevronUp className="h-4 w-4 shrink-0" aria-hidden="true" />
            ) : (
              <ChevronDown className="h-4 w-4 shrink-0" aria-hidden="true" />
            )}
          </button>
          {showTranscript2 && (
            <div
              data-testid="oesd-b2-transcript-2-content"
              className="border-t border-amber-200 bg-white px-4 py-4 space-y-2.5 text-sm leading-relaxed text-slate-800 max-h-96 overflow-y-auto"
            >
              <p className="text-xs font-extrabold uppercase tracking-wider text-[#0F2B5B]">
                {listening.task2.transcriptTitle}
              </p>
              {listening.task2.transcriptNote && (
                <p className="rounded-lg border border-blue-200 bg-blue-50 px-3 py-2 text-xs text-[#0F2B5B]">
                  {listening.task2.transcriptNote}
                </p>
              )}
              <div className="space-y-2 pt-1">
                {listening.task2.transcriptTurns.map((turn, idx) => (
                  <p key={idx}>
                    <strong className="text-[#0F2B5B]">{turn.speaker}:</strong> {turn.text}
                  </p>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* 3-Column Interactive Table */}
        <div className="overflow-x-auto rounded-xl border border-slate-200">
          <table className="w-full min-w-[680px] border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="bg-[#0F2B5B] text-white">
                <th className="p-3 text-left font-extrabold w-44">Kriterium</th>
                {listening.task2.columns.map((col) => (
                  <th key={col} className="p-3 text-left font-extrabold border-l border-white/15">
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {listening.task2.rows.map((row) => (
                <tr key={row.id} className="bg-white align-top">
                  <th
                    scope="row"
                    className="p-3 text-left font-bold text-[#0F2B5B] bg-slate-50/90 border-r border-slate-200"
                  >
                    {row.label}
                  </th>
                  {row.cells.map((cell, colIndex) => {
                    const key = makeListeningCellKey(row.id, colIndex);
                    const cellAns = answers.listeningTask2[key] ?? {};
                    const isChecked = grade !== null;
                    const isCorrect = grade?.task2.itemResults[key] ?? false;

                    return (
                      <td
                        key={key}
                        className={`p-3 border-l border-slate-200 space-y-1.5 ${
                          isChecked
                            ? isCorrect
                              ? 'bg-emerald-50/45'
                              : 'bg-rose-50/45'
                            : ''
                        }`}
                      >
                        {cell.kind === 'text' && (
                          <div className="space-y-1">
                            {cell.prefix && (
                              <span className="block text-xs font-semibold text-slate-600">
                                {cell.prefix}
                              </span>
                            )}
                            <div className="flex items-center gap-1.5">
                              <input
                                type="text"
                                aria-label={`${row.label} – ${listening.task2.columns[colIndex]}`}
                                value={cellAns.text ?? ''}
                                onChange={(e) =>
                                  updateTableCell(row.id, colIndex, (prev) => ({
                                    ...prev,
                                    text: e.target.value,
                                  }))
                                }
                                placeholder="..."
                                className="w-28 rounded-md border border-slate-300 bg-white px-2 py-1 text-xs font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
                              />
                              {cell.suffix && (
                                <span className="text-xs text-slate-600">{cell.suffix}</span>
                              )}
                            </div>
                          </div>
                        )}

                        {cell.kind === 'range' && (
                          <div className="space-y-1">
                            {cell.prefix && (
                              <span className="block text-xs font-semibold text-slate-600">
                                {cell.prefix}
                              </span>
                            )}
                            <div className="flex flex-wrap items-center gap-1">
                              {cell.rangeStartPrefix && (
                                <span className="text-xs text-slate-600">
                                  {cell.rangeStartPrefix}
                                </span>
                              )}
                              <input
                                type="text"
                                aria-label={`${row.label} Start – ${listening.task2.columns[colIndex]}`}
                                value={cellAns.rangeStart ?? ''}
                                onChange={(e) =>
                                  updateTableCell(row.id, colIndex, (prev) => ({
                                    ...prev,
                                    rangeStart: e.target.value,
                                  }))
                                }
                                placeholder="Start"
                                className="w-20 rounded-md border border-slate-300 bg-white px-2 py-1 text-xs font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
                              />
                              <span className="text-xs text-slate-600">
                                {cell.rangeSeparator ?? '–'}
                              </span>
                              <input
                                type="text"
                                aria-label={`${row.label} Ende – ${listening.task2.columns[colIndex]}`}
                                value={cellAns.rangeEnd ?? ''}
                                onChange={(e) =>
                                  updateTableCell(row.id, colIndex, (prev) => ({
                                    ...prev,
                                    rangeEnd: e.target.value,
                                  }))
                                }
                                placeholder="Ende"
                                className="w-20 rounded-md border border-slate-300 bg-white px-2 py-1 text-xs font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
                              />
                            </div>
                          </div>
                        )}

                        {cell.kind === 'checkboxes' && (
                          <div className="space-y-1">
                            {(cell.options ?? []).map((opt) => {
                              const checked = (cellAns.checkboxes ?? []).includes(opt);
                              return (
                                <label
                                  key={opt}
                                  className="flex items-center gap-2 text-xs text-slate-800 cursor-pointer"
                                >
                                  <input
                                    type="checkbox"
                                    checked={checked}
                                    onChange={() =>
                                      updateTableCell(row.id, colIndex, (prev) => {
                                        const current = new Set(prev.checkboxes ?? []);
                                        if (current.has(opt)) current.delete(opt);
                                        else current.add(opt);
                                        return { ...prev, checkboxes: Array.from(current) };
                                      })
                                    }
                                    className="accent-[#0F2B5B]"
                                  />
                                  <span>{opt}</span>
                                </label>
                              );
                            })}
                          </div>
                        )}

                        {cell.kind === 'radio' && (
                          <div className="space-y-1">
                            {(cell.options ?? []).map((opt) => {
                              const checked = cellAns.radio === opt;
                              return (
                                <label
                                  key={opt}
                                  className="flex items-center gap-2 text-xs text-slate-800 cursor-pointer"
                                >
                                  <input
                                    type="radio"
                                    name={`oesd-b2-${test.id}-l2-${key}`}
                                    checked={checked}
                                    onChange={() =>
                                      updateTableCell(row.id, colIndex, (prev) => ({
                                        ...prev,
                                        radio: opt,
                                      }))
                                    }
                                    className="accent-[#0F2B5B]"
                                  />
                                  <span>{opt}</span>
                                </label>
                              );
                            })}
                          </div>
                        )}

                        {isChecked && (
                          <p className="text-[11px] font-bold pt-1">
                            {isCorrect ? (
                              <span className="text-emerald-700">✓ Richtig</span>
                            ) : (
                              <span className="text-rose-700">
                                Lösung: {cell.officialDisplay}
                              </span>
                            )}
                          </p>
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Action Footer */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-xs">
        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 px-4 py-2 text-xs font-bold text-slate-700 transition-colors cursor-pointer"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          <span>Eingaben zurücksetzen</span>
        </button>

        <button
          type="button"
          data-testid="oesd-b2-evaluate-listening-btn"
          onClick={onEvaluate}
          className="inline-flex items-center gap-2 rounded-xl bg-[#D4AF37] hover:bg-[#EAB308] text-[#0F2B5B] px-5 py-2.5 text-sm font-extrabold shadow-xs transition-colors cursor-pointer"
        >
          <ClipboardCheck className="h-4 w-4" aria-hidden="true" />
          <span>Hörverstehen auswerten &amp; Lösungen prüfen</span>
        </button>
      </div>
    </div>
  );
}
