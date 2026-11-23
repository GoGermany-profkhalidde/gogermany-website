import assert from 'node:assert/strict';
import test from 'node:test';
import {
  ALLOWED_DOZENT_EMAILS,
  getUserInitials,
  isDozentEmail,
  mapFirebaseAuthError,
  normalizeRegistrationPreferences,
  resolveFirebaseUserRole,
  sanitizePhotoUrl,
  sanitizeUserName,
  toStudentSummary,
  toUserProfile,
} from './firebaseAuthHelpers';

test('isDozentEmail and resolveFirebaseUserRole enforce allowlist case-insensitively', () => {
  assert.ok(ALLOWED_DOZENT_EMAILS.includes('khalid@example.com'));
  assert.ok(ALLOWED_DOZENT_EMAILS.includes('prof.khalid.de@gmail.com'));
  assert.equal(isDozentEmail('PROF.KHALID.DE@GMAIL.COM'), true);
  assert.equal(isDozentEmail(' khalid@example.com '), true);
  assert.equal(isDozentEmail('student@gmail.com'), false);
  assert.equal(isDozentEmail(''), false);

  assert.equal(resolveFirebaseUserRole('khalid@example.com'), 'dozent');
  assert.equal(resolveFirebaseUserRole('prof.khalid.de@gmail.com'), 'dozent');
  assert.equal(resolveFirebaseUserRole('teilnehmer@gmail.com'), 'teilnehmer');
});

test('mapFirebaseAuthError returns German messages and triggers redirect fallback on popup-blocked', () => {
  const cancelled = mapFirebaseAuthError({ code: 'auth/popup-closed-by-user' });
  assert.equal(cancelled.message, 'Anmeldung abgebrochen.');
  assert.equal(cancelled.shouldFallbackToRedirect, false);

  const blocked = mapFirebaseAuthError({ code: 'auth/popup-blocked' });
  assert.match(blocked.message, /Popup wurde blockiert/i);
  assert.equal(blocked.shouldFallbackToRedirect, true);

  const network = mapFirebaseAuthError({ code: 'auth/network-request-failed' });
  assert.match(network.message, /Netzwerkfehler/i);
  assert.equal(network.shouldFallbackToRedirect, false);

  const unauthorizedWithHost = mapFirebaseAuthError(
    { code: 'auth/unauthorized-domain' },
    'gogermany.eu'
  );
  assert.match(unauthorizedWithHost.message, /gogermany\.eu/i);
  assert.equal(unauthorizedWithHost.unauthorizedDomain, 'gogermany.eu');
  assert.equal(unauthorizedWithHost.shouldFallbackToRedirect, false);

  const unauthorizedNoHost = mapFirebaseAuthError({ code: 'auth/unauthorized-domain' }, '');
  assert.match(unauthorizedNoHost.message, /autorisierte Domain/i);
  assert.equal(unauthorizedNoHost.unauthorizedDomain, undefined);

  const unknown = mapFirebaseAuthError(new Error('unexpected'));
  assert.match(unknown.message, /Google/i);
  assert.equal(unknown.shouldFallbackToRedirect, false);
});

test('sanitizePhotoUrl blocks non-https schemes and sanitizeUserName bounds length', () => {
  assert.equal(
    sanitizePhotoUrl('https://lh3.googleusercontent.com/a/photo=s96-c'),
    'https://lh3.googleusercontent.com/a/photo=s96-c'
  );
  assert.equal(sanitizePhotoUrl('javascript:alert(1)'), '');
  assert.equal(sanitizePhotoUrl('http://insecure.example/a.png'), '');
  assert.equal(sanitizePhotoUrl(null), '');

  assert.equal(sanitizeUserName('   Sara   Al-Mansoor  ', 'sara@gmail.com'), 'Sara Al-Mansoor');
  assert.equal(sanitizeUserName('', 'sara@gmail.com'), 'sara');
  assert.equal(sanitizeUserName('A'.repeat(200), 'a@gmail.com').length, 120);
  assert.equal(getUserInitials('Prof. Khalid'), 'PK');
});

test('normalizeRegistrationPreferences enforces blueprint limits and enum fallbacks', () => {
  const valid = normalizeRegistrationPreferences({
    displayName: '  Amina   El Mansouri  ',
    targetLevel: 'B2',
    preferredProvider: 'goethe',
    uiLanguage: 'ar',
  });
  assert.deepEqual(valid, {
    displayName: 'Amina El Mansouri',
    targetLevel: 'B2',
    preferredProvider: 'goethe',
    uiLanguage: 'ar',
  });

  const fallback = normalizeRegistrationPreferences({
    displayName: 'X'.repeat(160),
    targetLevel: 'INVALID' as never,
    preferredProvider: 'other' as never,
    uiLanguage: 'fr' as never,
  });
  assert.equal(fallback.displayName.length, 120);
  assert.equal(fallback.targetLevel, 'A1');
  assert.equal(fallback.preferredProvider, 'telc');
  assert.equal(fallback.uiLanguage, 'de');
});

test('toUserProfile and toStudentSummary map Firestore roles and progress accurately', () => {
  const dozent = toUserProfile({
    uid: 'uid_dozent_1',
    name: 'Prof. Khalid',
    email: 'prof.khalid.de@gmail.com',
    photoURL: 'https://lh3.googleusercontent.com/avatar.jpg',
    role: 'dozent',
  });
  assert.equal(dozent.role, 'admin');
  assert.equal(dozent.firebaseRole, 'dozent');
  assert.equal(dozent.photoURL, 'https://lh3.googleusercontent.com/avatar.jpg');

  const studentSummary = toStudentSummary({
    uid: 'uid_student_1',
    name: 'Amira Benali',
    email: 'amira@gmail.com',
    photoURL: '',
    role: 'teilnehmer',
    targetLevel: 'B1',
    progressMap: {
      'a1-lesen-1': {
        exerciseId: 'a1-lesen-1',
        completed: true,
        score: 8,
        maxScore: 10,
        lastUpdated: '2026-11-23T00:00:00.000Z',
      },
    },
  });
  assert.equal(studentSummary.completedCount, 1);
  assert.equal(studentSummary.averagePercentage, 80);
  assert.equal(studentSummary.firebaseRole, 'teilnehmer');
});
