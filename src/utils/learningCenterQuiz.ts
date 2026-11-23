import { GRAMMAR_TOPICS } from '../data/learningCenter/grammarData';
import { VOCAB_ENTRIES } from '../data/learningCenter/vocabData';
import { SKILL_LESSONS, VERB_ENTRIES } from '../data/learningCenter/verbsPrepsAndSkillsData';
import { QUIZ_BANK_QUESTIONS } from '../data/learningCenter/quizBankData';
import type { ExamLevel } from '../types/exam';
import type {
  LearningCenterCategory,
  LearningCenterProgress,
  QuizDifficulty,
  QuizModeFilter,
  QuizQuestion,
  WeakTopicStat,
} from '../types/learningCenter';

export const LEARNING_CENTER_LEVELS: ExamLevel[] = ['A1', 'A2', 'B1', 'B2', 'C1'];

export interface LearningCenterCategoryMeta {
  id: LearningCenterCategory;
  number: number;
  labelDe: string;
  labelAr: string;
  shortDe: string;
}

export const LEARNING_CENTER_CATEGORIES: LearningCenterCategoryMeta[] = [
  { id: 'grammatik', number: 1, labelDe: 'Grammatik', labelAr: 'القواعد', shortDe: 'Grammatik' },
  { id: 'wortschatz', number: 2, labelDe: 'Wortschatz', labelAr: 'المفردات', shortDe: 'Wortschatz' },
  { id: 'redewendungen', number: 3, labelDe: 'Redewendungen', labelAr: 'التعابير الاصطلاحية', shortDe: 'Redewendungen' },
  { id: 'redemittel', number: 4, labelDe: 'Redemittel', labelAr: 'العبارات والتعبيرات المهمة', shortDe: 'Redemittel' },
  { id: 'verben', number: 5, labelDe: 'Verben', labelAr: 'الأفعال', shortDe: 'Verben' },
  { id: 'praepositionen', number: 6, labelDe: 'Präpositionen', labelAr: 'حروف الجر', shortDe: 'Präpositionen' },
  { id: 'satzbau', number: 7, labelDe: 'Satzbau', labelAr: 'تركيب الجمل', shortDe: 'Satzbau' },
  { id: 'aussprache', number: 8, labelDe: 'Aussprache', labelAr: 'النطق', shortDe: 'Aussprache' },
  { id: 'schreiben', number: 9, labelDe: 'Schreiben', labelAr: 'الكتابة', shortDe: 'Schreiben' },
  { id: 'sprechen', number: 10, labelDe: 'Sprechen', labelAr: 'المحادثة', shortDe: 'Sprechen' },
  { id: 'hoeren', number: 11, labelDe: 'Hören', labelAr: 'الاستماع', shortDe: 'Hören' },
  { id: 'lesen', number: 12, labelDe: 'Lesen', labelAr: 'القراءة', shortDe: 'Lesen' },
  { id: 'quiz', number: 13, labelDe: 'Quiz und Übungen', labelAr: 'الاختبارات والتمارين', shortDe: 'Quiz & Übungen' },
  { id: 'pruefungstipps', number: 14, labelDe: 'Prüfungstipps', labelAr: 'نصائح الامتحانات', shortDe: 'Prüfungstipps' },
];

