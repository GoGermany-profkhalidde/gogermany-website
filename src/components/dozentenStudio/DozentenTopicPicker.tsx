import {
  BookOpen,
  ChevronDown,
  ChevronRight,
  Download,
  FolderOpen,
  Globe,
  ListChecks,
  Loader2,
  Printer,
  Search,
  Sparkles,
  Table2,
  Trash2,
  Upload,
} from 'lucide-react';
import { useMemo, useRef, useState } from 'react';
import {
  ALL_DOZENTEN_TOPICS,
  CATEGORY_A_GRAMMAR_GROUPS,
  CATEGORY_C_PRACTICAL_GROUPS,
  DOZENTEN_FOCUS_TENSE_PRESETS,
  DOZENTEN_LEVELS,
  DOZENTEN_SHEET_COUNTS,
} from '../../data/dozentenStudioCatalog';
import { VERB_LIST_TABS } from '../../data/dozentenStudioLists';
import type {
  DozentenExerciseCount,
  DozentenExerciseType,
  DozentenGenerateRequest,
  DozentenLevel,
  DozentenSheetCount,
  DozentenStudioLesson,
  DozentenSupportLang,
  DozentenTopicItem,
  DozentenVerbListId,
} from '../../types/dozentenStudio';
import { filterTopicGroups } from '../../utils/dozentenStudioLogic';

interface DozentenTopicPickerProps {
  selectedTopic: string;
  selectedCategoryLabel: string;
  level: DozentenLevel;
  focusTense: string;
  supportLang: DozentenSupportLang;
  includeLesson: boolean;
  includeExercises: boolean;
  includeSolutions: boolean;
  sheetCount: DozentenSheetCount;
  exerciseCount: DozentenExerciseCount;
  exerciseMode: 'mixed' | 'selected';
  exerciseTypes: DozentenExerciseType[];
  customNotes: string;
  selectedListItems: string[];
  isGenerating: boolean;
  savedLessons: DozentenStudioLesson[];
  activeLessonId?: string | null;
  backupStatusMessage?: string | null;
  onSelectTopic: (topic: string, categoryLabel: string, suggestedLevel?: DozentenLevel) => void;
  onChangeLevel: (level: DozentenLevel) => void;
  onChangeFocusTense: (focus: string) => void;
  onChangeSupportLang: (lang: DozentenSupportLang) => void;
  onChangeIncludeLesson: (val: boolean) => void;
  onChangeIncludeExercises: (val: boolean) => void;
  onChangeIncludeSolutions: (val: boolean) => void;
  onChangeSheetCount: (count: DozentenSheetCount) => void;
  onChangeExerciseCount: (count: DozentenExerciseCount) => void;
  onChangeExerciseMode: (mode: 'mixed' | 'selected') => void;
  onToggleExerciseType: (type: DozentenExerciseType) => void;
  onChangeCustomNotes: (notes: string) => void;
  onClearListItems: () => void;
  onOpenVerbList: (listId: DozentenVerbListId) => void;
  onLoadSavedLesson: (lesson: DozentenStudioLesson) => void;
  onPrintSavedLesson: (lesson: DozentenStudioLesson) => void;
  onDeleteSavedLesson: (lessonId: string) => void;
  onExportBackup: () => void;
  onImportBackup: (file: File) => void;
  onGenerate: (requestOverride?: Partial<DozentenGenerateRequest>) => void;
}

