import {
  ArrowLeft,
  BookOpen,
  Check,
  ExternalLink,
  Link2,
  MessageCircle,
  Newspaper,
  Send,
  Settings2,
  Share2,
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { DEFAULT_NEWSROOM_ARTICLES } from '../../data/newsroomDefaultArticles';
import { DEFAULT_TELC_BULLETINS } from '../../data/telcDefaultBulletins';
import type { PublicVisitorSummary, UserProfile } from '../../types/account';
import type { NewsroomArticle, NewsroomCategoryFilter } from '../../types/newsroom';
import type { TelcBulletin } from '../../types/telcBulletins';
import { fetchPublicNewsroomArticles } from '../../utils/newsroomFirestoreService';
import {
  buildNewsroomShareLinks,
  filterNewsroomArticles,
  formatGermanNewsDate,
  getNewsroomCategoryLabel,
  isExamCategory,
  NEWSROOM_CATEGORIES,
  resolveNewsroomSourceBrand,
} from '../../utils/newsroomLogic';
import { fetchPublicTelcBulletins } from '../../utils/telcBulletinFirestoreService';
import {
  copyDirectLinkToClipboard,
  getCurrentPublicDirectUrl,
  PUBLIC_ROUTE_PATHS,
  syncBrowserPublicPath,
} from '../../utils/publicRouteLogic';
import {
  serializeOsdSelectionToPath,
  type GlobalPrimaryNavId,
  type QuickBadgeId,
} from '../../utils/osdPortalNavigationLogic';
import { DirectShareLinkButton } from '../common/DirectShareLinkButton';
import { FooterVisitorBar } from '../FooterVisitorBar';
import { GoGermanyGlobalNav } from '../navigation/GoGermanyGlobalNav';
import { resolveNewsroomArticleImageSrc } from './newsroomImageAssets';
import { NewsroomSourceBadge } from './NewsroomSourceBadge';
import { TelcBulletinsSection } from './TelcBulletinsSection';

interface NewsroomViewProps {
  currentUser: UserProfile | null;
  visitorSummary: PublicVisitorSummary;
  onBackHome: () => void;
  onOpenLogin: () => void;
  onOpenAdminNewsroom?: () => void;
  onOpenVisitorDetails: () => void;
}

export function NewsroomView({
  currentUser,
  visitorSummary,
  onBackHome,
  onOpenLogin,
  onOpenAdminNewsroom,
  onOpenVisitorDetails,
}: NewsroomViewProps) {
  const isAdmin = currentUser?.role === 'admin';
  const [articles, setArticles] = useState<NewsroomArticle[]>(DEFAULT_NEWSROOM_ARTICLES);
  const [telcBulletins, setTelcBulletins] = useState<TelcBulletin[]>(DEFAULT_TELC_BULLETINS);
  const [loadingRemote, setLoadingRemote] = useState(true);
  const [activeCategory, setActiveCategory] = useState<NewsroomCategoryFilter>('alle');
  const [shareOpen, setShareOpen] = useState(false);
  const [shareCopied, setShareCopied] = useState(false);
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});
  const sharePopoverRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let active = true;
    setLoadingRemote(true);
    void Promise.all([fetchPublicNewsroomArticles(), fetchPublicTelcBulletins()])
      .then(([mergedArticles, mergedBulletins]) => {
        if (active) {
          setArticles(mergedArticles);
          setTelcBulletins(mergedBulletins);
        }
      })
      .finally(() => {
        if (active) {
          setLoadingRemote(false);
        }
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!shareOpen) return;
    const handleClickOutside = (ev: MouseEvent) => {
      if (sharePopoverRef.current && !sharePopoverRef.current.contains(ev.target as Node)) {
        setShareOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [shareOpen]);

  const directUrl = useMemo(
    () => getCurrentPublicDirectUrl(PUBLIC_ROUTE_PATHS.newsroom),
    []
  );
  const shareLinks = useMemo(() => buildNewsroomShareLinks(directUrl), [directUrl]);

  const visibleArticles = useMemo(
    () => filterNewsroomArticles(articles, activeCategory),
    [articles, activeCategory]
  );

  const categoryCounts = useMemo(() => {
    const published = articles.filter((a) => a.published);
    return {
      alle: published.length,
      'telc-pruefungen': published.filter((a) => a.category === 'telc-pruefungen').length,
      'goethe-zertifikat': published.filter((a) => a.category === 'goethe-zertifikat').length,
      oesd: published.filter((a) => a.category === 'oesd').length,
      'ausbildung-arbeit-visum': published.filter((a) => a.category === 'ausbildung-arbeit-visum')
        .length,
      'alltag-gesellschaft': published.filter((a) => a.category === 'alltag-gesellschaft').length,
      'deutsch-lernen': published.filter((a) => a.category === 'deutsch-lernen').length,
    };
  }, [articles]);

  const handleCopySharePopover = async () => {
    const ok = await copyDirectLinkToClipboard(directUrl);
    if (ok) {
      setShareCopied(true);
      window.setTimeout(() => setShareCopied(false), 2200);
    }
  };

  const handleNewsroomPrimaryNav = (navId: GlobalPrimaryNavId) => {
    if (navId === 'newsroom') return;
    if (navId === 'start') {
      onBackHome();
      return;
    }
    if (navId === 'online-kurse') {
      syncBrowserPublicPath(PUBLIC_ROUTE_PATHS.onlineCourses, 'push');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (navId === 'ausbildung-studio') {
      syncBrowserPublicPath(
        serializeOsdSelectionToPath({ kind: 'ausbildung-studio' }),
        'push'
      );
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (navId === 'die-pruefungen') {
      syncBrowserPublicPath(
        serializeOsdSelectionToPath({ kind: 'exams-overview' }),
        'push'
      );
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (navId === 'pruefungen-machen') {
      syncBrowserPublicPath(
        serializeOsdSelectionToPath({
          kind: 'exam-provider',
          provider: 'telc',
          level: 'B1',
        }),
        'push'
      );
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    syncBrowserPublicPath(
      serializeOsdSelectionToPath({ kind: 'level-overview', level: 'A1' }),
      'push'
    );
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNewsroomQuickBadge = (badgeId: QuickBadgeId) => {
    if (badgeId === 'est') {
      syncBrowserPublicPath(PUBLIC_ROUTE_PATHS.placementTest, 'push');
    } else if (badgeId === 'ausbildung-studio') {
      syncBrowserPublicPath(
        serializeOsdSelectionToPath({ kind: 'ausbildung-studio' }),
        'push'
      );
    } else if (badgeId === 'telc' || badgeId === 'goethe' || badgeId === 'oesd') {
      syncBrowserPublicPath(
        serializeOsdSelectionToPath({
          kind: 'exam-provider',
          provider: badgeId,
          level: 'B1',
        }),
        'push'
      );
    } else {
      syncBrowserPublicPath(
        serializeOsdSelectionToPath({ kind: 'level-overview', level: badgeId }),
        'push'
      );
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div
      data-testid="newsroom-public-view"
      className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0F2B5B]"
    >
      {/* Globale GoGermany Mikro-Leiste + Blauer Haupt-Header */}
      <GoGermanyGlobalNav
        currentUser={currentUser}
        activeNavId="newsroom"
        activeQuickBadgeId={null}
        onSelectPrimaryNav={handleNewsroomPrimaryNav}
        onSelectQuickBadge={handleNewsroomQuickBadge}
        onOpenLogin={onOpenLogin}
        onOpenDozentenStudio={onOpenAdminNewsroom}
      />

      {/* Heller Hero-Banner im einheitlichen GoGermany/osd.at-Stil */}
      <section className="w-full border-b border-slate-200 bg-gradient-to-b from-[#EDF2F7] via-[#F4F7FB] to-[#F8FAFC]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-6 sm:py-8 space-y-5">
          {/* Aktionsleiste: Zurück, Link kopieren, Teilen, Admin-Editor */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              data-testid="newsroom-back-home-btn"
              aria-label="Zur Startseite"
              onClick={onBackHome}
              className="inline-flex h-9 items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white hover:border-[#0F2B5B] hover:bg-slate-50 px-3 text-xs font-bold text-[#0F2B5B] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F2B5B]"
            >
              <ArrowLeft className="h-3.5 w-3.5 text-[#0F2B5B]" aria-hidden="true" />
              <span>Startseite</span>
            </button>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <DirectShareLinkButton
                path={PUBLIC_ROUTE_PATHS.newsroom}
                shareTitle="GoGermany.club Newsroom – Aktuelles aus Deutschland"
                variant="light"
                size="sm"
                hideLabelOnMobile
                testId="newsroom-copy-link-btn"
              />

              <div ref={sharePopoverRef} className="relative">
                <button
                  type="button"
                  data-testid="newsroom-share-menu-btn"
                  aria-expanded={shareOpen}
                  aria-label="Newsroom teilen"
                  onClick={() => setShareOpen((prev) => !prev)}
                  className="inline-flex h-9 items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white hover:border-[#0F2B5B] px-3 text-xs font-bold text-[#0F2B5B] transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F2B5B]"
                >
                  <Share2 className="h-3.5 w-3.5 text-[#0F2B5B]" aria-hidden="true" />
                  <span>Teilen</span>
                </button>

                {shareOpen && (
                  <div
                    data-testid="newsroom-share-popover"
                    className="absolute right-0 mt-2 w-60 rounded-xl border border-slate-200 bg-white p-2 shadow-xl z-40"
                  >
                    <p className="px-2.5 py-1.5 text-[11px] font-bold text-slate-500">
                      Direktlink teilen (/newsroom)
                    </p>
                    <a
                      href={shareLinks.whatsapp}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-testid="newsroom-share-whatsapp"
                      className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 transition-colors"
                    >
                      <MessageCircle className="h-4 w-4 text-emerald-600 shrink-0" aria-hidden="true" />
                      <span>Über WhatsApp teilen</span>
                    </a>
                    <a
                      href={shareLinks.telegram}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-testid="newsroom-share-telegram"
                      className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 transition-colors"
                    >
                      <Send className="h-4 w-4 text-sky-600 shrink-0" aria-hidden="true" />
                      <span>Über Telegram teilen</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopySharePopover}
                      className="mt-0.5 flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-xs font-semibold text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
                    >
                      {shareCopied ? (
                        <Check className="h-4 w-4 text-emerald-600 shrink-0" aria-hidden="true" />
                      ) : (
                        <Link2 className="h-4 w-4 text-[#0F2B5B] shrink-0" aria-hidden="true" />
                      )}
                      <span>{shareCopied ? 'Link kopiert!' : 'Link für TikTok / Bio kopieren'}</span>
                    </button>
                  </div>
                )}
              </div>

              {isAdmin && onOpenAdminNewsroom && (
                <button
                  type="button"
                  data-testid="newsroom-open-admin-editor-btn"
                  onClick={onOpenAdminNewsroom}
                  className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-[#EAB308] hover:bg-[#D4AF37] px-3 text-xs font-extrabold text-[#0F2B5B] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Settings2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>Meldungen verwalten</span>
                </button>
              )}
            </div>
          </div>

          {/* Editorial Masthead */}
          <div className="max-w-3xl space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold text-[#9A6F00]">
              <Newspaper className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>GoGermany Redaktion · Öffentlich ohne Anmeldung</span>
            </div>

            <h1 className="font-display text-2xl sm:text-4xl font-black tracking-tight text-[#0F2B5B] leading-[1.12] text-balance">
              Newsroom – Aktuelles aus Deutschland
            </h1>

            <p className="text-sm sm:text-base leading-relaxed text-slate-600">
              Relevante Entwicklungen zu telc, Goethe-Zertifikat, ÖSD, Ausbildung, Arbeit, Visum
              und Alltag in Deutschland – kompakt auf Deutsch erklärt, mit arabischer Einordnung
              und wichtigen Vokabeln.
            </p>

            <p
              dir="rtl"
              lang="ar"
              className="text-sm sm:text-[15px] leading-relaxed font-semibold text-[#0F2B5B] text-right"
            >
              غرفة أخبار GoGermany – أهم مستجدات ألمانيا والامتحانات الرسمية في التكوين المهني،
              العمل، التأشيرة والحياة اليومية، مشروحة بالألمانية مع خلاصة بالعربية وأهم المفردات.
            </p>

            <div
              aria-hidden="true"
              className="pt-1 flex h-[3px] w-36 overflow-hidden rounded-full"
            >
              <span className="flex-1 bg-[#0F172A]" />
              <span className="flex-1 bg-[#DC2626]" />
              <span className="flex-1 bg-[#EAB308]" />
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main className="flex-1 mx-auto w-full max-w-6xl px-4 sm:px-6 py-7 sm:py-10 space-y-8">
        {/* Exclusive top-anchored „telc-Meldungen (Nichts verpassen)“ section */}
        <TelcBulletinsSection
          bulletins={telcBulletins}
          newsroomDirectUrl={directUrl}
        />

        {/* Category Filter Bar (Official German Exams + Germany News) */}
        <nav
          aria-label="Kategorien im Newsroom"
          data-testid="newsroom-category-filters"
          className="flex flex-wrap items-center gap-2 border-y border-slate-200 py-4"
        >
          {NEWSROOM_CATEGORIES.map((cat) => {
            const active = activeCategory === cat.id;
            const count = categoryCounts[cat.id];
            return (
              <button
                key={cat.id}
                type="button"
                data-testid={`newsroom-filter-${cat.id}`}
                aria-pressed={active}
                onClick={() => setActiveCategory(cat.id)}
                className={`inline-flex min-h-[40px] items-center gap-2 rounded-xl border px-3.5 py-2 text-xs sm:text-sm font-bold transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F2B5B] ${
                  active
                    ? 'border-[#0F2B5B] bg-[#0F2B5B] text-white shadow-xs'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-[#0F2B5B]/50 hover:text-[#0F2B5B]'
                }`}
              >
                <span>{cat.labelDe}</span>
                <span
                  className={`font-mono text-[11px] tabular-nums ${
                    active ? 'text-[#EAB308]' : 'text-slate-400'
                  }`}
                >
                  ({count})
                </span>
              </button>
            );
          })}
        </nav>

        {/* Articles Feed */}
        {visibleArticles.length === 0 ? (
          <div
            data-testid="newsroom-empty-state"
            className="rounded-2xl border border-slate-200 bg-white px-6 py-12 text-center space-y-2 shadow-xs"
          >
            <p className="text-base font-bold text-[#0F2B5B]">
              Keine Meldungen in dieser Kategorie gefunden.
            </p>
            <p className="text-sm text-slate-500">
              Wähle „Alle“, um alle aktuellen Prüfungs- und Deutschland-Meldungen anzuzeigen.
            </p>
          </div>
        ) : (
          <section
            aria-label="Aktuelle Meldungen aus Deutschland und Deutschprüfungen"
            data-testid="newsroom-articles-grid"
            className="grid grid-cols-1 lg:grid-cols-2 gap-6"
          >
            {visibleArticles.map((article, idx) => {
              const catLabel = getNewsroomCategoryLabel(article.category);
              const isLead = idx === 0 && visibleArticles.length > 1;
              const isExam = isExamCategory(article.category);
              const brand = resolveNewsroomSourceBrand(
                article.sourceBrand,
                article.sourceName,
                article.sourceUrl
              );
              const coverSrc = resolveNewsroomArticleImageSrc(article);
              const imageFailed = Boolean(brokenImages[article.id]);

              return (
                <article
                  key={article.id}
                  data-testid={`newsroom-card-${article.id}`}
                  className={`group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_2px_10px_rgba(15,43,91,0.05)] hover:border-[#0F2B5B]/40 hover:shadow-md transition-all ${
                    isLead ? 'lg:col-span-2' : ''
                  }`}
                >
                  {/* 16:9 Editorial Header Photo with subtle bottom gradient & clickable source/exam badge */}
                  <div
                    className={`relative w-full overflow-hidden bg-slate-100 ${
                      isLead ? 'aspect-video lg:aspect-[21/9] max-h-[340px]' : 'aspect-video'
                    }`}
                  >
                    {!imageFailed ? (
                      <img
                        src={coverSrc}
                        alt={article.titleDe}
                        loading={idx < 2 ? 'eager' : 'lazy'}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setBrokenImages((prev) => ({ ...prev, [article.id]: true }))
                        }
                        className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                    ) : (
                      <div
                        aria-hidden="true"
                        className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#EDF2F7] to-[#E2E8F0]"
                      >
                        <Newspaper className="h-10 w-10 text-slate-400" />
                      </div>
                    )}

                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0F2B5B]/50 via-transparent to-[#0F2B5B]/20"
                    />

                    {/* Clickable Source / Exam Provider Badge (top-left) */}
                    <div className="absolute top-3 left-3 z-10">
                      <NewsroomSourceBadge
                        brand={brand}
                        sourceUrl={article.sourceUrl}
                        sourceName={article.sourceName}
                        testId={`newsroom-brand-badge-${article.id}`}
                      />
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="flex-1 p-5 sm:p-6">
                    <div
                      className={
                        isLead ? 'grid grid-cols-1 lg:grid-cols-12 gap-6 h-full' : 'space-y-4'
                      }
                    >
                      {/* Editorial Text Column */}
                      <div className={isLead ? 'lg:col-span-7 space-y-4' : 'space-y-4'}>
                        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-slate-500">
                          <time
                            dateTime={article.publishedDate}
                            className="font-mono font-semibold tabular-nums text-slate-600"
                          >
                            {formatGermanNewsDate(article.publishedDate)}
                          </time>
                          <span aria-hidden="true" className="text-slate-300">
                            ·
                          </span>
                          <span className="font-bold text-[#9A6F00]">{catLabel.de}</span>
                          <span aria-hidden="true" className="text-slate-300">
                            ·
                          </span>
                          <span className="font-mono font-bold text-[#C81E1E]">
                            Niveau {article.level}
                          </span>
                        </div>

                        <h2
                          className={`font-display font-extrabold tracking-tight text-[#0F2B5B] leading-snug text-balance ${
                            isLead ? 'text-xl sm:text-2xl' : 'text-lg sm:text-xl'
                          }`}
                        >
                          {article.titleDe}
                        </h2>

                        <p className="text-sm sm:text-[15px] leading-relaxed text-slate-700">
                          {article.summaryDe}
                        </p>

                        <div className="border-t border-slate-100 pt-3">
                          <p
                            dir="rtl"
                            lang="ar"
                            className="text-sm leading-relaxed font-semibold text-[#0F2B5B] text-right"
                          >
                            {article.contextAr}
                          </p>
                        </div>
                      </div>

                      {/* Vocabulary + Official Source Column */}
                      <div
                        className={
                          isLead
                            ? 'lg:col-span-5 lg:border-l lg:border-slate-200 lg:pl-6 flex flex-col justify-between gap-4'
                            : 'border-t border-slate-100 pt-4 space-y-4'
                        }
                      >
                        <div className="space-y-2.5">
                          <div className="flex items-center justify-between gap-2 text-xs font-bold text-[#0F2B5B]">
                            <span className="inline-flex items-center gap-1.5">
                              <BookOpen
                                className="h-3.5 w-3.5 text-[#9A6F00]"
                                aria-hidden="true"
                              />
                              {isExam
                                ? `Prüfungsvokabeln (${article.vocabulary.length})`
                                : `Wichtige Vokabeln (${article.vocabulary.length})`}
                            </span>
                            <span dir="rtl" lang="ar" className="text-slate-500 font-semibold">
                              {isExam ? 'مصطلحات الامتحان' : 'مفردات مهمة'}
                            </span>
                          </div>

                          <dl className="divide-y divide-slate-100 border-y border-slate-200">
                            {article.vocabulary.map((pair, vIdx) => (
                              <div
                                key={`${article.id}-vocab-${vIdx}`}
                                className="flex items-baseline justify-between gap-3 py-2 text-xs sm:text-[13px]"
                              >
                                <dt className="font-bold text-[#0F2B5B]">{pair.de}</dt>
                                <dd
                                  dir="rtl"
                                  lang="ar"
                                  className="text-right font-medium text-slate-600 shrink-0 max-w-[55%]"
                                >
                                  {pair.ar}
                                </dd>
                              </div>
                            ))}
                          </dl>
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                          <span className="text-[11px] font-medium text-slate-500">
                            {isExam ? 'Offizielle Prüfungsseite' : 'Offizielle Quelle'}
                          </span>
                          <a
                            href={article.sourceUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            data-testid={`newsroom-source-link-${article.id}`}
                            className={
                              isExam
                                ? 'inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-slate-300 bg-[#F8FAFC] hover:border-[#0F2B5B] px-3 py-1.5 text-xs font-extrabold text-[#0F2B5B] transition-colors whitespace-nowrap'
                                : 'inline-flex items-center gap-1.5 text-xs font-bold text-[#0F2B5B] hover:text-[#9A6F00] underline decoration-slate-300 underline-offset-4 transition-colors'
                            }
                          >
                            <span>
                              {isExam ? `Zur Prüfungsseite (${article.sourceName})` : article.sourceName}
                            </span>
                            <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </section>
        )}

        {loadingRemote && (
          <p className="text-center text-xs text-slate-500" aria-live="polite">
            Aktuelle Redaktionsmeldungen werden synchronisiert…
          </p>
        )}
      </main>

      <FooterVisitorBar
        variant="light"
        visitorSummary={visitorSummary}
        isAdmin={isAdmin}
        onOpenVisitorDetails={onOpenVisitorDetails}
      />
    </div>
  );
}
