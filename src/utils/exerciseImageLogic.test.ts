import assert from 'node:assert/strict';
import test from 'node:test';
import { ALL_EXERCISES } from '../data/exercises.ts';
import { OESD_B1_THEMEN_CATALOG } from '../data/oesdB1ThemenCatalog.ts';
import { DEUTSCH_GAMES_CATALOG } from './deutschGamesLogic.ts';
import {
  assignUniqueExerciseImages,
  computeExerciseLibraryStats,
  EXERCISE_IMAGE_CATALOG,
  extractUniqueTopics,
  getCanonicalExerciseImagePath,
  getExerciseImage,
  getExerciseProgressStatus,
  getMissingDedicatedPhotoInventory,
} from './exerciseImageLogic.ts';
import { getOesdB1ModuleCards } from './oesdB1LibraryLogic.ts';

test('getExerciseImage maps all granular topic keywords accurately', () => {
  assert.equal(
    getExerciseImage('Wohnungssuche, Reisepläne und Einkaufstipps', 'Alltag', 'lesen').key,
    'housing'
  );
  assert.equal(
    getExerciseImage('Termin beim Arzt und Gesundheitstipps', '', 'hoeren').key,
    'medical'
  );
  assert.equal(
    getExerciseImage('Wortschatz Pflege und Klinikalltag', '', 'spiel').key,
    'medical'
  );
  assert.equal(
    getExerciseImage('Abflug am Flughafen und Urlaubsplanung', '', 'lesen').key,
    'travel'
  );
  assert.equal(
    getExerciseImage('Mit dem Dampfschiff auf dem Rhein', 'Reisen & Natur', 'lesen').key,
    'weather'
  );
  assert.equal(
    getExerciseImage('Hoteltipps und Cafébesuch in Wien', '', 'lesen').key,
    'hotel'
  );
  assert.equal(
    getExerciseImage('Pendeln mit Zug, Bus und Bahn', '', 'hoeren').key,
    'transport'
  );
  assert.equal(
    getExerciseImage('Studium an der Universität und Sprachkurs', '', 'lesen').key,
    'study'
  );
  assert.equal(
    getExerciseImage('Wochenendausflug in die Natur mit Wanderkarte', '', 'lesen').key,
    'nature'
  );
  assert.equal(
    getExerciseImage('Mit dem Fahrrad zum Wochenmarkt', '', 'lesen').key,
    'market'
  );
  assert.equal(
    getExerciseImage('Sonderangebote im Supermarkt und Kaufhaus', '', 'lesen').key,
    'supermarket'
  );
  assert.equal(
    getExerciseImage('Bewerbung und Vorstellungsgespräch im Büro', '', 'schreiben').key,
    'work'
  );
  assert.equal(
    getExerciseImage('Duale Ausbildung im Handwerk', '', 'lesen').key,
    'craft'
  );
  assert.equal(
    getExerciseImage('Familie, Kochen in der Küche und Einladung', '', 'sprechen').key,
    'family'
  );
  assert.equal(
    getExerciseImage('Kino, Film und Theaterkarten am Abend', '', 'hoeren').key,
    'cinema'
  );
  assert.equal(
    getExerciseImage('Podcast und Radio-Interview im Alltag', '', 'hoeren').key,
    'media'
  );
  assert.equal(
    getExerciseImage('Sportverein, Fitness und Skilehrer', '', 'lesen').key,
    'sport'
  );
  assert.equal(
    getExerciseImage('Kundenservice bei der Bank und Bürgeramt', '', 'lesen').key,
    'bank'
  );
  assert.equal(
    getExerciseImage('Ein Tag im historischen Dresden', 'Reisen & Kultur', 'lesen').key,
    'city'
  );
});

