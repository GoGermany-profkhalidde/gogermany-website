import type { ExamLevel } from '../types/exam';
import type { ExamCenterLevel, ExamCenterProvider } from '../types/examCenter';
import type { GrammarVocabTabId } from '../types/grammarWorksheets';
import type { LearningCenterLevel } from '../types/learningCenter';
import type { TelcArchivePartId } from '../types/telcArchive';
import type { TelcHubTab } from '../types/telcSimulator';
import type { ExamCenterTabId } from '../components/examCenter/ExamCenterScreen';
import type { EntryHubLevel } from './levelHubCatalog';

export type StudyPlanLanguage = 'de' | 'ar-darija';

export type StudyPlanModuleBadge =
  | 'start'
  | 'lesen'
  | 'hoeren'
  | 'sprachbausteine'
  | 'schreiben'
  | 'sprechen'
  | 'grammatik'
  | 'wortschatz'
  | 'review'
  | 'modelltest'
  | 'tempo'
  | 'ready';

export type StudyPlanActionTarget =
  | {
      kind: 'exam-center';
      level: ExamCenterLevel;
      provider?: ExamCenterProvider;
      tab?: ExamCenterTabId;
      telcHubTab?: TelcHubTab;
      telcArchivePart?: TelcArchivePartId;
    }
  | {
      kind: 'learning-center';
      level: LearningCenterLevel;
    }
  | {
      kind: 'grammar-vocab';
      tab: GrammarVocabTabId;
    }
  | {
      kind: 'video-studio';
    }
  | {
      kind: 'dictation';
    }
  | {
      kind: 'pronunciation';
    }
  | {
      kind: 'level-providers';
      level: ExamLevel;
    }
  | {
      kind: 'hangman';
      level: EntryHubLevel;
    };

export interface StudyPlanDay {
  dayNumber: number;
  badge: StudyPlanModuleBadge;
  titleDe: string;
  titleArDarija: string;
  descDe: string;
  descArDarija: string;
  durationMin: number;
  target: StudyPlanActionTarget;
}

export interface LevelStudyPlan {
  level: EntryHubLevel;
  totalDays: 15 | 30;
  bannerTitleDe: string;
  bannerTitleAr: string;
  bannerSubtitleDe: string;
  bannerSubtitleAr: string;
  days: StudyPlanDay[];
}

export type StudyPlanProgressMap = Partial<Record<EntryHubLevel, number[]>>;

export interface StudyPlanBadgeMeta {
  labelDe: string;
  labelAr: string;
  chipClass: string;
}

export const STUDY_PLAN_BADGE_META: Record<StudyPlanModuleBadge, StudyPlanBadgeMeta> = {
  start: {
    labelDe: 'Start',
    labelAr: 'البداية',
    chipClass: 'bg-[#FBBF24]/20 text-[#FBBF24] border-[#FBBF24]/40',
  },
  lesen: {
    labelDe: 'Lesen',
    labelAr: 'القراءة',
    chipClass: 'bg-sky-500/20 text-sky-200 border-sky-400/35',
  },
  hoeren: {
    labelDe: 'Hören',
    labelAr: 'الاستماع',
    chipClass: 'bg-indigo-500/20 text-indigo-200 border-indigo-400/35',
  },
  sprachbausteine: {
    labelDe: 'Sprachbausteine',
    labelAr: 'القواعد والروابط',
    chipClass: 'bg-violet-500/20 text-violet-200 border-violet-400/35',
  },
  schreiben: {
    labelDe: 'Schreiben',
    labelAr: 'الكتابة',
    chipClass: 'bg-[#C81E1E]/25 text-rose-200 border-[#C81E1E]/50',
  },
  sprechen: {
    labelDe: 'Sprechen',
    labelAr: 'المحادثة',
    chipClass: 'bg-emerald-500/20 text-emerald-200 border-emerald-400/35',
  },
  grammatik: {
    labelDe: 'Grammatik',
    labelAr: 'القواعد',
    chipClass: 'bg-amber-500/20 text-amber-200 border-amber-400/35',
  },
  wortschatz: {
    labelDe: 'Wortschatz',
    labelAr: 'المفردات',
    chipClass: 'bg-teal-500/20 text-teal-200 border-teal-400/35',
  },
  review: {
    labelDe: 'Review',
    labelAr: 'مراجعة',
    chipClass: 'bg-fuchsia-500/20 text-fuchsia-200 border-fuchsia-400/35',
  },
  modelltest: {
    labelDe: 'Modelltest',
    labelAr: 'امتحان تجريبي',
    chipClass: 'bg-[#C81E1E]/30 text-white border-[#C81E1E]/70',
  },
  tempo: {
    labelDe: 'Tempo-Training',
    labelAr: 'تدريب السرعة',
    chipClass: 'bg-orange-500/20 text-orange-200 border-orange-400/40',
  },
  ready: {
    labelDe: 'Ready',
    labelAr: 'جاهز للامتحان',
    chipClass: 'bg-emerald-500/25 text-emerald-100 border-emerald-400/50',
  },
};

export interface HangmanVocabWord {
  word: string;
  hintDe: string;
  hintArDarija: string;
  topic: string;
}

export const HANGMAN_VOCAB_BY_LEVEL: Record<EntryHubLevel, HangmanVocabWord[]> = {
  A1: [
    { word: 'BAHNHOF', hintDe: 'Hier fahren die Züge ab.', hintArDarija: 'محطة القطار (فين كيركبو فالتران)', topic: 'Reisen' },
    { word: 'WOHNUNG', hintDe: 'Dort wohnen und schlafen wir.', hintArDarija: 'شقة / دار فين كنسكنو', topic: 'Wohnen' },
    { word: 'ARZTTERMIN', hintDe: 'Ein fester Zeitpunkt in der Praxis.', hintArDarija: 'موعد عند الطبيب', topic: 'Gesundheit' },
    { word: 'FRÜHSTÜCK', hintDe: 'Die erste Mahlzeit am Morgen.', hintArDarija: 'الفطور ديال الصباح', topic: 'Essen' },
    { word: 'DEUTSCHKURS', hintDe: 'Hier lernt man zusammen Deutsch.', hintArDarija: 'دورة تعلم الألمانية', topic: 'Lernen' },
    { word: 'EINKAUFEN', hintDe: 'Lebensmittel im Supermarkt holen.', hintArDarija: 'التقدية من السوبرماركت', topic: 'Alltag' },
  ],
  A2: [
    { word: 'AUSBILDUNG', hintDe: 'Berufliche Lehre in Deutschland.', hintArDarija: 'التكوين المهني فـ ألمانيا', topic: 'Beruf' },
    { word: 'KRANKMELDUNG', hintDe: 'Bescheinigung für den Arbeitgeber bei Krankheit.', hintArDarija: 'شهادة طبية للعمل ملي تكون مريض', topic: 'Arbeit' },
    { word: 'EINLADUNG', hintDe: 'Damit bittet man Freunde zu einer Feier.', hintArDarija: 'دعوة لحفلة ولا مناسبة', topic: 'Freizeit' },
    { word: 'FAHRKARTE', hintDe: 'Braucht man für Bus, Bahn und U-Bahn.', hintArDarija: 'تذكرة ديال الطوبيس ولا التران', topic: 'Verkehr' },
    { word: 'ÜBERWEISUNG', hintDe: 'Geld digital von Bankkonto zu Bankkonto senden.', hintArDarija: 'تحويل بنكي (فيرمون)', topic: 'Bank' },
    { word: 'VORSTELLUNG', hintDe: 'Sich selbst oder ein Thema präsentieren.', hintArDarija: 'تقديم النفس ولا موضوع', topic: 'Sprechen' },
  ],
  B1: [
    { word: 'ENTSCHULDIGUNG', hintDe: 'Wichtig für höfliche Absagen im B1-Brief.', hintArDarija: 'اعتذار رسمي فـ رسالة B1', topic: 'Schreiben' },
    { word: 'ERFAHRUNG', hintDe: 'Was man im Beruf oder Alltag bereits erlebt hat.', hintArDarija: 'تجربة وخبرة فـ الحياة ولا الخدمة', topic: 'Sprechen' },
    { word: 'UMWELTSCHUTZ', hintDe: 'Häufiges Thema im telc B1 Lesen & Sprechen.', hintArDarija: 'حماية البيئة (موضوع مهم فـ telc B1)', topic: 'Prüfung' },
    { word: 'VEREINBARUNG', hintDe: 'Gemeinsame Absprache bei Sprechen Teil 3.', hintArDarija: 'اتفاق مشترك فـ المحادثة Teil 3', topic: 'Planung' },
    { word: 'BEWERBUNG', hintDe: 'Lebenslauf und Anschreiben für eine Stelle.', hintArDarija: 'طلب عمل (CV ورسالة التحفيز)', topic: 'Beruf' },
    { word: 'MEINUNGSAUSTAUSCH', hintDe: 'Über ein Thema diskutieren und Argumente teilen.', hintArDarija: 'تبادل الآراء والنقاش', topic: 'Diskussion' },
  ],
  B2: [
    { word: 'BESCHWERDE', hintDe: 'Wichtiger Brieftyp im telc B2 Schriftlichen Ausdruck.', hintArDarija: 'شكاية رسمية (مهمة بزاف فـ telc B2 Schreiben)', topic: 'Schreiben' },
    { word: 'RÜCKERSTATTUNG', hintDe: 'Wenn man Geld nach einer Reklamation zurückfordert.', hintArDarija: 'استرجاع الفلوس بعد شكاية', topic: 'Beschwerde' },
    { word: 'PRÄSENTATION', hintDe: 'Sprechen Teil 1: strukturierter Kurzvortrag.', hintArDarija: 'عرض شفوي (Teil 1 فـ المحادثة)', topic: 'Sprechen' },
    { word: 'KOMPROMISS', hintDe: 'Einigung beider Partner in Sprechen Teil 3.', hintArDarija: 'حل وسط فـ النقاش والتخطيط', topic: 'Sprechen' },
    { word: 'STELLUNGNAHME', hintDe: 'Klare eigene Position zu einem Sachtext.', hintArDarija: 'إبداء الرأي والموقف حول نص', topic: 'Diskussion' },
    { word: 'ZUVERLÄSSIGKEIT', hintDe: 'Schlüsselkompetenz im Beruf und im B2-Wortschatz.', hintArDarija: 'الموثوقية والالتزام فـ الخدمة', topic: 'Beruf' },
  ],
};

