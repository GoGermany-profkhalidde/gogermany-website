import type { UserProfile } from '../types/account';
import type { ExamCenterProvider } from '../types/examCenter';
import type { LiveCefrLevel } from '../types/liveAiGenerator';
import { PUBLIC_ROUTE_PATHS } from './publicRouteLogic';
import {
  getSelfStudyLevelAreas,
  isOptionalAdvancedLevelUnlocked,
  type SelfStudyLevelAreaId,
} from './selfStudyDrilldownLogic';

export type GlobalPrimaryNavId =
  | 'start'
  | 'pruefungen-machen'
  | 'deutsch-lernen'
  | 'die-pruefungen'
  | 'newsroom'
  | 'ausbildung-studio'
  | 'online-kurse';

export type QuickBadgeId =
  | 'est'
  | 'A1'
  | 'A2'
  | 'B1'
  | 'B2'
  | 'C1'
  | 'C2'
  | 'ausbildung-studio'
  | 'telc'
  | 'goethe'
  | 'oesd';

export type QuickBadgeGroupId = 'niveau' | 'pruefung';

export interface QuickBadgeItem {
  id: QuickBadgeId;
  group: QuickBadgeGroupId;
  code: string;
  labelDe: string;
  ariaLabelDe: string;
  /** Distinct semantic badge background hex for the light osd.at micro-bar */
  badgeBgHex: string;
  /** High-contrast foreground text hex on top of badgeBgHex */
  badgeTextHex: string;
  /** Subtle tint surface for hover/active outline accents */
  badgeSoftBgHex: string;
  /** Optional: true for C1/C2 which are only active when unlocked/content is enabled */
  requiresAdvancedUnlock?: boolean;
  targetPath: string;
  testId: string;
}

export interface PrimaryNavItem {
  id: GlobalPrimaryNavId;
  labelDe: string;
  ariaLabelDe?: string;
  targetPath: string;
  isPrimaryAccent?: boolean;
  testId: string;
}

export type OsdPortalSelection =
  | { kind: 'level-overview'; level: LiveCefrLevel }
  | { kind: 'level-area'; level: LiveCefrLevel; area: SelfStudyLevelAreaId }
  | { kind: 'ausbildung-studio' }
  | { kind: 'exam-provider'; provider: ExamCenterProvider; level: LiveCefrLevel }
  | { kind: 'exams-overview' };

export interface OsdSidebarLevelGroup {
  level: LiveCefrLevel;
  code: LiveCefrLevel;
  examCodeLabel: string;
  badgeBgHex: string;
  titleDe: string;
  titleAr: string;
  areas: {
    id: SelfStudyLevelAreaId;
    labelDe: string;
    labelAr: string;
  }[];
}

export interface OsdOfficialResourceLink {
  labelDe: string;
  url: string;
  hostLabel: string;
}

export interface OsdDetailSpec {
  badgeCode: string;
  badgeSubLabel: string;
  badgeAccentHex: string;
  badgeTextHex: string;
  coverLabelDe: string;
  coverSubDe: string;
  heroTitleDe: string;
  heroSubtitleDe: string;
  goalHeadingDe: string;
  goalHeadingAr: string;
  kickerDe: string;
  titleDe: string;
  titleAr: string;
  goalSummaryDe: string;
  goalSummaryAr: string;
  primaryCtaDe: string;
  officialInfoUrl: string;
  officialInfoHost: string;
  keyFacts: string[];
  breadcrumbSegments: { label: string; selection?: OsdPortalSelection }[];
  officialResources: OsdOfficialResourceLink[];
  directPath: string;
}

export interface HomeOfficialExamCard {
  provider: ExamCenterProvider;
  order: 1 | 2 | 3;
  titleDe: string;
  subtitleCodes: string;
  levelBadge: string;
  badgeBgHex: string;
  highlighted?: boolean;
  highlightNoteDe?: string;
  descriptionDe: string;
  descriptionAr: string;
  officialHost: string;
  officialUrl: string;
  telcNewsroomLinkLabelDe?: string;
  testId: string;
}

export interface GlobalPortalSearchResult {
  id: string;
  titleDe: string;
  subtitleDe: string;
  badgeCode: string;
  badgeBgHex: string;
  badgeTextHex: string;
  action:
    | { type: 'osd'; selection: OsdPortalSelection }
    | { type: 'nav'; navId: GlobalPrimaryNavId }
    | { type: 'placement-test' };
}

/**
 * Exact 6 primary menu links in the deep marine-blue header:
 * Prüfungen machen · Deutsch lernen · Die Prüfungen · Newsroom · Ausbildung-Studio · Online-Kurse →
 */
export const PRIMARY_NAV_ITEMS: readonly PrimaryNavItem[] = [
  {
    id: 'pruefungen-machen',
    labelDe: 'Prüfungen machen',
    ariaLabelDe: 'Prüfungen machen – Modellprüfungen & Prüfungstraining',
    targetPath: `${PUBLIC_ROUTE_PATHS.selfStudy}?focus=telc&level=B1`,
    testId: 'global-nav-pruefungen-machen',
  },
  {
    id: 'deutsch-lernen',
    labelDe: 'Deutsch lernen',
    ariaLabelDe: 'Deutsch lernen – Sprachniveaus A1 bis B2',
    targetPath: `${PUBLIC_ROUTE_PATHS.selfStudy}?focus=A1`,
    testId: 'global-nav-deutsch-lernen',
  },
  {
    id: 'die-pruefungen',
    labelDe: 'Die Prüfungen',
    ariaLabelDe: 'Die Prüfungen (telc, Goethe, ÖSD)',
    targetPath: `${PUBLIC_ROUTE_PATHS.selfStudy}?focus=pruefungen`,
    testId: 'global-nav-die-pruefungen',
  },
  {
    id: 'newsroom',
    labelDe: 'Newsroom',
    ariaLabelDe: 'Newsroom – Aktuelles aus Deutschland & telc-Meldungen',
    targetPath: PUBLIC_ROUTE_PATHS.newsroom,
    testId: 'global-nav-newsroom',
  },
  {
    id: 'ausbildung-studio',
    labelDe: 'Ausbildung-Studio',
    ariaLabelDe: 'Ausbildung-Studio – Ausbildung & Arbeit in Deutschland',
    targetPath: `${PUBLIC_ROUTE_PATHS.selfStudy}?focus=ausbildung-studio`,
    testId: 'global-nav-ausbildung-studio',
  },
  {
    id: 'online-kurse',
    labelDe: 'Online-Kurse',
    ariaLabelDe: 'Online-Kurse mit Prof. Khalid',
    targetPath: PUBLIC_ROUTE_PATHS.onlineCourses,
    isPrimaryAccent: true,
    testId: 'global-nav-online-kurse',
  },
];

/**
 * Colored Quick-Select Badges for the light top micro-bar directly above the marine-blue header:
 * EST (Blau), A1 (Rot/Orange), A2 (Gelb/Gold), B1 (Grün/Limette), B2 (Dunkelgrün),
 * C1 / C2 (Türkis/Blau – nur aktiv, wenn Inhalte freigeschaltet sind), Ausbildung (Gold/Amber).
 */
