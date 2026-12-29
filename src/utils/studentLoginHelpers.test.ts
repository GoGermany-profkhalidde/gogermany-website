import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildStudentWhatsAppHref,
  formatDisplayContactForStudent,
  isSyntheticStudentEmail,
  looksLikePhoneNumber,
  mapSimpleAuthError,
  resolveLoginIdentifierToAuthEmail,
  STUDENT_INTERNAL_EMAIL_DOMAIN,
  validateSimpleLoginInput,
  validateSimpleRegistrationInput,
} from './studentLoginHelpers';

test('resolveLoginIdentifierToAuthEmail transforms username without @ into @student.gogermany.club', () => {
  const res = resolveLoginIdentifierToAuthEmail('  Khadija 22  ');
  assert.equal(res.ok, true);
  if (res.ok) {
    assert.equal(res.authEmail, `khadija22@${STUDENT_INTERNAL_EMAIL_DOMAIN}`);
    assert.equal(res.loginIdentifier, 'Khadija 22');
    assert.equal(res.isSynthetic, true);
    assert.equal(res.isPhone, false);
    assert.equal(res.phone, '');
  }
});

test('resolveLoginIdentifierToAuthEmail normalizes German umlauts and Moroccan phone numbers cleanly', () => {
  const umlautRes = resolveLoginIdentifierToAuthEmail('Jürgen Müller');
  assert.equal(umlautRes.ok, true);
  if (umlautRes.ok) {
    assert.equal(umlautRes.authEmail, `juergenmueller@${STUDENT_INTERNAL_EMAIL_DOMAIN}`);
    assert.equal(umlautRes.isPhone, false);
  }

  const phoneRes = resolveLoginIdentifierToAuthEmail('06 12 34 56 78');
  assert.equal(phoneRes.ok, true);
  if (phoneRes.ok) {
    assert.equal(phoneRes.authEmail, `0612345678@${STUDENT_INTERNAL_EMAIL_DOMAIN}`);
    assert.equal(phoneRes.isPhone, true);
    assert.equal(phoneRes.phone, '06 12 34 56 78');
    assert.equal(isSyntheticStudentEmail(phoneRes.authEmail), true);
  }
});

test('resolveLoginIdentifierToAuthEmail preserves real admin & existing emails with @ verbatim', () => {
  const adminRes = resolveLoginIdentifierToAuthEmail('  Prof.Khalid.DE@gmail.com ');
  assert.equal(adminRes.ok, true);
  if (adminRes.ok) {
    assert.equal(adminRes.authEmail, 'prof.khalid.de@gmail.com');
    assert.equal(adminRes.isSynthetic, false);
    assert.equal(adminRes.isPhone, false);
  }

  const invalidEmail = resolveLoginIdentifierToAuthEmail('broken@');
  assert.equal(invalidEmail.ok, false);
});

test('validateSimpleRegistrationInput enforces name, identifier, min 6-char password/PIN, and A1-C2 levels', () => {
  const shortPin = validateSimpleRegistrationInput({
    fullName: 'Khadija Hassnaoui',
    identifier: '0612345678',
    password: '1234',
    targetLevel: 'B1',
  });
  assert.equal(shortPin.ok, false);
  if (!shortPin.ok) {
    assert.equal(shortPin.field, 'password');
    assert.match(shortPin.error.de, /mindestens 6 Zeichen\/Ziffern/i);
    assert.ok(shortPin.error.ar.length > 5);
    assert.ok(shortPin.error.fr.length > 5);
  }

  const validC2 = validateSimpleRegistrationInput({
    fullName: 'Khadija Hassnaoui',
    identifier: '0612345678',
    password: '123456',
    targetLevel: 'C2',
  });
  assert.equal(validC2.ok, true);
  if (validC2.ok) {
    assert.equal(validC2.authEmail, '0612345678@student.gogermany.club');
    assert.equal(validC2.targetLevel, 'C2');
    assert.equal(validC2.isPhone, true);
    assert.equal(validC2.phone, '0612345678');
  }
});

test('validateSimpleLoginInput works with username, phone number, or admin email', () => {
  const userLogin = validateSimpleLoginInput({ identifier: 'khadija22', password: 'secret1' });
  assert.equal(userLogin.ok, true);
  if (userLogin.ok) {
    assert.equal(userLogin.authEmail, 'khadija22@student.gogermany.club');
  }

  const adminLogin = validateSimpleLoginInput({
    identifier: 'prof.khalid.de@gmail.com',
    password: 'adminpassword',
  });
  assert.equal(adminLogin.ok, true);
  if (adminLogin.ok) {
    assert.equal(adminLogin.authEmail, 'prof.khalid.de@gmail.com');
    assert.equal(adminLogin.isSynthetic, false);
  }
});

test('buildStudentWhatsAppHref converts Moroccan & German local numbers and rejects unsafe input', () => {
  assert.equal(looksLikePhoneNumber('0612345678'), true);
  assert.equal(looksLikePhoneNumber('khadija22'), false);

  const maLink = buildStudentWhatsAppHref('0612345678', 'Khadija Hassnaoui', 'B1');
  assert.ok(maLink && maLink.startsWith('https://wa.me/212612345678?text='));

  const deLink = buildStudentWhatsAppHref('+49 176 12345678', 'Youssef', 'B2');
  assert.ok(deLink && deLink.startsWith('https://wa.me/4917612345678?text='));

  const nonPhone = buildStudentWhatsAppHref('javascript:alert(1)', 'Test');
  assert.equal(nonPhone, null);
});

test('formatDisplayContactForStudent hides internal student domain and exposes WhatsApp link', () => {
  const phoneStudent = formatDisplayContactForStudent({
    email: '0612345678@student.gogermany.club',
    loginIdentifier: '0612345678',
    phone: '0612345678',
    fullName: 'Khadija Hassnaoui',
    targetLevel: 'B1',
  });
  assert.equal(phoneStudent.primaryLabel, '0612345678');
  assert.equal(phoneStudent.isSynthetic, true);
  assert.ok(phoneStudent.whatsappHref?.startsWith('https://wa.me/212612345678'));

  const googleStudent = formatDisplayContactForStudent({
    email: 'amina@gmail.com',
    fullName: 'Amina',
  });
  assert.equal(googleStudent.primaryLabel, 'amina@gmail.com');
  assert.equal(googleStudent.isSynthetic, false);
  assert.equal(googleStudent.whatsappHref, null);
});

test('mapSimpleAuthError returns clear DE/AR/FR messages and switches for duplicate registration', () => {
  const dup = mapSimpleAuthError({ code: 'auth/email-already-in-use' }, 'register');
  assert.equal(dup.suggestSwitchToLogin, true);
  assert.match(dup.error.de, /bereits registriert/i);
  assert.ok(dup.error.ar.length > 5);
  assert.ok(dup.error.fr.length > 5);

  const disabled = mapSimpleAuthError({ code: 'auth/operation-not-allowed' }, 'register');
  assert.equal(disabled.isProviderDisabled, true);
});
