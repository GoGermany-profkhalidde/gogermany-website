import type { AccountStatus, LanguageLevelCode } from '../types/account';
import type {
  ExamLevel,
  Exercise,
  ExerciseCategory,
  ExerciseProgress,
  SchreibenExercise,
} from '../types/exam';

export interface GradingResult {
  score: number;
  maxScore: number;
  percentage: number;
  passed: boolean;
  details: Record<number, boolean>;
}

export interface LetterCheckCriterion {
  id: string;
  label: string;
  passed: boolean;
  hint: string;
}

export interface LetterEvaluation {
  wordCount: number;
  charCount: number;
  minWords: number;
  meetsLength: boolean;
  criteria: LetterCheckCriterion[];
  passedCount: number;
  totalCriteria: number;
  summaryText: string;
}

export function gradeAnswerMap<T extends string>(
  answers: Record<number, T | undefined>,
  correctMap: Record<number, T>
): GradingResult {
  const keys = Object.keys(correctMap).map(Number);
  let score = 0;
  const details: Record<number, boolean> = {};

  for (const num of keys) {
    const userVal = answers[num];
    const expected = correctMap[num];
    const isCorrect =
      typeof userVal === 'string' &&
      userVal.trim().toLowerCase() === expected.trim().toLowerCase();
    details[num] = isCorrect;
    if (isCorrect) {
      score += 1;
    }
  }

  const maxScore = keys.length;
  const percentage = maxScore > 0 ? Math.round((score / maxScore) * 100) : 0;
  return {
    score,
    maxScore,
    percentage,
    passed: percentage >= 60,
    details,
  };
}

export function countGermanWords(text: string): number {
  const trimmed = text.trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).filter(Boolean).length;
}

export function evaluateFormalLetter(
  text: string,
  exercise: Pick<SchreibenExercise, 'minWords' | 'expectedKeywords'>
): LetterEvaluation {
  const wordCount = countGermanWords(text);
  const charCount = text.length;
  const lower = text.toLowerCase();
  const lines = text
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean);

  const hasDate =
    /\b\d{1,2}\.\d{1,2}\.\d{2,4}\b/.test(text) ||
    /\b\d{1,2}\.\s*(januar|februar|märz|april|mai|juni|juli|august|september|oktober|november|dezember)\b/i.test(
      text
    );

  const hasSubject =
    /(betreff|beschwerde|reklamation|anfrage|rückerstattung|stornierung|kündigung)/i.test(
      text
    );

  const hasSalutation =
    /(sehr geehrte|liebe|lieber|guten tag|hallo)/i.test(text);

  const hasClosing =
    /(mit freundlichen grüßen|hochachtungsvoll|viele grüße|freundliche grüße|beste grüße)/i.test(
      text
    );

  const hasSenderOrAddress =
    lines.length >= 4 &&
    (/\b\d{5}\b/.test(text) ||
      /(straße|str\.|weg|platz|allee|gmbh|verein|e\.v\.|herr|frau)/i.test(text));

  const matchedKeywords = exercise.expectedKeywords.filter((kw) =>
    lower.includes(kw.toLowerCase())
  );
  const hasTopicContent =
    exercise.expectedKeywords.length === 0 || matchedKeywords.length >= 2;

  const meetsLength = wordCount >= exercise.minWords;

  const criteria: LetterCheckCriterion[] = [
    {
      id: 'length',
      label: `Mindestlänge (${exercise.minWords} Wörter)`,
      passed: meetsLength,
      hint: meetsLength
        ? `${wordCount} Wörter erreicht.`
        : `Aktuell ${wordCount} Wörter — noch ${exercise.minWords - wordCount} Wörter bis zum Ziel.`,
    },
    {
      id: 'sender',
      label: 'Absender & Anschrift',
      passed: hasSenderOrAddress,
      hint: hasSenderOrAddress
        ? 'Adress- oder Kontaktangaben erkannt.'
        : 'Fügen Sie oben Absender, Empfänger und Postleitzahl/Straße ein.',
    },
    {
      id: 'date',
      label: 'Datum',
      passed: hasDate,
      hint: hasDate
        ? 'Datumsangabe vorhanden.'
        : 'Ergänzen Sie ein Datum (z. B. 14.05.2026 oder Berlin, den 14. Mai 2026).',
    },
    {
      id: 'subject',
      label: 'Betreffzeile',
      passed: hasSubject,
      hint: hasSubject
        ? 'Passender Betreff erkannt.'
        : 'Beginnen Sie vor der Anrede mit einer klaren Betreffzeile (z. B. Betreff: Beschwerde über ...).',
    },
    {
      id: 'salutation',
      label: 'Formelle Anrede',
      passed: hasSalutation,
      hint: hasSalutation
        ? 'Anrede vorhanden.'
        : 'Verwenden Sie eine passende Anrede wie „Sehr geehrte Damen und Herren,“.',
    },
    {
      id: 'content',
      label: 'Thematische Leitpunkte',
      passed: hasTopicContent,
      hint: hasTopicContent
        ? `${matchedKeywords.length} relevante Schlüsselbegriffe zum Thema enthalten.`
        : 'Gehen Sie direkt auf die Aufgabenpunkte (z. B. Problem, Erwartung, Forderung) ein.',
    },
    {
      id: 'closing',
      label: 'Schlussformel & Gruß',
      passed: hasClosing,
      hint: hasClosing
        ? 'Grußformel erkannt.'
        : 'Beenden Sie den Brief mit „Mit freundlichen Grüßen“ und Ihrem Namen.',
    },
  ];

  const passedCount = criteria.filter((c) => c.passed).length;
  const totalCriteria = criteria.length;

  let summaryText = '';
  if (passedCount === totalCriteria) {
    summaryText =
      'Sehr gut! Alle formalen und inhaltlichen Kriterien der TELC-Prüfung sind erfüllt.';
  } else if (passedCount >= 5) {
    summaryText =
      'Gute Grundlage — prüfen Sie noch die offenen Hinweise für volle Punktzahl im formalen Aufbau.';
  } else {
    summaryText =
      'Es fehlen noch zentrale Briefelemente oder die Mindestwortzahl. Nutzen Sie die Checkliste als Orientierung.';
  }

  return {
    wordCount,
    charCount,
    minWords: exercise.minWords,
    meetsLength,
    criteria,
    passedCount,
    totalCriteria,
    summaryText,
  };
}

