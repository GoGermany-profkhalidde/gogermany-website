import { useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Edit3,
  Pencil,
  Search,
  ShieldCheck,
  X,
} from 'lucide-react';
import { buildSingleWorksheetInstruction } from '../../data/worksheetBilingualGrammarRules';
import {
  GRAMMAR_CATALOG_GROUPS,
  WORKSHEET_GRAMMAR_CATALOG,
  type GrammarCatalogGroupId,
  type GrammarCatalogTopic,
} from '../../data/worksheetGrammarCatalog';
import type {
  StudioWorksheetExercise,
  WorksheetExerciseFormatType,
  WorksheetLevel,
  WorksheetTaskItem,
} from '../../types/worksheetPrint';
import {
  generateWorksheetExercise,
  matchTopicsFromFreeText,
} from '../../utils/worksheetGrammarGenerator';
import {
  parseCustomWorksheetDirectives,
  validateTaskMatchesCaseScope,
  type WorksheetExerciseFormat,
} from '../../utils/worksheetGrammarValidator';
import { recheckAndCleanWorksheetTasks } from '../../utils/worksheetZeroErrorGate';
import { LOGO_SRC } from '../BrandLogo';

const LEVELS: WorksheetLevel[] = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

const COUNT_OPTIONS: Array<{ value: 10 | 15 | 25 | 30 | 50; sub: string }> = [
  { value: 10, sub: 'Kurztest · 1 Blatt' },
  { value: 15, sub: 'Training · 1 Blatt' },
  { value: 25, sub: '1 Blatt + Lösungen' },
  { value: 30, sub: '2 Blätter + Lösungen' },
  { value: 50, sub: 'Intensiv · 2 Blätter' },
];

const FORMAT_OPTIONS: Array<{
  value: WorksheetExerciseFormatType;
  label: string;
  sub: string;
  testId: string;
}> = [
  {
    value: 'cloze',
    label: 'Lückentext',
    sub: 'Schreiblinien ___',
    testId: 'generator-format-cloze',
  },
  {
    value: 'multiple-choice',
    label: 'Multiple Choice',
    sub: 'Optionen A / B / C',
    testId: 'generator-format-mc',
  },
  {
    value: 'sentence-order',
    label: 'Satzbau',
    sub: 'Satzteile ordnen',
    testId: 'generator-format-sentence-order',
  },
  {
    value: 'error-correction',
    label: 'Fehlerkorrektur',
    sub: 'Fehler finden & heilen',
    testId: 'generator-format-error-correction',
  },
];

const TABLE_ACCENT_STYLES: Record<
  string,
  { headerBg: string; border: string; badgeBg: string; badgeText: string }
> = {
  gold: {
    headerBg: 'bg-amber-900 text-amber-50',
    border: 'border-amber-200',
    badgeBg: 'bg-amber-100',
    badgeText: 'text-amber-950',
  },
  red: {
    headerBg: 'bg-[#991B1B] text-white',
    border: 'border-rose-200',
    badgeBg: 'bg-rose-100',
    badgeText: 'text-rose-950',
  },
  emerald: {
    headerBg: 'bg-emerald-900 text-emerald-50',
    border: 'border-emerald-200',
    badgeBg: 'bg-emerald-100',
    badgeText: 'text-emerald-950',
  },
  blue: {
    headerBg: 'bg-[#0f172a] text-white',
    border: 'border-slate-300',
    badgeBg: 'bg-blue-100',
    badgeText: 'text-blue-950',
  },
  slate: {
    headerBg: 'bg-slate-800 text-white',
    border: 'border-slate-300',
    badgeBg: 'bg-slate-200',
    badgeText: 'text-slate-900',
  },
};

interface WorksheetInstantGeneratorBoxProps {
  onWorksheetGenerated: (exercise: StudioWorksheetExercise) => void;
  onWorksheetUpdated?: (exercise: StudioWorksheetExercise) => void;
  onPrintWorksheet: (exercise: StudioWorksheetExercise) => void;
  onEditWorksheet: (exercise: StudioWorksheetExercise) => void;
}

