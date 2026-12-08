import type {
  B2TelcSpezialLesen1Set,
  B2TelcSpezialLesen2Set,
  B2TelcSpezialLesen3Set,
  B2TelcSpezialSb1Set,
  B2TelcSpezialSb2Set,
} from './b2TelcSpezial';

export type B2TelcSpezial2SubPartKey =
  | 'lesen1'
  | 'lesen2'
  | 'lesen3'
  | 'sprachbausteine1'
  | 'sprachbausteine2';

export type B2TelcSpezial2SubPartSet =
  | B2TelcSpezialLesen1Set
  | B2TelcSpezialLesen2Set
  | B2TelcSpezialLesen3Set
  | B2TelcSpezialSb1Set
  | B2TelcSpezialSb2Set;

export interface B2TelcSpezial2SubPartMeta {
  key: B2TelcSpezial2SubPartKey;
  tabLabelDe: string;
  shortLabelDe: string;
  labelAr: string;
}

export interface B2TelcSpezial2Topic {
  id: string;
  topicNumber: number; // 1..71
  code: string; // '01'..'71'
  /** Exact original title from the PDF table of contents (e.g. '01 Batata') */
  title: string;
  /** Arabic subtitle/helper for bilingual orientation without renaming the German title */
  subtitleAr: string;
  /** PDF collection batch (1..6) */
  partBatch: 1 | 2 | 3 | 4 | 5 | 6;
  lesen1?: B2TelcSpezialLesen1Set;
  lesen2?: B2TelcSpezialLesen2Set;
  lesen3?: B2TelcSpezialLesen3Set;
  sprachbausteine1?: B2TelcSpezialSb1Set;
  sprachbausteine2?: B2TelcSpezialSb2Set;
}

export interface B2TelcSpezial2TopicSummary {
  totalTopics: number;
  totalSubParts: number;
  importedBatches: number[];
}
