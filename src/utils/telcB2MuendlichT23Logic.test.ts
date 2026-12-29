import assert from 'node:assert/strict';
import test from 'node:test';
import {
  findTelcB2MuendlichT23TopicById,
  TELC_B2_MUENDLICH_T23_ALL_TOPICS,
} from '../data/telcB2MuendlichT23Data';
import {
  buildTelcB2MuendlichT23PrintHtml,
  filterTelcB2MuendlichT23Topics,
  getTelcB2MuendlichCategories,
  getTelcB2MuendlichT23ArticleSpeechText,
  getTelcB2MuendlichT23Teil3SpeechText,
  isTelcB2MuendlichT23Unlocked,
  pickRandomSpezial2MasterCategory,
  pickRandomTelcB2MuendlichT23Topic,
} from './telcB2MuendlichT23Logic';

const EXPECTED_TITLES_01_TO_24 = [
  'Wie entwickelt sich das Rauchen in Deutschland?',
  'Hochzeit nur zu zweit!',
  'Eine Woche ohne Internet!',
  'Soll digitales Unterrichtsmaterial in den Schulen eingesetzt werden?',
  'Alternative Lebensform im Alter',
  'Fast Food kann süchtig machen',
  'Rette Leben mit einer Blutspende',
  'Fernsehen bildet',
  'Der Ruf nach mehr direkter Demokratie',
  'Ein Solarium im Winter - Gut für die Gesundheit?',
  'Elektroautos - Verkehrsmittel der nahen Zukunft?',
  'Gesund durch leben?',
  'Selbst gekocht schmeckt es am besten',
  'Wahlen schon mit 16?',
  'Teilzeitarbeit auch für Männer?',
  'Arbeiten bis 75 - eine utopische Vorstellung?',
  'Die Schuluniform: Pro und Kontra',
  'Leistungssport und Doping',
  'Haushaltsgeräte erleichtern die Hausarbeit',
  'Trinkgeld geben',
  'Gleiche Chancen für Männer und Frauen – gesetzlich geregelt',
  'Musik statt Bohrgeräusche beim Zahnarzt',
  'Hausaufgaben – unnötig oder unvermeidlich?',
  'Gleicher Lohn für alle',
];

const EXPECTED_TITLES_25_TO_53 = [
  'Zweisprachigkeit bei Kindern',
  'Sollen Schönheitsoperationen bei Minderjährigen verboten werden?',
  'Wie lange dürfen Jugendliche abends ausgehen?',
  'Pro und Contra von der Ganztagsschule',
  'Spielen für die Karriere',
  'Praktische Lerntipps',
  'Darf man behalten, was man findet?',
  'Ist Schulqualität messbar?',
  'Sind Klassenfahrten sinnvoll?',
  'Fernsehen macht Kinder dumm',
  'Orthographie und Handschrift heute',
  'Pro-Argumente für Tierversuche: Lebensretter für Menschen',
  'Tiere als Geschenkidee - Eine Überlegung wert',
  'Einkaufen mit dem elektronischen Personalausweis',
  'Die Europäische Union – Pro-Contra',
  'Die Kleinen wollen es wissen',
  'Ist bequemes Essen gut für uns?',
  'Spezielle Schulen für hochbegabte Schüler: Separation oder Integration?',
  'Wie sinnvoll sind Nahrungsergänzungsmittel?',
  'Verbot von Gewaltspielen: Pro und Kontra',
  'Kinder unterschätzen die Gefahren von Handy und Internet',
  'Haustausch',
  'Sparkonto für Kinder',
  'Stadtwohnung oder Haus im Grünen?',
  'Tattoo - Schmuck für die Ewigkeit',
  'Alkoholmissbrauch',
  'Antibiotika',
  'Englisch als weltweite Unternehmenssprache',
  'Glücklich ohne Geld und Karriere',
  'Wo sollen wir einkaufen?',
];

const CANONICAL_CATEGORIES = new Set([
  'Gesundheit',
  'Gesellschaft',
  'Bildung & Medien',
  'Arbeit & Wirtschaft',
  'Alltag & Umwelt',
]);

