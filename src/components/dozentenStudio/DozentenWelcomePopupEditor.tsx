import {
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Eye,
  MessageSquareHeart,
  RotateCcw,
  Save,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  DEFAULT_WELCOME_POPUP_CONFIG,
  fetchWelcomePopupConfig,
  loadCachedWelcomePopupConfig,
  saveWelcomePopupConfig,
  type WelcomePopupConfig,
} from '../../utils/welcomePopupService';
import { FirstLoginWelcomeModal } from '../FirstLoginWelcomeModal';

interface DozentenWelcomePopupEditorProps {
  authorized: boolean;
}

export function DozentenWelcomePopupEditor({ authorized }: DozentenWelcomePopupEditorProps) {
  const [expanded, setExpanded] = useState(false);
  const [form, setForm] = useState<WelcomePopupConfig>(() => loadCachedWelcomePopupConfig());
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);
  const [previewMode, setPreviewMode] = useState<'active' | 'pending' | null>(null);

  useEffect(() => {
    if (!authorized) return;
    let active = true;
    void fetchWelcomePopupConfig(true).then((loaded) => {
      if (active) setForm(loaded);
    });
    return () => {
      active = false;
    };
  }, [authorized]);

  if (!authorized) return null;

  const updateField = <K extends keyof WelcomePopupConfig>(key: K, value: WelcomePopupConfig[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (notice) setNotice(null);
  };

  const handleSave = async (overrideConfig?: WelcomePopupConfig) => {
    setSaving(true);
    setNotice(null);
    try {
      const { config, savedToCloud } = await saveWelcomePopupConfig(overrideConfig ?? form);
      setForm(config);
      setNotice({
        type: 'ok',
        text: savedToCloud
          ? 'Willkommens-Nachricht gespeichert und sofort für neue Schüler aktiv.'
          : 'Willkommens-Nachricht lokal gespeichert (Cloud pausiert).',
      });
    } catch (err) {
      setNotice({
        type: 'err',
        text:
          err instanceof Error
            ? err.message
            : 'Die Willkommens-Nachricht konnte nicht gespeichert werden.',
      });
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      <section
        data-testid="dozenten-welcome-popup-card"
        aria-label="Willkommens-Nachricht für neue Schüler bearbeiten"
        className="print:hidden mb-5 rounded-xl border border-slate-200 bg-white px-4 py-3.5 shadow-xs"
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-2.5 min-w-0">
            <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#0F1B33] text-[#FBBF24]">
              <MessageSquareHeart className="h-4 w-4" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <h2 className="text-xs sm:text-sm font-extrabold text-[#0F1B33]">
                Willkommens-Nachricht für neue Schüler bearbeiten
              </h2>
              <p className="text-[11px] sm:text-xs text-slate-600">
                Begrüßungs-Pop-up nach dem ersten Schüler-Login (DE/AR &amp; WhatsApp-Nummer).
                Platzhalter <code className="font-mono font-bold text-[#0F1B33]">[Name]</code> wird
                automatisch ersetzt.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              data-testid="dozenten-welcome-preview-active-btn"
              onClick={() => setPreviewMode('active')}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 px-2.5 py-1.5 text-xs font-bold text-slate-700 transition-colors whitespace-nowrap cursor-pointer"
            >
              <Eye className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
              <span>Vorschau: Aktiv</span>
            </button>
            <button
              type="button"
              data-testid="dozenten-welcome-preview-pending-btn"
              onClick={() => setPreviewMode('pending')}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 px-2.5 py-1.5 text-xs font-bold text-slate-700 transition-colors whitespace-nowrap cursor-pointer"
            >
              <Eye className="h-3.5 w-3.5 text-amber-600" aria-hidden="true" />
              <span>Vorschau: Wartend</span>
            </button>
            <button
              type="button"
              data-testid="dozenten-welcome-popup-toggle-btn"
              aria-expanded={expanded}
              onClick={() => setExpanded((prev) => !prev)}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F1B33] hover:bg-[#192B4D] px-3 py-1.5 text-xs font-extrabold text-white transition-colors whitespace-nowrap cursor-pointer"
            >
              <span>{expanded ? 'Zuklappen' : 'Bearbeiten'}</span>
              {expanded ? (
                <ChevronUp className="h-3.5 w-3.5 text-[#FBBF24]" aria-hidden="true" />
              ) : (
                <ChevronDown className="h-3.5 w-3.5 text-[#FBBF24]" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {expanded && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              void handleSave();
            }}
            className="mt-4 pt-4 border-t border-slate-200 space-y-4"
          >
            {/* WhatsApp Number */}
            <div className="max-w-sm">
              <label
                htmlFor="welcome-popup-whatsapp"
                className="block text-xs font-bold text-slate-700 mb-1"
              >
                WhatsApp-Nummer für Freischaltungs-Anfragen
              </label>
              <input
                id="welcome-popup-whatsapp"
                data-testid="dozenten-welcome-popup-whatsapp-input"
                type="text"
                value={form.whatsappNumber}
                onChange={(e) => updateField('whatsappNumber', e.target.value)}
                maxLength={32}
                placeholder="+212607949632"
                className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-xs sm:text-sm text-slate-900 focus:border-[#0F1B33] focus:bg-white focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
              {/* Active student messages */}
              <div className="rounded-xl border border-emerald-200 bg-emerald-50/40 p-3.5 space-y-2.5">
                <p className="text-xs font-extrabold text-emerald-900">
                  1. Bereits freigeschaltete Schüler (Aktiv)
                </p>
                <div>
                  <label
                    htmlFor="welcome-popup-active-de"
                    className="block text-[11px] font-bold text-slate-700 mb-1"
                  >
                    Titel Deutsch (mit [Name])
                  </label>
                  <input
                    id="welcome-popup-active-de"
                    type="text"
                    value={form.activeTitleDe}
                    onChange={(e) => updateField('activeTitleDe', e.target.value)}
                    maxLength={200}
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs text-slate-900 focus:border-[#0F1B33] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="welcome-popup-active-ar"
                    className="block text-[11px] font-bold text-slate-700 mb-1"
                  >
                    Titel Arabisch (mit [Name])
                  </label>
                  <input
                    id="welcome-popup-active-ar"
                    dir="rtl"
                    type="text"
                    value={form.activeTitleAr}
                    onChange={(e) => updateField('activeTitleAr', e.target.value)}
                    maxLength={200}
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs text-slate-900 focus:border-[#0F1B33] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="welcome-popup-step-1"
                    className="block text-[11px] font-bold text-slate-700 mb-1"
                  >
                    3-Schritte-Startplan · Schritt 1
                  </label>
                  <input
                    id="welcome-popup-step-1"
                    type="text"
                    value={form.activeStep1}
                    onChange={(e) => updateField('activeStep1', e.target.value)}
                    maxLength={260}
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs text-slate-900 focus:border-[#0F1B33] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="welcome-popup-step-2"
                    className="block text-[11px] font-bold text-slate-700 mb-1"
                  >
                    3-Schritte-Startplan · Schritt 2
                  </label>
                  <input
                    id="welcome-popup-step-2"
                    type="text"
                    value={form.activeStep2}
                    onChange={(e) => updateField('activeStep2', e.target.value)}
                    maxLength={260}
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs text-slate-900 focus:border-[#0F1B33] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="welcome-popup-step-3"
                    className="block text-[11px] font-bold text-slate-700 mb-1"
                  >
                    3-Schritte-Startplan · Schritt 3
                  </label>
                  <input
                    id="welcome-popup-step-3"
                    type="text"
                    value={form.activeStep3}
                    onChange={(e) => updateField('activeStep3', e.target.value)}
                    maxLength={260}
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs text-slate-900 focus:border-[#0F1B33] focus:outline-none"
                  />
                </div>
              </div>

              {/* Pending student messages */}
              <div className="rounded-xl border border-amber-200 bg-amber-50/40 p-3.5 space-y-2.5">
                <p className="text-xs font-extrabold text-amber-900">
                  2. Neu registrierte Schüler (Status „Wartend“)
                </p>
                <div>
                  <label
                    htmlFor="welcome-popup-pending-de"
                    className="block text-[11px] font-bold text-slate-700 mb-1"
                  >
                    Titel Deutsch (mit [Name])
                  </label>
                  <input
                    id="welcome-popup-pending-de"
                    type="text"
                    value={form.pendingTitleDe}
                    onChange={(e) => updateField('pendingTitleDe', e.target.value)}
                    maxLength={200}
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs text-slate-900 focus:border-[#0F1B33] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="welcome-popup-pending-ar"
                    className="block text-[11px] font-bold text-slate-700 mb-1"
                  >
                    Titel Arabisch (mit [Name])
                  </label>
                  <input
                    id="welcome-popup-pending-ar"
                    dir="rtl"
                    type="text"
                    value={form.pendingTitleAr}
                    onChange={(e) => updateField('pendingTitleAr', e.target.value)}
                    maxLength={200}
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs text-slate-900 focus:border-[#0F1B33] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="welcome-popup-pending-notice"
                    className="block text-[11px] font-bold text-slate-700 mb-1"
                  >
                    Hinweistext (Test-Übungen &amp; Freischaltung)
                  </label>
                  <textarea
                    id="welcome-popup-pending-notice"
                    rows={4}
                    value={form.pendingNoticeDe}
                    onChange={(e) => updateField('pendingNoticeDe', e.target.value)}
                    maxLength={500}
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 focus:border-[#0F1B33] focus:outline-none"
                  />
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
              <button
                type="button"
                disabled={saving}
                onClick={() => void handleSave(DEFAULT_WELCOME_POPUP_CONFIG)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 disabled:opacity-50 px-3 py-2 text-xs font-bold text-slate-700 transition-colors cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Auf Standard zurücksetzen</span>
              </button>

              <button
                type="submit"
                data-testid="dozenten-welcome-popup-save-btn"
                disabled={saving}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F1B33] hover:bg-[#192B4D] disabled:opacity-50 px-4 py-2 text-xs font-extrabold text-white transition-colors cursor-pointer"
              >
                <Save className="h-3.5 w-3.5 text-[#FBBF24]" aria-hidden="true" />
                <span>{saving ? 'Speichert…' : 'Änderungen speichern'}</span>
              </button>
            </div>
          </form>
        )}

        {notice && (
          <div
            role="status"
            data-testid="dozenten-welcome-popup-notice"
            className={`mt-2.5 flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold ${
              notice.type === 'ok'
                ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                : 'bg-rose-50 text-rose-800 border border-rose-200'
            }`}
          >
            {notice.type === 'ok' && (
              <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            )}
            <span>{notice.text}</span>
          </div>
        )}
      </section>

      <FirstLoginWelcomeModal
        open={previewMode !== null}
        isPreview={true}
        user={
          previewMode
            ? {
                fullName: 'Youssef',
                email: 'youssef@example.com',
                status: previewMode,
              }
            : null
        }
        config={form}
        onClose={() => setPreviewMode(null)}
        onStartActive={() => setPreviewMode(null)}
        onTryFreeExercises={() => setPreviewMode(null)}
      />
    </>
  );
}
