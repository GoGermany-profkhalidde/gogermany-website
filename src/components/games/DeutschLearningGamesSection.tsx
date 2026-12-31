import {
  ArrowLeftRight,
  BookA,
  CheckCircle2,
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
  Sparkles,
  Tag,
  Volume2,
  X,
  XCircle,
} from 'lucide-react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ANTONYME_ITEMS,
  ARTIKEL_ITEMS,
  HOERVERSTEHEN_GAME_ITEMS,
  PARAPHRASE_MEMORY_ITEMS,
  PFLEGE_AUSBILDUNG_ITEMS,
  REDEWENDUNGEN_ITEMS,
  SATZBAU_ITEMS,
  SYNONYME_ITEMS,
  VERBEN_PRAEPOSITIONEN_ITEMS,
  WOERTER_BILDER_ITEMS,
  WORTSCHATZ_ITEMS,
  type DeutschGameId,
  type McGameItem,
} from '../../data/deutschGamesData';
import type { UserProfile } from '../../types/account';
import type { ExerciseProgress } from '../../types/exam';
import {
  computeDeutschGamesMetricsMap,
  DEUTSCH_GAMES_CATALOG,
  loadLocalDeutschGamesProgress,
  PASTEL_CARD_THEMES,
  recordDeutschGameAnswer,
  saveLocalDeutschGamesProgress,
  type DeutschGameCardSpec,
  type DeutschGamesProgressStore,
} from '../../utils/deutschGamesLogic';
import { syncFirestoreUserProgress } from '../../utils/firebaseUserService';
import { PictureWordIllustration } from './PictureWordIllustration';

interface DeutschLearningGamesSectionProps {
  currentUser?: UserProfile | null;
}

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

function getMcItemsForGame(gameId: DeutschGameId): McGameItem[] | null {
  switch (gameId) {
    case 'wortschatz':
      return WORTSCHATZ_ITEMS;
    case 'verben-praepositionen':
      return VERBEN_PRAEPOSITIONEN_ITEMS;
    case 'synonyme':
      return SYNONYME_ITEMS;
    case 'antonyme':
      return ANTONYME_ITEMS;
    case 'redewendungen':
      return REDEWENDUNGEN_ITEMS;
    case 'pflege-ausbildung':
      return PFLEGE_AUSBILDUNG_ITEMS;
    default:
      return null;
  }
}

function scrambleDeterministic<T>(items: readonly T[], seed: number): T[] {
  const arr = [...items];
  if (arr.length <= 1) return arr;
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = (seed * 7 + i * 3) % (i + 1);
    const tmp = arr[i];
    arr[i] = arr[j];
    arr[j] = tmp;
  }
  // Guarantee not identical to original order when length >= 2
  const identical = arr.every((val, idx) => val === items[idx]);
  if (identical) {
    const first = arr.shift();
    if (first !== undefined) arr.push(first);
  }
  return arr;
}

