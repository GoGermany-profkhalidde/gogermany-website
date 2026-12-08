import test from 'node:test';
import assert from 'node:assert/strict';
import {
  B2_TELC_SPEZIAL_ALL_SETS,
  B2_TELC_SPEZIAL_HOEREN_SETS,
  B2_TELC_SPEZIAL_LESEN1_SETS,
  B2_TELC_SPEZIAL_LESEN2_SETS,
  B2_TELC_SPEZIAL_LESEN3_SETS,
  B2_TELC_SPEZIAL_SB1_SETS,
  B2_TELC_SPEZIAL_SB2_SETS,
  B2_TELC_SPEZIAL_TEIL1_ALL_SETS,
  getB2TelcSpezialSetsByPart,
} from '../data/b2TelcSpezialTeil1';
import {
  B2_TELC_SPEZIAL_HEADING_KEYS,
  B2_TELC_SPEZIAL_LESEN3_KEYS,
  B2_TELC_SPEZIAL_MC_KEYS,
  B2_TELC_SPEZIAL_PARTS,
  B2_TELC_SPEZIAL_SB2_KEYS,
  buildNumberedParagraphs,
  evaluateHoerenSet,
  evaluateLesen1Set,
  evaluateLesen2Set,
  evaluateLesen3Set,
  evaluateSb1Set,
  evaluateSb2Set,
  formatPointsGerman,
  formatSpezialCountdown,
  getB2TelcSpezialCollectionSummary,
  getB2TelcSpezialCollectionTag,
  isB2TelcSpezialSetUnlocked,
  pickRandomB2TelcSpezialSet,
  toggleHighlightedWord,
} from './b2TelcSpezialLogic';

test('strict access gating: guests only unlock Set 1, Set 2+ (including Teil 2, Teil 3 & Teil 4) require approval or admin', () => {
  assert.equal(isB2TelcSpezialSetUnlocked(1, false, false), true);
  assert.equal(isB2TelcSpezialSetUnlocked(2, false, false), false);
  assert.equal(isB2TelcSpezialSetUnlocked(7, false, false), false);
  assert.equal(isB2TelcSpezialSetUnlocked(13, false, false), false);
  assert.equal(isB2TelcSpezialSetUnlocked(18, false, false), false);
  assert.equal(isB2TelcSpezialSetUnlocked(20, false, false), false);
  assert.equal(isB2TelcSpezialSetUnlocked(30, false, false), false);

  // Approved student unlocks every set (Teil 1, Teil 2, Teil 3 & Teil 4)
  assert.equal(isB2TelcSpezialSetUnlocked(1, true, false), true);
  assert.equal(isB2TelcSpezialSetUnlocked(7, true, false), true);
  assert.equal(isB2TelcSpezialSetUnlocked(13, true, false), true);
  assert.equal(isB2TelcSpezialSetUnlocked(21, true, false), true);
  assert.equal(isB2TelcSpezialSetUnlocked(30, true, false), true);

  // Admin unlocks every set
  assert.equal(isB2TelcSpezialSetUnlocked(4, false, true), true);
  assert.equal(isB2TelcSpezialSetUnlocked(25, false, true), true);
  assert.equal(isB2TelcSpezialSetUnlocked(30, false, true), true);
});

