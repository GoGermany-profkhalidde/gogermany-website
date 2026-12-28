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
  | 'deutsch-lernen'
  | 'pruefungen'
  | 'newsroom'
  | 'online-kurse';

export type QuickBadgeId =
  | 'est'
  | 'A1'
  | 'A2'
  | 'B1'
  | 'B2'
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
  accentDotColor: string;
  accentTextColor: string;
  accentBorderColor: string;
  targetPath: string;
  testId: string;
}

export interface PrimaryNavItem {
  id: GlobalPrimaryNavId;
  labelDe: string;
  targetPath: string;
  isPrimaryAccent?: boolean;
  testId: string;
}

export type OsdPortalSelection =
  | { kind: 'level-overview'; level: LiveCefrLevel }
  | { kind: 'level-area'; level: LiveCefrLevel; area: SelfStudyLevelAreaId }
  | { kind: 'ausbildung-studio' }
  | { kind: 'exam-provider'; provider: ExamCenterProvider; level: LiveCefrLevel };

export interface OsdSidebarLevelGroup {
  level: LiveCefrLevel;
  code: LiveCefrLevel;
  examCodeLabel: string;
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
  kickerDe: string;
  titleDe: string;
  titleAr: string;
  goalSummaryDe: string;
  goalSummaryAr: string;
  keyFacts: string[];
  breadcrumbSegments: { label: string; selection?: OsdPortalSelection }[];
  officialResources: OsdOfficialResourceLink[];
  directPath: string;
}

export const PRIMARY_NAV_ITEMS: readonly PrimaryNavItem[] = [
  {
    id: 'start',
    labelDe: 'Start',
    targetPath: PUBLIC_ROUTE_PATHS.home,
    testId: 'global-nav-start',
  },
  {
    id: 'deutsch-lernen',
    labelDe: 'Deutsch lernen',
    targetPath: `${PUBLIC_ROUTE_PATHS.selfStudy}?focus=A1`,
    testId: 'global-nav-deutsch-lernen',
  },
  {
    id: 'pruefungen',
    labelDe: 'Prüfungen',
    targetPath: `${PUBLIC_ROUTE_PATHS.selfStudy}?focus=telc&level=B1`,
    testId: 'global-nav-pruefungen',
  },
  {
    id: 'newsroom',
    labelDe: 'Newsroom',
    targetPath: PUBLIC_ROUTE_PATHS.newsroom,
    testId: 'global-nav-newsroom',
  },
  {
    id: 'online-kurse',
    labelDe: 'Online-Kurse',
    targetPath: PUBLIC_ROUTE_PATHS.onlineCourses,
    isPrimaryAccent: true,
    testId: 'global-nav-online-kurse',
  },
];

