import type {
  B2TelcSpezialEvalItem,
  B2TelcSpezialEvalResult,
  B2TelcSpezialHeadingKey,
  B2TelcSpezialHoerenSet,
  B2TelcSpezialLesen1Set,
  B2TelcSpezialLesen2Set,
  B2TelcSpezialLesen3Key,
  B2TelcSpezialLesen3Set,
  B2TelcSpezialMcKey,
  B2TelcSpezialPartId,
  B2TelcSpezialPartMeta,
  B2TelcSpezialProgressMap,
  B2TelcSpezialSb1Set,
  B2TelcSpezialSb2Set,
  B2TelcSpezialSb2WordKey,
  B2TelcSpezialSet,
} from '../types/b2TelcSpezial';

export const B2_TELC_SPEZIAL_PASS_THRESHOLD_PERCENT = 60;
const PROGRESS_STORAGE_KEY = 'gogermany_b2_telc_spezial_progress_v1';

export const B2_TELC_SPEZIAL_HEADING_KEYS: readonly B2TelcSpezialHeadingKey[] = [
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
] as const;

export const B2_TELC_SPEZIAL_MC_KEYS: readonly B2TelcSpezialMcKey[] = [
  'a',
  'b',
  'c',
] as const;

export const B2_TELC_SPEZIAL_LESEN3_KEYS: readonly B2TelcSpezialLesen3Key[] = [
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
  'k',
  'l',
  'x',
] as const;

export const B2_TELC_SPEZIAL_SB2_KEYS: readonly B2TelcSpezialSb2WordKey[] = [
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
  'k',
  'l',
  'm',
  'n',
  'o',
] as const;

export const B2_TELC_SPEZIAL_PARTS: readonly B2TelcSpezialPartMeta[] = [
  {
    id: 'lesen-1',
    labelDe: 'Lesen Teil 1',
    subtitleDe: 'Globalverstehen',
    labelAr: 'القراءة الجزء 1 · الفهم العام',
    defaultDurationMinutes: 15,
    maxPointsPerSet: 25,
  },
  {
    id: 'lesen-2',
    labelDe: 'Lesen Teil 2',
    subtitleDe: 'Detailverstehen',
    labelAr: 'القراءة الجزء 2 · الفهم التفصيلي',
    defaultDurationMinutes: 20,
    maxPointsPerSet: 25,
  },
  {
    id: 'lesen-3',
    labelDe: 'Lesen Teil 3',
    subtitleDe: 'Selektives Verstehen',
    labelAr: 'القراءة الجزء 3 · الفهم الانتقائي',
    defaultDurationMinutes: 20,
    maxPointsPerSet: 25,
  },
  {
    id: 'sprachbausteine-1',
    labelDe: 'Sprachbausteine Teil 1',
    subtitleDe: 'Grammatik',
    labelAr: 'القواعد والتراكيب الجزء 1',
    defaultDurationMinutes: 15,
    maxPointsPerSet: 15,
  },
  {
    id: 'sprachbausteine-2',
    labelDe: 'Sprachbausteine Teil 2',
    subtitleDe: 'Lexik',
    labelAr: 'المفردات والسياق الجزء 2',
    defaultDurationMinutes: 15,
    maxPointsPerSet: 15,
  },
  {
    id: 'hoeren',
    labelDe: 'Hören Teil 1, 2 & 3',
    subtitleDe: 'Richtig (+) / Falsch (-) mit Audio',
    labelAr: 'الاستماع الأجزاء 1 و 2 و 3 مع صوت ألماني',
    defaultDurationMinutes: 10,
    maxPointsPerSet: 25,
  },
] as const;

export function getB2TelcSpezialPartMeta(
  part: B2TelcSpezialPartId
): B2TelcSpezialPartMeta {
  return (
    B2_TELC_SPEZIAL_PARTS.find((p) => p.id === part) ?? B2_TELC_SPEZIAL_PARTS[0]
  );
}

/**
 * Strict GoGermany access gating for „B2 telc Spezial“:
 * - Set 1 is ALWAYS freely testable for guests.
 * - Set 2 and above require login + Prof. Khalid approval (or admin role).
 */
