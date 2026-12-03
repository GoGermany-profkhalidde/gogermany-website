import type { DozentenLevel } from './dozentenStudio';

export type ExamInstitute = 'telc Deutsch' | 'Goethe-Zertifikat' | 'ÖSD';

export type ExamPrintMode = 'student' | 'teacher';

export type ExamGenerationChunkPart = 1 | 2 | 3;

export type ExamApiErrorCode =
  | 'MISSING_API_KEY'
  | 'INVALID_API_KEY'
  | 'RATE_LIMITED'
  | 'UPSTREAM_OVERLOADED'
  | 'TIMEOUT'
  | 'NETWORK_OFFLINE'
  | 'SERVER_UNREACHABLE'
  | 'AUTH_REQUIRED'
  | 'INVALID_INPUT'
  | 'UPSTREAM_ERROR';

export interface DozentenExamGenerateRequest {
  institute: ExamInstitute;
  level: DozentenLevel;
  title: string;
  sourceText?: string;
}

export interface DozentenExamChunkRequest extends DozentenExamGenerateRequest {
  part: ExamGenerationChunkPart;
}

export interface ExamGenerationProgress {
  currentStep: ExamGenerationChunkPart;
  totalSteps: 3;
  completedSteps: ExamGenerationChunkPart[];
  percent: number;
  label: string;
  sublabel?: string;
  retryNote?: string;
}

export interface ExamOfficialSpec {
  institute: ExamInstitute;
  level: DozentenLevel;
  examFullName: string;
  sprachbausteineTitle: string;
  readingMinutes: number;
  readingPoints: number;
  sprachbausteineMinutes: number;
  sprachbausteinePoints: number;
  listeningMinutes: number;
  listeningPoints: number;
  writingMinutes: number;
  writingPoints: number;
  speakingMinutes: number;
  speakingPoints: number;
  totalMinutes: number;
  totalPoints: number;
  passingPoints: number;
  articleWordRange: string;
  writingMinWords: number;
}

export interface ExamReadingHeadline {
  key: string; // 'a' .. 'j'
  text: string;
}

export interface ExamReadingPart1Text {
  number: number; // 1..5
  text: string;
  correctHeadline: string; // 'a' .. 'j'
}

export interface ExamReadingPart2Question {
  number: number; // 6..10
  question: string;
  options: {
    a: string;
    b: string;
    c: string;
  };
  correctKey: 'a' | 'b' | 'c';
}

export interface ExamReadingAd {
  key: string; // 'a' .. 'l'
  title: string;
  text: string;
}

export interface ExamReadingSituation {
  number: number; // 11..20
  text: string;
  correctAd: string; // 'a'..'l' | 'x'
}

export interface ExamLeseverstehen {
  timeMinutes: number;
  points: number;
  teil1: {
    title: string;
    instruction: string;
    points: number;
    headlines: ExamReadingHeadline[];
    texts: ExamReadingPart1Text[];
  };
  teil2: {
    title: string;
    instruction: string;
    points: number;
    articleTitle: string;
    articleSubtitle?: string;
    articleSource?: string;
    articleParagraphs: string[];
    questions: ExamReadingPart2Question[];
  };
  teil3: {
    title: string;
    instruction: string;
    points: number;
    ads: ExamReadingAd[];
    situations: ExamReadingSituation[];
  };
}

export interface ExamSprachbausteinePart1Item {
  number: number; // 21..30
  options: {
    a: string;
    b: string;
    c: string;
  };
  correctKey: 'a' | 'b' | 'c';
}

export interface ExamSprachbausteineWordBankEntry {
  key: string; // 'a' .. 'o'
  word: string;
}

export interface ExamSprachbausteinePart2Item {
  number: number; // 31..40
  correctKey: string; // 'a' .. 'o'
}

