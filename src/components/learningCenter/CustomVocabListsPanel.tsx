import { useState } from 'react';
import {
  BookPlus,
  Layers,
  Plus,
  RotateCw,
  Trash2,
  Volume2,
} from 'lucide-react';
import type {
  BilingualDisplayMode,
  CustomVocabList,
  LearningCenterLevel,
} from '../../types/learningCenter';
import {
  addCustomVocabList,
  addWordToCustomList,
  deleteCustomVocabList,
  removeWordFromCustomList,
} from '../../utils/thematicPackageBuilder';
import { speakGermanText } from './LearningCenterSpeech';

interface CustomVocabListsPanelProps {
  lists: CustomVocabList[];
  activeLevel: LearningCenterLevel;
  displayMode: BilingualDisplayMode;
  onUpdateLists: (nextLists: CustomVocabList[]) => void;
}

const LEVEL_OPTIONS: (LearningCenterLevel | 'ALLE')[] = [
  'ALLE',
  'A1',
  'A2',
  'B1',
  'B2',
  'C1',
  'C2',
];

export function CustomVocabListsPanel({
  lists,
  activeLevel,
  displayMode,
  onUpdateLists,
}: CustomVocabListsPanelProps) {
  const [newListName, setNewListName] = useState('');
  const [newListLevel, setNewListLevel] = useState<LearningCenterLevel | 'ALLE'>(activeLevel);
  const [selectedListId, setSelectedListId] = useState<string | null>(lists[0]?.id ?? null);

  // Add word inputs
  const [article, setArticle] = useState<'der' | 'die' | 'das' | ''>('');
  const [word, setWord] = useState('');
  const [arTranslation, setArTranslation] = useState('');
  const [exampleDe, setExampleDe] = useState('');

  // Flashcard mode for active personal list
  const [flashMode, setFlashMode] = useState(false);
  const [flashIdx, setFlashIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const showAr = displayMode === 'both' || displayMode === 'ar';
  const activeList = lists.find((l) => l.id === selectedListId) ?? lists[0] ?? null;

  const handleCreateList = () => {
    if (!newListName.trim()) return;
    const next = addCustomVocabList(lists, newListName, newListLevel);
    onUpdateLists(next);
    setSelectedListId(next[0]?.id ?? null);
    setNewListName('');
  };

  const handleDeleteList = (id: string) => {
    const next = deleteCustomVocabList(lists, id);
    onUpdateLists(next);
    if (selectedListId === id) {
      setSelectedListId(next[0]?.id ?? null);
    }
  };

  const handleAddWord = () => {
    if (!activeList || !word.trim() || !arTranslation.trim()) return;
    const next = addWordToCustomList(lists, activeList.id, {
      article,
      word,
      arTranslation,
      exampleDe,
      level: activeList.level === 'ALLE' ? activeLevel : activeList.level,
    });
    onUpdateLists(next);
    setArticle('');
    setWord('');
    setArTranslation('');
    setExampleDe('');
  };

  const currentFlashWord = activeList?.words[flashIdx] ?? null;

  return (
    <div className="space-y-5">
      {/* Create List Row */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex items-center gap-2">
          <BookPlus className="h-5 w-5 text-red-600" />
          <h3 className="text-base font-bold text-slate-900">
            Eigene Wortschatzlisten erstellen & trainieren
          </h3>
        </div>
        {showAr && (
          <p className="mt-1 text-sm text-slate-600" dir="rtl" lang="ar">
            أنشئ قوائم مفرداتك الخاصة حسب المستوى أو الموضوع وتدرّب عليها بالبطاقات التفاعلية والنطق الصوتي.
          </p>
        )}
        <div className="mt-4 flex flex-col gap-2 sm:flex-row">
          <label htmlFor="custom-list-name" className="sr-only">
            Name der neuen Wortschatzliste
          </label>
          <input
            id="custom-list-name"
            type="text"
            value={newListName}
            onChange={(e) => setNewListName(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleCreateList();
            }}
            placeholder="z. B. Pflege-Wortschatz B2, Prüfung nächste Woche..."
            className="flex-1 rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-slate-900 focus:outline-none"
          />
          <label htmlFor="custom-list-level" className="sr-only">
            Sprachniveau der Liste
          </label>
          <select
            id="custom-list-level"
            value={newListLevel}
            onChange={(e) => setNewListLevel(e.target.value as LearningCenterLevel | 'ALLE')}
            className="rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm font-medium text-slate-900"
          >
            {LEVEL_OPTIONS.map((lvl) => (
              <option key={lvl} value={lvl}>
                {lvl === 'ALLE' ? 'Alle Niveaus' : `Niveau ${lvl}`}
              </option>
            ))}
          </select>
          <button
            type="button"
            disabled={!newListName.trim()}
            onClick={handleCreateList}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:opacity-50"
          >
            <Plus className="h-4 w-4" />
            Liste anlegen
          </button>
        </div>
      </div>

      {lists.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-8 text-center">
          <p className="text-sm font-semibold text-slate-800">
            Noch keine eigene Wortschatzliste angelegt.
          </p>
          <p className="mt-1 text-xs text-slate-600">
            Lege oben deine erste Liste an oder speichere Wörter direkt aus der Themenbibliothek A1–C2.
          </p>
        </div>
      ) : (
        <div className="grid gap-5 lg:grid-cols-[260px_1fr]">
          {/* Sidebar Lists */}
          <div className="space-y-2">
            {lists.map((list) => {
              const selected = activeList?.id === list.id;
              return (
                <div
                  key={list.id}
                  className={`flex items-center justify-between gap-2 rounded-xl border p-3 transition ${
                    selected
                      ? 'border-slate-900 bg-slate-900 text-white'
                      : 'border-slate-200 bg-white text-slate-900 hover:border-slate-300'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedListId(list.id);
                      setFlashMode(false);
                      setFlashIdx(0);
                      setFlipped(false);
                    }}
                    className="flex-1 text-left"
                  >
                    <p className="text-sm font-semibold leading-snug">{list.name}</p>
                    <p
                      className={`mt-0.5 text-xs ${
                        selected ? 'text-slate-300' : 'text-slate-500'
                      }`}
                    >
                      {list.level} · {list.words.length} Wörter
                    </p>
                  </button>
                  <button
                    type="button"
                    aria-label={`Liste ${list.name} löschen`}
                    onClick={() => handleDeleteList(list.id)}
                    className={`rounded-lg p-1.5 transition ${
                      selected
                        ? 'text-slate-300 hover:bg-slate-800 hover:text-white'
                        : 'text-slate-400 hover:bg-rose-50 hover:text-rose-600'
                    }`}
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              );
            })}
          </div>

          {/* Active List Editor & Study */}
          {activeList && (
            <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3">
                <div>
                  <h4 className="text-lg font-bold text-slate-900">{activeList.name}</h4>
                  <p className="text-xs text-slate-500">
                    Niveau {activeList.level} · {activeList.words.length} gespeicherte Einträge
                  </p>
                </div>
                {activeList.words.length > 0 && (
                  <button
                    type="button"
                    onClick={() => {
                      setFlashMode((v) => !v);
                      setFlashIdx(0);
                      setFlipped(false);
                    }}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-100"
                  >
                    <Layers className="h-4 w-4" />
                    {flashMode ? 'Zur Wortliste' : 'Als Lernkarten üben'}
                  </button>
                )}
              </div>

              {/* Add Word Form */}
              {!flashMode && (
                <div className="grid gap-2 rounded-xl border border-slate-200 bg-slate-50 p-3.5 sm:grid-cols-12">
                  <select
                    aria-label="Artikel"
                    value={article}
                    onChange={(e) => setArticle(e.target.value as 'der' | 'die' | 'das' | '')}
                    className="rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-sm sm:col-span-2"
                  >
                    <option value="">kein Art.</option>
                    <option value="der">der</option>
                    <option value="die">die</option>
                    <option value="das">das</option>
                  </select>
                  <input
                    type="text"
                    aria-label="Deutsches Wort"
                    value={word}
                    onChange={(e) => setWord(e.target.value)}
                    placeholder="Deutsches Wort"
                    className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm sm:col-span-4"
                  />
                  <input
                    type="text"
                    aria-label="Arabische Übersetzung"
                    dir="rtl"
                    value={arTranslation}
                    onChange={(e) => setArTranslation(e.target.value)}
                    placeholder="الترجمة بالعربية"
                    className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm sm:col-span-4"
                  />
                  <button
                    type="button"
                    disabled={!word.trim() || !arTranslation.trim()}
                    onClick={handleAddWord}
                    className="inline-flex items-center justify-center gap-1 rounded-lg bg-red-600 px-3 py-2 text-sm font-semibold text-white hover:bg-red-700 disabled:opacity-50 sm:col-span-2"
                  >
                    <Plus className="h-4 w-4" />
                    Neu
                  </button>
                  <input
                    type="text"
                    aria-label="Optionaler Beispielsatz"
                    value={exampleDe}
                    onChange={(e) => setExampleDe(e.target.value)}
                    placeholder="Optionaler Beispielsatz auf Deutsch..."
                    className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm sm:col-span-12"
                  />
                </div>
              )}

              {flashMode && currentFlashWord ? (
                <div className="space-y-4 py-4">
                  <div className="rounded-2xl border border-slate-200 bg-slate-50 p-8 text-center">
                    <p className="text-xs font-semibold text-slate-500">
                      Karte {flashIdx + 1} / {activeList.words.length}
                    </p>
                    <p className="mt-4 text-2xl font-bold text-slate-900">
                      {currentFlashWord.article ? `${currentFlashWord.article} ` : ''}
                      {currentFlashWord.word}
                    </p>
                    <button
                      type="button"
                      onClick={() =>
                        speakGermanText(
                          currentFlashWord.article
                            ? `${currentFlashWord.article} ${currentFlashWord.word}`
                            : currentFlashWord.word
                        )
                      }
                      className="mt-3 inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100"
                    >
                      <Volume2 className="h-3.5 w-3.5" />
                      Anhören
                    </button>

                    {flipped && (
                      <div className="mt-5 border-t border-slate-200 pt-4">
                        <p className="text-xl font-bold text-red-700" dir="rtl" lang="ar">
                          {currentFlashWord.arTranslation}
                        </p>
                        {currentFlashWord.exampleDe && (
                          <p className="mt-2 text-sm text-slate-600">{currentFlashWord.exampleDe}</p>
                        )}
                      </div>
                    )}
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setFlashIdx((prev) =>
                          prev === 0 ? activeList.words.length - 1 : prev - 1
                        );
                        setFlipped(false);
                      }}
                      className="rounded-xl border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                    >
                      Zurück
                    </button>
                    <button
                      type="button"
                      onClick={() => setFlipped((f) => !f)}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800"
                    >
                      <RotateCw className="h-4 w-4" />
                      {flipped ? 'Verbergen' : 'Lösung zeigen'}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setFlashIdx((prev) => (prev + 1) % activeList.words.length);
                        setFlipped(false);
                      }}
                      className="rounded-xl border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                    >
                      Weiter
                    </button>
                  </div>
                </div>
              ) : activeList.words.length === 0 ? (
                <p className="py-6 text-center text-sm text-slate-500">
                  Diese Liste enthält noch keine Wörter. Füge oben dein erstes Wort hinzu!
                </p>
              ) : (
                <div className="divide-y divide-slate-100">
                  {activeList.words.map((w) => {
                    const label = w.article ? `${w.article} ${w.word}` : w.word;
                    return (
                      <div key={w.id} className="flex items-start justify-between gap-3 py-3">
                        <div className="space-y-0.5">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-sm font-bold text-slate-900">{label}</span>
                            <span className="text-sm text-slate-700" dir="rtl" lang="ar">
                              {w.arTranslation}
                            </span>
                          </div>
                          {w.exampleDe && <p className="text-xs text-slate-500">{w.exampleDe}</p>}
                        </div>
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            aria-label={`${label} anhören`}
                            onClick={() => speakGermanText(label)}
                            className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-900"
                          >
                            <Volume2 className="h-4 w-4" />
                          </button>
                          <button
                            type="button"
                            aria-label={`${label} entfernen`}
                            onClick={() =>
                              onUpdateLists(removeWordFromCustomList(lists, activeList.id, w.id))
                            }
                            className="rounded-lg p-1.5 text-slate-400 hover:bg-rose-50 hover:text-rose-600"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
