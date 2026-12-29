import type { DozentenStudioLesson } from '../types/dozentenStudio';
import type { CustomLessonRecord } from '../types/exam';
import type {
  StudioWorksheetExercise,
  WorksheetLevel,
  WorksheetPagePlan,
  WorksheetSolutionPage,
  WorksheetStudentPage,
  WorksheetTaskItem,
} from '../types/worksheetPrint';
import { stripLeadingTaskNumbers } from './worksheetGrammarValidator';
import { buildSingleWorksheetInstruction } from '../data/worksheetBilingualGrammarRules';

export const WORKSHEET_TASKS_PER_PAGE = 25;
export const WORKSHEET_SOLUTIONS_PER_PAGE = 50;
export const WORKSHEET_HEADER_BRAND =
  'GOGERMANY · DEUTSCH LERNEN MIT PROF. KHALID (GOGERMANY.CLUB)';
export const WORKSHEET_FOOTER_BRAND =
  'GoGermany · Deutsch lernen mit Prof. Khalid (gogermany.club)';

const STORAGE_KEY = 'gogermany_admin_exercise_studio_worksheets_v1';

/**
 * Prefilled starter template requested by Prof. Khalid:
 * „A1-Intensivtraining: Lektionen 1–3 & Imperativ (25 Aufgaben)“
 * Pure German, compact, zero Arabic, zero grammar explanations on the student sheet.
 */
export const A1_INTENSIVE_WORKSHEET_TEMPLATE: StudioWorksheetExercise = {
  id: 'tpl-a1-intensiv-lektionen-1-3-imperativ',
  title: 'A1-Intensivtraining: Lektionen 1–3 & Imperativ (25 Aufgaben)',
  level: 'A1',
  category: 'Lektionen 1–3 · Präsens, Artikel & Imperativ',
  isBuiltInTemplate: true,
  createdAt: '2026-01-01T08:00:00.000Z',
  updatedAt: '2026-01-01T08:00:00.000Z',
  tasks: [
    // Lektion 1: Begrüßung, Vorstellung, Herkunft, Verben im Präsens (1–7)
    {
      number: 1,
      prompt: 'Hallo! Ich _______________ (heißen) Sara und komme aus Marokko.',
      solution: 'heiße',
    },
    {
      number: 2,
      prompt: 'Woher _______________ (kommen) du? – Ich komme aus Rabat.',
      solution: 'kommst',
    },
    {
      number: 3,
      prompt: 'Frau Weber _______________ (wohnen) seit zwei Jahren in München.',
      solution: 'wohnt',
    },
    {
      number: 4,
      prompt: 'Wir _______________ (lernen) zusammen Deutsch bei GoGermany.',
      solution: 'lernen',
    },
    {
      number: 5,
      prompt: '_______________ (sein) ihr heute Abend zu Hause?',
      solution: 'Seid',
    },
    {
      number: 6,
      prompt: 'Herr Alami _______________ (sprechen) Arabisch, Französisch und Deutsch.',
      solution: 'spricht',
    },
    {
      number: 7,
      prompt: '_______________ (Wie / Wo / Wer) ist Ihre Telefonnummer, bitte?',
      solution: 'Wie',
    },

    // Lektion 2: Familie, Beruf, haben, Possessivartikel & Negation (8–13)
    {
      number: 8,
      prompt: 'Mein Bruder _______________ (haben) einen neuen Job in Berlin.',
      solution: 'hat',
    },
    {
      number: 9,
      prompt: '_______________ (haben) Sie Kinder, Frau Becker?',
      solution: 'Haben',
    },
    {
      number: 10,
      prompt: 'Das ist _______________ (mein / meine) Schwester. Sie ist Ärztin.',
      solution: 'meine',
    },
    {
      number: 11,
      prompt: 'Ich trinke morgens _______________ (kein / keine) Kaffee, sondern Tee.',
      solution: 'keinen',
    },
    {
      number: 12,
      prompt: 'Am Sonntag _______________ (arbeiten) mein Vater nicht.',
      solution: 'arbeitet',
    },
    {
      number: 13,
      prompt: 'Wir haben heute leider _______________ (kein / keine) Zeit für einen Kaffee.',
      solution: 'keine',
    },

    // Lektion 3: Einkaufen, Artikel (Nom./Akk.), Alltag & Uhrzeit (14–18)
    {
      number: 14,
      prompt: 'Auf dem Tisch steht _______________ (ein / eine) Glas Wasser.',
      solution: 'ein',
    },
    {
      number: 15,
      prompt: 'Ich kaufe auf dem Markt _______________ (ein / einen) Apfel und zwei Bananen.',
      solution: 'einen',
    },
    {
      number: 16,
      prompt: 'Was _______________ (kosten) das Brot und die Milch zusammen?',
      solution: 'kosten',
    },
    {
      number: 17,
      prompt: 'Der Deutschkurs beginnt _______________ (am / um) 9:30 Uhr.',
      solution: 'um',
    },
    {
      number: 18,
      prompt: 'Am Montag _______________ (fahren) Nadia mit dem Bus zur Schule.',
      solution: 'fährt',
    },

    // Imperativ: du-, ihr- und Sie-Form (19–25)
    {
      number: 19,
      prompt: 'Imperativ (du): _______________ (kommen) bitte schnell herein!',
      solution: 'Komm',
    },
    {
      number: 20,
      prompt: 'Imperativ (du): _______________ (lesen) den Text bitte noch einmal laut!',
      solution: 'Lies',
    },
    {
      number: 21,
      prompt: 'Imperativ (du): _______________ (sprechen) bitte etwas langsamer!',
      solution: 'Sprich',
    },
    {
      number: 22,
      prompt: 'Imperativ (du): _______________ (nehmen) heute einen Regenschirm mit!',
      solution: 'Nimm',
    },
    {
      number: 23,
      prompt: 'Imperativ (ihr): _______________ (öffnen) bitte eure Bücher auf Seite 12!',
      solution: 'Öffnet',
    },
    {
      number: 24,
      prompt: 'Imperativ (ihr): _______________ (sein) bitte pünktlich um 8 Uhr im Raum!',
      solution: 'Seid',
    },
    {
      number: 25,
      prompt: 'Imperativ (Sie): _______________ (wiederholen) den Satz bitte noch einmal!',
      solution: 'Wiederholen Sie',
    },
  ],
};

