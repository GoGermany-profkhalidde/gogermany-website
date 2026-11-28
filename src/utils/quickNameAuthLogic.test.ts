import assert from 'node:assert/strict';
import test from 'node:test';
import {
  buildQuickPendingNotice,
  buildQuickStudentCredentials,
  clearQuickStudentSession,
  isPreviewItemByIdUnlocked,
  isPreviewItemUnlocked,
  loadQuickStudentSession,
  normalizeQuickStudentName,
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
  assert.equal(normalizeQuickStudentName('   Sara   Alami  '), 'Sara Alami');
  assert.equal(normalizeQuickStudentName('  سارة   العلمي  '), 'سارة العلمي');
});

test('buildQuickStudentCredentials produces identical credentials regardless of casing or extra spaces', () => {
  const a = buildQuickStudentCredentials('Sara Alami');
  const b = buildQuickStudentCredentials('  sara   ALAMI ');
  assert.equal(a.ok, true);
  assert.equal(b.ok, true);
  if (a.ok && b.ok) {
    assert.equal(a.credentials.authEmail, b.credentials.authEmail);
    assert.equal(a.credentials.authKey, b.credentials.authKey);
    assert.ok(a.credentials.authEmail.endsWith('@student.gogermany.eu'));
    assert.ok(a.credentials.authKey.length >= 24);
  }
});

test('buildQuickStudentCredentials supports distinct Arabic names without collisions', () => {
  const sara = buildQuickStudentCredentials('سارة العلمي');
  const youssef = buildQuickStudentCredentials('يوسف بنعلي');
  assert.equal(sara.ok, true);
  assert.equal(youssef.ok, true);
  if (sara.ok && youssef.ok) {
    assert.notEqual(sara.credentials.authEmail, youssef.credentials.authEmail);
    assert.notEqual(sara.credentials.authKey, youssef.credentials.authKey);
    assert.ok(sara.credentials.authEmail.endsWith('@student.gogermany.eu'));
    assert.equal(sara.credentials.displayName, 'سارة العلمي');
  }
});

test('buildQuickStudentCredentials rejects empty, too short, email addresses, and admin emails', () => {
  const empty = buildQuickStudentCredentials('   ');
  assert.equal(empty.ok, false);
  if (!empty.ok) assert.equal(empty.reason, 'empty');

  const short = buildQuickStudentCredentials('A');
  assert.equal(short.ok, false);
  if (!short.ok) assert.equal(short.reason, 'too_short');

  const admin = buildQuickStudentCredentials('prof.khalid.de@gmail.com');
  assert.equal(admin.ok, false);
  if (!admin.ok) assert.equal(admin.reason, 'admin_email');

  const email = buildQuickStudentCredentials('sara@gmail.com');
  assert.equal(email.ok, false);
  if (!email.ok) assert.equal(email.reason, 'email_not_needed');
});

test('buildQuickPendingNotice matches the exact requested Arabic and German texts', () => {
  const notice = buildQuickPendingNotice('Sara Alami');
  assert.equal(
    notice.ar,
    'حسابك (Sara Alami) مسجل بنجاح وفي انتظار التفعيل من الأستاذ خالد. أعد إدخال اسمك لاحقاً للدخول مباشرة.'
  );
  assert.equal(
    notice.de,
    'Dein Name (Sara Alami) ist registriert und wartet auf die Freischaltung durch Prof. Khalid. Gib später einfach wieder deinen Namen ein.'
  );
});

test('saveQuickStudentSession, loadQuickStudentSession, and clearQuickStudentSession round-trip cleanly', () => {
  const storage = createMemoryStorage();
  assert.equal(loadQuickStudentSession(storage), null);

  const saved = saveQuickStudentSession({ uid: 'uid-123', displayName: '  Sara  Alami ' }, storage);
  assert.ok(saved);
  assert.equal(saved?.displayName, 'Sara Alami');

  const loaded = loadQuickStudentSession(storage);
  assert.ok(loaded);
  assert.equal(loaded?.uid, 'uid-123');
  assert.equal(loaded?.displayName, 'Sara Alami');
  assert.equal(loaded?.canonicalKey, 'sara alami');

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
