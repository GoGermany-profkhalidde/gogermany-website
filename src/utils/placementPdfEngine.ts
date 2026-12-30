import {
  COMPACT_A1_B2_QUESTIONS,
  COMPACT_OPTIONAL_C1_QUESTIONS,
  SCHNEIDER_150_QUESTIONS,
  SICHER_75_QUESTIONS,
} from '../data/placementPdf';
import type {
  PlacementCefrLevel,
  PlacementPdfAnswerMap,
  PlacementPdfBandStats,
  PlacementPdfEvaluation,
  PlacementPdfMistakeItem,
  PlacementPdfProgress,
  PlacementPdfQuestion,
  PlacementTestModeId,
} from '../types/placementPdf';
import { buildWhatsAppHref, DEFAULT_CONTACT_SETTINGS } from './contactConfig';

export const PLACEMENT_PDF_OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

export const PLACEMENT_PDF_MODE_META: Record<
  PlacementTestModeId,
  {
    id: PlacementTestModeId;
    titleDe: string;
    titleAr: string;
    shortLabelDe: string;
    subtitleDe: string;
    subtitleAr: string;
    sourceLabelDe: string;
  }
> = {
  'compact-a1-b2': {
    id: 'compact-a1-b2',
    titleDe: 'Kompakt A1–B2 (40 Fragen)',
    titleAr: 'الاختبار المختصر A1–B2 (40 سؤالاً)',
    shortLabelDe: 'Kompakt A1–B2',
    subtitleDe:
      'Kuratiert aus Schneider (A1–B1) & Sicher! Hueber (B1+/B2) — ideal für schnelle Online-Einstufung (+ optionaler C1-Block).',
    subtitleAr:
      'مختار بدقة من Schneider (A1–B1) و Sicher! Hueber (B1+/B2) — مثالي لتحديد المستوى بسرعة (+ قسم C1 اختياري).',
    sourceLabelDe: 'einst_d_v_d.pdf (A1–B1) + sih-einstufungstest.pdf (B1+/B2/C1)',
  },
  'full-schneider': {
    id: 'full-schneider',
    titleDe: 'Volltest: Schneider (1–150 · A1–C2)',
    titleAr: 'الاختبار الكامل: Schneider (1–150 · A1–C2)',
    shortLabelDe: 'Schneider (1–150)',
    subtitleDe:
      'Alle 150 Originalaufgaben aus einst_d_v_d.pdf von A1 Grundstufe bis C2 Fortgeschritten 2.',
    subtitleAr:
      'جميع الأسئلة الأصلية (150 سؤالاً) من A1 حتى C2 مع إمكانية التخطي والعودة.',
    sourceLabelDe: 'einst_d_v_d.pdf (Sprachschule Schneider · Fragen 1–150)',
  },
  'full-sicher': {
    id: 'full-sicher',
    titleDe: 'Volltest: Sicher! Hueber (1–75 · B1+–C1.1)',
    titleAr: 'الاختبار الكامل: Sicher! Hueber (1–75 · B1+–C1.1)',
    shortLabelDe: 'Sicher! Hueber (1–75)',
    subtitleDe:
      'Alle 75 Originalaufgaben aus sih-einstufungstest.pdf mit offizieller Hueber-Grenze (ab 20/25 Punkten pro Block).',
    subtitleAr:
      'جميع الأسئلة الأصلية (75 سؤالاً) من كتاب Sicher! وفق معيار Hueber الرسمي (20 من 25 لكل قسم).',
    sourceLabelDe: 'sih-einstufungstest.pdf (Hueber Sicher! · Fragen 1–75)',
  },
};

export function getQuestionsForPlacementMode(
  mode: PlacementTestModeId,
  includeC1Block = false
): PlacementPdfQuestion[] {
  if (mode === 'compact-a1-b2') {
    return includeC1Block
      ? [...COMPACT_A1_B2_QUESTIONS, ...COMPACT_OPTIONAL_C1_QUESTIONS]
      : [...COMPACT_A1_B2_QUESTIONS];
  }
  if (mode === 'full-schneider') {
    return [...SCHNEIDER_150_QUESTIONS];
  }
  return [...SICHER_75_QUESTIONS];
}

