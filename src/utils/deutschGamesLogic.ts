import {
  ANTONYME_ITEMS,
  ARTIKEL_ITEMS,
  HOERVERSTEHEN_GAME_ITEMS,
  PARAPHRASE_MEMORY_ITEMS,
  PFLEGE_AUSBILDUNG_ITEMS,
  REDEWENDUNGEN_ITEMS,
  SATZBAU_ITEMS,
  SYNONYME_ITEMS,
  VERBEN_PRAEPOSITIONEN_ITEMS,
  WOERTER_BILDER_ITEMS,
  WORTSCHATZ_ITEMS,
  type DeutschGameId,
} from '../data/deutschGamesData';
import type { ExerciseProgress } from '../types/exam';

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
  totalItems: number;
  countPillDe: string;
  themeId: PastelCardThemeId;
}

export const DEUTSCH_GAMES_CATALOG: readonly DeutschGameCardSpec[] = [
  {
    id: 'wortschatz',
    titleDe: 'Wortschatz',
    titleAr: 'المفردات',
    levelBadge: 'A2–B1',
    totalItems: WORTSCHATZ_ITEMS.length,
    countPillDe: `${WORTSCHATZ_ITEMS.length} Wörter`,
    themeId: 'peach',
  },
  {
    id: 'artikel',
    titleDe: 'Artikel',
    titleAr: 'أدوات التعريف',
    levelBadge: 'A2–B1',
    totalItems: ARTIKEL_ITEMS.length,
    countPillDe: `${ARTIKEL_ITEMS.length} Nomen`,
    themeId: 'sky',
  },
  {
    id: 'verben-praepositionen',
    titleDe: 'Verben mit Präpositionen',
    titleAr: 'الأفعال مع حروف الجر',
    levelBadge: 'B1–B2',
    totalItems: VERBEN_PRAEPOSITIONEN_ITEMS.length,
    countPillDe: `${VERBEN_PRAEPOSITIONEN_ITEMS.length} Übungen`,
    themeId: 'purple',
  },
  {
    id: 'synonyme',
    titleDe: 'Synonyme',
    titleAr: 'المرادفات',
    levelBadge: 'A2–B1',
    totalItems: SYNONYME_ITEMS.length,
    countPillDe: `${SYNONYME_ITEMS.length} Paare`,
    themeId: 'mint',
  },
  {
    id: 'antonyme',
    titleDe: 'Antonyme',
    titleAr: 'الأضداد',
    levelBadge: 'A2–B1',
    totalItems: ANTONYME_ITEMS.length,
    countPillDe: `${ANTONYME_ITEMS.length} Paare`,
    themeId: 'amber',
  },
  {
    id: 'satzbau',
    titleDe: 'Satzbau',
    titleAr: 'تركيب الجملة',
    levelBadge: 'B1–B2',
    totalItems: SATZBAU_ITEMS.length,
    countPillDe: `${SATZBAU_ITEMS.length} Sätze`,
    themeId: 'purple',
  },
  {
    id: 'paraphrase-memory',
    titleDe: 'Paraphrase Memory',
    titleAr: 'ذاكرة إعادة الصياغة',
    levelBadge: 'B1',
    totalItems: PARAPHRASE_MEMORY_ITEMS.length,
    countPillDe: `${PARAPHRASE_MEMORY_ITEMS.length} Paare`,
    themeId: 'mint',
  },
  {
    id: 'hoerverstehen',
    titleDe: 'Hörverstehen',
    titleAr: 'فهم المسموع',
    levelBadge: 'B1',
    totalItems: HOERVERSTEHEN_GAME_ITEMS.length,
    countPillDe: `${HOERVERSTEHEN_GAME_ITEMS.length} Audios`,
    themeId: 'sky',
  },
  {
    id: 'woerter-bilder',
    titleDe: 'Wörter anhand von Bildern',
    titleAr: 'كلمات بالصور',
    levelBadge: 'A1–A2',
    totalItems: WOERTER_BILDER_ITEMS.length,
    countPillDe: `${WOERTER_BILDER_ITEMS.length} Bilder`,
    themeId: 'amber',
  },
  {
    id: 'redewendungen',
    titleDe: 'Redewendungen',
    titleAr: 'تعابير مجازية',
    levelBadge: 'B2',
    totalItems: REDEWENDUNGEN_ITEMS.length,
    countPillDe: `${REDEWENDUNGEN_ITEMS.length} Ausdrücke`,
    themeId: 'peach',
  },
  {
    id: 'pflege-ausbildung',
    titleDe: 'Wortschatz Pflege / Ausbildung',
    titleAr: 'مفردات التمريض والتكوين المهني',
    levelBadge: 'B1–B2',
    totalItems: PFLEGE_AUSBILDUNG_ITEMS.length,
    countPillDe: `${PFLEGE_AUSBILDUNG_ITEMS.length} Begriffe`,
    themeId: 'mint',
  },
];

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
 * the updated local store + Firestore progressMap patch entry.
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
 * for every card, merging local browser state with optional Firestore progressMap.
 */
export function computeDeutschGamesMetricsMap(
  localStore: DeutschGamesProgressStore,
  firestoreProgressMap?: Record<string, ExerciseProgress> | null
): Record<DeutschGameId, DeutschGameCardMetrics> {
  const result = {} as Record<DeutschGameId, DeutschGameCardMetrics>;

  for (const spec of DEUTSCH_GAMES_CATALOG) {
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
