import test from 'node:test';
import assert from 'node:assert/strict';
import {
  LEHRBUCH_LEVELS,
  LEHRBUCH_VOLUMES,
  applyLehrbuchOverrides,
  buildLehrbuchBandAppendixPrintHtml,
  buildLehrbuchSolutionPrintHtml,
  buildLehrbuchStudentPrintHtml,
  countChapterTasks,
  getBandVocabGlossary,
  getLehrbuchVolume,
  validateLehrbuchChapter,
} from './lehrbuchLogic';

const EXPECTED_CHAPTER_COUNTS: Record<string, number> = {
  A1: 10,
  A2: 10,
  B1: 10,
  B2: 8,
  C1: 6,
  C2: 5,
};

test('all 6 Bände (A1–C2) exist with exact syllabus chapter counts (49 total)', () => {
  assert.equal(LEHRBUCH_VOLUMES.length, 6);
  assert.deepEqual(
    LEHRBUCH_VOLUMES.map((v) => v.level),
    [...LEHRBUCH_LEVELS]
  );

  let totalChapters = 0;
  for (const vol of LEHRBUCH_VOLUMES) {
    assert.equal(
      vol.chapters.length,
      EXPECTED_CHAPTER_COUNTS[vol.level],
      `Band ${vol.level} chapter count mismatch`
    );
    totalChapters += vol.chapters.length;
  }
  assert.equal(totalChapters, 49);
});

test('every single chapter (all 49 chapters / 980 exercises) passes Zero-Error quality gate', () => {
  let totalTasks = 0;
  for (const vol of LEHRBUCH_VOLUMES) {
    for (const chapter of vol.chapters) {
      const result = validateLehrbuchChapter(chapter);
      assert.equal(
        result.ok,
        true,
        `Chapter ${chapter.id} (${chapter.title}) failed validation: ${result.issues.join(' | ')}`
      );
      assert.equal(countChapterTasks(chapter), 20, `Chapter ${chapter.id} must have 20 tasks`);
      totalTasks += result.totalTasks;
    }
  }
  assert.equal(totalTasks, 980);
});

test('every Band appendix contains grammar tables, verb list, DE-AR glossary, and model test', () => {
  for (const vol of LEHRBUCH_VOLUMES) {
    assert.ok(vol.appendix.grammarTables.length >= 2, `${vol.level} needs >= 2 grammar tables`);
    assert.ok(vol.appendix.verbList.length >= 10, `${vol.level} needs >= 10 verbs in appendix`);
    assert.ok(vol.appendix.modelTest.items.length >= 6, `${vol.level} model test needs >= 6 items`);

    const glossary = getBandVocabGlossary(vol);
    assert.ok(glossary.length >= 30, `${vol.level} glossary should aggregate chapter vocab`);
  }
});

test('Student PDF HTML strictly contains ZERO solutions and ZERO explanations, while Solution PDF contains them', () => {
  const b2Futur = getLehrbuchVolume('B2').chapters.find((c) => c.id === 'b2-k03');
  assert.ok(b2Futur, 'B2 Kapitel 3 (Futur I & II) must exist');

  const studentHtml = buildLehrbuchStudentPrintHtml(b2Futur);
  const solutionHtml = buildLehrbuchSolutionPrintHtml(b2Futur);

  assert.match(studentHtml, /SCHÜLER-AUSGABE \(OHNE LÖSUNGEN\)/);
  assert.match(studentHtml, /www\.gogermany\.eu/);
  assert.doesNotMatch(studentHtml, /LÖSUNGSBLATT/);
  assert.doesNotMatch(studentHtml, /werden … bearbeitet haben/);
  assert.doesNotMatch(studentHtml, /Karim wird den Brief wohl schon abgeschickt haben\./);
  assert.doesNotMatch(studentHtml, /<strong>Begründung:<\/strong>/);

  assert.match(solutionHtml, /LÖSUNGSBLATT/);
  assert.match(solutionHtml, /Geprüft: 20\/20 Aufgaben &amp; Begründungen fehlerfrei/);
  assert.match(solutionHtml, /werden … bearbeitet haben/);
  assert.match(solutionHtml, /Karim wird den Brief wohl schon abgeschickt haben\./);
  assert.match(solutionHtml, /<strong>Begründung:<\/strong>/);
});

test('Band Appendix print HTML separates Student Anhang (no solutions) from Separates Lösungsbuch', () => {
  const b1 = getLehrbuchVolume('B1');
  const studentAppendix = buildLehrbuchBandAppendixPrintHtml(b1, 'student');
  const solutionBook = buildLehrbuchBandAppendixPrintHtml(b1, 'solutions');

  assert.match(studentAppendix, /BAND-ANHANG \(SCHÜLER-AUSGABE OHNE LÖSUNGEN\)/);
  assert.doesNotMatch(studentAppendix, /<strong>Begründung:<\/strong>/);
  assert.match(solutionBook, /SEPARATES LÖSUNGSBUCH/);
  assert.match(solutionBook, /Modelltest-Lösungen/);
  assert.match(solutionBook, /Kapitel 10:/);
});

test('applyLehrbuchOverrides replaces edited chapter cleanly without mutating defaults', () => {
  const a1 = getLehrbuchVolume('A1');
  const original = a1.chapters[0];
  const edited = { ...original, title: 'Hallo & Willkommen (Aktualisiert)' };

  const merged = applyLehrbuchOverrides(LEHRBUCH_VOLUMES, { [original.id]: edited });
  assert.equal(merged[0].chapters[0].title, 'Hallo & Willkommen (Aktualisiert)');
  assert.equal(LEHRBUCH_VOLUMES[0].chapters[0].title, original.title);
});
