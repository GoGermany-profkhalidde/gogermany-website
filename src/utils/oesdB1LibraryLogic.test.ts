import assert from 'node:assert/strict';
import test from 'node:test';
import { OESD_B1_HOEREN_155_CATALOG } from '../data/oesdB1Hoeren155Catalog.ts';
import { OESD_B1_LESEN_154_CATALOG } from '../data/oesdB1Lesen154Catalog.ts';
import {
  OESD_B1_MODULES,
  OESD_B1_THEMEN_CATALOG,
} from '../data/oesdB1ThemenCatalog.ts';
import {
  checkOesdB1AnswerMatch,
  filterOesdB1Cards,
  getOesdB1CatalogForModule,
  getOesdB1CompletionKey,
  getOesdB1FilterBarItems,
  getOesdB1ModuleCards,
  getOesdB1PartFilterCounts,
  isValidOesdB1Module,
  isValidOesdB1Part,
  validateOesdB1WorksheetShape,
} from './oesdB1LibraryLogic.ts';
import { buildLocalOesdB1Worksheet } from './oesdB1LocalGenerator.ts';

const EXPECTED_TEIL_5_TITLES = [
  'Parken am Universitätsklinikum',
  'Badeordnung Hallenbad',
  'Gartenordnung eines Gemeinschaftsgartens',
  'Teilnahmebedingungen der Volkshochschule',
  'Benutzungsordnung des Lesesaals im Stadtarchiv',
  'Bedingungen für die Vermietung von E-Mopeds',
  'Hausordnung Gästehaus Kloster Lindenau',
  'Hausordnung Bildungszentrum Seehof',
  'Allgemeine Nutzungsregeln für den Musikübungsraum',
  'Nutzungsordnung der Gemeinschaftsküche',
  'Benutzerordnung der Hauswerkstatt',
  'Informationen für Gäste einer Therme',
  'Regeln in der Kletterhalle',
  'Gepäckservice am Hauptbahnhof',
  'Fahrradverleih am Hauptbahnhof',
  'Infoblatt für die Gäste des Campingplatzes',
  'Infoblatt für die Mieter des Studentenwohnheims (Salzburg)',
  'Spielanleitung „Fuchs, Eule, Igel“',
  'Spielanleitung „Rätselfarben“',
  'Rundschreiben des Sportvereins an die Mitglieder',
  'Benutzungsordnung der Bibliothek',
  'Hausordnung des Dortmunder Berufsbildungszentrums',
  'Benutzungsordnung Stadtbibliothek',
] as const;

test('ÖSD B1 library exposes strictly the 4 official modules and supports Teil 1–5', () => {
  const ids = OESD_B1_MODULES.map((m) => m.id);
  assert.deepEqual(ids, ['lesen', 'hoeren', 'schreiben', 'sprechen']);
  assert.equal(isValidOesdB1Module('sprachbausteine'), false);
  assert.equal(isValidOesdB1Part('teil5'), true);
});

