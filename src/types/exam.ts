export type ExamLevel = 'A1' | 'A2' | 'B1' | 'B2' | 'C1';

export type ExerciseCategory =
  | 'lesen-1'
  | 'lesen-2'
  | 'lesen-3'
  | 'sprachbausteine-1'
  | 'sprachbausteine-2'
  | 'hoeren'
  | 'schreiben'
  | 'sprechen'
  | 'modelltest'
  | 'grammatik'
  | 'tipps';

export interface CategoryMeta {
  id: ExerciseCategory;
  title: string;
  shortTitle: string;
  subtitle: string;
  durationMinutes: number;
}

export interface Lesen1Exercise {
  id: string;
  level: ExamLevel;
  category: 'lesen-1';
  title: string;
  image?: string;
  isExtra?: boolean;
  instructions: string;
  headlines: { key: string; text: string }[]; // A-J
  texts: { number: number; content: string; correctHeadline: string; explanation: string }[]; // 1-5
}

export interface Lesen2Exercise {
  id: string;
  level: ExamLevel;
  category: 'lesen-2';
  title: string;
  image?: string;
  isExtra?: boolean;
  subtitle?: string;
  paragraphs: string[];
  questions: {
    number: number;
    prompt: string;
    options: { key: 'a' | 'b' | 'c'; text: string }[];
    correct: 'a' | 'b' | 'c';
    explanation: string;
  }[];
}

export interface Lesen3Exercise {
  id: string;
  level: ExamLevel;
  category: 'lesen-3';
  title: string;
  image?: string;
  isExtra?: boolean;
  instructions: string;
  situations: {
    number: number;
    text: string;
    correctAd: string; // 'a'-'l' or 'x'
    explanation: string;
  }[];
  ads: {
    key: string; // 'a'-'l'
    headline: string;
    body: string;
    contact?: string;
  }[];
}

export interface Sprachbausteine1Exercise {
  id: string;
  level: ExamLevel;
  category: 'sprachbausteine-1';
  title: string;
  image?: string;
  isExtra?: boolean;
  salutation: string;
  // Segments can contain gap markers like {{1}}, {{2}}
  paragraphs: string[];
  closing: string;
  gaps: {
    number: number;
    options: { key: 'a' | 'b' | 'c'; text: string }[];
    correct: 'a' | 'b' | 'c';
    explanation: string;
  }[];
}

export interface Sprachbausteine2Exercise {
  id: string;
  level: ExamLevel;
  category: 'sprachbausteine-2';
  title: string;
  image?: string;
  isExtra?: boolean;
  // Paragraphs contain gap markers {{1}} .. {{10}}
  paragraphs: string[];
  wordBank: string[]; // 15 candidate words
  solutions: Record<number, string>; // gap number -> word
  explanations: Record<number, string>;
}

export interface HoerenExercise {
  id: string;
  level: ExamLevel;
  category: 'hoeren';
  part: 1 | 2 | 3;
  groupLabel?: string;
  title: string;
  image?: string;
  isExtra?: boolean;
  partLabel: string;
  instructions: string;
  transcript: { speaker: string; line: string }[];
  statements: {
    number: number;
    text: string;
    correct: 'richtig' | 'falsch';
    explanation: string;
    segmentIndex?: number;
  }[];
}

export interface SchreibenExercise {
  id: string;
  level: ExamLevel;
  category: 'schreiben';
  title: string;
  image?: string;
  isExtra?: boolean;
  taskType: string;
  durationMinutes: number;
  minWords: number;
  flyerTitle: string;
  flyerParagraphs: string[];
  flyerContact: string;
  promptIntro: string;
  bulletInstruction: string;
  bullets: string[];
  closingReminder: string;
  expectedKeywords: string[];
  sampleLetter: string;
}

export interface SprechenExercise {
  id: string;
  level: ExamLevel;
  category: 'sprechen';
  title: string;
  image?: string;
  isExtra?: boolean;
  partLabel: string;
  durationMinutes: number;
  overview: string;
  tasks: {
    heading: string;
    description: string;
    prompts: string[];
  }[];
  redemittel: {
    category: string;
    phrases: string[];
  }[];
}

