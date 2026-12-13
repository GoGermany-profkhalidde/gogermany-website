import { Component, type ErrorInfo, type ReactNode, useCallback, useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  computeIntroSafetyTimeoutMs,
  INTRO_FADEOUT_MS,
  INTRO_SAFETY_TIMEOUT_MS,
  INTRO_VIDEO_SRC,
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
  const fadeTimerRef = useRef<number | null>(null);
  const safetyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  const clearSafetyTimer = useCallback(() => {
    if (safetyTimerRef.current !== null) {
      window.clearTimeout(safetyTimerRef.current);
      safetyTimerRef.current = null;
    }
  }, []);

  const beginSmoothClose = useCallback(() => {
    if (closingRef.current) return;
    closingRef.current = true;
    clearSafetyTimer();
    setIsFadingOut(true);

    try {
      if (videoRef.current) {
        videoRef.current.pause();
      }
    } catch {
      // Ignore media pause errors
    }

    if (fadeTimerRef.current !== null) {
      window.clearTimeout(fadeTimerRef.current);
    }

    fadeTimerRef.current = window.setTimeout(() => {
      fadeTimerRef.current = null;
      try {
        onCloseRef.current();
      } catch {
        // Ignore close callback errors
      }
    }, INTRO_FADEOUT_MS);
  }, [clearSafetyTimer]);

  const scheduleSafetyTimer = useCallback(
    (timeoutMs: number) => {
      clearSafetyTimer();
      safetyTimerRef.current = window.setTimeout(() => {
        safetyTimerRef.current = null;
        beginSmoothClose();
      }, timeoutMs);
    },
    [beginSmoothClose, clearSafetyTimer]
  );

  // Start playback immediately on mount: attempt with sound first, then fall back to muted + "🔊 Ton an"
  useEffect(() => {
    if (!isOpen) return;

    closingRef.current = false;
    setIsFadingOut(false);
    setShowSoundButton(false);
    scheduleSafetyTimer(INTRO_SAFETY_TIMEOUT_MS);

    let cancelled = false;
    const videoEl = videoRef.current;

    const startPlayback = async () => {
      if (!videoEl || cancelled) return;
      try {
        videoEl.muted = false;
        await videoEl.play();
        if (!cancelled) {
          setShowSoundButton(false);
        }
      } catch {
        if (cancelled || !videoEl) return;
        try {
          videoEl.muted = true;
          setShowSoundButton(true);
          await videoEl.play();
        } catch {
          // If even muted play fails, safety timer / user click / skip still guarantees clean exit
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
      clearSafetyTimer();
      if (fadeTimerRef.current !== null) {
        window.clearTimeout(fadeTimerRef.current);
        fadeTimerRef.current = null;
      }
    };
  }, [isOpen, videoSrc, beginSmoothClose, clearSafetyTimer, scheduleSafetyTimer]);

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

  const handleVideoError = () => {
    const nextFallback = resolveNextIntroVideoSrc(videoSrc);
    if (nextFallback) {
      setVideoSrc(nextFallback);
      return;
    }
    beginSmoothClose();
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
