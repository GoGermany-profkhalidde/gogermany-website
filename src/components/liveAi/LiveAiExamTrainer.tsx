import {
  AlertCircle,
  ArrowLeft,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Headphones,
  Loader2,
  Lock,
  MessageCircle,
  Pause,
  PenLine,
  Play,
  Puzzle,
  RefreshCw,
  RotateCcw,
  Square,
  Volume2,
  XCircle,
} from 'lucide-react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type {
  LiveCefrLevel,
  LiveExamPayload,
  LiveExamProvider,
  LiveExamQuestion,
  LiveExamSkill,
  LiveHoerenPart,
  LiveLesenPart,
  LiveSprachbausteinePart,
} from '../../types/liveAiGenerator';
import {
  resolveExamTaskFeedback,
  type ExamEvidenceAnchor,
  type ResolvedExamExplanation,
} from '../../utils/examEvidenceEngine';
import {
  applyBankOptionClick,
  applyOptionDrop,
  applySlotClick,
  clearSlotSelection,
  createDropSelectionState,
  getOptionUsageSlots,
  type DropSelectionState,
} from '../../utils/interactiveDropLogic';
import { fetchLiveExamExercise } from '../../utils/liveAiClient';
import {
  getDiagnosticLabelDe,
  LiveAiDiagnosticError,
  type LiveAiErrorCode,
} from '../../utils/liveAiErrorDiagnosis';
import {
  ALL_LIVE_CEFR_LEVELS,
  getProviderFullName,
} from '../../utils/liveAiPromptLogic';
import {
  getExamMixerStats,
  getOfficialExamSpec,
  resetExamMixerHistory,
  type ExamMixerSlotStats,
} from '../../utils/localTaskGenerator';
import { EvidenceExplanationBox } from '../examEvidence/EvidenceExplanationBox';
import {
  EvidenceHighlightedText,
  useEvidenceScrollFlash,
} from '../examEvidence/EvidenceHighlightedText';
import {
  DraggableBankOption,
  DropZoneSlot,
  ExerciseBottomActions,
  ExerciseHeaderBanner,
} from '../shared/UnifiedExerciseFrame';

interface LiveAiExamTrainerProps {
  provider: LiveExamProvider;
  level: LiveCefrLevel;
  initialSkill?: LiveExamSkill;
  onChangeProvider?: (provider: LiveExamProvider) => void;
  onChangeLevel?: (level: LiveCefrLevel) => void;
  onBack?: () => void;
  embedded?: boolean;
  hasFullAccess?: boolean;
  onRequestUnlock?: (areaLabel?: string) => void;
}

const SKILLS: { id: LiveExamSkill; labelDe: string; Icon: typeof BookOpen }[] = [
  { id: 'lesen', labelDe: 'Lesen', Icon: BookOpen },
  { id: 'sprachbausteine', labelDe: 'Sprachbausteine', Icon: Puzzle },
  { id: 'hoeren', labelDe: 'Hören', Icon: Headphones },
  { id: 'schreiben', labelDe: 'Schreiben', Icon: PenLine },
  { id: 'sprechen', labelDe: 'Sprechen', Icon: MessageCircle },
];

const PROVIDERS: { id: LiveExamProvider; label: string }[] = [
  { id: 'telc', label: 'TELC' },
  { id: 'goethe', label: 'Goethe' },
  { id: 'oesd', label: 'ÖSD' },
];

const UMLAUTS = ['ä', 'ö', 'ü', 'ß', 'Ä', 'Ö', 'Ü'];
const REPEATABLE_X_KEYS = ['x', 'X'] as const;

function formatTimer(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function formatGermanPoints(value: number): string {
  const rounded = Math.round(value * 10) / 10;
  return Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(1).replace('.', ',');
}

function extractNoticeKey(label: string, idx: number): string {
  const match = label.match(/\b([A-Za-z])\b$/);
  if (match) return match[1].toUpperCase();
  const prefix = label.match(/^([A-Za-z])[):.\s]/);
  if (prefix) return prefix[1].toUpperCase();
  return String.fromCharCode(65 + idx);
}

