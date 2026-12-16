import assert from 'node:assert/strict';
import test from 'node:test';
import {
  buildInfographicCardExportHtml,
  buildInfographicFilename,
  buildPresetInfographicCard,
  ensureLevelInSubtitle,
  getDefaultTopicIdForLevel,
  getTopicsForInfographicLevel,
  INFOGRAPHIC_FOOTER_LINE_1,
  INFOGRAPHIC_FOOTER_LINE_2,
  INFOGRAPHIC_LEVELS,
  INFOGRAPHIC_TOPICS,
  normalizeInfographicCardPayload,
  parseBoldSegments,
} from './infographicCardLogic.ts';

test('prefilled library contains exactly 25 unique topics (5 per level across A1–C1)', () => {
  assert.equal(INFOGRAPHIC_LEVELS.length, 5);
  assert.equal(INFOGRAPHIC_TOPICS.length, 25);

  const seenIds = new Set<string>();
  const seenTitles = new Set<string>();

  for (const level of INFOGRAPHIC_LEVELS) {
    const levelTopics = getTopicsForInfographicLevel(level);
    assert.equal(levelTopics.length, 5, `Level ${level} must have 5 prefilled topics`);
    assert.equal(getDefaultTopicIdForLevel(level), levelTopics[0].id);

    for (let i = 0; i < levelTopics.length; i += 1) {
      const topic = levelTopics[i];
      assert.equal(topic.order, i + 1);
      assert.equal(topic.level, level);
      assert.equal(seenIds.has(topic.id), false, `Duplicate topic id ${topic.id}`);
      seenIds.add(topic.id);

      const card = buildPresetInfographicCard(level, topic.id);
      assert.equal(card.level, level);
      assert.equal(card.topicId, topic.id);
      assert.ok(card.title.length >= 6);
      assert.equal(seenTitles.has(`${level}:${card.title}`), false);
      seenTitles.add(`${level}:${card.title}`);
      assert.ok(card.subtitle.includes(`(${level})`), `subtitle for ${topic.id} must contain (${level})`);
      assert.equal(card.leftColumn.accent, 'blue');
      assert.equal(card.rightColumn.accent, 'coral');
      assert.equal(card.leftColumn.items.length, 5, `${topic.id} left column must have 5 entries`);
      assert.equal(card.rightColumn.items.length, 5, `${topic.id} right column must have 5 entries`);
      assert.equal(card.examples.length, 3, `${topic.id} must have 3 example sentences`);

      for (const entry of [...card.leftColumn.items, ...card.rightColumn.items]) {
        assert.ok(entry.term.trim().length > 0);
        assert.ok(entry.explanation.trim().length > 0);
      }
      for (const ex of card.examples) {
        assert.ok(ex.trim().length >= 12);
      }
    }
  }
});

test('flagship B2 & C1 prefilled cards contain Prof. Khalids key expressions', () => {
  const b2Alltag = buildPresetInfographicCard('B2', 'b2-redewendungen-alltag');
  const b2AlltagText = JSON.stringify(b2Alltag);
  assert.ok(b2AlltagText.includes('Ich verstehe nur Bahnhof'));
  assert.ok(b2AlltagText.includes('Schwein haben'));
  assert.ok(b2AlltagText.includes('Daumen drücken'));
  assert.ok(b2AlltagText.includes('ins Fettnäpfchen treten'));

  const b2Beruf = buildPresetInfographicCard('B2', 'b2-redewendungen-beruf');
  const b2BerufText = JSON.stringify(b2Beruf);
  assert.ok(b2BerufText.includes('unter einen Hut bringen'));
  assert.ok(b2BerufText.includes('in Kauf nehmen'));
  assert.ok(b2BerufText.includes('zur Sprache bringen'));
  assert.ok(b2BerufText.includes('Kompromiss eingehen'));

  const c1Modal = buildPresetInfographicCard('C1', 'c1-modalpartikeln');
  const c1ModalText = JSON.stringify(c1Modal);
  for (const particle of ['ja', 'doch', 'eben', 'halt', 'mal']) {
    assert.ok(c1ModalText.includes(particle), `C1 Modalpartikeln must include "${particle}"`);
  }
});

test('custom topic preset builds a complete structured card', () => {
  const card = buildPresetInfographicCard('B1', 'custom', 'Konjunktiv II im Beruf', 777);
  assert.equal(card.topicId, 'custom');
  assert.equal(card.title, 'Konjunktiv II im Beruf');
  assert.ok(card.subtitle.includes('(B1)'));
  assert.equal(card.leftColumn.items.length, 5);
  assert.equal(card.rightColumn.items.length, 5);
  assert.equal(card.examples.length, 3);
});

test('legacy topic IDs from earlier localStorage entries resolve cleanly without crashing', () => {
  const card = buildPresetInfographicCard('B2', 'redewendungen');
  assert.equal(card.topicId, 'b2-redewendungen-alltag');
  assert.equal(card.leftColumn.items.length, 5);
  assert.equal(card.rightColumn.items.length, 5);
});

