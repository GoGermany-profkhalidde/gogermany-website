import test from 'node:test';
import assert from 'node:assert/strict';
import { ALL_EXERCISES } from '../data/exercises';
import type {
  Lesen1Exercise,
  Lesen2Exercise,
  Lesen3Exercise,
  ModelltestExercise,
  Sprachbausteine1Exercise,
  Sprachbausteine2Exercise,
} from '../types/exam';
import {
  isDynamicTextCategory,
  pickDynamicModelltestParts,
  pickNextExerciseInPool,
  randomizeLesen1,
  randomizeLesen2,
  randomizeLesen3,
  randomizeSprachbausteine1,
  randomizeSprachbausteine2,
} from './exerciseVariants';

function makeSeededRng(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (1664525 * state + 1013904223) >>> 0;
    return state / 0x100000000;
  };
}

test('isDynamicTextCategory identifies Lesen 1–3 and Sprachbausteine 1–2 accurately', () => {
  assert.equal(isDynamicTextCategory('lesen-1'), true);
  assert.equal(isDynamicTextCategory('lesen-2'), true);
  assert.equal(isDynamicTextCategory('lesen-3'), true);
  assert.equal(isDynamicTextCategory('sprachbausteine-1'), true);
  assert.equal(isDynamicTextCategory('sprachbausteine-2'), true);
  assert.equal(isDynamicTextCategory('hoeren'), false);
  assert.equal(isDynamicTextCategory('schreiben'), false);
  assert.equal(isDynamicTextCategory('modelltest'), false);
});

test('randomizeLesen1 shuffles texts & headlines while preserving exact semantic solutions across all Lesen 1 exercises', () => {
  const lesen1List = ALL_EXERCISES.filter(
    (e): e is Lesen1Exercise => e.category === 'lesen-1'
  );
  assert.ok(lesen1List.length >= 20);

  const rng = makeSeededRng(42);
  for (const orig of lesen1List) {
    const origHeadlineTextByKey = new Map(
      orig.headlines.map((h) => [h.key, h.text])
    );
    const origCorrectByContent = new Map(
      orig.texts.map((t) => [t.content, origHeadlineTextByKey.get(t.correctHeadline)])
    );

    const rand = randomizeLesen1(orig, rng);
    assert.equal(rand.texts.length, orig.texts.length);
    assert.equal(rand.headlines.length, orig.headlines.length);

    // Order must change
    assert.notDeepEqual(
      rand.headlines.map((h) => h.text),
      orig.headlines.map((h) => h.text),
      `Headlines order should change for ${orig.id}`
    );

    // Semantic answer key must remain 100% intact
    const randHeadlineTextByKey = new Map(
      rand.headlines.map((h) => [h.key, h.text])
    );
    const origNumberByContent = new Map(
      orig.texts.map((t) => [t.content, t.number])
    );
    const origExplanationByContent = new Map(
      orig.texts.map((t) => [t.content, t.explanation])
    );

    rand.texts.forEach((t, idx) => {
      assert.equal(t.number, idx + 1);
      const expectedHeadlineText = origCorrectByContent.get(t.content);
      assert.equal(
        randHeadlineTextByKey.get(t.correctHeadline),
        expectedHeadlineText,
        `Lesen 1 mismatch in ${orig.id}`
      );
      const origNum = origNumberByContent.get(t.content);
      const origExpl = origExplanationByContent.get(t.content) ?? '';
      if (origNum !== undefined && new RegExp(`\\bText\\s+${origNum}\\b`).test(origExpl)) {
        assert.match(
          t.explanation,
          new RegExp(`\\bText\\s+${t.number}\\b`),
          `Lesen 1 explanation Text number not remapped in ${orig.id}: "${t.explanation}"`
        );
      }
    });
  }
});

test('randomizeLesen2 shuffles questions & a/b/c options while preserving exact correct option text', () => {
  const lesen2List = ALL_EXERCISES.filter(
    (e): e is Lesen2Exercise => e.category === 'lesen-2'
  );
  assert.ok(lesen2List.length >= 20);

  const rng = makeSeededRng(99);
  for (const orig of lesen2List) {
    const origCorrectByPrompt = new Map(
      orig.questions.map((q) => [
        q.prompt,
        q.options.find((o) => o.key === q.correct)?.text,
      ])
    );

    const rand = randomizeLesen2(orig, rng);
    assert.equal(rand.questions.length, orig.questions.length);

    rand.questions.forEach((q, idx) => {
      assert.equal(q.number, idx + 1);
      const randCorrectText = q.options.find((o) => o.key === q.correct)?.text;
      assert.equal(
        randCorrectText,
        origCorrectByPrompt.get(q.prompt),
        `Lesen 2 mismatch in ${orig.id}`
      );
    });
  }
});

