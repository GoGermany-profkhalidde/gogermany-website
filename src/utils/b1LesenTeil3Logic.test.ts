import test from 'node:test';
import assert from 'node:assert/strict';
import {
  B1_LESEN_TEIL3_EXERCISES,
  B1_LESEN_TEIL3_TOTAL,
} from '../data/b1LesenTeil3Catalog';
import { TELC_PRINT_EXAM_CATALOG } from '../data/telcExamPrintCatalog';
import {
  B1_LESEN_TEIL3_AD_NUMBERS,
  B1_LESEN_TEIL3_SITUATION_NUMBERS,
  countAnsweredB1LesenTeil3,
  evaluateB1LesenTeil3,
  filterB1LesenTeil3Ads,
  formatB1Lesen3Points,
  getAdEvaluationHighlights,
  isB1LesenTeil3Unlocked,
  pickRandomB1LesenTeil3,
} from './b1LesenTeil3Logic';
import {
  buildTelcExamPrintDocument,
  filterTelcPrintExamSets,
} from './telcExamPrintLogic';
import type { B1LesenTeil3AnswerKey } from '../types/b1LesenTeil3';

const OFFICIAL_PAGE_45_KEY: Record<number, B1LesenTeil3AnswerKey[]> = {
  1: ['6', '5', '9', '1', 'X', '4', 'X', '3', '8', '11'], // 01 Petra
  2: ['4', '6', '7', 'X', '2', '8', '11', 'X', '12', '1'], // 02 Eva 1
  3: ['2', '4', 'X', '3', '6', '8', '7', 'X', '12', '9'], // 03 Iris
  4: ['X', '8', '7', '12', 'X', '11', '1', '3', '10', '2'], // 04 Sophie
  5: ['4', '8', '9', '5', '1', 'X', '12', 'X', '6', '7'], // 05 Nadja & Claudia
  6: ['3', 'X', '12', '8', '2', '5', '9', 'X', '6', '7'], // 06 Andreas 1
  7: ['6', '11', '2', '9', '5', '12', 'X', 'X', '4', '10'], // 07 Andreas 2 · MOD
  8: ['5', '6', '2', '11', '3', 'X', '8', 'X', 'X', '12'], // 08 Carolina
  9: ['3', 'X', '1', '12', '10', '7', 'X', '4', '11', '6'], // 09 Tamara / Jakob
  10: ['4', '5', '3', '11', 'X', '6', '1', 'X', '10', '8'], // 10 Nicole
  11: ['4', '7', '6', '1', '9', '11', 'X', '10', '12', '2'], // 11 Thomas / Anna
  12: ['X', '5', '3', '9', '8', '6', '4', '2', '10', 'X'], // 12 Mara
  13: ['8', '3', '7', '12', '4', 'X', '1', '5', '2', '11'], // 13 Miroslav 2 · MOD
  14: ['8', '7', '4', 'X', '10', '1', '9', 'X', '6', '3'], // 14 Alex und Cora
  15: ['8', '9', '10', 'X', '11', '2', '4', 'X', '5', '12'], // 15 Rita
  16: ['5', '1', '2', '11', '3', '10', '4', 'X', 'X', '12'], // 16 Caroline
  17: ['2', '11', '10', '12', '1', '7', 'X', '9', '3', '8'], // 17 Vera
  18: ['11', '9', '7', 'X', '3', 'X', '6', '12', '5', '10'], // 18 Paul
  19: ['X', '5', '3', '9', '8', '6', '4', '2', '10', 'X'], // 19 Miroslav
  20: ['8', 'X', 'X', '2', '9', '12', 'X', '1', '11', '7'], // 20 Sonja
  21: ['12', '4', '11', '3', '5', 'X', '8', '7', '2', 'X'], // 21 Viktor
};

