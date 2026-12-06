import type {
  LiveExamHoerenLine,
  LiveExamQuestion,
  LiveExamSprechenPart,
  LiveExamTextCard,
  LiveHoerenPart,
  LiveLesenPart,
  LiveSprachbausteinePart,
} from '../types/liveAiGenerator';

export interface TelcLesenSet {
  theme: string;
  partTitleDe: string;
  instructionsDe: string;
  instructionsAr: string;
  referenceList?: { key: string; text: string }[];
  texts: LiveExamTextCard[];
  questions: LiveExamQuestion[];
}

export interface TelcSprachbausteineSet {
  theme: string;
  textTitle: string;
  clozeText: string;
  wordBank?: { key: string; word: string }[];
  questions: LiveExamQuestion[];
}

export interface TelcHoerenSet {
  theme: string;
  audioContextDe: string;
  transcript: LiveExamHoerenLine[];
  questions: LiveExamQuestion[];
}

export interface TelcSchreibenSet {
  theme: string;
  taskType: string;
  title: string;
  situationDe: string;
  situationAr: string;
  instructionsDe: string;
  register: 'formell' | 'halbformell' | 'informell';
  minWords: number;
  contentPoints: string[];
  redemittel: { category: string; phrases: string[] }[];
  modelSolution: string;
  modelSolutionNotesDe: string;
}

export interface TelcSprechenSet {
  theme: string;
  title: string;
  topicSummaryDe: string;
  parts: LiveExamSprechenPart[];
}

function rfQuestion(
  num: number,
  prompt: string,
  correct: 'richtig' | 'falsch',
  explanationDe: string,
  explanationAr: string,
  targetTextLabel?: string
): LiveExamQuestion {
  return {
    id: `q-${num}`,
    number: num,
    prompt,
    targetTextLabel,
    options: [
      { key: 'richtig', label: 'Richtig (+)' },
      { key: 'falsch', label: 'Falsch (-)' },
    ],
    correctKey: correct,
    explanationDe,
    explanationAr,
  };
}

function mcQuestion(
  num: number,
  prompt: string,
  opts: [string, string, string],
  correctIdx: 0 | 1 | 2,
  explanationDe: string,
  explanationAr: string,
  targetTextLabel?: string
): LiveExamQuestion {
  const keys = ['a', 'b', 'c'] as const;
  return {
    id: `q-${num}`,
    number: num,
    prompt,
    targetTextLabel,
    options: [
      { key: 'a', label: opts[0] },
      { key: 'b', label: opts[1] },
      { key: 'c', label: opts[2] },
    ],
    correctKey: keys[correctIdx],
    explanationDe,
    explanationAr,
  };
}

/* ============================================================================
 * START DEUTSCH 1 & 2 (A1 & A2) — 4 COMPLETE THEMATIC SETS PER SKILL/PART
 * ============================================================================ */

