import type {
  DailyVocabItem,
  DailyVocabLevel,
  DailyVocabPartOfSpeech,
  DailyVocabReviewStatus,
  DailyVocabSet,
} from '../types/dailyVocab';
import type {
  DozentenExerciseItem,
  DozentenGrammarTable,
  DozentenLevel,
  DozentenReviewStatus,
  DozentenStudioLesson,
  DozentenSupportLang,
  DozentenWorksheetSheet,
} from '../types/dozentenStudio';
import {
  formatGermanDate,
  formatIsoDate,
  normalizeDailyVocabItemFormatting,
} from './dailyVocabLogic';
import {
  formatExerciseNumber,
  normalizeDozentenLevel,
  parseDozentenBackupJson,
  sanitizeDozentenLesson,
} from './dozentenStudioLogic';

export const COURSE_AUTHOR_LEVELS: readonly DozentenLevel[] = ['A1', 'A2', 'B1', 'B2'] as const;

export const REVIEW_STATUS_META: Record<
  DozentenReviewStatus,
  { label: string; shortLabel: string; description: string }
> = {
  draft: {
    label: 'Entwurf',
    shortLabel: 'Entwurf',
    description: 'In Bearbeitung – noch nicht für den Kurs freigegeben',
  },
  approved: {
    label: 'Geprüft – Freigegeben',
    shortLabel: 'Geprüft – Freigegeben',
    description: 'Qualität geprüft und für den Unterricht freigegeben',
  },
};

export function normalizeReviewStatus(raw: unknown): DozentenReviewStatus {
  if (typeof raw === 'string') {
    const cleaned = raw.trim().toLowerCase();
    if (
      cleaned === 'approved' ||
      cleaned === 'freigegeben' ||
      cleaned === 'geprüft – freigegeben' ||
      cleaned === 'geprueft' ||
      cleaned === 'published'
    ) {
      return 'approved';
    }
  }
  return 'draft';
}

export function toggleReviewStatus(
  current?: DozentenReviewStatus | DailyVocabReviewStatus
): DozentenReviewStatus {
  return current === 'approved' ? 'draft' : 'approved';
}

/**
 * Neutralizes spreadsheet formula injection (CWE-1236) and formats an RFC-4180 CSV cell.
 */
export function escapeCsvCell(raw: unknown, delimiter = ';'): string {
  let str = String(raw ?? '').replace(/\r\n/g, '\n').replace(/\r/g, '\n');
  if (/^[=+\-@\t]/.test(str)) {
    str = `'${str}`;
  }
  const mustQuote =
    str.includes(delimiter) ||
    str.includes('"') ||
    str.includes('\n') ||
    str.includes(',');
  if (!mustQuote) {
    return str;
  }
  return `"${str.replace(/"/g, '""')}"`;
}

/**
 * Removes a leading Excel formula-protection apostrophe when re-importing GoGermany CSV files.
 */
function unescapeFormulaPrefix(val: string): string {
  return /^'[=+\-@\t]/.test(val) ? val.slice(1) : val;
}

/**
 * Auto-detects `;` (German Excel) vs `,` from the first non-empty header line and parses RFC-4180 rows.
 */
export function parseCsvRows(rawCsv: string): string[][] {
  const cleaned = String(rawCsv ?? '').replace(/^\uFEFF/, '');
  if (!cleaned.trim()) return [];

  // Detect delimiter from first line outside quotes
  let inQ = false;
  let semis = 0;
  let commas = 0;
  for (let i = 0; i < cleaned.length; i += 1) {
    const ch = cleaned[i];
    if (ch === '"') {
      inQ = !inQ;
    } else if (!inQ && (ch === '\n' || ch === '\r')) {
      break;
    } else if (!inQ) {
      if (ch === ';') semis += 1;
      else if (ch === ',') commas += 1;
    }
  }
  const delimiter = semis >= commas ? ';' : ',';

  const rows: string[][] = [];
  let row: string[] = [];
  let cell = '';
  let inQuotes = false;

  for (let i = 0; i < cleaned.length; i += 1) {
    const ch = cleaned[i];
    if (inQuotes) {
      if (ch === '"') {
        if (cleaned[i + 1] === '"') {
          cell += '"';
          i += 1;
        } else {
          inQuotes = false;
        }
      } else {
        cell += ch;
      }
      continue;
    }

    if (ch === '"') {
      inQuotes = true;
    } else if (ch === delimiter) {
      row.push(unescapeFormulaPrefix(cell.trim()));
      cell = '';
    } else if (ch === '\r') {
      if (cleaned[i + 1] === '\n') i += 1;
      row.push(unescapeFormulaPrefix(cell.trim()));
      if (row.some((c) => c.length > 0)) rows.push(row);
      row = [];
      cell = '';
    } else if (ch === '\n') {
      row.push(unescapeFormulaPrefix(cell.trim()));
      if (row.some((c) => c.length > 0)) rows.push(row);
      row = [];
      cell = '';
    } else {
      cell += ch;
    }
  }

  row.push(unescapeFormulaPrefix(cell.trim()));
  if (row.some((c) => c.length > 0)) {
    rows.push(row);
  }
  return rows;
}

/**
 * Synchronizes editable `sheets` with flat `exercises` and `exerciseCount`
 * so A4 Schüler-Arbeitsblatt, Separates Lösungsblatt, and Firestore persistence stay 100% consistent.
 */
export function syncSheetsToExercises(lesson: DozentenStudioLesson): DozentenStudioLesson {
  const sourceSheets: DozentenWorksheetSheet[] =
    lesson.sheets && lesson.sheets.length > 0
      ? lesson.sheets
      : [
          {
            sheetNumber: 1,
            totalSheets: 1,
            subtopic: lesson.subtopic || 'Übungsblatt 1',
            title: `Übung 1: ${lesson.topic || lesson.title}`,
            rangeLabel: 'Aufgaben 01 – 01',
            instruction: 'Ergänzen Sie die passenden Formen.',
            wordBank: [],
            questions: lesson.exercises.map((ex, idx) => ({
              num: formatExerciseNumber(idx + 1),
              text: ex.prompt,
              answer: ex.answer,
              ...(ex.explanation ? { explanation: ex.explanation } : {}),
            })),
          },
        ];

  const totalSheets = sourceSheets.length;
  const exercises: DozentenExerciseItem[] = [];
  const normalizedSheets: DozentenWorksheetSheet[] = [];
  let globalNum = 1;
  const partMap: Array<'A' | 'B' | 'C' | 'D'> = ['A', 'B', 'C', 'D'];

  for (let sIdx = 0; sIdx < sourceSheets.length; sIdx += 1) {
    const sh = sourceSheets[sIdx];
    const startNum = globalNum;
    const questions = sh.questions.map((q, qIdx) => {
      const numStr = formatExerciseNumber(globalNum);
      const itemText = q.text;
      const itemAnswer = q.answer;
      const itemExplanation = q.explanation || '';

      exercises.push({
        number: globalNum,
        type: 'lueckentext',
        typeLabel: 'Lückentext',
        instruction: sh.instruction || 'Ergänzen Sie die passenden Formen.',
        prompt: itemText,
        answer: itemAnswer || '—',
        explanation: itemExplanation,
        blockNumber: sIdx + 1,
        blockPart: partMap[sIdx % 4],
        blockLayout: sh.wordBank.length > 0 ? 'wordbank' : 'lueckentext-context',
        blockTitle: sh.title || `Übung ${sIdx + 1}: ${lesson.topic}`,
        blockInstruction: sh.instruction || 'Ergänzen Sie die passenden Formen.',
        ...(qIdx === 0 && sh.wordBank.length > 0 ? { blockWordBank: sh.wordBank } : {}),
        itemNumberInBlock: qIdx + 1,
      });

      globalNum += 1;
      return {
        num: numStr,
        text: itemText,
        answer: itemAnswer,
        ...(itemExplanation ? { explanation: itemExplanation } : {}),
      };
    });

    const endNum = Math.max(startNum, globalNum - 1);
    normalizedSheets.push({
      ...sh,
      sheetNumber: sIdx + 1,
      totalSheets,
      rangeLabel:
        questions.length > 0
          ? `Aufgaben ${formatExerciseNumber(startNum)} – ${formatExerciseNumber(endNum)}`
          : 'Keine Aufgaben',
      questions,
    });
  }

  return {
    ...lesson,
    includeExercises: exercises.length > 0 || lesson.includeExercises,
    includeSolutions: exercises.length > 0 || lesson.includeSolutions,
    exerciseCount: exercises.length,
    sheets: normalizedSheets,
    exercises,
  };
}

/**
 * Creates a clean, ready-to-edit A1–B2 German course lesson in status 'draft' ("Entwurf")
 * including editable intro text, rules, a starter table, a worksheet sheet, and a separate solution key.
 */
