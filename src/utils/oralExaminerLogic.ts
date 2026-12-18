import type {
  OralExamCorrectionItem,
  OralExamCriterionScore,
  OralExamEvaluation,
  OralExamFluencyStats,
  OralExamLevel,
  OralExamMessage,
  OralExamPartId,
  OralExamQuotaStatus,
  OralExamRunMode,
} from '../types/oralExaminer';
import { ORAL_EXAM_PARTS } from '../data/oralExaminerScenarios';

export const MAX_DAILY_ORAL_EXAM_ROUNDS = 5;

export const ORAL_EXAM_LIMIT_MESSAGE_DE =
  'Tageslimit erreicht (5 von 5 kostenlosen Prüfungsrunden heute genutzt). Morgen ab 00:00 Uhr stehen Ihnen wieder 5 neue Runden kostenlos zur Verfügung.';

export const ORAL_EXAM_LIMIT_MESSAGE_AR =
  'لقد وصلت إلى الحد اليومي المجاني (5 من 5 جولات اختبار اليوم). غداً ابتداءً من الساعة 00:00 ستتوفر لك 5 جولات جديدة مجاناً.';

const QUOTA_STORAGE_PREFIX = 'gogermany_oral_examiner_quota_v1';

const GERMAN_DISCOURSE_CONNECTORS = [
  'weil',
  'obwohl',
  'deshalb',
  'trotzdem',
  'außerdem',
  'allerdings',
  'jedoch',
  'einerseits',
  'andererseits',
  'meiner meinung nach',
  'ich bin der ansicht',
  'ich finde',
  'zum beispiel',
  'darüber hinaus',
  'zusammenfassend',
  'während',
  'sobald',
  'falls',
  'damit',
  'sowohl',
  'entweder',
  'weder',
  'im gegensatz dazu',
  'daraus folgt',
];

export interface MinimalStorageLike {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
}

/**
 * Formats a local date as YYYY-MM-DD for consistent per-day quota resets.
 */
export function getDailyQuotaDateKey(date: Date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function normalizeQuotaUserKey(userIdOrEmail?: string | null): string {
  const cleaned = (userIdOrEmail || '')
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9@._-]/g, '_')
    .slice(0, 80);
  return cleaned || 'guest-local';
}

export function getDailyQuotaStorageKey(
  userIdOrEmail?: string | null,
  date: Date = new Date()
): string {
  return `${QUOTA_STORAGE_PREFIX}:${normalizeQuotaUserKey(userIdOrEmail)}:${getDailyQuotaDateKey(date)}`;
}

function resolveDefaultStorage(): MinimalStorageLike | null {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      return window.localStorage;
    }
  } catch {
    return null;
  }
  return null;
}

export function getOralExamQuotaStatus(
  userIdOrEmail?: string | null,
  date: Date = new Date(),
  storage: MinimalStorageLike | null = resolveDefaultStorage()
): OralExamQuotaStatus {
  const userKey = normalizeQuotaUserKey(userIdOrEmail);
  const dateKey = getDailyQuotaDateKey(date);
  const storageKey = getDailyQuotaStorageKey(userKey, date);

  let usedToday = 0;
  if (storage) {
    try {
      const raw = storage.getItem(storageKey);
      const parsed = raw ? Number.parseInt(raw, 10) : 0;
      if (Number.isFinite(parsed) && parsed > 0) {
        usedToday = Math.min(MAX_DAILY_ORAL_EXAM_ROUNDS, parsed);
      }
    } catch {
      usedToday = 0;
    }
  }

  const remainingToday = Math.max(0, MAX_DAILY_ORAL_EXAM_ROUNDS - usedToday);

  return {
    userKey,
    dateKey,
    usedToday,
    maxPerDay: MAX_DAILY_ORAL_EXAM_ROUNDS,
    remainingToday,
    limitReached: usedToday >= MAX_DAILY_ORAL_EXAM_ROUNDS,
    limitMessageDe: ORAL_EXAM_LIMIT_MESSAGE_DE,
    limitMessageAr: ORAL_EXAM_LIMIT_MESSAGE_AR,
  };
}

