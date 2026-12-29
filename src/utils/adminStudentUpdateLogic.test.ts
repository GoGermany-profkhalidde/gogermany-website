import assert from 'node:assert/strict';
import test from 'node:test';
import type { StudentRecord } from '../types/account';
import {
  buildAdminStudentDiffPatch,
  buildDozentFirestoreUpdatePayload,
  formatAdminFirestoreError,
  isValidFirestoreUserId,
  normalizeStudentPinInput,
  stripUndefinedDeep,
  validateStudentPinDraft,
  type AdminStudentEditDraft,
} from './adminStudentUpdateLogic';

const BASE_STUDENT: StudentRecord = {
  id: 'student_uid_42',
  fullName: 'Amina Benali',
  email: 'amina@student.gogermany.club',
  loginIdentifier: 'Amina',
  studentPin: '123456',
  phone: '+212600112233',
  authMethod: 'password',
  photoURL: '',
  firebaseRole: 'teilnehmer',
  role: 'student',
  targetLevel: 'B1',
  preferredProvider: 'telc',
  uiLanguage: 'de',
  status: 'active',
  allowedLevels: ['A1', 'A2', 'B1'],
  allowLearningCenter: true,
  allowExamCenter: false,
  allowGrammarVocab: false,
  allowCareerStudio: false,
  vipStatus: 'none',
  isApproved: true,
  approvalNotificationUnread: false,
  notes: 'Sehr fleißig',
  createdAt: '2026-10-01T10:00:00.000Z',
  updatedAt: '2026-12-01T10:00:00.000Z',
  loginCount: 7,
  progressMap: {
    'ex-b1-1': {
      exerciseId: 'ex-b1-1',
      completed: true,
      score: 8,
      maxScore: 10,
      lastUpdated: '2026-12-01T09:00:00.000Z',
    },
  },
  writingDrafts: {},
  vocabMastery: {},
  writingEvaluations: [],
  speakingEvaluations: [],
  simulationHistory: [],
  assignments: [],
};

function makeDraftFromStudent(
  student: StudentRecord,
  overrides: Partial<AdminStudentEditDraft> = {}
): AdminStudentEditDraft {
  return {
    fullName: student.fullName,
    studentPin: student.studentPin ?? '',
    targetLevel: student.targetLevel,
    status: student.status,
    allowedLevels: [...(student.allowedLevels ?? [])],
    allowLearningCenter: Boolean(student.allowLearningCenter),
    allowExamCenter: Boolean(student.allowExamCenter),
    allowGrammarVocab: Boolean(student.allowGrammarVocab),
    allowCareerStudio: Boolean(student.allowCareerStudio),
    approvalNotificationUnread: Boolean(student.approvalNotificationUnread),
    notes: student.notes,
    progressMap: { ...student.progressMap },
    ...overrides,
  };
}

test('buildAdminStudentDiffPatch reports no changes when form matches current student', () => {
  const diff = buildAdminStudentDiffPatch(BASE_STUDENT, makeDraftFromStudent(BASE_STUDENT));
  assert.equal(diff.hasChanges, false);
  assert.deepEqual(diff.changedFields, []);
  assert.deepEqual(diff.patch, {});
  assert.equal(diff.validationError, undefined);
});

test('buildAdminStudentDiffPatch emits ONLY edited PIN, exam access, levels, or notification fields', () => {
  const diff = buildAdminStudentDiffPatch(
    BASE_STUDENT,
    makeDraftFromStudent(BASE_STUDENT, {
      studentPin: '654321',
      allowedLevels: ['A1', 'A2', 'B1', 'B2'],
      allowExamCenter: true,
      approvalNotificationUnread: true,
    })
  );

  assert.equal(diff.hasChanges, true);
  assert.deepEqual(diff.changedFields, [
    'studentPin',
    'allowedLevels',
    'allowExamCenter',
    'approvalNotificationUnread',
  ]);
  assert.deepEqual(diff.patch, {
    studentPin: '654321',
    allowedLevels: ['A1', 'A2', 'B1', 'B2'],
    allowExamCenter: true,
    approvalNotificationUnread: true,
  });
  assert.equal('progressMap' in diff.patch, false);
  assert.equal('notes' in diff.patch, false);
  assert.equal('status' in diff.patch, false);
  assert.equal('fullName' in diff.patch, false);
});

