import assert from 'node:assert/strict';
import test from 'node:test';
import {
  DOZENTEN_C_TESTS,
  DOZENTEN_GRAMMAR_GLOSSAR,
  DOZENTEN_GRAMMAR_TOPICS,
  DOZENTEN_READING_TEXTS,
  DOZENTEN_VERB_LISTS,
} from '../data/dozentenGrammarData';
import {
  buildGrammarPrintSheetModel,
  computeGrammarProgress,
  evaluateClozeAnswers,
  evaluateCTestAnswers,
  evaluateDiktatAnswers,
  filterGlossaryEntries,
  filterGrammarTopics,
  filterVerbListRows,
  groupGrammarTopicsByCategory,
  insertUmlautAtCursor,
  parseBoldSegments,
} from './dozentenGrammarLogic';

test('catalog contains all 102 grammar topics across 18 canonical groups with exactly 25 interactive tasks each', () => {
  assert.equal(DOZENTEN_GRAMMAR_TOPICS.length, 102);

  const groups = groupGrammarTopicsByCategory(DOZENTEN_GRAMMAR_TOPICS);
  assert.equal(groups.length, 18);

  const seenIds = new Set<string>();
  for (const topic of DOZENTEN_GRAMMAR_TOPICS) {
    assert.equal(seenIds.has(topic.id), false, `Duplicate topic id ${topic.id}`);
    seenIds.add(topic.id);
    assert.ok(['A1', 'A2', 'B1', 'B2'].includes(topic.level));
    assert.equal(topic.rules.length, 4, `Expected 4 rules on ${topic.id}`);
    assert.ok(topic.mistakes.length >= 1, `Expected mistakes box on ${topic.id}`);
    assert.equal(topic.clozeExercise.items.length, 20, `Expected 20 cloze items on ${topic.id}`);
    assert.equal(topic.mcExercise.items.length, 5, `Expected 5 MC items on ${topic.id}`);
  }

  // Verify verb lists, C-Tests, reading texts, and glossary completeness
  assert.equal(DOZENTEN_VERB_LISTS.starkeVerben.rows.length, 35);
  assert.equal(DOZENTEN_VERB_LISTS.verbenMitPraep.rows.length, 32);
  assert.equal(DOZENTEN_VERB_LISTS.verbenKasus.rows.length, 15);
  assert.equal(DOZENTEN_VERB_LISTS.adjektivePraep.rows.length, 22);
  assert.equal(DOZENTEN_C_TESTS.length, 2);
  assert.equal(DOZENTEN_READING_TEXTS.length, 3);
  assert.equal(DOZENTEN_GRAMMAR_GLOSSAR.length, 20);
});

test('level filter, search filter, verb list filter, and glossary filter work accurately', () => {
  const b2Topics = filterGrammarTopics(DOZENTEN_GRAMMAR_TOPICS, 'B2', '');
  assert.ok(b2Topics.length > 0);
  assert.ok(b2Topics.every((t) => t.level === 'B2'));

  const konjHits = filterGrammarTopics(DOZENTEN_GRAMMAR_TOPICS, 'ALLE', 'Konjunktiv');
  assert.ok(konjHits.some((t) => t.id === 'b1-konjunktiv2'));
  assert.ok(konjHits.some((t) => t.id === 'b2-konjunktiv1'));

  const verbHits = filterVerbListRows(DOZENTEN_VERB_LISTS.starkeVerben.rows, 'sprechen');
  assert.equal(verbHits.length, 1);
  assert.equal(verbHits[0][0], 'sprechen');

  const glossarHits = filterGlossaryEntries(DOZENTEN_GRAMMAR_GLOSSAR, 'Dativ');
  assert.ok(glossarHits.some((g) => g.term.includes('Dativ')));
});

