import { ALL_FULL_SIMULATIONS, BUILT_IN_EXAMS } from '../data/examCenter/examsLibrary';
import { getFormatsForLevel } from '../data/examCenter/formatsCatalog';
import { GRAMMAR_WORKSHEET_TOPICS } from '../data/grammarWorksheets/grammarTopicsData';
import { BUILT_IN_TELC_ARCHIVE_TOPICS } from '../data/telcArchive';
import { BUILT_IN_TELC_EXAMS } from '../data/telcSimulator';
import { TELC_LISTENING_TASKS } from '../data/telcSimulator/telcListeningData';
import type { Exercise, ExerciseProgress } from '../types/exam';
import { computeLevelStats } from './examLogic';

export type LevelStats = ReturnType<typeof computeLevelStats>;

export type EntryHubLevel = 'A1' | 'A2' | 'B1' | 'B2';

export interface EntryLevelTileSpec {
  level: EntryHubLevel;
  titleDe: string;
  titleAr: string;
  subtitleDe: string;
  subtitleAr: string;
  infoDe: string;
  infoAr: string;
  hasDedicatedTelcSimulator: boolean;
}

export const ENTRY_LEVEL_TILES: EntryLevelTileSpec[] = [
  {
    level: 'A1',
    titleDe: 'A1 · Start',
    titleAr: 'A1 · البداية',
    subtitleDe: 'Start',
    subtitleAr: 'البداية',
    infoDe: 'Erste Schritte & Grundlagen',
    infoAr: 'الخطوات الأولى والأساسيات',
    hasDedicatedTelcSimulator: false,
  },
  {
    level: 'A2',
    titleDe: 'A2 · Alltag',
    titleAr: 'A2 · الحياة اليومية',
    subtitleDe: 'Alltag',
    subtitleAr: 'الحياة اليومية',
    infoDe: 'Sätze, Alltag & Beruf',
    infoAr: 'الجمل، الحياة اليومية والعمل',
    hasDedicatedTelcSimulator: false,
  },
  {
    level: 'B1',
    titleDe: 'B1 · Zertifikat',
    titleAr: 'B1 · الشهادة',
    subtitleDe: 'Zertifikat',
    subtitleAr: 'الشهادة',
    infoDe: 'telc B1 & Mittelstufe',
    infoAr: 'telc B1 والمستوى المتوسط',
    hasDedicatedTelcSimulator: true,
  },
  {
    level: 'B2',
    titleDe: 'B2 · Beruf & Prüfung',
    titleAr: 'B2 · العمل والامتحان',
    subtitleDe: 'Beruf & Prüfung',
    subtitleAr: 'العمل والامتحان',
    infoDe: 'telc B2 & Ausbildung',
    infoAr: 'telc B2 والتكوين المهني',
    hasDedicatedTelcSimulator: true,
  },
];

export interface LevelHubContentCounts {
  level: EntryHubLevel;
  tile: EntryLevelTileSpec;
  exerciseStats: LevelStats;
  telcFormatsCount: number;
  telcExamCenterTestsCount: number;
  telcSimulatorTestsCount: number;
  telcArchiveTopicsCount: number;
  telcListeningTasksCount: number;
  goetheFormatsCount: number;
  goetheTestsCount: number;
  oesdFormatsCount: number;
  oesdTestsCount: number;
  fullSimulationsCount: number;
  grammarTopicsCount: number;
  grammarTopicTitles: string[];
}

export function isEntryHubLevel(value: string | null | undefined): value is EntryHubLevel {
  return value === 'A1' || value === 'A2' || value === 'B1' || value === 'B2';
}

export function getEntryLevelTile(level: EntryHubLevel): EntryLevelTileSpec {
  return ENTRY_LEVEL_TILES.find((item) => item.level === level) ?? ENTRY_LEVEL_TILES[0];
}

export function buildLevelHubSummary(
  level: EntryHubLevel,
  exercises: Exercise[],
  progressMap: Record<string, ExerciseProgress>
): LevelHubContentCounts {
  const tile = getEntryLevelTile(level);
  const exerciseStats = computeLevelStats(exercises, progressMap, level);

  const telcFormats = getFormatsForLevel(level, 'telc');
  const goetheFormats = getFormatsForLevel(level, 'goethe');
  const oesdFormats = getFormatsForLevel(level, 'oesd');

  const telcExamCenterTests = BUILT_IN_EXAMS.filter(
    (e) => e.level === level && e.provider === 'telc'
  );
  const goetheTests = BUILT_IN_EXAMS.filter(
    (e) => e.level === level && e.provider === 'goethe'
  );
  const oesdTests = BUILT_IN_EXAMS.filter(
    (e) => e.level === level && e.provider === 'oesd'
  );
  const fullSimulations = ALL_FULL_SIMULATIONS.filter((e) => e.level === level);

  const telcSimulatorTests =
    level === 'B1' || level === 'B2'
      ? BUILT_IN_TELC_EXAMS.filter((e) => e.level === level)
      : [];
  const telcArchiveTopics =
    level === 'B1' || level === 'B2'
      ? BUILT_IN_TELC_ARCHIVE_TOPICS.filter((t) => t.level === level)
      : [];
  const telcListeningTasks =
    level === 'B1' || level === 'B2'
      ? TELC_LISTENING_TASKS.filter((t) => t.level === level)
      : [];

  const grammarTopics = GRAMMAR_WORKSHEET_TOPICS.filter((t) => t.level === level);

  return {
    level,
    tile,
    exerciseStats,
    telcFormatsCount: telcFormats.length,
    telcExamCenterTestsCount: telcExamCenterTests.length,
    telcSimulatorTestsCount: telcSimulatorTests.length,
    telcArchiveTopicsCount: telcArchiveTopics.length,
    telcListeningTasksCount: telcListeningTasks.length,
    goetheFormatsCount: goetheFormats.length,
    goetheTestsCount: goetheTests.length,
    oesdFormatsCount: oesdFormats.length,
    oesdTestsCount: oesdTests.length,
    fullSimulationsCount: fullSimulations.length,
    grammarTopicsCount: grammarTopics.length,
    grammarTopicTitles: grammarTopics.map((t) => t.title),
  };
}