test('buildAdminStudentDiffPatch rejects invalid non-6-digit PIN without writing', () => {
  const diff = buildAdminStudentDiffPatch(
    BASE_STUDENT,
    makeDraftFromStudent(BASE_STUDENT, { studentPin: '1234' })
  );
  assert.equal(diff.hasChanges, false);
  assert.ok(diff.validationError?.includes('6 Ziffern'));
});

test('buildAdminStudentDiffPatch locks levels and centers when moving status to paused/rejected', () => {
  const diff = buildAdminStudentDiffPatch(
    BASE_STUDENT,
    makeDraftFromStudent(BASE_STUDENT, { status: 'paused' })
  );
  assert.equal(diff.hasChanges, true);
  assert.equal(diff.patch.status, 'paused');
  assert.equal(diff.patch.previousStatus, 'active');
  assert.deepEqual(diff.patch.allowedLevels, []);
  assert.equal(diff.patch.allowLearningCenter, false);
  assert.equal('progressMap' in diff.patch, false);
});

test('buildDozentFirestoreUpdatePayload strictly strips protected and unknown keys', () => {
  const TS = { __sentinel: 'SERVER_TIMESTAMP' };
  const maliciousInput = {
    studentPin: '998877',
    allowExamCenter: true,
    // Protected / shadow fields injected at runtime:
    uid: 'hacked_uid',
    id: 'hacked_id',
    email: 'evil@example.com',
    role: 'dozent',
    createdAt: '2020-01-01',
    photoURL: 'http://evil.invalid/x.png',
    isSuperAdmin: true,
  } as unknown as Parameters<typeof buildDozentFirestoreUpdatePayload>[0];

  const payload = buildDozentFirestoreUpdatePayload(maliciousInput, {
    resolvedPreviousStatus: 'active',
    timestampValue: TS,
  });

  assert.deepEqual(payload, {
    studentPin: '998877',
    allowExamCenter: true,
    updatedAt: TS,
  });
  assert.equal('uid' in payload, false);
  assert.equal('id' in payload, false);
  assert.equal('email' in payload, false);
  assert.equal('role' in payload, false);
  assert.equal('createdAt' in payload, false);
  assert.equal('photoURL' in payload, false);
  assert.equal('isSuperAdmin' in payload, false);
});

test('buildDozentFirestoreUpdatePayload sets approval notification & approvedAt only on pending -> active transition', () => {
  const TS = { __sentinel: 'SERVER_TIMESTAMP' };
  const pendingToActive = buildDozentFirestoreUpdatePayload(
    {
      status: 'active',
      allowedLevels: ['B1', 'B2'],
      allowExamCenter: true,
    },
    { resolvedPreviousStatus: 'pending', timestampValue: TS }
  );
  assert.equal(pendingToActive.status, 'active');
  assert.equal(pendingToActive.isApproved, true);
  assert.equal(pendingToActive.approvalNotificationUnread, true);
  assert.equal(pendingToActive.approvedAt, TS);

  const alreadyActiveEdit = buildDozentFirestoreUpdatePayload(
    {
      allowedLevels: ['B1', 'B2'],
    },
    { resolvedPreviousStatus: 'active', timestampValue: TS }
  );
  assert.equal('status' in alreadyActiveEdit, false);
  assert.equal('approvedAt' in alreadyActiveEdit, false);
  assert.equal('approvalNotificationUnread' in alreadyActiveEdit, false);
  assert.deepEqual(alreadyActiveEdit.allowedLevels, ['B1', 'B2']);
});

test('formatAdminFirestoreError converts raw JSON permission error into clear German text', () => {
  const rawJsonErr = new Error(
    JSON.stringify({
      error: 'Missing or insufficient permissions.',
      operationType: 'update',
      path: 'users/student_uid_42',
      authInfo: {
        userId: 'khalid_uid',
        email: 'prof.khalid.de@gmail.com',
        emailVerified: true,
      },
    })
  );

  const formatted = formatAdminFirestoreError(rawJsonErr);
  assert.ok(formatted.includes('Fehlende Firestore-Berechtigung'));
  assert.ok(formatted.includes('prof.khalid.de@gmail.com'));
  assert.equal(formatted.includes('{'), false);
  assert.equal(formatted.includes('operationType'), false);
  assert.equal(formatted.includes('Missing or insufficient permissions'), false);
});

