import type {
  B1LesenTeil3Ad,
  B1LesenTeil3AdHighlightState,
  B1LesenTeil3AdNumber,
  B1LesenTeil3AnswerKey,
  B1LesenTeil3Answers,
  B1LesenTeil3EvalResult,
  B1LesenTeil3Exercise,
  B1LesenTeil3ProgressMap,
  B1LesenTeil3SituationNumber,
  B1LesenTeil3SituationResult,
} from '../types/b1LesenTeil3';

export const B1_LESEN_TEIL3_AD_NUMBERS: readonly B1LesenTeil3AdNumber[] = [
  '1',
  '2',
  '3',
  '4',
  '5',
  '6',
  '7',
  '8',
  '9',
  '10',
  '11',
  '12',
] as const;

export const B1_LESEN_TEIL3_ANSWER_OPTIONS: readonly B1LesenTeil3AnswerKey[] = [
  '1',
  '2',
  '3',
  '4',
  '5',
  '6',
  '7',
  '8',
  '9',
  '10',
  '11',
  '12',
  'X',
] as const;

export const B1_LESEN_TEIL3_SITUATION_NUMBERS: readonly B1LesenTeil3SituationNumber[] =
  [11, 12, 13, 14, 15, 16, 17, 18, 19, 20] as const;

export const B1_LESEN_TEIL3_POINTS_PER_ITEM = 2.5;
export const B1_LESEN_TEIL3_MAX_POINTS = 25;
export const B1_LESEN_TEIL3_PASS_PERCENT = 60;
export const B1_LESEN_TEIL3_PROGRESS_KEY = 'gogermany_b1_lesen_teil3_21_v1';

/**
 * Exercise 01 (Petra) is free for guests; exercises 02..21 require approval or admin access.
 */
export function isB1LesenTeil3Unlocked(
  exerciseNumber: number,
  hasFullAccess: boolean,
  isAdmin = false
): boolean {
  if (exerciseNumber <= 1) return true;
  return Boolean(hasFullAccess || isAdmin);
}

export function pickRandomB1LesenTeil3(
  exercises: readonly B1LesenTeil3Exercise[],
  excludeId?: string | null,
  rng: () => number = Math.random
): B1LesenTeil3Exercise | null {
  if (exercises.length === 0) return null;
  if (exercises.length === 1) return exercises[0];
  const pool = excludeId ? exercises.filter((e) => e.id !== excludeId) : exercises;
  const activePool = pool.length > 0 ? pool : exercises;
  const idx = Math.floor(rng() * activePool.length);
  return activePool[Math.min(Math.max(idx, 0), activePool.length - 1)];
}

export function countAnsweredB1LesenTeil3(answers: B1LesenTeil3Answers): number {
  return B1_LESEN_TEIL3_SITUATION_NUMBERS.filter((num) => Boolean(answers[num]))
    .length;
}

export function evaluateB1LesenTeil3(
  exercise: B1LesenTeil3Exercise,
  answers: B1LesenTeil3Answers
): B1LesenTeil3EvalResult {
  const items: B1LesenTeil3SituationResult[] = exercise.situations.map((s) => {
    const chosen = answers[s.number] ?? null;
    const isCorrect = chosen === s.solution;
    return {
      number: s.number,
      chosen,
      correct: s.solution,
      isCorrect,
      points: isCorrect ? B1_LESEN_TEIL3_POINTS_PER_ITEM : 0,
      maxPoints: B1_LESEN_TEIL3_POINTS_PER_ITEM,
      explanationDe: s.explanationDe,
      explanationAr: s.explanationAr,
    };
  });

  const correctCount = items.filter((item) => item.isCorrect).length;
  const totalCount = items.length;
  const points = Number((correctCount * B1_LESEN_TEIL3_POINTS_PER_ITEM).toFixed(1));
  const maxPoints = Number((totalCount * B1_LESEN_TEIL3_POINTS_PER_ITEM).toFixed(1));
  const percent = totalCount > 0 ? Math.round((correctCount / totalCount) * 100) : 0;

  return {
    correctCount,
    totalCount,
    points,
    maxPoints,
    percent,
    passed: percent >= B1_LESEN_TEIL3_PASS_PERCENT,
    items,
  };
}

export function filterB1LesenTeil3Ads(
  ads: readonly B1LesenTeil3Ad[],
  query: string
): B1LesenTeil3Ad[] {
  const q = query.trim().toLowerCase();
  if (!q) return [...ads];
  return ads.filter((ad) => {
    const hay = `anzeige ${ad.number} ${ad.title} ${ad.body}`.toLowerCase();
    return hay.includes(q);
  });
}

/**
 * Computes left-pane ad card highlight badges after evaluation:
 * - green for situations correctly matched to this ad
 * - amber/green reveal for situations whose official solution is this ad (when user missed it)
 * - red for situations where user wrongly picked this ad
 */
export function getAdEvaluationHighlights(
  evalResult: B1LesenTeil3EvalResult | null
): Record<B1LesenTeil3AdNumber, B1LesenTeil3AdHighlightState> {
  const map = {} as Record<B1LesenTeil3AdNumber, B1LesenTeil3AdHighlightState>;
  for (const num of B1_LESEN_TEIL3_AD_NUMBERS) {
    map[num] = {
      adNumber: num,
      correctSituations: [],
      missedSituations: [],
      wronglyChosenBy: [],
    };
  }
  if (!evalResult) return map;

  for (const item of evalResult.items) {
    if (item.correct !== 'X' && map[item.correct]) {
      if (item.isCorrect) {
        map[item.correct].correctSituations.push(item.number);
      } else {
        map[item.correct].missedSituations.push(item.number);
      }
    }
    if (!item.isCorrect && item.chosen && item.chosen !== 'X' && map[item.chosen]) {
      map[item.chosen].wronglyChosenBy.push(item.number);
    }
  }

  return map;
}

export function formatB1Lesen3Points(value: number): string {
  return Number.isInteger(value) ? String(value) : value.toFixed(1).replace('.', ',');
}

export function loadB1LesenTeil3Progress(): B1LesenTeil3ProgressMap {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(B1_LESEN_TEIL3_PROGRESS_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object'
      ? (parsed as B1LesenTeil3ProgressMap)
      : {};
  } catch {
    return {};
  }
}

export function saveB1LesenTeil3Progress(
  exerciseId: string,
  result: B1LesenTeil3EvalResult
): B1LesenTeil3ProgressMap {
  const current = loadB1LesenTeil3Progress();
  const prev = current[exerciseId];
  const next: B1LesenTeil3ProgressMap = {
    ...current,
    [exerciseId]: {
      bestCorrect: Math.max(prev?.bestCorrect ?? 0, result.correctCount),
      bestPoints: Math.max(prev?.bestPoints ?? 0, result.points),
      bestPercent: Math.max(prev?.bestPercent ?? 0, result.percent),
      passed: Boolean(prev?.passed || result.passed),
      attempts: (prev?.attempts ?? 0) + 1,
      lastAttemptAt: new Date().toISOString(),
    },
  };
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(
        B1_LESEN_TEIL3_PROGRESS_KEY,
        JSON.stringify(next)
      );
    } catch {
      // ignore storage quota errors
    }
  }
  return next;
}
