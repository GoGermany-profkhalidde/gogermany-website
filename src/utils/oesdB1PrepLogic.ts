import type {
  OesdB1PrepGradeResult,
  OesdB1PrepModelTest,
  OesdB1PrepQuestion,
  OesdB1PrepTestId,
  OesdB1PrepTrainingQuizItem,
  OesdB1PrepUserAnswers,
} from '../types/oesdB1Prep';

const STORAGE_PREFIX = 'gg_oesd_b1_prep_v1:';
const TRAINING_STORAGE_KEY = 'gg_oesd_b1_prep_training_v1';

export function createEmptyPrepAnswers(): OesdB1PrepUserAnswers {
  return {
    reading: {},
    listening: {},
    writing: {},
  };
}

export function loadStoredPrepAnswers(testId: OesdB1PrepTestId): OesdB1PrepUserAnswers {
  if (typeof window === 'undefined') return createEmptyPrepAnswers();
  try {
    const raw = window.localStorage.getItem(`${STORAGE_PREFIX}${testId}`);
    if (!raw) return createEmptyPrepAnswers();
    const parsed = JSON.parse(raw) as Partial<OesdB1PrepUserAnswers>;
    return {
      reading: parsed.reading && typeof parsed.reading === 'object' ? parsed.reading : {},
      listening: parsed.listening && typeof parsed.listening === 'object' ? parsed.listening : {},
      writing: parsed.writing && typeof parsed.writing === 'object' ? parsed.writing : {},
    };
  } catch {
    return createEmptyPrepAnswers();
  }
}

export function saveStoredPrepAnswers(
  testId: OesdB1PrepTestId,
  answers: OesdB1PrepUserAnswers
): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(`${STORAGE_PREFIX}${testId}`, JSON.stringify(answers));
  } catch {
    // Ignore storage quota / private mode failures
  }
}

export function loadStoredTrainingAnswers(): Record<string, string> {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(TRAINING_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as unknown;
    return parsed && typeof parsed === 'object' ? (parsed as Record<string, string>) : {};
  } catch {
    return {};
  }
}

export function saveStoredTrainingAnswers(answers: Record<string, string>): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(TRAINING_STORAGE_KEY, JSON.stringify(answers));
  } catch {
    // Ignore storage quota / private mode failures
  }
}

export function gradePrepQuestionList(
  questions: ReadonlyArray<Pick<OesdB1PrepQuestion | OesdB1PrepTrainingQuizItem, 'id' | 'correctKey'>>,
  selectedMap: Record<string, string>
): OesdB1PrepGradeResult {
  let earned = 0;
  const total = questions.length;
  const details: OesdB1PrepGradeResult['details'] = {};

  for (const q of questions) {
    const selected = (selectedMap[q.id] ?? '').trim();
    const isCorrect = selected.toLowerCase() === q.correctKey.trim().toLowerCase();
    if (isCorrect) earned += 1;
    details[q.id] = {
      selected,
      correct: q.correctKey,
      isCorrect,
    };
  }

  const percent = total > 0 ? Math.round((earned / total) * 100) : 0;
  return {
    earned,
    total,
    percent,
    passed: percent >= 60,
    details,
  };
}

export function gradePrepReading(
  test: OesdB1PrepModelTest,
  selectedMap: Record<string, string>
): OesdB1PrepGradeResult {
  const allQuestions = test.readingParts.flatMap((part) => part.questions);
  return gradePrepQuestionList(allQuestions, selectedMap);
}

export function gradePrepListening(
  test: OesdB1PrepModelTest,
  selectedMap: Record<string, string>
): OesdB1PrepGradeResult {
  const allQuestions = test.listeningParts.flatMap((part) => part.questions);
  return gradePrepQuestionList(allQuestions, selectedMap);
}

export function countGermanWords(text: string): number {
  const cleaned = text.trim();
  if (!cleaned) return 0;
  return cleaned.split(/\s+/).filter(Boolean).length;
}

export function getPrepScoreBadgeTone(percent: number): 'pass' | 'borderline' | 'retry' {
  if (percent >= 60) return 'pass';
  if (percent >= 45) return 'borderline';
  return 'retry';
}
