import type {
  TelcA1OfficialExam,
  TelcA2OfficialExam,
  TelcB1OfficialExam,
  TelcFormGap,
  TelcJuniorExam,
  TelcJuniorLevel,
  TelcLevelProgressMap,
  TelcLevelScoreResult,
} from '../types/telcLevels';

export const TELC_LEVEL_FORMAT_META: Record<
  TelcJuniorLevel,
  {
    officialName: string;
    shortLabel: string;
    totalMaxPoints: number;
    passThresholdPercent: number;
    passSummaryDe: string;
    passSummaryAr: string;
    totalMinutes: number;
    writtenMinutes: number;
    oralMinutes: number;
    hasSprachbausteine: boolean;
  }
> = {
  A1: {
    officialName: 'telc Deutsch A1 (Start Deutsch 1)',
    shortLabel: 'TELC A1',
    totalMaxPoints: 60,
    passThresholdPercent: 60,
    passSummaryDe: 'Max. 60 Punkte (Hören 15 · Lesen 15 · Schreiben 15 · Sprechen 15) · Bestanden ab 60 % (36 Punkte).',
    passSummaryAr: 'المجموع 60 نقطة (15 لكل مهارة) · النجاح ابتداءً من 60% (36 نقطة).',
    totalMinutes: 80,
    writtenMinutes: 65,
    oralMinutes: 15,
    hasSprachbausteine: false,
  },
  A2: {
    officialName: 'telc Deutsch A2 (Start Deutsch 2)',
    shortLabel: 'TELC A2',
    totalMaxPoints: 60,
    passThresholdPercent: 60,
    passSummaryDe: 'Max. 60 Punkte (Hören 15 · Lesen 15 · Schreiben 15 · Sprechen 15) · Bestanden ab 60 % (36 Punkte).',
    passSummaryAr: 'المجموع 60 نقطة (15 لكل مهارة) · النجاح ابتداءً من 60% (36 نقطة).',
    totalMinutes: 95,
    writtenMinutes: 80,
    oralMinutes: 15,
    hasSprachbausteine: false,
  },
  B1: {
    officialName: 'telc Deutsch B1 (Zertifikat Deutsch)',
    shortLabel: 'TELC B1',
    totalMaxPoints: 300,
    passThresholdPercent: 60,
    passSummaryDe: 'Max. 300 Punkte (Schriftlich 225 + Mündlich 75) · Bestanden ab 60 % in beiden Teilen (mind. 135 schriftlich & 45 mündlich).',
    passSummaryAr: 'المجموع 300 نقطة (225 كتابي + 75 شفوي) · النجاح ابتداءً من 60% في الجزأين (135 كتابي و45 شفوي).',
    totalMinutes: 155,
    writtenMinutes: 140,
    oralMinutes: 15,
    hasSprachbausteine: true,
  },
};

export function isTelcJuniorExamUnlocked(
  examNumber: number,
  hasFullAccess: boolean,
  isAdmin = false
): boolean {
  if (isAdmin || hasFullAccess) return true;
  return examNumber === 1;
}

export function countGermanWords(text: string): number {
  const cleaned = text.trim();
  if (!cleaned) return 0;
  return cleaned.split(/\s+/).filter((w) => /[A-Za-zÄÖÜäöüß0-9]/.test(w)).length;
}

function normalizeFormValue(val: string): string {
  return val
    .trim()
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .replace(/[.,;:!?€]+$/g, '')
    .replace(/^€\s*/, '');
}

export function isFormGapAnswerCorrect(gap: TelcFormGap, userValue: string): boolean {
  const norm = normalizeFormValue(userValue || '');
  if (!norm) return false;
  return gap.acceptedAnswers.some((acc) => normalizeFormValue(acc) === norm);
}

