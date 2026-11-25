import { useEffect, useMemo, useState } from 'react';
import {
  Bookmark,
  BookPlus,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  Layers,
  List,
  RotateCw,
  Search,
  Sparkles,
  Star,
  Volume2,
} from 'lucide-react';
import { VOCAB_THEMES } from '../../data/learningCenter/vocabData';
import type {
  BilingualDisplayMode,
  CustomVocabList,
  LearningCenterLevel,
  VocabThemeId,
} from '../../types/learningCenter';
import { ALL_VOCAB_ENTRIES } from '../../utils/learningCenterQuiz';
import {
  checkArticleChoice,
  filterNounEntriesForArticleTrainer,
} from '../../utils/learningProEngine';
import { CustomVocabListsPanel } from './CustomVocabListsPanel';
import { speakGermanText } from './LearningCenterSpeech';

interface VocabLibraryViewProps {
  mode?: 'wortschatz' | 'woerterbuch';
  level: LearningCenterLevel;
  displayMode: BilingualDisplayMode;
  learnedWordIds: string[];
  reviewWordIds: string[];
  favoriteIds: string[];
  customVocabLists?: CustomVocabList[];
  onToggleLearned: (wordId: string) => void;
  onToggleReview: (wordId: string) => void;
  onToggleFavorite: (wordId: string) => void;
  onUpdateCustomVocabLists?: (lists: CustomVocabList[]) => void;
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
  customVocabLists = [],
  onToggleLearned,
  onToggleReview,
  onToggleFavorite,
  onUpdateCustomVocabLists,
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
  const [viewMode, setViewMode] = useState<'list' | 'flashcards' | 'articles' | 'custom'>('list');
  const [flashIdx, setFlashIdx] = useState(0);
  const [flashFlipped, setFlashFlipped] = useState(false);
  const [articleIdx, setArticleIdx] = useState(0);
  const [articlePicked, setArticlePicked] = useState<'der' | 'die' | 'das' | null>(null);
  const [articleStats, setArticleStats] = useState({ correct: 0, total: 0, streak: 0 });

