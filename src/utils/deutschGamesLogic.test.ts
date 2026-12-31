import assert from 'node:assert/strict';
import test from 'node:test';
import { GAMES_DATA, getRealGameCounts } from '../data/gamesData';
import {
  buildDeutschGameFirestoreKey,
  buildDeutschGamesCatalog,
  computeDeutschGamesMetricsMap,
  DEUTSCH_GAMES_CATALOG,
  PASTEL_CARD_THEMES,
  recordDeutschGameAnswer,
} from './deutschGamesLogic';
import { shouldGateDirectLinkForGuest } from './guestDirectLinkWelcomeLogic';
import {
  parsePublicRouteFromLocation,
  PUBLIC_ROUTE_PATHS,
  serializePublicRoutePath,
} from './publicRouteLogic';

test('catalog defines all 11 interactive learning games backed by real counts from gamesData.ts', () => {
  assert.equal(DEUTSCH_GAMES_CATALOG.length, 11);
  const realCounts = getRealGameCounts();

  const ids = DEUTSCH_GAMES_CATALOG.map((g) => g.id);
  assert.deepEqual(ids, [
    'wortschatz',
    'artikel',
    'verben-praepositionen',
    'synonyme',
    'antonyme',
    'satzbau',
    'paraphrase-memory',
    'hoerverstehen',
    'woerter-bilder',
    'redewendungen',
    'pflege-ausbildung',
  ]);

  for (const spec of DEUTSCH_GAMES_CATALOG) {
    assert.equal(spec.totalItems, GAMES_DATA[spec.id].length);
    assert.equal(spec.totalItems, realCounts[spec.id]);
    assert.ok(spec.totalItems >= 8, `${spec.id} must have >= 8 items`);
    assert.ok(PASTEL_CARD_THEMES[spec.themeId], `${spec.id} must reference a valid pastel theme`);
    assert.ok(spec.supportedModes.includes(spec.defaultMode), `${spec.id} defaultMode is supported`);
  }
});

test('/spiele public route parses, serializes, and stays 100% open for guests without login', () => {
  assert.equal(PUBLIC_ROUTE_PATHS.games, '/spiele');
  assert.deepEqual(parsePublicRouteFromLocation('/spiele'), { kind: 'games' });
  assert.deepEqual(parsePublicRouteFromLocation('/spiele/'), { kind: 'games' });
  assert.deepEqual(parsePublicRouteFromLocation('/', '?view=spiele'), { kind: 'games' });
  assert.equal(serializePublicRoutePath({ kind: 'games' }), '/spiele');
  assert.equal(
    shouldGateDirectLinkForGuest({ isLoggedIn: false, pathname: '/spiele' }),
    false
  );
});

test('buildDeutschGamesCatalog automatically updates card pill counts when DB scales to 5,000+ entries', () => {
  const scaled = buildDeutschGamesCatalog({ wortschatz: 5240, artikel: 1200 });
  const ws = scaled.find((g) => g.id === 'wortschatz');
  const art = scaled.find((g) => g.id === 'artikel');
  assert.equal(ws?.totalItems, 5240);
  assert.equal(ws?.countPillDe, '5.240 Wörter');
  assert.equal(art?.totalItems, 1200);
  assert.equal(art?.countPillDe, '1.200 Nomen');
});

test('recordDeutschGameAnswer computes live Ø Ergebnis, Richtig gelöst, and Firestore summary patch', () => {
  let store = {};

  const first = recordDeutschGameAnswer(store, 'wortschatz', 'ws-001', true, 20);
  store = first.nextStore;
  assert.equal(first.firestorePatchEntry.key, buildDeutschGameFirestoreKey('wortschatz'));
  assert.equal(first.firestorePatchEntry.entry.score, 100);
  assert.equal(first.firestorePatchEntry.entry.completed, false);

  const second = recordDeutschGameAnswer(store, 'wortschatz', 'ws-002', false, 20);
  store = second.nextStore;
  assert.equal(second.firestorePatchEntry.entry.score, 50);

  const third = recordDeutschGameAnswer(store, 'wortschatz', 'ws-002', true, 20);
  store = third.nextStore;
  assert.equal(third.firestorePatchEntry.entry.score, 67);

  const metrics = computeDeutschGamesMetricsMap(store, null, { wortschatz: 20 });
  assert.equal(metrics.wortschatz.solvedCount, 2);
  assert.equal(metrics.wortschatz.totalItems, 20);
  assert.equal(metrics.wortschatz.averagePercent, 67);
  assert.equal(metrics.wortschatz.progressPercent, 10);
  assert.equal(metrics.artikel.solvedCount, 0);
  assert.equal(metrics.artikel.averagePercent, 0);
});

test('computeDeutschGamesMetricsMap hydrates from Firestore progressMap when local storage is empty', () => {
  const firestoreMap = {
    'deutsch-game:artikel': {
      exerciseId: 'deutsch-game:artikel',
      completed: false,
      score: 75,
      maxScore: 100,
      lastUpdated: '2026-12-31T10:00:00.000Z',
    },
  };

  const metrics = computeDeutschGamesMetricsMap({}, firestoreMap, { artikel: 24 });
  assert.equal(metrics.artikel.averagePercent, 75);
  assert.equal(metrics.artikel.solvedCount, 18);
  assert.equal(metrics.artikel.progressPercent, 75);
});