export function createBlankCourseLesson(params: {
  level: DozentenLevel;
  title?: string;
  topic?: string;
  categoryLabel?: string;
  supportLang?: DozentenSupportLang;
}): DozentenStudioLesson {
  const nowIso = new Date().toISOString();
  const level = normalizeDozentenLevel(params.level);
  const topic = (params.topic || `Neue ${level}-Lektion`).trim();
  const title = (params.title || `${level} Kurs: ${topic}`).trim();
  const categoryLabel = (params.categoryLabel || `Eigener Kurs ${level}`).trim();
  const supportLang: DozentenSupportLang = params.supportLang || 'de';
  const id = `kurs_${level.toLowerCase()}_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;

  const base: DozentenStudioLesson = {
    id,
    title,
    topic,
    subtopic: 'Eigener Kursinhalt',
    categoryLabel,
    level,
    reviewStatus: 'draft',
    supportLang,
    includeLesson: true,
    includeExercises: true,
    includeSolutions: true,
    exerciseCount: 3,
    exerciseTypes: ['lueckentext'],
    lessonPart: {
      introDe: `Kurze Einführung zum Thema „${topic}“ auf Niveau ${level}.`,
      introSupport: '',
      learningGoals: [
        `Die wichtigsten Strukturen zu „${topic}“ auf Niveau ${level} sicher verstehen.`,
        'Eigene Beispielsätze korrekt bilden und im Unterricht anwenden.',
      ],
      rules: [
        {
          stepNumber: 1,
          title: 'Kernregel 1',
          explanationDe: 'Hier eigene Erklärung oder Grammatikregel eintragen.',
          formula: 'Subjekt + Verb (Pos. 2) + Ergänzung',
          signalWords: [],
        },
      ],
      tables: [
        {
          title: `Übersichtstabelle: ${topic}`,
          headers: ['Form / Kategorie', 'Beispiel auf Deutsch', 'Hinweis / Übersetzung'],
          rows: [
            ['Beispiel 1', 'Ich lerne heute Deutsch.', 'Präsens'],
            ['Beispiel 2', 'Wir üben gemeinsam im Kurs.', 'Plural'],
          ],
        },
      ],
      merksaetze: ['Achte immer auf die Position des konjugierten Verbs im Satz.'],
      typicalMistakes: [],
      examples: [
        {
          german: 'Ich bereite mich gezielt auf die Prüfung vor.',
          grammarNote: 'Beispielsatz',
        },
      ],
    },
    sheets: [
      {
        sheetNumber: 1,
        totalSheets: 1,
        subtopic: 'Übungsteil 1',
        title: `Übung 1: ${topic}`,
        rangeLabel: 'Aufgaben 01 – 03',
        instruction: 'Ergänzen Sie die passenden Wörter oder Verbformen auf der Schreiblinie.',
        wordBank: [],
        questions: [
          {
            num: '01',
            text: 'Ich ______________ jeden Tag fünfzehn Minuten Deutsch.',
            answer: 'lerne',
            explanation: '1. Person Singular Präsens von „lernen“.',
          },
          {
            num: '02',
            text: 'Wir ______________ morgen zusammen für den Kurs.',
            answer: 'üben',
            explanation: '1. Person Plural Präsens von „üben“.',
          },
          {
            num: '03',
            text: 'Er ______________ eine klare Frage im Unterricht.',
            answer: 'stellt',
            explanation: '3. Person Singular Präsens von „stellen“.',
          },
        ],
      },
    ],
    exercises: [],
    createdAt: nowIso,
    updatedAt: nowIso,
  };

  return syncSheetsToExercises(base);
}

export function duplicateCourseLesson(source: DozentenStudioLesson): DozentenStudioLesson {
  const nowIso = new Date().toISOString();
  const cloned = JSON.parse(JSON.stringify(source)) as DozentenStudioLesson;
  return syncSheetsToExercises({
    ...cloned,
    id: `kurs_${source.level.toLowerCase()}_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    title: `${source.title} (Kopie)`,
    reviewStatus: 'draft',
    createdAt: nowIso,
    updatedAt: nowIso,
  });
}

const COURSE_CSV_HEADERS = [
  'lesson_id',
  'level',
  'status',
  'title',
  'topic',
  'subtopic',
  'category',
  'row_type',
  'section_title',
  'col1',
  'col2',
  'col3',
  'col4',
] as const;

/**
 * Exports one or more A1–B2 course lessons to UTF-8 BOM semicolon CSV (Excel-ready)
 * preserving status, texts/rules, tables, worksheets, and separate solution sheets.
 */
export function serializeCourseLessonsToCsv(lessons: readonly DozentenStudioLesson[]): string {
  const lines: string[] = [COURSE_CSV_HEADERS.join(';')];
  const pushRow = (cells: Array<string | number | undefined>) => {
    lines.push(cells.map((c) => escapeCsvCell(c ?? '', ';')).join(';'));
  };

  for (const rawLesson of lessons) {
    const lesson = syncSheetsToExercises(rawLesson);
    const status = normalizeReviewStatus(lesson.reviewStatus);
    const base = [
      lesson.id,
      lesson.level,
      status,
      lesson.title,
      lesson.topic,
      lesson.subtopic || '',
      lesson.categoryLabel || '',
    ];

    if (lesson.lessonPart) {
      pushRow([
        ...base,
        'meta',
        'Einführung',
        lesson.lessonPart.introDe || '',
        lesson.lessonPart.introSupport || '',
        (lesson.lessonPart.learningGoals || []).join(' | '),
        (lesson.lessonPart.merksaetze || []).join(' | '),
      ]);

      for (const rule of lesson.lessonPart.rules || []) {
        pushRow([
          ...base,
          'rule',
          rule.title,
          rule.explanationDe,
          rule.formula || '',
          rule.explanationSupport || '',
          (rule.signalWords || []).join(', '),
        ]);
      }

      for (const table of lesson.lessonPart.tables || []) {
        pushRow([
          ...base,
          'table_header',
          table.title,
          table.headers.join(' | '),
          '',
          '',
          '',
        ]);
        for (const tRow of table.rows || []) {
          pushRow([
            ...base,
            'table_row',
            table.title,
            tRow.join(' | '),
            '',
            '',
            '',
          ]);
        }
      }

      for (const ex of lesson.lessonPart.examples || []) {
        pushRow([
          ...base,
          'example',
          'Beispielsatz',
          ex.german,
          ex.translationSupport || '',
          ex.grammarNote || '',
          '',
        ]);
      }
    }

    for (const sh of lesson.sheets || []) {
      pushRow([
        ...base,
        'sheet_meta',
        sh.title,
        sh.instruction,
        sh.subtopic || '',
        (sh.wordBank || []).join(' | '),
        String(sh.sheetNumber),
      ]);
      for (const q of sh.questions || []) {
        pushRow([
          ...base,
          'task',
          sh.title,
          q.num,
          q.text,
          q.answer,
          q.explanation || '',
        ]);
      }
    }
  }

  return `\uFEFF${lines.join('\r\n')}`;
}

/**
 * Parses GoGermany structured course CSV OR simple task CSV (`level;title;prompt;answer;explanation`)
 * into sanitized DozentenStudioLesson objects.
 */
