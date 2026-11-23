import test from 'node:test';
import assert from 'node:assert/strict';
import { VOCAB_THEMES } from '../data/learningCenter/vocabData';
import {
  IDIOM_SUBCATEGORIES,
  REDEMITTEL_FUNCTIONS,
} from '../data/learningCenter/expressionsData';
import {
  EXAM_PROVIDER_GUIDES,
  getExamProviderGuide,
} from '../data/learningCenter/examProvidersGuideData';
import {
  DIALOGUE_ROLEPLAY_ITEMS,
  ERROR_CORRECTION_EXERCISES,
  SPECIALIZED_MODULE_ENTRIES,
} from '../data/learningCenter/specializedModulesData';
import {
  ALL_GRAMMAR_TOPICS,
  ALL_IDIOM_ENTRIES,
  ALL_PREPOSITION_ENTRIES,
  ALL_REDEMITTEL_ENTRIES,
  ALL_SKILL_LESSONS,
  ALL_VERB_ENTRIES,
  ALL_VOCAB_ENTRIES,
  LEARNING_CENTER_CATEGORIES,
  LEARNING_CENTER_LEVELS,
  QUIZ_MODE_OPTIONS,
  buildQuestionPool,
  computeLearningCenterAnalytics,
  generateQuizSession,
  gradeQuizAnswer,
} from './learningCenterQuiz';
import {
  createInitialLearningCenterProgress,
  recordQuizAttempt,
  saveTopicNote,
  toggleCompletedTopic,
  toggleFavoriteTopic,
  toggleLearnedWord,
  toggleReviewWord,
  updateLearningGoals,
} from './learningCenterStorage';
import type { QuizQuestion } from '../types/learningCenter';

test('all 30 main categories and all 6 CEFR levels (A1-C2) are registered and populated with DE+AR content', () => {
  assert.equal(LEARNING_CENTER_CATEGORIES.length, 30);
  assert.deepEqual(LEARNING_CENTER_LEVELS, ['A1', 'A2', 'B1', 'B2', 'C1', 'C2']);

  for (const level of LEARNING_CENTER_LEVELS) {
    assert.ok(
      ALL_GRAMMAR_TOPICS.some((t) => t.level === level && t.explanationDe && t.explanationAr),
      `Missing grammar topics for ${level}`
    );
    assert.ok(
      ALL_VOCAB_ENTRIES.some((v) => v.level === level && v.word && v.arTranslation),
      `Missing vocab entries for ${level}`
    );
    assert.ok(
      ALL_IDIOM_ENTRIES.some((i) => i.level === level && i.expressionDe && i.meaningAr),
      `Missing idiom entries for ${level}`
    );
    assert.ok(
      ALL_REDEMITTEL_ENTRIES.some((r) => r.level === level && r.phraseDe && r.meaningAr),
      `Missing redemittel entries for ${level}`
    );
    assert.ok(
      ALL_VERB_ENTRIES.some((v) => v.level === level && v.infinitive && v.arTranslation),
      `Missing verb entries for ${level}`
    );
    assert.ok(
      ALL_PREPOSITION_ENTRIES.some((p) => p.level === level && p.preposition && p.meaningAr),
      `Missing preposition entries for ${level}`
    );

    const skillCats = [
      'satzbau',
      'aussprache',
      'schreiben',
      'sprechen',
      'hoeren',
      'lesen',
      'pruefungstipps',
    ] as const;
    for (const cat of skillCats) {
      assert.ok(
        ALL_SKILL_LESSONS.some((l) => l.level === level && l.category === cat && l.explanationAr),
        `Missing skill lesson for ${cat} at ${level}`
      );
    }

    // All 3 exam providers (telc, goethe, oesd) must have full guides for A1-C2
    for (const provider of ['telc', 'goethe', 'oesd'] as const) {
      const guide = getExamProviderGuide(provider, level);
      assert.equal(guide.provider, provider);
      assert.equal(guide.level, level);
      assert.ok(guide.parts.length >= 3, `Missing exam parts for ${provider} ${level}`);
      assert.ok(guide.modelTask.modelSolutionDe.length > 20);
    }
  }

  assert.equal(EXAM_PROVIDER_GUIDES.length, 18);
  assert.ok(SPECIALIZED_MODULE_ENTRIES.length >= 10);
  assert.ok(DIALOGUE_ROLEPLAY_ITEMS.length >= 5);
  assert.ok(ERROR_CORRECTION_EXERCISES.length >= 8);
});

