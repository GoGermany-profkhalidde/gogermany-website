import {
  ArrowRight,
  Bell,
  Briefcase,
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
  NIVEAU_QUICK_BADGES,
  PRIMARY_NAV_ITEMS,
  PRUEFUNG_QUICK_BADGES,
  type GlobalPrimaryNavId,
  type QuickBadgeId,
} from '../../utils/osdPortalNavigationLogic';
import { BrandLogo } from '../BrandLogo';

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
      {/* 1. SCHLANKER, RUHIGER HAUPT-HEADER (STICKY) */}
      <header
        data-testid="home-dark-header"
        className="sticky top-0 z-30 border-b border-white/10 bg-[#0B1120]/95 backdrop-blur-md"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-4 lg:gap-8">
          {/* Zone 1: Brand Logo (links) */}
          <button
            type="button"
            data-testid="global-nav-logo-btn"
            onClick={() => handlePrimaryNavClick('start')}
            aria-label="GoGermany – Zur Startseite"
            className="rounded-lg text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBBF24] cursor-pointer shrink-0 whitespace-nowrap"
          >
            <BrandLogo variant="dark" size="sm" showSubtitle={false} />
          </button>

          {/* Zone 2: Klare 5-Punkte-Hauptnavigation (Desktop, ohne Dropdowns) */}
          <nav
            aria-label="Hauptnavigation"
            data-testid="global-primary-nav"
            className="hidden lg:flex items-center gap-5 xl:gap-6 min-w-0"
          >
            {PRIMARY_NAV_ITEMS.map((item) => {
              const isActive = activeNavId === item.id;
              if (item.isPrimaryAccent) {
                return (
                  <button
                    key={item.id}
                    type="button"
                    data-testid={item.testId}
                    onClick={() => handlePrimaryNavClick(item.id)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`inline-flex h-9 items-center gap-1.5 rounded-lg border px-3.5 text-xs xl:text-sm font-extrabold transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBBF24] ${
                      isActive
                        ? 'border-[#FBBF24] bg-[#DC2626] text-white shadow-[0_4px_16px_rgba(220,38,38,0.35)]'
                        : 'border-[#FBBF24]/75 bg-[#DC2626]/90 hover:bg-[#DC2626] text-white'
                    }`}
                  >
                    <span>{item.labelDe}</span>
                    <ArrowRight className="h-3.5 w-3.5 text-[#FBBF24]" aria-hidden="true" />
                  </button>
                );
              }

              return (
                <button
                  key={item.id}
                  type="button"
                  data-testid={item.testId}
                  onClick={() => handlePrimaryNavClick(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative py-2 text-sm font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBBF24] rounded ${
                    isActive
                      ? 'text-[#FBBF24]'
                      : 'text-slate-200 hover:text-white'
                  }`}
                >
                  <span>{item.labelDe}</span>
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-[1px] h-[2px] rounded-full bg-[#FBBF24]"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Kompakte Konto- & Sprach-Aktionen + Mobile-Menü-Button */}
          <div className="flex items-center gap-2 shrink-0">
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
                className="inline-flex h-9 min-w-[38px] items-center justify-center rounded-lg border border-white/15 bg-white/[0.06] hover:bg-white/12 hover:border-[#FBBF24]/50 px-2.5 text-xs font-extrabold tracking-wider text-slate-100 transition-colors cursor-pointer whitespace-nowrap"
              >
                {lang === 'de' ? 'AR' : 'DE'}
              </button>
            )}

            {isAdmin && onToggleNotifications && unreadNotifications > 0 && (
              <button
                type="button"
                data-testid="home-notifications-btn"
                onClick={onToggleNotifications}
                aria-label={`${unreadNotifications} offene Benachrichtigungen`}
                className="inline-flex h-9 items-center gap-1 rounded-lg border border-white/15 bg-white/[0.06] hover:bg-white/12 px-2.5 text-xs font-extrabold text-slate-100 transition-colors cursor-pointer whitespace-nowrap"
              >
                <Bell className="h-3.5 w-3.5 text-[#FBBF24]" aria-hidden="true" />
                <span className="tabular-nums text-[#FBBF24]">{unreadNotifications}</span>
              </button>
            )}

            {isAdmin && onOpenDozentenStudio && (
              <button
                type="button"
                data-testid="global-nav-studio-btn"
                onClick={onOpenDozentenStudio}
                className="hidden xl:inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#FBBF24]/40 bg-[#FBBF24]/15 hover:bg-[#FBBF24]/25 px-3 text-xs font-extrabold text-[#FDE68A] transition-colors cursor-pointer whitespace-nowrap"
              >
                <Settings2 className="h-3.5 w-3.5 text-[#FBBF24]" aria-hidden="true" />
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
                    className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.07] hover:bg-white/15 px-3 text-xs font-bold text-white transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <User className="h-3.5 w-3.5 text-[#FBBF24]" aria-hidden="true" />
                    <span className="max-w-[96px] truncate">{firstName}</span>
                  </button>
                )}
                {onLogout && (
                  <button
                    type="button"
                    data-testid="global-nav-logout-btn"
                    onClick={onLogout}
                    aria-label="Abmelden"
                    title="Abmelden"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/[0.06] text-slate-300 hover:bg-rose-500/20 hover:text-rose-200 hover:border-rose-400/40 transition-colors cursor-pointer shrink-0"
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
                className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#FBBF24] hover:bg-[#F59E0B] px-3 sm:px-3.5 text-xs font-extrabold text-[#0B1120] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <LogIn className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="sm:hidden">Anmelden</span>
                <span className="hidden sm:inline">Anmelden</span>
              </button>
            )}

            {/* Mobile Hamburger Toggle (< lg) */}
            <button
              type="button"
              data-testid="global-mobile-menu-toggle"
              aria-label={mobileMenuOpen ? 'Menü schließen' : 'Hauptmenü öffnen'}
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="lg:hidden inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/[0.06] hover:bg-white/12 text-slate-100 transition-colors cursor-pointer shrink-0"
            >
              {mobileMenuOpen ? (
                <X className="h-4 w-4 text-[#FBBF24]" aria-hidden="true" />
              ) : (
                <Menu className="h-4 w-4 text-slate-100" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Klappbares Mobile-Hauptmenü (< lg) */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile Hauptnavigation"
            data-testid="global-mobile-nav-drawer"
            className="lg:hidden border-t border-white/10 bg-[#0D1528] px-4 py-3 space-y-1.5"
          >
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
                      ? 'bg-[#DC2626] text-white border border-[#FBBF24]/70'
                      : isActive
                        ? 'bg-[#FBBF24]/15 text-[#FBBF24] border border-[#FBBF24]/50'
                        : 'text-slate-100 hover:bg-white/[0.07] border border-transparent'
                  }`}
                >
                  <span>{item.labelDe}</span>
                  <ArrowRight className="h-4 w-4 text-[#FBBF24]" aria-hidden="true" />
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
                className="w-full min-h-[44px] flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-bold text-[#FDE68A] bg-[#FBBF24]/10 border border-[#FBBF24]/30 cursor-pointer"
              >
                <span>Dozenten-Studio</span>
                <Settings2 className="h-4 w-4 text-[#FBBF24]" aria-hidden="true" />
              </button>
            )}
            {isAdmin && onOpenAdminFolder && (
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenAdminFolder();
                }}
                className="w-full min-h-[44px] flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-bold text-rose-200 bg-rose-500/15 border border-rose-400/30 cursor-pointer"
              >
                <span>Teilnehmer-Ordner (Dozent)</span>
                <FolderLock className="h-4 w-4 text-rose-300" aria-hidden="true" />
              </button>
            )}
          </nav>
        )}
      </header>

      {/* 2. OBERE SCHNELL-AUSWAHL-LEISTE (ÖSD-INSPIRIERTE FARBIGE BADGES, HORIZONTAL SCROLLBAR) */}
      <nav
        aria-label="Schnell-Auswahl: Sprachniveaus und Prüfungen"
        data-testid="osd-quick-badge-rail"
        className="w-full border-b border-white/10 bg-[#0E172B]/95"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-2.5 flex items-center gap-2 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {/* Niveau-Gruppe: EST, A1, A2, B1, B2, Ausbildung-Studio */}
          <div
            role="group"
            aria-label="Niveau-Gruppe"
            className="flex items-center gap-1.5 sm:gap-2 shrink-0"
          >
            {NIVEAU_QUICK_BADGES.map((badge) => {
              const isActive = activeQuickBadgeId === badge.id;
              return (
                <button
                  key={badge.id}
                  type="button"
                  data-testid={badge.testId}
                  data-active={isActive ? 'true' : 'false'}
                  aria-pressed={isActive}
                  aria-label={badge.ariaLabelDe}
                  onClick={() => onSelectQuickBadge(badge.id)}
                  className={`inline-flex min-h-[36px] sm:min-h-[38px] items-center gap-1.5 rounded-lg border px-2.5 sm:px-3 py-1.5 text-xs font-extrabold transition-all duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBBF24] ${
                    isActive
                      ? 'border-[#FBBF24] bg-[#FBBF24]/20 text-white shadow-[0_0_0_1px_rgba(251,191,36,0.55)]'
                      : 'border-white/12 bg-[#162138] text-slate-200 hover:bg-[#1E2C49] hover:border-[#FBBF24]/55 hover:text-white'
                  }`}
                >
                  {badge.id === 'ausbildung-studio' ? (
                    <>
                      <Briefcase
                        className="h-3.5 w-3.5 shrink-0 text-[#FBBF24]"
                        aria-hidden="true"
                      />
                      <span>Ausbildung-Studio</span>
                    </>
                  ) : badge.id === 'est' ? (
                    <>
                      <span
                        style={{
                          color: isActive ? '#0B1120' : badge.accentTextColor,
                          backgroundColor: isActive
                            ? '#FBBF24'
                            : 'rgba(11, 17, 32, 0.72)',
                          borderColor: isActive
                            ? '#FBBF24'
                            : badge.accentBorderColor,
                        }}
                        className="inline-flex h-5 min-w-[28px] items-center justify-center rounded border px-1.5 text-[11px] font-black tracking-tight tabular-nums"
                      >
                        {badge.code}
                      </span>
                      <span>Einstufungstest</span>
                    </>
                  ) : (
                    <span
                      style={{
                        color: isActive ? '#0B1120' : badge.accentTextColor,
                        backgroundColor: isActive
                          ? '#FBBF24'
                          : 'rgba(11, 17, 32, 0.72)',
                        borderColor: isActive
                          ? '#FBBF24'
                          : badge.accentBorderColor,
                      }}
                      className="inline-flex h-5 min-w-[28px] items-center justify-center rounded border px-2 text-xs font-black tracking-tight tabular-nums"
                    >
                      {badge.code}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Dezente Trennlinie zwischen Niveau-Gruppe & Prüfungs-Gruppe */}
          <span
            aria-hidden="true"
            className="mx-1 h-5 w-px bg-white/15 shrink-0"
          />

          {/* Prüfungs-Gruppe: telc, Goethe, ÖSD */}
          <div
            role="group"
            aria-label="Prüfungs-Gruppe"
            className="flex items-center gap-1.5 sm:gap-2 shrink-0"
          >
            {PRUEFUNG_QUICK_BADGES.map((badge) => {
              const isActive = activeQuickBadgeId === badge.id;
              return (
                <button
                  key={badge.id}
                  type="button"
                  data-testid={badge.testId}
                  data-active={isActive ? 'true' : 'false'}
                  aria-pressed={isActive}
                  aria-label={badge.ariaLabelDe}
                  onClick={() => onSelectQuickBadge(badge.id)}
                  className={`inline-flex min-h-[36px] sm:min-h-[38px] items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-extrabold transition-all duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBBF24] ${
                    isActive
                      ? 'border-[#FBBF24] bg-[#FBBF24]/20 text-white shadow-[0_0_0_1px_rgba(251,191,36,0.55)]'
                      : 'border-white/12 bg-[#162138] text-slate-200 hover:bg-[#1E2C49] hover:border-[#FBBF24]/55 hover:text-white'
                  }`}
                >
                  <span
                    style={{
                      color: isActive ? '#0B1120' : badge.accentTextColor,
                      backgroundColor: isActive
                        ? '#FBBF24'
                        : 'rgba(11, 17, 32, 0.72)',
                      borderColor: isActive
                        ? '#FBBF24'
                        : badge.accentBorderColor,
                    }}
                    className="inline-flex h-5 items-center justify-center rounded border px-1.5 text-[11px] font-black tracking-tight"
                  >
                    {badge.code}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </nav>
    </div>
  );
}
