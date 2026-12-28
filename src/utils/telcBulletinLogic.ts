import type {
  TelcBulletin,
  TelcBulletinCategoryFilter,
  TelcBulletinCategoryId,
  TelcBulletinInput,
  TelcBulletinLevelTag,
  TelcBulletinStatus,
} from '../types/telcBulletins';

export interface TelcBulletinCategoryMeta {
  id: TelcBulletinCategoryFilter;
  labelDe: string;
  labelAr: string;
}

export const TELC_BULLETIN_CATEGORIES: readonly TelcBulletinCategoryMeta[] = [
  { id: 'alle', labelDe: 'Alle', labelAr: 'الكل' },
  {
    id: 'termine-fristen',
    labelDe: 'Termine & Fristen',
    labelAr: 'المواعيد والآجال',
  },
  {
    id: 'digital-aussenstellen',
    labelDe: 'Digital / Außenstellen',
    labelAr: 'رقمي / مراكز خارجية',
  },
  {
    id: 'b1-b2-pflege',
    labelDe: 'B1 / B2 / Pflege',
    labelAr: 'B1 / B2 / التمريض',
  },
  {
    id: 'marokko-check',
    labelDe: 'Marokko-Check',
    labelAr: 'تحديثات المغرب',
  },
] as const;

export const VALID_TELC_BULLETIN_CATEGORIES: readonly TelcBulletinCategoryId[] = [
  'termine-fristen',
  'digital-aussenstellen',
  'b1-b2-pflege',
  'marokko-check',
];

export const VALID_TELC_BULLETIN_STATUSES: readonly TelcBulletinStatus[] = [
  'entwurf',
  'bestaetigt',
  'hinweis',
];

export const VALID_TELC_BULLETIN_LEVEL_TAGS: readonly TelcBulletinLevelTag[] = [
  'A1',
  'A2',
  'B1',
  'B2',
  'B1 / B2',
  'B2 Pflege',
  'C1',
  'C2',
  'A1–C2',
];

export interface TelcBulletinStatusMeta {
  id: TelcBulletinStatus;
  labelDe: string;
  labelAr: string;
  isPubliclyVisible: boolean;
}

export const TELC_BULLETIN_STATUS_META: Record<
  TelcBulletinStatus,
  TelcBulletinStatusMeta
> = {
  bestaetigt: {
    id: 'bestaetigt',
    labelDe: 'Bestätigt',
    labelAr: 'مؤكَّد',
    isPubliclyVisible: true,
  },
  hinweis: {
    id: 'hinweis',
    labelDe: 'Hinweis',
    labelAr: 'تنبيه مهم',
    isPubliclyVisible: true,
  },
  entwurf: {
    id: 'entwurf',
    labelDe: 'Entwurf',
    labelAr: 'مسودة (غير منشور)',
    isPubliclyVisible: false,
  },
};

export const TELC_BULLETIN_FIELD_LIMITS = {
  titleDeMin: 4,
  titleDeMax: 180,
  standLabelMin: 4,
  standLabelMax: 32,
  sourceUrlMax: 400,
  sourceLabelMax: 100,
  summaryDeMin: 15,
  summaryDeMax: 1000,
  summaryArMin: 10,
  summaryArMax: 1000,
  marokkoNoteMax: 600,
} as const;

const ISO_DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

export function isTelcBulletinPubliclyVisible(
  bulletin: Pick<TelcBulletin, 'status'>
): boolean {
  return bulletin.status === 'bestaetigt' || bulletin.status === 'hinweis';
}

export function getTelcBulletinCategoryLabel(
  category: TelcBulletinCategoryId
): { de: string; ar: string } {
  const found = TELC_BULLETIN_CATEGORIES.find((c) => c.id === category);
  return found
    ? { de: found.labelDe, ar: found.labelAr }
    : { de: 'telc-Meldung', ar: 'مستجدات telc' };
}

export function isValidTelcHttpsUrl(url: string): boolean {
  const trimmed = (url ?? '').trim();
  if (!trimmed || trimmed.length > TELC_BULLETIN_FIELD_LIMITS.sourceUrlMax) {
    return false;
  }
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' && Boolean(parsed.hostname);
  } catch {
    return false;
  }
}

export function deriveSourceHostLabel(sourceUrl: string, fallback = 'telc.net'): string {
  try {
    const parsed = new URL(sourceUrl.trim());
    return parsed.hostname.replace(/^www\./i, '') || fallback;
  } catch {
    return fallback;
  }
}

export function sortTelcBulletinsDesc(
  bulletins: readonly TelcBulletin[]
): TelcBulletin[] {
  return [...bulletins].sort((a, b) => {
    const dateDiff = b.sortDate.localeCompare(a.sortDate);
    if (dateDiff !== 0) return dateDiff;
    return a.titleDe.localeCompare(b.titleDe, 'de');
  });
}

export function filterPublicTelcBulletins(
  bulletins: readonly TelcBulletin[],
  category: TelcBulletinCategoryFilter
): TelcBulletin[] {
  const released = bulletins.filter((item) => isTelcBulletinPubliclyVisible(item));
  const filtered =
    category === 'alle'
      ? released
      : released.filter((item) => item.category === category);
  return sortTelcBulletinsDesc(filtered);
}

