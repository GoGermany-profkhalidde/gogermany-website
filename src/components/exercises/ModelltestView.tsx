import {
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  Clock,
  Eye,
  EyeOff,
  Headphones,
  MessageSquare,
  Pause,
  Play,
  RotateCcw,
  Send,
  Shuffle,
  Square,
  XCircle,
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import type {
  Exercise,
  HoerenExercise,
  Lesen1Exercise,
  Lesen2Exercise,
  Lesen3Exercise,
  ModelltestExercise,
  SchreibenExercise,
  Sprachbausteine1Exercise,
  Sprachbausteine2Exercise,
  SprechenExercise,
} from '../../types/exam';
import {
  estimateSegmentDurationMs,
  getSpeakerPitch,
  pickBestGermanVoice,
  playExamGong,
} from '../../utils/audioPlayer';
import {
  countGermanWords,
  evaluateFormalLetter,
  evaluateModelltestGrade,
  formatTimerSeconds,
  gradeAnswerMap,
  type GradingResult,
  type ModelltestSubtestScore,
} from '../../utils/examLogic';
import {
  pickDynamicModelltestParts,
  type DynamicModelltestParts,
} from '../../utils/exerciseVariants';
import { BrandLogo } from '../BrandLogo';

interface ModelltestViewProps {
  exercise: ModelltestExercise;
  allExercises: Exercise[];
  previouslyCompleted?: boolean;
  serverDraftText?: string;
  onSaveDraft?: (exerciseId: string, text: string) => void;
  onComplete: (score: number, maxScore: number) => void;
  onBackToCatalog: () => void;
  onBackToHome: () => void;
}

type ExamTabId =
  | 'lesen-1'
  | 'lesen-2'
  | 'lesen-3'
  | 'sb-1'
  | 'sb-2'
  | 'hoeren'
  | 'schreiben'
  | 'sprechen'
  | 'auswertung';

const TABS: { id: ExamTabId; shortLabel: string; fullLabel: string }[] = [
  { id: 'lesen-1', shortLabel: '1. Lesen 1', fullLabel: 'Leseverstehen Teil 1' },
  { id: 'lesen-2', shortLabel: '2. Lesen 2', fullLabel: 'Leseverstehen Teil 2' },
  { id: 'lesen-3', shortLabel: '3. Lesen 3', fullLabel: 'Leseverstehen Teil 3' },
  { id: 'sb-1', shortLabel: '4. SB 1', fullLabel: 'Sprachbausteine Teil 1' },
  { id: 'sb-2', shortLabel: '5. SB 2', fullLabel: 'Sprachbausteine Teil 2' },
  { id: 'hoeren', shortLabel: '6. Hören 1–3', fullLabel: 'Hörverstehen (Teil 1–3)' },
  { id: 'schreiben', shortLabel: '7. Schreiben', fullLabel: 'Schriftlicher Ausdruck' },
  { id: 'sprechen', shortLabel: '8. Sprechen', fullLabel: 'Mündliche Prüfung' },
  { id: 'auswertung', shortLabel: '9. Ergebnis', fullLabel: 'TELC Gesamtauswertung' },
];

export function ModelltestView({
  exercise,
  allExercises,
  previouslyCompleted = false,
  serverDraftText,
  onSaveDraft,
  onComplete,
  onBackToCatalog,
  onBackToHome,
}: ModelltestViewProps) {
  const byId = useMemo(
    () => new Map(allExercises.map((e) => [e.id, e])),
    [allExercises]
  );

  const [dynamicParts, setDynamicParts] = useState<DynamicModelltestParts>(() =>
    pickDynamicModelltestParts(exercise, allExercises, {
      rotateTexts: previouslyCompleted,
    })
  );
  const [variantRun, setVariantRun] = useState<number>(previouslyCompleted ? 2 : 1);

  const lesen1 = dynamicParts.lesen1;
  const lesen2 = dynamicParts.lesen2;
  const lesen3 = dynamicParts.lesen3;
  const sb1 = dynamicParts.sb1;
  const sb2 = dynamicParts.sb2;
  const hoeren1 = byId.get(exercise.hoeren1Id) as HoerenExercise | undefined;
  const hoeren2 = byId.get(exercise.hoeren2Id) as HoerenExercise | undefined;
  const hoeren3 = byId.get(exercise.hoeren3Id) as HoerenExercise | undefined;
  const schreiben = byId.get(exercise.schreibenId) as SchreibenExercise | undefined;
  const sprechen = byId.get(exercise.sprechenId) as SprechenExercise | undefined;

  const [activeTab, setActiveTab] = useState<ExamTabId>('lesen-1');
  const [secondsLeft, setSecondsLeft] = useState(exercise.durationMinutes * 60);
  const [timerRunning, setTimerRunning] = useState(true);

  const [lesen1Ans, setLesen1Ans] = useState<Record<number, string>>({});
  const [lesen2Ans, setLesen2Ans] = useState<Record<number, 'a' | 'b' | 'c'>>({});
  const [lesen3Ans, setLesen3Ans] = useState<Record<number, string>>({});
  const [sb1Ans, setSb1Ans] = useState<Record<number, 'a' | 'b' | 'c'>>({});
  const [sb2Ans, setSb2Ans] = useState<Record<number, string>>({});
  const [h1Ans, setH1Ans] = useState<Record<number, 'richtig' | 'falsch'>>({});
  const [h2Ans, setH2Ans] = useState<Record<number, 'richtig' | 'falsch'>>({});
  const [h3Ans, setH3Ans] = useState<Record<number, 'richtig' | 'falsch'>>({});

  const draftStorageKey = `telc-modelltest-draft-${exercise.id}`;
  const [draft, setDraft] = useState<string>(() => {
    if (serverDraftText && serverDraftText.trim().length > 0) return serverDraftText;
    try {
      return localStorage.getItem(draftStorageKey) ?? '';
    } catch {
      return '';
    }
  });

  const [submitted, setSubmitted] = useState(false);
  const [subtestScores, setSubtestScores] = useState<ModelltestSubtestScore[]>([]);
  const [showHoerenTranscript, setShowHoerenTranscript] = useState<Record<string, boolean>>({});

  // Audio playback state for Hören parts
  const [playingTrackId, setPlayingTrackId] = useState<string | null>(null);
  const [playingLineIdx, setPlayingLineIdx] = useState(0);
  const playingRef = useRef(false);
  const sessionRef = useRef(0);
  const fallbackTimerRef = useRef<number | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(draftStorageKey, draft);
    } catch {
      // ignore storage failures
    }
  }, [draft, draftStorageKey]);

  useEffect(() => {
    if (!timerRunning || submitted) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning, submitted]);

  const stopAudio = () => {
    sessionRef.current += 1;
    playingRef.current = false;
    setPlayingTrackId(null);
    if (fallbackTimerRef.current !== null) {
      window.clearTimeout(fallbackTimerRef.current);
      fallbackTimerRef.current = null;
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  };

  useEffect(() => {
    return () => {
      stopAudio();
    };
  }, []);

  const playHoerenTrack = (track: HoerenExercise) => {
    if (playingTrackId === track.id) {
      stopAudio();
      return;
    }
    stopAudio();
    const mySession = ++sessionRef.current;
    playingRef.current = true;
    setPlayingTrackId(track.id);
    setPlayingLineIdx(0);
    void playExamGong();

    const speakNext = (idx: number) => {
      if (!playingRef.current || sessionRef.current !== mySession) return;
      if (idx >= track.transcript.length) {
        stopAudio();
        return;
      }
      setPlayingLineIdx(idx);
      const item = track.transcript[idx];

      const hasSpeech = typeof window !== 'undefined' && 'speechSynthesis' in window;
      if (hasSpeech) {
        const voices = window.speechSynthesis
          .getVoices()
          .filter((v) => v.lang.toLowerCase().startsWith('de'));
        const voice = pickBestGermanVoice(voices);
        const utter = new SpeechSynthesisUtterance(item.line);
        utter.lang = 'de-DE';
        if (voice) utter.voice = voice;
        utter.pitch = getSpeakerPitch(item.speaker);
        utter.rate = 1.0;

        let advanced = false;
        const advance = () => {
          if (advanced || sessionRef.current !== mySession) return;
          advanced = true;
          speakNext(idx + 1);
        };
        utter.onend = advance;
        utter.onerror = advance;
        window.speechSynthesis.speak(utter);

        // Safety timer if SpeechSynthesis is silent in headless environments
        fallbackTimerRef.current = window.setTimeout(
          advance,
          estimateSegmentDurationMs(item.line, 1.0) + 1200
        );
      } else if (typeof window !== 'undefined') {
        fallbackTimerRef.current = window.setTimeout(
          () => speakNext(idx + 1),
          estimateSegmentDurationMs(item.line, 1.0)
        );
      }
    };

    window.setTimeout(() => speakNext(0), 350);
  };

  // Grading details computed live when submitted
  const l1Result: GradingResult | null = useMemo(() => {
    if (!submitted || !lesen1) return null;
    const key = Object.fromEntries(lesen1.texts.map((t) => [t.number, t.correctHeadline]));
    return gradeAnswerMap(lesen1Ans, key);
  }, [submitted, lesen1, lesen1Ans]);

  const l2Result: GradingResult | null = useMemo(() => {
    if (!submitted || !lesen2) return null;
    const key = Object.fromEntries(lesen2.questions.map((q) => [q.number, q.correct]));
    return gradeAnswerMap(lesen2Ans, key);
  }, [submitted, lesen2, lesen2Ans]);

  const l3Result: GradingResult | null = useMemo(() => {
    if (!submitted || !lesen3) return null;
    const key = Object.fromEntries(lesen3.situations.map((s) => [s.number, s.correctAd]));
    return gradeAnswerMap(lesen3Ans, key);
  }, [submitted, lesen3, lesen3Ans]);

  const sb1Result: GradingResult | null = useMemo(() => {
    if (!submitted || !sb1) return null;
    const key = Object.fromEntries(sb1.gaps.map((g) => [g.number, g.correct]));
    return gradeAnswerMap(sb1Ans, key);
  }, [submitted, sb1, sb1Ans]);

  const sb2Result: GradingResult | null = useMemo(() => {
    if (!submitted || !sb2) return null;
    return gradeAnswerMap(sb2Ans, sb2.solutions);
  }, [submitted, sb2, sb2Ans]);

  const h1Result: GradingResult | null = useMemo(() => {
    if (!submitted || !hoeren1) return null;
    const key = Object.fromEntries(hoeren1.statements.map((s) => [s.number, s.correct]));
    return gradeAnswerMap(h1Ans, key);
  }, [submitted, hoeren1, h1Ans]);

  const h2Result: GradingResult | null = useMemo(() => {
    if (!submitted || !hoeren2) return null;
    const key = Object.fromEntries(hoeren2.statements.map((s) => [s.number, s.correct]));
    return gradeAnswerMap(h2Ans, key);
  }, [submitted, hoeren2, h2Ans]);

  const h3Result: GradingResult | null = useMemo(() => {
    if (!submitted || !hoeren3) return null;
    const key = Object.fromEntries(hoeren3.statements.map((s) => [s.number, s.correct]));
    return gradeAnswerMap(h3Ans, key);
  }, [submitted, hoeren3, h3Ans]);

  const letterEval = useMemo(() => {
    if (!submitted || !schreiben) return null;
    return evaluateFormalLetter(draft, schreiben);
  }, [submitted, schreiben, draft]);

  const handleSubmitExam = () => {
    stopAudio();
    const parts: ModelltestSubtestScore[] = [];

    if (lesen1) {
      const r = gradeAnswerMap(
        lesen1Ans,
        Object.fromEntries(lesen1.texts.map((t) => [t.number, t.correctHeadline]))
      );
      parts.push({
        id: 'l1',
        label: 'Leseverstehen Teil 1',
        score: r.score,
        maxScore: r.maxScore,
        percentage: r.percentage,
      });
    }
    if (lesen2) {
      const r = gradeAnswerMap(
        lesen2Ans,
        Object.fromEntries(lesen2.questions.map((q) => [q.number, q.correct]))
      );
      parts.push({
        id: 'l2',
        label: 'Leseverstehen Teil 2',
        score: r.score,
        maxScore: r.maxScore,
        percentage: r.percentage,
      });
    }
    if (lesen3) {
      const r = gradeAnswerMap(
        lesen3Ans,
        Object.fromEntries(lesen3.situations.map((s) => [s.number, s.correctAd]))
      );
      parts.push({
        id: 'l3',
        label: 'Leseverstehen Teil 3',
        score: r.score,
        maxScore: r.maxScore,
        percentage: r.percentage,
      });
    }
    if (sb1) {
      const r = gradeAnswerMap(
        sb1Ans,
        Object.fromEntries(sb1.gaps.map((g) => [g.number, g.correct]))
      );
      parts.push({
        id: 'sb1',
        label: 'Sprachbausteine Teil 1',
        score: r.score,
        maxScore: r.maxScore,
        percentage: r.percentage,
      });
    }
    if (sb2) {
      const r = gradeAnswerMap(sb2Ans, sb2.solutions);
      parts.push({
        id: 'sb2',
        label: 'Sprachbausteine Teil 2',
        score: r.score,
        maxScore: r.maxScore,
        percentage: r.percentage,
      });
    }
    if (hoeren1) {
      const r = gradeAnswerMap(
        h1Ans,
        Object.fromEntries(hoeren1.statements.map((s) => [s.number, s.correct]))
      );
      parts.push({
        id: 'h1',
        label: 'Hörverstehen Teil 1',
        score: r.score,
        maxScore: r.maxScore,
        percentage: r.percentage,
      });
    }
    if (hoeren2) {
      const r = gradeAnswerMap(
        h2Ans,
        Object.fromEntries(hoeren2.statements.map((s) => [s.number, s.correct]))
      );
      parts.push({
        id: 'h2',
        label: 'Hörverstehen Teil 2',
        score: r.score,
        maxScore: r.maxScore,
        percentage: r.percentage,
      });
    }
    if (hoeren3) {
      const r = gradeAnswerMap(
        h3Ans,
        Object.fromEntries(hoeren3.statements.map((s) => [s.number, s.correct]))
      );
      parts.push({
        id: 'h3',
        label: 'Hörverstehen Teil 3',
        score: r.score,
        maxScore: r.maxScore,
        percentage: r.percentage,
      });
    }
    if (schreiben) {
      const l = evaluateFormalLetter(draft, schreiben);
      parts.push({
        id: 'schreiben',
        label: 'Schriftlicher Ausdruck (Kriterien)',
        score: l.passedCount,
        maxScore: l.totalCriteria,
        percentage:
          l.totalCriteria > 0
            ? Math.round((l.passedCount / l.totalCriteria) * 100)
            : 0,
      });
    }

    const totalScore = parts.reduce((acc, p) => acc + p.score, 0);
    const totalMax = parts.reduce((acc, p) => acc + p.maxScore, 0);

    setSubtestScores(parts);
    setSubmitted(true);
    setTimerRunning(false);
    setActiveTab('auswertung');

    if (draft.trim().length > 0) {
      onSaveDraft?.(exercise.id, draft);
    }
    onComplete(totalScore, totalMax);
  };

  const handleResetExam = () => {
    stopAudio();
    setDynamicParts((prev) =>
      pickDynamicModelltestParts(exercise, allExercises, {
        rotateTexts: true,
        previousIds: {
          lesen1Id: prev.lesen1?.id,
          lesen2Id: prev.lesen2?.id,
          lesen3Id: prev.lesen3?.id,
          sb1Id: prev.sb1?.id,
          sb2Id: prev.sb2?.id,
        },
      })
    );
    setVariantRun((n) => n + 1);
    setLesen1Ans({});
    setLesen2Ans({});
    setLesen3Ans({});
    setSb1Ans({});
    setSb2Ans({});
    setH1Ans({});
    setH2Ans({});
    setH3Ans({});
    setSubmitted(false);
    setSubtestScores([]);
    setSecondsLeft(exercise.durationMinutes * 60);
    setTimerRunning(true);
    setActiveTab('lesen-1');
  };

  const overallSummary = useMemo(() => {
    const sum = subtestScores.reduce((acc, p) => acc + p.score, 0);
    const max = subtestScores.reduce((acc, p) => acc + p.maxScore, 0);
    return evaluateModelltestGrade(sum, max, exercise.passingPercentage);
  }, [subtestScores, exercise.passingPercentage]);

  const tabIndex = TABS.findIndex((t) => t.id === activeTab);
  const goNextTab = () => {
    if (tabIndex < TABS.length - 1) {
      stopAudio();
      setActiveTab(TABS[tabIndex + 1].id);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const wordCount = countGermanWords(draft);

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900">
      {/* Unified Dark Navy Top Bar */}
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#111E36] text-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-4 py-3 sm:gap-4 sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={() => {
                stopAudio();
                onBackToHome();
              }}
              className="rounded-lg focus-visible:outline-2 focus-visible:outline-[#FBBF24] shrink-0"
            >
              <BrandLogo variant="dark" size="sm" />
            </button>
            <span className="hidden text-sm text-white/25 md:inline" aria-hidden="true">
              /
            </span>
            <span className="hidden truncate font-display text-sm font-semibold text-[#FBBF24] md:inline">
              TELC {exercise.level} Modelltest
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <div className="flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.08] px-2.5 py-1.5 text-xs font-medium text-white sm:gap-2 sm:px-3">
              <Clock className="h-3.5 w-3.5 text-[#FBBF24] shrink-0" aria-hidden="true" />
              <span className="font-mono font-semibold tabular-nums">
                <span className="hidden sm:inline">Prüfungszeit: </span>
                {formatTimerSeconds(secondsLeft)}
              </span>
              <button
                type="button"
                onClick={() => setTimerRunning((r) => !r)}
                aria-label={timerRunning ? 'Timer pausieren' : 'Timer fortsetzen'}
                className="rounded p-0.5 text-slate-300 hover:bg-white/15 hover:text-white"
              >
                {timerRunning ? (
                  <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <Play className="h-3.5 w-3.5" aria-hidden="true" />
                )}
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                stopAudio();
                onBackToCatalog();
              }}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-white/10 px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-white/20 whitespace-nowrap shrink-0"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Zurück zu {exercise.level}</span>
              <span className="sm:hidden">Zurück</span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
        {/* Hero Exam Banner */}
        <section className="overflow-hidden rounded-xl bg-gradient-to-r from-[#111F38] via-[#162647] to-[#1F3560] px-6 py-5 text-white">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#FBBF24]">
                GOGERMANY · OFFIZIELLE PRÜFUNGSSIMULATION TELC {exercise.level}
              </p>
              <h1 className="mt-1 font-display text-xl font-bold tracking-tight text-white sm:text-2xl">
                {exercise.title}
              </h1>
              <p className="mt-1 text-xs text-slate-300 sm:text-sm">
                {exercise.subtitle}
              </p>
              <p className="mt-2 inline-flex items-center gap-1.5 rounded-md border border-[#FBBF24]/30 bg-[#FBBF24]/10 px-2.5 py-1 text-xs font-medium text-[#FDE68A]">
                <Shuffle className="h-3 w-3 shrink-0" aria-hidden="true" />
                <span>
                  Variante #{variantRun} · Texte &amp; Sprachbausteine wechseln bei jedem neuen Durchlauf automatisch
                </span>
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={handleSubmitExam}
                className="inline-flex items-center gap-2 rounded-lg bg-[#C81E1E] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#DC2626] whitespace-nowrap"
              >
                <Send className="h-3.5 w-3.5" aria-hidden="true" />
                <span>
                  {submitted
                    ? 'Gesamtauswertung aktualisieren'
                    : 'Prüfung komplett abgeben & auswerten'}
                </span>
              </button>
              <button
                type="button"
                onClick={handleResetExam}
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/25 bg-white/10 px-3.5 py-2.5 text-xs font-semibold text-white hover:bg-white/20 whitespace-nowrap"
              >
                {submitted ? (
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <Shuffle className="h-3.5 w-3.5 text-[#FBBF24]" aria-hidden="true" />
                )}
                <span>{submitted ? 'Neu starten (neue Texte)' : 'Neue Texte laden'}</span>
              </button>
            </div>
          </div>
        </section>

        {/* Step Navigation Tabs */}
        <nav
          aria-label="Prüfungsteile des Modelltests"
          className="mt-5 flex gap-1.5 overflow-x-auto rounded-xl border border-slate-200 bg-white p-2"
        >
          {TABS.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  stopAudio();
                  setActiveTab(tab.id);
                }}
                className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#162647] text-white'
                    : tab.id === 'auswertung' && submitted
                    ? 'bg-emerald-50 text-emerald-900 hover:bg-emerald-100'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                {tab.shortLabel}
              </button>
            );
          })}
        </nav>

        {/* ======================================= */}
        {/* TAB 1: LESEN TEIL 1                     */}
        {/* ======================================= */}
        {activeTab === 'lesen-1' && lesen1 && (
          <section className="mt-6 space-y-6">
            <div className="rounded-xl border border-slate-200 bg-white p-6">
              <h2 className="font-display text-lg font-bold text-[#162647]">
                Leseverstehen Teil 1 · {lesen1.title}
              </h2>
              <p className="mt-1 text-sm text-slate-600">{lesen1.instructions}</p>

              <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-12">
                {/* Left: Texts 1-5 with select */}
                <div className="space-y-4 lg:col-span-7">
                  {lesen1.texts.map((t) => {
                    const selected = lesen1Ans[t.number] ?? '';
                    const isEval = l1Result !== null;
                    const ok = isEval && l1Result.details[t.number];

                    return (
                      <div
                        key={t.number}
                        className={`rounded-xl border p-4 ${
                          isEval
                            ? ok
                              ? 'border-emerald-300 bg-emerald-50/40'
                              : 'border-amber-300 bg-amber-50/40'
                            : 'border-slate-200 bg-slate-50/50'
                        }`}
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/80 pb-2.5">
                          <span className="font-mono text-xs font-bold text-[#C81E1E]">
                            Text {t.number}
                          </span>
                          <div className="flex items-center gap-2">
                            <label
                              htmlFor={`mt-l1-${t.number}`}
                              className="text-xs font-semibold text-slate-700"
                            >
                              Überschrift:
                            </label>
                            <select
                              id={`mt-l1-${t.number}`}
                              value={selected}
                              onChange={(e) =>
                                setLesen1Ans((prev) => ({
                                  ...prev,
                                  [t.number]: e.target.value,
                                }))
                              }
                              className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-[#162647]"
                            >
                              <option value="">Wählen (A–J)...</option>
                              {lesen1.headlines.map((h) => (
                                <option key={h.key} value={h.key}>
                                  {h.key}: {h.text}
                                </option>
                              ))}
                            </select>
                          </div>
                        </div>
                        <p className="mt-3 text-sm leading-relaxed text-slate-800">
                          {t.content}
                        </p>
                        {isEval && (
                          <p className="mt-2 text-xs font-medium text-slate-700">
                            {ok ? 'Richtig!' : `Lösung: ${t.correctHeadline}.`} {t.explanation}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* Right: Headlines A-J */}
                <aside className="rounded-xl border border-slate-200 bg-slate-50 p-5 lg:col-span-5 lg:self-start">
                  <h3 className="font-display text-sm font-bold text-[#162647]">
                    Überschriften (A–J)
                  </h3>
                  <ul className="mt-3 space-y-2">
                    {lesen1.headlines.map((h) => (
                      <li
                        key={h.key}
                        className="flex items-start gap-2.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs leading-snug text-slate-800"
                      >
                        <span className="font-mono font-bold text-[#C81E1E]">
                          {h.key}
                        </span>
                        <span>{h.text}</span>
                      </li>
                    ))}
                  </ul>
                </aside>
              </div>
            </div>
          </section>
        )}

        {/* ======================================= */}
        {/* TAB 2: LESEN TEIL 2                     */}
        {/* ======================================= */}
        {activeTab === 'lesen-2' && lesen2 && (
          <section className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <article className="rounded-xl border border-slate-200 bg-white p-6 lg:col-span-7">
              <p className="text-xs font-bold uppercase tracking-wider text-[#C81E1E]">
                Leseverstehen Teil 2
              </p>
              <h2 className="mt-1 font-display text-lg font-bold text-[#162647]">
                {lesen2.title}
              </h2>
              {lesen2.subtitle && (
                <p className="mt-1 text-sm font-medium text-slate-500">{lesen2.subtitle}</p>
              )}
              <div className="mt-4 space-y-4 text-[15px] leading-relaxed text-slate-800">
                {lesen2.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
            </article>

            <div className="space-y-4 lg:col-span-5">
              {lesen2.questions.map((q) => {
                const chosen = lesen2Ans[q.number];
                const isEval = l2Result !== null;
                return (
                  <div
                    key={q.number}
                    className="rounded-xl border border-slate-200 bg-white p-5"
                  >
                    <p className="text-sm font-semibold text-slate-900">
                      <span className="mr-1.5 font-mono text-xs font-bold text-[#C81E1E]">
                        {q.number}.
                      </span>
                      {q.prompt}
                    </p>
                    <div className="mt-3 space-y-2">
                      {q.options.map((opt) => {
                        const selected = chosen === opt.key;
                        const optCorrect = isEval && q.correct === opt.key;
                        const optWrong = isEval && selected && q.correct !== opt.key;
                        return (
                          <button
                            key={opt.key}
                            type="button"
                            onClick={() =>
                              setLesen2Ans((prev) => ({ ...prev, [q.number]: opt.key }))
                            }
                            className={`flex w-full items-start gap-2.5 rounded-lg border px-3.5 py-2.5 text-left text-xs transition-colors ${
                              optCorrect
                                ? 'border-emerald-400 bg-emerald-50 font-semibold text-emerald-950'
                                : optWrong
                                ? 'border-amber-400 bg-amber-50 text-amber-950'
                                : selected
                                ? 'border-[#162647] bg-[#162647] text-white'
                                : 'border-slate-200 bg-slate-50 text-slate-800 hover:border-[#162647]'
                            }`}
                          >
                            <span className="font-mono font-bold uppercase">{opt.key})</span>
                            <span>{opt.text}</span>
                          </button>
                        );
                      })}
                    </div>
                    {isEval && (
                      <p className="mt-2.5 text-xs text-slate-600">{q.explanation}</p>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* ======================================= */}
        {/* TAB 3: LESEN TEIL 3                     */}
        {/* ======================================= */}
        {activeTab === 'lesen-3' && lesen3 && (
          <section className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="space-y-3 lg:col-span-6">
              <div className="rounded-xl border border-slate-200 bg-white p-5">
                <h2 className="font-display text-lg font-bold text-[#162647]">
                  Leseverstehen Teil 3 · Situationen (1–10)
                </h2>
                <p className="mt-1 text-xs text-slate-600">{lesen3.instructions}</p>
              </div>
              {lesen3.situations.map((s) => {
                const selected = lesen3Ans[s.number] ?? '';
                const isEval = l3Result !== null;
                const ok = isEval && l3Result.details[s.number];
                return (
                  <div
                    key={s.number}
                    className={`rounded-xl border p-4 ${
                      isEval
                        ? ok
                          ? 'border-emerald-300 bg-emerald-50/40'
                          : 'border-amber-300 bg-amber-50/40'
                        : 'border-slate-200 bg-white'
                    }`}
                  >
                    <p className="text-sm text-slate-800">
                      <span className="mr-1.5 font-mono text-xs font-bold text-[#C81E1E]">
                        {s.number}.
                      </span>
                      {s.text}
                    </p>
                    <div className="mt-2.5 flex items-center justify-between gap-3">
                      <select
                        aria-label={`Anzeige für Situation ${s.number}`}
                        value={selected}
                        onChange={(e) =>
                          setLesen3Ans((prev) => ({
                            ...prev,
                            [s.number]: e.target.value,
                          }))
                        }
                        className="rounded-lg border border-slate-300 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-[#162647]"
                      >
                        <option value="">Anzeige wählen...</option>
                        {lesen3.ads.map((a) => (
                          <option key={a.key} value={a.key}>
                            Anzeige {a.key.toUpperCase()} — {a.headline}
                          </option>
                        ))}
                        <option value="X">X — Keine passende Anzeige</option>
                      </select>
                      {isEval && (
                        <span className="font-mono text-xs font-bold text-slate-700">
                          Lösung: {s.correctAd.toUpperCase()}
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            <aside className="space-y-3 lg:col-span-6">
              <div className="rounded-xl border border-slate-200 bg-white p-5">
                <h3 className="font-display text-base font-bold text-[#162647]">
                  Anzeigen (A–L)
                </h3>
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {lesen3.ads.map((ad) => (
                  <div
                    key={ad.key}
                    className="rounded-xl border border-slate-200 bg-white p-4 text-xs"
                  >
                    <p className="font-bold text-[#162647]">
                      <span className="mr-1.5 font-mono text-[#C81E1E]">
                        {ad.key.toUpperCase()})
                      </span>
                      {ad.headline}
                    </p>
                    <p className="mt-1.5 leading-relaxed text-slate-700">{ad.body}</p>
                    {ad.contact && (
                      <p className="mt-1.5 text-[11px] font-medium text-slate-500">
                        {ad.contact}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </aside>
          </section>
        )}

        {/* ======================================= */}
        {/* TAB 4: SPRACHBAUSTEINE TEIL 1          */}
        {/* ======================================= */}
        {activeTab === 'sb-1' && sb1 && (
          <section className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <article className="rounded-xl border border-slate-200 bg-white p-6 lg:col-span-6">
              <h2 className="font-display text-lg font-bold text-[#162647]">
                Sprachbausteine Teil 1 · {sb1.title}
              </h2>
              <p className="mt-4 font-medium text-slate-900">{sb1.salutation}</p>
              <div className="mt-3 space-y-3 text-[15px] leading-relaxed text-slate-800">
                {sb1.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
              <p className="mt-4 whitespace-pre-line font-medium text-slate-900">
                {sb1.closing}
              </p>
            </article>

            <div className="space-y-3 lg:col-span-6">
              {sb1.gaps.map((g) => {
                const chosen = sb1Ans[g.number];
                const isEval = sb1Result !== null;
                return (
                  <div
                    key={g.number}
                    className="rounded-xl border border-slate-200 bg-white p-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span className="font-mono text-xs font-bold text-[#C81E1E]">
                        Lücke {g.number}
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {g.options.map((opt) => {
                          const selected = chosen === opt.key;
                          const optCorrect = isEval && g.correct === opt.key;
                          const optWrong = isEval && selected && g.correct !== opt.key;
                          return (
                            <button
                              key={opt.key}
                              type="button"
                              onClick={() =>
                                setSb1Ans((prev) => ({ ...prev, [g.number]: opt.key }))
                              }
                              className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                                optCorrect
                                  ? 'border-emerald-400 bg-emerald-50 text-emerald-950'
                                  : optWrong
                                  ? 'border-amber-400 bg-amber-50 text-amber-950'
                                  : selected
                                  ? 'border-[#162647] bg-[#162647] text-white'
                                  : 'border-slate-200 bg-slate-50 text-slate-800 hover:border-[#162647]'
                              }`}
                            >
                              {opt.key}) {opt.text}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                    {isEval && (
                      <p className="mt-2 text-xs text-slate-600">{g.explanation}</p>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* ======================================= */}
        {/* TAB 5: SPRACHBAUSTEINE TEIL 2          */}
        {/* ======================================= */}
        {activeTab === 'sb-2' && sb2 && (
          <section className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <article className="rounded-xl border border-slate-200 bg-white p-6 lg:col-span-7">
              <h2 className="font-display text-lg font-bold text-[#162647]">
                Sprachbausteine Teil 2 · {sb2.title.replace(/\n/g, ' ')}
              </h2>
              <div className="mt-4 space-y-3 text-[15px] leading-relaxed text-slate-800">
                {sb2.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
            </article>

            <div className="space-y-4 lg:col-span-5">
              <div className="rounded-xl border border-slate-200 bg-white p-5">
                <h3 className="font-display text-sm font-bold text-[#162647]">
                  Wortbank ({sb2.wordBank.length} Wörter)
                </h3>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {sb2.wordBank.map((w) => (
                    <span
                      key={w}
                      className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-800"
                    >
                      {w}
                    </span>
                  ))}
                </div>
              </div>

              <div className="space-y-2.5">
                {Object.keys(sb2.solutions)
                  .map(Number)
                  .sort((a, b) => a - b)
                  .map((gapNum) => {
                    const selected = sb2Ans[gapNum] ?? '';
                    const isEval = sb2Result !== null;
                    const ok = isEval && sb2Result.details[gapNum];
                    return (
                      <div
                        key={gapNum}
                        className={`flex flex-wrap items-center justify-between gap-2 rounded-xl border p-3.5 ${
                          isEval
                            ? ok
                              ? 'border-emerald-300 bg-emerald-50/40'
                              : 'border-amber-300 bg-amber-50/40'
                            : 'border-slate-200 bg-white'
                        }`}
                      >
                        <span className="font-mono text-xs font-bold text-[#C81E1E]">
                          Lücke {gapNum}
                        </span>
                        <select
                          aria-label={`Wort für Lücke ${gapNum}`}
                          value={selected}
                          onChange={(e) =>
                            setSb2Ans((prev) => ({
                              ...prev,
                              [gapNum]: e.target.value,
                            }))
                          }
                          className="rounded-lg border border-slate-300 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-[#162647]"
                        >
                          <option value="">Wort wählen...</option>
                          {sb2.wordBank.map((word) => (
                            <option key={word} value={word}>
                              {word}
                            </option>
                          ))}
                        </select>
                        {isEval && !ok && (
                          <span className="w-full text-xs text-slate-700">
                            Lösung: <strong>{sb2.solutions[gapNum]}</strong>
                          </span>
                        )}
                      </div>
                    );
                  })}
              </div>
            </div>
          </section>
        )}

        {/* ======================================= */}
        {/* TAB 6: HÖREN TEIL 1, 2 & 3              */}
        {/* ======================================= */}
        {activeTab === 'hoeren' && (
          <section className="mt-6 space-y-6">
            {[
              {
                track: hoeren1,
                ans: h1Ans,
                setAns: setH1Ans,
                res: h1Result,
                heading: 'Hörverstehen Teil 1 · Globalverstehen',
              },
              {
                track: hoeren2,
                ans: h2Ans,
                setAns: setH2Ans,
                res: h2Result,
                heading: 'Hörverstehen Teil 2 · Detailverstehen',
              },
              {
                track: hoeren3,
                ans: h3Ans,
                setAns: setH3Ans,
                res: h3Result,
                heading: 'Hörverstehen Teil 3 · Selektives Verstehen',
              },
            ].map(({ track, ans, setAns, res, heading }) => {
              if (!track) return null;
              const isPlayingThis = playingTrackId === track.id;
              const transcriptOpen = Boolean(showHoerenTranscript[track.id]);

              return (
                <div
                  key={track.id}
                  className="rounded-xl border border-slate-200 bg-white p-6"
                >
                  <div className="flex flex-col gap-3 border-b border-slate-100 pb-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-[#C81E1E]">
                        {heading}
                      </p>
                      <h2 className="mt-0.5 font-display text-lg font-bold text-[#162647]">
                        {track.title}
                      </h2>
                      <p className="mt-0.5 text-xs text-slate-600">{track.instructions}</p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => playHoerenTrack(track)}
                        className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold text-white transition-colors ${
                          isPlayingThis
                            ? 'bg-[#C81E1E] hover:bg-[#DC2626]'
                            : 'bg-[#162647] hover:bg-[#1E345E]'
                        }`}
                      >
                        {isPlayingThis ? (
                          <>
                            <Square className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Audio stoppen ({playingLineIdx + 1}/{track.transcript.length})</span>
                          </>
                        ) : (
                          <>
                            <Headphones className="h-3.5 w-3.5 text-[#FBBF24]" aria-hidden="true" />
                            <span>Audio abspielen</span>
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          setShowHoerenTranscript((prev) => ({
                            ...prev,
                            [track.id]: !prev[track.id],
                          }))
                        }
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100"
                      >
                        {transcriptOpen ? (
                          <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                        ) : (
                          <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                        )}
                        <span>{transcriptOpen ? 'Transkript aus' : 'Transkript'}</span>
                      </button>
                    </div>
                  </div>

                  {transcriptOpen && (
                    <div className="mt-4 space-y-2 rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs leading-relaxed text-slate-700">
                      {track.transcript.map((seg, i) => (
                        <p
                          key={i}
                          className={
                            isPlayingThis && playingLineIdx === i
                              ? 'rounded bg-amber-100 px-2 py-1 font-medium text-slate-900'
                              : ''
                          }
                        >
                          <strong className="text-[#162647]">{seg.speaker}:</strong> {seg.line}
                        </p>
                      ))}
                    </div>
                  )}

                  <div className="mt-4 space-y-2.5">
                    {track.statements.map((st) => {
                      const val = ans[st.number];
                      const isEval = res !== null;
                      const ok = isEval && res.details[st.number];
                      return (
                        <div
                          key={st.number}
                          className={`flex flex-col gap-3 rounded-xl border p-4 sm:flex-row sm:items-center sm:justify-between ${
                            isEval
                              ? ok
                                ? 'border-emerald-300 bg-emerald-50/40'
                                : 'border-amber-300 bg-amber-50/40'
                              : 'border-slate-200 bg-slate-50/50'
                          }`}
                        >
                          <div className="text-sm text-slate-800">
                            <span className="mr-2 font-mono text-xs font-bold text-[#C81E1E]">
                              {st.number}.
                            </span>
                            {st.text}
                            {isEval && (
                              <p className="mt-1 text-xs text-slate-600">
                                Lösung: <strong className="uppercase">{st.correct}</strong> —{' '}
                                {st.explanation}
                              </p>
                            )}
                          </div>

                          <div className="flex items-center gap-2 shrink-0">
                            {(['richtig', 'falsch'] as const).map((choice) => {
                              const active = val === choice;
                              return (
                                <button
                                  key={choice}
                                  type="button"
                                  onClick={() =>
                                    setAns((prev) => ({
                                      ...prev,
                                      [st.number]: choice,
                                    }))
                                  }
                                  className={`rounded-lg border px-3.5 py-1.5 text-xs font-semibold capitalize transition-colors ${
                                    active
                                      ? 'border-[#162647] bg-[#162647] text-white'
                                      : 'border-slate-200 bg-white text-slate-700 hover:border-[#162647]'
                                  }`}
                                >
                                  {choice}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </section>
        )}

        {/* ======================================= */}
        {/* TAB 7: SCHREIBEN                        */}
        {/* ======================================= */}
        {activeTab === 'schreiben' && schreiben && (
          <section className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="rounded-xl border border-slate-200 bg-white p-6 lg:col-span-5">
              <p className="text-xs font-bold uppercase tracking-wider text-[#C81E1E]">
                {schreiben.taskType} · mind. {schreiben.minWords} Wörter
              </p>
              <h2 className="mt-1 font-display text-lg font-bold text-[#162647]">
                {schreiben.title}
              </h2>

              <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm">
                <h3 className="font-display font-bold text-slate-900">
                  {schreiben.flyerTitle}
                </h3>
                <div className="mt-2 space-y-2 text-slate-700">
                  {schreiben.flyerParagraphs.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
                <p className="mt-2 border-t border-slate-200 pt-2 text-xs text-slate-500">
                  {schreiben.flyerContact}
                </p>
              </div>

              <div className="mt-4 space-y-2 text-sm text-slate-800">
                <p className="font-medium">{schreiben.promptIntro}</p>
                <p className="text-xs text-slate-600">{schreiben.bulletInstruction}</p>
                <ul className="list-disc space-y-1 pl-5">
                  {schreiben.bullets.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
                <p className="rounded-lg bg-amber-50 p-3 text-xs font-medium text-amber-950">
                  {schreiben.closingReminder}
                </p>
              </div>
            </div>

            <div className="flex flex-col rounded-xl border border-slate-200 bg-white p-6 lg:col-span-7">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <span className="font-mono text-xs font-semibold text-slate-700 tabular-nums">
                  Wörter: {wordCount} / {schreiben.minWords}
                </span>
                <span className="text-xs text-slate-500">
                  Wird bei Abgabe automatisch geprüft
                </span>
              </div>
              <label htmlFor="mt-schreiben-editor" className="sr-only">
                Briefentwurf im Modelltest
              </label>
              <textarea
                id="mt-schreiben-editor"
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                rows={14}
                placeholder="Schreiben Sie Ihren TELC-Text hier..."
                className="mt-4 w-full flex-1 resize-y rounded-xl border border-slate-200 bg-slate-50/50 p-4 text-[15px] leading-relaxed text-slate-900 placeholder:text-slate-400 focus:border-[#162647] focus:bg-white focus:outline-none"
              />
              {letterEval && (
                <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-4">
                  <p className="font-display text-sm font-bold text-[#162647]">
                    Strukturprüfung: {letterEval.passedCount} / {letterEval.totalCriteria} Kriterien
                  </p>
                  <p className="mt-1 text-xs text-slate-600">{letterEval.summaryText}</p>
                </div>
              )}
            </div>
          </section>
        )}

        {/* ======================================= */}
        {/* TAB 8: SPRECHEN (MÜNDLICHE PRÜFUNG)     */}
        {/* ======================================= */}
        {activeTab === 'sprechen' && sprechen && (
          <section className="mt-6 space-y-6">
            <div className="rounded-xl border border-slate-200 bg-white p-6">
              <div className="flex items-center gap-2.5">
                <MessageSquare className="h-5 w-5 text-[#C81E1E]" aria-hidden="true" />
                <h2 className="font-display text-lg font-bold text-[#162647]">
                  Mündliche Prüfung · {sprechen.title}
                </h2>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-slate-700">
                {sprechen.overview}
              </p>

              <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
                {sprechen.tasks.map((task, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl border border-slate-200 bg-slate-50/70 p-4"
                  >
                    <h3 className="font-display text-sm font-bold text-[#162647]">
                      {task.heading}
                    </h3>
                    <p className="mt-1 text-xs text-slate-600">{task.description}</p>
                    <ul className="mt-2.5 list-disc space-y-1 pl-4 text-xs text-slate-800">
                      {task.prompts.map((p, i) => (
                        <li key={i}>{p}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              <div className="mt-6">
                <h3 className="font-display text-sm font-bold text-[#162647]">
                  Wichtige Redemittel für diesen Teil
                </h3>
                <div className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-2">
                  {sprechen.redemittel.map((group, idx) => (
                    <div
                      key={idx}
                      className="rounded-xl border border-slate-200 bg-white p-4"
                    >
                      <p className="text-xs font-bold uppercase tracking-wider text-[#C81E1E]">
                        {group.category}
                      </p>
                      <ul className="mt-2 space-y-1 text-xs text-slate-700">
                        {group.phrases.map((ph, i) => (
                          <li key={i}>• {ph}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        )}

        {/* ======================================= */}
        {/* TAB 9: TELC GESAMTAUSWERTUNG            */}
        {/* ======================================= */}
        {activeTab === 'auswertung' && (
          <section
            data-testid="modelltest-summary"
            className="mt-6 rounded-xl border border-slate-200 bg-white p-6"
          >
            {!submitted ? (
              <div className="py-8 text-center">
                <Award
                  className="mx-auto h-10 w-10 text-[#162647]"
                  aria-hidden="true"
                />
                <h2 className="mt-3 font-display text-xl font-bold text-[#162647]">
                  Bereit für die Auswertung?
                </h2>
                <p className="mx-auto mt-1 max-w-md text-sm text-slate-600">
                  Sie können alle Aufgaben in Ruhe bearbeiten und jederzeit auf
                  „Prüfung komplett abgeben &amp; auswerten“ klicken, um Ihr
                  TELC-Gesamtergebnis einzusehen.
                </p>
                <button
                  type="button"
                  onClick={handleSubmitExam}
                  className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#C81E1E] px-6 py-3 text-sm font-semibold text-white hover:bg-[#DC2626]"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>Jetzt auswerten</span>
                </button>
              </div>
            ) : (
              <div>
                <div
                  className={`flex flex-col gap-4 rounded-xl border p-6 sm:flex-row sm:items-center sm:justify-between ${
                    overallSummary.passed
                      ? 'border-emerald-300 bg-emerald-50 text-emerald-950'
                      : 'border-amber-300 bg-amber-50 text-amber-950'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    {overallSummary.passed ? (
                      <CheckCircle2
                        className="mt-1 h-7 w-7 shrink-0 text-emerald-700"
                        aria-hidden="true"
                      />
                    ) : (
                      <XCircle
                        className="mt-1 h-7 w-7 shrink-0 text-amber-700"
                        aria-hidden="true"
                      />
                    )}
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider">
                        TELC Gesamtauswertung · Niveau {exercise.level}
                      </p>
                      <h2 className="mt-1 font-display text-2xl font-bold">
                        {overallSummary.gradeLabel} ({overallSummary.percentage}%)
                      </h2>
                      <p className="mt-1 text-sm">
                        Gesamtpunktzahl:{' '}
                        <strong className="font-mono tabular-nums">
                          {overallSummary.score} / {overallSummary.maxScore}
                        </strong>{' '}
                        (Bestehensgrenze: {exercise.passingPercentage}%)
                      </p>
                    </div>
                  </div>
                </div>

                <h3 className="mt-6 font-display text-base font-bold text-[#162647]">
                  Ergebnisse nach Prüfungsteilen
                </h3>
                <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {subtestScores.map((sub) => (
                    <div
                      key={sub.id}
                      className="rounded-xl border border-slate-200 bg-slate-50/70 p-4"
                    >
                      <p className="text-xs font-semibold text-slate-600">{sub.label}</p>
                      <div className="mt-2 flex items-baseline justify-between">
                        <span className="font-mono text-lg font-bold text-[#162647] tabular-nums">
                          {sub.score} / {sub.maxScore}
                        </span>
                        <span
                          className={`font-mono text-xs font-bold tabular-nums ${
                            sub.percentage >= 60 ? 'text-emerald-700' : 'text-amber-700'
                          }`}
                        >
                          {sub.percentage}%
                        </span>
                      </div>
                      <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-200">
                        <div
                          className={`h-full rounded-full ${
                            sub.percentage >= 60 ? 'bg-emerald-600' : 'bg-[#C81E1E]'
                          }`}
                          style={{ width: `${sub.percentage}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </section>
        )}

        {/* Bottom Step Footer */}
        {activeTab !== 'auswertung' && (
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs text-slate-500">
              Hinweis: Sie können frei zwischen allen Teilen (Lesen, Sprachbausteine, Hören, Schreiben) wechseln.
            </p>
            <button
              type="button"
              onClick={goNextTab}
              className="inline-flex items-center gap-2 rounded-xl bg-[#162647] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#1E345E]"
            >
              <span>Weiter zum nächsten Teil</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        )}
      </main>
    </div>
  );
}
