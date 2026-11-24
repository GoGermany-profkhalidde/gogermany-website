import React, { useMemo, useState } from 'react';
import {
  Award,
  BarChart3,
  Bookmark,
  CheckCircle2,
  Clock,
  Languages,
  Loader2,
  RotateCcw,
  Sparkles,
  Trash2,
  TrendingUp,
} from 'lucide-react';
import type {
  ExamCenterAttemptRecord,
  ExamCenterLevel,
  ExamCenterProvider,
  ExamCenterSkill,
  SavedExamQuestionBookmark,
} from '../../types/examCenter';
import { computeStudentExamDashboard } from '../../utils/examCenterEngine';
import { requestExamCenterStudyPlan } from '../../utils/examCenterStorage';
import { PROVIDER_META } from '../../data/examCenter/formatsCatalog';

interface ExamStudentDashboardProps {
  attempts: ExamCenterAttemptRecord[];
  bookmarks: SavedExamQuestionBookmark[];
  onRemoveBookmark: (bm: SavedExamQuestionBookmark) => void;
  onLaunchExamById: (examId: string, mode: 'exam' | 'training') => void;
  selectedLevel: ExamCenterLevel;
  selectedProvider: ExamCenterProvider | 'all';
}

const SKILL_LABELS: Record<ExamCenterSkill, string> = {
  lesen: 'Lesen',
  sprachbausteine: 'Sprachbausteine',
  hoeren: 'Hören',
  schreiben: 'Schreiben',
  sprechen: 'Sprechen',
};

