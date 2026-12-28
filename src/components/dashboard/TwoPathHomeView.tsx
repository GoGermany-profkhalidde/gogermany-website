import {
  ArrowRight,
  BookOpen,
  Clock,
  FolderLock,
  MessageCircle,
  Play,
  Settings2,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import type { PublicVisitorSummary, UserProfile } from '../../types/account';
import type { UiLanguage } from '../../types/exam';
import type { ExamCenterProvider } from '../../types/examCenter';
import type { LiveCefrLevel } from '../../types/liveAiGenerator';
import {
  buildWhatsAppHref,
  DEFAULT_CONTACT_SETTINGS,
} from '../../utils/contactConfig';
import {
  HOME_MAIN_TILES,
  type HomeSubviewId,
} from '../../utils/homeLandingHubLogic';
import {
  parseOsdSelectionFromSearch,
  PRIMARY_NAV_ITEMS,
  QUICK_BADGE_ITEMS,
  resolveActivePrimaryNavId,
  resolveActiveQuickBadgeId,
  serializeOsdSelectionToPath,
  type GlobalPrimaryNavId,
  type OsdPortalSelection,
  type QuickBadgeId,
} from '../../utils/osdPortalNavigationLogic';
import {
  parsePublicRouteFromLocation,
  PUBLIC_ROUTE_CHANGE_EVENT,
  PUBLIC_ROUTE_PATHS,
  syncBrowserPublicPath,
} from '../../utils/publicRouteLogic';
import type { SelfStudyLevelAreaId } from '../../utils/selfStudyDrilldownLogic';
import {
  hasFullApprovedPlatformAccess,
  resolvePlatformAccessState,
} from '../../utils/platformAuthGuard';
import {
  fetchWelcomeVideoUrl,
  loadCachedWelcomeVideoUrl,
  parseWelcomeVideoUrl,
  WELCOME_VIDEO_EVENT,
} from '../../utils/welcomeVideoService';
import { LOGO_SRC } from '../BrandLogo';
import { DirectShareLinkButton } from '../common/DirectShareLinkButton';
import { FooterVisitorBar } from '../FooterVisitorBar';
import { GoGermanyGlobalNav } from '../navigation/GoGermanyGlobalNav';
import { WelcomeVideoPlayerModal } from '../WelcomeVideoPlayerModal';
import { HomeLiveCoursesView } from './HomeLiveCoursesView';
import { HomePlacementTestView } from './HomePlacementTestView';
import { OsdTwoColumnPortalView } from './OsdTwoColumnPortalView';

interface TwoPathHomeViewProps {
  currentUser: UserProfile | null;
  visitorSummary: PublicVisitorSummary;
  lang?: UiLanguage;
  unreadNotifications?: number;
  onChangeLang?: (lang: UiLanguage) => void;
  onToggleNotifications?: () => void;
  onChooseLearnPath: () => void;
  onChooseExamPath: () => void;
  onSelectSelfStudyLevelArea?: (
    level: LiveCefrLevel,
    area: SelfStudyLevelAreaId
  ) => void;
  onLaunchExamProvider?: (
    provider: ExamCenterProvider,
    level: LiveCefrLevel,
    skill?: 'hoeren' | 'lesen' | 'schreiben' | 'sprechen' | null
  ) => void;
  onOpenCareerModal: () => void;
  onOpenLogin: (prompt?: string) => void;
  onOpenRegister?: () => void;
  onOpenProfile: () => void;
  onLogout?: () => void;
  onOpenAdminFolder: () => void;
  onOpenDozentenStudio?: () => void;
  onOpenOralExaminer?: () => void;
  onOpenLeseprobe?: () => void;
  onOpenNewsroom?: () => void;
  onOpenVisitorDetails: () => void;
}

export function TwoPathHomeView({
  currentUser,
  visitorSummary,
  lang = 'de',
  unreadNotifications = 0,
  onChangeLang,
  onToggleNotifications,
  onChooseLearnPath,
  onChooseExamPath,
  onSelectSelfStudyLevelArea,
  onLaunchExamProvider,
  onOpenCareerModal,
  onOpenLogin,
  onOpenRegister,
  onOpenProfile,
  onLogout,
  onOpenAdminFolder,
  onOpenDozentenStudio,
  onOpenOralExaminer,
  onOpenLeseprobe,
  onOpenNewsroom,
  onOpenVisitorDetails,
}: TwoPathHomeViewProps) {
  const isAdmin = currentUser?.role === 'admin';
  const accessState = resolvePlatformAccessState(currentUser);
  const hasApprovedAccess = hasFullApprovedPlatformAccess(currentUser);
  const whatsappHref =
    buildWhatsAppHref(DEFAULT_CONTACT_SETTINGS.whatsapp) ??
    'https://wa.me/212607949632';

  const [welcomeVideoUrl, setWelcomeVideoUrl] = useState<string>(() =>
    loadCachedWelcomeVideoUrl()
  );
  const [welcomeVideoOpen, setWelcomeVideoOpen] = useState(false);

  const resolveHomeSubviewFromLocation = (): HomeSubviewId => {
    if (typeof window === 'undefined') return 'overview';
    const parsed = parsePublicRouteFromLocation(
      window.location.pathname,
      window.location.search,
      window.location.hash
    );
    if (parsed?.kind === 'online-courses') return 'online-courses';
    if (parsed?.kind === 'placement-test') return 'placement-test';
    if (parsed?.kind === 'self-study') return 'self-study';
    return 'overview';
  };

  const getPathForHomeSubview = (subview: HomeSubviewId): string => {
    if (subview === 'online-courses') return PUBLIC_ROUTE_PATHS.onlineCourses;
    if (subview === 'placement-test') return PUBLIC_ROUTE_PATHS.placementTest;
    if (subview === 'self-study') return PUBLIC_ROUTE_PATHS.selfStudy;
    return PUBLIC_ROUTE_PATHS.home;
  };

  const [activeSubview, setActiveSubview] = useState<HomeSubviewId>(
    resolveHomeSubviewFromLocation
  );
  const [osdSelection, setOsdSelection] = useState<OsdPortalSelection>(() =>
    typeof window !== 'undefined'
      ? parseOsdSelectionFromSearch(window.location.search)
      : { kind: 'level-overview', level: 'A1' }
  );

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const syncFromLocation = () => {
      const next = resolveHomeSubviewFromLocation();
      setActiveSubview(next);
      if (next === 'self-study') {
        setOsdSelection(parseOsdSelectionFromSearch(window.location.search));
      }
    };
    window.addEventListener('popstate', syncFromLocation);
    window.addEventListener('hashchange', syncFromLocation);
    window.addEventListener(PUBLIC_ROUTE_CHANGE_EVENT, syncFromLocation);
    return () => {
      window.removeEventListener('popstate', syncFromLocation);
      window.removeEventListener('hashchange', syncFromLocation);
      window.removeEventListener(PUBLIC_ROUTE_CHANGE_EVENT, syncFromLocation);
    };
  }, []);

  const navigateSubview = (next: HomeSubviewId) => {
    if (next === 'self-study') {
      const defaultSel: OsdPortalSelection = { kind: 'level-overview', level: 'A1' };
      setOsdSelection(defaultSel);
      syncBrowserPublicPath(serializeOsdSelectionToPath(defaultSel), 'push');
      setActiveSubview('self-study');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    syncBrowserPublicPath(getPathForHomeSubview(next), 'push');
    setActiveSubview(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToOsdSelection = (nextSelection: OsdPortalSelection) => {
    setOsdSelection(nextSelection);
    setActiveSubview('self-study');
    syncBrowserPublicPath(serializeOsdSelectionToPath(nextSelection), 'push');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleGlobalPrimaryNav = (navId: GlobalPrimaryNavId) => {
    switch (navId) {
      case 'start':
        navigateSubview('overview');
        return;
      case 'deutsch-lernen':
        navigateToOsdSelection({ kind: 'level-overview', level: 'A1' });
        return;
      case 'pruefungen':
        navigateToOsdSelection({
          kind: 'exam-provider',
          provider: 'telc',
          level: 'B1',
        });
        return;
      case 'newsroom':
        if (onOpenNewsroom) {
          onOpenNewsroom();
        } else {
          syncBrowserPublicPath(PUBLIC_ROUTE_PATHS.newsroom, 'push');
        }
        return;
      case 'online-kurse':
        navigateSubview('online-courses');
        return;
      default: {
        const fallback = PRIMARY_NAV_ITEMS.find((i) => i.id === navId);
        if (fallback) syncBrowserPublicPath(fallback.targetPath, 'push');
      }
    }
  };

  const handleGlobalQuickBadge = (badgeId: QuickBadgeId) => {
    if (badgeId === 'est') {
      navigateSubview('placement-test');
      return;
    }
    if (badgeId === 'ausbildung-studio') {
      navigateToOsdSelection({ kind: 'ausbildung-studio' });
      return;
    }
    if (badgeId === 'telc' || badgeId === 'goethe' || badgeId === 'oesd') {
      const currentLevel =
        osdSelection.kind === 'exam-provider'
          ? osdSelection.level
          : osdSelection.kind === 'level-overview' ||
              osdSelection.kind === 'level-area'
            ? osdSelection.level
            : 'B1';
      navigateToOsdSelection({
        kind: 'exam-provider',
        provider: badgeId,
        level: currentLevel,
      });
      return;
    }
    navigateToOsdSelection({ kind: 'level-overview', level: badgeId });
  };

  const activeNavId = resolveActivePrimaryNavId(
    activeSubview === 'online-courses'
      ? { screen: 'online-courses' }
      : activeSubview === 'placement-test'
        ? { screen: 'placement-test' }
        : activeSubview === 'self-study'
          ? { screen: 'osd-portal', selection: osdSelection }
          : { screen: 'home' }
  );

  const activeQuickBadgeId = resolveActiveQuickBadgeId(
    activeSubview === 'online-courses'
      ? { screen: 'online-courses' }
      : activeSubview === 'placement-test'
        ? { screen: 'placement-test' }
        : activeSubview === 'self-study'
          ? { screen: 'osd-portal', selection: osdSelection }
          : { screen: 'home' }
  );

  useEffect(() => {
    let active = true;
    void fetchWelcomeVideoUrl().then((url) => {
      if (active) setWelcomeVideoUrl(url);
    });

    const handleVideoUpdate = (event: Event) => {
      const customEvent = event as CustomEvent<{ videoUrl?: string }>;
      if (typeof customEvent.detail?.videoUrl === 'string') {
        setWelcomeVideoUrl(customEvent.detail.videoUrl);
      } else {
        setWelcomeVideoUrl(loadCachedWelcomeVideoUrl());
      }
    };

    window.addEventListener(WELCOME_VIDEO_EVENT, handleVideoUpdate);
    return () => {
      active = false;
      window.removeEventListener(WELCOME_VIDEO_EVENT, handleVideoUpdate);
    };
  }, []);

  const hasWelcomeVideo = Boolean(parseWelcomeVideoUrl(welcomeVideoUrl));

  return (
    <div
      data-testid="two-path-home"
      className="min-h-screen flex flex-col justify-between bg-gradient-to-b from-[#0B1120] via-[#0F172A] to-[#131C31] text-slate-100"
    >
      <div>
        {/* 1. GLOBALE GOGERMANY HAUPTNAVIGATION + ÖSD-SCHNELL-AUSWAHL-LEISTE */}
        <GoGermanyGlobalNav
          currentUser={currentUser}
          lang={lang}
          activeNavId={activeNavId}
          activeQuickBadgeId={activeQuickBadgeId}
          unreadNotifications={unreadNotifications}
          onChangeLang={onChangeLang}
          onToggleNotifications={onToggleNotifications}
          onSelectPrimaryNav={handleGlobalPrimaryNav}
          onSelectQuickBadge={handleGlobalQuickBadge}
          onOpenLogin={() => onOpenLogin()}
          onOpenProfile={onOpenProfile}
          onLogout={onLogout}
          onOpenAdminFolder={onOpenAdminFolder}
          onOpenDozentenStudio={onOpenDozentenStudio}
        />

        {/* UNTERANSICHT 2: EINSTUFUNGSTEST GRATIS (VOLLBREITE FÜR STICKY HEADER & 40-FRAGEN-TEST) */}
        {activeSubview === 'placement-test' && (
          <main className="w-full">
            <HomePlacementTestView
              currentUser={currentUser}
              onOpenRegister={onOpenRegister ?? (() => onOpenLogin())}
              onBack={() => navigateSubview('overview')}
              onOpenLiveCourses={() => navigateSubview('online-courses')}
              onOpenSelfStudy={() => navigateSubview('self-study')}
              onOpenSelfStudyModule={(target) => {
                if (target === 'learn') {
                  onChooseLearnPath();
                } else if (target === 'exam') {
                  onChooseExamPath();
                } else {
                  navigateSubview('self-study');
                }
              }}
            />
          </main>
        )}

        {/* 2. HERO-BEREICH + 3 KLARE HAUPTFLÄCHEN ODER 2-SPALTEN-DETAILANSICHT */}
        {activeSubview !== 'placement-test' && (
        <main
          className={`mx-auto px-4 sm:px-6 pt-7 sm:pt-10 pb-12 space-y-7 ${
            activeSubview === 'self-study' ? 'max-w-6xl' : 'max-w-[740px]'
          }`}
        >
          {/* Status-Banner für eingeloggte Schüler mit Wartestatus / Sperre */}
          {(accessState === 'pending' || accessState === 'blocked') && currentUser && (
            <div
              role="status"
              data-testid="home-approval-pending-banner"
              className="rounded-2xl border border-[#FBBF24]/40 bg-[#1E293B]/95 p-4 sm:p-5 text-left shadow-lg space-y-3"
            >
              <div className="flex items-start gap-3">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FBBF24]/15 text-[#FBBF24] border border-[#FBBF24]/30">
                  <Clock className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="space-y-1 min-w-0">
                  <p className="font-display text-sm sm:text-base font-extrabold text-white">
                    {accessState === 'blocked'
                      ? 'Dein Zugang ist aktuell pausiert / gesperrt'
                      : 'Dein Konto wartet noch auf Freischaltung durch Prof. Khalid'}
                  </p>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {accessState === 'blocked'
                      ? 'Bitte kontaktiere Prof. Khalid direkt per WhatsApp oder E-Mail, um dein Konto wieder freizuschalten.'
                      : 'Du kannst pro Bereich bereits Übung Nr. 1 testen. Alle weiteren Übungen, Prüfungen ab Nr. 2 und das Bewerbungs-Studio werden sofort nach Freischaltung durch Prof. Khalid geöffnet.'}
                  </p>
                  <p dir="rtl" className="text-xs font-semibold text-[#FBBF24] text-left">
                    {accessState === 'blocked'
                      ? 'حسابك موقوف حالياً. تواصل مع الأستاذ خالد لإعادة التفعيل.'
                      : 'حسابك مسجل وبانتظار التفعيل من طرف الأستاذ خالد لفتح جميع التمارين والامتحانات.'}
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <a
                  href={`${whatsappHref}?text=${encodeURIComponent(
                    `Hallo Prof. Khalid, ich bitte um Freischaltung meines GoGermany-Kontos (${currentUser.fullName}).`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="home-pending-whatsapp-btn"
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-xl bg-[#16A34A] hover:bg-[#15803D] px-4 py-2 text-xs font-extrabold text-white shadow-xs transition-colors"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>WhatsApp an Prof. Khalid</span>
                </a>
                <a
                  href={`mailto:${DEFAULT_CONTACT_SETTINGS.email}?subject=${encodeURIComponent(
                    `GoGermany Freischaltung: ${currentUser.fullName}`
                  )}`}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.06] hover:bg-white/12 px-3.5 py-2 text-xs font-extrabold text-slate-100 transition-colors"
                >
                  <span>Kontakt ({DEFAULT_CONTACT_SETTINGS.email})</span>
                </a>
              </div>
            </div>
          )}

          {activeSubview === 'overview' && (
            <>
              {/* ZENTRIERTER GOGERMANY MARKEN-HERO */}
              <section
                data-testid="home-brand-hero"
                aria-label="Willkommen bei GoGermany"
                className="flex flex-col items-center text-center space-y-4"
              >
                {/* Großes, rundes GoGermany-Portrait-Markenzeichen mit goldener Leucht-Umrandung */}
                <div className="relative">
                  <div
                    aria-hidden="true"
                    className="absolute -inset-2 rounded-full bg-[#FBBF24]/20 blur-md"
                  />
                  <img
                    src={LOGO_SRC}
                    alt="GoGermany — Prof. Khalid"
                    referrerPolicy="no-referrer"
                    className="relative h-24 w-24 sm:h-28 sm:w-28 rounded-full object-cover ring-[3px] ring-[#FBBF24] shadow-[0_0_32px_rgba(251,191,36,0.35)]"
                  />
                </div>

                {/* Goldene Dachzeile */}
                <p className="text-[11px] sm:text-xs font-extrabold uppercase tracking-[0.2em] text-[#FBBF24] px-2">
                  DEUTSCH LERNEN MIT PROF. KHALID · FREIGABE NACH BESTÄTIGUNG
                </p>

                {/* Ruhige, fokussierte Überschrift: Willkommen bei GOGERMANY */}
                <div className="flex flex-col items-center">
                  <h1 className="font-display font-black tracking-tight leading-[1.08] text-balance">
                    <span className="block text-2xl sm:text-4xl font-extrabold text-white">
                      Willkommen bei
                    </span>
                    <span className="mt-1 block text-4xl sm:text-6xl tracking-tight">
                      <span className="text-[#F87171]">GO</span>
                      <span className="text-white">GERMANY</span>
                    </span>
                  </h1>
                </div>

                {/* Feine horizontale 3-Farben-Trennlinie (Schwarz/Anthrazit – Rot – Gold) */}
                <div
                  aria-hidden="true"
                  data-testid="home-flag-divider"
                  className="mt-1 flex h-1 w-36 sm:w-44 overflow-hidden rounded-full shadow-[0_0_12px_rgba(251,191,36,0.2)]"
                >
                  <span className="h-full flex-1 bg-[#334155]" />
                  <span className="h-full flex-1 bg-[#EF4444]" />
                  <span className="h-full flex-1 bg-[#FBBF24]" />
                </div>
              </section>

              {/* 2B. ZWEISPRACHIGE WILLKOMMENS-BOX (DEUTSCH & ARABISCH) + OPTIONALES BEGRÜSSUNGSVIDEO */}
              <section
                data-testid="home-welcome-box"
                aria-label="Persönliche Begrüßung von Prof. Khalid"
                className="bg-slate-800/80 border border-amber-400/30 rounded-2xl p-5 shadow-[0_10px_28px_rgba(0,0,0,0.24)] space-y-3"
              >
                <p className="text-sm sm:text-[15px] leading-relaxed text-slate-100 font-medium text-left">
                  Herzlich willkommen bei GoGermany! Wähle unten deinen Bereich aus. Die ersten
                  Übungen sind frei testbar – nach deiner Registrierung schalte ich deinen Vollzugang
                  persönlich frei.
                </p>
                <p
                  dir="rtl"
                  lang="ar"
                  className="border-t border-white/10 pt-3 text-sm sm:text-[15px] leading-relaxed font-semibold text-[#FBBF24] text-right"
                >
                  مرحباً بك في منصة GoGermany مع الأستاذ خالد! اختر مسارك في الأسفل. يمكنك تجربة
                  التمارين الأولى مجاناً، وبعد التسجيل سنقوم بتفعيل حسابك الكامل.
                </p>
                {hasWelcomeVideo && (
                  <div className="pt-1 flex justify-center sm:justify-start">
                    <button
                      type="button"
                      data-testid="home-welcome-video-btn"
                      onClick={() => setWelcomeVideoOpen(true)}
                      className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-[#FBBF24] hover:bg-[#F59E0B] px-4 py-2 text-xs sm:text-sm font-extrabold text-[#0B1120] shadow-[0_6px_20px_rgba(251,191,36,0.26)] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBBF24] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0F172A]"
                    >
                      <Play className="h-4 w-4 fill-current shrink-0" aria-hidden="true" />
                      <span>Begrüßungsvideo von Prof. Khalid ansehen</span>
                    </button>
                  </div>
                )}
              </section>

              {/* 3. GENAU 3 GROSSE HAUPT-KACHELN IN EXAKTER REIHENFOLGE IM GLEICHEN KARTEN-STIL */}
              <section
                data-testid="home-main-three-tiles"
                aria-label="Hauptauswahl: Deutsch online lernen, Einstufungstest gratis oder Deutsch selber lernen"
                className="space-y-4 pt-1"
              >
                {HOME_MAIN_TILES.map((tile) => {
                  const cardBorderClass =
                    tile.accent === 'red'
                      ? 'border-[#F87171]/35 hover:border-[#F87171]/70 focus-visible:ring-[#F87171]'
                      : tile.accent === 'emerald'
                        ? 'border-[#FBBF24]/30 hover:border-[#FBBF24]/70 focus-visible:ring-[#FBBF24]'
                        : 'border-white/12 hover:border-[#FBBF24]/55 focus-visible:ring-[#FBBF24]';

                  const photoBorderClass =
                    tile.accent === 'red'
                      ? 'border-[#F87171]/45'
                      : tile.accent === 'emerald'
                        ? 'border-emerald-400/45'
                        : 'border-[#FBBF24]/45';

                  const arrowWrapClass =
                    tile.accent === 'red'
                      ? 'border-[#F87171]/30 text-[#F87171] group-hover:bg-[#EF4444] group-hover:text-white group-hover:border-[#EF4444]'
                      : 'border-white/10 text-slate-200 group-hover:bg-[#FBBF24] group-hover:text-[#0B1120] group-hover:border-[#FBBF24]';

                  const ctaTextClass =
                    tile.accent === 'red'
                      ? 'text-[#F87171] group-hover:text-white'
                      : 'text-[#FBBF24] group-hover:text-white';

                  const tileDirectPath = getPathForHomeSubview(tile.id);

                  return (
                    <div
                      key={tile.id}
                      className={`group relative w-full overflow-hidden rounded-2xl border ${cardBorderClass} bg-[#1E293B]/95 text-left shadow-[0_10px_28px_rgba(0,0,0,0.28)] hover:bg-[#243249] hover:-translate-y-0.5 hover:shadow-[0_16px_38px_rgba(0,0,0,0.40)] transition-all duration-150`}
                    >
                      <button
                        type="button"
                        data-testid={tile.testId}
                        onClick={() => navigateSubview(tile.id)}
                        className="w-full p-4 sm:p-5 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#FBBF24]"
                      >
                        <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-5">
                          <div
                            className={`relative w-full h-[148px] sm:w-[236px] sm:h-[136px] shrink-0 overflow-hidden rounded-[15px] border ${photoBorderClass} bg-[#0F172A] shadow-md`}
                          >
                            <img
                              src={tile.imageSrc}
                              alt={tile.imageAltDe}
                              data-testid={`home-tile-photo-${tile.id}`}
                              loading="eager"
                              decoding="async"
                              referrerPolicy="no-referrer"
                              className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
                            />
                            <div
                              aria-hidden="true"
                              data-testid={`home-tile-photo-gradient-${tile.id}`}
                              className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#0B1120]/80 via-[#0B1120]/30 to-transparent"
                            />
                          </div>

                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between gap-3">
                              <div className="space-y-1 min-w-0">
                                <h2 className="font-display text-lg sm:text-2xl font-extrabold tracking-tight text-white leading-snug">
                                  {tile.titleDe}
                                </h2>
                                <p
                                  dir="rtl"
                                  lang="ar"
                                  className="text-sm sm:text-base font-bold text-[#FBBF24] leading-snug text-left"
                                >
                                  {tile.titleAr}
                                </p>
                              </div>

                              <span
                                aria-hidden="true"
                                className={`inline-flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-xl border bg-[#0F172A]/80 transition-colors ${arrowWrapClass}`}
                              >
                                <ArrowRight className="h-4 w-4 sm:h-5 sm:w-5 transition-transform group-hover:translate-x-0.5" />
                              </span>
                            </div>

                            <p className="mt-2 sm:mt-2.5 text-xs sm:text-sm font-medium text-slate-300 leading-relaxed">
                              {tile.descriptionDe}
                            </p>
                          </div>
                        </div>
                      </button>

                      {/* Kleiner Badge-Einstieg direkt in der Kachel „Deutsch selber lernen“ */}
                      {tile.id === 'self-study' && (
                        <div
                          data-testid="home-self-study-mini-badges"
                          className="px-4 sm:px-5 pb-3.5 pt-1 flex flex-wrap items-center gap-1.5"
                        >
                          {QUICK_BADGE_ITEMS.filter((item) => item.id !== 'est').map(
                            (badge) => (
                              <button
                                key={badge.id}
                                type="button"
                                data-testid={`home-tile-quick-${badge.id}`}
                                onClick={() => handleGlobalQuickBadge(badge.id)}
                                className="inline-flex min-h-[30px] items-center rounded-lg border border-white/12 bg-[#0F172A]/85 hover:border-[#FBBF24]/75 hover:bg-[#1A2742] px-2.5 py-1 text-[11px] font-extrabold text-slate-200 hover:text-[#FBBF24] transition-colors cursor-pointer whitespace-nowrap"
                              >
                                {badge.id === 'ausbildung-studio'
                                  ? 'Ausbildung-Studio'
                                  : badge.code}
                              </button>
                            )
                          )}
                        </div>
                      )}

                      <div className="px-5 sm:px-6 py-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-2.5 bg-[#0F172A]/25">
                        <DirectShareLinkButton
                          path={tileDirectPath}
                          shareTitle={`GoGermany · ${tile.titleDe}`}
                          variant="dark"
                          size="xs"
                          showShareButton
                          testId={`home-tile-copy-link-${tile.id}`}
                        />
                        <button
                          type="button"
                          onClick={() => navigateSubview(tile.id)}
                          className={`inline-flex shrink-0 items-center gap-1.5 text-xs sm:text-sm font-extrabold transition-colors whitespace-nowrap cursor-pointer ${ctaTextClass}`}
                        >
                          <span>{tile.ctaDe}</span>
                          <ArrowRight
                            className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                            aria-hidden="true"
                          />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </section>
            </>
          )}

          {/* UNTERANSICHT 1: DEUTSCH ONLINE LERNEN (LIVE-GRUPPENKURSE & TERMINE) */}
          {activeSubview === 'online-courses' && (
            <HomeLiveCoursesView
              onBack={() => navigateSubview('overview')}
              onOpenPlacementTest={() => navigateSubview('placement-test')}
            />
          )}

          {/* UNTERANSICHT 3: EINHEITLICHES ZWEI-SPALTEN-PORTAL (ÖSD-ART: NIVEAUS, BEREICHE, AUSBILDUNG & PRÜFUNGEN) */}
          {activeSubview === 'self-study' && (
            <OsdTwoColumnPortalView
              currentUser={currentUser}
              hasApprovedAccess={hasApprovedAccess}
              selection={osdSelection}
              onChangeSelection={navigateToOsdSelection}
              onBackHome={() => navigateSubview('overview')}
              onLaunchLevelArea={(level, area) => {
                if (onSelectSelfStudyLevelArea) {
                  onSelectSelfStudyLevelArea(level, area);
                  return;
                }
                if (area === 'pruefungstraining') {
                  onChooseExamPath();
                } else if (area === 'sprechen' && currentUser && onOpenOralExaminer) {
                  onOpenOralExaminer();
                } else {
                  onChooseLearnPath();
                }
              }}
              onLaunchExamProvider={(provider, level, skill) => {
                if (onLaunchExamProvider) {
                  onLaunchExamProvider(provider, level, skill);
                  return;
                }
                onChooseExamPath();
              }}
              onLaunchAusbildungStudio={onOpenCareerModal}
              onOpenLeseprobe={onOpenLeseprobe}
              onOpenOralExaminer={onOpenOralExaminer}
            />
          )}
        </main>
        )}
      </div>

      {/* DUNKLE FUSSZEILE MIT DEZENTEM ADMIN-ZUGANG & BESUCHERZÄHLER */}
      <div>
        {isAdmin && (
          <div className="mx-auto max-w-6xl px-4 sm:px-6 pb-2 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-bold">
            {onOpenDozentenStudio && (
              <button
                type="button"
                data-testid="home-dozenten-studio-btn"
                onClick={onOpenDozentenStudio}
                className="inline-flex items-center gap-1.5 text-[#FBBF24] hover:text-white transition-colors cursor-pointer"
              >
                <Settings2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Dozent-Studio</span>
              </button>
            )}
            <button
              type="button"
              data-testid="home-admin-folder-btn"
              onClick={onOpenAdminFolder}
              className="inline-flex items-center gap-1.5 text-slate-300 hover:text-[#F87171] transition-colors cursor-pointer"
            >
              <FolderLock className="h-3.5 w-3.5 text-[#F87171]" aria-hidden="true" />
              <span>Teilnehmer-Ordner &amp; Live-Besucher</span>
            </button>
          </div>
        )}

        {onOpenLeseprobe && (
          <div className="mx-auto max-w-6xl px-4 sm:px-6 pb-3 flex items-center justify-center">
            <button
              type="button"
              data-testid="home-leseprobe-link"
              onClick={onOpenLeseprobe}
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-300 hover:text-[#FBBF24] transition-colors cursor-pointer"
            >
              <BookOpen className="h-3.5 w-3.5 text-[#FBBF24]" aria-hidden="true" />
              <span>Kostenlose Leseprobe: GoGermany Lehrbuch · Band 1 (A1)</span>
              <ArrowRight className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
            </button>
          </div>
        )}

        <FooterVisitorBar
          variant="dark"
          visitorSummary={visitorSummary}
          isAdmin={isAdmin}
          onOpenVisitorDetails={onOpenVisitorDetails}
        />
      </div>

      <WelcomeVideoPlayerModal
        open={welcomeVideoOpen}
        videoUrl={welcomeVideoUrl}
        onClose={() => setWelcomeVideoOpen(false)}
      />
    </div>
  );
}