export function parseCourseLessonsFromCsv(rawCsv: string): DozentenStudioLesson[] {
  const rows = parseCsvRows(rawCsv);
  if (rows.length < 2) {
    throw new Error('Die CSV-Datei enthält keine importierbaren Kurszeilen.');
  }

  const headerMap = new Map<string, number>();
  rows[0].forEach((h, idx) => {
    headerMap.set(h.trim().toLowerCase().replace(/\s+/g, '_'), idx);
  });

  const isStructuredFormat = headerMap.has('row_type');
  const getCol = (row: string[], ...keys: string[]): string => {
    for (const key of keys) {
      const idx = headerMap.get(key);
      if (idx !== undefined && idx < row.length) {
        return (row[idx] || '').trim();
      }
    }
    return '';
  };

  if (!isStructuredFormat) {
    // Support simple teacher spreadsheets: level;title;prompt;answer;explanation (or topic/instruction)
    const grouped = new Map<
      string,
      {
        level: DozentenLevel;
        title: string;
        topic: string;
        status: DozentenReviewStatus;
        instruction: string;
        questions: Array<{ num: string; text: string; answer: string; explanation?: string }>;
      }
    >();

    for (let i = 1; i < rows.length; i += 1) {
      const r = rows[i];
      const prompt = getCol(r, 'prompt', 'text', 'aufgabe', 'satz', 'frage') || r[2] || '';
      if (!prompt) continue;
      const level = normalizeDozentenLevel(getCol(r, 'level', 'niveau') || r[0] || 'A1');
      const title =
        getCol(r, 'title', 'titel', 'lektion', 'kurs') || r[1] || `${level} Import-Kurs`;
      const topic = getCol(r, 'topic', 'thema') || title;
      const status = normalizeReviewStatus(getCol(r, 'status', 'review_status'));
      const answer = getCol(r, 'answer', 'loesung', 'lösung', 'antwort') || r[3] || '—';
      const explanation = getCol(r, 'explanation', 'begruendung', 'begründung', 'hinweis') || r[4] || '';
      const instruction =
        getCol(r, 'instruction', 'anweisung') ||
        'Ergänzen Sie die passenden Formen korrekt.';

      const key = `${level}::${title}`;
      let entry = grouped.get(key);
      if (!entry) {
        entry = { level, title, topic, status, instruction, questions: [] };
        grouped.set(key, entry);
      }
      entry.questions.push({
        num: formatExerciseNumber(entry.questions.length + 1),
        text: prompt,
        answer,
        ...(explanation ? { explanation } : {}),
      });
    }

    const result: DozentenStudioLesson[] = [];
    for (const g of grouped.values()) {
      const created = createBlankCourseLesson({
        level: g.level,
        title: g.title,
        topic: g.topic,
        categoryLabel: `CSV-Import ${g.level}`,
      });
      created.reviewStatus = g.status;
      created.sheets = [
        {
          sheetNumber: 1,
          totalSheets: 1,
          subtopic: 'CSV-Import',
          title: `Übung 1: ${g.topic}`,
          rangeLabel: `Aufgaben 01 – ${formatExerciseNumber(g.questions.length)}`,
          instruction: g.instruction,
          wordBank: [],
          questions: g.questions,
        },
      ];
      result.push(syncSheetsToExercises(created));
    }

    if (result.length === 0) {
      throw new Error('In der CSV-Datei wurden keine gültigen Kursaufgaben gefunden.');
    }
    return result;
  }

  // Structured GoGermany CSV import
  interface LessonBuilder {
    id: string;
    level: DozentenLevel;
    status: DozentenReviewStatus;
    title: string;
    topic: string;
    subtopic: string;
    categoryLabel: string;
    introDe: string;
    introSupport: string;
    learningGoals: string[];
    merksaetze: string[];
    rules: Array<{
      stepNumber: number;
      title: string;
      explanationDe: string;
      formula?: string;
      explanationSupport?: string;
      signalWords?: string[];
    }>;
    tablesMap: Map<string, DozentenGrammarTable>;
    examples: Array<{ german: string; translationSupport?: string; grammarNote?: string }>;
    sheetsMap: Map<string, DozentenWorksheetSheet>;
  }

  const builders = new Map<string, LessonBuilder>();

  for (let i = 1; i < rows.length; i += 1) {
    const r = rows[i];
    const rowType = getCol(r, 'row_type').toLowerCase();
    if (!rowType) continue;

    const rawId = getCol(r, 'lesson_id').replace(/[^a-zA-Z0-9_-]/g, '');
    const level = normalizeDozentenLevel(getCol(r, 'level') || 'A1');
    const title = getCol(r, 'title') || `${level} Import-Lektion`;
    const topic = getCol(r, 'topic') || title;
    const subtopic = getCol(r, 'subtopic');
    const categoryLabel = getCol(r, 'category') || `Eigener Kurs ${level}`;
    const status = normalizeReviewStatus(getCol(r, 'status'));
    const sectionTitle = getCol(r, 'section_title');
    const col1 = getCol(r, 'col1');
    const col2 = getCol(r, 'col2');
    const col3 = getCol(r, 'col3');
    const col4 = getCol(r, 'col4');

    const key = rawId || `${level}::${title}`;
    let b = builders.get(key);
    if (!b) {
      b = {
        id: rawId.length >= 4 ? rawId : `kurs_csv_${Date.now()}_${builders.size + 1}`,
        level,
        status,
        title,
        topic,
        subtopic,
        categoryLabel,
        introDe: '',
        introSupport: '',
        learningGoals: [],
        merksaetze: [],
        rules: [],
        tablesMap: new Map(),
        examples: [],
        sheetsMap: new Map(),
      };
      builders.set(key, b);
    }

    if (rowType === 'meta') {
      if (col1) b.introDe = col1;
      if (col2) b.introSupport = col2;
      if (col3) {
        b.learningGoals = col3
          .split('|')
          .map((s) => s.trim())
          .filter(Boolean);
      }
      if (col4) {
        b.merksaetze = col4
          .split('|')
          .map((s) => s.trim())
          .filter(Boolean);
      }
    } else if (rowType === 'rule') {
      b.rules.push({
        stepNumber: b.rules.length + 1,
        title: sectionTitle || `Regel ${b.rules.length + 1}`,
        explanationDe: col1,
        ...(col2 ? { formula: col2 } : {}),
        ...(col3 ? { explanationSupport: col3 } : {}),
        signalWords: col4
          ? col4
              .split(',')
              .map((s) => s.trim())
              .filter(Boolean)
          : [],
      });
    } else if (rowType === 'table_header') {
      const tTitle = sectionTitle || `Tabelle ${b.tablesMap.size + 1}`;
      const headers = col1
        .split('|')
        .map((s) => s.trim())
        .filter(Boolean);
      if (headers.length > 0) {
        b.tablesMap.set(tTitle, { title: tTitle, headers, rows: [] });
      }
    } else if (rowType === 'table_row') {
      const tTitle = sectionTitle || `Tabelle ${Math.max(1, b.tablesMap.size)}`;
      const cells = col1.split('|').map((s) => s.trim());
      let tbl = b.tablesMap.get(tTitle);
      if (!tbl) {
        tbl = {
          title: tTitle,
          headers: cells.map((_, idx) => `Spalte ${idx + 1}`),
          rows: [],
        };
        b.tablesMap.set(tTitle, tbl);
      }
      tbl.rows.push(cells);
    } else if (rowType === 'example') {
      if (col1) {
        b.examples.push({
          german: col1,
          ...(col2 ? { translationSupport: col2 } : {}),
          ...(col3 ? { grammarNote: col3 } : {}),
        });
      }
    } else if (rowType === 'sheet_meta') {
      const sTitle = sectionTitle || `Übung ${b.sheetsMap.size + 1}`;
      const existingSheet = b.sheetsMap.get(sTitle);
      const wordBank = col3
        ? col3
            .split('|')
            .map((s) => s.trim())
            .filter(Boolean)
        : [];
      if (existingSheet) {
        existingSheet.instruction = col1 || existingSheet.instruction;
        existingSheet.subtopic = col2 || existingSheet.subtopic;
        existingSheet.wordBank = wordBank;
      } else {
        b.sheetsMap.set(sTitle, {
          sheetNumber: b.sheetsMap.size + 1,
          totalSheets: 1,
          subtopic: col2 || `Blatt ${b.sheetsMap.size + 1}`,
          title: sTitle,
          rangeLabel: 'Aufgaben 01 – 01',
          instruction: col1 || 'Ergänzen Sie die passenden Formen.',
          wordBank,
          questions: [],
        });
      }
    } else if (rowType === 'task') {
      const sTitle = sectionTitle || `Übung 1: ${b.topic}`;
      let sh = b.sheetsMap.get(sTitle);
      if (!sh) {
        sh = {
          sheetNumber: b.sheetsMap.size + 1,
          totalSheets: 1,
          subtopic: `Blatt ${b.sheetsMap.size + 1}`,
          title: sTitle,
          rangeLabel: 'Aufgaben 01 – 01',
          instruction: 'Ergänzen Sie die passenden Formen.',
          wordBank: [],
          questions: [],
        };
        b.sheetsMap.set(sTitle, sh);
      }
      if (col2) {
        sh.questions.push({
          num: col1 || formatExerciseNumber(sh.questions.length + 1),
          text: col2,
          answer: col3 || '—',
          ...(col4 ? { explanation: col4 } : {}),
        });
      }
    }
  }

  const nowIso = new Date().toISOString();
  const parsedLessons: DozentenStudioLesson[] = [];

  for (const b of builders.values()) {
    const sheets = Array.from(b.sheetsMap.values());
    const tables = Array.from(b.tablesMap.values());
    const rawObj: Record<string, unknown> = {
      id: b.id,
      title: b.title,
      topic: b.topic,
      subtopic: b.subtopic || undefined,
      categoryLabel: b.categoryLabel,
      level: b.level,
      reviewStatus: b.status,
      supportLang: b.introSupport ? 'ar' : 'de',
      includeLesson: true,
      includeExercises: sheets.length > 0,
      includeSolutions: sheets.length > 0,
      lessonPart: {
        introDe: b.introDe || `Unterrichtsmaterial zu „${b.topic}“ (${b.level}).`,
        introSupport: b.introSupport || undefined,
        learningGoals: b.learningGoals,
        rules: b.rules,
        tables,
        merksaetze: b.merksaetze,
        typicalMistakes: [],
        examples: b.examples,
      },
      sheets,
      createdAt: nowIso,
      updatedAt: nowIso,
    };

    const sanitized = sanitizeDozentenLesson(rawObj, {
      id: b.id,
      topic: b.topic,
      categoryLabel: b.categoryLabel,
      level: b.level,
      supportLang: b.introSupport ? 'ar' : 'de',
      includeLesson: true,
      includeExercises: sheets.length > 0,
      includeSolutions: sheets.length > 0,
      exerciseCount: 25,
      exerciseTypes: ['lueckentext'],
    });
    parsedLessons.push(syncSheetsToExercises(sanitized));
  }

  if (parsedLessons.length === 0) {
    throw new Error('In der CSV-Datei wurden keine gültigen GoGermany-Kurse gefunden.');
  }

  return parsedLessons;
}

/**
 * Detects structured German grammar document JSON files using `{ dokument, abschnitte }`
 * (such as exported grammar chapters like `verben_2d4b33af.json`).
 */
export function isStructuredGrammarDocJson(value: unknown): value is Record<string, unknown> {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return false;
  const obj = value as Record<string, unknown>;
  return (
    Boolean(obj.dokument && typeof obj.dokument === 'object' && !Array.isArray(obj.dokument)) &&
    Array.isArray(obj.abschnitte) &&
    obj.abschnitte.length > 0
  );
}

function asObj(val: unknown): Record<string, unknown> | null {
  return val && typeof val === 'object' && !Array.isArray(val)
    ? (val as Record<string, unknown>)
    : null;
}

function asStr(val: unknown): string {
  return typeof val === 'string' ? val.trim() : '';
}

function asStrArray(val: unknown): string[] {
  return Array.isArray(val)
    ? val.map((item) => (typeof item === 'string' ? item.trim() : '')).filter(Boolean)
    : [];
}

function slugifyIdPart(text: string): string {
  return text
    .toLowerCase()
    .replace(/ä/g, 'ae')
    .replace(/ö/g, 'oe')
    .replace(/ü/g, 'ue')
    .replace(/ß/g, 'ss')
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '')
    .slice(0, 32);
}

