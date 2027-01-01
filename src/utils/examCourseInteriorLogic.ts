import { EXAM_PROVIDER_SPECS } from '../data/examProviders';
import type { ExamProviderSpec } from '../types/exam';
import type { ExamCenterProvider } from '../types/examCenter';
import type { LiveCefrLevel } from '../types/liveAiGenerator';

export type ExamCourseCardId =
  | 'lesen'
  | 'hoeren'
  | 'schreiben'
  | 'sprechen'
  | 'modelltests'
  | 'tipps-schemata'
  | 'wortschatz-dach'
  | 'grammatik-strukturen';

export type ExamCourseRowId = 'pruefungsteile' | 'grundlagen';

export interface ExamCourseBreadcrumbSegment {
  id: 'start' | 'pruefungen' | 'anbieter' | 'stufe';
  label: string;
}

export interface ExamCourseCardSpec {
  id: ExamCourseCardId;
  row: ExamCourseRowId;
  titleDe: string;
  titleAr: string;
  subtitleDe: string;
  countLabelDe: string;
  subtleBadgeDe?: string;
  totalUnits: number;
  hasTranscript?: boolean;
  /** Exam-specific duration/points summary when applicable */
  examMetaDe?: string;
}

export interface ExamCourseAccordionItem {
  id: 'aufbau' | 'zeit-punkte' | 'schemata' | 'fehler' | 'faq';
  titleDe: string;
  titleAr: string;
  summaryDe: string;
  pointsDe: readonly string[];
  pointsAr: readonly string[];
}

export interface ExamCourseBlueprint {
  provider: ExamCenterProvider;
  level: LiveCefrLevel;
  providerDisplayDe: string;
  providerDisplayAr: string;
  availableLevels: readonly LiveCefrLevel[];
  breadcrumbs: readonly ExamCourseBreadcrumbSegment[];
  titleDe: string;
  titleAr: string;
  subtitleDe: string;
  subtitleAr: string;
  officialName: string;
  isModular: boolean;
  includesSprachbausteine: boolean;
  totalDurationMinutes: number;
  totalPoints: number;
  passingRuleDe: string;
  passingRuleAr: string;
  row1Cards: readonly ExamCourseCardSpec[];
  row2Cards: readonly ExamCourseCardSpec[];
  allCards: readonly ExamCourseCardSpec[];
  accordions: readonly ExamCourseAccordionItem[];
}

export const PROVIDER_DISPLAY_META: Record<
  ExamCenterProvider,
  {
    nameDe: string;
    nameAr: string;
    shortCode: string;
    availableLevels: readonly LiveCefrLevel[];
  }
> = {
  oesd: {
    nameDe: 'ÖSD',
    nameAr: 'ÖSD',
    shortCode: 'ÖSD',
    availableLevels: ['A1', 'A2', 'B1', 'B2'],
  },
  telc: {
    nameDe: 'telc',
    nameAr: 'telc',
    shortCode: 'telc',
    availableLevels: ['A1', 'A2', 'B1', 'B2', 'C1'],
  },
  goethe: {
    nameDe: 'Goethe',
    nameAr: 'غوته (Goethe)',
    shortCode: 'Goethe',
    availableLevels: ['A1', 'A2', 'B1', 'B2'],
  },
};

export function getAvailableLevelsForProvider(
  provider: ExamCenterProvider,
  includeC1 = false
): readonly LiveCefrLevel[] {
  const base = PROVIDER_DISPLAY_META[provider].availableLevels;
  if (includeC1 && !base.includes('C1') && provider === 'telc') {
    return [...base, 'C1'];
  }
  if (!includeC1 && base.includes('C1')) {
    return base.filter((lvl) => lvl !== 'C1');
  }
  return base;
}

export function normalizeLevelForProvider(
  provider: ExamCenterProvider,
  level: LiveCefrLevel,
  includeC1 = false
): LiveCefrLevel {
  const available = getAvailableLevelsForProvider(provider, includeC1);
  if (available.includes(level)) return level;
  if (level === 'C1' && provider === 'telc') return 'C1';
  return available.includes('B1') ? 'B1' : available[0];
}

function getSafeExamSpec(
  provider: ExamCenterProvider,
  level: LiveCefrLevel
): ExamProviderSpec | null {
  if (level === 'C1' || level === 'C2') {
    return null;
  }
  return EXAM_PROVIDER_SPECS[`${provider}-${level}`] ?? null;
}

