import test from 'node:test';
import assert from 'node:assert/strict';
import { B2_TELC_SPEZIAL2_ALL_TOPICS } from '../data/b2TelcSpezial2Data';
import {
  B2_TELC_SPEZIAL2_SUBPARTS,
  getAvailableB2TelcSpezial2SubParts,
  getB2TelcSpezial2SubPartSet,
  getB2TelcSpezial2Summary,
  isB2TelcSpezial2TopicUnlocked,
  pickRandomB2TelcSpezial2Topic,
} from './b2TelcSpezial2Logic';
import { evaluateB2TelcSpezialSet } from './b2TelcSpezialLogic';
import { resolveExamTaskFeedback } from './examEvidenceEngine';

test('Parts 1–6 preserve exact original TOC titles (01 Batata through 71 Sprachwandel)', () => {
  const expectedTitles = [
    '01 Batata',
    '02 Benzin',
    '03 Bienen',
    '04 Bilder',
    '05 Bonbon',
    '06 Drogen',
    '07 Geld',
    '08 Grundschule',
    '09 Impfung',
    '10 In den Alpen',
    '11 Insekten',
    '12 Insel',
    '13 Jugend forscht / Kellner',
    '14 Kaffee',
    '15 Keine Zeit',
    '16 Kindertelefon',
    '17 Licht',
    '18 Limon N',
    '19 Mobarmijine',
    '20 Namssa',
    '21 Schlafzug',
    '22 Spiele',
    '23 Sport ist gesund',
    '24 Tanzkurs',
    '25 Trampolin',
    '26 Umwelt',
    '27 Wahlen',
    '28 Auf dem Weg',
    '29 AlAtfal wa AlMadaris',
    '30 Farben',
    '31 Margaret Rodi',
    '32 Möbel (nur teil 3)',
    '33 Bäder',
    '34 Fish in den Dunen (nur teil 1)',
    '35 Frauen im Arbeitsmarkt',
    '36 Löwe',
    '37 Autos',
    '38 Wohnen (nur Teil 1)',
    '39 Gedächtnis (nur Teil 1)',
    '40 Evolution (nur Teil 1)',
    '41 Nordsee (nur Teil 1)',
    '42 Computer (nur Teil 1)',
    '43 Wetter (nur Teil 1)',
    '44 Ernährung (nur Teil 2)',
    '45 Traumfrau (nur Teil 2)',
    '46 Autorinnen und Autoren (nur Sprachbausteine 1)',
    '47 Jens (nur Sprachbausteine 1)',
    '48 Erfolg (nur Sprachbausteine 2)',
    '49 Maßgeschneidert (nur Sprachbausteine 2)',
    '50 Teleshopping (nur Sprachbausteine 2)',
    '51 NACO',
    '52 Liebe Karin',
    '53 Liebe Sandra - Helgoland',
    '54 Wohnen',
    '55 Lebensmodelle',
    '56 Gesundheit / Symptomen',
    '57 Das alte Leben',
    '58 Kreuzfahrttourismus / Auswirkungen von Massentourismus',
    '59 Lebenslanges Lernen',
    '60 Geschäftsreisen',
    '61 Geschenk für Ihren zehnjährigen',
    '62 ein Austauschjahr',
    '63 Liebe Anna',
    '64 Hey Jan',
    '65 Hallo Jakob',
    '66 Die Katzen',
    '67 Die Rückkehr des Nachtzugs',
    '68 Die Reise im Schlafwagen .',
    '69 Garten in der Stadt',
    '70 Über den Zusammenhang zwischen Hobby und Charakter',
    '71 Sprachwandel',
  ];

  assert.equal(B2_TELC_SPEZIAL2_ALL_TOPICS.length, 71);
  assert.deepEqual(
    B2_TELC_SPEZIAL2_ALL_TOPICS.map((t) => t.title),
    expectedTitles
  );

  // 08, 16, 25, 33, and 51 NACO are all complete with 5 sub-parts
  const topic08 = B2_TELC_SPEZIAL2_ALL_TOPICS[7];
  assert.equal(getAvailableB2TelcSpezial2SubParts(topic08).length, 5);
  assert.equal(topic08.sprachbausteine2?.themeTag, 'Deutschland');

  const topic16 = B2_TELC_SPEZIAL2_ALL_TOPICS[15];
  assert.equal(getAvailableB2TelcSpezial2SubParts(topic16).length, 5);

  const topic25 = B2_TELC_SPEZIAL2_ALL_TOPICS[24];
  assert.equal(getAvailableB2TelcSpezial2SubParts(topic25).length, 5);

  const topic33 = B2_TELC_SPEZIAL2_ALL_TOPICS[32];
  assert.deepEqual(getAvailableB2TelcSpezial2SubParts(topic33), [
    'lesen1',
    'lesen2',
    'lesen3',
    'sprachbausteine1',
    'sprachbausteine2',
  ]);
  assert.ok(topic33.sprachbausteine1?.textTitle.includes('Daniela'));
  assert.ok(topic33.sprachbausteine2?.textTitle.includes('immer weniger Deutsche'));

  // 37 Autos (L1 + L3) and 51 NACO (full 5-part)
  assert.deepEqual(getAvailableB2TelcSpezial2SubParts(B2_TELC_SPEZIAL2_ALL_TOPICS[36]), [
    'lesen1',
    'lesen3',
  ]);
  assert.deepEqual(getAvailableB2TelcSpezial2SubParts(B2_TELC_SPEZIAL2_ALL_TOPICS[50]), [
    'lesen1',
    'lesen2',
    'lesen3',
    'sprachbausteine1',
    'sprachbausteine2',
  ]);

  // 36 Löwe has exactly 5 active headings (a–e)
  const topic36 = B2_TELC_SPEZIAL2_ALL_TOPICS[35];
  const active36 = Object.entries(topic36.lesen1!.headings).filter(([, v]) => v.trim().length > 0);
  assert.equal(active36.length, 5);

  // 64 Hey Jan contains the paired [28]...[28] gap twice
  const topic64 = B2_TELC_SPEZIAL2_ALL_TOPICS[63];
  const heyJanMatches = topic64.sprachbausteine1!.paragraphs.join('\n').match(/\[28\]/g) ?? [];
  assert.equal(heyJanMatches.length, 2);

  const summary = getB2TelcSpezial2Summary(B2_TELC_SPEZIAL2_ALL_TOPICS);
  assert.equal(summary.totalTopics, 71);
  assert.equal(summary.totalSubParts, 202); // 157 (Parts 1–4) + 2 (Topic 33) + 42 (Topics 34–70) + 1 (Topic 71)
  assert.deepEqual(summary.importedBatches, [1, 2, 3, 4, 5, 6]);
});