function detectGrammarDocLevel(docObj: Record<string, unknown>, abschnitte: unknown[]): DozentenLevel {
  const explicit = asStr(docObj.niveau || docObj.level).toUpperCase();
  if (['A1', 'A2', 'B1', 'B2', 'C1', 'C2'].includes(explicit)) {
    return explicit as DozentenLevel;
  }
  const combinedText = `${asStr(docObj.titel)} ${asStr(docObj.untertitel)} ${JSON.stringify(abschnitte).slice(0, 1200)}`.toLowerCase();
  if (/\b(konjunktiv\s*i|passiversatz|nominalisierung)\b/.test(combinedText) && !/was man über verben wissen sollte/.test(combinedText)) {
    return 'B2';
  }
  if (/\b(plusquamperfekt|futur\s*ii|nebensätze|relativsätze)\b/.test(combinedText) && !/was man über verben wissen sollte/.test(combinedText)) {
    return 'B1';
  }
  return 'A1';
}

/**
 * Converts a structured German grammar JSON document (`{ dokument, abschnitte }`)
 * into a complete, editable GoGermany `DozentenStudioLesson` with texts/rules,
 * up to 6 structured tables, examples, Merksätze, and ready-to-print A4 worksheet + solution sheets.
 */
export function convertStructuredGrammarDocToLesson(
  rawDoc: Record<string, unknown>,
  options?: {
    id?: string;
    level?: DozentenLevel;
    reviewStatus?: DozentenReviewStatus;
    categoryLabel?: string;
  }
): DozentenStudioLesson {
  const dok = asObj(rawDoc.dokument) ?? {};
  const abschnitte = Array.isArray(rawDoc.abschnitte) ? rawDoc.abschnitte : [];
  const docTitle = asStr(dok.titel) || 'Grammatik-Lektion';
  const docSubtitle = asStr(dok.untertitel);
  const level = options?.level ?? detectGrammarDocLevel(dok, abschnitte);
  const reviewStatus = normalizeReviewStatus(options?.reviewStatus ?? 'draft');
  const nowIso = new Date().toISOString();

  const slug = slugifyIdPart(docTitle) || 'grammatik';
  const id =
    options?.id && /^[a-zA-Z0-9_-]{4,80}$/.test(options.id)
      ? options.id
      : `kurs_${level.toLowerCase()}_${slug}_${Date.now().toString(36)}`;

  const introParagraphs: string[] = [];
  const learningGoals: string[] = [];
  const merksaetze: string[] = [];
  const rules: Array<{
    stepNumber: number;
    title: string;
    explanationDe: string;
    formula?: string;
    signalWords?: string[];
  }> = [];
  const tables: DozentenGrammarTable[] = [];
  const examples: Array<{ german: string; grammarNote?: string }> = [];

  const pushUnique = (list: string[], value: string) => {
    const clean = value.trim();
    if (clean && !list.includes(clean)) {
      list.push(clean);
    }
  };

  const pushExample = (sentence: string, note?: string) => {
    const clean = sentence.trim();
    if (!clean) return;
    if (!examples.some((ex) => ex.german === clean)) {
      examples.push({ german: clean, ...(note ? { grammarNote: note } : {}) });
    }
  };

  // Worksheet builders populated directly from the document content
  const conjugationTasks: Array<{ text: string; answer: string; explanation: string }> = [];
  const subjectQuestionTasks: Array<{ text: string; answer: string; explanation: string }> = [];

  for (let idx = 0; idx < abschnitte.length; idx += 1) {
    const sec = asObj(abschnitte[idx]);
    if (!sec) continue;

    const secNum = typeof sec.nummer === 'number' ? sec.nummer : idx + 1;
    const secTitle = asStr(sec.titel) || `Abschnitt ${secNum}`;
    const secDesc = asStr(sec.beschreibung) || asStr(sec.definition) || asStr(sec.einleitung);

    if (secDesc && introParagraphs.length < 2) {
      introParagraphs.push(secDesc);
    }
    pushUnique(learningGoals, `${secNum}. ${secTitle.replace(/\.$/, '')} sicher verstehen und anwenden.`);

    const synonyme = asStrArray(sec.synonyme);
    const infinitivRegel = asStr(sec.infinitivRegel);
    if (infinitivRegel) {
      pushUnique(merksaetze, infinitivRegel);
    }
    const merksatz = asStr(sec.merksatz);
    if (merksatz) {
      pushUnique(merksaetze, merksatz);
    }
    const formel = asStr(sec.formel);
    if (formel) {
      pushUnique(merksaetze, `Formel: ${formel}`);
    }
    const zusammenfassung = asStr(sec.zusammenfassung);
    if (zusammenfassung) {
      pushUnique(merksaetze, zusammenfassung.replace(/!{2,}/g, '!'));
    }

    // 1) Grundlagen: Aufbau, Verbergänzungen, Zeitformen, Konjugation
    const aufbau = asObj(sec.aufbau);
    if (aufbau) {
      const aufbauBeispiele = Array.isArray(aufbau.beispiele) ? aufbau.beispiele : [];
      if (aufbauBeispiele.length > 0) {
        tables.push({
          title: 'Aufbau der Verben (Verbstamm & Endung)',
          headers: ['Infinitiv (Grundform)', 'Verbstamm', 'Endung', 'Hinweis'],
          rows: aufbauBeispiele
            .map((entry) => asObj(entry))
            .filter((entry): entry is Record<string, unknown> => Boolean(entry))
            .map((entry) => {
              const endung = asStr(entry.endung);
              return [
                asStr(entry.infinitiv),
                asStr(entry.stamm),
                endung,
                endung === '-n' ? 'seltene Endung (-el/-er)' : 'Standard-Endung',
              ];
            }),
        });
      }
    }

    if (secDesc || infinitivRegel || asStr(sec.nominativRegel)) {
      const ruleTextParts = [secDesc, asStr(sec.nominativRegel)].filter(Boolean);
      rules.push({
        stepNumber: rules.length + 1,
        title: `${secNum}. ${secTitle}`,
        explanationDe: ruleTextParts.join(' '),
        ...(infinitivRegel || formel ? { formula: infinitivRegel || formel } : {}),
        ...(synonyme.length > 0 ? { signalWords: synonyme } : {}),
      });
    }

    const verbergaenzungen = asObj(sec.verbergaenzungen);
    if (verbergaenzungen) {
      const nomAkk = asObj(verbergaenzungen.nominativUndAkkusativ);
      const nomDat = asObj(verbergaenzungen.nominativUndDativ);
      const ergDescParts = [
        asStr(verbergaenzungen.beschreibung),
        nomAkk ? asStr(nomAkk.regel) : '',
        nomDat ? asStr(nomDat.regel) : '',
      ].filter(Boolean);

      const akkVerben = nomAkk ? asStrArray(nomAkk.verben) : [];
      const datVerben = nomDat ? asStrArray(nomDat.verben) : [];
      rules.push({
        stepNumber: rules.length + 1,
        title: 'Verbergänzungen: Akkusativ & Dativ',
        explanationDe: ergDescParts.join(' '),
        formula: 'Nominativ + Verb + Akkusativ / Dativ',
        signalWords: [...akkVerben, ...datVerben],
      });

      const ergRows: string[][] = [];
      const akkExamples = nomAkk && Array.isArray(nomAkk.beispiele) ? nomAkk.beispiele : [];
      for (const rawEx of akkExamples) {
        const ex = asObj(rawEx);
        if (!ex) continue;
        const satz = asStr(ex.satz);
        const nom = asStr(ex.nominativ);
        const verb = asStr(ex.verb);
        const akk = asStr(ex.akkusativ).replace(/\.$/, '');
        ergRows.push(['Nominativ + Akkusativ', nom, verb, akk, satz]);
        pushExample(satz, 'Nominativ + Akkusativ');
      }
      const datExamples = nomDat && Array.isArray(nomDat.beispiele) ? nomDat.beispiele : [];
      for (const rawEx of datExamples) {
        const ex = asObj(rawEx);
        if (!ex) continue;
        const satz = asStr(ex.satz);
        const nom = asStr(ex.nominativ);
        const verb = asStr(ex.verb);
        const datObj = [asStr(ex.dativ).replace(/\.$/, ''), asStr(ex.satzende).replace(/\.$/, '')]
          .filter(Boolean)
          .join(' ');
        ergRows.push(['Nominativ + Dativ', nom, verb, datObj, satz]);
        pushExample(satz, 'Nominativ + Dativ');
      }
      if (ergRows.length > 0) {
        tables.push({
          title: 'Verbergänzungen (Nominativ + Akkusativ / Dativ)',
          headers: ['Ergänzung', 'Subjekt (Nominativ)', 'Verb', 'Objekt / Satzende', 'Beispielsatz'],
          rows: ergRows,
        });
      }
    }

    const zeitformen = asObj(sec.zeitformen);
    const konjSec = asObj(sec.konjugation);
    if (zeitformen || konjSec) {
      const combinedRows: string[][] = [];
      const zeitBeispiele = zeitformen && Array.isArray(zeitformen.beispiele) ? zeitformen.beispiele : [];
      for (const rawEx of zeitBeispiele) {
        const ex = asObj(rawEx);
        if (!ex) continue;
        const rest = [asStr(ex.ergaenzung), asStr(ex.verb2)].filter(Boolean).join(' ');
        combinedRows.push([
          asStr(ex.zeitform),
          asStr(ex.nominativ),
          asStr(ex.verb),
          rest,
          asStr(ex.satz),
        ]);
        pushExample(asStr(ex.satz), asStr(ex.zeitform));
      }

      const konjBeispiele = konjSec && Array.isArray(konjSec.beispiele) ? konjSec.beispiele : [];
      for (const rawEx of konjBeispiele) {
        const ex = asObj(rawEx);
        if (!ex) continue;
        const rest = [asStr(ex.ergaenzung), asStr(ex.verb2)].filter(Boolean).join(' ');
        combinedRows.push([
          asStr(ex.formen),
          asStr(ex.nominativ),
          asStr(ex.verb),
          rest,
          asStr(ex.satz),
        ]);
        pushExample(asStr(ex.satz), asStr(ex.formen));
      }

      if (konjSec && asStr(konjSec.beschreibung)) {
        rules.push({
          stepNumber: rules.length + 1,
          title: 'Zeitformen & Konjugation (Numerus, Tempus, Modus)',
          explanationDe: [asStr(zeitformen?.beschreibung), asStr(konjSec.beschreibung)]
            .filter(Boolean)
            .join(' '),
          signalWords: ['Singular', 'Plural', 'Präsens', 'Perfekt', 'Präteritum', 'Konjunktiv II'],
        });
      }

      if (combinedRows.length > 0) {
        tables.push({
          title: 'Zeitformen & Konjugationsformen im Überblick',
          headers: ['Zeitform / Kategorie', 'Subjekt (Nominativ)', 'Verb 1', 'Ergänzung / Verb 2', 'Beispielsatz'],
          rows: combinedRows,
        });
      }
    }

    // 2) Beispielverb-Konjugation + Personen
    const beispielVerb = asObj(sec.beispielVerb);
    if (beispielVerb) {
      const inf = asStr(beispielVerb.infinitiv) || 'lernen';
      const stamm = asStr(beispielVerb.verbstamm);
      const endungen = asStrArray(beispielVerb.veraenderlicheEndungen);
      const verbMerkpunkte = asStrArray(beispielVerb.merkpunkte);
      verbMerkpunkte.forEach((m) => pushUnique(merksaetze, m));

      const tabelleObj = asObj(beispielVerb.tabelle);
      const singRows = tabelleObj && Array.isArray(tabelleObj.singular) ? tabelleObj.singular : [];
      const plurRows = tabelleObj && Array.isArray(tabelleObj.plural) ? tabelleObj.plural : [];
      const konjRows: string[][] = [];

      for (const entry of singRows) {
        const e = asObj(entry);
        if (!e) continue;
        konjRows.push([
          'Singular',
          asStr(e.person),
          asStr(e.pronomen),
          asStr(e.stamm),
          asStr(e.endung),
          asStr(e.konjugierteForm),
        ]);
      }
      for (const entry of plurRows) {
        const e = asObj(entry);
        if (!e) continue;
        konjRows.push([
          'Plural',
          asStr(e.person),
          asStr(e.pronomen),
          asStr(e.stamm),
          asStr(e.endung),
          asStr(e.konjugierteForm),
        ]);
      }

      if (konjRows.length > 0) {
        tables.push({
          title: `Konjugation: regelmäßiges Verb „${inf}“ (Stamm: ${stamm || '—'})`,
          headers: ['Numerus', 'Person', 'Pronomen', 'Verbstamm', 'Endung', 'Konjugierte Form'],
          rows: konjRows,
        });
      }

      if (endungen.length > 0) {
        pushUnique(
          merksaetze,
          `Regelmäßige Verbendungen im Präsens (${inf}): ${endungen.join(', ')}.`
        );
      }
    }

    const personen = asObj(sec.personen);
    if (personen) {
      const pNotes: string[] = [];
      for (const groupKey of ['singular', 'plural'] as const) {
        const list = Array.isArray(personen[groupKey]) ? personen[groupKey] : [];
        for (const rawP of list) {
          const p = asObj(rawP);
          if (!p) continue;
          const pName = asStr(p.person);
          const pBed = asStr(p.bedeutung);
          const pHint = asStr(p.hinweis);
          if (pName && pBed) {
            pNotes.push(`${pName}: ${pBed}${pHint ? ` (${pHint})` : ''}`);
          }
          if (pHint && /groß/i.test(pHint)) {
            pushUnique(merksaetze, `Höflichkeitsform: ${pHint}`);
          }
          for (const exSent of asStrArray(p.beispiele)) {
            pushExample(exSent, pName);
          }
          const genusList = Array.isArray(p.genusBeispiele) ? p.genusBeispiele : [];
          for (const rawG of genusList) {
            const g = asObj(rawG);
            if (!g) continue;
            pushExample(asStr(g.beispiel), `3. Person Singular (${asStr(g.genus)})`);
          }
        }
      }
      if (pNotes.length > 0) {
        rules.push({
          stepNumber: rules.length + 1,
          title: 'Personen im Singular & Plural (inkl. Höflichkeitsform „Sie“)',
          explanationDe: pNotes.join(' · '),
          signalWords: ['ich', 'du', 'er / sie / es', 'wir', 'ihr', 'sie / Sie'],
        });
      }
    }

    // 3) Prädikat & Subjekt (Wer? / Was?)
    const subjektPerson = asObj(sec.subjektPerson);
    const subjektSache = asObj(sec.subjektSache);
    if (subjektPerson || subjektSache) {
      const predRows: string[][] = [];
      const personExamples =
        subjektPerson && Array.isArray(subjektPerson.beispiele) ? subjektPerson.beispiele : [];
      for (const rawEx of personExamples) {
        const ex = asObj(rawEx);
        if (!ex) continue;
        const wFrage = asStr(ex.wFrage) || 'Wer?';
        const subj = asStr(ex.subjekt);
        const verb = asStr(ex.verb);
        const ende = asStr(ex.satzende);
        const satz = asStr(ex.satz);
        predRows.push([wFrage, subj, verb, ende, satz]);
        if (subjectQuestionTasks.length < 4 && wFrage.startsWith('Wer ')) {
          subjectQuestionTasks.push({
            text: `______________ ${wFrage.slice(4)} — ${satz}`,
            answer: 'Wer',
            explanation: `Das Subjekt „${subj}“ ist eine Person (Nominativ) → Fragewort „Wer“.`,
          });
        }
      }

      const sacheExamples =
        subjektSache && Array.isArray(subjektSache.beispiele) ? subjektSache.beispiele : [];
      let sacheAdded = 0;
      for (const rawEx of sacheExamples) {
        const ex = asObj(rawEx);
        if (!ex) continue;
        const wFrage = asStr(ex.wFrage) || 'Was?';
        const subj = asStr(ex.subjekt);
        const verb = asStr(ex.verb);
        const ende = asStr(ex.satzende);
        const satz = asStr(ex.satz);
        predRows.push([wFrage, subj, verb, ende, satz]);
        if (sacheAdded < 4 && wFrage.startsWith('Was ')) {
          sacheAdded += 1;
          subjectQuestionTasks.push({
            text: `______________ ${wFrage.slice(4)} — ${satz}`,
            answer: 'Was',
            explanation: `Das Subjekt „${subj}“ ist eine Sache (Nominativ) → Fragewort „Was“.`,
          });
        }
      }

      if (predRows.length > 0) {
        tables.push({
          title: 'Prädikat & Subjekt: Wer? (Person) und Was? (Sache)',
          headers: ['W-Frage', 'Subjekt (Nominativ)', 'Verb (Prädikat)', 'Satzende', 'Beispielsatz'],
          rows: predRows,
        });
      }
    }

    // 4) Übersicht: Themen rund ums Verb (or any topic overview section)
    const themen = Array.isArray(sec.themen) ? sec.themen : [];
    if (themen.length > 0) {
      const overviewRows: string[][] = [];
      themen.forEach((rawTopic, tIdx) => {
        const tObj = asObj(rawTopic);
        if (!tObj) return;
        const name = asStr(tObj.thema);
        if (!name) return;
        const subs = asStrArray(tObj.unterthemen);
        overviewRows.push([String(tIdx + 1), name, subs.length > 0 ? subs.join(', ') : '—']);
      });
      if (overviewRows.length > 0) {
        tables.push({
          title: `Übersicht: Themen rund um „${asStr(sec.hauptthema) || docTitle}“`,
          headers: ['Nr.', 'Thema', 'Unterthemen'],
          rows: overviewRows,
        });
      }
    }
  }

  // Build Sheet 1: Konjugation & Verben im Satz directly from the Verben chapter examples
  const hasVerbenCore =
    docTitle.toLowerCase().includes('verb') &&
    abschnitte.some((s) => asObj(s)?.id === 'konjugation');

  if (hasVerbenCore) {
    conjugationTasks.push(
      {
        text: 'Ich ______________ gerne Fremdsprachen. (lernen)',
        answer: 'lerne',
        explanation: '1. Person Singular Präsens: Verbstamm „lern“ + Endung „-e“.',
      },
      {
        text: '______________ du Portugiesisch? (lernen)',
        answer: 'Lernst',
        explanation: '2. Person Singular Präsens am Satzanfang (großgeschrieben): Stamm „lern“ + „-st“.',
      },
      {
        text: 'Helga ______________ Japanisch. (lernen)',
        answer: 'lernt',
        explanation: '3. Person Singular Präsens (sie): Verbstamm „lern“ + Endung „-t“.',
      },
      {
        text: 'Wir ______________ gemeinsam Deutsch. (lernen)',
        answer: 'lernen',
        explanation: '1. Person Plural Präsens: Verbstamm „lern“ + Endung „-en“.',
      },
      {
        text: 'Liebe Kinder, ______________ ihr immer noch Französisch? (lernen)',
        answer: 'lernt',
        explanation: '2. Person Plural Präsens (ihr): Verbstamm „lern“ + Endung „-t“.',
      },
      {
        text: 'Herr Jansen, ______________ Sie auch Griechisch? (lernen)',
        answer: 'lernen',
        explanation: 'Höflichkeitsform „Sie“ (großgeschrieben): Verbstamm „lern“ + Endung „-en“.',
      },
      {
        text: 'Die Frau ______________ eine Pizza. (machen)',
        answer: 'macht',
        explanation: '3. Person Singular Präsens von „machen“ (Nominativ + Akkusativ-Ergänzung).',
      },
      {
        text: 'Der Mann ______________ einen Tisch. (kaufen)',
        answer: 'kauft',
        explanation: '3. Person Singular Präsens von „kaufen“ (Nominativ + Akkusativ-Ergänzung).',
      },
      {
        text: 'Die Frau ______________ mir nicht. (antworten)',
        answer: 'antwortet',
        explanation: '3. Person Singular Präsens von „antworten“ (Stamm auf -t → Bindevokal -e- + -t; Dativ-Ergänzung „mir“).',
      },
      {
        text: 'Der Mann ______________ dem Jungen nicht. (glauben)',
        answer: 'glaubt',
        explanation: '3. Person Singular Präsens von „glauben“ (Nominativ + Dativ-Ergänzung „dem Jungen“).',
      }
    );
  } else if (examples.length > 0) {
    // Generic fallback exercises for any other `{ dokument, abschnitte }` grammar JSON
    examples.slice(0, 8).forEach((ex) => {
      const words = ex.german.split(/\s+/);
      if (words.length >= 3) {
        const targetIdx = Math.min(2, words.length - 1);
        const answer = words[targetIdx].replace(/[.,!?;:]$/, '');
        const punct = words[targetIdx].slice(answer.length);
        const blanked = words
          .map((w, i) => (i === targetIdx ? `______________${punct}` : w))
          .join(' ');
        conjugationTasks.push({
          text: blanked,
          answer,
          explanation: ex.grammarNote || `Beispiel aus „${docTitle}“.`,
        });
      }
    });
  }

  const sheets: DozentenWorksheetSheet[] = [];
  if (conjugationTasks.length > 0) {
    sheets.push({
      sheetNumber: 1,
      totalSheets: subjectQuestionTasks.length > 0 ? 2 : 1,
      subtopic: 'Konjugation & Verbergänzungen',
      title: `Übung 1: ${docTitle} – Konjugation im Satz`,
      rangeLabel: `Aufgaben 01 – ${formatExerciseNumber(conjugationTasks.length)}`,
      instruction: hasVerbenCore
        ? 'Setzen Sie das Verb in Klammern in der richtigen Präsensform ein.'
        : 'Ergänzen Sie das fehlende Wort korrekt auf der Schreiblinie.',
      wordBank: [],
      questions: conjugationTasks.map((t, i) => ({
        num: formatExerciseNumber(i + 1),
        text: t.text,
        answer: t.answer,
        explanation: t.explanation,
      })),
    });
  }

  if (subjectQuestionTasks.length > 0) {
    const startOffset = conjugationTasks.length;
    const werCount = subjectQuestionTasks.filter((t) => t.answer === 'Wer').length;
    const wasCount = subjectQuestionTasks.filter((t) => t.answer === 'Was').length;
    sheets.push({
      sheetNumber: sheets.length + 1,
      totalSheets: sheets.length + 1,
      subtopic: 'Prädikat & Subjekt (Wer? / Was?)',
      title: 'Übung 2: Subjekt im Nominativ erfragen (Wer? oder Was?)',
      rangeLabel: `Aufgaben ${formatExerciseNumber(startOffset + 1)} – ${formatExerciseNumber(
        startOffset + subjectQuestionTasks.length
      )}`,
      instruction:
        'Ergänzen Sie das passende Fragewort (Wer oder Was) für das Subjekt im Nominativ.',
      wordBank: [`Was (${wasCount}×)`, `Wer (${werCount}×)`],
      questions: subjectQuestionTasks.map((t, i) => ({
        num: formatExerciseNumber(startOffset + i + 1),
        text: t.text,
        answer: t.answer,
        explanation: t.explanation,
      })),
    });
  }

  const lessonTitle =
    hasVerbenCore
      ? `${level} Grammatik: Verben – Grundlagen, Konjugation & Prädikat`
      : `${level} Kurs: ${docTitle}${docSubtitle ? ` (${docSubtitle})` : ''}`;

  const rawLessonObj: Record<string, unknown> = {
    id,
    title: lessonTitle,
    topic: docTitle,
    subtopic:
      abschnitte
        .slice(0, 3)
        .map((s) => asStr(asObj(s)?.titel).replace(/\.$/, ''))
        .filter(Boolean)
        .join(' · ')
        .slice(0, 140) || 'Grundlagen & Übersicht',
    categoryLabel: options?.categoryLabel || `Eigener Kurs ${level} · Grammatik`,
    level,
    reviewStatus,
    supportLang: 'de',
    includeLesson: true,
    includeExercises: sheets.length > 0,
    includeSolutions: sheets.length > 0,
    lessonPart: {
      introDe:
        introParagraphs.join(' ') ||
        `Strukturierte Grammatik-Lektion zum Thema „${docTitle}“ (${level}).`,
      learningGoals: learningGoals.slice(0, 8),
      rules: rules.slice(0, 12),
      tables: tables.slice(0, 6),
      merksaetze: merksaetze.slice(0, 10),
      typicalMistakes: [],
      examples: examples.slice(0, 15),
    },
    sheets,
    createdAt: nowIso,
    updatedAt: nowIso,
  };

  const sanitized = sanitizeDozentenLesson(rawLessonObj, {
    id,
    topic: docTitle,
    categoryLabel: options?.categoryLabel || `Eigener Kurs ${level} · Grammatik`,
    level,
    supportLang: 'de',
    includeLesson: true,
    includeExercises: sheets.length > 0,
    includeSolutions: sheets.length > 0,
    exerciseCount: Math.max(10, conjugationTasks.length + subjectQuestionTasks.length),
    exerciseTypes: ['lueckentext'],
  });

  return syncSheetsToExercises(sanitized);
}

