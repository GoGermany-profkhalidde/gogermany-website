import {
  buildWhatsAppHref,
  DEFAULT_CONTACT_SETTINGS,
  resolveTelegramHref,
} from './contactConfig';

export type LiveCourseCategoryId = 'intensive-evening' | 'exam-prep';

export const LIVE_COURSE_BY_ARRANGEMENT = {
  priceDe: 'nach Absprache',
  priceAr: 'حسب الاتفاق',
  scheduleDe: 'nach Absprache',
  scheduleAr: 'حسب الاتفاق',
  noticeDe:
    'Zeiten und Preise für Live-Gruppenkurse sowie Einzel- oder Prüfungstraining werden individuell nach Absprache mit Prof. Khalid festgelegt.',
  noticeAr:
    'يتم تحديد أوقات وأسعار الدروس المباشرة في مجموعات أو الدروس الفردية والتحضير للامتحانات بشكل فردي حسب الاتفاق مع الأستاذ خالد.',
} as const;

export interface LiveCourseMatrixItem {
  id: string;
  category: LiveCourseCategoryId;
  levelCode: string;
  titleDe: string;
  titleAr: string;
  groupSizeDe: string;
  priceLabelDe: string;
  priceLabelAr: string;
  scheduleLabelDe: string;
  scheduleLabelAr: string;
  accent: 'gold' | 'red' | 'emerald';
}

export interface LiveCourseProgramInfo {
  id: string;
  number: 1 | 2 | 3 | 4;
  badgeDe: string;
  titleDe: string;
  titleAr: string;
  shortTeaserDe: string;
  /** 2–3 ultrakurze Stichpunkte für die vereinfachte Kurskarte */
  shortHighlightsDe: readonly string[];
  includedDe: readonly string[];
  includedAr: readonly string[];
  suitableForDe: string;
  suitableForAr: string;
  scheduleAndPriceDe: string;
  scheduleAndPriceAr: string;
  accent: 'gold' | 'red' | 'emerald';
}

