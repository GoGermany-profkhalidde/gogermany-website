import { Check, Link2, Share2 } from 'lucide-react';
import { type MouseEvent, useCallback, useEffect, useRef, useState } from 'react';
import {
  canUseNativeWebShare,
  copyDirectLinkToClipboard,
  getCurrentPublicDirectUrl,
  shareOrCopyPublicDirectLink,
} from '../../utils/publicRouteLogic';

export type DirectShareLinkVariant = 'dark' | 'light' | 'warm';
export type DirectShareLinkSize = 'xs' | 'sm';

export interface DirectShareLinkButtonProps {
  /** Relative canonical path (e.g. '/online-lernen'). Defaults to current window pathname. */
  path?: string;
  /** Title passed to native Web Share API when sharing. */
  shareTitle?: string;
  /** Surface styling variant to match GoGermany dark navy, light slate, or warm book headers. */
  variant?: DirectShareLinkVariant;
  /** Compact 'xs' for cards, 'sm' for page headers and bars. */
  size?: DirectShareLinkSize;
  /** Shows a subtle "Teilen" button alongside "Link kopieren" when navigator.share is available. */
  showShareButton?: boolean;
  /** Hide label on very small screens (e.g., dense top bars). */
  hideLabelOnMobile?: boolean;
  /** Optional custom button label. Defaults to "Link kopieren". */
  label?: string;
  /** Optional data-testid for automated testing. */
  testId?: string;
  /** Optional aria-label override. */
  ariaLabel?: string;
  /** Optional additional wrapper classes. */
  className?: string;
}

export function DirectShareLinkButton({
  path,
  shareTitle = 'GoGermany · Deutsch lernen & Prüfungen',
  variant = 'dark',
  size = 'sm',
  showShareButton = false,
  hideLabelOnMobile = false,
  label = 'Link kopieren',
  testId,
  ariaLabel,
  className = '',
}: DirectShareLinkButtonProps) {
  const [copied, setCopied] = useState(false);
  const [sharedFeedback, setSharedFeedback] = useState(false);
  const timerRef = useRef<number | null>(null);
  const supportsWebShare = showShareButton && canUseNativeWebShare();

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const triggerTimer = useCallback((mode: 'copied' | 'shared') => {
    if (mode === 'copied') {
      setCopied(true);
      setSharedFeedback(false);
    } else {
      setSharedFeedback(true);
      setCopied(false);
    }
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => {
      setCopied(false);
      setSharedFeedback(false);
      timerRef.current = null;
    }, 2400);
  }, []);

  const handleCopy = useCallback(
    async (e: MouseEvent<HTMLButtonElement>) => {
      e.stopPropagation();
      const targetUrl = getCurrentPublicDirectUrl(path);
      const ok = await copyDirectLinkToClipboard(targetUrl);
      if (ok) {
        triggerTimer('copied');
      }
    },
    [path, triggerTimer]
  );

  const handleShare = useCallback(
    async (e: MouseEvent<HTMLButtonElement>) => {
      e.stopPropagation();
      const targetUrl = getCurrentPublicDirectUrl(path);
      const outcome = await shareOrCopyPublicDirectLink(targetUrl, shareTitle);
      if (outcome === 'shared') {
        triggerTimer('shared');
      } else if (outcome === 'copied') {
        triggerTimer('copied');
      }
    },
    [path, shareTitle, triggerTimer]
  );

  const sizeClasses =
    size === 'xs'
      ? 'h-8 px-2.5 text-[11px] gap-1.5 rounded-lg'
      : 'h-9 px-3 text-xs gap-1.5 rounded-xl';

  const variantNeutralClasses =
    variant === 'light'
      ? 'border-slate-200/90 bg-white/95 text-slate-600 hover:text-[#162647] hover:border-[#162647]/35 hover:bg-slate-50 focus-visible:ring-[#162647]'
      : variant === 'warm'
        ? 'border-stone-300 bg-white text-stone-700 hover:text-stone-950 hover:border-stone-400 hover:bg-stone-50 focus-visible:ring-stone-700'
        : 'border-white/14 bg-white/[0.06] text-slate-200 hover:text-white hover:bg-white/12 hover:border-[#FBBF24]/55 focus-visible:ring-[#FBBF24]';

  const variantSuccessClasses =
    variant === 'light' || variant === 'warm'
      ? 'border-emerald-300 bg-emerald-50 text-emerald-800 focus-visible:ring-emerald-500'
      : 'border-emerald-400/55 bg-emerald-500/20 text-emerald-200 focus-visible:ring-emerald-400';

  const iconSizeClass = size === 'xs' ? 'h-3.5 w-3.5' : 'h-3.5 w-3.5';

  return (
    <div
      className={`inline-flex items-center gap-1.5 shrink-0 ${className}`}
      onClick={(e) => e.stopPropagation()}
    >
      <button
        type="button"
        data-testid={testId}
        onClick={handleCopy}
        aria-label={ariaLabel ?? `${label} (${shareTitle})`}
        title={copied ? 'Link kopiert!' : `Direktlink kopieren: ${shareTitle}`}
        className={`inline-flex items-center justify-center border font-bold transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 ${sizeClasses} ${
          copied ? variantSuccessClasses : variantNeutralClasses
        }`}
      >
        {copied ? (
          <Check
            className={`${iconSizeClass} shrink-0 ${
              variant === 'dark' ? 'text-emerald-300' : 'text-emerald-600'
            }`}
            aria-hidden="true"
          />
        ) : (
          <Link2
            className={`${iconSizeClass} shrink-0 ${
              variant === 'dark' ? 'text-[#FBBF24]' : 'text-slate-500'
            }`}
            aria-hidden="true"
          />
        )}
        <span
          aria-live="polite"
          className={hideLabelOnMobile && !copied ? 'hidden sm:inline' : 'inline'}
        >
          {copied ? 'Link kopiert!' : label}
        </span>
      </button>

      {supportsWebShare && (
        <button
          type="button"
          data-testid={testId ? `${testId}-share` : undefined}
          onClick={handleShare}
          aria-label={`Direktlink teilen (${shareTitle})`}
          title={`Teilen: ${shareTitle}`}
          className={`inline-flex items-center justify-center border font-bold transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 ${sizeClasses} ${
            sharedFeedback ? variantSuccessClasses : variantNeutralClasses
          }`}
        >
          {sharedFeedback ? (
            <Check
              className={`${iconSizeClass} shrink-0 ${
                variant === 'dark' ? 'text-emerald-300' : 'text-emerald-600'
              }`}
              aria-hidden="true"
            />
          ) : (
            <Share2
              className={`${iconSizeClass} shrink-0 ${
                variant === 'dark' ? 'text-[#FBBF24]' : 'text-slate-500'
              }`}
              aria-hidden="true"
            />
          )}
          <span className={hideLabelOnMobile ? 'hidden sm:inline' : 'inline'}>
            {sharedFeedback ? 'Geteilt!' : 'Teilen'}
          </span>
        </button>
      )}
    </div>
  );
}