export function consumeOralExamRound(
  userIdOrEmail?: string | null,
  date: Date = new Date(),
  storage: MinimalStorageLike | null = resolveDefaultStorage()
): { allowed: boolean; status: OralExamQuotaStatus } {
  const current = getOralExamQuotaStatus(userIdOrEmail, date, storage);
  if (current.limitReached) {
    return { allowed: false, status: current };
  }

  const nextUsed = Math.min(MAX_DAILY_ORAL_EXAM_ROUNDS, current.usedToday + 1);
  if (storage) {
    try {
      const storageKey = getDailyQuotaStorageKey(current.userKey, date);
      storage.setItem(storageKey, String(nextUsed));
    } catch {
      // Ignore storage write quota errors
    }
  }

  const remainingToday = Math.max(0, MAX_DAILY_ORAL_EXAM_ROUNDS - nextUsed);
  return {
    allowed: true,
    status: {
      ...current,
      usedToday: nextUsed,
      remainingToday,
      limitReached: nextUsed >= MAX_DAILY_ORAL_EXAM_ROUNDS,
    },
  };
}

export function getExamPartSequence(
  mode: OralExamRunMode,
  selectedPart: OralExamPartId
): OralExamPartId[] {
  if (mode === 'full') {
    return [1, 2, 3];
  }
  return [selectedPart];
}

export function getNextExamPart(
  sequence: OralExamPartId[],
  currentPart: OralExamPartId
): OralExamPartId | null {
  const idx = sequence.indexOf(currentPart);
  if (idx < 0 || idx + 1 >= sequence.length) {
    return null;
  }
  return sequence[idx + 1];
}

export function shouldSuggestPartTransition(
  level: OralExamLevel,
  part: OralExamPartId,
  candidateTurnsInPart: number
): boolean {
  if (level === 'B1') {
    if (part === 1) return candidateTurnsInPart >= 3;
    return candidateTurnsInPart >= 4;
  }
  // telc B2
  if (part === 1) return candidateTurnsInPart >= 3;
  return candidateTurnsInPart >= 4;
}

