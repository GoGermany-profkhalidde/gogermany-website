export type B1SpezialHeadingKey = 'a' | 'b' | 'c' | 'd' | 'e' | 'f' | 'g' | 'h' | 'i' | 'j';
export type B1SpezialMcKey = 'a' | 'b' | 'c';
export type B1SpezialNoticeKey =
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
  | 'l';
export type B1SpezialLesen3Key = B1SpezialNoticeKey | 'x';
export type B1SpezialWordBankKey =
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
export type B1SpezialTrueFalseKey = 'richtig' | 'falsch';

export type B1SpezialTabId =
  | 'lesen-1'
  | 'lesen-2'
  | 'lesen-3'
  | 'sb-1'
  | 'sb-2'
  | 'hoeren'
  | 'schreiben'
  | 'sprechen';

export interface B1SpezialLesen1Text {
  /** Task number 1..5 */
  number: 1 | 2 | 3 | 4 | 5;
  paragraphs: string[];
  solution: B1SpezialHeadingKey;
  explanationDe: string;
  explanationAr: string;
}

export interface B1SpezialLesen1 {
  instructionDe: string;
  instructionAr: string;
  headings: Record<B1SpezialHeadingKey, string>;
  texts: [
    B1SpezialLesen1Text,
    B1SpezialLesen1Text,
    B1SpezialLesen1Text,
    B1SpezialLesen1Text,
    B1SpezialLesen1Text,
  ];
}

export interface B1SpezialLesen2Question {
  /** Task number 6..10 */
  number: 6 | 7 | 8 | 9 | 10;
  question: string;
  options: Record<B1SpezialMcKey, string>;
  solution: B1SpezialMcKey;
  /** Exact verbatim substring in one of the article paragraphs for automatic Belegstellen-Markierung */
  evidenceQuote: string;
  explanationDe: string;
  explanationAr: string;
}

export interface B1SpezialLesen2 {
  instructionDe: string;
  instructionAr: string;
  articleTitle: string;
  articleSubtitle: string;
  paragraphs: string[];
  questions: [
    B1SpezialLesen2Question,
    B1SpezialLesen2Question,
    B1SpezialLesen2Question,
    B1SpezialLesen2Question,
    B1SpezialLesen2Question,
  ];
}

export interface B1SpezialLesen3Notice {
  key: B1SpezialNoticeKey;
  title: string;
  text: string;
}

export interface B1SpezialLesen3Situation {
  /** Task number 11..20 */
  number: 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20;
  situation: string;
  solution: B1SpezialLesen3Key;
  explanationDe: string;
  explanationAr: string;
}

export interface B1SpezialLesen3 {
  instructionDe: string;
  instructionAr: string;
  notices: B1SpezialLesen3Notice[];
  situations: B1SpezialLesen3Situation[];
}

export interface B1SpezialSb1Gap {
  /** Task number 21..30 */
  number: 21 | 22 | 23 | 24 | 25 | 26 | 27 | 28 | 29 | 30;
  options: Record<B1SpezialMcKey, string>;
  solution: B1SpezialMcKey;
  explanationDe: string;
  explanationAr: string;
}

export interface B1SpezialSb1 {
  instructionDe: string;
  instructionAr: string;
  textTitle: string;
  /** Paragraphs containing inline markers like [21], [22], ..., [30] */
  paragraphs: string[];
  gaps: B1SpezialSb1Gap[];
}

export interface B1SpezialSb2Gap {
  /** Task number 31..40 */
  number: 31 | 32 | 33 | 34 | 35 | 36 | 37 | 38 | 39 | 40;
  solution: B1SpezialWordBankKey;
  explanationDe: string;
  explanationAr: string;
}

export interface B1SpezialSb2 {
  instructionDe: string;
  instructionAr: string;
  textTitle: string;
  /** Paragraphs containing inline markers like [31], [32], ..., [40] */
  paragraphs: string[];
  wordBank: Record<B1SpezialWordBankKey, string>;
  gaps: B1SpezialSb2Gap[];
}

export interface B1SpezialHoerenStatement {
  number: number;
  statement: string;
  solution: B1SpezialTrueFalseKey;
  explanationDe: string;
  explanationAr: string;
}

export interface B1SpezialTranscriptLine {
  speaker: string;
  text: string;
}