export const QUICK_BADGE_ITEMS: readonly QuickBadgeItem[] = [
  {
    id: 'est',
    group: 'niveau',
    code: 'EST',
    labelDe: 'EST',
    ariaLabelDe: 'EST – Einstufungstest gratis starten',
    badgeBgHex: '#2563EB',
    badgeTextHex: '#FFFFFF',
    badgeSoftBgHex: '#DBEAFE',
    targetPath: PUBLIC_ROUTE_PATHS.placementTest,
    testId: 'quick-badge-est',
  },
  {
    id: 'A1',
    group: 'niveau',
    code: 'A1',
    labelDe: 'A1',
    ariaLabelDe: 'Niveau A1 – Anfänger öffnen',
    badgeBgHex: '#EA580C',
    badgeTextHex: '#FFFFFF',
    badgeSoftBgHex: '#FFEDD5',
    targetPath: `${PUBLIC_ROUTE_PATHS.selfStudy}?focus=A1`,
    testId: 'quick-badge-A1',
  },
  {
    id: 'A2',
    group: 'niveau',
    code: 'A2',
    labelDe: 'A2',
    ariaLabelDe: 'Niveau A2 – Grundlagen öffnen',
    badgeBgHex: '#D99B00',
    badgeTextHex: '#0F2B5B',
    badgeSoftBgHex: '#FEF3C7',
    targetPath: `${PUBLIC_ROUTE_PATHS.selfStudy}?focus=A2`,
    testId: 'quick-badge-A2',
  },
  {
    id: 'B1',
    group: 'niveau',
    code: 'B1',
    labelDe: 'B1',
    ariaLabelDe: 'Niveau B1 – Mittelstufe öffnen',
    badgeBgHex: '#65A30D',
    badgeTextHex: '#FFFFFF',
    badgeSoftBgHex: '#ECFCCB',
    targetPath: `${PUBLIC_ROUTE_PATHS.selfStudy}?focus=B1`,
    testId: 'quick-badge-B1',
  },
  {
    id: 'B2',
    group: 'niveau',
    code: 'B2',
    labelDe: 'B2',
    ariaLabelDe: 'Niveau B2 – Gute Mittelstufe öffnen',
    badgeBgHex: '#15803D',
    badgeTextHex: '#FFFFFF',
    badgeSoftBgHex: '#DCFCE7',
    targetPath: `${PUBLIC_ROUTE_PATHS.selfStudy}?focus=B2`,
    testId: 'quick-badge-B2',
  },
  {
    id: 'C1',
    group: 'niveau',
    code: 'C1',
    labelDe: 'C1',
    ariaLabelDe: 'Niveau C1 – Fortgeschritten öffnen',
    badgeBgHex: '#0891B2',
    badgeTextHex: '#FFFFFF',
    badgeSoftBgHex: '#CFFAFE',
    requiresAdvancedUnlock: true,
    targetPath: `${PUBLIC_ROUTE_PATHS.selfStudy}?focus=C1`,
    testId: 'quick-badge-C1',
  },
  {
    id: 'C2',
    group: 'niveau',
    code: 'C2',
    labelDe: 'C2',
    ariaLabelDe: 'Niveau C2 – Exzellenz öffnen',
    badgeBgHex: '#0284C7',
    badgeTextHex: '#FFFFFF',
    badgeSoftBgHex: '#E0F2FE',
    requiresAdvancedUnlock: true,
    targetPath: `${PUBLIC_ROUTE_PATHS.selfStudy}?focus=C2`,
    testId: 'quick-badge-C2',
  },
  {
    id: 'ausbildung-studio',
    group: 'niveau',
    code: 'Ausbildung',
    labelDe: 'Ausbildung',
    ariaLabelDe: 'Ausbildung-Studio öffnen',
    badgeBgHex: '#B45309',
    badgeTextHex: '#FFFFFF',
    badgeSoftBgHex: '#FEF3C7',
    targetPath: `${PUBLIC_ROUTE_PATHS.selfStudy}?focus=ausbildung-studio`,
    testId: 'quick-badge-ausbildung-studio',
  },
  {
    id: 'telc',
    group: 'pruefung',
    code: 'telc',
    labelDe: 'telc',
    ariaLabelDe: 'telc Prüfungen öffnen',
    badgeBgHex: '#DC2626',
    badgeTextHex: '#FFFFFF',
    badgeSoftBgHex: '#FEE2E2',
    targetPath: `${PUBLIC_ROUTE_PATHS.selfStudy}?focus=telc&level=B1`,
    testId: 'quick-badge-telc',
  },
  {
    id: 'goethe',
    group: 'pruefung',
    code: 'Goethe',
    labelDe: 'Goethe',
    ariaLabelDe: 'Goethe-Zertifikat Prüfungen öffnen',
    badgeBgHex: '#15803D',
    badgeTextHex: '#FFFFFF',
    badgeSoftBgHex: '#DCFCE7',
    targetPath: `${PUBLIC_ROUTE_PATHS.selfStudy}?focus=goethe&level=B1`,
    testId: 'quick-badge-goethe',
  },
  {
    id: 'oesd',
    group: 'pruefung',
    code: 'ÖSD',
    labelDe: 'ÖSD',
    ariaLabelDe: 'ÖSD Prüfungen öffnen',
    badgeBgHex: '#1D4ED8',
    badgeTextHex: '#FFFFFF',
    badgeSoftBgHex: '#DBEAFE',
    targetPath: `${PUBLIC_ROUTE_PATHS.selfStudy}?focus=oesd&level=B1`,
    testId: 'quick-badge-oesd',
  },
];

export const NIVEAU_QUICK_BADGES = QUICK_BADGE_ITEMS.filter(
  (item) => item.group === 'niveau'
);

export const PRUEFUNG_QUICK_BADGES = QUICK_BADGE_ITEMS.filter(
  (item) => item.group === 'pruefung'
);

/**
 * Exact 3 official exam cards for the homepage section "Offizielle Prüfungen vorbereiten"
 * in strict required order: 1. telc (highlighted first), 2. Goethe-Zertifikat, 3. ÖSD.
 */
