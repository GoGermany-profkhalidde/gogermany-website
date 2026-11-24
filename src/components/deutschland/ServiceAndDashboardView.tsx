import {
  Bookmark,
  Calendar,
  CheckCircle2,
  FileText,
  MessageCircle,
  Plus,
  Send,
  ShieldAlert,
  Trash2,
} from 'lucide-react';
import { useState } from 'react';
import { AUSBILDUNG_OCCUPATIONS } from '../../data/deutschland/ausbildungData';
import { CURATED_JOB_LISTINGS, UNIVERSITY_PROGRAMS } from '../../data/deutschland/arbeitAndStudiumData';
import { FIRST_ARRIVAL_CHECKLIST, VISA_CATEGORY_GUIDES } from '../../data/deutschland/visumAndLifeData';
import type {
  ConsultationService,
  DeutschlandLang,
  DeutschlandSectionId,
  DeutschlandUserState,
  ServiceInquiryRecord,
} from '../../types/deutschlandCenter';
import { submitServiceInquiry } from '../../utils/deutschlandStorage';

interface ServiceAndDashboardViewProps {
  mode: 'service' | 'dashboard';
  lang: DeutschlandLang;
  services: ConsultationService[];
  userState: DeutschlandUserState;
  inquiries: ServiceInquiryRecord[];
  defaultName?: string;
  defaultEmail?: string;
  whatsappHref?: string;
  onUpdateUserState: (patch: Partial<DeutschlandUserState>) => void;
  onInquiryCreated: (record: ServiceInquiryRecord) => void;
  onNavigateSection: (section: DeutschlandSectionId) => void;
}

const STATUS_LABELS: Record<ServiceInquiryRecord['status'], string> = {
  neu: 'Neu eingegangen',
  in_bearbeitung: 'In Bearbeitung',
  termin_bestaetigt: 'Termin bestätigt',
  abgeschlossen: 'Abgeschlossen',
};

