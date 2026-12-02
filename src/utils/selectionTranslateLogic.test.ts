import assert from 'node:assert/strict';
import test from 'node:test';
import {
  evaluateProtectedKeyEvent,
  shouldBlockContentProtectionEvent,
} from './contentProtectionLogic';
import {
  TRANSLATION_LANG_TABS,
  buildTranslationCacheKey,
  computePopoverPosition,
  getGermanArticleTone,
  isSingleWordOrShortPhrase,
  isTranslatableSelection,
  normalizeSelectedText,
  shouldActivateSelectionTranslate,
} from './selectionTranslateLogic';

test('normalizeSelectedText collapses whitespace, strips zero-width chars, and caps length', () => {
  assert.equal(normalizeSelectedText('  Guten\u200B   Morgen \n  Deutschland  '), 'Guten Morgen Deutschland');
  assert.equal(normalizeSelectedText('   '), '');
  const longText = 'A'.repeat(500);
  assert.equal(normalizeSelectedText(longText).length, 380);
});

test('isTranslatableSelection accepts German words/sentences and rejects numbers, Arabic-only UI labels, or symbols', () => {
  assert.equal(isTranslatableSelection('Ausbildung'), true);
  assert.equal(isTranslatableSelection('Ich möchte mich bewerben.'), true);
  assert.equal(isTranslatableSelection('Öl'), true);
  assert.equal(isTranslatableSelection('12345'), false);
  assert.equal(isTranslatableSelection('مرحباً بك'), false);
  assert.equal(isTranslatableSelection('a'), false);
  assert.equal(isTranslatableSelection('...'), false);
});

test('isSingleWordOrShortPhrase distinguishes words/phrases from full sentences', () => {
  assert.equal(isSingleWordOrShortPhrase('Ausbildungsvertrag'), true);
  assert.equal(isSingleWordOrShortPhrase('sich bewerben'), true);
  assert.equal(isSingleWordOrShortPhrase('in Frage stellen'), true);
  assert.equal(isSingleWordOrShortPhrase('Guten Tag.'), false);
  assert.equal(isSingleWordOrShortPhrase('Ich lerne jeden Tag Deutsch für die Prüfung'), false);
});

test('shouldActivateSelectionTranslate pauses automatically during real exam simulations', () => {
  assert.equal(shouldActivateSelectionTranslate({ examSimulationPaused: false }), true);
  assert.equal(shouldActivateSelectionTranslate({ examSimulationPaused: true }), false);
});

test('computePopoverPosition keeps popover inside desktop and mobile viewports', () => {
  const below = computePopoverPosition(
    { top: 120, bottom: 144, left: 400, width: 120 },
    { width: 1440, height: 900 },
    { width: 350, height: 260 }
  );
  assert.equal(below.placement, 'below');
  assert.ok(below.top >= 150);

  const above = computePopoverPosition(
    { top: 760, bottom: 785, left: 20, width: 80 },
    { width: 390, height: 844 },
    { width: 350, height: 260 }
  );
  assert.equal(above.placement, 'above');
  assert.ok(above.left >= 12);
  assert.ok(above.left + 350 <= 390 - 12);
});

test('buildTranslationCacheKey normalizes whitespace and casing per language', () => {
  assert.equal(
    buildTranslationCacheKey('  Die  Ausbildung ', 'ar'),
    buildTranslationCacheKey('die ausbildung', 'ar')
  );
  assert.notEqual(
    buildTranslationCacheKey('Ausbildung', 'ar'),
    buildTranslationCacheKey('Ausbildung', 'fr')
  );
});

test('TRANSLATION_LANG_TABS provides Arabic (default) and French, and getGermanArticleTone classifies articles', () => {
  assert.deepEqual(
    TRANSLATION_LANG_TABS.map((t) => t.code),
    ['ar', 'fr']
  );
  assert.equal(getGermanArticleTone('der'), 'der');
  assert.equal(getGermanArticleTone('die'), 'die');
  assert.equal(getGermanArticleTone('das'), 'das');
  assert.equal(getGermanArticleTone('die (Pl.)'), 'plural');
  assert.equal(getGermanArticleTone(''), 'neutral');
});

test('Copy protection blocks copy/cut/drag/contextmenu on reading text but allows editable inputs and Admin', () => {
  assert.equal(
    shouldBlockContentProtectionEvent({ isAdminBypass: false, tagName: 'P' }),
    true
  );
  assert.equal(
    shouldBlockContentProtectionEvent({ isAdminBypass: false, tagName: 'SPAN' }),
    true
  );
  assert.equal(
    shouldBlockContentProtectionEvent({ isAdminBypass: false, tagName: 'INPUT' }),
    false
  );
  assert.equal(
    shouldBlockContentProtectionEvent({ isAdminBypass: false, tagName: 'TEXTAREA' }),
    false
  );
  assert.equal(
    shouldBlockContentProtectionEvent({
      isAdminBypass: false,
      tagName: 'DIV',
      isContentEditable: true,
    }),
    false
  );
  assert.equal(
    shouldBlockContentProtectionEvent({ isAdminBypass: true, tagName: 'P' }),
    false
  );
  // Ctrl+C blocked on reading text, allowed inside input fields
  assert.equal(
    evaluateProtectedKeyEvent({ key: 'c', ctrlKey: true, metaKey: false, shiftKey: false }, false)
      .blocked,
    true
  );
  assert.equal(
    evaluateProtectedKeyEvent({ key: 'c', ctrlKey: true, metaKey: false, shiftKey: false }, true)
      .blocked,
    false
  );
});
