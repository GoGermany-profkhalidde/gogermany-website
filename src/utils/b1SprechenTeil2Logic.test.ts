import test from 'node:test';
import assert from 'node:assert/strict';
import {
  B1_SPRECHEN_TEIL2_TOPICS,
  B1_SPRECHEN_TEIL2_TOTAL,
} from '../data/b1SprechenTeil2Catalog';
import { TELC_PRINT_EXAM_CATALOG } from '../data/telcExamPrintCatalog';
import {
  B1_SPRECHEN_TEIL2_CATEGORIES,
  filterB1SprechenTeil2Topics,
  getB1SprechenTeil2CategoryCounts,
  isB1SprechenTeil2Unlocked,
  pickRandomB1SprechenTeil2Topic,
} from './b1SprechenTeil2Logic';
import {
  buildTelcExamPrintDocument,
  filterTelcPrintExamSets,
} from './telcExamPrintLogic';
import type { B1SprechenTeil2CategoryId } from '../types/b1SprechenTeil2';

const EXPECTED_CATEGORY_COUNTS: Record<B1SprechenTeil2CategoryId, number> = {
  'handy-internet-kommunikation': 7,
  'einkaufen-geld': 7,
  'essen-kochen': 4,
  mobilitaet: 4,
  'wohnen-nachbarschaft': 9,
  'urlaub-abenteuer': 3,
  'sport-gesundheit': 3,
  'freizeit-arbeit-zeit': 5,
  'film-fernsehen-hobbys': 7,
  'familie-generationen': 4,
  'freundschaft-gaeste-feste': 7,
  'lernen-zukunftsplaene': 2,
};

const EXPECTED_ALL_62_TITLES: readonly string[] = [
  'Smartphone',
  'Smartphone in der Schule',
  'Handy',
  'Handynutzung in öffentlichen Verkehrsmitteln',
  'Immer online',
  'TikTok',
  'Brief oder E-Mail',
  'Lebensmittel im Internet',
  'Bauernmarkt',
  'Im Internet bestellen',
  'Gefahren im Internet',
  'Kleidung und Mode',
  'Kleidung',
  'Geld sparen',
  'Essensgewohnheiten',
  'Gemeinsame Mahlzeiten',
  'Essen kochen',
  'Essen',
  'Auto, Bus oder Bahn',
  'Führerschein',
  'Öffentliche Verkehrsmittel',
  'Auto kaufen',
  'Allein wohnen',
  'Ausziehen oder allein wohnen',
  'Wohngemeinschaft',
  'Umzug',
  'Hauskauf oder Mieten',
  'Wohnen in der Stadt oder auf dem Land',
  'Schöner Wohnen',
  'Nachbarn',
  'Gemeinschaftsgarten',
  'Urlaub mit Freunden',
  'Der ideale Urlaub',
  'Abenteuer',
  'Sport treiben',
  'Sport im Fitnessstudio',
  'Rauchen',
  'Am Wochenende etwas unternehmen?',
  'Mehr Zeit',
  'Stress',
  'Arbeitszeiten in der Gastronomie',
  'Kinder im Freizeitstress – Ehrgeizige Eltern',
  'Kinofilm',
  'Serie oder Film',
  'Fernsehen',
  'Bücherhören',
  'Rapmusik',
  'Tanzen',
  'Sammlungen und sammeln',
  'Großeltern',
  'Alter und Lebenserfahrung',
  'Verwandtschaft',
  'Haustier',
  'Beste Freunde',
  'Klassentreffen',
  'Gastfreundschaft',
  'Große Feier veranstalten',
  'Geburtstag feiern',
  'Heiraten / Hochzeit',
  'Geschenkaustausch',
  'Lebenslanges Lernen',
  'Zukunftspläne',
];

test('catalog contains all 62 B1 Sprechen Teil 2 topics numbered 1..62 matching PDF TOC', () => {
  assert.equal(B1_SPRECHEN_TEIL2_TOTAL, 62);
  assert.equal(B1_SPRECHEN_TEIL2_TOPICS.length, 62);

  const ids = new Set(B1_SPRECHEN_TEIL2_TOPICS.map((t) => t.id));
  assert.equal(ids.size, 62);

  assert.deepEqual(
    B1_SPRECHEN_TEIL2_TOPICS.map((t) => t.title),
    [...EXPECTED_ALL_62_TITLES]
  );

  B1_SPRECHEN_TEIL2_TOPICS.forEach((topic, idx) => {
    const num = idx + 1;
    assert.equal(topic.topicNumber, num);
    assert.equal(topic.code, `B1-S2-${String(num).padStart(2, '0')}`);
    assert.ok(topic.personA.trim().length > 30, `${topic.title} missing personA`);
    assert.ok(topic.personB.trim().length > 30, `${topic.title} missing personB`);
    assert.equal(topic.proPersonA.length, 3, `${topic.title} must have 3 Pro points`);
    assert.equal(topic.contraPersonB.length, 3, `${topic.title} must have 3 Contra points`);
    assert.equal(topic.opinionSamples.length, 3, `${topic.title} must have 3 opinion samples`);
    assert.equal(topic.partnerQuestions.length, 3, `${topic.title} must have 3 partner questions`);

    for (const group of [
      topic.proPersonA,
      topic.contraPersonB,
      topic.opinionSamples,
      topic.partnerQuestions,
    ]) {
      for (const item of group) {
        assert.ok(item.de.trim().length > 10, `${topic.title} missing DE text`);
        assert.ok(
          /[\u0600-\u06FF]/.test(item.ar),
          `${topic.title} missing Arabic text: "${item.ar}"`
        );
      }
    }
  });
});

