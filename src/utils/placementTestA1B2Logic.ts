import questionClustersJson from '../data/questionClusters.json';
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

export const PLACEMENT_ORIENTATION_NOTICE = {
  titleDe: 'Wichtiger Hinweis · Erste Orientierung',
  titleAr: 'ملاحظة مهمة · توجيه أولي قبل تحديد المجموعة',
  bodyDe:
    'Dieser Einstufungstest dient als erste Orientierung für dein aktuelles Deutsch-Niveau (A1–B2). Für die endgültige und optimale Gruppeneinteilung schicke Prof. Khalid bitte eine kurze Sprachnachricht (ca. 30–60 Sekunden auf Deutsch) per WhatsApp.',
  bodyAr:
    'هذا الاختبار يُعد توجيهاً أولياً لتقدير مستواك الحالي في اللغة الألمانية (A1–B2). لتسهيل تحديد المجموعة الأنسب لك بشكل نهائي، أرسل للأستاذ خالد رسالة صوتية قصيرة (30 إلى 60 ثانية بالألمانية) عبر واتساب.',
  buttonLabelDe: 'Sprachnachricht an Prof. Khalid (WhatsApp)',
  buttonLabelAr: 'رسالة صوتية للأستاذ خالد عبر واتساب',
} as const;

export function buildA1B2PlacementVoiceMessageWhatsAppHref(
  evaluation: FullPlacementEvaluation,
  whatsappNumber: string = DEFAULT_CONTACT_SETTINGS.whatsapp
): string {
  const baseHref =
    buildWhatsAppHref(whatsappNumber) ?? 'https://wa.me/212607949632';
  const msg = `Hallo Prof. Khalid, ich habe gerade den Einstufungstest (A1–B2) auf gogermany.club gemacht (${evaluation.totalCorrect}/${evaluation.totalQuestions} richtig · ${evaluation.overallScorePercent} %, Orientierung: ${evaluation.recommendedLevel}). Ich schicke Ihnen jetzt eine kurze Sprachnachricht für die endgültige Gruppeneinteilung.`;
  return `${baseHref}?text=${encodeURIComponent(msg)}`;
}

export type KnownPlacementClusterId = keyof typeof questionClustersJson.clusters;

export type PlacementWeakSpotClusterId = KnownPlacementClusterId | 'general';

export type PlacementSelfStudyTarget = 'learn' | 'exam' | 'self-study';

export interface PlacementClusterJsonEntry {
  titleDe: string;
  titleAr: string;
  recommendedModule: string;
  tipDe: string;
  tipAr: string;
}

export interface PlacementClusterMeta extends PlacementClusterJsonEntry {
  id: PlacementWeakSpotClusterId;
  moduleLabelDe: string;
  moduleLabelAr: string;
  selfStudyTarget: PlacementSelfStudyTarget;
}

export const PLACEMENT_DIAGNOSIS_TOP_LIMIT = 3;

export const GENERAL_FALLBACK_CLUSTER: PlacementClusterMeta = {
  id: 'general',
  titleDe: 'Allgemein',
  titleAr: 'عام · مراجعة شاملة',
  recommendedModule: 'Deutsch lernen für alle Niveaus (Grundlagen & Wiederholung)',
  moduleLabelDe: 'Deutsch lernen für alle Niveaus (Grundlagen & Wiederholung)',
  moduleLabelAr: 'افتح وحدات الأساسيات والمراجعة العامة (تعلم ذاتيًا)',
  tipDe:
    'Wiederhole die betroffenen Aufgaben in Ruhe und festige die wichtigsten Strukturen Schritt für Schritt mit den Übungsmodulen.',
  tipAr:
    'راجع الأسئلة المعنية بهدوء وثبّت القواعد الأساسية خطوة بخطوة مع وحدات التمرين.',
  selfStudyTarget: 'learn',
};

