export type TranslationTargetLang = 'ar' | 'fr' | 'en';

export interface SelectionTranslationResult {
  sourceText: string;
  targetLang: TranslationTargetLang;
  translation: string;
  wordType?: string;
  article?: string;
  baseForm?: string;
  grammarHint?: string;
  cached?: boolean;
}

export interface TranslationLangMeta {
  code: TranslationTargetLang;
  flag: string;
  label: string;
  shortLabel: string;
  dir: 'rtl' | 'ltr';
}

export const TRANSLATION_LANG_TABS: readonly TranslationLangMeta[] = [
  {
    code: 'ar',
    flag: '🇸🇦',
    label: 'العربية (Arabisch)',
    shortLabel: 'العربية',
    dir: 'rtl',
  },
  {
    code: 'fr',
    flag: '🇫🇷',
    label: 'Français (Französisch)',
    shortLabel: 'Français',
    dir: 'ltr',
  },
  {
    code: 'en',
    flag: '🇬🇧',
    label: 'English',
    shortLabel: 'English',
    dir: 'ltr',
  },
] as const;

export const MAX_TRANSLATABLE_CHARS = 420;

export function normalizeSelectedText(raw: string): string {
  return (raw || '')
    .replace(/[\u200B-\u200D\uFEFF]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, MAX_TRANSLATABLE_CHARS)
    .trim();
}

export function isTranslatableSelection(raw: string): boolean {
  const cleaned = normalizeSelectedText(raw);
  if (cleaned.length < 1 || cleaned.length > MAX_TRANSLATABLE_CHARS) {
    return false;
  }
  // Must contain at least one letter (Latin including German umlauts/ß)
  return /[A-Za-zÄÖÜäöüß]/.test(cleaned);
}

export function isSingleWordOrShortPhrase(text: string): boolean {
  const cleaned = normalizeSelectedText(text);
  if (!cleaned) return false;
  const words = cleaned.split(/\s+/).filter(Boolean);
  return words.length >= 1 && words.length <= 3;
}

export function shouldActivateSelectionTranslate(state: {
  userEnabled: boolean;
  examSimulationPaused: boolean;
}): boolean {
  return state.userEnabled && !state.examSimulationPaused;
}

export function buildTranslationCacheKey(
  text: string,
  targetLang: TranslationTargetLang
): string {
  return `${targetLang}::${normalizeSelectedText(text).toLowerCase()}`;
}

export interface SelectionRectLike {
  top: number;
  bottom: number;
  left: number;
  width: number;
}

export interface ViewportSize {
  width: number;
  height: number;
}

export interface PopoverSize {
  width: number;
  height: number;
}

export interface ComputedPopoverPosition {
  top: number;
  left: number;
  placement: 'above' | 'below';
}

export function computePopoverPosition(
  rect: SelectionRectLike,
  viewport: ViewportSize,
  popoverSize: PopoverSize
): ComputedPopoverPosition {
  const edgePadding = 12;
  const gap = 10;

  const effectiveWidth = Math.min(popoverSize.width, Math.max(240, viewport.width - edgePadding * 2));
  const anchorCenterX = rect.left + rect.width / 2;
  const rawLeft = anchorCenterX - effectiveWidth / 2;
  const maxLeft = Math.max(edgePadding, viewport.width - effectiveWidth - edgePadding);
  const left = Math.round(Math.min(Math.max(rawLeft, edgePadding), maxLeft));

  const spaceAbove = rect.top - edgePadding;
  const spaceBelow = viewport.height - rect.bottom - edgePadding;

  let placement: 'above' | 'below';
  let top: number;

  if (spaceBelow >= popoverSize.height + gap) {
    placement = 'below';
    top = rect.bottom + gap;
  } else if (spaceAbove >= popoverSize.height + gap) {
    placement = 'above';
    top = rect.top - popoverSize.height - gap;
  } else if (spaceBelow >= spaceAbove) {
    placement = 'below';
    top = Math.min(rect.bottom + gap, Math.max(edgePadding, viewport.height - popoverSize.height - edgePadding));
  } else {
    placement = 'above';
    top = Math.max(edgePadding, rect.top - popoverSize.height - gap);
  }

  return {
    top: Math.round(Math.max(edgePadding, top)),
    left,
    placement,
  };
}

export function getGermanArticleTone(article?: string): 'der' | 'die' | 'das' | 'plural' | null {
  const normalized = (article || '').trim().toLowerCase();
  if (!normalized) return null;
  if (normalized.includes('pl')) return 'plural';
  if (normalized === 'der') return 'der';
  if (normalized === 'die') return 'die';
  if (normalized === 'das') return 'das';
  return null;
}
