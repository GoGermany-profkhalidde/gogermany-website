import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  BUILT_IN_TELC_EXAMS,
  TELC_B1_MODEL_TEST_1,
  TELC_B1_MODEL_TEST_2,
  TELC_B2_GOGERMANY_1,
  TELC_B2_GOGERMANY_2,
  TELC_B2_GOGERMANY_3,
  TELC_B2_MODEL_TEST_1,
  TELC_B2_MODEL_TEST_2,
  TELC_B2_MODEL_TEST_3,
  TELC_B2_MODEL_TEST_4,
} from '../data/telcSimulator';
import { TELC_LISTENING_TASKS } from '../data/telcSimulator/telcListeningData';
import {
  TELC_SPEAKING_PART1_CARDS,
  TELC_SPEAKING_PART2_TOPICS,
  TELC_SPEAKING_PART3_TASKS,
  TELC_SPEAKING_REDEMITTEL,
} from '../data/telcSimulator/telcSpeakingData';
import {
  countGermanWords,
  createEmptyTelcAnswers,
  evaluateTelcExam,
  evaluateTelcListening,
  evaluateTelcPart,
  formatCountdownMMSS,
  formatPointsDE,
  getTelcScoringRules,
  insertTextAtCursor,
  validateTelcSimExamJson,
} from './telcSimulatorEngine';

describe('telcSimulatorEngine – Official B1 & B2 Scoring Rules', () => {
  it('computes exact telc B2 max points (25 + 25 + 25 + 15 + 15 = 105, pass = 63)', () => {
    const b2 = getTelcScoringRules('B2');
    assert.equal(b2.parts.lv1.maxPoints, 25);
    assert.equal(b2.parts.lv2.maxPoints, 25);
    assert.equal(b2.parts.lv3.itemCount, 10);
    assert.equal(b2.parts.lv3.pointsPerItem, 2.5);
    assert.equal(b2.parts.lv3.maxPoints, 25);
    assert.equal(b2.parts.sb1.maxPoints, 15);
    assert.equal(b2.parts.sb2.maxPoints, 15);
    assert.equal(b2.totalMaxPoints, 105);
    assert.equal(b2.passPoints, 63);
  });

  it('computes exact telc B1 max points (25 + 25 + 30 + 15 + 15 = 110, pass = 66)', () => {
    const b1 = getTelcScoringRules('B1');
    assert.equal(b1.parts.lv1.maxPoints, 25);
    assert.equal(b1.parts.lv2.maxPoints, 25);
    assert.equal(b1.parts.lv3.itemCount, 12);
    assert.equal(b1.parts.lv3.pointsPerItem, 2.5);
    assert.equal(b1.parts.lv3.maxPoints, 30);
    assert.equal(b1.parts.sb1.maxPoints, 15);
    assert.equal(b1.parts.sb2.maxPoints, 15);
    assert.equal(b1.totalMaxPoints, 110);
    assert.equal(b1.passPoints, 66);
  });
});

