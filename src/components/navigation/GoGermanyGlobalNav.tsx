import {
  ArrowRight,
  Bell,
  Briefcase,
  FolderLock,
  LogIn,
  LogOut,
  Menu,
  Search,
  Settings2,
  User,
  X,
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import type { UserProfile } from '../../types/account';
import type { UiLanguage } from '../../types/exam';
import {
  isQuickBadgeInteractive,
  NIVEAU_QUICK_BADGES,
  PRIMARY_NAV_ITEMS,
  searchGlobalPortalCatalog,
  serializeOsdSelectionToPath,
  type GlobalPortalSearchResult,
  type GlobalPrimaryNavId,
  type OsdPortalSelection,
  type QuickBadgeId,
} from '../../utils/osdPortalNavigationLogic';
import { PUBLIC_ROUTE_PATHS, syncBrowserPublicPath } from '../../utils/publicRouteLogic';
import { LOGO_SRC } from '../BrandLogo';

export interface GoGermanyGlobalNavProps {
  currentUser: UserProfile | null;
  lang?: UiLanguage;
  activeNavId: GlobalPrimaryNavId;
  activeQuickBadgeId: QuickBadgeId | null;
  unreadNotifications?: number;
  onChangeLang?: (lang: UiLanguage) => void;
  onToggleNotifications?: () => void;
  onSelectPrimaryNav: (navId: GlobalPrimaryNavId) => void;
  onSelectQuickBadge: (badgeId: QuickBadgeId) => void;
  onSelectOsdSelection?: (selection: OsdPortalSelection) => void;
  onOpenLogin: () => void;
  onOpenProfile?: () => void;
  onLogout?: () => void;
  onOpenAdminFolder?: () => void;
  onOpenDozentenStudio?: () => void;
}

export function GoGermanyGlobalNav({
  currentUser,
  lang = 'de',
  activeNavId,
  activeQuickBadgeId,
  unreadNotifications = 0,
  onChangeLang,
  onToggleNotifications,
  onSelectPrimaryNav,
  onSelectQuickBadge,
  onSelectOsdSelection,
  onOpenLogin,
  onOpenProfile,
  onLogout,
  onOpenAdminFolder,
  onOpenDozentenStudio,
}: GoGermanyGlobalNavProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
  const searchContainerRef = useRef<HTMLDivElement | null>(null);
  const isAdmin = currentUser?.role === 'admin';
  const firstName = currentUser?.fullName?.trim().split(/\s+/)[0] || 'Konto';

  const searchResults = useMemo(
    () => searchGlobalPortalCatalog(searchQuery, currentUser, 7),
    [searchQuery, currentUser]
  );

  useEffect(() => {
    if (!searchOpen) return;
    const handleClickOutside = (event: MouseEvent) => {
      if (
        searchContainerRef.current &&
        !searchContainerRef.current.contains(event.target as Node)
      ) {
        setSearchOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [searchOpen]);

  const handlePrimaryNavClick = (navId: GlobalPrimaryNavId) => {
    setMobileMenuOpen(false);
    onSelectPrimaryNav(navId);
  };

  const handleTriggerSearchResult = (result: GlobalPortalSearchResult) => {
    setSearchQuery('');
    setSearchOpen(false);
    setMobileMenuOpen(false);
    if (result.action.type === 'placement-test') {
      onSelectQuickBadge('est');
      return;
    }
    if (result.action.type === 'nav') {
      onSelectPrimaryNav(result.action.navId);
      return;
    }
    if (onSelectOsdSelection) {
      onSelectOsdSelection(result.action.selection);
      return;
    }
    syncBrowserPublicPath(serializeOsdSelectionToPath(result.action.selection), 'push');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  return (
    <div data-testid="gogermany-global-nav" className="w-full">
      {/* 1. OBERE MIKRO-LEISTE (HELLES WEISS DIREKT ÜBER DEM BLAUEN HEADER) */}
      <div
        data-testid="osd-top-micro-bar"
        className="w-full border-b border-slate-200 bg-white text-[#0F2B5B]"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-1.5 flex flex-wrap md:flex-nowrap items-center justify-between gap-x-3 gap-y-1.5 lg:gap-4">
          {/* Links: GoGermany.club · Deutsch lernen & Prüfungen */}
          <button
            type="button"
            onClick={() => handlePrimaryNavClick('start')}
            className="hidden md:inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-[#0F2B5B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span className="font-extrabold text-[#0F2B5B]">GoGermany.club</span>
            <span aria-hidden="true" className="text-slate-300">
              ·
            </span>
            <span>Deutsch lernen &amp; Prüfungen</span>
          </button>

          {/* Mitte: Kompakte, farbige Schnell-Auswahl-Badges (auf dem Handy seitlich scrollbar) */}
          <nav
            aria-label="Schnell-Auswahl: Sprachniveaus, Einstufungstest und Ausbildung"
            data-testid="osd-quick-badge-rail"
            className="w-full md:w-auto md:flex-1 min-w-0 flex items-center lg:justify-center gap-1.5 overflow-x-auto py-1.5 px-1 -mx-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {NIVEAU_QUICK_BADGES.map((badge) => {
              const interactive = isQuickBadgeInteractive(badge, currentUser);
              const isActive = activeQuickBadgeId === badge.id;

              return (
                <button
                  key={badge.id}
                  type="button"
                  data-testid={badge.testId}
                  data-active={isActive ? 'true' : 'false'}
                  data-enabled={interactive ? 'true' : 'false'}
                  disabled={!interactive}
                  aria-pressed={interactive ? isActive : undefined}
                  aria-label={
                    interactive
                      ? badge.ariaLabelDe
                      : `${badge.code} – nach Freischaltung verfügbar`
                  }
                  title={
                    interactive
                      ? badge.ariaLabelDe
                      : `${badge.code} wird angezeigt, sobald Inhalte freigeschaltet sind`
                  }
                  onClick={() => {
                    if (interactive) onSelectQuickBadge(badge.id);
                  }}
                  style={
                    interactive
                      ? {
                          backgroundColor: badge.badgeBgHex,
                          color: badge.badgeTextHex,
                        }
                      : undefined
                  }
                  className={`inline-flex h-7 items-center justify-center gap-1 rounded-md px-2.5 text-[11px] font-extrabold tracking-tight transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F2B5B] focus-visible:ring-offset-1 ${
                    !interactive
                      ? 'bg-slate-100 text-slate-400 border border-slate-200 cursor-not-allowed opacity-75'
                      : isActive
                        ? 'ring-2 ring-[#D4AF37] ring-offset-1 shadow-xs scale-[1.03] cursor-pointer'
                        : 'hover:opacity-90 hover:shadow-xs cursor-pointer'
                  }`}
                >
                  {badge.id === 'ausbildung-studio' && (
                    <Briefcase className="h-3 w-3 shrink-0" aria-hidden="true" />
                  )}
                  {badge.id === 'est' ? (
                    <>
                      <span className="hidden sm:inline">Deutsch Einstufungstest</span>
                      <span className="sm:hidden">Einstufungstest</span>
                    </>
                  ) : (
                    <span className="tabular-nums">{badge.code}</span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Rechts: Kompaktes Suchfeld + Sprachumschalter DE | AR */}
          <div className="flex w-full md:w-auto items-center justify-between md:justify-end gap-2 shrink-0">
            <div ref={searchContainerRef} className="relative flex-1 md:flex-initial">
              <label htmlFor="gg-microbar-search" className="sr-only">
                Suche auf GoGermany.club
              </label>
              <div className="relative flex items-center">
                <Search
                  className="pointer-events-none absolute left-2.5 h-3.5 w-3.5 text-slate-400"
                  aria-hidden="true"
                />
                <input
                  id="gg-microbar-search"
                  data-testid="microbar-search-input"
                  type="search"
                  value={searchQuery}
                  onFocus={() => setSearchOpen(true)}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setSearchOpen(true);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Escape') {
                      setSearchOpen(false);
                      return;
                    }
                    if (e.key === 'Enter' && searchResults.length > 0) {
                      e.preventDefault();
                      handleTriggerSearchResult(searchResults[0]);
                    }
                  }}
                  placeholder="Suche…"
                  className="h-7 w-full md:w-[168px] rounded-md border border-slate-200 bg-[#F8FAFC] pl-7 pr-2.5 text-xs font-medium text-[#0F2B5B] placeholder:text-slate-400 focus:border-[#0F2B5B] focus:bg-white focus:outline-none transition-colors"
                />
              </div>

              {searchOpen && searchQuery.trim().length > 0 && (
                <div
                  data-testid="microbar-search-results"
                  role="listbox"
                  aria-label="Suchergebnisse"
                  className="absolute right-0 mt-1.5 w-[290px] sm:w-[340px] rounded-xl border border-slate-200 bg-white p-1.5 shadow-xl z-50"
                >
                  {searchResults.length === 0 ? (
                    <p className="px-3 py-2.5 text-xs text-slate-500">
                      Kein direkter Treffer für „{searchQuery.trim()}“. Probiere z. B. A1, B2,
                      telc, ÖSD, Grammatik oder Newsroom.
                    </p>
                  ) : (
                    searchResults.map((hit) => (
                      <button
                        key={hit.id}
                        type="button"
                        role="option"
                        data-testid={`search-hit-${hit.id}`}
                        onClick={() => handleTriggerSearchResult(hit)}
                        className="w-full flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-left hover:bg-[#EFF6FF] transition-colors cursor-pointer"
                      >
                        <span
                          style={{
                            backgroundColor: hit.badgeBgHex,
                            color: hit.badgeTextHex,
                          }}
                          className="inline-flex h-5 min-w-[38px] items-center justify-center rounded px-1.5 text-[10px] font-extrabold shrink-0"
                        >
                          {hit.badgeCode}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-xs font-bold text-[#0F2B5B]">
                            {hit.titleDe}
                          </span>
                          <span className="block truncate text-[11px] text-slate-500">
                            {hit.subtitleDe}
                          </span>
                        </span>
                      </button>
                    ))
                  )}
                </div>
              )}
            </div>

            {/* Sprachumschalter DE | AR */}
            <div
              role="group"
              aria-label="Sprache wählen"
              data-testid="microbar-lang-switcher"
              className="inline-flex h-7 items-center rounded-md border border-slate-200 bg-[#F8FAFC] p-0.5 text-[11px] font-extrabold shrink-0"
            >
              <button
                type="button"
                data-testid="microbar-lang-de"
                aria-pressed={lang === 'de'}
                onClick={() => onChangeLang?.('de')}
                className={`h-6 rounded px-2 transition-colors cursor-pointer whitespace-nowrap ${
                  lang === 'de'
                    ? 'bg-[#0F2B5B] text-white'
                    : 'text-slate-600 hover:text-[#0F2B5B]'
                }`}
              >
                DE
              </button>
              <button
                type="button"
                data-testid="microbar-lang-ar"
                aria-pressed={lang === 'ar'}
                onClick={() => onChangeLang?.('ar')}
                className={`h-6 rounded px-2 transition-colors cursor-pointer whitespace-nowrap ${
                  lang === 'ar'
                    ? 'bg-[#0F2B5B] text-white'
                    : 'text-slate-600 hover:text-[#0F2B5B]'
                }`}
              >
                AR
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 2. BLAUER HAUPT-HEADER (TIEFES MARINEBLAU #0F2B5B MIT WEISSER SCHRIFT & GOLD-AKZENT) */}
      <header
        data-testid="home-dark-header"
        className="sticky top-0 z-30 border-b border-[#0A1F44] bg-[#0F2B5B] text-white shadow-sm"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-4">
          {/* Links: Unverändertes rundes GoGermany-Logo-Bild + „GoGermany.club“ in Weiß */}
          <button
            type="button"
            data-testid="global-nav-logo-btn"
            onClick={() => handlePrimaryNavClick('start')}
            aria-label="GoGermany.club – Zur Startseite"
            className="inline-flex items-center gap-2.5 rounded-lg text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EAB308] cursor-pointer shrink-0 whitespace-nowrap"
          >
            <img
              src={LOGO_SRC}
              alt="GoGermany.club Logo — Prof. Khalid"
              referrerPolicy="no-referrer"
              className="h-9 w-9 sm:h-10 sm:w-10 shrink-0 rounded-full object-cover ring-2 ring-[#D4AF37] shadow-xs"
            />
            <span className="font-display text-base sm:text-lg font-extrabold tracking-tight text-white whitespace-nowrap">
              GoGermany<span className="text-[#EAB308]">.club</span>
            </span>
          </button>

          {/* Rechts: Klare, ruhige 6 Menüpunkte + Online-Kurse Button + Konto */}
          <div className="flex items-center gap-3 xl:gap-5 min-w-0">
            <nav
              aria-label="Hauptnavigation"
              data-testid="global-primary-nav"
              className="hidden xl:flex items-center gap-5 min-w-0"
            >
              {PRIMARY_NAV_ITEMS.map((item) => {
                const isActive = activeNavId === item.id;
                if (item.isPrimaryAccent) {
                  return (
                    <button
                      key={item.id}
                      type="button"
                      data-testid={item.testId}
                      aria-label={item.ariaLabelDe}
                      onClick={() => handlePrimaryNavClick(item.id)}
                      aria-current={isActive ? 'page' : undefined}
                      className={`inline-flex h-9 items-center gap-1.5 rounded-lg border px-3.5 text-xs xl:text-[13px] font-extrabold transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EAB308] ${
                        isActive
                          ? 'border-[#EAB308] bg-[#EAB308] text-[#0F2B5B]'
                          : 'border-[#D4AF37]/80 bg-white/10 hover:bg-[#EAB308] hover:border-[#EAB308] hover:text-[#0F2B5B] text-white'
                      }`}
                    >
                      <span>{item.labelDe}</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  );
                }

                return (
                  <button
                    key={item.id}
                    type="button"
                    data-testid={item.testId}
                    aria-label={item.ariaLabelDe}
                    onClick={() => handlePrimaryNavClick(item.id)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`relative py-2 text-[13px] font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EAB308] rounded ${
                      isActive
                        ? 'text-[#EAB308]'
                        : 'text-white/90 hover:text-white'
                    }`}
                  >
                    <span>{item.labelDe}</span>
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-0 bottom-0 h-[2px] rounded-full bg-[#EAB308]"
                      />
                    )}
                  </button>
                );
              })}
            </nav>

            {/* Konto / Admin / Mobile-Toggle */}
            <div className="flex items-center gap-2 shrink-0">
              {isAdmin && onToggleNotifications && unreadNotifications > 0 && (
                <button
                  type="button"
                  data-testid="home-notifications-btn"
                  onClick={onToggleNotifications}
                  aria-label={`${unreadNotifications} offene Benachrichtigungen`}
                  className="inline-flex h-9 items-center gap-1 rounded-lg border border-white/20 bg-white/10 hover:bg-white/15 px-2.5 text-xs font-extrabold text-white transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Bell className="h-3.5 w-3.5 text-[#EAB308]" aria-hidden="true" />
                  <span className="tabular-nums text-[#EAB308]">{unreadNotifications}</span>
                </button>
              )}

              {isAdmin && onOpenDozentenStudio && (
                <button
                  type="button"
                  data-testid="global-nav-studio-btn"
                  onClick={onOpenDozentenStudio}
                  className="hidden 2xl:inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#EAB308]/50 bg-[#EAB308]/15 hover:bg-[#EAB308]/25 px-3 text-xs font-extrabold text-[#FEF08A] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Settings2 className="h-3.5 w-3.5 text-[#EAB308]" aria-hidden="true" />
                  <span>Studio</span>
                </button>
              )}

              {isAdmin && onOpenAdminFolder && (
                <button
                  type="button"
                  data-testid="home-dozent-header-btn"
                  onClick={onOpenAdminFolder}
                  className="hidden sm:inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#DC2626] hover:bg-[#B91C1C] px-3 text-xs font-extrabold text-white transition-colors cursor-pointer whitespace-nowrap"
                >
                  <FolderLock className="h-3.5 w-3.5 text-white" aria-hidden="true" />
                  <span>Dozent</span>
                </button>
              )}

              {currentUser ? (
                <div className="flex items-center gap-1.5">
                  {onOpenProfile && (
                    <button
                      type="button"
                      data-testid="home-profile-btn"
                      onClick={onOpenProfile}
                      title={currentUser.fullName}
                      className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-white/20 bg-white/10 hover:bg-white/20 px-3 text-xs font-bold text-white transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <User className="h-3.5 w-3.5 text-[#EAB308]" aria-hidden="true" />
                      <span className="max-w-[84px] truncate">{firstName}</span>
                    </button>
                  )}
                  {onLogout && (
                    <button
                      type="button"
                      data-testid="global-nav-logout-btn"
                      onClick={onLogout}
                      aria-label="Abmelden"
                      title="Abmelden"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/20 bg-white/10 text-white/85 hover:bg-rose-500/25 hover:text-white transition-colors cursor-pointer shrink-0"
                    >
                      <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  )}
                </div>
              ) : (
                <button
                  type="button"
                  data-testid="home-login-header-btn"
                  onClick={onOpenLogin}
                  className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#EAB308] hover:bg-[#D4AF37] px-3 sm:px-3.5 text-xs font-extrabold text-[#0F2B5B] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <LogIn className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Anmelden</span>
                </button>
              )}

              {/* Mobile / Tablet Hamburger Toggle (< xl) */}
              <button
                type="button"
                data-testid="global-mobile-menu-toggle"
                aria-label={mobileMenuOpen ? 'Menü schließen' : 'Hauptmenü öffnen'}
                aria-expanded={mobileMenuOpen}
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                className="xl:hidden inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/25 bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer shrink-0"
              >
                {mobileMenuOpen ? (
                  <X className="h-4 w-4 text-[#EAB308]" aria-hidden="true" />
                ) : (
                  <Menu className="h-4 w-4 text-white" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Klappbares Mobile-/Tablet-Hauptmenü (< xl) */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile Hauptnavigation"
            data-testid="global-mobile-nav-drawer"
            className="xl:hidden border-t border-white/15 bg-[#113264] px-4 py-3 space-y-1.5 shadow-lg"
          >
            <button
              type="button"
              onClick={() => handlePrimaryNavClick('start')}
              className={`w-full min-h-[44px] flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-bold transition-colors cursor-pointer ${
                activeNavId === 'start'
                  ? 'bg-white/15 text-[#EAB308] border border-[#EAB308]/50'
                  : 'text-white hover:bg-white/10 border border-transparent'
              }`}
            >
              <span>Startseite</span>
              <ArrowRight className="h-4 w-4 text-[#EAB308]" aria-hidden="true" />
            </button>

            {PRIMARY_NAV_ITEMS.map((item) => {
              const isActive = activeNavId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  data-testid={`mobile-${item.testId}`}
                  onClick={() => handlePrimaryNavClick(item.id)}
                  className={`w-full min-h-[44px] flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-bold transition-colors cursor-pointer ${
                    item.isPrimaryAccent
                      ? 'bg-[#EAB308] text-[#0F2B5B] border border-[#EAB308]'
                      : isActive
                        ? 'bg-white/15 text-[#EAB308] border border-[#EAB308]/50'
                        : 'text-white hover:bg-white/10 border border-transparent'
                  }`}
                >
                  <span>{item.labelDe}</span>
                  <ArrowRight
                    className={`h-4 w-4 ${
                      item.isPrimaryAccent ? 'text-[#0F2B5B]' : 'text-[#EAB308]'
                    }`}
                    aria-hidden="true"
                  />
                </button>
              );
            })}

            {isAdmin && onOpenDozentenStudio && (
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenDozentenStudio();
                }}
                className="w-full min-h-[44px] flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-bold text-[#FEF08A] bg-white/10 border border-[#EAB308]/35 cursor-pointer"
              >
                <span>Dozenten-Studio</span>
                <Settings2 className="h-4 w-4 text-[#EAB308]" aria-hidden="true" />
              </button>
            )}
            {isAdmin && onOpenAdminFolder && (
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenAdminFolder();
                }}
                className="w-full min-h-[44px] flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-bold text-white bg-[#DC2626]/90 border border-[#DC2626] cursor-pointer"
              >
                <span>Teilnehmer-Ordner (Dozent)</span>
                <FolderLock className="h-4 w-4 text-white" aria-hidden="true" />
              </button>
            )}
          </nav>
        )}
      </header>
    </div>
  );
}
