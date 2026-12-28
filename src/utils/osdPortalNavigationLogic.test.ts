import assert from 'node:assert/strict';
import test from 'node:test';
import type { UserProfile } from '../types/account';
import {
  getOsdDetailSpec,
  getOsdSidebarLevelGroups,
  HOME_OFFICIAL_EXAM_CARDS,
  isQuickBadgeInteractive,
  NIVEAU_QUICK_BADGES,
  parseOsdSelectionFromSearch,
  PRIMARY_NAV_ITEMS,
  resolveActivePrimaryNavId,
  resolveActiveQuickBadgeId,
  searchGlobalPortalCatalog,
  serializeOsdSelectionToPath,
} from './osdPortalNavigationLogic';

const guestUser: UserProfile | null = null;

const adminUser: UserProfile = {
  id: 'admin-1',
  fullName: 'Prof. Khalid',
  email: 'prof.khalid.de@gmail.com',
  targetLevel: 'C2',
  role: 'admin',
  firebaseRole: 'dozent',
  status: 'active',
  allowedLevels: ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'],
  createdAt: '2026-12-01T00:00:00.000Z',
  updatedAt: '2026-12-01T00:00:00.000Z',
};

test('Top micro-bar exposes exact colored badges (EST, A1, A2, B1, B2, C1, C2, Ausbildung) with C1/C2 unlock gating', () => {
  assert.deepEqual(
    NIVEAU_QUICK_BADGES.map((b) => b.id),
    ['est', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2', 'ausbildung-studio']
  );

  const c1 = NIVEAU_QUICK_BADGES.find((b) => b.id === 'C1')!;
  const c2 = NIVEAU_QUICK_BADGES.find((b) => b.id === 'C2')!;
  const b1 = NIVEAU_QUICK_BADGES.find((b) => b.id === 'B1')!;

  assert.equal(isQuickBadgeInteractive(b1, guestUser), true);
  assert.equal(isQuickBadgeInteractive(c1, guestUser), false);
  assert.equal(isQuickBadgeInteractive(c2, guestUser), false);
  assert.equal(isQuickBadgeInteractive(c1, adminUser), true);
  assert.equal(isQuickBadgeInteractive(c2, adminUser), true);
});

test('Marine-blue primary header exposes exact 6 calm menu items in order', () => {
  assert.deepEqual(
    PRIMARY_NAV_ITEMS.map((item) => item.labelDe),
    [
      'Prüfungen machen',
      'Deutsch lernen',
      'Die Prüfungen',
      'Newsroom',
      'Ausbildung-Studio',
      'Online-Kurse',
    ]
  );
});

test('Homepage official exam block lists telc first (highlighted), then Goethe-Zertifikat, then ÖSD', () => {
  assert.deepEqual(
    HOME_OFFICIAL_EXAM_CARDS.map((c) => c.provider),
    ['telc', 'goethe', 'oesd']
  );
  assert.equal(HOME_OFFICIAL_EXAM_CARDS[0].highlighted, true);
  assert.ok(HOME_OFFICIAL_EXAM_CARDS[0].telcNewsroomLinkLabelDe);
  assert.ok(HOME_OFFICIAL_EXAM_CARDS[2].subtitleCodes.includes('ZB2/PMB'));
});

test('parseOsdSelectionFromSearch and serializeOsdSelectionToPath round-trip all selection kinds', () => {
  const cases = [
    { kind: 'level-overview' as const, level: 'B1' as const },
    { kind: 'level-area' as const, level: 'A1' as const, area: 'grammatik' as const },
    { kind: 'ausbildung-studio' as const },
    { kind: 'exams-overview' as const },
    { kind: 'exam-provider' as const, provider: 'oesd' as const, level: 'B1' as const },
    { kind: 'exam-provider' as const, provider: 'telc' as const, level: 'B2' as const },
    { kind: 'exam-provider' as const, provider: 'goethe' as const, level: 'A2' as const },
  ];

  for (const selection of cases) {
    const path = serializeOsdSelectionToPath(selection);
    assert.ok(path.startsWith('/selber-lernen?'), `Expected /selber-lernen query path, got ${path}`);
    const query = path.slice(path.indexOf('?'));
    assert.deepEqual(parseOsdSelectionFromSearch(query), selection);
  }
});

test('resolveActiveQuickBadgeId and resolveActivePrimaryNavId highlight the exact active item', () => {
  assert.equal(resolveActiveQuickBadgeId({ screen: 'placement-test' }), 'est');
  assert.equal(resolveActiveQuickBadgeId({ screen: 'career-hub' }), 'ausbildung-studio');
  assert.equal(
    resolveActiveQuickBadgeId({
      screen: 'osd-portal',
      selection: { kind: 'level-area', level: 'B2', area: 'lesen' },
    }),
    'B2'
  );
  assert.equal(
    resolveActiveQuickBadgeId({
      screen: 'osd-portal',
      selection: { kind: 'exam-provider', provider: 'oesd', level: 'B1' },
    }),
    'B1'
  );

  assert.equal(
    resolveActivePrimaryNavId({
      screen: 'osd-portal',
      selection: { kind: 'exam-provider', provider: 'telc', level: 'B2' },
    }),
    'die-pruefungen'
  );
  assert.equal(
    resolveActivePrimaryNavId({
      screen: 'osd-portal',
      selection: { kind: 'ausbildung-studio' },
    }),
    'ausbildung-studio'
  );
  assert.equal(resolveActivePrimaryNavId({ screen: 'newsroom' }), 'newsroom');
  assert.equal(resolveActivePrimaryNavId({ screen: 'online-courses' }), 'online-kurse');
});

test('Sidebar level groups include all 8 areas under every level and gate C1/C2 properly', () => {
  const guestGroups = getOsdSidebarLevelGroups(guestUser);
  assert.deepEqual(
    guestGroups.map((g) => g.level),
    ['A1', 'A2', 'B1', 'B2']
  );
  for (const group of guestGroups) {
    assert.equal(group.areas.length, 8);
  }

  const adminGroups = getOsdSidebarLevelGroups(adminUser);
  assert.deepEqual(
    adminGroups.map((g) => g.level),
    ['A1', 'A2', 'B1', 'B2', 'C1', 'C2']
  );
});

test('getOsdDetailSpec returns hero banner copy, bilingual goal summary, and official URLs', () => {
  const osdB1 = getOsdDetailSpec({ kind: 'exam-provider', provider: 'oesd', level: 'B1' });
  assert.equal(osdB1.heroTitleDe, 'ÖSD Zertifikat B1');
  assert.ok(osdB1.heroSubtitleDe.includes('B1 (ZB1)'));
  assert.equal(osdB1.goalHeadingDe, 'Prüfungsziel');
  assert.equal(osdB1.primaryCtaDe, 'Modellprüfung starten');
  assert.ok(osdB1.officialInfoUrl.includes('osd.at'));

  const a1 = getOsdDetailSpec({ kind: 'level-overview', level: 'A1' });
  assert.equal(a1.heroTitleDe, 'A1 – Alle Bereiche');
  assert.equal(a1.goalHeadingDe, 'Lernziel');
});

test('searchGlobalPortalCatalog finds exams, levels, areas, and Newsroom accurately', () => {
  const telcHits = searchGlobalPortalCatalog('telc B2', guestUser);
  assert.ok(telcHits.some((r) => r.titleDe === 'telc Deutsch B2'));

  const grammatikHits = searchGlobalPortalCatalog('Grammatik', guestUser);
  assert.ok(grammatikHits.some((r) => r.titleDe === 'A1 – Grammatik'));

  const newsHits = searchGlobalPortalCatalog('Newsroom', guestUser);
  assert.ok(newsHits.some((r) => r.id === 'search-newsroom'));

  assert.deepEqual(searchGlobalPortalCatalog('   ', guestUser), []);
});
