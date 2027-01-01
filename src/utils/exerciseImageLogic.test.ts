import assert from 'node:assert/strict';
import test from 'node:test';
import { ALL_EXERCISES } from '../data/exercises.ts';
import { OESD_B1_HOEREN_155_CATALOG } from '../data/oesdB1Hoeren155Catalog.ts';
import { OESD_B1_LESEN_154_CATALOG } from '../data/oesdB1Lesen154Catalog.ts';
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

test('getExerciseImage maps all granular topic keywords accurately including Teil 5 themes', () => {
  assert.equal(getExerciseImage('Wohnungssuche, Reisepläne und Einkaufstipps', 'Alltag', 'lesen').key, 'housing');
  assert.equal(getExerciseImage('Parken am Universitätsklinikum', 'Regeln & Klinik', 'lesen').key, 'medical');
  assert.equal(getExerciseImage('Badeordnung Hallenbad', 'Regeln & Freizeit', 'lesen').key, 'pool');
  assert.equal(getExerciseImage('Gartenordnung eines Gemeinschaftsgartens', 'Regeln & Natur', 'lesen').key, 'garden');
  assert.equal(getExerciseImage('Benutzungsordnung des Lesesaals im Stadtarchiv', 'Regeln & Archiv', 'lesen').key, 'archive');
  assert.equal(getExerciseImage('Allgemeine Nutzungsregeln für den Musikübungsraum', 'Regeln & Musik', 'lesen').key, 'music');
  assert.equal(getExerciseImage('Regeln in der Kletterhalle', 'Regeln & Sport', 'lesen').key, 'climbing');
  assert.equal(getExerciseImage('Infoblatt für die Gäste des Campingplatzes', 'Regeln & Reisen', 'lesen').key, 'camping');
  assert.equal(getExerciseImage('Hausordnung Gästehaus Kloster Lindenau', 'Regeln & Unterkunft', 'lesen').key, 'hotel');
  assert.equal(getExerciseImage('Hausordnung des Dortmunder Berufsbildungszentrums', 'Regeln & Berufsbildung', 'lesen').key, 'craft');
  assert.equal(getExerciseImage('Benutzungsordnung der Bibliothek', 'Regeln & Bildung', 'lesen').key, 'study');
  assert.equal(getExerciseImage('Fahrradverleih am Hauptbahnhof', 'Regeln & Mobilität', 'lesen').key, 'market');
  assert.equal(getExerciseImage('Gepäckservice am Hauptbahnhof', 'Regeln & Mobilität', 'lesen').key, 'transport');
  assert.equal(getExerciseImage('Rundschreiben des Sportvereins an die Mitglieder', 'Regeln & Sport', 'lesen').key, 'sport');
});

test('getExerciseImage falls back cleanly to skill-specific images when no topic matches', () => {
  assert.equal(getExerciseImage('Übung 12', '', 'lesen').key, 'skill-lesen');
  assert.equal(getExerciseImage('Übung 12', '', 'hoeren').key, 'skill-hoeren');
  assert.equal(getExerciseImage('Aufgabe 3', '', 'schreiben').key, 'skill-schreiben');
  assert.equal(getExerciseImage('Teil 2', '', 'sprechen').key, 'skill-sprechen');
  assert.equal(getExerciseImage('Prüfungsset', '', 'goethe').key, 'skill-goethe');
});

test('all curated exercise images use local bundled paths (32 distinct photos, 0 external URLs)', () => {
  const entries = Object.values(EXERCISE_IMAGE_CATALOG);
  const uniquePaths = new Set(entries.map((spec) => spec.imagePath));
  assert.equal(uniquePaths.size, 32, `Expected 32 unique bundled photo assets, got ${uniquePaths.size}`);
  for (const spec of entries) {
    assert.ok(spec.imagePath.startsWith('/src/assets/images/'));
    assert.ok(!spec.imagePath.includes('http://') && !spec.imagePath.includes('https://'));
    assert.ok(spec.altDe.length > 10);
  }
});

