import {
  ArrowRight,
  Award,
  BookOpen,
  Briefcase,
  FolderLock,
  GraduationCap,
  LogIn,
  Settings2,
  User,
} from 'lucide-react';
import type { PublicVisitorSummary, UserProfile } from '../../types/account';
import type { EntryHubLevel } from '../../utils/levelHubCatalog';
import { GERMAN_LEVEL_ENTRY_CARDS } from '../../utils/skillSubpageLogic';
import { BrandLogo } from '../BrandLogo';
import { FooterVisitorBar } from '../FooterVisitorBar';

interface LevelEntryChooserProps {
  currentUser: UserProfile | null;
  visitorSummary: PublicVisitorSummary;
  onChooseLevel: (level: EntryHubLevel) => void;
  onOpenLogin: (prompt?: string) => void;
  onOpenProfile: () => void;
  onOpenAdminFolder: () => void;
  onOpenDozentenStudio?: () => void;
  onOpenVisitorDetails: () => void;
}

const CARD_ACCENTS: Record<
  EntryHubLevel,
  {
    topBand: string;
    iconBox: string;
    levelText: string;
    ctaBg: string;
    Icon: typeof BookOpen;
  }
> = {
  A1: {
    topBand: 'bg-[#162647]',
    iconBox: 'bg-[#EFF6FF] text-[#162647] border-blue-200/70',
    levelText: 'text-[#162647]',
    ctaBg: 'bg-[#162647] text-white group-hover:bg-[#1E335C]',
    Icon: BookOpen,
  },
  A2: {
    topBand: 'bg-[#D97706]',
    iconBox: 'bg-[#FFFBEB] text-[#B45309] border-amber-200/80',
    levelText: 'text-[#B45309]',
    ctaBg: 'bg-[#FEF3C7] text-[#92400E] group-hover:bg-[#FDE68A]',
    Icon: GraduationCap,
  },
  B1: {
    topBand: 'bg-[#C81E1E]',
    iconBox: 'bg-[#FEF2F2] text-[#C81E1E] border-rose-200/80',
    levelText: 'text-[#C81E1E]',
    ctaBg: 'bg-[#C81E1E] text-white group-hover:bg-[#AE1919]',
    Icon: Award,
  },
  B2: {
    topBand: 'bg-gradient-to-r from-[#162647] to-[#C81E1E]',
    iconBox: 'bg-[#F8FAFC] text-[#162647] border-slate-200',
    levelText: 'text-[#162647]',
    ctaBg: 'bg-[#162647] text-white group-hover:bg-[#C81E1E]',
    Icon: Briefcase,
  },
};

