import { motion } from 'motion/react';
import {
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Compass,
  Crown,
  GraduationCap,
  MessageCircle,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  UserPlus,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import {
  DEFAULT_GERMAN_SPEECH_RATE,
  SLOW_GERMAN_SPEECH_RATE,
} from '../utils/germanVoiceSelection';
import {
  clampOnboardingStep,
  computeOnboardingProgressPercent,
  estimateOnboardingSpeechDurationMs,
  isFinalOnboardingStep,
  ONBOARDING_VIDEO_STEPS,
  ONBOARDING_WHATSAPP_NUMBER,
  ONBOARDING_WHATSAPP_URL,
  type OnboardingStepIconKey,
} from '../utils/onboardingVideoLogic';
import { BrandLogo, LOGO_SRC } from './BrandLogo';
import {
  speakGermanText,
  stopGermanSpeech,
  useGermanVoices,
} from './learningCenter/LearningCenterSpeech';

interface OnboardingVideoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const STEP_TAB_SHORT_AR: Record<OnboardingStepIconKey, string> = {
  register: 'التسجيل والتفعيل',
  'learning-center': 'مركز التعلم A1–C2',
  'exam-center': 'مركز الامتحانات',
  'deutschland-center': 'مركز ألمانيا',
  'vip-portal': 'بوابة VIP',
};

function renderStepIcon(icon: OnboardingStepIconKey) {
  switch (icon) {
    case 'register':
      return <UserPlus className="h-7 w-7 text-[#0B1426]" aria-hidden="true" />;
    case 'learning-center':
      return <BookOpen className="h-7 w-7 text-white" aria-hidden="true" />;
    case 'exam-center':
      return <GraduationCap className="h-7 w-7 text-[#0B1426]" aria-hidden="true" />;
    case 'deutschland-center':
      return <Compass className="h-7 w-7 text-white" aria-hidden="true" />;
    case 'vip-portal':
      return <Crown className="h-7 w-7 text-white" aria-hidden="true" />;
  }
}

export function OnboardingVideoModal({ isOpen, onClose }: OnboardingVideoModalProps) {
  const [stepIndex, setStepIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speechRate, setSpeechRate] = useState<0.95 | 0.8>(DEFAULT_GERMAN_SPEECH_RATE);
  const [muted, setMuted] = useState(false);
  const [completed, setCompleted] = useState(false);

  const { germanVoices, selectedVoiceURI, selectVoiceURI, formatVoiceLabel } = useGermanVoices();

  // Store active utterance & playback handles in refs so React re-renders never double-speak
  const runIdRef = useRef(0);
  const timerRef = useRef<number | null>(null);
  const activeUtteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
  const speechRateRef = useRef<0.95 | 0.8>(speechRate);
  const mutedRef = useRef<boolean>(muted);
  const selectedVoiceURIRef = useRef<string>(selectedVoiceURI);
  speechRateRef.current = speechRate;
  mutedRef.current = muted;
  selectedVoiceURIRef.current = selectedVoiceURI;

  const clearPlayback = useCallback(() => {
    runIdRef.current += 1;
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    activeUtteranceRef.current = null;
    stopGermanSpeech();
  }, []);

  const playFromStep = useCallback(
    (startIndex: number) => {
      clearPlayback();
      const myRunId = runIdRef.current;
      const safeStart = clampOnboardingStep(startIndex);
      setIsPlaying(true);
      setCompleted(false);

      const speakStep = (idx: number) => {
        if (runIdRef.current !== myRunId) return;
        const step = ONBOARDING_VIDEO_STEPS[idx];
        if (!step) {
          setIsPlaying(false);
          setCompleted(true);
          return;
        }

        setStepIndex(idx);

        const advance = () => {
          if (runIdRef.current !== myRunId) return;
          if (timerRef.current !== null) {
            window.clearTimeout(timerRef.current);
            timerRef.current = null;
          }
          if (idx >= ONBOARDING_VIDEO_STEPS.length - 1) {
            setIsPlaying(false);
            setCompleted(true);
            return;
          }
          timerRef.current = window.setTimeout(() => {
            speakStep(idx + 1);
          }, 550);
        };

        const fallbackDurationMs = estimateOnboardingSpeechDurationMs(
          step.narrationDe,
          speechRateRef.current
        );

        if (mutedRef.current) {
          stopGermanSpeech();
          timerRef.current = window.setTimeout(advance, fallbackDurationMs);
          return;
        }

        let settled = false;
        const startedAt = Date.now();

        const scheduleFallback = () => {
          if (settled || runIdRef.current !== myRunId) return;
          settled = true;
          if (timerRef.current !== null) {
            window.clearTimeout(timerRef.current);
            timerRef.current = null;
          }
          const remaining = Math.max(1200, fallbackDurationMs - (Date.now() - startedAt));
          timerRef.current = window.setTimeout(advance, remaining);
        };

        // Safety watchdog so headless browsers / muted OS engines never hang
        timerRef.current = window.setTimeout(() => {
          if (settled || runIdRef.current !== myRunId) return;
          settled = true;
          advance();
        }, Math.max(fallbackDurationMs + 3200, 6000));

        const started = speakGermanText(step.narrationDe, {
          rate: speechRateRef.current,
          voiceURI: selectedVoiceURIRef.current || null,
          onUtteranceCreated: (utterance) => {
            activeUtteranceRef.current = utterance;
          },
          onEnd: ({ elapsedMs, errored }) => {
            activeUtteranceRef.current = null;
            if (settled || runIdRef.current !== myRunId) return;
            // If engine errored or finished in <600ms (no system voice), keep slide readable
            if (errored || elapsedMs < 600) {
              scheduleFallback();
              return;
            }
            settled = true;
            advance();
          },
        });

        if (!started) {
          scheduleFallback();
        }
      };

      speakStep(safeStart);
    },
    [clearPlayback]
  );

  // Start playing automatically when modal opens; strictly cancel speech on close/unmount
  useEffect(() => {
    if (!isOpen) {
      clearPlayback();
      setIsPlaying(false);
      return;
    }
    setStepIndex(0);
    setCompleted(false);
    playFromStep(0);

    return () => {
      clearPlayback();
    };
  }, [isOpen, clearPlayback, playFromStep]);

  // Close cleanly on Escape key
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        clearPlayback();
        setIsPlaying(false);
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, clearPlayback, onClose]);

  if (!isOpen) return null;

  const currentStep = ONBOARDING_VIDEO_STEPS[stepIndex] ?? ONBOARDING_VIDEO_STEPS[0];
  const progressPercent = computeOnboardingProgressPercent(stepIndex);
  const onFinalStep = isFinalOnboardingStep(stepIndex);

  const handleClose = () => {
    clearPlayback();
    setIsPlaying(false);
    onClose();
  };

  const handleTogglePlay = () => {
    if (isPlaying) {
      clearPlayback();
      setIsPlaying(false);
      return;
    }
    if (completed && onFinalStep) {
      playFromStep(0);
      return;
    }
    playFromStep(stepIndex);
  };

  const handleRestart = () => {
    playFromStep(0);
  };

  const handleJumpStep = (targetIdx: number) => {
    const clamped = clampOnboardingStep(targetIdx);
    setCompleted(false);
    if (isPlaying) {
      playFromStep(clamped);
    } else {
      clearPlayback();
      setStepIndex(clamped);
    }
  };

  const handleChangeSpeed = (nextRate: 0.95 | 0.8) => {
    setSpeechRate(nextRate);
    speechRateRef.current = nextRate;
    if (isPlaying) {
      playFromStep(stepIndex);
    }
  };

  const handleChangeVoice = (nextVoiceURI: string) => {
    selectVoiceURI(nextVoiceURI);
    selectedVoiceURIRef.current = nextVoiceURI;
    if (isPlaying) {
      playFromStep(stepIndex);
    }
  };

  const handleToggleMute = () => {
    const nextMuted = !muted;
    setMuted(nextMuted);
    mutedRef.current = nextMuted;
    if (isPlaying) {
      playFromStep(stepIndex);
    } else if (nextMuted) {
      clearPlayback();
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="onboarding-video-modal-title"
      data-testid="onboarding-video-modal"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#060D1C]/80 p-3 sm:p-5 backdrop-blur-sm overflow-y-auto"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
    >
      <div className="relative my-auto w-full max-w-4xl rounded-3xl border border-white/15 bg-[#0B1426] text-white shadow-[0_28px_80px_rgba(0,0,0,0.65)] overflow-hidden">
        {/* Top Modal Header */}
        <div className="flex items-center justify-between gap-3 border-b border-white/10 bg-[#081020] px-4 py-3.5 sm:px-6">
          <div className="flex items-center gap-3 min-w-0">
            <BrandLogo variant="dark" showSubtitle={false} size="sm" />
            <div className="min-w-0">
              <h2
                id="onboarding-video-modal-title"
                className="truncate font-display text-sm sm:text-base font-extrabold text-white"
                dir="ltr"
              >
                Wie man GoGermany bedient · Kurzanleitung (5 Schritte)
              </h2>
              <p dir="rtl" lang="ar" className="truncate text-xs font-semibold text-[#FBBF24]">
                طريقة استخدام منصة GoGermany خطوة بخطوة
              </p>
            </div>
          </div>

          <button
            type="button"
            data-testid="onboarding-close-btn"
            onClick={handleClose}
            aria-label="Einführungs-Video schließen"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-slate-300 transition hover:border-[#FBBF24]/60 hover:bg-white/10 hover:text-white cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Main Content Body */}
        <div className="space-y-4 p-4 sm:p-6">
          {/* === GERMAN ANIMATED VIDEO STAGE (STRICTLY LTR) === */}
          <div
            dir="ltr"
            lang="de"
            data-testid="onboarding-german-stage"
            className="relative rounded-2xl border-2 border-[#1E335A] bg-gradient-to-br from-[#0A162D] via-[#112244] to-[#172E59] p-5 sm:p-7 shadow-xl min-h-[285px] sm:min-h-[320px] flex flex-col justify-between"
          >
            {/* Stage HUD */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
              <div className="flex items-center gap-2">
                <img
                  src={LOGO_SRC}
                  alt="GoGermany Logo"
                  className="h-7 w-7 rounded-full border border-[#FBBF24]/60 object-cover"
                />
                <span className="rounded-md bg-[#FBBF24]/15 border border-[#FBBF24]/40 px-2.5 py-0.5 text-[11px] font-extrabold text-[#FBBF24]">
                  {currentStep.badgeDe}
                </span>
              </div>

              <div className="flex items-center gap-2">
                {isPlaying && !muted && (
                  <span className="inline-flex items-center gap-1.5 rounded-md border border-emerald-400/40 bg-emerald-500/20 px-2.5 py-0.5 text-[11px] font-bold text-emerald-200">
                    <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                    <span>de-DE · {speechRate === SLOW_GERMAN_SPEECH_RATE ? '0.8x' : '0.95x'}</span>
                  </span>
                )}
                <span
                  data-testid="onboarding-step-counter"
                  className="rounded-md bg-white/10 px-2.5 py-0.5 font-mono text-[11px] font-bold text-[#FBBF24]"
                >
                  Schritt {currentStep.stepNumber} / {ONBOARDING_VIDEO_STEPS.length}
                </span>
              </div>
            </div>

            {/* Animated Scene Slide */}
            <div className="flex-1 flex flex-col justify-center py-5">
              <motion.div
                key={currentStep.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2 }}
                className="space-y-4"
              >
                <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                  <div
                    className={`inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${currentStep.accentGradient} shadow-lg`}
                  >
                    {renderStepIcon(currentStep.icon)}
                  </div>
                  <div className="space-y-1">
                    <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#FBBF24]">
                      GoGermany Plattform-Tour
                    </p>
                    <h3 className="font-display text-xl sm:text-2xl font-extrabold leading-tight text-white">
                      {currentStep.titleDe}
                    </h3>
                  </div>
                </div>

                {/* German Narration Box */}
                <div className="rounded-xl border border-[#FBBF24]/35 bg-white/[0.07] px-4 py-3.5 text-sm sm:text-base font-semibold leading-relaxed text-white shadow-inner">
                  {currentStep.narrationDe}
                </div>

                {/* Visual Highlights */}
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                  {currentStep.highlightsDe.map((item, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-2 rounded-xl border border-white/10 bg-[#081224]/60 px-3 py-2 text-xs font-medium text-slate-200"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#FBBF24]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* Stage Progress Bar */}
            <div className="space-y-1.5 pt-2 border-t border-white/10">
              <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
                <div
                  data-testid="onboarding-progress-bar"
                  className="h-full rounded-full bg-gradient-to-r from-[#C81E1E] via-[#FBBF24] to-emerald-400 transition-all duration-300"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>
          </div>

          {/* === SEPARATE ARABIC EXPLANATION PANEL BELOW GERMAN BOARD (STRICTLY RTL) === */}
          <div
            dir="rtl"
            lang="ar"
            data-testid="onboarding-arabic-panel"
            className="rounded-2xl border border-[#FBBF24]/40 bg-gradient-to-l from-[#18294A] via-[#13223F] to-[#0E1B33] p-4 sm:p-5 space-y-2"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2">
              <span className="inline-flex items-center gap-2 text-xs sm:text-sm font-extrabold text-[#FBBF24]">
                <span className="rounded-md bg-[#FBBF24] px-2 py-0.5 text-[11px] font-extrabold text-[#0B1426]">
                  الشرح بالعربية
                </span>
                <span>{currentStep.titleAr}</span>
              </span>
              <span className="text-[11px] font-semibold text-slate-300">
                الخطوة {currentStep.stepNumber} من {ONBOARDING_VIDEO_STEPS.length}
              </span>
            </div>
            <p className="text-sm sm:text-base font-semibold leading-relaxed text-white">
              {currentStep.explanationAr}
            </p>
          </div>

          {/* === PLAYER TRANSPORT CONTROLS & 5-STEP SELECTOR === */}
          <div className="rounded-2xl border border-white/10 bg-[#081020] p-3.5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2.5">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  data-testid="onboarding-play-pause-btn"
                  onClick={handleTogglePlay}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#FBBF24] px-4 py-2 text-xs font-extrabold text-[#0B1426] hover:bg-amber-300 transition cursor-pointer"
                >
                  {isPlaying ? (
                    <>
                      <Pause className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                      <span>Pause</span>
                    </>
                  ) : (
                    <>
                      <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                      <span>{completed && onFinalStep ? 'Nochmal abspielen' : 'Abspielen'}</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  data-testid="onboarding-restart-btn"
                  onClick={handleRestart}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-xs font-bold text-slate-100 hover:bg-white/10 transition cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Neustart</span>
                </button>

                <button
                  type="button"
                  data-testid="onboarding-mute-btn"
                  onClick={handleToggleMute}
                  aria-label={muted ? 'Ton einschalten' : 'Ton ausschalten'}
                  className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-bold transition cursor-pointer ${
                    muted
                      ? 'border-rose-400/50 bg-rose-500/20 text-rose-200'
                      : 'border-emerald-400/40 bg-emerald-500/15 text-emerald-200 hover:bg-emerald-500/25'
                  }`}
                >
                  {muted ? (
                    <>
                      <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Ton Aus</span>
                    </>
                  ) : (
                    <>
                      <Volume2 className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                      <span>Ton An</span>
                    </>
                  )}
                </button>

                <div
                  role="group"
                  aria-label="Sprechgeschwindigkeit"
                  className="inline-flex items-center rounded-xl border border-white/15 bg-white/5 p-0.5 text-[11px]"
                >
                  <button
                    type="button"
                    data-testid="onboarding-speed-095"
                    onClick={() => handleChangeSpeed(DEFAULT_GERMAN_SPEECH_RATE)}
                    className={`rounded-lg px-2.5 py-1.5 font-bold transition cursor-pointer ${
                      speechRate === DEFAULT_GERMAN_SPEECH_RATE
                        ? 'bg-emerald-600 text-white'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    0.95x
                  </button>
                  <button
                    type="button"
                    data-testid="onboarding-speed-08"
                    onClick={() => handleChangeSpeed(SLOW_GERMAN_SPEECH_RATE)}
                    className={`rounded-lg px-2.5 py-1.5 font-bold transition cursor-pointer ${
                      speechRate === SLOW_GERMAN_SPEECH_RATE
                        ? 'bg-[#FBBF24] text-[#0B1426]'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    0.8x
                  </button>
                </div>

                {germanVoices.length > 1 && (
                  <select
                    aria-label="Deutsche Stimme wählen"
                    data-testid="onboarding-voice-select"
                    value={selectedVoiceURI}
                    onChange={(e) => handleChangeVoice(e.target.value)}
                    className="max-w-[190px] truncate rounded-xl border border-white/15 bg-[#0F1E3A] px-2.5 py-2 text-[11px] font-bold text-slate-100 focus:border-[#FBBF24] focus:outline-none cursor-pointer"
                  >
                    {germanVoices.map((voice) => (
                      <option key={voice.voiceURI} value={voice.voiceURI}>
                        {formatVoiceLabel(voice)}
                      </option>
                    ))}
                  </select>
                )}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  data-testid="onboarding-prev-btn"
                  disabled={stepIndex === 0}
                  onClick={() => handleJumpStep(stepIndex - 1)}
                  className="inline-flex items-center gap-1 rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-xs font-bold text-slate-100 hover:bg-white/10 disabled:opacity-35 transition cursor-pointer"
                >
                  <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Zurück</span>
                </button>
                <button
                  type="button"
                  data-testid="onboarding-next-btn"
                  disabled={onFinalStep}
                  onClick={() => handleJumpStep(stepIndex + 1)}
                  className="inline-flex items-center gap-1 rounded-xl border border-[#FBBF24]/50 bg-[#FBBF24]/15 px-3 py-2 text-xs font-extrabold text-[#FBBF24] hover:bg-[#FBBF24]/25 disabled:opacity-35 transition cursor-pointer"
                >
                  <span>Weiter</span>
                  <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* 5 Direct Step Selector Pills */}
            <div className="grid grid-cols-5 gap-1.5" role="tablist" aria-label="Einführungs-Schritte">
              {ONBOARDING_VIDEO_STEPS.map((step, idx) => {
                const active = idx === stepIndex;
                return (
                  <button
                    key={step.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    data-testid={`onboarding-step-tab-${idx}`}
                    onClick={() => handleJumpStep(idx)}
                    className={`rounded-xl border px-2 py-2 text-center transition cursor-pointer ${
                      active
                        ? 'border-[#FBBF24] bg-[#FBBF24] text-[#0B1426] shadow-sm'
                        : 'border-white/10 bg-white/[0.04] text-slate-300 hover:border-white/25 hover:bg-white/10'
                    }`}
                  >
                    <span className="block text-[11px] font-extrabold">
                      Schritt {step.stepNumber}
                    </span>
                    <span
                      dir="rtl"
                      lang="ar"
                      className={`mt-0.5 hidden sm:block truncate text-[10px] font-semibold ${
                        active ? 'text-[#0B1426]/85' : 'text-slate-400'
                      }`}
                    >
                      {STEP_TAB_SHORT_AR[step.icon]}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* === FINALE CTA & WHATSAPP CONTACT (SHOWN ON STEP 5 / END OF VIDEO) === */}
          {onFinalStep && (
            <div
              data-testid="onboarding-finale-panel"
              className="flex flex-col gap-3 rounded-2xl border border-emerald-400/45 bg-gradient-to-r from-emerald-950/70 via-[#0F2438] to-[#142544] p-4 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="space-y-1">
                <p className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-emerald-300">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Bereit zum Durchstarten · جاهز للبدء</span>
                </p>
                <p className="text-xs sm:text-sm text-slate-200">
                  Fragen zur Freischaltung oder Beratung? Schreib Prof. Khalid direkt auf WhatsApp:{' '}
                  <a
                    href={ONBOARDING_WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid="onboarding-whatsapp-link"
                    className="inline-flex items-center gap-1 font-extrabold text-emerald-300 underline decoration-emerald-400/60 underline-offset-2 hover:text-emerald-200"
                  >
                    <MessageCircle className="h-3.5 w-3.5 inline" aria-hidden="true" />
                    <span>{ONBOARDING_WHATSAPP_NUMBER}</span>
                  </a>
                </p>
              </div>

              <button
                type="button"
                data-testid="onboarding-start-now-btn"
                onClick={handleClose}
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 px-6 py-3 text-sm font-extrabold text-white shadow-[0_10px_28px_rgba(16,185,129,0.38)] transition hover:from-emerald-400 hover:to-teal-400 cursor-pointer"
              >
                <span>Jetzt starten / ابدأ الآن</span>
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
