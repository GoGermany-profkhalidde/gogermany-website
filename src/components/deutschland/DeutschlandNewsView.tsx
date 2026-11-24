import {
  Archive,
  Bookmark,
  BookmarkCheck,
  ExternalLink,
  RefreshCw,
  Search,
  Sparkles,
} from 'lucide-react';
import { useState } from 'react';
import { NEWS_CATEGORIES } from '../../data/deutschland/visumAndLifeData';
import type {
  DeutschlandLang,
  DeutschlandNewsArticle,
  NewsCategory,
} from '../../types/deutschlandCenter';
import {
  filterAndSortNews,
  isNewsArticleArchived,
  sanitizeExternalUrl,
} from '../../utils/deutschlandEngine';
import { requestAiNewsSummary } from '../../utils/deutschlandStorage';

interface DeutschlandNewsViewProps {
  lang: DeutschlandLang;
  articles: DeutschlandNewsArticle[];
  loading: boolean;
  liveCount: number;
  fetchedAt: string | null;
  savedNewsIds: string[];
  onToggleSaveNews: (id: string) => void;
  onRefresh: () => void;
}

export function DeutschlandNewsView({
  lang,
  articles,
  loading,
  liveCount,
  fetchedAt,
  savedNewsIds,
  onToggleSaveNews,
  onRefresh,
}: DeutschlandNewsViewProps) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<NewsCategory | 'Alle'>('Alle');
  const [includeArchive, setIncludeArchive] = useState(false);
  const [aiSummaries, setAiSummaries] = useState<
    Record<
      string,
      { loading: boolean; text?: string; takeaways?: string[]; disclaimer?: string; error?: string }
    >
  >({});

  const filtered = filterAndSortNews(articles, {
    query,
    category,
    includeArchive,
  });

  const handleSummarize = async (article: DeutschlandNewsArticle) => {
    setAiSummaries((prev) => ({ ...prev, [article.id]: { loading: true } }));
    try {
      const res = await requestAiNewsSummary({
        title: article.title,
        summary: article.summaryDe,
        sourceName: article.sourceName,
        lang,
      });
      setAiSummaries((prev) => ({
        ...prev,
        [article.id]: {
          loading: false,
          text: res.summaryText,
          takeaways: res.keyTakeaways,
          disclaimer: res.disclaimer,
        },
      }));
    } catch (err) {
      setAiSummaries((prev) => ({
        ...prev,
        [article.id]: {
          loading: false,
          error: err instanceof Error ? err.message : 'Zusammenfassung nicht verfügbar.',
        },
      }));
    }
  };

  const formatDate = (iso: string) => {
    const ts = Date.parse(iso);
    if (Number.isNaN(ts)) return iso;
    return new Date(ts).toLocaleDateString(lang === 'ar' ? 'ar-MA' : 'de-DE', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
  };

  return (
    <section aria-labelledby="news-heading" className="space-y-6">
      <div className="flex flex-col gap-4 border-b border-slate-200 pb-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#B8860B]">
            {lang === 'ar'
              ? 'أخبار ألمانيا والمستجدات الرسمية'
              : 'Offizielle Meldungen & Nachrichten'}
          </p>
          <h2 id="news-heading" className="mt-1 text-2xl font-bold text-[#111E36] sm:text-3xl">
            {lang === 'ar' ? 'أخبار ألمانيا' : 'Deutschland-Nachrichten'}
          </h2>
          <p className="mt-1.5 max-w-2xl text-sm text-slate-600">
            {lang === 'ar'
              ? 'مستجدات موثوقة من المصادر الرسمية الألمانية حول التأشيرات والتكوين المهني وسوق العمل والدراسة.'
              : 'Aktuelle und geprüfte Informationen aus seriösen deutschen Quellen zu Ausbildung, Arbeitsmarkt, Studium, Visa und Gesetzen.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="text-xs text-slate-500">
            {liveCount > 0
              ? `${liveCount} Live-Feed-Meldungen`
              : 'Verifizierte offizielle Meldungen'}
            {fetchedAt ? ` · Stand ${formatDate(fetchedAt)}` : ''}
          </div>
          <button
            type="button"
            onClick={onRefresh}
            disabled={loading}
            className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm font-semibold text-[#111E36] transition hover:bg-slate-50 disabled:opacity-60"
          >
            <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} aria-hidden="true" />
            {lang === 'ar' ? 'تحديث' : 'Aktualisieren'}
          </button>
        </div>
      </div>

      {/* Search & Category Controls */}
      <div className="grid gap-3 rounded-xl border border-slate-200 bg-white p-4 sm:grid-cols-12">
        <div className="relative sm:col-span-5">
          <label htmlFor="news-search" className="sr-only">
            Nachrichten durchsuchen
          </label>
          <Search
            className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            id="news-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              lang === 'ar'
                ? 'ابحث عن التأشيرة، بطاقة الفرص، التكوين...'
                : 'Suche nach Visum, Chancenkarte, Ausbildung, Studium...'
            }
            className="w-full rounded-lg border border-slate-300 bg-white py-2 pr-3 pl-9 text-sm text-slate-900 focus:border-[#111E36] focus:outline-none"
          />
        </div>

        <div className="sm:col-span-4">
          <label htmlFor="news-category" className="sr-only">
            Kategorie wählen
          </label>
          <select
            id="news-category"
            value={category}
            onChange={(e) => setCategory(e.target.value as NewsCategory | 'Alle')}
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-[#111E36] focus:outline-none"
          >
            <option value="Alle">
              {lang === 'ar' ? 'جميع التصنيفات (13)' : 'Alle 13 Kategorien'}
            </option>
            {NEWS_CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-center justify-end sm:col-span-3">
          <label className="inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-slate-700">
            <input
              type="checkbox"
              checked={includeArchive}
              onChange={(e) => setIncludeArchive(e.target.checked)}
              className="h-4 w-4 rounded border-slate-300 text-[#111E36] focus:ring-[#111E36]"
            />
            <Archive className="h-4 w-4 text-slate-500" aria-hidden="true" />
            <span>{lang === 'ar' ? 'إظهار الأرشيف' : 'Archiv einschließen'}</span>
          </label>
        </div>
      </div>

      {/* Results List */}
      {filtered.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-white p-8 text-center">
          <p className="text-sm font-medium text-slate-700">
            Keine Meldungen für diesen Filter gefunden.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setCategory('Alle');
              setIncludeArchive(true);
            }}
            className="mt-3 rounded-lg bg-[#111E36] px-4 py-2 text-sm font-semibold text-white hover:bg-[#1B2B4B]"
          >
            Filter zurücksetzen
          </button>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {filtered.map((article) => {
            const safeUrl = sanitizeExternalUrl(article.sourceUrl);
            const isArchived = isNewsArticleArchived(article.publishedAt);
            const isSaved = savedNewsIds.includes(article.id);
            const aiState = aiSummaries[article.id];

            return (
              <article
                key={article.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 transition hover:border-slate-300"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                    <span className="font-semibold text-[#111E36]">{article.category}</span>
                    <div className="flex items-center gap-2">
                      {isArchived && (
                        <span className="font-semibold text-amber-700">
                          Ältere Meldung (Archiv)
                        </span>
                      )}
                      <time dateTime={article.publishedAt}>{formatDate(article.publishedAt)}</time>
                    </div>
                  </div>

                  <h3 className="mt-2 text-lg font-bold leading-snug text-[#111E36]">
                    {article.title}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-slate-700">
                    {lang === 'ar' && article.summaryAr ? article.summaryAr : article.summaryDe}
                  </p>

                  {aiState && (
                    <div className="mt-4 rounded-lg border border-slate-200 bg-slate-50 p-3.5 text-sm">
                      <p className="text-xs font-semibold uppercase tracking-wide text-[#111E36]">
                        KI-Zusammenfassung (auf Basis der Originalquelle)
                      </p>
                      {aiState.loading ? (
                        <p className="mt-1.5 text-slate-600">Wird sachlich zusammengefasst...</p>
                      ) : aiState.error ? (
                        <p className="mt-1.5 text-red-700">{aiState.error}</p>
                      ) : (
                        <>
                          <p className="mt-1.5 leading-relaxed text-slate-800">{aiState.text}</p>
                          {aiState.takeaways && aiState.takeaways.length > 0 && (
                            <ul className="mt-2 list-disc space-y-1 pl-4 text-xs text-slate-700">
                              {aiState.takeaways.map((t, i) => (
                                <li key={i}>{t}</li>
                              ))}
                            </ul>
                          )}
                          {aiState.disclaimer && (
                            <p className="mt-2 text-[11px] text-slate-500">{aiState.disclaimer}</p>
                          )}
                        </>
                      )}
                    </div>
                  )}
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3">
                  <span className="text-xs font-medium text-slate-500">
                    Quelle: <strong className="text-slate-700">{article.sourceName}</strong>
                  </span>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onToggleSaveNews(article.id)}
                      aria-label={
                        isSaved
                          ? `Meldung „${article.title}“ aus Merkliste entfernen`
                          : `Meldung „${article.title}“ speichern`
                      }
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                    >
                      {isSaved ? (
                        <BookmarkCheck className="h-3.5 w-3.5 text-[#B8860B]" aria-hidden="true" />
                      ) : (
                        <Bookmark className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                      {isSaved ? 'Gespeichert' : 'Merken'}
                    </button>

                    <button
                      type="button"
                      onClick={() => void handleSummarize(article)}
                      disabled={aiState?.loading}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-semibold text-[#111E36] hover:bg-slate-50 disabled:opacity-60"
                    >
                      <Sparkles className="h-3.5 w-3.5 text-[#B8860B]" aria-hidden="true" />
                      {lang === 'ar' ? 'ملخص ذكي' : 'KI-Kurzfassung'}
                    </button>

                    {safeUrl && (
                      <a
                        href={safeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[#111E36] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#1B2B4B]"
                      >
                        {lang === 'ar' ? 'المصدر الأصلي' : 'Originalquelle'}
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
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