export interface B1SpezialHoerenTeil1 {
  instructionDe: string;
  instructionAr: string;
  topicDe: string;
  items: B1SpezialHoerenStatement[];
  transcript: Array<{
    speaker: string;
    number: number;
    text: string;
  }>;
}

export interface B1SpezialHoerenTeil2 {
  instructionDe: string;
  instructionAr: string;
  interviewTitleDe: string;
  items: B1SpezialHoerenStatement[];
  transcript: B1SpezialTranscriptLine[];
}

export interface B1SpezialHoerenTeil3 {
  instructionDe: string;
  instructionAr: string;
  items: B1SpezialHoerenStatement[];
  transcript: Array<{
    number: number;
    contextDe: string;
    text: string;
  }>;
}

export interface B1SpezialHoeren {
  teil1: B1SpezialHoerenTeil1;
  teil2: B1SpezialHoerenTeil2;
  teil3: B1SpezialHoerenTeil3;
}

export interface B1SpezialBilingualPoint {
  de: string;
  ar: string;
}

export interface B1SpezialSchreiben {
  instructionDe: string;
  instructionAr: string;
  promptTitleDe: string;
  receivedMessageDe: string;
  guidingPoints: [
    B1SpezialBilingualPoint,
    B1SpezialBilingualPoint,
    B1SpezialBilingualPoint,
    B1SpezialBilingualPoint,
  ];
  redemittel: B1SpezialBilingualPoint[];
  modelLetterDe: string;
  modelLetterAr: string;
}

export interface B1SpezialSprechen {
  teil1: {
    titleDe: string;
    taskDe: string;
    taskAr: string;
    topics: B1SpezialBilingualPoint[];
    redemittel: B1SpezialBilingualPoint[];
    sampleDialogue: B1SpezialTranscriptLine[];
  };
  teil2: {
    titleDe: string;
    topicDe: string;
    topicAr: string;
    statementA: { person: string; quote: string };
    statementB: { person: string; quote: string };
    guidingQuestions: string[];
    redemittel: B1SpezialBilingualPoint[];
    sampleDialogue: B1SpezialTranscriptLine[];
  };
  teil3: {
    titleDe: string;
    scenarioDe: string;
    scenarioAr: string;
    planningPoints: B1SpezialBilingualPoint[];
    redemittel: B1SpezialBilingualPoint[];
    sampleDialogue: B1SpezialTranscriptLine[];
  };
}

export interface B1TelcSpezialSet {
  id: string;
  setNumber: number;
  code: string;
  titleDe: string;
  titleAr: string;
  themeTag: string;
  isFreeForGuests: boolean;
  writtenDurationMinutes: 90;
  hoerenDurationMinutes: 30;
  schreibenDurationMinutes: 30;
  lesen1: B1SpezialLesen1;
  lesen2: B1SpezialLesen2;
  lesen3: B1SpezialLesen3;
  sb1: B1SpezialSb1;
  sb2: B1SpezialSb2;
  hoeren: B1SpezialHoeren;
  schreiben: B1SpezialSchreiben;
  sprechen: B1SpezialSprechen;
}

export interface B1SpezialUserAnswers {
  lesen1: Partial<Record<number, B1SpezialHeadingKey>>;
  lesen2: Partial<Record<number, B1SpezialMcKey>>;
  lesen3: Partial<Record<number, B1SpezialLesen3Key>>;
  sb1: Partial<Record<number, B1SpezialMcKey>>;
  sb2: Partial<Record<number, B1SpezialWordBankKey>>;
  hoeren: Partial<Record<number, B1SpezialTrueFalseKey>>;
}

export interface B1SpezialSectionEval {
  tabId: Exclude<B1SpezialTabId, 'schreiben' | 'sprechen'>;
  correctCount: number;
  totalCount: number;
  pointsEarned: number;
  maxPoints: number;
  percent: number;
  passed: boolean;
}

export interface B1SpezialFullEval {
  sections: Record<Exclude<B1SpezialTabId, 'schreiben' | 'sprechen'>, B1SpezialSectionEval>;
  totalCorrect: number;
  totalQuestions: number;
  pointsEarned: number;
  maxPoints: number;
  percent: number;
  passed: boolean;
}

export interface B1SpezialProgressEntry {
  setId: string;
  bestPercent: number;
  bestPoints: number;
  maxPoints: number;
  passed: boolean;
  completedAt: string;
}

export type B1SpezialProgressMap = Record<string, B1SpezialProgressEntry>;