test('catalog contains all 21 B1 Lesen Teil 3 exercises numbered 1..21 with 12 ads & 10 situations', () => {
  assert.equal(B1_LESEN_TEIL3_TOTAL, 21);
  assert.equal(B1_LESEN_TEIL3_EXERCISES.length, 21);
  const ids = new Set(B1_LESEN_TEIL3_EXERCISES.map((e) => e.id));
  assert.equal(ids.size, 21);

  B1_LESEN_TEIL3_EXERCISES.forEach((ex, idx) => {
    assert.equal(ex.exerciseNumber, idx + 1);
    assert.equal(ex.ads.length, 12, `${ex.title} must have 12 ads`);
    assert.deepEqual(
      ex.ads.map((a) => a.number),
      [...B1_LESEN_TEIL3_AD_NUMBERS],
      `${ex.title} ads must be numbered 1..12`
    );
    assert.equal(ex.situations.length, 10, `${ex.title} must have 10 situations`);
    assert.deepEqual(
      ex.situations.map((s) => s.number),
      [...B1_LESEN_TEIL3_SITUATION_NUMBERS],
      `${ex.title} situations must be numbered 11..20`
    );
    for (const ad of ex.ads) {
      assert.ok(ad.title.trim().length > 2, `${ex.title} Anzeige ${ad.number} missing title`);
      assert.ok(ad.body.trim().length > 10, `${ex.title} Anzeige ${ad.number} missing body`);
    }
    for (const sit of ex.situations) {
      assert.ok(sit.text.trim().length > 10, `${ex.title} Sit ${sit.number} missing text`);
      assert.ok(sit.explanationDe.trim().length > 10, `${ex.title} Sit ${sit.number} missing DE explanation`);
      assert.ok(sit.explanationAr.trim().length > 8, `${ex.title} Sit ${sit.number} missing AR explanation`);
    }
  });
});

test('all 21 exercises (210 items) match the exact official Page 45 solution key', () => {
  for (const ex of B1_LESEN_TEIL3_EXERCISES) {
    const expected = OFFICIAL_PAGE_45_KEY[ex.exerciseNumber];
    assert.ok(expected, `Missing key for exercise ${ex.exerciseNumber}`);
    const actual = ex.situations.map((s) => s.solution);
    assert.deepEqual(
      actual,
      expected,
      `Solution mismatch for ${ex.title}: got ${actual.join(',')}, expected ${expected.join(',')}`
    );
  }
});

test('guest gating unlocks only Exercise 01 (Petra) for guests and locks 02..21', () => {
  assert.equal(isB1LesenTeil3Unlocked(1, false, false), true);
  assert.equal(B1_LESEN_TEIL3_EXERCISES[0].isFreeForGuests, true);
  for (let n = 2; n <= 21; n++) {
    assert.equal(isB1LesenTeil3Unlocked(n, false, false), false);
    assert.equal(B1_LESEN_TEIL3_EXERCISES[n - 1].isFreeForGuests, false);
    assert.equal(isB1LesenTeil3Unlocked(n, true, false), true);
    assert.equal(isB1LesenTeil3Unlocked(n, false, true), true);
  }
});

test('evaluateB1LesenTeil3 computes 2.5 pts per item, max 25, and 60% pass threshold', () => {
  const petra = B1_LESEN_TEIL3_EXERCISES[0];

  const full = evaluateB1LesenTeil3(petra, {
    11: '6',
    12: '5',
    13: '9',
    14: '1',
    15: 'X',
    16: '4',
    17: 'X',
    18: '3',
    19: '8',
    20: '11',
  });
  assert.equal(full.correctCount, 10);
  assert.equal(full.points, 25);
  assert.equal(full.maxPoints, 25);
  assert.equal(full.percent, 100);
  assert.equal(full.passed, true);

  const passBorder = evaluateB1LesenTeil3(petra, {
    11: '6',
    12: '5',
    13: '9',
    14: '1',
    15: 'X',
    16: '4',
    17: '2', // wrong
    18: '2', // wrong
    19: '2', // wrong
    20: '2', // wrong
  });
  assert.equal(passBorder.correctCount, 6);
  assert.equal(passBorder.points, 15);
  assert.equal(passBorder.percent, 60);
  assert.equal(passBorder.passed, true);

  const fail = evaluateB1LesenTeil3(petra, {
    11: '6',
    12: '5',
    13: '9',
    14: '1',
    15: 'X',
    16: '2',
    17: '2',
    18: '2',
    19: '2',
    20: '2',
  });
  assert.equal(fail.correctCount, 5);
  assert.equal(fail.points, 12.5);
  assert.equal(fail.percent, 50);
  assert.equal(fail.passed, false);
  assert.equal(formatB1Lesen3Points(fail.points), '12,5');
  assert.equal(formatB1Lesen3Points(full.points), '25');

  assert.equal(countAnsweredB1LesenTeil3({ 11: '6', 15: 'X', 20: '11' }), 3);
});

