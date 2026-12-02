import { CheckSquare, Search, Sparkles, Square, Volume2 } from 'lucide-react';
import { useMemo, useState } from 'react';
import { DOZENTEN_LEVELS } from '../../data/dozentenStudioCatalog';
import {
  ADJ_PREP_LIST,
  STRONG_VERBS_LIST,
  VERB_CASE_LIST,
  VERB_LIST_TABS,
  VERB_PREP_LIST,
} from '../../data/dozentenStudioLists';
import type {
  DozentenLevel,
  DozentenSupportLang,
  DozentenVerbListId,
} from '../../types/dozentenStudio';
import { filterReferenceEntries } from '../../utils/dozentenStudioLogic';

interface DozentenVerbListsPanelProps {
  activeListId: DozentenVerbListId;
  supportLang: DozentenSupportLang;
  onChangeListId: (id: DozentenVerbListId) => void;
  onChangeSupportLang: (lang: DozentenSupportLang) => void;
  onGenerateFromList: (payload: {
    topic: string;
    categoryLabel: string;
    items: string[];
    level?: DozentenLevel;
  }) => void;
}

const CASE_FILTERS = [
  'ALL',
  'Nominativ',
  'Akkusativ',
  'Dativ',
  'Dativ + Akkusativ',
  'Genitiv',
] as const;

