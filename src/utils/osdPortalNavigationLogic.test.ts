import assert from 'node:assert/strict';
import test from 'node:test';
import type { UserProfile } from '../types/account';
import {
  getOsdDetailSpec,
  getOsdSidebarLevelGroups,
  NIVEAU_QUICK_BADGES,
  parseOsdSelectionFromSearch,
  PRIMARY_NAV_ITEMS,
  PRUEFUNG_QUICK_BADGES,
  resolveActivePrimaryNavId,
  resolveActiveQuickBadgeId,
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

test('Quick-Select Badge Rail contains exact Niveau-Gruppe and Prüfungs-Gruppe badges', () => {
  assert.deepEqual(
    NIVEAU_QUICK_BADGES.map((b) => b.id),
    ['est', 'A1', 'A2', 'B1', 'B2', 'ausbildung-studio']
  );
  assert.deepEqual(
    PRUEFUNG_QUICK_BADGES.map((b) => b.id),
    ['telc', 'goethe', 'oesd']
  );
});

test('Primary header navigation exposes the 5 calm top-level links in order', () => {
  assert.deepEqual(
    PRIMARY_NAV_ITEMS.map((item) => item.labelDe),
    ['Start', 'Deutsch lernen', 'Prüfungen', 'Newsroom', 'Online-Kurse']
  );
});

test('parseOsdSelectionFromSearch and serializeOsdSelectionToPath round-trip all selection kinds', () => {
  const cases = [
    { kind: 'level-overview' as const, level: 'B1' as const },
    { kind: 'level-area' as const, level: 'A1' as const, area: 'grammatik' as const },
    { kind: 'ausbildung-studio' as const },
    { kind: 'exam-provider' as const, provider: 'oesd' as const, level: 'B2' as const },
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
    'oesd'
  );

  assert.equal(
    resolveActivePrimaryNavId({
      screen: 'osd-portal',
      selection: { kind: 'exam-provider', provider: 'telc', level: 'B2' },
    }),
    'pruefungen'
  );
  assert.equal(
    resolveActivePrimaryNavId({
      screen: 'osd-portal',
      selection: { kind: 'level-overview', level: 'B1' },
    }),
    'deutsch-lernen'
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
    assert.deepEqual(
      group.areas.map((a) => a.labelDe),
      [
        'Grammatik',
        'Wortschatz',
        'Hören',
        'Lesen',
        'Schreiben',
        'Sprechen',
        'Prüfungstraining',
        'Arbeitsblätter',
      ]
    );
  }

  const adminGroups = getOsdSidebarLevelGroups(adminUser);
  assert.deepEqual(
    adminGroups.map((g) => g.level),
    ['A1', 'A2', 'B1', 'B2', 'C1', 'C2']
  );
});

test('getOsdDetailSpec returns bilingual Ziel & Überblick and official links for levels, areas, and exams', () => {
  const b1 = getOsdDetailSpec({ kind: 'level-overview', level: 'B1' });
  assert.equal(b1.badgeCode, 'B1');
  assert.ok(b1.titleDe.includes('B1 – ZB1'));
  assert.ok(b1.goalSummaryDe.length > 20 && b1.goalSummaryAr.length > 10);

  const a1Grammatik = getOsdDetailSpec({
    kind: 'level-area',
    level: 'A1',
    area: 'grammatik',
  });
  assert.equal(a1Grammatik.titleDe, 'A1 – Grammatik');
  assert.ok(a1Grammatik.officialResources.some((r) => r.url.includes('osd.at')));

  const osdB2 = getOsdDetailSpec({
    kind: 'exam-provider',
    provider: 'oesd',
    level: 'B2',
  });
  assert.equal(osdB2.badgeCode, 'ÖSD');
  assert.ok(osdB2.titleDe.includes('ZB2 / PMB'));
  assert.ok(osdB2.officialResources.some((r) => r.url.includes('osd.at')));
});
