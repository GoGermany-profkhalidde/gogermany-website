import assert from 'node:assert/strict';
import test from 'node:test';
import {
  createBlankCourseLesson,
  duplicateCourseLesson,
  escapeCsvCell,
  normalizeReviewStatus,
  parseCourseImportText,
  parseCourseLessonsFromCsv,
  parseCsvRows,
  parseDailyVocabImportText,
  serializeCourseLessonsToCsv,
  serializeDailyVocabSetsToCsv,
  serializeDailyVocabSetsToJson,
  syncSheetsToExercises,
  toggleReviewStatus,
} from './courseAuthorLogic.ts';
import { buildStarterA1VocabSet } from './dailyVocabLogic.ts';
import { serializeDozentenBackupJson } from './dozentenStudioLogic.ts';

test('reviewStatus helpers normalize and toggle cleanly between Entwurf (draft) and Geprüft – Freigegeben (approved)', () => {
  assert.equal(normalizeReviewStatus(undefined), 'draft');
  assert.equal(normalizeReviewStatus('Entwurf'), 'draft');
  assert.equal(normalizeReviewStatus('approved'), 'approved');
  assert.equal(normalizeReviewStatus('Geprüft – Freigegeben'), 'approved');
  assert.equal(toggleReviewStatus('draft'), 'approved');
  assert.equal(toggleReviewStatus('approved'), 'draft');
});

test('createBlankCourseLesson creates editable A1–B2 draft lessons with texts, tables, worksheet, and separate solutions', () => {
  for (const level of ['A1', 'A2', 'B1', 'B2'] as const) {
    const lesson = createBlankCourseLesson({
      level,
      title: `${level} Perfekt im Alltag`,
      topic: 'Perfekt',
    });
    assert.equal(lesson.level, level);
    assert.equal(lesson.reviewStatus, 'draft');
    assert.ok(lesson.lessonPart && lesson.lessonPart.introDe.length > 0);
    assert.ok(lesson.lessonPart && lesson.lessonPart.tables.length >= 1);
    assert.ok(lesson.sheets && lesson.sheets.length === 1);
    assert.equal(lesson.exercises.length, lesson.sheets[0].questions.length);
    assert.equal(lesson.exerciseCount, lesson.exercises.length);
  }
});

test('duplicateCourseLesson resets status to draft and creates a distinct lesson ID', () => {
  const original = createBlankCourseLesson({ level: 'B1', title: 'Konjunktiv II' });
  original.reviewStatus = 'approved';
  const copy = duplicateCourseLesson(original);
  assert.notEqual(copy.id, original.id);
  assert.equal(copy.reviewStatus, 'draft');
  assert.ok(copy.title.includes('(Kopie)'));
});

test('escapeCsvCell protects against CSV formula injection and parseCsvRows handles quoted multiline cells', () => {
  assert.equal(escapeCsvCell('=SUM(A1:A2)'), "'=SUM(A1:A2)");
  assert.equal(escapeCsvCell('+1+2'), "'+1+2");
  assert.equal(escapeCsvCell('Hallo; Welt'), '"Hallo; Welt"');

  const csv = 'col1;col2\r\n"Zeile 1\nZeile 2";"=1+1"\r\nNormal;"Mit ""Anführung"""';
  const rows = parseCsvRows(csv);
  assert.equal(rows.length, 3);
  assert.equal(rows[1][0], 'Zeile 1\nZeile 2');
  assert.equal(rows[2][1], 'Mit "Anführung"');
});

