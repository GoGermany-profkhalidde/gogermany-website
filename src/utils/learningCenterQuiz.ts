import { GRAMMAR_TOPICS } from '../data/learningCenter/grammarData';
import { VOCAB_ENTRIES } from '../data/learningCenter/vocabData';
import { IDIOM_ENTRIES, REDEMITTEL_ENTRIES } from '../data/learningCenter/expressionsData';
import {
  PREPOSITION_ENTRIES,
  SKILL_LESSONS,
  VERB_ENTRIES,
} from '../data/learningCenter/verbsPrepsAndSkillsData';
import { QUIZ_BANK_QUESTIONS } from '../data/learningCenter/quizBankData';
import {
  C2_GRAMMAR_TOPICS,
  C2_IDIOM_ENTRIES,
  C2_PREPOSITION_ENTRIES,
  C2_QUIZ_BANK_QUESTIONS,
  C2_REDEMITTEL_ENTRIES,
  C2_SKILL_LESSONS,
  C2_VERB_ENTRIES,
  C2_VOCAB_ENTRIES,
} from '../data/learningCenter/c2ExtensionsData';
import {
  GRAMMAR_DARIJA_ENRICHMENT,
  VOCAB_DARIJA_HINTS,
} from '../data/learningCenter/darijaMetadata';
import {
  DIALOGUE_ROLEPLAY_ITEMS,
  SPECIALIZED_MODULE_ENTRIES,
} from '../data/learningCenter/specializedModulesData';
import {
  PRO_GRAMMAR_TOPICS,
  PRO_QUIZ_QUESTIONS,
  PRO_VOCAB_ENTRIES,
} from '../data/learningCenter/proExpansionData';
import {
  RICH_GRAMMAR_TOPICS,
  RICH_IDIOM_ENTRIES,
  RICH_PREPOSITION_ENTRIES,
  RICH_QUIZ_QUESTIONS,
  RICH_REDEMITTEL_ENTRIES,
  RICH_SKILL_LESSONS,
  RICH_VERB_ENTRIES,
  RICH_VOCAB_ENTRIES,
} from '../data/learningCenter/richTopicsExpansionData';
import {
  EXPANDED_GRAMMAR_TOPICS,
  EXPANDED_SKILL_LESSONS,
  EXPANDED_VOCAB_ENTRIES,
} from '../data/learningCenter/expandedCentersData';
import { BUILTIN_THEMATIC_SEEDS } from './thematicPackageBuilder';
import type {
  GrammarTopic,
  IdiomEntry,
  LearningCenterCategory,
  LearningCenterLevel,
  LearningCenterProgress,
  PrepositionEntry,
  QuizDifficulty,
  QuizModeFilter,
  QuizQuestion,
  RedemittelEntry,
  SkillLesson,
  VerbEntry,
  VocabEntry,
  WeakTopicStat,
} from '../types/learningCenter';

export const LEARNING_CENTER_LEVELS: LearningCenterLevel[] = [
  'A1',
  'A2',
  'B1',
  'B2',
  'C1',
  'C2',
];

export const ALL_GRAMMAR_TOPICS: GrammarTopic[] = [
  ...GRAMMAR_TOPICS.map((topic) => {
    const extra = GRAMMAR_DARIJA_ENRICHMENT[topic.id];
    return extra
      ? {
          ...topic,
          explanationDarija: topic.explanationDarija ?? extra.explanationDarija,
          comparisonDe: topic.comparisonDe ?? extra.comparisonDe,
          comparisonAr: topic.comparisonAr ?? extra.comparisonAr,
          difficulty: topic.difficulty ?? extra.difficulty,
        }
      : topic;
  }),
  ...PRO_GRAMMAR_TOPICS,
  ...RICH_GRAMMAR_TOPICS,
  ...EXPANDED_GRAMMAR_TOPICS,
  ...C2_GRAMMAR_TOPICS,
];

export const ALL_VOCAB_ENTRIES: VocabEntry[] = [
  ...VOCAB_ENTRIES.map((v) => ({
    ...v,
    darijaTranslation: v.darijaTranslation ?? VOCAB_DARIJA_HINTS[v.id],
  })),
  ...PRO_VOCAB_ENTRIES,
  ...RICH_VOCAB_ENTRIES,
  ...EXPANDED_VOCAB_ENTRIES,
  ...C2_VOCAB_ENTRIES,
];

export const ALL_IDIOM_ENTRIES: IdiomEntry[] = [
  ...IDIOM_ENTRIES,
  ...RICH_IDIOM_ENTRIES,
  ...C2_IDIOM_ENTRIES,
];

