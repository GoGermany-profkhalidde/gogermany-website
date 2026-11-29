import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import type { UserProfile } from '../types/account';
import {
  canAccessCareerStudio,
  DEFAULT_CAREER_STUDIO_ACCESS_SETTINGS,
  generateRandomCareerStudioUnlockCode,
  hashCareerStudioUnlockCode,
  normalizeCareerStudioUnlockCode,
  sanitizeCareerStudioAccessSettings,
  verifyCareerStudioUnlockCode,
  type CareerStudioAccessSettings,
} from './careerStudioAccessLogic';

function makeUser(overrides: Partial<UserProfile> = {}): UserProfile {
  return {
    id: 'user-1',
    fullName: 'Sara Benali',
    email: 'sara@example.com',
    role: 'student',
    firebaseRole: 'teilnehmer',
    targetLevel: 'B2',
    preferredProvider: 'telc',
    status: 'active',
    allowCareerStudio: false,
    createdAt: '2026-01-01T00:00:00.000Z',
    updatedAt: '2026-01-01T00:00:00.000Z',
    ...overrides,
  };
}

describe('careerStudioAccessLogic', () => {
  it('blocks guests and unapproved learners by default (fail-closed)', () => {
    const guestDecision = canAccessCareerStudio({
      user: null,
      settings: DEFAULT_CAREER_STUDIO_ACCESS_SETTINGS,
      storedUnlock: null,
    });
    assert.equal(guestDecision.allowed, false);
    assert.equal(guestDecision.reason, 'locked');

    const studentDecision = canAccessCareerStudio({
      user: makeUser({ allowCareerStudio: false, status: 'active' }),
      settings: DEFAULT_CAREER_STUDIO_ACCESS_SETTINGS,
      storedUnlock: null,
    });
    assert.equal(studentDecision.allowed, false);
    assert.equal(studentDecision.reason, 'locked');
  });

  it('always grants immediate access to Prof. Khalid (Admin / Dozent)', () => {
    const adminDecision = canAccessCareerStudio({
      user: makeUser({ role: 'admin', firebaseRole: 'dozent', allowCareerStudio: false }),
      settings: DEFAULT_CAREER_STUDIO_ACCESS_SETTINGS,
      storedUnlock: null,
    });
    assert.equal(adminDecision.allowed, true);
    assert.equal(adminDecision.reason, 'admin');
  });

  it('grants access to all visitors when global switch publicEnabled is true', () => {
    const settings: CareerStudioAccessSettings = {
      ...DEFAULT_CAREER_STUDIO_ACCESS_SETTINGS,
      publicEnabled: true,
    };
    const decision = canAccessCareerStudio({
      user: null,
      settings,
      storedUnlock: null,
    });
    assert.equal(decision.allowed, true);
    assert.equal(decision.reason, 'global-enabled');
  });

  it('grants access only to active students with allowCareerStudio === true', () => {
    const activeApproved = canAccessCareerStudio({
      user: makeUser({ status: 'active', allowCareerStudio: true }),
      settings: DEFAULT_CAREER_STUDIO_ACCESS_SETTINGS,
      storedUnlock: null,
    });
    assert.equal(activeApproved.allowed, true);
    assert.equal(activeApproved.reason, 'user-approved');

    const pausedApproved = canAccessCareerStudio({
      user: makeUser({ status: 'paused', allowCareerStudio: true }),
      settings: DEFAULT_CAREER_STUDIO_ACCESS_SETTINGS,
      storedUnlock: null,
    });
    assert.equal(pausedApproved.allowed, false);
    assert.equal(pausedApproved.reason, 'locked');
  });

  it('verifies unlock codes case-insensitively and invalidates old tokens on codeVersion bump', async () => {
    const hash = await hashCareerStudioUnlockCode('gg-cv-2026');
    assert.equal(hash.length, 64);
    assert.equal(normalizeCareerStudioUnlockCode('  gg-cv-2026  '), 'GG-CV-2026');

    const settingsV1: CareerStudioAccessSettings = {
      publicEnabled: false,
      hasUnlockCode: true,
      unlockCodeHash: hash,
      codeVersion: 1,
    };

    const badResult = await verifyCareerStudioUnlockCode('WRONG-CODE', settingsV1);
    assert.equal(badResult.ok, false);

    const goodResult = await verifyCareerStudioUnlockCode('  gg-cv-2026 ', settingsV1);
    assert.equal(goodResult.ok, true);
    assert.ok(goodResult.unlockToken);

    const unlockedDecision = canAccessCareerStudio({
      user: null,
      settings: settingsV1,
      storedUnlock: goodResult.unlockToken,
    });
    assert.equal(unlockedDecision.allowed, true);
    assert.equal(unlockedDecision.reason, 'code-unlocked');

    // Changing code version immediately revokes older stored tokens
    const newHash = await hashCareerStudioUnlockCode('GG-CV-NEW99');
    const settingsV2: CareerStudioAccessSettings = {
      publicEnabled: false,
      hasUnlockCode: true,
      unlockCodeHash: newHash,
      codeVersion: 2,
    };
    const revokedDecision = canAccessCareerStudio({
      user: null,
      settings: settingsV2,
      storedUnlock: goodResult.unlockToken,
    });
    assert.equal(revokedDecision.allowed, false);
    assert.equal(revokedDecision.reason, 'locked');
  });

  it('sanitizes malformed settings fail-closed and generates formatted random codes', () => {
    const sanitized = sanitizeCareerStudioAccessSettings({
      publicEnabled: 'true',
      hasUnlockCode: true,
      unlockCodeHash: 'not-a-valid-hash',
      codeVersion: -5,
    });
    assert.equal(sanitized.publicEnabled, false);
    assert.equal(sanitized.hasUnlockCode, false);
    assert.equal(sanitized.unlockCodeHash, '');
    assert.equal(sanitized.codeVersion, 0);

    const randomCode = generateRandomCareerStudioUnlockCode();
    assert.match(randomCode, /^GG-CV-[A-Z2-9]{6}$/);
  });
});
