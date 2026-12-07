import assert from 'node:assert/strict';
import test from 'node:test';
import type { DozentenStudioLesson } from '../types/dozentenStudio';
import type { StudioWorksheetExercise } from '../types/worksheetPrint';
import {
  A1_INTENSIVE_WORKSHEET_TEMPLATE,
  buildWorksheetPagePlan,
  convertDozentenLessonToWorksheet,
  ensureTaskWriteLine,
  formatTasksToQuickInput,
  parseQuickTasksInput,
  stripArabicAndExplanationsForPrint,
  WORKSHEET_TASKS_PER_PAGE,
} from './worksheetPrintEngine';

const ARABIC_REGEX = /[\u0600-\u06FF]/;

test('A1_INTENSIVE_WORKSHEET_TEMPLATE provides exactly 25 pure-German tasks and 25 solutions', () => {
  assert.equal(
    A1_INTENSIVE_WORKSHEET_TEMPLATE.title,
    'A1-Intensivtraining: Lektionen 1–3 & Imperativ (25 Aufgaben)'
  );
  assert.equal(A1_INTENSIVE_WORKSHEET_TEMPLATE.level, 'A1');
  assert.equal(A1_INTENSIVE_WORKSHEET_TEMPLATE.tasks.length, 25);

  A1_INTENSIVE_WORKSHEET_TEMPLATE.tasks.forEach((task, idx) => {
    assert.equal(task.number, idx + 1);
    assert.ok(!ARABIC_REGEX.test(task.prompt), `Task ${task.number} must not contain Arabic`);
    assert.ok(!ARABIC_REGEX.test(task.solution), `Solution ${task.number} must not contain Arabic`);
    assert.ok(task.prompt.includes('_______________'), `Task ${task.number} must include a clear write line`);
    assert.ok(task.solution.trim().length > 0, `Task ${task.number} must have a solution`);
  });
});

test('buildWorksheetPagePlan builds exact 2-page DIN-A4 plan for 25 tasks (Page 1 Student + Page 2 Separate Solutions)', () => {
  const plan = buildWorksheetPagePlan(A1_INTENSIVE_WORKSHEET_TEMPLATE);

  assert.equal(WORKSHEET_TASKS_PER_PAGE, 25);
  assert.equal(plan.totalTasks, 25);
  assert.equal(plan.totalPages, 2);
  assert.equal(plan.studentPages.length, 1);
  assert.equal(plan.solutionPages.length, 1);

  const studentPage = plan.studentPages[0];
  assert.equal(studentPage.pageNumber, 1);
  assert.equal(studentPage.totalPages, 2);
  assert.equal(studentPage.startTaskNumber, 1);
  assert.equal(studentPage.endTaskNumber, 25);
  assert.equal(studentPage.tasks.length, 25);

  const solutionPage = plan.solutionPages[0];
  assert.equal(solutionPage.pageNumber, 2);
  assert.equal(solutionPage.totalPages, 2);
  assert.equal(solutionPage.startTaskNumber, 1);
  assert.equal(solutionPage.endTaskNumber, 25);
  assert.equal(solutionPage.tasks.length, 25);
});

test('buildWorksheetPagePlan auto-splits >25 tasks into 25-task student sheets with solutions strictly at the end', () => {
  const fiftyFiveTasks = Array.from({ length: 55 }, (_, i) => ({
    number: i + 1,
    prompt: `Aufgabe ${i + 1}: Ich ___ heute Deutsch.`,
    solution: `lerne ${i + 1}`,
  }));

  const bigExercise: StudioWorksheetExercise = {
    id: 'big-55',
    title: 'Großes Grammatikpaket (55 Aufgaben)',
    level: 'B1',
    category: 'Grammatik',
    tasks: fiftyFiveTasks,
    createdAt: '2026-01-01T00:00:00.000Z',
    updatedAt: '2026-01-01T00:00:00.000Z',
  };

  const plan = buildWorksheetPagePlan(bigExercise);

  // 55 tasks -> 3 student sheets (1-25, 26-50, 51-55) + 2 solution sheets (1-50, 51-55) = 5 pages
  assert.equal(plan.studentPages.length, 3);
  assert.equal(plan.solutionPages.length, 2);
  assert.equal(plan.totalPages, 5);

  assert.equal(plan.studentPages[0].startTaskNumber, 1);
  assert.equal(plan.studentPages[0].endTaskNumber, 25);
  assert.equal(plan.studentPages[0].pageNumber, 1);

  assert.equal(plan.studentPages[1].startTaskNumber, 26);
  assert.equal(plan.studentPages[1].endTaskNumber, 50);
  assert.equal(plan.studentPages[1].pageNumber, 2);

  assert.equal(plan.studentPages[2].startTaskNumber, 51);
  assert.equal(plan.studentPages[2].endTaskNumber, 55);
  assert.equal(plan.studentPages[2].pageNumber, 3);

  // Solution pages start strictly after all student pages
  assert.equal(plan.solutionPages[0].pageNumber, 4);
  assert.equal(plan.solutionPages[0].startTaskNumber, 1);
  assert.equal(plan.solutionPages[0].endTaskNumber, 50);
  assert.equal(plan.solutionPages[1].pageNumber, 5);
  assert.equal(plan.solutionPages[1].startTaskNumber, 51);
  assert.equal(plan.solutionPages[1].endTaskNumber, 55);
});