test('catalog preserves topics 01–24 and completes all 54 PDF topics (01–54) cleanly with zero watermarks', () => {
  assert.equal(TELC_B2_MUENDLICH_T23_ALL_TOPICS.length, 54);
  const actualTitles = TELC_B2_MUENDLICH_T23_ALL_TOPICS.map((t) => t.title);
  assert.deepEqual(actualTitles.slice(0, 24), EXPECTED_TITLES_01_TO_24);
  assert.deepEqual(actualTitles.slice(24), EXPECTED_TITLES_25_TO_53);

  const categories = getTelcB2MuendlichCategories(TELC_B2_MUENDLICH_T23_ALL_TOPICS);
  assert.equal(categories.length, 6);
  assert.equal(categories[0], 'Alle');

  const forbidden = /Dande Institut|Emine Köse|ÖNEMLİ|drive\.google\.com|Telegram|\uFFFD/i;
  const seenIds = new Set<string>();

  for (let i = 0; i < TELC_B2_MUENDLICH_T23_ALL_TOPICS.length; i++) {
    const topic = TELC_B2_MUENDLICH_T23_ALL_TOPICS[i];
    assert.equal(seenIds.has(topic.id), false, `Duplicate id ${topic.id}`);
    seenIds.add(topic.id);
    assert.equal(topic.number, i + 1);
    assert.equal(topic.numberLabel, String(i + 1).padStart(2, '0'));
    assert.ok(
      CANONICAL_CATEGORIES.has(topic.categoryDe),
      `Unexpected category "${topic.categoryDe}" on topic ${topic.numberLabel}`
    );
    assert.ok(topic.titleAr.trim().length > 3, `Arabic title missing on topic ${topic.numberLabel}`);
    assert.ok(
      topic.teil2.articleParagraphs.length >= 2,
      `Teil 2 article paragraphs missing on topic ${topic.numberLabel}`
    );
    assert.ok(
      topic.teil3.promptDe.trim().length >= 30,
      `Teil 3 prompt missing on topic ${topic.numberLabel}`
    );

    // Collapsible bilingual DE & AR help completeness
    assert.ok(topic.help.proArguments.length >= 3);
    assert.ok(topic.help.contraArguments.length >= 3);
    assert.ok(topic.help.opinionPhrases.length >= 3);
    assert.ok(topic.help.solutionIdeas.length >= 3);
    for (const group of [
      topic.help.proArguments,
      topic.help.contraArguments,
      topic.help.opinionPhrases,
      topic.help.solutionIdeas,
    ]) {
      for (const item of group) {
        assert.ok(item.de.trim().length > 10);
        assert.ok(item.ar.trim().length > 6);
      }
    }

    const serialized = JSON.stringify(topic);
    assert.equal(
      forbidden.test(serialized),
      false,
      `Watermark or broken glyph detected in topic ${topic.numberLabel}`
    );
  }
});

test('guest gating unlocks Thema 01 freely and locks Themen 02–54 until approved or admin', () => {
  const topic01 = findTelcB2MuendlichT23TopicById('b2-muendlich-t23-01');
  const topic02 = findTelcB2MuendlichT23TopicById('b2-muendlich-t23-02');
  const topic25 = findTelcB2MuendlichT23TopicById('b2-muendlich-t23-25');
  const topic46 = findTelcB2MuendlichT23TopicById('b2-muendlich-t23-46');
  const topic54 = findTelcB2MuendlichT23TopicById('b2-muendlich-t23-54');

  assert.ok(topic01 && topic02 && topic25 && topic46 && topic54);

  // Guest user
  assert.equal(isTelcB2MuendlichT23Unlocked(topic01, false, false), true);
  assert.equal(isTelcB2MuendlichT23Unlocked(topic02, false, false), false);
  assert.equal(isTelcB2MuendlichT23Unlocked(topic25, false, false), false);
  assert.equal(isTelcB2MuendlichT23Unlocked(topic46, false, false), false);
  assert.equal(isTelcB2MuendlichT23Unlocked(topic54, false, false), false);

  // Approved logged-in user
  assert.equal(isTelcB2MuendlichT23Unlocked(topic25, true, false), true);
  assert.equal(isTelcB2MuendlichT23Unlocked(topic54, true, false), true);

  // Admin / Dozent
  assert.equal(isTelcB2MuendlichT23Unlocked(topic25, false, true), true);
  assert.equal(isTelcB2MuendlichT23Unlocked(topic54, false, true), true);
});