test('course lessons round-trip cleanly through both JSON and structured CSV preserving status, tables, worksheets, and solutions', () => {
  const a1 = createBlankCourseLesson({
    level: 'A1',
    title: 'A1 Artikel im Nominativ',
    topic: 'Artikel der/die/das',
  });
  a1.reviewStatus = 'approved';
  a1.lessonPart!.tables.push({
    title: 'Bestimmte Artikel',
    headers: ['Maskulin', 'Feminin', 'Neutrum'],
    rows: [['der Tisch', 'die Lampe', 'das Buch']],
  });
  a1.sheets![0].wordBank = ['der (1×)', 'die (1×)', 'das (1×)'];
  const syncedA1 = syncSheetsToExercises(a1);

  // JSON roundtrip
  const jsonText = serializeDozentenBackupJson([syncedA1]);
  const fromJson = parseCourseImportText(jsonText, 'meine-kurse.json');
  assert.equal(fromJson.length, 1);
  assert.equal(fromJson[0].level, 'A1');
  assert.equal(fromJson[0].reviewStatus, 'approved');
  assert.equal(fromJson[0].lessonPart?.tables.length, 2);
  assert.equal(fromJson[0].sheets?.[0].questions.length, 3);

  // CSV roundtrip
  const csvText = serializeCourseLessonsToCsv([syncedA1]);
  assert.ok(csvText.startsWith('\uFEFF'));
  const fromCsv = parseCourseImportText(csvText, 'meine-kurse.csv');
  assert.equal(fromCsv.length, 1);
  assert.equal(fromCsv[0].level, 'A1');
  assert.equal(fromCsv[0].reviewStatus, 'approved');
  assert.equal(fromCsv[0].title, 'A1 Artikel im Nominativ');
  assert.equal(fromCsv[0].lessonPart?.tables.length, 2);
  assert.equal(fromCsv[0].lessonPart?.tables[1].rows[0][2], 'das Buch');
  assert.equal(fromCsv[0].sheets?.[0].questions[0].answer, 'lerne');
  assert.equal(fromCsv[0].exercises.length, 3);
});

test('simple teacher CSV spreadsheets import directly into valid A1–B2 lessons', () => {
  const simpleCsv = [
    'level;title;prompt;answer;explanation;status',
    'B2;Passiv im Beruf;Der Bericht ______________ rechtzeitig fertiggestellt.;wird;Vorgangspassiv Präsens;approved',
    'B2;Passiv im Beruf;Die Unterlagen ______________ gestern verschickt.;wurden;Vorgangspassiv Präteritum;approved',
  ].join('\n');

  const lessons = parseCourseLessonsFromCsv(simpleCsv);
  assert.equal(lessons.length, 1);
  assert.equal(lessons[0].level, 'B2');
  assert.equal(lessons[0].reviewStatus, 'approved');
  assert.equal(lessons[0].sheets?.[0].questions.length, 2);
  assert.equal(lessons[0].exercises[1].answer, 'wurden');
});

test('daily vocab sets round-trip cleanly through JSON and CSV preserving reviewStatus and all 15 rows', () => {
  const starter = {
    ...buildStarterA1VocabSet(new Date(2026, 11, 20)),
    reviewStatus: 'approved' as const,
  };

  const json = serializeDailyVocabSetsToJson([starter]);
  const fromJson = parseDailyVocabImportText(json, 'a1-set.json');
  assert.equal(fromJson.length, 1);
  assert.equal(fromJson[0].reviewStatus, 'approved');
  assert.equal(fromJson[0].items.length, 15);

  const csv = serializeDailyVocabSetsToCsv([starter]);
  assert.ok(csv.startsWith('\uFEFF'));
  const fromCsv = parseDailyVocabImportText(csv, 'a1-set.csv');
  assert.equal(fromCsv.length, 1);
  assert.equal(fromCsv[0].level, 'A1');
  assert.equal(fromCsv[0].reviewStatus, 'approved');
  assert.equal(fromCsv[0].items.length, 15);
  assert.equal(fromCsv[0].items[0].arabic, 'الطاولة');
});

test('verben_2d4b33af.json structured grammar JSON imports cleanly into Eigene Kurse (A1–B2) with all tables, rules, worksheet, and solutions', async () => {
  const fs = await import('node:fs');
  const path = await import('node:path');
  const filePath = path.resolve(process.cwd(), 'public/assets/aistudio/verben_2d4b33af.json');
  const rawText = fs.readFileSync(filePath, 'utf8');

  const imported = parseCourseImportText(rawText, 'verben_2d4b33af.json');
  assert.equal(imported.length, 1);

  const lesson = imported[0];
  assert.equal(lesson.level, 'A1');
  assert.equal(lesson.reviewStatus, 'draft');
  assert.equal(lesson.topic, 'Verben');
  assert.ok(lesson.title.includes('Verben'));

  // All 6 core tables fit within sanitizeDozentenLesson cap (max 6)
  assert.equal(lesson.lessonPart?.tables.length, 6);
  assert.ok(lesson.lessonPart?.tables[0].title.includes('Aufbau der Verben'));
  assert.ok(lesson.lessonPart?.tables[3].title.includes('lernen'));
  assert.equal(lesson.lessonPart?.tables[3].rows.length, 6); // 3 singular + 3 plural
  assert.equal(lesson.lessonPart?.tables[5].rows.length, 13); // 13 overview topics

  // Rules, Merksätze, and Examples preserved
  assert.ok((lesson.lessonPart?.rules.length ?? 0) >= 6);
  assert.ok(lesson.lessonPart?.merksaetze.some((m) => m.includes('Kein Verb, kein Satz')));
  assert.ok((lesson.lessonPart?.examples.length ?? 0) >= 10);

  // Ready-to-print A4 worksheets + separate solutions
  assert.equal(lesson.sheets?.length, 2);
  assert.equal(lesson.sheets?.[0].questions.length, 10);
  assert.equal(lesson.sheets?.[1].questions.length, 8);
  assert.equal(lesson.exercises.length, 18);
  assert.equal(lesson.exerciseCount, 18);

  // Also round-trips cleanly through CSV export/re-import
  const csv = serializeCourseLessonsToCsv([lesson]);
  const reimported = parseCourseImportText(csv, 'verben-export.csv');
  assert.equal(reimported.length, 1);
  assert.equal(reimported[0].lessonPart?.tables.length, 6);
  assert.equal(reimported[0].exercises.length, 18);
});