export type CategoryFilter =
  | ExerciseCategory
  | 'alle'
  | 'lesen-alle'
  | 'sprachbausteine-alle';

export function filterExercises(
  exercises: Exercise[],
  options: {
    level: ExamLevel;
    category: CategoryFilter;
    query: string;
    onlyExtra?: boolean;
  }
): Exercise[] {
  const normalizedQuery = options.query.trim().toLowerCase();
  return exercises.filter((ex) => {
    if (ex.level !== options.level) return false;
    if (options.onlyExtra && !ex.isExtra) return false;
    if (options.category === 'lesen-alle') {
      if (!ex.category.startsWith('lesen-')) return false;
    } else if (options.category === 'sprachbausteine-alle') {
      if (!ex.category.startsWith('sprachbausteine-')) return false;
    } else if (options.category !== 'alle' && ex.category !== options.category) {
      return false;
    }
    if (!normalizedQuery) return true;
    return ex.title.toLowerCase().includes(normalizedQuery);
  });
}

export const ALL_LANGUAGE_LEVELS: readonly LanguageLevelCode[] = [
  'A1',
  'A2',
  'B1',
  'B2',
  'C1',
  'C2',
];

/**
 * Zentrale Freigaberegel für GoGermany-Sprachniveaus (A1–C2), Deutsch-Lernzentrum und Prüfungszentrum A1–C2.
 * Alle Bereiche sind standardmäßig gesperrt und werden ausschließlich nach Registrierung,
 * Bestätigung und Freigabe durch den Admin (Prof. Khalid) geöffnet.
 */
export const RELEASED_LEVELS: Readonly<Record<LanguageLevelCode, boolean>> = {
  A1: false,
  A2: false,
  B1: false,
  B2: false,
  C1: false,
  C2: false,
};

export function isLevelReleased(level: LanguageLevelCode): boolean {
  return RELEASED_LEVELS[level] === true;
}

export function canAccessLevel(
  level: LanguageLevelCode,
  isAuthenticated: boolean,
  role?: 'student' | 'admin',
  options?: {
    status?: AccountStatus;
    allowedLevels?: LanguageLevelCode[];
  }
): boolean {
  if (!isAuthenticated) {
    return isLevelReleased(level);
  }
  if (role === 'admin') {
    return true;
  }
  if (options?.status !== 'active') {
    return false;
  }
  if (Array.isArray(options.allowedLevels)) {
    return options.allowedLevels.includes(level);
  }
  // Legacy active accounts without explicit per-level list keep access until restricted by Admin
  return true;
}