export function isB2TelcSpezialSetUnlocked(
  setNumber: number,
  hasFullAccess: boolean,
  isAdmin = false
): boolean {
  if (isAdmin || hasFullAccess) return true;
  return setNumber === 1;
}

export type B2TelcSpezialCollectionTag = 'Teil 1' | 'Teil 2' | 'Teil 3' | 'Teil 4';

export function getB2TelcSpezialCollectionTag(
  collectionLabel: string
): B2TelcSpezialCollectionTag {
  if (collectionLabel.includes('Teil 4')) return 'Teil 4';
  if (collectionLabel.includes('Teil 3')) return 'Teil 3';
  if (collectionLabel.includes('Teil 2')) return 'Teil 2';
  return 'Teil 1';
}

export interface B2TelcSpezialCollectionSummary {
  total: number;
  teil1: number;
  teil2: number;
  teil3: number;
  teil4: number;
}

export function getB2TelcSpezialCollectionSummary(
  sets: readonly B2TelcSpezialSet[]
): B2TelcSpezialCollectionSummary {
  let teil1 = 0;
  let teil2 = 0;
  let teil3 = 0;
  let teil4 = 0;

  for (const s of sets) {
    const tag = getB2TelcSpezialCollectionTag(s.collectionLabel);
    if (tag === 'Teil 4') teil4 += 1;
    else if (tag === 'Teil 3') teil3 += 1;
    else if (tag === 'Teil 2') teil2 += 1;
    else teil1 += 1;
  }

  return {
    total: sets.length,
    teil1,
    teil2,
    teil3,
    teil4,
  };
}

export interface PickRandomB2TelcSpezialOptions {
  excludeId?: string | null;
  progressMap?: B2TelcSpezialProgressMap;
  rng?: () => number;
}

/**
 * Picks a random set from the entire imported Teil 1–4 pool across all 6 parts.
 * Avoids immediate repetition when possible and favors not-yet-passed sets.
 */
export function pickRandomB2TelcSpezialSet(
  sets: readonly B2TelcSpezialSet[],
  options: PickRandomB2TelcSpezialOptions = {}
): B2TelcSpezialSet | null {
  if (sets.length === 0) return null;

  const { excludeId = null, progressMap, rng = Math.random } = options;

  const withoutExcluded =
    excludeId && sets.length > 1
      ? sets.filter((s) => s.id !== excludeId)
      : sets;

  const unpassed = progressMap
    ? withoutExcluded.filter((s) => !progressMap[s.id]?.passed)
    : withoutExcluded;

  const pool = unpassed.length > 0 ? unpassed : withoutExcluded;
  const rawIndex = Math.floor(Math.max(0, rng()) * pool.length);
  const safeIndex = rawIndex % pool.length;
  return pool[safeIndex] ?? pool[0] ?? null;
}

