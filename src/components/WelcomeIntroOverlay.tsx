import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowRight, Sparkles, Volume2, VolumeX } from 'lucide-react';
import {
  DEFAULT_INTRO_VIDEO_SRC,
  INTRO_DURATION_MS,
  INTRO_DURATION_SECONDS,
  INTRO_FADEOUT_MS,
  markIntroSeenInSession,
} from '../utils/welcomeIntroLogic';
import { LOGO_SRC } from './BrandLogo';

export interface WelcomeIntroOverlayProps {
  open: boolean;
  videoSrc?: string;
  onClose: () => void;
}

export function WelcomeIntroOverlay({
  open,
  videoSrc = DEFAULT_INTRO_VIDEO_SRC,
  onClose,
}: WelcomeIntroOverlayProps) {
  const [isFadingOut, setIsFadingOut] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [videoState, setVideoState] = useState<'checking' | 'ready' | 'fallback'>('checking');
  const [progressPct, setProgressPct] = useState(0);
  const [secondsRemaining, setSecondsRemaining] = useState(INTRO_DURATION_SECONDS);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const videoStateRef = useRef<'checking' | 'ready' | 'fallback'>('checking');
  const onCloseRef = useRef(onClose);
  const closingRef = useRef(false);
  const fadeTimerRef = useRef<number | null>(null);
  const maxDurationTimerRef = useRef<number | null>(null);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    videoStateRef.current = videoState;
  }, [videoState]);

  const beginSmoothClose = useCallback(() => {
    if (closingRef.current) return;
    closingRef.current = true;
    markIntroSeenInSession();
    setIsFadingOut(true);

    if (videoRef.current) {
      try {
        videoRef.current.pause();
      } catch {
        // Ignore media pause errors
      }
    }

    if (maxDurationTimerRef.current !== null) {
      window.clearTimeout(maxDurationTimerRef.current);
      maxDurationTimerRef.current = null;
    }

    if (fadeTimerRef.current !== null) {
      window.clearTimeout(fadeTimerRef.current);
    }

    fadeTimerRef.current = window.setTimeout(() => {
      fadeTimerRef.current = null;
      onCloseRef.current();
    }, INTRO_FADEOUT_MS);
  }, []);

  // Probe whether the configured video file actually exists as a video stream
  useEffect(() => {
    if (!open) return;
    let cancelled = false;
    setVideoState('checking');
    videoStateRef.current = 'checking';

    const probeVideo = async () => {
      try {
        const res = await fetch(videoSrc, { method: 'HEAD' });
        const contentType = (res.headers.get('content-type') || '').toLowerCase();
        const isVideoResponse =
          res.ok &&
          (contentType.startsWith('video/') ||
            contentType === 'application/octet-stream');
        if (!cancelled) {
          const nextState = isVideoResponse ? 'ready' : 'fallback';
          videoStateRef.current = nextState;
          setVideoState(nextState);
        }
      } catch {
        // Cross-origin URLs without CORS HEAD support can still load in <video>
        if (!cancelled) {
          const nextState = videoSrc.startsWith('https://') ? 'ready' : 'fallback';
          videoStateRef.current = nextState;
          setVideoState(nextState);
        }
      }
    };

    void probeVideo();
    return () => {
      cancelled = true;
    };
  }, [open, videoSrc]);

  // Reset timers & keyboard listener strictly when `open` or `videoSrc` changes
  useEffect(() => {
    if (!open) return;

    closingRef.current = false;
    setIsFadingOut(false);
    setIsMuted(true);
    setProgressPct(0);
    setSecondsRemaining(INTRO_DURATION_SECONDS);
    markIntroSeenInSession();

    const startedAt = Date.now();

    // Smooth progress ticker + hard 10-second auto-close fallback
    const progressInterval = window.setInterval(() => {
      if (closingRef.current) return;
      const videoEl = videoRef.current;
      if (
        videoEl &&
        videoStateRef.current === 'ready' &&
        Number.isFinite(videoEl.duration) &&
        videoEl.duration > 0 &&
        !videoEl.paused
      ) {
        const effectiveDuration = Math.min(videoEl.duration, INTRO_DURATION_SECONDS);
        const pct = Math.min(100, (videoEl.currentTime / effectiveDuration) * 100);
        const remaining = Math.max(0, Math.ceil(effectiveDuration - videoEl.currentTime));
        setProgressPct(pct);
        setSecondsRemaining(remaining);
        return;
      }

      const elapsed = Date.now() - startedAt;
      const pct = Math.min(100, (elapsed / INTRO_DURATION_MS) * 100);
      const remaining = Math.max(0, Math.ceil((INTRO_DURATION_MS - elapsed) / 1000));
      setProgressPct(pct);
      setSecondsRemaining(remaining);
    }, 100);

    maxDurationTimerRef.current = window.setTimeout(() => {
      beginSmoothClose();
    }, INTRO_DURATION_MS);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        beginSmoothClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.clearInterval(progressInterval);
      window.removeEventListener('keydown', handleKeyDown);
      if (maxDurationTimerRef.current !== null) {
        window.clearTimeout(maxDurationTimerRef.current);
        maxDurationTimerRef.current = null;
      }
      if (fadeTimerRef.current !== null) {
        window.clearTimeout(fadeTimerRef.current);
        fadeTimerRef.current = null;
      }
    };
  }, [open, videoSrc, beginSmoothClose]);

  // Sync mute state directly to the HTMLVideoElement
  useEffect(() => {
    if (!open || !videoRef.current) return;
    videoRef.current.muted = isMuted;
  }, [open, isMuted, videoState]);

  if (!open) return null;

  const toggleMute = () => {
    setIsMuted((prev) => {
      const next = !prev;
      if (videoRef.current) {
        videoRef.current.muted = next;
        if (videoRef.current.paused) {
          void videoRef.current.play().catch(() => {});
        }
      }
      return next;
    });
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="GoGermany Willkommens-Intro"
      data-testid="welcome-intro-overlay"
      className={`gg-no-print fixed inset-0 z-[150] flex items-center justify-center bg-[#060B18]/88 p-4 sm:p-6 backdrop-blur-md transition-opacity duration-[450ms] ${
        isFadingOut ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          beginSmoothClose();
        }
      }}
    >
      <div
        className={`relative w-full max-w-[820px] overflow-hidden rounded-2xl border border-[#FBBF24]/45 bg-gradient-to-b from-[#0B1426] via-[#0F1B33] to-[#081020] text-white shadow-[0_32px_90px_rgba(0,0,0,0.75)] transition-transform duration-[450ms] ${
          isFadingOut ? 'scale-[0.97]' : 'scale-100'
        }`}
      >
        {/* Top Accent Strip */}
        <div
          aria-hidden="true"
          className="h-1 w-full bg-gradient-to-r from-[#C81E1E] via-[#FBBF24] to-[#10B981]"
        />

        {/* Header Row: GoGermany Brand + Sound Toggle + Skip */}
        <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-white/10 bg-[#081020]/90 px-4 py-3 sm:px-5">
          <div className="flex items-center gap-3 min-w-0">
            <img
              src={LOGO_SRC}
              alt="GoGermany – Prof. Khalid"
              className="h-9 w-9 rounded-full object-cover ring-2 ring-[#FBBF24] shadow-sm shrink-0"
            />
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="font-display text-sm sm:text-base font-extrabold tracking-tight text-white truncate">
                  GOGERMANY
                </span>
                <span className="inline-flex items-center rounded-md border border-amber-400/35 bg-amber-400/15 px-1.5 py-0.5 text-[10px] font-black uppercase tracking-wider text-[#FBBF24] tabular-nums">
                  0:{String(secondsRemaining).padStart(2, '0')}
                </span>
              </div>
              <p className="text-[11px] font-medium text-slate-300 truncate">
                Willkommen bei Deutsch lernen mit Prof. Khalid
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {videoState === 'ready' && (
              <button
                type="button"
                data-testid="intro-mute-toggle-btn"
                onClick={toggleMute}
                aria-pressed={!isMuted}
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.07] hover:bg-white/15 px-3 py-2 text-xs font-bold text-slate-100 transition-colors cursor-pointer"
              >
                {isMuted ? (
                  <>
                    <Volume2 className="h-3.5 w-3.5 text-[#FBBF24]" aria-hidden="true" />
                    <span>Ton an</span>
                  </>
                ) : (
                  <>
                    <VolumeX className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                    <span>Ton aus</span>
                  </>
                )}
              </button>
            )}

            <button
              type="button"
              data-testid="intro-skip-btn"
              onClick={beginSmoothClose}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#FBBF24] hover:bg-amber-300 px-3.5 py-2 text-xs font-black text-[#0B1426] shadow-xs transition-colors cursor-pointer"
            >
              <span>Überspringen</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* 16:9 Video / Brand Intro Stage */}
        <div className="relative aspect-video w-full bg-[#081020] overflow-hidden">
          {videoState === 'ready' ? (
            <video
              ref={videoRef}
              src={videoSrc}
              data-testid="welcome-intro-video"
              autoPlay
              muted={isMuted}
              playsInline
              preload="auto"
              onEnded={beginSmoothClose}
              onError={() => {
                videoStateRef.current = 'fallback';
                setVideoState('fallback');
              }}
              className="h-full w-full object-contain bg-black"
            />
          ) : (
            <div
              data-testid="welcome-intro-fallback-stage"
              className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#0B1426] via-[#13254A] to-[#081020] px-6 py-8 text-center"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 -left-24 h-64 w-64 rounded-full bg-[#FBBF24]/12 blur-3xl"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-24 -right-24 h-64 w-64 rounded-full bg-emerald-500/12 blur-3xl"
              />

              <div className="relative z-10 flex flex-col items-center gap-4 max-w-lg">
                <div className="relative">
                  <img
                    src={LOGO_SRC}
                    alt="GoGermany – Prof. Khalid"
                    className="h-24 w-24 sm:h-28 sm:w-28 rounded-full object-cover ring-4 ring-[#FBBF24]/85 shadow-[0_0_40px_rgba(251,191,36,0.3)]"
                  />
                  <span className="absolute -bottom-1 -right-1 inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#FBBF24] text-[#0B1426] shadow-md">
                    <Sparkles className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>

                <div className="space-y-1.5">
                  <p className="text-[11px] font-black uppercase tracking-[0.2em] text-[#FBBF24]">
                    gogermany.eu · Willkommen
                  </p>
                  <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
                    Deutsch lernen mit Prof. Khalid
                  </h2>
                  <p dir="rtl" lang="ar" className="text-sm sm:text-base font-bold text-[#FDE68A]">
                    مرحباً بكم في منصة GoGermany للتحضير لامتحانات B1 و B2
                  </p>
                </div>

                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  ⭐ B1 telc Spezial · ⭐ B2 telc MASTERCLASS · ⭐ B2 Spezial Training
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Bottom 10-Second Progress Bar */}
        <div className="bg-[#081020] px-4 py-2.5 sm:px-5 flex items-center justify-between gap-3">
          <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#FBBF24] via-amber-400 to-emerald-400 transition-[width] duration-100 ease-linear"
              style={{ width: `${Math.min(100, Math.max(0, progressPct))}%` }}
            />
          </div>
          <span className="text-[11px] font-semibold text-slate-400 whitespace-nowrap tabular-nums">
            Schließt automatisch in {secondsRemaining}s
          </span>
        </div>
      </div>
    </div>
  );
}
