import { useMemo, useState } from 'react';
import { DOZENTEN_GRAMMAR_GLOSSAR } from '../../data/dozentenGrammarData';
import {
  filterGlossaryEntries,
  getGlossaryAvailableLetters,
} from '../../utils/dozentenGrammarLogic';

interface GrammarGlossarViewProps {
  searchQuery: string;
  showArabic: boolean;
}

export function GrammarGlossarView({
  searchQuery,
  showArabic,
}: GrammarGlossarViewProps) {
  const [activeLetter, setActiveLetter] = useState<string>('ALLE');

  const availableLetters = useMemo(
    () => getGlossaryAvailableLetters(DOZENTEN_GRAMMAR_GLOSSAR),
    []
  );

  const entries = useMemo(
    () => filterGlossaryEntries(DOZENTEN_GRAMMAR_GLOSSAR, searchQuery, activeLetter),
    [searchQuery, activeLetter]
  );

  return (
    <section
      className="bg-white border border-slate-200 rounded-xl p-5 sm:p-8 shadow-sm"
      data-testid="grammar-glossar-view"
    >
      <div className="border-b-2 border-slate-100 pb-5 mb-6">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <span className="inline-block text-xs font-extrabold uppercase tracking-wider text-red-700 bg-red-50 border border-red-200 px-2.5 py-0.5 rounded mb-2">
              Fachbegriffe A–Z
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mb-1.5">
              Grammatik-Glossar (Deutsch / Arabisch)
            </h1>
            <p className="text-sm sm:text-base text-slate-600">
              Die wichtigsten grammatischen Fachbegriffe klar, alphabetisch filterbar und zweisprachig erklärt.
            </p>
          </div>
          <span className="text-xs font-bold text-slate-500 tabular-nums">
            {entries.length} von {DOZENTEN_GRAMMAR_GLOSSAR.length} Begriffen
          </span>
        </div>

        {/* Alphabetical A–Z Letter Filter Bar */}
        <div
          role="group"
          aria-label="Glossar nach Anfangsbuchstabe filtern"
          className="flex flex-wrap items-center gap-1.5 mt-4"
        >
          <button
            type="button"
            onClick={() => setActiveLetter('ALLE')}
            aria-pressed={activeLetter === 'ALLE'}
            className={`px-2.5 py-1 rounded-md border text-xs font-extrabold transition-colors cursor-pointer ${
              activeLetter === 'ALLE'
                ? 'bg-red-600 border-red-600 text-white'
                : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
            }`}
          >
            Alle
          </button>
          {availableLetters.map((letter) => {
            const active = activeLetter === letter;
            return (
              <button
                key={letter}
                type="button"
                onClick={() => setActiveLetter(letter)}
                aria-pressed={active}
                aria-label={`Buchstabe ${letter}`}
                className={`w-8 h-7 rounded-md border text-xs font-extrabold flex items-center justify-center transition-colors cursor-pointer ${
                  active
                    ? 'bg-slate-900 border-slate-900 text-white'
                    : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-100'
                }`}
              >
                {letter}
              </button>
            );
          })}
        </div>
      </div>

      {entries.length === 0 ? (
        <div className="rounded-lg border border-slate-200 bg-slate-50 p-6 text-center text-sm text-slate-600">
          Kein Glossareintrag für diesen Filter gefunden.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {entries.map((entry) => (
            <div
              key={entry.term}
              className="border border-slate-200 rounded-lg p-4 bg-slate-50/50 hover:border-slate-300 transition-colors"
            >
              <h2 className="text-sm sm:text-base font-extrabold text-slate-900 mb-1">
                {entry.term}
              </h2>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                {entry.defDe}
              </p>
              {showArabic && entry.defAr && (
                <p
                  dir="rtl"
                  lang="ar"
                  className="mt-2 pt-2 border-t border-slate-200 text-xs sm:text-sm text-slate-700 font-medium leading-relaxed"
                >
                  {entry.defAr}
                </p>
              )}
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
