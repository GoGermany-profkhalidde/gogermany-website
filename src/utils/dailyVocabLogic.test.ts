import assert from 'node:assert/strict';
import test from 'node:test';
import {
  A1_BEGINNER_TOPICS,
  buildA1BeginnerWorksheetModel,
  buildClozeWordBank,
  buildDaySetLabel,
  buildStarterA1VocabSet,
  buildStarterDailyVocabSet,
  buildTelegramShareUrl,
  buildWhatsAppShareText,
  buildWhatsAppShareUrl,
  computeNextDayNumber,
  detectGermanNounArticle,
  formatGermanDate,
  getDefaultTopicForVocabLevel,
  getTopicsForVocabLevel,
  mergeUsedVocabWords,
  normalizeLemmaKey,
  removeDailyVocabSet,
  resolveDailyVocabTopicLabel,
  splitGermanArticlePrefix,
  upsertDailyVocabSet,
} from './dailyVocabLogic.ts';

test('formatGermanDate and buildDaySetLabel produce GoGermany German date format', () => {
  const sampleDate = new Date(2026, 11, 14); // 14.12.2026
  const formatted = formatGermanDate(sampleDate);
  assert.equal(formatted, '14.12.2026');
  assert.equal(buildDaySetLabel(1, formatted), 'Tag 01 · 14.12.2026');
  assert.equal(buildDaySetLabel(12, formatted), 'Tag 12 · 14.12.2026');
});

test('starter daily vocab set has exactly 15 unique entries with cloze blanks and Arabic translations', () => {
  const set = buildStarterDailyVocabSet(new Date(2026, 11, 14));
  assert.equal(set.items.length, 15);
  const seen = new Set<string>();
  for (let i = 0; i < set.items.length; i += 1) {
    const item = set.items[i];
    assert.equal(item.index, i + 1);
    assert.ok(item.word.length > 0);
    assert.ok(item.explanationDe.length > 0);
    assert.ok(item.exampleDe.length > 0);
    assert.ok(item.arabic.length > 0);
    assert.ok(item.clozeSentence.includes('_____'));
    assert.ok(item.clozeAnswer.length > 0);
    const key = normalizeLemmaKey(item.baseLemma);
    assert.equal(seen.has(key), false);
    seen.add(key);
  }
});

test('A1 beginner starter set uses easy 2-4 word explanations, short Präsens sentences, der/die/das nouns, and ich/er verbs', () => {
  const set = buildStarterA1VocabSet(new Date(2026, 11, 14));
  assert.equal(set.level, 'A1');
  assert.equal(set.items.length, 15);

  const articlesSeen = new Set<string>();
  let verbCount = 0;
  for (const item of set.items) {
    const helpWordCount = item.explanationDe.trim().split(/\s+/).length;
    assert.ok(helpWordCount >= 2 && helpWordCount <= 4, `Expected 2-4 words in "${item.explanationDe}"`);
    const sentenceWordCount = item.exampleDe.trim().split(/\s+/).length;
    assert.ok(sentenceWordCount >= 4 && sentenceWordCount <= 9, `Expected short sentence "${item.exampleDe}"`);
    if (item.partOfSpeech === 'Nomen') {
      const art = detectGermanNounArticle(item.word, item.partOfSpeech);
      assert.ok(art === 'der' || art === 'die' || art === 'das');
      articlesSeen.add(art);
    }
    if (item.partOfSpeech === 'Verb') {
      verbCount += 1;
      assert.ok(item.word.includes('ich ') && item.word.includes('er '));
    }
  }
  assert.deepEqual([...articlesSeen].sort(), ['das', 'der', 'die']);
  assert.ok(verbCount >= 4);
});