export const QUIZ_MODE_OPTIONS: {
  id: QuizModeFilter;
  labelDe: string;
  labelAr: string;
}[] = [
  { id: 'mixed', labelDe: 'Gemischter Niveau-Test', labelAr: 'اختبار شامل للمستوى' },
  { id: 'grammar', labelDe: 'Grammatiktest', labelAr: 'اختبار القواعد' },
  { id: 'vocabulary', labelDe: 'Wortschatztest', labelAr: 'اختبار المفردات' },
  { id: 'article-training', labelDe: 'Artikeltraining (der/die/das)', labelAr: 'تدريب أدوات التعريف' },
  { id: 'verb-conjugation', labelDe: 'Verbkonjugation', labelAr: 'تصريف الأفعال' },
  { id: 'fill-blank', labelDe: 'Lückentexte', labelAr: 'ملء الفراغات' },
  { id: 'sentence-order', labelDe: 'Satzbau-Training', labelAr: 'تركيب الجمل' },
  { id: 'true-false', labelDe: 'Richtig oder Falsch', labelAr: 'صح أم خطأ' },
  { id: 'matching', labelDe: 'Zuordnungsübungen', labelAr: 'تمارين المطابقة' },
  { id: 'translation', labelDe: 'Übersetzungsübungen', labelAr: 'تمارين الترجمة' },
];

export function normalizeTextAnswer(raw: string): string {
  return raw
    .trim()
    .toLowerCase()
    .replace(/[.,!?;:„“"‚‘'()]/g, '')
    .replace(/\s+/g, ' ');
}

function shuffleWithRng<T>(items: T[], rng: () => number): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    const tmp = copy[i];
    copy[i] = copy[j];
    copy[j] = tmp;
  }
  return copy;
}

function buildGrammarDerivedQuestions(level: ExamLevel): QuizQuestion[] {
  const result: QuizQuestion[] = [];
  const topics = GRAMMAR_TOPICS.filter((t) => t.level === level);
  for (const topic of topics) {
    const items = [...topic.quizItems, ...topic.practiceItems];
    items.forEach((item, idx) => {
      result.push({
        id: `gq-${topic.id}-${item.id}`,
        level,
        category: 'grammatik',
        topicId: topic.id,
        topicLabelDe: topic.titleDe,
        topicLabelAr: topic.titleAr,
        format: 'multiple-choice',
        difficulty: idx === 0 ? 'leicht' : idx === 1 ? 'mittel' : 'schwer',
        promptDe: item.promptDe,
        promptAr: item.promptAr,
        options: item.options,
        correctAnswer: item.correctAnswer,
        explanationDe: item.explanationDe,
        explanationAr: item.explanationAr,
      });
    });
  }
  return result;
}

function buildSkillDerivedQuestions(level: ExamLevel): QuizQuestion[] {
  const result: QuizQuestion[] = [];
  const lessons = SKILL_LESSONS.filter((l) => l.level === level);
  for (const lesson of lessons) {
    lesson.practiceItems.forEach((item, idx) => {
      result.push({
        id: `sq-${lesson.id}-${item.id}`,
        level,
        category: lesson.category,
        topicId: lesson.id,
        topicLabelDe: lesson.titleDe,
        topicLabelAr: lesson.titleAr,
        format: 'multiple-choice',
        difficulty: idx === 0 ? 'mittel' : 'schwer',
        promptDe: item.promptDe,
        promptAr: item.promptAr,
        options: item.options,
        correctAnswer: item.correctAnswer,
        explanationDe: item.explanationDe,
        explanationAr: item.explanationAr,
      });
    });
  }
  return result;
}

function buildArticleQuestions(level: ExamLevel): QuizQuestion[] {
  const nouns = VOCAB_ENTRIES.filter(
    (entry) => entry.level === level && entry.partOfSpeech === 'Nomen' && entry.article
  );
  return nouns.map((entry, idx) => ({
    id: `art-${entry.id}`,
    level,
    category: 'wortschatz',
    topicId: `vocab-theme-${entry.theme}`,
    topicLabelDe: `Artikeltraining: ${entry.word}`,
    topicLabelAr: `أداة التعريف: ${entry.arTranslation}`,
    format: 'article-training',
    difficulty: idx % 3 === 0 ? 'leicht' : idx % 3 === 1 ? 'mittel' : 'schwer',
    promptDe: `Welcher bestimmte Artikel passt zu „${entry.word}“ (${entry.arTranslation})?`,
    promptAr: `ما أداة التعريف الصحيحة لكلمة «${entry.word}» (${entry.arTranslation})؟`,
    contextSentence: `___ ${entry.word}${entry.plural ? ` (Plural: ${entry.plural})` : ''}`,
    options: ['der', 'die', 'das'],
    correctAnswer: entry.article!,
    explanationDe: `Richtig ist „${entry.article} ${entry.word}“. Beispiel: ${entry.exampleDe}`,
    explanationAr: `الصحيح هو «${entry.article} ${entry.word}» (${entry.arTranslation}). مثال: ${entry.exampleAr}`,
  }));
}

