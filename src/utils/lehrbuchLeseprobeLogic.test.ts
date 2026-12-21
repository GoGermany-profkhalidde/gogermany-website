import assert from 'node:assert/strict';
import test from 'node:test';
import { LEHRBUCH_BAND_1_A1 } from '../data/lehrbuchA1';
import { isDirectUrlAllowedForUser } from './freemiumAccessLogic';
import {
  buildPublicLeseprobeBook,
  isLeseprobeUrlTarget,
  LESEPROBE_AUTHOR,
  LESEPROBE_BOOK_TITLE,
  LESEPROBE_CTA_HEADLINE,
  LESEPROBE_DOMAIN,
  LESEPROBE_SOLUTION_LOCK_NOTICE,
} from './lehrbuchLeseprobeLogic';

test('buildPublicLeseprobeBook builds Band 1 (A1) Chapters 1–3 with publisher metadata and sequential pages', () => {
  const book = buildPublicLeseprobeBook();

  assert.equal(book.title, LESEPROBE_BOOK_TITLE);
  assert.equal(book.author, LESEPROBE_AUTHOR);
  assert.equal(book.domain, LESEPROBE_DOMAIN);
  assert.equal(book.solutionLockNotice, LESEPROBE_SOLUTION_LOCK_NOTICE);
  assert.equal(book.ctaHeadline, LESEPROBE_CTA_HEADLINE);
  assert.equal(book.chapters.length, 3);

  assert.deepEqual(
    book.chapters.map((c) => c.chapterNumber),
    [1, 2, 3]
  );

  // Sequential printed page numbering: Cover 1, TOC 2, Kap 1 (3-4), Kap 2 (5-6), Kap 3 (7-8), CTA 9
  assert.equal(book.coverPage, 1);
  assert.equal(book.tocPage, 2);
  assert.deepEqual(
    book.chapters.map((c) => [c.startPage, c.exercisePage]),
    [
      [3, 4],
      [5, 6],
      [7, 8],
    ]
  );
  assert.equal(book.ctaPage, 9);
  assert.equal(book.totalPages, 9);
});

test('every Leseprobe chapter includes all 5 Bausteine A–E including Darija bridge and RTL vocab notes', () => {
  const book = buildPublicLeseprobeBook();

  for (const ch of book.chapters) {
    assert.ok(ch.introDe.length > 20, `Chapter ${ch.chapterNumber} introDe present`);
    assert.ok(ch.introAr.length > 10, `Chapter ${ch.chapterNumber} introAr present`);
    assert.ok(ch.darijaBridgeAr.includes('بالدارجة'), `Chapter ${ch.chapterNumber} Darija bridge present`);
    assert.ok(ch.dialogue.length >= 4, `Chapter ${ch.chapterNumber} dialogue has lines`);
    assert.ok(ch.vocabulary.length >= 6, `Chapter ${ch.chapterNumber} vocab table populated`);
    for (const row of ch.vocabulary) {
      assert.ok(row.ar.trim().length > 0, `Vocab "${row.term}" has Arabic`);
      assert.ok(row.darija.trim().length > 0, `Vocab "${row.term}" has Darija`);
    }
    assert.ok(ch.grammarTable.rows.length >= 4, `Chapter ${ch.chapterNumber} grammar table present`);
    assert.equal(ch.totalExercises, 20, `Chapter ${ch.chapterNumber} has 20 student tasks`);
    assert.ok(ch.examBridge.speakingTaskDe.length > 10, `Chapter ${ch.chapterNumber} speaking task present`);
    assert.ok(ch.examBridge.writingTaskDe.length > 10, `Chapter ${ch.chapterNumber} writing task present`);
  }
});

test('strict zero-solution guarantee: NO answer or explanation keys or strings leak into public Leseprobe data', () => {
  const book = buildPublicLeseprobeBook();
  const serialized = JSON.stringify(book);

  assert.equal(serialized.includes('"answer"'), false, 'No "answer" property may exist in public Leseprobe');
  assert.equal(
    serialized.includes('"explanation"'),
    false,
    'No "explanation" property may exist in public Leseprobe'
  );

  const exercisesSerialized = JSON.stringify(book.chapters.map((c) => c.exercises));

  // Verify specific known explanations & sentence answers from Chapters 1-3 are completely absent
  const sourceChapters = LEHRBUCH_BAND_1_A1.chapters.slice(0, 3);
  for (const srcChapter of sourceChapters) {
    for (const block of srcChapter.exerciseBlocks) {
      for (const item of block.items) {
        assert.equal(
          serialized.includes(item.explanation),
          false,
          `Explanation "${item.explanation}" leaked into public Leseprobe`
        );
        // For non-MC full-sentence answers (satzbau / fehlerkorrektur), ensure the solution sentence is absent from exercises
        if (!item.options && item.answer.length > 12) {
          assert.equal(
            exercisesSerialized.includes(item.answer),
            false,
            `Solution sentence "${item.answer}" leaked into public exercises`
          );
        }
      }
    }
  }
});

test('public Leseprobe URL routing works for guests without login', () => {
  assert.equal(isLeseprobeUrlTarget('?view=leseprobe', '/'), true);
  assert.equal(isLeseprobeUrlTarget('?view=lehrbuch-leseprobe', '/'), true);
  assert.equal(isLeseprobeUrlTarget('', '/leseprobe'), true);
  assert.equal(isLeseprobeUrlTarget('', '/leseprobe/'), true);
  assert.equal(isLeseprobeUrlTarget('', '/'), false);
  assert.equal(isLeseprobeUrlTarget('?view=dozenten-studio', '/'), false);

  const guestGuard = isDirectUrlAllowedForUser(new URLSearchParams('view=leseprobe'), null);
  assert.equal(guestGuard.allowed, true);
  assert.equal(guestGuard.blockedAreaLabel, null);
});
