export type TelcB2ModuleTabId =
  | 'lesen-t1'
  | 'lesen-t2'
  | 'lesen-t3'
  | 'sb-t1'
  | 'sb-t2'
  | 'hoeren-t1'
  | 'hoeren-t2'
  | 'hoeren-t3'
  | 'schreiben'
  | 'sprechen'
  | 'themen-b1-c1'
  | 'komplett';

export type TelcB2HoerenSectionKey =
  | 'hoerverstehenTeil1'
  | 'hoerverstehenTeil2'
  | 'hoerverstehenTeil3';

export type TelcB2AlleTeileSectionKey =
  | 'lesenTeil2'
  | 'lesenTeil3'
  | 'sprachbausteineTeil1'
  | 'sprachbausteineTeil2'
  | TelcB2HoerenSectionKey
  | 'schreiben';

export type TelcB2GridSectionKey =
  | 'lesenTeil2'
  | 'lesenTeil3'
  | 'sprachbausteineTeil1'
  | 'sprachbausteineTeil2'
  | TelcB2HoerenSectionKey;

export type TelcB2McOptionKey = 'a' | 'b' | 'c';
export type TelcB2LesenTeil3Key = 'a' | 'b' | 'c' | 'd' | 'e' | 'f' | 'x';
export type TelcB2LesenTeil3InfoKey = 'a' | 'b' | 'c' | 'd' | 'e' | 'f';
export type TelcB2Sb2WordKey =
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

export interface TelcB2LesenTeil2Article {
  title: string;
  content: string;
}

export interface TelcB2LesenTeil2Question {
  id: number;
  question: string;
  options: Record<TelcB2McOptionKey, string>;
  solution: TelcB2McOptionKey;
  evidenceQuote?: string;
  explanationDe?: string;
  explanationAr?: string;
}

export interface TelcB2LesenTeil2Topic {
  id: string;
  number: number;
  topic: string;
  badge: string | null;
  maxPoints: number;
  freePreview: boolean;
  articles: TelcB2LesenTeil2Article[];
  questions: TelcB2LesenTeil2Question[];
}

export interface TelcB2LesenTeil3Situation {
  id: number;
  text: string;
  solution: TelcB2LesenTeil3Key;
  evidenceQuote?: string;
  explanationDe?: string;
  explanationAr?: string;
}

export interface TelcB2LesenTeil3Topic {
  id: string;
  number: number;
  topic: string;
  badge: string | null;
  maxPoints: number;
  freePreview: boolean;
  situations: TelcB2LesenTeil3Situation[];
  infoTexts: Record<TelcB2LesenTeil3InfoKey, string>;
}

export interface TelcB2Sb1GapItem {
  options: Record<TelcB2McOptionKey, string>;
  solution: TelcB2McOptionKey;
  evidenceQuote?: string;
  explanationDe?: string;
  explanationAr?: string;
}

export interface TelcB2Sb1Topic {
  id: string;
  number: number;
  topic: string;
  badge: string | null;
  maxPoints: number;
  freePreview: boolean;
  text: string;
  items: Record<string, TelcB2Sb1GapItem>;
}

export interface TelcB2Sb2Topic {
  id: string;
  number: number;
  topic: string;
  badge: string | null;
  maxPoints: number;
  freePreview: boolean;
  wordBank: Record<TelcB2Sb2WordKey, string>;
  text: string;
  solutions: Record<string, TelcB2Sb2WordKey>;
  explanationsDe?: Record<string, string>;
  explanationsAr?: Record<string, string>;
  evidenceQuotes?: Record<string, string>;
}

export type TelcB2SchreibenCategory = 'Beschwerde' | 'Informationsanfrage';

export interface TelcB2SchreibenTask {
  id: string;
  category: TelcB2SchreibenCategory;
  categoryAr: string;
  title: string;
  minWords: number;
}