const MODULE_LABEL_AR_BY_CLUSTER: Record<PlacementWeakSpotClusterId, string> = {
  verb_conjugation: 'افتح وحدة تصريف الأفعال والأفعال الناقصة (تعلم ذاتيًا)',
  cases_prepositions: 'افتح وحدة الإعراب وحروف الجر (تعلم ذاتيًا)',
  questions_time_particles: 'افتح وحدة الحياة اليومية والتواصل (تعلم ذاتيًا)',
  tempus_perfekt: 'افتح وحدة الماضي وبناء الجملة (تعلم ذاتيًا)',
  sentence_structure: 'افتح قسم التحضير للامتحانات: Sprachbausteine',
  passive_konjunktiv: 'افتح قسم التحضير للامتحانات: TELC · ÖSD · Goethe',
  collocations_lexicon: 'افتح وحدة المفردات والتعابير الثابتة (تعلم ذاتيًا)',
  general: GENERAL_FALLBACK_CLUSTER.moduleLabelAr,
};

function resolveSelfStudyTarget(
  recommendedModule: string
): PlacementSelfStudyTarget {
  return recommendedModule.startsWith('Deutsch-Prüfungsvorbereitung')
    ? 'exam'
    : 'learn';
}

export const PLACEMENT_TOPIC_CLUSTERS: Record<
  PlacementWeakSpotClusterId,
  PlacementClusterMeta
> = (
  Object.entries(questionClustersJson?.clusters ?? {}) as [
    KnownPlacementClusterId,
    PlacementClusterJsonEntry,
  ][]
).reduce(
  (acc, [id, entry]) => {
    if (!entry) return acc;
    acc[id] = {
      id,
      ...entry,
      moduleLabelDe: entry.recommendedModule,
      moduleLabelAr:
        MODULE_LABEL_AR_BY_CLUSTER[id] ?? GENERAL_FALLBACK_CLUSTER.moduleLabelAr,
      selfStudyTarget: resolveSelfStudyTarget(entry.recommendedModule ?? ''),
    };
    return acc;
  },
  { general: GENERAL_FALLBACK_CLUSTER } as Record<
    PlacementWeakSpotClusterId,
    PlacementClusterMeta
  >
);

/**
 * Vollständige Zuordnung aller 40 Einstufungsfragen (String-Keys "1"–"40")
 * direkt aus `questionClusters.json` (`questionToCluster`).
 */
export const PLACEMENT_QUESTION_TO_CLUSTER: Readonly<Record<string, string>> =
  (questionClustersJson?.questionToCluster ?? {}) as Record<string, string>;

export const PLACEMENT_QUESTION_CLUSTER_MAP: Readonly<
  Record<number, PlacementWeakSpotClusterId>
> = Object.entries(PLACEMENT_QUESTION_TO_CLUSTER).reduce(
  (acc, [numKey, clusterId]) => {
    const parsed = Number(numKey);
    if (!Number.isNaN(parsed)) {
      const resolved =
        clusterId in PLACEMENT_TOPIC_CLUSTERS
          ? (clusterId as PlacementWeakSpotClusterId)
          : 'general';
      acc[parsed] = resolved;
    }
    return acc;
  },
  {} as Record<number, PlacementWeakSpotClusterId>
);

export function getPlacementQuestionClusterId(
  question: {
    id?: string | number;
    numericId?: number;
    globalNumber?: number;
  },
  questionToClusterMap: Readonly<Record<string, string>> = PLACEMENT_QUESTION_TO_CLUSTER,
  clustersRegistry: Readonly<
    Record<string, PlacementClusterMeta>
  > = PLACEMENT_TOPIC_CLUSTERS
): PlacementWeakSpotClusterId {
  const candidateKeys: string[] = [];
  if (question.id !== undefined && question.id !== null) {
    candidateKeys.push(String(question.id));
  }
  if (question.numericId !== undefined && question.numericId !== null) {
    candidateKeys.push(String(question.numericId));
  }
  if (question.globalNumber !== undefined && question.globalNumber !== null) {
    candidateKeys.push(String(question.globalNumber));
  }

  for (const key of candidateKeys) {
    const rawClusterId = questionToClusterMap[key];
    if (
      typeof rawClusterId === 'string' &&
      rawClusterId.length > 0 &&
      Object.prototype.hasOwnProperty.call(clustersRegistry, rawClusterId)
    ) {
      return rawClusterId as PlacementWeakSpotClusterId;
    }
  }

  return 'general';
}

