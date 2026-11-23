import {
  AlertCircle,
  CheckCircle2,
  Cloud,
  HardDrive,
  LogOut,
  RotateCcw,
  Save,
  ShieldCheck,
  X,
} from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import { useContact } from '../../context/ContactContext';
import type { ContactSettings } from '../../types/contact';
import {
  buildInstagramHref,
  buildMailtoHref,
  buildTelHref,
  buildWhatsAppHref,
  resolveTelegramHref,
  validateContactSettings,
} from '../../utils/contactConfig';

export function ContactAdminModal() {
  const {
    contact,
    syncSource,
    adminModalOpen,
    closeAdminModal,
    firebaseUser,
    isAuthorizedAdmin,
    signInAdminWithGoogle,
    signOutAdmin,
    saveContactLocally,
    saveContactToCloud,
    resetContactToDefaults,
  } = useContact();

  const [draft, setDraft] = useState<ContactSettings>(contact);
  const [busy, setBusy] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  useEffect(() => {
    if (adminModalOpen) {
      setDraft(contact);
      setStatusMessage(null);
    }
  }, [adminModalOpen, contact]);

  useEffect(() => {
    if (!adminModalOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeAdminModal();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [adminModalOpen, closeAdminModal]);

  if (!adminModalOpen) return null;

  const validation = validateContactSettings(draft);
  const telPreview = buildTelHref(draft.phone);
  const mailPreview = buildMailtoHref(draft.email);
  const waPreview = buildWhatsAppHref(draft.whatsapp);
  const tgPreview = resolveTelegramHref(draft.telegram);
  const igPreview = buildInstagramHref(draft.instagram);

  const handleFieldChange = (
    field: keyof Omit<ContactSettings, 'updatedAt'>,
    value: string
  ) => {
    setDraft((prev) => ({ ...prev, [field]: value }));
    setStatusMessage(null);
  };

  const handleSaveLocal = (e?: FormEvent) => {
    e?.preventDefault();
    const res = saveContactLocally(draft);
    if (!res.ok) {
      setStatusMessage({ type: 'error', text: res.error || 'Speichern fehlgeschlagen.' });
      return;
    }
    setStatusMessage({
      type: 'success',
      text: 'Kontaktdaten lokal im Browser gespeichert und sofort aktiv.',
    });
  };

  const handleSaveOnline = async () => {
    setBusy(true);
    setStatusMessage(null);
    try {
      const res = await saveContactToCloud(draft);
      if (!res.ok) {
        setStatusMessage({ type: 'error', text: res.error || 'Online-Speicherung fehlgeschlagen.' });
        return;
      }
      setStatusMessage({
        type: 'success',
        text: 'Kontaktdaten online in Firebase gespeichert — sofort sichtbar für alle Besucher.',
      });
    } finally {
      setBusy(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setBusy(true);
    setStatusMessage(null);
    try {
      const res = await signInAdminWithGoogle();
      if (!res.ok && res.error) {
        setStatusMessage({ type: 'error', text: res.error });
      }
    } finally {
      setBusy(false);
    }
  };

  const handleReset = async () => {
    setBusy(true);
    setStatusMessage(null);
    try {
      const res = await resetContactToDefaults(isAuthorizedAdmin);
      if (!res.ok && res.error) {
        setStatusMessage({ type: 'error', text: res.error });
      } else {
        setStatusMessage({
          type: 'success',
          text: 'Offizielle Standard-Kontaktdaten wurden wiederhergestellt.',
        });
      }
    } finally {
      setBusy(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#070E1C]/75 p-4 backdrop-blur-xs"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeAdminModal();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="contact-admin-title"
        data-testid="contact-admin-modal"
        className="flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white text-slate-900 shadow-2xl"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 bg-[#0B1426] px-6 py-5 text-white">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#FBBF24]">
              GOGERMANY · ADMIN-VERWALTUNG
            </p>
            <h2 id="contact-admin-title" className="mt-0.5 font-display text-xl font-bold">
              Kontaktdaten bearbeiten
            </h2>
            <p className="mt-1 text-xs text-slate-300">
              Ändere Telefon, E-Mail, WhatsApp, Telegram und Instagram direkt hier — ohne den Quellcode zu bearbeiten.
            </p>
          </div>
          <button
            type="button"
            onClick={closeAdminModal}
            aria-label="Fenster schließen"
            className="rounded-lg p-1.5 text-slate-300 transition-colors hover:bg-white/10 hover:text-white"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Scrollable Body */}
        <form
          onSubmit={handleSaveLocal}
          className="flex-1 overflow-y-auto px-6 py-5 space-y-5"
        >
          {/* Admin Online Auth Status Banner */}
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-2.5">
                <ShieldCheck
                  className={`mt-0.5 h-5 w-5 shrink-0 ${
                    isAuthorizedAdmin ? 'text-emerald-600' : 'text-[#162647]'
                  }`}
                  aria-hidden="true"
                />
                <div className="text-xs">
                  {isAuthorizedAdmin ? (
                    <>
                      <p className="font-bold text-slate-900">
                        Angemeldet als Administrator ({firebaseUser?.email})
                      </p>
                      <p className="text-slate-600">
                        Änderungen können online für alle Website-Besucher gespeichert werden.
                      </p>
                    </>
                  ) : (
                    <>
                      <p className="font-bold text-slate-900">
                        Online-Speicherung für alle Besucher (Firebase)
                      </p>
                      <p className="text-slate-600">
                        Melde dich als Prof. Khalid mit Google an, um Änderungen weltweit zu veröffentlichen, oder speichere lokal in diesem Browser.
                      </p>
                    </>
                  )}
                </div>
              </div>

              {isAuthorizedAdmin ? (
                <button
                  type="button"
                  onClick={() => void signOutAdmin()}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 whitespace-nowrap shrink-0"
                >
                  <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Abmelden</span>
                </button>
              ) : (
                <button
                  type="button"
                  disabled={busy}
                  onClick={() => void handleGoogleSignIn()}
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-bold text-[#162647] shadow-2xs transition-colors hover:border-[#162647] hover:bg-slate-50 disabled:opacity-60 whitespace-nowrap shrink-0"
                >
                  <span>Admin-Login (Google)</span>
                </button>
              )}
            </div>

            <div className="mt-2.5 flex items-center gap-2 text-[11px] font-medium text-slate-500">
              {syncSource === 'cloud' ? (
                <>
                  <Cloud className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                  <span>Aktive Quelle: Online-Datenbank (Firebase)</span>
                </>
              ) : syncSource === 'local' ? (
                <>
                  <HardDrive className="h-3.5 w-3.5 text-amber-600" aria-hidden="true" />
                  <span>Aktive Quelle: Lokal in diesem Browser gespeichert</span>
                </>
              ) : (
                <>
                  <CheckCircle2 className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                  <span>Aktive Quelle: Offizielle Standard-Kontaktdaten</span>
                </>
              )}
            </div>
          </div>

          {/* Feedback Alert */}
          {statusMessage && (
            <div
              role="status"
              data-testid="contact-admin-status"
              className={`flex items-start gap-2.5 rounded-xl border px-4 py-3 text-xs font-medium ${
                statusMessage.type === 'success'
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                  : 'border-red-200 bg-red-50 text-red-900'
              }`}
            >
              {statusMessage.type === 'success' ? (
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
              ) : (
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" aria-hidden="true" />
              )}
              <span>{statusMessage.text}</span>
            </div>
          )}

          {/* Editable Contact Fields */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {/* Name */}
            <div className="sm:col-span-2">
              <label htmlFor="admin-contact-name" className="block text-xs font-bold text-slate-700">
                Name / Ansprechpartner
              </label>
              <input
                id="admin-contact-name"
                type="text"
                value={draft.name}
                onChange={(e) => handleFieldChange('name', e.target.value)}
                maxLength={100}
                className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-[#162647] focus:outline-none"
              />
              {validation.errors.name && (
                <p className="mt-1 text-xs text-red-600">{validation.errors.name}</p>
              )}
            </div>

            {/* Telefon */}
            <div>
              <label htmlFor="admin-contact-phone" className="block text-xs font-bold text-slate-700">
                Telefonnummer
              </label>
              <input
                id="admin-contact-phone"
                type="tel"
                dir="ltr"
                value={draft.phone}
                onChange={(e) => handleFieldChange('phone', e.target.value)}
                maxLength={32}
                placeholder="+212607949632"
                className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 font-mono text-sm text-slate-900 focus:border-[#162647] focus:outline-none"
              />
              {validation.errors.phone ? (
                <p className="mt-1 text-xs text-red-600">{validation.errors.phone}</p>
              ) : (
                telPreview && (
                  <p className="mt-1 font-mono text-[11px] text-slate-500">
                    Link: {telPreview}
                  </p>
                )
              )}
            </div>

            {/* WhatsApp */}
            <div>
              <label htmlFor="admin-contact-whatsapp" className="block text-xs font-bold text-slate-700">
                WhatsApp-Nummer
              </label>
              <input
                id="admin-contact-whatsapp"
                type="tel"
                dir="ltr"
                value={draft.whatsapp}
                onChange={(e) => handleFieldChange('whatsapp', e.target.value)}
                maxLength={32}
                placeholder="+212607949632"
                className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 font-mono text-sm text-slate-900 focus:border-[#162647] focus:outline-none"
              />
              {validation.errors.whatsapp ? (
                <p className="mt-1 text-xs text-red-600">{validation.errors.whatsapp}</p>
              ) : (
                waPreview && (
                  <p className="mt-1 font-mono text-[11px] text-emerald-700 break-all">
                    Link: {waPreview}
                  </p>
                )
              )}
            </div>

            {/* E-Mail */}
            <div className="sm:col-span-2">
              <label htmlFor="admin-contact-email" className="block text-xs font-bold text-slate-700">
                E-Mail-Adresse
              </label>
              <input
                id="admin-contact-email"
                type="email"
                dir="ltr"
                value={draft.email}
                onChange={(e) => handleFieldChange('email', e.target.value)}
                maxLength={254}
                placeholder="prof.khalid.de@gmail.com"
                className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 font-mono text-sm text-slate-900 focus:border-[#162647] focus:outline-none"
              />
              {validation.errors.email ? (
                <p className="mt-1 text-xs text-red-600">{validation.errors.email}</p>
              ) : (
                mailPreview && (
                  <p className="mt-1 font-mono text-[11px] text-slate-500 break-all">
                    Link: {mailPreview}
                  </p>
                )
              )}
            </div>

            {/* Telegram */}
            <div>
              <label htmlFor="admin-contact-telegram" className="block text-xs font-bold text-slate-700">
                Telegram (Name, @Benutzername oder t.me-Link)
              </label>
              <input
                id="admin-contact-telegram"
                type="text"
                dir="ltr"
                value={draft.telegram}
                onChange={(e) => handleFieldChange('telegram', e.target.value)}
                maxLength={120}
                placeholder="@benutzername oder https://t.me/..."
                className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-[#162647] focus:outline-none"
              />
              {validation.errors.telegram ? (
                <p className="mt-1 text-xs text-red-600">{validation.errors.telegram}</p>
              ) : tgPreview ? (
                <p
                  data-testid="admin-telegram-link-preview"
                  className="mt-1 font-mono text-[11px] text-sky-700 break-all"
                >
                  Direktlink: {tgPreview}
                </p>
              ) : (
                <p
                  data-testid="admin-telegram-link-preview"
                  className="mt-1 text-[11px] text-amber-700"
                >
                  Anzeigename erkannt (kein automatischer t.me-Link). Gib ein @Handle oder https://t.me/… ein, um einen Direktlink zu aktivieren.
                </p>
              )}
            </div>

            {/* Instagram */}
            <div>
              <label htmlFor="admin-contact-instagram" className="block text-xs font-bold text-slate-700">
                Instagram-Benutzername oder Profil-Link
              </label>
              <input
                id="admin-contact-instagram"
                type="text"
                dir="ltr"
                value={draft.instagram}
                onChange={(e) => handleFieldChange('instagram', e.target.value)}
                maxLength={120}
                placeholder="gogermany2"
                className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-[#162647] focus:outline-none"
              />
              {validation.errors.instagram ? (
                <p className="mt-1 text-xs text-red-600">{validation.errors.instagram}</p>
              ) : (
                igPreview && (
                  <p className="mt-1 font-mono text-[11px] text-pink-700 break-all">
                    Link: {igPreview}
                  </p>
                )
              )}
            </div>
          </div>

          {/* Action Buttons Footer */}
          <div className="flex flex-col-reverse gap-2.5 border-t border-slate-200 pt-4 sm:flex-row sm:items-center sm:justify-between">
            <button
              type="button"
              disabled={busy}
              onClick={() => void handleReset()}
              data-testid="contact-admin-reset-btn"
              className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-300 px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 disabled:opacity-60"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Standarddaten wiederherstellen</span>
            </button>

            <div className="flex flex-wrap items-center justify-end gap-2">
              <button
                type="submit"
                disabled={busy || !validation.valid}
                data-testid="contact-admin-save-local-btn"
                className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#162647] bg-white px-4 py-2 text-xs font-bold text-[#162647] transition-colors hover:bg-slate-50 disabled:opacity-50"
              >
                <Save className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Lokal speichern</span>
              </button>

              {isAuthorizedAdmin && (
                <button
                  type="button"
                  disabled={busy || !validation.valid}
                  onClick={() => void handleSaveOnline()}
                  data-testid="contact-admin-save-cloud-btn"
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#C81E1E] px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-[#A81818] disabled:opacity-50"
                >
                  <Cloud className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Online für alle speichern</span>
                </button>
              )}
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
