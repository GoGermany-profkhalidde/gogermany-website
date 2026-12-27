import type { LehrbuchLevel } from '../types/lehrbuch';

export type ExamProviderId = 'telc' | 'goethe' | 'oesd';

export interface GesamtausgabeDialogueLine {
  speaker: string;
  de: string;
  ar?: string;
}

export interface GesamtausgabeVocabItem {
  term: string;
  forms?: string;
  ar: string;
  darija: string;
  exampleDe: string;
}

export interface GesamtausgabeGrammarTable {
  title: string;
  headers: string[];
  rows: string[][];
}

export interface GesamtausgabeExerciseItem {
  num: string;
  prompt: string;
  options?: string[];
  /** Kurzantwort für das separate Lösungsblatt (NIE in der öffentlichen Schülerausgabe) */
  shortAnswer: string;
  /** 1-Satz-Grammatikbegründung */
  grammarRuleOneSentence: string;
  /** Häufigster Fehler von Lernenden */
  commonMistake: string;
}

export interface GesamtausgabeExerciseBlock {
  id: string;
  title: string;
  instruction: string;
  kind:
    | 'lueckentext'
    | 'multiple-choice'
    | 'richtig-falsch'
    | 'satzbau'
    | 'formular'
    | 'produktion'
    | 'zuordnung';
  items: GesamtausgabeExerciseItem[];
}

export interface GesamtausgabeChapter {
  id: string;
  /** Fortlaufende Kapitelnummer 1–16 über alle 6 Bände */
  chapterNumber: number;
  bandNumber: number;
  level: LehrbuchLevel;
  title: string;
  subtitle: string;
  isFreeSample: boolean;
  grammarFocus: string[];
  exerciseTypes: string[];
  examReference: string;
  introDe: string;
  introAr: string;
  darijaBridgeTitle: string;
  darijaBridgeDe: string;
  darijaBridgeAr: string;
  learningGoals: string[];
  dialogueTitle: string;
  dialogue: GesamtausgabeDialogueLine[];
  vocabulary: GesamtausgabeVocabItem[];
  grammarTitle: string;
  grammarExplanationDe: string;
  grammarExplanationAr: string;
  grammarFormula: string;
  grammarTable: GesamtausgabeGrammarTable;
  stolperfallen: Array<{ wrong: string; right: string; note: string }>;
  exerciseBlocks: GesamtausgabeExerciseBlock[];
  examBridge: {
    examName: string;
    speakingTaskDe: string;
    speakingTaskAr: string;
    speakingChecklist: string[];
    writingTaskDe: string;
    writingTaskAr: string;
    writingChecklist: string[];
    examTips: string[];
  };
}

export interface GesamtausgabeExamSection {
  durationMinutes: number;
  title: string;
  instructionDe: string;
  instructionAr: string;
  readingPassage?: string;
  tasks: Array<{
    num: string;
    prompt: string;
    options?: string[];
    shortAnswer: string;
    grammarRuleOneSentence: string;
    commonMistake: string;
  }>;
}

export interface GesamtausgabeExamWritingSection {
  durationMinutes: number;
  title: string;
  taskDe: string;
  taskAr: string;
  checklist: string[];
  modelOutlineDe: string;
}

export interface GesamtausgabeExamSpeakingSection {
  durationMinutes: number;
  title: string;
  impulses: Array<{
    part: string;
    promptDe: string;
    promptAr: string;
    redemittel: string[];
  }>;
}

export interface GesamtausgabeExamModule {
  level: LehrbuchLevel;
  bandNumber: number;
  title: string;
  subtitleDe: string;
  subtitleAr: string;
  providers: ExamProviderId[];
  examFormatsLabel: string;
  totalDurationMinutes: number;
  maxPoints: number;
  lesen: GesamtausgabeExamSection;
  sprachbausteine: GesamtausgabeExamSection;
  schreiben: GesamtausgabeExamWritingSection;
  sprechen: GesamtausgabeExamSpeakingSection;
}

export interface GesamtausgabeVolume {
  bandNumber: number;
  level: LehrbuchLevel;
  title: string;
  shortTitle: string;
  subtitleDe: string;
  subtitleAr: string;
  examFocus: string;
  status: 'free-sample' | 'course-unlocked';
  statusLabelDe: string;
  statusLabelAr: string;
  chapters: GesamtausgabeChapter[];
  examModule: GesamtausgabeExamModule;
}