test('Guest gating unlocks 01 Batata only and locks 02 Benzin through 71 Sprachwandel', () => {
  assert.equal(isB2TelcSpezial2TopicUnlocked(1, false, false), true);
  for (let n = 2; n <= 71; n++) {
    assert.equal(isB2TelcSpezial2TopicUnlocked(n, false, false), false);
    assert.equal(isB2TelcSpezial2TopicUnlocked(n, true, false), true);
    assert.equal(isB2TelcSpezial2TopicUnlocked(n, false, true), true);
  }
});

test('All 202 sub-parts have valid telc B2 items, unique keys, gap markers, and zero third-party/footer leaks', () => {
  const expectedSubCount = (code: string): number => {
    const num = Number(code);
    if (num <= 30 || num === 33 || num === 51) return 5;
    if (num === 31) return 3;
    if (num === 37) return 2;
    return 1;
  };

  for (const topic of B2_TELC_SPEZIAL2_ALL_TOPICS) {
    const serialized = JSON.stringify(topic);
    assert.equal(
      /zdeutsch|any\.org|B2 \//i.test(serialized),
      false,
      `${topic.title} must not contain third-party branding or PDF footer leaks`
    );

    const available = getAvailableB2TelcSpezial2SubParts(topic);
    assert.equal(
      available.length,
      expectedSubCount(topic.code),
      `${topic.title} should have ${expectedSubCount(topic.code)} sub-parts`
    );

    for (const key of available) {
      const sub = getB2TelcSpezial2SubPartSet(topic, key);
      assert.ok(sub, `Missing subpart ${key} on ${topic.title}`);

      if (sub.part === 'lesen-1') {
        assert.equal(Object.keys(sub.headings).length, 10);
        assert.equal(sub.texts.length, 5);
        const sols = sub.texts.map((t) => t.solution);
        assert.equal(new Set(sols).size, 5, `${topic.title} L1 solutions must be unique`);
        for (const item of sub.texts) {
          assert.ok(sub.headings[item.solution]?.length > 3);
          const quoteMatched =
            topic.partBatch >= 4
              ? item.paragraphs.some((p) => p.includes(item.evidenceQuote!))
              : item.paragraphs.join(' ').includes(item.evidenceQuote!);
          assert.ok(
            item.evidenceQuote && quoteMatched,
            `${topic.title} L1 T${item.id} quote must exist verbatim`
          );
        }
      } else if (sub.part === 'lesen-2') {
        assert.ok(sub.paragraphs.length >= 3, `${topic.title} L2 should have numbered paragraphs`);
        assert.equal(sub.questions.length, 5);
        for (const q of sub.questions) {
          assert.ok(q.evidenceParagraph >= 1 && q.evidenceParagraph <= sub.paragraphs.length);
          assert.ok(q.options[q.solution]?.length > 2);
          assert.ok(
            q.evidenceQuote && sub.paragraphs[q.evidenceParagraph - 1].includes(q.evidenceQuote),
            `${topic.title} L2 Q${q.number} quote must exist in paragraph ${q.evidenceParagraph}`
          );
        }
      } else if (sub.part === 'lesen-3') {
        assert.equal(sub.notices.length, 12);
        assert.equal(sub.situations.length, 10);
        const nonX = sub.situations.map((s) => s.solution).filter((k) => k !== 'x');
        assert.equal(new Set(nonX).size, nonX.length, `${topic.title} L3 non-X answers must be unique`);
        for (const sit of sub.situations) {
          if (sit.solution !== 'x') {
            const notice = sub.notices.find((n) => n.key === sit.solution);
            assert.ok(notice, `${topic.title} L3 missing notice ${sit.solution}`);
            assert.ok(
              sit.evidenceQuote && notice.text.includes(sit.evidenceQuote),
              `${topic.title} L3 S${sit.number} quote must exist verbatim in notice ${sit.solution}`
            );
          }
        }
      } else if (sub.part === 'sprachbausteine-1') {
        const joined = sub.paragraphs.join('\n');
        assert.equal(sub.gaps.length, 10);
        for (const g of sub.gaps) {
          assert.ok(joined.includes(`[${g.gapNumber}]`), `${topic.title} SB1 missing [${g.gapNumber}]`);
          assert.ok(g.options[g.solution]?.length > 0);
        }
      } else if (sub.part === 'sprachbausteine-2') {
        const joined = sub.paragraphs.join('\n');
        assert.equal(Object.keys(sub.wordBank).length, 15);
        assert.equal(sub.gaps.length, 10);
        const sols = sub.gaps.map((g) => g.solution);
        assert.equal(new Set(sols).size, 10, `${topic.title} SB2 solutions must be unique`);
        for (const g of sub.gaps) {
          assert.ok(joined.includes(`[${g.gapNumber}]`), `${topic.title} SB2 missing [${g.gapNumber}]`);
          assert.ok(sub.wordBank[g.solution]?.length > 0);
        }
      }
    }
  }
});

