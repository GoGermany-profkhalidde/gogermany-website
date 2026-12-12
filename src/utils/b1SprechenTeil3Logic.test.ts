import test from 'node:test';
import assert from 'node:assert/strict';
import {
  B1_SPRECHEN_TEIL3_TASKS,
  B1_SPRECHEN_TEIL3_TOTAL,
} from '../data/b1SprechenTeil3Catalog';
import { TELC_PRINT_EXAM_CATALOG } from '../data/telcExamPrintCatalog';
import {
  B1_SPRECHEN_TEIL3_CATEGORIES,
  filterB1SprechenTeil3Tasks,
  getB1SprechenTeil3CategoryCounts,
  isB1SprechenTeil3Unlocked,
  pickRandomB1SprechenTeil3Task,
} from './b1SprechenTeil3Logic';
import {
  buildTelcExamPrintDocument,
  filterTelcPrintExamSets,
} from './telcExamPrintLogic';
import type { B1SprechenTeil3CategoryId } from '../types/b1SprechenTeil3';

const EXPECTED_CATEGORY_COUNTS: Record<B1SprechenTeil3CategoryId, number> = {
  'feste-treffen': 7,
  'veranstaltungen-firma': 4,
  'gemeinsame-abende': 4,
  'tagesausflug-planen': 6,
  'reisen-uebernachtungen': 4,
  schiffsreise: 2,
  'kurs-auswaehlen': 5,
  'kochen-essen': 4,
  'deutsch-lernen': 2,
  'kinder-betreuen': 3,
  'im-alltag-helfen': 3,
  'bauen-renovieren': 3,
  'hilfsaktion-planen': 2,
  einzelthemen: 6,
};

const EXPECTED_TRAINING_TASK_NUMBERS = [5, 6, 15, 21, 25, 32, 44, 47, 54, 55];

test('catalog contains all 55 B1 Sprechen Teil 3 tasks numbered 1..55 matching PDF pages 7..61', () => {
  assert.equal(B1_SPRECHEN_TEIL3_TOTAL, 55);
  assert.equal(B1_SPRECHEN_TEIL3_TASKS.length, 55);

  const ids = new Set(B1_SPRECHEN_TEIL3_TASKS.map((t) => t.id));
  assert.equal(ids.size, 55);

  B1_SPRECHEN_TEIL3_TASKS.forEach((task, idx) => {
    const num = idx + 1;
    assert.equal(task.taskNumber, num);
    assert.equal(task.pdfPage, idx + 7, `Task ${num} pdfPage mismatch`);
    assert.equal(task.code, `B1-S3-${String(num).padStart(2, '0')}`);
    assert.ok(task.title.trim().length > 3, `Task ${num} missing title`);
    assert.ok(
      task.aufgabeDe.trim().length > 30,
      `Task ${num} (${task.title}) missing aufgabeDe`
    );
    assert.ok(
      /[\u0600-\u06FF]/.test(task.summaryAr),
      `Task ${num} (${task.title}) missing Arabic summaryAr`
    );
    assert.ok(
      task.planungspunkte.length >= 3,
      `Task ${num} (${task.title}) must have at least 3 Planungspunkte`
    );
    assert.equal(task.vorschlaege.length, 3, `Task ${num} must have 3 Vorschläge`);
    assert.equal(task.zustimmen.length, 3, `Task ${num} must have 3 Zustimmen`);
    assert.equal(task.widersprechen.length, 3, `Task ${num} must have 3 Widersprechen`);
    assert.equal(task.einigung.length, 3, `Task ${num} must have 3 Einigung`);

    for (const group of [
      task.vorschlaege,
      task.zustimmen,
      task.widersprechen,
      task.einigung,
    ]) {
      for (const item of group) {
        assert.ok(item.de.trim().length > 10, `Task ${num} missing DE sentence`);
        assert.ok(
          /[\u0600-\u06FF]/.test(item.ar),
          `Task ${num} missing Arabic sentence: "${item.ar}"`
        );
      }
    }
  });
});

test('category distribution matches all 14 PDF groups summing to 55 tasks', () => {
  assert.equal(B1_SPRECHEN_TEIL3_CATEGORIES.length, 14);
  const counts = getB1SprechenTeil3CategoryCounts(B1_SPRECHEN_TEIL3_TASKS);
  assert.deepEqual(counts, EXPECTED_CATEGORY_COUNTS);
  const total = Object.values(counts).reduce((sum, n) => sum + n, 0);
  assert.equal(total, 55);
});

