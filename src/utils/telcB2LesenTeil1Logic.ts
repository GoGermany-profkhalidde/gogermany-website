import rawDataset from '../data/gogermany_telc_b2_lesen_teil1_46_themen.json';
import type {
  TelcB2LesenTeil1Dataset,
  TelcB2LesenTeil1EvalResult,
  TelcB2LesenTeil1HeadingKey,
  TelcB2LesenTeil1ProgressMap,
  TelcB2LesenTeil1Stats,
  TelcB2LesenTeil1Topic,
} from '../types/telcB2LesenTeil1';

const dataset = rawDataset as unknown as TelcB2LesenTeil1Dataset;

export const TELC_B2_LESEN_TEIL1_META = dataset.meta;

export const TELC_B2_LESEN_TEIL1_TOPICS: TelcB2LesenTeil1Topic[] = dataset.topics;

export const TELC_B2_LESEN_TEIL1_HEADING_KEYS: TelcB2LesenTeil1HeadingKey[] = [
  'a',
  'b',
  'c',
  'd',
  'e',
  'f',
  'g',
  'h',
  'i',
  'j',
];

export const TELC_B2_LESEN_TEIL1_PASS_MIN_CORRECT = 3; // 3 of 5 = 60% official telc threshold
export const TELC_B2_LESEN_TEIL1_TIMER_SECONDS = 15 * 60; // 15:00 Min. recommended for Lesen Teil 1

const STORAGE_PREFIX = 'gogermany_telc_b2_lesen_t1_progress_v1';

export function getTelcB2LesenTeil1TopicById(
  topicId: string
): TelcB2LesenTeil1Topic | undefined {
  return TELC_B2_LESEN_TEIL1_TOPICS.find((t) => t.id === topicId);
}

/**
 * First 2 topics ("GESUNDHEIT" and "Umwelt", freePreview === true) are freely testable for guests.
 * From topic 3 onward, existing login / full-access or admin rules apply.
 */
export function isTelcB2LesenTeil1TopicUnlocked(
  topic: Pick<TelcB2LesenTeil1Topic, 'number' | 'freePreview'>,
  hasFullAccess: boolean,
  isAdmin = false
): boolean {
  if (isAdmin || hasFullAccess) return true;
  return Boolean(topic.freePreview);
}

export function evaluateTelcB2LesenTeil1Submission(
  topic: TelcB2LesenTeil1Topic,
  answers: Record<number, TelcB2LesenTeil1HeadingKey | undefined>
): TelcB2LesenTeil1EvalResult {
  const items = topic.texts.map((item) => {
    const chosen = answers[item.id] ?? null;
    const isCorrect = chosen === item.solution;
    return {
      textId: item.id,
      chosen,
      expected: item.solution,
      isCorrect,
    };
  });

  const correctCount = items.filter((i) => i.isCorrect).length;
  const totalTexts = topic.texts.length;
  const pointsPerExercise = TELC_B2_LESEN_TEIL1_META.pointsPerExercise;
  const officialPoints = correctCount * 5;
  const officialMaxPoints = topic.maxPoints || totalTexts * 5;
  const passed = correctCount >= TELC_B2_LESEN_TEIL1_PASS_MIN_CORRECT;

  return {
    correctCount,
    totalTexts,
    pointsPerExercise,
    officialPoints,
    officialMaxPoints,
    passed,
    items,
  };
}

export function mergeTelcB2LesenTeil1Progress(
  prev: TelcB2LesenTeil1ProgressMap,
  topicId: string,
  evalResult: TelcB2LesenTeil1EvalResult,
  nowIso: string = new Date().toISOString()
): TelcB2LesenTeil1ProgressMap {
  const existing = prev[topicId];
  const bestScore = existing
    ? Math.max(existing.bestScore, evalResult.correctCount)
    : evalResult.correctCount;
  const passed = Boolean(
    existing?.passed || evalResult.passed || bestScore >= TELC_B2_LESEN_TEIL1_PASS_MIN_CORRECT
  );

  return {
    ...prev,
    [topicId]: {
      topicId,
      bestScore,
      lastScore: evalResult.correctCount,
      maxScore: evalResult.pointsPerExercise,
      passed,
      attempts: (existing?.attempts ?? 0) + 1,
      updatedAt: nowIso,
    },
  };
}

