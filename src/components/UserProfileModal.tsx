import {
  CheckCircle2,
  FolderLock,
  LogOut,
  Save,
  ShieldCheck,
  UserCheck,
  X,
} from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import type { LanguageLevelCode, UserProfile } from '../types/account';
import type { ExamProvider, UiLanguage } from '../types/exam';
import { getUserInitials } from '../utils/firebaseAuthHelpers';
import { formatDisplayContactForStudent } from '../utils/studentLoginHelpers';

interface UserProfileModalProps {
  open: boolean;
  user: UserProfile | null;
  completedCount: number;
  lang: UiLanguage;
  onClose: () => void;
  onSaveProfile: (patch: {
    fullName: string;
    targetLevel: LanguageLevelCode;
    preferredProvider: ExamProvider;
    uiLanguage: UiLanguage;
  }) => Promise<void>;
  onOpenAdminFolder: () => void;
  onLogout: () => void;
}

const LEVELS: LanguageLevelCode[] = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
const PROVIDERS: { id: ExamProvider; label: string }[] = [
  { id: 'telc', label: 'telc' },
  { id: 'goethe', label: 'Goethe' },
  { id: 'oesd', label: 'ÖSD' },
];

export function UserProfileModal({
  open,
  user,
  completedCount,
  lang,
  onClose,
  onSaveProfile,
  onOpenAdminFolder,
  onLogout,
}: UserProfileModalProps) {
  const [fullName, setFullName] = useState('');
  const [targetLevel, setTargetLevel] = useState<LanguageLevelCode>('A1');
  const [preferredProvider, setPreferredProvider] = useState<ExamProvider>('telc');
  const [preferredLang, setPreferredLang] = useState<UiLanguage>('de');
  const [saving, setSaving] = useState(false);
  const [savedOk, setSavedOk] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const isAr = lang === 'ar';

  useEffect(() => {
    if (!open || !user) return;
    setFullName(user.fullName);
    setTargetLevel(user.targetLevel || 'A1');
    setPreferredProvider(user.preferredProvider || 'telc');
    setPreferredLang(user.uiLanguage || lang);
    setSavedOk(false);
    setError(null);
    setSaving(false);
  }, [open, user, lang]);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !saving) onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, saving, onClose]);

  if (!open || !user) return null;

  const isDozent = user.firebaseRole === 'dozent' || user.role === 'admin';
  const createdDate = (() => {
    try {
      return new Date(user.createdAt).toLocaleDateString(isAr ? 'ar-MA' : 'de-DE', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      });
    } catch {
      return '';
    }
  })();

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const trimmed = fullName.trim();
    if (!trimmed) {
      setError(
        isAr ? 'يرجى إدخال اسم صالح.' : 'Bitte gib einen gültigen Namen ein.'
      );
      return;
    }
    setSaving(true);
    setError(null);
    setSavedOk(false);
    try {
      await onSaveProfile({
        fullName: trimmed.slice(0, 120),
        targetLevel,
        preferredProvider,
        uiLanguage: preferredLang,
      });
      setSavedOk(true);
    } catch {
      setError(
        isAr
          ? 'تعذر حفظ التغييرات. يرجى المحاولة مرة أخرى.'
          : 'Änderungen konnten nicht gespeichert werden. Bitte versuche es erneut.'
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/55 p-4 backdrop-blur-xs overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="profile-modal-title"
      data-testid="user-profile-modal"
    >
      <div className="my-auto w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl">
        <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-4">
          <div className="flex items-center gap-3 min-w-0">
            {user.photoURL ? (
              <img
                src={user.photoURL}
                alt={user.fullName}
                referrerPolicy="no-referrer"
                className="h-11 w-11 rounded-full border-2 border-[#FBBF24] object-cover shrink-0"
              />
            ) : (
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#0B1426] text-sm font-bold text-[#FBBF24] shrink-0">
                {getUserInitials(user.fullName)}
              </span>
            )}
            <div className="min-w-0">
              <h2
                id="profile-modal-title"
                className="font-display text-lg font-bold text-[#0B1426] truncate"
              >
                {isAr ? 'حسابي الشخصي' : 'Mein Benutzerkonto'}
              </h2>
              <p className="text-xs text-slate-500 truncate">
                {formatDisplayContactForStudent(user).primaryLabel}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={isAr ? 'إغلاق' : 'Schließen'}
            className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-900"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Account Metadata Summary */}
        <div className="mt-4 grid grid-cols-3 gap-2 rounded-xl border border-slate-200 bg-slate-50 p-3 text-center">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-wide text-slate-500">
              {isAr ? 'الدور' : 'Rolle'}
            </p>
            <p className="mt-0.5 inline-flex items-center gap-1 text-xs font-bold text-[#0B1426]">
              {isDozent ? (
                <>
                  <ShieldCheck className="h-3.5 w-3.5 text-[#C81E1E]" aria-hidden="true" />
                  <span>Dozent</span>
                </>
              ) : (
                <>
                  <UserCheck className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                  <span>{isAr ? 'متعلم' : 'Teilnehmer'}</span>
                </>
              )}
            </p>
          </div>
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-wide text-slate-500">
              {isAr ? 'التمارين المكتملة' : 'Übungen'}
            </p>
            <p className="mt-0.5 text-xs font-bold text-[#0B1426] tabular-nums">
              {completedCount}
            </p>
          </div>
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-wide text-slate-500">
              {isAr ? 'تاريخ التسجيل' : 'Registriert'}
            </p>
            <p className="mt-0.5 text-xs font-bold text-[#0B1426] truncate">
              {createdDate || '—'}
            </p>
          </div>
        </div>

        {!isDozent && user.status === 'pending' && (
          <div
            data-testid="profile-pending-status-notice"
            className="mt-3 rounded-xl border border-amber-200 bg-amber-50/90 px-3.5 py-2.5 text-xs leading-relaxed text-amber-950 space-y-1"
          >
            <p className="font-bold">
              {isAr
                ? 'أنت مسجّل الدخول بنجاح · في انتظار التفعيل الكامل'
                : 'Eingeloggt · Wartet auf Freischaltung geschützter Bereiche'}
            </p>
            <p>
              {isAr
                ? 'يمكنك استخدام حسابك الآن. سيقوم الأستاذ خالد بتفعيل المجالات المحمية (القواعد والمفردات A1–C2، أستوديو التقديم والمستويات) لحسابك.'
                : 'Dein Konto ist aktiv eingeloggt. Geschützte Bereiche (Grammatik & Wortschatz A1–C2, Bewerbungs-Studio sowie Kursstufen) werden nach persönlicher Freischaltung durch Prof. Khalid geöffnet.'}
            </p>
          </div>
        )}

        {/* Editable Profile Form */}
        <form onSubmit={handleSubmit} className="mt-4 space-y-3.5">
          <div className="space-y-1">
            <label
              htmlFor="profile-fullname"
              className="block text-xs font-semibold text-slate-800"
            >
              {isAr ? 'الاسم الظاهر' : 'Anzeigename'}
            </label>
            <input
              id="profile-fullname"
              type="text"
              required
              maxLength={120}
              value={fullName}
              onChange={(e) => {
                setFullName(e.target.value);
                setSavedOk(false);
              }}
              data-testid="profile-fullname-input"
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-[#0B1426] focus:outline-none"
            />
          </div>

          <div className="space-y-1">
            <span className="block text-xs font-semibold text-slate-800">
              {isAr ? 'المستوى المستهدف' : 'Zielniveau'}
            </span>
            <div className="grid grid-cols-6 gap-1.5">
              {LEVELS.map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => {
                    setTargetLevel(lvl);
                    setSavedOk(false);
                  }}
                  className={`rounded-lg border py-1.5 text-xs font-bold transition ${
                    targetLevel === lvl
                      ? 'border-[#C81E1E] bg-[#C81E1E] text-white'
                      : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {lvl}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <span className="block text-xs font-semibold text-slate-800">
                {isAr ? 'الامتحان المفضّل' : 'Prüfungsanbieter'}
              </span>
              <div className="grid grid-cols-3 gap-1">
                {PROVIDERS.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => {
                      setPreferredProvider(p.id);
                      setSavedOk(false);
                    }}
                    className={`rounded-lg border py-1.5 text-[11px] font-bold transition ${
                      preferredProvider === p.id
                        ? 'border-[#0B1426] bg-[#0B1426] text-white'
                        : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1">
              <span className="block text-xs font-semibold text-slate-800">
                {isAr ? 'لغة الواجهة' : 'Sprache'}
              </span>
              <div className="grid grid-cols-2 gap-1">
                {(
                  [
                    { id: 'de', label: 'Deutsch' },
                    { id: 'ar', label: 'العربية' },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setPreferredLang(item.id);
                      setSavedOk(false);
                    }}
                    className={`rounded-lg border py-1.5 text-[11px] font-bold transition ${
                      preferredLang === item.id
                        ? 'border-[#0B1426] bg-[#0B1426] text-white'
                        : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {error && (
            <p role="alert" className="text-xs font-medium text-[#C81E1E]">
              {error}
            </p>
          )}
          {savedOk && (
            <p
              role="status"
              className="flex items-center gap-1.5 text-xs font-semibold text-emerald-700"
            >
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              <span>
                {isAr ? 'تم حفظ بيانات الحساب بنجاح!' : 'Profildaten erfolgreich gespeichert!'}
              </span>
            </p>
          )}

          <button
            type="submit"
            disabled={saving}
            data-testid="profile-save-button"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#0B1426] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#162647] disabled:opacity-60"
          >
            <Save className="h-3.5 w-3.5" aria-hidden="true" />
            <span>
              {saving
                ? isAr
                  ? 'جارٍ الحفظ...'
                  : 'Wird gespeichert...'
                : isAr
                  ? 'حفظ التغييرات'
                  : 'Änderungen speichern'}
            </span>
          </button>
        </form>

        {/* Bottom Actions: Dozent Folder (only if dozent) + Logout */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-4">
          {isDozent ? (
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenAdminFolder();
              }}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#C81E1E] px-3 py-2 text-xs font-bold text-white hover:bg-[#A81818] transition"
            >
              <FolderLock className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{isAr ? 'لوحة الأستاذ خالد' : 'Dozentenbereich öffnen'}</span>
            </button>
          ) : (
            <span className="text-[11px] text-slate-500">
              {isAr ? 'مزامنة تلقائية مع السحابة' : 'Fortschritt automatisch gespeichert'}
            </span>
          )}

          <button
            type="button"
            onClick={() => {
              onClose();
              onLogout();
            }}
            data-testid="profile-logout-button"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-700 hover:border-rose-300 hover:bg-rose-50 hover:text-rose-700 transition"
          >
            <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{isAr ? 'تسجيل الخروج' : 'Abmelden'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
