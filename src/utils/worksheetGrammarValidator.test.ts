import assert from 'node:assert/strict';
import test from 'node:test';
import {
  generateWorksheetExercise,
  matchTopicsFromFreeText,
} from './worksheetGrammarGenerator';
import {
  auditAndSanitizeTasks,
  detectRequestedCaseScope,
  formatTaskAsMultipleChoiceABC,
  parseCustomWorksheetDirectives,
  stripLeadingTaskNumbers,
  validateTaskMatchesCaseScope,
} from './worksheetGrammarValidator';
import { buildWorksheetPagePlan, stripArabicAndExplanationsForPrint } from './worksheetPrintEngine';

test('Strict pure Akkusativ (typed & catalog-selected) contains 0 Dativ sentences and exact header title', () => {
  for (const level of ['A1', 'A2', 'B1'] as const) {
    for (const count of [25, 30, 50] as const) {
      const fromTyped = generateWorksheetExercise({
        level,
        customTopicText: 'Akkusativ',
        count,
        seed: 4242,
      });

      assert.equal(fromTyped.exercise.tasks.length, count);
      assert.equal(fromTyped.exercise.title, `Akkusativ – Niveau ${level} (${count} Aufgaben)`);
      assert.equal(fromTyped.qualityReport.scope, 'akkusativ');
      assert.equal(fromTyped.qualityReport.passed, true);

      for (const task of fromTyped.exercise.tasks) {
        const check = validateTaskMatchesCaseScope(task, 'akkusativ');
        assert.equal(
          check.valid,
          true,
          `Pure Akkusativ (${level}/${count}) failed on #${task.number}: "${task.prompt}" -> "${task.solution}" (${check.reason})`
        );
        assert.equal(/^\d+\s*[.)]/.test(task.prompt), false, `Double number found in prompt: ${task.prompt}`);
        assert.equal(
          /\b(?:erklärt|hilft|helfe|danken|gefällt|gehört|schmeckt|folgt|passt|gratulieren|antworte|vertraue)\b/i.test(
            task.prompt
          ),
          false,
          `Dativ/ditransitive verb leaked into pure Akkusativ: "${task.prompt}"`
        );
      }

      const fromCatalog = generateWorksheetExercise({
        level,
        topicId: 'akkusativ',
        count,
        seed: 7373,
      });
      assert.equal(fromCatalog.exercise.tasks.length, count);
      assert.equal(fromCatalog.exercise.title, `Akkusativ – Niveau ${level} (${count} Aufgaben)`);
      for (const task of fromCatalog.exercise.tasks) {
        assert.equal(validateTaskMatchesCaseScope(task, 'akkusativ').valid, true);
      }
    }
  }
});

test('Strict pure Dativ (typed & catalog-selected) contains 0 pure Akkusativ sentences and exact header title', () => {
  for (const level of ['A1', 'A2', 'B1'] as const) {
    for (const count of [25, 30, 50] as const) {
      const fromTyped = generateWorksheetExercise({
        level,
        customTopicText: 'Dativ',
        count,
        seed: 5151,
      });

      assert.equal(fromTyped.exercise.tasks.length, count);
      assert.equal(fromTyped.exercise.title, `Dativ – Niveau ${level} (${count} Aufgaben)`);
      assert.equal(fromTyped.qualityReport.scope, 'dativ');
      assert.equal(fromTyped.qualityReport.passed, true);

      for (const task of fromTyped.exercise.tasks) {
        const check = validateTaskMatchesCaseScope(task, 'dativ');
        assert.equal(
          check.valid,
          true,
          `Pure Dativ (${level}/${count}) failed on #${task.number}: "${task.prompt}" -> "${task.solution}" (${check.reason})`
        );
        assert.equal(/^\d+\s*[.)]/.test(task.prompt), false, `Double number found in prompt: ${task.prompt}`);
        assert.equal(
          /\b(?:besuche|besuchen|brauche|brauchen|suche|sucht|frage|ruft\b.*\ban|liest|treffen|kenne|bezahlt|fotografiert|lade\b.*\bein|verstehe)\b/i.test(
            task.prompt
          ),
          false,
          `Pure Akkusativ verb leaked into pure Dativ: "${task.prompt}"`
        );
      }

      const fromCatalog = generateWorksheetExercise({
        level,
        topicId: 'dativ',
        count,
        seed: 8181,
      });
      assert.equal(fromCatalog.exercise.tasks.length, count);
      assert.equal(fromCatalog.exercise.title, `Dativ – Niveau ${level} (${count} Aufgaben)`);
      for (const task of fromCatalog.exercise.tasks) {
        assert.equal(validateTaskMatchesCaseScope(task, 'dativ').valid, true);
      }
    }
  }
});

