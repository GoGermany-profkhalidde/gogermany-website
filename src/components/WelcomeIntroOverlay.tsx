import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Upload, Volume2, VolumeX } from 'lucide-react';
import {
  DEFAULT_INTRO_VIDEO_FILENAME,
  INTRO_FADEOUT_MS,
  loadLocalIntroVideoBlob,
  markIntroSeenInSession,
  resolveIntroVideoSources,
  saveLocalIntroVideoBlob,
} from '../utils/welcomeIntroLogic';

export interface WelcomeIntroOverlayProps {
  open: boolean;
  /** Optional custom HTTPS MP4/WebM URL configured by the admin */
  customVideoUrl?: string | null;
  /** True when explicitly triggered via "🎬 Intro abspielen" rather than automatic startup */
  manualReplay?: boolean;
  /** True when Prof. Khalid (Admin) is logged in so the upload/path hint is shown if no MP4 exists yet */
  isAdmin?: boolean;
  onClose: () => void;
}

export function WelcomeIntroOverlay({
  open,
  customVideoUrl,
  manualReplay = false,
  isAdmin = false,
  onClose,
}: WelcomeIntroOverlayProps) {
  const [isFadingOut, setIsFadingOut] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [localBlobUrl, setLocalBlobUrl] = useState<string | null>(null);
  const [blobChecked, setBlobChecked] = useState(false);
  const [sourceIndex, setSourceIndex] = useState(0);
  const [loadFailed, setLoadFailed] = useState(false);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const onCloseRef = useRef(onClose);
  const closingRef = useRef(false);
  const fadeTimerRef = useRef<number | null>(null);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  const baseSources = useMemo(
    () => resolveIntroVideoSources(customVideoUrl),
    [customVideoUrl]
  );

  const candidateSources = useMemo(() => {
    if (localBlobUrl) {
      return [localBlobUrl, ...baseSources];
    }
    return baseSources;
  }, [localBlobUrl, baseSources]);

  const activeSrc = candidateSources[sourceIndex] ?? null;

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

    if (fadeTimerRef.current !== null) {
      window.clearTimeout(fadeTimerRef.current);
    }

    fadeTimerRef.current = window.setTimeout(() => {
      fadeTimerRef.current = null;
      onCloseRef.current();
    }, INTRO_FADEOUT_MS);
  }, []);

  // Load any locally selected MP4 from IndexedDB when opening
  useEffect(() => {
    if (!open) return;
    let cancelled = false;
    let createdUrl: string | null = null;

    setBlobChecked(false);
    setSourceIndex(0);
    setLoadFailed(false);

    void loadLocalIntroVideoBlob().then((blob) => {
      if (cancelled) return;
      if (blob) {
        createdUrl = URL.createObjectURL(blob);
        setLocalBlobUrl(createdUrl);
      } else {
        setLocalBlobUrl(null);
      }
      setBlobChecked(true);
    });

    return () => {
      cancelled = true;
      if (createdUrl) {
        URL.revokeObjectURL(createdUrl);
      }
    };
  }, [open]);

  // Reset state & bind Escape shortcut on open
  useEffect(() => {
    if (!open) return;

    closingRef.current = false;
    setIsFadingOut(false);
    setIsMuted(true);
    markIntroSeenInSession();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        beginSmoothClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      if (fadeTimerRef.current !== null) {
        window.clearTimeout(fadeTimerRef.current);
        fadeTimerRef.current = null;
      }
    };
  }, [open, beginSmoothClose]);

  // Keep HTMLVideoElement muted state synced & trigger autoplay reliably
  useEffect(() => {
    if (!open || !blobChecked || loadFailed || !videoRef.current) return;
    const videoEl = videoRef.current;
    videoEl.muted = isMuted;
    if (videoEl.paused) {
      void videoEl.play().catch(() => {
        // Browser autoplay policy fallback — user can click Ton an / play
      });
    }
  }, [open, blobChecked, loadFailed, activeSrc, isMuted]);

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

  const showMissingNotice = manualReplay || isAdmin;

  const handleVideoError = () => {
    if (sourceIndex + 1 < candidateSources.length) {
      setSourceIndex((prev) => prev + 1);
      return;
    }
    setLoadFailed(true);
    // On automatic startup for regular visitors, never show a fake banner or broken screen — close cleanly
    if (!showMissingNotice) {
      beginSmoothClose();
    }
  };

  const handleSelectLocalMp4 = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    try {
      await saveLocalIntroVideoBlob(file);
      const url = URL.createObjectURL(file);
      setLocalBlobUrl((prev) => {
        if (prev) URL.revokeObjectURL(prev);
        return url;
      });
      setSourceIndex(0);
      setLoadFailed(false);
    } catch {
      // Ignore storage error and still play in current session
      const url = URL.createObjectURL(file);
      setLocalBlobUrl((prev) => {
        if (prev) URL.revokeObjectURL(prev);
        return url;
      });
      setSourceIndex(0);
      setLoadFailed(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="GoGermany Willkommens-Video"
      data-testid="welcome-intro-overlay"
      className={`gg-no-print fixed inset-0 z-[150] flex items-center justify-center bg-black/85 p-3 sm:p-6 backdrop-blur-sm transition-opacity duration-[400ms] ${
        isFadingOut ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          beginSmoothClose();
        }
      }}
    >
      {/* Top-Right Controls: Sound Toggle + Skip */}
      <div className="fixed top-4 right-4 sm:top-6 sm:right-6 z-20 flex items-center gap-2">
        {!loadFailed && (
          <button
            type="button"
            data-testid="intro-mute-toggle-btn"
            onClick={toggleMute}
            aria-pressed={!isMuted}
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/20 bg-black/70 hover:bg-black/90 px-3.5 py-2 text-xs font-bold text-white backdrop-blur-md transition-colors cursor-pointer"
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
          className="inline-flex items-center gap-1.5 rounded-xl bg-[#FBBF24] hover:bg-amber-300 px-4 py-2 text-xs font-black text-[#0B1426] shadow-lg transition-colors cursor-pointer"
        >
          <span>Überspringen</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>

      {/* Centered Real HTML5 Video Container (No fake banner, no artificial background) */}
      <div
        className={`relative flex w-full max-w-[960px] items-center justify-center transition-transform duration-[400ms] ${
          isFadingOut ? 'scale-[0.97]' : 'scale-100'
        }`}
      >
        {!loadFailed && blobChecked && activeSrc ? (
          <video
            key={activeSrc}
            ref={videoRef}
            src={activeSrc}
            data-testid="welcome-intro-video"
            autoPlay
            muted={isMuted}
            playsInline
            controls={false}
            preload="auto"
            onEnded={beginSmoothClose}
            onError={handleVideoError}
            className="max-h-[84vh] w-auto max-w-full rounded-2xl bg-black shadow-[0_24px_80px_rgba(0,0,0,0.8)] ring-1 ring-white/15 object-contain"
          />
        ) : loadFailed && showMissingNotice ? (
          <div
            data-testid="welcome-intro-missing-notice"
            className="w-full max-w-md rounded-2xl border border-white/15 bg-neutral-950/95 p-6 text-center text-white shadow-2xl space-y-4"
          >
            <p className="text-sm font-bold text-white">
              Noch keine MP4-Datei im Projekt hinterlegt
            </p>
            <p className="text-xs text-neutral-300 leading-relaxed">
              Lege deine Datei als <span className="font-mono text-[#FBBF24]">public/{DEFAULT_INTRO_VIDEO_FILENAME}</span> ab oder wähle deine MP4-Datei jetzt direkt aus:
            </p>
            <input
              ref={fileInputRef}
              type="file"
              accept="video/mp4,video/webm,video/quicktime"
              onChange={handleSelectLocalMp4}
              className="hidden"
            />
            <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
              <button
                type="button"
                data-testid="intro-upload-mp4-btn"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#FBBF24] hover:bg-amber-300 px-4 py-2 text-xs font-black text-neutral-950 transition-colors cursor-pointer"
              >
                <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                <span>MP4-Datei auswählen</span>
              </button>
              <button
                type="button"
                onClick={beginSmoothClose}
                className="inline-flex items-center rounded-xl border border-white/15 bg-white/5 hover:bg-white/10 px-4 py-2 text-xs font-bold text-neutral-200 transition-colors cursor-pointer"
              >
                Schließen
              </button>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