test('ÖSD B1 Lesen catalog has exact 154 exercises across 5 parts (41 + 47 + 20 + 23 + 23) and exact boundary/Teil-5 titles', () => {
  const lesenCatalog = getOesdB1CatalogForModule('lesen');
  assert.equal(lesenCatalog.length, 154);

  const counts = getOesdB1PartFilterCounts(lesenCatalog);
  assert.equal(counts.all, 154);
  assert.equal(counts.teil1, 41);
  assert.equal(counts.teil2, 47);
  assert.equal(counts.teil3, 20);
  assert.equal(counts.teil4, 23);
  assert.equal(counts.teil5, 23);

  const filterBar = getOesdB1FilterBarItems(counts);
  assert.deepEqual(
    filterBar.map((f) => f.labelDe),
    [
      'Alle Teile (154)',
      'Teil 1 (41)',
      'Teil 2 (47)',
      'Teil 3 (20)',
      'Teil 4 (23)',
      'Teil 5 (23)',
    ]
  );

  // Boundary checks for Teil 1–4
  const t1 = lesenCatalog.filter((c) => c.part === 'teil1');
  const t2 = lesenCatalog.filter((c) => c.part === 'teil2');
  const t3 = lesenCatalog.filter((c) => c.part === 'teil3');
  const t4 = lesenCatalog.filter((c) => c.part === 'teil4');
  const t5 = lesenCatalog.filter((c) => c.part === 'teil5');

  assert.equal(t1[0].titleDe, 'Unpünktlichkeit');
  assert.equal(t1[0].displayCode, '1.1');
  assert.equal(t1[40].titleDe, 'Neue Wege mit alten Zielen');
  assert.equal(t1[40].displayCode, '1.41');

  assert.equal(t2[0].titleDe, 'Aus der Nordtaler Stadtzeitung');
  assert.equal(t2[0].displayCode, '2.1');
  assert.equal(t2[46].titleDe, 'Bühne frei für spontane Ideen');
  assert.equal(t2[46].displayCode, '2.47');

  assert.equal(t3[0].titleDe, 'Wohnung oder WG gesucht');
  assert.equal(t3[0].displayCode, '3.1');
  assert.equal(t3[19].titleDe, 'Sport und Bewegung in der Freizeit');
  assert.equal(t3[19].displayCode, '3.20');

  assert.equal(t4[0].titleDe, 'Soziales Pflichtjahr');
  assert.equal(t4[0].displayCode, '4.1');
  assert.equal(t4[22].titleDe, 'Naturmedizin und Schulmedizin');
  assert.equal(t4[22].displayCode, '4.23');

  // Exact verbatim check for ALL 23 Teil 5 titles
  assert.deepEqual(
    t5.map((item) => item.titleDe),
    [...EXPECTED_TEIL_5_TITLES]
  );
  assert.equal(t5[0].displayCode, '5.1');
  assert.equal(t5[22].displayCode, '5.23');

  // Every ID is unique and carries explicit canonical 1:1 image path
  const idSet = new Set(OESD_B1_LESEN_154_CATALOG.map((t) => t.id));
  assert.equal(idSet.size, 154);
  for (const item of OESD_B1_LESEN_154_CATALOG) {
    assert.ok(item.image && item.image.startsWith('/images/exercises/osd-b1-lesen-'));
  }
});

test('ÖSD B1 Hören catalog has exact 155 exercises across 4 parts (50 + 42 + 40 + 23), no Teil 5, and exact boundary titles', () => {
  const hoerenCatalog = getOesdB1CatalogForModule('hoeren');
  assert.equal(hoerenCatalog.length, 155);

  const counts = getOesdB1PartFilterCounts(hoerenCatalog);
  assert.equal(counts.all, 155);
  assert.equal(counts.teil1, 50);
  assert.equal(counts.teil2, 42);
  assert.equal(counts.teil3, 40);
  assert.equal(counts.teil4, 23);
  assert.equal(counts.teil5, 0);

  const filterBar = getOesdB1FilterBarItems(counts);
  assert.deepEqual(
    filterBar.map((f) => f.labelDe),
    [
      'Alle Teile (155)',
      'Teil 1 (50)',
      'Teil 2 (42)',
      'Teil 3 (40)',
      'Teil 4 (23)',
    ]
  );

  const t1 = hoerenCatalog.filter((c) => c.part === 'teil1');
  const t2 = hoerenCatalog.filter((c) => c.part === 'teil2');
  const t3 = hoerenCatalog.filter((c) => c.part === 'teil3');
  const t4 = hoerenCatalog.filter((c) => c.part === 'teil4');

  assert.equal(t1[0].titleDe, 'Nachricht für Jonas');
  assert.equal(t1[0].displayCode, '1.1');
  assert.equal(t1[21].titleDe, 'Nachmittag mit Lisa');
  assert.equal(t1[21].displayCode, '1.22');
  assert.equal(t1[49].titleDe, 'Nachricht auf der Mobilbox');
  assert.equal(t1[49].displayCode, '1.50');

  assert.equal(t2[0].titleDe, 'Führung durch das Museum der Augsburger Puppenkiste');
  assert.equal(t2[0].displayCode, '2.1');
  assert.equal(t2[13].titleDe, 'Führung durch die Wiener Staatsoper');
  assert.equal(t2[13].displayCode, '2.14');
  assert.equal(t2[41].titleDe, 'Schifffahrt zur Insel Mainau');
  assert.equal(t2[41].displayCode, '2.42');

  assert.equal(t3[0].titleDe, 'Besuch im Seniorenheim');
  assert.equal(t3[0].displayCode, '3.1');
  assert.equal(t3[39].titleDe, 'Stadtfest');
  assert.equal(t3[39].displayCode, '3.40');

  assert.equal(t4[0].titleDe, 'Urlaub im Dorf oder im großen Ferienort?');
  assert.equal(t4[0].displayCode, '4.1');
  assert.equal(t4[22].titleDe, 'Verbindet Musik die Menschen?');
  assert.equal(t4[22].displayCode, '4.23');

  const idSet = new Set(OESD_B1_HOEREN_155_CATALOG.map((t) => t.id));
  assert.equal(idSet.size, 155);
  for (const item of OESD_B1_HOEREN_155_CATALOG) {
    assert.ok(item.image && item.image.startsWith('/images/exercises/osd-b1-hoeren-'));
  }
});

