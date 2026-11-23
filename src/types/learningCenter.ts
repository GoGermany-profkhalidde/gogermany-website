import type { ExamLevel } from './exam';

export type LearningCenterCategory =
  | 'grammatik'
  | 'wortschatz'
  | 'redewendungen'
  | 'redemittel'
  | 'verben'
  | 'praepositionen'
  | 'satzbau'
  | 'aussprache'
  | 'schreiben'
  | 'sprechen'
  | 'hoeren'
  | 'lesen'
  | 'quiz'
  | 'pruefungstipps';

export type BilingualDisplayMode = 'both' | 'de' | 'ar';

export type VocabThemeId =
  | 'familie-freunde'
  | 'wohnen-haushalt'
  | 'arbeit-beruf'
  | 'ausbildung-studium'
  | 'gesundheit'
  | 'ernaehrung'
  | 'reisen-verkehr'
  | 'einkaufen'
  | 'freizeit-hobbys'
  | 'umwelt-klima'
  | 'medien-technologie'
  | 'gesellschaft-politik'
  | 'wirtschaft'
  | 'bildung'
  | 'wissenschaft'
  | 'kommunikation'
  | 'gefuehle-charakter'
  | 'alltag-deutschland';

export type IdiomSubcategory =
  | 'alltagssprache'
  | 'haeufige-ausdruecke'
  | 'idiomatisch'
  | 'umgangssprache'
  | 'sprichwoerter';

export type RedemittelFunctionId =
  | 'meinung-aeussern'
  | 'zustimmung-widerspruch'
  | 'argumentieren'
  | 'vergleichen'
  | 'begruenden'
  | 'vor-nachteile'
  | 'vorschlaege'
  | 'diskussionen'
  | 'praesentationen'
  | 'gespraeche-start-ende'
  | 'beschwerden'
  | 'emails';

export type QuizQuestionFormat =
  | 'multiple-choice'
  | 'fill-blank'
  | 'sentence-order'
  | 'true-false'
  | 'matching'
  | 'translation'
  | 'article-training'
  | 'verb-conjugation';

export type QuizModeFilter =
  | 'mixed'
  | 'grammar'
  | 'vocabulary'
  | 'article-training'
  | 'verb-conjugation'
  | 'sentence-order'
  | 'fill-blank'
  | 'true-false'
  | 'matching'
  | 'translation';

export type QuizDifficulty = 'alle' | 'leicht' | 'mittel' | 'schwer';

export interface BilingualExample {
  de: string;
  ar: string;
  noteDe?: string;
  noteAr?: string;
}

export interface CommonMistakeItem {
  wrong: string;
  correct: string;
  explanationDe: string;
  explanationAr: string;
}

export interface InlinePracticeItem {
  id: string;
  promptDe: string;
  promptAr: string;
  options: string[];
  correctAnswer: string;
  explanationDe: string;
  explanationAr: string;
}

export interface GrammarRuleRow {
  titleDe: string;
  titleAr: string;
  pattern: string;
  detailDe: string;
  detailAr: string;
}

export interface GrammarTopic {
  id: string;
  level: ExamLevel;
  titleDe: string;
  titleAr: string;
  summaryDe: string;
  summaryAr: string;
  explanationDe: string;
  explanationAr: string;
  rules: GrammarRuleRow[];
  examples: BilingualExample[];
  everydayUseDe: string;
  everydayUseAr: string;
  commonMistakes: CommonMistakeItem[];
  practiceItems: InlinePracticeItem[];
  quizItems: InlinePracticeItem[];
}

export interface VocabEntry {
  id: string;
  level: ExamLevel;
  theme: VocabThemeId;
  word: string;
  article?: 'der' | 'die' | 'das';
  plural?: string;
  partOfSpeech: 'Nomen' | 'Verb' | 'Adjektiv' | 'Ausdruck';
  arTranslation: string;
  exampleDe: string;
  exampleAr: string;
  synonyms?: string[];
  antonyms?: string[];
}

export interface IdiomEntry {
  id: string;
  level: ExamLevel;
  subcategory: IdiomSubcategory;
  expressionDe: string;
  literalAr: string;
  meaningDe: string;
  meaningAr: string;
  exampleDe: string;
  exampleAr: string;
  usageTipDe: string;
  usageTipAr: string;
}

