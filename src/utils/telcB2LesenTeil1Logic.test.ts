import test from 'node:test';
import assert from 'node:assert/strict';
import type { TelcB2LesenTeil1ProgressMap } from '../types/telcB2LesenTeil1';
import {
  calculateTelcB2LesenTeil1Stats,
  evaluateTelcB2LesenTeil1Submission,
  filterTelcB2LesenTeil1Topics,
  isTelcB2LesenTeil1TopicUnlocked,
  mergeTelcB2LesenTeil1Progress,
  pickMixedTelcB2LesenTeil1Topic,
  TELC_B2_LESEN_TEIL1_HEADING_KEYS,
  TELC_B2_LESEN_TEIL1_META,
  TELC_B2_LESEN_TEIL1_TOPICS,
} from './telcB2LesenTeil1Logic';

const EXPECTED_46_TOPICS = [
  'GESUNDHEIT',
  'Umwelt',
  'Impfung',
  'Kinderhandy',
  'Drogen',
  'Tanzkurs',
  'Limonade',
  'Grundschule',
  'Insekten',
  'Österreich',
  'Jugend forscht',
  'Sport ist gesund - 1',
  'Sport ist gesund - 2',
  'Insel',
  'In den Alpen',
  'Kartoffel',
  'Bilder',
  'Licht',
  'Spielen',
  'Programmierer',
  'Trampoline',
  'Benzin',
  'Kaffee',
  'Bonbons',
  'Geld',
  'Auf dem Weg',
  'Schlafzug',
  'Keine Zeit',
  'Russische Frau',
  'Farben',
  'Löwen',
  'Fisch',
  'Bienen',
  'Schulen',
  'Frauen am Arbeitsplatz',
  'Kinder und Medizin',
  'Bäder',
  'Wohnen',
  'Gedächtnis',
  'Evolution',
  'Autos',
  'Nordsee',
  'Computer',
  'Wetter',
  'Lebensmodelle',
  'Das alte Leben',
];

test('JSON dataset contains all 46 topics in exact order with complete headings a-j and 5 texts', () => {
  assert.equal(TELC_B2_LESEN_TEIL1_META.brand, 'GoGermany');
  assert.equal(TELC_B2_LESEN_TEIL1_META.provider, 'telc');
  assert.equal(TELC_B2_LESEN_TEIL1_META.level, 'B2');
  assert.equal(TELC_B2_LESEN_TEIL1_META.totalTopics, 46);
  assert.equal(TELC_B2_LESEN_TEIL1_META.pointsPerExercise, 5);
  assert.equal(TELC_B2_LESEN_TEIL1_TOPICS.length, 46);

  assert.deepEqual(
    TELC_B2_LESEN_TEIL1_TOPICS.map((t) => t.topic),
    EXPECTED_46_TOPICS
  );

  // Badges: Topic 1 (GESUNDHEIT) and Topic 46 (Das alte Leben) have NEU
  assert.equal(TELC_B2_LESEN_TEIL1_TOPICS[0].badge, 'NEU');
  assert.equal(TELC_B2_LESEN_TEIL1_TOPICS[45].badge, 'NEU');

  for (const topic of TELC_B2_LESEN_TEIL1_TOPICS) {
    assert.equal(topic.texts.length, 5);
    for (const key of TELC_B2_LESEN_TEIL1_HEADING_KEYS) {
      assert.ok(topic.headings[key] && topic.headings[key].length > 5);
    }
    for (const item of topic.texts) {
      assert.ok(TELC_B2_LESEN_TEIL1_HEADING_KEYS.includes(item.solution));
      assert.ok(item.text.length > 40);
    }
  }
});

test('Guest unlock policy allows only GESUNDHEIT (1) and Umwelt (2); logged-in & admin unlock all 46', () => {
  const guestUnlocked = TELC_B2_LESEN_TEIL1_TOPICS.filter((t) =>
    isTelcB2LesenTeil1TopicUnlocked(t, false, false)
  );
  assert.deepEqual(
    guestUnlocked.map((t) => t.topic),
    ['GESUNDHEIT', 'Umwelt']
  );

  const memberUnlocked = TELC_B2_LESEN_TEIL1_TOPICS.filter((t) =>
    isTelcB2LesenTeil1TopicUnlocked(t, true, false)
  );
  assert.equal(memberUnlocked.length, 46);

  const adminUnlocked = TELC_B2_LESEN_TEIL1_TOPICS.filter((t) =>
    isTelcB2LesenTeil1TopicUnlocked(t, false, true)
  );
  assert.equal(adminUnlocked.length, 46);
});

