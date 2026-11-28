import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  Award,
  CheckSquare,
  Clock,
  Scale,
  Square,
  Target,
} from 'lucide-react';
import {
  EXAM_READINESS_CHECKLIST,
  LEVEL_EXAM_STRATEGIES,
  PROVIDER_COMPARISON_BILINGUAL_ROWS,
} from '../../data/examCenter/examMasteryData';
import type { ExamCenterLevel } from '../../types/examCenter';
import { BidiArabicText } from '../learningCenter/BidiArabicText';

const CHECKLIST_STORAGE_KEY = 'gogermany-exam-readiness-checklist-v1';
const LEVELS: ExamCenterLevel[] = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

interface ExamStrategyHubViewProps {
  selectedLevel: ExamCenterLevel;
  onSelectLevel: (level: ExamCenterLevel) => void;
}

export const ExamStrategyHubView: React.FC<ExamStrategyHubViewProps> = ({
  selectedLevel,
  onSelectLevel,
}) => {
  const [checkedIds, setCheckedIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(CHECKLIST_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as string[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(CHECKLIST_STORAGE_KEY, JSON.stringify(checkedIds));
    } catch {
      // ignore storage errors
    }
  }, [checkedIds]);

  const strategy = LEVEL_EXAM_STRATEGIES[selectedLevel];

  const toggleChecklistItem = (id: string) => {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const readinessPct = Math.round(
    (checkedIds.length / EXAM_READINESS_CHECKLIST.length) * 100
  );

  return (
    <div className="space-y-8" data-testid="exam-strategy-hub-view">
      {/* Level Picker & Blueprint Header */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-4 shadow-xs">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1">
            <p className="text-xs font-extrabold uppercase tracking-wider text-[#C81E1E]">
              Prüfungs-Strategie &amp; Anbietervergleich · Goethe · telc · ÖSD
            </p>
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#0B1426]">
              {strategy.headlineDe}
            </h2>
            <p dir="rtl" lang="ar" className="text-sm font-semibold text-slate-600">
              {strategy.headlineAr}
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {LEVELS.map((lvl) => (
              <button
                key={lvl}
                type="button"
                data-testid={`strategy-level-${lvl}`}
                onClick={() => onSelectLevel(lvl)}
                className={`rounded-xl border px-3.5 py-2 text-xs font-extrabold transition cursor-pointer ${
                  selectedLevel === lvl
                    ? 'border-[#0B1426] bg-[#0B1426] text-white'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                }`}
              >
                {lvl}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 0. Global Bilingual Comparison: Goethe-Institut vs. telc vs. ÖSD (DE + AR) */}
      <section
        data-testid="bilingual-provider-comparison"
        className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-xs"
      >
        <div className="px-5 py-4 bg-[#0B1426] text-white flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Scale className="h-4 w-4 text-[#FBBF24] shrink-0" />
            <h3 dir="ltr" className="text-base font-extrabold">
              Gesamtvergleich (DE + AR): Goethe-Institut vs. telc vs. ÖSD
            </h3>
          </div>
          <p dir="rtl" lang="ar" className="text-xs font-bold text-amber-300">
            <BidiArabicText text="مقارنة شاملة بين Goethe و telc و ÖSD (النقاط، النجاح، الإعادة والاعتراف)" />
          </p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-xs font-extrabold uppercase tracking-wider text-slate-600">
                <th className="px-4 py-3 w-[22%]">Kriterium / المعيار</th>
                <th className="px-4 py-3 text-emerald-900 w-[26%]">Goethe-Institut</th>
                <th className="px-4 py-3 text-rose-900 w-[26%]">telc</th>
                <th className="px-4 py-3 text-sky-900 w-[26%]">ÖSD</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs sm:text-sm text-slate-800">
              {PROVIDER_COMPARISON_BILINGUAL_ROWS.map((row) => (
                <tr key={row.id} className="hover:bg-slate-50/70 align-top">
                  <td className="px-4 py-3.5 space-y-1">
                    <p dir="ltr" className="font-extrabold text-[#0B1426]">
                      {row.criterionDe}
                    </p>
                    <p dir="rtl" lang="ar" className="text-xs font-semibold text-slate-600">
                      <BidiArabicText text={row.criterionAr} />
                    </p>
                  </td>
                  <td className="px-4 py-3.5 space-y-1">
                    <p dir="ltr" className="font-medium text-slate-900">
                      {row.goetheDe}
                    </p>
                    <p dir="rtl" lang="ar" className="text-xs text-emerald-950/90 leading-relaxed">
                      <BidiArabicText text={row.goetheAr} />
                    </p>
                  </td>
                  <td className="px-4 py-3.5 space-y-1">
                    <p dir="ltr" className="font-medium text-slate-900">
                      {row.telcDe}
                    </p>
                    <p dir="rtl" lang="ar" className="text-xs text-rose-950/90 leading-relaxed">
                      <BidiArabicText text={row.telcAr} />
                    </p>
                  </td>
                  <td className="px-4 py-3.5 space-y-1">
                    <p dir="ltr" className="font-medium text-slate-900">
                      {row.oesdDe}
                    </p>
                    <p dir="rtl" lang="ar" className="text-xs text-sky-950/90 leading-relaxed">
                      <BidiArabicText text={row.oesdAr} />
                    </p>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 1. Level-Specific Goethe vs. telc vs. ÖSD Comparison Table */}
      <section className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-xs">
        <div className="px-5 py-4 bg-slate-900 text-white flex items-center gap-2">
          <Scale className="h-4 w-4 text-[#FBBF24]" />
          <h3 className="text-base font-extrabold">
            Direkter Vergleich für Niveau {selectedLevel}: Goethe-Institut vs. telc vs. ÖSD
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-xs font-extrabold uppercase tracking-wider text-slate-600">
                <th className="px-5 py-3">Kriterium</th>
                <th className="px-5 py-3 text-emerald-900">Goethe-Institut</th>
                <th className="px-5 py-3 text-rose-900">telc</th>
                <th className="px-5 py-3 text-sky-900">ÖSD</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm text-slate-800">
              {strategy.goetheVsTelcVsOesd.map((row, idx) => (
                <tr key={idx} className="hover:bg-slate-50/70">
                  <td className="px-5 py-3.5 font-bold text-[#0B1426]">{row.aspectDe}</td>
                  <td className="px-5 py-3.5">{row.goethe}</td>
                  <td className="px-5 py-3.5">{row.telc}</td>
                  <td className="px-5 py-3.5">{row.oesd}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 2. Time Management Plan + Examiner Rubric */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <section className="lg:col-span-7 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-4">
          <h3 className="text-lg font-extrabold text-[#0B1426] flex items-center gap-2">
            <Clock className="h-5 w-5 text-[#C81E1E]" />
            <span>Zeitmanagement-Plan für {selectedLevel}</span>
          </h3>
          <div className="space-y-3">
            {strategy.timePlan.map((item, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-1.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-sm font-extrabold text-[#0B1426]">{item.partDe}</p>
                  <span className="text-xs font-bold text-[#C81E1E]">{item.budgetDe}</span>
                </div>
                <p className="text-xs text-slate-800 leading-relaxed">{item.tacticDe}</p>
                <p dir="rtl" lang="ar" className="text-xs text-slate-600 leading-relaxed">
                  {item.tacticAr}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="lg:col-span-5 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-4">
          <h3 className="text-lg font-extrabold text-[#0B1426] flex items-center gap-2">
            <Award className="h-5 w-5 text-[#FBBF24]" />
            <span>Was Prüfer wirklich bewerten ({selectedLevel})</span>
          </h3>
          <div className="space-y-3">
            {strategy.examinerRubric.map((rubric, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-slate-200 bg-white p-4 space-y-1.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="text-sm font-extrabold text-[#0B1426]">{rubric.criterionDe}</p>
                  <span dir="rtl" lang="ar" className="text-xs font-semibold text-slate-500">
                    {rubric.criterionAr}
                  </span>
                </div>
                <p className="text-xs text-slate-700 leading-relaxed">
                  {rubric.howToScoreFullMarksDe}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* 3. Fatal Exam Mistakes to Avoid */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-4">
        <h3 className="text-lg font-extrabold text-[#0B1426] flex items-center gap-2">
          <AlertTriangle className="h-5 w-5 text-[#C81E1E]" />
          <span>Typische Prüfungsfallen auf Niveau {selectedLevel} vermeiden</span>
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {strategy.fatalMistakes.map((err, idx) => (
            <div
              key={idx}
              className="rounded-xl border border-rose-200 bg-rose-50/40 p-4 space-y-2"
            >
              <p className="text-sm font-extrabold text-rose-950">Falle: {err.mistakeDe}</p>
              <p className="text-xs font-semibold text-emerald-900">Lösung: {err.fixDe}</p>
              <p dir="rtl" lang="ar" className="text-xs text-slate-700">
                {err.fixAr}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Interactive Exam-Day Readiness Checklist */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-lg font-extrabold text-[#0B1426] flex items-center gap-2">
              <Target className="h-5 w-5 text-emerald-700" />
              <span>Mein Prüfungs-Countdown · Checkliste (gespeichert)</span>
            </h3>
            <p className="text-xs text-slate-600 mt-0.5">
              Hake jeden Meilenstein ab, um optimal vorbereitet in deine Goethe-, telc- oder ÖSD-Prüfung zu gehen.
            </p>
          </div>
          <div className="text-right">
            <span className="text-lg font-extrabold text-emerald-700 tabular-nums">
              {readinessPct}% bereit
            </span>
            <p className="text-[11px] font-semibold text-slate-500 tabular-nums">
              {checkedIds.length} / {EXAM_READINESS_CHECKLIST.length} Schritte erledigt
            </p>
          </div>
        </div>

        <div className="h-2.5 w-full rounded-full bg-slate-100 overflow-hidden">
          <div
            className="h-full bg-emerald-600 transition-all"
            style={{ width: `${readinessPct}%` }}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
          {EXAM_READINESS_CHECKLIST.map((step) => {
            const done = checkedIds.includes(step.id);
            return (
              <button
                key={step.id}
                type="button"
                data-testid={`readiness-item-${step.id}`}
                onClick={() => toggleChecklistItem(step.id)}
                className={`rounded-xl border p-3.5 text-left transition flex items-start gap-3 cursor-pointer ${
                  done
                    ? 'border-emerald-300 bg-emerald-50/50 text-emerald-950'
                    : 'border-slate-200 bg-white text-slate-800 hover:border-slate-300'
                }`}
              >
                {done ? (
                  <CheckSquare className="h-5 w-5 text-emerald-700 shrink-0 mt-0.5" />
                ) : (
                  <Square className="h-5 w-5 text-slate-400 shrink-0 mt-0.5" />
                )}
                <div className="space-y-1 min-w-0">
                  <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#C81E1E]">
                    {step.phaseDe}
                  </p>
                  <p className={`text-xs font-bold leading-snug ${done ? 'line-through opacity-75' : ''}`}>
                    {step.textDe}
                  </p>
                  <p dir="rtl" lang="ar" className="text-[11px] text-slate-600 leading-snug">
                    {step.textAr}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
};
