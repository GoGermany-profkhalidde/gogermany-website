export type TranslationTargetLang = 'ar' | 'fr';

export interface TranslationLangTab {
  code: TranslationTargetLang;
  flag: string;
  label: string;
  dir: 'rtl' | 'ltr';
}

export const TRANSLATION_LANG_TABS: readonly TranslationLangTab[] = [
  { code: 'ar', flag: '🇸🇦', label: 'العربية', dir: 'rtl' },
  { code: 'fr', flag: '🇫🇷', label: 'Français', dir: 'ltr' },
] as const;

export interface SelectionTranslationResult {
  sourceText: string;
  targetLang: TranslationTargetLang;
  translation: string;
  meaningExplanation: string;
  wordType?: string;
  article?: string;
  forms?: string;
  cached?: boolean;
}

export interface SelectionRectLike {
  top: number;
  bottom: number;
  left: number;
  width: number;
}

export interface ViewportSizeLike {
  width: number;
  height: number;
}

export interface PopoverSizeLike {
  width: number;
  height: number;
}

export interface ComputedPopoverPosition {
  top: number;
  left: number;
  placement: 'above' | 'below';
}

const MAX_SELECTED_CHARS = 380;

/**
 * Normalizes highlighted text: strips zero-width control chars, collapses whitespace,
 * trims surrounding punctuation quotes if redundant, and caps length for fast translation.
 */
export function normalizeSelectedText(raw: string): string {
  const cleaned = (raw || '')
    .replace(/[\u200B-\u200D\uFEFF]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
  if (!cleaned) return '';
  if (cleaned.length > MAX_SELECTED_CHARS) {
    return cleaned.slice(0, MAX_SELECTED_CHARS).trim();
  }
  return cleaned;
}

/**
 * Returns true if the highlighted string contains translatable letters (not purely numbers/symbols).
 */
export function isTranslatableSelection(raw: string): boolean {
  const cleaned = normalizeSelectedText(raw);
  if (cleaned.length < 2) return false;
  // Require at least 2 Latin/German letters so Arabic UI labels or pure numbers do not trigger popup
  const latinMatches = cleaned.match(/[A-Za-zÄÖÜäöüß]/g);
  return Boolean(latinMatches && latinMatches.length >= 2);
}

/**
 * Detects whether the selection is a single word or short phrase (1-3 words)
 * where article, plural, or verb forms are especially helpful.
 */
export function isSingleWordOrShortPhrase(text: string): boolean {
  const cleaned = normalizeSelectedText(text);
  if (!cleaned) return false;
  const words = cleaned.split(/\s+/).filter(Boolean);
  return words.length >= 1 && words.length <= 3 && !/[.!?]/.test(cleaned);
}

/**
 * Selection translation is active whenever no real timed exam simulation lock is active.
 */
export function shouldActivateSelectionTranslate(state: {
  examSimulationPaused: boolean;
}): boolean {
  return !state.examSimulationPaused;
}

/**
 * Builds a deterministic lowercase cache key for (text, targetLang).
 */
export function buildTranslationCacheKey(
  text: string,
  targetLang: TranslationTargetLang
): string {
  return `${targetLang}::${normalizeSelectedText(text).toLowerCase()}`;
}

/**
 * Computes a viewport-clamped fixed position directly below or above the highlighted text.
 */
export function computePopoverPosition(
  anchor: SelectionRectLike,
  viewport: ViewportSizeLike,
  popover: PopoverSizeLike
): ComputedPopoverPosition {
  const margin = 12;
  const gap = 10;
  const effectiveWidth = Math.min(popover.width, Math.max(240, viewport.width - margin * 2));
  const effectiveHeight = Math.min(popover.height, Math.max(180, viewport.height - margin * 2));

  const anchorCenterX = anchor.left + anchor.width / 2;
  let left = Math.round(anchorCenterX - effectiveWidth / 2);
  const maxLeft = Math.max(margin, viewport.width - effectiveWidth - margin);
  left = Math.max(margin, Math.min(left, maxLeft));

  const spaceBelow = viewport.height - anchor.bottom - margin;
  const spaceAbove = anchor.top - margin;

  let placement: 'above' | 'below' = 'below';
  let top = Math.round(anchor.bottom + gap);

  if (spaceBelow < effectiveHeight + gap && spaceAbove > spaceBelow) {
    placement = 'above';
    top = Math.round(anchor.top - effectiveHeight - gap);
  }

  const maxTop = Math.max(margin, viewport.height - effectiveHeight - margin);
  top = Math.max(margin, Math.min(top, maxTop));

  return { top, left, placement };
}

export type GermanArticleTone = 'der' | 'die' | 'das' | 'plural' | 'neutral';

export function getGermanArticleTone(article?: string): GermanArticleTone {
  const normalized = (article || '').trim().toLowerCase();
  if (!normalized) return 'neutral';
  if (normalized.includes('pl')) return 'plural';
  if (normalized === 'der') return 'der';
  if (normalized === 'die') return 'die';
  if (normalized === 'das') return 'das';
  return 'neutral';
}