test('Evaluation, official answer-key alignment, and bilingual DE/AR evidence resolution work across all 71 topics', () => {
  const batata = B2_TELC_SPEZIAL2_ALL_TOPICS[0];
  const drogen = B2_TELC_SPEZIAL2_ALL_TOPICS[5];
  const kindertelefon = B2_TELC_SPEZIAL2_ALL_TOPICS[15];
  const alAtfal = B2_TELC_SPEZIAL2_ALL_TOPICS[28];
  const baeder = B2_TELC_SPEZIAL2_ALL_TOPICS[32];
  const loewe = B2_TELC_SPEZIAL2_ALL_TOPICS[35];
  const naco = B2_TELC_SPEZIAL2_ALL_TOPICS[50];
  const kreuzfahrt = B2_TELC_SPEZIAL2_ALL_TOPICS[57];
  const heyJan = B2_TELC_SPEZIAL2_ALL_TOPICS[63];
  const halloJakob = B2_TELC_SPEZIAL2_ALL_TOPICS[64];
  const hobby = B2_TELC_SPEZIAL2_ALL_TOPICS[69];
  const sprachwandel = B2_TELC_SPEZIAL2_ALL_TOPICS[70];

  assert.equal(batata.title, '01 Batata');
  assert.equal(baeder.title, '33 Bäder');
  assert.equal(loewe.title, '36 Löwe');
  assert.equal(naco.title, '51 NACO');
  assert.equal(hobby.title, '70 Über den Zusammenhang zwischen Hobby und Charakter');
  assert.equal(sprachwandel.title, '71 Sprachwandel');
  assert.equal(B2_TELC_SPEZIAL2_SUBPARTS.length, 5);

  // Spot-check official PDF Antwortschlüssel (pp. 501–525) alignments
  assert.equal(drogen.sprachbausteine2?.gaps.find((g) => g.gapNumber === 40)?.solution, 'o');
  assert.equal(kindertelefon.lesen1?.texts.find((t) => t.id === 5)?.solution, 'j');
  assert.equal(kindertelefon.lesen2?.questions.find((q) => q.number === 8)?.solution, 'b');
  assert.equal(alAtfal.sprachbausteine1?.gaps.find((g) => g.gapNumber === 21)?.solution, 'b');
  assert.equal(alAtfal.sprachbausteine1?.gaps.find((g) => g.gapNumber === 21)?.options.b, 'sie');
  assert.deepEqual(
    loewe.lesen1?.texts.map((t) => t.solution),
    ['a', 'b', 'c', 'd', 'e']
  );
  assert.equal(naco.sprachbausteine2?.gaps.find((g) => g.gapNumber === 35)?.solution, 'c');
  assert.equal(halloJakob.sprachbausteine1?.gaps.find((g) => g.gapNumber === 28)?.solution, 'a');
  assert.deepEqual(
    sprachwandel.sprachbausteine2?.gaps.map((g) => g.solution),
    ['n', 'c', 'l', 'k', 'a', 'd', 'm', 'g', 'o', 'j']
  );

  // Perfect evaluation on 36 Löwe (5-heading L1) and 51 NACO (L1)
  for (const l1 of [loewe.lesen1!, naco.lesen1!]) {
    const perfectL1 = Object.fromEntries(l1.texts.map((t) => [t.id, t.solution]));
    const resL1 = evaluateB2TelcSpezialSet(l1, perfectL1);
    assert.equal(resL1.correctCount, 5);
    assert.equal(resL1.percentage, 100);
    assert.equal(resL1.passed, true);
  }

  // Perfect evaluation on 58 Kreuzfahrttourismus L2, 64 Hey Jan SB1, 70 Hobby SB2, and 71 Sprachwandel SB2
  const resL2 = evaluateB2TelcSpezialSet(
    kreuzfahrt.lesen2!,
    Object.fromEntries(kreuzfahrt.lesen2!.questions.map((q) => [q.number, q.solution]))
  );
  assert.equal(resL2.correctCount, 5);
  assert.equal(resL2.passed, true);

  const resSb1 = evaluateB2TelcSpezialSet(
    heyJan.sprachbausteine1!,
    Object.fromEntries(heyJan.sprachbausteine1!.gaps.map((g) => [g.gapNumber, g.solution]))
  );
  assert.equal(resSb1.correctCount, 10);
  assert.equal(resSb1.passed, true);

  for (const sb2 of [hobby.sprachbausteine2!, sprachwandel.sprachbausteine2!]) {
    const resSb2 = evaluateB2TelcSpezialSet(
      sb2,
      Object.fromEntries(sb2.gaps.map((g) => [g.gapNumber, g.solution]))
    );
    assert.equal(resSb2.correctCount, 10);
    assert.equal(resSb2.percentage, 100);
    assert.equal(resSb2.passed, true);
  }

  // Bilingual grammar feedback resolves cleanly on Topic 71 Sprachwandel SB2 (gap 31)
  const gap31 = sprachwandel.sprachbausteine2!.gaps.find((g) => g.gapNumber === 31)!;
  const fb31 = resolveExamTaskFeedback({
    kind: 'sprachbausteine-2',
    taskNumber: gap31.gapNumber,
    gapNumber: gap31.gapNumber,
    correctAnswerLabel: `${gap31.solution.toUpperCase()}) ${sprachwandel.sprachbausteine2!.wordBank[gap31.solution]}`,
    correctAnswerText: sprachwandel.sprachbausteine2!.wordBank[gap31.solution],
    sourceText: sprachwandel.sprachbausteine2!.paragraphs.join('\n'),
    anchorIdPrefix: 'spezial-sb2',
    authoredExplanationDe: gap31.explanationDe,
    authoredExplanationAr: gap31.explanationAr,
  });
  assert.ok(fb31.explanationDe.length > 10);
  assert.ok(fb31.explanationAr.length > 10);

  // Random topic picker covers all 71 topics (including 71 Sprachwandel) and avoids immediate repeat
  const picked = pickRandomB2TelcSpezial2Topic(B2_TELC_SPEZIAL2_ALL_TOPICS, {
    excludeId: batata.id,
    rng: () => 0.99,
  });
  assert.equal(picked?.id, sprachwandel.id);
});
