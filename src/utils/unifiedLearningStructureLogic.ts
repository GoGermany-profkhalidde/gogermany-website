import type { ExamCenterProvider } from '../types/examCenter';
import type { LiveCefrLevel } from '../types/liveAiGenerator';

export type UnifiedLearningTabId =
  | 'lernstoff'
  | 'uebungen'
  | 'modelltests'
  | 'offizielle-infos';

export interface UnifiedLearningTabSpec {
  id: UnifiedLearningTabId;
  labelDe: string;
  subtitleDe: string;
  labelAr: string;
}

export const UNIFIED_LEARNING_TABS: readonly UnifiedLearningTabSpec[] = [
  {
    id: 'lernstoff',
    labelDe: 'Lernstoff',
    subtitleDe: 'Regeln, Wortschatz, Redemittel, D/A/CH & SW-Druck',
    labelAr: 'القواعد والمفردات',
  },
  {
    id: 'uebungen',
    labelDe: 'Übungen',
    subtitleDe: 'Teil-Training & Transkriptionen',
    labelAr: 'تمارين ونصوص الاستماع',
  },
  {
    id: 'modelltests',
    labelDe: 'Modelltests',
    subtitleDe: 'Vollständige Tests, Auswertung & Lösungsblatt',
    labelAr: 'نماذج الامتحانات',
  },
  {
    id: 'offizielle-infos',
    labelDe: 'Offizielle Infos',
    subtitleDe: 'Prüfungsaufbau, Punkte, Zeit & Hinweise',
    labelAr: 'معلومات رسمية',
  },
] as const;

export interface UnifiedEntryLevelSpec {
  level: Extract<LiveCefrLevel, 'A1' | 'A2' | 'B1' | 'B2'>;
  labelDe: string;
  labelAr: string;
  badgeBgHex: string;
  badgeTextHex: string;
  hasExamProviders: boolean;
}

export const UNIFIED_ENTRY_LEVELS: readonly UnifiedEntryLevelSpec[] = [
  {
    level: 'A1',
    labelDe: 'Anfänger',
    labelAr: 'المبتدئ',
    badgeBgHex: '#EA580C',
    badgeTextHex: '#FFFFFF',
    hasExamProviders: false,
  },
  {
    level: 'A2',
    labelDe: 'Grundlagen',
    labelAr: 'الأساسيات',
    badgeBgHex: '#D99B00',
    badgeTextHex: '#0F2B5B',
    hasExamProviders: false,
  },
  {
    level: 'B1',
    labelDe: 'Mittelstufe',
    labelAr: 'المتوسط',
    badgeBgHex: '#65A30D',
    badgeTextHex: '#FFFFFF',
    hasExamProviders: true,
  },
  {
    level: 'B2',
    labelDe: 'Gute Mittelstufe',
    labelAr: 'فوق المتوسط',
    badgeBgHex: '#15803D',
    badgeTextHex: '#FFFFFF',
    hasExamProviders: true,
  },
] as const;

export interface UnifiedExamProviderSpec {
  id: ExamCenterProvider;
  labelDe: string;
  taglineDe: string;
  badgeBgHex: string;
}

export const UNIFIED_EXAM_PROVIDERS: readonly UnifiedExamProviderSpec[] = [
  {
    id: 'oesd',
    labelDe: 'ÖSD',
    taglineDe: 'Österreichisches Sprachdiplom',
    badgeBgHex: '#0F2B5B',
  },
  {
    id: 'telc',
    labelDe: 'telc',
    taglineDe: 'telc Deutsch B1 & B2',
    badgeBgHex: '#DC2626',
  },
  {
    id: 'goethe',
    labelDe: 'Goethe',
    taglineDe: 'Goethe-Zertifikat B1 & B2',
    badgeBgHex: '#15803D',
  },
] as const;

export interface OesdOfficialModuleRow {
  moduleNameDe: string;
  durationDe: string;
  maxPointsDe: string;
  passingScoreDe: string;
  tasksSummaryDe: string;
}

export interface OesdOfficialExamInfoSpec {
  level: 'B1' | 'B2';
  examTitleDe: string;
  examTitleAr: string;
  structureSummaryDe: string;
  totalDurationDe: string;
  totalPointsDe: string;
  passingSummaryDe: string;
  modules: readonly OesdOfficialModuleRow[];
  keyRulesDe: readonly string[];
  pdfSeparationNoteDe: string;
  officialLinks: readonly { labelDe: string; url: string; hostLabel: string }[];
}

