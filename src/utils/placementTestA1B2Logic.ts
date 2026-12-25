import {
  PLACEMENT_A1_B2_BANK,
  PLACEMENT_JSON_LEVELS,
  type PlacementA1B2Question,
  type PlacementLevelId,
} from '../data/placementTestA1B2Bank';
import {
  buildWhatsAppHref,
  DEFAULT_CONTACT_SETTINGS,
} from './contactConfig';

export const PLACEMENT_LEVEL_ORDER: readonly PlacementLevelId[] = [
  'A1',
  'A2',
  'B1',
  'B2',
] as const;

export const PLACEMENT_MASTERY_THRESHOLD_PERCENT = 70;

export interface PlacementLevelMeta {
  level: PlacementLevelId;
  sectionId: string;
  labelDe: string;
  labelAr: string;
  titleDe: string;
  titleAr: string;
  subtitleDe: string;
  accent: 'gold' | 'amber' | 'red' | 'emerald';
}

const ACCENT_BY_LEVEL: Record<PlacementLevelId, PlacementLevelMeta['accent']> = {
  A1: 'gold',
  A2: 'amber',
  B1: 'red',
  B2: 'emerald',
};

function buildLevelMeta(level: PlacementLevelId): PlacementLevelMeta {
  const jsonBlock = PLACEMENT_JSON_LEVELS.find((b) => b.level === level);
  const count = jsonBlock?.questions.length ?? 10;
  const labelDe = jsonBlock?.label ?? `Niveau ${level}`;
  const labelAr = jsonBlock?.labelAr ?? `المستوى ${level}`;
  return {
    level,
    sectionId: `placement-level-${level}`,
    labelDe,
    labelAr,
    titleDe: `Deutsch Einstufungstest: Niveau ${level} (${count} Fragen)`,
    titleAr: `${labelAr} (${count} أسئلة)`,
    subtitleDe: labelDe,
    accent: ACCENT_BY_LEVEL[level],
  };
}

export const PLACEMENT_LEVEL_META: Record<PlacementLevelId, PlacementLevelMeta> = {
  A1: buildLevelMeta('A1'),
  A2: buildLevelMeta('A2'),
  B1: buildLevelMeta('B1'),
  B2: buildLevelMeta('B2'),
};

export type PlacementAnswerMap = Record<string, number>;

export interface OverallPlacementProgress {
  answeredCount: number;
  totalQuestions: number;
  answeredPercent: number;
}

export interface PlacementLevelStats {
  level: PlacementLevelId;
  total: number;
  answeredCount: number;
  answeredPercent: number;
  correctCount: number;
  wrongCount: number;
  unansweredCount: number;
  scorePercent: number;
  mastered: boolean;
}

export type RecommendedPlacementCourseLevel = 'A1' | 'A2' | 'B1' | 'B2' | 'C1';

export interface FullPlacementEvaluation {
  totalQuestions: number;
  answeredCount: number;
  totalCorrect: number;
  overallScorePercent: number;
  levelStats: PlacementLevelStats[];
  recommendedLevel: RecommendedPlacementCourseLevel;
  recommendedTitleDe: string;
  recommendedTitleAr: string;
  summaryDe: string;
  summaryAr: string;
  examHintDe: string;
}

export function getQuestionsByLevel(
  level: PlacementLevelId,
  bank: readonly PlacementA1B2Question[] = PLACEMENT_A1_B2_BANK
): PlacementA1B2Question[] {
  return bank.filter((q) => q.level === level);
}

export function computeOverallPlacementProgress(
  answersById: PlacementAnswerMap,
  bank: readonly PlacementA1B2Question[] = PLACEMENT_A1_B2_BANK
): OverallPlacementProgress {
  const totalQuestions = bank.length;
  let answeredCount = 0;
  for (const q of bank) {
    const val = answersById[q.id];
    if (typeof val === 'number' && val >= 0 && val < q.options.length) {
      answeredCount += 1;
    }
  }
  const answeredPercent =
    totalQuestions > 0 ? Math.round((answeredCount / totalQuestions) * 100) : 0;

  return {
    answeredCount,
    totalQuestions,
    answeredPercent,
  };
}

