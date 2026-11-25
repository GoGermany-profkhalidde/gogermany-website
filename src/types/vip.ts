export type VipStatus = 'none' | 'pending' | 'approved' | 'rejected';

export type VipTargetLevel = 'B1' | 'B2' | 'B1+B2';
export type VipLibraryLevel = 'B1' | 'B2';
export type VipExamProvider = 'telc' | 'goethe' | 'oesd';
export type VipGreetingLang = 'de' | 'ar' | 'fr';

export type VipTopicId =
  | 'arbeit'
  | 'gesundheit'
  | 'wohnen'
  | 'umwelt'
  | 'digitalisierung'
  | 'bildung'
  | 'reisen'
  | 'konsum'
  | 'gesellschaft'
  | 'freizeit';

export type VipSkillTab = 'lesen' | 'schreiben' | 'sprechen' | 'hoeren';

export interface VipRequestRecord {
  id: string;
  uid?: string;
  fullName: string;
  email: string;
  whatsapp: string;
  targetLevel: VipTargetLevel;
  targetProvider: VipExamProvider;
  plannedExamDate: string;
  message: string;
  status: Exclude<VipStatus, 'none'>;
  adminNote: string;
  createdAt: string;
  updatedAt: string;
}

export interface VipRequestInput {
  uid?: string;
  fullName: string;
  email: string;
  whatsapp: string;
  targetLevel: VipTargetLevel;
  targetProvider: VipExamProvider;
  plannedExamDate: string;
  message: string;
}

export interface VipWritingSubmissionRecord {
  id: string;
  uid: string;
  studentName: string;
  studentEmail: string;
  level: VipLibraryLevel;
  provider: VipExamProvider;
  topicId: VipTopicId;
  topicTitle: string;
  taskTitle: string;
  draftText: string;
  wordCount: number;
  autoScore: number;
  status: 'eingereicht' | 'korrigiert';
  teacherFeedback: string;
  teacherScore?: number;
  createdAt: string;
  updatedAt: string;
}

export interface VipReadingQuestion {
  id: string;
  prompt: string;
  options: [string, string, string];
  correctIndex: 0 | 1 | 2;
  explanation: string;
}

export interface VipClozeItem {
  id: string;
  gapNumber: number;
  sentenceBefore: string;
  sentenceAfter: string;
  options: [string, string, string];
  correctIndex: 0 | 1 | 2;
  explanation: string;
}

export interface VipWritingTask {
  taskType: string;
  title: string;
  situation: string;
  points: string[];
  minWords: number;
  maxWords: number;
  structureOutline: {
    step: string;
    detail: string;
  }[];
  redemittel: string[];
  requiredKeywords: string[];
  modelSolution: string;
}

export interface VipSpeakingModule {
  teil1: {
    title: string;
    prompt: string;
    structure: string[];
    samplePresentation: string;
    examinerTip: string;
  };
  teil2: {
    title: string;
    statement: string;
    proArguments: string[];
    contraArguments: string[];
    redemittel: string[];
    examinerTip: string;
  };
  teil3: {
    title: string;
    scenario: string;
    planningPoints: string[];
    dialogueTemplate: {
      speaker: 'Kandidat A' | 'Kandidat B';
      line: string;
    }[];
    examinerTip: string;
  };
}

export interface VipListeningQuestion {
  id: string;
  prompt: string;
  options: [string, string, string];
  correctIndex: 0 | 1 | 2;
  explanation: string;
}

export interface VipListeningModule {
  title: string;
  context: string;
  durationHint: string;
  transcript: string;
  questions: VipListeningQuestion[];
}

export interface VipLevelContent {
  level: VipLibraryLevel;
  readingTitle: string;
  readingSourceLabel: string;
  readingPassage: string;
  readingQuestions: VipReadingQuestion[];
  sprachbausteineIntro: string;
  sprachbausteine: VipClozeItem[];
  writing: VipWritingTask;
  speaking: VipSpeakingModule;
  listening: VipListeningModule;
}

export interface VipProviderGuidance {
  provider: VipExamProvider;
  label: string;
  b1FormatName: string;
  b2FormatName: string;
  readingNote: string;
  writingNote: string;
  speakingNote: string;
  listeningNote: string;
  scoringTip: string;
}

export interface VipTopicData {
  id: VipTopicId;
  order: number;
  titleDe: string;
  shortTitle: string;
  subtitleDe: string;
  keyVocab: string[];
  providerFocusNote: Record<VipExamProvider, string>;
  levels: Record<VipLibraryLevel, VipLevelContent>;
}

export interface VipWritingCheckResult {
  wordCount: number;
  minWords: number;
  maxWords: number;
  wordCountOk: boolean;
  hasSalutation: boolean;
  hasIntro: boolean;
  hasClosing: boolean;
  matchedRedemittel: string[];
  matchedKeywords: string[];
  coveredPointsRatio: number;
  score: number;
  gradeLabel: 'Sehr stark (Prüfungsreif)' | 'Gut (Solide Basis)' | 'Ausbaufähig';
  feedbackItems: {
    ok: boolean;
    label: string;
    detail: string;
  }[];
}
