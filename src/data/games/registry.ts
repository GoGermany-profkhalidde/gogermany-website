import type { PastelCardThemeId } from '../../utils/deutschGamesLogic';
import { GAMES_DATA, getRealGameCounts } from '../gamesData';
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
    themeId: 'mint',
    defaultMode: 'quiz',
    supportedModes: ['quiz', 'memory', 'artikel'],
    starterCount: GAMES_DATA['pflege-ausbildung'].length,
  },
];

const levelIndexCache = new Map<DeutschGameId, Map<GameCefrLevel, AnyGameEntry[]>>();

export function getInitialGameCounts(): Record<DeutschGameId, number> {
  return getRealGameCounts();
}

export function formatGameCountPill(count: number, unitLabelDe: string): string {
  const formattedNumber = new Intl.NumberFormat('de-DE').format(Math.max(0, count));
  return `${formattedNumber} ${unitLabelDe}`;
}

export async function loadGameDataset<K extends DeutschGameId>(
  gameId: K
): Promise<GameEntryTypeMap[K][]> {
  return GAMES_DATA[gameId];
}

export function getCachedLevelIndex<K extends DeutschGameId>(
  gameId: K,
  entries: readonly GameEntryTypeMap[K][]
): Map<GameCefrLevel, GameEntryTypeMap[K][]> {
  const cached = levelIndexCache.get(gameId);
  if (cached && (GAMES_DATA[gameId] as unknown) === (entries as unknown)) {
    return cached as Map<GameCefrLevel, GameEntryTypeMap[K][]>;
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
  if ((GAMES_DATA[gameId] as unknown) === (entries as unknown)) {
    levelIndexCache.set(gameId, idx as Map<GameCefrLevel, AnyGameEntry[]>);
  }
  return idx;
}

export async function loadAllGameCounts(): Promise<Record<DeutschGameId, number>> {
  return getRealGameCounts();
}

export function clearGameDatasetCache(): void {
  levelIndexCache.clear();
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