test('assignUniqueExerciseImages guarantees 0 duplicate image URLs across all 154 ÖSD B1 Lesen cards and every single Teil 1–5 tab', () => {
  const allRequests = OESD_B1_LESEN_154_CATALOG.map((seed) => ({
    id: seed.id,
    title: seed.titleDe,
    topic: `${seed.categoryDe} ${seed.keywords.join(' ')}`,
    skill: 'lesen',
    explicitImage: seed.image,
  }));

  const assignedAll = assignUniqueExerciseImages(allRequests);
  const allUrls = Object.values(assignedAll).map((item) => item.imagePath);
  assert.equal(allUrls.length, 154);
  assert.equal(new Set(allUrls).size, 154, 'All 154 cards in Alle view must have 100% unique image URLs');

  // Verify every single Teil tab (1..5) also has 0 duplicate URLs and zero invalid XML entities
  for (const part of ['teil1', 'teil2', 'teil3', 'teil4', 'teil5'] as const) {
    const partSeeds = OESD_B1_LESEN_154_CATALOG.filter((seed) => seed.part === part);
    const assignedPart = assignUniqueExerciseImages(
      partSeeds.map((seed) => ({
        id: seed.id,
        title: seed.titleDe,
        topic: `${seed.categoryDe} ${seed.keywords.join(' ')}`,
        skill: 'lesen',
        explicitImage: seed.image,
      }))
    );
    const partItems = Object.values(assignedPart);
    const partUrls = partItems.map((item) => item.imagePath);
    assert.equal(
      new Set(partUrls).size,
      partSeeds.length,
      `Every card in ${part} must have a unique image URL`
    );

    for (const item of partItems) {
      if (!item.hasDedicatedPhoto) {
        const decoded = decodeURIComponent(
          item.imagePath.replace('data:image/svg+xml;charset=utf-8,', '')
        );
        assert.ok(!decoded.includes('&AMP;') && !decoded.includes('&QUOT;') && !decoded.includes('&LT;'));
        assert.ok(decoded.startsWith('<svg ') && decoded.endsWith('</svg>'));
      }
    }
  }

  // Explicitly verify recurring Teil 5 topics (Bibliothek 5.5/5.21/5.23 & Hausordnung 5.7/5.8/5.22) have distinct images
  const teil5Seeds = OESD_B1_LESEN_154_CATALOG.filter((s) => s.part === 'teil5');
  const assignedT5 = assignUniqueExerciseImages(
    teil5Seeds.map((s) => ({
      id: s.id,
      title: s.titleDe,
      topic: `${s.categoryDe} ${s.keywords.join(' ')}`,
      skill: 'lesen',
      explicitImage: s.image,
    }))
  );
  const bibUrls = [
    assignedT5['osd-b1-lesen-5-5'].imagePath,
    assignedT5['osd-b1-lesen-5-21'].imagePath,
    assignedT5['osd-b1-lesen-5-23'].imagePath,
  ];
  assert.equal(new Set(bibUrls).size, 3, '5.5, 5.21, 5.23 must have 3 distinct images');

  const hausUrls = [
    assignedT5['osd-b1-lesen-5-7'].imagePath,
    assignedT5['osd-b1-lesen-5-8'].imagePath,
    assignedT5['osd-b1-lesen-5-22'].imagePath,
  ];
  assert.equal(new Set(hausUrls).size, 3, '5.7, 5.8, 5.22 must have 3 distinct images');
});