test('getExerciseImage falls back cleanly to skill-specific images when no topic matches', () => {
  assert.equal(getExerciseImage('Übung 12', '', 'lesen').key, 'skill-lesen');
  assert.equal(getExerciseImage('Übung 12', '', 'hoeren').key, 'skill-hoeren');
  assert.equal(getExerciseImage('Aufgabe 3', '', 'schreiben').key, 'skill-schreiben');
  assert.equal(getExerciseImage('Teil 2', '', 'sprechen').key, 'skill-sprechen');
  assert.equal(getExerciseImage('Prüfungsset', '', 'goethe').key, 'skill-goethe');
  assert.equal(getExerciseImage('ÖSD B1 Modelltests', '', 'goethe').key, 'skill-goethe');
  assert.equal(getExerciseImage('telc B1 Modelltest 1', '', 'lesen').key, 'skill-lesen');
});

test('all curated exercise images use local bundled paths (21 distinct photos, 0 external URLs)', () => {
  const entries = Object.values(EXERCISE_IMAGE_CATALOG);
  const uniquePaths = new Set(entries.map((spec) => spec.imagePath));
  assert.equal(uniquePaths.size, 21, `Expected 21 unique bundled photo assets, got ${uniquePaths.size}`);
  for (const spec of entries) {
    assert.ok(
      spec.imagePath.startsWith('/src/assets/images/'),
      `Expected local asset path for ${spec.key}, got ${spec.imagePath}`
    );
    assert.ok(!spec.imagePath.includes('http://') && !spec.imagePath.includes('https://'));
    assert.ok(spec.altDe.length > 10);
    assert.ok(spec.variantId.length > 2);
  }
});

test('assignUniqueExerciseImages guarantees 0 duplicate image URLs across all 82 ÖSD B1 cards and every Teil tab', () => {
  const allRequests = OESD_B1_THEMEN_CATALOG.map((seed) => ({
    id: seed.id,
    title: seed.titleDe,
    topic: `${seed.categoryDe} ${seed.keywords.join(' ')}`,
    skill: 'lesen',
  }));

  const assignedAll = assignUniqueExerciseImages(allRequests);
  const allUrls = Object.values(assignedAll).map((item) => item.imagePath);
  assert.equal(allUrls.length, 82);
  assert.equal(new Set(allUrls).size, 82, 'All 82 cards in Alle view must have 100% unique image URLs');

  // Verify every single Teil tab also has 0 duplicate URLs
  for (const part of ['teil1', 'teil2', 'teil3', 'teil4'] as const) {
    const partSeeds = OESD_B1_THEMEN_CATALOG.filter((seed) => seed.part === part);
    const assignedPart = assignUniqueExerciseImages(
      partSeeds.map((seed) => ({
        id: seed.id,
        title: seed.titleDe,
        topic: `${seed.categoryDe} ${seed.keywords.join(' ')}`,
        skill: 'lesen',
      }))
    );
    const partUrls = Object.values(assignedPart).map((item) => item.imagePath);
    assert.equal(
      new Set(partUrls).size,
      partSeeds.length,
      `Every card in ${part} must have a unique image URL`
    );
  }
});

test('assignUniqueExerciseImages guarantees 11/11 unique dedicated bundled photos for Spiele zum Deutschlernen', () => {
  const assigned = assignUniqueExerciseImages(
    DEUTSCH_GAMES_CATALOG.map((game) => ({
      id: game.id,
      title: game.titleDe,
      topic: game.levelBadge,
      skill: game.id === 'hoerverstehen' ? 'hoeren' : 'spiel',
      explicitImage: game.image,
    }))
  );
  const resolvedList = Object.values(assigned);
  assert.equal(resolvedList.length, 11);
  assert.equal(new Set(resolvedList.map((r) => r.imagePath)).size, 11);
  for (const item of resolvedList) {
    assert.equal(item.hasDedicatedPhoto, true, `Game ${item.id} should have a dedicated bundled photo`);
    assert.ok(item.imagePath.startsWith('/src/assets/images/'));
  }
});