function buildVocabMeaningQuestions(level: ExamLevel): QuizQuestion[] {
  const entries = VOCAB_ENTRIES.filter((entry) => entry.level === level);
  if (entries.length < 4) return [];
  return entries.map((entry, idx) => {
    const distractors: string[] = [];
    for (let offset = 1; distractors.length < 3 && offset < entries.length; offset++) {
      const candidate = entries[(idx + offset * 2) % entries.length];
      if (candidate.id !== entry.id && !distractors.includes(candidate.arTranslation)) {
        distractors.push(candidate.arTranslation);
      }
    }
    const labelDe = entry.article ? `${entry.article} ${entry.word}` : entry.word;
    const options = [entry.arTranslation, ...distractors].sort((a, b) => a.localeCompare(b, 'ar'));
    return {
      id: `voc-${entry.id}`,
      level,
      category: 'wortschatz',
      topicId: `vocab-theme-${entry.theme}`,
      topicLabelDe: `Wortschatz: ${labelDe}`,
      topicLabelAr: `المفردات: ${entry.arTranslation}`,
      format: 'multiple-choice',
      difficulty: idx % 3 === 0 ? 'leicht' : idx % 3 === 1 ? 'mittel' : 'schwer',
      promptDe: `Was bedeutet „${labelDe}“ auf Arabisch?`,
      promptAr: `ما معنى كلمة «${labelDe}» باللغة العربية؟`,
      contextSentence: entry.exampleDe,
      options,
      correctAnswer: entry.arTranslation,
      explanationDe: `„${labelDe}“ bedeutet „${entry.arTranslation}“. Beispiel: ${entry.exampleDe}`,
      explanationAr: `«${labelDe}» تعني «${entry.arTranslation}». مثال: ${entry.exampleAr}`,
    };
  });
}

function buildVerbConjugationQuestions(level: ExamLevel): QuizQuestion[] {
  const verbs = VERB_ENTRIES.filter((v) => v.level === level);
  const questions: QuizQuestion[] = [];
  verbs.forEach((verb, idx) => {
    const forms: { pronoun: string; expected: string; key: string }[] = [
      { pronoun: 'er / sie', expected: verb.conjugation.erSieEs, key: 'er' },
      { pronoun: 'du', expected: verb.conjugation.du, key: 'du' },
    ];
    forms.forEach((f, fIdx) => {
      const uniqueOptions = Array.from(
        new Set([
          f.expected,
          verb.conjugation.ich,
          verb.conjugation.wir,
          verb.conjugation.ihr,
          verb.praeteritum,
        ])
      ).slice(0, 4);
      questions.push({
        id: `verb-${verb.id}-${f.key}`,
        level,
        category: 'verben',
        topicId: verb.id,
        topicLabelDe: `Verbkonjugation: ${verb.infinitive}`,
        topicLabelAr: `تصريف الفعل: ${verb.infinitive} (${verb.arTranslation})`,
        format: 'verb-conjugation',
        difficulty: fIdx === 0 ? (idx % 2 === 0 ? 'leicht' : 'mittel') : 'schwer',
        promptDe: `Wie lautet die richtige Präsensform von „${verb.infinitive}“ (${verb.arTranslation}) für „${f.pronoun}“?`,
        promptAr: `ما التصريف الصحيح في المضارع للفعل «${verb.infinitive}» (${verb.arTranslation}) مع الضمير «${f.pronoun}»؟`,
        contextSentence: `${f.pronoun} ___ · Perfekt: ${verb.perfekt}`,
        options: uniqueOptions,
        acceptedAnswers: [f.expected],
        correctAnswer: f.expected,
        explanationDe: `Präsens (${f.pronoun}): ${f.expected} · Präteritum: ${verb.praeteritum} · Perfekt: ${verb.perfekt}. Beispiel: ${verb.exampleDe}`,
        explanationAr: `المضارع (${f.pronoun}): ${f.expected} · الماضي البسيط: ${verb.praeteritum} · الماضي التام: ${verb.perfekt}. مثال: ${verb.exampleAr}`,
      });
    });
  });
  return questions;
}

