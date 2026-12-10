import type {
  B2TelcSpezial2HoerenEvalItem,
  B2TelcSpezial2HoerenEvalResult,
  B2TelcSpezial2HoerenItemNumber,
  B2TelcSpezial2HoerenPart,
  B2TelcSpezial2HoerenProgressMap,
  B2TelcSpezial2HoerenTopic,
} from '../types/b2TelcSpezial2Hoeren';
import type {
  ExamEvidenceAnchor,
  ResolvedExamExplanation,
} from './examEvidenceEngine';

export const SPEZIAL2_HOEREN_PROGRESS_STORAGE_KEY =
  'gogermany_b2_telc_spezial2_hoeren_progress_v1';

/** Topics 01–29 in Teil 1 are mapped to Prof. Khalid's 29 Original-MP3 files (01.mp3 bis 29.mp3). */
export const SPEZIAL2_HOEREN_ORIGINAL_MP3_LIMIT = 29;

export const SPEZIAL2_HOEREN_POINTS_PER_ITEM = 5;
export const SPEZIAL2_HOEREN_TEIL2_POINTS_PER_ITEM = 2.5;
export const SPEZIAL2_HOEREN_MAX_POINTS = 25;

export const SPEZIAL2_HOEREN_INSTRUCTION_DE =
  'Sie hören eine Nachrichtensendung mit fünf kurzen Meldungen. Entscheiden Sie beim Hören, ob die Aussagen 41–45 richtig (+) oder falsch (−) sind.';
export const SPEZIAL2_HOEREN_INSTRUCTION_AR =
  'ستستمع إلى نشرة أخبار قصيرة تضم خمس فقرات. قرر أثناء الاستماع هل العبارات 41–45 صحيحة (+) أم خاطئة (−).';

export const SPEZIAL2_HOEREN_TEIL2_INSTRUCTION_DE =
  'Sie hören ein Rundfunk-Interview. Entscheiden Sie beim Hören, ob die Aussagen 46–55 richtig (+) oder falsch (−) sind.';
export const SPEZIAL2_HOEREN_TEIL2_INSTRUCTION_AR =
  'ستستمع إلى مقابلة إذاعية. قرر أثناء الاستماع هل العبارات 46–55 صحيحة (+) أم خاطئة (−).';

export const SPEZIAL2_HOEREN_TEIL3_INSTRUCTION_DE =
  'Sie hören fünf kurze Durchsagen, Ansagen oder Nachrichten auf dem Anrufbeantworter. Entscheiden Sie beim Hören, ob die Aussagen 56–60 richtig (+) oder falsch (−) sind.';
export const SPEZIAL2_HOEREN_TEIL3_INSTRUCTION_AR =
  'ستستمع إلى خمس إعلانات أو رسائل قصيرة على جهاز الرد الآلي. قرر أثناء الاستماع هل العبارات 56–60 صحيحة (+) أم خاطئة (−).';

export function getHoerenPointsPerItem(part: B2TelcSpezial2HoerenPart): number {
  return part === 2
    ? SPEZIAL2_HOEREN_TEIL2_POINTS_PER_ITEM
    : SPEZIAL2_HOEREN_POINTS_PER_ITEM;
}

export function formatHoerenPoints(points: number): string {
  if (!Number.isFinite(points)) return '0';
  return Number.isInteger(points)
    ? String(points)
    : points.toFixed(1).replace('.', ',');
}

/**
 * Returns the Original-MP3 URL for Teil 1 topics 01–29 (`/audio/01.mp3` .. `/audio/29.mp3`),
 * or `null` for topics 30–62 (which use automatic German `de-DE` TTS).
 */
export function getOriginalHoerenMp3Path(topicNumber: number): string | null {
  if (
    !Number.isInteger(topicNumber) ||
    topicNumber < 1 ||
    topicNumber > SPEZIAL2_HOEREN_ORIGINAL_MP3_LIMIT
  ) {
    return null;
  }
  return `/audio/${String(topicNumber).padStart(2, '0')}.mp3`;
}