test('normalizeInfographicCardPayload validates and normalizes AI JSON response', () => {
  const raw = {
    title: 'Wechselpräpositionen im Alltag',
    subtitle: 'Wohin (Akkusativ) vs. Wo (Dativ)',
    leftColumn: {
      title: 'Bewegung (Akkusativ)',
      items: [
        { term: 'in + Akk.', explanation: 'Ich gehe in die Schule.' },
        { term: 'auf + Akk.', explanation: 'Er legt das Buch auf den Tisch.' },
        { term: 'an + Akk.', explanation: 'Wir hängen das Bild an die Wand.' },
        { term: 'unter + Akk.', explanation: 'Die Katze läuft unter das Bett.' },
        { term: 'neben + Akk.', explanation: 'Stell den Stuhl neben das Fenster.' },
      ],
    },
    rightColumn: {
      title: 'Position (Dativ)',
      items: [
        { term: 'in + Dat.', explanation: 'Ich bin in der Schule.' },
        { term: 'auf + Dat.', explanation: 'Das Buch liegt auf dem Tisch.' },
        { term: 'an + Dat.', explanation: 'Das Bild hängt an der Wand.' },
        { term: 'unter + Dat.', explanation: 'Die Katze schläft unter dem Bett.' },
        { term: 'neben + Dat.', explanation: 'Der Stuhl steht neben dem Fenster.' },
      ],
    },
    examples: [
      'Ich stelle die Tasse **auf den Tisch** und jetzt steht sie **auf dem Tisch**.',
      'Er geht **in das Büro** und arbeitet den ganzen Tag **im Büro**.',
      'Sie hängt die Jacke **an die Tür**.',
    ],
  };

  const normalized = normalizeInfographicCardPayload(raw, {
    level: 'A2',
    topicId: 'a2-wechselpraepositionen',
    topicLabel: 'Wechselpräpositionen',
    seed: 12345,
    source: 'ai',
  });

  assert.ok(normalized);
  assert.equal(normalized.source, 'ai');
  assert.equal(normalized.subtitle, 'Wohin (Akkusativ) vs. Wo (Dativ) (A2)');
  assert.equal(normalized.leftColumn.accent, 'blue');
  assert.equal(normalized.rightColumn.accent, 'coral');
  assert.equal(normalized.leftColumn.items.length, 5);
  assert.equal(normalized.rightColumn.items.length, 5);
  assert.equal(normalized.examples.length, 3);
});

test('buildInfographicFilename sanitizes German umlauts for PNG, JPG, and PDF', () => {
  assert.equal(
    buildInfographicFilename({ level: 'A1', title: 'Verben im Präsens' }, 'png'),
    'GoGermany_A1_Verben_im_Praesens.png'
  );
  assert.equal(
    buildInfographicFilename({ level: 'A1', title: 'Zahlen, Uhrzeit & Wochentage' }, 'jpg'),
    'GoGermany_A1_Zahlen_Uhrzeit_Wochentage.jpg'
  );
  assert.equal(
    buildInfographicFilename({ level: 'C1', title: 'Modalpartikeln & Bedeutungsnuancen' }, 'pdf'),
    'GoGermany_C1_Modalpartikeln_Bedeutungsnuancen.pdf'
  );
});

test('parseBoldSegments cleanly splits **bold** tokens without injecting HTML', () => {
  const segments = parseBoldSegments('Ich **drücke dir die Daumen** für <script>alert(1)</script>!');
  assert.deepEqual(segments, [
    { text: 'Ich ', bold: false },
    { text: 'drücke dir die Daumen', bold: true },
    { text: ' für <script>alert(1)</script>!', bold: false },
  ]);
});

test('buildInfographicCardExportHtml outputs pure Hex/RGB poster with unclipped columns and zero UI buttons for all 25 cards', () => {
  for (const topic of INFOGRAPHIC_TOPICS) {
    const card = buildPresetInfographicCard(topic.level, topic.id);
    const html = buildInfographicCardExportHtml(card, 'data:image/jpeg;base64,AAAA');
    assert.ok(html.includes('id="gg-infographic-card-root"'));
    assert.ok(html.includes('id="gg-col-left"'));
    assert.ok(html.includes('id="gg-col-right"'));
    assert.ok(html.includes('#111827') && html.includes('#DC2626') && html.includes('#FACC15'));
    assert.ok(html.includes('Beispiele im Satz:'));
    assert.ok(html.includes(INFOGRAPHIC_FOOTER_LINE_1));
    assert.ok(html.includes(INFOGRAPHIC_FOOTER_LINE_2));
    assert.ok(html.includes(`(${topic.level})`));
    assert.ok(html.includes('→'));
    assert.equal(html.includes('oklch('), false);
    assert.equal(html.includes('<button'), false);
    assert.equal(html.includes('height:1px'), false, 'Export HTML must never use height:1px column hack');
  }
});

test('ensureLevelInSubtitle avoids duplicating existing level badge', () => {
  assert.equal(ensureLevelInSubtitle('Übersicht für Alltag (B1)', 'B1'), 'Übersicht für Alltag (B1)');
  assert.equal(ensureLevelInSubtitle('Übersicht für Alltag', 'C1'), 'Übersicht für Alltag (C1)');
});