describe('telcSimulatorEngine – All 9 Built-In Exams & Verbatim Answer Keys', () => {
  it('ships all 9 built-in model tests (3 GoGermany B2 + 4 B2 + 2 B1) without deleting any previous test', () => {
    assert.equal(BUILT_IN_TELC_EXAMS.length, 9);
    assert.deepEqual(
      BUILT_IN_TELC_EXAMS.map((e) => e.id),
      [
        'telc-b2-gogermany-01',
        'telc-b2-gogermany-02',
        'telc-b2-gogermany-03',
        'telc-b2-modelltest-1',
        'telc-b2-modelltest-2',
        'telc-b2-modelltest-3',
        'telc-b2-modelltest-4',
        'telc-b1-modelltest-1',
        'telc-b1-modelltest-2',
      ]
    );
  });

  it('matches all exact user-provided answer keys on telc Deutsch B2 – Modelltest 1 (105/105)', () => {
    const answers = createEmptyTelcAnswers();
    ['F', 'C', 'I', 'G', 'H'].forEach((val, i) => {
      answers.lv1[i + 1] = val;
    });
    (['b', 'c', 'a', 'b', 'b'] as const).forEach((val, i) => {
      answers.lv2[i + 6] = val;
    });
    assert.equal(TELC_B2_MODEL_TEST_1.lv3.ads.length, 12);
    ['C', 'F', 'A', 'H', 'X', 'D', 'J', 'B', 'K', 'E'].forEach((val, i) => {
      answers.lv3[i + 11] = val;
    });
    (['a', 'b', 'b', 'a', 'a', 'b', 'b', 'b', 'c', 'a'] as const).forEach((val, i) => {
      answers.sb1[i + 1] = val;
    });
    ['h', 'b', 'g', 'n', 'j', 'o', 'e', 'm', 'a', 'i'].forEach((val, i) => {
      answers.sb2[i + 1] = val;
    });

    const result = evaluateTelcExam(TELC_B2_MODEL_TEST_1, answers, 'exam');
    assert.equal(result.totalEarnedPoints, 105);
    assert.equal(result.totalMaxPoints, 105);
    assert.equal(result.percentage, 100);
    assert.equal(result.passed, true);
  });

  it('matches all exact verbatim keys and updated heading E on telc Deutsch B2 – Modelltest 3 (105/105)', () => {
    const headingE = TELC_B2_MODEL_TEST_3.lv1.headings.find((h) => h.letter === 'E');
    assert.equal(
      headingE?.text,
      'Stadtbewohner setzen im Alltag zunehmend auf Alternativen zum eigenen Auto'
    );

    const answers = createEmptyTelcAnswers();
    // LV1: 1:B, 2:D, 3:F, 4:G, 5:E
    ['B', 'D', 'F', 'G', 'E'].forEach((val, i) => {
      answers.lv1[i + 1] = val;
    });
    // LV2: 6:b, 7:b, 8:a, 9:b, 10:a
    (['b', 'b', 'a', 'b', 'a'] as const).forEach((val, i) => {
      answers.lv2[i + 6] = val;
    });
    // LV3: 11:X, 12:D, 13:G, 14:B, 15:I, 16:E, 17:A, 18:K, 19:H, 20:F (12 Info-Texte A–L)
    assert.equal(TELC_B2_MODEL_TEST_3.lv3.ads.length, 12);
    ['X', 'D', 'G', 'B', 'I', 'E', 'A', 'K', 'H', 'F'].forEach((val, i) => {
      answers.lv3[i + 11] = val;
    });
    // SB1: 21:a, 22:b, 23:b, 24:a, 25:a, 26:c, 27:b, 28:a, 29:b, 30:a
    (['a', 'b', 'b', 'a', 'a', 'c', 'b', 'a', 'b', 'a'] as const).forEach((val, i) => {
      answers.sb1[i + 1] = val;
    });
    // SB2: 31:c, 32:b, 33:i, 34:o, 35:m, 36:n, 37:j, 38:g, 39:k, 40:e
    ['c', 'b', 'i', 'o', 'm', 'n', 'j', 'g', 'k', 'e'].forEach((val, i) => {
      answers.sb2[i + 1] = val;
    });

    const result = evaluateTelcExam(TELC_B2_MODEL_TEST_3, answers, 'exam');
    assert.equal(result.totalEarnedPoints, 105);
    assert.equal(result.totalMaxPoints, 105);
    assert.equal(result.percentage, 100);
    assert.equal(result.passed, true);
  });

  it('awards 100% on every built-in exam (105/105 B2, 110/110 B1) including newly installed GoGermany B2 tests', () => {
    for (const exam of [
      TELC_B2_GOGERMANY_1,
      TELC_B2_GOGERMANY_2,
      TELC_B2_GOGERMANY_3,
      TELC_B2_MODEL_TEST_2,
      TELC_B2_MODEL_TEST_4,
      TELC_B1_MODEL_TEST_1,
      TELC_B1_MODEL_TEST_2,
    ]) {
      const answers = createEmptyTelcAnswers();
      exam.lv1.texts.forEach((t) => (answers.lv1[t.id] = t.correctHeading));
      exam.lv2.questions.forEach((q) => (answers.lv2[q.id] = q.correctOption));
      exam.lv3.situations.forEach((s) => (answers.lv3[s.id] = s.correctAd));
      exam.sb1.gaps.forEach((g) => (answers.sb1[g.id] = g.correctOption));
      exam.sb2.gaps.forEach((g) => (answers.sb2[g.id] = g.correctLetter));

      // Verify all 10 SB1 and SB2 placeholders exist in textTemplate
      for (let i = 1; i <= 10; i++) {
        assert.ok(
          exam.sb1.textTemplate.includes(`{{${i}}}`),
          `${exam.id} sb1 missing placeholder {{${i}}}`
        );
        assert.ok(
          exam.sb2.textTemplate.includes(`{{${i}}}`),
          `${exam.id} sb2 missing placeholder {{${i}}}`
        );
      }

      const result = evaluateTelcExam(exam, answers, 'practice');
      const expectedMax = exam.level === 'B1' ? 110 : 105;
      assert.equal(result.totalEarnedPoints, expectedMax);
      assert.equal(result.totalMaxPoints, expectedMax);
      assert.equal(result.passed, true);
    }

    const lv3B1 = evaluateTelcPart(TELC_B1_MODEL_TEST_2, 'lv3', {
      ...createEmptyTelcAnswers(),
      lv3: Object.fromEntries(TELC_B1_MODEL_TEST_2.lv3.situations.map((s) => [s.id, s.correctAd])),
    });
    assert.equal(lv3B1.totalItems, 12);
    assert.equal(lv3B1.earnedPoints, 30);
    assert.ok(lv3B1.items.some((i) => i.correctAnswer === 'X' && i.isCorrect));
  });

  it('enforces exact 60% pass boundary on B2 (64 passes, 62.5 fails) with clean decimal precision', () => {
    const failAnswers = createEmptyTelcAnswers();
    TELC_B2_MODEL_TEST_1.lv1.texts.forEach((t) => (failAnswers.lv1[t.id] = t.correctHeading));
    TELC_B2_MODEL_TEST_1.lv2.questions.forEach((q) => (failAnswers.lv2[q.id] = q.correctOption));
    TELC_B2_MODEL_TEST_1.lv3.situations.slice(0, 5).forEach((s) => (failAnswers.lv3[s.id] = s.correctAd));
    const failEval = evaluateTelcExam(TELC_B2_MODEL_TEST_1, failAnswers, 'exam');
    assert.equal(failEval.totalEarnedPoints, 62.5);
    assert.equal(failEval.passed, false);

    const passAnswers = structuredClone(failAnswers);
    const firstGap = TELC_B2_MODEL_TEST_1.sb1.gaps[0];
    passAnswers.sb1[firstGap.id] = firstGap.correctOption;
    const passEval = evaluateTelcExam(TELC_B2_MODEL_TEST_1, passAnswers, 'exam');
    assert.equal(passEval.totalEarnedPoints, 64);
    assert.equal(passEval.passed, true);
  });
});

