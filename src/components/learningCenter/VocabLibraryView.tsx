import { useEffect, useMemo, useState } from 'react';
import {
  Bookmark,
  CheckCircle2,
  ClipboardCheck,
  Search,
  Star,
  Volume2,
} from 'lucide-react';
import { VOCAB_THEMES } from '../../data/learningCenter/vocabData';
import type {
  BilingualDisplayMode,
  LearningCenterLevel,
  VocabThemeId,
} from '../../types/learningCenter';
import { ALL_VOCAB_ENTRIES } from '../../utils/learningCenterQuiz';
import { speakGermanText } from './LearningCenterSpeech';

interface VocabLibraryViewProps {
  mode?: 'wortschatz' | 'woerterbuch';
  level: LearningCenterLevel;
  displayMode: BilingualDisplayMode;
  learnedWordIds: string[];
  reviewWordIds: string[];
  favoriteIds: string[];
  onToggleLearned: (wordId: string) => void;
  onToggleReview: (wordId: string) => void;
  onToggleFavorite: (wordId: string) => void;
  onStartVocabQuiz: () => void;
}

const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

function getArticleColor(article?: 'der' | 'die' | 'das'): string {
  if (article === 'der') return 'text-blue-700 bg-blue-50 border-blue-200';
  if (article === 'die') return 'text-rose-700 bg-rose-50 border-rose-200';
  if (article === 'das') return 'text-emerald-700 bg-emerald-50 border-emerald-200';
  return 'text-slate-700 bg-slate-100 border-slate-200';
}

function normalizeStartLetter(word: string): string {
  const first = word.trim().charAt(0).toUpperCase();
  if (first === 'Ä') return 'A';
  if (first === 'Ö') return 'O';
  if (first === 'Ü') return 'U';
  return first;
}

