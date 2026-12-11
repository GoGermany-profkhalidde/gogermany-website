import assert from 'node:assert/strict';
import test from 'node:test';
import {
  getTelcPrintSetsByLevel,
  TELC_PRINT_EXAM_CATALOG,
} from '../data/telcExamPrintCatalog';
import {
  applyQuickSelectionPreset,
  buildTelcExamPrintDocument,
  buildTelcOralRubricModel,
  estimateTelcPrintPages,
  filterTelcPrintExamSets,
  getAvailableModulesForSet,
  hasAnyOralModuleSelected,
  isModuleAllowedForLevel,
  pickRandomTelcExamSet,
  sanitizeModuleSelection,
} from './telcExamPrintLogic';

test('catalog includes A1, A2, B1, and full B2 collections (Spezial 1, Spezial 2 71 topics, 54 B2 Mündlich, Modellprüfungen)', () => {
  const a1 = getTelcPrintSetsByLevel('A1');
  const a2 = getTelcPrintSetsByLevel('A2');
  const b1 = getTelcPrintSetsByLevel('B1');
  const b2 = getTelcPrintSetsByLevel('B2');

  assert.ok(a1.length >= 4, `Expected >=4 A1 sets, got ${a1.length}`);
  assert.ok(a2.length >= 4, `Expected >=4 A2 sets, got ${a2.length}`);
  assert.ok(b1.length >= 10, `Expected >=10 B1 sets, got ${b1.length}`);

  const b2Spezial1 = b2.filter((s) => s.sourceGroup === 'b2-spezial-1');
  const b2Spezial2 = b2.filter((s) => s.sourceGroup === 'b2-spezial-2');
  const b2Muendlich54 = b2.filter((s) => s.sourceGroup === 'b2-muendlich-54');
  const b2Models = b2.filter((s) => s.sourceGroup === 'modellpruefung');

  assert.ok(b2Spezial1.length >= 20, `Expected >=20 B2 Spezial 1 sets, got ${b2Spezial1.length}`);
  assert.equal(b2Spezial2.length, 71, 'All 71 B2 telc Spezial 2 topics must be present');
  assert.equal(b2Muendlich54.length, 54, 'All 54 B2 Mündlich topics must be present');
  assert.ok(b2Models.length >= 4, `Expected >=4 B2 model exams, got ${b2Models.length}`);
});

test('A1 excludes Sprachbausteine 1 & 2 while A2–B2 support them', () => {
  assert.equal(isModuleAllowedForLevel('sprachbausteine-1', 'A1'), false);
  assert.equal(isModuleAllowedForLevel('sprachbausteine-2', 'A1'), false);
  assert.equal(isModuleAllowedForLevel('sprachbausteine-1', 'A2'), true);
  assert.equal(isModuleAllowedForLevel('sprachbausteine-2', 'B1'), true);
  assert.equal(isModuleAllowedForLevel('sprachbausteine-1', 'B2'), true);

  const a1First = getTelcPrintSetsByLevel('A1')[0];
  const a1Modules = getAvailableModulesForSet(a1First);
  assert.deepEqual(a1Modules, [
    'lesen-1',
    'lesen-2',
    'lesen-3',
    'muendlich-1',
    'muendlich-2',
    'muendlich-3',
  ]);

  // Even if caller passes SB modules for an A1 exam, sanitizeModuleSelection strips them
  const sanitized = sanitizeModuleSelection(
    ['lesen-1', 'sprachbausteine-1', 'sprachbausteine-2', 'muendlich-1'],
    a1First
  );
  assert.deepEqual(sanitized, ['lesen-1', 'muendlich-1']);
});

test('quick-selection presets, search filtering, and random picker work deterministically', () => {
  const b2Spezial2First = filterTelcPrintExamSets(
    TELC_PRINT_EXAM_CATALOG,
    'B2',
    'b2-spezial-2',
    'Batata'
  )[0];
  assert.ok(b2Spezial2First, 'Should find B2 telc Spezial 2 topic 01 Batata');

  const all = applyQuickSelectionPreset('all', b2Spezial2First);
  const written = applyQuickSelectionPreset('written', b2Spezial2First);
  const oral = applyQuickSelectionPreset('oral', b2Spezial2First);
  const clear = applyQuickSelectionPreset('clear', b2Spezial2First);

  assert.equal(all.length, 8);
  assert.deepEqual(written, [
    'lesen-1',
    'lesen-2',
    'lesen-3',
    'sprachbausteine-1',
    'sprachbausteine-2',
  ]);
  assert.deepEqual(oral, ['muendlich-1', 'muendlich-2', 'muendlich-3']);
  assert.deepEqual(clear, []);

  const b2List = getTelcPrintSetsByLevel('B2');
  const randomPick = pickRandomTelcExamSet(b2List, b2List[0].id, () => 0.42);
  assert.ok(randomPick);
  assert.notEqual(randomPick.id, b2List[0].id);
});