test('all 6 official telc B2 parts seamlessly append Teil 2, Teil 3 & Teil 4 after Teil 1 with continuous Set 1..N numbering and unique IDs', () => {
  assert.equal(B2_TELC_SPEZIAL_PARTS.length, 6);
  const ids = new Set<string>();
  let teil1Count = 0;
  let teil2Count = 0;
  let teil3Count = 0;
  let teil4Count = 0;

  for (const part of B2_TELC_SPEZIAL_PARTS) {
    const sets = getB2TelcSpezialSetsByPart(part.id);
    assert.ok(sets.length >= 14, `Expected at least 14 sets (Teil 1–4) for ${part.id}`);
    let maxTeilSeen = 1;
    sets.forEach((s, idx) => {
      assert.equal(s.setNumber, idx + 1, `${s.id} should be numbered Set ${idx + 1}`);
      if (s.collectionLabel === 'B2 telc Spezial – Teil 1') {
        assert.ok(maxTeilSeen <= 1, `Teil 1 set ${s.id} must precede Teil 2–4`);
        teil1Count += 1;
      } else if (s.collectionLabel === 'B2 telc Spezial – Teil 2') {
        assert.ok(maxTeilSeen <= 2, `Teil 2 set ${s.id} must precede Teil 3–4`);
        maxTeilSeen = 2;
        teil2Count += 1;
      } else if (s.collectionLabel === 'B2 telc Spezial – Teil 3') {
        assert.ok(maxTeilSeen <= 3, `Teil 3 set ${s.id} must precede Teil 4`);
        maxTeilSeen = 3;
        teil3Count += 1;
      } else if (s.collectionLabel === 'B2 telc Spezial – Teil 4') {
        maxTeilSeen = 4;
        teil4Count += 1;
      } else {
        assert.fail(`Unexpected collectionLabel "${s.collectionLabel}" on ${s.id}`);
      }
      assert.ok(!ids.has(s.id), `Duplicate set id ${s.id}`);
      ids.add(s.id);
    });
    assert.equal(maxTeilSeen, 4, `Expected Teil 4 sets in ${part.id}`);
  }

  assert.equal(teil1Count, 30);
  assert.equal(teil2Count, 30);
  assert.equal(teil3Count, 30);
  assert.equal(teil4Count, 30);
  assert.equal(ids.size, 120);
  assert.equal(ids.size, B2_TELC_SPEZIAL_ALL_SETS.length);
  assert.equal(ids.size, B2_TELC_SPEZIAL_TEIL1_ALL_SETS.length);

  // Per-part expected totals across Teil 1–4
  assert.equal(B2_TELC_SPEZIAL_LESEN1_SETS.length, 21);
  assert.equal(B2_TELC_SPEZIAL_LESEN2_SETS.length, 21);
  assert.equal(B2_TELC_SPEZIAL_LESEN3_SETS.length, 14);
  assert.equal(B2_TELC_SPEZIAL_SB1_SETS.length, 14);
  assert.equal(B2_TELC_SPEZIAL_SB2_SETS.length, 20);
  assert.equal(B2_TELC_SPEZIAL_HOEREN_SETS.length, 30);

  // Collection summary helper matches exact counts
  const summary = getB2TelcSpezialCollectionSummary(B2_TELC_SPEZIAL_ALL_SETS);
  assert.deepEqual(summary, {
    total: 120,
    teil1: 30,
    teil2: 30,
    teil3: 30,
    teil4: 30,
  });
});

test('pickRandomB2TelcSpezialSet covers all imported sets from Teil 1 through Teil 4 and avoids immediate repeats', () => {
  assert.equal(pickRandomB2TelcSpezialSet([]), null);

  // Sweep evenly across all 120 indices to prove every Teil 1–4 collection and all 6 parts are reachable
  const seenCollections = new Set<string>();
  const seenParts = new Set<string>();
  for (let i = 0; i < B2_TELC_SPEZIAL_ALL_SETS.length; i += 1) {
    const picked = pickRandomB2TelcSpezialSet(B2_TELC_SPEZIAL_ALL_SETS, {
      rng: () => i / B2_TELC_SPEZIAL_ALL_SETS.length,
    });
    assert.ok(picked);
    seenCollections.add(getB2TelcSpezialCollectionTag(picked.collectionLabel));
    seenParts.add(picked.part);
  }
  assert.deepEqual([...seenCollections].sort(), ['Teil 1', 'Teil 2', 'Teil 3', 'Teil 4']);
  assert.equal(seenParts.size, 6);

  // Avoids repeating excludeId
  const first = B2_TELC_SPEZIAL_ALL_SETS[0];
  const next = pickRandomB2TelcSpezialSet(B2_TELC_SPEZIAL_ALL_SETS, {
    excludeId: first.id,
    rng: () => 0,
  });
  assert.ok(next);
  assert.notEqual(next.id, first.id);
});