test('getAdEvaluationHighlights marks correct, missed, and wrongly chosen ads accurately', () => {
  const petra = B1_LESEN_TEIL3_EXERCISES[0];
  const result = evaluateB1LesenTeil3(petra, {
    11: '6', // correct -> ad 6 green
    12: '12', // wrong (correct is 5) -> ad 12 red, ad 5 missed
    15: '7', // wrong (correct is X) -> ad 7 red
  });
  const highlights = getAdEvaluationHighlights(result);

  assert.deepEqual(highlights['6'].correctSituations, [11]);
  assert.deepEqual(highlights['5'].missedSituations, [12]);
  assert.deepEqual(highlights['12'].wronglyChosenBy, [12]);
  assert.deepEqual(highlights['7'].wronglyChosenBy, [15]);
});

test('filterB1LesenTeil3Ads and pickRandomB1LesenTeil3 behave reliably', () => {
  const petra = B1_LESEN_TEIL3_EXERCISES[0];
  const filtered = filterB1LesenTeil3Ads(petra.ads, 'Augarten');
  assert.equal(filtered.length, 1);
  assert.equal(filtered[0].number, '8');

  assert.equal(filterB1LesenTeil3Ads(petra.ads, '').length, 12);

  const picked = pickRandomB1LesenTeil3(
    B1_LESEN_TEIL3_EXERCISES,
    petra.id,
    () => 0
  );
  assert.ok(picked);
  assert.notEqual(picked.id, petra.id);
  assert.equal(picked.exerciseNumber, 2);
});

test('all 21 B1 Lesen Teil 3 exercises are linked in Dozenten-Studio Print Center', () => {
  const b1L3PrintSets = filterTelcPrintExamSets(
    TELC_PRINT_EXAM_CATALOG,
    'B1',
    'b1-lesen-teil-3',
    ''
  );
  assert.equal(b1L3PrintSets.length, 21);
  assert.equal(b1L3PrintSets[0].code, 'B1-L3-01');
  assert.equal(b1L3PrintSets[20].code, 'B1-L3-21');

  const studentDoc = buildTelcExamPrintDocument(
    b1L3PrintSets[0],
    ['lesen-3'],
    'student',
    false
  );
  const teacherDoc = buildTelcExamPrintDocument(
    b1L3PrintSets[0],
    ['lesen-3'],
    'teacher',
    false
  );
  assert.equal(studentDoc.isTeacherSheet, false);
  assert.equal(teacherDoc.isTeacherSheet, true);
  assert.equal(studentDoc.modules.length, 1);
  assert.equal(teacherDoc.modules.length, 1);
  const studentMod = studentDoc.modules[0];
  const teacherMod = teacherDoc.modules[0];
  assert.equal(studentMod.kind, 'lesen');
  assert.equal(teacherMod.kind, 'lesen');
  if (studentMod.kind === 'lesen') {
    assert.equal(studentMod.referenceList?.length, 12);
    assert.equal(studentMod.questions.length, 10);
  }
  if (teacherMod.kind === 'lesen') {
    assert.deepEqual(
      teacherMod.questions.map((q) => q.correctKey),
      OFFICIAL_PAGE_45_KEY[1]
    );
  }
});
