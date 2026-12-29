import assert from 'node:assert/strict';
import test from 'node:test';
import {
  QUICK_PIN_MISMATCH_ERROR,
  STUDENT_PIN_LENGTH,
  buildQuickPendingNotice,
  buildQuickStudentCredentials,
  clearQuickStudentSession,
  isPreviewItemByIdUnlocked,
  isPreviewItemUnlocked,
  isValidStudentPin,
  loadQuickStudentSession,
  normalizeQuickStudentName,
  normalizeStudentPin,
  saveQuickStudentSession,
} from './quickNameAuthLogic';

function createMemoryStorage() {
  const map = new Map<string, string>();
  return {
    getItem: (key: string) => map.get(key) ?? null,
    setItem: (key: string, val: string) => {
      map.set(key, val);
    },
    removeItem: (key: string) => {
      map.delete(key);
    },
  };
}

test('normalizeQuickStudentName trims, collapses whitespace, and preserves Arabic + Latin text', () => {
  assert.equal(normalizeQuickStudentName('   Mohammed   Amrani  '), 'Mohammed Amrani');
  assert.equal(normalizeQuickStudentName('  سارة   العلمي  '), 'سارة العلمي');
});

test('normalizeStudentPin converts Arabic-Indic and Persian digits, strips non-digits, and caps at 6', () => {
  assert.equal(STUDENT_PIN_LENGTH, 6);
  assert.equal(normalizeStudentPin('123456'), '123456');
  assert.equal(normalizeStudentPin(' 12-34 56789 '), '123456');
  assert.equal(normalizeStudentPin('١٢٣٤٥٦'), '123456');
  assert.equal(normalizeStudentPin('۱۲۳۴۵۶'), '123456');
  assert.equal(normalizeStudentPin('abc12d34'), '1234');
  assert.equal(isValidStudentPin('123456'), true);
  assert.equal(isValidStudentPin('١٢٣٤٥٦'), true);
  assert.equal(isValidStudentPin('1234'), false);
  assert.equal(isValidStudentPin('12345'), false);
});

test('buildQuickStudentCredentials produces identical credentials for same name (any case/spaces) + same 6-digit PIN', () => {
  const a = buildQuickStudentCredentials('Mohammed Amrani', '123456');
  const b = buildQuickStudentCredentials('  mohammed   AMRANI ', '١٢٣٤٥٦');
  assert.equal(a.ok, true);
  assert.equal(b.ok, true);
  if (a.ok && b.ok) {
    assert.equal(a.credentials.authEmail, b.credentials.authEmail);
    assert.equal(a.credentials.authKey, b.credentials.authKey);
    assert.equal(a.credentials.pin, '123456');
    assert.ok(a.credentials.authEmail.endsWith('@student.gogermany.club'));
    assert.ok(a.credentials.authKey.length >= 24);
  }
});

test('same name with DIFFERENT 6-digit PIN shares authEmail (duplicate-name collision) but produces different authKey', () => {
  const first = buildQuickStudentCredentials('Mohammed Amrani', '123456');
  const second = buildQuickStudentCredentials('mohammed amrani', '654321');
  assert.equal(first.ok, true);
  assert.equal(second.ok, true);
  if (first.ok && second.ok) {
    assert.equal(first.credentials.authEmail, second.credentials.authEmail);
    assert.notEqual(first.credentials.authKey, second.credentials.authKey);
  }
});

test('buildQuickStudentCredentials supports distinct Arabic names without collisions', () => {
  const sara = buildQuickStudentCredentials('سارة العلمي', '112233');
  const youssef = buildQuickStudentCredentials('يوسف بنعلي', '112233');
  assert.equal(sara.ok, true);
  assert.equal(youssef.ok, true);
  if (sara.ok && youssef.ok) {
    assert.notEqual(sara.credentials.authEmail, youssef.credentials.authEmail);
    assert.notEqual(sara.credentials.authKey, youssef.credentials.authKey);
    assert.ok(sara.credentials.authEmail.endsWith('@student.gogermany.club'));
    assert.equal(sara.credentials.displayName, 'سارة العلمي');
  }
});

