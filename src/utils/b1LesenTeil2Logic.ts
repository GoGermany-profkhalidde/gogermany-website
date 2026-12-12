import type {
  B1LesenTeil2Answers,
  B1LesenTeil2EvalResult,
  B1LesenTeil2Exercise,
  B1LesenTeil2ItemEval,
  B1LesenTeil2OptionKey,
  B1LesenTeil2ProgressMap,
  B1LesenTeil2QuestionNumber,
} from '../types/b1LesenTeil2';

export const B1_LESEN_TEIL2_OPTION_KEYS: readonly B1LesenTeil2OptionKey[] = [
  'A',
  'B',
  'C',
];

export const B1_LESEN_TEIL2_QUESTION_NUMBERS: readonly B1LesenTeil2QuestionNumber[] = [
  6, 7, 8, 9, 10,
];

export const B1_LESEN_TEIL2_STORAGE_KEY = 'gogermany_b1_lesen_teil2_23_v1';

/**
 * Exercise 01 (Petra) is freely testable for guests.
 * From Exercise 02 (Alicia) onwards, login & approval by Prof. Khalid (or admin) is required.
 */
export function isB1LesenTeil2Unlocked(
  exerciseNumber: number,
  hasFullAccess: boolean,
  isAdmin = false
): boolean {
  if (exerciseNumber === 1) return true;
  return Boolean(hasFullAccess || isAdmin);
}

/**
 * Deterministic random picker across all 23 B1 Lesen Teil 2 exercises,
 * avoiding repeating the currently active exercise when more than 1 exists.
 */
export function pickRandomB1LesenTeil2(
  exercises: readonly B1LesenTeil2Exercise[],
  excludeId: string | null = null,
  rng: () => number = Math.random
): B1LesenTeil2Exercise | null {
  if (exercises.length === 0) return null;
  const pool =
    exercises.length > 1 && excludeId
      ? exercises.filter((e) => e.id !== excludeId)
      : [...exercises];
  const safePool = pool.length > 0 ? pool : exercises;
  const idx = Math.min(
    safePool.length - 1,
    Math.max(0, Math.floor(rng() * safePool.length))
  );
  return safePool[idx] ?? null;
}

/**
 * Evaluates a B1 Lesen Teil 2 exercise according to official telc B1 scoring:
 * 5 points per correct answer (max. 25 points), pass threshold >= 60% (3/5 = 15 points).
 */
export function evaluateB1LesenTeil2(
  exercise: B1LesenTeil2Exercise,
  answers: B1LesenTeil2Answers
): B1LesenTeil2EvalResult {
  let correctCount = 0;
  const itemResults = {} as Record<
    B1LesenTeil2QuestionNumber,
    B1LesenTeil2ItemEval
  >;

  for (const q of exercise.questions) {
    const chosen = answers[q.number] ?? null;
    const isCorrect = chosen === q.solution;
    if (isCorrect) correctCount += 1;
    itemResults[q.number] = {
      questionNumber: q.number,
      chosen,
      solution: q.solution,
      isCorrect,
      evidenceQuote: q.evidenceQuote,
      explanationDe: q.explanationDe,
      explanationAr: q.explanationAr,
    };
  }

  const totalCount = exercise.questions.length;
  const points = correctCount * 5;
  const maxPoints = totalCount * 5;
  const percent = maxPoints > 0 ? Math.round((points / maxPoints) * 100) : 0;

  return {
    correctCount,
    totalCount,
    points,
    maxPoints,
    percent,
    passed: percent >= 60,
    itemResults,
  };
}

export function countAnsweredB1LesenTeil2(
  answers: B1LesenTeil2Answers
): number {
  let count = 0;
  for (const num of B1_LESEN_TEIL2_QUESTION_NUMBERS) {
    if (answers[num]) count += 1;
  }
  return count;
}

export interface B1Lesen2EvidenceSegment {
  text: string;
  matchedQuestionNumber: B1LesenTeil2QuestionNumber | null;
}

/**
 * Splits a single paragraph into normal and highlighted evidence segments
 * using verbatim evidence quotes from Aufgaben 6-10.
 */
export function splitParagraphWithLesen2Evidence(
  paragraph: string,
  evidences: ReadonlyArray<{
    number: B1LesenTeil2QuestionNumber;
    quote: string;
  }>
): B1Lesen2EvidenceSegment[] {
  const matches: Array<{
    start: number;
    end: number;
    number: B1LesenTeil2QuestionNumber;
  }> = [];

  for (const ev of evidences) {
    const quote = ev.quote.trim();
    if (!quote) continue;
    const idx = paragraph.indexOf(quote);
    if (idx !== -1) {
      matches.push({ start: idx, end: idx + quote.length, number: ev.number });
    }
  }

  if (matches.length === 0) {
    return [{ text: paragraph, matchedQuestionNumber: null }];
  }

  matches.sort((a, b) => a.start - b.start);
  const segments: B1Lesen2EvidenceSegment[] = [];
  let cursor = 0;
  for (const m of matches) {
    if (m.start < cursor) continue;
    if (m.start > cursor) {
      segments.push({
        text: paragraph.slice(cursor, m.start),
        matchedQuestionNumber: null,
      });
    }
    segments.push({
      text: paragraph.slice(m.start, m.end),
      matchedQuestionNumber: m.number,
    });
    cursor = m.end;
  }
  if (cursor < paragraph.length) {
    segments.push({
      text: paragraph.slice(cursor),
      matchedQuestionNumber: null,
    });
  }
  return segments;
}

export function loadB1LesenTeil2Progress(): B1LesenTeil2ProgressMap {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(B1_LESEN_TEIL2_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as B1LesenTeil2ProgressMap;
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

export function saveB1LesenTeil2Progress(
  exerciseId: string,
  evalResult: B1LesenTeil2EvalResult
): B1LesenTeil2ProgressMap {
  const current = loadB1LesenTeil2Progress();
  const prev = current[exerciseId];
  const updated: B1LesenTeil2ProgressMap = {
    ...current,
    [exerciseId]: {
      exerciseId,
      bestCorrect: Math.max(prev?.bestCorrect ?? 0, evalResult.correctCount),
      bestPercent: Math.max(prev?.bestPercent ?? 0, evalResult.percent),
      passed: Boolean(prev?.passed || evalResult.passed),
      completedAt: new Date().toISOString(),
    },
  };
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(
        B1_LESEN_TEIL2_STORAGE_KEY,
        JSON.stringify(updated)
      );
    } catch {
      // Ignore storage quota errors
    }
  }
  return updated;
}
