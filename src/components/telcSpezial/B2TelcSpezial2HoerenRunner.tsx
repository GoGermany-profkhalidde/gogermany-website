import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  FileText,
  Headphones,
  Lock,
  Megaphone,
  Mic,
  Pause,
  Play,
  RotateCcw,
  Square,
  Volume2,
  XCircle,
} from 'lucide-react';
import type {
  B2TelcSpezial2HoerenEvalResult,
  B2TelcSpezial2HoerenItemNumber,
  B2TelcSpezial2HoerenTopic,
} from '../../types/b2TelcSpezial2Hoeren';
import {
  buildB2TelcSpezial2HoerenEvidence,
  evaluateB2TelcSpezial2HoerenTopic,
  formatHoerenPoints,
  isB2TelcSpezial2HoerenUnlocked,
  probeOriginalMp3Availability,
  SPEZIAL2_HOEREN_INSTRUCTION_AR,
  SPEZIAL2_HOEREN_INSTRUCTION_DE,
  SPEZIAL2_HOEREN_TEIL2_INSTRUCTION_AR,
  SPEZIAL2_HOEREN_TEIL2_INSTRUCTION_DE,
  SPEZIAL2_HOEREN_TEIL3_INSTRUCTION_AR,
  SPEZIAL2_HOEREN_TEIL3_INSTRUCTION_DE,
} from '../../utils/b2TelcSpezial2HoerenLogic';
import { formatSpezialCountdown } from '../../utils/b2TelcSpezialLogic';
import {
  isGermanSpeechSupported,
  selectGermanVoice,
  stopGermanSpeech,
} from '../learningCenter/LearningCenterSpeech';
import { EvidenceExplanationBox } from '../examEvidence/EvidenceExplanationBox';
import {
  EvidenceHighlightedText,
  useEvidenceScrollFlash,
} from '../examEvidence/EvidenceHighlightedText';
import {
  ExerciseBottomActions,
  ExerciseHeaderBanner,
} from '../shared/UnifiedExerciseFrame';

export interface B2TelcSpezial2HoerenRunnerProps {
  topic: B2TelcSpezial2HoerenTopic;
  totalTopicsInPart?: number;
  hasFullAccess: boolean;
  isAdmin?: boolean;
  nextTopic: B2TelcSpezial2HoerenTopic | null;
  onBack: () => void;
  onBackToHome: () => void;
  onOpenNextTopic: (target: B2TelcSpezial2HoerenTopic) => void;
  onEvaluated: (result: B2TelcSpezial2HoerenEvalResult) => void;
}

type PlaybackSpeed = 0.85 | 1;
type AudioEngineMode = 'mp3' | 'tts';

