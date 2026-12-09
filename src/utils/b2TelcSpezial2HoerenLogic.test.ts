import test from 'node:test';
import assert from 'node:assert/strict';
import { B2_TELC_SPEZIAL2_ALL_TOPICS } from '../data/b2TelcSpezial2Data';
import {
  B2_TELC_SPEZIAL2_HOEREN_ALL_TOPICS,
  findB2TelcSpezial2HoerenTopicById,
} from '../data/b2TelcSpezial2HoerenData';
import {
  buildB2TelcSpezial2HoerenEvidence,
  evaluateB2TelcSpezial2HoerenTopic,
  getOriginalHoerenMp3Path,
  isB2TelcSpezial2HoerenUnlocked,
  pickRandomB2TelcSpezial2HoerenTopic,
  SPEZIAL2_HOEREN_MAX_POINTS,
  SPEZIAL2_HOEREN_ORIGINAL_MP3_LIMIT,
} from './b2TelcSpezial2HoerenLogic';

const EXPECTED_TOC_TITLES: readonly string[] = [
  'Die Deutsche Lufthansa',
  'Die Deutsche Lufthansa 2',
  'Die Piloten der Lufthansa 3',
  'Die Stadt Friedrichsberg',
  'Erdbeben',
  'Bierkonsum',
  'Bierkonsum',
  'DeutschesSchiff',
  'WenigerVögel - Viele Kunden',
  'Europäischen Union',
  'Unwetterschäden',
  'nicht sicher',
  'Es ist unklar',
  'Frau Jürgens',
  'Die Wahlbeteiligung',
  'Die Wetterlage in den Alpen',
  'Wetter lang in den Alpen',
  'INSEL BALI',
  'Die Fluggeselschaft',
  'Der Fluggesellschaft',
  'Der Bau',
  '50-Euro',
  'Das Schladminger',
  'Bei den Europawahlen (Linksparteien )',
  'Bei den Europawahlen (die CDU und CSU )',
  'Die Bundesländer',
  'Bio-Siegels',
  'Berufen (bonbon)',
  'Die Zahl der Arbeitslosen',
  'BILD AM SONNTAG',
  'Studentenparty in Frankreich',
  'Deutsche Filmmuseum',
  'Ein Treffen bei der Integrationsbeauftragten',
  'die Konjunkturentwicklung negativ',
  'internationalen Konferenz',
  'Um Tickets zu gewinnen',
  'Die tschechische Stadt Pilsen',
  'Laut Statistischem Bundesamt',
  'In Frankfurt haben Manager',
  'Für die Polizei in Berlin',
  'Die Sprecherin ist verheiratet',
  'Bei der Sportveranstaltung',
  'Das Bundesfamilienministerium',
  'Meeresküsten',
  'Bauern warnen',
  'Nach Ansicht mancher',
  'Elbjazz-Festival',
  'Bürger',
  'Nord-Ostsee',
  'AirBerlin',
  'Softdrinks',
  'Co-Living',
  'Homeoffice',
  'Paris',
  'Japan',
  'Theaterpremiere',
  'Lorenzo',
  'EU-Klimapaket',
  'Frühzeitige',
  'Fahrkarten',
  'Busfahrer',
  'Belegschaftsengpass',
];

const WATERMARK_RE = /telccfree|@m\.naji_1|telegram|instagram/i;
const ARABIC_RE = /[\u0600-\u06FF]/;

test('contains all 62 Hören Teil 1 topics (01–62) with exact original TOC titles and preserves 71 Lesen/SB topics', () => {
  assert.equal(B2_TELC_SPEZIAL2_HOEREN_ALL_TOPICS.length, 62);
  assert.equal(B2_TELC_SPEZIAL2_ALL_TOPICS.length, 71);

  const ids = new Set<string>();
  B2_TELC_SPEZIAL2_HOEREN_ALL_TOPICS.forEach((topic, index) => {
    const expectedNum = index + 1;
    const expectedCode = String(expectedNum).padStart(2, '0');
    const expectedToc = EXPECTED_TOC_TITLES[index];

    assert.equal(topic.topicNumber, expectedNum);
    assert.equal(topic.code, expectedCode);
    assert.equal(topic.tocTitle, expectedToc);
    assert.equal(topic.title, `${expectedCode} ${expectedToc}`);
    assert.equal(topic.part, 1);
    assert.equal(topic.maxPoints, SPEZIAL2_HOEREN_MAX_POINTS);
    assert.equal(ids.has(topic.id), false, `Duplicate ID: ${topic.id}`);
    ids.add(topic.id);
    assert.equal(findB2TelcSpezial2HoerenTopicById(topic.id)?.id, topic.id);
  });
});

test('maps topics 01–29 to Original-MP3 paths (/audio/01.mp3..29.mp3) and 30–62 to German TTS', () => {
  assert.equal(SPEZIAL2_HOEREN_ORIGINAL_MP3_LIMIT, 29);
  assert.equal(getOriginalHoerenMp3Path(0), null);
  assert.equal(getOriginalHoerenMp3Path(1), '/audio/01.mp3');
  assert.equal(getOriginalHoerenMp3Path(29), '/audio/29.mp3');
  assert.equal(getOriginalHoerenMp3Path(30), null);

  for (const topic of B2_TELC_SPEZIAL2_HOEREN_ALL_TOPICS) {
    if (topic.topicNumber <= 29) {
      assert.equal(
        topic.originalMp3Path,
        `/audio/${topic.code}.mp3`,
        `Topic ${topic.code} must keep its Original-MP3 path`
      );
    } else {
      assert.equal(
        topic.originalMp3Path,
        undefined,
        `Topic ${topic.code} should use de-DE TTS (no MP3 path)`
      );
    }
  }
});