export const HOME_OFFICIAL_EXAM_CARDS: readonly HomeOfficialExamCard[] = [
  {
    provider: 'telc',
    order: 1,
    titleDe: 'telc Deutsch',
    subtitleCodes: 'telc A1 · A2 · B1 · B2 & Pflege',
    levelBadge: 'A1–B2',
    badgeBgHex: '#DC2626',
    highlighted: true,
    highlightNoteDe: 'Beliebteste Prüfung in Marokko',
    descriptionDe:
      'Modellprüfungen, Sprachbausteine und Spezial-Trainings für Ausbildung, Pflege und Visum.',
    descriptionAr:
      'الأكثر طلباً في المغرب: نماذج امتحانات telc مع القواعد والتدريبات الخاصة للتكوين المهني والتمريض.',
    officialHost: 'telc.net',
    officialUrl: 'https://www.telc.net/sprachpruefungen/deutsch/',
    telcNewsroomLinkLabelDe: 'telc-Meldungen im Newsroom →',
    testId: 'home-exam-card-telc',
  },
  {
    provider: 'goethe',
    order: 2,
    titleDe: 'Goethe-Zertifikat',
    subtitleCodes: 'Start Deutsch 1–2 · B1 · B2',
    levelBadge: 'A1–B2',
    badgeBgHex: '#15803D',
    descriptionDe:
      'Modulares Training für Lesen, Hören, Schreiben und Sprechen nach Goethe-Institut-Standard.',
    descriptionAr:
      'تدريب منظم لشهادة Goethe-Zertifikat في المهارات الأربع وفق المعايير الرسمية لمعهد غوته.',
    officialHost: 'goethe.de',
    officialUrl: 'https://www.goethe.de/de/spr/prf.html',
    testId: 'home-exam-card-goethe',
  },
  {
    provider: 'oesd',
    order: 3,
    titleDe: 'ÖSD',
    subtitleCodes: 'ZB1 · ZB2 · ZB2/PMB',
    levelBadge: 'A1–B2',
    badgeBgHex: '#0F2B5B',
    descriptionDe:
      'Klare Vorbereitung auf ÖSD Zertifikat ZA1–ZB2 / PMB mit Aufgaben für den D-A-CH-Raum.',
    descriptionAr:
      'تحضير واضح وممنهج لامتحانات ÖSD (ZB1 و ZB2 / PMB) المعترف بها في ألمانيا والنمسا وسويسرا.',
    officialHost: 'osd.at',
    officialUrl: 'https://www.osd.at/pruefungen/',
    testId: 'home-exam-card-oesd',
  },
];

export function isQuickBadgeInteractive(
  badge: QuickBadgeItem,
  currentUser: UserProfile | null | undefined
): boolean {
  if (!badge.requiresAdvancedUnlock) return true;
  if (badge.id === 'C1' || badge.id === 'C2') {
    return isOptionalAdvancedLevelUnlocked(badge.id, currentUser);
  }
  return true;
}

const LEVEL_CATALOG: Record<
  LiveCefrLevel,
  {
    examCodeLabel: string;
    shortBadge: string;
    badgeBgHex: string;
    badgeTextHex: string;
    heroTitleDe: string;
    heroSubtitleDe: string;
    titleDe: string;
    titleAr: string;
    goalDe: string;
    goalAr: string;
    facts: string[];
  }
> = {
  A1: {
    examCodeLabel: 'A1 – ZA1',
    shortBadge: 'A1 / ZA1',
    badgeBgHex: '#EA580C',
    badgeTextHex: '#FFFFFF',
    heroTitleDe: 'A1 – Alle Bereiche',
    heroSubtitleDe:
      'Einstieg in die deutsche Sprache für marokkanische Bewerber · Start Deutsch 1 / ZA1',
    titleDe: 'A1 – Anfänger (Start Deutsch 1 / ZA1)',
    titleAr: 'المستوى A1 · المبتدئون (أساسيات اللغة الألمانية)',
    goalDe:
      'Sicherer Einstieg in die deutsche Sprache: sich vorstellen, einfache Alltagsgespräche führen, Formulare ausfüllen und gezielt auf Start Deutsch 1 (telc / Goethe) sowie ÖSD ZA1 vorbereiten.',
    goalAr:
      'بداية منظمة وواضحة في اللغة الألمانية: التعريف بالنفس، المحادثات اليومية البسيطة، ملء الاستمارات والتحضير الممنهج لامتحانات telc و Goethe و ÖSD ZA1.',
    facts: [
      'Niveau A1 (GER)',
      '8 Lernbereiche',
      'telc A1 · Goethe A1 · ÖSD ZA1',
      'Deutsch & Arabisch / Darija',
    ],
  },
  A2: {
    examCodeLabel: 'A2 – ZA2',
    shortBadge: 'A2 / ZA2',
    badgeBgHex: '#D99B00',
    badgeTextHex: '#0F2B5B',
    heroTitleDe: 'A2 – Alle Bereiche',
    heroSubtitleDe:
      'Alltagssichere Grundlagen & Prüfungstraining · Start Deutsch 2 / ZA2',
    titleDe: 'A2 – Grundlagen (Start Deutsch 2 / ZA2)',
    titleAr: 'المستوى A2 · الأساسيات والتواصل اليومي',
    goalDe:
      'Alltagssituationen selbstständig meistern: Termine vereinbaren, über Familie, Arbeit und Freizeit sprechen, kurze Nachrichten schreiben und sicher für telc A2, Goethe A2 und ÖSD ZA2 trainieren.',
    goalAr:
      'إتقان مواقف الحياة اليومية باستقلالية: حجز المواعيد، الحديث عن العمل والأسرة، كتابة رسائل قصيرة والتدريب على امتحانات A2 الرسمية.',
    facts: [
      'Niveau A2 (GER)',
      '8 Lernbereiche',
      'telc A2 · Goethe A2 · ÖSD ZA2',
      'Dialoge & Lösungsblätter',
    ],
  },
  B1: {
    examCodeLabel: 'B1 – ZB1',
    shortBadge: 'B1 / ZB1',
    badgeBgHex: '#65A30D',
    badgeTextHex: '#FFFFFF',
    heroTitleDe: 'B1 – Alle Bereiche (ZB1)',
    heroSubtitleDe:
      'Vorbereitung & Modellprüfungen für marokkanische Bewerber · Niveau B1 (ZB1)',
    titleDe: 'B1 – ZB1 · Mittelstufe',
    titleAr: 'المستوى المتوسط B1 · التأهيل للامتحانات والتكوين المهني',
    goalDe:
      'Selbstständige Sprachverwendung für Alltag, Beruf, Ausbildung und Einbürgerung: klare Texte verstehen, persönliche und formelle Briefe schreiben und komplett für telc B1, Goethe B1 und ÖSD ZB1 trainieren.',
    goalAr:
      'استعمال مستقل للغة الألمانية في الحياة اليومية والعمل والتكوين المهني: فهم النصوص، كتابة الرسائل الرسمية، والتحضير الشامل لامتحانات telc B1 و Goethe B1 و ÖSD ZB1.',
    facts: [
      'Niveau B1 (GER)',
      '8 Lernbereiche + Mündlicher Prüfer',
      'telc B1 · Goethe B1 · ÖSD ZB1',
      'B1 telc Spezial inklusive',
    ],
  },
  B2: {
    examCodeLabel: 'B2 – ZB2 / PMB',
    shortBadge: 'B2 / ZB2',
    badgeBgHex: '#15803D',
    badgeTextHex: '#FFFFFF',
    heroTitleDe: 'B2 – Alle Bereiche (ZB2 / PMB)',
    heroSubtitleDe:
      'Vorbereitung für Ausbildung, Pflege, Anerkennung & Studium · Niveau B2 (ZB2 / PMB)',
    titleDe: 'B2 – ZB2 / PMB · Gute Mittelstufe',
    titleAr: 'المستوى المتوسط المتقدم B2 · العمل والتمريض والدراسة',
    goalDe:
      'Fließendes, differenziertes Deutsch für Pflege, Beruf, Anerkennung und Studium: komplexe Fachtexte erfassen, präzise argumentieren und gezielt für telc B2, Goethe B2 sowie ÖSD ZB2 / PMB trainieren.',
    goalAr:
      'ألمانية متقدمة وواضحة للعمل في التمريض والمهن والدراسة الجامعية: فهم النصوص المتخصصة، الحجاج المنظم، والتحضير المركّز لامتحانات telc B2 و Goethe B2 و ÖSD ZB2.',
    facts: [
      'Niveau B2 (GER)',
      '8 Lernbereiche + KI-Prüfer',
      'telc B2 · Goethe B2 · ÖSD ZB2',
      'B2 telc Spezial & Masterclass',
    ],
  },
  C1: {
    examCodeLabel: 'C1 – ZC1',
    shortBadge: 'C1 / ZC1',
    badgeBgHex: '#0891B2',
    badgeTextHex: '#FFFFFF',
    heroTitleDe: 'C1 – Alle Bereiche (ZC1)',
    heroSubtitleDe:
      'Hochschule, Medizin & Fachsprache · Niveau C1 (telc C1 / Goethe / ÖSD ZC1)',
    titleDe: 'C1 – Fortgeschritten (Hochschule & Fachsprache)',
    titleAr: 'المستوى المتقدم C1 · الجامعة واللغة التخصصية',
    goalDe:
      'Anspruchsvolle Texte sicher erschließen, strukturiert wissenschaftlich und beruflich argumentieren sowie gezielt für telc C1 Hochschule, Goethe C1 und ÖSD ZC1 vorbereiten.',
    goalAr:
      'فهم النصوص الأكاديمية والمهنية المعقدة والتعبير بدقة عالية للتحضير لامتحانات C1 الرسمية.',
    facts: ['Niveau C1 (GER)', '8 Lernbereiche', 'telc C1 · Goethe C1 · ÖSD ZC1'],
  },
  C2: {
    examCodeLabel: 'C2 – ZC2',
    shortBadge: 'C2 / ZC2',
    badgeBgHex: '#0284C7',
    badgeTextHex: '#FFFFFF',
    heroTitleDe: 'C2 – Alle Bereiche (ZC2)',
    heroSubtitleDe:
      'Höchste Sprachbeherrschung & Stilistik · Niveau C2 (Goethe C2 / ÖSD ZC2)',
    titleDe: 'C2 – Exzellenz & Sprachbeherrschung',
    titleAr: 'مستوى الإتقان C2 · أعلى درجات الطلاقة والدقة',
    goalDe:
      'Nahezu muttersprachliche Präzision in Stilistik, Argumentation und Hör-/Leseverstehen – optimiert für Goethe C2 und ÖSD ZC2.',
    goalAr:
      'دقة لغوية عالية جداً في الأسلوب والفهم والتعبير الشفوي والكتابي للتحضير لامتحانات C2.',
    facts: ['Niveau C2 (GER)', '8 Lernbereiche', 'Goethe C2 · ÖSD ZC2'],
  },
};