function getModuleMeta(
  spec: ExamProviderSpec | null,
  moduleId: 'lesen' | 'hoeren' | 'schreiben' | 'sprechen'
): { duration: number; points: number; parts: number; descriptionDe: string } {
  const mod = spec?.modules.find((m) => m.id === moduleId);
  if (mod) {
    return {
      duration: mod.durationMinutes,
      points: mod.maxPoints,
      parts: mod.partsCount,
      descriptionDe: mod.description.de,
    };
  }
  // C1 Hochschule fallback for telc C1
  if (moduleId === 'lesen') {
    return {
      duration: 90,
      points: 70,
      parts: 3,
      descriptionDe: 'Textrekonstruktion, selektives Verstehen & Sprachbausteine (C1 Hochschule).',
    };
  }
  if (moduleId === 'hoeren') {
    return {
      duration: 40,
      points: 48,
      parts: 3,
      descriptionDe: 'Globalverstehen, Vortrag/Interview & Mitschrift im Hochschulkontext.',
    };
  }
  if (moduleId === 'schreiben') {
    return {
      duration: 70,
      points: 48,
      parts: 1,
      descriptionDe: 'Wissenschaftsorientierte Stellungnahme mit Einleitung, Argumentation & Fazit.',
    };
  }
  return {
    duration: 16,
    points: 48,
    parts: 2,
    descriptionDe: 'Präsentation, Zusammenfassung & wissenschaftliche Diskussion.',
  };
}