test('stripArabicAndExplanationsForPrint & ensureTaskWriteLine sanitize bilingual prompts cleanly', () => {
  const dirty = '1. Ich ___ (kommen) aus Marokko (أنا من المغرب). Erklärung: Präsens 1. Person.';
  const clean = stripArabicAndExplanationsForPrint(dirty);
  assert.equal(clean, 'Ich ___ (kommen) aus Marokko.');
  assert.ok(!ARABIC_REGEX.test(clean));

  assert.equal(
    ensureTaskWriteLine('Ich ___ aus Berlin.'),
    'Ich _______________ aus Berlin.'
  );
  assert.equal(
    ensureTaskWriteLine('Wie heißt du?'),
    'Wie heißt du? _______________'
  );
});

test('parseQuickTasksInput & formatTasksToQuickInput round-trip tasks cleanly', () => {
  const raw = [
    '1. Hallo, ich ___ (sein) Karim. | bin',
    '2. Woher ___ (kommen) ihr? => kommt',
    'Wir ___ (wohnen) in Köln. ;; wohnen',
  ].join('\n');

  const parsed = parseQuickTasksInput(raw);
  assert.equal(parsed.length, 3);
  assert.equal(parsed[0].number, 1);
  assert.equal(parsed[0].prompt, 'Hallo, ich ___ (sein) Karim.');
  assert.equal(parsed[0].solution, 'bin');
  assert.equal(parsed[1].solution, 'kommt');
  assert.equal(parsed[2].solution, 'wohnen');

  const roundTrip = parseQuickTasksInput(formatTasksToQuickInput(parsed));
  assert.deepEqual(roundTrip, parsed);
});

test('convertDozentenLessonToWorksheet strips Arabic and preserves all tasks cleanly', () => {
  const mockLesson = {
    id: 'lesson-1',
    title: 'Perfekt Training (الماضي التام)',
    topic: 'Perfekt',
    categoryLabel: 'Grammatik',
    level: 'A2',
    supportLang: 'ar',
    includeLesson: true,
    includeExercises: true,
    includeSolutions: true,
    exerciseCount: 25,
    exerciseTypes: ['lueckentext'],
    createdAt: '2026-01-01T00:00:00.000Z',
    updatedAt: '2026-01-01T00:00:00.000Z',
    exercises: [
      {
        id: 'e1',
        number: 1,
        type: 'lueckentext',
        prompt: 'Gestern ___ ich ein Buch gelesen. (قرأت كتاباً)',
        answer: 'habe',
      },
      {
        id: 'e2',
        number: 2,
        type: 'lueckentext',
        prompt: 'Er ___ nach München gefahren.',
        answer: 'ist',
      },
    ],
  } as unknown as DozentenStudioLesson;

  const converted = convertDozentenLessonToWorksheet(mockLesson);
  assert.equal(converted.title, 'Perfekt Training');
  assert.equal(converted.tasks.length, 2);
  assert.ok(!ARABIC_REGEX.test(converted.tasks[0].prompt));
  assert.equal(converted.tasks[0].solution, 'habe');
  assert.equal(converted.tasks[1].solution, 'ist');
});
