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
    titleDe: 'A1 · Anfänger',
    titleAr: 'A1 · مبتدئ',
    subtitleDe: 'Anfänger',
    subtitleAr: 'المستوى التأسيسي',
    infoDe: 'Grundlagen, erste Sätze, Grammatik, Wortschatz & Start-Prüfungen',
    infoAr: 'الأساسيات، الجمل الأولى، القواعد، المفردات وامتحانات البداية',
    hasDedicatedTelcSimulator: false,
  },
  {
    level: 'A2',
    titleDe: 'A2 · Grundstufe',
    titleAr: 'A2 · أساسي',
    subtitleDe: 'Grundstufe',
    subtitleAr: 'مستوى الأساسيات',
    infoDe: 'Alltag, Berufseinstieg, Grammatik, Hören, Lesen & Prüfungen',
    infoAr: 'الحياة اليومية، بداية العمل، القواعد، الاستماع، القراءة والامتحانات',
    hasDedicatedTelcSimulator: false,
  },
  {
    level: 'B1',
    titleDe: 'B1 · Mittelstufe',
    titleAr: 'B1 · متوسط',
    subtitleDe: 'Mittelstufe',
    subtitleAr: 'المستوى المتوسط',
    infoDe: 'telc B1, Goethe & ÖSD, Sprachbausteine, Briefe & Grammatik',
    infoAr: 'telc B1 و Goethe و ÖSD، القواعد، الرسائل وتمارين الشهادة',
    hasDedicatedTelcSimulator: true,
  },
  {
    level: 'B2',
    titleDe: 'B2 · Beruf & Studium',
    titleAr: 'B2 · عمل ودراسة',
    subtitleDe: 'Beruf & Studium',
    subtitleAr: 'المهنة والدراسة',
    infoDe: 'telc B2, Goethe & ÖSD, Modelltests, Bewerbung & Ausbildung',
    infoAr: 'telc B2 و Goethe و ÖSD، نماذج امتحانات كاملة، التقديم والتكوين المهني',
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
