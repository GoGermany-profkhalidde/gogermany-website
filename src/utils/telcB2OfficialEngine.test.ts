import assert from 'node:assert/strict';
import test from 'node:test';
import {
  getTelcB2OfficialExamByNumber,
  TELC_B2_OFFICIAL_EXAMS,
} from '../data/telcB2OfficialCatalog';
import {
  calculateTelcB2OfficialResult,
  countTelcWords,
  determineTelcB2Grade,
  evaluateTelcB2WritingDraft,
  formatTelcPointsDe,
  TELC_B2_OFFICIAL_MAX,
} from './telcB2OfficialEngine';

test('TELC_B2_OFFICIAL_EXAMS contains all 6 complete exams with exact S10/S30 structure', () => {
  assert.equal(TELC_B2_OFFICIAL_EXAMS.length, 6);

  const expectedHeadingKeys = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j'];
  const expectedAdKeys = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l'];
  const expectedWordBoxKeys = [
    'a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l', 'm', 'n', 'o',
  ];

  TELC_B2_OFFICIAL_EXAMS.forEach((exam, idx) => {
    const expectedNum = (idx + 1) as 1 | 2 | 3 | 4 | 5 | 6;
    assert.equal(exam.examNumber, expectedNum);
    assert.equal(exam.label, `B2 Prüfung ${expectedNum}`);
    assert.equal(exam.isFreeForGuests, expectedNum === 1);
    assert.equal(getTelcB2OfficialExamByNumber(expectedNum).id, exam.id);

    // SUBTEST 1: LESEVERSTEHEN
    // Teil 1: 10 headings (a–j), 5 items (1–5), unique valid keys
    assert.deepEqual(
      exam.leseverstehen.teil1.headings.map((h) => h.key),
      expectedHeadingKeys,
      `${exam.label} LV Teil 1 headings`
    );
    assert.deepEqual(
      exam.leseverstehen.teil1.items.map((it) => it.number),
      [1, 2, 3, 4, 5]
    );
    const lv1Keys = new Set(exam.leseverstehen.teil1.items.map((it) => it.correctKey));
    assert.equal(lv1Keys.size, 5, `${exam.label} LV Teil 1 unique correctKeys`);
    for (const key of lv1Keys) {
      assert.ok(expectedHeadingKeys.includes(key));
    }

    // Teil 2: 2 articles, 5 questions (6–10)
    assert.equal(exam.leseverstehen.teil2.articles.length, 2);
    assert.deepEqual(
      exam.leseverstehen.teil2.questions.map((q) => q.number),
      [6, 7, 8, 9, 10]
    );
    for (const q of exam.leseverstehen.teil2.questions) {
      assert.deepEqual(
        q.options.map((o) => o.key),
        ['a', 'b', 'c']
      );
      assert.ok(['a', 'b', 'c'].includes(q.correctKey));
    }

    // Teil 3: 12 ads (a–l), 10 situations (11–20), 1–2 with 'x', rest unique valid ads
    assert.deepEqual(
      exam.leseverstehen.teil3.ads.map((ad) => ad.key),
      expectedAdKeys
    );
    assert.deepEqual(
      exam.leseverstehen.teil3.situations.map((s) => s.number),
      [11, 12, 13, 14, 15, 16, 17, 18, 19, 20]
    );
    const xCount = exam.leseverstehen.teil3.situations.filter(
      (s) => s.correctKey === 'x'
    ).length;
    assert.ok(
      xCount >= 1 && xCount <= 2,
      `${exam.label} LV Teil 3 should have 1–2 'x' solutions, got ${xCount}`
    );
    const nonXKeys = exam.leseverstehen.teil3.situations
      .map((s) => s.correctKey)
      .filter((k) => k !== 'x');
    assert.equal(
      new Set(nonXKeys).size,
      nonXKeys.length,
      `${exam.label} LV Teil 3 non-x ad keys must be unique`
    );
    for (const k of nonXKeys) {
      assert.ok(expectedAdKeys.includes(k));
    }

    // SUBTEST 2: SPRACHBAUSTEINE
    // Teil 1: gaps [21]..[30], 10 items
    assert.deepEqual(
      exam.sprachbausteine.teil1.items.map((it) => it.number),
      [21, 22, 23, 24, 25, 26, 27, 28, 29, 30]
    );
    for (let n = 21; n <= 30; n++) {
      assert.ok(
        exam.sprachbausteine.teil1.bodyWithGaps.includes(`[${n}]`),
        `${exam.label} SB Teil 1 missing [${n}]`
      );
    }

    // Teil 2: gaps [31]..[40], 15-word box (a–o), 10 unique valid keys
    assert.deepEqual(
      exam.sprachbausteine.teil2.wordBox.map((w) => w.key),
      expectedWordBoxKeys
    );
    assert.deepEqual(
      exam.sprachbausteine.teil2.items.map((it) => it.number),
      [31, 32, 33, 34, 35, 36, 37, 38, 39, 40]
    );
    for (let n = 31; n <= 40; n++) {
      assert.ok(
        exam.sprachbausteine.teil2.bodyWithGaps.includes(`[${n}]`),
        `${exam.label} SB Teil 2 missing [${n}]`
      );
    }
    const sb2Keys = new Set(exam.sprachbausteine.teil2.items.map((it) => it.correctKey));
    assert.equal(sb2Keys.size, 10, `${exam.label} SB Teil 2 unique keys`);
    for (const k of sb2Keys) {
      assert.ok(expectedWordBoxKeys.includes(k));
    }

    // SUBTEST 3: HÖRVERSTEHEN (41..60, '+' or '-')
    assert.deepEqual(
      exam.hoerverstehen.teil1.statements.map((s) => s.number),
      [41, 42, 43, 44, 45]
    );
    assert.deepEqual(
      exam.hoerverstehen.teil2.statements.map((s) => s.number),
      [46, 47, 48, 49, 50, 51, 52, 53, 54, 55]
    );
    assert.deepEqual(
      exam.hoerverstehen.teil3.statements.map((s) => s.number),
      [56, 57, 58, 59, 60]
    );
    assert.ok(exam.hoerverstehen.teil1.transcript.length >= 4);
    assert.ok(exam.hoerverstehen.teil2.transcript.length >= 6);
    assert.ok(exam.hoerverstehen.teil3.transcript.length >= 5);

    // SUBTEST 4: SCHREIBEN (Option A & B, 4 Leitpunkte, >= 150 words model solution)
    for (const opt of [exam.schreiben.optionA, exam.schreiben.optionB]) {
      assert.equal(opt.leitpunkte.length, 4);
      const wc = countTelcWords(opt.modelSolution);
      assert.ok(
        wc >= 150,
        `${exam.label} Schreiben Option ${opt.id} modelSolution has ${wc} words (min 150)`
      );
    }

    // SUBTEST 5: SPRECHEN (Warm-up + 7 topics + Teil 2 Diskussion + Teil 3 Planen)
    assert.ok(exam.sprechen.warmup.questions.length >= 2);
    assert.equal(exam.sprechen.teil1.topics.length, 7);
    assert.ok(exam.sprechen.teil2.proArguments.length >= 3);
    assert.ok(exam.sprechen.teil2.contraArguments.length >= 3);
    assert.ok(exam.sprechen.teil2.redemittel.length >= 4);
    assert.ok(exam.sprechen.teil3.planningPoints.length >= 4);
    assert.ok(exam.sprechen.teil3.sampleDialogue.length >= 3);
  });
});

