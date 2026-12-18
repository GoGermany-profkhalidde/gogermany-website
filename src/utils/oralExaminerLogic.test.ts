import assert from 'node:assert/strict';
import test from 'node:test';
import {
  getScenariosForLevelAndPart,
  ORAL_EXAM_PARTS,
} from '../data/oralExaminerScenarios.ts';
import {
  analyzeTranscriptFluency,
  computeMaxScoreForSelection,
  consumeOralExamRound,
  formatCountdownSeconds,
  getExamPartSequence,
  getNextExamPart,
  getOralExamQuotaStatus,
  MAX_DAILY_ORAL_EXAM_ROUNDS,
  normalizeOralExamEvaluation,
  shouldSuggestPartTransition,
  type MinimalStorageLike,
} from './oralExaminerLogic.ts';
import { ServerOralExamQuotaTracker } from '../../server/oralExaminerAi.ts';

function createMemoryStorage(): MinimalStorageLike {
  const map = new Map<string, string>();
  return {
    getItem(key: string) {
      return map.has(key) ? map.get(key)! : null;
    },
    setItem(key: string, value: string) {
      map.set(key, value);
    },
  };
}

test('official telc B1 and B2 parts have exact durations and scenario pools', () => {
  assert.equal(ORAL_EXAM_PARTS.B1[1].durationMinutes, 3);
  assert.equal(ORAL_EXAM_PARTS.B1[2].durationMinutes, 6);
  assert.equal(ORAL_EXAM_PARTS.B1[3].durationMinutes, 6);

  assert.equal(ORAL_EXAM_PARTS.B2[1].durationMinutes, 5);
  assert.equal(ORAL_EXAM_PARTS.B2[2].durationMinutes, 5);
  assert.equal(ORAL_EXAM_PARTS.B2[3].durationMinutes, 5);

  for (const level of ['B1', 'B2'] as const) {
    for (const part of [1, 2, 3] as const) {
      const scenarios = getScenariosForLevelAndPart(level, part);
      assert.ok(
        scenarios.length >= 2,
        `Expected at least 2 scenarios for ${level} Teil ${part}`
      );
      for (const s of scenarios) {
        assert.ok(
          s.examinerOpeningDe.includes('Sie') || s.examinerOpeningDe.includes('Ihnen'),
          `Examiner opening must stay in formal Sie-Form: ${s.id}`
        );
        assert.ok(s.guidingPointsDe.length >= 3, `Guiding points missing for ${s.id}`);
        assert.ok(s.hintAr.trim().length > 5, `Arabic orientation hint missing for ${s.id}`);
      }
    }
  }

  // B2 Teil 2 scenarios include Pro & Contra arguments
  const b2Debates = getScenariosForLevelAndPart('B2', 2);
  for (const debate of b2Debates) {
    assert.ok(Array.isArray(debate.proPointsDe) && debate.proPointsDe.length >= 2);
    assert.ok(Array.isArray(debate.contraPointsDe) && debate.contraPointsDe.length >= 2);
  }
});

test('exam sequence progresses cleanly for full exam and single part modes', () => {
  const fullSeq = getExamPartSequence('full', 1);
  assert.deepEqual(fullSeq, [1, 2, 3]);
  assert.equal(getNextExamPart(fullSeq, 1), 2);
  assert.equal(getNextExamPart(fullSeq, 2), 3);
  assert.equal(getNextExamPart(fullSeq, 3), null);

  const singleSeq = getExamPartSequence('single', 2);
  assert.deepEqual(singleSeq, [2]);
  assert.equal(getNextExamPart(singleSeq, 2), null);

  assert.equal(shouldSuggestPartTransition('B1', 1, 2), false);
  assert.equal(shouldSuggestPartTransition('B1', 1, 3), true);
  assert.equal(shouldSuggestPartTransition('B2', 2, 4), true);
  assert.equal(formatCountdownSeconds(305), '05:05');
});

test('daily 5-round quota enforces limit per user and resets next day', () => {
  const storage = createMemoryStorage();
  const day1 = new Date('2026-05-10T10:00:00');
  const day2 = new Date('2026-05-11T08:00:00');

  assert.equal(MAX_DAILY_ORAL_EXAM_ROUNDS, 5);
  assert.equal(getOralExamQuotaStatus('student-a@example.com', day1, storage).remainingToday, 5);

  for (let i = 1; i <= 5; i += 1) {
    const res = consumeOralExamRound('student-a@example.com', day1, storage);
    assert.equal(res.allowed, true);
    assert.equal(res.status.usedToday, i);
    assert.equal(res.status.remainingToday, 5 - i);
  }

  // 6th round on same day must be blocked with DE & AR messages
  const blocked = consumeOralExamRound('student-a@example.com', day1, storage);
  assert.equal(blocked.allowed, false);
  assert.equal(blocked.status.limitReached, true);
  assert.ok(blocked.status.limitMessageDe.includes('5'));
  assert.ok(blocked.status.limitMessageAr.includes('5'));

  // Different user on same day still has full 5 rounds
  assert.equal(getOralExamQuotaStatus('student-b@example.com', day1, storage).remainingToday, 5);

  // Next calendar day resets quota for student A
  assert.equal(getOralExamQuotaStatus('student-a@example.com', day2, storage).remainingToday, 5);
});