test('zeitformen_32532e45.json course imports cleanly into Eigene Kurse (B1) with all 6 tenses, 6 tables, 17 exercises, and CSV roundtrip', async () => {
  const fs = await import('node:fs');
  const path = await import('node:path');
  const filePath = path.resolve(process.cwd(), 'public/assets/aistudio/zeitformen_32532e45.json');
  const rawText = fs.readFileSync(filePath, 'utf8');

  const imported = parseCourseImportText(rawText, 'zeitformen_32532e45.json');
  assert.equal(imported.length, 1);

  const lesson = imported[0];
  assert.equal(lesson.id, 'kurs_b1_zeitformen_32532e45');
  assert.equal(lesson.level, 'B1');
  assert.equal(lesson.reviewStatus, 'draft');
  assert.equal(lesson.topic, 'Zeitformen / Tempus');
  assert.equal(lesson.lessonPart?.tables.length, 6);
  assert.equal(lesson.lessonPart?.rules.length, 6);
  assert.equal(lesson.lessonPart?.merksaetze.length, 5);
  assert.equal(lesson.sheets?.length, 2);
  assert.equal(lesson.sheets?.[0].questions.length, 10);
  assert.equal(lesson.sheets?.[1].questions.length, 7);
  assert.equal(lesson.exercises.length, 17);
  assert.equal(lesson.exerciseCount, 17);

  // CSV roundtrip preserves status, tables, and all 17 tasks + separate solutions
  const csv = serializeCourseLessonsToCsv([lesson]);
  const reimported = parseCourseImportText(csv, 'zeitformen-export.csv');
  assert.equal(reimported.length, 1);
  assert.equal(reimported[0].level, 'B1');
  assert.equal(reimported[0].lessonPart?.tables.length, 6);
  assert.equal(reimported[0].exercises.length, 17);
});

test('band1-a1-kap1-3_1a2afe7e.json compact Band JSON imports cleanly into Eigene Kurse (A1) with all 3 chapters, 3 tables, and 11 exercises', async () => {
  const fs = await import('node:fs');
  const path = await import('node:path');
  const filePath = path.resolve(
    process.cwd(),
    'public/assets/aistudio/band1-a1-kap1-3_1a2afe7e.json'
  );
  const rawText = fs.readFileSync(filePath, 'utf8');

  const imported = parseCourseImportText(rawText, 'band1-a1-kap1-3_1a2afe7e.json');
  assert.equal(imported.length, 1);

  const lesson = imported[0];
  assert.equal(lesson.level, 'A1');
  assert.equal(lesson.topic, 'Einstieg in die deutsche Sprache');
  assert.equal(lesson.lessonPart?.rules.length, 3);
  assert.equal(lesson.lessonPart?.tables.length, 3);
  assert.equal(lesson.sheets?.length, 3);
  assert.equal(lesson.exercises.length, 11);
  assert.equal(lesson.exerciseCount, 11);

  const csv = serializeCourseLessonsToCsv([lesson]);
  const reimported = parseCourseImportText(csv, 'band1-export.csv');
  assert.equal(reimported.length, 1);
  assert.equal(reimported[0].exercises.length, 11);
});

