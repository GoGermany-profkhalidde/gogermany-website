import test from 'node:test';
import assert from 'node:assert/strict';
import {
  GESAMTAUSGABE_ALL_CHAPTERS,
  GESAMTAUSGABE_VOLUMES,
} from '../data/lehrbuchGesamtausgabe';
import { GESAMTAUSGABE_EXAM_MODULES } from '../data/lehrbuchGesamtausgabeExams';
import {
  buildPublicBand1SampleBook,
  buildPublicGesamtausgabeCatalog,
  buildTonerSavingStudentPrintHtml,
  filterGesamtausgabeExamsByProvider,
  GESAMTAUSGABE_WATERMARK,
  getAccessibleStudentChapter,
  getChapterSolutionSheet,
  getTotalGesamtausgabeStats,
} from './lehrbuchGesamtausgabeLogic';

test('assembles all 6 Bände (A1–C2) and exact 16 chapters in order', () => {
  const stats = getTotalGesamtausgabeStats();
  assert.equal(stats.totalVolumes, 6);
  assert.equal(stats.totalChapters, 16);
  assert.ok(stats.totalExercises >= 48);

  const levels = GESAMTAUSGABE_VOLUMES.map((v) => v.level);
  assert.deepEqual(levels, ['A1', 'A2', 'B1', 'B2', 'C1', 'C2']);

  const chapterNumbers = GESAMTAUSGABE_ALL_CHAPTERS.map((c) => c.chapterNumber);
  assert.deepEqual(
    chapterNumbers,
    [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16]
  );

  const expectedTitles: Record<number, string> = {
    1: 'Begrüßung, Vorstellung & Alphabet',
    2: 'Zahlen, Wochentage & Alltag im Kurs',
    3: 'Wohnen, Herkunft & W-Fragen',
    4: 'Einkaufen, Preise & Dienstleistungen',
    5: 'Gesundheit, Arztbesuch & Körper',
    6: 'Reisen, Verkehr & Ausbildung-Vorbereitung',
    7: 'Beruf, Bewerbung & Arbeitskultur',
    8: 'Medien, Digitalisierung & Meinungen äußern',
    9: 'Umwelt, Mobilität & Gesellschaft',
    10: 'Wissenschaft, Klima & Gesundheit',
    11: 'Wirtschaft, Verträge & Konfliktlösung',
    12: 'Präsentation, Argumentation & Debatte',
    13: 'Akademisches Schreiben & Forschung',
    14: 'Politik, Recht & Gesellschaftliche Debatten',
    15: 'Rhetorik, Ironie & Literarische Texte',
    16: 'Fachkultur, Übersetzung & Interkulturalität',
  };

  for (const [numStr, expectedTitle] of Object.entries(expectedTitles)) {
    const ch = GESAMTAUSGABE_ALL_CHAPTERS.find(
      (c) => c.chapterNumber === Number(numStr)
    );
    assert.ok(ch, `Kapitel ${numStr} must exist`);
    assert.equal(ch.title, expectedTitle);
  }
});

test('Band 1 Kapitel 1 contains required Fès/Online-Kurs dialogue and DE/AR vocabulary', () => {
  const sample = buildPublicBand1SampleBook();
  assert.equal(sample.chapters.length, 3);
  assert.equal(sample.totalPages, 9);
  assert.equal(sample.watermark, GESAMTAUSGABE_WATERMARK);

  const ch1 = sample.chapters[0];
  assert.equal(ch1.chapterNumber, 1);
  assert.match(ch1.dialogueTitle, /Fès|Online-Kurs/i);

  const vocabPairs = ch1.vocabulary.map((v) => `${v.term}|${v.ar}`);
  assert.ok(vocabPairs.some((p) => p.includes('die Begrüßung') && p.includes('التحية')));
  assert.ok(vocabPairs.some((p) => p.includes('die Herkunft') && p.includes('الأصل')));
  assert.ok(vocabPairs.some((p) => p.includes('der Buchstabe') && p.includes('الحرف')));
  assert.ok(vocabPairs.some((p) => p.includes('das Gespräch') && p.includes('الحوار')));
});

test('strict zero-solution guarantee: public Band 1 sample and public catalog never leak answers', () => {
  const sampleJson = JSON.stringify(buildPublicBand1SampleBook());
  const catalogJson = JSON.stringify(buildPublicGesamtausgabeCatalog());

  for (const forbiddenKey of [
    '"shortAnswer"',
    '"grammarRuleOneSentence"',
    '"commonMistake"',
    '"solution"',
  ]) {
    assert.equal(sampleJson.includes(forbiddenKey), false, `Sample must not contain ${forbiddenKey}`);
    assert.equal(catalogJson.includes(forbiddenKey), false, `Catalog must not contain ${forbiddenKey}`);
  }

  for (const ch of GESAMTAUSGABE_ALL_CHAPTERS) {
    for (const block of ch.exerciseBlocks) {
      for (const item of block.items) {
        assert.equal(
          sampleJson.includes(item.grammarRuleOneSentence),
          false,
          `Sample leaked grammarRuleOneSentence from Kap. ${ch.chapterNumber}`
        );
        assert.equal(
          catalogJson.includes(item.grammarRuleOneSentence),
          false,
          `Catalog leaked grammarRuleOneSentence from Kap. ${ch.chapterNumber}`
        );
      }
    }
  }
});