describe('telcSimulatorEngine – JSON Validation & Musterlösungen Integrity', () => {
  it('validates all 6 built-in model tests, explanations, and 150+ word SA Musterlösungen', () => {
    for (const exam of BUILT_IN_TELC_EXAMS) {
      const check = validateTelcSimExamJson(exam);
      assert.equal(check.valid, true, `Validation failed for ${exam.id}: ${check.errors.join('; ')}`);
      exam.lv1.texts.forEach((t) => assert.ok(t.explanation.trim().length > 10));
      exam.lv2.questions.forEach((q) => assert.ok(q.explanation.trim().length > 10));
      exam.lv3.situations.forEach((s) => assert.ok(s.explanation.trim().length > 10));
      exam.sb1.gaps.forEach((g) => assert.ok(g.explanation.trim().length > 10));
      exam.sb2.gaps.forEach((g) => assert.ok(g.explanation.trim().length > 10));
      exam.sa.topics.forEach((topic) => {
        assert.ok(
          countGermanWords(topic.sampleSolution) >= 150,
          `${exam.id} topic ${topic.id} sampleSolution should be >= 150 words`
        );
      });
    }
  });

  it('rejects malformed or incomplete JSON payloads with clear German errors', () => {
    const res = validateTelcSimExamJson({ title: 'X', level: 'B2' });
    assert.equal(res.valid, false);
    assert.ok(res.errors.length >= 4);
  });
});

