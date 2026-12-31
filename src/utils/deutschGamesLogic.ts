import {
  formatGameCountPill,
  formatGameNumber,
  GAME_CATEGORIES_META,
  getInitialGameCounts,
} from '../data/games/registry';
import type { DeutschGameId, DynamicGameMode } from '../data/games/types';
import type { ExerciseProgress } from '../types/exam';
import { EXERCISE_IMAGE_CATALOG, type ExerciseImageKey } from './exerciseImageLogic';

export { formatGameNumber };

const GAME_EXPLICIT_IMAGE_KEY: Record<DeutschGameId, ExerciseImageKey> = {
  wortschatz: 'study',
  artikel: 'city',
  'verben-praepositionen': 'work',
  synonyme: 'skill-lesen',
  antonyme: 'nature',
  satzbau: 'skill-schreiben',
  'paraphrase-memory': 'housing',
  hoerverstehen: 'media',
  'woerter-bilder': 'market',
  redewendungen: 'family',
  'pflege-ausbildung': 'medical',
};

export type PastelCardThemeId = 'purple' | 'mint' | 'sky' | 'amber' | 'peach';

export interface PastelCardTheme {
  id: PastelCardThemeId;
  borderClass: string;
  activeRingClass: string;
  iconBgClass: string;
  iconTextClass: string;
  levelBadgeClass: string;
  countPillClass: string;
  barFillClass: string;
}

export const PASTEL_CARD_THEMES: Record<PastelCardThemeId, PastelCardTheme> = {
  purple: {
    id: 'purple',
    borderClass: 'border-[#DDD6FE] hover:border-[#A78BFA]',
    activeRingClass: 'border-[#8B5CF6] ring-2 ring-[#8B5CF6]/20',
    iconBgClass: 'bg-[#F5F3FF]',
    iconTextClass: 'text-[#7C3AED]',
    levelBadgeClass: 'bg-[#F5F3FF] text-[#6D28D9]',
    countPillClass: 'bg-[#F5F3FF] text-[#5B21B6]',
    barFillClass: 'bg-[#8B5CF6]',
  },
  mint: {
    id: 'mint',
    borderClass: 'border-[#A7F3D0] hover:border-[#34D399]',
    activeRingClass: 'border-[#10B981] ring-2 ring-[#10B981]/20',
    iconBgClass: 'bg-[#ECFDF5]',
    iconTextClass: 'text-[#059669]',
    levelBadgeClass: 'bg-[#ECFDF5] text-[#047857]',
    countPillClass: 'bg-[#ECFDF5] text-[#065F46]',
    barFillClass: 'bg-[#10B981]',
  },
  sky: {
    id: 'sky',
    borderClass: 'border-[#BAE6FD] hover:border-[#38BDF8]',
    activeRingClass: 'border-[#0284C7] ring-2 ring-[#0284C7]/20',
    iconBgClass: 'bg-[#F0F9FF]',
    iconTextClass: 'text-[#0284C7]',
    levelBadgeClass: 'bg-[#F0F9FF] text-[#0369A1]',
    countPillClass: 'bg-[#F0F9FF] text-[#075985]',
    barFillClass: 'bg-[#0EA5E9]',
  },
  amber: {
    id: 'amber',
    borderClass: 'border-[#FDE68A] hover:border-[#F59E0B]',
    activeRingClass: 'border-[#D97706] ring-2 ring-[#F59E0B]/20',
    iconBgClass: 'bg-[#FFFBEB]',
    iconTextClass: 'text-[#D97706]',
    levelBadgeClass: 'bg-[#FFFBEB] text-[#B45309]',
    countPillClass: 'bg-[#FFFBEB] text-[#92400E]',
    barFillClass: 'bg-[#F59E0B]',
  },
  peach: {
    id: 'peach',
    borderClass: 'border-[#FECDD3] hover:border-[#FB7185]',
    activeRingClass: 'border-[#E11D48] ring-2 ring-[#F43F5E]/20',
    iconBgClass: 'bg-[#FFF1F2]',
    iconTextClass: 'text-[#EA580C]',
    levelBadgeClass: 'bg-[#FFF7ED] text-[#C2410C]',
    countPillClass: 'bg-[#FFF1F2] text-[#BE123C]',
    barFillClass: 'bg-[#F97316]',
  },
};

export interface DeutschGameCardSpec {
  id: DeutschGameId;
  titleDe: string;
  titleAr: string;
  levelBadge: string;
  unitLabelDe: string;
  modeHintDe?: string;
  image: string;
  totalItems: number;
  formattedTotalDe: string;
  countPillDe: string;
  themeId: PastelCardThemeId;
  defaultMode: DynamicGameMode;
  supportedModes: readonly DynamicGameMode[];
}

export function buildDeutschGamesCatalog(
  liveCounts?: Partial<Record<DeutschGameId, number>>
): DeutschGameCardSpec[] {
  const defaults = getInitialGameCounts();
  return GAME_CATEGORIES_META.map((meta) => {
    const count = Math.max(
      0,
      typeof liveCounts?.[meta.id] === 'number' ? (liveCounts[meta.id] as number) : defaults[meta.id]
    );
    const imageSpec = EXERCISE_IMAGE_CATALOG[GAME_EXPLICIT_IMAGE_KEY[meta.id]];
    return {
      id: meta.id,
      titleDe: meta.titleDe,
      titleAr: meta.titleAr,
      levelBadge: meta.levelBadge,
      unitLabelDe: meta.unitLabelDe,
      modeHintDe: meta.modeHintDe,
      image: imageSpec.imagePath,
      totalItems: count,
      formattedTotalDe: formatGameNumber(count),
      countPillDe: formatGameCountPill(count, meta.unitLabelDe),
      themeId: meta.themeId,
      defaultMode: meta.defaultMode,
      supportedModes: meta.supportedModes,
    };
  });
}