const AREA_DETAIL_DESCRIPTIONS: Record<
  SelfStudyLevelAreaId,
  {
    labelDe: string;
    labelAr: string;
    goalDe: (level: LiveCefrLevel) => string;
    goalAr: (level: LiveCefrLevel) => string;
  }
> = {
  grammatik: {
    labelDe: 'Grammatik',
    labelAr: 'القواعد',
    goalDe: (level) =>
      `Alle zentralen Grammatikstrukturen für Niveau ${level} klar erklärt – mit Beispielen, arabischer/Darija-Sprachbrücke, interaktiven Übungen und Lösungen.`,
    goalAr: (level) =>
      `شرح واضح ومبسّط لجميع قواعد المستوى ${level} مع أمثلة تطبيقية وشرح بالعربية والدارجة وتمارين تفاعلية مع الحلول.`,
  },
  wortschatz: {
    labelDe: 'Wortschatz',
    labelAr: 'المفردات',
    goalDe: (level) =>
      `Prüfungsrelevanter Grund- und Aufbauwortschatz für ${level}: thematische Wortlisten mit Artikeln, Pluralformen, Aussprache und interaktivem Vokabeltraining.`,
    goalAr: (level) =>
      `أهم المفردات المطلوبة في المستوى ${level} مع أدوات التعريف والجمع والنطق وتمارين تفاعلية لترسيخ الكلمات.`,
  },
  hoeren: {
    labelDe: 'Hören',
    labelAr: 'الاستماع',
    goalDe: (level) =>
      `Realistische Hörtexte, Durchsagen und Prüfungsaufgaben auf Niveau ${level} – trainiere globales, selektives und detailliertes Hörverstehen.`,
    goalAr: (level) =>
      `نصوص استماع واقعية وتدريبات مطابقة للامتحانات الرسمية لمستوى ${level} لتقوية الفهم السمعي بثقة.`,
  },
  lesen: {
    labelDe: 'Lesen',
    labelAr: 'القراءة',
    goalDe: (level) =>
      `Authentische Lesetexte, Zuordnungsaufgaben und Strategien für ${level} – ideal für telc, Goethe-Zertifikat und ÖSD Leseverstehen.`,
    goalAr: (level) =>
      `نصوص قراءة متنوعة مع أسئلة الفهم والاستراتيجيات العملية لاجتياز قسم القراءة في امتحانات ${level}.`,
  },
  schreiben: {
    labelDe: 'Schreiben',
    labelAr: 'الكتابة',
    goalDe: (level) =>
      `Briefe, E-Mails, Beschwerden, Bitten und Redemittel-Bausteine für Niveau ${level} – inklusive strukturierter Schreibaufgaben und Musterlösungen.`,
    goalAr: (level) =>
      `تدريب عملي على كتابة الرسائل والإيميلات والعبارات الجاهزة (Redemittel) المطلوبة في مستوى ${level} مع نماذج محلولة.`,
  },
  sprechen: {
    labelDe: 'Sprechen',
    labelAr: 'المحادثة',
    goalDe: (level) =>
      level === 'B1' || level === 'B2'
        ? `Gezieltes Sprechtraining für ${level} mit Präsentation, Diskussion, Problemlösung und unserem interaktiven mündlichen Prüfer.`
        : `Alltagsdialoge, Vorstellung, Fragen stellen und Sprechbausteine gezielt für Niveau ${level} – ideal zur sicheren Prüfungsvorbereitung.`,
    goalAr: (level) =>
      level === 'B1' || level === 'B2'
        ? `تدريب شفوي متكامل لمستوى ${level} يشمل العرض والنقاش والتخطيط مع الممتحن الشفوي التفاعلي.`
        : `حوارات يومية وعبارات جاهزة للتعريف بالنفس وطرح الأسئلة في امتحان المحادثة لمستوى ${level}.`,
  },
  pruefungstraining: {
    labelDe: 'Prüfungstraining',
    labelAr: 'التحضير للامتحان',
    goalDe: (level) =>
      `Komplette Modelltests, prüfungsnahe Aufgabenformate und Zeitmanagement gezielt für Niveau ${level} (telc, Goethe-Zertifikat und ÖSD).`,
    goalAr: (level) =>
      `نماذج امتحانات كاملة وتدريبات مطابقة للصيغة الرسمية لمستوى ${level} في telc و Goethe و ÖSD.`,
  },
  uebungsblaetter: {
    labelDe: 'Arbeitsblätter',
    labelAr: 'أوراق العمل',
    goalDe: (level) =>
      `Strukturierte Übungs- und Arbeitsblätter, Lösungsblätter, Redewendungen sowie das GoGermany Lehrbuch für Niveau ${level}.`,
    goalAr: (level) =>
      `أوراق عمل وتمارين منظمة مع أوراق الحلول وكتاب GoGermany التعليمي المخصص لمستوى ${level}.`,
  },
};