/**
 * Returns the optional static MP3 probe URL for Teil 2 topics (`/audio/teil2/01.mp3` ..)
 * without ever colliding with Teil 1's `/audio/01.mp3` .. `/audio/29.mp3`.
 */
export function getOptionalHoerenTeil2Mp3Path(topicNumber: number): string | null {
  if (!Number.isInteger(topicNumber) || topicNumber < 1) {
    return null;
  }
  return `/audio/teil2/${String(topicNumber).padStart(2, '0')}.mp3`;
}

/**
 * Returns the optional static MP3 probe URL for Teil 3 topics (`/audio/teil3/01.mp3` ..)
 * without ever colliding with Teil 1 (`/audio/01..29.mp3`) or Teil 2 (`/audio/teil2/..`).
 */
export function getOptionalHoerenTeil3Mp3Path(topicNumber: number): string | null {
  if (!Number.isInteger(topicNumber) || topicNumber < 1) {
    return null;
  }
  return `/audio/teil3/${String(topicNumber).padStart(2, '0')}.mp3`;
}

/**
 * Strict GoGermany access gating for „B2 telc Spezial 2 -> Hören“:
 * - Topic 01 (`01 Die Deutsche Lufthansa` in Teil 1, `01 Matthias` in Teil 2, `01 Telefon` in Teil 3) is ALWAYS freely testable for guests.
 * - Topic 02 and above require login + Prof. Khalid approval (or admin role).
 */
export function isB2TelcSpezial2HoerenUnlocked(
  topicNumber: number,
  hasFullAccess: boolean,
  isAdmin = false
): boolean {
  if (isAdmin || hasFullAccess) return true;
  return topicNumber === 1;
}

export function evaluateB2TelcSpezial2HoerenTopic(
  topic: B2TelcSpezial2HoerenTopic,
  answers: Partial<Record<B2TelcSpezial2HoerenItemNumber, boolean>>
): B2TelcSpezial2HoerenEvalResult {
  const pointsPerItem = getHoerenPointsPerItem(topic.part);
  const items: B2TelcSpezial2HoerenEvalItem[] = topic.items.map((item) => {
    const raw = answers[item.number];
    const userAnswer = typeof raw === 'boolean' ? raw : null;
    const isCorrect = userAnswer === item.solution;
    return {
      number: item.number,
      userAnswer,
      correctAnswer: item.solution,
      isCorrect,
      pointsEarned: isCorrect ? pointsPerItem : 0,
      pointsMax: pointsPerItem,
      evidenceQuote: item.evidenceQuote,
      explanationDe: item.explanationDe,
      explanationAr: item.explanationAr,
    };
  });

  const correctCount = items.filter((i) => i.isCorrect).length;
  const totalCount = items.length;
  const earnedPoints = items.reduce((sum, i) => sum + i.pointsEarned, 0);
  const maxPoints = items.reduce((sum, i) => sum + i.pointsMax, 0);
  const percentage = maxPoints > 0 ? Math.round((earnedPoints / maxPoints) * 100) : 0;

  return {
    topicId: topic.id,
    topicNumber: topic.topicNumber,
    correctCount,
    totalCount,
    earnedPoints,
    maxPoints,
    percentage,
    passed: percentage >= 60,
    items,
  };
}

/**
 * Builds highlight anchors (`[41]`..`[45]` or `[46]`..`[55]`) and bilingual DE/AR feedback entries
 * for post-submission rendering in the unified GoGermany evidence components.
 */