test('Akkusativ und Dativ (mixed) yields balanced mix of BOTH cases and exact mixed title', () => {
  const res = generateWorksheetExercise({
    level: 'A1',
    customTopicText: 'Akkusativ und Dativ',
    count: 30,
    seed: 9090,
  });

  assert.equal(res.exercise.tasks.length, 30);
  assert.equal(res.exercise.title, 'Akkusativ und Dativ – Niveau A1 (30 Aufgaben)');
  assert.equal(res.qualityReport.scope, 'akkusativ-dativ');

  const akkCount = res.exercise.tasks.filter((t) => validateTaskMatchesCaseScope(t, 'akkusativ').valid).length;
  const datCount = res.exercise.tasks.filter((t) => validateTaskMatchesCaseScope(t, 'dativ').valid).length;
  assert.ok(akkCount >= 12, `Expected >= 12 Akkusativ tasks in 30-task mixed sheet, got ${akkCount}`);
  assert.ok(datCount >= 12, `Expected >= 12 Dativ tasks in 30-task mixed sheet, got ${datCount}`);
});

test('Custom instructor directives (Verben mit 2 Ergänzungen, Multiple Choice A/B/C, leichter Wortschatz, 30 Aufgaben) are faithfully honored', () => {
  const dir1 = parseCustomWorksheetDirectives('Verben mit 2 Ergänzungen, 30 Aufgaben, leichter Wortschatz');
  assert.equal(dir1.caseScope, 'zwei-ergaenzungen');
  assert.equal(dir1.requestedCount, 30);
  assert.equal(dir1.easyVocabulary, true);

  const zweiRes = generateWorksheetExercise({
    level: 'A2',
    customTopicText: 'Verben mit 2 Ergänzungen, 30 Aufgaben, leichter Wortschatz',
    count: 25, // Overridden by "30 Aufgaben" written in text!
    seed: 3030,
  });
  assert.equal(zweiRes.exercise.tasks.length, 30);
  assert.equal(
    zweiRes.exercise.title,
    'Verben mit 2 Ergänzungen (Dativ + Akkusativ) – Niveau A2 (30 Aufgaben)'
  );
  for (const t of zweiRes.exercise.tasks) {
    assert.equal(validateTaskMatchesCaseScope(t, 'zwei-ergaenzungen').valid, true);
  }

  // Multiple Choice A/B/C on pure Akkusativ
  const mcRes = generateWorksheetExercise({
    level: 'A1',
    customTopicText: 'Akkusativ, Multiple Choice A/B/C, leichter Wortschatz, 30 Aufgaben',
    count: 25,
    seed: 6060,
  });
  assert.equal(mcRes.exercise.tasks.length, 30);
  assert.equal(mcRes.exercise.title, 'Akkusativ (Multiple Choice A/B/C) – Niveau A1 (30 Aufgaben)');
  for (const t of mcRes.exercise.tasks) {
    assert.ok(t.prompt.includes('A)') && t.prompt.includes('B)') && t.prompt.includes('C)'), `Missing A/B/C options: ${t.prompt}`);
    assert.match(t.solution, /^[A-C]\)\s+.+$/, `MC solution must include A/B/C letter: ${t.solution}`);
    assert.equal(validateTaskMatchesCaseScope(t, 'akkusativ').valid, true);
  }
});