test('Evaluation calculates 0-5 exercise points, 0-25 official points, and 60% pass threshold', () => {
  const gesundheit = TELC_B2_LESEN_TEIL1_TOPICS[0];

  const perfect = evaluateTelcB2LesenTeil1Submission(gesundheit, {
    1: 'a',
    2: 'b',
    3: 'f',
    4: 'i',
    5: 'j',
  });
  assert.equal(perfect.correctCount, 5);
  assert.equal(perfect.officialPoints, 25);
  assert.equal(perfect.passed, true);

  const borderPass = evaluateTelcB2LesenTeil1Submission(gesundheit, {
    1: 'a',
    2: 'b',
    3: 'f',
    4: 'c',
    5: 'd',
  });
  assert.equal(borderPass.correctCount, 3);
  assert.equal(borderPass.officialPoints, 15);
  assert.equal(borderPass.passed, true);

  const fail = evaluateTelcB2LesenTeil1Submission(gesundheit, {
    1: 'a',
    2: 'b',
    3: 'c',
    4: 'd',
    5: 'e',
  });
  assert.equal(fail.correctCount, 2);
  assert.equal(fail.officialPoints, 10);
  assert.equal(fail.passed, false);
});

test('Progress merge preserves best score and updates 46-topic stats accurately', () => {
  const gesundheit = TELC_B2_LESEN_TEIL1_TOPICS[0];
  let map: TelcB2LesenTeil1ProgressMap = {};

  const initialStats = calculateTelcB2LesenTeil1Stats(TELC_B2_LESEN_TEIL1_TOPICS, map);
  assert.equal(initialStats.passedCount, 0);
  assert.equal(initialStats.totalCount, 46);
  assert.equal(initialStats.percentComplete, 0);

  const fullScore = evaluateTelcB2LesenTeil1Submission(gesundheit, {
    1: 'a',
    2: 'b',
    3: 'f',
    4: 'i',
    5: 'j',
  });
  map = mergeTelcB2LesenTeil1Progress(map, gesundheit.id, fullScore, '2026-12-05T12:00:00.000Z');

  // Retrying with a lower score must preserve bestScore=5 and passed=true
  const lowerRetry = evaluateTelcB2LesenTeil1Submission(gesundheit, {
    1: 'a',
    2: 'c',
  });
  map = mergeTelcB2LesenTeil1Progress(map, gesundheit.id, lowerRetry, '2026-12-05T12:05:00.000Z');

  assert.equal(map[gesundheit.id].bestScore, 5);
  assert.equal(map[gesundheit.id].lastScore, 1);
  assert.equal(map[gesundheit.id].attempts, 2);
  assert.equal(map[gesundheit.id].passed, true);

  const afterStats = calculateTelcB2LesenTeil1Stats(TELC_B2_LESEN_TEIL1_TOPICS, map);
  assert.equal(afterStats.passedCount, 1);
  assert.equal(afterStats.percentComplete, 2); // Math.round(1/46 * 100) = 2
  assert.equal(afterStats.totalPointsEarned, 5);
});

test('Mixed topic picker respects guest lock rules and prefers unpassed topics', () => {
  const gesundheit = TELC_B2_LESEN_TEIL1_TOPICS[0];
  const umwelt = TELC_B2_LESEN_TEIL1_TOPICS[1];

  // Guest with GESUNDHEIT passed should pick Umwelt next
  const progress = mergeTelcB2LesenTeil1Progress(
    {},
    gesundheit.id,
    evaluateTelcB2LesenTeil1Submission(gesundheit, { 1: 'a', 2: 'b', 3: 'f', 4: 'i', 5: 'j' })
  );
  const pickedGuest = pickMixedTelcB2LesenTeil1Topic(
    TELC_B2_LESEN_TEIL1_TOPICS,
    progress,
    false,
    false,
    null,
    () => 0
  );
  assert.equal(pickedGuest?.id, umwelt.id);

  // Member can pick across all 46 topics
  const pickedMember = pickMixedTelcB2LesenTeil1Topic(
    TELC_B2_LESEN_TEIL1_TOPICS,
    {},
    true,
    false,
    null,
    () => 0.99
  );
  assert.equal(pickedMember?.topic, 'Das alte Leben');

  // Filter checks
  const freeOnly = filterTelcB2LesenTeil1Topics(TELC_B2_LESEN_TEIL1_TOPICS, progress, 'free');
  assert.equal(freeOnly.length, 2);
  const passedOnly = filterTelcB2LesenTeil1Topics(TELC_B2_LESEN_TEIL1_TOPICS, progress, 'passed');
  assert.equal(passedOnly.length, 1);
  const searchAlpen = filterTelcB2LesenTeil1Topics(
    TELC_B2_LESEN_TEIL1_TOPICS,
    progress,
    'all',
    'Alpen'
  );
  assert.equal(searchAlpen.length, 1);
  assert.equal(searchAlpen[0].topic, 'In den Alpen');
});
