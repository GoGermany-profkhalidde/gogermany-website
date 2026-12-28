import {
  ArrowLeft,
  BookOpen,
  Check,
  ExternalLink,
  Link2,
  LogIn,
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
    if (navId === 'pruefungen') {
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
      className="min-h-screen flex flex-col bg-[#0F172A] text-slate-100"
    >
      {/* Globale GoGermany Navigation + ÖSD-Schnell-Auswahl-Leiste */}
      <GoGermanyGlobalNav
        currentUser={currentUser}
        activeNavId="newsroom"
        activeQuickBadgeId={null}
        onSelectPrimaryNav={handleNewsroomPrimaryNav}
        onSelectQuickBadge={handleNewsroomQuickBadge}
        onOpenLogin={onOpenLogin}
        onOpenDozentenStudio={onOpenAdminNewsroom}
      />

      {/* Main Content */}
      <main className="flex-1 mx-auto w-full max-w-6xl px-4 sm:px-6 py-7 sm:py-10 space-y-8">
        {/* Newsroom-Aktionsleiste (Zurück, Link kopieren, Teilen, Admin-Editor) */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            data-testid="newsroom-back-home-btn"
            aria-label="Zur Startseite"
            onClick={onBackHome}
            className="inline-flex h-9 items-center justify-center gap-1.5 rounded-xl border border-white/12 bg-white/[0.05] hover:bg-white/10 hover:border-[#FBBF24]/50 px-3 text-xs font-bold text-slate-200 hover:text-white transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBBF24]"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-[#FBBF24]" aria-hidden="true" />
            <span>Startseite</span>
          </button>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <DirectShareLinkButton
              path={PUBLIC_ROUTE_PATHS.newsroom}
              shareTitle="GoGermany Newsroom – Aktuelles aus Deutschland"
              variant="dark"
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
                className="inline-flex h-9 items-center justify-center gap-1.5 rounded-xl border border-white/14 bg-white/[0.06] hover:bg-white/12 hover:border-[#FBBF24]/55 px-3 text-xs font-bold text-slate-200 hover:text-white transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBBF24]"
              >
                <Share2 className="h-3.5 w-3.5 text-[#FBBF24]" aria-hidden="true" />
                <span>Teilen</span>
              </button>

              {shareOpen && (
                <div
                  data-testid="newsroom-share-popover"
                  className="absolute right-0 mt-2 w-60 rounded-xl border border-white/15 bg-[#0B1426] p-2 shadow-2xl z-40"
                >
                  <p className="px-2.5 py-1.5 text-[11px] font-bold text-slate-400">
                    Direktlink teilen (/newsroom)
                  </p>
                  <a
                    href={shareLinks.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid="newsroom-share-whatsapp"
                    className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-xs font-semibold text-slate-100 hover:bg-white/10 transition-colors"
                  >
                    <MessageCircle className="h-4 w-4 text-emerald-400 shrink-0" aria-hidden="true" />
                    <span>Über WhatsApp teilen</span>
                  </a>
                  <a
                    href={shareLinks.telegram}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid="newsroom-share-telegram"
                    className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-xs font-semibold text-slate-100 hover:bg-white/10 transition-colors"
                  >
                    <Send className="h-4 w-4 text-sky-400 shrink-0" aria-hidden="true" />
                    <span>Über Telegram teilen</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopySharePopover}
                    className="mt-0.5 flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-xs font-semibold text-slate-100 hover:bg-white/10 transition-colors cursor-pointer"
                  >
                    {shareCopied ? (
                      <Check className="h-4 w-4 text-emerald-400 shrink-0" aria-hidden="true" />
                    ) : (
                      <Link2 className="h-4 w-4 text-[#FBBF24] shrink-0" aria-hidden="true" />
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
                className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-[#FBBF24]/50 bg-[#FBBF24]/15 hover:bg-[#FBBF24]/25 px-3 text-xs font-extrabold text-[#FBBF24] transition-colors cursor-pointer whitespace-nowrap"
              >
                <Settings2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>Meldungen verwalten</span>
              </button>
            )}
          </div>
        </div>
        {/* Editorial Masthead */}
        <section className="max-w-3xl space-y-3.5">
          <div className="flex items-center gap-2 text-xs font-bold text-[#FBBF24]">
            <Newspaper className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>GoGermany Redaktion · Öffentlich ohne Anmeldung</span>
          </div>

          <h1 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-black tracking-tight text-white leading-[1.12] text-balance">
            Newsroom – Aktuelles aus Deutschland
          </h1>

          <p className="text-sm sm:text-base leading-relaxed text-slate-300">
            Relevante Entwicklungen zu Ausbildung, Arbeit, Visum, Alltag und Sprache in Deutschland
            – kompakt auf Deutsch erklärt, mit arabischer Einordnung und wichtigen Vokabeln für
            dein Sprachniveau.
          </p>

          <p
            dir="rtl"
            lang="ar"
            className="text-sm sm:text-[15px] leading-relaxed font-medium text-[#FBBF24]/90 text-right"
          >
            غرفة أخبار GoGermany – أهم مستجدات ألمانيا في التكوين المهني، العمل، التأشيرة والحياة
            اليومية، مشروحة بالألمانية مع خلاصة بالعربية وأهم المفردات لكل خبر.
          </p>

          {/* Signature Schwarz-Rot-Gold hairline */}
          <div
            aria-hidden="true"
            className="pt-1 flex h-[3px] w-36 overflow-hidden rounded-full"
          >
            <span className="flex-1 bg-slate-500" />
            <span className="flex-1 bg-[#EF4444]" />
            <span className="flex-1 bg-[#FBBF24]" />
          </div>
        </section>

        {/* Exclusive top-anchored „telc-Meldungen (Nichts verpassen)“ section */}
        <TelcBulletinsSection
          bulletins={telcBulletins}
          newsroomDirectUrl={directUrl}
        />

        {/* Category Filter Bar (Official German Exams + Germany News) */}
        <nav
          aria-label="Kategorien im Newsroom"
          data-testid="newsroom-category-filters"
          className="flex flex-wrap items-center gap-2 border-y border-white/10 py-4"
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
                className={`inline-flex min-h-[40px] items-center gap-2 rounded-xl border px-3.5 py-2 text-xs sm:text-sm font-bold transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBBF24] ${
                  active
                    ? 'border-[#FBBF24] bg-[#FBBF24] text-[#0B1120] shadow-[0_6px_18px_rgba(251,191,36,0.22)]'
                    : 'border-white/12 bg-slate-900/80 text-slate-200 hover:border-[#FBBF24]/50 hover:text-white'
                }`}
              >
                <span>{cat.labelDe}</span>
                <span
                  className={`font-mono text-[11px] tabular-nums ${
                    active ? 'text-[#0B1120]/80' : 'text-slate-400'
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
            className="rounded-2xl border border-white/10 bg-slate-900/70 px-6 py-12 text-center space-y-2"
          >
            <p className="text-base font-bold text-white">
              Keine Meldungen in dieser Kategorie gefunden.
            </p>
            <p className="text-sm text-slate-400">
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
                  className={`group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-slate-900/85 hover:border-[#FBBF24]/45 transition-colors ${
                    isLead ? 'lg:col-span-2' : ''
                  }`}
                >
                  {/* 16:9 Editorial Header Photo with subtle dark bottom gradient & clickable source/exam badge */}
                  <div
                    className={`relative w-full overflow-hidden bg-slate-950 ${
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
                        className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#0F172A] via-[#1E293B] to-[#0B1120]"
                      >
                        <Newspaper className="h-10 w-10 text-[#FBBF24]/35" />
                      </div>
                    )}

                    {/* Measured bottom dark gradient scrim for smooth transition into card body */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-slate-950/25"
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
                        {/* Clean unboxed metadata strip: Date · Category · CEFR Level */}
                        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-slate-400">
                          <time
                            dateTime={article.publishedDate}
                            className="font-mono font-semibold tabular-nums text-slate-300"
                          >
                            {formatGermanNewsDate(article.publishedDate)}
                          </time>
                          <span aria-hidden="true" className="text-slate-600">
                            ·
                          </span>
                          <span className="font-semibold text-[#FBBF24]">{catLabel.de}</span>
                          <span aria-hidden="true" className="text-slate-600">
                            ·
                          </span>
                          <span className="font-mono font-bold text-[#F87171]">
                            Niveau {article.level}
                          </span>
                        </div>

                        {/* German Headline */}
                        <h2
                          className={`font-display font-extrabold tracking-tight text-white leading-snug text-balance ${
                            isLead ? 'text-xl sm:text-2xl' : 'text-lg sm:text-xl'
                          }`}
                        >
                          {article.titleDe}
                        </h2>

                        {/* German Summary */}
                        <p className="text-sm sm:text-[15px] leading-relaxed text-slate-200">
                          {article.summaryDe}
                        </p>

                        {/* Compact Arabic Contextual Note */}
                        <div className="border-t border-white/10 pt-3">
                          <p
                            dir="rtl"
                            lang="ar"
                            className="text-sm leading-relaxed font-medium text-[#FBBF24]/95 text-right"
                          >
                            {article.contextAr}
                          </p>
                        </div>
                      </div>

                      {/* Vocabulary + Official Source Column */}
                      <div
                        className={
                          isLead
                            ? 'lg:col-span-5 lg:border-l lg:border-white/10 lg:pl-6 flex flex-col justify-between gap-4'
                            : 'border-t border-white/10 pt-4 space-y-4'
                        }
                      >
                        {/* 3–5 Important DE–AR Vocabulary Pairs */}
                        <div className="space-y-2.5">
                          <div className="flex items-center justify-between gap-2 text-xs font-bold text-slate-300">
                            <span className="inline-flex items-center gap-1.5">
                              <BookOpen
                                className="h-3.5 w-3.5 text-[#FBBF24]"
                                aria-hidden="true"
                              />
                              {isExam
                                ? `Prüfungsvokabeln (${article.vocabulary.length})`
                                : `Wichtige Vokabeln (${article.vocabulary.length})`}
                            </span>
                            <span dir="rtl" lang="ar" className="text-slate-400 font-semibold">
                              {isExam ? 'مصطلحات الامتحان' : 'مفردات مهمة'}
                            </span>
                          </div>

                          <dl className="divide-y divide-white/[0.07] border-y border-white/[0.08]">
                            {article.vocabulary.map((pair, vIdx) => (
                              <div
                                key={`${article.id}-vocab-${vIdx}`}
                                className="flex items-baseline justify-between gap-3 py-2 text-xs sm:text-[13px]"
                              >
                                <dt className="font-semibold text-white">{pair.de}</dt>
                                <dd
                                  dir="rtl"
                                  lang="ar"
                                  className="text-right font-medium text-slate-300 shrink-0 max-w-[55%]"
                                >
                                  {pair.ar}
                                </dd>
                              </div>
                            ))}
                          </dl>
                        </div>

                        {/* Official Source / Exam Page Link */}
                        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                          <span className="text-[11px] font-medium text-slate-400">
                            {isExam ? 'Offizielle Prüfungsseite' : 'Offizielle Quelle'}
                          </span>
                          <a
                            href={article.sourceUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            data-testid={`newsroom-source-link-${article.id}`}
                            className={
                              isExam
                                ? 'inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-[#FBBF24]/45 bg-[#FBBF24]/12 hover:bg-[#FBBF24]/22 px-3 py-1.5 text-xs font-extrabold text-[#FBBF24] hover:text-amber-200 transition-colors whitespace-nowrap'
                                : 'inline-flex items-center gap-1.5 text-xs font-bold text-[#FBBF24] hover:text-amber-300 underline decoration-[#FBBF24]/40 underline-offset-4 transition-colors'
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
          <p className="text-center text-xs text-slate-400" aria-live="polite">
            Aktuelle Redaktionsmeldungen werden synchronisiert…
          </p>
        )}
      </main>

      <FooterVisitorBar
        variant="dark"
        visitorSummary={visitorSummary}
        isAdmin={isAdmin}
        onOpenVisitorDetails={onOpenVisitorDetails}
      />
    </div>
  );
}