export function computePlacementLevelStats(
  level: PlacementLevelId,
  answersById: PlacementAnswerMap,
  bank: readonly PlacementA1B2Question[] = PLACEMENT_A1_B2_BANK
): PlacementLevelStats {
  const levelQuestions = getQuestionsByLevel(level, bank);
  const total = levelQuestions.length;
  let answeredCount = 0;
  let correctCount = 0;
  let wrongCount = 0;

  for (const q of levelQuestions) {
    const selected = answersById[q.id];
    if (typeof selected === 'number' && selected >= 0 && selected < q.options.length) {
      answeredCount += 1;
      if (selected === q.correctIndex) {
        correctCount += 1;
      } else {
        wrongCount += 1;
      }
    }
  }

  const unansweredCount = total - answeredCount;
  const answeredPercent = total > 0 ? Math.round((answeredCount / total) * 100) : 0;
  const scorePercent = total > 0 ? Math.round((correctCount / total) * 100) : 0;

  return {
    level,
    total,
    answeredCount,
    answeredPercent,
    correctCount,
    wrongCount,
    unansweredCount,
    scorePercent,
    mastered: scorePercent >= PLACEMENT_MASTERY_THRESHOLD_PERCENT,
  };
}

export function clearPlacementLevelAnswers(
  answersById: PlacementAnswerMap,
  level: PlacementLevelId,
  bank: readonly PlacementA1B2Question[] = PLACEMENT_A1_B2_BANK
): PlacementAnswerMap {
  const levelIds = new Set(getQuestionsByLevel(level, bank).map((q) => q.id));
  const next: PlacementAnswerMap = {};
  for (const [id, choice] of Object.entries(answersById)) {
    if (!levelIds.has(id)) {
      next[id] = choice;
    }
  }
  return next;
}

