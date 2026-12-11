import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Eraser,
  Eye,
  EyeOff,
  Headphones,
  Highlighter,
  Lock,
  MessageSquare,
  Pause,
  PenTool,
  Play,
  Puzzle,
  RotateCcw,
  Shuffle,
  Square,
  Volume2,
  XCircle,
} from 'lucide-react';
import { B1_TELC_SPEZIAL_SETS } from '../../data/b1TelcSpezialCatalog';
import type {
  B1SpezialFullEval,
  B1SpezialHeadingKey,
  B1SpezialLesen3Key,
  B1SpezialMcKey,
  B1SpezialTabId,
  B1SpezialTrueFalseKey,
  B1SpezialUserAnswers,
  B1SpezialWordBankKey,
  B1TelcSpezialSet,
} from '../../types/b1TelcSpezial';
import {
  B1_SPEZIAL_HEADING_KEYS,
  B1_SPEZIAL_NOTICE_KEYS,
  B1_SPEZIAL_TABS,
  B1_SPEZIAL_WORDBANK_KEYS,
  countGermanWords,
  createEmptyB1SpezialAnswers,
  evaluateB1TelcSpezialFullSet,
  evaluateB1TelcSpezialSection,
  formatB1PointsGerman,
  formatCountdownMmSs,
  isB1TelcSpezialSetUnlocked,
  splitParagraphWithEvidence,
} from '../../utils/b1TelcSpezialLogic';

export interface B1TelcSpezialRunnerProps {
  examSet: B1TelcSpezialSet;
  initialTab?: B1SpezialTabId;
  hasFullAccess: boolean;
  isAdmin?: boolean;
  onBack: () => void;
  onSelectSet: (targetSet: B1TelcSpezialSet) => void;
  onPickRandomSet: () => void;
  onEvaluated?: (result: B1SpezialFullEval) => void;
}

const TAB_ICONS: Record<B1SpezialTabId, typeof BookOpen> = {
  'lesen-1': BookOpen,
  'lesen-2': BookOpen,
  'lesen-3': BookOpen,
  'sb-1': Puzzle,
  'sb-2': Puzzle,
  hoeren: Headphones,
  schreiben: PenTool,
  sprechen: MessageSquare,
};

