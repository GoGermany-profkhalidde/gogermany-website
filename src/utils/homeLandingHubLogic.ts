import type { PlacementQuestion } from '../data/learningCenter/proExpansionData';
import type { LearningCenterLevel } from '../types/learningCenter';
import {
  buildWhatsAppHref,
  DEFAULT_CONTACT_SETTINGS,
  resolveTelegramHref,
} from './contactConfig';
import {
  evaluatePlacementTest,
  type LevelScoreStat,
  type PlacementResult,
} from './learningProEngine';

export type HomeMainTileId = 'online-courses' | 'placement-test' | 'self-study';

export type HomeSubviewId = 'overview' | 'games' | HomeMainTileId;

export interface HomeMainTileSpec {
  id: HomeMainTileId;
  order: 1 | 2 | 3;
  testId: string;
  titleDe: string;
  titleAr: string;
  descriptionDe: string;
  ctaDe: string;
  accent: 'gold' | 'red' | 'emerald';
  imageSrc: string;
  imageAltDe: string;
}

export const HOME_MAIN_TILES: readonly HomeMainTileSpec[] = [
  {
    id: 'online-courses',
    order: 1,
    testId: 'home-main-online-courses',
    titleDe: 'Deutsch online lernen',
    titleAr: 'تعلم الألمانية أونلاين',
    descriptionDe: 'Live-Gruppenkurse & Prüfungsvorbereitung mit Prof. Khalid',
    ctaDe: 'Kurse & Termine',
    accent: 'gold',
    imageSrc:
      '/assets/aistudio/Gemini_Generated_Image_841897b4b3560748_935618c7.jpeg',
    imageAltDe:
      'Gruppen-Videokonferenz am Laptop mit freundlichem Lehrer und lächelnden Lernenden',
  },
  {
    id: 'placement-test',
    order: 2,
    testId: 'home-main-placement-test',
    titleDe: 'Einstufungstest gratis',
    titleAr: 'اختبار تحديد المستوى مجانًا',
    descriptionDe:
      'Teste dein aktuelles Deutsch-Niveau (A1–B2) kostenlos in 5 Minuten',
    ctaDe: 'Test starten',
    accent: 'red',
    imageSrc:
      '/assets/aistudio/Gemini_Generated_Image_1e5b502ff24741d1_49d5f9b6.jpeg',
    imageAltDe:
      'Konzentrierter junger Mann am Laptop bei einem Online-Einstufungstest',
  },
  {
    id: 'self-study',
    order: 3,
    testId: 'home-main-self-study',
    titleDe: 'Deutsch selber lernen',
    titleAr: 'تعلم الألمانية ذاتيًا',
    descriptionDe:
      'A1–C2, telc/Goethe/ÖSD, Ausbildung-Studio & mündlicher Prüfer',
    ctaDe: 'Bereiche öffnen',
    accent: 'emerald',
    imageSrc:
      '/assets/aistudio/Gemini_Generated_Image_1e5b502ff24741d1__1__1d52a424.jpeg',
    imageAltDe:
      'Junge Frau beim Selbststudium mit Buch, Notizheft und Tablet am Schreibtisch',
  },
] as const;

export interface LiveOnlineCourse {
  id: string;
  levelBadge: string;
  targetLevels: readonly LearningCenterLevel[];
  titleDe: string;
  titleAr: string;
  formatDe: string;
  scheduleDe: string;
  durationDe: string;
  groupSizeDe: string;
  nextStartDe: string;
  highlightsDe: readonly string[];
  accent: 'gold' | 'red' | 'sky';
}