test('calculateTelcB2OfficialResult computes exact official telc B2 points (225 + 75 = 300)', () => {
  const exam = getTelcB2OfficialExamByNumber(1);
  const allCorrect: Record<number, string> = {};

  exam.leseverstehen.teil1.items.forEach((it) => {
    allCorrect[it.number] = it.correctKey;
  });
  exam.leseverstehen.teil2.questions.forEach((q) => {
    allCorrect[q.number] = q.correctKey;
  });
  exam.leseverstehen.teil3.situations.forEach((s) => {
    allCorrect[s.number] = s.correctKey;
  });
  exam.sprachbausteine.teil1.items.forEach((it) => {
    allCorrect[it.number] = it.correctKey;
  });
  exam.sprachbausteine.teil2.items.forEach((it) => {
    allCorrect[it.number] = it.correctKey;
  });
  exam.hoerverstehen.teil1.statements.forEach((s) => {
    allCorrect[s.number] = s.correctKey;
  });
  exam.hoerverstehen.teil2.statements.forEach((s) => {
    allCorrect[s.number] = s.correctKey;
  });
  exam.hoerverstehen.teil3.statements.forEach((s) => {
    allCorrect[s.number] = s.correctKey;
  });

  const perfect = calculateTelcB2OfficialResult(exam, allCorrect, 45, {
    teil1Points: 25,
    teil2Points: 25,
    teil3Points: 25,
    totalPoints: 75,
  });

  assert.equal(perfect.leseverstehen.teil1, 25);
  assert.equal(perfect.leseverstehen.teil2, 25);
  assert.equal(perfect.leseverstehen.teil3, 25);
  assert.equal(perfect.leseverstehen.total, 75);
  assert.equal(perfect.sprachbausteine.teil1, 15);
  assert.equal(perfect.sprachbausteine.teil2, 15);
  assert.equal(perfect.sprachbausteine.total, 30);
  assert.equal(perfect.hoerverstehen.teil1, 25);
  assert.equal(perfect.hoerverstehen.teil2, 25);
  assert.equal(perfect.hoerverstehen.teil3, 25);
  assert.equal(perfect.hoerverstehen.total, 75);
  assert.equal(perfect.schreiben.total, 45);
  assert.equal(perfect.writtenTotal, TELC_B2_OFFICIAL_MAX.WRITTEN_TOTAL);
  assert.equal(perfect.oralTotal, TELC_B2_OFFICIAL_MAX.ORAL_TOTAL);
  assert.equal(perfect.grandTotal, TELC_B2_OFFICIAL_MAX.GRAND_TOTAL);
  assert.equal(perfect.writtenPassed, true);
  assert.equal(perfect.oralPassed, true);
  assert.equal(perfect.overallPassed, true);
  assert.equal(perfect.grade, 'Sehr gut');

  // Verify single-item weights: 1 LV3 = 2.5, 1 SB1 = 1.5, 1 HV2 = 2.5
  const partialAnswers: Record<number, string> = {
    11: exam.leseverstehen.teil3.situations[0].correctKey,
    21: exam.sprachbausteine.teil1.items[0].correctKey,
    46: exam.hoerverstehen.teil2.statements[0].correctKey,
  };
  const partial = calculateTelcB2OfficialResult(exam, partialAnswers, 0, {
    teil1Points: 0,
    teil2Points: 0,
    teil3Points: 0,
    totalPoints: 0,
  });
  assert.equal(partial.leseverstehen.teil3, 2.5);
  assert.equal(partial.sprachbausteine.teil1, 1.5);
  assert.equal(partial.hoerverstehen.teil2, 2.5);
  assert.equal(partial.writtenTotal, 6.5);
  assert.equal(formatTelcPointsDe(partial.writtenTotal), '6,5');
});