const PROVIDER_META: Record<
  ExamCenterProvider,
  {
    badgeCode: string;
    nameDe: string;
    accentHex: string;
    officialUrl: string;
    officialHost: string;
    levelLabel: (level: LiveCefrLevel) => string;
    subtitleDe: (level: LiveCefrLevel) => string;
    shortCode: (level: LiveCefrLevel) => string;
    goalDe: (level: LiveCefrLevel) => string;
    goalAr: (level: LiveCefrLevel) => string;
  }
> = {
  telc: {
    badgeCode: 'telc',
    nameDe: 'telc Deutsch',
    accentHex: '#DC2626',
    officialUrl: 'https://www.telc.net/sprachpruefungen/deutsch/',
    officialHost: 'telc.net',
    levelLabel: (level) => `telc Deutsch ${level}`,
    subtitleDe: (level) =>
      `Vorbereitung & Modellprüfungen für marokkanische Bewerber · telc Deutsch ${level}`,
    shortCode: (level) => `telc ${level}`,
    goalDe: (level) =>
      `Offizielles telc-Prüfungsformat für Niveau ${level}: Leseverstehen, Sprachbausteine, Hörverstehen, Schriftlicher Ausdruck und Mündliche Prüfung – inklusive unserer Spezial-Trainingsmodule.`,
    goalAr: (level) =>
      `التحضير الشامل لامتحان telc الرسمي للمستوى ${level}: القراءة، القواعد اللغوية (Sprachbausteine)، الاستماع، الكتابة والمحادثة مع نماذج تطبيقية.`,
  },
  goethe: {
    badgeCode: 'Goethe',
    nameDe: 'Goethe-Zertifikat',
    accentHex: '#15803D',
    officialUrl: 'https://www.goethe.de/de/spr/prf.html',
    officialHost: 'goethe.de',
    levelLabel: (level) => `Goethe-Zertifikat ${level}`,
    subtitleDe: (level) =>
      `Modulares Prüfungstraining nach Goethe-Institut-Standard · Niveau ${level}`,
    shortCode: (level) => `Goethe ${level}`,
    goalDe: (level) =>
      `Modulares Prüfungstraining für das Goethe-Zertifikat ${level}: Lesen, Hören, Schreiben und Sprechen nach den aktuellen Bewertungskriterien des Goethe-Instituts.`,
    goalAr: (level) =>
      `تدريب منظم لشهادة Goethe-Zertifikat للمستوى ${level} في المهارات الأربع (القراءة، الاستماع، الكتابة، المحادثة) وفق المعايير الرسمية.`,
  },
  oesd: {
    badgeCode: 'ÖSD',
    nameDe: 'ÖSD Zertifikat',
    accentHex: '#0F2B5B',
    officialUrl: 'https://www.osd.at/pruefungen/',
    officialHost: 'osd.at',
    levelLabel: (level) => {
      if (level === 'A1') return 'ÖSD Zertifikat A1';
      if (level === 'A2') return 'ÖSD Zertifikat A2';
      if (level === 'B1') return 'ÖSD Zertifikat B1';
      if (level === 'B2') return 'ÖSD Zertifikat B2 (ZB2 / PMB)';
      return `ÖSD Zertifikat ${level}`;
    },
    subtitleDe: (level) => {
      const code =
        level === 'B2' ? 'ZB2 / PMB' : `Z${level}`;
      return `Vorbereitung & Modellprüfungen für marokkanische Bewerber · Niveau ${level} (${code})`;
    },
    shortCode: (level) =>
      level === 'B2' ? 'B2 / ZB2 · PMB' : `${level} / Z${level}`,
    goalDe: (level) =>
      `Klar strukturiertes ÖSD-Prüfungstraining für ${level}: kommunikative Aufgaben aus dem deutschsprachigen Raum (Deutschland, Österreich, Schweiz) für Lesen, Hören, Schreiben und Sprechen.`,
    goalAr: (level) =>
      `تحضير واضح لامتحان ÖSD للمستوى ${level} يشمل القراءة والاستماع والكتابة والمحادثة مع مراعاة الصيغ الرسمية المعتمدة في ألمانيا والنمسا وسويسرا.`,
  },
};

const VALID_LEVELS = new Set<LiveCefrLevel>(['A1', 'A2', 'B1', 'B2', 'C1', 'C2']);
const VALID_AREAS = new Set<SelfStudyLevelAreaId>([
  'grammatik',
  'wortschatz',
  'hoeren',
  'lesen',
  'schreiben',
  'sprechen',
  'pruefungstraining',
  'uebungsblaetter',
]);

export function parseOsdSelectionFromSearch(search: string): OsdPortalSelection {
  const params = new URLSearchParams(search.startsWith('?') ? search.slice(1) : search);
  const rawFocus = (params.get('focus') ?? '').trim();
  const rawFocusLower = rawFocus.toLowerCase();
  const rawFocusUpper = rawFocus.toUpperCase() as LiveCefrLevel;
  const rawLevelUpper = (params.get('level') ?? '').trim().toUpperCase() as LiveCefrLevel;
  const rawArea = (params.get('area') ?? '').trim().toLowerCase() as SelfStudyLevelAreaId;

  if (rawFocusLower === 'pruefungen' || rawFocusLower === 'die-pruefungen') {
    return { kind: 'exams-overview' };
  }

  if (rawFocusLower === 'ausbildung-studio' || rawFocusLower === 'ausbildung') {
    return { kind: 'ausbildung-studio' };
  }

  if (
    rawFocusLower === 'telc' ||
    rawFocusLower === 'goethe' ||
    rawFocusLower === 'oesd' ||
    rawFocusLower === 'osd'
  ) {
    const provider: ExamCenterProvider =
      rawFocusLower === 'osd' ? 'oesd' : (rawFocusLower as ExamCenterProvider);
    const level: LiveCefrLevel = VALID_LEVELS.has(rawLevelUpper) ? rawLevelUpper : 'B1';
    return { kind: 'exam-provider', provider, level };
  }

  if (VALID_LEVELS.has(rawFocusUpper)) {
    if (VALID_AREAS.has(rawArea)) {
      return { kind: 'level-area', level: rawFocusUpper, area: rawArea };
    }
    return { kind: 'level-overview', level: rawFocusUpper };
  }

  return { kind: 'level-overview', level: 'A1' };
}

export function serializeOsdSelectionToPath(selection: OsdPortalSelection): string {
  switch (selection.kind) {
    case 'level-overview':
      return `${PUBLIC_ROUTE_PATHS.selfStudy}?focus=${selection.level}`;
    case 'level-area':
      return `${PUBLIC_ROUTE_PATHS.selfStudy}?focus=${selection.level}&area=${selection.area}`;
    case 'ausbildung-studio':
      return `${PUBLIC_ROUTE_PATHS.selfStudy}?focus=ausbildung-studio`;
    case 'exam-provider':
      return `${PUBLIC_ROUTE_PATHS.selfStudy}?focus=${selection.provider}&level=${selection.level}`;
    case 'exams-overview':
      return `${PUBLIC_ROUTE_PATHS.selfStudy}?focus=pruefungen`;
  }
}

