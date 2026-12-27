import {
  ArrowRight,
  Bell,
  BookOpen,
  Briefcase,
  Clock,
  FolderLock,
  GraduationCap,
  Lock,
  LogIn,
  MessageCircle,
  Newspaper,
  Play,
  Settings2,
  Video,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import type { PublicVisitorSummary, UserProfile } from '../../types/account';
import type { UiLanguage } from '../../types/exam';
import {
  buildWhatsAppHref,
  DEFAULT_CONTACT_SETTINGS,
} from '../../utils/contactConfig';
import {
  HOME_MAIN_TILES,
  type HomeSubviewId,
} from '../../utils/homeLandingHubLogic';
import {
  parsePublicRouteFromLocation,
  PUBLIC_ROUTE_PATHS,
  syncBrowserPublicPath,
} from '../../utils/publicRouteLogic';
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
import { BrandLogo, LOGO_SRC } from '../BrandLogo';
import { DirectShareLinkButton } from '../common/DirectShareLinkButton';
import { FooterVisitorBar } from '../FooterVisitorBar';
import { WelcomeVideoPlayerModal } from '../WelcomeVideoPlayerModal';
import { HomeLiveCoursesView } from './HomeLiveCoursesView';
import { HomePlacementTestView } from './HomePlacementTestView';

interface TwoPathHomeViewProps {
  currentUser: UserProfile | null;
  visitorSummary: PublicVisitorSummary;
  lang?: UiLanguage;
  unreadNotifications?: number;
  onChangeLang?: (lang: UiLanguage) => void;
  onToggleNotifications?: () => void;
  onChooseLearnPath: () => void;
  onChooseExamPath: () => void;
  onOpenCareerModal: () => void;
  onOpenLogin: (prompt?: string) => void;
  onOpenRegister?: () => void;
  onOpenProfile: () => void;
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
  onOpenCareerModal,
  onOpenLogin,
  onOpenRegister,
  onOpenProfile,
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
  const userInitial =
    currentUser?.fullName?.trim().charAt(0).toUpperCase() || 'G';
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

  const getShareTitleForHomeSubview = (subview: HomeSubviewId): string => {
    if (subview === 'online-courses') return 'GoGermany · Deutsch online lernen';
    if (subview === 'placement-test') return 'GoGermany · Einstufungstest Deutsch (A1–B2)';
    if (subview === 'self-study') return 'GoGermany · Deutsch selber lernen';
    return 'GoGermany · Deutsch lernen & Prüfungen';
  };

  const [activeSubview, setActiveSubview] = useState<HomeSubviewId>(
    resolveHomeSubviewFromLocation
  );

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const syncFromLocation = () => {
      setActiveSubview(resolveHomeSubviewFromLocation());
    };
    window.addEventListener('popstate', syncFromLocation);
    window.addEventListener('hashchange', syncFromLocation);
    return () => {
      window.removeEventListener('popstate', syncFromLocation);
      window.removeEventListener('hashchange', syncFromLocation);
    };
  }, []);

  const navigateSubview = (next: HomeSubviewId) => {
    syncBrowserPublicPath(getPathForHomeSubview(next), 'push');
    setActiveSubview(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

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
        {/* 1. DUNKLES GOGERMANY MARKEN-HEADER-DESIGN */}
        <header
          data-testid="home-dark-header"
          className="sticky top-0 z-30 border-b border-white/10 bg-[#0B1120]/95 backdrop-blur-md"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 py-3 flex items-center justify-between gap-4">
            <BrandLogo variant="dark" size="md" showSubtitle={false} />

            <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
              <DirectShareLinkButton
                path={getPathForHomeSubview(activeSubview)}
                shareTitle={getShareTitleForHomeSubview(activeSubview)}
                variant="dark"
                size="sm"
                hideLabelOnMobile
                testId="home-header-copy-link-btn"
              />

              {/* Sprach-Button [ AR ] / [ DE ] */}
              {onChangeLang && (
                <button
                  type="button"
                  data-testid="home-lang-toggle-btn"
                  onClick={() => onChangeLang(lang === 'de' ? 'ar' : 'de')}
                  aria-label={
                    lang === 'de'
                      ? 'Sprache auf Arabisch umstellen'
                      : 'Sprache auf Deutsch umstellen'
                  }
                  className="inline-flex h-10 min-w-[44px] items-center justify-center rounded-xl border border-white/15 bg-white/[0.06] hover:bg-white/12 hover:border-[#FBBF24]/50 px-3 text-xs font-extrabold tracking-wider text-slate-100 transition-colors cursor-pointer whitespace-nowrap"
                >
                  {lang === 'de' ? 'AR' : 'DE'}
                </button>
              )}

              {/* Benachrichtigungs-Glocke (nur für Admin/Dozent, wenn Anfragen vorliegen) */}
              {isAdmin && onToggleNotifications && unreadNotifications > 0 && (
                <button
                  type="button"
                  data-testid="home-notifications-btn"
                  onClick={onToggleNotifications}
                  aria-label={`${unreadNotifications} offene Benachrichtigungen`}
                  className="relative inline-flex h-10 items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.06] hover:bg-white/12 hover:border-[#FBBF24]/50 px-3 text-xs font-extrabold text-slate-100 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Bell className="h-4 w-4 text-[#FBBF24]" aria-hidden="true" />
                  <span className="inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[#EF4444] px-1.5 text-[11px] font-black text-white tabular-nums">
                    {unreadNotifications}
                  </span>
                </button>
              )}

              {/* Roter Button [ Dozent ] (nur für Admin/Dozent -> Teilnehmer-Ordner & Live-Besucher) */}
              {isAdmin && (
                <button
                  type="button"
                  data-testid="home-dozent-header-btn"
                  onClick={onOpenAdminFolder}
                  className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-[#DC2626] hover:bg-[#B91C1C] px-3.5 text-xs sm:text-sm font-extrabold text-white shadow-[0_4px_14px_rgba(220,38,38,0.35)] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <FolderLock className="h-4 w-4 text-white" aria-hidden="true" />
                  <span>Dozent</span>
                </button>
              )}

              {/* Rundes Profil-Avatar-Symbol (eingeloggt) oder Anmelden / Registrieren (Gast) */}
              {currentUser ? (
                <button
                  type="button"
                  data-testid="home-profile-btn"
                  onClick={onOpenProfile}
                  aria-label={`Mein Profil öffnen (${currentUser.fullName})`}
                  title={currentUser.fullName}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#FBBF24]/70 bg-[#1E293B] hover:bg-[#27354C] text-sm font-extrabold text-white shadow-xs transition-colors cursor-pointer shrink-0"
                >
                  <span aria-hidden="true">{userInitial}</span>
                </button>
              ) : (
                <button
                  type="button"
                  data-testid="home-login-btn"
                  onClick={() => onOpenLogin()}
                  className="inline-flex h-10 items-center gap-2 rounded-xl bg-[#FBBF24] hover:bg-[#F59E0B] px-4 text-xs sm:text-sm font-extrabold text-[#0B1120] shadow-[0_4px_16px_rgba(251,191,36,0.22)] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <LogIn className="h-4 w-4" aria-hidden="true" />
                  <span className="sm:hidden">Anmelden</span>
                  <span className="hidden sm:inline">Anmelden / Registrieren</span>
                </button>
              )}
            </div>
          </div>
        </header>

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

        {/* 2. HERO-BEREICH + 3 KLARE HAUPTFLÄCHEN IM DUNKEL-EDLEN STIL */}
        {activeSubview !== 'placement-test' && (
        <main className="mx-auto max-w-[740px] px-4 sm:px-6 pt-8 sm:pt-11 pb-12 space-y-7">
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

                {/* Große fette Überschrift: Willkommen bei GOGERMANY + gespiegelte Buttons (Newsroom links, Online-Kurse rechts) */}
                <div className="relative flex flex-col items-center">
                  <h1 className="font-display font-black tracking-tight leading-[1.08] text-balance">
                    <span className="block text-2xl sm:text-4xl font-extrabold text-white">
                      Willkommen bei
                    </span>
                    <span className="mt-1 block text-4xl sm:text-6xl tracking-tight">
                      <span className="text-[#F87171]">GO</span>
                      <span className="text-white">GERMANY</span>
                    </span>
                  </h1>

                  <div className="mt-3 flex flex-wrap items-center justify-center gap-2.5 md:mt-0 md:contents">
                    {onOpenNewsroom && (
                      <button
                        type="button"
                        data-testid="hero-newsroom-badge"
                        onClick={onOpenNewsroom}
                        aria-label="Newsroom öffnen — Aktuelles aus Deutschland"
                        className="group md:absolute md:right-full md:top-1/2 md:-translate-y-1/2 md:mr-4 inline-flex min-h-[40px] items-center gap-1.5 rounded-full border-[1.5px] border-[#FBBF24]/90 bg-gradient-to-r from-[#1E293B] to-[#0F172A] hover:from-[#26354D] hover:to-[#162033] px-4 py-1.5 text-xs sm:text-sm font-extrabold tracking-tight text-white shadow-[0_6px_22px_rgba(15,23,42,0.5)] hover:shadow-[0_8px_26px_rgba(251,191,36,0.24)] md:rotate-2 md:hover:rotate-0 transition-all duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBBF24] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0F172A]"
                      >
                        <Newspaper className="h-3.5 w-3.5 shrink-0 text-[#FBBF24]" aria-hidden="true" />
                        <span className="text-white group-hover:text-[#FDE68A] transition-colors">
                          Newsroom
                        </span>
                        <ArrowRight
                          className="h-3.5 w-3.5 shrink-0 text-[#FBBF24] transition-transform duration-150 group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </button>
                    )}

                    <button
                      type="button"
                      data-testid="hero-online-courses-badge"
                      onClick={() => navigateSubview('online-courses')}
                      aria-label="Online-Kurse öffnen — Deutsch online lernen"
                      className="group md:absolute md:left-full md:top-1/2 md:-translate-y-1/2 md:ml-4 inline-flex min-h-[40px] items-center gap-1.5 rounded-full border-[1.5px] border-[#FBBF24] bg-gradient-to-r from-[#DC2626] to-[#B91C1C] hover:from-[#EF4444] hover:to-[#DC2626] px-4 py-1.5 text-xs sm:text-sm font-extrabold tracking-tight text-white shadow-[0_6px_22px_rgba(220,38,38,0.42)] hover:shadow-[0_8px_26px_rgba(251,191,36,0.34)] md:-rotate-2 md:hover:rotate-0 transition-all duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBBF24] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0F172A]"
                    >
                      <Video className="h-3.5 w-3.5 shrink-0 text-[#FBBF24]" aria-hidden="true" />
                      <span>Online-Kurse</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 shrink-0 text-[#FBBF24] transition-transform duration-150 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </button>
                  </div>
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

          {/* UNTERANSICHT 3: DEUTSCH SELBER LERNEN (ALLE 4 BESTEHENDEN KACHELN UNVERÄNDERT) */}
          {activeSubview === 'self-study' && (
            <section
              data-testid="home-self-study-view"
              aria-label="Deutsch selber lernen — alle 4 Lern- und Prüfungsbereiche"
              className="space-y-5"
            >
              {/* Klarer Zurück-Button oben + Direktlink */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  data-testid="self-study-back-btn"
                  onClick={() => navigateSubview('overview')}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-white/15 bg-white/[0.06] hover:bg-white/12 hover:border-[#FBBF24]/55 px-4 py-2 text-xs sm:text-sm font-extrabold text-slate-100 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBBF24]"
                >
                  <span>← Zurück</span>
                </button>

                <div className="flex items-center gap-2.5">
                  <DirectShareLinkButton
                    path={PUBLIC_ROUTE_PATHS.selfStudy}
                    shareTitle="GoGermany · Deutsch selber lernen"
                    variant="dark"
                    size="sm"
                    showShareButton
                    testId="self-study-copy-link-btn"
                  />
                  <span className="hidden sm:inline text-xs font-extrabold uppercase tracking-wider text-[#FBBF24]">
                    4 Lernbereiche
                  </span>
                </div>
              </div>

              {/* Überschrift der Unteransicht */}
              <div className="rounded-2xl border border-white/12 bg-[#1E293B]/90 p-5 shadow-[0_10px_26px_rgba(0,0,0,0.26)] space-y-1.5">
                <h2 className="font-display text-xl sm:text-2xl font-extrabold tracking-tight text-white">
                  Deutsch selber lernen
                </h2>
                <p
                  dir="rtl"
                  lang="ar"
                  className="text-sm sm:text-base font-bold text-[#FBBF24] text-left"
                >
                  تعلم الألمانية ذاتيًا · اختر مسارك من الأقسام الأربعة
                </p>
                <p className="text-xs sm:text-sm text-slate-300">
                  A1–C2, telc/Goethe/ÖSD, Ausbildung-Studio &amp; mündlicher Prüfer
                </p>
              </div>

              <div className="space-y-4">
                {/* KARTE 1: DEUTSCH LERNEN FÜR ALLE NIVEAUS */}
                <div className="group relative w-full overflow-hidden rounded-2xl border border-white/12 bg-[#1E293B]/95 text-left shadow-[0_10px_28px_rgba(0,0,0,0.28)] hover:bg-[#243249] hover:border-[#FBBF24]/55 hover:-translate-y-0.5 hover:shadow-[0_16px_38px_rgba(0,0,0,0.40)] transition-all duration-150">
                  <button
                    type="button"
                    data-testid="home-path-learn"
                    onClick={onChooseLearnPath}
                    className="w-full p-5 sm:p-6 pb-4 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#FBBF24]"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-start gap-3.5 sm:gap-4 min-w-0">
                        <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#0F172A] text-[#FBBF24] border border-[#FBBF24]/30">
                          <BookOpen className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true" />
                        </span>

                        <div className="space-y-1 min-w-0">
                          <h3 className="font-display text-lg sm:text-2xl font-extrabold tracking-tight text-white leading-snug">
                            Deutsch lernen für alle Niveaus
                          </h3>
                          <p
                            dir="rtl"
                            className="text-sm sm:text-base font-bold text-[#FBBF24] leading-snug text-left"
                          >
                            تعلم اللغة الألمانية لجميع المستويات
                          </p>
                        </div>
                      </div>

                      <span
                        aria-hidden="true"
                        className="hidden sm:inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#0F172A]/80 text-slate-200 group-hover:bg-[#FBBF24] group-hover:text-[#0B1120] group-hover:border-[#FBBF24] transition-colors"
                      >
                        <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5" />
                      </span>
                    </div>

                    <p className="mt-3.5 text-xs sm:text-sm font-medium text-slate-300">
                      A1 · A2 · B1 · B2 · C1 · C2 — Grammatik, Wortschatz, Redewendungen &amp; Übungen
                    </p>
                  </button>

                  <div className="px-5 sm:px-6 py-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-2.5 bg-[#0F172A]/25">
                    <DirectShareLinkButton
                      path={PUBLIC_ROUTE_PATHS.learnLevel}
                      shareTitle="GoGermany · Deutsch lernen (A1–C2)"
                      variant="dark"
                      size="xs"
                      showShareButton
                      testId="self-study-copy-link-learn"
                    />
                    <button
                      type="button"
                      onClick={onChooseLearnPath}
                      className="inline-flex shrink-0 items-center gap-1.5 text-xs sm:text-sm font-extrabold text-[#FBBF24] group-hover:text-white transition-colors whitespace-nowrap cursor-pointer"
                    >
                      <span>Niveau wählen</span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </div>

                {/* KARTE 2: DEUTSCH-PRÜFUNGSVORBEREITUNG (MIT GROSSEM TELC) */}
                <div className="group relative w-full overflow-hidden rounded-2xl border border-[#F87171]/35 bg-[#1E293B]/95 text-left shadow-[0_10px_28px_rgba(0,0,0,0.28)] hover:bg-[#243249] hover:border-[#F87171]/70 hover:-translate-y-0.5 hover:shadow-[0_16px_38px_rgba(0,0,0,0.42)] transition-all duration-150">
                  <button
                    type="button"
                    data-testid="home-path-exam"
                    onClick={onChooseExamPath}
                    className="w-full p-5 sm:p-6 pb-4 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#F87171]"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-start gap-3.5 sm:gap-4 min-w-0">
                        <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#0F172A] text-[#F87171] border border-[#F87171]/35">
                          <GraduationCap className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true" />
                        </span>

                        <div className="space-y-1 min-w-0">
                          <h3 className="font-display text-lg sm:text-2xl font-extrabold tracking-tight text-white leading-snug">
                            Deutsch-Prüfungsvorbereitung für alle:{' '}
                            <span className="text-[#F87171] text-xl sm:text-[26px] tracking-wide font-black">
                              TELC
                            </span>{' '}
                            <span className="text-slate-400 font-bold">·</span> ÖSD{' '}
                            <span className="text-slate-400 font-bold">·</span> Goethe
                          </h3>
                          <p
                            dir="rtl"
                            className="text-sm sm:text-base font-bold text-[#FBBF24] leading-snug text-left"
                          >
                            التحضير لامتحانات اللغة الألمانية:{' '}
                            <span className="text-[#F87171] font-black">TELC</span> · ÖSD · Goethe
                          </p>
                        </div>
                      </div>

                      <span
                        aria-hidden="true"
                        className="hidden sm:inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#F87171]/30 bg-[#0F172A]/80 text-[#F87171] group-hover:bg-[#EF4444] group-hover:text-white group-hover:border-[#EF4444] transition-colors"
                      >
                        <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5" />
                      </span>
                    </div>

                    <p className="mt-3.5 text-xs sm:text-sm font-medium text-slate-300">
                      A1 · A2 · B1 · B2 · C1 · C2 — TELC, Goethe &amp; ÖSD Modellprüfungen
                    </p>
                  </button>

                  <div className="px-5 sm:px-6 py-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-2.5 bg-[#0F172A]/25">
                    <DirectShareLinkButton
                      path={PUBLIC_ROUTE_PATHS.examLevel}
                      shareTitle="GoGermany · Prüfungsvorbereitung (TELC · ÖSD · Goethe)"
                      variant="dark"
                      size="xs"
                      showShareButton
                      testId="self-study-copy-link-exam"
                    />
                    <button
                      type="button"
                      onClick={onChooseExamPath}
                      className="inline-flex shrink-0 items-center gap-1.5 text-xs sm:text-sm font-extrabold text-[#F87171] group-hover:text-white transition-colors whitespace-nowrap cursor-pointer"
                    >
                      <span>Prüfung starten</span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </div>

                {/* KARTE 3: AUSBILDUNG & BEWERBUNGS-STUDIO */}
                <button
                  type="button"
                  data-testid="home-path-career"
                  onClick={onOpenCareerModal}
                  className="group relative w-full overflow-hidden rounded-2xl border border-[#FBBF24]/30 bg-[#1E293B]/95 p-5 sm:p-6 text-left shadow-[0_10px_28px_rgba(0,0,0,0.28)] hover:bg-[#243249] hover:border-[#FBBF24]/70 hover:-translate-y-0.5 hover:shadow-[0_16px_38px_rgba(0,0,0,0.40)] transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBBF24]"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-3.5 sm:gap-4 min-w-0">
                      <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#0F172A] text-[#FBBF24] border border-[#FBBF24]/30">
                        <Briefcase className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true" />
                      </span>

                      <div className="space-y-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                          <h3 className="font-display text-lg sm:text-2xl font-extrabold tracking-tight text-white leading-snug">
                            Ausbildung &amp; Bewerbungs-Studio
                          </h3>
                          {!hasApprovedAccess && (
                            <span
                              data-testid="home-career-lock-badge"
                              className="inline-flex items-center gap-1 text-xs font-bold text-[#FBBF24]"
                            >
                              <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Anmeldung erforderlich</span>
                            </span>
                          )}
                        </div>
                        <p
                          dir="rtl"
                          className="text-sm sm:text-base font-bold text-[#FBBF24] leading-snug text-left"
                        >
                          التكوين المهني في ألمانيا واستوديو السيرة الذاتية
                        </p>
                      </div>
                    </div>

                    <span
                      aria-hidden="true"
                      className="hidden sm:inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#FBBF24]/30 bg-[#0F172A]/80 text-[#FBBF24] group-hover:bg-[#FBBF24] group-hover:text-[#0B1120] group-hover:border-[#FBBF24] transition-colors"
                    >
                      {hasApprovedAccess ? (
                        <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5" />
                      ) : (
                        <Lock className="h-4 w-4" />
                      )}
                    </span>
                  </div>

                  <div className="mt-4 pt-3.5 border-t border-white/10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-4">
                    <p className="text-xs sm:text-sm font-medium text-slate-300 flex-1 min-w-0">
                      Ausbildungsplätze finden, Lebenslauf &amp; Anschreiben erstellen, Vorstellungsgespräch trainieren
                    </p>
                    <span className="inline-flex shrink-0 items-center gap-1.5 text-xs sm:text-sm font-extrabold text-[#FBBF24] group-hover:text-white transition-colors whitespace-nowrap">
                      {hasApprovedAccess ? (
                        <>
                          <span>Studio öffnen</span>
                          <ArrowRight
                            className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                            aria-hidden="true"
                          />
                        </>
                      ) : (
                        <>
                          <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Freischalten</span>
                        </>
                      )}
                    </span>
                  </div>
                </button>

                {/* KARTE 4: WILLKOMMEN BEI DEINEM PRÜFER (MÜNDLICH TELC) IN SCHWARZ-ROT-GOLD MIT PROF. KHALID LOGO */}
                <button
                  type="button"
                  data-testid="home-oral-examiner-tile"
                  onClick={() => {
                    if (currentUser && onOpenOralExaminer) {
                      onOpenOralExaminer();
                    } else {
                      syncBrowserPublicPath(PUBLIC_ROUTE_PATHS.selfStudyOralExaminer, 'push');
                    }
                  }}
                  className="group relative w-full overflow-hidden rounded-2xl border border-[#FBBF24]/55 bg-gradient-to-r from-[#0F172A] via-[#1C1917] to-[#1E1B18] p-5 sm:p-6 text-left shadow-[0_12px_32px_rgba(0,0,0,0.38)] hover:border-[#FBBF24] hover:-translate-y-0.5 hover:shadow-[0_18px_42px_rgba(200,30,30,0.28)] transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBBF24]"
                >
                  {/* Schwarz-Rot-Gold Akzentlinie */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-1 flex"
                  >
                    <span className="flex-1 bg-[#0F172A]" />
                    <span className="flex-1 bg-[#C81E1E]" />
                    <span className="flex-1 bg-[#FBBF24]" />
                  </div>

                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-3.5 sm:gap-4 min-w-0">
                      <img
                        src={LOGO_SRC}
                        alt="GoGermany Prüfer — Prof. Khalid"
                        referrerPolicy="no-referrer"
                        className="h-13 w-13 sm:h-14 sm:w-14 shrink-0 rounded-full object-cover ring-2 ring-[#FBBF24] shadow-[0_0_20px_rgba(251,191,36,0.32)]"
                      />

                      <div className="space-y-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                          <h3 className="font-display text-lg sm:text-2xl font-extrabold tracking-tight text-white leading-snug">
                            🎤 Willkommen bei deinem Prüfer (Mündlich telc)
                          </h3>
                          {(!currentUser || !onOpenOralExaminer) && (
                            <span className="inline-flex items-center gap-1 text-xs font-bold text-[#FBBF24]">
                              <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Nach Anmeldung verfügbar</span>
                            </span>
                          )}
                        </div>
                        <p
                          dir="rtl"
                          lang="ar"
                          className="text-sm sm:text-base font-bold text-[#FBBF24] leading-snug text-left"
                        >
                          مرحباً بك مع ممتحنك الشفوي ·{' '}
                          <span className="text-[#F87171] font-black">telc B1 &amp; B2</span>
                        </p>
                      </div>
                    </div>

                    <span
                      aria-hidden="true"
                      className="hidden sm:inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#FBBF24]/45 bg-[#C81E1E] text-white group-hover:bg-[#FBBF24] group-hover:text-[#0F172A] group-hover:border-[#FBBF24] transition-colors"
                    >
                      {currentUser && onOpenOralExaminer ? (
                        <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5" />
                      ) : (
                        <Lock className="h-4 w-4" />
                      )}
                    </span>
                  </div>

                  <div className="mt-4 pt-3.5 border-t border-white/10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-4">
                    <p className="text-xs sm:text-sm font-medium text-slate-300 flex-1 min-w-0">
                      Offizieller telc-Ablauf (Teil 1 · Teil 2 · Teil 3) · Sprachausgabe &amp; Bewertung DE + AR · Kostenlos
                    </p>
                    <span className="inline-flex shrink-0 items-center gap-1.5 text-xs sm:text-sm font-extrabold text-[#FBBF24] group-hover:text-white transition-colors whitespace-nowrap">
                      {currentUser && onOpenOralExaminer ? (
                        <>
                          <span>Prüfung starten</span>
                          <ArrowRight
                            className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                            aria-hidden="true"
                          />
                        </>
                      ) : (
                        <>
                          <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Anmelden &amp; starten</span>
                        </>
                      )}
                    </span>
                  </div>
                </button>
              </div>
            </section>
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
