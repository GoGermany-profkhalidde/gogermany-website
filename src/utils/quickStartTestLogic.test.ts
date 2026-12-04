import assert from 'node:assert/strict';
import test from 'node:test';
import {
  buildQuickStartTestForLevel,
  evaluateQuickStartAnswer,
  getQuickStartProgress,
  summarizeQuickStartScore,
} from './quickStartTestLogic';

test('buildQuickStartTestForLevel returns 5 authentic questions for every level A1–B2', () => {
  for (const level of ['A1', 'A2', 'B1', 'B2'] as const) {
    const payload = buildQuickStartTestForLevel(level, 5);
    assert.equal(payload.level, level);
    assert.equal(payload.questions.length, 5, `${level} should yield 5 quick-start questions`);
    for (const q of payload.questions) {
      assert.ok(q.prompt.trim().length > 3);
      assert.ok(q.options.length >= 2);
      assert.ok(q.correctKey.trim().length > 0);
      assert.ok(q.explanationDe.trim().length > 5);
      assert.ok(q.explanationAr.trim().length > 3);
    }
  }
});

test('quick start progress and evaluation helpers produce clear Schritt-für-Schritt labels and scores', () => {
  const p1 = getQuickStartProgress(0, 5);
  assert.equal(p1.labelDe, 'Frage 1 von 5');
  assert.equal(p1.percent, 20);

  const p5 = getQuickStartProgress(4, 5);
  assert.equal(p5.labelDe, 'Frage 5 von 5');
  assert.equal(p5.percent, 100);

  const sample = buildQuickStartTestForLevel('B1', 5).questions[0];
  assert.equal(evaluateQuickStartAnswer(sample, sample.correctKey), true);
  assert.equal(evaluateQuickStartAnswer(sample, '__wrong__'), false);

  const summary = summarizeQuickStartScore([true, true, true, false, false]);
  assert.equal(summary.correct, 3);
  assert.equal(summary.total, 5);
  assert.equal(summary.percent, 60);
  assert.equal(summary.passed, true);
});