export function resolveActiveQuickBadgeId(
  context:
    | { screen: 'home' }
    | { screen: 'placement-test' }
    | { screen: 'online-courses' }
    | { screen: 'newsroom' }
    | { screen: 'osd-portal'; selection: OsdPortalSelection }
    | { screen: 'learn-workspace'; level: LiveCefrLevel }
    | { screen: 'exam-workspace'; provider: ExamCenterProvider; level: LiveCefrLevel }
    | { screen: 'exam-provider'; level: LiveCefrLevel }
    | { screen: 'career-hub' }
): QuickBadgeId | null {
  switch (context.screen) {
    case 'placement-test':
      return 'est';
    case 'career-hub':
      return 'ausbildung-studio';
    case 'learn-workspace':
      return context.level;
    case 'exam-workspace':
      return context.level;
    case 'exam-provider':
      return context.level;
    case 'osd-portal': {
      const sel = context.selection;
      if (sel.kind === 'ausbildung-studio') return 'ausbildung-studio';
      if (sel.kind === 'exam-provider') return sel.level;
      if (sel.kind === 'exams-overview') return null;
      return sel.level;
    }
    case 'home':
    case 'online-courses':
    case 'newsroom':
    default:
      return null;
  }
}

export function resolveActivePrimaryNavId(
  context:
    | { screen: 'home' }
    | { screen: 'placement-test' }
    | { screen: 'online-courses' }
    | { screen: 'newsroom' }
    | { screen: 'osd-portal'; selection: OsdPortalSelection }
    | { screen: 'learn-workspace' }
    | { screen: 'exam-workspace' }
    | { screen: 'exam-provider' }
    | { screen: 'career-hub' }
): GlobalPrimaryNavId {
  switch (context.screen) {
    case 'home':
      return 'start';
    case 'placement-test':
      return 'pruefungen-machen';
    case 'online-courses':
      return 'online-kurse';
    case 'newsroom':
      return 'newsroom';
    case 'career-hub':
      return 'ausbildung-studio';
    case 'exam-workspace':
    case 'exam-provider':
      return 'pruefungen-machen';
    case 'osd-portal':
      if (context.selection.kind === 'ausbildung-studio') return 'ausbildung-studio';
      if (context.selection.kind === 'exams-overview') return 'die-pruefungen';
      if (context.selection.kind === 'exam-provider') return 'die-pruefungen';
      return 'deutsch-lernen';
    case 'learn-workspace':
    default:
      return 'deutsch-lernen';
  }
}

export function getOsdSidebarLevelGroups(
  currentUser: UserProfile | null | undefined
): OsdSidebarLevelGroup[] {
  const levels: LiveCefrLevel[] = ['A1', 'A2', 'B1', 'B2'];
  if (isOptionalAdvancedLevelUnlocked('C1', currentUser)) {
    levels.push('C1');
  }
  if (isOptionalAdvancedLevelUnlocked('C2', currentUser)) {
    levels.push('C2');
  }

  return levels.map((level) => {
    const meta = LEVEL_CATALOG[level];
    const areas = getSelfStudyLevelAreas(level).map((area) => ({
      id: area.id,
      labelDe: AREA_DETAIL_DESCRIPTIONS[area.id].labelDe,
      labelAr: AREA_DETAIL_DESCRIPTIONS[area.id].labelAr,
    }));
    return {
      level,
      code: level,
      examCodeLabel: meta.examCodeLabel,
      badgeBgHex: meta.badgeBgHex,
      titleDe: meta.titleDe,
      titleAr: meta.titleAr,
      areas,
    };
  });
}