test('exactly the 10 Training tasks carry the isTraining badge', () => {
  const trainingNumbers = B1_SPRECHEN_TEIL3_TASKS.filter((t) => t.isTraining).map(
    (t) => t.taskNumber
  );
  assert.deepEqual(trainingNumbers, EXPECTED_TRAINING_TASK_NUMBERS);
});

test('guest gating unlocks only Task 01 (Nachbarin bei großem Familientreffen helfen) and locks 02..55', () => {
  assert.equal(isB1SprechenTeil3Unlocked(1, false, false), true);
  assert.equal(B1_SPRECHEN_TEIL3_TASKS[0].isFreeForGuests, true);
  assert.match(B1_SPRECHEN_TEIL3_TASKS[0].title, /Nachbarin/i);

  for (let n = 2; n <= 55; n++) {
    assert.equal(isB1SprechenTeil3Unlocked(n, false, false), false);
    assert.equal(B1_SPRECHEN_TEIL3_TASKS[n - 1].isFreeForGuests, false);
    assert.equal(isB1SprechenTeil3Unlocked(n, true, false), true);
    assert.equal(isB1SprechenTeil3Unlocked(n, false, true), true);
  }
});

test('category filter, search query (DE, AR, Training), and random picker work reliably across all 55 tasks', () => {
  assert.equal(
    filterB1SprechenTeil3Tasks(
      B1_SPRECHEN_TEIL3_TASKS,
      'veranstaltungen-firma',
      ''
    ).length,
    4
  );
  assert.equal(
    filterB1SprechenTeil3Tasks(B1_SPRECHEN_TEIL3_TASKS, 'einzelthemen', '').length,
    6
  );

  const baumhaus = filterB1SprechenTeil3Tasks(
    B1_SPRECHEN_TEIL3_TASKS,
    'ALL',
    'Baumhaus'
  );
  assert.equal(baumhaus.length, 1);
  assert.equal(baumhaus[0].taskNumber, 47);
  assert.equal(baumhaus[0].isTraining, true);

  const trainingSearch = filterB1SprechenTeil3Tasks(
    B1_SPRECHEN_TEIL3_TASKS,
    'ALL',
    'Training'
  );
  assert.equal(trainingSearch.length, 10);

  const first = B1_SPRECHEN_TEIL3_TASKS[0];
  const picked = pickRandomB1SprechenTeil3Task(
    B1_SPRECHEN_TEIL3_TASKS,
    first.id,
    () => 0
  );
  assert.ok(picked);
  assert.notEqual(picked.id, first.id);
  assert.equal(picked.taskNumber, 2);
});

test('all 55 B1 Sprechen Teil 3 tasks are linked in Dozenten-Studio Print Center with Student & Teacher oral rubric sheets', () => {
  const b1S3PrintSets = filterTelcPrintExamSets(
    TELC_PRINT_EXAM_CATALOG,
    'B1',
    'b1-sprechen-teil-3',
    ''
  );
  assert.equal(b1S3PrintSets.length, 55);
  assert.equal(b1S3PrintSets[0].code, 'B1-S3-01');
  assert.equal(b1S3PrintSets[54].code, 'B1-S3-55');

  const studentDoc = buildTelcExamPrintDocument(
    b1S3PrintSets[0],
    ['muendlich-3'],
    'student',
    false
  );
  const teacherDoc = buildTelcExamPrintDocument(
    b1S3PrintSets[0],
    ['muendlich-3'],
    'teacher',
    false
  );

  assert.equal(studentDoc.isTeacherSheet, false);
  assert.equal(teacherDoc.isTeacherSheet, true);
  assert.equal(studentDoc.modules.length, 1);
  assert.equal(teacherDoc.modules.length, 1);
  assert.equal(studentDoc.oralRubric, null);
  assert.ok(
    teacherDoc.oralRubric !== null,
    'Teacher sheet must include official B1 Mündlich evaluation rubric'
  );
  assert.equal(teacherDoc.oralRubric?.level, 'B1');

  const mod = studentDoc.modules[0];
  assert.equal(mod.kind, 'muendlich');
  if (mod.kind === 'muendlich') {
    assert.ok((mod.guidingQuestions?.length ?? 0) >= 3);
    assert.equal(mod.proArguments?.length, 3);
    assert.equal(mod.contraArguments?.length, 3);
    assert.equal(mod.solutionIdeas?.length, 3);
    assert.equal(mod.redemittel.length, 6);
  }
});