export function computePlacementPdfProgress(
  questions: readonly PlacementPdfQuestion[],
  answers: PlacementPdfAnswerMap
): PlacementPdfProgress {
  const totalQuestions = questions.length;
  let answeredCount = 0;
  let skippedCount = 0;

  for (const q of questions) {
    const val = answers[q.id];
    if (val === 'skipped') {
      skippedCount += 1;
    } else if (typeof val === 'number' && val >= 0 && val < q.options.length) {
      answeredCount += 1;
    }
  }

  const completedCount = answeredCount + skippedCount;
  const remainingCount = Math.max(0, totalQuestions - completedCount);
  const progressPercent =
    totalQuestions > 0
      ? Math.round((completedCount / totalQuestions) * 100)
      : 0;

  return {
    totalQuestions,
    answeredCount,
    skippedCount,
    completedCount,
    remainingCount,
    progressPercent,
  };
}

interface BandDescriptor {
  bandKey: string;
  labelDe: string;
  labelAr: string;
  cefr: PlacementCefrLevel;
  thresholdPercent: number;
  match: (q: PlacementPdfQuestion) => boolean;
}

function getBandDescriptorsForMode(
  mode: PlacementTestModeId,
  includeC1Block: boolean
): BandDescriptor[] {
  if (mode === 'full-sicher') {
    return [
      {
        bandKey: 'B1+',
        labelDe: 'B1+ (Fragen 1–25)',
        labelAr: 'المستوى B1+ (1–25)',
        cefr: 'B1',
        thresholdPercent: 80, // 20 / 25
        match: (q) => q.subBand === 'B1+',
      },
      {
        bandKey: 'B2.1',
        labelDe: 'B2.1 (Fragen 26–50)',
        labelAr: 'المستوى B2.1 (26–50)',
        cefr: 'B2',
        thresholdPercent: 80, // 20 / 25
        match: (q) => q.subBand === 'B2.1',
      },
      {
        bandKey: 'B2.2',
        labelDe: 'B2.2 / C1.1 (Fragen 51–75)',
        labelAr: 'المستوى B2.2 / C1.1 (51–75)',
        cefr: 'C1',
        thresholdPercent: 80, // 20 / 25
        match: (q) => q.subBand === 'B2.2',
      },
    ];
  }

  if (mode === 'full-schneider') {
    return [
      {
        bandKey: 'A1',
        labelDe: 'A1 Grundstufe',
        labelAr: 'المستوى A1 (مبتدئ)',
        cefr: 'A1',
        thresholdPercent: 70,
        match: (q) => q.cefr === 'A1',
      },
      {
        bandKey: 'A2',
        labelDe: 'A2 Untere Mittelstufe',
        labelAr: 'المستوى A2 (أساسي)',
        cefr: 'A2',
        thresholdPercent: 70,
        match: (q) => q.cefr === 'A2',
      },
      {
        bandKey: 'B1',
        labelDe: 'B1 Mittelstufe',
        labelAr: 'المستوى B1 (متوسط)',
        cefr: 'B1',
        thresholdPercent: 70,
        match: (q) => q.cefr === 'B1',
      },
      {
        bandKey: 'B2',
        labelDe: 'B2 Obere Mittelstufe',
        labelAr: 'المستوى B2 (فوق المتوسط)',
        cefr: 'B2',
        thresholdPercent: 70,
        match: (q) => q.cefr === 'B2',
      },
      {
        bandKey: 'C1',
        labelDe: 'C1 Fortgeschritten 1',
        labelAr: 'المستوى C1 (متقدم 1)',
        cefr: 'C1',
        thresholdPercent: 70,
        match: (q) => q.cefr === 'C1',
      },
      {
        bandKey: 'C2',
        labelDe: 'C2 Fortgeschritten 2',
        labelAr: 'المستوى C2 (متقدم 2)',
        cefr: 'C2',
        thresholdPercent: 70,
        match: (q) => q.cefr === 'C2',
      },
    ];
  }

  // compact-a1-b2 (+ optional C1)
  const bands: BandDescriptor[] = [
    {
      bandKey: 'A1',
      labelDe: 'Niveau A1',
      labelAr: 'المستوى A1',
      cefr: 'A1',
      thresholdPercent: 70,
      match: (q) => q.cefr === 'A1',
    },
    {
      bandKey: 'A2',
      labelDe: 'Niveau A2',
      labelAr: 'المستوى A2',
      cefr: 'A2',
      thresholdPercent: 70,
      match: (q) => q.cefr === 'A2',
    },
    {
      bandKey: 'B1',
      labelDe: 'Niveau B1',
      labelAr: 'المستوى B1',
      cefr: 'B1',
      thresholdPercent: 70,
      match: (q) => q.cefr === 'B1',
    },
    {
      bandKey: 'B2',
      labelDe: 'Niveau B2',
      labelAr: 'المستوى B2',
      cefr: 'B2',
      thresholdPercent: 70,
      match: (q) => q.cefr === 'B2',
    },
  ];

  if (includeC1Block) {
    bands.push({
      bandKey: 'C1',
      labelDe: 'Niveau C1 (Optional)',
      labelAr: 'المستوى C1 (اختياري)',
      cefr: 'C1',
      thresholdPercent: 70,
      match: (q) => q.cefr === 'C1',
    });
  }

  return bands;
}