describe('telcSimulatorEngine – Hörverstehen & Mündliche Prüfung', () => {
  it('ships 10 complete Hörverstehen tasks across Teil 1, 2 & 3 and evaluates scores accurately', () => {
    assert.equal(TELC_LISTENING_TASKS.length, 10);
    assert.ok(TELC_LISTENING_TASKS.some((t) => t.part === 1));
    assert.ok(TELC_LISTENING_TASKS.some((t) => t.part === 2));
    assert.ok(TELC_LISTENING_TASKS.some((t) => t.part === 3));

    const allCorrect = Object.fromEntries(
      TELC_LISTENING_TASKS.map((t) => [t.id, t.correctKey])
    );
    const fullResult = evaluateTelcListening(TELC_LISTENING_TASKS, allCorrect);
    assert.equal(fullResult.correctCount, 10);
    assert.equal(fullResult.earnedPoints, 50);
    assert.equal(fullResult.percentage, 100);
    assert.equal(fullResult.passed, true);

    const exact60 = Object.fromEntries(
      TELC_LISTENING_TASKS.slice(0, 6).map((t) => [t.id, t.correctKey])
    );
    const borderPass = evaluateTelcListening(TELC_LISTENING_TASKS, exact60);
    assert.equal(borderPass.earnedPoints, 30);
    assert.equal(borderPass.percentage, 60);
    assert.equal(borderPass.passed, true);

    const below60 = Object.fromEntries(
      TELC_LISTENING_TASKS.slice(0, 5).map((t) => [t.id, t.correctKey])
    );
    const borderFail = evaluateTelcListening(TELC_LISTENING_TASKS, below60);
    assert.equal(borderFail.percentage, 50);
    assert.equal(borderFail.passed, false);
  });

  it('ships complete Mündliche Prüfung datasets (8 Teil 1 cards, 6 Teil 2 prompts + Redemittel, 6 Teil 3 tasks)', () => {
    assert.equal(TELC_SPEAKING_PART1_CARDS.length, 8);
    for (const card of TELC_SPEAKING_PART1_CARDS) {
      assert.ok(card.bulletPoints.length >= 4);
      const wc = countGermanWords(card.samplePresentation);
      assert.ok(
        wc >= 200 && wc <= 275,
        `Speaking card "${card.title}" sample presentation word count (${wc}) should be ~220–250 words`
      );
    }

    assert.equal(TELC_SPEAKING_PART2_TOPICS.length, 6);
    assert.equal(TELC_SPEAKING_REDEMITTEL.length, 4);
    for (const topic of TELC_SPEAKING_PART2_TOPICS) {
      assert.ok(topic.proArguments.length >= 3);
      assert.ok(topic.contraArguments.length >= 3);
    }

    assert.equal(TELC_SPEAKING_PART3_TASKS.length, 6);
    for (const task of TELC_SPEAKING_PART3_TASKS) {
      assert.ok(task.guideQuestions.length >= 4);
      assert.ok(task.sampleDialogue.length >= 6);
    }
  });
});

describe('telcSimulatorEngine – Writing & Formatting Utilities', () => {
  it('counts German words accurately and inserts umlauts at cursor position', () => {
    assert.equal(countGermanWords(''), 0);
    assert.equal(countGermanWords('Sehr geehrte Damen und Herren,\nich möchte mich beschweren.'), 9);

    const inserted = insertTextAtCursor('Grosse Strasse', 2, 5, 'öß');
    assert.equal(inserted.nextText, 'Größe Strasse');
    assert.equal(inserted.nextCursor, 4);
  });

  it('formats countdown mm:ss and German decimal points cleanly', () => {
    assert.equal(formatCountdownMMSS(5400), '90:00');
    assert.equal(formatCountdownMMSS(1800), '30:00');
    assert.equal(formatCountdownMMSS(65), '01:05');
    assert.equal(formatCountdownMMSS(-5), '00:00');
    assert.equal(formatPointsDE(12.5), '12,5');
    assert.equal(formatPointsDE(25), '25');
  });
});
