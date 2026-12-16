import { useMemo, useRef, useState } from 'react';
import {
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Edit3,
  Search,
  X,
} from 'lucide-react';
import {
  GRAMMAR_CATALOG_GROUPS,
  WORKSHEET_GRAMMAR_CATALOG,
  type GrammarCatalogGroupId,
  type GrammarCatalogTopic,
} from '../../data/worksheetGrammarCatalog';
import type {
  StudioWorksheetExercise,
  WorksheetLevel,
} from '../../types/worksheetPrint';
import {
  generateWorksheetExercise,
  matchTopicsFromFreeText,
} from '../../utils/worksheetGrammarGenerator';
import {
  parseCustomWorksheetDirectives,
  type WorksheetExerciseFormat,
  type WorksheetQualityReport,
} from '../../utils/worksheetGrammarValidator';

const LEVELS: WorksheetLevel[] = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

interface WorksheetInstantGeneratorBoxProps {
  onWorksheetGenerated: (exercise: StudioWorksheetExercise) => void;
  onPrintWorksheet: (exercise: StudioWorksheetExercise) => void;
  onEditWorksheet: (exercise: StudioWorksheetExercise) => void;
}

export function WorksheetInstantGeneratorBox({
  onWorksheetGenerated,
  onPrintWorksheet,
  onEditWorksheet,
}: WorksheetInstantGeneratorBoxProps) {
  const [selectedLevel, setSelectedLevel] = useState<WorksheetLevel>('B1');
  const [topicInput, setTopicInput] = useState<string>('');
  const [selectedTopicId, setSelectedTopicId] = useState<string | null>(null);
  const [activeGroup, setActiveGroup] = useState<GrammarCatalogGroupId | 'alle'>('alle');
  const [taskCount, setTaskCount] = useState<25 | 30 | 50>(25);
  const [exerciseFormat, setExerciseFormat] = useState<WorksheetExerciseFormat>('cloze');

  const [latestGenerated, setLatestGenerated] = useState<StudioWorksheetExercise | null>(null);
  const [latestQualityReport, setLatestQualityReport] = useState<WorksheetQualityReport | null>(null);
  const [latestSignature, setLatestSignature] = useState<string>('');
  const [showAllPreviewTasks, setShowAllPreviewTasks] = useState<boolean>(false);

  // Track recently generated prompt keys per topic signature to prevent duplicates on re-click
  const usedPromptsHistoryRef = useRef<Map<string, Set<string>>>(new Map());
  const seedCounterRef = useRef<number>(1);

  const parsedDirectives = useMemo(
    () => parseCustomWorksheetDirectives(topicInput, selectedTopicId),
    [topicInput, selectedTopicId]
  );
  const effectiveTaskCount = parsedDirectives.requestedCount ?? taskCount;
  const effectiveFormat: WorksheetExerciseFormat =
    parsedDirectives.exerciseFormat !== 'auto' ? parsedDirectives.exerciseFormat : exerciseFormat;

  const currentSignature = `${selectedLevel}|${selectedTopicId ?? ''}|${topicInput.trim().toLowerCase()}|${effectiveTaskCount}|${effectiveFormat}`;

  const groupCounts = useMemo(() => {
    const counts: Record<string, number> = { alle: WORKSHEET_GRAMMAR_CATALOG.length };
    for (const grp of GRAMMAR_CATALOG_GROUPS) {
      counts[grp.id] = WORKSHEET_GRAMMAR_CATALOG.filter((t) => t.groupId === grp.id).length;
    }
    return counts;
  }, []);

  const visibleTopics = useMemo(() => {
    const byGroup =
      activeGroup === 'alle'
        ? WORKSHEET_GRAMMAR_CATALOG
        : WORKSHEET_GRAMMAR_CATALOG.filter((t) => t.groupId === activeGroup);

    // If user typed a short search phrase AND hasn't locked a catalog item, gently prioritize matching topics on top without hiding the full group
    const query = topicInput.trim().toLowerCase();
    if (!query || selectedTopicId) return byGroup;

    const matching: GrammarCatalogTopic[] = [];
    const rest: GrammarCatalogTopic[] = [];
    for (const topic of byGroup) {
      const hay = `${topic.shortLabel} ${topic.label} ${topic.keywords.join(' ')}`.toLowerCase();
      if (hay.includes(query)) {
        matching.push(topic);
      } else {
        rest.push(topic);
      }
    }
    return [...matching, ...rest];
  }, [activeGroup, topicInput, selectedTopicId]);

  const liveMatchSummary = useMemo(() => {
    const formatNote =
      effectiveFormat === 'multiple-choice' ? ' · Multiple Choice A/B/C' : ' · Lückentext';
    const vocabNote = parsedDirectives.easyVocabulary ? ' · leichter Wortschatz' : '';
    const countNote = `${effectiveTaskCount} Aufgaben`;

    if (parsedDirectives.caseScope === 'akkusativ') {
      return `Strikter Modus: 100 % reiner Akkusativ (0 Dativ-Sätze) · ${countNote}${formatNote}${vocabNote}`;
    }
    if (parsedDirectives.caseScope === 'dativ') {
      return `Strikter Modus: 100 % reiner Dativ (0 Akkusativ-Sätze) · ${countNote}${formatNote}${vocabNote}`;
    }
    if (parsedDirectives.caseScope === 'akkusativ-dativ') {
      return `Kombiniert: Akkusativ und Dativ (ausgewogen gemischt) · ${countNote}${formatNote}${vocabNote}`;
    }
    if (parsedDirectives.caseScope === 'zwei-ergaenzungen') {
      return `Erkannt: Verben mit 2 Ergänzungen (Dativ + Akkusativ) · ${countNote}${formatNote}${vocabNote}`;
    }
    if (selectedTopicId) {
      const found = WORKSHEET_GRAMMAR_CATALOG.find((t) => t.id === selectedTopicId);
      if (found) {
        return `Katalogthema gewählt: ${found.label} · ${countNote}${formatNote}${vocabNote}`;
      }
    }
    const trimmed = topicInput.trim();
    if (!trimmed) {
      return `Wähle ein Thema aus dem Katalog (${WORKSHEET_GRAMMAR_CATALOG.length} Themen) oder tippe dein Wunschthema inkl. Vorgaben ein (z. B. „Akkusativ, 30 Aufgaben, Multiple Choice A/B/C“).`;
    }
    const matched = matchTopicsFromFreeText(trimmed, selectedLevel);
    if (matched.length === 1) {
      return `Erkanntes Grammatikthema: ${matched[0].label} · ${countNote}${formatNote}${vocabNote}`;
    }
    if (matched.length > 1) {
      return `Kombinierte Themen erkannt: ${matched.map((m) => m.shortLabel).join(' + ')} · ${countNote}${formatNote}${vocabNote}`;
    }
    return `Eigenes Wunschthema aktiv: „${parsedDirectives.cleanedTopicQuery}“ (${countNote} auf Niveau ${selectedLevel}${formatNote}${vocabNote})`;
  }, [selectedTopicId, topicInput, selectedLevel, effectiveTaskCount, effectiveFormat, parsedDirectives]);

  const handleSelectCatalogTopic = (topic: GrammarCatalogTopic) => {
    setSelectedTopicId(topic.id);
    setTopicInput(topic.shortLabel);
  };

  const handleTopicInputChange = (val: string) => {
    setTopicInput(val);
    if (selectedTopicId) {
      const prev = WORKSHEET_GRAMMAR_CATALOG.find((t) => t.id === selectedTopicId);
      if (!prev || val.trim().toLowerCase() !== prev.shortLabel.toLowerCase()) {
        setSelectedTopicId(null);
      }
    }
  };

  const runGeneration = (): StudioWorksheetExercise => {
    const historyKey = `${selectedTopicId ?? topicInput.trim().toLowerCase()}|${selectedLevel}|${effectiveFormat}`;
    const existingSet = usedPromptsHistoryRef.current.get(historyKey) ?? new Set<string>();

    // Reset history cleanly if we have already cycled through >= 50 unique prompts
    const excludeSet = existingSet.size >= 50 ? new Set<string>() : existingSet;

    seedCounterRef.current += 1;
    const seed = ((Date.now() ^ (seedCounterRef.current * 2654435761)) >>> 0) || 1;

    const result = generateWorksheetExercise({
      level: selectedLevel,
      topicId: selectedTopicId,
      customTopicText: topicInput.trim() || undefined,
      count: effectiveTaskCount,
      exerciseFormat: effectiveFormat,
      seed,
      excludePrompts: excludeSet,
    });

    const nextHistory = new Set(excludeSet);
    for (const key of result.usedPromptKeys) {
      nextHistory.add(key);
    }
    usedPromptsHistoryRef.current.set(historyKey, nextHistory);

    setLatestGenerated(result.exercise);
    setLatestQualityReport(result.qualityReport);
    setLatestSignature(currentSignature);
    setShowAllPreviewTasks(false);
    onWorksheetGenerated(result.exercise);
    return result.exercise;
  };

  const handlePrintNow = () => {
    if (latestGenerated && latestSignature === currentSignature) {
      onPrintWorksheet(latestGenerated);
      return;
    }
    const freshlyGenerated = runGeneration();
    onPrintWorksheet(freshlyGenerated);
  };

  const previewTasks = latestGenerated
    ? showAllPreviewTasks
      ? latestGenerated.tasks
      : latestGenerated.tasks.slice(0, 5)
    : [];

  return (
    <section
      data-testid="studio-instant-generator-box"
      className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm"
    >
      {/* Top Dark GoGermany Brand Strip */}
      <div className="bg-[#0f172a] px-5 py-4 sm:px-6 text-white border-b border-[#FBBF24]/30">
        <div className="flex flex-col gap-1.5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#FBBF24]">
              GoGermany · Prof. Khalid Sofort-Generator
            </p>
            <h2 className="font-display text-lg sm:text-xl font-extrabold tracking-tight text-white">
              ⚡ Neuer Arbeitsblatt-Generator (Alle Themen &amp; Niveaus A1–C2)
            </h2>
          </div>
          <p className="text-xs font-medium text-slate-300 whitespace-nowrap">
            {WORKSHEET_GRAMMAR_CATALOG.length} Grammatikthemen · Sofort lokal · DIN-A4 PDF
          </p>
        </div>
      </div>

      {/* Main Generator Controls */}
      <div className="p-5 sm:p-6 space-y-5">
        {/* Step 1: Level Selector */}
        <div className="space-y-2">
          <span className="block text-xs font-extrabold uppercase tracking-wider text-slate-700">
            1. Niveau wählen
          </span>
          <div
            role="group"
            aria-label="Niveau wählen"
            className="grid grid-cols-6 gap-1.5 sm:max-w-md"
          >
            {LEVELS.map((lvl) => {
              const isSelected = selectedLevel === lvl;
              return (
                <button
                  key={lvl}
                  type="button"
                  data-testid={`generator-level-${lvl}`}
                  aria-pressed={isSelected}
                  onClick={() => setSelectedLevel(lvl)}
                  className={`rounded-lg py-2 text-xs sm:text-sm font-extrabold transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-[#0f172a] text-[#FBBF24] shadow-xs ring-1 ring-[#0f172a]'
                      : 'border border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300 hover:bg-slate-100'
                  }`}
                >
                  {lvl}
                </button>
              );
            })}
          </div>
        </div>

        {/* Row 2: Free-Text Topic Input */}
        <div className="space-y-1.5">
          <label
            htmlFor="generator-topic-free-input"
            className="block text-xs font-extrabold uppercase tracking-wider text-slate-700"
          >
            2. Thema frei eintippen ODER aus dem Themen-Katalog wählen
          </label>
          <div className="relative">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              id="generator-topic-free-input"
              data-testid="generator-topic-input"
              type="text"
              value={topicInput}
              onChange={(e) => handleTopicInputChange(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  runGeneration();
                }
              }}
              placeholder="z. B. Akkusativ, Dativ, Akkusativ und Dativ, Verben mit 2 Ergänzungen, Multiple Choice A/B/C, leichter Wortschatz, 30 Aufgaben..."
              className="w-full rounded-xl border border-slate-300 bg-slate-50 focus:bg-white py-3 pl-10 pr-10 text-sm font-semibold text-[#0f172a] placeholder:font-normal placeholder:text-slate-400 focus:border-[#0f172a] focus:outline-none"
            />
            {topicInput && (
              <button
                type="button"
                aria-label="Eingabe leeren"
                onClick={() => {
                  setTopicInput('');
                  setSelectedTopicId(null);
                }}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-slate-400 hover:bg-slate-200 hover:text-slate-700 cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>
          <p
            data-testid="generator-live-match-summary"
            className="text-xs font-medium text-slate-600"
          >
            {liveMatchSummary}
          </p>
        </div>

        {/* Row 3: Complete 62-Topic Clickable Grammar Catalog */}
        <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 sm:p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/80 pb-2.5">
            <div
              role="tablist"
              aria-label="Grammatik-Kategorien"
              className="flex flex-wrap items-center gap-1.5"
            >
              <button
                type="button"
                role="tab"
                data-testid="catalog-group-alle"
                aria-selected={activeGroup === 'alle'}
                onClick={() => setActiveGroup('alle')}
                className={`rounded-lg px-3 py-1.5 text-xs font-extrabold transition-colors cursor-pointer whitespace-nowrap ${
                  activeGroup === 'alle'
                    ? 'bg-[#0f172a] text-white'
                    : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
                }`}
              >
                Alle Themen ({groupCounts.alle})
              </button>
              {GRAMMAR_CATALOG_GROUPS.map((grp) => (
                <button
                  key={grp.id}
                  type="button"
                  role="tab"
                  data-testid={`catalog-group-${grp.id}`}
                  aria-selected={activeGroup === grp.id}
                  onClick={() => setActiveGroup(grp.id)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-extrabold transition-colors cursor-pointer whitespace-nowrap ${
                    activeGroup === grp.id
                      ? 'bg-[#0f172a] text-white'
                      : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {grp.label} ({groupCounts[grp.id]})
                </button>
              ))}
            </div>
          </div>

          <div
            data-testid="generator-catalog-grid"
            className="grid max-h-56 grid-cols-1 gap-1.5 overflow-y-auto pr-1 sm:grid-cols-2 lg:grid-cols-3"
          >
            {visibleTopics.map((topic) => {
              const isSelected = selectedTopicId === topic.id;
              const fitsLevel = topic.recommendedLevels.includes(selectedLevel);
              const levelSpan =
                topic.recommendedLevels.length === 1
                  ? topic.recommendedLevels[0]
                  : `${topic.recommendedLevels[0]}–${topic.recommendedLevels[topic.recommendedLevels.length - 1]}`;

              return (
                <button
                  key={topic.id}
                  type="button"
                  data-testid={`catalog-topic-${topic.id}`}
                  onClick={() => handleSelectCatalogTopic(topic)}
                  title={topic.label}
                  className={`flex items-center justify-between gap-2 rounded-lg border px-3 py-2 text-left text-xs transition-colors cursor-pointer ${
                    isSelected
                      ? 'border-[#b45309] bg-amber-50 font-extrabold text-[#0f172a] ring-1 ring-[#b45309]/40'
                      : fitsLevel
                        ? 'border-slate-200 bg-white font-semibold text-[#0f172a] hover:border-[#0f172a]/40 hover:bg-slate-50'
                        : 'border-slate-200/80 bg-white/75 font-medium text-slate-600 hover:border-slate-300 hover:bg-white'
                  }`}
                >
                  <span className="truncate">{topic.shortLabel}</span>
                  <span
                    className={`shrink-0 text-[10px] font-bold tabular-nums ${
                      isSelected
                        ? 'text-[#b45309]'
                        : fitsLevel
                          ? 'text-slate-500'
                          : 'text-slate-400'
                    }`}
                  >
                    {levelSpan}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Step 3: Exercise Count, Format & Action Buttons (Generate & Direct Print/PDF) */}
        <div className="space-y-4 border-t border-slate-100 pt-4">
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-end">
            <div className="space-y-1.5 lg:col-span-7">
              <span className="block text-xs font-extrabold uppercase tracking-wider text-slate-700">
                3. Anzahl der Aufgaben
              </span>
              <div
                role="group"
                aria-label="Anzahl der Aufgaben wählen"
                className="grid grid-cols-3 gap-2"
              >
                <button
                  type="button"
                  data-testid="generator-count-25"
                  aria-pressed={effectiveTaskCount === 25}
                  onClick={() => setTaskCount(25)}
                  className={`rounded-lg px-3 py-2 text-left transition-colors cursor-pointer ${
                    effectiveTaskCount === 25
                      ? 'bg-[#0f172a] text-white shadow-xs ring-1 ring-[#0f172a]'
                      : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <span className="block text-xs font-extrabold">25 Aufgaben</span>
                  <span
                    className={`block text-[11px] ${
                      effectiveTaskCount === 25 ? 'text-amber-300' : 'text-slate-500'
                    }`}
                  >
                    1 Blatt + Lösungen
                  </span>
                </button>

                <button
                  type="button"
                  data-testid="generator-count-30"
                  aria-pressed={effectiveTaskCount === 30}
                  onClick={() => setTaskCount(30)}
                  className={`rounded-lg px-3 py-2 text-left transition-colors cursor-pointer ${
                    effectiveTaskCount === 30
                      ? 'bg-[#0f172a] text-white shadow-xs ring-1 ring-[#0f172a]'
                      : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <span className="block text-xs font-extrabold">30 Aufgaben</span>
                  <span
                    className={`block text-[11px] ${
                      effectiveTaskCount === 30 ? 'text-amber-300' : 'text-slate-500'
                    }`}
                  >
                    2 Blätter + Lösungen
                  </span>
                </button>

                <button
                  type="button"
                  data-testid="generator-count-50"
                  aria-pressed={effectiveTaskCount === 50}
                  onClick={() => setTaskCount(50)}
                  className={`rounded-lg px-3 py-2 text-left transition-colors cursor-pointer ${
                    effectiveTaskCount === 50
                      ? 'bg-[#0f172a] text-white shadow-xs ring-1 ring-[#0f172a]'
                      : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <span className="block text-xs font-extrabold">50 Aufgaben</span>
                  <span
                    className={`block text-[11px] ${
                      effectiveTaskCount === 50 ? 'text-amber-300' : 'text-slate-500'
                    }`}
                  >
                    2 Blätter + Lösungen
                  </span>
                </button>
              </div>
            </div>

            <div className="space-y-1.5 lg:col-span-5">
              <span className="block text-xs font-extrabold uppercase tracking-wider text-slate-700">
                4. Übungstyp
              </span>
              <div
                role="group"
                aria-label="Übungstyp wählen"
                className="grid grid-cols-2 gap-2"
              >
                <button
                  type="button"
                  data-testid="generator-format-cloze"
                  aria-pressed={effectiveFormat !== 'multiple-choice'}
                  onClick={() => setExerciseFormat('cloze')}
                  className={`rounded-lg px-3 py-2 text-left transition-colors cursor-pointer ${
                    effectiveFormat !== 'multiple-choice'
                      ? 'bg-[#0f172a] text-white shadow-xs ring-1 ring-[#0f172a]'
                      : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <span className="block text-xs font-extrabold">Lückentext</span>
                  <span
                    className={`block text-[11px] ${
                      effectiveFormat !== 'multiple-choice' ? 'text-amber-300' : 'text-slate-500'
                    }`}
                  >
                    Schreiblinien ___
                  </span>
                </button>

                <button
                  type="button"
                  data-testid="generator-format-mc"
                  aria-pressed={effectiveFormat === 'multiple-choice'}
                  onClick={() => setExerciseFormat('multiple-choice')}
                  className={`rounded-lg px-3 py-2 text-left transition-colors cursor-pointer ${
                    effectiveFormat === 'multiple-choice'
                      ? 'bg-[#0f172a] text-white shadow-xs ring-1 ring-[#0f172a]'
                      : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <span className="block text-xs font-extrabold">Multiple Choice</span>
                  <span
                    className={`block text-[11px] ${
                      effectiveFormat === 'multiple-choice' ? 'text-amber-300' : 'text-slate-500'
                    }`}
                  >
                    Optionen A / B / C
                  </span>
                </button>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2.5 pt-1">
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                data-testid="studio-generate-worksheet-btn"
                onClick={runGeneration}
                className="inline-flex items-center gap-2 rounded-xl bg-[#0f172a] hover:bg-[#1e293b] px-5 py-3 text-xs sm:text-sm font-extrabold text-white shadow-sm transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>⚡ {effectiveTaskCount} neue Übungen generieren</span>
              </button>

              <button
                type="button"
                data-testid="studio-generator-print-pdf-btn"
                onClick={handlePrintNow}
                className="inline-flex items-center gap-2 rounded-xl bg-[#C81E1E] hover:bg-[#AE1919] px-5 py-3 text-xs sm:text-sm font-extrabold text-white shadow-sm transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>🖨️ Arbeitsblatt drucken / PDF ({effectiveTaskCount} Übungen)</span>
              </button>
            </div>
          </div>

          <p className="text-[11px] font-medium text-slate-500">
            Automatische Grammatik-Qualitätsprüfung aktiv: Reine Akkusativ- oder Dativ-Wünsche werden strikt ohne Vermischung erzeugt und sauber einfach nummeriert.
          </p>
        </div>

        {/* Instant Generated Preview Strip */}
        {latestGenerated && (
          <div
            data-testid="generator-latest-preview"
            className="rounded-xl border border-emerald-200/90 bg-emerald-50/40 p-4 space-y-3"
          >
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between border-b border-emerald-200/70 pb-2.5">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-1.5 text-xs font-bold text-emerald-800">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-700" aria-hidden="true" />
                  <span>
                    {latestQualityReport?.summaryLabel || 'Sofort erstellt & in der Bibliothek gespeichert'}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>Niveau {latestGenerated.level}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{latestGenerated.tasks.length} Aufgaben</span>
                </div>
                <h3 className="mt-0.5 font-display text-sm sm:text-base font-extrabold text-[#0f172a] truncate">
                  {latestGenerated.title}
                </h3>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => onEditWorksheet(latestGenerated)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 px-3 py-1.5 text-xs font-bold text-[#0f172a] cursor-pointer whitespace-nowrap"
                >
                  <Edit3 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Bearbeiten</span>
                </button>
                <button
                  type="button"
                  data-testid="generator-preview-print-btn"
                  onClick={() => onPrintWorksheet(latestGenerated)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#C81E1E] hover:bg-[#AE1919] px-3.5 py-1.5 text-xs font-extrabold text-white cursor-pointer whitespace-nowrap"
                >
                  <span>🖨️ PDF / Drucken</span>
                </button>
              </div>
            </div>

            <ol className="list-none pl-0 space-y-1.5 text-xs text-[#0f172a]">
              {previewTasks.map((task) => (
                <li
                  key={task.number}
                  className="flex flex-col gap-0.5 rounded-lg bg-white/90 px-3 py-1.5 border border-slate-200/70 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
                >
                  <span className="leading-snug">
                    <strong className="mr-1.5 tabular-nums text-[#0f172a]">
                      {task.number}.
                    </strong>
                    {task.prompt}
                  </span>
                  <span className="shrink-0 font-bold text-[#b45309] sm:text-right">
                    Lösung: {task.solution}
                  </span>
                </li>
              ))}
            </ol>

            {latestGenerated.tasks.length > 5 && (
              <div className="pt-1">
                <button
                  type="button"
                  onClick={() => setShowAllPreviewTasks((v) => !v)}
                  className="inline-flex items-center gap-1 text-xs font-extrabold text-[#0f172a] hover:text-[#b45309] cursor-pointer"
                >
                  {showAllPreviewTasks ? (
                    <>
                      <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Vorschau einklappen</span>
                    </>
                  ) : (
                    <>
                      <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>
                        Alle {latestGenerated.tasks.length} Aufgaben &amp; Lösungen ansehen
                      </span>
                    </>
                  )}
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