export const BASIC_LESEN_SETS: Record<LiveLesenPart, readonly TelcLesenSet[]> = {
  teil1: [
    {
      theme: 'Alltag & Einkaufen',
      partTitleDe: 'Start Deutsch · Lesen Teil 1 (Kurze Notizen & E-Mails)',
      instructionsDe: 'Lies die zwei kurzen Nachrichten und entscheide: Richtig (+) oder Falsch (-).',
      instructionsAr: 'اقرأ الرسالتين القصيرتين وحدد ما إذا كانت كل جملة صحيحة (+) أم خاطئة (-).',
      texts: [
        {
          id: 't1',
          label: 'Notiz 1',
          title: 'Einkaufszettel von Samira',
          body: 'Hallo Karim, ich komme heute erst um 19 Uhr nach Hause. Kannst du bitte Brot, Milch und sechs Eier im Supermarkt kaufen? Das Geld liegt auf dem Küchentisch. Danke!',
        },
        {
          id: 't2',
          label: 'E-Mail 2',
          title: 'Treffen im Café am Samstag',
          body: 'Liebe Lina, am Samstag um 15 Uhr treffe ich mich mit Jonas im Café Stern am Bahnhof. Kommst du auch mit? Wir trinken Kaffee und lernen zusammen für den A2-Test. Liebe Grüße, Omar',
        },
      ],
      questions: [
        rfQuestion(1, 'Samira kommt heute um 17 Uhr nach Hause.', 'falsch', 'Samira kommt erst um 19 Uhr nach Hause.', 'سميرة تصل الساعة 19 وليس 17.', 'Notiz 1'),
        rfQuestion(2, 'Karim soll Brot, Milch und Eier kaufen.', 'richtig', 'Genau diese drei Lebensmittel stehen in der Notiz.', 'المطلوب فعلاً خبز وحليب وست بيضات.', 'Notiz 1'),
        rfQuestion(3, 'Das Geld für den Einkauf liegt im Wohnzimmer.', 'falsch', 'Das Geld liegt auf dem Küchentisch.', 'النقود موجودة على طاولة المطبخ.', 'Notiz 1'),
        rfQuestion(4, 'Omar und Jonas treffen sich am Samstag im Café Stern.', 'richtig', 'Sie treffen sich am Samstag um 15 Uhr im Café Stern am Bahnhof.', 'يلتقيان يوم السبت في مقهى Stern.', 'E-Mail 2'),
        rfQuestion(5, 'Omar und Jonas wollen zusammen ins Kino gehen.', 'falsch', 'Sie wollen Kaffee trinken und für den Test lernen.', 'يريدان شرب القهوة والمذاكرة للامتحان.', 'E-Mail 2'),
      ],
    },
    {
      theme: 'Gesundheit & Arzt',
      partTitleDe: 'Start Deutsch · Lesen Teil 1 (Kurze Notizen & E-Mails)',
      instructionsDe: 'Lies die kurzen Nachrichten rund um Gesundheit und Termine und entscheide: Richtig oder Falsch.',
      instructionsAr: 'اقرأ الرسائل القصيرة حول الصحة والمواعيد ثم اختر صحيح أو خطأ.',
      texts: [
        {
          id: 't1',
          label: 'Nachricht 1',
          title: 'Termin beim Hausarzt',
          body: 'Guten Tag Herr Alami, Ihr Termin bei Dr. Becker ist am Dienstag um 10:30 Uhr. Bitte bringen Sie Ihre Gesundheitskarte und Ihren Impfpass mit. Praxis am Markt.',
        },
        {
          id: 't2',
          label: 'Nachricht 2',
          title: 'Entschuldigung für den Sportkurs',
          body: 'Hallo Frau Weber, ich habe leider Fieber und Halsschmerzen. Deshalb kann ich heute Abend nicht zum Schwimmkurs kommen. Nächste Woche bin ich wieder dabei. Viele Grüße, Yasmine',
        },
      ],
      questions: [
        rfQuestion(1, 'Herr Alami hat am Dienstagmorgen einen Arzttermin.', 'richtig', 'Der Termin ist am Dienstag um 10:30 Uhr.', 'الموعد يوم الثلاثاء صباحاً الساعة 10:30.', 'Nachricht 1'),
        rfQuestion(2, 'Herr Alami muss nur seinen Reisepass mitbringen.', 'falsch', 'Er soll Gesundheitskarte und Impfpass mitbringen.', 'عليه إحضار بطاقة التأمين الصحي ودفتر التطعيم.', 'Nachricht 1'),
        rfQuestion(3, 'Yasmine ist krank und bleibt heute zu Hause.', 'richtig', 'Sie hat Fieber und Halsschmerzen und kommt nicht zum Kurs.', 'ياسمين مريضة ولن تحضر اليوم.', 'Nachricht 2'),
        rfQuestion(4, 'Der Schwimmkurs findet am Morgen statt.', 'falsch', 'Yasmine schreibt „heute Abend“.', 'الدورة تُقام في المساء وليس الصباح.', 'Nachricht 2'),
        rfQuestion(5, 'Yasmine möchte den Kurs komplett abbrechen.', 'falsch', 'Sie schreibt, nächste Woche ist sie wieder dabei.', 'ستعود في الأسبوع القادم.', 'Nachricht 2'),
      ],
    },
    {
      theme: 'Wohnen & Freizeit',
      partTitleDe: 'Start Deutsch · Lesen Teil 1 (Kurze Notizen & E-Mails)',
      instructionsDe: 'Lies die zwei kurzen Texte und löse alle 5 Aussagen.',
      instructionsAr: 'اقرأ النصين القصيرين وحدد صحة أو خطأ كل جملة.',
      texts: [
        {
          id: 't1',
          label: 'Zettel im Hausflur',
          title: 'Neue Nachbarn im 3. Stock',
          body: 'Liebe Nachbarn, wir sind gestern in die Wohnung im 3. Stock eingezogen. Am Sonntag um 16 Uhr gibt es bei uns Kaffee und Kuchen. Kommt gern vorbei! Familie Haddad',
        },
        {
          id: 't2',
          label: 'SMS von Mehdi',
          title: 'Ausflug am See',
          body: 'Hi Lukas, am Sonntag soll das Wetter super werden (24 Grad!). Wollen wir mit dem Fahrrad zum See fahren? Ich bringe Getränke und Sandwiches mit. Treffpunkt 10 Uhr vor meinem Haus.',
        },
      ],
      questions: [
        rfQuestion(1, 'Familie Haddad wohnt neu im dritten Stock.', 'richtig', 'Sie sind gestern in den 3. Stock eingezogen.', 'سكنت عائلة حداد حديثاً في الطابق الثالث.', 'Zettel im Hausflur'),
        rfQuestion(2, 'Die Nachbarn sind am Samstagabend eingeladen.', 'falsch', 'Die Einladung ist am Sonntag um 16 Uhr.', 'الدعوة يوم الأحد الساعة 16.', 'Zettel im Hausflur'),
        rfQuestion(3, 'Mehdi schlägt eine Fahrradtour zum See vor.', 'richtig', 'Er fragt: „Wollen wir mit dem Fahrrad zum See fahren?“', 'يقترح مهدي الذهاب بالدراجة إلى البحيرة.', 'SMS von Mehdi'),
        rfQuestion(4, 'Lukas soll die Getränke mitbringen.', 'falsch', 'Mehdi bringt Getränke und Sandwiches mit.', 'مهدي هو من سيحضر المشروبات والسندويشات.', 'SMS von Mehdi'),
        rfQuestion(5, 'Sie treffen sich um 10 Uhr vor Mehdis Haus.', 'richtig', 'Treffpunkt ist 10 Uhr vor seinem Haus.', 'نقطة اللقاء الساعة 10 أمام منزل مهدي.', 'SMS von Mehdi'),
      ],
    },
    {
      theme: 'Reisen & Arbeit',
      partTitleDe: 'Start Deutsch · Lesen Teil 1 (Kurze Notizen & E-Mails)',
      instructionsDe: 'Lies die Nachrichten zu Reise und Beruf und entscheide: Richtig (+) oder Falsch (-).',
      instructionsAr: 'اقرأ الرسائل حول السفر والعمل وحدد صحيح أو خطأ.',
      texts: [
        {
          id: 't1',
          label: 'E-Mail 1',
          title: 'Hotelbuchung in München',
          body: 'Sehr geehrter Herr Benali, wir bestätigen Ihr Einzelzimmer vom 12. bis 15. Mai. Das Frühstück ist im Preis enthalten. Check-in ist ab 14 Uhr möglich. Hotel Lindner.',
        },
        {
          id: 't2',
          label: 'Notiz im Büro',
          title: 'Pause & Schlüssel',
          body: 'Hallo Nadia, ich bin von 12 bis 13 Uhr in der Kantine. Wenn ein Paket für mich kommt, leg es bitte auf meinen Schreibtisch. Der Schlüssel für das Lager liegt im Regal links. Danke, Paul',
        },
      ],
      questions: [
        rfQuestion(1, 'Herr Benali hat ein Doppelzimmer gebucht.', 'falsch', 'Das Hotel bestätigt ein Einzelzimmer.', 'حجز السيد بنعلي غرفة فردية وليست مزدوجة.', 'E-Mail 1'),
        rfQuestion(2, 'Das Frühstück kostet extra.', 'falsch', 'Das Frühstück ist im Preis enthalten.', 'الإفطار مشمول في السعر.', 'E-Mail 1'),
        rfQuestion(3, 'Man kann ab 14 Uhr einchecken.', 'richtig', 'Check-in ist ab 14 Uhr möglich.', 'تسجيل الدخول متاح ابتداءً من الساعة 14.', 'E-Mail 1'),
        rfQuestion(4, 'Paul macht eine Stunde Mittagspause in der Kantine.', 'richtig', 'Er ist von 12 bis 13 Uhr in der Kantine.', 'بول في استراحة الغداء من 12 إلى 13.', 'Notiz im Büro'),
        rfQuestion(5, 'Der Lagerschlüssel liegt auf Pauls Schreibtisch.', 'falsch', 'Der Schlüssel liegt im Regal links.', 'مفتاح المخزن على الرف الأيسر.', 'Notiz im Büro'),
      ],
    },
  ],
  teil2: [
    {
      theme: 'Alltag & Einkaufen',
      partTitleDe: 'Start Deutsch · Lesen Teil 2 (Anzeigen & Webseiten zuordnen)',
      instructionsDe: 'Welche Anzeige passt zu welcher Situation? Wähle a, b oder c.',
      instructionsAr: 'أي إعلان يناسب كل موقف؟ اختر الإجابة الصحيحة.',
      texts: [
        { id: 'a', label: 'Anzeige A', title: 'Bäckerei Sonnenschein', body: 'Frische Brötchen, Brot und Kuchen. Mo–Sa 6:00–18:00 Uhr, Sonntag 7:30–11:30 Uhr. Hauptstraße 8.' },
        { id: 'b', label: 'Anzeige B', title: 'Second-Hand-Möbelhaus', body: 'Günstige Tische, Stühle und Regale ab 15 €. Lieferung in der Stadt für nur 20 €. Di–Sa 10–18 Uhr.' },
        { id: 'c', label: 'Anzeige C', title: 'Sprachschule Dialog', body: 'Deutschkurse A1–B2 am Vormittag und am Abend. Kostenlose Einstufung jeden Montag um 16 Uhr.' },
      ],
      questions: [
        mcQuestion(1, 'Sie möchten am Sonntagmorgen frische Brötchen kaufen.', ['Anzeige A – Bäckerei Sonnenschein', 'Anzeige B – Möbelhaus', 'Anzeige C – Sprachschule'], 0, 'Die Bäckerei hat sonntags von 7:30 bis 11:30 Uhr geöffnet.', 'المخبز مفتوح صباح الأحد من 7:30 حتى 11:30.'),
        mcQuestion(2, 'Sie suchen einen günstigen Schreibtisch mit Lieferung nach Hause.', ['Anzeige A – Bäckerei', 'Anzeige B – Second-Hand-Möbelhaus', 'Anzeige C – Sprachschule'], 1, 'Das Möbelhaus verkauft günstige Tische und liefert für 20 €.', 'متجر الأثاث المستعمل يبيع طاولات بسعر مناسب مع التوصيل.'),
        mcQuestion(3, 'Sie möchten wissen, welches Deutsch-Niveau zu Ihnen passt.', ['Anzeige A – Bäckerei', 'Anzeige B – Möbelhaus', 'Anzeige C – Sprachschule Dialog'], 2, 'Anzeige C bietet montags eine kostenlose Einstufung.', 'مدرسة اللغات تقدم اختبار تحديد مستوى مجاني كل إثنين.'),
      ],
    },
    {
      theme: 'Gesundheit & Arzt',
      partTitleDe: 'Start Deutsch · Lesen Teil 2 (Anzeigen & Webseiten zuordnen)',
      instructionsDe: 'Lies die drei Informationen und finde die richtige Zuordnung.',
      instructionsAr: 'اقرأ الإعلانات الثلاثة واختر الإعلان المناسب لكل شخص.',
      texts: [
        { id: 'a', label: 'Anzeige A', title: 'Linden-Apotheke (Notdienst)', body: 'Medikamente, Beratung und Blutdruckmessung. Heute Nachtdienst bis morgen 8:00 Uhr geöffnet!' },
        { id: 'b', label: 'Anzeige B', title: 'Zahnarztpraxis Dr. Lindner', body: 'Vorsorge und professionelle Zahnreinigung. Termine online buchbar. Mo–Fr 8:00–17:00 Uhr.' },
        { id: 'c', label: 'Anzeige C', title: 'Fitness-Studio Aktiv', body: 'Rückentraining, Yoga und Kurse für Anfänger. Erster Probemonat nur 19 €.' },
      ],
      questions: [
        mcQuestion(1, 'Es ist 22 Uhr und Ihr Kind braucht dringend Hustensaft.', ['Anzeige A – Linden-Apotheke', 'Anzeige B – Zahnarztpraxis', 'Anzeige C – Fitness-Studio'], 0, 'Die Linden-Apotheke hat heute Nachtdienst bis 8 Uhr.', 'الصيدلية لديها مناوبة ليلية حتى الثامنة صباحاً.'),
        mcQuestion(2, 'Sie möchten Ihre Zähne kontrollieren lassen und online einen Termin machen.', ['Anzeige A – Apotheke', 'Anzeige B – Zahnarztpraxis Dr. Lindner', 'Anzeige C – Fitness-Studio'], 1, 'Bei Dr. Lindner kann man Termine online buchen.', 'يمكن حجز موعد فحص الأسنان عبر الإنترنت في العيادة B.'),
        mcQuestion(3, 'Sie haben Rückenschmerzen vom Sitzen und möchten leichtes Training ausprobieren.', ['Anzeige A – Apotheke', 'Anzeige B – Zahnarzt', 'Anzeige C – Fitness-Studio Aktiv'], 2, 'Anzeige C bietet Rückentraining und einen günstigen Probemonat.', 'النادي C يقدم تمارين للظهر وشهراً تجريبياً بسعر مخفض.'),
      ],
    },
    {
      theme: 'Wohnen & Freizeit',
      partTitleDe: 'Start Deutsch · Lesen Teil 2 (Anzeigen & Webseiten zuordnen)',
      instructionsDe: 'Welche Anzeige passt am besten?',
      instructionsAr: 'أي إعلان يناسب كل حالة؟',
      texts: [
        { id: 'a', label: 'Anzeige A', title: 'Stadtbibliothek Mitte', body: 'Bücher, Hörbücher und kostenloses WLAN. Mit Bibliotheksausweis für Studierende gratis. Di–Sa 10–19 Uhr.' },
        { id: 'b', label: 'Anzeige B', title: 'Fahrradverleih am Park', body: 'City-Bikes ab 8 € pro Tag, Kinderfahrräder und Helme inklusive. Täglich 9–20 Uhr.' },
        { id: 'c', label: 'Anzeige C', title: 'Kochkurs „Schnelle Küche“', body: 'Jeden Donnerstag von 18 bis 20 Uhr in der Volkshochschule. 25 € inkl. Zutaten.' },
      ],
      questions: [
        mcQuestion(1, 'Sie möchten am Wochenende mit Ihrer Tochter durch den Park radeln.', ['Anzeige A – Stadtbibliothek', 'Anzeige B – Fahrradverleih am Park', 'Anzeige C – Kochkurs'], 1, 'Der Fahrradverleih hat City-Bikes und Kinderfahrräder.', 'محل تأجير الدراجات يوفر دراجات للكبار والأطفال.'),
        mcQuestion(2, 'Sie suchen einen ruhigen Ort mit WLAN zum Lernen.', ['Anzeige A – Stadtbibliothek Mitte', 'Anzeige B – Fahrradverleih', 'Anzeige C – Kochkurs'], 0, 'Die Stadtbibliothek bietet kostenloses WLAN und Bücher.', 'المكتبة توفر إنترنت مجانياً ومكاناً هادئاً للدراسة.'),
        mcQuestion(3, 'Sie möchten abends lernen, einfache warme Gerichte zu kochen.', ['Anzeige A – Stadtbibliothek', 'Anzeige B – Fahrradverleih', 'Anzeige C – Kochkurs'], 2, 'Der Kochkurs findet donnerstags von 18 bis 20 Uhr statt.', 'دورة الطبخ تُقام مساء الخميس وتشمل المكونات.'),
      ],
    },
    {
      theme: 'Reisen & Arbeit',
      partTitleDe: 'Start Deutsch · Lesen Teil 2 (Anzeigen & Webseiten zuordnen)',
      instructionsDe: 'Ordne jede Frage der passenden Anzeige zu.',
      instructionsAr: 'اختر الإعلان المناسب لكل سؤال.',
      texts: [
        { id: 'a', label: 'Anzeige A', title: 'Fernbus-Ticket Nord–Süd', body: 'Direktverbindungen ab 12,90 € zwischen Hamburg, Berlin und München. Kostenloses WLAN an Bord.' },
        { id: 'b', label: 'Anzeige B', title: 'Jobbörse Gastronomie & Hotel', body: 'Wir suchen freundliche Servicekräfte (Teilzeit oder Vollzeit). Deutsch A2 genügt. Bewerbung per E-Mail.' },
        { id: 'c', label: 'Anzeige C', title: 'Bürgeramt · Anmeldung', body: 'Wohnsitz anmelden oder Personalausweis beantragen. Bitte Termin vorher online reservieren.' },
      ],
      questions: [
        mcQuestion(1, 'Sie möchten günstig ohne Umsteigen von Berlin nach München reisen.', ['Anzeige A – Fernbus-Ticket', 'Anzeige B – Jobbörse', 'Anzeige C – Bürgeramt'], 0, 'Anzeige A bietet Direktverbindungen ab 12,90 €.', 'الإعلان A يقدم رحلات حافلة مباشرة بسعر اقتصادي.'),
        mcQuestion(2, 'Sie sind neu in der Stadt und müssen Ihre Adresse anmelden.', ['Anzeige A – Fernbus', 'Anzeige B – Jobbörse', 'Anzeige C – Bürgeramt'], 2, 'Beim Bürgeramt meldet man den Wohnsitz an.', 'تسجيل عنوان السكن يتم في مكتب المواطنين (Bürgeramt).'),
        mcQuestion(3, 'Sie suchen eine Teilzeitstelle im Café und sprechen Deutsch A2.', ['Anzeige A – Fernbus', 'Anzeige B – Jobbörse Gastronomie', 'Anzeige C – Bürgeramt'], 1, 'Anzeige B sucht Servicekräfte ab Niveau A2.', 'الإعلان B يبحث عن عاملين بدوام جزئي بمستوى A2.'),
      ],
    },
  ],
  teil3: [
    {
      theme: 'Alltag & Schilder',
      partTitleDe: 'Start Deutsch · Lesen Teil 3 (Schilder & Aushänge)',
      instructionsDe: 'Lies die Schilder und Aushänge und entscheide: Richtig (+) oder Falsch (-).',
      instructionsAr: 'اقرأ اللافتات والإعلانات القصيرة وحدد صحيح (+) أم خطأ (-).',
      texts: [
        { id: 's1', label: 'Schild 1 (Supermarkt)', title: 'Kasse 2', body: 'Hier nur Kartenzahlung möglich! Barzahlung bitte an Kasse 1 und 3.' },
        { id: 's2', label: 'Schild 2 (Arztpraxis)', title: 'Urlaubsvertretung', body: 'Unsere Praxis ist vom 10. bis 14. August geschlossen. In dringenden Fällen hilft Dr. König, Bahnhofstraße 5.' },
        { id: 's3', label: 'Schild 3 (Bahnhof)', title: 'Schließfächer', body: 'Gepäckaufbewahrung im Untergeschoss. 24 Stunden = 4 €. Bitte nur Münzen einwerfen.' },
      ],
      questions: [
        rfQuestion(1, 'An Kasse 2 kann man mit Bargeld bezahlen.', 'falsch', 'An Kasse 2 ist nur Kartenzahlung möglich.', 'في الصندوق 2 الدفع بالبطاقة فقط.', 'Schild 1'),
        rfQuestion(2, 'Mitte August ist die Praxis wegen Urlaub geschlossen.', 'richtig', 'Sie ist vom 10. bis 14. August geschlossen.', 'العيادة مغلقة في منتصف أغسطس بسبب الإجازة.', 'Schild 2'),
        rfQuestion(3, 'Man kann die Schließfächer mit Kreditkarte bezahlen.', 'falsch', 'Auf dem Schild steht „Bitte nur Münzen einwerfen“.', 'الخزائن تقبل العملات المعدنية فقط.', 'Schild 3'),
      ],
    },
    {
      theme: 'Gesundheit & Praxis',
      partTitleDe: 'Start Deutsch · Lesen Teil 3 (Schilder & Aushänge)',
      instructionsDe: 'Lies die Hinweise im Krankenhaus und in der Apotheke.',
      instructionsAr: 'اقرأ الإرشادات في المستشفى والصيدلية ثم أجب بصحيح أو خطأ.',
      texts: [
        { id: 's1', label: 'Schild 1 (Krankenhaus)', title: 'Besuchszeiten', body: 'Besuche sind täglich von 14:00 bis 20:00 Uhr erlaubt. Maximal zwei Besucher gleichzeitig pro Zimmer.' },
        { id: 's2', label: 'Schild 2 (Apotheke)', title: 'Mittagspause', body: 'Montag bis Freitag von 13:00 bis 14:30 Uhr geschlossen. Samstag 9:00 bis 13:00 Uhr geöffnet.' },
        { id: 's3', label: 'Schild 3 (Wartezimmer)', title: 'Handy-Hinweis', body: 'Bitte schalten Sie Ihr Mobiltelefon im Wartebereich lautlos. Vielen Dank für Ihr Verständnis!' },
      ],
      questions: [
        rfQuestion(1, 'Man darf Patienten um 11 Uhr vormittags besuchen.', 'falsch', 'Besuchszeiten sind erst ab 14:00 Uhr.', 'أوقات الزيارة تبدأ الساعة 14:00 فقط.', 'Schild 1'),
        rfQuestion(2, 'Am Samstagvormittag ist die Apotheke geöffnet.', 'richtig', 'Sie öffnet samstags von 9:00 bis 13:00 Uhr.', 'الصيدلية مفتوحة صباح السبت من 9 إلى 13.', 'Schild 2'),
        rfQuestion(3, 'Im Wartezimmer soll das Handy auf lautlos stehen.', 'richtig', 'Genau das steht auf Schild 3.', 'يجب وضع الهاتف على الوضع الصامت في قاعة الانتظار.', 'Schild 3'),
      ],
    },
    {
      theme: 'Wohnen & Hausordnung',
      partTitleDe: 'Start Deutsch · Lesen Teil 3 (Schilder & Aushänge)',
      instructionsDe: 'Lies die Aushänge im Wohnhaus und entscheide: Richtig oder Falsch.',
      instructionsAr: 'اقرأ إعلانات العمارة السكنية وحدد صحيح أو خطأ.',
      texts: [
        { id: 's1', label: 'Aushang 1', title: 'Ruhezeiten im Haus', body: 'Bitte achten Sie zwischen 22:00 und 7:00 Uhr auf Zimmerlautstärke. Sonntags bitte keine Waschmaschine laufen lassen.' },
        { id: 's2', label: 'Aushang 2', title: 'Aufzug-Wartung', body: 'Am Donnerstag von 9:00 bis 11:30 Uhr wird der Aufzug geprüft und ist außer Betrieb. Bitte nutzen Sie das Treppenhaus.' },
        { id: 's3', label: 'Aushang 3', title: 'Fahrradkeller', body: 'Bitte stellen Sie Fahrräder nicht im Hausflur ab, sondern ausschließlich im Fahrradkeller hinter dem Hof.' },
      ],
      questions: [
        rfQuestion(1, 'Am Sonntag darf man im Haus nicht Wäsche waschen.', 'richtig', 'Auf Aushang 1 steht: „Sonntags bitte keine Waschmaschine laufen lassen.“', 'لا يُسمح بتشغيل الغسالة يوم الأحد حسب اللائحة.', 'Aushang 1'),
        rfQuestion(2, 'Der Aufzug funktioniert am Donnerstag den ganzen Tag nicht.', 'falsch', 'Nur von 9:00 bis 11:30 Uhr ist er außer Betrieb.', 'المصعد متوقف فقط من 9:00 إلى 11:30.', 'Aushang 2'),
        rfQuestion(3, 'Fahrräder gehören in den Fahrradkeller.', 'richtig', 'Sie sollen nicht im Flur, sondern im Fahrradkeller stehen.', 'يجب وضع الدراجات في قبو الدراجات وليس في الممر.', 'Aushang 3'),
      ],
    },
    {
      theme: 'Verkehr & Reisen',
      partTitleDe: 'Start Deutsch · Lesen Teil 3 (Schilder & Aushänge)',
      instructionsDe: 'Lies die Verkehrshinweise und entscheide: Richtig (+) oder Falsch (-).',
      instructionsAr: 'اقرأ لافتات المواصلات وحدد صحيح أو خطأ.',
      texts: [
        { id: 's1', label: 'Schild 1 (Bus)', title: 'Einstieg', body: 'Bitte steigen Sie ab 20 Uhr nur vorne beim Fahrer ein und zeigen Sie Ihr Ticket unaufgefordert vor.' },
        { id: 's2', label: 'Schild 2 (Parkhaus)', title: 'Tarife', body: 'Erste 30 Minuten kostenlos! Jede weitere Stunde 2,50 €. Bezahlung vor der Ausfahrt am Automaten.' },
        { id: 's3', label: 'Schild 3 (Museum)', title: 'Garderobe', body: 'Große Rucksäcke und Regenschirme müssen vor dem Ausstellungsraum kostenlos abgegeben werden.' },
      ],
      questions: [
        rfQuestion(1, 'Abends ab 20 Uhr steigt man im Bus vorne ein.', 'richtig', 'Ab 20 Uhr gilt Einstieg nur vorne beim Fahrer.', 'بعد الساعة 20 يجب الصعود من الباب الأمامي وإظهار التذكرة.', 'Schild 1'),
        rfQuestion(2, 'Wenn man 20 Minuten parkt, bezahlt man nichts.', 'richtig', 'Die ersten 30 Minuten sind kostenlos.', 'أول 30 دقيقة مجانية في موقف السيارات.', 'Schild 2'),
        rfQuestion(3, 'Die Abgabe von Rucksäcken im Museum kostet 2 Euro.', 'falsch', 'Sie müssen kostenlos abgegeben werden.', 'إيداع الحقائب في المتحف مجاني.', 'Schild 3'),
      ],
    },
  ],
};