interface RecommendationCopy {
  recommendedBandLabelDe: string;
  recommendedTitleDe: string;
  recommendedTitleAr: string;
  summaryDe: string;
  summaryAr: string;
  courseTipDe: string;
  courseTipAr: string;
  examTipDe: string;
  examTipAr: string;
}

function buildRecommendationCopy(
  mode: PlacementTestModeId,
  recommendedLevel: PlacementCefrLevel,
  bandStats: readonly PlacementPdfBandStats[],
  includeC1Block: boolean
): RecommendationCopy {
  if (mode === 'full-sicher') {
    const b1Plus = bandStats.find((b) => b.bandKey === 'B1+');
    const b21 = bandStats.find((b) => b.bandKey === 'B2.1');
    const b22 = bandStats.find((b) => b.bandKey === 'B2.2');

    if (b1Plus && !b1Plus.mastered) {
      return {
        recommendedBandLabelDe: 'B1 / B1+',
        recommendedTitleDe:
          'Empfohlener Einstieg: Sicher! B1+ (Brücke zu B2)',
        recommendedTitleAr:
          'المستوى الموصى به: B1+ (الجسر الآمن نحو B2)',
        summaryDe:
          'Im Abschnitt B1+ (Fragen 1–25) liegt das Ergebnis unter 20/25 Punkten. Festige zuerst deine B1+-Strukturen, Nebensätze und Verben mit Präpositionen, bevor du in B2.1 startest.',
        summaryAr:
          'في قسم B1+ (الأسئلة 1–25) تقل النتيجة عن 20/25 نقطة. ننصحك بتثبيت قواعد B1+ والجمل الفرعية والأفعال مع حروف الجر قبل الانتقال إلى B2.1.',
        courseTipDe:
          'gogermany.club Kurs-Tipp: Intensivkurs B1 / B1+ mit Prof. Khalid + gezieltes Grammatik-Training im Bereich „Deutsch selber lernen“.',
        courseTipAr:
          'نصيحة دورة gogermany.club: دورة B1 / B1+ المكثفة مع الأستاذ خالد مع التدرّب اليومي في قسم التعلم الذاتي.',
        examTipDe:
          'Prüfungs-Tipp auf gogermany.club: ÖSD Zertifikat B1 (ZB1) · telc Deutsch B1 · Goethe-Zertifikat B1.',
        examTipAr:
          'نصيحة الامتحان على gogermany.club: امتحانات ÖSD B1 أو telc B1 أو Goethe B1.',
      };
    }

    if (b21 && !b21.mastered) {
      return {
        recommendedBandLabelDe: 'B2.1',
        recommendedTitleDe:
          'Empfohlener Einstieg: Sicher! B2.1 (Lektion 1)',
        recommendedTitleAr:
          'المستوى الموصى به: B2.1 (بداية مستوى B2)',
        summaryDe:
          'Du hast den B1+-Block mit mindestens 20/25 Punkten gemeistert! Dein idealer Einstieg laut Hueber Sicher! ist B2.1 — hier baust du Konjunktiv II, Passiv und anspruchsvollen Berufswortschatz aus.',
        summaryAr:
          'لقد اجتزت قسم B1+ بنجاح (20/25 فأكثر)! بدايتك المثالية وفق معيار Sicher! هي B2.1 لتطوير صيغة التمني والمبني للمجهول ومفردات العمل.',
        courseTipDe:
          'gogermany.club Kurs-Tipp: B2.1 Live-Kurs bei Prof. Khalid + B2-Lese- und Sprachbausteine-Training auf gogermany.club.',
        courseTipAr:
          'نصيحة دورة gogermany.club: دورة B2.1 المباشرة مع الأستاذ خالد مع تدريبات القراءة والقواعد على gogermany.club.',
        examTipDe:
          'Prüfungs-Tipp auf gogermany.club: Vorbereitung auf ÖSD B2 (Modelltests 1–3) & telc Deutsch B2.',
        examTipAr:
          'نصيحة الامتحان على gogermany.club: التحضير المبكر لامتحانات ÖSD B2 (النماذج 1–3) و telc B2.',
      };
    }

    if (b22 && !b22.mastered) {
      return {
        recommendedBandLabelDe: 'B2.2',
        recommendedTitleDe:
          'Empfohlener Einstieg: Sicher! B2.2 (Lektion 7)',
        recommendedTitleAr:
          'المستوى الموصى به: B2.2 (المرحلة الثانية من B2)',
        summaryDe:
          'Sehr stark! Du beherrschst B1+ und B2.1 sicher (je ≥ 20/25 Punkte). Mit B2.2 schließt du die Lücken bei Konjunktiv I, Partizipialattributen und Nomen-Verb-Verbindungen für die B2-Prüfung.',
        summaryAr:
          'أداء قوي جداً! أتقنت B1+ و B2.1 بثقة (≥ 20/25 لكل قسم). في B2.2 ستُتقن التراكيب المتقدمة للاستعداد الكامل لامتحان B2.',
        courseTipDe:
          'gogermany.club Kurs-Tipp: B2.2 Masterclass & Prüfungstraining bei Prof. Khalid + ÖSD B2 / telc B2 Modelltests auf gogermany.club.',
        courseTipAr:
          'نصيحة دورة gogermany.club: دورة B2.2 المكثفة والتحضير للامتحان مع الأستاذ خالد عبر اختبارات ÖSD B2 و telc B2.',
        examTipDe:
          'Prüfungs-Tipp auf gogermany.club: ÖSD Zertifikat B2 (Test 1–3) · telc Deutsch B2 · Goethe-Zertifikat B2.',
        examTipAr:
          'نصيحة الامتحان على gogermany.club: امتحان ÖSD B2 (النماذج 1–3) أو telc B2 أو Goethe B2.',
      };
    }

    return {
      recommendedBandLabelDe: 'C1.1',
      recommendedTitleDe:
        'Empfohlener Einstieg: Sicher! C1.1 (B1+ bis B2.2 gemeistert!)',
      recommendedTitleAr:
        'المستوى الموصى به: C1.1 (أتممت B1+ حتى B2.2 بنجاح!)',
      summaryDe:
        'Hervorragendes Ergebnis! Du hast alle drei Sicher!-Blöcke (B1+, B2.1 und B2.2) mit jeweils mindestens 20/25 Punkten bestanden und bist bereit für C1.1 oder direkt für die B2-Prüfung.',
      summaryAr:
        'نتيجة ممتازة! اجتزت جميع أقسام Sicher! الثلاثة (B1+ و B2.1 و B2.2) بـ 20/25 نقطة فأكثر. أنت جاهز لمستوى C1.1 أو التقدم مباشرة لامتحان B2.',
      courseTipDe:
        'gogermany.club Kurs-Tipp: C1-Aufbaukurs oder B2-Prüfungssprint mit persönlichem Feedback von Prof. Khalid auf gogermany.club.',
      courseTipAr:
        'نصيحة دورة gogermany.club: دورة C1 المتقدمة أو المراجعة السريعة لامتحان B2 مع الأستاذ خالد على gogermany.club.',
      examTipDe:
        'Prüfungs-Tipp auf gogermany.club: telc C1 Hochschule · Goethe-Zertifikat C1 · ÖSD B2/C1.',
      examTipAr:
        'نصيحة الامتحان على gogermany.club: امتحان telc C1 Hochschule أو Goethe C1 أو ÖSD B2/C1.',
    };
  }

  const copyByCefr: Record<PlacementCefrLevel, RecommendationCopy> = {
    A1: {
      recommendedBandLabelDe: 'A1',
      recommendedTitleDe: 'Empfohlenes Niveau: A1 (Einstieg & sichere Basis)',
      recommendedTitleAr: 'المستوى الموصى به: A1 (الأساسيات وبداية قوية)',
      summaryDe:
        'Starte im Kurs A1. Du baust schrittweise einen sicheren Grundwortschatz, Satzbau, Verbkonjugation und wichtige Alltagsdialoge auf.',
      summaryAr:
        'ننصحك بالبدء في مستوى A1 لبناء القواعد الأساسية، تصريف الأفعال، والمحادثات اليومية بثقة خطوة بخطوة.',
      courseTipDe:
        'gogermany.club Kurs-Tipp: Live-Kurs A1 mit Prof. Khalid + tägliches Basis-Training im Bereich „Deutsch selber lernen“ auf gogermany.club.',
      courseTipAr:
        'نصيحة دورة gogermany.club: دورة A1 المباشرة مع الأستاذ خالد + التدريب اليومي المجاني على gogermany.club.',
      examTipDe:
        'Prüfungs-Tipp auf gogermany.club: Goethe Start Deutsch 1 · telc Deutsch A1 · ÖSD Zertifikat A1.',
      examTipAr:
        'نصيحة الامتحان على gogermany.club: امتحان Goethe A1 أو telc A1 أو ÖSD A1.',
    },
    A2: {
      recommendedBandLabelDe: 'A2',
      recommendedTitleDe: 'Empfohlenes Niveau: A2 (Grundstufe Aufbau)',
      recommendedTitleAr: 'المستوى الموصى به: A2 (تطوير الأساسيات)',
      summaryDe:
        'Deine A1-Grundlagen sitzen bereits sicher (≥ 70 %). Im Kurs A2 vertiefst du Perfekt, Präteritum, Nebensätze (weil/dass/wenn) und sicheres Kommunizieren.',
      summaryAr:
        'أساسيات A1 لديك قوية (≥ 70%). في مستوى A2 ستتقن الماضي والجمل الفرعية والتحدث بثقة أكبر في الحياة اليومية.',
      courseTipDe:
        'gogermany.club Kurs-Tipp: Live-Kurs A2 bei Prof. Khalid + Grammatik- & Hörtraining auf gogermany.club.',
      courseTipAr:
        'نصيحة دورة gogermany.club: دورة A2 المباشرة مع الأستاذ خالد مع تدريبات القواعد والاستماع على gogermany.club.',
      examTipDe:
        'Prüfungs-Tipp auf gogermany.club: Goethe-Zertifikat A2 · telc Deutsch A2 · ÖSD Zertifikat A2.',
      examTipAr:
        'نصيحة الامتحان على gogermany.club: امتحان Goethe A2 أو telc A2 أو ÖSD A2.',
    },
    B1: {
      recommendedBandLabelDe: 'B1',
      recommendedTitleDe: 'Empfohlenes Niveau: B1 (Mittelstufe & Prüfung)',
      recommendedTitleAr: 'المستوى الموصى به: B1 (المستوى المتوسط والتحضير للامتحان)',
      summaryDe:
        'A1 und A2 beherrschst du sicher! Dein optimaler nächster Schritt ist B1 — für fließende Gespräche in Alltag & Beruf sowie die offizielle B1-Prüfung.',
      summaryAr:
        'أنت تتقن A1 و A2 بثقة! خطوتك التالية المثالية هي مستوى B1 للتحدث بطلاقة والاستعداد الرسمي لامتحان B1.',
      courseTipDe:
        'gogermany.club Kurs-Tipp: B1-Kurs mit Prof. Khalid + die komplette ÖSD-ZB1-Bibliothek (82 Leseübungen) & telc-B1-Training auf gogermany.club.',
      courseTipAr:
        'نصيحة دورة gogermany.club: دورة B1 مع الأستاذ خالد + مكتبة ÖSD B1 الكاملة (82 تمرين قراءة) وتدريبات telc B1 على gogermany.club.',
      examTipDe:
        'Prüfungs-Tipp auf gogermany.club: ÖSD Zertifikat B1 (ZB1) · telc Deutsch B1 · Goethe-Zertifikat B1.',
      examTipAr:
        'نصيحة الامتحان على gogermany.club: امتحان ÖSD B1 أو telc B1 أو Goethe B1.',
    },
    B2: {
      recommendedBandLabelDe: 'B2',
      recommendedTitleDe:
        'Empfohlenes Niveau: B2 (Beruf, Studium & Masterclass)',
      recommendedTitleAr:
        'المستوى الموصى به: B2 (العمل، الدراسة، والتحضير المتقدم)',
      summaryDe:
        'Starkes Ergebnis auf A1–B1! Im Kurs B2 perfektionierst du Passiv, Konjunktiv II, formelles Schreiben und professionelle Argumentation.',
      summaryAr:
        'نتيجة رائعة في A1–B1! في مستوى B2 ستُتقن المبني للمجهول، الكتابة الرسمية، والمناقشة المهنية بطلاقة.',
      courseTipDe:
        'gogermany.club Kurs-Tipp: B2 Masterclass bei Prof. Khalid + die neuen ÖSD-B2-Modelltests (Test 1–3) auf gogermany.club.',
      courseTipAr:
        'نصيحة دورة gogermany.club: دورة B2 المتقدمة مع الأستاذ خالد + نماذج امتحان ÖSD B2 (اختبارات 1–3) على gogermany.club.',
      examTipDe:
        'Prüfungs-Tipp auf gogermany.club: ÖSD Zertifikat B2 (Test 1–3) · telc Deutsch B2 · Goethe-Zertifikat B2.',
      examTipAr:
        'نصيحة الامتحان على gogermany.club: امتحان ÖSD B2 (1–3) أو telc B2 أو Goethe B2.',
    },
    C1: {
      recommendedBandLabelDe:
        mode === 'compact-a1-b2' && !includeC1Block ? 'C1 / B2-Prüfung' : 'C1',
      recommendedTitleDe:
        mode === 'compact-a1-b2' && !includeC1Block
          ? 'Empfohlenes Niveau: C1 / B2-Prüfungssprint (A1–B2 gemeistert!)'
          : 'Empfohlenes Niveau: C1 (Fortgeschritten · Studium & Beruf)',
      recommendedTitleAr:
        mode === 'compact-a1-b2' && !includeC1Block
          ? 'المستوى الموصى به: C1 أو التقدم لامتحان B2 (أتقنت A1–B2!)'
          : 'المستوى الموصى به: C1 (مستوى متقدم للدراسة والعمل)',
      summaryDe:
        mode === 'compact-a1-b2' && !includeC1Block
          ? 'Ausgezeichnet! Du hast A1, A2, B1 und B2 mit mindestens 70 % gemeistert. Aktiviere optional den C1-Block oder starte direkt mit C1 / der B2-Prüfung.'
          : 'Hervorragend! Du beherrschst A1–B2 sicher (≥ 70 %). Im Kurs C1 verfeinerst du akademischen Stil, indirekte Rede (Konjunktiv I), Partizipialattribute und Nuancen.',
      summaryAr:
        mode === 'compact-a1-b2' && !includeC1Block
          ? 'ممتاز جداً! اجتزت جميع المستويات من A1 إلى B2 بنسبة لا تقل عن 70%. يمكنك تفعيل قسم C1 الاختياري أو البدء مباشرة في C1 / امتحان B2.'
          : 'أداء ممتاز! تتقن مستويات A1–B2 بثقة (≥ 70%). في مستوى C1 ستُتقن الأسلوب الأكاديمي والخطاب غير المباشر والتراكيب الدقيقة.',
      courseTipDe:
        'gogermany.club Kurs-Tipp: C1-Einzel-/Kleingruppenkurs oder B2-Prüfungssprint mit Prof. Khalid auf gogermany.club.',
      courseTipAr:
        'نصيحة دورة gogermany.club: دورة C1 الخاصة أو المراجعة السريعة لامتحان B2 مع الأستاذ خالد على gogermany.club.',
      examTipDe:
        'Prüfungs-Tipp auf gogermany.club: telc C1 Hochschule · Goethe-Zertifikat C1 · ÖSD Zertifikat C1.',
      examTipAr:
        'نصيحة الامتحان على gogermany.club: امتحان telc C1 Hochschule أو Goethe C1 أو ÖSD C1.',
    },
    C2: {
      recommendedBandLabelDe: 'C2',
      recommendedTitleDe:
        'Empfohlenes Niveau: C2 (Nahezu muttersprachliche Kompetenz!)',
      recommendedTitleAr:
        'المستوى الموصى به: C2 (كفاءة متقدمة جداً قريبة من اللغة الأم!)',
      summaryDe:
        'Beeindruckend! Du hast alle Stufen bis einschließlich C1 mit mindestens 70 % gemeistert. Du bewegst dich sicher auf höchstem akademischem und beruflichem Niveau.',
      summaryAr:
        'إنجاز رائع! اجتزت جميع المستويات حتى C1 بنسبة ≥ 70%. مستواك يؤهلك للتواصل الأكاديمي والمهني الرفيع.',
      courseTipDe:
        'gogermany.club Kurs-Tipp: Individuelles C1/C2-Coaching, Aussprache-Feinschliff und Fachsprache-Training bei Prof. Khalid auf gogermany.club.',
      courseTipAr:
        'نصيحة دورة gogermany.club: تدريب فردي لمستوى C1/C2 وصقل الأسلوب والنطق الأكاديمي مع الأستاذ خالد على gogermany.club.',
      examTipDe:
        'Prüfungs-Tipp auf gogermany.club: Goethe-Zertifikat C2 (GDS) · ÖSD Zertifikat C2 · telc C1 Hochschule.',
      examTipAr:
        'نصيحة الامتحان على gogermany.club: امتحان Goethe C2 (GDS) أو ÖSD C2 أو telc C1 Hochschule.',
    },
  };

  return copyByCefr[recommendedLevel];
}