export function evaluateFullPlacementTest(
  answersById: PlacementAnswerMap,
  bank: readonly PlacementA1B2Question[] = PLACEMENT_A1_B2_BANK
): FullPlacementEvaluation {
  const levelStats = PLACEMENT_LEVEL_ORDER.map((lvl) =>
    computePlacementLevelStats(lvl, answersById, bank)
  );
  const totalQuestions = bank.length;
  const answeredCount = levelStats.reduce((sum, s) => sum + s.answeredCount, 0);
  const totalCorrect = levelStats.reduce((sum, s) => sum + s.correctCount, 0);
  const overallScorePercent =
    totalQuestions > 0 ? Math.round((totalCorrect / totalQuestions) * 100) : 0;

  let recommendedLevel: RecommendedPlacementCourseLevel = 'C1';
  for (const stat of levelStats) {
    if (!stat.mastered) {
      recommendedLevel = stat.level;
      break;
    }
  }

  const recommendations: Record<
    RecommendedPlacementCourseLevel,
    {
      titleDe: string;
      titleAr: string;
      summaryDe: string;
      summaryAr: string;
      examHintDe: string;
    }
  > = {
    A1: {
      titleDe: 'Empfohlene Kursstufe: A1 (Einstieg & sichere Basis)',
      titleAr: 'المستوى الموصى به للدورة: A1 (الأساسيات وبداية قوية)',
      summaryDe:
        'Starte idealerweise im Kurs A1. Dort baust du Grammatik, Aussprache und wichtige Alltagsdialoge Schritt für Schritt mit Prof. Khalid auf.',
      summaryAr:
        'ننصحك بالبدء في مستوى A1 لبناء القواعد والنطق والمحادثات اليومية خطوة بخطوة مع الأستاذ خالد.',
      examHintDe: 'Zielprüfung: Goethe Start Deutsch 1 / telc A1 / ÖSD A1',
    },
    A2: {
      titleDe: 'Empfohlene Kursstufe: A2 (Grundstufe Aufbau)',
      titleAr: 'المستوى الموصى به للدورة: A2 (تطوير الأساسيات)',
      summaryDe:
        'Du beherrschst die A1-Grundlagen bereits gut (≥ 70 %). Mit dem Kurs A2 festigst du Perfekt, Nebensätze und sicheres Sprechen im Alltag.',
      summaryAr:
        'أنت تتقن أساسيات A1 بشكل جيد (≥ 70%). في دورة A2 ستطور الماضي والجمل الفرعية والتحدث بثقة.',
      examHintDe: 'Zielprüfung: Goethe-Zertifikat A2 / telc Deutsch A2 / ÖSD A2',
    },
    B1: {
      titleDe: 'Empfohlene Kursstufe: B1 (Mittelstufe & telc/Goethe B1)',
      titleAr: 'المستوى الموصى به للدورة: B1 (المستوى المتوسط والتحضير للامتحان)',
      summaryDe:
        'A1 und A2 sitzen sicher! Dein idealer nächster Schritt ist B1 — inklusive gezieltem Prüfungstraining für telc B1, Goethe B1 oder ÖSD B1.',
      summaryAr:
        'أنت تتقن A1 و A2 بثقة! خطوتك المثالية القادمة هي مستوى B1 مع التحضير لامتحانات telc أو Goethe أو ÖSD.',
      examHintDe: 'Zielprüfung: telc Deutsch B1 / Goethe-Zertifikat B1 / ÖSD B1',
    },
    B2: {
      titleDe: 'Empfohlene Kursstufe: B2 (Beruf, Ausbildung & telc B2 Masterclass)',
      titleAr: 'المستوى الموصى به للدورة: B2 (العمل، التكوين المهني، و telc B2)',
      summaryDe:
        'Starkes Ergebnis auf A1–B1! Im Kurs B2 perfektionierst du komplexe Strukturen, Berufssprache und alle Teile der B2-Prüfung.',
      summaryAr:
        'نتيجة قوية في A1–B1! في دورة B2 ستتقن التراكيب المتقدمة ولغة العمل وجميع أقسام امتحان B2.',
      examHintDe: 'Zielprüfung: telc Deutsch B2 / Goethe-Zertifikat B2 / ÖSD B2',
    },
    C1: {
      titleDe: 'Empfohlene Kursstufe: C1 / B2-Prüfungssprint (A1–B2 gemeistert!)',
      titleAr: 'المستوى الموصى به للدورة: C1 أو التحضير السريع لامتحان B2 (أتقنت A1–B2!)',
      summaryDe:
        'Hervorragend! Du hast alle vier Stufen (A1, A2, B1 und B2) mit mindestens 70 % gemeistert. Du bist bereit für die B2-Prüfung oder den direkten Einstieg in C1.',
      summaryAr:
        'نتيجة ممتازة جداً! لقد اجتزت جميع المستويات من A1 إلى B2 بنسبة لا تقل عن 70%. أنت جاهز لامتحان B2 أو الانتقال مباشرة إلى C1.',
      examHintDe: 'Zielprüfung: telc B2 direkt / telc C1 Hochschule / Goethe C1',
    },
  };

  const rec = recommendations[recommendedLevel];

  return {
    totalQuestions,
    answeredCount,
    totalCorrect,
    overallScorePercent,
    levelStats,
    recommendedLevel,
    recommendedTitleDe: rec.titleDe,
    recommendedTitleAr: rec.titleAr,
    summaryDe: rec.summaryDe,
    summaryAr: rec.summaryAr,
    examHintDe: rec.examHintDe,
  };
}

export function buildA1B2PlacementWhatsAppHref(
  evaluation: FullPlacementEvaluation,
  whatsappNumber: string = DEFAULT_CONTACT_SETTINGS.whatsapp
): string {
  const baseHref =
    buildWhatsAppHref(whatsappNumber) ?? 'https://wa.me/212607949632';
  const breakdown = evaluation.levelStats
    .map((s) => `${s.level}: ${s.scorePercent}% (${s.correctCount}/${s.total})`)
    .join(' | ');
  const msg = `Hallo Prof. Khalid, ich habe den GoGermany Einstufungstest (A1–B2) gemacht: ${evaluation.totalCorrect}/${evaluation.totalQuestions} richtig (${evaluation.overallScorePercent} %). ${breakdown}. Empfohlene Kursstufe: ${evaluation.recommendedLevel}. Ich möchte mich gern für den passenden Kurs beraten lassen.`;
  return `${baseHref}?text=${encodeURIComponent(msg)}`;
}
