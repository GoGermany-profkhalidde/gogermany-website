import {
  Check,
  Copy,
  ExternalLink,
  Mail,
  Phone,
  Settings2,
} from 'lucide-react';
import { useState } from 'react';
import { useContact } from '../../context/ContactContext';
import type { UiLanguage } from '../../types/exam';
import {
  buildInstagramHref,
  buildMailtoHref,
  buildTelHref,
  buildWhatsAppHref,
  formatInstagramDisplay,
  resolveTelegramHref,
} from '../../utils/contactConfig';
import { LOGO_SRC } from '../BrandLogo';
import { InstagramIcon, TelegramIcon, WhatsAppIcon } from './SocialIcons';

interface ContactSectionProps {
  lang: UiLanguage;
}

export function ContactSection({ lang }: ContactSectionProps) {
  const { contact, openAdminModal } = useContact();
  const [copiedTelegram, setCopiedTelegram] = useState(false);

  const isAr = lang === 'ar';
  const telHref = buildTelHref(contact.phone);
  const mailtoHref = buildMailtoHref(contact.email);
  const whatsappHref = buildWhatsAppHref(contact.whatsapp);
  const telegramHref = resolveTelegramHref(contact.telegram);
  const instagramHref = buildInstagramHref(contact.instagram);
  const instagramLabel = formatInstagramDisplay(contact.instagram);

  const handleCopyTelegram = async () => {
    try {
      await navigator.clipboard.writeText(contact.telegram);
      setCopiedTelegram(true);
      window.setTimeout(() => setCopiedTelegram(false), 2400);
    } catch {
      setCopiedTelegram(true);
      window.setTimeout(() => setCopiedTelegram(false), 2400);
    }
  };

  return (
    <section
      id="kontakt"
      data-testid="contact-section"
      aria-labelledby="kontakt-heading"
      className="scroll-mt-24 overflow-hidden rounded-2xl border border-white/15 bg-gradient-to-br from-[#0B1426] via-[#10203E] to-[#0B1426] shadow-[0_14px_38px_rgba(0,0,0,0.28)]"
    >
      {/* Top Brand Header Strip */}
      <div className="border-b border-white/10 px-6 py-6 sm:px-8">
        <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <div className="flex items-start gap-4">
            <img
              src={LOGO_SRC}
              alt="GoGermany – Deutsch lernen mit Prof. Khalid"
              className="h-14 w-14 shrink-0 rounded-full object-cover ring-2 ring-[#FBBF24]/80"
            />
            <div className="space-y-1">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#FBBF24]">
                {isAr ? 'تواصل مباشر مع الأستاذ' : 'DIREKTER KONTAKT · GOGERMANY'}
              </p>
              <h2
                id="kontakt-heading"
                className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-white"
              >
                {isAr ? `تواصل مع ${contact.name}` : `Kontakt – ${contact.name}`}
              </h2>
              <p className="max-w-2xl text-xs sm:text-sm leading-relaxed text-slate-300">
                {isAr
                  ? 'هل لديك أسئلة حول دورات اللغة الألمانية (A1–C1) أو التحضير لامتحانات Goethe و telc و ÖSD؟ تواصل معنا مباشرة عبر الهاتف أو واتساب أو البريد الإلكتروني.'
                  : 'Fragen zu Deutschkursen (A1–C1), Prüfungsvorbereitung (telc, Goethe, ÖSD) oder persönlicher Beratung? Erreichen Sie uns direkt über Ihren bevorzugten Kanal.'}
              </p>
            </div>
          </div>

          {whatsappHref && (
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="contact-whatsapp-cta"
              className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-[#16A34A] px-5 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#15803D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366] whitespace-nowrap shrink-0"
            >
              <WhatsAppIcon className="h-5 w-5 text-white shrink-0" />
              <span>{isAr ? 'راسلنا على واتساب' : 'Direkt per WhatsApp schreiben'}</span>
            </a>
          )}
        </div>
      </div>

      {/* Clickable Contact Cards Grid */}
      <div className="p-6 sm:p-8">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {/* 1. Telefon */}
          {telHref && (
            <a
              href={telHref}
              data-testid="contact-card-phone"
              className="group flex flex-col justify-between rounded-xl border border-white/12 bg-white/[0.04] p-5 transition-all hover:-translate-y-0.5 hover:border-[#FBBF24]/60 hover:bg-white/[0.08]"
            >
              <div className="flex items-start justify-between gap-3">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#FBBF24]/15 text-[#FBBF24]">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="text-[11px] font-semibold text-slate-400 group-hover:text-[#FBBF24] transition-colors">
                  {isAr ? 'اتصال مباشر' : 'Jetzt anrufen'}
                </span>
              </div>
              <div className="mt-4">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  {isAr ? 'الهاتف' : 'Telefon'}
                </p>
                <p
                  dir="ltr"
                  className="mt-1 font-mono text-base font-bold text-white tabular-nums break-all"
                >
                  {contact.phone}
                </p>
                <p className="mt-1 text-xs text-slate-400">{contact.name}</p>
              </div>
            </a>
          )}

          {/* 2. WhatsApp (Green Brand Icon) */}
          {whatsappHref && (
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="contact-card-whatsapp"
              className="group flex flex-col justify-between rounded-xl border border-[#25D366]/30 bg-[#25D366]/[0.07] p-5 transition-all hover:-translate-y-0.5 hover:border-[#25D366] hover:bg-[#25D366]/[0.13]"
            >
              <div className="flex items-start justify-between gap-3">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#25D366]/20 text-[#25D366]">
                  <WhatsAppIcon className="h-6 w-6" />
                </span>
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#4ADE80]">
                  <span>{isAr ? 'فتح المحادثة' : 'Chat öffnen'}</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </span>
              </div>
              <div className="mt-4">
                <p className="text-xs font-bold uppercase tracking-wider text-[#86EFAC]">
                  WhatsApp
                </p>
                <p
                  dir="ltr"
                  className="mt-1 font-mono text-base font-bold text-white tabular-nums break-all"
                >
                  {contact.whatsapp}
                </p>
                <p className="mt-1 text-xs text-slate-300">
                  {isAr ? 'رد سريع عبر الهاتف والكمبيوتر' : 'Mobil & Desktop verfügbar'}
                </p>
              </div>
            </a>
          )}

          {/* 3. E-Mail */}
          {mailtoHref && (
            <a
              href={mailtoHref}
              data-testid="contact-card-email"
              className="group flex flex-col justify-between rounded-xl border border-white/12 bg-white/[0.04] p-5 transition-all hover:-translate-y-0.5 hover:border-[#F87171]/70 hover:bg-white/[0.08]"
            >
              <div className="flex items-start justify-between gap-3">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#C81E1E]/25 text-[#F87171]">
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="text-[11px] font-semibold text-slate-400 group-hover:text-[#F87171] transition-colors">
                  {isAr ? 'إرسال بريد' : 'E-Mail senden'}
                </span>
              </div>
              <div className="mt-4">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  {isAr ? 'البريد الإلكتروني' : 'E-Mail'}
                </p>
                <p
                  dir="ltr"
                  className="mt-1 font-mono text-sm sm:text-[15px] font-bold text-white break-all"
                >
                  {contact.email}
                </p>
                <p className="mt-1 text-xs text-slate-400">
                  {isAr ? 'للاستفسارات الرسمية والدورات' : 'Für Kursanfragen & Beratung'}
                </p>
              </div>
            </a>
          )}

          {/* 4. Telegram (Blue Brand Icon — ONLY links if unambiguously resolvable!) */}
          {telegramHref ? (
            <a
              href={telegramHref}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="contact-card-telegram"
              className="group flex flex-col justify-between rounded-xl border border-[#229ED9]/35 bg-[#229ED9]/[0.07] p-5 transition-all hover:-translate-y-0.5 hover:border-[#229ED9] hover:bg-[#229ED9]/[0.14]"
            >
              <div className="flex items-start justify-between gap-3">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#229ED9]/20 text-[#38BDF8]">
                  <TelegramIcon className="h-6 w-6" />
                </span>
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#38BDF8]">
                  <span>{isAr ? 'فتح تيليغرام' : 'Telegram öffnen'}</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </span>
              </div>
              <div className="mt-4">
                <p className="text-xs font-bold uppercase tracking-wider text-[#7DD3FC]">
                  Telegram
                </p>
                <p dir="ltr" className="mt-1 text-base font-bold text-white break-words">
                  {contact.telegram}
                </p>
                <p className="mt-1 text-xs text-slate-300">
                  {isAr ? 'القناة والرسائل المباشرة' : 'Direkt über Telegram erreichbar'}
                </p>
              </div>
            </a>
          ) : (
            <div
              data-testid="contact-card-telegram"
              className="flex flex-col justify-between rounded-xl border border-[#229ED9]/35 bg-[#229ED9]/[0.07] p-5"
            >
              <div className="flex items-start justify-between gap-3">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#229ED9]/20 text-[#38BDF8]">
                  <TelegramIcon className="h-6 w-6" />
                </span>
                <button
                  type="button"
                  onClick={() => void handleCopyTelegram()}
                  data-testid="copy-telegram-btn"
                  aria-label={`Telegram-Namen ${contact.telegram} kopieren`}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#38BDF8]/40 bg-[#229ED9]/15 px-2.5 py-1.5 text-[11px] font-bold text-[#7DD3FC] transition-colors hover:bg-[#229ED9]/30 hover:text-white"
                >
                  {copiedTelegram ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#4ADE80]" aria-hidden="true" />
                      <span>{isAr ? 'تم النسخ' : 'Kopiert'}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{isAr ? 'نسخ الاسم' : 'Kopieren'}</span>
                    </>
                  )}
                </button>
              </div>
              <div className="mt-4">
                <p className="text-xs font-bold uppercase tracking-wider text-[#7DD3FC]">
                  Telegram
                </p>
                <p dir="ltr" className="mt-1 text-base font-bold text-white break-words">
                  {contact.telegram}
                </p>
                <p className="mt-1 text-xs text-slate-300">
                  {isAr
                    ? 'ابحث عن هذا الاسم في تيليغرام (يمكن إضافة رابط t.me من إعدادات المدير)'
                    : 'In Telegram suchen · Direktlink im Admin-Bereich hinterlegbar'}
                </p>
              </div>
            </div>
          )}

          {/* 5. Instagram (Magenta/Gradient Brand Icon) */}
          {instagramHref && (
            <a
              href={instagramHref}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="contact-card-instagram"
              className="group flex flex-col justify-between rounded-xl border border-[#E1306C]/35 bg-[#E1306C]/[0.07] p-5 transition-all hover:-translate-y-0.5 hover:border-[#F472B6] hover:bg-[#E1306C]/[0.14]"
            >
              <div className="flex items-start justify-between gap-3">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#F58529]/25 via-[#DD2A7B]/25 to-[#8134AF]/25 text-[#F472B6]">
                  <InstagramIcon className="h-6 w-6" />
                </span>
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#F9A8D4]">
                  <span>{isAr ? 'زيارة الحساب' : 'Profil öffnen'}</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </span>
              </div>
              <div className="mt-4">
                <p className="text-xs font-bold uppercase tracking-wider text-[#F9A8D4]">
                  Instagram
                </p>
                <p dir="ltr" className="mt-1 text-base font-bold text-white break-words">
                  {instagramLabel}
                </p>
                <p className="mt-1 text-xs text-slate-300">
                  {isAr ? 'دروس يومية ونصائح لتعلم الألمانية' : 'Tägliche Lerntipps & Updates'}
                </p>
              </div>
            </a>
          )}

          {/* 6. Personal Info & Admin Management Card */}
          <div className="flex flex-col justify-between rounded-xl border border-white/10 bg-white/[0.03] p-5">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#FBBF24]">
                {isAr ? 'المسؤول عن المنصة' : 'Ansprechpartner'}
              </p>
              <p className="mt-1.5 font-display text-lg font-bold text-white">
                {contact.name}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-slate-300">
                {isAr
                  ? 'مؤسس منصة GoGermany لتعليم اللغة الألمانية والتحضير للشهادات الرسمية.'
                  : 'GoGermany – Deutsch lernen mit Prof. Khalid. Persönliche Begleitung von A1 bis C1.'}
              </p>
            </div>

            <div className="mt-4 border-t border-white/10 pt-3">
              <button
                type="button"
                onClick={openAdminModal}
                data-testid="contact-section-admin-btn"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-300 transition-colors hover:text-[#FBBF24]"
              >
                <Settings2 className="h-3.5 w-3.5 text-[#FBBF24]" aria-hidden="true" />
                <span>
                  {isAr ? 'تعديل بيانات التواصل (المدير)' : 'Kontaktdaten bearbeiten (Admin)'}
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
