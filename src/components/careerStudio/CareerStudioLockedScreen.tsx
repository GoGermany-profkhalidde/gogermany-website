import {
  AlertCircle,
  ArrowLeft,
  Briefcase,
  CheckCircle2,
  Eye,
  EyeOff,
  FileCheck2,
  FileText,
  KeyRound,
  Lock,
  LogIn,
  MessageCircle,
  Sparkles,
} from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { useContact } from '../../context/ContactContext';
import type { UserProfile } from '../../types/account';
import { buildWhatsAppHref } from '../../utils/contactConfig';
import {
  verifyCareerStudioUnlockCode,
  type CareerStudioAccessSettings,
  type StoredCareerStudioUnlock,
} from '../../utils/careerStudioAccessLogic';
import { BrandLogo } from '../BrandLogo';
import { WhatsAppIcon } from '../contact/SocialIcons';

interface CareerStudioLockedScreenProps {
  settings: CareerStudioAccessSettings;
  currentUser: UserProfile | null;
  onUnlockedWithCode: (token: StoredCareerStudioUnlock) => void;
  onOpenContactSection: () => void;
  onOpenLogin: () => void;
  onBackHome: () => void;
}

export function CareerStudioLockedScreen({
  settings,
  currentUser,
  onUnlockedWithCode,
  onOpenContactSection,
  onOpenLogin,
  onBackHome,
}: CareerStudioLockedScreenProps) {
  const { contact } = useContact();
  const [codeInput, setCodeInput] = useState('');
  const [showCode, setShowCode] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const baseWaHref = buildWhatsAppHref(contact.whatsapp);
  const prefilledWaMessage = encodeURIComponent(
    currentUser?.fullName
      ? `Hallo Prof. Khalid, ich heiße ${currentUser.fullName} und möchte bitte die Freischaltung für das „GoGermany · Bewerbungs-Studio (CV & Motivationsbrief)“ anfragen.`
      : 'Hallo Prof. Khalid, ich möchte bitte die persönliche Freischaltung für das „GoGermany · Bewerbungs-Studio (CV & Motivationsbrief)“ anfragen.'
  );
  const directWhatsAppHref = baseWaHref ? `${baseWaHref}?text=${prefilledWaMessage}` : null;

  const handleSubmitCode = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setSuccessMessage(null);
    setSubmitting(true);
    try {
      const result = await verifyCareerStudioUnlockCode(codeInput, settings);
      if (!result.ok || !result.unlockToken) {
        setErrorMessage(
          result.error ||
            'Ungültiger Freischaltcode. Bitte prüfe deine Eingabe oder kontaktiere Prof. Khalid.'
        );
        return;
      }
      setSuccessMessage('Freischaltcode bestätigt! Das Bewerbungs-Studio wird geöffnet...');
      onUnlockedWithCode(result.unlockToken);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      data-testid="career-studio-locked-screen"
      className="min-h-screen bg-gradient-to-b from-[#0B1426] via-[#101E38] to-[#0B1426] text-slate-900"
    >
      {/* Top GoGermany Bar */}
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#0B1426]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-3.5 sm:px-6">
          <button
            type="button"
            onClick={onBackHome}
            aria-label="Zurück zur GoGermany Startseite"
            className="rounded-lg focus-visible:outline-2 focus-visible:outline-[#FBBF24] cursor-pointer"
          >
            <BrandLogo variant="dark" showSubtitle size="sm" />
          </button>

          <button
            type="button"
            data-testid="locked-career-back-home-btn"
            onClick={onBackHome}
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/20 bg-white/10 px-3.5 py-2 text-xs font-bold text-white transition-colors hover:bg-white/20 cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Startseite</span>
          </button>
        </div>
      </header>

      <main className="mx-auto flex max-w-3xl flex-col items-center px-4 pt-8 pb-28 sm:px-6 sm:pt-12 sm:pb-32">
        <section
          aria-labelledby="career-studio-locked-heading"
          className="w-full overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-2xl"
        >
          {/* Accent Header Band */}
          <div className="bg-gradient-to-r from-[#111F38] via-[#162647] to-[#1E355E] px-6 py-7 text-white sm:px-8">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#FBBF24]/50 bg-[#FBBF24]/15 text-[#FBBF24]">
                <Lock className="h-6 w-6" aria-hidden="true" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#FBBF24]">
                  GoGermany · Bewerbungs-Studio (CV &amp; Motivationsbrief)
                </p>
                <h1
                  id="career-studio-locked-heading"
                  data-testid="career-locked-title"
                  className="mt-1.5 text-xl font-extrabold leading-snug tracking-normal text-white sm:text-2xl"
                  style={{ fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}
                >
                  Exklusives Bewerbungs-Studio – Freischaltung erforderlich
                </h1>
              </div>
            </div>
          </div>

          <div className="space-y-6 p-6 sm:p-8">
            {/* Official German Notice + Arabic Helper */}
            <div className="rounded-xl border border-amber-200 bg-amber-50/85 p-4 sm:p-5">
              <p
                data-testid="career-locked-description"
                className="text-sm font-medium leading-relaxed text-slate-800 sm:text-[15px]"
              >
                Die Erstellung von deutschen Lebensläufen (CV) und Motivationsschreiben mit modernen
                Design-Vorlagen steht nur nach persönlicher Freigabe durch Prof. Khalid zur
                Verfügung.
              </p>
              <p
                dir="rtl"
                lang="ar"
                className="mt-2.5 border-t border-amber-200/80 pt-2.5 text-sm leading-relaxed text-slate-700"
              >
                إنشاء السيرة الذاتية الألمانية (CV) ورسالة الدوافع (Motivationsschreiben) بالقوالب
                الحديثة والنماذج المهنية الجاهزة متاح فقط بعد التفعيل والموافقة الشخصية من طرف
                الأستاذ خالد.
              </p>
            </div>

            {/* Included Capabilities Overview */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-3.5">
                <div className="flex items-center gap-2 text-xs font-bold text-[#162647]">
                  <Sparkles className="h-4 w-4 text-[#C81E1E]" aria-hidden="true" />
                  <span>5 Design-Vorlagen</span>
                </div>
                <p className="mt-1 text-xs text-slate-600">
                  Berlin Modern, München Klassik, Frankfurt Executive, Hamburg Kreativ &amp; Kompakt
                  1-Seiter.
                </p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-3.5">
                <div className="flex items-center gap-2 text-xs font-bold text-[#162647]">
                  <Briefcase className="h-4 w-4 text-[#C81E1E]" aria-hidden="true" />
                  <span>5 Berufs-Muster</span>
                </div>
                <p className="mt-1 text-xs text-slate-600">
                  Fertige Vorlagen für Pflege, Hotellerie, Technik, Studium &amp; Anerkennung mit
                  1 Klick.
                </p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-3.5">
                <div className="flex items-center gap-2 text-xs font-bold text-[#162647]">
                  <FileCheck2 className="h-4 w-4 text-[#C81E1E]" aria-hidden="true" />
                  <span>DIN A4 PDF &amp; Foto</span>
                </div>
                <p className="mt-1 text-xs text-slate-600">
                  Lebenslauf &amp; DIN-5008-Anschreiben inkl. Bewerbungsfoto gestochen scharf
                  drucken.
                </p>
              </div>
            </div>

            {/* Option 1: Unlock Code Form */}
            <form
              onSubmit={handleSubmitCode}
              data-testid="career-unlock-code-form"
              className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5 space-y-3.5"
            >
              <div>
                <label
                  htmlFor="career-studio-unlock-code"
                  className="flex items-center gap-2 text-sm font-bold text-[#162647]"
                >
                  <KeyRound className="h-4 w-4 text-[#162647]" aria-hidden="true" />
                  <span>Freischaltcode eingeben</span>
                </label>
                <p className="mt-0.5 text-xs text-slate-600">
                  Du hast bereits einen persönlichen Freischaltcode von Prof. Khalid erhalten? Gib
                  ihn hier ein, um das Bewerbungs-Studio sofort zu nutzen.
                </p>
              </div>

              <div className="flex flex-col gap-2.5 sm:flex-row">
                <div className="relative flex-1">
                  <input
                    id="career-studio-unlock-code"
                    data-testid="career-unlock-code-input"
                    type={showCode ? 'text' : 'password'}
                    value={codeInput}
                    onChange={(e) => {
                      setCodeInput(e.target.value);
                      if (errorMessage) setErrorMessage(null);
                    }}
                    placeholder="Freischaltcode eingeben (z. B. GG-CV-2026)"
                    autoComplete="off"
                    maxLength={64}
                    className="w-full rounded-xl border border-slate-300 bg-white py-2.5 pl-3.5 pr-10 font-mono text-sm font-semibold tracking-wider text-slate-900 placeholder:font-sans placeholder:tracking-normal placeholder:text-slate-400 focus:border-[#162647] focus:outline-none focus:ring-2 focus:ring-[#162647]/15"
                  />
                  <button
                    type="button"
                    onClick={() => setShowCode((prev) => !prev)}
                    aria-label={showCode ? 'Freischaltcode verbergen' : 'Freischaltcode anzeigen'}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-800 cursor-pointer"
                  >
                    {showCode ? (
                      <EyeOff className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Eye className="h-4 w-4" aria-hidden="true" />
                    )}
                  </button>
                </div>

                <button
                  type="submit"
                  data-testid="career-unlock-code-submit-btn"
                  disabled={submitting}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#162647] px-5 py-2.5 text-sm font-bold text-white shadow-xs transition-colors hover:bg-[#1F3560] disabled:opacity-60 cursor-pointer whitespace-nowrap"
                >
                  <FileText className="h-4 w-4 text-[#FBBF24]" aria-hidden="true" />
                  <span>{submitting ? 'Prüfe Code...' : 'Jetzt freischalten'}</span>
                </button>
              </div>

              {errorMessage && (
                <div
                  role="alert"
                  data-testid="career-unlock-error"
                  className="flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-semibold text-[#C81E1E]"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{errorMessage}</span>
                </div>
              )}

              {successMessage && (
                <div
                  role="status"
                  data-testid="career-unlock-success"
                  className="flex items-start gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-xs font-semibold text-emerald-800"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{successMessage}</span>
                </div>
              )}
            </form>

            {/* Divider */}
            <div className="relative flex items-center justify-center">
              <div className="h-px w-full bg-slate-200" aria-hidden="true" />
              <span className="absolute bg-white px-3 text-xs font-bold uppercase tracking-wider text-slate-400">
                oder
              </span>
            </div>

            {/* Option 2: Direct WhatsApp / Contact Button */}
            <div className="space-y-3">
              <div className="flex flex-col gap-2.5 sm:flex-row">
                <button
                  type="button"
                  data-testid="career-request-contact-btn"
                  onClick={onOpenContactSection}
                  className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-[#25D366] px-5 py-3 text-sm font-extrabold text-[#062814] shadow-sm transition-colors hover:bg-[#20BD5A] cursor-pointer"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Freischaltung über WhatsApp / Kontakt anfragen</span>
                </button>

                {directWhatsAppHref && (
                  <a
                    href={directWhatsAppHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid="career-direct-whatsapp-link"
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-emerald-600 bg-emerald-50 px-4 py-3 text-sm font-bold text-emerald-900 transition-colors hover:bg-emerald-100 whitespace-nowrap"
                  >
                    <WhatsAppIcon className="h-4 w-4 text-emerald-700 shrink-0" />
                    <span>Direkt per WhatsApp</span>
                  </a>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs text-slate-600">
                {!currentUser ? (
                  <button
                    type="button"
                    data-testid="career-locked-login-btn"
                    onClick={onOpenLogin}
                    className="inline-flex items-center gap-1.5 font-bold text-[#162647] underline-offset-4 hover:underline cursor-pointer"
                  >
                    <LogIn className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Bereits persönlich freigeschaltet? Hier anmelden</span>
                  </button>
                ) : (
                  <span>
                    Angemeldet als{' '}
                    <strong className="font-semibold text-slate-800">{currentUser.fullName}</strong>{' '}
                    (Freischaltung durch Prof. Khalid steht noch aus).
                  </span>
                )}

                <button
                  type="button"
                  onClick={onBackHome}
                  className="inline-flex items-center gap-1 font-semibold text-slate-500 hover:text-slate-800 cursor-pointer"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Zurück zur Startseite</span>
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