/**
 * Strenge Freigabeprüfung für das Deutsch-Lernzentrum A1–C2.
 * Gäste sowie unbestätigte/pausierte/abgelehnte/gelöschte Konten haben keinen Zugriff.
 * Freigabe erfolgt ausschließlich nach Bestätigung durch den Admin (Prof. Khalid).
 */
export function canAccessLearningCenter(
  isAuthenticated: boolean,
  role?: 'student' | 'admin',
  options?: {
    status?: AccountStatus;
    allowLearningCenter?: boolean;
  }
): boolean {
  if (!isAuthenticated) {
    return false;
  }
  if (role === 'admin') {
    return true;
  }
  if (options?.status !== 'active') {
    return false;
  }
  if (typeof options?.allowLearningCenter === 'boolean') {
    return options.allowLearningCenter;
  }
  // Legacy active accounts (approved before explicit center toggle) remain active unless revoked by Admin
  return true;
}

/**
 * Strenge Freigabeprüfung für das Prüfungszentrum A1–C2 (Goethe · telc · ÖSD).
 * Gäste sowie unbestätigte/pausierte/abgelehnte/gelöschte Konten haben keinen Zugriff.
 * Freigabe erfolgt ausschließlich nach Bestätigung durch den Admin (Prof. Khalid).
 */
export function canAccessExamCenter(
  isAuthenticated: boolean,
  role?: 'student' | 'admin',
  options?: {
    status?: AccountStatus;
    allowExamCenter?: boolean;
  }
): boolean {
  if (!isAuthenticated) {
    return false;
  }
  if (role === 'admin') {
    return true;
  }
  if (options?.status !== 'active') {
    return false;
  }
  if (typeof options?.allowExamCenter === 'boolean') {
    return options.allowExamCenter;
  }
  // Legacy active accounts (approved before explicit center toggle) remain active unless revoked by Admin
  return true;
}

export function computeLevelStats(
  exercises: Exercise[],
  progressMap: Record<string, ExerciseProgress>,
  level: ExamLevel
): {
  totalExercises: number;
  extraCount: number;
  completedCount: number;
  averagePercentage: number;
  completionRate: number;
} {
  const levelExercises = exercises.filter((e) => e.level === level);
  const totalExercises = levelExercises.length;
  const extraCount = levelExercises.filter((e) => e.isExtra === true).length;
  if (totalExercises === 0) {
    return {
      totalExercises: 0,
      extraCount: 0,
      completedCount: 0,
      averagePercentage: 0,
      completionRate: 0,
    };
  }

  let completedCount = 0;
  let scoreSum = 0;
  let scoredExercises = 0;

  for (const ex of levelExercises) {
    const p = progressMap[ex.id];
    if (p?.completed) {
      completedCount += 1;
      if (p.maxScore > 0) {
        scoreSum += (p.score / p.maxScore) * 100;
        scoredExercises += 1;
      }
    }
  }

  return {
    totalExercises,
    extraCount,
    completedCount,
    averagePercentage: scoredExercises > 0 ? Math.round(scoreSum / scoredExercises) : 0,
    completionRate: Math.round((completedCount / totalExercises) * 100),
  };
}

export function formatTimerSeconds(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export interface ModelltestSubtestScore {
  id: string;
  label: string;
  score: number;
  maxScore: number;
  percentage: number;
}

export interface ModelltestSummary {
  score: number;
  maxScore: number;
  percentage: number;
  passed: boolean;
  gradeLabel: string;
}

export function evaluateModelltestGrade(
  score: number,
  maxScore: number,
  passingPercentage = 60
): ModelltestSummary {
  const safeMax = Math.max(0, maxScore);
  const safeScore = Math.min(Math.max(0, score), safeMax);
  const percentage = safeMax > 0 ? Math.round((safeScore / safeMax) * 100) : 0;
  const passed = percentage >= passingPercentage;

  let gradeLabel = 'Noch nicht bestanden';
  if (percentage >= 90) {
    gradeLabel = 'Sehr gut (1)';
  } else if (percentage >= 80) {
    gradeLabel = 'Gut (2)';
  } else if (percentage >= 70) {
    gradeLabel = 'Befriedigend (3)';
  } else if (passed) {
    gradeLabel = 'Ausreichend / Bestanden (4)';
  }

  return {
    score: safeScore,
    maxScore: safeMax,
    percentage,
    passed,
    gradeLabel,
  };
}
