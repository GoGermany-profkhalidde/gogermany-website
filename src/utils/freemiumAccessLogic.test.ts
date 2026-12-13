import assert from 'node:assert/strict';
import test from 'node:test';
import type { UserProfile } from '../types/account';
import {
  buildFreemiumWhatsAppHref,
  canPrintOutsideDozentenStudio,
  canUseRandomSetButton,
  FREEMIUM_WHATSAPP_MESSAGE,
  isDirectUrlAllowedForUser,
  isIndexLockedByFlags,
  isItemNumberLocked,
  isLocked,
} from './freemiumAccessLogic';

const BASE_USER: UserProfile = {
  id: 'u-1',
  email: 'student@example.com',
  fullName: 'Amina Test',
  targetLevel: 'B2',
  role: 'student',
  firebaseRole: 'teilnehmer',
  status: 'active',
  createdAt: '2026-01-01T00:00:00.000Z',
  updatedAt: '2026-01-01T00:00:00.000Z',
};

const ADMIN_USER: UserProfile = {
  ...BASE_USER,
  id: 'admin-khalid',
  email: 'prof.khalid.de@gmail.com',
  fullName: 'Prof. Khalid',
  role: 'admin',
  firebaseRole: 'dozent',
  status: 'active',
};

const APPROVED_STUDENT: UserProfile = {
  ...BASE_USER,
  status: 'active',
};

const PENDING_STUDENT: UserProfile = {
  ...BASE_USER,
  id: 'u-pending',
  status: 'pending',
};

const BLOCKED_STUDENT: UserProfile = {
  ...BASE_USER,
  id: 'u-blocked',
  status: 'paused',
};

test('Admin (Prof. Khalid) has unrestricted access to every module and Dozenten-Studio', () => {
  assert.equal(isLocked('b1-telc-spezial', 0, ADMIN_USER), false);
  assert.equal(isLocked('b1-telc-spezial', 20, ADMIN_USER), false);
  assert.equal(isLocked('b2-telc-masterclass', 62, ADMIN_USER), false);
  assert.equal(isLocked('b2-spezial-training', 14, ADMIN_USER), false);
  assert.equal(isLocked('telc-a2', 4, ADMIN_USER), false);
  assert.equal(isLocked('dozenten-studio', 0, ADMIN_USER), false);
  assert.equal(isLocked('admin', 0, ADMIN_USER), false);
});

test('Approved Firestore participants have full access to all exam modules but NOT Dozenten-Studio', () => {
  assert.equal(isLocked('b1-telc-spezial', 0, APPROVED_STUDENT), false);
  assert.equal(isLocked('b1-telc-spezial', 23, APPROVED_STUDENT), false);
  assert.equal(isLocked('b2-telc-masterclass', 70, APPROVED_STUDENT), false);
  assert.equal(isLocked('b2-masterclass-schreiben', 62, APPROVED_STUDENT), false);
  assert.equal(isLocked('b2-spezial-training', 10, APPROVED_STUDENT), false);
  assert.equal(isLocked('telc-a2', 3, APPROVED_STUDENT), false);
  assert.equal(isLocked('dozenten-studio', 0, APPROVED_STUDENT), true);
  assert.equal(isLocked('admin', 0, APPROVED_STUDENT), true);
});

test('Guests and pending users may sample strictly index 0 (Set 01 / Thema 01) and are locked from Nr. 02 onward', () => {
  for (const user of [null, undefined, PENDING_STUDENT]) {
    assert.equal(isLocked('b1-telc-spezial', 0, user), false);
    assert.equal(isLocked('b1-lesen-t1', 0, user), false);
    assert.equal(isLocked('b2-telc-masterclass', 0, user), false);
    assert.equal(isLocked('b2-masterclass-schreiben', 0, user), false);
    assert.equal(isLocked('b2-spezial-training', 0, user), false);
    assert.equal(isLocked('telc-a2', 0, user), false);

    // Nr. 02 onward is locked
    assert.equal(isLocked('b1-telc-spezial', 1, user), true);
    assert.equal(isLocked('b2-telc-masterclass', 1, user), true);
    assert.equal(isLocked('b2-masterclass-schreiben', 1, user), true);
    assert.equal(isLocked('b2-spezial-training', 1, user), true);
    assert.equal(isLocked('telc-a2', 1, user), true);

    // Negative / NaN / float indices are rejected safely
    assert.equal(isLocked('b1-telc-spezial', -1, user), true);
    assert.equal(isLocked('b1-telc-spezial', Number.NaN, user), true);
    assert.equal(isLocked('b1-telc-spezial', 0.5, user), true);

    // Dozenten-Studio is always locked
    assert.equal(isLocked('dozenten-studio', 0, user), true);
    assert.equal(isLocked('admin', 0, user), true);
  }
});

