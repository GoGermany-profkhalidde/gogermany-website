import { Bell, CheckCircle2, Sparkles } from 'lucide-react';
import type { UserProfile } from '../types/account';
import {
  buildApprovalNotificationContent,
  shouldShowApprovalNotification,
} from '../utils/approvalNotificationLogic';

interface ApprovalNotificationBannerProps {
  currentUser: UserProfile | null;
  dismissing?: boolean;
  onDismiss: () => void | Promise<void>;
}

export function ApprovalNotificationBanner({
  currentUser,
  dismissing = false,
  onDismiss,
}: ApprovalNotificationBannerProps) {
  if (!shouldShowApprovalNotification(currentUser) || !currentUser) {
    return null;
  }

  const content = buildApprovalNotificationContent({
    loginIdentifier: currentUser.loginIdentifier,
    fullName: currentUser.fullName,
    email: currentUser.email,
  });

  return (
    <section
      role="status"
      aria-live="polite"
      aria-label="Account-Freischaltung Benachrichtigung"
      data-testid="approval-notification-banner"
      className="mx-auto mb-6 max-w-5xl px-4 sm:px-6 lg:px-8"
    >
      <div className="relative overflow-hidden rounded-2xl border border-emerald-400/60 bg-gradient-to-br from-emerald-950/95 via-[#0F2938] to-[#0B192E] p-4 sm:p-5 text-white shadow-[0_14px_38px_rgba(16,185,129,0.22)]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-emerald-400 via-[#FBBF24] to-emerald-400"
        />

        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-start gap-3.5 min-w-0 flex-1">
            <div className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-emerald-400/50 bg-emerald-500/20 text-[#FBBF24] shadow-inner">
              <Bell className="h-5 w-5" aria-hidden="true" />
            </div>

            <div className="min-w-0 flex-1 space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-md border border-emerald-400/45 bg-emerald-500/20 px-2.5 py-0.5 text-[11px] font-extrabold tracking-wide text-emerald-200">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-300" aria-hidden="true" />
                  <span>{content.badgeLabel}</span>
                </span>
                <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#FBBF24]">
                  <Sparkles className="h-3 w-3" aria-hidden="true" />
                  <span>GoGermany · Prof. Khalid</span>
                </span>
              </div>

              <p
                data-testid="approval-notification-de"
                className="text-xs sm:text-sm font-medium leading-relaxed text-slate-100"
              >
                {content.message.de}
              </p>

              <p
                dir="rtl"
                data-testid="approval-notification-ar"
                className="border-t border-white/10 pt-2 text-right text-xs sm:text-sm font-semibold leading-relaxed text-[#FDE68A]"
              >
                {content.message.ar}
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center justify-end lg:pl-4">
            <button
              type="button"
              disabled={dismissing}
              data-testid="dismiss-approval-notification-btn"
              onClick={() => void onDismiss()}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-emerald-300/60 bg-emerald-500 px-4 py-2.5 text-xs sm:text-sm font-extrabold text-[#062016] shadow-md transition-colors hover:bg-emerald-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FBBF24] disabled:cursor-not-allowed disabled:opacity-60 whitespace-nowrap"
            >
              <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{dismissing ? 'Wird gespeichert...' : content.dismissLabel}</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
