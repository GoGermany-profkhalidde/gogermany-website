import assert from 'node:assert/strict';
import test from 'node:test';
import {
  evaluateProtectedKeyEvent,
  shouldBlockContentProtectionEvent,
} from './contentProtectionLogic';
import {
  DEFAULT_CLOUD_RUN_API_BASE,
  TRANSLATION_LANG_TABS,
  buildAssistantTranslationPrompt,
  buildMyMemoryUrl,
  buildTranslationCacheKey,
  computePopoverPosition,
  decodeBasicHtmlEntities,
  getGermanArticleTone,
  isSingleWordOrShortPhrase,
  isTranslatableSelection,
  normalizeSelectedText,
  parseMyMemoryResponse,
  parseSelectionTranslationJson,
  resolveSelectionTranslateApiUrl,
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

test('resolveSelectionTranslateApiUrl routes localhost/run.app locally and gogermany.club to Cloud Run backend', () => {
  assert.equal(
    resolveSelectionTranslateApiUrl('/api/ai/translate-selection', undefined, 'localhost'),
    '/api/ai/translate-selection'
  );
  assert.equal(
    resolveSelectionTranslateApiUrl(
      '/api/ai/translate-selection',
      undefined,
      'gogermany-app.europe-west2.run.app'
    ),
    '/api/ai/translate-selection'
  );
  assert.equal(
    resolveSelectionTranslateApiUrl('/api/ai/translate-selection', undefined, 'gogermany.club'),
    `${DEFAULT_CLOUD_RUN_API_BASE}/api/ai/translate-selection`
  );
  assert.equal(
    resolveSelectionTranslateApiUrl('/api/deutschland/assistant', 'https://custom.run.app/'),
    'https://custom.run.app/api/deutschland/assistant'
  );
});

test('parseSelectionTranslationJson extracts JSON wrapped in markdown or prose and populates meaning', () => {
  const raw =
    'Hier ist die Antwort:\n```json\n{"translation":"مركز الامتحانات","meaning":"das Prüfungszentrum (Pl. die Prüfungszentren) – مكان إجراء امتحانات اللغة","article":"das","wordType":"Nomen","forms":"Pl. die Prüfungszentren"}\n```\nHinweis: Orientierung.';
  const parsed = parseSelectionTranslationJson(raw, 'Prüfungszentrum', 'ar', 'assistant');
  assert.ok(parsed);
  assert.equal(parsed.translation, 'مركز الامتحانات');
  assert.equal(parsed.article, 'das');
  assert.equal(parsed.wordType, 'Nomen');
  assert.equal(parsed.forms, 'Pl. die Prüfungszentren');
  assert.equal(parsed.meaning, parsed.meaningExplanation);
  assert.equal(parsed.provider, 'assistant');
  assert.ok(buildAssistantTranslationPrompt('Prüfungszentrum', 'fr').includes('Französisch'));
});

test('buildMyMemoryUrl and parseMyMemoryResponse handle DE->AR and DE->FR cleanly and reject warning banners', () => {
  assert.equal(
    buildMyMemoryUrl('Guten Tag', 'ar'),
    'https://api.mymemory.translated.net/get?q=Guten%20Tag&langpair=de|ar'
  );
  assert.equal(
    buildMyMemoryUrl('Prüfungszentrum', 'fr'),
    'https://api.mymemory.translated.net/get?q=Pr%C3%BCfungszentrum&langpair=de|fr'
  );
  assert.equal(decodeBasicHtmlEntities('l&#39;examen &amp; &quot;test&quot;'), 'l\'examen & "test"');

  const parsedFr = parseMyMemoryResponse(
    {
      responseData: { translatedText: 'Centre d&#39;examen' },
      matches: [],
    },
    'Prüfungszentrum',
    'fr'
  );
  assert.ok(parsedFr);
  assert.equal(parsedFr.translation, "Centre d'examen");
  assert.equal(parsedFr.wordType, 'Nomen');
  assert.equal(parsedFr.provider, 'mymemory');
  assert.ok(parsedFr.meaningExplanation.includes('Prüfungszentrum'));

  // Falls back to matches array if primary responseData contains a MyMemory warning
  const parsedWarningFallback = parseMyMemoryResponse(
    {
      responseData: { translatedText: 'MYMEMORY WARNING: YOU USED ALL AVAILABLE FREE TRANSLATIONS' },
      matches: [{ translation: 'التدريب المهني' }],
    },
    'Ausbildung',
    'ar'
  );
  assert.ok(parsedWarningFallback);
  assert.equal(parsedWarningFallback.translation, 'التدريب المهني');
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