export function LevelEntryChooser({
  currentUser,
  visitorSummary,
  onChooseLevel,
  onOpenLogin,
  onOpenProfile,
  onOpenAdminFolder,
  onOpenDozentenStudio,
  onOpenVisitorDetails,
}: LevelEntryChooserProps) {
  const isAdmin = currentUser?.role === 'admin';
  const firstName = currentUser?.fullName?.trim().split(/\s+/)[0] ?? null;

  return (
    <div
      data-testid="level-entry-chooser"
      className="min-h-screen flex flex-col justify-between bg-[#F4F6FA] text-[#162647]"
    >
      <div>
        {/* CLEAN LIGHT GOGERMANY HEADER */}
        <header className="sticky top-0 z-30 border-b border-slate-200/90 bg-white/95 backdrop-blur-md">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 py-3.5 flex items-center justify-between gap-3">
            <BrandLogo variant="light" size="md" showSubtitle={true} />

            <div className="flex items-center gap-2 shrink-0">
              {isAdmin && onOpenDozentenStudio && (
                <button
                  type="button"
                  data-testid="entry-dozenten-studio-btn"
                  onClick={onOpenDozentenStudio}
                  className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-[#F59E0B]/40 bg-[#FEF3C7] px-3 text-xs font-extrabold text-[#162647] hover:bg-[#FDE68A] transition-colors cursor-pointer"
                >
                  <Settings2 className="h-3.5 w-3.5 text-[#B45309]" aria-hidden="true" />
                  <span className="hidden sm:inline">Dozent-Studio</span>
                </button>
              )}

              {isAdmin && (
                <button
                  type="button"
                  onClick={onOpenAdminFolder}
                  className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 text-xs font-bold text-[#162647] hover:bg-slate-100 transition-colors cursor-pointer"
                >
                  <FolderLock className="h-3.5 w-3.5 text-[#C81E1E]" aria-hidden="true" />
                  <span className="hidden sm:inline">Admin-Ordner</span>
                </button>
              )}

              {currentUser ? (
                <button
                  type="button"
                  data-testid="entry-profile-btn"
                  onClick={onOpenProfile}
                  className="inline-flex h-9 sm:h-10 items-center gap-2 rounded-xl border border-slate-200 bg-[#F4F6FA] hover:bg-slate-200/70 px-3.5 text-xs sm:text-sm font-bold text-[#162647] transition-colors cursor-pointer"
                >
                  <User className="h-4 w-4 text-[#C81E1E]" aria-hidden="true" />
                  <span>{firstName ?? 'Mein Konto'}</span>
                </button>
              ) : (
                <button
                  type="button"
                  data-testid="entry-login-btn"
                  onClick={() => onOpenLogin()}
                  className="inline-flex h-9 sm:h-10 items-center gap-2 rounded-xl bg-[#162647] hover:bg-[#1F3560] px-4 text-xs sm:text-sm font-bold text-white shadow-xs transition-colors cursor-pointer"
                >
                  <LogIn className="h-4 w-4 text-[#FBBF24]" aria-hidden="true" />
                  <span>Anmelden / Mein Konto</span>
                </button>
              )}
            </div>
          </div>
        </header>

        {/* CENTERED 4 GERMAN LEVEL CARDS (ZERO CARTOONS, SERIOUS & INVITING) */}
        <main className="mx-auto max-w-4xl px-4 sm:px-6 pt-5 sm:pt-7 pb-12 space-y-6">
          <div className="text-center space-y-2.5 max-w-2xl mx-auto">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#C81E1E]/20 bg-white px-3.5 py-1 text-xs font-extrabold text-[#C81E1E] shadow-2xs">
              Deutsch lernen &amp; Prüfungsvorbereitung · telc · Goethe · ÖSD
            </span>
            <h1 className="font-display text-2xl sm:text-4xl font-extrabold tracking-tight text-[#162647] text-balance leading-tight">
              Wähle dein Deutsch-Niveau
            </h1>
            <p className="text-sm sm:text-base font-medium text-slate-600">
              Starte direkt mit deinem passenden Lern-Dashboard für Hören, Lesen, Schreiben, Sprechen, Grammatik &amp; Wortschatz.
            </p>
            <p dir="rtl" className="text-sm font-bold text-[#B45309]">
              اختر مستواك في اللغة الألمانية للبدء فوراً (A1 · A2 · B1 · B2)
            </p>
          </div>

          <section
            aria-label="Deutsche Sprachniveaus A1 bis B2"
            data-testid="level-entry-grid"
            className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5"
          >
            {GERMAN_LEVEL_ENTRY_CARDS.map((card) => {
              const accent = CARD_ACCENTS[card.level];
              const CardIcon = accent.Icon;
              return (
                <button
                  key={card.level}
                  type="button"
                  data-testid={`level-entry-card-${card.level}`}
                  onClick={() => onChooseLevel(card.level)}
                  className="group relative overflow-hidden flex flex-col justify-between text-left rounded-2xl border border-slate-200/90 bg-white p-5 sm:p-6 shadow-[0_3px_16px_rgba(15,27,51,0.05)] hover:shadow-[0_10px_28px_rgba(15,27,51,0.10)] hover:-translate-y-0.5 hover:border-[#162647]/35 transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C81E1E]"
                >
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 top-0 h-1.5 ${accent.topBand}`}
                  />

                  <div className="space-y-3.5 pt-1">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <span
                          className={`inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border ${accent.iconBox}`}
                        >
                          <CardIcon className="h-6 w-6" aria-hidden="true" />
                        </span>
                        <div>
                          <span
                            className={`block font-display text-xl sm:text-2xl font-extrabold tracking-tight leading-tight ${accent.levelText}`}
                          >
                            {card.titleDe}
                          </span>
                          <span className="mt-0.5 inline-block text-xs font-bold text-slate-500">
                            {card.badgeDe}
                          </span>
                        </div>
                      </div>
                    </div>

                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {card.descriptionDe}
                    </p>
                  </div>

                  <div className="mt-5 pt-3.5 border-t border-slate-100 flex items-center justify-between gap-3">
                    <span dir="rtl" className="text-xs font-semibold text-slate-500">
                      {card.descriptionAr}
                    </span>
                    <span
                      className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-extrabold transition-colors ${accent.ctaBg}`}
                    >
                      <span>{card.level} öffnen</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </button>
              );
            })}
          </section>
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