export function buildQuestionPool(
  level: ExamLevel,
  mode: QuizModeFilter,
  difficulty: QuizDifficulty = 'alle'
): QuizQuestion[] {
  const curated = QUIZ_BANK_QUESTIONS.filter((q) => q.level === level);
  const grammarQs = buildGrammarDerivedQuestions(level);
  const skillQs = buildSkillDerivedQuestions(level);
  const articleQs = buildArticleQuestions(level);
  const vocabQs = buildVocabMeaningQuestions(level);
  const verbQs = buildVerbConjugationQuestions(level);

  let pool: QuizQuestion[];
  switch (mode) {
    case 'grammar':
      pool = [
        ...grammarQs,
        ...curated.filter((q) => q.category === 'grammatik' || q.category === 'praepositionen'),
      ];
      break;
    case 'vocabulary':
      pool = [...vocabQs, ...curated.filter((q) => q.category === 'wortschatz')];
      break;
    case 'article-training':
      pool = articleQs;
      break;
    case 'verb-conjugation':
      pool = verbQs;
      break;
    case 'fill-blank':
      pool = curated.filter((q) => q.format === 'fill-blank');
      break;
    case 'sentence-order':
      pool = curated.filter((q) => q.format === 'sentence-order');
      break;
    case 'true-false':
      pool = curated.filter((q) => q.format === 'true-false');
      break;
    case 'matching':
      pool = curated.filter((q) => q.format === 'matching');
      break;
    case 'translation':
      pool = curated.filter((q) => q.format === 'translation');
      break;
    case 'mixed':
    default:
      pool = [...curated, ...grammarQs, ...articleQs, ...vocabQs, ...verbQs, ...skillQs];
      break;
  }

  if (difficulty !== 'alle') {
    const filtered = pool.filter((q) => q.difficulty === difficulty);
    if (filtered.length > 0) {
      return filtered;
    }
  }
  return pool;
}

export function buildAllLevelQuestions(level: ExamLevel): QuizQuestion[] {
  return buildQuestionPool(level, 'mixed', 'alle');
}

export interface GenerateQuizSessionOptions {
  level: ExamLevel;
  mode: QuizModeFilter;
  difficulty?: QuizDifficulty;
  count?: number;
  seenQuestionIds?: string[];
  onlyQuestionIds?: string[];
  rng?: () => number;
}

