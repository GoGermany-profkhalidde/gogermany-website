import test from 'node:test';
import assert from 'node:assert/strict';
import {
  B1_LESEN_TEIL2_EXERCISES,
  B1_LESEN_TEIL2_TOTAL,
} from '../data/b1LesenTeil2Catalog';
import { TELC_PRINT_EXAM_CATALOG } from '../data/telcExamPrintCatalog';
import {
  countAnsweredB1LesenTeil2,
  evaluateB1LesenTeil2,
  isB1LesenTeil2Unlocked,
  pickRandomB1LesenTeil2,
  splitParagraphWithLesen2Evidence,
} from './b1LesenTeil2Logic';
import {
  buildTelcExamPrintDocument,
  filterTelcPrintExamSets,
} from './telcExamPrintLogic';
import type { B1LesenTeil2OptionKey } from '../types/b1LesenTeil2';

const OFFICIAL_PAGE_49_KEY: Record<
  number,
  [
    B1LesenTeil2OptionKey,
    B1LesenTeil2OptionKey,
    B1LesenTeil2OptionKey,
    B1LesenTeil2OptionKey,
    B1LesenTeil2OptionKey,
  ]
> = {
  1: ['B', 'B', 'C', 'C', 'C'], // 01 Petra
  2: ['B', 'B', 'C', 'C', 'C'], // 02 Alicia
  3: ['C', 'B', 'B', 'A', 'A'], // 03 Eva
  4: ['B', 'B', 'B', 'C', 'A'], // 04 Iris
  5: ['C', 'A', 'A', 'A', 'A'], // 05 Sophie
  6: ['B', 'B', 'B', 'C', 'C'], // 06 Nadja / Claudia
  7: ['C', 'A', 'A', 'B', 'A'], // 07 Nicole
  8: ['C', 'C', 'A', 'B', 'B'], // 08 Andreas
  9: ['B', 'B', 'B', 'A', 'C'], // 09 Corina
  10: ['B', 'B', 'B', 'A', 'C'], // 10 Annika
  11: ['A', 'A', 'A', 'C', 'B'], // 11 Caroline
  12: ['B', 'A', 'B', 'B', 'A'], // 12 Paul
  13: ['B', 'A', 'B', 'B', 'A'], // 13 Tamara / Jakob
  14: ['A', 'B', 'B', 'A', 'C'], // 14 Thomas / Anna
  15: ['A', 'C', 'B', 'C', 'A'], // 15 Jan
  16: ['A', 'C', 'B', 'C', 'B'], // 16 Viktor
  17: ['B', 'A', 'B', 'A', 'A'], // 17 Sonja
  18: ['C', 'C', 'C', 'A', 'C'], // 18 Alex und Cora
  19: ['C', 'C', 'B', 'A', 'C'], // 19 Rita
  20: ['A', 'C', 'C', 'C', 'A'], // 20 Miroslav
  21: ['C', 'A', 'C', 'A', 'C'], // 21 Moritz
  22: ['C', 'C', 'A', 'C', 'C'], // 22 Mara
  23: ['B', 'C', 'A', 'C', 'B'], // 23 Mara – Sonnenhalde
};

test('catalog contains all 23 B1 Lesen Teil 2 exercises numbered 1..23 with unique ids', () => {
  assert.equal(B1_LESEN_TEIL2_TOTAL, 23);
  assert.equal(B1_LESEN_TEIL2_EXERCISES.length, 23);
  const ids = new Set(B1_LESEN_TEIL2_EXERCISES.map((e) => e.id));
  assert.equal(ids.size, 23);
  B1_LESEN_TEIL2_EXERCISES.forEach((ex, idx) => {
    assert.equal(ex.exerciseNumber, idx + 1);
    assert.equal(ex.questions.length, 5);
    assert.deepEqual(
      ex.questions.map((q) => q.number),
      [6, 7, 8, 9, 10]
    );
    assert.ok(ex.paragraphs.length >= 3, `${ex.title} must have paragraphs`);
  });
});

test('all 23 exercises (115 questions) match the exact official Page 49 solution key', () => {
  for (const ex of B1_LESEN_TEIL2_EXERCISES) {
    const expected = OFFICIAL_PAGE_49_KEY[ex.exerciseNumber];
    assert.ok(expected, `Missing key for exercise ${ex.exerciseNumber}`);
    const actual = ex.questions.map((q) => q.solution);
    assert.deepEqual(
      actual,
      expected,
      `Solution mismatch for ${ex.title}: got ${actual.join(',')}, expected ${expected.join(',')}`
    );
  }
});

