import {
  BookOpen,
  CheckCircle2,
  Copy,
  Download,
  FileSpreadsheet,
  FileText,
  KeyRound,
  Loader2,
  Plus,
  Printer,
  Save,
  Search,
  Table2,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ChangeEvent,
} from 'react';
import type {
  DozentenGrammarTable,
  DozentenLevel,
  DozentenLessonPart,
  DozentenReviewStatus,
  DozentenStudioLesson,
  DozentenSupportLang,
  DozentenWorksheetSheet,
} from '../../types/dozentenStudio';
import {
  COURSE_AUTHOR_LEVELS,
  createBlankCourseLesson,
  duplicateCourseLesson,
  normalizeReviewStatus,
  REVIEW_STATUS_META,
  syncSheetsToExercises,
  toggleReviewStatus,
} from '../../utils/courseAuthorLogic';
import { formatExerciseNumber } from '../../utils/dozentenStudioLogic';
import {
  deleteDozentenLesson,
  ensureBundledImportedCourses,
  exportDozentenBackupToFile,
  exportDozentenLessonsCsvToFile,
  importDozentenCoursesFromText,
  listSavedDozentenLessons,
  loadLocalDozentenLessons,
  printDozentenLessonA4,
  saveDozentenLesson,
} from '../../utils/dozentenStudioStorage';

type EditorSubTab = 'texts' | 'tables' | 'worksheet' | 'solutions';
type CourseLevelFilter = 'ALLE' | DozentenLevel;
type StatusFilter = 'ALLE' | DozentenReviewStatus;

const LEVEL_BADGE_STYLES: Record<DozentenLevel, string> = {
  A1: 'bg-emerald-50 text-emerald-800 border-emerald-200',
  A2: 'bg-teal-50 text-teal-800 border-teal-200',
  B1: 'bg-sky-50 text-sky-800 border-sky-200',
  B2: 'bg-indigo-50 text-indigo-800 border-indigo-200',
  C1: 'bg-purple-50 text-purple-800 border-purple-200',
  C2: 'bg-rose-50 text-rose-800 border-rose-200',
};

function ensureLessonPart(lesson: DozentenStudioLesson): DozentenLessonPart {
  return (
    lesson.lessonPart ?? {
      introDe: '',
      introSupport: '',
      learningGoals: [],
      rules: [],
      tables: [],
      merksaetze: [],
      typicalMistakes: [],
      examples: [],
    }
  );
}

function ensureSheets(lesson: DozentenStudioLesson): DozentenWorksheetSheet[] {
  const synced = syncSheetsToExercises(lesson);
  return synced.sheets && synced.sheets.length > 0
    ? synced.sheets
    : [
        {
          sheetNumber: 1,
          totalSheets: 1,
          subtopic: 'Übungsteil 1',
          title: `Übung 1: ${lesson.topic || lesson.title}`,
          rangeLabel: 'Aufgaben 01 – 01',
          instruction: 'Ergänzen Sie die passenden Formen korrekt.',
          wordBank: [],
          questions: [],
        },
      ];
}