test('every topic has 5 valid R/F items (41–45), verbatim evidenceQuote in transcript, DE+AR explanations, and zero watermarks', () => {
  for (const topic of B2_TELC_SPEZIAL2_HOEREN_ALL_TOPICS) {
    assert.equal(topic.items.length, 5, `${topic.title} must have 5 items`);
    assert.equal(
      topic.transcriptMessages.length,
      5,
      `${topic.title} must have 5 radio messages`
    );
    assert.equal(WATERMARK_RE.test(topic.title), false, `Watermark in ${topic.title}`);

    topic.items.forEach((item, idx) => {
      const expectedNum = (41 + idx) as 41 | 42 | 43 | 44 | 45;
      const msg = topic.transcriptMessages[idx];
      assert.equal(item.number, expectedNum);
      assert.equal(msg.number, expectedNum);
      assert.equal(typeof item.solution, 'boolean');
      assert.ok(item.statement.trim().length > 8, `${topic.code} #${item.number} statement`);
      assert.ok(msg.text.trim().length > 35, `${topic.code} #${item.number} news`);
      assert.ok(
        msg.text.includes(item.evidenceQuote),
        `Topic ${topic.code} #${item.number}: evidenceQuote "${item.evidenceQuote}" not verbatim in news "${msg.text}"`
      );
      assert.ok(item.explanationDe.trim().length > 10, `${topic.code} #${item.number} DE`);
      assert.ok(
        ARABIC_RE.test(item.explanationAr),
        `Topic ${topic.code} #${item.number} Arabic explanation must contain Arabic text`
      );

      for (const field of [
        item.statement,
        msg.text,
        item.evidenceQuote,
        item.explanationDe,
        item.explanationAr,
      ]) {
        assert.equal(
          WATERMARK_RE.test(field),
          false,
          `Watermark detected in topic ${topic.code} #${item.number}`
        );
      }
    });
  }
});

test('enforces guest gating: topic 01 is free, topics 02–62 require approval or admin', () => {
  assert.equal(isB2TelcSpezial2HoerenUnlocked(1, false, false), true);
  for (let n = 2; n <= 62; n += 1) {
    assert.equal(isB2TelcSpezial2HoerenUnlocked(n, false, false), false);
    assert.equal(isB2TelcSpezial2HoerenUnlocked(n, true, false), true);
    assert.equal(isB2TelcSpezial2HoerenUnlocked(n, false, true), true);
  }
});

test('evaluates Topic 01 (F,R,R,F,F) and builds [41]–[45] highlight anchors and bilingual feedback', () => {
  const topic01 = B2_TELC_SPEZIAL2_HOEREN_ALL_TOPICS[0];
  assert.equal(topic01.title, '01 Die Deutsche Lufthansa');

  const perfect = evaluateB2TelcSpezial2HoerenTopic(topic01, {
    41: false,
    42: true,
    43: true,
    44: false,
    45: false,
  });
  assert.equal(perfect.correctCount, 5);
  assert.equal(perfect.earnedPoints, 25);
  assert.equal(perfect.percentage, 100);
  assert.equal(perfect.passed, true);

  const evidence = buildB2TelcSpezial2HoerenEvidence(topic01, perfect);
  assert.equal(evidence.anchorsByMessage.size, 5);
  assert.equal(evidence.feedbackByNumber.size, 5);
  assert.equal(
    evidence.feedbackByNumber.get(41)?.correctAnswerLabel,
    'Falsch (−)'
  );
  assert.equal(
    evidence.feedbackByNumber.get(42)?.correctAnswerLabel,
    'Richtig (+)'
  );

  // Before evaluation, no evidence anchors are produced
  const emptyEvidence = buildB2TelcSpezial2HoerenEvidence(topic01, null);
  assert.equal(emptyEvidence.anchorsByMessage.size, 0);
  assert.equal(emptyEvidence.feedbackByNumber.size, 0);
});

test('random picker spans all 62 topics and excludes the previously played topic', () => {
  const first = pickRandomB2TelcSpezial2HoerenTopic(
    B2_TELC_SPEZIAL2_HOEREN_ALL_TOPICS,
    { rng: () => 0 }
  );
  const last = pickRandomB2TelcSpezial2HoerenTopic(
    B2_TELC_SPEZIAL2_HOEREN_ALL_TOPICS,
    { rng: () => 0.9999 }
  );
  assert.equal(first?.code, '01');
  assert.equal(last?.code, '62');

  const excluded = pickRandomB2TelcSpezial2HoerenTopic(
    B2_TELC_SPEZIAL2_HOEREN_ALL_TOPICS,
    { excludeId: 'b2sp2-hv1-01', rng: () => 0 }
  );
  assert.equal(excluded?.code, '02');
});