test('Local generator produces complete interactive worksheets with strict 1:1 audioSrc and unique transcripts for all 155 ÖSD B1 Hören sets', () => {
  const hoerenCards = getOesdB1ModuleCards('hoeren', true);
  assert.equal(hoerenCards.length, 155);

  const audioSrcSet = new Set<string>();
  const transcriptSet = new Set<string>();
  const byId = new Map<string, ReturnType<typeof buildLocalOesdB1Worksheet>>();

  for (const card of hoerenCards) {
    assert.ok(card.audioSrc, `Missing card.audioSrc for ${card.id}`);
    assert.ok(card.audioFilename, `Missing card.audioFilename for ${card.id}`);
    assert.match(
      card.audioSrc,
      /^\/audio\/osd-b1-hoeren\/osd-b1-hoeren-[1-4]-\d+_[a-z0-9-]+\.mp3$/,
      `Invalid audioSrc format for ${card.id}: ${card.audioSrc}`
    );

    const ws = buildLocalOesdB1Worksheet({
      module: 'hoeren',
      part: card.part,
      topicId: card.id,
      topicTitleDe: card.titleDe,
      topicTitleAr: card.titleAr,
      categoryDe: card.categoryDe,
      focusDe: card.focusDe,
      taskFormatDe: card.taskFormatDe,
      audioSrc: card.audioSrc,
      audioFilename: card.audioFilename,
      voiceNoteDe: card.voiceNoteDe,
    });
    assert.equal(validateOesdB1WorksheetShape(ws), true, `Invalid Hören worksheet for ${card.id}`);
    assert.equal(ws.audioSrc, card.audioSrc, `Mismatched audioSrc for ${card.id}`);
    assert.equal(ws.audioFilename, card.audioFilename, `Mismatched audioFilename for ${card.id}`);
    assert.ok(
      ws.solutionSheet.audioTranscript && ws.solutionSheet.audioTranscript.length > 80,
      `Missing audioTranscript for ${card.id}`
    );

    audioSrcSet.add(ws.audioSrc!);
    transcriptSet.add(ws.solutionSheet.audioTranscript.trim());
    byId.set(card.id, ws);

    // Zero cross-contamination: NO other exercise may reuse Nachricht für Jonas
    if (card.id !== 'osd-b1-hoeren-1-1') {
      assert.equal(
        ws.solutionSheet.audioTranscript.includes('Hallo Jonas, hier ist Anna'),
        false,
        `Exercise ${card.id} must not reuse Nachricht für Jonas`
      );
    }

    if (card.part === 'teil1') {
      assert.equal(ws.tasks.length, 5);
      assert.equal(ws.tasks[0].taskType, 'richtig_falsch');
      assert.equal(ws.tasks[3].taskType, 'multiple_choice');
    } else if (card.part === 'teil2') {
      assert.equal(ws.tasks[0].taskType, 'multiple_choice');
    } else if (card.part === 'teil3') {
      assert.equal(ws.tasks[0].taskType, 'richtig_falsch');
    } else if (card.part === 'teil4') {
      assert.equal(ws.tasks[0].taskType, 'ja_nein');
    }
  }

  // Strict 1:1 uniqueness across all 155 Hören exercises
  assert.equal(audioSrcSet.size, 155);
  assert.equal(transcriptSet.size, 155);

  // Verbatim filename & transcript checks from b1-osd-hoeren-155-skripte.md
  assert.equal(
    byId.get('osd-b1-hoeren-1-1')?.audioSrc,
    '/audio/osd-b1-hoeren/osd-b1-hoeren-1-1_nachricht-fuer-jonas.mp3'
  );
  assert.ok(
    byId.get('osd-b1-hoeren-1-1')?.solutionSheet.audioTranscript?.includes('Hallo Jonas, hier ist Anna.')
  );
  assert.equal(
    byId.get('osd-b1-hoeren-1-2')?.audioSrc,
    '/audio/osd-b1-hoeren/osd-b1-hoeren-1-2_kulturtipp-fuers-wochenende.mp3'
  );
  assert.ok(
    byId.get('osd-b1-hoeren-1-2')?.solutionSheet.audioTranscript?.includes('Stadtmuseum')
  );
  assert.equal(
    byId.get('osd-b1-hoeren-1-20')?.audioSrc,
    '/audio/osd-b1-hoeren/osd-b1-hoeren-1-20_nachricht-vom-moebelhaus-holzwerk.mp3'
  );
  assert.ok(
    byId.get('osd-b1-hoeren-1-20')?.solutionSheet.audioTranscript?.includes('Möbelhaus Holzwerk')
  );
  assert.equal(
    byId.get('osd-b1-hoeren-1-41')?.audioSrc,
    '/audio/osd-b1-hoeren/osd-b1-hoeren-1-41_radio-stadthalle-graz.mp3'
  );
  assert.equal(
    byId.get('osd-b1-hoeren-1-50')?.audioSrc,
    '/audio/osd-b1-hoeren/osd-b1-hoeren-1-50_nachricht-auf-der-mobilbox.mp3'
  );
  assert.equal(
    byId.get('osd-b1-hoeren-2-1')?.audioSrc,
    '/audio/osd-b1-hoeren/osd-b1-hoeren-2-1_fuehrung-durch-das-museum-der-augsburger-puppenkiste.mp3'
  );
  assert.equal(
    byId.get('osd-b1-hoeren-2-42')?.audioSrc,
    '/audio/osd-b1-hoeren/osd-b1-hoeren-2-42_schifffahrt-zur-insel-mainau.mp3'
  );
  assert.equal(
    byId.get('osd-b1-hoeren-3-1')?.audioSrc,
    '/audio/osd-b1-hoeren/osd-b1-hoeren-3-1_besuch-im-seniorenheim.mp3'
  );
  assert.equal(
    byId.get('osd-b1-hoeren-4-23')?.audioSrc,
    '/audio/osd-b1-hoeren/osd-b1-hoeren-4-23_verbindet-musik-die-menschen.mp3'
  );
});

