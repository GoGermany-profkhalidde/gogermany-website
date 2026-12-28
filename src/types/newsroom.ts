export type NewsroomCategoryId =
  | 'telc-pruefungen'
  | 'goethe-zertifikat'
  | 'oesd'
  | 'ausbildung-arbeit-visum'
  | 'alltag-gesellschaft'
  | 'deutsch-lernen';

export type NewsroomCategoryFilter = 'alle' | NewsroomCategoryId;

export type NewsroomLevel = 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';

export type NewsroomSourceBrand =
  | 'telc'
  | 'goethe-institut'
  | 'oesd'
  | 'dw'
  | 'tagesschau'
  | 'zdfheute'
  | 'make-it-in-germany'
  | 'gogermany';

export interface NewsroomVocabPair {
  de: string;
  ar: string;
}

export interface NewsroomArticle {
  id: string;
  titleDe: string;
  summaryDe: string;
  contextAr: string;
  category: NewsroomCategoryId;
  level: NewsroomLevel;
  publishedDate: string; // YYYY-MM-DD
  vocabulary: NewsroomVocabPair[];
  sourceBrand?: NewsroomSourceBrand;
  sourceName: string;
  sourceUrl: string;
  imageUrl?: string;
  published: boolean;
  isDefaultSeed?: boolean;
  createdByUid?: string;
}

export interface NewsroomArticleInput {
  titleDe: string;
  summaryDe: string;
  contextAr: string;
  category: NewsroomCategoryId;
  level: NewsroomLevel;
  publishedDate: string;
  vocabulary: NewsroomVocabPair[];
  sourceBrand?: NewsroomSourceBrand;
  sourceName: string;
  sourceUrl: string;
  imageUrl?: string;
  published?: boolean;
}