export function evaluateTelcWritingDraft(
  draft: string,
  minWords: number,
  maxPoints: number,
  leitpunkteCount: number
): {
  wordCount: number;
  estimatedPoints: number;
  maxPoints: number;
  meetsLength: boolean;
  feedbackDe: string;
} {
  const wordCount = countGermanWords(draft);
  if (wordCount === 0) {
    return {
      wordCount: 0,
      estimatedPoints: 0,
      maxPoints,
      meetsLength: false,
      feedbackDe: 'Noch kein Text eingegeben. Schreibe zu allen Leitpunkten und prüfe deinen Entwurf.',
    };
  }

  const lower = draft.toLowerCase();
  const hasGreeting = /(liebe|lieber|hallo|sehr geehrte|guten tag)/i.test(lower);
  const hasClosing = /(grüße|gruß|bis bald|viele grüße|freundlichen grüßen|dein|deine)/i.test(lower);
  const sentenceCount = draft.split(/[.!?]+/).filter((s) => s.trim().length > 4).length;

  let ratio = Math.min(1, wordCount / Math.max(20, minWords));
  if (hasGreeting) ratio = Math.min(1, ratio + 0.08);
  if (hasClosing) ratio = Math.min(1, ratio + 0.08);
  if (sentenceCount >= leitpunkteCount) ratio = Math.min(1, ratio + 0.06);
  if (wordCount < Math.round(minWords * 0.55)) {
    ratio = Math.min(ratio, 0.5);
  }

  const estimatedPoints = Math.round(ratio * maxPoints * 2) / 2;
  const meetsLength = wordCount >= minWords;
  const feedbackDe = meetsLength
    ? `Guter Umfang (${wordCount} Wörter). Prüfe deine Anrede, alle ${leitpunkteCount} Leitpunkte und vergleiche mit der Musterlösung.`
    : `Aktuell ${wordCount} Wörter (Ziel: mind. ${minWords} Wörter). Ergänze noch Details zu allen ${leitpunkteCount} Leitpunkten.`;

  return {
    wordCount,
    estimatedPoints,
    maxPoints,
    meetsLength,
    feedbackDe,
  };
}

export function determineTelcGrade(
  percentage: number,
  passed: boolean
): TelcLevelScoreResult['gradeDe'] {
  if (!passed) return 'Nicht bestanden';
  if (percentage >= 90) return 'Sehr gut';
  if (percentage >= 80) return 'Gut';
  if (percentage >= 70) return 'Befriedigend';
  return 'Ausreichend';
}

export function scoreTelcB1Exam(
  exam: TelcB1OfficialExam,
  answers: Record<number, string>,
  writingPoints: number,
  speakingPoints: number
): TelcLevelScoreResult {
  const lv1Correct = exam.leseverstehen.teil1.texts.filter(
    (t) => answers[t.number] === t.correctKey
  ).length;
  const lv2Correct = exam.leseverstehen.teil2.questions.filter(
    (q) => answers[q.number] === q.correctKey
  ).length;
  const lv3Correct = exam.leseverstehen.teil3.situations.filter(
    (s) => answers[s.number] === s.correctKey
  ).length;
  const lvPoints = lv1Correct * 5 + lv2Correct * 5 + lv3Correct * 2.5;

  const sb1Correct = exam.sprachbausteine.teil1.items.filter(
    (i) => answers[i.number] === i.correctKey
  ).length;
  const sb2Correct = exam.sprachbausteine.teil2.items.filter(
    (i) => answers[i.number] === i.correctKey
  ).length;
  const sbPoints = sb1Correct * 1.5 + sb2Correct * 1.5;

  const hv1Correct = exam.hoerverstehen.teil1.statements.filter(
    (s) => answers[s.number] === s.correctKey
  ).length;
  const hv2Correct = exam.hoerverstehen.teil2.statements.filter(
    (s) => answers[s.number] === s.correctKey
  ).length;
  const hv3Correct = exam.hoerverstehen.teil3.statements.filter(
    (s) => answers[s.number] === s.correctKey
  ).length;
  const hvPoints = hv1Correct * 5 + hv2Correct * 2.5 + hv3Correct * 5;

  const safeWriting = Math.max(0, Math.min(45, writingPoints));
  const safeSpeaking = Math.max(0, Math.min(75, speakingPoints));

  const writtenPoints = Math.round((lvPoints + sbPoints + hvPoints + safeWriting) * 10) / 10;
  const oralPoints = Math.round(safeSpeaking * 10) / 10;
  const totalPoints = Math.round((writtenPoints + oralPoints) * 10) / 10;
  const percentage = Math.round((totalPoints / 300) * 100);
  const writtenPassed = writtenPoints >= 135;
  const oralPassed = oralPoints >= 45;
  const passed = writtenPassed && oralPassed;

  return {
    level: 'B1',
    totalPoints,
    maxPoints: 300,
    percentage,
    passed,
    gradeDe: determineTelcGrade(percentage, passed),
    writtenPoints,
    writtenMax: 225,
    writtenPassed,
    oralPoints,
    oralMax: 75,
    oralPassed,
    breakdown: [
      { label: 'Leseverstehen (T1–T3)', earned: lvPoints, max: 75 },
      { label: 'Sprachbausteine (T1–T2)', earned: sbPoints, max: 30 },
      { label: 'Hörverstehen (T1–T3)', earned: hvPoints, max: 75 },
      { label: 'Schriftlicher Ausdruck', earned: safeWriting, max: 45 },
      { label: 'Mündlicher Ausdruck (T1–T3)', earned: oralPoints, max: 75 },
    ],
  };
}

