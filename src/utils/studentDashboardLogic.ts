import type { Exercise, ExerciseProgress } from '../types/exam';
import type { EntryHubLevel } from './levelHubCatalog';

export type DashboardLevel = 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';

export const DASHBOARD_PRIMARY_LEVELS: EntryHubLevel[] = ['A1', 'A2', 'B1', 'B2'];
export const DASHBOARD_ALL_LEVELS: DashboardLevel[] = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

export type RoadmapStationId = 'words' | 'grammar' | 'reading' | 'listening';
export type SkillChecklistId = 'lesen' | 'hoeren' | 'schreiben' | 'sprechen';

export interface RoadmapStation {
  id: RoadmapStationId;
  index: number;
  titleDe: string;
  titleAr: string;
  shortLabelDe: string;
  completed: boolean;
  isCurrent: boolean;
  freeForGuest: boolean;
}

export interface OverallProgressMetrics {
  vocabPercent: number;
  vocabDone: number;
  vocabTarget: number;
  grammarPercent: number;
  grammarDone: number;
  grammarTarget: number;
  examsPercent: number;
  examsDone: number;
  examsTotal: number;
}

export interface CalendarDayCell {
  isoDate: string;
  dayOfMonth: number;
  weekdayShort: string;
  isToday: boolean;
  isActive: boolean;
}

export interface PassChanceSummary {
  isCalculated: boolean;
  percent: number | null;
  remainingStations: number;
  totalMilestoneStations: number;
  headlineDe: string;
  sublineDe: string;
}

export interface SkillChecklistItem {
  id: SkillChecklistId;
  labelDe: string;
  labelAr: string;
  completed: boolean;
  actionLabelDe: string;
}

export type DashboardProviderStoreValue = 'all' | 'telc' | 'goethe' | 'oesd';

const VALID_PROVIDER_VALUES: DashboardProviderStoreValue[] = [
  'all',
  'telc',
  'goethe',
  'oesd',
];

export interface DashboardActivityStore {
  completedStations: Partial<Record<DashboardLevel, RoadmapStationId[]>>;
  activeDates: string[]; // YYYY-MM-DD
  lastLevel?: DashboardLevel;
  lastProvider?: DashboardProviderStoreValue;
}

export interface StudentDashboardSnapshot {
  level: DashboardLevel;
  stations: RoadmapStation[];
  completedStationsCount: number;
  totalStationsCount: number;
  nextStation: RoadmapStation;
  overall: OverallProgressMetrics;
  calendarDays: CalendarDayCell[];
  activeDaysIn14: number;
  passChance: PassChanceSummary;
  skillsChecklist: SkillChecklistItem[];
}

const WEEKDAYS_DE = ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'];

export function toLocalIsoDate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getDashboardStorageKey(userId?: string | null): string {
  const scope = userId && userId.trim().length > 0 ? userId.trim() : 'guest';
  return `gogermany-student-dashboard-v1:${scope}`;
}

export function loadDashboardStore(userId?: string | null): DashboardActivityStore {
  if (typeof window === 'undefined') {
    return { completedStations: {}, activeDates: [] };
  }
  try {
    const raw = window.localStorage.getItem(getDashboardStorageKey(userId));
    if (!raw) return { completedStations: {}, activeDates: [] };
    const parsed = JSON.parse(raw) as Partial<DashboardActivityStore>;
    return {
      completedStations:
        parsed.completedStations && typeof parsed.completedStations === 'object'
          ? parsed.completedStations
          : {},
      activeDates: Array.isArray(parsed.activeDates)
        ? parsed.activeDates.filter((d): d is string => typeof d === 'string')
        : [],
      lastLevel:
        parsed.lastLevel && DASHBOARD_ALL_LEVELS.includes(parsed.lastLevel)
          ? parsed.lastLevel
          : undefined,
      lastProvider:
        parsed.lastProvider && VALID_PROVIDER_VALUES.includes(parsed.lastProvider)
          ? parsed.lastProvider
          : undefined,
    };
  } catch {
    return { completedStations: {}, activeDates: [] };
  }
}

export function saveDashboardStore(
  userId: string | null | undefined,
  store: DashboardActivityStore
): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(getDashboardStorageKey(userId), JSON.stringify(store));
  } catch {
    // Ignore storage quota errors
  }
}