  useEffect(() => {
    setIncludeAllLevelsForTheme(mode === 'woerterbuch');
    setSelectedLetter('ALLE');
    if (mode === 'woerterbuch') {
      setViewMode('list');
    }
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

  const nounEntries = useMemo(
    () => filterNounEntriesForArticleTrainer(filteredEntries.length > 0 ? filteredEntries : levelEntries),
    [filteredEntries, levelEntries]
  );

  const currentFlashCard =
    filteredEntries.length > 0 ? filteredEntries[flashIdx % filteredEntries.length] : null;
  const currentArticleNoun =
    nounEntries.length > 0 ? nounEntries[articleIdx % nounEntries.length] : null;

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
            <p className="text-xs text-slate-600 mt-0.5 tabular-nums">
              {isDictionary
                ? 'Suche auf Deutsch, Hocharabisch oder marokkanischer Darija · mit Artikel, Plural, Beispielsatz & Audio'
                : `${levelLearnedCount} von ${levelTotalCount} Wörtern auf ${level} gelernt · ${ALL_VOCAB_ENTRIES.length} Einträge gesamt (A1–C2)`}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {/* Interactive Mode Switcher: Wortliste | Karteikarten | Artikel-Trainer | Eigene Listen */}
            <div
              role="tablist"
              aria-label="Wortschatz-Ansichtsmodus"
              className="flex flex-wrap items-center gap-0.5 rounded-lg border border-slate-200 bg-slate-50 p-0.5 max-w-full"
            >
              {(
                [
                  { id: 'list', label: 'Wortliste', icon: List },
                  { id: 'flashcards', label: 'Karteikarten', icon: Layers },
                  { id: 'articles', label: 'der/die/das', icon: Sparkles },
                  ...(onUpdateCustomVocabLists
                    ? ([{ id: 'custom', label: `Eigene Listen (${customVocabLists.length})`, icon: BookPlus }] as const)
                    : []),
                ] as const
              ).map((tab) => {
                const Icon = tab.icon;
                const active = viewMode === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    data-testid={`vocab-mode-${tab.id}`}
                    onClick={() => {
                      setViewMode(tab.id);
                      setFlashFlipped(false);
                      setArticlePicked(null);
                    }}
                    className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1.5 text-xs font-bold transition whitespace-nowrap cursor-pointer ${
                      active
                        ? 'bg-[#0B1426] text-white'
                        : 'text-slate-700 hover:text-[#0B1426]'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={onStartVocabQuiz}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#C81E1E]/25 bg-[#C81E1E]/5 px-3 py-1.5 text-xs font-semibold text-[#C81E1E] hover:bg-[#C81E1E] hover:text-white transition whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ClipboardCheck className="h-3.5 w-3.5" />
              <span>Wortschatztest {level}</span>
            </button>
          </div>
        </div>

        {/* Search + Theme Select + Status Filter (hidden in custom lists mode) */}
        {viewMode !== 'custom' && (
        <>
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
              <option value="alle">Alle {VOCAB_THEMES.length} Themenbereiche</option>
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
        </>
        )}
      </section>

      {/* MODE 4: PERSONAL CUSTOM VOCABULARY LISTS */}
      {viewMode === 'custom' && onUpdateCustomVocabLists && (
        <CustomVocabListsPanel
          lists={customVocabLists}
          activeLevel={level}
          displayMode={displayMode}
          onUpdateLists={onUpdateCustomVocabLists}
        />
      )}

      {/* MODE 2: INTERACTIVE FLASHCARDS (KARTEIKARTEN) */}
      {viewMode === 'flashcards' && (
        <section
          data-testid="vocab-flashcards-panel"
          className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7 space-y-5"
        >
          {!currentFlashCard ? (
            <p className="text-sm text-slate-600 text-center py-6">
              Keine Wörter im aktuellen Filter für Karteikarten gefunden.
            </p>
          ) : (
            <>
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
                <span className="font-bold text-[#0B1426] tabular-nums">
                  Karteikarte {(flashIdx % filteredEntries.length) + 1} von {filteredEntries.length} · Niveau {currentFlashCard.level}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    speakGermanText(
                      `${currentFlashCard.article ? `${currentFlashCard.article} ` : ''}${currentFlashCard.word}. ${currentFlashCard.exampleDe}`
                    )
                  }
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-bold text-slate-700 hover:border-[#0B1426] cursor-pointer"
                >
                  <Volume2 className="h-3.5 w-3.5" />
                  <span>Aussprache anhören</span>
                </button>
              </div>

              <button
                type="button"
                data-testid="flashcard-flip-surface"
                onClick={() => setFlashFlipped((f) => !f)}
                className="w-full min-h-56 rounded-2xl border-2 border-slate-200 bg-[#F8FAFC] hover:border-[#0B1426] p-6 sm:p-8 text-center flex flex-col items-center justify-center gap-3 transition cursor-pointer"
              >
                {!flashFlipped ? (
                  <>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                      Vorderseite (Deutsch) · Tippen zum Umdrehen
                    </span>
                    <div className="flex items-baseline justify-center gap-2 flex-wrap">
                      {currentFlashCard.article && (
                        <span
                          className={`rounded border px-2 py-0.5 text-base font-extrabold ${getArticleColor(
                            currentFlashCard.article
                          )}`}
                        >
                          {currentFlashCard.article}
                        </span>
                      )}
                      <span className="text-2xl sm:text-3xl font-extrabold text-[#0B1426]">
                        {currentFlashCard.word}
                      </span>
                    </div>
                    {currentFlashCard.plural && (
                      <span className="text-xs text-slate-500">
                        Plural: {currentFlashCard.plural}
                      </span>
                    )}
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#C81E1E] pt-2">
                      <RotateCw className="h-3.5 w-3.5" />
                      Übersetzung &amp; Beispiel aufdecken
                    </span>
                  </>
                ) : (
                  <>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-700">
                      Rückseite (Bedeutung &amp; Beispiel)
                    </span>
                    <p dir="rtl" lang="ar" className="text-2xl sm:text-3xl font-extrabold text-[#0B1426]">
                      {currentFlashCard.arTranslation}
                    </p>
                    {currentFlashCard.darijaTranslation && (
                      <p dir="rtl" lang="ar" className="text-sm font-bold text-amber-800">
                        بالدارجة: {currentFlashCard.darijaTranslation}
                      </p>
                    )}
                    <div className="max-w-xl space-y-1 pt-2 border-t border-slate-200 w-full">
                      <p className="text-sm font-semibold text-slate-900">
                        {currentFlashCard.exampleDe}
                      </p>
                      <p dir="rtl" lang="ar" className="text-xs text-slate-600">
                        {currentFlashCard.exampleAr}
                      </p>
                    </div>
                  </>
                )}
              </button>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onToggleLearned(currentFlashCard.id)}
                    className={`inline-flex items-center gap-1.5 rounded-xl border px-4 py-2 text-xs font-bold transition cursor-pointer ${
                      learnedWordIds.includes(currentFlashCard.id)
                        ? 'border-emerald-400 bg-emerald-50 text-emerald-900'
                        : 'border-slate-300 bg-white text-slate-700 hover:border-emerald-500'
                    }`}
                  >
                    <CheckCircle2 className="h-4 w-4" />
                    <span>
                      {learnedWordIds.includes(currentFlashCard.id)
                        ? 'Kann ich sicher!'
                        : 'Als gelernt markieren'}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onToggleReview(currentFlashCard.id)}
                    className={`inline-flex items-center gap-1.5 rounded-xl border px-4 py-2 text-xs font-bold transition cursor-pointer ${
                      reviewWordIds.includes(currentFlashCard.id)
                        ? 'border-amber-400 bg-amber-50 text-amber-900'
                        : 'border-slate-300 bg-white text-slate-700 hover:border-amber-500'
                    }`}
                  >
                    <Bookmark className="h-4 w-4" />
                    <span>Später wiederholen</span>
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setFlashFlipped(false);
                      setFlashIdx(
                        (i) => (i - 1 + filteredEntries.length) % filteredEntries.length
                      );
                    }}
                    className="inline-flex items-center gap-1 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
                  >
                    <ChevronLeft className="h-4 w-4" />
                    Zurück
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setFlashFlipped(false);
                      setFlashIdx((i) => (i + 1) % filteredEntries.length);
                    }}
                    className="inline-flex items-center gap-1 rounded-xl bg-[#0B1426] px-4 py-2 text-xs font-bold text-white hover:bg-slate-800 cursor-pointer"
                  >
                    Nächste Karte
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </>
          )}
        </section>
      )}

