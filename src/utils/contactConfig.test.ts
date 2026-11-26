import assert from 'node:assert/strict';
import test from 'node:test';
import {
  DEFAULT_CONTACT_SETTINGS,
  buildInstagramHref,
  buildMailtoHref,
  buildTelHref,
  buildWhatsAppHref,
  formatInstagramDisplay,
  isAllowedContactAdminEmail,
  resolveTelegramHref,
  sanitizeContactSettings,
  validateContactSettings,
} from './contactConfig';

test('DEFAULT_CONTACT_SETTINGS matches Prof. Khalid official data and builds exact links', () => {
  assert.equal(DEFAULT_CONTACT_SETTINGS.name, 'Prof. Khalid');
  assert.equal(DEFAULT_CONTACT_SETTINGS.phone, '+212607949632');
  assert.equal(DEFAULT_CONTACT_SETTINGS.email, 'prof.khalid.de@gmail.com');
  assert.equal(DEFAULT_CONTACT_SETTINGS.whatsapp, '+212607949632');
  assert.equal(DEFAULT_CONTACT_SETTINGS.telegram, 'https://t.me/ProfKhalidde');
  assert.equal(DEFAULT_CONTACT_SETTINGS.instagram, 'gogermany2');

  assert.equal(buildTelHref(DEFAULT_CONTACT_SETTINGS.phone), 'tel:+212607949632');
  assert.equal(
    buildMailtoHref(DEFAULT_CONTACT_SETTINGS.email),
    'mailto:prof.khalid.de@gmail.com'
  );
  assert.equal(
    buildWhatsAppHref(DEFAULT_CONTACT_SETTINGS.whatsapp),
    'https://wa.me/212607949632'
  );
  assert.equal(
    buildInstagramHref(DEFAULT_CONTACT_SETTINGS.instagram),
    'https://www.instagram.com/gogermany2/'
  );
});

test('resolveTelegramHref never invents a URL for display names like "Prof. Khalid.de"', () => {
  assert.equal(resolveTelegramHref('Prof. Khalid.de'), null);
  assert.equal(resolveTelegramHref('Prof Khalid'), null);
  assert.equal(resolveTelegramHref('abc'), null); // too short (<5)
  assert.equal(resolveTelegramHref('javascript:alert(1)'), null);
  assert.equal(resolveTelegramHref('https://evil.example.com/profkhalid'), null);
});

test('resolveTelegramHref resolves valid Telegram handles and t.me URLs accurately', () => {
  assert.equal(resolveTelegramHref('@prof_khalid_de'), 'https://t.me/prof_khalid_de');
  assert.equal(resolveTelegramHref('profkhalidde'), 'https://t.me/profkhalidde');
  assert.equal(resolveTelegramHref('https://t.me/prof_khalid'), 'https://t.me/prof_khalid');
  assert.equal(resolveTelegramHref('https://telegram.me/ProfKhalidDE/'), 'https://t.me/ProfKhalidDE');
  assert.equal(resolveTelegramHref('t.me/ProfKhalidDE'), 'https://t.me/ProfKhalidDE');
  assert.equal(resolveTelegramHref('https://t.me/+AbCdEfGh12345'), 'https://t.me/+AbCdEfGh12345');
});

test('buildTelHref and buildWhatsAppHref normalize spaces, dashes, and 00 prefix', () => {
  assert.equal(buildTelHref('+212 607-949 632'), 'tel:+212607949632');
  assert.equal(buildWhatsAppHref('+212 607-949 632'), 'https://wa.me/212607949632');
  assert.equal(buildWhatsAppHref('00212 607 949 632'), 'https://wa.me/212607949632');
  assert.equal(buildTelHref('123'), null);
  assert.equal(buildWhatsAppHref('abc'), null);
});

test('buildInstagramHref normalizes handles and URLs and rejects invalid values', () => {
  assert.equal(buildInstagramHref('@gogermany2'), 'https://www.instagram.com/gogermany2/');
  assert.equal(
    buildInstagramHref('https://instagram.com/gogermany2/'),
    'https://www.instagram.com/gogermany2/'
  );
  assert.equal(formatInstagramDisplay('gogermany2'), '@gogermany2');
  assert.equal(formatInstagramDisplay('https://www.instagram.com/gogermany2/'), '@gogermany2');
  assert.equal(buildInstagramHref('javascript:alert(1)'), null);
  assert.equal(buildInstagramHref('https://example.com/gogermany2'), null);
  assert.equal(buildInstagramHref('bad handle with spaces'), null);
});

test('validateContactSettings passes defaults and rejects invalid admin input', () => {
  const defaultRes = validateContactSettings({ ...DEFAULT_CONTACT_SETTINGS });
  assert.equal(defaultRes.valid, true);
  assert.deepEqual(defaultRes.errors, {});

  const invalidRes = validateContactSettings({
    name: '   ',
    phone: '12',
    email: 'not-an-email',
    whatsapp: 'abc',
    telegram: 'javascript:alert(1)',
    instagram: 'invalid handle',
  });
  assert.equal(invalidRes.valid, false);
  assert.ok(invalidRes.errors.name);
  assert.ok(invalidRes.errors.phone);
  assert.ok(invalidRes.errors.email);
  assert.ok(invalidRes.errors.whatsapp);
  assert.ok(invalidRes.errors.telegram);
  assert.ok(invalidRes.errors.instagram);
});

test('sanitizeContactSettings strips control chars and checks allowlisted admin email', () => {
  const sanitized = sanitizeContactSettings({
    name: '  Prof. Khalid\u0007  ',
    email: ' prof.khalid.de@gmail.com ',
  });
  assert.equal(sanitized.name, 'Prof. Khalid');
  assert.equal(sanitized.email, 'prof.khalid.de@gmail.com');
  assert.equal(sanitized.phone, DEFAULT_CONTACT_SETTINGS.phone);

  assert.equal(isAllowedContactAdminEmail('prof.khalid.de@gmail.com'), true);
  assert.equal(isAllowedContactAdminEmail('PROF.KHALID.DE@GMAIL.COM'), true);
  assert.equal(isAllowedContactAdminEmail('student@gmail.com'), false);
  assert.equal(isAllowedContactAdminEmail(null), false);
});