// ─────────────────────────────────────────────────────────────────────────────
// B2: 15-TAGE TELC-PRÜFUNGSSPRINT (EXAKTE 15-TAGE-STRUKTUR)
// ─────────────────────────────────────────────────────────────────────────────
const B2_SPRINT_DAYS: StudyPlanDay[] = [
  {
    dayNumber: 1,
    badge: 'start',
    titleDe: 'Überblick telc B2 & Einstufung',
    titleArDarija: 'نظرة شاملة على امتحان telc B2 وتحديد المستوى',
    descDe: 'Prüfungsaufbau, Punkteverteilung (60 %-Hürde) und Zeitmanagement für alle 5 Teile kennenlernen.',
    descArDarija: 'تعرف على أجزاء الامتحان، نظام التنقيط (60%) وكيفاش تقسم الوقت بلا توتر.',
    durationMin: 25,
    target: { kind: 'exam-center', level: 'B2', provider: 'telc', tab: 'strategy' },
  },
  {
    dayNumber: 2,
    badge: 'schreiben',
    titleDe: 'Bitte um Information / halbformeller Brief',
    titleArDarija: 'رسالة طلب معلومات (Bitte um Information)',
    descDe: 'Aufbau, Anrede, Leitpunkte und höfliche Fragen für den telc B2 Brief sicher trainieren.',
    descArDarija: 'تعلّم كيفاش تكتب رسالة طلب معلومات منظمة بجميع النقاط المطلوبة وبتعابير راقية.',
    durationMin: 35,
    target: {
      kind: 'exam-center',
      level: 'B2',
      provider: 'telc',
      tab: 'telc-sim',
      telcHubTab: 'archive',
      telcArchivePart: 'hoeren-schreiben',
    },
  },
  {
    dayNumber: 3,
    badge: 'lesen',
    titleDe: 'Leseverstehen Teil 1 & 2 trainieren',
    titleArDarija: 'تدريب فهم المقروء الجزء 1 و 2 (Leseverstehen)',
    descDe: 'Überschriften präzise zuordnen (Teil 1) und Detailfragen im Sachtext sicher lösen (Teil 2).',
    descArDarija: 'تعلّم تقنية ربط العناوين (Teil 1) واستخراج التفاصيل الدقيقة من النص (Teil 2).',
    durationMin: 40,
    target: {
      kind: 'exam-center',
      level: 'B2',
      provider: 'telc',
      tab: 'telc-sim',
      telcHubTab: 'archive',
      telcArchivePart: 'lesen-1',
    },
  },
  {
    dayNumber: 4,
    badge: 'sprechen',
    titleDe: 'Teil 1 – Präsentation (Vortrag halten)',
    titleArDarija: 'المحادثة الجزء 1: تقديم عرض شفوي (Präsentation)',
    descDe: 'Einleitung, Hauptteil und Schluss für deinen 90-Sekunden-Vortrag mit klaren B2-Redemitteln üben.',
    descArDarija: 'تدرب على تقديم عرض منظم (مقدمة، عرض، خاتمة) مع جمل جاهزة ديال B2.',
    durationMin: 30,
    target: {
      kind: 'exam-center',
      level: 'B2',
      provider: 'telc',
      tab: 'telc-sim',
      telcHubTab: 'speaking',
    },
  },
  {
    dayNumber: 5,
    badge: 'hoeren',
    titleDe: 'Hörverstehen Teil 1, 2 & 3',
    titleArDarija: 'فهم المسموع الجزء 1 و 2 و 3 (Hörverstehen)',
    descDe: 'Global-, Detail- und selektives Hören mit Audio-Vorlesefunktion und Transkript-Auswertung trainieren.',
    descArDarija: 'تدرّب على الاستماع للأخبار والحوارات والإعلانات مع النص الكامل بعد التصحيح.',
    durationMin: 35,
    target: {
      kind: 'exam-center',
      level: 'B2',
      provider: 'telc',
      tab: 'telc-sim',
      telcHubTab: 'listening',
    },
  },
  {
    dayNumber: 6,
    badge: 'schreiben',
    titleDe: 'Formelle Beschwerde schreiben',
    titleArDarija: 'كتابة شكاية رسمية (Formelle Beschwerde)',
    descDe: 'Reklamation höflich und bestimmt formulieren, Frist setzen und B2-Konnektoren gezielt einsetzen.',
    descArDarija: 'احفظ الجمل الذهبية للشكاية الرسمية وكيفاش تطلب تعويض ولا حل بأسلوب رسمي.',
    durationMin: 35,
    target: { kind: 'exam-center', level: 'B2', provider: 'telc', tab: 'redemittel' },
  },
  {
    dayNumber: 7,
    badge: 'modelltest',
    titleDe: 'Komplett-Simulation – Modelltest 1',
    titleArDarija: 'محاكاة كاملة للامتحان – Modelltest 1',
    descDe: 'Erster echter 90-Minuten-Durchlauf für Lesen 1–3, Sprachbausteine 1–2 und Schreiben inkl. Punkte.',
    descArDarija: 'جرّب راسك فـ أول امتحان تجريبي كامل بالوقت الحقيقي وشوف النقطة ديالك فالحين.',
    durationMin: 90,
    target: {
      kind: 'exam-center',
      level: 'B2',
      provider: 'telc',
      tab: 'telc-sim',
      telcHubTab: 'exams',
    },
  },
  {
    dayNumber: 8,
    badge: 'review',
    titleDe: 'Fehleranalyse & Wortschatz (Hangman-Training)',
    titleArDarija: 'مراجعة الأخطاء وتثبيت المفردات (لعبة Hangman)',
    descDe: 'Schwierige Prüfungsbegriffe spielerisch im Wortschatz-Hangman sichern und typische Fehler schließen.',
    descArDarija: 'ثبّت أهم كلمات امتحان B2 بطريقة ممتعة مع لعبة Hangman وراجع الأخطاء الشائعة.',
    durationMin: 25,
    target: { kind: 'hangman', level: 'B2' },
  },
  {
    dayNumber: 9,
    badge: 'sprechen',
    titleDe: 'Teil 2 – Diskussion & Meinung vertreten',
    titleArDarija: 'المحادثة الجزء 2: النقاش والدفاع عن الرأي',
    descDe: 'Sachtext zusammenfassen, Pro- & Contra-Argumente nennen und souverän auf Rückfragen reagieren.',
    descArDarija: 'تعلّم تلخص النص وتعطي رأيك بحجج قوية وتناقش الشريك ديالك بثقة.',
    durationMin: 30,
    target: {
      kind: 'exam-center',
      level: 'B2',
      provider: 'telc',
      tab: 'telc-sim',
      telcHubTab: 'speaking',
    },
  },
  {
    dayNumber: 10,
    badge: 'sprachbausteine',
    titleDe: 'Leseverstehen Teil 3 + Sprachbausteine 1 & 2',
    titleArDarija: 'فهم المقروء Teil 3 + القواعد والروابط Sprachbausteine 1 & 2',
    descDe: 'Selektives Lesen (Anzeigen a–l + X) sowie Grammatik- und Wortschatzlücken gezielt meistern.',
    descArDarija: 'تدرّب على الإعلانات (مع الخيار X) وتمارين ملء الفراغات فـ القواعد والمفردات.',
    durationMin: 45,
    target: {
      kind: 'exam-center',
      level: 'B2',
      provider: 'telc',
      tab: 'telc-sim',
      telcHubTab: 'archive',
      telcArchivePart: 'sprachbausteine-1',
    },
  },
  {
    dayNumber: 11,
    badge: 'schreiben',
    titleDe: 'Brief-Training mit Musterlösungen & Checkliste',
    titleArDarija: 'تدريب الرسائل مع النماذج المصححة وقائمة التحقق',
    descDe: 'Eigenen 150+-Wörter-Brief schreiben und direkt mit Musterlösung und Bewertungskriterien abgleichen.',
    descArDarija: 'اكتب رسالة كاملة (+150 كلمة) وقارنها مع الحل النموذجي ومعايير التصحيح.',
    durationMin: 40,
    target: {
      kind: 'exam-center',
      level: 'B2',
      provider: 'telc',
      tab: 'telc-sim',
      telcHubTab: 'archive',
      telcArchivePart: 'hoeren-schreiben',
    },
  },
  {
    dayNumber: 12,
    badge: 'sprechen',
    titleDe: 'Teil 3 – Gemeinsam eine Lösung finden',
    titleArDarija: 'المحادثة الجزء 3: إيجاد حل مشترك والتخطيط',
    descDe: 'Vorschläge machen, ablehnen, Kompromisse finden und am Ende das Ergebnis klar zusammenfassen.',
    descArDarija: 'تعلّم كيفاش تقترح، تعترض بأدب، وتوصلو لحل وسط فـ الجزء الثالث من الشفوي.',
    durationMin: 30,
    target: {
      kind: 'exam-center',
      level: 'B2',
      provider: 'telc',
      tab: 'telc-sim',
      telcHubTab: 'speaking',
    },
  },
  {
    dayNumber: 13,
    badge: 'tempo',
    titleDe: 'Lesen & Sprachbausteine unter Zeitdruck',
    titleArDarija: 'تدريب السرعة: القراءة و Sprachbausteine تحت ضغط الوقت',
    descDe: 'Schnelles Ausschließen falscher Optionen und sicheres Lösen der Wortbank (a–o) im Prüfungstempo.',
    descArDarija: 'تدرّب تجاوب بسرعة ودقة على لائحة الكلمات (a–o) بلا ما يضيعلك الوقت.',
    durationMin: 35,
    target: {
      kind: 'exam-center',
      level: 'B2',
      provider: 'telc',
      tab: 'telc-sim',
      telcHubTab: 'archive',
      telcArchivePart: 'sprachbausteine-2',
    },
  },
  {
    dayNumber: 14,
    badge: 'modelltest',
    titleDe: 'Komplett-Simulation – Modelltest 2',
    titleArDarija: 'محاكاة كاملة للامتحان – Modelltest 2',
    descDe: 'Generalprobe unter realistischen Bedingungen — Ziel: sicher über 60 % in allen Teilbereichen.',
    descArDarija: 'البروفة النهائية قبل الامتحان: دوز Modelltest 2 كامل وتأكد أنك فايت 60% بكل أريحية.',
    durationMin: 90,
    target: {
      kind: 'exam-center',
      level: 'B2',
      provider: 'telc',
      tab: 'telc-sim',
      telcHubTab: 'exams',
    },
  },
  {
    dayNumber: 15,
    badge: 'ready',
    titleDe: 'Letzter Check & Tipps für den Prüfungstag',
    titleArDarija: 'آخر مراجعة ونصائح ذهبية ليوم الامتحان',
    descDe: 'Checkliste für Ausweis, Antwortbogen, Zeiteinteilung und ruhige Konzentration am Prüfungsmorgen.',
    descArDarija: 'تذكير بجميع النصائح المهمة لورقة الإجابة، تدبير الوقت، والتركيز نهار الامتحان. بالتوفيق!',
    durationMin: 20,
    target: { kind: 'exam-center', level: 'B2', provider: 'telc', tab: 'strategy' },
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// B1: 15-TAGE TELC-PRÜFUNGSSPRINT
// ─────────────────────────────────────────────────────────────────────────────
const B1_SPRINT_DAYS: StudyPlanDay[] = [
  {
    dayNumber: 1,
    badge: 'start',
    titleDe: 'Überblick telc B1 & Prüfungsstrategie',
    titleArDarija: 'نظرة شاملة على امتحان telc B1 واستراتيجية النجاح',
    descDe: 'Alle Prüfungsteile, Punktesystem (60 % zum Bestehen) und klare Zeiteinteilung im Überblick.',
    descArDarija: 'تعرف على أجزاء امتحان telc B1، شحال خاصك باش تنجح (60%) وكيفاش تقسم الوقت.',
    durationMin: 25,
    target: { kind: 'exam-center', level: 'B1', provider: 'telc', tab: 'strategy' },
  },
  {
    dayNumber: 2,
    badge: 'schreiben',
    titleDe: 'Persönlicher & halbformeller Brief (B1)',
    titleArDarija: 'كتابة رسالة شخصية أو نصف رسمية (B1)',
    descDe: 'Alle 4 Leitpunkte vollständig beantworten, passende Anrede & Grußformel sicher anwenden.',
    descArDarija: 'تعلّم تجاوب على النقاط الأربعة كاملين بسهولة وتستعمل التحية والخاتمة الصحيحة.',
    durationMin: 30,
    target: {
      kind: 'exam-center',
      level: 'B1',
      provider: 'telc',
      tab: 'telc-sim',
      telcHubTab: 'archive',
      telcArchivePart: 'hoeren-schreiben',
    },
  },
  {
    dayNumber: 3,
    badge: 'lesen',
    titleDe: 'Leseverstehen Teil 1 & 2 (Global & Detail)',
    titleArDarija: 'فهم المقروء الجزء 1 و 2 (العناوين والتفاصيل)',
    descDe: 'Schlüsselwörter in Kurztexten erkennen und Multiple-Choice-Fragen Schritt für Schritt lösen.',
    descArDarija: 'تعلّم كيفاش تلقى الكلمات المفتاحية وتختار الإجابة الصحيحة بلا ما تتخلط عليك.',
    durationMin: 35,
    target: {
      kind: 'exam-center',
      level: 'B1',
      provider: 'telc',
      tab: 'telc-sim',
      telcHubTab: 'archive',
      telcArchivePart: 'lesen-1',
    },
  },
  {
    dayNumber: 4,
    badge: 'sprechen',
    titleDe: 'Teil 1 – Kontaktaufnahme & Kennenlernen',
    titleArDarija: 'المحادثة الجزء 1: التعارف وطرح الأسئلة',
    descDe: 'Sich natürlich vorstellen, Fragen zu Beruf, Hobby und Sprachen stellen und flüssig antworten.',
    descArDarija: 'تدرّب تقدم راسك بطلاقة وتطرح أسئلة طبيعية على الشريك فـ الجزء الأول.',
    durationMin: 25,
    target: {
      kind: 'exam-center',
      level: 'B1',
      provider: 'telc',
      tab: 'telc-sim',
      telcHubTab: 'speaking',
    },
  },
  {
    dayNumber: 5,
    badge: 'hoeren',
    titleDe: 'Hörverstehen Teil 1, 2 & 3 (telc B1)',
    titleArDarija: 'فهم المسموع الجزء 1 و 2 و 3 (telc B1)',
    descDe: 'Richtig/Falsch-Aussagen bei Radio, Gesprächen und Durchsagen mit Transkript-Kontrolle üben.',
    descArDarija: 'تدرّب على التمارين الصوتية (صحيح / خطأ) مع مراجعة النص المكتوب بعد التصحيح.',
    durationMin: 35,
    target: {
      kind: 'exam-center',
      level: 'B1',
      provider: 'telc',
      tab: 'telc-sim',
      telcHubTab: 'listening',
    },
  },
  {
    dayNumber: 6,
    badge: 'schreiben',
    titleDe: 'Einladung, Absage & Entschuldigung schreiben',
    titleArDarija: 'كتابة دعوة، اعتذار أو إلغاء موعد',
    descDe: 'Die wichtigsten B1-Redemittel für Alltag, Kurs und Nachbarschaft direkt anwenden.',
    descArDarija: 'احفظ الجمل الأساسية ديال الدعوات والاعتذار وطبقها مباشرة فـ رسالة قصيرة.',
    durationMin: 30,
    target: { kind: 'exam-center', level: 'B1', provider: 'telc', tab: 'redemittel' },
  },
  {
    dayNumber: 7,
    badge: 'modelltest',
    titleDe: 'Komplett-Simulation – telc B1 Modelltest 1',
    titleArDarija: 'محاكاة كاملة – telc B1 Modelltest 1',
    descDe: 'Erste komplette B1-Prüfungssimulation mit automatischer Punkte- und Prozentauswertung.',
    descArDarija: 'دوز أول امتحان تجريبي كامل لـ B1 وشوف النتيجة ديالك والتصحيح فالبلاصة.',
    durationMin: 90,
    target: {
      kind: 'exam-center',
      level: 'B1',
      provider: 'telc',
      tab: 'telc-sim',
      telcHubTab: 'exams',
    },
  },
  {
    dayNumber: 8,
    badge: 'review',
    titleDe: 'Fehleranalyse & Wortschatz (Hangman-Training)',
    titleArDarija: 'مراجعة الأخطاء وتثبيت المفردات (لعبة Hangman)',
    descDe: 'Zentrale B1-Prüfungswörter spielerisch wiederholen und typische Grammatikfehler ausmerzen.',
    descArDarija: 'راجع أهم الكلمات ديال B1 بطريقة تفاعلية مع لعبة Hangman وثبتها فبالك.',
    durationMin: 25,
    target: { kind: 'hangman', level: 'B1' },
  },
  {
    dayNumber: 9,
    badge: 'sprechen',
    titleDe: 'Teil 2 – Über ein Thema sprechen',
    titleArDarija: 'المحادثة الجزء 2: التحدث عن موضوع وتبادل التجارب',
    descDe: 'Eigene Erfahrungen berichten, Meinung begründen und gezielte Rückfragen an den Partner stellen.',
    descArDarija: 'احكي على تجربتك الشخصية، عبّر على رأيك وسوّل الشريك ديالك بطريقة طبيعية.',
    durationMin: 30,
    target: {
      kind: 'exam-center',
      level: 'B1',
      provider: 'telc',
      tab: 'telc-sim',
      telcHubTab: 'speaking',
    },
  },
  {
    dayNumber: 10,
    badge: 'sprachbausteine',
    titleDe: 'Leseverstehen Teil 3 + Sprachbausteine 1 & 2',
    titleArDarija: 'فهم المقروء Teil 3 + Sprachbausteine 1 & 2',
    descDe: 'Anzeigen treffsicher zuordnen und Konjunktionen, Präpositionen sowie Verbformen festigen.',
    descArDarija: 'تدرّب على الإعلانات (Teil 3) وملء الفراغات فـ حروف الجر والروابط والأفعال.',
    durationMin: 40,
    target: {
      kind: 'exam-center',
      level: 'B1',
      provider: 'telc',
      tab: 'telc-sim',
      telcHubTab: 'archive',
      telcArchivePart: 'sprachbausteine-1',
    },
  },
  {
    dayNumber: 11,
    badge: 'grammatik',
    titleDe: 'B1-Kern-Grammatik: Nebensätze & Passiv',
    titleArDarija: 'قواعد B1 الأساسية: الجمل الفرعية والمبني للمجهول',
    descDe: 'weil, obwohl, damit, Relativsätze und Passiv gezielt anhand der B1-Arbeitsblätter trainieren.',
    descArDarija: 'راجع الروابط المهمة (weil, obwohl, damit) والـ Passiv بتمارين تطبيقية واضحة.',
    durationMin: 30,
    target: { kind: 'grammar-vocab', tab: 'B1' },
  },
  {
    dayNumber: 12,
    badge: 'sprechen',
    titleDe: 'Teil 3 – Gemeinsam etwas planen',
    titleArDarija: 'المحادثة الجزء 3: التخطيط المشترك (نشاط أو حفلة)',
    descDe: 'Wann, wo, wer bringt was mit? Alle Planungspunkte im Dialog souverän abdecken.',
    descArDarija: 'كيفاش تنظمو رحلة ولا حفلة مع الشريك (الوقت، المكان، المصاريف، التنقل).',
    durationMin: 30,
    target: {
      kind: 'exam-center',
      level: 'B1',
      provider: 'telc',
      tab: 'telc-sim',
      telcHubTab: 'speaking',
    },
  },
  {
    dayNumber: 13,
    badge: 'tempo',
    titleDe: 'Tempo-Training: Lesen & Sprachbausteine',
    titleArDarija: 'تدريب السرعة: القراءة و Sprachbausteine بالوقت',
    descDe: 'Schnelle Lösungsstrategien für Teil 3 und die Wortbank unter realistischem Zeitdruck.',
    descArDarija: 'تدرّب تحل التمارين بسرعة وبتركيز عالي باش يبقى ليك الوقت للمراجعة.',
    durationMin: 35,
    target: {
      kind: 'exam-center',
      level: 'B1',
      provider: 'telc',
      tab: 'telc-sim',
      telcHubTab: 'archive',
      telcArchivePart: 'sprachbausteine-2',
    },
  },
  {
    dayNumber: 14,
    badge: 'modelltest',
    titleDe: 'Komplett-Simulation – telc B1 Modelltest 2',
    titleArDarija: 'محاكاة كاملة – telc B1 Modelltest 2',
    descDe: 'Zweite vollständige Prüfungssimulation als Generalprobe für den echten Prüfungstag.',
    descArDarija: 'الامتحان التجريبي الثاني كامل قبل النهار الكبير باش تمشي وأنت واثق فـ راسك.',
    durationMin: 90,
    target: {
      kind: 'exam-center',
      level: 'B1',
      provider: 'telc',
      tab: 'telc-sim',
      telcHubTab: 'exams',
    },
  },
  {
    dayNumber: 15,
    badge: 'ready',
    titleDe: 'Letzter Check & Tipps für den Prüfungstag',
    titleArDarija: 'آخر مراجعة ونصائح يوم امتحان B1',
    descDe: 'Alle wichtigen Redemittel, Zeitplan und Ruhe-Strategien kurz vor der Prüfung durchgehen.',
    descArDarija: 'مراجعة خفيفة للنصائح الأساسية والجمل المفتاحية قبل الامتحان. الله يوفقك!',
    durationMin: 20,
    target: { kind: 'exam-center', level: 'B1', provider: 'telc', tab: 'strategy' },
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// A1: 30-TAGE-LERNPLAN (ANFÄNGER – JEDEN TAG GENAU WISSEN, WAS DU LERNST)
// ─────────────────────────────────────────────────────────────────────────────
const A1_PLAN_SPECS: Array<{
  badge: StudyPlanModuleBadge;
  titleDe: string;
  titleArDarija: string;
  descDe: string;
  descArDarija: string;
  durationMin: number;
  target: StudyPlanActionTarget;
}> = [
  { badge: 'start', titleDe: 'Start A1: Begrüßung & Vorstellung', titleArDarija: 'البداية A1: التحية وتقديم النفس', descDe: 'Hallo, Guten Tag, Ich heiße… — deine ersten sicheren Sätze auf Deutsch.', descArDarija: 'أول جمل ديالك بالألمانية: كيفاش تسلم وتقدم راسك ببساطة.', durationMin: 20, target: { kind: 'learning-center', level: 'A1' } },
  { badge: 'sprechen', titleDe: 'Alphabet, Zahlen & Telefonnummer', titleArDarija: 'الحروف، الأرقام ورقم الهاتف', descDe: 'Buchstabieren, Zahlen 0–100 und wichtige Daten deutlich sprechen und verstehen.', descArDarija: 'تعلّم تهجّي سميتك وتقرا الأرقام من 0 حتى 100 ونمرة التليفون.', durationMin: 20, target: { kind: 'video-studio' } },
  { badge: 'grammatik', titleDe: 'Personalpronomen & sein / haben', titleArDarija: 'الضمائر وفعل sein و haben', descDe: 'ich bin, du hast, wir sind — das Fundament für jeden deutschen Satz.', descArDarija: 'أساس اللغة الألمانية: تصريف sein و haben مع جميع الضمائر.', durationMin: 25, target: { kind: 'grammar-vocab', tab: 'A1' } },
  { badge: 'grammatik', titleDe: 'Regelmäßige Verben im Präsens', titleArDarija: 'الأفعال العادية في الحاضر (Präsens)', descDe: 'wohnen, lernen, arbeiten, kommen — Endungen (-e, -st, -t, -en) sicher üben.', descArDarija: 'تصريف الأفعال اليومية بحال wohnen و lernen بقاعدة سهلة وبسيطة.', durationMin: 25, target: { kind: 'grammar-vocab', tab: 'A1' } },
  { badge: 'wortschatz', titleDe: 'Artikel: der, die, das & Plural', titleArDarija: 'أدوات التعريف der / die / das والجمع', descDe: 'Gegenstände im Alltag immer direkt mit dem passenden Artikel lernen.', descArDarija: 'تعلّم الكلمات اليومية مباشرة مع الأداة ديالها (der, die, das).', durationMin: 20, target: { kind: 'learning-center', level: 'A1' } },
  { badge: 'lesen', titleDe: 'Erste Kurztexte & Schilder lesen', titleArDarija: 'قراءة أول النصوص القصيرة واللوحات', descDe: 'Öffnungszeiten, Adressen und kurze Nachrichten auf A1-Niveau verstehen.', descArDarija: 'فهم أوقات العمل، العناوين والرسائل القصيرة ديال مستوى A1.', durationMin: 25, target: { kind: 'exam-center', level: 'A1', provider: 'telc', tab: 'drill' } },
  { badge: 'review', titleDe: 'Wochen-Review & A1-Hangman', titleArDarija: 'مراجعة الأسبوع الأول + لعبة Hangman', descDe: 'Die wichtigsten Wörter aus Woche 1 spielerisch festigen.', descArDarija: 'راجع وثبّت كلمات الأسبوع الأول بطريقة ممتعة مع لعبة Hangman.', durationMin: 20, target: { kind: 'hangman', level: 'A1' } },
  { badge: 'grammatik', titleDe: 'W-Fragen & Ja/Nein-Fragen', titleArDarija: 'الأسئلة بـ W-Fragen وأسئلة نعم/لا', descDe: 'Woher kommst du? Sprichst du Deutsch? Richtige Wortstellung im Fragesatz.', descArDarija: 'كيفاش تطرح الأسئلة الصحيحة وترتيب الفعل فـ الجملة الاستفهامية.', durationMin: 25, target: { kind: 'grammar-vocab', tab: 'A1' } },
  { badge: 'wortschatz', titleDe: 'Familie, Beruf & Sprachen', titleArDarija: 'العائلة، المهنة واللغات', descDe: 'Über Familie, Heimatland und Arbeit einfach und klar sprechen.', descArDarija: 'كلمات وجمل باش تهضر على عائلتك، خدمتك واللغات لي كتعرف.', durationMin: 20, target: { kind: 'learning-center', level: 'A1' } },
  { badge: 'hoeren', titleDe: 'Uhrzeit, Wochentage & Termine hören', titleArDarija: 'الساعة، أيام الأسبوع والمواعيد (استماع)', descDe: 'Durchsagen und kurze Gespräche über Zeiten richtig heraushören.', descArDarija: 'تدرّب تسمع وتفهم الساعة، الأيام والمواعيد فـ الحوارات القصيرة.', durationMin: 25, target: { kind: 'dictation' } },
  { badge: 'grammatik', titleDe: 'Verneinung mit nicht und kein', titleArDarija: 'النفي بـ nicht و kein', descDe: 'Wann benutzt man kein, wann nicht? Klare Beispiele aus dem Alltag.', descArDarija: 'الفرق البسيط بين nicht و kein مع أمثلة يومية واضحة.', durationMin: 25, target: { kind: 'grammar-vocab', tab: 'A1' } },
  { badge: 'wortschatz', titleDe: 'Einkaufen, Essen & Preise', titleArDarija: 'التسوق، الأكل والأثمنة', descDe: 'Im Supermarkt, beim Bäcker und im Café sicher bestellen und bezahlen.', descArDarija: 'كيفاش تشري وتطلب فـ المخبزة ولا القهوة وتسول على الثمن.', durationMin: 20, target: { kind: 'learning-center', level: 'A1' } },
  { badge: 'grammatik', titleDe: 'Der Akkusativ (den / einen / keinen)', titleArDarija: 'حالة المفعول به Akkusativ', descDe: 'Ich suche einen Tisch, ich kaufe den Apfel — Akkusativ sicher beherrschen.', descArDarija: 'فهم قاعدة Akkusativ وتغيير der إلى den فـ الجمل اليومية.', durationMin: 25, target: { kind: 'grammar-vocab', tab: 'A1' } },
  { badge: 'sprechen', titleDe: 'Aussprache-Training: Umlaute & ch/sch', titleArDarija: 'تدريب النطق: Ä / Ö / Ü و ch / sch', descDe: 'Typisch deutsche Laute klar und verständlich aussprechen.', descArDarija: 'تعلّم النطق الصحيح للحروف الألمانية الخاصة باش كلامك يكون واضح.', durationMin: 20, target: { kind: 'pronunciation' } },
  { badge: 'review', titleDe: 'Halbzeit-Check & A1-Wortschatz-Spiel', titleArDarija: 'تقييم نصف الشهر ولعبة المفردات A1', descDe: 'Alles aus den ersten 14 Tagen wiederholen und Lücken schließen.', descArDarija: 'مراجعة سريعة لـ 14 يوم الأولى باش تتأكد أنك شاد الأساسيات مزيان.', durationMin: 20, target: { kind: 'hangman', level: 'A1' } },
  { badge: 'grammatik', titleDe: 'Trennbare Verben im Alltag', titleArDarija: 'الأفعال المنفصلة فـ الحياة اليومية', descDe: 'aufstehen, einkaufen, anrufen, abfahren — Satzklammer richtig bauen.', descArDarija: 'كيفاش تستعمل الأفعال المنفصلة بحال aufstehen و einkaufen فـ الجملة.', durationMin: 25, target: { kind: 'grammar-vocab', tab: 'A1' } },
  { badge: 'wortschatz', titleDe: 'Wohnung, Zimmer & Möbel', titleArDarija: 'المنزل، الغرف والأثاث', descDe: 'Die eigene Wohnung beschreiben und einfache Wohnungsanzeigen verstehen.', descArDarija: 'وصف الدار والغرف وفهم إعلانات الكراء البسيطة.', durationMin: 20, target: { kind: 'learning-center', level: 'A1' } },
  { badge: 'grammatik', titleDe: 'Modalverben: können, müssen, möchten', titleArDarija: 'الأفعال المساعدة können / müssen / möchten', descDe: 'Wünsche, Fähigkeiten und Pflichten klar ausdrücken.', descArDarija: 'كيفاش تعبّر على شنو تقدر دير، شنو خاصك دير وشنو باغي.', durationMin: 25, target: { kind: 'grammar-vocab', tab: 'A1' } },
  { badge: 'schreiben', titleDe: 'Formulare richtig ausfüllen (A1)', titleArDarija: 'ملء الاستمارات بشكل صحيح (الشق 1 من الكتابة)', descDe: 'Name, Geburtsdatum, Reiseziel, Zahlungsart — 5 sichere Punkte im A1-Schreiben.', descArDarija: 'تدرّب تعمّر الاستمارات (الاسم، التاريخ، العنوان) وتربح نقاط مضمونة.', durationMin: 25, target: { kind: 'exam-center', level: 'A1', provider: 'telc', tab: 'redemittel' } },
  { badge: 'wortschatz', titleDe: 'Gesundheit, Körper & Arztbesuch', titleArDarija: 'الصحة، الجسم وزيارة الطبيب', descDe: 'Termin vereinbaren, Beschwerden nennen und einfache Hinweise verstehen.', descArDarija: 'كيفاش تاخد موعد عند الطبيب وتشكي من الألم بجمل بسيطة.', durationMin: 20, target: { kind: 'learning-center', level: 'A1' } },
  { badge: 'hoeren', titleDe: 'Bahnhof, Flughafen & Durchsagen hören', titleArDarija: 'محطة القطار والمطار: فهم الإعلانات الصوتية', descDe: 'Gleis, Uhrzeit und Verspätung beim ersten Hören erfassen.', descArDarija: 'تدرّب تلقط رقم الرصيف والوقت فـ إعلانات المحطة والمطار.', durationMin: 25, target: { kind: 'exam-center', level: 'A1', provider: 'telc', tab: 'drill' } },
  { badge: 'grammatik', titleDe: 'Perfekt (haben / sein + Partizip II)', titleArDarija: 'الماضي البسيط Perfekt للحكي على يومك', descDe: 'Was hast du gestern gemacht? Einfache Sätze über die Vergangenheit.', descArDarija: 'كيفاش تهضر على شنو درتي البارح باستعمال Perfekt.', durationMin: 25, target: { kind: 'grammar-vocab', tab: 'A1' } },
  { badge: 'schreiben', titleDe: 'Kurze E-Mail / Nachricht schreiben (30 Wörter)', titleArDarija: 'كتابة رسالة قصيرة (30 كلمة – A1)', descDe: 'Einladung, Hotelbuchung oder Auskunft in 3–4 klaren Sätzen schreiben.', descArDarija: 'تدرّب تكتب رسالة قصيرة من 30 كلمة لجميع مواضيع امتحان A1.', durationMin: 30, target: { kind: 'exam-center', level: 'A1', provider: 'telc', tab: 'redemittel' } },
  { badge: 'sprechen', titleDe: 'Sprechen Teil 1 & 2: Sich vorstellen & Fragen stellen', titleArDarija: 'المحادثة A1 الجزء 1 و 2: التقديم والبطاقات', descDe: 'Wortkarten ziehen, einfache Fragen stellen und höflich antworten.', descArDarija: 'تدرّب على بطاقات الكلمات: تطرح سؤال بسيط وتجاوب على الشريك.', durationMin: 25, target: { kind: 'exam-center', level: 'A1', provider: 'telc', tab: 'redemittel' } },
  { badge: 'sprechen', titleDe: 'Sprechen Teil 3: Bitten formulieren & reagieren', titleArDarija: 'المحادثة A1 الجزء 3: الطلب والرد بأدب', descDe: 'Können Sie mir bitte… geben? — Bildkarten sicher meistern.', descArDarija: 'تدرّب على بطاقات الصور وكيفاش تطلب شي حاجة بأدب وتجاوب.', durationMin: 25, target: { kind: 'video-studio' } },
  { badge: 'lesen', titleDe: 'Lesen komplett: Briefe, Anzeigen & Schilder', titleArDarija: 'فهم المقروء A1 كامل: رسائل، إعلانات ولوحات', descDe: 'Alle drei A1-Leseteile in einem konzentrierten Training lösen.', descArDarija: 'حلّ تمارين القراءة الثلاثة ديال A1 باش تتعود على صيغة الامتحان.', durationMin: 30, target: { kind: 'exam-center', level: 'A1', provider: 'telc', tab: 'drill' } },
  { badge: 'modelltest', titleDe: 'Start Deutsch 1 (telc / Goethe A1) – Modelltest 1', titleArDarija: 'امتحان تجريبي كامل A1 – Modelltest 1', descDe: 'Kompletter Probelauf für Start Deutsch 1 mit sofortiger Auswertung.', descArDarija: 'أول امتحان تجريبي كامل لـ A1 باش تقيس المستوى ديالك الحقيقي.', durationMin: 60, target: { kind: 'exam-center', level: 'A1', provider: 'telc', tab: 'catalog' } },
  { badge: 'review', titleDe: 'Fehleranalyse & Diktat-Training', titleArDarija: 'مراجعة الأخطاء وتدريب الإملاء (Diktat)', descDe: 'Rechtschreibung und Hörverständnis mit kurzen A1-Diktaten schärfen.', descArDarija: 'صحّح الأخطاء الإملائية وحسّن السمع ديالك بتمارين الإملاء.', durationMin: 25, target: { kind: 'dictation' } },
  { badge: 'modelltest', titleDe: 'Generalprobe – Goethe / ÖSD / telc A1 Modelltest 2', titleArDarija: 'البروفة النهائية – امتحان تجريبي A1 رقم 2', descDe: 'Zweiter vollständiger Modelltest für maximale Prüfungssicherheit.', descArDarija: 'الامتحان التجريبي الثاني كامل باش تتأكد أنك مستعد 100%.', durationMin: 60, target: { kind: 'exam-center', level: 'A1', provider: 'goethe', tab: 'catalog' } },
  { badge: 'ready', titleDe: 'Tag 30: Prüfungstag-Checkliste & Erfolg!', titleArDarija: 'اليوم 30: جاهز للنجاح فـ امتحان A1!', descDe: 'Die wichtigsten Tipps für Ausweis, Zeitplan und entspannte Konzentration.', descArDarija: 'مبروك! كملتي خطة 30 يوم — راجع نصائح يوم الامتحان وتوكل على الله.', durationMin: 15, target: { kind: 'exam-center', level: 'A1', provider: 'telc', tab: 'strategy' } },
];

// ─────────────────────────────────────────────────────────────────────────────
// A2: 30-TAGE-LERNPLAN (GRUNDSTUFE – ALLTAG, BERUFSEINSTIEG & PRÜFUNGEN)
// ─────────────────────────────────────────────────────────────────────────────
const A2_PLAN_SPECS: Array<{
  badge: StudyPlanModuleBadge;
  titleDe: string;
  titleArDarija: string;
  descDe: string;
  descArDarija: string;
  durationMin: number;
  target: StudyPlanActionTarget;
}> = [
  { badge: 'start', titleDe: 'Start A2: Überblick & Zielsetzung', titleArDarija: 'البداية A2: نظرة شاملة وخطة النجاح', descDe: 'Aufbau der telc & Goethe A2-Prüfung, Punkte und dein persönlicher Fahrplan.', descArDarija: 'تعرف على أجزاء امتحان A2 وكيفاش غادي تمشي نهار بنهار حتى للنجاح.', durationMin: 20, target: { kind: 'exam-center', level: 'A2', provider: 'telc', tab: 'strategy' } },
  { badge: 'grammatik', titleDe: 'Perfekt sicher anwenden (haben & sein)', titleArDarija: 'إتقان الماضي Perfekt بـ haben و sein', descDe: 'Über Wochenende, Reise und Arbeitserfahrungen flüssig berichten.', descArDarija: 'حكي على الويكاند، السفر وتجربتك فـ الخدمة بالماضي الصحيح.', durationMin: 25, target: { kind: 'learning-center', level: 'A2' } },
  { badge: 'grammatik', titleDe: 'Dativ & Verben mit Dativ', titleArDarija: 'حالة Dativ والأفعال لي كتجي معاها', descDe: 'helfen, danken, gefallen, gehören — Dativ im Alltag sicher verwenden.', descArDarija: 'تعلّم قاعدة Dativ والأفعال المهمة بحال helfen و gefallen.', durationMin: 25, target: { kind: 'grammar-vocab', tab: 'A2' } },
  { badge: 'wortschatz', titleDe: 'Berufseinstieg, Arbeitsplatz & Kollegen', titleArDarija: 'العمل، المهنة والزملاء', descDe: 'Wichtiger A2-Wortschatz für Bewerbung, Schichtplan und Büroalltag.', descArDarija: 'أهم الكلمات والجمل ديال الخدمة، التوقيت والتعامل مع الزملاء.', durationMin: 20, target: { kind: 'learning-center', level: 'A2' } },
  { badge: 'lesen', titleDe: 'Lesen A2: Anzeigen & Infoschilder', titleArDarija: 'القراءة A2: الإعلانات واللافتات المعلوماتية', descDe: 'Gezielt nach Daten, Preisen und Bedingungen in Alltagstexten suchen.', descArDarija: 'تدرّب تلقى المعلومات المهمة والأثمنة فـ الإعلانات بسرعة.', durationMin: 25, target: { kind: 'exam-center', level: 'A2', provider: 'telc', tab: 'drill' } },
  { badge: 'hoeren', titleDe: 'Hören A2: Telefonansagen & Nachrichten', titleArDarija: 'الاستماع A2: رسائل الهاتف والإعلانات', descDe: 'Zahlen, Namen und Gründe in Mailbox-Nachrichten sicher notieren.', descArDarija: 'تدرّب تفهم رسائل البريد الصوتي وتلقط الأرقام والمواعيد.', durationMin: 25, target: { kind: 'dictation' } },
  { badge: 'review', titleDe: 'Wochen-Review & A2-Hangman', titleArDarija: 'مراجعة الأسبوع الأول + لعبة Hangman A2', descDe: 'Wichtige A2-Alltags- und Berufswörter spielerisch wiederholen.', descArDarija: 'ثبّت أهم كلمات الأسبوع الأول مع لعبة Hangman التفاعلية.', durationMin: 20, target: { kind: 'hangman', level: 'A2' } },
  { badge: 'grammatik', titleDe: 'Nebensätze mit weil, dass und wenn', titleArDarija: 'الجمل الفرعية بـ weil و dass و wenn', descDe: 'Verb am Ende — Gründe, Meinungen und Bedingungen richtig verknüpfen.', descArDarija: 'كيفاش تربط جملتين وترد الفعل للآخر بـ weil و dass و wenn.', durationMin: 25, target: { kind: 'grammar-vocab', tab: 'A2' } },
  { badge: 'grammatik', titleDe: 'Modalverben im Präteritum', titleArDarija: 'الأفعال المساعدة فـ الماضي Präteritum', descDe: 'konnte, musste, wollte, durfte — Pflichten in der Vergangenheit erklären.', descArDarija: 'استعمل konnte و musste و wollte باش تحكي على شنو كان خاصك دير.', durationMin: 25, target: { kind: 'grammar-vocab', tab: 'A2' } },
  { badge: 'wortschatz', titleDe: 'Wohnen, Umzug & Nachbarschaft', titleArDarija: 'السكن، الرحيل والجيران', descDe: 'Miete, Nebenkosten, Hausordnung und kleine Probleme höflich ansprechen.', descArDarija: 'كلمات الكراء، المصاريف وكيفاش تهضر مع الجيران ولا صاحب الدار.', durationMin: 20, target: { kind: 'learning-center', level: 'A2' } },
  { badge: 'grammatik', titleDe: 'Wechselpräpositionen (Wo? vs. Wohin?)', titleArDarija: 'حروف الجر المتغيرة (المكان Dativ والحركة Akkusativ)', descDe: 'in, auf, unter, neben — endlich klar unterscheiden zwischen Ort und Richtung.', descArDarija: 'الفرق السهل بين Wo (Dativ) و Wohin (Akkusativ) بأمثلة واضحة.', durationMin: 30, target: { kind: 'grammar-vocab', tab: 'A2' } },
  { badge: 'schreiben', titleDe: 'SMS & kurze Nachricht an Freunde (A2)', titleArDarija: 'كتابة رسالة قصيرة / SMS للأصدقاء', descDe: 'Sich verspäten, einen Treffpunkt vorschlagen und kurz begründen.', descArDarija: 'تدرّب تكتب رسالة سريعة لصاحبك على التأخير ولا تبديل الموعد.', durationMin: 25, target: { kind: 'exam-center', level: 'A2', provider: 'telc', tab: 'redemittel' } },
  { badge: 'sprechen', titleDe: 'Aussprache & Satzmelodie trainieren', titleArDarija: 'تدريب النطق وتنغيم الجمل الألمانية', descDe: 'Flüssiger klingen durch klare Betonung in Fragen und Aussagen.', descArDarija: 'حسّن النطق ديالك باش كلامك بالألمانية يكون طبيعي ومفهوم.', durationMin: 20, target: { kind: 'pronunciation' } },
  { badge: 'wortschatz', titleDe: 'Reisen, Verkehr & Hotelbuchung', titleArDarija: 'السفر، التنقل وحجز الفندق', descDe: 'Verbindungen suchen, Tickets buchen und nach dem Weg fragen.', descArDarija: 'جمل السفر، القطار، حجز الأوطيل والسؤال على الطريق.', durationMin: 20, target: { kind: 'learning-center', level: 'A2' } },
  { badge: 'review', titleDe: 'Halbzeit-Review & A2-Hangman', titleArDarija: 'تقييم نصف الشهر ولعبة المفردات A2', descDe: 'Alle Kernbegriffe aus Woche 1 & 2 aktiv abrufen und festigen.', descArDarija: 'مراجعة نشيطة لأهم الكلمات لي تعلمتي فـ النصف الأول.', durationMin: 20, target: { kind: 'hangman', level: 'A2' } },
  { badge: 'grammatik', titleDe: 'Reflexive Verben (sich freuen, sich treffen)', titleArDarija: 'الأفعال الانعكاسية Reflexive Verben', descDe: 'Tagesablauf, Gefühle und Verabredungen natürlich formulieren.', descArDarija: 'تعلّم تستعمل الأفعال الانعكاسية بحال sich freuen و sich interessieren.', durationMin: 25, target: { kind: 'grammar-vocab', tab: 'A2' } },
  { badge: 'grammatik', titleDe: 'Komparativ & Superlativ (Vergleiche)', titleArDarija: 'المقارنة والتفضيل (größer / am größten)', descDe: 'Angebote, Städte und Produkte präzise vergleichen (als / so… wie).', descArDarija: 'كيفاش تقارن بين جوج حوايج باستعمال als و wie بسهولة.', durationMin: 25, target: { kind: 'grammar-vocab', tab: 'A2' } },
  { badge: 'wortschatz', titleDe: 'Arzt, Apotheke & Krankmeldung', titleArDarija: 'الطبيب، الصيدلية والشهادة الطبية', descDe: 'Symptome beschreiben und den Arbeitgeber rechtzeitig informieren.', descArDarija: 'كيفاش توصف حالتك الصحية وتعلم الشركة إلى كنتي مريض.', durationMin: 20, target: { kind: 'learning-center', level: 'A2' } },
  { badge: 'schreiben', titleDe: 'Halbformelle E-Mail (Kurs / Chef / Vermieter)', titleArDarija: 'إيميل نصف رسمي (للأستاذ، الشاف أو صاحب الدار)', descDe: 'Alle 3 Leitpunkte mit passender Anrede und höflichem Schluss abdecken.', descArDarija: 'تدرّب تكتب إيميل مرتب ومحترم بجميع النقاط المطلوبة فـ A2.', durationMin: 30, target: { kind: 'exam-center', level: 'A2', provider: 'telc', tab: 'redemittel' } },
  { badge: 'lesen', titleDe: 'Lesen A2: Zeitungsartikel & E-Mails verstehen', titleArDarija: 'القراءة A2: فهم المقالات القصيرة والإيميلات', descDe: 'Kernaussagen und Details in längeren A2-Texten sicher erkennen.', descArDarija: 'تدرّب على نصوص أطول شوية وتعلّم تستخرج الإجابة الصحيحة.', durationMin: 30, target: { kind: 'exam-center', level: 'A2', provider: 'telc', tab: 'drill' } },
  { badge: 'grammatik', titleDe: 'Adjektivdeklination Grundlagen & Höflichkeit (würde)', titleArDarija: 'أساسيات الصفات والطلب المهذب بـ würde / könnte', descDe: 'Höfliche Bitten im Alltag und sichere einfache Adjektivendungen.', descArDarija: 'كيفاش تهضر بأسلوب راقي ومهذب باستعمال könnte و würde.', durationMin: 25, target: { kind: 'grammar-vocab', tab: 'A2' } },
  { badge: 'hoeren', titleDe: 'Hören A2: Radio, Interviews & Alltag', titleArDarija: 'الاستماع A2: الراديو والحوارات اليومية', descDe: 'Meinungen und konkrete Fakten aus Gesprächen sicher zuordnen.', descArDarija: 'تدرّب تفهم الحوارات اليومية وتختار الإجابة الصحيحة.', durationMin: 30, target: { kind: 'exam-center', level: 'A2', provider: 'telc', tab: 'drill' } },
  { badge: 'sprechen', titleDe: 'Sprechen A2 Teil 1: Fragen zum Alltag stellen', titleArDarija: 'المحادثة A2 الجزء 1: أسئلة الحياة اليومية', descDe: 'Stichwortkarten in flüssige Fragen und natürliche Antworten verwandeln.', descArDarija: 'تدرّب تحوّل بطاقات الكلمات لأسئلة واضحة وتجاوب بثقة.', durationMin: 25, target: { kind: 'exam-center', level: 'A2', provider: 'telc', tab: 'redemittel' } },
  { badge: 'sprechen', titleDe: 'Sprechen A2 Teil 2: Über sich & Alltag erzählen', titleArDarija: 'المحادثة A2 الجزء 2: التحدث عن موضوع يومي', descDe: 'Mit Hilfe der 4 Stichpunkte 1 Minute zusammenhängend sprechen.', descArDarija: 'هضر دقيقة كاملة ومنظمة على موضوع يومي باستعمال النقاط الأربعة.', durationMin: 25, target: { kind: 'video-studio' } },
  { badge: 'sprechen', titleDe: 'Sprechen A2 Teil 3: Gemeinsam einen Termin finden', titleArDarija: 'المحادثة A2 الجزء 3: الاتفاق على موعد مشترك', descDe: 'Kalender vergleichen, Alternativen vorschlagen und sich einigen.', descArDarija: 'قارن الجدول الزمني مع الشريك واقترح أوقات حتى تتافقو على موعد.', durationMin: 25, target: { kind: 'exam-center', level: 'A2', provider: 'telc', tab: 'redemittel' } },
  { badge: 'tempo', titleDe: 'Diktat & Schreibgenauigkeit unter Zeitdruck', titleArDarija: 'الإملاء ودقة الكتابة بالوقت', descDe: 'Häufige Schreibfehler bei Umlauten, Großschreibung und Verbformen vermeiden.', descArDarija: 'تجنب الأخطاء الإملائية البسيطة وكتب جمل نقية وصحيحة.', durationMin: 25, target: { kind: 'dictation' } },
  { badge: 'modelltest', titleDe: 'Komplett-Simulation – telc A2 Modelltest 1', titleArDarija: 'محاكاة كاملة – امتحان telc A2 تجريبي 1', descDe: 'Erster vollständiger A2-Durchlauf mit sofortiger Auswertung.', descArDarija: 'أول امتحان تجريبي كامل لـ A2 باش تشوف مستواك ونقاط القوة.', durationMin: 65, target: { kind: 'exam-center', level: 'A2', provider: 'telc', tab: 'catalog' } },
  { badge: 'review', titleDe: 'Fehleranalyse & gezielte Nachbesserung', titleArDarija: 'مراجعة الأخطاء وتقوية نقاط الضعف', descDe: 'Schwächere Aufgaben aus Modelltest 1 gezielt nacharbeiten.', descArDarija: 'ركز على الأخطاء لي طحتي فيها فـ الامتحان التجريبي الأول وصححها.', durationMin: 30, target: { kind: 'grammar-vocab', tab: 'A2' } },
  { badge: 'modelltest', titleDe: 'Generalprobe – Goethe / ÖSD A2 Modelltest 2', titleArDarija: 'البروفة النهائية – امتحان A2 تجريبي 2', descDe: 'Zweite komplette Prüfungssimulation für 100 % Sicherheit.', descArDarija: 'الامتحان التجريبي الثاني كامل باش تمشي للامتحان مرتاح وواثق.', durationMin: 65, target: { kind: 'exam-center', level: 'A2', provider: 'goethe', tab: 'catalog' } },
  { badge: 'ready', titleDe: 'Tag 30: Letzter Check & bereit für A2!', titleArDarija: 'اليوم 30: آخر مراجعة وأنت جاهز لـ A2!', descDe: 'Prüfungstag-Tipps, Antwortbogen-Check und voller Fokus für deinen Erfolg.', descArDarija: 'أحسنت! كملتي خطة 30 يوم — راجع النصائح الأخيرة وبالتوفيق إن شاء الله.', durationMin: 15, target: { kind: 'exam-center', level: 'A2', provider: 'telc', tab: 'strategy' } },
];

export const LEVEL_STUDY_PLANS: Record<EntryHubLevel, LevelStudyPlan> = {
  A1: {
    level: 'A1',
    totalDays: 30,
    bannerTitleDe: '30-Tage-Lernplan: Jeden Tag genau wissen, was du lernst (كل نهار عارف شنو تقرا)',
    bannerTitleAr: 'خطة 30 يوماً لمستوى A1: كل نهار عارف شنو تقرا خطوة بخطوة',
    bannerSubtitleDe: 'Schritt-für-Schritt-Plan für A1: Grundlagen, Grammatik, Wortschatz & Start Deutsch 1.',
    bannerSubtitleAr: 'برنامج يومي منظم من الصفر حتى النجاح في امتحان Start Deutsch 1 (telc / Goethe / ÖSD).',
    days: A1_PLAN_SPECS.map((spec, idx) => ({ ...spec, dayNumber: idx + 1 })),
  },
  A2: {
    level: 'A2',
    totalDays: 30,
    bannerTitleDe: '30-Tage-Lernplan: Jeden Tag genau wissen, was du lernst (كل نهار عارف شنو تقرا)',
    bannerTitleAr: 'خطة 30 يوماً لمستوى A2: كل نهار عارف شنو تقرا خطوة بخطوة',
    bannerSubtitleDe: '30 kompakte Tagesetappen für Alltag, Berufseinstieg und sichere A2-Prüfungen.',
    bannerSubtitleAr: '30 مرحلة يومية واضحة للحياة اليومية، بداية العمل والنجاح في امتحان A2.',
    days: A2_PLAN_SPECS.map((spec, idx) => ({ ...spec, dayNumber: idx + 1 })),
  },
  B1: {
    level: 'B1',
    totalDays: 15,
    bannerTitleDe: '15-Tage telc-Prüfungssprint: Schritt für Schritt sicher zur Prüfung',
    bannerTitleAr: 'خطة 15 يوماً المكثفة لامتحان telc B1: خطوة بخطوة نحو النجاح',
    bannerSubtitleDe: 'Gezielter 15-Tage-Sprint durch Lesen, Sprachbausteine, Hören, Brief, Sprechen & 2 Modelltests.',
    bannerSubtitleAr: 'برنامج مكثف لـ 15 يوماً يشمل القراءة، القواعد، الاستماع، الرسائل، المحادثة وامتحانين تجريبيين.',
    days: B1_SPRINT_DAYS,
  },
  B2: {
    level: 'B2',
    totalDays: 15,
    bannerTitleDe: '15-Tage telc-Prüfungssprint: Schritt für Schritt sicher zur Prüfung',
    bannerTitleAr: 'خطة 15 يوماً المكثفة لامتحان telc B2: خطوة بخطوة نحو النجاح',
    bannerSubtitleDe: 'Intensiver 15-Tage-Sprint durch alle telc-B2-Teile inkl. Beschwerde, Hangman & 2 Modelltests.',
    bannerSubtitleAr: 'برنامج مكثف لـ 15 يوماً لجميع أجزاء telc B2 مع الشكاية، لعبة المفردات وامتحانين تجريبيين.',
    days: B2_SPRINT_DAYS,
  },
};

export function getStudyPlanForLevel(level: EntryHubLevel): LevelStudyPlan {
  return LEVEL_STUDY_PLANS[level];
}

/**
 * Tag 1 und Tag 2 sind für Gäste kostenlos testbar; ab Tag 3 greift die normale GoGermany-Freischaltung.
 */
export function isStudyPlanDayFreeForGuest(dayNumber: number): boolean {
  return dayNumber >= 1 && dayNumber <= 2;
}

export function canOpenStudyPlanDay(
  dayNumber: number,
  isAuthenticated: boolean,
  levelUnlocked: boolean
): boolean {
  if (isStudyPlanDayFreeForGuest(dayNumber)) return true;
  return isAuthenticated && levelUnlocked;
}

export interface StudyPlanProgressSummary {
  completedCount: number;
  totalDays: number;
  percent: number;
  nextDayNumber: number | null;
  completedSet: Set<number>;
}

export function computeStudyPlanProgress(
  level: EntryHubLevel,
  progressMap: StudyPlanProgressMap
): StudyPlanProgressSummary {
  const plan = LEVEL_STUDY_PLANS[level];
  const raw = progressMap[level] ?? [];
  const validDays = Array.from(
    new Set(raw.filter((d) => Number.isInteger(d) && d >= 1 && d <= plan.totalDays))
  ).sort((a, b) => a - b);

  const completedSet = new Set(validDays);
  const completedCount = validDays.length;
  const percent = Math.round((completedCount / plan.totalDays) * 100);

  let nextDayNumber: number | null = null;
  for (let d = 1; d <= plan.totalDays; d += 1) {
    if (!completedSet.has(d)) {
      nextDayNumber = d;
      break;
    }
  }

  return {
    completedCount,
    totalDays: plan.totalDays,
    percent,
    nextDayNumber,
    completedSet,
  };
}

export function markStudyPlanDayCompleted(
  progressMap: StudyPlanProgressMap,
  level: EntryHubLevel,
  dayNumber: number
): StudyPlanProgressMap {
  const plan = LEVEL_STUDY_PLANS[level];
  if (dayNumber < 1 || dayNumber > plan.totalDays) return progressMap;
  const current = progressMap[level] ?? [];
  if (current.includes(dayNumber)) return progressMap;
  const nextDays = [...current, dayNumber].sort((a, b) => a - b);
  return {
    ...progressMap,
    [level]: nextDays,
  };
}

export function toggleStudyPlanDay(
  progressMap: StudyPlanProgressMap,
  level: EntryHubLevel,
  dayNumber: number
): StudyPlanProgressMap {
  const plan = LEVEL_STUDY_PLANS[level];
  if (dayNumber < 1 || dayNumber > plan.totalDays) return progressMap;
  const current = progressMap[level] ?? [];
  const exists = current.includes(dayNumber);
  const nextDays = exists
    ? current.filter((d) => d !== dayNumber)
    : [...current, dayNumber].sort((a, b) => a - b);
  return {
    ...progressMap,
    [level]: nextDays,
  };
}

export function getStudyPlanStorageKey(userId?: string | null): string {
  const scope = userId && userId.trim().length > 0 ? userId.trim() : 'guest';
  return `gogermany-study-plan-v1:${scope}`;
}

export function loadStudyPlanProgress(userId?: string | null): StudyPlanProgressMap {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(getStudyPlanStorageKey(userId));
    if (!raw) return {};
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== 'object') return {};
    const result: StudyPlanProgressMap = {};
    for (const lvl of ['A1', 'A2', 'B1', 'B2'] as const) {
      const val = (parsed as Record<string, unknown>)[lvl];
      if (Array.isArray(val)) {
        result[lvl] = val.filter(
          (n): n is number =>
            typeof n === 'number' &&
            Number.isInteger(n) &&
            n >= 1 &&
            n <= LEVEL_STUDY_PLANS[lvl].totalDays
        );
      }
    }
    return result;
  } catch {
    return {};
  }
}

export function saveStudyPlanProgress(
  userId: string | null | undefined,
  progressMap: StudyPlanProgressMap
): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(
      getStudyPlanStorageKey(userId),
      JSON.stringify(progressMap)
    );
  } catch {
    // Ignore storage quota / privacy mode errors
  }
}
