import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildAssistantStudentSummary,
  computePrepDashboardAnalytics,
  evaluateProviderSimulation,
} from './prepAnalytics';
import { ALL_EXERCISES } from '../data/exercises';
import { getVocabByLevelAndTopic } from '../data/vocabData';
import type { ExerciseProgress, WritingAiEvaluation } from '../types/exam';

test('computePrepDashboardAnalytics enables Sprachbausteine for telc and disables it for Goethe', () => {
  const baseInput = {
    level: 'B1' as const,
    allExercises: ALL_EXERCISES,
    progressMap: {} as Record<string, ExerciseProgress>,
    vocabMastery: {},
    writingEvaluations: [],
    speakingEvaluations: [],
    simulationHistory: [],
    assignments: [],
  };

  const goethe = computePrepDashboardAnalytics({ ...baseInput, provider: 'goethe' });
  const telc = computePrepDashboardAnalytics({ ...baseInput, provider: 'telc' });
  const oesdB1 = computePrepDashboardAnalytics({ ...baseInput, provider: 'oesd' });
  const oesdB2 = computePrepDashboardAnalytics({ ...baseInput, level: 'B2', provider: 'oesd' });

  const goetheSb = goethe.skills.find((s) => s.skill === 'sprachbausteine');
  const telcSb = telc.skills.find((s) => s.skill === 'sprachbausteine');
  const oesdB1Sb = oesdB1.skills.find((s) => s.skill === 'sprachbausteine');
  const oesdB2Sb = oesdB2.skills.find((s) => s.skill === 'sprachbausteine');

  assert.equal(goetheSb?.availableForProvider, false);
  assert.equal(telcSb?.availableForProvider, true);
  assert.equal(oesdB1Sb?.availableForProvider, false);
  assert.equal(oesdB2Sb?.availableForProvider, true);
});

test('computePrepDashboardAnalytics folds vocab mastery and AI writing evaluations into strengths/weaknesses', () => {
  const b1Words = getVocabByLevelAndTopic('B1');
  assert.ok(b1Words.length >= 20, 'Expected B1 vocabulary corpus');
  const b1Lesen = ALL_EXERCISES.find((e) => e.level === 'B1' && e.category.startsWith('lesen-'));
  const b1Gram = ALL_EXERCISES.find((e) => e.level === 'B1' && e.category === 'grammatik');
  assert.ok(b1Lesen && b1Gram, 'Expected B1 reading and grammar exercises');

  const writingEval: WritingAiEvaluation = {
    id: 'wev_1',
    taskId: 'w-b1-1',
    level: 'B1',
    provider: 'telc',
    submittedAt: new Date().toISOString(),
    wordCount: 110,
    estimatedPercentage: 80,
    estimatedPassed: true,
    formatBandLabel: 'telc B1 – Gut',
    disclaimerDe: 'Übungseinschätzung – kein offizielles Prüfungsergebnis.',
    disclaimerAr: 'تقييم تدريبي وليس نتيجة امتحان رسمية.',
    criteria: [],
    errors: [],
    improvementTipsDe: [],
    improvementTipsAr: [],
    correctedVersion: 'Sehr geehrte Damen und Herren...',
    betterModelSolution: 'Sehr geehrte Damen und Herren...',
    summaryDe: 'Gut strukturiert.',
    summaryAr: 'منظم بشكل جيد.',
  };

  const analytics = computePrepDashboardAnalytics({
    level: 'B1',
    provider: 'telc',
    allExercises: ALL_EXERCISES,
    progressMap: {
      [b1Lesen.id]: {
        exerciseId: b1Lesen.id,
        completed: true,
        score: 20,
        maxScore: 25,
        lastUpdated: new Date().toISOString(),
      },
      [b1Gram.id]: {
        exerciseId: b1Gram.id,
        completed: true,
        score: 4,
        maxScore: 10,
        lastUpdated: new Date().toISOString(),
      },
    },
    vocabMastery: {
      [b1Words[0].id]: {
        wordId: b1Words[0].id,
        status: 'mastered',
        reviewCount: 2,
        lastReviewedAt: new Date().toISOString(),
      },
    },
    writingEvaluations: [writingEval],
    speakingEvaluations: [],
    simulationHistory: [],
    assignments: [
      {
        id: 'asg_1',
        title: 'Lesen üben',
        level: 'B1',
        provider: 'telc',
        module: 'lesen',
        instructions: 'Bitte bis Freitag lösen.',
        status: 'open',
        assignedAt: new Date().toISOString(),
      },
    ],
  });

  const schreiben = analytics.skills.find((s) => s.skill === 'schreiben');
  assert.equal(schreiben?.averageScore, 80);
  assert.ok(analytics.strengths.some((s) => s.skill === 'schreiben'));
  assert.ok(analytics.weaknesses.some((s) => s.skill === 'grammatik'));
  assert.ok(analytics.recommendations.length > 0);

  const summary = buildAssistantStudentSummary(analytics);
  assert.match(summary, /Zielniveau: B1/);
  assert.match(summary, /TELC/);
  assert.match(summary, /Stärken:/);
});

test('evaluateProviderSimulation enforces Goethe modular 60% per module rule', () => {
  const passAll = evaluateProviderSimulation({
    provider: 'goethe',
    level: 'B1',
    modules: [
      { moduleId: 'lesen', label: 'Lesen', score: 21, maxScore: 30, percentage: 70, passed: true },
      { moduleId: 'hoeren', label: 'Hören', score: 18, maxScore: 30, percentage: 60, passed: true },
    ],
  });
  assert.equal(passAll.passed, true);
  assert.equal(passAll.totalPercentage, 65);

  const failOne = evaluateProviderSimulation({
    provider: 'goethe',
    level: 'B2',
    modules: [
      { moduleId: 'lesen', label: 'Lesen', score: 27, maxScore: 30, percentage: 90, passed: true },
      { moduleId: 'hoeren', label: 'Hören', score: 15, maxScore: 30, percentage: 50, passed: false },
    ],
  });
  assert.equal(failOne.passed, false);
});

test('evaluateProviderSimulation enforces telc and ÖSD B2 separate Schriftlich & Mündlich 60% rule', () => {
  const telcPass = evaluateProviderSimulation({
    provider: 'telc',
    level: 'B2',
    modules: [
      { moduleId: 'lesen', label: 'Lesen', score: 24, maxScore: 30, percentage: 80, passed: true },
      { moduleId: 'sprachbausteine', label: 'Sprachbausteine', score: 10, maxScore: 20, percentage: 50, passed: false },
      { moduleId: 'sprechen', label: 'Sprechen', score: 21, maxScore: 30, percentage: 70, passed: true },
    ],
  });
  assert.equal(telcPass.passed, true);

  const telcOralFail = evaluateProviderSimulation({
    provider: 'telc',
    level: 'B1',
    modules: [
      { moduleId: 'lesen', label: 'Lesen', score: 27, maxScore: 30, percentage: 90, passed: true },
      { moduleId: 'sprechen', label: 'Sprechen', score: 15, maxScore: 30, percentage: 50, passed: false },
    ],
  });
  assert.equal(telcOralFail.passed, false);

  const oesdB1Fail = evaluateProviderSimulation({
    provider: 'oesd',
    level: 'B1',
    modules: [
      { moduleId: 'lesen', label: 'Lesen', score: 27, maxScore: 30, percentage: 90, passed: true },
      { moduleId: 'hoeren', label: 'Hören', score: 15, maxScore: 30, percentage: 50, passed: false },
    ],
  });
  assert.equal(oesdB1Fail.passed, false);
});
