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
  meaning: string;
  meaningExplanation: string;
  wordType?: string;
  article?: string;
  forms?: string;
  provider?: 'gemini' | 'assistant' | 'mymemory';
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

export const DEFAULT_CLOUD_RUN_API_BASE =
  'https://gogermany-deutsch-lernen-mit-prof-khalid-559258379333.europe-west2.run.app';

/**
 * Rejects deprecated gogermany.eu domains and static frontend origins (gogermany.club / www.gogermany.club)
 * so API calls never target non-existent /api routes on static hosting or the old domain.
 */
export function isDisallowedRemoteApiBase(url: string): boolean {
  const trimmed = (url || '').trim();
  if (!trimmed) return false;
  try {
    const host = new URL(trimmed).hostname.toLowerCase();
    return (
      host === 'gogermany.eu' ||
      host.endsWith('.gogermany.eu') ||
      host === 'gogermany.club' ||
      host === 'www.gogermany.club'
    );
  } catch {
    return /(?:^|\/\/)(?:[a-z0-9-]+\.)*gogermany\.eu(?:[:/]|$)/i.test(trimmed);
  }
}

/**
 * Resolves the API URL for Markieren & Verstehen:
 * - On integrated backend hosts (localhost, 127.0.0.1, *.run.app), hits the same origin directly.
 * - On static hosts (e.g. gogermany.club / GitHub Pages), uses VITE_API_BASE_URL if valid and not
 *   pointing to the legacy domain or static frontend, otherwise falls back to GoGermany's live Cloud Run backend.
 */
export function resolveSelectionTranslateApiUrl(
  path: string,
  baseOverride?: string,
  hostnameOverride?: string
): string {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;

  if (baseOverride === undefined) {
    const protocol = typeof window !== 'undefined' ? window.location.protocol : '';
    const isNative = protocol === 'capacitor:' || protocol === 'ionic:';
    const host = (
      hostnameOverride !== undefined
        ? hostnameOverride
        : typeof window !== 'undefined'
          ? window.location.hostname
          : ''
    ).toLowerCase();

    if (!isNative && (host === 'localhost' || host === '127.0.0.1' || host.endsWith('.run.app'))) {
      return normalizedPath;
    }
  }

  const rawEnvBase =
    baseOverride !== undefined
      ? baseOverride
      : (import.meta as ImportMeta & { env?: Record<string, string | undefined> }).env
          ?.VITE_API_BASE_URL || '';
  const sanitizedEnvBase = isDisallowedRemoteApiBase(rawEnvBase) ? '' : rawEnvBase;
  const cleanedBase = (sanitizedEnvBase || DEFAULT_CLOUD_RUN_API_BASE).trim().replace(/\/+$/, '');

  if (
    /^https:\/\/[^/\s]+/i.test(cleanedBase) ||
    /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/i.test(cleanedBase)
  ) {
    return `${cleanedBase}${normalizedPath}`;
  }

  return `${DEFAULT_CLOUD_RUN_API_BASE}${normalizedPath}`;
}

/**
 * Builds a strict JSON prompt for the Deutschland-Assistent endpoint fallback
 * in case /api/ai/translate-selection is not yet deployed on an external Cloud Run backend.
 */
export function buildAssistantTranslationPrompt(
  text: string,
  targetLang: TranslationTargetLang
): string {
  const cleaned = normalizeSelectedText(text);
  const langName = targetLang === 'ar' ? 'Arabisch (العربية الفصحى)' : 'Französisch (Français)';
  return [
    `Übersetze diesen deutschen Text präzise ins ${langName} und erkläre kurz Bedeutung & Grammatik (Artikel der/die/das, Plural oder Verbform).`,
    'Antworte AUSSCHLIESSLICH mit gültigem JSON ohne Markdown oder Zusatztext:',
    '{"translation":"...","meaning":"...","article":"der|die|das|","wordType":"Nomen|Verb|Adjektiv|Redewendung|Satz","forms":"..."}',
    `Text: "${cleaned}"`,
  ].join('\n');
}