test('band1-a1-kap4-6_62dc2a82.json imports cleanly into Eigene Kurse (A1) with title Kap. 4–6 and all 10 exercises', async () => {
  const fs = await import('node:fs');
  const path = await import('node:path');
  const filePath = path.resolve(
    process.cwd(),
    'public/assets/aistudio/band1-a1-kap4-6_62dc2a82.json'
  );
  const rawText = fs.readFileSync(filePath, 'utf8');

  const imported = parseCourseImportText(rawText, 'band1-a1-kap4-6_62dc2a82.json');
  assert.equal(imported.length, 1);

  const lesson = imported[0];
  assert.equal(lesson.level, 'A1');
  assert.match(lesson.title, /Kap\. 4–6/);
  assert.equal(lesson.lessonPart?.tables.length, 3);
  assert.equal(lesson.sheets?.length, 3);
  assert.equal(lesson.exercises.length, 10);
});

test('band2-a2-kap1-5_0b644ae5.json imports into Eigene Kurse (A2) preserving all 5 chapters, 5 tables, and 12/12 exercises within the 4-sheet Firestore limit', async () => {
  const fs = await import('node:fs');
  const path = await import('node:path');
  const { sanitizeDozentenLesson } = await import('./dozentenStudioLogic.ts');
  const rawText = fs.readFileSync(
    path.resolve(process.cwd(), 'public/assets/aistudio/band2-a2-kap1-5_0b644ae5.json'),
    'utf8'
  );

  const imported = parseCourseImportText(rawText, 'band2-a2-kap1-5_0b644ae5.json');
  assert.equal(imported.length, 1);

  const lesson = imported[0];
  assert.equal(lesson.level, 'A2');
  assert.match(lesson.title, /Kap\. 1–5/);
  assert.equal(lesson.lessonPart?.tables.length, 5);
  assert.equal(lesson.sheets?.length, 4);
  assert.equal(lesson.exercises.length, 12);
  assert.equal(lesson.exerciseCount, 12);

  // Verify zero exercises are dropped when sanitized for LocalStorage/Firestore persistence
  const sanitized = sanitizeDozentenLesson(lesson as unknown as Record<string, unknown>, {
    id: lesson.id,
    topic: lesson.topic,
    categoryLabel: lesson.categoryLabel,
    level: lesson.level,
    supportLang: lesson.supportLang,
    includeLesson: true,
    includeExercises: true,
    includeSolutions: true,
    exerciseCount: lesson.exerciseCount,
    exerciseTypes: lesson.exerciseTypes,
  });
  assert.equal(sanitized.sheets?.length, 4);
  assert.equal(sanitized.exercises.length, 12);

  // CSV roundtrip keeps all 12 tasks
  const csv = serializeCourseLessonsToCsv([lesson]);
  const reimported = parseCourseImportText(csv, 'band2-a2-export.csv');
  assert.equal(reimported.length, 1);
  assert.equal(reimported[0].exercises.length, 12);
});

test('band3-b1-export_df78468e.json and band4-b2-export_00aa3480.json import cleanly into Eigene Kurse (B1 & B2) with exact chapter labels and exercises', async () => {
  const fs = await import('node:fs');
  const path = await import('node:path');

  const b1Text = fs.readFileSync(
    path.resolve(process.cwd(), 'public/assets/aistudio/band3-b1-export_df78468e.json'),
    'utf8'
  );
  const b1Lessons = parseCourseImportText(b1Text, 'band3-b1-export_df78468e.json');
  assert.equal(b1Lessons.length, 1);
  assert.equal(b1Lessons[0].level, 'B1');
  assert.match(b1Lessons[0].title, /Kap\. 5\)/);
  assert.equal(b1Lessons[0].sheets?.length, 1);
  assert.equal(b1Lessons[0].exercises.length, 3);

  const b2Text = fs.readFileSync(
    path.resolve(process.cwd(), 'public/assets/aistudio/band4-b2-export_00aa3480.json'),
    'utf8'
  );
  const b2Lessons = parseCourseImportText(b2Text, 'band4-b2-export_00aa3480.json');
  assert.equal(b2Lessons.length, 1);
  assert.equal(b2Lessons[0].level, 'B2');
  assert.match(b2Lessons[0].title, /Kap\. 3\)/);
  assert.equal(b2Lessons[0].sheets?.length, 1);
  assert.equal(b2Lessons[0].exercises.length, 2);
});

