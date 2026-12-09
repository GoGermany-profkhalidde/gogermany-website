import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  Eye,
  EyeOff,
  Headphones,
  Highlighter,
  Lock,
  Pause,
  Play,
  Square,
  Trash2,
} from 'lucide-react';
import type {
  B2TelcSpezialEvalResult,
  B2TelcSpezialHeadingKey,
  B2TelcSpezialLesen3Key,
  B2TelcSpezialMcKey,
  B2TelcSpezialSb2WordKey,
  B2TelcSpezialSet,
} from '../../types/b2TelcSpezial';
import {
  B2_TELC_SPEZIAL_HEADING_KEYS,
  B2_TELC_SPEZIAL_MC_KEYS,
  B2_TELC_SPEZIAL_SB2_KEYS,
  buildNumberedParagraphs,
  evaluateB2TelcSpezialSet,
  formatPointsGerman,
  formatSpezialCountdown,
  getB2TelcSpezialPartMeta,
  isB2TelcSpezialSetUnlocked,
  toggleHighlightedWord,
} from '../../utils/b2TelcSpezialLogic';
import {
  clearSlotAssignment,
  findSlotsUsingOption,
  handleBankOptionClick,
  handleDropOnSlot,
  handleSlotClick,
  type DropAssignmentState,
} from '../../utils/interactiveDropLogic';
import {
  isGermanSpeechSupported,
  speakGermanText,
  stopGermanSpeech,
} from '../learningCenter/LearningCenterSpeech';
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
  DraggableBankOption,
  DropZoneSlot,
  ExerciseBottomActions,
  ExerciseHeaderBanner,
} from '../shared/UnifiedExerciseFrame';

export interface B2TelcSpezialRunnerProps {
  examSet: B2TelcSpezialSet;
  hasFullAccess: boolean;
  isAdmin?: boolean;
  nextSet: B2TelcSpezialSet | null;
  onBack: () => void;
  onBackToHome?: () => void;
  onOpenNextSet: (target: B2TelcSpezialSet) => void;
  onEvaluated: (result: B2TelcSpezialEvalResult) => void;
  hideBackButton?: boolean;
  nextButtonLabel?: string;
  nextButtonUnlockedOverride?: boolean;
}

type FontScale = 'sm' | 'md' | 'lg';
type MobilePane = 'left' | 'right';