test('formatAdminFirestoreError handles unverified email, wrong email, and network errors in German', () => {
  const unverifiedErr = new Error(
    JSON.stringify({
      error: 'Missing or insufficient permissions.',
      operationType: 'update',
      path: 'users/abc',
      authInfo: {
        userId: 'khalid_uid',
        email: 'prof.khalid.de@gmail.com',
        emailVerified: false,
      },
    })
  );
  assert.ok(formatAdminFirestoreError(unverifiedErr).includes('nicht verifiziert'));

  const wrongEmailErr = new Error(
    JSON.stringify({
      error: 'Missing or insufficient permissions.',
      operationType: 'update',
      path: 'users/abc',
      authInfo: {
        userId: 'other_uid',
        email: 'student@gmail.com',
        emailVerified: true,
      },
    })
  );
  assert.ok(formatAdminFirestoreError(wrongEmailErr).includes('student@gmail.com'));

  const offlineErr = new Error('Failed to get document because the client is offline.');
  assert.ok(formatAdminFirestoreError(offlineErr).includes('Internetverbindung'));
});

test('UID and PIN helpers validate strictly', () => {
  assert.equal(isValidFirestoreUserId('abc_123-XYZ'), true);
  assert.equal(isValidFirestoreUserId(''), false);
  assert.equal(isValidFirestoreUserId('users/abc'), false);
  assert.equal(normalizeStudentPinInput('12a3 45-678'), '123456');
  assert.equal(validateStudentPinDraft('482910').valid, true);
  assert.equal(validateStudentPinDraft('').valid, true);
  assert.equal(validateStudentPinDraft('12345').valid, false);
});

test('stripUndefinedDeep removes nested undefined & NaN while preserving Firestore FieldValue sentinels', () => {
  class MockFieldValue {
    readonly _methodName = 'serverTimestamp';
  }
  const sentinel = new MockFieldValue();
  const sampleDate = new Date('2026-12-15T10:00:00.000Z');

  const cleaned = stripUndefinedDeep({
    name: 'Amina',
    optional: undefined,
    brokenNumber: Number.NaN,
    updatedAt: sentinel,
    createdDate: sampleDate,
    assignments: [
      {
        id: 'asgn_1',
        title: 'Brief schreiben',
        dueDate: undefined,
        meta: { nestedUndef: undefined, kept: 5 },
      },
      undefined,
    ],
  });

  assert.equal('optional' in cleaned, false);
  assert.equal('brokenNumber' in cleaned, false);
  assert.equal(cleaned.updatedAt, sentinel);
  assert.equal(cleaned.createdDate, sampleDate);
  assert.equal(cleaned.assignments.length, 1);
  assert.equal('dueDate' in cleaned.assignments[0]!, false);
  assert.deepEqual(cleaned.assignments[0]!.meta, { kept: 5 });
});

test('buildDozentFirestoreUpdatePayload strips nested undefined inside assignments and formats invalid-argument errors cleanly', () => {
  const payload = buildDozentFirestoreUpdatePayload(
    {
      assignments: [
        {
          id: 'asgn_99',
          title: 'B2 Brief',
          level: 'B2',
          provider: 'telc',
          module: 'schreiben',
          instructions: 'Bitte 150 Wörter schreiben.',
          dueDate: undefined,
          status: 'open',
          assignedAt: '2026-12-15T10:00:00.000Z',
        },
      ],
    },
    { resolvedPreviousStatus: 'active', timestampValue: 'TS' }
  );

  const assignments = payload.assignments as Array<Record<string, unknown>>;
  assert.equal(assignments.length, 1);
  assert.equal('dueDate' in assignments[0], false);

  const invalidArgErr = new Error(
    'Function updateDoc() called with invalid data. Unsupported field value: undefined (found in field assignments)'
  );
  const formatted = formatAdminFirestoreError(invalidArgErr);
  assert.ok(formatted.includes('ungültige oder unvollständige Werte'));
  assert.equal(formatted.includes('Unsupported field value'), false);
});

