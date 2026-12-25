import test from 'node:test';
import assert from 'node:assert/strict';
import type { UserProfile } from '../types/account';
import {
  countConfiguredMeetRooms,
  DEFAULT_NEXT_SESSION_LABEL,
  getDefaultLiveCourseMeetRooms,
  getSafeExternalMeetHref,
  hasApprovedLiveCourseMeetAccess,
  LIVE_MEET_LOCKED_NOTICE,
  resolveCourseMeetAccessView,
  sanitizeStoredMeetRoom,
  validateGoogleMeetUrl,
  validateLiveCourseMeetDraft,
  type LiveCourseMeetRoomConfig,
} from './liveCourseMeetLogic';

function createUser(overrides: Partial<UserProfile>): UserProfile {
  return {
    id: 'uid-test-1',
    fullName: 'Test Teilnehmer',
    email: 'student@example.com',
    targetLevel: 'B1',
    role: 'student',
    status: 'pending',
    createdAt: '2026-01-01T00:00:00.000Z',
    updatedAt: '2026-01-01T00:00:00.000Z',
    ...overrides,
  };
}

const SAMPLE_ROOM: LiveCourseMeetRoomConfig = {
  courseId: 'course-b1',
  meetUrl: 'https://meet.google.com/abc-defg-hij',
  nextSessionLabel: 'Di & Do · 19:00 Uhr (nach Absprache)',
  groupNote: 'Bitte 5 Minuten vorher beitreten und das PDF-Arbeitsblatt bereithalten.',
};

test('validateGoogleMeetUrl accepts valid HTTPS Google Meet links and empty string, and blocks unsafe URLs', () => {
  assert.equal(validateGoogleMeetUrl('').valid, true);
  assert.equal(validateGoogleMeetUrl('   ').normalizedUrl, '');

  const okRoom = validateGoogleMeetUrl('https://meet.google.com/abc-defg-hij');
  assert.equal(okRoom.valid, true);
  assert.equal(okRoom.normalizedUrl, 'https://meet.google.com/abc-defg-hij');

  const okLookup = validateGoogleMeetUrl('https://meet.google.com/lookup/gogermany-b1?authuser=0');
  assert.equal(okLookup.valid, true);

  // Security checks: block XSS protocols, non-HTTPS, and non-Meet hosts
  assert.equal(validateGoogleMeetUrl('javascript:alert(1)').valid, false);
  assert.equal(validateGoogleMeetUrl('data:text/html,<script>alert(1)</script>').valid, false);
  assert.equal(validateGoogleMeetUrl('http://meet.google.com/abc-defg-hij').valid, false);
  assert.equal(validateGoogleMeetUrl('https://evil.example.com/meet.google.com/abc').valid, false);
  assert.equal(validateGoogleMeetUrl('https://meet.google.com/').valid, false);
  assert.equal(getSafeExternalMeetHref('javascript:alert(1)'), null);
});

test('validateLiveCourseMeetDraft defaults empty nextSessionLabel to "nach Absprache" and enforces length caps', () => {
  const validDefault = validateLiveCourseMeetDraft({
    meetUrl: 'https://meet.google.com/xyz-uvwx-rst',
    nextSessionLabel: '   ',
    groupNote: '  Kapitel 3 vorbereiten  ',
  });

  assert.equal(validDefault.ok, true);
  assert.equal(validDefault.value?.nextSessionLabel, DEFAULT_NEXT_SESSION_LABEL);
  assert.equal(validDefault.value?.groupNote, 'Kapitel 3 vorbereiten');

  const tooLongNote = validateLiveCourseMeetDraft({
    meetUrl: '',
    nextSessionLabel: 'nach Absprache',
    groupNote: 'a'.repeat(601),
  });
  assert.equal(tooLongNote.ok, false);
  assert.ok(tooLongNote.errors.groupNote);
});