/**
 * Auto-detects JSON vs CSV and imports GoGermany A1–B2 course lessons safely
 * (supports GoGermany backups, structured `{ dokument, abschnitte }` grammar JSON, compact GoGermany Band JSON, and CSV).
 */
interface CompactBandChapterInput {
  id?: string;
  number?: number;
  title?: string;
  cefr?: string;
  a_dialog?: {
    bridge_de_ar_darija?: string;
    lines?: Array<{ speaker?: string; text?: string; de?: string }>;
  };
  b_vocabulary?: Array<{ de?: string; meta?: string; ar?: string; example?: string }>;
  c_grammar?: string[];
  d_exercises?: Array<{ id?: number | string; type?: string; prompt?: string; answer?: string; explanation?: string }>;
  e_speaking?: string;
}

interface CompactBandDocInput {
  brand?: string;
  domain?: string;
  band?: number;
  level?: string;
  title?: string;
  chapters?: CompactBandChapterInput[];
}

export function isCompactLehrbuchBandJson(value: unknown): value is CompactBandDocInput {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return false;
  const obj = value as CompactBandDocInput;
  return (
    Array.isArray(obj.chapters) &&
    obj.chapters.length > 0 &&
    obj.chapters.some(
      (ch) =>
        Boolean(ch && typeof ch === 'object') &&
        (Boolean(ch.a_dialog) || Array.isArray(ch.d_exercises) || Array.isArray(ch.b_vocabulary))
    )
  );
}

