import assert from 'node:assert/strict';
import test from 'node:test';
import { getLocalOesdB1FreeSampleFallback } from '../data/oesdB1FreeSampleFallbacks.ts';
import type { OesdB1PartKey } from '../types/oesdB1Library.ts';
import { validateOesdB1WorksheetShape } from './oesdB1LibraryLogic.ts';
import {
  buildOesdB1CacheKey,
  clearMemoryWorksheetCache,
  readWorksheetFromMemoryOrLocal,
  writeWorksheetToLocalCache,
} from './oesdB1WorksheetCache.ts';
import {
  buildOesdB1EndpointCandidates,
  formatOesdB1ErrorDetail,
  parseOesdB1AssistantFallbackJson,
  shouldUseFreeSampleFallback,
} from './oesdB1WorksheetClient.ts';
import { DEFAULT_CLOUD_RUN_API_BASE } from './selectionTranslateLogic.ts';

function createMockStorage(): Storage {
  const store = new Map<string, string>();
  return {
    get length() {
      return store.size;
    },
    clear() {
      store.clear();
    },
    getItem(key: string) {
      return store.has(key) ? (store.get(key) ?? null) : null;
    },
    key(index: number) {
      return Array.from(store.keys())[index] ?? null;
    },
    removeItem(key: string) {
      store.delete(key);
    },
    setItem(key: string, value: string) {
      store.set(key, String(value));
    },
  };
}

test('buildOesdB1CacheKey uses canonical (exam, level, module, part, topicId) structure', () => {
  const key = buildOesdB1CacheKey({
    exam: 'oesd',
    level: 'B1',
    module: 'lesen',
    part: 'teil2',
    topicId: 'zb1-t2-01',
  });
  assert.equal(key, 'oesd:B1:lesen:teil2:zb1-t2-01');
});

test('localStorage cache persists and restores valid worksheets without API calls', () => {
  clearMemoryWorksheetCache();
  const mockStorage = createMockStorage();
  const sample = getLocalOesdB1FreeSampleFallback('lesen', 'teil2', 'zb1-t2-01');
  assert.ok(sample, 'Expected zb1-t2-01 fallback sample');

  const cacheKey = {
    exam: 'oesd' as const,
    level: 'B1' as const,
    module: 'lesen' as const,
    part: 'teil2' as const,
    topicId: 'zb1-t2-01',
  };

  writeWorksheetToLocalCache(cacheKey, sample, mockStorage);
  clearMemoryWorksheetCache();

  const restored = readWorksheetFromMemoryOrLocal(cacheKey, mockStorage);
  assert.ok(restored, 'Expected worksheet to be restored from localStorage');
  assert.equal(restored.topicTitleDe, 'Eine Führung durch das Deutsche Museum');
  assert.equal(restored.tasks.length, 5);
});

test('corrupted localStorage cache entry is discarded safely', () => {
  clearMemoryWorksheetCache();
  const mockStorage = createMockStorage();
  const cacheKey = {
    exam: 'oesd' as const,
    level: 'B1' as const,
    module: 'lesen' as const,
    part: 'teil1' as const,
    topicId: 'zb1-t1-01',
  };
  const storageKey = `gg_oesd_ws_cache_v1:${buildOesdB1CacheKey(cacheKey)}`;
  mockStorage.setItem(storageKey, JSON.stringify({ broken: true }));

  const restored = readWorksheetFromMemoryOrLocal(cacheKey, mockStorage);
  assert.equal(restored, null);
  assert.equal(mockStorage.getItem(storageKey), null);
});

