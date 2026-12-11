export type B1LesenTeil1HeadingKey =
  | 'A'
  | 'B'
  | 'C'
  | 'D'
  | 'E'
  | 'F'
  | 'G'
  | 'H'
  | 'I'
  | 'J';

export const B1_LESEN_TEIL1_HEADING_KEYS: readonly B1LesenTeil1HeadingKey[] = [
  'A',
  'B',
  'C',
  'D',
  'E',
  'F',
  'G',
  'H',
  'I',
  'J',
] as const;

export interface B1LesenTeil1Heading {
  key: B1LesenTeil1HeadingKey;
  text: string;
}

export interface B1LesenTeil1TextItem {
  number: 1 | 2 | 3 | 4 | 5;
  text: string;
  solution: B1LesenTeil1HeadingKey;
  /** Exact verbatim substring inside `text` that proves the correct heading */
  evidenceQuote: string;
  explanationDe: string;
  explanationAr: string;
}

export interface B1LesenTeil1Exercise {
  id: string;
  exerciseNumber: number;
  code: string;
  title: string;
  isModifiedVersion?: boolean;
  isFreeForGuests: boolean;
  recommendedMinutes: number;
  headings: B1LesenTeil1Heading[];
  texts: [
    B1LesenTeil1TextItem,
    B1LesenTeil1TextItem,
    B1LesenTeil1TextItem,
    B1LesenTeil1TextItem,
    B1LesenTeil1TextItem,
  ];
}

export type B1LesenTeil1Answers = Partial<
  Record<1 | 2 | 3 | 4 | 5, B1LesenTeil1HeadingKey>
>;

export interface B1LesenTeil1EvalResult {
  correctCount: number;
  totalCount: 5;
  points: number;
  maxPoints: 25;
  percent: number;
  passed: boolean;
  itemResults: Record<
    1 | 2 | 3 | 4 | 5,
    {
      chosen: B1LesenTeil1HeadingKey | null;
      correct: B1LesenTeil1HeadingKey;
      isCorrect: boolean;
    }
  >;
}

export interface B1LesenTeil1ProgressEntry {
  bestCorrect: number;
  bestPoints: number;
  bestPercent: number;
  passed: boolean;
  completedAtIso: string;
}

export type B1LesenTeil1ProgressMap = Record<string, B1LesenTeil1ProgressEntry>;
