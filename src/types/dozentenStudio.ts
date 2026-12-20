export type DozentenLevel = 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';
export type DozentenSupportLang = 'de' | 'ar' | 'fr';
export type DozentenSheetCount = 1 | 2 | 3 | 4;
export type DozentenExerciseCount = 10 | 15 | 20 | 25 | 30 | 36 | 45 | 50 | 60 | 65 | 75 | 100;

export type DozentenExerciseType =
  | 'lueckentext'
  | 'satzbau'
  | 'multiple-choice'
  | 'fehlerkorrektur'
  | 'umformung'
  | 'dialog'
  | 'schreib-sprech';

export type DozentenCategoryKey = 'A' | 'B' | 'C';

export type DozentenVerbListId =
  | 'starke-verben'
  | 'kasusergaenzungen'
  | 'verben-praepositionen'
  | 'adjektive-praepositionen';

export interface DozentenTopicItem {
  id: string;
  label: string;
  groupId: string;
  groupTitle: string;
  category: DozentenCategoryKey;
  recommendedLevels: DozentenLevel[];
  keywords?: string[];
  parentTopic?: string;
}

export interface DozentenTopicGroup {
  id: string;
  category: DozentenCategoryKey;
  title: string;
  subtitle: string;
  topics: DozentenTopicItem[];
}

export interface StrongVerbEntry {
  id: string;
  infinitiv: string;
  praesens3: string;
  praeteritum: string;
  perfekt: string;
  hilfsverb: 'haben' | 'sein' | 'haben/sein';
  bedeutungDe: string;
  bedeutungAr: string;
  bedeutungFr: string;
  level: DozentenLevel;
}

export interface VerbCaseEntry {
  id: string;
  verb: string;
  kasus: 'Nominativ' | 'Akkusativ' | 'Dativ' | 'Dativ + Akkusativ' | 'Genitiv';
  beispiel: string;
  bedeutungAr: string;
  bedeutungFr: string;
  level: DozentenLevel;
}

export interface VerbPrepEntry {
  id: string;
  verb: string;
  praeposition: string;
  kasus: 'Akkusativ' | 'Dativ';
  fragewortSache: string;
  fragewortPerson: string;
  beispiel: string;
  bedeutungAr: string;
  bedeutungFr: string;
  level: DozentenLevel;
}

export interface AdjPrepEntry {
  id: string;
  adjektiv: string;
  praeposition: string;
  kasus: 'Akkusativ' | 'Dativ';
  beispiel: string;
  bedeutungAr: string;
  bedeutungFr: string;
  level: DozentenLevel;
}

export type DozentenPrintMode = 'complete' | 'student' | 'worksheets' | 'solutions';

export interface DozentenGenerateRequest {
  topic: string;
  categoryLabel: string;
  level: DozentenLevel;
  focusTense?: string;
  supportLang: DozentenSupportLang;
  includeLesson: boolean;
  includeExercises: boolean;
  includeSolutions: boolean;
  sheetCount?: DozentenSheetCount;
  exerciseCount: DozentenExerciseCount;
  exerciseMode: 'mixed' | 'selected';
  exerciseTypes: DozentenExerciseType[];
  customNotes?: string;
  selectedListItems?: string[];
}

export interface DozentenRuleStep {
  stepNumber: number;
  title: string;
  explanationDe: string;
  explanationSupport?: string;
  formula?: string;
  signalWords?: string[];
}

export interface DozentenGrammarTable {
  title: string;
  headers: string[];
  rows: string[][];
}

export interface DozentenMistakeNote {
  wrong: string;
  correct: string;
  tipDe: string;
  tipSupport?: string;
}

export interface DozentenExampleSentence {
  german: string;
  highlight?: string;
  translationSupport?: string;
  grammarNote?: string;
}

export interface DozentenDetailedUsageExample {
  sentence: string;
  contextNote?: string;
  translationSupport?: string;
}

export interface DozentenDetailedUsage {
  meaningTitle: string;
  meaningSupport?: string;
  examples: DozentenDetailedUsageExample[];
}

export interface DozentenDetailedSection {
  heading: string;
  summaryDe?: string;
  summarySupport?: string;
  usages: DozentenDetailedUsage[];
}

export interface DozentenSpecialCase {
  title: string;
  explanationDe: string;
  explanationSupport?: string;
  examples: string[];
}

export interface DozentenLessonPart {
  introDe: string;
  introSupport?: string;
  learningGoals: string[];
  rules: DozentenRuleStep[];
  tables: DozentenGrammarTable[];
  detailedSections?: DozentenDetailedSection[];
  specialCases?: DozentenSpecialCase[];
  merksaetze: string[];
  typicalMistakes: DozentenMistakeNote[];
  examples: DozentenExampleSentence[];
}

export type DozentenBlockLayout =
  | 'wordbank'
  | 'lueckentext-double-gap'
  | 'lueckentext-context'
  | 'table-transform'
  | 'table-build'
  | 'standard';

export interface DozentenExerciseItem {
  number: number;
  type: DozentenExerciseType;
  typeLabel: string;
  instruction: string;
  prompt: string;
  options?: string[];
  hint?: string;
  answer: string;
  explanation: string;
  /** Optional exercise block grouping ("A)", "B)", "C)", "D)" / "Übung 1", ...) with one shared instruction */
  blockNumber?: number;
  blockPart?: 'A' | 'B' | 'C' | 'D';
  blockLayout?: DozentenBlockLayout;
  blockTitle?: string;
  blockInstruction?: string;
  /** Alphabetically sorted word bank (10–12 entries) stored on first item of Wortkasten blocks (A / C) */
  blockWordBank?: string[];
  /** Column headers for optional structured tables */
  blockTableColumns?: string[];
  /** Completely filled model example row ("Bsp.") shown as row 1 of structured tables */
  blockExampleRow?: string[];
  /** Optional per-column solution breakdown for structured tables */
  answerColumns?: string[];
  itemNumberInBlock?: number;
}

export interface DozentenExerciseBlock {
  blockNumber: number;
  partLabel?: 'A' | 'B' | 'C' | 'D';
  layout?: DozentenBlockLayout;
  blockTitle: string;
  instruction: string;
  typeLabel: string;
  wordBank?: string[];
  tableColumns?: string[];
  exampleRow?: string[];
  items: DozentenExerciseItem[];
}

export interface DozentenWorksheetQuestion {
  num: string;
  text: string;
  answer: string;
  explanation?: string;
}

export interface DozentenWorksheetSheet {
  sheetNumber: number;
  totalSheets: number;
  subtopic?: string;
  title: string;
  rangeLabel: string;
  instruction: string;
  wordBank: string[];
  questions: DozentenWorksheetQuestion[];
}

export type DozentenReviewStatus = 'draft' | 'approved';

export interface DozentenStudioLesson {
  id: string;
  title: string;
  topic: string;
  subtopic?: string;
  categoryLabel: string;
  level: DozentenLevel;
  reviewStatus?: DozentenReviewStatus;
  supportLang: DozentenSupportLang;
  includeLesson: boolean;
  includeExercises: boolean;
  includeSolutions: boolean;
  exerciseCount: number;
  exerciseTypes: DozentenExerciseType[];
  lessonPart?: DozentenLessonPart;
  sheets?: DozentenWorksheetSheet[];
  exercises: DozentenExerciseItem[];
  rawFallbackText?: string;
  fallbackNotice?: string;
  createdAt: string;
  updatedAt: string;
}
