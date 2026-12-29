import test from 'node:test';
import assert from 'node:assert/strict';
import { OESD_B2_MODEL_TESTS, OESD_B2_TEST_1, OESD_B2_TEST_2, OESD_B2_TEST_3 } from '../data/oesdB2';
import {
  countGermanWords,
  createEmptyTestAnswers,
  gradeOesdB2Listening,
  gradeOesdB2Reading,
  makeListeningCellKey,
} from './oesdB2ModelTestsLogic';

test('ÖSD B2 Modelltests enthält exakt Test 1, Test 2 und Test 3 (ohne Goethe Tests 4–6)', () => {
  assert.equal(OESD_B2_MODEL_TESTS.length, 3);
  assert.deepEqual(
    OESD_B2_MODEL_TESTS.map((t) => t.testNumber),
    [1, 2, 3]
  );
  for (const modelTest of OESD_B2_MODEL_TESTS) {
    assert.ok(modelTest.sourceLabel.includes('GoGermany.club'));
    assert.ok(!JSON.stringify(modelTest).toLowerCase().includes('gogermany.eu'));
    assert.equal(modelTest.reading.task1.questions.length, 5);
    assert.equal(modelTest.reading.task2.headings.length, 10);
    assert.equal(modelTest.reading.task2.texts.length, 5);
    assert.equal(
      modelTest.reading.task3.lines.filter((l) => l.gapNumber !== null).length,
      20
    );
    assert.equal(modelTest.reading.task4.gaps.length, 10);
    assert.equal(modelTest.listening.task1.statements.length, 10);
    assert.equal(modelTest.listening.task1.transcriptTurns.length > 0, true);
    assert.equal(modelTest.listening.task2.transcriptTurns.length > 0, true);
    assert.equal(modelTest.writing.task1.marginNotes.length, 4);
    assert.equal(modelTest.writing.task2.variants.length, 3);
    assert.equal(modelTest.speaking.task2.images.length, 3);
    assert.equal(modelTest.speaking.task3.opinions.length, 2);
  }
});

test('Test 1 Leseverstehen erreicht 20/20 Punkte mit den offiziellen Lösungen (S. 105)', () => {
  const answers = createEmptyTestAnswers(OESD_B2_TEST_1);
  answers.readingTask1 = { 1: 'A', 2: 'C', 3: 'B', 4: 'C', 5: 'B' };
  answers.readingTask2 = { 1: 'G', 2: 'B', 3: 'H', 4: 'A', 5: 'I' };
  // Mix out of fragments (max 3 chars) and full words to verify smart tolerance
  answers.readingTask3 = {
    1: 'ch',
    2: 'Schöneres',
    3: 'er',
    4: 'mit',
    5: 'hal',
    6: 'der',
    7: 'tik',
    8: 'ses',
    9: 'ird',
    10: 'ht',
    11: 'der',
    12: 'zep',
    13: 'ung',
    14: 'die',
    15: 'am',
    16: 'lgt',
    17: 'ser',
    18: 're',
    19: 'ten',
    20: 'ngt',
  };
  answers.readingTask4 = {
    1: 'sich',
    2: 'Wenn',
    3: 'wird',
    4: 'für',
    5: 'die',
    6: 'auf',
    7: 'ihn',
    8: 'statt',
    9: 'unter',
    10: 'Ihren Besuch',
  };

  const result = gradeOesdB2Reading(OESD_B2_TEST_1, answers);
  assert.equal(result.task1.pointsEarned, 5);
  assert.equal(result.task2.pointsEarned, 5);
  assert.equal(result.task3.pointsEarned, 5);
  assert.equal(result.task4.pointsEarned, 5);
  assert.equal(result.totalPointsEarned, 20);
  assert.equal(result.percent, 100);
});

