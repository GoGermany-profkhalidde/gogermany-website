import {
  ArrowRight,
  CheckCircle2,
  Clock,
  X,
} from 'lucide-react';
import { useEffect } from 'react';
import type { UserProfile } from '../types/account';
import {
  buildWelcomeWhatsAppRequestUrl,
  DEFAULT_WELCOME_POPUP_CONFIG,
  formatWelcomeTextWithName,
  type WelcomePopupConfig,
} from '../utils/welcomePopupService';
import { LOGO_SRC } from './BrandLogo';

interface FirstLoginWelcomeModalProps {
  open: boolean;
  user: Pick<UserProfile, 'fullName' | 'email' | 'status'> | null;
  config?: WelcomePopupConfig;
  isPreview?: boolean;
  onClose: () => void;
  onStartActive: () => void;
  onTryFreeExercises: () => void;
}

export function FirstLoginWelcomeModal({
  open,
  user,
  config = DEFAULT_WELCOME_POPUP_CONFIG,
  isPreview = false,
  onClose,
  onStartActive,
  onTryFreeExercises,
}: FirstLoginWelcomeModalProps) {
  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  if (!open || !user) return null;

  const isActive = user.status === 'active';
  const studentName = user.fullName?.trim() || 'Teilnehmer';

  const titleDe = formatWelcomeTextWithName(
    isActive ? config.activeTitleDe : config.pendingTitleDe,
    studentName
  );
  const titleAr = formatWelcomeTextWithName(
    isActive ? config.activeTitleAr : config.pendingTitleAr,
    studentName
  );

  const whatsappHref = buildWelcomeWhatsAppRequestUrl(config.whatsappNumber, {
    fullName: studentName,
    email: user.email,
  });

  const isDefaultStep1 = config.activeStep1 === DEFAULT_WELCOME_POPUP_CONFIG.activeStep1;
  const isDefaultStep2 = config.activeStep2 === DEFAULT_WELCOME_POPUP_CONFIG.activeStep2;
  const isDefaultStep3 = config.activeStep3 === DEFAULT_WELCOME_POPUP_CONFIG.activeStep3;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="first-login-welcome-title"
      data-testid="first-login-welcome-modal"
      data-welcome-variant={isActive ? 'active' : 'pending'}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#060B18]/85 p-3 sm:p-5 backdrop-blur-sm overflow-y-auto"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative my-auto w-full max-w-xl overflow-hidden rounded-2xl border border-amber-400/35 bg-gradient-to-b from-[#0F172A] via-[#111C33] to-[#0B1120] text-slate-100 shadow-[0_28px_80px_rgba(0,0,0,0.68)]">
        {/* Close button */}
        <button
          type="button"
          data-testid="first-login-welcome-close-btn"
          onClick={onClose}
          aria-label="Willkommensfenster schließen"
          className="absolute right-3.5 top-3.5 z-10 inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-white/[0.06] text-slate-300 hover:border-amber-400/50 hover:bg-white/12 hover:text-white transition-colors cursor-pointer"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>

        <div className="px-5 pt-7 pb-6 sm:px-7 sm:pt-8 sm:pb-7 space-y-5">
          {/* Top Brand Portrait Mark (exact GoGermany round portrait logo, no cartoon imagery) */}
          <div className="flex flex-col items-center text-center space-y-3">
            <div className="relative">
              <div
                aria-hidden="true"
                className="absolute -inset-1.5 rounded-full bg-[#FBBF24]/20 blur-md"
              />
              <img
                src={LOGO_SRC}
                alt="GoGermany — Prof. Khalid"
                referrerPolicy="no-referrer"
                className="relative h-20 w-20 rounded-full object-cover ring-[3px] ring-[#FBBF24] shadow-[0_0_24px_rgba(251,191,36,0.32)]"
              />
            </div>

            <div className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-extrabold uppercase tracking-[0.16em] text-[#FBBF24]">
              {isActive ? (
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400 shrink-0" aria-hidden="true" />
              ) : (
                <Clock className="h-3.5 w-3.5 text-[#FBBF24] shrink-0" aria-hidden="true" />
              )}
              <span>
                {isPreview
                  ? `Vorschau · ${isActive ? 'Aktiver Schüler' : 'Wartender Schüler'}`
                  : isActive
                    ? 'GoGermany · Zugang aktiv'
                    : 'GoGermany · Registrierung eingegangen'}
              </span>
            </div>

            {/* German & Arabic Personalized Titles */}
            <div className="space-y-2 max-w-lg">
              <h2
                id="first-login-welcome-title"
                data-testid="first-login-welcome-title-de"
                className="font-display text-xl sm:text-2xl font-extrabold tracking-tight text-white leading-snug text-balance"
              >
                {titleDe}
              </h2>
              <p
                dir="rtl"
                lang="ar"
                data-testid="first-login-welcome-title-ar"
                className="text-base sm:text-lg font-bold text-[#FBBF24] leading-relaxed"
              >
                {titleAr}
              </p>
            </div>

            {/* Thin GoGermany Black-Red-Gold Divider */}
            <div
              aria-hidden="true"
              className="flex h-1 w-28 overflow-hidden rounded-full"
            >
              <span className="h-full flex-1 bg-[#334155]" />
              <span className="h-full flex-1 bg-[#EF4444]" />
              <span className="h-full flex-1 bg-[#FBBF24]" />
            </div>
          </div>

          {/* Body Content: Active (3-Step Plan) vs Pending (Trial + WhatsApp Notice) */}
          {isActive ? (
            <div
              data-testid="first-login-welcome-active-body"
              className="rounded-xl border border-white/10 bg-[#1E293B]/80 divide-y divide-white/10"
            >
              <div className="flex items-start gap-3.5 p-3.5 sm:px-4">
                <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#FBBF24] text-xs font-black text-[#0B1120] tabular-nums">
                  1
                </span>
                <p className="text-sm leading-relaxed text-slate-100">
                  {isDefaultStep1 ? (
                    <>
                      Wähle dein Niveau (<strong className="text-white">A1, A2, B1 oder B2</strong>)
                      unter <em className="text-[#FBBF24] not-italic font-semibold">Deutsch lernen</em>.
                    </>
                  ) : (
                    config.activeStep1
                  )}
                </p>
              </div>

              <div className="flex items-start gap-3.5 p-3.5 sm:px-4">
                <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#EF4444] text-xs font-black text-white tabular-nums">
                  2
                </span>
                <p className="text-sm leading-relaxed text-slate-100">
                  {isDefaultStep2 ? (
                    <>
                      Trainiere gezielt für{' '}
                      <strong className="text-white">TELC, Goethe oder ÖSD</strong> unter{' '}
                      <em className="text-[#F87171] not-italic font-semibold">
                        Prüfungsvorbereitung
                      </em>
                      .
                    </>
                  ) : (
                    config.activeStep2
                  )}
                </p>
              </div>

              <div className="flex items-start gap-3.5 p-3.5 sm:px-4">
                <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#FBBF24] text-xs font-black text-[#0B1120] tabular-nums">
                  3
                </span>
                <p className="text-sm leading-relaxed text-slate-100">
                  {isDefaultStep3 ? (
                    <>
                      Nutze das{' '}
                      <em className="text-[#FBBF24] not-italic font-semibold">
                        Ausbildung- &amp; Bewerbungs-Studio
                      </em>{' '}
                      für deinen Weg nach Deutschland.
                    </>
                  ) : (
                    config.activeStep3
                  )}
                </p>
              </div>
            </div>
          ) : (
            <div
              data-testid="first-login-welcome-pending-body"
              className="rounded-xl border border-amber-400/25 bg-[#1E293B]/80 p-4 sm:p-5 text-center space-y-2.5"
            >
              <p className="text-sm sm:text-[15px] leading-relaxed text-slate-100">
                {config.pendingNoticeDe}
              </p>
              <p dir="rtl" lang="ar" className="text-xs sm:text-sm font-semibold text-[#FBBF24] leading-relaxed">
                يمكنك تجربة التمارين الأولى مجاناً الآن، وللتفعيل الكامل لجميع المستويات وامتحانات telc تواصل مع الأستاذ خالد عبر واتساب.
              </p>
            </div>
          )}

          {/* Action Buttons */}
          {isActive ? (
            <div className="pt-1">
              <button
                type="button"
                data-testid="first-login-welcome-start-btn"
                onClick={onStartActive}
                className="w-full inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#FBBF24] to-[#F59E0B] hover:from-[#FCD34D] hover:to-[#F59E0B] px-5 py-3 text-sm sm:text-base font-black text-[#0B1120] shadow-[0_8px_24px_rgba(251,191,36,0.28)] transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBBF24] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1120]"
              >
                <span>🚀 Jetzt direkt loslegen</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>
            </div>
          ) : (
            <div className="pt-1 flex flex-col gap-2.5">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="first-login-welcome-whatsapp-btn"
                onClick={() => onClose()}
                className="w-full inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-[#16A34A] hover:bg-[#15803D] px-5 py-3 text-sm font-extrabold text-white shadow-[0_8px_22px_rgba(22,163,74,0.28)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
              >
                <span>📲 Freischaltung per WhatsApp anfragen</span>
              </a>

              <button
                type="button"
                data-testid="first-login-welcome-trial-btn"
                onClick={onTryFreeExercises}
                className="w-full inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-[#FBBF24] hover:bg-[#F59E0B] px-5 py-3 text-sm font-extrabold text-[#0B1120] shadow-[0_6px_18px_rgba(251,191,36,0.22)] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBBF24]"
              >
                <span>▶️ Erste Übungen kostenlos testen</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