test('Blocked accounts are locked everywhere including index 0', () => {
  assert.equal(isLocked('b1-telc-spezial', 0, BLOCKED_STUDENT), true);
  assert.equal(isLocked('b2-telc-masterclass', 0, BLOCKED_STUDENT), true);
  assert.equal(isLocked('dozenten-studio', 0, BLOCKED_STUDENT), true);
});

test('1-based helper and flag helper mirror isLocked consistently', () => {
  assert.equal(isItemNumberLocked('b2-telc-masterclass', 1, null), false);
  assert.equal(isItemNumberLocked('b2-telc-masterclass', 2, null), true);
  assert.equal(isItemNumberLocked('b2-telc-masterclass', 0, null), true);
  assert.equal(isItemNumberLocked('b2-telc-masterclass', 2, APPROVED_STUDENT), false);

  assert.equal(isIndexLockedByFlags('b2-telc-masterclass', 0, false, false), false);
  assert.equal(isIndexLockedByFlags('b2-telc-masterclass', 1, false, false), true);
  assert.equal(isIndexLockedByFlags('b2-telc-masterclass', 5, true, false), false);
  assert.equal(isIndexLockedByFlags('dozenten-studio', 0, true, false), true);
  assert.equal(isIndexLockedByFlags('dozenten-studio', 0, false, true), false);
});

test('Random set button and outside print guard enforce Freemium security', () => {
  assert.equal(canUseRandomSetButton(false, false), false);
  assert.equal(canUseRandomSetButton(true, false), true);
  assert.equal(canUseRandomSetButton(false, true), true);

  assert.equal(canPrintOutsideDozentenStudio(null), false);
  assert.equal(canPrintOutsideDozentenStudio(PENDING_STUDENT), false);
  assert.equal(canPrintOutsideDozentenStudio(APPROVED_STUDENT), false);
  assert.equal(canPrintOutsideDozentenStudio(ADMIN_USER), true);
});

test('Direct URL parameter guard blocks Dozenten-Studio and locked set bypasses for guests', () => {
  assert.equal(
    isDirectUrlAllowedForUser(new URLSearchParams('view=dozenten-studio'), null).allowed,
    false
  );
  assert.equal(
    isDirectUrlAllowedForUser(new URLSearchParams('view=dozenten-studio'), APPROVED_STUDENT)
      .allowed,
    false
  );
  assert.equal(
    isDirectUrlAllowedForUser(new URLSearchParams('view=dozenten-studio'), ADMIN_USER).allowed,
    true
  );
  assert.equal(
    isDirectUrlAllowedForUser(new URLSearchParams('set=2'), null).allowed,
    false
  );
  assert.equal(
    isDirectUrlAllowedForUser(new URLSearchParams('topic=5'), PENDING_STUDENT).allowed,
    false
  );
  assert.equal(
    isDirectUrlAllowedForUser(new URLSearchParams('set=1'), null).allowed,
    true
  );
  assert.equal(
    isDirectUrlAllowedForUser(new URLSearchParams('set=2'), APPROVED_STUDENT).allowed,
    true
  );
});

test('WhatsApp activation link encodes exact prefilled message for Prof. Khalid', () => {
  const href = buildFreemiumWhatsAppHref();
  assert.ok(href.startsWith('https://wa.me/212607949632?text='));
  const decoded = decodeURIComponent(href.split('?text=')[1]);
  assert.equal(decoded, FREEMIUM_WHATSAPP_MESSAGE);
});
