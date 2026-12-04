import { ShieldCheck, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  getAnalyticsConsent,
  setAnalyticsConsent,
  type AnalyticsConsentState,
} from '../utils/liveMonitoringClient';

interface PrivacyConsentNoticeProps {
  forceOpen?: boolean;
  onCloseForceOpen?: () => void;
}

export function PrivacyConsentNotice({
  forceOpen = false,
  onCloseForceOpen,
}: PrivacyConsentNoticeProps) {
  const [consent, setConsent] = useState<AnalyticsConsentState>(() => getAnalyticsConsent());
  const [dismissedForSession, setDismissedForSession] = useState(false);

  useEffect(() => {
    const sync = () => setConsent(getAnalyticsConsent());
    window.addEventListener('gogermany:analytics-consent-changed', sync);
    return () => window.removeEventListener('gogermany:analytics-consent-changed', sync);
  }, []);

  const visible = forceOpen || (consent === 'unset' && !dismissedForSession);
  if (!visible) return null;

  const handleAccept = () => {
    setAnalyticsConsent('accepted');
    setConsent('accepted');
    setDismissedForSession(true);
    onCloseForceOpen?.();
  };

  const handleDecline = () => {
    setAnalyticsConsent('declined');
    setConsent('declined');
    setDismissedForSession(true);
    onCloseForceOpen?.();
  };

  const handleDismiss = () => {
    setDismissedForSession(true);
    onCloseForceOpen?.();
  };

  return (
    <aside
      aria-label="Datenschutz- und Analysehinweis"
      data-testid="privacy-consent-notice"
      className="fixed bottom-[74px] lg:bottom-5 left-3 right-16 z-40 max-w-sm rounded-xl border border-slate-200 bg-white/95 p-2.5 sm:p-3 text-xs text-slate-700 shadow-lg backdrop-blur lg:left-auto lg:right-[148px]"
    >
      <div className="flex items-start gap-2.5">
        <span className="mt-0.5 hidden sm:flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#162647]/10 text-[#162647]">
          <ShieldCheck className="h-4 w-4" aria-hidden="true" />
        </span>

        <div className="min-w-0 flex-1 space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <p className="font-bold text-[#162647] truncate">
              Datenschutz (DSGVO)
            </p>
            <button
              type="button"
              onClick={handleDismiss}
              aria-label="Datenschutzhinweis schließen"
              className="rounded p-1 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          <p className="leading-snug text-slate-600 text-[11px] sm:text-xs">
            Anonyme Nutzungsstatistik ohne IP- oder Passwortspeicherung.
            {consent === 'declined' && (
              <strong className="ml-1 text-[#C81E1E]">
                (Deaktiviert)
              </strong>
            )}
          </p>

          <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
            <button
              type="button"
              data-testid="privacy-accept-btn"
              onClick={handleAccept}
              className="rounded-lg bg-[#0F1B33] px-2.5 py-1.5 text-[11px] font-bold text-white transition-colors hover:bg-[#162647] cursor-pointer"
            >
              Zulassen
            </button>
            <button
              type="button"
              data-testid="privacy-decline-btn"
              onClick={handleDecline}
              className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-[11px] font-semibold text-slate-700 transition-colors hover:bg-slate-100 cursor-pointer"
            >
              Ablehnen
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
}