function formatAudioSeconds(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '00:00';
  const total = Math.floor(seconds);
  const mins = Math.floor(total / 60);
  const secs = total % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function B2TelcSpezial2HoerenRunner({
  topic,
  totalTopicsInPart,
  hasFullAccess,
  isAdmin = false,
  nextTopic,
  onBack,
  onBackToHome,
  onOpenNextTopic,
  onEvaluated,
}: B2TelcSpezial2HoerenRunnerProps) {
  const isTeil2 = topic.part === 2;
  const isTeil3 = topic.part === 3;
  const resolvedTotalTopics =
    totalTopicsInPart ?? (isTeil2 ? 73 : isTeil3 ? 56 : 62);
  const totalSegments = topic.transcriptMessages.length;

  const [answers, setAnswers] = useState<
    Partial<Record<B2TelcSpezial2HoerenItemNumber, boolean>>
  >({});
  const [evalResult, setEvalResult] =
    useState<B2TelcSpezial2HoerenEvalResult | null>(null);
  const [secondsLeft, setSecondsLeft] = useState<number>(
    topic.durationMinutes * 60
  );
  const [timerRunning, setTimerRunning] = useState<boolean>(true);
  const [playbackSpeed, setPlaybackSpeed] = useState<PlaybackSpeed>(1);

  // MP3 availability probing:
  // - Teil 1 topics 01–29: explicit Original-MP3s (/audio/01.mp3 .. /audio/29.mp3)
  // - Teil 2 topics 01–73: silent optional probe (/audio/teil2/01.mp3 ..), default German radio interview TTS
  const probeMp3Path = topic.originalMp3Path ?? topic.optionalMp3ProbePath;
  const hasExplicitMp3 = Boolean(topic.originalMp3Path);
  const [mp3Status, setMp3Status] = useState<'checking' | 'ready' | 'unavailable'>(
    () => (probeMp3Path ? 'checking' : 'unavailable')
  );
  const [preferredMode, setPreferredMode] = useState<AudioEngineMode>(() =>
    probeMp3Path ? 'mp3' : 'tts'
  );

  // HTML5 MP3 player state
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [mp3Playing, setMp3Playing] = useState<boolean>(false);
  const [mp3CurrentTime, setMp3CurrentTime] = useState<number>(0);
  const [mp3Duration, setMp3Duration] = useState<number>(0);

  // Sequential German TTS player state (Teil 1: Meldung 1..5, Teil 2: Moderator/in + Gast Interview 1..10)
  const speechSupported = isGermanSpeechSupported();
  const [ttsStatus, setTtsStatus] = useState<'idle' | 'playing' | 'paused'>('idle');
  const [ttsMessageIndex, setTtsMessageIndex] = useState<number>(0);
  const ttsSessionRef = useRef<number>(0);
  const ttsRateRef = useRef<PlaybackSpeed>(1);
  const ttsPauseTimerRef = useRef<number | null>(null);

  const { activeAnchorId, jumpToEvidence, clearFlash } = useEvidenceScrollFlash();

  const effectiveMode: AudioEngineMode =
    Boolean(probeMp3Path) && mp3Status === 'ready' && preferredMode === 'mp3'
      ? 'mp3'
      : 'tts';

  const showOriginalAudioBadge =
    hasExplicitMp3 || (Boolean(probeMp3Path) && mp3Status === 'ready');

  const stopTtsPlayback = useCallback(() => {
    ttsSessionRef.current += 1;
    if (ttsPauseTimerRef.current !== null && typeof window !== 'undefined') {
      window.clearTimeout(ttsPauseTimerRef.current);
      ttsPauseTimerRef.current = null;
    }
    stopGermanSpeech();
    setTtsStatus('idle');
    setTtsMessageIndex(0);
  }, []);

  const stopMp3Playback = useCallback(() => {
    const el = audioRef.current;
    if (el) {
      try {
        el.pause();
        el.currentTime = 0;
      } catch {
        // Ignore audio reset issues
      }
    }
    setMp3Playing(false);
    setMp3CurrentTime(0);
  }, []);

  const stopAllAudio = useCallback(() => {
    stopTtsPlayback();
    stopMp3Playback();
  }, [stopMp3Playback, stopTtsPlayback]);

  // Reset state whenever topic changes
  useEffect(() => {
    stopAllAudio();
    clearFlash();
    setAnswers({});
    setEvalResult(null);
    setSecondsLeft(topic.durationMinutes * 60);
    setTimerRunning(true);
    setPlaybackSpeed(1);
    ttsRateRef.current = 1;
    setMp3Duration(0);
    setPreferredMode(probeMp3Path ? 'mp3' : 'tts');
    setMp3Status(probeMp3Path ? 'checking' : 'unavailable');
  }, [topic.id, topic.durationMinutes, probeMp3Path, stopAllAudio, clearFlash]);

  // Probe whether static Original-MP3 exists on the host (true on gogermany.club)
  useEffect(() => {
    if (!probeMp3Path) {
      setMp3Status('unavailable');
      return;
    }
    const controller = new AbortController();
    setMp3Status('checking');
    probeOriginalMp3Availability(probeMp3Path, controller.signal).then(
      (ok) => {
        if (controller.signal.aborted) return;
        setMp3Status(ok ? 'ready' : 'unavailable');
      }
    );
    return () => controller.abort();
  }, [probeMp3Path]);

  // Cleanup audio on unmount
  useEffect(() => {
    return () => {
      ttsSessionRef.current += 1;
      if (ttsPauseTimerRef.current !== null && typeof window !== 'undefined') {
        window.clearTimeout(ttsPauseTimerRef.current);
      }
      stopGermanSpeech();
    };
  }, []);

  // Exam countdown timer
  useEffect(() => {
    if (!timerRunning || evalResult) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning, evalResult]);

  // Keep HTML5 audio playback rate in sync
  useEffect(() => {
    ttsRateRef.current = playbackSpeed;
    if (audioRef.current) {
      audioRef.current.playbackRate = playbackSpeed;
    }
  }, [playbackSpeed]);

  // Speak radio news (Teil 1) or Moderator/in + Gast radio interview (Teil 2) sequentially from `startIndex`
  const speakFromMessage = useCallback(
    (startIndex: number, rate: PlaybackSpeed) => {
      if (
        typeof window === 'undefined' ||
        !('speechSynthesis' in window) ||
        typeof SpeechSynthesisUtterance === 'undefined'
      ) {
        return;
      }

      stopMp3Playback();
      ttsSessionRef.current += 1;
      const mySession = ttsSessionRef.current;

      if (ttsPauseTimerRef.current !== null) {
        window.clearTimeout(ttsPauseTimerRef.current);
        ttsPauseTimerRef.current = null;
      }
      stopGermanSpeech();

      const messages = topic.transcriptMessages;
      const clampedStart = Math.max(0, Math.min(startIndex, messages.length - 1));

      const createUtterance = (text: string, pitch: number): SpeechSynthesisUtterance => {
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'de-DE';
        utterance.pitch = pitch;
        utterance.rate = rate;
        const voice = selectGermanVoice();
        if (voice) {
          try {
            utterance.voice = voice;
          } catch {
            // Keep browser default de-DE voice
          }
        }
        return utterance;
      };

      const speakIndex = (idx: number) => {
        if (ttsSessionRef.current !== mySession) return;
        if (idx >= messages.length) {
          setTtsStatus('idle');
          setTtsMessageIndex(0);
          return;
        }

        const msg = messages[idx];
        setTtsMessageIndex(idx);
        setTtsStatus('playing');

        try {
          if (topic.part === 2 && msg.moderatorQuestion) {
            const modUtterance = createUtterance(msg.moderatorQuestion, 1.04);
            modUtterance.onend = () => {
              if (ttsSessionRef.current !== mySession) return;
              ttsPauseTimerRef.current = window.setTimeout(() => {
                ttsPauseTimerRef.current = null;
                if (ttsSessionRef.current !== mySession) return;
                const guestUtterance = createUtterance(msg.text, 0.96);
                guestUtterance.onend = () => {
                  if (ttsSessionRef.current !== mySession) return;
                  ttsPauseTimerRef.current = window.setTimeout(() => {
                    ttsPauseTimerRef.current = null;
                    speakIndex(idx + 1);
                  }, 580);
                };
                guestUtterance.onerror = () => {
                  if (ttsSessionRef.current !== mySession) return;
                  setTtsStatus('idle');
                };
                window.speechSynthesis.speak(guestUtterance);
              }, 260);
            };
            modUtterance.onerror = () => {
              if (ttsSessionRef.current !== mySession) return;
              setTtsStatus('idle');
            };
            window.speechSynthesis.speak(modUtterance);
            return;
          }

          const spokenLead =
            topic.part === 3
              ? `Ansage ${idx + 1}. ${msg.text}`
              : `Meldung ${idx + 1}. ${msg.text}`;
          const utterance = createUtterance(spokenLead, 1.0);

          utterance.onend = () => {
            if (ttsSessionRef.current !== mySession) return;
            ttsPauseTimerRef.current = window.setTimeout(() => {
              ttsPauseTimerRef.current = null;
              speakIndex(idx + 1);
            }, 650);
          };

          utterance.onerror = () => {
            if (ttsSessionRef.current !== mySession) return;
            setTtsStatus('idle');
          };

          window.speechSynthesis.speak(utterance);
        } catch {
          if (ttsSessionRef.current === mySession) {
            setTtsStatus('idle');
          }
        }
      };

      ttsPauseTimerRef.current = window.setTimeout(() => {
        ttsPauseTimerRef.current = null;
        speakIndex(clampedStart);
      }, 90);
    },
    [stopMp3Playback, topic.part, topic.transcriptMessages]
  );

  const handleToggleTtsPlayPause = () => {
    if (!speechSupported) return;

    if (ttsStatus === 'playing') {
      // Pause reliably across browsers by cancelling current queue while preserving message index
      ttsSessionRef.current += 1;
      if (ttsPauseTimerRef.current !== null) {
        window.clearTimeout(ttsPauseTimerRef.current);
        ttsPauseTimerRef.current = null;
      }
      try {
        window.speechSynthesis.cancel();
      } catch {
        // Ignore cancel issues
      }
      setTtsStatus('paused');
      return;
    }

    if (ttsStatus === 'paused') {
      speakFromMessage(ttsMessageIndex, playbackSpeed);
      return;
    }

    speakFromMessage(0, playbackSpeed);
  };

  const handleToggleMp3PlayPause = () => {
    const el = audioRef.current;
    if (!el) return;
    stopTtsPlayback();
    el.playbackRate = playbackSpeed;
    if (el.paused) {
      const p = el.play();
      if (p && typeof p.catch === 'function') {
        p.catch(() => {
          setMp3Playing(false);
          setMp3Status('unavailable');
        });
      }
    } else {
      el.pause();
    }
  };

  const handleChangeSpeed = (nextSpeed: PlaybackSpeed) => {
    setPlaybackSpeed(nextSpeed);
    ttsRateRef.current = nextSpeed;
    if (audioRef.current) {
      audioRef.current.playbackRate = nextSpeed;
    }
    if (effectiveMode === 'tts' && ttsStatus === 'playing') {
      speakFromMessage(ttsMessageIndex, nextSpeed);
    }
  };

  const handleSelectAnswer = (
    itemNumber: B2TelcSpezial2HoerenItemNumber,
    value: boolean
  ) => {
    if (evalResult) return;
    setAnswers((prev) => ({ ...prev, [itemNumber]: value }));
  };

  const handleSubmit = () => {
    stopAllAudio();
    const result = evaluateB2TelcSpezial2HoerenTopic(topic, answers);
    setEvalResult(result);
    setTimerRunning(false);
    onEvaluated(result);
  };

  const handleReset = () => {
    stopAllAudio();
    clearFlash();
    setAnswers({});
    setEvalResult(null);
    setSecondsLeft(topic.durationMinutes * 60);
    setTimerRunning(true);
  };

  const answeredCount = useMemo(
    () =>
      topic.items.reduce(
        (sum, item) => sum + (typeof answers[item.number] === 'boolean' ? 1 : 0),
        0
      ),
    [answers, topic.items]
  );

  const evidence = useMemo(
    () => buildB2TelcSpezial2HoerenEvidence(topic, evalResult),
    [topic, evalResult]
  );

  const nextTopicUnlocked = nextTopic
    ? isB2TelcSpezial2HoerenUnlocked(nextTopic.topicNumber, hasFullAccess, isAdmin)
    : false;

  const mp3FileName = probeMp3Path
    ? probeMp3Path.split('/').pop() ?? `${topic.code}.mp3`
    : null;

  return (
    <section
      data-testid="b2-spezial2-hoeren-runner"
      className="mx-auto max-w-6xl space-y-5"
    >
      {/* 1. UNIFIED FULL-WIDTH COLORED HEADER BANNER */}
      <ExerciseHeaderBanner
        testId="b2-spezial2-hoeren-banner"
        tone="spezial"
        eyebrow={`B2 telc Spezial 2 · Hören Teil ${topic.part} · Thema ${topic.code} von ${resolvedTotalTopics}`}
        title={`Hören Teil ${topic.part} – ${topic.title}`}
        subtitleDe={
          isTeil2
            ? SPEZIAL2_HOEREN_TEIL2_INSTRUCTION_DE
            : isTeil3
              ? SPEZIAL2_HOEREN_TEIL3_INSTRUCTION_DE
              : SPEZIAL2_HOEREN_INSTRUCTION_DE
        }
        subtitleAr={`${
          isTeil2
            ? SPEZIAL2_HOEREN_TEIL2_INSTRUCTION_AR
            : isTeil3
              ? SPEZIAL2_HOEREN_TEIL3_INSTRUCTION_AR
              : SPEZIAL2_HOEREN_INSTRUCTION_AR
        } · ${topic.subtitleAr}`}
        rightSlot={
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              data-testid="b2-spezial2-hoeren-back-list-btn"
              onClick={() => {
                stopAllAudio();
                onBack();
              }}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-white/20 bg-white/10 hover:bg-white/20 px-3 py-1.5 text-xs font-extrabold text-white transition-colors cursor-pointer"
            >
              <ArrowLeft className="h-3.5 w-3.5 text-[#FBBF24]" aria-hidden="true" />
              <span>Alle Hörthemen</span>
            </button>

            <span
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-white/15 bg-[#0B1426]/65 px-3 py-1.5 text-xs font-black text-[#FBBF24] tabular-nums"
              aria-label="Verbleibende Prüfungszeit"
            >
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{formatSpezialCountdown(secondsLeft)}</span>
            </span>
          </div>
        }
      />

      {/* 2. AUDIO PLAYER CARD (ORIGINAL MP3 OR GERMAN DE-DE TTS / RADIO INTERVIEW) */}
      <div
        data-testid="b2-spezial2-hoeren-audio-card"
        className="rounded-2xl border border-slate-200/90 border-l-4 border-l-[#1E3A6D] bg-white p-4 sm:p-5 shadow-2xs space-y-4"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0B1426] text-[#FBBF24]">
              {showOriginalAudioBadge ? (
                <Headphones className="h-5 w-5" aria-hidden="true" />
              ) : isTeil2 ? (
                <Mic className="h-5 w-5" aria-hidden="true" />
              ) : isTeil3 ? (
                <Megaphone className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Volume2 className="h-5 w-5" aria-hidden="true" />
              )}
            </span>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="font-display text-base sm:text-lg font-black text-[#0B1426] truncate">
                  {topic.audioTitle}
                </h2>
                {showOriginalAudioBadge ? (
                  <span
                    data-testid="b2-spezial2-hoeren-original-audio-badge"
                    className="inline-flex items-center gap-1 rounded-md border border-amber-300 bg-amber-50 px-2 py-0.5 text-[11px] font-extrabold text-amber-900"
                  >
                    🎧 Original-Audio ({mp3FileName})
                  </span>
                ) : (
                  <span
                    data-testid="b2-spezial2-hoeren-tts-badge"
                    className="inline-flex items-center gap-1 rounded-md border border-sky-200 bg-sky-50 px-2 py-0.5 text-[11px] font-extrabold text-[#162647]"
                  >
                    {isTeil2
                      ? '🎙️ Radio-Interview (de-DE)'
                      : isTeil3
                        ? '📢 Durchsagen & Ansagen (de-DE)'
                        : '🔊 Deutsche Sprachausgabe (de-DE)'}
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-600 mt-0.5">
                {isTeil2
                  ? `Rundfunk-Interview (${topic.guestName ?? 'Gast'}) zu den Aussagen 46–55 · Aufgabenwerte: je 2,5 Punkte (max. 25 Punkte)`
                  : isTeil3
                    ? '5 kurze Alltagsdurchsagen/Ansagen zu den Aussagen 56–60 · Aufgabenwerte: je 5 Punkte (max. 25 Punkte)'
                    : '5 kurze Radionachrichten zu den Aussagen 41–45 · Aufgabenwerte: je 5 Punkte (max. 25 Punkte)'}
              </p>
            </div>
          </div>

          {/* Playback Speed Toggle: 0.85x / 1.0x */}
          <div
            className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-slate-50 p-1"
            role="group"
            aria-label="Wiedergabegeschwindigkeit"
          >
            {([0.85, 1] as const).map((rate) => {
              const active = playbackSpeed === rate;
              return (
                <button
                  key={rate}
                  type="button"
                  data-testid={`b2-spezial2-hoeren-speed-${rate === 0.85 ? '085' : '100'}`}
                  aria-pressed={active}
                  onClick={() => handleChangeSpeed(rate)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-extrabold transition-colors cursor-pointer tabular-nums ${
                    active
                      ? 'bg-[#0B1426] text-[#FBBF24] shadow-2xs'
                      : 'text-slate-700 hover:bg-white'
                  }`}
                >
                  {rate === 0.85 ? '0.85x' : '1.0x'}
                </button>
              );
            })}
          </div>
        </div>

        {/* MP3 PLAYER (ACTIVE WHEN ORIGINAL MP3 IS SERVED ON GOGERMANY.CLUB) */}
        {effectiveMode === 'mp3' && probeMp3Path ? (
          <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-3.5 sm:p-4 space-y-3">
            <audio
              ref={audioRef}
              src={probeMp3Path}
              preload="metadata"
              onPlay={() => setMp3Playing(true)}
              onPause={() => setMp3Playing(false)}
              onEnded={() => setMp3Playing(false)}
              onTimeUpdate={(e) => setMp3CurrentTime(e.currentTarget.currentTime)}
              onLoadedMetadata={(e) => {
                setMp3Duration(e.currentTarget.duration || 0);
                e.currentTarget.playbackRate = playbackSpeed;
              }}
              onError={() => {
                setMp3Playing(false);
                setMp3Status('unavailable');
              }}
            />

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                data-testid="b2-spezial2-hoeren-play-btn"
                onClick={handleToggleMp3PlayPause}
                className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-xl bg-[#0B1426] hover:bg-[#162647] px-4 py-2 text-xs sm:text-sm font-extrabold text-white transition-colors cursor-pointer"
              >
                {mp3Playing ? (
                  <>
                    <Pause className="h-4 w-4 text-[#FBBF24]" aria-hidden="true" />
                    <span>Pause</span>
                  </>
                ) : (
                  <>
                    <Play className="h-4 w-4 text-[#FBBF24]" aria-hidden="true" />
                    <span>Original-Audio abspielen</span>
                  </>
                )}
              </button>

              <button
                type="button"
                data-testid="b2-spezial2-hoeren-stop-btn"
                onClick={stopMp3Playback}
                className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 px-3.5 py-2 text-xs font-bold text-slate-700 transition-colors cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Von vorn</span>
              </button>

              <div className="flex-1 min-w-[160px] flex items-center gap-2.5">
                <input
                  type="range"
                  aria-label="Wiedergabeposition"
                  min={0}
                  max={mp3Duration > 0 ? mp3Duration : 100}
                  step={0.5}
                  value={mp3Duration > 0 ? mp3CurrentTime : 0}
                  onChange={(e) => {
                    const nextTime = Number(e.target.value);
                    if (audioRef.current) {
                      audioRef.current.currentTime = nextTime;
                    }
                    setMp3CurrentTime(nextTime);
                  }}
                  className="w-full accent-[#1E3A6D] cursor-pointer"
                />
                <span className="text-xs font-bold text-slate-600 tabular-nums shrink-0">
                  {formatAudioSeconds(mp3CurrentTime)} /{' '}
                  {formatAudioSeconds(mp3Duration)}
                </span>
              </div>

              {speechSupported && (
                <button
                  type="button"
                  onClick={() => {
                    stopMp3Playback();
                    setPreferredMode('tts');
                  }}
                  className="text-xs font-bold text-[#1E3A6D] hover:underline cursor-pointer"
                >
                  Zur Sprachausgabe (de-DE) wechseln
                </button>
              )}
            </div>
          </div>
        ) : (
          /* GERMAN BROWSER TTS PLAYER (TOPICS 30–62 & AUTOMATIC FALLBACK) */
          <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-3.5 sm:p-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                data-testid="b2-spezial2-hoeren-play-btn"
                disabled={!speechSupported}
                onClick={handleToggleTtsPlayPause}
                className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-xl bg-[#0B1426] hover:bg-[#162647] disabled:opacity-50 px-4 py-2 text-xs sm:text-sm font-extrabold text-white transition-colors cursor-pointer"
              >
                {ttsStatus === 'playing' ? (
                  <>
                    <Pause className="h-4 w-4 text-[#FBBF24]" aria-hidden="true" />
                    <span>Pause</span>
                  </>
                ) : ttsStatus === 'paused' ? (
                  <>
                    <Play className="h-4 w-4 text-[#FBBF24]" aria-hidden="true" />
                    <span>
                      Fortsetzen ({isTeil2 ? 'Abschnitt' : isTeil3 ? 'Ansage' : 'Meldung'}{' '}
                      {ttsMessageIndex + 1}/{totalSegments})
                    </span>
                  </>
                ) : (
                  <>
                    <Play className="h-4 w-4 text-[#FBBF24]" aria-hidden="true" />
                    <span>
                      {isTeil2
                        ? 'Radio-Interview abspielen (de-DE)'
                        : isTeil3
                          ? 'Durchsagen abspielen (de-DE)'
                          : 'Nachrichten abspielen (de-DE)'}
                    </span>
                  </>
                )}
              </button>

              <button
                type="button"
                data-testid="b2-spezial2-hoeren-stop-btn"
                disabled={ttsStatus === 'idle'}
                onClick={stopTtsPlayback}
                className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 disabled:opacity-45 px-3.5 py-2 text-xs font-bold text-slate-700 transition-colors cursor-pointer"
              >
                <Square className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Stopp</span>
              </button>

              {Boolean(probeMp3Path) && mp3Status === 'ready' && (
                <button
                  type="button"
                  onClick={() => {
                    stopTtsPlayback();
                    setPreferredMode('mp3');
                  }}
                  className="text-xs font-bold text-[#1E3A6D] hover:underline cursor-pointer"
                >
                  Zurück zum Original-Audio ({mp3FileName})
                </button>
              )}
            </div>

            <div className="flex items-center gap-2 text-xs font-bold text-slate-600">
              {ttsStatus !== 'idle' ? (
                <span className="inline-flex items-center gap-1.5 rounded-lg border border-sky-200 bg-white px-2.5 py-1 text-[#162647] tabular-nums">
                  <Volume2 className="h-3.5 w-3.5 text-[#1E3A6D]" aria-hidden="true" />
                  <span>
                    {ttsStatus === 'playing' ? 'Läuft:' : 'Pausiert:'}{' '}
                    {isTeil2 ? 'Abschnitt' : isTeil3 ? 'Ansage' : 'Meldung'}{' '}
                    {ttsMessageIndex + 1} von {totalSegments}
                  </span>
                </span>
              ) : (
                <span className="text-slate-500">
                  {speechSupported
                    ? isTeil2
                      ? `Bereit · Rundfunk-Interview (${totalSegments} Abschnitte · Moderator/in & ${topic.guestName ?? 'Gast'})`
                      : isTeil3
                        ? 'Bereit · 5 Alltagsdurchsagen/Ansagen (de-DE)'
                        : 'Bereit · 5 Radionachrichten (de-DE)'
                    : 'Browser-Sprachausgabe auf diesem Gerät nicht verfügbar.'}
                </span>
              )}
            </div>
          </div>
        )}

        {/* Exam rule hint BEFORE submit (transcript strictly hidden until Abschicken) */}
        {!evalResult && (
          <p className="text-xs font-medium text-slate-500 flex items-center gap-1.5">
            <FileText className="h-3.5 w-3.5 text-slate-400 shrink-0" aria-hidden="true" />
            <span>
              {isTeil2
                ? 'Das schriftliche Interview-Transkript mit farbig markierten Schlüsselstellen [46]–[55] sowie die deutsch-arabische Begründung erscheinen erst nach Klick auf „Abschicken“.'
                : isTeil3
                  ? 'Das schriftliche Durchsagen-Transkript mit farbig markierten Schlüsselstellen [56]–[60] sowie die deutsch-arabische Begründung erscheinen erst nach Klick auf „Abschicken“.'
                  : 'Das schriftliche Hörtext-Transkript mit farbig markierten Schlüsselstellen [41]–[45] sowie die deutsch-arabische Begründung erscheinen erst nach Klick auf „Abschicken“.'}
            </span>
          </p>
        )}
      </div>

      {/* 3. EVALUATION SUMMARY BANNER (ONLY AFTER ABSCHICKEN) */}
      {evalResult && (
        <div
          data-testid="b2-spezial2-hoeren-result-banner"
          className={`rounded-2xl border-2 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
            evalResult.passed
              ? 'border-emerald-400 bg-emerald-50 text-emerald-950'
              : 'border-amber-400 bg-amber-50 text-amber-950'
          }`}
        >
          <div className="flex items-center gap-3">
            {evalResult.passed ? (
              <CheckCircle2 className="h-7 w-7 text-emerald-600 shrink-0" aria-hidden="true" />
            ) : (
              <XCircle className="h-7 w-7 text-amber-600 shrink-0" aria-hidden="true" />
            )}
            <div>
              <p className="font-display text-base sm:text-lg font-black">
                {evalResult.correctCount} von {evalResult.totalCount} Aussagen richtig ·{' '}
                {formatHoerenPoints(evalResult.earnedPoints)} /{' '}
                {formatHoerenPoints(evalResult.maxPoints)} Punkte ({evalResult.percentage} %)
              </p>
              <p dir="rtl" className="text-xs sm:text-sm font-bold text-right opacity-90">
                {evalResult.passed
                  ? 'ممتاز! تم اجتياز هذا التمرين بنجاح — راجع النص الصوتي والشرح أدناه.'
                  : 'تم التقييم! راجع الجمل الملوّنة في النص الصوتي والشرح بالعربية والألمانية.'}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* 4. STATEMENTS & POST-SUBMIT SPLIT-SCREEN TRANSCRIPT */}
      <div
        className={
          evalResult
            ? 'grid grid-cols-1 lg:grid-cols-12 gap-5 items-start'
            : 'mx-auto max-w-4xl space-y-3.5'
        }
      >
        {/* LEFT COLUMN (ONLY RENDERED AFTER ABSCHICKEN): WRITTEN TRANSCRIPT WITH HIGHLIGHTS */}
        {evalResult && (
          <aside
            data-testid="b2-spezial2-hoeren-transcript"
            className="lg:col-span-6 lg:sticky lg:top-20 rounded-2xl border border-slate-200/90 border-l-4 border-l-[#FBBF24] bg-white p-4 sm:p-5 shadow-2xs space-y-4 lg:max-h-[calc(100vh-6rem)] lg:overflow-y-auto"
          >
            <div className="border-b border-slate-100 pb-3 space-y-1">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-display text-base sm:text-lg font-black text-[#0B1426] flex items-center gap-2">
                  <FileText className="h-4 w-4 text-[#1E3A6D]" aria-hidden="true" />
                  <span>
                    {isTeil2
                      ? 'Interview-Transkript · Schlüsselstellen [46]–[55]'
                      : isTeil3
                        ? 'Durchsagen-Transkript · Schlüsselstellen [56]–[60]'
                        : 'Hörtext-Transkript · Schlüsselstellen [41]–[45]'}
                  </span>
                </h3>
              </div>
              <p dir="rtl" className="text-xs font-bold text-[#B45309] text-left">
                {isTeil2
                  ? 'النص الكامل للمقابلة الإذاعية مع تمييز الجمل المفتاحية للإجابات'
                  : isTeil3
                    ? 'النص الكامل للإعلانات والرسائل الصوتية مع تمييز الجمل المفتاحية للإجابات'
                    : 'النص الكامل للنشرة الإخبارية مع تمييز الجمل المفتاحية للإجابات'}
              </p>
            </div>

            <div className="space-y-3">
              {topic.transcriptMessages.map((msg) => {
                const anchors = evidence.anchorsByMessage.get(msg.number) ?? [];
                const itemEval = evalResult.items.find((i) => i.number === msg.number);
                return (
                  <article
                    key={msg.number}
                    data-testid={`b2-spezial2-hoeren-transcript-msg-${msg.number}`}
                    className={`rounded-xl border p-3.5 space-y-2 ${
                      itemEval?.isCorrect
                        ? 'border-emerald-200 bg-emerald-50/30'
                        : 'border-amber-200 bg-amber-50/30'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center rounded-md bg-[#0B1426] px-2 py-0.5 text-[11px] font-black text-[#FBBF24] tabular-nums">
                        [{msg.number}] {msg.label.replace(/\s*\[\d+\]/, '')}
                      </span>
                      {itemEval && (
                        <span
                          className={`text-[11px] font-extrabold ${
                            itemEval.correctAnswer
                              ? 'text-emerald-700'
                              : 'text-rose-700'
                          }`}
                        >
                          Lösung: {itemEval.correctAnswer ? 'Richtig (+)' : 'Falsch (−)'}
                        </span>
                      )}
                    </div>

                    {msg.moderatorQuestion && (
                      <p className="text-xs sm:text-[13px] leading-relaxed text-slate-600">
                        <span className="font-extrabold text-[#1E3A6D]">
                          {msg.moderatorLabel ?? 'Moderatorin'}:{' '}
                        </span>
                        {msg.moderatorQuestion}
                      </p>
                    )}

                    <p className="text-sm leading-relaxed text-slate-800">
                      {msg.guestName && (
                        <span className="font-extrabold text-[#0B1426]">
                          {msg.guestName}:{' '}
                        </span>
                      )}
                      <EvidenceHighlightedText
                        text={msg.text}
                        anchors={anchors}
                        activeAnchorId={activeAnchorId}
                      />
                    </p>
                  </article>
                );
              })}
            </div>
          </aside>
        )}

        {/* RIGHT COLUMN (OR FULL CENTERED LIST BEFORE SUBMIT): R/F STATEMENTS 41–45 */}
        <div className={evalResult ? 'lg:col-span-6 space-y-3.5' : 'space-y-3.5'}>
          {topic.items.map((item) => {
            const selected = answers[item.number];
            const itemEval = evalResult?.items.find(
              (ev) => ev.number === item.number
            );
            const feedback = evidence.feedbackByNumber.get(item.number);

            const accentClass = itemEval
              ? itemEval.isCorrect
                ? 'border-l-emerald-500 border-emerald-200'
                : 'border-l-rose-500 border-rose-200'
              : typeof selected === 'boolean'
                ? 'border-l-[#25509A] border-blue-200'
                : 'border-l-[#1E3A6D] border-slate-200/90';

            return (
              <article
                key={item.number}
                data-testid={`b2-spezial2-hoeren-item-${item.number}`}
                className={`rounded-2xl border border-l-4 bg-white p-4 sm:p-5 shadow-2xs transition-colors ${accentClass}`}
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                  <div className="flex items-start gap-3 min-w-0 flex-1">
                    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#0B1426] text-xs font-black text-[#FBBF24] tabular-nums mt-0.5">
                      {item.number}
                    </span>
                    <p className="text-sm sm:text-[15px] font-bold text-[#0B1426] leading-snug pt-0.5">
                      {item.statement}
                    </p>
                  </div>

                  {/* Richtig (+) / Falsch (−) buttons */}
                  <div
                    className="flex items-center gap-2 shrink-0 sm:pl-2"
                    role="group"
                    aria-label={`Antwort für Aussage ${item.number}`}
                  >
                    {([true, false] as const).map((optionValue) => {
                      const isChosen = selected === optionValue;
                      const isOptionCorrect =
                        Boolean(itemEval) && item.solution === optionValue;
                      const isWrongChosen =
                        Boolean(itemEval) && isChosen && !itemEval?.isCorrect;

                      let btnCls =
                        'border-slate-300 bg-white text-slate-800 hover:border-[#1E3A6D] hover:bg-blue-50/50';
                      if (evalResult) {
                        if (isOptionCorrect) {
                          btnCls =
                            'border-emerald-600 bg-emerald-600 text-white shadow-2xs';
                        } else if (isWrongChosen) {
                          btnCls =
                            'border-rose-600 bg-rose-600 text-white shadow-2xs';
                        } else {
                          btnCls =
                            'border-slate-200 bg-slate-50 text-slate-400';
                        }
                      } else if (isChosen) {
                        btnCls =
                          'border-[#0B1426] bg-[#0B1426] text-[#FBBF24] shadow-2xs';
                      }

                      return (
                        <button
                          key={optionValue ? 'R' : 'F'}
                          type="button"
                          disabled={Boolean(evalResult)}
                          aria-pressed={isChosen}
                          data-testid={`b2-spezial2-hoeren-q${item.number}-${optionValue ? 'richtig' : 'falsch'}`}
                          onClick={() => handleSelectAnswer(item.number, optionValue)}
                          className={`min-h-[44px] min-w-[104px] rounded-xl border-2 px-3.5 py-2 text-xs sm:text-sm font-extrabold transition-all disabled:opacity-100 ${
                            evalResult ? 'cursor-default' : 'cursor-pointer'
                          } ${btnCls}`}
                        >
                          {optionValue ? 'Richtig (+)' : 'Falsch (−)'}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Post-Submit Bilingual DE + AR Explanation + Jump to Transcript */}
                {evalResult && itemEval && feedback && (
                  <EvidenceExplanationBox
                    feedback={feedback}
                    isCorrect={itemEval.isCorrect}
                    onShowInText={jumpToEvidence}
                    showInTextLabel="Stelle im Hörtext zeigen"
                  />
                )}
              </article>
            );
          })}
        </div>
      </div>

      {/* 5. THREE CENTERED BOTTOM ACTION BUTTONS (ABSCHICKEN / ZURÜCKSETZEN / ZURÜCK ZUR STARTSEITE) */}
      <ExerciseBottomActions
        isEvaluated={Boolean(evalResult)}
        answeredCount={answeredCount}
        totalCount={topic.items.length}
        submitTestId="b2-spezial2-hoeren-submit-btn"
        resetTestId="b2-spezial2-hoeren-reset-btn"
        homeTestId="b2-spezial2-hoeren-home-btn"
        onSubmit={handleSubmit}
        onReset={handleReset}
        onBackToHome={() => {
          stopAllAudio();
          onBackToHome();
        }}
        extraAction={
          evalResult && nextTopic ? (
            <button
              type="button"
              data-testid="b2-spezial2-hoeren-next-btn"
              onClick={() => {
                stopAllAudio();
                onOpenNextTopic(nextTopic);
              }}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#0B1426] hover:bg-[#162647] px-5 py-2.5 text-sm font-extrabold text-[#FBBF24] transition-colors cursor-pointer"
            >
              {!nextTopicUnlocked && (
                <Lock className="h-4 w-4" aria-hidden="true" />
              )}
              <span>Weiter: {nextTopic.title}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          ) : undefined
        }
      />
    </section>
  );
}
