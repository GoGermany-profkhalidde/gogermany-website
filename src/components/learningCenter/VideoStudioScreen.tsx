import { ArrowLeft, BookOpen, Film, Sparkles } from 'lucide-react';
import type { PublicVisitorSummary } from '../../types/account';
import { BrandLogo } from '../BrandLogo';
import { FooterVisitorBar } from '../FooterVisitorBar';
import { VideoStudioPlayerView } from './VideoStudioPlayerView';

interface VideoStudioScreenProps {
  visitorSummary: PublicVisitorSummary;
  isAdmin: boolean;
  hasFullAccess?: boolean;
  onBackHome: () => void;
  onOpenLearningCenter: () => void;
  onOpenAdminVideoStudio?: () => void;
  onRequireAuth?: (prompt?: string) => void;
  onOpenVisitorDetails: () => void;
}

export function VideoStudioScreen({
  visitorSummary,
  isAdmin,
  hasFullAccess = true,
  onBackHome,
  onOpenLearningCenter,
  onOpenAdminVideoStudio,
  onRequireAuth,
  onOpenVisitorDetails,
}: VideoStudioScreenProps) {
  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 flex flex-col">
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#0B1426] text-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-4 py-3 sm:gap-4 sm:px-6">
          <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
            <button
              type="button"
              data-testid="video-studio-back-home-btn"
              onClick={onBackHome}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.06] px-2.5 py-1.5 text-xs font-bold text-white hover:border-[#FBBF24]/60 hover:bg-white/10 transition whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Startseite</span>
            </button>
            <button
              type="button"
              onClick={onBackHome}
              className="hidden sm:inline-flex rounded-lg focus-visible:outline-2 focus-visible:outline-[#FBBF24] shrink-0 cursor-pointer"
            >
              <BrandLogo variant="dark" size="sm" />
            </button>
            <div className="hidden md:flex items-center gap-2 border-l border-white/15 pl-3 min-w-0">
              <Film className="h-4 w-4 text-violet-300 shrink-0" aria-hidden="true" />
              <span className="text-xs sm:text-sm font-extrabold text-white truncate">
                Interaktives Video-Lernstudio (A1–B2)
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {isAdmin && onOpenAdminVideoStudio && (
              <button
                type="button"
                data-testid="video-studio-admin-create-btn"
                onClick={onOpenAdminVideoStudio}
                className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-violet-600 to-indigo-600 px-3 py-1.5 text-xs font-extrabold text-white shadow-sm hover:from-violet-500 hover:to-indigo-500 transition whitespace-nowrap cursor-pointer"
              >
                <Sparkles className="h-3.5 w-3.5 text-[#FBBF24]" aria-hidden="true" />
                <span>🎬 Video-Lektion erstellen</span>
              </button>
            )}
            <button
              type="button"
              onClick={onOpenLearningCenter}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.06] px-2.5 py-1.5 text-xs font-semibold text-slate-100 hover:border-[#FBBF24]/60 hover:text-[#FBBF24] transition whitespace-nowrap cursor-pointer"
            >
              <BookOpen className="h-3.5 w-3.5 text-[#FBBF24]" aria-hidden="true" />
              <span className="hidden sm:inline">Deutsch-Lernzentrum</span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6 sm:py-8">
        <VideoStudioPlayerView
          hasFullAccess={hasFullAccess}
          onRequireAuth={onRequireAuth}
        />
      </main>

      <FooterVisitorBar
        variant="light"
        visitorSummary={visitorSummary}
        isAdmin={isAdmin}
        onOpenVisitorDetails={onOpenVisitorDetails}
      />
    </div>
  );
}