/**
 * Strips Arabic script, bidirectional markers, and noisy grammar explanation prefixes
 * so the printed student worksheet stays 100% pure German and compact.
 */
export function stripArabicAndExplanationsForPrint(raw: string): string {
  if (!raw) return '';
  let cleaned = raw
    // Remove Arabic Unicode blocks & RTL marks
    .replace(/[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF\u200E\u200F\u202A-\u202E]+/g, '')
    // Remove trailing "Erklärung: ..." / "Hinweis: ..." / "Regel: ..." notes
    .replace(/\s*(?:Erklärung|Grammatik(?:-Erklärung)?|Hinweis|Regel)\s*:.*$/i, '')
    // Remove empty parentheses left after stripping Arabic
    .replace(/\(\s*[-·/|–—:,]*\s*\)/g, '')
    // Collapse extra spaces & tidy punctuation (preserve space before split-verb ellipsis "...")
    .replace(/\s{2,}/g, ' ')
    .replace(/\s+([,!?;:])/g, '$1')
    .replace(/\s+\.(?!\.\.)/g, '.')
    .trim();

  // Remove ALL accidental leading numbering like "1. 1. " or "01) 1. " so our own numbering is never doubled
  cleaned = stripLeadingTaskNumbers(cleaned);
  return cleaned;
}

export const REPEATED_TASK_INSTRUCTION_PREFIX_REGEX =
  /^(?:(?:Finde\s+und\s+)?Korrigiere\s+den\s+Fehler(?:\s+im\s+Satz)?|Ordne\s+die\s+Satzteile(?:\s*\([^)]*\))?|Bringe\s+die\s+Satzteile\s+in\s+die\s+richtige\s+Reihenfolge|Setze\s+(?:das\s+richtige\s+Verb|die\s+richtige\s+Form|den\s+richtigen\s+Artikel)\s+ein|Wähle\s+die\s+passende\s+Lösung|Ergänze\s+(?:„es“\s+oder\s+„kein\s+es“|die\s+richtige\s+Form|den\s+Satz)|Aufgabe)\s*:\s*/i;

/**
 * Strips repeated per-item task instructions (which belong ONCE in the exercise header)
 * and unnecessary outer quotation marks wrapping individual exercise sentences.
 */