function buildRow1Cards(
  provider: ExamCenterProvider,
  level: LiveCefrLevel,
  spec: ExamProviderSpec | null
): readonly ExamCourseCardSpec[] {
  const lesen = getModuleMeta(spec, 'lesen');
  const hoeren = getModuleMeta(spec, 'hoeren');
  const schreiben = getModuleMeta(spec, 'schreiben');
  const sprechen = getModuleMeta(spec, 'sprechen');

  // Provider + level specific counts & labels
  if (provider === 'oesd' && level === 'B1') {
    return [
      {
        id: 'lesen',
        row: 'pruefungsteile',
        titleDe: 'Lesen',
        titleAr: 'القراءة',
        subtitleDe: 'Teil 1–5 · Blog, Presse, Anzeigen, Meinungen & Regeln (154 Trainings-Sets)',
        countLabelDe: '5 Teile · 154 Sets',
        totalUnits: 154,
        examMetaDe: `${lesen.duration} Min. · ${lesen.points} Pkt.`,
      },
      {
        id: 'hoeren',
        row: 'pruefungsteile',
        titleDe: 'Hören',
        titleAr: 'الاستماع',
        subtitleDe: 'Teil 1–4 · Durchsagen, Führungen, Gespräche & Diskussionen (155 Trainings-Sets)',
        countLabelDe: '4 Teile · 155 Sets',
        totalUnits: 155,
        hasTranscript: true,
        examMetaDe: `${hoeren.duration} Min. · ${hoeren.points} Pkt.`,
      },
      {
        id: 'schreiben',
        row: 'pruefungsteile',
        titleDe: 'Schreiben',
        titleAr: 'الكتابة',
        subtitleDe: 'Aufgabe 1–3 · E-Mail, Meinungsbeitrag & formelle Nachricht',
        countLabelDe: '3 Aufgaben · Muster',
        totalUnits: 4,
        examMetaDe: `${schreiben.duration} Min. · ${schreiben.points} Pkt.`,
      },
      {
        id: 'sprechen',
        row: 'pruefungsteile',
        titleDe: 'Sprechen',
        titleAr: 'التحدث',
        subtitleDe: 'Teil 1–3 · Planen, Präsentieren & Nachfragen mit Redemitteln',
        countLabelDe: '3 Teile · Dialogkarten',
        totalUnits: 4,
        examMetaDe: `${sprechen.duration} Min. · ${sprechen.points} Pkt.`,
      },
      {
        id: 'modelltests',
        row: 'pruefungsteile',
        titleDe: 'Modelltests',
        titleAr: 'اختبارات نموذجية',
        subtitleDe: 'Modelltest 1–4 komplett lokal mit Auswertung & SW-Lösungsblatt',
        countLabelDe: '4 komplette Tests',
        totalUnits: 4,
        examMetaDe: `${spec?.totalDurationMinutes ?? 180} Min. · 4 Module`,
      },
    ];
  }

  if (provider === 'oesd' && level === 'B2') {
    return [
      {
        id: 'lesen',
        row: 'pruefungsteile',
        titleDe: 'Lesen',
        titleAr: 'القراءة',
        subtitleDe: 'Aufgabe 1–4 inkl. kontextbezogenem Lückentext (kein telc-Sprachbausteine)',
        countLabelDe: '4 Aufgaben · Test 1–3',
        totalUnits: 3,
        examMetaDe: '90 Min. · 20 Pkt.',
      },
      {
        id: 'hoeren',
        row: 'pruefungsteile',
        titleDe: 'Hören',
        titleAr: 'الاستماع',
        subtitleDe: 'Aufgabe 1–2 · Radiointerview & Detailgespräch inkl. Transkriptionen',
        countLabelDe: '2 Aufgaben · inkl. Transkript',
        totalUnits: 3,
        hasTranscript: true,
        examMetaDe: '30 Min. · 20 Pkt.',
      },
      {
        id: 'schreiben',
        row: 'pruefungsteile',
        titleDe: 'Schreiben',
        titleAr: 'الكتابة',
        subtitleDe: 'Formelle E-Mail / Beschwerde & strukturierte Argumentation',
        countLabelDe: '2 Aufgaben · Test 1–3',
        totalUnits: 3,
        examMetaDe: '90 Min. · 30 Pkt.',
      },
      {
        id: 'sprechen',
        row: 'pruefungsteile',
        titleDe: 'Sprechen',
        titleAr: 'التحدث',
        subtitleDe: 'Informationsgespräch, Bildbesprechung & Meinungsdiskussion',
        countLabelDe: '3 Teile · Test 1–3',
        totalUnits: 3,
        examMetaDe: '15–20 Min. · 30 Pkt.',
      },
      {
        id: 'modelltests',
        row: 'pruefungsteile',
        titleDe: 'Modelltests',
        titleAr: 'اختبارات نموذجية',
        subtitleDe: 'ÖSD B2 Test 1, Test 2 & Test 3 komplett lokal + SW-Druck',
        countLabelDe: 'Test 1–3 komplett',
        totalUnits: 3,
        examMetaDe: '230 Min. · 100 Pkt.',
      },
    ];
  }

  if (provider === 'telc' && level === 'B1') {
    return [
      {
        id: 'lesen',
        row: 'pruefungsteile',
        titleDe: 'Lesen',
        titleAr: 'القراءة',
        subtitleDe: 'Teil 1–3 + Sprachbausteine 1 & 2 im 90-Minuten-Block',
        countLabelDe: '3+2 Teile · Spezial',
        totalUnits: 10,
        examMetaDe: '90 Min. inkl. SB · 105 Pkt.',
      },
      {
        id: 'hoeren',
        row: 'pruefungsteile',
        titleDe: 'Hören',
        titleAr: 'الاستماع',
        subtitleDe: 'Teil 1–3 · Meinungen, Interview & Durchsagen inkl. Transkript',
        countLabelDe: '3 Teile · inkl. Transkript',
        totalUnits: 6,
        hasTranscript: true,
        examMetaDe: `${hoeren.duration} Min. · ${hoeren.points} Pkt.`,
      },
      {
        id: 'schreiben',
        row: 'pruefungsteile',
        titleDe: 'Schreiben',
        titleAr: 'الكتابة',
        subtitleDe: 'E-Mail / Brief mit 4 Leitpunkten, Checkliste & Wortzähler',
        countLabelDe: '1 Aufgabe · 4 Punkte',
        totalUnits: 6,
        examMetaDe: `${schreiben.duration} Min. · ${schreiben.points} Pkt.`,
      },
      {
        id: 'sprechen',
        row: 'pruefungsteile',
        titleDe: 'Sprechen',
        titleAr: 'التحدث',
        subtitleDe: 'Teil 1–3 · Kontaktaufnahme, Thema & Gemeinsam planen',
        countLabelDe: '3 Teile · 20 Min. Vorb.',
        totalUnits: 6,
        examMetaDe: `${sprechen.duration} Min. · ${sprechen.points} Pkt.`,
      },
      {
        id: 'modelltests',
        row: 'pruefungsteile',
        titleDe: 'Modelltests',
        titleAr: 'اختبارات نموذجية',
        subtitleDe: 'B1 telc Spezial Sets & offizielle Modellprüfungen inkl. Sprachbausteine',
        countLabelDe: 'Spezial-Sets + Modelle',
        totalUnits: 6,
        examMetaDe: `${spec?.totalDurationMinutes ?? 165} Min. · ${spec?.totalPoints ?? 300} Pkt.`,
      },
    ];
  }

  if (provider === 'telc' && level === 'B2') {
    return [
      {
        id: 'lesen',
        row: 'pruefungsteile',
        titleDe: 'Lesen',
        titleAr: 'القراءة',
        subtitleDe: 'Teil 1–3 + Sprachbausteine 1 & 2 (46 Themen & Split-Screen)',
        countLabelDe: '3+2 Teile · 46 Themen',
        totalUnits: 12,
        examMetaDe: '90 Min. inkl. SB · 105 Pkt.',
      },
      {
        id: 'hoeren',
        row: 'pruefungsteile',
        titleDe: 'Hören',
        titleAr: 'الاستماع',
        subtitleDe: 'Teil 1–3 · Nur 1× Hören! Kurzmeldungen, Interview & Durchsagen + Transkript',
        countLabelDe: '3 Teile · inkl. Transkript',
        totalUnits: 8,
        hasTranscript: true,
        examMetaDe: `${hoeren.duration} Min. · ${hoeren.points} Pkt.`,
      },
      {
        id: 'schreiben',
        row: 'pruefungsteile',
        titleDe: 'Schreiben',
        titleAr: 'الكتابة',
        subtitleDe: 'Beschwerdebrief oder Bitte um Information (ab 150 Wörter)',
        countLabelDe: 'Wahlaufgabe · Muster',
        totalUnits: 8,
        examMetaDe: `${schreiben.duration} Min. · ${schreiben.points} Pkt.`,
      },
      {
        id: 'sprechen',
        row: 'pruefungsteile',
        titleDe: 'Sprechen',
        titleAr: 'التحدث',
        subtitleDe: 'Präsentation, Textdiskussion & gemeinsame Problemlösung',
        countLabelDe: '3 Teile · 20 Min. Vorb.',
        totalUnits: 6,
        examMetaDe: `${sprechen.duration} Min. · ${sprechen.points} Pkt.`,
      },
      {
        id: 'modelltests',
        row: 'pruefungsteile',
        titleDe: 'Modelltests',
        titleAr: 'اختبارات نموذجية',
        subtitleDe: 'telc B2 Komplettpaket & Spezial-Prüfungen mit Bewertung',
        countLabelDe: '6 Komplett-Sets',
        totalUnits: 6,
        examMetaDe: `${spec?.totalDurationMinutes ?? 155} Min. · ${spec?.totalPoints ?? 300} Pkt.`,
      },
    ];
  }

  const includesSB = spec?.includesSprachbausteine ?? (provider === 'telc' && level !== 'A1');
  const providerName = PROVIDER_DISPLAY_META[provider].nameDe;

  return [
    {
      id: 'lesen',
      row: 'pruefungsteile',
      titleDe: 'Lesen',
      titleAr: 'القراءة',
      subtitleDe: includesSB
        ? `${lesen.parts} Teile + Sprachbausteine im ${providerName}-${level}-Format`
        : `${lesen.parts} Teile im offiziellen ${providerName}-${level}-Format`,
      countLabelDe: includesSB ? `${lesen.parts} Teile + SB` : `${lesen.parts} Teile`,
      totalUnits: 4,
      examMetaDe: `${lesen.duration} Min. · ${lesen.points} Pkt.`,
    },
    {
      id: 'hoeren',
      row: 'pruefungsteile',
      titleDe: 'Hören',
      titleAr: 'الاستماع',
      subtitleDe: `${hoeren.parts} Teile mit Audio-Steuerung, Aufgaben & vollständigem Transkript`,
      countLabelDe: `${hoeren.parts} Teile · inkl. Transkript`,
      totalUnits: 4,
      hasTranscript: true,
      examMetaDe: `${hoeren.duration} Min. · ${hoeren.points} Pkt.`,
    },
    {
      id: 'schreiben',
      row: 'pruefungsteile',
      titleDe: 'Schreiben',
      titleAr: 'الكتابة',
      subtitleDe: `${schreiben.parts} Aufgabe${schreiben.parts > 1 ? 'n' : ''} mit Leitpunkten, Schema & Wortzähler`,
      countLabelDe: `${schreiben.parts} Aufgabe${schreiben.parts > 1 ? 'n' : ''}`,
      totalUnits: 3,
      examMetaDe: `${schreiben.duration} Min. · ${schreiben.points} Pkt.`,
    },
    {
      id: 'sprechen',
      row: 'pruefungsteile',
      titleDe: 'Sprechen',
      titleAr: 'التحدث',
      subtitleDe: `${sprechen.parts} Teile mit Redemitteln, Aufgabenkarten & Musterdialogen`,
      countLabelDe: `${sprechen.parts} Teile`,
      totalUnits: 3,
      examMetaDe: `${sprechen.duration} Min. · ${sprechen.points} Pkt.`,
    },
    {
      id: 'modelltests',
      row: 'pruefungsteile',
      titleDe: 'Modelltests',
      titleAr: 'اختبارات نموذجية',
      subtitleDe: `Lokale ${providerName}-${level}-Prüfungssets mit Auswertung & SW-Lösungsblatt`,
      countLabelDe: 'Lokale Sets + Druck',
      totalUnits: 3,
      examMetaDe: `${spec?.totalDurationMinutes ?? 216} Min. · ${spec?.totalPoints ?? 214} Pkt.`,
    },
  ];
}

