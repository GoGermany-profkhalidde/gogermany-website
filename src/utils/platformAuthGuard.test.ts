import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import type { UserProfile } from '../types/account';
import {
  AUTH_REQUIRED_PROMPT_DE,
  buildLockedAreaPrompt,
  canAccessCareerAusbildungPillar,
  canAccessCompleteModelExam,
  canAccessPreviewableItem,
  hasFullApprovedPlatformAccess,
  resolvePlatformAccessState,
} from './platformAuthGuard';

function makeUser(overrides: Partial<UserProfile>): UserProfile {
  return {
    id: 'uid_test_1',
    fullName: 'Test Student',
    email: 'student@example.com',
    role: 'student',
    firebaseRole: 'teilnehmer',
    status: 'pending',
    targetLevel: 'B2',
    preferredProvider: 'telc',
    uiLanguage: 'de',
    createdAt: '2026-01-01T00:00:00.000Z',
    updatedAt: '2026-01-01T00:00:00.000Z',
    ...overrides,
  };
}

describe('platformAuthGuard', () => {
  it('grants unrestricted access to Prof. Khalid (admin)', () => {
    const admin = makeUser({
      id: 'admin_1',
      fullName: 'Prof. Khalid',
      email: 'prof.khalid.de@gmail.com',
      role: 'admin',
      firebaseRole: 'dozent',
      status: 'active',
    });

    assert.equal(resolvePlatformAccessState(admin), 'admin');
    assert.equal(hasFullApprovedPlatformAccess(admin), true);
    assert.equal(canAccessCareerAusbildungPillar(admin), true);
    assert.equal(canAccessCompleteModelExam(admin), true);
    assert.equal(canAccessPreviewableItem(admin, 0), true);
    assert.equal(canAccessPreviewableItem(admin, 5), true);
  });

  it('grants full access to Firestore-approved active students', () => {
    const activeStudent = makeUser({ status: 'active' });

    assert.equal(resolvePlatformAccessState(activeStudent), 'approved');
    assert.equal(hasFullApprovedPlatformAccess(activeStudent), true);
    assert.equal(canAccessCareerAusbildungPillar(activeStudent), true);
    assert.equal(canAccessCompleteModelExam(activeStudent), true);
    assert.equal(canAccessPreviewableItem(activeStudent, 0), true);
    assert.equal(canAccessPreviewableItem(activeStudent, 1), true);
    assert.equal(canAccessPreviewableItem(activeStudent, 14), true);
  });

  it('restricts guests to Übung Nr. 1 preview only and strictly locks Career Studio & full exams', () => {
    assert.equal(resolvePlatformAccessState(null), 'guest');
    assert.equal(hasFullApprovedPlatformAccess(null), false);
    assert.equal(canAccessCareerAusbildungPillar(null), false);
    assert.equal(canAccessCompleteModelExam(null), false);
    assert.equal(canAccessPreviewableItem(null, 0), true);
    assert.equal(canAccessPreviewableItem(null, 1), false);
    assert.equal(canAccessPreviewableItem(null, 2), false);
  });

  it('restricts pending students until approved by Prof. Khalid', () => {
    const pendingStudent = makeUser({ status: 'pending' });

    assert.equal(resolvePlatformAccessState(pendingStudent), 'pending');
    assert.equal(hasFullApprovedPlatformAccess(pendingStudent), false);
    assert.equal(canAccessCareerAusbildungPillar(pendingStudent), false);
    assert.equal(canAccessCompleteModelExam(pendingStudent), false);
    assert.equal(canAccessPreviewableItem(pendingStudent, 0), true);
    assert.equal(canAccessPreviewableItem(pendingStudent, 1), false);
  });

  it('strictly blocks paused, rejected, and deleted accounts from all locked content', () => {
    for (const status of ['paused', 'rejected', 'deleted'] as const) {
      const blocked = makeUser({ status });
      assert.equal(resolvePlatformAccessState(blocked), 'blocked');
      assert.equal(hasFullApprovedPlatformAccess(blocked), false);
      assert.equal(canAccessCareerAusbildungPillar(blocked), false);
      assert.equal(canAccessCompleteModelExam(blocked), false);
      assert.equal(canAccessPreviewableItem(blocked, 0), false);
      assert.equal(canAccessPreviewableItem(blocked, 1), false);
    }
  });

  it('formats the exact required login prompt for locked sections', () => {
    assert.equal(
      buildLockedAreaPrompt(),
      AUTH_REQUIRED_PROMPT_DE
    );
    assert.equal(
      buildLockedAreaPrompt('Ausbildung & Bewerbungs-Studio'),
      `${AUTH_REQUIRED_PROMPT_DE} (Ausbildung & Bewerbungs-Studio)`
    );
  });
});
