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
  RotateCcw,
  Square,
  Trash2,
  XCircle,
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
  B2_TELC_SPEZIAL_LESEN3_KEYS,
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

export interface B2TelcSpezialRunnerProps {
  examSet: B2TelcSpezialSet;
  hasFullAccess: boolean;
  isAdmin?: boolean;
  nextSet: B2TelcSpezialSet | null;
  onBack: () => void;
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

  // Reset cleanly whenever set changes
  useEffect(() => {
    stopGermanSpeech();
    clearFlash();
    setAnswers({});
    setEvalResult(null);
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
        const occurrenceIdx = seenGapOccurrences.get(gapNum) ?? 0;
        seenGapOccurrences.set(gapNum, occurrenceIdx + 1);
        const isFirstOccurrence = occurrenceIdx === 0;
        const chosen = answers[gapNum] as string | undefined;
        let displayWord = `[${gapNum}]`;
        let stateClass =
          activeGapNumber === gapNum
            ? 'border-[#C81E1E] bg-rose-50 text-[#C81E1E] ring-2 ring-[#C81E1E]/25'
            : chosen
              ? 'border-[#0B1426] bg-[#0B1426] text-white'
              : 'border-slate-300 bg-slate-100 text-[#0B1426] hover:border-[#0B1426]';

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
          const ev = evalResult.items.find((i) => i.key === String(gapNum));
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
              : 'border-amber-400 bg-amber-100 text-[#0B1426]';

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
                      : 'bg-[#0B1426] text-[#FBBF24]'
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
            onClick={() => setActiveGapNumber(gapNum)}
            className={`mx-1 inline-flex items-center rounded-lg border px-2 py-0.5 text-xs sm:text-sm font-extrabold tabular-nums transition-all cursor-pointer align-baseline ${stateClass}`}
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

  const handleSelectLesen1 = (textId: number, key: B2TelcSpezialHeadingKey) => {
    if (evalResult) return;
    setAnswers((prev) => {
      const next = { ...prev };
      if (next[textId] === key) {
        delete next[textId];
        return next;
      }
      for (const existing of Object.keys(next)) {
        if (next[Number(existing)] === key) delete next[Number(existing)];
      }
      next[textId] = key;
      return next;
    });
  };

  const handleSelectSb2 = (gapNum: number, wordKey: B2TelcSpezialSb2WordKey) => {
    if (evalResult) return;
    setAnswers((prev) => {
      const next = { ...prev };
      if (next[gapNum] === wordKey) {
        delete next[gapNum];
        return next;
      }
      for (const existing of Object.keys(next)) {
        if (next[Number(existing)] === wordKey) delete next[Number(existing)];
      }
      next[gapNum] = wordKey;
      return next;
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
    setTimerRunning(false);
    if (examSet.part === 'hoeren') {
      setShowTranscript(true);
    }
    onEvaluated(result);
    setMobilePane('right');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReset = () => {
    stopGermanSpeech();
    clearFlash();
    setIsSpeaking(false);
    setAnswers({});
    setEvalResult(null);
    setShowTranscript(false);
    setSecondsLeft(examSet.durationMinutes * 60);
    setTimerRunning(true);
  };

  const handleShowInText = (anchorId: string) => {
    jumpToEvidence(anchorId, () => {
      setMobilePane('left');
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

  return (
    <div data-testid="b2-spezial-runner" className="space-y-4">
      {/* STICKY SPLIT-SCREEN TOP BAR */}
      <header className="sticky top-[62px] z-20 rounded-2xl border border-[#FBBF24]/45 bg-[#0B1426] px-4 py-3 text-white shadow-md">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            {!hideBackButton && (
              <button
                type="button"
                data-testid="b2-spezial-runner-back-btn"
                onClick={() => {
                  stopGermanSpeech();
                  onBack();
                }}
                className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.08] hover:bg-white/15 px-3 text-xs font-extrabold text-white transition-colors cursor-pointer shrink-0"
              >
                <ArrowLeft className="h-4 w-4 text-[#FBBF24]" aria-hidden="true" />
                <span>Alle Sets</span>
              </button>
            )}
            <div className="min-w-0">
              <p className="text-[11px] font-extrabold text-[#FBBF24] truncate">
                {examSet.collectionLabel} · {partMeta.labelDe}
              </p>
              <h1 className="text-sm sm:text-base font-extrabold text-white truncate">
                {examSet.titleDe}
              </h1>
            </div>
          </div>

          {/* RIGHT TOOLBAR: TIMER + WORT-MARKIEREN + FONT SIZE */}
          <div className="flex flex-wrap items-center gap-2">
            {/* Countdown Timer */}
            <div
              data-testid="b2-spezial-timer"
              className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.08] px-2.5 text-xs font-black tabular-nums"
            >
              <Clock className="h-3.5 w-3.5 text-[#FBBF24]" aria-hidden="true" />
              <span className={secondsLeft <= 120 ? 'text-rose-300' : 'text-white'}>
                {formatSpezialCountdown(secondsLeft)}
              </span>
              <button
                type="button"
                aria-label={timerRunning ? 'Timer pausieren' : 'Timer fortsetzen'}
                onClick={() => setTimerRunning((r) => !r)}
                className="ml-0.5 rounded p-1 text-slate-300 hover:bg-white/10 hover:text-white cursor-pointer"
              >
                {timerRunning ? (
                  <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <Play className="h-3.5 w-3.5" aria-hidden="true" />
                )}
              </button>
            </div>

            {/* Wort-Markieren Toggle */}
            <button
              type="button"
              data-testid="b2-spezial-highlight-toggle"
              aria-pressed={highlightMode}
              onClick={() => setHighlightMode((v) => !v)}
              className={`inline-flex h-9 items-center gap-1.5 rounded-xl border px-3 text-xs font-extrabold transition-colors cursor-pointer ${
                highlightMode
                  ? 'border-[#FBBF24] bg-[#FBBF24] text-[#0B1426]'
                  : 'border-white/15 bg-white/[0.06] text-slate-200 hover:bg-white/12'
              }`}
            >
              <Highlighter className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Wort-Markieren: {highlightMode ? 'AN' : 'AUS'}</span>
            </button>

            {highlightedWords.length > 0 && (
              <button
                type="button"
                data-testid="b2-spezial-clear-highlights"
                onClick={() => setHighlightedWords([])}
                className="inline-flex h-9 items-center gap-1 rounded-xl border border-rose-400/40 bg-rose-500/15 px-2.5 text-xs font-bold text-rose-200 hover:bg-rose-500/25 cursor-pointer tabular-nums"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{highlightedWords.length}</span>
              </button>
            )}

            {/* Font scale */}
            <div className="hidden sm:inline-flex h-9 items-center rounded-xl border border-white/15 bg-white/[0.06] p-0.5">
              {(['sm', 'md', 'lg'] as FontScale[]).map((sc) => (
                <button
                  key={sc}
                  type="button"
                  aria-label={`Schriftgröße ${sc}`}
                  onClick={() => setFontScale(sc)}
                  className={`rounded-lg px-2 py-1 text-xs font-extrabold cursor-pointer ${
                    fontScale === sc
                      ? 'bg-white text-[#0B1426]'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {sc === 'sm' ? 'A-' : sc === 'md' ? 'A' : 'A+'}
                </button>
              ))}
            </div>
          </div>
        </div>
      </header>

      {/* MOBILE PANE SWITCHER */}
      <div className="grid grid-cols-2 gap-2 lg:hidden">
        <button
          type="button"
          onClick={() => setMobilePane('left')}
          className={`min-h-[42px] rounded-xl text-xs font-extrabold transition-colors cursor-pointer ${
            mobilePane === 'left'
              ? 'bg-[#0B1426] text-[#FBBF24]'
              : 'border border-slate-200 bg-white text-slate-700'
          }`}
        >
          {examSet.part === 'hoeren' ? 'Audio & Hörtext' : 'Text (Absätze [1], [2]...)'}
        </button>
        <button
          type="button"
          onClick={() => setMobilePane('right')}
          className={`min-h-[42px] rounded-xl text-xs font-extrabold transition-colors cursor-pointer tabular-nums ${
            mobilePane === 'right'
              ? 'bg-[#0B1426] text-[#FBBF24]'
              : 'border border-slate-200 bg-white text-slate-700'
          }`}
        >
          Aufgaben ({answeredCount}/{totalQuestions})
        </button>
      </div>

      {/* SPLIT-SCREEN WORKSPACE (LEFT: TEXT/AUDIO, RIGHT: TASKS & GREEN EVALUATION) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* LEFT PANE */}
        <section
          data-testid="b2-spezial-left-pane"
          className={`lg:col-span-6 xl:col-span-7 space-y-4 lg:max-h-[calc(100vh-195px)] lg:overflow-y-auto lg:pr-1 ${
            mobilePane === 'left' ? 'block' : 'hidden lg:block'
          }`}
        >
          {/* Instruction Strip */}
          <div className="rounded-2xl border border-slate-200 bg-white p-4 space-y-1.5 shadow-2xs">
            <p className="text-xs sm:text-sm font-semibold text-[#0B1426] leading-relaxed">
              {examSet.instructionDe}
            </p>
            <p dir="rtl" className="text-xs font-semibold text-[#B45309] text-right">
              {examSet.instructionAr}
            </p>
            {highlightMode && examSet.part !== 'hoeren' && (
              <p className="text-[11px] font-medium text-slate-500 pt-1">
                Tipp: Klicke auf ein beliebiges Wort im Text, um es direkt gelb zu markieren.
              </p>
            )}
          </div>

          {/* LESEN TEIL 1: 5 TEXTS WITH NUMBERED PARAGRAPHS [1], [2]... */}
          {examSet.part === 'lesen-1' && (
            <div className="space-y-4">
              {examSet.texts.map((textItem) => {
                const numbered = buildNumberedParagraphs(textItem.paragraphs);
                const chosen = answers[textItem.id] as B2TelcSpezialHeadingKey | undefined;
                const ev = evalByKey.get(String(textItem.id));
                return (
                  <article
                    key={textItem.id}
                    data-testid={`b2-spezial-l1-text-${textItem.id}`}
                    className={`rounded-2xl border bg-white p-5 shadow-2xs space-y-3 ${
                      ev
                        ? ev.isCorrect
                          ? 'border-emerald-300 bg-emerald-50/30'
                          : 'border-rose-300 bg-rose-50/20'
                        : 'border-slate-200'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-2.5">
                      <span className="inline-flex items-center gap-2 font-display text-sm font-black text-[#0B1426]">
                        <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-[#0B1426] text-xs font-black text-[#FBBF24] tabular-nums">
                          {textItem.id}
                        </span>
                        <span>Text {textItem.id}</span>
                      </span>
                      {chosen && (
                        <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-extrabold text-[#0B1426]">
                          Gewählt: {chosen.toUpperCase()}
                        </span>
                      )}
                    </div>
                    <div className={`space-y-3 text-slate-800 ${textSizeClass}`}>
                      {numbered.map((para) => (
                        <p key={para.index}>
                          <span className="mr-2 inline-block rounded bg-slate-100 px-1.5 py-0.5 text-xs font-black text-[#0B1426] tabular-nums select-none">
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
                  </article>
                );
              })}
            </div>
          )}

          {/* LESEN TEIL 2: FULL ARTICLE WITH NUMBERED PARAGRAPHS [1]..[5] */}
          {examSet.part === 'lesen-2' && (
            <article className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-2xs space-y-4">
              <div className="border-b border-slate-100 pb-3 space-y-1">
                <h2 className="font-display text-xl sm:text-2xl font-extrabold text-[#0B1426] leading-snug">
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
                      <span className="mr-2 inline-block rounded bg-[#0B1426] px-1.5 py-0.5 text-xs font-black text-[#FBBF24] tabular-nums select-none">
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

          {/* LESEN TEIL 3: 12 INFO NOTICES (a-l) */}
          {examSet.part === 'lesen-3' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {examSet.notices.map((notice, idx) => (
                <article
                  key={notice.key}
                  className="rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs space-y-2"
                >
                  <div className="flex items-center gap-2">
                    <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#0B1426] text-xs font-black uppercase text-[#FBBF24]">
                      {notice.key}
                    </span>
                    <h3 className="text-sm font-extrabold text-[#0B1426] leading-snug">
                      {notice.title}
                    </h3>
                  </div>
                  <p className={`text-slate-700 ${textSizeClass}`}>
                    <span className="mr-1.5 inline-block rounded bg-slate-100 px-1.5 py-0.5 text-[11px] font-black text-slate-600 tabular-nums select-none">
                      [{idx + 1}]
                    </span>
                    <EvidenceHighlightedText
                      text={notice.text}
                      anchors={evidenceData.anchorsByScope.get(`l3-${notice.key}`) ?? []}
                      activeAnchorId={activeAnchorId}
                      renderInnerText={(slice, keyPfx) =>
                        renderHighlightableText(slice, keyPfx)
                      }
                      keyPrefix={`l3-${notice.key}`}
                    />
                  </p>
                </article>
              ))}
            </div>
          )}

          {/* SPRACHBAUSTEINE TEIL 1 & 2: NUMBERED PARAGRAPHS WITH INLINE GAP BUTTONS */}
          {(examSet.part === 'sprachbausteine-1' ||
            examSet.part === 'sprachbausteine-2') && (
            <article className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-2xs space-y-4">
              <div className="border-b border-slate-100 pb-3">
                <h2 className="font-display text-lg sm:text-xl font-extrabold text-[#0B1426]">
                  {examSet.textTitle}
                </h2>
              </div>
              <div className={`space-y-4 text-slate-800 ${textSizeClass}`}>
                {buildNumberedParagraphs(examSet.paragraphs).map((para) => (
                  <p key={para.index}>
                    <span className="mr-2 inline-block rounded bg-[#0B1426] px-1.5 py-0.5 text-xs font-black text-[#FBBF24] tabular-nums select-none">
                      {para.marker}
                    </span>
                    {renderGapParagraph(para.text, para.index)}
                  </p>
                ))}
              </div>
            </article>
          )}

          {/* HÖREN TEIL 1, 2 & 3: AUDIO PLAYER (de-DE) + TRANSCRIPT */}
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
                    Natürliche deutsche Sprachausgabe (de-DE) · Klar &amp; ohne Überlappung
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
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs space-y-1.5"
                >
                  <p className="text-xs sm:text-sm font-extrabold text-[#0B1426]">
                    Prüfungsmodus aktiv: Das Hörtext-Transkript wird erst nach Klick auf „Prüfung auswerten“ angezeigt.
                  </p>
                  <p dir="rtl" className="text-xs font-semibold text-amber-800 text-right">
                    وضع الامتحان مفعّل: يظهر النص المكتوب للتسجيل الصوتي فقط بعد الضغط على «تصحيح الامتحان».
                  </p>
                </div>
              ) : (
                showTranscript && (
                  <article
                    data-testid="b2-spezial-hoeren-transcript"
                    className="rounded-2xl border border-emerald-200 bg-white p-5 shadow-2xs space-y-3"
                  >
                    <h3 className="text-sm font-extrabold text-emerald-900">
                      Hörtext-Transkript (Absätze [1], [2], [3]…)
                    </h3>
                    <div className={`space-y-3 text-slate-800 ${textSizeClass}`}>
                      {buildNumberedParagraphs(examSet.transcriptParagraphs).map((para) => (
                        <p key={para.index}>
                          <span className="mr-2 inline-block rounded bg-slate-100 px-1.5 py-0.5 text-xs font-black text-[#0B1426] tabular-nums select-none">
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

        {/* RIGHT PANE: TASKS & GREEN EVALUATION */}
        <section
          data-testid="b2-spezial-right-pane"
          className={`lg:col-span-6 xl:col-span-5 space-y-4 lg:max-h-[calc(100vh-195px)] lg:overflow-y-auto lg:pl-1 ${
            mobilePane === 'right' ? 'block' : 'hidden lg:block'
          }`}
        >
          {/* GREEN EVALUATION RESULT BANNER */}
          {evalResult && (
            <div
              data-testid="b2-spezial-eval-summary"
              className={`rounded-2xl border-2 p-4 sm:p-5 space-y-3 shadow-xs ${
                evalResult.passed
                  ? 'border-emerald-500 bg-emerald-50 text-emerald-950'
                  : 'border-emerald-300 bg-emerald-50/75 text-[#0B1426]'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <CheckCircle2
                    className="h-5 w-5 text-emerald-600 shrink-0"
                    aria-hidden="true"
                  />
                  <h2 className="font-display text-base sm:text-lg font-black text-emerald-900">
                    Auswertung · {evalResult.passed ? 'Bestanden!' : 'Ausgewertet'}
                  </h2>
                </div>
                <span className="rounded-lg bg-emerald-600 px-3 py-1 text-sm font-black text-white tabular-nums">
                  {formatPointsGerman(evalResult.earnedPoints)} /{' '}
                  {formatPointsGerman(evalResult.maxPoints)} Pkt. ({evalResult.percentage} %)
                </span>
              </div>

              <p className="text-xs sm:text-sm font-semibold text-emerald-900 tabular-nums">
                {evalResult.correctCount} von {evalResult.totalCount} Aufgaben richtig gelöst ·
                Bestehensgrenze telc B2: 60 %
              </p>

              <div className="flex flex-wrap items-center gap-2 pt-1">
                <button
                  type="button"
                  data-testid="b2-spezial-retry-btn"
                  onClick={handleReset}
                  className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-emerald-400 bg-white px-3 text-xs font-extrabold text-emerald-900 hover:bg-emerald-100/70 transition-colors cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Nochmal üben</span>
                </button>

                {nextSet && (
                  <button
                    type="button"
                    data-testid="b2-spezial-next-set-btn"
                    onClick={() => onOpenNextSet(nextSet)}
                    className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-[#0B1426] px-3.5 text-xs font-extrabold text-[#FBBF24] hover:bg-[#162647] transition-colors cursor-pointer"
                  >
                    {!(
                      nextButtonUnlockedOverride ??
                      isB2TelcSpezialSetUnlocked(
                        nextSet.setNumber,
                        hasFullAccess,
                        isAdmin
                      )
                    ) && <Lock className="h-3.5 w-3.5" aria-hidden="true" />}
                    <span>{nextButtonLabel ?? `Weiter zu Set ${nextSet.setNumber}`}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>
          )}

          {/* TASK PANEL: LESEN TEIL 1 */}
          {examSet.part === 'lesen-1' && (() => {
            const activeHeadingKeys = B2_TELC_SPEZIAL_HEADING_KEYS.filter(
              (key) => Boolean(examSet.headings[key]?.trim())
            );
            const lastHeadingKey =
              activeHeadingKeys[activeHeadingKeys.length - 1] ?? 'j';

            return (
              <div className="space-y-4">
                {/* Headings Reference Card */}
                <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs space-y-2">
                  <h2 className="text-xs font-black uppercase tracking-wider text-slate-500">
                    Überschriften (a–{lastHeadingKey})
                  </h2>
                  <ul className="space-y-1.5 text-xs sm:text-sm">
                    {activeHeadingKeys.map((key) => (
                      <li key={key} className="flex items-start gap-2 text-slate-800">
                        <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded bg-slate-100 text-[11px] font-black uppercase text-[#0B1426] mt-0.5">
                          {key}
                        </span>
                        <span className="leading-snug">{examSet.headings[key]}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Text 1..5 Assignment Controls */}
                <div className="space-y-3">
                  {examSet.texts.map((textItem) => {
                    const chosen = answers[textItem.id] as B2TelcSpezialHeadingKey | undefined;
                    const ev = evalByKey.get(String(textItem.id));
                    return (
                      <div
                        key={textItem.id}
                        className={`rounded-2xl border p-4 shadow-2xs space-y-2.5 ${
                          ev
                            ? ev.isCorrect
                              ? 'border-emerald-400 bg-emerald-50/70'
                              : 'border-rose-300 bg-rose-50/60'
                            : 'border-slate-200 bg-white'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-sm font-extrabold text-[#0B1426]">
                            Text {textItem.id} → Überschrift wählen
                          </span>
                          {ev && (
                            <span
                              className={`inline-flex items-center gap-1 text-xs font-extrabold ${
                                ev.isCorrect ? 'text-emerald-700' : 'text-rose-700'
                              }`}
                            >
                              {ev.isCorrect ? (
                                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                              ) : (
                                <XCircle className="h-4 w-4" aria-hidden="true" />
                              )}
                              Lösung: {ev.correctAnswer}
                            </span>
                          )}
                        </div>

                        <div className="grid grid-cols-5 gap-1.5">
                          {activeHeadingKeys.map((key) => {
                          const isSelected = chosen === key;
                          const isRight = evalResult && textItem.solution === key;
                          return (
                            <button
                              key={key}
                              type="button"
                              disabled={Boolean(evalResult)}
                              data-testid={`l1-t${textItem.id}-opt-${key}`}
                              onClick={() => handleSelectLesen1(textItem.id, key)}
                              className={`min-h-[38px] rounded-lg border text-xs font-black uppercase transition-colors cursor-pointer ${
                                isRight
                                  ? 'border-emerald-600 bg-emerald-600 text-white'
                                  : isSelected
                                    ? evalResult
                                      ? 'border-rose-500 bg-rose-500 text-white'
                                      : 'border-[#0B1426] bg-[#0B1426] text-[#FBBF24]'
                                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-[#0B1426]'
                              }`}
                            >
                              {key}
                            </button>
                          );
                        })}
                      </div>

                      {ev && evidenceData.feedbackByKey.get(String(textItem.id)) && (
                        <EvidenceExplanationBox
                          feedback={evidenceData.feedbackByKey.get(String(textItem.id))!}
                          isCorrect={ev.isCorrect}
                          onShowInText={handleShowInText}
                        />
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
            );
          })()}

          {/* TASK PANEL: LESEN TEIL 2 */}
          {examSet.part === 'lesen-2' && (
            <div className="space-y-3.5">
              {examSet.questions.map((q) => {
                const chosen = answers[q.number] as B2TelcSpezialMcKey | undefined;
                const ev = evalByKey.get(String(q.number));
                return (
                  <div
                    key={q.number}
                    className={`rounded-2xl border p-4 shadow-2xs space-y-3 ${
                      ev
                        ? ev.isCorrect
                          ? 'border-emerald-400 bg-emerald-50/70'
                          : 'border-rose-300 bg-rose-50/60'
                        : 'border-slate-200 bg-white'
                    }`}
                  >
                    <p className="text-sm font-extrabold text-[#0B1426] leading-snug">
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
                                    : 'border-[#0B1426] bg-[#0B1426] text-white'
                                  : 'border-slate-200 bg-slate-50/80 text-slate-800 hover:border-[#0B1426]'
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
            </div>
          )}

          {/* TASK PANEL: LESEN TEIL 3 */}
          {examSet.part === 'lesen-3' && (
            <div className="space-y-3">
              {examSet.situations.map((sit) => {
                const chosen = answers[sit.number] as B2TelcSpezialLesen3Key | undefined;
                const ev = evalByKey.get(String(sit.number));
                return (
                  <div
                    key={sit.number}
                    className={`rounded-2xl border p-4 shadow-2xs space-y-2.5 ${
                      ev
                        ? ev.isCorrect
                          ? 'border-emerald-400 bg-emerald-50/70'
                          : 'border-rose-300 bg-rose-50/60'
                        : 'border-slate-200 bg-white'
                    }`}
                  >
                    <p className="text-xs sm:text-sm font-bold text-[#0B1426] leading-snug">
                      <span className="mr-1.5 font-black text-[#C81E1E] tabular-nums">
                        {sit.number}.
                      </span>
                      {sit.situation}
                    </p>
                    <div className="flex flex-wrap gap-1">
                      {B2_TELC_SPEZIAL_LESEN3_KEYS.map((key) => {
                        const isSelected = chosen === key;
                        const isRight = evalResult && sit.solution === key;
                        return (
                          <button
                            key={key}
                            type="button"
                            disabled={Boolean(evalResult)}
                            data-testid={`l3-s${sit.number}-opt-${key}`}
                            onClick={() =>
                              setAnswers((prev) => ({ ...prev, [sit.number]: key }))
                            }
                            className={`h-8 min-w-[32px] px-2 rounded-lg border text-xs font-black uppercase transition-colors cursor-pointer ${
                              isRight
                                ? 'border-emerald-600 bg-emerald-600 text-white'
                                : isSelected
                                  ? evalResult
                                    ? 'border-rose-500 bg-rose-500 text-white'
                                    : 'border-[#0B1426] bg-[#0B1426] text-[#FBBF24]'
                                  : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-[#0B1426]'
                            }`}
                          >
                            {key}
                          </button>
                        );
                      })}
                    </div>
                    {ev && evidenceData.feedbackByKey.get(String(sit.number)) && (
                      <EvidenceExplanationBox
                        feedback={evidenceData.feedbackByKey.get(String(sit.number))!}
                        isCorrect={ev.isCorrect}
                        onShowInText={handleShowInText}
                      />
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {/* TASK PANEL: SPRACHBAUSTEINE TEIL 1 */}
          {examSet.part === 'sprachbausteine-1' && (
            <div className="space-y-3">
              {examSet.gaps.map((gap) => {
                const chosen = answers[gap.gapNumber] as B2TelcSpezialMcKey | undefined;
                const ev = evalByKey.get(String(gap.gapNumber));
                return (
                  <div
                    key={gap.gapNumber}
                    className={`rounded-2xl border p-3.5 shadow-2xs space-y-2 ${
                      ev
                        ? ev.isCorrect
                          ? 'border-emerald-400 bg-emerald-50/70'
                          : 'border-rose-300 bg-rose-50/60'
                        : activeGapNumber === gap.gapNumber
                          ? 'border-[#0B1426] bg-white ring-1 ring-[#0B1426]/20'
                          : 'border-slate-200 bg-white'
                    }`}
                  >
                    <p className="text-xs font-black text-[#0B1426] tabular-nums">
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
                                    : 'border-[#0B1426] bg-[#0B1426] text-[#FBBF24]'
                                  : 'border-slate-200 bg-slate-50 text-slate-800 hover:border-[#0B1426]'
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
            </div>
          )}

          {/* TASK PANEL: SPRACHBAUSTEINE TEIL 2 */}
          {examSet.part === 'sprachbausteine-2' && (
            <div className="space-y-4">
              {/* Gap Selector Strip */}
              <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs space-y-2.5">
                <p className="text-xs font-black uppercase tracking-wider text-slate-500">
                  1. Lücke wählen (31–40)
                </p>
                <div className="grid grid-cols-5 gap-1.5">
                  {examSet.gaps.map((gap) => {
                    const chosen = answers[gap.gapNumber] as
                      | B2TelcSpezialSb2WordKey
                      | undefined;
                    const ev = evalByKey.get(String(gap.gapNumber));
                    return (
                      <button
                        key={gap.gapNumber}
                        type="button"
                        onClick={() => setActiveGapNumber(gap.gapNumber)}
                        className={`min-h-[38px] rounded-lg border text-xs font-black tabular-nums transition-colors cursor-pointer ${
                          ev
                            ? ev.isCorrect
                              ? 'border-emerald-500 bg-emerald-100 text-emerald-900'
                              : 'border-rose-400 bg-rose-100 text-rose-900'
                            : activeGapNumber === gap.gapNumber
                              ? 'border-[#C81E1E] bg-[#C81E1E] text-white'
                              : chosen
                                ? 'border-[#0B1426] bg-[#0B1426] text-[#FBBF24]'
                                : 'border-slate-200 bg-slate-50 text-slate-700'
                        }`}
                      >
                        {gap.gapNumber}
                        {chosen ? `·${chosen.toUpperCase()}` : ''}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 15-Word Bank */}
              <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs space-y-2.5">
                <p className="text-xs font-black uppercase tracking-wider text-slate-500">
                  2. Passendes Wort für Lücke [{activeGapNumber}] anklicken (a–o)
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
                  {B2_TELC_SPEZIAL_SB2_KEYS.map((key) => {
                    const usedByGap = Object.entries(answers).find(
                      ([, v]) => v === key
                    )?.[0];
                    const isForCurrent =
                      answers[activeGapNumber] === key;
                    return (
                      <button
                        key={key}
                        type="button"
                        disabled={Boolean(evalResult)}
                        data-testid={`sb2-word-${key}`}
                        onClick={() => handleSelectSb2(activeGapNumber, key)}
                        className={`min-h-[38px] rounded-xl border px-2.5 py-1.5 text-left text-xs font-bold transition-colors cursor-pointer flex items-center justify-between gap-1 ${
                          isForCurrent
                            ? 'border-[#0B1426] bg-[#0B1426] text-[#FBBF24]'
                            : usedByGap
                              ? 'border-slate-200 bg-slate-100 text-slate-400 line-through'
                              : 'border-slate-200 bg-slate-50 text-slate-800 hover:border-[#0B1426]'
                        }`}
                      >
                        <span className="truncate">
                          <strong className="uppercase mr-1">{key})</strong>
                          {examSet.wordBank[key]}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {evalResult && (
                <div className="space-y-2.5">
                  {evalResult.items.map((ev) => {
                    const fb = evidenceData.feedbackByKey.get(ev.key);
                    if (!fb) return null;
                    return (
                      <div key={ev.key} className="space-y-1">
                        <p className="text-xs font-black text-[#0B1426] px-1">
                          {ev.label}
                        </p>
                        <EvidenceExplanationBox
                          feedback={fb}
                          isCorrect={ev.isCorrect}
                          onShowInText={handleShowInText}
                        />
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* TASK PANEL: HÖREN TEIL 1, 2 & 3 (RICHTIG + / FALSCH -) */}
          {examSet.part === 'hoeren' && (
            <div className="space-y-3">
              {examSet.items.map((item) => {
                const chosen = answers[item.number] as boolean | undefined;
                const ev = evalByKey.get(String(item.number));
                return (
                  <div
                    key={item.number}
                    className={`rounded-2xl border p-4 shadow-2xs space-y-3 ${
                      ev
                        ? ev.isCorrect
                          ? 'border-emerald-400 bg-emerald-50/70'
                          : 'border-rose-300 bg-rose-50/60'
                        : 'border-slate-200 bg-white'
                    }`}
                  >
                    <p className="text-xs sm:text-sm font-bold text-[#0B1426] leading-snug">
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
                                    : 'border-[#0B1426] bg-[#0B1426] text-[#FBBF24]'
                                  : 'border-slate-200 bg-slate-50 text-slate-800 hover:border-[#0B1426]'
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
            </div>
          )}

          {/* STICKY EVALUATE BAR */}
          {!evalResult && (
            <div className="sticky bottom-2 rounded-2xl border border-emerald-200 bg-white/95 backdrop-blur-xs p-3.5 shadow-md flex items-center justify-between gap-3">
              <span className="text-xs font-extrabold text-slate-600 tabular-nums">
                {answeredCount} / {totalQuestions} beantwortet
              </span>
              <button
                type="button"
                data-testid="b2-spezial-evaluate-btn"
                onClick={handleEvaluate}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 px-5 py-2.5 text-sm font-black text-white shadow-xs transition-colors cursor-pointer"
              >
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                <span>Prüfung auswerten · تصحيح الامتحان</span>
              </button>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
