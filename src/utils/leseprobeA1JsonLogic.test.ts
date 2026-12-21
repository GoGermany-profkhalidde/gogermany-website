import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { isDirectUrlAllowedForUser } from './freemiumAccessLogic';
import {
  getPublicLeseprobeA1Book,
  isLeseprobeA1RouteTarget,
  LESEPROBE_A1_CTA_TITLE,
  LESEPROBE_A1_PDF_HREF,
  parseAndStripBand1A1Json,
  type RawBand1A1Json,
} from './leseprobeA1JsonLogic';

function loadBand1A1JsonFixture(): RawBand1A1Json {
  const filePath = path.resolve(
    process.cwd(),
    'public/assets/aistudio/band1-a1-kap1-3_1a2afe7e.json'
  );
  return JSON.parse(fs.readFileSync(filePath, 'utf8')) as RawBand1A1Json;
}

test('getPublicLeseprobeA1Book matches band1-a1-kap1-3_1a2afe7e.json chapters 1–3 exactly (without solutions)', () => {
  const rawJson = loadBand1A1JsonFixture();
  const parsedFromFile = parseAndStripBand1A1Json(rawJson);
  const staticBook = getPublicLeseprobeA1Book();

  assert.deepEqual(staticBook, parsedFromFile);
  assert.equal(staticBook.chapters.length, 3);
  assert.deepEqual(
    staticBook.chapters.map((c) => c.title),
    ['Hallo & Willkommen', 'Zahlen, Uhrzeiten & Wochentage', 'Einkaufen & Preise']
  );
  assert.equal(staticBook.pdfDownloadHref, LESEPROBE_A1_PDF_HREF);
  assert.equal(staticBook.ctaTitle, LESEPROBE_A1_CTA_TITLE);
  assert.equal(staticBook.totalPages, 5);
});

test('strict zero-solution guarantee: NO answer keys or answer values leak into /leseprobe-a1 exercises', () => {
  const rawJson = loadBand1A1JsonFixture();
  const publicBook = parseAndStripBand1A1Json(rawJson);

  const fullSerialized = JSON.stringify(publicBook);
  assert.equal(fullSerialized.includes('"answer"'), false, 'No "answer" key allowed');

  const exercisesSerialized = JSON.stringify(publicBook.chapters.map((c) => c.exercises));
  for (const ch of publicBook.chapters) {
    for (const ex of ch.exercises) {
      assert.equal(Object.prototype.hasOwnProperty.call(ex, 'answer'), false);
    }
  }
  for (const ch of rawJson.chapters) {
    for (const ex of ch.d_exercises) {
      if (ex.answer && ex.answer.length >= 6) {
        assert.equal(
          exercisesSerialized.includes(ex.answer),
          false,
          `Exercise answer "${ex.answer}" leaked into public /leseprobe-a1 exercises`
        );
      }
    }
  }
});

test('/leseprobe-a1 route matcher and direct guest URL guard work cleanly', () => {
  assert.equal(isLeseprobeA1RouteTarget('', '/leseprobe-a1'), true);
  assert.equal(isLeseprobeA1RouteTarget('', '/leseprobe-a1/'), true);
  assert.equal(isLeseprobeA1RouteTarget('?view=leseprobe-a1', '/'), true);
  assert.equal(isLeseprobeA1RouteTarget('', '/leseprobe'), false);
  assert.equal(isLeseprobeA1RouteTarget('', '/'), false);

  const guard = isDirectUrlAllowedForUser(new URLSearchParams('view=leseprobe-a1'), null);
  assert.equal(guard.allowed, true);
  assert.equal(guard.blockedAreaLabel, null);
});
