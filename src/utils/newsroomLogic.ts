import type {
  NewsroomArticle,
  NewsroomArticleInput,
  NewsroomCategoryFilter,
  NewsroomCategoryId,
  NewsroomLevel,
  NewsroomVocabPair,
} from '../types/newsroom';

export interface NewsroomCategoryMeta {
  id: NewsroomCategoryFilter;
  labelDe: string;
  shortLabelDe: string;
  labelAr: string;
}

export const NEWSROOM_CATEGORIES: readonly NewsroomCategoryMeta[] = [
  {
    id: 'alle',
    labelDe: 'Alle',
    shortLabelDe: 'Alle',
    labelAr: 'الكل',
  },
  {
    id: 'ausbildung-arbeit-visum',
    labelDe: 'Ausbildung, Arbeit & Visum',
    shortLabelDe: 'Ausbildung & Visum',
    labelAr: 'التكوين، العمل والتأشيرة',
  },
  {
    id: 'alltag-gesellschaft',
    labelDe: 'Alltag & Gesellschaft',
    shortLabelDe: 'Alltag & Gesellschaft',
    labelAr: 'الحياة اليومية والمجتمع',
  },
  {
    id: 'deutsch-lernen',
    labelDe: 'Deutsch lernen (Nachrichten einfach erklärt)',
    shortLabelDe: 'Deutsch lernen',
    labelAr: 'تعلّم الألمانية (أخبار مبسطة)',
  },
] as const;

export const VALID_NEWSROOM_CATEGORY_IDS: readonly NewsroomCategoryId[] = [
  'ausbildung-arbeit-visum',
  'alltag-gesellschaft',
  'deutsch-lernen',
];

export const VALID_NEWSROOM_LEVELS: readonly NewsroomLevel[] = [
  'A1',
  'A2',
  'B1',
  'B2',
  'C1',
];

export const NEWSROOM_FIELD_LIMITS = {
  titleDeMin: 4,
  titleDeMax: 180,
  summaryDeMin: 20,
  summaryDeMax: 1200,
  contextArMin: 10,
  contextArMax: 900,
  sourceNameMin: 2,
  sourceNameMax: 100,
  sourceUrlMax: 400,
  vocabMin: 3,
  vocabMax: 5,
  vocabTermMax: 120,
} as const;

const ISO_DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

export function getNewsroomCategoryLabel(category: NewsroomCategoryId): {
  de: string;
  ar: string;
} {
  const found = NEWSROOM_CATEGORIES.find((c) => c.id === category);
  if (found) {
    return { de: found.labelDe, ar: found.labelAr };
  }
  return { de: 'Aktuelles', ar: 'أخبار ألمانيا' };
}

export function isValidHttpsUrl(url: string): boolean {
  const trimmed = url.trim();
  if (!trimmed || trimmed.length > NEWSROOM_FIELD_LIMITS.sourceUrlMax) {
    return false;
  }
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' && Boolean(parsed.hostname);
  } catch {
    return false;
  }
}

export function formatGermanNewsDate(isoDate: string): string {
  if (!ISO_DATE_PATTERN.test(isoDate)) return isoDate;
  const [year, month, day] = isoDate.split('-');
  return `${day}.${month}.${year}`;
}

export function sortNewsroomArticlesDesc(
  articles: readonly NewsroomArticle[]
): NewsroomArticle[] {
  return [...articles].sort((a, b) => {
    const dateDiff = b.publishedDate.localeCompare(a.publishedDate);
    if (dateDiff !== 0) return dateDiff;
    return a.titleDe.localeCompare(b.titleDe, 'de');
  });
}

export function filterNewsroomArticles(
  articles: readonly NewsroomArticle[],
  category: NewsroomCategoryFilter
): NewsroomArticle[] {
  const visible = articles.filter((item) => item.published);
  const filtered =
    category === 'alle'
      ? visible
      : visible.filter((item) => item.category === category);
  return sortNewsroomArticlesDesc(filtered);
}

/**
 * Merges Firestore custom articles with curated default articles.
 * Firestore entries take precedence by ID; defaults remain visible so the
 * Newsroom is always rich and populated even before new custom items are added.
 */
