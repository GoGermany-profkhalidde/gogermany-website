export type UnifiedExamProvider = 'telc' | 'goethe' | 'oesd';
export type UnifiedExamLevel = 'A1' | 'A2' | 'B1' | 'B2';
export type UnifiedExamTabId =
  | 'lesen'
  | 'sprachbausteine'
  | 'hoeren'
  | 'schreiben'
  | 'sprechen';

export type ExamThemeDomain =
  | 'gesundheit'
  | 'arbeit'
  | 'wohnen'
  | 'umwelt'
  | 'digitalisierung'
  | 'bildung';

export interface UnifiedTextCard {
  id: string;
  label: string; // e.g. "Text 1", "Text 2"
  title: string;
  body: string;
}

export interface UnifiedQuestionOption {
  key: string; // 'a' | 'b' | 'c' | 'richtig' | 'falsch'
  label: string;
}

export interface UnifiedObjectiveQuestion {
  id: string;
  number: number;
  targetTextId?: string; // for "Zum Text ↑" jump
  targetTextLabel?: string; // e.g. "Text 1"
  prompt: string;
  options: UnifiedQuestionOption[];
  correctKey: string;
  explanationDe: string;
  explanationAr: string;
  evidenceQuote?: string;
}

export interface UnifiedReadingSection {
  instructionsDe: string;
  texts: UnifiedTextCard[];
  questions: UnifiedObjectiveQuestion[];
}

export interface UnifiedListeningLine {
  id: string;
  speaker: string;
  text: string;
}

export interface UnifiedListeningSection {
  instructionsDe: string;
  audioTitle: string;
  audioDurationLabel: string;
  transcript: UnifiedListeningLine[];
  questions: UnifiedObjectiveQuestion[];
}

export interface UnifiedWritingRedemittelGroup {
  category: string;
  phrases: string[];
}

export interface UnifiedWritingSection {
  taskType: string; // e.g. "Beschwerdebrief", "Formelle E-Mail", "Bewerbung", "Forumsbeitrag"
  title: string;
  situation: string;
  instructionsDe: string;
  register: 'formell' | 'halbformell' | 'informell';
  minWords: number;
  contentPoints: string[];
  redemittel: UnifiedWritingRedemittelGroup[];
  modelSolution: string;
  modelSolutionNotesDe: string;
}

export interface UnifiedSpeakingPartSheet {
  partNumber: 1 | 2 | 3;
  title: string; // e.g. "Teil 1: Präsentation / Kontaktaufnahme"
  subtitle: string;
  taskDescription: string;
  exampleTopics: string[];
  guidingQuestions: string[];
  redemittel: { de: string; ar: string }[];
  sampleDialogue: { speaker: string; text: string }[];
}

export interface UnifiedSpeakingSection {
  instructionsDe: string;
  parts: [
    UnifiedSpeakingPartSheet,
    UnifiedSpeakingPartSheet,
    UnifiedSpeakingPartSheet,
  ];
}

export interface UnifiedExamThemeSet {
  id: string;
  setNumber: number;
  provider: UnifiedExamProvider;
  level: UnifiedExamLevel;
  domain: ExamThemeDomain;
  domainLabelDe: string;
  title: string;
  subtitleDe: string;
  officialDurationMinutes: number;
  isCustomAdmin?: boolean;
  lesen: UnifiedReadingSection;
  sprachbausteine?: UnifiedReadingSection;
  hoeren: UnifiedListeningSection;
  schreiben: UnifiedWritingSection;
  sprechen: UnifiedSpeakingSection;
}

export interface SavedVocabItem {
  id: string;
  word: string;
  translationAr: string;
  explanationDe: string;
  level: UnifiedExamLevel;
  sourceSetTitle: string;
  savedAt: string;
}

export interface UnifiedWritingEvalResult {
  wordCount: number;
  minWords: number;
  scorePercent: number;
  passed: boolean;
  cefrEstimate: string;
  summaryDe: string;
  summaryAr: string;
  criteria: {
    labelDe: string;
    score: number;
    maxScore: number;
    feedbackDe: string;
  }[];
  tipsDe: string[];
  source: 'ai' | 'rubric';
}
