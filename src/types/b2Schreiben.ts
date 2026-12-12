export type B2SchreibenGroup = 'hauptthemen' | 'zusatzthemen';

export type B2SchreibenCategoryId =
  | 'freizeit-events'
  | 'technik-online'
  | 'reisen-hotel'
  | 'wohnen-umzug'
  | 'kurse-bildung'
  | 'service-versicherung'
  | 'essen-gesundheit';

export interface B2SchreibenGuidePoint {
  number: number;
  textDe: string;
  textAr: string;
  labelAr: string;
  sampleIdeaDe: string;
}

export interface B2SchreibenModelLetter {
  betreff: string;
  anrede: string;
  bodyParagraphs: string[];
  grussformel: string;
  signature: string;
}

export interface B2SchreibenTopic {
  id: string;
  code: string;
  topicNumber: number;
  pdfPage: number;
  group: B2SchreibenGroup;
  categoryId: B2SchreibenCategoryId;
  categoryTagDe: string;
  categoryTagAr: string;
  title: string;
  isFreeForGuests: boolean;
  offerTitle: string;
  offerLinesDe: string[];
  situationPromptDe: string;
  situationAr: string;
  aufgabeAr: string;
  guidePoints: B2SchreibenGuidePoint[];
  tippAr: string;
  satzbausteinLabelAr: string;
  satzbausteinDe: string;
  modelLetter: B2SchreibenModelLetter;
}

export interface B2SchreibenSatzbaustein {
  id: string;
  questionDe: string;
  labelAr: string;
  templateDe: string;
}

export type B2SchreibenWordStatus = 'empty' | 'too-short' | 'optimal' | 'over-limit';

export interface B2SchreibenCriterionResult {
  id:
    | 'aufgabenbewaeltigung'
    | 'kommunikative_gestaltung'
    | 'korrektheit'
    | 'wortschatz';
  labelDe: string;
  labelAr: string;
  grade: 'A' | 'B' | 'C' | 'D';
  score: number;
  maxScore: number;
  commentDe: string;
  commentAr: string;
}

export interface B2SchreibenCorrectionItem {
  original: string;
  corrected: string;
  category: string;
  explanationDe: string;
  explanationAr: string;
}

export interface B2SchreibenAiEvaluation {
  id: string;
  topicId: string;
  submittedAt: string;
  wordCount: number;
  targetMinWords: number;
  targetMaxWords: number;
  totalScore: number;
  maxScore: number;
  percentage: number;
  passed: boolean;
  levelBandDe: string;
  levelBandAr: string;
  formalCheck: {
    hasBetreff: boolean;
    hasAnrede: boolean;
    hasGrussformel: boolean;
    wordCountInRange: boolean;
  };
  criteria: B2SchreibenCriterionResult[];
  corrections: B2SchreibenCorrectionItem[];
  tipsDe: string[];
  tipsAr: string[];
  summaryDe: string;
  summaryAr: string;
  improvedVersionDe: string;
}

export interface B2SchreibenProgressMap {
  drafts: Record<string, string>;
  completedIds: string[];
  lastTopicId?: string;
}
