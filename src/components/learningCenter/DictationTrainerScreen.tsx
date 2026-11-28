import { ArrowLeft, BookOpen, PenLine, Plus } from 'lucide-react';
import type { PublicVisitorSummary } from '../../types/account';
import { BrandLogo } from '../BrandLogo';
import { FooterVisitorBar } from '../FooterVisitorBar';
import { DictationTrainerView } from './DictationTrainerView';

interface DictationTrainerScreenProps {
  visitorSummary: PublicVisitorSummary;
  isAdmin: boolean;
  hasFullAccess?: boolean;
  onBackHome: () => void;
  onOpenLearningCenter: () => void;
  onOpenAdminDictation?: () => void;
  onRequireAuth?: (prompt?: string) => void;
  onOpenVisitorDetails: () => void;
}

export function DictationTrainerScreen({
  visitorSummary,
  isAdmin,
  hasFullAccess = true,
  onBackHome,
  onOpenLearningCenter,
  onOpenAdminDictation,
  onRequireAuth,
  onOpenVisitorDetails,
}: DictationTrainerScreenProps) {
  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 flex flex-col">
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#0B1426] text-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-4 py-3 sm:gap-4 sm:px-6">
          <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
            <button
              type="button"
              data-testid="dictation-back-home-btn"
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
              <PenLine className="h-4 w-4 text-[#FBBF24] shrink-0" aria-hidden="true" />
              <span className="text-xs sm:text-sm font-extrabold text-white truncate">
                Interaktives Diktat-Training (A1–B2)
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {isAdmin && onOpenAdminDictation && (
              <button
                type="button"
                data-testid="dictation-admin-create-btn"
                onClick={onOpenAdminDictation}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#FBBF24] px-3 py-1.5 text-xs font-extrabold text-[#0B1426] shadow-sm hover:bg-amber-300 transition whitespace-nowrap cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                <span>✍️ Neues Diktat hinzufügen</span>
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
        <DictationTrainerView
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
