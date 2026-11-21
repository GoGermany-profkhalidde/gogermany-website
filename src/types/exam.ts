export type ExamLevel = 'A1' | 'A2' | 'B1' | 'B2' | 'C1';

export type ExerciseCategory =
  | 'lesen-1'
  | 'lesen-2'
  | 'lesen-3'
  | 'sprachbausteine-1'
  | 'sprachbausteine-2'
  | 'hoeren'
  | 'schreiben'
  | 'sprechen'
  | 'modelltest'
  | 'grammatik'
  | 'tipps';

export interface CategoryMeta {
  id: ExerciseCategory;
  title: string;
  shortTitle: string;
  subtitle: string;
  durationMinutes: number;
}

export interface Lesen1Exercise {
  id: string;
  level: ExamLevel;
  category: 'lesen-1';
  title: string;
  isExtra?: boolean;
  instructions: string;
  headlines: { key: string; text: string }[]; // A-J
  texts: { number: number; content: string; correctHeadline: string; explanation: string }[]; // 1-5
}

export interface Lesen2Exercise {
  id: string;
  level: ExamLevel;
  category: 'lesen-2';
  title: string;
  isExtra?: boolean;
  subtitle?: string;
  paragraphs: string[];
  questions: {
    number: number;
    prompt: string;
    options: { key: 'a' | 'b' | 'c'; text: string }[];
    correct: 'a' | 'b' | 'c';
    explanation: string;
  }[];
}

export interface Lesen3Exercise {
  id: string;
  level: ExamLevel;
  category: 'lesen-3';
  title: string;
  isExtra?: boolean;
  instructions: string;
  situations: {
    number: number;
    text: string;
    correctAd: string; // 'a'-'l' or 'x'
    explanation: string;
  }[];
  ads: {
    key: string; // 'a'-'l'
    headline: string;
    body: string;
    contact?: string;
  }[];
}

export interface Sprachbausteine1Exercise {
  id: string;
  level: ExamLevel;
  category: 'sprachbausteine-1';
  title: string;
  isExtra?: boolean;
  salutation: string;
  // Segments can contain gap markers like {{1}}, {{2}}
  paragraphs: string[];
  closing: string;
  gaps: {
    number: number;
    options: { key: 'a' | 'b' | 'c'; text: string }[];
    correct: 'a' | 'b' | 'c';
    explanation: string;
  }[];
}

export interface Sprachbausteine2Exercise {
  id: string;
  level: ExamLevel;
  category: 'sprachbausteine-2';
  title: string;
  isExtra?: boolean;
  // Paragraphs contain gap markers {{1}} .. {{10}}
  paragraphs: string[];
  wordBank: string[]; // 15 candidate words
  solutions: Record<number, string>; // gap number -> word
  explanations: Record<number, string>;
}

export interface HoerenExercise {
  id: string;
  level: ExamLevel;
  category: 'hoeren';
  part: 1 | 2 | 3;
  groupLabel?: string;
  title: string;
  isExtra?: boolean;
  partLabel: string;
  instructions: string;
  transcript: { speaker: string; line: string }[];
  statements: {
    number: number;
    text: string;
    correct: 'richtig' | 'falsch';
    explanation: string;
    segmentIndex?: number;
  }[];
}

export interface SchreibenExercise {
  id: string;
  level: ExamLevel;
  category: 'schreiben';
  title: string;
  isExtra?: boolean;
  taskType: string;
  durationMinutes: number;
  minWords: number;
  flyerTitle: string;
  flyerParagraphs: string[];
  flyerContact: string;
  promptIntro: string;
  bulletInstruction: string;
  bullets: string[];
  closingReminder: string;
  expectedKeywords: string[];
  sampleLetter: string;
}

export interface SprechenExercise {
  id: string;
  level: ExamLevel;
  category: 'sprechen';
  title: string;
  isExtra?: boolean;
  partLabel: string;
  durationMinutes: number;
  overview: string;
  tasks: {
    heading: string;
    description: string;
    prompts: string[];
  }[];
  redemittel: {
    category: string;
    phrases: string[];
  }[];
}

export interface GrammatikExercise {
  id: string;
  level: ExamLevel;
  category: 'grammatik';
  title: string;
  isExtra?: boolean;
  topic: string;
  ruleSummary: string;
  rulePoints: string[];
  questions: {
    number: number;
    prompt: string;
    options: { key: 'a' | 'b' | 'c' | 'd'; text: string }[];
    correct: 'a' | 'b' | 'c' | 'd';
    explanation: string;
  }[];
}

export interface TippsExercise {
  id: string;
  level: ExamLevel;
  category: 'tipps';
  title: string;
  isExtra?: boolean;
  summary: string;
  examStructure: {
    part: string;
    duration: string;
    points: string;
    focus: string;
  }[];
  strategies: {
    heading: string;
    tips: string[];
  }[];
  checklist: string[];
}

export interface ModelltestExercise {
  id: string;
  level: ExamLevel;
  category: 'modelltest';
  title: string;
  isExtra?: boolean;
  subtitle: string;
  durationMinutes: number;
  passingPercentage: number;
  lesen1Id: string;
  lesen2Id: string;
  lesen3Id: string;
  sb1Id: string;
  sb2Id: string;
  hoeren1Id: string;
  hoeren2Id: string;
  hoeren3Id: string;
  schreibenId: string;
  sprechenId: string;
}

export type Exercise =
  | Lesen1Exercise
  | Lesen2Exercise
  | Lesen3Exercise
  | Sprachbausteine1Exercise
  | Sprachbausteine2Exercise
  | HoerenExercise
  | SchreibenExercise
  | SprechenExercise
  | GrammatikExercise
  | TippsExercise
  | ModelltestExercise;

export interface ExerciseProgress {
  exerciseId: string;
  completed: boolean;
  score: number;
  maxScore: number;
  lastUpdated: string;
}

export interface SiteNotification {
  id: string;
  title: string;
  body: string;
  date: string;
  level?: ExamLevel;
  read: boolean;
}
