import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import {
  hashPassword,
  parseDeviceLabel,
  sanitizePageLabel,
  sanitizeVisitorId,
  signToken,
  verifyEnvPasscode,
  verifyPassword,
  verifyToken,
} from './auth.ts';
import { FolderStorage, sanitizeProgressMap } from './storage.ts';

test('hashPassword and verifyPassword verify matching passwords and reject wrong ones', () => {
  const hash = hashPassword('Sicher123!');
  assert.equal(verifyPassword('Sicher123!', hash), true);
  assert.equal(verifyPassword('Falsch123!', hash), false);
  assert.equal(verifyPassword('Sicher123!', 'broken-hash'), false);
});

test('verifyEnvPasscode compares strings in constant time', () => {
  assert.equal(verifyEnvPasscode('geheim-khalid', 'geheim-khalid'), true);
  assert.equal(verifyEnvPasscode('geheim-falsch', 'geheim-khalid'), false);
  assert.equal(verifyEnvPasscode('', ''), false);
});

test('signToken and verifyToken reject tampered or expired tokens', () => {
  const secret = 'test-session-secret-key';
  const token = signToken(
    { sub: 'stu_12345678', email: 'ali@example.com', role: 'student' },
    secret,
    60
  );
  const decoded = verifyToken(token, secret);
  assert.ok(decoded);
  assert.equal(decoded.sub, 'stu_12345678');
  assert.equal(decoded.role, 'student');

  const tampered = `${token.slice(0, -1)}X`;
  assert.equal(verifyToken(tampered, secret), null);
  assert.equal(verifyToken(token, 'wrong-secret'), null);

  const expired = signToken(
    { sub: 'stu_12345678', email: 'ali@example.com', role: 'student' },
    secret,
    -5
  );
  assert.equal(verifyToken(expired, secret), null);
});

test('FolderStorage creates, updates, protects paths, and locks first-run admin setup', () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'gogermany-folder-test-'));
  try {
    const store = new FolderStorage(tmpDir);

    // Atomic first-run admin claim locks on second attempt
    assert.equal(store.readAdminConfig(), null);
    const admin = store.claimAdminPassword('Prof.Khalid.de@gmail.com', hashPassword('Khalid2026!'));
    assert.equal(admin.email, 'prof.khalid.de@gmail.com');
    assert.throws(
      () => store.claimAdminPassword('other@example.com', hashPassword('Hijack123!')),
      /ADMIN_ALREADY_CLAIMED/
    );

    // Create student inside folder
    const created = store.createStudent({
      fullName: 'Sara Al-Mansoor',
      email: 'Sara@Example.com',
      passwordHash: hashPassword('DeutschB2!'),
      targetLevel: 'B2',
    });
    assert.equal(created.email, 'sara@example.com');
    assert.equal(created.role, 'student');
    assert.equal('passwordHash' in created, false);

    // Duplicate email rejected
    assert.throws(
      () =>
        store.createStudent({
          fullName: 'Sara Duplicate',
          email: 'sara@example.com',
          passwordHash: hashPassword('DeutschB2!'),
          targetLevel: 'B1',
        }),
      /EMAIL_EXISTS/
    );

    // Path traversal IDs rejected
    assert.equal(store.getStudentById('../admin'), null);
    assert.equal(store.getStudentById('../../etc/passwd'), null);

    // Student updates own progress & writing draft
    const updated = store.updateOwnProgress(created.id, {
      progressMap: {
        'b2-lesen1-umwelt': {
          exerciseId: 'b2-lesen1-umwelt',
          completed: true,
          score: 5,
          maxScore: 5,
          lastUpdated: '2026-11-21T10:00:00.000Z',
        },
      },
      writingDraft: {
        exerciseId: 'b2-schreiben-1',
        text: 'Sehr geehrte Damen und Herren, ...',
      },
    });
    assert.ok(updated);
    assert.equal(updated.progressMap['b2-lesen1-umwelt'].score, 5);
    assert.equal(updated.writingDrafts['b2-schreiben-1'].text, 'Sehr geehrte Damen und Herren, ...');

    // Admin updates student notes, status, and targetLevel
    const adminEdited = store.adminUpdateStudent(created.id, {
      targetLevel: 'C1',
      status: 'paused',
      notes: 'Sehr gute Leseverstehen-Leistung.',
    });
    assert.ok(adminEdited);
    assert.equal(adminEdited.targetLevel, 'C1');
    assert.equal(adminEdited.status, 'paused');
    assert.equal(adminEdited.notes, 'Sehr gute Leseverstehen-Leistung.');

    const summaries = store.listStudentSummaries();
    assert.equal(summaries.length, 1);
    assert.equal(summaries[0].completedCount, 1);
    assert.equal(summaries[0].averagePercentage, 100);
    assert.equal(summaries[0].draftCount, 1);

    // Delete student
    assert.equal(store.deleteStudent(created.id), true);
    assert.equal(store.listStudentSummaries().length, 0);
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});

