export type B2TelcSpezialPartId =
  | 'lesen-1'
  | 'lesen-2'
  | 'lesen-3'
  | 'sprachbausteine-1'
  | 'sprachbausteine-2'
  | 'hoeren';

export type B2TelcSpezialHeadingKey =
  | 'a'
  | 'b'
  | 'c'
  | 'd'
  | 'e'
  | 'f'
  | 'g'
  | 'h'
  | 'i'
  | 'j';

export type B2TelcSpezialMcKey = 'a' | 'b' | 'c';

export type B2TelcSpezialLesen3Key =
  | 'a'
  | 'b'
  | 'c'
  | 'd'
  | 'e'
  | 'f'
  | 'g'
  | 'h'
  | 'i'
  | 'j'
  | 'k'
  | 'l'
  | 'x';

export type B2TelcSpezialSb2WordKey =
  | 'a'
  | 'b'
  | 'c'
  | 'd'
  | 'e'
  | 'f'
  | 'g'
  | 'h'
  | 'i'
  | 'j'
  | 'k'
  | 'l'
  | 'm'
  | 'n'
  | 'o';

export type B2TelcSpezialHoerenSubpart = 1 | 2 | 3;

export interface B2TelcSpezialBaseSet {
  id: string;
  part: B2TelcSpezialPartId;
  setNumber: number;
  collectionLabel: string;
  titleDe: string;
  titleAr: string;
  themeTag: string;
  durationMinutes: number;
  maxPoints: number;
}

export interface B2TelcSpezialLesen1TextItem {
  id: number; // 1..5
  paragraphs: string[];
  solution: B2TelcSpezialHeadingKey;
  evidenceQuote?: string;
  explanationDe: string;
  explanationAr: string;
}

export interface B2TelcSpezialLesen1Set extends B2TelcSpezialBaseSet {
  part: 'lesen-1';
  instructionDe: string;
  instructionAr: string;
  headings: Record<B2TelcSpezialHeadingKey, string>;
  texts: B2TelcSpezialLesen1TextItem[];
}

export interface B2TelcSpezialLesen2Question {
  number: number; // 6..10
  question: string;
  options: Record<B2TelcSpezialMcKey, string>;
  solution: B2TelcSpezialMcKey;
  evidenceParagraph: number; // 1-based paragraph index
  evidenceQuote?: string;
  explanationDe: string;
  explanationAr: string;
}

export interface B2TelcSpezialLesen2Set extends B2TelcSpezialBaseSet {
  part: 'lesen-2';
  instructionDe: string;
  instructionAr: string;
  articleTitle: string;
  articleSubtitle: string;
  paragraphs: string[];
  questions: B2TelcSpezialLesen2Question[];
}

export interface B2TelcSpezialLesen3Notice {
  key: Exclude<B2TelcSpezialLesen3Key, 'x'>;
  title: string;
  text: string;
}

export interface B2TelcSpezialLesen3Situation {
  number: number; // 11..20
  situation: string;
  solution: B2TelcSpezialLesen3Key;
  evidenceQuote?: string;
  explanationDe: string;
  explanationAr: string;
}

export interface B2TelcSpezialLesen3Set extends B2TelcSpezialBaseSet {
  part: 'lesen-3';
  instructionDe: string;
  instructionAr: string;
  notices: B2TelcSpezialLesen3Notice[];
  situations: B2TelcSpezialLesen3Situation[];
}

export interface B2TelcSpezialSb1Gap {
  gapNumber: number; // 21..30
  options: Record<B2TelcSpezialMcKey, string>;
  solution: B2TelcSpezialMcKey;
  evidenceQuote?: string;
  explanationDe: string;
  explanationAr: string;
}

export interface B2TelcSpezialSb1Set extends B2TelcSpezialBaseSet {
  part: 'sprachbausteine-1';
  instructionDe: string;
  instructionAr: string;
  textTitle: string;
  paragraphs: string[]; // contains [21], [22], ... markers
  gaps: B2TelcSpezialSb1Gap[];
}

export interface B2TelcSpezialSb2Gap {
  gapNumber: number; // 31..40
  solution: B2TelcSpezialSb2WordKey;
  evidenceQuote?: string;
  explanationDe: string;
  explanationAr: string;
}

export interface B2TelcSpezialSb2Set extends B2TelcSpezialBaseSet {
  part: 'sprachbausteine-2';
  instructionDe: string;
  instructionAr: string;
  textTitle: string;
  paragraphs: string[]; // contains [31], [32], ... markers
  wordBank: Record<B2TelcSpezialSb2WordKey, string>;
  gaps: B2TelcSpezialSb2Gap[];
}

export interface B2TelcSpezialHoerenItem {
  number: number; // 41..45 / 46..55 / 56..60
  statement: string;
  solution: boolean; // true = Richtig (+), false = Falsch (-)
  evidenceQuote?: string;
  explanationDe: string;
  explanationAr: string;
}

export interface B2TelcSpezialHoerenSet extends B2TelcSpezialBaseSet {
  part: 'hoeren';
  subpart: B2TelcSpezialHoerenSubpart;
  subpartLabelDe: string;
  subpartLabelAr: string;
  instructionDe: string;
  instructionAr: string;
  audioTitle: string;
  transcriptParagraphs: string[];
  items: B2TelcSpezialHoerenItem[];
}

export type B2TelcSpezialSet =
  | B2TelcSpezialLesen1Set
  | B2TelcSpezialLesen2Set
  | B2TelcSpezialLesen3Set
  | B2TelcSpezialSb1Set
  | B2TelcSpezialSb2Set
  | B2TelcSpezialHoerenSet;

export interface B2TelcSpezialEvalItem {
  key: string;
  label: string;
  userAnswer: string | null;
  correctAnswer: string;
  isCorrect: boolean;
  pointsEarned: number;
  pointsMax: number;
  evidenceQuote?: string;
  explanationDe: string;
  explanationAr: string;
}

export interface B2TelcSpezialEvalResult {
  setId: string;
  part: B2TelcSpezialPartId;
  correctCount: number;
  totalCount: number;
  earnedPoints: number;
  maxPoints: number;
  percentage: number;
  passed: boolean;
  items: B2TelcSpezialEvalItem[];
}

export interface B2TelcSpezialPartMeta {
  id: B2TelcSpezialPartId;
  labelDe: string;
  subtitleDe: string;
  labelAr: string;
  defaultDurationMinutes: number;
  maxPointsPerSet: number;
}

export interface B2TelcSpezialProgressEntry {
  setId: string;
  bestPercentage: number;
  earnedPoints: number;
  maxPoints: number;
  passed: boolean;
  completedAt: string;
}

export type B2TelcSpezialProgressMap = Record<string, B2TelcSpezialProgressEntry>;
