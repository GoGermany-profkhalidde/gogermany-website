import test from 'node:test';
import assert from 'node:assert/strict';
import {
  PLACEMENT_TEST_QUESTIONS,
  PRO_GRAMMAR_TOPICS,
  PRO_VOCAB_ENTRIES,
  SENTENCE_BUILDER_DRILLS,
  VERB_TRAINER_DRILLS,
} from '../data/learningCenter/proExpansionData';
import { BUILT_IN_EXAMS } from '../data/examCenter/examsLibrary';
import {
  buildExamSkillDrillItems,
  checkArticleChoice,
  checkSentenceOrder,
  evaluatePlacementTest,
  filterNounEntriesForArticleTrainer,
} from './learningProEngine';

test('PRO_GRAMMAR_TOPICS and PRO_VOCAB_ENTRIES enrich all CEFR levels cleanly', () => {
  assert.ok(PRO_GRAMMAR_TOPICS.length >= 13, 'Should provide 13+ extra grammar topics');
  assert.ok(PRO_VOCAB_ENTRIES.length >= 70, 'Should provide 70+ extra vocab entries');
  assert.equal(PLACEMENT_TEST_QUESTIONS.length, 18, 'Placement test has 18 questions (3 per level)');
  assert.ok(SENTENCE_BUILDER_DRILLS.length >= 10, 'Sentence builder has 10+ drills');
  assert.ok(VERB_TRAINER_DRILLS.length >= 10, 'Verb trainer has 10+ drills');
});

test('evaluatePlacementTest recommends A1 when beginner answers incorrectly and C2 when all correct', () => {
  const emptyRes = evaluatePlacementTest(PLACEMENT_TEST_QUESTIONS, {});
  assert.equal(emptyRes.recommendedLevel, 'A1');
  assert.equal(emptyRes.totalCorrect, 0);

  const allRight: Record<string, string> = {};
  for (const q of PLACEMENT_TEST_QUESTIONS) {
    allRight[q.id] = q.correctAnswer;
  }
  const perfectRes = evaluatePlacementTest(PLACEMENT_TEST_QUESTIONS, allRight);
  assert.equal(perfectRes.recommendedLevel, 'C2');
  assert.equal(perfectRes.overallPercentage, 100);

  // Master A1 & A2 only → should recommend B1
  const upToA2: Record<string, string> = {};
  for (const q of PLACEMENT_TEST_QUESTIONS) {
    if (q.level === 'A1' || q.level === 'A2') {
      upToA2[q.id] = q.correctAnswer;
    }
  }
  const b1Res = evaluatePlacementTest(PLACEMENT_TEST_QUESTIONS, upToA2);
  assert.equal(b1Res.recommendedLevel, 'B1');
  assert.equal(b1Res.totalCorrect, 6);
});

test('checkSentenceOrder detects exact match and first mismatch index', () => {
  const target = ['Morgen', 'fahre', 'ich', 'nach', 'Hamburg.'];
  const good = checkSentenceOrder(['Morgen', 'fahre', 'ich', 'nach', 'Hamburg.'], target);
  assert.equal(good.isExactMatch, true);
  assert.equal(good.firstMismatchIndex, null);

  const bad = checkSentenceOrder(['Morgen', 'ich', 'fahre', 'nach', 'Hamburg.'], target);
  assert.equal(bad.isExactMatch, false);
  assert.equal(bad.firstMismatchIndex, 1);
});

test('article trainer filters nouns with der/die/das and checks answers accurately', () => {
  const nouns = filterNounEntriesForArticleTrainer(PRO_VOCAB_ENTRIES);
  assert.ok(nouns.length >= 45);
  assert.equal(
    nouns.every((n) => n.article === 'der' || n.article === 'die' || n.article === 'das'),
    true
  );
  const termin = nouns.find((n) => n.word === 'Termin');
  assert.ok(termin);
  assert.equal(checkArticleChoice(termin, 'der'), true);
  assert.equal(checkArticleChoice(termin, 'die'), false);
});

test('buildExamSkillDrillItems extracts Lesen, Sprachbausteine, and Hören drills from exams', () => {
  const b2Lesen = buildExamSkillDrillItems(BUILT_IN_EXAMS, 'B2', 'all', 'lesen');
  assert.ok(b2Lesen.length >= 2, 'B2 Lesen drills should exist');

  const b2Sprach = buildExamSkillDrillItems(BUILT_IN_EXAMS, 'B2', 'telc', 'sprachbausteine');
  assert.ok(b2Sprach.length >= 1, 'telc B2 Sprachbausteine drills should exist');
  assert.equal(
    b2Sprach.every((item) => item.provider === 'telc' && item.skill === 'sprachbausteine'),
    true
  );
});
