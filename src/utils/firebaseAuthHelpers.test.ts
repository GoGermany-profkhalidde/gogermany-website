import assert from 'node:assert/strict';
import test from 'node:test';
import {
  ALLOWED_DOZENT_EMAILS,
  evaluateAccountLoginAccess,
  getAccountAccessMessage,
  getUserInitials,
  isDozentEmail,
  mapFirebaseAuthError,
  normalizeAccountStatus,
  normalizeRegistrationPreferences,
  parseRestorableStudentsFromJson,
  resolveFirebaseUserRole,
  sanitizeAllowedLevels,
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

test('mapFirebaseAuthError returns German messages, concrete error codes, and triggers redirect fallback on popup/browser restrictions', () => {
  const cancelled = mapFirebaseAuthError({ code: 'auth/popup-closed-by-user' });
  assert.match(cancelled.message, /Anmeldung abgebrochen/i);
  assert.equal(cancelled.code, 'auth/popup-closed-by-user');
  assert.equal(cancelled.shouldFallbackToRedirect, false);
  assert.equal(cancelled.canOfferManualRedirect, true);

  const blocked = mapFirebaseAuthError({ code: 'auth/popup-blocked' });
  assert.match(blocked.message, /Popup wurde vom Browser blockiert/i);
  assert.equal(blocked.code, 'auth/popup-blocked');
  assert.equal(blocked.shouldFallbackToRedirect, true);

  const unsupportedEnv = mapFirebaseAuthError({
    code: 'auth/operation-not-supported-in-this-environment',
  });
  assert.equal(unsupportedEnv.code, 'auth/operation-not-supported-in-this-environment');
  assert.equal(unsupportedEnv.shouldFallbackToRedirect, true);

  const webStorage = mapFirebaseAuthError({ code: 'auth/web-storage-unsupported' });
  assert.equal(webStorage.shouldFallbackToRedirect, true);

  const internalErr = mapFirebaseAuthError({ code: 'auth/internal-error' });
  assert.equal(internalErr.code, 'auth/internal-error');
  assert.equal(internalErr.shouldFallbackToRedirect, true);

  const network = mapFirebaseAuthError({ code: 'auth/network-request-failed' });
  assert.match(network.message, /Netzwerkfehler/i);
  assert.equal(network.code, 'auth/network-request-failed');
  assert.equal(network.shouldFallbackToRedirect, false);
  assert.equal(network.canOfferManualRedirect, true);

  const unauthorizedWithHost = mapFirebaseAuthError(
    { code: 'auth/unauthorized-domain' },
    'gogermany.club'
  );
  assert.match(unauthorizedWithHost.message, /gogermany\.club/i);
  assert.equal(unauthorizedWithHost.code, 'auth/unauthorized-domain');
  assert.equal(unauthorizedWithHost.unauthorizedDomain, 'gogermany.club');
  assert.equal(unauthorizedWithHost.shouldFallbackToRedirect, false);
  assert.equal(unauthorizedWithHost.canOfferManualRedirect, false);

  const unauthorizedNoHost = mapFirebaseAuthError({ code: 'auth/unauthorized-domain' }, '');
  assert.match(unauthorizedNoHost.message, /autorisierte Domain/i);
  assert.match(unauthorizedNoHost.message, /gogermany\.club/i);
  assert.equal(unauthorizedNoHost.unauthorizedDomain, undefined);

  const extractedFromMessage = mapFirebaseAuthError(
    new Error('Firebase: Error (auth/unauthorized-domain).'),
    'gogermany.club'
  );
  assert.equal(extractedFromMessage.code, 'auth/unauthorized-domain');
  assert.equal(extractedFromMessage.unauthorizedDomain, 'gogermany.club');

  const unknown = mapFirebaseAuthError(new Error('unexpected'));
  assert.match(unknown.message, /Google/i);
  assert.equal(unknown.code, 'auth/unknown');
  assert.equal(unknown.shouldFallbackToRedirect, false);
  assert.equal(unknown.canOfferManualRedirect, true);
});

test('sanitizePhotoUrl blocks non-https schemes and sanitizeUserName bounds length', () => {
  assert.equal(
    sanitizePhotoUrl('https://lh3.googleusercontent.com/a/photo=s96-c'),
    'https://lh3.googleusercontent.com/a/photo=s96-c'
  );
  assert.equal(
    sanitizePhotoUrl('HTTPS://lh3.googleusercontent.com/a/photo=s96-c'),
    'https://lh3.googleusercontent.com/a/photo=s96-c'
  );
  assert.equal(sanitizePhotoUrl('https://example.com/a\nphoto.png'), '');
  assert.equal(
    sanitizePhotoUrl('HTTPS://lh3.googleusercontent.com/a/photo=s96-c'),
    'https://lh3.googleusercontent.com/a/photo=s96-c'
  );
  assert.equal(sanitizePhotoUrl('https://example.com/a\nphoto.png'), '');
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
    loginIdentifier: '0612345678',
    phone: '0612345678',
    authMethod: 'password',
  });
  assert.deepEqual(valid, {
    displayName: 'Amina El Mansouri',
    targetLevel: 'B2',
    preferredProvider: 'goethe',
    uiLanguage: 'ar',
    loginIdentifier: '0612345678',
    studentPin: '',
    phone: '0612345678',
    authMethod: 'password',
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
  assert.equal(fallback.authMethod, 'google');
});

test('evaluateAccountLoginAccess allows pending & active learners to log in, auto-heals missing docs, and blocks paused/rejected/deleted', () => {
  // Missing Firestore user doc auto-heals by creating a pending learner document
  assert.equal(
    evaluateAccountLoginAccess({ exists: false, isDozent: false, mode: 'login' }),
    'create_pending'
  );
  assert.equal(
    evaluateAccountLoginAccess({ exists: false, isDozent: false, mode: 'session-restore' }),
    'create_pending'
  );
  assert.equal(
    evaluateAccountLoginAccess({ exists: false, isDozent: false, mode: 'register' }),
    'create_pending'
  );

  // Pending learners CAN log into their account and stay logged in across reloads
  // (Protected modules like Grammatik & Wortschatz A1–C2 and Bewerbungs-Studio gate separately)
  assert.equal(
    evaluateAccountLoginAccess({ exists: true, status: 'pending', isDozent: false, mode: 'login' }),
    'allow'
  );
  assert.equal(
    evaluateAccountLoginAccess({ exists: true, status: 'pending', isDozent: false, mode: 'register' }),
    'allow'
  );
  assert.equal(
    evaluateAccountLoginAccess({ exists: true, status: 'pending', isDozent: false, mode: 'session-restore' }),
    'allow'
  );
  assert.equal(
    evaluateAccountLoginAccess({ exists: true, status: undefined, isDozent: false, mode: 'login' }),
    'allow'
  );

  // Explicitly rejected, paused, or deleted learners remain blocked
  assert.equal(
    evaluateAccountLoginAccess({ exists: true, status: 'rejected', isDozent: false, mode: 'login' }),
    'rejected'
  );
  assert.equal(
    evaluateAccountLoginAccess({ exists: true, status: 'paused', isDozent: false, mode: 'login' }),
    'paused'
  );
  assert.equal(
    evaluateAccountLoginAccess({ exists: true, status: 'deleted', isDozent: false, mode: 'login' }),
    'deleted'
  );

  // Approved active learner can log in and restore session
  assert.equal(
    evaluateAccountLoginAccess({ exists: true, status: 'active', isDozent: false, mode: 'login' }),
    'allow'
  );
  assert.equal(
    evaluateAccountLoginAccess({ exists: true, status: 'active', isDozent: false, mode: 'session-restore' }),
    'allow'
  );

  // Allowlisted Dozent (Admin) always has unrestricted active access
  assert.equal(
    evaluateAccountLoginAccess({ exists: false, isDozent: true, mode: 'login' }),
    'create_dozent_active'
  );
  assert.equal(
    evaluateAccountLoginAccess({ exists: true, status: 'pending', isDozent: true, mode: 'login' }),
    'allow'
  );
});

test('normalizeAccountStatus fails closed for learners and returns bilingual messages', () => {
  assert.equal(normalizeAccountStatus(undefined, false), 'pending');
  assert.equal(normalizeAccountStatus('unknown', false), 'pending');
  assert.equal(normalizeAccountStatus('active', false), 'active');
  assert.equal(normalizeAccountStatus('rejected', false), 'rejected');
  assert.equal(normalizeAccountStatus('pending', true), 'active');

  const pendingDe = getAccountAccessMessage('pending_new', 'de');
  assert.match(pendingDe.body, /Bestätigung durch den Admin/i);
  const notRegDe = getAccountAccessMessage('not_registered', 'de');
  assert.match(notRegDe.body, /Registrieren/i);
  const pendingAr = getAccountAccessMessage('pending_existing', 'ar');
  assert.ok(pendingAr.title.length > 0 && pendingAr.body.length > 0);
  const deletedDe = getAccountAccessMessage('deleted', 'de');
  assert.match(deletedDe.body, /wiederherstellen/i);
});

test('sanitizeAllowedLevels and parseRestorableStudentsFromJson validate CEFR levels and restore payloads', () => {
  assert.deepEqual(sanitizeAllowedLevels(['C2', 'A1', 'INVALID', 'A1', 'B2']), ['A1', 'B2', 'C2']);
  assert.deepEqual(sanitizeAllowedLevels(null), []);

  assert.equal(
    evaluateAccountLoginAccess({ exists: true, status: 'deleted', isDozent: false, mode: 'login' }),
    'deleted'
  );

  const restored = parseRestorableStudentsFromJson(
    JSON.stringify({
      students: [
        {
          id: 'uid_old_1',
          fullName: 'Youssef Amrani',
          email: 'youssef@gmail.com',
          targetLevel: 'B2',
          notes: 'Alter Kurs',
        },
        {
          uid: 'uid_dozent_skip',
          name: 'Prof. Khalid',
          email: 'prof.khalid.de@gmail.com',
          targetLevel: 'C1',
        },
        {
          uid: 'invalid uid with spaces',
          name: 'Bad',
          email: 'bad@gmail.com',
        },
      ],
    })
  );
  assert.equal(restored.length, 1);
  assert.deepEqual(restored[0], {
    uid: 'uid_old_1',
    fullName: 'Youssef Amrani',
    email: 'youssef@gmail.com',
    targetLevel: 'B2',
    notes: 'Alter Kurs',
  });
});

test('toUserProfile and toStudentSummary map Firestore roles, approval status, allowedLevels, and progress accurately', () => {
  const dozent = toUserProfile({
    uid: 'uid_dozent_1',
    name: 'Prof. Khalid',
    email: 'prof.khalid.de@gmail.com',
    photoURL: 'https://lh3.googleusercontent.com/avatar.jpg',
    role: 'dozent',
  });
  assert.equal(dozent.role, 'admin');
  assert.equal(dozent.firebaseRole, 'dozent');
  assert.equal(dozent.status, 'active');
  assert.deepEqual(dozent.allowedLevels, ['A1', 'A2', 'B1', 'B2', 'C1', 'C2']);
  assert.equal(dozent.photoURL, 'https://lh3.googleusercontent.com/avatar.jpg');

  const studentSummary = toStudentSummary({
    uid: 'uid_student_1',
    name: 'Amira Benali',
    email: 'amira@gmail.com',
    photoURL: '',
    role: 'teilnehmer',
    status: 'pending',
    allowedLevels: ['A1', 'B1'],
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
  assert.equal(studentSummary.status, 'pending');
  assert.deepEqual(studentSummary.allowedLevels, ['A1', 'B1']);
});
