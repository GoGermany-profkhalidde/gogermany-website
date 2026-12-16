import assert from 'node:assert/strict';
import test from 'node:test';
import {
  buildInfographicCardExportHtml,
  buildInfographicFilename,
  buildPresetInfographicCard,
  ensureLevelInSubtitle,
  INFOGRAPHIC_FOOTER_LINE_1,
  INFOGRAPHIC_FOOTER_LINE_2,
  INFOGRAPHIC_LEVELS,
  INFOGRAPHIC_TOPICS,
  normalizeInfographicCardPayload,
  parseBoldSegments,
} from './infographicCardLogic.ts';

test('all 7 preset topics generate valid 2-column 5-item cards with 3 examples across A1–C1', () => {
  const presetIds = INFOGRAPHIC_TOPICS.filter((t) => t.id !== 'custom').map((t) => t.id);
  assert.equal(presetIds.length, 7);

  for (const level of INFOGRAPHIC_LEVELS) {
    for (const topicId of presetIds) {
      const card = buildPresetInfographicCard(level, topicId);
      assert.equal(card.level, level);
      assert.ok(card.title.length >= 6);
      assert.ok(card.subtitle.includes(`(${level})`), `subtitle should include (${level})`);
      assert.equal(card.leftColumn.items.length, 5);
      assert.equal(card.rightColumn.items.length, 5);
      assert.equal(card.examples.length, 3);
      for (const entry of [...card.leftColumn.items, ...card.rightColumn.items]) {
        assert.ok(entry.term.length > 0);
        assert.ok(entry.explanation.length > 0);
      }
    }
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
    topicId: 'praepositionen-kasus',
    topicLabel: 'Präpositionen & Kasus',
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
    buildInfographicFilename({ level: 'B2', title: 'Präpositionen & Größe (Übung)' }, 'png'),
    'GoGermany_B2_Praepositionen_Groesse_Uebung_Infografik.png'
  );
  assert.equal(
    buildInfographicFilename({ level: 'A1', title: 'Uhrzeit & Alltagswortschatz' }, 'jpg'),
    'GoGermany_A1_Uhrzeit_Alltagswortschatz_Infografik.jpg'
  );
  assert.equal(
    buildInfographicFilename({ level: 'C1', title: 'Redewendungen & Umgangssprache' }, 'pdf'),
    'GoGermany_C1_Redewendungen_Umgangssprache_Infografik.pdf'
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

test('buildInfographicCardExportHtml outputs pure Hex/RGB poster with brand elements and zero UI buttons', () => {
  const card = buildPresetInfographicCard('B2', 'redewendungen');
  const html = buildInfographicCardExportHtml(card, 'data:image/jpeg;base64,AAAA');

  assert.ok(html.includes('id="gg-infographic-card-root"'));
  assert.ok(html.includes('#111827') && html.includes('#DC2626') && html.includes('#FACC15'));
  assert.ok(html.includes('data:image/jpeg;base64,AAAA'));
  assert.ok(html.includes('Beispiele im Satz:'));
  assert.ok(html.includes(INFOGRAPHIC_FOOTER_LINE_1));
  assert.ok(html.includes(INFOGRAPHIC_FOOTER_LINE_2));
  assert.ok(html.includes('(B2)'));
  assert.ok(html.includes('→'));
  assert.equal(html.includes('oklch('), false, 'Export HTML must never include oklch()');
  assert.equal(html.includes('<button'), false, 'Export HTML must never include UI buttons');
});

test('ensureLevelInSubtitle avoids duplicating existing level badge', () => {
  assert.equal(ensureLevelInSubtitle('Übersicht für Alltag (B1)', 'B1'), 'Übersicht für Alltag (B1)');
  assert.equal(ensureLevelInSubtitle('Übersicht für Alltag', 'C1'), 'Übersicht für Alltag (C1)');
});
