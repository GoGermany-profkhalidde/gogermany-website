import type {
  NewsroomArticle,
  NewsroomArticleInput,
  NewsroomCategoryFilter,
  NewsroomCategoryId,
  NewsroomLevel,
  NewsroomSourceBrand,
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
    id: 'telc-pruefungen',
    labelDe: 'telc Prüfungen',
    shortLabelDe: 'telc Prüfungen',
    labelAr: 'امتحانات telc',
  },
  {
    id: 'goethe-zertifikat',
    labelDe: 'Goethe-Zertifikat',
    shortLabelDe: 'Goethe-Zertifikat',
    labelAr: 'شهادة غوته (Goethe)',
  },
  {
    id: 'oesd',
    labelDe: 'ÖSD',
    shortLabelDe: 'ÖSD',
    labelAr: 'امتحانات ÖSD',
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
  'telc-pruefungen',
  'goethe-zertifikat',
  'oesd',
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
  'C2',
];

export interface NewsroomSourceBrandMeta {
  id: NewsroomSourceBrand;
  label: string;
  shortLabel: string;
  monogram: string;
  defaultSourceName: string;
  defaultSourceUrl: string;
  isOfficialExamProvider?: boolean;
}

export const NEWSROOM_SOURCE_BRANDS: readonly NewsroomSourceBrandMeta[] = [
  {
    id: 'telc',
    label: 'telc (telc.net)',
    shortLabel: 'telc',
    monogram: 'telc',
    defaultSourceName: 'telc.net',
    defaultSourceUrl: 'https://www.telc.net/',
    isOfficialExamProvider: true,
  },
  {
    id: 'goethe-institut',
    label: 'Goethe-Institut (goethe.de)',
    shortLabel: 'Goethe-Institut',
    monogram: 'GI',
    defaultSourceName: 'goethe.de',
    defaultSourceUrl: 'https://www.goethe.de/de/spr/prf.html',
    isOfficialExamProvider: true,
  },
  {
    id: 'oesd',
    label: 'ÖSD (osd.at)',
    shortLabel: 'ÖSD',
    monogram: 'ÖSD',
    defaultSourceName: 'osd.at',
    defaultSourceUrl: 'https://www.osd.at/',
    isOfficialExamProvider: true,
  },
  {
    id: 'dw',
    label: 'DW (Deutsche Welle)',
    shortLabel: 'DW',
    monogram: 'DW',
    defaultSourceName: 'dw.com',
    defaultSourceUrl: 'https://learngerman.dw.com/de/',
  },
  {
    id: 'tagesschau',
    label: 'tagesschau',
    shortLabel: 'tagesschau',
    monogram: 'ts',
    defaultSourceName: 'tagesschau.de',
    defaultSourceUrl: 'https://www.tagesschau.de/',
  },
  {
    id: 'zdfheute',
    label: 'ZDFheute',
    shortLabel: 'ZDFheute',
    monogram: 'ZDF',
    defaultSourceName: 'zdf.de/nachrichten',
    defaultSourceUrl: 'https://www.zdf.de/nachrichten',
  },
  {
    id: 'make-it-in-germany',
    label: 'Make it in Germany',
    shortLabel: 'Make it in Germany',
    monogram: 'DE',
    defaultSourceName: 'make-it-in-germany.com',
    defaultSourceUrl: 'https://www.make-it-in-germany.com/de/',
  },
  {
    id: 'gogermany',
    label: 'GoGermany (Eigene Meldung)',
    shortLabel: 'GoGermany',
    monogram: 'GG',
    defaultSourceName: 'gogermany.club',
    defaultSourceUrl: 'https://www.gogermany.club/newsroom',
  },
] as const;

export const VALID_NEWSROOM_SOURCE_BRANDS: readonly NewsroomSourceBrand[] = [
  'telc',
  'goethe-institut',
  'oesd',
  'dw',
  'tagesschau',
  'zdfheute',
  'make-it-in-germany',
  'gogermany',
];

export const NEWSROOM_DEFAULT_IMAGE_PATHS = {
  telcExam: '/src/assets/images/newsroom_telc_exam_1798463382339.jpg',
  goetheExam: '/src/assets/images/newsroom_goethe_exam_1798463383063.jpg',
  oesdExam: '/src/assets/images/newsroom_oesd_exam_1798463385281.jpg',
  officeVisa: '/src/assets/images/newsroom_office_visa_1798392849907.jpg',
  ausbildungCraft: '/src/assets/images/newsroom_ausbildung_craft_1798392851590.jpg',
  trainCommute: '/src/assets/images/newsroom_train_commute_1798392851630.jpg',
  cityhallDigital: '/src/assets/images/newsroom_cityhall_digital_1798392851613.jpg',
  audioLearning: '/src/assets/images/newsroom_audio_learning_1798392851547.jpg',
  universityStudy: '/src/assets/images/newsroom_university_study_1798392853359.jpg',
} as const;

