export type OesdB1ModuleId = 'lesen' | 'hoeren' | 'schreiben' | 'sprechen';

export type OesdB1PartKey = 'teil1' | 'teil2' | 'teil3' | 'teil4';

export type OesdB1PartFilter = 'all' | OesdB1PartKey;

export type OesdB1StatusFilter =
  | 'all'
  | 'not_started'
  | 'completed'
  | 'not-started'
  | 'in-progress'
  | 'mastered';

export interface OesdB1CompletionRecord {
  completedAtIso: string;
  correctCount: number;
  totalCount: number;
  percent: number;
}

export type OesdB1CompletionMap = Record<string, OesdB1CompletionRecord>;

export interface OesdB1ModuleMeta {
  id: OesdB1ModuleId;
  labelDe: string;
  labelAr: string;
  officialDurationDe: string;
  summaryDe: string;
  partFormats: Record<
    OesdB1PartKey,
    { labelDe: string; shortFormatDe: string; durationHintMin: number }
  >;
}

export interface OesdB1TopicSeed {
  id: string;
  /** Global sequential index 1..82 */
  number: number;
  /** 1-based index within its Teil (e.g. 1..23 for Teil 1, 1..17 for Teil 2, etc.) */
  partIndex: number;
  part: OesdB1PartKey;
  partNumber: 1 | 2 | 3 | 4;
  titleDe: string;
  titleAr: string;
  categoryDe: string;
  focusDe: string;
  keywords: string[];
  /** Explicit 1:1 exercise preview image path (e.g. /images/exercises/{id}.webp or bundled local asset) */
  image?: string;
}

export interface OesdB1TopicCard extends OesdB1TopicSeed {
  module: OesdB1ModuleId;
  partLabelDe: string;
  taskFormatDe: string;
  durationHintMin: number;
  /** Explicit resolved 1:1 preview image path for this exercise */
  image: string;
  /** First set of each part (partIndex === 1) is permanently free to test. */
  isFreeSample: boolean;
  /** Clean GoGermany badge shown on non-free cards. */
  showGoGermanyBadge: boolean;
  /** Unlocked for guests on free starter sets, and unlocked for all 82 sets for approved members. */
  isUnlocked: boolean;
  /** Completion record if the learner has evaluated this exercise. */
  completion?: OesdB1CompletionRecord;
}

export interface OesdB1PartFilterCounts {
  all: number;
  teil1: number;
  teil2: number;
  teil3: number;
  teil4: number;
}

export type OesdB1WorksheetTaskType =
  | 'richtig_falsch'
  | 'multiple_choice'
  | 'zuordnung'
  | 'ja_nein'
  | 'schreibauftrag'
  | 'sprechauftrag';

export interface OesdB1WorksheetPassage {
  label: string;
  title: string;
  body: string;
}

export interface OesdB1WorksheetTaskItem {
  number: number;
  prompt: string;
  taskType: OesdB1WorksheetTaskType;
  options: string[];
  points: number;
}

export interface OesdB1WorksheetSolutionItem {
  number: number;
  correctAnswer: string;
  explanationDe: string;
  explanationAr: string;
  evidenceQuote?: string;
}

export interface OesdB1GeneratedWorksheet {
  worksheetId: string;
  generatedAtIso: string;
  examStandard: 'ÖSD Zertifikat B1 (ZB1)';
  module: OesdB1ModuleId;
  moduleLabelDe: string;
  part: OesdB1PartKey;
  partLabelDe: string;
  topicId: string;
  topicTitleDe: string;
  topicTitleAr: string;
  formatLabelDe: string;
  durationMinutes: number;
  maxPoints: number;
  instructionsDe: string;
  instructionsAr: string;
  stimulusHeading: string;
  contextNoteDe: string;
  passages: OesdB1WorksheetPassage[];
  guidelinePoints: string[];
  usefulPhrases: string[];
  tasks: OesdB1WorksheetTaskItem[];
  solutionSheet: {
    sheetTitleDe: string;
    answers: OesdB1WorksheetSolutionItem[];
    audioTranscript?: string;
    modelAnswerDe?: string;
    assessmentCriteriaDe: string[];
    examTipDe: string;
    examTipAr: string;
  };
}

export interface OesdB1WorksheetRequest {
  module: OesdB1ModuleId;
  part: OesdB1PartKey;
  topicId: string;
  topicTitleDe: string;
  topicTitleAr: string;
  categoryDe: string;
  focusDe: string;
  taskFormatDe: string;
  variantSeed?: string;
}