export function DozentenTopicPicker({
  selectedTopic,
  selectedCategoryLabel,
  level,
  focusTense,
  supportLang,
  includeLesson,
  includeExercises,
  includeSolutions,
  sheetCount,
  exerciseCount: _exerciseCount,
  exerciseMode: _exerciseMode,
  exerciseTypes: _exerciseTypes,
  customNotes,
  selectedListItems,
  isGenerating,
  savedLessons,
  activeLessonId,
  backupStatusMessage,
  onSelectTopic,
  onChangeLevel,
  onChangeFocusTense,
  onChangeSupportLang,
  onChangeIncludeLesson,
  onChangeIncludeExercises,
  onChangeIncludeSolutions,
  onChangeSheetCount,
  onChangeExerciseCount: _onChangeExerciseCount,
  onChangeExerciseMode: _onChangeExerciseMode,
  onToggleExerciseType: _onToggleExerciseType,
  onChangeCustomNotes,
  onClearListItems,
  onOpenVerbList,
  onLoadSavedLesson,
  onPrintSavedLesson,
  onDeleteSavedLesson,
  onExportBackup,
  onImportBackup,
  onGenerate,
}: DozentenTopicPickerProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [catalogLevelFilter, setCatalogLevelFilter] = useState<DozentenLevel | 'ALL'>('ALL');
  const [showCatalogBrowser, setShowCatalogBrowser] = useState(false);
  const [openCategories, setOpenCategories] = useState<{ A: boolean; B: boolean; C: boolean }>({
    A: true,
    B: false,
    C: false,
  });
  const [openGroupIds, setOpenGroupIds] = useState<Record<string, boolean>>({
    'gram-verben': true,
    'prac-alltag': true,
  });
  const importInputRef = useRef<HTMLInputElement | null>(null);

  const isSelectedTopicInCatalog = useMemo(
    () => ALL_DOZENTEN_TOPICS.some((t) => t.label === selectedTopic),
    [selectedTopic]
  );

  const isPresetFocus = useMemo(
    () => DOZENTEN_FOCUS_TENSE_PRESETS.includes(focusTense),
    [focusTense]
  );

  const filteredCategoryA = useMemo(
    () => filterTopicGroups(CATEGORY_A_GRAMMAR_GROUPS, searchQuery, catalogLevelFilter),
    [searchQuery, catalogLevelFilter]
  );

  const filteredCategoryC = useMemo(
    () => filterTopicGroups(CATEGORY_C_PRACTICAL_GROUPS, searchQuery, catalogLevelFilter),
    [searchQuery, catalogLevelFilter]
  );

  const totalMatchesA = useMemo(
    () => filteredCategoryA.reduce((acc, g) => acc + g.topics.length, 0),
    [filteredCategoryA]
  );
  const totalMatchesC = useMemo(
    () => filteredCategoryC.reduce((acc, g) => acc + g.topics.length, 0),
    [filteredCategoryC]
  );

  const hasActiveSearch = searchQuery.trim().length > 0;

  const toggleGroup = (groupId: string) => {
    setOpenGroupIds((prev) => ({ ...prev, [groupId]: !prev[groupId] }));
  };

  const handlePickTopic = (topic: DozentenTopicItem) => {
    const suggestedLevel = topic.recommendedLevels.includes(level)
      ? undefined
      : topic.recommendedLevels[0];
    onSelectTopic(
      topic.label,
      topic.category === 'A'
        ? `Grammatik · ${topic.groupTitle}`
        : `Praxis · ${topic.groupTitle}`,
      suggestedLevel
    );
  };

  const handleTopicDropdownChange = (val: string) => {
    if (!val) return;
    const match = ALL_DOZENTEN_TOPICS.find((t) => t.label === val);
    if (match) {
      handlePickTopic(match);
    } else {
      onSelectTopic(val, 'Freies eigenes Thema');
    }
  };

  const canGenerate =
    !isGenerating &&
    selectedTopic.trim().length >= 2 &&
    (includeLesson || includeExercises);

  return (
    <div className="space-y-4">
      {/* PRIMARY AUTHORING CONTROLS PANEL */}
      <section className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs space-y-4">
        <div className="border-b border-slate-100 pb-2.5">
          <div className="text-[11px] font-bold uppercase tracking-wider text-[#C81E1E]">
            Kurs-Konfiguration
          </div>
          <h2 className="text-sm font-extrabold text-[#0F1B33]">
            Lektion &amp; GoGermany A4-Serie erstellen
          </h2>
        </div>

        {/* 1. GER-Niveau */}
        <div>
          <div className="mb-1.5 text-xs font-bold text-slate-700">1. Niveau (GER A1–C2)</div>
          <div className="grid grid-cols-6 gap-1.5">
            {DOZENTEN_LEVELS.map((lvl) => (
              <button
                key={lvl}
                type="button"
                data-testid={`dozenten-level-${lvl}`}
                onClick={() => onChangeLevel(lvl)}
                className={`rounded-lg py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                  level === lvl
                    ? 'bg-[#0F1B33] text-white'
                    : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                }`}
              >
                {lvl}
              </button>
            ))}
          </div>
        </div>

        {/* 2. Thema Dropdown + Freitextfeld */}
        <div className="space-y-2">
          <div>
            <label
              htmlFor="dozenten-topic-dropdown"
              className="mb-1 block text-xs font-bold text-slate-700"
            >
              2. Thema (DaF-Grammatik &amp; Praxis Dropdown)
            </label>
            <select
              id="dozenten-topic-dropdown"
              data-testid="dozenten-topic-dropdown"
              value={isSelectedTopicInCatalog ? selectedTopic : '__custom__'}
              onChange={(e) => {
                if (e.target.value !== '__custom__') {
                  handleTopicDropdownChange(e.target.value);
                }
              }}
              className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-xs sm:text-sm font-medium text-slate-900 focus:border-[#0F1B33] focus:bg-white focus:outline-none"
            >
              {!isSelectedTopicInCatalog && (
                <option value="__custom__">
                  Freies Thema: {selectedTopic || 'Unten eingeben...'}
                </option>
              )}
              {CATEGORY_A_GRAMMAR_GROUPS.map((group) => (
                <optgroup key={group.id} label={`Grammatik · ${group.title}`}>
                  {group.topics.map((t) => (
                    <option key={t.id} value={t.label}>
                      {t.label} ({t.recommendedLevels.join('/')})
                    </option>
                  ))}
                </optgroup>
              ))}
              {CATEGORY_C_PRACTICAL_GROUPS.map((group) => (
                <optgroup key={group.id} label={`Praxis · ${group.title}`}>
                  {group.topics.map((t) => (
                    <option key={t.id} value={t.label}>
                      {t.label} ({t.recommendedLevels.join('/')})
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="dozenten-free-topic"
              className="mb-1 block text-[11px] font-semibold text-slate-500"
            >
              Oder beliebiges freies Thema direkt eintippen:
            </label>
            <input
              id="dozenten-free-topic"
              type="text"
              data-testid="dozenten-free-topic-input"
              value={selectedTopic}
              onChange={(e) => onSelectTopic(e.target.value, 'Freies eigenes Thema')}
              placeholder="z. B. Modalverben, Wechselpräpositionen, Pflege-Übergabe..."
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs sm:text-sm font-semibold text-[#0F1B33] placeholder:font-normal placeholder:text-slate-400 focus:border-[#0F1B33] focus:outline-none"
            />
            <div
              data-testid="dozenten-selected-topic-display"
              className="mt-1 text-[11px] text-slate-500 truncate"
            >
              Aktiv: <strong className="text-slate-700">{selectedCategoryLabel}</strong>
            </div>
          </div>
        </div>

        {/* 3. Schwerpunkt / Zeitform */}
        <div className="space-y-1.5">
          <label
            htmlFor="dozenten-focus-tense"
            className="block text-xs font-bold text-slate-700"
          >
            3. Schwerpunkt / Zeitform
          </label>
          <select
            id="dozenten-focus-tense"
            data-testid="dozenten-focus-tense-select"
            value={isPresetFocus ? focusTense : '__custom__'}
            onChange={(e) => {
              if (e.target.value === '__custom__') {
                onChangeFocusTense('');
              } else {
                onChangeFocusTense(e.target.value);
              }
            }}
            className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-xs sm:text-sm font-medium text-slate-900 focus:border-[#0F1B33] focus:bg-white focus:outline-none"
          >
            {DOZENTEN_FOCUS_TENSE_PRESETS.map((preset) => (
              <option key={preset} value={preset}>
                {preset}
              </option>
            ))}
            <option value="__custom__">Eigener Schwerpunkt...</option>
          </select>

          {!isPresetFocus && (
            <input
              type="text"
              data-testid="dozenten-focus-tense-custom"
              value={focusTense}
              onChange={(e) => onChangeFocusTense(e.target.value)}
              placeholder="z. B. Nur Dativ, Subjektive Bedeutung, Präteritum..."
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs text-slate-900 placeholder:text-slate-400 focus:border-[#0F1B33] focus:outline-none"
            />
          )}
        </div>

        {/* 4. Anzahl der Übungsblätter */}
        <div>
          <div className="mb-1.5 flex items-center justify-between text-xs font-bold text-slate-700">
            <span>4. Anzahl der Übungsblätter</span>
            <span className="text-[11px] font-semibold text-slate-500 tabular-nums">
              {sheetCount * 25} Aufgaben gesamt
            </span>
          </div>
          <div className="grid grid-cols-2 gap-1.5">
            {DOZENTEN_SHEET_COUNTS.map((opt) => (
              <button
                key={opt.sheets}
                type="button"
                data-testid={`dozenten-sheet-count-${opt.sheets}`}
                onClick={() => onChangeSheetCount(opt.sheets)}
                className={`rounded-lg px-2.5 py-2 text-left transition-colors cursor-pointer ${
                  sheetCount === opt.sheets
                    ? 'bg-[#0F1B33] text-white'
                    : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                }`}
              >
                <div className="flex items-center justify-between gap-1 text-xs font-extrabold">
                  <span>{opt.label}</span>
                  <span
                    className={`text-[10px] font-bold tabular-nums ${
                      sheetCount === opt.sheets ? 'text-[#FBBF24]' : 'text-slate-400'
                    }`}
                  >
                    {opt.tasks} Aufg.
                  </span>
                </div>
                <div
                  className={`mt-0.5 text-[10px] tabular-nums ${
                    sheetCount === opt.sheets ? 'text-slate-200' : 'text-slate-500'
                  }`}
                >
                  Aufgaben {opt.rangeLabel}
                </div>
              </button>
            ))}
          </div>
        </div>

        {selectedListItems.length > 0 && (
          <div className="rounded-lg border border-amber-200 bg-amber-50/70 p-2.5 text-xs text-amber-950">
            <div className="flex items-center justify-between gap-2 font-bold">
              <span>{selectedListItems.length} Einträge aus Verb-/Strukturliste aktiv</span>
              <button
                type="button"
                onClick={onClearListItems}
                className="text-[11px] font-semibold text-amber-800 underline hover:text-amber-950 cursor-pointer"
              >
                Leeren
              </button>
            </div>
            <p className="mt-1 line-clamp-2 text-[11px] text-amber-900">
              {selectedListItems.join(' · ')}
            </p>
          </div>
        )}

        {/* Zweisprachige Hilfesprache */}
        <div>
          <div className="mb-1.5 text-xs font-bold text-slate-700">
            Hilfesprache (für Teil 1 Grammatik)
          </div>
          <div className="grid grid-cols-3 gap-1.5">
            {(
              [
                { id: 'de', label: 'Nur Deutsch' },
                { id: 'ar', label: 'DE + العربية' },
                { id: 'fr', label: 'DE + Français' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                data-testid={`dozenten-lang-${opt.id}`}
                onClick={() => onChangeSupportLang(opt.id)}
                className={`rounded-lg px-2 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                  supportLang === opt.id
                    ? 'bg-[#0F1B33] text-white'
                    : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Bestandteile (compact checkboxes) */}
        <div className="space-y-1.5 border-t border-slate-100 pt-3">
          <div className="flex items-center gap-1.5 text-xs font-bold text-slate-700">
            <ListChecks className="h-3.5 w-3.5 text-[#0F1B33]" aria-hidden="true" />
            <span>Paket-Bestandteile</span>
          </div>

          <label className="flex items-center gap-2 rounded-md border border-slate-200 px-2.5 py-1.5 text-xs cursor-pointer hover:bg-slate-50">
            <input
              type="checkbox"
              checked={includeLesson}
              onChange={(e) => onChangeIncludeLesson(e.target.checked)}
              className="h-3.5 w-3.5 rounded border-slate-300 text-[#0F1B33]"
            />
            <span className="font-semibold text-slate-800">
              Teil 1: Detaillierte Lektion (Grammatik-Handbuch)
            </span>
          </label>

          <label className="flex items-center gap-2 rounded-md border border-slate-200 px-2.5 py-1.5 text-xs cursor-pointer hover:bg-slate-50">
            <input
              type="checkbox"
              checked={includeExercises}
              onChange={(e) => onChangeIncludeExercises(e.target.checked)}
              className="h-3.5 w-3.5 rounded border-slate-300 text-[#0F1B33]"
            />
            <span className="font-semibold text-slate-800">
              Teil 2: Übungsblätter ({sheetCount} × 25 Aufgaben A4)
            </span>
          </label>

          <label className="flex items-center gap-2 rounded-md border border-slate-200 px-2.5 py-1.5 text-xs cursor-pointer hover:bg-slate-50">
            <input
              type="checkbox"
              checked={includeSolutions}
              disabled={!includeExercises}
              onChange={(e) => onChangeIncludeSolutions(e.target.checked)}
              className="h-3.5 w-3.5 rounded border-slate-300 text-[#0F1B33] disabled:opacity-40"
            />
            <span className={`font-semibold text-slate-800 ${!includeExercises ? 'opacity-50' : ''}`}>
              Teil 3: Separates Lösungsblatt (01–{sheetCount * 25})
            </span>
          </label>
        </div>

        {/* Optional Teaching Focus */}
        <div>
          <label
            htmlFor="dozenten-custom-notes"
            className="mb-1 block text-xs font-bold text-slate-700"
          >
            Optionaler Unterrichts-Hinweis
          </label>
          <textarea
            id="dozenten-custom-notes"
            rows={2}
            value={customNotes}
            onChange={(e) => onChangeCustomNotes(e.target.value)}
            placeholder="z. B. Fokus auf telc B2 Pflege, besonders viele Alltagsbeispiele..."
            className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-1.5 text-xs text-slate-900 placeholder:text-slate-400 focus:border-[#0F1B33] focus:bg-white focus:outline-none"
          />
        </div>

        {/* Primary Generate CTA */}
        <button
          type="button"
          data-testid="dozenten-generate-btn"
          disabled={!canGenerate}
          onClick={() => onGenerate()}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#C81E1E] px-4 py-3 text-sm font-extrabold text-white shadow-sm transition-colors hover:bg-[#A81818] disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer"
        >
          {isGenerating ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              <span>Kurs &amp; Übungen werden erstellt...</span>
            </>
          ) : (
            <>
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              <span>Kurs &amp; Übungen generieren</span>
            </>
          )}
        </button>
      </section>

      {/* GESPEICHERTE KURSE (LOCALSTORAGE + JSON-BACKUP) IN SIDEBAR */}
      <section
        data-testid="dozenten-sidebar-saved-courses"
        className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs space-y-3"
      >
        <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-2.5">
          <div className="flex items-center gap-2 min-w-0">
            <FolderOpen className="h-4 w-4 shrink-0 text-[#0F1B33]" aria-hidden="true" />
            <div className="min-w-0">
              <h3 className="text-xs font-extrabold uppercase tracking-wide text-[#0F1B33]">
                Gespeicherte Kurse ({savedLessons.length})
              </h3>
              <p className="text-[11px] text-slate-500">
                Auto-Save (LocalStorage) &amp; JSON-Backup
              </p>
            </div>
          </div>
        </div>

        {/* JSON-Backup Export & Import */}
        <div className="grid grid-cols-2 gap-1.5">
          <button
            type="button"
            data-testid="dozenten-backup-export-btn"
            disabled={savedLessons.length === 0}
            onClick={onExportBackup}
            className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-[11px] font-bold text-slate-800 transition-colors hover:border-[#0F1B33] hover:bg-slate-50 disabled:opacity-40 whitespace-nowrap cursor-pointer"
          >
            <Download className="h-3.5 w-3.5 text-[#0F1B33]" aria-hidden="true" />
            <span>JSON-Backup</span>
          </button>

          <button
            type="button"
            data-testid="dozenten-backup-import-btn"
            onClick={() => importInputRef.current?.click()}
            className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-[11px] font-bold text-slate-800 transition-colors hover:border-[#0F1B33] hover:bg-slate-50 whitespace-nowrap cursor-pointer"
          >
            <Upload className="h-3.5 w-3.5 text-[#C81E1E]" aria-hidden="true" />
            <span>JSON laden</span>
          </button>

          <input
            ref={importInputRef}
            type="file"
            accept="application/json,.json"
            data-testid="dozenten-backup-file-input"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) {
                onImportBackup(file);
              }
              e.target.value = '';
            }}
          />
        </div>

        {backupStatusMessage && (
          <div className="rounded-lg bg-emerald-50 px-2.5 py-1.5 text-[11px] font-semibold text-emerald-800">
            {backupStatusMessage}
          </div>
        )}

        {savedLessons.length === 0 ? (
          <p className="rounded-lg border border-dashed border-slate-200 bg-slate-50/70 px-3 py-4 text-center text-xs text-slate-500">
            Noch keine Kurse gespeichert. Jeder generierte Kurs erscheint hier automatisch mit
            Datum, Niveau und Thema.
          </p>
        ) : (
          <div className="max-h-[260px] divide-y divide-slate-100 overflow-y-auto pr-0.5">
            {savedLessons.slice(0, 20).map((item) => {
              const isActive = item.id === activeLessonId;
              const sheetCountItem = item.sheets?.length ?? 0;
              return (
                <div
                  key={item.id}
                  className={`flex items-start justify-between gap-2 py-2 px-1.5 rounded-lg transition-colors ${
                    isActive ? 'bg-slate-100' : 'hover:bg-slate-50'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => onLoadSavedLesson(item)}
                    className="min-w-0 flex-1 text-left cursor-pointer"
                  >
                    <div className="flex items-center gap-1.5 text-[10px] font-bold text-slate-500 tabular-nums">
                      <span className="text-[#0F1B33]">{item.level}</span>
                      <span>·</span>
                      <span>
                        {new Date(item.updatedAt || item.createdAt).toLocaleDateString('de-DE')}
                      </span>
                      {sheetCountItem > 0 && (
                        <>
                          <span>·</span>
                          <span>{sheetCountItem} Bl.</span>
                        </>
                      )}
                    </div>
                    <div className="truncate text-xs font-bold text-[#0F1B33]">{item.topic}</div>
                    {item.subtopic && (
                      <div className="truncate text-[10px] text-slate-500">{item.subtopic}</div>
                    )}
                  </button>

                  <div className="flex shrink-0 items-center gap-0.5 pt-0.5">
                    <button
                      type="button"
                      onClick={() => onPrintSavedLesson(item)}
                      title="Übungsblätter drucken"
                      aria-label={`${item.topic} drucken`}
                      className="rounded p-1 text-slate-400 hover:bg-slate-200 hover:text-[#0F1B33] cursor-pointer"
                    >
                      <Printer className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onDeleteSavedLesson(item.id)}
                      title="Kurs löschen"
                      aria-label={`${item.topic} löschen`}
                      className="rounded p-1 text-slate-400 hover:bg-rose-50 hover:text-rose-600 cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* COLLAPSIBLE FULL CURRICULUM BROWSER (KATEGORIE A / B / C) */}
      <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs">
        <button
          type="button"
          data-testid="dozenten-catalog-browser-toggle"
          onClick={() => setShowCatalogBrowser((v) => !v)}
          className="flex w-full items-center justify-between gap-2 bg-slate-50/80 px-4 py-3 text-left transition-colors hover:bg-slate-100 cursor-pointer"
        >
          <div className="flex items-center gap-2 min-w-0">
            <Search className="h-4 w-4 shrink-0 text-[#0F1B33]" aria-hidden="true" />
            <div className="min-w-0">
              <div className="text-xs font-extrabold text-[#0F1B33]">
                Vollständiger DaF-Lehrplan &amp; Verblisten (Kat. A · B · C)
              </div>
              <div className="text-[11px] text-slate-500">
                Themen durchsuchen, nach Niveau filtern oder Verb-Listen öffnen
              </div>
            </div>
          </div>
          {showCatalogBrowser ? (
            <ChevronDown className="h-4 w-4 shrink-0 text-slate-500" aria-hidden="true" />
          ) : (
            <ChevronRight className="h-4 w-4 shrink-0 text-slate-500" aria-hidden="true" />
          )}
        </button>

        {showCatalogBrowser && (
          <div className="border-t border-slate-200">
            {/* Search & Level Filter */}
            <div className="border-b border-slate-200 p-3 space-y-2.5">
              <div className="relative">
                <Search
                  className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  data-testid="dozenten-topic-search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Thema suchen (z. B. Konjunktiv II, Wechselpräpositionen...)"
                  className="w-full rounded-lg border border-slate-300 bg-slate-50 py-1.5 pl-8 pr-3 text-xs text-slate-900 placeholder:text-slate-400 focus:border-[#0F1B33] focus:bg-white focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap items-center gap-1">
                <button
                  type="button"
                  onClick={() => setCatalogLevelFilter('ALL')}
                  className={`rounded-md px-2 py-0.5 text-[11px] font-semibold cursor-pointer ${
                    catalogLevelFilter === 'ALL'
                      ? 'bg-[#0F1B33] text-white'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  Alle
                </button>
                {DOZENTEN_LEVELS.map((lvl) => (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => setCatalogLevelFilter(lvl)}
                    className={`rounded-md px-2 py-0.5 text-[11px] font-semibold cursor-pointer ${
                      catalogLevelFilter === lvl
                        ? 'bg-[#0F1B33] text-white'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {lvl}
                  </button>
                ))}
              </div>
            </div>

            {/* KATEGORIE A */}
            <div className="border-b border-slate-200">
              <button
                type="button"
                data-testid="dozenten-cat-a-toggle"
                onClick={() => setOpenCategories((p) => ({ ...p, A: !p.A }))}
                className="flex w-full items-center justify-between gap-2 bg-slate-50/60 px-3.5 py-2.5 text-left hover:bg-slate-100 cursor-pointer"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <BookOpen className="h-3.5 w-3.5 shrink-0 text-[#0F1B33]" aria-hidden="true" />
                  <span className="text-xs font-bold text-[#0F1B33]">
                    Kategorie A · Grammatik ({totalMatchesA})
                  </span>
                </div>
                {openCategories.A || hasActiveSearch ? (
                  <ChevronDown className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                ) : (
                  <ChevronRight className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                )}
              </button>

              {(openCategories.A || hasActiveSearch) && (
                <div className="max-h-[280px] divide-y divide-slate-100 overflow-y-auto px-2 py-1">
                  {filteredCategoryA.map((group) => {
                    const isOpen = hasActiveSearch || Boolean(openGroupIds[group.id]);
                    return (
                      <div key={group.id} className="py-1">
                        <button
                          type="button"
                          onClick={() => toggleGroup(group.id)}
                          className="flex w-full items-center justify-between rounded-md px-2 py-1.5 text-left text-xs font-bold text-slate-800 hover:bg-slate-50 cursor-pointer"
                        >
                          <span>
                            {group.title}{' '}
                            <span className="font-normal text-slate-400">
                              ({group.topics.length})
                            </span>
                          </span>
                          {isOpen ? (
                            <ChevronDown className="h-3 w-3 text-slate-400" aria-hidden="true" />
                          ) : (
                            <ChevronRight className="h-3 w-3 text-slate-400" aria-hidden="true" />
                          )}
                        </button>
                        {isOpen && (
                          <div className="mt-0.5 space-y-0.5 pl-2">
                            {group.topics.map((topic) => {
                              const active = selectedTopic === topic.label;
                              return (
                                <button
                                  key={topic.id}
                                  type="button"
                                  onClick={() => handlePickTopic(topic)}
                                  className={`flex w-full items-center justify-between gap-2 rounded-md px-2 py-1 text-left text-xs cursor-pointer ${
                                    active
                                      ? 'bg-[#0F1B33] font-semibold text-white'
                                      : 'text-slate-700 hover:bg-slate-100'
                                  }`}
                                >
                                  <span className="truncate">{topic.label}</span>
                                  <span
                                    className={`shrink-0 text-[10px] tabular-nums ${
                                      active ? 'text-[#FBBF24]' : 'text-slate-400'
                                    }`}
                                  >
                                    {topic.recommendedLevels.join('·')}
                                  </span>
                                </button>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* KATEGORIE B */}
            <div className="border-b border-slate-200">
              <button
                type="button"
                data-testid="dozenten-cat-b-toggle"
                onClick={() => setOpenCategories((p) => ({ ...p, B: !p.B }))}
                className="flex w-full items-center justify-between gap-2 bg-slate-50/60 px-3.5 py-2.5 text-left hover:bg-slate-100 cursor-pointer"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <Table2 className="h-3.5 w-3.5 shrink-0 text-[#C81E1E]" aria-hidden="true" />
                  <span className="text-xs font-bold text-[#0F1B33]">
                    Kategorie B · Verb- &amp; Strukturlisten
                  </span>
                </div>
                {openCategories.B ? (
                  <ChevronDown className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                ) : (
                  <ChevronRight className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                )}
              </button>

              {openCategories.B && (
                <div className="grid grid-cols-1 gap-1.5 p-2.5">
                  {VERB_LIST_TABS.map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => onOpenVerbList(tab.id)}
                      className="flex items-center justify-between gap-2 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-left hover:border-[#0F1B33] hover:bg-slate-50 cursor-pointer"
                    >
                      <span className="text-xs font-bold text-slate-900">{tab.title}</span>
                      <span className="shrink-0 text-[11px] font-semibold text-[#C81E1E]">
                        Öffnen →
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* KATEGORIE C */}
            <div>
              <button
                type="button"
                data-testid="dozenten-cat-c-toggle"
                onClick={() => setOpenCategories((p) => ({ ...p, C: !p.C }))}
                className="flex w-full items-center justify-between gap-2 bg-slate-50/60 px-3.5 py-2.5 text-left hover:bg-slate-100 cursor-pointer"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <Globe className="h-3.5 w-3.5 shrink-0 text-emerald-700" aria-hidden="true" />
                  <span className="text-xs font-bold text-[#0F1B33]">
                    Kategorie C · Alltag &amp; Beruf ({totalMatchesC})
                  </span>
                </div>
                {openCategories.C || hasActiveSearch ? (
                  <ChevronDown className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                ) : (
                  <ChevronRight className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                )}
              </button>

              {(openCategories.C || hasActiveSearch) && (
                <div className="max-h-[240px] divide-y divide-slate-100 overflow-y-auto px-2 py-1">
                  {filteredCategoryC.map((group) => {
                    const isOpen = hasActiveSearch || Boolean(openGroupIds[group.id]);
                    return (
                      <div key={group.id} className="py-1">
                        <button
                          type="button"
                          onClick={() => toggleGroup(group.id)}
                          className="flex w-full items-center justify-between rounded-md px-2 py-1.5 text-left text-xs font-bold text-slate-800 hover:bg-slate-50 cursor-pointer"
                        >
                          <span>
                            {group.title}{' '}
                            <span className="font-normal text-slate-400">
                              ({group.topics.length})
                            </span>
                          </span>
                          {isOpen ? (
                            <ChevronDown className="h-3 w-3 text-slate-400" aria-hidden="true" />
                          ) : (
                            <ChevronRight className="h-3 w-3 text-slate-400" aria-hidden="true" />
                          )}
                        </button>
                        {isOpen && (
                          <div className="mt-0.5 space-y-0.5 pl-2">
                            {group.topics.map((topic) => {
                              const active = selectedTopic === topic.label;
                              return (
                                <button
                                  key={topic.id}
                                  type="button"
                                  onClick={() => handlePickTopic(topic)}
                                  className={`flex w-full items-center justify-between gap-2 rounded-md px-2 py-1 text-left text-xs cursor-pointer ${
                                    active
                                      ? 'bg-[#0F1B33] font-semibold text-white'
                                      : 'text-slate-700 hover:bg-slate-100'
                                  }`}
                                >
                                  <span className="truncate">{topic.label}</span>
                                  <span
                                    className={`shrink-0 text-[10px] tabular-nums ${
                                      active ? 'text-[#FBBF24]' : 'text-slate-400'
                                    }`}
                                  >
                                    {topic.recommendedLevels.join('·')}
                                  </span>
                                </button>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