function buildRow2Cards(
  provider: ExamCenterProvider,
  level: LiveCefrLevel
): readonly ExamCourseCardSpec[] {
  const isOesdB1 = provider === 'oesd' && level === 'B1';
  const isOesd = provider === 'oesd';

  return [
    {
      id: 'tipps-schemata',
      row: 'grundlagen',
      titleDe: 'Tipps & Schemata',
      titleAr: 'نصائح وقوالب جاهزة',
      subtitleDe: isOesdB1
        ? 'Prüfungs-Strategien, Zeitplan & Redemittel-Bausteine für alle 4 Module'
        : 'Zeitmanagement, Schreib- & Sprech-Schemata sowie Prüfungs-Checklisten',
      countLabelDe: isOesdB1 ? '4 Module · Strategien' : 'Schemata & Taktik',
      subtleBadgeDe: isOesdB1 ? 'Auszug / Teilbestand' : undefined,
      totalUnits: 4,
    },
    {
      id: 'wortschatz-dach',
      row: 'grundlagen',
      titleDe: 'Wortschatz & D/A/CH',
      titleAr: 'المفردات وتنوع D/A/CH',
      subtitleDe: isOesd
        ? 'Themen-Wortschatz, Redemittel & D/A/CH-Varianten (Deutschland · Österreich · Schweiz)'
        : 'Prüfungswortschatz nach Themenfeldern, Synonyme & D/A/CH-Überblick',
      countLabelDe: isOesdB1 ? 'Themen + D/A/CH' : 'Themen & Varianten',
      subtleBadgeDe: isOesdB1 ? 'Auszug / Teilbestand' : undefined,
      totalUnits: 4,
    },
    {
      id: 'grammatik-strukturen',
      row: 'grundlagen',
      titleDe: 'Grammatik & Strukturen',
      titleAr: 'القواعد والتراكيب',
      subtitleDe:
        provider === 'telc' && level !== 'A1'
          ? 'Kernstrukturen, Konnektoren & Sprachbausteine-Training mit Selbstkontrolle'
          : 'Prüfungsrelevante Grammatik, Satzbau, Konnektoren & Übungen mit Lösung',
      countLabelDe: isOesdB1 ? 'Strukturen + Selbsttest' : 'Regeln & Selbsttest',
      subtleBadgeDe: isOesdB1 ? 'Auszug / Teilbestand' : undefined,
      totalUnits: 4,
    },
  ];
}