export const LIVE_COURSE_PROGRAMS: readonly LiveCourseProgramInfo[] = [
  {
    id: 'program-live-gruppenkurse',
    number: 1,
    badgeDe: 'A1–C1 · Live-Gruppe',
    titleDe: 'Live-Gruppenkurse (A1–C1)',
    titleAr: 'دروس مباشرة في مجموعات (A1–C1)',
    shortTeaserDe:
      'Strukturierter Live-Unterricht in kleinen Gruppen mit Prof. Khalid von A1 bis C1.',
    shortHighlightsDe: [
      'Live per Google Meet',
      'Kleine Gruppen (6–10 TN)',
      'Inkl. PDF-Material & Übungen',
    ],
    includedDe: [
      'Live-Stunden per Zoom / Google Meet direkt mit Prof. Khalid in kleinen Gruppen',
      'PDF-Arbeitsblätter, klare Grammatik-Übersichten und Wortschatzlisten zu jeder Einheit',
      'Interaktive Übungen, Hausaufgaben & Wiederholungen direkt auf gogermany.club',
    ],
    includedAr: [
      'حصص مباشرة عبر Zoom أو Google Meet مع الأستاذ خالد في مجموعات صغيرة',
      'أوراق عمل PDF، ملخصات واضحة للقواعد وقوائم المفردات لكل درس',
      'تمارين تفاعلية وواجبات ومراجعات مباشرة على منصة gogermany.club',
    ],
    suitableForDe:
      'Geeignet für Lernende von Anfänger (A1) bis Oberstufe (C1), die regelmäßig im Team sprechen, Schritt für Schritt vorankommen und eine feste Lernstruktur möchten.',
    suitableForAr:
      'مناسبة للمتعلمين من مستوى المبتدئ (A1) حتى المتقدم (C1) الذين يرغبون في التعلم المنتظم والتحدث داخل مجموعة صغيرة وبمنهجية واضحة.',
    scheduleAndPriceDe: LIVE_COURSE_BY_ARRANGEMENT.priceDe,
    scheduleAndPriceAr: LIVE_COURSE_BY_ARRANGEMENT.priceAr,
    accent: 'gold',
  },
  {
    id: 'program-pruefungsvorbereitung-live',
    number: 2,
    badgeDe: 'B1–C1 · telc / Goethe / ÖSD',
    titleDe: 'Prüfungsvorbereitung Live (telc / Goethe / ÖSD)',
    titleAr: 'التحضير المباشر للامتحانات (telc / Goethe / ÖSD)',
    shortTeaserDe:
      'Gezieltes Live-Training für alle Prüfungsteile (Schriftlich & Mündlich) mit Simulationen.',
    shortHighlightsDe: [
      'Live per Google Meet',
      'Schriftlich & Mündlich Training',
      'Inkl. Modelltests & PDF-Material',
    ],
    includedDe: [
      'Live-Stunden per Zoom / Google Meet mit echten Prüfungs-Simulationen (Lesen, Hören, Schreiben, Sprechen)',
      'PDF-Arbeitsblätter, Redemittel-Listen, Modelltests & persönliche Korrektur deiner Texte',
      'Prüfungsnahe Übungen und Trainingsmodule direkt auf gogermany.club',
    ],
    includedAr: [
      'حصص مباشرة عبر Zoom أو Google Meet مع محاكاة حقيقية للامتحان (القراءة، الاستماع، الكتابة، التحدث)',
      'أوراق عمل PDF، عبارات جاهزة للامتحان، نماذج اختبارات وتصحيح شخصي لكتاباتك',
      'تمارين مطابقة للامتحان ووحدات تدريبية مباشرة على منصة gogermany.club',
    ],
    suitableForDe:
      'Geeignet für Prüfungskandidatinnen und -kandidaten (B1, B2, C1), die gezielt für telc, Goethe oder ÖSD trainieren und sicher bestehen möchten.',
    suitableForAr:
      'مناسبة للمترشحين (B1، B2، C1) المقبلين على امتحان telc أو Goethe أو ÖSD والراغبين في النجاح بثقة.',
    scheduleAndPriceDe: LIVE_COURSE_BY_ARRANGEMENT.priceDe,
    scheduleAndPriceAr: LIVE_COURSE_BY_ARRANGEMENT.priceAr,
    accent: 'red',
  },
  {
    id: 'program-einzelunterricht',
    number: 3,
    badgeDe: 'A1–C2 · 1:1 Coaching',
    titleDe: 'Einzelunterricht (1:1 Coaching)',
    titleAr: 'دروس فردية خاصة (1:1)',
    shortTeaserDe:
      '100 % maßgeschneidertes Einzelcoaching im eigenen Tempo direkt mit Prof. Khalid.',
    shortHighlightsDe: [
      '1:1 Live per Google Meet',
      'Flexibles Tempo & Wunschzeiten',
      'Inkl. persönlicher Lernplan & PDF',
    ],
    includedDe: [
      'Persönliche 1:1 Live-Stunden per Zoom / Google Meet – voller Fokus auf deine Ziele',
      'Individuell ausgewählte PDF-Arbeitsblätter, Feedback & dein eigener Lernplan',
      'Passende Begleitübungen und gezielte Aufgaben direkt auf gogermany.club',
    ],
    includedAr: [
      'حصص فردية مباشرة 1:1 عبر Zoom أو Google Meet بتركيز كامل على أهدافك',
      'أوراق عمل PDF مخصصة، تصحيح مباشر وخطة تعلم فردية تناسب مستواك',
      'تمارين مرافقة وأنشطة مركزة مباشرة على منصة gogermany.club',
    ],
    suitableForDe:
      'Geeignet für Berufstätige, Pflegekräfte, Auszubildende und Lernende mit wenig Zeit, die maximale Flexibilität, schnelles Tempo oder Bewerbungs-Vorbereitung brauchen.',
    suitableForAr:
      'مناسبة للعاملين والممرضين والراغبين في التكوين المهني أو التحضير لمقابلات العمل ممن يحتاجون مرونة كاملة وتقدماً سريعاً.',
    scheduleAndPriceDe: LIVE_COURSE_BY_ARRANGEMENT.priceDe,
    scheduleAndPriceAr: LIVE_COURSE_BY_ARRANGEMENT.priceAr,
    accent: 'emerald',
  },
  {
    id: 'program-konversation-grammatik-boost',
    number: 4,
    badgeDe: 'A2–C1 · Sprechen & Grammatik',
    titleDe: 'Konversation & Grammatik-Boost',
    titleAr: 'تقوية المحادثة والقواعد',
    shortTeaserDe:
      'Sicher und flüssig sprechen mit direkter Korrektur und praxisnaher Grammatik.',
    shortHighlightsDe: [
      'Live per Google Meet',
      'Viel Sprechzeit & direkte Korrektur',
      'Inkl. PDF-Material (DE / AR)',
    ],
    includedDe: [
      'Interaktive Live-Stunden per Zoom / Google Meet mit viel Sprechzeit & sofortiger Korrektur',
      'Kompakte PDF-Arbeitsblätter zu Satzbau, Fällen, Konnektoren & wichtigen Alltags-Dialogen',
      'Praxisnahe Grammatik- und Sprechübungen direkt auf gogermany.club',
    ],
    includedAr: [
      'حصص تفاعلية مباشرة عبر Zoom أو Google Meet بمساحة كبيرة للتحدث وتصحيح فوري',
      'أوراق عمل PDF مبسطة حول بناء الجملة، الحالات الإعرابية، الروابط وحوارات يومية',
      'تمارين تطبيقية للقواعد والمحادثة مباشرة على منصة gogermany.club',
    ],
    suitableForDe:
      'Geeignet für Lernende ab A2/B1, die Deutsch bereits verstehen, aber flüssiger, sicherer und grammatikalisch sauberer im Alltag, Beruf oder in der Prüfung sprechen wollen.',
    suitableForAr:
      'مناسبة للمتعلمين انطلاقاً من مستوى A2/B1 الذين يفهمون الألمانية ويريدون التحدث بطلاقة وثقة وقواعد سليمة في الحياة اليومية والعمل.',
    scheduleAndPriceDe: LIVE_COURSE_BY_ARRANGEMENT.priceDe,
    scheduleAndPriceAr: LIVE_COURSE_BY_ARRANGEMENT.priceAr,
    accent: 'gold',
  },
] as const;