test('Schreiben and Sprechen retain their 82-exercise 4-part catalog cleanly', () => {
  const counts = getOesdB1PartFilterCounts(OESD_B1_THEMEN_CATALOG);
  assert.equal(counts.all, 82);
  assert.equal(counts.teil1, 23);
  assert.equal(counts.teil2, 17);
  assert.equal(counts.teil3, 22);
  assert.equal(counts.teil4, 20);
  assert.equal(counts.teil5, 0);

  assert.equal(getOesdB1ModuleCards('schreiben', true).length, 82);
  assert.equal(getOesdB1ModuleCards('sprechen', true).length, 82);
});

test('All 154 ÖSD B1 Lesen sets are immediately unlocked locally; first set of each part carries starter highlight', () => {
  const cards = getOesdB1ModuleCards('lesen', false);
  assert.equal(cards.length, 154);

  const freeCards = cards.filter((c) => c.isFreeSample);
  assert.deepEqual(
    freeCards.map((c) => c.id),
    [
      'osd-b1-lesen-1-1',
      'osd-b1-lesen-2-1',
      'osd-b1-lesen-3-1',
      'osd-b1-lesen-4-1',
      'osd-b1-lesen-5-1',
    ]
  );
  assert.equal(cards.filter((c) => c.isUnlocked).length, 154);
});

