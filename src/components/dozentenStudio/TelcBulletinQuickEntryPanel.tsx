import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  Eye,
  EyeOff,
  FileClock,
  Info,
  Loader2,
  MapPin,
  Pencil,
  RefreshCw,
  Save,
  Trash2,
  X,
} from 'lucide-react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { DEFAULT_TELC_BULLETINS } from '../../data/telcDefaultBulletins';
import type {
  TelcBulletin,
  TelcBulletinCategoryId,
  TelcBulletinInput,
  TelcBulletinLevelTag,
  TelcBulletinStatus,
} from '../../types/telcBulletins';
import {
  deleteTelcBulletin,
  fetchAdminTelcBulletins,
  saveTelcBulletin,
} from '../../utils/telcBulletinFirestoreService';
import {
  getTelcBulletinCategoryLabel,
  isTelcBulletinPubliclyVisible,
  TELC_BULLETIN_CATEGORIES,
  TELC_BULLETIN_FIELD_LIMITS,
  TELC_BULLETIN_STATUS_META,
  VALID_TELC_BULLETIN_LEVEL_TAGS,
  VALID_TELC_BULLETIN_STATUSES,
  validateTelcBulletinInput,
} from '../../utils/telcBulletinLogic';

function getCurrentMonthStandLabel(): string {
  const now = new Date();
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const yyyy = now.getFullYear();
  return `${mm}/${yyyy}`;
}

function buildEmptyTelcForm(): TelcBulletinInput {
  return {
    titleDe: '',
    standLabel: getCurrentMonthStandLabel(),
    category: 'termine-fristen',
    levelTag: 'B1 / B2',
    status: 'entwurf', // New entries ALWAYS start as 'Entwurf' until explicitly released
    sourceUrl: 'https://www.telc.net/',
    sourceLabel: 'telc.net',
    summaryDe: '',
    summaryAr: '',
    marokkoNote: '',
    sortDate: new Date().toISOString().slice(0, 10),
  };
}

function bulletinToForm(bulletin: TelcBulletin): TelcBulletinInput {
  return {
    titleDe: bulletin.titleDe,
    standLabel: bulletin.standLabel,
    category: bulletin.category,
    levelTag: bulletin.levelTag,
    status: bulletin.status,
    sourceUrl: bulletin.sourceUrl,
    sourceLabel: bulletin.sourceLabel ?? 'telc.net',
    summaryDe: bulletin.summaryDe,
    summaryAr: bulletin.summaryAr,
    marokkoNote: bulletin.marokkoNote ?? '',
    sortDate: bulletin.sortDate,
  };
}

const EDITABLE_TELC_CATEGORIES = TELC_BULLETIN_CATEGORIES.filter(
  (c): c is typeof c & { id: TelcBulletinCategoryId } => c.id !== 'alle'
);