export const OESD_OFFICIAL_EXAM_INFO: Record<'B1' | 'B2', OesdOfficialExamInfoSpec> = {
  B1: {
    level: 'B1',
    examTitleDe: 'ÖSD Zertifikat B1 (ZB1) – Offizieller Prüfungsaufbau',
    examTitleAr: 'البنية الرسمية لامتحان ÖSD B1 (الموديلات الأربعة)',
    structureSummaryDe:
      'Das Zertifikat B1 ist modular aufgebaut: Alle 4 Module (Lesen, Hören, Schreiben, Sprechen) können gemeinsam oder einzeln abgelegt und wiederholt werden.',
    totalDurationDe: 'ca. 180 Min. gesamt (4 Einzelmodule)',
    totalPointsDe: '100 Punkte pro Modul',
    passingSummaryDe:
      'Jedes Modul gilt ab 60 von 100 Punkten (60 %) als bestanden.',
    modules: [
      {
        moduleNameDe: 'Lesen',
        durationDe: '65 Min.',
        maxPointsDe: '100 Pkt.',
        passingScoreDe: 'ab 60 Pkt.',
        tasksSummaryDe: '5 Teile (Blog/Bericht, Sachtext, Anzeigen, Leserbriefe, Hausordnung/Regeln)',
      },
      {
        moduleNameDe: 'Hören',
        durationDe: 'ca. 40 Min.',
        maxPointsDe: '100 Pkt.',
        passingScoreDe: 'ab 60 Pkt.',
        tasksSummaryDe: '4 Teile (Ansagen 1×, Führung 1×, Gespräch 1×, Radiodiskussion 2×)',
      },
      {
        moduleNameDe: 'Schreiben',
        durationDe: '60 Min.',
        maxPointsDe: '100 Pkt.',
        passingScoreDe: 'ab 60 Pkt.',
        tasksSummaryDe: '3 Aufgaben (Persönliche E-Mail ca. 80 W., Forumsbeitrag ca. 80 W., Formelle E-Mail ca. 40 W.)',
      },
      {
        moduleNameDe: 'Sprechen',
        durationDe: 'ca. 15 Min.',
        maxPointsDe: '100 Pkt.',
        passingScoreDe: 'ab 60 Pkt.',
        tasksSummaryDe: '3 Teile (Gemeinsam planen, Thema präsentieren, Nachfragen beantworten · 15 Min. Vorbereitung)',
      },
    ],
    keyRulesDe: [
      'Pluricentrisches Deutsch: Standardvarianten aus Deutschland (D), Österreich (A) und der Schweiz (CH) werden vollständig akzeptiert.',
      'Keine Hilfsmittel (keine Wörterbücher) in der B1-Prüfung erlaubt.',
      'Nur ein Modul nicht bestanden? Es muss ausschließlich dieses einzelne Modul wiederholt werden.',
      'Für den Antwortbogen am Ende der Lese- und Hörzeit rechtzeitig saubere Kreuze übertragen.',
    ],
    pdfSeparationNoteDe:
      'Hinweis: Dieser Bereich enthält ausschließlich offizielle Prüfungsinformationen (Aufbau, Zeit, Punkte, Regeln). Deine druckbaren GoGermany-Übungs- und Lösungsblätter (SW) findest du sauber getrennt in den Tabs „Lernstoff“ und „Modelltests“.',
    officialLinks: [
      {
        labelDe: 'Offizielle ÖSD-B1-Prüfungsseite (osd.at)',
        url: 'https://www.osd.at/pruefungen/oesd-pruefungen/oesd-zertifikat-b1-zb1/',
        hostLabel: 'osd.at',
      },
      {
        labelDe: 'ÖSD Prüfungszentren weltweit (osd.at)',
        url: 'https://www.osd.at/pruefungen/pruefungszentren/',
        hostLabel: 'osd.at',
      },
    ],
  },
  B2: {
    level: 'B2',
    examTitleDe: 'ÖSD Zertifikat B2 (ZB2) – Offizieller Prüfungsaufbau',
    examTitleAr: 'البنية الرسمية لامتحان ÖSD B2 (التحريري والشفوي)',
    structureSummaryDe:
      'Das ÖSD Zertifikat B2 besteht aus zwei Hauptteilen: der Schriftlichen Prüfung (Lesen, Hören, Schreiben) und der Mündlichen Prüfung (Sprechen). Anders als bei telc B2 gibt es keinen separaten Teil „Sprachbausteine“.',
    totalDurationDe: 'ca. 225–230 Min. (Schriftlich 210 Min. + Mündlich 15–20 Min.)',
    totalPointsDe: '100 Punkte gesamt (70 Schriftlich + 30 Mündlich)',
    passingSummaryDe:
      'Schriftliche Prüfung ab 42 von 70 Punkten (mit Mindestanforderungen je Subtest) und Mündliche Prüfung ab 18 von 30 Punkten bestanden.',
    modules: [
      {
        moduleNameDe: 'Lesen',
        durationDe: '90 Min.',
        maxPointsDe: '20 Pkt.',
        passingScoreDe: 'min. 7 Pkt.',
        tasksSummaryDe: '4 Aufgaben (Multiple Choice, Überschriftenzuordnung, Wortteile ergänzen max. 3 Buchstaben, Lückentext/Brief)',
      },
      {
        moduleNameDe: 'Hören',
        durationDe: 'ca. 30 Min.',
        maxPointsDe: '20 Pkt.',
        passingScoreDe: 'min. 7 Pkt.',
        tasksSummaryDe: '2 Aufgaben (Radiobeitrag Richtig/Falsch 2×, Gespräch/Interview Tabelle ausfüllen 1×)',
      },
      {
        moduleNameDe: 'Schreiben',
        durationDe: '90 Min.',
        maxPointsDe: '30 Pkt.',
        passingScoreDe: 'min. 15 Pkt.',
        tasksSummaryDe: '2 Aufgaben (Aufgabe 1: Formeller Brief/E-Mail, Aufgabe 2: Meinungsäußerung mit Auswahlvariante)',
      },
      {
        moduleNameDe: 'Sprechen',
        durationDe: '15–20 Min.',
        maxPointsDe: '30 Pkt.',
        passingScoreDe: 'ab 18 Pkt.',
        tasksSummaryDe: '3 Aufgaben (Kontaktaufnahme, Bildbeschreibung, Diskussion anhand zweier Stellungnahmen · 15 Min. Vorbereitung)',
      },
    ],
    keyRulesDe: [
      'Kein Teil „Sprachbausteine“: Im ÖSD B2 werden Grammatik und Wortschatz direkt über Leseverstehen (Aufgabe 3 & 4) sowie Schreiben/Sprechen geprüft.',
      'Wörterbuch-Regel (ÖSD B2): Gedruckte ein- und zweisprachige Wörterbücher sind im schriftlichen Prüfungsteil und in der mündlichen Vorbereitungszeit in der Regel zugelassen (keine elektronischen Geräte).',
      'D/A/CH-Standard: Österreichische, schweizerische und deutsche Standardsprache werden gleichwertig bewertet.',
      'Bestehen: Schriftlicher Teil (70 Pkt.) und mündlicher Teil (30 Pkt.) können getrennt wiederholt werden.',
    ],
    pdfSeparationNoteDe:
      'Hinweis: Offizielle Prüfungsinformationen sind hier klar von Übungs-PDFs getrennt. Deine druckbaren Schwarz-Weiß-Lernblätter und Lösungsblätter von gogermany.club findest du direkt in den Tabs „Lernstoff“ und „Modelltests“.',
    officialLinks: [
      {
        labelDe: 'Offizielle ÖSD-B2-Prüfungsseite (osd.at)',
        url: 'https://www.osd.at/pruefungen/oesd-pruefungen/oesd-zertifikat-b2-zb2/',
        hostLabel: 'osd.at',
      },
      {
        labelDe: 'ÖSD Prüfungszentren weltweit (osd.at)',
        url: 'https://www.osd.at/pruefungen/pruefungszentren/',
        hostLabel: 'osd.at',
      },
    ],
  },
};

export function isExamProviderLevel(level: LiveCefrLevel): boolean {
  return level === 'B1' || level === 'B2';
}
