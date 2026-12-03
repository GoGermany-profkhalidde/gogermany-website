import {
  Award,
  CheckCircle2,
  ExternalLink,
  FileText,
  MapPin,
  MessageCircle,
  Pencil,
  Plus,
  Sparkles,
  Star,
  Trash2,
  X,
} from 'lucide-react';
import { useState } from 'react';
import type {
  AusbildungSector,
  ExclusiveOfferItem,
  ExclusiveOfferProgramType,
  SavedFavoriteItem,
} from '../../types/ausbildungMarokko';
import type { CareerPresetId } from '../../types/careerStudio';
import {
  buildWhatsAppShareUrl,
  validateExclusiveOfferDraft,
} from '../../utils/ausbildungMarokkoLogic';
import { generateExclusiveOfferId } from '../../utils/ausbildungMarokkoStorage';

interface ExclusiveBoardPillarProps {
  offers: ExclusiveOfferItem[];
  isAdmin: boolean;
  isLoading: boolean;
  favoriteKeys: Set<string>;
  onToggleFavorite: (item: Omit<SavedFavoriteItem, 'status' | 'savedAtIso'>) => void;
  onSaveOffer: (offer: ExclusiveOfferItem, isNew: boolean) => Promise<void>;
  onDeleteOffer: (offerId: string) => Promise<void>;
  onLaunchStudio: (params: {
    profession: string;
    employer?: string;
    presetId: CareerPresetId;
  }) => void;
}

interface OfferFormState {
  id: string | null;
  title: string;
  titleAr: string;
  employer: string;
  location: string;
  sector: Exclude<AusbildungSector, 'all'>;
  minLevel: ExclusiveOfferItem['minLevel'];
  salaryInfo: string;
  programType: ExclusiveOfferProgramType;
  benefitsText: string;
  summaryDe: string;
  summaryAr: string;
  applyUrl: string;
  professionForStudio: string;
  isTopRecommendation: boolean;
}

const EMPTY_FORM: OfferFormState = {
  id: null,
  title: '',
  titleAr: '',
  employer: '',
  location: '',
  sector: 'pflege',
  minLevel: 'B1',
  salaryInfo: '1.300 € – 1.450 € brutto/Monat',
  programType: 'Direktpartner',
  benefitsText: 'Online-Interview, Visum-Unterstützung, Hilfe bei der Wohnungssuche',
  summaryDe: '',
  summaryAr: '',
  applyUrl: 'https://',
  professionForStudio: 'Pflegefachmann / Pflegefachfrau',
  isTopRecommendation: false,
};

function sectorToPreset(sector: Exclude<AusbildungSector, 'all'>): CareerPresetId {
  if (sector === 'pflege') return 'pflege';
  if (sector === 'hotel_gastro') return 'hotellerie';
  if (sector === 'handwerk_technik') return 'technik';
  return 'fachkraft';
}