test('student vs teacher print documents strictly separate answers and conditionally attach official telc oral checklist', () => {
  const b2Model = filterTelcPrintExamSets(
    TELC_PRINT_EXAM_CATALOG,
    'B2',
    'modellpruefung',
    ''
  )[0];
  assert.ok(b2Model);

  // 1. Written + Oral on Student sheet -> NO oralRubric, respects includeSpeakingHelp=false
  const studentMixed = buildTelcExamPrintDocument(
    b2Model,
    ['lesen-1', 'sprachbausteine-1', 'muendlich-2'],
    'student',
    false
  );
  assert.equal(studentMixed.isTeacherSheet, false);
  assert.equal(studentMixed.oralRubric, null);
  assert.equal(studentMixed.includeSpeakingHelpOnStudentSheet, false);
  assert.equal(studentMixed.headerLeftRed, 'GOGERMANY · DOZENT-STUDIO (PROF. KHALID)');
  assert.equal(studentMixed.headerRightNavy, 'TELC DEUTSCH B2 · MODELLPRÜFUNG');
  assert.equal(studentMixed.modules.length, 3);
  assert.ok(studentMixed.estimatedPages >= 2);

  // 2. Written ONLY on Teacher sheet -> NO oralRubric
  const teacherWrittenOnly = buildTelcExamPrintDocument(
    b2Model,
    ['lesen-1', 'lesen-2', 'sprachbausteine-1'],
    'teacher',
    false
  );
  assert.equal(teacherWrittenOnly.isTeacherSheet, true);
  assert.equal(hasAnyOralModuleSelected(teacherWrittenOnly.selectedModuleIds), false);
  assert.equal(teacherWrittenOnly.oralRubric, null);

  // 3. At least 1 Mündlich module on Teacher sheet -> AUTOMATICALLY attaches official telc oral checklist
  const teacherWithOral = buildTelcExamPrintDocument(
    b2Model,
    ['lesen-1', 'muendlich-2', 'muendlich-3'],
    'teacher',
    false
  );
  assert.equal(teacherWithOral.isTeacherSheet, true);
  assert.ok(teacherWithOral.oralRubric !== null, 'Teacher sheet with oral module must include telc oral checklist');
  assert.equal(teacherWithOral.oralRubric.examinerName, 'Prof. Khalid');
  assert.equal(teacherWithOral.oralRubric.level, 'B2');
  assert.equal(teacherWithOral.oralRubric.maxTotalPoints, 75);
  assert.equal(teacherWithOral.oralRubric.passThresholdPoints, 45);
  assert.equal(teacherWithOral.oralRubric.gradeLegend.length, 4);
  assert.equal(teacherWithOral.oralRubric.taskRows.length, 3);
  assert.equal(teacherWithOral.oralRubric.languageRows.length, 4);
  assert.equal(teacherWithOral.oralRubric.taskRows[0].selectedForExam, false);
  assert.equal(teacherWithOral.oralRubric.taskRows[1].selectedForExam, true);
  assert.equal(teacherWithOral.oralRubric.taskRows[2].selectedForExam, true);

  // 4. A1 rubric uses 15 max points / 9 pass threshold
  const a1Rubric = buildTelcOralRubricModel('A1', 'Start Deutsch 1', ['muendlich-1']);
  assert.equal(a1Rubric.maxTotalPoints, 15);
  assert.equal(a1Rubric.passThresholdPoints, 9);

  // 5. Empty selection estimates 0 pages
  assert.equal(estimateTelcPrintPages(b2Model, [], false, 'student'), 0);
});