export const BASIC_SPRACHBAUSTEINE_SETS: Record<LiveSprachbausteinePart, readonly TelcSprachbausteineSet[]> = {
  teil1: [
    {
      theme: 'Alltag & Einkaufen',
      textTitle: 'Kurze E-Mail an einen Freund',
      clozeText:
        'Hallo Sami,\n\nam Samstag [1] ich in meine neue Wohnung ein. Hast du Zeit und Lust, [2] beim Tragen zu helfen? Wir beginnen [3] 10 Uhr. Danach koche ich [4] großes Mittagessen für alle. Ich freue mich [5] deine Antwort! Viele Grüße, Tariq',
      questions: [
        mcQuestion(1, 'Lücke [1]', ['ziehe', 'ziehst', 'ziehen'], 0, 'Mit „ich“ konjugiert man „einziehen“ → ich ziehe ein.', 'مع الضمير ich نصرف الفعل ziehe.'),
        mcQuestion(2, 'Lücke [2]', ['mir', 'mich', 'mein'], 0, '„helfen“ verlangt immer den Dativ → mir helfen.', 'الفعل helfen يتطلب الداتيف دائماً، فتصبح mir.'),
        mcQuestion(3, 'Lücke [3]', ['um', 'am', 'im'], 0, 'Vor Uhrzeiten steht immer „um“.', 'قبل الساعات نستخدم حرف الجر um.'),
        mcQuestion(4, 'Lücke [4]', ['ein', 'eine', 'einen'], 0, '„das Mittagessen“ (neutral Akkusativ) → ein.', 'كلمة Mittagessen محايد فتأخذ ein.'),
        mcQuestion(5, 'Lücke [5]', ['auf', 'über', 'bei'], 0, 'Zukünftige Erwartung: sich freuen auf + Akkusativ.', 'للمستقبل نستخدم sich freuen auf.'),
      ],
    },
    {
      theme: 'Gesundheit & Arzt',
      textTitle: 'Nachricht an den Deutschkurs',
      clozeText:
        'Liebe Frau Klein,\n\nich kann heute leider [1] kommen, [2] ich starke Kopfschmerzen habe. Ich gehe gleich [3] Arzt. Gestern [4] ich schon im Bett geblieben. Bis Donnerstag! Mit freundlichen Grüßen, [5] Schülerin Amina',
      questions: [
        mcQuestion(1, 'Lücke [1]', ['nicht', 'kein', 'nichts'], 0, 'Verben verneint man mit „nicht“.', 'نفي الأفعال يكون باستخدام nicht.'),
        mcQuestion(2, 'Lücke [2]', ['weil', 'aber', 'oder'], 0, 'Nebensatz mit Verb am Ende („habe“) → weil.', 'الفعل في النهاية، لذا نستخدم أداة الربط weil.'),
        mcQuestion(3, 'Lücke [3]', ['zum', 'zur', 'im'], 0, 'zu + dem Arzt → zum Arzt.', 'zu + dem تصبح zum.'),
        mcQuestion(4, 'Lücke [4]', ['bin', 'habe', 'war'], 0, '„bleiben“ bildet das Perfekt mit „sein“ → ich bin geblieben.', 'الفعل bleiben يأخذ sein في الماضي التام.'),
        mcQuestion(5, 'Lücke [5]', ['Ihre', 'Ihr', 'Ihren'], 0, '„die Schülerin“ ist feminin Nominativ → Ihre.', 'الاسم مؤنث في حالة الرفع فتصبح Ihre.'),
      ],
    },
    {
      theme: 'Wohnen & Freizeit',
      textTitle: 'Postkarte aus dem Urlaub',
      clozeText:
        'Liebe Oma,\n\nwir sind seit Montag [1] Österreich. Das Hotel liegt direkt [2] den Bergen. Jeden Tag gehen wir lange spazieren [3] essen abends warmen Apfelstrudel. Morgen [4] wir mit dem Zug zurück [5] Hause. Bis bald, Nadia',
      questions: [
        mcQuestion(1, 'Lücke [1]', ['in', 'auf', 'zu'], 0, 'Bei Ländern ohne Artikel steht für den Ort „in“.', 'مع الدول بدون أداة نستخدم in.'),
        mcQuestion(2, 'Lücke [2]', ['in', 'an', 'aus'], 0, 'Feste Ortsangabe: „in den Bergen“.', 'التعبير الصحيح هو in den Bergen.'),
        mcQuestion(3, 'Lücke [3]', ['und', 'weil', 'ob'], 0, 'Aufzählung zweier Hauptsätze → und.', 'للعطف بين جملتين رئيسيتين نستخدم und.'),
        mcQuestion(4, 'Lücke [4]', ['fahren', 'fährt', 'fahrt'], 0, '1. Person Plural „wir“ → fahren.', 'مع الضمير wir نصرف الفعل fahren.'),
        mcQuestion(5, 'Lücke [5]', ['nach', 'zu', 'in'], 0, 'Feste Richtungsangabe: „nach Hause fahren“.', 'التعبير الثابت للعودة للمنزل هو nach Hause.'),
      ],
    },
    {
      theme: 'Reisen & Arbeit',
      textTitle: 'E-Mail an die Sprachschule',
      clozeText:
        'Sehr geehrte Damen und Herren,\n\nich möchte gern [1] Deutschkurs auf Niveau A2 besuchen. Wann [2] der nächste Kurs? Ich arbeite vormittags, deshalb kann ich [3] abends lernen. Wie viel [4] der Kurs pro Monat? Vielen Dank [5] Ihre Antwort!',
      questions: [
        mcQuestion(1, 'Lücke [1]', ['einen', 'ein', 'eine'], 0, '„der Deutschkurs“ im Akkusativ → einen.', 'كلمة Deutschkurs مذكر في حالة النصب فتأخذ einen.'),
        mcQuestion(2, 'Lücke [2]', ['beginnt', 'beginnen', 'beginnst'], 0, '3. Person Singular („der Kurs“) → beginnt.', 'مع المفرد الغائب يصبح الفعل beginnt.'),
        mcQuestion(3, 'Lücke [3]', ['nur', 'noch', 'schon'], 0, 'Einschränkung auf den Abend → nur abends.', 'للحصر (فقط في المساء) نستخدم nur.'),
        mcQuestion(4, 'Lücke [4]', ['kostet', 'kosten', 'koste'], 0, 'Subjekt ist „der Kurs“ (Singular) → kostet.', 'الفاعل مفرد (der Kurs) لذا نستخدم kostet.'),
        mcQuestion(5, 'Lücke [5]', ['für', 'mit', 'auf'], 0, 'Feste Verbindung: „Vielen Dank für“.', 'التعبير الثابت هو Vielen Dank für.'),
      ],
    },
  ],
  teil2: [
    {
      theme: 'Alltag & Einkaufen',
      textTitle: 'Wortschatz-Übung · Im Supermarkt',
      clozeText:
        'Am Samstag gehe ich auf den Wochenmarkt. Dort kaufe ich frisches [1] und reife Äpfel. Danach brauche ich noch Brot aus der [2]. Zum Bezahlen nehme ich meine [3] mit. Wenn die Taschen zu schwer sind, fahre ich mit dem [4] zurück.',
      wordBank: [
        { key: 'a', word: 'Gemüse' },
        { key: 'b', word: 'Bäckerei' },
        { key: 'c', word: 'Geldbörse' },
        { key: 'd', word: 'Bus' },
        { key: 'e', word: 'Wetter' },
        { key: 'f', word: 'Schule' },
      ],
      questions: [
        mcQuestion(1, 'Lücke [1]', ['Gemüse', 'Wetter', 'Schule'], 0, 'Auf dem Wochenmarkt kauft man frisches Gemüse.', 'نشتري الخضار الطازجة (Gemüse) من السوق.'),
        mcQuestion(2, 'Lücke [2]', ['Bäckerei', 'Schule', 'Wetter'], 0, 'Brot kauft man in der Bäckerei.', 'الخبز يُشترى من المخبز (Bäckerei).'),
        mcQuestion(3, 'Lücke [3]', ['Geldbörse', 'Wetter', 'Bus'], 0, 'Zum Bezahlen braucht man die Geldbörse.', 'للدفع نحتاج المحفظة (Geldbörse).'),
        mcQuestion(4, 'Lücke [4]', ['Bus', 'Gemüse', 'Schule'], 0, 'Mit dem Bus fährt man nach Hause.', 'نعود بالحافلة (Bus).'),
      ],
    },
    {
      theme: 'Gesundheit & Arzt',
      textTitle: 'Wortschatz-Übung · Beim Arzt',
      clozeText:
        'Seit gestern habe ich Fieber. Deshalb rufe ich die [1] an und mache einen [2]. Die Ärztin untersucht mich und schreibt ein [3]. Damit hole ich die Tabletten in der [4] ab.',
      wordBank: [
        { key: 'a', word: 'Praxis' },
        { key: 'b', word: 'Termin' },
        { key: 'c', word: 'Rezept' },
        { key: 'd', word: 'Apotheke' },
        { key: 'e', word: 'Kino' },
        { key: 'f', word: 'Koffer' },
      ],
      questions: [
        mcQuestion(1, 'Lücke [1]', ['Praxis', 'Kino', 'Koffer'], 0, 'Man ruft die Arztpraxis an.', 'نتصل بالعيادة (Praxis).'),
        mcQuestion(2, 'Lücke [2]', ['Termin', 'Koffer', 'Kino'], 0, 'Man vereinbart einen Termin.', 'نحجز موعداً (Termin).'),
        mcQuestion(3, 'Lücke [3]', ['Rezept', 'Kino', 'Praxis'], 0, 'Für Medikamente schreibt die Ärztin ein Rezept.', 'الطبيبة تكتب وصفة طبية (Rezept).'),
        mcQuestion(4, 'Lücke [4]', ['Apotheke', 'Koffer', 'Kino'], 0, 'Medikamente holt man in der Apotheke.', 'نشتري الدواء من الصيدلية (Apotheke).'),
      ],
    },
    {
      theme: 'Wohnen & Freizeit',
      textTitle: 'Wortschatz-Übung · Meine Wohnung',
      clozeText:
        'Unsere neue Wohnung hat drei helle [1] und einen kleinen [2]. In der Küche steht ein großer [3]. Am Abend sitzen wir gemütlich auf dem [4] und lesen.',
      wordBank: [
        { key: 'a', word: 'Zimmer' },
        { key: 'b', word: 'Balkon' },
        { key: 'c', word: 'Tisch' },
        { key: 'd', word: 'Sofa' },
        { key: 'e', word: 'Flugzeug' },
        { key: 'f', word: 'Bahnhof' },
      ],
      questions: [
        mcQuestion(1, 'Lücke [1]', ['Zimmer', 'Flugzeug', 'Bahnhof'], 0, 'Eine Wohnung hat drei Zimmer.', 'الشقة تتكون من ثلاث غرف (Zimmer).'),
        mcQuestion(2, 'Lücke [2]', ['Balkon', 'Bahnhof', 'Flugzeug'], 0, 'Viele Wohnungen haben einen kleinen Balkon.', 'الشقة فيها شرفة صغيرة (Balkon).'),
        mcQuestion(3, 'Lücke [3]', ['Tisch', 'Flugzeug', 'Bahnhof'], 0, 'In der Küche steht ein Tisch.', 'في المطبخ توجد طاولة (Tisch).'),
        mcQuestion(4, 'Lücke [4]', ['Sofa', 'Bahnhof', 'Flugzeug'], 0, 'Abends sitzt man gemütlich auf dem Sofa.', 'في المساء نجلس على الأريكة (Sofa).'),
      ],
    },
    {
      theme: 'Reisen & Arbeit',
      textTitle: 'Wortschatz-Übung · Mit dem Zug unterwegs',
      clozeText:
        'Am Freitag fahre ich zum [1]. Ich kaufe eine [2] nach Köln und gehe zu [3] 6. Der Zug ist pünktlich und die [4] dauert zwei Stunden.',
      wordBank: [
        { key: 'a', word: 'Bahnhof' },
        { key: 'b', word: 'Fahrkarte' },
        { key: 'c', word: 'Gleis' },
        { key: 'd', word: 'Fahrt' },
        { key: 'e', word: 'Küche' },
        { key: 'f', word: 'Mantel' },
      ],
      questions: [
        mcQuestion(1, 'Lücke [1]', ['Bahnhof', 'Küche', 'Mantel'], 0, 'Züge fahren vom Bahnhof ab.', 'نذهب إلى محطة القطار (Bahnhof).'),
        mcQuestion(2, 'Lücke [2]', ['Fahrkarte', 'Mantel', 'Küche'], 0, 'Für den Zug kauft man eine Fahrkarte.', 'نشتري تذكرة سفر (Fahrkarte).'),
        mcQuestion(3, 'Lücke [3]', ['Gleis', 'Küche', 'Mantel'], 0, 'Züge stehen am Gleis.', 'القطار يقف على الرصيف (Gleis).'),
        mcQuestion(4, 'Lücke [4]', ['Fahrt', 'Mantel', 'Küche'], 0, 'Die Fahrt dauert zwei Stunden.', 'الرحلة (Fahrt) تستغرق ساعتين.'),
      ],
    },
  ],
};

