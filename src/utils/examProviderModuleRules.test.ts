import assert from 'node:assert/strict';
import test from 'node:test';
import {
  filterSkillItemsForProvider,
  formatExamSubtitleForProvider,
  getOesdB2LesenHint,
  getOfficialSkillLabelsDe,
  OESD_B2_LESEN_NOTE_DE,
  OESD_OFFICIAL_FOUR_SKILLS,
  providerHasSprachbausteineModule,
  resolveInitialExamSkillForProvider,
} from './examProviderModuleRules';
import { getExamProviderSpec } from '../data/examProviders';
import { getFormatById } from '../data/examCenter/formatsCatalog';
import { getTabsForProvider } from './unifiedExamTrainingLogic';

test('Only telc exposes a standalone Sprachbausteine module; ÖSD and Goethe hide it', () => {
  assert.equal(providerHasSprachbausteineModule('telc'), true);
  assert.equal(providerHasSprachbausteineModule('oesd'), false);
  assert.equal(providerHasSprachbausteineModule('goethe'), false);

  const allFive = [
    { id: 'lesen', skill: 'lesen' },
    { id: 'sprachbausteine', skill: 'sprachbausteine', telcOnly: true },
    { id: 'hoeren', skill: 'hoeren' },
    { id: 'schreiben', skill: 'schreiben' },
    { id: 'sprechen', skill: 'sprechen' },
  ];

  assert.deepEqual(
    filterSkillItemsForProvider('oesd', allFive).map((x) => x.skill),
    [...OESD_OFFICIAL_FOUR_SKILLS]
  );
  assert.deepEqual(
    filterSkillItemsForProvider('goethe', allFive).map((x) => x.skill),
    ['lesen', 'hoeren', 'schreiben', 'sprechen']
  );
  assert.deepEqual(
    filterSkillItemsForProvider('telc', allFive).map((x) => x.skill),
    ['lesen', 'sprachbausteine', 'hoeren', 'schreiben', 'sprechen']
  );
});

test('ÖSD and Goethe never resolve initial skill to sprachbausteine while telc preserves it', () => {
  const skills = ['lesen', 'sprachbausteine', 'hoeren', 'schreiben', 'sprechen'] as const;
  assert.equal(
    resolveInitialExamSkillForProvider('oesd', 'sprachbausteine', skills),
    'lesen'
  );
  assert.equal(
    resolveInitialExamSkillForProvider('goethe', 'sprachbausteine', skills),
    'lesen'
  );
  assert.equal(
    resolveInitialExamSkillForProvider('telc', 'sprachbausteine', skills),
    'sprachbausteine'
  );
  assert.equal(
    resolveInitialExamSkillForProvider('oesd', 'hoeren', skills),
    'hoeren'
  );
});

test('getOesdB2LesenHint returns the exact German hint exclusively for ÖSD B2 Lesen', () => {
  assert.equal(
    getOesdB2LesenHint('oesd', 'B2', 'lesen'),
    OESD_B2_LESEN_NOTE_DE
  );
  assert.equal(
    getOesdB2LesenHint('oesd', 'B2'),
    OESD_B2_LESEN_NOTE_DE
  );
  assert.equal(getOesdB2LesenHint('oesd', 'B1', 'lesen'), null);
  assert.equal(getOesdB2LesenHint('oesd', 'B2', 'hoeren'), null);
  assert.equal(getOesdB2LesenHint('goethe', 'B2', 'lesen'), null);
  assert.equal(getOesdB2LesenHint('telc', 'B2', 'lesen'), null);
});

test('Official provider specs and unified tabs keep exact 4 parts for ÖSD/Goethe and 5 for telc', () => {
  const oesdB1 = getExamProviderSpec('oesd', 'B1');
  const oesdB2 = getExamProviderSpec('oesd', 'B2');
  const oesdC1 = getExamProviderSpec('oesd', 'C1');
  const goetheB2 = getExamProviderSpec('goethe', 'B2');
  const telcB2 = getExamProviderSpec('telc', 'B2');

  for (const spec of [oesdB1, oesdB2, oesdC1, goetheB2]) {
    assert.equal(spec.includesSprachbausteine, false);
    assert.deepEqual(
      spec.modules.map((m) => m.id),
      ['lesen', 'hoeren', 'schreiben', 'sprechen']
    );
  }
  assert.equal(telcB2.includesSprachbausteine, true);
  assert.ok(telcB2.modules.some((m) => m.id === 'sprachbausteine'));

  // Formats catalog check for ÖSD B1/B2/C1 & Goethe
  assert.equal(getFormatById('oesd-b1')?.includesSprachbausteine, false);
  assert.equal(getFormatById('oesd-b2')?.includesSprachbausteine, false);
  assert.equal(getFormatById('oesd-c1')?.includesSprachbausteine, false);
  assert.equal(getFormatById('goethe-b2')?.includesSprachbausteine, false);
  assert.equal(getFormatById('telc-b2')?.includesSprachbausteine, true);

  // Unified trainer tabs never show sprachbausteine for ÖSD or Goethe even if custom set has it
  const fakeSetWithSb = { sprachbausteine: { instructionsDe: 'x', texts: [], questions: [] } } as never;
  assert.deepEqual(getTabsForProvider('oesd', fakeSetWithSb), [
    'lesen',
    'hoeren',
    'schreiben',
    'sprechen',
  ]);
  assert.deepEqual(getTabsForProvider('goethe', fakeSetWithSb), [
    'lesen',
    'hoeren',
    'schreiben',
    'sprechen',
  ]);
  assert.deepEqual(getTabsForProvider('telc', fakeSetWithSb), [
    'lesen',
    'sprachbausteine',
    'hoeren',
    'schreiben',
    'sprechen',
  ]);
});

test('Official skill labels and subtitle sanitizer respect provider rules', () => {
  assert.deepEqual(getOfficialSkillLabelsDe('oesd'), [
    'Lesen',
    'Hören',
    'Schreiben',
    'Sprechen',
  ]);
  assert.deepEqual(getOfficialSkillLabelsDe('goethe'), [
    'Lesen',
    'Hören',
    'Schreiben',
    'Sprechen',
  ]);
  assert.deepEqual(getOfficialSkillLabelsDe('telc'), [
    'Lesen',
    'Sprachbausteine',
    'Hören',
    'Schreiben',
    'Sprechen',
  ]);

  const rawSub =
    'Komplett-Simulation: Lesen (T1–3) · Sprachbausteine-Training · Hören (T1–3) · Schreiben · Sprechen (T1–3)';
  assert.equal(
    formatExamSubtitleForProvider('oesd', rawSub),
    'Komplett-Simulation: Lesen (T1–3) · Hören (T1–3) · Schreiben · Sprechen (T1–3)'
  );
  assert.equal(formatExamSubtitleForProvider('telc', rawSub), rawSub);
});
