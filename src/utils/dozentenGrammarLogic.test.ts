import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DOZENTEN_C_TESTS,
  DOZENTEN_GRAMMAR_GLOSSAR,
  DOZENTEN_GRAMMAR_TOPICS,
  DOZENTEN_READING_TEXTS,
  DOZENTEN_VERB_LISTS,
} from '../data/dozentenGrammarData';
import {
  buildGrammarPrintSheetModel,
  evaluateClozeAnswers,
  evaluateCTestAnswers,
  evaluateDiktatAnswers,
  evaluateTransformAnswers,
  filterGlossaryEntries,
  filterGrammarTopics,
  filterVerbListRows,
  getGlossaryAvailableLetters,
  groupGrammarTopicsByCategory,
  insertUmlautAtCursor,
  parseBoldSegments,
  pickRandomGrammarTopic,
  stripBoldMarkup,
} from './dozentenGrammarLogic';

const NEW_10_TOPIC_IDS = [
  'a1-uhrzeit-datum',
  'a2-wortbildung-nomen',
  'a2-praep-doppelbedeutung',
  'b1-je-desto',
  'b1-zweiteilige-konnektoren',
  'b2-funktionsverbgefuege',
  'b2-praefixverben-doppelt',
  'b2-subjektive-modalverben',
  'c1-erweiterte-partizipialattribute',
  'c1-nominalisierung-verbalisierung',
];

test('catalog integrity: 112 topics (102 existing + 10 new A1–C1), exact 30 tasks each (15+10+5), 5 verb lists, 5 C-Tests/Diktat, 5 reading texts', () => {
  assert.equal(DOZENTEN_GRAMMAR_TOPICS.length, 112);

  // Verify all 10 new A1–C1 topics exist with full bilingual metadata
  for (const id of NEW_10_TOPIC_IDS) {
    const found = DOZENTEN_GRAMMAR_TOPICS.find((t) => t.id === id);
    assert.ok(found, `Expected new topic ${id} to exist`);
    assert.equal(found.rules.length, 4, `${id} should have 4 rules`);
    assert.ok(found.mistakes.length >= 2, `${id} should have mistakes`);
    assert.ok(found.examples.length >= 5, `${id} should have 5 examples`);
  }

  // Verify C1 level filter returns both new C1 topics
  const c1Topics = filterGrammarTopics(DOZENTEN_GRAMMAR_TOPICS, 'C1', '');
  assert.equal(c1Topics.length, 2);

  // Verify every single topic has exact 15 Teil A + 10 Teil B + 5 Teil C = 30 tasks
  for (const topic of DOZENTEN_GRAMMAR_TOPICS) {
    assert.equal(
      topic.clozeExercise.items.length,
      15,
      `${topic.id} should have exactly 15 Teil A cloze items`
    );
    assert.equal(
      topic.transformExercise.items.length,
      10,
      `${topic.id} should have exactly 10 Teil B transform items`
    );
    assert.equal(
      topic.mcExercise.items.length,
      5,
      `${topic.id} should have exactly 5 Teil C MC items`
    );
    assert.equal(
      topic.clozeExercise.items.length +
        topic.transformExercise.items.length +
        topic.mcExercise.items.length,
      30
    );
  }

  // 5 verb lists (4 existing + Funktionsverbgefüge) with level badges
  const verbKeys = Object.keys(DOZENTEN_VERB_LISTS);
  assert.equal(verbKeys.length, 5);
  assert.ok(DOZENTEN_VERB_LISTS.funktionsverbgefuege.rows.length >= 25);
  for (const table of Object.values(DOZENTEN_VERB_LISTS)) {
    assert.ok(table.levelBadge && table.levelBadge.length > 0);
  }

  // 4 C-Tests (1 B1 + 3 B2) + 1 Diktat = 5
  assert.equal(DOZENTEN_C_TESTS.length, 5);
  assert.equal(
    DOZENTEN_C_TESTS.filter((c) => c.level === 'B2' && Array.isArray(c.segments)).length,
    3
  );

  // 5 Reading texts (A1, A2, B1 + 2 B2)
  assert.equal(DOZENTEN_READING_TEXTS.length, 5);
  assert.equal(DOZENTEN_READING_TEXTS.filter((r) => r.level === 'B2').length, 2);

  assert.equal(DOZENTEN_GRAMMAR_GLOSSAR.length, 20);
});

