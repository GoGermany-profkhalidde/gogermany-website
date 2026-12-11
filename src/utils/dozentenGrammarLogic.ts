import type {
  CTestSegment,
  GlossaryEntry,
  GrammarClozeItem,
  GrammarLevelFilter,
  GrammarPrintMode,
  GrammarTopic,
} from '../types/dozentenGrammarStudio';

export const DOZENTEN_GRAMMAR_PROGRESS_STORAGE_KEY = 'gogermany_completed_v1';

export interface GrammarTopicGroup {
  category: string;
  topics: GrammarTopic[];
}

export interface ClozeEvaluationResult {
  correctCount: number;
  total: number;
  isPerfect: boolean;
  statuses: ('correct' | 'incorrect')[];
}

export interface GrammarPrintRow {
  numberLabel: string;
  kind: 'cloze' | 'mc';
  before: string;
  answer: string;
  after: string;
  optionsBracket?: string;
}

export interface GrammarPrintSheetModel {
  mode: GrammarPrintMode;
  isSolutions: boolean;
  headerEyebrow: string;
  titleLine: string;
  watermarkBrandPrefix: string;
  watermarkBrandSuffix: string;
  watermarkSubtitle: string;
  watermarkDomain: string;
  footerLeft: string;
  footerRight: string;
  totalTasks: number;
  rows: GrammarPrintRow[];
}

export function loadCompletedGrammarTopics(): Record<string, boolean> {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(DOZENTEN_GRAMMAR_PROGRESS_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
      return parsed as Record<string, boolean>;
    }
    return {};
  } catch {
    return {};
  }
}

export function saveCompletedGrammarTopics(completed: Record<string, boolean>): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(
      DOZENTEN_GRAMMAR_PROGRESS_STORAGE_KEY,
      JSON.stringify(completed)
    );
  } catch {
    // Ignore storage quota errors
  }
}

export function filterGrammarTopics(
  topics: GrammarTopic[],
  levelFilter: GrammarLevelFilter,
  searchQuery: string
): GrammarTopic[] {
  const q = searchQuery.trim().toLowerCase();
  return topics.filter((topic) => {
    const levelOk = levelFilter === 'ALLE' || topic.level === levelFilter;
    if (!levelOk) return false;
    if (!q) return true;
    return (
      topic.title.toLowerCase().includes(q) ||
      topic.subtitle.toLowerCase().includes(q) ||
      topic.category.toLowerCase().includes(q) ||
      topic.summaryDe.toLowerCase().includes(q)
    );
  });
}

export function groupGrammarTopicsByCategory(
  topics: GrammarTopic[]
): GrammarTopicGroup[] {
  const map = new Map<string, GrammarTopic[]>();
  for (const topic of topics) {
    const existing = map.get(topic.category);
    if (existing) {
      existing.push(topic);
    } else {
      map.set(topic.category, [topic]);
    }
  }
  return Array.from(map.entries()).map(([category, list]) => ({
    category,
    topics: list,
  }));
}

export function filterVerbListRows(rows: string[][], searchQuery: string): string[][] {
  const q = searchQuery.trim().toLowerCase();
  if (!q) return rows;
  return rows.filter((row) => row.some((cell) => cell.toLowerCase().includes(q)));
}

export function filterGlossaryEntries(
  entries: GlossaryEntry[],
  searchQuery: string
): GlossaryEntry[] {
  const q = searchQuery.trim().toLowerCase();
  if (!q) return entries;
  return entries.filter(
    (entry) =>
      entry.term.toLowerCase().includes(q) ||
      entry.defDe.toLowerCase().includes(q) ||
      entry.defAr.toLowerCase().includes(q)
  );
}

export function evaluateClozeAnswers(
  items: GrammarClozeItem[],
  userValues: string[]
): ClozeEvaluationResult {
  let correctCount = 0;
  const statuses: ('correct' | 'incorrect')[] = items.map((item, idx) => {
    const expected = item.answer.trim();
    const actual = (userValues[idx] ?? '').trim();
    const ok =
      actual !== '' &&
      actual.toLocaleLowerCase('de-DE') === expected.toLocaleLowerCase('de-DE');
    if (ok) correctCount += 1;
    return ok ? 'correct' : 'incorrect';
  });
  return {
    correctCount,
    total: items.length,
    isPerfect: items.length > 0 && correctCount === items.length,
    statuses,
  };
}

export function evaluateCTestAnswers(
  segments: CTestSegment[],
  userValues: string[]
): ClozeEvaluationResult {
  const answerSegments = segments.filter((s) => typeof s.answer === 'string');
  let correctCount = 0;
  const statuses: ('correct' | 'incorrect')[] = answerSegments.map((seg, idx) => {
    const expected = (seg.answer ?? '').trim();
    const actual = (userValues[idx] ?? '').trim();
    const ok =
      actual !== '' &&
      actual.toLocaleLowerCase('de-DE') === expected.toLocaleLowerCase('de-DE');
    if (ok) correctCount += 1;
    return ok ? 'correct' : 'incorrect';
  });
  return {
    correctCount,
    total: answerSegments.length,
    isPerfect: answerSegments.length > 0 && correctCount === answerSegments.length,
    statuses,
  };
}