test('all 4 free sample fallbacks (incl. ZB1 Teil 2 Nr. 1 Deutsches Museum) are valid ÖSD ZB1 worksheets', () => {
  const cases: Array<{
    part: OesdB1PartKey;
    topicId: string;
    expectedTitle: string;
    expectedTasks: number;
    expectedPassages: number;
  }> = [
    {
      part: 'teil1',
      topicId: 'zb1-t1-01',
      expectedTitle: 'Wohnungssuche, Reisepläne und Einkaufstipps',
      expectedTasks: 5,
      expectedPassages: 5,
    },
    {
      part: 'teil2',
      topicId: 'zb1-t2-01',
      expectedTitle: 'Eine Führung durch das Deutsche Museum',
      expectedTasks: 5,
      expectedPassages: 1,
    },
    {
      part: 'teil3',
      topicId: 'zb1-t3-01',
      expectedTitle: 'Ferienfreundschaften und die erste Verliebtheit',
      expectedTasks: 4,
      expectedPassages: 6,
    },
    {
      part: 'teil4',
      topicId: 'zb1-t4-01',
      expectedTitle: 'Workcamps: Helfen, lernen und die Welt entdecken',
      expectedTasks: 4,
      expectedPassages: 4,
    },
  ];

  for (const item of cases) {
    const ws = getLocalOesdB1FreeSampleFallback('lesen', item.part, item.topicId);
    assert.ok(ws, `Expected fallback for ${item.topicId}`);
    assert.equal(validateOesdB1WorksheetShape(ws), true);
    assert.equal(ws.topicTitleDe, item.expectedTitle);
    assert.equal(ws.tasks.length, item.expectedTasks);
    assert.equal(ws.passages.length, item.expectedPassages);
    assert.equal(ws.solutionSheet.answers.length, item.expectedTasks);
  }

  // Non-free sample returns null so only free starter sets use local fallback
  assert.equal(getLocalOesdB1FreeSampleFallback('lesen', 'teil2', 'zb1-t2-02'), null);
});

test('module-adapted fallbacks for Hören, Schreiben, and Sprechen pass shape validation', () => {
  for (const mod of ['hoeren', 'schreiben', 'sprechen'] as const) {
    const ws = getLocalOesdB1FreeSampleFallback(mod, 'teil2', 'zb1-t2-01');
    assert.ok(ws, `Expected ${mod} fallback for zb1-t2-01`);
    assert.equal(validateOesdB1WorksheetShape(ws), true);
    assert.equal(ws.module, mod);
    if (mod === 'hoeren') {
      assert.ok(ws.solutionSheet.audioTranscript && ws.solutionSheet.audioTranscript.length > 50);
    } else {
      assert.ok(ws.solutionSheet.modelAnswerDe && ws.solutionSheet.modelAnswerDe.length > 50);
    }
  }
});

test('formatOesdB1ErrorDetail and shouldUseFreeSampleFallback handle 404, 429, network, timeout, 5xx, and 400', () => {
  assert.equal(formatOesdB1ErrorDetail(404, 'NOT_FOUND'), 'HTTP 404 · Endpunkt nicht gefunden');
  assert.equal(formatOesdB1ErrorDetail(404, 'MODEL_NOT_FOUND'), 'HTTP 404 · Modell nicht gefunden');
  assert.equal(formatOesdB1ErrorDetail(429, 'QUOTA_EXCEEDED'), 'HTTP 429 · Rate exceeded');
  assert.equal(formatOesdB1ErrorDetail(0, 'NETWORK_ERROR'), 'Netzwerkfehler · Server nicht erreichbar');
  assert.equal(formatOesdB1ErrorDetail(408, 'TIMEOUT'), 'HTTP 408 · Zeitüberschreitung');
  assert.equal(formatOesdB1ErrorDetail(502, 'UPSTREAM_ERROR'), 'HTTP 502 · UPSTREAM ERROR');
  assert.equal(formatOesdB1ErrorDetail(400, 'BAD_REQUEST'), 'HTTP 400 · BAD REQUEST');

  assert.equal(shouldUseFreeSampleFallback(404, 'NOT_FOUND'), true);
  assert.equal(shouldUseFreeSampleFallback(404, 'HTML_RESPONSE'), true);
  assert.equal(shouldUseFreeSampleFallback(429, 'QUOTA_EXCEEDED'), true);
  assert.equal(shouldUseFreeSampleFallback(0, 'NETWORK_ERROR'), true);
  assert.equal(shouldUseFreeSampleFallback(408, 'TIMEOUT'), true);
  assert.equal(shouldUseFreeSampleFallback(502, 'UPSTREAM_ERROR'), true);
  assert.equal(shouldUseFreeSampleFallback(400, 'BAD_REQUEST'), false);
});

