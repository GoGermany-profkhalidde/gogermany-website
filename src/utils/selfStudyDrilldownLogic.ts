import type { UserProfile } from '../types/account';
import type { LiveCefrLevel } from '../types/liveAiGenerator';

export type SelfStudyStage1TileKind = 'level' | 'ausbildung-studio';

export interface SelfStudyStage1LevelTile {
  kind: 'level';
  id: LiveCefrLevel;
  level: LiveCefrLevel;
  code: LiveCefrLevel;
  titleDe: string;
  titleAr: string;
  subtitleDe: string;
  ctaDe: string;
  testId: string;
}

export interface SelfStudyStage1CareerTile {
  kind: 'ausbildung-studio';
  id: 'ausbildung-studio';
  titleDe: string;
  titleAr: string;
  subtitleDe: string;
  ctaDe: string;
  testId: string;
}

export type SelfStudyStage1Tile =
  | SelfStudyStage1LevelTile
  | SelfStudyStage1CareerTile;

export type SelfStudyLevelAreaId =
  | 'grammatik'
  | 'wortschatz'
  | 'hoeren'
  | 'lesen'
  | 'schreiben'
  | 'sprechen'
  | 'pruefungstraining'
  | 'uebungsblaetter';

export interface SelfStudyLevelAreaTile {
  id: SelfStudyLevelAreaId;
  level: LiveCefrLevel;
  titleDe: string;
  titleAr: string;
  subtitleDe: string;
  ctaDe: string;
  testId: string;
}

const CORE_LEVEL_TILES: readonly SelfStudyStage1LevelTile[] = [
  {
    kind: 'level',
    id: 'A1',
    level: 'A1',
    code: 'A1',
    titleDe: 'A1 – Anfänger',
    titleAr: 'المبتدئون',
    subtitleDe: 'Erste Sätze, Grundgrammatik & Alltagswortschatz',
    ctaDe: 'Bereiche öffnen',
    testId: 'self-study-level-tile-A1',
  },
  {
    kind: 'level',
    id: 'A2',
    level: 'A2',
    code: 'A2',
    titleDe: 'A2 – Grundlagen',
    titleAr: 'الأساسيات',
    subtitleDe: 'Alltagssituationen, Gespräche & sichere Basis',
    ctaDe: 'Bereiche öffnen',
    testId: 'self-study-level-tile-A2',
  },
  {
    kind: 'level',
    id: 'B1',
    level: 'B1',
    code: 'B1',
    titleDe: 'B1 – Mittelstufe',
    titleAr: 'المستوى المتوسط',
    subtitleDe: 'Selbstständiges Deutsch & telc / Goethe / ÖSD B1',
    ctaDe: 'Bereiche öffnen',
    testId: 'self-study-level-tile-B1',
  },
  {
    kind: 'level',
    id: 'B2',
    level: 'B2',
    code: 'B2',
    titleDe: 'B2 – Gute Mittelstufe',
    titleAr: 'المتوسط المتقدم',
    subtitleDe: 'Beruf, Pflege, Studium & B2-Prüfungstraining',
    ctaDe: 'Bereiche öffnen',
    testId: 'self-study-level-tile-B2',
  },
];

const OPTIONAL_ADVANCED_LEVEL_TILES: Record<'C1' | 'C2', SelfStudyStage1LevelTile> = {
  C1: {
    kind: 'level',
    id: 'C1',
    level: 'C1',
    code: 'C1',
    titleDe: 'C1 – Fortgeschritten',
    titleAr: 'المستوى المتقدم',
    subtitleDe: 'Hochschule, Fachsprache & C1-Prüfungsvorbereitung',
    ctaDe: 'Bereiche öffnen',
    testId: 'self-study-level-tile-C1',
  },
  C2: {
    kind: 'level',
    id: 'C2',
    level: 'C2',
    code: 'C2',
    titleDe: 'C2 – Exzellenz',
    titleAr: 'مستوى الإتقان',
    subtitleDe: 'Präziser Ausdruck, Stilistik & C2-Kompetenz',
    ctaDe: 'Bereiche öffnen',
    testId: 'self-study-level-tile-C2',
  },
};

export const AUSBILDUNG_STUDIO_STAGE1_TILE: SelfStudyStage1CareerTile = {
  kind: 'ausbildung-studio',
  id: 'ausbildung-studio',
  titleDe: 'Ausbildung-Studio',
  titleAr: 'التكوين المهني والعمل في ألمانيا',
  subtitleDe: 'Berufe, offizielle Portale, Lebenslauf & Interview-Trainer',
  ctaDe: 'Studio öffnen',
  testId: 'self-study-ausbildung-studio-tile',
};

/**
 * Returns true if an optional advanced level (C1 or C2) is explicitly unlocked for the user.
 * Public visitors and students without explicit C1/C2 access see only A1–B2 + Ausbildung-Studio.
 */