export const BASIC_HOEREN_SETS: Record<LiveHoerenPart, readonly TelcHoerenSet[]> = {
  teil1: [
    {
      theme: 'Alltag & Einkaufen',
      audioContextDe: 'Start Deutsch Hören Teil 1: Du hörst kurze Alltagsgespräche im Geschäft und Café.',
      transcript: [
        { speaker: 'Verkäuferin', text: 'Guten Tag! Was darf es sein?' },
        { speaker: 'Kunde', text: 'Ich hätte gern ein Kilo Tomaten und ein Vollkornbrot. Was kostet das zusammen?' },
        { speaker: 'Verkäuferin', text: 'Die Tomaten kosten 3,20 Euro und das Brot 2,80 Euro. Das macht zusammen genau 6 Euro.' },
        { speaker: 'Kunde', text: 'Hier sind 10 Euro. Vielen Dank!' },
      ],
      questions: [
        mcQuestion(1, 'Was kauft der Kunde?', ['Tomaten und Brot', 'Äpfel und Käse', 'Kaffee und Kuchen'], 0, 'Er bestellt ein Kilo Tomaten und ein Vollkornbrot.', 'اشترى طماطم وخبزاً كاملاً.'),
        mcQuestion(2, 'Wie viel muss der Kunde insgesamt bezahlen?', ['4,80 Euro', '6,00 Euro', '10,00 Euro'], 1, 'Zusammen kostet alles genau 6 Euro.', 'المبلغ الإجمالي هو 6 يورو.'),
        rfQuestion(3, 'Der Kunde bezahlt mit einem 10-Euro-Schein.', 'richtig', 'Er sagt: „Hier sind 10 Euro.“', 'دفع بورقة 10 يورو.'),
      ],
    },
    {
      theme: 'Gesundheit & Arzt',
      audioContextDe: 'Start Deutsch Hören Teil 1: Ein kurzes Gespräch an der Rezeption einer Praxis.',
      transcript: [
        { speaker: 'Patientin', text: 'Guten Morgen, mein Name ist Sara El Amrani. Ich habe um 9:30 Uhr einen Termin bei Frau Dr. Hofmann.' },
        { speaker: 'Helferin', text: 'Guten Morgen! Darf ich bitte Ihre Versichertenkarte sehen? Nehmen Sie gern im Wartezimmer Platz, es dauert etwa zehn Minuten.' },
        { speaker: 'Patientin', text: 'Vielen Dank, mache ich.' },
      ],
      questions: [
        mcQuestion(1, 'Wann hat Sara ihren Termin?', ['Um 8:30 Uhr', 'Um 9:30 Uhr', 'Um 10:30 Uhr'], 1, 'Sie hat um 9:30 Uhr einen Termin.', 'موعدها الساعة 9:30.'),
        rfQuestion(2, 'Sara muss ungefähr eine Stunde warten.', 'falsch', 'Die Helferin sagt, es dauert etwa zehn Minuten.', 'الانتظار يستغرق حوالي عشر دقائق فقط.'),
        rfQuestion(3, 'Die Helferin fragt nach der Versichertenkarte.', 'richtig', 'Sie bittet um die Versichertenkarte.', 'طلبت المساعدة بطاقة التأمين الصحي.'),
      ],
    },
    {
      theme: 'Wohnen & Freizeit',
      audioContextDe: 'Start Deutsch Hören Teil 1: Zwei Freunde planen den Nachmittag.',
      transcript: [
        { speaker: 'Nadia', text: 'Hallo Amir! Hast du heute Nachmittag Zeit? Im Kino läuft um 17 Uhr eine neue Komödie.' },
        { speaker: 'Amir', text: 'Oh, um 17 Uhr habe ich noch Deutschkurs. Können wir die Vorstellung um 19:30 Uhr nehmen?' },
        { speaker: 'Nadia', text: 'Super Idee! Dann treffen wir uns um 19:15 Uhr direkt vor dem Kino.' },
      ],
      questions: [
        mcQuestion(1, 'Warum kann Amir um 17 Uhr nicht ins Kino?', ['Er arbeitet.', 'Er hat Deutschkurs.', 'Er ist krank.'], 1, 'Amir hat um 17 Uhr noch Deutschkurs.', 'أمير لديه درس لغة ألمانية الساعة 17.'),
        mcQuestion(2, 'Wann treffen sich Nadia und Amir vor dem Kino?', ['Um 17:00 Uhr', 'Um 19:15 Uhr', 'Um 19:30 Uhr'], 1, 'Sie treffen sich um 19:15 Uhr vor dem Kino.', 'يلتقيان الساعة 19:15 أمام السينما.'),
      ],
    },
    {
      theme: 'Reisen & Arbeit',
      audioContextDe: 'Start Deutsch Hören Teil 1: Gespräch am Fahrkartenschalter.',
      transcript: [
        { speaker: 'Reisender', text: 'Entschuldigung, wann fährt der nächste Regionalzug nach Bonn?' },
        { speaker: 'Mitarbeiterin', text: 'In zwölf Minuten, um 11:25 Uhr von Gleis 3. Sie müssen nicht umsteigen.' },
        { speaker: 'Reisender', text: 'Super, eine einfache Fahrt bitte!' },
      ],
      questions: [
        mcQuestion(1, 'Von welchem Gleis fährt der Zug nach Bonn ab?', ['Gleis 2', 'Gleis 3', 'Gleis 6'], 1, 'Der Zug fährt von Gleis 3 ab.', 'ينطلق القطار من الرصيف 3.'),
        rfQuestion(2, 'Der Reisende muss unterwegs umsteigen.', 'falsch', 'Die Mitarbeiterin sagt: „Sie müssen nicht umsteigen.“', 'لا يحتاج المسافر لتبديل القطار.'),
      ],
    },
  ],
  teil2: [
    {
      theme: 'Durchsagen im Bahnhof',
      audioContextDe: 'Start Deutsch Hören Teil 2: Kurze Durchsagen im Zug und am Bahnhof.',
      transcript: [
        { speaker: 'Durchsage 1', text: 'Achtung bitte! Der Zug nach Stuttgart hat heute etwa 15 Minuten Verspätung. Wir bitten um Entschuldigung.' },
        { speaker: 'Durchsage 2', text: 'Liebe Fahrgäste, im Bordbistro in Wagen 5 gibt es heute frischen Kaffee und belegte Brötchen.' },
      ],
      questions: [
        rfQuestion(1, 'Der Zug nach Stuttgart fährt pünktlich ab.', 'falsch', 'Er hat etwa 15 Minuten Verspätung.', 'القطار متأخر حوالي 15 دقيقة.'),
        rfQuestion(2, 'Im Wagen 5 kann man Kaffee und Brötchen kaufen.', 'richtig', 'Das Bordbistro befindet sich in Wagen 5.', 'المقهى موجود في العربة رقم 5.'),
      ],
    },
    {
      theme: 'Durchsagen im Kaufhaus',
      audioContextDe: 'Start Deutsch Hören Teil 2: Durchsagen im Einkaufszentrum.',
      transcript: [
        { speaker: 'Durchsage 1', text: 'Liebe Kunden, heute gibt es in unserer Sportabteilung im 2. Stock 20 Prozent Rabatt auf alle Laufschuhe.' },
        { speaker: 'Durchsage 2', text: 'Achtung: Ein blauer Regenschirm wurde an Kasse 4 vergessen. Bitte holen Sie ihn an der Information im Erdgeschoss ab.' },
      ],
      questions: [
        rfQuestion(1, 'Die Sportabteilung ist im zweiten Stock.', 'richtig', 'Die Durchsage nennt den 2. Stock.', 'قسم الرياضة في الطابق الثاني.'),
        rfQuestion(2, 'Den verlorenen Regenschirm holt man an Kasse 4 ab.', 'falsch', 'Man holt ihn an der Information im Erdgeschoss ab.', 'يتم استلام المظلة من مكتب الاستعلامات في الطابق الأرضي.'),
      ],
    },
    {
      theme: 'Durchsagen am Flughafen',
      audioContextDe: 'Start Deutsch Hören Teil 2: Ansagen am Gate.',
      transcript: [
        { speaker: 'Ansage 1', text: 'Passagiere des Fluges LH 412 nach Wien werden gebeten, sofort zu Ausgang B12 zu kommen.' },
        { speaker: 'Ansage 2', text: 'Bitte lassen Sie Ihr Gepäck am Flughafen niemals unbeaufsichtigt stehen.' },
      ],
      questions: [
        rfQuestion(1, 'Der Flug nach Wien geht von Ausgang B12 ab.', 'richtig', 'Ausgang B12 wird für Flug LH 412 genannt.', 'البوابة B12 مخصصة للرحلة إلى فيينا.'),
        rfQuestion(2, 'Man darf Koffer kurz allein stehen lassen.', 'falsch', 'Gepäck darf niemals unbeaufsichtigt bleiben.', 'يُمنع ترك الأمتعة دون مراقبة.'),
      ],
    },
    {
      theme: 'Ansagen in der Schule',
      audioContextDe: 'Start Deutsch Hören Teil 2: Hinweise in der Sprachschule.',
      transcript: [
        { speaker: 'Sekretariat', text: 'Liebe Kursteilnehmer, der A2-Kurs findet heute nicht in Raum 102, sondern im Medienraum im Erdgeschoss statt.' },
        { speaker: 'Sekretariat', text: 'Am Freitag bleibt die Sprachschule wegen eines Feiertags geschlossen.' },
      ],
      questions: [
        rfQuestion(1, 'Der A2-Kurs ist heute im Erdgeschoss.', 'richtig', 'Er findet im Medienraum im Erdgeschoss statt.', 'الدرس اليوم في قاعة الوسائط بالطابق الأرضي.'),
        rfQuestion(2, 'Am Freitag gibt es normalen Unterricht.', 'falsch', 'Am Freitag bleibt die Schule wegen eines Feiertags geschlossen.', 'المدرسة مغلقة يوم الجمعة بسبب عطلة رسمية.'),
      ],
    },
  ],
  teil3: [
    {
      theme: 'Telefonnachrichten · Alltag',
      audioContextDe: 'Start Deutsch Hören Teil 3: Nachrichten auf dem Anrufbeantworter.',
      transcript: [
        { speaker: 'Jonas', text: 'Hallo Youssef, hier ist Jonas! Ich bin im Stau und komme leider 20 Minuten später zum Essen. Bestell ruhig schon mal Getränke!' },
        { speaker: 'Werkstatt', text: 'Guten Tag, Fahrrad-Service Meyer. Ihr Fahrrad ist fertig repariert. Sie können es heute bis 18 Uhr abholen. Die Rechnung beträgt 35 Euro.' },
      ],
      questions: [
        mcQuestion(1, 'Warum kommt Jonas zu spät?', ['Er hat den Bus verpasst.', 'Er steht im Stau.', 'Er muss arbeiten.'], 1, 'Jonas sagt, er ist im Stau.', 'يوناس عالق في زحمة السير.'),
        mcQuestion(2, 'Bis wann kann man das Fahrrad abholen?', ['Bis 16 Uhr', 'Bis 18 Uhr', 'Bis 20 Uhr'], 1, 'Die Werkstatt ist bis 18 Uhr geöffnet.', 'يمكن استلام الدراجة حتى الساعة 18.'),
      ],
    },
    {
      theme: 'Telefonnachrichten · Gesundheit',
      audioContextDe: 'Start Deutsch Hören Teil 3: Rückruf aus der Praxis und Apotheke.',
      transcript: [
        { speaker: 'Apotheke', text: 'Guten Tag Frau Benali, Ihre bestellten Tropfen sind jetzt da. Bitte bringen Sie das Rezept mit. Wir schließen heute um 18:30 Uhr.' },
        { speaker: 'Praxis', text: 'Hallo Herr Karim, Ihr Bluttest ist unauffällig — alle Werte sind sehr gut! Sie müssen diese Woche nicht mehr vorbeikommen.' },
      ],
      questions: [
        rfQuestion(1, 'Frau Benali soll ihr Rezept in die Apotheke mitbringen.', 'richtig', 'Die Apotheke bittet ausdrücklich um das Rezept.', 'طلبت الصيدلية إحضار الوصفة الطبية.'),
        rfQuestion(2, 'Herr Karim muss sofort in die Praxis kommen.', 'falsch', 'Alle Werte sind sehr gut; er muss nicht mehr vorbeikommen.', 'نتائج التحليل ممتازة ولا يحتاج للحضور.'),
      ],
    },
    {
      theme: 'Telefonnachrichten · Wohnen',
      audioContextDe: 'Start Deutsch Hören Teil 3: Nachrichten von Vermieter und Paketdienst.',
      transcript: [
        { speaker: 'Hausmeister', text: 'Guten Tag, hier ist der Hausmeister. Morgen um 8:30 Uhr kommt der Elektriker in Ihre Wohnung, um die Klingel zu reparieren.' },
        { speaker: 'Nachbarin', text: 'Hallo Salma, ich habe dein Paket angenommen. Klingel einfach heute Abend ab 19 Uhr bei Familie Bauer im ersten Stock.' },
      ],
      questions: [
        mcQuestion(1, 'Was repariert der Elektriker morgen?', ['Die Heizung', 'Die Klingel', 'Das Fenster'], 1, 'Er repariert die Klingel.', 'سيقوم بإصلاح الجرس.'),
        rfQuestion(2, 'Salmas Paket liegt im ersten Stock bei Familie Bauer.', 'richtig', 'Die Nachbarin Familie Bauer im 1. Stock hat es angenommen.', 'الطرد موجود عند الجيران في الطابق الأول.'),
      ],
    },
    {
      theme: 'Telefonnachrichten · Arbeit & Kurse',
      audioContextDe: 'Start Deutsch Hören Teil 3: Nachrichten zu Kurs und Termin.',
      transcript: [
        { speaker: 'Frau Weber', text: 'Guten Tag, hier ist Frau Weber von der Bäckerei. Vielen Dank für Ihre Bewerbung! Können Sie am Montag um 14 Uhr zum kurzen Gespräch vorbeikommen?' },
        { speaker: 'Bibliothek', text: 'Guten Tag, Ihr ausgeliehenes Deutschbuch läuft am Freitag ab. Sie können es kostenlos online verlängern.' },
      ],
      questions: [
        mcQuestion(1, 'Wann ist das Vorstellungsgespräch in der Bäckerei?', ['Montag, 14 Uhr', 'Dienstag, 10 Uhr', 'Freitag, 14 Uhr'], 0, 'Frau Weber schlägt Montag um 14 Uhr vor.', 'المقابلة يوم الإثنين الساعة 14.'),
        rfQuestion(2, 'Die Verlängerung des Buchs kostet 5 Euro.', 'falsch', 'Man kann es kostenlos online verlängern.', 'تمديد استعارة الكتاب مجاني عبر الإنترنت.'),
      ],
    },
  ],
};