export function CourseAuthorStudioView() {
  const [lessons, setLessons] = useState<DozentenStudioLesson[]>(() =>
    loadLocalDozentenLessons()
  );
  const [isLoading, setIsLoading] = useState(true);
  const [selectedId, setSelectedId] = useState<string | null>(() => {
    const initial = loadLocalDozentenLessons();
    return initial[0]?.id ?? null;
  });
  const [draft, setDraft] = useState<DozentenStudioLesson | null>(() => {
    const initial = loadLocalDozentenLessons();
    return initial[0] ? syncSheetsToExercises(initial[0]) : null;
  });
  const [isDirty, setIsDirty] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const [levelFilter, setLevelFilter] = useState<CourseLevelFilter>('ALLE');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('ALLE');
  const [searchQuery, setSearchQuery] = useState('');
  const [newLessonLevel, setNewLessonLevel] = useState<DozentenLevel>('A1');
  const [editorTab, setEditorTab] = useState<EditorSubTab>('texts');
  const [activeSheetIdx, setActiveSheetIdx] = useState(0);

  const [toast, setToast] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const flashToast = useCallback((msg: string) => {
    setErrorMsg(null);
    setToast(msg);
    window.setTimeout(() => {
      setToast((curr) => (curr === msg ? null : curr));
    }, 4000);
  }, []);

  useEffect(() => {
    let active = true;
    listSavedDozentenLessons()
      .then(async (loaded) => {
        const { lessons: withBundled, newlyImported } =
          await ensureBundledImportedCourses(loaded);
        if (!active) return;
        setLessons(withBundled);
        if (newlyImported.length > 0) {
          const importedFirst = syncSheetsToExercises(newlyImported[0]);
          setSelectedId(importedFirst.id);
          setDraft(importedFirst);
          setIsDirty(false);
          flashToast(
            `„${importedFirst.title}“ wurde automatisch in Eigene Kurse importiert (Status: Entwurf).`
          );
          return;
        }
        setSelectedId((prev) => {
          if (prev && withBundled.some((l) => l.id === prev)) return prev;
          return withBundled[0]?.id ?? null;
        });
        setDraft((prev) => {
          if (prev) return prev;
          return withBundled[0] ? syncSheetsToExercises(withBundled[0]) : null;
        });
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });
    return () => {
      active = false;
    };
  }, [flashToast]);

  const filteredLessons = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return lessons.filter((l) => {
      if (levelFilter !== 'ALLE' && l.level !== levelFilter) return false;
      const st = normalizeReviewStatus(l.reviewStatus);
      if (statusFilter !== 'ALLE' && st !== statusFilter) return false;
      if (!q) return true;
      return (
        l.title.toLowerCase().includes(q) ||
        l.topic.toLowerCase().includes(q) ||
        l.categoryLabel.toLowerCase().includes(q) ||
        (l.subtopic || '').toLowerCase().includes(q)
      );
    });
  }, [lessons, levelFilter, statusFilter, searchQuery]);

  const counts = useMemo(() => {
    let approved = 0;
    let drafts = 0;
    for (const l of lessons) {
      if (normalizeReviewStatus(l.reviewStatus) === 'approved') approved += 1;
      else drafts += 1;
    }
    return { total: lessons.length, approved, drafts };
  }, [lessons]);

  const selectLesson = useCallback((lesson: DozentenStudioLesson) => {
    setSelectedId(lesson.id);
    setDraft(syncSheetsToExercises(lesson));
    setIsDirty(false);
    setActiveSheetIdx(0);
    setConfirmDeleteId(null);
  }, []);

  const updateDraft = useCallback(
    (updater: (prev: DozentenStudioLesson) => DozentenStudioLesson) => {
      setDraft((prev) => {
        if (!prev) return prev;
        const next = updater(prev);
        return next;
      });
      setIsDirty(true);
    },
    []
  );

  const persistLesson = useCallback(
    async (lessonToSave: DozentenStudioLesson, isNew: boolean, customMessage?: string) => {
      setIsSaving(true);
      setErrorMsg(null);
      try {
        const synced = syncSheetsToExercises({
          ...lessonToSave,
          updatedAt: new Date().toISOString(),
        });
        const { lesson: saved, savedToCloud } = await saveDozentenLesson(synced, isNew);
        const normalizedSaved = syncSheetsToExercises(saved);
        setLessons((prev) => [
          normalizedSaved,
          ...prev.filter((item) => item.id !== normalizedSaved.id),
        ]);
        setSelectedId(normalizedSaved.id);
        setDraft(normalizedSaved);
        setIsDirty(false);
        flashToast(
          customMessage ||
            `Lektion „${normalizedSaved.title}“ gespeichert${savedToCloud ? ' (Cloud & Lokal)' : ' (Lokal)'}.`
        );
      } catch (err) {
        setErrorMsg(
          err instanceof Error ? err.message : 'Lektion konnte nicht gespeichert werden.'
        );
      } finally {
        setIsSaving(false);
      }
    },
    [flashToast]
  );

  const handleCreateLesson = useCallback(async () => {
    const created = createBlankCourseLesson({
      level: newLessonLevel,
      topic: `Neue ${newLessonLevel}-Lektion`,
      title: `${newLessonLevel} Kurs: Neue Lektion`,
      categoryLabel: `Eigener Kurs ${newLessonLevel}`,
    });
    setEditorTab('texts');
    setActiveSheetIdx(0);
    await persistLesson(
      created,
      true,
      `Neue ${newLessonLevel}-Lektion im Status „Entwurf“ erstellt.`
    );
  }, [newLessonLevel, persistLesson]);

  const handleDuplicateLesson = useCallback(
    async (source: DozentenStudioLesson) => {
      const copy = duplicateCourseLesson(source);
      await persistLesson(copy, true, `Kopie „${copy.title}“ als Entwurf erstellt.`);
    },
    [persistLesson]
  );

  const handleDeleteLesson = useCallback(
    async (lessonId: string) => {
      await deleteDozentenLesson(lessonId);
      setLessons((prev) => {
        const remaining = prev.filter((item) => item.id !== lessonId);
        if (selectedId === lessonId) {
          const next = remaining[0] ?? null;
          setSelectedId(next?.id ?? null);
          setDraft(next ? syncSheetsToExercises(next) : null);
          setIsDirty(false);
        }
        return remaining;
      });
      setConfirmDeleteId(null);
      flashToast('Lektion wurde entfernt.');
    },
    [flashToast, selectedId]
  );

  const handleToggleStatus = useCallback(async () => {
    if (!draft) return;
    const nextStatus = toggleReviewStatus(draft.reviewStatus);
    const updated: DozentenStudioLesson = {
      ...draft,
      reviewStatus: nextStatus,
    };
    const label = REVIEW_STATUS_META[nextStatus].label;
    await persistLesson(
      updated,
      false,
      `Status auf „${label}“ umgestellt und gespeichert.`
    );
  }, [draft, persistLesson]);

  const handleExportAllJson = useCallback(() => {
    const target = filteredLessons.length > 0 ? filteredLessons : lessons;
    if (target.length === 0) {
      setErrorMsg('Es sind noch keine eigenen Kurse zum Exportieren vorhanden.');
      return;
    }
    exportDozentenBackupToFile(
      target,
      `gogermany-kurse-a1-b2-${new Date().toISOString().slice(0, 10)}.json`
    );
    flashToast(`${target.length} Kurs-Lektion(en) als JSON exportiert.`);
  }, [filteredLessons, flashToast, lessons]);

  const handleExportAllCsv = useCallback(() => {
    const target = filteredLessons.length > 0 ? filteredLessons : lessons;
    if (target.length === 0) {
      setErrorMsg('Es sind noch keine eigenen Kurse zum Exportieren vorhanden.');
      return;
    }
    exportDozentenLessonsCsvToFile(target);
    flashToast(`${target.length} Kurs-Lektion(en) als CSV exportiert.`);
  }, [filteredLessons, flashToast, lessons]);

  const handleImportFileChange = useCallback(
    async (e: ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      e.target.value = '';
      if (!file) return;
      setErrorMsg(null);
      try {
        const rawText = await file.text();
        const { importedCount, importedLessons, lessons: merged } =
          await importDozentenCoursesFromText(rawText, file.name);
        setLessons(merged);
        if (importedLessons[0]) {
          selectLesson(importedLessons[0]);
        }
        flashToast(
          `${importedCount} Kurs-Lektion(en) aus „${file.name}“ importiert (bestehender Verlauf blieb unberührt).`
        );
      } catch (err) {
        setErrorMsg(
          err instanceof Error
            ? err.message
            : 'Import fehlgeschlagen. Bitte eine gültige JSON- oder CSV-Datei wählen.'
        );
      }
    },
    [flashToast, selectLesson]
  );

  // --- Draft field helpers ---
  const activePart = draft ? ensureLessonPart(draft) : null;
  const activeSheets = draft ? ensureSheets(draft) : [];
  const safeSheetIdx = Math.min(activeSheetIdx, Math.max(0, activeSheets.length - 1));
  const currentSheet = activeSheets[safeSheetIdx] ?? null;
  const draftStatus = normalizeReviewStatus(draft?.reviewStatus);

  const updateLessonPart = useCallback(
    (updater: (part: DozentenLessonPart) => DozentenLessonPart) => {
      updateDraft((prev) => ({
        ...prev,
        includeLesson: true,
        lessonPart: updater(ensureLessonPart(prev)),
      }));
    },
    [updateDraft]
  );

  const updateSheets = useCallback(
    (updater: (sheets: DozentenWorksheetSheet[]) => DozentenWorksheetSheet[]) => {
      updateDraft((prev) => {
        const nextSheets = updater(ensureSheets(prev));
        return syncSheetsToExercises({
          ...prev,
          includeExercises: true,
          includeSolutions: true,
          sheets: nextSheets,
        });
      });
    },
    [updateDraft]
  );

  const handleAddTable = () => {
    updateLessonPart((part) => ({
      ...part,
      tables: [
        ...part.tables,
        {
          title: `Neue Tabelle ${part.tables.length + 1}`,
          headers: ['Begriff / Struktur', 'Beispielsatz', 'Hinweis / Übersetzung'],
          rows: [['', '', '']],
        },
      ],
    }));
  };

  const handleUpdateTable = (tIdx: number, updater: (t: DozentenGrammarTable) => DozentenGrammarTable) => {
    updateLessonPart((part) => ({
      ...part,
      tables: part.tables.map((t, idx) => (idx === tIdx ? updater(t) : t)),
    }));
  };

  const handleRemoveTable = (tIdx: number) => {
    updateLessonPart((part) => ({
      ...part,
      tables: part.tables.filter((_, idx) => idx !== tIdx),
    }));
  };

  return (
    <div className="space-y-4" data-testid="course-author-studio">
      {/* Top Toolbar: Course Authoring + Level/Status Filters + JSON/CSV Import/Export */}
      <section className="bg-white border border-slate-200 rounded-2xl shadow-xs p-4 sm:p-5 space-y-3.5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-900 text-amber-300 text-xs font-extrabold">
                <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                Eigene Kurse (A1–B2)
              </span>
              <span className="text-xs font-bold text-slate-500 tabular-nums">
                {counts.total} Lektionen · {counts.approved} freigegeben · {counts.drafts} Entwürfe
              </span>
            </div>
            <p className="text-xs text-slate-600">
              Erstelle, bearbeite und prüfe eigene Deutschkurse (A1–B2) mit Texten, Tabellen,
              Schüler-Arbeitsblatt und separatem Lösungsblatt – inkl. JSON/CSV-Sicherung.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Level choice + New Lesson Button */}
            <div className="inline-flex items-center rounded-lg border border-slate-300 bg-slate-50 p-0.5">
              {COURSE_AUTHOR_LEVELS.map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setNewLessonLevel(lvl)}
                  className={`px-2 py-1 rounded-md text-xs font-extrabold transition-colors cursor-pointer ${
                    newLessonLevel === lvl
                      ? 'bg-slate-900 text-white'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {lvl}
                </button>
              ))}
            </div>
            <button
              type="button"
              data-testid="course-author-new-btn"
              disabled={isSaving}
              onClick={handleCreateLesson}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-red-600 hover:bg-red-700 disabled:opacity-60 text-white text-xs font-extrabold transition-colors cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" aria-hidden="true" />
              Neue {newLessonLevel}-Lektion
            </button>
          </div>
        </div>

        {/* Row 2: Filters + Import/Export JSON & CSV */}
        <div className="flex flex-wrap items-center justify-between gap-2.5 pt-2.5 border-t border-slate-100">
          <div className="flex flex-wrap items-center gap-2">
            {/* Level Filter */}
            <div
              role="group"
              aria-label="Kursniveau filtern"
              className="inline-flex items-center bg-slate-100 border border-slate-200 rounded-lg p-0.5"
            >
              {(['ALLE', 'A1', 'A2', 'B1', 'B2'] as const).map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  aria-pressed={levelFilter === lvl}
                  onClick={() => setLevelFilter(lvl)}
                  className={`px-2 py-1 rounded-md text-xs font-extrabold transition-colors cursor-pointer ${
                    levelFilter === lvl
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {lvl === 'ALLE' ? 'Alle' : lvl}
                </button>
              ))}
            </div>

            {/* Status Filter */}
            <div
              role="group"
              aria-label="Freigabestatus filtern"
              className="inline-flex items-center bg-slate-100 border border-slate-200 rounded-lg p-0.5"
            >
              {(
                [
                  { id: 'ALLE', label: 'Alle Status' },
                  { id: 'draft', label: 'Entwurf' },
                  { id: 'approved', label: 'Geprüft – Freigegeben' },
                ] as const
              ).map((st) => (
                <button
                  key={st.id}
                  type="button"
                  aria-pressed={statusFilter === st.id}
                  onClick={() => setStatusFilter(st.id)}
                  className={`px-2 py-1 rounded-md text-xs font-bold transition-colors cursor-pointer ${
                    statusFilter === st.id
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {st.label}
                </button>
              ))}
            </div>

            {/* Search */}
            <div className="relative w-52">
              <Search
                className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Lektion suchen..."
                aria-label="Eigene Lektionen durchsuchen"
                className="w-full pl-8 pr-3 py-1.5 rounded-lg border border-slate-300 bg-white text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-red-600"
              />
            </div>
          </div>

          {/* Import / Export JSON & CSV */}
          <div className="flex flex-wrap items-center gap-1.5">
            <input
              ref={fileInputRef}
              type="file"
              accept=".json,.csv,application/json,text/csv"
              onChange={handleImportFileChange}
              className="hidden"
              data-testid="course-author-import-input"
            />
            <button
              type="button"
              data-testid="course-author-import-btn"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-xs font-bold cursor-pointer"
            >
              <Upload className="w-3.5 h-3.5 text-red-600" aria-hidden="true" />
              Import (JSON/CSV)
            </button>
            <button
              type="button"
              data-testid="course-author-export-json-btn"
              onClick={handleExportAllJson}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-xs font-bold cursor-pointer"
            >
              <Download className="w-3.5 h-3.5 text-slate-600" aria-hidden="true" />
              Export JSON
            </button>
            <button
              type="button"
              data-testid="course-author-export-csv-btn"
              onClick={handleExportAllCsv}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-xs font-bold cursor-pointer"
            >
              <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
              Export CSV
            </button>
          </div>
        </div>

        {/* Inline Toast / Error */}
        {toast && (
          <div
            role="status"
            data-testid="course-author-toast"
            className="flex items-center justify-between gap-2 px-3.5 py-2 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-bold"
          >
            <span>✅ {toast}</span>
            <button
              type="button"
              onClick={() => setToast(null)}
              aria-label="Hinweis schließen"
              className="text-emerald-700 hover:text-emerald-950 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        )}
        {errorMsg && (
          <div
            role="alert"
            className="flex items-center justify-between gap-2 px-3.5 py-2 rounded-xl bg-red-50 border border-red-200 text-red-900 text-xs font-bold"
          >
            <span>⚠️ {errorMsg}</span>
            <button
              type="button"
              onClick={() => setErrorMsg(null)}
              aria-label="Fehlermeldung schließen"
              className="text-red-700 hover:text-red-950 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        )}
      </section>

      {/* Main 2-Column Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Left List of Saved Lessons */}
        <aside className="lg:col-span-4 bg-white border border-slate-200 rounded-2xl shadow-xs overflow-hidden">
          <div className="px-4 py-3 border-b border-slate-200 bg-slate-50/80 flex items-center justify-between">
            <h2 className="text-xs font-extrabold uppercase tracking-wider text-slate-700">
              Kurs-Lektionen ({filteredLessons.length})
            </h2>
            {isLoading && <Loader2 className="w-3.5 h-3.5 animate-spin text-slate-400" />}
          </div>

          <div className="max-h-[680px] overflow-y-auto divide-y divide-slate-100">
            {filteredLessons.length === 0 ? (
              <div className="p-6 text-center space-y-3">
                <p className="text-xs text-slate-500">
                  Noch keine Lektionen für diesen Filter vorhanden.
                </p>
                <button
                  type="button"
                  onClick={handleCreateLesson}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs font-extrabold cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                  Erste {newLessonLevel}-Lektion erstellen
                </button>
              </div>
            ) : (
              filteredLessons.map((item) => {
                const isSelected = item.id === selectedId;
                const status = normalizeReviewStatus(item.reviewStatus);
                const taskCount = item.exercises.length;
                const tableCount = item.lessonPart?.tables?.length ?? 0;

                return (
                  <div
                    key={item.id}
                    className={`p-3.5 transition-colors ${
                      isSelected ? 'bg-red-50/60 border-l-4 border-l-red-600' : 'hover:bg-slate-50'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => selectLesson(item)}
                      className="w-full text-left space-y-1.5 cursor-pointer"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`px-1.5 py-0.5 rounded border text-[10px] font-extrabold ${LEVEL_BADGE_STYLES[item.level]}`}
                        >
                          {item.level}
                        </span>
                        <span
                          data-testid={`course-status-badge-${item.id}`}
                          className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full border text-[10px] font-extrabold ${
                            status === 'approved'
                              ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                              : 'bg-amber-50 text-amber-800 border-amber-200'
                          }`}
                        >
                          {status === 'approved' ? (
                            <CheckCircle2 className="w-3 h-3 text-emerald-600" aria-hidden="true" />
                          ) : null}
                          {REVIEW_STATUS_META[status].label}
                        </span>
                      </div>
                      <div className="text-xs font-extrabold text-slate-900 line-clamp-2">
                        {item.title}
                      </div>
                      <div className="text-[11px] text-slate-500 flex items-center justify-between gap-2">
                        <span className="truncate">{item.categoryLabel}</span>
                        <span className="shrink-0 tabular-nums">
                          {tableCount} Tab. · {taskCount} Aufg.
                        </span>
                      </div>
                    </button>

                    <div className="mt-2.5 flex items-center justify-end gap-1.5">
                      <button
                        type="button"
                        onClick={() => handleDuplicateLesson(item)}
                        className="inline-flex items-center gap-1 px-2 py-1 rounded border border-slate-200 bg-white hover:bg-slate-100 text-[11px] font-bold text-slate-700 cursor-pointer"
                        title="Lektion duplizieren"
                      >
                        <Copy className="w-3 h-3" aria-hidden="true" />
                        Kopie
                      </button>
                      {confirmDeleteId === item.id ? (
                        <>
                          <button
                            type="button"
                            onClick={() => handleDeleteLesson(item.id)}
                            className="px-2 py-1 rounded bg-red-600 hover:bg-red-700 text-white text-[11px] font-bold cursor-pointer"
                          >
                            Löschen bestätigen
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(null)}
                            className="px-2 py-1 rounded border border-slate-200 bg-white text-[11px] font-bold text-slate-600 cursor-pointer"
                          >
                            Abbrechen
                          </button>
                        </>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(item.id)}
                          className="inline-flex items-center gap-1 px-2 py-1 rounded border border-slate-200 bg-white hover:bg-red-50 hover:text-red-700 text-[11px] font-bold text-slate-600 cursor-pointer"
                          title="Lektion löschen"
                        >
                          <Trash2 className="w-3 h-3" aria-hidden="true" />
                        </button>
                      )}
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </aside>

        {/* Right Direct Editor */}
        <section className="lg:col-span-8 bg-white border border-slate-200 rounded-2xl shadow-xs overflow-hidden">
          {!draft || !activePart ? (
            <div className="p-10 text-center space-y-3">
              <h3 className="text-base font-extrabold text-slate-900">
                Keine Lektion ausgewählt
              </h3>
              <p className="text-xs text-slate-500 max-w-md mx-auto">
                Erstelle eine neue A1–B2-Lektion, wähle eine bestehende links aus oder importiere
                deine Kurse als JSON- oder CSV-Datei.
              </p>
              <button
                type="button"
                onClick={handleCreateLesson}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs font-extrabold cursor-pointer"
              >
                <Plus className="w-4 h-4" aria-hidden="true" />
                Neue {newLessonLevel}-Lektion starten
              </button>
            </div>
          ) : (
            <>
              {/* Editor Header with Status Toggle, Save, Single Export, and A4 Print */}
              <div className="p-4 sm:p-5 border-b border-slate-200 bg-slate-50/70 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2.5">
                  <div className="flex flex-wrap items-center gap-2 min-w-0">
                    <span
                      className={`px-2 py-0.5 rounded border text-xs font-extrabold ${LEVEL_BADGE_STYLES[draft.level]}`}
                    >
                      {draft.level}
                    </span>
                    <h2 className="text-sm sm:text-base font-extrabold text-slate-900 truncate">
                      {draft.title || 'Unbenannte Lektion'}
                    </h2>
                    {isDirty && (
                      <span className="text-[11px] font-bold text-amber-700">
                        · ungespeicherte Änderungen
                      </span>
                    )}
                  </div>

                  {/* Direct Status Switch: Entwurf <-> Geprüft – Freigegeben */}
                  <button
                    type="button"
                    data-testid="course-author-status-toggle"
                    disabled={isSaving}
                    onClick={handleToggleStatus}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-extrabold transition-colors cursor-pointer ${
                      draftStatus === 'approved'
                        ? 'bg-emerald-600 hover:bg-emerald-700 border-emerald-700 text-white'
                        : 'bg-amber-100 hover:bg-amber-200 border-amber-300 text-amber-950'
                    }`}
                    title={REVIEW_STATUS_META[draftStatus].description}
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                    Status: {REVIEW_STATUS_META[draftStatus].label}
                  </button>
                </div>

                {/* Action Bar: Save + Print Separate Worksheet / Solution Sheet + Single Export */}
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <button
                      type="button"
                      data-testid="course-author-save-btn"
                      disabled={isSaving}
                      onClick={() => persistLesson(draft, false)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 disabled:opacity-60 text-white text-xs font-extrabold cursor-pointer"
                    >
                      {isSaving ? (
                        <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
                      ) : (
                        <Save className="w-3.5 h-3.5" aria-hidden="true" />
                      )}
                      Speichern
                    </button>

                    <button
                      type="button"
                      data-testid="course-author-print-worksheet-btn"
                      onClick={() => printDozentenLessonA4(syncSheetsToExercises(draft), 'worksheets')}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-xs font-bold cursor-pointer"
                    >
                      <Printer className="w-3.5 h-3.5 text-red-600" aria-hidden="true" />
                      Arbeitsblatt (A4)
                    </button>

                    <button
                      type="button"
                      data-testid="course-author-print-solutions-btn"
                      onClick={() => printDozentenLessonA4(syncSheetsToExercises(draft), 'solutions')}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-extrabold cursor-pointer"
                    >
                      <KeyRound className="w-3.5 h-3.5" aria-hidden="true" />
                      Separates Lösungsblatt (A4)
                    </button>

                    <button
                      type="button"
                      onClick={() => printDozentenLessonA4(syncSheetsToExercises(draft), 'complete')}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-xs font-bold cursor-pointer"
                    >
                      📄 Komplett (A4)
                    </button>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => {
                        const synced = syncSheetsToExercises(draft);
                        exportDozentenBackupToFile(
                          [synced],
                          `gogermany-${synced.level.toLowerCase()}-${synced.id}.json`
                        );
                        flashToast('Aktuelle Lektion als JSON exportiert.');
                      }}
                      className="px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-[11px] font-bold text-slate-700 cursor-pointer"
                    >
                      JSON
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        const synced = syncSheetsToExercises(draft);
                        exportDozentenLessonsCsvToFile(
                          [synced],
                          `gogermany-${synced.level.toLowerCase()}-${synced.id}.csv`
                        );
                        flashToast('Aktuelle Lektion als CSV exportiert.');
                      }}
                      className="px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-[11px] font-bold text-slate-700 cursor-pointer"
                    >
                      CSV
                    </button>
                  </div>
                </div>

                {/* 4 Sub-Tabs: Texts, Tables, Worksheet, Separate Solution Sheet */}
                <div
                  role="tablist"
                  aria-label="Lektions-Editor Bereiche"
                  className="flex flex-wrap items-center gap-1.5 pt-1"
                >
                  {(
                    [
                      { id: 'texts', label: '1. Texte & Regeln', icon: FileText },
                      {
                        id: 'tables',
                        label: `2. Tabellen (${activePart.tables.length})`,
                        icon: Table2,
                      },
                      {
                        id: 'worksheet',
                        label: `3. Arbeitsblatt (${draft.exercises.length} Aufg.)`,
                        icon: BookOpen,
                      },
                      {
                        id: 'solutions',
                        label: `4. Separates Lösungsblatt (${draft.exercises.length})`,
                        icon: KeyRound,
                      },
                    ] as const
                  ).map((tab) => {
                    const Icon = tab.icon;
                    const active = editorTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        data-testid={`course-editor-tab-${tab.id}`}
                        onClick={() => setEditorTab(tab.id)}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-extrabold transition-colors cursor-pointer ${
                          active
                            ? 'bg-red-600 text-white'
                            : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
                        }`}
                      >
                        <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                        {tab.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Editor Body */}
              <div className="p-4 sm:p-5 space-y-5">
                {/* SUB-TAB 1: TEXTE & REGELN */}
                {editorTab === 'texts' && (
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <label className="block space-y-1">
                        <span className="text-xs font-extrabold text-slate-700">Lektionstitel</span>
                        <input
                          type="text"
                          value={draft.title}
                          onChange={(e) =>
                            updateDraft((p) => ({ ...p, title: e.target.value }))
                          }
                          className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs text-slate-900 focus:outline-none focus:border-red-600"
                        />
                      </label>

                      <label className="block space-y-1">
                        <span className="text-xs font-extrabold text-slate-700">Thema</span>
                        <input
                          type="text"
                          value={draft.topic}
                          onChange={(e) =>
                            updateDraft((p) => ({ ...p, topic: e.target.value }))
                          }
                          className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs text-slate-900 focus:outline-none focus:border-red-600"
                        />
                      </label>

                      <label className="block space-y-1">
                        <span className="text-xs font-extrabold text-slate-700">Niveau</span>
                        <select
                          value={draft.level}
                          onChange={(e) =>
                            updateDraft((p) => ({
                              ...p,
                              level: e.target.value as DozentenLevel,
                            }))
                          }
                          className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs font-bold text-slate-900 bg-white focus:outline-none focus:border-red-600"
                        >
                          {(['A1', 'A2', 'B1', 'B2', 'C1', 'C2'] as const).map((lvl) => (
                            <option key={lvl} value={lvl}>
                              GER {lvl}
                            </option>
                          ))}
                        </select>
                      </label>

                      <label className="block space-y-1">
                        <span className="text-xs font-extrabold text-slate-700">
                          Kurs / Kategorie
                        </span>
                        <input
                          type="text"
                          value={draft.categoryLabel}
                          onChange={(e) =>
                            updateDraft((p) => ({ ...p, categoryLabel: e.target.value }))
                          }
                          className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs text-slate-900 focus:outline-none focus:border-red-600"
                        />
                      </label>

                      <label className="block space-y-1">
                        <span className="text-xs font-extrabold text-slate-700">Unterthema</span>
                        <input
                          type="text"
                          value={draft.subtopic || ''}
                          onChange={(e) =>
                            updateDraft((p) => ({ ...p, subtopic: e.target.value }))
                          }
                          className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs text-slate-900 focus:outline-none focus:border-red-600"
                        />
                      </label>

                      <label className="block space-y-1">
                        <span className="text-xs font-extrabold text-slate-700">Hilfssprache</span>
                        <select
                          value={draft.supportLang}
                          onChange={(e) =>
                            updateDraft((p) => ({
                              ...p,
                              supportLang: e.target.value as DozentenSupportLang,
                            }))
                          }
                          className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs font-bold text-slate-900 bg-white focus:outline-none focus:border-red-600"
                        >
                          <option value="de">Nur Deutsch (DE)</option>
                          <option value="ar">Deutsch + Arabisch (DE/AR)</option>
                          <option value="fr">Deutsch + Französisch (DE/FR)</option>
                        </select>
                      </label>
                    </div>

                    {/* Intro text */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <label className="block space-y-1">
                        <span className="text-xs font-extrabold text-slate-700">
                          Einführungstext / Lesetext (Deutsch)
                        </span>
                        <textarea
                          rows={4}
                          value={activePart.introDe}
                          onChange={(e) =>
                            updateLessonPart((part) => ({ ...part, introDe: e.target.value }))
                          }
                          className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs text-slate-900 focus:outline-none focus:border-red-600"
                        />
                      </label>

                      <label className="block space-y-1">
                        <span className="text-xs font-extrabold text-slate-700">
                          Übersetzung / Erklärung (Arabisch / Französisch – optional)
                        </span>
                        <textarea
                          rows={4}
                          dir={draft.supportLang === 'ar' ? 'rtl' : 'ltr'}
                          value={activePart.introSupport || ''}
                          onChange={(e) =>
                            updateLessonPart((part) => ({
                              ...part,
                              introSupport: e.target.value,
                            }))
                          }
                          className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs text-slate-900 focus:outline-none focus:border-red-600"
                        />
                      </label>
                    </div>

                    {/* Learning Goals & Merksätze */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <label className="block space-y-1">
                        <span className="text-xs font-extrabold text-slate-700">
                          Lernziele (ein Ziel pro Zeile)
                        </span>
                        <textarea
                          rows={3}
                          value={activePart.learningGoals.join('\n')}
                          onChange={(e) =>
                            updateLessonPart((part) => ({
                              ...part,
                              learningGoals: e.target.value
                                .split('\n')
                                .map((line) => line.trim())
                                .filter(Boolean),
                            }))
                          }
                          className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs text-slate-900 focus:outline-none focus:border-red-600"
                        />
                      </label>

                      <label className="block space-y-1">
                        <span className="text-xs font-extrabold text-slate-700">
                          Merksätze (ein Merksatz pro Zeile)
                        </span>
                        <textarea
                          rows={3}
                          value={activePart.merksaetze.join('\n')}
                          onChange={(e) =>
                            updateLessonPart((part) => ({
                              ...part,
                              merksaetze: e.target.value
                                .split('\n')
                                .map((line) => line.trim())
                                .filter(Boolean),
                            }))
                          }
                          className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs text-slate-900 focus:outline-none focus:border-red-600"
                        />
                      </label>
                    </div>

                    {/* Editable Rules */}
                    <div className="space-y-2.5 pt-2 border-t border-slate-100">
                      <div className="flex items-center justify-between">
                        <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-700">
                          Regeln &amp; Erklärungen ({activePart.rules.length})
                        </h3>
                        <button
                          type="button"
                          onClick={() =>
                            updateLessonPart((part) => ({
                              ...part,
                              rules: [
                                ...part.rules,
                                {
                                  stepNumber: part.rules.length + 1,
                                  title: `Regel ${part.rules.length + 1}`,
                                  explanationDe: '',
                                  formula: '',
                                  signalWords: [],
                                },
                              ],
                            }))
                          }
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-xs font-bold text-slate-800 cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5 text-red-600" aria-hidden="true" />
                          Regel hinzufügen
                        </button>
                      </div>

                      {activePart.rules.map((rule, rIdx) => (
                        <div
                          key={rIdx}
                          className="p-3 rounded-xl border border-slate-200 bg-slate-50/50 space-y-2"
                        >
                          <div className="flex items-center gap-2">
                            <input
                              type="text"
                              value={rule.title}
                              onChange={(e) =>
                                updateLessonPart((part) => ({
                                  ...part,
                                  rules: part.rules.map((r, i) =>
                                    i === rIdx ? { ...r, title: e.target.value } : r
                                  ),
                                }))
                              }
                              placeholder="Regel-Titel"
                              className="flex-1 px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-bold text-slate-900"
                            />
                            <input
                              type="text"
                              value={rule.formula || ''}
                              onChange={(e) =>
                                updateLessonPart((part) => ({
                                  ...part,
                                  rules: part.rules.map((r, i) =>
                                    i === rIdx ? { ...r, formula: e.target.value } : r
                                  ),
                                }))
                              }
                              placeholder="Formel (optional)"
                              className="flex-1 px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs text-slate-800"
                            />
                            <button
                              type="button"
                              onClick={() =>
                                updateLessonPart((part) => ({
                                  ...part,
                                  rules: part.rules
                                    .filter((_, i) => i !== rIdx)
                                    .map((r, idx) => ({ ...r, stepNumber: idx + 1 })),
                                }))
                              }
                              aria-label="Regel entfernen"
                              className="p-1.5 rounded-lg border border-slate-200 bg-white hover:bg-red-50 text-slate-500 hover:text-red-700 cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                            </button>
                          </div>
                          <textarea
                            rows={2}
                            value={rule.explanationDe}
                            onChange={(e) =>
                              updateLessonPart((part) => ({
                                ...part,
                                rules: part.rules.map((r, i) =>
                                  i === rIdx ? { ...r, explanationDe: e.target.value } : r
                                ),
                              }))
                            }
                            placeholder="Erklärung auf Deutsch..."
                            className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs text-slate-900"
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* SUB-TAB 2: TABELLEN */}
                {editorTab === 'tables' && (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <p className="text-xs text-slate-600">
                        Erstelle eigene Grammatik-, Konjugations- oder Wortschatz-Tabellen für den
                        Unterricht und den DIN-A4-Druck.
                      </p>
                      <button
                        type="button"
                        data-testid="course-author-add-table-btn"
                        onClick={handleAddTable}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-extrabold cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                        Neue Tabelle
                      </button>
                    </div>

                    {activePart.tables.length === 0 ? (
                      <div className="p-6 text-center rounded-xl border border-dashed border-slate-300 text-xs text-slate-500">
                        Noch keine Tabellen in dieser Lektion. Klicke auf „Neue Tabelle“.
                      </div>
                    ) : (
                      activePart.tables.map((table, tIdx) => (
                        <div
                          key={tIdx}
                          className="rounded-xl border border-slate-200 bg-slate-50/40 p-3.5 space-y-3"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <input
                              type="text"
                              value={table.title}
                              onChange={(e) =>
                                handleUpdateTable(tIdx, (t) => ({ ...t, title: e.target.value }))
                              }
                              placeholder="Tabellentitel"
                              className="flex-1 min-w-[200px] px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-extrabold text-slate-900"
                            />
                            <div className="flex items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() =>
                                  handleUpdateTable(tIdx, (t) => ({
                                    ...t,
                                    headers: [...t.headers, `Spalte ${t.headers.length + 1}`],
                                    rows: t.rows.map((r) => [...r, '']),
                                  }))
                                }
                                className="px-2.5 py-1 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-[11px] font-bold text-slate-700 cursor-pointer"
                              >
                                + Spalte
                              </button>
                              <button
                                type="button"
                                onClick={() =>
                                  handleUpdateTable(tIdx, (t) => ({
                                    ...t,
                                    rows: [...t.rows, t.headers.map(() => '')],
                                  }))
                                }
                                className="px-2.5 py-1 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-[11px] font-bold text-slate-700 cursor-pointer"
                              >
                                + Zeile
                              </button>
                              <button
                                type="button"
                                onClick={() => handleRemoveTable(tIdx)}
                                aria-label="Tabelle löschen"
                                className="p-1.5 rounded-lg border border-slate-200 bg-white hover:bg-red-50 text-slate-500 hover:text-red-700 cursor-pointer"
                              >
                                <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                              </button>
                            </div>
                          </div>

                          <div className="overflow-x-auto">
                            <table className="w-full border-collapse text-xs">
                              <thead>
                                <tr>
                                  {table.headers.map((header, cIdx) => (
                                    <th key={cIdx} className="p-1 border border-slate-200 bg-slate-100">
                                      <div className="flex items-center gap-1">
                                        <input
                                          type="text"
                                          value={header}
                                          onChange={(e) =>
                                            handleUpdateTable(tIdx, (t) => ({
                                              ...t,
                                              headers: t.headers.map((h, i) =>
                                                i === cIdx ? e.target.value : h
                                              ),
                                            }))
                                          }
                                          className="w-full px-2 py-1 rounded border border-slate-200 bg-white text-xs font-extrabold text-slate-900"
                                        />
                                        {table.headers.length > 1 && (
                                          <button
                                            type="button"
                                            onClick={() =>
                                              handleUpdateTable(tIdx, (t) => ({
                                                ...t,
                                                headers: t.headers.filter((_, i) => i !== cIdx),
                                                rows: t.rows.map((r) =>
                                                  r.filter((_, i) => i !== cIdx)
                                                ),
                                              }))
                                            }
                                            aria-label="Spalte entfernen"
                                            className="text-slate-400 hover:text-red-600 cursor-pointer"
                                          >
                                            <X className="w-3 h-3" aria-hidden="true" />
                                          </button>
                                        )}
                                      </div>
                                    </th>
                                  ))}
                                  <th className="w-8 border border-slate-200 bg-slate-100" />
                                </tr>
                              </thead>
                              <tbody>
                                {table.rows.map((row, rIdx) => (
                                  <tr key={rIdx}>
                                    {table.headers.map((_, cIdx) => (
                                      <td key={cIdx} className="p-1 border border-slate-200 bg-white">
                                        <input
                                          type="text"
                                          value={row[cIdx] ?? ''}
                                          onChange={(e) =>
                                            handleUpdateTable(tIdx, (t) => ({
                                              ...t,
                                              rows: t.rows.map((r, ri) =>
                                                ri === rIdx
                                                  ? t.headers.map((__, ci) =>
                                                      ci === cIdx ? e.target.value : r[ci] ?? ''
                                                    )
                                                  : r
                                              ),
                                            }))
                                          }
                                          className="w-full px-2 py-1 rounded border border-transparent focus:border-red-500 focus:outline-none text-xs text-slate-800"
                                        />
                                      </td>
                                    ))}
                                    <td className="p-1 border border-slate-200 bg-white text-center">
                                      <button
                                        type="button"
                                        onClick={() =>
                                          handleUpdateTable(tIdx, (t) => ({
                                            ...t,
                                            rows: t.rows.filter((_, ri) => ri !== rIdx),
                                          }))
                                        }
                                        aria-label="Zeile entfernen"
                                        className="text-slate-400 hover:text-red-600 cursor-pointer"
                                      >
                                        <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                                      </button>
                                    </td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                )}

                {/* SUB-TAB 3: ARBEITSBLATT (SCHÜLER) */}
                {editorTab === 'worksheet' && currentSheet && (
                  <div className="space-y-4">
                    {/* Sheet Switcher */}
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-1.5">
                        {activeSheets.map((sh, idx) => (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => setActiveSheetIdx(idx)}
                            className={`px-2.5 py-1 rounded-lg text-xs font-extrabold cursor-pointer ${
                              safeSheetIdx === idx
                                ? 'bg-slate-900 text-white'
                                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                            }`}
                          >
                            Blatt {idx + 1} ({sh.questions.length})
                          </button>
                        ))}
                        {activeSheets.length < 4 && (
                          <button
                            type="button"
                            onClick={() => {
                              updateSheets((sheets) => [
                                ...sheets,
                                {
                                  sheetNumber: sheets.length + 1,
                                  totalSheets: sheets.length + 1,
                                  subtopic: `Blatt ${sheets.length + 1}`,
                                  title: `Übung ${sheets.length + 1}: ${draft.topic}`,
                                  rangeLabel: 'Aufgaben',
                                  instruction: 'Ergänzen Sie die passenden Formen.',
                                  wordBank: [],
                                  questions: [
                                    {
                                      num: formatExerciseNumber(draft.exercises.length + 1),
                                      text: 'Neuer Übungssatz mit ______________ .',
                                      answer: '',
                                      explanation: '',
                                    },
                                  ],
                                },
                              ]);
                              setActiveSheetIdx(activeSheets.length);
                            }}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-xs font-bold text-slate-700 cursor-pointer"
                          >
                            <Plus className="w-3 h-3" aria-hidden="true" />
                            Blatt
                          </button>
                        )}
                      </div>

                      <button
                        type="button"
                        data-testid="course-author-add-task-btn"
                        onClick={() =>
                          updateSheets((sheets) =>
                            sheets.map((sh, idx) =>
                              idx === safeSheetIdx
                                ? {
                                    ...sh,
                                    questions: [
                                      ...sh.questions,
                                      {
                                        num: formatExerciseNumber(draft.exercises.length + 1),
                                        text: 'Beispielsatz mit ______________ im Text.',
                                        answer: '',
                                        explanation: '',
                                      },
                                    ],
                                  }
                                : sh
                            )
                          )
                        }
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs font-extrabold cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                        Aufgabe hinzufügen
                      </button>
                    </div>

                    {/* Sheet Meta: Title, Single Shared Instruction, Optional Word Bank */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 p-3.5 rounded-xl border border-slate-200 bg-slate-50/50">
                      <label className="block space-y-1">
                        <span className="text-xs font-extrabold text-slate-700">Blatt-Überschrift</span>
                        <input
                          type="text"
                          value={currentSheet.title}
                          onChange={(e) =>
                            updateSheets((sheets) =>
                              sheets.map((sh, idx) =>
                                idx === safeSheetIdx ? { ...sh, title: e.target.value } : sh
                              )
                            )
                          }
                          className="w-full px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-bold text-slate-900"
                        />
                      </label>

                      <label className="block space-y-1">
                        <span className="text-xs font-extrabold text-slate-700">
                          Wortkasten (optional, kommagetrennt)
                        </span>
                        <input
                          type="text"
                          value={currentSheet.wordBank.join(', ')}
                          onChange={(e) =>
                            updateSheets((sheets) =>
                              sheets.map((sh, idx) =>
                                idx === safeSheetIdx
                                  ? {
                                      ...sh,
                                      wordBank: e.target.value
                                        .split(',')
                                        .map((w) => w.trim())
                                        .filter(Boolean),
                                    }
                                  : sh
                              )
                            )
                          }
                          placeholder="z. B. arbeiten, gehen, lernen"
                          className="w-full px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-xs text-slate-900"
                        />
                      </label>

                      <label className="block space-y-1 md:col-span-2">
                        <span className="text-xs font-extrabold text-slate-700">
                          Einmalige Arbeitsanweisung (steht einmalig über dem Arbeitsblatt)
                        </span>
                        <input
                          type="text"
                          value={currentSheet.instruction}
                          onChange={(e) =>
                            updateSheets((sheets) =>
                              sheets.map((sh, idx) =>
                                idx === safeSheetIdx ? { ...sh, instruction: e.target.value } : sh
                              )
                            )
                          }
                          className="w-full px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-xs text-slate-900"
                        />
                      </label>
                    </div>

                    {/* Numbered Questions */}
                    <div className="space-y-2">
                      {currentSheet.questions.map((q, qIdx) => (
                        <div
                          key={qIdx}
                          className="flex items-start gap-2 p-2.5 rounded-xl border border-slate-200 bg-white"
                        >
                          <span className="px-2 py-1.5 rounded-lg bg-slate-100 text-slate-700 text-xs font-extrabold tabular-nums shrink-0">
                            {q.num}.
                          </span>
                          <input
                            type="text"
                            value={q.text}
                            onChange={(e) =>
                              updateSheets((sheets) =>
                                sheets.map((sh, idx) =>
                                  idx === safeSheetIdx
                                    ? {
                                        ...sh,
                                        questions: sh.questions.map((item, qi) =>
                                          qi === qIdx ? { ...item, text: e.target.value } : item
                                        ),
                                      }
                                    : sh
                                )
                              )
                            }
                            placeholder="Aufgabensatz (nutze ______________ für Lücken)"
                            className="flex-1 px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs text-slate-900 focus:outline-none focus:border-red-600"
                          />
                          <button
                            type="button"
                            onClick={() =>
                              updateSheets((sheets) =>
                                sheets.map((sh, idx) =>
                                  idx === safeSheetIdx
                                    ? {
                                        ...sh,
                                        questions: sh.questions.filter((_, qi) => qi !== qIdx),
                                      }
                                    : sh
                                )
                              )
                            }
                            aria-label={`Aufgabe ${q.num} entfernen`}
                            className="p-1.5 rounded-lg border border-slate-200 hover:bg-red-50 text-slate-400 hover:text-red-700 cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* SUB-TAB 4: SEPARATES LÖSUNGSBLATT */}
                {editorTab === 'solutions' && (
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2 p-3.5 rounded-xl bg-emerald-50 border border-emerald-200">
                      <div>
                        <h3 className="text-xs font-extrabold text-emerald-950">
                          🔑 Separates Lösungsblatt (für Dozenten &amp; Korrektur)
                        </h3>
                        <p className="text-[11px] text-emerald-800">
                          Trage zu jeder Aufgabe die exakte Lösung und eine kurze, präzise
                          Begründung ein. Beim Druck erscheint das Lösungsblatt immer auf einer
                          separaten DIN-A4-Seite.
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => printDozentenLessonA4(syncSheetsToExercises(draft), 'solutions')}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-extrabold cursor-pointer shrink-0"
                      >
                        <Printer className="w-3.5 h-3.5" aria-hidden="true" />
                        Lösungsblatt drucken (A4)
                      </button>
                    </div>

                    {activeSheets.map((sh, sIdx) => (
                      <div key={sIdx} className="space-y-2">
                        <h4 className="text-xs font-extrabold text-slate-700">
                          {sh.title} ({sh.rangeLabel})
                        </h4>
                        <div className="space-y-2">
                          {sh.questions.map((q, qIdx) => (
                            <div
                              key={qIdx}
                              className="p-3 rounded-xl border border-slate-200 bg-slate-50/40 space-y-2"
                            >
                              <div className="text-xs text-slate-700 font-medium">
                                <span className="font-extrabold text-slate-900 mr-1.5">
                                  {q.num}.
                                </span>
                                {q.text}
                              </div>
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                <input
                                  type="text"
                                  value={q.answer}
                                  onChange={(e) =>
                                    updateSheets((sheets) =>
                                      sheets.map((sheet, idx) =>
                                        idx === sIdx
                                          ? {
                                              ...sheet,
                                              questions: sheet.questions.map((item, qi) =>
                                                qi === qIdx
                                                  ? { ...item, answer: e.target.value }
                                                  : item
                                              ),
                                            }
                                          : sheet
                                      )
                                    )
                                  }
                                  placeholder="Lösung"
                                  className="px-2.5 py-1.5 rounded-lg border border-emerald-300 bg-white text-xs font-extrabold text-emerald-900 focus:outline-none focus:border-emerald-600"
                                />
                                <input
                                  type="text"
                                  value={q.explanation || ''}
                                  onChange={(e) =>
                                    updateSheets((sheets) =>
                                      sheets.map((sheet, idx) =>
                                        idx === sIdx
                                          ? {
                                              ...sheet,
                                              questions: sheet.questions.map((item, qi) =>
                                                qi === qIdx
                                                  ? { ...item, explanation: e.target.value }
                                                  : item
                                              ),
                                            }
                                          : sheet
                                      )
                                    )
                                  }
                                  placeholder="Kurze Begründung / Grammatikhinweis (optional)"
                                  className="px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs text-slate-800 focus:outline-none focus:border-red-600"
                                />
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </>
          )}
        </section>
      </div>
    </div>
  );
}