test('buildOesdB1EndpointCandidates routes static gogermany.club directly to Cloud Run and localhost to same-origin first', async () => {
  const { resolveApiUrl } = await import('./apiClient.ts');

  const staticHostUrls = buildOesdB1EndpointCandidates('/api/ai/oesd-b1-worksheet', {
    origin: 'https://www.gogermany.club',
    apiBaseOverride: '',
  });
  assert.deepEqual(staticHostUrls, [`${DEFAULT_CLOUD_RUN_API_BASE}/api/ai/oesd-b1-worksheet`]);

  // Legacy gogermany.eu or static gogermany.club env overrides must be ignored in favor of Cloud Run
  const legacyOverrideUrls = buildOesdB1EndpointCandidates('/api/ai/oesd-b1-worksheet', {
    origin: 'https://gogermany.club',
    apiBaseOverride: 'https://gogermany.eu',
  });
  assert.deepEqual(legacyOverrideUrls, [`${DEFAULT_CLOUD_RUN_API_BASE}/api/ai/oesd-b1-worksheet`]);

  const staticSelfOverrideUrls = buildOesdB1EndpointCandidates('/api/ai/oesd-b1-worksheet', {
    origin: 'https://gogermany.club',
    apiBaseOverride: 'https://gogermany.club',
  });
  assert.deepEqual(staticSelfOverrideUrls, [
    `${DEFAULT_CLOUD_RUN_API_BASE}/api/ai/oesd-b1-worksheet`,
  ]);

  // General resolveApiUrl on gogermany.club / www.gogermany.club also routes to Cloud Run
  assert.equal(
    resolveApiUrl('/api/ai/evaluate-b2-schreiben', undefined, 'gogermany.club'),
    `${DEFAULT_CLOUD_RUN_API_BASE}/api/ai/evaluate-b2-schreiben`
  );
  assert.equal(
    resolveApiUrl('/api/exam-center/evaluate-writing', undefined, 'www.gogermany.club'),
    `${DEFAULT_CLOUD_RUN_API_BASE}/api/exam-center/evaluate-writing`
  );

  const localUrls = buildOesdB1EndpointCandidates('/api/ai/oesd-b1-worksheet', {
    origin: 'http://localhost:3000',
    apiBaseOverride: '',
  });
  assert.equal(localUrls[0], 'http://localhost:3000/api/ai/oesd-b1-worksheet');
  assert.equal(localUrls[1], `${DEFAULT_CLOUD_RUN_API_BASE}/api/ai/oesd-b1-worksheet`);
});

test('parseOesdB1AssistantFallbackJson extracts valid ÖSD B1 worksheet from fenced assistant JSON', () => {
  const fenced = [
    '```json',
    JSON.stringify({
      durationMinutes: 15,
      maxPoints: 10,
      instructionsDe: 'Lesen Sie den Text über das Deutsche Museum.',
      instructionsAr: 'اقرأ النص حول المتحف الألماني.',
      stimulusHeading: 'Besuch im Deutschen Museum',
      contextNoteDe: 'ÖSD ZB1',
      passages: [
        {
          label: 'Informationstext',
          title: 'Eine Führung durch das Deutsche Museum',
          body: 'Auf einer Insel in München liegt das Deutsche Museum mit spannenden Technik-Ausstellungen.',
        },
      ],
      guidelinePoints: [],
      usefulPhrases: [],
      tasks: [
        {
          number: 1,
          prompt: 'Wo liegt das Deutsche Museum?',
          taskType: 'multiple_choice',
          options: ['a) Auf einer Insel in München', 'b) In Berlin', 'c) In Wien'],
          points: 2,
        },
      ],
      solutionSheet: {
        sheetTitleDe: 'Lösungsblatt Teil 2',
        answers: [
          {
            number: 1,
            correctAnswer: 'a) Auf einer Insel in München',
            explanationDe: 'Der Text nennt eine Insel in München.',
            explanationAr: 'يذكر النص أن المتحف يقع على جزيرة في ميونخ.',
          },
        ],
        assessmentCriteriaDe: ['2 Punkte'],
        examTipDe: 'Schlüsselwörter markieren.',
        examTipAr: 'حدد الكلمات المفتاحية.',
      },
    }),
    '```',
  ].join('\n');

  const parsed = parseOesdB1AssistantFallbackJson(fenced, {
    module: 'lesen',
    part: 'teil2',
    topicId: 'zb1-t2-01',
    topicTitleDe: 'Eine Führung durch das Deutsche Museum',
    topicTitleAr: 'جولة إرشادية في المتحف الألماني',
    categoryDe: 'Kultur & Wissenschaft',
    focusDe: 'Museumsbesuch',
    taskFormatDe: 'Multiple Choice a/b/c (5 Aufg.)',
  });

  assert.ok(parsed, 'Expected fenced assistant JSON to parse into a valid worksheet');
  assert.equal(validateOesdB1WorksheetShape(parsed), true);
  assert.equal(parsed.topicTitleDe, 'Eine Führung durch das Deutsche Museum');
  assert.equal(parsed.tasks.length, 1);
});

