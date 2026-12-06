import test from 'node:test';
import assert from 'node:assert/strict';
import type { LiveCefrLevel, LiveExamSkill } from '../types/liveAiGenerator';
import {
  generateLocalCareerStudioPack,
  generateLocalExamExercise,
  generateLocalGrammarExercise,
  getLocalExamPoolCount,
} from './localTaskGenerator';
import {
  BASIC_HOEREN_SETS,
  BASIC_LESEN_SETS,
  BASIC_SCHREIBEN_SETS,
  BASIC_SPRACHBAUSTEINE_SETS,
  BASIC_SPRECHEN_SETS,
} from '../data/telcModelBankBasic';
import {
  MID_HOEREN_SETS,
  MID_LESEN_SETS,
  MID_SCHREIBEN_SETS,
  MID_SPRACHBAUSTEINE_SETS,
  MID_SPRECHEN_SETS,
} from '../data/telcModelBankMid';
import {
  MID_LESEN_EXTRA_SETS,
  MID_SPRACHBAUSTEINE_EXTRA_SETS,
} from '../data/telcModelBankMidExtra';
import {
  ADV_HOEREN_SETS,
  ADV_LESEN_SETS,
  ADV_SCHREIBEN_SETS,
  ADV_SPRACHBAUSTEINE_SETS,
  ADV_SPRECHEN_SETS,
} from '../data/telcModelBankAdv';
import { getOesdLesenSets, getOesdSchreibenSets } from '../data/oesdModelBank';

const ALL_LEVELS: readonly LiveCefrLevel[] = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

test('telc banks meet minimum counts, with 10 complete sets for B1/B2 Lesen 1–3 and Sprachbausteine 1–2', () => {
  for (const part of ['teil1', 'teil2', 'teil3'] as const) {
    assert.ok(BASIC_LESEN_SETS[part].length >= 4, `BASIC_LESEN_SETS.${part} >= 4`);
    assert.equal(
      MID_LESEN_SETS[part].length + MID_LESEN_EXTRA_SETS[part].length,
      10,
      `telc B1/B2 Lesen ${part} must have 10 complete sets`
    );
    assert.equal(
      getLocalExamPoolCount({ provider: 'telc', level: 'B2', skill: 'lesen', part }),
      10
    );
    assert.ok(ADV_LESEN_SETS[part].length >= 4, `ADV_LESEN_SETS.${part} >= 4`);
    assert.ok(BASIC_HOEREN_SETS[part].length >= 4, `BASIC_HOEREN_SETS.${part} >= 4`);
    assert.ok(MID_HOEREN_SETS[part].length >= 4, `MID_HOEREN_SETS.${part} >= 4`);
    assert.ok(ADV_HOEREN_SETS[part].length >= 4, `ADV_HOEREN_SETS.${part} >= 4`);
  }
  for (const part of ['teil1', 'teil2'] as const) {
    assert.ok(BASIC_SPRACHBAUSTEINE_SETS[part].length >= 4, `BASIC_SB.${part} >= 4`);
    assert.equal(
      MID_SPRACHBAUSTEINE_SETS[part].length + MID_SPRACHBAUSTEINE_EXTRA_SETS[part].length,
      10,
      `telc B1/B2 Sprachbausteine ${part} must have 10 complete sets`
    );
    assert.equal(
      getLocalExamPoolCount({ provider: 'telc', level: 'B1', skill: 'sprachbausteine', part }),
      10
    );
    assert.ok(ADV_SPRACHBAUSTEINE_SETS[part].length >= 4, `ADV_SB.${part} >= 4`);
  }
  assert.ok(BASIC_SCHREIBEN_SETS.A1.length >= 4);
  assert.ok(BASIC_SCHREIBEN_SETS.A2.length >= 4);
  assert.ok(MID_SCHREIBEN_SETS.B1.length >= 4);
  assert.ok(MID_SCHREIBEN_SETS.B2.length >= 4);
  assert.ok(ADV_SCHREIBEN_SETS.C1.length >= 4);
  assert.ok(ADV_SCHREIBEN_SETS.C2.length >= 4);
  assert.ok(BASIC_SPRECHEN_SETS.length >= 4);
  assert.ok(MID_SPRECHEN_SETS.length >= 4);
  assert.ok(ADV_SPRECHEN_SETS.length >= 4);

  // Verify every single one of the 6 extra B1/B2 sets matches strict telc item counts & keys
  for (const set of MID_LESEN_EXTRA_SETS.teil1) {
    assert.equal(set.texts.length, 5);
    assert.equal(set.referenceList?.length, 10);
    assert.equal(set.questions.length, 5);
  }
  for (const set of MID_LESEN_EXTRA_SETS.teil2) {
    assert.equal(set.texts.length, 1);
    assert.equal(set.questions.length, 5);
  }
  for (const set of MID_LESEN_EXTRA_SETS.teil3) {
    assert.equal(set.texts.length, 12);
    assert.equal(set.questions.length, 10);
    assert.ok(set.questions.some((q) => q.correctKey === 'x'));
  }
  for (const set of MID_SPRACHBAUSTEINE_EXTRA_SETS.teil1) {
    assert.equal(set.questions.length, 10);
    for (let i = 1; i <= 10; i++) assert.ok(set.clozeText.includes(`[${i}]`));
  }
  for (const set of MID_SPRACHBAUSTEINE_EXTRA_SETS.teil2) {
    assert.equal(set.questions.length, 10);
    assert.equal(set.wordBank?.length, 15);
    for (let i = 1; i <= 10; i++) assert.ok(set.clozeText.includes(`[${i}]`));
  }
});