test('determineTelcB2Grade enforces official telc B2 grade bands and dual 60% pass rule', () => {
  assert.equal(determineTelcB2Grade(225, 75).grade, 'Sehr gut');
  assert.equal(determineTelcB2Grade(200, 70).grade, 'Sehr gut'); // 270
  assert.equal(determineTelcB2Grade(200, 69.5).grade, 'Gut'); // 269.5
  assert.equal(determineTelcB2Grade(180, 60).grade, 'Gut'); // 240
  assert.equal(determineTelcB2Grade(180, 59.5).grade, 'Befriedigend'); // 239.5
  assert.equal(determineTelcB2Grade(160, 50).grade, 'Befriedigend'); // 210
  assert.equal(determineTelcB2Grade(160, 49.5).grade, 'Ausreichend'); // 209.5
  assert.equal(determineTelcB2Grade(135, 45).grade, 'Ausreichend'); // 180 (exact pass)

  // Both sub-thresholds MUST be >= 60% independently!
  const failedOral = determineTelcB2Grade(200, 44.5);
  assert.equal(failedOral.writtenPassed, true);
  assert.equal(failedOral.oralPassed, false);
  assert.equal(failedOral.overallPassed, false);
  assert.equal(failedOral.grade, 'Nicht bestanden');

  const failedWritten = determineTelcB2Grade(134.5, 75);
  assert.equal(failedWritten.writtenPassed, false);
  assert.equal(failedWritten.oralPassed, true);
  assert.equal(failedWritten.overallPassed, false);
  assert.equal(failedWritten.grade, 'Nicht bestanden');
});

test('evaluateTelcB2WritingDraft rewards complete B2 formal letters and flags short drafts', () => {
  const exam = getTelcB2OfficialExamByNumber(1);
  const empty = evaluateTelcB2WritingDraft(exam.schreiben.optionA, '');
  assert.equal(empty.totalPoints, 0);

  const modelEval = evaluateTelcB2WritingDraft(
    exam.schreiben.optionA,
    exam.schreiben.optionA.modelSolution
  );
  assert.ok(modelEval.wordCount >= 150);
  assert.ok(
    modelEval.totalPoints >= 36,
    `Expected model solution to score >= 36/45, got ${modelEval.totalPoints}`
  );
});
