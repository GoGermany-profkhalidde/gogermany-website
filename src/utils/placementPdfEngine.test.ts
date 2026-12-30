import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  COMPACT_A1_B2_QUESTIONS,
  COMPACT_OPTIONAL_C1_QUESTIONS,
  SCHNEIDER_150_QUESTIONS,
  SICHER_75_QUESTIONS,
} from '../data/placementPdf';
import type { PlacementPdfAnswerMap } from '../types/placementPdf';
import {
  buildPlacementPdfVoiceWhatsAppHref,
  buildPlacementPdfWhatsAppHref,
  computePlacementPdfProgress,
  evaluatePlacementPdfTest,
  getQuestionsForPlacementMode,
} from './placementPdfEngine';

describe('placementPdf question banks integrity', () => {
  it('contains exact question counts across all banks', () => {
    assert.equal(SCHNEIDER_150_QUESTIONS.length, 150);
    assert.equal(SICHER_75_QUESTIONS.length, 75);
    assert.equal(COMPACT_A1_B2_QUESTIONS.length, 40);
    assert.equal(COMPACT_OPTIONAL_C1_QUESTIONS.length, 10);
  });

  it('has valid 4 options, valid correctIndex, non-empty DE+AR explanations, and unique IDs', () => {
    const allSets = [
      SCHNEIDER_150_QUESTIONS,
      SICHER_75_QUESTIONS,
      COMPACT_A1_B2_QUESTIONS,
      COMPACT_OPTIONAL_C1_QUESTIONS,
    ];

    for (const list of allSets) {
      const seenIds = new Set<string>();
      for (const q of list) {
        assert.equal(seenIds.has(q.id), false, `Duplicate ID: ${q.id}`);
        seenIds.add(q.id);
        assert.equal(q.options.length, 4, `Question ${q.id} must have 4 options`);
        assert.ok(
          q.correctIndex >= 0 && q.correctIndex <= 3,
          `Invalid correctIndex on ${q.id}`
        );
        assert.ok(q.promptDe.trim().length > 3, `Empty promptDe on ${q.id}`);
        assert.ok(
          q.explanationDe.trim().length > 3,
          `Empty explanationDe on ${q.id}`
        );
        assert.ok(
          q.explanationAr.trim().length > 3,
          `Empty explanationAr on ${q.id}`
        );
        assert.equal(
          q.explanationDe.includes('gogermany.eu'),
          false,
          `Legacy domain in ${q.id}`
        );
      }
    }
  });

  it('verifies Schneider 1–150 numbering and CEFR distribution', () => {
    SCHNEIDER_150_QUESTIONS.forEach((q, idx) => {
      assert.equal(q.sourceNumber, idx + 1);
    });
    const counts = new Map<string, number>();
    for (const q of SCHNEIDER_150_QUESTIONS) {
      counts.set(q.cefr, (counts.get(q.cefr) ?? 0) + 1);
    }
    assert.equal(counts.get('A1'), 30);
    assert.equal(counts.get('A2'), 30);
    assert.equal(counts.get('B1'), 30);
    assert.equal(counts.get('B2'), 20);
    assert.equal(counts.get('C1'), 20);
    assert.equal(counts.get('C2'), 20);
  });

  it('verifies Sicher! 1–75 numbering and official 3x25 block distribution', () => {
    SICHER_75_QUESTIONS.forEach((q, idx) => {
      assert.equal(q.sourceNumber, idx + 1);
    });
    const counts = new Map<string, number>();
    for (const q of SICHER_75_QUESTIONS) {
      counts.set(q.subBand, (counts.get(q.subBand) ?? 0) + 1);
    }
    assert.equal(counts.get('B1+'), 25);
    assert.equal(counts.get('B2.1'), 25);
    assert.equal(counts.get('B2.2'), 25);
  });
});

