import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  buildWelcomeWhatsAppRequestUrl,
  DEFAULT_WELCOME_POPUP_CONFIG,
  formatWelcomeTextWithName,
  shouldShowFirstLoginWelcomeModal,
  validateAndNormalizeWelcomePopupConfig,
} from './welcomePopupService';

describe('welcomePopupService', () => {
  it('replaces [Name] placeholder cleanly in German and Arabic titles with safe fallback', () => {
    assert.equal(
      formatWelcomeTextWithName(DEFAULT_WELCOME_POPUP_CONFIG.activeTitleDe, 'Youssef'),
      'Herzlich willkommen im Kurs, Youssef! Dein Zugang ist aktiv.'
    );
    assert.equal(
      formatWelcomeTextWithName(DEFAULT_WELCOME_POPUP_CONFIG.activeTitleAr, 'سارة'),
      'مرحباً بك في منصتنا يا سارة! تم تفعيل حسابك بنجاح.'
    );
    assert.equal(
      formatWelcomeTextWithName(DEFAULT_WELCOME_POPUP_CONFIG.pendingTitleDe, '   '),
      'Willkommen bei GoGermany, Teilnehmer! Deine Registrierung ist eingegangen.'
    );
  });

  it('builds a prefilled WhatsApp activation request URL including student name and email', () => {
    const url = buildWelcomeWhatsAppRequestUrl('+212 607-949632', {
      fullName: 'Amina Benali',
      email: 'amina@example.com',
    });
    assert.ok(url.startsWith('https://wa.me/212607949632?text='));
    const decoded = decodeURIComponent(url.split('?text=')[1]);
    assert.ok(decoded.includes('Amina Benali'));
    assert.ok(decoded.includes('amina@example.com'));
  });

  it('triggers first-login welcome modal strictly once for active or pending students only', () => {
    assert.equal(
      shouldShowFirstLoginWelcomeModal(
        { id: 'stu-1', role: 'student', status: 'active', welcomeSeen: false },
        false
      ),
      true
    );
    assert.equal(
      shouldShowFirstLoginWelcomeModal(
        { id: 'stu-2', role: 'student', status: 'pending' },
        false
      ),
      true
    );
    assert.equal(
      shouldShowFirstLoginWelcomeModal(
        { id: 'stu-3', role: 'student', status: 'active', welcomeSeen: true },
        false
      ),
      false
    );
    assert.equal(
      shouldShowFirstLoginWelcomeModal(
        { id: 'stu-4', role: 'student', status: 'pending', welcomeSeen: false },
        true
      ),
      false
    );
    assert.equal(
      shouldShowFirstLoginWelcomeModal(
        { id: 'admin-1', role: 'admin', status: 'active', welcomeSeen: false },
        false
      ),
      false
    );
    assert.equal(
      shouldShowFirstLoginWelcomeModal(
        { id: 'stu-5', role: 'student', status: 'paused', welcomeSeen: false },
        false
      ),
      false
    );
    assert.equal(shouldShowFirstLoginWelcomeModal(null, false), false);
  });

  it('validates blueprint constraints and rejects invalid WhatsApp numbers or empty titles', () => {
    const ok = validateAndNormalizeWelcomePopupConfig(DEFAULT_WELCOME_POPUP_CONFIG);
    assert.equal(ok.valid, true);

    const badWa = validateAndNormalizeWelcomePopupConfig({
      ...DEFAULT_WELCOME_POPUP_CONFIG,
      whatsappNumber: 'javascript:alert(1)',
    });
    assert.equal(badWa.valid, false);

    const badTitle = validateAndNormalizeWelcomePopupConfig({
      ...DEFAULT_WELCOME_POPUP_CONFIG,
      activeTitleDe: 'A',
    });
    assert.equal(badTitle.valid, false);
  });
});
