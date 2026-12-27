import { GESAMTAUSGABE_EXAM_MODULES } from './lehrbuchGesamtausgabeExams';
import { GESAMTAUSGABE_CHAPTERS_PART_1 } from './lehrbuchGesamtausgabePart1';
import { GESAMTAUSGABE_CHAPTERS_PART_2 } from './lehrbuchGesamtausgabePart2';
import type { GesamtausgabeChapter, GesamtausgabeVolume } from './lehrbuchGesamtausgabeTypes';
import type { LehrbuchLevel } from '../types/lehrbuch';

export const GESAMTAUSGABE_ALL_CHAPTERS: GesamtausgabeChapter[] = [
  ...GESAMTAUSGABE_CHAPTERS_PART_1,
  ...GESAMTAUSGABE_CHAPTERS_PART_2,
];

interface VolumeMeta {
  bandNumber: number;
  level: LehrbuchLevel;
  title: string;
  shortTitle: string;
  subtitleDe: string;
  subtitleAr: string;
  examFocus: string;
  status: 'free-sample' | 'course-unlocked';
  statusLabelDe: string;
  statusLabelAr: string;
}

const VOLUME_META: VolumeMeta[] = [
  {
    bandNumber: 1,
    level: 'A1',
    title: 'Band 1 (A1) – Einstieg in die deutsche Sprache',
    shortTitle: 'Einstieg in die deutsche Sprache',
    subtitleDe:
      'Kapitel 1–3 als kostenlose Leseprobe: Begrüßung, Vorstellung & Alphabet, Zahlen & Wochentage, Wohnen, Herkunft & W-Fragen.',
    subtitleAr:
      'الفصول 1–3 كعينة قراءة مجانية: التحية والتعارف والأبجدية، الأرقام وأيام الأسبوع، السكن والأصل وأدوات الاستفهام.',
    examFocus: 'telc Deutsch A1 · Goethe-Zertifikat A1 · ÖSD ZA1',
    status: 'free-sample',
    statusLabelDe: 'Kostenlose Leseprobe verfügbar',
    statusLabelAr: 'عينة قراءة مجانية متاحة',
  },
  {
    bandNumber: 2,
    level: 'A2',
    title: 'Band 2 (A2) – Alltag, Arbeit & Pläne',
    shortTitle: 'Alltag, Arbeit & Pläne',
    subtitleDe:
      'Kapitel 4–6: Einkaufen & Dienstleistungen, Gesundheit & Arztbesuch, Reisen, Verkehr & Ausbildung-Vorbereitung.',
    subtitleAr:
      'الفصول 4–6: التسوق والخدمات، الصحة وزيارة الطبيب، السفر والنقل والتحضير للتكوين المهني.',
    examFocus: 'telc Deutsch A2 · Goethe-Zertifikat A2 · ÖSD ZA2',
    status: 'course-unlocked',
    statusLabelDe: 'Im Kurs freigeschaltet',
    statusLabelAr: 'متاح داخل الدورة',
  },
  {
    bandNumber: 3,
    level: 'B1',
    title: 'Band 3 (B1) – Eigenständige Sprachverwendung',
    shortTitle: 'Eigenständige Sprachverwendung',
    subtitleDe:
      'Kapitel 7–9: Beruf, Bewerbung & Arbeitskultur, Medien & Digitalisierung, Umwelt, Mobilität & Gesellschaft.',
    subtitleAr:
      'الفصول 7–9: المهنة والترشح وثقافة العمل، الوسائط والرقمنة والتعبير عن الرأي، البيئة والتنقل والمجتمع.',
    examFocus: 'telc B1 Spezial · Goethe-Zertifikat B1 · ÖSD ZB1',
    status: 'course-unlocked',
    statusLabelDe: 'Im Kurs freigeschaltet',
    statusLabelAr: 'متاح داخل الدورة',
  },
  {
    bandNumber: 4,
    level: 'B2',
    title: 'Band 4 (B2) – Beruf, Studium & Prüfungstraining',
    shortTitle: 'Beruf, Studium & Prüfungstraining',
    subtitleDe:
      'Kapitel 10–12: Wissenschaft, Klima & Gesundheit, Wirtschaft, Verträge & Konfliktlösung, Präsentation, Argumentation & Debatte.',
    subtitleAr:
      'الفصول 10–12: العلوم والمناخ والصحة، الاقتصاد والعقود وحل النزاعات، العرض والحجاج والمناظرة.',
    examFocus: 'B2 telc MASTERCLASS · Goethe-Zertifikat B2 · ÖSD ZB2',
    status: 'course-unlocked',
    statusLabelDe: 'Im Kurs freigeschaltet',
    statusLabelAr: 'متاح داخل الدورة',
  },
  {
    bandNumber: 5,
    level: 'C1',
    title: 'Band 5 (C1) – Präzision im Studium & Beruf',
    shortTitle: 'Präzision im Studium & Beruf',
    subtitleDe:
      'Kapitel 13–14: Akademisches Schreiben & Forschung (Konjunktiv I), Politik, Recht & Gesellschaftliche Debatten.',
    subtitleAr:
      'الفصول 13–14: الكتابة الأكاديمية والبحث العلمي، السياسة والقانون والنقاشات المجتمعية.',
    examFocus: 'telc C1 Hochschule · Goethe-Zertifikat C1 · ÖSD ZC1',
    status: 'course-unlocked',
    statusLabelDe: 'Im Kurs freigeschaltet',
    statusLabelAr: 'متاح داخل الدورة',
  },
  {
    bandNumber: 6,
    level: 'C2',
    title: 'Band 6 (C2) – Sprachliche Meisterschaft',
    shortTitle: 'Sprachliche Meisterschaft',
    subtitleDe:
      'Kapitel 15–16: Rhetorik, Ironie & Literarische Texte, Fachkultur, Übersetzung & Interkulturalität (DE – AR/Darija – FR).',
    subtitleAr:
      'الفصول 15–16: البلاغة والسخرية والنصوص الأدبية، الثقافة المهنية والترجمة والتواصل بين الثقافات.',
    examFocus: 'Goethe-Zertifikat C2: GDS · ÖSD ZC2',
    status: 'course-unlocked',
    statusLabelDe: 'Im Kurs freigeschaltet',
    statusLabelAr: 'متاح داخل الدورة',
  },
];

export const GESAMTAUSGABE_VOLUMES: GesamtausgabeVolume[] = VOLUME_META.map((meta) => {
  const chapters = GESAMTAUSGABE_ALL_CHAPTERS.filter((ch) => ch.bandNumber === meta.bandNumber);
  const examModule = GESAMTAUSGABE_EXAM_MODULES.find((m) => m.level === meta.level);
  if (!examModule) {
    throw new Error(`Missing Prüfungstraining module for level ${meta.level}`);
  }
  return {
    ...meta,
    chapters,
    examModule,
  };
});

export function getGesamtausgabeChapterByNumber(
  chapterNumber: number
): GesamtausgabeChapter | undefined {
  return GESAMTAUSGABE_ALL_CHAPTERS.find((ch) => ch.chapterNumber === chapterNumber);
}

export function getGesamtausgabeVolumeByLevel(
  level: LehrbuchLevel
): GesamtausgabeVolume | undefined {
  return GESAMTAUSGABE_VOLUMES.find((vol) => vol.level === level);
}
