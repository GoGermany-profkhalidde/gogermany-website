import type { ExerciseProgress } from '../types/exam';
import type { ExamCenterProvider } from '../types/examCenter';
import type { LiveCefrLevel } from '../types/liveAiGenerator';
import type { ExamCourseBlueprint, ExamCourseCardId } from './examCourseInteriorLogic';

export interface ExamCourseCardProgress {
  cardId: ExamCourseCardId;
  completedUnits: number;
  totalUnits: number;
  progressPercent: number;
  averageScorePercent: number;
  bestScorePercent: number | null;
  bestScoreLabel: string;
}

export interface StoredCardProgressEntry {
  completedUnits: number;
  bestScorePercent: number | null;
  attempts?: number;
  totalScoreSum?: number;
  updatedAt: string;
}

export type ExamCourseProgressStore = Record<string, StoredCardProgressEntry>;

export const EXAM_COURSE_PROGRESS_STORAGE_KEY = 'gg_exam_course_progress_v1';

export function buildExamCourseProgressKey(
  provider: ExamCenterProvider,
  level: LiveCefrLevel,
  cardId: ExamCourseCardId
): string {
  return `exam-course:${provider}:${level}:${cardId}`;
}

export function loadLocalExamCourseProgress(): ExamCourseProgressStore {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(EXAM_COURSE_PROGRESS_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== 'object') return {};
    return parsed as ExamCourseProgressStore;
  } catch {
    return {};
  }
}

export function saveLocalExamCourseProgress(store: ExamCourseProgressStore): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(EXAM_COURSE_PROGRESS_STORAGE_KEY, JSON.stringify(store));
  } catch {
    // ignore storage quota failures
  }
}

/**
 * Pure merge helper: combines local course store, optional Firestore user progressMap,
 * and optional legacy/dedicated module signals (e.g. ÖSD B1/B2 or telc localStorage counts)
 * into clean progress percentages and "Bestes Ergebnis" strings for every card.
 */
export function computeExamCourseCardProgressMap(
  blueprint: ExamCourseBlueprint,
  localStore: ExamCourseProgressStore,
  firestoreProgressMap?: Record<string, ExerciseProgress> | null,
  legacyCountsByCard?: Partial<
    Record<ExamCourseCardId, { completedUnits?: number; bestScorePercent?: number | null }>
  >
): Record<ExamCourseCardId, ExamCourseCardProgress> {
  const result = {} as Record<ExamCourseCardId, ExamCourseCardProgress>;

  for (const card of blueprint.allCards) {
    const key = buildExamCourseProgressKey(blueprint.provider, blueprint.level, card.id);
    const localEntry = localStore[key];
    const firestoreEntry = firestoreProgressMap?.[key];
    const legacyEntry = legacyCountsByCard?.[card.id];

    const localCompleted = localEntry?.completedUnits ?? 0;
    const legacyCompleted = legacyEntry?.completedUnits ?? 0;
    const fsCompleted =
      firestoreEntry?.completed
        ? Math.max(1, Math.round(((firestoreEntry.score ?? 0) / Math.max(1, firestoreEntry.maxScore || 100)) * card.totalUnits))
        : 0;

    const completedUnits = Math.min(
      card.totalUnits,
      Math.max(localCompleted, legacyCompleted, fsCompleted)
    );

    const scoreCandidates: number[] = [];
    if (typeof localEntry?.bestScorePercent === 'number') {
      scoreCandidates.push(localEntry.bestScorePercent);
    }
    if (typeof firestoreEntry?.score === 'number') {
      scoreCandidates.push(firestoreEntry.score);
    }
    if (typeof legacyEntry?.bestScorePercent === 'number') {
      scoreCandidates.push(legacyEntry.bestScorePercent);
    }

    const bestScorePercent =
      scoreCandidates.length > 0
        ? Math.min(100, Math.max(0, Math.round(Math.max(...scoreCandidates))))
        : null;

    const progressPercent =
      card.totalUnits > 0
        ? Math.min(100, Math.max(0, Math.round((completedUnits / card.totalUnits) * 100)))
        : 0;

    const bestScoreLabel =
      bestScorePercent !== null ? `${bestScorePercent} %` : 'Noch kein Ergebnis';

    const averageScorePercent =
      localEntry?.attempts && localEntry.attempts > 0 && typeof localEntry.totalScoreSum === 'number'
        ? Math.min(100, Math.max(0, Math.round(localEntry.totalScoreSum / localEntry.attempts)))
        : bestScorePercent !== null
          ? bestScorePercent
          : 0;

    result[card.id] = {
      cardId: card.id,
      completedUnits,
      totalUnits: card.totalUnits,
      progressPercent,
      averageScorePercent,
      bestScorePercent,
      bestScoreLabel,
    };
  }

  return result;
}

export function computeOverallCourseProgressPercent(
  cardProgressMap: Record<ExamCourseCardId, ExamCourseCardProgress>
): number {
  const entries = Object.values(cardProgressMap);
  if (entries.length === 0) return 0;
  const total = entries.reduce((sum, item) => sum + item.progressPercent, 0);
  return Math.round(total / entries.length);
}