export const DEUTSCH_GAMES_CATALOG: readonly DeutschGameCardSpec[] = buildDeutschGamesCatalog();

export interface StoredGameProgressEntry {
  solvedIds: string[];
  attempts: number;
  correctAttempts: number;
  updatedAt: string;
}

export type DeutschGamesProgressStore = Partial<Record<DeutschGameId, StoredGameProgressEntry>>;

export interface DeutschGameCardMetrics {
  gameId: DeutschGameId;
  averagePercent: number;
  solvedCount: number;
  totalItems: number;
  progressPercent: number;
}

export const DEUTSCH_GAMES_STORAGE_KEY = 'gg_deutsch_games_progress_v1';

export function buildDeutschGameFirestoreKey(gameId: DeutschGameId): string {
  return `deutsch-game:${gameId}`;
}

export function loadLocalDeutschGamesProgress(): DeutschGamesProgressStore {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(DEUTSCH_GAMES_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== 'object') return {};
    return parsed as DeutschGamesProgressStore;
  } catch {
    return {};
  }
}

export function saveLocalDeutschGamesProgress(store: DeutschGamesProgressStore): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(DEUTSCH_GAMES_STORAGE_KEY, JSON.stringify(store));
  } catch {
    // ignore quota/private mode errors
  }
}

/**
 * Records a single answered item inside any of the 11 games and returns
 * the updated local store + compact Firestore progressMap summary entry.
 */
export function recordDeutschGameAnswer(
  currentStore: DeutschGamesProgressStore,
  gameId: DeutschGameId,
  itemId: string,
  isCorrect: boolean,
  totalItems: number
): {
  nextStore: DeutschGamesProgressStore;
  firestorePatchEntry: { key: string; entry: ExerciseProgress };
} {
  const existing = currentStore[gameId] ?? {
    solvedIds: [],
    attempts: 0,
    correctAttempts: 0,
    updatedAt: '',
  };

  const solvedSet = new Set(existing.solvedIds);
  if (isCorrect) {
    solvedSet.add(itemId);
  }
  const solvedIds = Array.from(solvedSet);
  const attempts = existing.attempts + 1;
  const correctAttempts = existing.correctAttempts + (isCorrect ? 1 : 0);
  const nowIso = new Date().toISOString();

  const nextEntry: StoredGameProgressEntry = {
    solvedIds,
    attempts,
    correctAttempts,
    updatedAt: nowIso,
  };

  const nextStore: DeutschGamesProgressStore = {
    ...currentStore,
    [gameId]: nextEntry,
  };

  const averagePercent =
    attempts > 0 ? Math.min(100, Math.max(0, Math.round((correctAttempts / attempts) * 100))) : 0;

  const key = buildDeutschGameFirestoreKey(gameId);
  return {
    nextStore,
    firestorePatchEntry: {
      key,
      entry: {
        exerciseId: key,
        completed: solvedIds.length >= totalItems && totalItems > 0,
        score: averagePercent,
        maxScore: 100,
        lastUpdated: nowIso,
      },
    },
  };
}

/**
 * Computes clean "Ø Ergebnis X%", "Richtig gelöst X / Y", and slim progress bar %
 * for every card using live dataset counts + local state + optional Firestore progressMap.
 */
export function computeDeutschGamesMetricsMap(
  localStore: DeutschGamesProgressStore,
  firestoreProgressMap?: Record<string, ExerciseProgress> | null,
  liveCounts?: Partial<Record<DeutschGameId, number>>
): Record<DeutschGameId, DeutschGameCardMetrics> {
  const catalog = buildDeutschGamesCatalog(liveCounts);
  const result = {} as Record<DeutschGameId, DeutschGameCardMetrics>;

  for (const spec of catalog) {
    const local = localStore[spec.id];
    const fsEntry = firestoreProgressMap?.[buildDeutschGameFirestoreKey(spec.id)];

    const localSolved = local ? Math.min(spec.totalItems, local.solvedIds.length) : 0;
    const fsSolved =
      fsEntry?.completed
        ? spec.totalItems
        : fsEntry && fsEntry.score > 0
          ? Math.min(spec.totalItems, Math.max(1, Math.round((fsEntry.score / 100) * spec.totalItems)))
          : 0;

    const solvedCount = Math.max(localSolved, fsSolved);

    const localAvg =
      local && local.attempts > 0
        ? Math.round((local.correctAttempts / local.attempts) * 100)
        : null;
    const fsAvg = typeof fsEntry?.score === 'number' ? Math.round(fsEntry.score) : null;

    const averagePercent =
      localAvg !== null
        ? Math.min(100, Math.max(0, localAvg))
        : fsAvg !== null
          ? Math.min(100, Math.max(0, fsAvg))
          : 0;

    const progressPercent =
      spec.totalItems > 0
        ? Math.min(100, Math.max(0, Math.round((solvedCount / spec.totalItems) * 100)))
        : 0;

    result[spec.id] = {
      gameId: spec.id,
      averagePercent,
      solvedCount,
      totalItems: spec.totalItems,
      progressPercent,
    };
  }

  return result;
}