export function scoreTelcA2Exam(
  exam: TelcA2OfficialExam,
  answers: Record<number, string>,
  formAnswers: Record<number, string>,
  writingPart2Points: number,
  speakingPoints: number
): TelcLevelScoreResult {
  const h1 = exam.hoeren.teil1.items.filter((i) => answers[i.number] === i.correctKey).length;
  const h2 = exam.hoeren.teil2.items.filter((i) => answers[i.number] === i.correctKey).length;
  const h3 = exam.hoeren.teil3.items.filter((i) => answers[i.number] === i.correctKey).length;
  const hoerenPoints = h1 + h2 + h3;

  const l1 = exam.lesen.teil1.items.filter((i) => answers[i.number] === i.correctKey).length;
  const l2 = exam.lesen.teil2.items.filter((i) => answers[i.number] === i.correctKey).length;
  const l3 = exam.lesen.teil3.situations.filter((s) => answers[s.number] === s.correctKey).length;
  const lesenPoints = l1 + l2 + l3;

  const formPoints = exam.schreiben.teil1.gaps.filter((g) =>
    isFormGapAnswerCorrect(g, formAnswers[g.number] ?? '')
  ).length;
  const safeWritingP2 = Math.max(0, Math.min(10, writingPart2Points));
  const schreibenPoints = Math.round((formPoints + safeWritingP2) * 10) / 10;

  const safeSpeaking = Math.max(0, Math.min(15, speakingPoints));
  const totalPoints = Math.round((hoerenPoints + lesenPoints + schreibenPoints + safeSpeaking) * 10) / 10;
  const percentage = Math.round((totalPoints / 60) * 100);
  const passed = totalPoints >= 36;

  return {
    level: 'A2',
    totalPoints,
    maxPoints: 60,
    percentage,
    passed,
    gradeDe: determineTelcGrade(percentage, passed),
    breakdown: [
      { label: 'Hören (Teil 1–3)', earned: hoerenPoints, max: 15 },
      { label: 'Lesen (Teil 1–3)', earned: lesenPoints, max: 15 },
      { label: 'Schreiben (Formular + E-Mail)', earned: schreibenPoints, max: 15 },
      { label: 'Sprechen (Teil 1–3)', earned: safeSpeaking, max: 15 },
    ],
  };
}