export function stripRepeatedTaskInstructionAndQuotes(raw: string): string {
  if (!raw) return '';
  let out = raw.trim();

  // Strip repeated leading per-item instruction prefixes (even if accidentally nested)
  while (REPEATED_TASK_INSTRUCTION_PREFIX_REGEX.test(out)) {
    out = out.replace(REPEATED_TASK_INSTRUCTION_PREFIX_REGEX, '').trim();
  }

  // Strip outer quotes right before an answer arrow ("„Satz“ → ___" -> "Satz → ___")
  const arrowMatch = out.match(/^([„"'])([\s\S]+?)([“"'])\s*(→\s*.*)$/);
  if (arrowMatch) {
    const inner = arrowMatch[2].trim();
    const rest = arrowMatch[4].trim();
    // Ensure quotes actually wrap the entire sentence (not two separate quoted fragments)
    if (!inner.includes('“') && !inner.includes('"')) {
      out = `${inner} ${rest}`;
    }
  } else {
    // Strip outer quotes wrapping the whole sentence ("„Satz.“" -> "Satz.")
    const fullQuoteMatch = out.match(/^([„"'])([\s\S]+?)([“"'])$/);
    if (fullQuoteMatch) {
      const inner = fullQuoteMatch[2].trim();
      if (!inner.includes('“') && !inner.includes('"')) {
        out = inner;
      }
    }
  }

  return out.replace(/\s{2,}/g, ' ').trim();
}

/**
 * Ensures every task line on the student sheet has a clean, generous writing line.
 */
export function ensureTaskWriteLine(prompt: string): string {
  const clean = stripRepeatedTaskInstructionAndQuotes(stripArabicAndExplanationsForPrint(prompt));
  if (!clean) return '_______________';
  // Normalize short blanks (3..10 underscores) into crisp uniform 15-underscore lines
  if (/_{3,}/.test(clean)) {
    return clean.replace(/_{3,}/g, '_______________');
  }
  return `${clean} _______________`;
}

/**
 * Splits any worksheet exercise into DIN-A4 student pages (max 25 tasks/page)
 * followed strictly by separate solution page(s) at the very end.
 */
export function buildWorksheetPagePlan(
  exercise: StudioWorksheetExercise,
  tasksPerPage: number = WORKSHEET_TASKS_PER_PAGE
): WorksheetPagePlan {
  const safePerPage = Math.max(1, Math.min(25, Math.floor(tasksPerPage)));
  const normalizedTasks: WorksheetTaskItem[] = exercise.tasks
    .map((task, idx) => ({
      number: idx + 1,
      prompt: ensureTaskWriteLine(task.prompt),
      solution: stripArabicAndExplanationsForPrint(task.solution) || '—',
      explanation: task.explanation ? stripArabicAndExplanationsForPrint(task.explanation) : undefined,
      explanationAr: task.explanationAr ? task.explanationAr.trim() : undefined,
      errorDiff: task.errorDiff,
      categoryTag: task.categoryTag,
    }))
    .filter((task) => task.prompt.trim().length > 0);

  const safeTasks: WorksheetTaskItem[] =
    normalizedTasks.length > 0
      ? normalizedTasks
      : [{ number: 1, prompt: '_______________', solution: '—' }];

  const studentChunks: WorksheetTaskItem[][] = [];
  for (let i = 0; i < safeTasks.length; i += safePerPage) {
    studentChunks.push(safeTasks.slice(i, i + safePerPage));
  }

  const solutionChunks: WorksheetTaskItem[][] = [];
  for (let i = 0; i < safeTasks.length; i += WORKSHEET_SOLUTIONS_PER_PAGE) {
    solutionChunks.push(safeTasks.slice(i, i + WORKSHEET_SOLUTIONS_PER_PAGE));
  }

  const totalPages = studentChunks.length + solutionChunks.length;

  const studentPages: WorksheetStudentPage[] = studentChunks.map((chunk, idx) => ({
    kind: 'student',
    sheetIndex: idx + 1,
    pageNumber: idx + 1,
    totalPages,
    startTaskNumber: chunk[0].number,
    endTaskNumber: chunk[chunk.length - 1].number,
    tasks: chunk,
  }));

  const solutionPages: WorksheetSolutionPage[] = solutionChunks.map((chunk, idx) => ({
    kind: 'solutions',
    pageNumber: studentChunks.length + idx + 1,
    totalPages,
    startTaskNumber: chunk[0].number,
    endTaskNumber: chunk[chunk.length - 1].number,
    tasks: chunk,
  }));

  const resolvedInstruction =
    stripArabicAndExplanationsForPrint(exercise.instruction || '') ||
    buildSingleWorksheetInstruction({
      format: exercise.exerciseFormat,
      topicId: exercise.topicId,
      topicTitle: exercise.title,
    });

  return {
    exerciseTitle: stripArabicAndExplanationsForPrint(exercise.title) || 'GoGermany Arbeitsblatt',
    instruction: resolvedInstruction,
    level: exercise.level,
    totalTasks: safeTasks.length,
    totalPages,
    studentPages,
    solutionPages,
  };
}

/**
 * Parses quick-entry multiline text into tasks.
 * Supported formats per line:
 *   - "Ich ___ (kommen) aus Marokko. | komme"
 *   - "1. Ich ___ (kommen) aus Marokko. => komme"
 *   - "Ich ___ (kommen) aus Marokko. ;; komme"
 *   - Plain task line without separator (solution defaults to "—")
 */
export function parseQuickTasksInput(rawText: string): WorksheetTaskItem[] {
  const lines = rawText
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line.length > 0);

  const items: WorksheetTaskItem[] = [];
  for (const line of lines) {
    let promptPart = line;
    let solutionPart = '';

    if (line.includes('|')) {
      const [left, ...rest] = line.split('|');
      promptPart = left.trim();
      solutionPart = rest.join('|').trim();
    } else if (line.includes('=>')) {
      const [left, ...rest] = line.split('=>');
      promptPart = left.trim();
      solutionPart = rest.join('=>').trim();
    } else if (line.includes(';;')) {
      const [left, ...rest] = line.split(';;');
      promptPart = left.trim();
      solutionPart = rest.join(';;').trim();
    }

    const cleanPrompt = stripArabicAndExplanationsForPrint(promptPart);
    if (!cleanPrompt) continue;

    items.push({
      number: items.length + 1,
      prompt: cleanPrompt,
      solution: stripArabicAndExplanationsForPrint(solutionPart) || '—',
    });
  }

  return items;
}

/**
 * Formats tasks back into editable quick-entry lines ("Aufgabe | Lösung").
 */
export function formatTasksToQuickInput(tasks: WorksheetTaskItem[]): string {
  return tasks
    .map((t) => `${t.prompt} | ${t.solution}`)
    .join('\n');
}

/**
 * Converts a Dozenten-Studio course into a pure-German DIN-A4 printable worksheet.
 */
export function convertDozentenLessonToWorksheet(
  lesson: DozentenStudioLesson
): StudioWorksheetExercise {
  const tasks: WorksheetTaskItem[] =
    lesson.exercises && lesson.exercises.length > 0
      ? lesson.exercises.map((ex, idx) => {
          const promptWithOptions =
            ex.options && ex.options.length > 0
              ? `${ex.prompt} (${ex.options.join(' / ')})`
              : ex.prompt;
          return {
            number: idx + 1,
            prompt: stripArabicAndExplanationsForPrint(promptWithOptions),
            solution: stripArabicAndExplanationsForPrint(ex.answer || '—'),
          };
        })
      : (lesson.sheets ?? [])
          .flatMap((sheet) => sheet.questions ?? [])
          .map((q, idx) => ({
            number: idx + 1,
            prompt: stripArabicAndExplanationsForPrint(q.text),
            solution: stripArabicAndExplanationsForPrint(q.answer || '—'),
          }));

  return {
    id: `dozenten-${lesson.id}`,
    title: stripArabicAndExplanationsForPrint(lesson.title || lesson.topic),
    level: lesson.level as WorksheetLevel,
    category: lesson.categoryLabel || 'Dozenten-Studio',
    tasks:
      tasks.length > 0
        ? tasks
        : [{ number: 1, prompt: `${lesson.topic}: _______________`, solution: '—' }],
    createdAt: lesson.createdAt,
    updatedAt: lesson.updatedAt,
  };
}

/**
 * Converts a B1/B2 CMS CustomLessonRecord into a DIN-A4 printable worksheet.
 */
export function convertCustomLessonToWorksheet(
  lesson: CustomLessonRecord
): StudioWorksheetExercise {
  const tasks: WorksheetTaskItem[] = (lesson.questions ?? []).map((q, idx) => {
    const optionsInline =
      q.options && q.options.length > 0
        ? ` (${q.options.map((o) => `${o.key.toUpperCase()}: ${o.text}`).join(' / ')})`
        : '';
    const correctOption = q.options?.find((o) => o.key === q.correct);
    const solutionText = correctOption
      ? `${q.correct.toUpperCase()}) ${correctOption.text}`
      : q.correct.toUpperCase();
    return {
      number: idx + 1,
      prompt: `${stripArabicAndExplanationsForPrint(q.prompt)}${stripArabicAndExplanationsForPrint(optionsInline)}`,
      solution: stripArabicAndExplanationsForPrint(solutionText),
    };
  });

  return {
    id: `cms-${lesson.id}`,
    title: stripArabicAndExplanationsForPrint(lesson.title),
    level: (lesson.level as WorksheetLevel) || 'B1',
    category: `CMS · ${lesson.module.toUpperCase()}`,
    tasks:
      tasks.length > 0
        ? tasks
        : [{ number: 1, prompt: stripArabicAndExplanationsForPrint(lesson.bodyText || lesson.title), solution: '—' }],
    createdAt: lesson.createdAt,
    updatedAt: lesson.updatedAt,
  };
}

/* ============================================================================
 * LocalStorage Persistence (built-in A1 template always pinned first)
 * ========================================================================== */

export function loadStudioWorksheets(): StudioWorksheetExercise[] {
  const fallback = [A1_INTENSIVE_WORKSHEET_TEMPLATE];
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return fallback;

    const customList: StudioWorksheetExercise[] = [];
    for (const entry of parsed) {
      if (!entry || typeof entry !== 'object') continue;
      const obj = entry as Partial<StudioWorksheetExercise>;
      if (!obj.id || !obj.title || !Array.isArray(obj.tasks) || obj.tasks.length === 0) {
        continue;
      }
      if (obj.id === A1_INTENSIVE_WORKSHEET_TEMPLATE.id) continue;
      customList.push({
        id: String(obj.id),
        title: String(obj.title),
        level: (obj.level as WorksheetLevel) || 'A1',
        category: String(obj.category || 'Eigene Übung'),
        instruction: obj.instruction ? String(obj.instruction) : undefined,
        tasks: obj.tasks.map((t, idx) => ({
          number: idx + 1,
          prompt: stripRepeatedTaskInstructionAndQuotes(stripLeadingTaskNumbers(String(t?.prompt ?? ''))),
          solution: stripLeadingTaskNumbers(String(t?.solution ?? '—')) || '—',
          explanation: t?.explanation ? String(t.explanation) : undefined,
          explanationAr: t?.explanationAr ? String(t.explanationAr) : undefined,
          errorDiff: t?.errorDiff,
          categoryTag: t?.categoryTag ? String(t.categoryTag) : undefined,
        })),
        topicId: obj.topicId ? String(obj.topicId) : undefined,
        exerciseFormat: obj.exerciseFormat,
        bilingualRule: obj.bilingualRule,
        qualitySummary: obj.qualitySummary,
        isBuiltInTemplate: false,
        createdAt: String(obj.createdAt || new Date().toISOString()),
        updatedAt: String(obj.updatedAt || new Date().toISOString()),
      });
    }

    return [A1_INTENSIVE_WORKSHEET_TEMPLATE, ...customList];
  } catch {
    return fallback;
  }
}

export function saveStudioWorksheet(
  exercise: StudioWorksheetExercise
): StudioWorksheetExercise[] {
  const existing = loadStudioWorksheets().filter(
    (item) => item.id !== A1_INTENSIVE_WORKSHEET_TEMPLATE.id && item.id !== exercise.id
  );
  const nowIso = new Date().toISOString();
  const normalized: StudioWorksheetExercise = {
    ...exercise,
    id:
      exercise.id === A1_INTENSIVE_WORKSHEET_TEMPLATE.id
        ? `custom-${Date.now()}`
        : exercise.id || `custom-${Date.now()}`,
    isBuiltInTemplate: false,
    instruction: exercise.instruction ? String(exercise.instruction).trim() : undefined,
    tasks: exercise.tasks.map((t, idx) => ({
      number: idx + 1,
      prompt: stripRepeatedTaskInstructionAndQuotes(stripLeadingTaskNumbers(t.prompt)),
      solution: stripLeadingTaskNumbers(t.solution) || '—',
      explanation: t.explanation ? String(t.explanation).trim() : undefined,
      explanationAr: t.explanationAr ? String(t.explanationAr).trim() : undefined,
      errorDiff: t.errorDiff,
      categoryTag: t.categoryTag,
    })),
    createdAt: exercise.createdAt || nowIso,
    updatedAt: nowIso,
  };

  const nextCustom = [normalized, ...existing];
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextCustom));
    } catch {
      // ignore storage quota errors
    }
  }
  return [A1_INTENSIVE_WORKSHEET_TEMPLATE, ...nextCustom];
}

export function deleteStudioWorksheet(id: string): StudioWorksheetExercise[] {
  if (id === A1_INTENSIVE_WORKSHEET_TEMPLATE.id) {
    return loadStudioWorksheets();
  }
  const nextCustom = loadStudioWorksheets().filter(
    (item) => item.id !== A1_INTENSIVE_WORKSHEET_TEMPLATE.id && item.id !== id
  );
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextCustom));
    } catch {
      // ignore storage quota errors
    }
  }
  return [A1_INTENSIVE_WORKSHEET_TEMPLATE, ...nextCustom];
}
