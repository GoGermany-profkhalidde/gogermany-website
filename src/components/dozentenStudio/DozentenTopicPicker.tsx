import {
  BookOpen,
  ChevronDown,
  ChevronRight,
  Globe,
  ListChecks,
  Loader2,
  Search,
  Sparkles,
  Table2,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import {
  CATEGORY_A_GRAMMAR_GROUPS,
  CATEGORY_C_PRACTICAL_GROUPS,
  DOZENTEN_EXERCISE_TYPE_META,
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
  DozentenSupportLang,
  DozentenTopicItem,
  DozentenVerbListId,
} from '../../types/dozentenStudio';
import { filterTopicGroups } from '../../utils/dozentenStudioLogic';

interface DozentenTopicPickerProps {
  selectedTopic: string;
  selectedCategoryLabel: string;
  level: DozentenLevel;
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
  onSelectTopic: (topic: string, categoryLabel: string, suggestedLevel?: DozentenLevel) => void;
  onChangeLevel: (level: DozentenLevel) => void;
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
  onGenerate: (requestOverride?: Partial<DozentenGenerateRequest>) => void;
}

export function DozentenTopicPicker({
  selectedTopic,
  selectedCategoryLabel,
  level,
  supportLang,
  includeLesson,
  includeExercises,
  includeSolutions,
  sheetCount,
  exerciseCount: _exerciseCount,
  exerciseMode,
  exerciseTypes,
  customNotes,
  selectedListItems,
  isGenerating,
  onSelectTopic,
  onChangeLevel,
  onChangeSupportLang,
  onChangeIncludeLesson,
  onChangeIncludeExercises,
  onChangeIncludeSolutions,
  onChangeSheetCount,
  onChangeExerciseCount: _onChangeExerciseCount,
  onChangeExerciseMode,
  onToggleExerciseType,
  onChangeCustomNotes,
  onClearListItems,
  onOpenVerbList,
  onGenerate,
}: DozentenTopicPickerProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [catalogLevelFilter, setCatalogLevelFilter] = useState<DozentenLevel | 'ALL'>('ALL');
  const [openCategories, setOpenCategories] = useState<{ A: boolean; B: boolean; C: boolean }>({
    A: true,
    B: false,
    C: false,
  });
  const [openGroupIds, setOpenGroupIds] = useState<Record<string, boolean>>({
    'gram-verben': true,
    'prac-alltag': true,
  });
  const [freeTopicInput, setFreeTopicInput] = useState('');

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

  const handleApplyFreeTopic = () => {
    const cleaned = freeTopicInput.trim();
    if (cleaned.length < 2) return;
    onSelectTopic(cleaned, 'Freies eigenes Thema');
  };

  const canGenerate =
    !isGenerating &&
    selectedTopic.trim().length >= 2 &&
    (includeLesson || includeExercises);

  return (
    <div className="space-y-4">
      {/* Search + Catalog Level Filter */}
      <section className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs">
        <div className="flex flex-col gap-3">
          <div className="relative">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              type="search"
              data-testid="dozenten-topic-search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Thema suchen (z. B. Konjunktiv II, Wechselpräpositionen, Bewerbung...)"
              className="w-full rounded-lg border border-slate-300 bg-slate-50 py-2 pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0F1B33] focus:bg-white focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <span className="mr-1 text-xs font-semibold text-slate-500">Filter Niveau:</span>
            <button
              type="button"
              onClick={() => setCatalogLevelFilter('ALL')}
              className={`rounded-md px-2 py-1 text-xs font-semibold transition-colors cursor-pointer ${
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
                className={`rounded-md px-2 py-1 text-xs font-semibold transition-colors cursor-pointer ${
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
      </section>

      {/* Collapsible Curriculum Categories A / B / C */}
      <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs">
        {/* KATEGORIE A */}
        <div className="border-b border-slate-200">
          <button
            type="button"
            data-testid="dozenten-cat-a-toggle"
            onClick={() => setOpenCategories((p) => ({ ...p, A: !p.A }))}
            className="flex w-full items-center justify-between gap-2 bg-slate-50/80 px-4 py-3 text-left transition-colors hover:bg-slate-100 cursor-pointer"
          >
            <div className="flex items-center gap-2 min-w-0">
              <BookOpen className="h-4 w-4 shrink-0 text-[#0F1B33]" aria-hidden="true" />
              <div className="min-w-0">
                <div className="text-sm font-bold text-[#0F1B33]">
                  Kategorie A · Komplette Deutsche Grammatik
                </div>
                <div className="text-xs text-slate-500">
                  11 Kapitel · {totalMatchesA} Themen
                </div>
              </div>
            </div>
            {openCategories.A || hasActiveSearch ? (
              <ChevronDown className="h-4 w-4 shrink-0 text-slate-500" aria-hidden="true" />
            ) : (
              <ChevronRight className="h-4 w-4 shrink-0 text-slate-500" aria-hidden="true" />
            )}
          </button>

          {(openCategories.A || hasActiveSearch) && (
            <div className="max-h-[360px] divide-y divide-slate-100 overflow-y-auto px-2 py-1.5">
              {filteredCategoryA.length === 0 ? (
                <p className="px-3 py-4 text-xs text-slate-500">
                  Keine Grammatik-Themen für diesen Filter gefunden.
                </p>
              ) : (
                filteredCategoryA.map((group) => {
                  const isOpen = hasActiveSearch || Boolean(openGroupIds[group.id]);
                  return (
                    <div key={group.id} className="py-1">
                      <button
                        type="button"
                        onClick={() => toggleGroup(group.id)}
                        className="flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-left text-xs font-bold text-slate-800 hover:bg-slate-50 cursor-pointer"
                      >
                        <span>
                          {group.title}{' '}
                          <span className="font-normal text-slate-400">
                            ({group.topics.length})
                          </span>
                        </span>
                        {isOpen ? (
                          <ChevronDown className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                        ) : (
                          <ChevronRight className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                        )}
                      </button>

                      {isOpen && (
                        <div className="mt-1 space-y-0.5 pl-2 pr-1 pb-1">
                          {group.topics.map((topic) => {
                            const active = selectedTopic === topic.label;
                            return (
                              <button
                                key={topic.id}
                                type="button"
                                onClick={() => handlePickTopic(topic)}
                                className={`flex w-full items-center justify-between gap-2 rounded-md px-2.5 py-1.5 text-left text-xs transition-colors cursor-pointer ${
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
                })
              )}
            </div>
          )}
        </div>

        {/* KATEGORIE B */}
        <div className="border-b border-slate-200">
          <button
            type="button"
            data-testid="dozenten-cat-b-toggle"
            onClick={() => setOpenCategories((p) => ({ ...p, B: !p.B }))}
            className="flex w-full items-center justify-between gap-2 bg-slate-50/80 px-4 py-3 text-left transition-colors hover:bg-slate-100 cursor-pointer"
          >
            <div className="flex items-center gap-2 min-w-0">
              <Table2 className="h-4 w-4 shrink-0 text-[#C81E1E]" aria-hidden="true" />
              <div className="min-w-0">
                <div className="text-sm font-bold text-[#0F1B33]">
                  Kategorie B · Verb- &amp; Strukturlisten
                </div>
                <div className="text-xs text-slate-500">
                  4 interaktive Referenzlisten mit 1-Klick-Übungsgenerator
                </div>
              </div>
            </div>
            {openCategories.B ? (
              <ChevronDown className="h-4 w-4 shrink-0 text-slate-500" aria-hidden="true" />
            ) : (
              <ChevronRight className="h-4 w-4 shrink-0 text-slate-500" aria-hidden="true" />
            )}
          </button>

          {openCategories.B && (
            <div className="grid grid-cols-1 gap-1.5 p-3">
              {VERB_LIST_TABS.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => onOpenVerbList(tab.id)}
                  className="flex items-center justify-between gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-left transition-colors hover:border-[#0F1B33] hover:bg-slate-50 cursor-pointer"
                >
                  <div>
                    <div className="text-xs font-bold text-slate-900">{tab.title}</div>
                    <div className="text-[11px] text-slate-500">{tab.subtitle}</div>
                  </div>
                  <span className="shrink-0 text-xs font-semibold text-[#C81E1E]">Öffnen →</span>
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
            className="flex w-full items-center justify-between gap-2 bg-slate-50/80 px-4 py-3 text-left transition-colors hover:bg-slate-100 cursor-pointer"
          >
            <div className="flex items-center gap-2 min-w-0">
              <Globe className="h-4 w-4 shrink-0 text-emerald-700" aria-hidden="true" />
              <div className="min-w-0">
                <div className="text-sm font-bold text-[#0F1B33]">
                  Kategorie C · Alltag, Beruf, Fertigkeiten &amp; Landeskunde
                </div>
                <div className="text-xs text-slate-500">
                  5 Bereiche · {totalMatchesC} Praxis-Themen
                </div>
              </div>
            </div>
            {openCategories.C || hasActiveSearch ? (
              <ChevronDown className="h-4 w-4 shrink-0 text-slate-500" aria-hidden="true" />
            ) : (
              <ChevronRight className="h-4 w-4 shrink-0 text-slate-500" aria-hidden="true" />
            )}
          </button>

          {(openCategories.C || hasActiveSearch) && (
            <div className="max-h-[300px] divide-y divide-slate-100 overflow-y-auto px-2 py-1.5">
              {filteredCategoryC.length === 0 ? (
                <p className="px-3 py-4 text-xs text-slate-500">
                  Keine Praxis-Themen für diesen Filter gefunden.
                </p>
              ) : (
                filteredCategoryC.map((group) => {
                  const isOpen = hasActiveSearch || Boolean(openGroupIds[group.id]);
                  return (
                    <div key={group.id} className="py-1">
                      <button
                        type="button"
                        onClick={() => toggleGroup(group.id)}
                        className="flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-left text-xs font-bold text-slate-800 hover:bg-slate-50 cursor-pointer"
                      >
                        <span>
                          {group.title}{' '}
                          <span className="font-normal text-slate-400">
                            ({group.topics.length})
                          </span>
                        </span>
                        {isOpen ? (
                          <ChevronDown className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                        ) : (
                          <ChevronRight className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                        )}
                      </button>

                      {isOpen && (
                        <div className="mt-1 space-y-0.5 pl-2 pr-1 pb-1">
                          {group.topics.map((topic) => {
                            const active = selectedTopic === topic.label;
                            return (
                              <button
                                key={topic.id}
                                type="button"
                                onClick={() => handlePickTopic(topic)}
                                className={`flex w-full items-center justify-between gap-2 rounded-md px-2.5 py-1.5 text-left text-xs transition-colors cursor-pointer ${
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
                })
              )}
            </div>
          )}
        </div>
      </section>

      {/* Free Custom Topic Input */}
      <section className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs">
        <label
          htmlFor="dozenten-free-topic"
          className="block text-xs font-bold text-[#0F1B33] mb-1.5"
        >
          Freies eigenes Thema eingeben
        </label>
        <div className="flex gap-2">
          <input
            id="dozenten-free-topic"
            type="text"
            data-testid="dozenten-free-topic-input"
            value={freeTopicInput}
            onChange={(e) => setFreeTopicInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                handleApplyFreeTopic();
              }
            }}
            placeholder="z. B. Pflege-Übergabe im Krankenhaus, Mietvertrag verstehen..."
            className="flex-1 rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0F1B33] focus:bg-white focus:outline-none"
          />
          <button
            type="button"
            onClick={handleApplyFreeTopic}
            disabled={freeTopicInput.trim().length < 2}
            className="rounded-lg bg-slate-800 px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#0F1B33] disabled:opacity-40 whitespace-nowrap cursor-pointer"
          >
            Übernehmen
          </button>
        </div>
      </section>

      {/* Generator Settings Panel */}
      <section className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs space-y-4">
        <div className="flex items-start justify-between gap-2 border-b border-slate-100 pb-3">
          <div className="min-w-0">
            <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">
              Ausgewähltes Thema · {selectedCategoryLabel}
            </div>
            <div
              data-testid="dozenten-selected-topic-display"
              className="mt-0.5 text-sm font-extrabold text-[#0F1B33]"
            >
              {selectedTopic || 'Bitte links ein Thema wählen oder eingeben'}
            </div>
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

        {/* CEFR Level for Generation */}
        <div>
          <div className="mb-1.5 text-xs font-bold text-slate-700">GER-Niveau der Lektion</div>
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

        {/* Optional Bilingual Support Language */}
        <div>
          <div className="mb-1.5 text-xs font-bold text-slate-700">
            Zweisprachige Hilfesprache (optional)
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

        {/* Checkboxes for Teil 1, Teil 2, Teil 3 */}
        <div className="space-y-2 border-t border-slate-100 pt-3">
          <div className="flex items-center gap-1.5 text-xs font-bold text-slate-700">
            <ListChecks className="h-3.5 w-3.5 text-[#0F1B33]" aria-hidden="true" />
            <span>Zu generierende Bestandteile</span>
          </div>

          <label className="flex items-start gap-2.5 rounded-lg border border-slate-200 p-2.5 text-xs cursor-pointer hover:bg-slate-50">
            <input
              type="checkbox"
              checked={includeLesson}
              onChange={(e) => onChangeIncludeLesson(e.target.checked)}
              className="mt-0.5 h-4 w-4 rounded border-slate-300 text-[#0F1B33] focus:ring-[#0F1B33]"
            />
            <span>
              <strong className="block text-slate-900">
                Teil 1: Strukturierte Unterrichts-Lektion
              </strong>
              <span className="text-slate-500">
                Regeln, markierte Signalwörter, Tabellen, Merksätze &amp; 6–8 Beispielsätze
              </span>
            </span>
          </label>

          <label className="flex items-start gap-2.5 rounded-lg border border-slate-200 p-2.5 text-xs cursor-pointer hover:bg-slate-50">
            <input
              type="checkbox"
              checked={includeExercises}
              onChange={(e) => onChangeIncludeExercises(e.target.checked)}
              className="mt-0.5 h-4 w-4 rounded border-slate-300 text-[#0F1B33] focus:ring-[#0F1B33]"
            />
            <span>
              <strong className="block text-slate-900">
                Teil 2: Offizielle GoGermany A4-Arbeitsblätter
              </strong>
              <span className="text-slate-500">
                1–4 druckfertige A4-Blätter · exakt 25 Lückentext-Aufgaben pro Blatt
              </span>
            </span>
          </label>

          <label className="flex items-start gap-2.5 rounded-lg border border-slate-200 p-2.5 text-xs cursor-pointer hover:bg-slate-50">
            <input
              type="checkbox"
              checked={includeSolutions}
              disabled={!includeExercises}
              onChange={(e) => onChangeIncludeSolutions(e.target.checked)}
              className="mt-0.5 h-4 w-4 rounded border-slate-300 text-[#0F1B33] focus:ring-[#0F1B33] disabled:opacity-40"
            />
            <span className={!includeExercises ? 'opacity-50' : ''}>
              <strong className="block text-slate-900">
                Teil 3: Separates GoGermany Lösungsblatt
              </strong>
              <span className="text-slate-500">
                Kompakter Lösungsschlüssel (01–100) nach Blättern · im Druck ein-/ausblendbar
              </span>
            </span>
          </label>
        </div>

        {/* Sheet Count & Exercise Options */}
        {includeExercises && (
          <div className="space-y-3 rounded-lg bg-slate-50 p-3 border border-slate-200/80">
            <div>
              <div className="mb-1.5 flex items-center justify-between text-xs font-bold text-slate-700">
                <span>Anzahl der A4-Blätter</span>
                <span className="text-[11px] font-semibold text-slate-500 tabular-nums">
                  je 25 Aufgaben · {sheetCount * 25} gesamt
                </span>
              </div>
              <div className="grid grid-cols-2 gap-1.5">
                {DOZENTEN_SHEET_COUNTS.map((opt) => (
                  <button
                    key={opt.sheets}
                    type="button"
                    data-testid={`dozenten-sheet-count-${opt.sheets}`}
                    onClick={() => onChangeSheetCount(opt.sheets)}
                    className={`rounded-md px-2.5 py-2 text-left transition-colors cursor-pointer ${
                      sheetCount === opt.sheets
                        ? 'bg-[#0F1B33] text-white'
                        : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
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

            <div>
              <div className="mb-1.5 flex items-center justify-between text-xs font-bold text-slate-700">
                <span>Aufgabentypen</span>
                <div className="inline-flex rounded-md border border-slate-200 bg-white p-0.5">
                  <button
                    type="button"
                    onClick={() => onChangeExerciseMode('mixed')}
                    className={`rounded px-2 py-0.5 text-[11px] font-semibold cursor-pointer ${
                      exerciseMode === 'mixed'
                        ? 'bg-[#0F1B33] text-white'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Gemischt
                  </button>
                  <button
                    type="button"
                    onClick={() => onChangeExerciseMode('selected')}
                    className={`rounded px-2 py-0.5 text-[11px] font-semibold cursor-pointer ${
                      exerciseMode === 'selected'
                        ? 'bg-[#0F1B33] text-white'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Gezielt wählen
                  </button>
                </div>
              </div>

              {exerciseMode === 'selected' && (
                <div className="grid grid-cols-1 gap-1.5 pt-1">
                  {DOZENTEN_EXERCISE_TYPE_META.map((meta) => {
                    const checked = exerciseTypes.includes(meta.id);
                    return (
                      <label
                        key={meta.id}
                        className="flex items-center gap-2 rounded-md border border-slate-200 bg-white px-2.5 py-1.5 text-xs cursor-pointer hover:bg-slate-50"
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => onToggleExerciseType(meta.id)}
                          className="h-3.5 w-3.5 rounded border-slate-300 text-[#0F1B33]"
                        />
                        <span className="font-semibold text-slate-800">{meta.label}</span>
                      </label>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Optional Teaching Focus */}
        <div>
          <label
            htmlFor="dozenten-custom-notes"
            className="block text-xs font-bold text-slate-700 mb-1"
          >
            Optionaler Unterrichts-Fokus / Hinweis
          </label>
          <textarea
            id="dozenten-custom-notes"
            rows={2}
            value={customNotes}
            onChange={(e) => onChangeCustomNotes(e.target.value)}
            placeholder="z. B. Fokus auf telc B2 Pflege, besonders viele Alltagsdialoge..."
            className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-xs text-slate-900 placeholder:text-slate-400 focus:border-[#0F1B33] focus:bg-white focus:outline-none"
          />
        </div>

        {/* Generate Button */}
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
              <span>Lektion &amp; Übungen werden erstellt...</span>
            </>
          ) : (
            <>
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              <span>Lektion &amp; Übungen generieren</span>
            </>
          )}
        </button>
      </section>
    </div>
  );
}
