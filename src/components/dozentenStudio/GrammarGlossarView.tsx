import { DOZENTEN_GRAMMAR_GLOSSAR } from '../../data/dozentenGrammarData';
import { filterGlossaryEntries } from '../../utils/dozentenGrammarLogic';

interface GrammarGlossarViewProps {
  searchQuery: string;
  showArabic: boolean;
}

export function GrammarGlossarView({
  searchQuery,
  showArabic,
}: GrammarGlossarViewProps) {
  const entries = filterGlossaryEntries(DOZENTEN_GRAMMAR_GLOSSAR, searchQuery);

  return (
    <section
      className="bg-white border border-slate-200 rounded-xl p-5 sm:p-8 shadow-sm"
      data-testid="grammar-glossar-view"
    >
      <div className="border-b-2 border-slate-100 pb-5 mb-6 flex flex-wrap items-end justify-between gap-3">
        <div>
          <span className="inline-block text-xs font-extrabold uppercase tracking-wider text-red-700 bg-red-50 border border-red-200 px-2.5 py-0.5 rounded mb-2">
            Fachbegriffe A–Z
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mb-1.5">
            Grammatik-Glossar (Deutsch / Arabisch)
          </h1>
          <p className="text-sm sm:text-base text-slate-600">
            Die 20 wichtigsten grammatischen Fachbegriffe klar und kompakt erklärt.
          </p>
        </div>
        <span className="text-xs font-bold text-slate-500 tabular-nums">
          {entries.length} von {DOZENTEN_GRAMMAR_GLOSSAR.length} Begriffen
        </span>
      </div>

      {entries.length === 0 ? (
        <div className="rounded-lg border border-slate-200 bg-slate-50 p-6 text-center text-sm text-slate-600">
          Kein Glossareintrag für „{searchQuery}“ gefunden.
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
