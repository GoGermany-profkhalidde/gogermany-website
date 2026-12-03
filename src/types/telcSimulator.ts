export type TelcSimLevel = 'B1' | 'B2';

export type TelcSimMode = 'practice' | 'exam';

export type TelcSimPartId = 'lv1' | 'lv2' | 'lv3' | 'sb1' | 'sb2' | 'sa';

export type TelcObjectivePartId = 'lv1' | 'lv2' | 'lv3' | 'sb1' | 'sb2';

export interface TelcLv1Text {
  id: number; // 1..5
  text: string;
  correctHeading: string; // 'A'..'J'
  explanation: string;
}

export interface TelcLv1Heading {
  letter: string; // 'A'..'J'
  text: string;
}

export interface TelcLv1Section {
  instruction: string;
  headings: TelcLv1Heading[]; // 10 headings A-J
  texts: TelcLv1Text[]; // 5 short texts 1-5
}

export interface TelcLv2Question {
  id: number; // 6..10 (or 1..5)
  numberLabel: string; // e.g. '6'..'10'
  question: string;
  options: {
    a: string;
    b: string;
    c: string;
  };
  correctOption: 'a' | 'b' | 'c';
  explanation: string;
}

export interface TelcLv2Section {
  instruction: string;
  title: string;
  subtitle?: string;
  paragraphs: string[];
  questions: TelcLv2Question[]; // 5 MC questions
}

export interface TelcLv3Ad {
  letter: string; // 'A'..'J'
  title: string;
  content: string;
}

export interface TelcLv3Situation {
  id: number; // 1..10 (B2) or 1..12 (B1)
  numberLabel: string; // e.g. '11'..'20' or '11'..'22'
  situation: string;
  correctAd: string; // 'A'..'J' or 'X'
  explanation: string;
}

export interface TelcLv3Section {
  instruction: string;
  ads: TelcLv3Ad[]; // 10 ads A-J
  situations: TelcLv3Situation[]; // 10 (B2) or 12 (B1)
}

export interface TelcSb1Gap {
  id: number; // 1..10
  numberLabel: string; // e.g. '21'..'30'
  options: {
    a: string;
    b: string;
    c: string;
  };
  correctOption: 'a' | 'b' | 'c';
  explanation: string;
}

export interface TelcSb1Section {
  instruction: string;
  title: string;
  /** Text with placeholders like {{1}}, {{2}}, ..., {{10}} */
  textTemplate: string;
  gaps: TelcSb1Gap[]; // 10 gaps
}

export interface TelcSb2Word {
  letter: string; // 'A'..'O'
  word: string;
}

export interface TelcSb2Gap {
  id: number; // 1..10
  numberLabel: string; // e.g. '31'..'40'
  correctLetter: string; // 'A'..'O'
  explanation: string;
}

export interface TelcSb2Section {
  instruction: string;
  title: string;
  /** Text with placeholders like {{1}}, {{2}}, ..., {{10}} */
  textTemplate: string;
  wordBank: TelcSb2Word[]; // 15 words A-O
  gaps: TelcSb2Gap[]; // 10 gaps
}

export interface TelcSaTopic {
  id: 'A' | 'B';
  category: string; // e.g. 'Beschwerde', 'Bitte um Information'
  title: string;
  situation: string;
  sourceText: string;
  bulletPoints: string[];
  targetWordsMin: number;
  targetWordsMax: number;
  sampleSolution: string;
}

export interface TelcSaCriterion {
  id: string;
  label: string;
  description: string;
}

export interface TelcSaSection {
  instruction: string;
  durationMinutes: number;
  maxPoints?: number;
  topics: [TelcSaTopic, TelcSaTopic];
  criteriaChecklist: TelcSaCriterion[];
}

export interface TelcSimExamSet {
  id: string;
  title: string;
  level: TelcSimLevel;
  subtitle?: string;
  durationMinutes: number; // 90 min for LV + SB
  isBuiltIn?: boolean;
  createdAt?: string;
  lv1: TelcLv1Section;
  lv2: TelcLv2Section;
  lv3: TelcLv3Section;
  sb1: TelcSb1Section;
  sb2: TelcSb2Section;
  sa: TelcSaSection;
}

export interface TelcSimAnswers {
  lv1: Record<number, string>; // text.id -> 'A'..'J'
  lv2: Record<number, 'a' | 'b' | 'c'>; // question.id -> 'a'|'b'|'c'
  lv3: Record<number, string>; // situation.id -> 'A'..'J' | 'X'
  sb1: Record<number, 'a' | 'b' | 'c'>; // gap.id -> 'a'|'b'|'c'
  sb2: Record<number, string>; // gap.id -> 'A'..'O'
  sa: {
    selectedTopicId: 'A' | 'B';
    text: string;
    checkedCriteria: Record<string, boolean>;
  };
}

