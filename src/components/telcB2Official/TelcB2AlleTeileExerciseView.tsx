import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Headphones,
  Moon,
  Pause,
  Play,
  RotateCcw,
  Shuffle,
  Square,
  Sun,
  Trash2,
  Volume2,
  X,
  XCircle,
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import type {
  ActiveTelcB2AlleTeileExercise,
  TelcB2AlleTeileEvalResult,
  TelcB2AlleTeileProgressMap,
  TelcB2HoerenSectionKey,
  TelcB2LesenTeil3Key,
  TelcB2McOptionKey,
  TelcB2Sb2WordKey,
} from '../../types/telcB2AlleTeile';
import type { SavedVocabItem } from '../../types/unifiedExamTraining';
import {
  countGermanWords,
  evaluateTelcB2HoerenSubmission,
  evaluateTelcB2LesenTeil2Submission,
  evaluateTelcB2LesenTeil3Submission,
  evaluateTelcB2Sb1Submission,
  evaluateTelcB2Sb2Submission,
  evaluateTelcB2SchreibenSubmission,
  getHoerenTopicsBySection,
  getSortedSb1Keys,
  getSortedSb2Keys,
  getTelcB2SchreibenBriefing,
  isHoerenSection,
  isTelcB2GridTopicUnlocked,
  isTelcB2SchreibenTaskUnlocked,
  TELC_B2_GRID_SECTION_CONFIG,
  TELC_B2_LESEN_TEIL2_TOPICS,
  TELC_B2_LESEN_TEIL3_TOPICS,
  TELC_B2_LV3_ANSWER_KEYS,
  TELC_B2_LV3_INFO_KEYS,
  TELC_B2_MC_KEYS,
  TELC_B2_SB_TEIL1_TOPICS,
  TELC_B2_SB_TEIL2_TOPICS,
  TELC_B2_SB2_WORD_KEYS,
  TELC_B2_SCHREIBEN_MAX_POINTS,
  TELC_B2_SCHREIBEN_TASKS,
  TELC_B2_SCHREIBEN_TIMER_SECONDS,
} from '../../utils/telcB2AlleTeileLogic';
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
  clearSlotAssignment,
  findSlotsUsingOption,
  handleBankOptionClick,
  handleDropOnSlot,
  handleSlotClick,
} from '../../utils/interactiveDropLogic';
import {
  DraggableBankOption,
  DropZoneSlot,
  ExerciseBottomActions,
  ExerciseHeaderBanner,
} from '../shared/UnifiedExerciseFrame';

export interface TelcB2AlleTeileExerciseViewProps {
  activeExercise: ActiveTelcB2AlleTeileExercise;
  progressMap: TelcB2AlleTeileProgressMap;
  hasFullAccess: boolean;
  isAdmin?: boolean;
  onBackToGrid: () => void;
  onSelectExercise: (next: ActiveTelcB2AlleTeileExercise) => void;
  onNextMixed: () => void;
  onRequestUnlock: (sectionTitle: string, itemTitle: string) => void;
  onEvaluated: (itemId: string, result: TelcB2AlleTeileEvalResult) => void;
}

type FontScale = 'sm' | 'md' | 'lg';
type MobilePane = 'left' | 'right';

const UMLAUTS = ['ä', 'ö', 'ü', 'ß', 'Ä', 'Ö', 'Ü'] as const;

function isActiveHoerenExercise(
  ex: ActiveTelcB2AlleTeileExercise
): ex is Extract<ActiveTelcB2AlleTeileExercise, { section: TelcB2HoerenSectionKey }> {
  return isHoerenSection(ex.section);
}