export interface TelcB2AlleTeileDataset {
  meta: {
    brand: string;
    domain: string;
    provider: string;
    level: string;
    sections: {
      lesenTeil2Count: number;
      lesenTeil3Count: number;
      sprachbausteineTeil1Count: number;
      sprachbausteineTeil2Count: number;
      schreibenCategories: TelcB2SchreibenCategory[];
    };
  };
  lesenTeil2: TelcB2LesenTeil2Topic[];
  lesenTeil3: TelcB2LesenTeil3Topic[];
  sprachbausteineTeil1: TelcB2Sb1Topic[];
  sprachbausteineTeil2: TelcB2Sb2Topic[];
  schreiben: TelcB2SchreibenTask[];
}

export interface TelcB2AlleTeileEvalItem {
  itemKey: string;
  chosen?: string;
  expected: string;
  isCorrect: boolean;
}

export interface TelcB2SchreibenCriterion {
  id: string;
  labelDe: string;
  points: number;
  maxPoints: number;
  met: boolean;
  tipDe: string;
}

export interface TelcB2AlleTeileEvalResult {
  section: TelcB2AlleTeileSectionKey;
  score: number;
  maxScore: number;
  correctCount: number;
  totalItems: number;
  officialPoints: number;
  officialMaxPoints: number;
  percent: number;
  passed: boolean;
  items?: TelcB2AlleTeileEvalItem[];
  wordCount?: number;
  criteria?: TelcB2SchreibenCriterion[];
}

export interface TelcB2AlleTeileProgressEntry {
  bestScore: number;
  maxScore: number;
  lastScore: number;
  passed: boolean;
  attempts: number;
  updatedAt: string;
}

export type TelcB2AlleTeileProgressMap = Record<string, TelcB2AlleTeileProgressEntry>;

export interface TelcB2SectionProgressStats {
  totalCount: number;
  passedCount: number;
  attemptedCount: number;
  percentComplete: number;
}

export interface TelcB2GridTopicSummary {
  id: string;
  number: number;
  topic: string;
  badge: string | null;
  freePreview: boolean;
}

export interface TelcB2HoerenStatementItem {
  id: number;
  statement: string;
  solution: boolean;
  evidenceQuote?: string;
  explanationDe?: string;
  explanationAr?: string;
}

export interface TelcB2HoerenTopic {
  id: string;
  number: number;
  topic: string;
  badge: string | null;
  maxPoints: number;
  freePreview: boolean;
  instruction: string;
  transcript: string;
  items: TelcB2HoerenStatementItem[];
}

export interface TelcB2HoerverstehenDataset {
  meta: {
    brand: string;
    domain: string;
    provider: string;
    level: string;
    catalogSummary: {
      leseverstehenTeil1: number;
      leseverstehenTeil2: number;
      leseverstehenTeil3: number;
      sprachbausteineTeil1: number;
      sprachbausteineTeil2: number;
      hoerverstehenTeil1: number;
      hoerverstehenTeil2: number;
      hoerverstehenTeil3: number;
      totalSets: number;
    };
  };
  hoerverstehenTeil1: TelcB2HoerenTopic[];
  hoerverstehenTeil2: TelcB2HoerenTopic[];
  hoerverstehenTeil3: TelcB2HoerenTopic[];
}

export type ActiveTelcB2AlleTeileExercise =
  | { section: 'lesenTeil2'; topic: TelcB2LesenTeil2Topic; isMixed: boolean }
  | { section: 'lesenTeil3'; topic: TelcB2LesenTeil3Topic; isMixed: boolean }
  | { section: 'sprachbausteineTeil1'; topic: TelcB2Sb1Topic; isMixed: boolean }
  | { section: 'sprachbausteineTeil2'; topic: TelcB2Sb2Topic; isMixed: boolean }
  | {
      section: TelcB2HoerenSectionKey;
      topic: TelcB2HoerenTopic;
      isMixed: boolean;
    }
  | { section: 'schreiben'; task: TelcB2SchreibenTask; isMixed: boolean };
