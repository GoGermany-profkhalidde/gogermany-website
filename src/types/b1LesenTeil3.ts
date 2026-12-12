export type B1LesenTeil3AdNumber =
  | '1'
  | '2'
  | '3'
  | '4'
  | '5'
  | '6'
  | '7'
  | '8'
  | '9'
  | '10'
  | '11'
  | '12';

export type B1LesenTeil3AnswerKey = B1LesenTeil3AdNumber | 'X';

export type B1LesenTeil3SituationNumber =
  | 11
  | 12
  | 13
  | 14
  | 15
  | 16
  | 17
  | 18
  | 19
  | 20;

export interface B1LesenTeil3Ad {
  number: B1LesenTeil3AdNumber;
  title: string;
  body: string;
}

export interface B1LesenTeil3Situation {
  number: B1LesenTeil3SituationNumber;
  text: string;
  solution: B1LesenTeil3AnswerKey;
  explanationDe: string;
  explanationAr: string;
}

export interface B1LesenTeil3Exercise {
  id: string;
  exerciseNumber: number; // 1..21
  code: string; // B1-L3-01 .. B1-L3-21
  title: string; // e.g. "01 · Petra"
  shortName: string; // e.g. "Petra"
  themeSummary: string;
  isModifiedVersion?: boolean;
  isFreeForGuests: boolean;
  recommendedMinutes: number;
  ads: readonly B1LesenTeil3Ad[]; // exactly 12 (Anzeige 1..12)
  situations: readonly B1LesenTeil3Situation[]; // exactly 10 (Aufgaben 11..20)
}

export type B1LesenTeil3Answers = Partial<
  Record<B1LesenTeil3SituationNumber, B1LesenTeil3AnswerKey>
>;

export interface B1LesenTeil3SituationResult {
  number: B1LesenTeil3SituationNumber;
  chosen: B1LesenTeil3AnswerKey | null;
  correct: B1LesenTeil3AnswerKey;
  isCorrect: boolean;
  points: number;
  maxPoints: number;
  explanationDe: string;
  explanationAr: string;
}

export interface B1LesenTeil3EvalResult {
  correctCount: number;
  totalCount: number;
  points: number;
  maxPoints: number;
  percent: number;
  passed: boolean;
  items: B1LesenTeil3SituationResult[];
}

export interface B1LesenTeil3ProgressEntry {
  bestCorrect: number;
  bestPoints: number;
  bestPercent: number;
  passed: boolean;
  attempts: number;
  lastAttemptAt: string;
}

export type B1LesenTeil3ProgressMap = Record<string, B1LesenTeil3ProgressEntry>;

export interface B1LesenTeil3AdHighlightState {
  adNumber: B1LesenTeil3AdNumber;
  correctSituations: B1LesenTeil3SituationNumber[];
  missedSituations: B1LesenTeil3SituationNumber[];
  wronglyChosenBy: B1LesenTeil3SituationNumber[];
}
