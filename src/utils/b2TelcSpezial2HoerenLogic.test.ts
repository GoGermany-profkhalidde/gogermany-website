import test from 'node:test';
import assert from 'node:assert/strict';
import { B2_TELC_SPEZIAL2_ALL_TOPICS } from '../data/b2TelcSpezial2Data';
import {
  B2_TELC_SPEZIAL2_HOEREN_ALL_TOPICS,
  B2_TELC_SPEZIAL2_HOEREN_COMPLETE_ALL_TOPICS,
  B2_TELC_SPEZIAL2_HOEREN_TEIL2_ALL_TOPICS,
  B2_TELC_SPEZIAL2_HOEREN_TEIL3_ALL_TOPICS,
  findB2TelcSpezial2HoerenTeil2TopicById,
  findB2TelcSpezial2HoerenTeil3TopicById,
  findB2TelcSpezial2HoerenTopicById,
} from '../data/b2TelcSpezial2HoerenData';
import {
  buildB2TelcSpezial2HoerenEvidence,
  evaluateB2TelcSpezial2HoerenTopic,
  formatHoerenPoints,
  getOptionalHoerenTeil2Mp3Path,
  getOptionalHoerenTeil3Mp3Path,
  getOriginalHoerenMp3Path,
  isB2TelcSpezial2HoerenUnlocked,
  pickRandomB2TelcSpezial2HoerenTopic,
  SPEZIAL2_HOEREN_MAX_POINTS,
  SPEZIAL2_HOEREN_ORIGINAL_MP3_LIMIT,
  SPEZIAL2_HOEREN_POINTS_PER_ITEM,
  SPEZIAL2_HOEREN_TEIL2_POINTS_PER_ITEM,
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

const EXPECTED_TEIL2_TOC_TITLES: readonly string[] = [
  'Matthias',
  'Obst und Gemüse',
  'Lisa Eisenberg 1',
  'Frau Eichhorn',
  'Herr Böhm',
  'Herr Gasser und Frau Janke',
  'Influencerin Maria',
  'Dorothea',
  'Suza Hotop',
  'SUZA HOTOP',
  'Professor Steiner · Steiner vermittelt',
  'Professor Steiner · Steiner möchte',
  'Mallorca',
  'Mallorca',
  'IN DEM RESTAURANT',
  'Julia',
  'Carina',
  'Carina · 1',
  'Carina · 2',
  'Frau Schenk',
  'Frau Schenk',
  'Herr Karimov',
  'MARKUS',
  'Markus',
  'Roland · Spielen',
  'Roland · aufsteigen',
  'Roland · einer höheren Lige',
  'Die Deutschen machen',
  'Herr Scherer',
  'beim wettkampf',
  'Vanessa',
  'Zu Beginn',
  'Die TU Dresden',
  'Lisa Eisenberg 2',
  'Franz Schumacher',
  'Meron Makeba',
  'Frau Kedar Malta',
  'Frau Keder aus Malta',
  'Nadine Wagner',
  'Mirjam Pressier',
  'Mirjam Pressier',
  'Frau Pesina',
  'Herr Werner',
  'Wohnmobil',
  'Straßenkinder - Die Kinder (Kids)',
  'Familie - Eltern',
  'Revolution Day',
  'Bicycle',
  'Die Radiosendung',
  'psychische',
  'Herr Kemper',
  'Frau Hahn',
  'Wohnmobilen',
  'Bibliothek',
  'Eisschwimmen',
  'Die Ausbildung',
  'Thomas',
  'Frau Kiddar 3',
  'Matteo',
  'Mallorca (Neu)',
  'Janis',
  'Journalisten - Weber',
  'Lukas',
  'Dr. Lenz',
  'Frau Seidel',
  'Jonas',
  'Laura',
  'Martin',
  'Auslöser',
  'David',
  'Leo Berger',
  'Nora',
  'Tarek',
];

test('contains all 73 Hören Teil 2 topics (01–73) with exact original TOC titles without touching Teil 1 or Lesen/SB', () => {
  assert.equal(B2_TELC_SPEZIAL2_HOEREN_TEIL2_ALL_TOPICS.length, 73);
  assert.equal(B2_TELC_SPEZIAL2_HOEREN_ALL_TOPICS.length, 62);
  assert.equal(B2_TELC_SPEZIAL2_ALL_TOPICS.length, 71);

  const ids = new Set<string>();
  B2_TELC_SPEZIAL2_HOEREN_TEIL2_ALL_TOPICS.forEach((topic, index) => {
    const expectedNum = index + 1;
    const expectedCode = String(expectedNum).padStart(2, '0');
    const expectedToc = EXPECTED_TEIL2_TOC_TITLES[index];

    assert.equal(topic.topicNumber, expectedNum);
    assert.equal(topic.code, expectedCode);
    assert.equal(topic.tocTitle, expectedToc);
    assert.equal(topic.title, `${expectedCode} ${expectedToc}`);
    assert.equal(topic.part, 2);
    assert.equal(topic.maxPoints, SPEZIAL2_HOEREN_MAX_POINTS);
    assert.equal(topic.originalMp3Path, undefined);
    assert.equal(
      topic.optionalMp3ProbePath,
      getOptionalHoerenTeil2Mp3Path(expectedNum)
    );
    assert.equal(ids.has(topic.id), false, `Duplicate Teil 2 ID: ${topic.id}`);
    ids.add(topic.id);
    assert.equal(findB2TelcSpezial2HoerenTeil2TopicById(topic.id)?.id, topic.id);
    assert.equal(findB2TelcSpezial2HoerenTopicById(topic.id)?.id, topic.id);
  });
});

test('every Hören Teil 2 topic has 10 valid R/F items (46–55), Moderator+Gast transcript with verbatim evidenceQuote, DE+AR explanations, and zero watermarks', () => {
  for (const topic of B2_TELC_SPEZIAL2_HOEREN_TEIL2_ALL_TOPICS) {
    assert.equal(topic.items.length, 10, `${topic.title} must have 10 items`);
    assert.equal(
      topic.transcriptMessages.length,
      10,
      `${topic.title} must have 10 interview segments`
    );
    assert.ok(topic.guestName && topic.guestName.trim().length > 1, `${topic.title} guestName`);
    assert.equal(WATERMARK_RE.test(topic.title), false, `Watermark in ${topic.title}`);

    topic.items.forEach((item, idx) => {
      const expectedNum = (46 + idx) as
        | 46
        | 47
        | 48
        | 49
        | 50
        | 51
        | 52
        | 53
        | 54
        | 55;
      const msg = topic.transcriptMessages[idx];
      assert.equal(item.number, expectedNum);
      assert.equal(msg.number, expectedNum);
      assert.equal(typeof item.solution, 'boolean');
      assert.ok(item.statement.trim().length > 8, `Teil 2 ${topic.code} #${item.number} statement`);
      assert.ok(
        msg.moderatorQuestion && msg.moderatorQuestion.trim().length > 10,
        `Teil 2 ${topic.code} #${item.number} moderatorQuestion`
      );
      assert.ok(msg.guestName && msg.guestName.trim().length > 1, `Teil 2 ${topic.code} #${item.number} guestName`);
      assert.ok(msg.text.trim().length > 35, `Teil 2 ${topic.code} #${item.number} guest reply`);
      assert.ok(
        msg.text.includes(item.evidenceQuote),
        `Teil 2 ${topic.code} #${item.number}: evidenceQuote "${item.evidenceQuote}" not verbatim in "${msg.text}"`
      );
      assert.ok(item.explanationDe.trim().length > 10, `Teil 2 ${topic.code} #${item.number} DE`);
      assert.ok(
        ARABIC_RE.test(item.explanationAr),
        `Teil 2 ${topic.code} #${item.number} Arabic explanation must contain Arabic text`
      );

      for (const field of [
        item.statement,
        msg.moderatorQuestion,
        msg.text,
        item.evidenceQuote,
        item.explanationDe,
        item.explanationAr,
      ]) {
        assert.equal(
          WATERMARK_RE.test(field),
          false,
          `Watermark detected in Teil 2 topic ${topic.code} #${item.number}`
        );
      }
    });
  }
});

test('evaluates Hören Teil 2 Topic 01 Matthias (R,R,R,R,F,F,R,R,R,F) at 2.5 pts/item and builds [46]–[55] anchors post-submit only', () => {
  assert.equal(SPEZIAL2_HOEREN_TEIL2_POINTS_PER_ITEM, 2.5);
  const matthias = B2_TELC_SPEZIAL2_HOEREN_TEIL2_ALL_TOPICS[0];
  assert.equal(matthias.title, '01 Matthias');

  const perfect = evaluateB2TelcSpezial2HoerenTopic(matthias, {
    46: true,
    47: true,
    48: true,
    49: true,
    50: false,
    51: false,
    52: true,
    53: true,
    54: true,
    55: false,
  });
  assert.equal(perfect.correctCount, 10);
  assert.equal(perfect.totalCount, 10);
  assert.equal(perfect.earnedPoints, 25);
  assert.equal(perfect.maxPoints, 25);
  assert.equal(perfect.percentage, 100);
  assert.equal(perfect.passed, true);

  const partial = evaluateB2TelcSpezial2HoerenTopic(matthias, {
    46: true,
    47: true,
    48: true,
    49: true,
    50: false,
    51: false,
    52: true,
    53: true,
    54: true,
    55: true, // wrong
  });
  assert.equal(partial.correctCount, 9);
  assert.equal(partial.earnedPoints, 22.5);
  assert.equal(formatHoerenPoints(partial.earnedPoints), '22,5');
  assert.equal(formatHoerenPoints(partial.maxPoints), '25');
  assert.equal(partial.percentage, 90);
  assert.equal(partial.passed, true);

  const evidence = buildB2TelcSpezial2HoerenEvidence(matthias, perfect);
  assert.equal(evidence.anchorsByMessage.size, 10);
  assert.equal(evidence.feedbackByNumber.size, 10);
  assert.equal(evidence.feedbackByNumber.get(46)?.correctAnswerLabel, 'Richtig (+)');
  assert.equal(evidence.feedbackByNumber.get(50)?.correctAnswerLabel, 'Falsch (−)');
  assert.equal(evidence.anchorsByMessage.get(46)?.[0]?.anchorId, 'sp2-hv2-01-46');

  const emptyEvidence = buildB2TelcSpezial2HoerenEvidence(matthias, null);
  assert.equal(emptyEvidence.anchorsByMessage.size, 0);
  assert.equal(emptyEvidence.feedbackByNumber.size, 0);
});

test('Hören Teil 2 random picker spans all 73 interviews, gates 02–73, and evaluates 42 Frau Pesina & 73 Tarek accurately', () => {
  const first = pickRandomB2TelcSpezial2HoerenTopic(
    B2_TELC_SPEZIAL2_HOEREN_TEIL2_ALL_TOPICS,
    { rng: () => 0 }
  );
  const last = pickRandomB2TelcSpezial2HoerenTopic(
    B2_TELC_SPEZIAL2_HOEREN_TEIL2_ALL_TOPICS,
    { rng: () => 0.9999 }
  );
  assert.equal(first?.code, '01');
  assert.equal(first?.title, '01 Matthias');
  assert.equal(last?.code, '73');
  assert.equal(last?.title, '73 Tarek');

  const excluded = pickRandomB2TelcSpezial2HoerenTopic(
    B2_TELC_SPEZIAL2_HOEREN_TEIL2_ALL_TOPICS,
    { excludeId: 'b2sp2-hv2-01', rng: () => 0 }
  );
  assert.equal(excluded?.code, '02');
  assert.equal(getOptionalHoerenTeil2Mp3Path(1), '/audio/teil2/01.mp3');
  assert.equal(getOptionalHoerenTeil2Mp3Path(73), '/audio/teil2/73.mp3');
  assert.notEqual(getOptionalHoerenTeil2Mp3Path(1), getOriginalHoerenMp3Path(1));

  // Guest gating through topic 73
  for (let n = 42; n <= 73; n += 1) {
    assert.equal(isB2TelcSpezial2HoerenUnlocked(n, false, false), false);
    assert.equal(isB2TelcSpezial2HoerenUnlocked(n, true, false), true);
    assert.equal(isB2TelcSpezial2HoerenUnlocked(n, false, true), true);
  }

  // Spot-check 42 Frau Pesina (R,R,R,F,F,F,R,F,F,R)
  const pesina = findB2TelcSpezial2HoerenTeil2TopicById('b2sp2-hv2-42');
  assert.ok(pesina);
  assert.equal(pesina.title, '42 Frau Pesina');
  const pesinaEval = evaluateB2TelcSpezial2HoerenTopic(pesina, {
    46: true,
    47: true,
    48: true,
    49: false,
    50: false,
    51: false,
    52: true,
    53: false,
    54: false,
    55: true,
  });
  assert.equal(pesinaEval.correctCount, 10);
  assert.equal(pesinaEval.earnedPoints, 25);
  assert.equal(pesinaEval.passed, true);

  // Spot-check 73 Tarek (R,F,R,F,F,F,R,F,R,R)
  const tarek = findB2TelcSpezial2HoerenTeil2TopicById('b2sp2-hv2-73');
  assert.ok(tarek);
  assert.equal(tarek.title, '73 Tarek');
  const tarekEval = evaluateB2TelcSpezial2HoerenTopic(tarek, {
    46: true,
    47: false,
    48: true,
    49: false,
    50: false,
    51: false,
    52: true,
    53: false,
    54: true,
    55: true,
  });
  assert.equal(tarekEval.correctCount, 10);
  assert.equal(tarekEval.earnedPoints, 25);
  assert.equal(tarekEval.passed, true);
});

const EXPECTED_TEIL3_TOC_TITLES: readonly string[] = [
  'Telefon',
  'Musikfestivals',
  'Musikfestivals',
  'Fahrschule',
  'Im Süden Deutschlands regnen',
  'Im Süden Deutschlands Schnee',
  'INTERNET PRÜFEN',
  'EHRENAMTS',
  'EHRENAMTS',
  'Demonstration',
  'Wochenanfang',
  'Im August',
  'Fundbüro',
  'Ausgang 26',
  'Ausgang 26',
  'Blutspenden',
  'Reitturnier',
  'Delikatessen',
  'Für ein Konzert (dem Bus gratis)',
  'Für ein Konzert (in der ganzen Stadt )',
  'In Raum C23',
  'Trainingsausfahrten',
  'Das Geschäft',
  'Nach einer Großdemonstration',
  'Das Fest · Fahrkarte',
  'Das Fest · Fahrkarte',
  'Radio Konzert',
  'Sie Hören Den Anrufbeantworter-Buchhandlung',
  'Bayern Radio',
  'Die Gruppe Die Prinzen',
  'spätestens in Hannover',
  'Für das Konzert mit Romano',
  'Gartenausstellung KöGa',
  'den Opel-Zoo',
  'Der Christkindlesmarkt in Nürnberg',
  'Alle Flüge der Fluglinie',
  'Auto gewinnen',
  'Die Fahrradtouren von Berlin',
  'Die Literaturmesse für Kleinverleger',
  'Fußballspiels im Ostpark',
  'Das Treffen',
  'im Frankfurter Zoo',
  'Ein Teil der kostenlosen',
  'Auf der Viktoriabrücke',
  'Die Buchpräsentation',
  'Konzert ist am 29 Mai',
  'Autobahn A4 / 50 cent',
  'Beim Klassik-Radio',
  'Open-Air-Kino',
  'Aktionstag',
  'Klavierkonzert',
  'Süddeutschland',
  'Zugverkehr',
  'Musikfest',
  'Akrobatik-Show im Park',
  'In Raum C23',
];

test('contains all 56 Hören Teil 3 topics (01–56) and 191 total Hören exercises while preserving 71 Lesen/SB, 62 Teil 1 & 73 Teil 2', () => {
  assert.equal(B2_TELC_SPEZIAL2_ALL_TOPICS.length, 71);
  assert.equal(B2_TELC_SPEZIAL2_HOEREN_ALL_TOPICS.length, 62);
  assert.equal(B2_TELC_SPEZIAL2_HOEREN_TEIL2_ALL_TOPICS.length, 73);
  assert.equal(B2_TELC_SPEZIAL2_HOEREN_TEIL3_ALL_TOPICS.length, 56);
  assert.equal(B2_TELC_SPEZIAL2_HOEREN_COMPLETE_ALL_TOPICS.length, 191);

  const ids = new Set<string>();
  B2_TELC_SPEZIAL2_HOEREN_TEIL3_ALL_TOPICS.forEach((topic, index) => {
    const expectedNum = index + 1;
    const expectedCode = String(expectedNum).padStart(2, '0');
    const expectedToc = EXPECTED_TEIL3_TOC_TITLES[index];

    assert.equal(topic.topicNumber, expectedNum);
    assert.equal(topic.code, expectedCode);
    assert.equal(topic.tocTitle, expectedToc);
    assert.equal(topic.title, `${expectedCode} ${expectedToc}`);
    assert.equal(topic.part, 3);
    assert.equal(topic.maxPoints, SPEZIAL2_HOEREN_MAX_POINTS);
    assert.equal(topic.originalMp3Path, undefined);
    assert.equal(
      topic.optionalMp3ProbePath,
      getOptionalHoerenTeil3Mp3Path(expectedNum)
    );
    assert.notEqual(
      topic.optionalMp3ProbePath,
      getOriginalHoerenMp3Path(expectedNum)
    );
    assert.notEqual(
      topic.optionalMp3ProbePath,
      getOptionalHoerenTeil2Mp3Path(expectedNum)
    );
    assert.equal(ids.has(topic.id), false, `Duplicate Teil 3 ID: ${topic.id}`);
    ids.add(topic.id);
    assert.equal(findB2TelcSpezial2HoerenTeil3TopicById(topic.id)?.id, topic.id);
    assert.equal(findB2TelcSpezial2HoerenTopicById(topic.id)?.id, topic.id);
  });
});

test('every Hören Teil 3 topic has 5 valid R/F items (56–60), verbatim evidenceQuote in announcement, DE+AR explanations, and zero watermarks', () => {
  for (const topic of B2_TELC_SPEZIAL2_HOEREN_TEIL3_ALL_TOPICS) {
    assert.equal(topic.items.length, 5, `Teil 3 ${topic.title} must have 5 items`);
    assert.equal(
      topic.transcriptMessages.length,
      5,
      `Teil 3 ${topic.title} must have 5 announcements`
    );
    assert.equal(WATERMARK_RE.test(topic.title), false, `Watermark in ${topic.title}`);

    topic.items.forEach((item, idx) => {
      const expectedNum = (56 + idx) as 56 | 57 | 58 | 59 | 60;
      const msg = topic.transcriptMessages[idx];
      assert.equal(item.number, expectedNum);
      assert.equal(msg.number, expectedNum);
      assert.equal(typeof item.solution, 'boolean');
      assert.ok(item.statement.trim().length > 8, `Teil 3 ${topic.code} #${item.number} statement`);
      assert.ok(msg.text.trim().length > 35, `Teil 3 ${topic.code} #${item.number} announcement`);
      assert.ok(
        msg.text.includes(item.evidenceQuote),
        `Teil 3 ${topic.code} #${item.number}: evidenceQuote "${item.evidenceQuote}" not verbatim in "${msg.text}"`
      );
      assert.ok(item.explanationDe.trim().length > 10, `Teil 3 ${topic.code} #${item.number} DE`);
      assert.ok(
        ARABIC_RE.test(item.explanationAr),
        `Teil 3 ${topic.code} #${item.number} Arabic explanation must contain Arabic text`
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
          `Watermark detected in Teil 3 topic ${topic.code} #${item.number}`
        );
      }
    });
  }
});

