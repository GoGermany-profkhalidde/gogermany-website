import assert from 'node:assert/strict';
import test from 'node:test';
import {
  assertActiveGeminiModel,
  buildDirectGeminiRestUrl,
  classifyGeminiHttpError,
  decideLiveAiTransportMode,
  DEPRECATED_GEMINI_MODEL_PATTERN,
  getDiagnosticLabelDe,
  isNonJsonStatic404,
  LIVE_AI_ACTIVE_MODELS,
  LiveAiDiagnosticError,
} from './liveAiErrorDiagnosis';
import {
  ALL_LIVE_CEFR_LEVELS,
  AUSBILDUNG_PROFESSIONS,
  buildCareerGenerationPrompt,
  buildExamGenerationPrompt,
  buildGrammarGenerationPrompt,
  createAntiRepeatSeed,
  EVERYDAY_THEMES,
  getGrammarTopicsForLevel,
  getLiveExamDurationMinutes,
  isLiveCefrLevel,
  isLiveExamProvider,
  normalizeLiveGrammarItems,
  pickRandomEverydayTheme,
} from './liveAiPromptLogic';

test('supports all 6 CEFR levels A1 through C2 and all 3 providers', () => {
  assert.deepEqual(ALL_LIVE_CEFR_LEVELS, ['A1', 'A2', 'B1', 'B2', 'C1', 'C2']);
  for (const level of ALL_LIVE_CEFR_LEVELS) {
    assert.equal(isLiveCefrLevel(level), true);
    const topics = getGrammarTopicsForLevel(level);
    assert.ok(topics.length >= 5, `${level} should have at least 5 grammar topics`);
    assert.ok(getLiveExamDurationMinutes('telc', level) >= 60);
  }
  assert.equal(isLiveCefrLevel('D1'), false);
  assert.equal(isLiveExamProvider('telc'), true);
  assert.equal(isLiveExamProvider('goethe'), true);
  assert.equal(isLiveExamProvider('oesd'), true);
  assert.equal(isLiveExamProvider('unknown'), false);
});

test('anti-repetition seed and theme picker avoid repeating the previous theme', () => {
  const s1 = createAntiRepeatSeed(1700000000000, 0.123456);
  const s2 = createAntiRepeatSeed(1700000000001, 0.987654);
  assert.notEqual(s1, s2);
  assert.match(s1, /^\d+-\d{6}$/);

  const first = EVERYDAY_THEMES[0];
  for (let i = 0; i < 10; i++) {
    const next = pickRandomEverydayTheme(first, i / 10);
    assert.notEqual(next, first);
    assert.ok(EVERYDAY_THEMES.includes(next));
  }
});

test('prompt builders embed seed, theme, level, and target requirements', () => {
  const gPrompt = buildGrammarGenerationPrompt({
    level: 'C1',
    topicLabel: 'Konjunktiv II & Konjunktiv I',
    seed: '12345-654321',
    theme: 'Digitalisierung & Medien',
    itemCount: 14,
  });
  assert.ok(gPrompt.includes('C1'));
  assert.ok(gPrompt.includes('12345-654321'));
  assert.ok(gPrompt.includes('Digitalisierung & Medien'));
  assert.ok(gPrompt.includes('14'));
  assert.ok(gPrompt.includes('Hocharabisch'));

  const ePrompt = buildExamGenerationPrompt({
    provider: 'goethe',
    level: 'C2',
    skill: 'hoeren',
    part: 'teil2',
    seed: '99999-111111',
    theme: 'Umwelt & Klima',
  });
  assert.ok(ePrompt.includes('Goethe-Zertifikat C2'));
  assert.ok(ePrompt.includes('HOEREN'));
  assert.ok(ePrompt.includes('99999-111111'));
  assert.ok(ePrompt.includes('Umwelt & Klima'));

  const cPrompt = buildCareerGenerationPrompt({
    profession: AUSBILDUNG_PROFESSIONS[0].labelDe,
    targetLevel: 'B2',
    seed: '77777-222222',
  });
  assert.ok(cPrompt.includes('Pflegefachkraft'));
  assert.ok(cPrompt.includes('DIN-5008'));
  assert.ok(cPrompt.includes('77777-222222'));
});

