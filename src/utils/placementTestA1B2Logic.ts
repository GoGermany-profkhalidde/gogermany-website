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
  const msg = `Hallo Prof. Khalid, ich habe gerade den Einstufungstest (A1–B2) auf gogermany.eu gemacht (${evaluation.totalCorrect}/${evaluation.totalQuestions} richtig · ${evaluation.overallScorePercent} %, Orientierung: ${evaluation.recommendedLevel}). Ich schicke Ihnen jetzt eine kurze Sprachnachricht für die endgültige Gruppeneinteilung.`;
  return `${baseHref}?text=${encodeURIComponent(msg)}`;
}

export type PlacementWeakSpotClusterId =
  | 'kasus-praepositionen'
  | 'verben-tempus'
  | 'nebensaetze-satzbau'
  | 'passiv-konjunktiv'
  | 'wortschatz-redewendungen';

export type PlacementSelfStudyTarget = 'learn' | 'exam' | 'self-study';

export interface PlacementClusterMeta {
  id: PlacementWeakSpotClusterId;
  titleDe: string;
  titleAr: string;
  explanationDe: string;
  explanationAr: string;
  moduleLabelDe: string;
  moduleLabelAr: string;
  selfStudyTarget: PlacementSelfStudyTarget;
}

export const PLACEMENT_TOPIC_CLUSTERS: Record<
  PlacementWeakSpotClusterId,
  PlacementClusterMeta
> = {
  'kasus-praepositionen': {
    id: 'kasus-praepositionen',
    titleDe: 'Kasus & Präpositionen',
    titleAr: 'الإعراب وحروف الجر',
    explanationDe:
      'Achte bei Verben und Präpositionen gezielt auf den richtigen Fall (Nominativ, Akkusativ, Dativ, Genitiv) sowie feste Verbindungen wie „helfen + Dativ“, „sich freuen auf“ oder „wegen / trotz + Genitiv“.',
    explanationAr:
      'انتبه مع الأفعال وحروف الجر إلى الحالة الإعرابية الصحيحة (Nominativ و Akkusativ و Dativ و Genitiv) والروابط الثابتة مثل helfen + Dativ و wegen/trotz + Genitiv.',
    moduleLabelDe: 'Grammatik-Module: Kasus & Präpositionen öffnen',
    moduleLabelAr: 'افتح وحدات الإعراب وحروف الجر (تعلم ذاتيًا)',
    selfStudyTarget: 'learn',
  },
  'verben-tempus': {
    id: 'verben-tempus',
    titleDe: 'Verben & Tempus',
    titleAr: 'الأفعال والأزمنة',
    explanationDe:
      'Trainiere die sichere Verbkonjugation im Präsens, Modalverben, trennbare Verben sowie die richtige Perfekt-Bildung mit „haben“ oder „sein“.',
    explanationAr:
      'تدرّب على تصريف الأفعال في الحاضر، الأفعال المساعدة، الأفعال المنفصلة، والتمييز الصحيح في الماضي (Perfekt) بين haben و sein.',
    moduleLabelDe: 'Grammatik-Module: Verben & Zeitformen öffnen',
    moduleLabelAr: 'افتح وحدات الأفعال والأزمنة (تعلم ذاتيًا)',
    selfStudyTarget: 'learn',
  },
  'nebensaetze-satzbau': {
    id: 'nebensaetze-satzbau',
    titleDe: 'Nebensätze & Satzbau',
    titleAr: 'الجمل الفرعية وبناء الجملة',
    explanationDe:
      'Übe die Verbposition im Hauptsatz (Inversion nach „deshalb“) und im Nebensatz (Verb am Ende nach weil, dass, ob, obwohl, als, Relativpronomen) sowie Infinitivsätze (um / ohne ... zu).',
    explanationAr:
      'تدرّب على موقع الفعل في الجملة الرئيسية (الموقع الثاني بعد deshalb) وفي الجملة الفرعية (الفعل في النهاية بعد weil و dass و ob و obwohl و als) وجمل um/ohne ... zu.',
    moduleLabelDe: 'Satzbau & Konnektoren üben (Deutsch selber lernen)',
    moduleLabelAr: 'افتح تدريبات بناء الجملة والروابط (تعلم ذاتيًا)',
    selfStudyTarget: 'learn',
  },
  'passiv-konjunktiv': {
    id: 'passiv-konjunktiv',
    titleDe: 'Passiv & Konjunktiv',
    titleAr: 'المبني للمجهول وصيغة التمني (Konjunktiv)',
    explanationDe:
      'Wiederhole die Bildung des Vorgangspassivs (werden + Partizip II in Präsens, Präteritum und mit Modalverben) sowie den Konjunktiv II (würde + Infinitiv / hätte) für B1–B2-Prüfungen.',
    explanationAr:
      'راجع صياغة المبني للمجهول (werden + Partizip II في الحاضر والماضي ومع الأفعال المساعدة) وصيغة التمني Konjunktiv II المهمة جداً لامتحانات B1 و B2.',
    moduleLabelDe: 'Prüfungstraining B1/B2: Passiv & Konjunktiv öffnen',
    moduleLabelAr: 'افتح تدريب الامتحانات: المبني للمجهول و Konjunktiv',
    selfStudyTarget: 'exam',
  },
  'wortschatz-redewendungen': {
    id: 'wortschatz-redewendungen',
    titleDe: 'Wortschatz & Redewendungen',
    titleAr: 'المفردات والتعابير الثابتة',
    explanationDe:
      'Erweitere deinen aktiven Wortschatz gezielt mit festen Nomen-Verb-Verbindungen (z. B. eine Lösung finden), typischen Wendungen (es kommt darauf an) und sicheren Steigerungsformen.',
    explanationAr:
      'وسّع رصيدك اللغوي بالتعابير الثابتة والتركيبات الاسمية-الفعلية (مثل eine Lösung finden و es kommt darauf an) وصيغ المقارنة الصحيحة.',
    moduleLabelDe: 'Wortschatz & Redewendungen öffnen (Deutsch selber lernen)',
    moduleLabelAr: 'افتح وحدات المفردات والتعابير الثابتة (تعلم ذاتيًا)',
    selfStudyTarget: 'learn',
  },
};

