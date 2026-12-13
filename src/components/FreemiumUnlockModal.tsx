import { useEffect } from 'react';
import {
  ArrowLeft,
  Clock,
  Lock,
  LogIn,
  MessageCircle,
  ShieldCheck,
  X,
} from 'lucide-react';
import type { UserProfile } from '../types/account';
import { buildFreemiumWhatsAppHref } from '../utils/freemiumAccessLogic';
import { LOGO_SRC } from './BrandLogo';

export interface FreemiumUnlockModalProps {
  open: boolean;
  user?: UserProfile | null;
  areaLabel?: string | null;
  onClose: () => void;
  onOpenAuth: () => void;
  onBackToFreeSet?: () => void;
}

export function FreemiumUnlockModal({
  open,
  user,
  areaLabel,
  onClose,
  onOpenAuth,
  onBackToFreeSet,
}: FreemiumUnlockModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const isPendingUser = Boolean(user && user.status === 'pending');
  const isBlockedUser = Boolean(
    user &&
      (user.status === 'rejected' ||
        user.status === 'paused' ||
        user.status === 'deleted')
  );
  const whatsappHref = buildFreemiumWhatsAppHref();

  const handleBackToSet1 = () => {
    onClose();
    onBackToFreeSet?.();
  };

  const handleOpenAuth = () => {
    onClose();
    onOpenAuth();
  };

  return (
    <div
      className="fixed inset-0 z-[130] flex items-center justify-center bg-[#0B1426]/75 p-4 backdrop-blur-[3px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="freemium-unlock-modal-title"
      data-testid="freemium-unlock-modal"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="relative w-full max-w-[540px] overflow-hidden rounded-2xl border border-amber-400/40 bg-white shadow-[0_28px_72px_rgba(11,20,38,0.42)]">
        {/* Top Navy & Gold Brand Header */}
        <div className="relative bg-gradient-to-br from-[#0B1426] via-[#10203F] to-[#162647] px-5 sm:px-6 pt-5 pb-5 text-white">
          <button
            type="button"
            onClick={onClose}
            aria-label="Modal schließen"
            data-testid="freemium-unlock-close-btn"
            className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-white/[0.08] text-slate-200 transition hover:bg-white/20 hover:text-white cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>

          <div className="flex items-start gap-3.5 pr-10">
            <div className="relative shrink-0">
              <img
                src={LOGO_SRC}
                alt="GoGermany – Prof. Khalid"
                className="h-12 w-12 rounded-full object-cover ring-2 ring-[#FBBF24] shadow-md"
              />
              <span className="absolute -bottom-1 -right-1 inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#FBBF24] text-[#0B1426] shadow-xs">
                <Lock className="h-3 w-3" aria-hidden="true" />
              </span>
            </div>

            <div className="min-w-0 space-y-1">
              <span className="inline-flex items-center gap-1.5 rounded-md bg-amber-400/15 border border-amber-400/35 px-2 py-0.5 text-[10px] font-black uppercase tracking-wider text-[#FBBF24]">
                <ShieldCheck className="h-3 w-3" aria-hidden="true" />
                <span>GoGermany · Vollzugang</span>
              </span>
              <h2
                id="freemium-unlock-modal-title"
                className="font-display text-base sm:text-[18px] font-extrabold leading-snug text-white"
              >
                🔒 Vollzugang erforderlich /{' '}
                <bdi dir="rtl" className="whitespace-nowrap">
                  المحتوى مغلق
                </bdi>
              </h2>
            </div>
          </div>

          {areaLabel && (
            <div className="mt-3.5 rounded-xl border border-white/15 bg-white/[0.07] px-3.5 py-2 text-xs text-slate-200">
              <span className="font-bold text-[#FBBF24]">Gewählter Bereich: </span>
              <span className="font-semibold text-white">{areaLabel}</span>
            </div>
          )}
        </div>

        {/* Bilingual Body & Status */}
        <div className="px-5 sm:px-6 py-5 space-y-4">
          {isPendingUser && user && (
            <div
              data-testid="freemium-pending-status-banner"
              className="flex items-start gap-2.5 rounded-xl border border-amber-300 bg-amber-50 px-3.5 py-3 text-xs text-amber-950"
            >
              <Clock className="h-4 w-4 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
              <div className="space-y-0.5">
                <p className="font-extrabold">
                  Konto registriert ({user.fullName || user.email}) — Freigabe nach Bestätigung
                </p>
                <p dir="rtl" lang="ar" className="font-semibold text-amber-900">
                  تم تسجيل حسابك وهو في انتظار التفعيل من طرف الأستاذ خالد عبر واتساب.
                </p>
              </div>
            </div>
          )}

          {isBlockedUser && (
            <div className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-3 text-xs font-semibold text-rose-900">
              Dein Konto ist aktuell nicht freigeschaltet. Bitte kontaktiere Prof. Khalid direkt per WhatsApp.
            </div>
          )}

          <div className="space-y-3 rounded-xl border border-slate-200 bg-slate-50/80 p-4">
            <p className="text-sm leading-relaxed font-medium text-slate-800">
              Du hast gerade die kostenlose Schnupper-Übung (Set 01) gesehen. Registriere dich
              jetzt oder melde dich an, um alle Prüfungen, Audios, KI-Korrekturen und
              Musterlösungen freizuschalten.
            </p>
            <div className="h-px bg-slate-200/90" />
            <p
              dir="rtl"
              lang="ar"
              className="text-sm leading-relaxed font-semibold text-slate-700"
            >
              لقد جرّبت للتو التمرين المجاني الأول (Set 01). سجّل حسابك الآن أو قم بتسجيل الدخول
              لفتح جميع الامتحانات، الصوتيات، التصحيح بالذكاء الاصطناعي والحلول النموذجية.
            </p>
          </div>

          {/* 3 Clear Action Buttons */}
          <div className="space-y-2.5 pt-1">
            <button
              type="button"
              data-testid="freemium-unlock-auth-btn"
              onClick={handleOpenAuth}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#0B1426] hover:bg-[#162647] px-4 py-3 text-sm font-extrabold text-[#FBBF24] shadow-sm transition-colors cursor-pointer"
            >
              <LogIn className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Jetzt kostenlos registrieren / anmelden</span>
            </button>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="freemium-unlock-whatsapp-btn"
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 px-4 py-3 text-sm font-extrabold text-white shadow-sm transition-colors cursor-pointer"
            >
              <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Freischaltung per WhatsApp anfragen</span>
            </a>

            <button
              type="button"
              data-testid="freemium-unlock-back-set1-btn"
              onClick={handleBackToSet1}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 px-4 py-2.5 text-sm font-bold text-slate-700 transition-colors cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4 shrink-0 text-emerald-700" aria-hidden="true" />
              <span>Zurück zu Set 01 (gratis testen)</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