test('Freemium gating: Kapitel 1–3 are public, Kapitel 4–16 require course access', () => {
  for (let n = 1; n <= 3; n++) {
    const guestCh = getAccessibleStudentChapter(n, false);
    assert.ok(guestCh, `Kapitel ${n} must be publicly accessible`);
    assert.equal(guestCh.isFreeSample, true);
    assert.equal(JSON.stringify(guestCh).includes('"shortAnswer"'), false);
  }

  for (let n = 4; n <= 16; n++) {
    assert.equal(
      getAccessibleStudentChapter(n, false),
      null,
      `Kapitel ${n} must be locked for guests`
    );
    const unlockedCh = getAccessibleStudentChapter(n, true);
    assert.ok(unlockedCh, `Kapitel ${n} must unlock with course access`);
    assert.equal(unlockedCh.chapterNumber, n);
    assert.equal(JSON.stringify(unlockedCh).includes('"shortAnswer"'), false);
  }
});

test('separate 3-part Lösungsblätter exist for all 16 chapters and stay locked for guests', () => {
  for (let n = 1; n <= 16; n++) {
    assert.equal(
      getChapterSolutionSheet(n, false),
      null,
      `Lösungsblatt Kap. ${n} must return null for guests`
    );

    const sheet = getChapterSolutionSheet(n, true);
    assert.ok(sheet, `Lösungsblatt Kap. ${n} must exist for approved course accounts`);
    assert.equal(sheet.chapterNumber, n);
    assert.ok(sheet.totalItems >= 3, `Lösungsblatt Kap. ${n} must contain items`);

    for (const block of sheet.blocks) {
      for (const item of block.items) {
        assert.ok(item.shortAnswer.trim().length > 0, `Kap. ${n} ${item.num} needs shortAnswer`);
        assert.ok(
          item.grammarRuleOneSentence.trim().length > 10,
          `Kap. ${n} ${item.num} needs 1-Satz-Grammatikbegründung`
        );
        assert.ok(
          item.commonMistake.trim().length > 5,
          `Kap. ${n} ${item.num} needs commonMistake`
        );
      }
    }
  }
});

test('all 6 Prüfungstraining modules (A1–C2) include Lesen, Sprachbausteine, Schreiben, Sprech-Impulse & time budgets', () => {
  const catalog = buildPublicGesamtausgabeCatalog();
  assert.equal(GESAMTAUSGABE_EXAM_MODULES.length, 6);

  for (const vol of catalog) {
    const em = vol.examModule;
    assert.ok(em.totalDurationMinutes > 0);
    assert.ok(em.lesen.durationMinutes > 0);
    assert.ok(em.lesen.tasks.length > 0);
    assert.ok(em.sprachbausteine.durationMinutes > 0);
    assert.ok(em.sprachbausteine.tasks.length > 0);
    assert.ok(em.schreiben.durationMinutes > 0);
    assert.ok(em.schreiben.taskDe.length > 15);
    assert.ok(em.sprechen.durationMinutes > 0);
    assert.ok(em.sprechen.impulses.length > 0);
  }

  assert.equal(filterGesamtausgabeExamsByProvider(catalog, 'all').length, 6);
  assert.ok(filterGesamtausgabeExamsByProvider(catalog, 'telc').length >= 5);
  assert.equal(filterGesamtausgabeExamsByProvider(catalog, 'goethe').length, 6);
  assert.equal(filterGesamtausgabeExamsByProvider(catalog, 'oesd').length, 6);
});

test('toner-saving Print/PDF HTML export enforces watermark, pure white background, and strict solution gating', () => {
  const sampleExport = buildTonerSavingStudentPrintHtml({
    mode: 'band1-sample',
    hasCourseAccess: false,
  });
  assert.ok(sampleExport);
  assert.ok(sampleExport.html.includes('background: #ffffff'));
  assert.ok(sampleExport.html.includes(GESAMTAUSGABE_WATERMARK));
  assert.ok(sampleExport.html.includes('flag-bar'));
  assert.equal(sampleExport.html.includes('Kurzantwort:'), false);

  const examExport = buildTonerSavingStudentPrintHtml({
    mode: 'exam-module',
    level: 'B2',
    hasCourseAccess: false,
  });
  assert.ok(examExport);
  assert.ok(examExport.html.includes(GESAMTAUSGABE_WATERMARK));
  assert.ok(examExport.html.includes('B2'));

  assert.equal(
    buildTonerSavingStudentPrintHtml({
      mode: 'solution-sheet',
      chapterNumber: 1,
      hasCourseAccess: false,
    }),
    null
  );

  const unlockedSolutionExport = buildTonerSavingStudentPrintHtml({
    mode: 'solution-sheet',
    chapterNumber: 10,
    hasCourseAccess: true,
  });
  assert.ok(unlockedSolutionExport);
  assert.ok(unlockedSolutionExport.html.includes('Kurzantwort:'));
  assert.ok(unlockedSolutionExport.html.includes('Grammatikbegründung:'));
  assert.ok(unlockedSolutionExport.html.includes('Häufigster Fehler:'));
  assert.ok(unlockedSolutionExport.html.includes(GESAMTAUSGABE_WATERMARK));
});