export function convertCompactLehrbuchBandToLesson(
  doc: CompactBandDocInput,
  overrides?: { id?: string; level?: DozentenLevel; reviewStatus?: DozentenReviewStatus }
): DozentenStudioLesson {
  const nowIso = new Date().toISOString();
  const level = normalizeDozentenLevel(overrides?.level ?? doc.level ?? doc.chapters?.[0]?.cefr ?? 'A1');
  const bandNum = typeof doc.band === 'number' ? doc.band : 1;
  const bandTitle = String(doc.title ?? `Band ${bandNum} (${level})`).trim();
  const chapters = doc.chapters ?? [];

  const rules = chapters.map((ch, idx) => ({
    stepNumber: idx + 1,
    title: `Kapitel ${ch.number ?? idx + 1}: ${String(ch.title ?? '').trim()}`,
    explanationDe: [
      ch.a_dialog?.bridge_de_ar_darija ? `DE/AR/Darija-Brücke: ${ch.a_dialog.bridge_de_ar_darija}` : '',
      ...(ch.c_grammar ?? []),
      ch.e_speaking ? `Sprechen: ${ch.e_speaking}` : '',
    ]
      .filter(Boolean)
      .join(' · '),
    formula: (ch.c_grammar ?? [])[0] || String(ch.title ?? ''),
    signalWords: (ch.b_vocabulary ?? []).map((v) => String(v.de ?? '')).filter(Boolean),
  }));

  const MAX_COURSE_TABLES = 6;
  const MAX_ROWS_PER_TABLE = 25;
  const tables =
    chapters.length <= MAX_COURSE_TABLES
      ? chapters.map((ch, idx) => ({
          title: `Kapitel ${ch.number ?? idx + 1} · Wortschatz: ${String(ch.title ?? '').trim()}`,
          headers: ['Deutsch', 'Wortart / Info', 'Arabisch', 'Beispielsatz'],
          rows: (ch.b_vocabulary ?? []).map((v) => [
            String(v.de ?? ''),
            String(v.meta ?? '—'),
            String(v.ar ?? '—'),
            String(v.example ?? '—'),
          ]),
        }))
      : (() => {
          const allRows = chapters.flatMap((ch, idx) =>
            (ch.b_vocabulary ?? []).map((v) => [
              `Kap. ${ch.number ?? idx + 1}`,
              String(v.de ?? ''),
              String(v.meta ?? '—'),
              String(v.ar ?? '—'),
              String(v.example ?? '—'),
            ])
          );
          const chunked: Array<{ title: string; headers: string[]; rows: string[][] }> = [];
          for (let i = 0; i < allRows.length && chunked.length < MAX_COURSE_TABLES; i += MAX_ROWS_PER_TABLE) {
            const slice = allRows.slice(i, i + MAX_ROWS_PER_TABLE);
            chunked.push({
              title:
                allRows.length <= MAX_ROWS_PER_TABLE
                  ? `Wortschatz-Übersicht · ${bandTitle} (${chapters.length} Kapitel)`
                  : `Wortschatz-Übersicht Teil ${chunked.length + 1} · ${bandTitle}`,
              headers: ['Kap.', 'Deutsch', 'Wortart / Info', 'Arabisch', 'Beispielsatz'],
              rows: slice,
            });
          }
          return chunked;
        })();

  const examples = chapters.flatMap((ch) =>
    (ch.a_dialog?.lines ?? []).map((line) => ({
      german: `${String(line.speaker ?? 'A')}: ${String(line.text ?? line.de ?? '')}`,
      grammarNote: `Dialog · ${String(ch.title ?? '')}`,
    }))
  );

  let running = 1;
  const perChapterSheets = chapters.map((ch, idx) => {
    const grammarRef = (ch.c_grammar ?? []).join(' · ') || String(ch.title ?? '');
    const chapterNum = ch.number ?? idx + 1;
    const chapterTitle = String(ch.title ?? `Kapitel ${chapterNum}`).trim();
    const items = (ch.d_exercises ?? [])
      .filter((ex) => ex && typeof ex.prompt === 'string' && ex.prompt.trim())
      .map((ex) => {
        const num = String(running++).padStart(2, '0');
        const ans = String(ex.answer ?? '').trim();
        return {
          num,
          text: String(ex.prompt ?? '').trim(),
          answer: ans,
          explanation:
            ex.explanation && ex.explanation.trim().length >= 15
              ? ex.explanation.trim()
              : `Korrekte Lösung: „${ans}“ (Regel: ${grammarRef}).`,
        };
      });
    const firstNum = items[0]?.num ?? '01';
    const lastNum = items[items.length - 1]?.num ?? firstNum;
    return {
      chapterNum,
      chapterTitle,
      sheetNumber: idx + 1,
      totalSheets: chapters.length,
      subtopic: chapterTitle,
      title: `Kapitel ${chapterNum}: ${chapterTitle}`,
      rangeLabel: `Aufgaben ${firstNum} – ${lastNum}`,
      instruction: `Bearbeiten Sie die Aufgaben zu „${chapterTitle}“ (Lücken, Umformungen & eigene Sätze).`,
      wordBank: [] as string[],
      questions: items,
    };
  });

  // DozentenStudioLesson & Firestore support up to 4 A4 worksheet sheets (max 25 tasks each).
  // When a compact Band JSON has >4 chapters (e.g. Band 2 Kap. 1–5, Band 3 Kap. 1–10, Band 4 Kap. 1–8),
  // merge trailing chapters cleanly so 100% of exercises are preserved across LocalStorage, Firestore, CSV, and A4 PDF output.
  const MAX_COURSE_SHEETS = 4;
  const sheets =
    perChapterSheets.length <= MAX_COURSE_SHEETS
      ? perChapterSheets.map(({ chapterNum: _c, chapterTitle: _t, ...sheet }) => sheet)
      : (() => {
          const kept = perChapterSheets
            .slice(0, MAX_COURSE_SHEETS - 1)
            .map(({ chapterNum: _c, chapterTitle: _t, ...sheet }) => ({
              ...sheet,
              totalSheets: MAX_COURSE_SHEETS,
            }));
          const tail = perChapterSheets.slice(MAX_COURSE_SHEETS - 1);
          const mergedQuestions = tail.flatMap((s) => s.questions);
          const firstTail = tail[0];
          const lastTail = tail[tail.length - 1];
          const firstNum = mergedQuestions[0]?.num ?? '01';
          const lastNum = mergedQuestions[mergedQuestions.length - 1]?.num ?? firstNum;
          const tailTitles = tail.map((s) => s.chapterTitle).join(' & ');
          kept.push({
            sheetNumber: MAX_COURSE_SHEETS,
            totalSheets: MAX_COURSE_SHEETS,
            subtopic: tailTitles.slice(0, 120),
            title: `Kapitel ${firstTail.chapterNum}–${lastTail.chapterNum}: ${tailTitles}`.slice(0, 180),
            rangeLabel: `Aufgaben ${firstNum} – ${lastNum}`,
            instruction: `Bearbeiten Sie die Aufgaben zu Kapitel ${firstTail.chapterNum}–${lastTail.chapterNum} (Lücken, Umformungen & eigene Sätze).`,
            wordBank: [],
            questions: mergedQuestions,
          });
          return kept;
        })();

  const firstChapterNum = chapters[0]?.number ?? 1;
  const lastChapterNum = chapters[chapters.length - 1]?.number ?? chapters.length;
  const chapterRangeLabel =
    firstChapterNum === lastChapterNum
      ? `Kap. ${firstChapterNum}`
      : `Kap. ${firstChapterNum}–${lastChapterNum}`;

  const base: DozentenStudioLesson = {
    id: overrides?.id || `kurs_${level.toLowerCase()}_band${bandNum}_${Date.now()}`,
    title: `Band ${bandNum} (${level}): ${bandTitle} (${chapterRangeLabel})`,
    topic: bandTitle,
    subtopic: chapters.map((c) => c.title).filter(Boolean).join(' · '),
    categoryLabel: `Lehrbuch-Import ${level}`,
    level,
    reviewStatus: normalizeReviewStatus(overrides?.reviewStatus ?? 'draft'),
    supportLang: 'ar',
    includeLesson: true,
    includeExercises: true,
    includeSolutions: true,
    exerciseCount: running - 1,
    exerciseTypes: ['lueckentext', 'umformung'],
    lessonPart: {
      introDe: `Importiertes GoGermany-Kapitelpaket „${bandTitle}“ (Band ${bandNum}, ${level}) mit ${chapters.length} Kapiteln, DE/AR/Darija-Brücke, Dialogen, Wortschatztabellen und getrenntem Lösungsblatt.`,
      introSupport: chapters
        .map((c) => c.a_dialog?.bridge_de_ar_darija)
        .filter(Boolean)
        .join(' | '),
      learningGoals: chapters.map(
        (c, i) => `Kapitel ${c.number ?? i + 1}: ${String(c.title ?? '')} (${String(c.e_speaking ?? 'Dialog & Übung')})`
      ),
      rules,
      tables,
      merksaetze: chapters.flatMap((c) => c.c_grammar ?? []),
      typicalMistakes: [],
      examples,
    },
    sheets,
    exercises: [],
    createdAt: nowIso,
    updatedAt: nowIso,
  };

  return syncSheetsToExercises(base);
}