function buildAccordions(
  provider: ExamCenterProvider,
  level: LiveCefrLevel,
  spec: ExamProviderSpec | null
): readonly ExamCourseAccordionItem[] {
  const providerName = PROVIDER_DISPLAY_META[provider].nameDe;
  const duration = spec?.totalDurationMinutes ?? 216;
  const points = spec?.totalPoints ?? 214;
  const isModular = spec?.isModular ?? false;
  const hasSB = spec?.includesSprachbausteine ?? (provider === 'telc' && level !== 'A1');

  const moduleLinesDe = spec
    ? spec.modules.map(
        (m) => `${m.label.de}: ${m.durationMinutes} Min. · max. ${m.maxPoints} Pkt. – ${m.description.de}`
      )
    : [
        'Lesen & Sprachbausteine: 90 Min. · 70 Pkt. – akademische Sachtexte & Lückentexte.',
        'Hören: 40 Min. · 48 Pkt. – Vorträge, Interviews & strukturierte Mitschrift.',
        'Schreiben: 70 Min. · 48 Pkt. – wissenschaftliche Stellungnahme (~350 Wörter).',
        'Sprechen: ca. 16 Min. (20 Min. Vorb.) · 48 Pkt. – Präsentation & Diskussion.',
      ];

  const moduleLinesAr = spec
    ? spec.modules.map(
        (m) => `${m.label.ar}: ${m.durationMinutes} دقيقة · ${m.maxPoints} نقطة – ${m.description.ar}`
      )
    : [
        'القراءة وتركيب اللغة: 90 دقيقة · 70 نقطة – نصوص أكاديمية.',
        'الاستماع: 40 دقيقة · 48 نقطة – محاضرات ومقابلات وتدوين ملاحظات.',
        'الكتابة: 70 دقيقة · 48 نقطة – مقال أكاديمي منظم.',
        'التحدث: 16 دقيقة (20 دقيقة تحضير) · 48 نقطة – عرض ومناقشة.',
      ];

  const schemataDe: string[] =
    level === 'A1' || level === 'A2'
      ? [
          'Schreiben-Schema: Anrede („Liebe/r …“ oder „Sehr geehrte …“) → Grund der Nachricht → alle 3 Leitpunkte mit je 1–2 klaren Sätzen → Grußformel & Name.',
          'Sprechen-Schema: Kurze Vorstellung (Name, Herkunft, Wohnort, Beruf/Hobbys) → gezielte W-Fragen stellen → höflich bitten & reagieren („Könnten Sie bitte …?“).',
          'Zeitregel: Erst die Pflichtpunkte abhaken, danach Rechtschreibung, Großschreibung der Nomen und Verb-Position (Position 2) prüfen.',
        ]
      : level === 'B1'
        ? [
            'Schreiben-Schema (B1): Einleitung mit Bezug zur Situation → jeden Leitpunkt in einem eigenen Absatz mit Konnektoren (weil, obwohl, deshalb, außerdem) → passender Schluss & Gruß.',
            provider === 'oesd' || provider === 'goethe'
              ? 'Besonderheit B1 (3 Aufgaben): Informelle E-Mail (~80 W.), Meinungsäußerung (~80 W.) und formelle Kurzmitteilung (~40 W., Sie-Form!).'
              : 'Besonderheit telc B1: Ein zusammenhängender Brief / eine E-Mail (~100–130 Wörter) zu allen 4 vorgegebenen Leitpunkten.',
            'Sprechen-Schema (B1): Gemeinsam planen (Vorschlag → Reaktion → Kompromiss) + Kurzpräsentation (Thema → Erfahrung → Situation im Heimatland → Vor-/Nachteile → Abschluss).',
          ]
        : [
            'Schreiben-Schema (B2/C1): Klarer Betreff (bei formellen Texten) → höfliche Einleitung → strukturierte Argumentation (These → Begründung → Beispiel) → konkrete Forderung/Fazit.',
            provider === 'oesd'
              ? 'ÖSD B2 Schreiben: Aufgabe 1 (Formelle E-Mail/Beschwerde, ~120 W.) + Aufgabe 2 (Stellungnahme mit Pro/Contra, ~150 W.) in insgesamt 90 Minuten.'
              : provider === 'telc'
                ? 'telc B2 Schreiben: Wahl zwischen Beschwerde oder Bitte um Information (mind. 150 Wörter, 30 Minuten, streng formelles Register).'
                : 'Goethe B2 Schreiben: Aufgabe 1 (Forumsbeitrag mit 4 Inhaltspunkten, ~150 W.) + Aufgabe 2 (formelle Nachricht, ~100 W.) in 75 Minuten.',
            'Sprechen-Schema (B2/C1): Strukturierter Vortrag/Bilddeutung mit Signalisierern („Zunächst möchte ich …“, „Ein wesentlicher Aspekt ist …“) + aktive Gesprächsführung in der Diskussion.',
          ];

  const schemataAr: string[] =
    level === 'A1' || level === 'A2'
      ? [
          'قالب الكتابة: تحية مناسبة ← سبب الرسالة ← تغطية النقاط الثلاث بجمل واضحة ← خاتمة وتوقيع.',
          'قالب التحدث: تعريف موجز بالنفس ← طرح أسئلة واضحة بأدوات الاستفهام ← طلبات وردود مهذبة.',
          'مراجعة سريعة: تأكد من تغطية كل نقطة ثم راجع موقع الفعل في المركز الثاني والأحرف الكبيرة للأسماء.',
        ]
      : level === 'B1'
        ? [
            'قالب الكتابة (B1): مقدمة مرتبطة بالموقف ← فقرة لكل نقطة مع أدوات ربط (weil, obwohl, deshalb) ← خاتمة مناسبة.',
            provider === 'oesd' || provider === 'goethe'
              ? 'خصوصية B1 (3 مهام): رسالة غير رسمية (~80 كلمة)، إبداء رأي (~80 كلمة) ورسالة رسمية قصيرة بصيغة Sie (~40 كلمة).'
              : 'خصوصية telc B1: رسالة واحدة متماسكة (100–130 كلمة) تغطي النقاط الأربع المطلوبة.',
            'قالب التحدث (B1): تخطيط مشترك (اقتراح ← تفاعل ← اتفاق) + عرض قصير منظم مع أمثلة من واقعك.',
          ]
        : [
            'قالب الكتابة (B2/C1): عنوان واضح ← مقدمة رسمية ← فقرات حجاجية (فكرة ← سبب ← مثال) ← طلب واضح أو خلاصة.',
            provider === 'oesd'
              ? 'كتابة ÖSD B2: المهمة 1 (رسالة رسمية/شكوى ~120 كلمة) + المهمة 2 (مقال رأي ~150 كلمة) خلال 90 دقيقة.'
              : provider === 'telc'
                ? 'كتابة telc B2: الاختيار بين رسالة شكوى أو طلب معلومات (150 كلمة على الأقل خلال 30 دقيقة بأسلوب رسمي).'
                : 'كتابة Goethe B2: مقال منتدى من 4 نقاط + رسالة رسمية خلال 75 دقيقة.',
            'قالب التحدث (B2/C1): عرض منظم باستخدام عبارات الانتقال ثم مناقشة فعالة مع الشريك وتبرير الرأي.',
          ];

  const trapsDe: string[] = [
    ...(spec?.examTactics.map((t) => t.de) ?? []),
    hasSB
      ? `Typische ${providerName}-${level}-Falle: Sprachbausteine teilen sich das Zeitbudget mit Lesen – plane fest ca. 18–20 Min. ein und übertrage alle Antworten rechtzeitig.`
      : `Wichtige ${providerName}-${level}-Regel: Es gibt KEINEN separaten Prüfungsteil „Sprachbausteine“ wie bei telc – konzentriere dich voll auf Textbelege, Synonyme und genaue Aufgabenstellung.`,
    'Hören-Falle: Achte auf Signalwörter wie „eigentlich“, „allerdings“, „erst ab“, „nicht mehr“ oder Selbstkorrekturen der Sprechenden.',
    'Schreiben-Falle: Ein vergessener Inhaltspunkt oder falsches Register (du/Sie-Mischung) kostet sofort viele Punkte – immer alle Leitpunkte abhaken.',
  ];

  const trapsAr: string[] = [
    ...(spec?.examTactics.map((t) => t.ar) ?? []),
    hasSB
      ? `فخ شائع في ${providerName} ${level}: قسم Sprachbausteine يشترك في الوقت مع القراءة، لذا خصّص له 18–20 دقيقة بدقة.`
      : `معلومة مهمة لـ ${providerName} ${level}: لا يوجد قسم مستقل باسم Sprachbausteine كما في telc – ركّز على الأدلة داخل النص والمرادفات.`,
    'فخ الاستماع: انتبه لكلمات الاستدراك والنفي وتصحيح المتحدث لكلامه أثناء التسجيل.',
    'فخ الكتابة: نسيان نقطة توجيهية واحدة أو الخلط بين du وSie يخصم درجات كثيرة – راجع القائمة قبل التسليم.',
  ];

  const faqDe: string[] = [
    `Ist ${providerName} ${level} modular aufgebaut? ${
      isModular
        ? 'Ja – die Module können getrennt abgelegt und bei Bedarf einzeln wiederholt werden.'
        : 'Nein – es handelt sich um eine Gesamtprüfung (schriftlicher Teil + mündlicher Teil mit jeweils mind. 60 %).'
    }`,
    `Wie viel Prozent brauche ich zum Bestehen? In der Regel mindestens 60 % der erreichbaren Punkte (${spec?.passingRule.de ?? 'schriftlich und mündlich jeweils mind. 60 %'}).`,
    'Funktionieren alle Übungen und Lösungsblätter auf gogermany.club lokal? Ja – alle Aufgaben, Transkriptionen, Auswertungen und der Schwarz-Weiß-PDF-Druck öffnen sofort lokal im Browser.',
    'Wird mein Fortschritt gespeichert? Ja – deine Ergebnisse und „Bestes Ergebnis“ werden lokal gespeichert und bei Anmeldung automatisch mit deinem Konto synchronisiert.',
  ];

  const faqAr: string[] = [
    `هل امتحان ${providerName} ${level} مقسّم إلى وحدات مستقلة؟ ${
      isModular
        ? 'نعم، يمكن تقديم وإعادة كل وحدة بمفردها.'
        : 'لا، الامتحان شامل (قسم كتابي وقسم شفوي، والنجاح من 60% في كل قسم).'
    }`,
    'ما نسبة النجاح المطلوبة؟ عادةً 60% على الأقل من مجموع النقاط مع مراعاة شروط كل قسم.',
    'هل تعمل التمارين وأوراق الحل محلياً وفوراً على gogermany.club؟ نعم، جميع التمارين والنصوص الصوتية والتصحيح والطباعة بالأبيض والأسود متاحة فوراً بدون انتظار الخادم.',
    'هل يُحفظ تقدمي وأفضل نتيجة؟ نعم، يُحفظ التقدم محلياً ويُزامَن مع حسابك عند تسجيل الدخول.',
  ];

  return [
    {
      id: 'aufbau',
      titleDe: `Aufbau & Prüfungsteile (${providerName} ${level})`,
      titleAr: `هيكل الامتحان وأقسامه (${providerName} ${level})`,
      summaryDe: `${spec?.officialName ?? `${providerName} ${level}`} · ${
        isModular ? 'Modulares Format' : 'Gesamtprüfung'
      }${hasSB ? ' · inkl. Sprachbausteine' : ' · ohne Sprachbausteine'}`,
      pointsDe: moduleLinesDe,
      pointsAr: moduleLinesAr,
    },
    {
      id: 'zeit-punkte',
      titleDe: 'Zeit, Punkte & Bestehensgrenze',
      titleAr: 'الوقت والنقاط وشروط النجاح',
      summaryDe: `Gesamtzeit: ca. ${duration} Min. · Maximalpunkte: ${points} Pkt.`,
      pointsDe: [
        spec?.passingRule.de ??
          'Schriftliche Prüfung und mündliche Prüfung müssen jeweils mit mindestens 60 % bestanden werden.',
        ...(spec?.timeManagementTips.map((t) => t.de) ?? [
          'Plane in jedem Prüfungsteil 5 Minuten Puffer für die Endkontrolle ein.',
        ]),
      ],
      pointsAr: [
        spec?.passingRule.ar ??
          'يشترط تحقيق 60% على الأقل في القسم الكتابي والقسم الشفوي للنجاح.',
        ...(spec?.timeManagementTips.map((t) => t.ar) ?? [
          'اترك دائماً 5 دقائق في نهاية كل قسم للمراجعة النهائية.',
        ]),
      ],
    },
    {
      id: 'schemata',
      titleDe: 'Schreib- & Sprech-Schemata',
      titleAr: 'قوالب الكتابة والتحدث الجاهزة',
      summaryDe: `Bewährte Gliederungen & Redemittel für ${providerName} ${level}`,
      pointsDe: schemataDe,
      pointsAr: schemataAr,
    },
    {
      id: 'fehler',
      titleDe: 'Typische Fehler & Prüfungsfallen',
      titleAr: 'الأخطاء الشائعة وفخاخ الامتحان',
      summaryDe: 'Woran die meisten Punkte verloren gehen – und wie du sie vermeidest',
      pointsDe: trapsDe,
      pointsAr: trapsAr,
    },
    {
      id: 'faq',
      titleDe: 'Häufige Fragen (FAQ)',
      titleAr: 'الأسئلة الشائعة',
      summaryDe: `Kurzantworten zu Anmeldung, Bestehensgrenze & Lernen auf gogermany.club`,
      pointsDe: faqDe,
      pointsAr: faqAr,
    },
  ];
}

