import {
  Award,
  BookOpen,
  Calendar,
  CheckCircle2,
  Clock,
  Crown,
  FileCheck2,
  Lock,
  Mail,
  MessageCircle,
  Phone,
  Send,
  ShieldCheck,
  Sparkles,
  User,
  X,
} from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import {
  VIP_PROF_KHALID_GREETINGS,
  VIP_TOPICS,
} from '../../data/vipExamLibrary';
import type { UserProfile } from '../../types/account';
import type {
  VipExamProvider,
  VipGreetingLang,
  VipRequestRecord,
  VipTargetLevel,
  VipTopicId,
  VipWritingSubmissionRecord,
} from '../../types/vip';
import {
  submitVipRequestToFirestore,
  subscribeMyVipRequests,
  subscribeMyVipSubmissions,
} from '../../utils/vipFirestoreService';
import {
  canAccessVipLibrary,
  isVipAdminUser,
  resolveEffectiveVipStatus,
} from '../../utils/vipHelpers';
import { LOGO_SRC } from '../BrandLogo';
import { VipLibraryWorkspace } from './VipLibraryWorkspace';

interface VipPortalModalProps {
  open: boolean;
  currentUser: UserProfile | null;
  onClose: () => void;
  onOpenLogin?: () => void;
  onVipStatusChanged?: (status: 'pending' | 'approved' | 'rejected') => void;
}

type VipModalTab = 'welcome' | 'library' | 'submissions';