export function generateQuizSession(options: GenerateQuizSessionOptions): QuizQuestion[] {
  const {
    level,
    mode,
    difficulty = 'alle',
    count = 8,
    seenQuestionIds = [],
    onlyQuestionIds,
    rng = Math.random,
  } = options;

  if (onlyQuestionIds && onlyQuestionIds.length > 0) {
    const allPool = buildAllLevelQuestions(level);
    const idSet = new Set(onlyQuestionIds);
    const targeted = allPool.filter((q) => idSet.has(q.id));
    if (targeted.length > 0) {
      return shuffleWithRng(targeted, rng);
    }
  }

  const pool = buildQuestionPool(level, mode, difficulty);
  if (pool.length === 0) return [];

  const seenSet = new Set(seenQuestionIds);
  const unseen = shuffleWithRng(
    pool.filter((q) => !seenSet.has(q.id)),
    rng
  );
  const seen = shuffleWithRng(
    pool.filter((q) => seenSet.has(q.id)),
    rng
  );

  // In mixed mode, ensure diverse formats are sampled first when available
  if (mode === 'mixed' && unseen.length > 0) {
    const picked: QuizQuestion[] = [];
    const pickedIds = new Set<string>();
    const preferredFormats: QuizQuestion['format'][] = [
      'multiple-choice',
      'fill-blank',
      'sentence-order',
      'true-false',
      'matching',
      'translation',
      'article-training',
      'verb-conjugation',
    ];
    for (const fmt of preferredFormats) {
      if (picked.length >= count) break;
      const match = unseen.find((q) => q.format === fmt && !pickedIds.has(q.id));
      if (match) {
        picked.push(match);
        pickedIds.add(match.id);
      }
    }
    for (const q of [...unseen, ...seen]) {
      if (picked.length >= count) break;
      if (!pickedIds.has(q.id)) {
        picked.push(q);
        pickedIds.add(q.id);
      }
    }
    return picked;
  }

  return [...unseen, ...seen].slice(0, Math.min(count, pool.length));
}

export type QuizUserAnswer = string | string[] | Record<string, string>;

export interface QuizGradeResult {
  isCorrect: boolean;
  displayUserAnswer: string;
  displayCorrectAnswer: string;
}

export function gradeQuizAnswer(
  question: QuizQuestion,
  userAnswer: QuizUserAnswer
): QuizGradeResult {
  if (question.format === 'sentence-order') {
    const tokens = Array.isArray(userAnswer)
      ? userAnswer
      : typeof userAnswer === 'string'
        ? userAnswer.trim().split(/\s+/).filter(Boolean)
        : [];
    const joined = tokens.join(' ').trim();
    const expected = (question.orderedTokens ?? []).join(' ').trim() || question.correctAnswer;
    const isCorrect = normalizeTextAnswer(joined) === normalizeTextAnswer(expected);
    return {
      isCorrect,
      displayUserAnswer: joined || '—',
      displayCorrectAnswer: expected,
    };
  }

  if (question.format === 'matching') {
    const pairs = question.matchingPairs ?? [];
    const map =
      userAnswer && typeof userAnswer === 'object' && !Array.isArray(userAnswer)
        ? userAnswer
        : {};
    const allMatched =
      pairs.length > 0 && pairs.every((pair) => (map[pair.id] ?? '').trim() === pair.right.trim());
    const userSummary = pairs
      .map((p) => `${p.left} → ${map[p.id] || '?'}`)
      .join(' · ');
    const correctSummary = pairs.map((p) => `${p.left} → ${p.right}`).join(' · ');
    return {
      isCorrect: allMatched,
      displayUserAnswer: userSummary || '—',
      displayCorrectAnswer: correctSummary,
    };
  }

  const rawText = typeof userAnswer === 'string' ? userAnswer.trim() : '';
  if (
    question.format === 'fill-blank' ||
    question.format === 'translation' ||
    question.format === 'verb-conjugation'
  ) {
    const candidates =
      question.acceptedAnswers && question.acceptedAnswers.length > 0
        ? [question.correctAnswer, ...question.acceptedAnswers]
        : [question.correctAnswer];
    const normalizedUser = normalizeTextAnswer(rawText);
    const isCorrect =
      normalizedUser.length > 0 &&
      candidates.some((cand) => normalizeTextAnswer(cand) === normalizedUser);
    return {
      isCorrect,
      displayUserAnswer: rawText || '—',
      displayCorrectAnswer: question.correctAnswer,
    };
  }

  const isCorrect = normalizeTextAnswer(rawText) === normalizeTextAnswer(question.correctAnswer);
  return {
    isCorrect,
    displayUserAnswer: rawText || '—',
    displayCorrectAnswer: question.correctAnswer,
  };
}