test('buildQuickStudentCredentials rejects invalid names and non-6-digit PINs', () => {
  const empty = buildQuickStudentCredentials('   ', '123456');
  assert.equal(empty.ok, false);
  if (!empty.ok) assert.equal(empty.reason, 'empty');

  const short = buildQuickStudentCredentials('A', '123456');
  assert.equal(short.ok, false);
  if (!short.ok) assert.equal(short.reason, 'too_short');

  const admin = buildQuickStudentCredentials('prof.khalid.de@gmail.com', '123456');
  assert.equal(admin.ok, false);
  if (!admin.ok) assert.equal(admin.reason, 'admin_email');

  const email = buildQuickStudentCredentials('sara@gmail.com', '123456');
  assert.equal(email.ok, false);
  if (!email.ok) assert.equal(email.reason, 'email_not_needed');

  const emptyPin = buildQuickStudentCredentials('Mohammed Amrani', '');
  assert.equal(emptyPin.ok, false);
  if (!emptyPin.ok) assert.equal(emptyPin.reason, 'pin_empty');

  const fourDigitPin = buildQuickStudentCredentials('Mohammed Amrani', '1234');
  assert.equal(fourDigitPin.ok, false);
  if (!fourDigitPin.ok) assert.equal(fourDigitPin.reason, 'pin_invalid');

  const fiveDigitPin = buildQuickStudentCredentials('Mohammed Amrani', '12345');
  assert.equal(fiveDigitPin.ok, false);
  if (!fiveDigitPin.ok) assert.equal(fiveDigitPin.reason, 'pin_invalid');
});

test('QUICK_PIN_MISMATCH_ERROR matches exact requested German and Arabic copy', () => {
  assert.equal(
    QUICK_PIN_MISMATCH_ERROR.de,
    'Dieser Name ist bereits vergeben oder der 6-stellige Code stimmt nicht. Bitte füge deinen Nachnamen hinzu oder prüfe deinen Code.'
  );
  assert.equal(
    QUICK_PIN_MISMATCH_ERROR.ar,
    'هذا الاسم مستخدم مسبقاً أو الرمز السري المكون من 6 أرقام غير صحيح. يرجى إضافة اسمك العائلي أو التحقق من الرمز.'
  );
});

test('buildQuickPendingNotice mentions both name and 6-digit code in Arabic and German', () => {
  const notice = buildQuickPendingNotice('Mohammed Amrani');
  assert.ok(notice.ar.includes('Mohammed Amrani'));
  assert.ok(notice.ar.includes('6 أرقام'));
  assert.ok(notice.de.includes('Mohammed Amrani'));
  assert.ok(notice.de.includes('6-stelligen Code'));
});

test('saveQuickStudentSession, loadQuickStudentSession, and clearQuickStudentSession round-trip cleanly without storing PIN', () => {
  const storage = createMemoryStorage();
  assert.equal(loadQuickStudentSession(storage), null);

  const saved = saveQuickStudentSession(
    { uid: 'uid-123', displayName: '  Mohammed  Amrani ' },
    storage
  );
  assert.ok(saved);
  assert.equal(saved?.displayName, 'Mohammed Amrani');
  assert.equal('pin' in (saved ?? {}), false);

  const loaded = loadQuickStudentSession(storage);
  assert.ok(loaded);
  assert.equal(loaded?.uid, 'uid-123');
  assert.equal(loaded?.displayName, 'Mohammed Amrani');
  assert.equal(loaded?.canonicalKey, 'mohammed amrani');

  clearQuickStudentSession(storage);
  assert.equal(loadQuickStudentSession(storage), null);
});

test('Free Preview Mode unlocks only index 0 / freePreviewId for guests and everything for approved users', () => {
  assert.equal(isPreviewItemUnlocked(0, false), true);
  assert.equal(isPreviewItemUnlocked(1, false), false);
  assert.equal(isPreviewItemUnlocked(5, false), false);
  assert.equal(isPreviewItemUnlocked(5, true), true);

  assert.equal(isPreviewItemByIdUnlocked('a1-first', 'a1-first', false), true);
  assert.equal(isPreviewItemByIdUnlocked('a1-second', 'a1-first', false), false);
  assert.equal(isPreviewItemByIdUnlocked('a1-second', 'a1-first', true), true);
});