export interface PlacementDiagnosisClusterItem {
  clusterId: PlacementWeakSpotClusterId;
  titleDe: string;
  titleAr: string;
  errorCount: number;
  wrongCount: number;
  skippedCount: number;
  questionNumbers: number[];
  affectedLevels: PlacementLevelId[];
  tipDe: string;
  tipAr: string;
  explanationDe: string;
  explanationAr: string;
  recommendedModule: string;
  moduleLabelDe: string;
  moduleLabelAr: string;
  selfStudyTarget: PlacementSelfStudyTarget;
}

export type PlacementDiagnosisMode = 'wrong' | 'skipped' | 'perfect';

export interface PlacementDiagnosisReport {
  mode: PlacementDiagnosisMode;
  totalWrongCount: number;
  skippedCount: number;
  answeredCount: number;
  usedFallbackCluster: boolean;
  /** Automatisch die Top-3-Schwachstellen (nach Fehlerzahl absteigend). */
  topClusters: PlacementDiagnosisClusterItem[];
  /** Alias für die angezeigten Top-3-Schwachstellen. */
  clusters: PlacementDiagnosisClusterItem[];
  /** Alle betroffenen Themen-Cluster (vollständig, nach Fehlerzahl sortiert). */
  allClusters: PlacementDiagnosisClusterItem[];
}

export function buildPlacementDiagnosisReport(
  answersById: PlacementAnswerMap,
  bank: readonly PlacementA1B2Question[] = PLACEMENT_A1_B2_BANK,
  topLimit: number = PLACEMENT_DIAGNOSIS_TOP_LIMIT,
  questionToClusterMap: Readonly<Record<string, string>> = PLACEMENT_QUESTION_TO_CLUSTER
): PlacementDiagnosisReport {
  let answeredCount = 0;
  let totalWrongCount = 0;
  let skippedCount = 0;
  let usedFallbackCluster = false;

  const wrongGrouped = new Map<
    PlacementWeakSpotClusterId,
    { questionNumbers: number[]; levels: Set<PlacementLevelId> }
  >();
  const skippedGrouped = new Map<
    PlacementWeakSpotClusterId,
    { questionNumbers: number[]; levels: Set<PlacementLevelId> }
  >();

  for (const question of bank) {
    const selected = answersById[question.id];
    const isAnswered =
      typeof selected === 'number' &&
      selected >= 0 &&
      selected < question.options.length;

    if (isAnswered) {
      answeredCount += 1;
      if (selected !== question.correctIndex) {
        totalWrongCount += 1;
        const clusterId = getPlacementQuestionClusterId(
          question,
          questionToClusterMap
        );
        if (clusterId === 'general') usedFallbackCluster = true;
        const existing = wrongGrouped.get(clusterId) ?? {
          questionNumbers: [],
          levels: new Set<PlacementLevelId>(),
        };
        existing.questionNumbers.push(question.globalNumber);
        existing.levels.add(question.level);
        wrongGrouped.set(clusterId, existing);
      }
    } else {
      skippedCount += 1;
      const clusterId = getPlacementQuestionClusterId(
        question,
        questionToClusterMap
      );
      if (clusterId === 'general') usedFallbackCluster = true;
      const existing = skippedGrouped.get(clusterId) ?? {
        questionNumbers: [],
        levels: new Set<PlacementLevelId>(),
      };
      existing.questionNumbers.push(question.globalNumber);
      existing.levels.add(question.level);
      skippedGrouped.set(clusterId, existing);
    }
  }

  const mode: PlacementDiagnosisMode =
    totalWrongCount > 0
      ? 'wrong'
      : skippedCount > 0
        ? 'skipped'
        : 'perfect';

  const sourceMap = mode === 'wrong' ? wrongGrouped : skippedGrouped;

  const clusterOrder = Object.keys(
    PLACEMENT_TOPIC_CLUSTERS
  ) as PlacementWeakSpotClusterId[];

  const allClusters: PlacementDiagnosisClusterItem[] =
    mode === 'perfect'
      ? []
      : Array.from(sourceMap.entries())
          .map(([clusterId, data]) => {
            const meta =
              PLACEMENT_TOPIC_CLUSTERS[clusterId] ?? GENERAL_FALLBACK_CLUSTER;
            const count = data.questionNumbers.length;
            return {
              clusterId: meta.id,
              titleDe: meta.titleDe,
              titleAr: meta.titleAr,
              errorCount: count,
              wrongCount: mode === 'wrong' ? count : 0,
              skippedCount: mode === 'skipped' ? count : 0,
              questionNumbers: data.questionNumbers.sort((a, b) => a - b),
              affectedLevels: PLACEMENT_LEVEL_ORDER.filter((lvl) =>
                data.levels.has(lvl)
              ),
              tipDe: meta.tipDe,
              tipAr: meta.tipAr,
              explanationDe: meta.tipDe,
              explanationAr: meta.tipAr,
              recommendedModule: meta.recommendedModule,
              moduleLabelDe: meta.moduleLabelDe,
              moduleLabelAr: meta.moduleLabelAr,
              selfStudyTarget: meta.selfStudyTarget,
            };
          })
          .sort((a, b) => {
            if (b.errorCount !== a.errorCount) return b.errorCount - a.errorCount;
            return (
              clusterOrder.indexOf(a.clusterId) -
              clusterOrder.indexOf(b.clusterId)
            );
          });

  const topClusters = allClusters.slice(0, topLimit);

  return {
    mode,
    totalWrongCount,
    skippedCount,
    answeredCount,
    usedFallbackCluster,
    topClusters,
    clusters: topClusters,
    allClusters,
  };
}

