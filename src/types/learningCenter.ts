export type LearningCenterLevel = 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';

export type LearningCenterCategory =
  | 'themenbibliothek'
  | 'grammatik'
  | 'wortschatz'
  | 'verben'
  | 'redemittel'
  | 'sprechen'
  | 'schreiben'
  | 'lesen'
  | 'hoeren'
  | 'aussprache'
  | 'alltag-deutschland'
  | 'pruefungsvorbereitung'
  | 'telc'
  | 'goethe'
  | 'oesd'
  | 'ausbildung-beruf'
  | 'studium-uni'
  | 'bewerbung-gespraech'
  | 'emails-briefe'
  | 'dialoge-rollenspiele'
  | 'diskussionen-debatten'
  | 'quiz'
  | 'modellpruefungen'
  | 'lernstrategien'
  | 'fehlerkorrektur'
  | 'woerterbuch'
  | 'redewendungen'
  | 'umgangssprache'
  | 'landeskunde'
  | 'aussprachetraining'
  | 'ai-tutor'
  // Legacy / integrated reference aliases kept accessible
  | 'praepositionen'
  | 'satzbau'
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
  | 'alltag-deutschland'
  | 'behoerden'
  | 'visum-migration'
  | 'kultur'
  | 'redewendungen-wortschatz'
  | 'synonyme-antonyme'
  | 'kollokationen';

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
  darija?: string;
  noteDe?: string;
  noteAr?: string;
}

export interface CommonMistakeItem {
  wrong: string;
  correct: string;
  explanationDe: string;
  explanationAr: string;
  explanationDarija?: string;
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
  level: LearningCenterLevel;
  titleDe: string;
  titleAr: string;
  difficulty?: 'leicht' | 'mittel' | 'anspruchsvoll';
  summaryDe: string;
  summaryAr: string;
  explanationDe: string;
  explanationAr: string;
  explanationDarija?: string;
  comparisonDe?: string;
  comparisonAr?: string;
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
  level: LearningCenterLevel;
  theme: VocabThemeId;
  word: string;
  article?: 'der' | 'die' | 'das';
  plural?: string;
  partOfSpeech: 'Nomen' | 'Verb' | 'Adjektiv' | 'Ausdruck';
  arTranslation: string;
  darijaTranslation?: string;
  exampleDe: string;
  exampleAr: string;
  synonyms?: string[];
  antonyms?: string[];
}

export interface IdiomEntry {
  id: string;
  level: LearningCenterLevel;
  subcategory: IdiomSubcategory;
  expressionDe: string;
  literalAr: string;
  meaningDe: string;
  meaningAr: string;
  darijaMeaning?: string;
  standardEquivalentDe?: string;
  exampleDe: string;
  exampleAr: string;
  usageTipDe: string;
  usageTipAr: string;
}

export interface RedemittelEntry {
  id: string;
  level: LearningCenterLevel;
  funcId: RedemittelFunctionId;
  register: 'formell' | 'informell' | 'neutral';
  phraseDe: string;
  meaningAr: string;
  exampleDe: string;
  exampleAr: string;
  tipDe?: string;
  tipAr?: string;
}

export type VerbTypeCategory =
  | 'regelmäßig'
  | 'unregelmäßig'
  | 'trennbar'
  | 'untrennbar'
  | 'reflexiv'
  | 'mit Präposition'
  | 'Modalverb'
  | 'Hilfsverb'
  | 'Funktionsverbgefüge'
  | 'gehoben';

export interface VerbEntry {
  id: string;
  level: LearningCenterLevel;
  infinitive: string;
  arTranslation: string;
  darijaTranslation?: string;
  verbType: VerbTypeCategory;
  auxiliaryVerb?: 'haben' | 'sein' | 'haben / sein';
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
  plusquamperfekt?: string;
  exampleDe: string;
  exampleAr: string;
  commonMistake?: CommonMistakeItem;
}

