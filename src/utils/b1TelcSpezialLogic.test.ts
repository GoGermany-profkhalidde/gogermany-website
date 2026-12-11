import test from 'node:test';
import assert from 'node:assert/strict';
import {
  B1_TELC_SPEZIAL_SETS,
  B1_TELC_SPEZIAL_TARGET_TOTAL,
} from '../data/b1TelcSpezialCatalog';
import {
  B1_SPEZIAL_HEADING_KEYS,
  B1_SPEZIAL_WORDBANK_KEYS,
  countGermanWords,
  createEmptyB1SpezialAnswers,
  evaluateB1TelcSpezialFullSet,
  isB1TelcSpezialSetUnlocked,
  pickRandomB1TelcSpezialSet,
  splitParagraphWithEvidence,
} from './b1TelcSpezialLogic';

test('all 5 B1 telc Spezial sets follow exact official telc B1 structure and verbatim Lesen T2 evidence quotes', () => {
  assert.equal(B1_TELC_SPEZIAL_TARGET_TOTAL, 20);
  assert.equal(B1_TELC_SPEZIAL_SETS.length, 5);

  const seenIds = new Set<string>();
  for (let i = 0; i < B1_TELC_SPEZIAL_SETS.length; i++) {
    const s = B1_TELC_SPEZIAL_SETS[i];
    assert.equal(s.setNumber, i + 1);
    assert.equal(seenIds.has(s.id), false, `Duplicate set id: ${s.id}`);
    seenIds.add(s.id);
    assert.equal(s.isFreeForGuests, i === 0);

    // Lesen 1: 5 texts, 10 headings (a-j), unique solutions
    assert.equal(s.lesen1.texts.length, 5);
    assert.equal(Object.keys(s.lesen1.headings).length, 10);
    const l1Sols = new Set(s.lesen1.texts.map((t) => t.solution));
    assert.equal(l1Sols.size, 5, `${s.code} Lesen 1 solutions must be unique`);
    for (const k of B1_SPEZIAL_HEADING_KEYS) {
      assert.ok(s.lesen1.headings[k].trim().length > 5);
    }

    // Lesen 2: 5 paragraphs, 5 MC (6-10), every evidenceQuote verbatim inside article
    assert.equal(s.lesen2.paragraphs.length, 5);
    assert.equal(s.lesen2.questions.length, 5);
    const fullArticle = s.lesen2.paragraphs.join('\n');
    for (const q of s.lesen2.questions) {
      assert.ok(
        fullArticle.includes(q.evidenceQuote),
        `${s.code} Lesen 2 Q${q.number} evidenceQuote not found verbatim: "${q.evidenceQuote}"`
      );
      const matchedInAnyParagraph = s.lesen2.paragraphs.some((para) =>
        splitParagraphWithEvidence(para, [{ number: q.number, quote: q.evidenceQuote }]).some(
          (seg) => seg.matchedQuestionNumber === q.number
        )
      );
      assert.equal(
        matchedInAnyParagraph,
        true,
        `${s.code} Lesen 2 Q${q.number} evidenceQuote failed splitter match`
      );
    }

    // Lesen 3: 10 situations (11-20), 12 notices (a-l), includes at least one 'x', no duplicate notice letters
    assert.equal(s.lesen3.notices.length, 12);
    assert.equal(s.lesen3.situations.length, 10);
    const xCount = s.lesen3.situations.filter((sit) => sit.solution === 'x').length;
    assert.ok(xCount >= 1 && xCount <= 4, `${s.code} Lesen 3 expected 1-4 X answers, got ${xCount}`);
    const nonXSols = s.lesen3.situations
      .map((sit) => sit.solution)
      .filter((sol) => sol !== 'x');
    assert.equal(
      new Set(nonXSols).size,
      nonXSols.length,
      `${s.code} Lesen 3 has duplicate notice solutions`
    );

    // Sprachbausteine 1: gaps 21-30 present inline in text
    assert.equal(s.sb1.gaps.length, 10);
    const sb1Full = s.sb1.paragraphs.join('\n');
    for (const g of s.sb1.gaps) {
      assert.ok(sb1Full.includes(`[${g.number}]`), `${s.code} SB1 missing [${g.number}]`);
    }

    // Sprachbausteine 2: gaps 31-40 present inline, 15-word bank a-o, unique solutions
    assert.equal(s.sb2.gaps.length, 10);
    assert.equal(Object.keys(s.sb2.wordBank).length, 15);
    const sb2Full = s.sb2.paragraphs.join('\n');
    const sb2Sols = new Set<string>();
    for (const g of s.sb2.gaps) {
      assert.ok(sb2Full.includes(`[${g.number}]`), `${s.code} SB2 missing [${g.number}]`);
      assert.ok(B1_SPEZIAL_WORDBANK_KEYS.includes(g.solution));
      assert.equal(sb2Sols.has(g.solution), false, `${s.code} SB2 duplicate key ${g.solution}`);
      sb2Sols.add(g.solution);
    }

    // Hören Teil 1 (5), Teil 2 (10), Teil 3 (5) = 20 tasks + transcripts
    assert.equal(s.hoeren.teil1.items.length, 5);
    assert.equal(s.hoeren.teil1.transcript.length, 5);
    assert.equal(s.hoeren.teil2.items.length, 10);
    assert.ok(s.hoeren.teil2.transcript.length >= 6);
    assert.equal(s.hoeren.teil3.items.length, 5);
    assert.equal(s.hoeren.teil3.transcript.length, 5);

    // Schreiben: 4 guiding points + DE & AR model letters
    assert.equal(s.schreiben.guidingPoints.length, 4);
    assert.ok(countGermanWords(s.schreiben.modelLetterDe) >= 100);
    assert.ok(s.schreiben.modelLetterAr.trim().length > 80);

    // Sprechen Teil 1-3
    assert.ok(s.sprechen.teil1.topics.length >= 4);
    assert.ok(s.sprechen.teil2.statementA.quote.length > 30);
    assert.ok(s.sprechen.teil2.statementB.quote.length > 30);
    assert.ok(s.sprechen.teil3.planningPoints.length >= 4);
  }
});