export function getDefaultNewsroomImageForCategory(
  category: NewsroomCategoryId
): string {
  switch (category) {
    case 'telc-pruefungen':
      return NEWSROOM_DEFAULT_IMAGE_PATHS.telcExam;
    case 'goethe-zertifikat':
      return NEWSROOM_DEFAULT_IMAGE_PATHS.goetheExam;
    case 'oesd':
      return NEWSROOM_DEFAULT_IMAGE_PATHS.oesdExam;
    case 'ausbildung-arbeit-visum':
      return NEWSROOM_DEFAULT_IMAGE_PATHS.ausbildungCraft;
    case 'alltag-gesellschaft':
      return NEWSROOM_DEFAULT_IMAGE_PATHS.trainCommute;
    case 'deutsch-lernen':
      return NEWSROOM_DEFAULT_IMAGE_PATHS.universityStudy;
    default:
      return NEWSROOM_DEFAULT_IMAGE_PATHS.officeVisa;
  }
}

export function isExamCategory(category: NewsroomCategoryId): boolean {
  return (
    category === 'telc-pruefungen' ||
    category === 'goethe-zertifikat' ||
    category === 'oesd'
  );
}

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
  imageUrlMax: 500,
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

export function getNewsroomSourceBrandMeta(
  brand: NewsroomSourceBrand
): NewsroomSourceBrandMeta {
  return (
    NEWSROOM_SOURCE_BRANDS.find((b) => b.id === brand) ??
    NEWSROOM_SOURCE_BRANDS[NEWSROOM_SOURCE_BRANDS.length - 1]
  );
}

/**
 * Resolves the broadcaster/exam-provider source brand for an article.
 * Uses explicit `sourceBrand` when valid, otherwise infers cleanly from `sourceUrl` or `sourceName`.
 */
export function resolveNewsroomSourceBrand(
  sourceBrand?: NewsroomSourceBrand | string,
  sourceName = '',
  sourceUrl = ''
): NewsroomSourceBrand {
  if (
    sourceBrand &&
    VALID_NEWSROOM_SOURCE_BRANDS.includes(sourceBrand as NewsroomSourceBrand)
  ) {
    return sourceBrand as NewsroomSourceBrand;
  }
  const haystack = `${sourceName} ${sourceUrl}`.toLowerCase();
  if (haystack.includes('telc.net') || /\btelc\b/.test(haystack)) {
    return 'telc';
  }
  if (haystack.includes('goethe.de') || haystack.includes('goethe-institut')) {
    return 'goethe-institut';
  }
  if (haystack.includes('osd.at') || haystack.includes('ösd') || /\boesd\b/.test(haystack)) {
    return 'oesd';
  }
  if (haystack.includes('dw.com') || haystack.includes('deutsche welle')) {
    return 'dw';
  }
  if (haystack.includes('tagesschau')) {
    return 'tagesschau';
  }
  if (haystack.includes('zdf.de') || haystack.includes('zdfheute')) {
    return 'zdfheute';
  }
  if (haystack.includes('make-it-in-germany')) {
    return 'make-it-in-germany';
  }
  return 'gogermany';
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

/**
 * Validates an optional Newsroom image URL:
 * empty string is valid (falls back to category editorial photo),
 * otherwise accepts HTTPS URLs or bundled local `/src/assets/` / `/assets/` paths.
 */
export function isValidNewsroomImageUrl(url?: string): boolean {
  const trimmed = (url ?? '').trim();
  if (!trimmed) return true;
  if (trimmed.length > NEWSROOM_FIELD_LIMITS.imageUrlMax) return false;
  if (
    (trimmed.startsWith('/src/assets/') || trimmed.startsWith('/assets/')) &&
    !trimmed.includes('..') &&
    !/\s/.test(trimmed)
  ) {
    return true;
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
  const sourceName = (raw.sourceName ?? '')
    .trim()
    .slice(0, NEWSROOM_FIELD_LIMITS.sourceNameMax);
  const sourceUrl = (raw.sourceUrl ?? '')
    .trim()
    .slice(0, NEWSROOM_FIELD_LIMITS.sourceUrlMax);
  const imageUrl = (raw.imageUrl ?? '')
    .trim()
    .slice(0, NEWSROOM_FIELD_LIMITS.imageUrlMax);
  const sourceBrand = resolveNewsroomSourceBrand(
    raw.sourceBrand,
    sourceName,
    sourceUrl
  );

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
    sourceBrand,
    sourceName,
    sourceUrl,
    imageUrl,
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
  if (!isValidNewsroomImageUrl(clean.imageUrl)) {
    errors.push('Die optionale Bild-URL muss mit https:// beginnen (oder leer bleiben).');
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
