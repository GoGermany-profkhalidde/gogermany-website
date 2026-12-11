import { useState } from 'react';
import { DOZENTEN_VERB_LISTS } from '../../data/dozentenGrammarData';
import type { VerbListTabKey } from '../../types/dozentenGrammarStudio';
import { filterVerbListRows } from '../../utils/dozentenGrammarLogic';

interface GrammarVerbListsViewProps {
  searchQuery: string;
}

const VERB_TABS: Array<{ key: VerbListTabKey; label: string; count: number; levelBadge: string }> = [
  {
    key: 'starkeVerben',
    label: 'Starke & unregelmäßige Verben',
    count: DOZENTEN_VERB_LISTS.starkeVerben.rows.length,
    levelBadge: DOZENTEN_VERB_LISTS.starkeVerben.levelBadge ?? 'A1–B2',
  },
  {
    key: 'verbenMitPraep',
    label: 'Verben mit Präpositionen',
    count: DOZENTEN_VERB_LISTS.verbenMitPraep.rows.length,
    levelBadge: DOZENTEN_VERB_LISTS.verbenMitPraep.levelBadge ?? 'A2–B2',
  },
  {
    key: 'verbenKasus',
    label: 'Verben mit Dativ / Dativ+Akkusativ',
    count: DOZENTEN_VERB_LISTS.verbenKasus.rows.length,
    levelBadge: DOZENTEN_VERB_LISTS.verbenKasus.levelBadge ?? 'A1–B1',
  },
  {
    key: 'adjektivePraep',
    label: 'Adjektive mit Präpositionen',
    count: DOZENTEN_VERB_LISTS.adjektivePraep.rows.length,
    levelBadge: DOZENTEN_VERB_LISTS.adjektivePraep.levelBadge ?? 'B1–B2',
  },
  {
    key: 'funktionsverbgefuege',
    label: 'Nomen-Verb-Verbindungen / Funktionsverbgefüge',
    count: DOZENTEN_VERB_LISTS.funktionsverbgefuege.rows.length,
    levelBadge: DOZENTEN_VERB_LISTS.funktionsverbgefuege.levelBadge ?? 'B1–C1',
  },
];

export function GrammarVerbListsView({ searchQuery }: GrammarVerbListsViewProps) {
  const [activeSubTab, setActiveSubTab] = useState<VerbListTabKey>('starkeVerben');
  const currentTable = DOZENTEN_VERB_LISTS[activeSubTab];
  const filteredRows = filterVerbListRows(currentTable.rows, searchQuery);

  return (
    <section
      className="bg-white border border-slate-200 rounded-xl p-5 sm:p-8 shadow-sm"
      data-testid="grammar-verblists-view"
    >
      <div className="border-b-2 border-slate-100 pb-5 mb-6">
        <span className="inline-block text-xs font-extrabold uppercase tracking-wider text-red-700 bg-red-50 border border-red-200 px-2.5 py-0.5 rounded mb-2">
          Nachschlagewerk A1–C1 · 5 Tabellen
        </span>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mb-1.5">
          Verblisten, Rektionen &amp; Funktionsverbgefüge
        </h1>
        <p className="text-sm sm:text-base text-slate-600">
          Alle prüfungsrelevanten Verben, Präpositionen, Adjektive und Nomen-Verb-Verbindungen – direkt über das obige Suchfeld filterbar.
        </p>

        {/* 5 Sub-Tabs with Count & Level Badge */}
        <div
          role="tablist"
          aria-label="Verblisten-Kategorien"
          className="flex flex-wrap gap-2 mt-4"
        >
          {VERB_TABS.map((tab) => {
            const isActive = activeSubTab === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveSubTab(tab.key)}
                className={`inline-flex items-center gap-2 px-3 py-2 rounded-lg text-xs sm:text-sm font-bold border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                <span>{tab.label}</span>
                <span
                  className={`px-1.5 py-0.5 rounded text-[10px] font-extrabold ${
                    isActive
                      ? 'bg-red-600 text-white'
                      : 'bg-red-50 text-red-700 border border-red-200'
                  }`}
                >
                  {tab.levelBadge}
                </span>
                <span
                  className={`px-1.5 py-0.5 rounded text-[11px] font-extrabold tabular-nums ${
                    isActive
                      ? 'bg-white/20 text-white'
                      : 'bg-slate-200 text-slate-700'
                  }`}
                >
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-lg font-extrabold text-slate-900">
              {currentTable.title}
            </h2>
            {currentTable.levelBadge && (
              <span className="inline-flex items-center px-2 py-0.5 rounded border border-indigo-200 bg-indigo-50 text-indigo-800 text-xs font-extrabold whitespace-nowrap">
                Niveau {currentTable.levelBadge}
              </span>
            )}
          </div>
          <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
            {currentTable.desc}
          </p>
        </div>
        <span className="text-xs font-bold text-slate-500 tabular-nums">
          {filteredRows.length} von {currentTable.rows.length} Einträgen
        </span>
      </div>

      {filteredRows.length === 0 ? (
        <div className="rounded-lg border border-slate-200 bg-slate-50 p-6 text-center text-sm text-slate-600">
          Keine Einträge für „{searchQuery}“ in dieser Tabelle gefunden.
        </div>
      ) : (
        <div className="overflow-x-auto border border-slate-200 rounded-lg">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-slate-900 text-white">
                {currentTable.headers.map((header, idx) => (
                  <th
                    key={`vh-${idx}`}
                    className="px-3.5 py-2.5 text-xs font-bold uppercase tracking-wider whitespace-nowrap"
                  >
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 bg-white">
              {filteredRows.map((row, rIdx) => (
                <tr
                  key={`vr-${rIdx}`}
                  className={rIdx % 2 === 1 ? 'bg-slate-50/70' : 'bg-white'}
                >
                  {row.map((cell, cIdx) => (
                    <td
                      key={`vc-${rIdx}-${cIdx}`}
                      className={`px-3.5 py-2.5 ${
                        cIdx === 0
                          ? 'font-bold text-slate-900 whitespace-nowrap'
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
      )}
    </section>
  );
}