test('assignUniqueExerciseImages never duplicates URLs even across 30 exercises on the exact same topic', () => {
  const synthetic = Array.from({ length: 30 }, (_, idx) => ({
    id: `reise-set-${idx + 1}`,
    title: `Urlaubsreise und Flughafen Planung ${idx + 1}`,
    topic: 'Reise & Urlaub',
    skill: 'lesen',
  }));
  const assigned = assignUniqueExerciseImages(synthetic);
  const urls = Object.values(assigned).map((r) => r.imagePath);
  assert.equal(new Set(urls).size, 30);

  // First 3 claim distinct reise photo variants (reise_1, reise_2, reise_3), rest get unique bespoke SVG scenes
  const photoCount = Object.values(assigned).filter((r) => r.hasDedicatedPhoto).length;
  assert.equal(photoCount, 3);
  for (const resolved of Object.values(assigned)) {
    if (!resolved.hasDedicatedPhoto) {
      assert.ok(resolved.imagePath.startsWith('data:image/svg+xml;charset=utf-8,'));
      const decoded = decodeURIComponent(
        resolved.imagePath.replace('data:image/svg+xml;charset=utf-8,', '')
      );
      assert.ok(!decoded.includes('&AMP;') && !decoded.includes('&QUOT;') && !decoded.includes('&LT;'));
      assert.ok(decoded.startsWith('<svg ') && decoded.endsWith('</svg>'));
    }
  }
  const missing = getMissingDedicatedPhotoInventory(synthetic);
  assert.equal(missing.length, 27);
  assert.ok(missing[0].targetFilePath.startsWith('/images/exercises/'));
  assert.ok(missing[0].recommendedMotifDe.length > 10);
  assert.ok(missing[0].recommendedMotifEn.length > 10);
});

test('every ÖSD B1 card and every ALL_EXERCISES item carries an explicit canonical `image` field', () => {
  const cards = getOesdB1ModuleCards('lesen', true);
  assert.equal(cards.length, 82);
  for (const card of cards) {
    assert.ok(card.image && card.image.startsWith('/images/exercises/'), `Missing image on ${card.id}`);
  }
  assert.ok(ALL_EXERCISES.length > 50);
  for (const ex of ALL_EXERCISES) {
    assert.ok(ex.image && ex.image.startsWith('/images/exercises/'), `Missing image on ${ex.id}`);
  }
  assert.ok(
    getCanonicalExerciseImagePath('zb1-t1-01', 'Wohnungssuche', 'Wohnen', 'lesen').includes('wohnung_1')
  );
});

test('getExerciseProgressStatus classifies not-started, in-progress, and mastered cleanly', () => {
  assert.equal(getExerciseProgressStatus(false, null), 'not-started');
  assert.equal(getExerciseProgressStatus(true, 65), 'in-progress');
  assert.equal(getExerciseProgressStatus(true, 79), 'in-progress');
  assert.equal(getExerciseProgressStatus(true, 80), 'mastered');
  assert.equal(getExerciseProgressStatus(true, 100), 'mastered');
});

test('computeExerciseLibraryStats calculates 4 KPI values accurately', () => {
  const stats = computeExerciseLibraryStats('B1', [
    { completed: false, percent: null },
    { completed: true, percent: 60 },
    { completed: true, percent: 90 },
    { completed: false, percent: null },
  ]);
  assert.equal(stats.levelLabel, 'B1');
  assert.equal(stats.totalCount, 4);
  assert.equal(stats.completedCount, 2);
  assert.equal(stats.completedPercent, 50);
  assert.equal(stats.averageScorePercent, 75);

  const emptyStats = computeExerciseLibraryStats('A2', [
    { completed: false, percent: null },
  ]);
  assert.equal(emptyStats.completedPercent, 0);
  assert.equal(emptyStats.averageScorePercent, null);
});

test('extractUniqueTopics deduplicates and sorts German topic labels', () => {
  const topics = extractUniqueTopics(['Wohnen', 'Arbeit', 'Wohnen', '', null, 'Gesundheit']);
  assert.deepEqual(topics, ['Arbeit', 'Gesundheit', 'Wohnen']);
});
