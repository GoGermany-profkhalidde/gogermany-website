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
      className="fixed gg-fixed-bottom-safe left-4 right-4 z-40 max-w-md rounded-xl border border-slate-200 bg-white/95 p-3.5 text-xs text-slate-700 shadow-lg backdrop-blur sm:left-6 sm:right-auto"
    >
      <div className="flex items-start gap-3">
        <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#162647]/10 text-[#162647]">
          <ShieldCheck className="h-4 w-4" aria-hidden="true" />
        </span>

        <div className="min-w-0 flex-1 space-y-2">
          <div className="flex items-start justify-between gap-2">
            <p className="font-bold text-[#162647]">
              Datenschutz &amp; anonyme Nutzungsstatistik (DSGVO)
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

          <p className="leading-relaxed text-slate-600">
            GoGermany erfasst ausschließlich datensparsame, anonyme Seitenaufrufe und Lernbereichs-Statistiken
            zur Verbesserung der Plattform — ohne Speicherung von IP-Adressen, Passwörtern, Tastatureingaben
            oder privaten Nachrichten.
            {consent === 'declined' && (
              <strong className="ml-1 text-[#C81E1E]">
                (Aktuell deaktiviert)
              </strong>
            )}
          </p>

          <div className="flex flex-wrap items-center gap-2 pt-0.5">
            <button
              type="button"
              data-testid="privacy-accept-btn"
              onClick={handleAccept}
              className="rounded-lg bg-[#162647] px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#1F3560]"
            >
              Verstanden &amp; zulassen
            </button>
            <button
              type="button"
              data-testid="privacy-decline-btn"
              onClick={handleDecline}
              className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100"
            >
              Analyse deaktivieren
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
}