test('detectGermanNounArticle and splitGermanArticlePrefix color-code der/die/das nouns only', () => {
  assert.deepEqual(splitGermanArticlePrefix('der Tisch, die Tische', 'Nomen'), {
    article: 'der',
    rest: 'Tisch, die Tische',
  });
  assert.deepEqual(splitGermanArticlePrefix('die Lampe, die Lampen', 'Nomen'), {
    article: 'die',
    rest: 'Lampe, die Lampen',
  });
  assert.deepEqual(splitGermanArticlePrefix('das Brot, die Brote', 'Nomen'), {
    article: 'das',
    rest: 'Brot, die Brote',
  });
  assert.equal(detectGermanNounArticle('kaufen · ich kaufe / er kauft', 'Verb'), null);
});

test('getTopicsForVocabLevel returns dedicated A1 beginner topics for A1 and standard topics for A2-C2', () => {
  const a1Topics = getTopicsForVocabLevel('A1');
  assert.equal(a1Topics, A1_BEGINNER_TOPICS);
  assert.equal(getDefaultTopicForVocabLevel('A1'), 'a1-zufaellig');
  assert.ok(a1Topics.some((t) => t.label === 'Begrüßung & Vorstellung'));
  assert.ok(a1Topics.some((t) => t.label === 'Essen & Trinken'));
  assert.ok(a1Topics.some((t) => t.label === 'Uhrzeit & Tage'));

  const b1Topics = getTopicsForVocabLevel('B1');
  assert.equal(getDefaultTopicForVocabLevel('B1'), 'zufaellig');
  assert.ok(b1Topics.some((t) => t.label === 'Arbeit & Ausbildung'));
});

test('buildA1BeginnerWorksheetModel creates article fill-in items and 15 deterministic shuffled matching pairs', () => {
  const set = buildStarterA1VocabSet(new Date(2026, 11, 14));
  const modelA = buildA1BeginnerWorksheetModel(set);
  const modelB = buildA1BeginnerWorksheetModel(set);

  assert.deepEqual(modelA, modelB);
  assert.equal(modelA.articleItems.length, 9);
  for (const item of modelA.articleItems) {
    assert.ok(['der', 'die', 'das'].includes(item.article));
    assert.equal(/^(der|die|das)\s+/i.test(item.nounWithoutArticle), false);
  }
  assert.equal(modelA.matchingRows.length, 15);
  assert.equal(modelA.matchingOptions.length, 15);
  for (const row of modelA.matchingRows) {
    assert.equal(
      /^(der|die|das)\s+/i.test(row.word),
      false,
      `Aufgabe 2 row "${row.word}" must not spoil singular article for Aufgabe 1`
    );
    const matched = modelA.matchingOptions.find((o) => o.letter === row.correctLetter);
    assert.ok(matched);
    assert.equal(matched.arabic, row.correctArabic);
  }
});

test('mergeUsedVocabWords deduplicates across articles, plurals, and case while keeping newest first', () => {
  const existing = ['der Termin, die Termine', 'bewerben', 'Geduld'];
  const merged = mergeUsedVocabWords(existing, [
    { baseLemma: 'Termin', word: 'der Termin, die Termine' },
    { baseLemma: 'pünktlich', word: 'pünktlich ↔ unpünktlich' },
  ]);

  assert.equal(merged.length, 4);
  assert.equal(merged[0], 'Termin');
  assert.equal(merged[1], 'pünktlich');
  assert.equal(merged.includes('bewerben'), true);
  assert.equal(merged.includes('Geduld'), true);
});

test('buildClozeWordBank returns all 15 cloze answers deterministically shuffled by seed', () => {
  const set = buildStarterDailyVocabSet(new Date(2026, 11, 14));
  const bankA = buildClozeWordBank(set.items, 4242);
  const bankB = buildClozeWordBank(set.items, 4242);
  const bankC = buildClozeWordBank(set.items, 9999);

  assert.equal(bankA.length, 15);
  assert.deepEqual(bankA, bankB);
  assert.notDeepEqual(bankA, bankC);
  assert.deepEqual([...bankA].sort(), set.items.map((x) => x.clozeAnswer).sort());
});

