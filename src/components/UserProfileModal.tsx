import {
  AlertTriangle,
  CheckCircle2,
  Eye,
  EyeOff,
  FolderLock,
  KeyRound,
  LogOut,
  Save,
  Scale,
  ShieldCheck,
  Trash2,
  UserCheck,
  X,
} from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import { auth } from '../firebase';
import type { LanguageLevelCode, UserProfile } from '../types/account';
import type { ExamProvider, UiLanguage } from '../types/exam';
import {
  canSelfDeleteAccount,
  detectAccountReauthKind,
  isRecentSignInForDeletion,
  mapAccountDeletionError,
  validateDeleteConfirmation,
  type BilingualDeletionMessage,
} from '../utils/accountDeletionLogic';
import { getUserInitials } from '../utils/firebaseAuthHelpers';
import { isFirestoreQuotaError } from '../utils/firestoreQuotaGuard';
import { normalizeStudentPin, STUDENT_PIN_LENGTH } from '../utils/quickNameAuthLogic';
import { formatDisplayContactForStudent } from '../utils/studentLoginHelpers';
import type { LegalDocumentTab } from './LegalDocumentModal';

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
  onDeleteAccount: (options?: {
    reauthSecret?: string;
    reauthWithGoogle?: boolean;
  }) => Promise<'deleted' | 'requires_recent_login'>;
  onOpenLegalDocument?: (tab: LegalDocumentTab) => void;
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
  onDeleteAccount,
  onOpenLegalDocument,
}: UserProfileModalProps) {
  const [fullName, setFullName] = useState('');
  const [targetLevel, setTargetLevel] = useState<LanguageLevelCode>('A1');
  const [preferredProvider, setPreferredProvider] = useState<ExamProvider>('telc');
  const [preferredLang, setPreferredLang] = useState<UiLanguage>('de');
  const [saving, setSaving] = useState(false);
  const [savedOk, setSavedOk] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Permanent Self-Service Account Deletion state (Apple & Google Store Mandatory Feature)
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);
  const [deleteAccepted, setDeleteAccepted] = useState(false);
  const [needsReauth, setNeedsReauth] = useState(false);
  const [reauthSecret, setReauthSecret] = useState('');
  const [showReauthSecret, setShowReauthSecret] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState<BilingualDeletionMessage | null>(null);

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
    setDeleteConfirmOpen(false);
    setDeleteAccepted(false);
    setNeedsReauth(false);
    setReauthSecret('');
    setShowReauthSecret(false);
    setDeleting(false);
    setDeleteError(null);
  }, [open, user, lang]);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !saving && !deleting) onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, saving, deleting, onClose]);

  if (!open || !user) return null;

  const isDozent = user.firebaseRole === 'dozent' || user.role === 'admin';
  const allowSelfDeletion = canSelfDeleteAccount(user);
  const firebaseCurrentUser = auth.currentUser;
  const reauthKind = detectAccountReauthKind({
    email: firebaseCurrentUser?.email || user.email,
    providerIds: firebaseCurrentUser?.providerData.map((p) => p.providerId) ?? [],
  });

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
    } catch (err) {
      if (isFirestoreQuotaError(err)) {
        setSavedOk(true);
      } else {
        setError(
          isAr
            ? 'تعذر حفظ التغييرات. يرجى المحاولة مرة أخرى.'
            : 'Änderungen konnten nicht gespeichert werden. Bitte versuche es erneut.'
        );
      }
    } finally {
      setSaving(false);
    }
  };

  const handleOpenDeletePanel = () => {
    setDeleteError(null);
    setDeleteAccepted(false);
    setReauthSecret('');
    const recent = isRecentSignInForDeletion(firebaseCurrentUser?.metadata?.lastSignInTime);
    setNeedsReauth(!recent);
    setDeleteConfirmOpen(true);
  };

  const handleConfirmPermanentDeletion = async () => {
    setDeleteError(null);
    const check = validateDeleteConfirmation(deleteAccepted);
    if (!check.ok && check.error) {
      setDeleteError(check.error);
      return;
    }

    if (needsReauth && reauthKind !== 'google' && !reauthSecret.trim()) {
      setDeleteError(
        reauthKind === 'pin'
          ? {
              de: 'Bitte gib deinen 6-stelligen Geheimcode (PIN) ein, um dein Konto dauerhaft zu löschen.',
              ar: 'يرجى إدخال الرمز السري (6 أرقام) لتأكيد حذف الحساب نهائياً.',
            }
          : {
              de: 'Bitte gib dein Passwort ein, um dein Konto dauerhaft zu löschen.',
              ar: 'يرجى إدخال كلمة المرور لتأكيد حذف الحساب نهائياً.',
            }
      );
      return;
    }

    setDeleting(true);
    try {
      const outcome = await onDeleteAccount(
        needsReauth
          ? reauthKind === 'google'
            ? { reauthWithGoogle: true }
            : { reauthSecret }
          : undefined
      );

      if (outcome === 'requires_recent_login') {
        setNeedsReauth(true);
        const mapped = mapAccountDeletionError({ code: 'auth/requires-recent-login' }, reauthKind);
        setDeleteError(mapped.message);
        return;
      }

      onClose();
    } catch (err) {
      const mapped = mapAccountDeletionError(err, reauthKind);
      if (mapped.needsReauth) {
        setNeedsReauth(true);
      }
      setDeleteError(mapped.message);
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/55 p-3 sm:p-4 backdrop-blur-xs overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="profile-modal-title"
      data-testid="user-profile-modal"
    >
      <div className="my-auto w-full max-w-md rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-2xl">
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
            disabled={saving || deleting}
            aria-label={isAr ? 'إغلاق' : 'Schließen'}
            className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-900 disabled:opacity-50 cursor-pointer"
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
                  className={`rounded-lg border py-1.5 text-xs font-bold transition cursor-pointer ${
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
                    className={`rounded-lg border py-1.5 text-[11px] font-bold transition cursor-pointer ${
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
                    className={`rounded-lg border py-1.5 text-[11px] font-bold transition cursor-pointer ${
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
            disabled={saving || deleting}
            data-testid="profile-save-button"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#0B1426] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#162647] disabled:opacity-60 cursor-pointer"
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
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#C81E1E] px-3 py-2 text-xs font-bold text-white hover:bg-[#A81818] transition cursor-pointer"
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
            disabled={deleting}
            onClick={() => {
              onClose();
              onLogout();
            }}
            data-testid="profile-logout-button"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-700 hover:border-rose-300 hover:bg-rose-50 hover:text-rose-700 transition cursor-pointer"
          >
            <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{isAr ? 'تسجيل الخروج' : 'Abmelden'}</span>
          </button>
        </div>

        {/* Store Mandatory Feature (Apple App Store & Google Play Store): Self-Service Permanent Account Deletion */}
        {allowSelfDeletion && (
          <div
            className="mt-4 rounded-xl border border-red-200 bg-red-50/50 p-3.5"
            data-testid="account-deletion-section"
          >
            {!deleteConfirmOpen ? (
              <div className="space-y-2">
                <div className="flex items-start gap-2">
                  <Trash2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#C81E1E]"
                    aria-hidden="true"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-bold text-[#991B1B]">
                      Konto &amp; Datenschutz / حذف الحساب والبيانات
                    </p>
                    <p className="mt-0.5 text-[11px] leading-relaxed text-slate-600">
                      Du kannst dein Konto samt Lernfortschritt und gespeicherten Daten jederzeit
                      vollständig aus der Datenbank entfernen.
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  data-testid="open-delete-account-btn"
                  onClick={handleOpenDeletePanel}
                  className="flex w-full items-center justify-center gap-2 rounded-lg border border-red-300 bg-white px-3 py-2 text-xs font-bold text-[#B91C1C] transition hover:bg-red-600 hover:text-white hover:border-red-600 cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>Mein Konto und alle Daten dauerhaft löschen</span>
                </button>
                <p dir="rtl" lang="ar" className="text-center text-[11px] font-semibold text-red-800/80">
                  حذف حسابي وجميع بياناتي نهائياً
                </p>
              </div>
            ) : (
              <div className="space-y-3" data-testid="delete-account-confirmation-panel">
                <div className="flex items-start gap-2 text-xs text-red-950">
                  <AlertTriangle
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#C81E1E]"
                    aria-hidden="true"
                  />
                  <div className="space-y-1">
                    <p className="font-extrabold text-[#991B1B]">
                      Sicherheitsabfrage: Konto unwiderruflich löschen?
                    </p>
                    <p className="text-[11px] leading-relaxed">
                      Dein Benutzerkonto, alle Übungsfortschritte, Prüfungsergebnisse, Entwürfe und
                      Anfragen werden dauerhaft aus der Datenbank gelöscht. Dies kann nicht
                      rückgängig gemacht werden.
                    </p>
                    <p dir="rtl" lang="ar" className="text-right text-[11px] font-semibold text-red-900">
                      تحذير: سيتم حذف حسابك وجميع تقدمك الدراسي ومسوداتك نهائياً من قاعدة البيانات
                      ولا يمكن التراجع عن هذا الإجراء.
                    </p>
                  </div>
                </div>

                <label className="flex items-start gap-2.5 rounded-lg border border-red-200 bg-white p-2.5 text-xs text-slate-800 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={deleteAccepted}
                    onChange={(e) => {
                      setDeleteAccepted(e.target.checked);
                      if (deleteError) setDeleteError(null);
                    }}
                    data-testid="delete-account-confirm-checkbox"
                    className="mt-0.5 h-4 w-4 shrink-0 rounded border-red-300 text-[#C81E1E] focus:ring-[#C81E1E]"
                  />
                  <span className="leading-snug">
                    <strong className="block text-[#991B1B]">
                      Ja, mein Konto und alle meine Daten dauerhaft löschen.
                    </strong>
                    <span dir="rtl" lang="ar" className="block text-right text-[11px] text-slate-600">
                      نعم، أؤكد حذف حسابي وجميع بياناتي نهائياً.
                    </span>
                  </span>
                </label>

                {needsReauth && reauthKind !== 'google' && (
                  <div className="space-y-1.5 rounded-lg border border-amber-200 bg-amber-50/70 p-2.5">
                    <label
                      htmlFor="delete-reauth-secret"
                      className="flex items-center justify-between gap-2 text-[11px] font-bold text-amber-950"
                    >
                      <span className="inline-flex items-center gap-1">
                        <KeyRound className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>
                          {reauthKind === 'pin'
                            ? '6-stelligen Geheimcode bestätigen'
                            : 'Passwort zur Sicherheit bestätigen'}
                        </span>
                      </span>
                      <span dir="rtl" lang="ar">
                        {reauthKind === 'pin' ? 'أعد إدخال الرمز (6 أرقام)' : 'أعد إدخال كلمة المرور'}
                      </span>
                    </label>
                    <div className="relative">
                      <input
                        id="delete-reauth-secret"
                        type={showReauthSecret ? 'text' : 'password'}
                        inputMode={reauthKind === 'pin' ? 'numeric' : undefined}
                        maxLength={reauthKind === 'pin' ? STUDENT_PIN_LENGTH : 128}
                        value={reauthSecret}
                        onChange={(e) => {
                          setReauthSecret(
                            reauthKind === 'pin'
                              ? normalizeStudentPin(e.target.value)
                              : e.target.value
                          );
                          if (deleteError) setDeleteError(null);
                        }}
                        data-testid="delete-account-reauth-input"
                        placeholder={
                          reauthKind === 'pin' ? '6-stelliger PIN (z. B. 123456)' : 'Dein Passwort'
                        }
                        className="w-full rounded-lg border border-amber-300 bg-white py-2 pl-3 pr-9 text-sm text-slate-900 focus:border-[#0B1426] focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => setShowReauthSecret((prev) => !prev)}
                        aria-label={showReauthSecret ? 'Verbergen' : 'Anzeigen'}
                        className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1 text-slate-500 hover:text-slate-800 cursor-pointer"
                      >
                        {showReauthSecret ? (
                          <EyeOff className="h-4 w-4" aria-hidden="true" />
                        ) : (
                          <Eye className="h-4 w-4" aria-hidden="true" />
                        )}
                      </button>
                    </div>
                  </div>
                )}

                {deleteError && (
                  <div
                    role="alert"
                    data-testid="delete-account-error"
                    className="rounded-lg border border-red-300 bg-white px-3 py-2 text-xs text-red-900 space-y-1"
                  >
                    <p className="font-semibold">{deleteError.de}</p>
                    <p dir="rtl" lang="ar" className="text-right text-[11px] font-semibold">
                      {deleteError.ar}
                    </p>
                  </div>
                )}

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    disabled={deleting}
                    data-testid="confirm-delete-account-btn"
                    onClick={handleConfirmPermanentDeletion}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#C81E1E] px-3 py-2 text-xs font-extrabold text-white shadow-xs transition hover:bg-[#991B1B] disabled:opacity-60 cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>
                      {deleting
                        ? 'Wird gelöscht... / جارٍ الحذف...'
                        : 'Endgültig löschen / حذف نهائي'}
                    </span>
                  </button>
                  <button
                    type="button"
                    disabled={deleting}
                    data-testid="cancel-delete-account-btn"
                    onClick={() => {
                      setDeleteConfirmOpen(false);
                      setDeleteError(null);
                    }}
                    className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50 disabled:opacity-60 cursor-pointer"
                  >
                    Abbrechen / إلغاء
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* In-App Legal Links (Privacy Policy & Imprint) */}
        {onOpenLegalDocument && (
          <div className="mt-3.5 flex flex-wrap items-center justify-center gap-3 border-t border-slate-100 pt-3 text-[11px] font-semibold text-slate-500">
            <button
              type="button"
              onClick={() => onOpenLegalDocument('datenschutz')}
              className="inline-flex items-center gap-1 hover:text-[#0B1426] underline-offset-2 hover:underline cursor-pointer"
            >
              <ShieldCheck className="h-3 w-3" aria-hidden="true" />
              <span>Datenschutzerklärung</span>
            </button>
            <span aria-hidden="true" className="text-slate-300">
              ·
            </span>
            <button
              type="button"
              onClick={() => onOpenLegalDocument('impressum')}
              className="inline-flex items-center gap-1 hover:text-[#0B1426] underline-offset-2 hover:underline cursor-pointer"
            >
              <Scale className="h-3 w-3" aria-hidden="true" />
              <span>Impressum &amp; Kontakt</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

