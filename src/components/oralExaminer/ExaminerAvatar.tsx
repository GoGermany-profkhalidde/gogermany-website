import { LOGO_SRC } from '../BrandLogo';

interface ExaminerAvatarProps {
  size?: 'sm' | 'md' | 'lg';
  isSpeaking?: boolean;
  alt?: string;
}

const SIZE_CLASSES: Record<NonNullable<ExaminerAvatarProps['size']>, string> = {
  sm: 'h-9 w-9',
  md: 'h-12 w-12',
  lg: 'h-14 w-14 sm:h-16 sm:w-16',
};

export function ExaminerAvatar({
  size = 'md',
  isSpeaking = false,
  alt = 'GoGermany KI-Prüfer — Prof. Khalid',
}: ExaminerAvatarProps) {
  const dim = SIZE_CLASSES[size];

  return (
    <span
      data-testid="examiner-avatar"
      data-speaking={isSpeaking ? 'true' : 'false'}
      className={`relative inline-flex shrink-0 items-center justify-center rounded-full ${dim}`}
    >
      {isSpeaking && (
        <>
          <span
            aria-hidden="true"
            data-testid="examiner-speaking-ring"
            className="gg-examiner-ring-outer pointer-events-none absolute -inset-1.5 rounded-full border-2 border-[#FBBF24] shadow-[0_0_16px_rgba(200,30,30,0.55)]"
          />
          <span
            aria-hidden="true"
            className="gg-examiner-ring-inner pointer-events-none absolute -inset-0.5 rounded-full bg-gradient-to-tr from-[#C81E1E] via-[#FBBF24] to-[#C81E1E] opacity-80"
          />
        </>
      )}

      <img
        src={LOGO_SRC}
        alt={alt}
        referrerPolicy="no-referrer"
        className={`relative z-10 h-full w-full rounded-full object-cover ${
          isSpeaking
            ? 'ring-2 ring-[#FBBF24] shadow-[0_0_14px_rgba(251,191,36,0.45)]'
            : 'ring-2 ring-[#FBBF24]/85 shadow-xs'
        }`}
      />
    </span>
  );
}
