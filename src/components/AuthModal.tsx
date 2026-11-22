import { Eye, EyeOff, Lock, LogIn, ShieldCheck, UserPlus, X } from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import type { AuthResponse, AuthStatusResponse } from '../types/account';
import type { ExamLevel, ExerciseProgress } from '../types/exam';
import {
  claimAdminPassword,
  fetchAuthStatus,
  loginAdmin,
  loginStudent,
  registerStudent,
} from '../utils/apiClient';

type AuthTab = 'login' | 'register' | 'admin';

interface AuthModalProps {
  open: boolean;
  initialTab?: AuthTab;
  accessPrompt?: string | null;
  localProgressMap: Record<string, ExerciseProgress>;
  onClose: () => void;
  onAuthenticated: (auth: AuthResponse) => void;
}

const LEVELS: ExamLevel[] = ['A1', 'A2', 'B1', 'B2', 'C1'];

export function AuthModal({
  open,
  initialTab = 'login',
  accessPrompt,
  localProgressMap,
  onClose,
  onAuthenticated,
}: AuthModalProps) {
  const [tab, setTab] = useState<AuthTab>(initialTab);
  const [status, setStatus] = useState<AuthStatusResponse | null>(null);
  const [backendError, setBackendError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);

  // Student login & register fields
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [targetLevel, setTargetLevel] = useState<ExamLevel>('B1');

  // Admin fields
  const [adminEmail, setAdminEmail] = useState('prof.khalid.de@gmail.com');
  const [adminPassword, setAdminPassword] = useState('');
  const [adminPasswordConfirm, setAdminPasswordConfirm] = useState('');

  useEffect(() => {
    if (!open) return;
    setTab(initialTab);
    setError(null);
    setBackendError(null);
    setShowPassword(false);
    let cancelled = false;
    fetchAuthStatus()
      .then((res) => {
        if (!cancelled) {
          setStatus(res);
          setAdminEmail(res.adminEmail);
          setBackendError(null);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setBackendError(
            err instanceof Error
              ? err.message
              : 'Der Anmelde-Server ist momentan nicht erreichbar.'
          );
        }
      });
    return () => {
      cancelled = true;
    };
  }, [open, initialTab]);

  if (!open) return null;

  const isTypingAdminEmail =
    email.trim().toLowerCase() === adminEmail.trim().toLowerCase();

  const handleStudentLogin = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await loginStudent({ email: email.trim(), password });
      onAuthenticated(res);
      setPassword('');
      onClose();
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  };

  const handleStudentRegister = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await registerStudent({
        fullName: fullName.trim(),
        email: email.trim(),
        password,
        targetLevel,
        initialProgress: localProgressMap,
      });
      onAuthenticated(res);
      setPassword('');
      onClose();
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  };

  const handleAdminSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (status && !status.adminConfigured) {
      if (adminPassword.length < 6) {
        setError('Das Dozenten-Passwort muss mindestens 6 Zeichen lang sein.');
        return;
      }
      if (adminPassword !== adminPasswordConfirm) {
        setError('Die beiden Passwörter stimmen nicht überein.');
        return;
      }
      setLoading(true);
      try {
        const res = await claimAdminPassword({
          email: adminEmail.trim(),
          password: adminPassword,
        });
        onAuthenticated(res);
        setAdminPassword('');
        setAdminPasswordConfirm('');
        onClose();
      } catch (err) {
        setError((err as Error).message);
      } finally {
        setLoading(false);
      }
      return;
    }

    setLoading(true);
    try {
      const res = await loginAdmin({
        email: adminEmail.trim(),
        password: adminPassword,
      });
      onAuthenticated(res);
      setAdminPassword('');
      onClose();
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
    >
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-xl">
        <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#C81E1E]">
              GOGERMANY · Teilnehmer- & Dozentenkonto
            </p>
            <h2
              id="auth-modal-title"
              className="mt-1 font-display text-xl font-bold text-[#162647]"
            >
              {tab === 'login' && 'Anmelden'}
              {tab === 'register' && 'Neuen Account erstellen'}
              {tab === 'admin' && 'Dozenten-Ordner (Prof. Khalid)'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Anmeldefenster schließen"
            className="rounded-lg p-1.5 text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* 3-Tab Switcher */}
        <div
          role="tablist"
          aria-label="Konto-Optionen"
          className="mt-4 grid grid-cols-3 gap-1 rounded-lg bg-slate-100 p-1"
        >
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'login'}
            onClick={() => {
              setTab('login');
              setError(null);
            }}
            className={`inline-flex items-center justify-center gap-1.5 rounded-md px-2 py-2 text-xs font-semibold transition-colors ${
              tab === 'login'
                ? 'bg-white text-[#162647] shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <LogIn className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Login</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'register'}
            onClick={() => {
              setTab('register');
              setError(null);
            }}
            className={`inline-flex items-center justify-center gap-1.5 rounded-md px-2 py-2 text-xs font-semibold transition-colors ${
              tab === 'register'
                ? 'bg-white text-[#162647] shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <UserPlus className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Registrieren</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'admin'}
            onClick={() => {
              setTab('admin');
              setError(null);
            }}
            className={`inline-flex items-center justify-center gap-1.5 rounded-md px-2 py-2 text-xs font-semibold transition-colors ${
              tab === 'admin'
                ? 'bg-[#162647] text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Dozent</span>
          </button>
        </div>

        {accessPrompt && (
          <div
            role="status"
            className="mt-4 flex items-start gap-2 rounded-lg border border-amber-200 bg-amber-50 px-3.5 py-2.5 text-xs leading-relaxed text-amber-950"
          >
            <Lock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#B45309]" aria-hidden="true" />
            <span>{accessPrompt}</span>
          </div>
        )}

        {(error || backendError) && (
          <div
            role="alert"
            className="mt-4 rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-[#C81E1E]"
          >
            {error || backendError}
          </div>
        )}

        {tab === 'login' && (
          <form onSubmit={handleStudentLogin} className="mt-4 space-y-3.5">
            <div>
              <label
                htmlFor="login-email"
                className="block text-xs font-semibold text-slate-700"
              >
                E-Mail-Adresse
              </label>
              <input
                id="login-email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@beispiel.de"
                className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:border-[#162647] focus:bg-white focus:outline-none"
              />
              {isTypingAdminEmail && (
                <p className="mt-1 text-[11px] font-medium text-[#162647]">
                  Dozenten-Konto erkannt — Anmeldung direkt hier oder im Tab „Dozent“ möglich.
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="login-password"
                className="block text-xs font-semibold text-slate-700"
              >
                Passwort
              </label>
              <div className="relative mt-1">
                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Mindestens 6 Zeichen"
                  className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2 pl-3 pr-10 text-sm text-slate-900 focus:border-[#162647] focus:bg-white focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Passwort verbergen' : 'Passwort anzeigen'}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-slate-400 hover:text-slate-700"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Eye className="h-4 w-4" aria-hidden="true" />
                  )}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="mt-2 w-full rounded-lg bg-[#162647] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1F3560] disabled:opacity-60"
            >
              {loading ? 'Wird geprüft...' : 'Anmelden'}
            </button>
          </form>
        )}

        {tab === 'register' && (
          <form onSubmit={handleStudentRegister} className="mt-4 space-y-3.5">
            <div>
              <label
                htmlFor="reg-name"
                className="block text-xs font-semibold text-slate-700"
              >
                Vollständiger Name
              </label>
              <input
                id="reg-name"
                type="text"
                required
                minLength={2}
                maxLength={80}
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="z. B. Sara Al-Mansoor"
                className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:border-[#162647] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="reg-email"
                className="block text-xs font-semibold text-slate-700"
              >
                E-Mail-Adresse
              </label>
              <input
                id="reg-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@beispiel.de"
                className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:border-[#162647] focus:bg-white focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="reg-password"
                  className="block text-xs font-semibold text-slate-700"
                >
                  Passwort
                </label>
                <input
                  id="reg-password"
                  type="password"
                  required
                  minLength={6}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Min. 6 Zeichen"
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:border-[#162647] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="reg-level"
                  className="block text-xs font-semibold text-slate-700"
                >
                  Zielniveau
                </label>
                <select
                  id="reg-level"
                  value={targetLevel}
                  onChange={(e) => setTargetLevel(e.target.value as ExamLevel)}
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:border-[#162647] focus:bg-white focus:outline-none"
                >
                  {LEVELS.map((lvl) => (
                    <option key={lvl} value={lvl}>
                      TELC {lvl}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <p className="rounded-lg bg-slate-50 px-3 py-2 text-[11px] leading-relaxed text-slate-600">
              Ihre Übungsergebnisse und Schreibtexte werden sicher im Server-Ordner
              gespeichert und sind nur für Sie und Prof. Khalid einsehbar.
            </p>

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-lg bg-[#C81E1E] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#A61717] disabled:opacity-60"
            >
              {loading ? 'Konto wird erstellt...' : 'Kostenlos registrieren'}
            </button>
          </form>
        )}

        {tab === 'admin' && (
          <form onSubmit={handleAdminSubmit} className="mt-4 space-y-3.5">
            {status && !status.adminConfigured ? (
              <div className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-xs leading-relaxed text-amber-950">
                <p className="font-semibold">
                  Ersteinrichtung des Dozenten-Zugangs
                </p>
                <p className="mt-1">
                  Legen Sie einmalig Ihr persönliches Dozenten-Passwort fest.
                  Danach ist der Ordner mit allen registrierten Konten ausschließlich
                  für Sie zugänglich.
                </p>
              </div>
            ) : (
              <div className="flex items-center gap-2 rounded-lg bg-slate-50 px-3 py-2 text-xs text-slate-600">
                <Lock className="h-3.5 w-3.5 shrink-0 text-[#162647]" aria-hidden="true" />
                <span>
                  Geschützter Zugang für <strong>{adminEmail}</strong>
                </span>
              </div>
            )}

            <div>
              <label
                htmlFor="admin-email"
                className="block text-xs font-semibold text-slate-700"
              >
                Dozenten-E-Mail
              </label>
              <input
                id="admin-email"
                type="email"
                required
                value={adminEmail}
                onChange={(e) => setAdminEmail(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:border-[#162647] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="admin-password"
                className="block text-xs font-semibold text-slate-700"
              >
                {status && !status.adminConfigured
                  ? 'Neues Dozenten-Passwort wählen'
                  : 'Dozenten-Passwort'}
              </label>
              <div className="relative mt-1">
                <input
                  id="admin-password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  required
                  minLength={6}
                  value={adminPassword}
                  onChange={(e) => setAdminPassword(e.target.value)}
                  placeholder="Mindestens 6 Zeichen"
                  className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2 pl-3 pr-10 text-sm text-slate-900 focus:border-[#162647] focus:bg-white focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Passwort verbergen' : 'Passwort anzeigen'}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-slate-400 hover:text-slate-700"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Eye className="h-4 w-4" aria-hidden="true" />
                  )}
                </button>
              </div>
            </div>

            {status && !status.adminConfigured && (
              <div>
                <label
                  htmlFor="admin-password-confirm"
                  className="block text-xs font-semibold text-slate-700"
                >
                  Passwort bestätigen
                </label>
                <input
                  id="admin-password-confirm"
                  type="password"
                  required
                  minLength={6}
                  value={adminPasswordConfirm}
                  onChange={(e) => setAdminPasswordConfirm(e.target.value)}
                  placeholder="Passwort wiederholen"
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:border-[#162647] focus:bg-white focus:outline-none"
                />
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-lg bg-[#162647] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1F3560] disabled:opacity-60"
            >
              {loading
                ? 'Wird geöffnet...'
                : status && !status.adminConfigured
                  ? 'Passwort speichern & Ordner öffnen'
                  : 'Dozenten-Ordner öffnen'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