test('Lesen Teil 1 sets have 10 headings, 5 unique-solution texts, and no repetitive template openings', () => {
  const openings = new Set<string>();
  for (const set of B2_TELC_SPEZIAL_LESEN1_SETS) {
    assert.equal(Object.keys(set.headings).length, 10);
    assert.equal(set.texts.length, 5);
    const usedSolutions = new Set<string>();
    for (const t of set.texts) {
      assert.ok(B2_TELC_SPEZIAL_HEADING_KEYS.includes(t.solution));
      assert.ok(!usedSolutions.has(t.solution), `Duplicate solution in ${set.id}`);
      usedSolutions.add(t.solution);
      assert.ok(t.paragraphs.length >= 2);
      const firstFiveWords = t.paragraphs[0].split(/\s+/).slice(0, 5).join(' ');
      assert.ok(
        !openings.has(firstFiveWords),
        `Repetitive opening detected: "${firstFiveWords}"`
      );
      openings.add(firstFiveWords);
    }
  }
});

test('Lesen Teil 2 sets have numbered paragraphs and 5 valid A/B/C questions', () => {
  for (const set of B2_TELC_SPEZIAL_LESEN2_SETS) {
    assert.ok(set.paragraphs.length >= 4);
    assert.equal(set.questions.length, 5);
    for (const q of set.questions) {
      assert.ok(B2_TELC_SPEZIAL_MC_KEYS.includes(q.solution));
      assert.ok(q.evidenceParagraph >= 1 && q.evidenceParagraph <= set.paragraphs.length);
    }
  }
});

test('Lesen Teil 3 sets have 12 notices (a-l) and 10 situations (11-20) with valid solutions', () => {
  for (const set of B2_TELC_SPEZIAL_LESEN3_SETS) {
    assert.equal(set.notices.length, 12);
    assert.equal(set.situations.length, 10);
    for (const sit of set.situations) {
      assert.ok(B2_TELC_SPEZIAL_LESEN3_KEYS.includes(sit.solution));
    }
  }
});

test('Sprachbausteine Teil 1 & 2 gaps match markers in text paragraphs', () => {
  for (const set of B2_TELC_SPEZIAL_SB1_SETS) {
    const joined = set.paragraphs.join(' ');
    assert.equal(set.gaps.length, 10);
    for (const gap of set.gaps) {
      assert.ok(joined.includes(`[${gap.gapNumber}]`), `Missing [${gap.gapNumber}] in ${set.id}`);
      assert.ok(B2_TELC_SPEZIAL_MC_KEYS.includes(gap.solution));
    }
  }
  for (const set of B2_TELC_SPEZIAL_SB2_SETS) {
    const joined = set.paragraphs.join(' ');
    assert.equal(Object.keys(set.wordBank).length, 15);
    assert.equal(set.gaps.length, 10);
    const used = new Set<string>();
    for (const gap of set.gaps) {
      assert.ok(joined.includes(`[${gap.gapNumber}]`), `Missing [${gap.gapNumber}] in ${set.id}`);
      assert.ok(B2_TELC_SPEZIAL_SB2_KEYS.includes(gap.solution));
      assert.ok(!used.has(gap.solution), `Duplicate SB2 word key ${gap.solution} in ${set.id}`);
      used.add(gap.solution);
    }
  }
});

test('Hören sets cover Teil 1, Teil 2 & Teil 3 with full German transcripts', () => {
  const subparts = new Set(B2_TELC_SPEZIAL_HOEREN_SETS.map((s) => s.subpart));
  assert.deepEqual([...subparts].sort(), [1, 2, 3]);
  for (const set of B2_TELC_SPEZIAL_HOEREN_SETS) {
    assert.ok(set.transcriptParagraphs.length >= 4);
    assert.ok(set.items.length === 5 || set.items.length === 10);
  }
});