export function DeutschLearningGamesSection({
  currentUser = null,
}: DeutschLearningGamesSectionProps) {
  const [localStore, setLocalStore] = useState<DeutschGamesProgressStore>(() =>
    loadLocalDeutschGamesProgress()
  );
  const [activeGameId, setActiveGameId] = useState<DeutschGameId | null>(null);
  const [itemIndex, setItemIndex] = useState(0);

  // MC & Picture & Hoeren selection state
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  // Artikel selection state
  const [selectedArticle, setSelectedArticle] = useState<'der' | 'die' | 'das' | null>(null);
  // Satzbau state
  const [pickedTokenIndices, setPickedTokenIndices] = useState<number[]>([]);
  const [satzbauChecked, setSatzbauChecked] = useState<'idle' | 'correct' | 'wrong'>('idle');
  // Paraphrase Memory state (2 rounds of 4 pairs)
  const [memoryRound, setMemoryRound] = useState<0 | 1>(0);
  const [selectedLeftId, setSelectedLeftId] = useState<string | null>(null);
  const [matchedPairIds, setMatchedPairIds] = useState<string[]>([]);
  const [wrongPairFlash, setWrongPairFlash] = useState<string | null>(null);
  // Hoerverstehen TTS & transcript state
  const [showTranscript, setShowTranscript] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);

  const stageRef = useRef<HTMLDivElement | null>(null);

  const userProgressMap =
    currentUser && 'progressMap' in currentUser
      ? ((currentUser as { progressMap?: Record<string, ExerciseProgress> }).progressMap ?? null)
      : null;

  const metricsMap = useMemo(
    () => computeDeutschGamesMetricsMap(localStore, userProgressMap),
    [localStore, userProgressMap]
  );

  const activeSpec: DeutschGameCardSpec | null = useMemo(
    () => DEUTSCH_GAMES_CATALOG.find((g) => g.id === activeGameId) ?? null,
    [activeGameId]
  );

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

  const handleOpenGame = (gameId: DeutschGameId) => {
    if (activeGameId === gameId) {
      stopSpeech();
      setActiveGameId(null);
      return;
    }
    resetItemUi();
    setActiveGameId(gameId);
    setItemIndex(0);
    setMemoryRound(0);
    setSelectedLeftId(null);
    setMatchedPairIds([]);
    setWrongPairFlash(null);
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

  // Scrambled Satzbau tokens for current item
  const currentSatzbau = SATZBAU_ITEMS[itemIndex % SATZBAU_ITEMS.length];
  const scrambledSatzbauTokens = useMemo(
    () => scrambleDeterministic(currentSatzbau.tokens, itemIndex + 2),
    [currentSatzbau, itemIndex]
  );

  // Paraphrase memory round slice (4 pairs per round)
  const memoryRoundPairs = useMemo(
    () => PARAPHRASE_MEMORY_ITEMS.slice(memoryRound * 4, memoryRound * 4 + 4),
    [memoryRound]
  );
  const memoryRightOptions = useMemo(
    () => scrambleDeterministic(memoryRoundPairs, memoryRound + 3),
    [memoryRoundPairs, memoryRound]
  );

  const handleNextItem = (total: number) => {
    resetItemUi();
    setItemIndex((prev) => (prev + 1) % total);
  };

  const handlePrevItem = (total: number) => {
    resetItemUi();
    setItemIndex((prev) => (prev - 1 + total) % total);
  };

  const renderInteractiveStage = () => {
    if (!activeGameId || !activeSpec) return null;
    const metrics = metricsMap[activeGameId];

    // A) Standard MC Games (6 games)
    const mcItems = getMcItemsForGame(activeGameId);
    if (mcItems) {
      const current = mcItems[itemIndex % mcItems.length];
      const answered = selectedOption !== null;
      const isRight = selectedOption === current.correctIndex;

      return (
        <div className="space-y-5">
          <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 sm:p-5 space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-slate-500">
              <span>
                Frage {itemIndex + 1} von {mcItems.length}
              </span>
              <span className="tabular-nums text-[#0F2B5B]">
                Richtig gelöst: {metrics.solvedCount} / {metrics.totalItems}
              </span>
            </div>
            <p className="font-display text-base sm:text-lg font-extrabold text-[#0F2B5B] leading-snug">
              {current.promptDe}
            </p>
            {current.contextDe && (
              <p className="text-sm text-slate-600 italic">{current.contextDe}</p>
            )}
            {current.hintAr && (
              <p dir="rtl" lang="ar" className="text-xs sm:text-sm font-semibold text-[#9A6F00]">
                {current.hintAr}
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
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
                    recordAnswer(activeGameId, current.id, idx === current.correctIndex, mcItems.length);
                  }}
                  className={`min-h-[48px] flex items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left text-sm font-bold transition-colors cursor-pointer disabled:cursor-default ${btnClass}`}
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
              onClick={() => handlePrevItem(mcItems.length)}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 px-3.5 py-2 text-xs font-bold text-[#0F2B5B] cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              <span>Zurück</span>
            </button>
            <button
              type="button"
              data-testid="game-next-btn"
              onClick={() => handleNextItem(mcItems.length)}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-[#0F2B5B] hover:bg-[#163870] px-4 py-2 text-xs font-extrabold text-white cursor-pointer"
            >
              <span>Nächste Aufgabe</span>
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      );
    }

    // B) Artikel (der / die / das)
    if (activeGameId === 'artikel') {
      const current = ARTIKEL_ITEMS[itemIndex % ARTIKEL_ITEMS.length];
      const answered = selectedArticle !== null;
      const isRight = selectedArticle === current.correctArticle;

      return (
        <div className="space-y-5">
          <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-5 text-center space-y-2">
            <p className="text-xs font-bold text-slate-500">
              Nomen {itemIndex + 1} von {ARTIKEL_ITEMS.length} · Welcher Artikel passt?
            </p>
            <p className="font-display text-2xl sm:text-3xl font-extrabold text-[#0F2B5B]">
              {answered ? `${current.correctArticle} ${current.word}` : `___ ${current.word}`}
            </p>
            <p dir="rtl" lang="ar" className="text-sm font-bold text-[#9A6F00]">
              {current.arabic}
            </p>
            {current.plural && (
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
                    recordAnswer('artikel', current.id, art === current.correctArticle, ARTIKEL_ITEMS.length);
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
                {current.ruleTipDe}
              </p>
              <p className="text-xs opacity-90">Beispiel: „{current.exampleDe}“</p>
            </div>
          )}

          <div className="flex items-center justify-between gap-3 pt-2 border-t border-slate-100">
            <button
              type="button"
              onClick={() => handlePrevItem(ARTIKEL_ITEMS.length)}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 px-3.5 py-2 text-xs font-bold text-[#0F2B5B] cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              <span>Zurück</span>
            </button>
            <button
              type="button"
              data-testid="game-next-btn"
              onClick={() => handleNextItem(ARTIKEL_ITEMS.length)}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-[#0F2B5B] hover:bg-[#163870] px-4 py-2 text-xs font-extrabold text-white cursor-pointer"
            >
              <span>Nächstes Nomen</span>
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      );
    }

    // C) Satzbau (interactive word-tile ordering)
    if (activeGameId === 'satzbau') {
      const builtTokens = pickedTokenIndices.map((idx) => scrambledSatzbauTokens[idx]);
      const builtSentence = builtTokens.join(' ');
      const allPicked = pickedTokenIndices.length === scrambledSatzbauTokens.length;

      return (
        <div className="space-y-5">
          <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 sm:p-5 space-y-1.5">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-slate-500">
              <span>
                Satz {itemIndex + 1} von {SATZBAU_ITEMS.length} · {currentSatzbau.grammarFocusDe}
              </span>
            </div>
            <p className="text-sm font-bold text-[#0F2B5B]">
              Bringe die Satzteile in die richtige deutsche Reihenfolge:
            </p>
            <p dir="rtl" lang="ar" className="text-sm font-bold text-[#9A6F00]">
              {currentSatzbau.promptAr}
            </p>
          </div>

          {/* Target sentence area */}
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
                  {scrambledSatzbauTokens[tokenIdx]}
                </button>
              ))
            )}
          </div>

          {/* Available token pool */}
          <div className="flex flex-wrap gap-2">
            {scrambledSatzbauTokens.map((tok, idx) => {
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
                const isCorrect = builtSentence.trim() === currentSatzbau.solution.trim();
                setSatzbauChecked(isCorrect ? 'correct' : 'wrong');
                recordAnswer('satzbau', currentSatzbau.id, isCorrect, SATZBAU_ITEMS.length);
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
                ? `Hervorragend! „${currentSatzbau.solution}“`
                : `Lösung: „${currentSatzbau.solution}“`}
            </div>
          )}

          <div className="flex items-center justify-between gap-3 pt-2 border-t border-slate-100">
            <button
              type="button"
              onClick={() => handlePrevItem(SATZBAU_ITEMS.length)}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 px-3.5 py-2 text-xs font-bold text-[#0F2B5B] cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              <span>Zurück</span>
            </button>
            <button
              type="button"
              data-testid="game-next-btn"
              onClick={() => handleNextItem(SATZBAU_ITEMS.length)}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-[#0F2B5B] hover:bg-[#163870] px-4 py-2 text-xs font-extrabold text-white cursor-pointer"
            >
              <span>Nächster Satz</span>
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      );
    }

    // D) Paraphrase Memory (pair matching)
    if (activeGameId === 'paraphrase-memory') {
      const roundSolvedCount = memoryRoundPairs.filter((p) => matchedPairIds.includes(p.id)).length;

      return (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-3">
            <div>
              <p className="text-sm font-extrabold text-[#0F2B5B]">
                Runde {memoryRound + 1} von 2 · Verbinde jede Aussage links mit ihrer passenden Paraphrase rechts
              </p>
              <p className="text-xs text-slate-500">
                Gefunden in dieser Runde: {roundSolvedCount} / {memoryRoundPairs.length}
              </p>
            </div>
            <div className="flex items-center gap-1.5">
              {([0, 1] as const).map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => {
                    setMemoryRound(r);
                    setSelectedLeftId(null);
                    setWrongPairFlash(null);
                  }}
                  className={`rounded-lg px-3 py-1.5 text-xs font-extrabold cursor-pointer ${
                    memoryRound === r
                      ? 'bg-[#0F2B5B] text-white'
                      : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  Runde {r + 1}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Left column: original exam statements */}
            <div className="space-y-2.5">
              <p className="text-xs font-extrabold text-slate-500">1. Aussage aus dem Text</p>
              {memoryRoundPairs.map((pair) => {
                const isMatched = matchedPairIds.includes(pair.id);
                const isSelected = selectedLeftId === pair.id;
                return (
                  <button
                    key={`left-${pair.id}`}
                    type="button"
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
                    <span className="block">{pair.statementDe}</span>
                    <span dir="rtl" lang="ar" className="block mt-1 text-[11px] text-[#9A6F00]">
                      {pair.hintAr}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Right column: paraphrases */}
            <div className="space-y-2.5">
              <p className="text-xs font-extrabold text-slate-500">2. Passende Paraphrase wählen</p>
              {memoryRightOptions.map((pair) => {
                const isMatched = matchedPairIds.includes(pair.id);
                const isWrong = wrongPairFlash === pair.id;
                return (
                  <button
                    key={`right-${pair.id}`}
                    type="button"
                    disabled={isMatched || !selectedLeftId}
                    onClick={() => {
                      if (!selectedLeftId) return;
                      const correct = selectedLeftId === pair.id;
                      recordAnswer(
                        'paraphrase-memory',
                        selectedLeftId,
                        correct,
                        PARAPHRASE_MEMORY_ITEMS.length
                      );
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
                    {pair.paraphraseDe}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      );
    }

    // E) Hörverstehen (Local TTS + Transcript + MC)
    if (activeGameId === 'hoerverstehen') {
      const current = HOERVERSTEHEN_GAME_ITEMS[itemIndex % HOERVERSTEHEN_GAME_ITEMS.length];
      const answered = selectedOption !== null;
      const isRight = selectedOption === current.correctIndex;

      return (
        <div className="space-y-5">
          <div className="rounded-xl border border-sky-200 bg-[#F0F9FF] p-4 sm:p-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="text-xs font-bold text-sky-800">
                  Audio {itemIndex + 1} von {HOERVERSTEHEN_GAME_ITEMS.length}
                </p>
                <h4 className="font-display text-base sm:text-lg font-extrabold text-[#0F2B5B]">
                  {current.titleDe}
                </h4>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => speakGerman(current.speakerTextDe, 1.0)}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl bg-[#0F2B5B] hover:bg-[#163870] px-3.5 py-1.5 text-xs font-extrabold text-white cursor-pointer"
                >
                  <Volume2 className="h-4 w-4 text-[#FDE68A]" aria-hidden="true" />
                  <span>{isSpeaking ? 'Läuft… (1.0×)' : 'Abspielen (1.0×)'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => speakGerman(current.speakerTextDe, 0.8)}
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
                „{current.speakerTextDe}“
              </p>
            )}
          </div>

          <p className="font-display text-base font-extrabold text-[#0F2B5B]">{current.questionDe}</p>

          <div className="space-y-2.5">
            {current.options.map((opt, idx) => {
              const isSelected = selectedOption === idx;
              const isCorrectOpt = idx === current.correctIndex;
              let btnClass =
                'border-slate-200 bg-white text-[#0F2B5B] hover:border-[#0F2B5B]/50 hover:bg-[#F8FAFC]';
              if (answered) {
                if (isCorrectOpt) btnClass = 'border-emerald-500 bg-emerald-50 text-emerald-900';
                else if (isSelected) btnClass = 'border-rose-400 bg-rose-50 text-rose-900';
                else btnClass = 'border-slate-200 bg-white text-slate-400';
              }

              return (
                <button
                  key={`${current.id}-${idx}`}
                  type="button"
                  disabled={answered}
                  onClick={() => {
                    setSelectedOption(idx);
                    recordAnswer(
                      'hoerverstehen',
                      current.id,
                      idx === current.correctIndex,
                      HOERVERSTEHEN_GAME_ITEMS.length
                    );
                  }}
                  className={`w-full min-h-[46px] flex items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left text-sm font-bold transition-colors cursor-pointer disabled:cursor-default ${btnClass}`}
                >
                  <span>{opt}</span>
                  {answered && isCorrectOpt && (
                    <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" aria-hidden="true" />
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
              {current.explanationDe}
            </div>
          )}

          <div className="flex items-center justify-between gap-3 pt-2 border-t border-slate-100">
            <button
              type="button"
              onClick={() => handlePrevItem(HOERVERSTEHEN_GAME_ITEMS.length)}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 px-3.5 py-2 text-xs font-bold text-[#0F2B5B] cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              <span>Zurück</span>
            </button>
            <button
              type="button"
              data-testid="game-next-btn"
              onClick={() => handleNextItem(HOERVERSTEHEN_GAME_ITEMS.length)}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-[#0F2B5B] hover:bg-[#163870] px-4 py-2 text-xs font-extrabold text-white cursor-pointer"
            >
              <span>Nächstes Audio</span>
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      );
    }

    // F) Wörter anhand von Bildern (inline pastel SVG)
    const currentPic = WOERTER_BILDER_ITEMS[itemIndex % WOERTER_BILDER_ITEMS.length];
    const picAnswered = selectedOption !== null;
    const picRight = selectedOption === currentPic.correctIndex;

    return (
      <div className="space-y-5">
        <div className="rounded-xl border border-amber-200/80 bg-[#FFFBEB]/60 p-5 flex flex-col items-center text-center gap-3">
          <p className="text-xs font-bold text-slate-500">
            Bild {itemIndex + 1} von {WOERTER_BILDER_ITEMS.length} · Welches deutsche Wort passt zum Bild?
          </p>
          <PictureWordIllustration svgKey={currentPic.svgKey} className="h-28 w-28" />
          <p dir="rtl" lang="ar" className="text-sm font-bold text-[#9A6F00]">
            {currentPic.arabic}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {currentPic.options.map((opt, idx) => {
            const isSelected = selectedOption === idx;
            const isCorrectOpt = idx === currentPic.correctIndex;
            let btnClass =
              'border-slate-200 bg-white text-[#0F2B5B] hover:border-[#0F2B5B]/50 hover:bg-[#F8FAFC]';
            if (picAnswered) {
              if (isCorrectOpt) btnClass = 'border-emerald-500 bg-emerald-50 text-emerald-900';
              else if (isSelected) btnClass = 'border-rose-400 bg-rose-50 text-rose-900';
              else btnClass = 'border-slate-200 bg-white text-slate-400';
            }

            return (
              <button
                key={`${currentPic.id}-${idx}`}
                type="button"
                data-testid={`game-picture-option-${idx}`}
                disabled={picAnswered}
                onClick={() => {
                  setSelectedOption(idx);
                  recordAnswer(
                    'woerter-bilder',
                    currentPic.id,
                    idx === currentPic.correctIndex,
                    WOERTER_BILDER_ITEMS.length
                  );
                }}
                className={`min-h-[48px] flex items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left text-sm font-bold transition-colors cursor-pointer disabled:cursor-default ${btnClass}`}
              >
                <span>{opt}</span>
                {picAnswered && isCorrectOpt && (
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" aria-hidden="true" />
                )}
              </button>
            );
          })}
        </div>

        {picAnswered && (
          <div
            data-testid="game-answer-feedback"
            className={`rounded-xl border px-4 py-3 text-xs sm:text-sm font-semibold ${
              picRight
                ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                : 'border-amber-200 bg-amber-50 text-amber-950'
            }`}
          >
            {currentPic.options[currentPic.correctIndex]} — Beispiel: „{currentPic.exampleDe}“
          </div>
        )}

        <div className="flex items-center justify-between gap-3 pt-2 border-t border-slate-100">
          <button
            type="button"
            onClick={() => handlePrevItem(WOERTER_BILDER_ITEMS.length)}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 px-3.5 py-2 text-xs font-bold text-[#0F2B5B] cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            <span>Zurück</span>
          </button>
          <button
            type="button"
            data-testid="game-next-btn"
            onClick={() => handleNextItem(WOERTER_BILDER_ITEMS.length)}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-[#0F2B5B] hover:bg-[#163870] px-4 py-2 text-xs font-extrabold text-white cursor-pointer"
          >
            <span>Nächstes Bild</span>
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
      className="space-y-6 pt-6 border-t border-slate-200/80"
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

      {/* 5-column pastel-bordered white card grid */}
      <div
        data-testid="deutsch-games-grid"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4"
      >
        {DEUTSCH_GAMES_CATALOG.map((game) => {
          const theme = PASTEL_CARD_THEMES[game.themeId];
          const metrics = metricsMap[game.id];
          const isActive = activeGameId === game.id;

          return (
            <button
              key={game.id}
              type="button"
              aria-pressed={isActive}
              data-testid={`deutsch-game-card-${game.id}`}
              onClick={() => handleOpenGame(game.id)}
              className={`group flex h-full flex-col justify-between gap-4 rounded-2xl border-2 bg-white p-4 text-left transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F2B5B] ${
                isActive
                  ? `${theme.activeRingClass} shadow-sm`
                  : `${theme.borderClass} hover:-translate-y-0.5 hover:shadow-sm`
              }`}
            >
              {/* Top row: Icon + level badge (left) · Rounded count pill (right) */}
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span
                    className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${theme.iconBgClass} ${theme.iconTextClass}`}
                  >
                    {renderGameIcon(game.id)}
                  </span>
                  <span
                    className={`inline-flex items-center rounded-md px-2 py-0.5 text-[11px] font-extrabold tabular-nums ${theme.levelBadgeClass}`}
                  >
                    {game.levelBadge}
                  </span>
                </div>

                <span
                  className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-bold whitespace-nowrap tabular-nums ${theme.countPillClass}`}
                >
                  {game.countPillDe}
                </span>
              </div>

              {/* Middle: Clear bold title (no overloaded description text) */}
              <div className="min-h-[44px] flex flex-col justify-center">
                <h3 className="font-display text-[15px] font-extrabold text-[#0F2B5B] leading-snug">
                  {game.titleDe}
                </h3>
              </div>

              {/* Bottom: Ø Ergebnis + Richtig gelöst + slim progress bar */}
              <div className="space-y-1.5 pt-2.5 border-t border-slate-100">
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
                    {metrics.solvedCount} / {metrics.totalItems}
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
            </button>
          );
        })}
      </div>

      {/* Interactive local game stage */}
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
                <div className="flex items-center gap-2">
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
                </div>
                <p dir="rtl" lang="ar" className="text-xs font-bold text-[#9A6F00]">
                  {activeSpec.titleAr}
                </p>
              </div>
            </div>

            <button
              type="button"
              data-testid="deutsch-game-close-btn"
              onClick={() => {
                stopSpeech();
                setActiveGameId(null);
              }}
              aria-label="Spiel schließen"
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-600 cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          {renderInteractiveStage()}
        </div>
      )}
    </section>
  );
}
