import { OESD_B1_HOEREN_155_CATALOG } from '../data/oesdB1Hoeren155Catalog.ts';
import { OESD_B1_LESEN_154_CATALOG } from '../data/oesdB1Lesen154Catalog.ts';
import {
  OESD_B1_MODULES,
  OESD_B1_THEMEN_CATALOG,
} from '../data/oesdB1ThemenCatalog.ts';
import type {
  OesdB1CompletionMap,
  OesdB1GeneratedWorksheet,
  OesdB1ModuleId,
  OesdB1ModuleMeta,
  OesdB1PartFilter,
  OesdB1PartFilterCounts,
  OesdB1PartKey,
  OesdB1StatusFilter,
  OesdB1TopicCard,
  OesdB1TopicSeed,
  OesdB1WorksheetTaskType,
} from '../types/oesdB1Library.ts';
import { getCanonicalExerciseImagePath } from './exerciseImageLogic';

export const OESD_B1_PART_LABELS: Record<OesdB1PartKey, string> = {
  teil1: 'Teil 1',
  teil2: 'Teil 2',
  teil3: 'Teil 3',
  teil4: 'Teil 4',
  teil5: 'Teil 5',
};

export const OESD_B1_STATUS_FILTER_OPTIONS: readonly {
  id: OesdB1StatusFilter;
  labelDe: string;
}[] = [
  { id: 'all', labelDe: 'Alle' },
  { id: 'not_started', labelDe: 'Noch nicht begonnen' },
  { id: 'completed', labelDe: 'Erledigt' },
] as const;

export function getOesdB1CompletionKey(moduleId: OesdB1ModuleId, topicId: string): string {
  return `${moduleId}:${topicId}`;
}

export function getOesdB1ModuleMeta(moduleId: OesdB1ModuleId): OesdB1ModuleMeta {
  const found = OESD_B1_MODULES.find((item) => item.id === moduleId);
  return found ?? OESD_B1_MODULES[0];
}

/**
 * Returns the complete local catalog for the selected ÖSD B1 module:
 * - Lesen: 154 exam-like training sets across 5 parts (41 + 47 + 20 + 23 + 23)
 * - Hören: 155 exam-like training sets across 4 parts (50 + 42 + 40 + 23)
 * - Schreiben / Sprechen: 82 training sets across 4 parts
 */
export function getOesdB1CatalogForModule(
  moduleId: OesdB1ModuleId
): readonly OesdB1TopicSeed[] {
  if (moduleId === 'lesen') {
    return OESD_B1_LESEN_154_CATALOG;
  }
  if (moduleId === 'hoeren') {
    return OESD_B1_HOEREN_155_CATALOG;
  }
  return OESD_B1_THEMEN_CATALOG;
}

export function getOesdB1PartFilterCounts(
  topics: readonly OesdB1TopicSeed[] = OESD_B1_LESEN_154_CATALOG
): OesdB1PartFilterCounts {
  const counts: OesdB1PartFilterCounts = {
    all: topics.length,
    teil1: 0,
    teil2: 0,
    teil3: 0,
    teil4: 0,
    teil5: 0,
  };
  for (const topic of topics) {
    counts[topic.part] += 1;
  }
  return counts;
}

/**
 * Returns all topic cards for the selected ÖSD B1 module in exact catalog order:
 * - Lesen: 154 training sets across Teil 1–5
 * - Hören / Schreiben / Sprechen: 82 training sets across Teil 1–4
 * All sets are unlocked locally without login or server dependency.
 */
export function getOesdB1ModuleCards(
  moduleId: OesdB1ModuleId,
  _hasFullAccess: boolean,
  completionMap: OesdB1CompletionMap = {},
  topics?: readonly OesdB1TopicSeed[]
): OesdB1TopicCard[] {
  const resolvedTopics = topics ?? getOesdB1CatalogForModule(moduleId);
  const moduleMeta = getOesdB1ModuleMeta(moduleId);

  return resolvedTopics.map<OesdB1TopicCard>((seed) => {
    const isFreeSample = seed.partIndex === 1;
    const partFormat = moduleMeta.partFormats[seed.part] ?? moduleMeta.partFormats.teil1;
    const completion = completionMap[getOesdB1CompletionKey(moduleId, seed.id)];
    const image =
      seed.image ??
      getCanonicalExerciseImagePath(
        seed.id,
        seed.titleDe,
        `${seed.categoryDe} ${seed.keywords.join(' ')}`,
        moduleId
      );
    return {
      ...seed,
      displayCode: seed.displayCode ?? `${seed.partNumber}.${seed.partIndex}`,
      image,
      module: moduleId,
      partLabelDe: OESD_B1_PART_LABELS[seed.part],
      taskFormatDe: partFormat.shortFormatDe,
      durationHintMin: partFormat.durationHintMin,
      isFreeSample,
      showGoGermanyBadge: !isFreeSample,
      isUnlocked: true,
      completion,
    };
  });
}

