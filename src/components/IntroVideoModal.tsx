import { Component, type ErrorInfo, type ReactNode, useCallback, useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  computeIntroSafetyTimeoutMs,
  INTRO_FADEOUT_MS,
  INTRO_SAFETY_TIMEOUT_MS,
  INTRO_STALL_DISMISS_MS,
  INTRO_STARTUP_WATCHDOG_MS,
  INTRO_VIDEO_SRC,
  markIntroVideoSeen,
  resolveNextIntroVideoSrc,
} from '../utils/introVideoLogic';

export interface IntroVideoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface IntroBoundaryProps {
  onErrorClose: () => void;
  children: ReactNode;
}

interface IntroBoundaryState {
  hasError: boolean;
}

/**
 * Isolated ErrorBoundary so any unexpected failure inside the intro video modal
 * can NEVER crash or block the main GoGermany application.
 */
class IntroVideoErrorBoundary extends Component<IntroBoundaryProps, IntroBoundaryState> {
  state: IntroBoundaryState = { hasError: false };

  static getDerivedStateFromError(): IntroBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(_error: Error, _info: ErrorInfo): void {
    markIntroVideoSeen();
    try {
      this.props.onErrorClose();
    } catch {
      // Never re-throw from error boundary
    }
  }

  render(): ReactNode {
    if (this.state.hasError) {
      return null;
    }
    return this.props.children;
  }
}

