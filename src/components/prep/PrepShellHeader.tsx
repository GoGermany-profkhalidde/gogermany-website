import React from 'react';
import {
  ArrowLeft,
  ArrowRight,
  FolderLock,
  Globe,
  Home,
  LogOut,
  User,
} from 'lucide-react';
import { BrandLogo } from '../BrandLogo';
import { t } from '../../utils/i18n';
import type { UserProfile } from '../../types/account';
import type { ExamProvider, PrepLevel, UiLanguage } from '../../types/exam';
import type { PrepWorkspaceTab } from './PrepDashboardScreen';

interface PrepShellHeaderProps {
  level: PrepLevel;
  provider: ExamProvider;
  activeTab: PrepWorkspaceTab;
  lang: UiLanguage;
  currentUser: UserProfile | null;
  onChangeLang: (lang: UiLanguage) => void;
  onSelectTab: (tab: PrepWorkspaceTab) => void;
  onBackToProviders: () => void;
  onGoHome: () => void;
  onOpenAuth: () => void;
  onOpenAdmin: () => void;
  onLogout: () => void;
}

const NAV_TABS: {
  id: PrepWorkspaceTab;
  key:
    | 'dashboard'
    | 'reading'
    | 'listening'
    | 'writing'
    | 'speaking'
    | 'grammar'
    | 'vocabulary'
    | 'simulations';
}[] = [
  { id: 'dashboard', key: 'dashboard' },
  { id: 'lesen', key: 'reading' },
  { id: 'hoeren', key: 'listening' },
  { id: 'schreiben', key: 'writing' },
  { id: 'sprechen', key: 'speaking' },
  { id: 'grammatik', key: 'grammar' },
  { id: 'wortschatz', key: 'vocabulary' },
  { id: 'simulation', key: 'simulations' },
];

export const PrepShellHeader: React.FC<PrepShellHeaderProps> = ({
  level,
  provider,
  activeTab,
  lang,
  currentUser,
  onChangeLang,
  onSelectTab,
  onBackToProviders,
  onGoHome,
  onOpenAuth,
  onOpenAdmin,
  onLogout,
}) => {
  const BackIcon = lang === 'ar' ? ArrowRight : ArrowLeft;
  const providerLabel =
    provider === 'goethe'
      ? `Goethe-Zertifikat ${level}`
      : provider === 'oesd'
        ? `ÖSD ${level}`
        : `telc ${level}`;
  return (
    <header className="sticky top-0 z-30 bg-[#0B1426]/95 backdrop-blur border-b border-white/10 text-white">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-2 sm:gap-4">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={onGoHome}
            className="shrink-0 focus-visible:outline-2 focus-visible:outline-[#FBBF24] rounded-lg"
          >
            <BrandLogo variant="dark" showSubtitle size="sm" />
          </button>
          <span className="hidden md:inline-block h-5 w-px bg-white/15" aria-hidden="true" />
          <span className="hidden md:inline-block text-xs font-bold uppercase tracking-wider text-[#FBBF24] whitespace-nowrap">
            {providerLabel}
          </span>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={onBackToProviders}
            className="inline-flex items-center gap-1.5 h-8 sm:h-9 px-2.5 sm:px-3 rounded-lg border border-white/15 bg-white/[0.06] text-xs font-semibold text-slate-100 hover:border-[#FBBF24]/60 hover:text-[#FBBF24] transition whitespace-nowrap shrink-0"
          >
            <BackIcon className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">{t(lang, 'changeProvider')}</span>
          </button>

          {/* DE | العربية Switcher */}
          <button
            type="button"
            onClick={() => onChangeLang(lang === 'de' ? 'ar' : 'de')}
            aria-label="Sprache wechseln (Deutsch / Arabisch)"
            data-testid="lang-toggle-btn"
            className="inline-flex items-center gap-1.5 h-8 sm:h-9 px-2.5 sm:px-3 rounded-lg border border-white/15 bg-white/[0.06] text-xs font-bold text-slate-100 hover:border-[#FBBF24]/60 hover:text-[#FBBF24] transition whitespace-nowrap shrink-0"
          >
            <Globe className="w-3.5 h-3.5 text-[#FBBF24]" />
            <span>{lang === 'de' ? 'العربية' : 'Deutsch'}</span>
          </button>

          <button
            type="button"
            onClick={onGoHome}
            className="inline-flex items-center gap-1.5 h-8 sm:h-9 px-2.5 sm:px-3 rounded-lg border border-white/15 bg-white/[0.06] text-xs font-semibold text-slate-100 hover:border-[#FBBF24]/60 hover:text-[#FBBF24] transition whitespace-nowrap shrink-0"
          >
            <Home className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">{t(lang, 'home')}</span>
          </button>

          {currentUser?.role === 'admin' ? (
            <button
              type="button"
              onClick={onOpenAdmin}
              className="inline-flex items-center gap-1.5 h-8 sm:h-9 px-3 rounded-lg bg-[#C81E1E] text-white text-xs font-semibold hover:bg-[#A81818] transition whitespace-nowrap shrink-0"
            >
              <FolderLock className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{t(lang, 'adminPanel')}</span>
            </button>
          ) : currentUser ? (
            <button
              type="button"
              onClick={onLogout}
              className="inline-flex items-center gap-1.5 h-8 sm:h-9 px-2.5 sm:px-3 rounded-lg border border-white/15 bg-white/[0.06] text-xs font-semibold text-slate-100 hover:border-rose-400/60 hover:text-rose-300 transition whitespace-nowrap shrink-0"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{t(lang, 'logout')}</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={onOpenAuth}
              className="inline-flex items-center gap-1.5 h-8 sm:h-9 px-3.5 rounded-lg bg-[#C81E1E] text-white text-xs font-semibold hover:bg-[#A81818] transition whitespace-nowrap shrink-0"
            >
              <User className="w-3.5 h-3.5" />
              <span>{t(lang, 'loginShort')}</span>
            </button>
          )}
        </div>
      </div>

      {/* Dark Navy Module Navigation Bar matching CatalogScreen */}
      <div className="border-t border-white/10 bg-[#132240]">
        <nav
          aria-label="Prüfungsmodule"
          className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 flex items-center gap-1 overflow-x-auto py-2"
        >
          {NAV_TABS.map((item) => {
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#C81E1E] text-white shadow-xs'
                    : 'text-slate-200 hover:bg-white/10 hover:text-[#FBBF24]'
                }`}
              >
                {t(lang, item.key)}
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
};