export interface GrammatikExercise {
  id: string;
  level: ExamLevel;
  category: 'grammatik';
  title: string;
  image?: string;
  isExtra?: boolean;
  topic: string;
  ruleSummary: string;
  rulePoints: string[];
  questions: {
    number: number;
    prompt: string;
    options: { key: 'a' | 'b' | 'c' | 'd'; text: string }[];
    correct: 'a' | 'b' | 'c' | 'd';
    explanation: string;
  }[];
}

export interface TippsExercise {
  id: string;
  level: ExamLevel;
  category: 'tipps';
  title: string;
  image?: string;
  isExtra?: boolean;
  summary: string;
  examStructure: {
    part: string;
    duration: string;
    points: string;
    focus: string;
  }[];
  strategies: {
    heading: string;
    tips: string[];
  }[];
  checklist: string[];
}

export interface ModelltestExercise {
  id: string;
  level: ExamLevel;
  category: 'modelltest';
  title: string;
  image?: string;
  isExtra?: boolean;
  subtitle: string;
  durationMinutes: number;
  passingPercentage: number;
  lesen1Id: string;
  lesen2Id: string;
  lesen3Id: string;
  sb1Id: string;
  sb2Id: string;
  hoeren1Id: string;
  hoeren2Id: string;
  hoeren3Id: string;
  schreibenId: string;
  sprechenId: string;
}

export type Exercise =
  | Lesen1Exercise
  | Lesen2Exercise
  | Lesen3Exercise
  | Sprachbausteine1Exercise
  | Sprachbausteine2Exercise
  | HoerenExercise
  | SchreibenExercise
  | SprechenExercise
  | GrammatikExercise
  | TippsExercise
  | ModelltestExercise;

export interface ExerciseProgress {
  exerciseId: string;
  completed: boolean;
  score: number;
  maxScore: number;
  lastUpdated: string;
}

export interface SiteNotification {
  id: string;
  title: string;
  body: string;
  date: string;
  level?: ExamLevel;
  read: boolean;
}

/* ============================================================================
 * GoGermany B1 & B2 Exam Preparation System Extensions (Goethe / telc / ÖSD)
 * ============================================================================ */

export type ExamProvider = 'goethe' | 'telc' | 'oesd';
export type PrepLevel = 'B1' | 'B2';
export type UiLanguage = 'de' | 'ar';

export type SkillDomain =
  | 'lesen'
  | 'hoeren'
  | 'schreiben'
  | 'sprechen'
  | 'grammatik'
  | 'wortschatz'
  | 'sprachbausteine';

export interface BilingualText {
  de: string;
  ar: string;
}

export interface ProviderModuleSpec {
  id: 'lesen' | 'hoeren' | 'schreiben' | 'sprechen' | 'sprachbausteine';
  label: BilingualText;
  partsCount: number;
  itemsCount?: number;
  durationMinutes: number;
  prepMinutes?: number;
  maxPoints: number;
  passingPoints: number;
  combinedWith?: 'lesen';
  description: BilingualText;
  replayPolicy?: BilingualText;
  defaultReplays?: 1 | 2;
}

export interface ExamProviderSpec {
  provider: ExamProvider;
  level: ExamLevel;
  officialName: string;
  shortName: string;
  isModular: boolean;
  includesSprachbausteine: boolean;
  totalDurationMinutes: number;
  totalPoints: number;
  passingRule: BilingualText;
  learningGoals?: BilingualText[];
  modules: ProviderModuleSpec[];
  timeManagementTips: BilingualText[];
  examTactics: BilingualText[];
}

/* --- Wortschatz (18 Themen, B1 & B2) --- */
export type VocabTopicId =
  | 'arbeit-beruf'
  | 'ausbildung'
  | 'studium'
  | 'gesundheit'
  | 'umwelt'
  | 'technologie'
  | 'digitalisierung'
  | 'gesellschaft'
  | 'familie'
  | 'bildung'
  | 'medien'
  | 'ernaehrung'
  | 'reisen'
  | 'verkehr'
  | 'wohnen'
  | 'freizeit'
  | 'politik-gesellschaft'
  | 'kommunikation';

export interface VocabEntry {
  id: string;
  level: PrepLevel;
  topicId: VocabTopicId;
  word: string;
  article?: 'der' | 'die' | 'das';
  plural?: string;
  arabic: string;
  germanExplanation: string;
  example: string;
  synonyms: string[];
  collocations: string[];
}

export interface VocabTopicMeta {
  id: VocabTopicId;
  title: BilingualText;
  subtitle: BilingualText;
}