export function evaluateDiktatAnswers(
  items: GrammarClozeItem[],
  userValues: string[]
): ClozeEvaluationResult {
  let correctCount = 0;
  const statuses: ('correct' | 'incorrect')[] = items.map((item, idx) => {
    const expected = item.answer.trim();
    const actual = (userValues[idx] ?? '').trim();
    // Case-sensitive exact German spelling check (Groß-/Kleinschreibung beachtet!)
    const ok = actual !== '' && actual === expected;
    if (ok) correctCount += 1;
    return ok ? 'correct' : 'incorrect';
  });
  return {
    correctCount,
    total: items.length,
    isPerfect: items.length > 0 && correctCount === items.length,
    statuses,
  };
}

export function computeGrammarProgress(
  completedTopics: Record<string, boolean>,
  totalTopics: number
): { done: number; total: number; percent: number } {
  const done = Object.values(completedTopics).filter(Boolean).length;
  const safeTotal = Math.max(0, totalTopics);
  const percent = safeTotal > 0 ? Math.min(100, Math.round((done / safeTotal) * 100)) : 0;
  return { done, total: safeTotal, percent };
}

export function insertUmlautAtCursor(
  currentValue: string,
  char: string,
  selectionStart: number | null | undefined,
  selectionEnd: number | null | undefined
): { nextValue: string; nextCursor: number } {
  const start =
    typeof selectionStart === 'number' && selectionStart >= 0
      ? Math.min(selectionStart, currentValue.length)
      : currentValue.length;
  const end =
    typeof selectionEnd === 'number' && selectionEnd >= start
      ? Math.min(selectionEnd, currentValue.length)
      : start;
  const nextValue = currentValue.slice(0, start) + char + currentValue.slice(end);
  return {
    nextValue,
    nextCursor: start + char.length,
  };
}

/**
 * Safely splits `<strong>...</strong>` segments into structured tokens so React
 * renders bold emphasis with native JSX elements (zero raw HTML injection).
 */
export function parseBoldSegments(text: string): Array<{ text: string; bold: boolean }> {
  const tokens: Array<{ text: string; bold: boolean }> = [];
  const regex = /<strong>([\s\S]*?)<\/strong>/gi;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      tokens.push({ text: text.slice(lastIndex, match.index), bold: false });
    }
    if (match[1]) {
      tokens.push({ text: match[1], bold: true });
    }
    lastIndex = regex.lastIndex;
  }

  if (lastIndex < text.length) {
    tokens.push({ text: text.slice(lastIndex), bold: false });
  }

  return tokens.length > 0 ? tokens : [{ text, bold: false }];
}

/**
 * Builds the pure DIN-A4 print sheet model for either:
 * - 'exercises': ONLY the 25 exercises (clean blank lines, zero solutions)
 * - 'solutions': ONLY the complete 25-item solution key on a separate sheet
 */
export function buildGrammarPrintSheetModel(
  topic: GrammarTopic,
  mode: GrammarPrintMode
): GrammarPrintSheetModel {
  const isSolutions = mode === 'solutions';
  const clozeItems = topic.clozeExercise.items;
  const mcItems = topic.mcExercise.items;
  const totalTasks = clozeItems.length + mcItems.length;

  const clozeRows: GrammarPrintRow[] = clozeItems.map((item, idx) => ({
    numberLabel: `${idx + 1}.`,
    kind: 'cloze',
    before: item.before.replace(/^\d+\.\s*/, ''),
    answer: isSolutions ? item.answer : '',
    after: item.after,
  }));

  const mcRows: GrammarPrintRow[] = mcItems.map((q, qIdx) => {
    const optionsBracket = `(${q.options.join(' / ')})`;
    const correctOpt = q.options[q.correctIndex] ?? '';
    const hasBlank = q.question.includes('______');
    const [qBefore, qAfter] = hasBlank ? q.question.split('______') : [q.question, ''];
    return {
      numberLabel: `${clozeItems.length + qIdx + 1}.`,
      kind: 'mc',
      before: qBefore.trimEnd(),
      answer: isSolutions ? correctOpt : '',
      after: qAfter.trimStart(),
      optionsBracket,
    };
  });

  return {
    mode,
    isSolutions,
    headerEyebrow: 'GOGERMANY · DEUTSCH LERNEN MIT PROF. KHALID (GOGERMANY.EU)',
    titleLine: `${topic.level} – ${topic.title} (${totalTasks} Aufgaben)${
      isSolutions ? ' – Lösungen' : ''
    }`,
    watermarkBrandPrefix: 'GO',
    watermarkBrandSuffix: 'GERMANY',
    watermarkSubtitle: 'Deutsch lernen mit Prof. Khalid',
    watermarkDomain: 'gogermany.eu',
    footerLeft: 'GoGermany – Deutsch lernen mit Prof. Khalid · gogermany.eu',
    footerRight: `Seite 1 von 1 · ${isSolutions ? 'Lösungsblatt' : 'Schülerblatt'}`,
    totalTasks,
    rows: [...clozeRows, ...mcRows],
  };
}
