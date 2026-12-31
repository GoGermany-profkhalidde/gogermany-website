import type { PastelCardThemeId } from '../../utils/deutschGamesLogic';
import {
  loadLocalCustomGamePools,
  mergeUniqueGameEntries,
  parseGamePoolInput,
  saveLocalCustomGamePools,
} from '../../utils/deutschGamesImportLogic';
import { GAMES_DATA } from '../gamesData';
import type {
  AnyGameEntry,
  DeutschGameId,
  DynamicGameMode,
  GameCefrLevel,
  GameEntryTypeMap,
} from './types';

export interface GameCategoryMeta {
  id: DeutschGameId;
  titleDe: string;
  titleAr: string;
  levelBadge: string;
  unitLabelDe: string;
  modeHintDe?: string;
  themeId: PastelCardThemeId;
  defaultMode: DynamicGameMode;
  supportedModes: readonly DynamicGameMode[];
  starterCount: number;
}

export const GAME_CATEGORIES_META: readonly GameCategoryMeta[] = [
  {
    id: 'wortschatz',
    titleDe: 'Wortschatz',
    titleAr: 'المفردات',
    levelBadge: 'A1–B2',
    unitLabelDe: 'Wörter',
    modeHintDe: 'inkl. Quiz-, Memory- & Artikel-Runden',
    themeId: 'peach',
    defaultMode: 'quiz',
    supportedModes: ['quiz', 'memory', 'artikel'],
    starterCount: GAMES_DATA.wortschatz.length,
  },
  {
    id: 'artikel',
    titleDe: 'Artikel',
    titleAr: 'أدوات التعريف',
    levelBadge: 'A1–B2',
    unitLabelDe: 'Nomen',
    modeHintDe: 'inkl. Schnell-, Quiz- & Memory-Runden',
    themeId: 'sky',
    defaultMode: 'artikel',
    supportedModes: ['artikel', 'quiz', 'memory'],
    starterCount: GAMES_DATA.artikel.length,
  },
  {
    id: 'verben-praepositionen',
    titleDe: 'Verben mit Präpositionen',
    titleAr: 'الأفعال مع حروف الجر',
    levelBadge: 'A2–B2',
    unitLabelDe: 'Übungen',
    modeHintDe: 'inkl. Quiz- & Memory-Runden',
    themeId: 'purple',
    defaultMode: 'quiz',
    supportedModes: ['quiz', 'memory'],
    starterCount: GAMES_DATA['verben-praepositionen'].length,
  },
  {
    id: 'synonyme',
    titleDe: 'Synonyme',
    titleAr: 'المرادفات',
    levelBadge: 'A2–B2',
    unitLabelDe: 'Paare',
    modeHintDe: 'inkl. Quiz- & Memory-Runden',
    themeId: 'mint',
    defaultMode: 'quiz',
    supportedModes: ['quiz', 'memory'],
    starterCount: GAMES_DATA.synonyme.length,
  },
  {
    id: 'antonyme',
    titleDe: 'Antonyme',
    titleAr: 'الأضداد',
    levelBadge: 'A2–B2',
    unitLabelDe: 'Paare',
    modeHintDe: 'inkl. Quiz- & Memory-Runden',
    themeId: 'amber',
    defaultMode: 'quiz',
    supportedModes: ['quiz', 'memory'],
    starterCount: GAMES_DATA.antonyme.length,
  },
  {
    id: 'satzbau',
    titleDe: 'Satzbau',
    titleAr: 'تركيب الجملة',
    levelBadge: 'A2–B2',
    unitLabelDe: 'Sätze',
    themeId: 'purple',
    defaultMode: 'satzbau',
    supportedModes: ['satzbau'],
    starterCount: GAMES_DATA.satzbau.length,
  },
  {
    id: 'paraphrase-memory',
    titleDe: 'Paraphrase Memory',
    titleAr: 'ذاكرة إعادة الصياغة',
    levelBadge: 'B1–B2',
    unitLabelDe: 'Paare',
    modeHintDe: 'inkl. Memory- & Quiz-Runden',
    themeId: 'mint',
    defaultMode: 'memory',
    supportedModes: ['memory', 'quiz'],
    starterCount: GAMES_DATA['paraphrase-memory'].length,
  },
  {
    id: 'hoerverstehen',
    titleDe: 'Hörverstehen',
    titleAr: 'فهم المسموع',
    levelBadge: 'A2–B2',
    unitLabelDe: 'Audios',
    themeId: 'sky',
    defaultMode: 'hoerverstehen',
    supportedModes: ['hoerverstehen'],
    starterCount: GAMES_DATA.hoerverstehen.length,
  },
  {
    id: 'woerter-bilder',
    titleDe: 'Wörter anhand von Bildern',
    titleAr: 'كلمات بالصور',
    levelBadge: 'A1–A2',
    unitLabelDe: 'Bilder',
    modeHintDe: 'inkl. Bild-, Artikel- & Memory-Runden',
    themeId: 'amber',
    defaultMode: 'bilder',
    supportedModes: ['bilder', 'artikel', 'memory'],
    starterCount: GAMES_DATA['woerter-bilder'].length,
  },
  {
    id: 'redewendungen',
    titleDe: 'Redewendungen',
    titleAr: 'تعابير مجازية',
    levelBadge: 'B1–B2',
    unitLabelDe: 'Ausdrücke',
    modeHintDe: 'inkl. Quiz- & Memory-Runden',
    themeId: 'peach',
    defaultMode: 'quiz',
    supportedModes: ['quiz', 'memory'],
    starterCount: GAMES_DATA.redewendungen.length,
  },
  {
    id: 'pflege-ausbildung',
    titleDe: 'Wortschatz Pflege / Ausbildung',
    titleAr: 'مفردات التمريض والتكوين المهني',
    levelBadge: 'A2–B2',
    unitLabelDe: 'Begriffe',
    modeHintDe: 'inkl. Quiz-, Memory- & Artikel-Runden',
    themeId: 'mint',
    defaultMode: 'quiz',
    supportedModes: ['quiz', 'memory', 'artikel'],
    starterCount: GAMES_DATA['pflege-ausbildung'].length,
  },
];

