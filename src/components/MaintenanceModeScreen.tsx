import { Lock, LogOut, MessageCircle, Send, Wrench } from 'lucide-react';
import type { UserProfile } from '../types/account';
import {
  getMaintenanceTelegramHref,
  getMaintenanceWhatsAppHref,
  MAINTENANCE_COPY,
} from '../utils/maintenanceGateLogic';
import { LOGO_SRC } from './BrandLogo';

interface MaintenanceModeScreenProps {
  currentUser: UserProfile | null;
  onOpenAdminLogin: () => void;
  onLogout?: () => void;
}

export function MaintenanceModeScreen({
  currentUser,
  onOpenAdminLogin,
  onLogout,
}: MaintenanceModeScreenProps) {
  const whatsappHref = getMaintenanceWhatsAppHref();
  const telegramHref = getMaintenanceTelegramHref();

  return (
    <div
      data-testid="maintenance-mode-screen"
      className="min-h-screen flex flex-col justify-between bg-gradient-to-b from-[#0B1120] via-[#0F172A] to-[#131C31] text-slate-100 px-4 sm:px-6 py-10 sm:py-14"
    >
      <main className="mx-auto w-full max-w-[680px] my-auto space-y-7">
        {/* 1. RUNDES GOGERMANY-LOGO MIT PORTRÄT (UNVERÄNDERT) + MARKEN-AKZENT */}
        <section
          data-testid="maintenance-brand-hero"
          aria-label="GoGermany Wartungsmodus"
          className="flex flex-col items-center text-center space-y-4"
        >
          <div className="relative">
            <div
              aria-hidden="true"
              className="absolute -inset-2.5 rounded-full bg-[#FBBF24]/22 blur-md"
            />
            <img
              src={LOGO_SRC}
              alt="GoGermany — Prof. Khalid"
              referrerPolicy="no-referrer"
              className="relative h-24 w-24 sm:h-28 sm:w-28 rounded-full object-cover ring-[3px] ring-[#FBBF24] shadow-[0_0_32px_rgba(251,191,36,0.38)]"
            />
          </div>

          <div className="inline-flex items-center gap-2 rounded-full border border-[#FBBF24]/35 bg-[#FBBF24]/10 px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#FBBF24]">
            <Wrench className="h-3.5 w-3.5" aria-hidden="true" />
            <span>UNDER CONSTRUCTION · GOGERMANY.CLUB</span>
          </div>

          <h1 className="font-display font-black tracking-tight leading-[1.08] text-balance">
            <span className="block text-3xl sm:text-5xl tracking-tight">
              <span className="text-[#F87171]">GO</span>
              <span className="text-white">GERMANY</span>
            </span>
          </h1>

          {/* 3-Farben-Trennlinie (Schwarz/Anthrazit – Rot – Gold) */}
          <div
            aria-hidden="true"
            className="flex h-1 w-36 sm:w-44 overflow-hidden rounded-full shadow-[0_0_12px_rgba(251,191,36,0.2)]"
          >
            <span className="h-full flex-1 bg-[#334155]" />
            <span className="h-full flex-1 bg-[#EF4444]" />
            <span className="h-full flex-1 bg-[#FBBF24]" />
          </div>
        </section>

        {/* 2. ZWEISPRACHIGE WARTUNGSBOX (DEUTSCH + ARABISCH) */}
        <section
          data-testid="maintenance-message-card"
          className="rounded-2xl border border-[#FBBF24]/30 bg-[#1E293B]/95 p-6 sm:p-7 shadow-[0_14px_38px_rgba(0,0,0,0.38)] space-y-5"
        >
          <p className="text-base sm:text-lg leading-relaxed font-semibold text-slate-100 text-left">
            {MAINTENANCE_COPY.bodyDe}
          </p>

          <p
            dir="rtl"
            lang="ar"
            className="border-t border-white/10 pt-4 text-base sm:text-lg leading-relaxed font-bold text-[#FBBF24] text-right"
          >
            {MAINTENANCE_COPY.bodyAr}
          </p>

          {/* 3. KONTAKT-AKTIONEN: WHATSAPP + TIKTOK + TELEGRAM */}
          <div className="border-t border-white/10 pt-5 space-y-3">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="maintenance-whatsapp-btn"
              className="flex w-full min-h-[48px] items-center justify-center gap-2.5 rounded-xl bg-[#16A34A] hover:bg-[#15803D] px-5 py-3 text-sm sm:text-base font-extrabold text-white shadow-[0_8px_24px_rgba(22,163,74,0.32)] transition-colors"
            >
              <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
              <span>{MAINTENANCE_COPY.whatsappCtaDe}</span>
            </a>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <a
                href={MAINTENANCE_COPY.tiktokUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="maintenance-tiktok-link"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-white/15 bg-[#0F172A]/90 hover:bg-[#17253D] hover:border-[#FBBF24]/55 px-4 py-2.5 text-xs sm:text-sm font-extrabold text-slate-100 transition-colors"
              >
                <svg
                  className="h-4 w-4 shrink-0 text-[#F87171]"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64c.298-.002.595.042.88.13V9.4a6.33 6.33 0 0 0-1-.08A6.34 6.34 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1.04-.1Z" />
                </svg>
                <span>TikTok {MAINTENANCE_COPY.tiktokHandle}</span>
              </a>

              <a
                href={telegramHref}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="maintenance-telegram-link"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-sky-400/30 bg-sky-500/10 hover:bg-sky-500/20 px-4 py-2.5 text-xs sm:text-sm font-extrabold text-sky-200 transition-colors"
              >
                <Send className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Telegram · Prof. Khalid</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* 4. DEZENTER ADMIN-LOGIN UNTEN (NUR FÜR PROF. KHALID) */}
      <footer className="mx-auto w-full max-w-[680px] pt-8 text-center space-y-2.5">
        <p className="text-[11px] font-medium text-slate-500">
          © 2026 GoGermany – Deutsch lernen mit Prof. Khalid · gogermany.club
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            data-testid="maintenance-admin-login-btn"
            onClick={onOpenAdminLogin}
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] hover:bg-white/[0.08] hover:border-[#FBBF24]/40 px-3 py-1.5 text-xs font-semibold text-slate-400 hover:text-[#FBBF24] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBBF24]"
          >
            <Lock className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{MAINTENANCE_COPY.adminLoginLabel}</span>
          </button>

          {currentUser && onLogout && (
            <button
              type="button"
              onClick={onLogout}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-transparent hover:bg-white/[0.06] px-3 py-1.5 text-xs font-semibold text-slate-500 hover:text-slate-200 transition-colors cursor-pointer"
            >
              <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Abmelden ({currentUser.fullName})</span>
            </button>
          )}
        </div>
      </footer>
    </div>
  );
}
