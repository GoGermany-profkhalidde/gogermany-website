import assert from 'node:assert/strict';
import test from 'node:test';
import {
  MAX_TRANSLATABLE_CHARS,
  TRANSLATION_LANG_TABS,
  buildTranslationCacheKey,
  computePopoverPosition,
  getGermanArticleTone,
  isSingleWordOrShortPhrase,
  isTranslatableSelection,
  normalizeSelectedText,
  shouldActivateSelectionTranslate,
} from './selectionTranslateLogic.ts';

test('normalizeSelectedText collapses whitespace, strips zero-width chars, and caps length', () => {
  assert.equal(normalizeSelectedText('  die\u200B   Prüfung \n beginnt  '), 'die Prüfung beginnt');
  const veryLong = 'Wort '.repeat(200);
  assert.ok(normalizeSelectedText(veryLong).length <= MAX_TRANSLATABLE_CHARS);
});

test('isTranslatableSelection accepts German words/sentences and rejects numbers, punctuation, or empty strings', () => {
  assert.equal(isTranslatableSelection('Bewerbung'), true);
  assert.equal(isTranslatableSelection('Straße'), true);
  assert.equal(isTranslatableSelection('Übung macht den Meister.'), true);
  assert.equal(isTranslatableSelection('   '), false);
  assert.equal(isTranslatableSelection('12345'), false);
  assert.equal(isTranslatableSelection('... — !?'), false);
});

test('isSingleWordOrShortPhrase detects 1-3 word phrases vs longer sentences', () => {
  assert.equal(isSingleWordOrShortPhrase('Vertrag'), true);
  assert.equal(isSingleWordOrShortPhrase('der Ausbildungsvertrag'), true);
  assert.equal(isSingleWordOrShortPhrase('auf keinen Fall'), true);
  assert.equal(
    isSingleWordOrShortPhrase('Ich möchte mich um einen Ausbildungsplatz bewerben.'),
    false
  );
});

test('shouldActivateSelectionTranslate pauses automatically during real exam simulation', () => {
  assert.equal(
    shouldActivateSelectionTranslate({ userEnabled: true, examSimulationPaused: false }),
    true
  );
  assert.equal(
    shouldActivateSelectionTranslate({ userEnabled: true, examSimulationPaused: true }),
    false
  );
  assert.equal(
    shouldActivateSelectionTranslate({ userEnabled: false, examSimulationPaused: false }),
    false
  );
  assert.equal(
    shouldActivateSelectionTranslate({ userEnabled: false, examSimulationPaused: true }),
    false
  );
});

test('computePopoverPosition keeps popover inside mobile and desktop viewports and flips cleanly above/below', () => {
  // Plenty of space below
  const below = computePopoverPosition(
    { top: 120, bottom: 145, left: 200, width: 100 },
    { width: 1440, height: 900 },
    { width: 340, height: 220 }
  );
  assert.equal(below.placement, 'below');
  assert.equal(below.top, 155);
  assert.ok(below.left >= 12 && below.left + 340 <= 1440 - 12);

  // Near bottom of mobile viewport -> flips above selection
  const above = computePopoverPosition(
    { top: 680, bottom: 705, left: 320, width: 60 },
    { width: 390, height: 844 },
    { width: 340, height: 220 }
  );
  assert.equal(above.placement, 'above');
  assert.ok(above.top < 680);
  assert.ok(above.left >= 12);
  assert.ok(above.left + 340 <= 390 - 12);
});

test('buildTranslationCacheKey normalizes case and whitespace per target language', () => {
  assert.equal(buildTranslationCacheKey('  Die  Aufgabe ', 'ar'), 'ar::die aufgabe');
  assert.equal(buildTranslationCacheKey('die Aufgabe', 'fr'), 'fr::die aufgabe');
});

test('getGermanArticleTone classifies der/die/das/plural cleanly and TRANSLATION_LANG_TABS includes ar/fr/en', () => {
  assert.equal(getGermanArticleTone('der'), 'der');
  assert.equal(getGermanArticleTone('Die'), 'die');
  assert.equal(getGermanArticleTone('das'), 'das');
  assert.equal(getGermanArticleTone('die (Pl.)'), 'plural');
  assert.equal(getGermanArticleTone(''), null);

  assert.deepEqual(
    TRANSLATION_LANG_TABS.map((t) => t.code),
    ['ar', 'fr', 'en']
  );
});