export function calculateTelcB2LesenTeil1Stats(
  topics: TelcB2LesenTeil1Topic[],
  progressMap: TelcB2LesenTeil1ProgressMap
): TelcB2LesenTeil1Stats {
  const totalCount = topics.length;
  let completedCount = 0;
  let passedCount = 0;
  let totalPointsEarned = 0;

  for (const topic of topics) {
    const entry = progressMap[topic.id];
    if (!entry) continue;
    if (entry.attempts > 0) {
      completedCount += 1;
      totalPointsEarned += Math.min(entry.bestScore, TELC_B2_LESEN_TEIL1_META.pointsPerExercise);
    }
    if (entry.passed) {
      passedCount += 1;
    }
  }

  const percentComplete =
    totalCount > 0 ? Math.round((passedCount / totalCount) * 100) : 0;

  return {
    completedCount,
    passedCount,
    totalCount,
    percentComplete,
    totalPointsEarned,
    maxTotalPoints: totalCount * TELC_B2_LESEN_TEIL1_META.pointsPerExercise,
  };
}

export function pickMixedTelcB2LesenTeil1Topic(
  topics: TelcB2LesenTeil1Topic[],
  progressMap: TelcB2LesenTeil1ProgressMap,
  hasFullAccess: boolean,
  isAdmin = false,
  excludeTopicId?: string | null,
  randomFn: () => number = Math.random
): TelcB2LesenTeil1Topic | null {
  const unlocked = topics.filter((t) =>
    isTelcB2LesenTeil1TopicUnlocked(t, hasFullAccess, isAdmin)
  );
  if (unlocked.length === 0) return null;

  const unpassed = unlocked.filter((t) => !progressMap[t.id]?.passed);
  const basePool = unpassed.length > 0 ? unpassed : unlocked;

  const filteredPool =
    excludeTopicId && basePool.length > 1
      ? basePool.filter((t) => t.id !== excludeTopicId)
      : basePool;

  const pool = filteredPool.length > 0 ? filteredPool : basePool;
  const idx = Math.floor(Math.max(0, Math.min(0.999999, randomFn())) * pool.length);
  return pool[idx] ?? pool[0];
}

export type TelcB2LesenTeil1Filter = 'all' | 'free' | 'open' | 'passed';

export function filterTelcB2LesenTeil1Topics(
  topics: TelcB2LesenTeil1Topic[],
  progressMap: TelcB2LesenTeil1ProgressMap,
  filter: TelcB2LesenTeil1Filter,
  query = ''
): TelcB2LesenTeil1Topic[] {
  const normalizedQuery = query.trim().toLowerCase();

  return topics.filter((topic) => {
    if (filter === 'free' && !topic.freePreview) return false;
    if (filter === 'passed' && !progressMap[topic.id]?.passed) return false;
    if (filter === 'open' && progressMap[topic.id]?.passed) return false;

    if (normalizedQuery) {
      const hay = `${topic.number} ${topic.topic} ${topic.subtitle}`.toLowerCase();
      if (!hay.includes(normalizedQuery)) return false;
    }

    return true;
  });
}

function getStorageKey(userId: string | null): string {
  return `${STORAGE_PREFIX}:${userId ?? 'guest'}`;
}

export function loadTelcB2LesenTeil1Progress(
  userId: string | null
): TelcB2LesenTeil1ProgressMap {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(getStorageKey(userId));
    if (!raw) return {};
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== 'object') return {};
    return parsed as TelcB2LesenTeil1ProgressMap;
  } catch {
    return {};
  }
}

export function saveTelcB2LesenTeil1Progress(
  userId: string | null,
  map: TelcB2LesenTeil1ProgressMap
): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(getStorageKey(userId), JSON.stringify(map));
  } catch {
    // ignore quota errors safely
  }
}