test('guest access gating allows Set 01 free and locks Set 02–05; random picker reaches all 5 sets', () => {
  assert.equal(isB1TelcSpezialSetUnlocked(1, false, false), true);
  assert.equal(isB1TelcSpezialSetUnlocked(2, false, false), false);
  assert.equal(isB1TelcSpezialSetUnlocked(5, false, false), false);
  assert.equal(isB1TelcSpezialSetUnlocked(5, true, false), true);
  assert.equal(isB1TelcSpezialSetUnlocked(5, false, true), true);

  const first = pickRandomB1TelcSpezialSet(B1_TELC_SPEZIAL_SETS, null, () => 0);
  const last = pickRandomB1TelcSpezialSet(B1_TELC_SPEZIAL_SETS, null, () => 0.999);
  assert.equal(first?.code, 'B1-SP-01');
  assert.equal(last?.code, 'B1-SP-05');

  const excluded = pickRandomB1TelcSpezialSet(
    B1_TELC_SPEZIAL_SETS,
    'b1-spezial-set-01',
    () => 0
  );
  assert.equal(excluded?.code, 'B1-SP-02');
});

test('official telc B1 scoring reaches exact 180/180 objective points on all 5 sets', () => {
  for (const s of B1_TELC_SPEZIAL_SETS) {
    const perfect = createEmptyB1SpezialAnswers();
    s.lesen1.texts.forEach((t) => {
      perfect.lesen1[t.number] = t.solution;
    });
    s.lesen2.questions.forEach((q) => {
      perfect.lesen2[q.number] = q.solution;
    });
    s.lesen3.situations.forEach((sit) => {
      perfect.lesen3[sit.number] = sit.solution;
    });
    s.sb1.gaps.forEach((g) => {
      perfect.sb1[g.number] = g.solution;
    });
    s.sb2.gaps.forEach((g) => {
      perfect.sb2[g.number] = g.solution;
    });
    [...s.hoeren.teil1.items, ...s.hoeren.teil2.items, ...s.hoeren.teil3.items].forEach(
      (item) => {
        perfect.hoeren[item.number] = item.solution;
      }
    );

    const res = evaluateB1TelcSpezialFullSet(s, perfect);
    assert.equal(res.totalCorrect, 60);
    assert.equal(res.totalQuestions, 60);
    assert.equal(res.pointsEarned, 180);
    assert.equal(res.maxPoints, 180);
    assert.equal(res.percent, 100);
    assert.equal(res.passed, true);
  }
});
