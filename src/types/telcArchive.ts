export type TelcArchiveLevel = 'B1' | 'B2';

export type TelcArchivePartId =
  | 'lesen-1'
  | 'lesen-2'
  | 'lesen-3'
  | 'sprachbausteine-1'
  | 'sprachbausteine-2'
  | 'hoeren-schreiben';

export interface TelcArchiveHeadline {
  key: string; // 'a' .. 'j'
  text: string;
}

export interface TelcArchiveLesen1Text {
  id: string;
  number: number; // 1..5
  text: string;
  correctHeadline: string; // 'a' .. 'j'
  explanationDe: string;
  explanationAr: string;
}

export interface TelcArchiveLesen1Payload {
  kind: 'lesen-1';
  instructionDe: string;
  instructionAr: string;
  headlines: TelcArchiveHeadline[];
  texts: TelcArchiveLesen1Text[];
}

export interface TelcArchiveLesen2Question {
  id: string;
  number: number; // 6..10
  question: string;
  options: {
    a: string;
    b: string;
    c: string;
  };
  correctKey: 'a' | 'b' | 'c';
  explanationDe: string;
  explanationAr: string;
}

export interface TelcArchiveLesen2Payload {
  kind: 'lesen-2';
  instructionDe: string;
  instructionAr: string;
  articleTitle: string;
  articleSubtitle?: string;
  articleParagraphs: string[];
  questions: TelcArchiveLesen2Question[];
}

export interface TelcArchiveLesen3Ad {
  key: string; // 'a' .. 'l'
  title: string;
  text: string;
}

export interface TelcArchiveLesen3Situation {
  id: string;
  number: number; // 11..20
  text: string;
  correctAd: string; // 'a'..'l' | 'x'
  explanationDe: string;
  explanationAr: string;
}

export interface TelcArchiveLesen3Payload {
  kind: 'lesen-3';
  instructionDe: string;
  instructionAr: string;
  ads: TelcArchiveLesen3Ad[];
  situations: TelcArchiveLesen3Situation[];
}

export interface TelcArchiveSprach1Item {
  id: string;
  number: number; // 21..30
  options: {
    a: string;
    b: string;
    c: string;
  };
  correctKey: 'a' | 'b' | 'c';
  explanationDe: string;
  explanationAr: string;
}

export interface TelcArchiveSprach1Payload {
  kind: 'sprachbausteine-1';
  instructionDe: string;
  instructionAr: string;
  textTitle: string;
  textWithGaps: string; // contains [21] .. [30]
  items: TelcArchiveSprach1Item[];
}

export interface TelcArchiveWordBankEntry {
  key: string; // 'a' .. 'o'
  word: string;
}

export interface TelcArchiveSprach2Item {
  id: string;
  number: number; // 31..40
  correctKey: string; // 'a' .. 'o'
  explanationDe: string;
  explanationAr: string;
}

export interface TelcArchiveSprach2Payload {
  kind: 'sprachbausteine-2';
  instructionDe: string;
  instructionAr: string;
  textTitle: string;
  textWithGaps: string; // contains [31] .. [40]
  wordBank: TelcArchiveWordBankEntry[];
  items: TelcArchiveSprach2Item[];
}

export interface TelcArchiveListeningLine {
  speaker: string;
  text: string;
}

export interface TelcArchiveListeningItem {
  id: string;
  number: number;
  statement: string;
  isTrue: boolean;
  explanationDe: string;
  explanationAr: string;
}

export interface TelcArchiveWritingTask {
  titleDe: string;
  titleAr: string;
  situationDe: string;
  promptPointsDe: string[];
  promptPointsAr: string[];
  minWords: number;
  modelAnswer: string;
  checklistDe: string[];
}

export interface TelcArchiveHoerenSchreibenPayload {
  kind: 'hoeren-schreiben';
  instructionDe: string;
  instructionAr: string;
  listeningTitle: string;
  listeningContextDe: string;
  listeningContextAr: string;
  listeningTranscript: TelcArchiveListeningLine[];
  listeningItems: TelcArchiveListeningItem[];
  writingTask: TelcArchiveWritingTask;
}

export type TelcArchiveVersionPayload =
  | TelcArchiveLesen1Payload
  | TelcArchiveLesen2Payload
  | TelcArchiveLesen3Payload
  | TelcArchiveSprach1Payload
  | TelcArchiveSprach2Payload
  | TelcArchiveHoerenSchreibenPayload;

export interface TelcArchiveVersion {
  versionNumber: 1 | 2 | 3;
  versionLabel: string;
  estimatedMinutes: number;
  source?: 'builtin' | 'dozenten-studio';
  createdAt?: string;
  payload: TelcArchiveVersionPayload;
}

export interface TelcArchiveTopicCard {
  id: string;
  level: TelcArchiveLevel;
  part: TelcArchivePartId;
  titleDe: string;
  titleAr: string;
  subtitleDe?: string;
  tags?: string[];
  versions: TelcArchiveVersion[];
  isCustom?: boolean;
  targetTopicId?: string;
  publishedAt?: string;
}

export interface TelcArchiveFilterState {
  level: TelcArchiveLevel;
  part: TelcArchivePartId;
  query: string;
  variantsOnly: boolean;
}

export interface TelcArchiveEvaluationItem {
  id: string;
  number: number;
  userAnswer: string;
  correctAnswer: string;
  correctDisplay: string;
  isCorrect: boolean;
  isUnanswered: boolean;
  explanationDe: string;
  explanationAr: string;
}

export interface TelcArchiveEvaluationResult {
  correctCount: number;
  totalCount: number;
  percentage: number;
  passed: boolean;
  items: TelcArchiveEvaluationItem[];
}

export interface PublishToArchiveOptions {
  level: TelcArchiveLevel;
  titleDe: string;
  titleAr: string;
  partsToPublish: TelcArchivePartId[];
  mode: 'new-topic' | 'append-version';
  targetTopicId?: string;
}
