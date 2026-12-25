import {
  buildWhatsAppHref,
  DEFAULT_CONTACT_SETTINGS,
  resolveTelegramHref,
} from './contactConfig';

export type LiveCourseCategoryId = 'intensive-evening' | 'exam-prep';

export interface LiveCourseScheduleSlot {
  id: string;
  labelDe: string;
  nextStartDe: string;
}

export interface LiveCourseMatrixItem {
  id: string;
  category: LiveCourseCategoryId;
  levelCode: string;
  titleDe: string;
  titleAr: string;
  durationDe: string;
  groupSizeDe: string;
  /** Leicht anpassbare Platzhalterpreise in MAD & EUR */
  priceMad: number;
  priceEur: number;
  priceNoteDe: string;
  accent: 'gold' | 'red' | 'emerald';
  slots: readonly LiveCourseScheduleSlot[];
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
 * Zentrale Preis- und Kursmatrix (Platzhalter in MAD / EUR — direkt hier anpassbar).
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
    durationDe: '8 Wochen · 48 UE',
    groupSizeDe: 'Max. 10 TN',
    priceMad: 1200,
    priceEur: 120,
    priceNoteDe: 'pro Modul (inkl. PDF & Aufzeichnung)',
    accent: 'gold',
    slots: [
      { id: 'a1-mo-fr-18', labelDe: 'Mo–Fr · 18:00–20:00', nextStartDe: 'Start: 1. Montag im Monat' },
      { id: 'a1-abend-20', labelDe: 'Mo/Mi/Fr · 20:00–21:30', nextStartDe: 'Start: 15. des Monats' },
      { id: 'a1-we', labelDe: 'Wochenendkurs · Sa & So', nextStartDe: 'Start: Nächster Samstag' },
    ],
  },
  {
    id: 'course-a2',
    category: 'intensive-evening',
    levelCode: 'A2',
    titleDe: 'A2 Aufbaustufe · Live-Kurs',
    titleAr: 'المستوى الثاني A2 · تطوير القواعد والمحادثة',
    durationDe: '8 Wochen · 48 UE',
    groupSizeDe: 'Max. 10 TN',
    priceMad: 1300,
    priceEur: 130,
    priceNoteDe: 'pro Modul (inkl. PDF & Aufzeichnung)',
    accent: 'gold',
    slots: [
      { id: 'a2-mo-fr-18', labelDe: 'Mo–Fr · 18:00–20:00', nextStartDe: 'Start: 1. Montag im Monat' },
      { id: 'a2-di-do-20', labelDe: 'Di/Do/Sa · 20:00–21:30', nextStartDe: 'Start: Laufender Einstieg' },
      { id: 'a2-we', labelDe: 'Wochenendkurs · Sa & So', nextStartDe: 'Start: Nächster Samstag' },
    ],
  },
  {
    id: 'course-b1',
    category: 'intensive-evening',
    levelCode: 'B1',
    titleDe: 'B1 Mittelstufe · Live-Kurs',
    titleAr: 'المستوى المتوسط B1 · للتكوين المهني والعمل',
    durationDe: '8 Wochen · 56 UE',
    groupSizeDe: 'Max. 10 TN',
    priceMad: 1500,
    priceEur: 150,
    priceNoteDe: 'pro Modul (inkl. Briefkorrektur)',
    accent: 'gold',
    slots: [
      { id: 'b1-mo-fr-18', labelDe: 'Mo–Fr · 18:00–20:00', nextStartDe: 'Start: 1. Montag im Monat' },
      { id: 'b1-abend-20', labelDe: 'Mo/Mi/Do · 20:00–21:45', nextStartDe: 'Start: 15. des Monats' },
      { id: 'b1-we', labelDe: 'Wochenendkurs · Sa & So', nextStartDe: 'Start: Nächster Samstag' },
    ],
  },
  {
    id: 'course-b2',
    category: 'intensive-evening',
    levelCode: 'B2',
    titleDe: 'B2 Beruf & Zertifikat · Live-Kurs',
    titleAr: 'المستوى المتقدم B2 · للتمريض والتكوين والعمل بألمانيا',
    durationDe: '10 Wochen · 64 UE',
    groupSizeDe: 'Max. 8 TN',
    priceMad: 1800,
    priceEur: 180,
    priceNoteDe: 'pro Modul (inkl. Einzelkorrektur)',
    accent: 'gold',
    slots: [
      { id: 'b2-mo-fr-19', labelDe: 'Mo–Fr · 19:00–21:00', nextStartDe: 'Start: 1. Montag im Monat' },
      { id: 'b2-abend-20', labelDe: 'Di/Do/Fr · 20:00–21:45', nextStartDe: 'Start: 15. des Monats' },
      { id: 'b2-we', labelDe: 'Wochenendkurs · Sa & So', nextStartDe: 'Start: Nächster Samstag' },
    ],
  },
  {
    id: 'course-c1-c2',
    category: 'intensive-evening',
    levelCode: 'C1/C2',
    titleDe: 'C1/C2 Hochschule & Oberstufe · Live-Kurs',
    titleAr: 'المستوى الأكاديمي C1/C2 · للجامعة والتخصص المهني',
    durationDe: '10 Wochen · 60 UE',
    groupSizeDe: 'Minigruppe (max. 6 TN)',
    priceMad: 2200,
    priceEur: 220,
    priceNoteDe: 'pro Modul (inkl. Text- & Sprachcoaching)',
    accent: 'emerald',
    slots: [
      { id: 'c1-di-do-19', labelDe: 'Di & Do · 19:00–21:00', nextStartDe: 'Start: Nach Einstufung' },
      { id: 'c1-we', labelDe: 'Wochenendkurs · Sa & So', nextStartDe: 'Start: 1. Samstag im Monat' },
    ],
  },

  // --- KATEGORIE 2: Prüfungsvorbereitung (Live-Training) ---
  {
    id: 'exam-b1-telc-spezial',
    category: 'exam-prep',
    levelCode: 'B1 telc',
    titleDe: 'B1 telc Spezial',
    titleAr: 'التحضير المكثف لامتحان B1 telc (كتابي + شفوي)',
    durationDe: '4 Wochen Intensiv-Sprint',
    groupSizeDe: 'Max. 8 TN',
    priceMad: 950,
    priceEur: 95,
    priceNoteDe: 'Komplettpaket (Modelltests + Mündlich)',
    accent: 'red',
    slots: [
      { id: 'b1-telc-abend', labelDe: 'Mo/Mi/Fr · 19:30–21:15', nextStartDe: 'Start: Alle 2 Wochen' },
      { id: 'b1-telc-we', labelDe: 'Wochenend-Sprint · Sa & So', nextStartDe: 'Start: Nächster Samstag' },
    ],
  },
  {
    id: 'exam-b2-telc-masterclass',
    category: 'exam-prep',
    levelCode: 'B2 telc',
    titleDe: 'B2 telc MASTERCLASS',
    titleAr: 'ماستركلاس التحضير لامتحان B2 telc مع الأستاذ خالد',
    durationDe: '5 Wochen Prüfungstraining',
    groupSizeDe: 'Max. 8 TN',
    priceMad: 1350,
    priceEur: 135,
    priceNoteDe: 'inkl. 5 Original-Simulationen & Korrektur',
    accent: 'red',
    slots: [
      { id: 'b2-telc-di-do', labelDe: 'Di & Do · 19:00–21:00', nextStartDe: 'Start: 1. & 15. im Monat' },
      { id: 'b2-telc-intensiv', labelDe: 'Mo–Fr · 20:00–21:30', nextStartDe: 'Start: Nächster Montag' },
      { id: 'b2-telc-we', labelDe: 'Wochenend-Masterclass · Sa & So', nextStartDe: 'Start: Nächster Samstag' },
    ],
  },
  {
    id: 'exam-goethe-oesd',
    category: 'exam-prep',
    levelCode: 'Goethe / ÖSD',
    titleDe: 'Goethe / ÖSD Prüfungstraining',
    titleAr: 'التحضير الشامل لامتحانات Goethe و ÖSD (A1–C1)',
    durationDe: '4 Wochen Modultraining',
    groupSizeDe: 'Max. 8 TN',
    priceMad: 1100,
    priceEur: 110,
    priceNoteDe: 'Lesen, Hören, Schreiben & Sprechen live',
    accent: 'red',
    slots: [
      { id: 'goethe-oesd-abend', labelDe: 'Mo & Mi · 19:00–21:00', nextStartDe: 'Start: Alle 2 Wochen' },
      { id: 'goethe-oesd-we', labelDe: 'Wochenendkurs · Sa & So', nextStartDe: 'Start: Nächster Samstag' },
    ],
  },
] as const;