/**
 * Vollständige, exakte Zuordnung aller 40 Einstufungsfragen (ID 1–40) zu einem Themen-Cluster.
 */
export const PLACEMENT_QUESTION_CLUSTER_MAP: Readonly<
  Record<number, PlacementWeakSpotClusterId>
> = {
  // A1 (1–10)
  1: 'verben-tempus',
  2: 'verben-tempus',
  3: 'kasus-praepositionen',
  4: 'nebensaetze-satzbau',
  5: 'verben-tempus',
  6: 'kasus-praepositionen',
  7: 'verben-tempus',
  8: 'kasus-praepositionen',
  9: 'kasus-praepositionen',
  10: 'nebensaetze-satzbau',
  // A2 (11–20)
  11: 'verben-tempus',
  12: 'nebensaetze-satzbau',
  13: 'kasus-praepositionen',
  14: 'kasus-praepositionen',
  15: 'wortschatz-redewendungen',
  16: 'nebensaetze-satzbau',
  17: 'kasus-praepositionen',
  18: 'verben-tempus',
  19: 'kasus-praepositionen',
  20: 'nebensaetze-satzbau',
  // B1 (21–30)
  21: 'passiv-konjunktiv',
  22: 'nebensaetze-satzbau',
  23: 'verben-tempus',
  24: 'passiv-konjunktiv',
  25: 'nebensaetze-satzbau',
  26: 'nebensaetze-satzbau',
  27: 'kasus-praepositionen',
  28: 'nebensaetze-satzbau',
  29: 'kasus-praepositionen',
  30: 'nebensaetze-satzbau',
  // B2 (31–40)
  31: 'nebensaetze-satzbau',
  32: 'wortschatz-redewendungen',
  33: 'nebensaetze-satzbau',
  34: 'nebensaetze-satzbau',
  35: 'passiv-konjunktiv',
  36: 'kasus-praepositionen',
  37: 'wortschatz-redewendungen',
  38: 'verben-tempus',
  39: 'kasus-praepositionen',
  40: 'passiv-konjunktiv',
};

