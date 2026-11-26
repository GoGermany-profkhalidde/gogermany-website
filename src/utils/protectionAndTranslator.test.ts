import assert from 'node:assert/strict';
import test from 'node:test';
import {
  COPYRIGHT_WARNING_AR,
  COPYRIGHT_WARNING_DE,
  WATERMARK_TEXT,
  evaluateProtectedKeyEvent,
  isEditableElementTarget,
} from './contentProtectionLogic';
import {
  computeTooltipPosition,
  inferGermanGrammarHint,
  isSingleGermanWord,
  lookupInstantGermanEntry,
  normalizeSelectedText,
} from './selectionTranslatorLogic';

test('normalizeSelectedText extracts valid German words/sentences and ignores noise', () => {
  assert.equal(normalizeSelectedText('  „Ausbildung“  '), 'Ausbildung');
  assert.equal(normalizeSelectedText('Ich lerne Deutsch in Deutschland.'), 'Ich lerne Deutsch in Deutschland');
  assert.equal(normalizeSelectedText('a'), '');
  assert.equal(normalizeSelectedText('12345'), '');
  assert.equal(normalizeSelectedText('التكوين المهني'), '');
});

test('isSingleGermanWord and instant dictionary return accurate Arabic, French & grammar notes', () => {
  assert.equal(isSingleGermanWord('Prüfungsvorbereitung'), true);
  assert.equal(isSingleGermanWord('Ich lerne Deutsch'), false);

  const entry = lookupInstantGermanEntry('Ausbildung');
  assert.ok(entry);
  assert.equal(entry.article, 'die');
  assert.ok(entry.arabic.includes('التكوين'));
  assert.ok(entry.french.includes('formation'));
  assert.ok(entry.grammarNoteDe?.includes('die Ausbildungen'));

  const inferred = inferGermanGrammarHint('Entscheidung');
  assert.equal(inferred.article, 'die');
});

test('computeTooltipPosition keeps floating translation tooltip strictly within viewport bounds', () => {
  // Near top edge -> places below
  const nearTop = computeTooltipPosition(
    { top: 20, bottom: 44, left: 10, right: 90, width: 80 },
    { width: 390, height: 844 },
    { width: 320, height: 190 }
  );
  assert.equal(nearTop.placement, 'below');
  assert.ok(nearTop.left >= 12);
  assert.ok(nearTop.left + 320 <= 390 - 12);

  // Mid screen -> places above
  const midScreen = computeTooltipPosition(
    { top: 400, bottom: 424, left: 600, right: 740, width: 140 },
    { width: 1440, height: 900 },
    { width: 320, height: 190 }
  );
  assert.equal(midScreen.placement, 'above');
  assert.ok(midScreen.top < 400);
});

test('evaluateProtectedKeyEvent blocks copy, cut, save, print, source, F12, and PrintScreen accurately', () => {
  assert.deepEqual(
    evaluateProtectedKeyEvent({ key: 'c', ctrlKey: true, metaKey: false, shiftKey: false }),
    { blocked: true, reason: 'copy', triggerBlurOverlay: false }
  );
  assert.deepEqual(
    evaluateProtectedKeyEvent({ key: 'u', ctrlKey: true, metaKey: false, shiftKey: false }),
    { blocked: true, reason: 'source', triggerBlurOverlay: false }
  );
  assert.deepEqual(
    evaluateProtectedKeyEvent({ key: 's', ctrlKey: true, metaKey: false, shiftKey: false }),
    { blocked: true, reason: 'save', triggerBlurOverlay: false }
  );
  assert.deepEqual(
    evaluateProtectedKeyEvent({ key: 'p', ctrlKey: true, metaKey: false, shiftKey: false }),
    { blocked: true, reason: 'print', triggerBlurOverlay: true }
  );
  assert.deepEqual(
    evaluateProtectedKeyEvent({ key: 'F12', ctrlKey: false, metaKey: false, shiftKey: false }),
    { blocked: true, reason: 'devtools', triggerBlurOverlay: false }
  );
  assert.deepEqual(
    evaluateProtectedKeyEvent({ key: 'PrintScreen', ctrlKey: false, metaKey: false, shiftKey: false }),
    { blocked: true, reason: 'screenshot', triggerBlurOverlay: true }
  );

  // Normal typing must NOT be blocked
  assert.equal(
    evaluateProtectedKeyEvent({ key: 'a', ctrlKey: false, metaKey: false, shiftKey: false }).blocked,
    false
  );
  assert.equal(isEditableElementTarget('INPUT'), true);
  assert.equal(isEditableElementTarget('DIV'), false);
  assert.ok(COPYRIGHT_WARNING_DE.includes('GoGermany'));
  assert.ok(COPYRIGHT_WARNING_AR.includes('GoGermany'));
  assert.ok(WATERMARK_TEXT.includes('Prof. Khalid'));
});

test('resolveTranslationEndpointUrl routes localhost/run.app to same-origin and gogermany.eu to Cloud Run', async () => {
  const {
    CLOUD_RUN_TRANSLATION_ORIGIN,
    resolveTranslationEndpointUrl,
    parseMyMemoryTranslation,
    loadPersistedTranslationMap,
    persistTranslationEntry,
  } = await import('./selectionTranslatorLogic');

  assert.equal(resolveTranslationEndpointUrl('localhost'), '/api/translate-selection');
  assert.equal(resolveTranslationEndpointUrl('127.0.0.1'), '/api/translate-selection');
  assert.equal(
    resolveTranslationEndpointUrl('gogermany-deutsch-lernen-mit-prof-khalid-559258379333.europe-west2.run.app'),
    '/api/translate-selection'
  );
  assert.equal(
    resolveTranslationEndpointUrl('gogermany.eu', ''),
    `${CLOUD_RUN_TRANSLATION_ORIGIN}/api/translate-selection`
  );
  assert.equal(
    resolveTranslationEndpointUrl('www.gogermany.eu', ''),
    `${CLOUD_RUN_TRANSLATION_ORIGIN}/api/translate-selection`
  );

  assert.equal(
    parseMyMemoryTranslation({ responseData: { translatedText: 'التحضير للامتحان' } }),
    'التحضير للامتحان'
  );
  assert.equal(
    parseMyMemoryTranslation({ responseData: { translatedText: 'MYMEMORY WARNING: YOU USED ALL AVAILABLE FREE TRANSLATIONS' } }),
    ''
  );

  const backing = new Map<string, string>();
  const mockStorage = {
    getItem: (k: string) => backing.get(k) ?? null,
    setItem: (k: string, v: string) => {
      backing.set(k, v);
    },
  };

  const cache = loadPersistedTranslationMap(mockStorage);
  persistTranslationEntry(
    cache,
    'Freigabe nach Bestätigung',
    {
      original: 'Freigabe nach Bestätigung',
      arabic: 'التفعيل بعد التأكيد',
      french: 'Activation après confirmation',
      isSingleWord: false,
      source: 'ai',
    },
    mockStorage
  );

  const reloaded = loadPersistedTranslationMap(mockStorage);
  assert.equal(reloaded.get('freigabe nach bestätigung')?.arabic, 'التفعيل بعد التأكيد');
});

