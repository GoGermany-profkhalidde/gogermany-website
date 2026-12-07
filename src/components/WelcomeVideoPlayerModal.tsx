import { ExternalLink, Play, X } from 'lucide-react';
import { useEffect } from 'react';
import { parseWelcomeVideoUrl } from '../utils/welcomeVideoService';
import { BrandLogo } from './BrandLogo';

interface WelcomeVideoPlayerModalProps {
  open: boolean;
  videoUrl: string;
  onClose: () => void;
}

export function WelcomeVideoPlayerModal({
  open,
  videoUrl,
  onClose,
}: WelcomeVideoPlayerModalProps) {
  const parsed = parseWelcomeVideoUrl(videoUrl);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open || !parsed) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="welcome-video-modal-title"
      data-testid="welcome-video-player-modal"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#060B18]/85 p-3 sm:p-6 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-3xl overflow-hidden rounded-2xl border border-amber-400/35 bg-[#0F172A] text-white shadow-[0_28px_80px_rgba(0,0,0,0.65)]">
        <div className="flex items-center justify-between gap-3 border-b border-white/10 bg-[#0B1120] px-4 py-3.5 sm:px-5">
          <div className="flex items-center gap-3 min-w-0">
            <BrandLogo variant="dark" size="sm" showSubtitle={false} />
            <div className="min-w-0">
              <h2
                id="welcome-video-modal-title"
                className="truncate font-display text-sm sm:text-base font-extrabold text-white"
              >
                Begrüßungsvideo von Prof. Khalid
              </h2>
              <p dir="rtl" className="truncate text-xs font-semibold text-[#FBBF24]">
                فيديو ترحيبي من الأستاذ خالد
              </p>
            </div>
          </div>

          <button
            type="button"
            data-testid="welcome-video-close-btn"
            onClick={onClose}
            aria-label="Begrüßungsvideo schließen"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/[0.06] text-slate-300 hover:border-amber-400/50 hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="p-4 sm:p-5 space-y-3">
          {parsed.kind === 'youtube' || parsed.kind === 'vimeo' ? (
            <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-white/10 bg-black">
              <iframe
                src={parsed.embedUrl}
                title="Begrüßungsvideo von Prof. Khalid"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
                className="h-full w-full"
              />
            </div>
          ) : parsed.kind === 'mp4' ? (
            <div className="overflow-hidden rounded-xl border border-white/10 bg-black">
              <video
                src={parsed.embedUrl}
                controls
                playsInline
                autoPlay
                className="aspect-video w-full bg-black"
              />
            </div>
          ) : (
            <div className="rounded-xl border border-white/10 bg-[#1E293B] p-6 text-center space-y-4">
              <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#FBBF24]/15 text-[#FBBF24] border border-[#FBBF24]/30">
                <Play className="h-5 w-5" aria-hidden="true" />
              </div>
              <p className="text-sm text-slate-200">
                Klicke unten, um das Begrüßungsvideo von Prof. Khalid direkt zu öffnen.
              </p>
              <a
                href={parsed.originalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-[#FBBF24] hover:bg-[#F59E0B] px-5 py-2.5 text-xs sm:text-sm font-extrabold text-[#0B1120] transition-colors"
              >
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
                <span>Video öffnen</span>
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
