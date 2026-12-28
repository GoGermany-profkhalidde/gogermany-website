export type TelcBulletinCategoryId =
  | 'termine-fristen'
  | 'digital-aussenstellen'
  | 'b1-b2-pflege'
  | 'marokko-check';

export type TelcBulletinCategoryFilter = 'alle' | TelcBulletinCategoryId;

export type TelcBulletinStatus = 'entwurf' | 'bestaetigt' | 'hinweis';

export type TelcBulletinLevelTag =
  | 'A1'
  | 'A2'
  | 'B1'
  | 'B2'
  | 'B1 / B2'
  | 'B2 Pflege'
  | 'C1'
  | 'C2'
  | 'A1–C2';

export interface TelcBulletin {
  id: string;
  titleDe: string;
  standLabel: string; // e.g. "12/2026" or "28.12.2026"
  category: TelcBulletinCategoryId;
  levelTag: TelcBulletinLevelTag;
  status: TelcBulletinStatus;
  sourceUrl: string;
  sourceLabel?: string;
  summaryDe: string;
  summaryAr: string;
  marokkoNote?: string;
  sortDate: string; // YYYY-MM-DD for stable newest-first ordering
  isDefaultSeed?: boolean;
  createdByUid?: string;
}

export interface TelcBulletinInput {
  titleDe: string;
  standLabel: string;
  category: TelcBulletinCategoryId;
  levelTag: TelcBulletinLevelTag;
  status: TelcBulletinStatus;
  sourceUrl: string;
  sourceLabel?: string;
  summaryDe: string;
  summaryAr: string;
  marokkoNote?: string;
  sortDate?: string;
}
