import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  GUEST_DIRECT_LINK_GATE_AR,
  GUEST_DIRECT_LINK_GATE_DE,
  GUEST_DIRECT_LINK_LOGIN_BTN_DE,
  GUEST_DIRECT_LINK_REGISTER_BTN_DE,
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

describe('guestDirectLinkWelcomeLogic (mandatory gate & post-auth redirect)', () => {
  it('exposes the exact German and Arabic welcoming copy and button labels', () => {
    assert.equal(
      GUEST_DIRECT_LINK_GATE_DE,
      'Willkommen bei GoGermany! 👋 Schön, dass du da bist. Registriere dich jetzt kostenlos, um Zugang zu allen Übungen, dem Einstufungstest (A1–B2) und unseren umfangreichen Lernmaterialien zu erhalten.'
    );
    assert.equal(
      GUEST_DIRECT_LINK_GATE_AR,
      'مرحباً بك في GoGermany! 👋 سجّل حسابك مجاناً الآن للاستفادة الكاملة من التمارين واختبار تحديد المستوى والمحتوى التعليمي الغني.'
    );
    assert.equal(GUEST_DIRECT_LINK_REGISTER_BTN_DE, 'Kostenlos registrieren');
    assert.equal(GUEST_DIRECT_LINK_LOGIN_BTN_DE, 'Anmelden');
  });

  it('never gates the home start page (/) for guests', () => {
    assert.equal(
      shouldGateDirectLinkForGuest({
        isLoggedIn: false,
        pathname: '/',
        search: '',
        hash: '',
      }),
      false
    );
  });

  it('never gates any direct link once the user is logged in', () => {
    const routes = [
      '/einstufungstest',
      '/online-lernen',
      '/selber-lernen',
      '/deutsch-lernen/b1',
      '/pruefungen/telc/b2',
      '/pruefungen/telc-b1-spezial',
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

  it('gates all non-home public direct links (paths, query params, and hashes) for guests', () => {
    const guestCases: Array<{ pathname: string; search?: string; hash?: string }> = [
      { pathname: '/einstufungstest' },
      { pathname: '/', search: '?view=einstufungstest' },
      { pathname: '/', hash: '#/einstufungstest' },
      { pathname: '/online-lernen' },
      { pathname: '/selber-lernen' },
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
      { pathname: '/leseprobe' },
      { pathname: '/leseprobe-a1' },
    ];

    for (const testCase of guestCases) {
      assert.equal(
        shouldGateDirectLinkForGuest({
          isLoggedIn: false,
          pathname: testCase.pathname,
          search: testCase.search,
          hash: testCase.hash,
        }),
        true,
        `Guest must be gated on ${JSON.stringify(testCase)}`
      );
    }
  });

  it('does not treat protected admin/studio routes as public direct-link gates', () => {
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

  it('resolves canonical redirect paths for clean URLs, query params, and hash links', () => {
    assert.equal(resolveCanonicalDirectLinkRedirect('/einstufungstest'), '/einstufungstest');
    assert.equal(
      resolveCanonicalDirectLinkRedirect('/', '?view=einstufungstest'),
      '/einstufungstest'
    );
    assert.equal(
      resolveCanonicalDirectLinkRedirect('/', '', '#/online-lernen'),
      '/online-lernen'
    );
    assert.equal(
      resolveCanonicalDirectLinkRedirect('/pruefungen/telc/b2/lesen'),
      '/pruefungen/telc/b2/lesen'
    );
    assert.equal(resolveCanonicalDirectLinkRedirect('/leseprobe'), '/leseprobe');
    assert.equal(resolveCanonicalDirectLinkRedirect('/'), null);
    assert.equal(resolveCanonicalDirectLinkRedirect('/admin'), null);
  });

  it('persists, loads, consumes, and expires pending direct-link redirects cleanly', () => {
    const sessionStore = createMemoryStorage();
    const localStore = createMemoryStorage();
    const stores = [sessionStore, localStore];
    const t0 = 1_700_000_000_000;

    // Saving '/' or protected routes is ignored
    assert.equal(savePendingDirectLinkRedirect('/', stores, t0), null);
    assert.equal(savePendingDirectLinkRedirect('/admin', stores, t0), null);

    // Saving a valid direct link stores canonical path
    assert.equal(
      savePendingDirectLinkRedirect('/einstufungstest', stores, t0),
      '/einstufungstest'
    );
    assert.equal(loadPendingDirectLinkRedirect(stores, t0 + 1000), '/einstufungstest');

    // Surviving when sessionStorage is cleared (e.g. OAuth cross-tab) via localStorage fallback
    sessionStore.removeItem('gogermany-pending-direct-link-redirect-v1');
    assert.equal(loadPendingDirectLinkRedirect(stores, t0 + 2000), '/einstufungstest');

    // Consume returns path and clears all stores
    assert.equal(consumePendingDirectLinkRedirect(stores, t0 + 3000), '/einstufungstest');
    assert.equal(loadPendingDirectLinkRedirect(stores, t0 + 4000), null);

    // Expired entries (> 15 min) return null
    savePendingDirectLinkRedirect('/online-lernen', stores, t0);
    assert.equal(loadPendingDirectLinkRedirect(stores, t0 + 20 * 60 * 1000), null);

    // Explicit clear removes saved redirect
    savePendingDirectLinkRedirect('/selber-lernen', stores, t0);
    clearPendingDirectLinkRedirect(stores);
    assert.equal(loadPendingDirectLinkRedirect(stores, t0 + 500), null);
  });

  it('provides friendly bilingual area labels for direct links', () => {
    assert.equal(
      getDirectLinkAreaLabel('/einstufungstest').de,
      'Einstufungstest Deutsch (A1–B2)'
    );
    assert.equal(
      getDirectLinkAreaLabel('/pruefungen/telc/b2/lesen').de,
      'telc B2 · Lesen'
    );
    assert.equal(
      getDirectLinkAreaLabel('/online-lernen').de,
      'Deutsch online lernen · Live-Kurse'
    );
  });
});