test('Part filter, status filter, displayCode search, and Teil 5 search work accurately', () => {
  const completionMap = {
    [getOesdB1CompletionKey('lesen', 'osd-b1-lesen-1-1')]: {
      completedAtIso: '2026-12-31T12:00:00Z',
      correctCount: 5,
      totalCount: 5,
      percent: 100,
    },
    [getOesdB1CompletionKey('lesen', 'osd-b1-lesen-5-1')]: {
      completedAtIso: '2026-12-31T12:05:00Z',
      correctCount: 4,
      totalCount: 4,
      percent: 100,
    },
  };

  const cards = getOesdB1ModuleCards('lesen', false, completionMap);
  assert.equal(filterOesdB1Cards(cards, 'all', '', 'all').length, 154);
  assert.equal(filterOesdB1Cards(cards, 'all', '', 'completed').length, 2);
  assert.equal(filterOesdB1Cards(cards, 'all', '', 'not_started').length, 152);

  assert.equal(filterOesdB1Cards(cards, 'teil5', '', 'all').length, 23);
  assert.equal(filterOesdB1Cards(cards, 'teil5', '5.13', 'all').length, 1);
  assert.equal(filterOesdB1Cards(cards, 'teil5', 'Kletterhalle', 'all')[0].id, 'osd-b1-lesen-5-13');
  assert.equal(filterOesdB1Cards(cards, 'teil5', 'Salzburg', 'all')[0].id, 'osd-b1-lesen-5-17');
});

test('Local generator produces complete interactive Multiple-Choice worksheets for all 23 Teil 5 exercises', () => {
  const teil5Cards = getOesdB1ModuleCards('lesen', true).filter((c) => c.part === 'teil5');
  assert.equal(teil5Cards.length, 23);

  for (const card of teil5Cards) {
    const ws = buildLocalOesdB1Worksheet({
      module: 'lesen',
      part: 'teil5',
      topicId: card.id,
      topicTitleDe: card.titleDe,
      topicTitleAr: card.titleAr,
      categoryDe: card.categoryDe,
      focusDe: card.focusDe,
      taskFormatDe: card.taskFormatDe,
    });
    assert.equal(validateOesdB1WorksheetShape(ws), true, `Invalid worksheet shape for ${card.id}`);
    assert.equal(ws.part, 'teil5');
    assert.equal(ws.passages.length, 4);
    assert.equal(ws.tasks.length, 4);
    assert.equal(ws.solutionSheet.answers.length, 4);
    for (const task of ws.tasks) {
      assert.equal(task.taskType, 'multiple_choice');
      assert.equal(task.options.length, 3);
    }
  }
});

test('Interactive answer checker grades Richtig/Falsch, Multiple Choice, Zuordnung, and Ja/Nein reliably', () => {
  assert.equal(checkOesdB1AnswerMatch('Richtig', 'Richtig', 'richtig_falsch'), true);
  assert.equal(checkOesdB1AnswerMatch('Falsch', 'Richtig', 'richtig_falsch'), false);

  assert.equal(checkOesdB1AnswerMatch('b) Im Museum', 'b) Im Museum', 'multiple_choice'), true);
  assert.equal(checkOesdB1AnswerMatch('b) Im Museum', 'b', 'multiple_choice'), true);
  assert.equal(checkOesdB1AnswerMatch('a) Im Park', 'b) Im Museum', 'multiple_choice'), false);

  assert.equal(checkOesdB1AnswerMatch('C', 'Anzeige C', 'zuordnung'), true);
  assert.equal(checkOesdB1AnswerMatch('D', 'Anzeige C', 'zuordnung'), false);

  assert.equal(checkOesdB1AnswerMatch('Ja', 'Ja (dafür)', 'ja_nein'), true);
  assert.equal(checkOesdB1AnswerMatch('Nein', 'Nein (dagegen)', 'ja_nein'), true);
  assert.equal(checkOesdB1AnswerMatch('Ja', 'Nein', 'ja_nein'), false);

  assert.equal(validateOesdB1WorksheetShape(null), false);
});