export function getPlacementQuestionClusterId(
  question: Pick<PlacementA1B2Question, 'numericId' | 'globalNumber'>
): PlacementWeakSpotClusterId {
  return (
    PLACEMENT_QUESTION_CLUSTER_MAP[question.numericId] ??
    PLACEMENT_QUESTION_CLUSTER_MAP[question.globalNumber] ??
    'nebensaetze-satzbau'
  );
}

export interface PlacementDiagnosisClusterItem {
  clusterId: PlacementWeakSpotClusterId;
  titleDe: string;
  titleAr: string;
  errorCount: number;
  questionNumbers: number[];
  affectedLevels: PlacementLevelId[];
  explanationDe: string;
  explanationAr: string;
  moduleLabelDe: string;
  moduleLabelAr: string;
  selfStudyTarget: PlacementSelfStudyTarget;
}

export interface PlacementDiagnosisReport {
  totalWrongCount: number;
  answeredCount: number;
  clusters: PlacementDiagnosisClusterItem[];
}

export function buildPlacementDiagnosisReport(
  answersById: PlacementAnswerMap,
  bank: readonly PlacementA1B2Question[] = PLACEMENT_A1_B2_BANK
): PlacementDiagnosisReport {
  let answeredCount = 0;
  let totalWrongCount = 0;

  const grouped = new Map<
    PlacementWeakSpotClusterId,
    { questionNumbers: number[]; levels: Set<PlacementLevelId> }
  >();

  for (const question of bank) {
    const selected = answersById[question.id];
    if (
      typeof selected === 'number' &&
      selected >= 0 &&
      selected < question.options.length
    ) {
      answeredCount += 1;
      if (selected !== question.correctIndex) {
        totalWrongCount += 1;
        const clusterId = getPlacementQuestionClusterId(question);
        const existing = grouped.get(clusterId) ?? {
          questionNumbers: [],
          levels: new Set<PlacementLevelId>(),
        };
        existing.questionNumbers.push(question.globalNumber);
        existing.levels.add(question.level);
        grouped.set(clusterId, existing);
      }
    }
  }

  const clusterOrder = Object.keys(
    PLACEMENT_TOPIC_CLUSTERS
  ) as PlacementWeakSpotClusterId[];

  const clusters: PlacementDiagnosisClusterItem[] = Array.from(grouped.entries())
    .map(([clusterId, data]) => {
      const meta = PLACEMENT_TOPIC_CLUSTERS[clusterId];
      return {
        clusterId,
        titleDe: meta.titleDe,
        titleAr: meta.titleAr,
        errorCount: data.questionNumbers.length,
        questionNumbers: data.questionNumbers.sort((a, b) => a - b),
        affectedLevels: PLACEMENT_LEVEL_ORDER.filter((lvl) =>
          data.levels.has(lvl)
        ),
        explanationDe: meta.explanationDe,
        explanationAr: meta.explanationAr,
        moduleLabelDe: meta.moduleLabelDe,
        moduleLabelAr: meta.moduleLabelAr,
        selfStudyTarget: meta.selfStudyTarget,
      };
    })
    .sort((a, b) => {
      if (b.errorCount !== a.errorCount) return b.errorCount - a.errorCount;
      return clusterOrder.indexOf(a.clusterId) - clusterOrder.indexOf(b.clusterId);
    });

  return {
    totalWrongCount,
    answeredCount,
    clusters,
  };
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
      'www.gogermany.eu · Einstufungstest (A1–B2) & Persönlicher Diagnosebericht',
    watermarkText: 'GoGermany',
    dateLabel,
    evaluation,
    diagnosis,
    orientationNoticeDe: PLACEMENT_ORIENTATION_NOTICE.bodyDe,
    orientationNoticeAr: PLACEMENT_ORIENTATION_NOTICE.bodyAr,
    footerContactLine: `WhatsApp: ${DEFAULT_CONTACT_SETTINGS.whatsapp} · Telegram: t.me/ProfKhalidde · @prof.khalid.de · www.gogermany.eu`,
    footerRightNote: `Stand: ${dateLabel} · Zeit & Preis nach Absprache`,
  };
}