test('full Band 3 (band3-b1-kap1-10_55bc3e4b.json) & Band 4 (band4-b2-kap1-8_8c511b05.json) import cleanly into Eigene Kurse preserving 100% of vocab rows and exercises through sanitization', async () => {
  const fs = await import('node:fs');
  const path = await import('node:path');
  const { sanitizeDozentenLesson } = await import('./dozentenStudioLogic.ts');

  const b1Raw = fs.readFileSync(
    path.resolve(process.cwd(), 'public/assets/aistudio/band3-b1-kap1-10_55bc3e4b.json'),
    'utf8'
  );
  const b1Lesson = parseCourseImportText(b1Raw, 'band3-b1-kap1-10_55bc3e4b.json')[0];
  assert.equal(b1Lesson.level, 'B1');
  assert.match(b1Lesson.title, /Kap\. 1–10\)/);
  assert.equal(b1Lesson.sheets?.length, 4);
  assert.equal(b1Lesson.exercises.length, 14);
  assert.equal(b1Lesson.lessonPart?.tables.length, 1);
  assert.equal(b1Lesson.lessonPart?.tables[0].rows.length, 20);

  const b1Sanitized = sanitizeDozentenLesson(b1Lesson as unknown as Record<string, unknown>, {
    id: b1Lesson.id,
    topic: b1Lesson.topic,
    categoryLabel: b1Lesson.categoryLabel,
    level: b1Lesson.level,
    supportLang: b1Lesson.supportLang,
    includeLesson: true,
    includeExercises: true,
    includeSolutions: true,
    exerciseCount: b1Lesson.exerciseCount,
    exerciseTypes: b1Lesson.exerciseTypes,
  });
  assert.equal(b1Sanitized.sheets?.length, 4);
  assert.equal(b1Sanitized.exercises.length, 14);
  assert.equal(b1Sanitized.lessonPart?.tables[0].rows.length, 20);

  const b2Raw = fs.readFileSync(
    path.resolve(process.cwd(), 'public/assets/aistudio/band4-b2-kap1-8_8c511b05.json'),
    'utf8'
  );
  const b2Lesson = parseCourseImportText(b2Raw, 'band4-b2-kap1-8_8c511b05.json')[0];
  assert.equal(b2Lesson.level, 'B2');
  assert.match(b2Lesson.title, /Kap\. 1–8\)/);
  assert.equal(b2Lesson.sheets?.length, 4);
  assert.equal(b2Lesson.exercises.length, 9);
  assert.equal(b2Lesson.lessonPart?.tables.length, 1);
  assert.equal(b2Lesson.lessonPart?.tables[0].rows.length, 16);

  const b2Sanitized = sanitizeDozentenLesson(b2Lesson as unknown as Record<string, unknown>, {
    id: b2Lesson.id,
    topic: b2Lesson.topic,
    categoryLabel: b2Lesson.categoryLabel,
    level: b2Lesson.level,
    supportLang: b2Lesson.supportLang,
    includeLesson: true,
    includeExercises: true,
    includeSolutions: true,
    exerciseCount: b2Lesson.exerciseCount,
    exerciseTypes: b2Lesson.exerciseTypes,
  });
  assert.equal(b2Sanitized.sheets?.length, 4);
  assert.equal(b2Sanitized.exercises.length, 9);
  assert.equal(b2Sanitized.lessonPart?.tables[0].rows.length, 16);

  // CSV roundtrip preserves every exercise for both full bands
  const csv = serializeCourseLessonsToCsv([b1Lesson, b2Lesson]);
  const reimported = parseCourseImportText(csv, 'b1-b2-full-export.csv');
  assert.equal(reimported.length, 2);
  assert.equal(reimported[0].exercises.length, 14);
  assert.equal(reimported[1].exercises.length, 9);
});