export function toggleExpandedProgramId(
  currentExpandedId: string | null,
  clickedId: string
): string | null {
  return currentExpandedId === clickedId ? null : clickedId;
}

export interface LiveCoursePdfDocumentModel {
  programId: string;
  documentTitle: string;
  letterheadTitle: string;
  letterheadSubtitle: string;
  watermarkText: string;
  badgeDe: string;
  courseTitleDe: string;
  courseTitleAr: string;
  suitableForDe: string;
  suitableForAr: string;
  includedItems: readonly { de: string; ar: string }[];
  timesAndPricesText: string;
  nextStepDe: string;
  nextStepAr: string;
  footerContactLine: string;
  footerArrangementNote: string;
}

const BILINGUAL_EXPLANATION_ITEM = {
  de: 'Zweisprachige Erklärungen auf Deutsch & Arabisch (DE / AR) für schnelles, sicheres Verstehen',
  ar: 'شروحات واضحة ثنائية اللغة بالألمانية والعربية لضمان فهم سريع وثابت',
} as const;

export function buildLiveCoursePdfDocumentModel(
  program: LiveCourseProgramInfo
): LiveCoursePdfDocumentModel {
  const safeSlug = program.titleDe
    .replace(/[äÄ]/g, 'ae')
    .replace(/[öÖ]/g, 'oe')
    .replace(/[üÜ]/g, 'ue')
    .replace(/ß/g, 'ss')
    .replace(/[^a-zA-Z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

  const baseIncluded = program.includedDe.map((de, idx) => ({
    de,
    ar: program.includedAr[idx] ?? '',
  }));

  const hasBilingualBullet = baseIncluded.some(
    (item) =>
      item.de.toLowerCase().includes('zweisprachig') ||
      item.de.includes('DE / AR') ||
      item.de.includes('DE/AR')
  );

  const includedItems = hasBilingualBullet
    ? baseIncluded
    : [...baseIncluded, BILINGUAL_EXPLANATION_ITEM];

  return {
    programId: program.id,
    documentTitle: `GoGermany-Kursinfo-${safeSlug}`,
    letterheadTitle: 'GoGermany – Deutsch lernen mit Prof. Khalid',
    letterheadSubtitle:
      'www.gogermany.club · Live-Online-Kurse & Prüfungsvorbereitung',
    watermarkText: 'GoGermany',
    badgeDe: `${program.number}. ${program.badgeDe}`,
    courseTitleDe: program.titleDe,
    courseTitleAr: program.titleAr,
    suitableForDe: program.suitableForDe,
    suitableForAr: program.suitableForAr,
    includedItems,
    timesAndPricesText:
      'Individuell nach Absprache mit Prof. Khalid (حسب الاتفاق)',
    nextStepDe:
      'Schreib mir kurz auf WhatsApp mit dem Kurstitel, dann klären wir Gruppe, Uhrzeit und Preis.',
    nextStepAr:
      'راسلني باختصار عبر واتساب مع اسم الدورة، وسنتفق مباشرة على المجموعة والوقت والسعر.',
    footerContactLine: `WhatsApp: ${DEFAULT_CONTACT_SETTINGS.whatsapp} · Telegram: t.me/ProfKhalidde · @prof.khalid.de · www.gogermany.club`,
    footerArrangementNote: 'Zeit & Preis nach Absprache',
  };
}

export const LIVE_COURSE_LEVEL_OPTIONS = [
  'A1',
  'A2',
  'B1',
  'B2',
  'C1',
  'Weiß ich noch nicht',
] as const;

export type LiveCourseLevelOption = (typeof LIVE_COURSE_LEVEL_OPTIONS)[number];

export const LIVE_COURSE_PAYMENT_METHODS = [
  {
    id: 'Banküberweisung (Marokko)',
    labelDe: 'Banküberweisung (Marokko)',
    labelAr: 'تحويل بنكي (المغرب)',
    hintDe: 'CIH / Attijariwafa / BMCE · Bankdaten per WhatsApp',
  },
  {
    id: 'Cash Plus / Wafacash',
    labelDe: 'Cash Plus / Wafacash',
    labelAr: 'كاش بلوس / وفاكاش',
    hintDe: 'Schnelle Bareinzahlung in ganz Marokko',
  },
  {
    id: 'Online-Zahlung',
    labelDe: 'Online-Zahlung',
    labelAr: 'الدفع الإلكتروني',
    hintDe: 'EU-Überweisung / PayPal / Karte auf Anfrage',
  },
] as const;

export type LiveCoursePaymentMethod =
  (typeof LIVE_COURSE_PAYMENT_METHODS)[number]['id'];

/**
 * Zentrale Kursübersicht (Preise & Zeiten individuell nach Absprache mit Prof. Khalid).
 * Kategorie 1: Live-Intensiv & Abendkurse (A1–C2)
 * Kategorie 2: Prüfungsvorbereitung (Live-Training)
 */
export const LIVE_COURSE_MATRIX: readonly LiveCourseMatrixItem[] = [
  // --- KATEGORIE 1: Live-Intensiv & Abendkurse (A1–C2) ---
  {
    id: 'course-a1',
    category: 'intensive-evening',
    levelCode: 'A1',
    titleDe: 'A1 Grundstufe · Live-Kurs',
    titleAr: 'المستوى الأول A1 · تأسيس شامل من الصفر',
    groupSizeDe: 'Kleingruppe oder Einzeltraining',
    priceLabelDe: LIVE_COURSE_BY_ARRANGEMENT.priceDe,
    priceLabelAr: LIVE_COURSE_BY_ARRANGEMENT.priceAr,
    scheduleLabelDe: LIVE_COURSE_BY_ARRANGEMENT.scheduleDe,
    scheduleLabelAr: LIVE_COURSE_BY_ARRANGEMENT.scheduleAr,
    accent: 'gold',
  },
  {
    id: 'course-a2',
    category: 'intensive-evening',
    levelCode: 'A2',
    titleDe: 'A2 Aufbaustufe · Live-Kurs',
    titleAr: 'المستوى الثاني A2 · تطوير القواعد والمحادثة',
    groupSizeDe: 'Kleingruppe oder Einzeltraining',
    priceLabelDe: LIVE_COURSE_BY_ARRANGEMENT.priceDe,
    priceLabelAr: LIVE_COURSE_BY_ARRANGEMENT.priceAr,
    scheduleLabelDe: LIVE_COURSE_BY_ARRANGEMENT.scheduleDe,
    scheduleLabelAr: LIVE_COURSE_BY_ARRANGEMENT.scheduleAr,
    accent: 'gold',
  },
  {
    id: 'course-b1',
    category: 'intensive-evening',
    levelCode: 'B1',
    titleDe: 'B1 Mittelstufe · Live-Kurs',
    titleAr: 'المستوى المتوسط B1 · للتكوين المهني والعمل',
    groupSizeDe: 'Kleingruppe oder Einzeltraining',
    priceLabelDe: LIVE_COURSE_BY_ARRANGEMENT.priceDe,
    priceLabelAr: LIVE_COURSE_BY_ARRANGEMENT.priceAr,
    scheduleLabelDe: LIVE_COURSE_BY_ARRANGEMENT.scheduleDe,
    scheduleLabelAr: LIVE_COURSE_BY_ARRANGEMENT.scheduleAr,
    accent: 'gold',
  },
  {
    id: 'course-b2',
    category: 'intensive-evening',
    levelCode: 'B2',
    titleDe: 'B2 Beruf & Zertifikat · Live-Kurs',
    titleAr: 'المستوى المتقدم B2 · للتمريض والتكوين والعمل بألمانيا',
    groupSizeDe: 'Kleingruppe oder Einzeltraining',
    priceLabelDe: LIVE_COURSE_BY_ARRANGEMENT.priceDe,
    priceLabelAr: LIVE_COURSE_BY_ARRANGEMENT.priceAr,
    scheduleLabelDe: LIVE_COURSE_BY_ARRANGEMENT.scheduleDe,
    scheduleLabelAr: LIVE_COURSE_BY_ARRANGEMENT.scheduleAr,
    accent: 'gold',
  },
  {
    id: 'course-c1-c2',
    category: 'intensive-evening',
    levelCode: 'C1/C2',
    titleDe: 'C1/C2 Hochschule & Oberstufe · Live-Kurs',
    titleAr: 'المستوى الأكاديمي C1/C2 · للجامعة والتخصص المهني',
    groupSizeDe: 'Minigruppe oder Einzelcoaching',
    priceLabelDe: LIVE_COURSE_BY_ARRANGEMENT.priceDe,
    priceLabelAr: LIVE_COURSE_BY_ARRANGEMENT.priceAr,
    scheduleLabelDe: LIVE_COURSE_BY_ARRANGEMENT.scheduleDe,
    scheduleLabelAr: LIVE_COURSE_BY_ARRANGEMENT.scheduleAr,
    accent: 'emerald',
  },

  // --- KATEGORIE 2: Prüfungsvorbereitung (Live-Training) ---
  {
    id: 'exam-b1-telc-spezial',
    category: 'exam-prep',
    levelCode: 'B1 telc',
    titleDe: 'B1 telc Spezial',
    titleAr: 'التحضير المكثف لامتحان B1 telc (كتابي + شفوي)',
    groupSizeDe: 'Schriftlich & Mündlich live',
    priceLabelDe: LIVE_COURSE_BY_ARRANGEMENT.priceDe,
    priceLabelAr: LIVE_COURSE_BY_ARRANGEMENT.priceAr,
    scheduleLabelDe: LIVE_COURSE_BY_ARRANGEMENT.scheduleDe,
    scheduleLabelAr: LIVE_COURSE_BY_ARRANGEMENT.scheduleAr,
    accent: 'red',
  },
  {
    id: 'exam-b2-telc-masterclass',
    category: 'exam-prep',
    levelCode: 'B2 telc',
    titleDe: 'B2 telc MASTERCLASS',
    titleAr: 'ماستركلاس التحضير لامتحان B2 telc مع الأستاذ خالد',
    groupSizeDe: 'Original-Simulationen & Korrektur',
    priceLabelDe: LIVE_COURSE_BY_ARRANGEMENT.priceDe,
    priceLabelAr: LIVE_COURSE_BY_ARRANGEMENT.priceAr,
    scheduleLabelDe: LIVE_COURSE_BY_ARRANGEMENT.scheduleDe,
    scheduleLabelAr: LIVE_COURSE_BY_ARRANGEMENT.scheduleAr,
    accent: 'red',
  },
  {
    id: 'exam-goethe-oesd',
    category: 'exam-prep',
    levelCode: 'Goethe / ÖSD',
    titleDe: 'Goethe / ÖSD Prüfungstraining',
    titleAr: 'التحضير الشامل لامتحانات Goethe و ÖSD (A1–C1)',
    groupSizeDe: 'Lesen, Hören, Schreiben & Sprechen',
    priceLabelDe: LIVE_COURSE_BY_ARRANGEMENT.priceDe,
    priceLabelAr: LIVE_COURSE_BY_ARRANGEMENT.priceAr,
    scheduleLabelDe: LIVE_COURSE_BY_ARRANGEMENT.scheduleDe,
    scheduleLabelAr: LIVE_COURSE_BY_ARRANGEMENT.scheduleAr,
    accent: 'red',
  },
] as const;

export const LIVE_COURSE_REGISTRATION_LIMITS = {
  courseSelectionMin: 3,
  courseSelectionMax: 200,
  preferredScheduleMax: 140,
  fullNameMin: 2,
  fullNameMax: 120,
  emailMin: 3,
  emailMax: 254,
  phoneMin: 6,
  phoneMax: 40,
} as const;

export interface LiveCourseRegistrationInput {
  /** Optionaler gewählter Kurs aus der Übersicht */
  selectedCourseTitle?: string;
  /** Optionales Freitextfeld: "Wunschzeit / Hinweis (nach Absprache)" */
  preferredScheduleNote?: string;
  /** Abwärtskompatibles Kombi-Feld (optional) */
  courseSelection?: string;
  courseId?: string;
  slotId?: string;
  fullName: string;
  email: string;
  emailConfirm?: string;
  phoneWhatsapp: string;
  currentLevel: LiveCourseLevelOption;
  paymentMethod: LiveCoursePaymentMethod;
}

export interface SanitizedLiveCourseRegistration {
  courseSelection: string;
  selectedCourseTitle: string;
  preferredScheduleNote: string;
  courseId: string;
  slotId: string;
  fullName: string;
  email: string;
  phoneWhatsapp: string;
  currentLevel: LiveCourseLevelOption;
  paymentMethod: LiveCoursePaymentMethod;
}

export interface LiveCourseRegistrationValidation {
  ok: boolean;
  errors: Partial<Record<keyof LiveCourseRegistrationInput, string>>;
  value?: SanitizedLiveCourseRegistration;
}

export function formatCoursePriceLabel(
  item?: Pick<LiveCourseMatrixItem, 'priceLabelDe'>
): string {
  return item?.priceLabelDe ?? LIVE_COURSE_BY_ARRANGEMENT.priceDe;
}

export function formatCourseScheduleLabel(
  item?: Pick<LiveCourseMatrixItem, 'scheduleLabelDe'>
): string {
  return item?.scheduleLabelDe ?? LIVE_COURSE_BY_ARRANGEMENT.scheduleDe;
}

export function buildCourseSelectionSummary(
  selectedCourseTitle?: string,
  preferredScheduleNote?: string,
  fallbackSelection?: string
): string {
  const course = cleanInput(selectedCourseTitle, 100);
  const note = cleanInput(
    preferredScheduleNote,
    LIVE_COURSE_REGISTRATION_LIMITS.preferredScheduleMax
  );
  const fallback = cleanInput(
    fallbackSelection,
    LIVE_COURSE_REGISTRATION_LIMITS.courseSelectionMax
  );

  let combined = '';
  if (course && note) {
    combined = `${course} · ${note}`;
  } else if (course) {
    combined = `${course} · nach Absprache`;
  } else if (note) {
    combined = `Nach Absprache · ${note}`;
  } else if (fallback.length >= LIVE_COURSE_REGISTRATION_LIMITS.courseSelectionMin) {
    combined = fallback;
  } else {
    combined = 'Live-Kurs · nach Absprache';
  }

  return combined.slice(0, LIVE_COURSE_REGISTRATION_LIMITS.courseSelectionMax);
}

export function getCoursesByCategory(category: LiveCourseCategoryId): LiveCourseMatrixItem[] {
  return LIVE_COURSE_MATRIX.filter((item) => item.category === category);
}

function cleanInput(value: string | undefined, maxLen: number): string {
  if (!value) return '';
  return value.replace(/[\u0000-\u001F\u007F]/g, '').trim().slice(0, maxLen);
}

const EMAIL_PATTERN =
  /^[^\s@<>()[\]\\,;:"]+@[^\s@<>()[\]\\,;:"']+\.[^\s@<>()[\]\\,;:"']{2,}$/;

export function validateLiveCourseRegistration(
  input: LiveCourseRegistrationInput
): LiveCourseRegistrationValidation {
  const errors: Partial<Record<keyof LiveCourseRegistrationInput, string>> = {};

  const selectedCourseTitle = cleanInput(input.selectedCourseTitle, 100);
  const preferredScheduleNote = cleanInput(
    input.preferredScheduleNote,
    LIVE_COURSE_REGISTRATION_LIMITS.preferredScheduleMax
  );
  const courseSelection = buildCourseSelectionSummary(
    selectedCourseTitle,
    preferredScheduleNote,
    input.courseSelection
  );
  const courseId = cleanInput(input.courseId, 80);
  const slotId = cleanInput(input.slotId, 80) || 'nach-absprache';
  const fullName = cleanInput(
    input.fullName,
    LIVE_COURSE_REGISTRATION_LIMITS.fullNameMax
  );
  const email = cleanInput(
    input.email,
    LIVE_COURSE_REGISTRATION_LIMITS.emailMax
  ).toLowerCase();
  const emailConfirm = cleanInput(
    input.emailConfirm,
    LIVE_COURSE_REGISTRATION_LIMITS.emailMax
  ).toLowerCase();
  const phoneWhatsapp = cleanInput(
    input.phoneWhatsapp,
    LIVE_COURSE_REGISTRATION_LIMITS.phoneMax
  );

  if (fullName.length < LIVE_COURSE_REGISTRATION_LIMITS.fullNameMin) {
    errors.fullName = 'Bitte gib deinen Vor- und Nachnamen ein.';
  }

  if (!EMAIL_PATTERN.test(email)) {
    errors.email = 'Bitte gib eine gültige E-Mail-Adresse ein.';
  }

  if (emailConfirm && emailConfirm !== email) {
    errors.emailConfirm = 'Die beiden E-Mail-Adressen stimmen nicht überein.';
  }

  const digitsCount = phoneWhatsapp.replace(/\D/g, '').length;
  if (
    phoneWhatsapp.length < LIVE_COURSE_REGISTRATION_LIMITS.phoneMin ||
    digitsCount < 6
  ) {
    errors.phoneWhatsapp =
      'Bitte gib eine gültige Telefon- oder WhatsApp-Nummer ein (z. B. +212 6...).';
  }

  if (!LIVE_COURSE_LEVEL_OPTIONS.includes(input.currentLevel)) {
    errors.currentLevel = 'Bitte wähle dein aktuelles Niveau aus.';
  }

  const allowedPayments = LIVE_COURSE_PAYMENT_METHODS.map((m) => m.id);
  if (!allowedPayments.includes(input.paymentMethod)) {
    errors.paymentMethod = 'Bitte wähle eine Zahlungsart aus.';
  }

  if (Object.keys(errors).length > 0) {
    return { ok: false, errors };
  }

  return {
    ok: true,
    errors: {},
    value: {
      courseSelection,
      selectedCourseTitle,
      preferredScheduleNote,
      courseId,
      slotId,
      fullName,
      email,
      phoneWhatsapp,
      currentLevel: input.currentLevel,
      paymentMethod: input.paymentMethod,
    },
  };
}

export function buildLiveCoursesAdviceWhatsAppHref(
  selectedCourseText?: string,
  whatsappNumber: string = DEFAULT_CONTACT_SETTINGS.whatsapp
): string {
  const baseHref =
    buildWhatsAppHref(whatsappNumber) ?? 'https://wa.me/212607949632';
  const text = selectedCourseText?.trim()
    ? `Hallo Prof. Khalid, ich interessiere mich für "${selectedCourseText.trim()}" (Zeiten & Preis nach Absprache) auf gogermany.club.`
    : 'Hallo Prof. Khalid, ich habe Fragen zu den GoGermany Live-Online-Kursen (Zeiten & Preise nach Absprache).';
  return `${baseHref}?text=${encodeURIComponent(text)}`;
}

export function buildRegistrationWhatsAppHref(
  registration: SanitizedLiveCourseRegistration & { referenceCode: string },
  whatsappNumber: string = DEFAULT_CONTACT_SETTINGS.whatsapp
): string {
  const baseHref =
    buildWhatsAppHref(whatsappNumber) ?? 'https://wa.me/212607949632';
  const message = [
    'Hallo Prof. Khalid, ich habe mich gerade über gogermany.club angemeldet:',
    `Ref.: ${registration.referenceCode}`,
    `Kurs / Wunschzeit: ${registration.courseSelection}`,
    `Name: ${registration.fullName}`,
    `Aktuelles Niveau: ${registration.currentLevel}`,
    `Zahlungsart: ${registration.paymentMethod}`,
    `WhatsApp/Tel.: ${registration.phoneWhatsapp}`,
    'Bitte melden Sie sich für die individuelle Termin- und Preisabsprache.',
  ].join('\n');
  return `${baseHref}?text=${encodeURIComponent(message)}`;
}

export function getLiveCoursesTelegramHref(): string {
  return (
    resolveTelegramHref(DEFAULT_CONTACT_SETTINGS.telegram) ??
    'https://t.me/ProfKhalidde'
  );
}
