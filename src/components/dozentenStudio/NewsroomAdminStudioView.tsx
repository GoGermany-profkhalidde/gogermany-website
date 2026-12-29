import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  Eye,
  EyeOff,
  Loader2,
  Newspaper,
  Pencil,
  Plus,
  RefreshCw,
  Save,
  Trash2,
  X,
} from 'lucide-react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { DEFAULT_NEWSROOM_ARTICLES } from '../../data/newsroomDefaultArticles';
import type { UserProfile } from '../../types/account';
import type {
  NewsroomArticle,
  NewsroomArticleInput,
  NewsroomCategoryId,
  NewsroomLevel,
  NewsroomSourceBrand,
  NewsroomVocabPair,
} from '../../types/newsroom';
import {
  deleteNewsroomArticle,
  fetchAdminNewsroomArticles,
  saveNewsroomArticle,
} from '../../utils/newsroomFirestoreService';
import {
  formatGermanNewsDate,
  getNewsroomCategoryLabel,
  getNewsroomSourceBrandMeta,
  NEWSROOM_CATEGORIES,
  NEWSROOM_FIELD_LIMITS,
  NEWSROOM_SOURCE_BRANDS,
  resolveNewsroomSourceBrand,
  VALID_NEWSROOM_LEVELS,
  validateNewsroomArticleInput,
} from '../../utils/newsroomLogic';
import { PUBLIC_ROUTE_PATHS } from '../../utils/publicRouteLogic';
import { canViewTelcSourceRadar } from '../../utils/telcSourceRadarData';
import { DirectShareLinkButton } from '../common/DirectShareLinkButton';
import { NewsroomSourceBadge } from '../newsroom/NewsroomSourceBadge';
import { TelcBulletinQuickEntryPanel } from './TelcBulletinQuickEntryPanel';
import { TelcSourceRadarBox } from './TelcSourceRadarBox';

function buildEmptyForm(): NewsroomArticleInput {
  return {
    titleDe: '',
    summaryDe: '',
    contextAr: '',
    category: 'ausbildung-arbeit-visum',
    level: 'B1',
    publishedDate: new Date().toISOString().slice(0, 10),
    vocabulary: [
      { de: '', ar: '' },
      { de: '', ar: '' },
      { de: '', ar: '' },
    ],
    sourceBrand: 'tagesschau',
    sourceName: 'tagesschau.de',
    sourceUrl: 'https://www.tagesschau.de/',
    imageUrl: '',
    published: true,
  };
}

function articleToForm(article: NewsroomArticle): NewsroomArticleInput {
  const paddedVocab: NewsroomVocabPair[] = [...article.vocabulary];
  while (paddedVocab.length < NEWSROOM_FIELD_LIMITS.vocabMin) {
    paddedVocab.push({ de: '', ar: '' });
  }
  return {
    titleDe: article.titleDe,
    summaryDe: article.summaryDe,
    contextAr: article.contextAr,
    category: article.category,
    level: article.level,
    publishedDate: article.publishedDate,
    vocabulary: paddedVocab.slice(0, NEWSROOM_FIELD_LIMITS.vocabMax),
    sourceBrand: resolveNewsroomSourceBrand(
      article.sourceBrand,
      article.sourceName,
      article.sourceUrl
    ),
    sourceName: article.sourceName,
    sourceUrl: article.sourceUrl,
    imageUrl: article.imageUrl ?? '',
    published: article.published,
  };
}

const EDITABLE_CATEGORIES = NEWSROOM_CATEGORIES.filter(
  (c): c is typeof c & { id: NewsroomCategoryId } => c.id !== 'alle'
);

interface NewsroomAdminStudioViewProps {
  currentUser?: UserProfile | null;
}