test('category distribution matches all 12 PDF categories summing to 62 topics', () => {
  assert.equal(B1_SPRECHEN_TEIL2_CATEGORIES.length, 12);
  const counts = getB1SprechenTeil2CategoryCounts(B1_SPRECHEN_TEIL2_TOPICS);
  assert.deepEqual(counts, EXPECTED_CATEGORY_COUNTS);
  const total = Object.values(counts).reduce((sum, n) => sum + n, 0);
  assert.equal(total, 62);
});

test('guest gating unlocks only Topic 01 (Smartphone) for guests and locks 02..62', () => {
  assert.equal(isB1SprechenTeil2Unlocked(1, false, false), true);
  assert.equal(B1_SPRECHEN_TEIL2_TOPICS[0].isFreeForGuests, true);
  assert.equal(B1_SPRECHEN_TEIL2_TOPICS[0].title, 'Smartphone');

  for (let n = 2; n <= 62; n++) {
    assert.equal(isB1SprechenTeil2Unlocked(n, false, false), false);
    assert.equal(B1_SPRECHEN_TEIL2_TOPICS[n - 1].isFreeForGuests, false);
    assert.equal(isB1SprechenTeil2Unlocked(n, true, false), true);
    assert.equal(isB1SprechenTeil2Unlocked(n, false, true), true);
  }
});

test('category filter, search query, and random picker work reliably across all 62 topics', () => {
  assert.equal(
    filterB1SprechenTeil2Topics(B1_SPRECHEN_TEIL2_TOPICS, 'mobilitaet', '').length,
    4
  );
  assert.equal(
    filterB1SprechenTeil2Topics(
      B1_SPRECHEN_TEIL2_TOPICS,
      'wohnen-nachbarschaft',
      ''
    ).length,
    9
  );
  const tiktok = filterB1SprechenTeil2Topics(
    B1_SPRECHEN_TEIL2_TOPICS,
    'ALL',
    'TikTok'
  );
  assert.equal(tiktok.length, 1);
  assert.equal(tiktok[0].topicNumber, 6);

  const first = B1_SPRECHEN_TEIL2_TOPICS[0];
  const picked = pickRandomB1SprechenTeil2Topic(
    B1_SPRECHEN_TEIL2_TOPICS,
    first.id,
    () => 0
  );
  assert.ok(picked);
  assert.notEqual(picked.id, first.id);
  assert.equal(picked.topicNumber, 2);
});

test('all 62 B1 Sprechen Teil 2 topics are linked in Dozenten-Studio Print Center with Student & Teacher oral rubric sheets', () => {
  const b1S2PrintSets = filterTelcPrintExamSets(
    TELC_PRINT_EXAM_CATALOG,
    'B1',
    'b1-sprechen-teil-2',
    ''
  );
  assert.equal(b1S2PrintSets.length, 62);
  assert.equal(b1S2PrintSets[0].code, 'B1-S2-01');
  assert.equal(b1S2PrintSets[61].code, 'B1-S2-62');

  const studentDoc = buildTelcExamPrintDocument(
    b1S2PrintSets[0],
    ['muendlich-2'],
    'student',
    false
  );
  const teacherDoc = buildTelcExamPrintDocument(
    b1S2PrintSets[0],
    ['muendlich-2'],
    'teacher',
    false
  );

  assert.equal(studentDoc.isTeacherSheet, false);
  assert.equal(teacherDoc.isTeacherSheet, true);
  assert.equal(studentDoc.modules.length, 1);
  assert.equal(teacherDoc.modules.length, 1);
  assert.equal(studentDoc.oralRubric, null);
  assert.ok(
    teacherDoc.oralRubric !== null,
    'Teacher sheet must include official B1 Mündlich evaluation rubric'
  );
  assert.equal(teacherDoc.oralRubric?.level, 'B1');

  const mod = studentDoc.modules[0];
  assert.equal(mod.kind, 'muendlich');
  if (mod.kind === 'muendlich') {
    assert.equal(mod.articleParagraphs?.length, 2);
    assert.equal(mod.proArguments?.length, 3);
    assert.equal(mod.contraArguments?.length, 3);
    assert.equal(mod.solutionIdeas?.length, 3);
    assert.equal(mod.redemittel.length, 3);
  }
});
