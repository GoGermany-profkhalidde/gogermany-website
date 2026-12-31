import assert from 'node:assert/strict';
import test from 'node:test';
import {
  ARTIKEL_DATA,
  GAMES_DATA,
  getRealGameCounts,
  VERBEN_PRAEPOSITIONEN_DATA,
  WORTSCHATZ_DATA,
} from '../data/gamesData';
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

  const wsSpec = DEUTSCH_GAMES_CATALOG.find((g) => g.id === 'wortschatz');
  const artSpec = DEUTSCH_GAMES_CATALOG.find((g) => g.id === 'artikel');
  const vpSpec = DEUTSCH_GAMES_CATALOG.find((g) => g.id === 'verben-praepositionen');
  assert.equal(wsSpec?.totalItems, 200);
  assert.equal(wsSpec?.countPillDe, '200 Wörter');
  assert.equal(artSpec?.totalItems, 200);
  assert.equal(artSpec?.countPillDe, '200 Nomen');
  assert.equal(vpSpec?.totalItems, 200);
  assert.equal(vpSpec?.countPillDe, '200 Übungen');
});

test('WORTSCHATZ_DATA has 200 unique, real German-Arabic entries with valid CEFR levels', () => {
  assert.equal(WORTSCHATZ_DATA.length, 200);
  const validLevels = new Set(['A1', 'A2', 'B1', 'B2']);
  const ids = new Set<string>();
  const words = new Set<string>();
  const meanings = new Set<string>();

  for (const entry of WORTSCHATZ_DATA) {
    assert.ok(validLevels.has(entry.level), `Invalid level on ${entry.id}: ${entry.level}`);
    assert.ok(entry.de.trim().length > 1, `Empty de on ${entry.id}`);
    assert.ok(entry.meaningDe.trim().length > 2, `Empty meaningDe on ${entry.id}`);
    assert.ok(entry.ar.trim().length > 0, `Empty ar on ${entry.id}`);
    assert.ok((entry.example ?? '').trim().length > 5, `Empty example on ${entry.id}`);

    const normWord = entry.de.trim().toLowerCase();
    const normMeaning = entry.meaningDe.trim().toLowerCase();
    assert.ok(!ids.has(entry.id), `Duplicate Wortschatz id: ${entry.id}`);
    assert.ok(!words.has(normWord), `Duplicate Wortschatz word: ${entry.de} (${entry.id})`);
    assert.ok(!meanings.has(normMeaning), `Duplicate Wortschatz meaningDe: ${entry.meaningDe} (${entry.id})`);
    ids.add(entry.id);
    words.add(normWord);
    meanings.add(normMeaning);
  }
});

test('ARTIKEL_DATA has 200 unique, real German nouns with valid articles, plurals, and Arabic translations', () => {
  assert.equal(ARTIKEL_DATA.length, 200);
  const validLevels = new Set(['A1', 'A2', 'B1', 'B2']);
  const validArticles = new Set(['der', 'die', 'das']);
  const ids = new Set<string>();
  const nouns = new Set<string>();

  for (const entry of ARTIKEL_DATA) {
    assert.ok(validLevels.has(entry.level), `Invalid level on ${entry.id}: ${entry.level}`);
    assert.ok(validArticles.has(entry.article), `Invalid article on ${entry.id}: ${entry.article}`);
    assert.ok(entry.word.trim().length > 1, `Empty word on ${entry.id}`);
    assert.ok((entry.plural ?? '').trim().length > 0, `Empty plural on ${entry.id}`);
    assert.ok(entry.ar.trim().length > 0, `Empty ar on ${entry.id}`);
    assert.ok((entry.tip ?? '').trim().length > 2, `Empty tip on ${entry.id}`);
    assert.ok((entry.example ?? '').trim().length > 5, `Empty example on ${entry.id}`);

    const normNoun = entry.word.trim().toLowerCase();
    assert.ok(!ids.has(entry.id), `Duplicate Artikel id: ${entry.id}`);
    assert.ok(!nouns.has(normNoun), `Duplicate Artikel noun: ${entry.word} (${entry.id})`);
    ids.add(entry.id);
    nouns.add(normNoun);
  }
});

