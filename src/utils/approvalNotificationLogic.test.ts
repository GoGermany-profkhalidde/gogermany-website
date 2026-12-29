import assert from 'node:assert/strict';
import test from 'node:test';
import {
  buildApprovalNotificationContent,
  buildPendingApprovalWaitingMessage,
  hasStudentWhatsAppContact,
  isUsernameOnlyStudent,
  resolveAdminStudentNotificationState,
  resolveStudentUsername,
  shouldShowApprovalNotification,
  shouldTriggerApprovalNotificationOnAdminUpdate,
} from './approvalNotificationLogic';

test('resolveStudentUsername prefers loginIdentifier, then synthetic prefix, then fullName', () => {
  assert.equal(
    resolveStudentUsername({
      loginIdentifier: 'khadija22',
      fullName: 'Khadija Hassnaoui',
      email: 'khadija22@student.gogermany.club',
    }),
    'khadija22'
  );
  assert.equal(
    resolveStudentUsername({
      loginIdentifier: '',
      fullName: 'Youssef Benali',
      email: 'youssef99@student.gogermany.club',
    }),
    'youssef99'
  );
  assert.equal(
    resolveStudentUsername({
      loginIdentifier: '',
      fullName: 'Amina El Idrissi',
      email: 'amina@gmail.com',
    }),
    'Amina El Idrissi'
  );
});

test('isUsernameOnlyStudent distinguishes username-only from phone and real-email students', () => {
  assert.equal(
    isUsernameOnlyStudent({
      email: 'khadija22@student.gogermany.club',
      loginIdentifier: 'khadija22',
      phone: '',
    }),
    true
  );
  assert.equal(
    isUsernameOnlyStudent({
      email: '0612345678@student.gogermany.club',
      loginIdentifier: '0612345678',
      phone: '0612345678',
    }),
    false
  );
  assert.equal(
    isUsernameOnlyStudent({
      email: 'student@gmail.com',
      loginIdentifier: '',
      phone: '',
    }),
    false
  );
});

test('shouldShowApprovalNotification shows only for approved students with unread notification', () => {
  assert.equal(shouldShowApprovalNotification(null), false);
  assert.equal(
    shouldShowApprovalNotification({
      role: 'student',
      firebaseRole: 'teilnehmer',
      status: 'active',
      isApproved: true,
      approvalNotificationUnread: true,
    }),
    true
  );
  assert.equal(
    shouldShowApprovalNotification({
      role: 'student',
      firebaseRole: 'teilnehmer',
      status: 'active',
      isApproved: true,
      approvalNotificationUnread: false,
    }),
    false
  );
  assert.equal(
    shouldShowApprovalNotification({
      role: 'student',
      firebaseRole: 'teilnehmer',
      status: 'pending',
      isApproved: false,
      approvalNotificationUnread: true,
    }),
    false
  );
  assert.equal(
    shouldShowApprovalNotification({
      role: 'admin',
      firebaseRole: 'dozent',
      status: 'active',
      isApproved: true,
      approvalNotificationUnread: true,
    }),
    false
  );
});

test('buildApprovalNotificationContent generates exact German and Arabic texts with username', () => {
  const content = buildApprovalNotificationContent({
    loginIdentifier: 'khadija22',
    fullName: 'Khadija Hassnaoui',
    email: 'khadija22@student.gogermany.club',
  });
  assert.equal(content.username, 'khadija22');
  assert.equal(content.badgeLabel, 'Account freigeschaltet ✓');
  assert.equal(content.dismissLabel, 'Verstanden / تم الفهم');
  assert.equal(
    content.message.de,
    'Hallo khadija22! Dein Account auf gogermany.club wurde freigeschaltet. Du kannst ab sofort alle Bereiche (Deutsch-Lernzentrum A1–C2, Prüfungszentrum & Deutschland-Zentrum) nutzen. Viel Erfolg beim Lernen! – Prof. Khalid'
  );
  assert.equal(
    content.message.ar,
    'مرحباً khadija22! تم تفعيل حسابك على منصة gogermany.club بنجاح. يمكنك الآن الدخول والاستفادة من جميع الأقسام والدروس والامتحانات. بالتوفيق! – الأستاذ خالد'
  );
});