export function applyExamCourseCardResult(
  currentStore: ExamCourseProgressStore,
  provider: ExamCenterProvider,
  level: LiveCefrLevel,
  cardId: ExamCourseCardId,
  scorePercent: number,
  completedUnits: number
): {
  nextStore: ExamCourseProgressStore;
  firestorePatchEntry: { key: string; entry: ExerciseProgress };
} {
  const key = buildExamCourseProgressKey(provider, level, cardId);
  const existing = currentStore[key];
  const clampedScore = Math.min(100, Math.max(0, Math.round(scorePercent)));
  const bestScorePercent =
    existing && typeof existing.bestScorePercent === 'number'
      ? Math.max(existing.bestScorePercent, clampedScore)
      : clampedScore;
  const nextCompleted = Math.max(existing?.completedUnits ?? 0, completedUnits);
  const prevAttempts =
    existing?.attempts ?? (existing && typeof existing.bestScorePercent === 'number' ? 1 : 0);
  const prevScoreSum =
    existing?.totalScoreSum ??
    (existing && typeof existing.bestScorePercent === 'number' ? existing.bestScorePercent : 0);
  const nextAttempts = prevAttempts + 1;
  const nextScoreSum = prevScoreSum + clampedScore;
  const nowIso = new Date().toISOString();

  const nextStore: ExamCourseProgressStore = {
    ...currentStore,
    [key]: {
      completedUnits: nextCompleted,
      bestScorePercent,
      attempts: nextAttempts,
      totalScoreSum: nextScoreSum,
      updatedAt: nowIso,
    },
  };

  return {
    nextStore,
    firestorePatchEntry: {
      key,
      entry: {
        exerciseId: key,
        completed: nextCompleted > 0,
        score: bestScorePercent,
        maxScore: 100,
        lastUpdated: nowIso,
      },
    },
  };
}

/**
 * Reads existing local progress keys from ÖSD B1, ÖSD B2, and telc modules
 * so returning learners immediately see their real progress on the unified 8-card grid.
 */
export function readLegacyModuleSignalsFromStorage(
  provider: ExamCenterProvider,
  level: LiveCefrLevel
): Partial<Record<ExamCourseCardId, { completedUnits?: number; bestScorePercent?: number | null }>> {
  if (typeof window === 'undefined') return {};
  const signals: Partial<
    Record<ExamCourseCardId, { completedUnits?: number; bestScorePercent?: number | null }>
  > = {};

  try {
    if (provider === 'oesd' && level === 'B1') {
      let readingDone = 0;
      let listeningDone = 0;
      let writingDone = 0;
      let speakingDone = 0;
      for (const testId of ['test-1', 'test-2', 'test-3', 'test-4']) {
        const raw = window.localStorage.getItem(`gg_oesd_b1_prep_v1:${testId}`);
        if (!raw) continue;
        const parsed = JSON.parse(raw) as Record<string, unknown>;
        if (parsed.reading && Object.keys(parsed.reading as object).length > 0) readingDone += 1;
        if (parsed.listening && Object.keys(parsed.listening as object).length > 0)
          listeningDone += 1;
        if (parsed.writing && Object.keys(parsed.writing as object).length > 0) writingDone += 1;
        if (parsed.speaking && Object.keys(parsed.speaking as object).length > 0) speakingDone += 1;
      }
      if (readingDone > 0) signals.lesen = { completedUnits: readingDone };
      if (listeningDone > 0) signals.hoeren = { completedUnits: listeningDone };
      if (writingDone > 0) signals.schreiben = { completedUnits: writingDone };
      if (speakingDone > 0) signals.sprechen = { completedUnits: speakingDone };
      const startedModels = Math.max(readingDone, listeningDone, writingDone, speakingDone);
      if (startedModels > 0) signals.modelltests = { completedUnits: startedModels };

      const trainingRaw = window.localStorage.getItem('gg_oesd_b1_prep_training_v1');
      if (trainingRaw) {
        const parsed = JSON.parse(trainingRaw) as Record<string, unknown>;
        const answered = Object.keys(parsed ?? {}).length;
        if (answered > 0) {
          signals['grammatik-strukturen'] = { completedUnits: Math.min(4, answered) };
          signals['wortschatz-dach'] = { completedUnits: Math.min(4, Math.ceil(answered / 2)) };
        }
      }
    }

    if (provider === 'oesd' && level === 'B2') {
      let readingDone = 0;
      let listeningDone = 0;
      let writingDone = 0;
      for (const testId of ['test-1', 'test-2', 'test-3']) {
        const raw = window.localStorage.getItem(`gg_oesd_b2_answers_${testId}`);
        if (!raw) continue;
        const parsed = JSON.parse(raw) as Record<string, unknown>;
        if (parsed.readingTask1 && Object.keys(parsed.readingTask1 as object).length > 0)
          readingDone += 1;
        if (parsed.listeningTask1 && Object.keys(parsed.listeningTask1 as object).length > 0)
          listeningDone += 1;
        if (typeof parsed.writingText1 === 'string' && parsed.writingText1.trim().length > 20)
          writingDone += 1;
      }
      if (readingDone > 0) signals.lesen = { completedUnits: readingDone };
      if (listeningDone > 0) signals.hoeren = { completedUnits: listeningDone };
      if (writingDone > 0) signals.schreiben = { completedUnits: writingDone };
      const models = Math.max(readingDone, listeningDone, writingDone);
      if (models > 0) signals.modelltests = { completedUnits: models };
    }
  } catch {
    // ignore malformed storage entries
  }

  return signals;
}