test('VERBEN_PRAEPOSITIONEN_DATA has 200 unique, real verb+preposition entries with cloze gaps and Arabic translations', () => {
  assert.equal(VERBEN_PRAEPOSITIONEN_DATA.length, 200);
  const validLevels = new Set(['A1', 'A2', 'B1', 'B2']);
  const validKasus = new Set(['Akk.', 'Dat.']);
  const ids = new Set<string>();
  const combos = new Set<string>();
  const sentences = new Set<string>();

  for (const entry of VERBEN_PRAEPOSITIONEN_DATA) {
    assert.ok(validLevels.has(entry.level), `Invalid level on ${entry.id}: ${entry.level}`);
    assert.ok(validKasus.has(entry.kas), `Invalid kas on ${entry.id}: ${entry.kas}`);
    assert.ok(entry.verb.trim().length > 1, `Empty verb on ${entry.id}`);
    assert.ok(entry.prep.trim().length > 1, `Empty prep on ${entry.id}`);
    assert.ok(entry.sentence.includes('___'), `Missing cloze gap ___ on ${entry.id}`);
    assert.ok(entry.ar.trim().length > 0, `Empty ar on ${entry.id}`);
    assert.ok((entry.tip ?? '').trim().length > 4, `Empty tip on ${entry.id}`);

    const comboKey = `${entry.verb.trim().toLowerCase()}|${entry.prep.trim().toLowerCase()}|${entry.kas}`;
    const normSentence = entry.sentence.trim().toLowerCase();
    assert.ok(!ids.has(entry.id), `Duplicate Verben+Präp id: ${entry.id}`);
    assert.ok(!combos.has(comboKey), `Duplicate Verben+Präp combo: ${comboKey} (${entry.id})`);
    assert.ok(!sentences.has(normSentence), `Duplicate Verben+Präp sentence: ${entry.sentence} (${entry.id})`);
    ids.add(entry.id);
    combos.add(comboKey);
    sentences.add(normSentence);
  }
});

test('GAMES_DATA contains zero banned domain or publisher strings and zero placeholder ellipses', () => {
  const serialized = JSON.stringify(GAMES_DATA);
  for (const banned of ['gogermany.eu', 'Mit Erfolg', 'Hueber', 'Klett', 'Cornelsen', 'Schneider']) {
    assert.ok(!serialized.includes(banned), `Found banned string "${banned}" in GAMES_DATA`);
  }
  assert.ok(!serialized.includes('... usw.'), 'Found placeholder "... usw." in GAMES_DATA');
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

  const first = recordDeutschGameAnswer(store, 'wortschatz', 'ws-001', true, 200);
  store = first.nextStore;
  assert.equal(first.firestorePatchEntry.key, buildDeutschGameFirestoreKey('wortschatz'));
  assert.equal(first.firestorePatchEntry.entry.score, 100);
  assert.equal(first.firestorePatchEntry.entry.completed, false);

  const second = recordDeutschGameAnswer(store, 'wortschatz', 'ws-002', false, 200);
  store = second.nextStore;
  assert.equal(second.firestorePatchEntry.entry.score, 50);

  const third = recordDeutschGameAnswer(store, 'wortschatz', 'ws-002', true, 200);
  store = third.nextStore;
  assert.equal(third.firestorePatchEntry.entry.score, 67);

  const metrics = computeDeutschGamesMetricsMap(store, null, { wortschatz: 200 });
  assert.equal(metrics.wortschatz.solvedCount, 2);
  assert.equal(metrics.wortschatz.totalItems, 200);
  assert.equal(metrics.wortschatz.averagePercent, 67);
  assert.equal(metrics.wortschatz.progressPercent, 1);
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

  const metrics = computeDeutschGamesMetricsMap({}, firestoreMap, { artikel: 200 });
  assert.equal(metrics.artikel.averagePercent, 75);
  assert.equal(metrics.artikel.solvedCount, 150);
  assert.equal(metrics.artikel.progressPercent, 75);
});