test('buildPendingApprovalWaitingMessage generates exact German and Arabic waiting copy', () => {
  const msg = buildPendingApprovalWaitingMessage('khadija22');
  assert.equal(
    msg.de,
    'Dein Account (khadija22) wartet auf die Freischaltung durch Prof. Khalid. Logge dich später einfach wieder mit deinem Namen ein – du erhältst hier direkt die Bestätigung.'
  );
  assert.equal(
    msg.ar,
    'حسابك (khadija22) في انتظار التفعيل من طرف الأستاذ خالد. أعد تسجيل الدخول باسمك لاحقاً وستظهر لك رسالة التفعيل هنا مباشرة.'
  );
});

test('resolveAdminStudentNotificationState selects WhatsApp when phone exists and In-App when username-only', () => {
  const withPhone = resolveAdminStudentNotificationState({
    email: '0612345678@student.gogermany.club',
    loginIdentifier: '0612345678',
    phone: '0612345678',
    fullName: 'Karim',
    targetLevel: 'B1',
    status: 'active',
    isApproved: true,
    approvalNotificationUnread: true,
  });
  assert.equal(withPhone.channel, 'whatsapp');
  if (withPhone.channel === 'whatsapp') {
    assert.equal(withPhone.badgeLabel, 'Per WhatsApp benachrichtigen');
    assert.ok(withPhone.whatsappHref.startsWith('https://wa.me/212612345678'));
  }
  assert.equal(
    hasStudentWhatsAppContact({
      email: '0612345678@student.gogermany.club',
      loginIdentifier: '0612345678',
      phone: '0612345678',
    }),
    true
  );

  const usernameOnlyUnread = resolveAdminStudentNotificationState({
    email: 'khadija22@student.gogermany.club',
    loginIdentifier: 'khadija22',
    fullName: 'Khadija',
    targetLevel: 'A2',
    status: 'active',
    isApproved: true,
    approvalNotificationUnread: true,
  });
  assert.equal(usernameOnlyUnread.channel, 'in_app');
  if (usernameOnlyUnread.channel === 'in_app') {
    assert.equal(
      usernameOnlyUnread.badgeLabel,
      'In-App-Benachrichtigung beim nächsten Login aktiv'
    );
    assert.equal(usernameOnlyUnread.isUnread, true);
  }

  const usernameOnlyConfirmed = resolveAdminStudentNotificationState({
    email: 'khadija22@student.gogermany.club',
    loginIdentifier: 'khadija22',
    fullName: 'Khadija',
    targetLevel: 'A2',
    status: 'active',
    isApproved: true,
    approvalNotificationUnread: false,
  });
  assert.equal(usernameOnlyConfirmed.channel, 'in_app');
  if (usernameOnlyConfirmed.channel === 'in_app') {
    assert.equal(usernameOnlyConfirmed.isUnread, false);
    assert.match(usernameOnlyConfirmed.statusLabel, /bestätigt/);
  }
});

test('shouldTriggerApprovalNotificationOnAdminUpdate triggers only on transition to active', () => {
  assert.equal(
    shouldTriggerApprovalNotificationOnAdminUpdate({
      previousStatus: 'pending',
      nextStatus: 'active',
    }),
    true
  );
  assert.equal(
    shouldTriggerApprovalNotificationOnAdminUpdate({
      previousStatus: 'paused',
      nextStatus: 'active',
    }),
    true
  );
  assert.equal(
    shouldTriggerApprovalNotificationOnAdminUpdate({
      previousStatus: 'active',
      nextStatus: 'active',
    }),
    false
  );
  assert.equal(
    shouldTriggerApprovalNotificationOnAdminUpdate({
      previousStatus: 'pending',
      nextStatus: 'rejected',
    }),
    false
  );
});
