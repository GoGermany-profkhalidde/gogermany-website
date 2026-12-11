import type {
  B1SpezialFullEval,
  B1SpezialHeadingKey,
  B1SpezialNoticeKey,
  B1SpezialProgressMap,
  B1SpezialSectionEval,
  B1SpezialTabId,
  B1SpezialUserAnswers,
  B1SpezialWordBankKey,
  B1TelcSpezialSet,
} from '../types/b1TelcSpezial';

export const B1_SPEZIAL_HEADING_KEYS: readonly B1SpezialHeadingKey[] = [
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

export const B1_SPEZIAL_NOTICE_KEYS: readonly B1SpezialNoticeKey[] = [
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
];

export const B1_SPEZIAL_WORDBANK_KEYS: readonly B1SpezialWordBankKey[] = [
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
];

export const B1_SPEZIAL_STORAGE_KEY = 'gogermany_b1_telc_spezial_progress_v1';

export interface B1SpezialTabMeta {
  id: B1SpezialTabId;
  shortLabelDe: string;
  labelDe: string;
  rangeLabel: string;
  maxPoints: number;
}

/**
 * Official telc Deutsch B1 (Zertifikat Deutsch) point weighting:
 * - Lesen T1 (5×5 = 25), Lesen T2 (5×5 = 25), Lesen T3 (10×2.5 = 25) => 75 Pkt.
 * - Sprachbausteine T1 (10×1.5 = 15), T2 (10×1.5 = 15) => 30 Pkt.
 * - Hören T1 (5×5 = 25), T2 (10×2.5 = 25), T3 (5×5 = 25) => 75 Pkt.
 * Objective auto-scored total = 180 Pkt. (+ 45 Schreiben + 75 Sprechen = 300 Pkt.)
 */
export const B1_SPEZIAL_TABS: readonly B1SpezialTabMeta[] = [
  {
    id: 'lesen-1',
    shortLabelDe: 'Lesen T1',
    labelDe: 'Leseverstehen · Teil 1',
    rangeLabel: '1–5',
    maxPoints: 25,
  },
  {
    id: 'lesen-2',
    shortLabelDe: 'Lesen T2',
    labelDe: 'Leseverstehen · Teil 2',
    rangeLabel: '6–10',
    maxPoints: 25,
  },
  {
    id: 'lesen-3',
    shortLabelDe: 'Lesen T3',
    labelDe: 'Leseverstehen · Teil 3',
    rangeLabel: '11–20',
    maxPoints: 25,
  },
  {
    id: 'sb-1',
    shortLabelDe: 'SB T1',
    labelDe: 'Sprachbausteine · Teil 1',
    rangeLabel: '21–30',
    maxPoints: 15,
  },
  {
    id: 'sb-2',
    shortLabelDe: 'SB T2',
    labelDe: 'Sprachbausteine · Teil 2',
    rangeLabel: '31–40',
    maxPoints: 15,
  },
  {
    id: 'hoeren',
    shortLabelDe: 'Hören T1–3',
    labelDe: 'Hörverstehen · Teil 1–3',
    rangeLabel: '41–60',
    maxPoints: 75,
  },
  {
    id: 'schreiben',
    shortLabelDe: 'Schreiben',
    labelDe: 'Schriftlicher Ausdruck',
    rangeLabel: 'Brief',
    maxPoints: 45,
  },
  {
    id: 'sprechen',
    shortLabelDe: 'Sprechen T1–3',
    labelDe: 'Mündliche Prüfung · Teil 1–3',
    rangeLabel: 'T1–T3',
    maxPoints: 75,
  },
];

export function createEmptyB1SpezialAnswers(): B1SpezialUserAnswers {
  return {
    lesen1: {},
    lesen2: {},
    lesen3: {},
    sb1: {},
    sb2: {},
    hoeren: {},
  };
}

/**
 * Set 01 is freely testable for guests; Set 02+ requires approved login or admin.
 */
export function isB1TelcSpezialSetUnlocked(
  setNumber: number,
  hasFullAccess: boolean,
  isAdmin = false
): boolean {
  if (setNumber === 1) return true;
  return Boolean(hasFullAccess || isAdmin);
}

/**
 * Deterministic random picker across all available B1 telc Spezial sets,
 * avoiding repeating the currently active set when > 1 set exists.
 */
export function pickRandomB1TelcSpezialSet(
  sets: readonly B1TelcSpezialSet[],
  excludeId: string | null = null,
  rng: () => number = Math.random
): B1TelcSpezialSet | null {
  if (sets.length === 0) return null;
  const pool =
    sets.length > 1 && excludeId
      ? sets.filter((s) => s.id !== excludeId)
      : [...sets];
  const safePool = pool.length > 0 ? pool : sets;
  const idx = Math.min(
    safePool.length - 1,
    Math.max(0, Math.floor(rng() * safePool.length))
  );
  return safePool[idx] ?? null;
}

function roundHalf(value: number): number {
  return Math.round(value * 10) / 10;
}

export function evaluateB1TelcSpezialSection(
  examSet: B1TelcSpezialSet,
  tabId: Exclude<B1SpezialTabId, 'schreiben' | 'sprechen'>,
  answers: B1SpezialUserAnswers
): B1SpezialSectionEval {
  if (tabId === 'lesen-1') {
    const total = examSet.lesen1.texts.length;
    const correct = examSet.lesen1.texts.filter(
      (t) => answers.lesen1[t.number] === t.solution
    ).length;
    const points = roundHalf(correct * 5);
    const maxPoints = total * 5;
    const percent = maxPoints > 0 ? Math.round((points / maxPoints) * 100) : 0;
    return {
      tabId,
      correctCount: correct,
      totalCount: total,
      pointsEarned: points,
      maxPoints,
      percent,
      passed: percent >= 60,
    };
  }

  if (tabId === 'lesen-2') {
    const total = examSet.lesen2.questions.length;
    const correct = examSet.lesen2.questions.filter(
      (q) => answers.lesen2[q.number] === q.solution
    ).length;
    const points = roundHalf(correct * 5);
    const maxPoints = total * 5;
    const percent = maxPoints > 0 ? Math.round((points / maxPoints) * 100) : 0;
    return {
      tabId,
      correctCount: correct,
      totalCount: total,
      pointsEarned: points,
      maxPoints,
      percent,
      passed: percent >= 60,
    };
  }

  if (tabId === 'lesen-3') {
    const total = examSet.lesen3.situations.length;
    const correct = examSet.lesen3.situations.filter(
      (s) => answers.lesen3[s.number] === s.solution
    ).length;
    const points = roundHalf(correct * 2.5);
    const maxPoints = roundHalf(total * 2.5);
    const percent = maxPoints > 0 ? Math.round((points / maxPoints) * 100) : 0;
    return {
      tabId,
      correctCount: correct,
      totalCount: total,
      pointsEarned: points,
      maxPoints,
      percent,
      passed: percent >= 60,
    };
  }

  if (tabId === 'sb-1') {
    const total = examSet.sb1.gaps.length;
    const correct = examSet.sb1.gaps.filter(
      (g) => answers.sb1[g.number] === g.solution
    ).length;
    const points = roundHalf(correct * 1.5);
    const maxPoints = roundHalf(total * 1.5);
    const percent = maxPoints > 0 ? Math.round((points / maxPoints) * 100) : 0;
    return {
      tabId,
      correctCount: correct,
      totalCount: total,
      pointsEarned: points,
      maxPoints,
      percent,
      passed: percent >= 60,
    };
  }

  if (tabId === 'sb-2') {
    const total = examSet.sb2.gaps.length;
    const correct = examSet.sb2.gaps.filter(
      (g) => answers.sb2[g.number] === g.solution
    ).length;
    const points = roundHalf(correct * 1.5);
    const maxPoints = roundHalf(total * 1.5);
    const percent = maxPoints > 0 ? Math.round((points / maxPoints) * 100) : 0;
    return {
      tabId,
      correctCount: correct,
      totalCount: total,
      pointsEarned: points,
      maxPoints,
      percent,
      passed: percent >= 60,
    };
  }

  // Hören Teil 1 (5×5 = 25), Teil 2 (10×2.5 = 25), Teil 3 (5×5 = 25) => 75 Pkt.
  const t1Correct = examSet.hoeren.teil1.items.filter(
    (item) => answers.hoeren[item.number] === item.solution
  ).length;
  const t2Correct = examSet.hoeren.teil2.items.filter(
    (item) => answers.hoeren[item.number] === item.solution
  ).length;
  const t3Correct = examSet.hoeren.teil3.items.filter(
    (item) => answers.hoeren[item.number] === item.solution
  ).length;

  const totalCount =
    examSet.hoeren.teil1.items.length +
    examSet.hoeren.teil2.items.length +
    examSet.hoeren.teil3.items.length;
  const correctCount = t1Correct + t2Correct + t3Correct;
  const pointsEarned = roundHalf(t1Correct * 5 + t2Correct * 2.5 + t3Correct * 5);
  const maxPoints = roundHalf(
    examSet.hoeren.teil1.items.length * 5 +
      examSet.hoeren.teil2.items.length * 2.5 +
      examSet.hoeren.teil3.items.length * 5
  );
  const percent = maxPoints > 0 ? Math.round((pointsEarned / maxPoints) * 100) : 0;

  return {
    tabId: 'hoeren',
    correctCount,
    totalCount,
    pointsEarned,
    maxPoints,
    percent,
    passed: percent >= 60,
  };
}

export function evaluateB1TelcSpezialFullSet(
  examSet: B1TelcSpezialSet,
  answers: B1SpezialUserAnswers
): B1SpezialFullEval {
  const lesen1 = evaluateB1TelcSpezialSection(examSet, 'lesen-1', answers);
  const lesen2 = evaluateB1TelcSpezialSection(examSet, 'lesen-2', answers);
  const lesen3 = evaluateB1TelcSpezialSection(examSet, 'lesen-3', answers);
  const sb1 = evaluateB1TelcSpezialSection(examSet, 'sb-1', answers);
  const sb2 = evaluateB1TelcSpezialSection(examSet, 'sb-2', answers);
  const hoeren = evaluateB1TelcSpezialSection(examSet, 'hoeren', answers);

  const list = [lesen1, lesen2, lesen3, sb1, sb2, hoeren];
  const totalCorrect = list.reduce((sum, s) => sum + s.correctCount, 0);
  const totalQuestions = list.reduce((sum, s) => sum + s.totalCount, 0);
  const pointsEarned = roundHalf(list.reduce((sum, s) => sum + s.pointsEarned, 0));
  const maxPoints = roundHalf(list.reduce((sum, s) => sum + s.maxPoints, 0));
  const percent = maxPoints > 0 ? Math.round((pointsEarned / maxPoints) * 100) : 0;

  return {
    sections: {
      'lesen-1': lesen1,
      'lesen-2': lesen2,
      'lesen-3': lesen3,
      'sb-1': sb1,
      'sb-2': sb2,
      hoeren,
    },
    totalCorrect,
    totalQuestions,
    pointsEarned,
    maxPoints,
    percent,
    passed: percent >= 60,
  };
}

export interface EvidenceSegment {
  text: string;
  matchedQuestionNumber: number | null;
}

/**
 * Splits a paragraph into highlighted vs regular segments using verbatim evidenceQuotes
 * from Lesen Teil 2 so the UI automatically marks proof passages upon evaluation.
 */
export function splitParagraphWithEvidence(
  paragraph: string,
  evidences: ReadonlyArray<{ number: number; quote: string }>
): EvidenceSegment[] {
  const matches: Array<{ start: number; end: number; number: number }> = [];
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
  const segments: EvidenceSegment[] = [];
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

export function formatB1PointsGerman(points: number): string {
  return Number.isInteger(points) ? String(points) : points.toFixed(1).replace('.', ',');
}

export function formatCountdownMmSs(seconds: number): string {
  const safe = Math.max(0, Math.floor(seconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function countGermanWords(text: string): number {
  const trimmed = text.trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).filter(Boolean).length;
}

export function loadB1SpezialProgress(): B1SpezialProgressMap {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(B1_SPEZIAL_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as B1SpezialProgressMap;
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

export function saveB1SpezialProgress(
  setId: string,
  evalResult: B1SpezialFullEval
): B1SpezialProgressMap {
  const current = loadB1SpezialProgress();
  const prev = current[setId];
  const updated: B1SpezialProgressMap = {
    ...current,
    [setId]: {
      setId,
      bestPercent: Math.max(prev?.bestPercent ?? 0, evalResult.percent),
      bestPoints: Math.max(prev?.bestPoints ?? 0, evalResult.pointsEarned),
      maxPoints: evalResult.maxPoints,
      passed: Boolean(prev?.passed || evalResult.passed),
      completedAt: new Date().toISOString(),
    },
  };
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(B1_SPEZIAL_STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Ignore storage quota errors
    }
  }
  return updated;
}