test('server-side ServerOralExamQuotaTracker enforces 5 rounds per user/day', () => {
  const tracker = new ServerOralExamQuotaTracker();
  const day1 = new Date('2026-06-01T12:00:00');

  for (let i = 1; i <= 5; i += 1) {
    const res = tracker.consumeRound('uid-khalid-1', day1);
    assert.equal(res.allowed, true);
    assert.equal(res.status.usedToday, i);
  }

  const sixth = tracker.consumeRound('uid-khalid-1', day1);
  assert.equal(sixth.allowed, false);
  assert.equal(sixth.status.limitReached, true);
  assert.equal(tracker.getStatus('uid-other-2', day1).remainingToday, 5);
});

test('analyzeTranscriptFluency and normalizeOralExamEvaluation produce valid 4-criteria bilingual scorecard', () => {
  const stats = analyzeTranscriptFluency([
    {
      role: 'examiner',
      text: 'Guten Tag! Wie stehen Sie zum Homeoffice?',
    },
    {
      role: 'candidate',
      text: 'Meiner Meinung nach ist Homeoffice sehr praktisch, weil man keine Zeit beim Pendeln verliert. Allerdings vermisse ich manchmal den direkten Kontakt mit den Kollegen.',
      inputSource: 'voice',
    },
    {
      role: 'candidate',
      text: 'Deshalb finde ich ein Hybridmodell sinnvoll, obwohl nicht alle Berufe das ermöglichen.',
      inputSource: 'text',
    },
  ]);

  assert.equal(stats.candidateTurns, 2);
  assert.equal(stats.voiceTurns, 1);
  assert.ok(stats.totalWords >= 30);
  assert.ok(stats.connectorsUsed.includes('weil'));
  assert.ok(stats.connectorsUsed.includes('allerdings'));
  assert.ok(stats.connectorsUsed.includes('deshalb'));

  const maxFullB2 = computeMaxScoreForSelection('B2', [1, 2, 3]);
  assert.equal(maxFullB2, 75);

  const normalized = normalizeOralExamEvaluation(
    {
      cefrEstimate: 'B2 (sicher)',
      criteria: {
        ausdrucksfaehigkeit: { percent: 84, commentDe: 'Differenzierte B2-Redemittel.' },
        aufgabenbewaeltigung: { percent: 80, commentDe: 'Alle Diskussionspunkte gut abgedeckt.' },
        formaleRichtigkeit: { percent: 72, commentDe: 'Meist korrekte Nebensätze.' },
        ausspracheFluessigkeit: { percent: 78, commentDe: 'Flüssiger Vortrag.' },
      },
      corrections: [
        {
          original: 'Ich denke dass Homeoffice ist gut.',
          improved: 'Ich bin der Ansicht, dass Homeoffice viele Vorteile bietet.',
          explanationDe: 'Im dass-Nebensatz steht das konjugierte Verb am Ende.',
        },
      ],
      strengthsDe: ['Klare Struktur und passende Konnektoren.'],
      nextStepsDe: ['Noch stärker auf Gegenargumente eingehen.'],
      summaryDe: 'Sehr solide B2-Leistung mit klarer Argumentation.',
      summaryAr: 'أداء ممتاز على مستوى B2 مع استخدام جيد لأدوات الربط.',
    },
    'B2',
    'full',
    [1, 2, 3],
    stats
  );

  assert.equal(normalized.maxScore, 75);
  assert.equal(normalized.criteria.length, 4);
  assert.equal(
    normalized.criteria.reduce((sum, c) => sum + c.maxScore, 0),
    75
  );
  assert.equal(normalized.passedEstimate, true);
  assert.equal(normalized.corrections.length, 1);
  assert.ok(normalized.summaryAr.includes('B2'));
});

