import {
  ArrowLeft,
  Award,
  Bookmark,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Eye,
  FileCheck2,
  Headphones,
  Lock,
  MessageCircle,
  Moon,
  Pause,
  PenLine,
  Play,
  Puzzle,
  RotateCcw,
  Square,
  Sun,
  Trash2,
  Volume2,
  X,
  XCircle,
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import {
  getTelcB2OfficialExamById,
  getTelcB2OfficialExamByNumber,
  GOGERMANY_TELC_B2_KOMPLETTPAKET_EXAMS,
  TELC_B2_OFFICIAL_EXAMS,
} from '../../data/telcB2OfficialCatalog';
import type {
  TelcB2AdKey,
  TelcB2HeadingOption,
  TelcB2ListeningTranscriptLine,
  TelcB2OralScoreBreakdown,
  TelcB2SubtestTabId,
  TelcB2WordBoxKey,
  TelcB2WritingScoreBreakdown,
} from '../../types/telcB2Official';
import type { SavedVocabItem } from '../../types/unifiedExamTraining';
import {
  calculateTelcB2OfficialResult,
  countTelcWords,
  evaluateTelcB2WritingDraft,
  formatTelcPointsDe,
  TELC_B2_OFFICIAL_MAX,
  TELC_B2_TIMERS_SECONDS,
} from '../../utils/telcB2OfficialEngine';
import {
  loadExamDarkMode,
  loadSavedExamVocab,
  removeExamVocabItem,
  saveExamDarkMode,
  saveExamVocabItem,
} from '../../utils/unifiedExamCustomStorage';
import {
  cleanWordToken,
  formatCountdownSeconds,
  lookupWordTranslation,
} from '../../utils/unifiedExamTrainingLogic';
import { BrandLogo } from '../BrandLogo';
import {
  DraggableBankOption,
  DropZoneSlot,
  ExerciseBottomActions,
  ExerciseHeaderBanner,
} from '../shared/UnifiedExerciseFrame';
import {
  applyBankOptionClick,
  applyOptionDrop,
  applySlotClick,
  clearSlotSelection,
  createDropSelectionState,
  getOptionUsageSlots,
  type DropSelectionState,
} from '../../utils/interactiveDropLogic';

export interface TelcB2OfficialExamViewProps {
  initialExamId?: string;
  initialExamNumber?: 1 | 2 | 3 | 4 | 5 | 6;
  initialTab?: TelcB2SubtestTabId;
  hasFullAccess: boolean;
  isAdmin?: boolean;
  onBack: () => void;
  onOpenLogin: (prompt?: string) => void;
  onCompleteSubtest?: (tab: TelcB2SubtestTabId) => void;
}

type FontScale = 'sm' | 'md' | 'lg';
type MobilePane = 'source' | 'tasks';
type ReadingPart = 1 | 2 | 3;
type SprachbausteinePart = 1 | 2;
type ListeningPart = 1 | 2 | 3;
type SpeakingPart = 'warmup' | 'teil1' | 'teil2' | 'teil3';

interface ExamSessionState {
  answers: Record<number, string>;
  evaluatedReading: boolean;
  evaluatedSprachbausteine: boolean;
  evaluatedListening: boolean;
  writingChoice: 'A' | 'B';
  writingDrafts: { A: string; B: string };
  writingCheckedPoints: Record<string, boolean>;
  writingEval: { A: TelcB2WritingScoreBreakdown | null; B: TelcB2WritingScoreBreakdown | null };
  oralScores: TelcB2OralScoreBreakdown;
}

const DEFAULT_ORAL_SCORES: TelcB2OralScoreBreakdown = {
  teil1Points: 18,
  teil2Points: 18,
  teil3Points: 18,
  totalPoints: 54,
};

function createEmptySession(): ExamSessionState {
  return {
    answers: {},
    evaluatedReading: false,
    evaluatedSprachbausteine: false,
    evaluatedListening: false,
    writingChoice: 'A',
    writingDrafts: { A: '', B: '' },
    writingCheckedPoints: {},
    writingEval: { A: null, B: null },
    oralScores: { ...DEFAULT_ORAL_SCORES },
  };
}

const UMLAUTS = ['ä', 'ö', 'ü', 'ß', 'Ä', 'Ö', 'Ü'];

const SUBTEST_TABS: {
  id: TelcB2SubtestTabId;
  label: string;
  shortLabel: string;
  maxPts: number;
  Icon: typeof BookOpen;
}[] = [
  { id: 'leseverstehen', label: '1. Leseverstehen', shortLabel: 'Lesen', maxPts: 75, Icon: BookOpen },
  { id: 'sprachbausteine', label: '2. Sprachbausteine', shortLabel: 'Sprachb.', maxPts: 30, Icon: Puzzle },
  { id: 'hoerverstehen', label: '3. Hörverstehen', shortLabel: 'Hören', maxPts: 75, Icon: Headphones },
  { id: 'schreiben', label: '4. Schreiben', shortLabel: 'Schreiben', maxPts: 45, Icon: PenLine },
  { id: 'sprechen', label: '5. Sprechen', shortLabel: 'Sprechen', maxPts: 75, Icon: MessageCircle },
  { id: 'ergebnis', label: 'Ergebnis & Note', shortLabel: 'Ergebnis', maxPts: 300, Icon: Award },
];

const OFFICIAL_GRADE_TABLE: {
  grade: string;
  range: string;
  badgeClass: string;
}[] = [
  { grade: 'Sehr gut', range: '270 – 300 Pkt.', badgeClass: 'bg-emerald-600 text-white' },
  { grade: 'Gut', range: '240 – 269,5 Pkt.', badgeClass: 'bg-sky-600 text-white' },
  { grade: 'Befriedigend', range: '210 – 239,5 Pkt.', badgeClass: 'bg-amber-600 text-white' },
  { grade: 'Ausreichend', range: '180 – 209,5 Pkt.', badgeClass: 'bg-orange-600 text-white' },
  { grade: 'Nicht bestanden', range: 'unter 180 Pkt. oder Teil < 60 %', badgeClass: 'bg-[#C81E1E] text-white' },
];

function getTimerBucketForTab(tab: TelcB2SubtestTabId): keyof typeof TELC_B2_TIMERS_SECONDS | null {
  if (tab === 'leseverstehen' || tab === 'sprachbausteine') return 'LESEN_UND_SPRACHBAUSTEINE';
  if (tab === 'hoerverstehen') return 'HOERVERSTEHEN';
  if (tab === 'schreiben') return 'SCHREIBEN';
  if (tab === 'sprechen') return 'SPRECHEN_PREP';
  return null;
}

export function TelcB2OfficialExamView({
  initialExamId,
  initialExamNumber = 1,
  initialTab = 'leseverstehen',
  hasFullAccess,
  isAdmin = false,
  onBack,
  onOpenLogin,
  onCompleteSubtest,
}: TelcB2OfficialExamViewProps) {
  const [activeExamId, setActiveExamId] = useState<string>(
    () => initialExamId ?? getTelcB2OfficialExamByNumber(initialExamNumber).id
  );
  const [activeTab, setActiveTab] = useState<TelcB2SubtestTabId>(initialTab);
  const [readingPart, setReadingPart] = useState<ReadingPart>(1);
  const [sbPart, setSbPart] = useState<SprachbausteinePart>(1);
  const [listeningPart, setListeningPart] = useState<ListeningPart>(1);
  const [speakingPart, setSpeakingPart] = useState<SpeakingPart>('warmup');
  const [selectedTopicIndex, setSelectedTopicIndex] = useState<number>(1);
  const [mobilePane, setMobilePane] = useState<MobilePane>('source');

  const [isDark, setIsDark] = useState<boolean>(() => loadExamDarkMode());
  const [fontScale, setFontScale] = useState<FontScale>('md');
  const [dropUiState, setDropUiState] = useState<{
    pendingOptionKey: string | null;
    activeSlotKey: string | null;
  }>({ pendingOptionKey: null, activeSlotKey: null });

  // Per-exam isolated session state keyed by exam.id
  const [sessionsByExam, setSessionsByExam] = useState<Record<string, ExamSessionState>>({});

  // Subtest timers (shared 90:00 for LV+SB, 20:00 HV, 30:00 SA, 20:00 MA prep)
  const [timers, setTimers] = useState<Record<keyof typeof TELC_B2_TIMERS_SECONDS, number>>({
    LESEN_UND_SPRACHBAUSTEINE: TELC_B2_TIMERS_SECONDS.LESEN_UND_SPRACHBAUSTEINE,
    HOERVERSTEHEN: TELC_B2_TIMERS_SECONDS.HOERVERSTEHEN,
    SCHREIBEN: TELC_B2_TIMERS_SECONDS.SCHREIBEN,
    SPRECHEN_PREP: TELC_B2_TIMERS_SECONDS.SPRECHEN_PREP,
  });
  const [timerRunning, setTimerRunning] = useState<boolean>(true);

  // Word translation & Vokabel-Merkliste
  const [savedVocab, setSavedVocab] = useState<SavedVocabItem[]>(() => loadSavedExamVocab());
  const [vocabDrawerOpen, setVocabDrawerOpen] = useState(false);
  const [selectedWord, setSelectedWord] = useState<{
    word: string;
    translationAr: string;
    explanationDe: string;
  } | null>(null);

  // Transcript reveal (strictly after evaluation!) & Model solution toggle
  const [transcriptOpen, setTranscriptOpen] = useState(false);
  const [modelSolutionOpen, setModelSolutionOpen] = useState(false);

  // Listening Audio Player (Web Speech Synthesis)
  const [audioPlaying, setAudioPlaying] = useState(false);
  const [audioRate, setAudioRate] = useState<0.8 | 1.0>(1.0);
  const [audioLineIdx, setAudioLineIdx] = useState(0);
  const audioPlayingRef = useRef(false);
  const audioRateRef = useRef<0.8 | 1.0>(1.0);
  const writingTextareaRef = useRef<HTMLTextAreaElement | null>(null);

  const exam = useMemo(() => getTelcB2OfficialExamById(activeExamId), [activeExamId]);
  const session = sessionsByExam[exam.id] ?? createEmptySession();
  const isLocked = !exam.isFreeForGuests && !hasFullAccess && !isAdmin;

  const activeTimerBucket = getTimerBucketForTab(activeTab);

  // Persist dark mode
  const toggleDarkMode = () => {
    setIsDark((prev) => {
      const next = !prev;
      saveExamDarkMode(next);
      return next;
    });
  };

  // Stop speech cleanly on unmount or tab/exam/part change
  const stopAudio = () => {
    audioPlayingRef.current = false;
    setAudioPlaying(false);
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  };

  useEffect(() => {
    stopAudio();
    setAudioLineIdx(0);
    setTranscriptOpen(false);
    setSelectedTopicIndex(1);
    setDropUiState({ pendingOptionKey: null, activeSlotKey: null });
  }, [activeExamId, listeningPart, activeTab, readingPart, sbPart]);

  useEffect(() => {
    return () => {
      stopAudio();
    };
  }, []);

  // Countdown tick for active subtest bucket
  useEffect(() => {
    if (!timerRunning || !activeTimerBucket || isLocked) return;
    const id = globalThis.setInterval(() => {
      setTimers((prev) => ({
        ...prev,
        [activeTimerBucket]: Math.max(0, prev[activeTimerBucket] - 1),
      }));
    }, 1000);
    return () => globalThis.clearInterval(id);
  }, [timerRunning, activeTimerBucket, isLocked]);

  const updateSession = (updater: (prev: ExamSessionState) => ExamSessionState) => {
    setSessionsByExam((prev) => ({
      ...prev,
      [exam.id]: updater(prev[exam.id] ?? createEmptySession()),
    }));
  };

  const setAnswer = (taskNumber: number, value: string) => {
    updateSession((prev) => ({
      ...prev,
      answers: { ...prev.answers, [taskNumber]: value },
    }));
  };

  const buildScopedDropState = (slotKeys: string[]): DropSelectionState => {
    const assignments: Record<string, string> = {};
    slotKeys.forEach((sk) => {
      const v = session.answers[Number(sk)];
      if (v) assignments[sk] = v;
    });
    return {
      ...createDropSelectionState(assignments),
      pendingOptionKey: dropUiState.pendingOptionKey,
      activeSlotKey: dropUiState.activeSlotKey,
    };
  };

  const commitScopedDropState = (slotKeys: string[], next: DropSelectionState) => {
    setDropUiState({
      pendingOptionKey: next.pendingOptionKey,
      activeSlotKey: next.activeSlotKey,
    });
    updateSession((prev) => {
      const nextAnswers = { ...prev.answers };
      slotKeys.forEach((sk) => {
        const n = Number(sk);
        if (next.assignments[sk]) {
          nextAnswers[n] = next.assignments[sk];
        } else {
          delete nextAnswers[n];
        }
      });
      return { ...prev, answers: nextAnswers };
    });
  };

  // Official live result calculation (always up to date)
  const activeWritingScore = useMemo(() => {
    const chosenEval = session.writingEval[session.writingChoice];
    if (chosenEval) return chosenEval.totalPoints;
    const otherChoice = session.writingChoice === 'A' ? 'B' : 'A';
    return session.writingEval[otherChoice]?.totalPoints ?? 0;
  }, [session.writingChoice, session.writingEval]);

  const officialResult = useMemo(
    () =>
      calculateTelcB2OfficialResult(
        exam,
        session.answers,
        activeWritingScore,
        session.oralScores
      ),
    [exam, session.answers, activeWritingScore, session.oralScores]
  );

  // Audio playback helper
  const currentListeningLines: TelcB2ListeningTranscriptLine[] = useMemo(() => {
    if (listeningPart === 1) return exam.hoerverstehen.teil1.transcript;
    if (listeningPart === 2) return exam.hoerverstehen.teil2.transcript;
    return exam.hoerverstehen.teil3.transcript;
  }, [exam, listeningPart]);

  const speakLinesFrom = (lines: TelcB2ListeningTranscriptLine[], startIndex: number) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    if (startIndex >= lines.length) {
      audioPlayingRef.current = false;
      setAudioPlaying(false);
      setAudioLineIdx(0);
      return;
    }
    audioPlayingRef.current = true;
    setAudioPlaying(true);
    setAudioLineIdx(startIndex);

    const line = lines[startIndex];
    const utterance = new SpeechSynthesisUtterance(line.text);
    utterance.lang = 'de-DE';
    utterance.rate = audioRateRef.current;
    utterance.onend = () => {
      if (!audioPlayingRef.current) return;
      if (startIndex + 1 < lines.length) {
        speakLinesFrom(lines, startIndex + 1);
      } else {
        audioPlayingRef.current = false;
        setAudioPlaying(false);
      }
    };
    utterance.onerror = () => {
      audioPlayingRef.current = false;
      setAudioPlaying(false);
    };
    window.speechSynthesis.speak(utterance);
  };

  const toggleListeningPlay = () => {
    if (audioPlaying) {
      stopAudio();
    } else {
      const start = audioLineIdx >= currentListeningLines.length ? 0 : audioLineIdx;
      speakLinesFrom(currentListeningLines, start);
    }
  };

  const speakSingleUtterance = (text: string) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'de-DE';
    u.rate = 0.95;
    window.speechSynthesis.speak(u);
  };

  // Word click translation + save to Merkliste
  const handleWordClick = (rawToken: string) => {
    const clean = cleanWordToken(rawToken);
    if (!clean || clean.length < 2) return;
    const hit = lookupWordTranslation(clean);
    setSelectedWord({
      word: hit.word,
      translationAr: hit.translationAr,
      explanationDe: hit.explanationDe,
    });
  };

  const handleSaveSelectedWord = () => {
    if (!selectedWord) return;
    const updated = saveExamVocabItem({
      id: `vocab_b2_${Date.now()}_${selectedWord.word.toLowerCase()}`,
      word: selectedWord.word,
      translationAr: selectedWord.translationAr,
      explanationDe: selectedWord.explanationDe,
      level: 'B2',
      sourceSetTitle: `${exam.label} · ${exam.themeDe}`,
      savedAt: new Date().toISOString(),
    });
    setSavedVocab(updated);
  };

  const handleRemoveVocab = (id: string) => {
    setSavedVocab(removeExamVocabItem(id));
  };

  const insertUmlaut = (char: string) => {
    const choice = session.writingChoice;
    const ta = writingTextareaRef.current;
    const current = session.writingDrafts[choice];
    if (!ta) {
      updateSession((prev) => ({
        ...prev,
        writingDrafts: { ...prev.writingDrafts, [choice]: current + char },
      }));
      return;
    }
    const start = ta.selectionStart ?? current.length;
    const end = ta.selectionEnd ?? current.length;
    const nextText = current.slice(0, start) + char + current.slice(end);
    updateSession((prev) => ({
      ...prev,
      writingDrafts: { ...prev.writingDrafts, [choice]: nextText },
    }));
    globalThis.setTimeout(() => {
      ta.focus();
      ta.setSelectionRange(start + char.length, start + char.length);
    }, 0);
  };

  const fontSizeClass =
    fontScale === 'sm'
      ? 'text-[13px] leading-relaxed'
      : fontScale === 'lg'
        ? 'text-[17px] leading-relaxed'
        : 'text-[15px] leading-relaxed';

  const renderClickableText = (text: string) => {
    const tokens = text.split(/(\s+)/);
    return tokens.map((tok, i) => {
      if (/^\s+$/.test(tok)) return <span key={i}>{tok}</span>;
      const cleaned = cleanWordToken(tok);
      if (cleaned.length < 2) return <span key={i}>{tok}</span>;
      return (
        <button
          key={i}
          type="button"
          onClick={() => handleWordClick(tok)}
          className="inline rounded px-0.5 hover:bg-amber-200/70 dark:hover:bg-amber-500/30 hover:text-[#162647] dark:hover:text-amber-100 transition-colors cursor-pointer text-left"
        >
          {tok}
        </button>
      );
    });
  };

  // Render Sprachbausteine gap text with inline chips for [21]..[30] or [31]..[40]
  const renderGapText = (
    bodyWithGaps: string,
    mode: 'sb1' | 'sb2'
  ) => {
    const parts = bodyWithGaps.split(/(\[\d+\])/g);
    const evaluated = session.evaluatedSprachbausteine;

    return parts.map((segment, idx) => {
      const match = /^\[(\d+)\]$/.exec(segment);
      if (!match) {
        return <span key={idx}>{segment}</span>;
      }
      const num = Number(match[1]);
      const chosenKey = session.answers[num];
      let chosenLabel = '';
      let isCorrect = false;
      let correctLabel = '';

      if (mode === 'sb1') {
        const item = exam.sprachbausteine.teil1.items.find((it) => it.number === num);
        if (item) {
          chosenLabel = item.options.find((o) => o.key === chosenKey)?.label ?? '';
          correctLabel = item.options.find((o) => o.key === item.correctKey)?.label ?? '';
          isCorrect = chosenKey === item.correctKey;
        }
      } else {
        const item = exam.sprachbausteine.teil2.items.find((it) => it.number === num);
        if (item) {
          chosenLabel =
            exam.sprachbausteine.teil2.wordBox.find((w) => w.key === chosenKey)?.word ?? '';
          correctLabel =
            exam.sprachbausteine.teil2.wordBox.find((w) => w.key === item.correctKey)?.word ?? '';
          isCorrect = chosenKey === item.correctKey;
        }
      }

      const chipTone = evaluated
        ? isCorrect
          ? 'bg-emerald-100 dark:bg-emerald-900/50 border-emerald-500 text-emerald-900 dark:text-emerald-200'
          : 'bg-rose-100 dark:bg-rose-900/50 border-rose-500 text-rose-900 dark:text-rose-200'
        : chosenKey
          ? 'bg-blue-100 dark:bg-blue-900/50 border-blue-500 text-[#162647] dark:text-blue-100'
          : 'bg-amber-50 dark:bg-slate-800 border-amber-400 dark:border-slate-600 text-amber-900 dark:text-amber-200';

      return (
        <span
          key={idx}
          className={`inline-flex items-center gap-1 mx-0.5 px-2 py-0.5 rounded-md border font-bold text-xs sm:text-sm align-baseline ${chipTone}`}
        >
          <span className="tabular-nums opacity-75">[{num}]</span>
          <span>
            {chosenLabel || '______'}
            {evaluated && !isCorrect && correctLabel ? ` → ${correctLabel}` : ''}
          </span>
        </span>
      );
    });
  };

  const writingOption =
    session.writingChoice === 'A' ? exam.schreiben.optionA : exam.schreiben.optionB;
  const writingDraft = session.writingDrafts[session.writingChoice];
  const writingWordCount = countTelcWords(writingDraft);
  const currentWritingEval = session.writingEval[session.writingChoice];

  const handleEvaluateWriting = () => {
    const res = evaluateTelcB2WritingDraft(writingOption, writingDraft);
    updateSession((prev) => ({
      ...prev,
      writingEval: { ...prev.writingEval, [prev.writingChoice]: res },
    }));
    onCompleteSubtest?.('schreiben');
  };

  const resetCurrentExam = () => {
    stopAudio();
    setSessionsByExam((prev) => ({
      ...prev,
      [exam.id]: createEmptySession(),
    }));
    setTimers({
      LESEN_UND_SPRACHBAUSTEINE: TELC_B2_TIMERS_SECONDS.LESEN_UND_SPRACHBAUSTEINE,
      HOERVERSTEHEN: TELC_B2_TIMERS_SECONDS.HOERVERSTEHEN,
      SCHREIBEN: TELC_B2_TIMERS_SECONDS.SCHREIBEN,
      SPRECHEN_PREP: TELC_B2_TIMERS_SECONDS.SPRECHEN_PREP,
    });
    setTranscriptOpen(false);
    setModelSolutionOpen(false);
  };

  const handleUpdateOralPart = (
    field: 'teil1Points' | 'teil2Points' | 'teil3Points',
    value: number
  ) => {
    const clamped = Math.max(0, Math.min(25, value));
    updateSession((prev) => {
      const nextOral: TelcB2OralScoreBreakdown = {
        ...prev.oralScores,
        [field]: clamped,
        totalPoints: 0,
      };
      nextOral.totalPoints =
        nextOral.teil1Points + nextOral.teil2Points + nextOral.teil3Points;
      return { ...prev, oralScores: nextOral };
    });
  };

  return (
    <div
      data-testid="telc-b2-official-view"
      className={`${isDark ? 'dark' : ''} min-h-screen flex flex-col bg-[#F4F6FA] dark:bg-[#0B1120] text-[#162647] dark:text-slate-100 transition-colors`}
    >
      {/* TOP-HEADER (STICKY) */}
      <header className="sticky top-0 z-30 border-b border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-[#0F172A]/95 backdrop-blur-md">
        <div className="mx-auto max-w-[1400px] px-3 sm:px-5 py-2.5 flex items-center justify-between gap-2 sm:gap-4">
          {/* Left: Back + Brand + Official TELC B2 Badge */}
          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            <button
              type="button"
              data-testid="telc-b2-back-btn"
              onClick={() => {
                stopAudio();
                onBack();
              }}
              className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 hover:bg-slate-100 dark:hover:bg-slate-700 px-2.5 sm:px-3 text-xs font-extrabold text-[#162647] dark:text-slate-100 transition-colors cursor-pointer shrink-0"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span className="hidden sm:inline">Zurück</span>
            </button>

            <div className="hidden md:block shrink-0">
              <BrandLogo variant={isDark ? 'dark' : 'light'} size="sm" showSubtitle={false} />
            </div>

            <span
              data-testid="telc-b2-official-badge"
              className="inline-flex items-center gap-1 rounded-lg bg-[#C81E1E] px-2 sm:px-2.5 py-1 text-[11px] sm:text-xs font-black tracking-wide text-white shrink-0 whitespace-nowrap"
            >
              TELC B2<span className="hidden sm:inline"> · S10/S30</span>
            </span>
          </div>

          {/* Right: Official Subtest Countdown Timer + Merkliste + Dark Mode */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {activeTimerBucket && !isLocked && (
              <div
                data-testid="telc-b2-timer"
                className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-[#F8FAFC] dark:bg-slate-800 px-2.5 sm:px-3 text-xs font-extrabold tabular-nums text-[#162647] dark:text-slate-100"
              >
                <Clock className="h-3.5 w-3.5 text-[#C81E1E]" aria-hidden="true" />
                <span>{formatCountdownSeconds(timers[activeTimerBucket])}</span>
                <button
                  type="button"
                  onClick={() => setTimerRunning((r) => !r)}
                  aria-label={timerRunning ? 'Timer pausieren' : 'Timer fortsetzen'}
                  className="ml-0.5 rounded p-0.5 hover:bg-slate-200 dark:hover:bg-slate-700 cursor-pointer"
                >
                  {timerRunning ? (
                    <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <Play className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                </button>
              </div>
            )}

            <button
              type="button"
              data-testid="telc-b2-merkliste-btn"
              onClick={() => setVocabDrawerOpen(true)}
              className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-[#F8FAFC] dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 px-2.5 sm:px-3 text-xs font-extrabold text-[#162647] dark:text-slate-100 cursor-pointer"
            >
              <Bookmark className="h-3.5 w-3.5 text-[#D97706]" aria-hidden="true" />
              <span className="hidden sm:inline">Merkliste</span>
              <span className="rounded bg-amber-100 dark:bg-amber-900/50 px-1.5 py-0.5 text-[11px] font-black text-amber-900 dark:text-amber-200 tabular-nums">
                {savedVocab.length}
              </span>
            </button>

            <button
              type="button"
              data-testid="telc-b2-darkmode-btn"
              onClick={toggleDarkMode}
              aria-label={isDark ? 'Heller Modus' : 'Dunkler Modus'}
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 dark:border-slate-700 bg-[#F8FAFC] dark:bg-slate-800 text-[#162647] dark:text-amber-300 hover:bg-slate-100 dark:hover:bg-slate-700 cursor-pointer"
            >
              {isDark ? (
                <Sun className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Moon className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* HORIZONTAL SWIPEABLE SUBTEST TABS */}
        <div className="border-t border-slate-100 dark:border-slate-800/80 bg-white dark:bg-[#0F172A]">
          <div className="mx-auto max-w-[1400px] px-3 sm:px-5">
            <nav
              aria-label="telc Deutsch B2 Prüfungsteile"
              className="flex items-center gap-1 overflow-x-auto py-2 no-scrollbar"
            >
              {SUBTEST_TABS.map((tab) => {
                const Icon = tab.Icon;
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    data-testid={`telc-b2-tab-${tab.id}`}
                    onClick={() => setActiveTab(tab.id)}
                    className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-extrabold whitespace-nowrap transition-colors cursor-pointer shrink-0 ${
                      active
                        ? tab.id === 'ergebnis'
                          ? 'bg-[#C81E1E] text-white shadow-xs'
                          : 'bg-[#162647] dark:bg-blue-600 text-white shadow-xs'
                        : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                    <span className="hidden sm:inline">{tab.label}</span>
                    <span className="sm:hidden">{tab.shortLabel}</span>
                    <span
                      className={`rounded px-1.5 py-0.5 text-[10px] font-black tabular-nums ${
                        active
                          ? 'bg-white/20 text-white'
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400'
                      }`}
                    >
                      {tab.maxPts}
                    </span>
                  </button>
                );
              })}
            </nav>
          </div>
        </div>

        {/* SUB-HEADER: EXAM SELECTOR (B2 PRÜFUNG 1..6) + PART SELECTOR + FONT CONTROLS */}
        <div className="border-t border-slate-200/80 dark:border-slate-800 bg-[#F8FAFC] dark:bg-[#111827]">
          <div className="mx-auto max-w-[1400px] px-3 sm:px-5 py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
            {/* Row 1 on mobile: Exam selector full-width with min-w-0 so native select never overflows */}
            <div className="flex items-center gap-2 w-full sm:w-auto min-w-0">
              <label
                htmlFor="telc-b2-exam-select"
                className="text-[11px] font-black uppercase tracking-wider text-slate-500 dark:text-slate-400 shrink-0"
              >
                Prüfung:
              </label>
              <select
                id="telc-b2-exam-select"
                data-testid="telc-b2-exam-select"
                value={exam.id}
                onChange={(e) => setActiveExamId(e.target.value)}
                className="h-9 min-w-0 w-full flex-1 sm:w-auto sm:flex-initial sm:min-w-[290px] rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 text-xs font-extrabold text-[#162647] dark:text-slate-100 truncate focus:outline-none focus:ring-2 focus:ring-[#C81E1E]"
              >
                <optgroup label="GoGermany Komplettpaket (Prof. Khalid)">
                  {GOGERMANY_TELC_B2_KOMPLETTPAKET_EXAMS.map((ex) => {
                    const locked = !ex.isFreeForGuests && !hasFullAccess && !isAdmin;
                    return (
                      <option key={ex.id} value={ex.id}>
                        {ex.label}: {ex.themeDe} {locked ? '🔒' : '(Kostenlos)'}
                      </option>
                    );
                  })}
                </optgroup>
                <optgroup label="Weitere offizielle B2 Modellprüfungen (1–6)">
                  {TELC_B2_OFFICIAL_EXAMS.map((ex) => {
                    const locked = !ex.isFreeForGuests && !hasFullAccess && !isAdmin;
                    return (
                      <option key={ex.id} value={ex.id}>
                        {ex.label}: {ex.themeDe} {locked ? '🔒' : '(Kostenlos)'}
                      </option>
                    );
                  })}
                </optgroup>
              </select>
            </div>

            {/* Row 2 on mobile: Sub-part selector + A-/A/A+ */}
            <div className="flex flex-wrap items-center justify-between sm:justify-end gap-2">
              {/* Sub-part selector */}
              {!isLocked && activeTab === 'leseverstehen' && (
                <div className="inline-flex items-center gap-1 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 p-1">
                  {([1, 2, 3] as ReadingPart[]).map((p) => (
                    <button
                      key={p}
                      type="button"
                      data-testid={`telc-b2-lv-teil-${p}`}
                      onClick={() => setReadingPart(p)}
                      className={`h-7 px-2.5 rounded-lg text-xs font-extrabold transition-colors cursor-pointer ${
                        readingPart === p
                          ? 'bg-[#C81E1E] text-white'
                          : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                      }`}
                    >
                      Teil {p}
                    </button>
                  ))}
                </div>
              )}

              {!isLocked && activeTab === 'sprachbausteine' && (
                <div className="inline-flex items-center gap-1 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 p-1">
                  {([1, 2] as SprachbausteinePart[]).map((p) => (
                    <button
                      key={p}
                      type="button"
                      data-testid={`telc-b2-sb-teil-${p}`}
                      onClick={() => setSbPart(p)}
                      className={`h-7 px-2.5 rounded-lg text-xs font-extrabold transition-colors cursor-pointer ${
                        sbPart === p
                          ? 'bg-[#C81E1E] text-white'
                          : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                      }`}
                    >
                      Teil {p} ({p === 1 ? '21–30' : '31–40'})
                    </button>
                  ))}
                </div>
              )}

              {!isLocked && activeTab === 'hoerverstehen' && (
                <div className="inline-flex items-center gap-1 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 p-1">
                  {([1, 2, 3] as ListeningPart[]).map((p) => (
                    <button
                      key={p}
                      type="button"
                      data-testid={`telc-b2-hv-teil-${p}`}
                      onClick={() => setListeningPart(p)}
                      className={`h-7 px-2.5 rounded-lg text-xs font-extrabold transition-colors cursor-pointer ${
                        listeningPart === p
                          ? 'bg-[#C81E1E] text-white'
                          : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                      }`}
                    >
                      Teil {p}
                    </button>
                  ))}
                </div>
              )}

              {!isLocked && activeTab === 'schreiben' && (
                <div className="inline-flex items-center gap-1 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 p-1">
                  {(['A', 'B'] as const).map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      data-testid={`telc-b2-schreiben-opt-${opt}`}
                      onClick={() => {
                        setModelSolutionOpen(false);
                        updateSession((prev) => ({ ...prev, writingChoice: opt }));
                      }}
                      className={`h-7 px-2.5 rounded-lg text-xs font-extrabold transition-colors cursor-pointer ${
                        session.writingChoice === opt
                          ? 'bg-[#C81E1E] text-white'
                          : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                      }`}
                    >
                      {opt === 'A' ? 'Aufgabe A (Info)' : 'Aufgabe B (Beschwerde)'}
                    </button>
                  ))}
                </div>
              )}

              {!isLocked && activeTab === 'sprechen' && (
                <div className="inline-flex items-center gap-1 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 p-1">
                  {(
                    [
                      { id: 'warmup', label: 'Warm-up' },
                      { id: 'teil1', label: `Teil 1 (${exam.sprechen.teil1.topics.length})` },
                      { id: 'teil2', label: 'Teil 2' },
                      { id: 'teil3', label: 'Teil 3' },
                    ] as const
                  ).map((sp) => (
                    <button
                      key={sp.id}
                      type="button"
                      data-testid={`telc-b2-ma-${sp.id}`}
                      onClick={() => setSpeakingPart(sp.id)}
                      className={`h-7 px-2.5 rounded-lg text-xs font-extrabold transition-colors cursor-pointer ${
                        speakingPart === sp.id
                          ? 'bg-[#C81E1E] text-white'
                          : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                      }`}
                    >
                      {sp.label}
                    </button>
                  ))}
                </div>
              )}

              {/* Font size buttons A- / A / A+ */}
              <div className="inline-flex items-center gap-0.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 p-1 shrink-0">
                {(
                  [
                    { id: 'sm', label: 'A-' },
                    { id: 'md', label: 'A' },
                    { id: 'lg', label: 'A+' },
                  ] as const
                ).map((fs) => (
                  <button
                    key={fs.id}
                    type="button"
                    onClick={() => setFontScale(fs.id)}
                    className={`h-7 w-7 rounded-lg text-xs font-extrabold cursor-pointer ${
                      fontScale === fs.id
                        ? 'bg-[#162647] dark:bg-blue-600 text-white'
                        : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    {fs.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* WORD CLICK TRANSLATION BAR (IF WORD SELECTED) */}
      {selectedWord && (
        <div
          data-testid="telc-b2-word-translator-bar"
          className="border-b border-amber-200 dark:border-amber-800/60 bg-amber-50 dark:bg-amber-950/60"
        >
          <div className="mx-auto max-w-[1400px] px-4 py-2 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-black text-[#162647] dark:text-amber-100">
                {selectedWord.word}
              </span>
              <span className="text-slate-400">→</span>
              <span dir="rtl" className="font-bold text-amber-900 dark:text-amber-200">
                {selectedWord.translationAr}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => speakSingleUtterance(selectedWord.word)}
                className="inline-flex items-center gap-1 rounded-lg border border-amber-300 dark:border-amber-700 bg-white dark:bg-slate-900 px-2.5 py-1 text-xs font-bold text-[#162647] dark:text-slate-100 cursor-pointer"
              >
                <Volume2 className="h-3.5 w-3.5 text-[#C81E1E]" aria-hidden="true" />
                <span>Anhören</span>
              </button>
              <button
                type="button"
                data-testid="telc-b2-save-vocab-btn"
                onClick={handleSaveSelectedWord}
                className="inline-flex items-center gap-1 rounded-lg bg-[#162647] hover:bg-[#1F3560] px-2.5 py-1 text-xs font-bold text-white cursor-pointer"
              >
                <Bookmark className="h-3.5 w-3.5 text-[#FBBF24]" aria-hidden="true" />
                <span>+ Merkliste</span>
              </button>
              <button
                type="button"
                onClick={() => setSelectedWord(null)}
                aria-label="Übersetzung schließen"
                className="rounded-lg p-1 text-slate-500 hover:bg-amber-200/60 cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MAIN CONTENT */}
      <main className="mx-auto w-full max-w-[1400px] flex-1 px-3 sm:px-5 py-4 sm:py-6">
        {/* LOCKED ACCESS WALL FOR B2 PRÜFUNG 2–6 FOR GUESTS */}
        {isLocked ? (
          <div
            data-testid="telc-b2-locked-wall"
            className="mx-auto max-w-xl rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-6 sm:p-8 text-center shadow-sm space-y-5 mt-4 mb-20"
          >
            <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-50 dark:bg-amber-950/60 border border-amber-200 dark:border-amber-800 text-[#D97706]">
              <Lock className="h-7 w-7" aria-hidden="true" />
            </div>
            <div className="space-y-2">
              <p className="text-xs font-black uppercase tracking-wider text-[#C81E1E]">
                {exam.label} · Offizielles telc B2 Modell
              </p>
              <h1 className="font-display text-xl sm:text-2xl font-extrabold text-[#162647] dark:text-white">
                {exam.themeDe}
              </h1>
              <p dir="rtl" className="text-sm font-semibold text-slate-500 dark:text-slate-400">
                {exam.themeAr}
              </p>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed pt-1">
                <strong>B2 Prüfung 1</strong> ist für alle Gäste kostenlos verfügbar. Melde dich an
                oder schalte dein GoGermany-Konto frei, um alle sechs kompletten telc-Deutsch-B2-Modellprüfungen
                (Prüfung 1 bis 6) inklusive Hörverstehen, Musterlösungen und offizieller Notenberechnung
                zu trainieren.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
              <button
                type="button"
                data-testid="telc-b2-unlock-login-btn"
                onClick={() =>
                  onOpenLogin(
                    `Melde dich an, um ${exam.label} („${exam.themeDe}“) und alle weiteren telc-B2-Modellprüfungen freizuschalten.`
                  )
                }
                className="w-full sm:w-auto inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[#C81E1E] hover:bg-[#A91818] px-5 text-sm font-extrabold text-white shadow-xs cursor-pointer"
              >
                <Lock className="h-4 w-4" aria-hidden="true" />
                <span>Jetzt anmelden &amp; freischalten</span>
              </button>
              <button
                type="button"
                onClick={() =>
                  setActiveExamId(
                    exam.sourcePackage === 'komplettpaket'
                      ? GOGERMANY_TELC_B2_KOMPLETTPAKET_EXAMS[0].id
                      : TELC_B2_OFFICIAL_EXAMS[0].id
                  )
                }
                className="w-full sm:w-auto inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-5 text-sm font-extrabold text-[#162647] dark:text-slate-100 cursor-pointer"
              >
                <span>Zu Prüfung 1 (Kostenlos)</span>
              </button>
            </div>
          </div>
        ) : (
          <>
            {/* MOBILE SPLIT-SCREEN TOGGLE (ONLY ON SPLIT-SCREEN SUBTESTS) */}
            {activeTab !== 'ergebnis' && (
              <div className="lg:hidden mb-4 grid grid-cols-2 gap-1.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-1">
                <button
                  type="button"
                  data-testid="telc-b2-mobile-pane-source"
                  onClick={() => setMobilePane('source')}
                  className={`h-9 rounded-lg text-xs font-extrabold cursor-pointer ${
                    mobilePane === 'source'
                      ? 'bg-[#162647] dark:bg-blue-600 text-white'
                      : 'text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {activeTab === 'hoerverstehen'
                    ? 'Audio & Transkript'
                    : activeTab === 'schreiben'
                      ? 'Anzeige & Punkte'
                      : activeTab === 'sprechen'
                        ? 'Aufgabenblatt'
                        : 'Texte & Material'}
                </button>
                <button
                  type="button"
                  data-testid="telc-b2-mobile-pane-tasks"
                  onClick={() => setMobilePane('tasks')}
                  className={`h-9 rounded-lg text-xs font-extrabold cursor-pointer ${
                    mobilePane === 'tasks'
                      ? 'bg-[#C81E1E] text-white'
                      : 'text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {activeTab === 'schreiben'
                    ? 'Mein Brief'
                    : activeTab === 'sprechen'
                      ? 'Muster & Punkte'
                      : 'Aufgaben'}
                </button>
              </div>
            )}

            {/* ==================== SUBTEST 1: LESEVERSTEHEN (75 PKT.) ==================== */}
            {activeTab === 'leseverstehen' && (
              <div className="space-y-5">
                {/* Full-width rounded colored header banner */}
                <ExerciseHeaderBanner
                  eyebrow={`${exam.label} · Subtest 1: Leseverstehen`}
                  title={`Lesen Teil ${readingPart} – ${exam.themeDe}`}
                  subtitleDe={
                    readingPart === 1
                      ? exam.leseverstehen.teil1.instructionsDe
                      : readingPart === 2
                        ? exam.leseverstehen.teil2.instructionsDe
                        : exam.leseverstehen.teil3.instructionsDe
                  }
                  tone="navy"
                  rightSlot={
                    <span className="rounded-xl border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-extrabold text-white tabular-nums">
                      {session.evaluatedReading
                        ? `Ergebnis LV: ${formatTelcPointsDe(officialResult.leseverstehen.total)} / 75 Pkt.`
                        : 'Max. 75 Pkt. · 90 Min. inkl. SB'}
                    </span>
                  }
                />

                {/* LESEN TEIL 1: UNIFIED 2-COLUMN DRAG-DROP + TAP */}
                {readingPart === 1 && (() => {
                  const lv1SlotKeys = exam.leseverstehen.teil1.items.map((it) => String(it.number));
                  const lv1State = buildScopedDropState(lv1SlotKeys);
                  return (
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
                      {/* LEFT (SCROLLABLE): TEXT CARDS WITH LEFT ACCENT + TOP DROPZONE */}
                      <div className={`lg:col-span-7 space-y-4 ${mobilePane === 'tasks' ? 'hidden lg:block' : ''}`}>
                        {exam.leseverstehen.teil1.items.map((item) => {
                          const sk = String(item.number);
                          const chosen = lv1State.assignments[sk] ?? '';
                          const isRight = chosen === item.correctKey;
                          const chosenHeading = exam.leseverstehen.teil1.headings.find((h) => h.key === chosen);
                          const correctHeading = exam.leseverstehen.teil1.headings.find((h) => h.key === item.correctKey);
                          return (
                            <article
                              key={item.number}
                              data-testid={`telc-b2-task-${item.number}`}
                              className={`rounded-2xl border border-l-4 bg-white dark:bg-[#111827] p-4 sm:p-5 shadow-xs space-y-3 ${
                                session.evaluatedReading
                                  ? isRight
                                    ? 'border-emerald-300 dark:border-emerald-700 border-l-emerald-500'
                                    : 'border-rose-300 dark:border-rose-700 border-l-rose-500'
                                  : 'border-slate-200 dark:border-slate-800 border-l-[#25509A]'
                              }`}
                            >
                              <DropZoneSlot
                                slotKey={sk}
                                ariaLabel={`Antwortfeld für Text ${item.number}`}
                                assignedKey={chosen || null}
                                assignedLabel={chosenHeading?.text ?? null}
                                isActiveSlot={lv1State.activeSlotKey === sk}
                                hasPendingOption={Boolean(lv1State.pendingOptionKey)}
                                pendingOptionHint={lv1State.pendingOptionKey}
                                isEvaluated={session.evaluatedReading}
                                isCorrect={isRight}
                                correctKey={item.correctKey}
                                correctLabel={correctHeading?.text}
                                isDark={isDark}
                                onDropOption={(optKey) =>
                                  commitScopedDropState(lv1SlotKeys, applyOptionDrop(lv1State, sk, optKey))
                                }
                                onClickSlot={() =>
                                  commitScopedDropState(lv1SlotKeys, applySlotClick(lv1State, sk))
                                }
                                onClearSlot={() =>
                                  commitScopedDropState(lv1SlotKeys, clearSlotSelection(lv1State, sk))
                                }
                              />
                              <div className="flex items-center justify-between gap-2">
                                <span className="inline-flex h-6 items-center rounded-md bg-[#162647] dark:bg-blue-700 px-2 text-xs font-black text-white">
                                  Aufgabe {item.number} · Text {item.number}
                                </span>
                                <span className="text-[11px] font-bold text-slate-500">5 Pkt.</span>
                              </div>
                              <p className={`text-slate-700 dark:text-slate-200 ${fontSizeClass}`}>
                                {renderClickableText(item.text)}
                              </p>
                              {session.evaluatedReading && (
                                <div
                                  className={`rounded-xl px-3.5 py-2.5 text-xs space-y-1 ${
                                    isRight
                                      ? 'bg-emerald-50 dark:bg-emerald-950/50 text-emerald-900 dark:text-emerald-200 border border-emerald-200 dark:border-emerald-800'
                                      : 'bg-rose-50 dark:bg-rose-950/50 text-rose-900 dark:text-rose-200 border border-rose-200 dark:border-rose-800'
                                  }`}
                                >
                                  <p className="font-bold">
                                    {isRight ? 'Richtig (+5 Pkt.)' : `Richtige Überschrift: ${item.correctKey.toUpperCase()}`} — {item.explanationDe}
                                  </p>
                                  <p dir="rtl" className="opacity-90">
                                    {item.explanationAr}
                                  </p>
                                </div>
                              )}
                            </article>
                          );
                        })}
                      </div>

                      {/* RIGHT (STICKY): WHITE COLLECTION CARD WITH HEADINGS (a–j) */}
                      <aside
                        className={`lg:col-span-5 lg:sticky lg:top-36 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-4 sm:p-5 shadow-xs space-y-3 ${
                          mobilePane === 'source' ? 'hidden lg:block' : ''
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 border-b border-slate-100 dark:border-slate-800 pb-2.5">
                          <h2 className="font-display text-sm sm:text-base font-extrabold text-[#162647] dark:text-white">
                            Überschriften (a – j)
                          </h2>
                          <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400">
                            Ziehen oder anklicken
                          </span>
                        </div>
                        <div className="space-y-2">
                          {exam.leseverstehen.teil1.headings.map((h) => {
                            const used = getOptionUsageSlots(lv1State.assignments, h.key);
                            return (
                              <DraggableBankOption
                                key={h.key}
                                optionKey={h.key}
                                label={h.text}
                                usedInLabel={used.length > 0 ? `Text ${used.join(', ')}` : null}
                                isPending={lv1State.pendingOptionKey === h.key}
                                isEvaluated={session.evaluatedReading}
                                isDark={isDark}
                                onClick={() =>
                                  commitScopedDropState(lv1SlotKeys, applyBankOptionClick(lv1State, h.key))
                                }
                              />
                            );
                          })}
                        </div>
                      </aside>
                    </div>
                  );
                })()}

                {/* LESEN TEIL 2: SPLIT SCREEN ARTICLES + MC CARDS */}
                {readingPart === 2 && (
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
                    <div className={`lg:col-span-6 space-y-4 ${mobilePane === 'tasks' ? 'hidden lg:block' : ''}`}>
                      {exam.leseverstehen.teil2.articles.map((art) => (
                        <article
                          key={art.id}
                          className="rounded-2xl border border-l-4 border-slate-200 dark:border-slate-800 border-l-[#25509A] bg-white dark:bg-[#111827] p-5 space-y-3 shadow-xs"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="inline-flex rounded-lg bg-[#162647] text-white px-2.5 py-1 text-[11px] font-black uppercase">
                              {art.label}
                            </span>
                            <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                              Wort anklicken zum Übersetzen
                            </span>
                          </div>
                          <h2 className="font-display text-lg font-extrabold text-[#162647] dark:text-white leading-snug">
                            {art.title}
                          </h2>
                          <div className={`space-y-3 text-slate-700 dark:text-slate-300 ${fontSizeClass}`}>
                            {art.paragraphs.map((p, idx) => (
                              <p key={idx}>{renderClickableText(p)}</p>
                            ))}
                          </div>
                        </article>
                      ))}
                    </div>

                    <div className={`lg:col-span-6 space-y-4 ${mobilePane === 'source' ? 'hidden lg:block' : ''}`}>
                      {exam.leseverstehen.teil2.questions.map((q) => {
                        const chosen = session.answers[q.number] ?? '';
                        const isRight = chosen === q.correctKey;
                        return (
                          <div
                            key={q.number}
                            data-testid={`telc-b2-task-${q.number}`}
                            className={`rounded-2xl border border-l-4 bg-white dark:bg-[#111827] p-4 sm:p-5 space-y-3 shadow-xs ${
                              session.evaluatedReading
                                ? isRight
                                  ? 'border-emerald-300 dark:border-emerald-700 border-l-emerald-500'
                                  : 'border-rose-300 dark:border-rose-700 border-l-rose-500'
                                : 'border-slate-200 dark:border-slate-800 border-l-[#25509A]'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-xs font-black uppercase text-[#C81E1E]">
                                Aufgabe {q.number} ({q.articleId === 'art1' ? 'Artikel 1' : 'Artikel 2'})
                              </span>
                              <span className="text-[11px] font-bold text-slate-500">5 Pkt.</span>
                            </div>
                            <p className={`font-bold text-[#162647] dark:text-white ${fontSizeClass}`}>
                              {q.prompt}
                            </p>
                            <div className="space-y-2">
                              {q.options.map((opt) => {
                                const selected = chosen === opt.key;
                                const showGood = session.evaluatedReading && opt.key === q.correctKey;
                                const showBad =
                                  session.evaluatedReading && selected && opt.key !== q.correctKey;
                                return (
                                  <button
                                    key={opt.key}
                                    type="button"
                                    data-testid={`telc-b2-q-${q.number}-opt-${opt.key}`}
                                    onClick={() => setAnswer(q.number, opt.key)}
                                    className={`w-full flex items-start gap-2.5 rounded-xl border px-3.5 py-2.5 text-left text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                                      showGood
                                        ? 'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-500 text-emerald-900 dark:text-emerald-100'
                                        : showBad
                                          ? 'bg-rose-50 dark:bg-rose-950/60 border-rose-500 text-rose-900 dark:text-rose-100'
                                          : selected
                                            ? 'bg-[#162647] dark:bg-blue-600 border-[#162647] text-white'
                                            : 'border-slate-200 dark:border-slate-700 bg-[#F8FAFC] dark:bg-slate-900/60 text-[#162647] dark:text-slate-200 hover:border-[#162647]'
                                    }`}
                                  >
                                    <span className="font-black uppercase">{opt.key})</span>
                                    <span>{opt.label}</span>
                                  </button>
                                );
                              })}
                            </div>
                            {session.evaluatedReading && (
                              <div
                                className={`rounded-xl px-3 py-2 text-xs space-y-1 ${
                                  isRight
                                    ? 'bg-emerald-50 dark:bg-emerald-950/50 text-emerald-900 dark:text-emerald-200 border border-emerald-200 dark:border-emerald-800'
                                    : 'bg-rose-50 dark:bg-rose-950/50 text-rose-900 dark:text-rose-200 border border-rose-200 dark:border-rose-800'
                                }`}
                              >
                                <p className="font-bold">
                                  {isRight ? 'Richtig (+5 Pkt.)' : `Lösung: ${q.correctKey.toUpperCase()}`} — {q.explanationDe}
                                </p>
                                <p dir="rtl" className="opacity-90">
                                  {q.explanationAr}
                                </p>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* LESEN TEIL 3: UNIFIED 2-COLUMN DRAG-DROP + TAP */}
                {readingPart === 3 && (() => {
                  const lv3SlotKeys = exam.leseverstehen.teil3.situations.map((s) => String(s.number));
                  const lv3State = buildScopedDropState(lv3SlotKeys);
                  return (
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
                      <div className={`lg:col-span-7 space-y-3.5 ${mobilePane === 'tasks' ? 'hidden lg:block' : ''}`}>
                        {exam.leseverstehen.teil3.situations.map((sit) => {
                          const sk = String(sit.number);
                          const chosen = lv3State.assignments[sk] ?? '';
                          const isRight = chosen === sit.correctKey;
                          const chosenAd = exam.leseverstehen.teil3.ads.find((a) => a.key === chosen);
                          const correctAd = exam.leseverstehen.teil3.ads.find((a) => a.key === sit.correctKey);
                          return (
                            <article
                              key={sit.number}
                              data-testid={`telc-b2-task-${sit.number}`}
                              className={`rounded-2xl border border-l-4 bg-white dark:bg-[#111827] p-4 space-y-3 shadow-xs ${
                                session.evaluatedReading
                                  ? isRight
                                    ? 'border-emerald-300 dark:border-emerald-700 border-l-emerald-500'
                                    : 'border-rose-300 dark:border-rose-700 border-l-rose-500'
                                  : 'border-slate-200 dark:border-slate-800 border-l-[#25509A]'
                              }`}
                            >
                              <DropZoneSlot
                                slotKey={sk}
                                ariaLabel={`Antwortfeld für Situation ${sit.number}`}
                                assignedKey={chosen || null}
                                assignedLabel={
                                  chosen === 'x' ? 'Keine Anzeige passt' : chosenAd?.title ?? null
                                }
                                isActiveSlot={lv3State.activeSlotKey === sk}
                                hasPendingOption={Boolean(lv3State.pendingOptionKey)}
                                pendingOptionHint={lv3State.pendingOptionKey}
                                isEvaluated={session.evaluatedReading}
                                isCorrect={isRight}
                                correctKey={sit.correctKey}
                                correctLabel={
                                  sit.correctKey === 'x' ? 'Keine Anzeige passt' : correctAd?.title
                                }
                                isDark={isDark}
                                onDropOption={(optKey) =>
                                  commitScopedDropState(
                                    lv3SlotKeys,
                                    applyOptionDrop(lv3State, sk, optKey, ['x'])
                                  )
                                }
                                onClickSlot={() =>
                                  commitScopedDropState(
                                    lv3SlotKeys,
                                    applySlotClick(lv3State, sk, ['x'])
                                  )
                                }
                                onClearSlot={() =>
                                  commitScopedDropState(lv3SlotKeys, clearSlotSelection(lv3State, sk))
                                }
                              />
                              <div className="flex items-center justify-between gap-2">
                                <span className="inline-flex h-6 items-center rounded-md bg-[#162647] dark:bg-blue-700 px-2 text-xs font-black text-white">
                                  Situation {sit.number}
                                </span>
                                <span className="text-[11px] font-bold text-slate-500">2,5 Pkt.</span>
                              </div>
                              <p className={`font-medium text-[#162647] dark:text-slate-200 ${fontSizeClass}`}>
                                {sit.text}
                              </p>
                              {session.evaluatedReading && (
                                <div
                                  className={`rounded-xl px-3 py-2 text-xs space-y-1 ${
                                    isRight
                                      ? 'bg-emerald-50 dark:bg-emerald-950/50 text-emerald-900 dark:text-emerald-200 border border-emerald-200 dark:border-emerald-800'
                                      : 'bg-rose-50 dark:bg-rose-950/50 text-rose-900 dark:text-rose-200 border border-rose-200 dark:border-rose-800'
                                  }`}
                                >
                                  <p className="font-bold">
                                    {isRight
                                      ? 'Richtig (+2,5 Pkt.)'
                                      : `Lösung: ${sit.correctKey === 'x' ? 'x (keine passende Anzeige)' : sit.correctKey.toUpperCase()}`}{' '}
                                    — {sit.explanationDe}
                                  </p>
                                  <p dir="rtl" className="opacity-90">
                                    {sit.explanationAr}
                                  </p>
                                </div>
                              )}
                            </article>
                          );
                        })}
                      </div>

                      <aside
                        className={`lg:col-span-5 lg:sticky lg:top-36 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-4 sm:p-5 shadow-xs space-y-3 max-h-[80vh] overflow-y-auto ${
                          mobilePane === 'source' ? 'hidden lg:block' : ''
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 border-b border-slate-100 dark:border-slate-800 pb-2.5">
                          <h2 className="font-display text-sm sm:text-base font-extrabold text-[#162647] dark:text-white">
                            12 Anzeigen (a – l &amp; X)
                          </h2>
                          <span className="text-[11px] font-bold text-[#C81E1E]">
                            x = keine passt
                          </span>
                        </div>
                        <div className="space-y-2">
                          {exam.leseverstehen.teil3.ads.map((ad) => {
                            const used = getOptionUsageSlots(lv3State.assignments, ad.key);
                            return (
                              <DraggableBankOption
                                key={ad.key}
                                optionKey={ad.key}
                                label={ad.title}
                                subContent={
                                  <p className="text-xs text-slate-600 dark:text-slate-300 font-normal leading-relaxed">
                                    {ad.body}
                                  </p>
                                }
                                usedInLabel={used.length > 0 ? `Sit. ${used.join(', ')}` : null}
                                isPending={lv3State.pendingOptionKey === ad.key}
                                isEvaluated={session.evaluatedReading}
                                isDark={isDark}
                                onClick={() =>
                                  commitScopedDropState(
                                    lv3SlotKeys,
                                    applyBankOptionClick(lv3State, ad.key, ['x'])
                                  )
                                }
                              />
                            );
                          })}
                          <DraggableBankOption
                            optionKey="x"
                            label="X – Keine Anzeige passt"
                            usedInLabel={(() => {
                              const used = getOptionUsageSlots(lv3State.assignments, 'x');
                              return used.length > 0 ? `Sit. ${used.join(', ')}` : null;
                            })()}
                            isPending={lv3State.pendingOptionKey === 'x'}
                            isEvaluated={session.evaluatedReading}
                            isDark={isDark}
                            onClick={() =>
                              commitScopedDropState(
                                lv3SlotKeys,
                                applyBankOptionClick(lv3State, 'x', ['x'])
                              )
                            }
                          />
                        </div>
                      </aside>
                    </div>
                  );
                })()}

                {/* THREE CENTERED BOTTOM ACTION BUTTONS */}
                <ExerciseBottomActions
                  isEvaluated={session.evaluatedReading}
                  submitTestId="telc-b2-eval-lesen-btn"
                  isDark={isDark}
                  onSubmit={() => {
                    updateSession((prev) => ({ ...prev, evaluatedReading: true }));
                    onCompleteSubtest?.('leseverstehen');
                  }}
                  onReset={resetCurrentExam}
                  onBackToHome={() => {
                    stopAudio();
                    onBack();
                  }}
                  extraAction={
                    readingPart < 3 ? (
                      <button
                        type="button"
                        onClick={() => setReadingPart((readingPart + 1) as ReadingPart)}
                        className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-slate-300 dark:border-slate-700 px-4 text-sm font-bold text-[#162647] dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
                      >
                        Weiter zu Teil {readingPart + 1} →
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setActiveTab('sprachbausteine')}
                        className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-slate-300 dark:border-slate-700 px-4 text-sm font-bold text-[#162647] dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
                      >
                        Weiter zu Sprachbausteine →
                      </button>
                    )
                  }
                />
              </div>
            )}

            {/* ==================== SUBTEST 2: SPRACHBAUSTEINE (30 PKT.) ==================== */}
            {activeTab === 'sprachbausteine' && (
              <div className="space-y-5">
                <ExerciseHeaderBanner
                  eyebrow={`${exam.label} · Subtest 2: Sprachbausteine`}
                  title={`Sprachbausteine Teil ${sbPart} – ${
                    sbPart === 1 ? exam.sprachbausteine.teil1.title : exam.sprachbausteine.teil2.title
                  }`}
                  subtitleDe={
                    sbPart === 1
                      ? exam.sprachbausteine.teil1.instructionsDe
                      : exam.sprachbausteine.teil2.instructionsDe
                  }
                  tone="indigo"
                  rightSlot={
                    <span className="rounded-xl border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-extrabold text-white tabular-nums">
                      {session.evaluatedSprachbausteine
                        ? `Ergebnis SB: ${formatTelcPointsDe(officialResult.sprachbausteine.total)} / 30 Pkt.`
                        : 'Max. 30 Pkt. (1,5 Pkt. je Lücke)'}
                    </span>
                  }
                />

                {sbPart === 1 ? (
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
                    <div className={`lg:col-span-6 space-y-4 ${mobilePane === 'tasks' ? 'hidden lg:block' : ''}`}>
                      <article className="rounded-2xl border border-l-4 border-slate-200 dark:border-slate-800 border-l-[#25509A] bg-white dark:bg-[#111827] p-5 space-y-3 shadow-xs">
                        <h2 className="font-display text-base sm:text-lg font-extrabold text-[#162647] dark:text-white">
                          {exam.sprachbausteine.teil1.title}
                        </h2>
                        {exam.sprachbausteine.teil1.salutation && (
                          <p className={`font-semibold text-slate-800 dark:text-slate-200 ${fontSizeClass}`}>
                            {exam.sprachbausteine.teil1.salutation}
                          </p>
                        )}
                        <p className={`text-slate-700 dark:text-slate-300 whitespace-pre-line ${fontSizeClass}`}>
                          {renderGapText(exam.sprachbausteine.teil1.bodyWithGaps, 'sb1')}
                        </p>
                        {exam.sprachbausteine.teil1.closing && (
                          <p className={`font-semibold text-slate-800 dark:text-slate-200 whitespace-pre-line ${fontSizeClass}`}>
                            {exam.sprachbausteine.teil1.closing}
                          </p>
                        )}
                      </article>
                    </div>

                    <div className={`lg:col-span-6 space-y-3 ${mobilePane === 'source' ? 'hidden lg:block' : ''}`}>
                      {exam.sprachbausteine.teil1.items.map((item) => {
                        const chosen = session.answers[item.number] ?? '';
                        const isRight = chosen === item.correctKey;
                        return (
                          <div
                            key={item.number}
                            data-testid={`telc-b2-task-${item.number}`}
                            className={`rounded-2xl border border-l-4 bg-white dark:bg-[#111827] p-3.5 sm:p-4 space-y-2.5 shadow-xs ${
                              session.evaluatedSprachbausteine
                                ? isRight
                                  ? 'border-emerald-300 dark:border-emerald-700 border-l-emerald-500'
                                  : 'border-rose-300 dark:border-rose-700 border-l-rose-500'
                                : 'border-slate-200 dark:border-slate-800 border-l-[#25509A]'
                            }`}
                          >
                            <div className="flex items-center justify-between">
                              <span className="text-xs font-black uppercase text-[#C81E1E]">
                                Lücke {item.number}
                              </span>
                              <span className="text-[11px] font-bold text-slate-500">1,5 Pkt.</span>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                              {item.options.map((opt) => {
                                const selected = chosen === opt.key;
                                const showGood =
                                  session.evaluatedSprachbausteine && opt.key === item.correctKey;
                                const showBad =
                                  session.evaluatedSprachbausteine &&
                                  selected &&
                                  opt.key !== item.correctKey;
                                return (
                                  <button
                                    key={opt.key}
                                    type="button"
                                    data-testid={`telc-b2-q-${item.number}-opt-${opt.key}`}
                                    onClick={() => setAnswer(item.number, opt.key)}
                                    className={`rounded-xl border px-3 py-2 text-left text-xs font-bold transition-colors cursor-pointer ${
                                      showGood
                                        ? 'bg-emerald-600 border-emerald-600 text-white'
                                        : showBad
                                          ? 'bg-rose-600 border-rose-600 text-white'
                                          : selected
                                            ? 'bg-[#162647] dark:bg-blue-600 border-[#162647] text-white'
                                            : 'border-slate-200 dark:border-slate-700 bg-[#F8FAFC] dark:bg-slate-900 text-[#162647] dark:text-slate-100 hover:border-[#162647]'
                                    }`}
                                  >
                                    <span className="font-black uppercase mr-1">{opt.key})</span>
                                    {opt.label}
                                  </button>
                                );
                              })}
                            </div>
                            {session.evaluatedSprachbausteine && (
                              <div
                                className={`rounded-xl px-3 py-2 text-xs space-y-0.5 ${
                                  isRight
                                    ? 'bg-emerald-50 dark:bg-emerald-950/50 text-emerald-900 dark:text-emerald-200 border border-emerald-200 dark:border-emerald-800'
                                    : 'bg-rose-50 dark:bg-rose-950/50 text-rose-900 dark:text-rose-200 border border-rose-200 dark:border-rose-800'
                                }`}
                              >
                                <p className="font-bold">
                                  {isRight ? 'Richtig (+1,5 Pkt.)' : `Lösung: ${item.correctKey.toUpperCase()}`} — {item.explanationDe}
                                </p>
                                <p dir="rtl">{item.explanationAr}</p>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ) : (() => {
                  const sb2SlotKeys = exam.sprachbausteine.teil2.items.map((it) => String(it.number));
                  const sb2State = buildScopedDropState(sb2SlotKeys);
                  return (
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
                      <div className={`lg:col-span-7 space-y-4 ${mobilePane === 'tasks' ? 'hidden lg:block' : ''}`}>
                        <article className="rounded-2xl border border-l-4 border-slate-200 dark:border-slate-800 border-l-[#25509A] bg-white dark:bg-[#111827] p-5 space-y-3 shadow-xs">
                          <h2 className="font-display text-base sm:text-lg font-extrabold text-[#162647] dark:text-white">
                            {exam.sprachbausteine.teil2.title}
                          </h2>
                          <p className={`text-slate-700 dark:text-slate-300 whitespace-pre-line ${fontSizeClass}`}>
                            {renderGapText(exam.sprachbausteine.teil2.bodyWithGaps, 'sb2')}
                          </p>
                        </article>

                        <div className="space-y-3">
                          {exam.sprachbausteine.teil2.items.map((item) => {
                            const sk = String(item.number);
                            const chosen = sb2State.assignments[sk] ?? '';
                            const isRight = chosen === item.correctKey;
                            const chosenWord = exam.sprachbausteine.teil2.wordBox.find(
                              (w) => w.key === chosen
                            )?.word;
                            const correctWord =
                              exam.sprachbausteine.teil2.wordBox.find((w) => w.key === item.correctKey)
                                ?.word ?? '';
                            return (
                              <div
                                key={item.number}
                                data-testid={`telc-b2-task-${item.number}`}
                                className={`rounded-2xl border border-l-4 bg-white dark:bg-[#111827] p-3.5 sm:p-4 space-y-2.5 shadow-xs ${
                                  session.evaluatedSprachbausteine
                                    ? isRight
                                      ? 'border-emerald-300 dark:border-emerald-700 border-l-emerald-500'
                                      : 'border-rose-300 dark:border-rose-700 border-l-rose-500'
                                    : 'border-slate-200 dark:border-slate-800 border-l-[#25509A]'
                                }`}
                              >
                                <div className="flex items-center justify-between gap-2">
                                  <span className="inline-flex h-6 items-center rounded-md bg-[#162647] dark:bg-blue-700 px-2 text-xs font-black text-white">
                                    Lücke [{item.number}]
                                  </span>
                                  <span className="text-[11px] font-bold text-slate-500">1,5 Pkt.</span>
                                </div>
                                <DropZoneSlot
                                  slotKey={sk}
                                  compact
                                  ariaLabel={`Antwortfeld für Lücke ${item.number}`}
                                  assignedKey={chosen || null}
                                  assignedLabel={chosenWord ?? null}
                                  isActiveSlot={sb2State.activeSlotKey === sk}
                                  hasPendingOption={Boolean(sb2State.pendingOptionKey)}
                                  pendingOptionHint={sb2State.pendingOptionKey}
                                  isEvaluated={session.evaluatedSprachbausteine}
                                  isCorrect={isRight}
                                  correctKey={item.correctKey}
                                  correctLabel={correctWord}
                                  isDark={isDark}
                                  onDropOption={(optKey) =>
                                    commitScopedDropState(sb2SlotKeys, applyOptionDrop(sb2State, sk, optKey))
                                  }
                                  onClickSlot={() =>
                                    commitScopedDropState(sb2SlotKeys, applySlotClick(sb2State, sk))
                                  }
                                  onClearSlot={() =>
                                    commitScopedDropState(sb2SlotKeys, clearSlotSelection(sb2State, sk))
                                  }
                                />
                                {session.evaluatedSprachbausteine && (
                                  <div
                                    className={`rounded-xl px-3 py-2 text-xs space-y-0.5 ${
                                      isRight
                                        ? 'bg-emerald-50 dark:bg-emerald-950/50 text-emerald-900 dark:text-emerald-200 border border-emerald-200 dark:border-emerald-800'
                                        : 'bg-rose-50 dark:bg-rose-950/50 text-rose-900 dark:text-rose-200 border border-rose-200 dark:border-rose-800'
                                    }`}
                                  >
                                    <p className="font-bold">
                                      {isRight
                                        ? 'Richtig (+1,5 Pkt.)'
                                        : `Lösung: ${item.correctKey.toUpperCase()}) ${correctWord}`}{' '}
                                      — {item.explanationDe}
                                    </p>
                                    <p dir="rtl">{item.explanationAr}</p>
                                  </div>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      </div>

                      <aside
                        data-testid="telc-b2-sb2-wordbox"
                        className={`lg:col-span-5 lg:sticky lg:top-36 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-4 sm:p-5 shadow-xs space-y-3 ${
                          mobilePane === 'source' ? 'hidden lg:block' : ''
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 border-b border-slate-100 dark:border-slate-800 pb-2.5">
                          <h3 className="font-display text-sm font-extrabold text-[#162647] dark:text-white">
                            Wortkasten (a – o · 15 Wörter)
                          </h3>
                          <span className="text-[11px] font-bold text-slate-500">
                            Ziehen oder anklicken
                          </span>
                        </div>
                        <div className="space-y-1.5">
                          {exam.sprachbausteine.teil2.wordBox.map((wb) => {
                            const used = getOptionUsageSlots(sb2State.assignments, wb.key);
                            return (
                              <DraggableBankOption
                                key={wb.key}
                                optionKey={wb.key}
                                label={wb.word}
                                compact
                                usedInLabel={used.length > 0 ? `[${used.join(', ')}]` : null}
                                isPending={sb2State.pendingOptionKey === wb.key}
                                isEvaluated={session.evaluatedSprachbausteine}
                                isDark={isDark}
                                onClick={() =>
                                  commitScopedDropState(sb2SlotKeys, applyBankOptionClick(sb2State, wb.key))
                                }
                              />
                            );
                          })}
                        </div>
                      </aside>
                    </div>
                  );
                })()}

                <ExerciseBottomActions
                  isEvaluated={session.evaluatedSprachbausteine}
                  submitTestId="telc-b2-eval-sb-btn"
                  isDark={isDark}
                  onSubmit={() => {
                    updateSession((prev) => ({ ...prev, evaluatedSprachbausteine: true }));
                    onCompleteSubtest?.('sprachbausteine');
                  }}
                  onReset={resetCurrentExam}
                  onBackToHome={() => {
                    stopAudio();
                    onBack();
                  }}
                  extraAction={
                    sbPart === 1 ? (
                      <button
                        type="button"
                        onClick={() => setSbPart(2)}
                        className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-slate-300 dark:border-slate-700 px-4 text-sm font-bold text-[#162647] dark:text-slate-100 cursor-pointer"
                      >
                        Weiter zu Teil 2 (31–40) →
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setActiveTab('hoerverstehen')}
                        className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-slate-300 dark:border-slate-700 px-4 text-sm font-bold text-[#162647] dark:text-slate-100 cursor-pointer"
                      >
                        Weiter zu Hörverstehen →
                      </button>
                    )
                  }
                />
              </div>
            )}

            {/* ==================== SUBTEST 3: HÖRVERSTEHEN (75 PKT.) ==================== */}
            {activeTab === 'hoerverstehen' && (
              <div className="space-y-5">
                <ExerciseHeaderBanner
                  eyebrow={`${exam.label} · Subtest 3: Hörverstehen`}
                  title={`Hören Teil ${listeningPart} – ${exam.themeDe}`}
                  subtitleDe={
                    listeningPart === 1
                      ? exam.hoerverstehen.teil1.instructionsDe
                      : listeningPart === 2
                        ? exam.hoerverstehen.teil2.instructionsDe
                        : exam.hoerverstehen.teil3.instructionsDe
                  }
                  tone="navy"
                  rightSlot={
                    <span className="rounded-xl border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-extrabold text-white tabular-nums">
                      {session.evaluatedListening
                        ? `Ergebnis HV: ${formatTelcPointsDe(officialResult.hoerverstehen.total)} / 75 Pkt.`
                        : 'Max. 75 Pkt. · ca. 20 Min.'}
                    </span>
                  }
                />

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
                  {/* LEFT: INTEGRATED AUDIO PLAYER + LOCKED/REVEALED TRANSCRIPT */}
                  <div
                    className={`lg:col-span-5 space-y-4 ${
                      mobilePane === 'tasks' ? 'hidden lg:block' : ''
                    }`}
                  >
                    <div
                      data-testid="telc-b2-audio-player"
                      className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-5 space-y-4"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <span className="text-[11px] font-black uppercase tracking-wider text-[#C81E1E]">
                            Hörtext · Teil {listeningPart}
                          </span>
                          <h2 className="font-display text-base font-extrabold text-[#162647] dark:text-white mt-0.5">
                            {listeningPart === 1
                              ? exam.hoerverstehen.teil1.title
                              : listeningPart === 2
                                ? exam.hoerverstehen.teil2.title
                                : exam.hoerverstehen.teil3.title}
                          </h2>
                        </div>
                        <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-rose-50 dark:bg-rose-950/60 text-[#C81E1E] shrink-0">
                          <Headphones className="h-5 w-5" aria-hidden="true" />
                        </span>
                      </div>

                      {/* Controls */}
                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          data-testid="telc-b2-audio-play-btn"
                          onClick={toggleListeningPlay}
                          className="inline-flex h-10 items-center gap-2 rounded-xl bg-[#C81E1E] hover:bg-[#A91818] px-4 text-xs font-extrabold text-white cursor-pointer"
                        >
                          {audioPlaying ? (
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
                          onClick={() => {
                            stopAudio();
                            setAudioLineIdx(0);
                          }}
                          aria-label="Audio stoppen"
                          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 cursor-pointer"
                        >
                          <Square className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>

                        <div className="ml-auto inline-flex items-center gap-1 rounded-xl bg-slate-100 dark:bg-slate-800 p-1">
                          {([0.8, 1.0] as const).map((rate) => (
                            <button
                              key={rate}
                              type="button"
                              onClick={() => {
                                setAudioRate(rate);
                                audioRateRef.current = rate;
                              }}
                              className={`h-8 px-2.5 rounded-lg text-xs font-extrabold tabular-nums cursor-pointer ${
                                audioRate === rate
                                  ? 'bg-[#162647] dark:bg-blue-600 text-white'
                                  : 'text-slate-600 dark:text-slate-300'
                              }`}
                            >
                              {rate.toFixed(1)}x
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Timeline scrubber */}
                      <div className="space-y-1.5">
                        <div className="flex items-center justify-between text-[11px] font-bold text-slate-500 dark:text-slate-400">
                          <span>
                            Abschnitt {Math.min(audioLineIdx + 1, currentListeningLines.length)} von{' '}
                            {currentListeningLines.length}
                          </span>
                          <span>
                            {currentListeningLines[audioLineIdx]?.speaker ?? 'Sprecher'}
                          </span>
                        </div>
                        <input
                          type="range"
                          aria-label="Hörtext-Zeitleiste"
                          min={0}
                          max={Math.max(0, currentListeningLines.length - 1)}
                          value={Math.min(audioLineIdx, currentListeningLines.length - 1)}
                          onChange={(e) => {
                            const idx = Number(e.target.value);
                            setAudioLineIdx(idx);
                            if (audioPlaying) {
                              speakLinesFrom(currentListeningLines, idx);
                            }
                          }}
                          className="w-full accent-[#C81E1E]"
                        />
                      </div>

                      {/* TRANSCRIPT: STRICTLY LOCKED BEFORE EVALUATION */}
                      <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
                        {!session.evaluatedListening ? (
                          <div
                            data-testid="telc-b2-transcript-locked"
                            className="flex items-center gap-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/60 px-3.5 py-2.5 text-xs font-semibold text-slate-600 dark:text-slate-400"
                          >
                            <Lock className="h-4 w-4 text-slate-400 shrink-0" aria-hidden="true" />
                            <span>
                              Das Hörtext-Transkript wird erst nach Klick auf „Hörverstehen auswerten“
                              freigeschaltet.
                            </span>
                          </div>
                        ) : (
                          <div className="space-y-2">
                            <button
                              type="button"
                              data-testid="telc-b2-transcript-toggle"
                              onClick={() => setTranscriptOpen((o) => !o)}
                              className="w-full flex items-center justify-between rounded-xl border border-emerald-200 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/40 px-3.5 py-2.5 text-xs font-extrabold text-emerald-900 dark:text-emerald-200 cursor-pointer"
                            >
                              <span className="inline-flex items-center gap-1.5">
                                <Eye className="h-4 w-4" aria-hidden="true" />
                                <span>Hörtext-Transkript {transcriptOpen ? 'ausblenden' : 'anzeigen'}</span>
                              </span>
                              {transcriptOpen ? (
                                <ChevronUp className="h-4 w-4" aria-hidden="true" />
                              ) : (
                                <ChevronDown className="h-4 w-4" aria-hidden="true" />
                              )}
                            </button>

                            {transcriptOpen && (
                              <div
                                data-testid="telc-b2-transcript-body"
                                className={`rounded-xl border border-slate-200 dark:border-slate-700 bg-[#F8FAFC] dark:bg-slate-900 p-3.5 space-y-2.5 max-h-[340px] overflow-y-auto ${fontSizeClass}`}
                              >
                                {currentListeningLines.map((line, i) => (
                                  <p key={i} className="text-slate-700 dark:text-slate-300">
                                    <strong className="text-[#162647] dark:text-white">
                                      {line.speaker}:
                                    </strong>{' '}
                                    {line.text}
                                  </p>
                                ))}
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* RIGHT: RICHTIG [+] / FALSCH [-] STATEMENTS */}
                  <div
                    className={`lg:col-span-7 space-y-3 ${
                      mobilePane === 'source' ? 'hidden lg:block' : ''
                    }`}
                  >
                    {(listeningPart === 1
                      ? exam.hoerverstehen.teil1.statements
                      : listeningPart === 2
                        ? exam.hoerverstehen.teil2.statements
                        : exam.hoerverstehen.teil3.statements
                    ).map((st) => {
                      const chosen = session.answers[st.number] ?? '';
                      const isRight = chosen === st.correctKey;
                      const ptsLabel = listeningPart === 2 ? '2,5 Pkt.' : '5 Pkt.';
                      return (
                        <div
                          key={st.number}
                          data-testid={`telc-b2-task-${st.number}`}
                          className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-4 space-y-3"
                        >
                          <div className="flex items-start justify-between gap-3">
                            <div className="space-y-1">
                              <span className="text-xs font-black uppercase text-[#C81E1E]">
                                Aufgabe {st.number} · {ptsLabel}
                              </span>
                              <p className={`font-medium text-[#162647] dark:text-slate-100 ${fontSizeClass}`}>
                                {st.statement}
                              </p>
                            </div>
                          </div>

                          <div className="flex items-center gap-2">
                            {(
                              [
                                { key: '+', label: 'Richtig [+]' },
                                { key: '-', label: 'Falsch [-]' },
                              ] as const
                            ).map((btn) => {
                              const selected = chosen === btn.key;
                              const showGood =
                                session.evaluatedListening && btn.key === st.correctKey;
                              const showBad =
                                session.evaluatedListening &&
                                selected &&
                                btn.key !== st.correctKey;
                              return (
                                <button
                                  key={btn.key}
                                  type="button"
                                  data-testid={`telc-b2-q-${st.number}-opt-${btn.key === '+' ? 'plus' : 'minus'}`}
                                  onClick={() => setAnswer(st.number, btn.key)}
                                  className={`flex-1 h-10 rounded-xl border text-xs font-extrabold transition-colors cursor-pointer ${
                                    showGood
                                      ? 'bg-emerald-600 border-emerald-600 text-white'
                                      : showBad
                                        ? 'bg-rose-600 border-rose-600 text-white'
                                        : selected
                                          ? 'bg-[#162647] dark:bg-blue-600 border-[#162647] text-white'
                                          : 'border-slate-200 dark:border-slate-700 bg-[#F8FAFC] dark:bg-slate-900 text-[#162647] dark:text-slate-200 hover:border-[#162647]'
                                  }`}
                                >
                                  {btn.label}
                                </button>
                              );
                            })}
                          </div>

                          {session.evaluatedListening && (
                            <div
                              className={`rounded-xl px-3 py-2 text-xs space-y-0.5 ${
                                isRight
                                  ? 'bg-emerald-50 dark:bg-emerald-950/50 text-emerald-900 dark:text-emerald-200 border border-emerald-200 dark:border-emerald-800'
                                  : 'bg-rose-50 dark:bg-rose-950/50 text-rose-900 dark:text-rose-200 border border-rose-200 dark:border-rose-800'
                              }`}
                            >
                              <p className="font-bold">
                                {isRight
                                  ? `Richtig (+${ptsLabel})`
                                  : `Lösung: ${st.correctKey === '+' ? 'Richtig [+]' : 'Falsch [-]'}`}{' '}
                                — {st.explanationDe}
                              </p>
                              <p dir="rtl">{st.explanationAr}</p>
                            </div>
                          )}
                        </div>
                      );
                    })}

                  </div>
                </div>

                <ExerciseBottomActions
                  isEvaluated={session.evaluatedListening}
                  submitTestId="telc-b2-eval-hoeren-btn"
                  isDark={isDark}
                  onSubmit={() => {
                    updateSession((prev) => ({ ...prev, evaluatedListening: true }));
                    onCompleteSubtest?.('hoerverstehen');
                  }}
                  onReset={resetCurrentExam}
                  onBackToHome={() => {
                    stopAudio();
                    onBack();
                  }}
                  extraAction={
                    listeningPart < 3 ? (
                      <button
                        type="button"
                        onClick={() => setListeningPart((listeningPart + 1) as ListeningPart)}
                        className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-slate-300 dark:border-slate-700 px-4 text-sm font-bold text-[#162647] dark:text-slate-100 cursor-pointer"
                      >
                        Weiter zu Teil {listeningPart + 1} →
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setActiveTab('schreiben')}
                        className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-slate-300 dark:border-slate-700 px-4 text-sm font-bold text-[#162647] dark:text-slate-100 cursor-pointer"
                      >
                        Weiter zu Schreiben →
                      </button>
                    )
                  }
                />
              </div>
            )}

            {/* ==================== SUBTEST 4: SCHRIFTLICHER AUSDRUCK (45 PKT.) ==================== */}
            {activeTab === 'schreiben' && (
              <div className="space-y-5 mb-20">
                <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] px-4 py-3.5 flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h1 className="font-display text-base sm:text-lg font-extrabold text-[#162647] dark:text-white">
                      {exam.label} · Subtest 4: Schriftlicher Ausdruck ({writingOption.kindLabel})
                    </h1>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                      {exam.schreiben.instructionsDe}
                    </p>
                  </div>
                  <div className="text-xs font-extrabold text-[#162647] dark:text-slate-200 bg-slate-100 dark:bg-slate-800 px-3 py-1.5 rounded-xl tabular-nums">
                    Max. 45 Pkt. · 30 Min. · mind. 150 Wörter
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
                  {/* LEFT: AD + 4 LEITPUNKTE + MODEL SOLUTION */}
                  <div
                    className={`lg:col-span-5 space-y-4 ${
                      mobilePane === 'tasks' ? 'hidden lg:block' : ''
                    }`}
                  >
                    <div className="rounded-2xl border-2 border-[#162647]/20 dark:border-slate-700 bg-white dark:bg-[#111827] p-5 space-y-3">
                      <span className="inline-flex rounded-lg bg-amber-100 dark:bg-amber-900/50 px-2.5 py-1 text-[11px] font-black uppercase text-amber-900 dark:text-amber-200">
                        {writingOption.adSource}
                      </span>
                      <h2 className="font-display text-lg font-extrabold text-[#162647] dark:text-white">
                        {writingOption.adHeadline}
                      </h2>
                      <p className={`text-slate-700 dark:text-slate-300 ${fontSizeClass}`}>
                        {renderClickableText(writingOption.adBody)}
                      </p>
                      <ul className="space-y-1.5 pt-1 text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-300">
                        {writingOption.adBullets.map((b, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#C81E1E] shrink-0" />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* 4 Leitpunkte checklist */}
                    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-4 sm:p-5 space-y-3">
                      <h3 className="font-display text-sm font-extrabold text-[#162647] dark:text-white">
                        4 Leitpunkte (mind. 3 bearbeiten oder 2 + eigener Aspekt)
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {writingOption.instructionsDe}
                      </p>
                      <div className="space-y-2">
                        {writingOption.leitpunkte.map((pt, idx) => {
                          const key = `${session.writingChoice}-${idx}`;
                          const checked = Boolean(session.writingCheckedPoints[key]);
                          return (
                            <label
                              key={key}
                              className={`flex items-start gap-2.5 rounded-xl border px-3 py-2.5 text-xs sm:text-sm cursor-pointer transition-colors ${
                                checked
                                  ? 'border-emerald-300 dark:border-emerald-800 bg-emerald-50/70 dark:bg-emerald-950/30 text-emerald-950 dark:text-emerald-100'
                                  : 'border-slate-200 dark:border-slate-800 bg-[#F8FAFC] dark:bg-slate-900/60 text-slate-700 dark:text-slate-300'
                              }`}
                            >
                              <input
                                type="checkbox"
                                checked={checked}
                                onChange={(e) =>
                                  updateSession((prev) => ({
                                    ...prev,
                                    writingCheckedPoints: {
                                      ...prev.writingCheckedPoints,
                                      [key]: e.target.checked,
                                    },
                                  }))
                                }
                                className="mt-0.5 h-4 w-4 accent-emerald-600"
                              />
                              <span>{pt}</span>
                            </label>
                          );
                        })}
                      </div>
                    </div>

                    {/* Model Solution Box */}
                    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-4 space-y-3">
                      <button
                        type="button"
                        data-testid="telc-b2-model-solution-toggle"
                        onClick={() => setModelSolutionOpen((o) => !o)}
                        className="w-full flex items-center justify-between text-xs sm:text-sm font-extrabold text-[#162647] dark:text-white cursor-pointer"
                      >
                        <span className="inline-flex items-center gap-2">
                          <FileCheck2 className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                          <span>
                            Offizielle B2-Musterlösung ({countTelcWords(writingOption.modelSolution)}{' '}
                            Wörter)
                          </span>
                        </span>
                        {modelSolutionOpen ? (
                          <ChevronUp className="h-4 w-4" aria-hidden="true" />
                        ) : (
                          <ChevronDown className="h-4 w-4" aria-hidden="true" />
                        )}
                      </button>

                      {modelSolutionOpen && (
                        <div
                          data-testid="telc-b2-model-solution-body"
                          className="space-y-3 pt-2 border-t border-slate-100 dark:border-slate-800"
                        >
                          <p className={`whitespace-pre-line text-slate-700 dark:text-slate-200 ${fontSizeClass}`}>
                            {writingOption.modelSolution}
                          </p>
                          <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/40 rounded-xl px-3 py-2">
                            {writingOption.modelNotesDe}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* RIGHT: WRITING AREA + UMLAUTS + OFFICIAL TELC CRITERIA EVALUATION */}
                  <div
                    className={`lg:col-span-7 space-y-4 ${
                      mobilePane === 'source' ? 'hidden lg:block' : ''
                    }`}
                  >
                    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-4 sm:p-5 space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-1">
                          {UMLAUTS.map((u) => (
                            <button
                              key={u}
                              type="button"
                              onClick={() => insertUmlaut(u)}
                              className="h-8 w-8 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-extrabold text-[#162647] dark:text-slate-100 hover:border-[#162647] cursor-pointer"
                            >
                              {u}
                            </button>
                          ))}
                        </div>

                        <span
                          data-testid="telc-b2-word-counter"
                          className={`rounded-xl px-3 py-1 text-xs font-extrabold tabular-nums ${
                            writingWordCount >= 150
                              ? 'bg-emerald-100 dark:bg-emerald-900/50 text-emerald-900 dark:text-emerald-200'
                              : 'bg-amber-100 dark:bg-amber-900/40 text-amber-900 dark:text-amber-200'
                          }`}
                        >
                          {writingWordCount} / 150 Wörter
                        </span>
                      </div>

                      <textarea
                        ref={writingTextareaRef}
                        data-testid="telc-b2-writing-textarea"
                        rows={13}
                        value={writingDraft}
                        onChange={(e) => {
                          const val = e.target.value;
                          updateSession((prev) => ({
                            ...prev,
                            writingDrafts: {
                              ...prev.writingDrafts,
                              [prev.writingChoice]: val,
                            },
                          }));
                        }}
                        placeholder="Sehr geehrte Damen und Herren,&#10;&#10;mit großem Interesse habe ich Ihre Anzeige gelesen..."
                        className={`w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-[#F8FAFC] dark:bg-slate-900 p-4 text-[#162647] dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#162647] ${fontSizeClass}`}
                      />

                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <button
                          type="button"
                          onClick={() => setActiveTab('sprechen')}
                          className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-slate-300 dark:border-slate-700 px-3.5 text-xs font-extrabold text-[#162647] dark:text-slate-100 cursor-pointer"
                        >
                          Weiter zu Sprechen →
                        </button>

                        <button
                          type="button"
                          data-testid="telc-b2-eval-schreiben-btn"
                          onClick={handleEvaluateWriting}
                          className="inline-flex h-10 items-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 px-5 text-xs font-extrabold text-white shadow-xs cursor-pointer"
                        >
                          <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                          <span>Brief nach telc-Kriterien auswerten</span>
                        </button>
                      </div>
                    </div>

                    {/* OFFICIAL TELC B2 WRITING CRITERIA SCORECARD */}
                    {currentWritingEval && (
                      <div
                        data-testid="telc-b2-writing-eval-card"
                        className="rounded-2xl border border-emerald-200 dark:border-emerald-800 bg-white dark:bg-[#111827] p-5 space-y-4"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <h3 className="font-display text-base font-extrabold text-[#162647] dark:text-white">
                            Bewertung nach offiziellen telc-B2-Kriterien
                          </h3>
                          <span className="rounded-xl bg-emerald-600 px-3 py-1 text-sm font-black text-white tabular-nums">
                            {formatTelcPointsDe(currentWritingEval.totalPoints)} / 45 Pkt.
                          </span>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                          {[
                            {
                              label: '1. Aufgabenbewältigung',
                              pts: currentWritingEval.aufgabenbewaeltigung,
                            },
                            {
                              label: '2. Kommunikative Gestaltung',
                              pts: currentWritingEval.kommunikativeGestaltung,
                            },
                            {
                              label: '3. Formale Richtigkeit',
                              pts: currentWritingEval.formaleRichtigkeit,
                            },
                          ].map((crit) => (
                            <div
                              key={crit.label}
                              className="rounded-xl border border-slate-200 dark:border-slate-800 bg-[#F8FAFC] dark:bg-slate-900 p-3 space-y-1"
                            >
                              <p className="text-[11px] font-bold text-slate-500 dark:text-slate-400">
                                {crit.label}
                              </p>
                              <p className="text-lg font-black text-[#162647] dark:text-white tabular-nums">
                                {formatTelcPointsDe(crit.pts)}{' '}
                                <span className="text-xs font-bold text-slate-400">/ 15</span>
                              </p>
                            </div>
                          ))}
                        </div>

                        <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                          {currentWritingEval.tipsDe.map((tip, i) => (
                            <li key={i} className="flex items-start gap-2">
                              <Check className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                              <span>{tip}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* ==================== SUBTEST 5: MÜNDLICHER AUSDRUCK (75 PKT.) ==================== */}
            {activeTab === 'sprechen' && (
              <div className="space-y-5 mb-20">
                <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] px-4 py-3.5 flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h1 className="font-display text-base sm:text-lg font-extrabold text-[#162647] dark:text-white">
                      {exam.label} · Subtest 5: Mündlicher Ausdruck (Paarprüfung · ca. 15 Min.)
                    </h1>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                      20 Minuten Vorbereitungszeit (Timer oben) · Warm-up + Teil 1 (7 Themen) + Teil 2 (Diskussion) + Teil 3 (Planen).
                    </p>
                  </div>
                  <div className="text-xs font-extrabold text-[#162647] dark:text-slate-200 bg-slate-100 dark:bg-slate-800 px-3 py-1.5 rounded-xl tabular-nums">
                    Selbsteinschätzung: {formatTelcPointsDe(officialResult.oralTotal)} / 75 Pkt.
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
                  {/* LEFT: TASK SHEET */}
                  <div
                    className={`lg:col-span-6 space-y-4 ${
                      mobilePane === 'tasks' ? 'hidden lg:block' : ''
                    }`}
                  >
                    {speakingPart === 'warmup' && (
                      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-5 space-y-3">
                        <span className="inline-flex rounded-lg bg-emerald-100 dark:bg-emerald-900/50 px-2.5 py-1 text-[11px] font-black uppercase text-emerald-900 dark:text-emerald-200">
                          Warm-up · Einander kennenlernen
                        </span>
                        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                          {exam.sprechen.warmup.instructionsDe}
                        </p>
                        <ul className="space-y-2 pt-1">
                          {exam.sprechen.warmup.questions.map((q, i) => (
                            <li
                              key={i}
                              className="rounded-xl border border-slate-200 dark:border-slate-800 bg-[#F8FAFC] dark:bg-slate-900 px-3.5 py-2.5 text-sm font-semibold text-[#162647] dark:text-slate-100"
                            >
                              {i + 1}. {q}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {speakingPart === 'teil1' && (
                      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-5 space-y-3">
                        <span className="inline-flex rounded-lg bg-[#162647] px-2.5 py-1 text-[11px] font-black uppercase text-white">
                          Teil 1 · Über Erfahrungen sprechen (25 Pkt. · {exam.sprechen.teil1.topics.length} Themen)
                        </span>
                        <p className="text-xs text-slate-600 dark:text-slate-400">
                          {exam.sprechen.teil1.instructionsDe}
                        </p>
                        <div className="space-y-2">
                          {exam.sprechen.teil1.topics.map((topic) => {
                            const active = selectedTopicIndex === topic.index;
                            return (
                              <button
                                key={topic.index}
                                type="button"
                                data-testid={`telc-b2-speaking-topic-${topic.index}`}
                                onClick={() => setSelectedTopicIndex(topic.index)}
                                className={`w-full flex items-center gap-3 rounded-xl border px-3.5 py-3 text-left text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                                  active
                                    ? 'bg-[#162647] dark:bg-blue-600 border-[#162647] text-white'
                                    : 'border-slate-200 dark:border-slate-800 bg-[#F8FAFC] dark:bg-slate-900 text-[#162647] dark:text-slate-100 hover:border-[#162647]'
                                }`}
                              >
                                <span className="inline-flex h-6 w-6 items-center justify-center rounded-lg bg-white/20 text-xs font-black shrink-0">
                                  {topic.index}
                                </span>
                                <span>{topic.title}</span>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {speakingPart === 'teil2' && (
                      <article className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-5 space-y-3">
                        <span className="inline-flex rounded-lg bg-[#C81E1E] px-2.5 py-1 text-[11px] font-black uppercase text-white">
                          Teil 2 · Diskussion (25 Pkt.)
                        </span>
                        <p className="text-xs text-slate-600 dark:text-slate-400">
                          {exam.sprechen.teil2.instructionsDe}
                        </p>
                        <h2 className="font-display text-lg font-extrabold text-[#162647] dark:text-white pt-1">
                          {exam.sprechen.teil2.articleTitle}
                        </h2>
                        <p className={`text-slate-700 dark:text-slate-300 ${fontSizeClass}`}>
                          {renderClickableText(exam.sprechen.teil2.articleBody)}
                        </p>
                      </article>
                    )}

                    {speakingPart === 'teil3' && (
                      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-5 space-y-3">
                        <span className="inline-flex rounded-lg bg-[#D97706] px-2.5 py-1 text-[11px] font-black uppercase text-white">
                          Teil 3 · Gemeinsam etwas planen (25 Pkt.)
                        </span>
                        <h2 className="font-display text-lg font-extrabold text-[#162647] dark:text-white">
                          {exam.sprechen.teil3.taskTitle}
                        </h2>
                        <p className={`text-slate-700 dark:text-slate-300 ${fontSizeClass}`}>
                          {exam.sprechen.teil3.taskScenario}
                        </p>
                        <div className="space-y-1.5 pt-1">
                          <h3 className="text-xs font-black uppercase text-slate-500">
                            Planungspunkte:
                          </h3>
                          <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700 dark:text-slate-200">
                            {exam.sprechen.teil3.planningPoints.map((pt, i) => (
                              <li key={i} className="flex items-start gap-2">
                                <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#D97706] shrink-0" />
                                <span>{pt}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* RIGHT: MODEL ANSWERS, REDEMITTEL & ORAL SELF-ASSESSMENT (75 PKT.) */}
                  <div
                    className={`lg:col-span-6 space-y-4 ${
                      mobilePane === 'source' ? 'hidden lg:block' : ''
                    }`}
                  >
                    {speakingPart === 'warmup' && (
                      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-5 space-y-3">
                        <h3 className="font-display text-sm font-extrabold text-[#162647] dark:text-white">
                          Beispiel-Dialog zum Kennenlernen
                        </h3>
                        <div className="space-y-2.5">
                          {exam.sprechen.warmup.sampleExchange.map((turn, i) => (
                            <div
                              key={i}
                              className="rounded-xl border border-slate-200 dark:border-slate-800 bg-[#F8FAFC] dark:bg-slate-900 p-3 flex items-start justify-between gap-2"
                            >
                              <p className={`text-slate-700 dark:text-slate-200 ${fontSizeClass}`}>
                                <strong className="text-[#162647] dark:text-white">
                                  {turn.speaker}:
                                </strong>{' '}
                                {turn.text}
                              </p>
                              <button
                                type="button"
                                onClick={() => speakSingleUtterance(turn.text)}
                                aria-label="Vorlesen"
                                className="rounded-lg p-1.5 text-[#C81E1E] hover:bg-rose-50 dark:hover:bg-rose-950/50 shrink-0 cursor-pointer"
                              >
                                <Volume2 className="h-4 w-4" aria-hidden="true" />
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {speakingPart === 'teil1' && (() => {
                      const topic =
                        exam.sprechen.teil1.topics.find((t) => t.index === selectedTopicIndex) ??
                        exam.sprechen.teil1.topics[0];
                      return (
                        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-5 space-y-4">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <span className="text-[11px] font-black uppercase text-[#C81E1E]">
                                Thema {topic.index} von {exam.sprechen.teil1.topics.length}
                              </span>
                              <h3 className="font-display text-base font-extrabold text-[#162647] dark:text-white">
                                {topic.title}
                              </h3>
                            </div>
                            <button
                              type="button"
                              onClick={() => speakSingleUtterance(topic.sampleAnswerDe)}
                              className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-[#162647] px-3 text-xs font-extrabold text-white cursor-pointer shrink-0"
                            >
                              <Volume2 className="h-3.5 w-3.5 text-[#FBBF24]" aria-hidden="true" />
                              <span>Anhören</span>
                            </button>
                          </div>

                          <div className="space-y-1.5">
                            <p className="text-xs font-black uppercase text-slate-500">
                              Leitfragen für deinen Kurzvortrag:
                            </p>
                            <ul className="space-y-1 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                              {topic.guidingQuestions.map((q, i) => (
                                <li key={i}>• {q}</li>
                              ))}
                            </ul>
                          </div>

                          <div className="rounded-xl border border-emerald-200 dark:border-emerald-800 bg-emerald-50/70 dark:bg-emerald-950/30 p-4 space-y-1.5">
                            <p className="text-xs font-black uppercase text-emerald-800 dark:text-emerald-300">
                              B2-Musterantwort:
                            </p>
                            <p className={`text-slate-800 dark:text-slate-200 ${fontSizeClass}`}>
                              {topic.sampleAnswerDe}
                            </p>
                          </div>
                        </div>
                      );
                    })()}

                    {speakingPart === 'teil2' && (
                      <div className="space-y-4">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <div className="rounded-2xl border border-emerald-200 dark:border-emerald-800 bg-white dark:bg-[#111827] p-4 space-y-2">
                            <h3 className="text-xs font-black uppercase text-emerald-700 dark:text-emerald-300">
                              Pro-Argumente
                            </h3>
                            <ul className="space-y-1.5 text-xs text-slate-700 dark:text-slate-300">
                              {exam.sprechen.teil2.proArguments.map((a, i) => (
                                <li key={i}>+ {a}</li>
                              ))}
                            </ul>
                          </div>
                          <div className="rounded-2xl border border-rose-200 dark:border-rose-800 bg-white dark:bg-[#111827] p-4 space-y-2">
                            <h3 className="text-xs font-black uppercase text-[#C81E1E] dark:text-rose-300">
                              Contra-Argumente
                            </h3>
                            <ul className="space-y-1.5 text-xs text-slate-700 dark:text-slate-300">
                              {exam.sprechen.teil2.contraArguments.map((a, i) => (
                                <li key={i}>– {a}</li>
                              ))}
                            </ul>
                          </div>
                        </div>

                        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-4 space-y-2.5">
                          <h3 className="font-display text-sm font-extrabold text-[#162647] dark:text-white">
                            B2-Redemittel für die Diskussion (DE &amp; AR)
                          </h3>
                          <div className="space-y-2">
                            {exam.sprechen.teil2.redemittel.map((rm, i) => (
                              <div
                                key={i}
                                className="rounded-xl border border-slate-200 dark:border-slate-800 bg-[#F8FAFC] dark:bg-slate-900 p-3 flex items-start justify-between gap-2"
                              >
                                <div className="space-y-1">
                                  <p className="text-xs sm:text-sm font-bold text-[#162647] dark:text-slate-100">
                                    {rm.de}
                                  </p>
                                  <p dir="rtl" className="text-xs text-slate-500 dark:text-slate-400">
                                    {rm.ar}
                                  </p>
                                </div>
                                <button
                                  type="button"
                                  onClick={() => speakSingleUtterance(rm.de)}
                                  aria-label="Redemittel vorlesen"
                                  className="rounded-lg p-1.5 text-[#C81E1E] hover:bg-rose-50 dark:hover:bg-rose-950/50 shrink-0 cursor-pointer"
                                >
                                  <Volume2 className="h-4 w-4" aria-hidden="true" />
                                </button>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}

                    {speakingPart === 'teil3' && (
                      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-5 space-y-3">
                        <h3 className="font-display text-sm font-extrabold text-[#162647] dark:text-white">
                          B2-Musterdialog · Gemeinsam planen
                        </h3>
                        <div className="space-y-2.5">
                          {exam.sprechen.teil3.sampleDialogue.map((turn, i) => (
                            <div
                              key={i}
                              className="rounded-xl border border-slate-200 dark:border-slate-800 bg-[#F8FAFC] dark:bg-slate-900 p-3 flex items-start justify-between gap-2"
                            >
                              <p className={`text-slate-700 dark:text-slate-200 ${fontSizeClass}`}>
                                <strong className="text-[#162647] dark:text-white">
                                  {turn.speaker}:
                                </strong>{' '}
                                {turn.text}
                              </p>
                              <button
                                type="button"
                                onClick={() => speakSingleUtterance(turn.text)}
                                aria-label="Dialogzeile vorlesen"
                                className="rounded-lg p-1.5 text-[#C81E1E] hover:bg-rose-50 dark:hover:bg-rose-950/50 shrink-0 cursor-pointer"
                              >
                                <Volume2 className="h-4 w-4" aria-hidden="true" />
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* ORAL POINTS SELF-EVALUATION (FEEDS INTO 300-POINT GRADE CALCULATOR) */}
                    <div
                      data-testid="telc-b2-oral-self-eval"
                      className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-4 sm:p-5 space-y-3"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div>
                          <h3 className="font-display text-sm font-extrabold text-[#162647] dark:text-white">
                            Mündliche Punkte-Einschätzung (für offizielle telc-Note)
                          </h3>
                          <p className="text-[11px] text-slate-500 dark:text-slate-400">
                            Mindestens 45 von 75 Punkten (60 %) zum Bestehen erforderlich.
                          </p>
                        </div>
                        <span className="rounded-xl bg-[#162647] px-2.5 py-1 text-xs font-black text-white tabular-nums">
                          {formatTelcPointsDe(session.oralScores.totalPoints)} / 75
                        </span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        {(
                          [
                            { field: 'teil1Points', label: 'Teil 1 (Präsentation)' },
                            { field: 'teil2Points', label: 'Teil 2 (Diskussion)' },
                            { field: 'teil3Points', label: 'Teil 3 (Planung)' },
                          ] as const
                        ).map((item) => (
                          <label
                            key={item.field}
                            className="rounded-xl border border-slate-200 dark:border-slate-800 bg-[#F8FAFC] dark:bg-slate-900 p-3 space-y-1.5 block"
                          >
                            <div className="flex items-center justify-between text-[11px] font-bold">
                              <span className="text-slate-600 dark:text-slate-300">{item.label}</span>
                              <span className="font-black text-[#162647] dark:text-white tabular-nums">
                                {session.oralScores[item.field]} / 25
                              </span>
                            </div>
                            <input
                              type="range"
                              min={0}
                              max={25}
                              step={0.5}
                              value={session.oralScores[item.field]}
                              onChange={(e) =>
                                handleUpdateOralPart(item.field, Number(e.target.value))
                              }
                              className="w-full accent-[#162647]"
                            />
                          </label>
                        ))}
                      </div>

                      <div className="flex justify-end pt-1">
                        <button
                          type="button"
                          onClick={() => {
                            onCompleteSubtest?.('sprechen');
                            setActiveTab('ergebnis');
                          }}
                          className="inline-flex h-10 items-center gap-2 rounded-xl bg-[#C81E1E] hover:bg-[#A91818] px-5 text-xs font-extrabold text-white cursor-pointer"
                        >
                          <Award className="h-4 w-4" aria-hidden="true" />
                          <span>Gesamtergebnis &amp; telc-Note anzeigen</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* ==================== TAB 6: OFFIZIELLE TELC-B2-AUSWERTUNG (300 PKT.) ==================== */}
            {activeTab === 'ergebnis' && (
              <div
                data-testid="telc-b2-result-panel"
                className="mx-auto max-w-4xl space-y-5 mb-20"
              >
                {/* HERO GRADE CARD */}
                <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-6 sm:p-8 shadow-sm">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">
                    <div className="space-y-2">
                      <p className="text-xs font-black uppercase tracking-wider text-[#C81E1E]">
                        {exam.label} · Offizielle telc Deutsch B2 Auswertung (S10/S30)
                      </p>
                      <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#162647] dark:text-white">
                        Gesamtpunktzahl:{' '}
                        <span className="tabular-nums">
                          {formatTelcPointsDe(officialResult.grandTotal)} / 300 Pkt.
                        </span>
                      </h1>
                      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                        Bestehensgrenze: mind. <strong>135 / 225 Pkt. (60 %)</strong> in der
                        schriftlichen Prüfung <strong>UND</strong> mind.{' '}
                        <strong>45 / 75 Pkt. (60 %)</strong> in der mündlichen Prüfung.
                      </p>
                    </div>

                    <div
                      data-testid="telc-b2-official-grade-badge"
                      className={`rounded-2xl px-6 py-4 text-center shrink-0 ${
                        officialResult.overallPassed
                          ? 'bg-emerald-600 text-white'
                          : 'bg-[#C81E1E] text-white'
                      }`}
                    >
                      <p className="text-[11px] font-bold uppercase tracking-wider opacity-90">
                        Offizielle telc-Note
                      </p>
                      <p className="font-display text-2xl font-black mt-0.5">
                        {officialResult.grade}
                      </p>
                    </div>
                  </div>

                  {/* DUAL 60% THRESHOLD STATUS */}
                  <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div
                      className={`rounded-xl border p-4 flex items-center justify-between gap-3 ${
                        officialResult.writtenPassed
                          ? 'border-emerald-200 dark:border-emerald-800 bg-emerald-50/70 dark:bg-emerald-950/30'
                          : 'border-rose-200 dark:border-rose-800 bg-rose-50/70 dark:bg-rose-950/30'
                      }`}
                    >
                      <div>
                        <p className="text-xs font-black uppercase text-slate-600 dark:text-slate-300">
                          Schriftliche Prüfung (mind. {TELC_B2_OFFICIAL_MAX.WRITTEN_PASS_MIN})
                        </p>
                        <p className="text-lg font-black text-[#162647] dark:text-white tabular-nums">
                          {formatTelcPointsDe(officialResult.writtenTotal)} / 225 Pkt.
                        </p>
                      </div>
                      {officialResult.writtenPassed ? (
                        <CheckCircle2 className="h-6 w-6 text-emerald-600 shrink-0" />
                      ) : (
                        <XCircle className="h-6 w-6 text-[#C81E1E] shrink-0" />
                      )}
                    </div>

                    <div
                      className={`rounded-xl border p-4 flex items-center justify-between gap-3 ${
                        officialResult.oralPassed
                          ? 'border-emerald-200 dark:border-emerald-800 bg-emerald-50/70 dark:bg-emerald-950/30'
                          : 'border-rose-200 dark:border-rose-800 bg-rose-50/70 dark:bg-rose-950/30'
                      }`}
                    >
                      <div>
                        <p className="text-xs font-black uppercase text-slate-600 dark:text-slate-300">
                          Mündliche Prüfung (mind. {TELC_B2_OFFICIAL_MAX.ORAL_PASS_MIN})
                        </p>
                        <p className="text-lg font-black text-[#162647] dark:text-white tabular-nums">
                          {formatTelcPointsDe(officialResult.oralTotal)} / 75 Pkt.
                        </p>
                      </div>
                      {officialResult.oralPassed ? (
                        <CheckCircle2 className="h-6 w-6 text-emerald-600 shrink-0" />
                      ) : (
                        <XCircle className="h-6 w-6 text-[#C81E1E] shrink-0" />
                      )}
                    </div>
                  </div>
                </div>

                {/* DETAILED SUBTEST BREAKDOWN TABLE */}
                <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] overflow-hidden">
                  <div className="px-5 py-3.5 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
                    <h2 className="font-display text-sm sm:text-base font-extrabold text-[#162647] dark:text-white">
                      Punkteübersicht nach Subtests (S10/S30)
                    </h2>
                    <button
                      type="button"
                      onClick={resetCurrentExam}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-700 px-3 py-1.5 text-xs font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                    >
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Prüfung zurücksetzen</span>
                    </button>
                  </div>

                  <div className="divide-y divide-slate-100 dark:divide-slate-800 text-xs sm:text-sm">
                    {[
                      {
                        label: '1. Leseverstehen (Teil 1: 25 · Teil 2: 25 · Teil 3: 25)',
                        detail: `${formatTelcPointsDe(officialResult.leseverstehen.teil1)} + ${formatTelcPointsDe(officialResult.leseverstehen.teil2)} + ${formatTelcPointsDe(officialResult.leseverstehen.teil3)}`,
                        score: officialResult.leseverstehen.total,
                        max: 75,
                        tab: 'leseverstehen' as TelcB2SubtestTabId,
                      },
                      {
                        label: '2. Sprachbausteine (Teil 1: 15 · Teil 2: 15)',
                        detail: `${formatTelcPointsDe(officialResult.sprachbausteine.teil1)} + ${formatTelcPointsDe(officialResult.sprachbausteine.teil2)}`,
                        score: officialResult.sprachbausteine.total,
                        max: 30,
                        tab: 'sprachbausteine' as TelcB2SubtestTabId,
                      },
                      {
                        label: '3. Hörverstehen (Teil 1: 25 · Teil 2: 25 · Teil 3: 25)',
                        detail: `${formatTelcPointsDe(officialResult.hoerverstehen.teil1)} + ${formatTelcPointsDe(officialResult.hoerverstehen.teil2)} + ${formatTelcPointsDe(officialResult.hoerverstehen.teil3)}`,
                        score: officialResult.hoerverstehen.total,
                        max: 75,
                        tab: 'hoerverstehen' as TelcB2SubtestTabId,
                      },
                      {
                        label: '4. Schriftlicher Ausdruck (Aufgabe A oder B)',
                        detail: 'Aufgabenbewältigung · Gestaltung · Richtigkeit',
                        score: officialResult.schreiben.total,
                        max: 45,
                        tab: 'schreiben' as TelcB2SubtestTabId,
                      },
                      {
                        label: '5. Mündlicher Ausdruck (Teil 1: 25 · Teil 2: 25 · Teil 3: 25)',
                        detail: `${formatTelcPointsDe(session.oralScores.teil1Points)} + ${formatTelcPointsDe(session.oralScores.teil2Points)} + ${formatTelcPointsDe(session.oralScores.teil3Points)}`,
                        score: officialResult.oralTotal,
                        max: 75,
                        tab: 'sprechen' as TelcB2SubtestTabId,
                      },
                    ].map((row) => (
                      <div
                        key={row.label}
                        className="px-5 py-3.5 flex flex-wrap items-center justify-between gap-2"
                      >
                        <div>
                          <p className="font-bold text-[#162647] dark:text-slate-100">{row.label}</p>
                          <p className="text-[11px] text-slate-500 dark:text-slate-400">
                            {row.detail}
                          </p>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="font-black text-[#162647] dark:text-white tabular-nums">
                            {formatTelcPointsDe(row.score)} / {row.max} Pkt.
                          </span>
                          <button
                            type="button"
                            onClick={() => setActiveTab(row.tab)}
                            className="rounded-lg border border-slate-200 dark:border-slate-700 px-2.5 py-1 text-[11px] font-bold text-[#162647] dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                          >
                            Öffnen
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* OFFICIAL 5-ROW TELC B2 NOTENSKALA */}
                <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-5 space-y-3">
                  <h2 className="font-display text-sm sm:text-base font-extrabold text-[#162647] dark:text-white">
                    Offizielle telc Deutsch B2 Notenskala
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-5 gap-2">
                    {OFFICIAL_GRADE_TABLE.map((row) => {
                      const active = officialResult.grade === row.grade;
                      return (
                        <div
                          key={row.grade}
                          className={`rounded-xl border p-3 text-center space-y-1 ${
                            active
                              ? 'border-[#162647] dark:border-white ring-2 ring-[#162647]/20 bg-slate-50 dark:bg-slate-800'
                              : 'border-slate-200 dark:border-slate-800 bg-[#F8FAFC] dark:bg-slate-900/50'
                          }`}
                        >
                          <span
                            className={`inline-block rounded-lg px-2 py-0.5 text-[11px] font-black ${row.badgeClass}`}
                          >
                            {row.grade}
                          </span>
                          <p className="text-[11px] font-bold text-slate-600 dark:text-slate-300">
                            {row.range}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}
          </>
        )}
      </main>

      {/* VOKABEL-MERKLISTE SLIDE-OVER DRAWER */}
      {vocabDrawerOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Vokabel-Merkliste"
          data-testid="telc-b2-merkliste-drawer"
          className="fixed inset-0 z-50 flex justify-end bg-slate-900/50 backdrop-blur-xs"
        >
          <div className="w-full max-w-md bg-white dark:bg-[#0F172A] h-full flex flex-col border-l border-slate-200 dark:border-slate-800 shadow-2xl">
            <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
              <div>
                <h2 className="font-display text-base font-extrabold text-[#162647] dark:text-white">
                  Vokabel-Merkliste ({savedVocab.length})
                </h2>
                <p className="text-xs text-slate-500">
                  Klicke auf beliebige Wörter im Prüfungstext, um sie zu speichern.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setVocabDrawerOpen(false)}
                aria-label="Schließen"
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 dark:border-slate-700 text-slate-500 cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-2.5">
              {savedVocab.length === 0 ? (
                <p className="text-sm text-slate-500 text-center py-10">
                  Noch keine Wörter gespeichert. Klicke im Lesetext auf ein deutsches Wort.
                </p>
              ) : (
                savedVocab.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-xl border border-slate-200 dark:border-slate-800 bg-[#F8FAFC] dark:bg-slate-900 p-3 flex items-start justify-between gap-2"
                  >
                    <div className="space-y-0.5">
                      <p className="text-sm font-extrabold text-[#162647] dark:text-white">
                        {item.word}
                      </p>
                      <p dir="rtl" className="text-xs font-semibold text-amber-800 dark:text-amber-300">
                        {item.translationAr}
                      </p>
                      <p className="text-[11px] text-slate-400">{item.sourceSetTitle}</p>
                    </div>
                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        onClick={() => speakSingleUtterance(item.word)}
                        aria-label="Vorlesen"
                        className="rounded-lg p-1.5 text-slate-500 hover:text-[#162647] cursor-pointer"
                      >
                        <Volume2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleRemoveVocab(item.id)}
                        aria-label="Entfernen"
                        className="rounded-lg p-1.5 text-slate-400 hover:text-[#C81E1E] cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