export function recordDashboardActivity(
  store: DashboardActivityStore,
  level: DashboardLevel,
  stationId?: RoadmapStationId,
  today: Date = new Date()
): DashboardActivityStore {
  const todayIso = toLocalIsoDate(today);
  const nextDates = store.activeDates.includes(todayIso)
    ? store.activeDates
    : [...store.activeDates, todayIso].slice(-60);

  const prevStations = store.completedStations[level] ?? [];
  const nextStations =
    stationId && !prevStations.includes(stationId)
      ? [...prevStations, stationId]
      : prevStations;

  return {
    ...store,
    lastLevel: level,
    activeDates: nextDates,
    completedStations: {
      ...store.completedStations,
      [level]: nextStations,
    },
  };
}

export function build14DayCalendar(
  activeDates: string[],
  today: Date = new Date()
): CalendarDayCell[] {
  const activeSet = new Set(activeDates);
  const cells: CalendarDayCell[] = [];
  const base = new Date(today.getFullYear(), today.getMonth(), today.getDate());

  for (let offset = 13; offset >= 0; offset -= 1) {
    const d = new Date(base);
    d.setDate(base.getDate() - offset);
    const iso = toLocalIsoDate(d);
    cells.push({
      isoDate: iso,
      dayOfMonth: d.getDate(),
      weekdayShort: WEEKDAYS_DE[d.getDay()],
      isToday: offset === 0,
      isActive: activeSet.has(iso),
    });
  }

  return cells;
}