test('Official telc B1/B2/C1/C2 structure matches exact item counts and valid answer keys', () => {
  for (const level of ['B1', 'B2', 'C1', 'C2'] as const) {
    const l1 = generateLocalExamExercise({ provider: 'telc', level, skill: 'lesen', part: 'teil1' });
    assert.equal(l1.skill, 'lesen');
    assert.equal(l1.texts.length, 5, `${level} Lesen Teil 1 must have 5 texts`);
    assert.equal(l1.referenceList?.length, 10, `${level} Lesen Teil 1 must have 10 headings (a–j)`);
    assert.equal(l1.questions.length, 5, `${level} Lesen Teil 1 must have 5 questions`);
    for (const q of l1.questions) {
      const opt = q.options.find((o) => o.key === q.correctKey);
      const ref: { key: string; text: string } | undefined = l1.referenceList?.find(
        (r) => r.key === q.correctKey
      );
      if (!opt || !ref) assert.fail(`${level} L1 correctKey missing in options or headings`);
      assert.equal(opt.label, ref.text, `${level} L1 permuted option label matches heading text`);
    }

    const l2 = generateLocalExamExercise({ provider: 'telc', level, skill: 'lesen', part: 'teil2' });
    assert.equal(l2.skill, 'lesen');
    assert.equal(l2.texts.length, 1);
    assert.equal(l2.questions.length, 5, `${level} Lesen Teil 2 must have 5 MC questions`);
    for (const q of l2.questions) {
      assert.deepEqual(
        q.options.map((o) => o.key),
        ['a', 'b', 'c'],
        `${level} L2 options relabeled neatly a, b, c`
      );
      assert.ok(q.options.some((o) => o.key === q.correctKey));
    }

    const l3 = generateLocalExamExercise({ provider: 'telc', level, skill: 'lesen', part: 'teil3' });
    assert.equal(l3.skill, 'lesen');
    assert.equal(l3.texts.length, 12, `${level} Lesen Teil 3 must have 12 Anzeigen A–L`);
    assert.equal(l3.questions.length, 10, `${level} Lesen Teil 3 must have 10 situations`);
    assert.ok(
      l3.questions.some((q) => q.correctKey === 'x'),
      `${level} Lesen Teil 3 includes at least one 'x' (keine Anzeige passt)`
    );
    for (const q of l3.questions) {
      assert.ok(q.options.some((o) => o.key === q.correctKey));
    }

    const sb1 = generateLocalExamExercise({ provider: 'telc', level, skill: 'sprachbausteine', part: 'teil1' });
    assert.equal(sb1.skill, 'sprachbausteine');
    assert.equal(sb1.questions.length, 10, `${level} SB Teil 1 must have 10 gaps`);
    for (let i = 1; i <= 10; i++) {
      assert.ok(sb1.clozeText.includes(`[${i}]`), `${level} SB1 clozeText contains [${i}]`);
    }
    for (const q of sb1.questions) {
      assert.deepEqual(q.options.map((o) => o.key), ['a', 'b', 'c']);
      assert.ok(q.options.some((o) => o.key === q.correctKey));
    }

    const sb2 = generateLocalExamExercise({ provider: 'telc', level, skill: 'sprachbausteine', part: 'teil2' });
    assert.equal(sb2.skill, 'sprachbausteine');
    assert.equal(sb2.questions.length, 10, `${level} SB Teil 2 must have 10 gaps`);
    assert.equal(sb2.wordBank?.length, 15, `${level} SB Teil 2 must have 15 words (a–o)`);
    for (let i = 1; i <= 10; i++) {
      assert.ok(sb2.clozeText.includes(`[${i}]`), `${level} SB2 clozeText contains [${i}]`);
    }
    for (const q of sb2.questions) {
      const opt = q.options.find((o) => o.key === q.correctKey);
      const wb: { key: string; word: string } | undefined = sb2.wordBank?.find(
        (w) => w.key === q.correctKey
      );
      if (!opt || !wb) assert.fail(`${level} SB2 correctKey missing in options or wordBank`);
      assert.equal(opt.label, wb.word, `${level} SB2 permuted option label matches wordBank word`);
    }
  }
});