export const LIVE_ONLINE_COURSES: readonly LiveOnlineCourse[] = [
  {
    id: 'live-a1-a2-intensiv',
    levelBadge: 'A1 – A2',
    targetLevels: ['A1', 'A2'],
    titleDe: 'Grundstufe Intensiv · A1 & A2 Live-Kurs',
    titleAr: 'دورة تأسيسية مكثفة أونلاين · A1 و A2',
    formatDe: 'Live-Unterricht über Zoom/Meet · inkl. Aufzeichnung & PDF-Material',
    scheduleDe: 'Mo, Mi & Fr · 18:30 – 20:00 Uhr (MEZ) oder Abendgruppe 20:15 Uhr',
    durationDe: '8 Wochen pro Stufe (48 Unterrichtseinheiten)',
    groupSizeDe: 'Kleingruppe: max. 10 Teilnehmer',
    nextStartDe: 'Nächster Start: Jeden 1. Montag im Monat',
    highlightsDe: [
      'Systematischer Aufbau von Grammatik, Aussprache & Alltagssprache',
      'Zweisprachige Erklärungen (Deutsch + Arabisch/Darija) bei Bedarf',
      'Vorbereitung auf Goethe Start Deutsch 1/2, telc A1/A2 & ÖSD',
    ],
    accent: 'gold',
  },
  {
    id: 'live-b1-pruefung',
    levelBadge: 'B1 · telc / Goethe / ÖSD',
    targetLevels: ['B1'],
    titleDe: 'B1 Intensiv & Prüfungsvorbereitung (telc · Goethe · ÖSD)',
    titleAr: 'دورة B1 والتحضير المكثف لامتحانات telc و Goethe و ÖSD',
    formatDe: 'Live-Gruppenkurs + echtes mündliches Prüfungstraining mit Prof. Khalid',
    scheduleDe: 'Di, Do & Sa · 19:00 – 20:45 Uhr (MEZ)',
    durationDe: '8 Wochen (intensiv) oder 4 Wochen Prüfungstraining',
    groupSizeDe: 'Kleingruppe: max. 10 Teilnehmer',
    nextStartDe: 'Nächster Start: Laufender Einstieg nach Einstufungstest',
    highlightsDe: [
      'Originalnahe Modelltests: Lesen, Sprachbausteine, Hören, Schreiben & Sprechen',
      'Persönliche Brief-/E-Mail-Korrektur durch Prof. Khalid',
      'Simulation der mündlichen Prüfung (Teil 1, Teil 2 & Teil 3)',
    ],
    accent: 'red',
  },
  {
    id: 'live-b2-beruf-telc',
    levelBadge: 'B2 · Beruf & telc',
    targetLevels: ['B2'],
    titleDe: 'B2 Masterclass · telc B2, Goethe B2 & Ausbildung/Beruf',
    titleAr: 'دورة B2 الاحترافية · التحضير لـ telc B2 والعمل والتكوين المهني',
    formatDe: 'Live-Coaching + Aufsatz-Korrektur + Bewerbungstraining',
    scheduleDe: 'Mo, Mi & Do · 20:00 – 21:45 Uhr (MEZ)',
    durationDe: '10 Wochen Komplettkurs oder 5 Wochen Prüfungssprint',
    groupSizeDe: 'Kleingruppe: max. 8 Teilnehmer',
    nextStartDe: 'Nächster Start: Jeden 1. & 15. im Monat',
    highlightsDe: [
      'B2-Schreiben (Beschwerde, Bitte um Information, Stellungnahme) mit Einzelkorrektur',
      'Präsentation, Diskussion & Problemlösung für die mündliche telc/Goethe B2-Prüfung',
      'Direkter Fokus auf Pflege, Ausbildung & Anerkennung in Deutschland',
    ],
    accent: 'red',
  },
  {
    id: 'live-c1-hochschule',
    levelBadge: 'C1 · Hochschule & telc',
    targetLevels: ['C1', 'C2'],
    titleDe: 'C1 Hochschule & Einzelcoaching (telc C1 · Goethe · TestDaF)',
    titleAr: 'دورة C1 للجامعة والتدريب الفردي مع الأستاذ خالد',
    formatDe: 'Kleingruppe oder 1:1 Intensiv-Coaching nach Terminabsprache',
    scheduleDe: 'Flexibel nach Absprache · Abend- & Wochenendtermine',
    durationDe: 'Individuell (6–10 Wochen oder Prüfungspaket)',
    groupSizeDe: 'Minigruppe (max. 6) oder 1:1 Einzelunterricht',
    nextStartDe: 'Jederzeit nach persönlicher Kurzberatung',
    highlightsDe: [
      'Wissenschaftliches Schreiben, Nominalstil & komplexe Argumentation',
      'Prüfungssimulation für telc C1 Hochschule, Goethe C1 & Vorstellungsgespräche',
      'Individueller Lernplan auf Basis deiner Stärken und Schwächen',
    ],
    accent: 'sky',
  },
] as const;

export const A1_TO_B2_LEVELS: readonly LearningCenterLevel[] = [
  'A1',
  'A2',
  'B1',
  'B2',
];

export interface A1ToB2PlacementOutcome {
  recommendedLevel: LearningCenterLevel;
  displayLevelLabelDe: string;
  displayLevelLabelAr: string;
  totalCorrect: number;
  totalQuestions: number;
  overallPercentage: number;
  levelBreakdown: LevelScoreStat[];
  summaryDe: string;
  summaryAr: string;
  recommendedExamDe: string;
  weakSkills: string[];
  recommendedCourse: LiveOnlineCourse;
  rawResult: PlacementResult;
}

/**
 * Filters the calibrated GoGermany placement bank to the 12 A1–B2 questions
 * (3 per CEFR level A1, A2, B1, B2) for a crisp 5-minute diagnostic test.
 */
export function getA1ToB2PlacementQuestions(
  allQuestions: readonly PlacementQuestion[]
): PlacementQuestion[] {
  return allQuestions.filter((q) => A1_TO_B2_LEVELS.includes(q.level));
}

/**
 * Evaluates the 5-minute A1–B2 placement test deterministically and maps
 * the result to the matching GoGermany live course.
 */