export interface LevelProgressSummary {
  level: ExamLevel;
  completedTopics: number;
  totalTopics: number;
  learnedWords: number;
  totalWords: number;
  quizAttempts: number;
  avgQuizScore: number;
  overallPercent: number;
}

export interface LearningCenterAnalytics {
  completedTopicsCount: number;
  totalTopicsCount: number;
  learnedWordsCount: number;
  totalWordsCount: number;
  reviewWordsCount: number;
  quizAttemptsCount: number;
  averageQuizPercent: number;
  levelSummaries: LevelProgressSummary[];
  topWeakTopics: WeakTopicStat[];
  recommendedRepetitions: {
    id: string;
    labelDe: string;
    labelAr: string;
    level: ExamLevel;
    category: LearningCenterCategory;
    reasonDe: string;
    reasonAr: string;
  }[];
  recommendations: {
    de: string;
    ar: string;
    level: ExamLevel;
    category: LearningCenterCategory;
  }[];
}

export function getAllTopicIdsByLevel(level: ExamLevel): string[] {
  const grammarIds = GRAMMAR_TOPICS.filter((g) => g.level === level).map((g) => g.id);
  const skillIds = SKILL_LESSONS.filter((s) => s.level === level).map((s) => s.id);
  return [...grammarIds, ...skillIds];
}

