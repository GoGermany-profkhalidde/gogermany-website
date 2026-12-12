export type B1LesenTeil2OptionKey = 'A' | 'B' | 'C';

export type B1LesenTeil2QuestionNumber = 6 | 7 | 8 | 9 | 10;

export interface B1LesenTeil2Question {
  number: B1LesenTeil2QuestionNumber;
  prompt: string;
  options: Record<B1LesenTeil2OptionKey, string>;
  solution: B1LesenTeil2OptionKey;
  /** Exact verbatim substring inside one of exercise.paragraphs for automatic evidence highlighting */
  evidenceQuote: string;
  explanationDe: string;
  explanationAr: string;
}

export interface B1LesenTeil2Exercise {
  id: string;
  exerciseNumber: number; // 1..23
  code: string; // e.g. 'B1-L2-01'
  title: string; // e.g. '01 · Petra'
  shortName: string; // e.g. 'Petra'
  articleTitle: string;
  articleSubtitle?: string;
  paragraphs: string[];
  isFreeForGuests: boolean;
  recommendedMinutes: number;
  questions: [
    B1LesenTeil2Question,
    B1LesenTeil2Question,
    B1LesenTeil2Question,
    B1LesenTeil2Question,
    B1LesenTeil2Question,
  ];
}

export type B1LesenTeil2Answers = Partial<
  Record<B1LesenTeil2QuestionNumber, B1LesenTeil2OptionKey>
>;

export interface B1LesenTeil2ItemEval {
  questionNumber: B1LesenTeil2QuestionNumber;
  chosen: B1LesenTeil2OptionKey | null;
  solution: B1LesenTeil2OptionKey;
  isCorrect: boolean;
  evidenceQuote: string;
  explanationDe: string;
  explanationAr: string;
}

export interface B1LesenTeil2EvalResult {
  correctCount: number;
  totalCount: number;
  points: number;
  maxPoints: number;
  percent: number;
  passed: boolean;
  itemResults: Record<B1LesenTeil2QuestionNumber, B1LesenTeil2ItemEval>;
}

export interface B1LesenTeil2ProgressEntry {
  exerciseId: string;
  bestCorrect: number;
  bestPercent: number;
  passed: boolean;
  completedAt: string;
}

export type B1LesenTeil2ProgressMap = Record<string, B1LesenTeil2ProgressEntry>;