test('resolveDailyVocabTopicLabel handles preset, A1 beginner, and custom topic cleanly', () => {
  assert.equal(resolveDailyVocabTopicLabel('arbeit-ausbildung', ''), 'Arbeit & Ausbildung');
  assert.equal(resolveDailyVocabTopicLabel('a1-essen-trinken', ''), 'Essen & Trinken');
  assert.equal(
    resolveDailyVocabTopicLabel('eigenes-thema', '  Pflege & Krankenhaus  '),
    'Pflege & Krankenhaus'
  );
  assert.equal(
    resolveDailyVocabTopicLabel('eigenes-thema', '   '),
    'Eigenes Thema (Alltag/Prüfung)'
  );
});

test('history upsert, remove, and computeNextDayNumber maintain ordered sets', () => {
  const s1 = { ...buildStarterDailyVocabSet(new Date(2026, 11, 14)), id: 'set-1', dayNumber: 1 };
  const s2 = { ...s1, id: 'set-2', dayNumber: 2 };
  let history = upsertDailyVocabSet([], s1);
  history = upsertDailyVocabSet(history, s2);
  assert.equal(history.length, 2);
  assert.equal(history[0].id, 'set-2');
  assert.equal(computeNextDayNumber(history), 3);

  const afterRemove = removeDailyVocabSet(history, 'set-2');
  assert.equal(afterRemove.length, 1);
  assert.equal(afterRemove[0].id, 'set-1');
});

test('WhatsApp and Telegram share builders include level, date, 15 words, and gogermany.club', () => {
  const set = buildStarterDailyVocabSet(new Date(2026, 11, 14));
  const text = buildWhatsAppShareText(set);
  assert.ok(text.includes('Täglicher Wortschatz (B1)'));
  assert.ok(text.includes('Tag 01 · 14.12.2026'));
  assert.ok(text.includes('1. *der Termin, die Termine*'));
  assert.ok(text.includes('15. *teilnehmen – nahm teil – hat teilgenommen*'));
  assert.ok(text.includes('gogermany.club'));

  const a1Set = buildStarterA1VocabSet(new Date(2026, 11, 14));
  const a1Text = buildWhatsAppShareText(a1Set);
  assert.ok(a1Text.includes('A1 · Wortschatz für Anfänger (15 Wörter)'));

  assert.ok(buildWhatsAppShareUrl(set).startsWith('https://wa.me/?text='));
  assert.ok(buildTelegramShareUrl(set).startsWith('https://t.me/share/url?url='));
});

test('buildOfflineFallbackDailyVocabSet returns 15 valid unique words for every level A1–C2 and alternates A1 sets', async () => {
  const { buildOfflineFallbackDailyVocabSet } = await import(
    '../data/dailyVocabOfflineSets.ts'
  );
  const levels = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'] as const;
  for (const level of levels) {
    const set = buildOfflineFallbackDailyVocabSet({
      level,
      topicId: level === 'A1' ? 'a1-zufaellig' : 'zufaellig',
      topicLabel: 'Test-Thema',
      dayNumber: 2,
      seed: 12345,
      date: new Date(2026, 11, 14),
    });
    assert.equal(set.source, 'offline');
    assert.equal(set.level, level);
    assert.equal(set.items.length, 15);
    const seen = new Set<string>();
    for (const item of set.items) {
      assert.ok(item.word.length > 0);
      assert.ok(item.explanationDe.length > 0);
      assert.ok(item.exampleDe.length > 0);
      assert.ok(item.arabic.length > 0);
      assert.ok(item.clozeSentence.includes('_____'));
      const key = normalizeLemmaKey(item.baseLemma);
      assert.equal(seen.has(key), false);
      seen.add(key);
    }
  }

  // Verify A1 alternates cleanly to second beginner set when primary words are already used
  const a1First = buildOfflineFallbackDailyVocabSet({
    level: 'A1',
    topicId: 'a1-zufaellig',
    topicLabel: 'Alltag',
    dayNumber: 1,
    seed: 1,
  });
  const a1Second = buildOfflineFallbackDailyVocabSet({
    level: 'A1',
    topicId: 'a1-zufaellig',
    topicLabel: 'Alltag',
    dayNumber: 2,
    seed: 2,
    usedWords: a1First.items.map((x) => x.baseLemma),
  });
  assert.notEqual(a1First.items[0].baseLemma, a1Second.items[0].baseLemma);
  assert.equal(a1Second.items.length, 15);
});