export function DozentenVerbListsPanel({
  activeListId,
  supportLang,
  onChangeListId,
  onChangeSupportLang,
  onGenerateFromList,
}: DozentenVerbListsPanelProps) {
  const [search, setSearch] = useState('');
  const [levelFilter, setLevelFilter] = useState<DozentenLevel | 'ALL'>('ALL');
  const [caseFilter, setCaseFilter] = useState<(typeof CASE_FILTERS)[number]>('ALL');
  const [selectedIds, setSelectedIds] = useState<Record<string, boolean>>({});

  const speakGerman = (text: string) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'de-DE';
    u.rate = 0.94;
    window.speechSynthesis.speak(u);
  };

  const filteredStrong = useMemo(
    () =>
      filterReferenceEntries(
        STRONG_VERBS_LIST,
        search,
        levelFilter,
        (e) =>
          `${e.infinitiv} ${e.praesens3} ${e.praeteritum} ${e.perfekt} ${e.bedeutungDe} ${e.bedeutungAr} ${e.bedeutungFr}`
      ),
    [search, levelFilter]
  );

  const filteredCase = useMemo(() => {
    const base = filterReferenceEntries(
      VERB_CASE_LIST,
      search,
      levelFilter,
      (e) => `${e.verb} ${e.kasus} ${e.beispiel} ${e.bedeutungAr} ${e.bedeutungFr}`
    );
    return caseFilter === 'ALL' ? base : base.filter((e) => e.kasus === caseFilter);
  }, [search, levelFilter, caseFilter]);

  const filteredVerbPrep = useMemo(
    () =>
      filterReferenceEntries(
        VERB_PREP_LIST,
        search,
        levelFilter,
        (e) =>
          `${e.verb} ${e.praeposition} ${e.kasus} ${e.fragewortSache} ${e.fragewortPerson} ${e.beispiel} ${e.bedeutungAr} ${e.bedeutungFr}`
      ),
    [search, levelFilter]
  );

  const filteredAdjPrep = useMemo(
    () =>
      filterReferenceEntries(
        ADJ_PREP_LIST,
        search,
        levelFilter,
        (e) =>
          `${e.adjektiv} ${e.praeposition} ${e.kasus} ${e.beispiel} ${e.bedeutungAr} ${e.bedeutungFr}`
      ),
    [search, levelFilter]
  );

  const currentVisibleIds = useMemo(() => {
    if (activeListId === 'starke-verben') return filteredStrong.map((e) => e.id);
    if (activeListId === 'kasusergaenzungen') return filteredCase.map((e) => e.id);
    if (activeListId === 'verben-praepositionen') return filteredVerbPrep.map((e) => e.id);
    return filteredAdjPrep.map((e) => e.id);
  }, [activeListId, filteredStrong, filteredCase, filteredVerbPrep, filteredAdjPrep]);

  const selectedVisibleCount = currentVisibleIds.filter((id) => selectedIds[id]).length;

  const toggleRow = (id: string) => {
    setSelectedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const selectAllVisible = () => {
    const next: Record<string, boolean> = { ...selectedIds };
    for (const id of currentVisibleIds.slice(0, 20)) {
      next[id] = true;
    }
    setSelectedIds(next);
  };

  const clearSelection = () => {
    setSelectedIds({});
  };

  const handleGenerate = () => {
    const activeTabMeta = VERB_LIST_TABS.find((t) => t.id === activeListId);
    const chosenLevel = levelFilter === 'ALL' ? undefined : levelFilter;
    let items: string[] = [];

    if (activeListId === 'starke-verben') {
      const picked = filteredStrong.filter((e) => selectedIds[e.id]);
      const source = picked.length > 0 ? picked : filteredStrong.slice(0, 12);
      items = source.map(
        (e) => `${e.infinitiv} (${e.praesens3} · ${e.praeteritum} · ${e.perfekt})`
      );
    } else if (activeListId === 'kasusergaenzungen') {
      const picked = filteredCase.filter((e) => selectedIds[e.id]);
      const source = picked.length > 0 ? picked : filteredCase.slice(0, 12);
      items = source.map((e) => `${e.verb} + ${e.kasus} (z. B. ${e.beispiel})`);
    } else if (activeListId === 'verben-praepositionen') {
      const picked = filteredVerbPrep.filter((e) => selectedIds[e.id]);
      const source = picked.length > 0 ? picked : filteredVerbPrep.slice(0, 12);
      items = source.map(
        (e) =>
          `${e.verb} + ${e.praeposition} (+ ${e.kasus}, Frage: ${e.fragewortSache}/${e.fragewortPerson})`
      );
    } else {
      const picked = filteredAdjPrep.filter((e) => selectedIds[e.id]);
      const source = picked.length > 0 ? picked : filteredAdjPrep.slice(0, 12);
      items = source.map((e) => `${e.adjektiv} + ${e.praeposition} (+ ${e.kasus})`);
    }

    onGenerateFromList({
      topic: `${activeTabMeta?.title || 'Verb- & Strukturliste'}${
        caseFilter !== 'ALL' && activeListId === 'kasusergaenzungen' ? ` (${caseFilter})` : ''
      }`,
      categoryLabel: `Kategorie B · ${activeTabMeta?.shortTitle || 'Strukturliste'}`,
      items,
      level: chosenLevel,
    });
  };

  const meaningText = (ar: string, fr: string, de?: string) => {
    if (supportLang === 'ar') return ar;
    if (supportLang === 'fr') return fr;
    return de || '—';
  };

  return (
    <div className="space-y-4">
      {/* 4 Reference List Tabs */}
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
        {VERB_LIST_TABS.map((tab) => {
          const active = activeListId === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              data-testid={`dozenten-verblist-tab-${tab.id}`}
              onClick={() => {
                onChangeListId(tab.id);
                setSelectedIds({});
              }}
              className={`rounded-xl border p-3.5 text-left transition-colors cursor-pointer ${
                active
                  ? 'border-[#0F1B33] bg-[#0F1B33] text-white'
                  : 'border-slate-200 bg-white text-slate-800 hover:border-slate-300 hover:bg-slate-50'
              }`}
            >
              <div className="text-sm font-bold">{tab.title}</div>
              <div className={`mt-0.5 text-xs ${active ? 'text-slate-300' : 'text-slate-500'}`}>
                {tab.subtitle}
              </div>
            </button>
          );
        })}
      </div>

      {/* Filter & 1-Click Exercise Generator Toolbar */}
      <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs space-y-3">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              type="search"
              data-testid="dozenten-verblist-search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Liste durchsuchen (Verb, Adjektiv, Präposition, Beispiel...)"
              className="w-full rounded-lg border border-slate-300 bg-slate-50 py-2 pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0F1B33] focus:bg-white focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex rounded-lg border border-slate-200 bg-slate-50 p-0.5">
              {(['de', 'ar', 'fr'] as const).map((lng) => (
                <button
                  key={lng}
                  type="button"
                  onClick={() => onChangeSupportLang(lng)}
                  className={`rounded-md px-2.5 py-1 text-xs font-semibold cursor-pointer ${
                    supportLang === lng ? 'bg-[#0F1B33] text-white' : 'text-slate-600'
                  }`}
                >
                  {lng === 'de' ? 'DE' : lng === 'ar' ? 'العربية' : 'FR'}
                </button>
              ))}
            </div>

            <button
              type="button"
              data-testid="dozenten-verblist-generate-btn"
              onClick={handleGenerate}
              disabled={currentVisibleIds.length === 0}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#C81E1E] px-3.5 py-2 text-xs font-extrabold text-white shadow-xs transition-colors hover:bg-[#A81818] disabled:opacity-40 whitespace-nowrap cursor-pointer"
            >
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                {selectedVisibleCount > 0
                  ? `Übungen aus ${selectedVisibleCount} gewählten Einträgen generieren`
                  : 'Aus Liste Übungen generieren'}
              </span>
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-2.5">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-xs font-semibold text-slate-500">Niveau:</span>
            <button
              type="button"
              onClick={() => setLevelFilter('ALL')}
              className={`rounded-md px-2 py-1 text-xs font-semibold cursor-pointer ${
                levelFilter === 'ALL' ? 'bg-[#0F1B33] text-white' : 'bg-slate-100 text-slate-700'
              }`}
            >
              Alle
            </button>
            {DOZENTEN_LEVELS.map((lvl) => (
              <button
                key={lvl}
                type="button"
                onClick={() => setLevelFilter(lvl)}
                className={`rounded-md px-2 py-1 text-xs font-semibold cursor-pointer ${
                  levelFilter === lvl ? 'bg-[#0F1B33] text-white' : 'bg-slate-100 text-slate-700'
                }`}
              >
                {lvl}
              </button>
            ))}

            {activeListId === 'kasusergaenzungen' && (
              <>
                <span className="ml-2 text-xs font-semibold text-slate-500">Kasus:</span>
                {CASE_FILTERS.map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setCaseFilter(c)}
                    className={`rounded-md px-2 py-1 text-xs font-semibold cursor-pointer ${
                      caseFilter === c ? 'bg-[#C81E1E] text-white' : 'bg-slate-100 text-slate-700'
                    }`}
                  >
                    {c === 'ALL' ? 'Alle' : c}
                  </button>
                ))}
              </>
            )}
          </div>

          <div className="flex items-center gap-2 text-xs">
            <span className="text-slate-500 tabular-nums">{currentVisibleIds.length} Einträge</span>
            <button
              type="button"
              onClick={selectAllVisible}
              className="font-semibold text-[#0F1B33] hover:underline cursor-pointer"
            >
              Bis zu 20 auswählen
            </button>
            {selectedVisibleCount > 0 && (
              <button
                type="button"
                onClick={clearSelection}
                className="font-semibold text-slate-500 hover:underline cursor-pointer"
              >
                Leeren
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Reference Table */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs">
        <div className="overflow-x-auto">
          {activeListId === 'starke-verben' && (
            <table className="w-full border-collapse text-left text-xs sm:text-sm">
              <thead>
                <tr className="bg-[#0F1B33] text-white">
                  <th className="w-10 px-3 py-2.5"></th>
                  <th className="px-3 py-2.5 font-bold">Infinitiv</th>
                  <th className="px-3 py-2.5 font-bold">Präsens (er/sie/es)</th>
                  <th className="px-3 py-2.5 font-bold">Präteritum</th>
                  <th className="px-3 py-2.5 font-bold">Perfekt (haben/sein)</th>
                  <th className="px-3 py-2.5 font-bold">
                    Bedeutung ({supportLang.toUpperCase()})
                  </th>
                  <th className="px-3 py-2.5 font-bold">Niveau</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredStrong.map((entry) => {
                  const checked = Boolean(selectedIds[entry.id]);
                  return (
                    <tr
                      key={entry.id}
                      className={checked ? 'bg-amber-50/70' : 'hover:bg-slate-50'}
                    >
                      <td className="px-3 py-2.5">
                        <button
                          type="button"
                          onClick={() => toggleRow(entry.id)}
                          aria-label={`${entry.infinitiv} auswählen`}
                          className="text-slate-500 hover:text-[#0F1B33] cursor-pointer"
                        >
                          {checked ? (
                            <CheckSquare className="h-4 w-4 text-[#0F1B33]" />
                          ) : (
                            <Square className="h-4 w-4" />
                          )}
                        </button>
                      </td>
                      <td className="px-3 py-2.5 font-bold text-[#0F1B33]">
                        <div className="flex items-center gap-1.5">
                          <span>{entry.infinitiv}</span>
                          <button
                            type="button"
                            onClick={() =>
                              speakGerman(
                                `${entry.infinitiv}, ${entry.praesens3}, ${entry.praeteritum}, ${entry.perfekt}`
                              )
                            }
                            aria-label={`${entry.infinitiv} anhören`}
                            className="text-slate-400 hover:text-[#0F1B33] cursor-pointer"
                          >
                            <Volume2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </td>
                      <td className="px-3 py-2.5 text-slate-700">{entry.praesens3}</td>
                      <td className="px-3 py-2.5 font-medium text-slate-800">{entry.praeteritum}</td>
                      <td className="px-3 py-2.5">
                        <span className="font-semibold text-slate-900">{entry.perfekt}</span>
                        <span className="ml-1.5 text-[11px] font-semibold text-slate-400">
                          ({entry.hilfsverb})
                        </span>
                      </td>
                      <td
                        className="px-3 py-2.5 text-slate-700"
                        dir={supportLang === 'ar' ? 'rtl' : 'ltr'}
                      >
                        {meaningText(entry.bedeutungAr, entry.bedeutungFr, entry.bedeutungDe)}
                      </td>
                      <td className="px-3 py-2.5 font-bold text-slate-600 tabular-nums">
                        {entry.level}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}

          {activeListId === 'kasusergaenzungen' && (
            <table className="w-full border-collapse text-left text-xs sm:text-sm">
              <thead>
                <tr className="bg-[#0F1B33] text-white">
                  <th className="w-10 px-3 py-2.5"></th>
                  <th className="px-3 py-2.5 font-bold">Verb</th>
                  <th className="px-3 py-2.5 font-bold">Kasusergänzung</th>
                  <th className="px-3 py-2.5 font-bold">Beispielsatz</th>
                  {supportLang !== 'de' && (
                    <th className="px-3 py-2.5 font-bold">
                      Bedeutung ({supportLang.toUpperCase()})
                    </th>
                  )}
                  <th className="px-3 py-2.5 font-bold">Niveau</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredCase.map((entry) => {
                  const checked = Boolean(selectedIds[entry.id]);
                  return (
                    <tr
                      key={entry.id}
                      className={checked ? 'bg-amber-50/70' : 'hover:bg-slate-50'}
                    >
                      <td className="px-3 py-2.5">
                        <button
                          type="button"
                          onClick={() => toggleRow(entry.id)}
                          aria-label={`${entry.verb} auswählen`}
                          className="text-slate-500 hover:text-[#0F1B33] cursor-pointer"
                        >
                          {checked ? (
                            <CheckSquare className="h-4 w-4 text-[#0F1B33]" />
                          ) : (
                            <Square className="h-4 w-4" />
                          )}
                        </button>
                      </td>
                      <td className="px-3 py-2.5 font-bold text-[#0F1B33]">{entry.verb}</td>
                      <td className="px-3 py-2.5 font-semibold text-[#C81E1E]">{entry.kasus}</td>
                      <td className="px-3 py-2.5 text-slate-800">
                        <div className="flex items-center gap-1.5">
                          <span>{entry.beispiel}</span>
                          <button
                            type="button"
                            onClick={() => speakGerman(entry.beispiel)}
                            aria-label="Beispiel anhören"
                            className="shrink-0 text-slate-400 hover:text-[#0F1B33] cursor-pointer"
                          >
                            <Volume2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </td>
                      {supportLang !== 'de' && (
                        <td
                          className="px-3 py-2.5 text-slate-700"
                          dir={supportLang === 'ar' ? 'rtl' : 'ltr'}
                        >
                          {meaningText(entry.bedeutungAr, entry.bedeutungFr)}
                        </td>
                      )}
                      <td className="px-3 py-2.5 font-bold text-slate-600 tabular-nums">
                        {entry.level}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}

          {activeListId === 'verben-praepositionen' && (
            <table className="w-full border-collapse text-left text-xs sm:text-sm">
              <thead>
                <tr className="bg-[#0F1B33] text-white">
                  <th className="w-10 px-3 py-2.5"></th>
                  <th className="px-3 py-2.5 font-bold">Verb + Präposition</th>
                  <th className="px-3 py-2.5 font-bold">Kasus</th>
                  <th className="px-3 py-2.5 font-bold">Fragewort (Sache / Person)</th>
                  <th className="px-3 py-2.5 font-bold">Beispielsatz</th>
                  {supportLang !== 'de' && (
                    <th className="px-3 py-2.5 font-bold">
                      Bedeutung ({supportLang.toUpperCase()})
                    </th>
                  )}
                  <th className="px-3 py-2.5 font-bold">Niveau</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredVerbPrep.map((entry) => {
                  const checked = Boolean(selectedIds[entry.id]);
                  return (
                    <tr
                      key={entry.id}
                      className={checked ? 'bg-amber-50/70' : 'hover:bg-slate-50'}
                    >
                      <td className="px-3 py-2.5">
                        <button
                          type="button"
                          onClick={() => toggleRow(entry.id)}
                          aria-label={`${entry.verb} auswählen`}
                          className="text-slate-500 hover:text-[#0F1B33] cursor-pointer"
                        >
                          {checked ? (
                            <CheckSquare className="h-4 w-4 text-[#0F1B33]" />
                          ) : (
                            <Square className="h-4 w-4" />
                          )}
                        </button>
                      </td>
                      <td className="px-3 py-2.5 font-bold text-[#0F1B33]">
                        {entry.verb}{' '}
                        <span className="text-[#C81E1E]">{entry.praeposition}</span>
                      </td>
                      <td className="px-3 py-2.5 font-semibold text-slate-700">{entry.kasus}</td>
                      <td className="px-3 py-2.5 text-slate-700">
                        <span className="font-semibold">{entry.fragewortSache}</span>
                        <span className="text-slate-400"> / </span>
                        <span>{entry.fragewortPerson}</span>
                      </td>
                      <td className="px-3 py-2.5 text-slate-800">
                        <div className="flex items-center gap-1.5">
                          <span>{entry.beispiel}</span>
                          <button
                            type="button"
                            onClick={() => speakGerman(entry.beispiel)}
                            aria-label="Beispiel anhören"
                            className="shrink-0 text-slate-400 hover:text-[#0F1B33] cursor-pointer"
                          >
                            <Volume2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </td>
                      {supportLang !== 'de' && (
                        <td
                          className="px-3 py-2.5 text-slate-700"
                          dir={supportLang === 'ar' ? 'rtl' : 'ltr'}
                        >
                          {meaningText(entry.bedeutungAr, entry.bedeutungFr)}
                        </td>
                      )}
                      <td className="px-3 py-2.5 font-bold text-slate-600 tabular-nums">
                        {entry.level}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}

          {activeListId === 'adjektive-praepositionen' && (
            <table className="w-full border-collapse text-left text-xs sm:text-sm">
              <thead>
                <tr className="bg-[#0F1B33] text-white">
                  <th className="w-10 px-3 py-2.5"></th>
                  <th className="px-3 py-2.5 font-bold">Adjektiv + Präposition</th>
                  <th className="px-3 py-2.5 font-bold">Kasus</th>
                  <th className="px-3 py-2.5 font-bold">Beispielsatz</th>
                  {supportLang !== 'de' && (
                    <th className="px-3 py-2.5 font-bold">
                      Bedeutung ({supportLang.toUpperCase()})
                    </th>
                  )}
                  <th className="px-3 py-2.5 font-bold">Niveau</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredAdjPrep.map((entry) => {
                  const checked = Boolean(selectedIds[entry.id]);
                  return (
                    <tr
                      key={entry.id}
                      className={checked ? 'bg-amber-50/70' : 'hover:bg-slate-50'}
                    >
                      <td className="px-3 py-2.5">
                        <button
                          type="button"
                          onClick={() => toggleRow(entry.id)}
                          aria-label={`${entry.adjektiv} auswählen`}
                          className="text-slate-500 hover:text-[#0F1B33] cursor-pointer"
                        >
                          {checked ? (
                            <CheckSquare className="h-4 w-4 text-[#0F1B33]" />
                          ) : (
                            <Square className="h-4 w-4" />
                          )}
                        </button>
                      </td>
                      <td className="px-3 py-2.5 font-bold text-[#0F1B33]">
                        {entry.adjektiv}{' '}
                        <span className="text-[#C81E1E]">{entry.praeposition}</span>
                      </td>
                      <td className="px-3 py-2.5 font-semibold text-slate-700">{entry.kasus}</td>
                      <td className="px-3 py-2.5 text-slate-800">
                        <div className="flex items-center gap-1.5">
                          <span>{entry.beispiel}</span>
                          <button
                            type="button"
                            onClick={() => speakGerman(entry.beispiel)}
                            aria-label="Beispiel anhören"
                            className="shrink-0 text-slate-400 hover:text-[#0F1B33] cursor-pointer"
                          >
                            <Volume2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </td>
                      {supportLang !== 'de' && (
                        <td
                          className="px-3 py-2.5 text-slate-700"
                          dir={supportLang === 'ar' ? 'rtl' : 'ltr'}
                        >
                          {meaningText(entry.bedeutungAr, entry.bedeutungFr)}
                        </td>
                      )}
                      <td className="px-3 py-2.5 font-bold text-slate-600 tabular-nums">
                        {entry.level}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}