test('sanitizeProgressMap strips prototype pollution keys and invalid entries', () => {
  const dirty = JSON.parse(
    '{"__proto__":{"completed":true,"score":1,"maxScore":1},"ok":{"completed":true,"score":4,"maxScore":5},"bad":{"completed":"yes"}}'
  ) as unknown;
  const clean = sanitizeProgressMap(dirty);
  assert.equal(Object.keys(clean).length, 1);
  assert.equal(clean.ok.score, 4);
});

test('parseDeviceLabel, sanitizeVisitorId, and sanitizePageLabel normalize untrusted inputs', () => {
  assert.equal(
    parseDeviceLabel('Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 Mobile/15E148 Safari/604.1'),
    'Mobil · Safari'
  );
  assert.equal(
    parseDeviceLabel('Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/124.0.0.0 Safari/537.36'),
    'Desktop · Chrome'
  );
  assert.equal(sanitizeVisitorId('vis_abc123456789'), 'vis_abc123456789');
  assert.match(sanitizeVisitorId('../bad<script>'), /^vis_[a-z0-9]+$/);
  assert.equal(sanitizePageLabel('Katalog <B2>\n\r'), 'Katalog  B2');
});

test('FolderStorage tracks visitor counts, unique visitors, logins, and admin activity log', () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'gogermany-activity-test-'));
  try {
    const store = new FolderStorage(tmpDir);
    assert.deepEqual(store.getPublicVisitorSummary(), {
      totalVisits: 0,
      uniqueVisitors: 0,
      todayVisits: 0,
    });

    // Two visits from same visitorId => 2 total visits, 1 unique visitor
    const s1 = store.recordVisit({
      visitorId: 'vis_guest_001',
      page: 'Startseite',
      deviceLabel: 'Desktop · Chrome',
    });
    assert.equal(s1.totalVisits, 1);
    assert.equal(s1.uniqueVisitors, 1);
    assert.equal(s1.todayVisits, 1);

    const created = store.createStudent({
      fullName: 'Lina Weber',
      email: 'lina@example.com',
      passwordHash: hashPassword('DeutschC1!'),
      targetLevel: 'C1',
    });

    store.recordAuthActivity({
      type: 'register',
      visitorId: 'vis_guest_001',
      deviceLabel: 'Desktop · Chrome',
      userId: created.id,
      userName: created.fullName,
      userEmail: created.email,
      userRole: 'student',
      targetLevel: created.targetLevel,
    });

    const loggedIn = store.touchLogin(created.id);
    assert.equal(loggedIn?.loginCount, 2);

    store.recordAuthActivity({
      type: 'login',
      visitorId: 'vis_guest_002',
      deviceLabel: 'Mobil · Safari',
      userId: created.id,
      userName: created.fullName,
      userEmail: created.email,
      userRole: 'student',
      targetLevel: created.targetLevel,
    });

    const s2 = store.recordVisit({
      visitorId: 'vis_guest_002',
      page: 'Katalog C1',
      deviceLabel: 'Mobil · Safari',
      user: {
        id: created.id,
        fullName: created.fullName,
        email: created.email,
        role: 'student',
        targetLevel: created.targetLevel,
      },
    });
    assert.equal(s2.totalVisits, 2);
    assert.equal(s2.uniqueVisitors, 2);

    const adminView = store.getAdminActivity();
    assert.equal(adminView.summary.totalVisits, 2);
    assert.equal(adminView.summary.uniqueVisitors, 2);
    assert.equal(adminView.summary.totalLogins, 2);
    assert.equal(adminView.summary.registeredCount, 1);
    assert.equal(adminView.events.length, 4);
    assert.equal(adminView.events[0].userName, 'Lina Weber');
    assert.equal(adminView.events[0].page, 'Katalog C1');

    // Clear activity events preserves cumulative summary counts
    const cleared = store.clearAdminActivity();
    assert.equal(cleared.events.length, 0);
    assert.equal(cleared.summary.totalVisits, 2);
    assert.equal(cleared.summary.totalLogins, 2);
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});