export function scoreTelcA1Exam(
  exam: TelcA1OfficialExam,
  answers: Record<number, string>,
  formAnswers: Record<number, string>,
  writingPart2Points: number,
  speakingPoints: number
): TelcLevelScoreResult {
  const h1 = exam.hoeren.teil1.items.filter((i) => answers[i.number] === i.correctKey).length;
  const h2 = exam.hoeren.teil2.items.filter((i) => answers[i.number] === i.correctKey).length;
  const h3 = exam.hoeren.teil3.items.filter((i) => answers[i.number] === i.correctKey).length;
  const hoerenPoints = h1 + h2 + h3;

  const l1 = exam.lesen.teil1.items.filter((i) => answers[i.number] === i.correctKey).length;
  const l2 = exam.lesen.teil2.items.filter((i) => answers[i.number] === i.correctKey).length;
  const l3 = exam.lesen.teil3.items.filter((i) => answers[i.number] === i.correctKey).length;
  const lesenPoints = l1 + l2 + l3;

  const formPoints = exam.schreiben.teil1.gaps.filter((g) =>
    isFormGapAnswerCorrect(g, formAnswers[g.number] ?? '')
  ).length;
  const safeWritingP2 = Math.max(0, Math.min(10, writingPart2Points));
  const schreibenPoints = Math.round((formPoints + safeWritingP2) * 10) / 10;

  const safeSpeaking = Math.max(0, Math.min(15, speakingPoints));
  const totalPoints = Math.round((hoerenPoints + lesenPoints + schreibenPoints + safeSpeaking) * 10) / 10;
  const percentage = Math.round((totalPoints / 60) * 100);
  const passed = totalPoints >= 36;

  return {
    level: 'A1',
    totalPoints,
    maxPoints: 60,
    percentage,
    passed,
    gradeDe: determineTelcGrade(percentage, passed),
    breakdown: [
      { label: 'Hören (Teil 1–3)', earned: hoerenPoints, max: 15 },
      { label: 'Lesen (Teil 1–3)', earned: lesenPoints, max: 15 },
      { label: 'Schreiben (Formular + E-Mail)', earned: schreibenPoints, max: 15 },
      { label: 'Sprechen (Teil 1–3)', earned: safeSpeaking, max: 15 },
    ],
  };
}

export function scoreAnyTelcJuniorExam(
  exam: TelcJuniorExam,
  answers: Record<number, string>,
  formAnswers: Record<number, string>,
  writingPoints: number,
  speakingPoints: number
): TelcLevelScoreResult {
  if (exam.level === 'B1') {
    return scoreTelcB1Exam(exam, answers, writingPoints, speakingPoints);
  }
  if (exam.level === 'A2') {
    return scoreTelcA2Exam(exam, answers, formAnswers, writingPoints, speakingPoints);
  }
  return scoreTelcA1Exam(exam, answers, formAnswers, writingPoints, speakingPoints);
}

const STORAGE_PREFIX = 'gogermany_telc_levels_progress_v1_';

export function loadTelcLevelProgress(userId: string | null): TelcLevelProgressMap {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(`${STORAGE_PREFIX}${userId ?? 'guest'}`);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? (parsed as TelcLevelProgressMap) : {};
  } catch {
    return {};
  }
}

export function saveTelcLevelProgress(
  userId: string | null,
  map: TelcLevelProgressMap
): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(`${STORAGE_PREFIX}${userId ?? 'guest'}`, JSON.stringify(map));
  } catch {
    // ignore quota errors
  }
}

export function mergeTelcLevelProgress(
  current: TelcLevelProgressMap,
  examId: string,
  level: TelcJuniorLevel,
  percent: number,
  passed: boolean,
  partId: string
): TelcLevelProgressMap {
  const prev = current[examId];
  const parts = new Set(prev?.completedParts ?? []);
  parts.add(partId);
  return {
    ...current,
    [examId]: {
      examId,
      level,
      bestPercent: Math.max(prev?.bestPercent ?? 0, percent),
      passed: Boolean(prev?.passed || passed),
      completedParts: Array.from(parts),
      updatedAt: new Date().toISOString(),
    },
  };
}