export type VocabMasteryStatus = 'new' | 'learning' | 'mastered';

export interface VocabMasteryRecord {
  wordId: string;
  status: VocabMasteryStatus;
  reviewCount: number;
  lastReviewedAt: string;
}

/* --- 10-Step Systematic Grammar Course (B1 & B2) --- */
export interface GrammarCourseQuestion {
  number: number;
  prompt: string;
  options: { key: 'a' | 'b' | 'c' | 'd'; text: string }[];
  correct: 'a' | 'b' | 'c' | 'd';
  explanationDe: string;
  explanationAr: string;
}

export interface GrammarCourseLesson {
  id: string;
  level: PrepLevel;
  order: number;
  difficulty: 'grundlage' | 'mittel' | 'fortgeschritten';
  topic: string;
  topicAr: string;
  explanationDe: string;
  explanationArDarija: string;
  rules: string[];
  examples: { de: string; ar: string; highlight?: string }[];
  typicalMistakes: { wrong: string; right: string; noteDe: string; noteAr: string }[];
  practiceQuestions: GrammarCourseQuestion[];
  examTasks: {
    number: number;
    contextLabel: string;
    sentenceWithGap: string;
    options: { key: 'a' | 'b' | 'c'; text: string }[];
    correct: 'a' | 'b' | 'c';
    explanationDe: string;
  }[];
  finalTest: GrammarCourseQuestion[];
}

/* --- Extended Provider-Specific Reading & Listening Training --- */
export type ReadingTextGenre =
  | 'zeitungsartikel'
  | 'email'
  | 'forumsbeitrag'
  | 'anzeige'
  | 'erfahrungsbericht'
  | 'interview'
  | 'kommentar'
  | 'sachtext'
  | 'diskussion'
  | 'regeltext';

export interface ExtendedReadingQuestion {
  number: number;
  type: 'mc' | 'rf' | 'ja-nein' | 'matching' | 'synonym';
  prompt: string;
  options: { key: string; text: string }[];
  correct: string;
  explanationDe: string;
  explanationAr?: string;
}

export interface ExtendedReadingLesson {
  id: string;
  level: PrepLevel;
  providers: ExamProvider[];
  genre: ReadingTextGenre;
  title: string;
  subtitle: string;
  trainingBadge: string;
  durationMinutes: number;
  focusSkills: string[];
  passageTitle: string;
  paragraphs: string[];
  vocabularyHints?: { term: string; de: string; ar: string }[];
  questions: ExtendedReadingQuestion[];
}

export type ListeningGenre =
  | 'alltag'
  | 'interview'
  | 'telefonat'
  | 'radio'
  | 'diskussion'
  | 'durchsage'
  | 'nachrichten'
  | 'vortrag';

export interface ExtendedListeningQuestion {
  number: number;
  type: 'mc' | 'rf' | 'matching';
  prompt: string;
  options: { key: string; text: string }[];
  correct: string;
  explanationDe: string;
  explanationAr?: string;
}

export interface ExtendedListeningLesson {
  id: string;
  level: PrepLevel;
  providers: ExamProvider[];
  genre: ListeningGenre;
  title: string;
  subtitle: string;
  durationMinutes: number;
  maxPlaysExam: 1 | 2;
  audioUrl?: string;
  speakers: { name: string; voice: 'Puck' | 'Charon' | 'Kore' | 'Fenrir' | 'Zephyr'; style: string }[];
  transcript: { speaker: string; line: string }[];
  questions: ExtendedListeningQuestion[];
}

/* --- Extended Writing & AI 8-Criteria Correction --- */
export interface WritingTaskSpec {
  id: string;
  level: PrepLevel;
  providers: ExamProvider[];
  taskCategory: string;
  title: string;
  situation: string;
  topic: string;
  instructions: string;
  contentPoints: string[];
  minWords: number;
  recommendedWords: string;
  durationMinutes: number;
  register: 'formell' | 'halbformell' | 'informell';
  sampleSolution: string;
  redemittel: string[];
}

export interface WritingCriterionScore {
  id:
    | 'aufgabenbewaeltigung'
    | 'inhalt_vollstaendigkeit'
    | 'grammatik'
    | 'wortschatz'
    | 'rechtschreibung'
    | 'satzbau'
    | 'kohaerenz_kohaesion'
    | 'register_struktur';
  labelDe: string;
  labelAr: string;
  score: number; // 0..10
  maxScore: 10;
  commentDe: string;
  commentAr: string;
}