export interface TelcScoringRulePart {
  partId: TelcObjectivePartId;
  label: string;
  shortLabel: string;
  itemCount: number;
  pointsPerItem: number;
  maxPoints: number;
}

export interface TelcScoringRules {
  level: TelcSimLevel;
  parts: Record<TelcObjectivePartId, TelcScoringRulePart>;
  totalMaxPoints: number;
  passPercentage: number;
  passPoints: number;
}

export interface TelcItemReview {
  partId: TelcObjectivePartId;
  itemId: number;
  numberLabel: string;
  promptSummary: string;
  chosenAnswer: string | null;
  chosenDisplay: string;
  correctAnswer: string;
  correctDisplay: string;
  isCorrect: boolean;
  earnedPoints: number;
  maxPoints: number;
  explanation: string;
}

export interface TelcPartEvaluation {
  partId: TelcObjectivePartId;
  label: string;
  shortLabel: string;
  correctCount: number;
  totalItems: number;
  earnedPoints: number;
  maxPoints: number;
  percentage: number;
  items: TelcItemReview[];
}

export interface TelcExamEvaluation {
  examId: string;
  examTitle: string;
  level: TelcSimLevel;
  mode: TelcSimMode;
  parts: TelcPartEvaluation[];
  totalEarnedPoints: number;
  totalMaxPoints: number;
  percentage: number;
  passed: boolean;
  passThresholdPercentage: number;
  recommendation: string;
  writingWordCount: number;
  writingTopicTitle: string;
  writingSampleSolution: string;
  writingCriteriaChecked: number;
  writingCriteriaTotal: number;
  completedAt: string;
}

export interface TelcSavedAttempt {
  id: string;
  examId: string;
  examTitle: string;
  level: TelcSimLevel;
  mode: TelcSimMode;
  totalEarnedPoints: number;
  totalMaxPoints: number;
  percentage: number;
  passed: boolean;
  completedAt: string;
}

export type TelcHubTab = 'archive' | 'exams' | 'listening' | 'speaking';

export type TelcListeningPart = 1 | 2 | 3;

export type TelcListeningQuestionType = 'rf' | 'mc';

export interface TelcListeningOption {
  key: string; // 'R' | 'F' or 'a' | 'b' | 'c'
  label: string;
}

export interface TelcListeningTask {
  id: string;
  numberLabel: string; // e.g. 'HV 1'
  level: TelcSimLevel;
  part: TelcListeningPart;
  partLabel: string; // e.g. 'Teil 1: Globalverstehen'
  title: string;
  contextLabel: string; // e.g. 'Kurznachricht im Radio', 'Durchsage am Bahnhof'
  audioScript: string;
  questionType: TelcListeningQuestionType;
  statementOrQuestion: string;
  options: TelcListeningOption[];
  correctKey: string;
  explanation: string;
  points: number;
}

export interface TelcListeningItemReview {
  taskId: string;
  numberLabel: string;
  title: string;
  chosenKey: string | null;
  chosenLabel: string;
  correctKey: string;
  correctLabel: string;
  isCorrect: boolean;
  earnedPoints: number;
  maxPoints: number;
  explanation: string;
}

export interface TelcListeningEvaluation {
  items: TelcListeningItemReview[];
  correctCount: number;
  totalCount: number;
  earnedPoints: number;
  maxPoints: number;
  percentage: number;
  passed: boolean;
}

export interface TelcSpeakingPart1Card {
  id: string;
  level: TelcSimLevel;
  title: string;
  subtitle: string;
  bulletPoints: string[];
  samplePresentation: string;
}

export interface TelcSpeakingPart2Topic {
  id: string;
  level: TelcSimLevel;
  title: string;
  impulseText: string;
  proArguments: string[];
  contraArguments: string[];
}

export interface TelcSpeakingRedemittelGroup {
  id: string;
  title: string;
  phrases: string[];
}

export interface TelcSpeakingDialogueTurn {
  speaker: 'A' | 'B';
  name: string;
  text: string;
}

export interface TelcSpeakingPart3Task {
  id: string;
  level: TelcSimLevel;
  title: string;
  scenario: string;
  guideQuestions: string[];
  sampleDialogue: TelcSpeakingDialogueTurn[];
}