test('resolveCourseMeetAccessView hides meetUrl and groupNote completely for guests, pending, and blocked accounts', () => {
  const unapprovedUsers: Array<UserProfile | null> = [
    null,
    createUser({ status: 'pending' }),
    createUser({ status: 'paused' }),
    createUser({ status: 'rejected' }),
  ];

  for (const user of unapprovedUsers) {
    const view = resolveCourseMeetAccessView(user, SAMPLE_ROOM);
    assert.equal(view.canViewMeetLink, false);
    assert.equal(view.canEditMeetRoom, false);
    assert.equal(view.hasConfiguredLink, false);
    assert.equal(view.meetUrl, null);
    assert.equal(view.groupNote, '');
    assert.equal(view.lockedNoticeDe, LIVE_MEET_LOCKED_NOTICE.bodyDe);
    assert.equal(view.lockedNoticeAr, LIVE_MEET_LOCKED_NOTICE.bodyAr);
  }
});

test('resolveCourseMeetAccessView reveals Google Meet link, session label, and groupNote for approved students and admin', () => {
  const approvedStudent = createUser({ status: 'active' });
  const studentView = resolveCourseMeetAccessView(approvedStudent, SAMPLE_ROOM);

  assert.equal(studentView.canViewMeetLink, true);
  assert.equal(studentView.canEditMeetRoom, false);
  assert.equal(studentView.hasConfiguredLink, true);
  assert.equal(studentView.meetUrl, SAMPLE_ROOM.meetUrl);
  assert.equal(studentView.nextSessionLabel, SAMPLE_ROOM.nextSessionLabel);
  assert.equal(studentView.groupNote, SAMPLE_ROOM.groupNote);

  const adminUser = createUser({
    role: 'admin',
    firebaseRole: 'dozent',
    email: 'prof.khalid.de@gmail.com',
    status: 'active',
  });
  const adminView = resolveCourseMeetAccessView(adminUser, SAMPLE_ROOM);
  assert.equal(adminView.canViewMeetLink, true);
  assert.equal(adminView.canEditMeetRoom, true);
  assert.equal(adminView.meetUrl, SAMPLE_ROOM.meetUrl);
});

test('sanitizeStoredMeetRoom and countConfiguredMeetRooms ignore invalid URLs and default cleanly', () => {
  const sanitizedInvalid = sanitizeStoredMeetRoom('course-a1', {
    meetUrl: 'javascript:alert(1)',
    nextSessionLabel: '',
    groupNote: 'Test',
  });
  assert.equal(sanitizedInvalid.meetUrl, '');
  assert.equal(sanitizedInvalid.nextSessionLabel, DEFAULT_NEXT_SESSION_LABEL);

  const count = countConfiguredMeetRooms({
    'course-a1': sanitizedInvalid,
    'course-b1': SAMPLE_ROOM,
  });
  assert.equal(count, 1);
});

test('getDefaultLiveCourseMeetRooms loads all 8 editable live courses with bilingual schedule fallback', () => {
  const defaults = getDefaultLiveCourseMeetRooms();
  assert.equal(Object.keys(defaults).length, 8);
  assert.equal(defaults['course-a1'].nextSessionLabel, DEFAULT_NEXT_SESSION_LABEL);
  assert.equal(defaults['exam-goethe-oesd'].meetUrl, '');
  assert.equal(
    LIVE_MEET_LOCKED_NOTICE.bodyDe,
    'Der Google-Meet-Link wird nach deiner Anmeldung und Freischaltung durch Prof. Khalid hier sichtbar.'
  );
});

test('hasApprovedLiveCourseMeetAccess supports isApproved=true while blocking paused/rejected/deleted accounts', () => {
  const approvedByFlag = createUser({ status: 'pending', isApproved: true });
  assert.equal(hasApprovedLiveCourseMeetAccess(approvedByFlag), true);
  assert.equal(
    resolveCourseMeetAccessView(approvedByFlag, SAMPLE_ROOM).meetUrl,
    SAMPLE_ROOM.meetUrl
  );

  const pausedEvenWithFlag = createUser({ status: 'paused', isApproved: true });
  assert.equal(hasApprovedLiveCourseMeetAccess(pausedEvenWithFlag), false);
  assert.equal(
    resolveCourseMeetAccessView(pausedEvenWithFlag, SAMPLE_ROOM).meetUrl,
    null
  );

  const rejectedEvenWithFlag = createUser({
    status: 'rejected',
    isApproved: true,
  });
  assert.equal(hasApprovedLiveCourseMeetAccess(rejectedEvenWithFlag), false);
});
