import React, { useState } from 'react';
import {
  Award,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  FileText,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { TelcExamEvaluation, TelcObjectivePartId } from '../../types/telcSimulator';
import { formatPointsDE } from '../../utils/telcSimulatorEngine';

interface TelcResultsDashboardProps {
  evaluation: TelcExamEvaluation;
  writingText: string;
  onRestart: () => void;
  onBackToHub: () => void;
}

export const TelcResultsDashboard: React.FC<TelcResultsDashboardProps> = ({
  evaluation,
  writingText,
  onRestart,
  onBackToHub,
}) => {
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'wrong' | TelcObjectivePartId>('all');
  const [expandedPart, setExpandedPart] = useState<Record<string, boolean>>({
    lv1: true,
    lv2: true,
    lv3: true,
    sb1: true,
    sb2: true,
  });

  const togglePart = (partId: string) => {
    setExpandedPart((prev) => ({ ...prev, [partId]: !prev[partId] }));
  };

  const visibleParts = evaluation.parts.filter((p) => {
    if (selectedFilter === 'all' || selectedFilter === 'wrong') return true;
    return p.partId === selectedFilter;
  });

  return (
    <div className="space-y-6" data-testid="telc-results-dashboard">
      {/* Top Status Banner */}
      <section className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-xs">
        <div
          className={`px-6 py-5 flex flex-wrap items-center justify-between gap-4 ${
            evaluation.passed
              ? 'bg-emerald-950 text-white'
              : 'bg-[#0B1426] text-white'
          }`}
        >
          <div className="space-y-1">
            <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-amber-300">
              Offizielle telc-Auswertung · Niveau {evaluation.level} ·{' '}
              {evaluation.mode === 'exam' ? 'Echte Prüfungssimulation' : 'Übungsmodus'}
            </p>
            <h2 className="text-xl sm:text-2xl font-extrabold">{evaluation.examTitle}</h2>
          </div>

          <div
            data-testid="telc-pass-badge"
            className={`inline-flex items-center gap-2.5 rounded-xl px-4 py-2.5 text-base font-extrabold border ${
              evaluation.passed
                ? 'bg-emerald-500/20 text-emerald-200 border-emerald-400/50'
                : 'bg-[#C81E1E]/25 text-red-100 border-red-400/50'
            }`}
          >
            {evaluation.passed ? (
              <CheckCircle2 className="w-5 h-5 text-emerald-300" />
            ) : (
              <XCircle className="w-5 h-5 text-red-300" />
            )}
            <span>{evaluation.passed ? 'Bestanden' : 'Nicht bestanden'}</span>
          </div>
        </div>

        <div className="p-6 space-y-6">
          {/* KPI Summary Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Gesamtpunktzahl (LV + SB)
              </p>
              <p className="mt-1 text-2xl font-extrabold text-[#0B1426]" data-testid="telc-total-points">
                {formatPointsDE(evaluation.totalEarnedPoints)}{' '}
                <span className="text-base font-semibold text-slate-500">
                  / {formatPointsDE(evaluation.totalMaxPoints)} Punkte
                </span>
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Prozentwert (Bestehensgrenze {evaluation.passThresholdPercentage} %)
              </p>
              <p
                className={`mt-1 text-2xl font-extrabold ${
                  evaluation.passed ? 'text-emerald-700' : 'text-[#C81E1E]'
                }`}
                data-testid="telc-total-percentage"
              >
                {evaluation.percentage.toFixed(1).replace('.', ',')} %
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Schriftlicher Ausdruck (Selbstkontrolle)
              </p>
              <p className="mt-1 text-2xl font-extrabold text-[#0B1426]">
                {evaluation.writingWordCount}{' '}
                <span className="text-base font-semibold text-slate-500">
                  Wörter · {evaluation.writingCriteriaChecked}/{evaluation.writingCriteriaTotal} Kriterien
                </span>
              </p>
            </div>
          </div>

          {/* Official telc Score Table */}
          <div className="overflow-x-auto rounded-xl border border-slate-200">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-slate-100 text-[#0B1426] border-b border-slate-200">
                  <th className="px-4 py-3 font-extrabold">Prüfungsteil</th>
                  <th className="px-4 py-3 font-extrabold text-center">Richtig</th>
                  <th className="px-4 py-3 font-extrabold text-right">Erreichte Punkte</th>
                  <th className="px-4 py-3 font-extrabold text-right">Maximal</th>
                  <th className="px-4 py-3 font-extrabold text-right">Anteil</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                {evaluation.parts.map((part) => (
                  <tr key={part.partId} className="hover:bg-slate-50">
                    <td className="px-4 py-3 font-bold text-[#0B1426]">{part.label}</td>
                    <td className="px-4 py-3 text-center font-semibold text-slate-700">
                      {part.correctCount} / {part.totalItems}
                    </td>
                    <td className="px-4 py-3 text-right font-extrabold text-[#0B1426]">
                      {formatPointsDE(part.earnedPoints)}
                    </td>
                    <td className="px-4 py-3 text-right text-slate-600">
                      {formatPointsDE(part.maxPoints)}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <span
                        className={`inline-block rounded-lg px-2.5 py-0.5 text-xs font-extrabold ${
                          part.percentage >= 60
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-red-100 text-[#C81E1E]'
                        }`}
                      >
                        {part.percentage.toFixed(1).replace('.', ',')} %
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="bg-[#0B1426] text-white font-extrabold">
                  <td className="px-4 py-3.5">Gesamtergebnis (Leseverstehen + Sprachbausteine)</td>
                  <td className="px-4 py-3.5 text-center">
                    {evaluation.parts.reduce((s, p) => s + p.correctCount, 0)} /{' '}
                    {evaluation.parts.reduce((s, p) => s + p.totalItems, 0)}
                  </td>
                  <td className="px-4 py-3.5 text-right text-amber-300">
                    {formatPointsDE(evaluation.totalEarnedPoints)}
                  </td>
                  <td className="px-4 py-3.5 text-right">
                    {formatPointsDE(evaluation.totalMaxPoints)}
                  </td>
                  <td className="px-4 py-3.5 text-right text-amber-300">
                    {evaluation.percentage.toFixed(1).replace('.', ',')} %
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>

          {/* Constructive Recommendation */}
          <div className="rounded-xl border border-amber-300 bg-amber-50 p-4 flex items-start gap-3">
            <Award className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <p className="text-sm font-extrabold text-[#0B1426]">Empfehlung zur weiteren Vorbereitung</p>
              <p className="text-sm text-slate-800 leading-relaxed">{evaluation.recommendation}</p>
            </div>
          </div>

          {/* Writing Comparison: Student Text vs. Official Musterlösung */}
          {(writingText.trim().length > 0 || evaluation.writingSampleSolution.trim().length > 0) && (
            <div
              className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 space-y-3"
              data-testid="telc-results-writing-comparison"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-sm font-extrabold text-[#0B1426] inline-flex items-center gap-2">
                  <FileText className="w-4 h-4 text-[#C81E1E]" />
                  Schriftlicher Ausdruck – Vergleich mit Musterlösung ({evaluation.writingTopicTitle})
                </p>
                <span className="text-xs font-bold text-slate-600">
                  {evaluation.writingWordCount} Wörter · {evaluation.writingCriteriaChecked} von{' '}
                  {evaluation.writingCriteriaTotal} telc-Kriterien abgehakt
                </span>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                    Ihr verfasster Text
                  </p>
                  <pre className="whitespace-pre-wrap font-sans text-sm text-slate-800 bg-white border border-slate-200 rounded-xl p-4 leading-relaxed min-h-40">
                    {writingText.trim().length > 0
                      ? writingText
                      : 'Sie haben in diesem Durchgang keinen Text im Schriftlichen Ausdruck verfasst.'}
                  </pre>
                </div>

                {evaluation.writingSampleSolution.trim().length > 0 && (
                  <div className="space-y-1.5">
                    <p className="text-xs font-extrabold uppercase tracking-wider text-emerald-700">
                      Offizielle Musterlösung (Vergleich)
                    </p>
                    <pre className="whitespace-pre-wrap font-sans text-sm text-slate-900 bg-emerald-50/50 border border-emerald-200 rounded-xl p-4 leading-relaxed min-h-40">
                      {evaluation.writingSampleSolution}
                    </pre>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={onRestart}
              className="inline-flex items-center gap-2 rounded-xl bg-[#0B1426] px-5 py-2.5 text-sm font-extrabold text-white hover:bg-slate-800 transition cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              Diesen Modelltest erneut starten
            </button>
            <button
              type="button"
              onClick={onBackToHub}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-extrabold text-[#0B1426] hover:bg-slate-50 transition cursor-pointer"
            >
              Zurück zur telc-Übersicht
            </button>
          </div>
        </div>
      </section>

      {/* Detailed Question-by-Question Review */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-lg font-extrabold text-[#0B1426]">
              Detaillierte Aufgabenanalyse &amp; Lösungsbegründungen
            </h3>
            <p className="text-sm text-slate-600">
              Vergleichen Sie jede gewählte Antwort mit der offiziellen Lösung und der Begründung.
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {[
              { id: 'all', label: 'Alle Aufgaben' },
              { id: 'wrong', label: 'Nur Fehler' },
              ...evaluation.parts.map((p) => ({ id: p.partId, label: p.shortLabel })),
            ].map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setSelectedFilter(f.id as typeof selectedFilter)}
                className={`rounded-lg px-3 py-1.5 text-xs font-extrabold transition cursor-pointer ${
                  selectedFilter === f.id
                    ? 'bg-[#0B1426] text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          {visibleParts.map((part) => {
            const filteredItems =
              selectedFilter === 'wrong' ? part.items.filter((i) => !i.isCorrect) : part.items;
            const isOpen = expandedPart[part.partId] ?? true;

            return (
              <div
                key={part.partId}
                className="rounded-xl border border-slate-200 overflow-hidden bg-white"
              >
                <button
                  type="button"
                  onClick={() => togglePart(part.partId)}
                  className="w-full flex items-center justify-between gap-3 bg-slate-50 px-4 py-3.5 text-left hover:bg-slate-100 transition cursor-pointer"
                >
                  <div>
                    <span className="text-sm font-extrabold text-[#0B1426]">{part.label}</span>
                    <span className="ml-3 text-xs font-bold text-slate-600">
                      {formatPointsDE(part.earnedPoints)} / {formatPointsDE(part.maxPoints)} Punkte
                    </span>
                  </div>
                  {isOpen ? (
                    <ChevronUp className="w-4 h-4 text-slate-500" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-slate-500" />
                  )}
                </button>

                {isOpen && (
                  <div className="divide-y divide-slate-200">
                    {filteredItems.length === 0 ? (
                      <p className="px-4 py-4 text-sm font-semibold text-emerald-700">
                        Alle Aufgaben in diesem Prüfungsteil wurden richtig gelöst.
                      </p>
                    ) : (
                      filteredItems.map((item) => (
                        <div key={`${part.partId}-${item.itemId}`} className="p-4 space-y-2.5">
                          <div className="flex flex-wrap items-start justify-between gap-2">
                            <div className="space-y-0.5">
                              <span className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                                {item.numberLabel}
                              </span>
                              <p className="text-sm font-bold text-[#0B1426]">
                                {item.promptSummary}
                              </p>
                            </div>
                            <span
                              className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-extrabold ${
                                item.isCorrect
                                  ? 'bg-emerald-100 text-emerald-800'
                                  : 'bg-red-100 text-[#C81E1E]'
                              }`}
                            >
                              {item.isCorrect ? (
                                <CheckCircle2 className="w-3.5 h-3.5" />
                              ) : (
                                <XCircle className="w-3.5 h-3.5" />
                              )}
                              +{formatPointsDE(item.earnedPoints)} / {formatPointsDE(item.maxPoints)} Pkt.
                            </span>
                          </div>

                          <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs">
                            <div
                              className={`rounded-lg border px-3 py-2 ${
                                item.isCorrect
                                  ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                                  : 'border-red-200 bg-red-50 text-red-900'
                              }`}
                            >
                              <span className="font-extrabold">Ihre Antwort: </span>
                              <span>{item.chosenDisplay}</span>
                            </div>
                            <div className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-slate-900">
                              <span className="font-extrabold">Richtige Lösung: </span>
                              <span>{item.correctDisplay}</span>
                            </div>
                          </div>

                          <p className="text-xs sm:text-sm text-slate-700 bg-[#F8FAFC] border-l-3 border-amber-400 px-3 py-2 rounded-r-lg leading-relaxed">
                            <span className="font-extrabold text-[#0B1426]">Begründung: </span>
                            {item.explanation}
                          </p>
                        </div>
                      ))
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