export function formatCountdownSeconds(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function computeMaxScoreForSelection(
  level: OralExamLevel,
  partsCovered: OralExamPartId[]
): number {
  const unique = Array.from(new Set(partsCovered));
  if (unique.length === 0) return 25;
  return unique.reduce((sum, part) => sum + ORAL_EXAM_PARTS[level][part].maxPoints, 0);
}

/**
 * Analyzes candidate speech/text transcript to provide an honest, grounded
 * hint for "Aussprache & Flüssigkeit" (never fabricated!).
 */
export function analyzeTranscriptFluency(
  messages: Array<Pick<OralExamMessage, 'role' | 'text' | 'inputSource'>>
): OralExamFluencyStats {
  const candidateMsgs = messages.filter(
    (m) => m.role === 'candidate' && m.text.trim().length > 0
  );
  const candidateTurns = candidateMsgs.length;
  const voiceTurns = candidateMsgs.filter((m) => m.inputSource === 'voice').length;

  const allWords = candidateMsgs
    .flatMap((m) =>
      m.text
        .trim()
        .split(/\s+/)
        .filter((w) => w.replace(/[^a-zA-ZäöüÄÖÜß0-9]/g, '').length > 0)
    );
  const totalWords = allWords.length;
  const avgWordsPerTurn =
    candidateTurns > 0 ? Math.round((totalWords / candidateTurns) * 10) / 10 : 0;

  const joinedLower = candidateMsgs
    .map((m) => m.text.toLowerCase())
    .join(' ');
  const connectorsUsed = GERMAN_DISCOURSE_CONNECTORS.filter((conn) =>
    joinedLower.includes(conn)
  );

  let fluencyHintDe: string;
  if (candidateTurns === 0) {
    fluencyHintDe =
      'Es liegen noch keine Antworten vor. Sprechen Sie mindestens 2–3 zusammenhängende Sätze pro Frage.';
  } else if (avgWordsPerTurn < 12) {
    fluencyHintDe = `Sehr kurze Antworten (Ø ${avgWordsPerTurn} Wörter pro Beitrag, ${voiceTurns} per Mikrofon). Versuchen Sie, Antworten mit Begründungen („weil…“, „deshalb…“) flüssiger auszubauen.`;
  } else if (avgWordsPerTurn < 26) {
    fluencyHintDe = `Solider Gesprächsfluss (Ø ${avgWordsPerTurn} Wörter pro Beitrag, ${connectorsUsed.length} Redemittel/Konnektoren erkannt). Für noch mehr Flüssigkeit lohnt es sich, Beispiele und Nebensätze direkt anzuschließen.`;
  } else {
    fluencyHintDe = `Sehr flüssige, ausführliche Beiträge (Ø ${avgWordsPerTurn} Wörter pro Beitrag, ${connectorsUsed.length} Redemittel/Konnektoren erkannt). Achten Sie bei längeren Sätzen auf deutliche Pausensetzung und klare Verb-Endstellung.`;
  }

  return {
    candidateTurns,
    totalWords,
    avgWordsPerTurn,
    voiceTurns,
    connectorsUsed,
    fluencyHintDe,
  };
}

export function mapScoreRatioToTelcRating(
  ratio: number
): OralExamCriterionScore['ratingLabel'] {
  if (ratio >= 0.85) return 'A (Sehr gut)';
  if (ratio >= 0.65) return 'B (Gut)';
  if (ratio >= 0.45) return 'C (Ausreichend)';
  return 'D (Üben)';
}

function clamp(val: number, min: number, max: number): number {
  if (!Number.isFinite(val)) return min;
  return Math.max(min, Math.min(max, Math.round(val)));
}

function cleanStr(val: unknown, maxLen: number, fallback = ''): string {
  if (typeof val !== 'string') return fallback;
  const s = val.replace(/\s+/g, ' ').trim().slice(0, maxLen);
  return s || fallback;
}

/**
 * Normalizes Gemini's structured telc evaluation response so the UI always receives
 * exact telc criteria, bounded orientational points, concrete corrections, and German + Arabic coaching.
 */
export function normalizeOralExamEvaluation(
  raw: Record<string, unknown> | null | undefined,
  level: OralExamLevel,
  mode: OralExamRunMode,
  partsCovered: OralExamPartId[],
  fluencyStats: OralExamFluencyStats
): OralExamEvaluation {
  const safeParts: OralExamPartId[] =
    partsCovered.length > 0 ? Array.from(new Set(partsCovered)).sort() : [1];
  const maxScore = computeMaxScoreForSelection(level, safeParts);

  const rawCriteria =
    raw && typeof raw.criteria === 'object' && raw.criteria !== null
      ? (raw.criteria as Record<string, unknown>)
      : {};

  // Split total maxScore cleanly across the 4 requested telc criteria
  const critWeights: Array<{
    id: OralExamCriterionScore['id'];
    labelDe: string;
    subtitleDe: string;
    share: number;
    defaultComment: string;
  }> = [
    {
      id: 'ausdrucksfaehigkeit',
      labelDe: 'Ausdrucksfähigkeit',
      subtitleDe: 'Wortschatz & Redemittel',
      share: 0.28,
      defaultComment:
        'Passender Grundwortschatz; nutzen Sie noch gezielter typische telc-Redemittel.',
    },
    {
      id: 'aufgabenbewaeltigung',
      labelDe: 'Aufgabenbewältigung',
      subtitleDe: 'Alle Punkte abgedeckt · Interaktion & Reaktion',
      share: 0.28,
      defaultComment:
        'Die Kernpunkte wurden angesprochen; gehen Sie noch aktiver auf Rückfragen und Einwände ein.',
    },
    {
      id: 'formaleRichtigkeit',
      labelDe: 'Formale Richtigkeit',
      subtitleDe: 'Grammatik, Kasus & Satzbau',
      share: 0.28,
      defaultComment:
        'Verständlicher Satzbau; achten Sie besonders auf Verbposition im Nebensatz und Artikel/Kasus.',
    },
    {
      id: 'ausspracheFluessigkeit',
      labelDe: 'Aussprache & Flüssigkeit',
      subtitleDe: 'Einschätzung auf Basis Ihres Sprachtexts',
      share: 0.16,
      defaultComment: fluencyStats.fluencyHintDe,
    },
  ];

  // Compute integer maxScores summing exactly to maxScore
  const allocatedMaxes = critWeights.map((w) => Math.max(2, Math.round(maxScore * w.share)));
  const sumAllocated = allocatedMaxes.reduce((a, b) => a + b, 0);
  allocatedMaxes[0] += maxScore - sumAllocated;

  const criteria: OralExamCriterionScore[] = critWeights.map((spec, idx) => {
    const critMax = allocatedMaxes[idx];
    const rawEntry =
      typeof rawCriteria[spec.id] === 'object' && rawCriteria[spec.id] !== null
        ? (rawCriteria[spec.id] as Record<string, unknown>)
        : {};

    // Support either percentage (0-100) or raw score from model
    const rawPercent =
      typeof rawEntry.percent === 'number' && Number.isFinite(rawEntry.percent)
        ? clamp(rawEntry.percent, 0, 100)
        : typeof rawEntry.score === 'number' && Number.isFinite(rawEntry.score)
          ? clamp((rawEntry.score / Math.max(1, Number(rawEntry.maxScore) || critMax)) * 100, 0, 100)
          : fluencyStats.candidateTurns > 0
            ? 68
            : 0;

    const score = clamp((rawPercent / 100) * critMax, 0, critMax);
    const ratio = critMax > 0 ? score / critMax : 0;

    return {
      id: spec.id,
      labelDe: spec.labelDe,
      subtitleDe: spec.subtitleDe,
      score,
      maxScore: critMax,
      ratingLabel: mapScoreRatioToTelcRating(ratio),
      commentDe: cleanStr(rawEntry.commentDe, 320, spec.defaultComment),
    };
  });

  const overallScore = criteria.reduce((sum, c) => sum + c.score, 0);
  const percentage = maxScore > 0 ? Math.round((overallScore / maxScore) * 100) : 0;
  const passedEstimate = percentage >= 60;

  const rawCorrections = Array.isArray(raw?.corrections) ? raw.corrections : [];
  const corrections: OralExamCorrectionItem[] = rawCorrections
    .filter((item): item is Record<string, unknown> => Boolean(item && typeof item === 'object'))
    .map((item) => ({
      original: cleanStr(item.original, 220),
      improved: cleanStr(item.improved, 240),
      explanationDe: cleanStr(item.explanationDe, 240),
    }))
    .filter((item) => item.original && item.improved)
    .slice(0, 6);

  const toList = (val: unknown, fallback: string[]): string[] => {
    if (!Array.isArray(val)) return fallback;
    const cleaned = val
      .map((entry) => cleanStr(entry, 200))
      .filter(Boolean)
      .slice(0, 4);
    return cleaned.length > 0 ? cleaned : fallback;
  };

  const strengthsDe = toList(raw?.strengthsDe, [
    'Freundlicher, verständlicher Gesprächston in der Prüfungssituation.',
  ]);
  const nextStepsDe = toList(raw?.nextStepsDe, [
    `Üben Sie gezielt typische ${level}-Redemittel zum Begründen, Abwägen und Vorschlagen.`,
  ]);

  const cefrEstimate = cleanStr(
    raw?.cefrEstimate,
    24,
    passedEstimate ? `${level} (sicher)` : `${level} (noch festigen)`
  );

  const summaryDe = cleanStr(
    raw?.summaryDe,
    500,
    passedEstimate
      ? `Gute Leistung auf Niveau telc ${level}! Sie konnten das Gespräch aktiv mitgestalten und Ihre Gedanken nachvollziehbar ausdrücken.`
      : `Guter Ansatz für telc ${level}. Mit längeren Begründungen, klaren Konnektoren und sicherer Grammatik erreichen Sie schnell die sichere Bestehensgrenze (60 %).`
  );

  const summaryAr = cleanStr(
    raw?.summaryAr,
    600,
    passedEstimate
      ? `أداء جيد جداً في مستوى telc ${level}! لقد نجحت في التفاعل مع الممتحن والتعبير عن أفكارك بوضوح. استمر في استخدام أدوات الربط (weil, obwohl, deshalb) لرفع درجتك أكثر.`
      : `بداية موفقة في اختبار telc ${level}. لتجاوز عتبة النجاح (60%) بثقة، ننصحك بتوسيع إجاباتك بجمل كاملة، استخدام أدوات الربط الألمانية، ومراجعة التصحيحات النحوية أعلاه.`
  );

  return {
    level,
    mode,
    partsCovered: safeParts,
    overallScore,
    maxScore,
    percentage,
    passedEstimate,
    cefrEstimate,
    criteria,
    corrections,
    strengthsDe,
    nextStepsDe,
    summaryDe,
    summaryAr,
    fluencyStats,
    evaluatedAt: new Date().toISOString(),
  };
}
