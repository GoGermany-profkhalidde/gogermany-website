import {
  ArrowRight,
  BookOpen,
  ChevronRight,
  Clock,
  FolderLock,
  Gamepad2,
  MessageCircle,
  Newspaper,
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
  HOME_OFFICIAL_EXAM_CARDS,
  isQuickBadgeInteractive,
  NIVEAU_QUICK_BADGES,
  parseOsdSelectionFromSearch,
  PRIMARY_NAV_ITEMS,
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
import { DomainMoveNoticeBanner } from '../DomainMoveNoticeBanner';
import { FooterVisitorBar } from '../FooterVisitorBar';
import { GoGermanyGlobalNav } from '../navigation/GoGermanyGlobalNav';
import { UnifiedEntryNavigator } from '../navigation/UnifiedEntryNavigator';
import { WelcomeVideoPlayerModal } from '../WelcomeVideoPlayerModal';
import { DeutschLearningGamesSection } from '../games/DeutschLearningGamesSection';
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
    if (parsed?.kind === 'games') return 'games';
    return 'overview';
  };

  const getPathForHomeSubview = (subview: HomeSubviewId): string => {
    if (subview === 'online-courses') return PUBLIC_ROUTE_PATHS.onlineCourses;
    if (subview === 'placement-test') return PUBLIC_ROUTE_PATHS.placementTest;
    if (subview === 'self-study') return PUBLIC_ROUTE_PATHS.selfStudy;
    if (subview === 'games') return PUBLIC_ROUTE_PATHS.games;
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

  const openNewsroomPage = () => {
    if (onOpenNewsroom) {
      onOpenNewsroom();
    } else {
      syncBrowserPublicPath(PUBLIC_ROUTE_PATHS.newsroom, 'push');
    }
  };

  const navigateSubview = (next: HomeSubviewId) => {
    if (next === 'self-study') {
      const defaultSel: OsdPortalSelection = { kind: 'level-overview', level: 'A1' };
      setOsdSelection(defaultSel);
      syncBrowserPublicPath(serializeOsdSelectionToPath(defaultSel), 'push');
      setActiveSubview('self-study');
      window.scrollTo({ top: 0, behavior: 'auto' });
      return;
    }
    syncBrowserPublicPath(getPathForHomeSubview(next), 'push');
    setActiveSubview(next);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const navigateToOsdSelection = (nextSelection: OsdPortalSelection) => {
    setOsdSelection(nextSelection);
    setActiveSubview('self-study');
    syncBrowserPublicPath(serializeOsdSelectionToPath(nextSelection), 'push');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleGlobalPrimaryNav = (navId: GlobalPrimaryNavId) => {
    switch (navId) {
      case 'start':
        navigateSubview('overview');
        return;
      case 'pruefungen-machen':
        navigateToOsdSelection({
          kind: 'exam-provider',
          provider: 'telc',
          level: 'B1',
        });
        return;
      case 'deutsch-lernen':
        navigateToOsdSelection({ kind: 'level-overview', level: 'A1' });
        return;
      case 'die-pruefungen':
        navigateToOsdSelection({ kind: 'exams-overview' });
        return;
      case 'newsroom':
        openNewsroomPage();
        return;
      case 'ausbildung-studio':
        navigateToOsdSelection({ kind: 'ausbildung-studio' });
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
      className="min-h-screen flex flex-col justify-between bg-[#F8FAFC] text-[#0F2B5B]"
    >
      <div>
        {/* 1. OBERE MIKRO-LEISTE + BLAUER HAUPT-HEADER (OSD.AT-STIL FÜR GOGERMANY.CLUB) */}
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
          onSelectOsdSelection={navigateToOsdSelection}
          onOpenLogin={() => onOpenLogin()}
          onOpenProfile={onOpenProfile}
          onLogout={onLogout}
          onOpenAdminFolder={onOpenAdminFolder}
          onOpenDozentenStudio={onOpenDozentenStudio}
        />

        <div className="mx-auto w-full max-w-[1160px] px-4 sm:px-6 pt-3 empty:hidden">
          <DomainMoveNoticeBanner />
        </div>

        {/* UNTERANSICHT 2: EINSTUFUNGSTEST GRATIS */}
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

        {/* UNTERANSICHT 3: EINHEITLICHES ZWEI-SPALTEN-PORTAL (VOLLBREITE FÜR HERO-BANNER + 2-SPALTEN-ANSICHT) */}
        {activeSubview === 'self-study' && (
          <main className="w-full">
            <OsdTwoColumnPortalView
              currentUser={currentUser}
              hasApprovedAccess={hasApprovedAccess}
              selection={osdSelection}
              onChangeSelection={navigateToOsdSelection}
              onBackHome={() => navigateSubview('overview')}
              onOpenPlacementTest={() => navigateSubview('placement-test')}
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
              onOpenNewsroom={openNewsroomPage}
            />
          </main>
        )}

        {/* UNTERANSICHT 4: SPIELE ZUM DEUTSCHLERNEN (/spiele) */}
        {activeSubview === 'games' && (
          <main className="w-full" data-testid="home-games-page">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 py-6 sm:py-8 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <nav
                  aria-label="Brotkrümelnavigation"
                  className="flex items-center gap-1.5 text-xs font-bold text-slate-500"
                >
                  <button
                    type="button"
                    data-testid="games-breadcrumb-start"
                    onClick={() => navigateSubview('overview')}
                    className="hover:text-[#0F2B5B] transition-colors cursor-pointer"
                  >
                    Start
                  </button>
                  <ChevronRight className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                  <span className="text-[#0F2B5B]">Spiele zum Deutschlernen</span>
                </nav>

                <DirectShareLinkButton
                  path={PUBLIC_ROUTE_PATHS.games}
                  shareTitle="GoGermany.club · Spiele zum Deutschlernen"
                  variant="light"
                />
              </div>

              <DeutschLearningGamesSection currentUser={currentUser} hideTopBorder />
            </div>
          </main>
        )}

        {/* STARTSEITE ODER ONLINE-KURSE */}
        {(activeSubview === 'overview' || activeSubview === 'online-courses') && (
          <main className="w-full">
            {/* Status-Banner für eingeloggte Schüler mit Wartestatus / Sperre */}
            {(accessState === 'pending' || accessState === 'blocked') && currentUser && (
              <div className="mx-auto max-w-5xl px-4 sm:px-6 pt-6">
                <div
                  role="status"
                  data-testid="home-approval-pending-banner"
                  className="rounded-2xl border border-amber-300 bg-[#FFFBEB] p-4 sm:p-5 text-left shadow-xs space-y-3"
                >
                  <div className="flex items-start gap-3">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-800 border border-amber-200">
                      <Clock className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div className="space-y-1 min-w-0">
                      <p className="font-display text-sm sm:text-base font-extrabold text-[#0F2B5B]">
                        {accessState === 'blocked'
                          ? 'Dein Zugang ist aktuell pausiert / gesperrt'
                          : 'Dein Konto wartet noch auf Freischaltung durch Prof. Khalid'}
                      </p>
                      <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                        {accessState === 'blocked'
                          ? 'Bitte kontaktiere Prof. Khalid direkt per WhatsApp oder E-Mail, um dein Konto wieder freizuschalten.'
                          : 'Du kannst pro Bereich bereits Übung Nr. 1 testen. Alle weiteren Übungen, Prüfungen ab Nr. 2 und das Bewerbungs-Studio werden sofort nach Freischaltung durch Prof. Khalid geöffnet.'}
                      </p>
                      <p dir="rtl" className="text-xs font-semibold text-[#9A6F00] text-right">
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
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-slate-300 bg-white hover:border-[#0F2B5B] px-3.5 py-2 text-xs font-extrabold text-[#0F2B5B] transition-colors"
                    >
                      <span>Kontakt ({DEFAULT_CONTACT_SETTINGS.email})</span>
                    </a>
                  </div>
                </div>
              </div>
            )}

            {activeSubview === 'overview' && (
              <>
                {/* HELLER, EDLER STARTSEITEN-HERO (SANFTER GRAU-WEISS-VERLAUF) */}
                <section
                  data-testid="home-brand-hero"
                  aria-label="Willkommen bei GoGermany"
                  className="w-full border-b border-slate-200 bg-gradient-to-b from-[#EEF2F7] via-[#F5F8FC] to-[#F8FAFC]"
                >
                  <div className="mx-auto max-w-5xl px-4 sm:px-6 py-8 sm:py-10 flex flex-col items-center text-center space-y-4">
                    {/* Bestehendes rundes GoGermany-Logo-Bild (unverändert) */}
                    <img
                      src={LOGO_SRC}
                      alt="GoGermany — Prof. Khalid"
                      referrerPolicy="no-referrer"
                      className="h-24 w-24 sm:h-28 sm:w-28 rounded-full object-cover ring-[3px] ring-[#D4AF37] shadow-md"
                    />

                    <p className="text-xs font-extrabold tracking-wide text-[#9A6F00]">
                      Deutsch lernen mit Prof. Khalid · Freigabe nach Bestätigung
                    </p>

                    <h1 className="font-display font-black tracking-tight leading-[1.08] text-balance">
                      <span className="block text-xl sm:text-3xl font-extrabold text-slate-600">
                        Willkommen bei
                      </span>
                      <span className="mt-1 block text-4xl sm:text-5xl lg:text-6xl tracking-tight">
                        <span className="text-[#C81E1E]">GO</span>
                        <span className="text-[#0F2B5B]">GERMANY</span>
                      </span>
                    </h1>

                    {/* Feine horizontale 3-Farben-Trennlinie (Schwarz – Rot – Gold) */}
                    <div
                      aria-hidden="true"
                      data-testid="home-flag-divider"
                      className="flex h-1 w-36 sm:w-44 overflow-hidden rounded-full"
                    >
                      <span className="h-full flex-1 bg-[#0F172A]" />
                      <span className="h-full flex-1 bg-[#DC2626]" />
                      <span className="h-full flex-1 bg-[#EAB308]" />
                    </div>

                    {/* Zweisprachige Willkommens-Box auf reinem Weiß */}
                    <div
                      data-testid="home-welcome-box"
                      className="w-full max-w-3xl rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-[0_2px_10px_rgba(15,43,91,0.05)] space-y-3 text-left"
                    >
                      <p className="text-sm sm:text-[15px] leading-relaxed text-slate-700 font-medium">
                        Herzlich willkommen bei GoGermany! Wähle unten deinen Bereich aus. Die
                        ersten Übungen sind frei testbar – nach deiner Registrierung schalte ich
                        deinen Vollzugang persönlich frei.
                      </p>
                      <p
                        dir="rtl"
                        lang="ar"
                        className="border-t border-slate-100 pt-3 text-sm sm:text-[15px] leading-relaxed font-semibold text-[#0F2B5B] text-right"
                      >
                        مرحباً بك في منصة GoGermany مع الأستاذ خالد! اختر مسارك في الأسفل. يمكنك
                        تجربة التمارين الأولى مجاناً، وبعد التسجيل سنقوم بتفعيل حسابك الكامل.
                      </p>
                      {hasWelcomeVideo && (
                        <div className="pt-1 flex justify-center sm:justify-start">
                          <button
                            type="button"
                            data-testid="home-welcome-video-btn"
                            onClick={() => setWelcomeVideoOpen(true)}
                            className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-[#EAB308] hover:bg-[#D4AF37] px-4 py-2 text-xs sm:text-sm font-extrabold text-[#0F2B5B] shadow-xs transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F2B5B]"
                          >
                            <Play className="h-4 w-4 fill-current shrink-0" aria-hidden="true" />
                            <span>Begrüßungsvideo von Prof. Khalid ansehen</span>
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </section>

                {/* HAUPTINHALT DER STARTSEITE: EINHEITLICHER EINSTIEG + 3 HAUPTKACHELN + OFFIZIELLE PRÜFUNGEN */}
                <div className="mx-auto max-w-5xl px-4 sm:px-6 py-8 sm:py-10 space-y-10">
                  {/* 0. EINHEITLICHER EINSTIEG: DEUTSCH EINSTUFUNGSTEST + STUFEN A1–B2 + B1/B2 ÖSD/TELC/GOETHE */}
                  <UnifiedEntryNavigator
                    onStartPlacementTest={() => navigateSubview('placement-test')}
                    onSelectLevel={(lvl) =>
                      navigateToOsdSelection({ kind: 'level-overview', level: lvl })
                    }
                    onSelectExamProvider={(provider, lvl) =>
                      navigateToOsdSelection({
                        kind: 'exam-provider',
                        provider,
                        level: lvl,
                      })
                    }
                  />

                  {/* 0.5 KOMPAKTE BANNER-KARTE: SPIELE ZUM DEUTSCHLERNEN -> /spiele */}
                  <section
                    data-testid="home-games-banner-section"
                    aria-label="Spiele zum Deutschlernen"
                  >
                    <div
                      data-testid="home-games-banner-card"
                      className="group relative w-full overflow-hidden rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-[0_2px_10px_rgba(15,43,91,0.05)] hover:border-[#0F2B5B]/40 hover:shadow-[0_10px_24px_rgba(15,43,91,0.09)] hover:-translate-y-0.5 transition-all duration-150"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 sm:gap-5">
                        <div className="flex items-start gap-3.5 sm:gap-4 min-w-0">
                          <span
                            aria-hidden="true"
                            className="inline-flex h-12 w-12 sm:h-14 sm:w-14 shrink-0 items-center justify-center rounded-xl border border-[#DDD6FE] bg-[#F5F3FF] text-[#7C3AED]"
                          >
                            <Gamepad2 className="h-6 w-6 sm:h-7 sm:w-7" />
                          </span>

                          <div className="space-y-1 min-w-0">
                            <div className="flex flex-wrap items-center gap-2">
                              <h2 className="font-display text-lg sm:text-2xl font-extrabold tracking-tight text-[#0F2B5B] leading-snug">
                                Spiele zum Deutschlernen
                              </h2>
                              <span
                                data-testid="home-games-banner-badge"
                                className="inline-flex items-center rounded-full border border-[#A7F3D0] bg-[#ECFDF5] px-2.5 py-0.5 text-[11px] font-extrabold text-[#065F46] whitespace-nowrap"
                              >
                                11 Kategorien · Offline spielbar
                              </span>
                            </div>

                            <p
                              dir="rtl"
                              lang="ar"
                              className="text-sm sm:text-base font-bold text-[#9A6F00] leading-snug text-left"
                            >
                              ألعاب لتعلم اللغة الألمانية
                            </p>

                            <p className="pt-0.5 text-xs sm:text-sm font-medium text-slate-600 leading-relaxed">
                              Wortschatz, Artikel, Verben mit Präpositionen, Synonyme, Satzbau &amp;
                              Pflege (A1–B2) – sofort spielbar
                            </p>
                          </div>
                        </div>

                        <div className="flex sm:flex-col items-center sm:items-end justify-between gap-2 shrink-0">
                          <button
                            type="button"
                            data-testid="home-games-start-btn"
                            onClick={() => navigateSubview('games')}
                            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#0F2B5B] hover:bg-[#113264] px-5 py-2.5 text-xs sm:text-sm font-extrabold text-white shadow-xs transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F2B5B] focus-visible:ring-offset-2"
                          >
                            <span>Spiele starten →</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </section>

                  {/* 1. DIE DREI BEKANNTEN HAUPTKACHELN (DEUTSCH ONLINE LERNEN · EINSTUFUNGSTEST GRATIS · DEUTSCH SELBER LERNEN) */}
                  <section
                    data-testid="home-main-three-tiles"
                    aria-label="Hauptauswahl: Deutsch online lernen, Einstufungstest gratis oder Deutsch selber lernen"
                    className="space-y-4"
                  >
                    {HOME_MAIN_TILES.map((tile) => {
                      const ctaTextClass =
                        tile.accent === 'red'
                          ? 'text-[#C81E1E] group-hover:text-[#0F2B5B]'
                          : 'text-[#0F2B5B] group-hover:text-[#9A6F00]';

                      const arrowWrapClass =
                        tile.accent === 'red'
                          ? 'border-red-200 bg-red-50 text-[#C81E1E] group-hover:bg-[#C81E1E] group-hover:text-white group-hover:border-[#C81E1E]'
                          : 'border-slate-200 bg-[#F8FAFC] text-[#0F2B5B] group-hover:bg-[#0F2B5B] group-hover:text-white group-hover:border-[#0F2B5B]';

                      const tileDirectPath = getPathForHomeSubview(tile.id);

                      return (
                        <div
                          key={tile.id}
                          className="group relative w-full overflow-hidden rounded-2xl border border-slate-200 bg-white text-left shadow-[0_2px_10px_rgba(15,43,91,0.05)] hover:border-[#0F2B5B]/40 hover:shadow-[0_10px_24px_rgba(15,43,91,0.09)] hover:-translate-y-0.5 transition-all duration-150"
                        >
                          <button
                            type="button"
                            data-testid={tile.testId}
                            onClick={() => navigateSubview(tile.id)}
                            className="w-full p-4 sm:p-5 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0F2B5B]"
                          >
                            <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-5">
                              <div className="relative w-full h-[156px] sm:w-[244px] sm:h-[140px] shrink-0 overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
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
                                  className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#0F2B5B]/45 via-[#0F2B5B]/15 to-transparent"
                                />
                              </div>

                              <div className="flex-1 min-w-0">
                                <div className="flex items-start justify-between gap-3">
                                  <div className="space-y-1 min-w-0">
                                    <h2 className="font-display text-lg sm:text-2xl font-extrabold tracking-tight text-[#0F2B5B] leading-snug">
                                      {tile.titleDe}
                                    </h2>
                                    <p
                                      dir="rtl"
                                      lang="ar"
                                      className="text-sm sm:text-base font-bold text-[#9A6F00] leading-snug text-left"
                                    >
                                      {tile.titleAr}
                                    </p>
                                  </div>

                                  <span
                                    aria-hidden="true"
                                    className={`inline-flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-xl border transition-colors ${arrowWrapClass}`}
                                  >
                                    <ArrowRight className="h-4 w-4 sm:h-5 sm:w-5 transition-transform group-hover:translate-x-0.5" />
                                  </span>
                                </div>

                                <p className="mt-2 sm:mt-2.5 text-xs sm:text-sm font-medium text-slate-600 leading-relaxed">
                                  {tile.descriptionDe}
                                </p>
                              </div>
                            </div>
                          </button>

                          {/* Kompakter Schnell-Einstieg direkt in der Kachel „Deutsch selber lernen“ */}
                          {tile.id === 'self-study' && (
                            <div
                              data-testid="home-self-study-mini-badges"
                              className="px-4 sm:px-5 pb-3.5 pt-0.5 flex flex-wrap items-center gap-1.5"
                            >
                              {NIVEAU_QUICK_BADGES.filter(
                                (item) =>
                                  item.id !== 'est' &&
                                  isQuickBadgeInteractive(item, currentUser)
                              ).map((badge) => (
                                <button
                                  key={badge.id}
                                  type="button"
                                  data-testid={`home-tile-quick-${badge.id}`}
                                  onClick={() => handleGlobalQuickBadge(badge.id)}
                                  style={{
                                    backgroundColor: badge.badgeSoftBgHex,
                                    color: '#0F2B5B',
                                  }}
                                  className="inline-flex min-h-[30px] items-center rounded-lg border border-slate-200 hover:border-[#0F2B5B]/50 px-2.5 py-1 text-[11px] font-extrabold transition-colors cursor-pointer whitespace-nowrap"
                                >
                                  {badge.id === 'ausbildung-studio'
                                    ? 'Ausbildung-Studio'
                                    : badge.code}
                                </button>
                              ))}
                            </div>
                          )}

                          <div className="px-4 sm:px-5 py-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2.5 bg-[#F8FAFC]">
                            <DirectShareLinkButton
                              path={tileDirectPath}
                              shareTitle={`GoGermany.club · ${tile.titleDe}`}
                              variant="light"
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

                  {/* 2. RUHIGER, ÜBERSICHTLICHER PRÜFUNGS-BLOCK: „OFFIZIELLE PRÜFUNGEN VORBEREITEN“
                      EXAKTE REIHENFOLGE: 1. telc (hervorgehoben + telc-Meldungen Link) · 2. Goethe-Zertifikat · 3. ÖSD */}
                  <section
                    data-testid="home-official-exams-section"
                    aria-labelledby="home-official-exams-heading"
                    className="space-y-4 pt-2"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-slate-200 pb-3">
                      <div className="space-y-1">
                        <h2
                          id="home-official-exams-heading"
                          className="font-display text-xl sm:text-2xl font-extrabold tracking-tight text-[#0F2B5B]"
                        >
                          Offizielle Prüfungen vorbereiten
                        </h2>
                        <p className="text-xs sm:text-sm text-slate-600">
                          Wähle deine Prüfung – direkt ins übersichtliche Zwei-Spalten-Training
                          mit Modelltests und Lösungen.
                        </p>
                      </div>
                      <p
                        dir="rtl"
                        lang="ar"
                        className="text-xs sm:text-sm font-bold text-[#9A6F00] text-right"
                      >
                        التحضير للشهادات الرسمية المعتمدة (telc · Goethe · ÖSD)
                      </p>
                    </div>

                    <div
                      data-testid="home-official-exams-grid"
                      className="grid grid-cols-1 md:grid-cols-3 gap-4"
                    >
                      {HOME_OFFICIAL_EXAM_CARDS.map((card) => (
                        <article
                          key={card.provider}
                          data-testid={card.testId}
                          className={`group flex flex-col justify-between rounded-2xl border bg-white p-5 transition-all duration-150 hover:-translate-y-0.5 ${
                            card.highlighted
                              ? 'border-[#D4AF37] ring-1 ring-[#D4AF37]/35 shadow-[0_6px_22px_rgba(212,175,55,0.14)]'
                              : 'border-slate-200 shadow-[0_2px_10px_rgba(15,43,91,0.05)] hover:border-[#0F2B5B]/45 hover:shadow-md'
                          }`}
                        >
                          <div className="space-y-3">
                            {/* Top Row: Niveau-Badge (A1–B2) + Highlight-Hinweis bei telc */}
                            <div className="flex items-center justify-between gap-2">
                              <span
                                style={{ backgroundColor: card.badgeBgHex }}
                                className="inline-flex h-6 items-center rounded-md px-2.5 text-[11px] font-black tracking-tight text-white tabular-nums"
                              >
                                {card.levelBadge}
                              </span>
                              {card.highlightNoteDe ? (
                                <span className="text-[11px] font-extrabold text-[#9A6F00]">
                                  {card.highlightNoteDe}
                                </span>
                              ) : (
                                <span className="text-[11px] font-semibold text-slate-400">
                                  {card.officialHost}
                                </span>
                              )}
                            </div>

                            <button
                              type="button"
                              data-testid={`home-exam-open-${card.provider}`}
                              onClick={() =>
                                navigateToOsdSelection({
                                  kind: 'exam-provider',
                                  provider: card.provider,
                                  level: 'B1',
                                })
                              }
                              className="w-full text-left space-y-2 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F2B5B] rounded-lg"
                            >
                              <div>
                                <h3 className="font-display text-lg sm:text-xl font-extrabold text-[#0F2B5B] group-hover:text-[#113264] leading-snug">
                                  {card.titleDe}
                                </h3>
                                <p className="text-xs font-bold text-slate-500">
                                  {card.subtitleCodes}
                                </p>
                              </div>

                              <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed">
                                {card.descriptionDe}
                              </p>

                              <p
                                dir="rtl"
                                lang="ar"
                                className="border-t border-slate-100 pt-2 text-xs sm:text-[13px] font-semibold text-[#0F2B5B] leading-relaxed text-right"
                              >
                                {card.descriptionAr}
                              </p>
                            </button>
                          </div>

                          {/* Card Footer Actions */}
                          <div className="mt-4 pt-3 border-t border-slate-100 space-y-2">
                            <button
                              type="button"
                              onClick={() =>
                                navigateToOsdSelection({
                                  kind: 'exam-provider',
                                  provider: card.provider,
                                  level: 'B1',
                                })
                              }
                              className={`w-full min-h-[40px] inline-flex items-center justify-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-extrabold transition-colors cursor-pointer ${
                                card.highlighted
                                  ? 'bg-[#EAB308] hover:bg-[#D4AF37] text-[#0F2B5B]'
                                  : 'bg-[#0F2B5B] hover:bg-[#113264] text-white'
                              }`}
                            >
                              <span>{card.titleDe} vorbereiten</span>
                              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>

                            {card.provider === 'telc' && card.telcNewsroomLinkLabelDe && (
                              <button
                                type="button"
                                data-testid="home-telc-newsroom-direct-link"
                                onClick={openNewsroomPage}
                                className="w-full min-h-[36px] inline-flex items-center justify-center gap-1.5 rounded-lg border border-red-200 bg-red-50/70 hover:bg-red-50 px-3 py-1.5 text-[11px] font-extrabold text-[#B91C1C] transition-colors cursor-pointer whitespace-nowrap"
                              >
                                <Newspaper className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                                <span>{card.telcNewsroomLinkLabelDe}</span>
                              </button>
                            )}
                          </div>
                        </article>
                      ))}
                    </div>
                  </section>
                </div>
              </>
            )}

            {/* UNTERANSICHT 1: DEUTSCH ONLINE LERNEN (LIVE-GRUPPENKURSE & TERMINE) */}
            {activeSubview === 'online-courses' && (
              <div className="mx-auto max-w-5xl px-4 sm:px-6 py-8 sm:py-10">
                <HomeLiveCoursesView
                  onBack={() => navigateSubview('overview')}
                  onOpenPlacementTest={() => navigateSubview('placement-test')}
                />
              </div>
            )}
          </main>
        )}
      </div>

      {/* HELLE FUSSZEILE MIT DEZENTEM ADMIN-ZUGANG, LESEPROBE & BESUCHERZÄHLER */}
      <div className="mt-6">
        {isAdmin && (
          <div className="mx-auto max-w-6xl px-4 sm:px-6 pb-2 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-bold">
            {onOpenDozentenStudio && (
              <button
                type="button"
                data-testid="home-dozenten-studio-btn"
                onClick={onOpenDozentenStudio}
                className="inline-flex items-center gap-1.5 text-[#9A6F00] hover:text-[#0F2B5B] transition-colors cursor-pointer"
              >
                <Settings2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Dozent-Studio</span>
              </button>
            )}
            <button
              type="button"
              data-testid="home-admin-folder-btn"
              onClick={onOpenAdminFolder}
              className="inline-flex items-center gap-1.5 text-slate-600 hover:text-[#C81E1E] transition-colors cursor-pointer"
            >
              <FolderLock className="h-3.5 w-3.5 text-[#C81E1E]" aria-hidden="true" />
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
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-600 hover:text-[#0F2B5B] transition-colors cursor-pointer"
            >
              <BookOpen className="h-3.5 w-3.5 text-[#9A6F00]" aria-hidden="true" />
              <span>Kostenlose Leseprobe: GoGermany Lehrbuch · Band 1 (A1)</span>
              <ArrowRight className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
            </button>
          </div>
        )}

        <FooterVisitorBar
          variant="light"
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
