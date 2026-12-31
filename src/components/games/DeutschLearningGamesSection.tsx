import {
  ArrowLeftRight,
  ArrowRight,
  BookA,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  FileText,
  Headphones,
  HeartPulse,
  Image as ImageIcon,
  Layers,
  Link2,
  MessageSquareQuote,
  Puzzle,
  RotateCcw,
  Shuffle,
  Sparkles,
  Tag,
  Upload,
  Volume2,
  X,
  XCircle,
} from 'lucide-react';
import { type ChangeEvent, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  getCachedLevelIndex,
  getCustomGameCounts,
  getInitialGameCounts,
  importCustomEntriesForGame,
  loadAllGameCounts,
  loadGameDataset,
  resetCustomEntriesForGame,
} from '../../data/games/registry';
import type {
  AnyGameEntry,
  DeutschGameId,
  DynamicGameMode,
  GameCefrLevel,
  GeneratedArtikelQuestion,
  GeneratedMemoryPair,
  GeneratedQuizQuestion,
  GeneratedSatzbauQuestion,
  SatzbauEntry,
} from '../../data/games/types';
import type { UserProfile } from '../../types/account';
import type { ExerciseProgress } from '../../types/exam';
import {
  checkSatzbauAnswer,
  DYNAMIC_MODE_LABELS,
  generateDynamicArtikelRound,
  generateDynamicMemoryRound,
  generateDynamicQuizRound,
  generateDynamicSatzbauRound,
  getAvailableLevels,
} from '../../utils/deutschGameEngine';
import { getCsvTemplateHint } from '../../utils/deutschGamesImportLogic';
import {
  buildDeutschGamesCatalog,
  computeDeutschGamesMetricsMap,
  formatGameNumber,
  loadLocalDeutschGamesProgress,
  PASTEL_CARD_THEMES,
  recordDeutschGameAnswer,
  saveLocalDeutschGamesProgress,
  type DeutschGameCardSpec,
  type DeutschGamesProgressStore,
} from '../../utils/deutschGamesLogic';
import { syncFirestoreUserProgress } from '../../utils/firebaseUserService';
import { ExercisePreviewImage } from '../shared/ExercisePreviewImage';
import { PictureWordIllustration } from './PictureWordIllustration';

interface DeutschLearningGamesSectionProps {
  currentUser?: UserProfile | null;
  hideTopBorder?: boolean;
}

const DEFAULT_ROUND_SIZE = 10;

function renderGameIcon(gameId: DeutschGameId) {
  switch (gameId) {
    case 'wortschatz':
      return <BookA className="h-5 w-5" aria-hidden="true" />;
    case 'artikel':
      return <Tag className="h-5 w-5" aria-hidden="true" />;
    case 'verben-praepositionen':
      return <Link2 className="h-5 w-5" aria-hidden="true" />;
    case 'synonyme':
      return <Sparkles className="h-5 w-5" aria-hidden="true" />;
    case 'antonyme':
      return <ArrowLeftRight className="h-5 w-5" aria-hidden="true" />;
    case 'satzbau':
      return <Puzzle className="h-5 w-5" aria-hidden="true" />;
    case 'paraphrase-memory':
      return <Layers className="h-5 w-5" aria-hidden="true" />;
    case 'hoerverstehen':
      return <Headphones className="h-5 w-5" aria-hidden="true" />;
    case 'woerter-bilder':
      return <ImageIcon className="h-5 w-5" aria-hidden="true" />;
    case 'redewendungen':
      return <MessageSquareQuote className="h-5 w-5" aria-hidden="true" />;
    case 'pflege-ausbildung':
      return <HeartPulse className="h-5 w-5" aria-hidden="true" />;
  }
}

