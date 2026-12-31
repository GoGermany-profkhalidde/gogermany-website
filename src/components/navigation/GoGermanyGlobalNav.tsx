import {
  ArrowRight,
  Bell,
  FolderLock,
  LogIn,
  LogOut,
  Menu,
  Settings2,
  User,
  X,
} from 'lucide-react';
import { useState } from 'react';
import type { UserProfile } from '../../types/account';
import type { UiLanguage } from '../../types/exam';
import {
  PRIMARY_NAV_ITEMS,
  type GlobalPrimaryNavId,
  type OsdPortalSelection,
  type QuickBadgeId,
} from '../../utils/osdPortalNavigationLogic';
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
  unreadNotifications = 0,
  onChangeLang,
  onToggleNotifications,
  onSelectPrimaryNav,
  onOpenLogin,
  onOpenProfile,
  onLogout,
  onOpenAdminFolder,
  onOpenDozentenStudio,
}: GoGermanyGlobalNavProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const isAdmin = currentUser?.role === 'admin';
  const firstName = currentUser?.fullName?.trim().split(/\s+/)[0] || 'Konto';

  const handlePrimaryNavClick = (navId: GlobalPrimaryNavId) => {
    setMobileMenuOpen(false);
    onSelectPrimaryNav(navId);
  };

  return (
    <div data-testid="gogermany-global-nav" className="w-full">

      {/* 2. BLAUER HAUPT-HEADER (TIEFES MARINEBLAU #0F2B5B MIT WEISSER SCHRIFT & GOLD-AKZENT) */}
      <header
        data-testid="home-dark-header"
        className="sticky top-0 z-30 border-b border-[#0A1F44] bg-[#0F2B5B] text-white shadow-sm"
      >
        <div className="mx-auto max-w-7xl px-3 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-2 sm:gap-4">
          {/* Links: Unverändertes rundes GoGermany-Logo-Bild + „GoGermany.club“ in Weiß */}
          <button
            type="button"
            data-testid="global-nav-logo-btn"
            onClick={() => handlePrimaryNavClick('start')}
            aria-label="GoGermany.club – Zur Startseite"
            className="inline-flex items-center gap-1.5 sm:gap-2.5 rounded-lg text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EAB308] cursor-pointer shrink-0 whitespace-nowrap"
          >
            <img
              src={LOGO_SRC}
              alt="GoGermany.club Logo — Prof. Khalid"
              referrerPolicy="no-referrer"
              className="h-8 w-8 sm:h-10 sm:w-10 shrink-0 rounded-full object-cover ring-2 ring-[#D4AF37] shadow-xs"
            />
            <span className="font-display text-sm sm:text-lg font-extrabold tracking-tight text-white whitespace-nowrap">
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

            {/* Sprache DE | AR · Konto / Admin / Mobile-Toggle */}
            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              {/* Sprachumschalter DE | AR direkt im dunkelblauen Haupt-Header */}
              <div
                role="group"
                aria-label="Sprache wählen"
                data-testid="header-lang-switcher"
                className="inline-flex h-8 items-center rounded-lg border border-white/20 bg-white/10 p-0.5 text-[11px] font-extrabold shrink-0"
              >
                <button
                  type="button"
                  data-testid="header-lang-de"
                  aria-pressed={lang === 'de'}
                  onClick={() => onChangeLang?.('de')}
                  className={`h-7 rounded-md px-1.5 sm:px-2 transition-colors cursor-pointer whitespace-nowrap ${
                    lang === 'de'
                      ? 'bg-[#EAB308] text-[#0F2B5B]'
                      : 'text-white/85 hover:text-white'
                  }`}
                >
                  DE
                </button>
                <button
                  type="button"
                  data-testid="header-lang-ar"
                  aria-pressed={lang === 'ar'}
                  onClick={() => onChangeLang?.('ar')}
                  className={`h-7 rounded-md px-1.5 sm:px-2 transition-colors cursor-pointer whitespace-nowrap ${
                    lang === 'ar'
                      ? 'bg-[#EAB308] text-[#0F2B5B]'
                      : 'text-white/85 hover:text-white'
                  }`}
                >
                  AR
                </button>
              </div>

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
                      className="inline-flex h-8 sm:h-9 items-center gap-1 sm:gap-1.5 rounded-lg border border-white/20 bg-white/10 hover:bg-white/20 px-2 sm:px-3 text-xs font-bold text-white transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <User className="h-3.5 w-3.5 text-[#EAB308]" aria-hidden="true" />
                      <span className="max-w-[60px] sm:max-w-[84px] truncate">{firstName}</span>
                    </button>
                  )}
                  {onLogout && (
                    <button
                      type="button"
                      data-testid="global-nav-logout-btn"
                      onClick={onLogout}
                      aria-label="Abmelden"
                      title="Abmelden"
                      className="inline-flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-lg border border-white/20 bg-white/10 text-white/85 hover:bg-rose-500/25 hover:text-white transition-colors cursor-pointer shrink-0"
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
                  className="inline-flex h-8 sm:h-9 items-center gap-1 sm:gap-1.5 rounded-lg bg-[#EAB308] hover:bg-[#D4AF37] px-2.5 sm:px-3.5 text-[11px] sm:text-xs font-extrabold text-[#0F2B5B] transition-colors cursor-pointer whitespace-nowrap shrink-0"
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
                className="xl:hidden inline-flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-lg border border-white/25 bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer shrink-0"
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
