export type GrammarWorksheetLevel = 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';

export type GrammarVocabTabId = 'generator' | 'A1' | 'A2' | 'B1' | 'B2' | 'vocab';

export type GrammarPrintMode = 'worksheet' | 'solutions' | 'vocab';

export interface GrammarTableColumn {
  key: string;
  label: string;
  tone?: 'default' | 'nominativ' | 'akkusativ' | 'dativ' | 'genitiv' | 'accent';
}

export interface GrammarTableRow {
  cells: string[];
  highlightTone?: 'neutral' | 'blue' | 'amber' | 'emerald' | 'rose' | 'violet';
}

export interface GrammarCompactTable {
  title: string;
  subtitle?: string;
  columns: GrammarTableColumn[];
  rows: GrammarTableRow[];
  quickTip?: string;
}

export interface GrammarFillGap {
  id: string;
  /** Canonical answer shown in the solution key */
  canonicalAnswer: string;
  /** All acceptable answers (case-insensitive trimmed match) */
  acceptedAnswers: string[];
  placeholder?: string;
}

export interface GrammarFillExerciseItem {
  id: number;
  type: 'fill';
  /** Segments around gaps: segments.length === gaps.length + 1 */
  segments: string[];
  gaps: GrammarFillGap[];
  hint?: string;
  explanation: string;
  /** Optional topic tag shown when combining multiple topics in the Baukasten */
  topicTag?: string;
  /** Optional sublevel tag e.g. A1.1, B2.2, C1 */
  sublevelTag?: string;
}

export interface GrammarMcOption {
  key: 'a' | 'b' | 'c';
  label: string;
}

export interface GrammarMcExerciseItem {
  id: number;
  type: 'mc';
  sentenceBefore: string;
  sentenceAfter: string;
  options: [GrammarMcOption, GrammarMcOption, GrammarMcOption];
  correctKey: 'a' | 'b' | 'c';
  explanation: string;
  topicTag?: string;
  sublevelTag?: string;
}

export type GrammarExerciseItem = GrammarFillExerciseItem | GrammarMcExerciseItem;

export interface GrammarWorksheetTopic {
  id: string;
  topicNumber: number;
  level: GrammarWorksheetLevel;
  levelLabel: string;
  title: string;
  subtitle: string;
  tables: GrammarCompactTable[];
  exerciseTitle: string;
  exerciseInstruction: string;
  items: GrammarExerciseItem[];
  /** Optional metadata label for generated worksheets */
  registerBadge?: string;
}

export interface ThematicVocabEntry {
  word: string;
  articleAndPlural: string;
  exampleSentence: string;
}

export interface ThematicVocabList {
  id: string;
  number: number;
  title: string;
  levelBadge: string;
  subtitle: string;
  entries: ThematicVocabEntry[];
}

/** User answers: for fill items, keyed by gap.id; for mc items, keyed by `mc-${item.id}` */
export type GrammarWorksheetAnswers = Record<string, string>;

export interface GrammarGapEvaluation {
  gapId: string;
  userValue: string;
  canonicalAnswer: string;
  isCorrect: boolean;
}

export interface GrammarItemEvaluation {
  itemId: number;
  isCorrect: boolean;
  gapResults?: GrammarGapEvaluation[];
  chosenKey?: string | null;
  correctDisplay: string;
  explanation: string;
}

export interface GrammarWorksheetEvaluation {
  topicId: string;
  correctItems: number;
  totalItems: number;
  percentage: number;
  passed: boolean;
  items: GrammarItemEvaluation[];
}

export type GeneratorExerciseFormat = 'mixed' | 'fill' | 'mc';

export interface GeneratorLevelDefinition {
  level: GrammarWorksheetLevel;
  label: string;
  shortLabel: string;
  sublevels: string[];
  registerLabel: string;
  complexitySummary: string;
}

export interface GeneratorTopicBank {
  id: string;
  level: GrammarWorksheetLevel;
  sublevel: string;
  title: string;
  shortTitle: string;
  category: 'grammatik' | 'wortschatz' | 'stilistik';
  summary: string;
  table: GrammarCompactTable;
  items: GrammarExerciseItem[];
}

export interface GeneratorConfig {
  level: GrammarWorksheetLevel;
  selectedTopicIds: string[];
  sublevelFilter: string; // 'ALL' or e.g. 'A1.1'
  format: GeneratorExerciseFormat;
  count: number;
  seed: number;
}

