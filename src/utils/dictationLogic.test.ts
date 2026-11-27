import assert from 'node:assert/strict';
import test from 'node:test';
import { STARTER_DICTATIONS } from '../data/starterDictations';
import {
  DICTATION_NORMAL_RATE,
  DICTATION_SLOW_RATE,
  evaluateDictationAttempt,
  GERMAN_SPECIAL_CHARS,
  insertCharAtSelection,
  slugifyDictationId,
  splitDictationIntoSentences,
  tokenizeDictationWords,
  validateAndNormalizeDictation,
} from './dictationLogic';

test('STARTER_DICTATIONS contains all 8 required offline dictations (2x A1, 2x A2, 2x B1, 2x B2)', () => {
  assert.equal(STARTER_DICTATIONS.length, 8);
  for (const level of ['A1', 'A2', 'B1', 'B2'] as const) {
    const items = STARTER_DICTATIONS.filter((d) => d.level === level);
    assert.equal(items.length, 2, `Expected 2 starter dictations for ${level}`);
  }
  const titles = STARTER_DICTATIONS.map((d) => d.titleDe);
  assert.ok(titles.includes('Mein Tag und meine Familie'));
  assert.ok(titles.includes('Einkaufen auf dem Markt'));
  assert.ok(titles.includes('Ein Termin beim Arzt'));
  assert.ok(titles.includes('Meine Wohnung und Nachbarn'));
  assert.ok(titles.includes('Bewerbung um einen Ausbildungsplatz'));
  assert.ok(titles.includes('Ein Brief an die Behörde'));
  assert.ok(titles.includes('Arbeiten und Leben in Deutschland'));
  assert.ok(titles.includes('Digitalisierung und Berufswelt'));

  for (const item of STARTER_DICTATIONS) {
    assert.ok(splitDictationIntoSentences(item.germanText).length >= 3);
    assert.ok(item.arabicTranslation.trim().length > 20);
    assert.ok(item.tipDe.trim().length > 20);
    assert.ok(item.tipAr.trim().length > 20);
  }
});

test('evaluateDictationAttempt scores 100% on exact match ignoring trailing punctuation differences', () => {
  const original = 'Hallo, ich heiße Karim und wohne in München.';
  const student = 'Hallo ich heiße Karim und wohne in München';
  const result = evaluateDictationAttempt(original, student);

  assert.equal(result.percentage, 100);
  assert.equal(result.totalExpectedWords, 8);
  assert.equal(result.correctWords, 8);
  assert.equal(result.caseErrors, 0);
  assert.equal(result.spellingErrors, 0);
  assert.equal(result.missingWords, 0);
  assert.equal(result.extraWords, 0);
});

test('evaluateDictationAttempt distinguishes capitalization errors (haus -> Haus) from spelling errors and skipped words without cascading', () => {
  const original = 'Ich gehe heute in das große Haus in München.';
  const student = 'Ich gehe in das grose haus in München.';
  const result = evaluateDictationAttempt(original, student);

  assert.equal(result.totalExpectedWords, 9);
  assert.equal(result.correctWords, 6); // Ich, gehe, in, das, in, München
  assert.equal(result.missingWords, 1); // heute
  assert.equal(result.spellingErrors, 1); // grose -> große
  assert.equal(result.caseErrors, 1); // haus -> Haus
  assert.equal(result.extraWords, 0);
  assert.equal(result.percentage, 67);

  const missingItem = result.items.find((i) => i.status === 'missing');
  assert.equal(missingItem?.expected, 'heute');

  const spellingItem = result.items.find((i) => i.status === 'spelling-error');
  assert.equal(spellingItem?.actual, 'grose');
  assert.equal(spellingItem?.expected, 'große');

  const caseItem = result.items.find((i) => i.status === 'case-error');
  assert.equal(caseItem?.actual, 'haus');
  assert.equal(caseItem?.expected, 'Haus');
});

test('evaluateDictationAttempt flags extra words and prevents 100% score when extra words are injected', () => {
  const original = 'Guten Tag Frau Weber.';
  const student = 'Guten Tag sehr liebe Frau Weber.';
  const result = evaluateDictationAttempt(original, student);

  assert.equal(result.correctWords, 4);
  assert.equal(result.extraWords, 2);
  assert.ok(result.percentage < 100);
});

test('splitDictationIntoSentences preserves German abbreviations and splits cleanly', () => {
  const sentences = splitDictationIntoSentences(
    'Dr. Weber kommt um 10 Uhr. Ich kaufe z. B. Obst und Gemüse! Kommst du mit?'
  );
  assert.equal(sentences.length, 3);
  assert.equal(sentences[0], 'Dr. Weber kommt um 10 Uhr.');
  assert.equal(sentences[1], 'Ich kaufe z. B. Obst und Gemüse!');
  assert.equal(sentences[2], 'Kommst du mit?');
});

test('insertCharAtSelection inserts German umlauts and ß at exact cursor position', () => {
  assert.deepEqual([...GERMAN_SPECIAL_CHARS], ['ä', 'ö', 'ü', 'Ä', 'Ö', 'Ü', 'ß']);
  assert.equal(DICTATION_NORMAL_RATE, 0.95);
  assert.equal(DICTATION_SLOW_RATE, 0.75);

  const inserted = insertCharAtSelection('Ich heie Karim', 'ß', 7, 7);
  assert.equal(inserted.nextValue, 'Ich heiße Karim');
  assert.equal(inserted.nextCursor, 8);

  const replaced = insertCharAtSelection('Muenchen', 'ü', 1, 3);
  assert.equal(replaced.nextValue, 'München');
  assert.equal(replaced.nextCursor, 2);
});

test('tokenizeDictationWords and validateAndNormalizeDictation sanitize custom dictations safely', () => {
  assert.deepEqual(tokenizeDictationWords('„Hallo“, sagte E-Mail-Support!'), [
    'Hallo',
    'sagte',
    'E-Mail-Support',
  ]);
  assert.match(slugifyDictationId('Bewerbung & Büro-Übung'), /^diktat-bewerbung-buero-uebung-[a-z0-9]{4}$/);

  const normalized = validateAndNormalizeDictation({
    level: 'C1',
    titleDe: 'Wissenschaft & Gesellschaft',
    titleAr: 'العلم والمجتمع',
    germanText: 'Die Forschung entwickelt sich rasant weiter.',
    arabicTranslation: 'يتطور البحث العلمي بسرعة كبيرة.',
    customAudioDataUrl: 'javascript:alert(1)',
  });
  assert.equal(normalized.level, 'C1');
  assert.equal(normalized.customAudioDataUrl, undefined);
});