export interface RedemittelEntry {
  id: string;
  level: ExamLevel;
  funcId: RedemittelFunctionId;
  register: 'formell' | 'informell' | 'neutral';
  phraseDe: string;
  meaningAr: string;
  exampleDe: string;
  exampleAr: string;
  tipDe?: string;
  tipAr?: string;
}

export interface VerbEntry {
  id: string;
  level: ExamLevel;
  infinitive: string;
  arTranslation: string;
  verbType:
    | 'regelmäßig'
    | 'unregelmäßig'
    | 'trennbar'
    | 'untrennbar'
    | 'reflexiv'
    | 'mit Präposition'
    | 'Modalverb';
  prepositionCase?: string;
  conjugation: {
    ich: string;
    du: string;
    erSieEs: string;
    wir: string;
    ihr: string;
    sieSie: string;
  };
  praeteritum: string;
  perfekt: string;
  exampleDe: string;
  exampleAr: string;
  commonMistake?: CommonMistakeItem;
}

export interface PrepositionEntry {
  id: string;
  level: ExamLevel;
  preposition: string;
  governedCase: 'Akkusativ' | 'Dativ' | 'Wechselpräposition (Dativ/Akkusativ)' | 'Genitiv';
  meaningDe: string;
  meaningAr: string;
  ruleDe: string;
  ruleAr: string;
  examples: BilingualExample[];
  commonMistake: CommonMistakeItem;
}

export interface SkillLesson {
  id: string;
  category:
    | 'satzbau'
    | 'aussprache'
    | 'schreiben'
    | 'sprechen'
    | 'hoeren'
    | 'lesen'
    | 'pruefungstipps';
  level: ExamLevel;
  titleDe: string;
  titleAr: string;
  explanationDe: string;
  explanationAr: string;
  keyPoints: { de: string; ar: string }[];
  contentBlockTitleDe?: string;
  contentBlockTitleAr?: string;
  contentDe: string;
  contentAr: string;
  audioScript?: string;
  everydayUseDe: string;
  everydayUseAr: string;
  commonMistakes: CommonMistakeItem[];
  practiceItems: InlinePracticeItem[];
}

export interface MatchingPair {
  id: string;
  left: string;
  right: string;
}

export interface QuizQuestion {
  id: string;
  level: ExamLevel;
  category: LearningCenterCategory;
  topicId: string;
  topicLabelDe: string;
  topicLabelAr: string;
  format: QuizQuestionFormat;
  difficulty: 'leicht' | 'mittel' | 'schwer';
  promptDe: string;
  promptAr: string;
  contextSentence?: string;
  options?: string[];
  orderedTokens?: string[];
  matchingPairs?: MatchingPair[];
  acceptedAnswers?: string[];
  correctAnswer: string;
  explanationDe: string;
  explanationAr: string;
}

export interface QuizAttemptRecord {
  id: string;
  timestamp: string;
  level: ExamLevel;
  mode: QuizModeFilter;
  difficulty: QuizDifficulty;
  score: number;
  maxScore: number;
  percentage: number;
  wrongQuestionIds: string[];
}

export interface WeakTopicStat {
  topicId: string;
  level: ExamLevel;
  category: LearningCenterCategory;
  labelDe: string;
  labelAr: string;
  mistakes: number;
  lastSeen: string;
}

export interface LearningCenterProgress {
  completedTopicIds: string[];
  learnedWordIds: string[];
  reviewWordIds: string[];
  quizHistory: QuizAttemptRecord[];
  seenQuestionIds: string[];
  weakTopics: Record<string, WeakTopicStat>;
  lastLevel: ExamLevel;
  lastCategory: LearningCenterCategory;
  updatedAt: string;
}

export interface AiTutorExplainResponse {
  titleDe: string;
  titleAr: string;
  explanationDe: string;
  explanationAr: string;
  rules: { de: string; ar: string }[];
  examples: BilingualExample[];
  commonMistake: CommonMistakeItem;
}

export interface AiTutorGeneratedExercise {
  id: string;
  promptDe: string;
  promptAr: string;
  options: string[];
  correctAnswer: string;
  explanationDe: string;
  explanationAr: string;
}