test('randomizeLesen3 shuffles ads & situations, preserves X, and remaps Anzeige references in explanations', () => {
  const lesen3List = ALL_EXERCISES.filter(
    (e): e is Lesen3Exercise => e.category === 'lesen-3'
  );
  assert.ok(lesen3List.length >= 15);

  const rng = makeSeededRng(1337);
  for (const orig of lesen3List) {
    const origAdByKey = new Map(orig.ads.map((a) => [a.key, a.headline]));
    const origTargetBySituation = new Map(
      orig.situations.map((s) => [
        s.text,
        s.correctAd === 'X' ? 'X' : origAdByKey.get(s.correctAd),
      ])
    );

    const rand = randomizeLesen3(orig, rng);
    assert.equal(rand.ads.length, orig.ads.length);
    assert.equal(rand.situations.length, orig.situations.length);
    assert.notDeepEqual(
      rand.ads.map((a) => a.headline),
      orig.ads.map((a) => a.headline),
      `Ads order should change for ${orig.id}`
    );

    const randAdByKey = new Map(rand.ads.map((a) => [a.key, a.headline]));
    rand.situations.forEach((s, idx) => {
      assert.equal(s.number, idx + 1);
      const actualTarget = s.correctAd === 'X' ? 'X' : randAdByKey.get(s.correctAd);
      assert.equal(
        actualTarget,
        origTargetBySituation.get(s.text),
        `Lesen 3 mismatch in ${orig.id}`
      );
      if (s.correctAd !== 'X' && /\bAnzeige\s+[A-L]\b/.test(s.explanation)) {
        assert.ok(
          s.explanation.includes(`Anzeige ${s.correctAd}`),
          `Expected remapped explanation in ${orig.id} to mention Anzeige ${s.correctAd}, got: ${s.explanation}`
        );
      }
    });
  }
});

test('randomizeSprachbausteine1 and Sprachbausteine2 preserve exact solutions while changing order', () => {
  const sb1List = ALL_EXERCISES.filter(
    (e): e is Sprachbausteine1Exercise => e.category === 'sprachbausteine-1'
  );
  const sb2List = ALL_EXERCISES.filter(
    (e): e is Sprachbausteine2Exercise => e.category === 'sprachbausteine-2'
  );
  const rng = makeSeededRng(2026);

  for (const orig of sb1List) {
    const rand = randomizeSprachbausteine1(orig, rng);
    assert.equal(rand.gaps.length, orig.gaps.length);
    for (let i = 0; i < orig.gaps.length; i += 1) {
      const oGap = orig.gaps[i];
      const rGap = rand.gaps[i];
      assert.equal(rGap.number, oGap.number);
      const oWord = oGap.options.find((o) => o.key === oGap.correct)?.text;
      const rWord = rGap.options.find((o) => o.key === rGap.correct)?.text;
      assert.equal(rWord, oWord, `SB1 mismatch in ${orig.id} gap ${oGap.number}`);
    }
  }

  for (const orig of sb2List) {
    const rand = randomizeSprachbausteine2(orig, rng);
    assert.equal(rand.wordBank.length, orig.wordBank.length);
    assert.notDeepEqual(rand.wordBank, orig.wordBank, `SB2 wordBank should shuffle for ${orig.id}`);
    assert.deepEqual([...rand.wordBank].sort(), [...orig.wordBank].sort());
    assert.deepEqual(rand.solutions, orig.solutions);
  }
});

test('pickNextExerciseInPool prefers unpracticed/unseen exercises and never repeats currentId', () => {
  const b1Lesen1 = ALL_EXERCISES.filter(
    (e) => e.level === 'B1' && e.category === 'lesen-1'
  );
  const rng = makeSeededRng(7);

  const first = b1Lesen1[0];
  const seen: string[] = [first.id];
  const completed: string[] = [first.id];

  let prevId = first.id;
  for (let i = 0; i < b1Lesen1.length * 2; i += 1) {
    const next = pickNextExerciseInPool(b1Lesen1, {
      currentId: prevId,
      seenIds: seen,
      completedIds: completed,
      rng,
    });
    assert.ok(next);
    assert.notEqual(next.id, prevId, 'Must never repeat the exact same exercise back-to-back');
    seen.push(next.id);
    completed.push(next.id);
    prevId = next.id;
  }
});

test('pickDynamicModelltestParts rotates Lesen 1–3 and Sprachbausteine 1–2 to different texts on repeat runs', () => {
  const modelltests = ALL_EXERCISES.filter(
    (e): e is ModelltestExercise => e.category === 'modelltest'
  );
  const rng = makeSeededRng(555);

  for (const mt of modelltests.slice(0, 5)) {
    const rotated = pickDynamicModelltestParts(mt, ALL_EXERCISES, {
      rotateTexts: true,
      previousIds: {
        lesen1Id: mt.lesen1Id,
        lesen2Id: mt.lesen2Id,
        lesen3Id: mt.lesen3Id,
        sb1Id: mt.sb1Id,
        sb2Id: mt.sb2Id,
      },
      rng,
    });

    assert.ok(rotated.lesen1 && rotated.lesen1.id !== mt.lesen1Id);
    assert.ok(rotated.lesen2 && rotated.lesen2.id !== mt.lesen2Id);
    assert.ok(rotated.lesen3 && rotated.lesen3.id !== mt.lesen3Id);
    assert.ok(rotated.sb1 && rotated.sb1.id !== mt.sb1Id);
    assert.ok(rotated.sb2 && rotated.sb2.id !== mt.sb2Id);
  }
});