/**
 * Parses an imported course file (JSON backup, structured grammar JSON, compact GoGermany Band JSON, or CSV)
 * into clean DozentenStudioLesson records.
 */
export function parseCourseImportText(
  rawText: string,
  filename?: string
): DozentenStudioLesson[] {
  const trimmed = String(rawText ?? '').replace(/^\uFEFF/, '').trim();
  if (!trimmed) {
    throw new Error('Die ausgewählte Datei ist leer.');
  }
  const lowerName = (filename || '').toLowerCase();
  const looksLikeJson =
    lowerName.endsWith('.json') || trimmed.startsWith('{') || trimmed.startsWith('[');
  if (looksLikeJson) {
    try {
      const parsed = JSON.parse(trimmed);
      if (isCompactLehrbuchBandJson(parsed)) {
        return [convertCompactLehrbuchBandToLesson(parsed)];
      }
      if (isStructuredGrammarDocJson(parsed)) {
        return [convertStructuredGrammarDocToLesson(parsed)];
      }
      if (
        Array.isArray(parsed) &&
        parsed.length > 0 &&
        parsed.every((item) => isStructuredGrammarDocJson(item))
      ) {
        return parsed.map((item) => convertStructuredGrammarDocToLesson(item));
      }
    } catch {
      // Fall through to GoGermany backup parser for clear error reporting
    }
    return parseDozentenBackupJson(trimmed).map(syncSheetsToExercises);
  }
  return parseCourseLessonsFromCsv(trimmed);
}

// ---------------------------------------------------------------------------
// Daily Vocab Sets: JSON & CSV Import / Export (preserves status & all fields)
// ---------------------------------------------------------------------------

const VALID_VOCAB_LEVELS = new Set<DailyVocabLevel>(['A1', 'A2', 'B1', 'B2', 'C1', 'C2']);
const VALID_VOCAB_POS = new Set<DailyVocabPartOfSpeech>([
  'Nomen',
  'Verb',
  'Adjektiv',
  'Ausdruck',
]);

export function serializeDailyVocabSetsToJson(sets: readonly DailyVocabSet[]): string {
  return JSON.stringify(
    {
      app: 'GoGermany Täglicher Wortschatz',
      version: 1,
      exportedAt: new Date().toISOString(),
      count: sets.length,
      sets,
    },
    null,
    2
  );
}

const DAILY_VOCAB_CSV_HEADERS = [
  'set_id',
  'level',
  'day_number',
  'date_label',
  'topic_label',
  'status',
  'index',
  'word',
  'base_lemma',
  'part_of_speech',
  'explanation_de',
  'example_de',
  'arabic',
  'cloze_sentence',
  'cloze_answer',
] as const;