export function getOsdDetailSpec(selection: OsdPortalSelection): OsdDetailSpec {
  if (selection.kind === 'exams-overview') {
    return {
      badgeCode: 'PRÜF',
      badgeSubLabel: 'A1–B2',
      badgeAccentHex: '#0F2B5B',
      badgeTextHex: '#FFFFFF',
      coverLabelDe: 'Offizielle Prüfungen',
      coverSubDe: 'telc · Goethe · ÖSD',
      heroTitleDe: 'Die Prüfungen – telc, Goethe-Zertifikat & ÖSD',
      heroSubtitleDe:
        'Alle offiziellen Deutschprüfungen für Marokko, Ausbildung, Pflege, Visum & Studium im Überblick',
      goalHeadingDe: 'Prüfungsziel & Vergleich',
      goalHeadingAr: 'مقارنة الشهادات الرسمية والأهداف',
      kickerDe: 'GoGermany.club · Offizielle Prüfungsübersicht',
      titleDe: 'Offizielle Prüfungen vorbereiten (telc · Goethe · ÖSD)',
      titleAr: 'التحضير الرسمي لامتحانات اللغة الألمانية المعتمدة',
      goalSummaryDe:
        'Wähle deinen Prüfungsanbieter (telc, Goethe-Zertifikat oder ÖSD) und dein Zielniveau von A1 bis B2. Zu jeder Prüfung findest du interaktive Modelltests, Musterlösungen, Übungsblätter (PDF) und direkte Links zu den offiziellen Prüfungsseiten.',
      goalSummaryAr:
        'اختر الشهادة المطلوبة (telc أو Goethe أو ÖSD) والمستوى المناسب من A1 إلى B2 مع نماذج امتحانات تفاعلية وأوراق عمل PDF وروابط رسمية مباشرة.',
      primaryCtaDe: 'Modellprüfung starten',
      officialInfoUrl: 'https://www.telc.net/sprachpruefungen/deutsch/',
      officialInfoHost: 'telc.net',
      keyFacts: [
        'telc Deutsch A1–B2 (Beliebteste Prüfung in Marokko)',
        'Goethe-Zertifikat A1–B2',
        'ÖSD ZA1 · ZA2 · ZB1 · ZB2 / PMB',
      ],
      breadcrumbSegments: [{ label: 'Die Prüfungen' }],
      officialResources: [
        {
          labelDe: 'telc Offizielle Prüfungsseite (telc.net)',
          url: 'https://www.telc.net/sprachpruefungen/deutsch/',
          hostLabel: 'telc.net',
        },
        {
          labelDe: 'Goethe-Institut Prüfungen (goethe.de)',
          url: 'https://www.goethe.de/de/spr/prf.html',
          hostLabel: 'goethe.de',
        },
        {
          labelDe: 'ÖSD Prüfungen & Modellsätze (osd.at)',
          url: 'https://www.osd.at/pruefungen/',
          hostLabel: 'osd.at',
        },
      ],
      directPath: serializeOsdSelectionToPath(selection),
    };
  }

  if (selection.kind === 'ausbildung-studio') {
    return {
      badgeCode: 'JOB',
      badgeSubLabel: 'Karriere',
      badgeAccentHex: '#B45309',
      badgeTextHex: '#FFFFFF',
      coverLabelDe: 'Ausbildung-Studio',
      coverSubDe: 'Beruf & Visum',
      heroTitleDe: 'Ausbildung-Studio – Ausbildung & Arbeit in Deutschland',
      heroSubtitleDe:
        'Berufe, Anerkennung, Bewerbungsunterlagen & Interview-Training für Bewerber aus Marokko',
      goalHeadingDe: 'Lernziel & Karriereweg',
      goalHeadingAr: 'الهدف والمسار المهني نحو ألمانيا',
      kickerDe: 'GoGermany.club · Karriere & Beruf in Deutschland',
      titleDe: 'Ausbildung-Studio – Ausbildung & Arbeit in Deutschland',
      titleAr: 'استوديو التكوين المهني والعمل في ألمانيا',
      goalSummaryDe:
        'Dein strukturierter Weg nach Deutschland: gefragte Ausbildungsberufe entdecken, offizielle Anerkennungs- & Visa-Portale nutzen, professionellen Lebenslauf & Anschreiben erstellen und mit dem Interview-Trainer sicher auftreten.',
      goalSummaryAr:
        'مسارك العملي نحو ألمانيا: استكشف مهن التكوين المهني المطلوبة، البوابات الرسمية المعتمدة، إعداد السيرة الذاتية ورسالة التحفيز والتدريب على مقابلة العمل.',
      primaryCtaDe: 'Ausbildung-Studio starten',
      officialInfoUrl: 'https://www.make-it-in-germany.com/de/',
      officialInfoHost: 'make-it-in-germany.com',
      keyFacts: [
        'Berufe & Gehälter',
        'Offizielle Portale & Adressen',
        'Lebenslauf & Anschreiben',
        'Interview-Trainer',
      ],
      breadcrumbSegments: [
        { label: 'Deutsch lernen', selection: { kind: 'level-overview', level: 'A1' } },
        { label: 'Ausbildung-Studio' },
      ],
      officialResources: [
        {
          labelDe: 'Make it in Germany (Offizielles Portal)',
          url: 'https://www.make-it-in-germany.com/de/',
          hostLabel: 'make-it-in-germany.com',
        },
        {
          labelDe: 'Anerkennung in Deutschland',
          url: 'https://www.anerkennung-in-deutschland.de/html/de/index.php',
          hostLabel: 'anerkennung-in-deutschland.de',
        },
      ],
      directPath: serializeOsdSelectionToPath(selection),
    };
  }

  if (selection.kind === 'exam-provider') {
    const providerMeta = PROVIDER_META[selection.provider];
    const levelLabel = providerMeta.levelLabel(selection.level);
    return {
      badgeCode: providerMeta.shortCode(selection.level),
      badgeSubLabel: providerMeta.badgeCode,
      badgeAccentHex: providerMeta.accentHex,
      badgeTextHex: '#FFFFFF',
      coverLabelDe: providerMeta.badgeCode,
      coverSubDe: `Modellprüfung ${selection.level}`,
      heroTitleDe: levelLabel,
      heroSubtitleDe: providerMeta.subtitleDe(selection.level),
      goalHeadingDe: 'Prüfungsziel',
      goalHeadingAr: 'هدف الامتحان والمحتوى',
      kickerDe: `GoGermany.club · Offizielle Prüfungsvorbereitung (${providerMeta.nameDe})`,
      titleDe: levelLabel,
      titleAr: `التحضير الرسمي لامتحان ${providerMeta.badgeCode} · المستوى ${selection.level}`,
      goalSummaryDe: providerMeta.goalDe(selection.level),
      goalSummaryAr: providerMeta.goalAr(selection.level),
      primaryCtaDe: 'Modellprüfung starten',
      officialInfoUrl: providerMeta.officialUrl,
      officialInfoHost: providerMeta.officialHost,
      keyFacts: [
        `Anbieter: ${providerMeta.nameDe}`,
        `Niveau ${selection.level}`,
        selection.provider === 'telc'
          ? 'Lesen · Sprachbausteine · Hören · Schreiben · Sprechen'
          : 'Lesen · Hören · Schreiben · Sprechen',
        'Interaktive Modelltests & Lösungsblätter',
      ],
      breadcrumbSegments: [
        {
          label: 'Die Prüfungen',
          selection: { kind: 'exams-overview' },
        },
        { label: levelLabel },
      ],
      officialResources: [
        {
          labelDe: `Offizielle Modellsätze & Termine (${providerMeta.officialHost})`,
          url: providerMeta.officialUrl,
          hostLabel: providerMeta.officialHost,
        },
      ],
      directPath: serializeOsdSelectionToPath(selection),
    };
  }

  if (selection.kind === 'level-area') {
    const levelMeta = LEVEL_CATALOG[selection.level];
    const areaDesc = AREA_DETAIL_DESCRIPTIONS[selection.area];
    return {
      badgeCode: levelMeta.shortBadge,
      badgeSubLabel: areaDesc.labelDe,
      badgeAccentHex: levelMeta.badgeBgHex,
      badgeTextHex: levelMeta.badgeTextHex,
      coverLabelDe: `Niveau ${selection.level}`,
      coverSubDe: areaDesc.labelDe,
      heroTitleDe: `${selection.level} – ${areaDesc.labelDe}`,
      heroSubtitleDe: `Systematisches Training & Übungen für Niveau ${selection.level} (${levelMeta.examCodeLabel})`,
      goalHeadingDe: selection.area === 'pruefungstraining' ? 'Prüfungsziel' : 'Lernziel',
      goalHeadingAr: selection.area === 'pruefungstraining' ? 'هدف الامتحان' : 'الهدف التعليمي',
      kickerDe: `GoGermany.club · ${levelMeta.examCodeLabel}`,
      titleDe: `${selection.level} – ${areaDesc.labelDe}`,
      titleAr: `${areaDesc.labelAr} · المستوى ${selection.level}`,
      goalSummaryDe: areaDesc.goalDe(selection.level),
      goalSummaryAr: areaDesc.goalAr(selection.level),
      primaryCtaDe:
        selection.area === 'pruefungstraining'
          ? 'Modellprüfung starten'
          : `${areaDesc.labelDe} starten`,
      officialInfoUrl: 'https://www.telc.net/sprachpruefungen/deutsch/',
      officialInfoHost: 'telc.net',
      keyFacts: [
        `Niveau ${selection.level}`,
        `Bereich: ${areaDesc.labelDe}`,
        'Interaktive Übungen & Lösungen',
        'Deutsch & Arabisch / Darija',
      ],
      breadcrumbSegments: [
        {
          label: 'Deutsch lernen',
          selection: { kind: 'level-overview', level: selection.level },
        },
        {
          label: levelMeta.examCodeLabel,
          selection: { kind: 'level-overview', level: selection.level },
        },
        { label: areaDesc.labelDe },
      ],
      officialResources: [
        {
          labelDe: `telc ${selection.level} Modellsätze`,
          url: 'https://www.telc.net/sprachpruefungen/deutsch/',
          hostLabel: 'telc.net',
        },
        {
          labelDe: `ÖSD ${selection.level} Infos & Modellsätze`,
          url: 'https://www.osd.at/pruefungen/',
          hostLabel: 'osd.at',
        },
      ],
      directPath: serializeOsdSelectionToPath(selection),
    };
  }

  const levelMeta = LEVEL_CATALOG[selection.level];
  return {
    badgeCode: levelMeta.shortBadge,
    badgeSubLabel: selection.level,
    badgeAccentHex: levelMeta.badgeBgHex,
    badgeTextHex: levelMeta.badgeTextHex,
    coverLabelDe: `GoGermany ${selection.level}`,
    coverSubDe: 'Lehrbuch & Training',
    heroTitleDe: levelMeta.heroTitleDe,
    heroSubtitleDe: levelMeta.heroSubtitleDe,
    goalHeadingDe: 'Lernziel',
    goalHeadingAr: 'الهدف التعليمي والنظرة العامة',
    kickerDe: 'GoGermany.club · Sprachniveau & Lernplan',
    titleDe: levelMeta.titleDe,
    titleAr: levelMeta.titleAr,
    goalSummaryDe: levelMeta.goalDe,
    goalSummaryAr: levelMeta.goalAr,
    primaryCtaDe: 'Modellprüfung starten',
    officialInfoUrl: 'https://www.osd.at/pruefungen/',
    officialInfoHost: 'osd.at',
    keyFacts: levelMeta.facts,
    breadcrumbSegments: [
      { label: 'Deutsch lernen', selection: { kind: 'level-overview', level: 'A1' } },
      { label: levelMeta.examCodeLabel },
    ],
    officialResources: [
      {
        labelDe: 'telc Modellsätze',
        url: 'https://www.telc.net/sprachpruefungen/deutsch/',
        hostLabel: 'telc.net',
      },
      {
        labelDe: 'Goethe-Zertifikat',
        url: 'https://www.goethe.de/de/spr/prf.html',
        hostLabel: 'goethe.de',
      },
      {
        labelDe: 'ÖSD Prüfungen',
        url: 'https://www.osd.at/pruefungen/',
        hostLabel: 'osd.at',
      },
    ],
    directPath: serializeOsdSelectionToPath(selection),
  };
}

