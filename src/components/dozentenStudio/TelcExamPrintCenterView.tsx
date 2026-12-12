import {
  CheckSquare,
  Eye,
  FileText,
  KeyRound,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { B1_LESEN_TEIL1_TOTAL } from '../../data/b1LesenTeil1Catalog';
import { B1_LESEN_TEIL2_TOTAL } from '../../data/b1LesenTeil2Catalog';
import { B1_LESEN_TEIL3_TOTAL } from '../../data/b1LesenTeil3Catalog';
import { B1_SPRECHEN_TEIL2_TOTAL } from '../../data/b1SprechenTeil2Catalog';
import { B1_SPRECHEN_TEIL3_TOTAL } from '../../data/b1SprechenTeil3Catalog';
import { B1_TELC_SPEZIAL_SETS } from '../../data/b1TelcSpezialCatalog';
import { B2_SCHREIBEN_TOTAL } from '../../data/b2SchreibenCatalog';
import { TELC_A2_OFFICIAL_SETS } from '../../data/telcA2OfficialCatalog';
import { TELC_PRINT_EXAM_CATALOG } from '../../data/telcExamPrintCatalog';
import type {
  TelcExamPrintDocumentModel,
  TelcPrintLevel,
  TelcPrintMode,
  TelcPrintModuleId,
  TelcPrintSourceGroup,
  TelcQuickPreset,
} from '../../types/telcExamPrintCenter';
import {
  applyQuickSelectionPreset,
  buildTelcExamPrintDocument,
  estimateTelcPrintPages,
  filterTelcPrintExamSets,
  getAvailableModulesForSet,
  hasAnyOralModuleSelected,
  pickRandomTelcExamSet,
  sanitizeModuleSelection,
  TELC_PRINT_LEVELS,
  TELC_PRINT_MODULES_META,
} from '../../utils/telcExamPrintLogic';
import { TelcExamSheetRenderer } from './TelcExamSheetRenderer';

interface TelcExamPrintCenterViewProps {
  onPrintTelcExam: (doc: TelcExamPrintDocumentModel) => void;
}

const B2_SOURCE_FILTERS: Array<{
  id: 'ALL' | TelcPrintSourceGroup;
  label: string;
}> = [
  { id: 'ALL', label: 'Alle B2-Quellen' },
  { id: 'b2-spezial-2', label: '⭐ B2 telc Spezial 2 (71)' },
  { id: 'b2-spezial-1', label: '⭐ B2 telc Spezial 1 (21)' },
  { id: 'b2-schreiben-63', label: `✍️ B2 Schreiben (${B2_SCHREIBEN_TOTAL} Beschwerden)` },
  { id: 'b2-muendlich-54', label: '🗣️ B2 Mündlich (54)' },
  { id: 'modellpruefung', label: 'Modellprüfungen (4)' },
];

const A2_SOURCE_FILTERS: Array<{
  id: 'ALL' | TelcPrintSourceGroup;
  label: string;
}> = [
  { id: 'ALL', label: 'Alle A2-Quellen' },
  {
    id: 'a2-official-start-deutsch-2',
    label: `⭐ Offizielle telc A2 Sets 01–${String(TELC_A2_OFFICIAL_SETS.length).padStart(2, '0')}`,
  },
  { id: 'modellpruefung', label: 'Weitere A2-Übungssätze (4)' },
];

const B1_SOURCE_FILTERS: Array<{
  id: 'ALL' | TelcPrintSourceGroup;
  label: string;
}> = [
  { id: 'ALL', label: 'Alle B1-Quellen' },
  {
    id: 'b1-spezial',
    label: `⭐ B1 telc Spezial (01–${String(B1_TELC_SPEZIAL_SETS.length).padStart(2, '0')})`,
  },
  {
    id: 'b1-lesen-teil-1',
    label: `📖 B1 Lesen Teil 1 (${B1_LESEN_TEIL1_TOTAL} Übungen)`,
  },
  {
    id: 'b1-lesen-teil-2',
    label: `📰 B1 Lesen Teil 2 (${B1_LESEN_TEIL2_TOTAL} Übungen)`,
  },
  {
    id: 'b1-lesen-teil-3',
    label: `📋 B1 Lesen Teil 3 (${B1_LESEN_TEIL3_TOTAL} Übungen)`,
  },
  {
    id: 'b1-sprechen-teil-2',
    label: `🗣️ B1 Sprechen Teil 2 (${B1_SPRECHEN_TEIL2_TOTAL} Themen)`,
  },
  {
    id: 'b1-sprechen-teil-3',
    label: `🤝 B1 Sprechen Teil 3 (${B1_SPRECHEN_TEIL3_TOTAL} Aufgaben)`,
  },
  { id: 'modellpruefung', label: 'Weitere B1-Modelltests' },
];

export function TelcExamPrintCenterView({
  onPrintTelcExam,
}: TelcExamPrintCenterViewProps) {
  const [level, setLevel] = useState<TelcPrintLevel>('B2');
  const [sourceFilter, setSourceFilter] = useState<'ALL' | TelcPrintSourceGroup>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSetId, setSelectedSetId] = useState<string>(() => {
    const firstB2 = TELC_PRINT_EXAM_CATALOG.find((s) => s.level === 'B2');
    return firstB2?.id ?? TELC_PRINT_EXAM_CATALOG[0]?.id ?? '';
  });
  const [selectedModules, setSelectedModules] = useState<TelcPrintModuleId[]>([
    'lesen-1',
    'lesen-2',
    'lesen-3',
    'sprachbausteine-1',
    'sprachbausteine-2',
    'muendlich-1',
    'muendlich-2',
    'muendlich-3',
  ]);
  const [includeSpeakingHelp, setIncludeSpeakingHelp] = useState(false);
  const [previewMode, setPreviewMode] = useState<TelcPrintMode>('student');

  const levelCounts = useMemo(() => {
    const counts: Record<TelcPrintLevel, number> = { A1: 0, A2: 0, B1: 0, B2: 0 };
    TELC_PRINT_EXAM_CATALOG.forEach((s) => {
      counts[s.level] += 1;
    });
    return counts;
  }, []);

  const filteredSets = useMemo(
    () =>
      filterTelcPrintExamSets(
        TELC_PRINT_EXAM_CATALOG,
        level,
        level === 'B2' || level === 'B1' || level === 'A2' ? sourceFilter : 'ALL',
        searchQuery
      ),
    [level, sourceFilter, searchQuery]
  );

  const visibleModulesMeta = useMemo(
    () =>
      TELC_PRINT_MODULES_META.filter(
        (meta) =>
          meta.allowedLevels.includes(level) ||
          (level === 'A1' && meta.group === 'sprachbausteine')
      ),
    [level]
  );

  const selectedSet = useMemo(() => {
    return (
      filteredSets.find((s) => s.id === selectedSetId) ??
      filteredSets[0] ??
      TELC_PRINT_EXAM_CATALOG.find((s) => s.level === level) ??
      TELC_PRINT_EXAM_CATALOG[0]
    );
  }, [filteredSets, selectedSetId, level]);

  // Keep selectedSetId synced when filters narrow out the previous selection
  useEffect(() => {
    if (selectedSet && selectedSet.id !== selectedSetId) {
      setSelectedSetId(selectedSet.id);
    }
  }, [selectedSet, selectedSetId]);

  const availableModules = useMemo(
    () => (selectedSet ? getAvailableModulesForSet(selectedSet) : []),
    [selectedSet]
  );

  // Sanitize selected modules whenever the active exam set changes (e.g., switching to A1 or B2 Mündlich 54)
  const effectiveSelectedModules = useMemo(() => {
    if (!selectedSet) return [];
    const sanitized = sanitizeModuleSelection(selectedModules, selectedSet);
    return sanitized;
  }, [selectedModules, selectedSet]);

  const hasOralSelected = useMemo(
    () => hasAnyOralModuleSelected(effectiveSelectedModules),
    [effectiveSelectedModules]
  );

  const studentEstimatedPages = useMemo(
    () =>
      selectedSet
        ? estimateTelcPrintPages(
            selectedSet,
            effectiveSelectedModules,
            includeSpeakingHelp,
            'student'
          )
        : 0,
    [selectedSet, effectiveSelectedModules, includeSpeakingHelp]
  );

  const teacherEstimatedPages = useMemo(
    () =>
      selectedSet
        ? estimateTelcPrintPages(
            selectedSet,
            effectiveSelectedModules,
            includeSpeakingHelp,
            'teacher'
          )
        : 0,
    [selectedSet, effectiveSelectedModules, includeSpeakingHelp]
  );

  const studentDoc = useMemo(
    () =>
      selectedSet
        ? buildTelcExamPrintDocument(
            selectedSet,
            effectiveSelectedModules,
            'student',
            includeSpeakingHelp
          )
        : null,
    [selectedSet, effectiveSelectedModules, includeSpeakingHelp]
  );

  const teacherDoc = useMemo(
    () =>
      selectedSet
        ? buildTelcExamPrintDocument(
            selectedSet,
            effectiveSelectedModules,
            'teacher',
            false
          )
        : null,
    [selectedSet, effectiveSelectedModules]
  );

  const activePreviewDoc = previewMode === 'student' ? studentDoc : teacherDoc;

  const handleSelectLevel = (nextLevel: TelcPrintLevel) => {
    setLevel(nextLevel);
    setSourceFilter('ALL');
    setSearchQuery('');
    const nextList = filterTelcPrintExamSets(TELC_PRINT_EXAM_CATALOG, nextLevel, 'ALL', '');
    const first = nextList[0];
    if (first) {
      setSelectedSetId(first.id);
      setSelectedModules(getAvailableModulesForSet(first));
    }
  };

  const handleSelectSourceFilter = (nextSource: 'ALL' | TelcPrintSourceGroup) => {
    setSourceFilter(nextSource);
    const nextList = filterTelcPrintExamSets(
      TELC_PRINT_EXAM_CATALOG,
      level,
      nextSource,
      searchQuery
    );
    const first = nextList[0];
    if (first) {
      setSelectedSetId(first.id);
      setSelectedModules(getAvailableModulesForSet(first));
    }
  };

  const handleSelectSetById = (id: string) => {
    setSelectedSetId(id);
    const target = TELC_PRINT_EXAM_CATALOG.find((s) => s.id === id);
    if (target) {
      const sanitized = sanitizeModuleSelection(selectedModules, target);
      // If switching to an oral-only set (e.g. 54 B2 Mündlich) and nothing overlaps, auto-select its available modules
      setSelectedModules(
        sanitized.length > 0 ? sanitized : getAvailableModulesForSet(target)
      );
    }
  };

  const handlePickRandomSet = () => {
    const pool = filteredSets.length > 0 ? filteredSets : TELC_PRINT_EXAM_CATALOG.filter((s) => s.level === level);
    const picked = pickRandomTelcExamSet(pool, selectedSet?.id ?? null);
    if (picked) {
      handleSelectSetById(picked.id);
    }
  };

  const handleToggleModule = (modId: TelcPrintModuleId) => {
    setSelectedModules((prev) =>
      prev.includes(modId) ? prev.filter((id) => id !== modId) : [...prev, modId]
    );
  };

  const handleQuickPreset = (preset: TelcQuickPreset) => {
    if (!selectedSet) return;
    setSelectedModules(applyQuickSelectionPreset(preset, selectedSet));
  };

  const canPrint = Boolean(selectedSet && effectiveSelectedModules.length > 0);

  return (
    <div className="space-y-6" data-testid="telc-exam-print-center">
      {/* Top Configurator Panel */}
      <section className="bg-white border border-slate-200 rounded-xl shadow-xs overflow-hidden">
        <div className="px-5 sm:px-6 py-4 border-b border-slate-200 bg-slate-50/70 flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-extrabold text-red-600 uppercase tracking-wider">
              GoGermany · Dozent-Studio (Prof. Khalid)
            </p>
            <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight mt-0.5">
              telc-Prüfungs-Druckzentrale (A1–B2)
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              Stellen Sie modulare DIN-A4-Prüfungsbögen (Schüler-Version) und separate Lösungsblätter inkl. offizieller telc-Bewertungsmatrix (Teilnehmer/in A &amp; B) zusammen.
            </p>
          </div>
          <div className="text-xs font-semibold text-slate-600 tabular-nums">
            {TELC_PRINT_EXAM_CATALOG.length} Prüfungssätze &amp; Themen verfügbar · A1 bis B2
          </div>
        </div>

        <div className="p-5 sm:p-6 space-y-6">
          {/* Step 1: Level & Source Selection */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            {/* Level Buttons */}
            <div className="lg:col-span-4 space-y-2">
              <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-700">
                1. Niveau wählen (telc A1–B2)
              </label>
              <div
                role="group"
                aria-label="telc Prüfungsniveau wählen"
                className="grid grid-cols-4 gap-1.5 bg-slate-100 p-1 rounded-lg border border-slate-200"
              >
                {TELC_PRINT_LEVELS.map((lvl) => {
                  const active = level === lvl;
                  return (
                    <button
                      key={lvl}
                      type="button"
                      aria-pressed={active}
                      onClick={() => handleSelectLevel(lvl)}
                      className={`py-2 px-2 rounded-md text-xs font-extrabold transition-colors cursor-pointer whitespace-nowrap ${
                        active
                          ? 'bg-[#0F1B33] text-white shadow-xs'
                          : 'text-slate-700 hover:bg-white hover:text-slate-900'
                      }`}
                    >
                      {lvl}{' '}
                      <span
                        className={`text-[10px] font-bold tabular-nums ${
                          active ? 'text-slate-300' : 'text-slate-500'
                        }`}
                      >
                        ({levelCounts[lvl]})
                      </span>
                    </button>
                  );
                })}
              </div>

              {(level === 'B2' || level === 'B1' || level === 'A2') && (
                <div className="pt-1">
                  <div
                    role="group"
                    aria-label={
                      level === 'B2'
                        ? 'B2 Sammlung filtern'
                        : level === 'B1'
                          ? 'B1 Sammlung filtern'
                          : 'A2 Sammlung filtern'
                    }
                    className="flex flex-wrap gap-1.5"
                  >
                    {(level === 'B2'
                      ? B2_SOURCE_FILTERS
                      : level === 'B1'
                        ? B1_SOURCE_FILTERS
                        : A2_SOURCE_FILTERS
                    ).map((sf) => {
                      const active = sourceFilter === sf.id;
                      return (
                        <button
                          key={sf.id}
                          type="button"
                          aria-pressed={active}
                          onClick={() => handleSelectSourceFilter(sf.id)}
                          className={`px-2.5 py-1 rounded-md text-[11px] font-bold border transition-colors cursor-pointer whitespace-nowrap ${
                            active
                              ? 'bg-red-600 border-red-600 text-white'
                              : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                          }`}
                        >
                          {sf.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Exam Set Search + Dropdown + Random Picker */}
            <div className="lg:col-span-8 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label
                  htmlFor="telc-exam-set-select"
                  className="text-xs font-extrabold uppercase tracking-wider text-slate-700"
                >
                  2. Prüfungssatz / Thema auswählen ({filteredSets.length} Treffer)
                </label>
                <button
                  type="button"
                  onClick={handlePickRandomSet}
                  disabled={filteredSets.length === 0}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-xs font-bold transition-colors whitespace-nowrap cursor-pointer disabled:opacity-50"
                >
                  🎲 Zufälligen Prüfungssatz wählen
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5">
                <div className="sm:col-span-5 relative">
                  <Search
                    className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    aria-label="Prüfungssatz oder Thema suchen"
                    placeholder="Prüfungssatz, Nummer oder Thema suchen..."
                    className="w-full pl-8 pr-7 py-2 rounded-lg border border-slate-300 bg-white text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-red-600"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      aria-label="Suchfeld leeren"
                      className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 p-0.5 cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  )}
                </div>

                <div className="sm:col-span-7">
                  <select
                    id="telc-exam-set-select"
                    value={selectedSet?.id ?? ''}
                    onChange={(e) => handleSelectSetById(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-xs sm:text-sm font-semibold text-slate-900 focus:outline-none focus:border-red-600 cursor-pointer"
                  >
                    {filteredSets.length === 0 ? (
                      <option value="">Kein passender Prüfungssatz gefunden</option>
                    ) : (
                      filteredSets.map((set) => (
                        <option key={set.id} value={set.id}>
                          [{set.code}] {set.title}
                        </option>
                      ))
                    )}
                  </select>
                </div>
              </div>

              {selectedSet && (
                <p className="text-xs text-slate-500">
                  Aktiver Satz: <strong className="text-slate-800">{selectedSet.title}</strong> ·{' '}
                  {selectedSet.subtitleDe}
                </p>
              )}
            </div>
          </div>

          <hr className="border-slate-200" />

          {/* Step 2: Modular Checkboxes + Quick-Select Presets */}
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <CheckSquare className="w-4 h-4 text-red-600" aria-hidden="true" />
                <span className="text-xs font-extrabold uppercase tracking-wider text-slate-700">
                  3. Was soll gedruckt werden? (Frei kombinierbar)
                </span>
              </div>

              <div
                role="group"
                aria-label="Schnellwahl-Module"
                className="flex flex-wrap items-center gap-1.5"
              >
                <button
                  type="button"
                  onClick={() => handleQuickPreset('all')}
                  className="px-2.5 py-1 rounded-md border border-slate-300 bg-white hover:bg-slate-100 text-slate-800 text-xs font-bold transition-colors whitespace-nowrap cursor-pointer"
                >
                  Alle Module
                </button>
                <button
                  type="button"
                  onClick={() => handleQuickPreset('written')}
                  className="px-2.5 py-1 rounded-md border border-slate-300 bg-white hover:bg-slate-100 text-slate-800 text-xs font-bold transition-colors whitespace-nowrap cursor-pointer"
                >
                  {level === 'A2'
                    ? 'Nur schriftlich (Hören/Lesen/Schreiben)'
                    : 'Nur Lesen & Sprachbausteine'}
                </button>
                <button
                  type="button"
                  onClick={() => handleQuickPreset('oral')}
                  className="px-2.5 py-1 rounded-md border border-slate-300 bg-white hover:bg-slate-100 text-slate-800 text-xs font-bold transition-colors whitespace-nowrap cursor-pointer"
                >
                  Nur Mündlich
                </button>
                <button
                  type="button"
                  onClick={() => handleQuickPreset('clear')}
                  className="px-2.5 py-1 rounded-md border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-600 text-xs font-bold transition-colors whitespace-nowrap cursor-pointer"
                >
                  Auswahl leeren
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-2.5">
              {visibleModulesMeta.map((meta) => {
                const levelAllowed = meta.allowedLevels.includes(level);
                const inExamSet = availableModules.includes(meta.id);
                const disabled = !levelAllowed || !inExamSet;
                const checked = !disabled && effectiveSelectedModules.includes(meta.id);

                return (
                  <label
                    key={meta.id}
                    className={`flex items-start gap-2.5 p-3 rounded-lg border transition-colors ${
                      disabled
                        ? 'bg-slate-50 border-slate-200 text-slate-400 cursor-not-allowed opacity-70'
                        : checked
                          ? 'bg-red-50/60 border-red-300 text-slate-900 cursor-pointer'
                          : 'bg-white border-slate-200 hover:bg-slate-50 text-slate-800 cursor-pointer'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      disabled={disabled}
                      onChange={() => handleToggleModule(meta.id)}
                      className="mt-0.5 h-4 w-4 rounded border-slate-300 accent-red-600 shrink-0 cursor-pointer disabled:cursor-not-allowed"
                    />
                    <span className="min-w-0">
                      <span className="block text-xs font-bold leading-snug">
                        {meta.labelDe}
                      </span>
                      {!levelAllowed ? (
                        <span className="block text-[11px] text-slate-400 mt-0.5">
                          Nicht Bestandteil von telc {level} ({meta.noteDe})
                        </span>
                      ) : !inExamSet ? (
                        <span className="block text-[11px] text-slate-400 mt-0.5">
                          In diesem Prüfungssatz nicht enthalten
                        </span>
                      ) : meta.noteDe ? (
                        <span className="block text-[11px] text-slate-500 mt-0.5">
                          {meta.noteDe}
                        </span>
                      ) : null}
                    </span>
                  </label>
                );
              })}
            </div>

            {/* Optional Speaking Help Toggle + Automatic Oral Rubric Info */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pt-1">
              <label className="inline-flex items-center gap-2.5 px-3.5 py-2 rounded-lg bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-800 cursor-pointer">
                <input
                  type="checkbox"
                  checked={includeSpeakingHelp}
                  disabled={!hasOralSelected}
                  onChange={(e) => setIncludeSpeakingHelp(e.target.checked)}
                  className="h-4 w-4 rounded border-slate-300 accent-red-600 cursor-pointer disabled:cursor-not-allowed"
                />
                <span>
                  Redemittel &amp; Pro-/Contra-Hilfen auf dem Schülerblatt mitdrucken{' '}
                  <span className="text-slate-500 font-normal">
                    (Standard: aus – echte Prüfungsansicht)
                  </span>
                </span>
              </label>

              {hasOralSelected && (
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-800 bg-emerald-50 border border-emerald-200 px-3 py-2 rounded-lg">
                  <Sparkles className="w-3.5 h-3.5 text-emerald-700 shrink-0" aria-hidden="true" />
                  <span>
                    Dozenten-Lösungsblatt enthält automatisch die offizielle telc-Bewertungs-Checkliste (Teiln. A &amp; B)
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Step 3: Print Action Bar */}
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 flex flex-col xl:flex-row xl:items-center justify-between gap-4">
            <div className="space-y-0.5">
              <div className="text-sm font-extrabold text-slate-900 tabular-nums">
                {effectiveSelectedModules.length} von {availableModules.length} Modulen ausgewählt ·{' '}
                Schülerbogen ca. {studentEstimatedPages}{' '}
                {studentEstimatedPages === 1 ? 'DIN-A4-Seite' : 'DIN-A4-Seiten'} · Lösungsblatt ca.{' '}
                {teacherEstimatedPages}{' '}
                {teacherEstimatedPages === 1 ? 'Seite' : 'Seiten'}
              </div>
              <p className="text-xs text-slate-600">
                {canPrint
                  ? 'Beide Druckmodi erstellen saubere, getrennte DIN-A4-PDFs mit GoGermany-Kopfzeile, Seitenumbruch-Schutz und typografischem Wasserzeichen.'
                  : 'Bitte wählen Sie mindestens ein Prüfungsmodul aus, um die Vorschau und den DIN-A4-Druck zu aktivieren.'}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <button
                type="button"
                disabled={!canPrint || !studentDoc}
                onClick={() => {
                  if (studentDoc) onPrintTelcExam(studentDoc);
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#0F1B33] hover:bg-slate-800 text-white text-xs sm:text-sm font-extrabold transition-colors whitespace-nowrap cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed"
              >
                📝 Prüfungsbogen drucken (Schüler-Version)
              </button>

              <button
                type="button"
                disabled={!canPrint || !teacherDoc}
                onClick={() => {
                  if (teacherDoc) onPrintTelcExam(teacherDoc);
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-xs sm:text-sm font-extrabold transition-colors whitespace-nowrap cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed"
              >
                🔑 Lösungsblatt separat drucken (Dozenten-Version)
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Live Preview Stage */}
      <section className="space-y-3" aria-label="DIN-A4 Live-Vorschau">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Eye className="w-4 h-4 text-slate-600" aria-hidden="true" />
            <h2 className="text-base font-extrabold text-slate-900">
              Live-Vorschau der DIN-A4-Druckausgabe
            </h2>
            {activePreviewDoc && effectiveSelectedModules.length > 0 && (
              <span className="text-xs font-semibold text-slate-500 tabular-nums">
                · ca. {activePreviewDoc.estimatedPages}{' '}
                {activePreviewDoc.estimatedPages === 1 ? 'DIN-A4-Seite' : 'DIN-A4-Seiten'}
              </span>
            )}
          </div>

          <div
            role="tablist"
            aria-label="Vorschau-Ansicht wechseln"
            className="inline-flex items-center bg-white border border-slate-200 rounded-lg p-1 gap-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={previewMode === 'student'}
              onClick={() => setPreviewMode('student')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-bold transition-colors whitespace-nowrap cursor-pointer ${
                previewMode === 'student'
                  ? 'bg-[#0F1B33] text-white'
                  : 'text-slate-700 hover:bg-slate-100'
              }`}
            >
              <FileText className="w-3.5 h-3.5" aria-hidden="true" />
              Schüler-Prüfungsbogen (ohne Lösungen)
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={previewMode === 'teacher'}
              onClick={() => setPreviewMode('teacher')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-bold transition-colors whitespace-nowrap cursor-pointer ${
                previewMode === 'teacher'
                  ? 'bg-emerald-700 text-white'
                  : 'text-slate-700 hover:bg-slate-100'
              }`}
            >
              <KeyRound className="w-3.5 h-3.5" aria-hidden="true" />
              Dozenten-Lösungsblatt{hasOralSelected ? ' + telc-Checkliste' : ''}
            </button>
          </div>
        </div>

        {!activePreviewDoc || activePreviewDoc.modules.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-xl p-10 text-center">
            <p className="text-sm font-bold text-slate-700">
              Keine Module ausgewählt
            </p>
            <p className="text-xs text-slate-500 mt-1">
              Aktivieren Sie oben mindestens ein Modul (z. B. „Alle Module“ oder „Nur Mündlich“), um die Live-Vorschau anzuzeigen.
            </p>
          </div>
        ) : (
          <div className="max-w-[960px] mx-auto">
            <TelcExamSheetRenderer doc={activePreviewDoc} variant="preview" />
          </div>
        )}
      </section>
    </div>
  );
}
