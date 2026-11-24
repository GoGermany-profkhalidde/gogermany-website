import test from 'node:test';
import assert from 'node:assert/strict';
import {
  canAccessExamCenter,
  canAccessLearningCenter,
  canAccessLevel,
} from './examLogic';
import { toStudentSummary, toUserProfile } from './firebaseAuthHelpers';
import {
  ALL_GRAMMAR_TOPICS,
  ALL_IDIOM_ENTRIES,
  ALL_PREPOSITION_ENTRIES,
  ALL_QUIZ_BANK_QUESTIONS,
  ALL_REDEMITTEL_ENTRIES,
  ALL_SKILL_LESSONS,
  ALL_VERB_ENTRIES,
  ALL_VOCAB_ENTRIES,
  LEARNING_CENTER_LEVELS,
} from './learningCenterQuiz';
import {
  DIALOGUE_ROLEPLAY_ITEMS,
  ERROR_CORRECTION_EXERCISES,
  SPECIALIZED_MODULE_ENTRIES,
} from '../data/learningCenter/specializedModulesData';
import { searchLearningCenterGlobally } from './learningCenterSearch';

test('canAccessLearningCenter enforces strict admin confirmation', () => {
  // Unauthenticated guests are strictly blocked
  assert.equal(canAccessLearningCenter(false), false);
  assert.equal(canAccessLearningCenter(false, 'student', { status: 'active', allowLearningCenter: true }), false);

  // Non-active students are strictly blocked even if flag were true
  for (const status of ['pending', 'paused', 'rejected', 'deleted'] as const) {
    assert.equal(canAccessLearningCenter(true, 'student', { status }), false);
    assert.equal(
      canAccessLearningCenter(true, 'student', { status, allowLearningCenter: true }),
      false
    );
  }

  // Active student with explicit false is blocked
  assert.equal(
    canAccessLearningCenter(true, 'student', { status: 'active', allowLearningCenter: false }),
    false
  );

  // Active student with explicit true is unlocked
  assert.equal(
    canAccessLearningCenter(true, 'student', { status: 'active', allowLearningCenter: true }),
    true
  );

  // Legacy active student (approved before explicit center toggle) remains unlocked
  assert.equal(canAccessLearningCenter(true, 'student', { status: 'active' }), true);

  // Admin always has access
  assert.equal(canAccessLearningCenter(true, 'admin', { status: 'active', allowLearningCenter: false }), true);
});

test('canAccessExamCenter enforces strict admin confirmation', () => {
  // Unauthenticated guests are strictly blocked
  assert.equal(canAccessExamCenter(false), false);
  assert.equal(canAccessExamCenter(false, 'student', { status: 'active', allowExamCenter: true }), false);

  // Non-active students are strictly blocked
  for (const status of ['pending', 'paused', 'rejected', 'deleted'] as const) {
    assert.equal(canAccessExamCenter(true, 'student', { status }), false);
    assert.equal(
      canAccessExamCenter(true, 'student', { status, allowExamCenter: true }),
      false
    );
  }

  // Active student with explicit false vs true
  assert.equal(
    canAccessExamCenter(true, 'student', { status: 'active', allowExamCenter: false }),
    false
  );
  assert.equal(
    canAccessExamCenter(true, 'student', { status: 'active', allowExamCenter: true }),
    true
  );

  // Legacy active student remains unlocked
  assert.equal(canAccessExamCenter(true, 'student', { status: 'active' }), true);

  // Admin always has access
  assert.equal(canAccessExamCenter(true, 'admin', { status: 'active', allowExamCenter: false }), true);
});

test('canAccessLevel blocks unauthenticated guests across all A1-C2 levels', () => {
  for (const level of LEARNING_CENTER_LEVELS) {
    assert.equal(canAccessLevel(level, false), false);
    assert.equal(canAccessLevel(level, true, 'student', { status: 'pending' }), false);
    assert.equal(canAccessLevel(level, true, 'admin'), true);
  }
  assert.equal(
    canAccessLevel('B1', true, 'student', { status: 'active', allowedLevels: ['A1', 'B1'] }),
    true
  );
  assert.equal(
    canAccessLevel('B2', true, 'student', { status: 'active', allowedLevels: ['A1', 'B1'] }),
    false
  );
});

test('toUserProfile and toStudentSummary preserve allowLearningCenter and allowExamCenter flags', () => {
  const pendingDoc = {
    uid: 'u-pending-1',
    name: 'Amine Test',
    email: 'amine@example.com',
    photoURL: '',
    role: 'teilnehmer' as const,
    status: 'pending' as const,
    allowedLevels: [],
    allowLearningCenter: false,
    allowExamCenter: false,
  };
  const pendingProfile = toUserProfile(pendingDoc);
  assert.equal(pendingProfile.allowLearningCenter, false);
  assert.equal(pendingProfile.allowExamCenter, false);

  const summary = toStudentSummary(pendingDoc);
  assert.equal(summary.allowLearningCenter, false);
  assert.equal(summary.allowExamCenter, false);

  const approvedDoc = {
    ...pendingDoc,
    status: 'active' as const,
    allowLearningCenter: true,
    allowExamCenter: false,
  };
  const approvedProfile = toUserProfile(approvedDoc);
  assert.equal(approvedProfile.allowLearningCenter, true);
  assert.equal(approvedProfile.allowExamCenter, false);
  assert.equal(
    canAccessLearningCenter(true, approvedProfile.role, {
      status: approvedProfile.status,
      allowLearningCenter: approvedProfile.allowLearningCenter,
    }),
    true
  );
  assert.equal(
    canAccessExamCenter(true, approvedProfile.role, {
      status: approvedProfile.status,
      allowExamCenter: approvedProfile.allowExamCenter,
    }),
    false
  );
});

