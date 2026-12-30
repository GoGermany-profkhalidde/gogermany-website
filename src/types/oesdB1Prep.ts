export type OesdB1PrepMainTab = 'modelltests' | 'training';

export type OesdB1PrepTestId = 'b1-test-1' | 'b1-test-2' | 'b1-test-3' | 'b1-test-4';

export type OesdB1PrepSkillId = 'lesen' | 'hoeren' | 'schreiben' | 'sprechen';

export type OesdB1TrainingSubTab =
  | 'strategien'
  | 'wortschatz'
  | 'grammatik'
  | 'redemittel'
  | 'dach'
  | 'loesungen';

export interface OesdB1PrepQuestion {
  id: string;
  number: number;
  prompt: string;
  options: Array<{ key: string; label: string }>;
  correctKey: string;
  explanationDe: string;
}

export interface OesdB1PrepReadingPart {
  partNumber: 1 | 2 | 3 | 4 | 5;
  title: string;
  instruction: string;
  textHeading: string;
  paragraphs: string[];
  questions: OesdB1PrepQuestion[];
}

export interface OesdB1PrepListeningPart {
  partNumber: 1 | 2 | 3 | 4;
  title: string;
  instruction: string;
  situation: string;
  transcriptTitle: string;
  transcriptLines: Array<{ speaker: string; text: string }>;
  questions: OesdB1PrepQuestion[];
}

export interface OesdB1PrepWritingTask {
  taskNumber: 1 | 2 | 3;
  title: string;
  targetWords: number;
  durationHint: string;
  situation: string;
  points: string[];
  modelAnswer: string;
}

export interface OesdB1PrepSpeakingPart {
  partNumber: 1 | 2 | 3;
  title: string;
  durationHint: string;
  situation: string;
  bulletPoints: string[];
  usefulPhrases: string[];
  sampleDialogue: Array<{ speaker: string; text: string }>;
}

export interface OesdB1PrepModelTest {
  id: OesdB1PrepTestId;
  testNumber: 1 | 2 | 3 | 4;
  title: string;
  subtitle: string;
  topicsSummary: string;
  readingParts: OesdB1PrepReadingPart[];
  listeningParts: OesdB1PrepListeningPart[];
  writingTasks: OesdB1PrepWritingTask[];
  speakingParts: OesdB1PrepSpeakingPart[];
}

export interface OesdB1PrepStrategyItem {
  id: string;
  skill: OesdB1PrepSkillId;
  skillLabel: string;
  duration: string;
  coreTips: string[];
  commonPitfalls: string[];
  checklist: string[];
}

export interface OesdB1PrepTrainingQuizItem {
  id: string;
  number: number;
  topicTag: string;
  prompt: string;
  options: Array<{ key: string; label: string }>;
  correctKey: string;
  explanationDe: string;
}

export interface OesdB1PrepVocabTopic {
  id: string;
  title: string;
  titleAr: string;
  isExcerpt?: boolean;
  excerptHint?: string;
  keyWords: Array<{ de: string; ar: string; example: string }>;
  exercises: OesdB1PrepTrainingQuizItem[];
}

export interface OesdB1PrepGrammarUnit {
  id: string;
  title: string;
  ruleSummaryDe: string;
  examples: string[];
  isExcerpt?: boolean;
  exercises: OesdB1PrepTrainingQuizItem[];
}

export interface OesdB1PrepRedemittelGroup {
  id: string;
  category: 'schreiben' | 'sprechen';
  title: string;
  subtitle: string;
  phrases: Array<{ de: string; ar: string; usageHint: string }>;
}

export interface OesdB1PrepDachEntry {
  id: string;
  topic: string;
  de: string;
  at: string;
  ch: string;
  meaningAr: string;
  exampleSentence: string;
}

export interface OesdB1PrepTrainingTranscript {
  id: string;
  title: string;
  context: string;
  isExcerpt?: boolean;
  lines: Array<{ speaker: string; text: string }>;
}

export interface OesdB1PrepUserAnswers {
  reading: Record<string, string>;
  listening: Record<string, string>;
  writing: Record<string, string>;
}

export interface OesdB1PrepGradeResult {
  earned: number;
  total: number;
  percent: number;
  passed: boolean;
  details: Record<string, { selected: string; correct: string; isCorrect: boolean }>;
}
