import type { BilingualText, UiLanguage } from '../types/exam';

export const UI_COPY = {
  brandName: { de: 'GoGermany', ar: 'GoGermany' },
  brandSubtitle: {
    de: 'Deutsch lernen mit Prof. Khalid',
    ar: 'تعلم الألمانية مع الأستاذ خالد',
  },
  home: { de: 'Startseite', ar: 'الرئيسية' },
  loginOrAccount: { de: 'Konto / Registrieren', ar: 'الحساب / التسجيل' },
  loginShort: { de: 'Anmelden', ar: 'دخول' },
  registerShort: { de: 'Registrieren', ar: 'تسجيل' },
  myAccount: { de: 'Mein Konto', ar: 'حسابي' },
  logout: { de: 'Abmelden', ar: 'تسجيل الخروج' },
  adminPanel: { de: 'Prof. Khalid Admin', ar: 'لوحة الأستاذ خالد' },
  notifications: { de: 'Hinweise', ar: 'إشعارات' },
  b1Prep: { de: 'B1 Prüfungsvorbereitung', ar: 'التحضير لامتحان B1' },
  b2Prep: { de: 'B2 Prüfungsvorbereitung', ar: 'التحضير لامتحان B2' },
  openDashboard: { de: 'Lernbereich öffnen', ar: 'فتح مساحة التعلم' },
  loginRequiredShort: { de: 'Mit Anmeldung', ar: 'يتطلب تسجيل الدخول' },
  freeAccessShort: { de: 'Frei zugänglich', ar: 'متاح مجاناً' },
  levelOpenNow: { de: 'Jetzt lernen (geöffnet)', ar: 'ابدأ التعلم الآن (مفتوح)' },
  levelLockedNotReleased: {
    de: 'Noch nicht freigeschaltet',
    ar: 'غير مفتوح بعد',
  },
  chooseExamProvider: {
    de: 'Prüfungsanbieter wählen',
    ar: 'اختر جهة الامتحان',
  },
  backToLevels: {
    de: 'Zurück zur Niveau-Auswahl',
    ar: 'العودة إلى اختيار المستوى',
  },
  changeProvider: {
    de: 'Anbieter wechseln',
    ar: 'تغيير جهة الامتحان',
  },
  examPrepSuffix: {
    de: 'Prüfungsvorbereitung',
    ar: 'التحضير للامتحان',
  },
  chooseProvider: { de: 'Prüfungsformat wählen', ar: 'اختر نوع الامتحان' },
  dashboard: { de: 'Lern-Dashboard', ar: 'لوحة التعلم' },
  reading: { de: 'Lesen', ar: 'القراءة' },
  listening: { de: 'Hören', ar: 'الاستماع' },
  writing: { de: 'Schreiben', ar: 'الكتابة' },
  speaking: { de: 'Sprechen', ar: 'التحدث' },
  grammar: { de: 'Grammatik', ar: 'القواعد' },
  vocabulary: { de: 'Wortschatz', ar: 'المفردات' },
  sprachbausteine: { de: 'Sprachbausteine', ar: 'تركيب اللغة' },
  simulations: { de: 'Prüfungssimulationen', ar: 'محاكاة الامتحانات' },
  tactics: { de: 'Zeitmanagement & Taktik', ar: 'إدارة الوقت واستراتيجية الامتحان' },
  classicCatalog: { de: 'Alle telc-Übungen (Katalog)', ar: 'كل تمارين telc (الفهرس)' },
  trainingMaterialNotice: {
    de: 'GoGermany Trainingsmaterial — orientiert an offiziellen Prüfungsbeschreibungen',
    ar: 'مادة تدريبية من GoGermany — مستندة إلى الأوصاف الرسمية للامتحانات',
  },
  aiEstimateDisclaimer: {
    de: 'Hinweis: Diese KI-Auswertung ist eine Trainings- und Übungseinschätzung und kein offizielles Prüfungsergebnis.',
    ar: 'ملاحظة: هذا التقييم بالذكاء الاصطناعي هو تقدير تدريبي فقط وليس نتيجة امتحان رسمية.',
  },
  completedLessons: { de: 'Abgeschlossene Lektionen', ar: 'الدروس المكتملة' },
  openTasks: { de: 'Offene Aufgaben', ar: 'المهام المفتوحة' },
  averageScore: { de: 'Durchschnittsergebnis', ar: 'متوسط النتائج' },
  strengths: { de: 'Deine Stärken', ar: 'نقاط قوتك' },
  weaknesses: { de: 'Fokus-Bereiche', ar: 'مجالات تحتاج إلى تحسين' },
  recommendations: { de: 'Persönliche Lernempfehlungen', ar: 'توصيات تعلم شخصية' },
  skillProgressTitle: {
    de: 'Fortschritt nach Fertigkeiten',
    ar: 'التقدم حسب المهارات',
  },
  assignedByTeacher: {
    de: 'Aufgaben von Prof. Khalid',
    ar: 'مهام الأستاذ خالد',
  },
  noAssignments: {
    de: 'Derzeit keine zugewiesenen Aufgaben. Wähle ein Modul oder starte eine Simulation.',
    ar: 'لا توجد مهام مسندة حالياً. اختر وحدة تدريبية أو ابدأ محاكاة امتحان.',
  },
  startNow: { de: 'Jetzt starten', ar: 'ابدأ الآن' },
  continueLearning: { de: 'Weiterlernen', ar: 'واصل التعلم' },
  checkAnswers: { de: 'Antworten prüfen', ar: 'تحقق من الإجابات' },
  reset: { de: 'Neu starten', ar: 'إعادة البدء' },
  backToDashboard: { de: 'Zurück zum Dashboard', ar: 'العودة إلى لوحة التعلم' },
  customLessonsTitle: {
    de: 'Weitere Lektionen von Prof. Khalid',
    ar: 'دروس إضافية من الأستاذ خالد',
  },
} as const satisfies Record<string, BilingualText>;

export type UiCopyKey = keyof typeof UI_COPY;

export function t(lang: UiLanguage, key: UiCopyKey): string {
  return UI_COPY[key][lang];
}

export function pickText(lang: UiLanguage, text: BilingualText): string {
  return text[lang];
}
