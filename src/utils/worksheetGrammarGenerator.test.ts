import assert from 'node:assert/strict';
import test from 'node:test';
import { WORKSHEET_GRAMMAR_CATALOG } from '../data/worksheetGrammarCatalog';
import {
  ALL_TOPIC_GENERATORS,
  generateWorksheetExercise,
  matchTopicsFromFreeText,
} from './worksheetGrammarGenerator';
import { buildWorksheetPagePlan } from './worksheetPrintEngine';

const ARABIC_REGEX = /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]/;

test('Catalog has at least 60 topics and every single topic has a working generator with >= 50 unique pure-German tasks', () => {
  assert.ok(
    WORKSHEET_GRAMMAR_CATALOG.length >= 60,
    `Expected >= 60 catalog topics, got ${WORKSHEET_GRAMMAR_CATALOG.length}`
  );

  for (const topic of WORKSHEET_GRAMMAR_CATALOG) {
    const gen = ALL_TOPIC_GENERATORS[topic.id];
    assert.ok(gen, `Missing generator for catalog topic "${topic.id}"`);

    const raw = gen();
    assert.ok(
      raw.length >= 50,
      `Topic "${topic.id}" generated only ${raw.length} raw tasks (expected >= 50 so 2x25 and 50-task worksheets have zero repeats)`
    );

    const level = topic.recommendedLevels[0] ?? 'B1';
    const res50 = generateWorksheetExercise({
      level,
      topicId: topic.id,
      count: 50,
      seed: 12345,
    });

    assert.equal(res50.exercise.tasks.length, 50, `Topic "${topic.id}" did not return 50 tasks`);

    const seenPrompts = new Set<string>();
    for (let i = 0; i < res50.exercise.tasks.length; i++) {
      const task = res50.exercise.tasks[i];
      assert.equal(task.number, i + 1, `Topic "${topic.id}" task numbering mismatch`);
      assert.ok(task.prompt.includes('___'), `Topic "${topic.id}" task ${i + 1} missing blank line`);
      assert.ok(
        task.solution.trim().length > 0 && task.solution !== '—',
        `Topic "${topic.id}" task ${i + 1} has empty solution`
      );
      assert.equal(
        ARABIC_REGEX.test(task.prompt) || ARABIC_REGEX.test(task.solution),
        false,
        `Topic "${topic.id}" task ${i + 1} leaked Arabic characters`
      );
      const key = task.prompt.toLowerCase().trim();
      assert.equal(
        seenPrompts.has(key),
        false,
        `Topic "${topic.id}" has duplicate prompt inside 50-task worksheet: "${task.prompt}"`
      );
      seenPrompts.add(key);
    }
  }
});

test('Re-clicking 25-task generator with excludePrompts yields zero repeated tasks', () => {
  const sampleTopics = ['praesens', 'n-deklination', 'wechselpraepositionen', 'konjunktiv-2-gegenwart', 'nominalisierung-verbalisierung'];

  for (const topicId of sampleTopics) {
    const first = generateWorksheetExercise({
      level: 'B2',
      topicId,
      count: 25,
      seed: 1001,
    });
    assert.equal(first.exercise.tasks.length, 25);

    const exclude = new Set(first.usedPromptKeys);
    const second = generateWorksheetExercise({
      level: 'B2',
      topicId,
      count: 25,
      seed: 2002,
      excludePrompts: exclude,
    });
    assert.equal(second.exercise.tasks.length, 25);

    const overlap = second.usedPromptKeys.filter((k) => exclude.has(k));
    assert.equal(
      overlap.length,
      0,
      `Expected 0 overlapping tasks on second 25-task click for "${topicId}", got ${overlap.length}`
    );
  }
});

test('Intelligent free-text matching handles umlauts, Roman/Arabic numerals, and multi-topic queries', () => {
  const m1 = matchTopicsFromFreeText('N-Deklination', 'B2');
  assert.equal(m1[0]?.id, 'n-deklination');

  const m2 = matchTopicsFromFreeText('Wechselpraepositionen', 'A2');
  assert.equal(m2[0]?.id, 'wechselpraepositionen');

  const m3 = matchTopicsFromFreeText('Konjunktiv 2', 'B1');
  assert.equal(m3[0]?.id, 'konjunktiv-2-gegenwart');

  const m4 = matchTopicsFromFreeText('Indirekte Rede', 'C1');
  assert.equal(m4[0]?.id, 'konjunktiv-1');

  const m5 = matchTopicsFromFreeText('Perfekt und Präteritum', 'A2');
  assert.equal(m5.length, 2);
  const ids = m5.map((t) => t.id).sort();
  assert.deepEqual(ids, ['perfekt-haben-sein', 'praeteritum']);

  const blended = generateWorksheetExercise({
    level: 'A2',
    customTopicText: 'Perfekt und Präteritum',
    count: 25,
    seed: 777,
  });
  assert.equal(blended.mode, 'multi-topic');
  assert.equal(blended.exercise.tasks.length, 25);
});

test('Custom thematic free-text topics synthesize 25 and 50 clean German tasks with zero errors', () => {
  const arzt = generateWorksheetExercise({
    level: 'B1',
    customTopicText: 'Wortschatz Arztbesuch',
    count: 25,
    seed: 555,
  });
  assert.equal(arzt.mode, 'custom-theme');
  assert.equal(arzt.exercise.tasks.length, 25);
  assert.ok(arzt.exercise.title.includes('Wortschatz Arztbesuch'));

  const arbitrary = generateWorksheetExercise({
    level: 'C1',
    customTopicText: 'Künstliche Intelligenz im Bildungswesen',
    count: 50,
    seed: 888,
  });
  assert.equal(arbitrary.mode, 'custom-theme');
  assert.equal(arbitrary.exercise.tasks.length, 50);

  // Verify DIN-A4 print pagination: 25 -> 1 student sheet + 1 solution sheet; 50 -> 2 student sheets + 1 solution sheet
  const plan25 = buildWorksheetPagePlan(arzt.exercise);
  assert.equal(plan25.studentPages.length, 1);
  assert.equal(plan25.solutionPages.length, 1);
  assert.equal(plan25.totalPages, 2);

  const plan50 = buildWorksheetPagePlan(arbitrary.exercise);
  assert.equal(plan50.studentPages.length, 2);
  assert.equal(plan50.solutionPages.length, 1);
  assert.equal(plan50.totalPages, 3);
});