export interface WritingErrorHighlight {
  original: string;
  correction: string;
  category: string;
  explanationDe: string;
  explanationAr: string;
}

export interface WritingAiEvaluation {
  id: string;
  taskId: string;
  level: PrepLevel;
  provider: ExamProvider;
  submittedAt: string;
  wordCount: number;
  estimatedPercentage: number;
  estimatedPassed: boolean;
  formatBandLabel: string;
  disclaimerDe: string;
  disclaimerAr: string;
  criteria: WritingCriterionScore[];
  errors: WritingErrorHighlight[];
  improvementTipsDe: string[];
  improvementTipsAr: string[];
  correctedVersion: string;
  betterModelSolution: string;
  summaryDe: string;
  summaryAr: string;
}

/* --- Interactive Speaking Trainer & AI Examiner --- */
export interface SpeakingPhaseSpec {
  phaseNumber: number;
  titleDe: string;
  titleAr: string;
  durationMinutes: number;
  descriptionDe: string;
  descriptionAr: string;
  prompts: string[];
  examinerOpening: string;
  redemittel: string[];
}

export interface SpeakingTaskSpec {
  id: string;
  level: PrepLevel;
  providers: ExamProvider[];
  title: string;
  topic: string;
  totalDurationMinutes: number;
  prepMinutes: number;
  phases: SpeakingPhaseSpec[];
}

export interface SpeakingDialogueMessage {
  id: string;
  role: 'examiner' | 'student';
  phaseNumber: number;
  text: string;
  timestamp: string;
  quickCorrection?: string;
}

export interface SpeakingAiFeedback {
  id: string;
  taskId: string;
  level: PrepLevel;
  provider: ExamProvider;
  submittedAt: string;
  estimatedPercentage: number;
  estimatedPassed: boolean;
  disclaimerDe: string;
  disclaimerAr: string;
  criteria: {
    labelDe: string;
    labelAr: string;
    score: number;
    maxScore: 10;
    commentDe: string;
    commentAr: string;
  }[];
  pronunciationAndClarityDe: string;
  pronunciationAndClarityAr: string;
  grammarVocabularyCorrections: {
    said: string;
    better: string;
    explanationDe: string;
    explanationAr: string;
  }[];
  nextStepsDe: string[];
  nextStepsAr: string[];
}

/* --- Full Exam Simulation Records --- */
export interface SimulationModuleResult {
  moduleId: 'lesen' | 'hoeren' | 'schreiben' | 'sprechen' | 'sprachbausteine';
  label: string;
  score: number;
  maxScore: number;
  percentage: number;
  passed: boolean;
  isAiEstimate?: boolean;
}

export interface ExamSimulationRecord {
  id: string;
  level: PrepLevel;
  provider: ExamProvider;
  mode: 'complete' | 'lesen' | 'hoeren' | 'schreiben' | 'sprechen' | 'sprachbausteine';
  completedAt: string;
  durationUsedSeconds: number;
  totalPercentage: number;
  passed: boolean;
  modules: SimulationModuleResult[];
}

/* --- Admin CMS: Custom Lessons, Audio Uploads & Assignments --- */
export interface CustomLessonRecord {
  id: string;
  level: PrepLevel;
  providers: ExamProvider[];
  module: SkillDomain | 'simulation';
  title: string;
  subtitle: string;
  bodyText: string;
  arabicSupport?: string;
  audioId?: string;
  durationMinutes: number;
  published: boolean;
  questions: {
    number: number;
    prompt: string;
    options: { key: 'a' | 'b' | 'c'; text: string }[];
    correct: 'a' | 'b' | 'c';
    explanation: string;
  }[];
  createdAt: string;
  updatedAt: string;
}

export interface UploadedAudioMeta {
  id: string;
  originalName: string;
  title: string;
  level: PrepLevel;
  mimeType: string;
  sizeBytes: number;
  url: string;
  uploadedAt: string;
}

export interface StudentAssignment {
  id: string;
  title: string;
  level: PrepLevel;
  provider: ExamProvider;
  module: SkillDomain | 'simulation';
  targetId?: string;
  instructions: string;
  dueDate?: string;
  status: 'open' | 'in_progress' | 'completed';
  assignedAt: string;
  completedAt?: string;
}