export function buildStudentDashboardSnapshot(params: {
  level: DashboardLevel;
  exercises: Exercise[];
  progressMap: Record<string, ExerciseProgress>;
  vocabMasteryCount?: number;
  store: DashboardActivityStore;
  today?: Date;
}): StudentDashboardSnapshot {
  const {
    level,
    exercises,
    progressMap,
    vocabMasteryCount = 0,
    store,
    today = new Date(),
  } = params;

  const levelExercises = exercises.filter((e) => e.level === level);
  const completedIds = new Set(
    Object.values(progressMap)
      .filter((p) => p.completed)
      .map((p) => p.exerciseId)
  );

  const levelCompletedExercises = levelExercises.filter((e) => completedIds.has(e.id));
  const grammarCompletedCount = levelCompletedExercises.filter(
    (e) =>
      e.category === 'grammatik' ||
      e.category === 'sprachbausteine-1' ||
      e.category === 'sprachbausteine-2'
  ).length;
  const readingCompletedCount = levelCompletedExercises.filter(
    (e) =>
      e.category === 'lesen-1' ||
      e.category === 'lesen-2' ||
      e.category === 'lesen-3'
  ).length;
  const listeningCompletedCount = levelCompletedExercises.filter(
    (e) => e.category === 'hoeren'
  ).length;
  const writingCompletedCount = levelCompletedExercises.filter(
    (e) => e.category === 'schreiben'
  ).length;
  const speakingCompletedCount = levelCompletedExercises.filter(
    (e) => e.category === 'sprechen'
  ).length;

  const savedStations = new Set(store.completedStations[level] ?? []);
  const wordsDone = savedStations.has('words') || vocabMasteryCount >= 10;
  const grammarDone = savedStations.has('grammar') || grammarCompletedCount >= 1;
  const readingDone = savedStations.has('reading') || readingCompletedCount >= 1;
  const listeningDone = savedStations.has('listening') || listeningCompletedCount >= 1;

  const rawStations: Omit<RoadmapStation, 'isCurrent'>[] = [
    {
      id: 'words',
      index: 1,
      titleDe: '10 Wörter lernen',
      titleAr: 'تعلم 10 كلمات',
      shortLabelDe: 'Wörter',
      completed: wordsDone,
      freeForGuest: true,
    },
    {
      id: 'grammar',
      index: 2,
      titleDe: 'Grammatikübung lösen',
      titleAr: 'حل تمرين قواعد',
      shortLabelDe: 'Grammatik',
      completed: grammarDone,
      freeForGuest: true,
    },
    {
      id: 'reading',
      index: 3,
      titleDe: '1 Übung Lesen lösen',
      titleAr: 'حل تمرين قراءة',
      shortLabelDe: 'Lesen',
      completed: readingDone,
      freeForGuest: true,
    },
    {
      id: 'listening',
      index: 4,
      titleDe: '1 Übung Hören lösen',
      titleAr: 'حل تمرين استماع',
      shortLabelDe: 'Hören',
      completed: listeningDone,
      freeForGuest: true,
    },
  ];

  const firstIncompleteIdx = rawStations.findIndex((s) => !s.completed);
  const activeIdx = firstIncompleteIdx === -1 ? rawStations.length - 1 : firstIncompleteIdx;

  const stations: RoadmapStation[] = rawStations.map((s, idx) => ({
    ...s,
    isCurrent: idx === activeIdx && !s.completed,
  }));

  const completedStationsCount = stations.filter((s) => s.completed).length;
  const nextStation = stations[activeIdx];

  // Overall 3 progress cards
  const vocabTarget = 40;
  const vocabDone = Math.min(vocabTarget, vocabMasteryCount + (wordsDone ? 10 : 0));
  const vocabPercent = Math.min(100, Math.round((vocabDone / vocabTarget) * 100));

  const grammarExercisesTotal = Math.max(
    10,
    levelExercises.filter(
      (e) =>
        e.category === 'grammatik' ||
        e.category === 'sprachbausteine-1' ||
        e.category === 'sprachbausteine-2'
    ).length
  );
  const grammarEffectiveDone = Math.min(
    grammarExercisesTotal,
    grammarCompletedCount + (savedStations.has('grammar') && grammarCompletedCount === 0 ? 1 : 0)
  );
  const grammarPercent = Math.min(
    100,
    Math.round((grammarEffectiveDone / grammarExercisesTotal) * 100)
  );

  const examsTotal = Math.max(12, levelExercises.length);
  const examsDone = Math.min(
    examsTotal,
    levelCompletedExercises.length +
      (savedStations.has('reading') && readingCompletedCount === 0 ? 1 : 0) +
      (savedStations.has('listening') && listeningCompletedCount === 0 ? 1 : 0)
  );
  const examsPercent = Math.min(100, Math.round((examsDone / examsTotal) * 100));

  // 14-day calendar
  const calendarDays = build14DayCalendar(store.activeDates, today);
  const activeDaysIn14 = calendarDays.filter((c) => c.isActive).length;

  // Pass chance (Etappe 1 + Etappe 2 = 8 stations total; calculates once >= 4 stations/exercises done)
  const totalMilestoneStations = 8;
  const completedMilestoneUnits = Math.min(
    totalMilestoneStations,
    completedStationsCount + levelCompletedExercises.length
  );
  const remainingStations = Math.max(0, totalMilestoneStations - completedMilestoneUnits);
  const isCalculated = completedMilestoneUnits >= 4;

  const avgScorePct = (() => {
    const scores = levelCompletedExercises
      .map((e) => progressMap[e.id])
      .filter((p): p is ExerciseProgress => Boolean(p && p.maxScore > 0))
      .map((p) => (p.score / p.maxScore) * 100);
    if (scores.length === 0) return 72;
    return Math.round(scores.reduce((acc, v) => acc + v, 0) / scores.length);
  })();

  const calculatedPercent = isCalculated
    ? Math.min(98, Math.max(45, Math.round(avgScorePct * 0.7 + (completedMilestoneUnits / 8) * 30)))
    : null;

  const passChance: PassChanceSummary = isCalculated
    ? {
        isCalculated: true,
        percent: calculatedPercent,
        remainingStations,
        totalMilestoneStations,
        headlineDe: `${calculatedPercent} % Bestehenschance`,
        sublineDe:
          remainingStations > 0
            ? `Noch ${remainingStations} Stationen bis zur vollen Prüfungsreife.`
            : 'Stark! Du hast alle Etappen erfolgreich gemeistert.',
      }
    : {
        isCalculated: false,
        percent: null,
        remainingStations,
        totalMilestoneStations,
        headlineDe: `${remainingStations} Stationen übrig`,
        sublineDe:
          'Deine Chance wird berechnet, sobald du Etappe 2 abgeschlossen hast.',
      };

  const skillsChecklist: SkillChecklistItem[] = [
    {
      id: 'lesen',
      labelDe: 'Lesen',
      labelAr: 'القراءة',
      completed: readingDone,
      actionLabelDe: 'Lösen',
    },
    {
      id: 'hoeren',
      labelDe: 'Hören',
      labelAr: 'الاستماع',
      completed: listeningDone,
      actionLabelDe: 'Lösen',
    },
    {
      id: 'schreiben',
      labelDe: 'Schreiben',
      labelAr: 'الكتابة',
      completed: writingCompletedCount > 0,
      actionLabelDe: 'Lösen',
    },
    {
      id: 'sprechen',
      labelDe: 'Sprechen',
      labelAr: 'المحادثة',
      completed: speakingCompletedCount > 0,
      actionLabelDe: 'Lösen',
    },
  ];

  return {
    level,
    stations,
    completedStationsCount,
    totalStationsCount: stations.length,
    nextStation,
    overall: {
      vocabPercent,
      vocabDone,
      vocabTarget,
      grammarPercent,
      grammarDone: grammarEffectiveDone,
      grammarTarget: grammarExercisesTotal,
      examsPercent,
      examsDone,
      examsTotal,
    },
    calendarDays,
    activeDaysIn14,
    passChance,
    skillsChecklist,
  };
}