export const ExamStudentDashboard: React.FC<ExamStudentDashboardProps> = ({
  attempts,
  bookmarks,
  onRemoveBookmark,
  onLaunchExamById,
  selectedLevel,
  selectedProvider,
}) => {
  const [showArabic, setShowArabic] = useState(false);
  const [loadingPlan, setLoadingPlan] = useState(false);
  const [planError, setPlanError] = useState<string | null>(null);
  const [aiPlan, setAiPlan] = useState<{
    headlineDe: string;
    headlineAr: string;
    days: {
      dayLabel: string;
      focusSkill: string;
      taskDe: string;
      taskAr: string;
      minutes: number;
    }[];
  } | null>(null);

  const stats = useMemo(() => computeStudentExamDashboard(attempts), [attempts]);

  const handleGenerateAiPlan = async () => {
    setPlanError(null);
    setLoadingPlan(true);
    try {
      const plan = await requestExamCenterStudyPlan({
        level: selectedLevel,
        provider: selectedProvider === 'all' ? 'goethe' : selectedProvider,
        totalAttempts: stats.totalAttempts,
        passRatePercent: stats.passRatePercent,
        weakSkills: stats.weakestSkills.map((s) => `${SKILL_LABELS[s.skill]} (${s.average}%)`),
        strongSkills: stats.strongestSkills.map((s) => `${SKILL_LABELS[s.skill]} (${s.average}%)`),
      });
      setAiPlan(plan);
    } catch (err) {
      setPlanError(err instanceof Error ? err.message : 'Lernplan konnte nicht erstellt werden.');
    } finally {
      setLoadingPlan(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Row */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-2xl font-extrabold text-[#0B1426]">
            Mein persönliches Prüfungs-Dashboard
          </h2>
          <p className="text-sm text-slate-600 mt-0.5">
            Alle absolvierten Prüfungen, Ergebnisse nach Fertigkeiten, Schwächen, gemerkte Aufgaben & Lernplan.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowArabic((v) => !v)}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold bg-white border border-slate-300 text-[#0B1426] hover:bg-slate-50 cursor-pointer"
        >
          <Languages className="w-4 h-4" />
          {showArabic ? 'Arabisch ausblenden' : 'Erklärungen auf Arabisch anzeigen'}
        </button>
      </div>

      {/* KPI Row */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-xs">
          <p className="text-xs font-bold text-slate-500 uppercase flex items-center gap-1.5">
            <Award className="w-4 h-4 text-amber-600" /> Absolvierte Tests
          </p>
          <p className="text-3xl font-extrabold text-[#0B1426] mt-1">{stats.totalAttempts}</p>
          <p className="text-xs text-slate-500 mt-0.5">
            Bestehensquote: {stats.passRatePercent} %
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-xs">
          <p className="text-xs font-bold text-emerald-700 uppercase flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4" /> Richtige Antworten
          </p>
          <p className="text-3xl font-extrabold text-emerald-800 mt-1">
            {stats.totalCorrectAnswers}
          </p>
          <p className="text-xs text-slate-500 mt-0.5">
            Falsch: {stats.totalWrongAnswers}
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-xs">
          <p className="text-xs font-bold text-slate-500 uppercase flex items-center gap-1.5">
            <Clock className="w-4 h-4 text-sky-700" /> Ø Bearbeitungszeit
          </p>
          <p className="text-3xl font-extrabold text-[#0B1426] mt-1">
            {stats.averageDurationMinutes} <span className="text-base font-bold">Min.</span>
          </p>
          <p className="text-xs text-slate-500 mt-0.5">pro Durchgang</p>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-xs">
          <p className="text-xs font-bold text-slate-500 uppercase flex items-center gap-1.5">
            <RotateCcw className="w-4 h-4 text-indigo-700" /> Wiederholte Tests
          </p>
          <p className="text-3xl font-extrabold text-[#0B1426] mt-1">
            {stats.repeatedExamsCount}
          </p>
          <p className="text-xs text-slate-500 mt-0.5">mehrfach geübt</p>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-xs col-span-2 lg:col-span-1">
          <p className="text-xs font-bold text-slate-500 uppercase flex items-center gap-1.5">
            <Bookmark className="w-4 h-4 text-amber-600" /> Gespeicherte Fragen
          </p>
          <p className="text-3xl font-extrabold text-[#0B1426] mt-1">{bookmarks.length}</p>
          <p className="text-xs text-slate-500 mt-0.5">zum Wiederholen</p>
        </div>
      </div>

      {/* Results by Skill + Automatic Study Plan */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
          <h3 className="font-bold text-lg text-[#0B1426] flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-[#C81E1E]" />
            Ergebnisse nach Fertigkeiten
          </h3>
          <div className="space-y-3.5">
            {(Object.keys(SKILL_LABELS) as ExamCenterSkill[]).map((skill) => {
              const avg = stats.skillAverages[skill];
              return (
                <div key={skill} className="space-y-1">
                  <div className="flex justify-between text-sm font-semibold">
                    <span className="text-slate-800">{SKILL_LABELS[skill]}</span>
                    <span
                      className={
                        avg === null
                          ? 'text-slate-400'
                          : avg >= 60
                            ? 'text-emerald-700'
                            : 'text-rose-700'
                      }
                    >
                      {avg === null ? 'Noch nicht getestet' : `${avg} %`}
                    </span>
                  </div>
                  <div className="h-3 rounded-full bg-slate-100 overflow-hidden border border-slate-200">
                    <div
                      className={`h-full transition-all ${
                        avg === null
                          ? 'bg-slate-200'
                          : avg >= 75
                            ? 'bg-emerald-600'
                            : avg >= 60
                              ? 'bg-amber-500'
                              : 'bg-rose-600'
                      }`}
                      style={{ width: `${avg ?? 0}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Personalized Study Plan */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-bold text-lg text-[#0B1426] flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-emerald-700" />
              Persönlicher Lernplan
            </h3>
            <button
              type="button"
              disabled={loadingPlan}
              onClick={handleGenerateAiPlan}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-[#0B1426] text-white hover:bg-slate-800 disabled:opacity-50 cursor-pointer"
            >
              {loadingPlan ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              )}
              7-Tage KI-Lernplan erstellen
            </button>
          </div>

          {planError && (
            <p className="text-xs text-rose-700 bg-rose-50 border border-rose-200 p-3 rounded-xl">
              {planError}
            </p>
          )}

          {stats.studyPlanSteps.length === 0 ? (
            <p className="text-sm text-slate-600 bg-slate-50 border border-slate-200 rounded-xl p-4">
              Absolvieren Sie Ihre erste Modellprüfung im Prüfungszentrum – danach erstellt das System automatisch Ihren Schwächen-Fokusplan.
            </p>
          ) : (
            <div className="space-y-3">
              {stats.studyPlanSteps.map((step, i) => (
                <div key={i} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-bold text-sm text-[#0B1426]">{step.titleDe}</span>
                    <span
                      className={`text-[11px] font-bold px-2 py-0.5 rounded ${
                        step.priority === 'Hoch'
                          ? 'bg-rose-100 text-rose-800'
                          : step.priority === 'Mittel'
                            ? 'bg-amber-100 text-amber-900'
                            : 'bg-emerald-100 text-emerald-900'
                      }`}
                    >
                      Priorität: {step.priority}
                    </span>
                  </div>
                  <p className="text-xs text-slate-700">{step.actionDe}</p>
                  {showArabic && (
                    <p dir="rtl" className="text-xs text-sky-900 pt-1 border-t border-slate-200">
                      {step.titleAr}: {step.actionAr}
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}

          {aiPlan && (
            <div className="pt-3 border-t border-slate-200 space-y-2.5">
              <p className="font-bold text-sm text-[#0B1426]">{aiPlan.headlineDe}</p>
              {showArabic && (
                <p dir="rtl" className="text-xs text-sky-900">
                  {aiPlan.headlineAr}
                </p>
              )}
              <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
                {aiPlan.days.map((d, idx) => (
                  <div key={idx} className="p-3 rounded-xl bg-amber-50/60 border border-amber-200 text-xs space-y-1">
                    <div className="flex justify-between font-bold text-[#0B1426]">
                      <span>
                        {d.dayLabel} · {d.focusSkill}
                      </span>
                      <span>{d.minutes} Min.</span>
                    </div>
                    <p className="text-slate-800">{d.taskDe}</p>
                    {showArabic && (
                      <p dir="rtl" className="text-amber-950">
                        {d.taskAr}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Completed Attempts History */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
        <h3 className="font-bold text-lg text-[#0B1426]">
          Absolvierte Prüfungen ({attempts.length})
        </h3>
        {attempts.length === 0 ? (
          <p className="text-sm text-slate-500">
            Noch keine abgeschlossenen Prüfungen gespeichert. Starten Sie eine Prüfung im Tab „Prüfungen A1–C2“.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-xs uppercase text-slate-500">
                  <th className="py-2.5 pr-4">Prüfung</th>
                  <th className="py-2.5 pr-4">Anbieter & Niveau</th>
                  <th className="py-2.5 pr-4">Modus</th>
                  <th className="py-2.5 pr-4">Ergebnis</th>
                  <th className="py-2.5 pr-4">Status</th>
                  <th className="py-2.5">Aktion</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {attempts.slice(0, 20).map((att) => (
                  <tr key={att.id}>
                    <td className="py-3 pr-4 font-semibold text-[#0B1426]">{att.examTitle}</td>
                    <td className="py-3 pr-4 text-slate-700">
                      {PROVIDER_META[att.provider].shortName} · {att.level}
                    </td>
                    <td className="py-3 pr-4 text-slate-600">
                      {att.mode === 'exam' ? 'Prüfung' : 'Training'}
                    </td>
                    <td className="py-3 pr-4 font-bold text-[#0B1426]">
                      {att.overallPercentage} % ({att.correctCount}✓ / {att.wrongCount}✗)
                    </td>
                    <td className="py-3 pr-4">
                      <span
                        className={`text-xs font-bold px-2.5 py-1 rounded-md ${
                          att.passed
                            ? 'bg-emerald-100 text-emerald-900'
                            : 'bg-rose-100 text-rose-900'
                        }`}
                      >
                        {att.passed ? 'Bestanden' : 'Nicht bestanden'}
                      </span>
                    </td>
                    <td className="py-3">
                      <button
                        type="button"
                        onClick={() => onLaunchExamById(att.examId, 'training')}
                        className="text-xs font-bold text-[#0B1426] hover:underline cursor-pointer"
                      >
                        Wiederholen →
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Saved / Bookmarked Questions */}
      {bookmarks.length > 0 && (
        <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-3">
          <h3 className="font-bold text-lg text-[#0B1426]">
            Gespeicherte Aufgaben zum Wiederholen ({bookmarks.length})
          </h3>
          <div className="space-y-2.5">
            {bookmarks.map((bm) => (
              <div
                key={bm.id}
                className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-wrap items-start justify-between gap-3"
              >
                <div className="space-y-1">
                  <p className="text-xs font-bold text-slate-500">
                    {PROVIDER_META[bm.provider].shortName} {bm.level} · {bm.examTitle}
                  </p>
                  <p className="font-semibold text-[#0B1426]">{bm.prompt}</p>
                  <p className="text-xs text-emerald-800 font-semibold">
                    Lösung: {bm.correctAnswerLabel}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onLaunchExamById(bm.examId, 'training')}
                    className="px-3 py-1.5 rounded-lg text-xs font-bold bg-[#0B1426] text-white hover:bg-slate-800 cursor-pointer"
                  >
                    Öffnen
                  </button>
                  <button
                    type="button"
                    onClick={() => onRemoveBookmark(bm)}
                    aria-label="Gespeicherte Aufgabe entfernen"
                    className="p-1.5 rounded-lg text-rose-700 hover:bg-rose-50 cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
