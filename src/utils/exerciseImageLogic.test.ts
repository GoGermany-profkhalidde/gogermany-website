import assert from 'node:assert/strict';
import test from 'node:test';
import {
  computeExerciseLibraryStats,
  EXERCISE_IMAGE_CATALOG,
  extractUniqueTopics,
  getExerciseImage,
  getExerciseProgressStatus,
} from './exerciseImageLogic.ts';

test('getExerciseImage maps all curated topic keywords accurately', () => {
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
    getExerciseImage('Kino, Film und Podcast im Alltag', '', 'hoeren').key,
    'media'
  );
  assert.equal(
    getExerciseImage('Anmeldung im Rathaus und Online-Antrag', '', 'lesen').key,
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

test('getExerciseImage prioritizes specific title imagery over generic topic labels', () => {
  assert.equal(
    getExerciseImage('Ein Tag im historischen Dresden', 'Reisen & Kultur', 'lesen').key,
    'city'
  );
  assert.equal(
    getExerciseImage('Mit dem Dampfschiff auf dem Rhein', 'Reisen & Natur', 'lesen').key,
    'nature'
  );
  assert.equal(
    getExerciseImage('Zu Besuch auf einem Bio-Bauernhof', 'Natur & Ernährung', 'lesen').key,
    'nature'
  );
  assert.equal(
    getExerciseImage('Ferienfreundschaften und die erste Verliebtheit', 'Freizeit & Kontakte', 'lesen').key,
    'family'
  );
});

test('all curated exercise images use local bundled paths and never external URLs', () => {
  const entries = Object.values(EXERCISE_IMAGE_CATALOG);
  assert.ok(entries.length >= 15);
  for (const spec of entries) {
    assert.ok(
      spec.imagePath.startsWith('/src/assets/images/'),
      `Expected local asset path for ${spec.key}, got ${spec.imagePath}`
    );
    assert.ok(!spec.imagePath.includes('http://') && !spec.imagePath.includes('https://'));
    assert.ok(spec.altDe.length > 10);
  }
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