export interface SafePlacementDiagnosisResult {
  report: PlacementDiagnosisReport | null;
  errorMessage: string | null;
}

export function safeBuildPlacementDiagnosisReport(
  answersById: PlacementAnswerMap,
  bank: readonly PlacementA1B2Question[] = PLACEMENT_A1_B2_BANK,
  topLimit: number = PLACEMENT_DIAGNOSIS_TOP_LIMIT,
  questionToClusterMap: Readonly<Record<string, string>> = PLACEMENT_QUESTION_TO_CLUSTER
): SafePlacementDiagnosisResult {
  try {
    const report = buildPlacementDiagnosisReport(
      answersById,
      bank,
      topLimit,
      questionToClusterMap
    );
    return { report, errorMessage: null };
  } catch (err) {
    const detail =
      err instanceof Error
        ? err.message
        : 'Unbekannter Fehler bei der Diagnose-Auswertung.';
    return { report: null, errorMessage: detail };
  }
}

export interface PlacementDiagnosisPdfModel {
  documentTitle: string;
  letterheadTitle: string;
  letterheadSubtitle: string;
  watermarkText: string;
  dateLabel: string;
  evaluation: FullPlacementEvaluation;
  diagnosis: PlacementDiagnosisReport;
  orientationNoticeDe: string;
  orientationNoticeAr: string;
  footerContactLine: string;
  footerRightNote: string;
}

export function buildPlacementDiagnosisPdfModel(
  evaluation: FullPlacementEvaluation,
  diagnosis: PlacementDiagnosisReport,
  dateLabel: string = new Date().toLocaleDateString('de-DE')
): PlacementDiagnosisPdfModel {
  return {
    documentTitle: `GoGermany-Einstufungstest-Diagnose-${evaluation.recommendedLevel}`,
    letterheadTitle: 'GoGermany – Deutsch lernen mit Prof. Khalid',
    letterheadSubtitle:
      'www.gogermany.club · Einstufungstest (A1–B2) & Persönlicher Diagnosebericht',
    watermarkText: 'GoGermany',
    dateLabel,
    evaluation,
    diagnosis,
    orientationNoticeDe: PLACEMENT_ORIENTATION_NOTICE.bodyDe,
    orientationNoticeAr: PLACEMENT_ORIENTATION_NOTICE.bodyAr,
    footerContactLine: `WhatsApp: ${DEFAULT_CONTACT_SETTINGS.whatsapp} · Telegram: t.me/ProfKhalidde · @prof.khalid.de · www.gogermany.club`,
    footerRightNote: `Stand: ${dateLabel} · Zeit & Preis nach Absprache`,
  };
}