export function VipPortalModal({
  open,
  currentUser,
  onClose,
  onOpenLogin,
  onVipStatusChanged,
}: VipPortalModalProps) {
  const [greetingLang, setGreetingLang] = useState<VipGreetingLang>('de');
  const [activeTab, setActiveTab] = useState<VipModalTab>('welcome');
  const [selectedLibraryTopic, setSelectedLibraryTopic] = useState<VipTopicId>('arbeit');

  // Firestore real-time state for signed-in user
  const [myVipRequests, setMyVipRequests] = useState<VipRequestRecord[]>([]);
  const [mySubmissions, setMySubmissions] = useState<VipWritingSubmissionRecord[]>([]);

  // VIP Registration Form state
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [targetLevel, setTargetLevel] = useState<VipTargetLevel>('B2');
  const [targetProvider, setTargetProvider] = useState<VipExamProvider>('telc');
  const [plannedExamDate, setPlannedExamDate] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [submittedRequest, setSubmittedRequest] = useState<VipRequestRecord | null>(null);

  const isAdmin = isVipAdminUser(currentUser);
  const isVipUnlocked = canAccessVipLibrary(currentUser, myVipRequests);
  const effectiveStatus = resolveEffectiveVipStatus(currentUser, myVipRequests);
  const greeting = VIP_PROF_KHALID_GREETINGS[greetingLang];

  // Prefill name/email from signed-in user when opening
  useEffect(() => {
    if (!open) return;
    if (currentUser) {
      setFullName((prev) => prev || currentUser.fullName);
      setEmail((prev) => prev || currentUser.email);
      if (currentUser.targetLevel === 'B1' || currentUser.targetLevel === 'B2') {
        setTargetLevel(currentUser.targetLevel);
      }
      if (currentUser.preferredProvider) {
        setTargetProvider(currentUser.preferredProvider);
      }
    }
  }, [open, currentUser]);

  // Subscribe to signed-in user's own VIP requests & writing submissions
  useEffect(() => {
    if (!open || !currentUser?.id) {
      setMyVipRequests([]);
      setMySubmissions([]);
      return;
    }
    const unsubReqs = subscribeMyVipRequests(
      currentUser.id,
      (reqs) => {
        setMyVipRequests(reqs);
      },
      () => {
        // Non-fatal fallback
      }
    );
    const unsubSubs = subscribeMyVipSubmissions(
      currentUser.id,
      (subs) => {
        setMySubmissions(subs);
      },
      () => {
        // Non-fatal fallback
      }
    );
    return () => {
      unsubReqs();
      unsubSubs();
    };
  }, [open, currentUser?.id]);

  // Escape key closes modal
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmitVipForm = async (e: FormEvent) => {
    e.preventDefault();
    setFormError(null);
    setSubmitting(true);
    try {
      const saved = await submitVipRequestToFirestore(
        {
          uid: currentUser?.id,
          fullName,
          email,
          whatsapp,
          targetLevel,
          targetProvider,
          plannedExamDate,
          message,
        },
        {
          isSignedInActiveStudent: Boolean(
            currentUser && currentUser.status === 'active' && currentUser.role === 'student'
          ),
        }
      );
      setSubmittedRequest(saved);
      setMessage('');
      onVipStatusChanged?.('pending');
    } catch (err) {
      setFormError(
        err instanceof Error
          ? err.message
          : 'Die VIP-Anmeldung konnte nicht gesendet werden. Bitte prüfen Sie Ihre Eingaben.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleOpenTopicInLibrary = (topicId: VipTopicId) => {
    if (!isVipUnlocked) return;
    setSelectedLibraryTopic(topicId);
    setActiveTab('library');
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="vip-portal-heading"
      data-testid="vip-portal-modal"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#060D1A]/80 backdrop-blur-sm p-2 sm:p-4"
    >
      <div className="relative flex max-h-[94vh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl border border-amber-400/40 bg-[#F8FAFC] shadow-2xl">
        {/* VIP Portal Top Header */}
        <header className="shrink-0 border-b border-amber-400/25 bg-gradient-to-r from-[#0B1426] via-[#12203B] to-[#1A2C50] px-4 py-4 sm:px-6 text-white">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="relative shrink-0">
                <img
                  src={LOGO_SRC}
                  alt="GoGermany"
                  className="h-11 w-11 rounded-full object-cover ring-2 ring-[#FBBF24]"
                />
                <span className="absolute -bottom-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-[#FBBF24] text-[#0B1426] shadow">
                  <Crown className="h-3 w-3" aria-hidden="true" />
                </span>
              </div>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#FBBF24]">
                    GoGermany Exclusive · Prof. Khalid
                  </span>
                  {isVipUnlocked ? (
                    <span
                      data-testid="vip-status-badge-approved"
                      className="inline-flex items-center gap-1 rounded-md bg-emerald-500/20 border border-emerald-400/40 px-2 py-0.5 text-[11px] font-bold text-emerald-200"
                    >
                      <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                      {isAdmin ? 'Dozent · Vollzugriff' : 'VIP Freigeschaltet'}
                    </span>
                  ) : effectiveStatus === 'pending' || submittedRequest ? (
                    <span
                      data-testid="vip-status-badge-pending"
                      className="inline-flex items-center gap-1 rounded-md bg-amber-400/20 border border-amber-300/50 px-2 py-0.5 text-[11px] font-bold text-amber-200"
                    >
                      <Clock className="h-3 w-3" aria-hidden="true" />
                      VIP-Anfrage in Prüfung
                    </span>
                  ) : null}
                </div>
                <h2
                  id="vip-portal-heading"
                  className="font-display text-lg sm:text-2xl font-extrabold tracking-tight text-white truncate"
                >
                  VIP Prüfungsvorbereitung &amp; Beratung (B1 &amp; B2)
                </h2>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="VIP-Portal schließen"
              data-testid="vip-portal-close-btn"
              className="rounded-xl border border-white/15 bg-white/10 p-2 text-slate-200 transition-colors hover:bg-white/20 hover:text-white shrink-0"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          {/* Portal Navigation Tabs */}
          <div
            role="tablist"
            aria-label="VIP-Bereich Navigation"
            className="mt-4 flex flex-wrap items-center gap-2"
          >
            <button
              type="button"
              role="tab"
              data-testid="vip-tab-welcome"
              aria-selected={activeTab === 'welcome'}
              onClick={() => setActiveTab('welcome')}
              className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-bold transition-colors ${
                activeTab === 'welcome'
                  ? 'bg-[#FBBF24] text-[#0B1426] shadow-sm'
                  : 'bg-white/10 text-slate-200 hover:bg-white/15'
              }`}
            >
              <Crown className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Begrüßung &amp; VIP-Anmeldung</span>
            </button>

            <button
              type="button"
              role="tab"
              data-testid="vip-tab-library"
              aria-selected={activeTab === 'library'}
              onClick={() => setActiveTab('library')}
              className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-bold transition-colors ${
                activeTab === 'library'
                  ? 'bg-[#FBBF24] text-[#0B1426] shadow-sm'
                  : 'bg-white/10 text-slate-200 hover:bg-white/15'
              }`}
            >
              {isVipUnlocked ? (
                <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Lock className="h-3.5 w-3.5 text-[#FBBF24]" aria-hidden="true" />
              )}
              <span>VIP-Bibliothek B1/B2 (10 Themen)</span>
            </button>

            {currentUser && isVipUnlocked && (
              <button
                type="button"
                role="tab"
                data-testid="vip-tab-submissions"
                aria-selected={activeTab === 'submissions'}
                onClick={() => setActiveTab('submissions')}
                className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-bold transition-colors ${
                  activeTab === 'submissions'
                    ? 'bg-[#FBBF24] text-[#0B1426] shadow-sm'
                    : 'bg-white/10 text-slate-200 hover:bg-white/15'
                }`}
              >
                <FileCheck2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Meine Korrekturen ({mySubmissions.length})</span>
              </button>
            )}
          </div>
        </header>

        {/* Scrollable Content Body */}
        <div className="flex-1 overflow-y-auto px-4 py-5 sm:px-6 sm:py-6">
          {/* =============================================================== */}
          {/* TAB 1: BEGRÜSSUNG VON PROF. KHALID & VIP-ANMELDEFORMULAR */}
          {/* =============================================================== */}
          {activeTab === 'welcome' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                {/* Left 7 cols: Personal Greeting from Prof. Khalid (DE / AR / FR) */}
                <section className="lg:col-span-7 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm flex flex-col justify-between space-y-5">
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                      <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-amber-700">
                        <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{greeting.badge}</span>
                      </span>

                      {/* Language Switcher: DE | AR | FR */}
                      <div
                        role="group"
                        aria-label="Sprache der Begrüßung wählen"
                        className="inline-flex rounded-lg border border-slate-200 bg-slate-100 p-0.5"
                      >
                        {(['de', 'ar', 'fr'] as VipGreetingLang[]).map((code) => (
                          <button
                            key={code}
                            type="button"
                            data-testid={`vip-greeting-lang-${code}`}
                            onClick={() => setGreetingLang(code)}
                            className={`rounded-md px-2.5 py-1 text-xs font-bold transition-colors ${
                              greetingLang === code
                                ? 'bg-[#0F1B33] text-[#FBBF24] shadow-sm'
                                : 'text-slate-600 hover:text-slate-900'
                            }`}
                          >
                            {code.toUpperCase()} · {VIP_PROF_KHALID_GREETINGS[code].label}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div dir={greeting.dir} className="space-y-3">
                      <h3 className="font-display text-xl sm:text-2xl font-extrabold text-slate-900 leading-snug">
                        {greeting.heading}
                      </h3>
                      <p className="text-sm font-semibold text-slate-700 leading-relaxed">
                        {greeting.lead}
                      </p>
                      {greeting.paragraphs.map((p, idx) => (
                        <p key={idx} className="text-sm leading-relaxed text-slate-600">
                          {p}
                        </p>
                      ))}

                      {/* 3 Key VIP Pillars */}
                      <div className="grid grid-cols-1 gap-2.5 pt-2 sm:grid-cols-3">
                        {greeting.highlights.map((hl, idx) => (
                          <div
                            key={idx}
                            className="rounded-xl border border-amber-200/80 bg-amber-50/60 p-3"
                          >
                            <p className="text-xs font-extrabold text-slate-900">{hl.title}</p>
                            <p className="mt-1 text-xs leading-relaxed text-slate-600">
                              {hl.detail}
                            </p>
                          </div>
                        ))}
                      </div>

                      <p className="pt-2 text-xs sm:text-sm font-bold text-[#0F1B33] border-t border-slate-100">
                        {greeting.signature}
                      </p>
                    </div>
                  </div>

                  {/* Direct Access Banner if Already Approved */}
                  {isVipUnlocked && (
                    <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                      <div className="flex items-start gap-2.5">
                        <CheckCircle2
                          className="h-5 w-5 shrink-0 text-emerald-600 mt-0.5"
                          aria-hidden="true"
                        />
                        <div>
                          <p className="text-sm font-extrabold text-emerald-950">
                            Ihr VIP-Zugang ist freigeschaltet!
                          </p>
                          <p className="text-xs text-emerald-800">
                            Starten Sie direkt in alle 10 B1- &amp; B2-Prüfungsthemen (telc, Goethe, ÖSD).
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        data-testid="vip-enter-library-btn"
                        onClick={() => setActiveTab('library')}
                        className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0F1B33] px-4 py-2.5 text-xs font-extrabold text-[#FBBF24] hover:bg-[#192A4D] shrink-0"
                      >
                        <BookOpen className="h-4 w-4" aria-hidden="true" />
                        <span>VIP-Bibliothek öffnen</span>
                      </button>
                    </div>
                  )}
                </section>

                {/* Right 5 cols: Exclusive VIP Registration Form */}
                <section className="lg:col-span-5 rounded-2xl border border-amber-300/80 bg-white p-5 sm:p-6 shadow-sm">
                  <div className="border-b border-slate-100 pb-3 mb-4">
                    <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#C81E1E]">
                      Separate VIP-Registrierung
                    </p>
                    <h3 className="mt-0.5 font-display text-lg font-bold text-slate-900">
                      VIP-Zugang &amp; 1:1-Beratung anfragen
                    </h3>
                    <p className="mt-1 text-xs text-slate-600">
                      Prof. Khalid prüft jede VIP-Anmeldung persönlich, meldet sich per WhatsApp/E-Mail und schaltet Ihren VIP-Bereich frei.
                    </p>
                  </div>

                  {submittedRequest ? (
                    <div
                      data-testid="vip-registration-success"
                      className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 space-y-3"
                    >
                      <div className="flex items-start gap-2.5">
                        <CheckCircle2
                          className="h-5 w-5 shrink-0 text-emerald-600 mt-0.5"
                          aria-hidden="true"
                        />
                        <div>
                          <p className="text-sm font-extrabold text-emerald-950">
                            Ihre VIP-Anmeldung wurde erfolgreich gespeichert!
                          </p>
                          <p className="mt-1 text-xs leading-relaxed text-emerald-900">
                            Vielen Dank, <strong>{submittedRequest.fullName}</strong>! Ihre Anfrage für{' '}
                            <strong>
                              {submittedRequest.targetLevel} (
                              {submittedRequest.targetProvider === 'oesd'
                                ? 'ÖSD'
                                : submittedRequest.targetProvider === 'goethe'
                                  ? 'Goethe'
                                  : 'telc'}
                              )
                            </strong>{' '}
                            ist direkt im Dozentenbereich von Prof. Khalid eingegangen. Nach seiner Bestätigung wird Ihr exklusiver VIP-Bereich freigeschaltet.
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => setSubmittedRequest(null)}
                        className="text-xs font-bold text-emerald-800 underline hover:text-emerald-950"
                      >
                        Weitere VIP-Anfrage senden
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmitVipForm} className="space-y-3" noValidate>
                      {effectiveStatus === 'pending' && !isVipUnlocked && (
                        <div className="rounded-xl border border-amber-200 bg-amber-50 px-3.5 py-2.5 text-xs text-amber-950">
                          <strong>Hinweis:</strong> Sie haben bereits eine laufende VIP-Anfrage. Prof. Khalid prüft diese aktuell.
                        </div>
                      )}

                      <div>
                        <label
                          htmlFor="vip-full-name"
                          className="mb-1 flex items-center gap-1.5 text-xs font-bold text-slate-700"
                        >
                          <User className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                          <span>Vollständiger Name *</span>
                        </label>
                        <input
                          id="vip-full-name"
                          type="text"
                          required
                          maxLength={120}
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder="Vor- und Nachname"
                          className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-200"
                        />
                      </div>

                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="vip-email"
                            className="mb-1 flex items-center gap-1.5 text-xs font-bold text-slate-700"
                          >
                            <Mail className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                            <span>E-Mail-Adresse *</span>
                          </label>
                          <input
                            id="vip-email"
                            type="email"
                            required
                            maxLength={254}
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="name@beispiel.de"
                            className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-200"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="vip-whatsapp"
                            className="mb-1 flex items-center gap-1.5 text-xs font-bold text-slate-700"
                          >
                            <Phone className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                            <span>Telefon / WhatsApp *</span>
                          </label>
                          <input
                            id="vip-whatsapp"
                            type="tel"
                            required
                            maxLength={40}
                            value={whatsapp}
                            onChange={(e) => setWhatsapp(e.target.value)}
                            placeholder="+49 176 …"
                            className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-200"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="vip-target-level"
                            className="mb-1 block text-xs font-bold text-slate-700"
                          >
                            Zielniveau *
                          </label>
                          <select
                            id="vip-target-level"
                            value={targetLevel}
                            onChange={(e) => setTargetLevel(e.target.value as VipTargetLevel)}
                            className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-900 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-200"
                          >
                            <option value="B1">B1 · Zertifikat</option>
                            <option value="B2">B2 · Beruf &amp; Studium</option>
                            <option value="B1+B2">B1 + B2 Kombipaket</option>
                          </select>
                        </div>

                        <div>
                          <label
                            htmlFor="vip-target-provider"
                            className="mb-1 block text-xs font-bold text-slate-700"
                          >
                            Zielprüfung *
                          </label>
                          <select
                            id="vip-target-provider"
                            value={targetProvider}
                            onChange={(e) =>
                              setTargetProvider(e.target.value as VipExamProvider)
                            }
                            className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-900 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-200"
                          >
                            <option value="telc">telc Deutsch</option>
                            <option value="goethe">Goethe-Zertifikat</option>
                            <option value="oesd">ÖSD Zertifikat</option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="vip-exam-date"
                          className="mb-1 flex items-center gap-1.5 text-xs font-bold text-slate-700"
                        >
                          <Calendar className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                          <span>Geplanter Prüfungstermin (optional)</span>
                        </label>
                        <input
                          id="vip-exam-date"
                          type="date"
                          value={plannedExamDate}
                          onChange={(e) => setPlannedExamDate(e.target.value)}
                          className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-200"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="vip-message"
                          className="mb-1 flex items-center gap-1.5 text-xs font-bold text-slate-700"
                        >
                          <MessageCircle className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                          <span>Persönliches Anliegen / Beratungsbedarf *</span>
                        </label>
                        <textarea
                          id="vip-message"
                          rows={3}
                          required
                          maxLength={2000}
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          placeholder="Z. B. Ich brauche Hilfe beim B2-Schreiben (Beschwerde) und mündlichen Teil 2 …"
                          className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-200"
                        />
                      </div>

                      {formError && (
                        <div
                          role="alert"
                          data-testid="vip-form-error"
                          className="rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-800"
                        >
                          {formError}
                        </div>
                      )}

                      <button
                        type="submit"
                        disabled={submitting}
                        data-testid="vip-submit-request-btn"
                        className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#0F1B33] to-[#1A2D54] px-4 py-3 text-sm font-extrabold text-[#FBBF24] shadow-md transition-all hover:from-[#162747] hover:to-[#223B6D] disabled:opacity-60"
                      >
                        <Send className="h-4 w-4" aria-hidden="true" />
                        <span>
                          {submitting
                            ? 'VIP-Anmeldung wird gesendet …'
                            : 'VIP-Anmeldung & Beratung anfragen'}
                        </span>
                      </button>

                      <p className="flex items-center gap-1.5 text-[11px] text-slate-500">
                        <ShieldCheck className="h-3.5 w-3.5 text-emerald-600 shrink-0" aria-hidden="true" />
                        <span>
                          Ihre Angaben sind streng vertraulich und nur für Prof. Khalid sichtbar.
                        </span>
                      </p>
                    </form>
                  )}
                </section>
              </div>

              {/* Complete 10-Topic Curriculum Overview */}
              <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="text-[11px] font-extrabold uppercase tracking-wider text-amber-700">
                      VIP-Prüfungsbibliothek · B1 &amp; B2 (telc · Goethe · ÖSD)
                    </p>
                    <h3 className="font-display text-lg font-bold text-slate-900">
                      Alle 10 prüfungsrelevanten Themen im Überblick
                    </h3>
                  </div>
                  <span className="text-xs font-semibold text-slate-500">
                    Lesen · Sprachbausteine · Schreiben · Sprechen (1–3) · Hören
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
                  {VIP_TOPICS.map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      disabled={!isVipUnlocked}
                      onClick={() => handleOpenTopicInLibrary(t.id)}
                      className={`flex flex-col justify-between rounded-xl border p-3 text-left transition-all ${
                        isVipUnlocked
                          ? 'border-slate-200 bg-slate-50/70 hover:border-amber-400 hover:bg-amber-50/50 cursor-pointer'
                          : 'border-slate-200/80 bg-slate-50/40 cursor-default'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between">
                          <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-[#0F1B33] text-[11px] font-extrabold text-[#FBBF24]">
                            {t.order}
                          </span>
                          {!isVipUnlocked ? (
                            <Lock className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                          ) : (
                            <span className="text-[10px] font-bold uppercase text-emerald-700">
                              Offen
                            </span>
                          )}
                        </div>
                        <p className="mt-2 text-xs font-extrabold text-slate-900 leading-snug">
                          {t.shortTitle}
                        </p>
                        <p className="mt-1 text-[11px] text-slate-500 line-clamp-2">
                          {t.subtitleDe}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              </section>
            </div>
          )}

          {/* =============================================================== */}
          {/* TAB 2: VIP B1/B2 PRÜFUNGSBIBLIOTHEK (GATED) */}
          {/* =============================================================== */}
          {activeTab === 'library' &&
            (isVipUnlocked ? (
              <VipLibraryWorkspace
                currentUser={currentUser}
                initialTopicId={selectedLibraryTopic}
                initialLevel={targetLevel === 'B1' ? 'B1' : 'B2'}
                initialProvider={targetProvider}
              />
            ) : (
              <div
                data-testid="vip-library-locked-gate"
                className="mx-auto max-w-2xl rounded-2xl border border-amber-300/80 bg-white p-6 sm:p-8 text-center shadow-sm space-y-4"
              >
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#0F1B33] text-[#FBBF24] shadow-md">
                  <Lock className="h-7 w-7" aria-hidden="true" />
                </div>
                <h3 className="font-display text-xl font-extrabold text-slate-900">
                  VIP-Prüfungsbibliothek wird nach Bestätigung freigeschaltet
                </h3>
                <p className="text-sm leading-relaxed text-slate-600">
                  Die exklusive B1/B2-Prüfungsbibliothek mit allen 10 Prüfungsthemen (Leseverstehen, Sprachbausteine, Briefe &amp; Musterlösungen, Sprechkarten Teil 1–3 und Hörverstehen für telc, Goethe &amp; ÖSD) steht freigeschalteten VIP-Teilnehmern zur Verfügung.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setActiveTab('welcome')}
                    className="inline-flex items-center gap-2 rounded-xl bg-[#0F1B33] px-5 py-2.5 text-xs font-extrabold text-[#FBBF24] hover:bg-[#192A4D]"
                  >
                    <Crown className="h-4 w-4" aria-hidden="true" />
                    <span>Zur VIP-Anmeldung</span>
                  </button>
                  {!currentUser && onOpenLogin && (
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onOpenLogin();
                      }}
                      className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-50"
                    >
                      <span>Bereits VIP? Jetzt anmelden</span>
                    </button>
                  )}
                </div>
              </div>
            ))}

          {/* =============================================================== */}
          {/* TAB 3: MEINE EINGEREICHTEN TEXTE & KORREKTUREN VON PROF. KHALID */}
          {/* =============================================================== */}
          {activeTab === 'submissions' && currentUser && isVipUnlocked && (
            <div className="space-y-4" data-testid="vip-my-submissions-panel">
              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <h3 className="font-display text-lg font-bold text-slate-900">
                  Meine eingereichten VIP-Texte &amp; Korrekturen von Prof. Khalid
                </h3>
                <p className="mt-1 text-xs text-slate-600">
                  Hier sehen Sie alle Briefe, E-Mails und Stellungnahmen, die Sie aus der VIP-Bibliothek zur individuellen Korrektur eingereicht haben.
                </p>
              </div>

              {mySubmissions.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center space-y-2">
                  <FileCheck2 className="mx-auto h-8 w-8 text-slate-400" aria-hidden="true" />
                  <p className="text-sm font-bold text-slate-700">
                    Noch keine Texte zur Korrektur eingereicht
                  </p>
                  <p className="text-xs text-slate-500">
                    Öffnen Sie in der VIP-Bibliothek ein beliebiges Thema unter „Schreiben“ und senden Sie Ihren Text direkt an Prof. Khalid.
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {mySubmissions.map((sub) => (
                    <article
                      key={sub.id}
                      className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm space-y-3"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-2.5">
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="rounded bg-[#0F1B33] px-2 py-0.5 text-[11px] font-bold text-[#FBBF24]">
                              {sub.level} · {sub.provider.toUpperCase()}
                            </span>
                            <span className="text-xs font-bold text-slate-700">
                              {sub.topicTitle}
                            </span>
                          </div>
                          <h4 className="mt-1 text-sm font-bold text-slate-900">
                            {sub.taskTitle}
                          </h4>
                        </div>

                        <div className="flex items-center gap-2">
                          <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700">
                            {sub.wordCount} Wörter · Auto-Check {sub.autoScore}%
                          </span>
                          <span
                            className={`rounded-lg px-2.5 py-1 text-xs font-bold ${
                              sub.status === 'korrigiert'
                                ? 'bg-emerald-100 text-emerald-900'
                                : 'bg-amber-100 text-amber-900'
                            }`}
                          >
                            {sub.status === 'korrigiert'
                              ? 'Korrigiert'
                              : 'Wartet auf Prof. Khalid'}
                          </span>
                        </div>
                      </div>

                      <pre className="whitespace-pre-wrap rounded-xl bg-slate-50 border border-slate-100 p-3.5 font-sans text-xs sm:text-sm leading-relaxed text-slate-800">
                        {sub.draftText}
                      </pre>

                      {sub.teacherFeedback && (
                        <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 space-y-1.5">
                          <div className="flex items-center justify-between">
                            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-emerald-900">
                              <Award className="h-4 w-4 text-emerald-700" aria-hidden="true" />
                              <span>Persönliche Korrektur von Prof. Khalid</span>
                            </span>
                            {typeof sub.teacherScore === 'number' && (
                              <span className="rounded bg-emerald-700 px-2 py-0.5 text-xs font-extrabold text-white">
                                Bewertung: {sub.teacherScore} / 100
                              </span>
                            )}
                          </div>
                          <p className="whitespace-pre-wrap text-xs sm:text-sm leading-relaxed text-emerald-950">
                            {sub.teacherFeedback}
                          </p>
                        </div>
                      )}
                    </article>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