const mergedDatasetCache = new Map<DeutschGameId, AnyGameEntry[]>();
const levelIndexCache = new Map<
  DeutschGameId,
  { ref: readonly AnyGameEntry[]; index: Map<GameCefrLevel, AnyGameEntry[]> }
>();

export function formatGameNumber(count: number): string {
  return new Intl.NumberFormat('de-DE').format(Math.max(0, Math.floor(count)));
}

export function formatGameCountPill(count: number, unitLabelDe: string): string {
  return `${formatGameNumber(count)} ${unitLabelDe}`;
}

export function getMergedGameDataset<K extends DeutschGameId>(gameId: K): GameEntryTypeMap[K][] {
  const cached = mergedDatasetCache.get(gameId);
  if (cached) {
    return cached as GameEntryTypeMap[K][];
  }
  const customPools = loadLocalCustomGamePools();
  const merged = mergeUniqueGameEntries(gameId, GAMES_DATA[gameId], customPools[gameId]);
  mergedDatasetCache.set(gameId, merged);
  return merged;
}

export function getInitialGameCounts(): Record<DeutschGameId, number> {
  const counts = {} as Record<DeutschGameId, number>;
  for (const meta of GAME_CATEGORIES_META) {
    counts[meta.id] = getMergedGameDataset(meta.id).length;
  }
  return counts;
}

export function getCustomGameCounts(): Record<DeutschGameId, number> {
  const counts = {} as Record<DeutschGameId, number>;
  for (const meta of GAME_CATEGORIES_META) {
    counts[meta.id] = Math.max(0, getMergedGameDataset(meta.id).length - GAMES_DATA[meta.id].length);
  }
  return counts;
}

export async function loadGameDataset<K extends DeutschGameId>(
  gameId: K
): Promise<GameEntryTypeMap[K][]> {
  return getMergedGameDataset(gameId);
}

