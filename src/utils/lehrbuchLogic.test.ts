import fs from 'node:fs';
import path from 'node:path';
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
  parseLehrbuchImportJson,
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

test('every single chapter (all 49 chapters / 984 exercises) passes Zero-Error quality gate', () => {
  let totalTasks = 0;
  for (const vol of LEHRBUCH_VOLUMES) {
    for (const chapter of vol.chapters) {
      const result = validateLehrbuchChapter(chapter);
      assert.equal(
        result.ok,
        true,
        `Chapter ${chapter.id} (${chapter.title}) failed validation: ${result.issues.join(' | ')}`
      );
      const taskCount = countChapterTasks(chapter);
      assert.ok(
        taskCount >= 20 && taskCount <= 25,
        `Chapter ${chapter.id} must have 20–25 tasks (got ${taskCount})`
      );
      totalTasks += result.totalTasks;
    }
  }
  assert.equal(totalTasks, 984);
});

test('Band 4 (B2) Chapter 3 Futur I & II includes all 5 Bausteine, Darija bridge, signal words, 24 tasks across 4 exercise types, and telc-B2 Digitalisierung impulse', () => {
  const b2Futur = getLehrbuchVolume('B2').chapters.find((c) => c.id === 'b2-k03');
  assert.ok(b2Futur, 'B2 Kapitel 3 (b2-k03) must exist');
  assert.equal(b2Futur.title, 'Futur I & II (Zukunft, Vermutung & Rückblick)');
  assert.match(b2Futur.introAr, /دارجة|Darija/);

  const vocabTerms = b2Futur.vocabulary.map((v) => v.term.toLowerCase()).join(' | ');
  for (const signal of ['wahrscheinlich', 'vermutlich', 'bestimmt', 'bis dahin', 'spätestens', 'im laufe von']) {
    assert.ok(vocabTerms.includes(signal), `Missing signal word in B2 K3 vocab: ${signal}`);
  }

  assert.equal(b2Futur.exerciseBlocks.length, 4);
  assert.deepEqual(
    b2Futur.exerciseBlocks.map((b) => b.kind),
    ['lueckentext', 'umformung', 'satzbau', 'fehlerkorrektur']
  );
  assert.equal(countChapterTasks(b2Futur), 24);
  assert.ok(b2Futur.stolperfallen.length >= 4);
  assert.match(b2Futur.examBridge.speakingTaskDe, /Digitalisierung|Ausbildung/);
  assert.match(b2Futur.examBridge.writingTaskDe, /Stellungnahme|Auszubildende/);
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

test('Student PDF HTML strictly contains ZERO solutions and ZERO explanations, while both PDFs include GoGermany logo, watermark, and www.gogermany.club', () => {
  const b2Futur = getLehrbuchVolume('B2').chapters.find((c) => c.id === 'b2-k03');
  assert.ok(b2Futur, 'B2 Kapitel 3 (Futur I & II) must exist');

  const studentHtml = buildLehrbuchStudentPrintHtml(b2Futur);
  const solutionHtml = buildLehrbuchSolutionPrintHtml(b2Futur);

  assert.match(studentHtml, /SCHÜLER-AUSGABE \(OHNE LÖSUNGEN\)/);
  assert.match(studentHtml, /class="gg-watermark"[^>]*>GOGERMANY · www\.gogermany\.club<\/div>/);
  assert.match(studentHtml, /class="gg-logo"/);
  assert.match(studentHtml, /www\.gogermany\.club/);
  assert.doesNotMatch(studentHtml, /LÖSUNGSBLATT/);
  assert.doesNotMatch(studentHtml, /wird … ausgewertet haben/);
  assert.doesNotMatch(studentHtml, /Viele Betriebe werden ihre Fachkräfte künftig noch digitaler ausbilden\./);
  assert.doesNotMatch(studentHtml, /<strong>Begründung:<\/strong>/);

  assert.match(solutionHtml, /LÖSUNGSBLATT \(SEPARAT AUF LETZTER SEITE\)/);
  assert.match(solutionHtml, /class="gg-watermark"[^>]*>GOGERMANY · www\.gogermany\.club<\/div>/);
  assert.match(solutionHtml, /class="gg-logo"/);
  assert.match(solutionHtml, /Geprüft: 24\/24 Aufgaben &amp; Begründungen fehlerfrei/);
  assert.match(solutionHtml, /wird … ausgewertet haben/);
  assert.match(solutionHtml, /Viele Betriebe werden ihre Fachkräfte künftig noch digitaler ausbilden\./);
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

test('compact GoGermany Band JSON (band1-a1-kap1-3_1a2afe7e.json) imports cleanly into Band 1 (A1) preserving all 10 default chapters and strict PDF separation', () => {
  const filePath = path.resolve(
    process.cwd(),
    'public/assets/aistudio/band1-a1-kap1-3_1a2afe7e.json'
  );
  const rawText = fs.readFileSync(filePath, 'utf8');
  const imported = parseLehrbuchImportJson(
    rawText,
    'band1-a1-kap1-3.json · Band 1 (A1)'
  );

  assert.equal(imported.length, 3);
  assert.deepEqual(
    imported.map((c) => c.id),
    ['a1-k01', 'a1-k02', 'a1-k03']
  );
  assert.equal(imported[0].title, 'Hallo & Willkommen');
  assert.equal(imported[1].title, 'Zahlen, Uhrzeiten & Wochentage');
  assert.equal(imported[2].title, 'Einkaufen & Preise');

  // Verify all 3 imported chapters pass validation & keep exact exercises
  assert.equal(countChapterTasks(imported[0]), 3);
  assert.equal(countChapterTasks(imported[1]), 4);
  assert.equal(countChapterTasks(imported[2]), 4);
  for (const ch of imported) {
    const check = validateLehrbuchChapter(ch);
    assert.equal(check.ok, true, `Imported chapter ${ch.id} failed validation: ${check.issues.join(' | ')}`);
  }

  // Appending to overrides must preserve all 10 default A1 chapters (10 + 3 = 13)
  const overrideMap = Object.fromEntries(imported.map((ch) => [ch.id, ch]));
  const merged = applyLehrbuchOverrides(LEHRBUCH_VOLUMES, overrideMap);
  assert.equal(merged[0].chapters.length, 13);
  assert.equal(LEHRBUCH_VOLUMES[0].chapters.length, 10);

  // Student PDF has watermark & logo and leaks ZERO answers; Solution PDF has answers & badge
  const studentHtml = buildLehrbuchStudentPrintHtml(imported[1]);
  const solutionHtml = buildLehrbuchSolutionPrintHtml(imported[1]);
  assert.match(studentHtml, /class="gg-watermark"/);
  assert.match(studentHtml, /SCHÜLER-AUSGABE \(OHNE LÖSUNGEN\)/);
  assert.doesNotMatch(studentHtml, /neunzehn Uhr fünfundvierzig/);
  assert.doesNotMatch(studentHtml, /<strong>Begründung:<\/strong>/);

  assert.match(solutionHtml, /LÖSUNGSBLATT \(SEPARAT AUF LETZTER SEITE\)/);
  assert.match(solutionHtml, /Geprüft: 4\/4 Aufgaben &amp; Begründungen fehlerfrei/);
  assert.match(solutionHtml, /neunzehn Uhr fünfundvierzig/);
  assert.match(solutionHtml, /<strong>Begründung:<\/strong>/);
});

test('compact GoGermany Band JSON (band1-a1-kap4-6_62dc2a82.json) imports cleanly into Band 1 (A1) with chapters a1-k04..a1-k06', () => {
  const filePath = path.resolve(
    process.cwd(),
    'public/assets/aistudio/band1-a1-kap4-6_62dc2a82.json'
  );
  const rawText = fs.readFileSync(filePath, 'utf8');
  const imported = parseLehrbuchImportJson(rawText, 'band1-a1-kap4-6.json · Band 1 (A1)');

  assert.equal(imported.length, 3);
  assert.deepEqual(
    imported.map((c) => c.id),
    ['a1-k04', 'a1-k05', 'a1-k06']
  );
  assert.equal(countChapterTasks(imported[0]), 4);
  assert.equal(countChapterTasks(imported[1]), 3);
  assert.equal(countChapterTasks(imported[2]), 3);
  for (const ch of imported) {
    const check = validateLehrbuchChapter(ch);
    assert.equal(check.ok, true, `Imported chapter ${ch.id} failed: ${check.issues.join(' | ')}`);
  }

  const studentHtml = buildLehrbuchStudentPrintHtml(imported[2]);
  const solutionHtml = buildLehrbuchSolutionPrintHtml(imported[2]);
  assert.doesNotMatch(studentHtml, /steht \/ auf/);
  assert.match(solutionHtml, /steht \/ auf/);
});

test('compact GoGermany Band JSON (band2-a2-kap1-5_0b644ae5.json) imports all 5 A2 chapters (12 tasks) without overwriting any of the 10 default A2 chapters', () => {
  const filePath = path.resolve(
    process.cwd(),
    'public/assets/aistudio/band2-a2-kap1-5_0b644ae5.json'
  );
  const rawText = fs.readFileSync(filePath, 'utf8');
  const imported = parseLehrbuchImportJson(rawText, 'band2-a2-kap1-5.json · Band 2 (A2)');

  assert.equal(imported.length, 5);
  assert.deepEqual(
    imported.map((c) => c.id),
    ['a2-k01', 'a2-k02', 'a2-k03', 'a2-k04', 'a2-k05']
  );
  assert.equal(
    imported.reduce((sum, ch) => sum + countChapterTasks(ch), 0),
    12
  );
  for (const ch of imported) {
    assert.equal(ch.level, 'A2');
    const check = validateLehrbuchChapter(ch);
    assert.equal(check.ok, true, `Imported A2 chapter ${ch.id} failed: ${check.issues.join(' | ')}`);
  }

  const overrideMap = Object.fromEntries(imported.map((ch) => [ch.id, ch]));
  const merged = applyLehrbuchOverrides(LEHRBUCH_VOLUMES, overrideMap);
  const a2Vol = merged.find((v) => v.level === 'A2')!;
  assert.equal(a2Vol.chapters.length, 15);
  assert.equal(getLehrbuchVolume('A2').chapters.length, 10);
});

test('compact Band 3 (B1) & Band 4 (B2) JSON imports use collision-safe IDs so built-in b1-k05 (20 tasks) and b2-k03 (24 tasks) are NEVER overwritten', () => {
  const b1Raw = fs.readFileSync(
    path.resolve(process.cwd(), 'public/assets/aistudio/band3-b1-export_df78468e.json'),
    'utf8'
  );
  const b2Raw = fs.readFileSync(
    path.resolve(process.cwd(), 'public/assets/aistudio/band4-b2-export_00aa3480.json'),
    'utf8'
  );

  const b1Imported = parseLehrbuchImportJson(b1Raw, 'band3-b1-export.json · Band 3 (B1)');
  const b2Imported = parseLehrbuchImportJson(b2Raw, 'band4-b2-export.json · Band 4 (B2)');

  assert.equal(b1Imported.length, 1);
  assert.equal(b1Imported[0].id, 'imp-b1-k05');
  assert.equal(b1Imported[0].level, 'B1');
  assert.equal(countChapterTasks(b1Imported[0]), 3);
  assert.equal(validateLehrbuchChapter(b1Imported[0]).ok, true);

  assert.equal(b2Imported.length, 1);
  assert.equal(b2Imported[0].id, 'imp-b2-k03');
  assert.equal(b2Imported[0].level, 'B2');
  assert.equal(countChapterTasks(b2Imported[0]), 2);
  assert.equal(validateLehrbuchChapter(b2Imported[0]).ok, true);

  // Applying both overrides appends them while preserving the full built-in chapters intact!
  const overrideMap = {
    [b1Imported[0].id]: b1Imported[0],
    [b2Imported[0].id]: b2Imported[0],
  };
  const merged = applyLehrbuchOverrides(LEHRBUCH_VOLUMES, overrideMap);

  const b1Vol = merged.find((v) => v.level === 'B1')!;
  assert.equal(b1Vol.chapters.length, 11);
  const defaultB1K5 = b1Vol.chapters.find((c) => c.id === 'b1-k05')!;
  assert.equal(countChapterTasks(defaultB1K5), 20);
  assert.ok(b1Vol.chapters.some((c) => c.id === 'imp-b1-k05'));

  const b2Vol = merged.find((v) => v.level === 'B2')!;
  assert.equal(b2Vol.chapters.length, 9);
  const defaultB2K3 = b2Vol.chapters.find((c) => c.id === 'b2-k03')!;
  assert.equal(countChapterTasks(defaultB2K3), 24);
  assert.ok(b2Vol.chapters.some((c) => c.id === 'imp-b2-k03'));

  // Strict PDF separation on imported B2 chapter
  const studentHtml = buildLehrbuchStudentPrintHtml(b2Imported[0]);
  const solutionHtml = buildLehrbuchSolutionPrintHtml(b2Imported[0]);
  assert.doesNotMatch(studentHtml, /werde \/ geschrieben haben/);
  assert.match(solutionHtml, /werde \/ geschrieben haben/);
});

test('full Band 3 (band3-b1-kap1-10_55bc3e4b.json) & Band 4 (band4-b2-kap1-8_8c511b05.json) imports preserve all 10 B1 & 8 B2 built-in chapters with collision-safe imp-* IDs', () => {
  const b1Raw = fs.readFileSync(
    path.resolve(process.cwd(), 'public/assets/aistudio/band3-b1-kap1-10_55bc3e4b.json'),
    'utf8'
  );
  const b2Raw = fs.readFileSync(
    path.resolve(process.cwd(), 'public/assets/aistudio/band4-b2-kap1-8_8c511b05.json'),
    'utf8'
  );

  const b1Imported = parseLehrbuchImportJson(b1Raw, 'band3-b1-kap1-10.json · Band 3 (B1)');
  const b2Imported = parseLehrbuchImportJson(b2Raw, 'band4-b2-kap1-8.json · Band 4 (B2)');

  assert.equal(b1Imported.length, 10);
  assert.deepEqual(
    b1Imported.map((c) => c.id),
    [
      'imp-b1-k01',
      'imp-b1-k02',
      'imp-b1-k03',
      'imp-b1-k04',
      'imp-b1-k05',
      'imp-b1-k06',
      'imp-b1-k07',
      'imp-b1-k08',
      'imp-b1-k09',
      'imp-b1-k10',
    ]
  );
  assert.equal(
    b1Imported.reduce((sum, ch) => sum + countChapterTasks(ch), 0),
    14
  );
  for (const ch of b1Imported) {
    const check = validateLehrbuchChapter(ch);
    assert.equal(check.ok, true, `Imported B1 ${ch.id} failed: ${check.issues.join(' | ')}`);
  }

  assert.equal(b2Imported.length, 8);
  assert.deepEqual(
    b2Imported.map((c) => c.id),
    [
      'imp-b2-k01',
      'imp-b2-k02',
      'imp-b2-k03',
      'imp-b2-k04',
      'imp-b2-k05',
      'imp-b2-k06',
      'imp-b2-k07',
      'imp-b2-k08',
    ]
  );
  assert.equal(
    b2Imported.reduce((sum, ch) => sum + countChapterTasks(ch), 0),
    9
  );
  for (const ch of b2Imported) {
    const check = validateLehrbuchChapter(ch);
    assert.equal(check.ok, true, `Imported B2 ${ch.id} failed: ${check.issues.join(' | ')}`);
  }

  const overrideMap = Object.fromEntries([...b1Imported, ...b2Imported].map((ch) => [ch.id, ch]));
  const merged = applyLehrbuchOverrides(LEHRBUCH_VOLUMES, overrideMap);

  const b1Vol = merged.find((v) => v.level === 'B1')!;
  assert.equal(b1Vol.chapters.length, 20);
  assert.equal(countChapterTasks(b1Vol.chapters.find((c) => c.id === 'b1-k05')!), 20);

  const b2Vol = merged.find((v) => v.level === 'B2')!;
  assert.equal(b2Vol.chapters.length, 16);
  assert.equal(countChapterTasks(b2Vol.chapters.find((c) => c.id === 'b2-k03')!), 24);

  // Strict PDF separation on imported B1 K1 and B2 K4
  const b1Student = buildLehrbuchStudentPrintHtml(b1Imported[0]);
  const b1Solution = buildLehrbuchSolutionPrintHtml(b1Imported[0]);
  assert.doesNotMatch(b1Student, /Sie bewirbt sich um den Praktikumsplatz\./);
  assert.match(b1Solution, /Sie bewirbt sich um den Praktikumsplatz\./);

  const b2Student = buildLehrbuchStudentPrintHtml(b2Imported[3]);
  const b2Solution = buildLehrbuchSolutionPrintHtml(b2Imported[3]);
  assert.doesNotMatch(b2Student, /Wegen steigender Kosten sparen wir\./);
  assert.match(b2Solution, /Wegen steigender Kosten sparen wir\./);
});

test('full Band 5 (band5-c1-kap1-6_4e5edcd2.json) & Band 6 (band6-c2-kap1-5_c7f011e5.json) imports preserve all built-in C1 & C2 chapters with collision-safe imp-* IDs', () => {
  const c1Raw = fs.readFileSync(
    path.resolve(process.cwd(), 'public/assets/aistudio/band5-c1-kap1-6_4e5edcd2.json'),
    'utf8'
  );
  const c2Raw = fs.readFileSync(
    path.resolve(process.cwd(), 'public/assets/aistudio/band6-c2-kap1-5_c7f011e5.json'),
    'utf8'
  );

  const c1Imported = parseLehrbuchImportJson(c1Raw, 'band5-c1-kap1-6.json · Band 5 (C1)');
  const c2Imported = parseLehrbuchImportJson(c2Raw, 'band6-c2-kap1-5.json · Band 6 (C2)');

  assert.equal(c1Imported.length, 6);
  assert.deepEqual(
    c1Imported.map((c) => c.id),
    ['imp-c1-k01', 'imp-c1-k02', 'imp-c1-k03', 'imp-c1-k04', 'imp-c1-k05', 'imp-c1-k06']
  );
  assert.equal(
    c1Imported.reduce((sum, ch) => sum + countChapterTasks(ch), 0),
    9
  );
  for (const ch of c1Imported) {
    assert.equal(ch.level, 'C1');
    const check = validateLehrbuchChapter(ch);
    assert.equal(check.ok, true, `Imported C1 ${ch.id} failed: ${check.issues.join(' | ')}`);
  }

  assert.equal(c2Imported.length, 5);
  assert.deepEqual(
    c2Imported.map((c) => c.id),
    ['imp-c2-k01', 'imp-c2-k02', 'imp-c2-k03', 'imp-c2-k04', 'imp-c2-k05']
  );
  assert.equal(
    c2Imported.reduce((sum, ch) => sum + countChapterTasks(ch), 0),
    5
  );
  for (const ch of c2Imported) {
    assert.equal(ch.level, 'C2');
    const check = validateLehrbuchChapter(ch);
    assert.equal(check.ok, true, `Imported C2 ${ch.id} failed: ${check.issues.join(' | ')}`);
  }

  const overrideMap = Object.fromEntries([...c1Imported, ...c2Imported].map((ch) => [ch.id, ch]));
  const merged = applyLehrbuchOverrides(LEHRBUCH_VOLUMES, overrideMap);

  const c1Vol = merged.find((v) => v.level === 'C1')!;
  assert.equal(c1Vol.chapters.length, 12);
  assert.equal(countChapterTasks(c1Vol.chapters.find((c) => c.id === 'c1-k01')!), 20);

  const c2Vol = merged.find((v) => v.level === 'C2')!;
  assert.equal(c2Vol.chapters.length, 10);
  assert.equal(countChapterTasks(c2Vol.chapters.find((c) => c.id === 'c2-k01')!), 20);

  // Strict PDF separation on imported C1 K1 and C2 K2
  const c1Student = buildLehrbuchStudentPrintHtml(c1Imported[0]);
  const c1Solution = buildLehrbuchSolutionPrintHtml(c1Imported[0]);
  assert.doesNotMatch(c1Student, /Das Ergebnis lässt sich leicht nachvollziehen\./);
  assert.match(c1Solution, /Das Ergebnis lässt sich leicht nachvollziehen\./);

  const c2Student = buildLehrbuchStudentPrintHtml(c2Imported[1]);
  const c2Solution = buildLehrbuchSolutionPrintHtml(c2Imported[1]);
  assert.doesNotMatch(c2Student, /nicht ganz unerheblich/);
  assert.match(c2Solution, /nicht ganz unerheblich/);
});

test('band3-b1-erweitert-60-aufgaben_dc672ec3.json imports all 3 Master chapters (60 tasks) with collision-safe imp-erw-* IDs and strict PDF separation', () => {
  const b1MasterRaw = fs.readFileSync(
    path.resolve(
      process.cwd(),
      'public/assets/aistudio/band3-b1-erweitert-60-aufgaben_dc672ec3.json'
    ),
    'utf8'
  );
  const b1StdRaw = fs.readFileSync(
    path.resolve(process.cwd(), 'public/assets/aistudio/band3-b1-kap1-10_55bc3e4b.json'),
    'utf8'
  );

  const b1Std = parseLehrbuchImportJson(b1StdRaw, 'band3-b1-kap1-10.json · Band 3 (B1)');
  const b1Master = parseLehrbuchImportJson(
    b1MasterRaw,
    'band3-b1-erweitert-60-aufgaben.json · Band 3 (B1 Master · 60 Aufgaben)',
    { idPrefix: 'imp-erw-' }
  );

  assert.equal(b1Master.length, 3);
  assert.deepEqual(
    b1Master.map((c) => c.id),
    ['imp-erw-b1-k01', 'imp-erw-b1-k02', 'imp-erw-b1-k03']
  );
  assert.equal(
    b1Master.reduce((sum, ch) => sum + countChapterTasks(ch), 0),
    60
  );

  for (const ch of b1Master) {
    assert.equal(ch.level, 'B1');
    assert.equal(countChapterTasks(ch), 20);
    const check = validateLehrbuchChapter(ch);
    assert.equal(check.ok, true, `Imported B1 Master ${ch.id} failed: ${check.issues.join(' | ')}`);
  }

  // Coexists cleanly with existing built-in B1 chapters AND band3-b1-kap1-10
  const overrideMap = Object.fromEntries([...b1Std, ...b1Master].map((ch) => [ch.id, ch]));
  const merged = applyLehrbuchOverrides(LEHRBUCH_VOLUMES, overrideMap);
  const b1Vol = merged.find((v) => v.level === 'B1')!;
  assert.ok(b1Vol.chapters.some((c) => c.id === 'imp-b1-k02'));
  assert.ok(b1Vol.chapters.some((c) => c.id === 'imp-erw-b1-k02'));

  // Strict PDF separation: Student PDF omits answers, Solution PDF includes them
  const studentHtml = buildLehrbuchStudentPrintHtml(b1Master[0]);
  const solutionHtml = buildLehrbuchSolutionPrintHtml(b1Master[0]);
  assert.doesNotMatch(studentHtml, /Ich lerne Deutsch, weil ich eine Ausbildung machen möchte\./);
  assert.match(solutionHtml, /Ich lerne Deutsch, weil ich eine Ausbildung machen möchte\./);
});