test('filtering, grouping, random topic picker, and A–Z glossary filtering work cleanly', () => {
  const b2Topics = filterGrammarTopics(DOZENTEN_GRAMMAR_TOPICS, 'B2', '');
  assert.ok(b2Topics.length > 10);
  assert.ok(b2Topics.every((t) => t.level === 'B2'));

  const searchPassiv = filterGrammarTopics(DOZENTEN_GRAMMAR_TOPICS, 'ALLE', 'Funktionsverb');
  assert.ok(searchPassiv.some((t) => t.id === 'b2-funktionsverbgefuege'));

  const grouped = groupGrammarTopicsByCategory(DOZENTEN_GRAMMAR_TOPICS);
  assert.ok(grouped.length >= 18);

  const verbRows = filterVerbListRows(DOZENTEN_VERB_LISTS.funktionsverbgefuege.rows, 'Entscheidung');
  assert.ok(verbRows.length >= 1);

  const letters = getGlossaryAvailableLetters(DOZENTEN_GRAMMAR_GLOSSAR);
  assert.ok(letters.includes('A') && letters.includes('K') && letters.includes('P'));
  const kEntries = filterGlossaryEntries(DOZENTEN_GRAMMAR_GLOSSAR, '', 'K');
  assert.ok(kEntries.length >= 2);
  assert.ok(kEntries.every((e) => e.term.startsWith('K')));

  const randomPick = pickRandomGrammarTopic(b2Topics, b2Topics[0].id, () => 0);
  assert.ok(randomPick !== null);
  assert.notEqual(randomPick.id, b2Topics[0].id);
});

test('cloze, transform (Teil B), C-Test, and case-sensitive Diktat evaluators score accurately', () => {
  const topic = DOZENTEN_GRAMMAR_TOPICS.find((t) => t.id === 'c1-erweiterte-partizipialattribute')!;
  const allRight = topic.clozeExercise.items.map((i) => i.answer);
  const clozePerfect = evaluateClozeAnswers(topic.clozeExercise.items, allRight);
  assert.equal(clozePerfect.isPerfect, true);
  assert.equal(clozePerfect.correctCount, 15);

  // Teil B transform evaluator tolerates optional trailing punctuation & whitespace
  const transformItems = topic.transformExercise.items;
  const transformInputs = transformItems.map((it) => `  ${it.answer.replace(/\.$/, '')}  `);
  const transformPerfect = evaluateTransformAnswers(transformItems, transformInputs);
  assert.equal(transformPerfect.isPerfect, true);
  assert.equal(transformPerfect.correctCount, 10);

  const transformPartial = evaluateTransformAnswers(transformItems, ['falsch', ...transformInputs.slice(1)]);
  assert.equal(transformPartial.isPerfect, false);
  assert.equal(transformPartial.statuses[0], 'incorrect');
  assert.equal(transformPartial.correctCount, 9);

  // Diktat case sensitivity & ß preservation
  const diktat = DOZENTEN_C_TESTS.find((c) => c.id === 'diktat-rechtschreibung')!;
  const wrongCase = evaluateDiktatAnswers(diktat.clozeItems!, ['heißen', 'lernen', 'dass', 'frischen']);
  assert.equal(wrongCase.isPerfect, false);
  assert.equal(wrongCase.statuses[1], 'incorrect');

  // B2 C-Test evaluation
  const b2CTest = DOZENTEN_C_TESTS.find((c) => c.id === 'ctest-b2-digitalisierung')!;
  const b2Sols = b2CTest.segments!.filter((s) => typeof s.answer === 'string').map((s) => s.answer!);
  assert.equal(evaluateCTestAnswers(b2CTest.segments!, b2Sols).isPerfect, true);
});

test('umlaut insertion, safe bold parser, and bold markup stripper preserve German characters', () => {
  const ins = insertUmlautAtCursor('hei', 'ß', 3, 3);
  assert.equal(ins.nextValue, 'heiß');
  assert.equal(ins.nextCursor, 4);

  const segments = parseBoldSegments('Die <strong>Entscheidung</strong> war gut.');
  assert.equal(segments.length, 3);
  assert.equal(segments[1].bold, true);
  assert.equal(segments[1].text, 'Entscheidung');

  assert.equal(
    stripBoldMarkup('Die <strong>seit Monaten</strong> steigenden Preise.'),
    'Die seit Monaten steigenden Preise.'
  );
});

test('DIN-A4 print sheet separates 30-task Exercises ONLY vs Solutions ONLY across Teil A, B, C', () => {
  const topic = DOZENTEN_GRAMMAR_TOPICS.find((t) => t.id === 'b2-funktionsverbgefuege')!;

  const exercisesSheet = buildGrammarPrintSheetModel(topic, 'exercises');
  assert.equal(exercisesSheet.isSolutions, false);
  assert.equal(exercisesSheet.totalTasks, 30);
  assert.equal(exercisesSheet.rows.length, 30);
  assert.equal(exercisesSheet.sections.length, 3);
  assert.equal(exercisesSheet.sections[0].rows.length, 15);
  assert.equal(exercisesSheet.sections[1].rows.length, 10);
  assert.equal(exercisesSheet.sections[2].rows.length, 5);
  assert.ok(exercisesSheet.rows.every((r) => r.answer === ''));
  assert.ok(exercisesSheet.footerRight.includes('Schülerblatt'));

  const solutionsSheet = buildGrammarPrintSheetModel(topic, 'solutions');
  assert.equal(solutionsSheet.isSolutions, true);
  assert.equal(solutionsSheet.totalTasks, 30);
  assert.equal(solutionsSheet.rows.length, 30);
  assert.ok(solutionsSheet.rows.every((r) => r.answer.length > 0));
  assert.ok(solutionsSheet.titleLine.includes('– Lösungen'));
  assert.ok(solutionsSheet.footerRight.includes('Lösungsblatt'));
});
