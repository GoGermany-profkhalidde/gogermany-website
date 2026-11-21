import { ArrowLeft, Check, CheckCircle2, ClipboardList, Lightbulb } from 'lucide-react';
import { useState } from 'react';
import type { TippsExercise } from '../../types/exam';
import { ExerciseShell } from './ExerciseShell';

interface TippsViewProps {
  exercise: TippsExercise;
  isCompleted: boolean;
  onMarkCompleted: () => void;
  onBackToCatalog: () => void;
  onBackToHome: () => void;
}

export function TippsView({
  exercise,
  isCompleted,
  onMarkCompleted,
  onBackToCatalog,
  onBackToHome,
}: TippsViewProps) {
  const [checkedItems, setCheckedItems] = useState<Record<number, boolean>>({});

  const toggleItem = (idx: number) => {
    setCheckedItems((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const checkedCount = exercise.checklist.filter((_, idx) => checkedItems[idx]).length;

  return (
    <ExerciseShell
      level={exercise.level}
      categoryTitle="Unsere Tipps"
      title={exercise.title}
      subtitle={`Offizielle Prüfungsorientierung & Checkliste für TELC Deutsch ${exercise.level}`}
      onBackToCatalog={onBackToCatalog}
      onBackToHome={onBackToHome}
    >
      {/* Summary Card */}
      <section className="rounded-xl border border-slate-200 bg-white p-6">
        <p className="text-sm leading-relaxed text-slate-700">{exercise.summary}</p>

        {/* Official TELC Structure Table */}
        <h2 className="mt-6 font-display text-base font-bold text-[#162647]">
          Prüfungsaufbau, Zeiten &amp; Punkteverteilung ({exercise.level})
        </h2>
        <div className="mt-3 overflow-x-auto rounded-xl border border-slate-200">
          <table className="w-full min-w-[540px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-xs font-bold uppercase tracking-wider text-slate-600">
                <th className="px-4 py-3">Prüfungsteil</th>
                <th className="px-4 py-3">Zeit</th>
                <th className="px-4 py-3">Punkte / Ziel</th>
                <th className="px-4 py-3">Inhaltlicher Schwerpunkt</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {exercise.examStructure.map((row, i) => (
                <tr key={i} className="hover:bg-slate-50/70">
                  <td className="px-4 py-3 font-semibold text-[#162647]">{row.part}</td>
                  <td className="px-4 py-3 font-mono text-xs text-slate-700 whitespace-nowrap tabular-nums">
                    {row.duration}
                  </td>
                  <td className="px-4 py-3 font-mono text-xs font-semibold text-[#C81E1E] whitespace-nowrap tabular-nums">
                    {row.points}
                  </td>
                  <td className="px-4 py-3 text-xs leading-relaxed text-slate-700">
                    {row.focus}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Strategic Tips Grid */}
      <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
        {exercise.strategies.map((strat, idx) => (
          <section
            key={idx}
            className="rounded-xl border border-slate-200 bg-white p-6"
          >
            <div className="flex items-center gap-2.5">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#162647] text-[#FBBF24]">
                <Lightbulb className="h-4 w-4" aria-hidden="true" />
              </span>
              <h2 className="font-display text-base font-bold text-[#162647]">
                {strat.heading}
              </h2>
            </div>

            <ul className="mt-4 space-y-2.5">
              {strat.tips.map((tip, tIdx) => (
                <li
                  key={tIdx}
                  className="flex items-start gap-2.5 rounded-lg border border-slate-100 bg-slate-50/70 p-3 text-sm leading-relaxed text-slate-700"
                >
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C81E1E]" />
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      {/* Interactive Checklist */}
      <section className="mt-6 rounded-xl border border-slate-200 bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <ClipboardList className="h-5 w-5 text-[#C81E1E]" aria-hidden="true" />
            <h2 className="font-display text-base font-bold text-[#162647]">
              Ihre persönliche Prüfungs-Checkliste
            </h2>
          </div>
          <span className="font-mono text-xs font-semibold text-slate-600 tabular-nums">
            {checkedCount} / {exercise.checklist.length} abgehakt
          </span>
        </div>

        <div className="mt-4 space-y-2.5">
          {exercise.checklist.map((item, idx) => {
            const done = Boolean(checkedItems[idx]);
            return (
              <button
                key={idx}
                type="button"
                onClick={() => toggleItem(idx)}
                aria-pressed={done}
                className={`flex w-full items-center gap-3 rounded-lg border px-4 py-3 text-left text-sm transition-colors ${
                  done
                    ? 'border-emerald-300 bg-emerald-50 text-emerald-950'
                    : 'border-slate-200 bg-slate-50/70 text-slate-800 hover:border-[#162647]'
                }`}
              >
                <span
                  className={`flex h-5 w-5 shrink-0 items-center justify-center rounded border ${
                    done
                      ? 'border-emerald-600 bg-emerald-600 text-white'
                      : 'border-slate-300 bg-white'
                  }`}
                >
                  {done && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
                </span>
                <span>{item}</span>
              </button>
            );
          })}
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={onMarkCompleted}
            className={`inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold transition-colors ${
              isCompleted
                ? 'border border-emerald-300 bg-emerald-50 text-emerald-900'
                : 'bg-[#162647] text-white hover:bg-[#1E345E]'
            }`}
          >
            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
            <span>
              {isCompleted
                ? 'Leitfaden als bearbeitet gespeichert'
                : 'Leitfaden als bearbeitet markieren'}
            </span>
          </button>
          <button
            type="button"
            onClick={onBackToCatalog}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Zurück zur Übersicht</span>
          </button>
        </div>
      </section>
    </ExerciseShell>
  );
}