test('normalizeLiveGrammarItems validates options, gaps, and numbering cleanly', () => {
  const normalized = normalizeLiveGrammarItems([
    {
      sentenceWithGap: 'Ich gehe ____ Arzt.',
      options: ['zum', 'zur', 'im', 'am'],
      correctAnswer: 'zum',
      explanationDe: 'zu + dem = zum (Dativ maskulin).',
      explanationAr: 'حرف الجر zu يأتي مع الداتيف المذكر فيصبح zum.',
    },
    {
      sentenceWithGap: 'Invalid item without 4 options',
      options: ['a', 'b'] as unknown as [string, string, string, string],
      correctAnswer: 'a',
    },
  ]);

  assert.equal(normalized.length, 1);
  assert.equal(normalized[0].number, 1);
  assert.equal(normalized[0].correctAnswer, 'zum');
  assert.ok(normalized[0].explanationAr.includes('الداتيف'));
});

test('active Gemini models never contain deprecated 1.5/2.0/gemini-pro names and build valid v1beta REST URLs', () => {
  assert.ok(LIVE_AI_ACTIVE_MODELS.includes('gemini-2.5-flash'));
  for (const model of LIVE_AI_ACTIVE_MODELS) {
    assert.equal(DEPRECATED_GEMINI_MODEL_PATTERN.test(model), false);
    const url = buildDirectGeminiRestUrl(model);
    assert.equal(
      url,
      `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`
    );
  }

  for (const banned of ['gemini-1.5-flash', 'gemini-1.5-pro', 'gemini-pro', 'gemini-2.0-flash']) {
    assert.throws(() => assertActiveGeminiModel(banned), LiveAiDiagnosticError);
  }
});

test('static-host transport routing avoids doomed local /api calls and uses direct REST when key is present', () => {
  assert.equal(
    decideLiveAiTransportMode({ hasApiBackend: true, directApiKey: '' }),
    'backend'
  );
  assert.equal(
    decideLiveAiTransportMode({ hasApiBackend: false, directApiKey: 'AIzaTestKey123' }),
    'direct'
  );
  assert.equal(
    decideLiveAiTransportMode({ hasApiBackend: false, directApiKey: '' }),
    'unconfigured'
  );
  assert.equal(
    decideLiveAiTransportMode({ hasApiBackend: false, directApiKey: 'MY_GEMINI_API_KEY' }),
    'unconfigured'
  );
  assert.equal(
    isNonJsonStatic404({
      status: 404,
      contentType: 'text/html; charset=utf-8',
      bodyText: '<!doctype html><html>404 Not Found</html>',
    }),
    true
  );
  assert.equal(
    isNonJsonStatic404({
      status: 404,
      contentType: 'application/json',
      bodyText: '{"error":"Modell nicht gefunden","errorCode":"MODEL_NOT_FOUND"}',
    }),
    false
  );
});

test('classifyGeminiHttpError clearly distinguishes missing key, invalid key, model 404, static host 404, and quota 429', () => {
  const staticHost = classifyGeminiHttpError({
    status: 404,
    isStaticHtml404: true,
    endpoint: '/api/ai/live-generate/grammar',
  });
  assert.equal(staticHost.code, 'STATIC_HOST_NO_BACKEND');
  assert.ok(staticHost.userMessageDe.includes('statischen Hosting'));

  const missingKey = classifyGeminiHttpError({
    status: 503,
    rawMessage: 'MISSING_API_KEY',
  });
  assert.equal(missingKey.code, 'MISSING_API_KEY');
  assert.equal(getDiagnosticLabelDe(missingKey.code), 'Fehlender API-Key');

  const invalidKey = classifyGeminiHttpError({
    status: 403,
    rawMessage: 'API_KEY_INVALID: API key not valid.',
  });
  assert.equal(invalidKey.code, 'INVALID_API_KEY');
  assert.equal(getDiagnosticLabelDe(invalidKey.code), 'Ungültiger API-Key');

  const badModel = classifyGeminiHttpError({
    status: 404,
    rawMessage: 'models/gemini-old is not found for API version v1beta',
    model: 'gemini-old',
  });
  assert.equal(badModel.code, 'MODEL_NOT_FOUND');
  assert.ok(badModel.userMessageDe.includes('gemini-old'));

  const quota = classifyGeminiHttpError({
    status: 429,
    rawMessage: 'RESOURCE_EXHAUSTED',
  });
  assert.equal(quota.code, 'QUOTA_EXCEEDED');
});