test('all 115 questions contain verbatim evidence quotes inside exercise paragraphs + DE/AR explanations', () => {
  for (const ex of B1_LESEN_TEIL2_EXERCISES) {
    for (const q of ex.questions) {
      assert.ok(q.evidenceQuote.trim().length > 10, `${ex.title} Q${q.number} quote too short`);
      assert.ok(q.explanationDe.trim().length > 10, `${ex.title} Q${q.number} missing DE`);
      assert.ok(q.explanationAr.trim().length > 10, `${ex.title} Q${q.number} missing AR`);

      const foundInParagraph = ex.paragraphs.some((p) =>
        p.includes(q.evidenceQuote)
      );
      assert.equal(
        foundInParagraph,
        true,
        `Verbatim evidenceQuote not found in any paragraph of ${ex.title} Q${q.number}: "${q.evidenceQuote}"`
      );
    }
  }
});

test('guest gating unlocks only Exercise 01 (Petra) for guests and locks 02-23', () => {
  assert.equal(isB1LesenTeil2Unlocked(1, false, false), true);
  assert.equal(B1_LESEN_TEIL2_EXERCISES[0].isFreeForGuests, true);
  for (let n = 2; n <= 23; n++) {
    assert.equal(isB1LesenTeil2Unlocked(n, false, false), false);
    assert.equal(B1_LESEN_TEIL2_EXERCISES[n - 1].isFreeForGuests, false);
    assert.equal(isB1LesenTeil2Unlocked(n, true, false), true);
    assert.equal(isB1LesenTeil2Unlocked(n, false, true), true);
  }
});

test('evaluateB1LesenTeil2 computes 5 pts per correct answer and 60% pass threshold', () => {
  const petra = B1_LESEN_TEIL2_EXERCISES[0];

  const full = evaluateB1LesenTeil2(petra, {
    6: 'B',
    7: 'B',
    8: 'C',
    9: 'C',
    10: 'C',
  });
  assert.equal(full.correctCount, 5);
  assert.equal(full.points, 25);
  assert.equal(full.maxPoints, 25);
  assert.equal(full.percent, 100);
  assert.equal(full.passed, true);

  const partial = evaluateB1LesenTeil2(petra, {
    6: 'B',
    7: 'B',
    8: 'C',
    9: 'A',
    10: 'A',
  });
  assert.equal(partial.correctCount, 3);
  assert.equal(partial.points, 15);
  assert.equal(partial.percent, 60);
  assert.equal(partial.passed, true);

  const fail = evaluateB1LesenTeil2(petra, {
    6: 'B',
    7: 'B',
    8: 'A',
    9: 'A',
    10: 'A',
  });
  assert.equal(fail.correctCount, 2);
  assert.equal(fail.points, 10);
  assert.equal(fail.percent, 40);
  assert.equal(fail.passed, false);

  assert.equal(countAnsweredB1LesenTeil2({ 6: 'B', 9: 'C' }), 2);
});

test('splitParagraphWithLesen2Evidence highlights multiple quotes in order', () => {
  const p = 'Anfang. Erster Beleg hier. Mitte. Zweiter Beleg dort. Ende.';
  const segs = splitParagraphWithLesen2Evidence(p, [
    { number: 9, quote: 'Zweiter Beleg dort.' },
    { number: 6, quote: 'Erster Beleg hier.' },
  ]);
  const matched = segs
    .filter((s) => s.matchedQuestionNumber !== null)
    .map((s) => ({ n: s.matchedQuestionNumber, text: s.text }));
  assert.deepEqual(matched, [
    { n: 6, text: 'Erster Beleg hier.' },
    { n: 9, text: 'Zweiter Beleg dort.' },
  ]);
});

test('pickRandomB1LesenTeil2 picks from all 23 sets and avoids repeating active set', () => {
  const first = B1_LESEN_TEIL2_EXERCISES[0];
  const picked = pickRandomB1LesenTeil2(
    B1_LESEN_TEIL2_EXERCISES,
    first.id,
    () => 0
  );
  assert.ok(picked);
  assert.notEqual(picked.id, first.id);
  assert.equal(picked.exerciseNumber, 2);
});

test('all 23 B1 Lesen Teil 2 exercises are registered in Dozenten-Studio Print Center', () => {
  const b1L2PrintSets = filterTelcPrintExamSets(
    TELC_PRINT_EXAM_CATALOG,
    'B1',
    'b1-lesen-teil-2',
    ''
  );
  assert.equal(b1L2PrintSets.length, 23);
  assert.equal(b1L2PrintSets[0].code, 'B1-L2-01');
  assert.equal(b1L2PrintSets[22].code, 'B1-L2-23');

  const studentDoc = buildTelcExamPrintDocument(
    b1L2PrintSets[0],
    ['lesen-2'],
    'student',
    false
  );
  const teacherDoc = buildTelcExamPrintDocument(
    b1L2PrintSets[0],
    ['lesen-2'],
    'teacher',
    false
  );
  assert.equal(studentDoc.isTeacherSheet, false);
  assert.equal(teacherDoc.isTeacherSheet, true);
  assert.equal(studentDoc.modules.length, 1);
  assert.equal(teacherDoc.modules.length, 1);
});
