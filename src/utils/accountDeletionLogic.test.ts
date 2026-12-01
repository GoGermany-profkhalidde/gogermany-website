import assert from 'node:assert/strict';
import test from 'node:test';
import {
  canSelfDeleteAccount,
  detectAccountReauthKind,
  extractQuickPinHashFromEmail,
  isRecentSignInForDeletion,
  isRequiresRecentLoginError,
  mapAccountDeletionError,
  resolveDeletionReauthPassword,
  validateDeleteConfirmation,
} from './accountDeletionLogic';
import { buildQuickStudentCredentials } from './quickNameAuthLogic';

test('canSelfDeleteAccount blocks null and admin/dozent accounts, allows students', () => {
  assert.equal(canSelfDeleteAccount(null), false);
  assert.equal(
    canSelfDeleteAccount({ role: 'admin', firebaseRole: 'dozent', email: 'prof.khalid.de@gmail.com' }),
    false
  );
  assert.equal(
    canSelfDeleteAccount({ role: 'student', firebaseRole: 'teilnehmer', email: 'prof.khalid.de@gmail.com' }),
    false
  );
  assert.equal(
    canSelfDeleteAccount({ role: 'student', firebaseRole: 'teilnehmer', email: 'sara@example.com' }),
    true
  );
});

test('extractQuickPinHashFromEmail & resolveDeletionReauthPassword match Quick-PIN derivation', () => {
  const built = buildQuickStudentCredentials('Sara Benali', '654321');
  assert.equal(built.ok, true);
  if (!built.ok) return;

  const hash = extractQuickPinHashFromEmail(built.credentials.authEmail);
  assert.ok(hash && /^[0-9a-f]{16}$/.test(hash));
  assert.equal(detectAccountReauthKind({ email: built.credentials.authEmail }), 'pin');

  const resolved = resolveDeletionReauthPassword(built.credentials.authEmail, '٦٥٤٣٢١'); // Arabic-Indic digits
  assert.equal(resolved.ok, true);
  if (resolved.ok) {
    assert.equal(resolved.password, built.credentials.authKey);
  }

  const invalidPin = resolveDeletionReauthPassword(built.credentials.authEmail, '123');
  assert.equal(invalidPin.ok, false);
});

test('detectAccountReauthKind distinguishes password and google accounts', () => {
  assert.equal(
    detectAccountReauthKind({ email: 'student@example.com', providerIds: ['password'] }),
    'password'
  );
  assert.equal(
    detectAccountReauthKind({ email: 'student@gmail.com', providerIds: ['google.com'] }),
    'google'
  );
  assert.equal(extractQuickPinHashFromEmail('student@example.com'), null);

  const validPw = resolveDeletionReauthPassword('student@example.com', 'secret123');
  assert.deepEqual(validPw, { ok: true, password: 'secret123' });

  const shortPw = resolveDeletionReauthPassword('student@example.com', '123');
  assert.equal(shortPw.ok, false);
});

test('isRecentSignInForDeletion validates 4-minute freshness window', () => {
  const now = Date.parse('2026-12-01T12:00:00Z');
  assert.equal(isRecentSignInForDeletion('2026-12-01T11:58:00Z', now), true);
  assert.equal(isRecentSignInForDeletion('2026-12-01T11:50:00Z', now), false);
  assert.equal(isRecentSignInForDeletion(undefined, now), false);
  assert.equal(isRecentSignInForDeletion('not-a-date', now), false);
});

test('validateDeleteConfirmation requires explicit acceptance', () => {
  const fail = validateDeleteConfirmation(false);
  assert.equal(fail.ok, false);
  assert.ok(fail.error?.de.includes('Kontrollkästchen'));
  assert.ok(fail.error?.ar.includes('مربع الاختيار'));

  assert.deepEqual(validateDeleteConfirmation(true), { ok: true });
});

test('mapAccountDeletionError returns clear bilingual guidance and reauth hints', () => {
  assert.equal(isRequiresRecentLoginError({ code: 'auth/requires-recent-login' }), true);
  assert.equal(isRequiresRecentLoginError({ code: 'auth/wrong-password' }), false);

  const recentPin = mapAccountDeletionError({ code: 'auth/requires-recent-login' }, 'pin');
  assert.equal(recentPin.needsReauth, true);
  assert.ok(recentPin.message.de.includes('6-stelligen'));
  assert.ok(recentPin.message.ar.includes('6 أرقام'));

  const wrongPw = mapAccountDeletionError({ code: 'auth/invalid-credential' }, 'password');
  assert.equal(wrongPw.needsReauth, true);
  assert.ok(wrongPw.message.de.includes('Passwort'));

  const network = mapAccountDeletionError({ code: 'auth/network-request-failed' }, 'password');
  assert.equal(network.needsReauth, false);
  assert.ok(network.message.de.includes('Internetverbindung'));
});
