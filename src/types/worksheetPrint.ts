export type WorksheetLevel = 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';
export type WorksheetCefrLevel = WorksheetLevel;

export type WorksheetExerciseFormatType =
  | 'cloze'
  | 'multiple-choice'
  | 'sentence-order'
  | 'error-correction';

export interface WorksheetTaskItem {
  number: number;
  /** Pure German student task prompt (never includes Arabic, repeated instructions, outer quotes, or solutions). */
  prompt: string;
  /** Pure German exact solution corresponding 1:1 to `number`. */
  solution: string;
  /** Individualized, sentence-specific German explanation (what was wrong + why the solution is right) for the separate solution sheet. */
  explanation?: string;
  /** Optional short Arabic/Darija grammatical help shown only in Studio preview & on the separate solution sheet (never on student sheets). */
  explanationAr?: string;
  /** Optional pedagogical sub-label (e.g. "Zukunft / Plan", "Vermutung", "Nebensatz", "Ersatzinfinitiv"). */
  categoryTag?: string;
  /** Internal structured diff for Error-Correction tasks so explanations name the exact mistake and fix. */
  errorDiff?: {
    wrong: string;
    right: string;
  };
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
  | 'repeated-instruction'
  | 'generic-explanation'
  | 'defective-explanation'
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
  /** Exact badge string, e.g. "Geprüft: 25/25 Aufgaben & Begründungen fehlerfrei". */
  badgeLabel: string;
  checkedAt: string;
}

export interface StudioWorksheetExercise {
  id: string;
  title: string;
  /** Single exercise instruction displayed ONCE above the exercise list (never repeated per task number). */
  instruction?: string;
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
  /** Single exercise instruction printed ONCE above the student tasks. */
  instruction: string;
  level: WorksheetLevel;
  totalTasks: number;
  totalPages: number;
  studentPages: WorksheetStudentPage[];
  solutionPages: WorksheetSolutionPage[];
}
