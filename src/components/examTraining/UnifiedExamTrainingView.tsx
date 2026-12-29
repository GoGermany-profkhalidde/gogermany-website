import {
  ArrowLeft,
  ArrowUp,
  Bookmark,
  BookMarked,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  FileJson,
  Headphones,
  Loader2,
  Lock,
  MessageCircle,
  Moon,
  Pause,
  PenLine,
  Play,
  Puzzle,
  RotateCcw,
  Sparkles,
  Sun,
  Trash2,
  Volume2,
  X,
  XCircle,
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import type {
  SavedVocabItem,
  UnifiedExamLevel,
  UnifiedExamProvider,
  UnifiedExamTabId,
  UnifiedExamThemeSet,
  UnifiedObjectiveQuestion,
  UnifiedTextCard,
  UnifiedWritingEvalResult,
} from '../../types/unifiedExamTraining';
import {
  loadBookmarkedSetIds,
  loadCustomUnifiedExamSets,
  loadExamDarkMode,
  loadSavedExamVocab,
  removeExamVocabItem,
  saveExamDarkMode,
  saveExamVocabItem,
  toggleBookmarkedSetId,
} from '../../utils/unifiedExamCustomStorage';
import { getOesdB2LesenHint } from '../../utils/examProviderModuleRules';
import {
  buildUnifiedExamSetsFor,
  cleanWordToken,
  countGermanWords,
  evaluateObjectiveSection,
  evaluateUnifiedWriting,
  formatCountdownSeconds,
  getOfficialExamDurationMinutes,
  getProviderBadgeLabel,
  getTabLabelDe,
  getTabsForProvider,
  lookupWordTranslation,
  type WordLookupResult,
} from '../../utils/unifiedExamTrainingLogic';
import { BrandLogo } from '../BrandLogo';
import { AdminJsonThemeSetModal } from './AdminJsonThemeSetModal';
import {
  resolveExamTaskFeedback,
  type ExamEvidenceAnchor,
  type ResolvedExamExplanation,
} from '../../utils/examEvidenceEngine';
import { EvidenceExplanationBox } from '../examEvidence/EvidenceExplanationBox';
import {
  EvidenceHighlightedText,
  useEvidenceScrollFlash,
} from '../examEvidence/EvidenceHighlightedText';
import {
  ExerciseBottomActions,
  ExerciseHeaderBanner,
} from '../shared/UnifiedExerciseFrame';

export interface UnifiedExamTrainingViewProps {
  provider: UnifiedExamProvider;
  level: UnifiedExamLevel;
  initialTab?: UnifiedExamTabId;
  hasFullAccess: boolean;
  isAdmin?: boolean;
  onBack: () => void;
  onOpenLogin?: (prompt?: string) => void;
  onCompleteSection?: (tab: UnifiedExamTabId) => void;
}

type FontScaleLevel = 'sm' | 'md' | 'lg';

const GERMAN_UMLAUTS = ['ä', 'ö', 'ü', 'ß', 'Ä', 'Ö', 'Ü'];

function getTabIcon(tab: UnifiedExamTabId) {
  switch (tab) {
    case 'lesen':
      return BookOpen;
    case 'sprachbausteine':
      return Puzzle;
    case 'hoeren':
      return Headphones;
    case 'schreiben':
      return PenLine;
    case 'sprechen':
      return MessageCircle;
  }
}

export function UnifiedExamTrainingView({
  provider,
  level,
  initialTab = 'lesen',
  hasFullAccess,
  isAdmin = false,
  onBack,
  onOpenLogin,
  onCompleteSection,
}: UnifiedExamTrainingViewProps) {
  const [customSets, setCustomSets] = useState<UnifiedExamThemeSet[]>(() =>
    loadCustomUnifiedExamSets()
  );
  const allSets = useMemo(
    () => buildUnifiedExamSetsFor(provider, level, customSets),
    [provider, level, customSets]
  );

  const [selectedSetIndex, setSelectedSetIndex] = useState(0);
  const activeSet = allSets[selectedSetIndex] ?? allSets[0];

  const availableTabs = useMemo(
    () => getTabsForProvider(provider, activeSet),
    [provider, activeSet]
  );

  const [activeTab, setActiveTab] = useState<UnifiedExamTabId>(() =>
    availableTabs.includes(initialTab) ? initialTab : 'lesen'
  );

  // Sync tab if provider/level changes
  useEffect(() => {
    setSelectedSetIndex(0);
  }, [provider, level]);

  useEffect(() => {
    if (!availableTabs.includes(activeTab)) {
      setActiveTab('lesen');
    }
  }, [availableTabs, activeTab]);

  // Global UI controls: Dark mode, Font size, Bookmarks, Vokabel-Merkliste, Mobile pane
  const [isDark, setIsDark] = useState<boolean>(() => loadExamDarkMode());
  const [fontScale, setFontScale] = useState<FontScaleLevel>('md');
  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>(() =>
    loadBookmarkedSetIds()
  );
  const [savedVocab, setSavedVocab] = useState<SavedVocabItem[]>(() =>
    loadSavedExamVocab()
  );
  const [vocabDrawerOpen, setVocabDrawerOpen] = useState(false);
  const [adminJsonOpen, setAdminJsonOpen] = useState(false);
  const [mobilePane, setMobilePane] = useState<'left' | 'right'>('left');

  // Official Countdown Timer
  const officialMinutes = getOfficialExamDurationMinutes(provider, level);
  const [remainingSeconds, setRemainingSeconds] = useState<number>(
    officialMinutes * 60
  );
  const [timerRunning, setTimerRunning] = useState<boolean>(true);

  useEffect(() => {
    setRemainingSeconds(officialMinutes * 60);
    setTimerRunning(true);
  }, [officialMinutes, activeSet.id]);

  useEffect(() => {
    if (!timerRunning) return;
    const id = window.setInterval(() => {
      setRemainingSeconds((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning]);

  // Word translation selection card
  const [selectedWordInfo, setSelectedWordInfo] =
    useState<WordLookupResult | null>(null);
  const [highlightedTextId, setHighlightedTextId] = useState<string | null>(
    null
  );

  // Objective answers & submitted state per section key: `${set.id}:${tab}`
  const sectionKey = `${activeSet.id}:${activeTab}`;
  const [answersBySection, setAnswersBySection] = useState<
    Record<string, Record<string, string>>
  >({});
  const [evaluatedSections, setEvaluatedSections] = useState<
    Record<string, boolean>
  >({});

  // Hören audio state
  const [audioSpeed, setAudioSpeed] = useState<0.8 | 1.0>(1.0);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [activeTranscriptIdx, setActiveTranscriptIdx] = useState(0);
  const [transcriptOpen, setTranscriptOpen] = useState(false);
  const playSessionRef = useRef<number>(0);

  // Schreiben state per set
  const [draftBySet, setDraftBySet] = useState<Record<string, string>>({});
  const [checkedPointsBySet, setCheckedPointsBySet] = useState<
    Record<string, number[]>
  >({});
  const [redemittelOpen, setRedemittelOpen] = useState(true);
  const [writingEvalBySet, setWritingEvalBySet] = useState<
    Record<string, UnifiedWritingEvalResult>
  >({});
  const [evaluatingWriting, setEvaluatingWriting] = useState(false);
  const [showModelSolutionBySet, setShowModelSolutionBySet] = useState<
    Record<string, boolean>
  >({});

  // Sprechen state
  const [activeSpeakingPart, setActiveSpeakingPart] = useState<1 | 2 | 3>(1);
  const [speakingAudioPlaying, setSpeakingAudioPlaying] = useState(false);

  // Stop speech synthesis on unmount or tab/set change
  const stopAllSpeech = () => {
    playSessionRef.current += 1;
    setIsPlayingAudio(false);
    setSpeakingAudioPlaying(false);
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  };

  useEffect(() => {
    stopAllSpeech();
    setSelectedWordInfo(null);
    setTranscriptOpen(false);
    setActiveTranscriptIdx(0);
    setMobilePane('left');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeSet.id, activeTab]);

  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const isSetLocked = !hasFullAccess && !isAdmin && selectedSetIndex > 0;
  const isBookmarked = bookmarkedIds.includes(activeSet.id);
  const providerBadge = getProviderBadgeLabel(provider, level);

  // Font sizing tokens
  const fontClasses =
    fontScale === 'sm'
      ? {
          body: 'text-sm leading-relaxed',
          question: 'text-sm leading-snug',
          option: 'text-xs sm:text-sm',
        }
      : fontScale === 'lg'
      ? {
          body: 'text-lg leading-[1.85]',
          question: 'text-base sm:text-lg leading-relaxed',
          option: 'text-base',
        }
      : {
          body: 'text-[15px] sm:text-base leading-[1.78]',
          question: 'text-[15px] sm:text-base leading-snug',
          option: 'text-sm',
        };

  const toggleDarkMode = () => {
    const next = !isDark;
    setIsDark(next);
    saveExamDarkMode(next);
  };

  const handleToggleBookmark = () => {
    setBookmarkedIds(toggleBookmarkedSetId(activeSet.id));
  };

  const speakGermanText = (text: string, rate = 1.0) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = 'de-DE';
    utter.rate = rate;
    window.speechSynthesis.speak(utter);
  };

  // Hören sequential line player with real timeline scrubbing
  const playListeningFromIndex = (startIndex: number, rate: 0.8 | 1.0 = audioSpeed) => {
    const lines = activeSet.hoeren.transcript;
    if (lines.length === 0) return;

    const sessionId = ++playSessionRef.current;
    setIsPlayingAudio(true);
    setActiveTranscriptIdx(startIndex);

    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      // Graceful fallback timer if speechSynthesis unavailable
      let idx = startIndex;
      const step = () => {
        if (playSessionRef.current !== sessionId) return;
        if (idx >= lines.length) {
          setIsPlayingAudio(false);
          return;
        }
        setActiveTranscriptIdx(idx);
        idx += 1;
        globalThis.setTimeout(step, Math.round(2200 / rate));
      };
      step();
      return;
    }

    window.speechSynthesis.cancel();

    const speakNext = (idx: number) => {
      if (playSessionRef.current !== sessionId) return;
      if (idx >= lines.length) {
        setIsPlayingAudio(false);
        return;
      }
      setActiveTranscriptIdx(idx);
      const line = lines[idx];
      const utter = new SpeechSynthesisUtterance(line.text);
      utter.lang = 'de-DE';
      utter.rate = rate;
      utter.onend = () => {
        if (playSessionRef.current === sessionId) {
          speakNext(idx + 1);
        }
      };
      utter.onerror = () => {
        if (playSessionRef.current === sessionId) {
          setIsPlayingAudio(false);
        }
      };
      window.speechSynthesis.speak(utter);
    };

    speakNext(startIndex);
  };

  const toggleAudioPlayPause = () => {
    if (isPlayingAudio) {
      stopAllSpeech();
    } else {
      const startAt =
        activeTranscriptIdx >= activeSet.hoeren.transcript.length - 1
          ? 0
          : activeTranscriptIdx;
      playListeningFromIndex(startAt, audioSpeed);
    }
  };

  const handleSpeedChange = (nextSpeed: 0.8 | 1.0) => {
    setAudioSpeed(nextSpeed);
    if (isPlayingAudio) {
      playListeningFromIndex(activeTranscriptIdx, nextSpeed);
    }
  };

  // Word click -> lookup & save to Vokabel-Merkliste
  const handleWordClick = (rawToken: string) => {
    const cleaned = cleanWordToken(rawToken);
    if (cleaned.length < 2) return;
    const info = lookupWordTranslation(cleaned);
    setSelectedWordInfo(info);
  };

  const handleSaveWordToMerkliste = (
    word: string,
    translationAr: string,
    explanationDe: string
  ) => {
    const item: SavedVocabItem = {
      id: `v_${Date.now()}_${word.toLowerCase()}`,
      word,
      translationAr,
      explanationDe,
      level,
      sourceSetTitle: activeSet.title,
      savedAt: new Date().toISOString(),
    };
    setSavedVocab(saveExamVocabItem(item));
  };

  const isWordSaved = (word: string) =>
    savedVocab.some(
      (v) => v.word.trim().toLowerCase() === word.trim().toLowerCase()
    );

  // Jump helpers
  const jumpToTextCard = (textId?: string) => {
    if (!textId) return;
    setMobilePane('left');
    setHighlightedTextId(textId);
    window.setTimeout(() => {
      const el = document.getElementById(`unified-text-${textId}`);
      el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 60);
    window.setTimeout(() => {
      setHighlightedTextId((curr) => (curr === textId ? null : curr));
    }, 2200);
  };

  const jumpToQuestionCard = (questionId: string) => {
    setMobilePane('right');
    window.setTimeout(() => {
      const el = document.getElementById(`unified-question-${questionId}`);
      el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 60);
  };

  // Current objective questions (Lesen, Sprachbausteine, Hören)
  const currentObjectiveQuestions: UnifiedObjectiveQuestion[] = useMemo(() => {
    if (activeTab === 'lesen') return activeSet.lesen.questions;
    if (activeTab === 'sprachbausteine')
      return activeSet.sprachbausteine?.questions ?? [];
    if (activeTab === 'hoeren') return activeSet.hoeren.questions;
    return [];
  }, [activeSet, activeTab]);

  const currentAnswers = answersBySection[sectionKey] ?? {};
  const isSectionEvaluated = Boolean(evaluatedSections[sectionKey]);
  const objectiveEval = useMemo(
    () => evaluateObjectiveSection(currentObjectiveQuestions, currentAnswers),
    [currentObjectiveQuestions, currentAnswers]
  );

  const handleSelectOption = (questionId: string, optionKey: string) => {
    if (isSectionEvaluated) return;
    setAnswersBySection((prev) => ({
      ...prev,
      [sectionKey]: {
        ...(prev[sectionKey] ?? {}),
        [questionId]: optionKey,
      },
    }));
  };

  const { activeAnchorId, jumpToEvidence, clearFlash } = useEvidenceScrollFlash();

  useEffect(() => {
    clearFlash();
  }, [sectionKey, clearFlash]);

  const handleEvaluateObjective = () => {
    setEvaluatedSections((prev) => ({ ...prev, [sectionKey]: true }));
    if (activeTab === 'hoeren') {
      setTranscriptOpen(true);
    }
    onCompleteSection?.(activeTab);
  };

  const handleResetObjective = () => {
    clearFlash();
    setAnswersBySection((prev) => ({ ...prev, [sectionKey]: {} }));
    setEvaluatedSections((prev) => ({ ...prev, [sectionKey]: false }));
    if (activeTab === 'hoeren') {
      setTranscriptOpen(false);
    }
  };

  const handleShowEvidenceInText = (anchorId: string) => {
    jumpToEvidence(anchorId, () => {
      setMobilePane('left');
      if (activeTab === 'hoeren') {
        setTranscriptOpen(true);
      }
    });
  };

  // Schreiben helpers
  const currentDraft = draftBySet[activeSet.id] ?? '';
  const currentWordCount = countGermanWords(currentDraft);
  const currentCheckedPoints = checkedPointsBySet[activeSet.id] ?? [];
  const currentWritingEval = writingEvalBySet[activeSet.id] ?? null;
  const showModelSolution = Boolean(showModelSolutionBySet[activeSet.id]);

  const handleToggleContentPoint = (idx: number) => {
    setCheckedPointsBySet((prev) => {
      const existing = prev[activeSet.id] ?? [];
      const next = existing.includes(idx)
        ? existing.filter((i) => i !== idx)
        : [...existing, idx];
      return { ...prev, [activeSet.id]: next };
    });
  };

  const appendToDraft = (snippet: string) => {
    setDraftBySet((prev) => {
      const curr = prev[activeSet.id] ?? '';
      const spacer = curr.length === 0 || curr.endsWith(' ') || curr.endsWith('\n') ? '' : ' ';
      return { ...prev, [activeSet.id]: `${curr}${spacer}${snippet}` };
    });
  };

  const handleEvaluateWriting = async () => {
    setEvaluatingWriting(true);
    try {
      const result = await evaluateUnifiedWriting(activeSet, currentDraft);
      setWritingEvalBySet((prev) => ({ ...prev, [activeSet.id]: result }));
      onCompleteSection?.('schreiben');
    } finally {
      setEvaluatingWriting(false);
    }
  };

  // Render clickable German words for Lesen, Sprachbausteine, and Hören Transkript
  const renderClickableGermanText = (body: string) => {
    const tokens = body.split(/(\s+)/);
    return tokens.map((token, idx) => {
      if (/^\s+$/.test(token)) {
        return <span key={idx}>{token}</span>;
      }
      // Highlight gap markers like [1], [2] in Sprachbausteine
      if (/^\[\d+\][.,!?;:]?$/.test(token)) {
        return (
          <span
            key={idx}
            className="inline-flex items-center rounded-md bg-indigo-100 dark:bg-indigo-900/60 px-1.5 py-0.5 mx-0.5 text-xs font-extrabold text-indigo-800 dark:text-indigo-200 align-baseline"
          >
            {token}
          </span>
        );
      }
      const cleaned = cleanWordToken(token);
      const isSelected =
        selectedWordInfo &&
        cleaned.toLowerCase() === selectedWordInfo.word.toLowerCase();
      return (
        <button
          key={idx}
          type="button"
          onClick={() => handleWordClick(token)}
          className={`inline rounded px-0.5 transition-colors cursor-pointer text-left ${
            isSelected
              ? 'bg-amber-300/80 dark:bg-amber-500/40 text-[#162647] dark:text-white font-semibold'
              : 'hover:bg-amber-100 dark:hover:bg-slate-700/70'
          }`}
        >
          {token}
        </button>
      );
    });
  };

  // Play speaking sample dialogue
  const handlePlaySpeakingDialogue = (
    dialogue: { speaker: string; text: string }[]
  ) => {
    if (speakingAudioPlaying) {
      stopAllSpeech();
      return;
    }
    const sessionId = ++playSessionRef.current;
    setSpeakingAudioPlaying(true);

    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      globalThis.setTimeout(() => setSpeakingAudioPlaying(false), 1800);
      return;
    }
    window.speechSynthesis.cancel();
    const speakTurn = (idx: number) => {
      if (playSessionRef.current !== sessionId) return;
      if (idx >= dialogue.length) {
        setSpeakingAudioPlaying(false);
        return;
      }
      const utter = new SpeechSynthesisUtterance(dialogue[idx].text);
      utter.lang = 'de-DE';
      utter.rate = 0.96;
      utter.onend = () => speakTurn(idx + 1);
      utter.onerror = () => setSpeakingAudioPlaying(false);
      window.speechSynthesis.speak(utter);
    };
    speakTurn(0);
  };

  const activeTexts: UnifiedTextCard[] =
    activeTab === 'lesen'
      ? activeSet.lesen.texts
      : activeTab === 'sprachbausteine'
      ? activeSet.sprachbausteine?.texts ?? []
      : [];

  const unifiedEvidence = useMemo(() => {
    const feedbackById = new Map<string, ResolvedExamExplanation>();
    const anchorsByCardId = new Map<string, ExamEvidenceAnchor[]>();
    const hoerenAnchors: ExamEvidenceAnchor[] = [];

    if (
      !isSectionEvaluated ||
      (activeTab !== 'lesen' && activeTab !== 'sprachbausteine' && activeTab !== 'hoeren')
    ) {
      return { feedbackById, anchorsByCardId, hoerenAnchors };
    }

    const fullHoerenTranscript = activeSet.hoeren.transcript
      .map((l) => l.text)
      .join('\n');
    const allTextsJoined = activeTexts.map((t) => t.body).join('\n');

    for (const q of currentObjectiveQuestions) {
      const res = objectiveEval.itemResults[q.id];
      const rightOpt = q.options.find((o) => o.key === q.correctKey);
      const isTf = q.correctKey === 'richtig' || q.correctKey === 'falsch';
      const correctLabel = isTf
        ? q.correctKey === 'richtig'
          ? 'Richtig (+)'
          : 'Falsch (−)'
        : rightOpt
          ? `${q.correctKey.toUpperCase()}) ${rightOpt.label}`
          : q.correctKey.toUpperCase();

      const targetCard = q.targetTextId
        ? activeTexts.find((c) => c.id === q.targetTextId)
        : undefined;
      const sourceText =
        activeTab === 'hoeren'
          ? fullHoerenTranscript
          : targetCard?.body ?? allTextsJoined;

      const fb = resolveExamTaskFeedback({
        kind:
          activeTab === 'hoeren'
            ? 'hoeren'
            : activeTab === 'sprachbausteine'
              ? 'sprachbausteine-1'
              : 'lesen-2',
        taskNumber: q.number,
        gapNumber: activeTab === 'sprachbausteine' ? q.number : undefined,
        correctAnswerLabel: correctLabel,
        correctAnswerText: rightOpt?.label ?? q.correctKey,
        otherOptions: q.options
          .filter((o) => o.key !== q.correctKey)
          .map((o) => o.label),
        promptText: q.prompt,
        sourceText,
        isTrueFalse: isTf,
        expectedBoolean: isTf ? q.correctKey === 'richtig' : undefined,
        authoredEvidenceQuote: q.evidenceQuote,
        authoredExplanationDe: q.explanationDe,
        authoredExplanationAr: q.explanationAr,
        anchorIdPrefix: `unified-${activeTab}`,
      });

      feedbackById.set(q.id, fb);
      if (fb.evidenceQuote && fb.anchorId) {
        const anchor: ExamEvidenceAnchor = {
          taskNumber: q.number,
          badgeLabel: fb.badgeLabel,
          quote: fb.evidenceQuote,
          anchorId: fb.anchorId,
          isCorrect: res?.isCorrect,
        };
        if (activeTab === 'hoeren') {
          hoerenAnchors.push(anchor);
        } else {
          const cardScope = targetCard?.id ?? '__all__';
          const list = anchorsByCardId.get(cardScope) ?? [];
          list.push(anchor);
          anchorsByCardId.set(cardScope, list);
        }
      }
    }

    return { feedbackById, anchorsByCardId, hoerenAnchors };
  }, [
    isSectionEvaluated,
    activeTab,
    activeSet,
    activeTexts,
    currentObjectiveQuestions,
    objectiveEval,
  ]);

  const activeInstructionsDe =
    activeTab === 'lesen'
      ? activeSet.lesen.instructionsDe
      : activeTab === 'sprachbausteine'
      ? activeSet.sprachbausteine?.instructionsDe ?? ''
      : activeTab === 'hoeren'
      ? activeSet.hoeren.instructionsDe
      : activeTab === 'schreiben'
      ? activeSet.schreiben.instructionsDe
      : activeSet.sprechen.instructionsDe;

  const currentSpeakingSheet =
    activeSet.sprechen.parts.find((p) => p.partNumber === activeSpeakingPart) ??
    activeSet.sprechen.parts[0];

  const leftMobileLabel =
    activeTab === 'hoeren'
      ? 'Audio & Transkript'
      : activeTab === 'schreiben'
      ? 'Aufgabe & Punkte'
      : activeTab === 'sprechen'
      ? 'Prüfungsblatt'
      : 'Texte';

  const rightMobileLabel =
    activeTab === 'schreiben'
      ? 'Text schreiben'
      : activeTab === 'sprechen'
      ? 'Leitfragen & Dialog'
      : `Aufgaben (${objectiveEval.answeredCount}/${objectiveEval.totalCount})`;

  return (
    <div className={isDark ? 'dark' : ''}>
      <div
        data-testid="unified-exam-training-view"
        className="min-h-screen flex flex-col bg-[#F4F6FA] dark:bg-[#0B1120] text-[#162647] dark:text-slate-100 transition-colors"
      >
        {/* ==================== TOP-HEADER (EXACT REFERENCE STRUCTURE) ==================== */}
        <header
          data-testid="unified-top-header"
          className="sticky top-0 z-30 border-b border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-[#0F172A]/95 backdrop-blur-md"
        >
          <div className="mx-auto max-w-[1440px] px-3 sm:px-5 py-2.5 flex flex-wrap items-center justify-between gap-2.5">
            {/* Left: Back + Logo + Provider/Level Badge */}
            <div className="flex items-center gap-2 sm:gap-3 min-w-0">
              <button
                type="button"
                data-testid="unified-back-btn"
                onClick={onBack}
                aria-label="Zurück zur Prüfungsübersicht"
                className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-[#F8FAFC] dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 px-2.5 sm:px-3 text-xs font-extrabold text-[#162647] dark:text-slate-100 cursor-pointer shrink-0"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">Zurück</span>
              </button>

              <div className="shrink-0">
                <BrandLogo
                  variant={isDark ? 'dark' : 'light'}
                  size="sm"
                  showSubtitle={false}
                />
              </div>

              <span
                data-testid="unified-provider-level-badge"
                className={`inline-flex items-center rounded-lg px-2.5 py-1 text-xs font-black tracking-wide shrink-0 ${
                  provider === 'telc'
                    ? 'bg-[#C81E1E] text-white'
                    : provider === 'goethe'
                    ? 'bg-[#D97706] text-white'
                    : 'bg-[#162647] dark:bg-sky-700 text-white'
                }`}
              >
                {providerBadge}
              </span>
            </div>

            {/* Right: Countdown Timer + Vokabel-Merkliste + Dark/Light + Admin JSON */}
            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              {/* Countdown Timer */}
              <div
                data-testid="unified-countdown-timer"
                className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-[#F8FAFC] dark:bg-slate-800 px-2.5 text-xs font-extrabold tabular-nums text-[#162647] dark:text-slate-100"
              >
                <Clock className="h-3.5 w-3.5 text-[#C81E1E]" aria-hidden="true" />
                <span>{formatCountdownSeconds(remainingSeconds)}</span>
                <button
                  type="button"
                  onClick={() => setTimerRunning((r) => !r)}
                  aria-label={timerRunning ? 'Timer pausieren' : 'Timer fortsetzen'}
                  title={timerRunning ? 'Timer pausieren' : 'Timer fortsetzen'}
                  className="ml-0.5 rounded p-0.5 hover:bg-slate-200 dark:hover:bg-slate-700 cursor-pointer"
                >
                  {timerRunning ? (
                    <Pause className="h-3 w-3" aria-hidden="true" />
                  ) : (
                    <Play className="h-3 w-3" aria-hidden="true" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setRemainingSeconds(officialMinutes * 60);
                    setTimerRunning(true);
                  }}
                  aria-label="Timer zurücksetzen"
                  title="Timer zurücksetzen"
                  className="rounded p-0.5 hover:bg-slate-200 dark:hover:bg-slate-700 cursor-pointer"
                >
                  <RotateCcw className="h-3 w-3" aria-hidden="true" />
                </button>
              </div>

              {/* Vokabel-Merkliste with live counter */}
              <button
                type="button"
                data-testid="unified-merkliste-btn"
                onClick={() => setVocabDrawerOpen(true)}
                className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 px-2.5 sm:px-3 text-xs font-extrabold text-[#162647] dark:text-slate-100 cursor-pointer"
              >
                <BookMarked className="h-3.5 w-3.5 text-[#D97706]" aria-hidden="true" />
                <span className="hidden md:inline">Merkliste</span>
                <span
                  data-testid="unified-merkliste-count"
                  className="inline-flex min-w-[20px] h-5 items-center justify-center rounded-md bg-[#162647] dark:bg-amber-500 px-1.5 text-[11px] font-black text-white dark:text-slate-950 tabular-nums"
                >
                  {savedVocab.length}
                </span>
              </button>

              {/* Dark / Light Mode Toggle */}
              <button
                type="button"
                data-testid="unified-darkmode-btn"
                onClick={toggleDarkMode}
                aria-label={isDark ? 'Heller Modus' : 'Dunkler Modus'}
                title={isDark ? 'Heller Modus' : 'Dunkler Modus'}
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-[#162647] dark:text-amber-300 hover:bg-slate-50 dark:hover:bg-slate-700 cursor-pointer"
              >
                {isDark ? (
                  <Sun className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Moon className="h-4 w-4" aria-hidden="true" />
                )}
              </button>

              {/* Admin JSON Theme-Set Shortcut */}
              {isAdmin && (
                <button
                  type="button"
                  data-testid="unified-admin-json-btn"
                  onClick={() => setAdminJsonOpen(true)}
                  className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-[#FEF3C7] dark:bg-amber-500/20 border border-amber-300 dark:border-amber-500/40 px-2.5 text-xs font-extrabold text-[#162647] dark:text-amber-200 hover:bg-amber-200/70 cursor-pointer"
                >
                  <FileJson className="h-3.5 w-3.5 text-[#B45309] dark:text-amber-300" aria-hidden="true" />
                  <span className="hidden sm:inline">+ JSON-Set</span>
                </button>
              )}
            </div>
          </div>

          {/* Horizontal Swipeable Exam-Part Tabs */}
          <div className="border-t border-slate-100 dark:border-slate-800/90 bg-[#FAFBFE] dark:bg-[#0B1120]/60">
            <div className="mx-auto max-w-[1440px] px-3 sm:px-5">
              <div
                role="tablist"
                aria-label="Prüfungsteile"
                data-testid="unified-exam-tabs"
                className="flex items-center gap-1 overflow-x-auto py-1.5 no-scrollbar"
              >
                {availableTabs.map((tab) => {
                  const Icon = getTabIcon(tab);
                  const isActive = activeTab === tab;
                  return (
                    <button
                      key={tab}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      data-testid={`unified-tab-${tab}`}
                      onClick={() => setActiveTab(tab)}
                      className={`inline-flex h-9 items-center gap-1.5 rounded-xl px-3.5 text-xs sm:text-sm font-extrabold whitespace-nowrap transition-colors cursor-pointer shrink-0 ${
                        isActive
                          ? 'bg-[#162647] dark:bg-sky-600 text-white shadow-xs'
                          : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-slate-800'
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{getTabLabelDe(tab)}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* ==================== SUB-HEADER: ÜBUNGSSET, LESEZEICHEN, AUFGABEN 1..5, A-/A/A+ ==================== */}
          <div
            data-testid="unified-sub-header"
            className="border-t border-slate-200/90 dark:border-slate-800 bg-white dark:bg-[#111B2E]"
          >
            <div className="mx-auto max-w-[1440px] px-3 sm:px-5 py-2.5 flex flex-wrap items-center justify-between gap-2.5">
              {/* Left: ÜBUNGSSET dropdown + Lesezeichen */}
              <div className="flex items-center gap-2 min-w-0 w-full sm:w-auto sm:flex-initial">
                <label
                  htmlFor="unified-set-select"
                  className="hidden sm:inline text-[11px] font-black uppercase tracking-wider text-slate-500 dark:text-slate-400 shrink-0"
                >
                  ÜBUNGSSET:
                </label>
                <select
                  id="unified-set-select"
                  data-testid="unified-set-select"
                  value={selectedSetIndex}
                  onChange={(e) => setSelectedSetIndex(Number(e.target.value))}
                  className="h-9 flex-1 sm:flex-initial sm:max-w-[360px] min-w-0 rounded-xl border border-slate-300 dark:border-slate-700 bg-[#F8FAFC] dark:bg-slate-800 px-3 text-xs sm:text-sm font-bold text-[#162647] dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#162647]"
                >
                  {allSets.map((set, idx) => {
                    const locked = !hasFullAccess && !isAdmin && idx > 0;
                    return (
                      <option key={set.id} value={idx}>
                        {`Set ${set.setNumber}: ${set.title}${
                          set.isCustomAdmin ? ' (Admin)' : ''
                        }${locked ? ' 🔒' : ''}`}
                      </option>
                    );
                  })}
                </select>

                <button
                  type="button"
                  data-testid="unified-bookmark-btn"
                  onClick={handleToggleBookmark}
                  aria-label="Übungsset als Lesezeichen speichern"
                  title="Lesezeichen"
                  className={`inline-flex h-9 items-center gap-1.5 rounded-xl border px-2.5 text-xs font-bold transition-colors cursor-pointer shrink-0 ${
                    isBookmarked
                      ? 'border-amber-400 bg-amber-50 dark:bg-amber-500/20 text-amber-800 dark:text-amber-300'
                      : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700'
                  }`}
                >
                  <Bookmark
                    className={`h-3.5 w-3.5 ${isBookmarked ? 'fill-current' : ''}`}
                    aria-hidden="true"
                  />
                  <span className="hidden md:inline">
                    {isBookmarked ? 'Gemerkt' : 'Lesezeichen'}
                  </span>
                </button>
              </div>

              {/* Center: Aufgaben-Direktwahl (1, 2, 3, 4, 5 ...) */}
              {currentObjectiveQuestions.length > 0 && (
                <div
                  data-testid="unified-question-jumps"
                  className="flex items-center gap-1 overflow-x-auto"
                >
                  <span className="hidden xl:inline text-[11px] font-extrabold uppercase tracking-wide text-slate-400 mr-1">
                    Aufgaben:
                  </span>
                  {currentObjectiveQuestions.map((q) => {
                    const res = objectiveEval.itemResults[q.id];
                    const answered = Boolean(currentAnswers[q.id]);
                    let btnStyle =
                      'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-[#162647] dark:text-slate-200 hover:border-[#162647]';
                    if (isSectionEvaluated && res) {
                      if (res.isCorrect) {
                        btnStyle = 'border-emerald-500 bg-emerald-600 text-white';
                      } else if (res.selectedKey === null) {
                        btnStyle =
                          'border-amber-300 dark:border-amber-600 bg-amber-100 dark:bg-amber-900/50 text-amber-900 dark:text-amber-200';
                      } else {
                        btnStyle = 'border-rose-500 bg-rose-600 text-white';
                      }
                    } else if (answered) {
                      btnStyle =
                        'border-[#162647] dark:border-sky-500 bg-[#162647] dark:bg-sky-600 text-white';
                    }
                    return (
                      <button
                        key={q.id}
                        type="button"
                        data-testid={`unified-jump-q-${q.number}`}
                        onClick={() => jumpToQuestionCard(q.id)}
                        className={`inline-flex h-8 w-8 items-center justify-center rounded-lg border text-xs font-extrabold tabular-nums transition-colors cursor-pointer shrink-0 ${btnStyle}`}
                      >
                        {q.number}
                      </button>
                    );
                  })}
                </div>
              )}

              {/* Right: Font size buttons A-, A, A+ */}
              <div
                role="group"
                aria-label="Schriftgröße anpassen"
                data-testid="unified-font-controls"
                className="inline-flex items-center rounded-xl border border-slate-200 dark:border-slate-700 bg-[#F8FAFC] dark:bg-slate-800 p-0.5 shrink-0"
              >
                {(
                  [
                    { id: 'sm', label: 'A-' },
                    { id: 'md', label: 'A' },
                    { id: 'lg', label: 'A+' },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    data-testid={`unified-font-${item.id}`}
                    onClick={() => setFontScale(item.id)}
                    className={`h-7 min-w-[32px] px-2 rounded-lg text-xs font-extrabold transition-colors cursor-pointer ${
                      fontScale === item.id
                        ? 'bg-[#162647] dark:bg-sky-600 text-white'
                        : 'text-slate-600 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-700'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Mobile Split-Screen Pane Switcher */}
          <div className="lg:hidden border-t border-slate-200 dark:border-slate-800 bg-[#F4F6FA] dark:bg-[#0B1120] px-3 py-2">
            <div
              data-testid="unified-mobile-pane-switcher"
              className="grid grid-cols-2 gap-1.5 rounded-xl bg-white dark:bg-slate-900 p-1 border border-slate-200 dark:border-slate-700"
            >
              <button
                type="button"
                data-testid="mobile-pane-left-btn"
                onClick={() => setMobilePane('left')}
                className={`h-9 rounded-lg text-xs font-extrabold transition-colors cursor-pointer ${
                  mobilePane === 'left'
                    ? 'bg-[#162647] dark:bg-sky-600 text-white'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                {leftMobileLabel}
              </button>
              <button
                type="button"
                data-testid="mobile-pane-right-btn"
                onClick={() => setMobilePane('right')}
                className={`h-9 rounded-lg text-xs font-extrabold transition-colors cursor-pointer ${
                  mobilePane === 'right'
                    ? 'bg-[#162647] dark:bg-sky-600 text-white'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                {rightMobileLabel}
              </button>
            </div>
          </div>
        </header>

        {/* ==================== MAIN SPLIT-SCREEN WORKSPACE ==================== */}
        <main className="mx-auto w-full max-w-[1440px] flex-1 px-3 sm:px-5 py-4 sm:py-6">
          {/* Guest Lock Banner for Set 2..15 */}
          {isSetLocked ? (
            <div
              data-testid="unified-set-locked-card"
              className="mx-auto max-w-xl rounded-2xl border border-amber-300 dark:border-amber-500/40 bg-white dark:bg-[#131D31] p-6 sm:p-8 text-center shadow-sm space-y-4 my-8"
            >
              <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300">
                <Lock className="h-6 w-6" aria-hidden="true" />
              </div>
              <div className="space-y-1.5">
                <h2 className="font-display text-xl font-extrabold text-[#162647] dark:text-white">
                  Set {activeSet.setNumber}: {activeSet.title}
                </h2>
                <p className="text-sm text-slate-600 dark:text-slate-300">
                  Set 1 ist für jeden Schüler komplett kostenlos testbar. Melde dich an, um alle 15 realistischen Prüfungsthemen für {providerBadge} freizuschalten!
                </p>
                <p dir="rtl" className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  المجموعة الأولى مجانية بالكامل — سجّل دخولك لفتح جميع المجموعات الـ 15 لهذا المستوى.
                </p>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setSelectedSetIndex(0)}
                  className="h-10 rounded-xl border border-slate-300 dark:border-slate-700 px-4 text-xs font-extrabold text-[#162647] dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
                >
                  Zurück zu Set 1 (Kostenlos)
                </button>
                {onOpenLogin && (
                  <button
                    type="button"
                    data-testid="unified-unlock-login-btn"
                    onClick={() =>
                      onOpenLogin(
                        `Melde dich an, um alle 15 Themen-Sets für ${providerBadge} freizuschalten.`
                      )
                    }
                    className="h-10 rounded-xl bg-[#162647] hover:bg-[#1E3561] dark:bg-amber-500 dark:hover:bg-amber-400 px-5 text-xs font-extrabold text-white dark:text-slate-950 cursor-pointer"
                  >
                    Jetzt anmelden &amp; freischalten
                  </button>
                )}
              </div>
            </div>
          ) : (
            <div className="space-y-5">
              {/* FULL-WIDTH ROUNDED COLORED HEADER BANNER */}
              <ExerciseHeaderBanner
                eyebrow={`${providerBadge} · Set ${activeSet.setNumber} · ${activeSet.domainLabelDe}`}
                title={`${getTabLabelDe(activeTab)} – ${activeSet.title}`}
                subtitleDe={activeInstructionsDe}
                tone="navy"
                testId="unified-exam-banner"
                rightSlot={
                  (activeTab === 'lesen' ||
                    activeTab === 'sprachbausteine' ||
                    (activeTab === 'hoeren' && isSectionEvaluated && transcriptOpen)) ? (
                    <span className="rounded-xl border border-amber-300/40 bg-amber-400/20 px-3 py-1.5 text-xs font-extrabold text-amber-100">
                      Wort anklicken = Übersetzen &amp; Merken
                    </span>
                  ) : undefined
                }
              />

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-start">
              {/* ==================== LEFT PANE ==================== */}
              <div
                data-testid="unified-left-pane"
                className={`space-y-4 ${
                  mobilePane === 'right' ? 'hidden lg:block' : 'block'
                }`}
              >

                {/* Inline Word Translation Card (shown when any German word is clicked) */}
                {selectedWordInfo && (
                  <div
                    data-testid="unified-word-translation-card"
                    className="rounded-2xl border-2 border-amber-400/80 dark:border-amber-500/60 bg-amber-50/90 dark:bg-[#1B273F] p-4 shadow-sm space-y-2"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="font-display text-base font-extrabold text-[#162647] dark:text-white">
                            {selectedWordInfo.word}
                          </span>
                          <button
                            type="button"
                            onClick={() => speakGermanText(selectedWordInfo.word, 0.9)}
                            aria-label="Wort vorlesen"
                            className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[#162647] dark:text-sky-300 hover:bg-slate-100 cursor-pointer"
                          >
                            <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </div>
                        <p
                          dir="rtl"
                          className="text-sm font-bold text-[#C81E1E] dark:text-amber-300"
                        >
                          {selectedWordInfo.translationAr}
                        </p>
                        <p className="text-xs text-slate-600 dark:text-slate-300">
                          {selectedWordInfo.explanationDe}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setSelectedWordInfo(null)}
                        aria-label="Übersetzung schließen"
                        className="rounded-lg p-1 text-slate-500 hover:bg-amber-200/50 dark:hover:bg-slate-700 cursor-pointer"
                      >
                        <X className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>

                    <div className="flex items-center justify-end pt-1">
                      <button
                        type="button"
                        data-testid="unified-save-word-btn"
                        disabled={isWordSaved(selectedWordInfo.word)}
                        onClick={() =>
                          handleSaveWordToMerkliste(
                            selectedWordInfo.word,
                            selectedWordInfo.translationAr,
                            selectedWordInfo.explanationDe
                          )
                        }
                        className={`inline-flex h-8 items-center gap-1.5 rounded-lg px-3 text-xs font-extrabold transition-colors cursor-pointer ${
                          isWordSaved(selectedWordInfo.word)
                            ? 'bg-emerald-600 text-white cursor-default'
                            : 'bg-[#162647] hover:bg-[#1E3561] dark:bg-amber-500 dark:hover:bg-amber-400 text-white dark:text-slate-950'
                        }`}
                      >
                        {isWordSaved(selectedWordInfo.word) ? (
                          <>
                            <Check className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>In Merkliste gespeichert</span>
                          </>
                        ) : (
                          <>
                            <BookMarked className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>In Merkliste speichern</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                )}

                {/* LEFT: LESEN & SPRACHBAUSTEINE NUMBERED TEXT CARDS */}
                {(activeTab === 'lesen' || activeTab === 'sprachbausteine') && (
                  <div className="space-y-4">
                    {getOesdB2LesenHint(provider, level, activeTab) && (
                      <div
                        data-testid="unified-oesd-b2-lesen-note"
                        className="rounded-2xl border border-amber-200/90 bg-amber-50/90 dark:bg-amber-950/30 dark:border-amber-700/60 px-4 py-3 text-xs sm:text-sm font-semibold text-[#78350F] dark:text-amber-200"
                      >
                        {getOesdB2LesenHint(provider, level, activeTab)}
                      </div>
                    )}
                    {activeTexts.map((card) => {
                      const isHighlighted = highlightedTextId === card.id;
                      return (
                        <article
                          key={card.id}
                          id={`unified-text-${card.id}`}
                          data-testid={`unified-text-card-${card.id}`}
                          className={`rounded-2xl border border-l-4 bg-white dark:bg-[#131D31] p-5 shadow-xs transition-all ${
                            isHighlighted
                              ? 'border-[#C81E1E] border-l-[#C81E1E] ring-2 ring-[#C81E1E]/30 dark:border-amber-400 dark:ring-amber-400/30'
                              : 'border-slate-200/90 dark:border-slate-700/80 border-l-[#25509A]'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2 mb-2.5">
                            <span className="inline-flex items-center rounded-lg bg-[#162647] dark:bg-sky-700 px-2.5 py-0.5 text-xs font-black text-white">
                              {card.label}
                            </span>
                            <button
                              type="button"
                              onClick={() => speakGermanText(card.body, 0.95)}
                              className="inline-flex h-7 items-center gap-1 rounded-lg border border-slate-200 dark:border-slate-700 px-2 text-[11px] font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
                            >
                              <Volume2 className="h-3.5 w-3.5 text-[#C81E1E]" aria-hidden="true" />
                              <span>Vorlesen</span>
                            </button>
                          </div>
                          <h2 className="font-display text-base sm:text-lg font-extrabold text-[#162647] dark:text-white mb-2">
                            {card.title}
                          </h2>
                          <p
                            className={`${fontClasses.body} text-slate-700 dark:text-slate-200`}
                          >
                            <EvidenceHighlightedText
                              text={card.body}
                              anchors={
                                isSectionEvaluated
                                  ? [
                                      ...(unifiedEvidence.anchorsByCardId.get(card.id) ?? []),
                                      ...(unifiedEvidence.anchorsByCardId.get('__all__') ?? []),
                                    ]
                                  : []
                              }
                              activeAnchorId={activeAnchorId}
                              isDark={isDark}
                              renderInnerText={(slice) => renderClickableGermanText(slice)}
                              keyPrefix={`unified-card-${card.id}`}
                            />
                          </p>
                        </article>
                      );
                    })}
                  </div>
                )}

                {/* LEFT: HÖREN AUDIO PLAYER + POST-EVALUATION TRANSKRIPT */}
                {activeTab === 'hoeren' && (
                  <div className="space-y-4">
                    <div
                      data-testid="unified-audio-player"
                      className="rounded-2xl border border-slate-200/90 dark:border-slate-700/80 bg-white dark:bg-[#131D31] p-5 shadow-xs space-y-4"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="space-y-1">
                          <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#FEF2F2] dark:bg-rose-500/20 px-2.5 py-0.5 text-xs font-extrabold text-[#C81E1E] dark:text-rose-300">
                            <Headphones className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Hörverstehen · Audio</span>
                          </span>
                          <h2 className="font-display text-base sm:text-lg font-extrabold text-[#162647] dark:text-white">
                            {activeSet.hoeren.audioTitle}
                          </h2>
                        </div>
                        <span className="text-xs font-extrabold text-slate-500 dark:text-slate-400 tabular-nums">
                          {activeSet.hoeren.audioDurationLabel}
                        </span>
                      </div>

                      {/* Controls: Play/Pause, Replay, Speed 0.8x / 1.0x */}
                      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-[#F4F6FA] dark:bg-slate-800/80 p-3.5">
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            data-testid="unified-audio-play-btn"
                            onClick={toggleAudioPlayPause}
                            className="inline-flex h-11 items-center gap-2 rounded-xl bg-[#C81E1E] hover:bg-[#A61717] px-4 text-xs sm:text-sm font-extrabold text-white shadow-xs cursor-pointer"
                          >
                            {isPlayingAudio ? (
                              <>
                                <Pause className="h-4 w-4" aria-hidden="true" />
                                <span>Pause</span>
                              </>
                            ) : (
                              <>
                                <Play className="h-4 w-4" aria-hidden="true" />
                                <span>Abspielen</span>
                              </>
                            )}
                          </button>

                          <button
                            type="button"
                            onClick={() => playListeningFromIndex(0, audioSpeed)}
                            aria-label="Von vorne abspielen"
                            title="Von vorne abspielen"
                            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-[#162647] dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 cursor-pointer"
                          >
                            <RotateCcw className="h-4 w-4" aria-hidden="true" />
                          </button>
                        </div>

                        {/* Speed Selector 0.8x / 1.0x */}
                        <div
                          role="group"
                          aria-label="Wiedergabegeschwindigkeit"
                          className="inline-flex items-center gap-1 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-1"
                        >
                          {([0.8, 1.0] as const).map((spd) => (
                            <button
                              key={spd}
                              type="button"
                              data-testid={`unified-audio-speed-${spd === 0.8 ? '08' : '10'}`}
                              onClick={() => handleSpeedChange(spd)}
                              className={`h-8 px-3 rounded-lg text-xs font-extrabold tabular-nums transition-colors cursor-pointer ${
                                audioSpeed === spd
                                  ? 'bg-[#162647] dark:bg-sky-600 text-white'
                                  : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                              }`}
                            >
                              {spd.toFixed(1)}x
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Timeline Scrubber across audio segments */}
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-[11px] font-bold text-slate-500 dark:text-slate-400">
                          <span>
                            Abschnitt {Math.min(activeTranscriptIdx + 1, activeSet.hoeren.transcript.length)} von{' '}
                            {activeSet.hoeren.transcript.length}
                          </span>
                          <span>
                            {isPlayingAudio ? 'Wiedergabe läuft …' : 'Bereit zum Anhören'}
                          </span>
                        </div>
                        <input
                          type="range"
                          aria-label="Audio-Zeitleiste"
                          data-testid="unified-audio-scrubber"
                          min={0}
                          max={Math.max(0, activeSet.hoeren.transcript.length - 1)}
                          step={1}
                          value={activeTranscriptIdx}
                          onChange={(e) => {
                            const nextIdx = Number(e.target.value);
                            setActiveTranscriptIdx(nextIdx);
                            if (isPlayingAudio) {
                              playListeningFromIndex(nextIdx, audioSpeed);
                            }
                          }}
                          className="w-full accent-[#C81E1E] cursor-pointer"
                        />
                        <div className="flex gap-1.5">
                          {activeSet.hoeren.transcript.map((seg, idx) => (
                            <button
                              key={seg.id}
                              type="button"
                              onClick={() => playListeningFromIndex(idx, audioSpeed)}
                              className={`h-2 flex-1 rounded-full transition-colors cursor-pointer ${
                                idx <= activeTranscriptIdx
                                  ? 'bg-[#C81E1E]'
                                  : 'bg-slate-200 dark:bg-slate-700'
                              }`}
                              title={`Ab Abschnitt ${idx + 1} (${seg.speaker}) abspielen`}
                            />
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Transkript Box (ONLY revealed after Prüfung auswerten!) */}
                    <div
                      data-testid="unified-transcript-box"
                      className="rounded-2xl border border-slate-200/90 dark:border-slate-700/80 bg-white dark:bg-[#131D31] p-5 shadow-xs space-y-3"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="font-display text-sm sm:text-base font-extrabold text-[#162647] dark:text-white">
                          Transkript zum Hörtext
                        </h3>
                        {isSectionEvaluated ? (
                          <button
                            type="button"
                            data-testid="unified-toggle-transcript-btn"
                            onClick={() => setTranscriptOpen((o) => !o)}
                            className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-[#162647] dark:bg-sky-600 px-3 text-xs font-extrabold text-white cursor-pointer"
                          >
                            <span>
                              {transcriptOpen ? 'Transkript ausblenden' : 'Transkript anzeigen'}
                            </span>
                            {transcriptOpen ? (
                              <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                            ) : (
                              <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                            )}
                          </button>
                        ) : (
                          <span className="inline-flex items-center gap-1 rounded-lg bg-slate-100 dark:bg-slate-800 px-2.5 py-1 text-[11px] font-bold text-slate-500 dark:text-slate-400">
                            <Lock className="h-3 w-3" aria-hidden="true" />
                            <span>Nach Auswertung verfügbar</span>
                          </span>
                        )}
                      </div>

                      {!isSectionEvaluated ? (
                        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                          Wie in der echten Prüfung bleibt das Transkript während des Hörens verborgen. Klicke rechts auf <strong>„Prüfung auswerten“</strong>, um den gesamten Hörtext mit Klick-Übersetzung einzublenden.
                        </p>
                      ) : transcriptOpen ? (
                        <div className="space-y-3 pt-1">
                          {activeSet.hoeren.transcript.map((line, idx) => (
                            <div
                              key={line.id}
                              className={`rounded-xl border p-3.5 transition-colors ${
                                idx === activeTranscriptIdx && isPlayingAudio
                                  ? 'border-[#C81E1E] bg-[#FEF2F2]/60 dark:bg-rose-950/30'
                                  : 'border-slate-200/80 dark:border-slate-700/80 bg-[#F8FAFC] dark:bg-slate-800/60'
                              }`}
                            >
                              <div className="text-xs font-black uppercase tracking-wide text-[#C81E1E] dark:text-amber-300 mb-1">
                                {line.speaker}
                              </div>
                              <p className={`${fontClasses.body} text-slate-700 dark:text-slate-200`}>
                                <EvidenceHighlightedText
                                  text={line.text}
                                  anchors={isSectionEvaluated ? unifiedEvidence.hoerenAnchors : []}
                                  activeAnchorId={activeAnchorId}
                                  isDark={isDark}
                                  renderInnerText={(slice) => renderClickableGermanText(slice)}
                                  keyPrefix={`unified-hv-${line.id}`}
                                />
                              </p>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <p className="text-xs text-emerald-700 dark:text-emerald-300 font-semibold">
                          Auswertung abgeschlossen — du kannst das Transkript jetzt oben einblenden und Wörter direkt speichern.
                        </p>
                      )}
                    </div>
                  </div>
                )}

                {/* LEFT: SCHREIBEN OFFICIAL TASK CARD + INTERACTIVE CHECKLIST + MUSTERLÖSUNG */}
                {activeTab === 'schreiben' && (
                  <div className="space-y-4">
                    <div
                      data-testid="unified-writing-task-card"
                      className="rounded-2xl border border-slate-200/90 dark:border-slate-700/80 bg-white dark:bg-[#131D31] p-5 shadow-xs space-y-4"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex rounded-lg bg-[#FFFBEB] dark:bg-amber-500/20 border border-amber-200 dark:border-amber-500/40 px-2.5 py-0.5 text-xs font-extrabold text-[#B45309] dark:text-amber-300">
                          {activeSet.schreiben.taskType}
                        </span>
                        <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
                          Register: <strong className="text-[#162647] dark:text-slate-100">{activeSet.schreiben.register}</strong> · mind. {activeSet.schreiben.minWords} Wörter
                        </span>
                      </div>

                      <div className="space-y-1.5">
                        <h2 className="font-display text-lg font-extrabold text-[#162647] dark:text-white">
                          {activeSet.schreiben.title}
                        </h2>
                        <p className={`${fontClasses.body} text-slate-700 dark:text-slate-200`}>
                          {activeSet.schreiben.situation}
                        </p>
                        <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                          {activeSet.schreiben.instructionsDe}
                        </p>
                      </div>

                      {/* Interactive Inhaltspunkte-Checkliste */}
                      <div className="space-y-2 pt-1">
                        <div className="flex items-center justify-between">
                          <h3 className="text-xs font-black uppercase tracking-wider text-slate-500 dark:text-slate-400">
                            Inhaltspunkte-Checkliste ({currentCheckedPoints.length}/
                            {activeSet.schreiben.contentPoints.length})
                          </h3>
                        </div>
                        <div className="space-y-2">
                          {activeSet.schreiben.contentPoints.map((point, idx) => {
                            const checked = currentCheckedPoints.includes(idx);
                            return (
                              <button
                                key={idx}
                                type="button"
                                data-testid={`writing-checklist-point-${idx}`}
                                onClick={() => handleToggleContentPoint(idx)}
                                className={`w-full flex items-start gap-2.5 rounded-xl border p-3 text-left text-xs sm:text-sm transition-colors cursor-pointer ${
                                  checked
                                    ? 'border-emerald-300 dark:border-emerald-600 bg-emerald-50/80 dark:bg-emerald-950/30 text-emerald-950 dark:text-emerald-200'
                                    : 'border-slate-200 dark:border-slate-700 bg-[#F8FAFC] dark:bg-slate-800/70 text-[#162647] dark:text-slate-200 hover:border-[#162647]/40'
                                }`}
                              >
                                <span
                                  className={`mt-0.5 inline-flex h-5 w-5 items-center justify-center rounded-md border shrink-0 ${
                                    checked
                                      ? 'border-emerald-600 bg-emerald-600 text-white'
                                      : 'border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900'
                                  }`}
                                >
                                  {checked && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
                                </span>
                                <span className={checked ? 'line-through opacity-85' : 'font-medium'}>
                                  {point}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* Musterlösung anzeigen (after submission) */}
                      <div className="border-t border-slate-200 dark:border-slate-700 pt-4 space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="text-xs font-extrabold text-slate-600 dark:text-slate-300">
                            Offizielle Musterlösung
                          </span>
                          <button
                            type="button"
                            data-testid="writing-model-solution-btn"
                            disabled={!currentWritingEval}
                            onClick={() =>
                              setShowModelSolutionBySet((prev) => ({
                                ...prev,
                                [activeSet.id]: !prev[activeSet.id],
                              }))
                            }
                            className={`inline-flex h-9 items-center gap-1.5 rounded-xl px-3.5 text-xs font-extrabold transition-colors ${
                              currentWritingEval
                                ? 'bg-[#162647] dark:bg-sky-600 hover:bg-[#1E3561] text-white cursor-pointer'
                                : 'bg-slate-100 dark:bg-slate-800 text-slate-400 cursor-not-allowed'
                            }`}
                          >
                            {!currentWritingEval && <Lock className="h-3.5 w-3.5" aria-hidden="true" />}
                            <span>
                              {showModelSolution
                                ? 'Musterlösung ausblenden'
                                : 'Musterlösung anzeigen'}
                            </span>
                          </button>
                        </div>

                        {!currentWritingEval && (
                          <p className="text-xs text-slate-500 dark:text-slate-400">
                            Klicke rechts auf <strong>„Text auswerten“</strong>, um die Musterlösung freizuschalten und direkt mit deinem Text zu vergleichen.
                          </p>
                        )}

                        {currentWritingEval && showModelSolution && (
                          <div
                            data-testid="writing-model-solution-box"
                            className="rounded-xl border border-emerald-200 dark:border-emerald-700/60 bg-emerald-50/70 dark:bg-emerald-950/30 p-4 space-y-2"
                          >
                            <p className="whitespace-pre-line text-sm leading-relaxed text-[#162647] dark:text-slate-100">
                              {activeSet.schreiben.modelSolution}
                            </p>
                            <p className="text-xs font-semibold text-emerald-800 dark:text-emerald-300 pt-1 border-t border-emerald-200/80 dark:border-emerald-800">
                              {activeSet.schreiben.modelSolutionNotesDe}
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                )}

                {/* LEFT: SPRECHEN 3-PART OFFICIAL SHEET */}
                {activeTab === 'sprechen' && (
                  <div className="space-y-3" data-testid="unified-speaking-sheets">
                    {activeSet.sprechen.parts.map((part) => {
                      const selected = activeSpeakingPart === part.partNumber;
                      return (
                        <button
                          key={part.partNumber}
                          type="button"
                          data-testid={`speaking-part-card-${part.partNumber}`}
                          onClick={() => setActiveSpeakingPart(part.partNumber)}
                          className={`w-full rounded-2xl border p-5 text-left transition-all cursor-pointer ${
                            selected
                              ? 'border-[#162647] dark:border-sky-500 bg-white dark:bg-[#131D31] ring-2 ring-[#162647]/15 dark:ring-sky-500/25 shadow-sm'
                              : 'border-slate-200/90 dark:border-slate-700/80 bg-white/80 dark:bg-[#131D31]/70 hover:border-slate-300 dark:hover:border-slate-600'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2 mb-1.5">
                            <span
                              className={`inline-flex rounded-lg px-2.5 py-0.5 text-xs font-black ${
                                selected
                                  ? 'bg-[#C81E1E] text-white'
                                  : 'bg-slate-100 dark:bg-slate-800 text-[#162647] dark:text-slate-200'
                              }`}
                            >
                              Teil {part.partNumber}
                            </span>
                            {selected && (
                              <span className="text-[11px] font-extrabold text-emerald-700 dark:text-emerald-400">
                                Aktiv ausgewählt
                              </span>
                            )}
                          </div>
                          <h2 className="font-display text-base font-extrabold text-[#162647] dark:text-white">
                            {part.title}
                          </h2>
                          <p className="text-xs sm:text-sm font-bold text-[#C81E1E] dark:text-amber-300 mt-1">
                            {part.subtitle}
                          </p>
                          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">
                            {part.taskDescription}
                          </p>
                          <div className="mt-3 flex flex-wrap gap-1.5">
                            {part.exampleTopics.map((topic, i) => (
                              <span
                                key={i}
                                className="rounded-lg border border-slate-200 dark:border-slate-700 bg-[#F8FAFC] dark:bg-slate-800 px-2.5 py-1 text-[11px] font-semibold text-slate-700 dark:text-slate-300"
                              >
                                {topic}
                              </span>
                            ))}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* ==================== RIGHT PANE ==================== */}
              <div
                data-testid="unified-right-pane"
                className={`space-y-4 ${
                  mobilePane === 'left' ? 'hidden lg:block' : 'block'
                }`}
              >
                {/* RIGHT: OBJECTIVE TASKS (LESEN, SPRACHBAUSTEINE, HÖREN) */}
                {(activeTab === 'lesen' ||
                  activeTab === 'sprachbausteine' ||
                  activeTab === 'hoeren') && (
                  <>
                    {/* Instructions + Live Progress Card */}
                    <div className="rounded-2xl border border-slate-200/90 dark:border-slate-700/80 bg-white dark:bg-[#131D31] p-4 sm:p-5 shadow-xs space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-xs font-black uppercase tracking-wider text-slate-500 dark:text-slate-400">
                          Aufgabenstellung · {getTabLabelDe(activeTab)}
                        </span>
                        <span
                          data-testid="unified-progress-counter"
                          className="inline-flex items-center rounded-lg bg-[#EFF6FF] dark:bg-sky-900/50 border border-blue-200/80 dark:border-sky-700 px-2.5 py-1 text-xs font-extrabold text-[#162647] dark:text-sky-200 tabular-nums"
                        >
                          {objectiveEval.answeredCount}/{objectiveEval.totalCount} gelöst
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                        {activeInstructionsDe}
                      </p>
                      <div className="h-2 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-[#162647] dark:bg-sky-500 transition-all"
                          style={{
                            width: `${
                              objectiveEval.totalCount > 0
                                ? Math.round(
                                    (objectiveEval.answeredCount /
                                      objectiveEval.totalCount) *
                                      100
                                  )
                                : 0
                            }%`,
                          }}
                        />
                      </div>
                    </div>

                    {/* Evaluation Summary Banner */}
                    {isSectionEvaluated && (
                      <div
                        data-testid="unified-eval-summary"
                        className={`rounded-2xl border p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3 ${
                          objectiveEval.passed
                            ? 'border-emerald-300 dark:border-emerald-600 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-950 dark:text-emerald-100'
                            : 'border-amber-300 dark:border-amber-600 bg-amber-50 dark:bg-amber-950/40 text-amber-950 dark:text-amber-100'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          {objectiveEval.passed ? (
                            <CheckCircle2 className="h-7 w-7 text-emerald-600 dark:text-emerald-400 shrink-0" />
                          ) : (
                            <XCircle className="h-7 w-7 text-amber-600 dark:text-amber-400 shrink-0" />
                          )}
                          <div>
                            <div className="font-display text-base font-extrabold">
                              Ergebnis: {objectiveEval.correctCount} von{' '}
                              {objectiveEval.totalCount} richtig ({objectiveEval.percent}%)
                            </div>
                            <p className="text-xs opacity-90">
                              {objectiveEval.passed
                                ? 'Sehr stark! Alle Lösungsbegründungen sind unten sichtbar.'
                                : 'Prüfe jetzt die roten Markierungen und Lösungsbegründungen unten.'}
                            </p>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={handleResetObjective}
                          className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-current/25 bg-white/80 dark:bg-slate-900/60 px-3.5 text-xs font-extrabold cursor-pointer"
                        >
                          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Nochmal lösen</span>
                        </button>
                      </div>
                    )}

                    {/* Question Cards */}
                    <div className="space-y-3.5">
                      {currentObjectiveQuestions.map((q) => {
                        const selectedKey = currentAnswers[q.id] ?? null;
                        const res = objectiveEval.itemResults[q.id];
                        return (
                          <div
                            key={q.id}
                            id={`unified-question-${q.id}`}
                            data-testid={`unified-question-card-${q.number}`}
                            className={`rounded-2xl border border-l-4 bg-white dark:bg-[#131D31] p-4 sm:p-5 shadow-xs space-y-3 ${
                              isSectionEvaluated && res
                                ? res.isCorrect
                                  ? 'border-emerald-300 dark:border-emerald-700 border-l-emerald-500'
                                  : 'border-rose-300 dark:border-rose-700 border-l-rose-500'
                                : 'border-slate-200/90 dark:border-slate-700/80 border-l-[#25509A]'
                            }`}
                          >
                            <div className="flex items-start justify-between gap-2">
                              <div className="flex items-start gap-2.5">
                                <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-[#162647] dark:bg-sky-700 text-xs font-black text-white shrink-0 tabular-nums">
                                  {q.number}
                                </span>
                                <h3
                                  className={`${fontClasses.question} font-bold text-[#162647] dark:text-white pt-0.5`}
                                >
                                  {q.prompt}
                                </h3>
                              </div>

                              {q.targetTextId && (
                                <button
                                  type="button"
                                  data-testid={`zum-text-btn-${q.number}`}
                                  onClick={() => jumpToTextCard(q.targetTextId)}
                                  className="inline-flex h-7 items-center gap-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-[#F8FAFC] dark:bg-slate-800 hover:border-[#162647] px-2.5 text-[11px] font-extrabold text-[#162647] dark:text-sky-300 whitespace-nowrap cursor-pointer shrink-0"
                                >
                                  <span>Zum Text</span>
                                  <ArrowUp className="h-3 w-3" aria-hidden="true" />
                                </button>
                              )}
                            </div>

                            {/* Options */}
                            <div className="space-y-2">
                              {q.options.map((opt) => {
                                const isChosen = selectedKey === opt.key;
                                const isRightAnswer = q.correctKey === opt.key;

                                let optClass =
                                  'border-slate-200 dark:border-slate-700 bg-[#FAFBFE] dark:bg-slate-800/60 hover:border-[#162647]/50 dark:hover:border-sky-500/60 text-[#162647] dark:text-slate-100';

                                if (isSectionEvaluated) {
                                  if (isRightAnswer) {
                                    optClass =
                                      'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-950 dark:text-emerald-100 font-bold';
                                  } else if (isChosen && !isRightAnswer) {
                                    optClass =
                                      'border-rose-500 bg-rose-50 dark:bg-rose-950/50 text-rose-950 dark:text-rose-100';
                                  } else {
                                    optClass =
                                      'border-slate-200/70 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/40 text-slate-500 dark:text-slate-400';
                                  }
                                } else if (isChosen) {
                                  optClass =
                                    'border-[#162647] dark:border-sky-500 bg-[#EFF6FF] dark:bg-sky-900/40 text-[#162647] dark:text-white font-bold ring-1 ring-[#162647]/20';
                                }

                                return (
                                  <button
                                    key={opt.key}
                                    type="button"
                                    data-testid={`unified-opt-${q.number}-${opt.key}`}
                                    disabled={isSectionEvaluated}
                                    onClick={() => handleSelectOption(q.id, opt.key)}
                                    className={`w-full flex items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 text-left transition-colors ${optClass} ${
                                      isSectionEvaluated ? 'cursor-default' : 'cursor-pointer'
                                    }`}
                                  >
                                    <span className={`flex items-center gap-2.5 ${fontClasses.option}`}>
                                      <span className="inline-flex h-6 min-w-[24px] items-center justify-center rounded-md border border-current/25 px-1.5 text-[11px] font-black uppercase">
                                        {opt.key === 'richtig'
                                          ? 'R'
                                          : opt.key === 'falsch'
                                          ? 'F'
                                          : opt.key}
                                      </span>
                                      <span>{opt.label}</span>
                                    </span>
                                    {isSectionEvaluated && isRightAnswer && (
                                      <CheckCircle2
                                        className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0"
                                        aria-hidden="true"
                                      />
                                    )}
                                    {isSectionEvaluated && isChosen && !isRightAnswer && (
                                      <XCircle
                                        className="h-4 w-4 text-rose-600 dark:text-rose-400 shrink-0"
                                        aria-hidden="true"
                                      />
                                    )}
                                  </button>
                                );
                              })}
                            </div>

                            {/* Bilingual Lösungsbegründung + Stelle im Text zeigen */}
                            {isSectionEvaluated && res && unifiedEvidence.feedbackById.get(q.id) && (
                              <div data-testid={`unified-explanation-${q.number}`}>
                                <EvidenceExplanationBox
                                  feedback={unifiedEvidence.feedbackById.get(q.id)!}
                                  isCorrect={res.isCorrect}
                                  isDark={isDark}
                                  onShowInText={handleShowEvidenceInText}
                                  showInTextLabel={
                                    activeTab === 'hoeren'
                                      ? 'Stelle im Hörtext zeigen'
                                      : 'Stelle im Text zeigen'
                                  }
                                />
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>

                    {/* Three Centered Bottom Action Buttons */}
                    <ExerciseBottomActions
                      isEvaluated={isSectionEvaluated}
                      answeredCount={objectiveEval.answeredCount}
                      totalCount={objectiveEval.totalCount}
                      submitTestId="unified-evaluate-btn"
                      resetTestId="unified-reset-btn"
                      homeTestId="unified-home-btn"
                      isDark={isDark}
                      onSubmit={handleEvaluateObjective}
                      onReset={handleResetObjective}
                      onBackToHome={() => {
                        stopAllSpeech();
                        onBack();
                      }}
                    />
                  </>
                )}

                {/* RIGHT: SCHREIBEN EDITOR, LIVE WORD COUNT, REDEMITTEL, KI-KORREKTUR */}
                {activeTab === 'schreiben' && (
                  <div className="space-y-4">
                    <div className="rounded-2xl border border-slate-200/90 dark:border-slate-700/80 bg-white dark:bg-[#131D31] p-4 sm:p-5 shadow-xs space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-xs font-black uppercase tracking-wider text-slate-500 dark:text-slate-400">
                          Dein Prüfungstext
                        </span>
                        <span
                          data-testid="writing-word-counter"
                          className={`inline-flex items-center rounded-lg px-2.5 py-1 text-xs font-extrabold tabular-nums ${
                            currentWordCount >= activeSet.schreiben.minWords
                              ? 'bg-emerald-100 dark:bg-emerald-900/50 text-emerald-800 dark:text-emerald-300'
                              : 'bg-slate-100 dark:bg-slate-800 text-[#162647] dark:text-slate-200'
                          }`}
                        >
                          {currentWordCount} / {activeSet.schreiben.minWords} Wörter
                        </span>
                      </div>

                      {/* German Umlaut Helper Bar */}
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="text-[11px] font-bold text-slate-400 mr-1">
                          Sonderzeichen:
                        </span>
                        {GERMAN_UMLAUTS.map((ch) => (
                          <button
                            key={ch}
                            type="button"
                            onClick={() => appendToDraft(ch)}
                            className="h-7 w-7 rounded-lg border border-slate-200 dark:border-slate-700 bg-[#F8FAFC] dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-xs font-bold text-[#162647] dark:text-slate-100 cursor-pointer"
                          >
                            {ch}
                          </button>
                        ))}
                      </div>

                      <textarea
                        data-testid="writing-textarea"
                        value={currentDraft}
                        onChange={(e) =>
                          setDraftBySet((prev) => ({
                            ...prev,
                            [activeSet.id]: e.target.value,
                          }))
                        }
                        rows={11}
                        placeholder={`Schreibe hier deinen Text (${activeSet.schreiben.taskType}, mind. ${activeSet.schreiben.minWords} Wörter) …`}
                        className={`w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-[#FAFBFE] dark:bg-slate-900/80 p-4 ${fontClasses.body} text-[#162647] dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#162647] dark:focus:ring-sky-500`}
                      />

                      <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                        <button
                          type="button"
                          onClick={() =>
                            setDraftBySet((prev) => ({
                              ...prev,
                              [activeSet.id]: '',
                            }))
                          }
                          className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3.5 text-xs font-extrabold text-slate-600 dark:text-slate-300 hover:bg-slate-50 cursor-pointer"
                        >
                          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Text leeren</span>
                        </button>

                        <button
                          type="button"
                          data-testid="writing-evaluate-btn"
                          disabled={evaluatingWriting || currentWordCount === 0}
                          onClick={handleEvaluateWriting}
                          className="inline-flex h-11 items-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 px-5 text-sm font-extrabold text-white shadow-sm cursor-pointer"
                        >
                          {evaluatingWriting ? (
                            <>
                              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                              <span>Wird ausgewertet …</span>
                            </>
                          ) : (
                            <>
                              <Sparkles className="h-4 w-4" aria-hidden="true" />
                              <span>Text auswerten (KI-Korrektur)</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>

                    {/* Writing Evaluation Result */}
                    {currentWritingEval && (
                      <div
                        data-testid="writing-eval-result"
                        className="rounded-2xl border border-emerald-200 dark:border-emerald-700/70 bg-white dark:bg-[#131D31] p-5 shadow-xs space-y-4"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div>
                            <div className="font-display text-base font-extrabold text-[#162647] dark:text-white">
                              Auswertung: {currentWritingEval.scorePercent}% · Geschätztes Niveau{' '}
                              {currentWritingEval.cefrEstimate}
                            </div>
                            <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">
                              {currentWritingEval.summaryDe}
                            </p>
                            <p
                              dir="rtl"
                              className="text-xs font-semibold text-[#C81E1E] dark:text-amber-300 mt-1"
                            >
                              {currentWritingEval.summaryAr}
                            </p>
                          </div>
                          <span
                            className={`rounded-xl px-3 py-1.5 text-xs font-black ${
                              currentWritingEval.passed
                                ? 'bg-emerald-100 dark:bg-emerald-900/50 text-emerald-800 dark:text-emerald-200'
                                : 'bg-amber-100 dark:bg-amber-900/50 text-amber-800 dark:text-amber-200'
                            }`}
                          >
                            {currentWritingEval.passed ? 'Bestanden' : 'Verbesserung empfohlen'}
                          </span>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          {currentWritingEval.criteria.map((c, idx) => (
                            <div
                              key={idx}
                              className="rounded-xl border border-slate-200 dark:border-slate-700 bg-[#F8FAFC] dark:bg-slate-800/70 p-3 space-y-1"
                            >
                              <div className="flex items-center justify-between text-xs font-extrabold">
                                <span>{c.labelDe}</span>
                                <span className="tabular-nums text-[#162647] dark:text-sky-300">
                                  {c.score}/{c.maxScore}
                                </span>
                              </div>
                              <p className="text-[11px] text-slate-600 dark:text-slate-300">
                                {c.feedbackDe}
                              </p>
                            </div>
                          ))}
                        </div>

                        <div className="space-y-1">
                          <div className="text-xs font-black uppercase tracking-wide text-slate-500 dark:text-slate-400">
                            Konkrete Tipps zur Verbesserung
                          </div>
                          <ul className="list-disc pl-5 text-xs text-slate-700 dark:text-slate-200 space-y-1">
                            {currentWritingEval.tipsDe.map((tip, idx) => (
                              <li key={idx}>{tip}</li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    )}

                    {/* Collapsible Nützliche Redemittel */}
                    <div className="rounded-2xl border border-slate-200/90 dark:border-slate-700/80 bg-white dark:bg-[#131D31] p-4 sm:p-5 shadow-xs space-y-3">
                      <button
                        type="button"
                        data-testid="writing-redemittel-toggle"
                        onClick={() => setRedemittelOpen((o) => !o)}
                        className="w-full flex items-center justify-between text-left cursor-pointer"
                      >
                        <div>
                          <h3 className="font-display text-sm font-extrabold text-[#162647] dark:text-white">
                            Nützliche Redemittel (Klicken zum Einfügen)
                          </h3>
                          <p className="text-[11px] text-slate-500 dark:text-slate-400">
                            Passende Formulierungen für {providerBadge} ({activeSet.schreiben.register})
                          </p>
                        </div>
                        {redemittelOpen ? (
                          <ChevronUp className="h-4 w-4 text-slate-500" aria-hidden="true" />
                        ) : (
                          <ChevronDown className="h-4 w-4 text-slate-500" aria-hidden="true" />
                        )}
                      </button>

                      {redemittelOpen && (
                        <div className="space-y-3 pt-1">
                          {activeSet.schreiben.redemittel.map((grp, gIdx) => (
                            <div key={gIdx} className="space-y-1.5">
                              <div className="text-[11px] font-black uppercase tracking-wider text-slate-500 dark:text-slate-400">
                                {grp.category}
                              </div>
                              <div className="flex flex-wrap gap-1.5">
                                {grp.phrases.map((phrase, pIdx) => (
                                  <button
                                    key={pIdx}
                                    type="button"
                                    onClick={() => appendToDraft(phrase)}
                                    className="rounded-xl border border-slate-200 dark:border-slate-700 bg-[#F8FAFC] dark:bg-slate-800 hover:border-[#162647] dark:hover:border-sky-500 px-3 py-1.5 text-left text-xs font-medium text-[#162647] dark:text-slate-200 transition-colors cursor-pointer"
                                  >
                                    + {phrase}
                                  </button>
                                ))}
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* RIGHT: SPRECHEN LEITFRAGEN, REDEMITTEL-KARTEN & MUSTERDIALOGE */}
                {activeTab === 'sprechen' && (
                  <div className="space-y-4" data-testid="unified-speaking-support">
                    {/* Leitfragen */}
                    <div className="rounded-2xl border border-slate-200/90 dark:border-slate-700/80 bg-white dark:bg-[#131D31] p-5 shadow-xs space-y-3">
                      <h3 className="font-display text-sm sm:text-base font-extrabold text-[#162647] dark:text-white">
                        Strukturierte Leitfragen · Teil {currentSpeakingSheet.partNumber}
                      </h3>
                      <ol className="space-y-2">
                        {currentSpeakingSheet.guidingQuestions.map((gq, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2.5 rounded-xl bg-[#F8FAFC] dark:bg-slate-800/70 border border-slate-200/80 dark:border-slate-700 p-3 text-xs sm:text-sm text-[#162647] dark:text-slate-100"
                          >
                            <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-[#162647] dark:bg-sky-700 text-[11px] font-black text-white shrink-0">
                              {idx + 1}
                            </span>
                            <span className="font-medium leading-relaxed">{gq}</span>
                          </li>
                        ))}
                      </ol>
                    </div>

                    {/* Redemittel-Karten */}
                    <div className="rounded-2xl border border-slate-200/90 dark:border-slate-700/80 bg-white dark:bg-[#131D31] p-5 shadow-xs space-y-3">
                      <h3 className="font-display text-sm sm:text-base font-extrabold text-[#162647] dark:text-white">
                        Redemittel-Karten (mit Audio &amp; Merkliste)
                      </h3>
                      <div className="space-y-2.5">
                        {currentSpeakingSheet.redemittel.map((rm, idx) => (
                          <div
                            key={idx}
                            className="rounded-xl border border-slate-200 dark:border-slate-700 bg-[#FAFBFE] dark:bg-slate-800/70 p-3.5 flex items-start justify-between gap-3"
                          >
                            <div className="space-y-1">
                              <p className="text-xs sm:text-sm font-bold text-[#162647] dark:text-white">
                                {rm.de}
                              </p>
                              <p
                                dir="rtl"
                                className="text-xs font-semibold text-slate-600 dark:text-amber-300"
                              >
                                {rm.ar}
                              </p>
                            </div>
                            <div className="flex items-center gap-1.5 shrink-0">
                              <button
                                type="button"
                                onClick={() => speakGermanText(rm.de, 0.92)}
                                aria-label="Redemittel anhören"
                                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-900 text-[#162647] dark:text-sky-300 hover:bg-slate-100 cursor-pointer"
                              >
                                <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                              </button>
                              <button
                                type="button"
                                onClick={() =>
                                  handleSaveWordToMerkliste(
                                    rm.de,
                                    rm.ar,
                                    `Sprechen Teil ${currentSpeakingSheet.partNumber} · Redemittel`
                                  )
                                }
                                aria-label="Redemittel merken"
                                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-900 text-[#D97706] hover:bg-amber-50 cursor-pointer"
                              >
                                <BookMarked className="h-3.5 w-3.5" aria-hidden="true" />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Musterdialog */}
                    <div className="rounded-2xl border border-slate-200/90 dark:border-slate-700/80 bg-white dark:bg-[#131D31] p-5 shadow-xs space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="font-display text-sm sm:text-base font-extrabold text-[#162647] dark:text-white">
                          Musterdialog · Teil {currentSpeakingSheet.partNumber}
                        </h3>
                        <button
                          type="button"
                          data-testid="speaking-play-dialogue-btn"
                          onClick={() =>
                            handlePlaySpeakingDialogue(
                              currentSpeakingSheet.sampleDialogue
                            )
                          }
                          className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-[#162647] dark:bg-sky-600 px-3 text-xs font-extrabold text-white cursor-pointer"
                        >
                          {speakingAudioPlaying ? (
                            <>
                              <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Stoppen</span>
                            </>
                          ) : (
                            <>
                              <Play className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Dialog anhören</span>
                            </>
                          )}
                        </button>
                      </div>

                      <div className="space-y-2.5">
                        {currentSpeakingSheet.sampleDialogue.map((turn, idx) => (
                          <div
                            key={idx}
                            className={`rounded-xl border p-3.5 ${
                              idx % 2 === 0
                                ? 'border-blue-200/80 dark:border-sky-800 bg-[#EFF6FF]/70 dark:bg-sky-950/30'
                                : 'border-emerald-200/80 dark:border-emerald-800 bg-[#ECFDF5]/70 dark:bg-emerald-950/30'
                            }`}
                          >
                            <div className="text-[11px] font-black uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-1">
                              {turn.speaker}
                            </div>
                            <p className={`${fontClasses.body} text-[#162647] dark:text-slate-100`}>
                              {turn.text}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
            </div>
          )}
        </main>

        {/* ==================== VOKABEL-MERKLISTE DRAWER ==================== */}
        {vocabDrawerOpen && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Vokabel-Merkliste"
            data-testid="unified-merkliste-drawer"
            className="fixed inset-0 z-50 flex justify-end bg-slate-950/60 backdrop-blur-xs"
          >
            <div className="w-full max-w-md bg-white dark:bg-[#0F172A] text-[#162647] dark:text-slate-100 h-full flex flex-col shadow-2xl border-l border-slate-200 dark:border-slate-800">
              <div className="flex items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 px-5 py-4">
                <div className="flex items-center gap-2">
                  <BookMarked className="h-5 w-5 text-[#D97706]" aria-hidden="true" />
                  <h2 className="font-display text-base font-extrabold">
                    Vokabel-Merkliste ({savedVocab.length})
                  </h2>
                </div>
                <button
                  type="button"
                  data-testid="unified-merkliste-close"
                  onClick={() => setVocabDrawerOpen(false)}
                  aria-label="Merkliste schließen"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-4 space-y-2.5">
                {savedVocab.length === 0 ? (
                  <div className="rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 p-6 text-center space-y-2">
                    <p className="text-sm font-bold">Deine Merkliste ist noch leer.</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Tippe im Lesetext, in den Sprachbausteinen oder im Transkript auf ein beliebiges Wort und klicke auf „In Merkliste speichern“.
                    </p>
                  </div>
                ) : (
                  savedVocab.map((item) => (
                    <div
                      key={item.id}
                      className="rounded-xl border border-slate-200 dark:border-slate-700 bg-[#F8FAFC] dark:bg-slate-800/70 p-3.5 space-y-1"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="font-display text-sm font-extrabold text-[#162647] dark:text-white">
                          {item.word}
                        </div>
                        <div className="flex items-center gap-1 shrink-0">
                          <button
                            type="button"
                            onClick={() => speakGermanText(item.word, 0.9)}
                            aria-label={`${item.word} anhören`}
                            className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-900 text-[#162647] dark:text-sky-300 cursor-pointer"
                          >
                            <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setSavedVocab(removeExamVocabItem(item.id))}
                            aria-label={`${item.word} entfernen`}
                            className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-rose-200 dark:border-rose-800 bg-white dark:bg-slate-900 text-rose-600 cursor-pointer"
                          >
                            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                      <p
                        dir="rtl"
                        className="text-xs font-bold text-[#C81E1E] dark:text-amber-300"
                      >
                        {item.translationAr}
                      </p>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400">
                        {item.explanationDe}
                      </p>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        )}

        {/* ==================== ADMIN JSON MODAL ==================== */}
        <AdminJsonThemeSetModal
          isOpen={adminJsonOpen}
          defaultProvider={provider}
          defaultLevel={level}
          onClose={() => setAdminJsonOpen(false)}
          onSetsChanged={(nextSets) => setCustomSets(nextSets)}
        />
      </div>
    </div>
  );
}