/**
 * Extracts and validates a SelectionTranslationResult from raw JSON text
 * (tolerating markdown fences or surrounding prose).
 */
export function parseSelectionTranslationJson(
  rawText: string,
  sourceText: string,
  targetLang: TranslationTargetLang,
  provider: 'gemini' | 'assistant' = 'gemini'
): SelectionTranslationResult | null {
  const cleanedSource = normalizeSelectedText(sourceText);
  if (!cleanedSource || !rawText || typeof rawText !== 'string') {
    return null;
  }

  const stripped = rawText
    .trim()
    .replace(/^```(?:json)?\s*/i, '')
    .replace(/\s*```$/i, '')
    .trim();

  const candidates: string[] = [stripped];
  const firstBrace = stripped.indexOf('{');
  const lastBrace = stripped.lastIndexOf('}');
  if (firstBrace !== -1 && lastBrace > firstBrace) {
    candidates.push(stripped.slice(firstBrace, lastBrace + 1));
  }

  for (const candidate of candidates) {
    try {
      const parsed = JSON.parse(candidate) as Record<string, unknown>;
      if (!parsed || typeof parsed !== 'object') continue;
      const translation =
        typeof parsed.translation === 'string' ? parsed.translation.trim() : '';
      if (!translation) continue;

      const rawMeaning =
        typeof parsed.meaning === 'string' && parsed.meaning.trim()
          ? parsed.meaning.trim()
          : typeof parsed.meaningExplanation === 'string'
            ? parsed.meaningExplanation.trim()
            : '';

      const wordType =
        typeof parsed.wordType === 'string' ? parsed.wordType.trim() || undefined : undefined;
      const article =
        typeof parsed.article === 'string' ? parsed.article.trim() || undefined : undefined;
      const forms =
        typeof parsed.forms === 'string' ? parsed.forms.trim() || undefined : undefined;

      const meaning = rawMeaning || buildFallbackMeaningNote(cleanedSource, targetLang);

      return {
        sourceText: cleanedSource,
        targetLang,
        translation,
        meaning,
        meaningExplanation: meaning,
        wordType,
        article,
        forms,
        provider,
        cached: false,
      };
    } catch {
      // Try next candidate
    }
  }

  return null;
}

/**
 * Decodes common HTML entities occasionally returned by public translation APIs.
 */
export function decodeBasicHtmlEntities(input: string): string {
  return (input || '')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&#x27;|&apos;/gi, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&#(\d+);/g, (_m, dec) => {
      const code = Number.parseInt(dec, 10);
      return Number.isFinite(code) && code > 0 ? String.fromCodePoint(code) : '';
    })
    .replace(/&#x([0-9a-f]+);/gi, (_m, hex) => {
      const code = Number.parseInt(hex, 16);
      return Number.isFinite(code) && code > 0 ? String.fromCodePoint(code) : '';
    })
    .trim();
}

/**
 * Builds the direct browser MyMemory free translation API URL for DE -> AR / FR.
 */
export function buildMyMemoryUrl(text: string, targetLang: TranslationTargetLang): string {
  const cleaned = normalizeSelectedText(text).slice(0, 380);
  return `https://api.mymemory.translated.net/get?q=${encodeURIComponent(cleaned)}&langpair=de|${targetLang}`;
}

function isMyMemoryErrorBanner(text: string): boolean {
  const upper = text.trim().toUpperCase();
  return (
    !upper ||
    upper.includes('MYMEMORY WARNING') ||
    upper.includes('QUERY LENGTH LIMIT') ||
    upper.includes('INVALID LANGUAGE PAIR') ||
    upper.includes('PLEASE SELECT TWO DISTINCT LANGUAGES') ||
    upper.includes('NO QUERY SPECIFIED')
  );
}

/**
 * Generates a concise bilingual German learner note when using the direct MyMemory fallback.
 */
