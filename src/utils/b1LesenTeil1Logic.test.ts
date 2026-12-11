import assert from 'node:assert/strict';
import test from 'node:test';
import {
  B1_LESEN_TEIL1_EXERCISES,
  B1_LESEN_TEIL1_TOTAL,
} from '../data/b1LesenTeil1Catalog';
import { TELC_PRINT_EXAM_CATALOG } from '../data/telcExamPrintCatalog';
import {
  B1_LESEN_TEIL1_HEADING_KEYS,
  type B1LesenTeil1HeadingKey,
} from '../types/b1LesenTeil1';
import {
  countAssignedB1LesenTeil1,
  evaluateB1LesenTeil1,
  isB1LesenTeil1Unlocked,
  pickRandomB1LesenTeil1,
  splitTextWithEvidence,
} from './b1LesenTeil1Logic';
import {
  buildTelcExamPrintDocument,
  filterTelcPrintExamSets,
  getAvailableModulesForSet,
} from './telcExamPrintLogic';

const OFFICIAL_PAGE_54_KEY: Record<
  number,
  [
    B1LesenTeil1HeadingKey,
    B1LesenTeil1HeadingKey,
    B1LesenTeil1HeadingKey,
    B1LesenTeil1HeadingKey,
    B1LesenTeil1HeadingKey,
  ]
> = {
  1: ['D', 'A', 'B', 'J', 'F'],
  2: ['A', 'C', 'G', 'F', 'I'],
  3: ['B', 'D', 'C', 'A', 'E'],
  4: ['B', 'D', 'C', 'A', 'G'],
  5: ['I', 'D', 'A', 'B', 'E'],
  6: ['I', 'D', 'A', 'B', 'E'],
  7: ['B', 'C', 'J', 'A', 'G'],
  8: ['B', 'C', 'J', 'A', 'G'],
  9: ['H', 'D', 'F', 'A', 'I'],
  10: ['H', 'D', 'F', 'A', 'I'],
  11: ['B', 'F', 'H', 'E', 'I'],
  12: ['D', 'G', 'J', 'H', 'A'],
  13: ['I', 'A', 'H', 'E', 'B'],
  14: ['J', 'B', 'F', 'A', 'G'],
  15: ['J', 'I', 'G', 'C', 'D'],
  16: ['H', 'B', 'G', 'E', 'F'],
  17: ['J', 'E', 'F', 'D', 'G'],
  18: ['I', 'A', 'J', 'D', 'C'],
  19: ['J', 'C', 'B', 'I', 'E'],
  20: ['F', 'I', 'E', 'H', 'C'],
  21: ['B', 'F', 'A', 'J', 'H'],
  22: ['I', 'B', 'H', 'F', 'C'],
  23: ['E', 'D', 'B', 'A', 'J'],
  24: ['B', 'E', 'J', 'F', 'H'],
};

test('all 24 B1 Lesen Teil 1 exercises match exact page 54 answer key and contain verbatim evidence quotes', () => {
  assert.equal(B1_LESEN_TEIL1_TOTAL, 24);
  assert.equal(B1_LESEN_TEIL1_EXERCISES.length, 24);

  const seenIds = new Set<string>();

  for (let i = 0; i < 24; i++) {
    const ex = B1_LESEN_TEIL1_EXERCISES[i];
    const num = i + 1;
    assert.equal(ex.exerciseNumber, num);
    assert.equal(ex.code, `B1-L1-${String(num).padStart(2, '0')}`);
    assert.ok(!seenIds.has(ex.id), `Duplicate ID ${ex.id}`);
    seenIds.add(ex.id);

    // 10 headings A-J
    assert.equal(ex.headings.length, 10, `${ex.title} must have 10 headings`);
    assert.deepEqual(
      ex.headings.map((h) => h.key),
      [...B1_LESEN_TEIL1_HEADING_KEYS]
    );
    for (const h of ex.headings) {
      assert.ok(h.text.trim().length >= 5, `${ex.title} heading ${h.key} empty`);
    }

    // 5 texts matching exact Page 54 solutions
    assert.equal(ex.texts.length, 5);
    const actualSolutions = ex.texts.map((t) => t.solution);
    assert.deepEqual(
      actualSolutions,
      OFFICIAL_PAGE_54_KEY[num],
      `Solution key mismatch on exercise ${num} (${ex.title})`
    );
    assert.equal(
      new Set(actualSolutions).size,
      5,
      `${ex.title} solutions must be 5 distinct headings`
    );

    // Verbatim evidenceQuote + non-empty DE/AR explanations
    for (const t of ex.texts) {
      assert.ok(
        t.text.length >= 100,
        `${ex.title} Text ${t.number} looks too short`
      );
      const split = splitTextWithEvidence(t.text, t.evidenceQuote);
      assert.equal(
        split.found,
        true,
        `${ex.title} Text ${t.number} evidenceQuote not found verbatim: "${t.evidenceQuote}"`
      );
      assert.ok(t.explanationDe.trim().length >= 15);
      assert.ok(t.explanationAr.trim().length >= 15);
    }
  }
});