export const LIVE_COURSE_REGISTRATION_LIMITS = {
  courseSelectionMin: 3,
  courseSelectionMax: 200,
  fullNameMin: 2,
  fullNameMax: 120,
  emailMin: 3,
  emailMax: 254,
  phoneMin: 6,
  phoneMax: 40,
} as const;

export interface LiveCourseRegistrationInput {
  courseSelection: string;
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

export function formatCoursePriceLabel(item: Pick<LiveCourseMatrixItem, 'priceMad' | 'priceEur'>): string {
  return `${item.priceMad.toLocaleString('de-DE')} MAD / ${item.priceEur} €`;
}

export function formatSelectedCourseSlot(
  course: Pick<LiveCourseMatrixItem, 'titleDe'>,
  slot: Pick<LiveCourseScheduleSlot, 'labelDe'>
): string {
  return `${course.titleDe} · ${slot.labelDe}`;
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

  const courseSelection = cleanInput(
    input.courseSelection,
    LIVE_COURSE_REGISTRATION_LIMITS.courseSelectionMax
  );
  const courseId = cleanInput(input.courseId, 80);
  const slotId = cleanInput(input.slotId, 80);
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

  if (courseSelection.length < LIVE_COURSE_REGISTRATION_LIMITS.courseSelectionMin) {
    errors.courseSelection =
      'Bitte wähle oben einen Kurs & Starttermin aus oder gib deinen Wunschkurs ein.';
  }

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
    ? `Hallo Prof. Khalid, ich habe eine Frage zum Live-Online-Kurs "${selectedCourseText.trim()}" auf gogermany.eu.`
    : 'Hallo Prof. Khalid, ich habe Fragen zu den GoGermany Live-Online-Kursen (A1–C2 & Prüfungsvorbereitung).';
  return `${baseHref}?text=${encodeURIComponent(text)}`;
}

export function buildRegistrationWhatsAppHref(
  registration: SanitizedLiveCourseRegistration & { referenceCode: string },
  whatsappNumber: string = DEFAULT_CONTACT_SETTINGS.whatsapp
): string {
  const baseHref =
    buildWhatsAppHref(whatsappNumber) ?? 'https://wa.me/212607949632';
  const message = [
    'Hallo Prof. Khalid, ich habe mich gerade über gogermany.eu angemeldet:',
    `Ref.: ${registration.referenceCode}`,
    `Kurs & Termin: ${registration.courseSelection}`,
    `Name: ${registration.fullName}`,
    `Aktuelles Niveau: ${registration.currentLevel}`,
    `Zahlungsart: ${registration.paymentMethod}`,
    `WhatsApp/Tel.: ${registration.phoneWhatsapp}`,
    'Bitte bestätigen Sie meinen Platz.',
  ].join('\n');
  return `${baseHref}?text=${encodeURIComponent(message)}`;
}

export function getLiveCoursesTelegramHref(): string {
  return (
    resolveTelegramHref(DEFAULT_CONTACT_SETTINGS.telegram) ??
    'https://t.me/ProfKhalidde'
  );
}
