export type LehrbuchLevel = 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';

export interface LehrbuchDialogueLine {
  speaker: string;
  de: string;
  ar: string;
}

export interface LehrbuchVocabItem {
  term: string;
  forms?: string;
  exampleDe: string;
  ar: string;
}

export interface LehrbuchPhraseItem {
  de: string;
  ar: string;
  context?: string;
}

export interface LehrbuchStolperfalle {
  wrong: string;
  correct: string;
  tipDe: string;
}

export interface LehrbuchGrammarTable {
  title: string;
  headers: string[];
  rows: string[][];
}

export type LehrbuchExerciseKind =
  | 'lueckentext'
  | 'auswahl'
  | 'satzbau'
  | 'fehlerkorrektur'
  | 'umformung';

export interface LehrbuchExerciseItem {
  num: string;
  prompt: string;
  options?: string[];
  answer: string;
  explanation: string;
}

export interface LehrbuchExerciseBlock {
  id: string;
  title: string;
  kind: LehrbuchExerciseKind;
  instruction: string;
  wordBank?: string[];
  items: LehrbuchExerciseItem[];
}

export interface LehrbuchExamBridge {
  examName: string;
  speakingTaskDe: string;
  speakingTaskAr: string;
  speakingChecklist: string[];
  writingTaskDe: string;
  writingTaskAr: string;
  writingChecklist: string[];
  examTips: string[];
}

export interface LehrbuchChapter {
  id: string;
  level: LehrbuchLevel;
  bandNumber: number;
  chapterNumber: number;
  title: string;
  subtitle: string;
  // A. Einstieg & Dialog (+ zweisprachige DE/AR-Kurzbrücke)
  introDe: string;
  introAr: string;
  learningGoals: string[];
  dialogueTitle: string;
  dialogue: LehrbuchDialogueLine[];
  // B. Wortschatz, Kollokationen & Redemittel
  vocabulary: LehrbuchVocabItem[];
  collocations: string[];
  phrases: LehrbuchPhraseItem[];
  // C. Grammatik im Kontext (+ Stolperfallen)
  grammarTitle: string;
  grammarExplanationDe: string;
  grammarExplanationAr: string;
  grammarFormula: string;
  grammarTable: LehrbuchGrammarTable;
  stolperfallen: LehrbuchStolperfalle[];
  // D. Übungsteil (20–25 Aufgaben, OHNE Lösungen im Schülerteil)
  exerciseBlocks: LehrbuchExerciseBlock[];
  // E. Sprechen, Schreiben & Prüfungsbezug
  examBridge: LehrbuchExamBridge;
  importedSource?: string;
  updatedAt?: string;
}

export interface LehrbuchAppendixVerbRow {
  infinitiv: string;
  praesens3: string;
  praeteritum: string;
  perfekt: string;
  ar: string;
  note?: string;
}

export interface LehrbuchAppendixModelTestItem {
  num: string;
  part: string;
  prompt: string;
  options?: string[];
  answer: string;
  explanation: string;
}

export interface LehrbuchAppendixModelTest {
  title: string;
  examFormat: string;
  durationMinutes: number;
  maxPoints: number;
  readingTitle: string;
  readingText: string;
  items: LehrbuchAppendixModelTestItem[];
  writingPromptDe: string;
  speakingPromptDe: string;
}

export interface LehrbuchBandAppendix {
  grammarTables: LehrbuchGrammarTable[];
  verbListTitle: string;
  verbListHeaders: string[];
  verbList: LehrbuchAppendixVerbRow[];
  modelTest: LehrbuchAppendixModelTest;
}

export interface LehrbuchVolume {
  level: LehrbuchLevel;
  bandNumber: number;
  title: string;
  subtitle: string;
  targetDescription: string;
  examFocus: string;
  chapters: LehrbuchChapter[];
  appendix: LehrbuchBandAppendix;
}

export type LehrbuchPrintScope = 'chapter' | 'appendix';
export type LehrbuchPrintMode = 'student' | 'solutions';
