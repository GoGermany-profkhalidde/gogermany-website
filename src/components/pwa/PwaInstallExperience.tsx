import {
  CheckCircle2,
  Download,
  MoreVertical,
  PlusSquare,
  Share,
  Smartphone,
  X,
} from 'lucide-react';
import { useEffect } from 'react';
import { usePwaInstall } from '../../hooks/usePwaInstall';
import {
  INSTALL_GUIDE_COPY,
  type InstallGuideStep,
  type InstallGuideTab,
} from '../../utils/pwaInstallLogic';

function StepVisualIcon({ kind }: { kind: InstallGuideStep['iconKind'] }) {
  if (kind === 'more-vertical') {
    return (
      <span
        aria-hidden="true"
        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#FBBF24]/40 bg-[#0B1426] text-[#FBBF24] shadow-sm"
      >
        <MoreVertical className="h-5 w-5" />
      </span>
    );
  }
  if (kind === 'share-ios') {
    return (
      <span
        aria-hidden="true"
        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-sky-400/40 bg-[#0B1426] text-sky-300 shadow-sm"
      >
        <Share className="h-5 w-5" />
      </span>
    );
  }
  return (
    <span
      aria-hidden="true"
      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-emerald-400/40 bg-[#0B1426] text-emerald-300 shadow-sm"
    >
      <PlusSquare className="h-5 w-5" />
    </span>
  );
}

export function PwaInstallExperience() {
  const {
    canShowInstallUi,
    showFloatingBar,
    hasNativePrompt,
    guideModalOpen,
    guideTab,
    setGuideTab,
    triggerInstall,
    closeGuideModal,
    dismissFloatingBar,
  } = usePwaInstall();

  // Keep FloatingWhatsAppButton, PrivacyConsentNotice & Footer cleanly above the mobile floating bar
  useEffect(() => {
    if (typeof document === 'undefined') return;
    if (showFloatingBar) {
      document.documentElement.style.setProperty('--gg-install-bar-offset', '4.75rem');
    } else {
      document.documentElement.style.setProperty('--gg-install-bar-offset', '0px');
    }
    return () => {
      document.documentElement.style.setProperty('--gg-install-bar-offset', '0px');
    };
  }, [showFloatingBar]);

  // Allow closing modal via Escape key
  useEffect(() => {
    if (!guideModalOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeGuideModal();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [guideModalOpen, closeGuideModal]);

  if (!canShowInstallUi && !guideModalOpen) {
    return null;
  }

  const activeCopy = INSTALL_GUIDE_COPY[guideTab];

  return (
    <>
      {/* 1. Schwebende Smartphone-Installationsleiste unten (automatisch versteckt im Standalone-Modus) */}
      {showFloatingBar && (
        <aside
          aria-label="GoGermany als Smartphone-App installieren"
          data-testid="pwa-mobile-floating-bar"
          className="md:hidden fixed inset-x-0 bottom-0 z-40 border-t border-[#FBBF24]/35 bg-[#0B1426]/95 px-3 pt-2.5 text-white shadow-[0_-10px_28px_rgba(11,20,38,0.5)] backdrop-blur-md"
          style={{
            paddingBottom: 'max(0.65rem, env(safe-area-inset-bottom, 0px))',
          }}
        >
          <div className="mx-auto flex max-w-lg items-center gap-2.5">
            <img
              src="/pwa-192x192.png"
              alt="GoGermany App-Symbol"
              className="h-10 w-10 shrink-0 rounded-xl object-cover ring-1 ring-[#FBBF24]/60 shadow-sm"
            />
            <div className="min-w-0 flex-1 text-left">
              <p className="truncate text-xs font-extrabold tracking-tight text-white">
                📱 App installieren
              </p>
              <p className="truncate text-[11px] font-semibold text-[#FDE68A]">
                <bdi dir="rtl">تثبيت تطبيق GoGermany</bdi>
              </p>
            </div>
            <button
              type="button"
              data-testid="pwa-floating-install-btn"
              onClick={() => void triggerInstall()}
              className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-xl bg-[#FBBF24] px-3.5 text-xs font-extrabold text-[#0B1426] shadow-sm transition-colors hover:bg-[#F59E0B] active:scale-[0.98] cursor-pointer"
            >
              <Download className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Installieren</span>
            </button>
            <button
              type="button"
              data-testid="pwa-floating-dismiss-btn"
              onClick={dismissFloatingBar}
              aria-label="Installationsleiste ausblenden"
              title="Später erinnern"
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-slate-300 transition-colors hover:bg-white/15 hover:text-white cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </aside>
      )}

      {/* 2. Zweisprachiges Info-Fenster (DE & AR) mit visueller 2-Schritte-Anleitung */}
      {guideModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="pwa-install-modal-title"
          data-testid="pwa-install-guide-modal"
          className="fixed inset-0 z-50 flex items-end justify-center bg-[#060C18]/75 p-0 backdrop-blur-sm sm:items-center sm:p-4"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              closeGuideModal();
            }
          }}
        >
          <div
            className="w-full max-w-lg overflow-hidden rounded-t-3xl border border-slate-200 bg-white text-slate-900 shadow-2xl sm:rounded-2xl max-h-[92dvh] flex flex-col"
            style={{
              paddingBottom: 'env(safe-area-inset-bottom, 0px)',
            }}
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-[#0B1426] via-[#132240] to-[#162647] px-5 py-4 text-white">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <img
                    src="/pwa-192x192.png"
                    alt="GoGermany Logo"
                    className="h-12 w-12 shrink-0 rounded-2xl object-cover ring-2 ring-[#FBBF24] shadow-md"
                  />
                  <div className="min-w-0">
                    <h2
                      id="pwa-install-modal-title"
                      className="text-base font-extrabold leading-snug text-white"
                    >
                      📱 GoGermany als Smartphone-App installieren
                    </h2>
                    <p
                      dir="rtl"
                      className="mt-0.5 text-right text-xs font-semibold text-[#FDE68A]"
                    >
                      تثبيت منصة GoGermany كتطبيق على هاتفك في خطوتين
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  data-testid="pwa-guide-close-x-btn"
                  onClick={closeGuideModal}
                  aria-label="Fenster schließen"
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white/10 text-slate-200 transition-colors hover:bg-white/20 hover:text-white cursor-pointer"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Body */}
            <div className="overflow-y-auto px-5 py-4 space-y-4">
              {/* Direkter Installations-Button falls Browser-Prompt inzwischen bereitsteht */}
              {hasNativePrompt && (
                <button
                  type="button"
                  data-testid="pwa-modal-direct-install-btn"
                  onClick={() => void triggerInstall()}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#C81E1E] px-4 py-3 text-sm font-extrabold text-white shadow-md transition-colors hover:bg-[#A81818] cursor-pointer"
                >
                  <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Jetzt direkt installieren · تثبيت مباشر الآن</span>
                </button>
              )}

              {/* Geräte-Tabs: Android (Chrome) & iPhone (Safari) */}
              <div
                role="tablist"
                aria-label="Gerät auswählen"
                className="grid grid-cols-2 gap-2 rounded-xl bg-slate-100 p-1"
              >
                {(['android', 'ios'] as InstallGuideTab[]).map((tab) => {
                  const selected = guideTab === tab;
                  const copy = INSTALL_GUIDE_COPY[tab];
                  return (
                    <button
                      key={tab}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      data-testid={`pwa-guide-tab-${tab}`}
                      onClick={() => setGuideTab(tab)}
                      className={
                        selected
                          ? 'rounded-lg bg-[#0F1B33] px-3 py-2 text-center shadow-sm transition-all cursor-pointer'
                          : 'rounded-lg px-3 py-2 text-center text-slate-600 transition-all hover:bg-white/70 hover:text-slate-900 cursor-pointer'
                      }
                    >
                      <span
                        className={
                          selected
                            ? 'block text-xs font-extrabold text-white'
                            : 'block text-xs font-bold text-slate-700'
                        }
                      >
                        {copy.tabLabelDe}
                      </span>
                      <span
                        dir="rtl"
                        className={
                          selected
                            ? 'block text-[11px] font-semibold text-[#FDE68A]'
                            : 'block text-[11px] font-medium text-slate-500'
                        }
                      >
                        {copy.tabLabelAr}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Kurz-Zusammenfassung DE & AR */}
              <div
                data-testid="pwa-guide-summary"
                className="rounded-xl border border-amber-200 bg-amber-50/85 px-3.5 py-3 space-y-1.5"
              >
                <p className="text-xs font-bold leading-relaxed text-[#0F1B33]">
                  {activeCopy.summaryDe}
                </p>
                <p
                  dir="rtl"
                  className="text-right text-xs font-bold leading-relaxed text-[#92400E]"
                >
                  {activeCopy.summaryAr}
                </p>
              </div>

              {/* Visuelle 2-Schritte-Karten */}
              <ol className="space-y-3" data-testid="pwa-guide-steps-list">
                {activeCopy.steps.map((step) => (
                  <li
                    key={`${guideTab}-step-${step.stepNumber}`}
                    className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-slate-50/80 p-3.5"
                  >
                    <StepVisualIcon kind={step.iconKind} />
                    <div className="min-w-0 flex-1 space-y-1.5">
                      <div className="flex items-center gap-2">
                        <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#C81E1E] text-[11px] font-extrabold text-white">
                          {step.stepNumber}
                        </span>
                        <h3 className="text-sm font-extrabold leading-snug text-[#0F1B33]">
                          {step.titleDe}
                        </h3>
                      </div>
                      <p className="text-xs leading-relaxed text-slate-600">{step.detailDe}</p>
                      <div
                        dir="rtl"
                        className="border-t border-slate-200/80 pt-1.5 text-right space-y-0.5"
                      >
                        <p className="text-xs font-bold text-[#162647]">{step.titleAr}</p>
                        <p className="text-[11px] leading-relaxed text-slate-600">
                          {step.detailAr}
                        </p>
                      </div>
                    </div>
                  </li>
                ))}
              </ol>

              {/* Vorteil-Hinweis */}
              <div className="flex items-start gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50/75 px-3.5 py-2.5 text-xs text-emerald-950">
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600"
                  aria-hidden="true"
                />
                <div className="space-y-1">
                  <p className="font-medium leading-relaxed">
                    Nach der Installation öffnet sich GoGermany direkt vom Startbildschirm im
                    Vollbild wie eine echte App — ohne Browser-Leiste.
                  </p>
                  <p dir="rtl" className="text-right font-semibold text-emerald-900">
                    بعد التثبيت، يُفتح تطبيق GoGermany مباشرة من الشاشة الرئيسية بملء الشاشة مثل
                    تطبيق هاتف حقيقي.
                  </p>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="border-t border-slate-200 bg-slate-50 px-5 py-3 flex items-center justify-between gap-3">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-slate-500">
                <Smartphone className="h-3.5 w-3.5 text-[#162647]" aria-hidden="true" />
                <span>GoGermany App (gogermany.eu)</span>
              </span>
              <button
                type="button"
                data-testid="pwa-guide-done-btn"
                onClick={closeGuideModal}
                className="rounded-xl bg-[#0F1B33] px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-[#1E325C] cursor-pointer"
              >
                Verstanden / حسناً
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
