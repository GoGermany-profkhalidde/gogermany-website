import { ArrowLeft, BookOpen, GraduationCap, Mic } from 'lucide-react';
import type { PublicVisitorSummary, UserProfile } from '../../types/account';
import type { UiLanguage } from '../../types/exam';
import type { PronunciationCategoryId } from '../../types/pronunciationTrainer';
import { BrandLogo } from '../BrandLogo';
import { FooterVisitorBar } from '../FooterVisitorBar';
import { UserProfileBar } from '../UserProfileBar';
import { PronunciationTrainerWorkspace } from './PronunciationTrainerWorkspace';

interface PronunciationTrainerScreenProps {
  initialCategory?: PronunciationCategoryId | 'all';
  currentUser: UserProfile | null;
  visitorSummary: PublicVisitorSummary;
  lang: UiLanguage;
  onBackToHome: () => void;
  onOpenLearningCenter: () => void;
  onOpenExamCenter: () => void;
  onOpenRegister: () => void;
  onOpenProfile: () => void;
  onOpenAdminFolder: () => void;
  onOpenVisitorDetails: () => void;
  onLogout: () => void;
}

export function PronunciationTrainerScreen({
  initialCategory = 'a1-grundlagen',
  currentUser,
  visitorSummary,
  lang,
  onBackToHome,
  onOpenLearningCenter,
  onOpenExamCenter,
  onOpenRegister,
  onOpenProfile,
  onOpenAdminFolder,
  onOpenVisitorDetails,
  onLogout,
}: PronunciationTrainerScreenProps) {
  const isAdmin = Boolean(
    currentUser && (currentUser.firebaseRole === 'dozent' || currentUser.role === 'admin')
  );

  return (
    <div
      data-testid="pronunciation-trainer-screen"
      className="flex min-h-screen flex-col justify-between bg-slate-50 text-slate-900"
    >
      <div>
        {/* Midnight-Navy GoGermany Top Header */}
        <header className="sticky top-0 z-30 border-b border-white/10 bg-[#0B1426]/95 text-white backdrop-blur-md">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
            <div className="flex items-center gap-3 min-w-0">
              <button
                type="button"
                data-testid="pron-back-home-btn"
                onClick={onBackToHome}
                className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.06] px-3 text-xs font-bold text-slate-100 hover:border-[#FBBF24]/60 hover:text-[#FBBF24] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span className="hidden sm:inline">Startseite</span>
              </button>

              <BrandLogo variant="dark" showSubtitle={false} size="sm" />

              <span
                aria-hidden="true"
                className="hidden md:block h-4 w-px bg-white/15 shrink-0"
              />
              <span className="hidden md:inline-flex items-center gap-1.5 text-xs font-bold text-[#FBBF24] whitespace-nowrap shrink-0">
                <Mic className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Aussprache &amp; Sprechtrainer</span>
              </span>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={onOpenLearningCenter}
                className="hidden lg:inline-flex h-9 items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.06] px-3 text-xs font-semibold text-slate-100 hover:border-[#FBBF24]/60 hover:text-[#FBBF24] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <BookOpen className="h-3.5 w-3.5 text-[#FBBF24]" aria-hidden="true" />
                <span>Lernzentrum</span>
              </button>

              <button
                type="button"
                onClick={onOpenExamCenter}
                className="hidden xl:inline-flex h-9 items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.06] px-3 text-xs font-semibold text-slate-100 hover:border-[#FBBF24]/60 hover:text-[#FBBF24] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <GraduationCap className="h-3.5 w-3.5 text-[#FBBF24]" aria-hidden="true" />
                <span>Prüfungszentrum</span>
              </button>

              <UserProfileBar
                currentUser={currentUser}
                lang={lang}
                onOpenRegister={onOpenRegister}
                onOpenProfile={onOpenProfile}
                onOpenAdminFolder={onOpenAdminFolder}
                onLogout={onLogout}
              />
            </div>
          </div>
        </header>

        {/* Main Workspace */}
        <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
          <PronunciationTrainerWorkspace
            userId={currentUser?.id ?? null}
            initialCategory={initialCategory}
          />
        </main>
      </div>

      <FooterVisitorBar
        variant="light"
        visitorSummary={visitorSummary}
        isAdmin={isAdmin}
        onOpenVisitorDetails={onOpenVisitorDetails}
      />
    </div>
  );
}
