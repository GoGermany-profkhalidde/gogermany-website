import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  Download,
  Edit3,
  FileCheck2,
  FileText,
  FolderOpen,
  Library,
  Plus,
  Printer,
  RotateCcw,
  Save,
  Search,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { LOGO_SRC } from '../BrandLogo';
import type {
  LehrbuchChapter,
  LehrbuchExerciseBlock,
  LehrbuchLevel,
} from '../../types/lehrbuch';
import {
  LEHRBUCH_LEVELS,
  LEHRBUCH_VOLUMES,
  applyLehrbuchOverrides,
  buildLehrbuchBandAppendixPrintHtml,
  buildLehrbuchSolutionPrintHtml,
  buildLehrbuchStudentPrintHtml,
  countChapterTasks,
  getBandVocabGlossary,
  validateLehrbuchChapter,
} from '../../utils/lehrbuchLogic';
import {
  ensureBundledLehrbuchImports,
  exportLehrbuchOverridesToFile,
  listLehrbuchOverrides,
  loadLocalLehrbuchOverrides,
  parseLehrbuchOverridesJson,
  printLehrbuchHtmlA4,
  resetLehrbuchChapterOverride,
  saveLehrbuchChapterOverride,
} from '../../utils/lehrbuchStorage';

type ModuleFilter = 'all' | 'A' | 'B' | 'C' | 'D' | 'E';
type AppendixSubTab = 'tables' | 'verbs' | 'glossary' | 'modeltest' | 'solutions';

const BAND_COLORS: Record<LehrbuchLevel, string> = {
  A1: 'from-emerald-700 to-emerald-900',
  A2: 'from-teal-700 to-teal-900',
  B1: 'from-blue-800 to-slate-900',
  B2: 'from-indigo-800 to-slate-900',
  C1: 'from-amber-700 to-slate-900',
  C2: 'from-red-800 to-slate-900',
};

function cloneChapter(ch: LehrbuchChapter): LehrbuchChapter {
  return JSON.parse(JSON.stringify(ch)) as LehrbuchChapter;
}