export function getCachedLevelIndex<K extends DeutschGameId>(
  gameId: K,
  entries: readonly GameEntryTypeMap[K][]
): Map<GameCefrLevel, GameEntryTypeMap[K][]> {
  const cached = levelIndexCache.get(gameId);
  if (cached && cached.ref === (entries as readonly AnyGameEntry[])) {
    return cached.index as Map<GameCefrLevel, GameEntryTypeMap[K][]>;
  }
  const idx = new Map<GameCefrLevel, GameEntryTypeMap[K][]>();
  for (const entry of entries) {
    const bucket = idx.get(entry.level);
    if (bucket) {
      bucket.push(entry);
    } else {
      idx.set(entry.level, [entry]);
    }
  }
  levelIndexCache.set(gameId, {
    ref: entries as readonly AnyGameEntry[],
    index: idx as Map<GameCefrLevel, AnyGameEntry[]>,
  });
  return idx;
}

export async function loadAllGameCounts(): Promise<Record<DeutschGameId, number>> {
  return getInitialGameCounts();
}

export function clearGameDatasetCache(gameId?: DeutschGameId): void {
  if (gameId) {
    mergedDatasetCache.delete(gameId);
    levelIndexCache.delete(gameId);
  } else {
    mergedDatasetCache.clear();
    levelIndexCache.clear();
  }
}

export interface CustomPoolImportSummary {
  addedCount: number;
  skippedRows: number;
  totalItems: number;
  format: 'json' | 'csv';
  allCounts: Record<DeutschGameId, number>;
  customCounts: Record<DeutschGameId, number>;
}

export function importCustomEntriesForGame<K extends DeutschGameId>(
  gameId: K,
  rawText: string
): CustomPoolImportSummary {
  const currentMerged = getMergedGameDataset(gameId);
  const parsed = parseGamePoolInput(gameId, rawText, currentMerged);

  if (parsed.entries.length > 0) {
    const customPools = loadLocalCustomGamePools();
    const existingCustom = (customPools[gameId] ?? []) as GameEntryTypeMap[K][];
    customPools[gameId] = [...existingCustom, ...parsed.entries] as never;
    saveLocalCustomGamePools(customPools);
    clearGameDatasetCache(gameId);
  }

  const allCounts = getInitialGameCounts();
  const customCounts = getCustomGameCounts();

  return {
    addedCount: parsed.entries.length,
    skippedRows: parsed.skippedRows,
    totalItems: allCounts[gameId],
    format: parsed.format,
    allCounts,
    customCounts,
  };
}

export function resetCustomEntriesForGame(gameId: DeutschGameId): {
  totalItems: number;
  allCounts: Record<DeutschGameId, number>;
  customCounts: Record<DeutschGameId, number>;
} {
  const customPools = loadLocalCustomGamePools();
  if (customPools[gameId]) {
    delete customPools[gameId];
    saveLocalCustomGamePools(customPools);
  }
  clearGameDatasetCache(gameId);
  const allCounts = getInitialGameCounts();
  const customCounts = getCustomGameCounts();
  return {
    totalItems: allCounts[gameId],
    allCounts,
    customCounts,
  };
}

export function parseDelimitedCsvToObjects(
  csvText: string,
  delimiter = ';'
): Record<string, string>[] {
  const lines = csvText
    .replace(/\r\n/g, '\n')
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line.length > 0);
  if (lines.length < 2) return [];

  const headers = lines[0].split(delimiter).map((h) => h.trim().replace(/^"|"$/g, ''));
  const rows: Record<string, string>[] = [];

  for (let i = 1; i < lines.length; i += 1) {
    const cols = lines[i].split(delimiter).map((c) => c.trim().replace(/^"|"$/g, ''));
    const row: Record<string, string> = {};
    headers.forEach((header, idx) => {
      if (header) {
        row[header] = cols[idx] ?? '';
      }
    });
    rows.push(row);
  }
  return rows;
}