test('Goethe-Zertifikat provides >= 4 sets across A1–C2 with authentic Goethe formats', () => {
  const skills: readonly LiveExamSkill[] = ['lesen', 'sprachbausteine', 'hoeren', 'schreiben', 'sprechen'];
  for (const level of ALL_LEVELS) {
    for (const skill of skills) {
      assert.ok(
        getLocalExamPoolCount({ provider: 'goethe', level, skill, part: 'teil1' }) >= 4,
        `Goethe ${level} ${skill} >= 4 sets`
      );
      const payload = generateLocalExamExercise({ provider: 'goethe', level, skill, part: 'teil1' });
      assert.equal(payload.provider, 'goethe');
      assert.equal(payload.level, level);
      if ('questions' in payload) {
        assert.ok(payload.questions.length >= 2);
        for (const q of payload.questions) {
          assert.ok(q.options.some((o) => o.key === q.correctKey));
        }
      }
    }
  }

  // Verify Goethe C1 Summary-Cloze (Lesen Teil 1)
  const c1Summary = generateLocalExamExercise({
    provider: 'goethe',
    level: 'C1',
    skill: 'lesen',
    part: 'teil1',
  });
  assert.equal(c1Summary.skill, 'lesen');
  assert.ok(c1Summary.partTitleDe.includes('Summary-Cloze'));
  assert.ok((c1Summary.referenceList?.length ?? 0) >= 6);
  for (const q of c1Summary.questions) {
    const opt = q.options.find((o) => o.key === q.correctKey);
    const ref: { key: string; text: string } | undefined = c1Summary.referenceList?.find(
      (r) => r.key === q.correctKey
    );
    if (!opt || !ref) assert.fail('Goethe C1 Summary-Cloze key mismatch after permutation');
    assert.equal(opt.label, ref.text);
  }

  // Verify Goethe B2 Schreiben includes Forumsbeitrag + Formelle E-Mail
  const b2Schreiben = generateLocalExamExercise({ provider: 'goethe', level: 'B2', skill: 'schreiben' });
  assert.equal(b2Schreiben.skill, 'schreiben');
  assert.ok(b2Schreiben.taskType.includes('Forumsbeitrag'));
  assert.ok(b2Schreiben.modelSolution.length > 200);
});