export function mergeTelcBulletins(
  remoteBulletins: readonly TelcBulletin[],
  defaultBulletins: readonly TelcBulletin[]
): TelcBulletin[] {
  const byId = new Map<string, TelcBulletin>();
  for (const item of defaultBulletins) {
    byId.set(item.id, item);
  }
  for (const item of remoteBulletins) {
    byId.set(item.id, item);
  }
  return sortTelcBulletinsDesc(Array.from(byId.values()));
}

export function getLatestTelcStandLabel(
  bulletins: readonly TelcBulletin[],
  fallback = '12/2026'
): string {
  const sorted = sortTelcBulletinsDesc(
    bulletins.filter((item) => isTelcBulletinPubliclyVisible(item))
  );
  return sorted[0]?.standLabel || fallback;
}

export function sanitizeTelcBulletinInput(
  raw: TelcBulletinInput
): TelcBulletinInput {
  const fallbackDate = new Date().toISOString().slice(0, 10);
  const sortDateCandidate = (raw.sortDate ?? '').trim();
  const sourceUrl = (raw.sourceUrl ?? '')
    .trim()
    .slice(0, TELC_BULLETIN_FIELD_LIMITS.sourceUrlMax);
  const rawLabel = (raw.sourceLabel ?? '')
    .trim()
    .slice(0, TELC_BULLETIN_FIELD_LIMITS.sourceLabelMax);

  return {
    titleDe: (raw.titleDe ?? '')
      .trim()
      .slice(0, TELC_BULLETIN_FIELD_LIMITS.titleDeMax),
    standLabel: (raw.standLabel ?? '')
      .trim()
      .slice(0, TELC_BULLETIN_FIELD_LIMITS.standLabelMax),
    category: VALID_TELC_BULLETIN_CATEGORIES.includes(raw.category)
      ? raw.category
      : 'termine-fristen',
    levelTag: VALID_TELC_BULLETIN_LEVEL_TAGS.includes(raw.levelTag)
      ? raw.levelTag
      : 'B1 / B2',
    status: VALID_TELC_BULLETIN_STATUSES.includes(raw.status)
      ? raw.status
      : 'entwurf',
    sourceUrl,
    sourceLabel: rawLabel || deriveSourceHostLabel(sourceUrl, 'telc.net'),
    summaryDe: (raw.summaryDe ?? '')
      .trim()
      .slice(0, TELC_BULLETIN_FIELD_LIMITS.summaryDeMax),
    summaryAr: (raw.summaryAr ?? '')
      .trim()
      .slice(0, TELC_BULLETIN_FIELD_LIMITS.summaryArMax),
    marokkoNote: (raw.marokkoNote ?? '')
      .trim()
      .slice(0, TELC_BULLETIN_FIELD_LIMITS.marokkoNoteMax),
    sortDate: ISO_DATE_PATTERN.test(sortDateCandidate)
      ? sortDateCandidate
      : fallbackDate,
  };
}

export interface TelcBulletinValidationResult {
  valid: boolean;
  errors: string[];
}

export function validateTelcBulletinInput(
  raw: TelcBulletinInput
): TelcBulletinValidationResult {
  const clean = sanitizeTelcBulletinInput(raw);
  const errors: string[] = [];

  if (clean.titleDe.length < TELC_BULLETIN_FIELD_LIMITS.titleDeMin) {
    errors.push('Bitte einen Titel für die telc-Meldung (mind. 4 Zeichen) eingeben.');
  }
  if (clean.standLabel.length < TELC_BULLETIN_FIELD_LIMITS.standLabelMin) {
    errors.push('Bitte Stand/Datum angeben (z. B. 12/2026 oder 28.12.2026).');
  }
  if (clean.summaryDe.length < TELC_BULLETIN_FIELD_LIMITS.summaryDeMin) {
    errors.push('Bitte einen deutschen Kurztext (mind. 15 Zeichen) eingeben.');
  }
  if (clean.summaryAr.length < TELC_BULLETIN_FIELD_LIMITS.summaryArMin) {
    errors.push('Bitte einen arabischen / Darija Kurztext (mind. 10 Zeichen) eingeben.');
  }
  if (!isValidTelcHttpsUrl(clean.sourceUrl)) {
    errors.push('Bitte eine gültige HTTPS-Original-URL eingeben (z. B. https://www.telc.net/...).');
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}

export function buildTelcBulletinShareLinks(
  bulletin: Pick<TelcBulletin, 'id' | 'titleDe' | 'standLabel'>,
  newsroomBaseUrl: string
): {
  directUrl: string;
  whatsapp: string;
  telegram: string;
} {
  const cleanBase = newsroomBaseUrl.split('#')[0];
  const directUrl = `${cleanBase}#telc-${bulletin.id}`;
  const shareText = `telc-Meldung (${bulletin.standLabel}) – ${bulletin.titleDe} | GoGermany Newsroom: ${directUrl}`;
  return {
    directUrl,
    whatsapp: `https://wa.me/?text=${encodeURIComponent(shareText)}`,
    telegram: `https://t.me/share/url?url=${encodeURIComponent(directUrl)}&text=${encodeURIComponent(
      `telc-Meldung (${bulletin.standLabel}): ${bulletin.titleDe}`
    )}`,
  };
}
