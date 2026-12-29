import { ArrowLeft, CheckCircle2, LogIn, UserPlus } from 'lucide-react';
import { BrandLogo, LOGO_SRC } from '../BrandLogo';
import {
  GUEST_DIRECT_LINK_GATE_AR,
  GUEST_DIRECT_LINK_GATE_DE,
  GUEST_DIRECT_LINK_LOGIN_BTN_DE,
  GUEST_DIRECT_LINK_REGISTER_BTN_DE,
  type DirectLinkAreaLabel,
} from '../../utils/guestDirectLinkWelcomeLogic';

export interface GuestDirectLinkAuthGateProps {
  areaLabel: DirectLinkAreaLabel;
  onOpenRegister: () => void;
  onOpenLogin: () => void;
  onGoHome: () => void;
  onGoSelfStudy?: () => void;
}

/**
 * Mandatory, welcoming registration/login gate shown whenever an unauthenticated
 * visitor opens a concrete self-study content/exercise area on gogermany.club.
 *
 * Content stays locked behind this gate until the visitor registers or signs in,
 * after which App.tsx immediately reveals the originally requested URL.
 */
export function GuestDirectLinkAuthGate({
  areaLabel,
  onOpenRegister,
  onOpenLogin,
  onGoHome,
  onGoSelfStudy,
}: GuestDirectLinkAuthGateProps) {
  return (
    <div
      data-testid="guest-direct-link-auth-gate"
      className="min-h-screen flex flex-col bg-[#0B1120] text-slate-100"
    >
      {/* Dezente GoGermany Schwarz-Rot-Gold Akzentlinie */}
      <div className="flex h-1 w-full shrink-0" aria-hidden="true">
        <span className="flex-1 bg-[#111827]" />
        <span className="flex-1 bg-[#DC2626]" />
        <span className="flex-1 bg-[#FBBF24]" />
      </div>

      {/* GoGermany Marken-Header */}
      <header className="border-b border-white/10 bg-[#0B1120]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 sm:px-6 py-3.5">
          <button
            type="button"
            onClick={onGoHome}
            data-testid="guest-gate-brand-home-btn"
            className="text-left transition-opacity hover:opacity-90 cursor-pointer"
            aria-label="Zur GoGermany Startseite"
          >
            <BrandLogo variant="dark" showSubtitle size="sm" />
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onGoHome}
              className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3 text-xs sm:text-sm font-semibold text-slate-200 transition-colors hover:bg-white/10 hover:text-white cursor-pointer"
            >
              <ArrowLeft className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Startseite</span>
            </button>
            <button
              type="button"
              onClick={onOpenLogin}
              className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-[#FBBF24] hover:bg-[#F59E0B] px-3.5 text-xs sm:text-sm font-extrabold text-[#0B1120] shadow-xs transition-colors cursor-pointer"
            >
              <LogIn className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{GUEST_DIRECT_LINK_LOGIN_BTN_DE}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Zentrale freundliche Willkommenskarte */}
      <main className="flex flex-1 items-center justify-center px-4 sm:px-6 py-8 sm:py-12">
        <section
          aria-labelledby="guest-direct-link-gate-heading"
          className="relative w-full max-w-xl overflow-hidden rounded-3xl border border-[#FBBF24]/25 bg-gradient-to-b from-[#131F3A] to-[#0F172A] p-6 sm:p-9 shadow-[0_24px_64px_rgba(0,0,0,0.5)]"
        >
          {/* Sanfter goldener Lichtakzent oben */}
          <div
            className="pointer-events-none absolute -top-24 left-1/2 h-48 w-96 -translate-x-1/2 rounded-full bg-[#FBBF24]/10 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative space-y-6">
            {/* Rundes GoGermany-Logo + Kontext zum gewählten Bereich */}
            <div className="flex flex-col items-center text-center space-y-3">
              <div className="relative">
                <img
                  src={LOGO_SRC}
                  alt="GoGermany Logo — Prof. Khalid"
                  className="h-16 w-16 sm:h-20 sm:w-20 rounded-full object-cover ring-2 ring-[#FBBF24] shadow-[0_0_24px_rgba(251,191,36,0.28)]"
                />
              </div>

              <div className="space-y-1">
                <p
                  data-testid="guest-gate-area-label"
                  className="text-xs sm:text-sm font-bold tracking-wide text-[#FBBF24]"
                >
                  {areaLabel.de}
                </p>
                <p
                  dir="rtl"
                  lang="ar"
                  className="text-xs font-medium text-slate-300"
                >
                  {areaLabel.ar}
                </p>
              </div>
            </div>

            {/* Deutsche & Arabische Willkommensnachricht (exakter Wortlaut) */}
            <div className="space-y-4 rounded-2xl border border-white/10 bg-[#0B1120]/65 p-5 sm:p-6">
              <h1
                id="guest-direct-link-gate-heading"
                dir="ltr"
                lang="de"
                data-testid="guest-gate-text-de"
                className="text-left text-sm sm:text-base font-semibold leading-relaxed text-white"
              >
                {GUEST_DIRECT_LINK_GATE_DE}
              </h1>

              <div className="h-px w-full bg-white/10" aria-hidden="true" />

              <p
                dir="rtl"
                lang="ar"
                data-testid="guest-gate-text-ar"
                className="text-right text-sm sm:text-base font-medium leading-loose text-amber-100/95"
              >
                {GUEST_DIRECT_LINK_GATE_AR}
              </p>
            </div>

            {/* Zwei klare Haupt-Buttons: Kostenlos registrieren & Anmelden */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={onOpenRegister}
                data-testid="guest-gate-register-btn"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#FBBF24] hover:bg-[#F59E0B] px-5 py-3.5 text-sm sm:text-base font-extrabold text-[#0B1120] shadow-[0_8px_24px_rgba(251,191,36,0.28)] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBBF24] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0F172A]"
              >
                <UserPlus className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{GUEST_DIRECT_LINK_REGISTER_BTN_DE}</span>
              </button>

              <button
                type="button"
                onClick={onOpenLogin}
                data-testid="guest-gate-login-btn"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/10 hover:bg-white/15 px-5 py-3.5 text-sm sm:text-base font-extrabold text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0F172A]"
              >
                <LogIn className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{GUEST_DIRECT_LINK_LOGIN_BTN_DE}</span>
              </button>
            </div>

            {/* Kurzer Hinweis auf direkte Weiterleitung + Link zur Startseite */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-1 text-xs text-slate-300">
              <span className="inline-flex items-center gap-1.5 text-center sm:text-left">
                <CheckCircle2
                  className="h-4 w-4 shrink-0 text-emerald-400"
                  aria-hidden="true"
                />
                <span>
                  Nach der Anmeldung wirst du automatisch direkt weitergeleitet.
                </span>
              </span>

              <div className="flex items-center gap-3 shrink-0">
                {onGoSelfStudy && (
                  <button
                    type="button"
                    onClick={onGoSelfStudy}
                    data-testid="guest-gate-self-study-btn"
                    className="inline-flex items-center gap-1 font-semibold text-amber-200 hover:text-white underline underline-offset-4 transition-colors cursor-pointer shrink-0"
                  >
                    <span>Zur Übersicht</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={onGoHome}
                  data-testid="guest-gate-home-btn"
                  className="inline-flex items-center gap-1 font-semibold text-slate-300 hover:text-white underline underline-offset-4 transition-colors cursor-pointer shrink-0"
                >
                  <span>Zur Startseite</span>
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Schlichter Marken-Footer */}
      <footer className="border-t border-white/10 py-4 text-center text-xs text-slate-400">
        <span>GoGermany · www.gogermany.club</span>
      </footer>
    </div>
  );
}
