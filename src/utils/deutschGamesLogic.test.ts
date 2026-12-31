import assert from 'node:assert/strict';
import test from 'node:test';
import {
  ANTONYME_ITEMS,
  ARTIKEL_ITEMS,
  HOERVERSTEHEN_GAME_ITEMS,
  PARAPHRASE_MEMORY_ITEMS,
  PFLEGE_AUSBILDUNG_ITEMS,
  REDEWENDUNGEN_ITEMS,
  SATZBAU_ITEMS,
  SYNONYME_ITEMS,
  VERBEN_PRAEPOSITIONEN_ITEMS,
  WOERTER_BILDER_ITEMS,
  WORTSCHATZ_ITEMS,
} from '../data/deutschGamesData';
import {
  buildDeutschGameFirestoreKey,
  computeDeutschGamesMetricsMap,
  DEUTSCH_GAMES_CATALOG,
  recordDeutschGameAnswer,
} from './deutschGamesLogic';

test('Spiele zum Deutschlernen exposes all 11 requested games in exact order with real local counts', () => {
  const expectedTitles = [
    'Wortschatz',
    'Artikel',
    'Verben mit Präpositionen',
    'Synonyme',
    'Antonyme',
    'Satzbau',
    'Paraphrase Memory',
    'Hörverstehen',
    'Wörter anhand von Bildern',
    'Redewendungen',
    'Wortschatz Pflege / Ausbildung',
  ];

  assert.deepEqual(
    DEUTSCH_GAMES_CATALOG.map((g) => g.titleDe),
    expectedTitles
  );

  for (const game of DEUTSCH_GAMES_CATALOG) {
    assert.ok(game.totalItems >= 6, `${game.id} should have real local items`);
    assert.ok(game.levelBadge.length > 0, `${game.id} should have a level badge`);
    assert.ok(game.countPillDe.includes(String(game.totalItems)), `${game.id} count pill must match real item count`);
  }
});

test('all 11 local game datasets have valid correct indices and zero banned strings', () => {
  const mcSets = [
    WORTSCHATZ_ITEMS,
    VERBEN_PRAEPOSITIONEN_ITEMS,
    SYNONYME_ITEMS,
    ANTONYME_ITEMS,
    REDEWENDUNGEN_ITEMS,
    PFLEGE_AUSBILDUNG_ITEMS,
  ];
  for (const list of mcSets) {
    assert.ok(list.length >= 10);
    for (const item of list) {
      assert.ok(item.correctIndex >= 0 && item.correctIndex < item.options.length);
    }
  }

  for (const item of ARTIKEL_ITEMS) {
    assert.ok(['der', 'die', 'das'].includes(item.correctArticle));
  }
  for (const item of SATZBAU_ITEMS) {
    assert.equal(item.tokens.join(' '), item.solution);
  }
  for (const item of HOERVERSTEHEN_GAME_ITEMS) {
    assert.ok(item.correctIndex >= 0 && item.correctIndex < item.options.length);
  }
  for (const item of WOERTER_BILDER_ITEMS) {
    assert.ok(item.correctIndex >= 0 && item.correctIndex < item.options.length);
  }
  assert.ok(PARAPHRASE_MEMORY_ITEMS.length >= 6);

  const serialized = JSON.stringify({
    DEUTSCH_GAMES_CATALOG,
    WORTSCHATZ_ITEMS,
    VERBEN_PRAEPOSITIONEN_ITEMS,
    SYNONYME_ITEMS,
    ANTONYME_ITEMS,
    SATZBAU_ITEMS,
    PARAPHRASE_MEMORY_ITEMS,
    HOERVERSTEHEN_GAME_ITEMS,
    WOERTER_BILDER_ITEMS,
    REDEWENDUNGEN_ITEMS,
    PFLEGE_AUSBILDUNG_ITEMS,
  });
  for (const banned of ['gogermany.eu', 'Mit Erfolg', 'Hueber', 'Klett', 'Cornelsen']) {
    assert.equal(serialized.includes(banned), false, `Found banned term: ${banned}`);
  }
});

test('recordDeutschGameAnswer computes Ø Ergebnis, Richtig gelöst, and Firestore sync cleanly', () => {
  const total = ARTIKEL_ITEMS.length;
  const step1 = recordDeutschGameAnswer({}, 'artikel', 'art-1', true, total);
  const step2 = recordDeutschGameAnswer(step1.nextStore, 'artikel', 'art-2', false, total);
  const step3 = recordDeutschGameAnswer(step2.nextStore, 'artikel', 'art-2', true, total);

  // 2 correct out of 3 attempts => 67% Ø Ergebnis, 2 unique items solved
  const metrics = computeDeutschGamesMetricsMap(step3.nextStore, null);
  assert.equal(metrics.artikel.averagePercent, 67);
  assert.equal(metrics.artikel.solvedCount, 2);
  assert.equal(metrics.artikel.totalItems, total);
  assert.equal(metrics.artikel.progressPercent, Math.round((2 / total) * 100));
  assert.equal(step3.firestorePatchEntry.key, buildDeutschGameFirestoreKey('artikel'));
  assert.equal(step3.firestorePatchEntry.entry.score, 67);

  // Firestore fallback populates metrics when local store is empty
  const fsKey = buildDeutschGameFirestoreKey('satzbau');
  const merged = computeDeutschGamesMetricsMap(
    {},
    {
      [fsKey]: {
        exerciseId: fsKey,
        completed: true,
        score: 90,
        maxScore: 100,
        lastUpdated: '2026-01-01T00:00:00.000Z',
      },
    }
  );
  assert.equal(merged.satzbau.averagePercent, 90);
  assert.equal(merged.satzbau.solvedCount, SATZBAU_ITEMS.length);
  assert.equal(merged.satzbau.progressPercent, 100);
});
