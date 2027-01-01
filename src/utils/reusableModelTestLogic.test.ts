import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildModelTestCatalog,
  buildModelTestStorageKey,
  computeModelTestModuleBadges,
  countModelTestWords,
  createEmptyModelTestState,
  evaluateModelTestSimulation,
  formatCountdownSeconds,
  hasSavedModelTestProgress,
  parseModelTestState,
  serializeModelTestState,
} from './reusableModelTestLogic';

test('buildModelTestCatalog provides 4 complete ÖSD B1 model tests with dynamic title and realistic counts', () => {
  const catalog = buildModelTestCatalog('oesd', 'B1');
  assert.equal(catalog.length, 4);

  const first = catalog[0];
  assert.equal(first.badgeDe, 'Probetest');
  assert.equal(first.titleDe, 'Modelltest B1 ÖSD');
  assert.equal(first.totalDurationMinutes, 180);
  assert.equal(first.passingThresholdPercent, 60);

  const badges = computeModelTestModuleBadges(first);
  assert.equal(badges.length, 4);
  assert.equal(badges[0].id, 'lesen');
  assert.equal(badges[0].countSummaryDe, '5 Teile · 15 Aufgaben');
  assert.equal(badges[1].id, 'hoeren');
  assert.equal(badges[1].hasTranscriptFallback, true);
  assert.ok(badges[1].countSummaryDe.includes('4 Teile'));
  assert.ok(badges[1].countSummaryDe.includes('Transkript'));
  assert.equal(badges[2].id, 'schreiben');
  assert.equal(badges[2].countSummaryDe, '3 Aufgaben');
  assert.equal(badges[3].id, 'sprechen');
  assert.equal(badges[3].countSummaryDe, '3 Teile');
});

test('buildModelTestCatalog dynamically adapts for telc and Goethe across CEFR levels', () => {
  const telcB1 = buildModelTestCatalog('telc', 'B1')[0];
  assert.equal(telcB1.titleDe, 'Modelltest B1 telc');
  assert.equal(telcB1.badgeDe, 'Probetest');
  assert.ok(telcB1.readingParts.length >= 1);
  assert.ok(telcB1.listeningParts[0].transcriptLines.length >= 1);
  assert.ok(telcB1.writingTasks[0].checklist.length >= 3);
  assert.ok(telcB1.speakingParts[0].checklist.length >= 3);

  const goetheB2 = buildModelTestCatalog('goethe', 'B2')[0];
  assert.equal(goetheB2.titleDe, 'Modelltest B2 Goethe');
  const badges = computeModelTestModuleBadges(goetheB2);
  assert.equal(badges.length, 4);
  assert.equal(badges[1].hasTranscriptFallback, true);
});

test('evaluateModelTestSimulation computes module percentages, overall percentage, and 60% threshold accurately', () => {
  const modelTest = buildModelTestCatalog('oesd', 'B1')[0];
  const state = createEmptyModelTestState(modelTest.totalDurationMinutes);

  // Answer all Lesen questions correctly (100%)
  for (const part of modelTest.readingParts) {
    for (const q of part.questions) {
      state.readingAnswers[q.id] = q.correctKey;
    }
  }
  // Answer half of Hören questions correctly (50%)
  const listeningQuestions = modelTest.listeningParts.flatMap((p) => p.questions);
  listeningQuestions.forEach((q, idx) => {
    state.listeningAnswers[q.id] = idx % 2 === 0 ? q.correctKey : '__wrong__';
  });
  // Check 100% of Schreiben checklist
  for (const task of modelTest.writingTasks) {
    for (const item of task.checklist) {
      state.writingChecklist[item.id] = true;
    }
  }
  // Check 50% of Sprechen checklist
  const speakingItems = modelTest.speakingParts.flatMap((p) => p.checklist);
  speakingItems.forEach((item, idx) => {
    state.speakingChecklist[item.id] = idx % 2 === 0;
  });

  const evaluation = evaluateModelTestSimulation(modelTest, state);
  assert.equal(evaluation.modules.lesen.percent, 100);
  assert.equal(evaluation.modules.lesen.passed, true);
  assert.equal(evaluation.modules.hoeren.percent, 50);
  assert.equal(evaluation.modules.hoeren.passed, false);
  assert.equal(evaluation.modules.schreiben.percent, 100);
  assert.equal(evaluation.modules.schreiben.passed, true);
  assert.equal(evaluation.modules.sprechen.percent, 50);
  assert.equal(evaluation.modules.sprechen.passed, false);

  // (100 + 50 + 100 + 50) / 4 = 75% >= 60%
  assert.equal(evaluation.overallPercent, 75);
  assert.equal(evaluation.passedOverall, true);
  assert.equal(evaluation.passedModulesCount, 2);
});

test('serialization, parsing, countdown formatting, and word counting work cleanly', () => {
  const key = buildModelTestStorageKey('oesd', 'B1', 'b1-test-1');
  assert.equal(key, 'gg_reusable_model_test_v1:oesd:B1:b1-test-1');

  const empty = createEmptyModelTestState(180);
  assert.equal(hasSavedModelTestProgress(empty), false);
  assert.equal(formatCountdownSeconds(empty.remainingSeconds), '03:00:00');
  assert.equal(formatCountdownSeconds(725), '12:05');

  empty.readingAnswers['t1-r1-q1'] = 'F';
  empty.writingDrafts['b1-test-1-w-1'] = 'Hallo Lukas, vielen Dank für deine Nachricht!';
  assert.equal(hasSavedModelTestProgress(empty), true);
  assert.equal(countModelTestWords(empty.writingDrafts['b1-test-1-w-1']), 7);

  const restored = parseModelTestState(serializeModelTestState(empty), 180);
  assert.equal(restored.readingAnswers['t1-r1-q1'], 'F');
  assert.equal(restored.writingDrafts['b1-test-1-w-1'], empty.writingDrafts['b1-test-1-w-1']);

  const corrupted = parseModelTestState('{not-valid-json', 90);
  assert.equal(corrupted.remainingSeconds, 5400);
  assert.deepEqual(corrupted.readingAnswers, {});
});