export function ServiceAndDashboardView({
  mode,
  lang,
  services,
  userState,
  inquiries,
  defaultName = '',
  defaultEmail = '',
  whatsappHref,
  onUpdateUserState,
  onInquiryCreated,
  onNavigateSection,
}: ServiceAndDashboardViewProps) {
  // Consultation booking state
  const publishedServices = services.filter((s) => s.published !== false);
  const [selectedServiceId, setSelectedServiceId] = useState(
    publishedServices[0]?.id || 'srv-orientierung'
  );
  const [fullName, setFullName] = useState(defaultName);
  const [email, setEmail] = useState(defaultEmail);
  const [phone, setPhone] = useState('');
  const [country, setCountry] = useState(userState.originCountry || 'Marokko');
  const [germanLevel, setGermanLevel] = useState<string>(userState.germanLevel);
  const [preferredDate, setPreferredDate] = useState('');
  const [message, setMessage] = useState('');
  const [privacyAccepted, setPrivacyAccepted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [formSuccess, setFormSuccess] = useState<string | null>(null);

  // Dashboard appointment form
  const [apptTitle, setApptTitle] = useState('');
  const [apptDate, setApptDate] = useState('');
  const [apptNote, setApptNote] = useState('');

  if (mode === 'service') {
    const selectedService =
      publishedServices.find((s) => s.id === selectedServiceId) || publishedServices[0];

    const handleSubmitInquiry = async (e: React.FormEvent) => {
      e.preventDefault();
      setFormError(null);
      setFormSuccess(null);

      if (fullName.trim().length < 2) {
        setFormError('Bitte gib deinen vollständigen Namen ein.');
        return;
      }
      if (!email.includes('@') || email.trim().length < 5) {
        setFormError('Bitte gib eine gültige E-Mail-Adresse ein.');
        return;
      }
      if (phone.trim().length < 4) {
        setFormError('Bitte gib deine Telefon- oder WhatsApp-Nummer ein.');
        return;
      }
      if (message.trim().length < 5) {
        setFormError('Bitte beschreibe kurz dein Anliegen (mind. 5 Zeichen).');
        return;
      }
      if (!privacyAccepted) {
        setFormError('Bitte bestätige den Datenschutzhinweis, um deine Anfrage zu senden.');
        return;
      }

      setSubmitting(true);
      try {
        const res = await submitServiceInquiry({
          serviceId: selectedService?.id || 'srv-orientierung',
          serviceTitle: selectedService?.titleDe || 'Persönliche Beratung',
          fullName,
          email,
          phoneOrWhatsapp: phone,
          country,
          germanLevel,
          preferredDate,
          message,
          privacyAccepted: true,
        });
        onInquiryCreated(res.record);
        setMessage('');
        setPreferredDate('');
        setFormSuccess(
          res.syncedToCloud
            ? 'Deine Beratungsanfrage wurde erfolgreich an Prof. Khalid übermittelt und in deinem Konto gespeichert.'
            : 'Deine Anfrage wurde lokal vorgemerkt. Melde dich an oder kontaktiere Prof. Khalid zusätzlich direkt per WhatsApp, damit wir deinen Termin sofort bestätigen können.'
        );
      } catch (err) {
        setFormError(err instanceof Error ? err.message : 'Anfrage konnte nicht gesendet werden.');
      } finally {
        setSubmitting(false);
      }
    };

    return (
      <section aria-labelledby="service-heading" className="space-y-6">
        <div className="border-b border-slate-200 pb-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#B8860B]">
            Persönliche Begleitung durch Prof. Khalid · GoGermany
          </p>
          <h2 id="service-heading" className="mt-1 text-2xl font-bold text-[#111E36] sm:text-3xl">
            {lang === 'ar'
              ? 'خدمات واستشارات الأستاذ خالد'
              : 'Service von Prof. Khalid (Beratung & Dienstleistungen)'}
          </h2>
          <p className="mt-1.5 max-w-3xl text-sm text-slate-600">
            Transparente, individuelle Unterstützung für deinen Weg nach Deutschland – von der
            Orientierungsberatung über Lebenslauf-Check und Interviewtraining bis zum persönlichen
            Deutsch- und Prüfungsplan.
          </p>
        </div>

        <div className="flex items-start gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs leading-relaxed text-slate-700">
          <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#B8860B]" aria-hidden="true" />
          <p>
            <strong>Transparenz- & Seriositätshinweis:</strong> Alle Dienstleistungen von Prof.
            Khalid dienen der sprachlichen, organisatorischen und strategischen Vorbereitung. Sie
            ersetzen keine Rechtsberatung und beinhalten ausdrücklich keine Garantie für
            Visumerteilung, Ausbildungs-, Arbeits- oder Studienplatzzusagen.
          </p>
        </div>

        {/* 10 Service Cards */}
        <div className="grid gap-4 md:grid-cols-2">
          {publishedServices.map((srv) => {
            const isSelected = srv.id === selectedServiceId;
            return (
              <article
                key={srv.id}
                className={`flex flex-col justify-between rounded-xl border p-5 transition ${
                  isSelected
                    ? 'border-[#111E36] bg-[#111E36]/[0.03]'
                    : 'border-slate-200 bg-white hover:border-slate-300'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-base font-bold text-[#111E36]">{srv.titleDe}</h3>
                    <span className="shrink-0 text-xs font-semibold text-[#B8860B]">
                      {srv.durationLabel}
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs text-slate-500" dir="rtl">
                    {srv.titleAr}
                  </p>
                  <p className="mt-2.5 text-sm text-slate-700">
                    {lang === 'ar' ? srv.descriptionAr : srv.descriptionDe}
                  </p>
                  <ul className="mt-3 list-disc space-y-1 pl-4 text-xs text-slate-700">
                    {srv.scopeDe.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                </div>

                <div className="mt-4 flex items-center justify-between gap-2 border-t border-slate-100 pt-3">
                  <span className="text-xs font-semibold text-slate-600">{srv.priceLabel}</span>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedServiceId(srv.id);
                      document
                        .getElementById('service-inquiry-form')
                        ?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
                      isSelected
                        ? 'bg-[#111E36] text-white'
                        : 'border border-slate-300 text-[#111E36] hover:bg-slate-50'
                    }`}
                  >
                    {isSelected ? 'Ausgewählt' : 'Anfragen'}
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* Booking / Inquiry Form */}
        <div
          id="service-inquiry-form"
          className="grid gap-6 rounded-xl border border-slate-200 bg-white p-6 lg:grid-cols-12"
        >
          <div className="lg:col-span-7">
            <h3 className="text-lg font-bold text-[#111E36]">
              Unverbindliche Beratungs- oder Serviceanfrage senden
            </h3>
            <p className="mt-1 text-sm text-slate-600">
              Ausgewählter Service: <strong>{selectedService?.titleDe}</strong>
            </p>

            {formError && (
              <div role="alert" className="mt-3 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-800">
                {formError}
              </div>
            )}
            {formSuccess && (
              <div role="status" className="mt-3 flex items-start gap-2 rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-900">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
                <span>{formSuccess}</span>
              </div>
            )}

            <form onSubmit={(e) => void handleSubmitInquiry(e)} className="mt-4 space-y-3.5">
              <div>
                <label htmlFor="srv-select" className="block text-xs font-semibold text-slate-600">
                  Dienstleistung
                </label>
                <select
                  id="srv-select"
                  value={selectedServiceId}
                  onChange={(e) => setSelectedServiceId(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
                >
                  {publishedServices.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.titleDe}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label htmlFor="inq-name" className="block text-xs font-semibold text-slate-600">
                    Vollständiger Name *
                  </label>
                  <input
                    id="inq-name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="inq-email" className="block text-xs font-semibold text-slate-600">
                    E-Mail-Adresse *
                  </label>
                  <input
                    id="inq-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="inq-phone" className="block text-xs font-semibold text-slate-600">
                    Telefon / WhatsApp *
                  </label>
                  <input
                    id="inq-phone"
                    type="text"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+212 6 ... / +49 ..."
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="inq-country" className="block text-xs font-semibold text-slate-600">
                    Wohnsitzland
                  </label>
                  <input
                    id="inq-country"
                    type="text"
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="inq-level" className="block text-xs font-semibold text-slate-600">
                    Aktuelles Deutsch-Niveau
                  </label>
                  <select
                    id="inq-level"
                    value={germanLevel}
                    onChange={(e) => setGermanLevel(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
                  >
                    <option value="Anfänger (A0)">Noch Anfänger (A0)</option>
                    <option value="A1">A1</option>
                    <option value="A2">A2</option>
                    <option value="B1">B1</option>
                    <option value="B2">B2</option>
                    <option value="C1">C1</option>
                    <option value="C2">C2</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="inq-date" className="block text-xs font-semibold text-slate-600">
                    Wunschtermin (optional)
                  </label>
                  <input
                    id="inq-date"
                    type="date"
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="inq-msg" className="block text-xs font-semibold text-slate-600">
                  Dein Anliegen & Ziel in Deutschland *
                </label>
                <textarea
                  id="inq-msg"
                  rows={3}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Beschreibe kurz deinen Schul-/Berufsabschluss, dein Ziel (Ausbildung, Arbeit, Studium, Visum) und wobei Prof. Khalid dir helfen soll..."
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>

              <label className="flex cursor-pointer items-start gap-2.5 text-xs text-slate-600">
                <input
                  type="checkbox"
                  checked={privacyAccepted}
                  onChange={(e) => setPrivacyAccepted(e.target.checked)}
                  className="mt-0.5 h-4 w-4 rounded border-slate-300 text-[#111E36]"
                />
                <span>
                  Ich stimme zu, dass meine Angaben ausschließlich zur Bearbeitung meiner
                  Beratungsanfrage durch GoGermany / Prof. Khalid verarbeitet werden. Mir ist
                  bekannt, dass dies keine Rechtsberatung und keine Visumgarantie darstellt.
                </span>
              </label>

              <div className="flex flex-wrap gap-2 pt-1">
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#111E36] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1B2B4B] disabled:opacity-60"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  {submitting ? 'Wird gesendet...' : 'Anfrage absenden'}
                </button>
                {whatsappHref && (
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-emerald-600 px-4 py-2.5 text-sm font-semibold text-emerald-800 hover:bg-emerald-50"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    Direkt über WhatsApp schreiben
                  </a>
                )}
              </div>
            </form>
          </div>

          {/* User's Past Inquiries & Status */}
          <div className="space-y-3 border-t border-slate-100 pt-4 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-6">
            <h3 className="text-base font-bold text-[#111E36]">
              Deine bisherigen Anfragen ({inquiries.length})
            </h3>
            {inquiries.length === 0 ? (
              <p className="text-sm text-slate-500">
                Du hast noch keine Beratungsanfrage gesendet. Nach dem Absenden siehst du hier
                jederzeit den aktuellen Bearbeitungsstatus.
              </p>
            ) : (
              <div className="space-y-3">
                {inquiries.map((inq) => (
                  <div key={inq.id} className="rounded-lg border border-slate-200 bg-slate-50 p-3.5 text-xs">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-bold text-[#111E36]">{inq.serviceTitle}</span>
                      <span className="font-semibold text-[#B8860B]">
                        {STATUS_LABELS[inq.status] || inq.status}
                      </span>
                    </div>
                    <p className="mt-1 text-slate-600">{inq.message}</p>
                    {inq.adminNote && (
                      <p className="mt-2 rounded bg-white p-2 text-slate-800">
                        <strong>Rückmeldung Prof. Khalid:</strong> {inq.adminNote}
                      </p>
                    )}
                    <p className="mt-1.5 text-[11px] text-slate-400">
                      Gesendet am {new Date(inq.createdAt).toLocaleDateString('de-DE')}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    );
  }

  /* ============================== PERSÖNLICHES BESUCHER-DASHBOARD ============================== */
  const totalVisaItems = VISA_CATEGORY_GUIDES[0].checklist.length;
  const savedAusb = AUSBILDUNG_OCCUPATIONS.filter((o) =>
    userState.savedAusbildungIds.includes(o.id)
  );
  const savedJobs = CURATED_JOB_LISTINGS.filter((j) => userState.savedJobIds.includes(j.id));
  const savedStudies = UNIVERSITY_PROGRAMS.filter((u) => userState.savedStudyIds.includes(u.id));

  const handleAddAppointment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!apptTitle.trim() || !apptDate) return;
    onUpdateUserState({
      appointments: [
        {
          id: `appt_${Date.now()}`,
          title: apptTitle.trim(),
          date: apptDate,
          note: apptNote.trim(),
        },
        ...userState.appointments,
      ],
    });
    setApptTitle('');
    setApptDate('');
    setApptNote('');
  };

  return (
    <section aria-labelledby="dashboard-heading" className="space-y-6">
      <div className="border-b border-slate-200 pb-5">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#B8860B]">
          Dein persönlicher Deutschland-Plan · Checklisten · Dokumente · Merkliste · Termine
        </p>
        <h2 id="dashboard-heading" className="mt-1 text-2xl font-bold text-[#111E36] sm:text-3xl">
          {lang === 'ar' ? 'لوحة متابعتي الشخصية نحو ألمانيا' : 'Mein Deutschland-Dashboard'}
        </h2>
      </div>

      {/* Goal & Profile Settings */}
      <div className="grid gap-4 rounded-xl border border-slate-200 bg-white p-5 sm:grid-cols-3">
        <div>
          <label htmlFor="dash-goal" className="block text-xs font-semibold uppercase text-slate-500">
            Mein Deutschland-Ziel
          </label>
          <select
            id="dash-goal"
            value={userState.goal}
            onChange={(e) =>
              onUpdateUserState({ goal: e.target.value as DeutschlandUserState['goal'] })
            }
            className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-[#111E36]"
          >
            <option value="Ausbildung">Ausbildung in Deutschland</option>
            <option value="Arbeit">Arbeiten als Fachkraft</option>
            <option value="Studium">Studieren in Deutschland</option>
            <option value="Chancenkarte">Chancenkarte (§ 20a)</option>
            <option value="Anerkennung">Berufsanerkennung (§ 16d)</option>
            <option value="Familiennachzug">Familiennachzug</option>
          </select>
        </div>

        <div>
          <label htmlFor="dash-country" className="block text-xs font-semibold uppercase text-slate-500">
            Aktuelles Land
          </label>
          <input
            id="dash-country"
            type="text"
            value={userState.originCountry}
            onChange={(e) => onUpdateUserState({ originCountry: e.target.value })}
            className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold text-[#111E36]"
          />
        </div>

        <div>
          <label htmlFor="dash-level" className="block text-xs font-semibold uppercase text-slate-500">
            Mein Deutsch-Niveau
          </label>
          <select
            id="dash-level"
            value={userState.germanLevel}
            onChange={(e) =>
              onUpdateUserState({
                germanLevel: e.target.value as DeutschlandUserState['germanLevel'],
              })
            }
            className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-[#111E36]"
          >
            {(['A1', 'A2', 'B1', 'B2', 'C1', 'C2'] as const).map((lvl) => (
              <option key={lvl} value={lvl}>
                Niveau {lvl}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Progress Summary Strip */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <p className="text-xs font-semibold text-slate-500">Visum-Dokumente abgehakt</p>
          <p className="mt-1 text-2xl font-extrabold text-[#111E36]">
            {userState.checkedVisaDocs.length}
            <span className="text-sm font-normal text-slate-500"> / {totalVisaItems}+</span>
          </p>
          <button
            type="button"
            onClick={() => onNavigateSection('visum')}
            className="mt-2 text-xs font-semibold text-[#111E36] hover:underline"
          >
            Zum Dokumenten-Check →
          </button>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <p className="text-xs font-semibold text-slate-500">Ankunfts-Checkliste</p>
          <p className="mt-1 text-2xl font-extrabold text-[#111E36]">
            {userState.checkedArrivalSteps.length}
            <span className="text-sm font-normal text-slate-500">
              {' '}
              / {FIRST_ARRIVAL_CHECKLIST.length}
            </span>
          </p>
          <button
            type="button"
            onClick={() => onNavigateSection('leben')}
            className="mt-2 text-xs font-semibold text-[#111E36] hover:underline"
          >
            Erste Schritte öffnen →
          </button>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <p className="text-xs font-semibold text-slate-500">Gespeicherte Bewerbungen</p>
          <p className="mt-1 text-2xl font-extrabold text-[#111E36]">
            {userState.savedDocuments.length}
          </p>
          <button
            type="button"
            onClick={() => onNavigateSection('bewerbung')}
            className="mt-2 text-xs font-semibold text-[#111E36] hover:underline"
          >
            Bewerbungszentrum öffnen →
          </button>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <p className="text-xs font-semibold text-slate-500">Gemerkt (Berufe/Jobs/Unis/News)</p>
          <p className="mt-1 text-2xl font-extrabold text-[#111E36]">
            {userState.savedAusbildungIds.length +
              userState.savedJobIds.length +
              userState.savedStudyIds.length +
              userState.savedNewsIds.length}
          </p>
          <button
            type="button"
            onClick={() => onNavigateSection('ausbildung')}
            className="mt-2 text-xs font-semibold text-[#111E36] hover:underline"
          >
            Angebote entdecken →
          </button>
        </div>
      </div>

      {/* Bookmarks + Saved Docs + Personal Appointments */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-5 lg:col-span-6">
          <h3 className="inline-flex items-center gap-2 text-base font-bold text-[#111E36]">
            <Bookmark className="h-4 w-4 text-[#B8860B]" aria-hidden="true" />
            Meine Merkliste & Dokumente
          </h3>

          {savedAusb.length === 0 &&
          savedJobs.length === 0 &&
          savedStudies.length === 0 &&
          userState.savedDocuments.length === 0 ? (
            <p className="text-sm text-slate-500">
              Speichere Ausbildungsberufe, Stellen, Studiengänge oder Bewerbungsdokumente, um sie
              hier auf einen Blick zu verwalten.
            </p>
          ) : (
            <div className="space-y-3 text-sm">
              {savedAusb.length > 0 && (
                <div>
                  <p className="text-xs font-semibold uppercase text-slate-500">Ausbildungen</p>
                  <ul className="mt-1 space-y-1">
                    {savedAusb.map((a) => (
                      <li key={a.id} className="font-medium text-slate-800">
                        • {a.title}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {savedJobs.length > 0 && (
                <div>
                  <p className="text-xs font-semibold uppercase text-slate-500">Stellenangebote</p>
                  <ul className="mt-1 space-y-1">
                    {savedJobs.map((j) => (
                      <li key={j.id} className="font-medium text-slate-800">
                        • {j.title} ({j.city})
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {savedStudies.length > 0 && (
                <div>
                  <p className="text-xs font-semibold uppercase text-slate-500">Studiengänge</p>
                  <ul className="mt-1 space-y-1">
                    {savedStudies.map((u) => (
                      <li key={u.id} className="font-medium text-slate-800">
                        • {u.programName} – {u.university}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {userState.savedDocuments.length > 0 && (
                <div>
                  <p className="text-xs font-semibold uppercase text-slate-500">
                    Bewerbungsdokumente
                  </p>
                  <ul className="mt-1 space-y-1">
                    {userState.savedDocuments.map((d) => (
                      <li key={d.id} className="flex items-center gap-1.5 font-medium text-slate-800">
                        <FileText className="h-3.5 w-3.5 text-[#B8860B]" aria-hidden="true" />
                        {d.title}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Appointments / Deadlines */}
        <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-5 lg:col-span-6">
          <h3 className="inline-flex items-center gap-2 text-base font-bold text-[#111E36]">
            <Calendar className="h-4 w-4 text-[#B8860B]" aria-hidden="true" />
            Meine Termine & Fristen (Botschaft, Sprachprüfung, Bewerbung)
          </h3>

          <form onSubmit={handleAddAppointment} className="grid gap-2 sm:grid-cols-12">
            <input
              type="text"
              value={apptTitle}
              onChange={(e) => setApptTitle(e.target.value)}
              placeholder="z. B. telc B2 Prüfung / Botschaftstermin"
              aria-label="Terminbezeichnung"
              className="rounded-lg border border-slate-300 px-3 py-2 text-sm sm:col-span-6"
            />
            <input
              type="date"
              value={apptDate}
              onChange={(e) => setApptDate(e.target.value)}
              aria-label="Termindatum"
              className="rounded-lg border border-slate-300 px-2.5 py-2 text-sm sm:col-span-4"
            />
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-1 rounded-lg bg-[#111E36] px-3 py-2 text-sm font-semibold text-white hover:bg-[#1B2B4B] sm:col-span-2"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              Neu
            </button>
          </form>

          {userState.appointments.length === 0 ? (
            <p className="text-sm text-slate-500">Noch keine Termine eingetragen.</p>
          ) : (
            <ul className="space-y-2">
              {userState.appointments.map((ap) => (
                <li
                  key={ap.id}
                  className="flex items-center justify-between gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm"
                >
                  <div>
                    <p className="font-semibold text-[#111E36]">{ap.title}</p>
                    <p className="text-xs text-slate-500">{ap.date}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      onUpdateUserState({
                        appointments: userState.appointments.filter((x) => x.id !== ap.id),
                      })
                    }
                    aria-label={`Termin ${ap.title} entfernen`}
                    className="rounded p-1 text-slate-400 hover:bg-red-50 hover:text-red-700"
                  >
                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}