export function buildFallbackMeaningNote(
  sourceText: string,
  targetLang: TranslationTargetLang
): string {
  const cleaned = normalizeSelectedText(sourceText);
  const words = cleaned.split(/\s+/).filter(Boolean);
  const singleWord = words.length === 1 ? words[0].replace(/^[,.;:!?„“"()]+|[,.;:!?„“"()]+$/g, '') : '';

  if (singleWord && /^[A-ZÄÖÜ][a-zäöüß-]+$/.test(singleWord)) {
    return targetLang === 'ar'
      ? `اسم ألماني: \u2066${singleWord}\u2069 — انقر على 🔊 للاستماع إلى النطق الألماني الصحيح.`
      : `Nom allemand (Nomen : « ${singleWord} »). Cliquez sur 🔊 pour écouter la prononciation allemande.`;
  }

  if (singleWord && /^[a-zäöüß]+(en|ern|eln)$/.test(singleWord)) {
    return targetLang === 'ar'
      ? `فعل ألماني بصيغة المصدر: \u2066${singleWord}\u2069 — انقر على 🔊 للاستماع إلى النطق الألماني.`
      : `Verbe allemand à l’infinitif (Verb : « ${singleWord} »). Cliquez sur 🔊 pour écouter la prononciation.`;
  }

  if (isSingleWordOrShortPhrase(cleaned)) {
    return targetLang === 'ar'
      ? `ترجمة مباشرة للتعبير الألماني: \u2066${cleaned}\u2069 — يمكنك الاستماع للنطق عبر زر 🔊 أعلاه.`
      : `Traduction directe de l’expression allemande « ${cleaned} ». Écoutez la prononciation via 🔊 ci-dessus.`;
  }

  return targetLang === 'ar'
    ? 'ترجمة فورية مباشرة للجملة الألمانية. استخدم زر 🔊 أعلاه للاستماع إلى النطق الألماني الصحيح.'
    : 'Traduction directe de la phrase allemande. Utilisez le bouton 🔊 ci-dessus pour écouter la prononciation.';
}

function inferBasicGermanWordType(sourceText: string): string | undefined {
  const cleaned = normalizeSelectedText(sourceText);
  const words = cleaned.split(/\s+/).filter(Boolean);
  if (words.length === 1) {
    const token = words[0].replace(/^[,.;:!?„“"()]+|[,.;:!?„“"()]+$/g, '');
    if (/^[A-ZÄÖÜ][a-zäöüß-]+$/.test(token)) return 'Nomen';
    if (/^[a-zäöüß]+(en|ern|eln)$/.test(token)) return 'Verb';
    return 'Wort';
  }
  return isSingleWordOrShortPhrase(cleaned) ? 'Ausdruck' : 'Satz';
}

/**
 * Parses a MyMemory JSON response payload into a clean SelectionTranslationResult.
 */
export function parseMyMemoryResponse(
  payload: unknown,
  sourceText: string,
  targetLang: TranslationTargetLang
): SelectionTranslationResult | null {
  const cleanedSource = normalizeSelectedText(sourceText);
  if (!cleanedSource || !payload || typeof payload !== 'object') {
    return null;
  }

  const record = payload as {
    responseData?: { translatedText?: unknown };
    matches?: Array<{ translation?: unknown; quality?: unknown; match?: unknown }>;
  };

  let translated = '';
  const primaryRaw =
    typeof record.responseData?.translatedText === 'string'
      ? decodeBasicHtmlEntities(record.responseData.translatedText)
      : '';

  if (primaryRaw && !isMyMemoryErrorBanner(primaryRaw)) {
    translated = primaryRaw;
  } else if (Array.isArray(record.matches)) {
    for (const match of record.matches) {
      if (typeof match?.translation !== 'string') continue;
      const candidate = decodeBasicHtmlEntities(match.translation);
      if (candidate && !isMyMemoryErrorBanner(candidate)) {
        translated = candidate;
        break;
      }
    }
  }

  if (!translated) {
    return null;
  }

  const meaning = buildFallbackMeaningNote(cleanedSource, targetLang);

  return {
    sourceText: cleanedSource,
    targetLang,
    translation: translated,
    meaning,
    meaningExplanation: meaning,
    wordType: inferBasicGermanWordType(cleanedSource),
    provider: 'mymemory',
    cached: false,
  };
}