export const BASIC_SCHREIBEN_SETS: Record<'A1' | 'A2', readonly TelcSchreibenSet[]> = {
  A1: [
    {
      theme: 'Formular & Hotelanfrage',
      taskType: 'Start Deutsch 1 · Formular + kurze Mitteilung',
      title: 'Hotelzimmer für ein Wochenende buchen',
      situationDe:
        'Teil 1 (Formular): Trage gedanklich Name, Anreisedatum (14.06.), 2 Personen und Zahlungsart (Bar) ein.\nTeil 2 (Kurze Mitteilung): Schreibe eine kurze E-Mail an das Hotel „Alpenblick“ in München.',
      situationAr: 'الجزء 1: تعبئة استمارة الحجز. الجزء 2: كتابة رسالة قصيرة (حوالي 30–40 كلمة) لفندق لحجز غرفة لنهاية الأسبوع.',
      instructionsDe: 'Schreibe ca. 35–45 Wörter und beantworte alle 3 Punkte klar.',
      register: 'formell',
      minWords: 35,
      contentPoints: [
        'Formular-Check: Name, Datum (14.–16.06.) & 2 Personen nennen',
        'Fragen Sie nach dem Preis inklusive Frühstück.',
        'Fragen Sie, ob es einen Parkplatz gibt.',
      ],
      redemittel: [
        { category: 'Anrede & Buchung', phrases: ['Sehr geehrte Damen und Herren,', 'ich möchte gern ein Doppelzimmer vom ... bis ... buchen.'] },
        { category: 'Fragen & Gruß', phrases: ['Was kostet das Zimmer mit Frühstück?', 'Gibt es einen Parkplatz? Mit freundlichen Grüßen'] },
      ],
      modelSolution:
        'Sehr geehrte Damen und Herren,\n\nmein Name ist Karim Benali. Ich möchte gern ein Doppelzimmer für zwei Personen vom 14. bis 16. Juni buchen. Was kostet das Zimmer mit Frühstück? Gibt es auch einen Parkplatz am Hotel? Ich bezahle gern bar.\n\nMit freundlichen Grüßen\nKarim Benali',
      modelSolutionNotesDe: 'Kompakte, fehlerfreie Start-Deutsch-1-Mitteilung mit Formularangaben und allen 3 Leitpunkten.',
    },
    {
      theme: 'Formular & Kursanmeldung',
      taskType: 'Start Deutsch 1 · Formular + kurze Mitteilung',
      title: 'Anmeldung zum Deutschkurs A1',
      situationDe:
        'Teil 1 (Formular): Name, Wohnort, Kurszeit (Abendkurs), Telefonnummer.\nTeil 2 (Kurze Mitteilung): Schreibe eine kurze Nachricht an die Volkshochschule.',
      situationAr: 'الجزء 1: بيانات الاستمارة. الجزء 2: رسالة قصيرة لمدرسة اللغات للتسجيل في دورة مسائية.',
      instructionsDe: 'Schreibe eine höfliche kurze E-Mail (mind. 35 Wörter).',
      register: 'formell',
      minWords: 35,
      contentPoints: [
        'Sie möchten einen Abendkurs Deutsch A1 besuchen.',
        'Wann beginnt der nächste Kurs?',
        'Wie viel kostet der Kurs?',
      ],
      redemittel: [
        { category: 'Beginn', phrases: ['Sehr geehrte Damen und Herren,', 'ich möchte mich für den A1-Abendkurs anmelden.'] },
        { category: 'Schluss', phrases: ['Wann beginnt der Kurs und was kostet er?', 'Vielen Dank! Mit freundlichen Grüßen'] },
      ],
      modelSolution:
        'Sehr geehrte Damen und Herren,\n\nich wohne in Köln und möchte gern einen Abendkurs Deutsch A1 besuchen. Wann beginnt der nächste Kurs und wie viel kostet er? Bitte schreiben Sie mir kurz zurück.\n\nVielen Dank und mit freundlichen Grüßen\nNadia Haddad',
      modelSolutionNotesDe: 'Alle drei Fragen sind präzise und höflich im A1-Rahmen beantwortet.',
    },
    {
      theme: 'Formular & Einladung',
      taskType: 'Start Deutsch 1 · Kurze Mitteilung',
      title: 'Einladung zum Kaffee am Sonntag',
      situationDe: 'Du hast eine neue Wohnung und möchtest deine Freundin Anna am Sonntag einladen.',
      situationAr: 'لديك شقة جديدة وتريد دعوة صديقتك آنا لشرب القهوة يوم الأحد.',
      instructionsDe: 'Schreibe eine kurze informelle Nachricht (mind. 35 Wörter).',
      register: 'informell',
      minWords: 35,
      contentPoints: [
        'Warum schreibst du?',
        'Wann soll Anna kommen und wie ist die Adresse?',
        'Bitte um Antwort.',
      ],
      redemittel: [
        { category: 'Einladung', phrases: ['Liebe Anna,', 'ich habe eine neue Wohnung! Komm doch am Sonntag um 15 Uhr vorbei.'] },
        { category: 'Abschluss', phrases: ['Meine Adresse ist ...', 'Hast du Zeit? Liebe Grüße'] },
      ],
      modelSolution:
        'Liebe Anna,\n\nich habe endlich eine neue Wohnung! Ich möchte dich am Sonntag um 15 Uhr zu Kaffee und Kuchen einladen. Meine neue Adresse ist Parkstraße 14. Hast du Zeit? Bitte schreib mir kurz!\n\nLiebe Grüße\nSalma',
      modelSolutionNotesDe: 'Freundlicher A1-Stil („du“), klare Zeit, Adresse und Rückfrage.',
    },
    {
      theme: 'Formular & Arzttermin',
      taskType: 'Start Deutsch 1 · Formular + kurze Mitteilung',
      title: 'Arzttermin wegen Arbeit verschieben',
      situationDe: 'Du hast am Mittwoch um 10 Uhr einen Termin beim Zahnarzt, musst aber arbeiten.',
      situationAr: 'لديك موعد عند طبيب الأسنان يوم الأربعاء الساعة 10 ولكن لديك عمل وتريد تغيير الموعد.',
      instructionsDe: 'Schreibe eine kurze Nachricht an die Praxis (mind. 35 Wörter).',
      register: 'formell',
      minWords: 35,
      contentPoints: [
        'Warum kannst du am Mittwoch nicht kommen?',
        'Entschuldige dich.',
        'Bitte um einen neuen Termin am Freitag.',
      ],
      redemittel: [
        { category: 'Absage', phrases: ['Sehr geehrtes Praxisteam,', 'leider kann ich am Mittwoch nicht kommen, weil ...'] },
        { category: 'Neuer Termin', phrases: ['Haben Sie am Freitag einen Termin frei?', 'Vielen Dank! Mit freundlichen Grüßen'] },
      ],
      modelSolution:
        'Sehr geehrtes Praxisteam,\n\nleider kann ich meinen Termin am Mittwoch um 10 Uhr nicht wahrnehmen, weil ich arbeiten muss. Entschuldigung! Haben Sie am Freitag ab 15 Uhr einen neuen Termin frei?\n\nVielen Dank und mit freundlichen Grüßen\nOmar Alami',
      modelSolutionNotesDe: 'Höflich, kurz und alle Punkte vollständig abgedeckt.',
    },
  ],
  A2: [
    {
      theme: 'Gesundheit & Alltag',
      taskType: 'telc Deutsch A2 · Mitteilung',
      title: 'Entschuldigung für die Geburtstagsparty',
      situationDe: 'Dein Kollege Lukas hat dich zu seiner Feier eingeladen, aber du bist leider erkältet.',
      situationAr: 'دعاك زميلك لوكاس لحفلة عيد ميلاده لكنك مصاب بالزكام ولا تستطيع الحضور.',
      instructionsDe: 'Schreibe eine E-Mail (mind. 55 Wörter) mit allen 4 Punkten.',
      register: 'informell',
      minWords: 55,
      contentPoints: [
        'Bedanke dich für die Einladung.',
        'Erkläre, warum du nicht kommen kannst.',
        'Wünsche Lukas eine schöne Feier.',
        'Schlage ein Treffen nächste Woche vor.',
      ],
      redemittel: [
        { category: 'Dank & Absage', phrases: ['Lieber Lukas, vielen Dank für deine nette Einladung!', 'Leider bin ich stark erkältet und muss im Bett bleiben.'] },
        { category: 'Vorschlag', phrases: ['Ich wünsche dir eine tolle Feier!', 'Wollen wir nächste Woche zusammen Kaffee trinken?'] },
      ],
      modelSolution:
        'Lieber Lukas,\n\nvielen Dank für deine nette Einladung zu deiner Party am Samstag! Ich habe mich sehr gefreut. Leider kann ich nicht kommen, weil ich seit gestern stark erkältet bin und Fieber habe. Der Arzt hat gesagt, ich soll zu Hause bleiben.\n\nIch wünsche dir trotzdem eine wunderschöne Feier! Wollen wir uns nächste Woche am Donnerstag nach der Arbeit auf einen Kaffee treffen? Dann bringe ich dein Geschenk mit.\n\nViele Grüße\nAmine',
      modelSolutionNotesDe: 'Typische A2-E-Mail mit Nebensatz („weil“), Perfekt und konkretem Gegenvorschlag.',
    },
    {
      theme: 'Wohnen & Umzug',
      taskType: 'telc Deutsch A2 · Formelle Nachricht',
      title: 'Heizung in der Wohnung funktioniert nicht',
      situationDe: 'In deinem Wohnzimmer ist die Heizung seit zwei Tagen kalt. Schreibe an deinen Vermieter Herrn Sommer.',
      situationAr: 'التدفئة في غرفة المعيشة لا تعمل منذ يومين. اكتب رسالة رسمية إلى صاحب المنزل.',
      instructionsDe: 'Schreibe eine formelle E-Mail (mind. 55 Wörter).',
      register: 'formell',
      minWords: 55,
      contentPoints: [
        'Beschreibe das Problem genau.',
        'Seit wann ist die Heizung kaputt?',
        'Wann bist du für den Techniker zu Hause?',
        'Bitte um schnelle Hilfe.',
      ],
      redemittel: [
        { category: 'Problem', phrases: ['Sehr geehrter Herr Sommer,', 'seit zwei Tagen funktioniert die Heizung im Wohnzimmer nicht.'] },
        { category: 'Termin', phrases: ['Ich bin ab 16 Uhr zu Hause.', 'Bitte schicken Sie bald einen Techniker. Mit freundlichen Grüßen'] },
      ],
      modelSolution:
        'Sehr geehrter Herr Sommer,\n\nich schreibe Ihnen wegen der Heizung in meiner Wohnung (2. Stock links). Seit Montag wird die Heizung im Wohnzimmer leider gar nicht mehr warm, und abends ist es sehr kalt.\n\nKönnten Sie bitte schnell einen Techniker schicken? Ich arbeite vormittags, aber von Montag bis Freitag bin ich ab 16:00 Uhr zu Hause. Sie erreichen mich auch telefonisch.\n\nVielen Dank im Voraus und mit freundlichen Grüßen\nYasmine Benali',
      modelSolutionNotesDe: 'Klarer A2-Beschwerde-/Service-Ton mit Uhrzeit und höflichem Abschluss.',
    },
    {
      theme: 'Ausbildung & Arbeit',
      taskType: 'telc Deutsch A2 · Halbformelle E-Mail',
      title: 'Frage zu einem Praktikum in der Apotheke',
      situationDe: 'Du möchtest im Sommer ein zweiwöchiges Praktikum in einer Apotheke machen und schreibst an Frau Dr. Weber.',
      situationAr: 'تريد القيام بتدريب لمدة أسبوعين في صيدلية وتكتب رسالة للاستفسار عن التفاصيل.',
      instructionsDe: 'Schreibe eine höfliche E-Mail (mind. 55 Wörter).',
      register: 'formell',
      minWords: 55,
      contentPoints: [
        'Stelle dich kurz vor (Alter, Deutschkurs).',
        'Wann möchtest du das Praktikum machen?',
        'Warum interessiert dich die Arbeit in der Apotheke?',
        'Frage, welche Unterlagen du schicken sollst.',
      ],
      redemittel: [
        { category: 'Vorstellung', phrases: ['Sehr geehrte Frau Dr. Weber,', 'ich besuche zurzeit einen Deutschkurs (A2) und interessiere mich sehr für ...'] },
        { category: 'Nachfrage', phrases: ['Welche Unterlagen brauchen Sie von mir?', 'Über eine Antwort freue ich mich sehr.'] },
      ],
      modelSolution:
        'Sehr geehrte Frau Dr. Weber,\n\nmein Name ist Tarik El Idrissi, ich bin 21 Jahre alt und lerne aktuell Deutsch auf dem Niveau A2. Im Juli möchte ich gern ein zweiwöchiges Praktikum in Ihrer Apotheke machen, weil ich später im Gesundheitsbereich arbeiten möchte.\n\nHaben Sie im Juli einen Praktikumsplatz frei? Und welche Unterlagen soll ich Ihnen schicken — brauchen Sie meinen Lebenslauf und mein Zeugnis?\n\nÜber eine kurze Antwort freue ich mich sehr.\n\nMit freundlichen Grüßen\nTarik El Idrissi',
      modelSolutionNotesDe: 'Authentische A2-Anfrage mit klaren Sätzen und sauberer Anrede.',
    },
    {
      theme: 'Reisen & Freizeit',
      taskType: 'telc Deutsch A2 · Informelle Nachricht',
      title: 'Wochenendausflug nach Hamburg planen',
      situationDe: 'Du fährst bald mit deinem Freund Mehdi nach Hamburg. Schreibt euch zu Zug, Hotel und Programm.',
      situationAr: 'ستسافر مع صديقك مهدي إلى هامبورغ وتريد التخطيط للقطار والفندق والبرنامج.',
      instructionsDe: 'Schreibe eine freundliche E-Mail (mind. 55 Wörter).',
      register: 'informell',
      minWords: 55,
      contentPoints: [
        'Wann wollt ihr losfahren (Zug)?',
        'Wo wollt ihr übernachten?',
        'Was möchtest du in Hamburg sehen?',
        'Frage nach Mehdis Meinung.',
      ],
      redemittel: [
        { category: 'Planung', phrases: ['Hallo Mehdi, ich freue mich schon auf unsere Reise!', 'Sollen wir am Freitag um 16 Uhr den Zug nehmen?'] },
        { category: 'Wunsch', phrases: ['Ich möchte unbedingt den Hafen sehen.', 'Was denkst du darüber?'] },
      ],
      modelSolution:
        'Hallo Mehdi,\n\nich freue mich schon riesig auf unser Wochenende in Hamburg! Sollen wir am Freitag um 16:00 Uhr mit dem Zug fahren? Ich habe ein günstiges Hotel in der Nähe vom Hauptbahnhof gefunden.\n\nAm Samstag möchte ich unbedingt eine Hafenrundfahrt machen und das Miniatur Wunderland besuchen. Abends können wir am Wasser Fisch essen. Was meinst du dazu? Passt dir der Plan?\n\nLiebe Grüße\nSamira',
      modelSolutionNotesDe: 'Lebendige A2-Reiseplanung mit allen 4 Leitpunkten.',
    },
  ],
};