test('formatDailyVocabDiagnosticTag maps API errors to precise short technical labels', async () => {
  const { formatDailyVocabDiagnosticTag, normalizeDailyVocabItemFormatting } = await import(
    './dailyVocabLogic'
  );
  assert.equal(
    formatDailyVocabDiagnosticTag({ httpStatus: 401, errorCode: 'API_KEY_MISSING' }),
    '401 Key fehlt'
  );
  assert.equal(
    formatDailyVocabDiagnosticTag({ httpStatus: 404, errorCode: 'MODEL_NOT_FOUND' }),
    '404 Modellname'
  );
  assert.equal(
    formatDailyVocabDiagnosticTag({ httpStatus: 404, isHtml: true }),
    '404 Endpunkt fehlt'
  );
  assert.equal(
    formatDailyVocabDiagnosticTag({ httpStatus: 429, errorCode: 'RATE_LIMITED' }),
    '429 Limit'
  );
  assert.equal(
    formatDailyVocabDiagnosticTag({ httpStatus: 503, errorCode: 'SERVICE_UNAVAILABLE' }),
    '503 Modell überlastet'
  );
  assert.equal(
    formatDailyVocabDiagnosticTag({ httpStatus: 504 }),
    '504 Timeout'
  );
  assert.equal(
    formatDailyVocabDiagnosticTag({ isInvalidJson: true }),
    'Ungültige KI-Antwort (JSON)'
  );
  assert.equal(
    formatDailyVocabDiagnosticTag({ isNetwork: true, rawMessage: 'NetworkError when attempting to fetch resource.' }),
    'NetworkError / CORS'
  );
  assert.equal(
    formatDailyVocabDiagnosticTag({ isTimeout: true }),
    'Timeout (Zeitüberschreitung)'
  );

  // Verify A1 normalization lowercases leading capitalized noun articles and trims hint period
  const normalizedA1 = normalizeDailyVocabItemFormatting(
    {
      word: 'Der Apfel, die Äpfel',
      partOfSpeech: 'Nomen',
      explanationDe: 'Rotes Obst.',
      exampleDe: 'Ich esse einen Apfel.',
    },
    'A1'
  );
  assert.equal(normalizedA1.word, 'der Apfel, die Äpfel');
  assert.equal(normalizedA1.explanationDe, 'Rotes Obst');
  assert.equal(detectGermanNounArticle(normalizedA1.word, 'Nomen'), 'der');
});

test('sanitizeDebugEndpointUrl strips query parameters and hashes while preserving exact endpoint path', async () => {
  const { sanitizeDebugEndpointUrl } = await import('./dailyVocabLogic.ts');
  assert.equal(
    sanitizeDebugEndpointUrl(
      'https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=SECRET_123#frag'
    ),
    'https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent'
  );
  assert.equal(
    sanitizeDebugEndpointUrl('https://www.gogermany.club/api/ai/daily-vocab'),
    'https://www.gogermany.club/api/ai/daily-vocab'
  );
  assert.equal(
    sanitizeDebugEndpointUrl('/api/ai/daily-vocab?foo=bar'),
    '/api/ai/daily-vocab'
  );
  assert.equal(sanitizeDebugEndpointUrl(''), '');
});