test('every tile derives badge pill and progress denominator from the exact same totalItems source', () => {
  const catalog = buildDeutschGamesCatalog();
  const metrics = computeDeutschGamesMetricsMap({});

  for (const spec of catalog) {
    assert.equal(metrics[spec.id].totalItems, spec.totalItems);
    assert.equal(spec.countPillDe, `${spec.formattedTotalDe} ${spec.unitLabelDe}`);
    assert.ok(
      spec.countPillDe.startsWith(spec.formattedTotalDe),
      `${spec.id} pill "${spec.countPillDe}" must share denominator "${spec.formattedTotalDe}"`
    );

    if (spec.supportedModes.length > 1) {
      assert.ok(
        spec.modeHintDe && spec.modeHintDe.startsWith('inkl. '),
        `${spec.id} multi-mode tile must expose concise modeHintDe subtitle`
      );
    } else {
      assert.equal(spec.modeHintDe, undefined);
    }
  }

  const syn = catalog.find((g) => g.id === 'synonyme');
  const ant = catalog.find((g) => g.id === 'antonyme');
  assert.equal(syn?.modeHintDe, 'inkl. Quiz- & Memory-Runden');
  assert.equal(ant?.modeHintDe, 'inkl. Quiz- & Memory-Runden');
  assert.equal(syn?.totalItems, GAMES_DATA.synonyme.length);
  assert.equal(ant?.totalItems, GAMES_DATA.antonyme.length);
  assert.equal(metrics.synonyme.totalItems, syn?.totalItems);
  assert.equal(metrics.antonyme.totalItems, ant?.totalItems);
});

test('compact CSV and JSON import deduplicates existing items and scales cleanly past 1,200 entries', async () => {
  const { mergeUniqueGameEntries, parseGamePoolInput } = await import('./deutschGamesImportLogic');
  const baseSyn = GAMES_DATA.synonyme;

  // CSV with UTF-8 BOM, 1 duplicate of existing entry + 2 brand-new pairs
  const firstExisting = baseSyn[0];
  const csvSample = [
    '\uFEFFlevel;word;match;ar;example',
    `B1;${firstExisting.word};${firstExisting.match};مكرر;Duplikat wird gefiltert.`,
    'B1;erläutern;erklären;يشرح;Die Lehrerin erläutert die Regel.',
    'B2;beachtlich;bemerkenswert;ملحوظ;Das ist ein beachtlicher Fortschritt.',
  ].join('\n');

  const csvParsed = parseGamePoolInput('synonyme', csvSample, baseSyn);
  assert.equal(csvParsed.format, 'csv');
  assert.equal(csvParsed.entries.length, 2);
  assert.equal(csvParsed.skippedRows, 1);

  const mergedSmall = mergeUniqueGameEntries('synonyme', baseSyn, csvParsed.entries);
  assert.equal(mergedSmall.length, baseSyn.length + 2);

  // Compact JSON object keyed by category
  const jsonPayload = JSON.stringify({
    synonyme: [
      { level: 'B1', word: 'beachtlich', match: 'bemerkenswert', ar: 'مكرر' },
      { level: 'B2', word: 'verlässlich', match: 'zuverlässig', ar: 'موثوق' },
    ],
  });
  const jsonParsed = parseGamePoolInput('synonyme', jsonPayload, mergedSmall);
  assert.equal(jsonParsed.format, 'json');
  assert.equal(jsonParsed.entries.length, 1);
  assert.equal(jsonParsed.skippedRows, 1);

  // Bulk scaling benchmark: 1,200 unique CSV rows imported into synonyme
  const bulkRows = ['level,word,match,ar'];
  for (let i = 1; i <= 1200; i += 1) {
    bulkRows.push(`B1,Begriff_${i},Synonym_${i},مرادف_${i}`);
  }
  const started = performance.now();
  const bulkParsed = parseGamePoolInput('synonyme', bulkRows.join('\n'), baseSyn);
  const mergedBulk = mergeUniqueGameEntries('synonyme', baseSyn, bulkParsed.entries);
  const elapsedMs = performance.now() - started;

  assert.equal(bulkParsed.entries.length, 1200);
  assert.equal(mergedBulk.length, baseSyn.length + 1200);
  assert.ok(elapsedMs < 500, `Expected fast 1,200-row parse/merge, took ${elapsedMs.toFixed(1)}ms`);

  const scaledCatalog = buildDeutschGamesCatalog({ synonyme: mergedBulk.length });
  const scaledMetrics = computeDeutschGamesMetricsMap({}, null, { synonyme: mergedBulk.length });
  const scaledSyn = scaledCatalog.find((g) => g.id === 'synonyme');
  assert.equal(scaledSyn?.totalItems, baseSyn.length + 1200);
  assert.equal(scaledMetrics.synonyme.totalItems, baseSyn.length + 1200);
  assert.equal(scaledSyn?.countPillDe, `${scaledSyn?.formattedTotalDe} Paare`);
});