test('ÖSD provides >= 20 distinct D-A-CH model sets per level (A1–C2) with R/F/N, Ja/Nein & Bewertungskriterien', () => {
  const skills: readonly LiveExamSkill[] = ['lesen', 'sprachbausteine', 'hoeren', 'schreiben', 'sprechen'];
  for (const level of ALL_LEVELS) {
    for (const skill of skills) {
      assert.ok(
        getLocalExamPoolCount({ provider: 'oesd', level, skill, part: 'teil1' }) >= 20,
        `ÖSD ${level} ${skill} must have >= 20 sets`
      );
    }
    const lesenSets = getOesdLesenSets(level, 'teil2');
    const uniqueThemes = new Set(lesenSets.map((s) => s.theme));
    assert.equal(uniqueThemes.size, 20, `ÖSD ${level} must have 20 distinct themes`);

    const combinedText = lesenSets.map((s) => s.theme).join(' ');
    assert.ok(combinedText.includes('Österreich'), `ÖSD ${level} includes Österreich`);
    assert.ok(combinedText.includes('Schweiz'), `ÖSD ${level} includes Schweiz`);
    assert.ok(combinedText.includes('Deutschland'), `ÖSD ${level} includes Deutschland`);

    const schreibenSets = getOesdSchreibenSets(level);
    assert.equal(schreibenSets.length, 20);
    for (const sch of schreibenSets) {
      assert.ok(sch.modelSolution.length > 100);
      assert.ok(sch.modelSolutionNotesDe.includes('Bewertungskriterien'));
    }
  }

  // ÖSD A1/A2 Lesen Teil 2 preserves fixed Ja / Nein order
  const oesdA2L2 = generateLocalExamExercise({ provider: 'oesd', level: 'A2', skill: 'lesen', part: 'teil2' });
  assert.equal(oesdA2L2.skill, 'lesen');
  for (const q of oesdA2L2.questions) {
    assert.deepEqual(
      q.options.map((o) => o.key),
      ['ja', 'nein']
    );
  }

  // ÖSD B2 Lesen Teil 2 preserves fixed Richtig / Falsch / Nicht im Text (r / f / n) order
  const oesdB2L2 = generateLocalExamExercise({ provider: 'oesd', level: 'B2', skill: 'lesen', part: 'teil2' });
  assert.equal(oesdB2L2.skill, 'lesen');
  for (const q of oesdB2L2.questions) {
    assert.deepEqual(
      q.options.map((o) => o.key),
      ['r', 'f', 'n']
    );
    assert.deepEqual(
      q.options.map((o) => o.label),
      ['Richtig', 'Falsch', 'Nicht im Text']
    );
    assert.ok(['r', 'f', 'n'].includes(q.correctKey));
  }

  // ÖSD B1/B2 Sprechen includes Bildbeschreibung
  const oesdB2Sprechen = generateLocalExamExercise({ provider: 'oesd', level: 'B2', skill: 'sprechen' });
  assert.equal(oesdB2Sprechen.skill, 'sprechen');
  assert.ok(oesdB2Sprechen.parts.some((p) => p.title.includes('Bildbeschreibung')));
});

test('Start Deutsch A1/A2 Schreiben & Sprechen include Formular/Mitteilung and Wortkarten', () => {
  const a1Schreiben = generateLocalExamExercise({ provider: 'telc', level: 'A1', skill: 'schreiben' });
  assert.equal(a1Schreiben.skill, 'schreiben');
  assert.ok(a1Schreiben.title.includes('Start Deutsch 1'));
  assert.ok(a1Schreiben.taskType.toLowerCase().includes('formular'));

  const a1Sprechen = generateLocalExamExercise({ provider: 'telc', level: 'A1', skill: 'sprechen' });
  assert.equal(a1Sprechen.skill, 'sprechen');
  assert.equal(a1Sprechen.parts.length, 3);
  assert.ok(
    a1Sprechen.parts.some((p) => p.title.toLowerCase().includes('wortkarten')),
    'A1/A2 Sprechen includes Wortkarten part'
  );
});

test('Anti-repeat theme rotation avoids returning the excluded theme across all providers, levels and skills', () => {
  const providers = ['telc', 'goethe', 'oesd'] as const;
  const skills: readonly LiveExamSkill[] = ['lesen', 'sprachbausteine', 'hoeren', 'schreiben', 'sprechen'];
  for (const provider of providers) {
    for (const level of ALL_LEVELS) {
      for (const skill of skills) {
        const first = generateLocalExamExercise({ provider, level, skill, part: 'teil1' });
        const second = generateLocalExamExercise({
          provider,
          level,
          skill,
          part: 'teil1',
          excludeTheme: first.meta.theme,
        });
        assert.notEqual(
          second.meta.theme,
          first.meta.theme,
          `${provider} ${level} ${skill} should rotate away from "${first.meta.theme}"`
        );
      }
    }
  }
});

test('Grammar and Career Studio local generators remain valid across A1–C2', () => {
  for (const level of ALL_LEVELS) {
    const gram = generateLocalGrammarExercise({ level, topicId: 'gemischt' });
    assert.ok(gram.items.length >= 10 && gram.items.length <= 12);
    for (const item of gram.items) {
      assert.ok(item.options.includes(item.correctAnswer));
    }
  }
  const career = generateLocalCareerStudioPack({ profession: 'Pflegefachkraft', targetLevel: 'B2' });
  assert.ok(career.anschreibenBody.includes('Pflegefachkraft'));
  assert.equal(career.interviewQuestions.length, 5);
});
