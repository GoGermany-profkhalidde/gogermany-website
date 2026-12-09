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

test('Parts 1–4 preserve exact original TOC titles (01 Batata through 33 Bäder)', () => {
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
  ];

  assert.equal(B2_TELC_SPEZIAL2_ALL_TOPICS.length, 33);
  assert.deepEqual(
    B2_TELC_SPEZIAL2_ALL_TOPICS.map((t) => t.title),
    expectedTitles
  );

  // 08 Grundschule, 16 Kindertelefon, and 25 Trampolin are all complete with 5 sub-parts
  const topic08 = B2_TELC_SPEZIAL2_ALL_TOPICS[7];
  assert.equal(getAvailableB2TelcSpezial2SubParts(topic08).length, 5);
  assert.equal(topic08.sprachbausteine2?.themeTag, 'Deutschland');

  const topic16 = B2_TELC_SPEZIAL2_ALL_TOPICS[15];
  assert.equal(getAvailableB2TelcSpezial2SubParts(topic16).length, 5);
  assert.equal(topic16.lesen3?.themeTag, 'Dokumentarfilm');
  assert.equal(topic16.sprachbausteine1?.themeTag, 'Liebe Jutta');
  assert.equal(topic16.sprachbausteine2?.themeTag, 'Joggen');

  const topic25 = B2_TELC_SPEZIAL2_ALL_TOPICS[24];
  assert.equal(getAvailableB2TelcSpezial2SubParts(topic25).length, 5);
  assert.equal(topic25.lesen2?.themeTag, 'Puppenmacher');
  assert.equal(topic25.lesen3?.themeTag, 'Kein Zeit');
  assert.equal(topic25.sprachbausteine1?.themeTag, 'Lina & Florian');
  assert.equal(topic25.sprachbausteine2?.themeTag, 'BIO');

  // Partial topics from Part 4: 31 (L1-L3), 32 (L3 only), 33 (L1-L3; SB1-SB2 follow in Part 5)
  assert.deepEqual(getAvailableB2TelcSpezial2SubParts(B2_TELC_SPEZIAL2_ALL_TOPICS[30]), [
    'lesen1',
    'lesen2',
    'lesen3',
  ]);
  assert.deepEqual(getAvailableB2TelcSpezial2SubParts(B2_TELC_SPEZIAL2_ALL_TOPICS[31]), [
    'lesen3',
  ]);
  assert.deepEqual(getAvailableB2TelcSpezial2SubParts(B2_TELC_SPEZIAL2_ALL_TOPICS[32]), [
    'lesen1',
    'lesen2',
    'lesen3',
  ]);

  const summary = getB2TelcSpezial2Summary(B2_TELC_SPEZIAL2_ALL_TOPICS);
  assert.equal(summary.totalTopics, 33);
  assert.equal(summary.totalSubParts, 157); // 30 x 5 + 3 + 1 + 3
  assert.deepEqual(summary.importedBatches, [1, 2, 3, 4]);
});

test('Guest gating unlocks 01 Batata only and locks 02 Benzin through 33 Bäder', () => {
  assert.equal(isB2TelcSpezial2TopicUnlocked(1, false, false), true);
  for (let n = 2; n <= 33; n++) {
    assert.equal(isB2TelcSpezial2TopicUnlocked(n, false, false), false);
    assert.equal(isB2TelcSpezial2TopicUnlocked(n, true, false), true);
    assert.equal(isB2TelcSpezial2TopicUnlocked(n, false, true), true);
  }
});

