import { FolderLock, LogOut, UserPlus } from 'lucide-react';
import { useState } from 'react';
import type { UserProfile } from '../types/account';
import type { UiLanguage } from '../types/exam';
import { getUserInitials } from '../utils/firebaseAuthHelpers';
import { t } from '../utils/i18n';

interface UserProfileBarProps {
  currentUser: UserProfile | null;
  lang?: UiLanguage;
  onOpenRegister: () => void;
  onOpenProfile?: () => void;
  onOpenAdminFolder: () => void;
  onOpenDozentenStudio?: () => void;
  onLogout: () => void;
  compact?: boolean;
  registerLabel?: string;
  registerMobileLabel?: string;
}

export function UserProfileBar({
  currentUser,
  lang = 'de',
  onOpenRegister,
  onOpenProfile,
  onOpenAdminFolder,
  onOpenDozentenStudio,
  onLogout,
  compact = false,
  registerLabel,
  registerMobileLabel,
}: UserProfileBarProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (!currentUser) {
    return (
      <button
        type="button"
        data-testid="header-register-button"
        onClick={onOpenRegister}
        aria-label={t(lang, 'loginOrAccount')}
        className="inline-flex h-9 sm:h-10 items-center gap-1.5 sm:gap-2 rounded-xl border border-[#FBBF24]/70 bg-[#FBBF24] px-2.5 sm:px-4 text-xs sm:text-sm font-bold text-[#0B1426] shadow-xs transition-colors hover:bg-[#FDE047] whitespace-nowrap shrink-0 cursor-pointer"
      >
        <UserPlus className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0" aria-hidden="true" />
        {registerMobileLabel ? (
          <>
            <span className="sm:hidden">{registerMobileLabel}</span>
            <span className="hidden sm:inline">{registerLabel || t(lang, 'registerShort')}</span>
          </>
        ) : (
          <span className={compact ? 'hidden sm:inline' : ''}>
            {registerLabel || t(lang, 'registerShort')}
          </span>
        )}
      </button>
    );
  }

  const isDozent =
    currentUser.firebaseRole === 'dozent' || currentUser.role === 'admin';
  const showPhoto = Boolean(currentUser.photoURL) && !imgFailed;
  const isActiveStudent = !isDozent && currentUser.status === 'active';
  const isPendingStudent = !isDozent && currentUser.status === 'pending';

  return (
    <div className="flex items-center gap-1.5 shrink-0">
      {isDozent && (
        <button
          type="button"
          data-testid="header-dozent-button"
          onClick={onOpenAdminFolder}
          className="inline-flex h-8 sm:h-9 items-center gap-1.5 rounded-lg bg-[#C81E1E] px-2 sm:px-3 text-xs font-semibold text-white transition-colors hover:bg-[#A81818] whitespace-nowrap shrink-0 cursor-pointer"
        >
          <FolderLock className="h-3.5 w-3.5" aria-hidden="true" />
          <span className="hidden xl:inline">
            {compact ? 'Dozent' : t(lang, 'adminPanel')}
          </span>
          <span className="xl:hidden">Dozent</span>
        </button>
      )}

      {isDozent && onOpenDozentenStudio && (
        <button
          type="button"
          data-testid="header-dozenten-studio-button"
          onClick={onOpenDozentenStudio}
          title="Dozenten-Studio (Lektions- & Übungs-Generator)"
          className="inline-flex h-8 sm:h-9 items-center gap-1.5 rounded-lg border border-[#FBBF24]/70 bg-[#FBBF24] px-2 sm:px-3 text-xs font-extrabold text-[#0B1426] transition-colors hover:bg-[#FDE047] whitespace-nowrap shrink-0 cursor-pointer"
        >
          <span aria-hidden="true">🎓</span>
          <span className="hidden 2xl:inline">Dozenten-Studio</span>
          <span className="2xl:hidden">Studio</span>
        </button>
      )}

      <button
        type="button"
        onClick={onOpenProfile}
        data-testid="header-user-profile"
        title={`${currentUser.fullName} (${currentUser.loginIdentifier || currentUser.email})`}
        aria-label={t(lang, 'myAccount')}
        className="inline-flex h-8 sm:h-9 items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.08] pl-1.5 pr-2 text-xs font-semibold text-white transition-colors hover:border-[#FBBF24]/60 cursor-pointer shrink-0"
      >
        {showPhoto ? (
          <img
            src={currentUser.photoURL}
            alt={currentUser.fullName}
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="h-6 w-6 rounded-full border border-[#FBBF24]/50 object-cover shrink-0"
          />
        ) : (
          <span
            aria-hidden="true"
            className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#FBBF24]/20 text-[10px] font-bold text-[#FBBF24] shrink-0"
          >
            {getUserInitials(currentUser.fullName)}
          </span>
        )}
        <span className="hidden max-w-[88px] truncate text-slate-100 lg:inline">
          {currentUser.loginIdentifier || currentUser.fullName}
        </span>
        {isActiveStudent && (
          <span
            data-testid="nav-active-badge"
            title="Aktiv freigeschaltet"
            className="inline-flex items-center rounded-md border border-emerald-400/45 bg-emerald-500/20 px-1.5 py-0.5 text-[11px] font-bold text-emerald-200 whitespace-nowrap shrink-0"
          >
            <span>✓</span>
            <span className="hidden 2xl:inline ml-0.5">Aktiv</span>
          </span>
        )}
        {isPendingStudent && (
          <span
            data-testid="nav-pending-badge"
            title="Eingeloggt – geschützte Bereiche warten auf Freischaltung durch Prof. Khalid"
            className="inline-flex items-center gap-1 rounded-md border border-amber-400/45 bg-amber-500/20 px-1.5 py-0.5 text-[11px] font-bold text-amber-200 whitespace-nowrap shrink-0"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-amber-300" aria-hidden="true" />
            <span className="hidden 2xl:inline">{lang === 'ar' ? 'مسجّل' : 'Eingeloggt'}</span>
          </span>
        )}
      </button>

      <button
        type="button"
        data-testid="header-logout-button"
        onClick={onLogout}
        title={t(lang, 'logout')}
        aria-label={t(lang, 'logout')}
        className="inline-flex h-8 sm:h-9 items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.06] px-2 text-xs font-semibold text-slate-100 transition-colors hover:border-rose-400/60 hover:text-rose-300 whitespace-nowrap shrink-0 cursor-pointer"
      >
        <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
        <span className="hidden 2xl:inline">{t(lang, 'logout')}</span>
      </button>
    </div>
  );
}