test('search filter, TTS text builders, and random picker work across all 54 topics', () => {
  const internetHits = filterTelcB2MuendlichT23Topics(
    TELC_B2_MUENDLICH_T23_ALL_TOPICS,
    'Internet'
  );
  assert.ok(internetHits.some((t) => t.number === 3 && t.title === 'Eine Woche ohne Internet!'));
  assert.ok(
    internetHits.some(
      (t) => t.number === 45 && t.title === 'Kinder unterschätzen die Gefahren von Handy und Internet'
    )
  );

  const blutspendeHits = filterTelcB2MuendlichT23Topics(
    TELC_B2_MUENDLICH_T23_ALL_TOPICS,
    'Blutspende'
  );
  assert.ok(blutspendeHits.some((t) => t.number === 7));
  assert.ok(blutspendeHits.some((t) => t.number === 27));

  const zweisprachigkeitHits = filterTelcB2MuendlichT23Topics(
    TELC_B2_MUENDLICH_T23_ALL_TOPICS,
    'Zweisprachigkeit'
  );
  assert.equal(zweisprachigkeitHits.length, 1);
  assert.equal(zweisprachigkeitHits[0].number, 25);

  const einkaufenHits = filterTelcB2MuendlichT23Topics(
    TELC_B2_MUENDLICH_T23_ALL_TOPICS,
    'Wo sollen wir einkaufen'
  );
  assert.equal(einkaufenHits.length, 1);
  assert.equal(einkaufenHits[0].number, 54);

  const topic01 = TELC_B2_MUENDLICH_T23_ALL_TOPICS[0];
  const articleSpeech = getTelcB2MuendlichT23ArticleSpeechText(topic01);
  assert.ok(articleSpeech.includes('Wie entwickelt sich das Rauchen in Deutschland?'));
  assert.ok(articleSpeech.includes('ca. 21 Millionen'));

  const topic54 = TELC_B2_MUENDLICH_T23_ALL_TOPICS[53];
  const topic54Speech = getTelcB2MuendlichT23ArticleSpeechText(topic54);
  assert.ok(topic54Speech.includes('Wo sollen wir einkaufen?'));
  const topic54Teil3Speech = getTelcB2MuendlichT23Teil3SpeechText(topic54);
  assert.ok(topic54Teil3Speech.includes('Betriebsausflug'));

  // Random picker for guest always stays on unlocked topic 01
  const guestPick = pickRandomTelcB2MuendlichT23Topic(
    TELC_B2_MUENDLICH_T23_ALL_TOPICS,
    false,
    false
  );
  assert.equal(guestPick?.number, 1);

  // Random picker for approved user can pick across all 54 topics
  const fullPick = pickRandomTelcB2MuendlichT23Topic(
    TELC_B2_MUENDLICH_T23_ALL_TOPICS,
    true,
    false,
    'b2-muendlich-t23-01',
    () => 0.99
  );
  assert.equal(fullPick?.number, 54);
});

test('Dozenten-Studio A4 print HTML renders clean student and bilingual teacher sheets for all 54 topics', () => {
  const sample = [
    TELC_B2_MUENDLICH_T23_ALL_TOPICS[0],
    TELC_B2_MUENDLICH_T23_ALL_TOPICS[24],
    TELC_B2_MUENDLICH_T23_ALL_TOPICS[53],
  ];

  const studentHtml = buildTelcB2MuendlichT23PrintHtml(sample, {
    mode: 'student',
    includeArabic: false,
  });
  assert.ok(studentHtml.includes('gogermany.club'));
  assert.ok(studentHtml.includes('Wie entwickelt sich das Rauchen in Deutschland?'));
  assert.ok(studentHtml.includes('Zweisprachigkeit bei Kindern'));
  assert.ok(studentHtml.includes('Wo sollen wir einkaufen?'));
  assert.ok(studentHtml.includes('Eigene Notizen für die Vorbereitung'));
  assert.equal(studentHtml.includes('Redemittel- &amp; Argumentationshilfe'), false);

  const teacherHtml = buildTelcB2MuendlichT23PrintHtml(sample, {
    mode: 'teacher',
    includeArabic: true,
  });
  assert.ok(teacherHtml.includes('Redemittel- &amp; Argumentationshilfe'));
  assert.ok(teacherHtml.includes('Pro-Argumente'));
  assert.ok(teacherHtml.includes('Contra-Argumente'));
  assert.ok(teacherHtml.includes('Lösungsvorschläge'));
  assert.ok(teacherHtml.includes('dir="rtl"'));
  assert.equal(/Dande Institut|Emine Köse/i.test(teacherHtml), false);
});

test('pickRandomSpezial2MasterCategory weights random selection across 71 Lesen/SB, 191 Hören, and 54 Mündlich (316 sets)', () => {
  // 0..70 -> lesen-sb (71/316 ≈ 0.2247)
  assert.equal(pickRandomSpezial2MasterCategory(71, 191, 54, () => 0), 'lesen-sb');
  assert.equal(pickRandomSpezial2MasterCategory(71, 191, 54, () => 70 / 316), 'lesen-sb');

  // 71..261 -> hoeren (191/316, boundary at 262/316 ≈ 0.8291)
  assert.equal(pickRandomSpezial2MasterCategory(71, 191, 54, () => 71 / 316), 'hoeren');
  assert.equal(pickRandomSpezial2MasterCategory(71, 191, 54, () => 261 / 316), 'hoeren');

  // 262..315 -> muendlich (54/316)
  assert.equal(pickRandomSpezial2MasterCategory(71, 191, 54, () => 262 / 316), 'muendlich');
  assert.equal(pickRandomSpezial2MasterCategory(71, 191, 54, () => 0.99), 'muendlich');

  // Empty counts return null
  assert.equal(pickRandomSpezial2MasterCategory(0, 0, 0, () => 0.5), null);
});