/**
 * Pure live search across levels, 8 skill areas, official exams (telc/Goethe/ÖSD),
 * Einstufungstest, Ausbildung-Studio, Online-Kurse, and Newsroom.
 */
export function searchGlobalPortalCatalog(
  query: string,
  currentUser: UserProfile | null | undefined,
  maxResults = 7
): GlobalPortalSearchResult[] {
  const normalized = query.trim().toLowerCase();
  const tokens = normalized.split(/\s+/).filter(Boolean);
  if (tokens.length === 0) return [];

  const results: { score: number; item: GlobalPortalSearchResult }[] = [];

  const pushIfMatch = (
    keywords: string,
    item: GlobalPortalSearchResult
  ) => {
    const hay = `${item.titleDe} ${item.subtitleDe} ${item.badgeCode} ${keywords}`.toLowerCase();
    if (!tokens.every((token) => hay.includes(token))) return;
    const titleLower = item.titleDe.toLowerCase();
    const startsWith =
      titleLower.startsWith(normalized) ||
      titleLower.startsWith(tokens[0]) ||
      item.badgeCode.toLowerCase() === normalized;
    results.push({ score: startsWith ? 2 : 1, item });
  };

  pushIfMatch('einstufungstest est niveau test gratis', {
    id: 'search-est',
    titleDe: 'Einstufungstest gratis (EST)',
    subtitleDe: 'Schneller 40-Fragen-Test A1–B2',
    badgeCode: 'EST',
    badgeBgHex: '#2563EB',
    badgeTextHex: '#FFFFFF',
    action: { type: 'placement-test' },
  });

  pushIfMatch('ausbildung beruf arbeit visum lebenslauf anschreiben karriere', {
    id: 'search-ausbildung',
    titleDe: 'Ausbildung-Studio',
    subtitleDe: 'Ausbildung, Berufe, Anerkennung & Bewerbung in Deutschland',
    badgeCode: 'JOB',
    badgeBgHex: '#B45309',
    badgeTextHex: '#FFFFFF',
    action: { type: 'osd', selection: { kind: 'ausbildung-studio' } },
  });

  pushIfMatch('newsroom nachrichten telc meldungen aktuelles deutschland marokko', {
    id: 'search-newsroom',
    titleDe: 'Newsroom & telc-Meldungen',
    subtitleDe: 'Aktuelles aus Deutschland & offizielle Prüfungshinweise',
    badgeCode: 'NEWS',
    badgeBgHex: '#0F2B5B',
    badgeTextHex: '#FFFFFF',
    action: { type: 'nav', navId: 'newsroom' },
  });

  pushIfMatch('online kurse live unterricht prof khalid termin', {
    id: 'search-online-kurse',
    titleDe: 'Online-Kurse mit Prof. Khalid',
    subtitleDe: 'Live-Gruppenkurse & Prüfungsvorbereitung',
    badgeCode: 'LIVE',
    badgeBgHex: '#D99B00',
    badgeTextHex: '#0F2B5B',
    action: { type: 'nav', navId: 'online-kurse' },
  });

  const providers: ExamCenterProvider[] = ['telc', 'goethe', 'oesd'];
  const examLevels: LiveCefrLevel[] = ['A1', 'A2', 'B1', 'B2'];
  for (const provider of providers) {
    const meta = PROVIDER_META[provider];
    for (const lvl of examLevels) {
      pushIfMatch(
        `${provider} ${meta.nameDe} pruefung prüfung modelltest zertifikat ${lvl} z${lvl} pmb`,
        {
          id: `search-exam-${provider}-${lvl}`,
          titleDe: meta.levelLabel(lvl),
          subtitleDe: `Modellprüfungen & offizielle Infos (${meta.officialHost})`,
          badgeCode: meta.badgeCode,
          badgeBgHex: meta.accentHex,
          badgeTextHex: '#FFFFFF',
          action: {
            type: 'osd',
            selection: { kind: 'exam-provider', provider, level: lvl },
          },
        }
      );
    }
  }

  const groups = getOsdSidebarLevelGroups(currentUser);
  for (const group of groups) {
    const levelMeta = LEVEL_CATALOG[group.level];
    pushIfMatch(
      `${group.level} ${group.examCodeLabel} ${group.titleDe} ${group.titleAr} lernen`,
      {
        id: `search-level-${group.level}`,
        titleDe: levelMeta.heroTitleDe,
        subtitleDe: levelMeta.titleDe,
        badgeCode: group.level,
        badgeBgHex: levelMeta.badgeBgHex,
        badgeTextHex: levelMeta.badgeTextHex,
        action: {
          type: 'osd',
          selection: { kind: 'level-overview', level: group.level },
        },
      }
    );

    for (const area of group.areas) {
      pushIfMatch(
        `${group.level} ${area.labelDe} ${area.labelAr} übungen arbeitsblätter`,
        {
          id: `search-area-${group.level}-${area.id}`,
          titleDe: `${group.level} – ${area.labelDe}`,
          subtitleDe: `${levelMeta.examCodeLabel} · ${area.labelAr}`,
          badgeCode: group.level,
          badgeBgHex: levelMeta.badgeBgHex,
          badgeTextHex: levelMeta.badgeTextHex,
          action: {
            type: 'osd',
            selection: { kind: 'level-area', level: group.level, area: area.id },
          },
        }
      );
    }
  }

  return results
    .sort((a, b) => b.score - a.score)
    .slice(0, maxResults)
    .map((entry) => entry.item);
}
