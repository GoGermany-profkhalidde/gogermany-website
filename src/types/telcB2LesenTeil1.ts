export type TelcB2LesenTeil1HeadingKey =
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

export interface TelcB2LesenTeil1Meta {
  brand: string;
  domain: string;
  provider: 'telc';
  level: 'B2';
  section: string;
  totalTopics: number;
  pointsPerExercise: number;
}

export interface TelcB2LesenTeil1TextItem {
  id: number;
  text: string;
  solution: TelcB2LesenTeil1HeadingKey;
  evidenceQuote?: string;
  explanationDe?: string;
  explanationAr?: string;
}

export interface TelcB2LesenTeil1Topic {
  id: string;
  number: number;
  topic: string;
  subtitle: string;
  badge: string | null;
  level: 'B2';
  provider: 'telc';
  section: string;
  maxPoints: number;
  freePreview: boolean;
  instruction: string;
  headings: Record<TelcB2LesenTeil1HeadingKey, string>;
  texts: TelcB2LesenTeil1TextItem[];
}

export interface TelcB2LesenTeil1Dataset {
  meta: TelcB2LesenTeil1Meta;
  topics: TelcB2LesenTeil1Topic[];
}

export interface TelcB2LesenTeil1ItemResult {
  textId: number;
  chosen: TelcB2LesenTeil1HeadingKey | null;
  expected: TelcB2LesenTeil1HeadingKey;
  isCorrect: boolean;
}

export interface TelcB2LesenTeil1EvalResult {
  correctCount: number;
  totalTexts: number;
  pointsPerExercise: number;
  officialPoints: number;
  officialMaxPoints: number;
  passed: boolean;
  items: TelcB2LesenTeil1ItemResult[];
}

export interface TelcB2LesenTeil1TopicProgress {
  topicId: string;
  bestScore: number; // 0..5 (pointsPerExercise)
  lastScore: number; // 0..5
  maxScore: number; // 5
  passed: boolean;
  attempts: number;
  updatedAt: string;
}

export type TelcB2LesenTeil1ProgressMap = Record<
  string,
  TelcB2LesenTeil1TopicProgress
>;

export interface TelcB2LesenTeil1Stats {
  completedCount: number;
  passedCount: number;
  totalCount: number;
  percentComplete: number;
  totalPointsEarned: number;
  maxTotalPoints: number;
}