export function buildExamCourseBlueprint(
  provider: ExamCenterProvider,
  rawLevel: LiveCefrLevel,
  includeC1 = false
): ExamCourseBlueprint {
  const availableLevels = getAvailableLevelsForProvider(provider, includeC1);
  const level = normalizeLevelForProvider(provider, rawLevel, includeC1);
  const meta = PROVIDER_DISPLAY_META[provider];
  const spec = getSafeExamSpec(provider, level);

  const row1Cards = buildRow1Cards(provider, level, spec);
  const row2Cards = buildRow2Cards(provider, level);

  const breadcrumbs: ExamCourseBreadcrumbSegment[] = [
    { id: 'start', label: 'Start' },
    { id: 'pruefungen', label: 'Prüfungen' },
    { id: 'anbieter', label: meta.nameDe },
    { id: 'stufe', label: level },
  ];

  const officialName =
    spec?.officialName ??
    (provider === 'telc' && level === 'C1'
      ? 'telc Deutsch C1 Hochschule'
      : `${meta.nameDe} ${level}`);

  const totalDurationMinutes = spec?.totalDurationMinutes ?? 216;
  const totalPoints = spec?.totalPoints ?? 214;
  const isModular = spec?.isModular ?? false;
  const includesSprachbausteine =
    spec?.includesSprachbausteine ?? (provider === 'telc' && level !== 'A1');

  return {
    provider,
    level,
    providerDisplayDe: meta.nameDe,
    providerDisplayAr: meta.nameAr,
    availableLevels,
    breadcrumbs,
    titleDe: `Übungen für ${meta.nameDe}-Prüfung ${level}`,
    titleAr: `تدريبات امتحان ${meta.nameAr} للمستوى ${level}`,
    subtitleDe: `${officialName} · Komplett lokal auf gogermany.club mit sofortiger Auswertung, Transkriptionen & SW-Lösungsblatt`,
    subtitleAr: `تدريب شامل ومحلي بالكامل على gogermany.club مع التصحيح الفوري والنصوص الصوتية وورقة الحل بالأبيض والأسود`,
    officialName,
    isModular,
    includesSprachbausteine,
    totalDurationMinutes,
    totalPoints,
    passingRuleDe:
      spec?.passingRule.de ??
      'Schriftlich und mündlich jeweils mindestens 60 % zum Bestehen erforderlich.',
    passingRuleAr:
      spec?.passingRule.ar ?? 'يشترط الحصول على 60% على الأقل في القسمين الكتابي والشفوي.',
    row1Cards,
    row2Cards,
    allCards: [...row1Cards, ...row2Cards],
    accordions: buildAccordions(provider, level, spec),
  };
}
