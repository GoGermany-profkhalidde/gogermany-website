import {
  BellRing,
  Eye,
  EyeOff,
  Headphones,
  Pause,
  Play,
  RotateCcw,
  Square,
  Volume2,
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import type { HoerenExercise } from '../../types/exam';
import {
  estimateSegmentDurationMs,
  getSpeakerPitch,
  pickBestGermanVoice,
  playExamGong,
} from '../../utils/audioPlayer';
import { gradeAnswerMap, type GradingResult } from '../../utils/examLogic';
import {
  resolveExamTaskFeedback,
  type ExamEvidenceAnchor,
  type ResolvedExamExplanation,
} from '../../utils/examEvidenceEngine';
import {
  EvidenceHighlightedText,
  useEvidenceScrollFlash,
} from '../examEvidence/EvidenceHighlightedText';
import { EvidenceExplanationBox } from '../examEvidence/EvidenceExplanationBox';
import { ExerciseShell, GradingActions } from './ExerciseShell';

interface HoerenViewProps {
  exercise: HoerenExercise;
  onComplete: (score: number, maxScore: number) => void;
  onBackToCatalog: () => void;
  onBackToHome: () => void;
}

export function HoerenView({
  exercise,
  onComplete,
  onBackToCatalog,
  onBackToHome,
}: HoerenViewProps) {
  const [answers, setAnswers] = useState<Record<number, 'richtig' | 'falsch'>>({});
  const [result, setResult] = useState<GradingResult | null>(null);
  const [showTranscript, setShowTranscript] = useState(false);
  const { activeAnchorId, jumpToEvidence, clearFlash } = useEvidenceScrollFlash();

  const { feedbackByNumber, anchorsBySegment } = useMemo(() => {
    const fbMap = new Map<number, ResolvedExamExplanation>();
    const segAnchors = new Map<number, ExamEvidenceAnchor[]>();
    if (!result) return { feedbackByNumber: fbMap, anchorsBySegment: segAnchors };

    for (const st of exercise.statements) {
      const segIdx =
        typeof st.segmentIndex === 'number'
          ? st.segmentIndex
          : Math.min(st.number - 1, exercise.transcript.length - 1);
      const sourceLine = exercise.transcript[segIdx]?.line ?? exercise.transcript.map((t) => t.line).join(' ');
      const fb = resolveExamTaskFeedback({
        kind: 'hoeren',
        taskNumber: st.number,
        correctAnswerLabel: st.correct === 'richtig' ? 'Richtig (+)' : 'Falsch (-)',
        promptText: st.text,
        sourceText: sourceLine,
        authoredExplanationDe: st.explanation,
        isTrueFalse: true,
        expectedBoolean: st.correct === 'richtig',
        anchorIdPrefix: `hoeren-${exercise.id}`,
      });
      fbMap.set(st.number, fb);
      if (fb.evidenceQuote && fb.anchorId && segIdx >= 0) {
        const list = segAnchors.get(segIdx) ?? [];
        list.push({
          taskNumber: st.number,
          badgeLabel: `Aufgabe ${st.number}`,
          quote: fb.evidenceQuote,
          anchorId: fb.anchorId,
          isCorrect: result.details[st.number] === true,
        });
        segAnchors.set(segIdx, list);
      }
    }
    return { feedbackByNumber: fbMap, anchorsBySegment: segAnchors };
  }, [exercise.id, exercise.statements, exercise.transcript, result]);

  // Audio playback state (Web Speech API + Web Audio TELC Gong + deterministic timer fallback)
  const [isPlaying, setIsPlaying] = useState(false);
  const [playSingleSegmentOnly, setPlaySingleSegmentOnly] = useState(false);
  const [currentLineIndex, setCurrentLineIndex] = useState<number>(0);
  const [playbackRate, setPlaybackRate] = useState<0.85 | 1.0 | 1.15>(1.0);
  const [gongEnabled, setGongEnabled] = useState(true);
  const [germanVoices, setGermanVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [selectedVoiceName, setSelectedVoiceName] = useState<string>('');

  const fallbackTimerRef = useRef<number | null>(null);
  const isPlayingRef = useRef(false);
  const playbackSessionRef = useRef(0);

  useEffect(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;

    const loadVoices = () => {
      const voices = window.speechSynthesis.getVoices();
      const deVoices = voices.filter((v) => v.lang.toLowerCase().startsWith('de'));
      setGermanVoices(deVoices);
      if (deVoices.length > 0) {
        setSelectedVoiceName((prev) => {
          if (prev && deVoices.some((v) => v.name === prev)) return prev;
          return pickBestGermanVoice(deVoices)?.name ?? deVoices[0].name;
        });
      }
    };

    loadVoices();
    window.speechSynthesis.addEventListener?.('voiceschanged', loadVoices);
    return () => {
      window.speechSynthesis.removeEventListener?.('voiceschanged', loadVoices);
    };
  }, []);

  const stopPlayback = () => {
    playbackSessionRef.current += 1;
    isPlayingRef.current = false;
    setIsPlaying(false);
    setPlaySingleSegmentOnly(false);
    if (fallbackTimerRef.current !== null) {
      window.clearTimeout(fallbackTimerRef.current);
      fallbackTimerRef.current = null;
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  };

  useEffect(() => {
    setAnswers({});
    setResult(null);
    setCurrentLineIndex(0);
    setShowTranscript(false);
    return () => stopPlayback();
  }, [exercise.id]);

  const speakSegment = async (
    startIdx: number,
    rate: number,
    singleOnly: boolean,
    sessionId: number,
    withGong: boolean
  ) => {
    if (sessionId !== playbackSessionRef.current || !isPlayingRef.current) return;
    if (startIdx >= exercise.transcript.length || startIdx < 0) {
      stopPlayback();
      setCurrentLineIndex(0);
      return;
    }

    setCurrentLineIndex(startIdx);
    const segment = exercise.transcript[startIdx];

    if (withGong && gongEnabled) {
      await playExamGong();
      if (sessionId !== playbackSessionRef.current || !isPlayingRef.current) return;
    }

    const hasSpeech =
      typeof window !== 'undefined' &&
      'speechSynthesis' in window &&
      typeof SpeechSynthesisUtterance !== 'undefined';

    const estimatedMs = estimateSegmentDurationMs(segment.line, rate);

    const advance = () => {
      if (sessionId !== playbackSessionRef.current || !isPlayingRef.current) return;
      if (fallbackTimerRef.current !== null) {
        window.clearTimeout(fallbackTimerRef.current);
        fallbackTimerRef.current = null;
      }
      if (singleOnly) {
        stopPlayback();
        return;
      }
      speakSegment(startIdx + 1, rate, false, sessionId, exercise.part !== 2);
    };

    const allVoices = hasSpeech ? window.speechSynthesis.getVoices() : [];

    if (hasSpeech && allVoices.length > 0) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(segment.line);
      utterance.lang = 'de-DE';
      utterance.rate = rate;
      utterance.pitch = getSpeakerPitch(segment.speaker);

      const chosenVoice = pickBestGermanVoice(allVoices, selectedVoiceName);
      if (chosenVoice) {
        utterance.voice = chosenVoice;
      }

      const speechStartedAt = Date.now();
      let advanced = false;
      const safeAdvance = () => {
        if (advanced) return;
        advanced = true;
        advance();
      };

      utterance.onend = safeAdvance;
      utterance.onerror = (ev) => {
        if (ev.error === 'canceled' || ev.error === 'interrupted') return;
        // If TTS engine errors immediately without speaking, keep live timed fallback
        if (Date.now() - speechStartedAt < 450) {
          return;
        }
        safeAdvance();
      };

      fallbackTimerRef.current = window.setTimeout(safeAdvance, estimatedMs + 1500);
      window.speechSynthesis.speak(utterance);
    } else {
      fallbackTimerRef.current = window.setTimeout(advance, estimatedMs);
    }
  };

  const startPlayback = (startIdx: number, singleOnly: boolean) => {
    stopPlayback();
    const sessionId = playbackSessionRef.current;
    isPlayingRef.current = true;
    setIsPlaying(true);
    setPlaySingleSegmentOnly(singleOnly);
    speakSegment(startIdx, playbackRate, singleOnly, sessionId, true);
  };

  const handleTogglePlayAll = () => {
    if (isPlaying && !playSingleSegmentOnly) {
      stopPlayback();
    } else {
      startPlayback(currentLineIndex, false);
    }
  };

  const handleRestartAudio = () => {
    startPlayback(0, false);
  };

  const handleCheck = () => {
    const correctMap: Record<number, 'richtig' | 'falsch'> = {};
    for (const s of exercise.statements) {
      correctMap[s.number] = s.correct;
    }
    const graded = gradeAnswerMap(answers, correctMap);
    setResult(graded);
    onComplete(graded.score, graded.maxScore);
  };

  const handleReset = () => {
    setAnswers({});
    setResult(null);
    clearFlash();
  };

  const progressPct =
    exercise.transcript.length > 0
      ? Math.round(((currentLineIndex + (isPlaying ? 1 : 0)) / exercise.transcript.length) * 100)
      : 0;

  const activeSegment = exercise.transcript[currentLineIndex];

  return (
    <ExerciseShell
      level={exercise.level}
      categoryTitle={exercise.partLabel}
      title={exercise.title}
      subtitle={exercise.instructions}
      onBackToCatalog={onBackToCatalog}
      onBackToHome={onBackToHome}
    >
      {/* Audio Player Card */}
      <section
        aria-label="Audio-Wiedergabe"
        className="mb-6 rounded-2xl border border-slate-200 border-l-4 border-l-[#25509A] bg-white p-6 shadow-sm"
      >
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={handleTogglePlayAll}
              className="inline-flex items-center gap-2 rounded-xl bg-[#162647] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#1E345E] focus-visible:outline-2 focus-visible:outline-[#162647] whitespace-nowrap shrink-0"
            >
              {isPlaying && !playSingleSegmentOnly ? (
                <>
                  <Pause className="h-4 w-4" aria-hidden="true" />
                  <span>Pause</span>
                </>
              ) : (
                <>
                  <Play className="h-4 w-4" aria-hidden="true" />
                  <span>Komplettes Audio abspielen</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={handleRestartAudio}
              aria-label="Audio von vorn starten"
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 whitespace-nowrap shrink-0"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Neustart</span>
            </button>
            {isPlaying && (
              <button
                type="button"
                onClick={stopPlayback}
                aria-label="Wiedergabe stoppen"
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#C81E1E]/30 bg-rose-50 px-3 py-2.5 text-xs font-semibold text-[#C81E1E] hover:bg-rose-100 whitespace-nowrap shrink-0"
              >
                <Square className="h-3 w-3 fill-current" aria-hidden="true" />
                <span>Stopp</span>
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div
              role="group"
              aria-label="Sprechgeschwindigkeit"
              className="inline-flex items-center gap-1 rounded-lg bg-slate-100 p-1"
            >
              {([0.85, 1.0, 1.15] as const).map((rate) => (
                <button
                  key={rate}
                  type="button"
                  onClick={() => setPlaybackRate(rate)}
                  className={`rounded-md px-2.5 py-1 font-mono text-xs font-semibold transition-colors ${
                    playbackRate === rate
                      ? 'bg-white text-[#162647] shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {rate === 0.85 ? '0.85x Langsam' : rate === 1.0 ? '1.0x Normal' : '1.15x Schnell'}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setGongEnabled((g) => !g)}
              aria-pressed={gongEnabled}
              title="Prüfungs-Gong vor jedem Hörabschnitt"
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                gongEnabled
                  ? 'border-amber-300 bg-amber-50 text-[#162647]'
                  : 'border-slate-200 bg-white text-slate-500 hover:bg-slate-50'
              }`}
            >
              <BellRing className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Gong {gongEnabled ? 'An' : 'Aus'}</span>
            </button>

            <button
              type="button"
              onClick={() => setShowTranscript((prev) => !prev)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 whitespace-nowrap shrink-0"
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
          </div>
        </div>

        {/* Optional German voice selector when multiple DE voices are present */}
        {germanVoices.length > 1 && (
          <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-slate-600">
            <label htmlFor="hoeren-voice-select" className="font-medium text-slate-700">
              Deutsche Stimme:
            </label>
            <select
              id="hoeren-voice-select"
              value={selectedVoiceName}
              onChange={(e) => setSelectedVoiceName(e.target.value)}
              className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-800 focus:border-[#162647] focus:outline-none"
            >
              {germanVoices.map((v) => (
                <option key={v.name} value={v.name}>
                  {v.name} ({v.lang})
                </option>
              ))}
            </select>
          </div>
        )}

        {/* Clickable Track / Segment Selector */}
        <div className="mt-4 border-t border-slate-100 pt-4">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
            <span className="inline-flex items-center gap-1.5 font-medium text-slate-700">
              <Headphones className="h-3.5 w-3.5 text-[#C81E1E]" aria-hidden="true" />
              Hörabschnitte direkt wählen ({exercise.transcript.length} Spuren):
            </span>
            <span className="font-mono tabular-nums">
              Abschnitt {Math.min(currentLineIndex + 1, exercise.transcript.length)} /{' '}
              {exercise.transcript.length}
            </span>
          </div>

          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {exercise.transcript.map((seg, idx) => {
              const active = idx === currentLineIndex && isPlaying;
              const selected = idx === currentLineIndex;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => startPlayback(idx, exercise.part !== 2)}
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                    active
                      ? 'border-[#C81E1E] bg-[#C81E1E] text-white shadow-sm'
                      : selected
                      ? 'border-[#162647] bg-[#162647]/10 text-[#162647]'
                      : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-[#162647]/50 hover:bg-slate-100'
                  }`}
                >
                  <Play className="h-3 w-3" aria-hidden="true" />
                  <span>{seg.speaker}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Audio Progress Track & Live Status */}
        <div className="mt-4">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span className="inline-flex items-center gap-1.5 font-medium text-slate-700">
              <Volume2 className="h-3.5 w-3.5 text-[#C81E1E]" aria-hidden="true" />
              {isPlaying && activeSegment
                ? `Wiedergabe: ${activeSegment.speaker}`
                : 'Bereit zur Wiedergabe — klicken Sie auf Abspielen oder eine Spur'}
            </span>
            <span className="font-mono tabular-nums">{progressPct}%</span>
          </div>
          <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#162647] via-[#C81E1E] to-[#EAB308] transition-all duration-300"
              style={{ width: `${Math.min(100, Math.max(isPlaying ? 12 : 0, progressPct))}%` }}
            />
          </div>

          {isPlaying && activeSegment && (
            <div
              aria-live="polite"
              className="mt-3 rounded-xl border border-amber-300/80 bg-amber-50/70 px-4 py-3 text-sm text-slate-800"
            >
              <p className="font-display text-xs font-bold text-[#162647]">
                Aktueller Hörtext · {activeSegment.speaker}
              </p>
              <p className="mt-1 leading-relaxed">{activeSegment.line}</p>
            </div>
          )}
        </div>

        {showTranscript && (
          <div className="mt-5 space-y-2.5 border-t border-slate-100 pt-4">
            {exercise.transcript.map((item, idx) => (
              <div
                key={idx}
                className={`rounded-xl border p-3.5 text-sm ${
                  isPlaying && idx === currentLineIndex
                    ? 'border-amber-300 bg-amber-50/70'
                    : 'border-slate-100 bg-slate-50/70'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="font-display text-xs font-bold text-[#162647]">
                    {item.speaker}
                  </p>
                  <button
                    type="button"
                    onClick={() => startPlayback(idx, true)}
                    className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white px-2 py-0.5 text-[11px] font-semibold text-[#162647] hover:bg-slate-100"
                  >
                    <Play className="h-2.5 w-2.5" aria-hidden="true" />
                    <span>Abspielen</span>
                  </button>
                </div>
                <p className="mt-1 leading-relaxed text-slate-800">
                  <EvidenceHighlightedText
                    text={item.line}
                    anchors={result ? anchorsBySegment.get(idx) ?? [] : []}
                    activeAnchorId={activeAnchorId}
                    keyPrefix={`hoeren-tr-${idx}`}
                  />
                </p>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Richtig / Falsch Statements */}
      <section aria-label="Aussagen prüfen" className="space-y-3">
        <div className="flex items-center justify-between px-1">
          <h2 className="font-display text-base font-bold text-[#162647]">
            Prüfungsfragen ({exercise.statements.length} Aussagen)
          </h2>
          <span className="font-mono text-xs text-slate-500 tabular-nums">
            {Object.keys(answers).length} / {exercise.statements.length} beantwortet
          </span>
        </div>

        {exercise.statements.map((st) => {
          const isGraded = result !== null;
          const isCorrect = result?.details[st.number] === true;
          const chosen = answers[st.number];
          const segIdx =
            typeof st.segmentIndex === 'number'
              ? st.segmentIndex
              : Math.min(st.number - 1, exercise.transcript.length - 1);
          const isSegmentPlaying = isPlaying && currentLineIndex === segIdx;
          const feedback = feedbackByNumber.get(st.number);

          return (
            <div
              key={st.number}
              className={`rounded-2xl border border-l-4 bg-white p-5 shadow-sm ${
                isGraded
                  ? isCorrect
                    ? 'border-emerald-300 border-l-emerald-500'
                    : 'border-rose-300 border-l-rose-500'
                  : isSegmentPlaying
                  ? 'border-amber-400 border-l-amber-500 ring-1 ring-amber-300/60'
                  : 'border-slate-200 border-l-[#25509A]'
              }`}
            >
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex-1">
                  <p className="text-[15px] font-medium text-slate-900">
                    <span className="mr-2 font-mono font-bold text-[#162647]">
                      {st.number}.
                    </span>
                    {st.text}
                  </p>
                </div>

                <div className="flex shrink-0 flex-wrap items-center gap-2">
                  {segIdx >= 0 && segIdx < exercise.transcript.length && (
                    <button
                      type="button"
                      onClick={() => {
                        if (isSegmentPlaying) {
                          stopPlayback();
                        } else {
                          startPlayback(segIdx, true);
                        }
                      }}
                      aria-label={`Audio zu Aussage ${st.number} ${
                        isSegmentPlaying ? 'stoppen' : 'abspielen'
                      }`}
                      className={`inline-flex items-center gap-1 rounded-lg border px-3 py-2 text-xs font-semibold transition-colors ${
                        isSegmentPlaying
                          ? 'border-[#C81E1E] bg-[#C81E1E] text-white'
                          : 'border-amber-300 bg-amber-50 text-[#162647] hover:bg-amber-100'
                      }`}
                    >
                      {isSegmentPlaying ? (
                        <>
                          <Square className="h-3 w-3 fill-current" aria-hidden="true" />
                          <span>Stopp</span>
                        </>
                      ) : (
                        <>
                          <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Anhören</span>
                        </>
                      )}
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => {
                      setAnswers((prev) => ({ ...prev, [st.number]: 'richtig' }));
                      if (result) setResult(null);
                    }}
                    className={`rounded-lg border px-4 py-2 text-xs font-semibold transition-colors ${
                      chosen === 'richtig'
                        ? 'border-[#162647] bg-[#162647] text-white'
                        : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-[#162647]/50'
                    }`}
                  >
                    Richtig
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setAnswers((prev) => ({ ...prev, [st.number]: 'falsch' }));
                      if (result) setResult(null);
                    }}
                    className={`rounded-lg border px-4 py-2 text-xs font-semibold transition-colors ${
                      chosen === 'falsch'
                        ? 'border-[#162647] bg-[#162647] text-white'
                        : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-[#162647]/50'
                    }`}
                  >
                    Falsch
                  </button>
                </div>
              </div>

              {isGraded && feedback && (
                <EvidenceExplanationBox
                  feedback={feedback}
                  isCorrect={isCorrect}
                  showInTextLabel="Stelle im Hörtext zeigen"
                  onShowInText={(anchorId) =>
                    jumpToEvidence(anchorId, () => setShowTranscript(true))
                  }
                />
              )}
            </div>
          );
        })}
      </section>

      <GradingActions
        result={result}
        onCheck={handleCheck}
        onReset={handleReset}
        onBackToCatalog={onBackToCatalog}
      />
    </ExerciseShell>
  );
}
