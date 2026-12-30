import assert from 'node:assert/strict';
import test from 'node:test';
import {
  OESD_B1_PREP_MODEL_TESTS,
  getOesdB1PrepModelTestById,
} from '../data/oesdB1PrepModelTests';
import {
  OESD_B1_PREP_DACH_ENTRIES,
  OESD_B1_PREP_DACH_QUIZ,
  OESD_B1_PREP_GRAMMAR_UNITS,
  OESD_B1_PREP_REDEMITTEL,
  OESD_B1_PREP_STRATEGIES,
  OESD_B1_PREP_TRAINING_TRANSCRIPTS,
  OESD_B1_PREP_VOCAB_TOPICS,
  OESD_B1_TRAINING_EXCERPT_NOTICE,
  getAllTrainingQuizItems,
} from '../data/oesdB1PrepTrainingData';
import {
  countGermanWords,
  gradePrepListening,
  gradePrepQuestionList,
  gradePrepReading,
} from './oesdB1PrepLogic';

test('Modelltests (1–4) enthält exakt 4 vollständige B1-Tests mit allen 4 Fertigkeiten', () => {
  assert.equal(OESD_B1_PREP_MODEL_TESTS.length, 4);
  for (const [idx, modelTest] of OESD_B1_PREP_MODEL_TESTS.entries()) {
    assert.equal(modelTest.testNumber, idx + 1);
    assert.equal(modelTest.readingParts.length, 5);
    assert.equal(modelTest.listeningParts.length, 4);
    assert.equal(modelTest.writingTasks.length, 3);
    assert.equal(modelTest.speakingParts.length, 3);

    // Every listening part includes non-empty transcript lines
    for (const lp of modelTest.listeningParts) {
      assert.ok(lp.transcriptLines.length > 0, `Missing transcript in ${modelTest.id} part ${lp.partNumber}`);
    }
  }
});

test('Interaktive Auswertung für Lesen und Hören vergibt volle Punkte bei korrekten Antworten', () => {
  const test1 = getOesdB1PrepModelTestById('b1-test-1');

  const perfectReading: Record<string, string> = {};
  for (const part of test1.readingParts) {
    for (const q of part.questions) {
      perfectReading[q.id] = q.correctKey;
    }
  }
  const readingRes = gradePrepReading(test1, perfectReading);
  assert.equal(readingRes.earned, readingRes.total);
  assert.equal(readingRes.percent, 100);
  assert.equal(readingRes.passed, true);

  const perfectListening: Record<string, string> = {};
  for (const part of test1.listeningParts) {
    for (const q of part.questions) {
      perfectListening[q.id] = q.correctKey;
    }
  }
  const listeningRes = gradePrepListening(test1, perfectListening);
  assert.equal(listeningRes.earned, listeningRes.total);
  assert.equal(listeningRes.percent, 100);
  assert.equal(listeningRes.passed, true);

  const emptyRes = gradePrepReading(test1, {});
  assert.equal(emptyRes.earned, 0);
  assert.equal(emptyRes.passed, false);
});

test('Training & Grammatik deckt alle 6 Teilbereiche ab und enthält den Hinweis Auszug / Teilbestand', () => {
  assert.equal(OESD_B1_PREP_STRATEGIES.length, 4);
  assert.ok(OESD_B1_PREP_VOCAB_TOPICS.length >= 3);
  assert.ok(OESD_B1_PREP_GRAMMAR_UNITS.length >= 3);
  assert.ok(OESD_B1_PREP_REDEMITTEL.length >= 4);
  assert.ok(OESD_B1_PREP_DACH_ENTRIES.length >= 8);
  assert.ok(OESD_B1_PREP_DACH_QUIZ.length >= 3);
  assert.ok(OESD_B1_PREP_TRAINING_TRANSCRIPTS.length >= 2);
  assert.ok(OESD_B1_TRAINING_EXCERPT_NOTICE.includes('Auszug / Teilbestand'));

  const allItems = getAllTrainingQuizItems();
  const answers: Record<string, string> = {};
  for (const item of allItems) {
    answers[item.id] = item.correctKey;
  }
  const res = gradePrepQuestionList(allItems, answers);
  assert.equal(res.earned, allItems.length);
  assert.equal(res.percent, 100);
});

test('Wortzähler zählt deutsche Wörter zuverlässig', () => {
  assert.equal(countGermanWords(''), 0);
  assert.equal(countGermanWords('   '), 0);
  assert.equal(countGermanWords('Liebe Sara, ich komme morgen um 15 Uhr.'), 8);
});

test('Keine Verlagsnamen, kein „Mit Erfolg“ und keine alte Domain gogermany.eu in B1-Vorbereitungsdaten', () => {
  const combined = JSON.stringify({
    tests: OESD_B1_PREP_MODEL_TESTS,
    notice: OESD_B1_TRAINING_EXCERPT_NOTICE,
    strategies: OESD_B1_PREP_STRATEGIES,
    vocab: OESD_B1_PREP_VOCAB_TOPICS,
    grammar: OESD_B1_PREP_GRAMMAR_UNITS,
    redemittel: OESD_B1_PREP_REDEMITTEL,
    dach: OESD_B1_PREP_DACH_ENTRIES,
    dachQuiz: OESD_B1_PREP_DACH_QUIZ,
    transcripts: OESD_B1_PREP_TRAINING_TRANSCRIPTS,
  });

  const forbidden = [/mit erfolg/i, /\bklett\b/i, /\bhueber\b/i, /\bcornelsen\b/i, /gogermany\.eu/i];
  for (const pattern of forbidden) {
    assert.equal(
      pattern.test(combined),
      false,
      `Forbidden pattern matched in B1 prep content: ${pattern}`
    );
  }
});

test('B1 ÖSD Spezial Direkt-Routen und Aliase landen direkt im B1-ÖSD-Workspace auf gogermany.club', async () => {
  const {
    PUBLIC_ROUTE_PATHS,
    buildPublicDirectUrl,
    parsePublicRouteFromLocation,
  } = await import('./publicRouteLogic');

  assert.equal(PUBLIC_ROUTE_PATHS.oesdB1Spezial, '/pruefungen/oesd/b1');
  assert.equal(
    buildPublicDirectUrl(PUBLIC_ROUTE_PATHS.oesdB1Spezial),
    'https://www.gogermany.club/pruefungen/oesd/b1'
  );

  for (const path of [
    '/pruefungen/oesd/b1',
    '/pruefungen/oesd-b1-spezial',
    '/oesd-b1-spezial',
    '/b1-oesd-spezial',
  ]) {
    assert.deepEqual(parsePublicRouteFromLocation(path), {
      kind: 'exam-workspace',
      level: 'B1',
      provider: 'oesd',
      skill: null,
    });
  }

  assert.deepEqual(parsePublicRouteFromLocation('/', '?view=b1-oesd-spezial'), {
    kind: 'exam-workspace',
    level: 'B1',
    provider: 'oesd',
    skill: null,
  });
});