test('catalog bridge exposes all 62 B1 T2, 55 B1 T3, and 54 B2 MASTERCLASS T2 & T3 topics with real prompts & DE/AR aids', async () => {
  const {
    filterOralExamScenarios,
    findPairedB2Teil3ScenarioId,
    getCatalogScenariosForLevelAndPart,
    ORAL_EXAMINER_CATALOG_COUNTS,
    pickRandomOralScenario,
  } = await import('../data/oralExaminerCatalogBridge.ts');

  const b1t2 = getCatalogScenariosForLevelAndPart('B1', 2);
  const b1t3 = getCatalogScenariosForLevelAndPart('B1', 3);
  const b2t2 = getCatalogScenariosForLevelAndPart('B2', 2);
  const b2t3 = getCatalogScenariosForLevelAndPart('B2', 3);

  assert.equal(ORAL_EXAMINER_CATALOG_COUNTS.b1Teil2, 62);
  assert.equal(ORAL_EXAMINER_CATALOG_COUNTS.b1Teil3, 55);
  assert.equal(ORAL_EXAMINER_CATALOG_COUNTS.b2Teil2, 54);
  assert.equal(ORAL_EXAMINER_CATALOG_COUNTS.b2Teil3, 54);
  assert.equal(b1t2.length, 62);
  assert.equal(b1t3.length, 55);
  assert.equal(b2t2.length, 54);
  assert.equal(b2t3.length, 54);

  // Verify every single B1 Teil 2 topic (62)
  for (const sc of b1t2) {
    assert.ok(sc.personAStatementDe && sc.personAStatementDe.length > 20, `personA missing: ${sc.id}`);
    assert.ok(sc.personBStatementDe && sc.personBStatementDe.length > 20, `personB missing: ${sc.id}`);
    assert.ok(sc.examinerOpeningDe.includes('Sie') || sc.examinerOpeningDe.includes('Ihnen'));
    assert.ok(sc.modelAnswers && sc.modelAnswers.length >= 2);
    assert.ok(sc.redemittelGroups && sc.redemittelGroups.length >= 3);
    assert.ok(sc.examinerCounterArgumentsDe && sc.examinerCounterArgumentsDe.length >= 2);
    for (const grp of sc.redemittelGroups!) {
      assert.ok(grp.items.every((it) => it.de.trim().length > 0 && it.ar.trim().length > 0));
    }
  }

  // Verify every single B1 Teil 3 task (55)
  for (const sc of b1t3) {
    assert.ok(sc.impulseTextDe.length > 30, `aufgabeDe missing: ${sc.id}`);
    assert.ok(sc.guidingPointsDe.length >= 3, `planungspunkte missing: ${sc.id}`);
    assert.ok(sc.examinerOpeningDe.includes('Sie') || sc.examinerOpeningDe.includes('Ihnen'));
    assert.ok(sc.examinerCounterArgumentsDe && sc.examinerCounterArgumentsDe.length >= 2);
    assert.ok(sc.redemittelGroups && sc.redemittelGroups.length === 4);
  }

  // Verify every single B2 MASTERCLASS Teil 2 & Teil 3 topic (01–54)
  for (const sc of b2t2) {
    assert.ok(sc.articleParagraphsDe && sc.articleParagraphsDe.length >= 1, `article missing: ${sc.id}`);
    assert.ok(sc.proPointsDe && sc.proPointsDe.length >= 2, `pro missing: ${sc.id}`);
    assert.ok(sc.contraPointsDe && sc.contraPointsDe.length >= 2, `contra missing: ${sc.id}`);
    assert.ok(sc.examinerCounterArgumentsDe && sc.examinerCounterArgumentsDe.length >= 3);
    assert.ok(sc.examinerOpeningDe.includes('Sie') || sc.examinerOpeningDe.includes('Ihnen'));
    assert.ok(sc.modelAnswers && sc.modelAnswers.length >= 2);
  }

  for (const sc of b2t3) {
    assert.ok(sc.impulseTextDe.length > 25, `teil3 prompt missing: ${sc.id}`);
    assert.ok(sc.examinerOpeningDe.includes('Sie') || sc.examinerOpeningDe.includes('Ihnen'));
    assert.ok(sc.modelAnswers && sc.modelAnswers.length >= 2);
    assert.ok(sc.redemittelGroups && sc.redemittelGroups.length >= 2);
  }

  // Search filter tests (number, code, German title, Arabic text)
  const b1Smartphone = filterOralExamScenarios(b1t2, 'Smartphone');
  assert.ok(b1Smartphone.length >= 2);
  assert.equal(filterOralExamScenarios(b1t2, 'B1-S2-01').length, 1);
  assert.equal(filterOralExamScenarios(b1t3, 'B1-S3-01').length, 1);
  assert.equal(filterOralExamScenarios(b2t2, '01').some((s) => s.topicNumber === 1), true);
  assert.equal(filterOralExamScenarios(b2t2, '54').some((s) => s.topicNumber === 54), true);
  assert.equal(filterOralExamScenarios(b2t2, 'Rauchen').length >= 1, true);
  assert.equal(filterOralExamScenarios(b2t2, 'التدخين').length >= 1, true);
  assert.equal(filterOralExamScenarios(b2t2, 'xyz-unauffindbar-999').length, 0);

  // Random picker picks another topic cleanly
  const randomPicked = pickRandomOralScenario(b1t2, b1t2[0].id, () => 0.42);
  assert.ok(randomPicked && randomPicked.id !== b1t2[0].id);

  // Paired B2 Teil 3 lookup matches the same topic number 01–54
  const pairedT3Id = findPairedB2Teil3ScenarioId(b2t2[1].id);
  assert.equal(pairedT3Id, b2t3[1].id);
});
