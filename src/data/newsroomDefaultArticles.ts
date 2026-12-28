import type { NewsroomArticle } from '../types/newsroom';
import { NEWSROOM_DEFAULT_IMAGE_PATHS } from '../utils/newsroomLogic';

/**
 * Curated default editorial items for GoGermany Newsroom – Aktuelles aus Deutschland.
 * Displayed immediately for visitors without login and seamlessly merged with any
 * live articles authored by Prof. Khalid in Firestore (/newsroom_articles).
 */
export const DEFAULT_NEWSROOM_ARTICLES: NewsroomArticle[] = [
  {
    id: 'default-telc-pruefungen-termine-formate-2026',
    titleDe: 'telc Prüfungen A1–C2 & Pflege: Offizielle Modelltests, Anmeldefristen und Prüfungsformate im Überblick',
    summaryDe:
      'Für telc Deutsch B1, B2 sowie telc Deutsch B1·B2 Pflege gelten an den lizenzierten Prüfungszentren verbindliche Anmeldefristen – meist 4 bis 6 Wochen vor dem Prüfungstermin. Wer sich rechtzeitig über die offiziellen Modelltests auf telc.net vorbereitet, kennt die genauen Zeitfenster für Leseverstehen, Sprachbausteine, Hören, Schreiben und den mündlichen Teil.',
    contextAr:
      'لامتحانات telc (من A1 إلى C2 وخصوصاً B1 وB2 وB2 للتمريض) آجال تسجيل محددة عادةً قبل 4 إلى 6 أسابيع من يوم الامتحان لدى المراكز المعتمدة. التدرّب المبكر على النماذج الرسمية في موقع telc.net يضمن معرفة دقيقة ببنية الاختبار الكتابي والشفهي.',
    category: 'telc-pruefungen',
    level: 'B2',
    publishedDate: '2026-12-26',
    vocabulary: [
      { de: 'die Anmeldefrist', ar: 'أجل / آخر موعد للتسجيل' },
      { de: 'der Modelltest', ar: 'نموذج الامتحان الرسمي' },
      { de: 'die Sprachbausteine (Pl.)', ar: 'قسم القواعد وبناء الجمل (في telc)' },
      { de: 'das Prüfungszentrum', ar: 'مركز الامتحان المعتمد' },
      { de: 'die Prüfungsgebühr', ar: 'رسوم الامتحان' },
    ],
    sourceBrand: 'telc',
    sourceName: 'telc.net',
    sourceUrl: 'https://www.telc.net/sprachpruefungen/deutsch/',
    imageUrl: NEWSROOM_DEFAULT_IMAGE_PATHS.telcExam,
    published: true,
    isDefaultSeed: true,
  },
  {
    id: 'default-goethe-zertifikat-module-uebung-2026',
    titleDe: 'Goethe-Zertifikat A1–C2: Modulare Prüfungsteile, Gebühren-Hinweise und kostenlose Übungssätze',
    summaryDe:
      'Ab Niveau B1 lassen sich die vier Module Lesen, Hören, Schreiben und Sprechen beim Goethe-Zertifikat einzeln oder kombiniert ablegen. Falls ein Modul nicht beim ersten Versuch bestanden wird, muss nur dieser Teil wiederholt werden. Aktuelle Termine, örtliche Gebühren und offizielle Übungssätze stehen direkt auf goethe.de bereit.',
    contextAr:
      'ابتداءً من مستوى B1 يمكن اجتياز وحدات شهادة غوته الأربع (القراءة، الاستماع، الكتابة، المحادثة) مجتمعة أو بشكل منفصل، وعند عدم النجاح في وحدة واحدة يُعاد فقط الجزء المعني. المواعيد والرسوم المحلية والنماذج المجانية منشورة رسمياً على goethe.de.',
    category: 'goethe-zertifikat',
    level: 'B1',
    publishedDate: '2026-12-25',
    vocabulary: [
      { de: 'das Modul / modular', ar: 'الوحدة الامتحانية / بنظام الوحدات' },
      { de: 'ablegen (eine Prüfung)', ar: 'يجتاز (امتحاناً)' },
      { de: 'wiederholen', ar: 'يُعيد (جزءاً من الامتحان)' },
      { de: 'der Übungssatz', ar: 'سلسلة تمارين / نموذج تدريبي رسمي' },
      { de: 'das Zeugnis / das Zertifikat', ar: 'الشهادة الرسمية' },
    ],
    sourceBrand: 'goethe-institut',
    sourceName: 'goethe.de',
    sourceUrl: 'https://www.goethe.de/de/spr/prf.html',
    imageUrl: NEWSROOM_DEFAULT_IMAGE_PATHS.goetheExam,
    published: true,
    isDefaultSeed: true,
  },
  {
    id: 'default-oesd-zertifikat-anerkennung-modellsaetze-2026',
    titleDe: 'ÖSD Zertifikat A1–C2: Anerkennung für Visum & Studium, Prüfungszentren und mündliche Vorbereitung',
    summaryDe:
      'Die Prüfungen des Österreichischen Sprachdiploms Deutsch (ÖSD) sind in Deutschland, Österreich und der Schweiz für Visumsanträge, Ausbildung und Hochschulzugang (z. B. C1/C2) anerkannt. Auf osd.at finden Kandidatinnen und Kandidaten das weltweite Prüfungszentren-Verzeichnis sowie offizielle Modellsätze mit Hördateien.',
    contextAr:
      'شهادات ÖSD النمساوية معترف بها في ألمانيا والنمسا وسويسرا لطلبات التأشيرة، التكوين المهني والدراسة الجامعية (مثل C1 وC2). يوفّر الموقع الرسمي osd.at لائحة المراكز المعتمدة دولياً مع نماذج رسمية وملفات صوتية للتحضير.',
    category: 'oesd',
    level: 'C1',
    publishedDate: '2026-12-24',
    vocabulary: [
      { de: 'das Sprachdiplom', ar: 'دبلوم / شهادة اللغة' },
      { de: 'der Hochschulzugang', ar: 'الولوج إلى الجامعة' },
      { de: 'die Anerkennung', ar: 'الاعتراف الرسمي بالشهادة' },
      { de: 'der Modellsatz', ar: 'نموذج اختبار رسمي' },
      { de: 'die mündliche Prüfung', ar: 'الامتحان الشفهي' },
    ],
    sourceBrand: 'oesd',
    sourceName: 'osd.at',
    sourceUrl: 'https://www.osd.at/pruefungen/',
    imageUrl: NEWSROOM_DEFAULT_IMAGE_PATHS.oesdExam,
    published: true,
    isDefaultSeed: true,
  },
  {
    id: 'default-chancenkarte-fachkraefte-2026',
    titleDe: 'Chancenkarte & Fachkräfteeinwanderung: Mehr digitale Verfahren für Bewerber aus dem Ausland',
    summaryDe:
      'Deutschland baut die digitalen Antragswege für Arbeits- und Ausbildungsvisa weiter aus. Bewerberinnen und Bewerber mit anerkanntem Abschluss oder guten Deutschkenntnissen können Unterlagen zunehmend über das Auslandsportal einreichen, wodurch sich Wartezeiten bei vielen Botschaften schrittweise verkürzen.',
    contextAr:
      'ألمانيا توسّع التقديم الرقمي لتأشيرات العمل والتكوين المهني وبطاقة الفرص (Chancenkarte)، ما يساعد المترشحين من المغرب والعالم العربي على تسريع معالجة الملفات عند توفر شهادة معترف بها ومستوى جيد في اللغة الألمانية.',
    category: 'ausbildung-arbeit-visum',
    level: 'B1',
    publishedDate: '2026-12-22',
    vocabulary: [
      { de: 'die Fachkraft (Fachkräfte)', ar: 'الكفاءة المهنية / اليد العاملة المؤهلة' },
      { de: 'das Antragsverfahren', ar: 'مسطرة تقديم الطلب' },
      { de: 'die Anerkennung', ar: 'المعادلة / الاعتراف بالشهادة' },
      { de: 'einreichen', ar: 'يُقدّم (ملفاً أو وثيقة)' },
      { de: 'die Wartezeit', ar: 'مدة الانتظار' },
    ],
    sourceBrand: 'make-it-in-germany',
    sourceName: 'make-it-in-germany.com',
    sourceUrl: 'https://www.make-it-in-germany.com/de/visum-aufenthalt',
    imageUrl: NEWSROOM_DEFAULT_IMAGE_PATHS.officeVisa,
    published: true,
    isDefaultSeed: true,
  },
  {
    id: 'default-ausbildung-pflege-handwerk-2026',
    titleDe: 'Ausbildung in Pflege, IT und Handwerk: Betriebe suchen gezielt internationale Auszubildende',
    summaryDe:
      'Viele deutsche Ausbildungsbetriebe melden weiterhin freie Plätze in der Pflege, im Handwerk, in der Gastronomie und in technischen Berufen. Für Bewerber aus Nicht-EU-Ländern bleiben ein B1- oder B2-Zertifikat sowie ein klar strukturierter Lebenslauf die wichtigsten Schlüssel zur Zusage.',
    contextAr:
      'الشركات الألمانية تبحث بقوة عن متدربين دوليين في التمريض، الحرف التقنية، الفندقة والمعلوميات. شهادة B1 أو B2 وسيرة ذاتية واضحة هما المفتاح الأساسي للحصول على عقد تكوين مهني (Ausbildung).',
    category: 'ausbildung-arbeit-visum',
    level: 'B2',
    publishedDate: '2026-12-18',
    vocabulary: [
      { de: 'der Ausbildungsbetrieb', ar: 'المؤسسة أو الشركة المُكوِّنة' },
      { de: 'der Auszubildende (Azubi)', ar: 'المتدرب في التكوين المهني' },
      { de: 'die Zusage', ar: 'القبول / الموافقة' },
      { de: 'der Lebenslauf', ar: 'السيرة الذاتية' },
    ],
    sourceBrand: 'make-it-in-germany',
    sourceName: 'make-it-in-germany.com',
    sourceUrl: 'https://www.make-it-in-germany.com/de/studium-ausbildung/ausbildung-in-deutschland',
    imageUrl: NEWSROOM_DEFAULT_IMAGE_PATHS.ausbildungCraft,
    published: true,
    isDefaultSeed: true,
  },
  {
    id: 'default-deutschlandticket-alltag-2026',
    titleDe: 'Mobilität im Alltag: Wie Pendler und Azubis das Deutschlandticket nutzen',
    summaryDe:
      'Das Deutschlandticket bleibt für Berufstätige, Studierende und Auszubildende das beliebteste Abo für Busse, Straßenbahnen und Regionalzüge im gesamten Bundesgebiet. Viele Arbeitgeber und Berufsschulen bieten zudem ein vergünstigtes Jobticket an, das die monatlichen Fahrtkosten deutlich senkt.',
    contextAr:
      'تذكرة Deutschlandticket تبقى الخيار الأهم للتنقل اليومي بالحافلات والقطارات الجهوية في كل أنحاء ألمانيا، كما تمنح عدة شركات ومدارس مهنية تخفيضاً إضافياً عبر Jobticket لتخفيف مصاريف التنقل.',
    category: 'alltag-gesellschaft',
    level: 'A2',
    publishedDate: '2026-12-15',
    vocabulary: [
      { de: 'der Pendler / die Pendlerin', ar: 'المتنقل يومياً إلى العمل أو الدراسة' },
      { de: 'der Regionalzug', ar: 'القطار الجهوي' },
      { de: 'vergünstigt', ar: 'مُخفَّض السعر' },
      { de: 'die Fahrtkosten (Pl.)', ar: 'مصاريف التنقل' },
    ],
    sourceBrand: 'tagesschau',
    sourceName: 'tagesschau.de',
    sourceUrl: 'https://www.tagesschau.de/inland',
    imageUrl: NEWSROOM_DEFAULT_IMAGE_PATHS.trainCommute,
    published: true,
    isDefaultSeed: true,
  },
  {
    id: 'default-digitalisierung-buergeraemter-2026',
    titleDe: 'Behörden werden digitaler: Wohnsitz anmelden und Termine online verwalten',
    summaryDe:
      'In immer mehr deutschen Städten können Einwohner ihren Wohnsitz online ummelden oder Unterlagen digital an das Bürgeramt übermitteln. Wer neu nach Deutschland zieht, sollte dennoch frühzeitig einen Termin prüfen und die Wohnungsgeberbestätigung bereithalten.',
    contextAr:
      'المدن الألمانية تعتمد بشكل متزايد على الخدمات الرقمية لتسجيل عنوان السكن (Anmeldung) وحجز المواعيد في مكتب المواطنين، لكن يُنصح دائماً بتجهيز شهادة السكن من المالك مبكراً.',
    category: 'alltag-gesellschaft',
    level: 'B1',
    publishedDate: '2026-12-10',
    vocabulary: [
      { de: 'das Bürgeramt', ar: 'مكتب المواطنين / البلدية' },
      { de: 'der Wohnsitz', ar: 'مكان الإقامة / السكن' },
      { de: 'die Wohnungsgeberbestätigung', ar: 'شهادة السكن من المالك' },
      { de: 'übermitteln', ar: 'يُرسل / ينقل (بيانات أو وثائق)' },
    ],
    sourceBrand: 'zdfheute',
    sourceName: 'zdf.de/nachrichten',
    sourceUrl: 'https://www.zdf.de/nachrichten/digitales',
    imageUrl: NEWSROOM_DEFAULT_IMAGE_PATHS.cityhallDigital,
    published: true,
    isDefaultSeed: true,
  },
  {
    id: 'default-dw-langsam-gesprochene-nachrichten-2026',
    titleDe: 'Nachrichten einfach erklärt: Warum tägliches Hören das Hörverstehen für telc & Goethe stärkt',
    summaryDe:
      'Kurze Nachrichten in klarer Sprache helfen Lernenden ab Niveau A2, neue Wörter im echten Zusammenhang zu verstehen. Wer täglich zehn Minuten liest und laut mitliest, trainiert gleichzeitig Aussprache, Satzmelodie und typische Prüfungsthemen für B1 und B2.',
    contextAr:
      'متابعة الأخبار المبسطة لمدة 10 دقائق يومياً تقوّي مهارة الاستماع والنطق وتُعرّف المتعلم على المصطلحات الحقيقية التي تتكرر في امتحانات telc وGoethe وÖSD.',
    category: 'deutsch-lernen',
    level: 'A2',
    publishedDate: '2026-12-20',
    vocabulary: [
      { de: 'das Hörverstehen', ar: 'فهم المسموع' },
      { de: 'der Zusammenhang', ar: 'السياق' },
      { de: 'die Aussprache', ar: 'النطق' },
      { de: 'die Satzmelodie', ar: 'نغمة الجملة / التنغيم' },
    ],
    sourceBrand: 'dw',
    sourceName: 'dw.com',
    sourceUrl: 'https://learngerman.dw.com/de/langsam-gesprochene-nachrichten/s-60040332',
    imageUrl: NEWSROOM_DEFAULT_IMAGE_PATHS.audioLearning,
    published: true,
    isDefaultSeed: true,
  },
  {
    id: 'default-nominalstil-nachrichten-b2-2026',
    titleDe: 'Deutsch für B2-Nachrichten: Nominalstil und Passiv sicher entschlüsseln',
    summaryDe:
      'In deutschen Nachrichten und Prüfungsartikeln stehen oft lange Nomen statt kurzer Verben – zum Beispiel „die Einführung neuer Regeln“ statt „man führt neue Regeln ein“. Wenn man Nomen wieder in Verben umwandelt, versteht man selbst anspruchsvolle B2-Texte deutlich schneller.',
    contextAr:
      'في الأخبار الألمانية وامتحانات B2 يُستعمل الأسلوب الاسمي (Nominalstil) والمبني للمجهول بكثرة؛ تحويل الاسم إلى فعل في ذهنك يسهّل فهم النصوص المعقدة بسرعة.',
    category: 'deutsch-lernen',
    level: 'B2',
    publishedDate: '2026-12-12',
    vocabulary: [
      { de: 'der Nominalstil', ar: 'الأسلوب الاسمي' },
      { de: 'entschlüsseln', ar: 'يفك الشيفرة / يفهم بدقة' },
      { de: 'umwandeln', ar: 'يُحوّل' },
      { de: 'anspruchsvoll', ar: 'متقدم / يتطلب مستوى عالياً' },
    ],
    sourceBrand: 'dw',
    sourceName: 'dw.com',
    sourceUrl: 'https://learngerman.dw.com/de/top-thema/s-55861562',
    imageUrl: NEWSROOM_DEFAULT_IMAGE_PATHS.universityStudy,
    published: true,
    isDefaultSeed: true,
  },
];
