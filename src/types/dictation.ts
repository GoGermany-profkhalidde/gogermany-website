export type DictationLevel = 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';

export type DictationStarterLevel = 'A1' | 'A2' | 'B1' | 'B2';

export interface DictationExercise {
  id: string;
  level: DictationLevel;
  titleDe: string;
  titleAr: string;
  germanText: string;
  arabicTranslation: string;
  tipDe: string;
  tipAr: string;
  customAudioDataUrl?: string;
  published: boolean;
  source: 'starter' | 'custom';
  createdAt?: string;
  updatedAt?: string;
}

export type DictationDiffStatus =
  | 'correct'
  | 'case-error'
  | 'spelling-error'
  | 'missing'
  | 'extra';

export interface DictationWordDiffItem {
  status: DictationDiffStatus;
  expected?: string;
  actual?: string;
}

export interface DictationEvaluationResult {
  percentage: number;
  totalExpectedWords: number;
  correctWords: number;
  caseErrors: number;
  spellingErrors: number;
  missingWords: number;
  extraWords: number;
  items: DictationWordDiffItem[];
  feedbackDe: string;
  feedbackAr: string;
}
