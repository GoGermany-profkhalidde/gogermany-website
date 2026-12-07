export type LiveCefrLevel = 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';

export type LiveExamProvider = 'telc' | 'goethe' | 'oesd';

export type LiveExamSkill =
  | 'lesen'
  | 'sprachbausteine'
  | 'hoeren'
  | 'schreiben'
  | 'sprechen';

export type LiveLesenPart = 'teil1' | 'teil2' | 'teil3';
export type LiveSprachbausteinePart = 'teil1' | 'teil2';
export type LiveHoerenPart = 'teil1' | 'teil2' | 'teil3';

export interface LiveGenerationMeta {
  seed: string;
  theme: string;
  generatedAt: string;
  model: string;
  /** Official exam duration for this skill/section in minutes (e.g. telc B2 Lesen/SB: 90, Schreiben: 30) */
  officialDurationMinutes?: number;
  /** Official maximum achievable points for this exam part */
  officialMaxPoints?: number;
  /** Official section timing/scoring label (e.g. "Lesen & Sprachbausteine · 90 Min.") */
  officialSectionLabelDe?: string;
  /** Official pass threshold percentage (typically 60%) */
  passThresholdPercent?: number;
  /** Deterministic modular block IDs combined into this generated exam */
  moduleIds?: string[];
  /** True when the exam was dynamically recombined from separate modular building blocks */
  isModularMix?: boolean;
  /** Pool breadth / estimated unique combinations available for this slot */
  poolSize?: number;
}

/* ============================================================================
 * 1. LIVE GRAMMAR TRAINER (A1–C2, 12–15 ITEMS, DE + AR EXPLANATIONS)
 * ============================================================================ */

export interface LiveGrammarItem {
  id: string;
  number: number;
  sentenceWithGap: string;
  options: [string, string, string, string];
  correctAnswer: string;
  explanationDe: string;
  explanationAr: string;
  grammarHintDe: string;
}

export interface LiveGrammarPayload {
  level: LiveCefrLevel;
  topicId: string;
  topicLabel: string;
  title: string;
  introDe: string;
  introAr: string;
  items: LiveGrammarItem[];
  meta: LiveGenerationMeta;
}

/* ============================================================================
 * 2. LIVE EXAM TRAINER (A1–C2 · telc / Goethe / ÖSD · ALL 5 SKILLS)
 * ============================================================================ */

export interface LiveExamTextCard {
  id: string;
  label: string;
  title: string;
  body: string;
}

export interface LiveExamOption {
  key: string;
  label: string;
}

export interface LiveExamQuestion {
  id: string;
  number: number;
  prompt: string;
  targetTextLabel?: string;
  options: LiveExamOption[];
  correctKey: string;
  explanationDe: string;
  explanationAr: string;
}

export interface LiveExamLesenPayload {
  skill: 'lesen';
  provider: LiveExamProvider;
  level: LiveCefrLevel;
  part: LiveLesenPart;
  partTitleDe: string;
  title: string;
  instructionsDe: string;
  instructionsAr: string;
  /** Used in Teil 1 (headings a–j) or Teil 3 (anzeigen/situations reference list) */
  referenceList?: { key: string; text: string }[];
  texts: LiveExamTextCard[];
  questions: LiveExamQuestion[];
  meta: LiveGenerationMeta;
}

export interface LiveExamSprachbausteinePayload {
  skill: 'sprachbausteine';
  provider: LiveExamProvider;
  level: LiveCefrLevel;
  part: LiveSprachbausteinePart;
  partTitleDe: string;
  title: string;
  instructionsDe: string;
  instructionsAr: string;
  textTitle: string;
  /** Text with numbered gaps like [1], [2], ..., [10] */
  clozeText: string;
  /** Word bank for Teil 2 (a–l) */
  wordBank?: { key: string; word: string }[];
  questions: LiveExamQuestion[];
  meta: LiveGenerationMeta;
}

export interface LiveExamHoerenLine {
  speaker: string;
  text: string;
}

export interface LiveExamHoerenPayload {
  skill: 'hoeren';
  provider: LiveExamProvider;
  level: LiveCefrLevel;
  part: LiveHoerenPart;
  partTitleDe: string;
  title: string;
  audioContextDe: string;
  instructionsDe: string;
  instructionsAr: string;
  transcript: LiveExamHoerenLine[];
  questions: LiveExamQuestion[];
  meta: LiveGenerationMeta;
}

export interface LiveExamSchreibenPayload {
  skill: 'schreiben';
  provider: LiveExamProvider;
  level: LiveCefrLevel;
  taskType: string;
  title: string;
  situationDe: string;
  situationAr: string;
  instructionsDe: string;
  register: 'formell' | 'halbformell' | 'informell';
  minWords: number;
  contentPoints: string[];
  redemittel: { category: string; phrases: string[] }[];
  modelSolution: string;
  modelSolutionNotesDe: string;
  meta: LiveGenerationMeta;
}

export interface LiveExamSprechenPart {
  partNumber: 1 | 2 | 3;
  title: string;
  taskDescriptionDe: string;
  taskDescriptionAr: string;
  guidingQuestions: string[];
  redemittel: { de: string; ar: string }[];
  sampleDialogue: { speaker: string; text: string }[];
}

export interface LiveExamSprechenPayload {
  skill: 'sprechen';
  provider: LiveExamProvider;
  level: LiveCefrLevel;
  title: string;
  topicSummaryDe: string;
  parts: LiveExamSprechenPart[];
  meta: LiveGenerationMeta;
}

export type LiveExamPayload =
  | LiveExamLesenPayload
  | LiveExamSprachbausteinePayload
  | LiveExamHoerenPayload
  | LiveExamSchreibenPayload
  | LiveExamSprechenPayload;

/* ============================================================================
 * 3. LIVE AUSBILDUNG & BEWERBUNGS-STUDIO
 * ============================================================================ */

export interface LiveCareerInterviewQuestion {
  id: string;
  questionDe: string;
  tipAr: string;
  sampleAnswerDe: string;
  followUpDe: string;
}

export interface LiveCareerCvSection {
  headingDe: string;
  entries: string[];
}

export interface LiveCareerStudioPayload {
  profession: string;
  targetLevel: LiveCefrLevel;
  applicantName: string;
  companyName: string;
  city: string;
  anschreibenSubject: string;
  anschreibenBody: string;
  anschreibenTipsAr: string;
  lebenslaufProfileDe: string;
  lebenslaufSections: LiveCareerCvSection[];
  interviewQuestions: LiveCareerInterviewQuestion[];
  meta: LiveGenerationMeta;
}
