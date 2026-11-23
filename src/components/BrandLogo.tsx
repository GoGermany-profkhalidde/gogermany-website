interface BrandLogoProps {
  variant?: 'light' | 'dark';
  showSubtitle?: boolean;
  size?: 'sm' | 'md';
}

export const LOGO_SRC =
  '/assets/aistudio/2711b6f6-e712-439b-8330-bbcafaf174ae_722c2b93.jpg';

export function BrandLogo({
  variant = 'light',
  showSubtitle = false,
  size = 'sm',
}: BrandLogoProps) {
  const isDark = variant === 'dark';
  const imgSize = size === 'md' ? 'h-10 w-10 sm:h-11 sm:w-11' : 'h-8 w-8 sm:h-9 sm:w-9';

  return (
    <span className="inline-flex items-center gap-2 sm:gap-2.5 text-left">
      <img
        src={LOGO_SRC}
        alt="GOGERMANY Logo — Prof. Khalid"
        className={`${imgSize} shrink-0 rounded-full object-cover ring-2 ${
          isDark
            ? 'ring-[#EAB308] shadow-[0_0_16px_rgba(234,179,8,0.28)]'
            : 'ring-[#D97706]/70 shadow-xs'
        }`}
      />
      <span className="flex flex-col leading-none">
        <span className="font-display text-sm font-extrabold tracking-tight sm:text-lg whitespace-nowrap">
          <span className={isDark ? 'text-[#F87171]' : 'text-[#C81E1E]'}>
            GO
          </span>
          <span className={isDark ? 'text-white' : 'text-[#162647]'}>
            GERMANY
          </span>
        </span>
        {showSubtitle && (
          <span
            className={`mt-0.5 hidden text-[10px] font-medium tracking-wide whitespace-nowrap sm:inline ${
              isDark ? 'text-[#FBBF24]' : 'text-slate-600'
            }`}
          >
            Deutsch lernen mit Prof. Khalid
          </span>
        )}
      </span>
    </span>
  );
}