test('Test 1 Hörverstehen erreicht 20/20 Punkte mit den offiziellen Lösungen (S. 105)', () => {
  const answers = createEmptyTestAnswers(OESD_B2_TEST_1);
  answers.listeningTask1 = {
    1: 'R',
    2: 'R',
    3: 'R',
    4: 'F',
    5: 'F',
    6: 'F',
    7: 'R',
    8: 'F',
    9: 'R',
    10: 'F',
  };
  answers.listeningTask2 = {
    [makeListeningCellKey('adresse', 0)]: { text: '78' },
    [makeListeningCellKey('adresse', 1)]: { text: '14' },
    [makeListeningCellKey('adresse', 2)]: { text: '69' },
    [makeListeningCellKey('oeffnungszeiten', 0)]: { rangeStart: '7:00', rangeEnd: '21:00' },
    [makeListeningCellKey('oeffnungszeiten', 1)]: { rangeStart: '6', rangeEnd: '23' },
    [makeListeningCellKey('oeffnungszeiten', 2)]: { rangeStart: '8 Uhr', rangeEnd: '22 Uhr' },
    [makeListeningCellKey('tageskarte', 0)]: { text: '16 Euro' },
    [makeListeningCellKey('tageskarte', 1)]: { text: '10' },
    [makeListeningCellKey('tageskarte', 2)]: { text: '14' },
    [makeListeningCellKey('monatskarte', 0)]: { text: '60' },
    [makeListeningCellKey('monatskarte', 1)]: { text: '50' },
    [makeListeningCellKey('monatskarte', 2)]: { text: '55' },
    [makeListeningCellKey('zusatzangebote', 0)]: { checkboxes: ['Sauna', 'Whirlpool'] },
    [makeListeningCellKey('zusatzangebote', 1)]: { checkboxes: ['Sauna'] },
    [makeListeningCellKey('zusatzangebote', 2)]: { checkboxes: ['Sauna', 'Whirlpool', 'Massage'] },
    [makeListeningCellKey('trainer', 0)]: { radio: 'möglich' },
    [makeListeningCellKey('trainer', 1)]: { radio: 'nicht möglich' },
    [makeListeningCellKey('trainer', 2)]: { radio: 'möglich' },
    [makeListeningCellKey('training', 0)]: { checkboxes: ['Aerobic', 'Bauch-Bein-Po'] },
    [makeListeningCellKey('training', 1)]: { checkboxes: ['Aerobic', 'Yoga'] },
    [makeListeningCellKey('training', 2)]: { checkboxes: ['Aerobic', 'Bauch-Bein-Po', 'Yoga'] },
    [makeListeningCellKey('anreise', 0)]: { checkboxes: ['U-Bahn', 'Bus'] },
    [makeListeningCellKey('anreise', 1)]: { checkboxes: ['Straßenbahn'] },
    [makeListeningCellKey('anreise', 2)]: { checkboxes: ['U-Bahn', 'Straßenbahn'] },
    [makeListeningCellKey('radabstellplatz', 0)]: { radio: 'vorhanden' },
    [makeListeningCellKey('radabstellplatz', 1)]: { radio: 'nicht vorhanden' },
    [makeListeningCellKey('radabstellplatz', 2)]: { radio: 'vorhanden' },
  };

  const result = gradeOesdB2Listening(OESD_B2_TEST_1, answers);
  assert.equal(result.task1.pointsEarned, 10);
  assert.equal(result.task2.pointsEarned, 10);
  assert.equal(result.totalPointsEarned, 20);
  assert.equal(result.percent, 100);
});

test('Test 2 & Test 3 offizielle Lösungsnormierungen (Zeitformat, Alternativen, Datumsformat)', () => {
  const t2Answers = createEmptyTestAnswers(OESD_B2_TEST_2);
  t2Answers.readingTask1 = { 1: 'A', 2: 'C', 3: 'B', 4: 'A', 5: 'B' };
  t2Answers.readingTask2 = { 1: 'H', 2: 'J', 3: 'C', 4: 'D', 5: 'F' };
  t2Answers.listeningTask2[makeListeningCellKey('unterricht', 0)] = {
    rangeStart: '09:00',
    rangeEnd: '12:15',
  };
  const t2Read = gradeOesdB2Reading(OESD_B2_TEST_2, t2Answers);
  const t2Listen = gradeOesdB2Listening(OESD_B2_TEST_2, t2Answers);
  assert.equal(t2Read.task1.pointsEarned, 5);
  assert.equal(t2Read.task2.pointsEarned, 5);
  assert.equal(t2Listen.task2.itemResults[makeListeningCellKey('unterricht', 0)], true);

  const t3Answers = createEmptyTestAnswers(OESD_B2_TEST_3);
  t3Answers.readingTask4[6] = 'zählen';
  t3Answers.listeningTask2[makeListeningCellKey('termine', 1)] = {
    rangeStart: '25. Juli',
    rangeEnd: '3. August',
  };
  const t3Read = gradeOesdB2Reading(OESD_B2_TEST_3, t3Answers);
  const t3Listen = gradeOesdB2Listening(OESD_B2_TEST_3, t3Answers);
  assert.equal(t3Read.task4.itemResults['6'], true);
  assert.equal(t3Listen.task2.itemResults[makeListeningCellKey('termine', 1)], true);
});

test('Wortzähler für Schreiben zählt Wörter korrekt', () => {
  assert.equal(countGermanWords(''), 0);
  assert.equal(countGermanWords('Sehr geehrte Damen und Herren, ich schreibe Ihnen.'), 8);
});
