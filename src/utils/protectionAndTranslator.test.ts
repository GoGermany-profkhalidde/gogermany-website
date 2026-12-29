import assert from 'node:assert/strict';
import test from 'node:test';
import {
  COPYRIGHT_WARNING_AR,
  COPYRIGHT_WARNING_DE,
  WATERMARK_TEXT,
  evaluateProtectedKeyEvent,
  isEditableElementTarget,
  shouldBypassContentProtection,
} from './contentProtectionLogic';

test('evaluateProtectedKeyEvent blocks copy, cut, save, print, source, F12, and PrintScreen accurately', () => {
  assert.deepEqual(
    evaluateProtectedKeyEvent({ key: 'c', ctrlKey: true, metaKey: false, shiftKey: false }),
    { blocked: true, reason: 'copy', triggerBlurOverlay: false }
  );
  assert.deepEqual(
    evaluateProtectedKeyEvent({ key: 'x', ctrlKey: true, metaKey: false, shiftKey: false }),
    { blocked: true, reason: 'cut', triggerBlurOverlay: false }
  );
  assert.deepEqual(
    evaluateProtectedKeyEvent({ key: 'u', ctrlKey: true, metaKey: false, shiftKey: false }),
    { blocked: true, reason: 'source', triggerBlurOverlay: false }
  );
  assert.deepEqual(
    evaluateProtectedKeyEvent({ key: 's', ctrlKey: true, metaKey: false, shiftKey: false }),
    { blocked: true, reason: 'save', triggerBlurOverlay: false }
  );
  assert.deepEqual(
    evaluateProtectedKeyEvent({ key: 'p', ctrlKey: true, metaKey: false, shiftKey: false }),
    { blocked: true, reason: 'print', triggerBlurOverlay: true }
  );
  assert.deepEqual(
    evaluateProtectedKeyEvent({ key: 'F12', ctrlKey: false, metaKey: false, shiftKey: false }),
    { blocked: true, reason: 'devtools', triggerBlurOverlay: false }
  );
  assert.deepEqual(
    evaluateProtectedKeyEvent({ key: 'PrintScreen', ctrlKey: false, metaKey: false, shiftKey: false }),
    { blocked: true, reason: 'screenshot', triggerBlurOverlay: true }
  );

  // Normal typing must NOT be blocked
  assert.equal(
    evaluateProtectedKeyEvent({ key: 'a', ctrlKey: false, metaKey: false, shiftKey: false }).blocked,
    false
  );
  assert.equal(isEditableElementTarget('INPUT'), true);
  assert.equal(isEditableElementTarget('TEXTAREA'), true);
  assert.equal(isEditableElementTarget('DIV'), false);
  assert.equal(isEditableElementTarget('P'), false);
  assert.ok(COPYRIGHT_WARNING_DE.includes('GoGermany'));
  assert.ok(COPYRIGHT_WARNING_AR.includes('GoGermany'));
  assert.ok(WATERMARK_TEXT.includes('Prof. Khalid'));
});

test('shouldBypassContentProtection exempts Prof. Khalid Admin and keeps guests & students protected', () => {
  assert.equal(shouldBypassContentProtection(null), false);
  assert.equal(shouldBypassContentProtection(undefined), false);
  assert.equal(
    shouldBypassContentProtection({
      role: 'student',
      firebaseRole: 'schueler',
      email: 'khadija@student.gogermany.club',
    }),
    false
  );
  assert.equal(
    shouldBypassContentProtection({
      role: 'admin',
      firebaseRole: 'dozent',
      email: 'prof.khalid.de@gmail.com',
    }),
    true
  );
  assert.equal(
    shouldBypassContentProtection({
      role: 'admin',
      email: 'other@example.com',
    }),
    true
  );
  assert.equal(
    shouldBypassContentProtection({
      role: 'student',
      firebaseRole: 'dozent',
      email: 'other@example.com',
    }),
    true
  );
  assert.equal(
    shouldBypassContentProtection({
      role: 'student',
      email: 'Prof.Khalid.DE@gmail.com',
    }),
    true
  );
});