export const QUICK_BADGE_ITEMS: readonly QuickBadgeItem[] = [
  {
    id: 'est',
    group: 'niveau',
    code: 'EST',
    labelDe: 'Einstufungstest',
    ariaLabelDe: 'Einstufungstest gratis starten',
    accentDotColor: '#10B981',
    accentTextColor: '#34D399',
    accentBorderColor: 'rgba(16, 185, 129, 0.42)',
    targetPath: PUBLIC_ROUTE_PATHS.placementTest,
    testId: 'quick-badge-est',
  },
  {
    id: 'A1',
    group: 'niveau',
    code: 'A1',
    labelDe: 'A1',
    ariaLabelDe: 'Niveau A1 – Anfänger öffnen',
    accentDotColor: '#38BDF8',
    accentTextColor: '#7DD3FC',
    accentBorderColor: 'rgba(56, 189, 248, 0.42)',
    targetPath: `${PUBLIC_ROUTE_PATHS.selfStudy}?focus=A1`,
    testId: 'quick-badge-A1',
  },
  {
    id: 'A2',
    group: 'niveau',
    code: 'A2',
    labelDe: 'A2',
    ariaLabelDe: 'Niveau A2 – Grundlagen öffnen',
    accentDotColor: '#2DD4BF',
    accentTextColor: '#5EEAD4',
    accentBorderColor: 'rgba(45, 212, 191, 0.42)',
    targetPath: `${PUBLIC_ROUTE_PATHS.selfStudy}?focus=A2`,
    testId: 'quick-badge-A2',
  },
  {
    id: 'B1',
    group: 'niveau',
    code: 'B1',
    labelDe: 'B1',
    ariaLabelDe: 'Niveau B1 – Mittelstufe öffnen',
    accentDotColor: '#F59E0B',
    accentTextColor: '#FCD34D',
    accentBorderColor: 'rgba(245, 158, 11, 0.45)',
    targetPath: `${PUBLIC_ROUTE_PATHS.selfStudy}?focus=B1`,
    testId: 'quick-badge-B1',
  },
  {
    id: 'B2',
    group: 'niveau',
    code: 'B2',
    labelDe: 'B2',
    ariaLabelDe: 'Niveau B2 – Gute Mittelstufe öffnen',
    accentDotColor: '#FB7185',
    accentTextColor: '#FDA4AF',
    accentBorderColor: 'rgba(251, 113, 133, 0.45)',
    targetPath: `${PUBLIC_ROUTE_PATHS.selfStudy}?focus=B2`,
    testId: 'quick-badge-B2',
  },
  {
    id: 'ausbildung-studio',
    group: 'niveau',
    code: 'JOB',
    labelDe: 'Ausbildung-Studio',
    ariaLabelDe: 'Ausbildung-Studio öffnen',
    accentDotColor: '#FBBF24',
    accentTextColor: '#FDE68A',
    accentBorderColor: 'rgba(251, 191, 36, 0.48)',
    targetPath: `${PUBLIC_ROUTE_PATHS.selfStudy}?focus=ausbildung-studio`,
    testId: 'quick-badge-ausbildung-studio',
  },
  {
    id: 'telc',
    group: 'pruefung',
    code: 'telc',
    labelDe: 'telc',
    ariaLabelDe: 'telc Prüfungen öffnen',
    accentDotColor: '#EF4444',
    accentTextColor: '#FCA5A5',
    accentBorderColor: 'rgba(239, 68, 68, 0.45)',
    targetPath: `${PUBLIC_ROUTE_PATHS.selfStudy}?focus=telc&level=B1`,
    testId: 'quick-badge-telc',
  },
  {
    id: 'goethe',
    group: 'pruefung',
    code: 'Goethe',
    labelDe: 'Goethe',
    ariaLabelDe: 'Goethe-Zertifikat Prüfungen öffnen',
    accentDotColor: '#22C55E',
    accentTextColor: '#86EFAC',
    accentBorderColor: 'rgba(34, 197, 94, 0.45)',
    targetPath: `${PUBLIC_ROUTE_PATHS.selfStudy}?focus=goethe&level=B1`,
    testId: 'quick-badge-goethe',
  },
  {
    id: 'oesd',
    group: 'pruefung',
    code: 'ÖSD',
    labelDe: 'ÖSD',
    ariaLabelDe: 'ÖSD Prüfungen öffnen',
    accentDotColor: '#3B82F6',
    accentTextColor: '#93C5FD',
    accentBorderColor: 'rgba(59, 130, 246, 0.45)',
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

const LEVEL_CATALOG: Record<
  LiveCefrLevel,
  {
    examCodeLabel: string;
    titleDe: string;
    titleAr: string;
    accentHex: string;
    goalDe: string;
    goalAr: string;
    facts: string[];
  }
> = {
  A1: {
    examCodeLabel: 'A1 – ZA1',
    titleDe: 'A1 – Anfänger (Start Deutsch 1 / ZA1)',
    titleAr: 'المستوى A1 · المبتدئون (أساسيات اللغة الألمانية)',
    accentHex: '#38BDF8',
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
    titleDe: 'A2 – Grundlagen (Start Deutsch 2 / ZA2)',
    titleAr: 'المستوى A2 · الأساسيات والتواصل اليومي',
    accentHex: '#2DD4BF',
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
    titleDe: 'B1 – ZB1 · Mittelstufe',
    titleAr: 'المستوى المتوسط B1 · التأهيل للامتحانات والتكوين المهني',
    accentHex: '#F59E0B',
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
    titleDe: 'B2 – ZB2 / PMB · Gute Mittelstufe',
    titleAr: 'المستوى المتوسط المتقدم B2 · العمل والتمريض والدراسة',
    accentHex: '#FB7185',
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
    titleDe: 'C1 – Fortgeschritten (Hochschule & Fachsprache)',
    titleAr: 'المستوى المتقدم C1 · الجامعة واللغة التخصصية',
    accentHex: '#A78BFA',
    goalDe:
      'Anspruchsvolle Texte sicher erschließen, strukturiert wissenschaftlich und beruflich argumentieren sowie gezielt für telc C1 Hochschule, Goethe C1 und ÖSD ZC1 vorbereiten.',
    goalAr:
      'فهم النصوص الأكاديمية والمهنية المعقدة والتعبير بدقة عالية للتحضير لامتحانات C1 الرسمية.',
    facts: ['Niveau C1 (GER)', '8 Lernbereiche', 'telc C1 · Goethe C1 · ÖSD ZC1'],
  },
  C2: {
    examCodeLabel: 'C2 – ZC2',
    titleDe: 'C2 – Exzellenz & Sprachbeherrschung',
    titleAr: 'مستوى الإتقان C2 · أعلى درجات الطلاقة والدقة',
    accentHex: '#FBBF24',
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
    goalDe: (level: LiveCefrLevel) => string;
    goalAr: (level: LiveCefrLevel) => string;
  }
> = {
  telc: {
    badgeCode: 'telc',
    nameDe: 'telc Deutsch',
    accentHex: '#EF4444',
    officialUrl: 'https://www.telc.net/sprachpruefungen/deutsch/',
    officialHost: 'telc.net',
    levelLabel: (level) => `telc Deutsch ${level}`,
    goalDe: (level) =>
      `Offizielles telc-Prüfungsformat für Niveau ${level}: Leseverstehen, Sprachbausteine, Hörverstehen, Schriftlicher Ausdruck und Mündliche Prüfung – inklusive unserer Spezial-Trainingsmodule.`,
    goalAr: (level) =>
      `التحضير الشامل لامتحان telc الرسمي للمستوى ${level}: القراءة، القواعد اللغوية (Sprachbausteine)، الاستماع، الكتابة والمحادثة مع نماذج تطبيقية.`,
  },
  goethe: {
    badgeCode: 'Goethe',
    nameDe: 'Goethe-Zertifikat',
    accentHex: '#22C55E',
    officialUrl: 'https://www.goethe.de/de/spr/prf.html',
    officialHost: 'goethe.de',
    levelLabel: (level) => `Goethe-Zertifikat ${level}`,
    goalDe: (level) =>
      `Modulares Prüfungstraining für das Goethe-Zertifikat ${level}: Lesen, Hören, Schreiben und Sprechen nach den aktuellen Bewertungskriterien des Goethe-Instituts.`,
    goalAr: (level) =>
      `تدريب منظم لشهادة Goethe-Zertifikat للمستوى ${level} في المهارات الأربع (القراءة، الاستماع، الكتابة، المحادثة) وفق المعايير الرسمية.`,
  },
  oesd: {
    badgeCode: 'ÖSD',
    nameDe: 'ÖSD Zertifikat',
    accentHex: '#3B82F6',
    officialUrl: 'https://www.osd.at/pruefungen/',
    officialHost: 'osd.at',
    levelLabel: (level) => {
      if (level === 'A1') return 'ÖSD Zertifikat A1 (ZA1)';
      if (level === 'A2') return 'ÖSD Zertifikat A2 (ZA2)';
      if (level === 'B1') return 'ÖSD Zertifikat B1 (ZB1)';
      if (level === 'B2') return 'ÖSD Zertifikat B2 (ZB2 / PMB)';
      return `ÖSD Zertifikat ${level} (Z${level})`;
    },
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

  // Default focused landing in the 2-column portal: A1 overview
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
      return context.level === 'A1' ||
        context.level === 'A2' ||
        context.level === 'B1' ||
        context.level === 'B2'
        ? context.level
        : null;
    case 'exam-workspace':
      return context.provider;
    case 'exam-provider':
      return context.level === 'A1' ||
        context.level === 'A2' ||
        context.level === 'B1' ||
        context.level === 'B2'
        ? context.level
        : null;
    case 'osd-portal': {
      const sel = context.selection;
      if (sel.kind === 'ausbildung-studio') return 'ausbildung-studio';
      if (sel.kind === 'exam-provider') return sel.provider;
      return sel.level === 'A1' ||
        sel.level === 'A2' ||
        sel.level === 'B1' ||
        sel.level === 'B2'
        ? sel.level
        : null;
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
    case 'placement-test':
      return 'start';
    case 'online-courses':
      return 'online-kurse';
    case 'newsroom':
      return 'newsroom';
    case 'exam-workspace':
    case 'exam-provider':
      return 'pruefungen';
    case 'osd-portal':
      return context.selection.kind === 'exam-provider'
        ? 'pruefungen'
        : 'deutsch-lernen';
    case 'learn-workspace':
    case 'career-hub':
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
      titleDe: meta.titleDe,
      titleAr: meta.titleAr,
      areas,
    };
  });
}

export function getOsdDetailSpec(selection: OsdPortalSelection): OsdDetailSpec {
  if (selection.kind === 'ausbildung-studio') {
    return {
      badgeCode: 'JOB',
      badgeSubLabel: 'Karriere',
      badgeAccentHex: '#FBBF24',
      kickerDe: 'GoGermany · Karriere & Beruf in Deutschland',
      titleDe: 'Ausbildung-Studio – Ausbildung & Arbeit in Deutschland',
      titleAr: 'استوديو التكوين المهني والعمل في ألمانيا',
      goalSummaryDe:
        'Dein strukturierter Weg nach Deutschland: gefragte Ausbildungsberufe entdecken, offizielle Anerkennungs- & Visa-Portale nutzen, professionellen Lebenslauf & Anschreiben erstellen und mit dem Interview-Trainer sicher auftreten.',
      goalSummaryAr:
        'مسارك العملي نحو ألمانيا: استكشف مهن التكوين المهني المطلوبة، البوابات الرسمية المعتمدة، إعداد السيرة الذاتية ورسالة التحفيز والتدريب على مقابلة العمل.',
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
      badgeCode: providerMeta.badgeCode,
      badgeSubLabel: selection.level,
      badgeAccentHex: providerMeta.accentHex,
      kickerDe: `GoGermany · Offizielle Prüfungsvorbereitung (${providerMeta.nameDe})`,
      titleDe: levelLabel,
      titleAr: `التحضير الرسمي لامتحان ${providerMeta.badgeCode} · المستوى ${selection.level}`,
      goalSummaryDe: providerMeta.goalDe(selection.level),
      goalSummaryAr: providerMeta.goalAr(selection.level),
      keyFacts: [
        `Anbieter: ${providerMeta.nameDe}`,
        `Niveau ${selection.level}`,
        'Hören · Lesen · Schreiben · Sprechen',
        'Interaktive Modelltests & Lösungsblätter',
      ],
      breadcrumbSegments: [
        {
          label: 'Prüfungen',
          selection: { kind: 'exam-provider', provider: selection.provider, level: 'B1' },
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
      badgeCode: selection.level,
      badgeSubLabel: areaDesc.labelDe,
      badgeAccentHex: levelMeta.accentHex,
      kickerDe: `GoGermany · ${levelMeta.examCodeLabel}`,
      titleDe: `${selection.level} – ${areaDesc.labelDe}`,
      titleAr: `${areaDesc.labelAr} · المستوى ${selection.level}`,
      goalSummaryDe: areaDesc.goalDe(selection.level),
      goalSummaryAr: areaDesc.goalAr(selection.level),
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

  // level-overview
  const levelMeta = LEVEL_CATALOG[selection.level];
  return {
    badgeCode: selection.level,
    badgeSubLabel: levelMeta.examCodeLabel.replace(`${selection.level} – `, ''),
    badgeAccentHex: levelMeta.accentHex,
    kickerDe: 'GoGermany · Sprachniveau & Lernplan',
    titleDe: levelMeta.titleDe,
    titleAr: levelMeta.titleAr,
    goalSummaryDe: levelMeta.goalDe,
    goalSummaryAr: levelMeta.goalAr,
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
