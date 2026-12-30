export type PlacementPdfSourceId = 'schneider' | 'sicher';

export type PlacementTestModeId =
  | 'compact-a1-b2'
  | 'full-schneider'
  | 'full-sicher';

export type PlacementCefrLevel = 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';

export type PlacementSubBandId =
  | 'A1'
  | 'A2'
  | 'B1'
  | 'B1+'
  | 'B2'
  | 'B2.1'
  | 'B2.2'
  | 'C1'
  | 'C2';

export type PlacementSkillCategory = 'Wortschatz / Lesen' | 'Grammatik';

export interface PlacementPdfQuestion {
  id: string;
  source: PlacementPdfSourceId;
  sourceNumber: number;
  cefr: PlacementCefrLevel;
  subBand: PlacementSubBandId;
  category: PlacementSkillCategory;
  promptDe: string;
  options: readonly [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanationDe: string;
  explanationAr: string;
}

export type PlacementPdfAnswerValue = 0 | 1 | 2 | 3 | 'skipped';

export type PlacementPdfAnswerMap = Record<string, PlacementPdfAnswerValue>;

export interface PlacementPdfProgress {
  totalQuestions: number;
  answeredCount: number;
  skippedCount: number;
  completedCount: number;
  remainingCount: number;
  progressPercent: number;
}

export interface PlacementPdfBandStats {
  bandKey: string;
  labelDe: string;
  labelAr: string;
  cefr: PlacementCefrLevel;
  total: number;
  answeredCount: number;
  skippedCount: number;
  correctCount: number;
  wrongCount: number;
  scorePercent: number;
  thresholdPercent: number;
  mastered: boolean;
}

export interface PlacementPdfMistakeItem {
  questionNumber: number;
  question: PlacementPdfQuestion;
  userAnswer: PlacementPdfAnswerValue | undefined;
  status: 'wrong' | 'skipped' | 'unanswered';
}

export interface PlacementPdfEvaluation {
  mode: PlacementTestModeId;
  modeTitleDe: string;
  modeTitleAr: string;
  includeC1Block: boolean;
  totalQuestions: number;
  answeredCount: number;
  skippedCount: number;
  totalCorrect: number;
  totalWrong: number;
  overallScorePercent: number;
  bandStats: PlacementPdfBandStats[];
  recommendedLevel: PlacementCefrLevel;
  recommendedBandLabelDe: string;
  recommendedTitleDe: string;
  recommendedTitleAr: string;
  summaryDe: string;
  summaryAr: string;
  courseTipDe: string;
  courseTipAr: string;
  examTipDe: string;
  examTipAr: string;
  mistakes: PlacementPdfMistakeItem[];
}