export function evaluatePlacementPdfTest(
  mode: PlacementTestModeId,
  questions: readonly PlacementPdfQuestion[],
  answers: PlacementPdfAnswerMap,
  includeC1Block = false
): PlacementPdfEvaluation {
  const descriptors = getBandDescriptorsForMode(mode, includeC1Block);

  const bandStats: PlacementPdfBandStats[] = descriptors.map((desc) => {
    const bandQuestions = questions.filter(desc.match);
    const total = bandQuestions.length;
    let answeredCount = 0;
    let skippedCount = 0;
    let correctCount = 0;
    let wrongCount = 0;

    for (const q of bandQuestions) {
      const val = answers[q.id];
      if (val === 'skipped') {
        skippedCount += 1;
      } else if (typeof val === 'number' && val >= 0 && val < q.options.length) {
        answeredCount += 1;
        if (val === q.correctIndex) {
          correctCount += 1;
        } else {
          wrongCount += 1;
        }
      }
    }

    const scorePercent = total > 0 ? Math.round((correctCount / total) * 100) : 0;
    const mastered = scorePercent >= desc.thresholdPercent;

    return {
      bandKey: desc.bandKey,
      labelDe: desc.labelDe,
      labelAr: desc.labelAr,
      cefr: desc.cefr,
      total,
      answeredCount,
      skippedCount,
      correctCount,
      wrongCount,
      scorePercent,
      thresholdPercent: desc.thresholdPercent,
      mastered,
    };
  });

  const totalQuestions = questions.length;
  let answeredCount = 0;
  let skippedCount = 0;
  let totalCorrect = 0;
  let totalWrong = 0;
  const mistakes: PlacementPdfMistakeItem[] = [];

  questions.forEach((question, index) => {
    const val = answers[question.id];
    const questionNumber = index + 1;

    if (val === 'skipped') {
      skippedCount += 1;
      mistakes.push({
        questionNumber,
        question,
        userAnswer: 'skipped',
        status: 'skipped',
      });
    } else if (
      typeof val === 'number' &&
      val >= 0 &&
      val < question.options.length
    ) {
      answeredCount += 1;
      if (val === question.correctIndex) {
        totalCorrect += 1;
      } else {
        totalWrong += 1;
        mistakes.push({
          questionNumber,
          question,
          userAnswer: val,
          status: 'wrong',
        });
      }
    } else {
      mistakes.push({
        questionNumber,
        question,
        userAnswer: undefined,
        status: 'unanswered',
      });
    }
  });

  const overallScorePercent =
    totalQuestions > 0 ? Math.round((totalCorrect / totalQuestions) * 100) : 0;

  let recommendedLevel: PlacementCefrLevel = 'A1';

  if (mode === 'full-sicher') {
    const b1Plus = bandStats.find((b) => b.bandKey === 'B1+');
    const b21 = bandStats.find((b) => b.bandKey === 'B2.1');
    const b22 = bandStats.find((b) => b.bandKey === 'B2.2');

    if (b1Plus && !b1Plus.mastered) {
      recommendedLevel = 'B1';
    } else if (b21 && !b21.mastered) {
      recommendedLevel = 'B2';
    } else if (b22 && !b22.mastered) {
      recommendedLevel = 'B2';
    } else {
      recommendedLevel = 'C1';
    }
  } else {
    // Sequential CEFR recommendation: first unmastered band, or next higher band if all mastered
    const fallbackHighest: PlacementCefrLevel =
      mode === 'full-schneider'
        ? 'C2'
        : includeC1Block
          ? 'C2'
          : 'C1';

    recommendedLevel = fallbackHighest;
    for (const stat of bandStats) {
      if (!stat.mastered) {
        recommendedLevel = stat.cefr;
        break;
      }
    }
  }

  const rec = buildRecommendationCopy(
    mode,
    recommendedLevel,
    bandStats,
    includeC1Block
  );

  const modeMeta = PLACEMENT_PDF_MODE_META[mode];
  const modeTitleDe =
    mode === 'compact-a1-b2' && includeC1Block
      ? 'Kompakt A1–C1 (50 Fragen)'
      : modeMeta.titleDe;
  const modeTitleAr =
    mode === 'compact-a1-b2' && includeC1Block
      ? 'الاختبار المختصر A1–C1 (50 سؤالاً)'
      : modeMeta.titleAr;

  return {
    mode,
    modeTitleDe,
    modeTitleAr,
    includeC1Block,
    totalQuestions,
    answeredCount,
    skippedCount,
    totalCorrect,
    totalWrong,
    overallScorePercent,
    bandStats,
    recommendedLevel,
    recommendedBandLabelDe: rec.recommendedBandLabelDe,
    recommendedTitleDe: rec.recommendedTitleDe,
    recommendedTitleAr: rec.recommendedTitleAr,
    summaryDe: rec.summaryDe,
    summaryAr: rec.summaryAr,
    courseTipDe: rec.courseTipDe,
    courseTipAr: rec.courseTipAr,
    examTipDe: rec.examTipDe,
    examTipAr: rec.examTipAr,
    mistakes,
  };
}