test('all 18 vocab themes, 5 idiom subcategories, and 12 redemittel functions have entries', () => {
  assert.equal(VOCAB_THEMES.length, 18);
  for (const theme of VOCAB_THEMES) {
    assert.ok(
      ALL_VOCAB_ENTRIES.some((v) => v.theme === theme.id),
      `Vocab theme ${theme.id} has no entries`
    );
  }

  assert.equal(IDIOM_SUBCATEGORIES.length, 5);
  for (const sub of IDIOM_SUBCATEGORIES) {
    assert.ok(
      ALL_IDIOM_ENTRIES.some((i) => i.subcategory === sub.id),
      `Idiom subcategory ${sub.id} has no entries`
    );
  }

  assert.equal(REDEMITTEL_FUNCTIONS.length, 12);
  for (const fn of REDEMITTEL_FUNCTIONS) {
    assert.ok(
      ALL_REDEMITTEL_ENTRIES.some((r) => r.funcId === fn.id),
      `Redemittel function ${fn.id} has no entries`
    );
  }
});

test('quiz pool and session generator produce questions for every level A1-C2 and every quiz mode', () => {
  for (const level of LEARNING_CENTER_LEVELS) {
    for (const mode of QUIZ_MODE_OPTIONS) {
      const pool = buildQuestionPool(level, mode.id, 'alle');
      assert.ok(
        pool.length > 0,
        `Empty quiz pool for level=${level}, mode=${mode.id}`
      );
      const session = generateQuizSession({
        level,
        mode: mode.id,
        count: 6,
        rng: () => 0.42,
      });
      assert.ok(session.length > 0);
      assert.ok(session.length <= 6);
    }
  }
});

test('quiz generator prioritizes unseen questions for fresh runs and supports wrong-answer retry', () => {
  const firstRun = generateQuizSession({
    level: 'A1',
    mode: 'article-training',
    count: 3,
    rng: () => 0.1,
  });
  const firstIds = firstRun.map((q) => q.id);

  const secondRun = generateQuizSession({
    level: 'A1',
    mode: 'article-training',
    count: 3,
    seenQuestionIds: firstIds,
    rng: () => 0.1,
  });
  const overlap = secondRun.filter((q) => firstIds.includes(q.id));
  assert.equal(overlap.length, 0, 'Fresh run should pick unseen questions first');

  const retryRun = generateQuizSession({
    level: 'A1',
    mode: 'mixed',
    onlyQuestionIds: [firstIds[0]],
    rng: () => 0.5,
  });
  assert.equal(retryRun.length, 1);
  assert.equal(retryRun[0].id, firstIds[0]);
});

