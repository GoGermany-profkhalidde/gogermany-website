import assert from 'node:assert/strict';
import test from 'node:test';
import { MAINTENANCE_MODE } from '../config/maintenanceConfig';
import {
  getMaintenanceTelegramHref,
  getMaintenanceWhatsAppHref,
  isMaintenanceAdminBypassUser,
  MAINTENANCE_COPY,
  shouldShowMaintenanceScreen,
} from './maintenanceGateLogic';

test('MAINTENANCE_MODE is disabled (false) so the platform is regularly accessible to all visitors', () => {
  assert.equal(typeof MAINTENANCE_MODE, 'boolean');
  assert.equal(MAINTENANCE_MODE, false);
});

test('shouldShowMaintenanceScreen gates guests and students when enabled, and bypasses completely for Admin/Dozent', () => {
  // Maintenance ON
  assert.equal(shouldShowMaintenanceScreen(true, null), true);
  assert.equal(
    shouldShowMaintenanceScreen(true, { role: 'student', firebaseRole: 'teilnehmer' }),
    true
  );
  assert.equal(
    shouldShowMaintenanceScreen(true, { role: 'admin', firebaseRole: 'dozent' }),
    false
  );
  assert.equal(
    shouldShowMaintenanceScreen(true, { role: 'admin' }),
    false
  );
  assert.equal(
    shouldShowMaintenanceScreen(true, { role: 'student', firebaseRole: 'dozent' }),
    false
  );

  // Maintenance OFF -> normal site for everyone
  assert.equal(shouldShowMaintenanceScreen(false, null), false);
  assert.equal(
    shouldShowMaintenanceScreen(false, { role: 'student', firebaseRole: 'teilnehmer' }),
    false
  );
  assert.equal(
    shouldShowMaintenanceScreen(false, { role: 'admin', firebaseRole: 'dozent' }),
    false
  );
});

test('isMaintenanceAdminBypassUser identifies only Admin/Dozent accounts', () => {
  assert.equal(isMaintenanceAdminBypassUser(null), false);
  assert.equal(isMaintenanceAdminBypassUser({ role: 'student' }), false);
  assert.equal(isMaintenanceAdminBypassUser({ role: 'admin' }), true);
  assert.equal(
    isMaintenanceAdminBypassUser({ role: 'student', firebaseRole: 'dozent' }),
    true
  );
});

test('MAINTENANCE_COPY and contact links match the requested German, Arabic, WhatsApp, TikTok, and Telegram details', () => {
  assert.equal(
    MAINTENANCE_COPY.bodyDe,
    'Wir bauen für euch um! gogermany.club wird gerade modernisiert und ist bald wieder mit neuen Online-Kursen, Einstufungstest und Prüfungsvorbereitung (A1–C2) für euch da.'
  );
  assert.equal(
    MAINTENANCE_COPY.bodyAr,
    'منصة GoGermany قيد التطوير حالياً! سنعود قريباً بحلة جديدة مع دروس مباشرة أونلاين، اختبار تحديد المستوى، والتحضير للامتحانات (A1–C2).'
  );
  assert.equal(
    MAINTENANCE_COPY.whatsappCtaDe,
    'Fragen? Schreib Prof. Khalid auf WhatsApp'
  );
  assert.equal(MAINTENANCE_COPY.tiktokHandle, '@prof.khalid.de');
  assert.equal(MAINTENANCE_COPY.tiktokUrl, 'https://www.tiktok.com/@prof.khalid.de');
  assert.match(getMaintenanceWhatsAppHref(), /^https:\/\/wa\.me\/212607949632\?text=/);
  assert.equal(getMaintenanceTelegramHref(), 'https://t.me/ProfKhalidde');
});
