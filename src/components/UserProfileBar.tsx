import { FolderLock, LogOut, User } from 'lucide-react';
import { useState } from 'react';
import type { UserProfile } from '../types/account';
import type { UiLanguage } from '../types/exam';
import { getUserInitials } from '../utils/firebaseAuthHelpers';
import { t } from '../utils/i18n';

interface UserProfileBarProps {
  currentUser: UserProfile | null;
  lang?: UiLanguage;
  onOpenAuth: () => void;
  onOpenAdminFolder: () => void;
  onLogout: () => void;
  compact?: boolean;
}

export function UserProfileBar({
  currentUser,
  lang = 'de',
  onOpenAuth,
  onOpenAdminFolder,
  onLogout,
  compact = false,
}: UserProfileBarProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (!currentUser) {
    return (
      <button
        type="button"
        data-testid="header-login-button"
        onClick={onOpenAuth}
        className="inline-flex h-8 sm:h-9 items-center gap-1.5 rounded-lg bg-[#C81E1E] px-2.5 sm:px-4 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-[#A81818] whitespace-nowrap shrink-0"
      >
        <User className="h-3.5 w-3.5" aria-hidden="true" />
        <span>{t(lang, 'loginShort')}</span>
      </button>
    );
  }

  const isDozent =
    currentUser.firebaseRole === 'dozent' || currentUser.role === 'admin';
  const showPhoto = Boolean(currentUser.photoURL) && !imgFailed;

  return (
    <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
      {isDozent && (
        <button
          type="button"
          data-testid="header-dozent-button"
          onClick={onOpenAdminFolder}
          className="inline-flex h-8 sm:h-9 items-center gap-1.5 rounded-lg bg-[#C81E1E] px-2.5 sm:px-3.5 text-xs font-semibold text-white transition-colors hover:bg-[#A81818] whitespace-nowrap shrink-0"
        >
          <FolderLock className="h-3.5 w-3.5" aria-hidden="true" />
          <span className="hidden sm:inline">
            {compact ? 'Dozent' : t(lang, 'adminPanel')}
          </span>
          <span className="sm:hidden">Dozent</span>
        </button>
      )}

      <div
        data-testid="header-user-profile"
        title={currentUser.email}
        className="inline-flex h-8 sm:h-9 items-center gap-2 rounded-lg border border-white/15 bg-white/[0.08] pl-1.5 pr-2.5 text-xs font-semibold text-white"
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
        <span className="hidden max-w-[130px] truncate text-slate-100 sm:inline">
          {currentUser.fullName}
        </span>
      </div>

      <button
        type="button"
        data-testid="header-logout-button"
        onClick={onLogout}
        aria-label={t(lang, 'logout')}
        className="inline-flex h-8 sm:h-9 items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.06] px-2.5 sm:px-3 text-xs font-semibold text-slate-100 transition-colors hover:border-rose-400/60 hover:text-rose-300 whitespace-nowrap shrink-0"
      >
        <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
        <span className="hidden sm:inline">{t(lang, 'logout')}</span>
      </button>
    </div>
  );
}