export function DeutschLearningGamesSection({
  currentUser = null,
  hideTopBorder = false,
}: DeutschLearningGamesSectionProps) {
  const [localStore, setLocalStore] = useState<DeutschGamesProgressStore>(() =>
    loadLocalDeutschGamesProgress()
  );
  const [liveCounts, setLiveCounts] = useState<Record<DeutschGameId, number>>(() =>
    getInitialGameCounts()
  );
  const [customCounts, setCustomCounts] = useState<Record<DeutschGameId, number>>(() =>
    getCustomGameCounts()
  );

  // Local JSON/CSV list importer state (100% offline, instant tile counter refresh)
  const [showImportPanel, setShowImportPanel] = useState(false);
  const [importTarget, setImportTarget] = useState<DeutschGameId>('synonyme');
  const [importText, setImportText] = useState('');
  const [importFeedback, setImportFeedback] = useState<{
    tone: 'success' | 'info';
    text: string;
  } | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Active game & lazy-loaded dataset state (always paired with its gameId to prevent cross-game race conditions)
  const [activeGameId, setActiveGameId] = useState<DeutschGameId | null>(null);
  const [activeDataset, setActiveDataset] = useState<{
    gameId: DeutschGameId;
    entries: AnyGameEntry[];
  } | null>(null);
  const [isLoadingDataset, setIsLoadingDataset] = useState(false);

  const activeEntries = useMemo(
    () => (activeGameId && activeDataset?.gameId === activeGameId ? activeDataset.entries : []),
    [activeGameId, activeDataset]
  );

  // Dynamic mode, CEFR level filter & round seed
  const [activeMode, setActiveMode] = useState<DynamicGameMode>('quiz');
  const [levelFilter, setLevelFilter] = useState<GameCefrLevel | 'ALL'>('ALL');
  const [roundNonce, setRoundNonce] = useState(0);
  const [itemIndex, setItemIndex] = useState(0);

  // Generated rounds (only 10 items / 4 pairs in React state even for 5,000+ entries!)
  const [quizRound, setQuizRound] = useState<GeneratedQuizQuestion[]>([]);
  const [artikelRound, setArtikelRound] = useState<GeneratedArtikelQuestion[]>([]);
  const [satzbauRound, setSatzbauRound] = useState<GeneratedSatzbauQuestion[]>([]);
  const [memoryRound, setMemoryRound] = useState<{
    pairs: GeneratedMemoryPair[];
    rightOptions: GeneratedMemoryPair[];
  }>({ pairs: [], rightOptions: [] });

  // Interactive question state
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [selectedArticle, setSelectedArticle] = useState<'der' | 'die' | 'das' | null>(null);
  const [pickedTokenIndices, setPickedTokenIndices] = useState<number[]>([]);
  const [satzbauChecked, setSatzbauChecked] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const [selectedLeftId, setSelectedLeftId] = useState<string | null>(null);
  const [matchedPairIds, setMatchedPairIds] = useState<string[]>([]);
  const [wrongPairFlash, setWrongPairFlash] = useState<string | null>(null);
  const [showTranscript, setShowTranscript] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);

  const stageRef = useRef<HTMLDivElement | null>(null);

  // Hydrate exact live counts from local base + imported pools after initial paint
  useEffect(() => {
    let cancelled = false;
    void loadAllGameCounts().then((counts) => {
      if (!cancelled) {
        setLiveCounts(counts);
        setCustomCounts(getCustomGameCounts());
      }
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const catalog = useMemo(() => buildDeutschGamesCatalog(liveCounts), [liveCounts]);

  const userProgressMap =
    currentUser && 'progressMap' in currentUser
      ? ((currentUser as { progressMap?: Record<string, ExerciseProgress> }).progressMap ?? null)
      : null;

  const metricsMap = useMemo(
    () => computeDeutschGamesMetricsMap(localStore, userProgressMap, liveCounts),
    [localStore, userProgressMap, liveCounts]
  );

  const activeSpec: DeutschGameCardSpec | null = useMemo(
    () => catalog.find((g) => g.id === activeGameId) ?? null,
    [catalog, activeGameId]
  );

  const availableLevels = useMemo(() => getAvailableLevels(activeEntries), [activeEntries]);

  const stopSpeech = useCallback(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
  }, []);

  useEffect(() => () => stopSpeech(), [stopSpeech]);

  const resetItemUi = useCallback(() => {
    stopSpeech();
    setSelectedOption(null);
    setSelectedArticle(null);
    setPickedTokenIndices([]);
    setSatzbauChecked('idle');
    setShowTranscript(false);
  }, [stopSpeech]);

  const buildRoundForSelection = useCallback(
    (
      gameId: DeutschGameId,
      mode: DynamicGameMode,
      entries: AnyGameEntry[],
      filter: GameCefrLevel | 'ALL',
      solvedList: readonly string[]
    ) => {
      const levelIndex = getCachedLevelIndex(gameId, entries);
      const solvedIds = new Set(solvedList);
      const opts = { levelFilter: filter, roundSize: DEFAULT_ROUND_SIZE, solvedIds };

      if (mode === 'memory') {
        setMemoryRound(generateDynamicMemoryRound(gameId, entries, { ...opts, pairCount: 4 }, levelIndex));
        setSelectedLeftId(null);
        setMatchedPairIds([]);
        setWrongPairFlash(null);
      } else if (mode === 'artikel') {
        setArtikelRound(generateDynamicArtikelRound(gameId, entries, opts));
      } else if (mode === 'satzbau') {
        setSatzbauRound(generateDynamicSatzbauRound(entries as SatzbauEntry[], opts));
      } else {
        setQuizRound(generateDynamicQuizRound(gameId, entries, opts, levelIndex));
      }
      setItemIndex(0);
      resetItemUi();
    },
    [resetItemUi]
  );

  // Regenerate compact round whenever active dataset (matching activeGameId), mode, level filter, or manual shuffle changes
  useEffect(() => {
    if (!activeGameId || !activeDataset || activeDataset.gameId !== activeGameId || activeDataset.entries.length === 0) {
      return;
    }
    const solvedList = localStore[activeGameId]?.solvedIds ?? [];
    buildRoundForSelection(activeGameId, activeMode, activeDataset.entries, levelFilter, solvedList);
    // Intentionally exclude localStore so answering 1 question doesn't wipe the active round
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeGameId, activeDataset, activeMode, levelFilter, roundNonce]);

  const handleOpenGame = async (game: DeutschGameCardSpec) => {
    if (activeGameId === game.id) {
      stopSpeech();
      setActiveGameId(null);
      setActiveDataset(null);
      return;
    }

    resetItemUi();
    setActiveDataset(null);
    setQuizRound([]);
    setArtikelRound([]);
    setSatzbauRound([]);
    setMemoryRound({ pairs: [], rightOptions: [] });
    setActiveGameId(game.id);
    setActiveMode(game.defaultMode);
    setLevelFilter('ALL');
    setItemIndex(0);
    setIsLoadingDataset(true);

    try {
      const loaded = await loadGameDataset(game.id);
      setActiveDataset({ gameId: game.id, entries: loaded });
      setLiveCounts((prev) =>
        prev[game.id] === loaded.length ? prev : { ...prev, [game.id]: loaded.length }
      );
      setRoundNonce((n) => n + 1);
    } finally {
      setIsLoadingDataset(false);
    }

    window.setTimeout(() => {
      stageRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 40);
  };

  const recordAnswer = useCallback(
    (gameId: DeutschGameId, itemId: string, isCorrect: boolean, totalItems: number) => {
      setLocalStore((prev) => {
        const { nextStore, firestorePatchEntry } = recordDeutschGameAnswer(
          prev,
          gameId,
          itemId,
          isCorrect,
          totalItems
        );
        saveLocalDeutschGamesProgress(nextStore);
        if (currentUser?.id) {
          void syncFirestoreUserProgress(currentUser.id, {
            progressMap: {
              ...(userProgressMap ?? {}),
              [firestorePatchEntry.key]: firestorePatchEntry.entry,
            },
          });
        }
        return nextStore;
      });
    },
    [currentUser, userProgressMap]
  );

  const speakGerman = (text: string, rate: number) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'de-DE';
    utterance.rate = rate;
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    setIsSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  const handleNextItem = (total: number) => {
    if (total <= 0) return;
    resetItemUi();
    setItemIndex((prev) => (prev + 1) % total);
  };

  const handlePrevItem = (total: number) => {
    if (total <= 0) return;
    resetItemUi();
    setItemIndex((prev) => (prev - 1 + total) % total);
  };

  const refreshActiveDatasetIfMatching = async (targetId: DeutschGameId) => {
    if (activeGameId !== targetId) return;
    const reloaded = await loadGameDataset(targetId);
    setActiveDataset({ gameId: targetId, entries: reloaded });
    setRoundNonce((n) => n + 1);
  };

  const handleImportSubmit = async () => {
    const trimmed = importText.trim();
    if (!trimmed) {
      setImportFeedback({
        tone: 'info',
        text: 'Bitte füge zuerst eine JSON- oder CSV-Liste ein oder wähle eine Datei aus.',
      });
      return;
    }

    const summary = importCustomEntriesForGame(importTarget, trimmed);
    setLiveCounts(summary.allCounts);
    setCustomCounts(summary.customCounts);

    const targetMeta = catalog.find((item) => item.id === importTarget);
    const unit = targetMeta?.unitLabelDe ?? 'Einträge';
    const totalFormatted = formatGameNumber(summary.totalItems);

    if (summary.addedCount > 0) {
      const skippedHint =
        summary.skippedRows > 0
          ? ` (${formatGameNumber(summary.skippedRows)} Duplikate/ungültige Zeilen übersprungen)`
          : '';
      setImportFeedback({
        tone: 'success',
        text: `+${formatGameNumber(summary.addedCount)} Einträge (${summary.format.toUpperCase()}) lokal hinzugefügt · Gesamt: ${totalFormatted} ${unit}${skippedHint}`,
      });
      setImportText('');
      await refreshActiveDatasetIfMatching(importTarget);
    } else {
      setImportFeedback({
        tone: 'info',
        text: `Keine neuen Einträge übernommen (${formatGameNumber(summary.skippedRows)} bereits vorhanden oder unvollständig). Gesamt bleibt ${totalFormatted} ${unit}.`,
      });
    }
  };

  const handleImportFileChange = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      setImportText(text);
      setImportFeedback({
        tone: 'info',
        text: `Datei „${file.name}“ geladen. Klicke jetzt auf „Lokal importieren & Zähler aktualisieren“.`,
      });
    } finally {
      event.target.value = '';
    }
  };

  const handleResetCustomForTarget = async () => {
    const result = resetCustomEntriesForGame(importTarget);
    setLiveCounts(result.allCounts);
    setCustomCounts(result.customCounts);
    const targetMeta = catalog.find((item) => item.id === importTarget);
    const unit = targetMeta?.unitLabelDe ?? 'Einträge';
    setImportFeedback({
      tone: 'info',
      text: `Lokale Ergänzungen für „${targetMeta?.titleDe ?? importTarget}“ zurückgesetzt · Gesamt: ${formatGameNumber(result.totalItems)} ${unit}.`,
    });
    await refreshActiveDatasetIfMatching(importTarget);
  };

  const renderInteractiveStage = () => {
    if (!activeGameId || !activeSpec) return null;
    if (isLoadingDataset) {
      return (
        <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-6 text-center text-sm font-bold text-slate-500">
          Aufgaben werden lokal geladen …
        </div>
      );
    }

    const totalPoolCount = activeSpec.totalItems;
    const metrics = metricsMap[activeGameId];

    // 1) Dynamic Paare-Memory (works on paraphrase-memory, wortschatz, synonyme, antonyme, redewendungen, pflege, verben-praepositionen, artikel, woerter-bilder)
    if (activeMode === 'memory') {
      const { pairs, rightOptions } = memoryRound;
      if (pairs.length === 0) {
        return (
          <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-5 text-center text-sm font-semibold text-slate-600">
            Für diese Stufe sind noch keine Memory-Paare vorhanden. Wähle „Alle“ oder eine andere Stufe.
          </div>
        );
      }

      const roundSolvedCount = pairs.filter((p) => matchedPairIds.includes(p.id)).length;
      const allMatched = roundSolvedCount === pairs.length;

      return (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-3">
            <div>
              <p className="text-sm font-extrabold text-[#0F2B5B]">
                Paare-Memory · Verbinde links und rechts die passenden Karten
              </p>
              <p className="text-xs text-slate-500">
                In dieser Runde gelöst: {roundSolvedCount} / {pairs.length}
              </p>
            </div>
            <button
              type="button"
              data-testid="game-memory-new-round"
              onClick={() => setRoundNonce((n) => n + 1)}
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-xl bg-[#0F2B5B] hover:bg-[#163870] px-3.5 py-1.5 text-xs font-extrabold text-white cursor-pointer"
            >
              <Shuffle className="h-3.5 w-3.5 text-[#FDE68A]" aria-hidden="true" />
              <span>{allMatched ? 'Nächste 4 Paare' : 'Neue 4 Paare'}</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2.5">
              <p className="text-xs font-extrabold text-slate-500">1. Begriff / Aussage wählen</p>
              {pairs.map((pair) => {
                const isMatched = matchedPairIds.includes(pair.id);
                const isSelected = selectedLeftId === pair.id;
                return (
                  <button
                    key={`left-${pair.id}`}
                    type="button"
                    data-testid={`memory-left-${pair.id}`}
                    disabled={isMatched}
                    onClick={() => {
                      setSelectedLeftId(pair.id);
                      setWrongPairFlash(null);
                    }}
                    className={`w-full rounded-xl border p-3.5 text-left text-xs sm:text-sm font-semibold transition-all cursor-pointer disabled:cursor-default ${
                      isMatched
                        ? 'border-emerald-300 bg-emerald-50 text-emerald-900'
                        : isSelected
                          ? 'border-[#0F2B5B] bg-[#EFF6FF] text-[#0F2B5B] ring-2 ring-[#0F2B5B]/15'
                          : 'border-slate-200 bg-white text-[#0F2B5B] hover:border-[#0F2B5B]/45'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span>{pair.leftDe}</span>
                      <span className="shrink-0 rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-extrabold text-slate-600">
                        {pair.level}
                      </span>
                    </div>
                    {pair.hintAr && (
                      <span dir="rtl" lang="ar" className="block mt-1 text-[11px] text-[#9A6F00]">
                        {pair.hintAr}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            <div className="space-y-2.5">
              <p className="text-xs font-extrabold text-slate-500">2. Passende Zuordnung wählen</p>
              {rightOptions.map((pair) => {
                const isMatched = matchedPairIds.includes(pair.id);
                const isWrong = wrongPairFlash === pair.id;
                return (
                  <button
                    key={`right-${pair.id}`}
                    type="button"
                    data-testid={`memory-right-${pair.id}`}
                    disabled={isMatched || !selectedLeftId}
                    onClick={() => {
                      if (!selectedLeftId) return;
                      const correct = selectedLeftId === pair.id;
                      recordAnswer(activeGameId, selectedLeftId, correct, totalPoolCount);
                      if (correct) {
                        setMatchedPairIds((prev) =>
                          prev.includes(pair.id) ? prev : [...prev, pair.id]
                        );
                        setSelectedLeftId(null);
                        setWrongPairFlash(null);
                      } else {
                        setWrongPairFlash(pair.id);
                      }
                    }}
                    className={`w-full rounded-xl border p-3.5 text-left text-xs sm:text-sm font-semibold transition-all cursor-pointer disabled:cursor-default ${
                      isMatched
                        ? 'border-emerald-300 bg-emerald-50 text-emerald-900'
                        : isWrong
                          ? 'border-rose-400 bg-rose-50 text-rose-900'
                          : selectedLeftId
                            ? 'border-emerald-200 bg-white text-[#0F2B5B] hover:border-emerald-500 hover:bg-emerald-50/40'
                            : 'border-slate-200 bg-slate-50 text-slate-500'
                    }`}
                  >
                    {pair.rightDe}
                  </button>
                );
              })}
            </div>
          </div>

          {allMatched && (
            <div
              data-testid="game-answer-feedback"
              className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs sm:text-sm font-bold text-emerald-900 flex flex-wrap items-center justify-between gap-2"
            >
              <span>Alle {pairs.length} Paare richtig zugeordnet!</span>
              <button
                type="button"
                onClick={() => setRoundNonce((n) => n + 1)}
                className="rounded-lg bg-emerald-700 hover:bg-emerald-800 px-3 py-1.5 text-xs font-extrabold text-white cursor-pointer"
              >
                Nächste Zufallsrunde →
              </button>
            </div>
          )}
        </div>
      );
    }

    // 2) Dynamic Artikel-Schnellrunde (`der / die / das`)
    if (activeMode === 'artikel') {
      if (artikelRound.length === 0) {
        return (
          <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-5 text-center text-sm font-semibold text-slate-600">
            Für diese Stufe gibt es noch keine Nomen mit Artikel. Wähle „Alle“ oder eine andere Stufe.
          </div>
        );
      }

      const current = artikelRound[itemIndex % artikelRound.length];
      const answered = selectedArticle !== null;
      const isRight = selectedArticle === current.correctArticle;

      return (
        <div className="space-y-5">
          <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-5 text-center space-y-2">
            <div className="flex items-center justify-center gap-2 text-xs font-bold text-slate-500">
              <span>
                Nomen {itemIndex + 1} von {artikelRound.length}
              </span>
              <span className="rounded bg-white border border-slate-200 px-1.5 py-0.5 text-[10px] font-extrabold text-[#0F2B5B]">
                {current.level}
              </span>
            </div>
            <p className="font-display text-2xl sm:text-3xl font-extrabold text-[#0F2B5B]">
              {answered ? `${current.correctArticle} ${current.word}` : `___ ${current.word}`}
            </p>
            <p dir="rtl" lang="ar" className="text-sm font-bold text-[#9A6F00]">
              {current.ar}
            </p>
            {current.plural && current.plural !== '-' && (
              <p className="text-xs text-slate-500">
                Plural:{' '}
                {current.plural.toLowerCase().startsWith('die ')
                  ? current.plural
                  : `die ${current.plural}`}
              </p>
            )}
          </div>

          <div className="grid grid-cols-3 gap-3 max-w-md mx-auto">
            {(['der', 'die', 'das'] as const).map((art) => {
              const isSelected = selectedArticle === art;
              const isCorrectArt = art === current.correctArticle;
              const baseColors =
                art === 'der'
                  ? 'border-sky-200 bg-sky-50/70 text-sky-900 hover:border-sky-400'
                  : art === 'die'
                    ? 'border-rose-200 bg-rose-50/70 text-rose-900 hover:border-rose-400'
                    : 'border-emerald-200 bg-emerald-50/70 text-emerald-900 hover:border-emerald-400';

              let stateClass = baseColors;
              if (answered) {
                if (isCorrectArt) {
                  stateClass = 'border-emerald-500 bg-emerald-100 text-emerald-950 ring-2 ring-emerald-400/40';
                } else if (isSelected) {
                  stateClass = 'border-rose-500 bg-rose-100 text-rose-950';
                } else {
                  stateClass = 'border-slate-200 bg-white text-slate-400';
                }
              }

              return (
                <button
                  key={art}
                  type="button"
                  data-testid={`game-artikel-btn-${art}`}
                  disabled={answered}
                  onClick={() => {
                    setSelectedArticle(art);
                    recordAnswer(activeGameId, current.id, art === current.correctArticle, totalPoolCount);
                  }}
                  className={`min-h-[52px] rounded-xl border-2 text-base font-extrabold transition-all cursor-pointer disabled:cursor-default ${stateClass}`}
                >
                  {art}
                </button>
              );
            })}
          </div>

          {answered && (
            <div
              data-testid="game-answer-feedback"
              className={`rounded-xl border px-4 py-3 text-xs sm:text-sm space-y-1 ${
                isRight
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                  : 'border-amber-200 bg-amber-50 text-amber-950'
              }`}
            >
              <p className="font-bold">
                {isRight ? 'Perfekt! ' : `Richtig ist „${current.correctArticle} ${current.word}“. `}
                {current.tipDe}
              </p>
              {current.exampleDe && <p className="text-xs opacity-90">Beispiel: „{current.exampleDe}“</p>}
            </div>
          )}

          <div className="flex items-center justify-between gap-3 pt-2 border-t border-slate-100">
            <button
              type="button"
              onClick={() => handlePrevItem(artikelRound.length)}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 px-3.5 py-2 text-xs font-bold text-[#0F2B5B] cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              <span>Zurück</span>
            </button>
            <button
              type="button"
              data-testid="game-next-btn"
              onClick={() => handleNextItem(artikelRound.length)}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-[#0F2B5B] hover:bg-[#163870] px-4 py-2 text-xs font-extrabold text-white cursor-pointer"
            >
              <span>Nächstes Nomen</span>
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      );
    }

    // 3) Dynamic Satzbau-Puzzle
    if (activeMode === 'satzbau') {
      if (satzbauRound.length === 0) {
        return (
          <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-5 text-center text-sm font-semibold text-slate-600">
            Für diese Stufe sind noch keine Sätze hinterlegt. Wähle „Alle“ oder eine andere Stufe.
          </div>
        );
      }

      const current = satzbauRound[itemIndex % satzbauRound.length];
      const builtTokens = pickedTokenIndices.map((idx) => current.scrambledTokens[idx]);
      const allPicked = pickedTokenIndices.length === current.scrambledTokens.length;

      return (
        <div className="space-y-5">
          <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 sm:p-5 space-y-1.5">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-slate-500">
              <span>
                Satz {itemIndex + 1} von {satzbauRound.length} · {current.focusDe}
              </span>
              <span className="rounded bg-white border border-slate-200 px-1.5 py-0.5 text-[10px] font-extrabold text-[#0F2B5B]">
                {current.level}
              </span>
            </div>
            <p className="text-sm font-bold text-[#0F2B5B]">
              Bringe die Satzteile in die richtige deutsche Reihenfolge:
            </p>
            <p dir="rtl" lang="ar" className="text-sm font-bold text-[#9A6F00]">
              {current.ar}
            </p>
          </div>

          <div
            data-testid="satzbau-answer-zone"
            className={`min-h-[64px] rounded-xl border-2 border-dashed p-3 flex flex-wrap items-center gap-2 ${
              satzbauChecked === 'correct'
                ? 'border-emerald-400 bg-emerald-50/70'
                : satzbauChecked === 'wrong'
                  ? 'border-rose-300 bg-rose-50/60'
                  : 'border-slate-300 bg-white'
            }`}
          >
            {pickedTokenIndices.length === 0 ? (
              <span className="text-xs text-slate-400">
                Klicke unten auf die Wort-Bausteine, um den Satz zusammenzusetzen …
              </span>
            ) : (
              pickedTokenIndices.map((tokenIdx, orderPos) => (
                <button
                  key={`picked-${tokenIdx}-${orderPos}`}
                  type="button"
                  onClick={() => {
                    if (satzbauChecked !== 'idle') return;
                    setPickedTokenIndices((prev) => prev.filter((_, p) => p !== orderPos));
                  }}
                  className="inline-flex items-center rounded-lg border border-[#0F2B5B]/30 bg-[#EFF6FF] px-3 py-1.5 text-sm font-bold text-[#0F2B5B] hover:bg-blue-100 cursor-pointer"
                >
                  {current.scrambledTokens[tokenIdx]}
                </button>
              ))
            )}
          </div>

          <div className="flex flex-wrap gap-2">
            {current.scrambledTokens.map((tok, idx) => {
              const used = pickedTokenIndices.includes(idx);
              return (
                <button
                  key={`pool-${idx}-${tok}`}
                  type="button"
                  data-testid={`satzbau-token-${idx}`}
                  disabled={used || satzbauChecked !== 'idle'}
                  onClick={() => setPickedTokenIndices((prev) => [...prev, idx])}
                  className={`rounded-xl border px-3.5 py-2 text-sm font-bold transition-all cursor-pointer disabled:cursor-default ${
                    used
                      ? 'border-slate-200 bg-slate-100 text-slate-300'
                      : 'border-purple-200 bg-white text-[#0F2B5B] hover:border-purple-400 hover:bg-[#F5F3FF]'
                  }`}
                >
                  {tok}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              data-testid="satzbau-check-btn"
              disabled={!allPicked || satzbauChecked !== 'idle'}
              onClick={() => {
                const isCorrect = checkSatzbauAnswer(builtTokens, current.solution);
                setSatzbauChecked(isCorrect ? 'correct' : 'wrong');
                recordAnswer(activeGameId, current.id, isCorrect, totalPoolCount);
              }}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-[#0F2B5B] hover:bg-[#163870] disabled:opacity-45 px-4 py-2 text-xs font-extrabold text-white cursor-pointer disabled:cursor-not-allowed"
            >
              <CheckCircle2 className="h-4 w-4 text-[#FDE68A]" aria-hidden="true" />
              <span>Satz prüfen</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setPickedTokenIndices([]);
                setSatzbauChecked('idle');
              }}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 px-3.5 py-2 text-xs font-bold text-slate-700 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Neu ordnen</span>
            </button>
          </div>

          {satzbauChecked !== 'idle' && (
            <div
              data-testid="game-answer-feedback"
              className={`rounded-xl border px-4 py-3 text-xs sm:text-sm font-semibold ${
                satzbauChecked === 'correct'
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                  : 'border-amber-200 bg-amber-50 text-amber-950'
              }`}
            >
              {satzbauChecked === 'correct'
                ? `Hervorragend! „${current.solution}“`
                : `Lösung: „${current.solution}“`}
            </div>
          )}

          <div className="flex items-center justify-between gap-3 pt-2 border-t border-slate-100">
            <button
              type="button"
              onClick={() => handlePrevItem(satzbauRound.length)}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 px-3.5 py-2 text-xs font-bold text-[#0F2B5B] cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              <span>Zurück</span>
            </button>
            <button
              type="button"
              data-testid="game-next-btn"
              onClick={() => handleNextItem(satzbauRound.length)}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-[#0F2B5B] hover:bg-[#163870] px-4 py-2 text-xs font-extrabold text-white cursor-pointer"
            >
              <span>Nächster Satz</span>
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      );
    }

    // 4) Dynamic Zufalls-Quiz / Bild-Quiz / Hör-Quiz (with automatic same-level distractors!)
    if (quizRound.length === 0) {
      return (
        <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-5 text-center text-sm font-semibold text-slate-600">
          Für diese Stufe gibt es noch keine Fragen. Wähle „Alle“ oder eine andere Stufe.
        </div>
      );
    }

    const current = quizRound[itemIndex % quizRound.length];
    const answered = selectedOption !== null;
    const isRight = selectedOption === current.correctIndex;

    return (
      <div className="space-y-5">
        {/* Optional Audio TTS card for Hörverstehen */}
        {current.transcriptDe && (
          <div className="rounded-xl border border-sky-200 bg-[#F0F9FF] p-4 sm:p-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="text-xs font-bold text-sky-800">
                  Audio {itemIndex + 1} von {quizRound.length} · Stufe {current.level}
                </p>
                <h4 className="font-display text-base sm:text-lg font-extrabold text-[#0F2B5B]">
                  {current.audioTitleDe ?? 'Hörtext'}
                </h4>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => speakGerman(current.transcriptDe as string, 1.0)}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl bg-[#0F2B5B] hover:bg-[#163870] px-3.5 py-1.5 text-xs font-extrabold text-white cursor-pointer"
                >
                  <Volume2 className="h-4 w-4 text-[#FDE68A]" aria-hidden="true" />
                  <span>{isSpeaking ? 'Läuft… (1.0×)' : 'Abspielen (1.0×)'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => speakGerman(current.transcriptDe as string, 0.8)}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-sky-300 bg-white hover:bg-sky-50 px-3 py-1.5 text-xs font-bold text-[#0F2B5B] cursor-pointer"
                >
                  <span>Langsam (0.8×)</span>
                </button>
                <button
                  type="button"
                  onClick={() => setShowTranscript((prev) => !prev)}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 px-3 py-1.5 text-xs font-bold text-slate-700 cursor-pointer"
                >
                  <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{showTranscript ? 'Transkript ausblenden' : 'Transkript anzeigen'}</span>
                </button>
              </div>
            </div>
            {showTranscript && (
              <p className="rounded-lg border border-sky-200 bg-white p-3 text-xs sm:text-sm text-slate-700 leading-relaxed">
                „{current.transcriptDe}“
              </p>
            )}
          </div>
        )}

        {/* Question prompt card (with optional inline SVG or Emoji illustration for Bild-Quiz) */}
        <div
          className={`rounded-xl border p-4 sm:p-5 ${
            current.svgKey || current.emoji
              ? 'border-amber-200/80 bg-[#FFFBEB]/60 flex flex-col items-center text-center gap-3'
              : 'border-slate-200 bg-[#F8FAFC] space-y-2'
          }`}
        >
          <div className="flex w-full flex-wrap items-center justify-between gap-2 text-xs font-bold text-slate-500">
            <div className="flex items-center gap-2">
              <span>
                Frage {itemIndex + 1} von {quizRound.length}
              </span>
              <span className="rounded bg-white border border-slate-200 px-1.5 py-0.5 text-[10px] font-extrabold text-[#0F2B5B]">
                {current.level}
              </span>
            </div>
            <span className="tabular-nums text-[#0F2B5B]">
              Richtig gelöst: {formatGameNumber(metrics.solvedCount)} / {activeSpec.formattedTotalDe}
            </span>
          </div>

          {current.svgKey ? (
            <PictureWordIllustration svgKey={current.svgKey} className="h-28 w-28" />
          ) : current.emoji ? (
            <span
              role="img"
              aria-label="Bildhinweis"
              className="inline-flex h-24 w-24 items-center justify-center rounded-2xl border border-amber-200 bg-white text-5xl shadow-xs"
            >
              {current.emoji}
            </span>
          ) : null}

          <p className="font-display text-base sm:text-lg font-extrabold text-[#0F2B5B] leading-snug">
            {current.promptDe}
          </p>
          {current.contextDe && <p className="text-sm text-slate-600 italic">{current.contextDe}</p>}
          {current.hintAr && (
            <p dir="rtl" lang="ar" className="text-xs sm:text-sm font-semibold text-[#9A6F00]">
              {current.hintAr}
            </p>
          )}
        </div>

        {/* Dynamic Multiple-Choice options (with automatic same-level distractors) */}
        <div
          className={
            current.transcriptDe
              ? 'space-y-2.5'
              : 'grid grid-cols-1 sm:grid-cols-2 gap-3'
          }
        >
          {current.options.map((opt, idx) => {
            const isSelected = selectedOption === idx;
            const isCorrectOpt = idx === current.correctIndex;
            let btnClass =
              'border-slate-200 bg-white text-[#0F2B5B] hover:border-[#0F2B5B]/50 hover:bg-[#F8FAFC]';
            if (answered) {
              if (isCorrectOpt) {
                btnClass = 'border-emerald-500 bg-emerald-50 text-emerald-900';
              } else if (isSelected) {
                btnClass = 'border-rose-400 bg-rose-50 text-rose-900';
              } else {
                btnClass = 'border-slate-200 bg-white text-slate-400';
              }
            }

            return (
              <button
                key={`${current.id}-${idx}`}
                type="button"
                data-testid={`game-mc-option-${idx}`}
                disabled={answered}
                onClick={() => {
                  setSelectedOption(idx);
                  recordAnswer(activeGameId, current.id, idx === current.correctIndex, totalPoolCount);
                }}
                className={`w-full min-h-[48px] flex items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left text-sm font-bold transition-colors cursor-pointer disabled:cursor-default ${btnClass}`}
              >
                <span>{opt}</span>
                {answered && isCorrectOpt && (
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" aria-hidden="true" />
                )}
                {answered && isSelected && !isCorrectOpt && (
                  <XCircle className="h-4 w-4 text-rose-600 shrink-0" aria-hidden="true" />
                )}
              </button>
            );
          })}
        </div>

        {answered && (
          <div
            data-testid="game-answer-feedback"
            className={`rounded-xl border px-4 py-3 text-xs sm:text-sm font-semibold ${
              isRight
                ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                : 'border-amber-200 bg-amber-50 text-amber-950'
            }`}
          >
            {isRight ? 'Richtig! ' : 'Hinweis: '}
            {current.explanationDe}
          </div>
        )}

        <div className="flex items-center justify-between gap-3 pt-2 border-t border-slate-100">
          <button
            type="button"
            onClick={() => handlePrevItem(quizRound.length)}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 px-3.5 py-2 text-xs font-bold text-[#0F2B5B] cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            <span>Zurück</span>
          </button>
          <button
            type="button"
            data-testid="game-next-btn"
            onClick={() => handleNextItem(quizRound.length)}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-[#0F2B5B] hover:bg-[#163870] px-4 py-2 text-xs font-extrabold text-white cursor-pointer"
          >
            <span>Nächste Aufgabe</span>
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    );
  };

  return (
    <section
      data-testid="deutsch-learning-games-section"
      aria-labelledby="deutsch-games-heading"
      className={hideTopBorder ? 'space-y-6' : 'space-y-6 pt-6 border-t border-slate-200/80'}
    >
      {/* Centered section title matching the exam cards header */}
      <div className="text-center space-y-1.5">
        <h2
          id="deutsch-games-heading"
          data-testid="deutsch-games-title"
          className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0F2B5B]"
        >
          Spiele zum Deutschlernen
        </h2>
        <p dir="rtl" lang="ar" className="text-sm font-bold text-[#9A6F00]">
          ألعاب تفاعلية لتعلم اللغة الألمانية
        </p>
      </div>

      {/* 4-column responsive game cards grid with 16:9 preview images */}
      <div
        data-testid="deutsch-games-grid"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
      >
        {catalog.map((game) => {
          const theme = PASTEL_CARD_THEMES[game.themeId];
          const metrics = metricsMap[game.id];
          const isActive = activeGameId === game.id;

          return (
            <button
              key={game.id}
              type="button"
              aria-pressed={isActive}
              data-testid={`deutsch-game-card-${game.id}`}
              onClick={() => void handleOpenGame(game)}
              className={`group flex h-full flex-col justify-between overflow-hidden rounded-2xl border-2 bg-white text-left transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F2B5B] ${
                isActive
                  ? `${theme.activeRingClass} shadow-md`
                  : `${theme.borderClass} hover:-translate-y-0.5 hover:shadow-md`
              }`}
            >
              {/* Top: 16:9 Smart Preview Image with subtle Kostenlos badge */}
              <ExercisePreviewImage
                title={
                  game.id === 'artikel'
                    ? 'Stadt Rathaus'
                    : game.id === 'synonyme'
                      ? 'Lesetext'
                      : game.id === 'antonyme'
                        ? 'Ausflug Natur'
                        : game.id === 'satzbau'
                          ? 'Aufgabe'
                          : game.id === 'verben-praepositionen'
                            ? 'Arbeit Bewerbung Büro'
                            : game.id === 'paraphrase-memory'
                              ? 'Wohnung Zeitung Anzeige'
                              : game.id === 'woerter-bilder'
                                ? 'Fahrrad Markt Einkaufen'
                                : game.titleDe
                }
                topic={
                  game.id === 'pflege-ausbildung'
                    ? 'Pflege Gesundheit Arzt'
                    : game.id === 'hoerverstehen'
                      ? 'Hörverstehen Audio Medien'
                      : game.id === 'redewendungen'
                        ? 'Familie Gespräch Küche'
                        : undefined
                }
                skill={
                  game.id === 'hoerverstehen'
                    ? 'hoeren'
                    : game.id === 'synonyme'
                      ? 'lesen'
                      : game.id === 'satzbau'
                        ? 'schreiben'
                        : 'spiel'
                }
                accessBadge="free"
                isCompleted={metrics.progressPercent >= 100}
                completedPercent={metrics.averagePercent > 0 ? metrics.averagePercent : null}
                roundedClass="rounded-none"
              />

              {/* Body */}
              <div className="flex flex-1 flex-col justify-between gap-3.5 p-4">
                <div className="space-y-2.5">
                  {/* Top row: Icon + level badge (left) · Automatic live count pill (right) */}
                  <div className="flex items-center justify-between gap-1.5">
                    <div className="flex items-center gap-1.5 min-w-0">
                      <span
                        className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${theme.iconBgClass} ${theme.iconTextClass}`}
                      >
                        {renderGameIcon(game.id)}
                      </span>
                      <span
                        className={`inline-flex items-center rounded-md px-1.5 py-0.5 text-[10.5px] font-extrabold tabular-nums whitespace-nowrap ${theme.levelBadgeClass}`}
                      >
                        {game.levelBadge}
                      </span>
                    </div>

                    <span
                      data-testid={`deutsch-game-count-${game.id}`}
                      className={`inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-bold whitespace-nowrap tabular-nums shrink-0 ${theme.countPillClass}`}
                    >
                      {game.countPillDe}
                    </span>
                  </div>

                  {/* Middle: Clear bold title + optional concise mode subtitle */}
                  <div className="flex flex-col justify-center gap-1">
                    <h3 className="font-display text-[15px] font-extrabold text-[#0F2B5B] leading-snug">
                      {game.titleDe}
                    </h3>
                    {game.modeHintDe && (
                      <p
                        data-testid={`deutsch-game-mode-hint-${game.id}`}
                        className="text-[11px] font-medium text-slate-500 leading-tight"
                      >
                        {game.modeHintDe}
                      </p>
                    )}
                  </div>
                </div>

                {/* Bottom: Ø Ergebnis + Richtig gelöst + slim progress bar + Full-width CTA */}
                <div className="space-y-2.5 pt-2.5 border-t border-slate-100">
                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-[11px] font-semibold text-slate-500">
                      <span>Ø Ergebnis</span>
                      <span
                        data-testid={`deutsch-game-avg-${game.id}`}
                        className="font-extrabold text-[#0F2B5B] tabular-nums"
                      >
                        {metrics.averagePercent}%
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-[11px] font-semibold text-slate-500">
                      <span>Richtig gelöst</span>
                      <span
                        data-testid={`deutsch-game-solved-${game.id}`}
                        className="font-extrabold text-[#0F2B5B] tabular-nums"
                      >
                        {formatGameNumber(metrics.solvedCount)} / {game.formattedTotalDe}
                      </span>
                    </div>
                    <div
                      aria-hidden="true"
                      className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100 mt-1"
                    >
                      <div
                        className={`h-full rounded-full transition-all duration-200 ${theme.barFillClass}`}
                        style={{ width: `${metrics.progressPercent}%` }}
                      />
                    </div>
                  </div>

                  <span
                    className={`w-full min-h-[36px] inline-flex items-center justify-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-extrabold transition-colors ${
                      isActive
                        ? 'bg-[#0F2B5B] text-white'
                        : 'bg-[#F1F5F9] text-[#0F2B5B] group-hover:bg-[#0F2B5B] group-hover:text-white'
                    }`}
                  >
                    <span>{isActive ? 'Spiel geöffnet' : 'Übung starten'}</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Interactive local game stage with dynamic mode switcher & CEFR level filter */}
      {activeGameId && activeSpec && (
        <div
          ref={stageRef}
          data-testid={`deutsch-game-stage-${activeGameId}`}
          className="rounded-2xl border-2 border-slate-200 bg-white p-5 sm:p-6 shadow-sm space-y-5"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
            <div className="flex items-center gap-3">
              <span
                className={`inline-flex h-10 w-10 items-center justify-center rounded-xl ${
                  PASTEL_CARD_THEMES[activeSpec.themeId].iconBgClass
                } ${PASTEL_CARD_THEMES[activeSpec.themeId].iconTextClass}`}
              >
                {renderGameIcon(activeSpec.id)}
              </span>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-display text-lg font-extrabold text-[#0F2B5B]">
                    {activeSpec.titleDe}
                  </h3>
                  <span
                    className={`inline-flex rounded-md px-2 py-0.5 text-[11px] font-extrabold ${
                      PASTEL_CARD_THEMES[activeSpec.themeId].levelBadgeClass
                    }`}
                  >
                    {activeSpec.levelBadge}
                  </span>
                  <span className="text-xs font-semibold text-slate-400 tabular-nums">
                    ({activeSpec.countPillDe} lokal)
                  </span>
                </div>
                <p dir="rtl" lang="ar" className="text-left text-xs font-bold text-[#9A6F00]">
                  {activeSpec.titleAr}
                </p>
              </div>
            </div>

            <button
              type="button"
              aria-label="Spiel schließen"
              onClick={() => {
                stopSpeech();
                setActiveGameId(null);
              }}
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-500 hover:text-[#0F2B5B] cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          {/* Dynamic Mode Switcher + CEFR Level Filter + Shuffle Round */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            {activeSpec.supportedModes.length > 1 ? (
              <div
                role="tablist"
                aria-label="Spielmodus wählen"
                className="flex flex-wrap items-center gap-1.5"
              >
                {activeSpec.supportedModes.map((mode) => {
                  const isModeActive = activeMode === mode;
                  return (
                    <button
                      key={mode}
                      type="button"
                      role="tab"
                      aria-selected={isModeActive}
                      data-testid={`game-mode-tab-${mode}`}
                      onClick={() => setActiveMode(mode)}
                      className={`rounded-xl px-3 py-1.5 text-xs font-extrabold transition-colors cursor-pointer ${
                        isModeActive
                          ? 'bg-[#0F2B5B] text-white'
                          : 'border border-slate-200 bg-white text-[#0F2B5B] hover:bg-slate-50'
                      }`}
                    >
                      {DYNAMIC_MODE_LABELS[mode].de}
                    </button>
                  );
                })}
              </div>
            ) : (
              <span className="text-xs font-extrabold text-[#0F2B5B]">
                {DYNAMIC_MODE_LABELS[activeMode].de}
              </span>
            )}

            <div className="flex flex-wrap items-center gap-2">
              {availableLevels.length > 1 && (
                <div className="flex items-center gap-1" aria-label="Niveau filtern">
                  {(['ALL', ...availableLevels] as const).map((lvl) => {
                    const active = levelFilter === lvl;
                    return (
                      <button
                        key={lvl}
                        type="button"
                        data-testid={`game-level-filter-${lvl}`}
                        onClick={() => setLevelFilter(lvl)}
                        className={`rounded-lg px-2.5 py-1 text-[11px] font-extrabold transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#FFFBEB] border border-[#F59E0B] text-[#92400E]'
                            : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                        }`}
                      >
                        {lvl === 'ALL' ? 'Alle' : lvl}
                      </button>
                    );
                  })}
                </div>
              )}

              <button
                type="button"
                data-testid="game-shuffle-round-btn"
                onClick={() => setRoundNonce((n) => n + 1)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 px-2.5 py-1 text-[11px] font-extrabold text-[#0F2B5B] cursor-pointer"
              >
                <Shuffle className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Neue Runde</span>
              </button>
            </div>
          </div>

          {renderInteractiveStage()}
        </div>
      )}

      {/* Compact collapsible local JSON/CSV list importer for scaling pools to 1.000+ entries */}
      <div className="pt-2">
        <div className="flex justify-end">
          <button
            type="button"
            data-testid="deutsch-games-import-toggle"
            aria-expanded={showImportPanel}
            onClick={() => {
              setShowImportPanel((prev) => !prev);
              setImportFeedback(null);
            }}
            className="inline-flex min-h-[38px] items-center gap-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 px-3.5 py-2 text-xs font-bold text-[#0F2B5B] transition-colors cursor-pointer"
          >
            <Upload className="h-3.5 w-3.5 text-[#0F2B5B]" aria-hidden="true" />
            <span>JSON-/CSV-Liste lokal importieren</span>
            <ChevronDown
              className={`h-3.5 w-3.5 text-slate-400 transition-transform ${
                showImportPanel ? 'rotate-180' : ''
              }`}
              aria-hidden="true"
            />
          </button>
        </div>

        {showImportPanel && (
          <div
            data-testid="deutsch-games-import-panel"
            className="mt-3 rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-xs space-y-4"
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h3 className="font-display text-sm sm:text-base font-extrabold text-[#0F2B5B]">
                  Eigene JSON- oder CSV-Listen lokal hinzufügen (1.000+ Einträge pro Kategorie)
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Wird direkt im Browser gespeichert · Duplikate werden automatisch gefiltert ·
                  Kachel-Zähler und Fortschrittsnenner aktualisieren sich sofort.
                </p>
              </div>
              <button
                type="button"
                aria-label="Importbereich schließen"
                onClick={() => setShowImportPanel(false)}
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-400 hover:text-[#0F2B5B] cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <label htmlFor="deutsch-game-import-category" className="text-xs font-bold text-slate-600">
                Kategorie:
              </label>
              <select
                id="deutsch-game-import-category"
                data-testid="deutsch-games-import-select"
                value={importTarget}
                onChange={(e) => {
                  setImportTarget(e.target.value as DeutschGameId);
                  setImportFeedback(null);
                }}
                className="min-h-[38px] rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-[#0F2B5B] focus:outline-none focus:ring-2 focus:ring-[#0F2B5B]/20"
              >
                {catalog.map((spec) => (
                  <option key={spec.id} value={spec.id}>
                    {spec.titleDe} ({spec.countPillDe})
                  </option>
                ))}
              </select>

              <input
                ref={fileInputRef}
                type="file"
                accept=".json,.csv,.txt"
                onChange={(e) => void handleImportFileChange(e)}
                className="hidden"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 px-3 py-1.5 text-xs font-bold text-[#0F2B5B] cursor-pointer"
              >
                <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Datei (.json / .csv) wählen</span>
              </button>

              <button
                type="button"
                data-testid="deutsch-games-import-template-btn"
                onClick={() => {
                  setImportText(getCsvTemplateHint(importTarget));
                  setImportFeedback(null);
                }}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-slate-200 bg-[#F8FAFC] hover:bg-slate-100 px-3 py-1.5 text-xs font-bold text-slate-700 cursor-pointer"
              >
                <span>CSV-Vorlage einfügen</span>
              </button>
            </div>

            <textarea
              data-testid="deutsch-games-import-textarea"
              value={importText}
              onChange={(e) => setImportText(e.target.value)}
              rows={4}
              placeholder={getCsvTemplateHint(importTarget)}
              className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] p-3 font-mono text-xs text-slate-800 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0F2B5B]/20"
            />

            <div className="flex flex-wrap items-center justify-between gap-2.5">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  data-testid="deutsch-games-import-submit"
                  onClick={() => void handleImportSubmit()}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl bg-[#0F2B5B] hover:bg-[#163870] px-4 py-2 text-xs font-extrabold text-white cursor-pointer"
                >
                  <span>Lokal importieren &amp; Zähler aktualisieren</span>
                </button>

                {customCounts[importTarget] > 0 && (
                  <button
                    type="button"
                    data-testid="deutsch-games-import-reset"
                    onClick={() => void handleResetCustomForTarget()}
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 px-3 py-2 text-xs font-bold text-slate-600 cursor-pointer"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>
                      Eigene Einträge zurücksetzen ({formatGameNumber(customCounts[importTarget])})
                    </span>
                  </button>
                )}
              </div>

              {importFeedback && (
                <p
                  data-testid="deutsch-games-import-feedback"
                  className={`text-xs font-bold ${
                    importFeedback.tone === 'success' ? 'text-emerald-700' : 'text-slate-600'
                  }`}
                >
                  {importFeedback.text}
                </p>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
