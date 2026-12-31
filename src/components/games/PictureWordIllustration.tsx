import type { PictureSvgKey } from '../../data/deutschGamesData';

interface PictureWordIllustrationProps {
  svgKey: PictureSvgKey;
  className?: string;
}

export function PictureWordIllustration({
  svgKey,
  className = 'h-28 w-28',
}: PictureWordIllustrationProps) {
  switch (svgKey) {
    case 'apfel':
      return (
        <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
          <circle cx="60" cy="60" r="54" fill="#FFF1F2" />
          <path
            d="M60 36 C45 28 28 42 30 64 C32 86 48 96 60 91 C72 96 88 86 90 64 C92 42 75 28 60 36 Z"
            fill="#EF4444"
          />
          <path d="M46 46 C40 52 38 62 41 72" stroke="#FCA5A5" strokeWidth="4" strokeLinecap="round" fill="none" />
          <path d="M60 36 C60 27 64 21 69 18" stroke="#78350F" strokeWidth="4" strokeLinecap="round" fill="none" />
          <path d="M62 28 C72 19 83 22 84 31 C74 35 66 34 62 28 Z" fill="#10B981" />
        </svg>
      );
    case 'haus':
      return (
        <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
          <circle cx="60" cy="60" r="54" fill="#EFF6FF" />
          <rect x="30" y="54" width="60" height="40" rx="4" fill="#FFFFFF" stroke="#0F2B5B" strokeWidth="3.5" />
          <path d="M22 57 L60 24 L98 57 Z" fill="#DC2626" stroke="#991B1B" strokeWidth="3" strokeLinejoin="round" />
          <rect x="52" y="69" width="16" height="25" rx="2" fill="#D97706" />
          <rect x="36" y="64" width="11" height="11" rx="2" fill="#BAE6FD" stroke="#0F2B5B" strokeWidth="2" />
          <rect x="73" y="64" width="11" height="11" rx="2" fill="#BAE6FD" stroke="#0F2B5B" strokeWidth="2" />
        </svg>
      );
    case 'zug':
      return (
        <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
          <circle cx="60" cy="60" r="54" fill="#F0F9FF" />
          <rect x="32" y="24" width="56" height="60" rx="12" fill="#0F2B5B" />
          <rect x="40" y="34" width="40" height="22" rx="5" fill="#BAE6FD" />
          <circle cx="44" cy="70" r="5" fill="#FACC15" />
          <circle cx="76" cy="70" r="5" fill="#FACC15" />
          <line x1="42" y1="86" x2="32" y2="100" stroke="#64748B" strokeWidth="4" strokeLinecap="round" />
          <line x1="78" y1="86" x2="88" y2="100" stroke="#64748B" strokeWidth="4" strokeLinecap="round" />
          <line x1="36" y1="94" x2="84" y2="94" stroke="#94A3B8" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      );
    case 'buch':
      return (
        <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
          <circle cx="60" cy="60" r="54" fill="#F5F3FF" />
          <path d="M26 36 C42 32 54 36 60 44 L60 88 C52 82 40 80 26 84 Z" fill="#FFFFFF" stroke="#6D28D9" strokeWidth="3.5" strokeLinejoin="round" />
          <path d="M94 36 C78 32 66 36 60 44 L60 88 C68 82 80 80 94 84 Z" fill="#EDE9FE" stroke="#6D28D9" strokeWidth="3.5" strokeLinejoin="round" />
          <line x1="35" y1="52" x2="51" y2="54" stroke="#8B5CF6" strokeWidth="3" strokeLinecap="round" />
          <line x1="35" y1="63" x2="51" y2="65" stroke="#8B5CF6" strokeWidth="3" strokeLinecap="round" />
          <line x1="69" y1="54" x2="85" y2="52" stroke="#8B5CF6" strokeWidth="3" strokeLinecap="round" />
          <line x1="69" y1="65" x2="85" y2="63" stroke="#8B5CF6" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case 'uhr':
      return (
        <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
          <circle cx="60" cy="60" r="54" fill="#FFFBEB" />
          <circle cx="60" cy="60" r="34" fill="#FFFFFF" stroke="#0F2B5B" strokeWidth="4.5" />
          <circle cx="60" cy="60" r="3.5" fill="#D97706" />
          <line x1="60" y1="60" x2="60" y2="38" stroke="#0F2B5B" strokeWidth="4" strokeLinecap="round" />
          <line x1="60" y1="60" x2="78" y2="66" stroke="#D97706" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="60" cy="31" r="2" fill="#94A3B8" />
          <circle cx="89" cy="60" r="2" fill="#94A3B8" />
          <circle cx="60" cy="89" r="2" fill="#94A3B8" />
          <circle cx="31" cy="60" r="2" fill="#94A3B8" />
        </svg>
      );
    case 'fahrrad':
      return (
        <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
          <circle cx="60" cy="60" r="54" fill="#ECFDF5" />
          <circle cx="35" cy="76" r="16" fill="none" stroke="#0F2B5B" strokeWidth="4" />
          <circle cx="85" cy="76" r="16" fill="none" stroke="#0F2B5B" strokeWidth="4" />
          <path d="M35 76 L54 50 L74 50 L85 76 M54 50 L62 76 L35 76 M74 50 L79 40 L88 40" fill="none" stroke="#059669" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="46" y1="45" x2="58" y2="45" stroke="#0F2B5B" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );
    case 'schluessel':
      return (
        <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
          <circle cx="60" cy="60" r="54" fill="#FFFBEB" />
          <circle cx="40" cy="60" r="16" fill="#FDE68A" stroke="#B45309" strokeWidth="4.5" />
          <circle cx="37" cy="60" r="5" fill="#FFFBEB" />
          <line x1="56" y1="60" x2="94" y2="60" stroke="#B45309" strokeWidth="5" strokeLinecap="round" />
          <line x1="78" y1="60" x2="78" y2="73" stroke="#B45309" strokeWidth="5" strokeLinecap="round" />
          <line x1="90" y1="60" x2="90" y2="70" stroke="#B45309" strokeWidth="5" strokeLinecap="round" />
        </svg>
      );
    case 'koffer':
      return (
        <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
          <circle cx="60" cy="60" r="54" fill="#FFF7ED" />
          <path d="M46 42 L46 33 C46 29 49 27 53 27 L67 27 C71 27 74 29 74 33 L74 42" fill="none" stroke="#0F2B5B" strokeWidth="4" />
          <rect x="24" y="42" width="72" height="50" rx="10" fill="#EA580C" stroke="#9A3412" strokeWidth="3.5" />
          <line x1="42" y1="42" x2="42" y2="92" stroke="#FDBA74" strokeWidth="4" />
          <line x1="78" y1="42" x2="78" y2="92" stroke="#FDBA74" strokeWidth="4" />
        </svg>
      );
    case 'brief':
      return (
        <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
          <circle cx="60" cy="60" r="54" fill="#F0F9FF" />
          <rect x="24" y="36" width="72" height="48" rx="6" fill="#FFFFFF" stroke="#0284C7" strokeWidth="4" />
          <path d="M26 39 L60 66 L94 39" fill="none" stroke="#0284C7" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'regenschirm':
      return (
        <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
          <circle cx="60" cy="60" r="54" fill="#F5F3FF" />
          <path d="M24 60 C24 36 42 26 60 26 C78 26 96 36 96 60 Z" fill="#7C3AED" stroke="#5B21B6" strokeWidth="3.5" strokeLinejoin="round" />
          <path d="M60 60 L60 86 C60 93 52 96 47 92" fill="none" stroke="#0F2B5B" strokeWidth="4.5" strokeLinecap="round" />
          <line x1="60" y1="20" x2="60" y2="26" stroke="#0F2B5B" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );
    case 'tasse':
      return (
        <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
          <circle cx="60" cy="60" r="54" fill="#FFFBEB" />
          <path d="M30 48 L78 48 L74 80 C73 87 67 91 54 91 C41 91 35 87 34 80 Z" fill="#FFFFFF" stroke="#0F2B5B" strokeWidth="4" strokeLinejoin="round" />
          <path d="M77 54 C90 54 92 72 76 74" fill="none" stroke="#0F2B5B" strokeWidth="4" strokeLinecap="round" />
          <path d="M44 38 C42 32 48 30 46 25" fill="none" stroke="#D97706" strokeWidth="3" strokeLinecap="round" />
          <path d="M58 38 C56 32 62 30 60 25" fill="none" stroke="#D97706" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case 'stethoskop':
      return (
        <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
          <circle cx="60" cy="60" r="54" fill="#ECFDF5" />
          <path d="M36 28 L36 48 C36 62 46 70 56 70 C66 70 76 62 76 48 L76 28" fill="none" stroke="#0F2B5B" strokeWidth="4.5" strokeLinecap="round" />
          <path d="M56 70 L56 80 C56 90 66 94 76 92 C85 90 89 82 89 72" fill="none" stroke="#059669" strokeWidth="4.5" strokeLinecap="round" />
          <circle cx="89" cy="66" r="8" fill="#10B981" stroke="#0F2B5B" strokeWidth="3.5" />
          <circle cx="36" cy="26" r="4" fill="#0F2B5B" />
          <circle cx="76" cy="26" r="4" fill="#0F2B5B" />
        </svg>
      );
  }
}
