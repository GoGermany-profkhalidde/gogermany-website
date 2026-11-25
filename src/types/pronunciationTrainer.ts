export type PronunciationCategoryId =
  | 'a1-grundlagen'
  | 'a2-alltag'
  | 'b1-b2-pruefung'
  | 'pflege-beruf'
  | 'phonetik-laute';

export type PronunciationLevel = 'A1' | 'A2' | 'B1' | 'B2';

export type PhoneticSoundKey =
  | 'umlaute'
  | 'ch-ich'
  | 'ch-ach'
  | 'r-laut'
  | 'sch-sp-st'
  | 'z-ts'
  | 'ei-eu-au'
  | 'komposita';

export interface PronunciationExercise {
  id: string;
  category: PronunciationCategoryId;
  level: PronunciationLevel;
  topicDe: string;
  topicAr: string;
  germanText: string;
  /** Stress markers wrapped in **...** for emphasized syllables */
  stressMarkedText: string;
  ipa: string;
  translationAr: string;
  translationFr: string;
  translationDarija: string;
  focusSounds: PhoneticSoundKey[];
  specificTipDe: string;
  specificTipAr: string;
  specificTipFr: string;
}

export interface PronunciationCategoryMeta {
  id: PronunciationCategoryId;
  labelDe: string;
  shortLabelDe: string;
  labelAr: string;
  labelFr: string;
  levelRange: string;
  descriptionDe: string;
}

export interface PhoneticSoundGuide {
  key: PhoneticSoundKey;
  symbol: string;
  titleDe: string;
  explanationDe: string;
  explanationAr: string;
  explanationFr: string;
  examplePair: string;
}

export type WordMatchStatus = 'correct' | 'wrong' | 'missing';

export interface WordDiffItem {
  targetWord: string;
  spokenWord?: string;
  status: WordMatchStatus;
  similarity: number;
}

export type PronunciationScoreTier = 'excellent' | 'good' | 'practice';

export interface PronunciationEvaluationResult {
  score: number;
  tier: PronunciationScoreTier;
  spokenTranscript: string;
  targetText: string;
  wordDiffs: WordDiffItem[];
  matchedCount: number;
  totalTargetWords: number;
  triggeredSoundKeys: PhoneticSoundKey[];
  feedbackDe: string;
  feedbackAr: string;
  feedbackFr: string;
}

export interface PronunciationSentenceProgress {
  bestScore: number;
  attempts: number;
  lastPracticedAt: string;
}

export type PronunciationProgressMap = Record<string, PronunciationSentenceProgress>;