export function buildB2TelcSpezial2HoerenEvidence(
  topic: B2TelcSpezial2HoerenTopic,
  evalResult: B2TelcSpezial2HoerenEvalResult | null
): {
  anchorsByMessage: Map<B2TelcSpezial2HoerenItemNumber, ExamEvidenceAnchor[]>;
  feedbackByNumber: Map<B2TelcSpezial2HoerenItemNumber, ResolvedExamExplanation>;
} {
  const anchorsByMessage = new Map<
    B2TelcSpezial2HoerenItemNumber,
    ExamEvidenceAnchor[]
  >();
  const feedbackByNumber = new Map<
    B2TelcSpezial2HoerenItemNumber,
    ResolvedExamExplanation
  >();

  if (!evalResult) {
    return { anchorsByMessage, feedbackByNumber };
  }

  for (const ev of evalResult.items) {
    const anchorId = `sp2-hv${topic.part}-${topic.code}-${ev.number}`;
    const badgeLabel = `Aufgabe ${ev.number}`;
    const anchor: ExamEvidenceAnchor = {
      taskNumber: ev.number,
      badgeLabel,
      quote: ev.evidenceQuote,
      anchorId,
      isCorrect: ev.isCorrect,
    };
    anchorsByMessage.set(ev.number, [anchor]);

    const correctLabel = ev.correctAnswer ? 'Richtig (+)' : 'Falsch (−)';

    feedbackByNumber.set(ev.number, {
      taskNumber: ev.number,
      badgeLabel,
      anchorId,
      evidenceQuote: ev.evidenceQuote,
      correctAnswerLabel: correctLabel,
      explanationDe: ev.explanationDe,
      explanationAr: ev.explanationAr,
    });
  }

  return { anchorsByMessage, feedbackByNumber };
}

export function pickRandomB2TelcSpezial2HoerenTopic(
  topics: readonly B2TelcSpezial2HoerenTopic[],
  options: {
    excludeId?: string | null;
    rng?: () => number;
  } = {}
): B2TelcSpezial2HoerenTopic | null {
  if (topics.length === 0) return null;
  const { excludeId = null, rng = Math.random } = options;
  const pool =
    excludeId && topics.length > 1
      ? topics.filter((t) => t.id !== excludeId)
      : topics;
  const idx = Math.floor(Math.max(0, rng()) * pool.length) % pool.length;
  return pool[idx] ?? pool[0] ?? null;
}

export function getB2TelcSpezial2HoerenPassedCount(
  topics: readonly B2TelcSpezial2HoerenTopic[],
  progressMap: B2TelcSpezial2HoerenProgressMap
): number {
  return topics.reduce(
    (sum, t) => sum + (progressMap[t.id]?.passed ? 1 : 0),
    0
  );
}

export function loadB2TelcSpezial2HoerenProgress(): B2TelcSpezial2HoerenProgressMap {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(SPEZIAL2_HOEREN_PROGRESS_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

export function saveB2TelcSpezial2HoerenProgress(
  result: B2TelcSpezial2HoerenEvalResult
): B2TelcSpezial2HoerenProgressMap {
  const current = loadB2TelcSpezial2HoerenProgress();
  const prev = current[result.topicId];
  const next: B2TelcSpezial2HoerenProgressMap = {
    ...current,
    [result.topicId]: {
      topicId: result.topicId,
      bestPercentage: Math.max(prev?.bestPercentage ?? 0, result.percentage),
      earnedPoints: result.earnedPoints,
      maxPoints: result.maxPoints,
      passed: Boolean(prev?.passed || result.passed),
      completedAt: new Date().toISOString(),
    },
  };
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(
        SPEZIAL2_HOEREN_PROGRESS_STORAGE_KEY,
        JSON.stringify(next)
      );
    } catch {
      // Ignore storage quota errors
    }
  }
  return next;
}

/**
 * Lightweight browser check for whether a static Original MP3 file is hosted
 * at `mp3Path` (returns true only when status is OK and Content-Type is audio/*,
 * preventing Vite/Apache SPA HTML fallbacks from breaking the audio player).
 */
export async function probeOriginalMp3Availability(
  mp3Path: string,
  signal?: AbortSignal
): Promise<boolean> {
  if (!mp3Path || typeof fetch !== 'function') return false;
  try {
    const res = await fetch(mp3Path, { method: 'HEAD', signal });
    if (!res.ok) return false;
    const contentType = (res.headers.get('content-type') || '').toLowerCase();
    return (
      contentType.startsWith('audio/') ||
      contentType === 'application/octet-stream'
    );
  } catch {
    return false;
  }
}