test('full Band 5 (band5-c1-kap1-6_4e5edcd2.json) & Band 6 (band6-c2-kap1-5_c7f011e5.json) import cleanly into Eigene Kurse preserving all tables and exercises through sanitization', async () => {
  const fs = await import('node:fs');
  const path = await import('node:path');
  const { sanitizeDozentenLesson } = await import('./dozentenStudioLogic.ts');

  const c1Raw = fs.readFileSync(
    path.resolve(process.cwd(), 'public/assets/aistudio/band5-c1-kap1-6_4e5edcd2.json'),
    'utf8'
  );
  const c1Lesson = parseCourseImportText(c1Raw, 'band5-c1-kap1-6_4e5edcd2.json')[0];
  assert.equal(c1Lesson.level, 'C1');
  assert.match(c1Lesson.title, /Kap\. 1–6\)/);
  assert.equal(c1Lesson.sheets?.length, 4);
  assert.equal(c1Lesson.exercises.length, 9);
  assert.equal(c1Lesson.lessonPart?.tables.length, 6);

  const c1Sanitized = sanitizeDozentenLesson(c1Lesson as unknown as Record<string, unknown>, {
    id: c1Lesson.id,
    topic: c1Lesson.topic,
    categoryLabel: c1Lesson.categoryLabel,
    level: c1Lesson.level,
    supportLang: c1Lesson.supportLang,
    includeLesson: true,
    includeExercises: true,
    includeSolutions: true,
    exerciseCount: c1Lesson.exerciseCount,
    exerciseTypes: c1Lesson.exerciseTypes,
  });
  assert.equal(c1Sanitized.level, 'C1');
  assert.equal(c1Sanitized.sheets?.length, 4);
  assert.equal(c1Sanitized.exercises.length, 9);
  assert.equal(c1Sanitized.lessonPart?.tables.length, 6);

  const c2Raw = fs.readFileSync(
    path.resolve(process.cwd(), 'public/assets/aistudio/band6-c2-kap1-5_c7f011e5.json'),
    'utf8'
  );
  const c2Lesson = parseCourseImportText(c2Raw, 'band6-c2-kap1-5_c7f011e5.json')[0];
  assert.equal(c2Lesson.level, 'C2');
  assert.match(c2Lesson.title, /Kap\. 1–5\)/);
  assert.equal(c2Lesson.sheets?.length, 4);
  assert.equal(c2Lesson.exercises.length, 5);
  assert.equal(c2Lesson.lessonPart?.tables.length, 5);

  const c2Sanitized = sanitizeDozentenLesson(c2Lesson as unknown as Record<string, unknown>, {
    id: c2Lesson.id,
    topic: c2Lesson.topic,
    categoryLabel: c2Lesson.categoryLabel,
    level: c2Lesson.level,
    supportLang: c2Lesson.supportLang,
    includeLesson: true,
    includeExercises: true,
    includeSolutions: true,
    exerciseCount: c2Lesson.exerciseCount,
    exerciseTypes: c2Lesson.exerciseTypes,
  });
  assert.equal(c2Sanitized.level, 'C2');
  assert.equal(c2Sanitized.sheets?.length, 4);
  assert.equal(c2Sanitized.exercises.length, 5);
  assert.equal(c2Sanitized.lessonPart?.tables.length, 5);

  const csv = serializeCourseLessonsToCsv([c1Lesson, c2Lesson]);
  const reimported = parseCourseImportText(csv, 'c1-c2-full-export.csv');
  assert.equal(reimported.length, 2);
  assert.equal(reimported[0].level, 'C1');
  assert.equal(reimported[0].exercises.length, 9);
  assert.equal(reimported[1].level, 'C2');
  assert.equal(reimported[1].exercises.length, 5);
});

test('band3-b1-erweitert-60-aufgaben_dc672ec3.json imports cleanly into Eigene Kurse preserving all 60 exercises and 3 vocab tables', async () => {
  const fs = await import('node:fs');
  const path = await import('node:path');
  const { sanitizeDozentenLesson } = await import('./dozentenStudioLogic.ts');

  const raw = fs.readFileSync(
    path.resolve(
      process.cwd(),
      'public/assets/aistudio/band3-b1-erweitert-60-aufgaben_dc672ec3.json'
    ),
    'utf8'
  );
  const lesson = parseCourseImportText(raw, 'band3-b1-erweitert-60-aufgaben_dc672ec3.json')[0];
  assert.equal(lesson.level, 'B1');
  assert.match(lesson.title, /Erweiterte Master-Ausgabe/);
  assert.equal(lesson.exercises.length, 60);
  assert.equal(lesson.lessonPart?.tables.length, 3);

  const sanitized = sanitizeDozentenLesson(lesson as unknown as Record<string, unknown>, {
    id: lesson.id,
    topic: lesson.topic,
    categoryLabel: lesson.categoryLabel,
    level: lesson.level,
    supportLang: lesson.supportLang,
    includeLesson: true,
    includeExercises: true,
    includeSolutions: true,
    exerciseCount: lesson.exerciseCount,
    exerciseTypes: lesson.exerciseTypes,
  });
  assert.equal(sanitized.level, 'B1');
  assert.equal(sanitized.exercises.length, 60);
  assert.equal(sanitized.lessonPart?.tables.length, 3);
  assert.equal(sanitized.sheets?.length, 3);
});