function assertUniqueIds(label: string, items: { id: string }[]) {
  const seen = new Set<string>();
  const duplicates: string[] = [];
  for (const item of items) {
    if (seen.has(item.id)) {
      duplicates.push(item.id);
    }
    seen.add(item.id);
  }
  assert.deepEqual(duplicates, [], `${label} contains duplicate IDs: ${duplicates.join(', ')}`);
}

test('Enriched Deutsch-Lernzentrum datasets have unique IDs and rich multi-level coverage', () => {
  assertUniqueIds('ALL_GRAMMAR_TOPICS', ALL_GRAMMAR_TOPICS);
  assertUniqueIds('ALL_VOCAB_ENTRIES', ALL_VOCAB_ENTRIES);
  assertUniqueIds('ALL_VERB_ENTRIES', ALL_VERB_ENTRIES);
  assertUniqueIds('ALL_PREPOSITION_ENTRIES', ALL_PREPOSITION_ENTRIES);
  assertUniqueIds('ALL_REDEMITTEL_ENTRIES', ALL_REDEMITTEL_ENTRIES);
  assertUniqueIds('ALL_IDIOM_ENTRIES', ALL_IDIOM_ENTRIES);
  assertUniqueIds('ALL_SKILL_LESSONS', ALL_SKILL_LESSONS);
  assertUniqueIds('SPECIALIZED_MODULE_ENTRIES', SPECIALIZED_MODULE_ENTRIES);
  assertUniqueIds('DIALOGUE_ROLEPLAY_ITEMS', DIALOGUE_ROLEPLAY_ITEMS);
  assertUniqueIds('ERROR_CORRECTION_EXERCISES', ERROR_CORRECTION_EXERCISES);
  assertUniqueIds('ALL_QUIZ_BANK_QUESTIONS', ALL_QUIZ_BANK_QUESTIONS);

  // Confirm rich expansion items are wired in
  assert.ok(ALL_GRAMMAR_TOPICS.length >= 30, `Expected >= 30 grammar topics, got ${ALL_GRAMMAR_TOPICS.length}`);
  assert.ok(ALL_VOCAB_ENTRIES.length >= 120, `Expected >= 120 vocab entries, got ${ALL_VOCAB_ENTRIES.length}`);
  assert.ok(ALL_VERB_ENTRIES.length >= 25, `Expected >= 25 verb entries, got ${ALL_VERB_ENTRIES.length}`);
  assert.ok(ALL_PREPOSITION_ENTRIES.length >= 16, `Expected >= 16 prepositions, got ${ALL_PREPOSITION_ENTRIES.length}`);
  assert.ok(ALL_REDEMITTEL_ENTRIES.length >= 30, `Expected >= 30 Redemittel, got ${ALL_REDEMITTEL_ENTRIES.length}`);
  assert.ok(ALL_IDIOM_ENTRIES.length >= 20, `Expected >= 20 idioms, got ${ALL_IDIOM_ENTRIES.length}`);
  assert.ok(ALL_SKILL_LESSONS.length >= 25, `Expected >= 25 skill lessons, got ${ALL_SKILL_LESSONS.length}`);
  assert.ok(SPECIALIZED_MODULE_ENTRIES.length >= 23, `Expected >= 23 specialized modules, got ${SPECIALIZED_MODULE_ENTRIES.length}`);
  assert.ok(DIALOGUE_ROLEPLAY_ITEMS.length >= 10, `Expected >= 10 roleplay dialogues, got ${DIALOGUE_ROLEPLAY_ITEMS.length}`);
  assert.ok(ERROR_CORRECTION_EXERCISES.length >= 16, `Expected >= 16 error corrections, got ${ERROR_CORRECTION_EXERCISES.length}`);
  assert.ok(ALL_QUIZ_BANK_QUESTIONS.length >= 40, `Expected >= 40 curated quiz items, got ${ALL_QUIZ_BANK_QUESTIONS.length}`);

  // Confirm all 6 CEFR levels A1-C2 have grammar & vocabulary coverage
  for (const level of LEARNING_CENTER_LEVELS) {
    assert.ok(
      ALL_GRAMMAR_TOPICS.some((g) => g.level === level),
      `Missing grammar topics for ${level}`
    );
    assert.ok(
      ALL_VOCAB_ENTRIES.some((v) => v.level === level),
      `Missing vocab entries for ${level}`
    );
  }
});

test('Global Learning Center search indexes the newly enriched topics across DE, AR, and Darija', () => {
  const modalPartikeln = searchLearningCenterGlobally('Modalpartikeln');
  assert.ok(modalPartikeln.length > 0, 'Expected search hit for Modalpartikeln');

  const fiktionsbescheinigung = searchLearningCenterGlobally('Fiktionsbescheinigung');
  assert.ok(fiktionsbescheinigung.length > 0, 'Expected search hit for Fiktionsbescheinigung');

  const finalsatz = searchLearningCenterGlobally('um ... zu');
  assert.ok(finalsatz.length > 0, 'Expected search hit for Finalsätze (um ... zu)');

  const arabicQuery = searchLearningCenterGlobally('النفي');
  assert.ok(arabicQuery.length > 0, 'Expected Arabic search hit in enriched content');
});
