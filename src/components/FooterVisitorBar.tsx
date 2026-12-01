import { Download, Eye, FolderLock, Mail, Phone, Scale, Settings2, ShieldCheck, Users } from 'lucide-react';
import { useContact } from '../context/ContactContext';
import { usePwaInstall } from '../hooks/usePwaInstall';
import type { PublicVisitorSummary } from '../types/account';
import {
  buildInstagramHref,
  buildMailtoHref,
  buildTelHref,
  buildWhatsAppHref,
  formatInstagramDisplay,
  resolveTelegramHref,
} from '../utils/contactConfig';
import { InstagramIcon, TelegramIcon, TikTokIcon, WhatsAppIcon } from './contact/SocialIcons';

interface FooterVisitorBarProps {
  variant?: 'dark' | 'light';
  visitorSummary: PublicVisitorSummary;
  isAdmin: boolean;
  onOpenVisitorDetails: () => void;
}

export function FooterVisitorBar({
  variant = 'light',
  visitorSummary,
  isAdmin,
  onOpenVisitorDetails,
}: FooterVisitorBarProps) {
  const isDark = variant === 'dark';
  const { contact, openAdminModal } = useContact();
  const { canShowInstallUi, triggerInstall } = usePwaInstall();

  const telHref = buildTelHref(contact.phone);
  const mailtoHref = buildMailtoHref(contact.email);
  const whatsappHref = buildWhatsAppHref(contact.whatsapp);
  const telegramHref = resolveTelegramHref(contact.telegram) || 'https://t.me/ProfKhalidde';
  const resolvedInstagram = buildInstagramHref(contact.instagram);
  const instagramHref =
    contact.instagram.trim().toLowerCase().replace(/^@/, '') === 'gogermany2'
      ? 'https://instagram.com/gogermany2'
      : resolvedInstagram;
  const instagramLabel = formatInstagramDisplay(contact.instagram);

  const linkClass = isDark
    ? 'inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-[#FBBF24]/50 hover:bg-white/[0.09] hover:text-white'
    : 'inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:border-[#162647]/40 hover:bg-slate-100 hover:text-[#162647]';

  return (
    <footer
      aria-label="Website-Fußzeile, Kontaktdaten und Besucherzähler"
      data-testid="site-footer"
      className={
        isDark
          ? 'mt-8 border-t border-white/10 bg-[#0B1426]/90 text-slate-300'
          : 'mt-12 border-t border-slate-200 bg-white text-slate-600'
      }
    >
      <div className="mx-auto max-w-6xl space-y-5 px-4 pb-16 pt-7 sm:px-6 sm:pb-8">
        {/* Official Slim Contact Strip (anchor #kontakt) */}
        <div
          id="kontakt"
          data-testid="footer-contact-bar"
          className={
            isDark
              ? 'flex flex-col gap-3 border-b border-white/10 pb-5 scroll-mt-24 lg:flex-row lg:items-center lg:justify-between'
              : 'flex flex-col gap-3 border-b border-slate-200 pb-5 scroll-mt-24 lg:flex-row lg:items-center lg:justify-between'
          }
        >
          <div className="text-xs leading-relaxed">
            <p className={isDark ? 'font-bold text-white' : 'font-bold text-[#162647]'}>
              Kontakt · {contact.name}
            </p>
            <p className={isDark ? 'text-slate-400' : 'text-slate-500'}>
              GoGermany – Deutsch lernen mit {contact.name}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {telHref && (
              <a href={telHref} data-testid="footer-phone-link" className={linkClass}>
                <Phone
                  className={isDark ? 'h-3.5 w-3.5 text-[#FBBF24]' : 'h-3.5 w-3.5 text-[#162647]'}
                  aria-hidden="true"
                />
                <span dir="ltr" className="font-mono tabular-nums">
                  {contact.phone}
                </span>
              </a>
            )}

            {mailtoHref && (
              <a href={mailtoHref} data-testid="footer-email-link" className={linkClass}>
                <Mail
                  className={isDark ? 'h-3.5 w-3.5 text-[#F87171]' : 'h-3.5 w-3.5 text-[#C81E1E]'}
                  aria-hidden="true"
                />
                <span dir="ltr">{contact.email}</span>
              </a>
            )}

            {whatsappHref && (
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="footer-whatsapp-link"
                className={linkClass}
              >
                <WhatsAppIcon className="h-3.5 w-3.5 text-[#25D366]" />
                <span>WhatsApp</span>
              </a>
            )}

            <a
              href={telegramHref}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="footer-telegram-link"
              className={linkClass}
            >
              <TelegramIcon className="h-3.5 w-3.5 text-[#229ED9]" />
              <span>Telegram</span>
            </a>

            {instagramHref && (
              <a
                href={instagramHref}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="footer-instagram-link"
                className={linkClass}
              >
                <InstagramIcon className="h-3.5 w-3.5 text-[#E1306C]" />
                <span dir="ltr">{instagramLabel}</span>
              </a>
            )}

            <a
              href="https://www.tiktok.com/@prof.khalid.de"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="TikTok @prof.khalid.de"
              data-testid="footer-tiktok-link"
              className={linkClass}
            >
              <TikTokIcon
                className={isDark ? 'h-3.5 w-3.5 text-[#25F4EE]' : 'h-3.5 w-3.5 text-[#0F172A]'}
              />
              <span dir="ltr">@prof.khalid.de</span>
            </a>
          </div>
        </div>

        {/* Gut sichtbarer Smartphone-App-Installations-Button (automatisch versteckt im Standalone-Modus) */}
        {canShowInstallUi && (
          <div
            data-testid="footer-install-app-banner"
            className={
              isDark
                ? 'flex flex-col gap-3 rounded-2xl border border-[#FBBF24]/35 bg-gradient-to-r from-[#132240] via-[#182B52] to-[#132240] p-4 sm:flex-row sm:items-center sm:justify-between'
                : 'flex flex-col gap-3 rounded-2xl border border-[#162647]/20 bg-gradient-to-r from-[#0F1B33] to-[#162647] p-4 text-white sm:flex-row sm:items-center sm:justify-between'
            }
          >
            <div className="flex items-center gap-3 min-w-0">
              <img
                src="/pwa-192x192.png"
                alt="GoGermany App-Symbol"
                className="h-11 w-11 shrink-0 rounded-xl object-cover ring-2 ring-[#FBBF24]/80"
              />
              <div className="min-w-0 text-left">
                <p className="text-sm font-extrabold text-white">
                  📱 GoGermany als Smartphone-App installieren
                </p>
                <p className="mt-0.5 text-xs font-semibold text-[#FDE68A]">
                  <bdi dir="rtl">تثبيت تطبيق GoGermany على أندرويد وآيفون</bdi>
                </p>
              </div>
            </div>
            <button
              type="button"
              data-testid="footer-install-app-btn"
              onClick={() => void triggerInstall()}
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#FBBF24] px-4 py-2.5 text-xs font-extrabold text-[#0B1426] shadow-md transition-colors hover:bg-[#F59E0B] active:scale-[0.98] cursor-pointer"
            >
              <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>📱 App installieren / تثبيت التطبيق</span>
            </button>
          </div>
        )}

        {/* Bilingual Copyright & Legal Protection Notice (Deutsch & Arabisch RTL) */}
        <div
          data-testid="footer-copyright-notice"
          className={
            isDark
              ? 'space-y-2 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3.5 text-xs leading-relaxed'
              : 'space-y-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-xs leading-relaxed'
          }
        >
          <p className={isDark ? 'font-medium text-slate-200' : 'font-medium text-slate-700'}>
            © 2026 GoGermany – Deutsch lernen mit Prof. Khalid. Alle Rechte vorbehalten. Alle Inhalte, Texte, Übungen, Prüfungsmodelle und Designs dieser Plattform sind urheberrechtlich geschützt und rechtlich abgesichert.
          </p>
          <p
            dir="rtl"
            className={
              isDark
                ? 'text-right font-semibold text-[#FDE68A]/95'
                : 'text-right font-semibold text-[#162647]'
            }
          >
            © 2026 GoGermany – تعلم الألمانية مع الأستاذ خالد. جميع الحقوق محفوظة. جميع المحتويات والنصوص والتمارين ونماذج الامتحانات والتصاميم في هذه المنصة محمية بموجب حقوق الطبع والنشر والقانون.
          </p>
        </div>

        {/* Bottom Brand + Visitor Counter + Discreet Admin Contact Edit */}
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div className="text-xs leading-relaxed">
            <p className={isDark ? 'font-semibold text-white' : 'font-semibold text-[#162647]'}>
              GOGERMANY · Deutsch lernen mit {contact.name}
            </p>
            <p className={isDark ? 'text-slate-400' : 'text-slate-500'}>
              TELC, Goethe &amp; ÖSD Prüfungsvorbereitung A1, A2, B1, B2 &amp; C1
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {/* Besucherzähler mit Eye + Users Icons */}
            <div
              data-testid="visitor-counter-widget"
              aria-label="Besucherzähler"
              className={
                isDark
                  ? 'inline-flex items-center gap-3 rounded-xl border border-white/15 bg-white/[0.07] px-3.5 py-2 text-xs'
                  : 'inline-flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs'
              }
            >
              <span className="inline-flex items-center gap-1.5 font-semibold">
                <span
                  className={
                    isDark
                      ? 'inline-flex h-7 w-7 items-center justify-center rounded-lg bg-[#C81E1E]/20 text-[#F87171]'
                      : 'inline-flex h-7 w-7 items-center justify-center rounded-lg bg-[#C81E1E]/10 text-[#C81E1E]'
                  }
                >
                  <Eye className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className={isDark ? 'text-slate-300' : 'text-slate-600'}>
                  Besucher:
                </span>
                <strong
                  data-testid="visitor-total-count"
                  className={
                    isDark
                      ? 'font-mono text-sm font-bold text-[#FBBF24] tabular-nums'
                      : 'font-mono text-sm font-bold text-[#162647] tabular-nums'
                  }
                >
                  {visitorSummary.totalVisits.toLocaleString('de-DE')}
                </strong>
              </span>

              <span
                aria-hidden="true"
                className={isDark ? 'h-4 w-px bg-white/15' : 'h-4 w-px bg-slate-200'}
              />

              <span className="inline-flex items-center gap-1.5 tabular-nums">
                <Users
                  className={
                    isDark ? 'h-3.5 w-3.5 text-[#FBBF24]' : 'h-3.5 w-3.5 text-[#162647]'
                  }
                  aria-hidden="true"
                />
                <span className={isDark ? 'text-slate-300' : 'text-slate-600'}>
                  Heute:{' '}
                  <strong className={isDark ? 'font-mono text-white' : 'font-mono text-slate-900'}>
                    {visitorSummary.todayVisits}
                  </strong>
                </span>
                <span className={isDark ? 'text-slate-500' : 'text-slate-300'} aria-hidden="true">
                  ·
                </span>
                <span className={isDark ? 'text-slate-300' : 'text-slate-600'}>
                  Eindeutig:{' '}
                  <strong className={isDark ? 'font-mono text-white' : 'font-mono text-slate-900'}>
                    {visitorSummary.uniqueVisitors}
                  </strong>
                </span>
              </span>
            </div>

            <button
              type="button"
              onClick={() =>
                window.dispatchEvent(
                  new CustomEvent('gogermany:open-legal-modal', {
                    detail: { tab: 'datenschutz' },
                  })
                )
              }
              data-testid="footer-privacy-btn"
              title="Datenschutzerklärung (DE/AR) in der App öffnen"
              className={
                isDark
                  ? 'inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.06] px-3 py-2 text-xs font-semibold text-slate-200 transition-colors hover:border-[#FBBF24]/50 hover:text-white cursor-pointer'
                  : 'inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-[#162647]/40 hover:text-[#162647] cursor-pointer'
              }
            >
              <ShieldCheck className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
              <span>Datenschutzerklärung / الخصوصية</span>
            </button>

            <button
              type="button"
              onClick={() =>
                window.dispatchEvent(
                  new CustomEvent('gogermany:open-legal-modal', {
                    detail: { tab: 'impressum' },
                  })
                )
              }
              data-testid="footer-imprint-btn"
              title="Impressum & Kontakt (DE/AR) in der App öffnen"
              className={
                isDark
                  ? 'inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.06] px-3 py-2 text-xs font-semibold text-slate-200 transition-colors hover:border-[#FBBF24]/50 hover:text-white cursor-pointer'
                  : 'inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-[#162647]/40 hover:text-[#162647] cursor-pointer'
              }
            >
              <Scale className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
              <span>Impressum &amp; Kontakt</span>
            </button>

            {isAdmin && (
              <button
                type="button"
                onClick={openAdminModal}
                data-testid="open-contact-admin-btn"
                title="Kontaktdaten als Administrator bearbeiten"
                className={
                  isDark
                    ? 'inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.06] px-3 py-2 text-xs font-semibold text-slate-200 transition-colors hover:border-[#FBBF24]/60 hover:text-[#FBBF24]'
                    : 'inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-[#162647]/40 hover:text-[#162647]'
                }
              >
                <Settings2 className="h-3.5 w-3.5 text-[#FBBF24]" aria-hidden="true" />
                <span>Kontakt-Admin</span>
              </button>
            )}

            {/* Dozenten-Button ausschließlich für angemeldete Dozenten sichtbar */}
            {isAdmin && (
              <button
                type="button"
                onClick={onOpenVisitorDetails}
                title="Teilnehmer- und Dozentenbereich öffnen"
                className={
                  isDark
                    ? 'inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/10 px-3 py-2 text-xs font-semibold text-white transition-colors hover:border-[#FBBF24] hover:bg-white/15'
                    : 'inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-[#162647] px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1F3560]'
                }
              >
                <FolderLock className="h-3.5 w-3.5 text-[#FBBF24]" aria-hidden="true" />
                <span>Dozentenbereich</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