export function formatSpezialCountdown(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function toggleHighlightedWord(
  highlightedKeys: readonly string[],
  wordKey: string
): string[] {
  if (!wordKey.trim()) return [...highlightedKeys];
  if (highlightedKeys.includes(wordKey)) {
    return highlightedKeys.filter((k) => k !== wordKey);
  }
  return [...highlightedKeys, wordKey];
}

export interface NumberedParagraph {
  index: number; // 1-based [1], [2], [3]...
  marker: string;
  text: string;
}

export function buildNumberedParagraphs(
  paragraphs: readonly string[]
): NumberedParagraph[] {
  return paragraphs
    .map((p) => p.trim())
    .filter(Boolean)
    .map((text, idx) => ({
      index: idx + 1,
      marker: `[${idx + 1}]`,
      text,
    }));
}

function finalizeEvaluation(
  setId: string,
  part: B2TelcSpezialPartId,
  items: B2TelcSpezialEvalItem[]
): B2TelcSpezialEvalResult {
  const totalCount = items.length;
  const correctCount = items.filter((i) => i.isCorrect).length;
  const earnedPoints = Number(
    items.reduce((sum, i) => sum + i.pointsEarned, 0).toFixed(1)
  );
  const maxPoints = Number(
    items.reduce((sum, i) => sum + i.pointsMax, 0).toFixed(1)
  );
  const percentage =
    maxPoints > 0 ? Math.round((earnedPoints / maxPoints) * 100) : 0;

  return {
    setId,
    part,
    correctCount,
    totalCount,
    earnedPoints,
    maxPoints,
    percentage,
    passed: percentage >= B2_TELC_SPEZIAL_PASS_THRESHOLD_PERCENT,
    items,
  };
}

export function evaluateLesen1Set(
  set: B2TelcSpezialLesen1Set,
  answers: Record<number, B2TelcSpezialHeadingKey | undefined>
): B2TelcSpezialEvalResult {
  const pointsPerItem = set.maxPoints / Math.max(1, set.texts.length); // 5 pts each
  const items: B2TelcSpezialEvalItem[] = set.texts.map((textItem) => {
    const user = answers[textItem.id] ?? null;
    const isCorrect = user === textItem.solution;
    return {
      key: String(textItem.id),
      label: `Text ${textItem.id}`,
      userAnswer: user ? user.toUpperCase() : null,
      correctAnswer: textItem.solution.toUpperCase(),
      isCorrect,
      pointsEarned: isCorrect ? pointsPerItem : 0,
      pointsMax: pointsPerItem,
      explanationDe: textItem.explanationDe,
      explanationAr: textItem.explanationAr,
    };
  });
  return finalizeEvaluation(set.id, set.part, items);
}

export function evaluateLesen2Set(
  set: B2TelcSpezialLesen2Set,
  answers: Record<number, B2TelcSpezialMcKey | undefined>
): B2TelcSpezialEvalResult {
  const pointsPerItem = set.maxPoints / Math.max(1, set.questions.length); // 5 pts each
  const items: B2TelcSpezialEvalItem[] = set.questions.map((q) => {
    const user = answers[q.number] ?? null;
    const isCorrect = user === q.solution;
    return {
      key: String(q.number),
      label: `Aufgabe ${q.number}`,
      userAnswer: user ? user.toUpperCase() : null,
      correctAnswer: q.solution.toUpperCase(),
      isCorrect,
      pointsEarned: isCorrect ? pointsPerItem : 0,
      pointsMax: pointsPerItem,
      explanationDe: q.explanationDe,
      explanationAr: q.explanationAr,
    };
  });
  return finalizeEvaluation(set.id, set.part, items);
}

export function evaluateLesen3Set(
  set: B2TelcSpezialLesen3Set,
  answers: Record<number, B2TelcSpezialLesen3Key | undefined>
): B2TelcSpezialEvalResult {
  const pointsPerItem = set.maxPoints / Math.max(1, set.situations.length); // 2.5 pts each
  const items: B2TelcSpezialEvalItem[] = set.situations.map((sit) => {
    const user = answers[sit.number] ?? null;
    const isCorrect = user === sit.solution;
    return {
      key: String(sit.number),
      label: `Situation ${sit.number}`,
      userAnswer: user ? user.toUpperCase() : null,
      correctAnswer: sit.solution.toUpperCase(),
      isCorrect,
      pointsEarned: isCorrect ? pointsPerItem : 0,
      pointsMax: pointsPerItem,
      explanationDe: sit.explanationDe,
      explanationAr: sit.explanationAr,
    };
  });
  return finalizeEvaluation(set.id, set.part, items);
}

export function evaluateSb1Set(
  set: B2TelcSpezialSb1Set,
  answers: Record<number, B2TelcSpezialMcKey | undefined>
): B2TelcSpezialEvalResult {
  const pointsPerItem = set.maxPoints / Math.max(1, set.gaps.length); // 1.5 pts each
  const items: B2TelcSpezialEvalItem[] = set.gaps.map((gap) => {
    const user = answers[gap.gapNumber] ?? null;
    const isCorrect = user === gap.solution;
    return {
      key: String(gap.gapNumber),
      label: `Lücke ${gap.gapNumber}`,
      userAnswer: user ? `${user}) ${gap.options[user]}` : null,
      correctAnswer: `${gap.solution}) ${gap.options[gap.solution]}`,
      isCorrect,
      pointsEarned: isCorrect ? pointsPerItem : 0,
      pointsMax: pointsPerItem,
      explanationDe: gap.explanationDe,
      explanationAr: gap.explanationAr,
    };
  });
  return finalizeEvaluation(set.id, set.part, items);
}

export function evaluateSb2Set(
  set: B2TelcSpezialSb2Set,
  answers: Record<number, B2TelcSpezialSb2WordKey | undefined>
): B2TelcSpezialEvalResult {
  const pointsPerItem = set.maxPoints / Math.max(1, set.gaps.length); // 1.5 pts each
  const items: B2TelcSpezialEvalItem[] = set.gaps.map((gap) => {
    const user = answers[gap.gapNumber] ?? null;
    const isCorrect = user === gap.solution;
    return {
      key: String(gap.gapNumber),
      label: `Lücke ${gap.gapNumber}`,
      userAnswer: user ? `${user}) ${set.wordBank[user]}` : null,
      correctAnswer: `${gap.solution}) ${set.wordBank[gap.solution]}`,
      isCorrect,
      pointsEarned: isCorrect ? pointsPerItem : 0,
      pointsMax: pointsPerItem,
      explanationDe: gap.explanationDe,
      explanationAr: gap.explanationAr,
    };
  });
  return finalizeEvaluation(set.id, set.part, items);
}

export function evaluateHoerenSet(
  set: B2TelcSpezialHoerenSet,
  answers: Record<number, boolean | undefined>
): B2TelcSpezialEvalResult {
  const pointsPerItem = set.maxPoints / Math.max(1, set.items.length);
  const items: B2TelcSpezialEvalItem[] = set.items.map((item) => {
    const user = answers[item.number];
    const isCorrect = user === item.solution;
    const formatBool = (val: boolean) => (val ? 'Richtig (+)' : 'Falsch (-)');
    return {
      key: String(item.number),
      label: `Aussage ${item.number}`,
      userAnswer: typeof user === 'boolean' ? formatBool(user) : null,
      correctAnswer: formatBool(item.solution),
      isCorrect,
      pointsEarned: isCorrect ? pointsPerItem : 0,
      pointsMax: pointsPerItem,
      explanationDe: item.explanationDe,
      explanationAr: item.explanationAr,
    };
  });
  return finalizeEvaluation(set.id, set.part, items);
}

export function evaluateB2TelcSpezialSet(
  set: B2TelcSpezialSet,
  answers: Record<number, string | boolean | undefined>
): B2TelcSpezialEvalResult {
  switch (set.part) {
    case 'lesen-1':
      return evaluateLesen1Set(
        set,
        answers as Record<number, B2TelcSpezialHeadingKey | undefined>
      );
    case 'lesen-2':
      return evaluateLesen2Set(
        set,
        answers as Record<number, B2TelcSpezialMcKey | undefined>
      );
    case 'lesen-3':
      return evaluateLesen3Set(
        set,
        answers as Record<number, B2TelcSpezialLesen3Key | undefined>
      );
    case 'sprachbausteine-1':
      return evaluateSb1Set(
        set,
        answers as Record<number, B2TelcSpezialMcKey | undefined>
      );
    case 'sprachbausteine-2':
      return evaluateSb2Set(
        set,
        answers as Record<number, B2TelcSpezialSb2WordKey | undefined>
      );
    case 'hoeren':
      return evaluateHoerenSet(
        set,
        answers as Record<number, boolean | undefined>
      );
  }
}

export function formatPointsGerman(points: number): string {
  return Number.isInteger(points)
    ? String(points)
    : points.toFixed(1).replace('.', ',');
}

export function loadB2TelcSpezialProgress(): B2TelcSpezialProgressMap {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(PROGRESS_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

export function saveB2TelcSpezialProgress(
  result: B2TelcSpezialEvalResult
): B2TelcSpezialProgressMap {
  const current = loadB2TelcSpezialProgress();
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
      window.localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage quota errors
    }
  }
  return next;
}