export const ALL_REDEMITTEL_ENTRIES: RedemittelEntry[] = [
  ...REDEMITTEL_ENTRIES,
  ...RICH_REDEMITTEL_ENTRIES,
  ...C2_REDEMITTEL_ENTRIES,
];

export const ALL_VERB_ENTRIES: VerbEntry[] = [
  ...VERB_ENTRIES,
  ...RICH_VERB_ENTRIES,
  ...C2_VERB_ENTRIES,
];

export const ALL_PREPOSITION_ENTRIES: PrepositionEntry[] = [
  ...PREPOSITION_ENTRIES,
  ...RICH_PREPOSITION_ENTRIES,
  ...C2_PREPOSITION_ENTRIES,
];

export const ALL_SKILL_LESSONS: SkillLesson[] = [
  ...SKILL_LESSONS,
  ...RICH_SKILL_LESSONS,
  ...EXPANDED_SKILL_LESSONS,
  ...C2_SKILL_LESSONS,
];

export const ALL_QUIZ_BANK_QUESTIONS: QuizQuestion[] = [
  ...QUIZ_BANK_QUESTIONS,
  ...PRO_QUIZ_QUESTIONS,
  ...RICH_QUIZ_QUESTIONS,
  ...C2_QUIZ_BANK_QUESTIONS,
];

export type LearningCenterNavGroupId =
  | 'sprachbausteine'
  | 'fertigkeiten'
  | 'pruefungen'
  | 'deutschland-karriere'
  | 'training-ki';

export interface LearningCenterNavGroup {
  id: LearningCenterNavGroupId;
  titleDe: string;
  titleAr: string;
}

export const LEARNING_CENTER_NAV_GROUPS: LearningCenterNavGroup[] = [
  { id: 'sprachbausteine', titleDe: 'Sprachsystem & Wortschatz', titleAr: 'القواعد والمفردات والأفعال' },
  { id: 'fertigkeiten', titleDe: 'Fertigkeiten & Kommunikation', titleAr: 'المهارات الأربع والتواصل' },
  { id: 'pruefungen', titleDe: 'Prüfungen A1–C2', titleAr: 'التحضير للامتحانات A1–C2' },
  { id: 'deutschland-karriere', titleDe: 'Deutschland, Beruf & Studium', titleAr: 'الحياة والعمل والدراسة في ألمانيا' },
  { id: 'training-ki', titleDe: 'Training & Analyse', titleAr: 'التدريب والتصحيح' },
];

export interface LearningCenterCategoryMeta {
  id: LearningCenterCategory;
  number: number;
  group: LearningCenterNavGroupId;
  labelDe: string;
  labelAr: string;
  shortDe: string;
}

/**
 * Alle 30 Hauptbereiche des GoGermany Deutsch-Lernzentrums A1–C2
 * — alle direkt anklickbar, ohne Sperren und vollständig mit Inhalten bestückt.
 */
