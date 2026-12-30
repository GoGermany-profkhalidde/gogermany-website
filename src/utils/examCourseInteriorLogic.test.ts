import assert from 'node:assert/strict';
import test from 'node:test';
import { getLocalExamCoursePack } from '../data/examCourseLocalContent';
import {
  buildExamCourseBlueprint,
  getAvailableLevelsForProvider,
} from './examCourseInteriorLogic';
import {
  applyExamCourseCardResult,
  buildExamCourseProgressKey,
  computeExamCourseCardProgressMap,
  computeOverallCourseProgressPercent,
} from './examCourseProgressLogic';

test('buildExamCourseBlueprint generates exact breadcrumb and dynamic title per provider & level', () => {
  const oesdB1 = buildExamCourseBlueprint('oesd', 'B1');
  assert.deepEqual(
    oesdB1.breadcrumbs.map((b) => b.label),
    ['Start', 'Prüfungen', 'ÖSD', 'B1']
  );
  assert.equal(oesdB1.titleDe, 'Übungen für ÖSD-Prüfung B1');

  const telcB2 = buildExamCourseBlueprint('telc', 'B2');
  assert.deepEqual(
    telcB2.breadcrumbs.map((b) => b.label),
    ['Start', 'Prüfungen', 'telc', 'B2']
  );
  assert.equal(telcB2.titleDe, 'Übungen für telc-Prüfung B2');

  const goetheB2 = buildExamCourseBlueprint('goethe', 'B2');
  assert.deepEqual(
    goetheB2.breadcrumbs.map((b) => b.label),
    ['Start', 'Prüfungen', 'Goethe', 'B2']
  );
  assert.equal(goetheB2.titleDe, 'Übungen für Goethe-Prüfung B2');
});

test('blueprint enforces unified 2-row 8-card layout across all providers and levels', () => {
  const combos: Array<['oesd' | 'telc' | 'goethe', 'A1' | 'A2' | 'B1' | 'B2']> = [
    ['oesd', 'A1'],
    ['oesd', 'B1'],
    ['oesd', 'B2'],
    ['telc', 'B1'],
    ['telc', 'B2'],
    ['goethe', 'A2'],
    ['goethe', 'B1'],
    ['goethe', 'B2'],
  ];

  for (const [provider, level] of combos) {
    const bp = buildExamCourseBlueprint(provider, level);
    assert.equal(bp.row1Cards.length, 5, `${provider}-${level} row 1 must have 5 cards`);
    assert.equal(bp.row2Cards.length, 3, `${provider}-${level} row 2 must have 3 cards`);
    assert.deepEqual(
      bp.row1Cards.map((c) => c.id),
      ['lesen', 'hoeren', 'schreiben', 'sprechen', 'modelltests']
    );
    assert.deepEqual(
      bp.row2Cards.map((c) => c.id),
      ['tipps-schemata', 'wortschatz-dach', 'grammatik-strukturen']
    );
    assert.equal(bp.accordions.length, 5, `${provider}-${level} must have 5 info accordions`);
  }
});

test('provider-specific rules: Sprachbausteine only on telc (A2+), exam-specific timers & points differ', () => {
  const oesdB1 = buildExamCourseBlueprint('oesd', 'B1');
  const oesdB2 = buildExamCourseBlueprint('oesd', 'B2');
  const telcB1 = buildExamCourseBlueprint('telc', 'B1');
  const telcB2 = buildExamCourseBlueprint('telc', 'B2');
  const goetheB2 = buildExamCourseBlueprint('goethe', 'B2');

  assert.equal(oesdB1.includesSprachbausteine, false);
  assert.equal(oesdB2.includesSprachbausteine, false);
  assert.equal(goetheB2.includesSprachbausteine, false);
  assert.equal(telcB1.includesSprachbausteine, true);
  assert.equal(telcB2.includesSprachbausteine, true);

  // Exam-specific timing/points (no one-size-fits-all timer!)
  assert.notEqual(oesdB1.totalDurationMinutes, oesdB2.totalDurationMinutes);
  assert.notEqual(telcB1.totalDurationMinutes, oesdB1.totalDurationMinutes);
  assert.equal(oesdB2.totalPoints, 100);
  assert.equal(telcB2.totalPoints, 300);
  assert.equal(oesdB1.totalPoints, 400);
});

test('available levels per provider exclude unsupported levels by default', () => {
  assert.deepEqual(getAvailableLevelsForProvider('oesd', false), ['A1', 'A2', 'B1', 'B2']);
  assert.deepEqual(getAvailableLevelsForProvider('goethe', false), ['A1', 'A2', 'B1', 'B2']);
  assert.deepEqual(getAvailableLevelsForProvider('telc', false), ['A1', 'A2', 'B1', 'B2']);
  assert.deepEqual(getAvailableLevelsForProvider('telc', true), ['A1', 'A2', 'B1', 'B2', 'C1']);
});

test('ÖSD B1 has 4 Modelltests, subtle Auszug/Teilbestand badges, and zero publisher or Mit Erfolg names', () => {
  const oesdB1 = buildExamCourseBlueprint('oesd', 'B1');
  const modellCard = oesdB1.row1Cards.find((c) => c.id === 'modelltests');
  assert.ok(modellCard?.countLabelDe.includes('4'));

  const wortschatzCard = oesdB1.row2Cards.find((c) => c.id === 'wortschatz-dach');
  assert.equal(wortschatzCard?.subtleBadgeDe, 'Auszug / Teilbestand');

  const serialized = JSON.stringify({
    oesdB1,
    oesdB2: buildExamCourseBlueprint('oesd', 'B2'),
    telcB1: buildExamCourseBlueprint('telc', 'B1'),
    goetheB2: buildExamCourseBlueprint('goethe', 'B2'),
    packB1: getLocalExamCoursePack('oesd', 'B1'),
    packB2: getLocalExamCoursePack('goethe', 'B2'),
  });

  const banned = [
    'Mit Erfolg',
    'Klett',
    'Hueber',
    'Cornelsen',
    'Schneider',
    'gogermany.eu',
    'Netzwerkfehler',
    'Server nicht erreichbar',
  ];
  for (const term of banned) {
    assert.equal(
      serialized.toLowerCase().includes(term.toLowerCase()),
      false,
      `Output must not contain banned term: ${term}`
    );
  }
});

test('progress aggregation merges local store, Firestore progressMap, and updates best score cleanly', () => {
  const blueprint = buildExamCourseBlueprint('goethe', 'B2');
  const lesenKey = buildExamCourseProgressKey('goethe', 'B2', 'lesen');

  const { nextStore, firestorePatchEntry } = applyExamCourseCardResult(
    {},
    'goethe',
    'B2',
    'lesen',
    85,
    2
  );
  assert.equal(firestorePatchEntry.key, lesenKey);
  assert.equal(firestorePatchEntry.entry.score, 85);

  // Higher score in Firestore should win as Bestes Ergebnis
  const fsMap = {
    [lesenKey]: {
      exerciseId: lesenKey,
      completed: true,
      score: 95,
      maxScore: 100,
      lastUpdated: '2026-01-01T00:00:00.000Z',
    },
  };

  const progressMap = computeExamCourseCardProgressMap(blueprint, nextStore, fsMap);
  assert.equal(progressMap.lesen.bestScorePercent, 95);
  assert.equal(progressMap.lesen.bestScoreLabel, '95 %');
  assert.ok(progressMap.lesen.progressPercent >= 50);
  assert.equal(progressMap.hoeren.bestScoreLabel, 'Noch kein Ergebnis');
  assert.ok(computeOverallCourseProgressPercent(progressMap) > 0);
});