export function LiveAiExamTrainer({
  provider,
  level,
  initialSkill = 'lesen',
  onChangeProvider,
  onChangeLevel,
  onBack,
  embedded = false,
  hasFullAccess = true,
  onRequestUnlock,
}: LiveAiExamTrainerProps) {
  const [skill, setSkill] = useState<LiveExamSkill>(hasFullAccess ? initialSkill : 'lesen');
  const [lesenPart, setLesenPart] = useState<LiveLesenPart>('teil1');
  const [sbPart, setSbPart] = useState<LiveSprachbausteinePart>('teil1');
  const [hoerenPart, setHoerenPart] = useState<LiveHoerenPart>('teil1');

  const [payload, setPayload] = useState<LiveExamPayload | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [errorState, setErrorState] = useState<{
    message: string;
    code?: LiveAiErrorCode;
  } | null>(null);

  // Objective answers + unified drag/drop state + evaluation
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [dropState, setDropState] = useState<DropSelectionState>(() =>
    createDropSelectionState()
  );
  const [evaluated, setEvaluated] = useState<boolean>(false);

  const { activeAnchorId, jumpToEvidence, clearFlash } = useEvidenceScrollFlash();

  // Hören audio & transcript
  const [audioRate, setAudioRate] = useState<0.85 | 1.0>(1.0);
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);
  const [activeLineIdx, setActiveLineIdx] = useState<number>(-1);
  const [transcriptOpen, setTranscriptOpen] = useState<boolean>(false);
  const speechTokenRef = useRef<number>(0);

  // Schreiben draft + checklist + Musterlösung
  const [writingDraft, setWritingDraft] = useState<string>('');
  const [checkedPoints, setCheckedPoints] = useState<number[]>([]);
  const [showModelSolution, setShowModelSolution] = useState<boolean>(false);

  // Sprechen active part
  const [activeSpeakingPart, setActiveSpeakingPart] = useState<number>(0);

  const currentPart = useMemo(() => {
    if (skill === 'lesen') return lesenPart;
    if (skill === 'sprachbausteine') return sbPart;
    if (skill === 'hoeren') return hoerenPart;
    return undefined;
  }, [skill, lesenPart, sbPart, hoerenPart]);

  // Official exam timing & points specification for the active institute, level & skill
  const officialSpec = useMemo(
    () => getOfficialExamSpec(provider, level, skill, currentPart),
    [provider, level, skill, currentPart]
  );
  const officialMinutes = payload?.meta.officialDurationMinutes ?? officialSpec.durationMinutes;
  const officialMaxPoints = payload?.meta.officialMaxPoints ?? officialSpec.maxPoints;
  const passThresholdPercent = payload?.meta.passThresholdPercent ?? officialSpec.passThresholdPercent;

  // Exam timer
  const [remainingSeconds, setRemainingSeconds] = useState<number>(officialSpec.durationMinutes * 60);
  const [timerRunning, setTimerRunning] = useState<boolean>(true);
  const [mixerStats, setMixerStats] = useState<ExamMixerSlotStats | null>(null);

  const lastThemeRef = useRef<string | undefined>(undefined);
  const lastModuleIdsRef = useRef<readonly string[] | undefined>(undefined);
  const abortRef = useRef<AbortController | null>(null);

  const stopAudio = useCallback(() => {
    speechTokenRef.current += 1;
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
    setActiveLineIdx(-1);
  }, []);

  useEffect(() => {
    return () => {
      stopAudio();
      abortRef.current?.abort();
    };
  }, [stopAudio]);

  useEffect(() => {
    setRemainingSeconds(officialMinutes * 60);
  }, [officialMinutes]);

  useEffect(() => {
    if (!timerRunning) return;
    const id = window.setInterval(() => {
      setRemainingSeconds((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning]);

  const generateExam = useCallback(
    async (
      targetProvider: LiveExamProvider,
      targetLevel: LiveCefrLevel,
      targetSkill: LiveExamSkill,
      targetPart?: LiveLesenPart | LiveSprachbausteinePart | LiveHoerenPart
    ) => {
      stopAudio();
      clearFlash();
      abortRef.current?.abort();
      const controller = new AbortController();
      abortRef.current = controller;

      setIsLoading(true);
      setErrorState(null);
      setAnswers({});
      setDropState(createDropSelectionState());
      setEvaluated(false);
      setTranscriptOpen(false);
      setWritingDraft('');
      setCheckedPoints([]);
      setShowModelSolution(false);
      setActiveSpeakingPart(0);

      try {
        const result = await fetchLiveExamExercise({
          provider: targetProvider,
          level: targetLevel,
          skill: targetSkill,
          part: targetPart,
          excludeTheme: lastThemeRef.current,
          excludeModuleIds: lastModuleIdsRef.current,
          signal: controller.signal,
        });
        if (controller.signal.aborted) return;
        lastThemeRef.current = result.meta.theme;
        lastModuleIdsRef.current = result.meta.moduleIds;
        setPayload(result);
        const nextSpec = getOfficialExamSpec(targetProvider, targetLevel, targetSkill, targetPart);
        const nextDuration = result.meta.officialDurationMinutes ?? nextSpec.durationMinutes;
        setRemainingSeconds(nextDuration * 60);
        setMixerStats(
          getExamMixerStats({
            provider: targetProvider,
            level: targetLevel,
            skill: targetSkill,
            part: targetPart,
          })
        );
      } catch (err) {
        if (controller.signal.aborted) return;
        if (err instanceof LiveAiDiagnosticError) {
          setErrorState({ message: err.message, code: err.code });
        } else {
          setErrorState({
            message:
              err instanceof Error
                ? err.message
                : 'Die neue Prüfungsaufgabe konnte nicht geladen werden.',
          });
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    },
    [stopAudio, clearFlash]
  );

  useEffect(() => {
    void generateExam(provider, level, skill, currentPart);
  }, [provider, level, skill, currentPart, generateExam]);

  const playLines = (lines: { speaker: string; text: string }[]) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window) || lines.length === 0) {
      return;
    }
    stopAudio();
    const token = speechTokenRef.current;
    setIsSpeaking(true);

    const speakNext = (index: number) => {
      if (speechTokenRef.current !== token || index >= lines.length) {
        if (speechTokenRef.current === token) {
          setIsSpeaking(false);
          setActiveLineIdx(-1);
        }
        return;
      }
      setActiveLineIdx(index);
      const utter = new SpeechSynthesisUtterance(lines[index].text);
      utter.lang = 'de-DE';
      utter.rate = audioRate;
      utter.onend = () => speakNext(index + 1);
      utter.onerror = () => {
        if (speechTokenRef.current === token) {
          setIsSpeaking(false);
          setActiveLineIdx(-1);
        }
      };
      window.speechSynthesis.speak(utter);
    };

    speakNext(0);
  };

  const wordCount = useMemo(() => {
    const cleaned = writingDraft.trim();
    return cleaned ? cleaned.split(/\s+/).filter(Boolean).length : 0;
  }, [writingDraft]);

  // Detect matching/drag-and-drop layouts
  const isLesen1DropMode = Boolean(
    payload &&
      payload.skill === 'lesen' &&
      payload.part === 'teil1' &&
      payload.referenceList &&
      payload.referenceList.length > 0 &&
      payload.texts.length === payload.questions.length
  );

  const isLesen3DropMode = Boolean(
    payload &&
      payload.skill === 'lesen' &&
      payload.part === 'teil3' &&
      payload.texts.length >= 4 &&
      payload.questions.length > 0
  );

  const isSb2DropMode = Boolean(
    payload &&
      payload.skill === 'sprachbausteine' &&
      payload.wordBank &&
      payload.wordBank.length > 0 &&
      payload.questions.length > 0
  );

  const usesDropState = isLesen1DropMode || isLesen3DropMode || isSb2DropMode;

  const getChosenAnswer = useCallback(
    (questionId: string): string | undefined =>
      usesDropState ? dropState.assignments[questionId] : answers[questionId],
    [usesDropState, dropState.assignments, answers]
  );

  const handleEvaluate = () => {
    setEvaluated(true);
    setTimerRunning(false);
    if (payload?.skill === 'hoeren') {
      setTranscriptOpen(true);
    }
  };

  const handleResetExercise = () => {
    setAnswers({});
    setDropState(createDropSelectionState());
    setEvaluated(false);
    setRemainingSeconds(officialMinutes * 60);
    setTimerRunning(true);
    clearFlash();
  };

  const handleBackHome = () => {
    stopAudio();
    if (onBack) {
      onBack();
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Precompute bilingual evidence explanations + text anchors when evaluated
  const { feedbackByQId, evidenceAnchors } = useMemo(() => {
    const map: Record<string, ResolvedExamExplanation> = {};
    const anchors: ExamEvidenceAnchor[] = [];
    if (!evaluated || !payload) {
      return { feedbackByQId: map, evidenceAnchors: anchors };
    }
    if (
      payload.skill !== 'lesen' &&
      payload.skill !== 'sprachbausteine' &&
      payload.skill !== 'hoeren'
    ) {
      return { feedbackByQId: map, evidenceAnchors: anchors };
    }

    const fullSource =
      payload.skill === 'lesen'
        ? payload.texts.map((t) => `${t.title}\n${t.body}`).join('\n\n')
        : payload.skill === 'sprachbausteine'
          ? payload.clozeText
          : payload.transcript.map((l) => `${l.speaker}: ${l.text}`).join('\n');

    const kind =
      payload.skill === 'hoeren'
        ? 'hoeren'
        : payload.skill === 'sprachbausteine'
          ? payload.part === 'teil2'
            ? 'sprachbausteine-2'
            : 'sprachbausteine-1'
          : payload.part === 'teil1'
            ? 'lesen-1'
            : payload.part === 'teil3'
              ? 'lesen-3'
              : 'lesen-2';

    payload.questions.forEach((q, idx) => {
      const chosen = getChosenAnswer(q.id);
      const isCorrect =
        Boolean(chosen) && chosen!.toLowerCase() === q.correctKey.toLowerCase();

      let correctText =
        q.options.find((o) => o.key.toLowerCase() === q.correctKey.toLowerCase())?.label ??
        '';
      if (payload.skill === 'lesen' && payload.referenceList && !correctText) {
        correctText =
          payload.referenceList.find(
            (r) => r.key.toLowerCase() === q.correctKey.toLowerCase()
          )?.text ?? '';
      }
      if (payload.skill === 'sprachbausteine' && payload.wordBank && !correctText) {
        correctText =
          payload.wordBank.find(
            (w) => w.key.toLowerCase() === q.correctKey.toLowerCase()
          )?.word ?? '';
      }

      const targetSource =
        payload.skill === 'lesen' && payload.part === 'teil1' && payload.texts[idx]
          ? payload.texts[idx].body
          : fullSource;

      const fb = resolveExamTaskFeedback({
        kind,
        taskNumber: q.number,
        gapNumber: payload.skill === 'sprachbausteine' ? q.number : undefined,
        correctAnswerLabel: correctText
          ? `${q.correctKey.toUpperCase()}) ${correctText}`
          : q.correctKey.toUpperCase(),
        correctAnswerText: correctText || q.correctKey,
        promptText: q.prompt,
        sourceText: targetSource,
        authoredExplanationDe: q.explanationDe,
        authoredExplanationAr: q.explanationAr,
        isNoMatchX:
          payload.skill === 'lesen' &&
          payload.part === 'teil3' &&
          q.correctKey.toLowerCase() === 'x',
        anchorIdPrefix: `live-exam-${payload.meta.seed}`,
      });

      map[q.id] = fb;
      if (fb.anchorId && fb.evidenceQuote) {
        anchors.push({
          taskNumber: q.number,
          badgeLabel: fb.badgeLabel,
          quote: fb.evidenceQuote,
          anchorId: fb.anchorId,
          isCorrect,
        });
      }
    });

    return { feedbackByQId: map, evidenceAnchors: anchors };
  }, [evaluated, payload, getChosenAnswer]);

  const objectiveQuestions: LiveExamQuestion[] = useMemo(() => {
    if (!payload) return [];
    if (
      payload.skill === 'lesen' ||
      payload.skill === 'sprachbausteine' ||
      payload.skill === 'hoeren'
    ) {
      return payload.questions;
    }
    return [];
  }, [payload]);

  const objectiveScore = useMemo(() => {
    const total = objectiveQuestions.length;
    if (total === 0) return null;
    const answered = objectiveQuestions.filter((q) => Boolean(getChosenAnswer(q.id))).length;
    const correct = objectiveQuestions.filter((q) => {
      const ch = getChosenAnswer(q.id);
      return Boolean(ch) && ch!.toLowerCase() === q.correctKey.toLowerCase();
    }).length;
    const percent = Math.round((correct / total) * 100);
    const earnedPoints = (correct / total) * officialMaxPoints;
    return {
      answered,
      total,
      correct,
      percent,
      earnedPoints,
      passed: percent >= passThresholdPercent,
    };
  }, [objectiveQuestions, getChosenAnswer, officialMaxPoints, passThresholdPercent]);

  const renderScoreSummaryBanner = () => {
    if (!evaluated || !objectiveScore) return null;
    return (
      <div
        data-testid="live-exam-score-summary"
        className={`rounded-2xl border p-4 sm:px-5 flex flex-wrap items-center justify-between gap-3 ${
          objectiveScore.passed
            ? 'border-emerald-300 bg-emerald-50 text-emerald-950'
            : 'border-amber-300 bg-amber-50 text-amber-950'
        }`}
      >
        <div className="space-y-0.5">
          <p className="text-sm sm:text-base font-extrabold tabular-nums">
            Ergebnis: {formatGermanPoints(objectiveScore.earnedPoints)} / {officialMaxPoints} Punkte ·{' '}
            {objectiveScore.correct}/{objectiveScore.total} richtig ({objectiveScore.percent} %)
          </p>
          <p className="text-xs font-bold opacity-85">
            {objectiveScore.passed
              ? `Bestanden (Grenze: ≥ ${passThresholdPercent} %) — Belegstellen sind im Text markiert.`
              : `Noch nicht bestanden (Ziel: ≥ ${passThresholdPercent} %) — Prüfe die markierten Belegstellen & Erklärungen.`}
          </p>
        </div>
      </div>
    );
  };

  const renderBottomActionBar = () => {
    if (!objectiveScore) return null;
    return (
      <ExerciseBottomActions
        isEvaluated={evaluated}
        answeredCount={objectiveScore.answered}
        totalCount={objectiveScore.total}
        submitTestId="live-exam-evaluate-btn"
        onSubmit={handleEvaluate}
        onReset={handleResetExercise}
        onBackToHome={handleBackHome}
      />
    );
  };

  const renderMultipleChoiceQuestions = (questions: LiveExamQuestion[]) => (
    <div className="space-y-3.5">
      {questions.map((q) => {
        const chosen = answers[q.id];
        const isCorrect =
          Boolean(chosen) && chosen.toLowerCase() === q.correctKey.toLowerCase();
        const fb = feedbackByQId[q.id];

        return (
          <article
            key={q.id}
            data-testid={`live-exam-question-${q.number}`}
            className={`rounded-2xl border border-slate-200/90 border-l-4 bg-white p-4 sm:p-5 shadow-xs space-y-3 transition-colors ${
              evaluated
                ? isCorrect
                  ? 'border-l-emerald-500'
                  : 'border-l-rose-500'
                : 'border-l-[#25509A]'
            }`}
          >
            <div className="space-y-1">
              <div className="flex items-center justify-between gap-2 text-[11px] font-extrabold text-slate-400">
                <span className="text-[#1E3A6D]">Aufgabe {q.number}</span>
                {q.targetTextLabel && (
                  <span className="text-[#162647]">{q.targetTextLabel}</span>
                )}
              </div>
              <p className="text-xs sm:text-sm font-bold text-[#162647] leading-relaxed">
                {q.prompt}
              </p>
            </div>

            <div className="space-y-2">
              {q.options.map((opt) => {
                const isSelected = chosen === opt.key;
                const isRightOpt =
                  opt.key.toLowerCase() === q.correctKey.toLowerCase();

                let classes =
                  'border-slate-200 bg-[#F8FAFC] text-[#162647] hover:border-[#25509A] hover:bg-white';
                if (evaluated) {
                  if (isRightOpt) {
                    classes = 'border-emerald-500 bg-[#ECFDF5] text-emerald-900 font-bold';
                  } else if (isSelected && !isRightOpt) {
                    classes = 'border-rose-400 bg-[#FEF2F2] text-rose-900 font-bold';
                  } else {
                    classes = 'border-slate-200 bg-slate-50 text-slate-500';
                  }
                } else if (isSelected) {
                  classes = 'border-[#1E3A6D] bg-[#EFF6FF] text-[#162647] font-bold';
                }

                return (
                  <button
                    key={`${q.id}-${opt.key}`}
                    type="button"
                    disabled={evaluated}
                    onClick={() =>
                      setAnswers((prev) => ({ ...prev, [q.id]: opt.key }))
                    }
                    className={`w-full min-h-[44px] flex items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-left text-xs sm:text-sm font-semibold transition-colors cursor-pointer disabled:cursor-default ${classes}`}
                  >
                    <span className="flex items-center gap-2.5">
                      <span
                        className={`inline-flex h-6 min-w-[24px] px-1 shrink-0 items-center justify-center rounded-md text-[11px] font-black uppercase ${
                          isSelected && !evaluated
                            ? 'bg-[#1E3A6D] text-white'
                            : 'bg-white border border-current/15 text-[#162647]'
                        }`}
                      >
                        {opt.key}
                      </span>
                      <span>{opt.label}</span>
                    </span>
                    {evaluated && isRightOpt && (
                      <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                    )}
                    {evaluated && isSelected && !isRightOpt && (
                      <XCircle className="h-4 w-4 text-[#C81E1E] shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>

            {evaluated && fb && (
              <EvidenceExplanationBox
                feedback={fb}
                isCorrect={isCorrect}
                onShowInText={(anchorId) =>
                  jumpToEvidence(anchorId, () => {
                    if (payload?.skill === 'hoeren') setTranscriptOpen(true);
                  })
                }
                showInTextLabel={
                  payload?.skill === 'hoeren'
                    ? 'Stelle im Hörtext zeigen'
                    : 'Stelle im Text zeigen'
                }
              />
            )}
          </article>
        );
      })}
    </div>
  );

  const stripProviderPrefix = (raw: string): string =>
    raw
      .replace(/^(?:Goethe-Zertifikat|telc Deutsch|ÖSD Zertifikat)\s+[ABC][12]\s*[·–—:-]\s*/i, '')
      .trim();

  const bannerTitle = (() => {
    if (!payload) {
      return `${SKILLS.find((s) => s.id === skill)?.labelDe ?? 'Prüfungstraining'} – ${getProviderFullName(provider)} ${level}`;
    }
    const cleanTitle = stripProviderPrefix(payload.title);
    const rawPart = 'partTitleDe' in payload ? stripProviderPrefix(payload.partTitleDe) : '';
    if (!rawPart) return cleanTitle;
    // Keep concise part prefix (e.g. "Lesen Teil 1") without duplicating topic wording
    const shortPart = rawPart.split(/\s*[·–—]\s*/)[0]?.trim() || rawPart;
    if (cleanTitle.toLowerCase().startsWith(shortPart.toLowerCase())) {
      return cleanTitle;
    }
    return `${shortPart} – ${cleanTitle}`;
  })();

  const bannerSubtitleDe =
    payload && 'instructionsDe' in payload
      ? payload.instructionsDe
      : '100 % frische Prüfungsaufgaben auf Knopfdruck mit direkter Auswertung und Belegstellen.';

  const bannerSubtitleAr =
    payload && 'instructionsAr' in payload ? payload.instructionsAr : undefined;

  return (
    <section
      data-testid="live-ai-exam-trainer"
      className={embedded ? 'space-y-5' : 'mx-auto max-w-6xl space-y-5'}
    >
      {/* FULL-WIDTH ROUNDED COLORED HEADER BANNER */}
      <ExerciseHeaderBanner
        eyebrow={`${getProviderFullName(provider)} ${level} · ${
          payload?.meta.officialSectionLabelDe ?? officialSpec.sectionLabelDe
        } · Max. ${officialMaxPoints} Punkte`}
        title={bannerTitle}
        subtitleDe={bannerSubtitleDe}
        subtitleAr={bannerSubtitleAr}
        tone="navy"
        rightSlot={
          <div className="flex flex-wrap items-center gap-2">
            {onBack && (
              <button
                type="button"
                data-testid="live-exam-back-btn"
                onClick={handleBackHome}
                className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-white/25 bg-white/10 hover:bg-white/20 px-3 text-xs font-extrabold text-white cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>Zurück</span>
              </button>
            )}

            {/* Official Exam Countdown + Reset */}
            <div className="inline-flex items-center rounded-xl border border-white/25 bg-white/10 overflow-hidden">
              <button
                type="button"
                data-testid="live-exam-timer-btn"
                onClick={() => setTimerRunning((r) => !r)}
                title={timerRunning ? 'Timer pausieren' : 'Timer fortsetzen'}
                className="inline-flex h-10 items-center gap-1.5 px-3 text-xs font-extrabold text-white tabular-nums cursor-pointer hover:bg-white/15 transition-colors"
              >
                <Clock className="h-4 w-4 text-[#FBBF24]" aria-hidden="true" />
                <span>{formatTimer(remainingSeconds)}</span>
              </button>
              <button
                type="button"
                data-testid="live-exam-timer-reset-btn"
                onClick={() => {
                  setRemainingSeconds(officialMinutes * 60);
                  setTimerRunning(true);
                }}
                title={`Timer auf ${officialMinutes} Min. zurücksetzen`}
                aria-label={`Timer auf ${officialMinutes} Minuten zurücksetzen`}
                className="inline-flex h-10 w-8 items-center justify-center border-l border-white/20 text-blue-100 hover:text-white hover:bg-white/15 cursor-pointer transition-colors"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>

            {/* Primary Regenerate Button */}
            <button
              type="button"
              data-testid="live-exam-regenerate-btn"
              disabled={isLoading}
              onClick={() => {
                if (!hasFullAccess) {
                  onRequestUnlock?.(`${getProviderFullName(provider)} ${level} (weitere Tests)`);
                  return;
                }
                void generateExam(provider, level, skill, currentPart);
              }}
              className="inline-flex min-h-[40px] items-center justify-center gap-2 rounded-xl bg-[#C81E1E] hover:bg-[#AE1919] disabled:opacity-60 disabled:cursor-not-allowed px-4 py-2 text-xs sm:text-sm font-extrabold text-white shadow-xs transition-colors cursor-pointer"
            >
              {isLoading ? (
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              ) : !hasFullAccess ? (
                <Lock className="h-4 w-4" aria-hidden="true" />
              ) : (
                <RefreshCw className="h-4 w-4" aria-hidden="true" />
              )}
              <span>
                {hasFullAccess ? 'Neuen Test generieren' : 'Weitere Tests freischalten'}
              </span>
            </button>
          </div>
        }
      />

      {/* COMPACT CONTROLS BAR: PROVIDER, LEVEL, SKILLS, SUB-PARTS */}
      <div className="rounded-2xl border border-slate-200/90 bg-white p-4 shadow-[0_2px_10px_rgba(15,27,51,0.04)] space-y-3">
        {(onChangeProvider || onChangeLevel) && (
          <div className="flex flex-wrap items-center justify-between gap-2.5 pb-2.5 border-b border-slate-100">
            {onChangeProvider && (
              <div className="inline-flex items-center gap-1 rounded-xl bg-[#F4F6FA] p-1 border border-slate-200/70">
                {PROVIDERS.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    disabled={isLoading}
                    data-testid={`live-exam-provider-${p.id}`}
                    onClick={() => onChangeProvider(p.id)}
                    className={`h-8 px-3 rounded-lg text-xs font-extrabold transition-colors cursor-pointer disabled:opacity-60 ${
                      provider === p.id
                        ? 'bg-[#162647] text-white'
                        : 'text-[#162647] hover:bg-white'
                    }`}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            )}

            {onChangeLevel && (
              <div className="inline-flex flex-wrap items-center gap-1 rounded-xl bg-[#F4F6FA] p-1 border border-slate-200/70">
                {ALL_LIVE_CEFR_LEVELS.map((lvl) => (
                  <button
                    key={lvl}
                    type="button"
                    disabled={isLoading}
                    data-testid={`live-exam-level-${lvl}`}
                    onClick={() => onChangeLevel(lvl)}
                    className={`h-8 min-w-[38px] px-2 rounded-lg text-xs font-extrabold transition-colors cursor-pointer disabled:opacity-60 ${
                      level === lvl
                        ? 'bg-[#C81E1E] text-white'
                        : 'text-[#162647] hover:bg-white'
                    }`}
                  >
                    {lvl}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {/* HORIZONTAL EXAM SKILL TABS */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            {SKILLS.map(({ id, labelDe, Icon }) => {
              const active = skill === id;
              const locked = !hasFullAccess && id !== 'lesen';
              return (
                <button
                  key={id}
                  type="button"
                  disabled={isLoading}
                  data-testid={`live-exam-skill-${id}`}
                  onClick={() => {
                    if (locked) {
                      onRequestUnlock?.(`${getProviderFullName(provider)} ${level} · ${labelDe}`);
                      return;
                    }
                    setSkill(id);
                  }}
                  className={`inline-flex h-10 items-center gap-2 rounded-xl px-3.5 text-xs font-extrabold transition-colors cursor-pointer disabled:opacity-60 ${
                    active
                      ? 'bg-[#162647] text-white shadow-xs'
                      : locked
                        ? 'bg-slate-100 text-slate-500 border border-slate-200 hover:bg-slate-200/70'
                        : 'bg-[#F4F6FA] text-[#162647] hover:bg-slate-200/70'
                  }`}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                  <span>{labelDe}</span>
                  {locked && <Lock className="h-3.5 w-3.5 text-[#D97706]" aria-hidden="true" />}
                </button>
              );
            })}
          </div>

          {mixerStats && mixerStats.seenUnits > 0 && (
            <div className="flex items-center gap-2 text-[11px] font-semibold text-slate-500 tabular-nums">
              <span>
                Bearbeitet: {mixerStats.seenUnits}/{mixerStats.totalUnits} Bausteine
              </span>
              <button
                type="button"
                data-testid="live-exam-reset-history-btn"
                onClick={() => {
                  resetExamMixerHistory({
                    provider,
                    level,
                    skill,
                    part: currentPart,
                  });
                  setMixerStats(
                    getExamMixerStats({
                      provider,
                      level,
                      skill,
                      part: currentPart,
                    })
                  );
                }}
                className="text-[#162647] underline decoration-slate-300 hover:decoration-[#162647] cursor-pointer"
              >
                Verlauf zurücksetzen
              </button>
            </div>
          )}
        </div>

        {/* SUB-PART SELECTOR FOR LESEN / SPRACHBAUSTEINE / HÖREN */}
        {skill === 'lesen' && (
          <div className="flex flex-wrap items-center gap-2 text-xs pt-2 border-t border-slate-100">
            {(
              [
                ['teil1', 'Teil 1 · Globalverstehen (Überschriften)'],
                ['teil2', 'Teil 2 · Detailverstehen (Artikel)'],
                ['teil3', 'Teil 3 · Selektives Verstehen (Anzeigen)'],
              ] as const
            ).map(([partId, label]) => {
              const partLocked = !hasFullAccess && partId !== 'teil1';
              return (
                <button
                  key={partId}
                  type="button"
                  disabled={isLoading}
                  data-testid={`live-exam-lesen-${partId}`}
                  onClick={() => {
                    if (partLocked) {
                      onRequestUnlock?.(`${getProviderFullName(provider)} ${level} · Lesen ${partId}`);
                      return;
                    }
                    setLesenPart(partId);
                  }}
                  className={`inline-flex h-8 items-center gap-1.5 rounded-lg border px-3 font-bold transition-colors cursor-pointer disabled:opacity-60 ${
                    lesenPart === partId
                      ? 'border-[#1E3A6D] bg-[#EFF6FF] text-[#162647]'
                      : partLocked
                        ? 'border-slate-200 bg-slate-50 text-slate-500 hover:bg-slate-100'
                        : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  {partLocked && <Lock className="h-3 w-3 text-[#D97706]" aria-hidden="true" />}
                  <span>{label}</span>
                </button>
              );
            })}
          </div>
        )}

        {skill === 'sprachbausteine' && (
          <div className="flex flex-wrap items-center gap-2 text-xs pt-2 border-t border-slate-100">
            {(
              [
                ['teil1', 'Teil 1 · Grammatik im Kontext (Brief / E-Mail)'],
                ['teil2', 'Teil 2 · Wortschatz & Struktur (Wortbox)'],
              ] as const
            ).map(([partId, label]) => (
              <button
                key={partId}
                type="button"
                disabled={isLoading}
                data-testid={`live-exam-sb-${partId}`}
                onClick={() => setSbPart(partId)}
                className={`h-8 rounded-lg border px-3 font-bold transition-colors cursor-pointer disabled:opacity-60 ${
                  sbPart === partId
                    ? 'border-[#1E3A6D] bg-[#EFF6FF] text-[#162647]'
                    : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        )}

        {skill === 'hoeren' && (
          <div className="flex flex-wrap items-center gap-2 text-xs pt-2 border-t border-slate-100">
            {(
              [
                ['teil1', 'Teil 1 · Kurzmeldungen & Nachrichten'],
                ['teil2', 'Teil 2 · Radio-Interview / Gespräch'],
                ['teil3', 'Teil 3 · Alltag & Durchsagen'],
              ] as const
            ).map(([partId, label]) => (
              <button
                key={partId}
                type="button"
                disabled={isLoading}
                data-testid={`live-exam-hoeren-${partId}`}
                onClick={() => setHoerenPart(partId)}
                className={`h-8 rounded-lg border px-3 font-bold transition-colors cursor-pointer disabled:opacity-60 ${
                  hoerenPart === partId
                    ? 'border-[#1E3A6D] bg-[#EFF6FF] text-[#162647]'
                    : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* LOADING STATE */}
      {isLoading && (
        <div
          data-testid="live-exam-loading"
          className="rounded-2xl border border-slate-200 bg-white px-6 py-14 text-center shadow-[0_2px_12px_rgba(15,27,51,0.04)] space-y-3"
        >
          <Loader2
            className="mx-auto h-9 w-9 animate-spin text-[#C81E1E]"
            aria-hidden="true"
          />
          <p className="font-display text-base sm:text-lg font-extrabold text-[#162647]">
            Neue KI-Aufgabe wird erstellt...
          </p>
          <p className="text-xs sm:text-sm text-slate-500">
            Frischer {getProviderFullName(provider)} {level} Prüfungsteil ({skill.toUpperCase()}) wird live generiert.
          </p>
        </div>
      )}

      {/* ERROR STATE */}
      {!isLoading && errorState && (
        <div
          role="alert"
          data-testid="live-exam-error"
          className="rounded-2xl border border-rose-200 bg-[#FEF2F2] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
        >
          <div className="flex items-start gap-3">
            <AlertCircle className="h-5 w-5 text-[#C81E1E] shrink-0 mt-0.5" aria-hidden="true" />
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <p className="text-sm font-extrabold text-[#162647]">
                  {getDiagnosticLabelDe(errorState.code)}
                </p>
                {errorState.code && (
                  <span
                    data-testid="live-exam-error-code"
                    className="rounded-md bg-rose-100 border border-rose-200 px-2 py-0.5 text-[11px] font-mono font-bold text-[#991B1B]"
                  >
                    {errorState.code}
                  </span>
                )}
              </div>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                {errorState.message}
              </p>
            </div>
          </div>
          <button
            type="button"
            data-testid="live-exam-retry-btn"
            onClick={() => void generateExam(provider, level, skill, currentPart)}
            className="inline-flex min-h-[42px] shrink-0 items-center justify-center gap-2 rounded-xl bg-[#162647] hover:bg-[#1E335C] px-4 py-2 text-xs font-extrabold text-white cursor-pointer"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>Erneut versuchen</span>
          </button>
        </div>
      )}

      {/* RENDER GENERATED EXAM PAYLOAD */}
      {!isLoading && !errorState && payload && (
        <div className="space-y-5">
          {renderScoreSummaryBanner()}

          {/* 1A) LESEN TEIL 1 — EXACT 2-COLUMN DRAG & DROP + TAP-TO-PLACE */}
          {payload.skill === 'lesen' && isLesen1DropMode && payload.referenceList && (
            <>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
                {/* Left Column: Text cards with top dashed DropZoneSlot */}
                <div className="lg:col-span-7 space-y-4">
                  {payload.texts.map((txt, idx) => {
                    const q = payload.questions[idx];
                    if (!q) return null;
                    const assignedKey = dropState.assignments[q.id] ?? null;
                    const assignedItem = assignedKey
                      ? payload.referenceList!.find(
                          (r) => r.key.toLowerCase() === assignedKey.toLowerCase()
                        )
                      : null;
                    const correctItem = payload.referenceList!.find(
                      (r) => r.key.toLowerCase() === q.correctKey.toLowerCase()
                    );
                    const isCorrect =
                      Boolean(assignedKey) &&
                      assignedKey!.toLowerCase() === q.correctKey.toLowerCase();
                    const fb = feedbackByQId[q.id];
                    const cardAnchors = evidenceAnchors.filter(
                      (a) => a.taskNumber === q.number
                    );

                    return (
                      <article
                        key={txt.id}
                        data-testid={`live-exam-question-${q.number}`}
                        className={`rounded-2xl border border-slate-200/90 border-l-4 bg-white p-5 shadow-xs space-y-3.5 transition-colors ${
                          evaluated
                            ? isCorrect
                              ? 'border-l-emerald-500'
                              : 'border-l-rose-500'
                            : 'border-l-[#25509A]'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-extrabold uppercase tracking-wider text-[#1E3A6D]">
                            {txt.label || `Text ${q.number}`}
                          </span>
                          <span className="text-xs font-bold text-slate-400">
                            Aufgabe {q.number}
                          </span>
                        </div>

                        <DropZoneSlot
                          slotKey={String(q.number)}
                          ariaLabel={`Antwortfeld für ${txt.label || `Text ${q.number}`}`}
                          assignedKey={assignedKey}
                          assignedLabel={assignedItem?.text ?? null}
                          isActiveSlot={dropState.activeSlotKey === q.id}
                          hasPendingOption={dropState.pendingOptionKey !== null}
                          pendingOptionHint={dropState.pendingOptionKey}
                          isEvaluated={evaluated}
                          isCorrect={isCorrect}
                          correctKey={q.correctKey}
                          correctLabel={correctItem?.text}
                          onDropOption={(optionKey) =>
                            setDropState((prev) => applyOptionDrop(prev, q.id, optionKey))
                          }
                          onClickSlot={() =>
                            setDropState((prev) => applySlotClick(prev, q.id))
                          }
                          onClearSlot={() =>
                            setDropState((prev) => clearSlotSelection(prev, q.id))
                          }
                        />

                        {txt.title && (
                          <h3 className="font-display text-base font-extrabold text-[#162647]">
                            {txt.title}
                          </h3>
                        )}

                        <p className="text-sm sm:text-[15px] text-slate-700 leading-relaxed whitespace-pre-line">
                          {evaluated && cardAnchors.length > 0 ? (
                            <EvidenceHighlightedText
                              text={txt.body}
                              anchors={cardAnchors}
                              activeAnchorId={activeAnchorId}
                              keyPrefix={`live-l1-${txt.id}`}
                            />
                          ) : (
                            txt.body
                          )}
                        </p>

                        {evaluated && fb && (
                          <EvidenceExplanationBox
                            feedback={fb}
                            isCorrect={isCorrect}
                            onShowInText={(anchorId) => jumpToEvidence(anchorId)}
                          />
                        )}
                      </article>
                    );
                  })}
                </div>

                {/* Right Sticky Column: Headings a–j */}
                <aside className="lg:col-span-5 lg:sticky lg:top-20 rounded-2xl border border-slate-200/90 bg-white p-4 sm:p-5 shadow-xs space-y-3">
                  <div className="flex items-baseline justify-between gap-2 border-b border-slate-100 pb-3">
                    <div>
                      <h3 className="font-display text-base font-extrabold text-[#162647]">
                        Überschriften (a–j)
                      </h3>
                      <p className="text-xs text-slate-500">
                        Ziehen oder antippen und links ablegen
                      </p>
                    </div>
                    <span className="font-mono text-xs font-bold text-slate-500 tabular-nums">
                      {Object.keys(dropState.assignments).length} / {payload.questions.length}
                    </span>
                  </div>

                  <div className="space-y-2">
                    {payload.referenceList.map((item) => {
                      const usedIds = getOptionUsageSlots(dropState.assignments, item.key);
                      const usedNumbers = usedIds
                        .map(
                          (qid) =>
                            payload.questions.find((q) => q.id === qid)?.number ?? qid
                        )
                        .join(', ');

                      return (
                        <DraggableBankOption
                          key={item.key}
                          optionKey={item.key}
                          label={item.text}
                          usedInLabel={usedNumbers ? `Text ${usedNumbers}` : null}
                          isPending={dropState.pendingOptionKey === item.key}
                          isEvaluated={evaluated}
                          onClick={() =>
                            setDropState((prev) => applyBankOptionClick(prev, item.key))
                          }
                        />
                      );
                    })}
                  </div>
                </aside>
              </div>

              {renderBottomActionBar()}
            </>
          )}

          {/* 1B) LESEN TEIL 3 — 2-COLUMN DRAG & DROP + TAP-TO-PLACE (SITUATIONS LEFT, ADS RIGHT) */}
          {payload.skill === 'lesen' && isLesen3DropMode && !isLesen1DropMode && (
            <>
              {(() => {
                const noticeItems = payload.texts.map((txt, idx) => ({
                  key: extractNoticeKey(txt.label, idx),
                  title: txt.title || txt.label,
                  body: txt.body,
                }));
                const hasXOption = payload.questions.some(
                  (q) =>
                    q.correctKey.toLowerCase() === 'x' ||
                    q.options.some((o) => o.key.toLowerCase() === 'x')
                );
                const labelByKey: Record<string, string> = {
                  x: 'Keine Anzeige passt (X)',
                  X: 'Keine Anzeige passt (X)',
                };
                for (const n of noticeItems) {
                  labelByKey[n.key.toLowerCase()] = n.title;
                  labelByKey[n.key.toUpperCase()] = n.title;
                }

                return (
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
                    {/* Left Column: Situations with top dashed DropZoneSlot */}
                    <div className="lg:col-span-7 space-y-4">
                      {payload.questions.map((q) => {
                        const assignedKey = dropState.assignments[q.id] ?? null;
                        const isCorrect =
                          Boolean(assignedKey) &&
                          assignedKey!.toLowerCase() === q.correctKey.toLowerCase();
                        const fb = feedbackByQId[q.id];

                        return (
                          <article
                            key={q.id}
                            data-testid={`live-exam-question-${q.number}`}
                            className={`rounded-2xl border border-slate-200/90 border-l-4 bg-white p-5 shadow-xs space-y-3 transition-colors ${
                              evaluated
                                ? isCorrect
                                  ? 'border-l-emerald-500'
                                  : 'border-l-rose-500'
                                : 'border-l-[#25509A]'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-xs font-extrabold uppercase tracking-wider text-[#1E3A6D]">
                                Situation {q.number}
                              </span>
                            </div>

                            <DropZoneSlot
                              slotKey={String(q.number)}
                              ariaLabel={`Antwortfeld für Situation ${q.number}`}
                              assignedKey={assignedKey}
                              assignedLabel={
                                assignedKey
                                  ? labelByKey[assignedKey] ?? assignedKey.toUpperCase()
                                  : null
                              }
                              isActiveSlot={dropState.activeSlotKey === q.id}
                              hasPendingOption={dropState.pendingOptionKey !== null}
                              pendingOptionHint={dropState.pendingOptionKey}
                              isEvaluated={evaluated}
                              isCorrect={isCorrect}
                              correctKey={q.correctKey}
                              correctLabel={labelByKey[q.correctKey]}
                              onDropOption={(optionKey) =>
                                setDropState((prev) =>
                                  applyOptionDrop(prev, q.id, optionKey, REPEATABLE_X_KEYS)
                                )
                              }
                              onClickSlot={() =>
                                setDropState((prev) =>
                                  applySlotClick(prev, q.id, REPEATABLE_X_KEYS)
                                )
                              }
                              onClearSlot={() =>
                                setDropState((prev) => clearSlotSelection(prev, q.id))
                              }
                            />

                            <p className="text-sm text-[#162647] font-semibold leading-relaxed">
                              {q.prompt}
                            </p>

                            {evaluated && fb && (
                              <EvidenceExplanationBox
                                feedback={fb}
                                isCorrect={isCorrect}
                              />
                            )}
                          </article>
                        );
                      })}
                    </div>

                    {/* Right Sticky Column: Classified Ads A–L + X */}
                    <aside className="lg:col-span-5 lg:sticky lg:top-20 lg:max-h-[calc(100vh-110px)] lg:overflow-y-auto rounded-2xl border border-slate-200/90 bg-white p-4 sm:p-5 shadow-xs space-y-3">
                      <div className="flex items-baseline justify-between gap-2 border-b border-slate-100 pb-3">
                        <div>
                          <h3 className="font-display text-base font-extrabold text-[#162647]">
                            Anzeigen ({noticeItems[0]?.key ?? 'A'}–
                            {noticeItems[noticeItems.length - 1]?.key ?? 'L'}
                            {hasXOption ? ' & X' : ''})
                          </h3>
                          <p className="text-xs text-slate-500">
                            Ziehen oder antippen und links ablegen
                          </p>
                        </div>
                        <span className="font-mono text-xs font-bold text-slate-500 tabular-nums">
                          {Object.keys(dropState.assignments).length} / {payload.questions.length}
                        </span>
                      </div>

                      <div className="space-y-2.5">
                        {noticeItems.map((ad) => {
                          const usedIds = getOptionUsageSlots(dropState.assignments, ad.key);
                          const usedNumbers = usedIds
                            .map(
                              (qid) =>
                                payload.questions.find((q) => q.id === qid)?.number ?? qid
                            )
                            .join(', ');
                          return (
                            <DraggableBankOption
                              key={ad.key}
                              optionKey={ad.key}
                              label={ad.title}
                              subContent={
                                <p className="whitespace-pre-line text-xs font-normal leading-relaxed opacity-85">
                                  {ad.body}
                                </p>
                              }
                              usedInLabel={usedNumbers ? `Sit. ${usedNumbers}` : null}
                              isPending={dropState.pendingOptionKey === ad.key}
                              isEvaluated={evaluated}
                              onClick={() =>
                                setDropState((prev) =>
                                  applyBankOptionClick(prev, ad.key, REPEATABLE_X_KEYS)
                                )
                              }
                            />
                          );
                        })}

                        {hasXOption && (() => {
                          const usedX = getOptionUsageSlots(dropState.assignments, 'X');
                          const usedNumbers = usedX
                            .map(
                              (qid) =>
                                payload.questions.find((q) => q.id === qid)?.number ?? qid
                            )
                            .join(', ');
                          return (
                            <DraggableBankOption
                              optionKey="X"
                              label="Keine Anzeige passt (X)"
                              subContent={
                                <p className="text-xs font-normal opacity-80">
                                  Kann mehrfach verwendet werden.
                                </p>
                              }
                              usedInLabel={usedNumbers ? `Sit. ${usedNumbers}` : null}
                              isPending={dropState.pendingOptionKey === 'X'}
                              isEvaluated={evaluated}
                              onClick={() =>
                                setDropState((prev) =>
                                  applyBankOptionClick(prev, 'X', REPEATABLE_X_KEYS)
                                )
                              }
                            />
                          );
                        })()}
                      </div>
                    </aside>
                  </div>
                );
              })()}

              {renderBottomActionBar()}
            </>
          )}

          {/* 1C) LESEN TEIL 2 (AND FALLBACK MC LESEN) */}
          {payload.skill === 'lesen' && !isLesen1DropMode && !isLesen3DropMode && (
            <>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
                <div className="lg:col-span-7 space-y-4">
                  {payload.texts.map((txt) => (
                    <article
                      key={txt.id}
                      className="rounded-2xl border border-slate-200/90 border-l-4 border-l-[#25509A] bg-white p-5 sm:p-6 shadow-xs space-y-2.5"
                    >
                      <span className="text-xs font-extrabold text-[#1E3A6D]">
                        {txt.label}
                      </span>
                      <h3 className="font-display text-base sm:text-lg font-extrabold text-[#162647]">
                        {txt.title}
                      </h3>
                      <p className="text-sm sm:text-[15px] text-slate-700 leading-relaxed whitespace-pre-line">
                        {evaluated && evidenceAnchors.length > 0 ? (
                          <EvidenceHighlightedText
                            text={txt.body}
                            anchors={evidenceAnchors}
                            activeAnchorId={activeAnchorId}
                            keyPrefix={`live-l2-${txt.id}`}
                          />
                        ) : (
                          txt.body
                        )}
                      </p>
                    </article>
                  ))}
                </div>

                <div className="lg:col-span-5">
                  {renderMultipleChoiceQuestions(payload.questions)}
                </div>
              </div>

              {renderBottomActionBar()}
            </>
          )}

          {/* 2A) SPRACHBAUSTEINE TEIL 2 — 2-COLUMN DRAG & DROP + TAP-TO-PLACE */}
          {payload.skill === 'sprachbausteine' && isSb2DropMode && payload.wordBank && (
            <>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
                <div className="lg:col-span-7 space-y-4">
                  <article className="rounded-2xl border border-slate-200/90 border-l-4 border-l-[#25509A] bg-white p-5 sm:p-6 shadow-xs space-y-3">
                    <h3 className="font-display text-base sm:text-lg font-extrabold text-[#162647]">
                      {payload.textTitle}
                    </h3>
                    <div className="text-sm sm:text-[15px] text-slate-800 leading-loose whitespace-pre-line">
                      {evaluated && evidenceAnchors.length > 0 ? (
                        <EvidenceHighlightedText
                          text={payload.clozeText}
                          anchors={evidenceAnchors}
                          activeAnchorId={activeAnchorId}
                          keyPrefix="live-sb2-text"
                        />
                      ) : (
                        payload.clozeText
                      )}
                    </div>
                  </article>

                  <div className="space-y-3">
                    {payload.questions.map((q) => {
                      const assignedKey = dropState.assignments[q.id] ?? null;
                      const assignedWord = assignedKey
                        ? payload.wordBank!.find(
                            (w) => w.key.toLowerCase() === assignedKey.toLowerCase()
                          )?.word
                        : null;
                      const correctWord = payload.wordBank!.find(
                        (w) => w.key.toLowerCase() === q.correctKey.toLowerCase()
                      )?.word;
                      const isCorrect =
                        Boolean(assignedKey) &&
                        assignedKey!.toLowerCase() === q.correctKey.toLowerCase();
                      const fb = feedbackByQId[q.id];

                      return (
                        <div
                          key={q.id}
                          data-testid={`live-exam-question-${q.number}`}
                          className={`rounded-2xl border border-slate-200/90 border-l-4 bg-white p-4 shadow-xs space-y-2.5 transition-colors ${
                            evaluated
                              ? isCorrect
                                ? 'border-l-emerald-500'
                                : 'border-l-rose-500'
                              : 'border-l-[#25509A]'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-extrabold text-[#1E3A6D]">
                              Lücke {q.number}
                            </span>
                            <span className="text-xs text-slate-500 truncate">
                              {q.prompt}
                            </span>
                          </div>

                          <DropZoneSlot
                            slotKey={String(q.number)}
                            ariaLabel={`Antwortfeld für Lücke ${q.number}`}
                            assignedKey={assignedKey}
                            assignedLabel={assignedWord ?? null}
                            isActiveSlot={dropState.activeSlotKey === q.id}
                            hasPendingOption={dropState.pendingOptionKey !== null}
                            pendingOptionHint={dropState.pendingOptionKey}
                            isEvaluated={evaluated}
                            isCorrect={isCorrect}
                            correctKey={q.correctKey}
                            correctLabel={correctWord}
                            compact
                            onDropOption={(optionKey) =>
                              setDropState((prev) => applyOptionDrop(prev, q.id, optionKey))
                            }
                            onClickSlot={() =>
                              setDropState((prev) => applySlotClick(prev, q.id))
                            }
                            onClearSlot={() =>
                              setDropState((prev) => clearSlotSelection(prev, q.id))
                            }
                          />

                          {evaluated && fb && (
                            <EvidenceExplanationBox
                              feedback={fb}
                              isCorrect={isCorrect}
                              onShowInText={(anchorId) => jumpToEvidence(anchorId)}
                            />
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Right Sticky Word Bank */}
                <aside className="lg:col-span-5 lg:sticky lg:top-20 rounded-2xl border border-slate-200/90 bg-white p-4 sm:p-5 shadow-xs space-y-3">
                  <div className="flex items-baseline justify-between gap-2 border-b border-slate-100 pb-3">
                    <div>
                      <h3 className="font-display text-base font-extrabold text-[#162647]">
                        Wortbox (Auswahlwörter)
                      </h3>
                      <p className="text-xs text-slate-500">
                        Ziehen oder antippen und links ablegen
                      </p>
                    </div>
                    <span className="font-mono text-xs font-bold text-slate-500 tabular-nums">
                      {Object.keys(dropState.assignments).length} / {payload.questions.length}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2">
                    {payload.wordBank.map((wb) => {
                      const usedIds = getOptionUsageSlots(dropState.assignments, wb.key);
                      const usedNumbers = usedIds
                        .map(
                          (qid) =>
                            payload.questions.find((q) => q.id === qid)?.number ?? qid
                        )
                        .join(', ');
                      return (
                        <DraggableBankOption
                          key={wb.key}
                          optionKey={wb.key}
                          label={wb.word}
                          usedInLabel={usedNumbers ? `Lücke ${usedNumbers}` : null}
                          isPending={dropState.pendingOptionKey === wb.key}
                          isEvaluated={evaluated}
                          compact
                          onClick={() =>
                            setDropState((prev) => applyBankOptionClick(prev, wb.key))
                          }
                        />
                      );
                    })}
                  </div>
                </aside>
              </div>

              {renderBottomActionBar()}
            </>
          )}

          {/* 2B) SPRACHBAUSTEINE TEIL 1 — MC SPLIT-SCREEN */}
          {payload.skill === 'sprachbausteine' && !isSb2DropMode && (
            <>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
                <div className="lg:col-span-7 space-y-4">
                  <article className="rounded-2xl border border-slate-200/90 border-l-4 border-l-[#25509A] bg-white p-5 sm:p-6 shadow-xs space-y-3 lg:sticky lg:top-20">
                    <h3 className="font-display text-base sm:text-lg font-extrabold text-[#162647]">
                      {payload.textTitle}
                    </h3>
                    <div className="text-sm sm:text-[15px] text-slate-800 leading-loose whitespace-pre-line">
                      {evaluated && evidenceAnchors.length > 0 ? (
                        <EvidenceHighlightedText
                          text={payload.clozeText}
                          anchors={evidenceAnchors}
                          activeAnchorId={activeAnchorId}
                          keyPrefix="live-sb1-text"
                        />
                      ) : (
                        payload.clozeText
                      )}
                    </div>
                  </article>
                </div>

                <div className="lg:col-span-5">
                  {renderMultipleChoiceQuestions(payload.questions)}
                </div>
              </div>

              {renderBottomActionBar()}
            </>
          )}

          {/* 3) HÖREN (AUDIO PLAYER + COLLAPSIBLE TRANSCRIPT + QUESTIONS) */}
          {payload.skill === 'hoeren' && (
            <>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
                <div className="lg:col-span-5 space-y-4 lg:sticky lg:top-20">
                  <div className="rounded-2xl border border-slate-200/90 border-l-4 border-l-[#25509A] bg-white p-5 shadow-xs space-y-4">
                    <div className="space-y-1">
                      <span className="text-xs font-extrabold text-[#C81E1E]">
                        Audio-Beitrag · {payload.partTitleDe}
                      </span>
                      <p className="text-xs sm:text-sm font-semibold text-[#162647]">
                        {payload.audioContextDe}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        data-testid="live-hoeren-play-btn"
                        onClick={() =>
                          isSpeaking ? stopAudio() : playLines(payload.transcript)
                        }
                        className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl bg-[#C81E1E] hover:bg-[#AE1919] px-4 py-2 text-xs sm:text-sm font-extrabold text-white cursor-pointer"
                      >
                        {isSpeaking ? (
                          <>
                            <Square className="h-4 w-4 fill-current" aria-hidden="true" />
                            <span>Audio stoppen</span>
                          </>
                        ) : (
                          <>
                            <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                            <span>Hörtext abspielen</span>
                          </>
                        )}
                      </button>

                      <div className="inline-flex rounded-xl border border-slate-200 bg-[#F8FAFC] p-1">
                        {([0.85, 1.0] as const).map((rate) => (
                          <button
                            key={rate}
                            type="button"
                            onClick={() => setAudioRate(rate)}
                            className={`h-8 px-2.5 rounded-lg text-xs font-extrabold cursor-pointer ${
                              audioRate === rate
                                ? 'bg-[#162647] text-white'
                                : 'text-[#162647]'
                            }`}
                          >
                            {rate === 0.85 ? '0.85x' : '1.0x'}
                          </button>
                        ))}
                      </div>
                    </div>

                    {isSpeaking && activeLineIdx >= 0 && (
                      <p className="text-xs font-bold text-emerald-700 tabular-nums">
                        Spielt Abschnitt {activeLineIdx + 1} von {payload.transcript.length} …
                      </p>
                    )}

                    {/* COLLAPSIBLE TRANSCRIPT */}
                    <div className="border-t border-slate-100 pt-3 space-y-2.5">
                      <button
                        type="button"
                        data-testid="live-hoeren-transcript-toggle"
                        onClick={() => setTranscriptOpen((o) => !o)}
                        className="w-full inline-flex items-center justify-between rounded-xl border border-slate-200 bg-[#F8FAFC] hover:bg-slate-100 px-3.5 py-2.5 text-xs font-extrabold text-[#162647] cursor-pointer"
                      >
                        <span>
                          {transcriptOpen
                            ? 'Transkript ausblenden'
                            : evaluated
                              ? 'Transkript zum Nachlesen anzeigen'
                              : 'Transkript einblenden (Lernhilfe)'}
                        </span>
                        {transcriptOpen ? (
                          <ChevronUp className="h-4 w-4" aria-hidden="true" />
                        ) : (
                          <ChevronDown className="h-4 w-4" aria-hidden="true" />
                        )}
                      </button>

                      {transcriptOpen && (
                        <div className="space-y-2.5 max-h-[420px] overflow-y-auto pr-1">
                          {payload.transcript.map((line, idx) => (
                            <div
                              key={idx}
                              className={`rounded-xl border p-3 text-xs sm:text-sm leading-relaxed ${
                                activeLineIdx === idx
                                  ? 'border-[#C81E1E] bg-[#FEF2F2]'
                                  : 'border-slate-200/80 bg-[#F8FAFC]'
                              }`}
                            >
                              <span className="font-extrabold text-[#162647] mr-1.5">
                                {line.speaker}:
                              </span>
                              <span className="text-slate-700">
                                {evaluated && evidenceAnchors.length > 0 ? (
                                  <EvidenceHighlightedText
                                    text={line.text}
                                    anchors={evidenceAnchors}
                                    activeAnchorId={activeAnchorId}
                                    keyPrefix={`live-h-${idx}`}
                                  />
                                ) : (
                                  line.text
                                )}
                              </span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-7">
                  {renderMultipleChoiceQuestions(payload.questions)}
                </div>
              </div>

              {renderBottomActionBar()}
            </>
          )}

          {/* 4) SCHREIBEN */}
          {payload.skill === 'schreiben' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
              <div className="lg:col-span-5 space-y-4">
                <div className="rounded-2xl border border-slate-200/90 border-l-4 border-l-[#25509A] bg-white p-5 shadow-xs space-y-3">
                  <div className="flex items-center justify-between gap-2 text-xs font-extrabold">
                    <span className="text-[#C81E1E]">{payload.taskType}</span>
                    <span className="text-slate-500">
                      Stil: {payload.register} · mind. {payload.minWords} Wörter
                    </span>
                  </div>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    {payload.situationDe}
                  </p>
                  {payload.situationAr && (
                    <p
                      dir="rtl"
                      className="text-xs font-semibold text-[#92400E] leading-relaxed text-right"
                    >
                      {payload.situationAr}
                    </p>
                  )}

                  <div className="pt-2 border-t border-slate-100 space-y-2">
                    <h3 className="text-xs font-extrabold text-[#162647]">
                      Leitpunkte-Checkliste (abhaken beim Schreiben):
                    </h3>
                    {payload.contentPoints.map((pt, idx) => {
                      const done = checkedPoints.includes(idx);
                      return (
                        <button
                          key={idx}
                          type="button"
                          onClick={() =>
                            setCheckedPoints((prev) =>
                              prev.includes(idx)
                                ? prev.filter((x) => x !== idx)
                                : [...prev, idx]
                            )
                          }
                          className={`w-full flex items-start gap-2.5 rounded-xl border px-3 py-2 text-left text-xs font-semibold transition-colors cursor-pointer ${
                            done
                              ? 'border-emerald-300 bg-[#ECFDF5] text-emerald-900'
                              : 'border-slate-200 bg-[#F8FAFC] text-[#162647]'
                          }`}
                        >
                          <span
                            className={`mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                              done
                                ? 'bg-emerald-600 border-emerald-600 text-white'
                                : 'bg-white border-slate-300'
                            }`}
                          >
                            {done && <Check className="h-3 w-3" aria-hidden="true" />}
                          </span>
                          <span>{pt}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* REDEMITTEL */}
                {payload.redemittel.length > 0 && (
                  <div className="rounded-2xl border border-slate-200/90 border-l-4 border-l-[#25509A] bg-white p-5 shadow-xs space-y-3">
                    <h3 className="font-display text-sm font-extrabold text-[#162647]">
                      Passende Redemittel
                    </h3>
                    {payload.redemittel.map((grp, idx) => (
                      <div key={idx} className="space-y-1">
                        <p className="text-xs font-extrabold text-[#C81E1E]">
                          {grp.category}
                        </p>
                        <ul className="space-y-1 text-xs text-slate-700">
                          {grp.phrases.map((ph, pIdx) => (
                            <li key={pIdx}>• {ph}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="lg:col-span-7 space-y-4">
                <div className="rounded-2xl border border-slate-200/90 border-l-4 border-l-[#25509A] bg-white p-5 shadow-xs space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-1">
                      {UMLAUTS.map((ch) => (
                        <button
                          key={ch}
                          type="button"
                          onClick={() => setWritingDraft((prev) => `${prev}${ch}`)}
                          className="h-8 w-8 rounded-lg border border-slate-200 bg-[#F8FAFC] hover:bg-slate-100 text-xs font-extrabold text-[#162647] cursor-pointer"
                        >
                          {ch}
                        </button>
                      ))}
                    </div>
                    <span
                      className={`text-xs font-extrabold tabular-nums ${
                        wordCount >= payload.minWords
                          ? 'text-emerald-700'
                          : 'text-slate-500'
                      }`}
                    >
                      {wordCount} / {payload.minWords} Wörter
                    </span>
                  </div>

                  <textarea
                    rows={12}
                    value={writingDraft}
                    onChange={(e) => setWritingDraft(e.target.value)}
                    placeholder="Schreibe hier deinen Prüfungstext..."
                    className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 text-sm text-[#162647] leading-relaxed focus:outline-none focus:ring-2 focus:ring-[#162647]"
                  />

                  <button
                    type="button"
                    data-testid="live-schreiben-model-toggle"
                    onClick={() => setShowModelSolution((s) => !s)}
                    className="inline-flex h-10 items-center gap-2 rounded-xl bg-[#162647] hover:bg-[#1E335C] px-4 text-xs font-extrabold text-white cursor-pointer"
                  >
                    <span>
                      {showModelSolution
                        ? 'Musterlösung ausblenden'
                        : 'Musterlösung anzeigen & vergleichen'}
                    </span>
                  </button>

                  {showModelSolution && (
                    <div className="rounded-xl border border-emerald-200 bg-[#ECFDF5]/60 p-4 space-y-2">
                      <p className="text-xs font-extrabold text-emerald-800">
                        Musterlösung ({payload.level})
                      </p>
                      <div className="whitespace-pre-line text-sm text-[#162647] leading-relaxed">
                        {payload.modelSolution}
                      </div>
                      {payload.modelSolutionNotesDe && (
                        <p className="text-xs text-slate-600 pt-2 border-t border-emerald-200/70">
                          {payload.modelSolutionNotesDe}
                        </p>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* 5) SPRECHEN */}
          {payload.skill === 'sprechen' && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                {payload.parts.map((part, idx) => (
                  <button
                    key={part.partNumber}
                    type="button"
                    onClick={() => setActiveSpeakingPart(idx)}
                    className={`h-10 rounded-xl px-4 text-xs font-extrabold transition-colors cursor-pointer ${
                      activeSpeakingPart === idx
                        ? 'bg-[#162647] text-white'
                        : 'bg-white border border-slate-200 text-[#162647] hover:bg-slate-50'
                    }`}
                  >
                    Teil {part.partNumber}: {part.title}
                  </button>
                ))}
              </div>

              {payload.parts[activeSpeakingPart] && (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
                  <div className="lg:col-span-6 space-y-4">
                    <div className="rounded-2xl border border-slate-200/90 border-l-4 border-l-[#25509A] bg-white p-5 shadow-xs space-y-3">
                      <h3 className="font-display text-base sm:text-lg font-extrabold text-[#162647]">
                        {payload.parts[activeSpeakingPart].title}
                      </h3>
                      <p className="text-sm text-slate-700 leading-relaxed">
                        {payload.parts[activeSpeakingPart].taskDescriptionDe}
                      </p>
                      <p
                        dir="rtl"
                        className="text-xs font-semibold text-[#92400E] text-right"
                      >
                        {payload.parts[activeSpeakingPart].taskDescriptionAr}
                      </p>

                      <div className="pt-2 border-t border-slate-100 space-y-1.5">
                        <p className="text-xs font-extrabold text-[#162647]">
                          Leitfragen für das Gespräch:
                        </p>
                        <ul className="space-y-1 text-xs sm:text-sm text-slate-700">
                          {payload.parts[activeSpeakingPart].guidingQuestions.map(
                            (gq, idx) => (
                              <li key={idx}>• {gq}</li>
                            )
                          )}
                        </ul>
                      </div>
                    </div>

                    <div className="rounded-2xl border border-slate-200/90 border-l-4 border-l-[#25509A] bg-white p-5 shadow-xs space-y-2.5">
                      <h4 className="font-display text-sm font-extrabold text-[#162647]">
                        Redemittel (Deutsch &amp; Arabisch)
                      </h4>
                      <div className="space-y-2">
                        {payload.parts[activeSpeakingPart].redemittel.map((rm, idx) => (
                          <div
                            key={idx}
                            className="rounded-xl border border-slate-200/80 bg-[#F8FAFC] p-3 space-y-1"
                          >
                            <p className="text-xs sm:text-sm font-bold text-[#162647]">
                              {rm.de}
                            </p>
                            <p dir="rtl" className="text-xs font-semibold text-[#92400E] text-right">
                              {rm.ar}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="lg:col-span-6 rounded-2xl border border-slate-200/90 border-l-4 border-l-[#25509A] bg-white p-5 shadow-xs space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="font-display text-sm sm:text-base font-extrabold text-[#162647]">
                        Musterdialog / Musterbeitrag
                      </h4>
                      <button
                        type="button"
                        onClick={() =>
                          isSpeaking
                            ? stopAudio()
                            : playLines(payload.parts[activeSpeakingPart].sampleDialogue)
                        }
                        className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-[#162647] hover:bg-[#1E335C] px-3 text-xs font-extrabold text-white cursor-pointer"
                      >
                        {isSpeaking ? (
                          <>
                            <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Stopp</span>
                          </>
                        ) : (
                          <>
                            <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Dialog anhören</span>
                          </>
                        )}
                      </button>
                    </div>
                    <div className="space-y-2.5">
                      {payload.parts[activeSpeakingPart].sampleDialogue.map(
                        (turn, idx) => (
                          <div
                            key={idx}
                            className="rounded-xl border border-slate-200/80 bg-[#F8FAFC] p-3.5 text-xs sm:text-sm leading-relaxed"
                          >
                            <span className="font-extrabold text-[#C81E1E] mr-1.5">
                              {turn.speaker}:
                            </span>
                            <span className="text-[#162647]">{turn.text}</span>
                          </div>
                        )
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </section>
  );
}