export function TelcBulletinQuickEntryPanel() {
  const [bulletins, setBulletins] = useState<TelcBulletin[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<TelcBulletinInput>(buildEmptyTelcForm);
  const [saving, setSaving] = useState(false);
  const [formErrors, setFormErrors] = useState<string[]>([]);
  const [statusNotice, setStatusNotice] = useState<string | null>(null);
  const [pendingDeleteId, setPendingDeleteId] = useState<string | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);

  const loadBulletins = useCallback(async () => {
    setLoading(true);
    setLoadError(null);
    try {
      const items = await fetchAdminTelcBulletins();
      setBulletins(items);
    } catch (err) {
      setLoadError(
        err instanceof Error
          ? err.message
          : 'telc-Meldungen konnten nicht aus Firestore geladen werden.'
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadBulletins();
  }, [loadBulletins]);

  const releasedCount = useMemo(
    () => bulletins.filter((b) => isTelcBulletinPubliclyVisible(b)).length,
    [bulletins]
  );

  const draftCount = bulletins.length - releasedCount;

  const resetForm = () => {
    setEditingId(null);
    setForm(buildEmptyTelcForm());
    setFormErrors([]);
  };

  const handleStartEdit = (bulletin: TelcBulletin) => {
    setEditingId(bulletin.id);
    setForm(bulletinToForm(bulletin));
    setFormErrors([]);
    setStatusNotice(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatusNotice(null);
    const validation = validateTelcBulletinInput(form);
    if (!validation.valid) {
      setFormErrors(validation.errors);
      return;
    }

    setFormErrors([]);
    setSaving(true);
    try {
      const saved = await saveTelcBulletin(form, editingId ?? undefined);
      setBulletins((prev) => {
        const rest = prev.filter((item) => item.id !== saved.id);
        return [saved, ...rest].sort((a, b) => b.sortDate.localeCompare(a.sortDate));
      });
      setStatusNotice(
        saved.status === 'entwurf'
          ? `telc-Meldung „${saved.titleDe}“ wurde als Entwurf gespeichert (noch nicht öffentlich sichtbar).`
          : `telc-Meldung „${saved.titleDe}“ ist jetzt mit Status „${TELC_BULLETIN_STATUS_META[saved.status].labelDe}“ öffentlich oben auf /newsroom sichtbar.`
      );
      resetForm();
    } catch (err) {
      setFormErrors([
        err instanceof Error
          ? err.message
          : 'telc-Meldung konnte nicht gespeichert werden.',
      ]);
    } finally {
      setSaving(false);
    }
  };

  const handleQuickStatusChange = async (
    bulletin: TelcBulletin,
    nextStatus: TelcBulletinStatus
  ) => {
    setBusyId(bulletin.id);
    setStatusNotice(null);
    setLoadError(null);
    try {
      const updated = await saveTelcBulletin(
        { ...bulletinToForm(bulletin), status: nextStatus },
        bulletin.id
      );
      setBulletins((prev) =>
        prev.map((item) => (item.id === updated.id ? updated : item))
      );
      setStatusNotice(
        nextStatus === 'entwurf'
          ? `„${updated.titleDe}“ wurde zurück auf Entwurf gesetzt (nicht mehr öffentlich).`
          : `„${updated.titleDe}“ wurde als „${TELC_BULLETIN_STATUS_META[nextStatus].labelDe}“ freigegeben und ist sofort oben im /newsroom sichtbar.`
      );
    } catch (err) {
      setLoadError(
        err instanceof Error ? err.message : 'Status konnte nicht geändert werden.'
      );
    } finally {
      setBusyId(null);
    }
  };

  const handleConfirmDelete = async (bulletin: TelcBulletin) => {
    setBusyId(bulletin.id);
    setStatusNotice(null);
    try {
      await deleteTelcBulletin(bulletin.id);
      setBulletins((prev) => prev.filter((item) => item.id !== bulletin.id));
      if (editingId === bulletin.id) {
        resetForm();
      }
      setPendingDeleteId(null);
      setStatusNotice(`telc-Meldung „${bulletin.titleDe}“ wurde gelöscht.`);
    } catch (err) {
      setLoadError(
        err instanceof Error ? err.message : 'telc-Meldung konnte nicht gelöscht werden.'
      );
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div data-testid="telc-admin-quick-entry" className="space-y-5">
      {statusNotice && (
        <div
          role="status"
          data-testid="telc-admin-status"
          className="flex items-center justify-between gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-900"
        >
          <span className="inline-flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" aria-hidden="true" />
            {statusNotice}
          </span>
          <button
            type="button"
            onClick={() => setStatusNotice(null)}
            aria-label="Hinweis schließen"
            className="text-emerald-700 hover:text-emerald-950 cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      )}

      {loadError && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-900"
        >
          <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" aria-hidden="true" />
          <span>{loadError}</span>
        </div>
      )}

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* Left: Schnell-Erfassung Form */}
        <form
          onSubmit={handleSubmit}
          data-testid="telc-admin-form"
          className="xl:col-span-7 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-xs space-y-4"
        >
          <div className="flex items-center justify-between gap-3 border-b border-slate-100 pb-3.5">
            <div>
              <div className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-red-700">
                <span className="rounded bg-red-600 px-1.5 py-0.5 font-mono text-[10px] text-white">
                  telc
                </span>
                Schnell-Erfassung · /newsroom Top-Leiste
              </div>
              <h3 className="mt-1 text-lg font-extrabold text-slate-900">
                {editingId ? 'telc-Meldung bearbeiten' : 'Neue telc-Meldung erfassen'}
              </h3>
              <p className="text-xs text-slate-500">
                Neue Einträge starten standardmäßig als <strong>Entwurf</strong> und erscheinen erst
                nach Freigabe („Bestätigt“ oder „Hinweis“) öffentlich oben im /newsroom.
              </p>
            </div>
            {editingId && (
              <button
                type="button"
                onClick={resetForm}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer shrink-0"
              >
                <X className="w-3.5 h-3.5" aria-hidden="true" />
                Abbrechen
              </button>
            )}
          </div>

          {formErrors.length > 0 && (
            <div
              role="alert"
              data-testid="telc-admin-validation-errors"
              className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-semibold text-red-900 space-y-1"
            >
              {formErrors.map((errMsg, idx) => (
                <p key={idx} className="flex items-start gap-1.5">
                  <AlertCircle
                    className="w-3.5 h-3.5 text-red-600 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{errMsg}</span>
                </p>
              ))}
            </div>
          )}

          {/* Titel */}
          <div>
            <label
              htmlFor="telc-title-de"
              className="block text-xs font-bold text-slate-700 mb-1"
            >
              Titel * (max. {TELC_BULLETIN_FIELD_LIMITS.titleDeMax} Zeichen)
            </label>
            <input
              id="telc-title-de"
              data-testid="telc-admin-title"
              type="text"
              maxLength={TELC_BULLETIN_FIELD_LIMITS.titleDeMax}
              value={form.titleDe}
              onChange={(e) => setForm((prev) => ({ ...prev, titleDe: e.target.value }))}
              placeholder="z. B. Neue B1/B2-Prüfungstermine in Casablanca & Rabat veröffentlicht"
              className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-semibold text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-red-600"
              required
            />
          </div>

          {/* Stand/Datum, Kategorie, Niveau, Status */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <div>
              <label
                htmlFor="telc-stand-label"
                className="block text-xs font-bold text-slate-700 mb-1"
              >
                Stand / Datum *
              </label>
              <input
                id="telc-stand-label"
                data-testid="telc-admin-stand"
                type="text"
                maxLength={TELC_BULLETIN_FIELD_LIMITS.standLabelMax}
                value={form.standLabel}
                onChange={(e) => setForm((prev) => ({ ...prev, standLabel: e.target.value }))}
                placeholder="z. B. 12/2026"
                className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-900 focus:outline-none focus:border-red-600"
                required
              />
            </div>

            <div>
              <label
                htmlFor="telc-category"
                className="block text-xs font-bold text-slate-700 mb-1"
              >
                Kategorie *
              </label>
              <select
                id="telc-category"
                data-testid="telc-admin-category"
                value={form.category}
                onChange={(e) =>
                  setForm((prev) => ({
                    ...prev,
                    category: e.target.value as TelcBulletinCategoryId,
                  }))
                }
                className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-900 focus:outline-none focus:border-red-600"
              >
                {EDITABLE_TELC_CATEGORIES.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.labelDe}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="telc-level-tag"
                className="block text-xs font-bold text-slate-700 mb-1"
              >
                Niveau-Tag *
              </label>
              <select
                id="telc-level-tag"
                data-testid="telc-admin-level"
                value={form.levelTag}
                onChange={(e) =>
                  setForm((prev) => ({
                    ...prev,
                    levelTag: e.target.value as TelcBulletinLevelTag,
                  }))
                }
                className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-900 focus:outline-none focus:border-red-600"
              >
                {VALID_TELC_BULLETIN_LEVEL_TAGS.map((lvl) => (
                  <option key={lvl} value={lvl}>
                    {lvl}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="telc-status"
                className="block text-xs font-bold text-slate-700 mb-1"
              >
                Status *
              </label>
              <select
                id="telc-status"
                data-testid="telc-admin-status-select"
                value={form.status}
                onChange={(e) =>
                  setForm((prev) => ({
                    ...prev,
                    status: e.target.value as TelcBulletinStatus,
                  }))
                }
                className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-900 focus:outline-none focus:border-red-600"
              >
                {VALID_TELC_BULLETIN_STATUSES.map((st) => (
                  <option key={st} value={st}>
                    {TELC_BULLETIN_STATUS_META[st].labelDe}
                    {st === 'entwurf' ? ' (nicht öffentlich)' : ' (öffentlich)'}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Original-URL */}
          <div>
            <label
              htmlFor="telc-source-url"
              className="block text-xs font-bold text-slate-700 mb-1"
            >
              Original-URL (https://...) *
            </label>
            <input
              id="telc-source-url"
              data-testid="telc-admin-source-url"
              type="url"
              maxLength={TELC_BULLETIN_FIELD_LIMITS.sourceUrlMax}
              value={form.sourceUrl}
              onChange={(e) => setForm((prev) => ({ ...prev, sourceUrl: e.target.value }))}
              placeholder="https://www.telc.net/..."
              className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 focus:outline-none focus:border-red-600"
              required
            />
          </div>

          {/* Kurztext Deutsch */}
          <div>
            <label
              htmlFor="telc-summary-de"
              className="block text-xs font-bold text-slate-700 mb-1"
            >
              Kurztext Deutsch *
            </label>
            <textarea
              id="telc-summary-de"
              data-testid="telc-admin-summary-de"
              rows={3}
              maxLength={TELC_BULLETIN_FIELD_LIMITS.summaryDeMax}
              value={form.summaryDe}
              onChange={(e) => setForm((prev) => ({ ...prev, summaryDe: e.target.value }))}
              placeholder="Kompakte Info zu Terminen, Fristen, digitalen Außenstellen oder Pflege-Prüfungen..."
              className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-red-600"
              required
            />
          </div>

          {/* Kurztext Arabisch / Darija */}
          <div>
            <label
              htmlFor="telc-summary-ar"
              className="block text-xs font-bold text-slate-700 mb-1"
            >
              Kurztext Arabisch / Darija (RTL) *
            </label>
            <textarea
              id="telc-summary-ar"
              data-testid="telc-admin-summary-ar"
              rows={3}
              dir="rtl"
              lang="ar"
              maxLength={TELC_BULLETIN_FIELD_LIMITS.summaryArMax}
              value={form.summaryAr}
              onChange={(e) => setForm((prev) => ({ ...prev, summaryAr: e.target.value }))}
              placeholder="ملخص سريع بالعربية أو الدارجة لتوضيح التحديث للطلبة..."
              className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-red-600 text-right"
              required
            />
          </div>

          {/* Optional Marokko-Hinweis */}
          <div>
            <label
              htmlFor="telc-marokko-note"
              className="block text-xs font-bold text-slate-700 mb-1"
            >
              Marokko-Hinweis (optional)
            </label>
            <textarea
              id="telc-marokko-note"
              data-testid="telc-admin-marokko-note"
              rows={2}
              maxLength={TELC_BULLETIN_FIELD_LIMITS.marokkoNoteMax}
              value={form.marokkoNote ?? ''}
              onChange={(e) => setForm((prev) => ({ ...prev, marokkoNote: e.target.value }))}
              placeholder="Optional: Konkreter Hinweis für Bewerber in Marokko (z. B. Rabat, Casablanca, Fès, Botschaftsfristen)..."
              className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-red-600"
            />
          </div>

          {/* Submit Row */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600">
              {form.status === 'entwurf' ? (
                <>
                  <FileClock className="w-3.5 h-3.5 text-amber-600" aria-hidden="true" />
                  Startet sicher als Entwurf (erst nach Freigabe öffentlich).
                </>
              ) : (
                <>
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
                  Wird direkt als „{TELC_BULLETIN_STATUS_META[form.status].labelDe}“ freigegeben.
                </>
              )}
            </span>

            <button
              type="submit"
              disabled={saving}
              data-testid="telc-admin-save-btn"
              className="inline-flex items-center gap-2 rounded-xl bg-red-600 hover:bg-red-700 text-white px-5 py-2.5 text-sm font-extrabold shadow-xs transition-colors cursor-pointer disabled:opacity-60"
            >
              {saving ? (
                <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
              ) : (
                <Save className="w-4 h-4" aria-hidden="true" />
              )}
              {editingId
                ? 'telc-Meldung aktualisieren'
                : form.status === 'entwurf'
                  ? 'Als Entwurf speichern'
                  : 'Speichern & freigeben'}
            </button>
          </div>
        </form>

        {/* Right: Managed Firestore telc-Meldungen List */}
        <div className="xl:col-span-5 space-y-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-4">
            <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-3">
              <div>
                <h3 className="text-base font-extrabold text-slate-900">
                  Eigene telc-Meldungen ({bulletins.length})
                </h3>
                <p className="text-xs text-slate-500">
                  {releasedCount} freigegeben · {draftCount} Entwürfe
                </p>
              </div>
              <button
                type="button"
                onClick={() => void loadBulletins()}
                disabled={loading}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer disabled:opacity-60"
              >
                <RefreshCw
                  className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`}
                  aria-hidden="true"
                />
                Laden
              </button>
            </div>

            {loading ? (
              <div className="py-10 flex items-center justify-center gap-2 text-sm text-slate-500">
                <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                Lade telc-Meldungen...
              </div>
            ) : bulletins.length === 0 ? (
              <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-5 text-center space-y-1.5">
                <p className="text-sm font-bold text-slate-700">
                  Noch keine eigenen telc-Meldungen angelegt
                </p>
                <p className="text-xs text-slate-500">
                  Auf /newsroom sind aktuell die {DEFAULT_TELC_BULLETINS.length} kuratierten
                  Standard-Meldungen aktiv. Neue Einträge links starten als Entwurf und erscheinen
                  erst nach Freigabe.
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {bulletins.map((bulletin) => {
                  const cat = getTelcBulletinCategoryLabel(bulletin.category);
                  const isBusy = busyId === bulletin.id;
                  const isDeleting = pendingDeleteId === bulletin.id;
                  const isPublic = isTelcBulletinPubliclyVisible(bulletin);

                  return (
                    <article
                      key={bulletin.id}
                      className="rounded-xl border border-slate-200 bg-slate-50/75 p-4 space-y-2.5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-bold">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span
                            className={`inline-flex items-center gap-1 px-2 py-0.5 rounded ${
                              bulletin.status === 'bestaetigt'
                                ? 'bg-emerald-100 text-emerald-800'
                                : bulletin.status === 'hinweis'
                                  ? 'bg-amber-100 text-amber-900'
                                  : 'bg-slate-200 text-slate-700'
                            }`}
                          >
                            {bulletin.status === 'bestaetigt' ? (
                              <CheckCircle2 className="w-3 h-3" aria-hidden="true" />
                            ) : bulletin.status === 'hinweis' ? (
                              <Info className="w-3 h-3" aria-hidden="true" />
                            ) : (
                              <FileClock className="w-3 h-3" aria-hidden="true" />
                            )}
                            {TELC_BULLETIN_STATUS_META[bulletin.status].labelDe}
                          </span>
                          <span className="px-2 py-0.5 rounded bg-slate-900 text-amber-300">
                            {bulletin.levelTag}
                          </span>
                          <span className="px-2 py-0.5 rounded bg-white border border-slate-200 text-slate-700">
                            {cat.de}
                          </span>
                        </div>
                        <span className="font-mono text-slate-500 tabular-nums">
                          Stand {bulletin.standLabel}
                        </span>
                      </div>

                      <h4 className="text-sm font-extrabold text-slate-900 leading-snug">
                        {bulletin.titleDe}
                      </h4>
                      <p className="text-xs text-slate-600 line-clamp-2">{bulletin.summaryDe}</p>

                      {bulletin.marokkoNote && (
                        <p className="text-[11px] text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-lg px-2.5 py-1.5 flex items-start gap-1.5">
                          <MapPin className="w-3 h-3 shrink-0 mt-0.5" aria-hidden="true" />
                          <span className="line-clamp-2">{bulletin.marokkoNote}</span>
                        </p>
                      )}

                      <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-200/80">
                        <a
                          href={bulletin.sourceUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[11px] font-bold text-slate-600 hover:text-red-700"
                        >
                          {bulletin.sourceLabel || 'telc.net'}
                          <ExternalLink className="w-3 h-3" aria-hidden="true" />
                        </a>

                        {isDeleting ? (
                          <div className="flex items-center gap-1.5">
                            <span className="text-[11px] font-bold text-red-700">Löschen?</span>
                            <button
                              type="button"
                              disabled={isBusy}
                              onClick={() => void handleConfirmDelete(bulletin)}
                              className="px-2.5 py-1 rounded-lg bg-red-600 text-white text-[11px] font-bold hover:bg-red-700 cursor-pointer disabled:opacity-50"
                            >
                              Ja
                            </button>
                            <button
                              type="button"
                              disabled={isBusy}
                              onClick={() => setPendingDeleteId(null)}
                              className="px-2 py-1 rounded-lg border border-slate-300 bg-white text-slate-700 text-[11px] font-bold hover:bg-slate-100 cursor-pointer"
                            >
                              Nein
                            </button>
                          </div>
                        ) : (
                          <div className="flex flex-wrap items-center gap-1.5">
                            {!isPublic ? (
                              <>
                                <button
                                  type="button"
                                  disabled={isBusy}
                                  onClick={() =>
                                    void handleQuickStatusChange(bulletin, 'bestaetigt')
                                  }
                                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-600 text-white hover:bg-emerald-700 text-[11px] font-bold cursor-pointer disabled:opacity-50"
                                >
                                  <Eye className="w-3 h-3" aria-hidden="true" />
                                  Freigeben
                                </button>
                                <button
                                  type="button"
                                  disabled={isBusy}
                                  onClick={() =>
                                    void handleQuickStatusChange(bulletin, 'hinweis')
                                  }
                                  className="inline-flex items-center gap-1 px-2 py-1 rounded-lg border border-amber-300 bg-amber-50 text-amber-900 hover:bg-amber-100 text-[11px] font-bold cursor-pointer disabled:opacity-50"
                                >
                                  Als Hinweis
                                </button>
                              </>
                            ) : (
                              <button
                                type="button"
                                disabled={isBusy}
                                onClick={() =>
                                  void handleQuickStatusChange(bulletin, 'entwurf')
                                }
                                className="inline-flex items-center gap-1 px-2 py-1 rounded-lg border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 text-[11px] font-bold cursor-pointer disabled:opacity-50"
                              >
                                <EyeOff className="w-3 h-3" aria-hidden="true" />
                                Auf Entwurf
                              </button>
                            )}

                            <button
                              type="button"
                              disabled={isBusy}
                              onClick={() => handleStartEdit(bulletin)}
                              aria-label={`telc-Meldung ${bulletin.titleDe} bearbeiten`}
                              className="inline-flex items-center gap-1 px-2 py-1 rounded-lg border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 text-[11px] font-bold cursor-pointer"
                            >
                              <Pencil className="w-3 h-3" aria-hidden="true" />
                              Bearbeiten
                            </button>
                            <button
                              type="button"
                              disabled={isBusy}
                              onClick={() => setPendingDeleteId(bulletin.id)}
                              aria-label={`telc-Meldung ${bulletin.titleDe} löschen`}
                              className="p-1.5 rounded-lg border border-red-200 bg-white text-red-600 hover:bg-red-50 cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                            </button>
                          </div>
                        )}
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