export const LEARNING_CENTER_CATEGORIES: LearningCenterCategoryMeta[] = [
  { id: 'themenbibliothek', number: 1, group: 'sprachbausteine', labelDe: 'Themenbibliothek A1–C2', labelAr: 'مكتبة المواضيع الشاملة A1–C2', shortDe: 'Themenbibliothek' },
  { id: 'grammatik', number: 2, group: 'sprachbausteine', labelDe: 'Grammatik', labelAr: 'القواعد', shortDe: 'Grammatik' },
  { id: 'wortschatz', number: 3, group: 'sprachbausteine', labelDe: 'Wortschatz', labelAr: 'المفردات', shortDe: 'Wortschatz' },
  { id: 'verben', number: 4, group: 'sprachbausteine', labelDe: 'Verben', labelAr: 'الأفعال', shortDe: 'Verben' },
  { id: 'redemittel', number: 5, group: 'sprachbausteine', labelDe: 'Redemittel', labelAr: 'العبارات المهمة', shortDe: 'Redemittel' },
  { id: 'sprechen', number: 6, group: 'fertigkeiten', labelDe: 'Sprechen', labelAr: 'المحادثة', shortDe: 'Sprechen' },
  { id: 'schreiben', number: 7, group: 'fertigkeiten', labelDe: 'Schreiben', labelAr: 'الكتابة', shortDe: 'Schreiben' },
  { id: 'lesen', number: 8, group: 'fertigkeiten', labelDe: 'Lesen', labelAr: 'القراءة', shortDe: 'Lesen' },
  { id: 'hoeren', number: 9, group: 'fertigkeiten', labelDe: 'Hören', labelAr: 'الاستماع', shortDe: 'Hören' },
  { id: 'aussprache', number: 10, group: 'fertigkeiten', labelDe: 'Aussprache', labelAr: 'النطق', shortDe: 'Aussprache' },
  { id: 'alltag-deutschland', number: 11, group: 'deutschland-karriere', labelDe: 'Alltag in Deutschland', labelAr: 'الحياة اليومية في ألمانيا', shortDe: 'Alltag DE' },
  { id: 'pruefungsvorbereitung', number: 12, group: 'pruefungen', labelDe: 'Prüfungsvorbereitung', labelAr: 'التحضير للامتحانات', shortDe: 'Prüfungen' },
  { id: 'telc', number: 13, group: 'pruefungen', labelDe: 'telc', labelAr: 'امتحانات telc', shortDe: 'telc' },
  { id: 'goethe', number: 14, group: 'pruefungen', labelDe: 'Goethe', labelAr: 'امتحانات Goethe', shortDe: 'Goethe' },
  { id: 'oesd', number: 15, group: 'pruefungen', labelDe: 'ÖSD', labelAr: 'امتحانات ÖSD', shortDe: 'ÖSD' },
  { id: 'ausbildung-beruf', number: 16, group: 'deutschland-karriere', labelDe: 'Ausbildung und Beruf', labelAr: 'التكوين المهني والعمل', shortDe: 'Ausbildung & Beruf' },
  { id: 'studium-uni', number: 17, group: 'deutschland-karriere', labelDe: 'Studium und Universität', labelAr: 'الدراسة والجامعة', shortDe: 'Studium & Uni' },
  { id: 'bewerbung-gespraech', number: 18, group: 'deutschland-karriere', labelDe: 'Bewerbung und Vorstellungsgespräch', labelAr: 'الترشح ومقابلة العمل', shortDe: 'Bewerbung' },
  { id: 'emails-briefe', number: 19, group: 'fertigkeiten', labelDe: 'E-Mails und Briefe', labelAr: 'الرسائل والإيميلات', shortDe: 'E-Mails & Briefe' },
  { id: 'dialoge-rollenspiele', number: 20, group: 'fertigkeiten', labelDe: 'Dialoge und Rollenspiele', labelAr: 'الحوارات ولعب الأدوار', shortDe: 'Dialoge' },
  { id: 'diskussionen-debatten', number: 21, group: 'fertigkeiten', labelDe: 'Diskussionen und Debatten', labelAr: 'النقاشات والمناظرات', shortDe: 'Diskussionen' },
  { id: 'quiz', number: 22, group: 'training-ki', labelDe: 'Übungen und Tests', labelAr: 'التمارين والاختبارات', shortDe: 'Übungen & Tests' },
  { id: 'modellpruefungen', number: 23, group: 'pruefungen', labelDe: 'Modellprüfungen', labelAr: 'نماذج الامتحانات', shortDe: 'Modellprüfungen' },
  { id: 'lernstrategien', number: 24, group: 'training-ki', labelDe: 'Lernstrategien', labelAr: 'استراتيجيات التعلم', shortDe: 'Lernstrategien' },
  { id: 'fehlerkorrektur', number: 25, group: 'training-ki', labelDe: 'Fehlerkorrektur', labelAr: 'تصحيح الأخطاء', shortDe: 'Fehlerkorrektur' },
  { id: 'woerterbuch', number: 26, group: 'sprachbausteine', labelDe: 'Deutsch-Arabisches Wörterbuch', labelAr: 'القاموس الألماني-العربي', shortDe: 'Wörterbuch' },
  { id: 'redewendungen', number: 27, group: 'sprachbausteine', labelDe: 'Deutsche Redewendungen', labelAr: 'التعابير الاصطلاحية', shortDe: 'Redewendungen' },
  { id: 'umgangssprache', number: 28, group: 'sprachbausteine', labelDe: 'Umgangssprache und Alltagssprache', labelAr: 'اللغة اليومية والشارع', shortDe: 'Umgangssprache' },
  { id: 'landeskunde', number: 29, group: 'deutschland-karriere', labelDe: 'Landeskunde Deutschland', labelAr: 'ثقافة ومجتمع ألمانيا', shortDe: 'Landeskunde' },
  { id: 'aussprachetraining', number: 30, group: 'training-ki', labelDe: 'Aussprachetraining', labelAr: 'تدريب النطق العملي', shortDe: 'Aussprachetraining' },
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

function buildGrammarDerivedQuestions(level: LearningCenterLevel): QuizQuestion[] {
  const result: QuizQuestion[] = [];
  const topics = ALL_GRAMMAR_TOPICS.filter((t) => t.level === level);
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

function buildSkillDerivedQuestions(level: LearningCenterLevel): QuizQuestion[] {
  const result: QuizQuestion[] = [];
  const lessons = ALL_SKILL_LESSONS.filter((l) => l.level === level);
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

function buildArticleQuestions(level: LearningCenterLevel): QuizQuestion[] {
  const nouns = ALL_VOCAB_ENTRIES.filter(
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

function buildVocabMeaningQuestions(level: LearningCenterLevel): QuizQuestion[] {
  const entries = ALL_VOCAB_ENTRIES.filter((entry) => entry.level === level);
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
    const options = [entry.arTranslation, ...distractors].sort((a, b) =>
      a.localeCompare(b, 'ar')
    );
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

function buildVerbConjugationQuestions(level: LearningCenterLevel): QuizQuestion[] {
  const verbs = ALL_VERB_ENTRIES.filter((v) => v.level === level);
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
  level: LearningCenterLevel,
  mode: QuizModeFilter,
  difficulty: QuizDifficulty = 'alle'
): QuizQuestion[] {
  const curated = ALL_QUIZ_BANK_QUESTIONS.filter((q) => q.level === level);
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

export function buildAllLevelQuestions(level: LearningCenterLevel): QuizQuestion[] {
  return buildQuestionPool(level, 'mixed', 'alle');
}

export interface GenerateQuizSessionOptions {
  level: LearningCenterLevel;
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
    const userSummary = pairs.map((p) => `${p.left} → ${map[p.id] || '?'}`).join(' · ');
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
  level: LearningCenterLevel;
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
  favoritesCount: number;
  notesCount: number;
  quizAttemptsCount: number;
  averageQuizPercent: number;
  levelSummaries: LevelProgressSummary[];
  topWeakTopics: WeakTopicStat[];
  recommendedRepetitions: {
    id: string;
    labelDe: string;
    labelAr: string;
    level: LearningCenterLevel;
    category: LearningCenterCategory;
    reasonDe: string;
    reasonAr: string;
  }[];
  recommendations: {
    de: string;
    ar: string;
    level: LearningCenterLevel;
    category: LearningCenterCategory;
  }[];
}

export function getAllTopicIdsByLevel(level: LearningCenterLevel): string[] {
  const thematicIds = BUILTIN_THEMATIC_SEEDS.filter((t) => t.level === level).map((t) => t.id);
  const grammarIds = ALL_GRAMMAR_TOPICS.filter((g) => g.level === level).map((g) => g.id);
  const skillIds = ALL_SKILL_LESSONS.filter((s) => s.level === level).map((s) => s.id);
  const specIds = SPECIALIZED_MODULE_ENTRIES.filter((m) => m.level === level).map((m) => m.id);
  const dlgIds = DIALOGUE_ROLEPLAY_ITEMS.filter((d) => d.level === level).map((d) => d.id);
  return [...thematicIds, ...grammarIds, ...skillIds, ...specIds, ...dlgIds];
}

export function computeLearningCenterAnalytics(
  progress: LearningCenterProgress
): LearningCenterAnalytics {
  const completedSet = new Set(progress.completedTopicIds);
  const learnedSet = new Set(progress.learnedWordIds);

  const levelSummaries: LevelProgressSummary[] = LEARNING_CENTER_LEVELS.map((level) => {
    const levelTopicIds = getAllTopicIdsByLevel(level);
    const completedTopics = levelTopicIds.filter((id) => completedSet.has(id)).length;
    const levelWords = ALL_VOCAB_ENTRIES.filter((v) => v.level === level);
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
    const overallPercent = Math.round(
      (topicRatio * 0.45 + wordRatio * 0.35 + quizRatio * 0.2) * 100
    );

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
  const totalWordsCount = ALL_VOCAB_ENTRIES.length;
  const learnedWordsCount = ALL_VOCAB_ENTRIES.filter((v) => learnedSet.has(v.id)).length;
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
    const firstWord = ALL_VOCAB_ENTRIES.find((w) => w.id === progress.reviewWordIds[0]);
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
      de: `Auf Niveau ${activeSummary.level} hast du ${activeSummary.completedTopics} von ${activeSummary.totalTopics} Lektionen abgeschlossen. Mache mit der nächsten Lektion weiter.`,
      ar: `في مستوى ${activeSummary.level} أنهيت ${activeSummary.completedTopics} من أصل ${activeSummary.totalTopics} دروس. واصل بالدرس التالي.`,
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
    favoritesCount: progress.favoriteIds.length,
    notesCount: Object.keys(progress.notesByTopicId).length,
    quizAttemptsCount,
    averageQuizPercent,
    levelSummaries,
    topWeakTopics,
    recommendedRepetitions,
    recommendations,
  };
}