describe('placementPdfEngine progress & grading', () => {
  it('returns 40 questions in Compact A1–B2 and 50 with optional C1 block', () => {
    assert.equal(getQuestionsForPlacementMode('compact-a1-b2', false).length, 40);
    assert.equal(getQuestionsForPlacementMode('compact-a1-b2', true).length, 50);
    assert.equal(getQuestionsForPlacementMode('full-schneider', false).length, 150);
    assert.equal(getQuestionsForPlacementMode('full-sicher', false).length, 75);
  });

  it('tracks answered and skipped progress accurately', () => {
    const questions = getQuestionsForPlacementMode('compact-a1-b2', false);
    const answers: PlacementPdfAnswerMap = {
      [questions[0].id]: questions[0].correctIndex,
      [questions[1].id]: 'skipped',
      [questions[2].id]: ((questions[2].correctIndex + 1) % 4) as 0 | 1 | 2 | 3,
    };
    const progress = computePlacementPdfProgress(questions, answers);
    assert.equal(progress.totalQuestions, 40);
    assert.equal(progress.answeredCount, 2);
    assert.equal(progress.skippedCount, 1);
    assert.equal(progress.completedCount, 3);
    assert.equal(progress.remainingCount, 37);
    assert.equal(progress.progressPercent, 8);
  });

  it('recommends B1 in Compact mode when A1 & A2 are >= 70% and B1 is < 70%', () => {
    const questions = getQuestionsForPlacementMode('compact-a1-b2', false);
    const answers: PlacementPdfAnswerMap = {};
    for (const q of questions) {
      if (q.cefr === 'A1' || q.cefr === 'A2') {
        answers[q.id] = q.correctIndex;
      } else if (q.cefr === 'B1') {
        answers[q.id] = 'skipped';
      } else {
        answers[q.id] = ((q.correctIndex + 1) % 4) as 0 | 1 | 2 | 3;
      }
    }

    const result = evaluatePlacementPdfTest('compact-a1-b2', questions, answers, false);
    assert.equal(result.recommendedLevel, 'B1');
    assert.equal(result.totalCorrect, 20);
    assert.equal(result.skippedCount, 10);
    assert.equal(result.totalWrong, 10);
    assert.equal(result.mistakes.length, 20);
    assert.equal(result.bandStats.length, 4);
    assert.ok(result.courseTipDe.includes('gogermany.club'));
    assert.equal(result.summaryDe.includes('gogermany.eu'), false);
  });

  it('recommends C2 in Compact mode with C1 block when all 50 questions are mastered', () => {
    const questions = getQuestionsForPlacementMode('compact-a1-b2', true);
    const answers: PlacementPdfAnswerMap = {};
    for (const q of questions) {
      answers[q.id] = q.correctIndex;
    }
    const result = evaluatePlacementPdfTest('compact-a1-b2', questions, answers, true);
    assert.equal(result.bandStats.length, 5);
    assert.equal(result.totalCorrect, 50);
    assert.equal(result.overallScorePercent, 100);
    assert.equal(result.recommendedLevel, 'C2');
    assert.equal(result.mistakes.length, 0);
  });

  it('enforces Hueber Sicher! 20/25 (80%) threshold per block accurately', () => {
    const questions = getQuestionsForPlacementMode('full-sicher', false);
    const answers: PlacementPdfAnswerMap = {};

    // Give 20/25 correct on B1+ (pass), 19/25 correct on B2.1 (fail -> B2.1 entry)
    let b1Count = 0;
    let b21Count = 0;
    for (const q of questions) {
      if (q.subBand === 'B1+') {
        answers[q.id] =
          b1Count < 20
            ? q.correctIndex
            : (((q.correctIndex + 1) % 4) as 0 | 1 | 2 | 3);
        b1Count += 1;
      } else if (q.subBand === 'B2.1') {
        answers[q.id] =
          b21Count < 19
            ? q.correctIndex
            : (((q.correctIndex + 1) % 4) as 0 | 1 | 2 | 3);
        b21Count += 1;
      } else {
        answers[q.id] = 'skipped';
      }
    }

    const result = evaluatePlacementPdfTest('full-sicher', questions, answers, false);
    assert.equal(result.bandStats[0].mastered, true);
    assert.equal(result.bandStats[1].mastered, false);
    assert.equal(result.recommendedLevel, 'B2');
    assert.equal(result.recommendedBandLabelDe, 'B2.1');

    // Now pass B2.1 with 20/25 and pass B2.2 with 20/25 -> C1.1
    const allPass: PlacementPdfAnswerMap = {};
    for (const q of questions) {
      allPass[q.id] = q.correctIndex;
    }
    const c1Result = evaluatePlacementPdfTest('full-sicher', questions, allPass, false);
    assert.equal(c1Result.recommendedLevel, 'C1');
    assert.equal(c1Result.recommendedBandLabelDe, 'C1.1');
  });

  it('uses gogermany.club in WhatsApp links and never gogermany.eu', () => {
    const questions = getQuestionsForPlacementMode('full-schneider', false);
    const result = evaluatePlacementPdfTest('full-schneider', questions, {}, false);
    const waHref = decodeURIComponent(buildPlacementPdfWhatsAppHref(result));
    const voiceHref = decodeURIComponent(buildPlacementPdfVoiceWhatsAppHref(result));
    assert.ok(waHref.includes('gogermany.club'));
    assert.ok(voiceHref.includes('gogermany.club'));
    assert.equal(waHref.includes('gogermany.eu'), false);
    assert.equal(voiceHref.includes('gogermany.eu'), false);
  });
});
