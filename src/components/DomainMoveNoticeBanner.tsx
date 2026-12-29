import { X } from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  DOMAIN_MOVE_BANNER_EVENT,
  DOMAIN_MOVE_NOTICE_COPY,
  isDomainMoveBannerDismissed,
  persistDomainMoveBannerDismissed,
} from '../utils/domainMoveNoticeLogic';

interface DomainMoveNoticeBannerProps {
  className?: string;
}

export function DomainMoveNoticeBanner({ className = '' }: DomainMoveNoticeBannerProps) {
  const [dismissed, setDismissed] = useState<boolean>(() => isDomainMoveBannerDismissed());

  useEffect(() => {
    const syncDismissed = () => {
      if (isDomainMoveBannerDismissed()) {
        setDismissed(true);
      }
    };
    window.addEventListener(DOMAIN_MOVE_BANNER_EVENT, syncDismissed);
    window.addEventListener('storage', syncDismissed);
    return () => {
      window.removeEventListener(DOMAIN_MOVE_BANNER_EVENT, syncDismissed);
      window.removeEventListener('storage', syncDismissed);
    };
  }, []);

  if (dismissed) {
    return null;
  }

  const handleDismiss = () => {
    persistDomainMoveBannerDismissed();
    setDismissed(true);
    try {
      window.dispatchEvent(new Event(DOMAIN_MOVE_BANNER_EVENT));
    } catch {
      // Ignore event dispatch issues in restricted environments
    }
  };

  return (
    <div
      role="status"
      aria-live="polite"
      data-testid="domain-move-notice-banner"
      className={`print:hidden flex items-start justify-between gap-3 rounded-xl border border-[#EAB308]/45 bg-[#FFFBEB] px-3.5 py-2.5 text-[#0F2B5B] shadow-xs ${className}`.trim()}
    >
      <div className="min-w-0 flex-1 space-y-1">
        <p
          dir="ltr"
          lang="de"
          className="text-xs sm:text-[13px] font-medium leading-relaxed text-[#0F2B5B]"
        >
          {DOMAIN_MOVE_NOTICE_COPY.dePrefix}
          <strong className="font-bold text-[#0F2B5B] underline decoration-[#D4AF37] underline-offset-2">
            {DOMAIN_MOVE_NOTICE_COPY.domain}
          </strong>
          {DOMAIN_MOVE_NOTICE_COPY.deSuffix}
        </p>
        <p
          dir="rtl"
          lang="ar"
          className="text-xs sm:text-[13px] font-medium leading-relaxed text-slate-700"
        >
          {DOMAIN_MOVE_NOTICE_COPY.arPrefix}
          <strong dir="ltr" className="inline-block font-bold text-[#0F2B5B] underline decoration-[#D4AF37] underline-offset-2">
            {DOMAIN_MOVE_NOTICE_COPY.domain}
          </strong>
          {DOMAIN_MOVE_NOTICE_COPY.arSuffix}
        </p>
      </div>

      <button
        type="button"
        onClick={handleDismiss}
        data-testid="dismiss-domain-move-banner"
        aria-label="Hinweis schließen / إغلاق التنبيه"
        title="Schließen / إغلاق"
        className="mt-0.5 shrink-0 rounded-lg p-1 text-[#0F2B5B]/75 transition-colors hover:bg-[#D4AF37]/20 hover:text-[#0F2B5B] cursor-pointer"
      >
        <X className="h-4 w-4" aria-hidden="true" />
      </button>
    </div>
  );
}
