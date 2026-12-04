import test from 'node:test';
import assert from 'node:assert/strict';
import { ALL_EXERCISES } from '../data/exercises';
import {
  buildLevelHubSummary,
  ENTRY_LEVEL_TILES,
  getEntryLevelTile,
  isEntryHubLevel,
} from './levelHubCatalog';

test('ENTRY_LEVEL_TILES defines exactly the 4 requested entry levels A1, A2, B1, B2', () => {
  assert.deepEqual(
    ENTRY_LEVEL_TILES.map((t) => t.level),
    ['A1', 'A2', 'B1', 'B2']
  );
  assert.equal(getEntryLevelTile('A1').titleDe, 'A1 · Anfänger');
  assert.equal(getEntryLevelTile('A2').titleDe, 'A2 · Grundstufe');
  assert.equal(getEntryLevelTile('B1').titleDe, 'B1 · Mittelstufe');
  assert.equal(getEntryLevelTile('B2').titleDe, 'B2 · Beruf & Studium');
  assert.equal(isEntryHubLevel('B1'), true);
  assert.equal(isEntryHubLevel('C1'), false);
  assert.equal(isEntryHubLevel(null), false);
});

test('buildLevelHubSummary computes authentic non-zero level-filtered counts across A1–B2', () => {
  for (const level of ['A1', 'A2', 'B1', 'B2'] as const) {
    const summary = buildLevelHubSummary(level, ALL_EXERCISES, {});
    assert.equal(summary.level, level);
    assert.ok(summary.exerciseStats.totalExercises > 0, `${level} should have exercises`);
    assert.ok(summary.telcFormatsCount > 0, `${level} should have telc formats`);
    assert.ok(summary.goetheFormatsCount > 0, `${level} should have Goethe formats`);
    assert.ok(summary.oesdFormatsCount > 0, `${level} should have ÖSD formats`);
    assert.ok(summary.grammarTopicsCount > 0, `${level} should have grammar worksheet topics`);
  }
});

test('B2 summary includes all 7 built-in telc B2 model tests (including the 3 GoGermany sets) and archive topics', () => {
  const b2 = buildLevelHubSummary('B2', ALL_EXERCISES, {});
  assert.ok(b2.telcSimulatorTestsCount >= 7, 'B2 should include all built-in telc B2 model tests');
  assert.ok(b2.telcArchiveTopicsCount > 0, 'B2 should include bilingual telc archive topics');
  assert.ok(b2.telcListeningTasksCount > 0, 'B2 should include telc listening tasks');

  const b1 = buildLevelHubSummary('B1', ALL_EXERCISES, {});
  assert.ok(b1.telcSimulatorTestsCount >= 2, 'B1 should include built-in telc B1 model tests');
  assert.ok(b1.telcArchiveTopicsCount > 0, 'B1 should include bilingual telc archive topics');
});