export interface PrepositionEntry {
  id: string;
  level: LearningCenterLevel;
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
  level: LearningCenterLevel;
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

export type SpecializedModuleCategory =
  | 'alltag-deutschland'
  | 'ausbildung-beruf'
  | 'studium-uni'
  | 'bewerbung-gespraech'
  | 'emails-briefe'
  | 'diskussionen-debatten'
  | 'lernstrategien'
  | 'landeskunde'
  | 'aussprachetraining'
  | 'umgangssprache';

export interface SpecializedModuleEntry {
  id: string;
  category: SpecializedModuleCategory;
  level: LearningCenterLevel;
  titleDe: string;
  titleAr: string;
  badgeDe: string;
  explanationDe: string;
  explanationAr: string;
  explanationDarija?: string;
  keyPoints: { de: string; ar: string }[];
  redemittel?: { de: string; ar: string }[];
  modelTitleDe?: string;
  modelTitleAr?: string;
  modelTextDe?: string;
  modelTextAr?: string;
  audioScript?: string;
  rubricDe?: string[];
  commonMistakes?: CommonMistakeItem[];
  practiceItems: InlinePracticeItem[];
}

export interface DialogueRoleplayItem {
  id: string;
  level: LearningCenterLevel;
  titleDe: string;
  titleAr: string;
  situationDe: string;
  situationAr: string;
  roleADe: string;
  roleBDe: string;
  tasksDe: string[];
  redemittel: { de: string; ar: string }[];
  turns: { speaker: 'A' | 'B'; name: string; de: string; ar: string }[];
  practiceItems: InlinePracticeItem[];
}

export interface ErrorCorrectionExercise {
  id: string;
  level: LearningCenterLevel;
  topicDe: string;
  topicAr: string;
  faultySentence: string;
  correctedSentence: string;
  acceptedCorrections: string[];
  errorHintDe: string;
  errorHintAr: string;
  explanationDe: string;
  explanationAr: string;
  explanationDarija: string;
}

export interface ExamPartRow {
  partDe: string;
  durationDe: string;
  taskTypesDe: string;
  strategyDe: string;
  strategyAr: string;
}

export interface ExamModelTask {
  id: string;
  partLabelDe: string;
  titleDe: string;
  titleAr: string;
  instructionsDe: string;
  instructionsAr: string;
  promptTextDe: string;
  modelSolutionDe: string;
  modelSolutionAr: string;
  evaluationChecklistDe: string[];
}

export interface ExamProviderLevelGuide {
  id: string;
  provider: 'telc' | 'goethe' | 'oesd';
  level: LearningCenterLevel;
  officialNameDe: string;
  officialNameAr: string;
  isModular: boolean;
  totalDurationDe: string;
  overviewDe: string;
  overviewAr: string;
  parts: ExamPartRow[];
  timeManagementDe: string[];
  redemittel: { de: string; ar: string }[];
  criteriaOverviewDe: string[];
  modelTask: ExamModelTask;
  practiceItems: InlinePracticeItem[];
}

export interface MatchingPair {
  id: string;
  left: string;
  right: string;
}

export interface QuizQuestion {
  id: string;
  level: LearningCenterLevel;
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
  level: LearningCenterLevel;
  mode: QuizModeFilter;
  difficulty: QuizDifficulty;
  score: number;
  maxScore: number;
  percentage: number;
  wrongQuestionIds: string[];
}

export interface WeakTopicStat {
  topicId: string;
  level: LearningCenterLevel;
  category: LearningCenterCategory;
  labelDe: string;
  labelAr: string;
  mistakes: number;
  lastSeen: string;
}

export interface PersonalLearningGoal {
  targetLevel: LearningCenterLevel;
  dailyMinutes: number;
  weeklyTopicsGoal: number;
  customGoalText: string;
}

export interface CustomVocabWord {
  id: string;
  word: string;
  article?: 'der' | 'die' | 'das' | '';
  arTranslation: string;
  exampleDe?: string;
  level?: LearningCenterLevel;
  addedAt: string;
}

export interface CustomVocabList {
  id: string;
  name: string;
  level: LearningCenterLevel | 'ALLE';
  words: CustomVocabWord[];
  createdAt: string;
}

export type LearningFontScale = 'normal' | 'large' | 'xlarge';

export interface LearningCenterProgress {
  completedTopicIds: string[];
  learnedWordIds: string[];
  reviewWordIds: string[];
  favoriteIds: string[];
  notesByTopicId: Record<string, string>;
  customVocabLists: CustomVocabList[];
  fontScale: LearningFontScale;
  learningGoals: PersonalLearningGoal;
  quizHistory: QuizAttemptRecord[];
  seenQuestionIds: string[];
  weakTopics: Record<string, WeakTopicStat>;
  lastLevel: LearningCenterLevel;
  lastCategory: LearningCenterCategory;
  updatedAt: string;
}

export interface GlobalSearchResult {
  id: string;
  titleDe: string;
  titleAr: string;
  snippetDe: string;
  category: LearningCenterCategory;
  categoryLabelDe: string;
  level: LearningCenterLevel;
  itemId: string;
}

export interface AiTutorExplainResponse {
  titleDe: string;
  titleAr: string;
  explanationDe: string;
  explanationAr: string;
  explanationDarija?: string;
  rules: { de: string; ar: string }[];
  examples: BilingualExample[];
  commonMistake: CommonMistakeItem;
  redemittel?: { de: string; ar: string }[];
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

export interface AiTutorCorrectionResponse {
  originalText: string;
  correctedText: string;
  improvedVersion: string;
  summaryDe: string;
  summaryAr: string;
  summaryDarija: string;
  errors: {
    wrong: string;
    correct: string;
    explanationDe: string;
    explanationAr: string;
    explanationDarija: string;
  }[];
  suggestedRedemittel: { de: string; ar: string }[];
}

export interface AiTutorAskResponse {
  headlineDe: string;
  headlineAr: string;
  answerDe: string;
  answerAr: string;
  answerDarija: string;
  examples: BilingualExample[];
  redemittel: { de: string; ar: string }[];
  studyTipDe: string;
  studyTipAr: string;
}

export interface AiTutorDialogueTurn {
  speaker: 'assistant' | 'student';
  textDe: string;
  translationAr?: string;
}

export interface AiTutorDialogueResponse {
  replyDe: string;
  replyAr: string;
  feedbackDe: string;
  feedbackAr: string;
  betterExpressionDe?: string;
  suggestedRepliesDe: string[];
}

/* ============================== MASSIVE THEMATIC LIBRARY A1–C2 ============================== */

export interface ThematicVocabItem {
  word: string;
  article?: 'der' | 'die' | 'das';
  plural?: string;
  ar: string;
  exampleDe: string;
  exampleAr: string;
}

export interface ThematicClozeItem {
  id: string;
  sentenceBefore: string;
  sentenceAfter: string;
  answer: string;
  acceptedAnswers?: string[];
  hintAr: string;
  explanationDe: string;
  explanationAr: string;
}

export interface ThematicTrueFalseItem {
  id: string;
  statementDe: string;
  statementAr: string;
  isTrue: boolean;
  explanationDe: string;
  explanationAr: string;
}

export interface ThematicRoleplayScenario {
  titleDe: string;
  titleAr: string;
  contextDe: string;
  contextAr: string;
  roleADe: string;
  roleAAr: string;
  roleBDe: string;
  roleBAr: string;
  guidingPointsDe: string[];
  starterPhrases: { de: string; ar: string }[];
}

export interface ThematicTopicSeed {
  id: string;
  level: LearningCenterLevel;
  categoryDe: string;
  categoryAr: string;
  titleDe: string;
  titleAr: string;
  difficulty: 'leicht' | 'mittel' | 'anspruchsvoll';
  summaryDe: string;
  summaryAr: string;
  goalsDe: string[];
  goalsAr: string[];
  grammarFocusDe: string;
  grammarFocusAr: string;
  grammarRuleDe: string;
  grammarRuleAr: string;
  grammarPattern: string;
  vocab: [string, string, string?, string?][]; // [germanWithOptionalArticle, arabic, exampleDe?, plural?]
  redemittel: [string, string][]; // [de, ar]
  readingDe: string;
  readingAr: string;
  listeningDe: string;
  listeningAr: string;
  writingPromptDe: string;
  writingPromptAr: string;
  writingModelDe: string;
  writingModelAr: string;
  dialogue: [string, string, string][]; // [speaker, de, ar]
  roleA: string;
  roleB: string;
  audioUrl?: string;
  targetGroups?: string[];
  isCustomCms?: boolean;
}

export interface ThematicTopicPackage {
  id: string;
  level: LearningCenterLevel;
  categoryDe: string;
  categoryAr: string;
  titleDe: string;
  titleAr: string;
  difficulty: 'leicht' | 'mittel' | 'anspruchsvoll';
  isCustomCms?: boolean;
  targetGroups?: string[];
  audioUrl?: string;
  // 1. Beschreibung & Lernziele
  descriptionDe: string;
  descriptionAr: string;
  goalsDe: string[];
  goalsAr: string[];
  // 2. Wortschatz DE + AR
  vocab: ThematicVocabItem[];
  // 3. Beispielsätze & Redemittel
  examples: BilingualExample[];
  redemittel: { de: string; ar: string }[];
  // 4. Grammatik passend zum Niveau
  grammar: {
    titleDe: string;
    titleAr: string;
    pattern: string;
    ruleDe: string;
    ruleAr: string;
    examples: BilingualExample[];
  };
  // 5. Lesetext + Verständnisfragen
  reading: {
    titleDe: string;
    textDe: string;
    textAr: string;
    questions: InlinePracticeItem[];
  };
  // 6. Hörverstehen + Audio + Aufgaben
  listening: {
    titleDe: string;
    scriptDe: string;
    scriptAr: string;
    audioUrl?: string;
    questions: InlinePracticeItem[];
  };
  // 7. Schreibaufgabe + Musterlösung
  writing: {
    promptDe: string;
    promptAr: string;
    checklistDe: string[];
    modelSolutionDe: string;
    modelSolutionAr: string;
  };
  // 8. Sprechübungen & Dialoge
  speaking: {
    dialogue: { speaker: string; de: string; ar: string }[];
    speakingPromptsDe: string[];
    speakingPromptsAr: string[];
  };
  // 9. Rollenspiele für Partnerarbeit
  roleplay: ThematicRoleplayScenario;
  // 10. Multiple-Choice-Übungen
  multipleChoice: InlinePracticeItem[];
  // 11. Lückentexte
  clozeExercises: ThematicClozeItem[];
  // 12. Zuordnungsübungen
  matchingPairs: MatchingPair[];
  // 13. Richtig-oder-falsch-Aufgaben
  trueFalseExercises: ThematicTrueFalseItem[];
  // 14 & 15. Abschlusstest + Lösungen mit ausführlichen Erklärungen
  finalTest: InlinePracticeItem[];
}

export interface LearningCenterCmsTopic {
  id: string;
  level: LearningCenterLevel;
  categoryDe: string;
  categoryAr: string;
  titleDe: string;
  titleAr: string;
  difficulty: 'leicht' | 'mittel' | 'anspruchsvoll';
  summaryDe: string;
  summaryAr: string;
  audioUrl?: string;
  materialUrl?: string;
  targetGroups: string[];
  published: boolean;
  payloadJson: string;
  createdByUid: string;
  createdAt?: string;
  updatedAt?: string;
}

