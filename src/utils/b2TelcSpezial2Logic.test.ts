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

test('Parts 1–2 preserve exact original TOC titles (01 Batata through 16 Kindertelefon)', () => {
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
  ];

  assert.equal(B2_TELC_SPEZIAL2_ALL_TOPICS.length, 16);
  assert.deepEqual(
    B2_TELC_SPEZIAL2_ALL_TOPICS.map((t) => t.title),
    expectedTitles
  );

  // 08 Grundschule is now complete with all 5 sub-parts (including SB2 Deutschland)
  const topic08 = B2_TELC_SPEZIAL2_ALL_TOPICS[7];
  assert.equal(getAvailableB2TelcSpezial2SubParts(topic08).length, 5);
  assert.equal(topic08.sprachbausteine2?.themeTag, 'Deutschland');

  // 16 Kindertelefon has L1 + L2 from Part 2 (L3–SB2 follow in Part 3)
  const topic16 = B2_TELC_SPEZIAL2_ALL_TOPICS[15];
  assert.deepEqual(getAvailableB2TelcSpezial2SubParts(topic16), ['lesen1', 'lesen2']);

  const summary = getB2TelcSpezial2Summary(B2_TELC_SPEZIAL2_ALL_TOPICS);
  assert.equal(summary.totalTopics, 16);
  assert.equal(summary.totalSubParts, 77); // 15 topics x 5 + topic 16 x 2
  assert.deepEqual(summary.importedBatches, [1, 2]);
});

test('Guest gating unlocks 01 Batata only and locks 02 Benzin through 16 Kindertelefon', () => {
  assert.equal(isB2TelcSpezial2TopicUnlocked(1, false, false), true);
  for (let n = 2; n <= 16; n++) {
    assert.equal(isB2TelcSpezial2TopicUnlocked(n, false, false), false);
    assert.equal(isB2TelcSpezial2TopicUnlocked(n, true, false), true);
    assert.equal(isB2TelcSpezial2TopicUnlocked(n, false, true), true);
  }
});

test('All 77 sub-parts have valid telc B2 items, unique keys, gap markers, and zero third-party/footer leaks', () => {
  for (const topic of B2_TELC_SPEZIAL2_ALL_TOPICS) {
    const serialized = JSON.stringify(topic);
    assert.equal(
      /zdeutsch|any\.org|B2 \//i.test(serialized),
      false,
      `${topic.title} must not contain third-party branding or PDF footer leaks`
    );

    const available = getAvailableB2TelcSpezial2SubParts(topic);
    const minExpected = topic.code === '16' ? 2 : 5;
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
          assert.ok(item.evidenceQuote && item.paragraphs.join(' ').includes(item.evidenceQuote));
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
            assert.ok(sit.evidenceQuote && notice.text.includes(sit.evidenceQuote));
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

test('Evaluation and bilingual DE/AR evidence resolution work on Part 1 and Part 2 topics', () => {
  const batata = B2_TELC_SPEZIAL2_ALL_TOPICS[0];
  const impfung = B2_TELC_SPEZIAL2_ALL_TOPICS[8];
  const kaffee = B2_TELC_SPEZIAL2_ALL_TOPICS[13];
  const kindertelefon = B2_TELC_SPEZIAL2_ALL_TOPICS[15];

  assert.equal(batata.title, '01 Batata');
  assert.equal(impfung.title, '09 Impfung');
  assert.equal(kaffee.title, '14 Kaffee');
  assert.equal(kindertelefon.title, '16 Kindertelefon');
  assert.equal(B2_TELC_SPEZIAL2_SUBPARTS.length, 5);

  // Perfect evaluation on 09 Impfung Lesen Teil 1
  const l1 = impfung.lesen1!;
  const perfectL1 = Object.fromEntries(l1.texts.map((t) => [t.id, t.solution]));
  const resL1 = evaluateB2TelcSpezialSet(l1, perfectL1);
  assert.equal(resL1.correctCount, 5);
  assert.equal(resL1.percentage, 100);
  assert.equal(resL1.passed, true);

  // Shuffled Wortkasten mapping on 10 / 12 / 14 SB2 (Das Fahrrad) resolves to exact words
  for (const idx of [9, 11, 13]) {
    const sb2 = B2_TELC_SPEZIAL2_ALL_TOPICS[idx].sprachbausteine2!;
    const resolvedWords = sb2.gaps.map((g) => sb2.wordBank[g.solution]);
    assert.deepEqual(resolvedWords, [
      'KAUM',
      'AUF',
      'VORBEI',
      'STATT',
      'INNERHALB',
      'MÜSSEN',
      'AN',
      'SOLLEN',
      'DANN',
      'DENN',
    ]);
  }

  // Bilingual grammar feedback resolves cleanly on Part 2 SB1 gap
  const sb1 = kaffee.sprachbausteine1!;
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

  // Random topic picker covers all 16 topics and avoids immediate repeat
  const picked = pickRandomB2TelcSpezial2Topic(B2_TELC_SPEZIAL2_ALL_TOPICS, {
    excludeId: batata.id,
    rng: () => 0.99,
  });
  assert.equal(picked?.id, kindertelefon.id);
});