export function filterOesdB1Cards(
  cards: readonly OesdB1TopicCard[],
  partFilter: OesdB1PartFilter,
  searchQuery: string,
  statusFilter: OesdB1StatusFilter = 'all',
  topicFilter: string = 'all'
): OesdB1TopicCard[] {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  return cards.filter((card) => {
    if (partFilter !== 'all' && card.part !== partFilter) {
      return false;
    }

    if (topicFilter !== 'all' && card.categoryDe !== topicFilter) {
      return false;
    }

    const isCompleted = Boolean(card.completion);
    const pct = card.completion?.percent ?? 0;

    if (statusFilter === 'completed' && !isCompleted) {
      return false;
    }
    if ((statusFilter === 'not_started' || statusFilter === 'not-started') && isCompleted) {
      return false;
    }
    if (statusFilter === 'in-progress' && (!isCompleted || pct >= 80)) {
      return false;
    }
    if (statusFilter === 'mastered' && (!isCompleted || pct < 80)) {
      return false;
    }

    if (!normalizedQuery) {
      return true;
    }

    const haystack = [
      card.id,
      card.displayCode ?? '',
      String(card.number),
      `#${card.number}`,
      String(card.partIndex),
      `set ${card.partIndex}`,
      card.partLabelDe,
      card.titleDe,
      card.titleAr,
      card.categoryDe,
      card.focusDe,
      card.taskFormatDe,
      ...card.keywords,
    ]
      .join(' ')
      .toLowerCase();

    return haystack.includes(normalizedQuery);
  });
}

export function getOesdB1FilterBarItems(
  counts: OesdB1PartFilterCounts = getOesdB1PartFilterCounts()
): readonly { id: OesdB1PartFilter; labelDe: string; count: number }[] {
  const base: { id: OesdB1PartFilter; labelDe: string; count: number }[] = [
    { id: 'all', labelDe: `Alle Teile (${counts.all})`, count: counts.all },
    { id: 'teil1', labelDe: `Teil 1 (${counts.teil1})`, count: counts.teil1 },
    { id: 'teil2', labelDe: `Teil 2 (${counts.teil2})`, count: counts.teil2 },
    { id: 'teil3', labelDe: `Teil 3 (${counts.teil3})`, count: counts.teil3 },
    { id: 'teil4', labelDe: `Teil 4 (${counts.teil4})`, count: counts.teil4 },
  ];
  if (counts.teil5 > 0) {
    base.push({ id: 'teil5', labelDe: `Teil 5 (${counts.teil5})`, count: counts.teil5 });
  }
  return base;
}

export function isValidOesdB1Module(value: string): value is OesdB1ModuleId {
  return value === 'lesen' || value === 'hoeren' || value === 'schreiben' || value === 'sprechen';
}

export function isValidOesdB1Part(value: string): value is OesdB1PartKey {
  return (
    value === 'teil1' ||
    value === 'teil2' ||
    value === 'teil3' ||
    value === 'teil4' ||
    value === 'teil5'
  );
}

export function checkOesdB1AnswerMatch(
  selectedOption: string | undefined,
  correctAnswer: string,
  taskType: OesdB1WorksheetTaskType
): boolean {
  if (!selectedOption || !correctAnswer) return false;
  const userNorm = selectedOption.trim().toLowerCase();
  const corrNorm = correctAnswer.trim().toLowerCase();

  if (userNorm === corrNorm) return true;

  if (taskType === 'richtig_falsch') {
    const u = userNorm.startsWith('r') ? 'richtig' : userNorm.startsWith('f') ? 'falsch' : userNorm;
    const c = corrNorm.startsWith('r') ? 'richtig' : corrNorm.startsWith('f') ? 'falsch' : corrNorm;
    return u === c;
  }

  if (taskType === 'ja_nein') {
    const u = userNorm.startsWith('ja') ? 'ja' : userNorm.startsWith('nein') ? 'nein' : userNorm;
    const c = corrNorm.startsWith('ja') ? 'ja' : corrNorm.startsWith('nein') ? 'nein' : corrNorm;
    return u === c;
  }

  if (taskType === 'multiple_choice') {
    const uLetter = userNorm.match(/^([a-c])\s*[).:\-]?/)?.[1];
    const cLetter = corrNorm.match(/^([a-c])\s*[).:\-]?/)?.[1];
    if (uLetter && cLetter) return uLetter === cLetter;
    return corrNorm.includes(userNorm) || userNorm.includes(corrNorm);
  }

  if (taskType === 'zuordnung') {
    const extractLetter = (s: string) =>
      s.replace(/^anzeige\s+/i, '').trim().match(/^([a-h]|0)\b/i)?.[1]?.toLowerCase() ?? s;
    return extractLetter(userNorm) === extractLetter(corrNorm);
  }

  return false;
}

export function validateOesdB1WorksheetShape(
  candidate: unknown
): candidate is OesdB1GeneratedWorksheet {
  if (!candidate || typeof candidate !== 'object') return false;
  const w = candidate as Partial<OesdB1GeneratedWorksheet>;
  return (
    typeof w.worksheetId === 'string' &&
    w.worksheetId.length > 0 &&
    typeof w.topicTitleDe === 'string' &&
    w.topicTitleDe.length > 0 &&
    typeof w.instructionsDe === 'string' &&
    w.instructionsDe.length > 0 &&
    Array.isArray(w.tasks) &&
    w.tasks.length > 0 &&
    Boolean(w.solutionSheet) &&
    Array.isArray(w.solutionSheet?.answers) &&
    w.solutionSheet.answers.length > 0
  );
}