export function VocabLibraryView({
  mode = 'wortschatz',
  level,
  displayMode,
  learnedWordIds,
  reviewWordIds,
  favoriteIds,
  onToggleLearned,
  onToggleReview,
  onToggleFavorite,
  onStartVocabQuiz,
}: VocabLibraryViewProps) {
  const [selectedTheme, setSelectedTheme] = useState<VocabThemeId | 'alle'>('alle');
  const [selectedLetter, setSelectedLetter] = useState<string>('ALLE');
  const [statusFilter, setStatusFilter] = useState<'alle' | 'offen' | 'gelernt' | 'wiederholen'>(
    'alle'
  );
  const [search, setSearch] = useState('');
  const [includeAllLevelsForTheme, setIncludeAllLevelsForTheme] = useState(
    mode === 'woerterbuch'
  );

  useEffect(() => {
    setIncludeAllLevelsForTheme(mode === 'woerterbuch');
    setSelectedLetter('ALLE');
  }, [mode]);

  const showDe = displayMode === 'both' || displayMode === 'de';
  const showAr = displayMode === 'both' || displayMode === 'ar';

  const levelEntries = useMemo(
    () =>
      includeAllLevelsForTheme
        ? ALL_VOCAB_ENTRIES
        : ALL_VOCAB_ENTRIES.filter((entry) => entry.level === level),
    [level, includeAllLevelsForTheme]
  );

  const filteredEntries = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = levelEntries.filter((entry) => {
      if (selectedTheme !== 'alle' && entry.theme !== selectedTheme) return false;
      if (selectedLetter !== 'ALLE' && normalizeStartLetter(entry.word) !== selectedLetter) {
        return false;
      }
      if (statusFilter === 'gelernt' && !learnedWordIds.includes(entry.id)) return false;
      if (statusFilter === 'wiederholen' && !reviewWordIds.includes(entry.id)) return false;
      if (statusFilter === 'offen' && learnedWordIds.includes(entry.id)) return false;
      if (!q) return true;
      return (
        entry.word.toLowerCase().includes(q) ||
        entry.arTranslation.toLowerCase().includes(q) ||
        (entry.darijaTranslation ?? '').toLowerCase().includes(q) ||
        entry.exampleDe.toLowerCase().includes(q) ||
        entry.exampleAr.toLowerCase().includes(q) ||
        (entry.synonyms ?? []).some((s) => s.toLowerCase().includes(q))
      );
    });
    if (mode === 'woerterbuch') {
      return [...list].sort((a, b) => a.word.localeCompare(b.word, 'de'));
    }
    return list;
  }, [
    levelEntries,
    selectedTheme,
    selectedLetter,
    statusFilter,
    search,
    learnedWordIds,
    reviewWordIds,
    mode,
  ]);

  const levelLearnedCount = useMemo(
    () =>
      ALL_VOCAB_ENTRIES.filter((v) => v.level === level && learnedWordIds.includes(v.id)).length,
    [level, learnedWordIds]
  );
  const levelTotalCount = useMemo(
    () => ALL_VOCAB_ENTRIES.filter((v) => v.level === level).length,
    [level]
  );

  const isDictionary = mode === 'woerterbuch';

  return (
    <div className="space-y-5" data-testid={isDictionary ? 'woerterbuch-view' : 'wortschatz-view'}>
      {/* Header & Controls */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-bold text-slate-900">
              {isDictionary
                ? `Deutsch-Arabisches Wörterbuch A–Z (${ALL_VOCAB_ENTRIES.length} Einträge · A1–C2)`
                : `Thematische Wortschatzbibliothek · Niveau ${level}`}
            </h2>
            <p className="text-xs text-slate-600 mt-0.5">
              {isDictionary
                ? 'Suche auf Deutsch, Hocharabisch oder marokkanischer Darija · mit Artikel, Plural, Beispielsatz & Audio'
                : `${levelLearnedCount} von ${levelTotalCount} Wörtern auf ${level} gelernt · 18 Themenbereiche (A1–C2)`}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onStartVocabQuiz}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#C81E1E]/25 bg-[#C81E1E]/5 px-3 py-1.5 text-xs font-semibold text-[#C81E1E] hover:bg-[#C81E1E] hover:text-white transition whitespace-nowrap shrink-0"
            >
              <ClipboardCheck className="h-3.5 w-3.5" />
              <span>Wortschatztest {level}</span>
            </button>
          </div>
        </div>

        {/* Search + Theme Select + Status Filter */}
        <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
          <div className="relative md:col-span-5">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Wort auf Deutsch, Arabisch oder Darija suchen..."
              aria-label="Wortschatz durchsuchen"
              className="w-full rounded-lg border border-slate-300 bg-white py-2 pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0B1426] focus:outline-none"
            />
          </div>

          <div className="md:col-span-4">
            <select
              value={selectedTheme}
              onChange={(e) => setSelectedTheme(e.target.value as VocabThemeId | 'alle')}
              aria-label="Wortschatzthema auswählen"
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-[#0B1426] focus:outline-none"
            >
              <option value="alle">Alle 18 Themenbereiche</option>
              {VOCAB_THEMES.map((theme) => {
                const count = levelEntries.filter((e) => e.theme === theme.id).length;
                return (
                  <option key={theme.id} value={theme.id}>
                    {theme.labelDe} ({count})
                  </option>
                );
              })}
            </select>
          </div>

          <div className="md:col-span-3">
            <select
              value={statusFilter}
              onChange={(e) =>
                setStatusFilter(e.target.value as 'alle' | 'offen' | 'gelernt' | 'wiederholen')
              }
              aria-label="Lernstatus filtern"
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-[#0B1426] focus:outline-none"
            >
              <option value="alle">Alle Wörter</option>
              <option value="offen">Noch zu lernen</option>
              <option value="gelernt">Gelernt</option>
              <option value="wiederholen">Zum Wiederholen</option>
            </select>
          </div>
        </div>

        {/* A–Z Alphabet Navigation Bar */}
        <div
          aria-label="Alphabetische A-Z Filterleiste"
          className="flex flex-wrap items-center gap-1 pt-1"
        >
          <button
            type="button"
            onClick={() => setSelectedLetter('ALLE')}
            className={`rounded-md border px-2 py-1 text-[11px] font-bold transition ${
              selectedLetter === 'ALLE'
                ? 'border-[#C81E1E] bg-[#C81E1E] text-white'
                : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
            }`}
          >
            A–Z
          </button>
          {ALPHABET.map((letter) => (
            <button
              key={letter}
              type="button"
              onClick={() => setSelectedLetter(letter)}
              className={`rounded-md border px-2 py-1 text-[11px] font-semibold transition ${
                selectedLetter === letter
                  ? 'border-[#0B1426] bg-[#0B1426] text-white'
                  : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
              }`}
            >
              {letter}
            </button>
          ))}
        </div>

        {/* All 18 Themes Quick Access Bar + All Levels Toggle */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-slate-100">
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => setSelectedTheme('alle')}
              className={`rounded-md border px-2.5 py-1 text-xs font-medium transition ${
                selectedTheme === 'alle'
                  ? 'border-[#0B1426] bg-[#0B1426] text-white'
                  : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
              }`}
            >
              Alle
            </button>
            {VOCAB_THEMES.map((theme) => {
              const active = selectedTheme === theme.id;
              return (
                <button
                  key={theme.id}
                  type="button"
                  onClick={() => setSelectedTheme(theme.id)}
                  className={`rounded-md border px-2.5 py-1 text-xs font-medium transition ${
                    active
                      ? 'border-[#0B1426] bg-[#0B1426] text-white'
                      : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                  }`}
                >
                  {theme.labelDe}
                </button>
              );
            })}
          </div>

          <label className="inline-flex items-center gap-2 text-xs text-slate-600 cursor-pointer shrink-0">
            <input
              type="checkbox"
              checked={includeAllLevelsForTheme}
              onChange={(e) => setIncludeAllLevelsForTheme(e.target.checked)}
              className="rounded border-slate-300 text-[#0B1426]"
            />
            <span>Alle Niveaus A1–C2 anzeigen</span>
          </label>
        </div>
      </section>

      {/* Vocab Cards Grid */}
      {filteredEntries.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center space-y-2">
          <p className="text-sm font-semibold text-slate-800">
            Keine Einträge für diese Filterkombination gefunden.
          </p>
          <p className="text-xs text-slate-600">
            Aktiviere „Alle Niveaus A1–C2 anzeigen“ oder setze Buchstabe/Thema zurück.
          </p>
          <div className="flex flex-wrap justify-center gap-2 pt-2">
            {selectedLetter !== 'ALLE' && (
              <button
                type="button"
                onClick={() => setSelectedLetter('ALLE')}
                className="rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700"
              >
                Buchstabenfilter zurücksetzen
              </button>
            )}
            {!includeAllLevelsForTheme && (
              <button
                type="button"
                onClick={() => setIncludeAllLevelsForTheme(true)}
                className="rounded-lg bg-[#0B1426] px-4 py-2 text-xs font-semibold text-white hover:bg-[#162647]"
              >
                Alle Niveaus (A1–C2) einblenden
              </button>
            )}
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {filteredEntries.map((entry) => {
            const isLearned = learnedWordIds.includes(entry.id);
            const isReview = reviewWordIds.includes(entry.id);
            const isFav = favoriteIds.includes(entry.id);
            const themeMeta = VOCAB_THEMES.find((t) => t.id === entry.theme);
            const fullGerman = entry.article ? `${entry.article} ${entry.word}` : entry.word;

            return (
              <article
                key={entry.id}
                data-testid={`vocab-card-${entry.id}`}
                className={`rounded-2xl border bg-white p-4 sm:p-5 flex flex-col justify-between gap-4 transition ${
                  isLearned ? 'border-emerald-300 bg-emerald-50/20' : 'border-slate-200'
                }`}
              >
                <div className="space-y-3">
                  {/* Top metadata line */}
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                    <span className="truncate">
                      {entry.level} · {entry.partOfSpeech} · {themeMeta?.labelDe}
                    </span>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => onToggleFavorite(entry.id)}
                        aria-label={`${fullGerman} als Favorit markieren`}
                        className={`rounded-md border p-1 transition ${
                          isFav
                            ? 'border-amber-300 bg-amber-50 text-amber-600'
                            : 'border-slate-200 bg-slate-50 text-slate-500 hover:border-amber-400'
                        }`}
                      >
                        <Star className={`h-3.5 w-3.5 ${isFav ? 'fill-amber-500' : ''}`} />
                      </button>
                      <button
                        type="button"
                        onClick={() => speakGermanText(`${fullGerman}. ${entry.exampleDe}`)}
                        aria-label={`Aussprache für ${fullGerman} anhören`}
                        className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-slate-50 px-2 py-1 text-xs font-medium text-slate-700 hover:border-[#0B1426] hover:text-[#0B1426] transition whitespace-nowrap"
                      >
                        <Volume2 className="h-3.5 w-3.5" />
                        <span>Audio</span>
                      </button>
                    </div>
                  </div>

                  {/* German word + Arabic & Darija translation */}
                  <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-slate-100 pb-3">
                    {showDe && (
                      <div dir="ltr" lang="de" className="space-y-1">
                        <div className="flex items-baseline gap-2 flex-wrap">
                          {entry.article && (
                            <span
                              className={`rounded border px-1.5 py-0.5 text-xs font-bold ${getArticleColor(
                                entry.article
                              )}`}
                            >
                              {entry.article}
                            </span>
                          )}
                          <h3 className="text-lg font-bold text-slate-950">{entry.word}</h3>
                        </div>
                        {entry.plural && (
                          <p className="text-xs text-slate-600">Plural: {entry.plural}</p>
                        )}
                      </div>
                    )}
                    {showAr && (
                      <div dir="rtl" lang="ar" className="text-right space-y-0.5">
                        <p className="text-lg font-bold text-[#0B1426] leading-snug">
                          {entry.arTranslation}
                        </p>
                        {entry.darijaTranslation && (
                          <p className="text-xs font-medium text-amber-800">
                            بالدارجة: {entry.darijaTranslation}
                          </p>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Example DE + AR */}
                  <div className="space-y-1.5">
                    {showDe && (
                      <p dir="ltr" lang="de" className="text-sm text-slate-800 leading-relaxed">
                        {entry.exampleDe}
                      </p>
                    )}
                    {showAr && (
                      <p dir="rtl" lang="ar" className="text-sm text-slate-600 leading-relaxed">
                        {entry.exampleAr}
                      </p>
                    )}
                  </div>

                  {/* Synonyms & Antonyms */}
                  {((entry.synonyms && entry.synonyms.length > 0) ||
                    (entry.antonyms && entry.antonyms.length > 0)) && (
                    <div
                      dir="ltr"
                      lang="de"
                      className="text-xs text-slate-600 flex flex-wrap gap-x-4 gap-y-1 pt-1"
                    >
                      {entry.synonyms && entry.synonyms.length > 0 && (
                        <span>
                          <strong className="text-slate-800">Synonyme:</strong>{' '}
                          {entry.synonyms.join(', ')}
                        </span>
                      )}
                      {entry.antonyms && entry.antonyms.length > 0 && (
                        <span>
                          <strong className="text-slate-800">Antonyme:</strong>{' '}
                          {entry.antonyms.join(', ')}
                        </span>
                      )}
                    </div>
                  )}
                </div>

                {/* Actions */}
                <div className="flex items-center justify-between gap-2 pt-3 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => onToggleLearned(entry.id)}
                    className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                      isLearned
                        ? 'border-emerald-300 bg-emerald-50 text-emerald-800'
                        : 'border-slate-200 bg-white text-slate-700 hover:border-emerald-400 hover:text-emerald-800'
                    }`}
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    <span>{isLearned ? 'Gelernt' : 'Als gelernt markieren'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onToggleReview(entry.id)}
                    className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                      isReview
                        ? 'border-amber-300 bg-amber-50 text-amber-900'
                        : 'border-slate-200 bg-white text-slate-700 hover:border-amber-400 hover:text-amber-800'
                    }`}
                  >
                    <Bookmark className="h-3.5 w-3.5" />
                    <span>{isReview ? 'Auf Merkliste' : 'Wiederholen'}</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