test('All 157 sub-parts have valid telc B2 items, unique keys, gap markers, and zero third-party/footer leaks', () => {
  for (const topic of B2_TELC_SPEZIAL2_ALL_TOPICS) {
    const serialized = JSON.stringify(topic);
    assert.equal(
      /zdeutsch|any\.org|B2 \//i.test(serialized),
      false,
      `${topic.title} must not contain third-party branding or PDF footer leaks`
    );

    const available = getAvailableB2TelcSpezial2SubParts(topic);
    const minExpected =
      topic.code === '32' ? 1 : topic.code === '31' || topic.code === '33' ? 3 : 5;
    assert.equal(
      available.length,
      minExpected,
      `${topic.title} should have ${minExpected} sub-parts`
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

test('Evaluation and bilingual DE/AR evidence resolution work across Parts 1–4 topics', () => {
  const batata = B2_TELC_SPEZIAL2_ALL_TOPICS[0];
  const mobarmijine = B2_TELC_SPEZIAL2_ALL_TOPICS[18];
  const trampolin = B2_TELC_SPEZIAL2_ALL_TOPICS[24];
  const alAtfal = B2_TELC_SPEZIAL2_ALL_TOPICS[28];
  const moebel = B2_TELC_SPEZIAL2_ALL_TOPICS[31];
  const baeder = B2_TELC_SPEZIAL2_ALL_TOPICS[32];

  assert.equal(batata.title, '01 Batata');
  assert.equal(mobarmijine.title, '19 Mobarmijine');
  assert.equal(trampolin.title, '25 Trampolin');
  assert.equal(alAtfal.title, '29 AlAtfal wa AlMadaris');
  assert.equal(moebel.title, '32 Möbel (nur teil 3)');
  assert.equal(baeder.title, '33 Bäder');
  assert.equal(B2_TELC_SPEZIAL2_SUBPARTS.length, 5);

  // Perfect evaluation on 29 AlAtfal wa AlMadaris L1/L2 and 33 Bäder L1
  for (const topic of [mobarmijine, alAtfal, baeder]) {
    const l1 = topic.lesen1!;
    const perfectL1 = Object.fromEntries(l1.texts.map((t) => [t.id, t.solution]));
    const resL1 = evaluateB2TelcSpezialSet(l1, perfectL1);
    assert.equal(resL1.correctCount, 5);
    assert.equal(resL1.percentage, 100);
    assert.equal(resL1.passed, true);
  }

  // Perfect evaluation on L3-only topic 32 Möbel (nur teil 3)
  const l3Moebel = moebel.lesen3!;
  const perfectL3 = Object.fromEntries(l3Moebel.situations.map((s) => [s.number, s.solution]));
  const resL3 = evaluateB2TelcSpezialSet(l3Moebel, perfectL3);
  assert.equal(resL3.correctCount, 10);
  assert.equal(resL3.percentage, 100);
  assert.equal(resL3.passed, true);

  // Shuffled Wortkasten mapping on 11 / 22 / 25 SB2 (BIO) resolves identically by word
  const bio11 = B2_TELC_SPEZIAL2_ALL_TOPICS[10].sprachbausteine2!;
  const bio22 = B2_TELC_SPEZIAL2_ALL_TOPICS[21].sprachbausteine2!;
  const bio25 = B2_TELC_SPEZIAL2_ALL_TOPICS[24].sprachbausteine2!;
  const bioWords11 = bio11.gaps.map((g) => bio11.wordBank[g.solution].toUpperCase());
  assert.deepEqual(
    bioWords11,
    bio22.gaps.map((g) => bio22.wordBank[g.solution].toUpperCase())
  );
  assert.deepEqual(
    bioWords11,
    bio25.gaps.map((g) => bio25.wordBank[g.solution].toUpperCase())
  );

  // Distinct Parkuhren L2 versions on 27 Wahlen vs 29 AlAtfal wa AlMadaris
  const p27 = B2_TELC_SPEZIAL2_ALL_TOPICS[26].lesen2!;
  const p29 = alAtfal.lesen2!;
  assert.equal(p27.questions[3].solution, 'c'); // flexibel im Hinblick auf Bezahlung
  assert.equal(p29.questions[3].solution, 'b'); // versorgen sich selbst mit Strom

  // Bilingual grammar feedback resolves cleanly on Part 4 SB1 gap (29 AlAtfal wa AlMadaris)
  const sb1 = alAtfal.sprachbausteine1!;
  const gap21 = sb1.gaps[0];
  const fbSb1 = resolveExamTaskFeedback({
    kind: 'sprachbausteine-1',
    taskNumber: gap21.gapNumber,
    gapNumber: gap21.gapNumber,
    correctAnswerLabel: `${gap21.solution.toUpperCase()}) ${gap21.options[gap21.solution]}`,
    correctAnswerText: gap21.options[gap21.solution],
    sourceText: sb1.paragraphs.join('\n'),
    anchorIdPrefix: 'spezial-sb1',
    authoredExplanationDe: gap21.explanationDe,
    authoredExplanationAr: gap21.explanationAr,
  });
  assert.ok(fbSb1.explanationDe.length > 10);
  assert.ok(fbSb1.explanationAr.length > 10);
  assert.ok(fbSb1.grammarRuleDe && fbSb1.grammarRuleAr);

  // Random topic picker covers all 33 topics and avoids immediate repeat
  const picked = pickRandomB2TelcSpezial2Topic(B2_TELC_SPEZIAL2_ALL_TOPICS, {
    excludeId: batata.id,
    rng: () => 0.99,
  });
  assert.equal(picked?.id, baeder.id);
});
