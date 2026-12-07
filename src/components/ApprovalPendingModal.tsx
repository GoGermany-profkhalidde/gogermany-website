import { Clock, Lock, Mail, MessageCircle, ShieldAlert, X } from 'lucide-react';
import type { UserProfile } from '../types/account';
import {
  buildWhatsAppHref,
  DEFAULT_CONTACT_SETTINGS,
} from '../utils/contactConfig';
import { resolvePlatformAccessState } from '../utils/platformAuthGuard';

interface ApprovalPendingModalProps {
  open: boolean;
  user: UserProfile | null;
  areaLabel?: string | null;
  onClose: () => void;
}

export function ApprovalPendingModal({
  open,
  user,
  areaLabel,
  onClose,
}: ApprovalPendingModalProps) {
  if (!open || !user) return null;

  const state = resolvePlatformAccessState(user);
  const isBlocked = state === 'blocked';
  const whatsappHref =
    buildWhatsAppHref(DEFAULT_CONTACT_SETTINGS.whatsapp) ??
    'https://wa.me/212607949632';
  const whatsappMessage = encodeURIComponent(
    `Hallo Prof. Khalid, ich habe mich bei GoGermany registriert (${user.fullName}${
      user.email ? ` / ${user.email}` : ''
    }) und bitte um Freischaltung meines Zugangs.`
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Zugang wartet auf Freischaltung"
      data-testid="approval-pending-modal"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-xs"
    >
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 text-[#162647] shadow-2xl space-y-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3">
            <span
              className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${
                isBlocked
                  ? 'border-red-200 bg-red-50 text-[#C81E1E]'
                  : 'border-amber-200 bg-amber-50 text-[#B45309]'
              }`}
            >
              {isBlocked ? (
                <ShieldAlert className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Clock className="h-5 w-5" aria-hidden="true" />
              )}
            </span>
            <div>
              <h2 className="font-display text-lg font-extrabold text-[#162647] leading-snug">
                {isBlocked
                  ? 'Zugang aktuell gesperrt / pausiert'
                  : 'Zugang wartet auf Freischaltung'}
              </h2>
              <p dir="rtl" className="text-xs font-bold text-[#B45309] mt-0.5 text-left">
                {isBlocked
                  ? 'حسابك موقوف حالياً — تواصل مع الأستاذ خالد'
                  : 'حسابك بانتظار التفعيل من طرف الأستاذ خالد'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Schließen"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100 cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="rounded-xl border border-amber-200/80 bg-[#FFFBEB] p-4 space-y-2 text-xs sm:text-sm text-slate-700 leading-relaxed">
          {areaLabel && (
            <p className="inline-flex items-center gap-1.5 font-extrabold text-[#162647]">
              <Lock className="h-3.5 w-3.5 text-[#D97706]" aria-hidden="true" />
              <span>Bereich: {areaLabel}</span>
            </p>
          )}
          <p className="font-medium">
            {isBlocked
              ? 'Dein GoGermany-Konto ist aktuell nicht aktiv. Bitte wende dich direkt an Prof. Khalid, damit dein Zugang geprüft und wieder freigeschaltet wird.'
              : 'Dein Konto wurde erfolgreich registriert, ist aber noch nicht durch Prof. Khalid freigeschaltet. Sobald dein Konto als „aktiv“ bestätigt wurde, stehen dir alle Prüfungen, Übungen und das Bewerbungs-Studio uneingeschränkt offen.'}
          </p>
          <p dir="rtl" className="text-xs font-semibold text-slate-600 text-left">
            {isBlocked
              ? 'يرجى التواصل مباشرة مع الأستاذ خالد عبر واتساب أو البريد الإلكتروني لإعادة تفعيل حسابك.'
              : 'تم تسجيل حسابك بنجاح، لكنه يحتاج إلى موافقة الأستاذ خالد أولاً. تواصل معنا عبر واتساب لتسريع التفعيل.'}
          </p>
        </div>

        <div className="space-y-2.5 pt-1">
          <a
            href={`${whatsappHref}?text=${whatsappMessage}`}
            target="_blank"
            rel="noopener noreferrer"
            data-testid="approval-pending-whatsapp-btn"
            className="w-full min-h-[46px] inline-flex items-center justify-center gap-2 rounded-xl bg-[#16A34A] hover:bg-[#15803D] px-4 py-2.5 text-sm font-extrabold text-white shadow-xs transition-colors"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>Prof. Khalid per WhatsApp kontaktieren</span>
          </a>

          <a
            href={`mailto:${DEFAULT_CONTACT_SETTINGS.email}?subject=${encodeURIComponent(
              `GoGermany Freischaltung: ${user.fullName}`
            )}`}
            data-testid="approval-pending-email-btn"
            className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-[#F8FAFC] hover:bg-slate-100 px-4 py-2.5 text-xs sm:text-sm font-extrabold text-[#162647] transition-colors"
          >
            <Mail className="h-4 w-4 text-[#C81E1E]" aria-hidden="true" />
            <span>Kontakt per E-Mail ({DEFAULT_CONTACT_SETTINGS.email})</span>
          </a>
        </div>
      </div>
    </div>
  );
}
