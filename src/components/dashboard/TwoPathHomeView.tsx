import {
  ArrowRight,
  BookOpen,
  Briefcase,
  Clock,
  FolderLock,
  GraduationCap,
  Lock,
  LogIn,
  MessageCircle,
  Settings2,
  User,
} from 'lucide-react';
import type { PublicVisitorSummary, UserProfile } from '../../types/account';
import {
  buildWhatsAppHref,
  DEFAULT_CONTACT_SETTINGS,
} from '../../utils/contactConfig';
import {
  hasFullApprovedPlatformAccess,
  resolvePlatformAccessState,
} from '../../utils/platformAuthGuard';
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
  const accessState = resolvePlatformAccessState(currentUser);
  const hasApprovedAccess = hasFullApprovedPlatformAccess(currentUser);
  const firstName = currentUser?.fullName?.trim().split(/\s+/)[0] ?? null;
  const whatsappHref =
    buildWhatsAppHref(DEFAULT_CONTACT_SETTINGS.whatsapp) ??
    'https://wa.me/212607949632';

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

        {/* CENTERED 3-CARD MAIN START PAGE (MAX 680PX WIDE, ZERO CLUTTER, ZERO CARTOONS) */}
        <main className="mx-auto max-w-[680px] px-4 sm:px-6 pt-6 sm:pt-9 pb-8 space-y-5">
          {(accessState === 'pending' || accessState === 'blocked') && currentUser && (
            <div
              role="status"
              data-testid="home-approval-pending-banner"
              className="rounded-2xl border border-amber-300 bg-[#FFFBEB] p-4 sm:p-5 text-left shadow-xs space-y-3"
            >
              <div className="flex items-start gap-3">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-[#B45309] border border-amber-200">
                  <Clock className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="space-y-1 min-w-0">
                  <p className="font-display text-sm sm:text-base font-extrabold text-[#162647]">
                    {accessState === 'blocked'
                      ? 'Dein Zugang ist aktuell pausiert / gesperrt'
                      : 'Dein Konto wartet noch auf Freischaltung durch Prof. Khalid'}
                  </p>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                    {accessState === 'blocked'
                      ? 'Bitte kontaktiere Prof. Khalid direkt per WhatsApp oder E-Mail, um dein Konto wieder freizuschalten.'
                      : 'Du kannst pro Bereich bereits Übung Nr. 1 testen. Alle weiteren Übungen, Prüfungen ab Nr. 2 und das Bewerbungs-Studio werden sofort nach Freischaltung durch Prof. Khalid geöffnet.'}
                  </p>
                  <p dir="rtl" className="text-xs font-semibold text-[#92400E] text-left">
                    {accessState === 'blocked'
                      ? 'حسابك موقوف حالياً. تواصل مع الأستاذ خالد لإعادة التفعيل.'
                      : 'حسابك مسجل وبانتظار التفعيل من طرف الأستاذ خالد لفتح جميع التمارين والامتحانات.'}
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <a
                  href={`${whatsappHref}?text=${encodeURIComponent(
                    `Hallo Prof. Khalid, ich bitte um Freischaltung meines GoGermany-Kontos (${currentUser.fullName}).`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="home-pending-whatsapp-btn"
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-xl bg-[#16A34A] hover:bg-[#15803D] px-4 py-2 text-xs font-extrabold text-white shadow-xs transition-colors"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>WhatsApp an Prof. Khalid</span>
                </a>
                <a
                  href={`mailto:${DEFAULT_CONTACT_SETTINGS.email}?subject=${encodeURIComponent(
                    `GoGermany Freischaltung: ${currentUser.fullName}`
                  )}`}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-amber-300 bg-white hover:bg-amber-50 px-3.5 py-2 text-xs font-extrabold text-[#162647] transition-colors"
                >
                  <span>Kontakt ({DEFAULT_CONTACT_SETTINGS.email})</span>
                </a>
              </div>
            </div>
          )}

          <div className="text-center space-y-1">
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#162647] text-balance">
              Was möchtest du heute trainieren?
            </h1>
            <p dir="rtl" className="text-sm sm:text-base font-bold text-[#B45309]">
              اختر مسارك للبدء فوراً
            </p>
          </div>

          <section
            aria-label="Hauptauswahl: Deutsch lernen, Prüfungsvorbereitung oder Ausbildung & Bewerbungs-Studio"
            className="space-y-4"
          >
            {/* OBERSTE FLÄCHE 1: DEUTSCH LERNEN FÜR ALLE NIVEAUS */}
            <button
              type="button"
              data-testid="home-path-learn"
              onClick={onChooseLearnPath}
              className="group relative w-full overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-5 sm:p-6 text-left shadow-[0_4px_18px_rgba(15,27,51,0.05)] hover:shadow-[0_12px_30px_rgba(15,27,51,0.10)] hover:-translate-y-0.5 hover:border-[#162647]/40 transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#162647]"
            >
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-1.5 bg-[#162647]"
              />

              <div className="flex items-start justify-between gap-4 pt-1">
                <div className="flex items-start gap-3.5 sm:gap-4 min-w-0">
                  <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#EFF6FF] text-[#162647] border border-blue-200/70">
                    <BookOpen className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true" />
                  </span>

                  <div className="space-y-1 min-w-0">
                    <h2 className="font-display text-lg sm:text-2xl font-extrabold tracking-tight text-[#162647] leading-snug">
                      Deutsch lernen für alle Niveaus
                    </h2>
                    <p
                      dir="rtl"
                      className="text-sm sm:text-base font-bold text-[#B45309] leading-snug text-left"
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

              <div className="mt-4 pt-3.5 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-4">
                <p className="text-xs sm:text-sm font-semibold text-slate-600 flex-1 min-w-0">
                  A1 · A2 · B1 · B2 · C1 · C2 — Live KI-Grammatik, Wortschatz, Redewendungen &amp; Übungen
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
              className="group relative w-full overflow-hidden rounded-2xl border border-[#C81E1E]/25 bg-white p-5 sm:p-6 text-left shadow-[0_6px_22px_rgba(200,30,30,0.07)] hover:shadow-[0_14px_34px_rgba(200,30,30,0.13)] hover:-translate-y-0.5 hover:border-[#C81E1E]/55 transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C81E1E]"
            >
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#C81E1E] via-[#D97706] to-[#162647]"
              />

              <div className="flex items-start justify-between gap-4 pt-1">
                <div className="flex items-start gap-3.5 sm:gap-4 min-w-0">
                  <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#FEF2F2] text-[#C81E1E] border border-rose-200/80">
                    <GraduationCap className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true" />
                  </span>

                  <div className="space-y-1 min-w-0">
                    <h2 className="font-display text-lg sm:text-2xl font-extrabold tracking-tight text-[#162647] leading-snug">
                      Deutsch-Prüfungsvorbereitung für alle:{' '}
                      <span className="text-[#C81E1E] text-xl sm:text-[26px] tracking-wide font-black">
                        TELC
                      </span>{' '}
                      <span className="text-slate-400 font-bold">·</span> ÖSD{' '}
                      <span className="text-slate-400 font-bold">·</span> Goethe
                    </h2>
                    <p
                      dir="rtl"
                      className="text-sm sm:text-base font-bold text-[#B45309] leading-snug text-left"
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

              <div className="mt-4 pt-3.5 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-4">
                <p className="text-xs sm:text-sm font-semibold text-slate-600 flex-1 min-w-0">
                  Gezieltes Live-Training für A1, A2, B1, B2, C1 &amp; C2
                </p>
                <span className="inline-flex shrink-0 items-center gap-1.5 text-xs sm:text-sm font-extrabold text-[#C81E1E] transition-colors whitespace-nowrap">
                  <span>Prüfung starten</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </span>
              </div>
            </button>

            {/* DRITTE FLÄCHE 3: AUSBILDUNG & BEWERBUNGS-STUDIO */}
            <button
              type="button"
              data-testid="home-path-career"
              onClick={onOpenCareerModal}
              className="group relative w-full overflow-hidden rounded-2xl border border-[#D97706]/30 bg-white p-5 sm:p-6 text-left shadow-[0_4px_18px_rgba(217,119,6,0.06)] hover:shadow-[0_12px_30px_rgba(217,119,6,0.12)] hover:-translate-y-0.5 hover:border-[#D97706]/60 transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D97706]"
            >
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#D97706] to-[#162647]"
              />

              <div className="flex items-start justify-between gap-4 pt-1">
                <div className="flex items-start gap-3.5 sm:gap-4 min-w-0">
                  <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#FFFBEB] text-[#B45309] border border-amber-200/80">
                    <Briefcase className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true" />
                  </span>

                  <div className="space-y-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="font-display text-lg sm:text-2xl font-extrabold tracking-tight text-[#162647] leading-snug">
                        Ausbildung &amp; Bewerbungs-Studio
                      </h2>
                      {!hasApprovedAccess && (
                        <span
                          data-testid="home-career-lock-badge"
                          className="inline-flex items-center gap-1 rounded-lg border border-amber-300 bg-[#FFFBEB] px-2 py-0.5 text-[11px] font-extrabold text-[#92400E]"
                        >
                          <Lock className="h-3 w-3" aria-hidden="true" />
                          <span>Anmeldung erforderlich</span>
                        </span>
                      )}
                    </div>
                    <p
                      dir="rtl"
                      className="text-sm sm:text-base font-bold text-[#B45309] leading-snug text-left"
                    >
                      التكوين المهني في ألمانيا واستوديو السيرة الذاتية
                    </p>
                  </div>
                </div>

                <span
                  aria-hidden="true"
                  className="hidden sm:inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FFFBEB] text-[#B45309] group-hover:bg-[#D97706] group-hover:text-white transition-colors"
                >
                  {hasApprovedAccess ? (
                    <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5" />
                  ) : (
                    <Lock className="h-4 w-4" />
                  )}
                </span>
              </div>

              <div className="mt-4 pt-3.5 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-4">
                <p className="text-xs sm:text-sm font-semibold text-slate-600 flex-1 min-w-0">
                  Ausbildungsplätze finden, Lebenslauf &amp; Anschreiben erstellen, Vorstellungsgespräch trainieren
                </p>
                <span className="inline-flex shrink-0 items-center gap-1.5 text-xs sm:text-sm font-extrabold text-[#B45309] group-hover:text-[#162647] transition-colors whitespace-nowrap">
                  {hasApprovedAccess ? (
                    <>
                      <span>Studio öffnen</span>
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                    </>
                  ) : (
                    <>
                      <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Freischalten</span>
                    </>
                  )}
                </span>
              </div>
            </button>
          </section>
        </main>
      </div>

      {/* FUSSZEILE MIT DEZENTEM ZUGANG ZUM DOZENTEN-/ADMIN-STUDIO */}
      <div className="border-t border-slate-200/80 bg-white">
        {isAdmin && (
          <div className="mx-auto max-w-4xl px-4 sm:px-6 pt-3 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-bold">
            {onOpenDozentenStudio && (
              <button
                type="button"
                data-testid="home-dozenten-studio-btn"
                onClick={onOpenDozentenStudio}
                className="inline-flex items-center gap-1.5 text-[#92400E] hover:text-[#162647] transition-colors cursor-pointer"
              >
                <Settings2 className="h-3.5 w-3.5 text-[#D97706]" aria-hidden="true" />
                <span>Dozent-Studio</span>
              </button>
            )}
            <button
              type="button"
              data-testid="home-admin-folder-btn"
              onClick={onOpenAdminFolder}
              className="inline-flex items-center gap-1.5 text-[#162647] hover:text-[#C81E1E] transition-colors cursor-pointer"
            >
              <FolderLock className="h-3.5 w-3.5 text-[#C81E1E]" aria-hidden="true" />
              <span>Admin-Ordner</span>
            </button>
          </div>
        )}

        <FooterVisitorBar
          variant="light"
          visitorSummary={visitorSummary}
          isAdmin={isAdmin}
          onOpenVisitorDetails={onOpenVisitorDetails}
        />
      </div>
    </div>
  );
}
