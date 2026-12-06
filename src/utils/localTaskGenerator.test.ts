import test from 'node:test';
import assert from 'node:assert/strict';
import type { LiveCefrLevel, LiveExamSkill } from '../types/liveAiGenerator';
import {
  generateLocalCareerStudioPack,
  generateLocalExamExercise,
  generateLocalGrammarExercise,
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
  ADV_HOEREN_SETS,
  ADV_LESEN_SETS,
  ADV_SCHREIBEN_SETS,
  ADV_SPRACHBAUSTEINE_SETS,
  ADV_SPRECHEN_SETS,
} from '../data/telcModelBankAdv';

const ALL_LEVELS: readonly LiveCefrLevel[] = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

test('Every telc bank provides at least 4 distinct thematic sets per part and skill', () => {
  for (const part of ['teil1', 'teil2', 'teil3'] as const) {
    assert.ok(BASIC_LESEN_SETS[part].length >= 4, `BASIC_LESEN_SETS.${part} >= 4`);
    assert.ok(MID_LESEN_SETS[part].length >= 4, `MID_LESEN_SETS.${part} >= 4`);
    assert.ok(ADV_LESEN_SETS[part].length >= 4, `ADV_LESEN_SETS.${part} >= 4`);
    assert.ok(BASIC_HOEREN_SETS[part].length >= 4, `BASIC_HOEREN_SETS.${part} >= 4`);
    assert.ok(MID_HOEREN_SETS[part].length >= 4, `MID_HOEREN_SETS.${part} >= 4`);
    assert.ok(ADV_HOEREN_SETS[part].length >= 4, `ADV_HOEREN_SETS.${part} >= 4`);
  }
  for (const part of ['teil1', 'teil2'] as const) {
    assert.ok(BASIC_SPRACHBAUSTEINE_SETS[part].length >= 4, `BASIC_SB.${part} >= 4`);
    assert.ok(MID_SPRACHBAUSTEINE_SETS[part].length >= 4, `MID_SB.${part} >= 4`);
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
});

test('Official telc B1/B2/C1/C2 structure matches exact item counts and valid answer keys', () => {
  for (const level of ['B1', 'B2', 'C1', 'C2'] as const) {
    // Lesen Teil 1: 5 texts + 10 headings (a–j) + 5 questions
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

    // Lesen Teil 2: Sachtext + 5 MC questions (a/b/c)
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

    // Lesen Teil 3: 10 situations + 12 Anzeigen (A–L) with 'x' option supported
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

    // Sprachbausteine Teil 1: 10 grammar gaps [1]–[10] with a/b/c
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

    // Sprachbausteine Teil 2: 10 vocabulary gaps [1]–[10] + 15-word Wortkasten (a–o)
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

test('Anti-repeat theme rotation avoids returning the excluded theme across all levels and skills', () => {
  const skills: readonly LiveExamSkill[] = ['lesen', 'sprachbausteine', 'hoeren', 'schreiben', 'sprechen'];
  for (const level of ALL_LEVELS) {
    for (const skill of skills) {
      const first = generateLocalExamExercise({ provider: 'telc', level, skill, part: 'teil1' });
      const second = generateLocalExamExercise({
        provider: 'telc',
        level,
        skill,
        part: 'teil1',
        excludeTheme: first.meta.theme,
      });
      assert.notEqual(
        second.meta.theme,
        first.meta.theme,
        `${level} ${skill} should rotate away from "${first.meta.theme}"`
      );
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