test('guest gating allows 01 Eva free and locks 02-24; scoring and random picker work across all 24 sets', () => {
  assert.equal(isB1LesenTeil1Unlocked(1, false, false), true);
  for (let n = 2; n <= 24; n++) {
    assert.equal(isB1LesenTeil1Unlocked(n, false, false), false);
    assert.equal(isB1LesenTeil1Unlocked(n, true, false), true);
    assert.equal(isB1LesenTeil1Unlocked(n, false, true), true);
  }

  const eva = B1_LESEN_TEIL1_EXERCISES[0];
  const perfect = evaluateB1LesenTeil1(eva, {
    1: 'D',
    2: 'A',
    3: 'B',
    4: 'J',
    5: 'F',
  });
  assert.equal(perfect.correctCount, 5);
  assert.equal(perfect.points, 25);
  assert.equal(perfect.percent, 100);
  assert.equal(perfect.passed, true);
  assert.equal(countAssignedB1LesenTeil1({ 1: 'D', 2: 'A' }), 2);

  const borderlinePass = evaluateB1LesenTeil1(eva, {
    1: 'D',
    2: 'A',
    3: 'B',
    4: 'C',
    5: 'E',
  });
  assert.equal(borderlinePass.correctCount, 3);
  assert.equal(borderlinePass.points, 15);
  assert.equal(borderlinePass.passed, true);

  const fail = evaluateB1LesenTeil1(eva, {
    1: 'D',
    2: 'A',
    3: 'C',
    4: 'E',
    5: 'G',
  });
  assert.equal(fail.correctCount, 2);
  assert.equal(fail.points, 10);
  assert.equal(fail.passed, false);

  const pickFirst = pickRandomB1LesenTeil1(
    B1_LESEN_TEIL1_EXERCISES,
    null,
    () => 0
  );
  const pickLast = pickRandomB1LesenTeil1(
    B1_LESEN_TEIL1_EXERCISES,
    null,
    () => 0.999
  );
  assert.equal(pickFirst?.exerciseNumber, 1);
  assert.equal(pickLast?.exerciseNumber, 24);

  const pickExcl = pickRandomB1LesenTeil1(
    B1_LESEN_TEIL1_EXERCISES,
    eva.id,
    () => 0
  );
  assert.notEqual(pickExcl?.id, eva.id);
});

test('all 24 B1 Lesen Teil 1 sets are integrated in Dozenten-Studio Print Center with Student & Teacher sheets', () => {
  const printable = filterTelcPrintExamSets(
    TELC_PRINT_EXAM_CATALOG,
    'B1',
    'b1-lesen-teil-1',
    ''
  );
  assert.equal(printable.length, 24);
  assert.equal(printable[0].code, 'B1-L1-01');
  assert.equal(printable[23].code, 'B1-L1-24');

  for (let i = 0; i < 24; i++) {
    const set = printable[i];
    const mods = getAvailableModulesForSet(set);
    assert.deepEqual(mods, ['lesen-1']);

    const studentDoc = buildTelcExamPrintDocument(set, mods, 'student', false);
    assert.equal(studentDoc.isTeacherSheet, false);
    assert.equal(studentDoc.oralRubric, null);
    assert.equal(studentDoc.modules.length, 1);

    const teacherDoc = buildTelcExamPrintDocument(set, mods, 'teacher', false);
    assert.equal(teacherDoc.isTeacherSheet, true);
    assert.equal(teacherDoc.modules.length, 1);
    const mod = teacherDoc.modules[0];
    assert.equal(mod.kind, 'lesen');
    assert.deepEqual(
      mod.questions.map((q) => q.correctKey),
      OFFICIAL_PAGE_54_KEY[i + 1]
    );
  }
});