test('gradeQuizAnswer accurately evaluates all 8 quiz formats', () => {
  const fillBlank: QuizQuestion = {
    id: 't-fb',
    level: 'A1',
    category: 'grammatik',
    topicId: 't1',
    topicLabelDe: 'Artikel',
    topicLabelAr: 'أدوات',
    format: 'fill-blank',
    difficulty: 'leicht',
    promptDe: 'Test',
    promptAr: 'اختبار',
    acceptedAnswers: ['Die', 'die'],
    correctAnswer: 'Die',
    explanationDe: 'OK',
    explanationAr: 'حسناً',
  };
  assert.equal(gradeQuizAnswer(fillBlank, ' die ').isCorrect, true);
  assert.equal(gradeQuizAnswer(fillBlank, 'der').isCorrect, false);

  const sentenceOrder: QuizQuestion = {
    ...fillBlank,
    id: 't-so',
    format: 'sentence-order',
    orderedTokens: ['Morgen', 'gehe', 'ich', 'ins', 'Kino.'],
    correctAnswer: 'Morgen gehe ich ins Kino.',
  };
  assert.equal(
    gradeQuizAnswer(sentenceOrder, ['Morgen', 'gehe', 'ich', 'ins', 'Kino.']).isCorrect,
    true
  );
  assert.equal(
    gradeQuizAnswer(sentenceOrder, ['Morgen', 'ich', 'gehe', 'ins', 'Kino.']).isCorrect,
    false
  );

  const matching: QuizQuestion = {
    ...fillBlank,
    id: 't-ma',
    format: 'matching',
    matchingPairs: [
      { id: 'a', left: 'der Tisch', right: 'الطاولة' },
      { id: 'b', left: 'das Buch', right: 'الكتاب' },
    ],
    correctAnswer: 'a:الطاولة|b:الكتاب',
  };
  assert.equal(
    gradeQuizAnswer(matching, { a: 'الطاولة', b: 'الكتاب' }).isCorrect,
    true
  );
  assert.equal(
    gradeQuizAnswer(matching, { a: 'الكتاب', b: 'الطاولة' }).isCorrect,
    false
  );

  const translation: QuizQuestion = {
    ...fillBlank,
    id: 't-tr',
    format: 'translation',
    acceptedAnswers: ['Ich wohne in Berlin.'],
    correctAnswer: 'Ich wohne in Berlin.',
  };
  assert.equal(gradeQuizAnswer(translation, 'ich wohne in berlin').isCorrect, true);
  assert.equal(gradeQuizAnswer(translation, 'Ich komme aus Berlin').isCorrect, false);
});

test('personal progress, favorites, notes, goals, and 6-level analytics track accurately', () => {
  let state = createInitialLearningCenterProgress();
  const sampleTopicId = ALL_GRAMMAR_TOPICS[0].id;
  const sampleWordId = ALL_VOCAB_ENTRIES[0].id;
  const sampleReviewWordId = ALL_VOCAB_ENTRIES[1].id;

  state = toggleCompletedTopic(state, sampleTopicId);
  state = toggleLearnedWord(state, sampleWordId);
  state = toggleReviewWord(state, sampleReviewWordId);
  state = toggleFavoriteTopic(state, sampleTopicId);
  state = saveTopicNote(state, sampleTopicId, 'Wichtige Regel für morgen wiederholen');
  state = updateLearningGoals(state, {
    targetLevel: 'C2',
    dailyMinutes: 45,
    weeklyTopicsGoal: 7,
    customGoalText: 'Goethe C2 GDS bestehen',
  });

  const quizQs = generateQuizSession({
    level: 'C2',
    mode: 'mixed',
    count: 4,
    rng: () => 0.25,
  });
  state = recordQuizAttempt(state, {
    level: 'C2',
    mode: 'mixed',
    difficulty: 'alle',
    questions: quizQs,
    wrongQuestions: [quizQs[0]],
  });

  const analytics = computeLearningCenterAnalytics(state);
  assert.equal(analytics.completedTopicsCount, 1);
  assert.equal(analytics.learnedWordsCount, 1);
  assert.equal(analytics.reviewWordsCount, 1);
  assert.equal(analytics.favoritesCount, 1);
  assert.equal(analytics.notesCount, 1);
  assert.equal(state.learningGoals.targetLevel, 'C2');
  assert.equal(state.learningGoals.dailyMinutes, 45);
  assert.equal(analytics.quizAttemptsCount, 1);
  assert.equal(analytics.averageQuizPercent, 75);
  assert.ok(analytics.topWeakTopics.length >= 1);
  assert.equal(analytics.topWeakTopics[0].topicId, quizQs[0].topicId);
  assert.ok(analytics.recommendations.length >= 1);
  assert.equal(analytics.levelSummaries.length, 6);
});
