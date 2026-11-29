import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  GENERATOR_LEVEL_DEFINITIONS,
  GENERATOR_TOPIC_BANKS,
} from '../data/grammarWorksheets/generatorCatalog';
import {
  generateCustomWorksheet,
  getTopicsForLevel,
} from './exerciseGeneratorEngine';
import {
  buildBlankWorksheetSentence,
  buildSolvedSentence,
  evaluateGrammarWorksheet,
} from './grammarWorksheetEngine';
import { GrammarWorksheetAnswers, GrammarWorksheetLevel } from '../types/grammarWorksheets';

function buildPerfectAnswersForTopicItems(
  items: ReturnType<typeof generateCustomWorksheet>['items']
): GrammarWorksheetAnswers {
  const answers: GrammarWorksheetAnswers = {};
  for (const item of items) {
    if (item.type === 'fill') {
      for (const gap of item.gaps) {
        answers[gap.id] = gap.canonicalAnswer;
      }
    } else {
      answers[`mc-${item.id}`] = item.correctKey;
    }
  }
  return answers;
}

describe('A1–C2 Exercise Generator & Aufgaben-Baukasten', () => {
  it('defines all 6 CEFR levels (A1–C2) with exact user labels', () => {
    const labels = GENERATOR_LEVEL_DEFINITIONS.map((d) => d.label);
    assert.deepEqual(labels, [
      'A1 (Anfänger – A1.1 & A1.2)',
      'A2 (Grundlagen – A2.1 & A2.2)',
      'B1 (Mittelstufe – B1.1 & B1.2)',
      'B2 (Selbstständige Sprachverwendung – B2.1 & B2.2)',
      'C1 (Fortgeschritten / Hochschule)',
      'C2 (Annähernd muttersprachlich)',
    ]);
  });

  it('ships exact dynamic topic counts per level (41 topics total across A1–C2)', () => {
    const expectedCounts: Record<GrammarWorksheetLevel, number> = {
      A1: 7,
      A2: 7,
      B1: 8,
      B2: 7,
      C1: 6,
      C2: 6,
    };
    for (const [level, count] of Object.entries(expectedCounts) as [
      GrammarWorksheetLevel,
      number,
    ][]) {
      const topics = getTopicsForLevel(level);
      assert.equal(
        topics.length,
        count,
        `Expected ${count} topics for ${level}, got ${topics.length}`
      );
    }
    assert.equal(GENERATOR_TOPIC_BANKS.length, 41);
  });

  it('validates every single topic bank across A1–C2 grades 100% and prints cleanly without answer leaks', () => {
    for (const bank of GENERATOR_TOPIC_BANKS) {
      assert.ok(bank.items.length >= 6, `${bank.id} should have at least 6 items`);
      const ws = generateCustomWorksheet({
        level: bank.level,
        selectedTopicIds: [bank.id],
        sublevelFilter: 'ALL',
        format: 'mixed',
        count: 6,
        seed: 1,
      });

      assert.equal(ws.level, bank.level);
      assert.equal(ws.items.length, 6);
      assert.ok(ws.tables.length >= 1, `${bank.id} should include a reference table`);

      const perfectAnswers = buildPerfectAnswersForTopicItems(ws.items);
      const result = evaluateGrammarWorksheet(ws, perfectAnswers);
      assert.equal(
        result.correctItems,
        6,
        `Topic ${bank.id} failed perfect grading (${result.correctItems}/6)`
      );
      assert.equal(result.percentage, 100);

      for (const item of ws.items) {
        const blank = buildBlankWorksheetSentence(item);
        const solved = buildSolvedSentence(item);
        assert.ok(blank.includes('_______________'), `${bank.id} #${item.id} missing blank line`);
        assert.ok(solved.includes('['), `${bank.id} #${item.id} solved line missing highlight`);
      }
    }
  });

  it('supports multi-topic Baukasten mixing, format filters (fill / mc), and seed variation on C1 & C2', () => {
    const c1Fill = generateCustomWorksheet({
      level: 'C1',
      selectedTopicIds: ['c1-konjunktiv-i', 'c1-genitiv-praepositionen'],
      sublevelFilter: 'ALL',
      format: 'fill',
      count: 8,
      seed: 2,
    });
    assert.equal(c1Fill.items.length, 8);
    assert.ok(c1Fill.items.every((i) => i.type === 'fill'));
    assert.ok(c1Fill.items.some((i) => i.topicTag === 'Konjunktiv I (Indirekte Rede)'));
    assert.ok(c1Fill.items.some((i) => i.topicTag === 'Genitiv-Präpositionen (C1)'));

    const c2Mc = generateCustomWorksheet({
      level: 'C2',
      selectedTopicIds: ['c2-modalpartikeln', 'c2-rhetorische-mittel', 'c2-redewendungen-sprichwoerter'],
      sublevelFilter: 'ALL',
      format: 'mc',
      count: 6,
      seed: 3,
    });
    assert.equal(c2Mc.items.length, 6);
    assert.ok(c2Mc.items.every((i) => i.type === 'mc'));

    const c2VariantA = generateCustomWorksheet({
      level: 'C2',
      selectedTopicIds: [],
      sublevelFilter: 'ALL',
      format: 'mixed',
      count: 10,
      seed: 1,
    });
    const c2VariantB = generateCustomWorksheet({
      level: 'C2',
      selectedTopicIds: [],
      sublevelFilter: 'ALL',
      format: 'mixed',
      count: 10,
      seed: 7,
    });
    const keysA = c2VariantA.items.map((i) => i.explanation).join('|');
    const keysB = c2VariantB.items.map((i) => i.explanation).join('|');
    assert.notEqual(keysA, keysB, 'Different generator seeds should produce different exercise sets');
  });
});
