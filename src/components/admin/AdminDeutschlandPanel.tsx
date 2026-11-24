import {
  CheckCircle2,
  Eye,
  EyeOff,
  MessageSquare,
  Plus,
  RefreshCw,
  Save,
  Trash2,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import type {
  DeutschlandCmsItem,
  DeutschlandCmsKind,
  ServiceInquiryRecord,
  ServiceInquiryStatus,
} from '../../types/deutschlandCenter';
import {
  deleteDeutschlandCmsItem,
  deleteServiceInquiryAdmin,
  fetchAllServiceInquiriesForAdmin,
  fetchDeutschlandCmsItems,
  updateServiceInquiryStatusAdmin,
  upsertDeutschlandCmsItem,
} from '../../utils/deutschlandStorage';

const KIND_LABELS: Record<DeutschlandCmsKind, string> = {
  news: 'Deutschland-Nachricht',
  ausbildung: 'Ausbildungsberuf',
  job: 'Stellenangebot',
  studium: 'Studiengang / Uni',
  visum: 'Visum-Hinweis',
  service: 'Prof. Khalid Service',
  template: 'Bewerbungs-Vorlage',
};

const STATUS_OPTIONS: { value: ServiceInquiryStatus; label: string }[] = [
  { value: 'neu', label: 'Neu' },
  { value: 'in_bearbeitung', label: 'In Bearbeitung' },
  { value: 'termin_bestaetigt', label: 'Termin bestätigt' },
  { value: 'abgeschlossen', label: 'Abgeschlossen' },
];

export function AdminDeutschlandPanel() {
  const [subTab, setSubTab] = useState<'cms' | 'inquiries'>('cms');
  const [items, setItems] = useState<DeutschlandCmsItem[]>([]);
  const [inquiries, setInquiries] = useState<ServiceInquiryRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  // CMS editor form
  const [editingId, setEditingId] = useState<string | null>(null);
  const [kind, setKind] = useState<DeutschlandCmsKind>('news');
  const [title, setTitle] = useState('');
  const [titleAr, setTitleAr] = useState('');
  const [category, setCategory] = useState('Aktuelles Deutschland');
  const [summaryDe, setSummaryDe] = useState('');
  const [summaryAr, setSummaryAr] = useState('');
  const [sourceName, setSourceName] = useState('');
  const [sourceUrl, setSourceUrl] = useState('');
  const [priceOrMeta, setPriceOrMeta] = useState('');
  const [published, setPublished] = useState(true);

  // Per-inquiry note draft
  const [noteDrafts, setNoteDrafts] = useState<Record<string, string>>({});

  const loadAll = async () => {
    setLoading(true);
    setError(null);
    try {
      const [cmsList, inqList] = await Promise.all([
        fetchDeutschlandCmsItems(true),
        fetchAllServiceInquiriesForAdmin(),
      ]);
      setItems(cmsList);
      setInquiries(inqList);
      const draftMap: Record<string, string> = {};
      for (const q of inqList) {
        draftMap[q.id] = q.adminNote || '';
      }
      setNoteDrafts(draftMap);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Daten konnten nicht geladen werden.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadAll();
  }, []);

  const resetForm = () => {
    setEditingId(null);
    setKind('news');
    setTitle('');
    setTitleAr('');
    setCategory('Aktuelles Deutschland');
    setSummaryDe('');
    setSummaryAr('');
    setSourceName('');
    setSourceUrl('');
    setPriceOrMeta('');
    setPublished(true);
  };

  const handleEditItem = (item: DeutschlandCmsItem) => {
    setEditingId(item.id);
    setKind(item.kind);
    setTitle(item.title);
    setTitleAr(item.titleAr || '');
    setCategory(item.category);
    setSummaryDe(item.summaryDe);
    setSummaryAr(item.summaryAr || '');
    setSourceName(item.sourceName || '');
    setSourceUrl(item.sourceUrl || '');
    setPriceOrMeta(item.priceOrMeta || '');
    setPublished(item.published);
  };

  const handleSaveCms = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setFeedback(null);

    if (title.trim().length < 3 || summaryDe.trim().length < 5) {
      setError('Bitte gib mindestens einen Titel (ab 3 Zeichen) und eine Beschreibung (ab 5 Zeichen) ein.');
      return;
    }
    if (sourceUrl.trim() && !/^https?:\/\//i.test(sourceUrl.trim())) {
      setError('Quellen-URL muss mit https:// oder http:// beginnen.');
      return;
    }

    setSaving(true);
    try {
      const id = editingId || `de_${kind}_${Date.now()}`;
      await upsertDeutschlandCmsItem(
        {
          id,
          kind,
          title,
          titleAr,
          category: category || KIND_LABELS[kind],
          summaryDe,
          summaryAr,
          sourceName,
          sourceUrl,
          priceOrMeta,
          published,
        },
        !editingId
      );
      setFeedback(editingId ? 'Eintrag aktualisiert.' : 'Neuer Deutschland-Zentrum Eintrag erstellt.');
      resetForm();
      await loadAll();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Speichern fehlgeschlagen.');
    } finally {
      setSaving(false);
    }
  };

  const handleTogglePublished = async (item: DeutschlandCmsItem) => {
    setError(null);
    try {
      await upsertDeutschlandCmsItem({ ...item, published: !item.published }, false);
      await loadAll();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Status konnte nicht geändert werden.');
    }
  };

  const handleDeleteCms = async (id: string) => {
    setError(null);
    try {
      await deleteDeutschlandCmsItem(id);
      setFeedback('Eintrag gelöscht.');
      await loadAll();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Löschen fehlgeschlagen.');
    }
  };

  const handleUpdateInquiry = async (id: string, status: ServiceInquiryStatus) => {
    setError(null);
    try {
      await updateServiceInquiryStatusAdmin(id, status, noteDrafts[id] || '');
      setFeedback('Beratungsanfrage aktualisiert.');
      await loadAll();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Aktualisierung fehlgeschlagen.');
    }
  };

  const handleDeleteInquiry = async (id: string) => {
    setError(null);
    try {
      await deleteServiceInquiryAdmin(id);
      setFeedback('Anfrage entfernt.');
      await loadAll();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Löschen fehlgeschlagen.');
    }
  };

  const newInquiriesCount = inquiries.filter((i) => i.status === 'neu').length;

  return (
    <div className="space-y-6">
      {/* Header & KPI Stats */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-5">
        <div>
          <h2 className="text-xl font-bold text-[#111E36]">
            Deutschland-Zentrum Verwaltung (CMS & Beratungsanfragen)
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Verwalte Nachrichten, Ausbildungen, Stellen, Studien-/Visum-Hinweise, Services von Prof.
            Khalid sowie eingehende Beratungsanfragen.
          </p>
        </div>
        <button
          type="button"
          onClick={() => void loadAll()}
          disabled={loading}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm font-semibold text-[#111E36] hover:bg-slate-50"
        >
          <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} aria-hidden="true" />
          Aktualisieren
        </button>
      </div>

      {/* Stats Strip */}
      <div className="grid gap-3 sm:grid-cols-4">
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <p className="text-xs font-semibold text-slate-500">Eigene CMS-Einträge</p>
          <p className="mt-1 text-2xl font-bold text-[#111E36]">{items.length}</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <p className="text-xs font-semibold text-slate-500">Veröffentlicht</p>
          <p className="mt-1 text-2xl font-bold text-emerald-700">
            {items.filter((i) => i.published).length}
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <p className="text-xs font-semibold text-slate-500">Beratungsanfragen gesamt</p>
          <p className="mt-1 text-2xl font-bold text-[#111E36]">{inquiries.length}</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <p className="text-xs font-semibold text-slate-500">Neue offene Anfragen</p>
          <p className="mt-1 text-2xl font-bold text-[#B8860B]">{newInquiriesCount}</p>
        </div>
      </div>

      {/* Sub-Tabs */}
      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => setSubTab('cms')}
          className={`rounded-lg px-4 py-2 text-sm font-semibold ${
            subTab === 'cms'
              ? 'bg-[#111E36] text-white'
              : 'border border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
          }`}
        >
          Inhalte & Services ({items.length})
        </button>
        <button
          type="button"
          onClick={() => setSubTab('inquiries')}
          className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold ${
            subTab === 'inquiries'
              ? 'bg-[#111E36] text-white'
              : 'border border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
          }`}
        >
          <MessageSquare className="h-4 w-4" aria-hidden="true" />
          Beratungsanfragen ({inquiries.length})
        </button>
      </div>

      {error && (
        <div role="alert" className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-800">
          {error}
        </div>
      )}
      {feedback && (
        <div role="status" className="flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-900">
          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
          <span>{feedback}</span>
        </div>
      )}

      {subTab === 'cms' ? (
        <div className="grid gap-6 lg:grid-cols-12">
          {/* CMS Form */}
          <form
            onSubmit={(e) => void handleSaveCms(e)}
            className="space-y-3.5 rounded-xl border border-slate-200 bg-white p-5 lg:col-span-5"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-[#111E36]">
                {editingId ? 'Eintrag bearbeiten' : 'Neuen Inhalt anlegen'}
              </h3>
              {editingId && (
                <button
                  type="button"
                  onClick={resetForm}
                  className="text-xs font-semibold text-slate-500 hover:underline"
                >
                  Abbrechen
                </button>
              )}
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold text-slate-600">Bereich</label>
                <select
                  value={kind}
                  onChange={(e) => setKind(e.target.value as DeutschlandCmsKind)}
                  className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
                >
                  {(Object.keys(KIND_LABELS) as DeutschlandCmsKind[]).map((k) => (
                    <option key={k} value={k}>
                      {KIND_LABELS[k]}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600">
                  Kategorie / Branche / Dauer
                </label>
                <input
                  type="text"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  placeholder="z. B. Visa / Pflege & Gesundheit"
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600">Titel (Deutsch) *</label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600">
                Titel (Arabisch, optional)
              </label>
              <input
                type="text"
                dir="rtl"
                value={titleAr}
                onChange={(e) => setTitleAr(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600">
                Beschreibung / Inhalt (Deutsch) *
              </label>
              <textarea
                rows={4}
                required
                value={summaryDe}
                onChange={(e) => setSummaryDe(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600">
                Beschreibung (Arabisch, optional)
              </label>
              <textarea
                rows={2}
                dir="rtl"
                value={summaryAr}
                onChange={(e) => setSummaryAr(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold text-slate-600">
                  Quelle / Anbieter
                </label>
                <input
                  type="text"
                  value={sourceName}
                  onChange={(e) => setSourceName(e.target.value)}
                  placeholder="z. B. Make it in Germany"
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600">
                  Preis / Gehalt / Dauer
                </label>
                <input
                  type="text"
                  value={priceOrMeta}
                  onChange={(e) => setPriceOrMeta(e.target.value)}
                  placeholder="z. B. 49 € / 3 Jahre"
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600">
                Offizielle URL (optional, https://...)
              </label>
              <input
                type="url"
                value={sourceUrl}
                onChange={(e) => setSourceUrl(e.target.value)}
                placeholder="https://..."
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>

            <label className="flex items-center gap-2 text-sm font-medium text-slate-700">
              <input
                type="checkbox"
                checked={published}
                onChange={(e) => setPublished(e.target.checked)}
                className="h-4 w-4 rounded border-slate-300"
              />
              Sofort im Deutschland-Zentrum veröffentlichen
            </label>

            <button
              type="submit"
              disabled={saving}
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#111E36] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#1B2B4B] disabled:opacity-60"
            >
              {editingId ? <Save className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
              {saving ? 'Speichere...' : editingId ? 'Änderungen speichern' : 'Eintrag veröffentlichen'}
            </button>
          </form>

          {/* CMS Items List */}
          <div className="space-y-3 rounded-xl border border-slate-200 bg-white p-5 lg:col-span-7">
            <h3 className="text-base font-bold text-[#111E36]">
              Verwaltete Einträge ({items.length})
            </h3>
            {items.length === 0 ? (
              <p className="text-sm text-slate-500">
                Noch keine eigenen CMS-Einträge angelegt. Die kuratierten Basisdaten sind bereits
                aktiv – hier kannst du jederzeit eigene Meldungen, Stellen, Berufe oder Services
                hinzufügen.
              </p>
            ) : (
              <div className="space-y-3">
                {items.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-lg border border-slate-200 bg-slate-50/70 p-4 text-sm"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <p className="text-xs font-semibold text-[#B8860B]">
                          {KIND_LABELS[item.kind]} · {item.category} ·{' '}
                          {item.published ? 'Veröffentlicht' : 'Entwurf / Deaktiviert'}
                        </p>
                        <h4 className="mt-0.5 font-bold text-[#111E36]">{item.title}</h4>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => handleEditItem(item)}
                          className="rounded border border-slate-300 bg-white px-2.5 py-1 text-xs font-semibold text-[#111E36] hover:bg-slate-50"
                        >
                          Bearbeiten
                        </button>
                        <button
                          type="button"
                          onClick={() => void handleTogglePublished(item)}
                          aria-label={item.published ? 'Deaktivieren' : 'Veröffentlichen'}
                          className="rounded border border-slate-300 bg-white p-1.5 text-slate-600 hover:bg-slate-50"
                        >
                          {item.published ? (
                            <Eye className="h-3.5 w-3.5 text-emerald-700" />
                          ) : (
                            <EyeOff className="h-3.5 w-3.5 text-slate-400" />
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={() => void handleDeleteCms(item.id)}
                          aria-label={`Eintrag ${item.title} löschen`}
                          className="rounded border border-red-200 bg-white p-1.5 text-red-700 hover:bg-red-50"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                    <p className="mt-2 line-clamp-2 text-xs text-slate-600">{item.summaryDe}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      ) : (
        /* Service Inquiries Management */
        <div className="space-y-3 rounded-xl border border-slate-200 bg-white p-5">
          <h3 className="text-base font-bold text-[#111E36]">
            Eingehende Beratungs- & Serviceanfragen ({inquiries.length})
          </h3>
          {inquiries.length === 0 ? (
            <p className="text-sm text-slate-500">Aktuell liegen keine gespeicherten Anfragen vor.</p>
          ) : (
            <div className="space-y-4">
              {inquiries.map((inq) => (
                <div key={inq.id} className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <p className="text-xs font-semibold text-[#B8860B]">{inq.serviceTitle}</p>
                      <h4 className="font-bold text-[#111E36]">
                        {inq.fullName} · {inq.email} · {inq.phoneOrWhatsapp}
                      </h4>
                      <p className="text-xs text-slate-600">
                        Land: {inq.country || '—'} · Deutsch: {inq.germanLevel || '—'} ·
                        Wunschtermin: {inq.preferredDate || 'Flexibel'}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => void handleDeleteInquiry(inq.id)}
                      aria-label={`Anfrage von ${inq.fullName} löschen`}
                      className="rounded border border-red-200 bg-white p-1.5 text-red-700 hover:bg-red-50"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>

                  <p className="mt-2 rounded-lg bg-white p-3 text-slate-800">{inq.message}</p>

                  <div className="mt-3 grid gap-2 sm:grid-cols-12">
                    <input
                      type="text"
                      value={noteDrafts[inq.id] ?? ''}
                      onChange={(e) =>
                        setNoteDrafts((prev) => ({ ...prev, [inq.id]: e.target.value }))
                      }
                      placeholder="Rückmeldung / Terminnotiz für den Besucher..."
                      className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs sm:col-span-6"
                    />
                    <select
                      value={inq.status}
                      onChange={(e) =>
                        void handleUpdateInquiry(inq.id, e.target.value as ServiceInquiryStatus)
                      }
                      className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold sm:col-span-3"
                    >
                      {STATUS_OPTIONS.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                    <button
                      type="button"
                      onClick={() => void handleUpdateInquiry(inq.id, inq.status)}
                      className="rounded-lg bg-[#111E36] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#1B2B4B] sm:col-span-3"
                    >
                      Notiz speichern
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
