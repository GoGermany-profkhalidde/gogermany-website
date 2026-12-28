import test from 'node:test';
import assert from 'node:assert/strict';
import type { UserProfile } from '../types/account';
import {
  getSelfStudyLevelAreas,
  getSelfStudyLevelMeta,
  getSelfStudyStage1Tiles,
  isOptionalAdvancedLevelUnlocked,
} from './selfStudyDrilldownLogic';

function makeUser(overrides: Partial<UserProfile>): UserProfile {
  return {
    id: 'user-1',
    fullName: 'Test User',
    email: 'test@example.com',
    targetLevel: 'B1',
    role: 'student',
    firebaseRole: 'teilnehmer',
    status: 'active',
    allowedLevels: ['A1', 'A2', 'B1', 'B2'],
    createdAt: '2026-12-01T00:00:00.000Z',
    updatedAt: '2026-12-01T00:00:00.000Z',
    ...overrides,
  };
}

test('Stage 1 shows A1–B2 plus Ausbildung-Studio for guests and hides locked C1/C2', () => {
  const tiles = getSelfStudyStage1Tiles(null);
  assert.deepEqual(
    tiles.map((t) => t.id),
    ['A1', 'A2', 'B1', 'B2', 'ausbildung-studio']
  );
  assert.equal(tiles[0].titleDe, 'A1 – Anfänger');
  assert.equal(tiles[0].titleAr, 'المبتدئون');
  assert.equal(tiles[1].titleDe, 'A2 – Grundlagen');
  assert.equal(tiles[1].titleAr, 'الأساسيات');
  assert.equal(tiles[2].titleDe, 'B1 – Mittelstufe');
  assert.equal(tiles[2].titleAr, 'المستوى المتوسط');
  assert.equal(tiles[3].titleDe, 'B2 – Gute Mittelstufe');
  assert.equal(tiles[3].titleAr, 'المتوسط المتقدم');
  assert.equal(tiles[4].titleDe, 'Ausbildung-Studio');
  assert.equal(tiles[4].titleAr, 'التكوين المهني والعمل في ألمانيا');
});

test('Stage 1 conditionally includes C1 and/or C2 only when unlocked for the user', () => {
  const b2Student = makeUser({ allowedLevels: ['A1', 'A2', 'B1', 'B2'] });
  assert.equal(isOptionalAdvancedLevelUnlocked('C1', b2Student), false);
  assert.equal(isOptionalAdvancedLevelUnlocked('C2', b2Student), false);
  assert.deepEqual(
    getSelfStudyStage1Tiles(b2Student).map((t) => t.id),
    ['A1', 'A2', 'B1', 'B2', 'ausbildung-studio']
  );

  const c1Student = makeUser({ allowedLevels: ['A1', 'A2', 'B1', 'B2', 'C1'] });
  assert.deepEqual(
    getSelfStudyStage1Tiles(c1Student).map((t) => t.id),
    ['A1', 'A2', 'B1', 'B2', 'C1', 'ausbildung-studio']
  );

  const adminUser = makeUser({ role: 'admin', firebaseRole: 'dozent' });
  assert.deepEqual(
    getSelfStudyStage1Tiles(adminUser).map((t) => t.id),
    ['A1', 'A2', 'B1', 'B2', 'C1', 'C2', 'ausbildung-studio']
  );
});

test('Stage 2 returns all 8 areas strictly scoped to the selected level with zero level mixing', () => {
  const a1Areas = getSelfStudyLevelAreas('A1');
  assert.equal(a1Areas.length, 8);
  assert.deepEqual(
    a1Areas.map((a) => a.id),
    [
      'grammatik',
      'wortschatz',
      'hoeren',
      'lesen',
      'schreiben',
      'sprechen',
      'pruefungstraining',
      'uebungsblaetter',
    ]
  );

  for (const area of a1Areas) {
    assert.equal(area.level, 'A1');
    assert.ok(area.subtitleDe.includes('A1'), `Expected A1 in subtitle: ${area.subtitleDe}`);
    assert.ok(!area.subtitleDe.includes('B2'), `Unexpected B2 leakage in A1 area: ${area.subtitleDe}`);
  }

  const b2Areas = getSelfStudyLevelAreas('B2');
  for (const area of b2Areas) {
    assert.equal(area.level, 'B2');
    assert.ok(area.subtitleDe.includes('B2'), `Expected B2 in subtitle: ${area.subtitleDe}`);
    assert.ok(!area.subtitleDe.includes('A1'), `Unexpected A1 leakage in B2 area: ${area.subtitleDe}`);
  }

  assert.equal(getSelfStudyLevelMeta('B1').titleDe, 'B1 – Mittelstufe');
});