export function TelcB2AlleTeileExerciseView({
  activeExercise,
  progressMap,
  hasFullAccess,
  isAdmin = false,
  onBackToGrid,
  onSelectExercise,
  onNextMixed,
  onRequestUnlock,
  onEvaluated,
}: TelcB2AlleTeileExerciseViewProps) {
  const itemId =
    activeExercise.section === 'schreiben'
      ? activeExercise.task.id
      : activeExercise.topic.id;
  const itemTitle =
    activeExercise.section === 'schreiben'
      ? activeExercise.task.title
      : activeExercise.topic.topic;

  const sectionLabel =
    activeExercise.section === 'schreiben'
      ? 'Schreiben'
      : TELC_B2_GRID_SECTION_CONFIG[activeExercise.section].titleDe;
  const maxPoints =
    activeExercise.section === 'schreiben'
      ? TELC_B2_SCHREIBEN_MAX_POINTS
      : TELC_B2_GRID_SECTION_CONFIG[activeExercise.section].pointsPerExercise;
  const initialTimerSeconds =
    activeExercise.section === 'schreiben'
      ? TELC_B2_SCHREIBEN_TIMER_SECONDS
      : TELC_B2_GRID_SECTION_CONFIG[activeExercise.section].timerSeconds;

  // Section-specific interactive states
  const [lv2Answers, setLv2Answers] = useState<
    Record<number, TelcB2McOptionKey | undefined>
  >({});
  const [lv3Answers, setLv3Answers] = useState<
    Record<number, TelcB2LesenTeil3Key | undefined>
  >({});
  const [sb1Answers, setSb1Answers] = useState<
    Record<string, TelcB2McOptionKey | undefined>
  >({});
  const [sb2Answers, setSb2Answers] = useState<
    Record<string, TelcB2Sb2WordKey | undefined>
  >({});
  const [hvAnswers, setHvAnswers] = useState<Record<number, boolean | undefined>>({});
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);
  const [audioRate, setAudioRate] = useState<0.85 | 1>(1);
  const [transcriptOpen, setTranscriptOpen] = useState<boolean>(false);
  const [activeGapKey, setActiveGapKey] = useState<string>('');
  const [activeDropSlotKey, setActiveDropSlotKey] = useState<string | null>(null);
  const [pendingDropOptionKey, setPendingDropOptionKey] = useState<string | null>(null);
  const [writingDraft, setWritingDraft] = useState<string>('');
  const [checkedLeitpunkte, setCheckedLeitpunkte] = useState<Record<number, boolean>>({});
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  const [evalResult, setEvalResult] = useState<TelcB2AlleTeileEvalResult | null>(null);
  const [mobilePane, setMobilePane] = useState<MobilePane>('left');
  const [fontScale, setFontScale] = useState<FontScale>('md');
  const [isDark, setIsDark] = useState<boolean>(() => loadExamDarkMode());

  // Timer
  const [secondsLeft, setSecondsLeft] = useState<number>(initialTimerSeconds);
  const [timerRunning, setTimerRunning] = useState<boolean>(true);

  // Word translation & Merkliste
  const [savedVocab, setSavedVocab] = useState<SavedVocabItem[]>(() => loadSavedExamVocab());
  const [vocabDrawerOpen, setVocabDrawerOpen] = useState<boolean>(false);
  const [selectedWord, setSelectedWord] = useState<{
    word: string;
    translationAr: string;
    explanationDe: string;
  } | null>(null);

  const speechSupported =
    typeof window !== 'undefined' && 'speechSynthesis' in window;

  const stopHoertext = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
  };

  const playHoertext = (transcript: string, rateOverride?: 0.85 | 1) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(transcript);
    utter.lang = 'de-DE';
    utter.rate = rateOverride ?? audioRate;
    const voices = window.speechSynthesis.getVoices();
    const deVoice = voices.find((v) => v.lang.toLowerCase().startsWith('de'));
    if (deVoice) {
      utter.voice = deVoice;
    }
    utter.onstart = () => setIsSpeaking(true);
    utter.onend = () => setIsSpeaking(false);
    utter.onerror = () => setIsSpeaking(false);
    setIsSpeaking(true);
    window.speechSynthesis.speak(utter);
  };

  // Stop any ongoing speech synthesis on unmount
  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const { activeAnchorId, jumpToEvidence, clearFlash } = useEvidenceScrollFlash();

  // Reset cleanly whenever exercise changes
  useEffect(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    clearFlash();
    setLv2Answers({});
    setLv3Answers({});
    setSb1Answers({});
    setSb2Answers({});
    setHvAnswers({});
    setActiveDropSlotKey(null);
    setPendingDropOptionKey(null);
    setIsSpeaking(false);
    setTranscriptOpen(false);
    setWritingDraft('');
    setCheckedLeitpunkte({});
    setEvalResult(null);
    setMobilePane('left');
    setSecondsLeft(initialTimerSeconds);
    setTimerRunning(true);
    setSelectedWord(null);

    if (activeExercise.section === 'sprachbausteineTeil1') {
      const keys = getSortedSb1Keys(activeExercise.topic);
      setActiveGapKey(keys[0] ?? '21');
    } else if (activeExercise.section === 'sprachbausteineTeil2') {
      const keys = getSortedSb2Keys(activeExercise.topic);
      setActiveGapKey(keys[0] ?? '31');
    } else {
      setActiveGapKey('');
    }
  }, [activeExercise.section, itemId, initialTimerSeconds, clearFlash]);

  // Countdown tick
  useEffect(() => {
    if (!timerRunning || evalResult !== null) return;
    const handle = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(handle);
  }, [timerRunning, evalResult]);

  // Options for the sub-header dropdown switcher
  const switcherOptions = useMemo(() => {
    if (activeExercise.section === 'lesenTeil2') {
      return TELC_B2_LESEN_TEIL2_TOPICS.map((t) => ({
        id: t.id,
        label: `${String(t.number).padStart(2, '0')}. ${t.topic}`,
        unlocked: isTelcB2GridTopicUnlocked(t, hasFullAccess, isAdmin),
        freePreview: t.freePreview,
      }));
    }
    if (activeExercise.section === 'lesenTeil3') {
      return TELC_B2_LESEN_TEIL3_TOPICS.map((t) => ({
        id: t.id,
        label: `${String(t.number).padStart(2, '0')}. ${t.topic}`,
        unlocked: isTelcB2GridTopicUnlocked(t, hasFullAccess, isAdmin),
        freePreview: t.freePreview,
      }));
    }
    if (activeExercise.section === 'sprachbausteineTeil1') {
      return TELC_B2_SB_TEIL1_TOPICS.map((t) => ({
        id: t.id,
        label: `${String(t.number).padStart(2, '0')}. ${t.topic}`,
        unlocked: isTelcB2GridTopicUnlocked(t, hasFullAccess, isAdmin),
        freePreview: t.freePreview,
      }));
    }
    if (activeExercise.section === 'sprachbausteineTeil2') {
      return TELC_B2_SB_TEIL2_TOPICS.map((t) => ({
        id: t.id,
        label: `${String(t.number).padStart(2, '0')}. ${t.topic}`,
        unlocked: isTelcB2GridTopicUnlocked(t, hasFullAccess, isAdmin),
        freePreview: t.freePreview,
      }));
    }
    if (isHoerenSection(activeExercise.section)) {
      return getHoerenTopicsBySection(activeExercise.section).map((t) => ({
        id: t.id,
        label: `${String(t.number).padStart(2, '0')}. ${t.topic}`,
        unlocked: isTelcB2GridTopicUnlocked(t, hasFullAccess, isAdmin),
        freePreview: t.freePreview,
      }));
    }
    return TELC_B2_SCHREIBEN_TASKS.map((t, idx) => ({
      id: t.id,
      label: `${String(idx + 1).padStart(2, '0')}. [${t.category}] ${t.title}`,
      unlocked: isTelcB2SchreibenTaskUnlocked(t, hasFullAccess, isAdmin),
      freePreview: isTelcB2SchreibenTaskUnlocked(t, false, false),
    }));
  }, [activeExercise.section, hasFullAccess, isAdmin]);

  const selectById = (targetId: string) => {
    stopHoertext();
    if (activeExercise.section === 'lesenTeil2') {
      const target = TELC_B2_LESEN_TEIL2_TOPICS.find((t) => t.id === targetId);
      if (!target) return;
      if (!isTelcB2GridTopicUnlocked(target, hasFullAccess, isAdmin)) {
        onRequestUnlock(sectionLabel, target.topic);
        return;
      }
      onSelectExercise({ section: 'lesenTeil2', topic: target, isMixed: false });
    } else if (activeExercise.section === 'lesenTeil3') {
      const target = TELC_B2_LESEN_TEIL3_TOPICS.find((t) => t.id === targetId);
      if (!target) return;
      if (!isTelcB2GridTopicUnlocked(target, hasFullAccess, isAdmin)) {
        onRequestUnlock(sectionLabel, target.topic);
        return;
      }
      onSelectExercise({ section: 'lesenTeil3', topic: target, isMixed: false });
    } else if (activeExercise.section === 'sprachbausteineTeil1') {
      const target = TELC_B2_SB_TEIL1_TOPICS.find((t) => t.id === targetId);
      if (!target) return;
      if (!isTelcB2GridTopicUnlocked(target, hasFullAccess, isAdmin)) {
        onRequestUnlock(sectionLabel, target.topic);
        return;
      }
      onSelectExercise({
        section: 'sprachbausteineTeil1',
        topic: target,
        isMixed: false,
      });
    } else if (activeExercise.section === 'sprachbausteineTeil2') {
      const target = TELC_B2_SB_TEIL2_TOPICS.find((t) => t.id === targetId);
      if (!target) return;
      if (!isTelcB2GridTopicUnlocked(target, hasFullAccess, isAdmin)) {
        onRequestUnlock(sectionLabel, target.topic);
        return;
      }
      onSelectExercise({
        section: 'sprachbausteineTeil2',
        topic: target,
        isMixed: false,
      });
    } else if (isHoerenSection(activeExercise.section)) {
      const target = getHoerenTopicsBySection(activeExercise.section).find(
        (t) => t.id === targetId
      );
      if (!target) return;
      if (!isTelcB2GridTopicUnlocked(target, hasFullAccess, isAdmin)) {
        onRequestUnlock(sectionLabel, target.topic);
        return;
      }
      onSelectExercise({
        section: activeExercise.section,
        topic: target,
        isMixed: false,
      });
    } else {
      const target = TELC_B2_SCHREIBEN_TASKS.find((t) => t.id === targetId);
      if (!target) return;
      if (!isTelcB2SchreibenTaskUnlocked(target, hasFullAccess, isAdmin)) {
        onRequestUnlock(sectionLabel, target.title);
        return;
      }
      onSelectExercise({ section: 'schreiben', task: target, isMixed: false });
    }
  };

  const nextUnlockedOption = useMemo(() => {
    const idx = switcherOptions.findIndex((o) => o.id === itemId);
    if (idx < 0) return null;
    for (let i = idx + 1; i < switcherOptions.length; i += 1) {
      if (switcherOptions[i].unlocked) return switcherOptions[i];
    }
    return null;
  }, [switcherOptions, itemId]);

  // SB2 word usage map: wordKey -> gapKey
  const sb2WordUsage = useMemo(() => {
    const map: Partial<Record<TelcB2Sb2WordKey, string>> = {};
    for (const [gapKey, chosen] of Object.entries(sb2Answers)) {
      if (chosen) map[chosen] = gapKey;
    }
    return map;
  }, [sb2Answers]);

  const assignSb2Word = (gapKey: string, wordKey: TelcB2Sb2WordKey) => {
    if (evalResult !== null) return;
    setSb2Answers((prev) => {
      const next = { ...prev };
      if (next[gapKey] === wordKey) {
        delete next[gapKey];
        return next;
      }
      // Prevent duplicate word usage across gaps
      for (const existingGap of Object.keys(next)) {
        if (next[existingGap] === wordKey) {
          delete next[existingGap];
        }
      }
      next[gapKey] = wordKey;
      return next;
    });
  };

  const handleEvaluate = () => {
    stopHoertext();
    let result: TelcB2AlleTeileEvalResult;
    if (activeExercise.section === 'lesenTeil2') {
      result = evaluateTelcB2LesenTeil2Submission(activeExercise.topic, lv2Answers);
    } else if (activeExercise.section === 'lesenTeil3') {
      result = evaluateTelcB2LesenTeil3Submission(activeExercise.topic, lv3Answers);
    } else if (activeExercise.section === 'sprachbausteineTeil1') {
      result = evaluateTelcB2Sb1Submission(activeExercise.topic, sb1Answers);
    } else if (activeExercise.section === 'sprachbausteineTeil2') {
      result = evaluateTelcB2Sb2Submission(activeExercise.topic, sb2Answers);
    } else if (isActiveHoerenExercise(activeExercise)) {
      result = evaluateTelcB2HoerenSubmission(
        activeExercise.section,
        activeExercise.topic,
        hvAnswers
      );
    } else {
      result = evaluateTelcB2SchreibenSubmission(activeExercise.task, writingDraft);
    }

    setEvalResult(result);
    setTimerRunning(false);
    if (isActiveHoerenExercise(activeExercise)) {
      setTranscriptOpen(true);
    }
    onEvaluated(itemId, result);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReset = () => {
    stopHoertext();
    clearFlash();
    setLv2Answers({});
    setLv3Answers({});
    setSb1Answers({});
    setSb2Answers({});
    setHvAnswers({});
    setTranscriptOpen(false);
    setWritingDraft('');
    setEvalResult(null);
    setSecondsLeft(initialTimerSeconds);
    setTimerRunning(true);
  };

  const handleShowInText = (anchorId: string) => {
    jumpToEvidence(anchorId, () => {
      if (activeExercise.section === 'lesenTeil3') {
        // In Lesen Teil 3, infoTexts (a–f) are in the right pane
        setMobilePane('right');
      } else {
        setMobilePane('left');
      }
      if (isActiveHoerenExercise(activeExercise)) {
        setTranscriptOpen(true);
      }
    });
  };

  const alleTeileEvidence = useMemo(() => {
    const feedbackByKey = new Map<string, ResolvedExamExplanation>();
    const anchorsByScope = new Map<string, ExamEvidenceAnchor[]>();

    if (!evalResult || activeExercise.section === 'schreiben') {
      return { feedbackByKey, anchorsByScope };
    }

    const pushAnchor = (scope: string, anchor: ExamEvidenceAnchor) => {
      const list = anchorsByScope.get(scope) ?? [];
      list.push(anchor);
      anchorsByScope.set(scope, list);
    };

    const evalMap = new Map(
      (evalResult.items ?? []).map((it) => [it.itemKey, it])
    );

    if (activeExercise.section === 'lesenTeil2') {
      const combinedArticles = activeExercise.topic.articles
        .map((a) => a.content)
        .join('\n');
      for (const q of activeExercise.topic.questions) {
        const ev = evalMap.get(String(q.id));
        const rightOpt = q.options[q.solution];
        const fb = resolveExamTaskFeedback({
          kind: 'lesen-2',
          taskNumber: q.id,
          correctAnswerLabel: `${q.solution.toUpperCase()}) ${rightOpt}`,
          correctAnswerText: rightOpt,
          promptText: q.question,
          sourceText: combinedArticles,
          authoredEvidenceQuote: q.evidenceQuote,
          authoredExplanationDe: q.explanationDe,
          authoredExplanationAr: q.explanationAr,
          anchorIdPrefix: 'b2-at-lv2',
        });
        feedbackByKey.set(String(q.id), fb);
        if (fb.evidenceQuote && fb.anchorId) {
          pushAnchor('lv2', {
            taskNumber: q.id,
            badgeLabel: fb.badgeLabel,
            quote: fb.evidenceQuote,
            anchorId: fb.anchorId,
            isCorrect: ev?.isCorrect,
          });
        }
      }
    } else if (activeExercise.section === 'lesenTeil3') {
      for (const sit of activeExercise.topic.situations) {
        const ev = evalMap.get(String(sit.id));
        const isX = sit.solution === 'x';
        const targetInfo = sit.solution !== 'x' ? activeExercise.topic.infoTexts[sit.solution] : '';
        const fb = resolveExamTaskFeedback({
          kind: 'lesen-3',
          taskNumber: sit.id,
          correctAnswerLabel: isX
            ? 'X – Keine Anzeige passt'
            : `Anzeige ${sit.solution.toUpperCase()}`,
          promptText: sit.text,
          sourceText: targetInfo,
          isNoMatchX: isX,
          authoredEvidenceQuote: sit.evidenceQuote,
          authoredExplanationDe: sit.explanationDe,
          authoredExplanationAr: sit.explanationAr,
          anchorIdPrefix: 'b2-at-lv3',
        });
        feedbackByKey.set(String(sit.id), fb);
        if (!isX && fb.evidenceQuote && fb.anchorId) {
          pushAnchor(`lv3-${sit.solution}`, {
            taskNumber: sit.id,
            badgeLabel: fb.badgeLabel,
            quote: fb.evidenceQuote,
            anchorId: fb.anchorId,
            isCorrect: ev?.isCorrect,
          });
        }
      }
    } else if (activeExercise.section === 'sprachbausteineTeil1') {
      const gapKeys = getSortedSb1Keys(activeExercise.topic);
      for (const gapKey of gapKeys) {
        const gap = activeExercise.topic.items[gapKey];
        const rightWord = gap.options[gap.solution];
        const otherOpts = TELC_B2_MC_KEYS.filter((k) => k !== gap.solution).map(
          (k) => gap.options[k]
        );
        const fb = resolveExamTaskFeedback({
          kind: 'sprachbausteine-1',
          taskNumber: gapKey,
          gapNumber: gapKey,
          correctAnswerLabel: `${gap.solution.toUpperCase()}) ${rightWord}`,
          correctAnswerText: rightWord,
          otherOptions: otherOpts,
          sourceText: activeExercise.topic.text,
          authoredEvidenceQuote: gap.evidenceQuote,
          authoredExplanationDe: gap.explanationDe,
          authoredExplanationAr: gap.explanationAr,
          anchorIdPrefix: 'b2-at-sb',
        });
        feedbackByKey.set(gapKey, {
          ...fb,
          anchorId: `b2-at-sb-task-${gapKey}`,
        });
      }
    } else if (activeExercise.section === 'sprachbausteineTeil2') {
      const gapKeys = getSortedSb2Keys(activeExercise.topic);
      for (const gapKey of gapKeys) {
        const solKey = activeExercise.topic.solutions[gapKey];
        const rightWord = activeExercise.topic.wordBank[solKey];
        const fb = resolveExamTaskFeedback({
          kind: 'sprachbausteine-2',
          taskNumber: gapKey,
          gapNumber: gapKey,
          correctAnswerLabel: `${solKey.toUpperCase()}) ${rightWord}`,
          correctAnswerText: rightWord,
          sourceText: activeExercise.topic.text,
          authoredEvidenceQuote: activeExercise.topic.evidenceQuotes?.[gapKey],
          authoredExplanationDe: activeExercise.topic.explanationsDe?.[gapKey],
          authoredExplanationAr: activeExercise.topic.explanationsAr?.[gapKey],
          anchorIdPrefix: 'b2-at-sb',
        });
        feedbackByKey.set(gapKey, {
          ...fb,
          anchorId: `b2-at-sb-task-${gapKey}`,
        });
      }
    } else if (isActiveHoerenExercise(activeExercise)) {
      for (const item of activeExercise.topic.items) {
        const ev = evalMap.get(String(item.id));
        const fb = resolveExamTaskFeedback({
          kind: 'hoeren',
          taskNumber: item.id,
          correctAnswerLabel: item.solution ? 'Richtig (+)' : 'Falsch (−)',
          isTrueFalse: true,
          expectedBoolean: item.solution,
          promptText: item.statement,
          sourceText: activeExercise.topic.transcript,
          authoredEvidenceQuote: item.evidenceQuote,
          authoredExplanationDe: item.explanationDe,
          authoredExplanationAr: item.explanationAr,
          anchorIdPrefix: 'b2-at-hv',
        });
        feedbackByKey.set(String(item.id), fb);
        if (fb.evidenceQuote && fb.anchorId) {
          pushAnchor('hv', {
            taskNumber: item.id,
            badgeLabel: fb.badgeLabel,
            quote: fb.evidenceQuote,
            anchorId: fb.anchorId,
            isCorrect: ev?.isCorrect,
          });
        }
      }
    }

    return { feedbackByKey, anchorsByScope };
  }, [evalResult, activeExercise]);

  const toggleDarkMode = () => {
    setIsDark((prev) => {
      const next = !prev;
      saveExamDarkMode(next);
      return next;
    });
  };

  const handleWordClick = (rawToken: string) => {
    const cleaned = cleanWordToken(rawToken);
    if (!cleaned || cleaned.length < 2) return;
    const hit = lookupWordTranslation(cleaned);
    setSelectedWord({
      word: cleaned,
      translationAr: hit.translationAr,
      explanationDe: hit.explanationDe,
    });
  };

  const handleSaveSelectedWord = () => {
    if (!selectedWord) return;
    const updated = saveExamVocabItem({
      id: `telc-b2-${activeExercise.section}-${selectedWord.word.toLowerCase()}-${Date.now()}`,
      word: selectedWord.word,
      translationAr: selectedWord.translationAr,
      explanationDe: selectedWord.explanationDe,
      level: 'B2',
      sourceSetTitle: `TELC B2 · ${sectionLabel} · ${itemTitle}`,
      savedAt: new Date().toISOString(),
    });
    setSavedVocab(updated);
  };

  const handleRemoveVocab = (id: string) => {
    setSavedVocab(removeExamVocabItem(id));
  };

  const speakWord = (text: string) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = 'de-DE';
    utter.rate = 0.95;
    window.speechSynthesis.speak(utter);
  };

  const renderClickableText = (text: string) => {
    const tokens = text.split(/(\s+)/);
    return tokens.map((token, idx) => {
      if (!token.trim()) return <span key={idx}>{token}</span>;
      return (
        <button
          key={idx}
          type="button"
          onClick={() => handleWordClick(token)}
          className="inline rounded px-0.5 -mx-0.5 text-left hover:bg-amber-100/90 dark:hover:bg-amber-500/25 transition-colors cursor-pointer"
        >
          {token}
        </button>
      );
    });
  };

  // Render cloze text with clickable inline gap chips for SB1 & SB2
  const renderClozeTextWithGaps = (
    rawText: string,
    getGapDisplay: (gapKey: string) => {
      label: string;
      filled: boolean;
      status: 'neutral' | 'active' | 'correct' | 'wrong';
    }
  ) => {
    const paragraphs = rawText.split(/\n\n+/);
    return paragraphs.map((para, pIdx) => {
      const parts = para.split(/(\[\d+\]\s*___)/g);
      return (
        <p key={pIdx} className={`text-slate-700 dark:text-slate-200 ${textSizeClass}`}>
          {parts.map((part, idx) => {
            const match = part.match(/^\[(\d+)\]\s*___$/);
            if (!match) {
              return <span key={idx}>{renderClickableText(part)}</span>;
            }
            const gapKey = match[1];
            const info = getGapDisplay(gapKey);
            const gapAnchorId = `b2-at-sb-task-${gapKey}`;
            const isFlashing = activeAnchorId === gapAnchorId;

            let chipClass =
              'border-slate-300 dark:border-slate-600 bg-[#F4F6FA] dark:bg-slate-800 text-[#162647] dark:text-slate-100';
            if (isFlashing) {
              chipClass =
                'border-amber-500 bg-amber-200 dark:bg-amber-400/35 text-[#162647] dark:text-white ring-2 ring-amber-500 shadow-[0_0_0_3px_rgba(245,158,11,0.28)]';
            } else if (info.status === 'correct') {
              chipClass =
                'border-emerald-500 bg-emerald-100 dark:bg-emerald-950/60 text-emerald-900 dark:text-emerald-200';
            } else if (info.status === 'wrong') {
              chipClass =
                'border-amber-400 bg-amber-100 dark:bg-amber-950/50 text-[#162647] dark:text-amber-100';
            } else if (info.status === 'active') {
              chipClass =
                'border-[#C81E1E] bg-rose-50/80 dark:bg-rose-950/40 text-[#C81E1E] dark:text-rose-200 ring-2 ring-[#C81E1E]/20';
            } else if (info.filled) {
              chipClass =
                'border-[#162647] dark:border-blue-500 bg-[#EFF6FF] dark:bg-blue-950/50 text-[#162647] dark:text-blue-200';
            }
            return (
              <button
                key={idx}
                id={evalResult ? gapAnchorId : undefined}
                data-testid={evalResult ? `evidence-mark-${gapKey}` : `cloze-gap-chip-${gapKey}`}
                data-evidence-active={isFlashing ? 'true' : 'false'}
                type="button"
                onClick={() => setActiveGapKey(gapKey)}
                className={`inline-flex items-center gap-1 mx-1 my-0.5 rounded-lg border px-2 py-0.5 text-xs sm:text-sm font-extrabold align-baseline transition-all cursor-pointer scroll-mt-24 ${chipClass}`}
              >
                {evalResult ? (
                  <span
                    className={`inline-flex items-center rounded-full px-1.5 py-0.5 text-[10px] font-black ${
                      isFlashing
                        ? 'bg-[#C81E1E] text-white'
                        : info.status === 'correct'
                          ? 'bg-emerald-700 text-white'
                          : 'bg-[#162647] text-[#FBBF24]'
                    }`}
                  >
                    [Aufgabe {gapKey}]
                  </span>
                ) : (
                  <span className="opacity-75 tabular-nums">[{gapKey}]</span>
                )}
                <span>{info.label}</span>
              </button>
            );
          })}
        </p>
      );
    });
  };

  const insertTextAtCursor = (snippet: string) => {
    const el = textareaRef.current;
    if (!el) {
      setWritingDraft((prev) => `${prev}${snippet}`);
      return;
    }
    const start = el.selectionStart ?? writingDraft.length;
    const end = el.selectionEnd ?? writingDraft.length;
    const next = `${writingDraft.slice(0, start)}${snippet}${writingDraft.slice(end)}`;
    setWritingDraft(next);
    window.requestAnimationFrame(() => {
      el.focus();
      const pos = start + snippet.length;
      el.setSelectionRange(pos, pos);
    });
  };

  const textSizeClass =
    fontScale === 'sm'
      ? 'text-[13px] leading-relaxed'
      : fontScale === 'lg'
        ? 'text-[17px] leading-[1.75]'
        : 'text-[15px] leading-[1.68]';

  const wordCount =
    activeExercise.section === 'schreiben' ? countGermanWords(writingDraft) : 0;

  const mobileLabels: { left: string; right: string } =
    activeExercise.section === 'lesenTeil2'
      ? { left: '2 Artikel', right: 'Aufgaben 6–10' }
      : activeExercise.section === 'lesenTeil3'
        ? { left: 'Situationen 11–15', right: 'Anzeigen (a–f)' }
        : activeExercise.section === 'sprachbausteineTeil1'
          ? { left: 'Brief / E-Mail', right: 'Lücken (a–c)' }
          : activeExercise.section === 'sprachbausteineTeil2'
            ? { left: 'Lückentext', right: 'Wortliste (a–l)' }
            : isHoerenSection(activeExercise.section)
              ? { left: 'Audio & Transkript', right: 'Aussagen (+ / -)' }
              : { left: 'Aufgabe & Redemittel', right: 'Brief schreiben' };

  const backButtonLabel =
    activeExercise.section === 'schreiben'
      ? 'Schreiben'
      : `${switcherOptions.length} Themen`;

  const prevProgress = progressMap[itemId];

  return (
    <div
      data-testid="telc-b2-alle-teile-exercise-view"
      data-section={activeExercise.section}
      data-item-id={itemId}
      className={isDark ? 'dark' : ''}
    >
      <div className="min-h-screen flex flex-col bg-[#F4F6FA] dark:bg-[#0B1120] text-[#162647] dark:text-slate-100 transition-colors">
        {/* STICKY TOP HEADER */}
        <header className="sticky top-0 z-30 border-b border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-[#0F172A]/95 backdrop-blur-md">
          <div className="mx-auto max-w-[1400px] px-3 sm:px-5 py-2.5 flex flex-wrap items-center justify-between gap-2.5">
            <div className="flex items-center gap-2.5 min-w-0">
              <button
                type="button"
                data-testid="alle-teile-back-grid-btn"
                onClick={onBackToGrid}
                className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-[#F8FAFC] dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 px-3 text-xs font-extrabold text-[#162647] dark:text-slate-100 transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{backButtonLabel}</span>
              </button>

              <div className="hidden md:block shrink-0">
                <BrandLogo
                  variant={isDark ? 'dark' : 'light'}
                  size="sm"
                  showSubtitle={false}
                />
              </div>

              <div className="min-w-0">
                <p className="text-xs sm:text-sm font-extrabold text-[#162647] dark:text-white truncate">
                  <span className="text-[#C81E1E] dark:text-rose-400">TELC B2</span> ·{' '}
                  {sectionLabel}
                  {activeExercise.isMixed ? ' · Gemischt' : ''}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              {/* Countdown Timer */}
              <div
                data-testid="alle-teile-timer"
                className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-[#F8FAFC] dark:bg-slate-800 px-2.5 text-xs font-extrabold tabular-nums text-[#162647] dark:text-slate-100"
              >
                <Clock
                  className={`h-3.5 w-3.5 ${
                    secondsLeft <= 120
                      ? 'text-[#C81E1E]'
                      : 'text-slate-500 dark:text-slate-400'
                  }`}
                  aria-hidden="true"
                />
                <span>{formatCountdownSeconds(secondsLeft)}</span>
                <button
                  type="button"
                  aria-label={timerRunning ? 'Timer pausieren' : 'Timer fortsetzen'}
                  onClick={() => setTimerRunning((r) => !r)}
                  className="ml-0.5 rounded p-0.5 text-slate-500 hover:text-[#162647] dark:text-slate-400 dark:hover:text-white cursor-pointer"
                >
                  {timerRunning ? (
                    <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <Play className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                </button>
              </div>

              {/* Merkliste */}
              <button
                type="button"
                data-testid="alle-teile-merkliste-btn"
                onClick={() => setVocabDrawerOpen(true)}
                className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-[#F8FAFC] dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 px-2.5 text-xs font-extrabold text-[#162647] dark:text-slate-100 cursor-pointer whitespace-nowrap"
              >
                <Bookmark className="h-3.5 w-3.5 text-[#D97706]" aria-hidden="true" />
                <span className="hidden sm:inline">Merkliste</span>
                <span className="tabular-nums font-black text-amber-800 dark:text-amber-300">
                  ({savedVocab.length})
                </span>
              </button>

              {/* Font controls */}
              <div className="hidden sm:inline-flex items-center gap-0.5 rounded-xl bg-[#F8FAFC] dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-0.5">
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
                        : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200/60 dark:hover:bg-slate-700'
                    }`}
                  >
                    {fs.label}
                  </button>
                ))}
              </div>

              {/* Dark/Light toggle */}
              <button
                type="button"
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

          {/* SUB-HEADER: TOPIC SWITCHER + RANDOM BUTTON */}
          <div className="border-t border-slate-200/80 dark:border-slate-800 bg-[#F8FAFC] dark:bg-[#111827]">
            <div className="mx-auto max-w-[1400px] px-3 sm:px-5 py-2 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0 flex-1 sm:flex-initial">
                <label
                  htmlFor="alle-teile-topic-select"
                  className="text-xs font-bold text-slate-500 dark:text-slate-400 shrink-0"
                >
                  Thema:
                </label>
                <select
                  id="alle-teile-topic-select"
                  data-testid="alle-teile-topic-select"
                  value={itemId}
                  onChange={(e) => selectById(e.target.value)}
                  className="h-9 min-w-0 w-full sm:w-auto sm:min-w-[270px] rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 text-xs font-extrabold text-[#162647] dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#C81E1E]"
                >
                  {switcherOptions.map((opt) => {
                    const done = progressMap[opt.id];
                    const scoreStr = done ? ` (${done.bestScore}/${maxPoints})` : '';
                    return (
                      <option key={opt.id} value={opt.id}>
                        {opt.label}
                        {scoreStr}
                        {!opt.unlocked ? ' 🔒' : opt.freePreview ? ' · Frei' : ''}
                      </option>
                    );
                  })}
                </select>
              </div>

              <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                <span className="hidden md:inline font-semibold tabular-nums">
                  Max. {maxPoints} Punkte pro Übung
                </span>
                <button
                  type="button"
                  data-testid="alle-teile-next-mixed-header-btn"
                  onClick={onNextMixed}
                  className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-[#162647]/40 px-2.5 text-xs font-extrabold text-[#162647] dark:text-slate-100 cursor-pointer whitespace-nowrap"
                >
                  <Shuffle className="h-3.5 w-3.5 text-[#C81E1E]" aria-hidden="true" />
                  <span>Zufällige Aufgabe</span>
                </button>
              </div>
            </div>
          </div>
        </header>

        {/* WORD TRANSLATION BAR */}
        {selectedWord && (
          <div
            data-testid="alle-teile-word-translator-bar"
            className="border-b border-amber-200 dark:border-amber-800/60 bg-amber-50 dark:bg-amber-950/60"
          >
            <div className="mx-auto max-w-[1400px] px-4 py-2 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-black text-[#162647] dark:text-amber-100">
                  {selectedWord.word}
                </span>
                <span aria-hidden="true" className="text-slate-400">
                  →
                </span>
                <span dir="rtl" className="font-bold text-amber-900 dark:text-amber-200">
                  {selectedWord.translationAr}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => speakWord(selectedWord.word)}
                  className="inline-flex items-center gap-1 rounded-lg border border-amber-300 dark:border-amber-700 bg-white dark:bg-slate-900 px-2.5 py-1 text-xs font-bold text-[#162647] dark:text-slate-100 cursor-pointer"
                >
                  <Volume2 className="h-3.5 w-3.5 text-[#C81E1E]" aria-hidden="true" />
                  <span>Anhören</span>
                </button>
                <button
                  type="button"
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

        {/* MAIN SPLIT-SCREEN WORKSPACE */}
        <main className="mx-auto w-full max-w-[1400px] flex-1 px-3 sm:px-5 pt-4 sm:pt-6 pb-8 space-y-5">
          {/* 1. FULL-WIDTH ROUNDED COLORED HEADER BANNER */}
          <ExerciseHeaderBanner
            eyebrow={`TELC B2 · ${sectionLabel}${activeExercise.isMixed ? ' · Gemischt' : ''}`}
            title={`${sectionLabel} – ${itemTitle}`}
            subtitleDe={
              activeExercise.section === 'schreiben'
                ? 'Verfasse einen strukturierten B2-Brief mit allen 4 Leitpunkten.'
                : TELC_B2_GRID_SECTION_CONFIG[activeExercise.section].instructionDe
            }
            rightSlot={
              prevProgress ? (
                <span className="rounded-xl bg-white/15 border border-white/20 px-3 py-1.5 text-xs font-extrabold text-white tabular-nums">
                  Bestleistung: {prevProgress.bestScore} / {maxPoints}
                </span>
              ) : undefined
            }
          />

          {/* PENDING OPTION HELPER BAR (Lesen 3 & Sprachbausteine 2) */}
          {(activeExercise.section === 'lesenTeil3' ||
            activeExercise.section === 'sprachbausteineTeil2') &&
            pendingDropOptionKey &&
            !evalResult && (
              <div className="rounded-xl border border-amber-300 dark:border-amber-700 bg-amber-50 dark:bg-amber-950/50 px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm font-bold text-amber-950 dark:text-amber-100">
                <span>
                  Option <strong className="uppercase">{pendingDropOptionKey}</strong> gewählt – tippe jetzt links auf ein Feld{' '}
                  <strong>„Antwort hier ablegen“</strong>.
                </span>
                <button
                  type="button"
                  onClick={() => setPendingDropOptionKey(null)}
                  className="rounded-lg border border-amber-400 bg-white dark:bg-slate-900 px-2.5 py-1 text-xs font-extrabold text-amber-900 dark:text-amber-200 cursor-pointer"
                >
                  Abbrechen
                </button>
              </div>
            )}

          {/* IMMEDIATE EVALUATION RESULT BANNER */}
          {evalResult && (
            <section
              data-testid="alle-teile-result-banner"
              aria-live="polite"
              className={`rounded-2xl border p-5 sm:p-6 shadow-xs space-y-4 ${
                evalResult.passed
                  ? 'border-emerald-200 dark:border-emerald-800/70 bg-emerald-50/70 dark:bg-emerald-950/40'
                  : 'border-amber-200 dark:border-amber-800/70 bg-amber-50/70 dark:bg-amber-950/40'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-start gap-3">
                  {evalResult.passed ? (
                    <CheckCircle2
                      className="h-7 w-7 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                  ) : (
                    <XCircle
                      className="h-7 w-7 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                  )}
                  <div className="space-y-1">
                    <h2 className="font-display text-lg sm:text-xl font-extrabold text-[#162647] dark:text-white">
                      {evalResult.passed
                        ? 'Bestanden — Starke Leistung!'
                        : 'Noch etwas üben — Prüfe die Lösungen und Tipps'}
                    </h2>
                    <p
                      data-testid="alle-teile-result-score"
                      className="text-sm font-bold text-slate-700 dark:text-slate-200 tabular-nums"
                    >
                      Ergebnis: {evalResult.score} / {evalResult.maxScore} Punkte
                      {activeExercise.section !== 'schreiben'
                        ? ` (${evalResult.correctCount} / ${evalResult.totalItems} richtig)`
                        : ` (${evalResult.wordCount ?? 0} Wörter)`}
                      {' · '}
                      telc-Skala: {evalResult.officialPoints} / {evalResult.officialMaxPoints}{' '}
                      Punkte
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    data-testid="alle-teile-retry-btn"
                    onClick={handleReset}
                    className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 px-4 text-xs font-extrabold text-[#162647] dark:text-slate-100 cursor-pointer whitespace-nowrap"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Nochmal üben</span>
                  </button>

                  {activeExercise.isMixed ? (
                    <button
                      type="button"
                      onClick={onNextMixed}
                      className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-[#C81E1E] hover:bg-[#AE1919] px-4 text-xs font-extrabold text-white shadow-xs cursor-pointer whitespace-nowrap"
                    >
                      <Shuffle className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Nächste gemischte Aufgabe</span>
                    </button>
                  ) : nextUnlockedOption ? (
                    <button
                      type="button"
                      onClick={() => selectById(nextUnlockedOption.id)}
                      className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-[#C81E1E] hover:bg-[#AE1919] px-4 text-xs font-extrabold text-white shadow-xs cursor-pointer whitespace-nowrap"
                    >
                      <span>Nächste Aufgabe</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  ) : null}

                  <button
                    type="button"
                    data-testid="alle-teile-return-grid-btn"
                    onClick={onBackToGrid}
                    className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-[#162647] hover:bg-[#1F3560] px-4 text-xs font-extrabold text-white shadow-xs cursor-pointer whitespace-nowrap"
                  >
                    <span>Zurück zur Übersicht</span>
                  </button>
                </div>
              </div>
            </section>
          )}

          {/* MOBILE PANE TOGGLE */}
          <div className="lg:hidden grid grid-cols-2 gap-1.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-1">
            <button
              type="button"
              onClick={() => setMobilePane('left')}
              className={`h-9 rounded-lg text-xs font-extrabold cursor-pointer ${
                mobilePane === 'left'
                  ? 'bg-[#162647] dark:bg-blue-600 text-white'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              {mobileLabels.left}
            </button>
            <button
              type="button"
              onClick={() => setMobilePane('right')}
              className={`h-9 rounded-lg text-xs font-extrabold cursor-pointer ${
                mobilePane === 'right'
                  ? 'bg-[#C81E1E] text-white'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              {mobileLabels.right}
            </button>
          </div>

          {/* === SECTION 1: LESEN TEIL 2 (2 ARTICLES LEFT + 5 MC QUESTIONS 6–10 RIGHT) === */}
          {activeExercise.section === 'lesenTeil2' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
              <div
                className={`lg:col-span-7 space-y-4 ${
                  mobilePane === 'right' ? 'hidden lg:block' : 'block'
                }`}
              >
                <div className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-[#111827] p-5 shadow-xs space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-slate-500 dark:text-slate-400 tabular-nums">
                    <span>
                      Thema {String(activeExercise.topic.number).padStart(2, '0')} von{' '}
                      {TELC_B2_LESEN_TEIL2_TOPICS.length} · TELC B2 · Lesen Teil 2
                    </span>
                    {prevProgress && (
                      <span className="text-emerald-700 dark:text-emerald-400">
                        Bestleistung: {prevProgress.bestScore} / {maxPoints}
                      </span>
                    )}
                  </div>
                  <h1 className="font-display text-xl sm:text-2xl font-extrabold text-[#162647] dark:text-white">
                    {activeExercise.topic.topic}
                  </h1>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {TELC_B2_GRID_SECTION_CONFIG.lesenTeil2.instructionDe}
                  </p>
                </div>

                {activeExercise.topic.articles.map((article, idx) => (
                  <article
                    key={idx}
                    className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-[#111827] p-5 shadow-xs space-y-3"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="inline-flex h-7 px-2.5 items-center justify-center rounded-lg bg-[#162647] dark:bg-blue-600 text-xs font-black text-white">
                        Text {idx + 1}
                      </span>
                      <h2 className="font-display text-base font-extrabold text-[#162647] dark:text-white">
                        {article.title}
                      </h2>
                    </div>
                    <p className={`text-slate-700 dark:text-slate-200 ${textSizeClass}`}>
                      <EvidenceHighlightedText
                        text={article.content}
                        anchors={alleTeileEvidence.anchorsByScope.get('lv2') ?? []}
                        activeAnchorId={activeAnchorId}
                        isDark={isDark}
                        renderInnerText={(slice) => renderClickableText(slice)}
                        keyPrefix={`b2-lv2-art${idx}`}
                      />
                    </p>
                  </article>
                ))}
              </div>

              <aside
                className={`lg:col-span-5 lg:sticky lg:top-[126px] space-y-4 ${
                  mobilePane === 'left' ? 'hidden lg:block' : 'block'
                }`}
              >
                <div className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-[#111827] p-5 shadow-xs space-y-4">
                  <div className="flex items-center justify-between">
                    <h2 className="font-display text-base sm:text-lg font-extrabold text-[#162647] dark:text-white">
                      Aufgaben 6 – 10
                    </h2>
                    <span className="text-xs font-bold text-slate-500 tabular-nums">
                      {Object.keys(lv2Answers).length} / {activeExercise.topic.questions.length}
                    </span>
                  </div>

                  <div className="space-y-4">
                    {activeExercise.topic.questions.map((q) => {
                      const chosen = lv2Answers[q.id];
                      const itemEval = evalResult?.items?.find(
                        (i) => i.itemKey === String(q.id)
                      );
                      return (
                        <div
                          key={q.id}
                          data-testid={`lv2-question-${q.id}`}
                          className="rounded-xl border border-slate-200/80 dark:border-slate-800 bg-[#F8FAFC] dark:bg-slate-900/50 p-3.5 space-y-2.5"
                        >
                          <p className="text-xs sm:text-sm font-extrabold text-[#162647] dark:text-white">
                            <span className="text-[#C81E1E] dark:text-rose-400 mr-1.5 tabular-nums">
                              {q.id}.
                            </span>
                            {q.question}
                          </p>
                          <div className="space-y-1.5">
                            {TELC_B2_MC_KEYS.map((optKey) => {
                              const isSelected = chosen === optKey;
                              const isCorrect = evalResult && q.solution === optKey;
                              const isWrong =
                                evalResult && isSelected && q.solution !== optKey;

                              let cls =
                                'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:border-[#162647]/45';
                              if (isCorrect) {
                                cls =
                                  'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/60 text-emerald-900 dark:text-emerald-200';
                              } else if (isWrong) {
                                cls =
                                  'border-[#C81E1E] bg-rose-50 dark:bg-rose-950/60 text-[#C81E1E] dark:text-rose-200';
                              } else if (isSelected) {
                                cls =
                                  'border-[#162647] dark:border-blue-500 bg-[#EFF6FF] dark:bg-blue-950/50 text-[#162647] dark:text-white';
                              }

                              return (
                                <button
                                  key={optKey}
                                  type="button"
                                  disabled={evalResult !== null}
                                  data-testid={`lv2-q${q.id}-opt-${optKey}`}
                                  onClick={() =>
                                    setLv2Answers((prev) => ({ ...prev, [q.id]: optKey }))
                                  }
                                  className={`w-full flex items-start gap-2 rounded-xl border px-3 py-2 text-left text-xs font-semibold transition-colors cursor-pointer disabled:cursor-default ${cls}`}
                                >
                                  <span className="font-black uppercase shrink-0">
                                    {optKey})
                                  </span>
                                  <span className="flex-1">{q.options[optKey]}</span>
                                  {isCorrect && (
                                    <Check className="h-4 w-4 text-emerald-600 shrink-0" />
                                  )}
                                  {isWrong && (
                                    <X className="h-4 w-4 text-[#C81E1E] shrink-0" />
                                  )}
                                </button>
                              );
                            })}
                          </div>
                          {itemEval && alleTeileEvidence.feedbackByKey.get(String(q.id)) && (
                            <EvidenceExplanationBox
                              feedback={alleTeileEvidence.feedbackByKey.get(String(q.id))!}
                              isCorrect={itemEval.isCorrect}
                              isDark={isDark}
                              onShowInText={handleShowInText}
                            />
                          )}
                        </div>
                      );
                    })}
                  </div>

                  {renderActionFooter()}
                </div>
              </aside>
            </div>
          )}

          {/* === SECTION 2: LESEN TEIL 3 (5 SITUATIONS 11–15 LEFT WITH DROPZONES + 6 INFO TEXTS a–f & X RIGHT) === */}
          {activeExercise.section === 'lesenTeil3' && (() => {
            const lv3StringAnswers: Record<string, string> = {};
            for (const [k, v] of Object.entries(lv3Answers)) {
              if (v) lv3StringAnswers[k] = v;
            }
            const applyLv3Drop = (next: {
              answers: Record<string, string>;
              activeSlotKey: string | null;
              pendingOptionKey: string | null;
            }) => {
              const converted: Record<number, TelcB2LesenTeil3Key | undefined> = {};
              for (const [k, v] of Object.entries(next.answers)) {
                converted[Number(k)] = v as TelcB2LesenTeil3Key;
              }
              setLv3Answers(converted);
              setActiveDropSlotKey(next.activeSlotKey);
              setPendingDropOptionKey(next.pendingOptionKey);
            };

            return (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
                <div
                  className={`lg:col-span-7 space-y-4 ${
                    mobilePane === 'right' ? 'hidden lg:block' : 'block'
                  }`}
                >
                  {activeExercise.topic.situations.map((sit) => {
                    const slotKey = String(sit.id);
                    const chosen = lv3Answers[sit.id];
                    const itemEval = evalResult?.items?.find(
                      (i) => i.itemKey === slotKey
                    );
                    const chosenLabel =
                      chosen === 'x'
                        ? 'Keine Anzeige passt'
                        : chosen
                          ? `Anzeige ${chosen.toUpperCase()}`
                          : null;
                    const correctLabel =
                      sit.solution === 'x'
                        ? 'Keine Anzeige passt'
                        : `Anzeige ${sit.solution.toUpperCase()}`;

                    return (
                      <article
                        key={sit.id}
                        data-testid={`lv3-situation-${sit.id}`}
                        className={`rounded-2xl border border-l-4 bg-white dark:bg-[#111827] p-4 sm:p-5 shadow-xs space-y-3 ${
                          itemEval
                            ? itemEval.isCorrect
                              ? 'border-emerald-300 border-l-emerald-500 dark:border-emerald-700'
                              : 'border-rose-300 border-l-rose-500 dark:border-rose-700'
                            : 'border-slate-200/90 border-l-[#25509A] dark:border-slate-800'
                        }`}
                      >
                        <DropZoneSlot
                          slotKey={slotKey}
                          testId={`lv3-s${sit.id}-dropzone`}
                          ariaLabel={`Antwortfeld für Situation ${sit.id}`}
                          assignedKey={chosen ?? null}
                          assignedLabel={chosenLabel}
                          isActiveSlot={activeDropSlotKey === slotKey}
                          hasPendingOption={pendingDropOptionKey !== null}
                          pendingOptionHint={pendingDropOptionKey}
                          isEvaluated={evalResult !== null}
                          isCorrect={Boolean(itemEval?.isCorrect)}
                          correctKey={sit.solution}
                          correctLabel={correctLabel}
                          isDark={isDark}
                          onDropOption={(optKey) =>
                            applyLv3Drop(
                              handleDropOnSlot(
                                {
                                  answers: lv3StringAnswers,
                                  activeSlotKey: activeDropSlotKey,
                                  pendingOptionKey: pendingDropOptionKey,
                                },
                                slotKey,
                                optKey,
                                { allowDuplicateOptionKeys: ['x'] }
                              )
                            )
                          }
                          onClickSlot={() =>
                            applyLv3Drop(
                              handleSlotClick(
                                {
                                  answers: lv3StringAnswers,
                                  activeSlotKey: activeDropSlotKey,
                                  pendingOptionKey: pendingDropOptionKey,
                                },
                                slotKey,
                                { allowDuplicateOptionKeys: ['x'] }
                              )
                            )
                          }
                          onClearSlot={() =>
                            applyLv3Drop({
                              answers: clearSlotAssignment(lv3StringAnswers, slotKey),
                              activeSlotKey:
                                activeDropSlotKey === slotKey ? null : activeDropSlotKey,
                              pendingOptionKey: pendingDropOptionKey,
                            })
                          }
                        />

                        <div className="flex items-start gap-2.5">
                          <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#1E3A6D] dark:bg-blue-600 text-xs font-black text-white tabular-nums">
                            {sit.id}
                          </span>
                          <p className={`font-semibold text-[#162647] dark:text-slate-100 ${textSizeClass}`}>
                            {renderClickableText(sit.text)}
                          </p>
                        </div>

                        {itemEval && alleTeileEvidence.feedbackByKey.get(slotKey) && (
                          <EvidenceExplanationBox
                            feedback={alleTeileEvidence.feedbackByKey.get(slotKey)!}
                            isCorrect={itemEval.isCorrect}
                            isDark={isDark}
                            onShowInText={handleShowInText}
                          />
                        )}
                      </article>
                    );
                  })}
                </div>

                <aside
                  className={`lg:col-span-5 lg:sticky lg:top-[126px] ${
                    mobilePane === 'left' ? 'hidden lg:block' : 'block'
                  }`}
                >
                  <div className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-[#111827] p-5 shadow-xs space-y-3 lg:max-h-[calc(100vh-9rem)] lg:overflow-y-auto">
                    <div className="border-b border-slate-100 dark:border-slate-800 pb-2.5">
                      <h2 className="font-display text-base sm:text-lg font-extrabold text-[#162647] dark:text-white">
                        6 Anzeigen (a – f) &amp; X
                      </h2>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        Ziehen oder antippen und links auf „Antwort hier ablegen“ klicken.
                      </p>
                    </div>
                    <div className="space-y-2.5">
                      <DraggableBankOption
                        optionKey="x"
                        testId="lv3-bank-x"
                        label="Keine Anzeige passt (mehrfach verwendbar)"
                        usedInLabel={
                          findSlotsUsingOption(lv3StringAnswers, 'x').length > 0
                            ? findSlotsUsingOption(lv3StringAnswers, 'x')
                                .map((s) => `Sit. ${s}`)
                                .join(', ')
                            : null
                        }
                        isPending={pendingDropOptionKey === 'x'}
                        isEvaluated={evalResult !== null}
                        isDark={isDark}
                        onClick={() => {
                          const next = handleBankOptionClick(
                            {
                              answers: lv3StringAnswers,
                              activeSlotKey: activeDropSlotKey,
                              pendingOptionKey: pendingDropOptionKey,
                            },
                            'x',
                            { allowDuplicateOptionKeys: ['x'] }
                          );
                          applyLv3Drop(next);
                          if (next.pendingOptionKey !== null) setMobilePane('left');
                        }}
                      />

                      {TELC_B2_LV3_INFO_KEYS.map((key) => {
                        const usedSlots = findSlotsUsingOption(lv3StringAnswers, key);
                        const usedInLabel =
                          usedSlots.length > 0
                            ? usedSlots.map((s) => `Sit. ${s}`).join(', ')
                            : null;
                        return (
                          <DraggableBankOption
                            key={key}
                            optionKey={key}
                            testId={`lv3-bank-${key}`}
                            label={`Anzeige ${key.toUpperCase()}`}
                            usedInLabel={usedInLabel}
                            isPending={pendingDropOptionKey === key}
                            isEvaluated={evalResult !== null}
                            isDark={isDark}
                            onClick={() => {
                              const next = handleBankOptionClick(
                                {
                                  answers: lv3StringAnswers,
                                  activeSlotKey: activeDropSlotKey,
                                  pendingOptionKey: pendingDropOptionKey,
                                },
                                key,
                                { allowDuplicateOptionKeys: ['x'] }
                              );
                              applyLv3Drop(next);
                              if (next.pendingOptionKey !== null) setMobilePane('left');
                            }}
                            subContent={
                              <p className="text-xs font-normal text-slate-600 dark:text-slate-300 leading-relaxed">
                                <EvidenceHighlightedText
                                  text={activeExercise.topic.infoTexts[key]}
                                  anchors={alleTeileEvidence.anchorsByScope.get(`lv3-${key}`) ?? []}
                                  activeAnchorId={activeAnchorId}
                                  isDark={isDark}
                                  keyPrefix={`b2-lv3-info-${key}`}
                                />
                              </p>
                            }
                          />
                        );
                      })}
                    </div>
                  </div>
                </aside>
              </div>
            );
          })()}

          {/* === SECTION 3: SPRACHBAUSTEINE TEIL 1 (EMAIL/LETTER LEFT + GAP MC RIGHT) === */}
          {activeExercise.section === 'sprachbausteineTeil1' && (() => {
            const topic = activeExercise.topic;
            const gapKeys = getSortedSb1Keys(topic);
            return (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
                <div
                  className={`lg:col-span-7 space-y-4 ${
                    mobilePane === 'right' ? 'hidden lg:block' : 'block'
                  }`}
                >
                  <div className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-[#111827] p-5 shadow-xs space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-slate-500 dark:text-slate-400 tabular-nums">
                      <span>
                        Übung {String(topic.number).padStart(2, '0')} von{' '}
                        {TELC_B2_SB_TEIL1_TOPICS.length} · TELC B2 · Sprachbausteine Teil 1
                      </span>
                      {prevProgress && (
                        <span className="text-emerald-700 dark:text-emerald-400">
                          Bestleistung: {prevProgress.bestScore} / {maxPoints}
                        </span>
                      )}
                    </div>
                    <h1 className="font-display text-xl sm:text-2xl font-extrabold text-[#162647] dark:text-white">
                      {topic.topic}
                    </h1>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                      {TELC_B2_GRID_SECTION_CONFIG.sprachbausteineTeil1.instructionDe}
                    </p>
                  </div>

                  <article className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-[#111827] p-5 sm:p-6 shadow-xs space-y-4">
                    {renderClozeTextWithGaps(topic.text, (gapKey) => {
                      const gap = topic.items[gapKey];
                      const chosen = sb1Answers[gapKey];
                      const label =
                        evalResult !== null && gap
                          ? chosen === gap.solution
                            ? gap.options[gap.solution]
                            : `${chosen ? `${gap.options[chosen]} → ` : ''}${gap.options[gap.solution]}`
                          : chosen && gap
                            ? gap.options[chosen]
                            : '___';
                      const isCorrect =
                        evalResult !== null && gap && chosen === gap.solution;
                      const isWrong =
                        evalResult !== null && gap && chosen !== gap.solution;
                      return {
                        label,
                        filled: Boolean(chosen),
                        status: isCorrect
                          ? 'correct'
                          : isWrong
                            ? 'wrong'
                            : activeGapKey === gapKey
                              ? 'active'
                              : 'neutral',
                      };
                    })}
                  </article>
                </div>

                <aside
                  className={`lg:col-span-5 lg:sticky lg:top-[126px] space-y-4 ${
                    mobilePane === 'left' ? 'hidden lg:block' : 'block'
                  }`}
                >
                  <div className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-[#111827] p-5 shadow-xs space-y-4">
                    <div className="flex items-center justify-between">
                      <h2 className="font-display text-base sm:text-lg font-extrabold text-[#162647] dark:text-white">
                        Lücken auswählen (a – c)
                      </h2>
                      <span className="text-xs font-bold text-slate-500 tabular-nums">
                        {Object.keys(sb1Answers).length} / {gapKeys.length}
                      </span>
                    </div>

                    <div className="space-y-3">
                      {gapKeys.map((gapKey) => {
                        const gap = topic.items[gapKey];
                        const chosen = sb1Answers[gapKey];
                        const isFocused = activeGapKey === gapKey;
                        return (
                          <div
                            key={gapKey}
                            data-testid={`sb1-gap-${gapKey}`}
                            onClick={() => setActiveGapKey(gapKey)}
                            className={`rounded-xl border p-3.5 space-y-2 transition-colors ${
                              isFocused
                                ? 'border-[#162647]/50 bg-[#EFF6FF]/40 dark:bg-blue-950/20'
                                : 'border-slate-200/80 dark:border-slate-800 bg-[#F8FAFC] dark:bg-slate-900/50'
                            }`}
                          >
                            <div className="flex items-center justify-between text-xs font-extrabold text-[#162647] dark:text-white">
                              <span>Lücke [{gapKey}]</span>
                              {evalResult && (
                                <span
                                  className={
                                    chosen === gap.solution
                                      ? 'text-emerald-700 dark:text-emerald-400'
                                      : 'text-[#C81E1E] dark:text-rose-400'
                                  }
                                >
                                  {chosen === gap.solution
                                    ? 'Richtig'
                                    : `Lösung: ${gap.solution.toUpperCase()}) ${gap.options[gap.solution]}`}
                                </span>
                              )}
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-1.5">
                              {TELC_B2_MC_KEYS.map((optKey) => {
                                const isSelected = chosen === optKey;
                                const isExpected = evalResult && gap.solution === optKey;
                                const isWrong =
                                  evalResult && isSelected && gap.solution !== optKey;

                                let cls =
                                  'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-[#162647] dark:text-slate-200 hover:border-[#162647]/50';
                                if (isExpected) {
                                  cls = 'border-emerald-600 bg-emerald-600 text-white';
                                } else if (isWrong) {
                                  cls = 'border-[#C81E1E] bg-[#C81E1E] text-white';
                                } else if (isSelected) {
                                  cls =
                                    'border-[#162647] dark:border-blue-600 bg-[#162647] dark:bg-blue-600 text-white';
                                }

                                return (
                                  <button
                                    key={optKey}
                                    type="button"
                                    disabled={evalResult !== null}
                                    data-testid={`sb1-g${gapKey}-opt-${optKey}`}
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      setActiveGapKey(gapKey);
                                      setSb1Answers((prev) => ({
                                        ...prev,
                                        [gapKey]: optKey,
                                      }));
                                    }}
                                    className={`rounded-lg border px-2.5 py-2 text-xs font-extrabold text-left transition-colors cursor-pointer disabled:cursor-default ${cls}`}
                                  >
                                    <span className="uppercase opacity-75 mr-1">
                                      {optKey})
                                    </span>
                                    <span>{gap.options[optKey]}</span>
                                  </button>
                                );
                              })}
                            </div>

                            {evalResult && alleTeileEvidence.feedbackByKey.get(gapKey) && (
                              <EvidenceExplanationBox
                                feedback={alleTeileEvidence.feedbackByKey.get(gapKey)!}
                                isCorrect={chosen === gap.solution}
                                isDark={isDark}
                                onShowInText={handleShowInText}
                              />
                            )}
                          </div>
                        );
                      })}
                    </div>

                    {renderActionFooter()}
                  </div>
                </aside>
              </div>
            );
          })()}

          {/* === SECTION 4: SPRACHBAUSTEINE TEIL 2 (CLOZE TEXT + DROPZONE CARDS LEFT | 12-WORD BANK RIGHT) === */}
          {activeExercise.section === 'sprachbausteineTeil2' && (() => {
            const topic = activeExercise.topic;
            const gapKeys = getSortedSb2Keys(topic);
            const sb2StringAnswers: Record<string, string> = {};
            for (const [k, v] of Object.entries(sb2Answers)) {
              if (v) sb2StringAnswers[k] = v;
            }
            const applySb2Drop = (next: {
              answers: Record<string, string>;
              activeSlotKey: string | null;
              pendingOptionKey: string | null;
            }) => {
              const converted: Record<string, TelcB2Sb2WordKey | undefined> = {};
              for (const [k, v] of Object.entries(next.answers)) {
                converted[k] = v as TelcB2Sb2WordKey;
              }
              setSb2Answers(converted);
              setActiveDropSlotKey(next.activeSlotKey);
              setPendingDropOptionKey(next.pendingOptionKey);
              if (next.activeSlotKey) setActiveGapKey(next.activeSlotKey);
            };

            return (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
                <div
                  className={`lg:col-span-7 space-y-4 ${
                    mobilePane === 'right' ? 'hidden lg:block' : 'block'
                  }`}
                >
                  <article className="rounded-2xl border border-slate-200/90 border-l-4 border-l-[#25509A] dark:border-slate-800 bg-white dark:bg-[#111827] p-5 sm:p-6 shadow-xs space-y-4">
                    {renderClozeTextWithGaps(topic.text, (gapKey) => {
                      const chosenKey = sb2Answers[gapKey];
                      const expectedKey = topic.solutions[gapKey];
                      const label =
                        evalResult !== null
                          ? chosenKey === expectedKey
                            ? topic.wordBank[expectedKey]
                            : `${chosenKey ? `${topic.wordBank[chosenKey]} → ` : ''}${topic.wordBank[expectedKey]}`
                          : chosenKey
                            ? `${chosenKey.toUpperCase()}: ${topic.wordBank[chosenKey]}`
                            : '___';
                      const isCorrect =
                        evalResult !== null && chosenKey === expectedKey;
                      const isWrong =
                        evalResult !== null && chosenKey !== expectedKey;
                      return {
                        label,
                        filled: Boolean(chosenKey),
                        status: isCorrect
                          ? 'correct'
                          : isWrong
                            ? 'wrong'
                            : activeDropSlotKey === gapKey || activeGapKey === gapKey
                              ? 'active'
                              : 'neutral',
                      };
                    })}
                  </article>

                  {/* Explicit DropZone Cards for each gap with DE/AR explanation */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {gapKeys.map((gk) => {
                      const chosenKey = sb2Answers[gk];
                      const expectedKey = topic.solutions[gk];
                      const ok = evalResult !== null && chosenKey === expectedKey;
                      const fb = alleTeileEvidence.feedbackByKey.get(gk);
                      return (
                        <div
                          key={gk}
                          className={`rounded-2xl border border-l-4 bg-white dark:bg-[#111827] p-3.5 shadow-2xs space-y-2.5 ${
                            evalResult
                              ? ok
                                ? 'border-emerald-300 border-l-emerald-500'
                                : 'border-rose-300 border-l-rose-500'
                              : 'border-slate-200 border-l-[#25509A] dark:border-slate-800'
                          }`}
                        >
                          <p className="text-xs font-black text-[#162647] dark:text-white tabular-nums">
                            Lücke [{gk}]
                          </p>
                          <DropZoneSlot
                            slotKey={gk}
                            compact
                            testId={`sb2-gap-${gk}-dropzone`}
                            ariaLabel={`Antwortfeld für Lücke ${gk}`}
                            assignedKey={chosenKey ?? null}
                            assignedLabel={chosenKey ? topic.wordBank[chosenKey] : null}
                            isActiveSlot={activeDropSlotKey === gk}
                            hasPendingOption={pendingDropOptionKey !== null}
                            pendingOptionHint={pendingDropOptionKey}
                            isEvaluated={evalResult !== null}
                            isCorrect={ok}
                            correctKey={expectedKey}
                            correctLabel={topic.wordBank[expectedKey]}
                            isDark={isDark}
                            onDropOption={(optKey) =>
                              applySb2Drop(
                                handleDropOnSlot(
                                  {
                                    answers: sb2StringAnswers,
                                    activeSlotKey: activeDropSlotKey,
                                    pendingOptionKey: pendingDropOptionKey,
                                  },
                                  gk,
                                  optKey
                                )
                              )
                            }
                            onClickSlot={() =>
                              applySb2Drop(
                                handleSlotClick(
                                  {
                                    answers: sb2StringAnswers,
                                    activeSlotKey: activeDropSlotKey,
                                    pendingOptionKey: pendingDropOptionKey,
                                  },
                                  gk
                                )
                              )
                            }
                            onClearSlot={() =>
                              applySb2Drop({
                                answers: clearSlotAssignment(sb2StringAnswers, gk),
                                activeSlotKey:
                                  activeDropSlotKey === gk ? null : activeDropSlotKey,
                                pendingOptionKey: pendingDropOptionKey,
                              })
                            }
                          />

                          {evalResult && fb && (
                            <EvidenceExplanationBox
                              feedback={fb}
                              isCorrect={ok}
                              isDark={isDark}
                              onShowInText={handleShowInText}
                            />
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>

                <aside
                  className={`lg:col-span-5 lg:sticky lg:top-[126px] ${
                    mobilePane === 'left' ? 'hidden lg:block' : 'block'
                  }`}
                >
                  <div className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-[#111827] p-5 shadow-xs space-y-3 lg:max-h-[calc(100vh-9rem)] lg:overflow-y-auto">
                    <div className="border-b border-slate-100 dark:border-slate-800 pb-2.5">
                      <h2 className="font-display text-base sm:text-lg font-extrabold text-[#162647] dark:text-white">
                        Wortkasten (a – l)
                      </h2>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        Wort ziehen oder antippen &amp; links auf „Antwort hier ablegen“ klicken.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2">
                      {TELC_B2_SB2_WORD_KEYS.map((wKey) => {
                        const usedSlots = findSlotsUsingOption(sb2StringAnswers, wKey);
                        const usedInLabel =
                          usedSlots.length > 0
                            ? usedSlots.map((s) => `[${s}]`).join(', ')
                            : null;
                        return (
                          <DraggableBankOption
                            key={wKey}
                            optionKey={wKey}
                            compact
                            testId={`sb2-word-${wKey}`}
                            label={topic.wordBank[wKey]}
                            usedInLabel={usedInLabel}
                            isPending={pendingDropOptionKey === wKey}
                            isEvaluated={evalResult !== null}
                            isDark={isDark}
                            onClick={() => {
                              const next = handleBankOptionClick(
                                {
                                  answers: sb2StringAnswers,
                                  activeSlotKey: activeDropSlotKey,
                                  pendingOptionKey: pendingDropOptionKey,
                                },
                                wKey
                              );
                              applySb2Drop(next);
                              if (next.pendingOptionKey !== null) setMobilePane('left');
                            }}
                          />
                        );
                      })}
                    </div>
                  </div>
                </aside>
              </div>
            );
          })()}

          {/* === SECTION 5: SCHREIBEN (BRIEFING & REDEMITTEL LEFT + EDITOR & RUBRIC RIGHT) === */}
          {activeExercise.section === 'schreiben' && (() => {
            const task = activeExercise.task;
            const briefing = getTelcB2SchreibenBriefing(task);
            const wordPercent = Math.min(
              100,
              Math.round((wordCount / task.minWords) * 100)
            );
            return (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
                <div
                  className={`lg:col-span-5 space-y-4 ${
                    mobilePane === 'right' ? 'hidden lg:block' : 'block'
                  }`}
                >
                  <div className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-[#111827] p-5 shadow-xs space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-2 rounded-lg bg-[#FEF2F2] dark:bg-rose-950/60 border border-rose-200 dark:border-rose-800 px-2.5 py-1 text-xs font-extrabold text-[#C81E1E] dark:text-rose-300">
                        <span>{task.category}</span>
                        <span aria-hidden="true">·</span>
                        <span dir="rtl">{task.categoryAr}</span>
                      </span>
                      <span className="text-xs font-bold text-slate-500 tabular-nums">
                        Mind. {task.minWords} Wörter
                      </span>
                    </div>

                    <h1 className="font-display text-xl font-extrabold text-[#162647] dark:text-white leading-snug">
                      {task.title}
                    </h1>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {briefing.situationDe}
                    </p>
                    <p
                      dir="rtl"
                      className="text-xs font-semibold text-slate-500 dark:text-slate-400 leading-relaxed"
                    >
                      {briefing.situationAr}
                    </p>
                  </div>

                  {/* Interactive Leitpunkte Checklist */}
                  <div className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-[#111827] p-5 shadow-xs space-y-3">
                    <h2 className="font-display text-sm font-extrabold text-[#162647] dark:text-white">
                      Leitpunkte-Checkliste (alle 4 Punkte einbauen)
                    </h2>
                    <div className="space-y-2">
                      {briefing.leitpunkte.map((point, idx) => {
                        const checked = Boolean(checkedLeitpunkte[idx]);
                        return (
                          <button
                            key={idx}
                            type="button"
                            onClick={() =>
                              setCheckedLeitpunkte((prev) => ({
                                ...prev,
                                [idx]: !prev[idx],
                              }))
                            }
                            className={`w-full flex items-start gap-2.5 rounded-xl border p-3 text-left text-xs font-semibold transition-colors cursor-pointer ${
                              checked
                                ? 'border-emerald-300 bg-emerald-50/70 dark:bg-emerald-950/30 text-emerald-900 dark:text-emerald-200'
                                : 'border-slate-200/80 dark:border-slate-800 bg-[#F8FAFC] dark:bg-slate-900/50 text-slate-700 dark:text-slate-200'
                            }`}
                          >
                            <span
                              className={`mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                                checked
                                  ? 'border-emerald-600 bg-emerald-600 text-white'
                                  : 'border-slate-300 bg-white dark:bg-slate-800'
                              }`}
                            >
                              {checked && <Check className="h-3 w-3 stroke-[3]" />}
                            </span>
                            <span>{point}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Click-to-insert B2 Redemittel */}
                  <div className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-[#111827] p-5 shadow-xs space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <h2 className="font-display text-sm font-extrabold text-[#162647] dark:text-white">
                        Hilfreiche B2-Redemittel
                      </h2>
                      <button
                        type="button"
                        onClick={() =>
                          setWritingDraft((prev) =>
                            prev.trim() ? prev : briefing.sampleOpening
                          )
                        }
                        className="text-[11px] font-extrabold text-[#C81E1E] hover:underline cursor-pointer"
                      >
                        + Briefanfang einfügen
                      </button>
                    </div>
                    <div className="space-y-1.5">
                      {briefing.redemittel.map((phrase, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => insertTextAtCursor(`${phrase} `)}
                          className="w-full rounded-lg border border-slate-200/75 dark:border-slate-800 bg-[#F8FAFC] dark:bg-slate-900/60 hover:border-[#162647]/40 px-3 py-2 text-left text-xs font-medium text-slate-700 dark:text-slate-300 cursor-pointer transition-colors"
                        >
                          + {phrase}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div
                  className={`lg:col-span-7 space-y-4 ${
                    mobilePane === 'left' ? 'hidden lg:block' : 'block'
                  }`}
                >
                  <div className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-[#111827] p-5 shadow-xs space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="text-xs font-bold text-slate-500 mr-1">
                          Sonderzeichen:
                        </span>
                        {UMLAUTS.map((ch) => (
                          <button
                            key={ch}
                            type="button"
                            onClick={() => insertTextAtCursor(ch)}
                            className="h-8 w-8 rounded-lg border border-slate-200 dark:border-slate-700 bg-[#F8FAFC] dark:bg-slate-800 hover:bg-slate-100 text-xs font-extrabold text-[#162647] dark:text-white cursor-pointer"
                          >
                            {ch}
                          </button>
                        ))}
                      </div>

                      <span
                        data-testid="schreiben-word-count"
                        className={`text-xs font-extrabold tabular-nums ${
                          wordCount >= task.minWords
                            ? 'text-emerald-700 dark:text-emerald-400'
                            : 'text-[#162647] dark:text-slate-200'
                        }`}
                      >
                        {wordCount} / {task.minWords} Wörter
                      </span>
                    </div>

                    <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                      <div
                        className={`h-full rounded-full transition-all duration-300 ${
                          wordCount >= task.minWords ? 'bg-emerald-600' : 'bg-[#C81E1E]'
                        }`}
                        style={{ width: `${wordPercent}%` }}
                      />
                    </div>

                    <textarea
                      ref={textareaRef}
                      data-testid="schreiben-textarea"
                      value={writingDraft}
                      onChange={(e) => setWritingDraft(e.target.value)}
                      rows={14}
                      placeholder="Betreff: ...\n\nSehr geehrte Damen und Herren,\n\n..."
                      aria-label="Dein deutscher Brief"
                      className={`w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-[#F8FAFC] dark:bg-slate-900 p-4 font-medium text-[#162647] dark:text-slate-100 placeholder:text-slate-400 focus:bg-white dark:focus:bg-slate-950 focus:outline-none focus:ring-2 focus:ring-[#162647]/25 resize-y ${textSizeClass}`}
                    />

                    {/* Rubric Criteria Breakdown after Evaluation */}
                    {evalResult?.criteria && (
                      <div
                        data-testid="schreiben-rubric-feedback"
                        className="rounded-xl border border-slate-200 dark:border-slate-800 bg-[#F8FAFC] dark:bg-slate-900/70 p-4 space-y-2.5"
                      >
                        <h3 className="text-xs font-extrabold uppercase tracking-wide text-slate-500">
                          Bewertung nach B2-Kriterien
                        </h3>
                        {evalResult.criteria.map((c) => (
                          <div
                            key={c.id}
                            className="flex items-start justify-between gap-3 rounded-lg bg-white dark:bg-slate-900 border border-slate-200/75 dark:border-slate-800 p-3"
                          >
                            <div className="space-y-0.5">
                              <p className="text-xs font-extrabold text-[#162647] dark:text-white">
                                {c.labelDe}
                              </p>
                              <p className="text-xs text-slate-600 dark:text-slate-300">
                                {c.tipDe}
                              </p>
                            </div>
                            <span
                              className={`shrink-0 rounded-lg px-2 py-1 text-xs font-black tabular-nums ${
                                c.met
                                  ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300'
                                  : 'bg-amber-50 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300'
                              }`}
                            >
                              {c.points} / {c.maxPoints}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}

                    {renderActionFooter()}
                  </div>
                </div>
              </div>
            );
          })()}

          {/* === SECTION 6: HÖRVERSTEHEN TEIL 1, 2 & 3 (WEB SPEECH AUDIO LEFT + RICHTIG/FALSCH RIGHT) === */}
          {isActiveHoerenExercise(activeExercise) && (() => {
            const topic = activeExercise.topic;
            const answeredCount = topic.items.filter(
              (item) => typeof hvAnswers[item.id] === 'boolean'
            ).length;
            const transcriptParagraphs = topic.transcript
              .split(/\n+/)
              .map((p) => p.trim())
              .filter(Boolean);

            return (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
                {/* LEFT COLUMN: TOPIC BRIEFING, WEB SPEECH AUDIO PLAYER & COLLAPSIBLE TRANSCRIPT */}
                <div
                  className={`lg:col-span-5 space-y-4 ${
                    mobilePane === 'right' ? 'hidden lg:block' : 'block'
                  }`}
                >
                  {/* Topic & Instruction Card */}
                  <div className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-[#111827] p-5 shadow-xs space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#FEF2F2] dark:bg-rose-950/60 border border-rose-200 dark:border-rose-800 px-2.5 py-1 text-xs font-extrabold text-[#C81E1E] dark:text-rose-300">
                        <Headphones className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{sectionLabel}</span>
                      </span>
                      <div className="flex items-center gap-1.5">
                        {topic.badge && (
                          <span className="rounded-md bg-[#C81E1E] px-2 py-0.5 text-[10px] font-black uppercase text-white">
                            {topic.badge}
                          </span>
                        )}
                        <span className="text-xs font-bold text-slate-500 dark:text-slate-400 tabular-nums">
                          Max. {topic.maxPoints} Punkte
                        </span>
                      </div>
                    </div>

                    <h1 className="font-display text-xl font-extrabold text-[#162647] dark:text-white leading-snug">
                      {topic.topic}
                    </h1>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {topic.instruction}
                    </p>
                  </div>

                  {/* Web Speech API Audio Player Card */}
                  <div
                    data-testid="hoeren-audio-player"
                    className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-[#111827] p-5 shadow-xs space-y-4"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#162647] text-[#FBBF24]">
                          <Volume2 className="h-4.5 w-4.5" aria-hidden="true" />
                        </span>
                        <div>
                          <h2 className="font-display text-sm font-extrabold text-[#162647] dark:text-white">
                            Audio-Wiedergabe (Deutsch)
                          </h2>
                          <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                            {isSpeaking
                              ? 'Hörtext wird gerade vorgelesen…'
                              : 'Höre aufmerksam zu und markiere Richtig (+) oder Falsch (-).'}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        data-testid="hoeren-play-btn"
                        disabled={!speechSupported}
                        onClick={() => playHoertext(topic.transcript)}
                        className={`flex-1 min-h-[46px] inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-extrabold text-white shadow-xs transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${
                          isSpeaking
                            ? 'bg-[#162647] hover:bg-[#1E335C]'
                            : 'bg-[#C81E1E] hover:bg-[#AE1919]'
                        }`}
                      >
                        <span aria-hidden="true">🔊</span>
                        <span>
                          {isSpeaking ? 'Hörtext neu starten' : 'Hörtext abspielen'}
                        </span>
                      </button>

                      {isSpeaking && (
                        <button
                          type="button"
                          data-testid="hoeren-stop-btn"
                          onClick={stopHoertext}
                          className="inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-[#F8FAFC] dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 px-3.5 text-xs font-extrabold text-[#162647] dark:text-slate-100 cursor-pointer"
                        >
                          <Square className="h-3.5 w-3.5 fill-current text-[#C81E1E]" aria-hidden="true" />
                          <span>Stopp</span>
                        </button>
                      )}
                    </div>

                    {/* Playback Speed Toggle */}
                    <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
                      <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
                        Sprechtempo:
                      </span>
                      <div className="inline-flex items-center gap-1 rounded-xl bg-[#F4F6FA] dark:bg-slate-800 p-1 border border-slate-200/80 dark:border-slate-700">
                        {(
                          [
                            { value: 0.85, label: '0.85× Langsam' },
                            { value: 1, label: '1.0× Normal' },
                          ] as const
                        ).map((opt) => (
                          <button
                            key={opt.value}
                            type="button"
                            data-testid={`hoeren-speed-${opt.value}`}
                            onClick={() => {
                              setAudioRate(opt.value);
                              if (isSpeaking) {
                                playHoertext(topic.transcript, opt.value);
                              }
                            }}
                            className={`rounded-lg px-2.5 py-1 text-xs font-extrabold transition-colors cursor-pointer ${
                              audioRate === opt.value
                                ? 'bg-[#162647] dark:bg-blue-600 text-white'
                                : 'text-slate-600 dark:text-slate-300 hover:bg-white/80 dark:hover:bg-slate-700'
                            }`}
                          >
                            {opt.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    {!speechSupported && (
                      <p className="text-xs font-semibold text-amber-700 dark:text-amber-300">
                        Hinweis: Dein Browser unterstützt keine direkte Sprachausgabe. Nutze nach dem Auswerten das vollständige Hörtext-Transkript.
                      </p>
                    )}
                  </div>

                  {/* Collapsible Transcript Section (Revealed after Evaluation) */}
                  {!evalResult ? (
                    <div
                      data-testid="hoeren-transcript-locked"
                      className="rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 bg-white/75 dark:bg-[#111827]/70 p-4 text-xs text-slate-600 dark:text-slate-400 leading-relaxed"
                    >
                      <p className="font-extrabold text-[#162647] dark:text-slate-200 mb-1">
                        Hörtext-Transkript (nach der Auswertung verfügbar)
                      </p>
                      <p>
                        Um realistisch für die telc B2 Prüfung zu trainieren, bleibt das
                        Transkript während des Hörens verborgen. Nach dem Klick auf
                        „Jetzt auswerten“ kannst du den gesamten Hörtext aufklappen und
                        Wörter per Klick übersetzen.
                      </p>
                    </div>
                  ) : (
                    <div className="rounded-2xl border border-emerald-200 dark:border-emerald-800/70 bg-white dark:bg-[#111827] shadow-xs overflow-hidden">
                      <button
                        type="button"
                        data-testid="hoeren-transcript-toggle"
                        aria-expanded={transcriptOpen}
                        onClick={() => setTranscriptOpen((prev) => !prev)}
                        className="w-full flex items-center justify-between gap-3 px-5 py-4 text-left hover:bg-emerald-50/50 dark:hover:bg-emerald-950/30 transition-colors cursor-pointer"
                      >
                        <div>
                          <p className="font-display text-sm font-extrabold text-[#162647] dark:text-white">
                            {transcriptOpen
                              ? 'Hörtext-Transkript ausblenden'
                              : 'Hörtext-Transkript aufklappen'}
                          </p>
                          <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                            Klicke auf jedes Wort im Transkript für Arabisch-Übersetzung &amp; Merkliste
                          </p>
                        </div>
                        {transcriptOpen ? (
                          <ChevronUp className="h-5 w-5 text-emerald-700 dark:text-emerald-400 shrink-0" aria-hidden="true" />
                        ) : (
                          <ChevronDown className="h-5 w-5 text-emerald-700 dark:text-emerald-400 shrink-0" aria-hidden="true" />
                        )}
                      </button>

                      {transcriptOpen && (
                        <div
                          data-testid="hoeren-transcript-content"
                          className="border-t border-slate-100 dark:border-slate-800 px-5 py-4 space-y-3 bg-[#F8FAFC] dark:bg-slate-900/50"
                        >
                          {transcriptParagraphs.map((para, idx) => (
                            <p
                              key={idx}
                              className={`text-slate-700 dark:text-slate-200 ${textSizeClass}`}
                            >
                              <EvidenceHighlightedText
                                text={para}
                                anchors={alleTeileEvidence.anchorsByScope.get('hv') ?? []}
                                activeAnchorId={activeAnchorId}
                                isDark={isDark}
                                renderInnerText={(slice) => renderClickableText(slice)}
                                keyPrefix={`b2-hv-p${idx}`}
                              />
                            </p>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {/* RIGHT COLUMN: STATEMENTS WITH RICHTIG (+) / FALSCH (-) BUTTONS */}
                <div
                  className={`lg:col-span-7 space-y-4 ${
                    mobilePane === 'left' ? 'hidden lg:block' : 'block'
                  }`}
                >
                  <div className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-[#111827] p-5 shadow-xs space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-100 dark:border-slate-800">
                      <div>
                        <h2 className="font-display text-base font-extrabold text-[#162647] dark:text-white">
                          Aussagen prüfen: Richtig (+) oder Falsch (-)
                        </h2>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          Jede richtige Antwort zählt 5 Punkte (Max. {topic.maxPoints} Punkte)
                        </p>
                      </div>
                      <span
                        data-testid="hoeren-answered-count"
                        className="rounded-lg bg-[#F4F6FA] dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 px-2.5 py-1 text-xs font-extrabold tabular-nums text-[#162647] dark:text-slate-200"
                      >
                        {answeredCount} / {topic.items.length} beantwortet
                      </span>
                    </div>

                    <div className="space-y-3">
                      {topic.items.map((item) => {
                        const chosen = hvAnswers[item.id];
                        const evalItem = evalResult?.items?.find(
                          (it) => it.itemKey === String(item.id)
                        );
                        const cardBorder = evalItem
                          ? evalItem.isCorrect
                            ? 'border-emerald-300 dark:border-emerald-700 bg-emerald-50/40 dark:bg-emerald-950/25'
                            : 'border-rose-300 dark:border-rose-700 bg-rose-50/40 dark:bg-rose-950/25'
                          : 'border-slate-200/85 dark:border-slate-800 bg-[#F8FAFC] dark:bg-slate-900/50';

                        return (
                          <div
                            key={item.id}
                            data-testid={`hv-item-card-${item.id}`}
                            className={`rounded-xl border p-4 space-y-3 transition-colors ${cardBorder}`}
                          >
                            <div className="flex items-start gap-3">
                              <span className="inline-flex h-7 min-w-[2.1rem] shrink-0 items-center justify-center rounded-lg bg-[#162647] text-xs font-black tabular-nums text-white">
                                {item.id}
                              </span>
                              <p
                                className={`flex-1 font-semibold text-[#162647] dark:text-slate-100 ${textSizeClass}`}
                              >
                                {renderClickableText(item.statement)}
                              </p>
                            </div>

                            <div className="flex flex-wrap items-center justify-between gap-2 pl-0 sm:pl-10">
                              <div className="grid grid-cols-2 gap-2 w-full sm:w-auto sm:min-w-[280px]">
                                {(
                                  [
                                    { value: true, label: 'Richtig (+)', short: '+' },
                                    { value: false, label: 'Falsch (-)', short: '-' },
                                  ] as const
                                ).map((opt) => {
                                  const selected = chosen === opt.value;
                                  const isSolution = item.solution === opt.value;
                                  let btnStyle =
                                    'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-[#162647] dark:text-slate-200 hover:border-[#162647]/50';
                                  if (evalResult) {
                                    if (isSolution) {
                                      btnStyle =
                                        'border-emerald-600 bg-emerald-600 text-white shadow-xs';
                                    } else if (selected && !isSolution) {
                                      btnStyle =
                                        'border-[#C81E1E] bg-[#C81E1E] text-white shadow-xs';
                                    } else {
                                      btnStyle =
                                        'border-slate-200 dark:border-slate-800 bg-white/60 dark:bg-slate-900/40 text-slate-400';
                                    }
                                  } else if (selected) {
                                    btnStyle =
                                      'border-[#162647] bg-[#162647] text-white shadow-xs';
                                  }

                                  return (
                                    <button
                                      key={String(opt.value)}
                                      type="button"
                                      disabled={evalResult !== null}
                                      data-testid={`hv-item-${item.id}-${String(opt.value)}`}
                                      aria-pressed={selected}
                                      onClick={() =>
                                        setHvAnswers((prev) => ({
                                          ...prev,
                                          [item.id]: opt.value,
                                        }))
                                      }
                                      className={`min-h-[42px] inline-flex items-center justify-center gap-1.5 rounded-xl border px-3 py-2 text-xs sm:text-sm font-extrabold transition-all cursor-pointer disabled:cursor-default ${btnStyle}`}
                                    >
                                      <span>{opt.label}</span>
                                    </button>
                                  );
                                })}
                              </div>

                              {evalItem && (
                                <span
                                  className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-extrabold ${
                                    evalItem.isCorrect
                                      ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300'
                                      : 'bg-rose-100 text-[#C81E1E] dark:bg-rose-950/70 dark:text-rose-300'
                                  }`}
                                >
                                  {evalItem.isCorrect ? (
                                    <>
                                      <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                                      <span>Richtig (+5 Pkt.)</span>
                                    </>
                                  ) : (
                                    <>
                                      <XCircle className="h-3.5 w-3.5" aria-hidden="true" />
                                      <span>
                                        Lösung:{' '}
                                        {item.solution ? 'Richtig (+)' : 'Falsch (-)'}
                                      </span>
                                    </>
                                  )}
                                </span>
                              )}
                            </div>

                            {evalItem && alleTeileEvidence.feedbackByKey.get(String(item.id)) && (
                              <EvidenceExplanationBox
                                feedback={alleTeileEvidence.feedbackByKey.get(String(item.id))!}
                                isCorrect={evalItem.isCorrect}
                                isDark={isDark}
                                onShowInText={handleShowInText}
                                showInTextLabel="Stelle im Hörtext zeigen"
                              />
                            )}
                          </div>
                        );
                      })}
                    </div>

                    {renderActionFooter()}
                  </div>
                </div>
              </div>
            );
          })()}
          {/* 3. UNIFIED THREE CENTERED BOTTOM ACTION BUTTONS */}
          <ExerciseBottomActions
            isEvaluated={evalResult !== null}
            submitTestId="alle-teile-evaluate-btn"
            resetTestId="alle-teile-retry-btn"
            homeTestId="alle-teile-return-grid-btn"
            isDark={isDark}
            onSubmit={handleEvaluate}
            onReset={handleReset}
            onBackToHome={onBackToGrid}
            extraAction={
              evalResult ? (
                activeExercise.isMixed ? (
                  <button
                    type="button"
                    onClick={onNextMixed}
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-[#1E3A6D] hover:bg-[#162647] px-5 py-2.5 text-sm font-extrabold text-white shadow-xs cursor-pointer"
                  >
                    <Shuffle className="h-4 w-4" aria-hidden="true" />
                    <span>Nächste gemischte Aufgabe</span>
                  </button>
                ) : nextUnlockedOption ? (
                  <button
                    type="button"
                    onClick={() => selectById(nextUnlockedOption.id)}
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-[#1E3A6D] hover:bg-[#162647] px-5 py-2.5 text-sm font-extrabold text-white shadow-xs cursor-pointer"
                  >
                    <span>Nächste Aufgabe</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                ) : null
              ) : null
            }
          />
        </main>

        {/* MERKLISTE DRAWER */}
        {vocabDrawerOpen && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Vokabel-Merkliste"
            className="fixed inset-0 z-50 flex justify-end bg-slate-900/50 backdrop-blur-xs"
          >
            <div className="w-full max-w-md bg-white dark:bg-[#0F172A] h-full shadow-2xl flex flex-col">
              <div className="flex items-center justify-between px-5 py-4 border-b border-slate-200 dark:border-slate-800">
                <div>
                  <h2 className="font-display text-base font-extrabold text-[#162647] dark:text-white">
                    Vokabel-Merkliste ({savedVocab.length})
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Gespeicherte Wörter aus deinem Prüfungstraining
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setVocabDrawerOpen(false)}
                  aria-label="Merkliste schließen"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 dark:border-slate-700 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto p-4 space-y-2.5">
                {savedVocab.length === 0 ? (
                  <p className="text-sm text-slate-500 dark:text-slate-400 text-center py-10">
                    Klicke auf ein Wort im Lesetext, um es zu übersetzen und hier zu speichern.
                  </p>
                ) : (
                  savedVocab.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-start justify-between gap-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-[#F8FAFC] dark:bg-slate-900 p-3.5"
                    >
                      <div className="min-w-0 space-y-0.5">
                        <p className="text-sm font-extrabold text-[#162647] dark:text-white">
                          {item.word}
                        </p>
                        <p
                          dir="rtl"
                          className="text-xs font-bold text-amber-800 dark:text-amber-300"
                        >
                          {item.translationAr}
                        </p>
                        <p className="text-[11px] text-slate-400 truncate">
                          {item.sourceSetTitle}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleRemoveVocab(item.id)}
                        aria-label={`${item.word} entfernen`}
                        className="rounded-lg p-1.5 text-slate-400 hover:text-[#C81E1E] hover:bg-rose-50 dark:hover:bg-rose-950/40 cursor-pointer shrink-0"
                      >
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );

  function renderActionFooter() {
    return null;
  }
}