export function LehrbuchStudioView() {
  const [overrides, setOverrides] = useState<Record<string, LehrbuchChapter>>(() =>
    loadLocalLehrbuchOverrides()
  );
  const [selectedLevel, setSelectedLevel] = useState<LehrbuchLevel>('A1');
  const [viewMode, setViewMode] = useState<'chapter' | 'appendix'>('chapter');
  const [selectedChapterId, setSelectedChapterId] = useState<string>(
    LEHRBUCH_VOLUMES[0].chapters[0].id
  );
  const [moduleFilter, setModuleFilter] = useState<ModuleFilter>('all');
  const [appendixTab, setAppendixTab] = useState<AppendixSubTab>('tables');
  const [chapterQuery, setChapterQuery] = useState('');
  const [glossaryQuery, setGlossaryQuery] = useState('');

  // Inline chapter editor state
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState<LehrbuchChapter | null>(null);
  const [saving, setSaving] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{
    tone: 'success' | 'info' | 'error';
    text: string;
  } | null>(null);

  const importInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    let active = true;
    listLehrbuchOverrides()
      .then((merged) => ensureBundledLehrbuchImports(merged))
      .then(({ overrides: finalMap, newlyImported }) => {
        if (!active) return;
        setOverrides(finalMap);
        if (newlyImported.length > 0) {
          setStatusMessage({
            tone: 'success',
            text: `${newlyImported.length} importierte Lehrbuch-Kapitel (${newlyImported[0].level}) erfolgreich bereitgestellt.`,
          });
        }
      })
      .catch(() => {
        // Local state already loaded
      });
    return () => {
      active = false;
    };
  }, []);

  const defaultChapterIds = useMemo(
    () => new Set(LEHRBUCH_VOLUMES.flatMap((v) => v.chapters.map((c) => c.id))),
    []
  );

  const volumes = useMemo(
    () => applyLehrbuchOverrides(LEHRBUCH_VOLUMES, overrides),
    [overrides]
  );

  const currentVolume = useMemo(
    () => volumes.find((v) => v.level === selectedLevel) ?? volumes[0],
    [volumes, selectedLevel]
  );

  const filteredChapters = useMemo(() => {
    const q = chapterQuery.trim().toLowerCase();
    if (!q) return currentVolume.chapters;
    return currentVolume.chapters.filter(
      (ch) =>
        ch.title.toLowerCase().includes(q) ||
        ch.subtitle.toLowerCase().includes(q) ||
        ch.grammarTitle.toLowerCase().includes(q)
    );
  }, [currentVolume, chapterQuery]);

  const currentChapter = useMemo(() => {
    const found = currentVolume.chapters.find((c) => c.id === selectedChapterId);
    return found ?? currentVolume.chapters[0];
  }, [currentVolume, selectedChapterId]);

  const activeChapter = isEditing && draft ? draft : currentChapter;
  const validation = useMemo(
    () => validateLehrbuchChapter(activeChapter),
    [activeChapter]
  );

  const glossaryEntries = useMemo(() => {
    const all = getBandVocabGlossary(currentVolume);
    const q = glossaryQuery.trim().toLowerCase();
    if (!q) return all;
    return all.filter(
      (item) =>
        item.term.toLowerCase().includes(q) ||
        item.ar.toLowerCase().includes(q) ||
        item.exampleDe.toLowerCase().includes(q)
    );
  }, [currentVolume, glossaryQuery]);

  const totalChaptersAllBands = useMemo(
    () => volumes.reduce((sum, v) => sum + v.chapters.length, 0),
    [volumes]
  );

  const totalTasksAllBands = useMemo(
    () =>
      volumes.reduce(
        (sum, v) => sum + v.chapters.reduce((cSum, ch) => cSum + countChapterTasks(ch), 0),
        0
      ),
    [volumes]
  );

  const handleSelectBand = (level: LehrbuchLevel) => {
    setSelectedLevel(level);
    const nextVol = volumes.find((v) => v.level === level) ?? volumes[0];
    setSelectedChapterId(nextVol.chapters[0].id);
    setViewMode('chapter');
    setIsEditing(false);
    setDraft(null);
    setConfirmReset(false);
    setChapterQuery('');
    setModuleFilter('all');
  };

  const handleSelectChapter = (chapterId: string) => {
    setSelectedChapterId(chapterId);
    setViewMode('chapter');
    setIsEditing(false);
    setDraft(null);
    setConfirmReset(false);
  };

  const handleStartEdit = () => {
    setDraft(cloneChapter(currentChapter));
    setIsEditing(true);
    setConfirmReset(false);
    setStatusMessage(null);
  };

  const handleCancelEdit = () => {
    setIsEditing(false);
    setDraft(null);
    setConfirmReset(false);
  };

  const handleSaveChapter = async () => {
    if (!draft) return;
    setSaving(true);
    try {
      const { chapter: saved, savedToCloud } = await saveLehrbuchChapterOverride(draft);
      setOverrides((prev) => ({ ...prev, [saved.id]: saved }));
      setIsEditing(false);
      setDraft(null);
      setStatusMessage({
        tone: 'success',
        text: savedToCloud
          ? `Kapitel „${saved.title}“ in der Cloud und lokal gespeichert.`
          : `Kapitel „${saved.title}“ lokal gespeichert.`,
      });
    } catch {
      setStatusMessage({
        tone: 'error',
        text: 'Kapitel konnte nicht gespeichert werden. Bitte versuchen Sie es erneut.',
      });
    } finally {
      setSaving(false);
    }
  };

  const handleConfirmReset = async () => {
    await resetLehrbuchChapterOverride(currentChapter.id);
    setOverrides((prev) => {
      const next = { ...prev };
      delete next[currentChapter.id];
      return next;
    });
    setIsEditing(false);
    setDraft(null);
    setConfirmReset(false);
    setStatusMessage({
      tone: 'info',
      text: `Standardfassung von Kapitel ${currentChapter.chapterNumber} wiederhergestellt.`,
    });
  };

  const handleImportJsonFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      const text = await file.text();
      const imported = parseLehrbuchOverridesJson(text, file.name);
      const nextMap: Record<string, LehrbuchChapter> = { ...overrides };
      for (const ch of imported) {
        const res = await saveLehrbuchChapterOverride(ch);
        nextMap[res.chapter.id] = res.chapter;
      }
      setOverrides(nextMap);
      if (imported[0]) {
        setSelectedLevel(imported[0].level);
        setSelectedChapterId(imported[0].id);
        setViewMode('chapter');
        setIsEditing(false);
        setDraft(null);
      }
      setStatusMessage({
        tone: 'success',
        text: `${imported.length} Lehrbuch-Kapitel aus „${file.name}“ erfolgreich importiert.`,
      });
    } catch (err) {
      setStatusMessage({
        tone: 'error',
        text: err instanceof Error ? err.message : 'Import der Lehrbuch-Datei fehlgeschlagen.',
      });
    }
  };

  const handlePrintStudentChapter = () => {
    const html = buildLehrbuchStudentPrintHtml(activeChapter, LOGO_SRC);
    printLehrbuchHtmlA4(
      html,
      `GoGermany Lehrbuch ${activeChapter.level} K${activeChapter.chapterNumber} – Schüler-PDF`
    );
    setStatusMessage({
      tone: 'success',
      text: `Schüler-PDF (ohne Lösungen) für Kapitel ${activeChapter.chapterNumber} zum Drucken geöffnet.`,
    });
  };

  const handlePrintSolutionChapter = () => {
    const html = buildLehrbuchSolutionPrintHtml(activeChapter, LOGO_SRC);
    printLehrbuchHtmlA4(
      html,
      `GoGermany Lösungsblatt ${activeChapter.level} K${activeChapter.chapterNumber}`
    );
    setStatusMessage({
      tone: 'success',
      text: `Separates Lösungsblatt-PDF für Kapitel ${activeChapter.chapterNumber} zum Drucken geöffnet.`,
    });
  };

  const handlePrintAppendix = (mode: 'student' | 'solutions') => {
    const html = buildLehrbuchBandAppendixPrintHtml(currentVolume, mode, LOGO_SRC);
    printLehrbuchHtmlA4(
      html,
      mode === 'student'
        ? `GoGermany Band ${currentVolume.bandNumber} (${currentVolume.level}) Anhang`
        : `GoGermany Band ${currentVolume.bandNumber} (${currentVolume.level}) Separates Lösungsbuch`
    );
    setStatusMessage({
      tone: 'success',
      text:
        mode === 'student'
          ? `Band-Anhang Schüler-PDF (ohne Lösungen) für ${currentVolume.level} geöffnet.`
          : `Separates Band-Lösungsbuch PDF für ${currentVolume.level} geöffnet.`,
    });
  };

  const updateDraftBlockItem = (
    blockIndex: number,
    itemIndex: number,
    field: 'prompt' | 'answer' | 'explanation',
    value: string
  ) => {
    if (!draft) return;
    const nextBlocks: LehrbuchExerciseBlock[] = draft.exerciseBlocks.map((b, bi) => {
      if (bi !== blockIndex) return b;
      return {
        ...b,
        items: b.items.map((it, ii) => (ii === itemIndex ? { ...it, [field]: value } : it)),
      };
    });
    setDraft({ ...draft, exerciseBlocks: nextBlocks });
  };

  const addDraftExerciseItem = (blockIndex: number) => {
    if (!draft) return;
    const totalNow = countChapterTasks(draft);
    const nextNum = String(totalNow + 1).padStart(2, '0');
    const nextBlocks = draft.exerciseBlocks.map((b, bi) => {
      if (bi !== blockIndex) return b;
      return {
        ...b,
        items: [
          ...b.items,
          {
            num: nextNum,
            prompt: 'Neuer Übungssatz mit Lücke ___.',
            ...(b.kind === 'auswahl' ? { options: ['Option A', 'Option B', 'Option C'] } : {}),
            answer: b.kind === 'auswahl' ? 'Option A' : 'Lösung',
            explanation: 'Konkrete grammatikalische Begründung für diesen Satz.',
          },
        ],
      };
    });
    setDraft({ ...draft, exerciseBlocks: nextBlocks });
  };

  const removeDraftExerciseItem = (blockIndex: number, itemIndex: number) => {
    if (!draft) return;
    let running = 1;
    const nextBlocks = draft.exerciseBlocks.map((b, bi) => {
      const filtered =
        bi === blockIndex ? b.items.filter((_, ii) => ii !== itemIndex) : b.items;
      return {
        ...b,
        items: filtered.map((it) => ({
          ...it,
          num: String(running++).padStart(2, '0'),
        })),
      };
    });
    setDraft({ ...draft, exerciseBlocks: nextBlocks });
  };

  const isCustomized = Boolean(overrides[currentChapter.id]);
  const editedCount = Object.keys(overrides).length;

  return (
    <section className="space-y-4 pb-12" aria-label="GoGermany Lehrbuch A1 bis C2">
      {/* Top GoGermany Lehrbuch Header Banner */}
      <div className="rounded-2xl bg-[#0F1E3D] text-white border border-slate-800 shadow-md overflow-hidden">
        <div className="h-1.5 flex">
          <span className="flex-1 bg-slate-950" />
          <span className="flex-1 bg-red-600" />
          <span className="flex-1 bg-amber-400" />
        </div>
        <div className="p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="flex items-start gap-3">
            <img
              src={LOGO_SRC}
              alt="GoGermany Logo"
              className="w-12 h-12 rounded-full object-cover ring-2 ring-amber-400 shrink-0"
            />
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-lg sm:text-xl font-extrabold tracking-tight">
                  GoGermany Lehrbuch (A1–C2) · Kurs- &amp; Übungsbuch
                </h2>
                <span className="px-2 py-0.5 rounded-md bg-amber-400/20 border border-amber-300/40 text-amber-200 text-xs font-bold">
                  6 Bände · {totalChaptersAllBands} Kapitel · {totalTasksAllBands} Aufgaben
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-200 mt-1">
                Vollständiges Lehrwerk von A1 bis C2 mit Bausteinen A–E, DE/AR-Kurzbrücke,
                Band-Anhang, Direkt-Editor &amp; getrenntem Schüler- und Lösungsblatt-Druck.
              </p>
            </div>
          </div>

          {/* Backup / Import Controls */}
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => exportLehrbuchOverridesToFile(overrides)}
              disabled={editedCount === 0}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 disabled:opacity-40 text-xs font-bold border border-white/20 transition-colors cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              Änderungen sichern ({editedCount})
            </button>
            <button
              type="button"
              onClick={() => importInputRef.current?.click()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-bold border border-white/20 transition-colors cursor-pointer"
            >
              <Upload className="w-3.5 h-3.5" aria-hidden="true" />
              JSON importieren
            </button>
            <input
              ref={importInputRef}
              type="file"
              accept=".json,application/json"
              className="hidden"
              onChange={handleImportJsonFile}
              aria-label="Lehrbuch-Änderungen als JSON importieren"
            />
          </div>
        </div>

        {/* Band 1–6 Switcher */}
        <div className="px-4 sm:px-5 pb-4">
          <nav
            aria-label="Lehrbuch-Bände A1 bis C2"
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2"
          >
            {LEHRBUCH_LEVELS.map((lvl, idx) => {
              const vol = volumes.find((v) => v.level === lvl)!;
              const active = selectedLevel === lvl;
              return (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => handleSelectBand(lvl)}
                  aria-pressed={active}
                  className={`text-left px-3 py-2 rounded-xl border transition-all cursor-pointer ${
                    active
                      ? 'bg-amber-400 text-slate-950 border-amber-300 shadow-sm'
                      : 'bg-white/10 text-white border-white/15 hover:bg-white/20'
                  }`}
                >
                  <div className="flex items-center justify-between gap-1">
                    <span className="text-xs font-extrabold">
                      Band {idx + 1} · {lvl}
                    </span>
                    <span
                      className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
                        active ? 'bg-slate-900 text-amber-300' : 'bg-black/25 text-slate-200'
                      }`}
                    >
                      {vol.chapters.length} Kap.
                    </span>
                  </div>
                  <p
                    className={`text-[11px] mt-0.5 truncate ${
                      active ? 'text-slate-900 font-semibold' : 'text-slate-300'
                    }`}
                  >
                    {lvl === 'A1'
                      ? 'Grundstufe Einstieg'
                      : lvl === 'A2'
                        ? 'Alltag & Beruf'
                        : lvl === 'B1'
                          ? 'Mittelstufe & telc B1'
                          : lvl === 'B2'
                            ? 'Masterclass & telc B2'
                            : lvl === 'C1'
                              ? 'Wissenschaft & C1'
                              : 'Meisterstufe & GDS'}
                  </p>
                </button>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Status Toast */}
      {statusMessage && (
        <div
          role="status"
          className={`flex items-center justify-between gap-2 px-4 py-2.5 rounded-xl border text-xs font-bold ${
            statusMessage.tone === 'success'
              ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
              : statusMessage.tone === 'error'
                ? 'bg-red-50 border-red-200 text-red-900'
                : 'bg-blue-50 border-blue-200 text-blue-900'
          }`}
        >
          <span>{statusMessage.text}</span>
          <button
            type="button"
            onClick={() => setStatusMessage(null)}
            aria-label="Meldung schließen"
            className="p-0.5 hover:opacity-70 cursor-pointer"
          >
            <X className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      )}

      {/* Band Info Strip */}
      <div
        className={`rounded-xl bg-gradient-to-r ${BAND_COLORS[selectedLevel]} text-white px-4 py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2`}
      >
        <div>
          <h3 className="text-sm sm:text-base font-extrabold">{currentVolume.title}</h3>
          <p className="text-xs text-white/85">{currentVolume.targetDescription}</p>
        </div>
        <span className="text-xs font-bold bg-black/25 px-3 py-1 rounded-lg border border-white/20 shrink-0">
          Prüfungsziel: {currentVolume.examFocus}
        </span>
      </div>

      {/* Main Split Layout: Left Chapter Sidebar + Right Stage */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Left Navigation Column */}
        <aside className="lg:col-span-4 xl:col-span-3 bg-white rounded-2xl border border-slate-200 shadow-xs p-3.5 space-y-3">
          <div className="relative">
            <Search
              className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={chapterQuery}
              onChange={(e) => setChapterQuery(e.target.value)}
              placeholder={`Kapitel in Band ${currentVolume.bandNumber} suchen...`}
              aria-label="Kapitel im aktuellen Band suchen"
              className="w-full pl-8 pr-3 py-1.5 rounded-lg border border-slate-300 text-xs text-slate-900 focus:outline-none focus:border-[#0F1E3D]"
            />
          </div>

          <nav aria-label={`Kapitel in ${currentVolume.title}`} className="space-y-1.5">
            {(() => {
              const importedList = filteredChapters.filter((ch) => !defaultChapterIds.has(ch.id));
              const defaultList = filteredChapters.filter((ch) => defaultChapterIds.has(ch.id));
              const renderChapterButton = (ch: LehrbuchChapter) => {
                const active = viewMode === 'chapter' && currentChapter.id === ch.id;
                const isImportedOnly = !defaultChapterIds.has(ch.id);
                const edited = Boolean(overrides[ch.id]) && !isImportedOnly;
                return (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => handleSelectChapter(ch.id)}
                    aria-current={active ? 'page' : undefined}
                    className={`w-full text-left px-3 py-2.5 rounded-xl border transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#0F1E3D] text-white border-[#0F1E3D] shadow-xs'
                        : isImportedOnly
                          ? 'bg-indigo-50/70 text-slate-900 border-indigo-200 hover:bg-indigo-100/70'
                          : 'bg-slate-50/70 text-slate-800 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`text-[11px] font-extrabold ${
                          active ? 'text-amber-300' : isImportedOnly ? 'text-indigo-700' : 'text-red-700'
                        }`}
                      >
                        Kapitel {String(ch.chapterNumber).padStart(2, '0')}
                      </span>
                      <span className="flex items-center gap-1">
                        {isImportedOnly && (
                          <span
                            className="text-[10px] px-1.5 py-0.5 rounded bg-indigo-600 text-white font-bold"
                            title={ch.importedSource || 'Importiertes Kapitel'}
                          >
                            Import
                          </span>
                        )}
                        {edited && (
                          <span
                            className="text-[10px] px-1.5 py-0.5 rounded bg-emerald-500 text-white font-bold"
                            title="Bearbeitet"
                          >
                            Bearbeitet
                          </span>
                        )}
                        <span
                          className={`text-[10px] font-bold ${
                            active ? 'text-slate-300' : 'text-slate-500'
                          }`}
                        >
                          {countChapterTasks(ch)} Aufg.
                        </span>
                      </span>
                    </div>
                    <div className="text-xs font-bold mt-0.5 leading-snug">{ch.title}</div>
                  </button>
                );
              };

              return (
                <>
                  {importedList.length > 0 && (
                    <div className="space-y-1.5 pb-2 mb-2 border-b border-indigo-200">
                      <div className="px-1 text-[10px] font-extrabold uppercase tracking-wider text-indigo-700">
                        Importierte Kapitel ({importedList.length})
                      </div>
                      {importedList.map(renderChapterButton)}
                    </div>
                  )}
                  {defaultList.map(renderChapterButton)}
                </>
              );
            })()}
          </nav>

          {/* Band Appendix Entry */}
          <div className="pt-2 border-t border-slate-200">
            <button
              type="button"
              onClick={() => {
                setViewMode('appendix');
                setIsEditing(false);
                setDraft(null);
              }}
              aria-current={viewMode === 'appendix' ? 'page' : undefined}
              className={`w-full text-left px-3 py-2.5 rounded-xl border transition-colors cursor-pointer flex items-start gap-2.5 ${
                viewMode === 'appendix'
                  ? 'bg-red-700 text-white border-red-700 shadow-xs'
                  : 'bg-amber-50 text-slate-900 border-amber-300 hover:bg-amber-100'
              }`}
            >
              <Library className="w-4 h-4 mt-0.5 shrink-0" aria-hidden="true" />
              <div>
                <div className="text-xs font-extrabold">
                  Anhang · Band {currentVolume.bandNumber} ({currentVolume.level})
                </div>
                <div
                  className={`text-[11px] mt-0.5 ${
                    viewMode === 'appendix' ? 'text-red-100' : 'text-slate-600'
                  }`}
                >
                  Tabellen, Verbliste, Wortschatz DE–AR, Modelltest &amp; Lösungsbuch
                </div>
              </div>
            </button>
          </div>
        </aside>

        {/* Right Stage Column */}
        <div className="lg:col-span-8 xl:col-span-9 space-y-4">
          {viewMode === 'appendix' ? (
            <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-5 space-y-4">
              {/* Appendix Header & Print Buttons */}
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 pb-3 border-b border-slate-200">
                <div>
                  <span className="text-xs font-extrabold uppercase tracking-wider text-red-700">
                    Band-Anhang · {currentVolume.level}
                  </span>
                  <h3 className="text-lg font-extrabold text-[#0F1E3D]">
                    {currentVolume.title} – Nachschlagewerk &amp; Modelltest
                  </h3>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handlePrintAppendix('student')}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#0F1E3D] hover:bg-slate-800 text-white text-xs font-bold shadow-xs cursor-pointer"
                  >
                    <Printer className="w-3.5 h-3.5" aria-hidden="true" />
                    Anhang Schüler-PDF (ohne Lösungen)
                  </button>
                  <button
                    type="button"
                    onClick={() => handlePrintAppendix('solutions')}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-red-700 hover:bg-red-800 text-white text-xs font-bold shadow-xs cursor-pointer"
                  >
                    <FileCheck2 className="w-3.5 h-3.5" aria-hidden="true" />
                    Lösungsbuch-PDF (separat)
                  </button>
                </div>
              </div>

              {/* Appendix 5 Sub-Tabs */}
              <div
                role="tablist"
                aria-label="Band-Anhang Bereiche"
                className="flex flex-wrap gap-1.5"
              >
                {(
                  [
                    ['tables', 'Grammatik-Tabellen'],
                    ['verbs', `Verbliste (${currentVolume.appendix.verbList.length})`],
                    ['glossary', `Wortschatz DE–AR (${getBandVocabGlossary(currentVolume).length})`],
                    ['modeltest', 'Modelltest (ohne Lösungen)'],
                    ['solutions', 'Separates Lösungsbuch'],
                  ] as Array<[AppendixSubTab, string]>
                ).map(([tabKey, label]) => (
                  <button
                    key={tabKey}
                    type="button"
                    role="tab"
                    aria-selected={appendixTab === tabKey}
                    onClick={() => setAppendixTab(tabKey)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors cursor-pointer ${
                      appendixTab === tabKey
                        ? 'bg-[#0F1E3D] text-white border-[#0F1E3D]'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>

              {/* Sub-tab: Grammar Tables */}
              {appendixTab === 'tables' && (
                <div className="space-y-4">
                  {currentVolume.appendix.grammarTables.map((table) => (
                    <div
                      key={table.title}
                      className="rounded-xl border border-slate-200 overflow-hidden"
                    >
                      <div className="bg-slate-100 px-4 py-2 text-xs font-extrabold text-[#0F1E3D]">
                        {table.title}
                      </div>
                      <div className="overflow-x-auto">
                        <table className="w-full text-xs text-left">
                          <thead className="bg-[#0F1E3D] text-white">
                            <tr>
                              {table.headers.map((h) => (
                                <th key={h} className="px-3 py-2 font-bold">
                                  {h}
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-200">
                            {table.rows.map((row, rIdx) => (
                              <tr key={rIdx} className="odd:bg-white even:bg-slate-50">
                                {row.map((cell, cIdx) => (
                                  <td key={cIdx} className="px-3 py-2 text-slate-800">
                                    {cell}
                                  </td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Sub-tab: Verb List */}
              {appendixTab === 'verbs' && (
                <div className="rounded-xl border border-slate-200 overflow-hidden">
                  <div className="bg-slate-100 px-4 py-2 text-xs font-extrabold text-[#0F1E3D]">
                    {currentVolume.appendix.verbListTitle}
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-xs text-left">
                      <thead className="bg-[#0F1E3D] text-white">
                        <tr>
                          {currentVolume.appendix.verbListHeaders.map((h) => (
                            <th key={h} className="px-3 py-2 font-bold">
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200">
                        {currentVolume.appendix.verbList.map((v) => (
                          <tr key={v.infinitiv} className="odd:bg-white even:bg-slate-50">
                            <td className="px-3 py-2 font-bold text-[#0F1E3D]">{v.infinitiv}</td>
                            <td className="px-3 py-2">{v.praesens3}</td>
                            <td className="px-3 py-2">{v.praeteritum}</td>
                            <td className="px-3 py-2">{v.perfekt}</td>
                            <td className="px-3 py-2 text-right font-medium" dir="rtl">
                              {v.ar}
                            </td>
                            <td className="px-3 py-2 text-slate-600">{v.note || '—'}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* Sub-tab: Wortschatz DE-AR */}
              {appendixTab === 'glossary' && (
                <div className="space-y-3">
                  <input
                    type="search"
                    value={glossaryQuery}
                    onChange={(e) => setGlossaryQuery(e.target.value)}
                    placeholder="Wortschatz Deutsch oder Arabisch durchsuchen..."
                    aria-label="Band-Wortschatz durchsuchen"
                    className="w-full sm:w-80 px-3 py-1.5 rounded-lg border border-slate-300 text-xs"
                  />
                  <div className="overflow-x-auto rounded-xl border border-slate-200">
                    <table className="w-full text-xs text-left">
                      <thead className="bg-[#0F1E3D] text-white">
                        <tr>
                          <th className="px-3 py-2">Deutsch</th>
                          <th className="px-3 py-2">Kap.</th>
                          <th className="px-3 py-2">Beispielsatz</th>
                          <th className="px-3 py-2 text-right">Arabisch</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200">
                        {glossaryEntries.map((item) => (
                          <tr key={`${item.chapterNumber}-${item.term}`} className="odd:bg-white even:bg-slate-50">
                            <td className="px-3 py-2 font-bold text-[#0F1E3D]">
                              {item.term}
                              {item.forms && (
                                <div className="text-[11px] font-normal text-slate-500">
                                  {item.forms}
                                </div>
                              )}
                            </td>
                            <td className="px-3 py-2 font-bold text-slate-500">
                              K{item.chapterNumber}
                            </td>
                            <td className="px-3 py-2 text-slate-700">{item.exampleDe}</td>
                            <td className="px-3 py-2 text-right font-medium text-slate-900" dir="rtl">
                              {item.ar}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* Sub-tab: Modelltest (Student View — ZERO Solutions) */}
              {appendixTab === 'modeltest' && (
                <div className="space-y-4">
                  <div className="rounded-xl bg-amber-50 border border-amber-300 px-4 py-2.5 text-xs font-bold text-amber-950">
                    Schüleransicht (ohne Lösungen): Die Musterlösungen und Begründungen finden Sie
                    im separaten Reiter „Separates Lösungsbuch“ oder im Lösungsbuch-PDF.
                  </div>
                  <div className="rounded-xl border border-slate-200 p-4 space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h4 className="text-sm font-extrabold text-[#0F1E3D]">
                        {currentVolume.appendix.modelTest.title}
                      </h4>
                      <span className="text-xs font-bold text-slate-600">
                        {currentVolume.appendix.modelTest.durationMinutes} Min. · max.{' '}
                        {currentVolume.appendix.modelTest.maxPoints} Punkte
                      </span>
                    </div>
                    <p className="text-xs text-slate-600">
                      {currentVolume.appendix.modelTest.examFormat}
                    </p>
                    <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 mt-2">
                      <div className="text-xs font-extrabold text-[#0F1E3D] mb-1">
                        {currentVolume.appendix.modelTest.readingTitle}
                      </div>
                      <p className="text-xs leading-relaxed text-slate-800">
                        {currentVolume.appendix.modelTest.readingText}
                      </p>
                    </div>

                    <div className="space-y-2.5 pt-2">
                      {currentVolume.appendix.modelTest.items.map((item) => (
                        <div
                          key={item.num}
                          className="rounded-lg border border-slate-200 p-3 text-xs"
                        >
                          <div className="font-bold text-slate-900">
                            <span className="text-[#0F1E3D] mr-1.5">{item.num}.</span>
                            <span className="text-red-700 mr-1.5">[{item.part}]</span>
                            {item.prompt}
                          </div>
                          {item.options && (
                            <div className="mt-1.5 flex flex-wrap gap-3 text-slate-700">
                              {item.options.map((opt, idx) => (
                                <span key={opt} className="inline-flex items-center gap-1">
                                  <span className="font-extrabold">
                                    {['A)', 'B)', 'C)'][idx] || `${idx + 1})`}
                                  </span>{' '}
                                  {opt}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
                      <div className="rounded-lg bg-slate-50 border border-slate-200 p-3 text-xs">
                        <div className="font-extrabold text-[#0F1E3D] mb-1">Schreiben</div>
                        <p className="text-slate-700">
                          {currentVolume.appendix.modelTest.writingPromptDe}
                        </p>
                      </div>
                      <div className="rounded-lg bg-slate-50 border border-slate-200 p-3 text-xs">
                        <div className="font-extrabold text-[#0F1E3D] mb-1">Sprechen</div>
                        <p className="text-slate-700">
                          {currentVolume.appendix.modelTest.speakingPromptDe}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Sub-tab: Separates Lösungsbuch */}
              {appendixTab === 'solutions' && (
                <div className="space-y-4">
                  <div className="rounded-xl bg-red-50 border border-red-200 px-4 py-2.5 text-xs font-bold text-red-900">
                    Separates Dozenten-Lösungsbuch für Band {currentVolume.bandNumber} (
                    {currentVolume.level}) – getrennt vom Schüler-Übungsteil.
                  </div>

                  <div className="rounded-xl border border-slate-200 p-4 space-y-2">
                    <h4 className="text-sm font-extrabold text-[#0F1E3D]">
                      Modelltest-Lösungen ({currentVolume.appendix.modelTest.title})
                    </h4>
                    <div className="divide-y divide-slate-200">
                      {currentVolume.appendix.modelTest.items.map((item) => (
                        <div key={item.num} className="py-2 text-xs">
                          <div>
                            <span className="font-extrabold text-[#0F1E3D] mr-1.5">{item.num}.</span>
                            <span className="font-bold text-emerald-800">{item.answer}</span>
                          </div>
                          <p className="text-slate-600 mt-0.5">Begründung: {item.explanation}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-3">
                    {currentVolume.chapters.map((ch) => (
                      <details
                        key={ch.id}
                        className="rounded-xl border border-slate-200 bg-slate-50/50 p-3"
                      >
                        <summary className="cursor-pointer text-xs font-extrabold text-[#0F1E3D]">
                          Kapitel {ch.chapterNumber}: {ch.title} ({countChapterTasks(ch)} Lösungen)
                        </summary>
                        <div className="mt-3 space-y-3">
                          {ch.exerciseBlocks.map((b) => (
                            <div key={b.id} className="bg-white rounded-lg border border-slate-200 p-3">
                              <div className="text-xs font-bold text-[#0F1E3D] mb-1.5">
                                {b.title}
                              </div>
                              <div className="divide-y divide-slate-100">
                                {b.items.map((it) => (
                                  <div key={it.num} className="py-1.5 text-xs">
                                    <span className="font-extrabold text-[#0F1E3D] mr-1.5">
                                      {it.num}.
                                    </span>
                                    <span className="font-bold text-emerald-800">{it.answer}</span>
                                    <span className="text-slate-600"> — {it.explanation}</span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          ))}
                        </div>
                      </details>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : (
            /* CHAPTER VIEW (Modules A-E + Direct Editor + Two Separate Print Buttons) */
            <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-5 space-y-5">
              {/* Chapter Header + Action Toolbar */}
              <div className="flex flex-col xl:flex-row xl:items-start xl:justify-between gap-4 pb-4 border-b border-slate-200">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-2 py-0.5 rounded bg-[#0F1E3D] text-amber-300 text-xs font-extrabold">
                      Band {activeChapter.bandNumber} · {activeChapter.level} · Kapitel{' '}
                      {activeChapter.chapterNumber}
                    </span>
                    {validation.ok ? (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-emerald-50 border border-emerald-200 text-emerald-800 text-[11px] font-bold">
                        <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                        Geprüft: {validation.totalTasks}/{validation.totalTasks} Aufgaben &amp;
                        Begründungen fehlerfrei
                      </span>
                    ) : (
                      <span className="px-2 py-0.5 rounded bg-amber-50 border border-amber-300 text-amber-900 text-[11px] font-bold">
                        Prüfhinweis: {validation.issues[0]}
                      </span>
                    )}
                  </div>
                  <h3 className="text-xl font-extrabold text-[#0F1E3D]">{activeChapter.title}</h3>
                  <p className="text-xs sm:text-sm text-slate-600">{activeChapter.subtitle}</p>
                </div>

                {/* Print & Edit Buttons */}
                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={handlePrintStudentChapter}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#0F1E3D] hover:bg-slate-800 text-white text-xs font-bold shadow-xs cursor-pointer"
                  >
                    <Printer className="w-3.5 h-3.5" aria-hidden="true" />
                    Schüler-PDF (ohne Lösungen)
                  </button>
                  <button
                    type="button"
                    onClick={handlePrintSolutionChapter}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-red-700 hover:bg-red-800 text-white text-xs font-bold shadow-xs cursor-pointer"
                  >
                    <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                    Lösungsblatt-PDF (separat auf letzter Seite)
                  </button>
                  {!isEditing ? (
                    <button
                      type="button"
                      onClick={handleStartEdit}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-400 hover:bg-amber-500 text-slate-950 text-xs font-extrabold shadow-xs cursor-pointer"
                    >
                      <Edit3 className="w-3.5 h-3.5" aria-hidden="true" />
                      Kapitel bearbeiten
                    </button>
                  ) : (
                    <>
                      <button
                        type="button"
                        onClick={handleSaveChapter}
                        disabled={saving}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold shadow-xs cursor-pointer"
                      >
                        <Save className="w-3.5 h-3.5" aria-hidden="true" />
                        {saving ? 'Speichert...' : 'Speichern'}
                      </button>
                      <button
                        type="button"
                        onClick={handleCancelEdit}
                        className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold cursor-pointer"
                      >
                        Abbrechen
                      </button>
                    </>
                  )}
                </div>
              </div>

              {/* Reset Customized / Remove Imported Chapter Bar */}
              {isCustomized && (
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-emerald-50/70 border border-emerald-200 px-3.5 py-2 text-xs">
                  <span className="font-bold text-emerald-900">
                    {defaultChapterIds.has(currentChapter.id)
                      ? 'Dieses Kapitel enthält Ihre eigenen Anpassungen.'
                      : `Importiertes Kapitel (${currentChapter.importedSource || 'JSON-Import'}).`}
                  </span>
                  {!confirmReset ? (
                    <button
                      type="button"
                      onClick={() => setConfirmReset(true)}
                      className="inline-flex items-center gap-1 text-red-700 hover:text-red-900 font-bold cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                      {defaultChapterIds.has(currentChapter.id)
                        ? 'Standard wiederherstellen'
                        : 'Importiertes Kapitel entfernen'}
                    </button>
                  ) : (
                    <span className="inline-flex items-center gap-2">
                      <span className="font-bold text-red-800">
                        {defaultChapterIds.has(currentChapter.id)
                          ? 'Wirklich zurücksetzen?'
                          : 'Kapitel wirklich entfernen?'}
                      </span>
                      <button
                        type="button"
                        onClick={handleConfirmReset}
                        className="px-2 py-0.5 rounded bg-red-700 text-white font-bold cursor-pointer"
                      >
                        {defaultChapterIds.has(currentChapter.id) ? 'Ja, zurücksetzen' : 'Ja, entfernen'}
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmReset(false)}
                        className="px-2 py-0.5 rounded bg-white border border-slate-300 text-slate-700 font-bold cursor-pointer"
                      >
                        Abbrechen
                      </button>
                    </span>
                  )}
                </div>
              )}

              {/* Direct Inline Editor Mode */}
              {isEditing && draft ? (
                <div className="space-y-5 bg-slate-50 rounded-xl border border-slate-200 p-4">
                  <div className="flex items-center justify-between">
                    <h4 className="text-sm font-extrabold text-[#0F1E3D]">
                      Direkt-Editor · Kapitel {draft.chapterNumber} ({draft.level})
                    </h4>
                    <span className="text-xs text-slate-600">
                      Alle Änderungen werden für Schüler-PDF &amp; Lösungsblatt-PDF übernommen.
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <label className="block text-xs font-bold text-slate-700">
                      Kapiteltitel
                      <input
                        type="text"
                        value={draft.title}
                        onChange={(e) => setDraft({ ...draft, title: e.target.value })}
                        className="mt-1 w-full px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-slate-900 font-normal"
                      />
                    </label>
                    <label className="block text-xs font-bold text-slate-700">
                      Untertitel
                      <input
                        type="text"
                        value={draft.subtitle}
                        onChange={(e) => setDraft({ ...draft, subtitle: e.target.value })}
                        className="mt-1 w-full px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-slate-900 font-normal"
                      />
                    </label>
                    <label className="block text-xs font-bold text-slate-700">
                      Einstieg (Deutsch)
                      <textarea
                        rows={3}
                        value={draft.introDe}
                        onChange={(e) => setDraft({ ...draft, introDe: e.target.value })}
                        className="mt-1 w-full px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-slate-900 font-normal"
                      />
                    </label>
                    <label className="block text-xs font-bold text-slate-700">
                      Arabische Kurzbrücke (RTL)
                      <textarea
                        rows={3}
                        dir="rtl"
                        value={draft.introAr}
                        onChange={(e) => setDraft({ ...draft, introAr: e.target.value })}
                        className="mt-1 w-full px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-slate-900 font-normal"
                      />
                    </label>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2 border-t border-slate-200">
                    <label className="block text-xs font-bold text-slate-700">
                      Grammatik-Titel
                      <input
                        type="text"
                        value={draft.grammarTitle}
                        onChange={(e) => setDraft({ ...draft, grammarTitle: e.target.value })}
                        className="mt-1 w-full px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-slate-900 font-normal"
                      />
                    </label>
                    <label className="block text-xs font-bold text-slate-700">
                      Strukturformel / Merksatz
                      <input
                        type="text"
                        value={draft.grammarFormula}
                        onChange={(e) => setDraft({ ...draft, grammarFormula: e.target.value })}
                        className="mt-1 w-full px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-slate-900 font-normal"
                      />
                    </label>
                    <label className="block text-xs font-bold text-slate-700 md:col-span-2">
                      Grammatik-Erklärung (Deutsch)
                      <textarea
                        rows={3}
                        value={draft.grammarExplanationDe}
                        onChange={(e) =>
                          setDraft({ ...draft, grammarExplanationDe: e.target.value })
                        }
                        className="mt-1 w-full px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-slate-900 font-normal"
                      />
                    </label>
                  </div>

                  {/* Editable Exercise Blocks (Prompt + Solution + Individual Explanation) */}
                  <div className="space-y-4 pt-2 border-t border-slate-200">
                    <h5 className="text-xs font-extrabold uppercase tracking-wide text-[#0F1E3D]">
                      Aufgaben, Lösungen &amp; individuelle Begründungen bearbeiten
                    </h5>
                    {draft.exerciseBlocks.map((block, bIdx) => (
                      <div
                        key={block.id}
                        className="bg-white rounded-xl border border-slate-200 p-3.5 space-y-3"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="text-xs font-extrabold text-[#0F1E3D]">
                            {block.title} ({block.items.length} Aufgaben)
                          </div>
                          <button
                            type="button"
                            onClick={() => addDraftExerciseItem(bIdx)}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#0F1E3D] text-white text-[11px] font-bold cursor-pointer"
                          >
                            <Plus className="w-3 h-3" aria-hidden="true" />
                            Aufgabe hinzufügen
                          </button>
                        </div>

                        <label className="block text-xs font-bold text-slate-700">
                          Einmalige Block-Arbeitsanweisung
                          <input
                            type="text"
                            value={block.instruction}
                            onChange={(e) => {
                              const next = draft.exerciseBlocks.map((bl, idx) =>
                                idx === bIdx ? { ...bl, instruction: e.target.value } : bl
                              );
                              setDraft({ ...draft, exerciseBlocks: next });
                            }}
                            className="mt-1 w-full px-2.5 py-1 rounded border border-slate-300 text-xs font-normal"
                          />
                        </label>

                        <div className="space-y-2.5">
                          {block.items.map((item, iIdx) => (
                            <div
                              key={`${block.id}-${item.num}-${iIdx}`}
                              className="rounded-lg bg-slate-50 border border-slate-200 p-2.5 space-y-1.5"
                            >
                              <div className="flex items-center justify-between">
                                <span className="text-xs font-extrabold text-[#0F1E3D]">
                                  Nr. {item.num}
                                </span>
                                {block.items.length > 1 && (
                                  <button
                                    type="button"
                                    onClick={() => removeDraftExerciseItem(bIdx, iIdx)}
                                    aria-label={`Aufgabe ${item.num} entfernen`}
                                    className="text-red-600 hover:text-red-800 p-0.5 cursor-pointer"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                                  </button>
                                )}
                              </div>
                              <input
                                type="text"
                                value={item.prompt}
                                onChange={(e) =>
                                  updateDraftBlockItem(bIdx, iIdx, 'prompt', e.target.value)
                                }
                                aria-label={`Aufgabentext ${item.num}`}
                                placeholder="Aufgabensatz"
                                className="w-full px-2.5 py-1 rounded border border-slate-300 bg-white text-xs"
                              />
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                                <input
                                  type="text"
                                  value={item.answer}
                                  onChange={(e) =>
                                    updateDraftBlockItem(bIdx, iIdx, 'answer', e.target.value)
                                  }
                                  aria-label={`Lösung ${item.num}`}
                                  placeholder="Musterlösung"
                                  className="w-full px-2.5 py-1 rounded border border-emerald-300 bg-emerald-50/40 text-xs font-semibold text-emerald-950"
                                />
                                <input
                                  type="text"
                                  value={item.explanation}
                                  onChange={(e) =>
                                    updateDraftBlockItem(bIdx, iIdx, 'explanation', e.target.value)
                                  }
                                  aria-label={`Begründung ${item.num}`}
                                  placeholder="Individuelle grammatikalische Begründung"
                                  className="w-full px-2.5 py-1 rounded border border-slate-300 bg-white text-xs"
                                />
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                /* STANDARD READING & TEACHING VIEW (Modules A–E) */
                <>
                  {/* Module Filter Pills */}
                  <div
                    role="tablist"
                    aria-label="Kapitel-Bausteine A bis E"
                    className="flex flex-wrap gap-1.5"
                  >
                    {(
                      [
                        ['all', 'Alle Bausteine (A–E)'],
                        ['A', 'A. Einstieg & Dialog'],
                        ['B', 'B. Wortschatz & Redemittel'],
                        ['C', 'C. Grammatik & Stolperfallen'],
                        ['D', `D. Übungsteil (${countChapterTasks(activeChapter)} Aufg. · ohne Lösungen)`],
                        ['E', 'E. Sprechen, Schreiben & Prüfung'],
                      ] as Array<[ModuleFilter, string]>
                    ).map(([key, label]) => (
                      <button
                        key={key}
                        type="button"
                        role="tab"
                        aria-selected={moduleFilter === key}
                        onClick={() => setModuleFilter(key)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors cursor-pointer ${
                          moduleFilter === key
                            ? 'bg-[#0F1E3D] text-white border-[#0F1E3D]'
                            : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                        }`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>

                  {/* Module A: Einstieg & Dialog */}
                  {(moduleFilter === 'all' || moduleFilter === 'A') && (
                    <section className="rounded-xl border border-slate-200 p-4 space-y-3">
                      <h4 className="text-sm font-extrabold text-[#0F1E3D] flex items-center gap-2 border-b border-slate-100 pb-2">
                        <BookOpen className="w-4 h-4 text-red-700" aria-hidden="true" />
                        A. Einstieg &amp; Dialog (+ zweisprachige DE/AR-Kurzbrücke)
                      </h4>
                      <p className="text-sm text-slate-800 leading-relaxed">
                        {activeChapter.introDe}
                      </p>
                      <p
                        dir="rtl"
                        className="text-sm text-slate-700 bg-slate-50 border-r-4 border-amber-400 px-3 py-2 rounded-r-md"
                      >
                        {activeChapter.introAr}
                      </p>

                      <div>
                        <div className="text-xs font-extrabold text-[#0F1E3D] mb-1">Lernziele:</div>
                        <ul className="list-disc pl-5 text-xs text-slate-700 space-y-1">
                          {activeChapter.learningGoals.map((goal) => (
                            <li key={goal}>{goal}</li>
                          ))}
                        </ul>
                      </div>

                      <div className="rounded-xl bg-slate-50 border border-slate-200 p-3.5 space-y-2.5">
                        <div className="text-xs font-extrabold text-[#0F1E3D]">
                          Dialog: {activeChapter.dialogueTitle}
                        </div>
                        {activeChapter.dialogue.map((line, idx) => (
                          <div
                            key={idx}
                            className="bg-white rounded-lg border border-slate-200/80 p-2.5 space-y-1"
                          >
                            <div className="text-xs text-slate-900">
                              <span className="font-extrabold text-[#0F1E3D] mr-1">
                                {line.speaker}:
                              </span>
                              {line.de}
                            </div>
                            <div dir="rtl" className="text-xs text-slate-600">
                              {line.ar}
                            </div>
                          </div>
                        ))}
                      </div>
                    </section>
                  )}

                  {/* Module B: Wortschatz, Kollokationen & Redemittel */}
                  {(moduleFilter === 'all' || moduleFilter === 'B') && (
                    <section className="rounded-xl border border-slate-200 p-4 space-y-3">
                      <h4 className="text-sm font-extrabold text-[#0F1E3D] border-b border-slate-100 pb-2">
                        B. Wortschatz, Kollokationen &amp; Redemittel
                      </h4>

                      <div className="overflow-x-auto rounded-lg border border-slate-200">
                        <table className="w-full text-xs text-left">
                          <thead className="bg-[#0F1E3D] text-white">
                            <tr>
                              <th className="px-3 py-2">Begriff / Stammformen</th>
                              <th className="px-3 py-2">Beispielsatz (Deutsch)</th>
                              <th className="px-3 py-2 text-right">Arabisch</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-200">
                            {activeChapter.vocabulary.map((v) => (
                              <tr key={v.term} className="odd:bg-white even:bg-slate-50">
                                <td className="px-3 py-2 font-bold text-[#0F1E3D]">
                                  {v.term}
                                  {v.forms && (
                                    <div className="text-[11px] font-normal text-slate-500">
                                      {v.forms}
                                    </div>
                                  )}
                                </td>
                                <td className="px-3 py-2 text-slate-700">{v.exampleDe}</td>
                                <td className="px-3 py-2 text-right font-medium text-slate-900" dir="rtl">
                                  {v.ar}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>

                      <div className="rounded-lg bg-slate-50 border border-slate-200 p-3">
                        <div className="text-xs font-extrabold text-[#0F1E3D] mb-1.5">
                          Wichtige Kollokationen:
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {activeChapter.collocations.map((col) => (
                            <span
                              key={col}
                              className="px-2.5 py-1 rounded-md bg-white border border-slate-200 text-xs font-semibold text-slate-800"
                            >
                              {col}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="overflow-x-auto rounded-lg border border-slate-200">
                        <table className="w-full text-xs text-left">
                          <thead className="bg-slate-100 text-[#0F1E3D]">
                            <tr>
                              <th className="px-3 py-2">Kontext</th>
                              <th className="px-3 py-2">Redemittel (Deutsch)</th>
                              <th className="px-3 py-2 text-right">Arabisch</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-200">
                            {activeChapter.phrases.map((p) => (
                              <tr key={p.de} className="odd:bg-white even:bg-slate-50">
                                <td className="px-3 py-2 font-bold text-red-700 whitespace-nowrap">
                                  {p.context || 'Redemittel'}
                                </td>
                                <td className="px-3 py-2 text-slate-900 font-medium">{p.de}</td>
                                <td className="px-3 py-2 text-right text-slate-700" dir="rtl">
                                  {p.ar}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </section>
                  )}

                  {/* Module C: Grammatik im Kontext (+ Stolperfallen) */}
                  {(moduleFilter === 'all' || moduleFilter === 'C') && (
                    <section className="rounded-xl border border-slate-200 p-4 space-y-3">
                      <h4 className="text-sm font-extrabold text-[#0F1E3D] border-b border-slate-100 pb-2">
                        C. Grammatik im Kontext: {activeChapter.grammarTitle}
                      </h4>
                      <p className="text-xs sm:text-sm text-slate-800 leading-relaxed">
                        {activeChapter.grammarExplanationDe}
                      </p>
                      <p
                        dir="rtl"
                        className="text-xs sm:text-sm text-slate-700 bg-slate-50 border-r-4 border-amber-400 px-3 py-2 rounded-r-md"
                      >
                        {activeChapter.grammarExplanationAr}
                      </p>
                      <div className="rounded-lg bg-amber-50 border border-amber-300 px-3.5 py-2 text-xs font-extrabold text-[#0F1E3D]">
                        Merksatz / Struktur: {activeChapter.grammarFormula}
                      </div>

                      <div className="overflow-x-auto rounded-lg border border-slate-200">
                        <div className="bg-slate-100 px-3 py-1.5 text-xs font-extrabold text-[#0F1E3D]">
                          {activeChapter.grammarTable.title}
                        </div>
                        <table className="w-full text-xs text-left">
                          <thead className="bg-[#0F1E3D] text-white">
                            <tr>
                              {activeChapter.grammarTable.headers.map((h) => (
                                <th key={h} className="px-3 py-2 font-bold">
                                  {h}
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-200">
                            {activeChapter.grammarTable.rows.map((row, rIdx) => (
                              <tr key={rIdx} className="odd:bg-white even:bg-slate-50">
                                {row.map((cell, cIdx) => (
                                  <td key={cIdx} className="px-3 py-2 text-slate-800">
                                    {cell}
                                  </td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>

                      <div className="space-y-2">
                        <div className="text-xs font-extrabold text-red-800">
                          Typische Stolperfallen:
                        </div>
                        {activeChapter.stolperfallen.map((st, idx) => (
                          <div
                            key={idx}
                            className="rounded-lg bg-red-50/70 border border-red-200 p-3 text-xs space-y-1"
                          >
                            <div className="flex flex-wrap gap-x-4 gap-y-1">
                              <span className="text-red-800">
                                <strong>Falsch:</strong> {st.wrong}
                              </span>
                              <span className="text-emerald-800">
                                <strong>Richtig:</strong> {st.correct}
                              </span>
                            </div>
                            <p className="text-slate-700">{st.tipDe}</p>
                          </div>
                        ))}
                      </div>
                    </section>
                  )}

                  {/* Module D: Übungsteil (STRICTLY WITHOUT SOLUTIONS in Student View!) */}
                  {(moduleFilter === 'all' || moduleFilter === 'D') && (
                    <section className="rounded-xl border border-slate-200 p-4 space-y-4">
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-2">
                        <h4 className="text-sm font-extrabold text-[#0F1E3D]">
                          D. Übungsteil ({countChapterTasks(activeChapter)} Aufgaben · Schülerteil
                          ohne Lösungen)
                        </h4>
                        <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-amber-100 text-amber-950">
                          Lösungen strikt separat im Lösungsblatt-PDF
                        </span>
                      </div>

                      {activeChapter.exerciseBlocks.map((block) => (
                        <div
                          key={block.id}
                          className="rounded-xl border border-slate-200 overflow-hidden"
                        >
                          <div className="bg-slate-100 border-l-4 border-[#0F1E3D] px-3.5 py-2">
                            <div className="text-xs font-extrabold text-[#0F1E3D]">
                              {block.title}
                            </div>
                            <p className="text-xs text-slate-700 mt-0.5">{block.instruction}</p>
                          </div>
                          <ol className="divide-y divide-slate-100 bg-white">
                            {block.items.map((item) => (
                              <li key={item.num} className="px-3.5 py-2.5 text-xs text-slate-900">
                                <div className="leading-relaxed">
                                  <span className="inline-block w-6 font-extrabold text-[#0F1E3D]">
                                    {item.num}.
                                  </span>
                                  <span>{item.prompt}</span>
                                </div>
                                {item.options && item.options.length > 0 && (
                                  <div className="mt-1.5 ml-6 flex flex-wrap gap-3 text-slate-700">
                                    {item.options.map((opt, oIdx) => (
                                      <span
                                        key={opt}
                                        className="px-2 py-0.5 rounded bg-slate-50 border border-slate-200"
                                      >
                                        <strong className="text-[#0F1E3D] mr-1">
                                          {['A)', 'B)', 'C)', 'D)'][oIdx] || `${oIdx + 1})`}
                                        </strong>
                                        {opt}
                                      </span>
                                    ))}
                                  </div>
                                )}
                              </li>
                            ))}
                          </ol>
                        </div>
                      ))}
                    </section>
                  )}

                  {/* Module E: Sprechen, Schreiben & Prüfungsbezug */}
                  {(moduleFilter === 'all' || moduleFilter === 'E') && (
                    <section className="rounded-xl border border-slate-200 p-4 space-y-3">
                      <h4 className="text-sm font-extrabold text-[#0F1E3D] flex items-center gap-2 border-b border-slate-100 pb-2">
                        <FolderOpen className="w-4 h-4 text-red-700" aria-hidden="true" />
                        E. Sprechen, Schreiben &amp; Prüfungsbezug (
                        {activeChapter.examBridge.examName})
                      </h4>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        <div className="rounded-xl bg-slate-50 border border-slate-200 p-3.5 space-y-2">
                          <div className="text-xs font-extrabold text-[#0F1E3D]">
                            Sprechen-Aufgabe
                          </div>
                          <p className="text-xs text-slate-800">
                            {activeChapter.examBridge.speakingTaskDe}
                          </p>
                          <p dir="rtl" className="text-xs text-slate-600">
                            {activeChapter.examBridge.speakingTaskAr}
                          </p>
                          <ul className="list-disc pl-4 text-xs text-slate-700 space-y-0.5">
                            {activeChapter.examBridge.speakingChecklist.map((c) => (
                              <li key={c}>{c}</li>
                            ))}
                          </ul>
                        </div>

                        <div className="rounded-xl bg-slate-50 border border-slate-200 p-3.5 space-y-2">
                          <div className="text-xs font-extrabold text-[#0F1E3D]">
                            Schreiben-Aufgabe
                          </div>
                          <p className="text-xs text-slate-800">
                            {activeChapter.examBridge.writingTaskDe}
                          </p>
                          <p dir="rtl" className="text-xs text-slate-600">
                            {activeChapter.examBridge.writingTaskAr}
                          </p>
                          <ul className="list-disc pl-4 text-xs text-slate-700 space-y-0.5">
                            {activeChapter.examBridge.writingChecklist.map((c) => (
                              <li key={c}>{c}</li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      <div className="rounded-xl bg-amber-50 border border-amber-300 p-3 space-y-1">
                        <div className="text-xs font-extrabold text-[#0F1E3D]">
                          Prüfungstipps (GoGermany):
                        </div>
                        <ul className="list-disc pl-4 text-xs text-slate-800 space-y-0.5">
                          {activeChapter.examBridge.examTips.map((tip) => (
                            <li key={tip}>{tip}</li>
                          ))}
                        </ul>
                      </div>
                    </section>
                  )}
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
