import assert from 'node:assert/strict';
import test from 'node:test';
import {
  OESD_B1_MODULES,
  OESD_B1_THEMEN_CATALOG,
} from '../data/oesdB1ThemenCatalog.ts';
import {
  checkOesdB1AnswerMatch,
  filterOesdB1Cards,
  getOesdB1CompletionKey,
  getOesdB1FilterBarItems,
  getOesdB1ModuleCards,
  getOesdB1PartFilterCounts,
  isValidOesdB1Module,
  validateOesdB1WorksheetShape,
} from './oesdB1LibraryLogic.ts';

test('ÖSD B1 library exposes strictly the 4 official modules and never Sprachbausteine', () => {
  const ids = OESD_B1_MODULES.map((m) => m.id);
  assert.deepEqual(ids, ['lesen', 'hoeren', 'schreiben', 'sprechen']);
  assert.equal(isValidOesdB1Module('sprachbausteine'), false);
});

test('ÖSD B1 Themen-Bibliothek has exact counts & verbatim titles: Alle Teile (82), Teil 1 (23), Teil 2 (17), Teil 3 (22), Teil 4 (20)', () => {
  const counts = getOesdB1PartFilterCounts(OESD_B1_THEMEN_CATALOG);
  assert.equal(counts.teil1, 23);
  assert.equal(counts.teil2, 17);
  assert.equal(counts.teil3, 22);
  assert.equal(counts.teil4, 20);
  assert.equal(counts.all, 82);

  const filterBar = getOesdB1FilterBarItems(counts);
  assert.deepEqual(
    filterBar.map((f) => f.labelDe),
    ['Alle Teile (82)', 'Teil 1 (23)', 'Teil 2 (17)', 'Teil 3 (22)', 'Teil 4 (20)']
  );

  // Spot-check first & last exact titles of every part
  assert.equal(OESD_B1_THEMEN_CATALOG[0].titleDe, 'Wohnungssuche, Reisepläne und Einkaufstipps');
  assert.equal(OESD_B1_THEMEN_CATALOG[22].titleDe, 'Kaufhaus, Hausaufgaben und Verkehrsdurchsagen');
  assert.equal(OESD_B1_THEMEN_CATALOG[23].titleDe, 'Eine Führung durch das Deutsche Museum');
  assert.equal(OESD_B1_THEMEN_CATALOG[39].titleDe, 'Zusatz-Set: Stadtführung & Kultur erleben');
  assert.equal(OESD_B1_THEMEN_CATALOG[40].titleDe, 'Ferienfreundschaften und die erste Verliebtheit');
  assert.equal(OESD_B1_THEMEN_CATALOG[61].titleDe, 'Haustiere für Timmy: Hund, Katze oder Fische?');
  assert.equal(OESD_B1_THEMEN_CATALOG[62].titleDe, 'Workcamps: Helfen, lernen und die Welt entdecken');
  assert.equal(OESD_B1_THEMEN_CATALOG[81].titleDe, 'Lebensmittelverschwendung: Kunst, Tafel und Umwelt');

  const idSet = new Set(OESD_B1_THEMEN_CATALOG.map((t) => t.id));
  assert.equal(idSet.size, 82);
});

test('First set of each part (4 total) is permanently free for guests; remaining 78 carry GoGermany badge and follow Freemium gating', () => {
  const guestCards = getOesdB1ModuleCards('lesen', false);
  assert.equal(guestCards.length, 82);

  const freeCards = guestCards.filter((c) => c.isFreeSample);
  assert.deepEqual(
    freeCards.map((c) => c.id),
    ['zb1-t1-01', 'zb1-t2-01', 'zb1-t3-01', 'zb1-t4-01']
  );
  assert.equal(guestCards.filter((c) => c.showGoGermanyBadge).length, 78);
  assert.equal(guestCards.filter((c) => c.isUnlocked).length, 4);

  const memberCards = getOesdB1ModuleCards('lesen', true);
  assert.equal(memberCards.filter((c) => c.isUnlocked).length, 82);
});

test('Part filter, status filter (Alle / Noch nicht begonnen / Erledigt), and search work together accurately', () => {
  const completionMap = {
    [getOesdB1CompletionKey('lesen', 'zb1-t1-01')]: {
      completedAtIso: '2026-12-29T12:00:00Z',
      correctCount: 5,
      totalCount: 5,
      percent: 100,
    },
    [getOesdB1CompletionKey('lesen', 'zb1-t2-01')]: {
      completedAtIso: '2026-12-29T12:05:00Z',
      correctCount: 4,
      totalCount: 5,
      percent: 80,
    },
  };

  const cards = getOesdB1ModuleCards('lesen', false, completionMap);
  assert.equal(filterOesdB1Cards(cards, 'all', '', 'all').length, 82);
  assert.equal(filterOesdB1Cards(cards, 'all', '', 'completed').length, 2);
  assert.equal(filterOesdB1Cards(cards, 'all', '', 'not_started').length, 80);

  assert.equal(filterOesdB1Cards(cards, 'teil2', '', 'completed').length, 1);
  assert.equal(filterOesdB1Cards(cards, 'teil2', 'Deutsches Museum', 'completed').length, 1);
  assert.equal(filterOesdB1Cards(cards, 'teil2', 'Sanssouci', 'all').length, 1);
  assert.equal(filterOesdB1Cards(cards, 'teil4', 'Spitalradio', 'all').length, 1);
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