test('assignUniqueExerciseImages guarantees 0 duplicate image URLs across all 155 ÖSD B1 Hören cards and every Teil 1–4 tab', () => {
  const allRequests = OESD_B1_HOEREN_155_CATALOG.map((seed) => ({
    id: seed.id,
    title: seed.titleDe,
    topic: `${seed.categoryDe} ${seed.keywords.join(' ')}`,
    skill: 'hoeren',
    explicitImage: seed.image,
  }));

  const assignedAll = assignUniqueExerciseImages(allRequests);
  const allUrls = Object.values(assignedAll).map((item) => item.imagePath);
  assert.equal(allUrls.length, 155);
  assert.equal(new Set(allUrls).size, 155, 'All 155 Hören cards in Alle view must have 100% unique image URLs');

  for (const part of ['teil1', 'teil2', 'teil3', 'teil4'] as const) {
    const partSeeds = OESD_B1_HOEREN_155_CATALOG.filter((seed) => seed.part === part);
    const assignedPart = assignUniqueExerciseImages(
      partSeeds.map((seed) => ({
        id: seed.id,
        title: seed.titleDe,
        topic: `${seed.categoryDe} ${seed.keywords.join(' ')}`,
        skill: 'hoeren',
        explicitImage: seed.image,
      }))
    );
    const partUrls = Object.values(assignedPart).map((item) => item.imagePath);
    assert.equal(
      new Set(partUrls).size,
      partSeeds.length,
      `Every Hören card in ${part} must have a unique image URL`
    );
  }

  // Repeated titles must still receive distinct visuals
  const abUrls = [
    assignedAll['osd-b1-hoeren-1-30'].imagePath,
    assignedAll['osd-b1-hoeren-1-32'].imagePath,
    assignedAll['osd-b1-hoeren-1-35'].imagePath,
    assignedAll['osd-b1-hoeren-1-44'].imagePath,
    assignedAll['osd-b1-hoeren-1-48'].imagePath,
    assignedAll['osd-b1-hoeren-1-49'].imagePath,
  ];
  assert.equal(new Set(abUrls).size, 6, 'All 6 Anrufbeantworter sets must have 6 distinct visuals');

  assert.notEqual(
    assignedAll['osd-b1-hoeren-2-2'].imagePath,
    assignedAll['osd-b1-hoeren-2-41'].imagePath,
    '2.2 and 2.41 Eisriesenwelt must have distinct visuals'
  );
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
  }
});

test('every ÖSD B1 Lesen card and every ALL_EXERCISES item carries an explicit canonical `image` field', () => {
  const cards = getOesdB1ModuleCards('lesen', true);
  assert.equal(cards.length, 154);
  for (const card of cards) {
    assert.ok(card.image && card.image.startsWith('/images/exercises/'), `Missing image on ${card.id}`);
  }
  assert.ok(ALL_EXERCISES.length > 50);
  for (const ex of ALL_EXERCISES) {
    assert.ok(ex.image && ex.image.startsWith('/images/exercises/'), `Missing image on ${ex.id}`);
  }
  assert.ok(
    getCanonicalExerciseImagePath('osd-b1-lesen-5-1', 'Parken am Universitätsklinikum', 'Klinik', 'lesen').includes(
      'arztpraxis_1'
    )
  );
});

test('getMissingDedicatedPhotoInventory returns structured missing-photo items for exercises without dedicated photos', () => {
  const teil5Requests = OESD_B1_LESEN_154_CATALOG.filter((s) => s.part === 'teil5').map((s) => ({
    id: s.id,
    title: `${s.displayCode} ${s.titleDe}`,
    topic: s.categoryDe,
    skill: 'lesen',
    explicitImage: s.image,
  }));
  const missingT5 = getMissingDedicatedPhotoInventory(teil5Requests);
  assert.ok(missingT5.length < 10, `Most Teil 5 cards should have dedicated photos; missing=${missingT5.length}`);
  for (const item of missingT5) {
    assert.ok(item.id.startsWith('osd-b1-lesen-5-'));
    assert.ok(item.targetFilePath.startsWith('/images/exercises/'));
    assert.ok(item.recommendedMotifDe.length > 10);
    assert.ok(item.recommendedMotifEn.length > 10);
  }
});

test('getExerciseProgressStatus, computeExerciseLibraryStats, and extractUniqueTopics behave accurately', () => {
  assert.equal(getExerciseProgressStatus(false, null), 'not-started');
  assert.equal(getExerciseProgressStatus(true, 65), 'in-progress');
  assert.equal(getExerciseProgressStatus(true, 80), 'mastered');

  const stats = computeExerciseLibraryStats('B1', [
    { completed: false, percent: null },
    { completed: true, percent: 60 },
    { completed: true, percent: 90 },
    { completed: false, percent: null },
  ]);
  assert.equal(stats.totalCount, 4);
  assert.equal(stats.completedCount, 2);
  assert.equal(stats.completedPercent, 50);
  assert.equal(stats.averageScorePercent, 75);

  assert.deepEqual(extractUniqueTopics(['Wohnen', 'Arbeit', 'Wohnen', '', null, 'Gesundheit']), [
    'Arbeit',
    'Gesundheit',
    'Wohnen',
  ]);
});