export function serializeDailyVocabSetsToCsv(sets: readonly DailyVocabSet[]): string {
  const lines: string[] = [DAILY_VOCAB_CSV_HEADERS.join(';')];
  for (const set of sets) {
    const status = normalizeReviewStatus(set.reviewStatus);
    for (const item of set.items) {
      lines.push(
        [
          set.id,
          set.level,
          set.dayNumber,
          set.dateLabel,
          set.topicLabel,
          status,
          item.index,
          item.word,
          item.baseLemma,
          item.partOfSpeech,
          item.explanationDe,
          item.exampleDe,
          item.arabic,
          item.clozeSentence,
          item.clozeAnswer,
        ]
          .map((c) => escapeCsvCell(c, ';'))
          .join(';')
      );
    }
  }
  return `\uFEFF${lines.join('\r\n')}`;
}

function sanitizeImportedVocabSet(raw: Record<string, unknown>, fallbackIdx: number): DailyVocabSet | null {
  const rawItems = Array.isArray(raw.items) ? raw.items : [];
  if (rawItems.length === 0) return null;

  const rawLevel = typeof raw.level === 'string' ? raw.level.trim().toUpperCase() : 'B1';
  const level: DailyVocabLevel = VALID_VOCAB_LEVELS.has(rawLevel as DailyVocabLevel)
    ? (rawLevel as DailyVocabLevel)
    : 'B1';

  const items: DailyVocabItem[] = [];
  for (const entry of rawItems.slice(0, 30)) {
    if (!entry || typeof entry !== 'object') continue;
    const obj = entry as Record<string, unknown>;
    const rawPos = typeof obj.partOfSpeech === 'string' ? obj.partOfSpeech.trim() : 'Nomen';
    const partOfSpeech: DailyVocabPartOfSpeech = VALID_VOCAB_POS.has(rawPos as DailyVocabPartOfSpeech)
      ? (rawPos as DailyVocabPartOfSpeech)
      : 'Nomen';
    const wordRaw = typeof obj.word === 'string' ? obj.word.trim() : '';
    if (!wordRaw) continue;

    const formatted = normalizeDailyVocabItemFormatting(
      {
        word: wordRaw,
        partOfSpeech,
        explanationDe: typeof obj.explanationDe === 'string' ? obj.explanationDe.trim() : '',
        exampleDe: typeof obj.exampleDe === 'string' ? obj.exampleDe.trim() : '',
      },
      level
    );

    const baseLemma =
      (typeof obj.baseLemma === 'string' && obj.baseLemma.trim()) ||
      formatted.word.split(/[,–↔·]/)[0].trim();
    const arabic = typeof obj.arabic === 'string' ? obj.arabic.trim() : '';
    const clozeAnswer =
      (typeof obj.clozeAnswer === 'string' && obj.clozeAnswer.trim()) || baseLemma;
    const clozeRaw = typeof obj.clozeSentence === 'string' ? obj.clozeSentence.trim() : '';
    const clozeSentence = clozeRaw.includes('_____')
      ? clozeRaw
      : clozeRaw
        ? `${clozeRaw} _____`
        : `${formatted.exampleDe || formatted.word} (_____)`;

    items.push({
      index: items.length + 1,
      word: formatted.word,
      baseLemma,
      partOfSpeech,
      explanationDe: formatted.explanationDe || 'Eigenes Lernwort',
      exampleDe: formatted.exampleDe || formatted.word,
      arabic: arabic || '—',
      clozeSentence,
      clozeAnswer,
    });
  }

  if (items.length === 0) return null;

  const now = new Date();
  const id =
    typeof raw.id === 'string' && raw.id.trim().length >= 3
      ? raw.id.trim().replace(/[^a-zA-Z0-9_-]/g, '')
      : `dv-imp-${Date.now()}-${fallbackIdx}`;

  return {
    id,
    dayNumber: typeof raw.dayNumber === 'number' && raw.dayNumber > 0 ? Math.floor(raw.dayNumber) : 1,
    dateIso: typeof raw.dateIso === 'string' && raw.dateIso.trim() ? raw.dateIso.trim() : formatIsoDate(now),
    dateLabel:
      typeof raw.dateLabel === 'string' && raw.dateLabel.trim()
        ? raw.dateLabel.trim()
        : formatGermanDate(now),
    level,
    topicId: level === 'A1' ? 'a1-zufaellig' : 'eigenes-thema',
    topicLabel:
      typeof raw.topicLabel === 'string' && raw.topicLabel.trim()
        ? raw.topicLabel.trim()
        : `Importiertes Set (${level})`,
    seed: typeof raw.seed === 'number' && raw.seed > 0 ? raw.seed : Date.now() % 1_000_000,
    source: 'manual',
    reviewStatus: normalizeReviewStatus(raw.reviewStatus),
    createdAt: typeof raw.createdAt === 'string' && raw.createdAt.trim() ? raw.createdAt : now.toISOString(),
    items,
  };
}

export function parseDailyVocabSetsFromJson(rawText: string): DailyVocabSet[] {
  let parsed: unknown;
  try {
    parsed = JSON.parse(rawText.replace(/^\uFEFF/, '').trim());
  } catch {
    throw new Error('Die Datei enthält kein gültiges JSON-Format.');
  }

  let candidates: unknown[] = [];
  if (Array.isArray(parsed)) {
    candidates = parsed;
  } else if (parsed && typeof parsed === 'object') {
    const obj = parsed as Record<string, unknown>;
    if (Array.isArray(obj.sets)) {
      candidates = obj.sets;
    } else if (Array.isArray(obj.items)) {
      candidates = [obj];
    }
  }

  const sets: DailyVocabSet[] = [];
  candidates.slice(0, 60).forEach((cand, idx) => {
    if (cand && typeof cand === 'object' && !Array.isArray(cand)) {
      const clean = sanitizeImportedVocabSet(cand as Record<string, unknown>, idx);
      if (clean) sets.push(clean);
    }
  });

  if (sets.length === 0) {
    throw new Error('In der JSON-Datei wurden keine gültigen Wortschatz-Sets gefunden.');
  }
  return sets;
}

export function parseDailyVocabSetsFromCsv(rawCsv: string): DailyVocabSet[] {
  const rows = parseCsvRows(rawCsv);
  if (rows.length < 2) {
    throw new Error('Die CSV-Datei enthält keine Wortschatz-Zeilen.');
  }

  const headerMap = new Map<string, number>();
  rows[0].forEach((h, idx) => {
    headerMap.set(h.trim().toLowerCase().replace(/\s+/g, '_'), idx);
  });

  const getCol = (row: string[], ...keys: string[]): string => {
    for (const key of keys) {
      const idx = headerMap.get(key);
      if (idx !== undefined && idx < row.length) {
        return (row[idx] || '').trim();
      }
    }
    return '';
  };

  const grouped = new Map<string, Record<string, unknown>>();
  const now = new Date();

  for (let i = 1; i < rows.length; i += 1) {
    const r = rows[i];
    const word = getCol(r, 'word', 'wort', 'deutsch') || r[0] || '';
    if (!word) continue;

    const rawLevel = (getCol(r, 'level', 'niveau') || 'B1').toUpperCase();
    const level: DailyVocabLevel = VALID_VOCAB_LEVELS.has(rawLevel as DailyVocabLevel)
      ? (rawLevel as DailyVocabLevel)
      : 'B1';
    const setId = getCol(r, 'set_id') || `dv-csv-${level.toLowerCase()}-${formatIsoDate(now)}`;
    const topicLabel = getCol(r, 'topic_label', 'thema') || `CSV-Import (${level})`;
    const dateLabel = getCol(r, 'date_label', 'datum') || formatGermanDate(now);
    const dayNumber = Number.parseInt(getCol(r, 'day_number', 'tag') || '1', 10) || 1;
    const status = normalizeReviewStatus(getCol(r, 'status', 'review_status'));

    let bucket = grouped.get(setId);
    if (!bucket) {
      bucket = {
        id: setId,
        level,
        dayNumber,
        dateLabel,
        topicLabel,
        reviewStatus: status,
        items: [],
      };
      grouped.set(setId, bucket);
    }

    (bucket.items as Array<Record<string, unknown>>).push({
      word,
      baseLemma: getCol(r, 'base_lemma', 'lemma') || word.split(/[,–↔·]/)[0].trim(),
      partOfSpeech: getCol(r, 'part_of_speech', 'wortart') || 'Nomen',
      explanationDe: getCol(r, 'explanation_de', 'erklaerung', 'erklärung') || 'Eigenes Lernwort',
      exampleDe: getCol(r, 'example_de', 'beispiel', 'beispielsatz') || word,
      arabic: getCol(r, 'arabic', 'arabisch') || '—',
      clozeSentence: getCol(r, 'cloze_sentence', 'lueckensatz', 'lückensatz') || '',
      clozeAnswer: getCol(r, 'cloze_answer', 'loesung', 'lösung') || '',
    });
  }

  const sets: DailyVocabSet[] = [];
  let idx = 0;
  for (const rawSet of grouped.values()) {
    const clean = sanitizeImportedVocabSet(rawSet, idx);
    if (clean) sets.push(clean);
    idx += 1;
  }

  if (sets.length === 0) {
    throw new Error('In der CSV-Datei wurden keine gültigen Wortschatz-Einträge gefunden.');
  }
  return sets;
}

export function parseDailyVocabImportText(rawText: string, filename?: string): DailyVocabSet[] {
  const trimmed = String(rawText ?? '').replace(/^\uFEFF/, '').trim();
  if (!trimmed) {
    throw new Error('Die ausgewählte Datei ist leer.');
  }
  const lower = (filename || '').toLowerCase();
  if (lower.endsWith('.json') || trimmed.startsWith('{') || trimmed.startsWith('[')) {
    return parseDailyVocabSetsFromJson(trimmed);
  }
  return parseDailyVocabSetsFromCsv(trimmed);
}
