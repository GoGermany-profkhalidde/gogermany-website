import { useContact } from '../../context/ContactContext';
import { buildWhatsAppHref } from '../../utils/contactConfig';
import { WhatsAppIcon } from './SocialIcons';

export function FloatingWhatsAppButton() {
  const { contact } = useContact();
  const whatsappHref = buildWhatsAppHref(contact.whatsapp);

  if (!whatsappHref) return null;

  return (
    <a
      href={whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      data-testid="floating-whatsapp-btn"
      aria-label={`WhatsApp-Chat mit ${contact.name} starten`}
      title={`WhatsApp: ${contact.whatsapp}`}
      className="fixed bottom-[74px] lg:bottom-5 right-4 z-40 inline-flex h-11 w-11 items-center justify-center gap-2 rounded-full bg-[#16A34A] text-white shadow-[0_8px_24px_rgba(22,163,74,0.45)] ring-2 ring-white/20 transition-all hover:scale-[1.03] hover:bg-[#15803D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366] sm:right-5 sm:h-11 sm:w-auto sm:rounded-full sm:px-4"
    >
      <WhatsAppIcon className="h-5 w-5 shrink-0 text-white" />
      <span className="hidden text-xs font-bold tracking-wide sm:inline whitespace-nowrap">
        WhatsApp
      </span>
    </a>
  );
}
