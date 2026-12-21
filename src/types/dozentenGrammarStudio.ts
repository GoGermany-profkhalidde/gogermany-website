export type GrammarLevel = 'A1' | 'A2' | 'B1' | 'B2' | 'C1';
export type GrammarLevelFilter = 'ALLE' | GrammarLevel;

export type GrammarStudioMainTab =
  | 'grammatik'
  | 'verblisten'
  | 'uebungen'
  | 'diktate'
  | 'glossar'
  | 'telc-druck'
  | 'wortschatz-taeglich'
  | 'infografik-karten'
  | 'ki-pruefer'
  | 'kurse-editor'
  | 'lehrbuch'
  | 'lehrbuch-3d';

export type VerbListTabKey =
  | 'starkeVerben'
  | 'verbenMitPraep'
  | 'verbenKasus'
  | 'adjektivePraep'
  | 'funktionsverbgefuege';

export type DafArticleBadge = 'art-der' | 'art-die' | 'art-das' | 'art-pl' | null;

export interface GrammarRule {
  headingDe: string;
  textDe: string;
  textAr?: string;
}

export interface GrammarMistake {
  wrong: string;
  right: string;
  reasonDe: string;
  reasonAr?: string;
}

export interface GrammarTableCell {
  text: string;
  badge?: DafArticleBadge;
}

export interface GrammarTableRow {
  label: string;
  cells: GrammarTableCell[];
}

export interface GrammarTable {
  captionDe: string;
  headers: string[];
  rows: GrammarTableRow[];
}

export interface GrammarExample {
  /** Plain German sentence text with optional bold spans delimited by `<strong>...</strong>` parsed safely without raw HTML injection */
  de: string;
  ar?: string;
  note?: string;
}

export interface GrammarClozeItem {
  before: string;
  answer: string;
  after: string;
  hint?: string;
}

export type GrammarTransformKind = 'umformung' | 'satzbau' | 'fehlerkorrektur';

export interface GrammarTransformItem {
  kind: GrammarTransformKind;
  promptDe: string;
  answer: string;
  acceptedAnswers?: string[];
  hint?: string;
}

export interface GrammarMcItem {
  question: string;
  options: string[];
  correctIndex: number;
  explanationDe: string;
  explanationAr?: string;
}

export interface GrammarTopic {
  id: string;
  level: GrammarLevel;
  category: string;
  title: string;
  subtitle: string;
  summaryDe: string;
  summaryAr: string;
  rules: GrammarRule[];
  mistakes: GrammarMistake[];
  table: GrammarTable;
  examples: GrammarExample[];
  clozeExercise: {
    instructionDe: string;
    instructionAr?: string;
    items: GrammarClozeItem[];
  };
  transformExercise: {
    instructionDe: string;
    instructionAr?: string;
    items: GrammarTransformItem[];
  };
  mcExercise: {
    instructionDe: string;
    items: GrammarMcItem[];
  };
}

export interface VerbListTable {
  title: string;
  desc: string;
  levelBadge?: string;
  headers: string[];
  rows: string[][];
}

export interface CTestSegment {
  text?: string;
  answer?: string;
  hint?: string;
}

export interface CTestExercise {
  id: string;
  level: GrammarLevel;
  title: string;
  instructionDe: string;
  segments?: CTestSegment[];
  clozeItems?: GrammarClozeItem[];
}

export interface ReadingQuestion {
  stmt: string;
  correct: boolean;
  explanation: string;
}

export interface ReadingTextItem {
  id: string;
  level: GrammarLevel;
  title: string;
  textDe: string;
  textAr: string;
  questions: ReadingQuestion[];
}

export interface GlossaryEntry {
  term: string;
  defDe: string;
  defAr: string;
}

export type GrammarPrintMode = 'exercises' | 'solutions';
