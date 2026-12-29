import {
  Building2,
  Database,
  FileText,
  Lock,
  Mail,
  Phone,
  Scale,
  ShieldCheck,
  Trash2,
  X,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { useContact } from '../context/ContactContext';
import {
  buildInstagramHref,
  buildMailtoHref,
  buildTelHref,
  buildWhatsAppHref,
  formatInstagramDisplay,
  resolveTelegramHref,
} from '../utils/contactConfig';
import { InstagramIcon, TelegramIcon, WhatsAppIcon } from './contact/SocialIcons';

export type LegalDocumentTab = 'datenschutz' | 'impressum';
type LegalLanguageFilter = 'both' | 'de' | 'ar';

interface LegalDocumentModalProps {
  open: boolean;
  initialTab?: LegalDocumentTab;
  onClose: () => void;
}

export function LegalDocumentModal({
  open,
  initialTab = 'datenschutz',
  onClose,
}: LegalDocumentModalProps) {
  const { contact } = useContact();
  const [activeTab, setActiveTab] = useState<LegalDocumentTab>(initialTab);
  const [langFilter, setLangFilter] = useState<LegalLanguageFilter>('both');

  useEffect(() => {
    if (!open) return;
    setActiveTab(initialTab);
  }, [open, initialTab]);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const telHref = buildTelHref(contact.phone);
  const mailtoHref = buildMailtoHref(contact.email);
  const whatsappHref = buildWhatsAppHref(contact.whatsapp);
  const telegramHref = resolveTelegramHref(contact.telegram) || 'https://t.me/ProfKhalidde';
  const instagramHref = buildInstagramHref(contact.instagram);
  const instagramLabel = formatInstagramDisplay(contact.instagram);

  const showDe = langFilter === 'both' || langFilter === 'de';
  const showAr = langFilter === 'both' || langFilter === 'ar';

  return (
    <div
      className="fixed inset-0 z-[70] flex items-end sm:items-center justify-center bg-slate-950/75 p-0 sm:p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      data-testid="legal-document-modal"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="flex max-h-[94dvh] sm:max-h-[88dvh] w-full max-w-3xl flex-col overflow-hidden rounded-t-2xl sm:rounded-2xl border border-slate-200 bg-white shadow-2xl">
        {/* Sticky Modal Header (Safe-Area Ready) */}
        <div className="gg-safe-top shrink-0 border-b border-white/10 bg-[#0B1426] px-4 py-4 sm:px-6 text-white">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0 space-y-1">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#FBBF24]">
                GoGermany (gogermany.club) · Rechtliches &amp; Datenschutz
              </p>
              <h2
                id="legal-modal-title"
                className="font-display text-lg sm:text-xl font-bold leading-snug text-white"
              >
                {activeTab === 'datenschutz'
                  ? 'Datenschutzerklärung · سياسة الخصوصية'
                  : 'Impressum & Kontakt · البيانات القانونية والتواصل'}
              </h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              data-testid="legal-modal-close"
              aria-label="Fenster schließen / إغلاق النافذة"
              className="rounded-lg p-2 text-slate-300 transition-colors hover:bg-white/10 hover:text-white cursor-pointer shrink-0"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          {/* Primary Document Tabs + Language Switch */}
          <div className="mt-3.5 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div
              role="tablist"
              aria-label="Rechtliche Dokumente"
              className="grid grid-cols-2 sm:inline-flex rounded-xl border border-white/15 bg-white/5 p-1 gap-1"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'datenschutz'}
                data-testid="legal-tab-datenschutz"
                onClick={() => setActiveTab('datenschutz')}
                className={`inline-flex items-center justify-center gap-1.5 rounded-lg px-2.5 sm:px-3 py-1.5 text-xs font-bold whitespace-nowrap cursor-pointer ${
                  activeTab === 'datenschutz'
                    ? 'bg-[#FBBF24] text-[#0B1426] shadow-xs'
                    : 'text-slate-200 hover:bg-white/10 hover:text-white'
                }`}
              >
                <ShieldCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>Datenschutz / الخصوصية</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'impressum'}
                data-testid="legal-tab-impressum"
                onClick={() => setActiveTab('impressum')}
                className={`inline-flex items-center justify-center gap-1.5 rounded-lg px-2.5 sm:px-3 py-1.5 text-xs font-bold whitespace-nowrap cursor-pointer ${
                  activeTab === 'impressum'
                    ? 'bg-[#FBBF24] text-[#0B1426] shadow-xs'
                    : 'text-slate-200 hover:bg-white/10 hover:text-white'
                }`}
              >
                <Scale className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>Impressum &amp; Kontakt</span>
              </button>
            </div>

            <div className="inline-flex self-start sm:self-auto items-center rounded-lg border border-white/15 bg-white/5 p-0.5 text-[11px] font-bold">
              {(
                [
                  { id: 'both', label: 'DE + AR' },
                  { id: 'de', label: 'Deutsch' },
                  { id: 'ar', label: 'العربية' },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setLangFilter(opt.id)}
                  className={`rounded-md px-2.5 py-1 cursor-pointer ${
                    langFilter === opt.id
                      ? 'bg-white text-[#0B1426]'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Scrollable Content Area */}
        <div
          className="flex-1 overflow-y-auto px-4 py-5 sm:px-6 space-y-5 text-sm leading-relaxed text-slate-700"
          data-testid="legal-modal-content"
        >
          {activeTab === 'datenschutz' ? (
            <>
              {/* 1. Verantwortlicher */}
              <section className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-2.5">
                <h3 className="flex items-center gap-2 text-sm font-extrabold text-[#0B1426]">
                  <ShieldCheck className="h-4 w-4 text-[#C81E1E]" aria-hidden="true" />
                  <span>1. Verantwortliche Stelle / الجهة المسؤولة عن حماية البيانات</span>
                </h3>
                {showDe && (
                  <p lang="de">
                    Verantwortlich für die Datenverarbeitung auf der Plattform{' '}
                    <strong>GoGermany (gogermany.club)</strong> sowie in den zugehörigen mobilen Apps
                    (iOS &amp; Android) ist <strong>{contact.name}</strong> (GoGermany – Deutsch
                    lernen mit Prof. Khalid). Kontakt:{' '}
                    <span className="font-semibold text-[#0B1426]">{contact.email}</span> ·
                    Telefon/WhatsApp:{' '}
                    <span dir="ltr" className="font-mono font-semibold text-[#0B1426]">
                      {contact.phone}
                    </span>
                    .
                  </p>
                )}
                {showAr && (
                  <p dir="rtl" lang="ar" className="text-right text-slate-800">
                    الجهة المسؤولة عن معالجة البيانات في منصة{' '}
                    <strong>GoGermany (gogermany.club)</strong> وتطبيقاتها على الهواتف الذكية (iOS
                    وAndroid) هي <strong>{contact.name}</strong> (منصة GoGermany لتعلم اللغة
                    الألمانية). للتواصل:{' '}
                    <span dir="ltr" className="font-semibold text-[#0B1426]">
                      {contact.email}
                    </span>{' '}
                    · الهاتف/واتساب:{' '}
                    <span dir="ltr" className="font-mono font-semibold text-[#0B1426]">
                      {contact.phone}
                    </span>
                    .
                  </p>
                )}
              </section>

              {/* 2. Welche Daten wir verarbeiten */}
              <section className="rounded-xl border border-slate-200 bg-white p-4 space-y-2.5">
                <h3 className="flex items-center gap-2 text-sm font-extrabold text-[#0B1426]">
                  <Database className="h-4 w-4 text-[#162647]" aria-hidden="true" />
                  <span>2. Erhobene Daten &amp; Zweck / البيانات التي يتم جمعها والغرض منها</span>
                </h3>
                {showDe && (
                  <ul lang="de" className="list-disc space-y-1.5 pl-5 text-slate-700">
                    <li>
                      <strong>Kontodaten:</strong> Vollständiger Name, E-Mail-Adresse (bzw.
                      persönlicher Schüler-Zugangscode), gewähltes Zielniveau (A1–C2) sowie
                      Freigabestatus für geschützte Lernbereiche.
                    </li>
                    <li>
                      <strong>Lern- &amp; Prüfungsdaten:</strong> Abgeschlossene Übungen,
                      Prüfungssimulationen (telc, Goethe, ÖSD), Schreibentwürfe, Vokabelfortschritt
                      und selbst erstellte Bewerbungsunterlagen (Lebenslauf/Motivationsbrief).
                    </li>
                    <li>
                      <strong>Beratungs- &amp; VIP-Anfragen:</strong> Freiwillig übermittelte
                      Kontaktangaben und Nachrichten, wenn du eine persönliche Beratung oder
                      VIP-Begleitung anfragst.
                    </li>
                    <li>
                      <strong>Datensparsame Statistik:</strong> Anonyme Seitenaufrufe ohne
                      Speicherung von IP-Adressen, ohne Werbetracking und ohne Verkauf von Daten an
                      Dritte.
                    </li>
                  </ul>
                )}
                {showAr && (
                  <ul
                    dir="rtl"
                    lang="ar"
                    className="list-disc space-y-1.5 pr-5 text-right text-slate-800"
                  >
                    <li>
                      <strong>بيانات الحساب:</strong> الاسم الكامل، البريد الإلكتروني (أو رمز الدخول
                      السري المكون من 6 أرقام)، المستوى اللغوي المستهدف (A1–C2)، وحالة تفعيل الأقسام
                      التعليمية.
                    </li>
                    <li>
                      <strong>بيانات التعلم والامتحانات:</strong> التمارين المنجزة، نتائج محاكاة
                      الامتحانات (telc وGoethe وÖSD)، مسودات الكتابة، تقدم المفردات، والبيانات التي
                      تدخلها في أستوديو التقديم (السيرة الذاتية ورسالة التحفيز).
                    </li>
                    <li>
                      <strong>طلبات الاستشارة وVIP:</strong> معلومات التواصل والرسائل التي ترسلها
                      بمحض إرادتك عند طلب استشارة أو مرافقة خاصة.
                    </li>
                    <li>
                      <strong>إحصائيات محدودة دون تتبع إعلاني:</strong> إحصائيات استخدام مجهولة
                      لتحسين المنصة، دون تخزين عناوين IP، ودون إعلانات تتبع، ودون بيع بياناتك لأي
                      طرف ثالث.
                    </li>
                  </ul>
                )}
              </section>

              {/* 3. Speicherung, Verschlüsselung & Dienste */}
              <section className="rounded-xl border border-slate-200 bg-white p-4 space-y-2.5">
                <h3 className="flex items-center gap-2 text-sm font-extrabold text-[#0B1426]">
                  <Lock className="h-4 w-4 text-emerald-700" aria-hidden="true" />
                  <span>3. Datensicherheit &amp; Cloud-Dienste / أمان البيانات والخدمات السحابية</span>
                </h3>
                {showDe && (
                  <p lang="de">
                    Sämtliche Verbindungen zwischen App/Browser und unseren Servern erfolgen
                    ausschließlich verschlüsselt über <strong>HTTPS/TLS</strong>. Benutzerkonten
                    und Lernfortschritte werden sicher über{' '}
                    <strong>Google Firebase Authentication &amp; Cloud Firestore</strong> gespeichert
                    und durch strikte Zugriffsregeln geschützt — jeder Teilnehmer kann ausschließlich
                    auf seine eigenen Daten zugreifen. Optional genutzte KI-Korrekturfunktionen
                    verarbeiten nur die von dir aktiv eingereichten Übungstexte zur sofortigen
                    Lernrückmeldung.
                  </p>
                )}
                {showAr && (
                  <p dir="rtl" lang="ar" className="text-right text-slate-800">
                    تتم جميع الاتصالات بين التطبيق والخوادم عبر تشفير آمن{' '}
                    <strong>HTTPS/TLS</strong>. يتم حفظ حسابات المستخدمين وتقدمهم الدراسي بأمان عبر{' '}
                    <strong>Google Firebase Authentication وCloud Firestore</strong> مع قواعد أمان
                    صارمة تضمن عدم وصول أي مستخدم إلى بيانات مستخدم آخر. عند استخدام ميزات التصحيح
                    الذكي، تُعالج فقط النصوص التي ترسلها لتقديم التقييم التعليمي الفوري.
                  </p>
                )}
              </section>

              {/* 4. Kontolöschung & Betroffenenrechte (Apple/Google Requirement) */}
              <section className="rounded-xl border border-red-200 bg-red-50/60 p-4 space-y-2.5">
                <h3 className="flex items-center gap-2 text-sm font-extrabold text-[#991B1B]">
                  <Trash2 className="h-4 w-4 text-[#C81E1E]" aria-hidden="true" />
                  <span>
                    4. Konto-Löschung &amp; Deine Rechte (DSGVO) / حذف الحساب وحقوقك القانونية
                  </span>
                </h3>
                {showDe && (
                  <p lang="de" className="text-slate-800">
                    Du hast jederzeit das Recht auf Auskunft, Berichtigung, Datenübertragbarkeit und{' '}
                    <strong>vollständige Löschung</strong> deiner personenbezogenen Daten (Art.
                    15–21 DSGVO). Eingeloggte Nutzer können ihr Konto inklusive aller gespeicherten
                    Lern-, Prüfungs- und Profildaten jederzeit direkt innerhalb der App unter{' '}
                    <strong>
                      Profil-Menü → „Mein Konto und alle Daten dauerhaft löschen“
                    </strong>{' '}
                    unwiderruflich entfernen oder eine Löschung per E-Mail an{' '}
                    <span className="font-semibold">{contact.email}</span> anfordern.
                  </p>
                )}
                {showAr && (
                  <p dir="rtl" lang="ar" className="text-right text-slate-800">
                    يحق لك في أي وقت الاطلاع على بياناتك الشخصية أو تعديلها أو{' '}
                    <strong>حذفها بالكامل نهائياً</strong> وفق قوانين حماية البيانات الأوروبية
                    (DSGVO/GDPR). يمكنك كطالب مسجّل حذف حسابك وجميع بيانات التعلم والامتحانات والملف
                    الشخصي مباشرة من داخل التطبيق عبر{' '}
                    <strong>
                      قائمة الملف الشخصي ← «حذف حسابي وجميع بياناتي نهائياً»
                    </strong>
                    ، أو طلب الحذف عبر البريد الإلكتروني{' '}
                    <span dir="ltr" className="font-semibold">
                      {contact.email}
                    </span>
                    .
                  </p>
                )}
              </section>

              <p className="text-[11px] text-slate-500">
                Stand / آخر تحديث: 2026 · GoGermany (gogermany.club)
              </p>
            </>
          ) : (
            <>
              {/* Impressum & Anbieterkennzeichnung */}
              <section className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-2.5">
                <h3 className="flex items-center gap-2 text-sm font-extrabold text-[#0B1426]">
                  <Building2 className="h-4 w-4 text-[#C81E1E]" aria-hidden="true" />
                  <span>
                    Angaben gemäß § 5 DDG (Impressum) / المعلومات القانونية لمشغّل المنصة
                  </span>
                </h3>
                {showDe && (
                  <div lang="de" className="space-y-1.5 text-slate-700">
                    <p className="font-bold text-[#0B1426]">
                      GoGermany – Deutsch lernen &amp; Prüfungsvorbereitung ({contact.name})
                    </p>
                    <p>Plattform &amp; Mobile App: gogermany.club (App-ID: club.gogermany.app)</p>
                    <p>
                      Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV:{' '}
                      <strong>{contact.name}</strong>
                    </p>
                  </div>
                )}
                {showAr && (
                  <div dir="rtl" lang="ar" className="space-y-1.5 text-right text-slate-800">
                    <p className="font-bold text-[#0B1426]">
                      منصة GoGermany لتعلم اللغة الألمانية والتحضير للامتحانات ({contact.name})
                    </p>
                    <p>الموقع والتطبيق الرسمي: gogermany.club (معرّف التطبيق: club.gogermany.app)</p>
                    <p>
                      المسؤول عن المحتوى التعليمي والإدارة: <strong>{contact.name}</strong>
                    </p>
                  </div>
                )}
              </section>

              {/* Direkte Kontaktmöglichkeiten */}
              <section className="rounded-xl border border-slate-200 bg-white p-4 space-y-3">
                <h3 className="flex items-center gap-2 text-sm font-extrabold text-[#0B1426]">
                  <Phone className="h-4 w-4 text-[#162647]" aria-hidden="true" />
                  <span>Direkter Kontakt / التواصل المباشر</span>
                </h3>
                <div className="flex flex-wrap gap-2">
                  {mailtoHref && (
                    <a
                      href={mailtoHref}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-[#0B1426] hover:bg-slate-100"
                    >
                      <Mail className="h-3.5 w-3.5 text-[#C81E1E]" aria-hidden="true" />
                      <span dir="ltr">{contact.email}</span>
                    </a>
                  )}
                  {telHref && (
                    <a
                      href={telHref}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-[#0B1426] hover:bg-slate-100"
                    >
                      <Phone className="h-3.5 w-3.5 text-[#162647]" aria-hidden="true" />
                      <span dir="ltr" className="font-mono tabular-nums">
                        {contact.phone}
                      </span>
                    </a>
                  )}
                  {whatsappHref && (
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-900 hover:bg-emerald-100"
                    >
                      <WhatsAppIcon className="h-3.5 w-3.5 text-[#16A34A]" />
                      <span>WhatsApp</span>
                    </a>
                  )}
                  <a
                    href={telegramHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-sky-200 bg-sky-50 px-3 py-2 text-xs font-semibold text-sky-900 hover:bg-sky-100"
                  >
                    <TelegramIcon className="h-3.5 w-3.5 text-[#229ED9]" />
                    <span>Telegram</span>
                  </a>
                  {instagramHref && (
                    <a
                      href={instagramHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-pink-200 bg-pink-50 px-3 py-2 text-xs font-semibold text-pink-900 hover:bg-pink-100"
                    >
                      <InstagramIcon className="h-3.5 w-3.5 text-[#E1306C]" />
                      <span dir="ltr">{instagramLabel}</span>
                    </a>
                  )}
                </div>
              </section>

              {/* Urheberrecht & Haftungshinweis */}
              <section className="rounded-xl border border-slate-200 bg-white p-4 space-y-2.5">
                <h3 className="flex items-center gap-2 text-sm font-extrabold text-[#0B1426]">
                  <FileText className="h-4 w-4 text-[#162647]" aria-hidden="true" />
                  <span>Urheberrecht &amp; Haftung / حقوق النشر وإخلاء المسؤولية</span>
                </h3>
                {showDe && (
                  <p lang="de">
                    Alle auf GoGermany veröffentlichten Übungen, Modelltests, Arbeitsblätter,
                    Audio-Skripte, Videos und Vorlagen unterliegen dem Urheberrecht. Eine
                    Vervielfältigung oder gewerbliche Weiterverbreitung ohne schriftliche
                    Zustimmung von {contact.name} ist nicht gestattet. GoGermany ist eine
                    unabhängige Lernplattform und steht in keiner offiziellen Verbindung zu telc
                    gGmbH, Goethe-Institut e.V. oder ÖSD; die genannten Marken dienen ausschließlich
                    der Beschreibung der Prüfungsvorbereitung.
                  </p>
                )}
                {showAr && (
                  <p dir="rtl" lang="ar" className="text-right text-slate-800">
                    جميع التمارين ونماذج الامتحانات وأوراق العمل والمحتويات المنشورة في منصة
                    GoGermany محمية بموجب حقوق الملكية الفكرية، ويُمنع نسخها أو إعادة توزيعها
                    تجارياً دون إذن خطي من {contact.name}. منصة GoGermany هي منصة تعليمية مستقلة
                    للتحضير للامتحانات ولا تتبع رسمياً لمؤسسات telc أو معهد Goethe أو ÖSD.
                  </p>
                )}
              </section>
            </>
          )}
        </div>

        {/* Sticky Modal Footer */}
        <div className="gg-safe-bottom shrink-0 flex items-center justify-between gap-3 border-t border-slate-200 bg-slate-50 px-4 py-3 sm:px-6">
          <p className="text-[11px] font-medium text-slate-500">
            In-App Ansicht · GoGermany ({contact.name})
          </p>
          <button
            type="button"
            onClick={onClose}
            data-testid="legal-modal-done-btn"
            className="rounded-xl bg-[#0B1426] px-4 py-2 text-xs font-bold text-white transition hover:bg-[#162647] cursor-pointer"
          >
            Schließen / إغلاق
          </button>
        </div>
      </div>
    </div>
  );
}
