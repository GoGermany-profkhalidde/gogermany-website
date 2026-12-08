import type {
  B2TelcSpezialEvalResult,
  B2TelcSpezialProgressMap,
} from '../types/b2TelcSpezial';
import type {
  B2TelcSpezial2SubPartKey,
  B2TelcSpezial2SubPartMeta,
  B2TelcSpezial2SubPartSet,
  B2TelcSpezial2Topic,
  B2TelcSpezial2TopicSummary,
} from '../types/b2TelcSpezial2';

const SPEZIAL2_PROGRESS_STORAGE_KEY = 'gogermany_b2_telc_spezial2_progress_v1';

export const B2_TELC_SPEZIAL2_SUBPARTS: readonly B2TelcSpezial2SubPartMeta[] = [
  {
    key: 'lesen1',
    tabLabelDe: 'Lesen Teil 1',
    shortLabelDe: 'Lesen 1',
    labelAr: 'القراءة 1 · الفهم العام',
  },
  {
    key: 'lesen2',
    tabLabelDe: 'Lesen Teil 2',
    shortLabelDe: 'Lesen 2',
    labelAr: 'القراءة 2 · الفهم التفصيلي',
  },
  {
    key: 'lesen3',
    tabLabelDe: 'Lesen Teil 3',
    shortLabelDe: 'Lesen 3',
    labelAr: 'القراءة 3 · الفهم الانتقائي',
  },
  {
    key: 'sprachbausteine1',
    tabLabelDe: 'Sprachbausteine 1',
    shortLabelDe: 'SB 1',
    labelAr: 'القواعد والتراكيب 1',
  },
  {
    key: 'sprachbausteine2',
    tabLabelDe: 'Sprachbausteine 2',
    shortLabelDe: 'SB 2',
    labelAr: 'المفردات والسياق 2',
  },
] as const;

/**
 * Strict GoGermany access gating for „B2 telc Spezial 2“:
 * - Topic 01 (`01 Batata`) is ALWAYS freely testable for guests.
 * - Topic 02 (`02 Benzin`) and above require login + Prof. Khalid approval (or admin role).
 */
export function isB2TelcSpezial2TopicUnlocked(
  topicNumber: number,
  hasFullAccess: boolean,
  isAdmin = false
): boolean {
  if (isAdmin || hasFullAccess) return true;
  return topicNumber === 1;
}

export function getB2TelcSpezial2SubPartSet(
  topic: B2TelcSpezial2Topic,
  key: B2TelcSpezial2SubPartKey
): B2TelcSpezial2SubPartSet | undefined {
  switch (key) {
    case 'lesen1':
      return topic.lesen1;
    case 'lesen2':
      return topic.lesen2;
    case 'lesen3':
      return topic.lesen3;
    case 'sprachbausteine1':
      return topic.sprachbausteine1;
    case 'sprachbausteine2':
      return topic.sprachbausteine2;
  }
}

export function getAvailableB2TelcSpezial2SubParts(
  topic: B2TelcSpezial2Topic
): B2TelcSpezial2SubPartKey[] {
  return B2_TELC_SPEZIAL2_SUBPARTS.map((m) => m.key).filter((key) =>
    Boolean(getB2TelcSpezial2SubPartSet(topic, key))
  );
}

export function getB2TelcSpezial2Summary(
  topics: readonly B2TelcSpezial2Topic[]
): B2TelcSpezial2TopicSummary {
  let totalSubParts = 0;
  const batchSet = new Set<number>();
  for (const topic of topics) {
    batchSet.add(topic.partBatch);
    totalSubParts += getAvailableB2TelcSpezial2SubParts(topic).length;
  }
  return {
    totalTopics: topics.length,
    totalSubParts,
    importedBatches: Array.from(batchSet).sort((a, b) => a - b),
  };
}

export function getTopicPassedSubPartsCount(
  topic: B2TelcSpezial2Topic,
  progressMap: B2TelcSpezialProgressMap
): { passed: number; total: number } {
  const keys = getAvailableB2TelcSpezial2SubParts(topic);
  let passed = 0;
  for (const key of keys) {
    const sub = getB2TelcSpezial2SubPartSet(topic, key);
    if (sub && progressMap[sub.id]?.passed) {
      passed += 1;
    }
  }
  return { passed, total: keys.length };
}

export function pickRandomB2TelcSpezial2Topic(
  topics: readonly B2TelcSpezial2Topic[],
  options: {
    excludeId?: string | null;
    rng?: () => number;
  } = {}
): B2TelcSpezial2Topic | null {
  if (topics.length === 0) return null;
  const { excludeId = null, rng = Math.random } = options;
  const pool =
    excludeId && topics.length > 1
      ? topics.filter((t) => t.id !== excludeId)
      : topics;
  const idx = Math.floor(Math.max(0, rng()) * pool.length) % pool.length;
  return pool[idx] ?? pool[0] ?? null;
}

export function loadB2TelcSpezial2Progress(): B2TelcSpezialProgressMap {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(SPEZIAL2_PROGRESS_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

export function saveB2TelcSpezial2Progress(
  result: B2TelcSpezialEvalResult
): B2TelcSpezialProgressMap {
  const current = loadB2TelcSpezial2Progress();
  const prev = current[result.setId];
  const next: B2TelcSpezialProgressMap = {
    ...current,
    [result.setId]: {
      setId: result.setId,
      bestPercentage: Math.max(prev?.bestPercentage ?? 0, result.percentage),
      earnedPoints: result.earnedPoints,
      maxPoints: result.maxPoints,
      passed: Boolean(prev?.passed || result.passed),
      completedAt: new Date().toISOString(),
    },
  };
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(SPEZIAL2_PROGRESS_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage quota errors
    }
  }
  return next;
}
