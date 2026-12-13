import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  computeIntroFallbackTimeoutMs,
  DEFAULT_INTRO_VIDEO_SRC,
  INTRO_FADEOUT_MS,
  INTRO_FALLBACK_TIMEOUT_MS,
} from '../utils/welcomeIntroLogic';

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
  const [needsSoundUnlock, setNeedsSoundUnlock] = useState(false);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const onCloseRef = useRef(onClose);
  const closingRef = useRef(false);
  const fadeTimerRef = useRef<number | null>(null);
  const fallbackTimerRef = useRef<number | null>(null);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  const clearFallbackTimer = useCallback(() => {
    if (fallbackTimerRef.current !== null) {
      window.clearTimeout(fallbackTimerRef.current);
      fallbackTimerRef.current = null;
    }
  }, []);

  const beginSmoothClose = useCallback(() => {
    if (closingRef.current) return;
    closingRef.current = true;
    clearFallbackTimer();
    setIsFadingOut(true);

    if (videoRef.current) {
      try {
        videoRef.current.pause();
      } catch {
        // Ignore media pause errors
      }
    }

    if (fadeTimerRef.current !== null) {
      window.clearTimeout(fadeTimerRef.current);
    }

    fadeTimerRef.current = window.setTimeout(() => {
      fadeTimerRef.current = null;
      onCloseRef.current();
    }, INTRO_FADEOUT_MS);
  }, [clearFallbackTimer]);

  const scheduleFallbackTimer = useCallback(
    (timeoutMs: number) => {
      clearFallbackTimer();
      fallbackTimerRef.current = window.setTimeout(() => {
        fallbackTimerRef.current = null;
        beginSmoothClose();
      }, timeoutMs);
    },
    [beginSmoothClose, clearFallbackTimer]
  );

  // Immediately attempt playback WITH sound; if browser blocks unmuted autoplay,
  // fall back instantly to muted playback and display the "🔊 Ton einschalten" prompt.
  useEffect(() => {
    if (!open) return;

    closingRef.current = false;
    setIsFadingOut(false);
    setNeedsSoundUnlock(false);
    scheduleFallbackTimer(INTRO_FALLBACK_TIMEOUT_MS);

    let cancelled = false;
    const videoEl = videoRef.current;

    const startPlayback = async () => {
      if (!videoEl || cancelled) return;
      try {
        videoEl.muted = false;
        await videoEl.play();
        if (!cancelled) {
          setNeedsSoundUnlock(false);
        }
      } catch {
        if (cancelled || !videoEl) return;
        videoEl.muted = true;
        setNeedsSoundUnlock(true);
        try {
          await videoEl.play();
        } catch {
          // Video will play once the user clicks anywhere on the overlay
        }
      }
    };

    void startPlayback();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        beginSmoothClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      cancelled = true;
      window.removeEventListener('keydown', handleKeyDown);
      clearFallbackTimer();
      if (fadeTimerRef.current !== null) {
        window.clearTimeout(fadeTimerRef.current);
        fadeTimerRef.current = null;
      }
    };
  }, [open, videoSrc, beginSmoothClose, clearFallbackTimer, scheduleFallbackTimer]);

  if (!open) return null;

  const activateSound = () => {
    const videoEl = videoRef.current;
    if (videoEl) {
      videoEl.muted = false;
      if (videoEl.paused) {
        void videoEl.play().catch(() => {});
      }
    }
    setNeedsSoundUnlock(false);
  };

  const handleLoadedMetadata = () => {
    const duration = videoRef.current?.duration;
    scheduleFallbackTimer(computeIntroFallbackTimeoutMs(duration));
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="GoGermany Willkommens-Video"
      data-testid="welcome-intro-overlay"
      onClick={activateSound}
      className={`gg-no-print fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-3 sm:p-6 backdrop-blur-sm transition-opacity duration-[400ms] ${
        isFadingOut ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      {/* Discreet Top-Right Skip Button Only */}
      <button
        type="button"
        data-testid="intro-skip-btn"
        onClick={(e) => {
          e.stopPropagation();
          beginSmoothClose();
        }}
        className="fixed top-4 right-4 sm:top-6 sm:right-6 z-20 inline-flex items-center gap-1.5 rounded-xl border border-white/20 bg-black/60 hover:bg-black/85 px-3.5 py-2 text-xs font-bold text-white/90 hover:text-white backdrop-blur-md transition-colors cursor-pointer"
      >
        <span>Überspringen</span>
        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
      </button>

      {/* Centered Real HTML5 Video */}
      <div
        className={`relative flex w-full max-w-[1040px] items-center justify-center transition-transform duration-[400ms] ${
          isFadingOut ? 'scale-[0.97]' : 'scale-100'
        }`}
      >
        <video
          ref={videoRef}
          src={videoSrc}
          data-testid="welcome-intro-video"
          autoPlay
          playsInline
          preload="auto"
          controls={false}
          onLoadedMetadata={handleLoadedMetadata}
          onEnded={beginSmoothClose}
          onError={beginSmoothClose}
          className="max-h-[86vh] w-auto max-w-full rounded-2xl bg-black shadow-[0_24px_80px_rgba(0,0,0,0.85)] object-contain"
        />

        {needsSoundUnlock && (
          <button
            type="button"
            data-testid="intro-enable-sound-btn"
            onClick={(e) => {
              e.stopPropagation();
              activateSound();
            }}
            className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 inline-flex items-center gap-2 rounded-full bg-[#FBBF24] hover:bg-amber-300 px-6 py-3 text-sm font-black text-[#0B1426] shadow-[0_12px_36px_rgba(0,0,0,0.65)] ring-2 ring-white/30 transition-transform hover:scale-[1.03] cursor-pointer whitespace-nowrap"
          >
            <span>🔊 Ton einschalten</span>
          </button>
        )}
      </div>
    </div>
  );
}