export function mergeNewsroomArticles(
  remoteArticles: readonly NewsroomArticle[],
  defaultArticles: readonly NewsroomArticle[]
): NewsroomArticle[] {
  const byId = new Map<string, NewsroomArticle>();
  for (const item of defaultArticles) {
    byId.set(item.id, item);
  }
  for (const item of remoteArticles) {
    byId.set(item.id, item);
  }
  return sortNewsroomArticlesDesc(Array.from(byId.values()));
}

export function sanitizeNewsroomArticleInput(
  raw: NewsroomArticleInput
): NewsroomArticleInput {
  const cleanVocab: NewsroomVocabPair[] = (raw.vocabulary || [])
    .map((pair) => ({
      de: (pair.de ?? '').trim().slice(0, NEWSROOM_FIELD_LIMITS.vocabTermMax),
      ar: (pair.ar ?? '').trim().slice(0, NEWSROOM_FIELD_LIMITS.vocabTermMax),
    }))
    .filter((pair) => pair.de.length > 0 && pair.ar.length > 0)
    .slice(0, NEWSROOM_FIELD_LIMITS.vocabMax);

  const fallbackDate = new Date().toISOString().slice(0, 10);
  const dateStr = (raw.publishedDate ?? '').trim();

  return {
    titleDe: (raw.titleDe ?? '').trim().slice(0, NEWSROOM_FIELD_LIMITS.titleDeMax),
    summaryDe: (raw.summaryDe ?? '').trim().slice(0, NEWSROOM_FIELD_LIMITS.summaryDeMax),
    contextAr: (raw.contextAr ?? '').trim().slice(0, NEWSROOM_FIELD_LIMITS.contextArMax),
    category: VALID_NEWSROOM_CATEGORY_IDS.includes(raw.category)
      ? raw.category
      : 'ausbildung-arbeit-visum',
    level: VALID_NEWSROOM_LEVELS.includes(raw.level) ? raw.level : 'B1',
    publishedDate: ISO_DATE_PATTERN.test(dateStr) ? dateStr : fallbackDate,
    vocabulary: cleanVocab,
    sourceName: (raw.sourceName ?? '').trim().slice(0, NEWSROOM_FIELD_LIMITS.sourceNameMax),
    sourceUrl: (raw.sourceUrl ?? '').trim().slice(0, NEWSROOM_FIELD_LIMITS.sourceUrlMax),
    published: raw.published !== false,
  };
}

export interface NewsroomValidationResult {
  valid: boolean;
  errors: string[];
}

export function validateNewsroomArticleInput(
  raw: NewsroomArticleInput
): NewsroomValidationResult {
  const clean = sanitizeNewsroomArticleInput(raw);
  const errors: string[] = [];

  if (clean.titleDe.length < NEWSROOM_FIELD_LIMITS.titleDeMin) {
    errors.push('Bitte eine deutsche Überschrift (mind. 4 Zeichen) eingeben.');
  }
  if (clean.summaryDe.length < NEWSROOM_FIELD_LIMITS.summaryDeMin) {
    errors.push('Bitte eine prägnante deutsche Zusammenfassung (mind. 20 Zeichen) eingeben.');
  }
  if (clean.contextAr.length < NEWSROOM_FIELD_LIMITS.contextArMin) {
    errors.push('Bitte eine kurze arabische Einordnung (mind. 10 Zeichen) eingeben.');
  }
  if (clean.vocabulary.length < NEWSROOM_FIELD_LIMITS.vocabMin) {
    errors.push('Bitte mindestens 3 Vokabelpaare (Deutsch – Arabisch) eintragen.');
  }
  if (clean.sourceName.length < NEWSROOM_FIELD_LIMITS.sourceNameMin) {
    errors.push('Bitte einen Quellennamen angeben (z. B. tagesschau.de oder dw.com).');
  }
  if (!isValidHttpsUrl(clean.sourceUrl)) {
    errors.push('Bitte einen gültigen HTTPS-Quellenlink eingeben (https://...).');
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}

export function buildNewsroomShareLinks(directUrl: string): {
  whatsapp: string;
  telegram: string;
} {
  const text = `GoGermany Newsroom – Aktuelles aus Deutschland (DE/AR + Vokabeln): ${directUrl}`;
  return {
    whatsapp: `https://wa.me/?text=${encodeURIComponent(text)}`,
    telegram: `https://t.me/share/url?url=${encodeURIComponent(directUrl)}&text=${encodeURIComponent(
      'GoGermany Newsroom – Aktuelles aus Deutschland (Deutsch & Arabisch)'
    )}`,
  };
}