export interface ExamSprachbausteine {
  sectionTitle: string; // "Sprachbausteine" | "Wortschatz & Strukturen"
  timeMinutes: number;
  points: number;
  teil1: {
    title: string;
    instruction: string;
    points: number;
    textTitle: string;
    textWithGaps: string; // contains [21] .. [30]
    items: ExamSprachbausteinePart1Item[];
  };
  teil2: {
    title: string;
    instruction: string;
    points: number;
    textTitle: string;
    textWithGaps: string; // contains [31] .. [40]
    wordBank: ExamSprachbausteineWordBankEntry[];
    items: ExamSprachbausteinePart2Item[];
  };
}

export interface ExamListeningShortItem {
  number: number; // 41..45 or 56..60
  label: string; // e.g., "Nachricht 1" or "Durchsage 1 (Bahnhof)"
  transcript: string;
  statement: string;
  isTrue: boolean;
}

export interface ExamListeningDialogueLine {
  speaker: string;
  text: string;
}

export interface ExamListeningStatement {
  number: number; // 46..55
  statement: string;
  isTrue: boolean;
}

export interface ExamHoerverstehen {
  timeMinutes: number;
  points: number;
  teil1: {
    title: string;
    instruction: string;
    points: number;
    items: ExamListeningShortItem[];
  };
  teil2: {
    title: string;
    instruction: string;
    points: number;
    interviewTitle: string;
    contextNote: string;
    dialogue: ExamListeningDialogueLine[];
    statements: ExamListeningStatement[];
  };
  teil3: {
    title: string;
    instruction: string;
    points: number;
    items: ExamListeningShortItem[];
  };
}

export interface ExamWritingRubricItem {
  criterion: string;
  maxPoints: number;
  description: string;
}

export interface ExamSchreiben {
  title: string;
  timeMinutes: number;
  points: number;
  minWords: number;
  taskType: string;
  situation: string;
  promptText: string;
  contentPoints: string[];
  writingInstruction: string;
  modelAnswer: {
    subject?: string;
    salutation: string;
    paragraphs: string[];
    closing: string;
    wordCount: number;
  };
  gradingCriteria: ExamWritingRubricItem[];
}

export interface ExamSpeakingDialogueLine {
  speaker: 'Kandidat A' | 'Kandidat B';
  text: string;
}

export interface ExamSprechen {
  title: string;
  timeMinutes: number;
  points: number;
  formatNote: string;
  teil1: {
    title: string;
    instruction: string;
    topicCardA: string;
    topicCardB: string;
    guidingQuestions: string[];
    samplePresentationA: string;
    samplePresentationB: string;
    redemittel: string[];
  };
  teil2: {
    title: string;
    instruction: string;
    thesisTitle: string;
    impulseQuote: string;
    impulseSource: string;
    guidingQuestions: string[];
    sampleDialogue: ExamSpeakingDialogueLine[];
    redemittel: string[];
  };
  teil3: {
    title: string;
    instruction: string;
    scenario: string;
    planningPoints: string[];
    sampleDialogue: ExamSpeakingDialogueLine[];
    redemittel: string[];
  };
}

export interface DozentenExamPaper {
  id: string;
  institute: ExamInstitute;
  level: DozentenLevel;
  topic: string;
  title: string;
  spec: ExamOfficialSpec;
  leseverstehen: ExamLeseverstehen;
  sprachbausteine: ExamSprachbausteine;
  hoerverstehen: ExamHoerverstehen;
  schreiben: ExamSchreiben;
  sprechen: ExamSprechen;
  notice?: string;
  loadedParts?: {
    part1: boolean;
    part2: boolean;
    part3: boolean;
  };
  createdAt: string;
  updatedAt: string;
}

export interface ExamAnswerKeyEntry {
  number: number;
  section: 'Leseverstehen' | 'Sprachbausteine' | 'Hörverstehen';
  partLabel: string;
  answer: string;
}

export interface ExamSpeechSegment {
  id: string;
  part: 'teil1' | 'teil2' | 'teil3';
  trackLabel: string;
  speakerLabel: string;
  text: string;
  pitch: number;
  rateMultiplier: number;
}