      {/* MODE 3: DER / DIE / DAS ARTICLE TRAINER */}
      {viewMode === 'articles' && (
        <section
          data-testid="vocab-article-trainer-panel"
          className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7 space-y-5"
        >
          {!currentArticleNoun ? (
            <p className="text-sm text-slate-600 text-center py-6">
              Keine Nomen mit Artikel in diesem Filter gefunden. Aktiviere „Alle Niveaus A1–C2 anzeigen“.
            </p>
          ) : (
            <>
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
                <div>
                  <p className="text-xs font-extrabold uppercase tracking-wider text-[#C81E1E]">
                    Artikel-Schnelltrainer · der / die / das
                  </p>
                  <p className="text-xs text-slate-600 tabular-nums mt-0.5">
                    Nomen {(articleIdx % nounEntries.length) + 1} von {nounEntries.length} · Niveau {currentArticleNoun.level}
                  </p>
                </div>

                <div className="flex items-center gap-4 text-xs font-bold tabular-nums text-slate-700">
                  <span>
                    Treffer:{' '}
                    <strong className="text-emerald-700">
                      {articleStats.correct}/{articleStats.total}
                    </strong>
                  </span>
                  <span>
                    Serie: <strong className="text-[#C81E1E]">{articleStats.streak}</strong>
                  </span>
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 text-center space-y-2">
                <p className="text-xs font-bold text-slate-500">Welcher bestimmte Artikel passt?</p>
                <p className="text-3xl font-extrabold text-[#0B1426]">
                  {articlePicked ? (
                    <span
                      className={`mr-2 rounded border px-2 py-0.5 text-xl ${getArticleColor(
                        currentArticleNoun.article
                      )}`}
                    >
                      {currentArticleNoun.article}
                    </span>
                  ) : (
                    <span className="mr-2 text-slate-300">___</span>
                  )}
                  {currentArticleNoun.word}
                </p>
                {showAr && (
                  <p dir="rtl" lang="ar" className="text-base font-bold text-slate-700">
                    {currentArticleNoun.arTranslation}
                    {currentArticleNoun.darijaTranslation
                      ? ` · ${currentArticleNoun.darijaTranslation}`
                      : ''}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-3 gap-3">
                {(['der', 'die', 'das'] as const).map((art) => {
                  const isRight = currentArticleNoun.article === art;
                  const isChosen = articlePicked === art;
                  let colorCls =
                    art === 'der'
                      ? 'border-blue-200 bg-blue-50/70 text-blue-900 hover:border-blue-500'
                      : art === 'die'
                        ? 'border-rose-200 bg-rose-50/70 text-rose-900 hover:border-rose-500'
                        : 'border-emerald-200 bg-emerald-50/70 text-emerald-900 hover:border-emerald-500';

                  if (articlePicked) {
                    if (isRight) {
                      colorCls = 'border-emerald-600 bg-emerald-600 text-white';
                    } else if (isChosen && !isRight) {
                      colorCls = 'border-rose-600 bg-rose-600 text-white';
                    } else {
                      colorCls = 'border-slate-200 bg-slate-50 text-slate-400';
                    }
                  }

                  return (
                    <button
                      key={art}
                      type="button"
                      disabled={articlePicked !== null}
                      data-testid={`article-btn-${art}`}
                      onClick={() => {
                        if (articlePicked !== null) return;
                        setArticlePicked(art);
                        const ok = checkArticleChoice(currentArticleNoun, art);
                        setArticleStats((prev) => ({
                          correct: prev.correct + (ok ? 1 : 0),
                          total: prev.total + 1,
                          streak: ok ? prev.streak + 1 : 0,
                        }));
                      }}
                      className={`rounded-xl border-2 py-4 text-lg font-extrabold transition cursor-pointer ${colorCls}`}
                    >
                      {art}
                    </button>
                  );
                })}
              </div>

              {articlePicked && (
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 flex flex-wrap items-center justify-between gap-3">
                  <div className="space-y-1">
                    <p className="text-sm font-extrabold text-[#0B1426]">
                      {checkArticleChoice(currentArticleNoun, articlePicked)
                        ? `Richtig! ${currentArticleNoun.article} ${currentArticleNoun.word}`
                        : `Korrekt ist: ${currentArticleNoun.article} ${currentArticleNoun.word}`}
                      {currentArticleNoun.plural ? ` (Plural: ${currentArticleNoun.plural})` : ''}
                    </p>
                    <p className="text-xs text-slate-700">{currentArticleNoun.exampleDe}</p>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        speakGermanText(
                          `${currentArticleNoun.article} ${currentArticleNoun.word}. ${currentArticleNoun.exampleDe}`
                        )
                      }
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-bold text-slate-700 cursor-pointer"
                    >
                      <Volume2 className="h-3.5 w-3.5" />
                      <span>Hören</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setArticlePicked(null);
                        setArticleIdx((i) => (i + 1) % nounEntries.length);
                      }}
                      className="rounded-lg bg-[#0B1426] px-4 py-2 text-xs font-bold text-white hover:bg-slate-800 cursor-pointer"
                    >
                      Nächstes Nomen
                    </button>
                  </div>
                </div>
              )}
            </>
          )}
        </section>
      )}

      {/* MODE 1: Vocab Cards Grid */}
      {viewMode === 'list' && (filteredEntries.length === 0 ? (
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
      ))}
    </div>
  );
}