export function ExclusiveBoardPillar({
  offers,
  isAdmin,
  isLoading,
  favoriteKeys,
  onToggleFavorite,
  onSaveOffer,
  onDeleteOffer,
  onLaunchStudio,
}: ExclusiveBoardPillarProps) {
  const [formOpen, setFormOpen] = useState(false);
  const [formState, setFormState] = useState<OfferFormState>(EMPTY_FORM);
  const [formError, setFormError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const openCreateForm = () => {
    setFormState(EMPTY_FORM);
    setFormError(null);
    setFormOpen(true);
  };

  const openEditForm = (offer: ExclusiveOfferItem) => {
    setFormState({
      id: offer.id,
      title: offer.title,
      titleAr: offer.titleAr,
      employer: offer.employer,
      location: offer.location,
      sector: offer.sector,
      minLevel: offer.minLevel,
      salaryInfo: offer.salaryInfo,
      programType: offer.programType,
      benefitsText: offer.benefits.join(', '),
      summaryDe: offer.summaryDe,
      summaryAr: offer.summaryAr,
      applyUrl: offer.applyUrl,
      professionForStudio: offer.professionForStudio,
      isTopRecommendation: offer.isTopRecommendation,
    });
    setFormError(null);
    setFormOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateExclusiveOfferDraft({
      title: formState.title,
      employer: formState.employer,
      location: formState.location,
      applyUrl: formState.applyUrl,
      summaryDe: formState.summaryDe,
    });
    if (!validation.valid) {
      setFormError(validation.error || 'Bitte Eingaben prüfen.');
      return;
    }

    setSaving(true);
    setFormError(null);
    try {
      const isNew = !formState.id;
      const nowIso = new Date().toISOString();
      const offerToSave: ExclusiveOfferItem = {
        id: formState.id || generateExclusiveOfferId(),
        title: formState.title.trim(),
        titleAr: formState.titleAr.trim(),
        employer: formState.employer.trim(),
        location: formState.location.trim(),
        sector: formState.sector,
        minLevel: formState.minLevel,
        salaryInfo: formState.salaryInfo.trim(),
        programType: formState.programType,
        benefits: formState.benefitsText
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean)
          .slice(0, 8),
        summaryDe: formState.summaryDe.trim(),
        summaryAr: formState.summaryAr.trim(),
        applyUrl: formState.applyUrl.trim(),
        isTopRecommendation: formState.isTopRecommendation,
        published: true,
        professionForStudio:
          formState.professionForStudio.trim() || formState.title.trim(),
        studioPresetId: sectorToPreset(formState.sector),
        createdAtIso: nowIso,
        updatedAtIso: nowIso,
      };
      await onSaveOffer(offerToSave, isNew);
      setFormOpen(false);
      setFormState(EMPTY_FORM);
      setStatusMessage(
        isNew
          ? 'Neues Exklusiv-Angebot wurde live im Board gespeichert.'
          : 'Exklusiv-Angebot wurde aktualisiert.'
      );
    } catch {
      setFormError('Speichern fehlgeschlagen. Bitte prüfe deine Admin-Anmeldung.');
    } finally {
      setSaving(false);
    }
  };

  const handleToggleSpotlight = async (offer: ExclusiveOfferItem) => {
    setSaving(true);
    try {
      await onSaveOffer(
        {
          ...offer,
          isTopRecommendation: !offer.isTopRecommendation,
        },
        false
      );
      setStatusMessage(
        !offer.isTopRecommendation
          ? `„${offer.title}“ ist jetzt als Spotlight der Woche markiert.`
          : `Spotlight-Markierung für „${offer.title}“ entfernt.`
      );
    } catch {
      setFormError('Spotlight-Status konnte nicht geändert werden.');
    } finally {
      setSaving(false);
    }
  };

  const handleConfirmDelete = async (offerId: string) => {
    setSaving(true);
    try {
      await onDeleteOffer(offerId);
      setConfirmDeleteId(null);
      setStatusMessage('Angebot wurde entfernt.');
    } catch {
      setFormError('Löschen fehlgeschlagen.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <section
      aria-labelledby="pillar-c-heading"
      data-testid="pillar-exclusive-board"
      className="space-y-5"
    >
      {/* Header Banner */}
      <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <p className="text-xs font-extrabold uppercase tracking-wider text-[#C81E1E]">
            Säule C · Exklusiv auf GoGermany
          </p>
          <h2 id="pillar-c-heading" className="text-xl sm:text-2xl font-extrabold text-[#0F1B33]">
            Prof. Khalid&apos;s Exklusiv-Board
          </h2>
          <p className="text-xs sm:text-sm text-slate-600">
            Geprüfte Direktangebote, offizielle Marokko-Programme (z. B. GIZ / THAMM Plus) &amp; das wöchentliche Spotlight für unsere Community.
          </p>
          <p dir="rtl" lang="ar" className="text-xs font-semibold text-slate-600">
            عروض حصرية وبرامج رسمية للمغاربة (مثل GIZ / THAMM) وتوصيات الأستاذ خالد الأسبوعية.
          </p>
        </div>

        {/* Admin-only quick management trigger */}
        {isAdmin && (
          <button
            type="button"
            data-testid="admin-add-exclusive-offer-btn"
            onClick={openCreateForm}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#0F1B33] hover:bg-[#192D54] px-4 py-2.5 text-xs sm:text-sm font-bold text-white shadow-sm shrink-0 cursor-pointer"
          >
            <Plus className="h-4 w-4 text-[#FBBF24]" aria-hidden="true" />
            <span>Neues Exklusiv-Angebot hinzufügen</span>
          </button>
        )}
      </div>

      {statusMessage && (
        <div className="rounded-lg border border-emerald-300 bg-emerald-50 px-4 py-2.5 text-xs sm:text-sm font-semibold text-emerald-900 flex items-center justify-between gap-2">
          <span>{statusMessage}</span>
          <button
            type="button"
            onClick={() => setStatusMessage(null)}
            aria-label="Meldung schließen"
            className="text-emerald-700 hover:text-emerald-950 cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      )}

      {/* Admin-only Inline Create / Edit Form */}
      {isAdmin && formOpen && (
        <form
          onSubmit={handleSubmit}
          data-testid="admin-exclusive-offer-form"
          className="rounded-xl border-2 border-[#0F1B33] bg-white p-5 sm:p-6 shadow-md space-y-4"
        >
          <div className="flex items-center justify-between border-b border-slate-200 pb-3">
            <h3 className="text-base font-extrabold text-[#0F1B33]">
              {formState.id
                ? 'Exklusiv-Angebot bearbeiten'
                : 'Neues Exklusiv-Angebot für Marokkaner anlegen'}
            </h3>
            <button
              type="button"
              onClick={() => setFormOpen(false)}
              className="rounded-md p-1 text-slate-500 hover:bg-slate-100 cursor-pointer"
              aria-label="Formular schließen"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          {formError && (
            <div className="rounded-lg border border-red-300 bg-red-50 px-3.5 py-2 text-xs font-bold text-red-800">
              {formError}
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700">Titel (Deutsch) *</label>
              <input
                type="text"
                required
                value={formState.title}
                onChange={(e) => setFormState((s) => ({ ...s, title: e.target.value }))}
                placeholder="z. B. Pflegefachmann 2026 – Direktpartner München"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700">Titel (Arabisch, optional)</label>
              <input
                type="text"
                dir="rtl"
                value={formState.titleAr}
                onChange={(e) => setFormState((s) => ({ ...s, titleAr: e.target.value }))}
                placeholder="مثال: تكوين مهني في التمريض – شريك مباشر بميونيخ"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700">Arbeitgeber / Programm *</label>
              <input
                type="text"
                required
                value={formState.employer}
                onChange={(e) => setFormState((s) => ({ ...s, employer: e.target.value }))}
                placeholder="z. B. GIZ / THAMM Plus oder Helios Partner"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700">Ort / Region *</label>
              <input
                type="text"
                required
                value={formState.location}
                onChange={(e) => setFormState((s) => ({ ...s, location: e.target.value }))}
                placeholder="z. B. Bayern / NRW / Bundesweit"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700">Branche</label>
              <select
                value={formState.sector}
                onChange={(e) =>
                  setFormState((s) => ({
                    ...s,
                    sector: e.target.value as Exclude<AusbildungSector, 'all'>,
                  }))
                }
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm bg-white"
              >
                <option value="pflege">Pflege &amp; Gesundheit</option>
                <option value="hotel_gastro">Hotellerie &amp; Gastronomie</option>
                <option value="handwerk_technik">Handwerk &amp; Technik</option>
                <option value="logistik_transport">Logistik &amp; Transport</option>
                <option value="handel_baeckerei">Handel &amp; Bäckerei</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700">Programm-Typ</label>
              <select
                value={formState.programType}
                onChange={(e) =>
                  setFormState((s) => ({
                    ...s,
                    programType: e.target.value as ExclusiveOfferProgramType,
                  }))
                }
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm bg-white"
              >
                <option value="Direktpartner">Direktpartner</option>
                <option value="GIZ / THAMM Marokko">GIZ / THAMM Marokko</option>
                <option value="Klinikverbund">Klinikverbund</option>
                <option value="Hotellerie-Recruiting">Hotellerie-Recruiting</option>
                <option value="Handwerk & Technik">Handwerk &amp; Technik</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700">Deutsch-Niveau</label>
              <select
                value={formState.minLevel}
                onChange={(e) =>
                  setFormState((s) => ({
                    ...s,
                    minLevel: e.target.value as ExclusiveOfferItem['minLevel'],
                  }))
                }
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm bg-white"
              >
                <option value="A2 (Vorbereitung)">A2 (Vorbereitung)</option>
                <option value="B1">B1</option>
                <option value="B1 / B2">B1 / B2</option>
                <option value="B2">B2</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700">Vergütung / Gehalt</label>
              <input
                type="text"
                value={formState.salaryInfo}
                onChange={(e) => setFormState((s) => ({ ...s, salaryInfo: e.target.value }))}
                placeholder="z. B. 1.340 € (1. LJ) – 1.503 € (3. LJ)"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700">Bewerbungs-URL (https://...) *</label>
              <input
                type="url"
                required
                value={formState.applyUrl}
                onChange={(e) => setFormState((s) => ({ ...s, applyUrl: e.target.value }))}
                placeholder="https://..."
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700">Beruf für Bewerbungs-Studio</label>
              <input
                type="text"
                value={formState.professionForStudio}
                onChange={(e) =>
                  setFormState((s) => ({ ...s, professionForStudio: e.target.value }))
                }
                placeholder="z. B. Pflegefachmann / Pflegefachfrau"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-700">
              Vorteile für Marokkaner (kommagetrennt)
            </label>
            <input
              type="text"
              value={formState.benefitsText}
              onChange={(e) => setFormState((s) => ({ ...s, benefitsText: e.target.value }))}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700">Beschreibung (Deutsch) *</label>
              <textarea
                rows={3}
                required
                value={formState.summaryDe}
                onChange={(e) => setFormState((s) => ({ ...s, summaryDe: e.target.value }))}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700">Beschreibung (Arabisch, optional)</label>
              <textarea
                rows={3}
                dir="rtl"
                value={formState.summaryAr}
                onChange={(e) => setFormState((s) => ({ ...s, summaryAr: e.target.value }))}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
          </div>

          <label className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#0F1B33] cursor-pointer">
            <input
              type="checkbox"
              checked={formState.isTopRecommendation}
              onChange={(e) =>
                setFormState((s) => ({ ...s, isTopRecommendation: e.target.checked }))
              }
              className="h-4 w-4 rounded border-slate-300"
            />
            <span>Als „Spotlight der Woche / Top-Empfehlung“ hervorheben</span>
          </label>

          <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
            <button
              type="button"
              onClick={() => setFormOpen(false)}
              className="rounded-lg border border-slate-300 px-4 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              Abbrechen
            </button>
            <button
              type="submit"
              disabled={saving}
              data-testid="admin-save-exclusive-offer-btn"
              className="rounded-lg bg-[#C81E1E] hover:bg-[#A61717] disabled:opacity-60 px-5 py-2 text-xs font-extrabold text-white cursor-pointer"
            >
              {saving ? 'Wird gespeichert...' : 'Angebot veröffentlichen'}
            </button>
          </div>
        </form>
      )}

      {/* Exclusive Offers List */}
      {isLoading ? (
        <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
          Lade Exklusiv-Angebote von Prof. Khalid...
        </div>
      ) : (
        <div className="space-y-4">
          {offers.map((offer) => {
            const favKey = `excl:${offer.id}`;
            const isSaved = favoriteKeys.has(favKey);
            const shareUrl = buildWhatsAppShareUrl({
              title: offer.title,
              subtitle: `${offer.employer} · ${offer.location} · Deutsch: ${offer.minLevel}`,
              salaryHint: offer.salaryInfo,
            });

            return (
              <article
                key={offer.id}
                data-testid={`exclusive-offer-card-${offer.id}`}
                className={`rounded-xl border p-5 sm:p-6 shadow-sm transition-shadow hover:shadow-md ${
                  offer.isTopRecommendation
                    ? 'border-[#FBBF24] bg-gradient-to-br from-[#0F1B33] to-[#17294B] text-white'
                    : 'border-slate-200 bg-white text-slate-900'
                }`}
              >
                <div className="space-y-4">
                  {/* Top Bar */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      {offer.isTopRecommendation && (
                        <span className="inline-flex items-center gap-1.5 rounded-md bg-[#FBBF24] px-2.5 py-1 text-xs font-extrabold text-[#0F1B33]">
                          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Spotlight der Woche · Top-Empfehlung</span>
                        </span>
                      )}
                      <span
                        className={`rounded-md px-2.5 py-1 text-xs font-bold ${
                          offer.isTopRecommendation
                            ? 'bg-white/10 text-amber-200'
                            : 'bg-slate-100 text-[#0F1B33]'
                        }`}
                      >
                        {offer.programType}
                      </span>
                      <span
                        className={`rounded-md px-2.5 py-1 text-xs font-bold ${
                          offer.isTopRecommendation
                            ? 'bg-emerald-500/20 text-emerald-200'
                            : 'bg-emerald-50 text-emerald-800'
                        }`}
                      >
                        Deutsch: {offer.minLevel}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          onToggleFavorite({
                            key: favKey,
                            kind: 'exclusive',
                            title: offer.title,
                            subtitle: `${offer.employer} · ${offer.location}`,
                            sectorLabel: offer.programType,
                            applyUrl: offer.applyUrl,
                            professionForStudio: offer.professionForStudio,
                            employerForStudio: offer.employer,
                            studioPresetId: offer.studioPresetId,
                          })
                        }
                        data-testid={`star-excl-${offer.id}`}
                        className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                          isSaved
                            ? 'border-[#FBBF24] bg-amber-100 text-amber-950'
                            : offer.isTopRecommendation
                              ? 'border-white/25 bg-white/10 text-white hover:bg-white/20'
                              : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-amber-400'
                        }`}
                      >
                        <Star
                          className={`h-3.5 w-3.5 ${
                            isSaved ? 'fill-[#FBBF24] text-[#D97706]' : ''
                          }`}
                          aria-hidden="true"
                        />
                        <span>{isSaved ? 'Gemerkt' : 'Merken'}</span>
                      </button>

                      {isAdmin && (
                        <>
                          <button
                            type="button"
                            onClick={() => handleToggleSpotlight(offer)}
                            disabled={saving}
                            title="Spotlight umschalten"
                            className={`rounded-lg border p-1.5 cursor-pointer ${
                              offer.isTopRecommendation
                                ? 'border-amber-300 bg-amber-400/20 text-amber-200'
                                : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-amber-50'
                            }`}
                          >
                            <Award className="h-4 w-4" aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            onClick={() => openEditForm(offer)}
                            title="Bearbeiten"
                            className={`rounded-lg border p-1.5 cursor-pointer ${
                              offer.isTopRecommendation
                                ? 'border-white/25 bg-white/10 text-white'
                                : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                            }`}
                          >
                            <Pencil className="h-4 w-4" aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(offer.id)}
                            title="Löschen"
                            className={`rounded-lg border p-1.5 cursor-pointer ${
                              offer.isTopRecommendation
                                ? 'border-red-400/40 bg-red-500/20 text-red-200'
                                : 'border-red-200 bg-red-50 text-red-700 hover:bg-red-100'
                            }`}
                          >
                            <Trash2 className="h-4 w-4" aria-hidden="true" />
                          </button>
                        </>
                      )}
                    </div>
                  </div>

                  {/* Inline Delete Confirmation (Admin only) */}
                  {isAdmin && confirmDeleteId === offer.id && (
                    <div className="rounded-lg border border-red-300 bg-red-50 p-3 text-xs text-red-900 flex flex-wrap items-center justify-between gap-2">
                      <span className="font-bold">Dieses Exklusiv-Angebot wirklich löschen?</span>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(null)}
                          className="rounded border border-slate-300 bg-white px-2.5 py-1 font-bold text-slate-700 cursor-pointer"
                        >
                          Abbrechen
                        </button>
                        <button
                          type="button"
                          onClick={() => handleConfirmDelete(offer.id)}
                          className="rounded bg-red-600 px-2.5 py-1 font-bold text-white cursor-pointer"
                        >
                          Ja, löschen
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Body */}
                  <div className="space-y-1.5">
                    <h3 className="text-lg sm:text-xl font-extrabold leading-snug">
                      {offer.title}
                    </h3>
                    {offer.titleAr && (
                      <p
                        dir="rtl"
                        lang="ar"
                        className={`text-sm font-bold ${
                          offer.isTopRecommendation ? 'text-[#FBBF24]' : 'text-[#C81E1E]'
                        }`}
                      >
                        {offer.titleAr}
                      </p>
                    )}
                    <div
                      className={`flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-semibold pt-1 ${
                        offer.isTopRecommendation ? 'text-slate-200' : 'text-slate-600'
                      }`}
                    >
                      <span>{offer.employer}</span>
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        {offer.location}
                      </span>
                      {offer.salaryInfo && (
                        <span
                          className={
                            offer.isTopRecommendation
                              ? 'font-extrabold text-emerald-300'
                              : 'font-extrabold text-emerald-700'
                          }
                        >
                          {offer.salaryInfo}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs sm:text-sm leading-relaxed">
                    <p className={offer.isTopRecommendation ? 'text-slate-100' : 'text-slate-700'}>
                      {offer.summaryDe}
                    </p>
                    {offer.summaryAr && (
                      <p
                        dir="rtl"
                        lang="ar"
                        className={offer.isTopRecommendation ? 'text-slate-200' : 'text-slate-600'}
                      >
                        {offer.summaryAr}
                      </p>
                    )}
                  </div>

                  {offer.benefits.length > 0 && (
                    <div className="flex flex-wrap gap-x-4 gap-y-1.5 pt-1">
                      {offer.benefits.map((b) => (
                        <span
                          key={b}
                          className={`inline-flex items-center gap-1.5 text-xs font-bold ${
                            offer.isTopRecommendation ? 'text-emerald-200' : 'text-slate-800'
                          }`}
                        >
                          <CheckCircle2
                            className={`h-3.5 w-3.5 shrink-0 ${
                              offer.isTopRecommendation ? 'text-[#FBBF24]' : 'text-emerald-600'
                            }`}
                            aria-hidden="true"
                          />
                          {b}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Footer CTAs */}
                  <div
                    className={`pt-3.5 border-t flex flex-wrap items-center gap-2.5 ${
                      offer.isTopRecommendation ? 'border-white/15' : 'border-slate-100'
                    }`}
                  >
                    <a
                      href={offer.applyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#C81E1E] hover:bg-[#A61717] px-4 py-2 text-xs font-extrabold text-white transition-colors"
                    >
                      <span>Zum offiziellen Angebot</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>

                    <button
                      type="button"
                      onClick={() =>
                        onLaunchStudio({
                          profession: offer.professionForStudio,
                          employer: offer.employer,
                          presetId: offer.studioPresetId,
                        })
                      }
                      className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-extrabold transition-colors cursor-pointer ${
                        offer.isTopRecommendation
                          ? 'bg-[#FBBF24] hover:bg-amber-300 text-[#0F1B33]'
                          : 'bg-[#0F1B33] hover:bg-[#192D54] text-white'
                      }`}
                    >
                      <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Jetzt Anschreiben &amp; Lebenslauf erstellen</span>
                    </button>

                    <a
                      href={shareUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-bold transition-colors ${
                        offer.isTopRecommendation
                          ? 'bg-[#16A34A] hover:bg-[#15803D] text-white'
                          : 'border border-emerald-600/30 bg-emerald-50 hover:bg-emerald-100 text-emerald-800'
                      }`}
                    >
                      <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Per WhatsApp teilen</span>
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