test('evaluates Hören Teil 3 Topic 01 Telefon (R,F,F,F,F) & Topic 56 In Raum C23 (F,R,F,F,R) at 5 pts/item, builds [56]–[60] anchors post-submit only, and random picker spans all 191 Hören exercises', () => {
  assert.equal(SPEZIAL2_HOEREN_POINTS_PER_ITEM, 5);
  const telefon = B2_TELC_SPEZIAL2_HOEREN_TEIL3_ALL_TOPICS[0];
  assert.equal(telefon.title, '01 Telefon');

  const perfect01 = evaluateB2TelcSpezial2HoerenTopic(telefon, {
    56: true,
    57: false,
    58: false,
    59: false,
    60: false,
  });
  assert.equal(perfect01.correctCount, 5);
  assert.equal(perfect01.totalCount, 5);
  assert.equal(perfect01.earnedPoints, 25);
  assert.equal(perfect01.maxPoints, 25);
  assert.equal(perfect01.percentage, 100);
  assert.equal(perfect01.passed, true);

  const evidence = buildB2TelcSpezial2HoerenEvidence(telefon, perfect01);
  assert.equal(evidence.anchorsByMessage.size, 5);
  assert.equal(evidence.feedbackByNumber.size, 5);
  assert.equal(evidence.feedbackByNumber.get(56)?.correctAnswerLabel, 'Richtig (+)');
  assert.equal(evidence.feedbackByNumber.get(57)?.correctAnswerLabel, 'Falsch (−)');
  assert.equal(evidence.anchorsByMessage.get(56)?.[0]?.anchorId, 'sp2-hv3-01-56');

  const emptyEvidence = buildB2TelcSpezial2HoerenEvidence(telefon, null);
  assert.equal(emptyEvidence.anchorsByMessage.size, 0);
  assert.equal(emptyEvidence.feedbackByNumber.size, 0);

  const raum56 = findB2TelcSpezial2HoerenTeil3TopicById('b2sp2-hv3-56');
  assert.ok(raum56);
  assert.equal(raum56.title, '56 In Raum C23');
  const perfect56 = evaluateB2TelcSpezial2HoerenTopic(raum56, {
    56: false,
    57: true,
    58: false,
    59: false,
    60: true,
  });
  assert.equal(perfect56.correctCount, 5);
  assert.equal(perfect56.earnedPoints, 25);
  assert.equal(perfect56.passed, true);

  // Guest gating: 01 free, 02..56 locked
  assert.equal(isB2TelcSpezial2HoerenUnlocked(1, false, false), true);
  for (let n = 2; n <= 56; n += 1) {
    assert.equal(isB2TelcSpezial2HoerenUnlocked(n, false, false), false);
    assert.equal(isB2TelcSpezial2HoerenUnlocked(n, true, false), true);
  }

  // Random picker across all 191 Hören exercises
  const firstAll = pickRandomB2TelcSpezial2HoerenTopic(
    B2_TELC_SPEZIAL2_HOEREN_COMPLETE_ALL_TOPICS,
    { rng: () => 0 }
  );
  const lastAll = pickRandomB2TelcSpezial2HoerenTopic(
    B2_TELC_SPEZIAL2_HOEREN_COMPLETE_ALL_TOPICS,
    { rng: () => 0.9999 }
  );
  assert.equal(firstAll?.id, 'b2sp2-hv1-01');
  assert.equal(lastAll?.id, 'b2sp2-hv3-56');
  assert.equal(lastAll?.title, '56 In Raum C23');
});