export function buildPlacementPdfWhatsAppHref(
  evaluation: PlacementPdfEvaluation,
  whatsappNumber = DEFAULT_CONTACT_SETTINGS.whatsapp
): string {
  const breakdown = evaluation.bandStats
    .map((s) => `${s.bandKey}: ${s.correctCount}/${s.total} (${s.scorePercent}%)`)
    .join(' | ');

  const message =
    `Hallo Prof. Khalid! Ich habe den Einstufungstest auf gogermany.club abgeschlossen.\n` +
    `Modus: ${evaluation.modeTitleDe}\n` +
    `Ergebnis: ${evaluation.totalCorrect}/${evaluation.totalQuestions} (${evaluation.overallScorePercent}%)\n` +
    `Stufen: ${breakdown}\n` +
    `Empfohlenes Niveau: ${evaluation.recommendedBandLabelDe}\n` +
    `Ich möchte mich für den passenden Kurs beraten lassen.`;

  const base =
    buildWhatsAppHref(whatsappNumber) ?? 'https://wa.me/212607949632';
  return `${base}?text=${encodeURIComponent(message)}`;
}

export function buildPlacementPdfVoiceWhatsAppHref(
  evaluation: PlacementPdfEvaluation,
  whatsappNumber = DEFAULT_CONTACT_SETTINGS.whatsapp
): string {
  const message =
    `Hallo Prof. Khalid! Mein Einstufungsergebnis auf gogermany.club (${evaluation.modeTitleDe}): ` +
    `${evaluation.recommendedBandLabelDe} (${evaluation.totalCorrect}/${evaluation.totalQuestions}, ${evaluation.overallScorePercent}%). ` +
    `Hier folgt meine kurze Sprachnachricht auf Deutsch für die genaue Gruppeneinteilung:`;

  const base =
    buildWhatsAppHref(whatsappNumber) ?? 'https://wa.me/212607949632';
  return `${base}?text=${encodeURIComponent(message)}`;
}
