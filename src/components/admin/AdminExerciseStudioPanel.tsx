import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  Edit3,
  ListChecks,
  Plus,
  Save,
  ShieldCheck,
  Sparkles,
  Trash2,
} from 'lucide-react';
import type {
  StudioWorksheetExercise,
  WorksheetLevel,
  WorksheetTaskItem,
} from '../../types/worksheetPrint';
import { loadLocalDozentenExams } from '../../utils/dozentenExamStorage';
import { loadLocalDozentenLessons } from '../../utils/dozentenStudioStorage';
import {
  A1_INTENSIVE_WORKSHEET_TEMPLATE,
  convertDozentenLessonToWorksheet,
  deleteStudioWorksheet,
  formatTasksToQuickInput,
  loadStudioWorksheets,
  parseQuickTasksInput,
  saveStudioWorksheet,
  WORKSHEET_TASKS_PER_PAGE,
} from '../../utils/worksheetPrintEngine';
import { recheckAndCleanWorksheetTasks } from '../../utils/worksheetZeroErrorGate';
import { WorksheetInstantGeneratorBox } from './WorksheetInstantGeneratorBox';
import { WorksheetPrintPreviewModal } from './WorksheetPrintPreviewModal';

const LEVELS: WorksheetLevel[] = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

type StudioSubTab = 'library' | 'create';
type EditorInputMode = 'quick' | 'rows';