test('evaluation calculates official telc B2 points and pass/fail across all 6 parts', () => {
  // Lesen 1: 3/5 = 15/25 = 60% -> passed
  const l1 = B2_TELC_SPEZIAL_LESEN1_SETS[0];
  const l1Res = evaluateLesen1Set(l1, {
    1: l1.texts[0].solution,
    2: l1.texts[1].solution,
    3: l1.texts[2].solution,
    4: 'a',
    5: 'a',
  });
  assert.equal(l1Res.correctCount, 3);
  assert.equal(l1Res.earnedPoints, 15);
  assert.equal(l1Res.maxPoints, 25);
  assert.equal(l1Res.percentage, 60);
  assert.equal(l1Res.passed, true);

  // Lesen 2: 5/5 = 25/25 = 100%
  const l2 = B2_TELC_SPEZIAL_LESEN2_SETS[0];
  const l2Answers = Object.fromEntries(l2.questions.map((q) => [q.number, q.solution]));
  const l2Res = evaluateLesen2Set(l2, l2Answers);
  assert.equal(l2Res.earnedPoints, 25);
  assert.equal(l2Res.percentage, 100);
  assert.equal(l2Res.passed, true);

  // Lesen 3: 0/10 = 0% -> failed
  const l3 = B2_TELC_SPEZIAL_LESEN3_SETS[0];
  const l3Res = evaluateLesen3Set(l3, {});
  assert.equal(l3Res.earnedPoints, 0);
  assert.equal(l3Res.passed, false);

  // SB1: 10/10 = 15/15
  const sb1 = B2_TELC_SPEZIAL_SB1_SETS[0];
  const sb1Res = evaluateSb1Set(
    sb1,
    Object.fromEntries(sb1.gaps.map((g) => [g.gapNumber, g.solution]))
  );
  assert.equal(sb1Res.earnedPoints, 15);
  assert.equal(sb1Res.maxPoints, 15);
  assert.equal(sb1Res.passed, true);

  // SB2: 7/10 = 10.5/15 = 70%
  const sb2 = B2_TELC_SPEZIAL_SB2_SETS[0];
  const sb2Partial = Object.fromEntries(
    sb2.gaps.slice(0, 7).map((g) => [g.gapNumber, g.solution])
  );
  const sb2Res = evaluateSb2Set(sb2, sb2Partial);
  assert.equal(sb2Res.earnedPoints, 10.5);
  assert.equal(formatPointsGerman(sb2Res.earnedPoints), '10,5');
  assert.equal(sb2Res.passed, true);

  // Hören: 5/5 = 25/25
  const hv = B2_TELC_SPEZIAL_HOEREN_SETS[0];
  const hvRes = evaluateHoerenSet(
    hv,
    Object.fromEntries(hv.items.map((i) => [i.number, i.solution]))
  );
  assert.equal(hvRes.earnedPoints, 25);
  assert.equal(hvRes.passed, true);
});

test('paragraph numbering, word highlighting toggle, and timer formatting work deterministically', () => {
  const numbered = buildNumberedParagraphs(['Erster Absatz.', '  ', 'Zweiter Absatz.']);
  assert.deepEqual(numbered, [
    { index: 1, marker: '[1]', text: 'Erster Absatz.' },
    { index: 2, marker: '[2]', text: 'Zweiter Absatz.' },
  ]);

  let highlights: string[] = [];
  highlights = toggleHighlightedWord(highlights, 'p1-w4');
  assert.deepEqual(highlights, ['p1-w4']);
  highlights = toggleHighlightedWord(highlights, 'p2-w9');
  assert.deepEqual(highlights, ['p1-w4', 'p2-w9']);
  highlights = toggleHighlightedWord(highlights, 'p1-w4');
  assert.deepEqual(highlights, ['p2-w9']);

  assert.equal(formatSpezialCountdown(900), '15:00');
  assert.equal(formatSpezialCountdown(65), '01:05');
  assert.equal(formatSpezialCountdown(-5), '00:00');
});