export function NewsroomAdminStudioView({
  currentUser,
}: NewsroomAdminStudioViewProps = {}) {
  const showSourceRadar = canViewTelcSourceRadar(currentUser);
  const [activeSubTab, setActiveSubTab] = useState<'articles' | 'telc'>('telc');
  const [articles, setArticles] = useState<NewsroomArticle[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<NewsroomArticleInput>(buildEmptyForm);
  const [saving, setSaving] = useState(false);
  const [formErrors, setFormErrors] = useState<string[]>([]);
  const [statusNotice, setStatusNotice] = useState<string | null>(null);
  const [pendingDeleteId, setPendingDeleteId] = useState<string | null>(null);
  const [busyArticleId, setBusyArticleId] = useState<string | null>(null);

  const loadArticles = useCallback(async () => {
    setLoading(true);
    setLoadError(null);
    try {
      const items = await fetchAdminNewsroomArticles();
      setArticles(items);
    } catch (err) {
      setLoadError(
        err instanceof Error
          ? err.message
          : 'Meldungen konnten nicht aus Firestore geladen werden.'
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadArticles();
  }, [loadArticles]);

  const publishedCount = useMemo(
    () => articles.filter((a) => a.published).length,
    [articles]
  );

  const resetForm = () => {
    setEditingId(null);
    setForm(buildEmptyForm());
    setFormErrors([]);
  };

  const handleStartEdit = (article: NewsroomArticle) => {
    setEditingId(article.id);
    setForm(articleToForm(article));
    setFormErrors([]);
    setStatusNotice(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleVocabChange = (
    index: number,
    field: 'de' | 'ar',
    value: string
  ) => {
    setForm((prev) => {
      const nextVocab = prev.vocabulary.map((pair, idx) =>
        idx === index ? { ...pair, [field]: value } : pair
      );
      return { ...prev, vocabulary: nextVocab };
    });
  };

  const handleAddVocabRow = () => {
    setForm((prev) => {
      if (prev.vocabulary.length >= NEWSROOM_FIELD_LIMITS.vocabMax) return prev;
      return { ...prev, vocabulary: [...prev.vocabulary, { de: '', ar: '' }] };
    });
  };

  const handleRemoveVocabRow = (index: number) => {
    setForm((prev) => {
      if (prev.vocabulary.length <= NEWSROOM_FIELD_LIMITS.vocabMin) return prev;
      return {
        ...prev,
        vocabulary: prev.vocabulary.filter((_, idx) => idx !== index),
      };
    });
  };

  const handleSourceBrandChange = (nextBrand: NewsroomSourceBrand) => {
    const nextMeta = getNewsroomSourceBrandMeta(nextBrand);
    setForm((prev) => {
      const prevMeta = getNewsroomSourceBrandMeta(prev.sourceBrand ?? 'gogermany');
      const isDefaultName =
        !prev.sourceName.trim() || prev.sourceName.trim() === prevMeta.defaultSourceName;
      const isDefaultUrl =
        !prev.sourceUrl.trim() || prev.sourceUrl.trim() === prevMeta.defaultSourceUrl;
      return {
        ...prev,
        sourceBrand: nextBrand,
        sourceName: isDefaultName ? nextMeta.defaultSourceName : prev.sourceName,
        sourceUrl: isDefaultUrl ? nextMeta.defaultSourceUrl : prev.sourceUrl,
      };
    });
  };

  const handleCategoryChange = (nextCategory: NewsroomCategoryId) => {
    const examBrandMap: Partial<Record<NewsroomCategoryId, NewsroomSourceBrand>> = {
      'telc-pruefungen': 'telc',
      'goethe-zertifikat': 'goethe-institut',
      oesd: 'oesd',
    };
    const suggestedBrand = examBrandMap[nextCategory];
    setForm((prev) => {
      if (!suggestedBrand) {
        return { ...prev, category: nextCategory };
      }
      const prevMeta = getNewsroomSourceBrandMeta(prev.sourceBrand ?? 'gogermany');
      const nextMeta = getNewsroomSourceBrandMeta(suggestedBrand);
      const isDefaultName =
        !prev.sourceName.trim() || prev.sourceName.trim() === prevMeta.defaultSourceName;
      const isDefaultUrl =
        !prev.sourceUrl.trim() || prev.sourceUrl.trim() === prevMeta.defaultSourceUrl;
      return {
        ...prev,
        category: nextCategory,
        sourceBrand: suggestedBrand,
        sourceName: isDefaultName ? nextMeta.defaultSourceName : prev.sourceName,
        sourceUrl: isDefaultUrl ? nextMeta.defaultSourceUrl : prev.sourceUrl,
      };
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatusNotice(null);
    const validation = validateNewsroomArticleInput(form);
    if (!validation.valid) {
      setFormErrors(validation.errors);
      return;
    }

    setFormErrors([]);
    setSaving(true);
    try {
      const saved = await saveNewsroomArticle(form, editingId ?? undefined);
      setArticles((prev) => {
        const rest = prev.filter((item) => item.id !== saved.id);
        return [saved, ...rest].sort((a, b) =>
          b.publishedDate.localeCompare(a.publishedDate)
        );
      });
      setStatusNotice(
        editingId
          ? `Meldung „${saved.titleDe}“ wurde aktualisiert und live im Newsroom synchronisiert.`
          : `Neue Meldung „${saved.titleDe}“ wurde erfolgreich gespeichert.`
      );
      resetForm();
    } catch (err) {
      setFormErrors([
        err instanceof Error
          ? err.message
          : 'Meldung konnte nicht gespeichert werden.',
      ]);
    } finally {
      setSaving(false);
    }
  };

  const handleTogglePublished = async (article: NewsroomArticle) => {
    setBusyArticleId(article.id);
    setStatusNotice(null);
    try {
      const updated = await saveNewsroomArticle(
        { ...articleToForm(article), published: !article.published },
        article.id
      );
      setArticles((prev) =>
        prev.map((item) => (item.id === updated.id ? updated : item))
      );
      setStatusNotice(
        updated.published
          ? `Meldung „${updated.titleDe}“ ist jetzt öffentlich im Newsroom sichtbar.`
          : `Meldung „${updated.titleDe}“ wurde als Entwurf ausgeblendet.`
      );
    } catch (err) {
      setLoadError(
        err instanceof Error
          ? err.message
          : 'Status konnte nicht geändert werden.'
      );
    } finally {
      setBusyArticleId(null);
    }
  };

  const handleConfirmDelete = async (article: NewsroomArticle) => {
    setBusyArticleId(article.id);
    setStatusNotice(null);
    try {
      await deleteNewsroomArticle(article.id);
      setArticles((prev) => prev.filter((item) => item.id !== article.id));
      if (editingId === article.id) {
        resetForm();
      }
      setPendingDeleteId(null);
      setStatusNotice(`Meldung „${article.titleDe}“ wurde dauerhaft gelöscht.`);
    } catch (err) {
      setLoadError(
        err instanceof Error
          ? err.message
          : 'Meldung konnte nicht gelöscht werden.'
      );
    } finally {
      setBusyArticleId(null);
    }
  };

  return (
    <section
      data-testid="newsroom-admin-studio"
      className="space-y-6 pb-10"
      aria-label="Newsroom Redaktion – Aktuelles aus Deutschland"
    >
      {/* Top Banner */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-xs flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-amber-800 bg-amber-50 border border-amber-200 px-2.5 py-1 rounded-md">
            <Newspaper className="w-3.5 h-3.5" aria-hidden="true" />
            Redaktion · Prof. Khalid
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
            Newsroom – Aktuelles aus Deutschland verwalten
          </h2>
          <p className="text-sm text-slate-600 max-w-2xl">
            Neue Meldungen erscheinen sofort öffentlich unter{' '}
            <span className="font-bold text-slate-900">/newsroom</span> (ohne Login) – inklusive
            arabischer Einordnung, 3–5 Vokabelpaaren und offiziellem Quellenlink. Zusätzlich bleiben
            die {DEFAULT_NEWSROOM_ARTICLES.length} kuratierten Standardmeldungen aktiv.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <DirectShareLinkButton
            path={PUBLIC_ROUTE_PATHS.newsroom}
            label="Newsroom-Link kopieren"
            variant="light"
          />
          <button
            type="button"
            onClick={() => void loadArticles()}
            disabled={loading}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer disabled:opacity-60"
          >
            <RefreshCw
              className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`}
              aria-hidden="true"
            />
            Aktualisieren
          </button>
        </div>
      </div>

      {/* Prof. Khalid Only: Quellen-Radar (telc-Meldungen & Google Alerts) */}
      {showSourceRadar && <TelcSourceRadarBox />}

      {/* Sub-navigation: telc-Meldungen Schnell-Erfassung vs. Newsroom-Beiträge (inkl. telc / Goethe / ÖSD) */}
      <div
        role="tablist"
        aria-label="Newsroom Redaktionsbereiche"
        className="flex flex-wrap items-center gap-2 rounded-2xl border border-slate-200 bg-white p-2 shadow-xs"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeSubTab === 'telc'}
          data-testid="newsroom-admin-tab-telc"
          onClick={() => setActiveSubTab('telc')}
          className={`inline-flex min-h-[40px] items-center gap-2 rounded-xl px-4 py-2 text-xs sm:text-sm font-extrabold transition-colors cursor-pointer ${
            activeSubTab === 'telc'
              ? 'bg-red-600 text-white shadow-xs'
              : 'text-slate-700 hover:bg-slate-100'
          }`}
        >
          <span
            className={`rounded px-1.5 py-0.5 font-mono text-[10px] font-black ${
              activeSubTab === 'telc'
                ? 'bg-white/20 text-white'
                : 'bg-red-100 text-red-700'
            }`}
          >
            telc
          </span>
          <span>telc-Meldungen (Schnell-Erfassung · Entwurf → Freigabe)</span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeSubTab === 'articles'}
          data-testid="newsroom-admin-tab-articles"
          onClick={() => setActiveSubTab('articles')}
          className={`inline-flex min-h-[40px] items-center gap-2 rounded-xl px-4 py-2 text-xs sm:text-sm font-extrabold transition-colors cursor-pointer ${
            activeSubTab === 'articles'
              ? 'bg-slate-900 text-amber-300 shadow-xs'
              : 'text-slate-700 hover:bg-slate-100'
          }`}
        >
          <Newspaper className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>Newsroom-Beiträge (telc, Goethe, ÖSD & Deutschland)</span>
        </button>
      </div>

      {activeSubTab === 'telc' ? (
        <TelcBulletinQuickEntryPanel />
      ) : (
        <>
      {statusNotice && (
        <div
          role="status"
          data-testid="newsroom-admin-status"
          className="flex items-center justify-between gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-900"
        >
          <span className="inline-flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" aria-hidden="true" />
            {statusNotice}
          </span>
          <button
            type="button"
            onClick={() => setStatusNotice(null)}
            aria-label="Meldung schließen"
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
        {/* Left/Top: Create / Edit Form */}
        <form
          onSubmit={handleSubmit}
          data-testid="newsroom-admin-form"
          className="xl:col-span-7 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-xs space-y-5"
        >
          <div className="flex items-center justify-between gap-3 border-b border-slate-100 pb-3.5">
            <div>
              <h3 className="text-lg font-extrabold text-slate-900">
                {editingId ? 'Meldung bearbeiten' : 'Neue Newsroom-Meldung erstellen'}
              </h3>
              <p className="text-xs text-slate-500">
                Alle Felder werden vor dem Veröffentlichen automatisch geprüft.
              </p>
            </div>
            {editingId && (
              <button
                type="button"
                onClick={resetForm}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" aria-hidden="true" />
                Abbrechen
              </button>
            )}
          </div>

          {formErrors.length > 0 && (
            <div
              role="alert"
              data-testid="newsroom-admin-validation-errors"
              className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-semibold text-red-900 space-y-1"
            >
              {formErrors.map((errMsg, idx) => (
                <p key={idx} className="flex items-start gap-1.5">
                  <AlertCircle className="w-3.5 h-3.5 text-red-600 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{errMsg}</span>
                </p>
              ))}
            </div>
          )}

          {/* Row 1: Category, Level, Date */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
            <div>
              <label
                htmlFor="news-category"
                className="block text-xs font-bold text-slate-700 mb-1"
              >
                Kategorie *
              </label>
              <select
                id="news-category"
                data-testid="newsroom-admin-category"
                value={form.category}
                onChange={(e) =>
                  handleCategoryChange(e.target.value as NewsroomCategoryId)
                }
                className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-900 focus:outline-none focus:border-red-600"
              >
                {EDITABLE_CATEGORIES.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.labelDe}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="news-level"
                className="block text-xs font-bold text-slate-700 mb-1"
              >
                Sprachniveau *
              </label>
              <select
                id="news-level"
                value={form.level}
                onChange={(e) =>
                  setForm((prev) => ({
                    ...prev,
                    level: e.target.value as NewsroomLevel,
                  }))
                }
                className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-900 focus:outline-none focus:border-red-600"
              >
                {VALID_NEWSROOM_LEVELS.map((lvl) => (
                  <option key={lvl} value={lvl}>
                    Niveau {lvl}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="news-date"
                className="block text-xs font-bold text-slate-700 mb-1"
              >
                Datum *
              </label>
              <input
                id="news-date"
                type="date"
                value={form.publishedDate}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, publishedDate: e.target.value }))
                }
                className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-900 focus:outline-none focus:border-red-600"
                required
              />
            </div>
          </div>

          {/* German Headline */}
          <div>
            <label
              htmlFor="news-title-de"
              className="block text-xs font-bold text-slate-700 mb-1"
            >
              Deutsche Überschrift * (max. {NEWSROOM_FIELD_LIMITS.titleDeMax} Zeichen)
            </label>
            <input
              id="news-title-de"
              type="text"
              maxLength={NEWSROOM_FIELD_LIMITS.titleDeMax}
              value={form.titleDe}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, titleDe: e.target.value }))
              }
              placeholder="z. B. Chancenkarte 2026: Neue Tipps für Bewerber aus Marokko"
              className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-semibold text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-red-600"
              required
            />
          </div>

          {/* German Summary */}
          <div>
            <label
              htmlFor="news-summary-de"
              className="block text-xs font-bold text-slate-700 mb-1"
            >
              Prägnante Zusammenfassung (Deutsch) *
            </label>
            <textarea
              id="news-summary-de"
              rows={4}
              maxLength={NEWSROOM_FIELD_LIMITS.summaryDeMax}
              value={form.summaryDe}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, summaryDe: e.target.value }))
              }
              placeholder="Klarer, gut verständlicher Nachrichtentext (A2–B2) mit den wichtigsten Fakten für Deutschlernende..."
              className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-red-600"
              required
            />
          </div>

          {/* Arabic Context */}
          <div>
            <label
              htmlFor="news-context-ar"
              className="block text-xs font-bold text-slate-700 mb-1"
            >
              Kurze arabische Einordnung (RTL) *
            </label>
            <textarea
              id="news-context-ar"
              rows={3}
              dir="rtl"
              lang="ar"
              maxLength={NEWSROOM_FIELD_LIMITS.contextArMax}
              value={form.contextAr}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, contextAr: e.target.value }))
              }
              placeholder="ملخص قصير ومفيد بالعربية لمساعدة المتعلمين على فهم السياق بسرعة..."
              className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-red-600 text-right"
              required
            />
          </div>

          {/* Vocabulary 3-5 pairs */}
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div>
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-800">
                  Wichtige Vokabeln (Deutsch – Arabisch) *
                </h4>
                <p className="text-[11px] text-slate-500">
                  Mindestens {NEWSROOM_FIELD_LIMITS.vocabMin}, maximal{' '}
                  {NEWSROOM_FIELD_LIMITS.vocabMax} Vokabelpaare.
                </p>
              </div>
              {form.vocabulary.length < NEWSROOM_FIELD_LIMITS.vocabMax && (
                <button
                  type="button"
                  onClick={handleAddVocabRow}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-bold text-slate-800 hover:bg-slate-100 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                  Vokabel hinzufügen
                </button>
              )}
            </div>

            <div className="space-y-2">
              {form.vocabulary.map((pair, idx) => (
                <div
                  key={idx}
                  className="grid grid-cols-1 sm:grid-cols-[1fr_1fr_auto] gap-2 items-center"
                >
                  <input
                    type="text"
                    value={pair.de}
                    onChange={(e) => handleVocabChange(idx, 'de', e.target.value)}
                    aria-label={`Vokabel ${idx + 1} Deutsch`}
                    placeholder={`Deutsch #${idx + 1} (z. B. die Fachkraft)`}
                    className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-red-600"
                  />
                  <input
                    type="text"
                    dir="rtl"
                    lang="ar"
                    value={pair.ar}
                    onChange={(e) => handleVocabChange(idx, 'ar', e.target.value)}
                    aria-label={`Vokabel ${idx + 1} Arabisch`}
                    placeholder={`العربية #${idx + 1} (مثلاً: اليد العاملة المؤهلة)`}
                    className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-red-600 text-right"
                  />
                  <button
                    type="button"
                    onClick={() => handleRemoveVocabRow(idx)}
                    disabled={form.vocabulary.length <= NEWSROOM_FIELD_LIMITS.vocabMin}
                    aria-label={`Vokabelzeile ${idx + 1} entfernen`}
                    className="p-2 rounded-lg border border-slate-200 bg-white text-slate-500 hover:text-red-700 hover:border-red-200 disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed"
                  >
                    <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Source / Broadcaster Dropdown + Official Source Fields */}
          <div className="space-y-3.5 rounded-xl border border-slate-200 bg-slate-50/70 p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-800">
                Quelle / Sender & Titelbild
              </h4>
              <NewsroomSourceBadge
                brand={form.sourceBrand ?? 'gogermany'}
                sourceUrl={form.sourceUrl || 'https://www.gogermany.club/newsroom'}
                sourceName={form.sourceName}
                compact
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label
                  htmlFor="news-source-brand"
                  className="block text-xs font-bold text-slate-700 mb-1"
                >
                  Quelle / Sender *
                </label>
                <select
                  id="news-source-brand"
                  data-testid="newsroom-admin-source-brand"
                  value={form.sourceBrand ?? 'gogermany'}
                  onChange={(e) =>
                    handleSourceBrandChange(e.target.value as NewsroomSourceBrand)
                  }
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-900 focus:outline-none focus:border-red-600"
                >
                  {NEWSROOM_SOURCE_BRANDS.map((brand) => (
                    <option key={brand.id} value={brand.id}>
                      {brand.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="news-source-name"
                  className="block text-xs font-bold text-slate-700 mb-1"
                >
                  Anzeigename Quelle *
                </label>
                <input
                  id="news-source-name"
                  type="text"
                  maxLength={NEWSROOM_FIELD_LIMITS.sourceNameMax}
                  value={form.sourceName}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, sourceName: e.target.value }))
                  }
                  placeholder="z. B. tagesschau.de, dw.com"
                  className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm font-semibold text-slate-900 focus:outline-none focus:border-red-600"
                  required
                />
              </div>

              <div>
                <label
                  htmlFor="news-source-url"
                  className="block text-xs font-bold text-slate-700 mb-1"
                >
                  Quellen-URL (https://...) *
                </label>
                <input
                  id="news-source-url"
                  type="url"
                  maxLength={NEWSROOM_FIELD_LIMITS.sourceUrlMax}
                  value={form.sourceUrl}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, sourceUrl: e.target.value }))
                  }
                  placeholder="https://www.tagesschau.de/..."
                  className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 focus:outline-none focus:border-red-600"
                  required
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="news-image-url"
                className="block text-xs font-bold text-slate-700 mb-1"
              >
                Bild-URL (optional, 16:9)
              </label>
              <input
                id="news-image-url"
                data-testid="newsroom-admin-image-url"
                type="url"
                maxLength={NEWSROOM_FIELD_LIMITS.imageUrlMax}
                value={form.imageUrl ?? ''}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, imageUrl: e.target.value }))
                }
                placeholder="Optional: https://... (leer lassen für passendes GoGermany-Themenbild)"
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-red-600"
              />
            </div>
          </div>

          {/* Published Toggle + Save */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-slate-100">
            <label className="inline-flex items-center gap-2.5 text-sm font-bold text-slate-800 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={form.published !== false}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, published: e.target.checked }))
                }
                className="w-4 h-4 rounded border-slate-300 text-red-600 focus:ring-red-500"
              />
              Sofort öffentlich auf /newsroom anzeigen
            </label>

            <button
              type="submit"
              disabled={saving}
              data-testid="newsroom-admin-save-btn"
              className="inline-flex items-center gap-2 rounded-xl bg-red-600 hover:bg-red-700 text-white px-5 py-2.5 text-sm font-extrabold shadow-xs transition-colors cursor-pointer disabled:opacity-60"
            >
              {saving ? (
                <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
              ) : (
                <Save className="w-4 h-4" aria-hidden="true" />
              )}
              {editingId ? 'Änderungen speichern' : 'Meldung veröffentlichen'}
            </button>
          </div>
        </form>

        {/* Right: Managed Firestore Articles List */}
        <div className="xl:col-span-5 space-y-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-4">
            <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-3">
              <div>
                <h3 className="text-base font-extrabold text-slate-900">
                  Eigene Firestore-Meldungen ({articles.length})
                </h3>
                <p className="text-xs text-slate-500">
                  {publishedCount} veröffentlicht · {articles.length - publishedCount} Entwürfe
                </p>
              </div>
            </div>

            {loading ? (
              <div className="py-10 flex items-center justify-center gap-2 text-sm text-slate-500">
                <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                Lade Meldungen...
              </div>
            ) : articles.length === 0 ? (
              <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-5 text-center space-y-1.5">
                <p className="text-sm font-bold text-slate-700">
                  Noch keine eigenen Meldungen angelegt
                </p>
                <p className="text-xs text-slate-500">
                  Aktuell zeigt /newsroom die {DEFAULT_NEWSROOM_ARTICLES.length} kuratierten
                  Standardmeldungen. Erstelle links eine neue Meldung, um sie sofort oben im
                  Newsroom anzuzeigen.
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {articles.map((article) => {
                  const cat = getNewsroomCategoryLabel(article.category);
                  const isBusy = busyArticleId === article.id;
                  const isDeleting = pendingDeleteId === article.id;
                  return (
                    <article
                      key={article.id}
                      className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-2.5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-bold">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="px-2 py-0.5 rounded bg-slate-900 text-amber-300">
                            {article.level}
                          </span>
                          <span className="px-2 py-0.5 rounded bg-white border border-slate-200 text-slate-700">
                            {cat.de}
                          </span>
                          <span
                            className={`px-2 py-0.5 rounded ${
                              article.published
                                ? 'bg-emerald-100 text-emerald-800'
                                : 'bg-amber-100 text-amber-900'
                            }`}
                          >
                            {article.published ? 'Öffentlich' : 'Entwurf'}
                          </span>
                        </div>
                        <span className="text-slate-500 tabular-nums">
                          {formatGermanNewsDate(article.publishedDate)}
                        </span>
                      </div>

                      <h4 className="text-sm font-extrabold text-slate-900 leading-snug">
                        {article.titleDe}
                      </h4>
                      <p className="text-xs text-slate-600 line-clamp-2">{article.summaryDe}</p>

                      <div className="flex flex-wrap items-center justify-between gap-2 pt-1.5 border-t border-slate-200/80">
                        <a
                          href={article.sourceUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[11px] font-bold text-slate-600 hover:text-red-700"
                        >
                          {article.sourceName}
                          <ExternalLink className="w-3 h-3" aria-hidden="true" />
                        </a>

                        {isDeleting ? (
                          <div className="flex items-center gap-1.5">
                            <span className="text-[11px] font-bold text-red-700">Löschen?</span>
                            <button
                              type="button"
                              disabled={isBusy}
                              onClick={() => void handleConfirmDelete(article)}
                              className="px-2.5 py-1 rounded-lg bg-red-600 text-white text-[11px] font-bold hover:bg-red-700 cursor-pointer disabled:opacity-50"
                            >
                              Ja, löschen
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
                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              disabled={isBusy}
                              onClick={() => handleStartEdit(article)}
                              aria-label={`Meldung ${article.titleDe} bearbeiten`}
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 text-[11px] font-bold cursor-pointer"
                            >
                              <Pencil className="w-3 h-3" aria-hidden="true" />
                              Bearbeiten
                            </button>
                            <button
                              type="button"
                              disabled={isBusy}
                              onClick={() => void handleTogglePublished(article)}
                              aria-label={
                                article.published
                                  ? `Meldung ${article.titleDe} ausblenden`
                                  : `Meldung ${article.titleDe} veröffentlichen`
                              }
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 text-[11px] font-bold cursor-pointer"
                            >
                              {article.published ? (
                                <>
                                  <EyeOff className="w-3 h-3" aria-hidden="true" />
                                  Ausblenden
                                </>
                              ) : (
                                <>
                                  <Eye className="w-3 h-3" aria-hidden="true" />
                                  Live stellen
                                </>
                              )}
                            </button>
                            <button
                              type="button"
                              disabled={isBusy}
                              onClick={() => setPendingDeleteId(article.id)}
                              aria-label={`Meldung ${article.titleDe} löschen`}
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

          <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-4 text-xs text-amber-950 space-y-1">
            <p className="font-extrabold">
              Kuratierte Basis-Meldungen ({DEFAULT_NEWSROOM_ARTICLES.length})
            </p>
            <p className="text-amber-900/90 leading-relaxed">
              Die {DEFAULT_NEWSROOM_ARTICLES.length} vorbefüllten GoGermany-Meldungen (inkl. telc,
              Goethe-Zertifikat, ÖSD sowie Deutschland-Themen) sorgen dafür, dass der Newsroom immer
              professionell gefüllt ist. Alle von dir gespeicherten Meldungen werden automatisch nach
              Datum ganz oben angezeigt.
            </p>
          </div>
        </div>
      </div>
        </>
      )}
    </section>
  );
}