export function AdminExerciseStudioPanel() {
  const [subTab, setSubTab] = useState<StudioSubTab>('library');
  const [worksheets, setWorksheets] = useState<StudioWorksheetExercise[]>(() =>
    loadStudioWorksheets()
  );
  const [levelFilter, setLevelFilter] = useState<WorksheetLevel | 'ALLE'>('ALLE');
  const [printExercise, setPrintExercise] = useState<StudioWorksheetExercise | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Create / Quick-Entry Form State (prefilled cleanly or editable)
  const [editingId, setEditingId] = useState<string | null>(null);
  const [title, setTitle] = useState<string>('');
  const [instruction, setInstruction] = useState<string>('');
  const [level, setLevel] = useState<WorksheetLevel>('A1');
  const [category, setCategory] = useState<string>('Grammatik & Übungen');
  const [inputMode, setInputMode] = useState<EditorInputMode>('quick');
  const [quickText, setQuickText] = useState<string>('');
  const [rows, setRows] = useState<WorksheetTaskItem[]>([
    { number: 1, prompt: '', solution: '' },
  ]);
  const [draftAuditBadge, setDraftAuditBadge] = useState<string | null>(null);
  const [draftAuditIssues, setDraftAuditIssues] = useState<string[]>([]);

  // Also expose saved Dozenten-Studio courses directly for 1-click DIN-A4 printing
  const dozentenWorksheets = useMemo(() => {
    const lessons = loadLocalDozentenLessons();
    return lessons
      .filter((l) => (l.exercises && l.exercises.length > 0) || (l.sheets && l.sheets.length > 0))
      .map(convertDozentenLessonToWorksheet);
  }, []);

  // Keep reference so tree-shaking doesn't complain if needed later; clean helper count
  const savedDozentenExamsCount = useMemo(() => loadLocalDozentenExams().length, []);

  useEffect(() => {
    setWorksheets(loadStudioWorksheets());
  }, []);

  const filteredWorksheets = useMemo(() => {
    if (levelFilter === 'ALLE') return worksheets;
    return worksheets.filter((w) => w.level === levelFilter);
  }, [worksheets, levelFilter]);

  const currentDraftTasks = useMemo<WorksheetTaskItem[]>(() => {
    if (inputMode === 'quick') {
      return parseQuickTasksInput(quickText);
    }
    return rows
      .filter((r) => r.prompt.trim().length > 0)
      .map((r, idx) => ({
        number: idx + 1,
        prompt: r.prompt.trim(),
        solution: r.solution.trim() || '—',
      }));
  }, [inputMode, quickText, rows]);

  const switchInputMode = (nextMode: EditorInputMode) => {
    if (nextMode === inputMode) return;
    if (nextMode === 'rows') {
      const parsed = parseQuickTasksInput(quickText);
      setRows(parsed.length > 0 ? parsed : [{ number: 1, prompt: '', solution: '' }]);
    } else {
      const validRows = rows.filter((r) => r.prompt.trim().length > 0);
      setQuickText(formatTasksToQuickInput(validRows));
    }
    setInputMode(nextMode);
  };

  const loadTemplateIntoEditor = (source: StudioWorksheetExercise, asNewCopy: boolean) => {
    setEditingId(asNewCopy || source.isBuiltInTemplate ? null : source.id);
    setTitle(asNewCopy ? `${source.title} (Kopie)` : source.title);
    setInstruction(source.instruction ?? '');
    setLevel(source.level);
    setCategory(source.category);
    setQuickText(formatTasksToQuickInput(source.tasks));
    setRows(source.tasks.map((t, idx) => ({ ...t, number: idx + 1 })));
    setError(null);
    setFeedback(null);
    setSubTab('create');
  };

  const resetCreateForm = () => {
    setEditingId(null);
    setTitle('');
    setInstruction('');
    setLevel('A1');
    setCategory('Grammatik & Übungen');
    setQuickText('');
    setRows([{ number: 1, prompt: '', solution: '' }]);
    setError(null);
    setFeedback(null);
  };

  const buildDraftExercise = (): StudioWorksheetExercise | null => {
    setError(null);
    const trimmedTitle = title.trim();
    if (trimmedTitle.length < 2) {
      setError('Bitte gib zuerst einen Übungstitel ein (oder lade die A1-Vorlage).');
      return null;
    }
    if (currentDraftTasks.length === 0) {
      setError('Bitte füge mindestens eine Aufgabe ein (Format: Aufgabe | Lösung).');
      return null;
    }
    const nowIso = new Date().toISOString();
    return {
      id: editingId || `custom-${Date.now()}`,
      title: trimmedTitle,
      instruction: instruction.trim() || undefined,
      level,
      category: category.trim() || 'Übungs-Studio',
      tasks: currentDraftTasks,
      isBuiltInTemplate: false,
      createdAt: nowIso,
      updatedAt: nowIso,
    };
  };

  const handleSaveDraft = () => {
    const draft = buildDraftExercise();
    if (!draft) return;
    const updated = saveStudioWorksheet(draft);
    setWorksheets(updated);
    setEditingId(updated.find((w) => w.title === draft.title && !w.isBuiltInTemplate)?.id ?? null);
    setFeedback(
      `Übung „${draft.title}“ (${draft.tasks.length} Aufgaben) im Übungs-Studio gespeichert.`
    );
  };

  const handlePrintDraft = () => {
    const draft = buildDraftExercise();
    if (!draft) return;
    setPrintExercise(draft);
  };

  const handleDeleteWorksheet = (id: string) => {
    const updated = deleteStudioWorksheet(id);
    setWorksheets(updated);
    if (editingId === id) {
      resetCreateForm();
    }
    setFeedback('Übung wurde aus dem Übungs-Studio entfernt.');
  };

  const handleGeneratedWorksheet = (exercise: StudioWorksheetExercise) => {
    const updated = saveStudioWorksheet(exercise);
    setWorksheets(updated);
    setError(null);
    setFeedback(
      `Neues Arbeitsblatt „${exercise.title}“ erstellt (${exercise.qualitySummary?.badgeLabel ?? `${exercise.tasks.length} Aufgaben`}) und gespeichert.`
    );
  };

  const handleUpdatedWorksheet = (exercise: StudioWorksheetExercise) => {
    const updated = saveStudioWorksheet(exercise);
    setWorksheets(updated);
    setError(null);
  };

  const handleRecheckDraft = () => {
    setError(null);
    if (currentDraftTasks.length === 0) {
      setError('Bitte füge zuerst mindestens eine Aufgabe ein, bevor du die Prüfung startest.');
      return;
    }
    const result = recheckAndCleanWorksheetTasks(currentDraftTasks, {
      topicTitle: title.trim() || category.trim() || 'Übungsblatt',
    });
    setRows(result.tasks);
    setQuickText(formatTasksToQuickInput(result.tasks));
    setDraftAuditBadge(result.summary.badgeLabel);
    setDraftAuditIssues(
      result.summary.remainingIssues.map((i) => `Aufgabe ${i.taskNumber}: ${i.message}`)
    );
    if (result.summary.remainingIssues.length === 0) {
      setFeedback(
        `${result.summary.badgeLabel}${result.summary.autoFixedCount > 0 ? ` (${result.summary.autoFixedCount} Korrekturen automatisch bereinigt)` : ''}.`
      );
    } else {
      setFeedback(null);
    }
  };

  const handleUpdateRow = (
    idx: number,
    field: 'prompt' | 'solution',
    value: string
  ) => {
    setRows((prev) =>
      prev.map((row, i) => (i === idx ? { ...row, [field]: value } : row))
    );
  };

  const handleAddRow = () => {
    setRows((prev) => [
      ...prev,
      { number: prev.length + 1, prompt: '', solution: '' },
    ]);
  };

  const handleRemoveRow = (idx: number) => {
    setRows((prev) => {
      const next = prev.filter((_, i) => i !== idx);
      return next.length > 0
        ? next.map((r, i) => ({ ...r, number: i + 1 }))
        : [{ number: 1, prompt: '', solution: '' }];
    });
  };

  const formatPrintButtonLabel = (taskCount: number) => {
    if (taskCount === 25 || taskCount === 0) {
      return '🖨️ Arbeitsblatt drucken / PDF (25 Übungen)';
    }
    return `🖨️ Arbeitsblatt drucken / PDF (${taskCount} Übungen)`;
  };

  return (
    <div data-testid="admin-exercise-studio-panel" className="space-y-6">
      {/* Directly Visible Top Generator Box (All Topics & Levels A1–C2) */}
      <WorksheetInstantGeneratorBox
        onWorksheetGenerated={handleGeneratedWorksheet}
        onWorksheetUpdated={handleUpdatedWorksheet}
        onPrintWorksheet={(ws) => setPrintExercise(ws)}
        onEditWorksheet={(ws) => loadTemplateIntoEditor(ws, false)}
      />

      {/* Studio Library & Manual Quick-Entry Bar */}
      <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 shadow-xs">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-1">
            <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#b45309]">
              Prof. Khalid Admin · DIN-A4 Arbeitsblatt- &amp; PDF-Generator
            </p>
            <h2 className="font-display text-xl sm:text-2xl font-extrabold text-[#0f172a]">
              Übungs-Studio – Persönliche GoGermany-Arbeitsblätter
            </h2>
            <p className="text-sm text-slate-600">
              Erstelle und drucke persönliche DIN-A4-Arbeitsblätter im Prof.-Khalid-Layout: maximal
              25 kompakte Aufgaben pro Schülerblatt, dezentes GoGermany-Wasserzeichen und ein
              garantiert separates Lösungsblatt auf der letzten Seite.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              data-testid="studio-quick-print-a1-template-btn"
              onClick={() => setPrintExercise(A1_INTENSIVE_WORKSHEET_TEMPLATE)}
              className="inline-flex items-center gap-2 rounded-xl bg-[#C81E1E] hover:bg-[#AE1919] px-4 py-2.5 text-xs sm:text-sm font-extrabold text-white shadow-sm transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>🖨️ Arbeitsblatt drucken / PDF (25 Übungen)</span>
            </button>
          </div>
        </div>

        {/* Sub-Tabs inside Übungs-Studio */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
          <div
            role="tablist"
            aria-label="Übungs-Studio Bereiche"
            className="inline-flex flex-wrap items-center gap-1 rounded-xl bg-slate-100 p-1"
          >
            <button
              type="button"
              role="tab"
              data-testid="exercise-studio-tab-library"
              aria-selected={subTab === 'library'}
              onClick={() => setSubTab('library')}
              className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-extrabold transition-colors cursor-pointer whitespace-nowrap ${
                subTab === 'library'
                  ? 'bg-[#0f172a] text-white shadow-xs'
                  : 'text-slate-700 hover:text-[#0f172a]'
              }`}
            >
              <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Übungs-Bibliothek ({worksheets.length})</span>
            </button>

            <button
              type="button"
              role="tab"
              data-testid="exercise-studio-tab-create"
              aria-selected={subTab === 'create'}
              onClick={() => setSubTab('create')}
              className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-extrabold transition-colors cursor-pointer whitespace-nowrap ${
                subTab === 'create'
                  ? 'bg-[#0f172a] text-white shadow-xs'
                  : 'text-slate-700 hover:text-[#0f172a]'
              }`}
            >
              <span>📝 Neue Übung erstellen</span>
            </button>
          </div>

          {subTab === 'library' && (
            <div className="flex flex-wrap items-center gap-1.5">
              {(['ALLE', ...LEVELS] as const).map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setLevelFilter(lvl)}
                  className={`rounded-lg px-2.5 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                    levelFilter === lvl
                      ? 'bg-[#b45309] text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {lvl}
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      {feedback && (
        <div
          role="status"
          className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs sm:text-sm font-semibold text-emerald-900"
        >
          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-700" aria-hidden="true" />
          <span>{feedback}</span>
        </div>
      )}

      {error && (
        <div
          role="alert"
          className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs sm:text-sm font-semibold text-rose-800"
        >
          {error}
        </div>
      )}

      {/* ================= TAB 1: ÜBUNGS-BIBLIOTHEK ================= */}
      {subTab === 'library' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 gap-4">
            {filteredWorksheets.map((ws) => {
              const studentPageCount = Math.max(
                1,
                Math.ceil(ws.tasks.length / WORKSHEET_TASKS_PER_PAGE)
              );
              return (
                <article
                  key={ws.id}
                  data-testid={`studio-worksheet-card-${ws.id}`}
                  className={`rounded-xl border bg-white p-5 shadow-xs transition-colors ${
                    ws.isBuiltInTemplate
                      ? 'border-amber-300/90'
                      : 'border-slate-200'
                  }`}
                >
                  <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                    <div className="min-w-0 space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-500">
                        <span className="font-extrabold text-[#b45309]">
                          Niveau {ws.level}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{ws.category}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums font-semibold text-[#0f172a]">
                          {ws.tasks.length} Aufgaben ({studentPageCount}{' '}
                          {studentPageCount === 1 ? 'Schülerblatt' : 'Schülerblätter'} +
                          Separates Lösungsblatt)
                        </span>
                        {ws.qualitySummary?.badgeLabel && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="font-extrabold text-emerald-700">
                              ✓ {ws.qualitySummary.badgeLabel}
                            </span>
                          </>
                        )}
                        {ws.isBuiltInTemplate && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="font-extrabold text-emerald-700">
                              Start-Vorlage von Prof. Khalid
                            </span>
                          </>
                        )}
                      </div>

                      <h3 className="font-display text-base sm:text-lg font-extrabold text-[#0f172a]">
                        {ws.title}
                      </h3>

                      <p className="text-xs text-slate-600 line-clamp-2">
                        Vorschau: 1. {ws.tasks[0]?.prompt}{' '}
                        {ws.tasks[1] ? `| 2. ${ws.tasks[1].prompt}` : ''}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      <button
                        type="button"
                        data-testid={`studio-print-btn-${ws.id}`}
                        onClick={() => setPrintExercise(ws)}
                        className="inline-flex items-center gap-2 rounded-xl bg-[#C81E1E] hover:bg-[#AE1919] px-4 py-2.5 text-xs font-extrabold text-white shadow-xs transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <span>{formatPrintButtonLabel(ws.tasks.length)}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          loadTemplateIntoEditor(ws, Boolean(ws.isBuiltInTemplate))
                        }
                        className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 px-3 py-2.5 text-xs font-bold text-[#0f172a] transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <Edit3 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{ws.isBuiltInTemplate ? 'Als Kopie bearbeiten' : 'Bearbeiten'}</span>
                      </button>

                      {!ws.isBuiltInTemplate && (
                        <button
                          type="button"
                          onClick={() => handleDeleteWorksheet(ws.id)}
                          aria-label={`Übung ${ws.title} löschen`}
                          className="inline-flex items-center justify-center rounded-xl border border-slate-200 p-2.5 text-slate-400 hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600 transition-colors cursor-pointer"
                        >
                          <Trash2 className="h-4 w-4" aria-hidden="true" />
                        </button>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Saved Courses from Dozenten-Studio available directly for A4 Printing */}
          {dozentenWorksheets.length > 0 && (
            <section className="rounded-xl border border-slate-200 bg-white p-5 space-y-3">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <div>
                  <h3 className="font-display text-base font-extrabold text-[#0f172a]">
                    Aus dem Dozenten-Studio übernommene Übungen ({dozentenWorksheets.length})
                  </h3>
                  <p className="text-xs text-slate-500">
                    Direkt im einheitlichen Prof.-Khalid DIN-A4-Layout (25er-Blätter + separates
                    Lösungsblatt) druckbar
                    {savedDozentenExamsCount > 0
                      ? ` · ${savedDozentenExamsCount} gespeicherte Prüfungen im Dozenten-Studio`
                      : ''}
                    .
                  </p>
                </div>
              </div>

              <div className="divide-y divide-slate-100">
                {dozentenWorksheets.map((dw) => (
                  <div
                    key={dw.id}
                    className="flex flex-col gap-3 py-3 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-slate-500">
                        Niveau {dw.level} · {dw.category} · {dw.tasks.length} Aufgaben
                      </p>
                      <p className="font-bold text-sm text-[#0f172a] truncate">{dw.title}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setPrintExercise(dw)}
                      className="inline-flex items-center gap-2 rounded-lg bg-[#0f172a] hover:bg-[#1e293b] px-3.5 py-2 text-xs font-extrabold text-white transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <span>{formatPrintButtonLabel(dw.tasks.length)}</span>
                    </button>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      )}

      {/* ================= TAB 2: 📝 NEUE ÜBUNG ERSTELLEN (SCHNELL-EINGABE & EDITOR) ================= */}
      {subTab === 'create' && (
        <section
          data-testid="exercise-studio-create-form"
          className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 shadow-xs space-y-5"
        >
          <div className="flex flex-col gap-3 border-b border-slate-100 pb-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="font-display text-lg font-extrabold text-[#0f172a]">
                {editingId ? 'Übung bearbeiten' : '📝 Neue Übung erstellen (Schnell-Eingabe)'}
              </h3>
              <p className="text-xs text-slate-600 mt-0.5">
                Gib deine Aufgaben und Lösungen ein – ab 26 Aufgaben teilt der Generator automatisch
                in saubere 25er-Schülerblätter auf und setzt das Lösungsblatt allein ans Ende.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                data-testid="studio-load-a1-template-btn"
                onClick={() => loadTemplateIntoEditor(A1_INTENSIVE_WORKSHEET_TEMPLATE, true)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-amber-300 bg-amber-50 hover:bg-amber-100 px-3 py-2 text-xs font-extrabold text-amber-950 transition-colors cursor-pointer whitespace-nowrap"
              >
                <Sparkles className="h-3.5 w-3.5 text-[#b45309]" aria-hidden="true" />
                <span>A1-Vorlage laden (25 Aufgaben)</span>
              </button>
              <button
                type="button"
                onClick={resetCreateForm}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 px-3 py-2 text-xs font-bold text-slate-700 transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Formular leeren</span>
              </button>
            </div>
          </div>

          {/* Metadata Row */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
            <div className="md:col-span-6">
              <label
                htmlFor="studio-worksheet-title"
                className="block text-xs font-bold text-slate-700 mb-1"
              >
                Übungstitel (erscheint fett oben auf dem Arbeitsblatt)
              </label>
              <input
                id="studio-worksheet-title"
                data-testid="studio-worksheet-title-input"
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="z. B. A1-Intensivtraining: Lektionen 1–3 & Imperativ (25 Aufgaben)"
                className="w-full rounded-lg border border-slate-300 bg-slate-50 focus:bg-white px-3.5 py-2.5 text-sm font-semibold text-[#0f172a] focus:border-[#0f172a] focus:outline-none"
              />
            </div>

            <div className="md:col-span-2">
              <label
                htmlFor="studio-worksheet-level"
                className="block text-xs font-bold text-slate-700 mb-1"
              >
                Niveau
              </label>
              <select
                id="studio-worksheet-level"
                value={level}
                onChange={(e) => setLevel(e.target.value as WorksheetLevel)}
                className="w-full rounded-lg border border-slate-300 bg-slate-50 focus:bg-white px-3 py-2.5 text-sm font-bold text-[#0f172a] focus:border-[#0f172a] focus:outline-none"
              >
                {LEVELS.map((lvl) => (
                  <option key={lvl} value={lvl}>
                    {lvl}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-4">
              <label
                htmlFor="studio-worksheet-category"
                className="block text-xs font-bold text-slate-700 mb-1"
              >
                Thema / Bereich
              </label>
              <input
                id="studio-worksheet-category"
                type="text"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                placeholder="z. B. Grammatik · Verben & Artikel"
                className="w-full rounded-lg border border-slate-300 bg-slate-50 focus:bg-white px-3.5 py-2.5 text-sm text-[#0f172a] focus:border-[#0f172a] focus:outline-none"
              />
            </div>

            <div className="md:col-span-12">
              <label
                htmlFor="studio-worksheet-instruction"
                className="block text-xs font-bold text-slate-700 mb-1"
              >
                Einmalige Aufgabenanweisung über der Übung (wird nie vor einzelnen Nummern wiederholt)
              </label>
              <input
                id="studio-worksheet-instruction"
                type="text"
                value={instruction}
                onChange={(e) => setInstruction(e.target.value)}
                placeholder="z. B. Setze die passende Form in die Lücke ein. (leer lassen für automatische Aufgabenstellung)"
                className="w-full rounded-lg border border-slate-300 bg-slate-50 focus:bg-white px-3.5 py-2 text-sm text-[#0f172a] focus:border-[#0f172a] focus:outline-none"
              />
            </div>
          </div>

          {/* Input Mode Switcher (Quick Bulk vs Individual Rows) */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex items-center gap-1 rounded-lg bg-slate-100 p-1">
              <button
                type="button"
                onClick={() => switchInputMode('quick')}
                className={`rounded-md px-3 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                  inputMode === 'quick'
                    ? 'bg-white text-[#0f172a] shadow-xs'
                    : 'text-slate-600 hover:text-[#0f172a]'
                }`}
              >
                Schnell-Eingabe (Zeile pro Aufgabe)
              </button>
              <button
                type="button"
                onClick={() => switchInputMode('rows')}
                className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                  inputMode === 'rows'
                    ? 'bg-white text-[#0f172a] shadow-xs'
                    : 'text-slate-600 hover:text-[#0f172a]'
                }`}
              >
                <ListChecks className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Einzelzeilen-Editor</span>
              </button>
            </div>

            <p className="text-xs font-semibold text-slate-600 tabular-nums">
              Erkannt: <strong className="text-[#0f172a]">{currentDraftTasks.length}</strong>{' '}
              Aufgaben ·{' '}
              {Math.max(1, Math.ceil(Math.max(1, currentDraftTasks.length) / 25))}{' '}
              {Math.ceil(Math.max(1, currentDraftTasks.length) / 25) <= 1
                ? 'Schülerblatt'
                : 'Schülerblätter'}{' '}
              + Separates Lösungsblatt
            </p>
          </div>

          {inputMode === 'quick' ? (
            <div>
              <label
                htmlFor="studio-quick-tasks-textarea"
                className="block text-xs font-bold text-slate-700 mb-1.5"
              >
                Aufgaben &amp; Lösungen (eine Zeile pro Aufgabe im Format:{' '}
                <code className="rounded bg-slate-100 px-1.5 py-0.5 text-[#0f172a]">
                  Aufgabentext mit ___ | Lösung
                </code>
                )
              </label>
              <textarea
                id="studio-quick-tasks-textarea"
                data-testid="studio-quick-tasks-textarea"
                rows={12}
                value={quickText}
                onChange={(e) => setQuickText(e.target.value)}
                placeholder={`Ich _______________ (heißen) Sara und komme aus Marokko. | heiße\nWoher _______________ (kommen) du? | kommst\nImperativ (du): _______________ (lesen) bitte den Text! | Lies`}
                className="w-full rounded-xl border border-slate-300 bg-slate-50 focus:bg-white p-3.5 font-mono text-xs leading-relaxed text-[#0f172a] focus:border-[#0f172a] focus:outline-none"
              />
              <p className="mt-1.5 text-[11px] text-slate-500">
                Tipp: Eventuelle arabische Zeichen oder Grammatik-Erklärungen werden im Schülerblatt
                automatisch entfernt, und fehlende Schreiblinien werden sauber ergänzt.
              </p>
            </div>
          ) : (
            <div className="space-y-2.5">
              {rows.map((row, idx) => (
                <div
                  key={idx}
                  className="grid grid-cols-1 gap-2 rounded-xl border border-slate-200 bg-slate-50/70 p-3 md:grid-cols-12 md:items-center"
                >
                  <span className="text-xs font-extrabold text-[#0f172a] tabular-nums md:col-span-1">
                    {idx + 1}.
                  </span>
                  <input
                    type="text"
                    value={row.prompt}
                    onChange={(e) => handleUpdateRow(idx, 'prompt', e.target.value)}
                    placeholder="Aufgabe mit Lücke (z. B. Ich ___ (wohnen) in Berlin.)"
                    className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-[#0f172a] md:col-span-7 focus:border-[#0f172a] focus:outline-none"
                  />
                  <input
                    type="text"
                    value={row.solution}
                    onChange={(e) => handleUpdateRow(idx, 'solution', e.target.value)}
                    placeholder="Lösung (z. B. wohne)"
                    className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-[#0f172a] md:col-span-3 focus:border-[#0f172a] focus:outline-none"
                  />
                  <div className="flex justify-end md:col-span-1">
                    <button
                      type="button"
                      onClick={() => handleRemoveRow(idx)}
                      aria-label={`Aufgabe ${idx + 1} entfernen`}
                      className="rounded-lg p-1.5 text-slate-400 hover:bg-rose-50 hover:text-rose-600 cursor-pointer"
                    >
                      <Trash2 className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              ))}

              <button
                type="button"
                onClick={handleAddRow}
                className="inline-flex items-center gap-1.5 rounded-lg border border-dashed border-slate-300 bg-white hover:bg-slate-50 px-3.5 py-2 text-xs font-bold text-[#0f172a] cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Aufgabe hinzufügen</span>
              </button>
            </div>
          )}

          {draftAuditBadge && (
            <div
              className={`rounded-xl border px-4 py-3 text-xs space-y-1 ${
                draftAuditIssues.length === 0
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                  : 'border-amber-300 bg-amber-50 text-amber-950'
              }`}
            >
              <p className="font-extrabold flex items-center gap-1.5">
                {draftAuditIssues.length === 0 ? (
                  <ShieldCheck className="h-4 w-4 text-emerald-700" aria-hidden="true" />
                ) : (
                  <AlertTriangle className="h-4 w-4 text-amber-700" aria-hidden="true" />
                )}
                <span>{draftAuditBadge}</span>
              </p>
              {draftAuditIssues.length > 0 && (
                <ul className="list-disc pl-5 space-y-0.5 font-medium">
                  {draftAuditIssues.map((msg, i) => (
                    <li key={i}>{msg}</li>
                  ))}
                </ul>
              )}
            </div>
          )}

          {/* Action Bar: Recheck + Save + Direct Print/PDF Button */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                data-testid="studio-editor-recheck-btn"
                onClick={handleRecheckDraft}
                className="inline-flex items-center gap-2 rounded-xl border border-emerald-700 bg-emerald-50 hover:bg-emerald-100 px-4 py-2.5 text-xs sm:text-sm font-extrabold text-emerald-900 transition-colors cursor-pointer whitespace-nowrap"
              >
                <ShieldCheck className="h-4 w-4 text-emerald-700" aria-hidden="true" />
                <span>Nochmal prüfen &amp; bereinigen</span>
              </button>

              <button
                type="button"
                data-testid="studio-save-worksheet-btn"
                onClick={handleSaveDraft}
                className="inline-flex items-center gap-2 rounded-xl bg-[#0f172a] hover:bg-[#1e293b] px-4 py-2.5 text-xs sm:text-sm font-extrabold text-white transition-colors cursor-pointer whitespace-nowrap"
              >
                <Save className="h-4 w-4 text-[#FBBF24]" aria-hidden="true" />
                <span>Im Übungs-Studio speichern</span>
              </button>
            </div>

            <button
              type="button"
              data-testid="studio-create-print-pdf-btn"
              onClick={handlePrintDraft}
              className="inline-flex items-center gap-2 rounded-xl bg-[#C81E1E] hover:bg-[#AE1919] px-5 py-2.5 text-xs sm:text-sm font-extrabold text-white shadow-sm transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>{formatPrintButtonLabel(currentDraftTasks.length)}</span>
            </button>
          </div>
        </section>
      )}

      {/* Fullscreen DIN-A4 Print & PDF Preview Modal */}
      {printExercise && (
        <WorksheetPrintPreviewModal
          exercise={printExercise}
          onClose={() => setPrintExercise(null)}
        />
      )}
    </div>
  );
}