test('Double numbering ("1. 1. Er erklärt...") is completely eliminated everywhere', () => {
  assert.equal(
    stripLeadingTaskNumbers('1. 1. Er erklärt dem Schüler die Regel.'),
    'Er erklärt dem Schüler die Regel.'
  );
  assert.equal(
    stripLeadingTaskNumbers('01) 1. Ich besuche meinen Onkel.'),
    'Ich besuche meinen Onkel.'
  );
  assert.equal(
    stripArabicAndExplanationsForPrint('1. 1. Er erklärt _______________ (die Schüler) den Unterschied.'),
    'Er erklärt _______________ (die Schüler) den Unterschied.'
  );

  const audited = auditAndSanitizeTasks(
    [
      { prompt: '1. 1. Ich besuche _______________ (mein Onkel) am Sonntag.', solution: '1. meinen Onkel' },
      { prompt: '2. Ich helfe _______________ (mein Vater) im Garten.', solution: 'meinem Vater' }, // Must be REJECTED for pure Akkusativ!
    ],
    'akkusativ'
  );

  assert.equal(audited.tasks.length, 1);
  assert.equal(audited.report.rejectedCount, 1);
  assert.equal(audited.tasks[0].number, 1);
  assert.equal(audited.tasks[0].prompt, 'Ich besuche _______________ (mein Onkel) am Sonntag.');
  assert.equal(audited.tasks[0].solution, 'meinen Onkel');
});

test('Student sheets never reveal solutions and solution sheet matches 1:1 (Blatt 1, Blatt 2, Separates Lösungsblatt)', () => {
  const res30 = generateWorksheetExercise({
    level: 'A1',
    customTopicText: 'Akkusativ',
    count: 30,
    seed: 1212,
  });

  const plan = buildWorksheetPagePlan(res30.exercise);
  assert.equal(plan.studentPages.length, 2, '30 tasks must cleanly split into Blatt 1 (1-25) & Blatt 2 (26-30)');
  assert.equal(plan.studentPages[0].tasks.length, 25);
  assert.equal(plan.studentPages[1].tasks.length, 5);
  assert.equal(plan.solutionPages.length, 1, 'Blatt 3 must be the separate solution sheet');
  assert.equal(plan.solutionPages[0].tasks.length, 30);

  // Verify every student prompt hides the solution and has zero leading numbers
  for (const page of plan.studentPages) {
    for (const task of page.tasks) {
      assert.equal(/^\d+\s*[.)]/.test(task.prompt), false);
      assert.equal(task.prompt.includes(task.solution), false, `Student prompt leaked solution: "${task.prompt}" contains "${task.solution}"`);
    }
  }

  // Verify 1:1 numbering between student pages and solution page
  const allStudentNums = plan.studentPages.flatMap((p) => p.tasks.map((t) => t.number));
  const allSolutionNums = plan.solutionPages.flatMap((p) => p.tasks.map((t) => t.number));
  assert.deepEqual(allStudentNums, allSolutionNums);
  assert.equal(allSolutionNums[0], 1);
  assert.equal(allSolutionNums[29], 30);
});

test('Specialized catalog queries still route to their exact dedicated topics (no regressions)', () => {
  assert.equal(detectRequestedCaseScope(null, 'Wechselpräpositionen (Akkusativ/Dativ)'), 'general');
  assert.equal(matchTopicsFromFreeText('Wechselpräpositionen', 'A2')[0]?.id, 'wechselpraepositionen');
  assert.equal(matchTopicsFromFreeText('Akkusativ', 'A1')[0]?.id, 'akkusativ');
  assert.equal(matchTopicsFromFreeText('Dativ', 'A1')[0]?.id, 'dativ');
  assert.equal(matchTopicsFromFreeText('Akkusativ und Dativ', 'A1')[0]?.id, 'akkusativ-und-dativ');
  assert.equal(matchTopicsFromFreeText('Verben mit 2 Ergänzungen', 'A2')[0]?.id, 'verben-zwei-ergaenzungen');

  const mc = formatTaskAsMultipleChoiceABC(
    { prompt: 'Ich besuche _______________ (mein Onkel).', solution: 'meinen Onkel' },
    'akkusativ',
    1
  );
  assert.ok(mc.prompt.includes('B) meinen Onkel'));
  assert.equal(mc.solution, 'B) meinen Onkel');
});