export const BASIC_SPRECHEN_SETS: readonly TelcSprechenSet[] = [
  {
    theme: 'Alltag & Einkaufen',
    title: 'Start Deutsch · Mündliche Prüfung (Vorstellen · Wortkarten · Bitten)',
    topicSummaryDe: 'Teil 1: Sich vorstellen & buchstabieren · Teil 2: Wortkarten zum Thema Einkaufen · Teil 3: Alltagsbitten formulieren.',
    parts: [
      {
        partNumber: 1,
        title: 'Sich vorstellen',
        taskDescriptionDe: 'Stelle dich kurz vor: Name, Alter, Land, Wohnort, Sprachen, Beruf/Schule und Hobbys. Buchstabiere danach deinen Nachnamen.',
        taskDescriptionAr: 'عرّف بنفسك: الاسم، العمر، البلد، السكن، اللغات، العمل/الدراسة، والهوايات، ثم تهجّ اسم العائلة.',
        guidingQuestions: ['Wie heißen Sie und woher kommen Sie?', 'Wo wohnen Sie jetzt und was machen Sie beruflich?', 'Welche Sprachen sprechen Sie und was sind Ihre Hobbys?'],
        redemittel: [
          { de: 'Mein Name ist ... und ich komme aus ...', ar: 'اسمي ... وأنا من ...' },
          { de: 'Ich wohne in ... und lerne Deutsch.', ar: 'أسكن في ... وأتعلم الألمانية.' },
          { de: 'In meiner Freizeit koche ich gern und treibe Sport.', ar: 'في وقت فراغي أحب الطبخ وممارسة الرياضة.' },
        ],
        sampleDialogue: [
          { speaker: 'Prüfling', text: 'Guten Tag! Ich heiße Nadia Benali, ich bin 23 Jahre alt und komme aus Marokko. Jetzt wohne ich in Köln und lerne Deutsch.' },
          { speaker: 'Prüfer', text: 'Können Sie bitte Ihren Nachnamen buchstabieren?' },
          { speaker: 'Prüfling', text: 'Gern: B – E – N – A – L – I.' },
        ],
      },
      {
        partNumber: 2,
        title: 'Wortkarten · Thema Einkaufen',
        taskDescriptionDe: 'Ziehe eine Wortkarte („Supermarkt“, „Obst“, „Preis“, „Wochenende“) und stelle deinem Partner eine Frage. Dein Partner antwortet.',
        taskDescriptionAr: 'اسحب بطاقة كلمة (سوبرماركت، فواكه، سعر، نهاية الأسبوع) واطرح سؤالاً على زميلك ليجيب عليه.',
        guidingQuestions: ['Wortkarte „Supermarkt“: Wo kaufen Sie normalerweise ein?', 'Wortkarte „Obst“: Welches Obst essen Sie am liebsten?', 'Wortkarte „Preis“: Achten Sie beim Einkaufen auf Sonderangebote?'],
        redemittel: [
          { de: 'Wo kaufen Sie am liebsten frisches Obst?', ar: 'من أين تفضل شراء الفواكه الطازجة؟' },
          { de: 'Ich gehe meistens am Samstag auf den Wochenmarkt.', ar: 'أذهب غالباً يوم السبت إلى السوق الأسبوعي.' },
        ],
        sampleDialogue: [
          { speaker: 'Partner A', text: 'Wortkarte „Obst“: Essen Sie jeden Tag Obst?' },
          { speaker: 'Partner B', text: 'Ja, sehr gern! Morgens esse ich meistens einen Apfel oder eine Banane.' },
        ],
      },
      {
        partNumber: 3,
        title: 'Bitten formulieren & reagieren',
        taskDescriptionDe: 'Formuliere höfliche Bitten zu Bildkarten (z. B. Fenster öffnen, Stift leihen, Foto machen) und reagiere freundlich.',
        taskDescriptionAr: 'اطلب طلبات مهذبة (فتح النافذة، استعارة قلم، التقاط صورة) ورد عليها بلباقة.',
        guidingQuestions: ['Kannst du bitte das Fenster aufmachen?', 'Könnten Sie mir kurz einen Kugelschreiber leihen?', 'Darf ich hier ein Foto machen?'],
        redemittel: [
          { de: 'Könnten Sie mir bitte ... geben?', ar: 'هل يمكنك من فضلك أن تعطيني ...؟' },
          { de: 'Ja, natürlich! Hier bitte sehr.', ar: 'نعم بالطبع! تفضل.' },
        ],
        sampleDialogue: [
          { speaker: 'Partner A', text: 'Entschuldigung, es ist sehr warm hier. Kannst du bitte das Fenster öffnen?' },
          { speaker: 'Partner B', text: 'Klar, kein Problem! Ich mache es sofort auf.' },
        ],
      },
    ],
  },
  {
    theme: 'Gesundheit & Freizeit',
    title: 'Start Deutsch · Mündliche Prüfung (Sport · Ernährung · Alltag)',
    topicSummaryDe: 'Vorstellung, Wortkarten rund um Gesundheit & Freizeit sowie höfliche Bitten im Alltag.',
    parts: [
      {
        partNumber: 1,
        title: 'Sich vorstellen',
        taskDescriptionDe: 'Stelle dich vor und nenne deine Telefonnummer oder Postleitzahl auf Deutsch.',
        taskDescriptionAr: 'عرّف بنفسك واذكر رقم هاتفك أو الرمز البريدي بالألمانية.',
        guidingQuestions: ['Wie alt sind Sie?', 'Welche Sprachen sprechen Sie?', 'Wie ist Ihre Telefonnummer?'],
        redemittel: [
          { de: 'Ich spreche Arabisch, Französisch und ein bisschen Deutsch.', ar: 'أتحدث العربية والفرنسية وقليلاً من الألمانية.' },
          { de: 'Meine Telefonnummer ist null – eins – sieben ...', ar: 'رقم هاتفي هو ...' },
        ],
        sampleDialogue: [
          { speaker: 'Prüfling', text: 'Hallo, ich bin Karim, 25 Jahre alt. Ich komme aus Rabat und mache bald eine Ausbildung in Deutschland.' },
          { speaker: 'Prüfer', text: 'Was machen Sie gern am Wochenende?' },
          { speaker: 'Prüfling', text: 'Am Wochenende spiele ich gern Fußball und treffe Freunde.' },
        ],
      },
      {
        partNumber: 2,
        title: 'Wortkarten · Thema Gesundheit & Freizeit',
        taskDescriptionDe: 'Stellt euch gegenseitig Fragen zu den Wortkarten: „Sport“, „Frühstück“, „Arzt“, „Schlaf“.',
        taskDescriptionAr: 'تبادلا الأسئلة حول بطاقات الكلمات: الرياضة، الإفطار، الطبيب، النوم.',
        guidingQuestions: ['Wortkarte „Sport“: Welchen Sport machen Sie?', 'Wortkarte „Frühstück“: Was essen Sie morgens?', 'Wortkarte „Schlaf“: Wie viele Stunden schlafen Sie?'],
        redemittel: [
          { de: 'Wie oft treiben Sie Sport pro Woche?', ar: 'كم مرة تمارس الرياضة في الأسبوع؟' },
          { de: 'Ich gehe zweimal pro Woche joggen.', ar: 'أذهب للركض مرتين في الأسبوع.' },
        ],
        sampleDialogue: [
          { speaker: 'Partner A', text: 'Wortkarte „Frühstück“: Was trinken Sie morgens zum Frühstück?' },
          { speaker: 'Partner B', text: 'Morgens trinke ich immer Tee mit Minze und esse Brot mit Käse.' },
        ],
      },
      {
        partNumber: 3,
        title: 'Bitten formulieren (Praxis & Alltag)',
        taskDescriptionDe: 'Formuliere Bitten zu den Karten: „Wasser bringen“, „Langsamer sprechen“, „Tasche halten“.',
        taskDescriptionAr: 'صُغ طلبات مهذبة حول: إحضار ماء، التحدث ببطء، حمل الحقيبة.',
        guidingQuestions: ['Könnten Sie bitte etwas langsamer sprechen?', 'Kannst du mir bitte ein Glas Wasser bringen?'],
        redemittel: [
          { de: 'Entschuldigung, könnten Sie das bitte wiederholen?', ar: 'عذراً، هل يمكنك إعادة ذلك من فضلك؟' },
          { de: 'Sehr gern, ich spreche langsamer.', ar: 'بكل سرور، سأتحدث ببطء أكثر.' },
        ],
        sampleDialogue: [
          { speaker: 'Partner A', text: 'Könnten Sie bitte etwas langsamer sprechen? Ich lerne noch Deutsch.' },
          { speaker: 'Partner B', text: 'Natürlich, sehr gern!' },
        ],
      },
    ],
  },
  {
    theme: 'Wohnen & Nachbarschaft',
    title: 'Start Deutsch · Mündliche Prüfung (Wohnen · Möbel · Einladung)',
    topicSummaryDe: 'Vorstellung, Wortkarten zum Thema Wohnen und gemeinsame Planung einer kleinen Einladung.',
    parts: [
      {
        partNumber: 1,
        title: 'Sich vorstellen',
        taskDescriptionDe: 'Erzähle kurz von dir und wie du wohnst (Wohnung, Haus, WG).',
        taskDescriptionAr: 'تحدث باختصار عن نفسك وعن سكنك.',
        guidingQuestions: ['Wohnen Sie in einer Wohnung oder in einem Haus?', 'Mit wem wohnen Sie zusammen?'],
        redemittel: [
          { de: 'Ich wohne in einer kleinen Wohnung mit Balkon.', ar: 'أسكن في شقة صغيرة بشرفة.' },
          { de: 'Meine Wohnung liegt in der Nähe vom Bahnhof.', ar: 'شقتي قريبة من المحطة.' },
        ],
        sampleDialogue: [
          { speaker: 'Prüfling', text: 'Ich heiße Yasmine und wohne seit einem Jahr in Stuttgart in einer Zweizimmerwohnung.' },
        ],
      },
      {
        partNumber: 2,
        title: 'Wortkarten · Thema Wohnen',
        taskDescriptionDe: 'Stellt Fragen zu den Wortkarten: „Küche“, „Miete“, „Nachbarn“, „Balkon“.',
        taskDescriptionAr: 'اطرحوا أسئلة حول بطاقات: المطبخ، الإيجار، الجيران، الشرفة.',
        guidingQuestions: ['Wortkarte „Küche“: Kochen Sie gern zu Hause?', 'Wortkarte „Nachbarn“: Sind Ihre Nachbarn nett?'],
        redemittel: [
          { de: 'Haben Sie einen Balkon oder einen Garten?', ar: 'هل لديك شرفة أم حديقة؟' },
          { de: 'Ja, im Sommer sitze ich abends gern auf dem Balkon.', ar: 'نعم، في الصيف أحب الجلوس على الشرفة مساءً.' },
        ],
        sampleDialogue: [
          { speaker: 'Partner A', text: 'Wortkarte „Küche“: Ist Ihre Küche groß?' },
          { speaker: 'Partner B', text: 'Sie ist klein, aber modern und hell. Ich koche dort sehr gern.' },
        ],
      },
      {
        partNumber: 3,
        title: 'Etwas gemeinsam planen (A2)',
        taskDescriptionDe: 'Ihr möchtet am Samstag zusammen kochen. Plant Uhrzeit, Einkauf und Gericht.',
        taskDescriptionAr: 'تريدان الطبخ معاً يوم السبت. خططا للوقت والتسوق والوجبة.',
        guidingQuestions: ['Was wollen wir kochen?', 'Wann gehen wir einkaufen?', 'Wer bringt Getränke mit?'],
        redemittel: [
          { de: 'Wollen wir am Samstag um 17 Uhr kochen?', ar: 'هل نطبخ يوم السبت الساعة 17؟' },
          { de: 'Gute Idee! Ich kaufe Gemüse und du bringst Brot mit.', ar: 'فكرة رائعة! سأشتري الخضار وأنت تحضر الخبز.' },
        ],
        sampleDialogue: [
          { speaker: 'Partner A', text: 'Wollen wir am Samstag zusammen Pasta mit Gemüse kochen?' },
          { speaker: 'Partner B', text: 'Ja, super! Ich bringe die Nudeln und den Salat mit.' },
        ],
      },
    ],
  },
  {
    theme: 'Reisen & Beruf',
    title: 'Start Deutsch · Mündliche Prüfung (Reisen · Verkehr · Arbeit)',
    topicSummaryDe: 'Vorstellung, Wortkarten zu Reisen & Arbeit sowie gemeinsame Ausflugsplanung.',
    parts: [
      {
        partNumber: 1,
        title: 'Sich vorstellen',
        taskDescriptionDe: 'Stelle dich kurz vor und erzähle, welchen Beruf du lernst oder machst.',
        taskDescriptionAr: 'عرّف بنفسك واذكر مهنتك أو دراستك.',
        guidingQuestions: ['Was sind Sie von Beruf?', 'Wohin reisen Sie gern?'],
        redemittel: [
          { de: 'Ich bin Krankenpfleger / Student von Beruf.', ar: 'مهنتي ممرض / أنا طالب.' },
          { de: 'Im Urlaub fahre ich am liebsten ans Meer.', ar: 'في العطلة أفضل السفر إلى البحر.' },
        ],
        sampleDialogue: [
          { speaker: 'Prüfling', text: 'Hallo, ich heiße Omar. Ich arbeite als Elektriker und lerne Deutsch für Deutschland.' },
        ],
      },
      {
        partNumber: 2,
        title: 'Wortkarten · Thema Reisen & Verkehr',
        taskDescriptionDe: 'Wortkarten: „Zug“, „Hotel“, „Koffer“, „Sommerurlaub“.',
        taskDescriptionAr: 'بطاقات الكلمات: القطار، الفندق، الحقيبة، عطلة الصيف.',
        guidingQuestions: ['Wortkarte „Zug“: Fahren Sie lieber mit dem Zug oder mit dem Auto?', 'Wortkarte „Sommerurlaub“: Wohin fahren Sie im Sommer?'],
        redemittel: [
          { de: 'Wie kommen Sie morgens zur Arbeit?', ar: 'كيف تذهب صباحاً إلى العمل؟' },
          { de: 'Ich nehme immer die Straßenbahn.', ar: 'أستقل الترام دائماً.' },
        ],
        sampleDialogue: [
          { speaker: 'Partner A', text: 'Wortkarte „Zug“: Fahren Sie gern mit dem Zug?' },
          { speaker: 'Partner B', text: 'Ja, im Zug kann ich bequem sitzen und Deutsch lernen.' },
        ],
      },
      {
        partNumber: 3,
        title: 'Gemeinsam einen Ausflug planen',
        taskDescriptionDe: 'Plant zusammen einen Tagesausflug am Sonntag (Ort, Verkehrsmittel, Uhrzeit).',
        taskDescriptionAr: 'خططا معاً لرحلة ليوم واحد يوم الأحد (المكان، وسيلة النقل، التوقيت).',
        guidingQuestions: ['Wohin fahren wir?', 'Fahren wir mit dem Zug oder Bus?', 'Wann treffen wir uns am Bahnhof?'],
        redemittel: [
          { de: 'Sollen wir am Sonntag nach Heidelberg fahren?', ar: 'هل نسافر يوم الأحد إلى هايدلبرغ؟' },
          { de: 'Perfekt, treffen wir uns um 9 Uhr am Hauptbahnhof!', ar: 'ممتاز، نلتقي الساعة 9 في المحطة الرئيسية!' },
        ],
        sampleDialogue: [
          { speaker: 'Partner A', text: 'Hast du am Sonntag Zeit für einen Ausflug in die Berge?' },
          { speaker: 'Partner B', text: 'Ja, sehr gern! Nehmen wir den Zug um 9:30 Uhr?' },
        ],
      },
    ],
  },
];