function IntroVideoModalInner({ isOpen, onClose }: IntroVideoModalProps) {
  const [videoSrc, setVideoSrc] = useState<string>(INTRO_VIDEO_SRC);
  const [isFadingOut, setIsFadingOut] = useState(false);
  const [showSoundButton, setShowSoundButton] = useState(false);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const onCloseRef = useRef(onClose);
  const closingRef = useRef(false);
  const hasPlayedFrameRef = useRef(false);
  const fadeTimerRef = useRef<number | null>(null);
  const safetyTimerRef = useRef<number | null>(null);
  const startupWatchdogRef = useRef<number | null>(null);
  const stallTimerRef = useRef<number | null>(null);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  const clearAllTimers = useCallback(() => {
    if (safetyTimerRef.current !== null) {
      window.clearTimeout(safetyTimerRef.current);
      safetyTimerRef.current = null;
    }
    if (startupWatchdogRef.current !== null) {
      window.clearTimeout(startupWatchdogRef.current);
      startupWatchdogRef.current = null;
    }
    if (stallTimerRef.current !== null) {
      window.clearTimeout(stallTimerRef.current);
      stallTimerRef.current = null;
    }
    if (fadeTimerRef.current !== null) {
      window.clearTimeout(fadeTimerRef.current);
      fadeTimerRef.current = null;
    }
  }, []);

  const clearStallTimer = useCallback(() => {
    if (stallTimerRef.current !== null) {
      window.clearTimeout(stallTimerRef.current);
      stallTimerRef.current = null;
    }
  }, []);

  const pauseVideoSafely = useCallback(() => {
    try {
      if (videoRef.current) {
        videoRef.current.pause();
      }
    } catch {
      // Ignore media pause errors
    }
  }, []);

  /**
   * Instant non-blocking dismissal used when the video fails to load,
   * fails both unmuted and muted play(), or stalls before any frame renders.
   */
  const closeImmediately = useCallback(() => {
    if (closingRef.current) return;
    closingRef.current = true;
    markIntroVideoSeen();
    clearAllTimers();
    pauseVideoSafely();
    try {
      onCloseRef.current();
    } catch {
      // Ignore close callback errors
    }
  }, [clearAllTimers, pauseVideoSafely]);

  const beginSmoothClose = useCallback(() => {
    if (closingRef.current) return;
    closingRef.current = true;
    markIntroVideoSeen();
    clearAllTimers();
    setIsFadingOut(true);
    pauseVideoSafely();

    fadeTimerRef.current = window.setTimeout(() => {
      fadeTimerRef.current = null;
      try {
        onCloseRef.current();
      } catch {
        // Ignore close callback errors
      }
    }, INTRO_FADEOUT_MS);
  }, [clearAllTimers, pauseVideoSafely]);

  const scheduleSafetyTimer = useCallback(
    (timeoutMs: number) => {
      if (safetyTimerRef.current !== null) {
        window.clearTimeout(safetyTimerRef.current);
        safetyTimerRef.current = null;
      }
      safetyTimerRef.current = window.setTimeout(() => {
        safetyTimerRef.current = null;
        beginSmoothClose();
      }, timeoutMs);
    },
    [beginSmoothClose]
  );

  // Single overarching safety timer & Escape handler for the lifetime of the open modal
  // (never resets to another 15s when switching to a fallback source)
  useEffect(() => {
    if (!isOpen) return;

    closingRef.current = false;
    hasPlayedFrameRef.current = false;
    setIsFadingOut(false);
    setShowSoundButton(false);
    scheduleSafetyTimer(INTRO_SAFETY_TIMEOUT_MS);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        beginSmoothClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      clearAllTimers();
    };
  }, [isOpen, beginSmoothClose, clearAllTimers, scheduleSafetyTimer]);

  // Start playback whenever videoSrc mounts: try unmuted -> muted -> fallback or instant close
  useEffect(() => {
    if (!isOpen) return;

    let cancelled = false;
    const videoEl = videoRef.current;

    if (startupWatchdogRef.current !== null) {
      window.clearTimeout(startupWatchdogRef.current);
      startupWatchdogRef.current = null;
    }

    // Fail-safe startup watchdog: if the video never begins playing within 4.5s, never hang the page
    startupWatchdogRef.current = window.setTimeout(() => {
      startupWatchdogRef.current = null;
      if (cancelled || closingRef.current) return;
      const el = videoRef.current;
      if (!hasPlayedFrameRef.current && (!el || el.currentTime === 0)) {
        const nextFallback = resolveNextIntroVideoSrc(videoSrc);
        if (nextFallback) {
          setVideoSrc(nextFallback);
        } else {
          closeImmediately();
        }
      }
    }, INTRO_STARTUP_WATCHDOG_MS);

    const startPlayback = async () => {
      if (!videoEl || cancelled) return;
      try {
        videoEl.muted = false;
        await videoEl.play();
        markIntroVideoSeen();
        if (!cancelled) {
          setShowSoundButton(false);
        }
      } catch {
        if (cancelled || !videoEl || closingRef.current) return;
        try {
          videoEl.muted = true;
          setShowSoundButton(true);
          await videoEl.play();
          markIntroVideoSeen();
        } catch {
          // Both unmuted AND muted playback failed (e.g. broken media or strict browser block):
          // try fallback once or dismiss immediately so the page is NEVER blocked
          if (cancelled || closingRef.current) return;
          const nextFallback = resolveNextIntroVideoSrc(videoSrc);
          if (nextFallback) {
            setVideoSrc(nextFallback);
          } else {
            closeImmediately();
          }
        }
      }
    };

    void startPlayback();

    return () => {
      cancelled = true;
      if (startupWatchdogRef.current !== null) {
        window.clearTimeout(startupWatchdogRef.current);
        startupWatchdogRef.current = null;
      }
      clearStallTimer();
    };
  }, [isOpen, videoSrc, clearStallTimer, closeImmediately]);

  if (!isOpen) return null;

  const enableSound = () => {
    try {
      const videoEl = videoRef.current;
      if (videoEl) {
        videoEl.muted = false;
        if (videoEl.paused) {
          void videoEl.play().catch(() => {});
        }
      }
      setShowSoundButton(false);
    } catch {
      // Never block UI on audio toggle failure
    }
  };

  const handleLoadedMetadata = () => {
    try {
      const duration = videoRef.current?.duration;
      scheduleSafetyTimer(computeIntroSafetyTimeoutMs(duration));
    } catch {
      // Keep default 15s safety timer
    }
  };

  const handlePlayingOrProgress = () => {
    const el = videoRef.current;
    if (el && (el.currentTime > 0 || !el.paused)) {
      if (!hasPlayedFrameRef.current) {
        markIntroVideoSeen();
      }
      hasPlayedFrameRef.current = true;
      if (startupWatchdogRef.current !== null) {
        window.clearTimeout(startupWatchdogRef.current);
        startupWatchdogRef.current = null;
      }
      clearStallTimer();
    }
  };

  const handleStalledOrAbort = () => {
    if (closingRef.current || stallTimerRef.current !== null) return;
    const stalledAt = videoRef.current?.currentTime ?? 0;
    stallTimerRef.current = window.setTimeout(() => {
      stallTimerRef.current = null;
      if (closingRef.current) return;
      const currentPos = videoRef.current?.currentTime ?? 0;
      if (currentPos <= stalledAt) {
        if (!hasPlayedFrameRef.current) {
          closeImmediately();
        } else {
          beginSmoothClose();
        }
      }
    }, INTRO_STALL_DISMISS_MS);
  };

  const handleVideoError = () => {
    const nextFallback = resolveNextIntroVideoSrc(videoSrc);
    if (nextFallback) {
      setVideoSrc(nextFallback);
      return;
    }
    if (!hasPlayedFrameRef.current) {
      closeImmediately();
    } else {
      beginSmoothClose();
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="GoGermany Willkommens-Video"
      data-testid="intro-video-modal"
      className={`gg-no-print fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-3 sm:p-6 backdrop-blur-sm transition-opacity duration-[400ms] ${
        isFadingOut ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          beginSmoothClose();
        }
      }}
    >
      {/* Top-Right Skip Button */}
      <button
        type="button"
        data-testid="intro-skip-btn"
        onClick={(e) => {
          e.stopPropagation();
          beginSmoothClose();
        }}
        className="fixed top-4 right-4 sm:top-6 sm:right-6 z-20 inline-flex items-center gap-1.5 rounded-xl border border-white/25 bg-black/70 hover:bg-black/95 px-4 py-2 text-xs sm:text-sm font-bold text-white shadow-lg backdrop-blur-md transition-colors cursor-pointer"
      >
        <span>Überspringen</span>
        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
      </button>

      {/* Centered Video Stage */}
      <div
        className={`relative flex w-full max-w-[1040px] items-center justify-center transition-transform duration-[400ms] ${
          isFadingOut ? 'scale-[0.97]' : 'scale-100'
        }`}
      >
        <video
          key={videoSrc}
          ref={videoRef}
          src={videoSrc}
          data-testid="intro-video-element"
          playsInline
          preload="auto"
          controls={false}
          onClick={enableSound}
          onLoadedMetadata={handleLoadedMetadata}
          onPlaying={handlePlayingOrProgress}
          onTimeUpdate={handlePlayingOrProgress}
          onStalled={handleStalledOrAbort}
          onAbort={handleStalledOrAbort}
          onEnded={beginSmoothClose}
          onError={handleVideoError}
          className="max-h-[86vh] w-auto max-w-full rounded-2xl bg-black shadow-[0_24px_80px_rgba(0,0,0,0.85)] ring-1 ring-white/15 object-contain cursor-pointer"
        />

        {showSoundButton && (
          <button
            type="button"
            data-testid="intro-sound-on-btn"
            onClick={(e) => {
              e.stopPropagation();
              enableSound();
            }}
            className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 inline-flex items-center gap-2 rounded-full bg-[#FBBF24] hover:bg-amber-300 px-6 py-3 text-sm font-black text-[#0B1426] shadow-[0_12px_36px_rgba(0,0,0,0.7)] ring-2 ring-white/30 transition-transform hover:scale-[1.03] cursor-pointer whitespace-nowrap"
          >
            <span>🔊 Ton an</span>
          </button>
        )}
      </div>
    </div>
  );
}

export function IntroVideoModal({ isOpen, onClose }: IntroVideoModalProps) {
  if (!isOpen) return null;
  return (
    <IntroVideoErrorBoundary onErrorClose={onClose}>
      <IntroVideoModalInner isOpen={isOpen} onClose={onClose} />
    </IntroVideoErrorBoundary>
  );
}
