import {
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Lightbulb,
  Lock,
  Mic,
  Play,
  RotateCcw,
  Square,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { STARTER_DICTATIONS } from '../../data/starterDictations';
import type {
  DictationEvaluationResult,
  DictationExercise,
  DictationLevel,
} from '../../types/dictation';
import type { LearningCenterLevel } from '../../types/learningCenter';
import { loadDictationCustomAudio } from '../../utils/dictationAudioStore';
import { listPublishedCustomDictations } from '../../utils/dictationFirestore';
import {
  DICTATION_NORMAL_RATE,
  DICTATION_SENTENCE_PAUSE_MS,
  DICTATION_SLOW_RATE,
  DICTATION_STARTER_LEVELS,
  evaluateDictationAttempt,
  GERMAN_SPECIAL_CHARS,
  insertCharAtSelection,
  splitDictationIntoSentences,
  tokenizeDictationWords,
} from '../../utils/dictationLogic';
import {
  FREE_PREVIEW_BADGE,
  isPreviewItemByIdUnlocked,
} from '../../utils/quickNameAuthLogic';
import {
  playCustomSceneAudio,
  speakGermanText,
  stopGermanSpeech,
  useGermanVoices,
} from './LearningCenterSpeech';

type LevelFilter = 'ALL' | DictationLevel;
type PlaybackMode = 'idle' | 'full' | 'slow-sentences' | 'repeat-sentence';

interface DictationTrainerViewProps {
  initialLevel?: LearningCenterLevel;
  hasFullAccess?: boolean;
  onRequireAuth?: (prompt?: string) => void;
}

export function DictationTrainerView({
  initialLevel,
  hasFullAccess = true,
  onRequireAuth,
}: DictationTrainerViewProps) {
  const [customDictations, setCustomDictations] = useState<DictationExercise[]>([]);
  const [levelFilter, setLevelFilter] = useState<LevelFilter>(() =>
    hasFullAccess && initialLevel && ['A1', 'A2', 'B1', 'B2'].includes(initialLevel)
      ? initialLevel
      : 'ALL'
  );
  const [selectedId, setSelectedId] = useState<string>(STARTER_DICTATIONS[0].id);

  // Audio state
  const [playbackMode, setPlaybackMode] = useState<PlaybackMode>('idle');
  const [activeSentenceIdx, setActiveSentenceIdx] = useState<number>(0);
  const [isPausedBetweenSentences, setIsPausedBetweenSentences] = useState<boolean>(false);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [resolvedCustomAudio, setResolvedCustomAudio] = useState<string | undefined>(undefined);
  const { germanVoices, selectedVoiceURI, selectVoiceURI, formatVoiceLabel } = useGermanVoices();

  // Student input & evaluation state
  const [studentInput, setStudentInput] = useState<string>('');
  const [evaluation, setEvaluation] = useState<DictationEvaluationResult | null>(null);
  const [showOriginalHint, setShowOriginalHint] = useState<boolean>(false);

  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const activeUtteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
  const playbackRunIdRef = useRef<number>(0);
  const pauseTimerRef = useRef<number | null>(null);

  // Load custom Prof. Khalid dictations (localStorage + Firestore)
  useEffect(() => {
    let active = true;
    void listPublishedCustomDictations().then((items) => {
      if (active) setCustomDictations(items);
    });
    return () => {
      active = false;
    };
  }, []);

  const allDictations = useMemo(() => {
    const map = new Map<string, DictationExercise>();
    for (const starter of STARTER_DICTATIONS) {
      map.set(starter.id, starter);
    }
    for (const custom of customDictations) {
      if (custom.published) {
        map.set(custom.id, custom);
      }
    }
    return Array.from(map.values());
  }, [customDictations]);

  const availableLevels = useMemo<DictationLevel[]>(() => {
    const extras: DictationLevel[] = [];
    if (allDictations.some((d) => d.level === 'C1')) extras.push('C1');
    if (allDictations.some((d) => d.level === 'C2')) extras.push('C2');
    return [...DICTATION_STARTER_LEVELS, ...extras];
  }, [allDictations]);

  const filteredDictations = useMemo(() => {
    if (levelFilter === 'ALL') return allDictations;
    return allDictations.filter((d) => d.level === levelFilter);
  }, [allDictations, levelFilter]);

  const freePreviewDictationId = allDictations[0]?.id ?? STARTER_DICTATIONS[0].id;
  const isGuestPreview = !hasFullAccess;

  const activeDictation = useMemo(() => {
    if (!hasFullAccess) {
      return allDictations.find((d) => d.id === freePreviewDictationId) ?? STARTER_DICTATIONS[0];
    }
    return (
      filteredDictations.find((d) => d.id === selectedId) ??
      allDictations.find((d) => d.id === selectedId) ??
      filteredDictations[0] ??
      STARTER_DICTATIONS[0]
    );
  }, [hasFullAccess, freePreviewDictationId, allDictations, filteredDictations, selectedId]);

  const sentences = useMemo(
    () => splitDictationIntoSentences(activeDictation.germanText),
    [activeDictation.germanText]
  );

  const expectedWordCount = useMemo(
    () => tokenizeDictationWords(activeDictation.germanText).length,
    [activeDictation.germanText]
  );

  const typedWordCount = useMemo(
    () => tokenizeDictationWords(studentInput).length,
    [studentInput]
  );

  // Resolve optional custom Prof. Khalid audio from IndexedDB or payload
  useEffect(() => {
    let cancelled = false;
    if (activeDictation.customAudioDataUrl) {
      setResolvedCustomAudio(activeDictation.customAudioDataUrl);
      return;
    }
    if (activeDictation.source !== 'custom') {
      setResolvedCustomAudio(undefined);
      return;
    }
    void loadDictationCustomAudio(activeDictation.id).then((audio) => {
      if (!cancelled) setResolvedCustomAudio(audio);
    });
    return () => {
      cancelled = true;
    };
  }, [activeDictation]);

  const stopAllAudio = useCallback(() => {
    playbackRunIdRef.current += 1;
    if (pauseTimerRef.current !== null) {
      window.clearTimeout(pauseTimerRef.current);
      pauseTimerRef.current = null;
    }
    activeUtteranceRef.current = null;
    stopGermanSpeech();
    setPlaybackMode('idle');
    setIsPausedBetweenSentences(false);
  }, []);

  // Stop speech cleanly on unmount
  useEffect(() => {
    return () => {
      playbackRunIdRef.current += 1;
      if (pauseTimerRef.current !== null) {
        window.clearTimeout(pauseTimerRef.current);
      }
      activeUtteranceRef.current = null;
      stopGermanSpeech();
    };
  }, []);

  const handleSelectDictation = (dictationId: string) => {
    if (!isPreviewItemByIdUnlocked(dictationId, freePreviewDictationId, hasFullAccess)) {
      onRequireAuth?.(
        'لفتح جميع تمارين الإملاء (A1–B2)، أدخل اسمك فقط / Für alle weiteren Diktate gib einfach deinen Namen ein.'
      );
      return;
    }
    stopAllAudio();
    setSelectedId(dictationId);
    setActiveSentenceIdx(0);
    setStudentInput('');
    setEvaluation(null);
    setShowOriginalHint(false);
  };

  const handleSelectLevelFilter = (nextFilter: LevelFilter) => {
    stopAllAudio();
    setLevelFilter(nextFilter);
    if (!hasFullAccess) return;
    const nextList =
      nextFilter === 'ALL'
        ? allDictations
        : allDictations.filter((d) => d.level === nextFilter);
    if (nextList.length > 0 && !nextList.some((d) => d.id === selectedId)) {
      setSelectedId(nextList[0].id);
      setActiveSentenceIdx(0);
      setStudentInput('');
      setEvaluation(null);
      setShowOriginalHint(false);
    }
  };

  // Helper to play a sequence of sentences cleanly with strict single-voice cancel lock
  const runSentenceSequence = useCallback(
    (startIndex: number, rate: number, pauseBetweenMs: number, mode: PlaybackMode) => {
      stopAllAudio();
      if (isMuted || sentences.length === 0) return;

      const myRun = playbackRunIdRef.current;
      setPlaybackMode(mode);

      const speakIndex = (idx: number) => {
        if (playbackRunIdRef.current !== myRun) return;
        if (idx >= sentences.length) {
          setPlaybackMode('idle');
          setIsPausedBetweenSentences(false);
          return;
        }
        setActiveSentenceIdx(idx);
        setIsPausedBetweenSentences(false);

        speakGermanText(sentences[idx], {
          rate,
          voiceURI: selectedVoiceURI || null,
          onUtteranceCreated: (utterance) => {
            activeUtteranceRef.current = utterance;
          },
          onEnd: ({ errored }) => {
            if (playbackRunIdRef.current !== myRun) return;
            activeUtteranceRef.current = null;
            if (errored || idx + 1 >= sentences.length) {
              setPlaybackMode('idle');
              setIsPausedBetweenSentences(false);
              return;
            }
            setIsPausedBetweenSentences(pauseBetweenMs >= 800);
            pauseTimerRef.current = window.setTimeout(() => {
              pauseTimerRef.current = null;
              if (playbackRunIdRef.current !== myRun) return;
              speakIndex(idx + 1);
            }, pauseBetweenMs);
          },
        });
      };

      speakIndex(Math.max(0, Math.min(startIndex, sentences.length - 1)));
    },
    [isMuted, selectedVoiceURI, sentences, stopAllAudio]
  );

  // Button 1: Ganzes Diktat anhören (0.95x oder eigene Prof. Khalid Aufnahme)
  const handlePlayFullDictation = () => {
    if (playbackMode === 'full') {
      stopAllAudio();
      return;
    }
    if (isMuted) {
      setIsMuted(false);
    }
    stopAllAudio();

    if (resolvedCustomAudio) {
      const myRun = playbackRunIdRef.current;
      setPlaybackMode('full');
      setActiveSentenceIdx(0);
      playCustomSceneAudio(resolvedCustomAudio, {
        playbackRate: 1.0,
        onEnd: () => {
          if (playbackRunIdRef.current !== myRun) return;
          setPlaybackMode('idle');
        },
      });
      return;
    }

    runSentenceSequence(0, DICTATION_NORMAL_RATE, 450, 'full');
  };

  // Button 2: Langsam & Satz für Satz anhören (0.75x mit Pausen zwischen den Sätzen)
  const handlePlaySlowSentenceBySentence = () => {
    if (playbackMode === 'slow-sentences') {
      stopAllAudio();
      return;
    }
    if (isMuted) {
      setIsMuted(false);
    }
    runSentenceSequence(0, DICTATION_SLOW_RATE, DICTATION_SENTENCE_PAUSE_MS, 'slow-sentences');
  };

  // Button 3: Aktuellen Satz wiederholen (0.75x)
  const handleRepeatCurrentSentence = (targetIndex?: number) => {
    const idx = Math.max(
      0,
      Math.min(targetIndex ?? activeSentenceIdx, Math.max(0, sentences.length - 1))
    );
    stopAllAudio();
    if (isMuted || sentences.length === 0) return;

    const myRun = playbackRunIdRef.current;
    setActiveSentenceIdx(idx);
    setPlaybackMode('repeat-sentence');
    setIsPausedBetweenSentences(false);

    speakGermanText(sentences[idx], {
      rate: DICTATION_SLOW_RATE,
      voiceURI: selectedVoiceURI || null,
      onUtteranceCreated: (utterance) => {
        activeUtteranceRef.current = utterance;
      },
      onEnd: () => {
        if (playbackRunIdRef.current !== myRun) return;
        activeUtteranceRef.current = null;
        setPlaybackMode('idle');
      },
    });
  };

  const handleToggleMute = () => {
    setIsMuted((prev) => {
      const next = !prev;
      if (next) {
        stopAllAudio();
      }
      return next;
    });
  };

  const handleVoiceChange = (nextUri: string) => {
    stopAllAudio();
    selectVoiceURI(nextUri);
  };

  const handleInsertSpecialChar = (char: string) => {
    const el = textareaRef.current;
    const start = el ? el.selectionStart : studentInput.length;
    const end = el ? el.selectionEnd : studentInput.length;
    const { nextValue, nextCursor } = insertCharAtSelection(studentInput, char, start, end);
    setStudentInput(nextValue);
    window.requestAnimationFrame(() => {
      if (textareaRef.current) {
        textareaRef.current.focus();
        textareaRef.current.setSelectionRange(nextCursor, nextCursor);
      }
    });
  };

  const handleCheckDictation = () => {
    stopAllAudio();
    const result = evaluateDictationAttempt(activeDictation.germanText, studentInput);
    setEvaluation(result);
  };

  const handleResetAttempt = () => {
    stopAllAudio();
    setStudentInput('');
    setEvaluation(null);
    setShowOriginalHint(false);
    setActiveSentenceIdx(0);
    textareaRef.current?.focus();
  };

  const scoreToneClass =
    evaluation && evaluation.percentage >= 85
      ? 'text-emerald-700'
      : evaluation && evaluation.percentage >= 60
        ? 'text-amber-700'
        : 'text-rose-700';

  const scoreBarClass =
    evaluation && evaluation.percentage >= 85
      ? 'bg-emerald-600'
      : evaluation && evaluation.percentage >= 60
        ? 'bg-amber-500'
        : 'bg-rose-600';

  return (
    <div className="space-y-6" data-testid="dictation-trainer-root">
      {/* Section Header + Level Filter */}
      <div className="flex flex-col gap-4 border-b border-slate-200 pb-5 md:flex-row md:items-end md:justify-between">
        <div className="space-y-1">
          <h2 className="font-display text-2xl font-extrabold tracking-tight text-[#0B1426]">
            ✍️ Interaktives Diktat-Training (A1–B2)
          </h2>
          <p dir="rtl" lang="ar" className="text-left text-sm font-semibold text-slate-600">
            تدريب الإملاء التفاعلي مع التصحيح الفوري — استمع واكتب وتدرّب على الإملاء الألماني الصحيح
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Diktat-Niveau filtern"
          className="inline-flex flex-wrap items-center gap-1 rounded-xl bg-slate-100 p-1"
        >
          <button
            type="button"
            role="tab"
            aria-selected={levelFilter === 'ALL'}
            data-testid="dictation-filter-all"
            onClick={() => handleSelectLevelFilter('ALL')}
            className={`rounded-lg px-3 py-1.5 text-xs font-bold transition whitespace-nowrap cursor-pointer ${
              levelFilter === 'ALL'
                ? 'bg-[#0B1426] text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-950'
            }`}
          >
            Alle ({allDictations.length})
          </button>
          {availableLevels.map((lvl) => (
            <button
              key={lvl}
              type="button"
              role="tab"
              aria-selected={levelFilter === lvl}
              data-testid={`dictation-filter-${lvl}`}
              onClick={() => handleSelectLevelFilter(lvl)}
              className={`rounded-lg px-3 py-1.5 text-xs font-bold transition whitespace-nowrap cursor-pointer ${
                levelFilter === lvl
                  ? 'bg-[#0B1426] text-[#FBBF24] shadow-sm'
                  : 'text-slate-600 hover:text-slate-950'
              }`}
            >
              {lvl}
            </button>
          ))}
        </div>
      </div>

      {isGuestPreview && (
        <div
          data-testid="dictation-guest-preview-banner"
          className="flex flex-col gap-3 rounded-xl border border-emerald-200 bg-emerald-50/90 p-4 sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="space-y-1">
            <p className="text-xs font-extrabold text-emerald-800">
              {FREE_PREVIEW_BADGE.combined}
            </p>
            <p dir="rtl" lang="ar" className="text-right text-sm font-bold text-slate-900 sm:text-left">
              يمكنك تجربة تمرين الإملاء الأول مجاناً مع التصحيح الفوري. لفتح باقي التمارين أدخل اسمك فقط.
            </p>
            <p className="text-xs text-slate-600">
              Das 1. Diktat ist kostenlos testbar. Für alle weiteren Diktate (A1–B2) gib einfach deinen Namen ein.
            </p>
          </div>
          {onRequireAuth && (
            <button
              type="button"
              data-testid="dictation-preview-login-btn"
              onClick={() => onRequireAuth()}
              className="shrink-0 rounded-xl bg-[#0B1426] px-4 py-2.5 text-xs font-extrabold text-[#FBBF24] hover:bg-[#162647] transition whitespace-nowrap cursor-pointer"
            >
              دخول بالاسم / Mit Namen anmelden
            </button>
          )}
        </div>
      )}

      {/* Compact 4x2 Dictation Topic Grid */}
      <section aria-label="Diktat-Themen auswählen">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {filteredDictations.map((item) => {
            const isSelected = item.id === activeDictation.id;
            const isFreePreviewCard = isGuestPreview && item.id === freePreviewDictationId;
            const isLockedCard =
              isGuestPreview &&
              !isPreviewItemByIdUnlocked(item.id, freePreviewDictationId, hasFullAccess);
            const sentenceCount = splitDictationIntoSentences(item.germanText).length;
            const wordCount = tokenizeDictationWords(item.germanText).length;
            return (
              <button
                key={item.id}
                type="button"
                data-testid={`dictation-card-${item.id}`}
                data-locked={isLockedCard ? 'true' : 'false'}
                onClick={() => handleSelectDictation(item.id)}
                className={`group flex flex-col justify-between rounded-xl border p-3.5 text-left transition cursor-pointer ${
                  isSelected
                    ? 'border-[#0B1426] bg-[#0B1426] text-white shadow-sm'
                    : isLockedCard
                      ? 'border-slate-200 bg-slate-50/75 text-slate-700 hover:border-amber-400 hover:bg-amber-50/40'
                      : 'border-slate-200 bg-white text-slate-900 hover:border-slate-400 hover:bg-slate-50/70'
                }`}
              >
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-bold">
                    <span
                      className={
                        isSelected
                          ? 'text-[#FBBF24]'
                          : 'text-slate-500'
                      }
                    >
                      {item.level} · {sentenceCount} Sätze · {wordCount} Wörter
                    </span>
                    {isFreePreviewCard && (
                      <span
                        data-testid="dictation-free-preview-badge"
                        className="rounded-md bg-emerald-500/20 px-1.5 py-0.5 text-[10px] font-extrabold text-emerald-300"
                      >
                        {FREE_PREVIEW_BADGE.combined}
                      </span>
                    )}
                    {isLockedCard && (
                      <span className="inline-flex items-center gap-1 text-[10px] font-bold text-amber-700">
                        <Lock className="h-3 w-3 shrink-0" aria-hidden="true" />
                        <span>Login</span>
                      </span>
                    )}
                    {item.source === 'custom' && !isLockedCard && (
                      <span className={isSelected ? 'text-emerald-300' : 'text-emerald-700'}>
                        Prof. Khalid
                      </span>
                    )}
                  </div>
                  <p className="text-sm font-extrabold leading-snug">{item.titleDe}</p>
                </div>
                <p
                  dir="rtl"
                  lang="ar"
                  className={`mt-2 text-xs font-medium leading-snug ${
                    isSelected ? 'text-slate-300' : 'text-slate-500'
                  }`}
                >
                  {item.titleAr}
                </p>
              </button>
            );
          })}
        </div>
      </section>

      {/* Active Dictation Workspace */}
      <section className="rounded-2xl border border-slate-200 bg-white overflow-hidden">
        {/* Top Active Header */}
        <div className="flex flex-col gap-3 border-b border-slate-200 bg-[#0B1426] px-5 py-4 text-white sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-0.5 min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-300">
              <span className="font-extrabold text-[#FBBF24]">Niveau {activeDictation.level}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{sentences.length} Sätze</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{expectedWordCount} Wörter</span>
              {resolvedCustomAudio && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1 font-bold text-emerald-300">
                    <Mic className="h-3.5 w-3.5" aria-hidden="true" />
                    Prof. Khalid Original-Audio
                  </span>
                </>
              )}
            </div>
            <h3 className="text-lg sm:text-xl font-extrabold text-white leading-snug">
              {activeDictation.titleDe}
            </h3>
            <p dir="rtl" lang="ar" className="text-left text-xs sm:text-sm font-medium text-[#FBBF24]">
              {activeDictation.titleAr}
            </p>
          </div>

          {/* Voice + Mute Controls */}
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              data-testid="dictation-mute-btn"
              onClick={handleToggleMute}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-bold transition whitespace-nowrap cursor-pointer ${
                isMuted
                  ? 'border-rose-400/60 bg-rose-500/20 text-rose-100'
                  : 'border-emerald-400/50 bg-emerald-500/15 text-emerald-100 hover:bg-emerald-500/25'
              }`}
            >
              {isMuted ? (
                <>
                  <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Ton Aus</span>
                </>
              ) : (
                <>
                  <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Ton An</span>
                </>
              )}
            </button>

            {germanVoices.length >= 2 && (
              <select
                data-testid="dictation-voice-select"
                aria-label="Deutsche Stimme wählen"
                value={selectedVoiceURI}
                onChange={(e) => handleVoiceChange(e.target.value)}
                className="max-w-[210px] truncate rounded-lg border border-white/20 bg-[#132341] px-2.5 py-2 text-xs font-semibold text-white focus:border-[#FBBF24] focus:outline-none cursor-pointer"
              >
                {germanVoices.map((voice) => (
                  <option key={voice.voiceURI} value={voice.voiceURI}>
                    {formatVoiceLabel(voice)}
                  </option>
                ))}
              </select>
            )}
          </div>
        </div>

        {/* 3 Audio Playback Controls (Zero-Overlap Single Voice) */}
        <div className="border-b border-slate-200 bg-slate-50 px-5 py-4 space-y-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              data-testid="dictation-play-full-btn"
              onClick={handlePlayFullDictation}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs sm:text-sm font-extrabold transition whitespace-nowrap cursor-pointer ${
                playbackMode === 'full'
                  ? 'bg-[#C81E1E] text-white shadow-sm'
                  : 'bg-[#0B1426] text-white hover:bg-slate-800 shadow-sm'
              }`}
            >
              {playbackMode === 'full' ? (
                <>
                  <Square className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                  <span>Wiedergabe stoppen</span>
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5 fill-current text-[#FBBF24]" aria-hidden="true" />
                  <span>Ganzes Diktat anhören (0.95x)</span>
                </>
              )}
            </button>

            <button
              type="button"
              data-testid="dictation-play-slow-btn"
              onClick={handlePlaySlowSentenceBySentence}
              className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-xs sm:text-sm font-extrabold transition whitespace-nowrap cursor-pointer ${
                playbackMode === 'slow-sentences'
                  ? 'border-emerald-600 bg-emerald-600 text-white shadow-sm'
                  : 'border-slate-300 bg-white text-[#0B1426] hover:border-[#0B1426] hover:bg-slate-100'
              }`}
            >
              {playbackMode === 'slow-sentences' ? (
                <>
                  <Square className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                  <span>Langsam stoppen</span>
                </>
              ) : (
                <span>🐢 Langsam &amp; Satz für Satz anhören (0.75x)</span>
              )}
            </button>

            <button
              type="button"
              data-testid="dictation-repeat-sentence-btn"
              onClick={() => handleRepeatCurrentSentence()}
              className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-xs sm:text-sm font-extrabold transition whitespace-nowrap cursor-pointer ${
                playbackMode === 'repeat-sentence'
                  ? 'border-amber-500 bg-[#FBBF24] text-[#0B1426] shadow-sm'
                  : 'border-slate-300 bg-white text-[#0B1426] hover:border-[#0B1426] hover:bg-slate-100'
              }`}
            >
              <span>🔁 Aktuellen Satz wiederholen</span>
            </button>

            {playbackMode !== 'idle' && (
              <button
                type="button"
                data-testid="dictation-stop-btn"
                onClick={stopAllAudio}
                className="inline-flex items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-3 py-2.5 text-xs font-bold text-rose-700 hover:bg-rose-100 transition whitespace-nowrap cursor-pointer"
              >
                <Square className="h-3 w-3 fill-current" aria-hidden="true" />
                <span>Stopp</span>
              </button>
            )}
          </div>

          {/* Sentence Navigator Bar */}
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
            <div className="flex items-center gap-2">
              <button
                type="button"
                data-testid="dictation-prev-sentence-btn"
                disabled={activeSentenceIdx === 0}
                onClick={() => {
                  const prevIdx = Math.max(0, activeSentenceIdx - 1);
                  handleRepeatCurrentSentence(prevIdx);
                }}
                aria-label="Vorheriger Satz"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <span
                data-testid="dictation-sentence-indicator"
                className="font-bold text-[#0B1426] tabular-nums"
              >
                Aktueller Satz: {activeSentenceIdx + 1} / {sentences.length}
              </span>
              <button
                type="button"
                data-testid="dictation-next-sentence-btn"
                disabled={activeSentenceIdx >= sentences.length - 1}
                onClick={() => {
                  const nextIdx = Math.min(sentences.length - 1, activeSentenceIdx + 1);
                  handleRepeatCurrentSentence(nextIdx);
                }}
                aria-label="Nächster Satz"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>

              {isPausedBetweenSentences && (
                <span className="font-semibold text-emerald-700">
                  Kurze Schreibpause vor dem nächsten Satz…
                </span>
              )}
            </div>

            <button
              type="button"
              data-testid="dictation-toggle-arabic-hint-btn"
              onClick={() => setShowOriginalHint((v) => !v)}
              className="text-xs font-bold text-slate-600 underline decoration-slate-300 underline-offset-4 hover:text-[#0B1426] cursor-pointer"
            >
              {showOriginalHint
                ? 'Arabische Bedeutung ausblenden'
                : 'Hilfe: Arabische Bedeutung vorab anzeigen'}
            </button>
          </div>

          {showOriginalHint && (
            <div
              dir="rtl"
              lang="ar"
              className="rounded-xl border border-amber-200 bg-amber-50/70 px-4 py-3 text-sm leading-relaxed text-slate-800"
            >
              <p className="mb-1 text-xs font-extrabold text-amber-900">
                معنى النص بالعربية (للمساعدة أثناء الكتابة):
              </p>
              <p>{activeDictation.arabicTranslation}</p>
            </div>
          )}
        </div>

        {/* Writing Field + German Special Character Bar */}
        <div className="p-5 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-xs font-bold text-slate-600 mr-1">
                Sonderzeichen einfügen:
              </span>
              {GERMAN_SPECIAL_CHARS.map((ch) => (
                <button
                  key={ch}
                  type="button"
                  data-testid={`dictation-char-${ch}`}
                  onMouseDown={(e) => {
                    // Prevent textarea blur so cursor position stays exact
                    e.preventDefault();
                  }}
                  onClick={() => handleInsertSpecialChar(ch)}
                  className="inline-flex h-10 min-w-[40px] items-center justify-center rounded-lg border border-slate-300 bg-slate-50 px-2.5 text-base font-extrabold text-[#0B1426] hover:border-[#0B1426] hover:bg-[#FBBF24]/25 active:scale-95 transition cursor-pointer"
                >
                  {ch}
                </button>
              ))}
            </div>

            <span
              data-testid="dictation-word-counter"
              className="text-xs font-semibold text-slate-500 tabular-nums"
            >
              Geschrieben: <strong className="text-slate-900">{typedWordCount}</strong> /{' '}
              {expectedWordCount} Wörter
            </span>
          </div>

          <textarea
            ref={textareaRef}
            data-testid="dictation-textarea"
            dir="ltr"
            lang="de"
            spellCheck={false}
            autoComplete="off"
            autoCorrect="off"
            autoCapitalize="off"
            rows={6}
            value={studentInput}
            onChange={(e) => setStudentInput(e.target.value)}
            placeholder="Schreibe hier genau, was du hörst… (Die Browser-Rechtschreibprüfung ist deaktiviert, damit du echt trainierst!)"
            aria-label="Diktat-Schreibfeld auf Deutsch"
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3.5 text-base leading-relaxed text-slate-950 placeholder:text-slate-400 focus:border-[#0B1426] focus:ring-2 focus:ring-[#0B1426]/10 focus:outline-none"
          />

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                data-testid="dictation-check-btn"
                onClick={handleCheckDictation}
                disabled={studentInput.trim().length === 0}
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-extrabold text-white shadow-sm hover:bg-emerald-700 disabled:opacity-45 disabled:cursor-not-allowed transition cursor-pointer"
              >
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                <span>Diktat prüfen / تصحيح الإملاء</span>
              </button>

              <button
                type="button"
                data-testid="dictation-reset-btn"
                onClick={handleResetAttempt}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs sm:text-sm font-bold text-slate-700 hover:bg-slate-100 transition cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Neu schreiben</span>
              </button>
            </div>

            <p className="text-xs text-slate-500">
              Tipp: Achte besonders auf Groß- und Kleinschreibung sowie Umlaute (ä, ö, ü, ß).
            </p>
          </div>
        </div>
      </section>

      {/* Automatic Word-by-Word Correction Result */}
      {evaluation && (
        <section
          data-testid="dictation-result-panel"
          aria-live="polite"
          className="rounded-2xl border border-slate-200 bg-white overflow-hidden"
        >
          {/* Score Summary Header */}
          <div className="border-b border-slate-200 bg-slate-50 px-5 py-5 space-y-4">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="space-y-1">
                <p className="text-xs font-bold text-slate-500">
                  Automatische Auswertung · Wort-für-Wort-Korrektur
                </p>
                <div className="flex items-baseline gap-3">
                  <span
                    data-testid="dictation-score-percent"
                    className={`font-display text-3xl sm:text-4xl font-extrabold tabular-nums ${scoreToneClass}`}
                  >
                    {evaluation.percentage} % richtig
                  </span>
                  <span className="text-xs sm:text-sm font-semibold text-slate-600 tabular-nums">
                    ({evaluation.correctWords} von {evaluation.totalExpectedWords} Wörtern exakt)
                  </span>
                </div>
                <p className="text-sm font-semibold text-slate-800">{evaluation.feedbackDe}</p>
                <p dir="rtl" lang="ar" className="text-left text-sm font-medium text-slate-600">
                  {evaluation.feedbackAr}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-x-5 gap-y-2 text-xs shrink-0 border-t border-slate-200 pt-3 sm:border-t-0 sm:border-l sm:pt-0 sm:pl-5">
                <div>
                  <span className="text-slate-500">Richtig</span>
                  <p className="font-mono text-base font-bold text-emerald-700 tabular-nums">
                    {evaluation.correctWords}
                  </p>
                </div>
                <div>
                  <span className="text-slate-500">Groß-/Klein</span>
                  <p className="font-mono text-base font-bold text-amber-700 tabular-nums">
                    {evaluation.caseErrors}
                  </p>
                </div>
                <div>
                  <span className="text-slate-500">Rechtschreibung</span>
                  <p className="font-mono text-base font-bold text-rose-700 tabular-nums">
                    {evaluation.spellingErrors}
                  </p>
                </div>
                <div>
                  <span className="text-slate-500">Fehlend / Extra</span>
                  <p className="font-mono text-base font-bold text-slate-800 tabular-nums">
                    {evaluation.missingWords} / {evaluation.extraWords}
                  </p>
                </div>
              </div>
            </div>

            <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-200">
              <div
                className={`h-full rounded-full transition-all duration-300 ${scoreBarClass}`}
                style={{ width: `${evaluation.percentage}%` }}
              />
            </div>

            {/* Dual-Coded Legend */}
            <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs text-slate-600">
              <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-800">
                <span className="inline-block h-2.5 w-2.5 rounded-sm bg-emerald-600" aria-hidden="true" />
                Grün = Richtig
              </span>
              <span className="inline-flex items-center gap-1.5 font-semibold text-rose-800">
                <span className="inline-block h-2.5 w-2.5 rounded-sm bg-rose-600" aria-hidden="true" />
                Rot durchgestrichen → Grün = Korrektur (Rechtschreibung / Groß-Kleinschreibung)
              </span>
              <span className="inline-flex items-center gap-1.5 font-semibold text-amber-800">
                <span className="inline-block h-2.5 w-2.5 rounded-sm bg-amber-500" aria-hidden="true" />
                Fehlt = Ausgelassenes Wort
              </span>
            </div>
          </div>

          {/* Word-by-Word Annotated Diff */}
          <div className="p-5 space-y-5">
            <div>
              <h4 className="mb-2.5 text-xs font-extrabold uppercase tracking-wider text-slate-500">
                Dein korrigiertes Diktat
              </h4>
              <div
                data-testid="dictation-diff-words"
                dir="ltr"
                lang="de"
                className="flex flex-wrap items-baseline gap-2 rounded-xl border border-slate-200 bg-slate-50/70 p-4 leading-loose"
              >
                {evaluation.items.map((item, idx) => {
                  if (item.status === 'correct') {
                    return (
                      <span
                        key={idx}
                        data-diff-status="correct"
                        className="rounded-md bg-emerald-50 px-2 py-0.5 text-sm font-semibold text-emerald-900 border border-emerald-200"
                      >
                        {item.actual}
                      </span>
                    );
                  }
                  if (item.status === 'case-error' || item.status === 'spelling-error') {
                    return (
                      <span
                        key={idx}
                        data-diff-status={item.status}
                        title={
                          item.status === 'case-error'
                            ? 'Groß-/Kleinschreibung beachten'
                            : 'Rechtschreibfehler'
                        }
                        className="inline-flex items-center gap-1.5 rounded-md border border-rose-200 bg-rose-50/80 px-2 py-0.5 text-sm"
                      >
                        <span className="font-semibold text-rose-700 line-through decoration-2">
                          {item.actual}
                        </span>
                        <span className="text-slate-400" aria-hidden="true">
                          →
                        </span>
                        <span className="font-extrabold text-emerald-800">{item.expected}</span>
                        {item.status === 'case-error' && (
                          <span className="text-[10px] font-bold text-amber-800">(a/A)</span>
                        )}
                      </span>
                    );
                  }
                  if (item.status === 'missing') {
                    return (
                      <span
                        key={idx}
                        data-diff-status="missing"
                        title="Fehlendes Wort"
                        className="inline-flex items-center gap-1 rounded-md border border-dashed border-amber-400 bg-amber-50 px-2 py-0.5 text-sm"
                      >
                        <span className="text-[11px] font-bold text-amber-800">fehlt:</span>
                        <span className="font-extrabold text-emerald-800">{item.expected}</span>
                      </span>
                    );
                  }
                  return (
                    <span
                      key={idx}
                      data-diff-status="extra"
                      title="Zusätzliches Wort (nicht im Original)"
                      className="inline-flex items-center gap-1 rounded-md border border-rose-200 bg-rose-50 px-2 py-0.5 text-sm"
                    >
                      <span className="font-semibold text-rose-700 line-through decoration-2">
                        {item.actual}
                      </span>
                      <span className="text-[10px] font-bold text-rose-700">(extra)</span>
                    </span>
                  );
                })}
              </div>
            </div>

            {/* Original Text + Arabic Translation */}
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
              <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-2">
                <div className="flex items-center gap-2 text-xs font-extrabold text-[#0B1426]">
                  <BookOpen className="h-4 w-4 text-slate-600" aria-hidden="true" />
                  <span>Originaltext (Deutsch)</span>
                </div>
                <p
                  data-testid="dictation-original-text"
                  dir="ltr"
                  lang="de"
                  className="text-sm leading-relaxed text-slate-900"
                >
                  {activeDictation.germanText}
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-2">
                <p
                  dir="rtl"
                  lang="ar"
                  className="text-xs font-extrabold text-[#0B1426]"
                >
                  الترجمة العربية للنص
                </p>
                <p
                  data-testid="dictation-arabic-translation"
                  dir="rtl"
                  lang="ar"
                  className="text-sm leading-relaxed text-slate-800"
                >
                  {activeDictation.arabicTranslation}
                </p>
              </div>
            </div>

            {/* Prof. Khalid Grammar & Spelling Tip */}
            <div
              data-testid="dictation-prof-tip"
              className="rounded-xl border border-amber-200 bg-amber-50/60 p-4 space-y-2"
            >
              <div className="flex items-center gap-2 text-xs font-extrabold text-amber-950">
                <Lightbulb className="h-4 w-4 text-amber-600 shrink-0" aria-hidden="true" />
                <span>Grammatik- &amp; Rechtschreib-Tipp von Prof. Khalid</span>
              </div>
              <p dir="ltr" lang="de" className="text-sm leading-relaxed text-slate-900">
                {activeDictation.tipDe}
              </p>
              <p dir="rtl" lang="ar" className="text-sm leading-relaxed text-slate-700 pt-1 border-t border-amber-200/70">
                {activeDictation.tipAr}
              </p>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
