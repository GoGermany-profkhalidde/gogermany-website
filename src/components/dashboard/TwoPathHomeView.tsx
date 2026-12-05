import {
  ArrowRight,
  BookOpen,
  Briefcase,
  FolderLock,
  GraduationCap,
  LogIn,
  Settings2,
  User,
} from 'lucide-react';
import type { PublicVisitorSummary, UserProfile } from '../../types/account';
import { BrandLogo } from '../BrandLogo';
import { FooterVisitorBar } from '../FooterVisitorBar';

interface TwoPathHomeViewProps {
  currentUser: UserProfile | null;
  visitorSummary: PublicVisitorSummary;
  onChooseLearnPath: () => void;
  onChooseExamPath: () => void;
  onOpenCareerModal: () => void;
  onOpenLogin: (prompt?: string) => void;
  onOpenProfile: () => void;
  onOpenAdminFolder: () => void;
  onOpenDozentenStudio?: () => void;
  onOpenVisitorDetails: () => void;
}

export function TwoPathHomeView({
  currentUser,
  visitorSummary,
  onChooseLearnPath,
  onChooseExamPath,
  onOpenCareerModal,
  onOpenLogin,
  onOpenProfile,
  onOpenAdminFolder,
  onOpenDozentenStudio,
  onOpenVisitorDetails,
}: TwoPathHomeViewProps) {
  const isAdmin = currentUser?.role === 'admin';
  const firstName = currentUser?.fullName?.trim().split(/\s+/)[0] ?? null;

  return (
    <div
      data-testid="two-path-home"
      className="min-h-screen flex flex-col justify-between bg-[#F4F6FA] text-[#162647]"
    >
      <div>
        {/* SLIM, CLEAN HEADER: GOGERMANY LOGO + ANMELDEN / MEIN KONTO */}
        <header className="sticky top-0 z-30 border-b border-slate-200/90 bg-white/95 backdrop-blur-md">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 py-3 flex items-center justify-between gap-4">
            <BrandLogo variant="light" size="md" showSubtitle={false} />

            <div className="flex items-center gap-2 shrink-0">
              {currentUser ? (
                <button
                  type="button"
                  data-testid="home-profile-btn"
                  onClick={onOpenProfile}
                  className="inline-flex h-10 items-center gap-2 rounded-xl border border-slate-200 bg-[#F4F6FA] hover:bg-slate-200/70 px-4 text-xs sm:text-sm font-bold text-[#162647] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <User className="h-4 w-4 text-[#C81E1E]" aria-hidden="true" />
                  <span>{firstName ?? 'Mein Konto'}</span>
                </button>
              ) : (
                <button
                  type="button"
                  data-testid="home-login-btn"
                  onClick={() => onOpenLogin()}
                  className="inline-flex h-10 items-center gap-2 rounded-xl bg-[#162647] hover:bg-[#1F3560] px-4 text-xs sm:text-sm font-bold text-white shadow-xs transition-colors cursor-pointer whitespace-nowrap"
                >
                  <LogIn className="h-4 w-4 text-[#FBBF24]" aria-hidden="true" />
                  <span>Anmelden / Mein Konto</span>
                </button>
              )}
            </div>
          </div>
        </header>

        {/* CENTERED 2-WAY MAIN CARDS (MAX 680PX WIDE, ZERO CLUTTER, ZERO CARTOONS) */}
        <main className="mx-auto max-w-[680px] px-4 sm:px-6 pt-8 sm:pt-12 pb-10 space-y-6">
          <div className="text-center space-y-1.5">
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#162647] text-balance">
              Was möchtest du heute trainieren?
            </h1>
            <p dir="rtl" className="text-sm sm:text-base font-bold text-[#B45309]">
              اختر مسارك للبدء فوراً
            </p>
          </div>

          <section
            aria-label="Hauptauswahl: Deutsch lernen oder Prüfungsvorbereitung"
            className="space-y-4 sm:space-y-5"
          >
            {/* OBERSTE FLÄCHE 1: DEUTSCH LERNEN FÜR ALLE NIVEAUS */}
            <button
              type="button"
              data-testid="home-path-learn"
              onClick={onChooseLearnPath}
              className="group relative w-full overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-7 text-left shadow-[0_4px_20px_rgba(15,27,51,0.05)] hover:shadow-[0_12px_32px_rgba(15,27,51,0.10)] hover:-translate-y-0.5 hover:border-[#162647]/40 transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#162647]"
            >
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-1.5 bg-[#162647]"
              />

              <div className="flex items-start justify-between gap-4 pt-1">
                <div className="flex items-start gap-4 min-w-0">
                  <span className="inline-flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl bg-[#EFF6FF] text-[#162647] border border-blue-200/70">
                    <BookOpen className="h-6 w-6" aria-hidden="true" />
                  </span>

                  <div className="space-y-1.5 min-w-0">
                    <h2 className="font-display text-xl sm:text-2xl font-extrabold tracking-tight text-[#162647] leading-snug">
                      Deutsch lernen für alle Niveaus
                    </h2>
                    <p
                      dir="rtl"
                      className="text-base sm:text-lg font-bold text-[#B45309] leading-snug text-left"
                    >
                      تعلم اللغة الألمانية لجميع المستويات
                    </p>
                  </div>
                </div>

                <span
                  aria-hidden="true"
                  className="hidden sm:inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F4F6FA] text-[#162647] group-hover:bg-[#162647] group-hover:text-white transition-colors"
                >
                  <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </div>

              <div className="mt-5 pt-4 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5 sm:gap-4">
                <p className="text-xs sm:text-sm font-semibold text-slate-600 flex-1 min-w-0">
                  A1 · A2 · B1 · B2 — Grammatik, Wortschatz, Redewendungen &amp; Übungen
                </p>
                <span className="inline-flex shrink-0 items-center gap-1.5 text-xs sm:text-sm font-extrabold text-[#162647] group-hover:text-[#C81E1E] transition-colors whitespace-nowrap">
                  <span>Niveau wählen</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </span>
              </div>
            </button>

            {/* ZWEITE FLÄCHE 2: DEUTSCH-PRÜFUNGSVORBEREITUNG (TELC GROSS & HERVORGEHOBEN) */}
            <button
              type="button"
              data-testid="home-path-exam"
              onClick={onChooseExamPath}
              className="group relative w-full overflow-hidden rounded-2xl border border-[#C81E1E]/25 bg-white p-6 sm:p-7 text-left shadow-[0_6px_24px_rgba(200,30,30,0.07)] hover:shadow-[0_14px_36px_rgba(200,30,30,0.13)] hover:-translate-y-0.5 hover:border-[#C81E1E]/55 transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C81E1E]"
            >
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#C81E1E] via-[#D97706] to-[#162647]"
              />

              <div className="flex items-start justify-between gap-4 pt-1">
                <div className="flex items-start gap-4 min-w-0">
                  <span className="inline-flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl bg-[#FEF2F2] text-[#C81E1E] border border-rose-200/80">
                    <GraduationCap className="h-6 w-6" aria-hidden="true" />
                  </span>

                  <div className="space-y-1.5 min-w-0">
                    <h2 className="font-display text-xl sm:text-2xl font-extrabold tracking-tight text-[#162647] leading-snug">
                      Deutsch-Prüfungsvorbereitung für alle:{' '}
                      <span className="text-[#C81E1E] text-2xl sm:text-[28px] tracking-wide font-black">
                        TELC
                      </span>{' '}
                      <span className="text-slate-400 font-bold">·</span> ÖSD{' '}
                      <span className="text-slate-400 font-bold">·</span> Goethe
                    </h2>
                    <p
                      dir="rtl"
                      className="text-base sm:text-lg font-bold text-[#B45309] leading-snug text-left"
                    >
                      التحضير لامتحانات اللغة الألمانية:{' '}
                      <span className="text-[#C81E1E] font-black">TELC</span> · ÖSD · Goethe
                    </p>
                  </div>
                </div>

                <span
                  aria-hidden="true"
                  className="hidden sm:inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FEF2F2] text-[#C81E1E] group-hover:bg-[#C81E1E] group-hover:text-white transition-colors"
                >
                  <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </div>

              <div className="mt-5 pt-4 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5 sm:gap-4">
                <p className="text-xs sm:text-sm font-semibold text-slate-600 flex-1 min-w-0">
                  Gezieltes Training für A1, A2, B1 &amp; B2
                </p>
                <span className="inline-flex shrink-0 items-center gap-1.5 text-xs sm:text-sm font-extrabold text-[#C81E1E] transition-colors whitespace-nowrap">
                  <span>Prüfung starten</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </span>
              </div>
            </button>
          </section>

          {/* DEZENTER LINK GANZ UNTEN: AUSBILDUNG & BEWERBUNGS-STUDIO + ADMIN-ZUGANG */}
          <div className="pt-3 flex flex-wrap items-center justify-center gap-x-6 gap-y-2.5 text-xs sm:text-sm font-semibold text-slate-500">
            <button
              type="button"
              data-testid="home-career-link"
              onClick={onOpenCareerModal}
              className="inline-flex items-center gap-1.5 text-slate-600 hover:text-[#162647] underline underline-offset-4 decoration-slate-300 hover:decoration-[#162647] transition-colors cursor-pointer"
            >
              <Briefcase className="h-4 w-4 text-[#C81E1E]" aria-hidden="true" />
              <span>Ausbildung &amp; Bewerbungs-Studio</span>
            </button>

            {isAdmin && onOpenDozentenStudio && (
              <button
                type="button"
                data-testid="home-dozenten-studio-btn"
                onClick={onOpenDozentenStudio}
                className="inline-flex items-center gap-1.5 text-[#92400E] hover:text-[#162647] font-bold transition-colors cursor-pointer"
              >
                <Settings2 className="h-4 w-4 text-[#D97706]" aria-hidden="true" />
                <span>Dozent-Studio</span>
              </button>
            )}

            {isAdmin && (
              <button
                type="button"
                data-testid="home-admin-folder-btn"
                onClick={onOpenAdminFolder}
                className="inline-flex items-center gap-1.5 text-[#162647] hover:text-[#C81E1E] font-bold transition-colors cursor-pointer"
              >
                <FolderLock className="h-4 w-4 text-[#C81E1E]" aria-hidden="true" />
                <span>Admin-Ordner</span>
              </button>
            )}
          </div>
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
