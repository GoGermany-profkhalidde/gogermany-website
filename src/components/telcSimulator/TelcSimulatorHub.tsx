import React, { useEffect, useMemo, useState } from 'react';
import {
  Award,
  BookOpenCheck,
  Clock,
  Download,
  Edit3,
  Headphones,
  Layers,
  Mic,
  Play,
  Plus,
  ShieldCheck,
  Trash2,
} from 'lucide-react';
import { BUILT_IN_TELC_EXAMS } from '../../data/telcSimulator';
import { TELC_LISTENING_TASKS } from '../../data/telcSimulator/telcListeningData';
import type { TelcArchivePartId } from '../../types/telcArchive';
import {
  TelcExamEvaluation,
  TelcHubTab,
  TelcSavedAttempt,
  TelcSimExamSet,
  TelcSimLevel,
  TelcSimMode,
  TelcSimPartId,
} from '../../types/telcSimulator';
import { formatPointsDE, getTelcScoringRules } from '../../utils/telcSimulatorEngine';
import {
  deleteCustomTelcExam,
  fetchAllCustomTelcExams,
  loadTelcSimAttempts,
  saveCustomTelcExam,
  saveTelcSimAttempt,
} from '../../utils/telcSimulatorStorage';
import { TelcAdminImportModal } from './TelcAdminImportModal';
import { TelcArchiveSection } from './TelcArchiveSection';
import { TelcListeningView } from './TelcListeningView';
import { TelcSimulatorRunner } from './TelcSimulatorRunner';
import { TelcSpeakingView } from './TelcSpeakingView';

interface TelcSimulatorHubProps {
  isAdmin?: boolean;
  initialLevel?: TelcSimLevel;
  initialHubTab?: TelcHubTab;
  initialArchivePart?: TelcArchivePartId;
}