test('formatDailyVocabDebugDetail reveals exact failed endpoint URL and HTTP 404 cleanly', async () => {
  const { formatDailyVocabDebugDetail } = await import('./dailyVocabLogic.ts');
  assert.equal(
    formatDailyVocabDebugDetail({
      httpStatus: 404,
      isHtml: true,
      failedUrl: 'https://www.gogermany.club/api/ai/daily-vocab',
    }),
    'Fehlgeschlagener Endpunkt: https://www.gogermany.club/api/ai/daily-vocab (HTTP 404)'
  );

  assert.equal(
    formatDailyVocabDebugDetail({
      attemptedEndpoints: [
        {
          url: 'https://www.gogermany.club/api/ai/daily-vocab',
          httpStatus: 404,
          tag: '404 Endpunkt fehlt',
        },
        {
          url: 'https://gogermany-example.europe-west2.run.app/api/ai/daily-vocab',
          httpStatus: 404,
          tag: '404 Endpunkt fehlt',
        },
        {
          url: 'https://www.gogermany.club/api/ai/daily-vocab?retry=1',
          httpStatus: 404,
          tag: '404 Endpunkt fehlt',
        },
      ],
    }),
    'Geprüfte Endpunkte: https://www.gogermany.club/api/ai/daily-vocab (HTTP 404) · https://gogermany-example.europe-west2.run.app/api/ai/daily-vocab (HTTP 404)'
  );
});

test('buildDailyVocabEndpointCandidates routes gogermany.club directly to Cloud Run and keeps same-origin first on localhost/*.run.app', async () => {
  const { buildDailyVocabEndpointCandidates } = await import('./dailyVocabLogic.ts');
  const cloudRunBase =
    'https://gogermany-deutsch-lernen-mit-prof-khalid-559258379333.europe-west2.run.app';

  // Static hosts (gogermany.club, www.gogermany.club, GitHub Pages) must NOT call /api/... on gogermany.club
  for (const staticOrigin of [
    'https://gogermany.club',
    'https://www.gogermany.club',
    'https://profkhalid.github.io',
  ]) {
    const urls = buildDailyVocabEndpointCandidates('/api/ai/daily-vocab', {
      origin: staticOrigin,
      apiBaseOverride: '',
      fallbackCloudRunBase: cloudRunBase,
    });
    assert.deepEqual(urls, [`${cloudRunBase}/api/ai/daily-vocab`]);
  }

  // Localhost uses same-origin first, then Cloud Run fallback
  const localUrls = buildDailyVocabEndpointCandidates('/api/ai/daily-vocab', {
    origin: 'http://localhost:3000',
    apiBaseOverride: '',
    fallbackCloudRunBase: cloudRunBase,
  });
  assert.deepEqual(localUrls, [
    'http://localhost:3000/api/ai/daily-vocab',
    `${cloudRunBase}/api/ai/daily-vocab`,
  ]);

  // Deduplicates when active *.run.app origin already matches configured/fallback Cloud Run base
  const deduped = buildDailyVocabEndpointCandidates('/api/ai/daily-vocab', {
    origin: cloudRunBase,
    apiBaseOverride: cloudRunBase,
    fallbackCloudRunBase: cloudRunBase,
  });
  assert.deepEqual(deduped, [`${cloudRunBase}/api/ai/daily-vocab`]);
});

test('extractDailyVocabItemsFromRawText unwraps direct JSON, assistant reply, and Gemini REST candidates envelope', async () => {
  const { extractDailyVocabItemsFromRawText } = await import('./dailyVocabLogic.ts');
  const starter = buildStarterA1VocabSet(new Date(2026, 11, 14));
  const payload = JSON.stringify({ items: starter.items });

  const directItems = extractDailyVocabItemsFromRawText(payload, 'A1');
  assert.ok(directItems);
  assert.equal(directItems.length, 15);
  assert.equal(directItems[0].word, 'der Tisch, die Tische');

  const geminiEnvelope = JSON.stringify({
    candidates: [
      {
        content: {
          parts: [{ text: '```json\n' + payload + '\n```' }],
        },
      },
    ],
  });
  const geminiItems = extractDailyVocabItemsFromRawText(geminiEnvelope, 'A1');
  assert.ok(geminiItems);
  assert.equal(geminiItems.length, 15);
  assert.equal(geminiItems[0].arabic, 'الطاولة');
});