export function B2TelcSpezialRunner({
  examSet,
  hasFullAccess,
  isAdmin = false,
  nextSet,
  onBack,
  onBackToHome,
  onOpenNextSet,
  onEvaluated,
  hideBackButton = false,
  nextButtonLabel,
  nextButtonUnlockedOverride,
}: B2TelcSpezialRunnerProps) {
  const partMeta = getB2TelcSpezialPartMeta(examSet.part);
  const [answers, setAnswers] = useState<Record<number, string | boolean | undefined>>({});
  const [evalResult, setEvalResult] = useState<B2TelcSpezialEvalResult | null>(null);
  const [secondsLeft, setSecondsLeft] = useState<number>(examSet.durationMinutes * 60);
  const [timerRunning, setTimerRunning] = useState<boolean>(true);
  const [highlightMode, setHighlightMode] = useState<boolean>(true);
  const [highlightedWords, setHighlightedWords] = useState<string[]>([]);
  const [fontScale, setFontScale] = useState<FontScale>('md');
  const [mobilePane, setMobilePane] = useState<MobilePane>('left');

  // Interactive drag-drop & tap-to-place focus state (used for lesen-1, lesen-3, sprachbausteine-2)
  const [activeSlotKey, setActiveSlotKey] = useState<string | null>(null);
  const [pendingOptionKey, setPendingOptionKey] = useState<string | null>(null);

  // Sprachbausteine active gap highlight
  const [activeGapNumber, setActiveGapNumber] = useState<number>(() =>
    examSet.part === 'sprachbausteine-1'
      ? 21
      : examSet.part === 'sprachbausteine-2'
        ? 31
        : 0
  );

  // Hören audio player state
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);
  const [audioRate, setAudioRate] = useState<0.85 | 1>(1);
  const [showTranscript, setShowTranscript] = useState<boolean>(false);
  const speechSupported = isGermanSpeechSupported();
  const { activeAnchorId, jumpToEvidence, clearFlash } = useEvidenceScrollFlash();

  const isDragMatchingPart =
    examSet.part === 'lesen-1' ||
    examSet.part === 'lesen-3' ||
    examSet.part === 'sprachbausteine-2';

  const duplicateAllowedKeys = useMemo(
    () => (examSet.part === 'lesen-3' ? ['x'] : []),
    [examSet.part]
  );

  // Reset cleanly whenever set changes
  useEffect(() => {
    stopGermanSpeech();
    clearFlash();
    setAnswers({});
    setEvalResult(null);
    setActiveSlotKey(null);
    setPendingOptionKey(null);
    setSecondsLeft(examSet.durationMinutes * 60);
    setTimerRunning(true);
    setHighlightedWords([]);
    setMobilePane('left');
    setIsSpeaking(false);
    setAudioRate(1);
    setShowTranscript(false);
    setActiveGapNumber(
      examSet.part === 'sprachbausteine-1'
        ? 21
        : examSet.part === 'sprachbausteine-2'
          ? 31
          : 0
    );
  }, [examSet.id, examSet.durationMinutes, examSet.part, clearFlash]);

  // Stop speech cleanly on unmount
  useEffect(() => {
    return () => {
      stopGermanSpeech();
    };
  }, []);

  // Countdown tick
  useEffect(() => {
    if (!timerRunning || evalResult !== null) return;
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [timerRunning, evalResult]);

  // Convert numeric answers map <-> string-keyed DropAssignmentState for pure engine
  const stringAnswers = useMemo(() => {
    const out: Record<string, string> = {};
    for (const [k, v] of Object.entries(answers)) {
      if (typeof v === 'string' && v.length > 0) {
        out[k] = v;
      }
    }
    return out;
  }, [answers]);

  const applyDropState = (nextState: DropAssignmentState<string, string>) => {
    const numericNext: Record<number, string | boolean | undefined> = {};
    for (const [k, v] of Object.entries(nextState.answers)) {
      numericNext[Number(k)] = v;
    }
    setAnswers(numericNext);
    setActiveSlotKey(nextState.activeSlotKey);
    setPendingOptionKey(nextState.pendingOptionKey);
    if (nextState.activeSlotKey && examSet.part === 'sprachbausteine-2') {
      setActiveGapNumber(Number(nextState.activeSlotKey));
    }
  };

  const handleDropSlot = (slotKey: string, optionKey: string) => {
    if (evalResult) return;
    const next = handleDropOnSlot(
      { answers: stringAnswers, activeSlotKey, pendingOptionKey },
      slotKey,
      optionKey,
      { allowDuplicateOptionKeys: duplicateAllowedKeys }
    );
    applyDropState(next);
  };

  const handleClickSlot = (slotKey: string) => {
    if (evalResult) return;
    const next = handleSlotClick(
      { answers: stringAnswers, activeSlotKey, pendingOptionKey },
      slotKey,
      { allowDuplicateOptionKeys: duplicateAllowedKeys }
    );
    applyDropState(next);
  };

  const handleClearSlot = (slotKey: string) => {
    if (evalResult) return;
    const nextAnswers = clearSlotAssignment(stringAnswers, slotKey);
    applyDropState({
      answers: nextAnswers,
      activeSlotKey: activeSlotKey === slotKey ? null : activeSlotKey,
      pendingOptionKey,
    });
  };

  const handleClickBankOption = (optionKey: string) => {
    if (evalResult) return;
    const next = handleBankOptionClick(
      { answers: stringAnswers, activeSlotKey, pendingOptionKey },
      optionKey,
      { allowDuplicateOptionKeys: duplicateAllowedKeys }
    );
    applyDropState(next);
    // On mobile, if user selected an option without a focused slot, gently guide to left cards
    if (next.pendingOptionKey !== null) {
      setMobilePane('left');
    }
  };

  const totalQuestions = useMemo(() => {
    switch (examSet.part) {
      case 'lesen-1':
        return examSet.texts.length;
      case 'lesen-2':
        return examSet.questions.length;
      case 'lesen-3':
        return examSet.situations.length;
      case 'sprachbausteine-1':
      case 'sprachbausteine-2':
        return examSet.gaps.length;
      case 'hoeren':
        return examSet.items.length;
    }
  }, [examSet]);

  const answeredCount = useMemo(
    () =>
      Object.values(answers).filter(
        (v) => v !== undefined && v !== ''
      ).length,
    [answers]
  );

  const textSizeClass =
    fontScale === 'sm'
      ? 'text-[14px] leading-relaxed'
      : fontScale === 'lg'
        ? 'text-[18px] leading-relaxed'
        : 'text-[15.5px] leading-[1.7]';

  const handleWordToggle = (wordKey: string) => {
    if (!highlightMode) return;
    setHighlightedWords((prev) => toggleHighlightedWord(prev, wordKey));
  };

  const renderHighlightableText = (text: string, prefixKey: string) => {
    const tokens = text.split(/(\s+)/);
    return tokens.map((token, idx) => {
      if (!token.trim()) return <span key={idx}>{token}</span>;
      const wordKey = `${prefixKey}-w${idx}`;
      const isMarked = highlightedWords.includes(wordKey);
      return (
        <button
          key={idx}
          type="button"
          data-word-highlighted={isMarked ? 'true' : 'false'}
          onClick={() => handleWordToggle(wordKey)}
          className={`inline rounded px-0.5 -mx-0.5 text-left transition-colors ${
            highlightMode ? 'cursor-pointer hover:bg-amber-100/90' : 'cursor-default'
          } ${isMarked ? 'bg-[#FDE68A] text-[#0B1426] font-semibold' : ''}`}
        >
          {token}
        </button>
      );
    });
  };

  const renderGapParagraph = (paragraph: string, paraIdx: number) => {
    const segments = paragraph.split(/(\[\d+\])/g);
    const seenGapOccurrences = new Map<number, number>();
    const pickPairedPart = (raw: string, occurrenceIdx: number) => {
      if (!raw.includes('...')) return raw;
      const parts = raw
        .split(/\s*\.\.\.\s*/)
        .map((p) => p.trim())
        .filter(Boolean);
      return parts[occurrenceIdx] ?? raw;
    };

    return segments.map((segment, segIdx) => {
      const gapMatch = segment.match(/^\[(\d+)\]$/);
      if (gapMatch) {
        const gapNum = Number(gapMatch[1]);
        const gapKey = String(gapNum);
        const occurrenceIdx = seenGapOccurrences.get(gapNum) ?? 0;
        seenGapOccurrences.set(gapNum, occurrenceIdx + 1);
        const isFirstOccurrence = occurrenceIdx === 0;
        const chosen = answers[gapNum] as string | undefined;
        let displayWord = `[${gapNum}]`;
        let stateClass =
          activeGapNumber === gapNum || activeSlotKey === gapKey
            ? 'border-[#25509A] bg-blue-50 text-[#1E3A6D] ring-2 ring-[#25509A]/25'
            : chosen
              ? 'border-[#1E3A6D] bg-[#1E3A6D] text-white'
              : pendingOptionKey && examSet.part === 'sprachbausteine-2'
                ? 'border-dashed border-amber-500 bg-amber-50 text-amber-950'
                : 'border-dashed border-slate-400 bg-slate-50 text-[#0B1426] hover:border-[#25509A]';

        if (examSet.part === 'sprachbausteine-1' && chosen) {
          const gapObj = examSet.gaps.find((g) => g.gapNumber === gapNum);
          if (gapObj) {
            const word = pickPairedPart(
              gapObj.options[chosen as B2TelcSpezialMcKey],
              occurrenceIdx
            );
            displayWord = `${gapNum}: ${word}`;
          }
        } else if (examSet.part === 'sprachbausteine-2' && chosen) {
          displayWord = `${gapNum}: ${examSet.wordBank[chosen as B2TelcSpezialSb2WordKey]}`;
        }

        if (evalResult) {
          const ev = evalResult.items.find((i) => i.key === gapKey);
          const correctWord =
            examSet.part === 'sprachbausteine-1'
              ? (() => {
                  const g = examSet.gaps.find((x) => x.gapNumber === gapNum);
                  return g ? pickPairedPart(g.options[g.solution], occurrenceIdx) : '';
                })()
              : examSet.part === 'sprachbausteine-2'
                ? (() => {
                    const g = examSet.gaps.find((x) => x.gapNumber === gapNum);
                    return g ? examSet.wordBank[g.solution] : '';
                  })()
                : '';
          if (correctWord) {
            displayWord = ev?.isCorrect
              ? correctWord
              : `${chosen ? `${displayWord} → ` : ''}${correctWord}`;
          }
          const gapAnchorId =
            examSet.part === 'sprachbausteine-1'
              ? `spezial-sb1-task-${gapNum}`
              : `spezial-sb2-task-${gapNum}`;
          const isFlashing = activeAnchorId === gapAnchorId;

          stateClass = isFlashing
            ? 'border-amber-500 bg-amber-200 text-[#0B1426] ring-2 ring-amber-500 shadow-[0_0_0_3px_rgba(245,158,11,0.28)]'
            : ev?.isCorrect
              ? 'border-emerald-500 bg-emerald-100 text-emerald-950'
              : 'border-rose-400 bg-rose-100 text-rose-950';

          return (
            <button
              key={segIdx}
              id={isFirstOccurrence ? gapAnchorId : undefined}
              data-testid={
                isFirstOccurrence
                  ? `evidence-mark-${gapNum}`
                  : `evidence-mark-${gapNum}-part-${occurrenceIdx + 1}`
              }
              data-evidence-active={isFlashing ? 'true' : 'false'}
              type="button"
              onClick={() => setActiveGapNumber(gapNum)}
              className={`mx-1 inline-flex items-center gap-1 rounded-lg border px-2 py-0.5 text-xs sm:text-sm font-extrabold tabular-nums transition-all cursor-pointer align-baseline scroll-mt-24 ${stateClass}`}
            >
              <span
                className={`inline-flex items-center rounded-full px-1.5 py-0.5 text-[10px] font-black ${
                  isFlashing
                    ? 'bg-[#C81E1E] text-white'
                    : ev?.isCorrect
                      ? 'bg-emerald-700 text-white'
                      : 'bg-rose-700 text-white'
                }`}
              >
                [Aufgabe {gapNum}]
              </span>
              <span>{displayWord}</span>
            </button>
          );
        }

        return (
          <button
            key={segIdx}
            type="button"
            onDragOver={(e) => {
              if (examSet.part === 'sprachbausteine-2' && !evalResult) {
                e.preventDefault();
              }
            }}
            onDrop={(e) => {
              if (examSet.part === 'sprachbausteine-2' && !evalResult) {
                e.preventDefault();
                const dropped = e.dataTransfer.getData('text/plain');
                if (dropped) handleDropSlot(gapKey, dropped.trim());
              }
            }}
            onClick={() => {
              setActiveGapNumber(gapNum);
              if (examSet.part === 'sprachbausteine-2') {
                handleClickSlot(gapKey);
              }
            }}
            className={`mx-1 inline-flex items-center rounded-lg border-2 px-2 py-0.5 text-xs sm:text-sm font-extrabold tabular-nums transition-all cursor-pointer align-baseline ${stateClass}`}
          >
            {displayWord}
          </button>
        );
      }
      return (
        <span key={segIdx}>
          {renderHighlightableText(segment, `sb-p${paraIdx}-s${segIdx}`)}
        </span>
      );
    });
  };

  const handlePlayHoerenAudio = (rateOverride?: 0.85 | 1) => {
    if (examSet.part !== 'hoeren') return;
    const rateToUse = rateOverride ?? audioRate;
    const fullScript = examSet.transcriptParagraphs.join(' ');
    speakGermanText(fullScript, {
      rate: rateToUse,
      onStart: () => setIsSpeaking(true),
      onEnd: () => setIsSpeaking(false),
    });
  };

  const handleStopHoerenAudio = () => {
    stopGermanSpeech();
    setIsSpeaking(false);
  };

  const handleEvaluate = () => {
    const result = evaluateB2TelcSpezialSet(examSet, answers);
    setEvalResult(result);
    setActiveSlotKey(null);
    setPendingOptionKey(null);
    setTimerRunning(false);
    if (examSet.part === 'hoeren') {
      setShowTranscript(true);
    }
    onEvaluated(result);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReset = () => {
    stopGermanSpeech();
    clearFlash();
    setIsSpeaking(false);
    setAnswers({});
    setEvalResult(null);
    setActiveSlotKey(null);
    setPendingOptionKey(null);
    setShowTranscript(false);
    setSecondsLeft(examSet.durationMinutes * 60);
    setTimerRunning(true);
  };

  const handleShowInText = (anchorId: string) => {
    jumpToEvidence(anchorId, () => {
      if (examSet.part === 'lesen-3') {
        setMobilePane('right');
      } else {
        setMobilePane('left');
      }
      if (examSet.part === 'hoeren') {
        setShowTranscript(true);
      }
    });
  };

  const evalByKey = useMemo(() => {
    if (!evalResult) return new Map();
    return new Map(evalResult.items.map((i) => [i.key, i]));
  }, [evalResult]);

  const evidenceParagraphs = useMemo(() => {
    if (!evalResult || examSet.part !== 'lesen-2') return new Set<number>();
    return new Set(examSet.questions.map((q) => q.evidenceParagraph));
  }, [evalResult, examSet]);

  const evidenceData = useMemo(() => {
    const feedbackByKey = new Map<string, ResolvedExamExplanation>();
    const anchorsByScope = new Map<string, ExamEvidenceAnchor[]>();

    if (!evalResult) {
      return { feedbackByKey, anchorsByScope };
    }

    const pushAnchor = (scope: string, anchor: ExamEvidenceAnchor) => {
      const list = anchorsByScope.get(scope) ?? [];
      list.push(anchor);
      anchorsByScope.set(scope, list);
    };

    if (examSet.part === 'lesen-1') {
      for (const textItem of examSet.texts) {
        const ev = evalByKey.get(String(textItem.id));
        const headingText = examSet.headings[textItem.solution] ?? '';
        const fb = resolveExamTaskFeedback({
          kind: 'lesen-1',
          taskNumber: textItem.id,
          correctAnswerLabel: `${textItem.solution.toUpperCase()}) ${headingText}`,
          correctAnswerText: headingText,
          sourceText: textItem.paragraphs.join('\n'),
          authoredEvidenceQuote: textItem.evidenceQuote,
          authoredExplanationDe: textItem.explanationDe,
          authoredExplanationAr: textItem.explanationAr,
          anchorIdPrefix: 'spezial-l1',
        });
        feedbackByKey.set(String(textItem.id), fb);
        if (fb.evidenceQuote && fb.anchorId) {
          pushAnchor(`l1-${textItem.id}`, {
            taskNumber: textItem.id,
            badgeLabel: fb.badgeLabel,
            quote: fb.evidenceQuote,
            anchorId: fb.anchorId,
            isCorrect: ev?.isCorrect,
          });
        }
      }
    } else if (examSet.part === 'lesen-2') {
      const fullArticle = examSet.paragraphs.join('\n');
      for (const q of examSet.questions) {
        const ev = evalByKey.get(String(q.number));
        const targetPara = examSet.paragraphs[q.evidenceParagraph - 1] ?? fullArticle;
        const fb = resolveExamTaskFeedback({
          kind: 'lesen-2',
          taskNumber: q.number,
          correctAnswerLabel: `${q.solution.toUpperCase()}) ${q.options[q.solution]}`,
          correctAnswerText: q.options[q.solution],
          promptText: q.question,
          sourceText: targetPara,
          authoredEvidenceQuote: q.evidenceQuote,
          authoredExplanationDe: q.explanationDe,
          authoredExplanationAr: q.explanationAr,
          anchorIdPrefix: 'spezial-l2',
        });
        feedbackByKey.set(String(q.number), fb);
        if (fb.evidenceQuote && fb.anchorId) {
          pushAnchor(`l2-p${q.evidenceParagraph}`, {
            taskNumber: q.number,
            badgeLabel: fb.badgeLabel,
            quote: fb.evidenceQuote,
            anchorId: fb.anchorId,
            isCorrect: ev?.isCorrect,
          });
        }
      }
    } else if (examSet.part === 'lesen-3') {
      for (const sit of examSet.situations) {
        const ev = evalByKey.get(String(sit.number));
        const isX = sit.solution === 'x';
        const notice = !isX
          ? examSet.notices.find((n) => n.key === sit.solution)
          : undefined;
        const fb = resolveExamTaskFeedback({
          kind: 'lesen-3',
          taskNumber: sit.number,
          correctAnswerLabel: isX
            ? 'X – Keine Anzeige passt'
            : `${sit.solution.toUpperCase()}) ${notice?.title ?? ''}`,
          correctAnswerText: notice?.title,
          promptText: sit.situation,
          sourceText: notice?.text ?? '',
          isNoMatchX: isX,
          authoredEvidenceQuote: sit.evidenceQuote,
          authoredExplanationDe: sit.explanationDe,
          authoredExplanationAr: sit.explanationAr,
          anchorIdPrefix: 'spezial-l3',
        });
        feedbackByKey.set(String(sit.number), fb);
        if (!isX && fb.evidenceQuote && fb.anchorId) {
          pushAnchor(`l3-${sit.solution}`, {
            taskNumber: sit.number,
            badgeLabel: fb.badgeLabel,
            quote: fb.evidenceQuote,
            anchorId: fb.anchorId,
            isCorrect: ev?.isCorrect,
          });
        }
      }
    } else if (examSet.part === 'sprachbausteine-1') {
      const fullText = examSet.paragraphs.join('\n');
      for (const gap of examSet.gaps) {
        const rightWord = gap.options[gap.solution];
        const otherOpts = B2_TELC_SPEZIAL_MC_KEYS.filter((k) => k !== gap.solution).map(
          (k) => gap.options[k]
        );
        const fb = resolveExamTaskFeedback({
          kind: 'sprachbausteine-1',
          taskNumber: gap.gapNumber,
          gapNumber: gap.gapNumber,
          correctAnswerLabel: `${gap.solution.toUpperCase()}) ${rightWord}`,
          correctAnswerText: rightWord,
          otherOptions: otherOpts,
          sourceText: fullText,
          authoredEvidenceQuote: gap.evidenceQuote,
          authoredExplanationDe: gap.explanationDe,
          authoredExplanationAr: gap.explanationAr,
          anchorIdPrefix: 'spezial-sb1',
        });
        feedbackByKey.set(String(gap.gapNumber), {
          ...fb,
          anchorId: `spezial-sb1-task-${gap.gapNumber}`,
        });
      }
    } else if (examSet.part === 'sprachbausteine-2') {
      const fullText = examSet.paragraphs.join('\n');
      for (const gap of examSet.gaps) {
        const rightWord = examSet.wordBank[gap.solution];
        const fb = resolveExamTaskFeedback({
          kind: 'sprachbausteine-2',
          taskNumber: gap.gapNumber,
          gapNumber: gap.gapNumber,
          correctAnswerLabel: `${gap.solution.toUpperCase()}) ${rightWord}`,
          correctAnswerText: rightWord,
          sourceText: fullText,
          authoredEvidenceQuote: gap.evidenceQuote,
          authoredExplanationDe: gap.explanationDe,
          authoredExplanationAr: gap.explanationAr,
          anchorIdPrefix: 'spezial-sb2',
        });
        feedbackByKey.set(String(gap.gapNumber), {
          ...fb,
          anchorId: `spezial-sb2-task-${gap.gapNumber}`,
        });
      }
    } else if (examSet.part === 'hoeren') {
      const fullTranscript = examSet.transcriptParagraphs.join('\n');
      for (const item of examSet.items) {
        const ev = evalByKey.get(String(item.number));
        const fb = resolveExamTaskFeedback({
          kind: 'hoeren',
          taskNumber: item.number,
          correctAnswerLabel: item.solution ? 'Richtig (+)' : 'Falsch (−)',
          isTrueFalse: true,
          expectedBoolean: item.solution,
          promptText: item.statement,
          sourceText: fullTranscript,
          authoredEvidenceQuote: item.evidenceQuote,
          authoredExplanationDe: item.explanationDe,
          authoredExplanationAr: item.explanationAr,
          anchorIdPrefix: 'spezial-hv',
        });
        feedbackByKey.set(String(item.number), fb);
        if (fb.evidenceQuote && fb.anchorId) {
          pushAnchor('hv', {
            taskNumber: item.number,
            badgeLabel: fb.badgeLabel,
            quote: fb.evidenceQuote,
            anchorId: fb.anchorId,
            isCorrect: ev?.isCorrect,
          });
        }
      }
    }

    return { feedbackByKey, anchorsByScope };
  }, [evalResult, examSet, evalByKey]);

  const shortPartLabel = partMeta.labelDe.replace(/\s+Teil\s+/i, ' ').toLowerCase();
  const titleLower = examSet.titleDe.toLowerCase();
  const bannerTitle =
    titleLower.includes(partMeta.labelDe.toLowerCase()) ||
    titleLower.includes(shortPartLabel)
      ? examSet.titleDe
      : `${partMeta.labelDe} – ${examSet.titleDe}`;

  const getLeftMobileLabel = () => {
    if (examSet.part === 'lesen-1') return `Texte (1–${examSet.texts.length})`;
    if (examSet.part === 'lesen-3') return `Situationen (${answeredCount}/${totalQuestions})`;
    if (examSet.part === 'sprachbausteine-2') return `Text & Lücken (${answeredCount}/${totalQuestions})`;
    if (examSet.part === 'hoeren') return 'Audio & Hörtext';
    return 'Text (Absätze [1], [2]...)';
  };

  const getRightMobileLabel = () => {
    if (examSet.part === 'lesen-1') return 'Überschriften (a–j)';
    if (examSet.part === 'lesen-3') return 'Anzeigen (a–l & X)';
    if (examSet.part === 'sprachbausteine-2') return 'Wortkasten (a–o)';
    return `Aufgaben (${answeredCount}/${totalQuestions})`;
  };

  const nextSetButton =
    evalResult && nextSet ? (
      <button
        type="button"
        data-testid="b2-spezial-next-set-btn"
        onClick={() => onOpenNextSet(nextSet)}
        className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-[#0B1426] px-5 py-2.5 text-sm font-extrabold text-[#FBBF24] hover:bg-[#162647] transition-colors cursor-pointer"
      >
        {!(
          nextButtonUnlockedOverride ??
          isB2TelcSpezialSetUnlocked(nextSet.setNumber, hasFullAccess, isAdmin)
        ) && <Lock className="h-4 w-4" aria-hidden="true" />}
        <span>{nextButtonLabel ?? `Weiter zu Set ${nextSet.setNumber}`}</span>
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </button>
    ) : null;

  return (
    <div data-testid="b2-spezial-runner" className="space-y-5">
      {/* 1. FULL-WIDTH ROUNDED COLORED HEADER BANNER */}
      <ExerciseHeaderBanner
        tone="spezial"
        eyebrow={`${examSet.collectionLabel} · ${partMeta.labelDe}`}
        title={bannerTitle}
        subtitleDe={examSet.instructionDe}
        subtitleAr={examSet.instructionAr}
        rightSlot={
          <>
            {!hideBackButton && (
              <button
                type="button"
                data-testid="b2-spezial-runner-back-btn"
                onClick={() => {
                  stopGermanSpeech();
                  onBack();
                }}
                className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-white/20 bg-white/10 hover:bg-white/20 px-3 text-xs font-extrabold text-white transition-colors cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4 text-[#FBBF24]" aria-hidden="true" />
                <span>Alle Sets</span>
              </button>
            )}

            {/* Countdown Timer */}
            <div
              data-testid="b2-spezial-timer"
              className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-white/20 bg-white/10 px-2.5 text-xs font-black tabular-nums"
            >
              <Clock className="h-3.5 w-3.5 text-[#FBBF24]" aria-hidden="true" />
              <span className={secondsLeft <= 120 ? 'text-rose-300' : 'text-white'}>
                {formatSpezialCountdown(secondsLeft)}
              </span>
              <button
                type="button"
                aria-label={timerRunning ? 'Timer pausieren' : 'Timer fortsetzen'}
                onClick={() => setTimerRunning((r) => !r)}
                className="ml-0.5 rounded p-1 text-slate-200 hover:bg-white/15 hover:text-white cursor-pointer"
              >
                {timerRunning ? (
                  <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <Play className="h-3.5 w-3.5" aria-hidden="true" />
                )}
              </button>
            </div>

            {/* Wort-Markieren Toggle */}
            {examSet.part !== 'hoeren' && (
              <button
                type="button"
                data-testid="b2-spezial-highlight-toggle"
                aria-pressed={highlightMode}
                onClick={() => setHighlightMode((v) => !v)}
                className={`inline-flex h-9 items-center gap-1.5 rounded-xl border px-3 text-xs font-extrabold transition-colors cursor-pointer ${
                  highlightMode
                    ? 'border-[#FBBF24] bg-[#FBBF24] text-[#0B1426]'
                    : 'border-white/20 bg-white/10 text-slate-200 hover:bg-white/15'
                }`}
              >
                <Highlighter className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">
                  Markieren: {highlightMode ? 'AN' : 'AUS'}
                </span>
              </button>
            )}

            {highlightedWords.length > 0 && (
              <button
                type="button"
                data-testid="b2-spezial-clear-highlights"
                onClick={() => setHighlightedWords([])}
                className="inline-flex h-9 items-center gap-1 rounded-xl border border-rose-400/50 bg-rose-500/20 px-2.5 text-xs font-bold text-rose-100 hover:bg-rose-500/30 cursor-pointer tabular-nums"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{highlightedWords.length}</span>
              </button>
            )}

            {/* Font scale */}
            <div className="hidden sm:inline-flex h-9 items-center rounded-xl border border-white/20 bg-white/10 p-0.5">
              {(['sm', 'md', 'lg'] as FontScale[]).map((sc) => (
                <button
                  key={sc}
                  type="button"
                  aria-label={`Schriftgröße ${sc}`}
                  onClick={() => setFontScale(sc)}
                  className={`rounded-lg px-2 py-1 text-xs font-extrabold cursor-pointer ${
                    fontScale === sc
                      ? 'bg-white text-[#0B1426]'
                      : 'text-slate-200 hover:text-white'
                  }`}
                >
                  {sc === 'sm' ? 'A-' : sc === 'md' ? 'A' : 'A+'}
                </button>
              ))}
            </div>
          </>
        }
      />

      {/* EVALUATION SUMMARY BANNER (shown cleanly right under header after Abschicken) */}
      {evalResult && (
        <div
          data-testid="b2-spezial-eval-summary"
          className={`rounded-2xl border-2 px-5 py-4 flex flex-wrap items-center justify-between gap-3 shadow-xs ${
            evalResult.passed
              ? 'border-emerald-500 bg-emerald-50 text-emerald-950'
              : 'border-amber-400 bg-amber-50/90 text-[#0B1426]'
          }`}
        >
          <div className="flex items-center gap-3">
            <CheckCircle2
              className={`h-6 w-6 shrink-0 ${
                evalResult.passed ? 'text-emerald-600' : 'text-amber-600'
              }`}
              aria-hidden="true"
            />
            <div>
              <h2 className="font-display text-base sm:text-lg font-black">
                Auswertung · {evalResult.passed ? 'Bestanden!' : 'Ausgewertet'} (
                {evalResult.correctCount} von {evalResult.totalCount} richtig)
              </h2>
              <p className="text-xs sm:text-sm font-semibold opacity-85">
                Alle Belegstellen sind im Text markiert · Begründungen auf Deutsch &amp; Arabisch direkt unter jeder Karte.
              </p>
            </div>
          </div>

          <span
            className={`rounded-xl px-3.5 py-1.5 text-sm font-black text-white tabular-nums ${
              evalResult.passed ? 'bg-emerald-600' : 'bg-[#1E3A6D]'
            }`}
          >
            {formatPointsGerman(evalResult.earnedPoints)} /{' '}
            {formatPointsGerman(evalResult.maxPoints)} Pkt. ({evalResult.percentage} %)
          </span>
        </div>
      )}

      {/* PENDING TAP BANNER FOR MOBILE / QUICK GUIDANCE */}
      {isDragMatchingPart && pendingOptionKey && !evalResult && (
        <div className="rounded-xl border border-amber-300 bg-amber-50 px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm font-bold text-amber-950">
          <span>
            Option <strong className="uppercase">{pendingOptionKey}</strong> gewählt – tippe jetzt links auf ein Feld{' '}
            <strong>„Antwort hier ablegen“</strong>.
          </span>
          <button
            type="button"
            onClick={() => setPendingOptionKey(null)}
            className="rounded-lg border border-amber-400 bg-white px-2.5 py-1 text-xs font-extrabold text-amber-900 hover:bg-amber-100 cursor-pointer"
          >
            Abbrechen
          </button>
        </div>
      )}

      {/* MOBILE PANE SWITCHER */}
      <div className="grid grid-cols-2 gap-2 lg:hidden">
        <button
          type="button"
          onClick={() => setMobilePane('left')}
          className={`min-h-[42px] rounded-xl text-xs font-extrabold transition-colors cursor-pointer ${
            mobilePane === 'left'
              ? 'bg-[#1E3A6D] text-white shadow-xs'
              : 'border border-slate-200 bg-white text-slate-700'
          }`}
        >
          {getLeftMobileLabel()}
        </button>
        <button
          type="button"
          onClick={() => setMobilePane('right')}
          className={`min-h-[42px] rounded-xl text-xs font-extrabold transition-colors cursor-pointer tabular-nums ${
            mobilePane === 'right'
              ? 'bg-[#1E3A6D] text-white shadow-xs'
              : 'border border-slate-200 bg-white text-slate-700'
          }`}
        >
          {getRightMobileLabel()}
        </button>
      </div>

      {/* =================================================================== *
       * 2. TWO-COLUMN INTERACTIVE WORKSPACE                                 *
       * =================================================================== */}

      {/* ---------- LESEN TEIL 1: Left Cards (Dropzone + Text + DE/AR) | Right Sticky Headings ---------- */}
      {examSet.part === 'lesen-1' && (() => {
        const activeHeadingKeys = B2_TELC_SPEZIAL_HEADING_KEYS.filter((key) =>
          Boolean(examSet.headings[key]?.trim())
        );
        const lastHeadingKey =
          activeHeadingKeys[activeHeadingKeys.length - 1] ?? 'j';

        return (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            {/* LEFT COLUMN (SCROLLABLE): Text cards 1–5 with left accent stripe + top dropzone */}
            <section
              data-testid="b2-spezial-left-pane"
              className={`lg:col-span-7 space-y-4 ${
                mobilePane === 'left' ? 'block' : 'hidden lg:block'
              }`}
            >
              {examSet.texts.map((textItem) => {
                const slotKey = String(textItem.id);
                const numbered = buildNumberedParagraphs(textItem.paragraphs);
                const chosen = answers[textItem.id] as B2TelcSpezialHeadingKey | undefined;
                const ev = evalByKey.get(slotKey);
                const fb = evidenceData.feedbackByKey.get(slotKey);

                const accentClass = ev
                  ? ev.isCorrect
                    ? 'border-l-emerald-500 border-emerald-200'
                    : 'border-l-rose-500 border-rose-200'
                  : 'border-l-[#25509A] border-slate-200';

                return (
                  <article
                    key={textItem.id}
                    data-testid={`b2-spezial-l1-text-${textItem.id}`}
                    className={`rounded-2xl border border-l-4 bg-white p-5 shadow-2xs space-y-3.5 transition-colors ${accentClass}`}
                  >
                    {/* Top DropZone ("Antwort hier ablegen") */}
                    <DropZoneSlot
                      slotKey={slotKey}
                      testId={`l1-t${textItem.id}-dropzone`}
                      ariaLabel={`Antwortfeld für Text ${textItem.id}`}
                      assignedKey={chosen ?? null}
                      assignedLabel={chosen ? examSet.headings[chosen] : null}
                      isActiveSlot={activeSlotKey === slotKey}
                      hasPendingOption={pendingOptionKey !== null}
                      pendingOptionHint={pendingOptionKey}
                      isEvaluated={Boolean(evalResult)}
                      isCorrect={Boolean(ev?.isCorrect)}
                      correctKey={textItem.solution}
                      correctLabel={examSet.headings[textItem.solution]}
                      onDropOption={(optKey) => handleDropSlot(slotKey, optKey)}
                      onClickSlot={() => handleClickSlot(slotKey)}
                      onClearSlot={() => handleClearSlot(slotKey)}
                    />

                    {/* Text Label Header */}
                    <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-2">
                      <span className="inline-flex items-center gap-2 font-display text-sm font-black text-[#162647]">
                        <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-[#1E3A6D] text-xs font-black text-white tabular-nums">
                          {textItem.id}
                        </span>
                        <span>Text {textItem.id}</span>
                      </span>
                      {highlightMode && (
                        <span className="text-[11px] font-medium text-slate-400">
                          Wort anklicken = markieren
                        </span>
                      )}
                    </div>

                    {/* Numbered Paragraphs [1], [2]... with Evidence Highlighting */}
                    <div className={`space-y-3 text-slate-800 ${textSizeClass}`}>
                      {numbered.map((para) => (
                        <p key={para.index}>
                          <span className="mr-2 inline-block rounded bg-slate-100 px-1.5 py-0.5 text-xs font-black text-[#162647] tabular-nums select-none">
                            {para.marker}
                          </span>
                          <EvidenceHighlightedText
                            text={para.text}
                            anchors={evidenceData.anchorsByScope.get(`l1-${textItem.id}`) ?? []}
                            activeAnchorId={activeAnchorId}
                            renderInnerText={(slice, keyPfx) =>
                              renderHighlightableText(slice, keyPfx)
                            }
                            keyPrefix={`l1-t${textItem.id}-p${para.index}`}
                          />
                        </p>
                      ))}
                    </div>

                    {/* Bilingual DE/AR Explanation directly beneath card after evaluation */}
                    {ev && fb && (
                      <div className="pt-2 border-t border-slate-100">
                        <EvidenceExplanationBox
                          feedback={fb}
                          isCorrect={ev.isCorrect}
                          onShowInText={handleShowInText}
                        />
                      </div>
                    )}
                  </article>
                );
              })}
            </section>

            {/* RIGHT COLUMN (STICKY): Stacked draggable/clickable heading buttons a–j */}
            <aside
              data-testid="b2-spezial-right-pane"
              className={`lg:col-span-5 lg:sticky lg:top-20 ${
                mobilePane === 'right' ? 'block' : 'hidden lg:block'
              }`}
            >
              <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-xs space-y-3 lg:max-h-[calc(100vh-7rem)] lg:overflow-y-auto">
                <div className="border-b border-slate-100 pb-2.5">
                  <h2 className="font-display text-sm sm:text-base font-black text-[#162647]">
                    Überschriften (a–{lastHeadingKey})
                  </h2>
                  <p className="text-xs font-medium text-slate-500 mt-0.5">
                    Per Drag &amp; Drop nach links ziehen oder antippen &amp; auf „Antwort hier ablegen“ klicken.
                  </p>
                </div>

                <div className="space-y-2">
                  {activeHeadingKeys.map((key) => {
                    const usedSlots = findSlotsUsingOption(stringAnswers, key);
                    const usedInLabel =
                      usedSlots.length > 0
                        ? usedSlots.map((s) => `Text ${s}`).join(', ')
                        : null;
                    return (
                      <DraggableBankOption
                        key={key}
                        optionKey={key}
                        testId={`l1-bank-${key}`}
                        label={examSet.headings[key]}
                        usedInLabel={usedInLabel}
                        isPending={pendingOptionKey === key}
                        isEvaluated={Boolean(evalResult)}
                        onClick={() => handleClickBankOption(key)}
                      />
                    );
                  })}
                </div>
              </div>
            </aside>
          </div>
        );
      })()}

      {/* ---------- LESEN TEIL 3: Left Situation Cards (Dropzone + DE/AR) | Right Sticky Notices (a–l & X) ---------- */}
      {examSet.part === 'lesen-3' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* LEFT COLUMN (SCROLLABLE): Situations 11–20 with colored accent line + top dropzone */}
          <section
            data-testid="b2-spezial-left-pane"
            className={`lg:col-span-7 space-y-3.5 ${
              mobilePane === 'left' ? 'block' : 'hidden lg:block'
            }`}
          >
            {examSet.situations.map((sit) => {
              const slotKey = String(sit.number);
              const chosen = answers[sit.number] as B2TelcSpezialLesen3Key | undefined;
              const ev = evalByKey.get(slotKey);
              const fb = evidenceData.feedbackByKey.get(slotKey);
              const chosenNotice =
                chosen && chosen !== 'x'
                  ? examSet.notices.find((n) => n.key === chosen)
                  : null;
              const chosenLabel =
                chosen === 'x'
                  ? 'Keine Anzeige passt'
                  : chosenNotice
                    ? chosenNotice.title
                    : null;
              const correctNotice =
                sit.solution !== 'x'
                  ? examSet.notices.find((n) => n.key === sit.solution)
                  : null;
              const correctLabel =
                sit.solution === 'x'
                  ? 'Keine Anzeige passt'
                  : correctNotice?.title ?? '';

              const accentClass = ev
                ? ev.isCorrect
                  ? 'border-l-emerald-500 border-emerald-200'
                  : 'border-l-rose-500 border-rose-200'
                : 'border-l-[#25509A] border-slate-200';

              return (
                <article
                  key={sit.number}
                  data-testid={`b2-spezial-l3-sit-${sit.number}`}
                  className={`rounded-2xl border border-l-4 bg-white p-4 sm:p-5 shadow-2xs space-y-3 ${accentClass}`}
                >
                  {/* Top DropZone ("Antwort hier ablegen") */}
                  <DropZoneSlot
                    slotKey={slotKey}
                    testId={`l3-s${sit.number}-dropzone`}
                    ariaLabel={`Antwortfeld für Situation ${sit.number}`}
                    assignedKey={chosen ?? null}
                    assignedLabel={chosenLabel}
                    isActiveSlot={activeSlotKey === slotKey}
                    hasPendingOption={pendingOptionKey !== null}
                    pendingOptionHint={pendingOptionKey}
                    isEvaluated={Boolean(evalResult)}
                    isCorrect={Boolean(ev?.isCorrect)}
                    correctKey={sit.solution}
                    correctLabel={correctLabel}
                    onDropOption={(optKey) => handleDropSlot(slotKey, optKey)}
                    onClickSlot={() => handleClickSlot(slotKey)}
                    onClearSlot={() => handleClearSlot(slotKey)}
                  />

                  <div className="flex items-start gap-2.5">
                    <span className="inline-flex h-7 min-w-[28px] shrink-0 items-center justify-center rounded-lg bg-[#1E3A6D] px-1.5 text-xs font-black text-white tabular-nums">
                      {sit.number}
                    </span>
                    <p className={`${textSizeClass} font-semibold text-[#162647] leading-snug`}>
                      {sit.situation}
                    </p>
                  </div>

                  {ev && fb && (
                    <div className="pt-2 border-t border-slate-100">
                      <EvidenceExplanationBox
                        feedback={fb}
                        isCorrect={ev.isCorrect}
                        onShowInText={handleShowInText}
                        showInTextLabel="Stelle in der Anzeige zeigen"
                      />
                    </div>
                  )}
                </article>
              );
            })}
          </section>

          {/* RIGHT COLUMN (STICKY): White collection card with X + Notices (a–l) */}
          <aside
            data-testid="b2-spezial-right-pane"
            className={`lg:col-span-5 lg:sticky lg:top-20 ${
              mobilePane === 'right' ? 'block' : 'hidden lg:block'
            }`}
          >
            <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-xs space-y-3 lg:max-h-[calc(100vh-7rem)] lg:overflow-y-auto">
              <div className="border-b border-slate-100 pb-2.5">
                <h2 className="font-display text-sm sm:text-base font-black text-[#162647]">
                  Anzeigen (a–l) &amp; X
                </h2>
                <p className="text-xs font-medium text-slate-500 mt-0.5">
                  Anzeige (oder X) ziehen oder antippen und links bei der passenden Situation ablegen.
                </p>
              </div>

              <div className="space-y-2.5">
                {/* Repeatable X Option */}
                <DraggableBankOption
                  optionKey="x"
                  testId="l3-bank-x"
                  label="Keine Anzeige passt (mehrfach verwendbar)"
                  usedInLabel={
                    findSlotsUsingOption(stringAnswers, 'x').length > 0
                      ? findSlotsUsingOption(stringAnswers, 'x')
                          .map((s) => `Sit. ${s}`)
                          .join(', ')
                      : null
                  }
                  isPending={pendingOptionKey === 'x'}
                  isEvaluated={Boolean(evalResult)}
                  onClick={() => handleClickBankOption('x')}
                />

                {/* 12 Notices a–l */}
                {examSet.notices.map((notice) => {
                  const usedSlots = findSlotsUsingOption(stringAnswers, notice.key);
                  const usedInLabel =
                    usedSlots.length > 0
                      ? usedSlots.map((s) => `Sit. ${s}`).join(', ')
                      : null;
                  const noticeAnchors =
                    evidenceData.anchorsByScope.get(`l3-${notice.key}`) ?? [];

                  return (
                    <DraggableBankOption
                      key={notice.key}
                      optionKey={notice.key}
                      testId={`l3-bank-${notice.key}`}
                      label={notice.title}
                      usedInLabel={usedInLabel}
                      isPending={pendingOptionKey === notice.key}
                      isEvaluated={Boolean(evalResult)}
                      onClick={() => handleClickBankOption(notice.key)}
                      subContent={
                        <p className="text-xs font-normal text-slate-600 leading-relaxed">
                          <EvidenceHighlightedText
                            text={notice.text}
                            anchors={noticeAnchors}
                            activeAnchorId={activeAnchorId}
                            keyPrefix={`l3-${notice.key}`}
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
      )}

      {/* ---------- SPRACHBAUSTEINE TEIL 2: Left Text + Gap Dropzones | Right Sticky Word Bank (a–o) ---------- */}
      {examSet.part === 'sprachbausteine-2' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* LEFT COLUMN (SCROLLABLE): Lückentext card + 31–40 Dropzone Cards */}
          <section
            data-testid="b2-spezial-left-pane"
            className={`lg:col-span-7 space-y-4 ${
              mobilePane === 'left' ? 'block' : 'hidden lg:block'
            }`}
          >
            {/* Text Card with colored left accent stripe & droppable inline gaps */}
            <article className="rounded-2xl border border-slate-200 border-l-4 border-l-[#25509A] bg-white p-5 sm:p-6 shadow-2xs space-y-4">
              <div className="border-b border-slate-100 pb-2.5 flex items-center justify-between gap-2">
                <h2 className="font-display text-lg sm:text-xl font-extrabold text-[#162647]">
                  {examSet.textTitle}
                </h2>
                <span className="text-xs font-semibold text-slate-500">
                  Wörter direkt auf Lücken ziehen
                </span>
              </div>
              <div className={`space-y-4 text-slate-800 ${textSizeClass}`}>
                {buildNumberedParagraphs(examSet.paragraphs).map((para) => (
                  <p key={para.index}>
                    <span className="mr-2 inline-block rounded bg-[#1E3A6D] px-1.5 py-0.5 text-xs font-black text-white tabular-nums select-none">
                      {para.marker}
                    </span>
                    {renderGapParagraph(para.text, para.index)}
                  </p>
                ))}
              </div>
            </article>

            {/* Explicit DropZone Cards for Gaps 31–40 with DE/AR Explanations */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {examSet.gaps.map((gap) => {
                const slotKey = String(gap.gapNumber);
                const chosen = answers[gap.gapNumber] as
                  | B2TelcSpezialSb2WordKey
                  | undefined;
                const ev = evalByKey.get(slotKey);
                const fb = evidenceData.feedbackByKey.get(slotKey);
                const accentClass = ev
                  ? ev.isCorrect
                    ? 'border-l-emerald-500 border-emerald-200'
                    : 'border-l-rose-500 border-rose-200'
                  : 'border-l-[#25509A] border-slate-200';

                return (
                  <div
                    key={gap.gapNumber}
                    className={`rounded-2xl border border-l-4 bg-white p-3.5 shadow-2xs space-y-2.5 ${accentClass}`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-black text-[#162647] tabular-nums">
                        Lücke [{gap.gapNumber}]
                      </span>
                    </div>

                    <DropZoneSlot
                      slotKey={slotKey}
                      compact
                      testId={`sb2-g${gap.gapNumber}-dropzone`}
                      ariaLabel={`Antwortfeld für Lücke ${gap.gapNumber}`}
                      assignedKey={chosen ?? null}
                      assignedLabel={chosen ? examSet.wordBank[chosen] : null}
                      isActiveSlot={activeSlotKey === slotKey}
                      hasPendingOption={pendingOptionKey !== null}
                      pendingOptionHint={pendingOptionKey}
                      isEvaluated={Boolean(evalResult)}
                      isCorrect={Boolean(ev?.isCorrect)}
                      correctKey={gap.solution}
                      correctLabel={examSet.wordBank[gap.solution]}
                      onDropOption={(optKey) => handleDropSlot(slotKey, optKey)}
                      onClickSlot={() => handleClickSlot(slotKey)}
                      onClearSlot={() => handleClearSlot(slotKey)}
                    />

                    {ev && fb && (
                      <EvidenceExplanationBox
                        feedback={fb}
                        isCorrect={ev.isCorrect}
                        onShowInText={handleShowInText}
                      />
                    )}
                  </div>
                );
              })}
            </div>
          </section>

          {/* RIGHT COLUMN (STICKY): Word Bank (a–o) */}
          <aside
            data-testid="b2-spezial-right-pane"
            className={`lg:col-span-5 lg:sticky lg:top-20 ${
              mobilePane === 'right' ? 'block' : 'hidden lg:block'
            }`}
          >
            <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-xs space-y-3 lg:max-h-[calc(100vh-7rem)] lg:overflow-y-auto">
              <div className="border-b border-slate-100 pb-2.5">
                <h2 className="font-display text-sm sm:text-base font-black text-[#162647]">
                  Wortkasten (a–o)
                </h2>
                <p className="text-xs font-medium text-slate-500 mt-0.5">
                  Wort in die passende Lücke links ziehen oder antippen &amp; auf „Antwort hier ablegen“ klicken.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2">
                {B2_TELC_SPEZIAL_SB2_KEYS.map((key) => {
                  const usedSlots = findSlotsUsingOption(stringAnswers, key);
                  const usedInLabel =
                    usedSlots.length > 0
                      ? usedSlots.map((s) => `[${s}]`).join(', ')
                      : null;
                  return (
                    <DraggableBankOption
                      key={key}
                      optionKey={key}
                      compact
                      testId={`sb2-word-${key}`}
                      label={examSet.wordBank[key]}
                      usedInLabel={usedInLabel}
                      isPending={pendingOptionKey === key}
                      isEvaluated={Boolean(evalResult)}
                      onClick={() => handleClickBankOption(key)}
                    />
                  );
                })}
              </div>
            </div>
          </aside>
        </div>
      )}

      {/* ---------- LESEN TEIL 2, SPRACHBAUSTEINE 1 & HÖREN: Clean Left-Accent Split Cards ---------- */}
      {(examSet.part === 'lesen-2' ||
        examSet.part === 'sprachbausteine-1' ||
        examSet.part === 'hoeren') && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* LEFT COLUMN: Article / Lückentext / Audio Player + Transcript */}
          <section
            data-testid="b2-spezial-left-pane"
            className={`lg:col-span-7 space-y-4 ${
              mobilePane === 'left' ? 'block' : 'hidden lg:block'
            }`}
          >
            {examSet.part === 'lesen-2' && (
              <article className="rounded-2xl border border-slate-200 border-l-4 border-l-[#25509A] bg-white p-5 sm:p-6 shadow-2xs space-y-4">
                <div className="border-b border-slate-100 pb-3 space-y-1">
                  <h2 className="font-display text-xl sm:text-2xl font-extrabold text-[#162647] leading-snug">
                    {examSet.articleTitle}
                  </h2>
                  <p className="text-xs sm:text-sm font-medium text-slate-500">
                    {examSet.articleSubtitle}
                  </p>
                </div>
                <div className={`space-y-4 text-slate-800 ${textSizeClass}`}>
                  {buildNumberedParagraphs(examSet.paragraphs).map((para) => {
                    const isEvidence = evidenceParagraphs.has(para.index);
                    return (
                      <p
                        key={para.index}
                        className={`rounded-xl transition-colors ${
                          isEvidence ? 'bg-emerald-50/55 p-3 ring-1 ring-emerald-200/80' : ''
                        }`}
                      >
                        <span className="mr-2 inline-block rounded bg-[#1E3A6D] px-1.5 py-0.5 text-xs font-black text-white tabular-nums select-none">
                          {para.marker}
                        </span>
                        <EvidenceHighlightedText
                          text={para.text}
                          anchors={evidenceData.anchorsByScope.get(`l2-p${para.index}`) ?? []}
                          activeAnchorId={activeAnchorId}
                          renderInnerText={(slice, keyPfx) =>
                            renderHighlightableText(slice, keyPfx)
                          }
                          keyPrefix={`l2-p${para.index}`}
                        />
                      </p>
                    );
                  })}
                </div>
              </article>
            )}

            {examSet.part === 'sprachbausteine-1' && (
              <article className="rounded-2xl border border-slate-200 border-l-4 border-l-[#25509A] bg-white p-5 sm:p-6 shadow-2xs space-y-4">
                <div className="border-b border-slate-100 pb-3">
                  <h2 className="font-display text-lg sm:text-xl font-extrabold text-[#162647]">
                    {examSet.textTitle}
                  </h2>
                </div>
                <div className={`space-y-4 text-slate-800 ${textSizeClass}`}>
                  {buildNumberedParagraphs(examSet.paragraphs).map((para) => (
                    <p key={para.index}>
                      <span className="mr-2 inline-block rounded bg-[#1E3A6D] px-1.5 py-0.5 text-xs font-black text-white tabular-nums select-none">
                        {para.marker}
                      </span>
                      {renderGapParagraph(para.text, para.index)}
                    </p>
                  ))}
                </div>
              </article>
            )}

            {examSet.part === 'hoeren' && (
              <div className="space-y-4">
                <article className="rounded-2xl border-2 border-[#FBBF24]/60 bg-[#0B1426] p-5 text-white shadow-sm space-y-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-1">
                      <p className="text-xs font-extrabold text-[#FBBF24]">
                        {examSet.subpartLabelDe} · {examSet.subpartLabelAr}
                      </p>
                      <h2 className="font-display text-lg sm:text-xl font-extrabold text-white">
                        {examSet.audioTitle}
                      </h2>
                    </div>
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FBBF24]/15 text-[#FBBF24] border border-[#FBBF24]/40">
                      <Headphones className="h-5 w-5" aria-hidden="true" />
                    </span>
                  </div>

                  {!speechSupported ? (
                    <p className="rounded-xl bg-white/10 p-3 text-xs text-amber-200">
                      Dein Browser unterstützt keine Sprachausgabe. Das Transkript wird nach der Auswertung angezeigt.
                    </p>
                  ) : (
                    <div className="flex flex-wrap items-center gap-2.5">
                      {!isSpeaking ? (
                        <button
                          type="button"
                          data-testid="b2-spezial-hoeren-play-btn"
                          onClick={() => handlePlayHoerenAudio()}
                          className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#FBBF24] hover:bg-amber-300 px-4 py-2.5 text-sm font-black text-[#0B1426] transition-colors cursor-pointer"
                        >
                          <span>🔊 Hörtext abspielen</span>
                        </button>
                      ) : (
                        <button
                          type="button"
                          data-testid="b2-spezial-hoeren-stop-btn"
                          onClick={handleStopHoerenAudio}
                          className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#C81E1E] hover:bg-rose-700 px-4 py-2.5 text-sm font-black text-white transition-colors cursor-pointer"
                        >
                          <Square className="h-4 w-4" aria-hidden="true" />
                          <span>Wiedergabe stoppen</span>
                        </button>
                      )}

                      <div className="inline-flex items-center gap-1 rounded-xl border border-white/15 bg-white/[0.08] p-1">
                        {([0.85, 1] as const).map((rate) => (
                          <button
                            key={rate}
                            type="button"
                            onClick={() => {
                              setAudioRate(rate);
                              if (isSpeaking) handlePlayHoerenAudio(rate);
                            }}
                            className={`rounded-lg px-3 py-1.5 text-xs font-extrabold tabular-nums transition-colors cursor-pointer ${
                              audioRate === rate
                                ? 'bg-white text-[#0B1426]'
                                : 'text-slate-200 hover:bg-white/10'
                            }`}
                          >
                            {rate === 0.85 ? '0.85× Langsam' : '1.0× Normal'}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="pt-2 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="text-slate-300">
                      Natürliche deutsche Sprachausgabe (de-DE)
                    </span>
                    {evalResult && (
                      <button
                        type="button"
                        data-testid="b2-spezial-toggle-transcript-btn"
                        onClick={() => setShowTranscript((v) => !v)}
                        className="inline-flex items-center gap-1.5 font-extrabold text-[#FBBF24] hover:text-white cursor-pointer"
                      >
                        {showTranscript ? (
                          <>
                            <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Transkript ausblenden</span>
                          </>
                        ) : (
                          <>
                            <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Transkript anzeigen</span>
                          </>
                        )}
                      </button>
                    )}
                  </div>
                </article>

                {!evalResult ? (
                  <div
                    data-testid="b2-spezial-hoeren-transcript-locked"
                    className="rounded-2xl border border-slate-200 border-l-4 border-l-[#25509A] bg-white p-5 shadow-2xs space-y-1.5"
                  >
                    <p className="text-xs sm:text-sm font-extrabold text-[#162647]">
                      Prüfungsmodus aktiv: Das Hörtext-Transkript wird nach Klick auf „Abschicken“ angezeigt.
                    </p>
                    <p dir="rtl" className="text-xs font-semibold text-amber-800 text-right">
                      وضع الامتحان مفعّل: يظهر النص المكتوب للتسجيل الصوتي بعد الضغط على «Abschicken».
                    </p>
                  </div>
                ) : (
                  showTranscript && (
                    <article
                      data-testid="b2-spezial-hoeren-transcript"
                      className="rounded-2xl border border-emerald-200 border-l-4 border-l-emerald-500 bg-white p-5 shadow-2xs space-y-3"
                    >
                      <h3 className="text-sm font-extrabold text-emerald-900">
                        Hörtext-Transkript (Absätze [1], [2], [3]…)
                      </h3>
                      <div className={`space-y-3 text-slate-800 ${textSizeClass}`}>
                        {buildNumberedParagraphs(examSet.transcriptParagraphs).map((para) => (
                          <p key={para.index}>
                            <span className="mr-2 inline-block rounded bg-slate-100 px-1.5 py-0.5 text-xs font-black text-[#162647] tabular-nums select-none">
                              {para.marker}
                            </span>
                            <EvidenceHighlightedText
                              text={para.text}
                              anchors={evidenceData.anchorsByScope.get('hv') ?? []}
                              activeAnchorId={activeAnchorId}
                              renderInnerText={(slice, keyPfx) =>
                                renderHighlightableText(slice, keyPfx)
                              }
                              keyPrefix={`hv-p${para.index}`}
                            />
                          </p>
                        ))}
                      </div>
                    </article>
                  )
                )}
              </div>
            )}
          </section>

          {/* RIGHT COLUMN: Question Cards with Left Accent Stripe */}
          <section
            data-testid="b2-spezial-right-pane"
            className={`lg:col-span-5 space-y-3.5 ${
              mobilePane === 'right' ? 'block' : 'hidden lg:block'
            }`}
          >
            {examSet.part === 'lesen-2' &&
              examSet.questions.map((q) => {
                const chosen = answers[q.number] as B2TelcSpezialMcKey | undefined;
                const ev = evalByKey.get(String(q.number));
                return (
                  <div
                    key={q.number}
                    className={`rounded-2xl border border-l-4 p-4 shadow-2xs space-y-3 bg-white ${
                      ev
                        ? ev.isCorrect
                          ? 'border-emerald-300 border-l-emerald-500'
                          : 'border-rose-300 border-l-rose-500'
                        : 'border-slate-200 border-l-[#25509A]'
                    }`}
                  >
                    <p className="text-sm font-extrabold text-[#162647] leading-snug">
                      <span className="mr-1.5 text-[#C81E1E] tabular-nums">{q.number}.</span>
                      {q.question}
                    </p>
                    <div className="space-y-2">
                      {B2_TELC_SPEZIAL_MC_KEYS.map((key) => {
                        const isSelected = chosen === key;
                        const isRight = evalResult && q.solution === key;
                        return (
                          <button
                            key={key}
                            type="button"
                            disabled={Boolean(evalResult)}
                            data-testid={`l2-q${q.number}-opt-${key}`}
                            onClick={() =>
                              setAnswers((prev) => ({ ...prev, [q.number]: key }))
                            }
                            className={`w-full rounded-xl border px-3.5 py-2.5 text-left text-xs sm:text-sm font-semibold transition-colors cursor-pointer flex items-start gap-2.5 ${
                              isRight
                                ? 'border-emerald-600 bg-emerald-600 text-white'
                                : isSelected
                                  ? evalResult
                                    ? 'border-rose-500 bg-rose-500 text-white'
                                    : 'border-[#1E3A6D] bg-[#1E3A6D] text-white'
                                  : 'border-slate-200 bg-slate-50/80 text-slate-800 hover:border-[#25509A]'
                            }`}
                          >
                            <span className="font-black uppercase shrink-0">{key})</span>
                            <span>{q.options[key]}</span>
                          </button>
                        );
                      })}
                    </div>
                    {ev && evidenceData.feedbackByKey.get(String(q.number)) && (
                      <EvidenceExplanationBox
                        feedback={evidenceData.feedbackByKey.get(String(q.number))!}
                        isCorrect={ev.isCorrect}
                        onShowInText={handleShowInText}
                      />
                    )}
                  </div>
                );
              })}

            {examSet.part === 'sprachbausteine-1' &&
              examSet.gaps.map((gap) => {
                const chosen = answers[gap.gapNumber] as B2TelcSpezialMcKey | undefined;
                const ev = evalByKey.get(String(gap.gapNumber));
                return (
                  <div
                    key={gap.gapNumber}
                    className={`rounded-2xl border border-l-4 p-3.5 shadow-2xs space-y-2 bg-white ${
                      ev
                        ? ev.isCorrect
                          ? 'border-emerald-300 border-l-emerald-500'
                          : 'border-rose-300 border-l-rose-500'
                        : activeGapNumber === gap.gapNumber
                          ? 'border-[#1E3A6D] border-l-[#1E3A6D] ring-1 ring-[#1E3A6D]/15'
                          : 'border-slate-200 border-l-[#25509A]'
                    }`}
                  >
                    <p className="text-xs font-black text-[#162647] tabular-nums">
                      Lücke [{gap.gapNumber}]
                    </p>
                    <div className="grid grid-cols-3 gap-1.5">
                      {B2_TELC_SPEZIAL_MC_KEYS.map((key) => {
                        const isSelected = chosen === key;
                        const isRight = evalResult && gap.solution === key;
                        return (
                          <button
                            key={key}
                            type="button"
                            disabled={Boolean(evalResult)}
                            data-testid={`sb1-g${gap.gapNumber}-opt-${key}`}
                            onClick={() => {
                              setActiveGapNumber(gap.gapNumber);
                              setAnswers((prev) => ({ ...prev, [gap.gapNumber]: key }));
                            }}
                            className={`min-h-[38px] rounded-xl border px-2 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                              isRight
                                ? 'border-emerald-600 bg-emerald-600 text-white'
                                : isSelected
                                  ? evalResult
                                    ? 'border-rose-500 bg-rose-500 text-white'
                                    : 'border-[#1E3A6D] bg-[#1E3A6D] text-white'
                                  : 'border-slate-200 bg-slate-50 text-slate-800 hover:border-[#25509A]'
                            }`}
                          >
                            {key}) {gap.options[key]}
                          </button>
                        );
                      })}
                    </div>
                    {ev && evidenceData.feedbackByKey.get(String(gap.gapNumber)) && (
                      <EvidenceExplanationBox
                        feedback={evidenceData.feedbackByKey.get(String(gap.gapNumber))!}
                        isCorrect={ev.isCorrect}
                        onShowInText={handleShowInText}
                      />
                    )}
                  </div>
                );
              })}

            {examSet.part === 'hoeren' &&
              examSet.items.map((item) => {
                const chosen = answers[item.number] as boolean | undefined;
                const ev = evalByKey.get(String(item.number));
                return (
                  <div
                    key={item.number}
                    className={`rounded-2xl border border-l-4 p-4 shadow-2xs space-y-3 bg-white ${
                      ev
                        ? ev.isCorrect
                          ? 'border-emerald-300 border-l-emerald-500'
                          : 'border-rose-300 border-l-rose-500'
                        : 'border-slate-200 border-l-[#25509A]'
                    }`}
                  >
                    <p className="text-xs sm:text-sm font-bold text-[#162647] leading-snug">
                      <span className="mr-1.5 font-black text-[#C81E1E] tabular-nums">
                        {item.number}.
                      </span>
                      {item.statement}
                    </p>

                    <div className="grid grid-cols-2 gap-2">
                      {(
                        [
                          { val: true, label: 'Richtig (+)', testSuffix: 'true' },
                          { val: false, label: 'Falsch (-)', testSuffix: 'false' },
                        ] as const
                      ).map((btn) => {
                        const isSelected = chosen === btn.val;
                        const isRight = evalResult && item.solution === btn.val;
                        return (
                          <button
                            key={btn.testSuffix}
                            type="button"
                            disabled={Boolean(evalResult)}
                            data-testid={`hv-i${item.number}-${btn.testSuffix}`}
                            onClick={() =>
                              setAnswers((prev) => ({ ...prev, [item.number]: btn.val }))
                            }
                            className={`min-h-[40px] rounded-xl border px-3 py-2 text-xs sm:text-sm font-extrabold transition-colors cursor-pointer ${
                              isRight
                                ? 'border-emerald-600 bg-emerald-600 text-white'
                                : isSelected
                                  ? evalResult
                                    ? 'border-rose-500 bg-rose-500 text-white'
                                    : 'border-[#1E3A6D] bg-[#1E3A6D] text-white'
                                  : 'border-slate-200 bg-slate-50 text-slate-800 hover:border-[#25509A]'
                            }`}
                          >
                            {btn.label}
                          </button>
                        );
                      })}
                    </div>

                    {ev && evidenceData.feedbackByKey.get(String(item.number)) && (
                      <EvidenceExplanationBox
                        feedback={evidenceData.feedbackByKey.get(String(item.number))!}
                        isCorrect={ev.isCorrect}
                        onShowInText={handleShowInText}
                        showInTextLabel="Stelle im Hörtext zeigen"
                      />
                    )}
                  </div>
                );
              })}
          </section>
        </div>
      )}

      {/* 3. THREE CENTERED BOTTOM ACTION BUTTONS (Abschicken / Zurücksetzen / Zurück zur Startseite) */}
      <ExerciseBottomActions
        isEvaluated={Boolean(evalResult)}
        answeredCount={answeredCount}
        totalCount={totalQuestions}
        submitTestId="b2-spezial-evaluate-btn"
        resetTestId="b2-spezial-reset-btn"
        homeTestId="b2-spezial-home-btn"
        onSubmit={handleEvaluate}
        onReset={handleReset}
        onBackToHome={() => {
          stopGermanSpeech();
          (onBackToHome ?? onBack)();
        }}
        extraAction={nextSetButton}
      />
    </div>
  );
}
