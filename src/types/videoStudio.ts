export type VideoLessonLevel = 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';

export type VideoAspectRatio = '16:9' | '9:16';

export type VideoSpeechRate = 0.95 | 0.8;

export type VideoSceneType = 'intro' | 'grammar' | 'examples' | 'exam-tip' | 'quiz';

export type VideoHighlightColor = 'gold' | 'emerald' | 'sky' | 'rose';

export interface VideoExampleSentence {
  id: string;
  prefixDe: string;
  highlightDe: string;
  suffixDe: string;
  fullDe: string;
  highlightColor: VideoHighlightColor;
  noteDe?: string;
  ar: string;
}

export interface VideoQuizQuestion {
  questionDe: string;
  questionAr: string;
  options: string[];
  correctIndex: number;
  explanationDe: string;
  explanationAr: string;
}

export interface VideoIntroScene {
  headlineDe: string;
  taglineDe: string;
  narrationDe: string[];
  explanationAr: string;
}

export interface VideoGrammarScene {
  headingDe: string;
  formulaDe: string;
  rulePointsDe: string[];
  narrationDe: string[];
  explanationAr: string;
}

export interface VideoExamplesScene {
  headingDe: string;
  sentences: VideoExampleSentence[];
  explanationAr: string;
}

export interface VideoExamTipScene {
  examBadgeDe: string;
  tipTitleDe: string;
  tipBodyDe: string;
  mistakeDe: string;
  correctDe: string;
  narrationDe: string[];
  explanationAr: string;
}

export interface VideoStudioLesson {
  id: string;
  level: VideoLessonLevel;
  titleDe: string;
  titleAr: string;
  subtitleDe: string;
  subtitleAr: string;
  durationLabel: string;
  source: 'starter' | 'ai-generated';
  published: boolean;
  intro: VideoIntroScene;
  grammar: VideoGrammarScene;
  examples: VideoExamplesScene;
  examTip: VideoExamTipScene;
  quiz: VideoQuizQuestion;
  /** Optional custom Prof. Khalid voice recording/upload (data URL) per scene */
  sceneAudio?: Partial<Record<VideoSceneType, string>>;
  createdAt?: string;
  updatedAt?: string;
}

export interface VideoNarrationStep {
  sceneIndex: number;
  sceneType: VideoSceneType;
  stepIndex: number;
  textDe: string;
  exampleIndex?: number;
  fallbackDurationMs: number;
}
