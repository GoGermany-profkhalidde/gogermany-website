import type {
  B1LesenTeil1Answers,
  B1LesenTeil1EvalResult,
  B1LesenTeil1Exercise,
  B1LesenTeil1ProgressMap,
} from '../types/b1LesenTeil1';

export const B1_LESEN_TEIL1_STORAGE_KEY = 'gogermany_b1_lesen_teil1_24_v1';
export const B1_LESEN_TEIL1_POINTS_PER_ITEM = 5;
export const B1_LESEN_TEIL1_MAX_POINTS = 25;
export const B1_LESEN_TEIL1_PASS_PERCENT = 60;

export function isB1LesenTeil1Unlocked(
  exerciseNumber: number,
  hasFullAccess: boolean,
  isAdmin = false
): boolean {
  if (exerciseNumber === 1) return true;
  return Boolean(hasFullAccess || isAdmin);
}

export function pickRandomB1LesenTeil1(
  exercises: readonly B1LesenTeil1Exercise[],
  excludeId: string | null,
  rng: () => number = Math.random
): B1LesenTeil1Exercise | null {
  if (exercises.length === 0) return null;
  if (exercises.length === 1) return exercises[0];
  const pool = excludeId
    ? exercises.filter((item) => item.id !== excludeId)
    : [...exercises];
  const targetPool = pool.length > 0 ? pool : exercises;
  const idx = Math.min(
    targetPool.length - 1,
    Math.max(0, Math.floor(rng() * targetPool.length))
  );
  return targetPool[idx];
}

export function evaluateB1LesenTeil1(
  exercise: B1LesenTeil1Exercise,
  answers: B1LesenTeil1Answers
): B1LesenTeil1EvalResult {
  let correctCount = 0;
  const itemResults = {} as B1LesenTeil1EvalResult['itemResults'];

  for (const item of exercise.texts) {
    const chosen = answers[item.number] ?? null;
    const isCorrect = chosen === item.solution;
    if (isCorrect) correctCount += 1;
    itemResults[item.number] = {
      chosen,
      correct: item.solution,
      isCorrect,
    };
  }

  const points = correctCount * B1_LESEN_TEIL1_POINTS_PER_ITEM;
  const percent = Math.round((correctCount / 5) * 100);
  const passed = percent >= B1_LESEN_TEIL1_PASS_PERCENT;

  return {
    correctCount,
    totalCount: 5,
    points,
    maxPoints: 25,
    percent,
    passed,
    itemResults,
  };
}

export interface TextEvidenceSplit {
  before: string;
  match: string;
  after: string;
  found: boolean;
}

export function splitTextWithEvidence(
  text: string,
  evidenceQuote: string
): TextEvidenceSplit {
  const quote = evidenceQuote.trim();
  if (!quote) {
    return { before: text, match: '', after: '', found: false };
  }
  const idx = text.indexOf(quote);
  if (idx === -1) {
    return { before: text, match: '', after: '', found: false };
  }
  return {
    before: text.slice(0, idx),
    match: text.slice(idx, idx + quote.length),
    after: text.slice(idx + quote.length),
    found: true,
  };
}

export function countAssignedB1LesenTeil1(answers: B1LesenTeil1Answers): number {
  let count = 0;
  const nums: Array<1 | 2 | 3 | 4 | 5> = [1, 2, 3, 4, 5];
  for (const n of nums) {
    if (answers[n]) count += 1;
  }
  return count;
}

export function loadB1LesenTeil1Progress(): B1LesenTeil1ProgressMap {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(B1_LESEN_TEIL1_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object'
      ? (parsed as B1LesenTeil1ProgressMap)
      : {};
  } catch {
    return {};
  }
}

export function saveB1LesenTeil1Progress(
  exerciseId: string,
  evalResult: B1LesenTeil1EvalResult
): B1LesenTeil1ProgressMap {
  const current = loadB1LesenTeil1Progress();
  const prev = current[exerciseId];
  const next: B1LesenTeil1ProgressMap = {
    ...current,
    [exerciseId]: {
      bestCorrect: Math.max(prev?.bestCorrect ?? 0, evalResult.correctCount),
      bestPoints: Math.max(prev?.bestPoints ?? 0, evalResult.points),
      bestPercent: Math.max(prev?.bestPercent ?? 0, evalResult.percent),
      passed: Boolean(prev?.passed || evalResult.passed),
      completedAtIso: new Date().toISOString(),
    },
  };
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(
        B1_LESEN_TEIL1_STORAGE_KEY,
        JSON.stringify(next)
      );
    } catch {
      // ignore quota errors
    }
  }
  return next;
}