test('all 82 ÖSD B1 topics × 4 modules generate valid 100% local worksheets without network requests or error banners', async () => {
  const { OESD_B1_THEMEN_CATALOG } = await import('../data/oesdB1ThemenCatalog.ts');
  const { buildLocalOesdB1Worksheet } = await import('./oesdB1LocalGenerator.ts');
  const { requestOesdB1Worksheet } = await import('./oesdB1WorksheetClient.ts');

  const originalFetch = globalThis.fetch;
  let fetchCalled = false;
  globalThis.fetch = (async () => {
    fetchCalled = true;
    throw new Error('Network fetch must never be called for ÖSD B1 worksheets');
  }) as typeof fetch;

  try {
    for (const mod of ['lesen', 'hoeren', 'schreiben', 'sprechen'] as const) {
      for (const seed of OESD_B1_THEMEN_CATALOG) {
        const ws = buildLocalOesdB1Worksheet({
          module: mod,
          part: seed.part,
          topicId: seed.id,
          topicTitleDe: seed.titleDe,
          topicTitleAr: seed.titleAr,
          categoryDe: seed.categoryDe,
          focusDe: seed.focusDe,
          taskFormatDe: seed.part,
          variantSeed: 'initial',
        });
        assert.equal(validateOesdB1WorksheetShape(ws), true, `Invalid worksheet for ${mod}:${seed.id}`);
        assert.equal(ws.module, mod);
        assert.equal(ws.topicId, seed.id);
        assert.equal(JSON.stringify(ws).toLowerCase().includes('gogermany.eu'), false);
        if (mod === 'hoeren') {
          assert.ok(
            ws.solutionSheet.audioTranscript && ws.solutionSheet.audioTranscript.length > 40,
            `Expected audioTranscript for hoeren:${seed.id}`
          );
        }
        if (mod === 'schreiben' || mod === 'sprechen') {
          assert.ok(
            ws.solutionSheet.modelAnswerDe && ws.solutionSheet.modelAnswerDe.length > 40,
            `Expected modelAnswerDe for ${mod}:${seed.id}`
          );
        }
      }
    }

    // Verify requestOesdB1Worksheet resolves locally with zero fetch and no fallbackDetail
    clearMemoryWorksheetCache();
    const res1 = await requestOesdB1Worksheet({
      module: 'lesen',
      part: 'teil2',
      topicId: 'zb1-t2-02',
      topicTitleDe: 'Eine Küstenwanderung an der Nordsee',
      topicTitleAr: 'نزهة ساحلية على بحر الشمال',
      categoryDe: 'Natur & Freizeit',
      focusDe: 'Wanderung an der Küste, Wetter und Tipps',
      taskFormatDe: 'Multiple Choice a/b/c (5 Aufg.)',
      variantSeed: 'initial',
    });
    assert.equal(fetchCalled, false);
    assert.equal(res1.source, 'local-cache');
    assert.equal(res1.fallbackDetail, undefined);
    assert.equal(res1.worksheet.tasks.length, 5);

    // Verify local variant switching produces a fresh worksheet without fetch
    const res2 = await requestOesdB1Worksheet(
      {
        module: 'lesen',
        part: 'teil2',
        topicId: 'zb1-t2-02',
        topicTitleDe: 'Eine Küstenwanderung an der Nordsee',
        topicTitleAr: 'نزهة ساحلية على بحر الشمال',
        categoryDe: 'Natur & Freizeit',
        focusDe: 'Wanderung an der Küste, Wetter und Tipps',
        taskFormatDe: 'Multiple Choice a/b/c (5 Aufg.)',
        variantSeed: 'v2',
      },
      { forceRefresh: true }
    );
    assert.equal(fetchCalled, false);
    assert.notEqual(res1.worksheet.worksheetId, res2.worksheet.worksheetId);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