export function WorksheetInstantGeneratorBox({
  onWorksheetGenerated,
  onWorksheetUpdated,
  onPrintWorksheet,
  onEditWorksheet,
}: WorksheetInstantGeneratorBoxProps) {
  const [selectedLevel, setSelectedLevel] = useState<WorksheetLevel>('B1');
  const [topicInput, setTopicInput] = useState<string>('');
  const [selectedTopicId, setSelectedTopicId] = useState<string | null>(null);
  const [activeGroup, setActiveGroup] = useState<GrammarCatalogGroupId | 'alle'>('alle');
  const [taskCount, setTaskCount] = useState<10 | 15 | 25 | 30 | 50>(25);
  const [exerciseFormat, setExerciseFormat] = useState<WorksheetExerciseFormatType>('cloze');

  const [latestGenerated, setLatestGenerated] = useState<StudioWorksheetExercise | null>(null);
  const [latestSignature, setLatestSignature] = useState<string>('');
  const [showAllPreviewTasks, setShowAllPreviewTasks] = useState<boolean>(false);
  const [showBilingualRule, setShowBilingualRule] = useState<boolean>(true);
  const [recheckMessage, setRecheckMessage] = useState<string | null>(null);

  // Inline task editing inside the Studio preview
  const [editingTaskNumber, setEditingTaskNumber] = useState<number | null>(null);
  const [editDraftPrompt, setEditDraftPrompt] = useState<string>('');
  const [editDraftSolution, setEditDraftSolution] = useState<string>('');
  const [editDraftExplanation, setEditDraftExplanation] = useState<string>('');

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
      effectiveFormat === 'multiple-choice'
        ? ' · Multiple Choice A/B/C'
        : effectiveFormat === 'sentence-order'
          ? ' · Satzbau'
          : effectiveFormat === 'error-correction'
            ? ' · Fehlerkorrektur'
            : ' · Lückentext';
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
      return `Wähle ein Thema aus dem Katalog (${WORKSHEET_GRAMMAR_CATALOG.length} Themen) oder tippe dein Wunschthema inkl. Vorgaben ein (z. B. „Futur I, 15 Aufgaben, Multiple Choice“).`;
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
    setLatestSignature(currentSignature);
    setShowAllPreviewTasks(false);
    setEditingTaskNumber(null);
    setRecheckMessage(null);
    onWorksheetGenerated(result.exercise);
    return result.exercise;
  };

  const runRecheckOnLatest = (sourceExercise?: StudioWorksheetExercise, customNotice?: string) => {
    const target = sourceExercise ?? latestGenerated;
    if (!target) return;

    const scope = parseCustomWorksheetDirectives(target.title, target.topicId).caseScope;
    const fmt = target.exerciseFormat ?? 'cloze';
    const recheck = recheckAndCleanWorksheetTasks(target.tasks, {
      topicId: target.topicId,
      topicTitle: target.bilingualRule?.topicTitle ?? target.title,
      caseScope: scope,
      format: fmt,
      extraValidator:
        scope !== 'general' && (fmt === 'cloze' || fmt === 'multiple-choice')
          ? (cand) => validateTaskMatchesCaseScope(cand, scope)
          : undefined,
    });

    const updatedExercise: StudioWorksheetExercise = {
      ...target,
      tasks: recheck.tasks,
      qualitySummary: recheck.summary,
      updatedAt: new Date().toISOString(),
    };

    setLatestGenerated(updatedExercise);
    (onWorksheetUpdated ?? onWorksheetGenerated)(updatedExercise);

    if (customNotice) {
      setRecheckMessage(customNotice);
    } else if (recheck.summary.remainingIssues.length === 0) {
      const fixDetail =
        recheck.summary.autoFixedCount > 0
          ? ` (${recheck.summary.autoFixedCount} Korrekturen automatisch bereinigt)`
          : '';
      setRecheckMessage(`Alle ${recheck.tasks.length} Aufgaben erneut geprüft – 0 Fehler${fixDetail}.`);
    } else {
      setRecheckMessage(
        `${recheck.summary.remainingIssues.length} Hinweis(e) erkannt – bitte markierte Sätze direkt unten anpassen.`
      );
      setShowAllPreviewTasks(true);
    }
  };

  const handleStartInlineEdit = (task: WorksheetTaskItem) => {
    setEditingTaskNumber(task.number);
    setEditDraftPrompt(task.prompt);
    setEditDraftSolution(task.solution);
    setEditDraftExplanation(task.explanation ?? '');
  };

  const handleSaveInlineEdit = (taskNumber: number) => {
    if (!latestGenerated) return;
    const updatedTasks = latestGenerated.tasks.map((t) => {
      if (t.number !== taskNumber) return t;
      const nextPrompt = editDraftPrompt.trim() || t.prompt;
      const nextSolution = editDraftSolution.trim() || t.solution;
      const explanationEditedManually = editDraftExplanation.trim() !== (t.explanation ?? '').trim();
      const promptOrSolChanged = nextPrompt !== t.prompt || nextSolution !== t.solution;
      return {
        ...t,
        prompt: nextPrompt,
        solution: nextSolution,
        explanation: explanationEditedManually
          ? editDraftExplanation.trim()
          : promptOrSolChanged
            ? undefined
            : t.explanation,
        explanationAr: promptOrSolChanged ? undefined : t.explanationAr,
      };
    });
    setEditingTaskNumber(null);
    runRecheckOnLatest(
      { ...latestGenerated, tasks: updatedTasks },
      `Aufgabe ${taskNumber} aktualisiert und durch das Zero-Error-Gate neu geprüft.`
    );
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
      : latestGenerated.tasks.slice(0, 6)
    : [];

  const issuesByTaskNumber = useMemo(() => {
    const map = new Map<number, string[]>();
    const list = latestGenerated?.qualitySummary?.remainingIssues ?? [];
    for (const iss of list) {
      const arr = map.get(iss.taskNumber) ?? [];
      arr.push(iss.message);
      map.set(iss.taskNumber, arr);
    }
    return map;
  }, [latestGenerated]);

  const qualitySummary = latestGenerated?.qualitySummary;
  const hasRemainingIssues = (qualitySummary?.remainingIssues.length ?? 0) > 0;
  const bilingualRule = latestGenerated?.bilingualRule;
  const tableStyle =
    TABLE_ACCENT_STYLES[bilingualRule?.table.accent ?? 'gold'] ?? TABLE_ACCENT_STYLES.gold;

  return (
    <section
      data-testid="studio-instant-generator-box"
      className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm"
    >
      {/* Schwarz-Rot-Gold GoGermany Top Stripe */}
      <div className="grid h-1.5 w-full grid-cols-3" aria-hidden="true">
        <span className="bg-[#0f172a]" />
        <span className="bg-[#C81E1E]" />
        <span className="bg-[#FBBF24]" />
      </div>

      {/* Top Dark GoGermany Brand Strip */}
      <div className="bg-[#0f172a] px-5 py-4 sm:px-6 text-white border-b border-[#FBBF24]/30">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3 min-w-0">
            <img
              src={LOGO_SRC}
              alt="GoGermany Logo — Prof. Khalid"
              className="h-10 w-10 shrink-0 rounded-full border-2 border-[#FBBF24] object-cover"
            />
            <div className="min-w-0">
              <p className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#FBBF24]">
                GoGermany · www.gogermany.club · Zero-Error-Pipeline
              </p>
              <h2 className="font-display text-lg sm:text-xl font-extrabold tracking-tight text-white">
                ⚡ Qualitätsgeprüfter Arbeitsblatt-Generator (A1–C2)
              </h2>
            </div>
          </div>
          <p className="text-xs font-semibold text-slate-300 whitespace-nowrap">
            {WORKSHEET_GRAMMAR_CATALOG.length} Themen · 2-Stufen-Prüfung · DIN-A4 PDF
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

        {/* Step 2: Free-Text Topic Input */}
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
              placeholder="z. B. Futur I, Trennbare Verben, Modalverben, Akkusativ, Dativ, Satzbau, Fehlerkorrektur, 15 Aufgaben..."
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

        {/* Complete 66-Topic Clickable Grammar Catalog */}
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
            className="grid max-h-52 grid-cols-1 gap-1.5 overflow-y-auto pr-1 sm:grid-cols-2 lg:grid-cols-3"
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

        {/* Step 3 & 4: Exercise Count (10/15/25/30/50) & All 4 Exercise Formats */}
        <div className="space-y-4 border-t border-slate-100 pt-4">
          <div className="grid grid-cols-1 gap-4 xl:grid-cols-12 xl:items-end">
            <div className="space-y-1.5 xl:col-span-6">
              <span className="block text-xs font-extrabold uppercase tracking-wider text-slate-700">
                3. Anzahl der Aufgaben
              </span>
              <div
                role="group"
                aria-label="Anzahl der Aufgaben wählen"
                className="grid grid-cols-2 gap-2 sm:grid-cols-5"
              >
                {COUNT_OPTIONS.map((opt) => {
                  const isActive = effectiveTaskCount === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      data-testid={`generator-count-${opt.value}`}
                      aria-pressed={isActive}
                      onClick={() => setTaskCount(opt.value)}
                      className={`rounded-lg px-2.5 py-2 text-left transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-[#0f172a] text-white shadow-xs ring-1 ring-[#0f172a]'
                          : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      <span className="block text-xs font-extrabold tabular-nums">
                        {opt.value} Aufg.
                      </span>
                      <span
                        className={`block truncate text-[10px] ${
                          isActive ? 'text-amber-300' : 'text-slate-500'
                        }`}
                      >
                        {opt.sub}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-1.5 xl:col-span-6">
              <span className="block text-xs font-extrabold uppercase tracking-wider text-slate-700">
                4. Übungstyp (4 Formate)
              </span>
              <div
                role="group"
                aria-label="Übungstyp wählen"
                className="grid grid-cols-2 gap-2 sm:grid-cols-4"
              >
                {FORMAT_OPTIONS.map((opt) => {
                  const isActive = effectiveFormat === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      data-testid={opt.testId}
                      aria-pressed={isActive}
                      onClick={() => setExerciseFormat(opt.value)}
                      className={`rounded-lg px-2.5 py-2 text-left transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-[#0f172a] text-white shadow-xs ring-1 ring-[#0f172a]'
                          : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      <span className="block text-xs font-extrabold">{opt.label}</span>
                      <span
                        className={`block truncate text-[10px] ${
                          isActive ? 'text-amber-300' : 'text-slate-500'
                        }`}
                      >
                        {opt.sub}
                      </span>
                    </button>
                  );
                })}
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
                <span>⚡ {effectiveTaskCount} geprüfte Übungen generieren</span>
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
            Globales Zero-Error-Gate aktiv: einmalige Aufgabenanweisung über der Übung (ohne
            Wiederholungen &amp; ohne unnötige Anführungszeichen), 2-Stufen-Prüfung gegen doppelte
            Zeitangaben/Duplikate/kaputte Distraktoren sowie individuelle Satz-Begründungen (DE +
            AR/Darija) auf dem separaten Lösungsblatt.
          </p>
        </div>

        {/* Instant Generated Preview Strip with Zero-Error Badge, Bilingual Rule Card, Recheck & Inline Edit */}
        {latestGenerated && (
          <div
            data-testid="generator-latest-preview"
            className={`rounded-xl border p-4 space-y-4 ${
              hasRemainingIssues
                ? 'border-amber-300 bg-amber-50/40'
                : 'border-emerald-200/90 bg-emerald-50/35'
            }`}
          >
            {/* Header Bar with Exact Zero-Error Status Badge & Actions */}
            <div className="flex flex-col gap-3 border-b border-slate-200/80 pb-3 lg:flex-row lg:items-center lg:justify-between">
              <div className="min-w-0 space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    data-testid="studio-zero-error-badge"
                    className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-extrabold ${
                      hasRemainingIssues
                        ? 'bg-amber-200 text-amber-950'
                        : 'bg-emerald-700 text-white'
                    }`}
                  >
                    {hasRemainingIssues ? (
                      <AlertTriangle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    ) : (
                      <ShieldCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    )}
                    <span>
                      {qualitySummary?.badgeLabel ||
                        `Geprüft: ${latestGenerated.tasks.length}/${latestGenerated.tasks.length} Aufgaben & Begründungen fehlerfrei`}
                    </span>
                  </span>
                  <span className="text-xs font-bold text-slate-600">
                    Niveau {latestGenerated.level} · {latestGenerated.tasks.length} Aufgaben
                  </span>
                  {qualitySummary && qualitySummary.rejectedAndReplacedCount > 0 && (
                    <span className="text-[11px] font-semibold text-slate-500">
                      ({qualitySummary.rejectedAndReplacedCount} automatisch aussortiert &amp; ersetzt)
                    </span>
                  )}
                </div>
                <h3 className="font-display text-sm sm:text-base font-extrabold text-[#0f172a] truncate">
                  {latestGenerated.title}
                </h3>
                {recheckMessage && (
                  <p
                    data-testid="studio-recheck-feedback"
                    className="text-xs font-semibold text-emerald-800"
                  >
                    {recheckMessage}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <button
                  type="button"
                  data-testid="studio-recheck-clean-btn"
                  onClick={() => runRecheckOnLatest()}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-700 bg-white hover:bg-emerald-50 px-3 py-1.5 text-xs font-extrabold text-emerald-900 cursor-pointer whitespace-nowrap"
                >
                  <ShieldCheck className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
                  <span>Nochmal prüfen &amp; bereinigen</span>
                </button>
                <button
                  type="button"
                  onClick={() => onEditWorksheet(latestGenerated)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 px-3 py-1.5 text-xs font-bold text-[#0f172a] cursor-pointer whitespace-nowrap"
                >
                  <Edit3 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Voll-Editor</span>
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

            {/* Bilingual Rule Explanation (Deutsch + Arabisch/Darija) + Color-Coded Grammar Table */}
            {bilingualRule && (
              <div
                data-testid="studio-bilingual-rule-card"
                className={`overflow-hidden rounded-xl border bg-white shadow-2xs ${tableStyle.border}`}
              >
                <button
                  type="button"
                  onClick={() => setShowBilingualRule((v) => !v)}
                  className="flex w-full items-center justify-between gap-2 bg-slate-50 px-4 py-2.5 text-left border-b border-slate-200 cursor-pointer"
                >
                  <span className="inline-flex items-center gap-2 text-xs font-extrabold text-[#0f172a]">
                    <BookOpen className="h-4 w-4 text-[#b45309]" aria-hidden="true" />
                    <span>
                      Grammatik-Regel (Deutsch + Arabisch/Darija) &amp; Übersichtstabelle:{' '}
                      {bilingualRule.topicTitle}
                    </span>
                  </span>
                  {showBilingualRule ? (
                    <ChevronUp className="h-4 w-4 shrink-0 text-slate-500" aria-hidden="true" />
                  ) : (
                    <ChevronDown className="h-4 w-4 shrink-0 text-slate-500" aria-hidden="true" />
                  )}
                </button>

                {showBilingualRule && (
                  <div className="p-4 space-y-3">
                    <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
                      <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-3">
                        <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#0f172a]">
                          Kurzregel auf Deutsch
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-slate-700">
                          {bilingualRule.germanSummary}
                        </p>
                      </div>

                      <div
                        dir="rtl"
                        className="rounded-lg border border-amber-200 bg-amber-50/50 p-3 text-right"
                      >
                        <p className="text-[11px] font-extrabold text-[#b45309]">
                          الشرح المختصر بالعربية / الدارجة
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-slate-800">
                          {bilingualRule.arabicDarijaSummary}
                        </p>
                      </div>
                    </div>

                    <div
                      className={`rounded-lg px-3 py-2 text-xs font-extrabold ${tableStyle.badgeBg} ${tableStyle.badgeText}`}
                    >
                      Merksatz: {bilingualRule.keyFormula}
                    </div>

                    {/* Color-Coded Overview Table */}
                    <div className="overflow-x-auto rounded-lg border border-slate-200">
                      <table className="w-full border-collapse text-left text-xs">
                        <thead>
                          <tr className={tableStyle.headerBg}>
                            {bilingualRule.table.headers.map((head) => (
                              <th key={head} className="px-3 py-2 font-extrabold whitespace-nowrap">
                                {head}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200 bg-white">
                          {bilingualRule.table.rows.map((row, rIdx) => (
                            <tr
                              key={rIdx}
                              className={rIdx % 2 === 1 ? 'bg-slate-50/80' : 'bg-white'}
                            >
                              {row.map((cell, cIdx) => (
                                <td
                                  key={cIdx}
                                  className={`px-3 py-2 ${
                                    cIdx === 0
                                      ? 'font-extrabold text-[#0f172a]'
                                      : 'text-slate-700'
                                  }`}
                                >
                                  {cell}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Single Once-Only Exercise Instruction Banner (Never Repeated on Numbered Items) */}
            <div
              data-testid="studio-single-instruction"
              className="rounded-lg border border-amber-200 border-l-4 border-l-[#b45309] bg-white px-3.5 py-2.5 text-xs sm:text-sm font-bold text-[#0f172a]"
            >
              <span className="mr-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[#b45309]">
                Aufgabenstellung:
              </span>
              <span>
                {latestGenerated.instruction ||
                  buildSingleWorksheetInstruction({
                    format: latestGenerated.exerciseFormat,
                    topicId: latestGenerated.topicId,
                    topicTitle: latestGenerated.title,
                  })}
              </span>
            </div>

            {/* Preview & Inline-Editable Task List */}
            <ol className="list-none pl-0 space-y-2 text-xs text-[#0f172a]">
              {previewTasks.map((task) => {
                const isEditing = editingTaskNumber === task.number;
                const taskIssues = issuesByTaskNumber.get(task.number);
                return (
                  <li
                    key={task.number}
                    data-testid={`studio-preview-task-${task.number}`}
                    className={`rounded-lg bg-white px-3.5 py-2.5 border ${
                      taskIssues && taskIssues.length > 0
                        ? 'border-rose-300 bg-rose-50/40'
                        : 'border-slate-200/80'
                    }`}
                  >
                    {isEditing ? (
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="font-extrabold text-[#0f172a]">
                            Aufgabe {task.number} direkt korrigieren
                          </span>
                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              data-testid={`inline-save-task-${task.number}`}
                              onClick={() => handleSaveInlineEdit(task.number)}
                              className="inline-flex items-center gap-1 rounded-md bg-emerald-700 hover:bg-emerald-800 px-2.5 py-1 text-[11px] font-extrabold text-white cursor-pointer"
                            >
                              <Check className="h-3 w-3" aria-hidden="true" />
                              <span>Übernehmen &amp; prüfen</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => setEditingTaskNumber(null)}
                              className="rounded-md border border-slate-300 bg-white px-2.5 py-1 text-[11px] font-bold text-slate-600 hover:bg-slate-50 cursor-pointer"
                            >
                              Abbrechen
                            </button>
                          </div>
                        </div>
                        <div className="grid grid-cols-1 gap-2 md:grid-cols-12">
                          <div className="md:col-span-6">
                            <label className="block text-[10px] font-bold uppercase text-slate-500 mb-0.5">
                              Aufgabensatz
                            </label>
                            <input
                              type="text"
                              data-testid={`inline-edit-prompt-${task.number}`}
                              value={editDraftPrompt}
                              onChange={(e) => setEditDraftPrompt(e.target.value)}
                              className="w-full rounded-md border border-slate-300 bg-slate-50 focus:bg-white px-2.5 py-1.5 text-xs text-[#0f172a] focus:border-[#0f172a] focus:outline-none"
                            />
                          </div>
                          <div className="md:col-span-3">
                            <label className="block text-[10px] font-bold uppercase text-slate-500 mb-0.5">
                              Lösung
                            </label>
                            <input
                              type="text"
                              data-testid={`inline-edit-solution-${task.number}`}
                              value={editDraftSolution}
                              onChange={(e) => setEditDraftSolution(e.target.value)}
                              className="w-full rounded-md border border-slate-300 bg-slate-50 focus:bg-white px-2.5 py-1.5 text-xs font-semibold text-[#0f172a] focus:border-[#0f172a] focus:outline-none"
                            />
                          </div>
                          <div className="md:col-span-3">
                            <label className="block text-[10px] font-bold uppercase text-slate-500 mb-0.5">
                              Konkrete Begründung (DE)
                            </label>
                            <input
                              type="text"
                              value={editDraftExplanation}
                              onChange={(e) => setEditDraftExplanation(e.target.value)}
                              className="w-full rounded-md border border-slate-300 bg-slate-50 focus:bg-white px-2.5 py-1.5 text-xs text-slate-700 focus:border-[#0f172a] focus:outline-none"
                            />
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
                        <div className="min-w-0 flex-1 space-y-0.5">
                          <p className="leading-snug text-[#0f172a]">
                            <strong className="mr-1.5 tabular-nums text-[#0f172a]">
                              {task.number}.
                            </strong>
                            {task.prompt}
                          </p>
                          {task.explanation && (
                            <p className="pl-5 text-[11px] text-slate-600">
                              <strong className="text-slate-700">Begründung:</strong>{' '}
                              {task.explanation}
                            </p>
                          )}
                          {task.explanationAr && (
                            <p
                              dir="rtl"
                              className="pl-5 text-[11px] font-medium text-[#92400e] text-right sm:text-left"
                            >
                              {task.explanationAr}
                            </p>
                          )}
                          {taskIssues && taskIssues.length > 0 && (
                            <p className="pl-5 text-[11px] font-bold text-rose-700">
                              Hinweis: {taskIssues.join(' · ')}
                            </p>
                          )}
                        </div>

                        <div className="flex items-center justify-between gap-2 sm:justify-end shrink-0">
                          <span className="font-bold text-[#b45309] sm:text-right">
                            Lösung: {task.solution}
                          </span>
                          <button
                            type="button"
                            data-testid={`inline-edit-task-${task.number}`}
                            onClick={() => handleStartInlineEdit(task)}
                            title={`Aufgabe ${task.number} direkt im Studio korrigieren`}
                            aria-label={`Aufgabe ${task.number} bearbeiten`}
                            className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-slate-50 hover:bg-slate-100 px-2 py-1 text-[11px] font-bold text-slate-700 cursor-pointer"
                          >
                            <Pencil className="h-3 w-3" aria-hidden="true" />
                            <span className="hidden sm:inline">Korrigieren</span>
                          </button>
                        </div>
                      </div>
                    )}
                  </li>
                );
              })}
            </ol>

            {latestGenerated.tasks.length > 6 && (
              <div className="pt-1 flex flex-wrap items-center justify-between gap-2">
                <button
                  type="button"
                  data-testid="toggle-all-preview-tasks-btn"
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
                        Alle {latestGenerated.tasks.length} Aufgaben, Lösungen &amp; Begründungen
                        ansehen / korrigieren
                      </span>
                    </>
                  )}
                </button>
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-500">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                  <span>Separates Lösungsblatt inkl. Begründungen für Druck bereit</span>
                </span>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
