import React, { useMemo, useState } from 'react';
import { BookMarked, Printer, Search } from 'lucide-react';
import { THEMATIC_VOCAB_LISTS } from '../../data/grammarWorksheets/thematicVocabData';
import { ThematicVocabList } from '../../types/grammarWorksheets';

interface ThematicVocabSectionProps {
  onPrintVocabList: (list: ThematicVocabList) => void;
}

export const ThematicVocabSection: React.FC<ThematicVocabSectionProps> = ({
  onPrintVocabList,
}) => {
  const [selectedListId, setSelectedListId] = useState<string>(THEMATIC_VOCAB_LISTS[0].id);
  const [searchQuery, setSearchQuery] = useState('');

  const activeList = useMemo(
    () => THEMATIC_VOCAB_LISTS.find((l) => l.id === selectedListId) ?? THEMATIC_VOCAB_LISTS[0],
    [selectedListId]
  );

  const filteredEntries = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return activeList.entries;
    return activeList.entries.filter(
      (entry) =>
        entry.word.toLowerCase().includes(q) ||
        entry.articleAndPlural.toLowerCase().includes(q) ||
        entry.exampleSentence.toLowerCase().includes(q)
    );
  }, [activeList, searchQuery]);

  return (
    <div className="space-y-6" data-testid="thematic-vocab-section">
      {/* Topic Picker Grid (4 Printable Lists) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {THEMATIC_VOCAB_LISTS.map((list) => {
          const isSelected = list.id === activeList.id;
          return (
            <button
              key={list.id}
              type="button"
              data-testid={`vocab-list-tab-${list.id}`}
              onClick={() => {
                setSelectedListId(list.id);
                setSearchQuery('');
              }}
              className={`rounded-2xl border p-4 text-left cursor-pointer space-y-1.5 ${
                isSelected
                  ? 'border-[#0B1426] bg-[#0B1426] text-white shadow-sm'
                  : 'border-slate-200 bg-white text-[#0B1426] hover:border-slate-300 hover:bg-slate-50'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`text-[11px] font-extrabold ${
                    isSelected ? 'text-amber-300' : 'text-[#C81E1E]'
                  }`}
                >
                  Liste {list.number}
                </span>
                <span
                  className={`rounded-md px-2 py-0.5 text-[10px] font-extrabold ${
                    isSelected ? 'bg-white/15 text-white' : 'bg-slate-100 text-slate-700'
                  }`}
                >
                  {list.levelBadge}
                </span>
              </div>
              <p className="text-sm font-extrabold leading-snug">{list.title}</p>
              <p
                className={`text-xs ${
                  isSelected ? 'text-slate-300' : 'text-slate-500'
                }`}
              >
                {list.entries.length} prüfungsrelevante Vokabeln
              </p>
            </button>
          );
        })}
      </div>

      {/* Active Printable Vocabulary Table */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-5 shadow-xs">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 pb-4">
          <div className="space-y-1 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#C81E1E]">
              <BookMarked className="w-4 h-4" />
              Thematischer Wortschatz · Niveau {activeList.levelBadge}
            </div>
            <h3 className="text-xl font-extrabold text-[#0B1426]">{activeList.title}</h3>
            <p className="text-sm text-slate-600">{activeList.subtitle}</p>
          </div>

          <button
            type="button"
            data-testid={`print-vocab-btn-${activeList.id}`}
            onClick={() => onPrintVocabList(activeList)}
            className="inline-flex items-center gap-2 rounded-xl bg-[#0B1426] px-4 py-2.5 text-xs sm:text-sm font-extrabold text-amber-300 hover:bg-slate-800 transition cursor-pointer shadow-xs"
          >
            <Printer className="w-4 h-4 shrink-0" />
            Vokabelliste drucken (A4)
          </button>
        </div>

        {/* Quick Search Filter */}
        <div className="relative max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Vokabel oder Beispielsatz suchen …"
            aria-label="Vokabeln durchsuchen"
            className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] pl-10 pr-4 py-2 text-sm text-[#0B1426] placeholder:text-slate-400 focus:border-[#0B1426] focus:bg-white focus:outline-none"
          />
        </div>

        <div className="overflow-x-auto rounded-xl border border-slate-200">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-[#0B1426] text-white">
                <th className="px-3.5 py-3 font-extrabold w-10">#</th>
                <th className="px-3.5 py-3 font-extrabold">Deutsch</th>
                <th className="px-3.5 py-3 font-extrabold">Artikel &amp; Plural</th>
                <th className="px-3.5 py-3 font-extrabold">Beispielsatz</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {filteredEntries.map((entry, idx) => (
                <tr
                  key={entry.word}
                  className={idx % 2 === 0 ? 'bg-white' : 'bg-[#F8FAFC]'}
                >
                  <td className="px-3.5 py-3 font-bold text-slate-500 align-top">
                    {idx + 1}
                  </td>
                  <td className="px-3.5 py-3 font-extrabold text-[#0B1426] align-top whitespace-nowrap">
                    {entry.word}
                  </td>
                  <td className="px-3.5 py-3 font-semibold text-sky-900 align-top">
                    {entry.articleAndPlural}
                  </td>
                  <td className="px-3.5 py-3 text-slate-700 align-top leading-relaxed">
                    {entry.exampleSentence}
                  </td>
                </tr>
              ))}
              {filteredEntries.length === 0 && (
                <tr>
                  <td colSpan={4} className="px-4 py-6 text-center text-sm text-slate-500">
                    Keine passende Vokabel gefunden.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};