test('all 20 official telc Deutsch A2 (Start Deutsch 2) sets appear at top of Level A2 with all 11 modules and 15-point oral rubric', () => {
  const a2All = getTelcPrintSetsByLevel('A2');
  const a2Official = filterTelcPrintExamSets(
    TELC_PRINT_EXAM_CATALOG,
    'A2',
    'a2-official-start-deutsch-2',
    ''
  );
  const a2Legacy = filterTelcPrintExamSets(
    TELC_PRINT_EXAM_CATALOG,
    'A2',
    'modellpruefung',
    ''
  );

  assert.equal(a2Official.length, 20, 'Must include all 20 official telc Deutsch A2 sets');
  assert.ok(a2Legacy.length >= 4, 'Must preserve existing A2 sets');
  assert.equal(a2All[0].id, a2Official[0].id, 'Official Set 01 should appear first in A2');
  assert.equal(a2Official[19].code, 'A2-SET-20', 'Official Set 20 must be present with code A2-SET-20');
  const randomA2Last = pickRandomTelcExamSet(a2Official, null, () => 0.99);
  assert.equal(randomA2Last?.code, 'A2-SET-20', 'Random picker in Print Center must include Set 20');

  for (const set of a2Official) {
    const mods = getAvailableModulesForSet(set);
    assert.deepEqual(mods, [
      'hoeren-1',
      'hoeren-2',
      'hoeren-3',
      'lesen-1',
      'lesen-2',
      'lesen-3',
      'schreiben-1',
      'schreiben-2',
      'muendlich-1',
      'muendlich-2',
      'muendlich-3',
    ]);

    const studentDoc = buildTelcExamPrintDocument(set, mods, 'student', false);
    assert.equal(studentDoc.isTeacherSheet, false);
    assert.equal(studentDoc.oralRubric, null);
    assert.equal(studentDoc.modules.length, 11);

    const teacherDoc = buildTelcExamPrintDocument(set, mods, 'teacher', false);
    assert.equal(teacherDoc.isTeacherSheet, true);
    assert.ok(teacherDoc.oralRubric !== null);
    assert.equal(teacherDoc.oralRubric.level, 'A2');
    assert.equal(teacherDoc.oralRubric.maxTotalPoints, 15);
    assert.equal(teacherDoc.oralRubric.passThresholdPoints, 9);
  }
});

test('all 5 B1 telc Spezial sets appear at top of Level B1 with all 12 modules and 75-point B1 oral rubric', () => {
  const b1All = getTelcPrintSetsByLevel('B1');
  const b1Spezial = filterTelcPrintExamSets(
    TELC_PRINT_EXAM_CATALOG,
    'B1',
    'b1-spezial',
    ''
  );
  const b1Legacy = filterTelcPrintExamSets(
    TELC_PRINT_EXAM_CATALOG,
    'B1',
    'modellpruefung',
    ''
  );

  assert.equal(b1Spezial.length, 5, 'Must include all 5 B1 telc Spezial sets (Set 01-05)');
  assert.ok(b1Legacy.length >= 4, 'Must preserve existing B1 Modellprüfungen');
  assert.equal(b1All[0].id, b1Spezial[0].id, 'B1 telc Spezial Set 01 should appear first in B1');
  assert.equal(b1Spezial[0].code, 'B1-SP-01');
  assert.equal(b1Spezial[4].code, 'B1-SP-05');

  for (const set of b1Spezial) {
    const mods = getAvailableModulesForSet(set);
    assert.deepEqual(mods, [
      'hoeren-1',
      'hoeren-2',
      'hoeren-3',
      'lesen-1',
      'lesen-2',
      'lesen-3',
      'sprachbausteine-1',
      'sprachbausteine-2',
      'schreiben-2',
      'muendlich-1',
      'muendlich-2',
      'muendlich-3',
    ]);

    const studentDoc = buildTelcExamPrintDocument(set, mods, 'student', false);
    assert.equal(studentDoc.isTeacherSheet, false);
    assert.equal(studentDoc.oralRubric, null);
    assert.equal(studentDoc.modules.length, 12);

    const teacherDoc = buildTelcExamPrintDocument(set, mods, 'teacher', false);
    assert.equal(teacherDoc.isTeacherSheet, true);
    assert.ok(teacherDoc.oralRubric !== null);
    assert.equal(teacherDoc.oralRubric.level, 'B1');
    assert.equal(teacherDoc.oralRubric.maxTotalPoints, 75);
    assert.equal(teacherDoc.oralRubric.passThresholdPoints, 45);
  }
});