export function B1TelcSpezialRunner({
  examSet,
  initialTab = 'lesen-1',
  hasFullAccess,
  isAdmin = false,
  onBack,
  onSelectSet,
  onPickRandomSet,
  onEvaluated,
}: B1TelcSpezialRunnerProps) {
  const [activeTab, setActiveTab] = useState<B1SpezialTabId>(initialTab);
  const [answers, setAnswers] = useState<B1SpezialUserAnswers>(() =>
    createEmptyB1SpezialAnswers()
  );
  const [evaluatedTabs, setEvaluatedTabs] = useState<Record<string, boolean>>({});
  const [fullEvaluated, setFullEvaluated] = useState(false);

  // Interactive paragraph marker focus & word highlighter
  const [activeParagraphKey, setActiveParagraphKey] = useState<string | null>(null);
  const [highlightMode, setHighlightMode] = useState(false);
  const [markedTokens, setMarkedTokens] = useState<Record<string, boolean>>({});

  // Countdown Timer (90 min written default)
  const [secondsLeft, setSecondsLeft] = useState(examSet.writtenDurationMinutes * 60);
  const [timerRunning, setTimerRunning] = useState(false);

  // Hören TTS & transcript state
  const [speechRate, setSpeechRate] = useState<0.85 | 1.0>(1.0);
  const [playingAudioId, setPlayingAudioId] = useState<string | null>(null);
  const [openTranscripts, setOpenTranscripts] = useState<Record<string, boolean>>({});

  // Schreiben user draft + collapsible DE/AR Musterbrief
  const [letterDraft, setLetterDraft] = useState('');
  const [showModelLetter, setShowModelLetter] = useState(false);

  // Sprechen collapsible dialogues
  const [openDialogues, setOpenDialogues] = useState<Record<string, boolean>>({
    t1: false,
    t2: false,
    t3: false,
  });

  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

  // Reset state cleanly when switching sets
  useEffect(() => {
    stopAudio();
    setActiveTab(initialTab);
    setAnswers(createEmptyB1SpezialAnswers());
    setEvaluatedTabs({});
    setFullEvaluated(false);
    setActiveParagraphKey(null);
    setMarkedTokens({});
    setSecondsLeft(examSet.writtenDurationMinutes * 60);
    setTimerRunning(false);
    setOpenTranscripts({});
    setLetterDraft('');
    setShowModelLetter(false);
  }, [examSet.id, examSet.writtenDurationMinutes, initialTab]);

  // Countdown tick
  useEffect(() => {
    if (!timerRunning) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning]);

  // Stop speech synthesis on unmount
  useEffect(() => {
    return () => {
      stopAudio();
    };
  }, []);

  const stopAudio = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    utteranceRef.current = null;
    setPlayingAudioId(null);
  };

  const playGermanAudio = (audioId: string, textToSpeak: string) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    stopAudio();
    const utterance = new SpeechSynthesisUtterance(textToSpeak);
    utterance.lang = 'de-DE';
    utterance.rate = speechRate;
    const voices = window.speechSynthesis.getVoices();
    const germanVoice =
      voices.find((v) => v.lang.toLowerCase().startsWith('de-de')) ??
      voices.find((v) => v.lang.toLowerCase().startsWith('de'));
    if (germanVoice) {
      utterance.voice = germanVoice;
    }
    utterance.onend = () => setPlayingAudioId(null);
    utterance.onerror = () => setPlayingAudioId(null);
    utteranceRef.current = utterance;
    setPlayingAudioId(audioId);
    window.speechSynthesis.speak(utterance);
  };

  const toggleTokenHighlight = (tokenId: string) => {
    if (!highlightMode) return;
    setMarkedTokens((prev) => {
      const next = { ...prev };
      if (next[tokenId]) {
        delete next[tokenId];
      } else {
        next[tokenId] = true;
      }
      return next;
    });
  };

  const markedCount = Object.keys(markedTokens).length;

  const fullEval = useMemo(
    () => evaluateB1TelcSpezialFullSet(examSet, answers),
    [examSet, answers]
  );

  const isCurrentTabEvaluated =
    fullEvaluated || Boolean(evaluatedTabs[activeTab]);

  const currentSectionEval = useMemo(() => {
    if (activeTab === 'schreiben' || activeTab === 'sprechen') return null;
    return evaluateB1TelcSpezialSection(examSet, activeTab, answers);
  }, [examSet, activeTab, answers]);

  const handleEvaluateCurrentTab = () => {
    if (activeTab === 'schreiben' || activeTab === 'sprechen') return;
    setEvaluatedTabs((prev) => ({ ...prev, [activeTab]: true }));
    const res = evaluateB1TelcSpezialFullSet(examSet, answers);
    onEvaluated?.(res);
  };

  const handleEvaluateFullExam = () => {
    setFullEvaluated(true);
    setEvaluatedTabs({
      'lesen-1': true,
      'lesen-2': true,
      'lesen-3': true,
      'sb-1': true,
      'sb-2': true,
      hoeren: true,
    });
    const res = evaluateB1TelcSpezialFullSet(examSet, answers);
    onEvaluated?.(res);
  };

  const handleResetCurrentTab = () => {
    setEvaluatedTabs((prev) => ({ ...prev, [activeTab]: false }));
    setFullEvaluated(false);
    if (activeTab === 'lesen-1') {
      setAnswers((p) => ({ ...p, lesen1: {} }));
    } else if (activeTab === 'lesen-2') {
      setAnswers((p) => ({ ...p, lesen2: {} }));
    } else if (activeTab === 'lesen-3') {
      setAnswers((p) => ({ ...p, lesen3: {} }));
    } else if (activeTab === 'sb-1') {
      setAnswers((p) => ({ ...p, sb1: {} }));
    } else if (activeTab === 'sb-2') {
      setAnswers((p) => ({ ...p, sb2: {} }));
    } else if (activeTab === 'hoeren') {
      setAnswers((p) => ({ ...p, hoeren: {} }));
    } else if (activeTab === 'schreiben') {
      setLetterDraft('');
    }
  };

  /**
   * Renders text with clickable word-level highlighting when Wort-Markieren is active.
   */
  const renderInteractiveWords = (text: string, prefixKey: string) => {
    if (!highlightMode && markedCount === 0) {
      return text;
    }
    const tokens = text.split(/(\s+)/);
    return tokens.map((tok, idx) => {
      if (!tok.trim()) return tok;
      const tokenId = `${prefixKey}-w-${idx}`;
      const isMarked = Boolean(markedTokens[tokenId]);
      if (!highlightMode && !isMarked) return tok;
      return (
        <span
          key={tokenId}
          role={highlightMode ? 'button' : undefined}
          tabIndex={highlightMode ? 0 : undefined}
          onClick={() => toggleTokenHighlight(tokenId)}
          onKeyDown={(e) => {
            if (highlightMode && (e.key === 'Enter' || e.key === ' ')) {
              e.preventDefault();
              toggleTokenHighlight(tokenId);
            }
          }}
          className={`rounded px-0.5 transition-colors ${
            isMarked
              ? 'bg-amber-200 text-[#0B1426] font-semibold'
              : highlightMode
                ? 'hover:bg-amber-100 cursor-pointer'
                : ''
          }`}
        >
          {tok}
        </span>
      );
    });
  };

  /**
   * Renders a Lesen 2 paragraph with automatic Belegstellen-Markierung once evaluated,
   * plus word highlighting when highlight mode is active.
   */
  const renderLesen2Paragraph = (paragraph: string, pIndex: number) => {
    const showEvidence = isCurrentTabEvaluated;
    if (!showEvidence) {
      return renderInteractiveWords(paragraph, `l2-p${pIndex}`);
    }
    const evidences = examSet.lesen2.questions.map((q) => ({
      number: q.number,
      quote: q.evidenceQuote,
    }));
    const segments = splitParagraphWithEvidence(paragraph, evidences);
    return segments.map((seg, sIdx) => {
      if (seg.matchedQuestionNumber !== null) {
        return (
          <mark
            key={`ev-${pIndex}-${sIdx}`}
            data-testid={`b1-spezial-evidence-q${seg.matchedQuestionNumber}`}
            className="rounded bg-emerald-200/85 px-1 py-0.5 text-emerald-950 font-semibold"
          >
            <span className="inline-block mr-1 rounded bg-emerald-700 px-1 text-[10px] font-black text-white align-middle">
              #{seg.matchedQuestionNumber}
            </span>
            {seg.text}
          </mark>
        );
      }
      return (
        <span key={`txt-${pIndex}-${sIdx}`}>
          {renderInteractiveWords(seg.text, `l2-p${pIndex}-s${sIdx}`)}
        </span>
      );
    });
  };

  /**
   * Renders a Sprachbausteine paragraph replacing inline `[21]`..`[40]` tokens with interactive badges.
   */
  const renderClozeParagraph = (
    paragraph: string,
    mode: 'sb1' | 'sb2'
  ) => {
    const parts = paragraph.split(/(\[\d+\])/g);
    return parts.map((chunk, idx) => {
      const match = /^\[(\d+)\]$/.exec(chunk);
      if (!match) return <span key={idx}>{chunk}</span>;
      const num = Number(match[1]);

      if (mode === 'sb1') {
        const gap = examSet.sb1.gaps.find((g) => g.number === num);
        const chosen = answers.sb1[num];
        const chosenText = chosen && gap ? gap.options[chosen] : null;
        const isCorrect = isCurrentTabEvaluated && gap && chosen === gap.solution;
        const isWrong = isCurrentTabEvaluated && gap && chosen !== gap.solution;
        return (
          <span
            key={idx}
            className={`mx-1 inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-xs font-extrabold align-baseline ${
              isCorrect
                ? 'border-emerald-500 bg-emerald-100 text-emerald-900'
                : isWrong
                  ? 'border-rose-400 bg-rose-100 text-rose-900'
                  : chosenText
                    ? 'border-[#0F1B33] bg-blue-50 text-[#0F1B33]'
                    : 'border-amber-400 bg-amber-50 text-amber-900'
            }`}
          >
            <span className="opacity-70">[{num}]</span>
            <span>{chosenText ?? '______'}</span>
          </span>
        );
      }

      const gap = examSet.sb2.gaps.find((g) => g.number === num);
      const chosen = answers.sb2[num];
      const chosenWord = chosen ? examSet.sb2.wordBank[chosen] : null;
      const isCorrect = isCurrentTabEvaluated && gap && chosen === gap.solution;
      const isWrong = isCurrentTabEvaluated && gap && chosen !== gap.solution;
      return (
        <span
          key={idx}
          className={`mx-1 inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-xs font-extrabold align-baseline ${
            isCorrect
              ? 'border-emerald-500 bg-emerald-100 text-emerald-900'
              : isWrong
                ? 'border-rose-400 bg-rose-100 text-rose-900'
                : chosenWord
                  ? 'border-[#0F1B33] bg-blue-50 text-[#0F1B33]'
                  : 'border-amber-400 bg-amber-50 text-amber-900'
          }`}
        >
          <span className="opacity-70">[{num}]</span>
          <span>{chosenWord ?? '______'}</span>
        </span>
      );
    });
  };

  const usedSb2Words = useMemo(() => {
    const map: Record<string, number> = {};
    Object.entries(answers.sb2).forEach(([gapNum, key]) => {
      if (key) map[key] = Number(gapNum);
    });
    return map;
  }, [answers.sb2]);

  const draftWords = countGermanWords(letterDraft);

  return (
    <section
      data-testid="b1-telc-spezial-runner"
      className="mx-auto max-w-6xl space-y-4"
    >
      {/* DARK NAVY TOP CONTROL BAR */}
      <div className="rounded-2xl border-2 border-[#FBBF24]/70 bg-gradient-to-r from-[#0B1426] via-[#0F1B33] to-[#162647] p-4 sm:p-5 text-white shadow-md space-y-3.5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              data-testid="b1-spezial-runner-back-btn"
              onClick={onBack}
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.07] hover:bg-white/15 px-3 py-2 text-xs font-extrabold text-white transition-colors cursor-pointer shrink-0"
            >
              <ArrowLeft className="h-4 w-4 text-[#FBBF24]" aria-hidden="true" />
              <span>Übersicht</span>
            </button>
            <div className="min-w-0">
              <p className="text-[11px] font-black uppercase tracking-wider text-[#FBBF24]">
                ⭐ B1 TELC SPEZIAL · {examSet.code}
              </p>
              <h1 className="font-display text-base sm:text-xl font-black text-white truncate">
                {examSet.titleDe}
              </h1>
            </div>
          </div>

          {/* RIGHT TOOLS: TIMER + HIGHLIGHTER + SCORE */}
          <div className="flex flex-wrap items-center gap-2">
            {/* COUNTDOWN TIMER */}
            <div
              data-testid="b1-spezial-timer"
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.08] px-3 py-1.5 text-xs font-black tabular-nums"
            >
              <Clock className="h-3.5 w-3.5 text-[#FBBF24]" aria-hidden="true" />
              <span>{formatCountdownMmSs(secondsLeft)}</span>
              <button
                type="button"
                aria-label={timerRunning ? 'Timer pausieren' : 'Timer starten'}
                onClick={() => setTimerRunning((r) => !r)}
                className="ml-1 rounded bg-white/15 hover:bg-white/25 p-1 text-white cursor-pointer"
              >
                {timerRunning ? (
                  <Pause className="h-3 w-3" />
                ) : (
                  <Play className="h-3 w-3" />
                )}
              </button>
              <button
                type="button"
                aria-label="Timer zurücksetzen"
                onClick={() => {
                  setTimerRunning(false);
                  setSecondsLeft(examSet.writtenDurationMinutes * 60);
                }}
                className="rounded bg-white/10 hover:bg-white/20 p-1 text-slate-300 cursor-pointer"
              >
                <RotateCcw className="h-3 w-3" />
              </button>
            </div>

            {/* WORT-MARKIER-TOOL */}
            <button
              type="button"
              data-testid="b1-spezial-highlight-toggle"
              aria-pressed={highlightMode}
              onClick={() => setHighlightMode((m) => !m)}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-extrabold transition-colors cursor-pointer ${
                highlightMode
                  ? 'bg-[#FBBF24] text-[#0B1426]'
                  : 'border border-white/15 bg-white/[0.08] text-white hover:bg-white/15'
              }`}
            >
              <Highlighter className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                Wort-Markieren{highlightMode ? ' AN' : ''}
                {markedCount > 0 ? ` (${markedCount})` : ''}
              </span>
            </button>

            {markedCount > 0 && (
              <button
                type="button"
                data-testid="b1-spezial-clear-highlights"
                onClick={() => setMarkedTokens({})}
                className="inline-flex items-center gap-1 rounded-xl border border-white/15 bg-white/[0.06] hover:bg-white/15 px-2.5 py-1.5 text-xs font-bold text-slate-200 cursor-pointer"
              >
                <Eraser className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Löschen</span>
              </button>
            )}

            {/* SCORE BADGE */}
            <div className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-400/35 bg-emerald-500/15 px-3 py-1.5 text-xs font-black text-emerald-200 tabular-nums">
              <span>
                {formatB1PointsGerman(fullEval.pointsEarned)} /{' '}
                {formatB1PointsGerman(fullEval.maxPoints)} Pkt. ({fullEval.percent}%)
              </span>
            </div>
          </div>
        </div>

        {/* QUICK SET SWITCHER + RANDOM SET */}
        <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-white/10">
          <span className="text-[11px] font-black uppercase tracking-wide text-slate-400 mr-1">
            Prüfungssets ({B1_TELC_SPEZIAL_SETS.length}):
          </span>
          <button
            type="button"
            data-testid="b1-spezial-runner-random-btn"
            onClick={onPickRandomSet}
            className="inline-flex items-center gap-1 rounded-lg bg-[#FBBF24] hover:bg-amber-300 px-2.5 py-1 text-[11px] font-black text-[#0B1426] transition-colors cursor-pointer"
          >
            <Shuffle className="h-3 w-3" aria-hidden="true" />
            <span>🎲 Zufälliges Set</span>
          </button>
          {B1_TELC_SPEZIAL_SETS.map((s) => {
            const active = s.id === examSet.id;
            const unlocked = isB1TelcSpezialSetUnlocked(
              s.setNumber,
              hasFullAccess,
              isAdmin
            );
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => onSelectSet(s)}
                className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-extrabold transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#C81E1E] text-white'
                    : unlocked
                      ? 'bg-white/10 text-slate-200 hover:bg-white/20'
                      : 'bg-amber-400/15 text-amber-200 border border-amber-400/30 hover:bg-amber-400/25'
                }`}
              >
                {!unlocked && <Lock className="h-2.5 w-2.5" aria-hidden="true" />}
                <span>
                  Set {String(s.setNumber).padStart(2, '0')} · {s.themeTag}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 8-SECTION EXAM NAVIGATION TABS */}
      <nav
        aria-label="telc B1 Prüfungsteile"
        className="flex flex-wrap gap-1.5 rounded-2xl border border-slate-200 bg-white p-2 shadow-xs"
      >
        {B1_SPEZIAL_TABS.map((tab) => {
          const Icon = TAB_ICONS[tab.id];
          const active = activeTab === tab.id;
          const isEval =
            tab.id !== 'schreiben' &&
            tab.id !== 'sprechen' &&
            (fullEvaluated || Boolean(evaluatedTabs[tab.id]));
          const secResult =
            tab.id !== 'schreiben' && tab.id !== 'sprechen'
              ? fullEval.sections[tab.id]
              : null;

          return (
            <button
              key={tab.id}
              type="button"
              data-testid={`b1-spezial-tab-${tab.id}`}
              aria-current={active ? 'page' : undefined}
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-extrabold transition-colors cursor-pointer ${
                active
                  ? 'bg-[#0F1B33] text-white shadow-xs'
                  : 'bg-slate-50 text-slate-700 hover:bg-slate-100'
              }`}
            >
              <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{tab.shortLabelDe}</span>
              <span
                className={`rounded px-1.5 py-0.5 text-[10px] font-black tabular-nums ${
                  isEval && secResult
                    ? secResult.passed
                      ? 'bg-emerald-500 text-white'
                      : 'bg-amber-500 text-white'
                    : active
                      ? 'bg-white/15 text-[#FBBF24]'
                      : 'bg-slate-200/80 text-slate-600'
                }`}
              >
                {isEval && secResult
                  ? `${secResult.correctCount}/${secResult.totalCount}`
                  : tab.rangeLabel}
              </span>
            </button>
          );
        })}
      </nav>

      {/* GREEN INSTANT EVALUATION BANNER */}
      {isCurrentTabEvaluated && currentSectionEval && (
        <div
          data-testid="b1-spezial-eval-banner"
          className={`rounded-2xl border-2 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
            currentSectionEval.passed
              ? 'border-emerald-500 bg-emerald-50 text-emerald-950'
              : 'border-amber-400 bg-amber-50 text-amber-950'
          }`}
        >
          <div className="flex items-start gap-3">
            <CheckCircle2
              className={`h-6 w-6 shrink-0 mt-0.5 ${
                currentSectionEval.passed ? 'text-emerald-600' : 'text-amber-600'
              }`}
              aria-hidden="true"
            />
            <div className="space-y-0.5">
              <p className="font-display text-base sm:text-lg font-black">
                {currentSectionEval.passed
                  ? 'Sehr gut! Teil bestanden (≥ 60 %)'
                  : 'Auswertung abgeschlossen — schau dir die Erklärungen unten an'}
              </p>
              <p className="text-xs sm:text-sm font-bold">
                Ergebnis: {currentSectionEval.correctCount} von{' '}
                {currentSectionEval.totalCount} Aufgaben richtig ·{' '}
                {formatB1PointsGerman(currentSectionEval.pointsEarned)} /{' '}
                {formatB1PointsGerman(currentSectionEval.maxPoints)} Punkte (
                {currentSectionEval.percent} %)
              </p>
              <p dir="rtl" className="text-xs font-bold text-emerald-800 text-left">
                التصحيح الفوري جاهز مع الشرح بالعربية والألمانية وتظليل مواضع الإجابة في النص.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleResetCurrentTab}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-emerald-300 bg-white px-3.5 py-2 text-xs font-extrabold text-emerald-900 hover:bg-emerald-100 cursor-pointer self-start sm:self-center"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Neu versuchen</span>
          </button>
        </div>
      )}

      {/* ================================================================== */}
      {/* TAB 1: LESEN TEIL 1 (Split-Screen: 5 Texts [1]-[5] | 10 Headings)  */}
      {/* ================================================================== */}
      {activeTab === 'lesen-1' && (
        <div className="space-y-4">
          <div className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-xs sm:text-sm text-slate-700 space-y-1">
            <p className="font-bold text-[#0F1B33]">{examSet.lesen1.instructionDe}</p>
            <p dir="rtl" className="text-xs font-semibold text-amber-800">
              {examSet.lesen1.instructionAr}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
            {/* LEFT PANE: 5 TEXTS WITH CLICKABLE [1]..[5] */}
            <div
              data-testid="b1-spezial-left-pane"
              className="lg:col-span-7 space-y-3"
            >
              {examSet.lesen1.texts.map((item) => {
                const pKey = `l1-${item.number}`;
                const focused = activeParagraphKey === pKey;
                const chosen = answers.lesen1[item.number];
                const isCorrect =
                  isCurrentTabEvaluated && chosen === item.solution;
                const isWrong =
                  isCurrentTabEvaluated && chosen !== item.solution;

                return (
                  <article
                    key={item.number}
                    className={`rounded-2xl border p-4 sm:p-5 bg-white transition-all space-y-2.5 ${
                      focused
                        ? 'border-[#0F1B33] ring-2 ring-[#FBBF24]/50'
                        : isCorrect
                          ? 'border-emerald-400 bg-emerald-50/30'
                          : isWrong
                            ? 'border-rose-300 bg-rose-50/30'
                            : 'border-slate-200'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          setActiveParagraphKey(focused ? null : pKey)
                        }
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F1B33] px-2.5 py-1 text-xs font-black text-[#FBBF24] cursor-pointer"
                      >
                        <span>[{item.number}]</span>
                        <span className="text-white">Text {item.number}</span>
                      </button>

                      <div className="flex items-center gap-2">
                        <label
                          htmlFor={`b1-l1-select-${item.number}`}
                          className="text-xs font-bold text-slate-600"
                        >
                          Überschrift:
                        </label>
                        <select
                          id={`b1-l1-select-${item.number}`}
                          data-testid={`b1-l1-select-${item.number}`}
                          value={chosen ?? ''}
                          onChange={(e) =>
                            setAnswers((prev) => ({
                              ...prev,
                              lesen1: {
                                ...prev.lesen1,
                                [item.number]: (e.target.value ||
                                  undefined) as B1SpezialHeadingKey | undefined,
                              },
                            }))
                          }
                          className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-extrabold text-[#0F1B33] cursor-pointer"
                        >
                          <option value="">– wählen –</option>
                          {B1_SPEZIAL_HEADING_KEYS.map((k) => (
                            <option key={k} value={k}>
                              {k.toUpperCase()}) {examSet.lesen1.headings[k].slice(0, 42)}
                              {examSet.lesen1.headings[k].length > 42 ? '…' : ''}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {item.paragraphs.map((p, idx) => (
                      <p
                        key={idx}
                        className="text-sm leading-relaxed text-slate-800"
                      >
                        {renderInteractiveWords(p, `l1-t${item.number}-p${idx}`)}
                      </p>
                    ))}

                    {isCurrentTabEvaluated && (
                      <div
                        className={`rounded-xl border px-3 py-2.5 text-xs space-y-1 ${
                          isCorrect
                            ? 'border-emerald-300 bg-emerald-50 text-emerald-950'
                            : 'border-rose-300 bg-rose-50 text-rose-950'
                        }`}
                      >
                        <p className="font-extrabold flex items-center gap-1.5">
                          {isCorrect ? (
                            <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                          ) : (
                            <XCircle className="h-4 w-4 text-rose-600" />
                          )}
                          <span>
                            Lösung: {item.solution.toUpperCase()}) —{' '}
                            {examSet.lesen1.headings[item.solution]}
                          </span>
                        </p>
                        <p>{item.explanationDe}</p>
                        <p dir="rtl" className="font-semibold text-slate-700">
                          {item.explanationAr}
                        </p>
                      </div>
                    )}
                  </article>
                );
              })}
            </div>

            {/* RIGHT PANE: 10 HEADINGS (a-j) */}
            <aside
              data-testid="b1-spezial-right-pane"
              className="lg:col-span-5 lg:sticky lg:top-4 rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 space-y-3 shadow-xs"
            >
              <h2 className="font-display text-sm sm:text-base font-extrabold text-[#0F1B33] border-b border-slate-100 pb-2">
                Überschriften (a–j) · 5 passen, 5 bleiben übrig
              </h2>
              <ul className="space-y-2">
                {B1_SPEZIAL_HEADING_KEYS.map((key) => {
                  const assignedTextNum = examSet.lesen1.texts.find(
                    (t) => answers.lesen1[t.number] === key
                  )?.number;
                  return (
                    <li
                      key={key}
                      className={`rounded-xl border px-3 py-2 text-xs leading-snug flex items-start justify-between gap-2 ${
                        assignedTextNum
                          ? 'border-blue-300 bg-blue-50/70 text-[#0F1B33]'
                          : 'border-slate-200 bg-slate-50/60 text-slate-800'
                      }`}
                    >
                      <span>
                        <strong className="uppercase text-[#C81E1E] mr-1.5">
                          {key})
                        </strong>
                        {examSet.lesen1.headings[key]}
                      </span>
                      {assignedTextNum && (
                        <span className="shrink-0 rounded bg-[#0F1B33] px-1.5 py-0.5 text-[10px] font-black text-[#FBBF24]">
                          Text {assignedTextNum}
                        </span>
                      )}
                    </li>
                  );
                })}
              </ul>
            </aside>
          </div>
        </div>
      )}

      {/* ================================================================== */}
      {/* TAB 2: LESEN TEIL 2 (Split-Screen: Article [1]..[5] + MC 6–10)     */}
      {/* ================================================================== */}
      {activeTab === 'lesen-2' && (
        <div className="space-y-4">
          <div className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-xs sm:text-sm text-slate-700 space-y-1">
            <p className="font-bold text-[#0F1B33]">{examSet.lesen2.instructionDe}</p>
            <p dir="rtl" className="text-xs font-semibold text-amber-800">
              {examSet.lesen2.instructionAr}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
            {/* LEFT PANE: ARTICLE WITH CLICKABLE [1]..[5] + AUTO EVIDENCE */}
            <article
              data-testid="b1-spezial-left-pane"
              className="lg:col-span-7 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-4 shadow-xs"
            >
              <header className="space-y-1 border-b border-slate-100 pb-3">
                <h2 className="font-display text-lg sm:text-xl font-black text-[#0F1B33]">
                  {examSet.lesen2.articleTitle}
                </h2>
                <p className="text-xs sm:text-sm font-semibold text-slate-500">
                  {examSet.lesen2.articleSubtitle}
                </p>
              </header>

              <div className="space-y-3.5">
                {examSet.lesen2.paragraphs.map((para, idx) => {
                  const pKey = `l2-p-${idx + 1}`;
                  const focused = activeParagraphKey === pKey;
                  return (
                    <div
                      key={pKey}
                      className={`flex items-start gap-2.5 rounded-xl p-2 transition-colors ${
                        focused ? 'bg-amber-50/80 ring-1 ring-amber-300' : ''
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() =>
                          setActiveParagraphKey(focused ? null : pKey)
                        }
                        className="mt-0.5 shrink-0 rounded-md bg-[#0F1B33] px-1.5 py-0.5 text-[11px] font-black text-[#FBBF24] cursor-pointer"
                      >
                        [{idx + 1}]
                      </button>
                      <p className="text-sm leading-relaxed text-slate-800">
                        {renderLesen2Paragraph(para, idx)}
                      </p>
                    </div>
                  );
                })}
              </div>
            </article>

            {/* RIGHT PANE: QUESTIONS 6-10 (a, b, c) */}
            <div
              data-testid="b1-spezial-right-pane"
              className="lg:col-span-5 space-y-3"
            >
              {examSet.lesen2.questions.map((q) => {
                const chosen = answers.lesen2[q.number];
                const isCorrect =
                  isCurrentTabEvaluated && chosen === q.solution;
                const isWrong =
                  isCurrentTabEvaluated && chosen !== q.solution;
                return (
                  <div
                    key={q.number}
                    className={`rounded-2xl border bg-white p-4 space-y-2.5 ${
                      isCorrect
                        ? 'border-emerald-400 bg-emerald-50/25'
                        : isWrong
                          ? 'border-rose-300 bg-rose-50/25'
                          : 'border-slate-200'
                    }`}
                  >
                    <p className="text-xs sm:text-sm font-extrabold text-[#0F1B33]">
                      <span className="text-[#C81E1E] mr-1">{q.number}.</span>
                      {q.question}
                    </p>
                    <div className="space-y-1.5">
                      {(['a', 'b', 'c'] as const).map((optKey) => {
                        const selected = chosen === optKey;
                        const optIsRight =
                          isCurrentTabEvaluated && optKey === q.solution;
                        const optIsWrongSelected =
                          isCurrentTabEvaluated &&
                          selected &&
                          optKey !== q.solution;
                        return (
                          <button
                            key={optKey}
                            type="button"
                            data-testid={`b1-l2-q${q.number}-${optKey}`}
                            onClick={() =>
                              setAnswers((prev) => ({
                                ...prev,
                                lesen2: { ...prev.lesen2, [q.number]: optKey },
                              }))
                            }
                            className={`w-full rounded-xl border px-3 py-2 text-left text-xs font-semibold transition-colors cursor-pointer flex items-start gap-2 ${
                              optIsRight
                                ? 'border-emerald-500 bg-emerald-100 text-emerald-950 font-bold'
                                : optIsWrongSelected
                                  ? 'border-rose-400 bg-rose-100 text-rose-950'
                                  : selected
                                    ? 'border-[#0F1B33] bg-[#0F1B33] text-white'
                                    : 'border-slate-200 bg-slate-50 text-slate-800 hover:bg-slate-100'
                            }`}
                          >
                            <span className="uppercase font-black shrink-0">
                              {optKey})
                            </span>
                            <span>{q.options[optKey]}</span>
                          </button>
                        );
                      })}
                    </div>

                    {isCurrentTabEvaluated && (
                      <div className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs space-y-1">
                        <p className="font-bold text-emerald-800">
                          Belegstelle #{q.number} ist links im Text grün markiert.
                        </p>
                        <p className="text-slate-700">{q.explanationDe}</p>
                        <p dir="rtl" className="font-semibold text-slate-600">
                          {q.explanationAr}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* ================================================================== */}
      {/* TAB 3: LESEN TEIL 3 (Split-Screen: 10 Situations | 12 Notices a-l) */}
      {/* ================================================================== */}
      {activeTab === 'lesen-3' && (
        <div className="space-y-4">
          <div className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-xs sm:text-sm text-slate-700 space-y-1">
            <p className="font-bold text-[#0F1B33]">{examSet.lesen3.instructionDe}</p>
            <p dir="rtl" className="text-xs font-semibold text-amber-800">
              {examSet.lesen3.instructionAr}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
            {/* LEFT PANE: 10 SITUATIONS (11-20) */}
            <div
              data-testid="b1-spezial-left-pane"
              className="lg:col-span-5 space-y-2.5 lg:sticky lg:top-4"
            >
              {examSet.lesen3.situations.map((sit) => {
                const chosen = answers.lesen3[sit.number];
                const isCorrect =
                  isCurrentTabEvaluated && chosen === sit.solution;
                const isWrong =
                  isCurrentTabEvaluated && chosen !== sit.solution;

                return (
                  <div
                    key={sit.number}
                    className={`rounded-2xl border bg-white p-3.5 space-y-2 ${
                      isCorrect
                        ? 'border-emerald-400 bg-emerald-50/30'
                        : isWrong
                          ? 'border-rose-300 bg-rose-50/30'
                          : 'border-slate-200'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-xs font-bold text-[#0F1B33] leading-snug">
                        <span className="text-[#C81E1E] font-black mr-1">
                          {sit.number}.
                        </span>
                        {sit.situation}
                      </p>
                      <select
                        aria-label={`Anzeige für Situation ${sit.number}`}
                        data-testid={`b1-l3-select-${sit.number}`}
                        value={chosen ?? ''}
                        onChange={(e) =>
                          setAnswers((prev) => ({
                            ...prev,
                            lesen3: {
                              ...prev.lesen3,
                              [sit.number]: (e.target.value ||
                                undefined) as B1SpezialLesen3Key | undefined,
                            },
                          }))
                        }
                        className="shrink-0 rounded-lg border border-slate-300 bg-white px-2 py-1 text-xs font-black text-[#0F1B33] cursor-pointer"
                      >
                        <option value="">–</option>
                        {B1_SPEZIAL_NOTICE_KEYS.map((k) => (
                          <option key={k} value={k}>
                            {k.toUpperCase()}
                          </option>
                        ))}
                        <option value="x">X (keine)</option>
                      </select>
                    </div>

                    {isCurrentTabEvaluated && (
                      <div className="rounded-lg bg-slate-50 border border-slate-200 px-2.5 py-1.5 text-[11px] space-y-0.5">
                        <p className="font-extrabold text-emerald-800">
                          Lösung:{' '}
                          {sit.solution === 'x'
                            ? 'X (keine passende Anzeige)'
                            : `Anzeige ${sit.solution.toUpperCase()}`}
                        </p>
                        <p className="text-slate-700">{sit.explanationDe}</p>
                        <p dir="rtl" className="text-slate-600 font-semibold">
                          {sit.explanationAr}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* RIGHT PANE: 12 NOTICES (a-l) */}
            <div
              data-testid="b1-spezial-right-pane"
              className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3"
            >
              {examSet.lesen3.notices.map((notice) => (
                <article
                  key={notice.key}
                  className="rounded-2xl border border-slate-200 bg-white p-4 space-y-1.5 shadow-xs"
                >
                  <div className="flex items-center gap-2">
                    <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-[#0F1B33] text-xs font-black uppercase text-[#FBBF24]">
                      {notice.key}
                    </span>
                    <h3 className="text-xs sm:text-sm font-extrabold text-[#0F1B33] leading-snug">
                      {notice.title}
                    </h3>
                  </div>
                  <p className="text-xs leading-relaxed text-slate-700">
                    {renderInteractiveWords(notice.text, `l3-${notice.key}`)}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ================================================================== */}
      {/* TAB 4: SPRACHBAUSTEINE TEIL 1 (Split-Screen: Letter | MC 21–30)    */}
      {/* ================================================================== */}
      {activeTab === 'sb-1' && (
        <div className="space-y-4">
          <div className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-xs sm:text-sm text-slate-700 space-y-1">
            <p className="font-bold text-[#0F1B33]">{examSet.sb1.instructionDe}</p>
            <p dir="rtl" className="text-xs font-semibold text-amber-800">
              {examSet.sb1.instructionAr}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
            <article
              data-testid="b1-spezial-left-pane"
              className="lg:col-span-7 lg:sticky lg:top-4 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-3.5 shadow-xs"
            >
              <h2 className="font-display text-base sm:text-lg font-extrabold text-[#0F1B33] border-b border-slate-100 pb-2">
                {examSet.sb1.textTitle}
              </h2>
              {examSet.sb1.paragraphs.map((p, idx) => (
                <p
                  key={idx}
                  className="text-sm leading-relaxed text-slate-800 whitespace-pre-line"
                >
                  {renderClozeParagraph(p, 'sb1')}
                </p>
              ))}
            </article>

            <div
              data-testid="b1-spezial-right-pane"
              className="lg:col-span-5 space-y-2.5"
            >
              {examSet.sb1.gaps.map((gap) => {
                const chosen = answers.sb1[gap.number];
                const isCorrect =
                  isCurrentTabEvaluated && chosen === gap.solution;
                const isWrong =
                  isCurrentTabEvaluated && chosen !== gap.solution;

                return (
                  <div
                    key={gap.number}
                    className={`rounded-2xl border bg-white p-3.5 space-y-2 ${
                      isCorrect
                        ? 'border-emerald-400 bg-emerald-50/30'
                        : isWrong
                          ? 'border-rose-300 bg-rose-50/30'
                          : 'border-slate-200'
                    }`}
                  >
                    <p className="text-xs font-black text-[#0F1B33]">
                      Lücke [{gap.number}]
                    </p>
                    <div className="grid grid-cols-3 gap-1.5">
                      {(['a', 'b', 'c'] as const).map((optKey) => {
                        const selected = chosen === optKey;
                        const optIsRight =
                          isCurrentTabEvaluated && optKey === gap.solution;
                        const optIsWrong =
                          isCurrentTabEvaluated &&
                          selected &&
                          optKey !== gap.solution;
                        return (
                          <button
                            key={optKey}
                            type="button"
                            data-testid={`b1-sb1-g${gap.number}-${optKey}`}
                            onClick={() =>
                              setAnswers((prev) => ({
                                ...prev,
                                sb1: {
                                  ...prev.sb1,
                                  [gap.number]: optKey as B1SpezialMcKey,
                                },
                              }))
                            }
                            className={`rounded-lg border px-2 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                              optIsRight
                                ? 'border-emerald-500 bg-emerald-100 text-emerald-950'
                                : optIsWrong
                                  ? 'border-rose-400 bg-rose-100 text-rose-950'
                                  : selected
                                    ? 'border-[#0F1B33] bg-[#0F1B33] text-white'
                                    : 'border-slate-200 bg-slate-50 text-slate-800 hover:bg-slate-100'
                            }`}
                          >
                            <span className="uppercase mr-1 opacity-75">
                              {optKey})
                            </span>
                            {gap.options[optKey]}
                          </button>
                        );
                      })}
                    </div>

                    {isCurrentTabEvaluated && (
                      <div className="rounded-lg bg-slate-50 border border-slate-200 px-2.5 py-1.5 text-[11px] space-y-0.5">
                        <p className="text-slate-700">{gap.explanationDe}</p>
                        <p dir="rtl" className="text-slate-600 font-semibold">
                          {gap.explanationAr}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* ================================================================== */}
      {/* TAB 5: SPRACHBAUSTEINE TEIL 2 (Split-Screen: Letter | Wortbank a-o)*/}
      {/* ================================================================== */}
      {activeTab === 'sb-2' && (
        <div className="space-y-4">
          <div className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-xs sm:text-sm text-slate-700 space-y-1">
            <p className="font-bold text-[#0F1B33]">{examSet.sb2.instructionDe}</p>
            <p dir="rtl" className="text-xs font-semibold text-amber-800">
              {examSet.sb2.instructionAr}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
            <article
              data-testid="b1-spezial-left-pane"
              className="lg:col-span-7 lg:sticky lg:top-4 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-3.5 shadow-xs"
            >
              <h2 className="font-display text-base sm:text-lg font-extrabold text-[#0F1B33] border-b border-slate-100 pb-2">
                {examSet.sb2.textTitle}
              </h2>
              {examSet.sb2.paragraphs.map((p, idx) => (
                <p
                  key={idx}
                  className="text-sm leading-relaxed text-slate-800 whitespace-pre-line"
                >
                  {renderClozeParagraph(p, 'sb2')}
                </p>
              ))}
            </article>

            <div
              data-testid="b1-spezial-right-pane"
              className="lg:col-span-5 space-y-4"
            >
              {/* WORTBANK (a-o) */}
              <div className="rounded-2xl border border-slate-200 bg-white p-4 space-y-2.5 shadow-xs">
                <h3 className="text-xs font-black uppercase tracking-wide text-[#0F1B33]">
                  Wortkasten (a–o · 15 Wörter)
                </h3>
                <div className="grid grid-cols-3 gap-1.5">
                  {B1_SPEZIAL_WORDBANK_KEYS.map((key) => {
                    const usedBy = usedSb2Words[key];
                    return (
                      <div
                        key={key}
                        className={`rounded-lg border px-2 py-1.5 text-[11px] font-bold flex items-center justify-between gap-1 ${
                          usedBy
                            ? 'border-blue-300 bg-blue-50 text-blue-900 line-through opacity-75'
                            : 'border-slate-200 bg-slate-50 text-slate-800'
                        }`}
                      >
                        <span className="truncate">
                          <strong className="uppercase text-[#C81E1E] mr-1">
                            {key})
                          </strong>
                          {examSet.sb2.wordBank[key]}
                        </span>
                        {usedBy && (
                          <span className="no-underline text-[10px] font-black text-[#0F1B33]">
                            [{usedBy}]
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* GAP SELECTORS 31-40 */}
              <div className="space-y-2">
                {examSet.sb2.gaps.map((gap) => {
                  const chosen = answers.sb2[gap.number];
                  const isCorrect =
                    isCurrentTabEvaluated && chosen === gap.solution;
                  const isWrong =
                    isCurrentTabEvaluated && chosen !== gap.solution;

                  return (
                    <div
                      key={gap.number}
                      className={`rounded-xl border bg-white p-3 space-y-1.5 ${
                        isCorrect
                          ? 'border-emerald-400 bg-emerald-50/30'
                          : isWrong
                            ? 'border-rose-300 bg-rose-50/30'
                            : 'border-slate-200'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <label
                          htmlFor={`b1-sb2-select-${gap.number}`}
                          className="text-xs font-black text-[#0F1B33]"
                        >
                          Lücke [{gap.number}]
                        </label>
                        <select
                          id={`b1-sb2-select-${gap.number}`}
                          data-testid={`b1-sb2-select-${gap.number}`}
                          value={chosen ?? ''}
                          onChange={(e) =>
                            setAnswers((prev) => ({
                              ...prev,
                              sb2: {
                                ...prev.sb2,
                                [gap.number]: (e.target.value ||
                                  undefined) as B1SpezialWordBankKey | undefined,
                              },
                            }))
                          }
                          className="rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-xs font-extrabold text-[#0F1B33] cursor-pointer"
                        >
                          <option value="">– Wort wählen –</option>
                          {B1_SPEZIAL_WORDBANK_KEYS.map((k) => (
                            <option key={k} value={k}>
                              {k.toUpperCase()}) {examSet.sb2.wordBank[k]}
                            </option>
                          ))}
                        </select>
                      </div>

                      {isCurrentTabEvaluated && (
                        <div className="rounded-lg bg-slate-50 border border-slate-200 px-2.5 py-1.5 text-[11px] space-y-0.5">
                          <p className="font-extrabold text-emerald-800">
                            Lösung: {gap.solution.toUpperCase()}){' '}
                            {examSet.sb2.wordBank[gap.solution]}
                          </p>
                          <p className="text-slate-700">{gap.explanationDe}</p>
                          <p dir="rtl" className="text-slate-600 font-semibold">
                            {gap.explanationAr}
                          </p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ================================================================== */}
      {/* TAB 6: HÖREN TEIL 1–3 (de-DE Audio + Transkript + Richtig/Falsch)  */}
      {/* ================================================================== */}
      {activeTab === 'hoeren' && (
        <div className="space-y-5">
          {/* AUDIO SPEED CONTROL BAR */}
          <div className="rounded-2xl border border-slate-200 bg-white p-4 flex flex-wrap items-center justify-between gap-3 shadow-xs">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#C81E1E] text-white">
                <Volume2 className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <h2 className="font-display text-sm sm:text-base font-extrabold text-[#0F1B33]">
                  Hörverstehen · Teil 1–3 (de-DE Audio &amp; Transkript)
                </h2>
                <p className="text-xs text-slate-500">
                  Teil 1 (5 Aussagen) · Teil 2 (Radio-Interview, 10 Aufgaben) · Teil 3 (5 Durchsagen)
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-slate-600">Tempo:</span>
              {([0.85, 1.0] as const).map((rate) => (
                <button
                  key={rate}
                  type="button"
                  onClick={() => setSpeechRate(rate)}
                  className={`rounded-lg px-2.5 py-1 text-xs font-extrabold cursor-pointer ${
                    speechRate === rate
                      ? 'bg-[#0F1B33] text-white'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {rate === 0.85 ? '0.85× Langsam' : '1.0× Normal'}
                </button>
              ))}
              {playingAudioId && (
                <button
                  type="button"
                  onClick={stopAudio}
                  className="inline-flex items-center gap-1 rounded-lg bg-rose-600 hover:bg-rose-700 px-3 py-1 text-xs font-extrabold text-white cursor-pointer"
                >
                  <Square className="h-3 w-3 fill-white" />
                  <span>Stopp</span>
                </button>
              )}
            </div>
          </div>

          {/* HÖREN TEIL 1 */}
          <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 space-y-4">
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-3">
              <div className="space-y-1">
                <h3 className="font-display text-base font-extrabold text-[#0F1B33]">
                  Hören · Teil 1 (Aufgaben 41–45 · Globalverstehen)
                </h3>
                <p className="text-xs text-slate-600">
                  {examSet.hoeren.teil1.instructionDe}
                </p>
                <p className="text-xs font-bold text-[#C81E1E]">
                  Thema: {examSet.hoeren.teil1.topicDe}
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  data-testid="b1-hoeren-t1-play-btn"
                  onClick={() =>
                    playGermanAudio(
                      'hoeren-t1',
                      examSet.hoeren.teil1.transcript
                        .map((t) => `${t.speaker}: ${t.text}`)
                        .join(' ... ')
                    )
                  }
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#0F1B33] hover:bg-[#C81E1E] px-3.5 py-2 text-xs font-extrabold text-white cursor-pointer"
                >
                  <Volume2 className="h-4 w-4 text-[#FBBF24]" />
                  <span>🔊 Teil 1 anhören (de-DE)</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setOpenTranscripts((p) => ({ ...p, t1: !p.t1 }))
                  }
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-slate-50 hover:bg-slate-100 px-3 py-2 text-xs font-bold text-slate-700 cursor-pointer"
                >
                  {openTranscripts.t1 ? (
                    <EyeOff className="h-3.5 w-3.5" />
                  ) : (
                    <Eye className="h-3.5 w-3.5" />
                  )}
                  <span>
                    {openTranscripts.t1 ? 'Transkript ausblenden' : 'Transkript zeigen'}
                  </span>
                </button>
              </div>
            </div>

            {openTranscripts.t1 && (
              <div className="rounded-xl border border-blue-200 bg-blue-50/50 p-3.5 space-y-2 text-xs">
                {examSet.hoeren.teil1.transcript.map((line) => (
                  <p key={line.number} className="leading-relaxed text-slate-800">
                    <strong className="text-[#0F1B33]">
                      ({line.number}) {line.speaker}:
                    </strong>{' '}
                    {line.text}
                  </p>
                ))}
              </div>
            )}

            <div className="space-y-2">
              {examSet.hoeren.teil1.items.map((item) => {
                const chosen = answers.hoeren[item.number];
                const isCorrect =
                  isCurrentTabEvaluated && chosen === item.solution;
                const isWrong =
                  isCurrentTabEvaluated && chosen !== item.solution;
                return (
                  <div
                    key={item.number}
                    className={`rounded-xl border p-3 space-y-1.5 ${
                      isCorrect
                        ? 'border-emerald-400 bg-emerald-50/30'
                        : isWrong
                          ? 'border-rose-300 bg-rose-50/30'
                          : 'border-slate-200 bg-slate-50/40'
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <p className="text-xs sm:text-sm font-semibold text-[#0F1B33]">
                        <strong className="text-[#C81E1E] mr-1.5">
                          {item.number}.
                        </strong>
                        {item.statement}
                      </p>
                      <div className="flex items-center gap-1.5 shrink-0">
                        {(['richtig', 'falsch'] as const).map((val) => {
                          const selected = chosen === val;
                          return (
                            <button
                              key={val}
                              type="button"
                              data-testid={`b1-h-q${item.number}-${val}`}
                              onClick={() =>
                                setAnswers((prev) => ({
                                  ...prev,
                                  hoeren: {
                                    ...prev.hoeren,
                                    [item.number]: val as B1SpezialTrueFalseKey,
                                  },
                                }))
                              }
                              className={`rounded-lg border px-3 py-1.5 text-xs font-extrabold cursor-pointer ${
                                selected
                                  ? 'border-[#0F1B33] bg-[#0F1B33] text-white'
                                  : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-100'
                              }`}
                            >
                              {val === 'richtig' ? 'Richtig (+)' : 'Falsch (-)'}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                    {isCurrentTabEvaluated && (
                      <div className="text-[11px] text-slate-700 pt-1 border-t border-slate-200/70 space-y-0.5">
                        <p className="font-bold text-emerald-800">
                          Lösung: {item.solution === 'richtig' ? 'Richtig (+)' : 'Falsch (-)'} — {item.explanationDe}
                        </p>
                        <p dir="rtl" className="font-semibold text-slate-600">
                          {item.explanationAr}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* HÖREN TEIL 2 */}
          <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 space-y-4">
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-3">
              <div className="space-y-1">
                <h3 className="font-display text-base font-extrabold text-[#0F1B33]">
                  Hören · Teil 2 (Aufgaben 46–55 · Radio-Interview)
                </h3>
                <p className="text-xs text-slate-600">
                  {examSet.hoeren.teil2.instructionDe}
                </p>
                <p className="text-xs font-bold text-[#C81E1E]">
                  {examSet.hoeren.teil2.interviewTitleDe}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  data-testid="b1-hoeren-t2-play-btn"
                  onClick={() =>
                    playGermanAudio(
                      'hoeren-t2',
                      examSet.hoeren.teil2.transcript
                        .map((t) => `${t.speaker}: ${t.text}`)
                        .join(' ... ')
                    )
                  }
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#0F1B33] hover:bg-[#C81E1E] px-3.5 py-2 text-xs font-extrabold text-white cursor-pointer"
                >
                  <Volume2 className="h-4 w-4 text-[#FBBF24]" />
                  <span>🔊 Interview anhören (de-DE)</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setOpenTranscripts((p) => ({ ...p, t2: !p.t2 }))
                  }
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-slate-50 hover:bg-slate-100 px-3 py-2 text-xs font-bold text-slate-700 cursor-pointer"
                >
                  {openTranscripts.t2 ? (
                    <EyeOff className="h-3.5 w-3.5" />
                  ) : (
                    <Eye className="h-3.5 w-3.5" />
                  )}
                  <span>
                    {openTranscripts.t2 ? 'Transkript ausblenden' : 'Transkript zeigen'}
                  </span>
                </button>
              </div>
            </div>

            {openTranscripts.t2 && (
              <div className="rounded-xl border border-blue-200 bg-blue-50/50 p-3.5 space-y-2 text-xs">
                {examSet.hoeren.teil2.transcript.map((line, i) => (
                  <p key={i} className="leading-relaxed text-slate-800">
                    <strong className="text-[#0F1B33]">{line.speaker}:</strong>{' '}
                    {line.text}
                  </p>
                ))}
              </div>
            )}

            <div className="space-y-2">
              {examSet.hoeren.teil2.items.map((item) => {
                const chosen = answers.hoeren[item.number];
                const isCorrect =
                  isCurrentTabEvaluated && chosen === item.solution;
                const isWrong =
                  isCurrentTabEvaluated && chosen !== item.solution;
                return (
                  <div
                    key={item.number}
                    className={`rounded-xl border p-3 space-y-1.5 ${
                      isCorrect
                        ? 'border-emerald-400 bg-emerald-50/30'
                        : isWrong
                          ? 'border-rose-300 bg-rose-50/30'
                          : 'border-slate-200 bg-slate-50/40'
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <p className="text-xs sm:text-sm font-semibold text-[#0F1B33]">
                        <strong className="text-[#C81E1E] mr-1.5">
                          {item.number}.
                        </strong>
                        {item.statement}
                      </p>
                      <div className="flex items-center gap-1.5 shrink-0">
                        {(['richtig', 'falsch'] as const).map((val) => {
                          const selected = chosen === val;
                          return (
                            <button
                              key={val}
                              type="button"
                              onClick={() =>
                                setAnswers((prev) => ({
                                  ...prev,
                                  hoeren: {
                                    ...prev.hoeren,
                                    [item.number]: val as B1SpezialTrueFalseKey,
                                  },
                                }))
                              }
                              className={`rounded-lg border px-3 py-1.5 text-xs font-extrabold cursor-pointer ${
                                selected
                                  ? 'border-[#0F1B33] bg-[#0F1B33] text-white'
                                  : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-100'
                              }`}
                            >
                              {val === 'richtig' ? 'Richtig (+)' : 'Falsch (-)'}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                    {isCurrentTabEvaluated && (
                      <div className="text-[11px] text-slate-700 pt-1 border-t border-slate-200/70 space-y-0.5">
                        <p className="font-bold text-emerald-800">
                          Lösung: {item.solution === 'richtig' ? 'Richtig (+)' : 'Falsch (-)'} — {item.explanationDe}
                        </p>
                        <p dir="rtl" className="font-semibold text-slate-600">
                          {item.explanationAr}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* HÖREN TEIL 3 */}
          <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 space-y-4">
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-3">
              <div className="space-y-1">
                <h3 className="font-display text-base font-extrabold text-[#0F1B33]">
                  Hören · Teil 3 (Aufgaben 56–60 · Durchsagen &amp; Nachrichten)
                </h3>
                <p className="text-xs text-slate-600">
                  {examSet.hoeren.teil3.instructionDe}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  data-testid="b1-hoeren-t3-play-btn"
                  onClick={() =>
                    playGermanAudio(
                      'hoeren-t3',
                      examSet.hoeren.teil3.transcript
                        .map((t) => `Durchsage ${t.number}, ${t.contextDe}: ${t.text}`)
                        .join(' ... ')
                    )
                  }
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#0F1B33] hover:bg-[#C81E1E] px-3.5 py-2 text-xs font-extrabold text-white cursor-pointer"
                >
                  <Volume2 className="h-4 w-4 text-[#FBBF24]" />
                  <span>🔊 Teil 3 anhören (de-DE)</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setOpenTranscripts((p) => ({ ...p, t3: !p.t3 }))
                  }
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-slate-50 hover:bg-slate-100 px-3 py-2 text-xs font-bold text-slate-700 cursor-pointer"
                >
                  {openTranscripts.t3 ? (
                    <EyeOff className="h-3.5 w-3.5" />
                  ) : (
                    <Eye className="h-3.5 w-3.5" />
                  )}
                  <span>
                    {openTranscripts.t3 ? 'Transkript ausblenden' : 'Transkript zeigen'}
                  </span>
                </button>
              </div>
            </div>

            {openTranscripts.t3 && (
              <div className="rounded-xl border border-blue-200 bg-blue-50/50 p-3.5 space-y-2 text-xs">
                {examSet.hoeren.teil3.transcript.map((line) => (
                  <p key={line.number} className="leading-relaxed text-slate-800">
                    <strong className="text-[#0F1B33]">
                      ({line.number}) {line.contextDe}:
                    </strong>{' '}
                    {line.text}
                  </p>
                ))}
              </div>
            )}

            <div className="space-y-2">
              {examSet.hoeren.teil3.items.map((item) => {
                const chosen = answers.hoeren[item.number];
                const isCorrect =
                  isCurrentTabEvaluated && chosen === item.solution;
                const isWrong =
                  isCurrentTabEvaluated && chosen !== item.solution;
                return (
                  <div
                    key={item.number}
                    className={`rounded-xl border p-3 space-y-1.5 ${
                      isCorrect
                        ? 'border-emerald-400 bg-emerald-50/30'
                        : isWrong
                          ? 'border-rose-300 bg-rose-50/30'
                          : 'border-slate-200 bg-slate-50/40'
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <p className="text-xs sm:text-sm font-semibold text-[#0F1B33]">
                        <strong className="text-[#C81E1E] mr-1.5">
                          {item.number}.
                        </strong>
                        {item.statement}
                      </p>
                      <div className="flex items-center gap-1.5 shrink-0">
                        {(['richtig', 'falsch'] as const).map((val) => {
                          const selected = chosen === val;
                          return (
                            <button
                              key={val}
                              type="button"
                              onClick={() =>
                                setAnswers((prev) => ({
                                  ...prev,
                                  hoeren: {
                                    ...prev.hoeren,
                                    [item.number]: val as B1SpezialTrueFalseKey,
                                  },
                                }))
                              }
                              className={`rounded-lg border px-3 py-1.5 text-xs font-extrabold cursor-pointer ${
                                selected
                                  ? 'border-[#0F1B33] bg-[#0F1B33] text-white'
                                  : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-100'
                              }`}
                            >
                              {val === 'richtig' ? 'Richtig (+)' : 'Falsch (-)'}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                    {isCurrentTabEvaluated && (
                      <div className="text-[11px] text-slate-700 pt-1 border-t border-slate-200/70 space-y-0.5">
                        <p className="font-bold text-emerald-800">
                          Lösung: {item.solution === 'richtig' ? 'Richtig (+)' : 'Falsch (-)'} — {item.explanationDe}
                        </p>
                        <p dir="rtl" className="font-semibold text-slate-600">
                          {item.explanationAr}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* ================================================================== */}
      {/* TAB 7: SCHREIBEN (4 Leitpunkte + Editor + DE/AR Musterbrief)       */}
      {/* ================================================================== */}
      {activeTab === 'schreiben' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
          <div className="lg:col-span-5 space-y-4">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3 shadow-xs">
              <span className="inline-block rounded-lg bg-[#0F1B33] px-2.5 py-1 text-[11px] font-black text-[#FBBF24]">
                Schriftlicher Ausdruck · 30 Min. · 45 Punkte
              </span>
              <h2 className="font-display text-lg font-extrabold text-[#0F1B33]">
                {examSet.schreiben.promptTitleDe}
              </h2>
              <p className="text-xs text-slate-600">
                {examSet.schreiben.instructionDe}
              </p>
              <p dir="rtl" className="text-xs font-semibold text-amber-800">
                {examSet.schreiben.instructionAr}
              </p>

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs sm:text-sm leading-relaxed text-slate-800 italic">
                „{examSet.schreiben.receivedMessageDe}“
              </div>

              <div className="space-y-2 pt-1">
                <h3 className="text-xs font-black uppercase tracking-wide text-[#C81E1E]">
                  Alle 4 Leitpunkte bearbeiten:
                </h3>
                <ul className="space-y-2">
                  {examSet.schreiben.guidingPoints.map((pt, idx) => (
                    <li
                      key={idx}
                      className="rounded-xl border border-slate-200 bg-slate-50/70 px-3 py-2 text-xs space-y-0.5"
                    >
                      <p className="font-bold text-[#0F1B33]">
                        {idx + 1}. {pt.de}
                      </p>
                      <p dir="rtl" className="text-slate-600 font-semibold">
                        {pt.ar}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="rounded-2xl border border-amber-200 bg-amber-50/60 p-4 space-y-2">
              <h3 className="text-xs font-black uppercase tracking-wide text-amber-900">
                Nützliche Redemittel (DE / AR)
              </h3>
              <ul className="space-y-1.5 text-xs">
                {examSet.schreiben.redemittel.map((r, i) => (
                  <li key={i} className="space-y-0.5">
                    <p className="font-bold text-[#0F1B33]">• {r.de}</p>
                    <p dir="rtl" className="text-amber-900/90 font-semibold">
                      {r.ar}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-4">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3 shadow-xs">
              <div className="flex items-center justify-between gap-2">
                <label
                  htmlFor="b1-spezial-letter-editor"
                  className="text-xs sm:text-sm font-extrabold text-[#0F1B33]"
                >
                  Ihr Brief / Ihre E-Mail (Ziel: 120–150 Wörter)
                </label>
                <span
                  className={`rounded-lg px-2.5 py-1 text-xs font-black tabular-nums ${
                    draftWords >= 110
                      ? 'bg-emerald-100 text-emerald-800'
                      : 'bg-slate-100 text-slate-700'
                  }`}
                >
                  {draftWords} Wörter
                </span>
              </div>
              <textarea
                id="b1-spezial-letter-editor"
                value={letterDraft}
                onChange={(e) => setLetterDraft(e.target.value)}
                rows={11}
                placeholder="Schreiben Sie hier Ihre Antwort mit Anrede, allen vier Leitpunkten und Grußformel..."
                className="w-full rounded-xl border border-slate-300 bg-slate-50/50 p-3.5 text-sm leading-relaxed text-slate-900 focus:border-[#0F1B33] focus:bg-white focus:outline-none"
              />

              <button
                type="button"
                data-testid="b1-spezial-toggle-model-letter"
                onClick={() => setShowModelLetter((s) => !s)}
                className="w-full inline-flex items-center justify-between rounded-xl border border-emerald-300 bg-emerald-50 hover:bg-emerald-100 px-4 py-3 text-xs sm:text-sm font-extrabold text-emerald-950 transition-colors cursor-pointer"
              >
                <span>
                  {showModelLetter
                    ? 'Musterbrief (Deutsch & Arabisch) ausblenden'
                    : 'Musterbrief auf Deutsch & Arabisch aufklappen'}
                </span>
                {showModelLetter ? (
                  <ChevronUp className="h-4 w-4" />
                ) : (
                  <ChevronDown className="h-4 w-4" />
                )}
              </button>

              {showModelLetter && (
                <div
                  data-testid="b1-spezial-model-letter-box"
                  className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1"
                >
                  <div className="rounded-xl border border-emerald-200 bg-white p-4 space-y-2">
                    <p className="text-[11px] font-black uppercase text-emerald-700">
                      Musterbrief · Deutsch (B1)
                    </p>
                    <p className="text-xs sm:text-sm leading-relaxed text-slate-800 whitespace-pre-line">
                      {examSet.schreiben.modelLetterDe}
                    </p>
                  </div>
                  <div
                    dir="rtl"
                    className="rounded-xl border border-amber-200 bg-amber-50/40 p-4 space-y-2"
                  >
                    <p className="text-[11px] font-black text-amber-900">
                      الرسالة النموذجية · العربية
                    </p>
                    <p className="text-xs sm:text-sm leading-relaxed text-slate-800 whitespace-pre-line">
                      {examSet.schreiben.modelLetterAr}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ================================================================== */}
      {/* TAB 8: SPRECHEN TEIL 1–3 (DE/AR Redemittel & Beispieldialoge)      */}
      {/* ================================================================== */}
      {activeTab === 'sprechen' && (
        <div className="space-y-4">
          {/* TEIL 1 */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3 shadow-xs">
            <h2 className="font-display text-base sm:text-lg font-extrabold text-[#0F1B33]">
              {examSet.sprechen.teil1.titleDe}
            </h2>
            <p className="text-xs sm:text-sm text-slate-700">
              {examSet.sprechen.teil1.taskDe}
            </p>
            <p dir="rtl" className="text-xs font-semibold text-amber-800">
              {examSet.sprechen.teil1.taskAr}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {examSet.sprechen.teil1.topics.map((t, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs space-y-0.5"
                >
                  <p className="font-bold text-[#0F1B33]">• {t.de}</p>
                  <p dir="rtl" className="text-slate-600 font-semibold">
                    {t.ar}
                  </p>
                </div>
              ))}
            </div>
            <div className="rounded-xl border border-amber-200 bg-amber-50/50 p-3.5 space-y-1.5 text-xs">
              <p className="font-black uppercase text-amber-900">
                Redemittel-Hilfe (DE / AR)
              </p>
              {examSet.sprechen.teil1.redemittel.map((r, idx) => (
                <div key={idx}>
                  <p className="font-bold text-[#0F1B33]">{r.de}</p>
                  <p dir="rtl" className="text-amber-900/90 font-semibold">
                    {r.ar}
                  </p>
                </div>
              ))}
            </div>
            <button
              type="button"
              onClick={() =>
                setOpenDialogues((p) => ({ ...p, t1: !p.t1 }))
              }
              className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#0F1B33] hover:text-[#C81E1E] cursor-pointer"
            >
              <span>
                {openDialogues.t1 ? 'Beispieldialog ausblenden' : 'Beispieldialog anzeigen'}
              </span>
              {openDialogues.t1 ? (
                <ChevronUp className="h-4 w-4" />
              ) : (
                <ChevronDown className="h-4 w-4" />
              )}
            </button>
            {openDialogues.t1 && (
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 space-y-2 text-xs">
                {examSet.sprechen.teil1.sampleDialogue.map((d, i) => (
                  <p key={i}>
                    <strong className="text-[#0F1B33]">{d.speaker}:</strong>{' '}
                    {d.text}
                  </p>
                ))}
              </div>
            )}
          </div>

          {/* TEIL 2 */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3 shadow-xs">
            <h2 className="font-display text-base sm:text-lg font-extrabold text-[#0F1B33]">
              {examSet.sprechen.teil2.titleDe}: {examSet.sprechen.teil2.topicDe}
            </h2>
            <p dir="rtl" className="text-xs font-semibold text-amber-800">
              {examSet.sprechen.teil2.topicAr}
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div className="rounded-xl border border-blue-200 bg-blue-50/40 p-3.5 space-y-1 text-xs">
                <p className="font-black text-[#0F1B33]">
                  Blatt A · {examSet.sprechen.teil2.statementA.person}
                </p>
                <p className="italic text-slate-800 leading-relaxed">
                  „{examSet.sprechen.teil2.statementA.quote}“
                </p>
              </div>
              <div className="rounded-xl border border-emerald-200 bg-emerald-50/40 p-3.5 space-y-1 text-xs">
                <p className="font-black text-emerald-900">
                  Blatt B · {examSet.sprechen.teil2.statementB.person}
                </p>
                <p className="italic text-slate-800 leading-relaxed">
                  „{examSet.sprechen.teil2.statementB.quote}“
                </p>
              </div>
            </div>
            <ul className="list-disc list-inside text-xs text-slate-700 space-y-1">
              {examSet.sprechen.teil2.guidingQuestions.map((gq, i) => (
                <li key={i}>{gq}</li>
              ))}
            </ul>
            <div className="rounded-xl border border-amber-200 bg-amber-50/50 p-3.5 space-y-1.5 text-xs">
              <p className="font-black uppercase text-amber-900">
                Redemittel zur Meinungsäußerung (DE / AR)
              </p>
              {examSet.sprechen.teil2.redemittel.map((r, idx) => (
                <div key={idx}>
                  <p className="font-bold text-[#0F1B33]">{r.de}</p>
                  <p dir="rtl" className="text-amber-900/90 font-semibold">
                    {r.ar}
                  </p>
                </div>
              ))}
            </div>
            <button
              type="button"
              onClick={() =>
                setOpenDialogues((p) => ({ ...p, t2: !p.t2 }))
              }
              className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#0F1B33] hover:text-[#C81E1E] cursor-pointer"
            >
              <span>
                {openDialogues.t2 ? 'Beispieldialog ausblenden' : 'Beispieldialog anzeigen'}
              </span>
              {openDialogues.t2 ? (
                <ChevronUp className="h-4 w-4" />
              ) : (
                <ChevronDown className="h-4 w-4" />
              )}
            </button>
            {openDialogues.t2 && (
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 space-y-2 text-xs">
                {examSet.sprechen.teil2.sampleDialogue.map((d, i) => (
                  <p key={i}>
                    <strong className="text-[#0F1B33]">{d.speaker}:</strong>{' '}
                    {d.text}
                  </p>
                ))}
              </div>
            )}
          </div>

          {/* TEIL 3 */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3 shadow-xs">
            <h2 className="font-display text-base sm:text-lg font-extrabold text-[#0F1B33]">
              {examSet.sprechen.teil3.titleDe}
            </h2>
            <p className="text-xs sm:text-sm text-slate-700">
              {examSet.sprechen.teil3.scenarioDe}
            </p>
            <p dir="rtl" className="text-xs font-semibold text-amber-800">
              {examSet.sprechen.teil3.scenarioAr}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {examSet.sprechen.teil3.planningPoints.map((p, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs space-y-0.5"
                >
                  <p className="font-bold text-[#0F1B33]">
                    {idx + 1}. {p.de}
                  </p>
                  <p dir="rtl" className="text-slate-600 font-semibold">
                    {p.ar}
                  </p>
                </div>
              ))}
            </div>
            <div className="rounded-xl border border-amber-200 bg-amber-50/50 p-3.5 space-y-1.5 text-xs">
              <p className="font-black uppercase text-amber-900">
                Redemittel zum Planen (DE / AR)
              </p>
              {examSet.sprechen.teil3.redemittel.map((r, idx) => (
                <div key={idx}>
                  <p className="font-bold text-[#0F1B33]">{r.de}</p>
                  <p dir="rtl" className="text-amber-900/90 font-semibold">
                    {r.ar}
                  </p>
                </div>
              ))}
            </div>
            <button
              type="button"
              onClick={() =>
                setOpenDialogues((p) => ({ ...p, t3: !p.t3 }))
              }
              className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#0F1B33] hover:text-[#C81E1E] cursor-pointer"
            >
              <span>
                {openDialogues.t3 ? 'Beispieldialog ausblenden' : 'Beispieldialog anzeigen'}
              </span>
              {openDialogues.t3 ? (
                <ChevronUp className="h-4 w-4" />
              ) : (
                <ChevronDown className="h-4 w-4" />
              )}
            </button>
            {openDialogues.t3 && (
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 space-y-2 text-xs">
                {examSet.sprechen.teil3.sampleDialogue.map((d, i) => (
                  <p key={i}>
                    <strong className="text-[#0F1B33]">{d.speaker}:</strong>{' '}
                    {d.text}
                  </p>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* BOTTOM ACTION BAR FOR OBJECTIVE PARTS */}
      {activeTab !== 'schreiben' && activeTab !== 'sprechen' && (
        <div className="rounded-2xl border border-slate-200 bg-white p-4 flex flex-wrap items-center justify-between gap-3 shadow-xs">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              data-testid="b1-spezial-evaluate-section-btn"
              onClick={handleEvaluateCurrentTab}
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 px-4 py-2.5 text-xs sm:text-sm font-extrabold text-white transition-colors cursor-pointer"
            >
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              <span>Diesen Teil auswerten (Grüne Sofort-Auswertung)</span>
            </button>

            <button
              type="button"
              data-testid="b1-spezial-evaluate-full-btn"
              onClick={handleEvaluateFullExam}
              className="inline-flex items-center gap-2 rounded-xl bg-[#0F1B33] hover:bg-[#162647] px-4 py-2.5 text-xs sm:text-sm font-extrabold text-white transition-colors cursor-pointer"
            >
              <span>Gesamtes Set auswerten</span>
            </button>
          </div>

          <button
            type="button"
            onClick={handleResetCurrentTab}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 px-3.5 py-2 text-xs font-bold text-slate-700 cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Antworten zurücksetzen</span>
          </button>
        </div>
      )}
    </section>
  );
}