export function isOptionalAdvancedLevelUnlocked(
  level: 'C1' | 'C2',
  currentUser: UserProfile | null | undefined
): boolean {
  if (!currentUser) return false;
  if (currentUser.role === 'admin' || currentUser.firebaseRole === 'dozent') {
    return true;
  }
  return Array.isArray(currentUser.allowedLevels)
    ? currentUser.allowedLevels.includes(level)
    : false;
}

/**
 * Stage 1 tiles for „Deutsch selber lernen“:
 * Always shows A1, A2, B1, B2 plus optional C1/C2 (only when unlocked)
 * and the equal-weight „Ausbildung-Studio“ tile directly beside the language levels.
 */
export function getSelfStudyStage1Tiles(
  currentUser: UserProfile | null | undefined
): SelfStudyStage1Tile[] {
  const tiles: SelfStudyStage1Tile[] = [...CORE_LEVEL_TILES];

  if (isOptionalAdvancedLevelUnlocked('C1', currentUser)) {
    tiles.push(OPTIONAL_ADVANCED_LEVEL_TILES.C1);
  }
  if (isOptionalAdvancedLevelUnlocked('C2', currentUser)) {
    tiles.push(OPTIONAL_ADVANCED_LEVEL_TILES.C2);
  }

  tiles.push(AUSBILDUNG_STUDIO_STAGE1_TILE);
  return tiles;
}

export function getSelfStudyLevelMeta(
  level: LiveCefrLevel
): SelfStudyStage1LevelTile {
  const core = CORE_LEVEL_TILES.find((item) => item.level === level);
  if (core) return core;
  if (level === 'C1') return OPTIONAL_ADVANCED_LEVEL_TILES.C1;
  return OPTIONAL_ADVANCED_LEVEL_TILES.C2;
}

/**
 * Stage 2 tiles for a chosen CEFR level (e.g. A1, A2, B1, B2).
 * Every tile is strictly scoped to `level` with zero mixing of other levels.
 */
export function getSelfStudyLevelAreas(
  level: LiveCefrLevel
): SelfStudyLevelAreaTile[] {
  const hasOralTelcExaminer = level === 'B1' || level === 'B2';

  return [
    {
      id: 'grammatik',
      level,
      titleDe: 'Grammatik',
      titleAr: 'القواعد',
      subtitleDe: `Regeln, Beispiele & Grammatik-Trainer für ${level}`,
      ctaDe: `${level} Grammatik`,
      testId: `self-study-area-${level}-grammatik`,
    },
    {
      id: 'wortschatz',
      level,
      titleDe: 'Wortschatz',
      titleAr: 'المفردات',
      subtitleDe: `Wichtige Vokabeln, Aussprache & Hangman für ${level}`,
      ctaDe: `${level} Wortschatz`,
      testId: `self-study-area-${level}-wortschatz`,
    },
    {
      id: 'hoeren',
      level,
      titleDe: 'Hören',
      titleAr: 'الاستماع',
      subtitleDe: `Hörverstehen & prüfungsnahe Audio-Übungen für ${level}`,
      ctaDe: `${level} Hören`,
      testId: `self-study-area-${level}-hoeren`,
    },
    {
      id: 'lesen',
      level,
      titleDe: 'Lesen',
      titleAr: 'القراءة',
      subtitleDe: `Leseverstehen, Texte & Aufgaben gezielt für ${level}`,
      ctaDe: `${level} Lesen`,
      testId: `self-study-area-${level}-lesen`,
    },
    {
      id: 'schreiben',
      level,
      titleDe: 'Schreiben',
      titleAr: 'الكتابة',
      subtitleDe: `Briefe, E-Mails, Redemittel & Schreibtraining für ${level}`,
      ctaDe: `${level} Schreiben`,
      testId: `self-study-area-${level}-schreiben`,
    },
    {
      id: 'sprechen',
      level,
      titleDe: 'Sprechen / Mündlicher Prüfer',
      titleAr: 'المحادثة',
      subtitleDe: hasOralTelcExaminer
        ? `Mündliche Prüfungssimulation (telc ${level}) & Sprechtraining`
        : `Dialoge, Redemittel & mündliches Training für ${level}`,
      ctaDe: hasOralTelcExaminer ? 'Prüfer starten' : `${level} Sprechen`,
      testId: `self-study-area-${level}-sprechen`,
    },
    {
      id: 'pruefungstraining',
      level,
      titleDe: 'Prüfungstraining',
      titleAr: 'telc / Goethe / ÖSD',
      subtitleDe: `Offizielle Modelltests & Prüfungsformate für ${level}`,
      ctaDe: `${level} Prüfungen`,
      testId: `self-study-area-${level}-pruefungstraining`,
    },
    {
      id: 'uebungsblaetter',
      level,
      titleDe: 'Übungs- & Arbeitsblätter',
      titleAr: 'التمارين',
      subtitleDe: `Gemischte Übungen, Redewendungen & Arbeitsblätter für ${level}`,
      ctaDe: `${level} Übungen`,
      testId: `self-study-area-${level}-uebungsblaetter`,
    },
  ];
}
