export type WorksheetLevel = 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';
export type WorksheetCefrLevel = WorksheetLevel;

export type WorksheetExerciseFormatType =
  | 'cloze'
  | 'multiple-choice'
  | 'sentence-order'
  | 'error-correction';

export interface WorksheetTaskItem {
  number: number;
  /** Pure German student task prompt (never includes Arabic or solutions). */
  prompt: string;
  /** Pure German exact solution corresponding 1:1 to `number`. */
  solution: string;
  /** Concise German grammatical reason shown on the separate solution sheet. */
  explanation?: string;
  /** Optional pedagogical sub-label (e.g. "Zukunft / Plan", "Vermutung", "Nebensatz", "Ersatzinfinitiv"). */
  categoryTag?: string;
}

export interface WorksheetGrammarTable {
  title: string;
  headers: string[];
  rows: string[][];
  accent?: 'gold' | 'red' | 'emerald' | 'blue' | 'slate';
}

export interface WorksheetBilingualRule {
  topicTitle: string;
  germanSummary: string;
  arabicDarijaSummary: string;
  keyFormula: string;
  tipsDe: string[];
  table: WorksheetGrammarTable;
}

export type WorksheetZeroErrorCode =
  | 'double-time'
  | 'duplicate-sentence'
  | 'capitalization'
  | 'broken-distractor'
  | 'futur1-idiom'
  | 'separable-or-ersatzinfinitiv'
  | 'case-mismatch'
  | 'empty-or-malformed';

export interface WorksheetZeroErrorIssue {
  taskNumber: number;
  code: WorksheetZeroErrorCode;
  message: string;
  autoFixed?: boolean;
}

export interface WorksheetZeroErrorSummary {
  checkedCount: number;
  passedCount: number;
  rejectedAndReplacedCount: number;
  autoFixedCount: number;
  remainingIssues: WorksheetZeroErrorIssue[];
  /** Exact badge string, e.g. "Geprüft: 25/25 Aufgaben fehlerfrei". */
  badgeLabel: string;
  checkedAt: string;
}

export interface StudioWorksheetExercise {
  id: string;
  title: string;
  level: WorksheetLevel;
  category: string;
  tasks: WorksheetTaskItem[];
  isBuiltInTemplate?: boolean;
  topicId?: string;
  exerciseFormat?: WorksheetExerciseFormatType;
  bilingualRule?: WorksheetBilingualRule;
  qualitySummary?: WorksheetZeroErrorSummary;
  createdAt: string;
  updatedAt: string;
}

export interface WorksheetStudentPage {
  kind: 'student';
  sheetIndex: number;
  pageNumber: number;
  totalPages: number;
  startTaskNumber: number;
  endTaskNumber: number;
  tasks: WorksheetTaskItem[];
}

export interface WorksheetSolutionPage {
  kind: 'solutions';
  pageNumber: number;
  totalPages: number;
  startTaskNumber: number;
  endTaskNumber: number;
  tasks: WorksheetTaskItem[];
}

export interface WorksheetPagePlan {
  exerciseTitle: string;
  level: WorksheetLevel;
  totalTasks: number;
  totalPages: number;
  studentPages: WorksheetStudentPage[];
  solutionPages: WorksheetSolutionPage[];
}
