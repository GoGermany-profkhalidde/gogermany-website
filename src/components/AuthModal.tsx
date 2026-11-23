import { signInWithPopup, signInWithRedirect } from 'firebase/auth';
import { Check, Copy, ExternalLink, Lock, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { auth, googleProvider } from '../firebase';
import type { ExerciseProgress } from '../types/exam';
import { mapFirebaseAuthError } from '../utils/firebaseAuthHelpers';
import {
  ensureFirestoreUserDocument,
  type HydratedFirebaseSession,
} from '../utils/firebaseUserService';

interface AuthModalProps {
  open: boolean;
  accessPrompt?: string | null;
  initialError?: string | null;
  localProgressMap: Record<string, ExerciseProgress>;
  onClose: () => void;
  onAuthenticated: (session: HydratedFirebaseSession) => void;
}

function GoogleLogoSvg() {
  return (
    <svg
      className="h-5 w-5 shrink-0"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.3h6.46a5.52 5.52 0 0 1-2.39 3.62v3h3.87c2.26-2.08 3.55-5.15 3.55-8.65z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.07 7.94-2.91l-3.87-3c-1.07.72-2.45 1.15-4.07 1.15-3.13 0-5.78-2.11-6.73-4.96H1.27v3.1A12 12 0 0 0 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.27 14.28A7.22 7.22 0 0 1 4.9 12c0-.79.14-1.56.37-2.28v-3.1H1.27A12 12 0 0 0 0 12c0 1.94.46 3.77 1.27 5.38l4-3.1z"
      />
      <path
        fill="#EA4335"
        d="M12 4.76c1.76 0 3.34.61 4.58 1.8l3.44-3.44C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.27 6.62l4 3.1c.95-2.85 3.6-4.96 6.73-4.96z"
      />
    </svg>
  );
}

export function AuthModal({
  open,
  accessPrompt,
  initialError,
  localProgressMap,
  onClose,
  onAuthenticated,
}: AuthModalProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [unauthorizedDomain, setUnauthorizedDomain] = useState<string | null>(null);
  const [copiedDomain, setCopiedDomain] = useState(false);

  const firebaseProjectId = auth.app.options.projectId;
  const firebaseAuthSettingsUrl = firebaseProjectId
    ? `https://console.firebase.google.com/project/${firebaseProjectId}/authentication/settings`
    : 'https://console.firebase.google.com/';

  useEffect(() => {
    if (!open) return;
    setError(initialError || null);
    setUnauthorizedDomain(null);
    setCopiedDomain(false);
    setLoading(false);
  }, [open, initialError]);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && !loading) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, loading, onClose]);

  if (!open) return null;

  const handleCopyDomain = async () => {
    if (!unauthorizedDomain || !navigator.clipboard?.writeText) return;
    try {
      await navigator.clipboard.writeText(unauthorizedDomain);
      setCopiedDomain(true);
      window.setTimeout(() => setCopiedDomain(false), 2500);
    } catch {
      // Clipboard API may be unavailable in restricted frames
    }
  };

  const handleGoogleSignIn = async () => {
    setError(null);
    setUnauthorizedDomain(null);
    setCopiedDomain(false);
    setLoading(true);
    try {
      const credential = await signInWithPopup(auth, googleProvider);
      const session = await ensureFirestoreUserDocument(
        credential.user,
        localProgressMap
      );
      onAuthenticated(session);
      onClose();
    } catch (err) {
      const mapped = mapFirebaseAuthError(err);
      setError(mapped.message);
      if (mapped.unauthorizedDomain) {
        setUnauthorizedDomain(mapped.unauthorizedDomain);
      }

      if (mapped.shouldFallbackToRedirect) {
        try {
          await signInWithRedirect(auth, googleProvider);
          return;
        } catch (redirectErr) {
          const mappedRedirect = mapFirebaseAuthError(redirectErr);
          setError(mappedRedirect.message);
          if (mappedRedirect.unauthorizedDomain) {
            setUnauthorizedDomain(mappedRedirect.unauthorizedDomain);
          }
        }
      }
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
              GOGERMANY · Google-Anmeldung
            </p>
            <h2
              id="auth-modal-title"
              className="mt-1 font-display text-xl font-bold text-[#162647]"
            >
              Anmelden
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            disabled={loading}
            aria-label="Anmeldefenster schließen"
            className="rounded-lg p-1.5 text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 disabled:opacity-50"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-slate-600">
          Melde dich einfach und sicher mit deinem Google-Konto (Gmail) an. Dein
          Teilnehmerkonto wird beim ersten Login automatisch angelegt und dein
          Lernfortschritt bleibt dauerhaft gespeichert.
        </p>

        {accessPrompt && (
          <div
            role="status"
            className="mt-4 flex items-start gap-2 rounded-lg border border-amber-200 bg-amber-50 px-3.5 py-2.5 text-xs leading-relaxed text-amber-950"
          >
            <Lock
              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#B45309]"
              aria-hidden="true"
            />
            <span>{accessPrompt}</span>
          </div>
        )}

        {error && (
          <div
            role="alert"
            className="mt-4 rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-[#C81E1E]"
          >
            <p>{error}</p>
            {unauthorizedDomain && (
              <div className="mt-2.5 space-y-2 border-t border-red-200/80 pt-2.5 font-normal text-slate-700">
                <p className="leading-relaxed">
                  Trage diese Domain in der Firebase Console unter{' '}
                  <strong className="font-semibold text-[#162647]">
                    Authentication → Settings → Authorized domains
                  </strong>{' '}
                  ein:
                </p>
                <div className="flex items-center gap-2 rounded-md border border-red-200 bg-white px-2.5 py-1.5">
                  <code className="min-w-0 flex-1 truncate font-mono text-[11px] text-[#162647]">
                    {unauthorizedDomain}
                  </code>
                  <button
                    type="button"
                    onClick={handleCopyDomain}
                    className="inline-flex shrink-0 items-center gap-1 rounded border border-slate-200 bg-slate-50 px-2 py-1 text-[11px] font-semibold text-[#162647] transition-colors hover:bg-slate-100"
                  >
                    {copiedDomain ? (
                      <>
                        <Check className="h-3 w-3 text-emerald-600" aria-hidden="true" />
                        <span>Kopiert</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" aria-hidden="true" />
                        <span>Kopieren</span>
                      </>
                    )}
                  </button>
                </div>
                <a
                  href={firebaseAuthSettingsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-[#162647] underline underline-offset-2 hover:text-[#C81E1E]"
                >
                  <span>Firebase Authorized Domains öffnen</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              </div>
            )}
          </div>
        )}

        <div className="mt-6">
          <button
            type="button"
            data-testid="google-signin-button"
            onClick={handleGoogleSignIn}
            disabled={loading}
            className="flex w-full items-center justify-center gap-3 rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-[#162647] shadow-xs transition-all hover:border-[#162647]/40 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#162647] disabled:cursor-not-allowed disabled:opacity-60"
          >
            <GoogleLogoSvg />
            <span>
              {loading ? 'Anmeldung mit Google läuft...' : 'Mit Google anmelden'}
            </span>
          </button>
        </div>

        <p className="mt-4 text-center text-[11px] leading-relaxed text-slate-500">
          Geschützt durch Firebase Authentication. Kein separates Passwort erforderlich.
        </p>
      </div>
    </div>
  );
}