export function evaluateA1ToB2Placement(
  questions: readonly PlacementQuestion[],
  answersById: Record<string, string>
): A1ToB2PlacementOutcome {
  const a1ToB2Questions = getA1ToB2PlacementQuestions(questions);
  const rawResult = evaluatePlacementTest(a1ToB2Questions, answersById);
  const levelBreakdown = rawResult.levelBreakdown.filter((stat) =>
    A1_TO_B2_LEVELS.includes(stat.level)
  );

  // If all A1–B2 bands were mastered (>= 67%), rawResult returns 'C1' as next target.
  const masteredUpToB2 = rawResult.recommendedLevel === 'C1' || rawResult.recommendedLevel === 'C2';

  const recommendedLevel: LearningCenterLevel = masteredUpToB2
    ? 'B2'
    : rawResult.recommendedLevel;

  const displayLevelLabelDe = masteredUpToB2
    ? 'B2 sicher erreicht (Bereit für B2-Prüfung / C1)'
    : `Empfohlenes Kursniveau: ${recommendedLevel}`;

  const displayLevelLabelAr = masteredUpToB2
    ? 'مستوى B2 متقن (جاهز لامتحان B2 أو مستوى C1)'
    : `المستوى الموصى به لك: ${recommendedLevel}`;

  const summaryDe = masteredUpToB2
    ? 'Hervorragend! Du beherrschst alle Stufen von A1 bis B2 sicher. Du bist bereit für die B2-Prüfung (telc / Goethe / ÖSD) oder den direkten Einstieg in C1.'
    : rawResult.summaryDe;

  const summaryAr = masteredUpToB2
    ? 'ممتاز جداً! لقد أتقنت المستويات من A1 إلى B2 بثقة. أنت جاهز الآن لامتحان B2 أو الانتقال مباشرة إلى مستوى C1.'
    : rawResult.summaryAr;

  const recommendedExamDe = masteredUpToB2
    ? 'telc Deutsch B2 / Goethe-Zertifikat B2 / Einstieg in C1 Hochschule'
    : rawResult.recommendedExamDe;

  const lookupLevel: LearningCenterLevel = masteredUpToB2 ? 'C1' : recommendedLevel;
  const recommendedCourse =
    LIVE_ONLINE_COURSES.find((course) =>
      course.targetLevels.includes(lookupLevel)
    ) ?? LIVE_ONLINE_COURSES[0];

  return {
    recommendedLevel,
    displayLevelLabelDe,
    displayLevelLabelAr,
    totalCorrect: rawResult.totalCorrect,
    totalQuestions: rawResult.totalQuestions,
    overallPercentage: rawResult.overallPercentage,
    levelBreakdown,
    summaryDe,
    summaryAr,
    recommendedExamDe,
    weakSkills: rawResult.weakSkills,
    recommendedCourse,
    rawResult,
  };
}

/**
 * Builds a pre-filled WhatsApp registration URL for a live online course.
 */
export function buildCourseWhatsAppHref(
  courseTitle?: string,
  whatsappNumber: string = DEFAULT_CONTACT_SETTINGS.whatsapp
): string {
  const baseHref =
    buildWhatsAppHref(whatsappNumber) ?? 'https://wa.me/212607949632';
  const message = courseTitle
    ? `Hallo Prof. Khalid, ich interessiere mich für den GoGermany Live-Online-Kurs: "${courseTitle}". Bitte senden Sie mir Termine und Infos zur Anmeldung.`
    : 'Hallo Prof. Khalid, ich interessiere mich für einen GoGermany Live-Online-Kurs. Bitte senden Sie mir die nächsten Termine und Infos zur Anmeldung.';
  return `${baseHref}?text=${encodeURIComponent(message)}`;
}

/**
 * Builds a pre-filled WhatsApp consultation URL containing the user's placement test outcome.
 */
export function buildPlacementWhatsAppHref(
  outcome: Pick<
    A1ToB2PlacementOutcome,
    'recommendedLevel' | 'totalCorrect' | 'totalQuestions' | 'overallPercentage'
  >,
  whatsappNumber: string = DEFAULT_CONTACT_SETTINGS.whatsapp
): string {
  const baseHref =
    buildWhatsAppHref(whatsappNumber) ?? 'https://wa.me/212607949632';
  const message = `Hallo Prof. Khalid, ich habe gerade den kostenlosen GoGermany Einstufungstest gemacht: ${outcome.totalCorrect}/${outcome.totalQuestions} (${outcome.overallPercentage} %), Empfehlung: ${outcome.recommendedLevel}. Ich wünsche mir eine Kursberatung.`;
  return `${baseHref}?text=${encodeURIComponent(message)}`;
}

export function getTelegramContactHref(): string {
  return (
    resolveTelegramHref(DEFAULT_CONTACT_SETTINGS.telegram) ??
    'https://t.me/ProfKhalidde'
  );
}
