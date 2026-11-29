import test from 'node:test';
import assert from 'node:assert/strict';
import {
  canAccessGrammarVocab,
  DEFAULT_GRAMMAR_VOCAB_ACCESS_SETTINGS,
  generateRandomUnlockCode,
  hashUnlockCode,
  normalizeUnlockCode,
  sanitizeGrammarVocabAccessSettings,
  validateUnlockCodeInput,
  verifyUnlockCodeAgainstSettings,
} from './grammarVocabAccessLogic';

test('Grammatik & Wortschatz is locked by default for anonymous visitors, pending users, and active users without explicit approval', () => {
  assert.deepEqual(
    canAccessGrammarVocab({
      user: null,
      settings: DEFAULT_GRAMMAR_VOCAB_ACCESS_SETTINGS,
      storedUnlock: null,
    }),
    { allowed: false, reason: 'locked' }
  );

  assert.deepEqual(
    canAccessGrammarVocab({
      user: { role: 'student', status: 'pending', allowGrammarVocab: true },
      settings: DEFAULT_GRAMMAR_VOCAB_ACCESS_SETTINGS,
      storedUnlock: null,
    }),
    { allowed: false, reason: 'locked' }
  );

  assert.deepEqual(
    canAccessGrammarVocab({
      user: { role: 'student', status: 'active', allowGrammarVocab: false },
      settings: DEFAULT_GRAMMAR_VOCAB_ACCESS_SETTINGS,
      storedUnlock: null,
    }),
    { allowed: false, reason: 'locked' }
  );

  assert.deepEqual(
    canAccessGrammarVocab({
      user: { role: 'student', status: 'active' },
      settings: DEFAULT_GRAMMAR_VOCAB_ACCESS_SETTINGS,
      storedUnlock: null,
    }),
    { allowed: false, reason: 'locked' }
  );
});

test('Admin (Prof. Khalid) always has automatic access without code even when global switch is OFF', () => {
  assert.deepEqual(
    canAccessGrammarVocab({
      user: { role: 'admin', firebaseRole: 'dozent', status: 'active', allowGrammarVocab: false },
      settings: DEFAULT_GRAMMAR_VOCAB_ACCESS_SETTINGS,
      storedUnlock: null,
    }),
    { allowed: true, reason: 'admin' }
  );

  assert.deepEqual(
    canAccessGrammarVocab({
      user: { role: 'student', firebaseRole: 'dozent', status: 'active', allowGrammarVocab: false },
      settings: DEFAULT_GRAMMAR_VOCAB_ACCESS_SETTINGS,
      storedUnlock: null,
    }),
    { allowed: true, reason: 'admin' }
  );
});

test('Global switch publicEnabled=true unlocks for all visitors', () => {
  assert.deepEqual(
    canAccessGrammarVocab({
      user: null,
      settings: {
        ...DEFAULT_GRAMMAR_VOCAB_ACCESS_SETTINGS,
        publicEnabled: true,
      },
      storedUnlock: null,
    }),
    { allowed: true, reason: 'global' }
  );
});

test('Per-student allowGrammarVocab=true unlocks ONLY when status is active', () => {
  assert.deepEqual(
    canAccessGrammarVocab({
      user: { role: 'student', status: 'active', allowGrammarVocab: true },
      settings: DEFAULT_GRAMMAR_VOCAB_ACCESS_SETTINGS,
      storedUnlock: null,
    }),
    { allowed: true, reason: 'user' }
  );

  for (const blockedStatus of ['pending', 'paused', 'rejected', 'deleted'] as const) {
    assert.deepEqual(
      canAccessGrammarVocab({
        user: { role: 'student', status: blockedStatus, allowGrammarVocab: true },
        settings: DEFAULT_GRAMMAR_VOCAB_ACCESS_SETTINGS,
        storedUnlock: null,
      }),
      { allowed: false, reason: 'locked' }
    );
  }
});

test('SHA-256 unlock code verification works case-insensitively and invalidates on codeVersion rotation', async () => {
  const hash = await hashUnlockCode('  gg-2026-khalid  ');
  assert.equal(hash.length, 64);
  assert.equal(normalizeUnlockCode('  gg-2026-khalid '), 'GG-2026-KHALID');

  const settings = sanitizeGrammarVocabAccessSettings({
    publicEnabled: false,
    hasUnlockCode: true,
    unlockCodeHash: hash,
    codeVersion: 3,
  });

  // Wrong code rejected
  const wrong = await verifyUnlockCodeAgainstSettings('WRONG-CODE', settings);
  assert.equal(wrong.ok, false);
  assert.ok(wrong.error);

  // Empty code rejected
  const empty = await verifyUnlockCodeAgainstSettings('   ', settings);
  assert.equal(empty.ok, false);

  // Valid code (different case/spacing) accepted
  const valid = await verifyUnlockCodeAgainstSettings('GG-2026-khalid', settings);
  assert.equal(valid.ok, true);
  assert.ok(valid.unlockToken);
  assert.equal(valid.unlockToken.codeVersion, 3);

  // Stored token grants access for version 3
  assert.deepEqual(
    canAccessGrammarVocab({
      user: null,
      settings,
      storedUnlock: valid.unlockToken,
    }),
    { allowed: true, reason: 'code' }
  );

  // When Prof. Khalid changes/rotates the code (codeVersion 4), old token is immediately rejected
  const rotatedHash = await hashUnlockCode('NEW-CODE-2026');
  const rotatedSettings = sanitizeGrammarVocabAccessSettings({
    publicEnabled: false,
    hasUnlockCode: true,
    unlockCodeHash: rotatedHash,
    codeVersion: 4,
  });
  assert.deepEqual(
    canAccessGrammarVocab({
      user: null,
      settings: rotatedSettings,
      storedUnlock: valid.unlockToken,
    }),
    { allowed: false, reason: 'locked' }
  );
});

test('validateUnlockCodeInput and generateRandomUnlockCode enforce safe length bounds', () => {
  assert.equal(validateUnlockCodeInput('').valid, true);
  assert.equal(validateUnlockCodeInput('AB').valid, false);
  assert.equal(validateUnlockCodeInput('GG-2026').valid, true);
  assert.equal(validateUnlockCodeInput('A'.repeat(65)).valid, false);

  const randomCode = generateRandomUnlockCode();
  assert.match(randomCode, /^GG-[2-9A-HJ-NP-Z]{4}-[2-9A-HJ-NP-Z]{4}$/);
  assert.equal(validateUnlockCodeInput(randomCode).valid, true);
});