export function computeLearningCenterAnalytics(
  progress: LearningCenterProgress
): LearningCenterAnalytics {
  const completedSet = new Set(progress.completedTopicIds);
  const learnedSet = new Set(progress.learnedWordIds);

  const levelSummaries: LevelProgressSummary[] = LEARNING_CENTER_LEVELS.map((level) => {
    const levelTopicIds = getAllTopicIdsByLevel(level);
    const completedTopics = levelTopicIds.filter((id) => completedSet.has(id)).length;
    const levelWords = VOCAB_ENTRIES.filter((v) => v.level === level);
    const learnedWords = levelWords.filter((v) => learnedSet.has(v.id)).length;
    const levelQuizzes = progress.quizHistory.filter((q) => q.level === level);
    const avgQuizScore =
      levelQuizzes.length > 0
        ? Math.round(
            levelQuizzes.reduce((acc, q) => acc + q.percentage, 0) / levelQuizzes.length
          )
        : 0;

    const topicRatio = levelTopicIds.length > 0 ? completedTopics / levelTopicIds.length : 0;
    const wordRatio = levelWords.length > 0 ? learnedWords / levelWords.length : 0;
    const quizRatio = levelQuizzes.length > 0 ? avgQuizScore / 100 : 0;
    const overallPercent = Math.round((topicRatio * 0.45 + wordRatio * 0.35 + quizRatio * 0.2) * 100);

    return {
      level,
      completedTopics,
      totalTopics: levelTopicIds.length,
      learnedWords,
      totalWords: levelWords.length,
      quizAttempts: levelQuizzes.length,
      avgQuizScore,
      overallPercent,
    };
  });

  const totalTopicsCount = levelSummaries.reduce((acc, s) => acc + s.totalTopics, 0);
  const completedTopicsCount = levelSummaries.reduce((acc, s) => acc + s.completedTopics, 0);
  const totalWordsCount = VOCAB_ENTRIES.length;
  const learnedWordsCount = VOCAB_ENTRIES.filter((v) => learnedSet.has(v.id)).length;
  const quizAttemptsCount = progress.quizHistory.length;
  const averageQuizPercent =
    quizAttemptsCount > 0
      ? Math.round(
          progress.quizHistory.reduce((acc, q) => acc + q.percentage, 0) / quizAttemptsCount
        )
      : 0;

  const topWeakTopics = Object.values(progress.weakTopics)
    .filter((w) => w.mistakes > 0)
    .sort((a, b) => b.mistakes - a.mistakes)
    .slice(0, 6);

  const recommendedRepetitions: LearningCenterAnalytics['recommendedRepetitions'] = [];
  topWeakTopics.slice(0, 4).forEach((weak) => {
    recommendedRepetitions.push({
      id: `weak-${weak.topicId}`,
      labelDe: weak.labelDe,
      labelAr: weak.labelAr,
      level: weak.level,
      category: weak.category,
      reasonDe: `${weak.mistakes} Fehler in bisherigen Quiz-Durchgängen`,
      reasonAr: `${weak.mistakes} أخطاء في الاختبارات السابقة`,
    });
  });

  if (progress.reviewWordIds.length > 0) {
    const firstWord = VOCAB_ENTRIES.find((w) => w.id === progress.reviewWordIds[0]);
    recommendedRepetitions.push({
      id: 'review-words',
      labelDe: `${progress.reviewWordIds.length} markierte Wörter wiederholen`,
      labelAr: `مراجعة ${progress.reviewWordIds.length} كلمات محددة للحفظ`,
      level: firstWord?.level ?? progress.lastLevel,
      category: 'wortschatz',
      reasonDe: 'Aus deiner persönlichen Wiederholungsliste',
      reasonAr: 'من قائمة المراجعة الشخصية الخاصة بك',
    });
  }

  const recommendations: LearningCenterAnalytics['recommendations'] = [];
  if (topWeakTopics.length > 0) {
    const worst = topWeakTopics[0];
    recommendations.push({
      de: `Wiederhole „${worst.labelDe}“ (${worst.level}) und starte anschließend ein gezieltes Übungsquiz.`,
      ar: `راجع درس «${worst.labelAr}» في مستوى ${worst.level} ثم نفّذ اختباراً قصيراً لتثبيت القاعدة.`,
      level: worst.level,
      category: worst.category,
    });
  }
  const activeSummary =
    levelSummaries.find((s) => s.level === progress.lastLevel) ?? levelSummaries[0];
  if (activeSummary.completedTopics < activeSummary.totalTopics) {
    recommendations.push({
      de: `Auf Niveau ${activeSummary.level} hast du ${activeSummary.completedTopics} von ${activeSummary.totalTopics} Lektionen abgeschlossen. Mache mit der nächsten Grammatik- oder Fertigkeitslektion weiter.`,
      ar: `في مستوى ${activeSummary.level} أنهيت ${activeSummary.completedTopics} من أصل ${activeSummary.totalTopics} دروس. واصل بالدرس التالي في القواعد أو المهارات.`,
      level: activeSummary.level,
      category: 'grammatik',
    });
  }
  if (activeSummary.learnedWords < Math.min(8, activeSummary.totalWords)) {
    recommendations.push({
      de: `Trainiere täglich 5 neue Wörter auf Niveau ${activeSummary.level} inkl. Artikel und Aussprache-Audio.`,
      ar: `تدرّب يومياً على 5 كلمات جديدة في مستوى ${activeSummary.level} مع أداة التعريف والاستماع للنطق.`,
      level: activeSummary.level,
      category: 'wortschatz',
    });
  }
  if (activeSummary.quizAttempts === 0) {
    recommendations.push({
      de: `Starte deinen ersten gemischten Niveau-Test für ${activeSummary.level}, um Stärken und Schwächen zu erkennen.`,
      ar: `ابدأ أول اختبار شامل لمستوى ${activeSummary.level} لتحديد نقاط القوة ونقاط الضعف بدقة.`,
      level: activeSummary.level,
      category: 'quiz',
    });
  }

  return {
    completedTopicsCount,
    totalTopicsCount,
    learnedWordsCount,
    totalWordsCount,
    reviewWordsCount: progress.reviewWordIds.length,
    quizAttemptsCount,
    averageQuizPercent,
    levelSummaries,
    topWeakTopics,
    recommendedRepetitions,
    recommendations,
  };
}
