import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  GUEST_DIRECT_LINK_GATE_AR,
  GUEST_DIRECT_LINK_GATE_DE,
  GUEST_DIRECT_LINK_LOGIN_BTN_DE,
  GUEST_DIRECT_LINK_REGISTER_BTN_DE,
  PLACEMENT_RESULT_REGISTER_CTA_DE,
  clearPendingDirectLinkRedirect,
  consumePendingDirectLinkRedirect,
  getDirectLinkAreaLabel,
  loadPendingDirectLinkRedirect,
  resolveCanonicalDirectLinkRedirect,
  savePendingDirectLinkRedirect,
  shouldGateDirectLinkForGuest,
  type KeyValueStorageLike,
} from './guestDirectLinkWelcomeLogic';

function createMemoryStorage(): KeyValueStorageLike {
  const map = new Map<string, string>();
  return {
    getItem: (key) => map.get(key) ?? null,
    setItem: (key, value) => {
      map.set(key, value);
    },
    removeItem: (key) => {
      map.delete(key);
    },
  };
}

describe('guestDirectLinkWelcomeLogic (GoGermany 3-tile freemium access model)', () => {
  it('exposes the exact German and Arabic welcoming copy and button labels', () => {
    assert.equal(
      GUEST_DIRECT_LINK_GATE_DE,
      'Willkommen bei GoGermany! 👋 Alle Übungen, Prüfungstrainings und Materialien hier sind komplett kostenlos. Registriere dich kurz gratis, um sofort loszulegen.'
    );
    assert.equal(
      GUEST_DIRECT_LINK_GATE_AR,
      'مرحباً بك في GoGermany! 👋 جميع التمارين والتدريبات والمواد التعليمية هنا مجانية بالكامل. سجّل حسابك مجاناً في ثوانٍ وابدأ فوراً.'
    );
    assert.equal(
      PLACEMENT_RESULT_REGISTER_CTA_DE,
      'Möchtest du deinen Lernfortschritt speichern und alle kostenlosen Übungen nutzen? Registriere dich jetzt gratis bei GoGermany!'
    );
    assert.equal(GUEST_DIRECT_LINK_REGISTER_BTN_DE, 'Kostenlos registrieren');
    assert.equal(GUEST_DIRECT_LINK_LOGIN_BTN_DE, 'Anmelden');
  });

  it('keeps home (/), Einstufungstest (/einstufungstest), Online-Kurse (/online-lernen), and Self-Study overview (/selber-lernen) 100% open without login', () => {
    const openGuestCases: Array<{ pathname: string; search?: string; hash?: string }> = [
      { pathname: '/' },
      { pathname: '/einstufungstest' },
      { pathname: '/', search: '?view=einstufungstest' },
      { pathname: '/', hash: '#/einstufungstest' },
      { pathname: '/online-lernen' },
      { pathname: '/', search: '?view=online-lernen' },
      { pathname: '/', hash: '#/online-lernen' },
      { pathname: '/selber-lernen' },
      { pathname: '/', search: '?view=selber-lernen' },
      { pathname: '/', hash: '#/selber-lernen' },
      { pathname: '/lehrbuch' },
      { pathname: '/', search: '?view=lehrbuch' },
      { pathname: '/', hash: '#/lehrbuch' },
      { pathname: '/leseprobe' },
      { pathname: '/leseprobe-a1' },
      { pathname: '/pruefungen/oesd/b1' },
      { pathname: '/pruefungen/oesd/b1/lesen' },
      { pathname: '/pruefungen/oesd/b2' },
      { pathname: '/pruefungen/oesd/b2/hoeren' },
    ];

    for (const testCase of openGuestCases) {
      assert.equal(
        shouldGateDirectLinkForGuest({
          isLoggedIn: false,
          pathname: testCase.pathname,
          search: testCase.search,
          hash: testCase.hash,
        }),
        false,
        `Open freemium page must NOT be gated: ${JSON.stringify(testCase)}`
      );
    }
  });

  it('never gates any self-study content area once the user is logged in', () => {
    const routes = [
      '/deutsch-lernen',
      '/deutsch-lernen/b1',
      '/pruefungen',
      '/pruefungen/telc/b2',
      '/pruefungen/telc-b1-spezial',
      '/selber-lernen/ausbildung-studio',
      '/selber-lernen/muendlicher-pruefer',
      '/leseprobe',
      '/leseprobe-a1',
    ];
    for (const pathname of routes) {
      assert.equal(
        shouldGateDirectLinkForGuest({
          isLoggedIn: true,
          pathname,
          search: '',
          hash: '',
        }),
        false,
        `Logged-in user should not be gated on ${pathname}`
      );
    }
  });

  it('gates all concrete self-study content and exercise areas for logged-out guests', () => {
    const gatedGuestCases: Array<{ pathname: string; search?: string; hash?: string }> = [
      { pathname: '/deutsch-lernen' },
      { pathname: '/deutsch-lernen/a1' },
      { pathname: '/deutsch-lernen/c1' },
      { pathname: '/pruefungen' },
      { pathname: '/pruefungen/b2' },
      { pathname: '/pruefungen/telc/b2' },
      { pathname: '/pruefungen/telc/b2/lesen' },
      { pathname: '/pruefungen/telc-b1-spezial' },
      { pathname: '/pruefungen/telc-b2-spezial' },
      { pathname: '/pruefungen/telc-b2-schreiben' },
      { pathname: '/pruefungen/telc-b2-spezial-2' },
      { pathname: '/selber-lernen/ausbildung-studio' },
      { pathname: '/selber-lernen/muendlicher-pruefer' },
      { pathname: '/', search: '?view=pruefungen&level=b2&provider=telc' },
      { pathname: '/', hash: '#/deutsch-lernen/b1' },
    ];

    for (const testCase of gatedGuestCases) {
      assert.equal(
        shouldGateDirectLinkForGuest({
          isLoggedIn: false,
          pathname: testCase.pathname,
          search: testCase.search,
          hash: testCase.hash,
        }),
        true,
        `Guest must be gated on concrete self-study content: ${JSON.stringify(testCase)}`
      );
    }
  });

  it('does not treat protected admin/studio routes as public self-study gates', () => {
    assert.equal(
      shouldGateDirectLinkForGuest({
        isLoggedIn: false,
        pathname: '/admin',
      }),
      false
    );
    assert.equal(
      shouldGateDirectLinkForGuest({
        isLoggedIn: false,
        pathname: '/',
        search: '?view=dozenten-studio',
      }),
      false
    );
  });

  it('resolves canonical redirect paths only for gated self-study content areas', () => {
    assert.equal(resolveCanonicalDirectLinkRedirect('/'), null);
    assert.equal(resolveCanonicalDirectLinkRedirect('/einstufungstest'), null);
    assert.equal(resolveCanonicalDirectLinkRedirect('/online-lernen'), null);
    assert.equal(resolveCanonicalDirectLinkRedirect('/selber-lernen'), null);
    assert.equal(resolveCanonicalDirectLinkRedirect('/lehrbuch'), null);
    assert.equal(resolveCanonicalDirectLinkRedirect('/leseprobe'), null);
    assert.equal(resolveCanonicalDirectLinkRedirect('/leseprobe-a1'), null);
    assert.equal(resolveCanonicalDirectLinkRedirect('/admin'), null);

    assert.equal(resolveCanonicalDirectLinkRedirect('/deutsch-lernen/b1'), '/deutsch-lernen/b1');
    assert.equal(
      resolveCanonicalDirectLinkRedirect('/', '', '#/deutsch-lernen/a2'),
      '/deutsch-lernen/a2'
    );
    assert.equal(
      resolveCanonicalDirectLinkRedirect('/pruefungen/telc/b2/lesen'),
      '/pruefungen/telc/b2/lesen'
    );
    assert.equal(
      resolveCanonicalDirectLinkRedirect('/selber-lernen/ausbildung-studio'),
      '/selber-lernen/ausbildung-studio'
    );
    assert.equal(
      resolveCanonicalDirectLinkRedirect('/selber-lernen/muendlicher-pruefer'),
      '/selber-lernen/muendlicher-pruefer'
    );
  });

  it('persists, loads, consumes, and expires pending self-study redirects cleanly', () => {
    const sessionStore = createMemoryStorage();
    const localStore = createMemoryStorage();
    const stores = [sessionStore, localStore];
    const t0 = 1_700_000_000_000;

    // Open pages & protected routes are not stored as gated redirects
    assert.equal(savePendingDirectLinkRedirect('/', stores, t0), null);
    assert.equal(savePendingDirectLinkRedirect('/einstufungstest', stores, t0), null);
    assert.equal(savePendingDirectLinkRedirect('/online-lernen', stores, t0), null);
    assert.equal(savePendingDirectLinkRedirect('/selber-lernen', stores, t0), null);
    assert.equal(savePendingDirectLinkRedirect('/admin', stores, t0), null);

    // Gated self-study content routes persist and survive sessionStorage reset via localStorage
    assert.equal(
      savePendingDirectLinkRedirect('/pruefungen/telc/b2', stores, t0),
      '/pruefungen/telc/b2'
    );
    assert.equal(loadPendingDirectLinkRedirect(stores, t0 + 1000), '/pruefungen/telc/b2');

    sessionStore.removeItem('gogermany-pending-direct-link-redirect-v1');
    assert.equal(loadPendingDirectLinkRedirect(stores, t0 + 2000), '/pruefungen/telc/b2');

    // Consume returns path and clears all stores
    assert.equal(consumePendingDirectLinkRedirect(stores, t0 + 3000), '/pruefungen/telc/b2');
    assert.equal(loadPendingDirectLinkRedirect(stores, t0 + 4000), null);

    // Expired entries (> 15 min) return null
    savePendingDirectLinkRedirect('/deutsch-lernen/b1', stores, t0);
    assert.equal(loadPendingDirectLinkRedirect(stores, t0 + 20 * 60 * 1000), null);

    // Explicit clear removes saved redirect
    savePendingDirectLinkRedirect('/selber-lernen/muendlicher-pruefer', stores, t0);
    clearPendingDirectLinkRedirect(stores);
    assert.equal(loadPendingDirectLinkRedirect(stores, t0 + 500), null);
  });

  it('provides friendly bilingual area labels for all self-study areas', () => {
    assert.equal(
      getDirectLinkAreaLabel('/pruefungen/telc/b2/lesen').de,
      'telc B2 · Lesen'
    );
    assert.equal(
      getDirectLinkAreaLabel('/selber-lernen/ausbildung-studio').de,
      'Ausbildung & Bewerbungs-Studio'
    );
    assert.equal(
      getDirectLinkAreaLabel('/selber-lernen/muendlicher-pruefer').de,
      'KI-Prüfer (Mündlich telc)'
    );
  });
});