test('cloze evaluation, C-Test evaluation, and case-sensitive Diktat evaluation score accurately', () => {
  const topic = DOZENTEN_GRAMMAR_TOPICS[0];
  const perfectInputs = topic.clozeExercise.items.map((it) =>
    it.answer.replace(/^[a-zäöü]/, (ch) => ch.toLocaleUpperCase('de-DE'))
  );
  const perfectRes = evaluateClozeAnswers(topic.clozeExercise.items, perfectInputs);
  assert.equal(perfectRes.isPerfect, true);
  assert.equal(perfectRes.correctCount, 20);

  const partialInputs = [...perfectInputs];
  partialInputs[0] = 'falsch';
  const partialRes = evaluateClozeAnswers(topic.clozeExercise.items, partialInputs);
  assert.equal(partialRes.isPerfect, false);
  assert.equal(partialRes.correctCount, 19);
  assert.equal(partialRes.statuses[0], 'incorrect');

  // C-Test evaluation
  const cTest = DOZENTEN_C_TESTS[0];
  assert.ok(cTest.segments);
  const cAnswers = cTest.segments.filter((s) => s.answer).map((s) => s.answer!);
  const cRes = evaluateCTestAnswers(cTest.segments, cAnswers);
  assert.equal(cRes.isPerfect, true);
  assert.equal(cRes.total, 5);

  // Rechtschreib-Diktat enforces exact Groß-/Kleinschreibung
  const diktat = DOZENTEN_C_TESTS[1];
  assert.ok(diktat.clozeItems);
  const wrongCase = diktat.clozeItems.map((it) => it.answer.toLowerCase());
  const diktatWrong = evaluateDiktatAnswers(diktat.clozeItems, wrongCase);
  assert.equal(diktatWrong.isPerfect, false);
  assert.equal(diktatWrong.statuses[1], 'incorrect'); // "Lernen" must be capitalized!

  const exactCase = diktat.clozeItems.map((it) => it.answer);
  const diktatOk = evaluateDiktatAnswers(diktat.clozeItems, exactCase);
  assert.equal(diktatOk.isPerfect, true);
});

test('floating Umlaut insertion, progress computation, and safe bold segment parsing work cleanly', () => {
  const inserted = insertUmlautAtCursor('fur', 'ü', 1, 2);
  assert.equal(inserted.nextValue, 'für');
  assert.equal(inserted.nextCursor, 2);

  const appended = insertUmlautAtCursor('gro', 'ß', null, null);
  assert.equal(appended.nextValue, 'groß');
  assert.equal(appended.nextCursor, 4);

  const progress = computeGrammarProgress({ 'a1-artikel': true, 'a1-praesens': true }, 102);
  assert.equal(progress.done, 2);
  assert.equal(progress.total, 102);
  assert.equal(progress.percent, 2);

  const segs = parseBoldSegments('Ich <strong>lerne</strong> jeden Tag <strong>Deutsch</strong>.');
  assert.deepEqual(segs, [
    { text: 'Ich ', bold: false },
    { text: 'lerne', bold: true },
    { text: ' jeden Tag ', bold: false },
    { text: 'Deutsch', bold: true },
    { text: '.', bold: false },
  ]);
});

test('separate DIN-A4 PDF print models strictly separate exercises (no answers) from solutions (all 25 answers)', () => {
  const topic = DOZENTEN_GRAMMAR_TOPICS.find((t) => t.id === 'a1-artikel')!;
  assert.ok(topic);

  const exSheet = buildGrammarPrintSheetModel(topic, 'exercises');
  assert.equal(exSheet.isSolutions, false);
  assert.equal(exSheet.totalTasks, 25);
  assert.equal(exSheet.rows.length, 25);
  assert.ok(exSheet.rows.every((r) => r.answer === ''));
  assert.ok(exSheet.footerRight.includes('Schülerblatt'));
  assert.equal(exSheet.watermarkDomain, 'gogermany.eu');

  const solSheet = buildGrammarPrintSheetModel(topic, 'solutions');
  assert.equal(solSheet.isSolutions, true);
  assert.equal(solSheet.totalTasks, 25);
  assert.equal(solSheet.rows.length, 25);
  assert.ok(solSheet.rows.every((r) => r.answer.trim().length > 0));
  assert.equal(solSheet.rows[0].answer, topic.clozeExercise.items[0].answer);
  assert.ok(solSheet.titleLine.includes('Lösungen'));
  assert.ok(solSheet.footerRight.includes('Lösungsblatt'));
});
