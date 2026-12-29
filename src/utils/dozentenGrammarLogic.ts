import type {
  CTestSegment,
  GlossaryEntry,
  GrammarClozeItem,
  GrammarLevelFilter,
  GrammarPrintMode,
  GrammarTopic,
  GrammarTransformItem,
  GrammarTransformKind,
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
  section: 'A' | 'B' | 'C';
  kind: 'cloze' | 'transform' | 'mc';
  transformKind?: GrammarTransformKind;
  before: string;
  answer: string;
  after: string;
  optionsBracket?: string;
}

export interface GrammarPrintSection {
  key: 'A' | 'B' | 'C';
  heading: string;
  rows: GrammarPrintRow[];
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
  sections: GrammarPrintSection[];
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

export function getGlossaryAvailableLetters(entries: GlossaryEntry[]): string[] {
  const letters = new Set<string>();
  for (const entry of entries) {
    const first = entry.term.trim().charAt(0).toLocaleUpperCase('de-DE');
    if (first) letters.add(first);
  }
  return Array.from(letters).sort((a, b) => a.localeCompare(b, 'de-DE'));
}

export function filterGlossaryEntries(
  entries: GlossaryEntry[],
  searchQuery: string,
  letterFilter: string = 'ALLE'
): GlossaryEntry[] {
  const q = searchQuery.trim().toLowerCase();
  const normalizedLetter = letterFilter.trim().toLocaleUpperCase('de-DE');

  return entries.filter((entry) => {
    if (normalizedLetter && normalizedLetter !== 'ALLE') {
      const first = entry.term.trim().charAt(0).toLocaleUpperCase('de-DE');
      if (first !== normalizedLetter) return false;
    }
    if (!q) return true;
    return (
      entry.term.toLowerCase().includes(q) ||
      entry.defDe.toLowerCase().includes(q) ||
      entry.defAr.toLowerCase().includes(q)
    );
  });
}

export function pickRandomGrammarTopic(
  topics: GrammarTopic[],
  excludeTopicId?: string,
  randomFn: () => number = Math.random
): GrammarTopic | null {
  if (topics.length === 0) return null;
  const candidates =
    topics.length > 1 && excludeTopicId
      ? topics.filter((t) => t.id !== excludeTopicId)
      : topics;
  const pool = candidates.length > 0 ? candidates : topics;
  const raw = randomFn();
  const clamped = Number.isFinite(raw) ? Math.max(0, Math.min(0.999999, raw)) : 0;
  const idx = Math.floor(clamped * pool.length);
  return pool[idx] ?? pool[0] ?? null;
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

function normalizeGermanSentenceForCheck(input: string): string {
  return input
    .trim()
    .replace(/\s+/g, ' ')
    .replace(/\s+([,.;!?])/g, '$1')
    .replace(/[.!?]+$/, '')
    .toLocaleLowerCase('de-DE');
}

export function evaluateTransformAnswers(
  items: GrammarTransformItem[],
  userValues: string[]
): ClozeEvaluationResult {
  let correctCount = 0;
  const statuses: ('correct' | 'incorrect')[] = items.map((item, idx) => {
    const actualNorm = normalizeGermanSentenceForCheck(userValues[idx] ?? '');
    if (!actualNorm) return 'incorrect';
    const accepted = [item.answer, ...(item.acceptedAnswers ?? [])].map(
      normalizeGermanSentenceForCheck
    );
    const ok = accepted.includes(actualNorm);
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

export function stripBoldMarkup(text: string): string {
  return text.replace(/<\/?strong>/gi, '').replace(/\s+/g, ' ').trim();
}

export function stopGermanGrammarSpeech(): void {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  try {
    window.speechSynthesis.cancel();
  } catch {
    // Ignore speech synthesis errors in restricted contexts
  }
}

export function speakGermanGrammarText(text: string, onEnd?: () => void): boolean {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    onEnd?.();
    return false;
  }
  const cleanText = stripBoldMarkup(text);
  if (!cleanText) {
    onEnd?.();
    return false;
  }
  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.lang = 'de-DE';
    utterance.rate = 0.94;
    const voices = window.speechSynthesis.getVoices();
    const germanVoice =
      voices.find((v) => v.lang.toLowerCase() === 'de-de') ??
      voices.find((v) => v.lang.toLowerCase().startsWith('de'));
    if (germanVoice) {
      utterance.voice = germanVoice;
    }
    utterance.onend = () => onEnd?.();
    utterance.onerror = () => onEnd?.();
    window.speechSynthesis.speak(utterance);
    return true;
  } catch {
    onEnd?.();
    return false;
  }
}

/**
 * Builds the pure DIN-A4 print sheet model for either:
 * - 'exercises': ONLY all 30 exercises (Teil A 1–15, Teil B 16–25, Teil C 26–30; clean blank lines, zero solutions)
 * - 'solutions': ONLY the complete 30-item solution key on a separate sheet
 */
export function buildGrammarPrintSheetModel(
  topic: GrammarTopic,
  mode: GrammarPrintMode
): GrammarPrintSheetModel {
  const isSolutions = mode === 'solutions';
  const clozeItems = topic.clozeExercise.items;
  const transformItems = topic.transformExercise?.items ?? [];
  const mcItems = topic.mcExercise.items;
  const totalTasks = clozeItems.length + transformItems.length + mcItems.length;

  const clozeRows: GrammarPrintRow[] = clozeItems.map((item, idx) => ({
    numberLabel: `${idx + 1}.`,
    section: 'A',
    kind: 'cloze',
    before: item.before.replace(/^\d+\.\s*/, ''),
    answer: isSolutions ? item.answer : '',
    after: item.after,
  }));

  const transformRows: GrammarPrintRow[] = transformItems.map((item, idx) => ({
    numberLabel: `${clozeItems.length + idx + 1}.`,
    section: 'B',
    kind: 'transform',
    transformKind: item.kind,
    before: item.promptDe,
    answer: isSolutions ? item.answer : '',
    after: '',
  }));

  const mcOffset = clozeItems.length + transformItems.length;
  const mcRows: GrammarPrintRow[] = mcItems.map((q, qIdx) => {
    const optionsBracket = `(${q.options.join(' / ')})`;
    const correctOpt = q.options[q.correctIndex] ?? '';
    const hasBlank = q.question.includes('______');
    const [qBefore, qAfter] = hasBlank ? q.question.split('______') : [q.question, ''];
    return {
      numberLabel: `${mcOffset + qIdx + 1}.`,
      section: 'C',
      kind: 'mc',
      before: qBefore.trimEnd(),
      answer: isSolutions ? correctOpt : '',
      after: qAfter.trimStart(),
      optionsBracket,
    };
  });

  const sections: GrammarPrintSection[] = [
    {
      key: 'A',
      heading: `Teil A · Lückentext (Aufgaben 1–${clozeRows.length})`,
      rows: clozeRows,
    },
    {
      key: 'B',
      heading: `Teil B · Satzbau, Umformung & Fehlerkorrektur (Aufgaben ${clozeRows.length + 1}–${mcOffset})`,
      rows: transformRows,
    },
    {
      key: 'C',
      heading: `Teil C · Multiple Choice im Prüfungsformat (Aufgaben ${mcOffset + 1}–${totalTasks})`,
      rows: mcRows,
    },
  ];

  return {
    mode,
    isSolutions,
    headerEyebrow: 'GOGERMANY · DOZENTEN-STUDIO · DEUTSCH LERNEN MIT PROF. KHALID (GOGERMANY.CLUB)',
    titleLine: `${topic.level} – ${topic.title} (${totalTasks} Aufgaben)${
      isSolutions ? ' – Lösungen' : ''
    }`,
    watermarkBrandPrefix: 'GO',
    watermarkBrandSuffix: 'GERMANY',
    watermarkSubtitle: 'Deutsch lernen mit Prof. Khalid',
    watermarkDomain: 'gogermany.club',
    footerLeft: 'GoGermany – Deutsch lernen mit Prof. Khalid · gogermany.club',
    footerRight: `DIN-A4 · ${isSolutions ? 'Lösungsblatt' : 'Schülerblatt'}`,
    totalTasks,
    sections,
    rows: [...clozeRows, ...transformRows, ...mcRows],
  };
}