export const TelcSimulatorHub: React.FC<TelcSimulatorHubProps> = ({
  isAdmin = false,
  initialLevel,
  initialHubTab = 'archive',
  initialArchivePart = 'lesen-1',
}) => {
  const [activeHubTab, setActiveHubTab] = useState<TelcHubTab>(initialHubTab);
  const [levelFilter, setLevelFilter] = useState<'all' | TelcSimLevel>(initialLevel ?? 'all');
  const [customExams, setCustomExams] = useState<TelcSimExamSet[]>([]);
  const [attempts, setAttempts] = useState<TelcSavedAttempt[]>(() => loadTelcSimAttempts());
  const [activeRun, setActiveRun] = useState<{
    exam: TelcSimExamSet;
    mode: TelcSimMode;
    initialPart?: TelcSimPartId;
  } | null>(null);

  useEffect(() => {
    setActiveHubTab(initialHubTab);
  }, [initialHubTab]);

  useEffect(() => {
    if (initialLevel) setLevelFilter(initialLevel);
  }, [initialLevel]);

  // Admin modal state
  const [adminModalOpen, setAdminModalOpen] = useState(false);
  const [editingExam, setEditingExam] = useState<TelcSimExamSet | null>(null);
  const [statusNotice, setStatusNotice] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    void fetchAllCustomTelcExams().then((loaded) => {
      if (mounted) setCustomExams(loaded);
    });
    return () => {
      mounted = false;
    };
  }, []);

  const mergedExams = useMemo(() => {
    const seen = new Set<string>();
    const list: TelcSimExamSet[] = [];
    for (const exam of [...customExams, ...BUILT_IN_TELC_EXAMS]) {
      if (seen.has(exam.id)) continue;
      seen.add(exam.id);
      list.push(exam);
    }
    return list;
  }, [customExams]);

  const allExams = useMemo(() => {
    if (levelFilter === 'all') return mergedExams;
    return mergedExams.filter((e) => e.level === levelFilter);
  }, [mergedExams, levelFilter]);

  const handleSaveAdminExam = async (exam: TelcSimExamSet, isNew: boolean) => {
    const result = await saveCustomTelcExam(exam, isNew);
    const refreshed = await fetchAllCustomTelcExams();
    setCustomExams(refreshed);
    setStatusNotice(
      result.syncedToCloud
        ? `„${exam.title}“ wurde gespeichert und für alle Schüler synchronisiert.`
        : `„${exam.title}“ wurde erfolgreich lokal gespeichert und ist sofort spielbar.`
    );
  };

  const handleDeleteCustomExam = async (examId: string) => {
    await deleteCustomTelcExam(examId);
    const refreshed = await fetchAllCustomTelcExams();
    setCustomExams(refreshed);
    setStatusNotice('Der benutzerdefinierte telc-Test wurde entfernt.');
  };

  const handleExportExam = (exam: TelcSimExamSet) => {
    const blob = new Blob([JSON.stringify(exam, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${exam.id}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleCompleteEvaluation = (evaluation: TelcExamEvaluation) => {
    const updated = saveTelcSimAttempt({
      id: `telc-att-${Date.now()}`,
      examId: evaluation.examId,
      examTitle: evaluation.examTitle,
      level: evaluation.level,
      mode: evaluation.mode,
      totalEarnedPoints: evaluation.totalEarnedPoints,
      totalMaxPoints: evaluation.totalMaxPoints,
      percentage: evaluation.percentage,
      passed: evaluation.passed,
      completedAt: evaluation.completedAt,
    });
    setAttempts(updated);
  };

  if (activeRun) {
    return (
      <TelcSimulatorRunner
        exam={activeRun.exam}
        mode={activeRun.mode}
        initialPart={activeRun.initialPart}
        onBackToHub={() => setActiveRun(null)}
        onCompleteEvaluation={handleCompleteEvaluation}
      />
    );
  }

  return (
    <div className="space-y-4" data-testid="telc-simulator-hub">
      {/* Compact Top Bar: 4-Module Switcher + Admin Add */}
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <nav
          aria-label="telc Trainingsbereiche"
          className="grid grid-cols-2 sm:grid-cols-4 gap-2 w-full"
        >
          {[
            {
              id: 'archive' as const,
              icon: Layers,
              title: 'Prüfungsarchiv',
              subtitle: 'Lesen & SB (DE/AR)',
            },
            {
              id: 'exams' as const,
              icon: BookOpenCheck,
              title: `Modelltests (${mergedExams.length})`,
              subtitle: '90-Min.-Simulation',
            },
            {
              id: 'listening' as const,
              icon: Headphones,
              title: 'Hörverstehen',
              subtitle: `${TELC_LISTENING_TASKS.length} Audio-Aufgaben`,
            },
            {
              id: 'speaking' as const,
              icon: Mic,
              title: 'Sprechen',
              subtitle: 'Teil 1, 2 & 3',
            },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeHubTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                data-testid={`telc-hub-tab-${tab.id}`}
                aria-pressed={isActive}
                onClick={() => setActiveHubTab(tab.id)}
                className={`rounded-2xl border p-3 text-left transition cursor-pointer flex items-center gap-2.5 min-h-[60px] ${
                  isActive
                    ? 'border-[#0F1B33] bg-[#0F1B33] text-white shadow-xs'
                    : 'border-slate-200 bg-white text-[#0F1B33] hover:border-slate-300'
                }`}
              >
                <span
                  className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                    isActive ? 'bg-[#C81E1E] text-white' : 'bg-slate-100 text-[#C81E1E]'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs sm:text-sm font-extrabold truncate">{tab.title}</p>
                  <p
                    className={`text-[11px] truncate ${
                      isActive ? 'text-slate-300' : 'text-slate-500'
                    }`}
                  >
                    {tab.subtitle}
                  </p>
                </div>
              </button>
            );
          })}
        </nav>

        {isAdmin && (
          <button
            type="button"
            data-testid="telc-add-exam-admin-btn"
            onClick={() => {
              setEditingExam(null);
              setAdminModalOpen(true);
            }}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#FBBF24] px-3.5 py-2 text-xs font-extrabold text-[#0F1B33] hover:bg-amber-300 transition shadow-xs cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            Neuen telc-Test hinzufügen
          </button>
        )}
      </div>

      {activeHubTab === 'archive' && (
        <TelcArchiveSection
          initialLevel={initialLevel ?? 'B2'}
          initialPart={initialArchivePart}
          isAdmin={isAdmin}
        />
      )}

      {activeHubTab === 'listening' && (
        <TelcListeningView initialLevel={initialLevel} />
      )}

      {activeHubTab === 'speaking' && <TelcSpeakingView />}

      {activeHubTab === 'exams' && (
        <>

      {statusNotice && (
        <div className="rounded-xl border border-emerald-300 bg-emerald-50 px-4 py-3 text-sm font-bold text-emerald-900 flex items-center justify-between gap-2">
          <span>{statusNotice}</span>
          <button
            type="button"
            onClick={() => setStatusNotice(null)}
            className="text-xs font-extrabold underline cursor-pointer"
          >
            Schließen
          </button>
        </div>
      )}

      {/* Level Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white p-1">
          {[
            { id: 'all', label: `Alle Modelltests (${mergedExams.length})` },
            { id: 'B2', label: 'telc Deutsch B2' },
            { id: 'B1', label: 'telc Deutsch B1' },
          ].map((opt) => (
            <button
              key={opt.id}
              type="button"
              data-testid={`telc-filter-${opt.id}`}
              onClick={() => setLevelFilter(opt.id as typeof levelFilter)}
              className={`rounded-lg px-3.5 py-2 text-xs font-extrabold transition cursor-pointer ${
                levelFilter === opt.id
                  ? 'bg-[#0B1426] text-white'
                  : 'text-slate-700 hover:bg-slate-100'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>

        {isAdmin && (
          <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-lg px-3 py-1.5">
            <ShieldCheck className="w-4 h-4" />
            Dozenten-Modus aktiv (Eigene Tests importierbar)
          </span>
        )}
      </div>

      {/* Model Test Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {allExams.map((exam) => {
          const rules = getTelcScoringRules(exam.level);
          const bestAttempt = attempts
            .filter((a) => a.examId === exam.id)
            .sort((a, b) => b.percentage - a.percentage)[0];

          return (
            <article
              key={exam.id}
              data-testid={`telc-exam-card-${exam.id}`}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-xs hover:border-slate-300 transition space-y-4"
            >
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span
                      className={`rounded-lg px-2.5 py-1 text-xs font-extrabold text-white ${
                        exam.level === 'B2' ? 'bg-[#0B1426]' : 'bg-[#C81E1E]'
                      }`}
                    >
                      telc Deutsch {exam.level}
                    </span>
                    <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-bold text-slate-700">
                      {exam.isBuiltIn ? 'Modelltest' : 'Admin-Test'}
                    </span>
                  </div>

                  {bestAttempt && (
                    <span
                      className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-extrabold ${
                        bestAttempt.passed
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-amber-100 text-amber-900'
                      }`}
                    >
                      <Award className="w-3.5 h-3.5" />
                      Bestwert: {bestAttempt.percentage.toFixed(1).replace('.', ',')} %
                    </span>
                  )}
                </div>

                <div>
                  <h3 className="text-lg font-extrabold text-[#0B1426]">{exam.title}</h3>
                  {exam.subtitle && (
                    <p className="mt-1 text-sm text-slate-600 leading-relaxed">{exam.subtitle}</p>
                  )}
                </div>

                {/* Exam Structure Summary */}
                <div className="grid grid-cols-3 gap-2 text-xs">
                  <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-2.5">
                    <p className="font-bold text-slate-500">Zeitlimit</p>
                    <p className="font-extrabold text-[#0B1426] mt-0.5">{exam.durationMinutes} Min.</p>
                  </div>
                  <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-2.5">
                    <p className="font-bold text-slate-500">Punkte</p>
                    <p className="font-extrabold text-[#0B1426] mt-0.5">
                      {formatPointsDE(rules.totalMaxPoints)} Pkt.
                    </p>
                  </div>
                  <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-2.5">
                    <p className="font-bold text-slate-500">LV Teil 3</p>
                    <p className="font-extrabold text-[#0B1426] mt-0.5">
                      {exam.lv3.situations.length} Aufgaben
                    </p>
                  </div>
                </div>
              </div>

              {/* Dual Mode Launch Buttons + Single-Part Quick Launch */}
              <div className="space-y-3 border-t border-slate-100 pt-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    data-testid={`telc-start-practice-${exam.id}`}
                    onClick={() => setActiveRun({ exam, mode: 'practice', initialPart: 'lv1' })}
                    className="min-h-[44px] inline-flex items-center justify-center gap-2 rounded-xl border-2 border-[#0B1426] bg-white px-4 py-2.5 text-sm font-extrabold text-[#0B1426] hover:bg-slate-50 transition cursor-pointer"
                  >
                    <BookOpenCheck className="w-4 h-4 text-[#C81E1E]" />
                    Übungsmodus
                  </button>
                  <button
                    type="button"
                    data-testid={`telc-start-exam-${exam.id}`}
                    onClick={() => setActiveRun({ exam, mode: 'exam', initialPart: 'lv1' })}
                    className="min-h-[44px] inline-flex items-center justify-center gap-2 rounded-xl bg-[#0B1426] px-4 py-2.5 text-sm font-extrabold text-[#FBBF24] hover:bg-[#162647] transition cursor-pointer"
                  >
                    <Clock className="w-4 h-4" />
                    Echte Prüfung ({exam.durationMinutes} Min.)
                  </button>
                </div>

                {/* Single-part direct training pills */}
                <div className="space-y-1.5">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    Prüfungsteil einzeln üben:
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {(
                      [
                        { id: 'lv1', label: 'LV Teil 1' },
                        { id: 'lv2', label: 'LV Teil 2' },
                        { id: 'lv3', label: 'LV Teil 3' },
                        { id: 'sb1', label: 'SB Teil 1' },
                        { id: 'sb2', label: 'SB Teil 2' },
                        { id: 'sa', label: 'Schreiben' },
                      ] as { id: TelcSimPartId; label: string }[]
                    ).map((p) => (
                      <button
                        key={p.id}
                        type="button"
                        data-testid={`telc-quick-${exam.id}-${p.id}`}
                        onClick={() => setActiveRun({ exam, mode: 'practice', initialPart: p.id })}
                        className="min-h-[36px] rounded-lg border border-slate-200 bg-[#F8FAFC] px-3 py-1.5 text-xs font-bold text-slate-700 hover:border-[#0B1426] hover:bg-slate-100 hover:text-[#0B1426] transition cursor-pointer"
                      >
                        {p.label}
                      </button>
                    ))}
                  </div>
                </div>

                {isAdmin && (
                  <div className="flex flex-wrap items-center justify-end gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => handleExportExam(exam)}
                      className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-bold text-slate-600 hover:bg-slate-100 cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5" />
                      JSON exportieren
                    </button>
                    {!exam.isBuiltIn && (
                      <>
                        <button
                          type="button"
                          onClick={() => {
                            setEditingExam(exam);
                            setAdminModalOpen(true);
                          }}
                          className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-bold text-[#0B1426] hover:bg-slate-100 cursor-pointer"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                          Bearbeiten
                        </button>
                        <button
                          type="button"
                          onClick={() => void handleDeleteCustomExam(exam.id)}
                          className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-bold text-[#C81E1E] hover:bg-red-50 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          Löschen
                        </button>
                      </>
                    )}
                  </div>
                )}
              </div>
            </article>
          );
        })}
      </div>

      {/* Recent Attempts Table */}
      {attempts.length > 0 && (
        <section className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3">
          <div className="flex items-center gap-2">
            <Play className="w-4 h-4 text-[#C81E1E]" />
            <h3 className="text-base font-extrabold text-[#0B1426]">
              Ihre letzten telc-Simulationsergebnisse
            </h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm border-collapse">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500">
                  <th className="py-2 pr-3 font-bold">Modelltest</th>
                  <th className="py-2 px-3 font-bold">Modus</th>
                  <th className="py-2 px-3 font-bold text-right">Punkte</th>
                  <th className="py-2 pl-3 font-bold text-right">Ergebnis</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {attempts.slice(0, 6).map((att) => (
                  <tr key={att.id}>
                    <td className="py-2.5 pr-3 font-bold text-[#0B1426]">{att.examTitle}</td>
                    <td className="py-2.5 px-3 text-slate-600">
                      {att.mode === 'exam' ? 'Prüfungssimulation' : 'Übungsmodus'}
                    </td>
                    <td className="py-2.5 px-3 text-right font-bold text-[#0B1426]">
                      {formatPointsDE(att.totalEarnedPoints)} / {formatPointsDE(att.totalMaxPoints)} (
                      {att.percentage.toFixed(1).replace('.', ',')} %)
                    </td>
                    <td className="py-2.5 pl-3 text-right">
                      <span
                        className={`rounded-md px-2 py-0.5 text-xs font-extrabold ${
                          att.passed
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-red-100 text-[#C81E1E]'
                        }`}
                      >
                        {att.passed ? 'Bestanden' : 'Nicht bestanden'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}
        </>
      )}

      {/* Protected Admin Import / Authoring Modal */}
      {isAdmin && (
        <TelcAdminImportModal
          isOpen={adminModalOpen}
          editingExam={editingExam}
          onClose={() => {
            setAdminModalOpen(false);
            setEditingExam(null);
          }}
          onSave={handleSaveAdminExam}
        />
      )}
    </div>
  );
};
