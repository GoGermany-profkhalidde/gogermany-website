import type {
  LiveExamQuestion,
  LiveHoerenPart,
  LiveLesenPart,
  LiveSprachbausteinePart,
} from '../types/liveAiGenerator';
import type {
  TelcHoerenSet,
  TelcLesenSet,
  TelcSchreibenSet,
  TelcSprachbausteineSet,
  TelcSprechenSet,
} from './telcModelBankBasic';

const rf = (
  n: number,
  prompt: string,
  correct: 'richtig' | 'falsch',
  explanationDe: string,
  explanationAr: string,
  targetTextLabel?: string
): LiveExamQuestion => ({
  id: `g-rf-${n}`,
  number: n,
  prompt,
  targetTextLabel,
  options: [
    { key: 'richtig', label: 'Richtig' },
    { key: 'falsch', label: 'Falsch' },
  ],
  correctKey: correct,
  explanationDe,
  explanationAr,
});

const mc = (
  n: number,
  prompt: string,
  a: string,
  b: string,
  c: string,
  correctKey: 'a' | 'b' | 'c',
  explanationDe: string,
  explanationAr: string,
  targetTextLabel?: string
): LiveExamQuestion => ({
  id: `g-mc-${n}`,
  number: n,
  prompt,
  targetTextLabel,
  options: [
    { key: 'a', label: a },
    { key: 'b', label: b },
    { key: 'c', label: c },
  ],
  correctKey,
  explanationDe,
  explanationAr,
});

const ab = (
  n: number,
  prompt: string,
  a: string,
  b: string,
  correctKey: 'a' | 'b',
  explanationDe: string,
  explanationAr: string
): LiveExamQuestion => ({
  id: `g-ab-${n}`,
  number: n,
  prompt,
  options: [
    { key: 'a', label: a },
    { key: 'b', label: b },
  ],
  correctKey,
  explanationDe,
  explanationAr,
});

function buildWbSet(
  theme: string,
  textTitle: string,
  clozeText: string,
  wordBank: { key: string; word: string }[],
  answers: [number, string, string, string][]
): TelcSprachbausteineSet {
  const byKey = new Map<string, string>(wordBank.map((w) => [w.key, w.word]));
  const keys = wordBank.map((w) => w.key);
  const questions: LiveExamQuestion[] = answers.map(([n, correctKey, de, ar], idx) => {
    const distractors = keys.filter((k) => k !== correctKey).slice(idx % 3, (idx % 3) + 3);
    const chosenKeys = [correctKey, ...distractors];
    return {
      id: `g-sb2-${n}`,
      number: n,
      prompt: `Welches Wort passt in Lücke [${n}]?`,
      options: chosenKeys.map((k) => ({ key: k, label: byKey.get(k) ?? k })),
      correctKey,
      explanationDe: de,
      explanationAr: ar,
    };
  });
  return { theme, textTitle, clozeText, wordBank, questions };
}

/* ============================================================================
 * GOETHE A1 & A2 (START DEUTSCH 1 / GOETHE-ZERTIFIKAT A2) — 4 SETS PER PART
 * ============================================================================ */

export const GOETHE_BASIC_LESEN: Record<LiveLesenPart, readonly TelcLesenSet[]> = {
  teil1: [
    {
      theme: 'E-Mail: Geburtstagsfest in München',
      partTitleDe: 'Lesen Teil 1 · Kurze Nachrichten & E-Mails (Richtig / Falsch)',
      instructionsDe: 'Lesen Sie die beiden kurzen Nachrichten und entscheiden Sie: Richtig oder Falsch?',
      instructionsAr: 'اقرأ الرسالتين القصيرتين وحدد ما إذا كانت العبارات صحيحة (Richtig) أم خاطئة (Falsch).',
      texts: [
        {
          id: 'gb1-1a',
          label: 'E-Mail 1',
          title: 'Einladung am Samstag',
          body: 'Liebe Sara, ich feiere am Samstag um 18 Uhr meinen Geburtstag im Garten hinter meinem Haus. Du musst nichts zu essen mitbringen, ich koche selbst. Nur wenn es regnet, treffen wir uns im Café „Linde“ neben dem Bahnhof. Bis bald, Lukas.',
        },
        {
          id: 'gb1-1b',
          label: 'Nachricht 2',
          title: 'Kursraum geändert',
          body: 'Hallo zusammen! Unser Deutschkurs A2 findet am Donnerstag nicht in Raum 204, sondern in Raum 108 im ersten Stock statt. Der Unterricht beginnt wie immer um 9:00 Uhr. Bitte bringen Sie das Arbeitsbuch mit. Ihre Lehrerin Frau Weber.',
        },
      ],
      questions: [
        rf(1, 'Lukas möchte am Samstag im Café „Linde“ feiern, auch bei schönem Wetter.', 'falsch', 'Im Café treffen sie sich nur, wenn es regnet.', 'يلتقون في المقهى فقط إذا أمطرت السماء.', 'E-Mail 1'),
        rf(2, 'Sara braucht kein Essen zur Feier mitzubringen.', 'richtig', 'Lukas schreibt: „Du musst nichts zu essen mitbringen, ich koche selbst.“', 'يكتب لوكاس أنه لا داعي لإحضار طعام لأنه سيطبخ بنفسه.', 'E-Mail 1'),
        rf(3, 'Am Donnerstag hat der Deutschkurs einen neuen Raum.', 'richtig', 'Statt Raum 204 ist der Kurs in Raum 108.', 'نعم، تغيرت القاعة من 204 إلى 108.', 'Nachricht 2'),
        rf(4, 'Der Kurs beginnt am Donnerstag später als sonst.', 'falsch', 'Der Unterricht beginnt wie immer um 9:00 Uhr.', 'تبدأ الحصة في الساعة التاسعة كالمعتاد.', 'Nachricht 2'),
        rf(5, 'Die Kursteilnehmer sollen am Donnerstag ihr Arbeitsbuch mitnehmen.', 'richtig', 'Frau Weber bittet: „Bitte bringen Sie das Arbeitsbuch mit.“', 'طلبت المعلمة إحضار كتاب التمارين.', 'Nachricht 2'),
      ],
    },
    {
      theme: 'Nachrichten: Umzug & Arzttermin',
      partTitleDe: 'Lesen Teil 1 · Kurze Nachrichten & E-Mails (Richtig / Falsch)',
      instructionsDe: 'Lesen Sie die kurzen Texte und kreuzen Sie Richtig oder Falsch an.',
      instructionsAr: 'اقرأ النصوص القصيرة واختر صحيح أو خطأ.',
      texts: [
        {
          id: 'gb1-2a',
          label: 'SMS 1',
          title: 'Hilfe beim Umzug',
          body: 'Hi Karim, am Sonntag ziehen wir in die neue Wohnung in der Schillerstraße 12 ein. Ab 10 Uhr tragen wir die Kartons. Wenn du Zeit hast, komm gern vorbei! Mittags bestellen wir Pizza für alle Helfer. Danke, Tim.',
        },
        {
          id: 'gb1-2b',
          label: 'E-Mail 2',
          title: 'Zahnarztpraxis Dr. Klein',
          body: 'Sehr geehrter Herr Haddad, Ihr Termin am Dienstag um 14:30 Uhr muss leider verschoben werden. Können Sie am Mittwoch um 16:00 Uhr kommen? Bitte rufen Sie uns bis Montag 12 Uhr an. Mit freundlichen Grüßen, Praxis Dr. Klein.',
        },
      ],
      questions: [
        rf(1, 'Tim zieht am Sonntag in eine neue Wohnung um.', 'richtig', 'Am Sonntag ziehen sie in die Schillerstraße 12 ein.', 'نعم، سينتقل تيم يوم الأحد إلى الشقة الجديدة.', 'SMS 1'),
        rf(2, 'Die Helfer müssen ihr Mittagessen selbst bezahlen.', 'falsch', 'Tim bestellt mittags Pizza für alle Helfer.', 'تيم سيطلب البيتزا لجميع المساعدين.', 'SMS 1'),
        rf(3, 'Herr Haddad hat seinen Termin am Dienstag wie geplant.', 'falsch', 'Der Termin am Dienstag muss verschoben werden.', 'تم تأجيل موعد يوم الثلاثاء.', 'E-Mail 2'),
        rf(4, 'Die Praxis schlägt einen neuen Termin am Mittwochnachmittag vor.', 'richtig', 'Neuer Vorschlag: Mittwoch um 16:00 Uhr.', 'اقترحت العيادة الأربعاء الساعة الرابعة عصراً.', 'E-Mail 2'),
        rf(5, 'Herr Haddad soll der Praxis eine E-Mail schreiben.', 'falsch', 'Die Praxis bittet um einen Anruf bis Montag 12 Uhr.', 'طلبت العيادة الاتصال هاتفياً وليس إرسال بريد إلكتروني.', 'E-Mail 2'),
      ],
    },
    {
      theme: 'Alltag: Sportverein & Familienbesuch',
      partTitleDe: 'Lesen Teil 1 · Kurze Nachrichten & E-Mails (Richtig / Falsch)',
      instructionsDe: 'Lesen Sie die Mitteilungen und prüfen Sie die Aussagen.',
      instructionsAr: 'اقرأ الرسائل وتحقق من صحة العبارات.',
      texts: [
        {
          id: 'gb1-3a',
          label: 'E-Mail 1',
          title: 'Schwimmkurs im Hallenbad',
          body: 'Liebe Mitglieder, unser Schwimmkurs startet nach den Ferien am 5. Mai. Der Kurs ist jeden Dienstag von 19 bis 20 Uhr. Bitte kommen Sie 15 Minuten vorher an die Kasse, um die neue Mitgliedskarte abzuholen.',
        },
        {
          id: 'gb1-3b',
          label: 'Nachricht 2',
          title: 'Ankunft am Bahnhof',
          body: 'Hallo Mama, mein Zug aus Hamburg hat 20 Minuten Verspätung. Ich komme erst um 17:40 Uhr auf Gleis 4 an. Du brauchst nicht am Bahnsteig zu warten, ich nehme einfach die Straßenbahn Nummer 3 direkt nach Hause. Kuss, Lina.',
        },
      ],
      questions: [
        rf(1, 'Der Schwimmkurs findet ab dem 5. Mai dienstags abends statt.', 'richtig', 'Start 5. Mai, jeden Dienstag 19–20 Uhr.', 'نعم، تبدأ الدورة في 5 مايو كل ثلاثاء مساءً.', 'E-Mail 1'),
        rf(2, 'Man bekommt die neue Mitgliedskarte per Post.', 'falsch', 'Man holt sie 15 Minuten vor Kursbeginn an der Kasse ab.', 'يتم استلام البطاقة من الصندوق قبل الحصة بـ 15 دقيقة.', 'E-Mail 1'),
        rf(3, 'Linas Zug kommt pünktlich an.', 'falsch', 'Der Zug hat 20 Minuten Verspätung.', 'القطار متأخر 20 دقيقة.', 'Nachricht 2'),
        rf(4, 'Lina möchte, dass ihre Mutter sie am Gleis 4 abholt.', 'falsch', 'Sie schreibt, die Mutter braucht nicht zu warten.', 'قالت لأمها إنها لا تحتاج للانتظار على الرصيف.', 'Nachricht 2'),
        rf(5, 'Lina fährt mit der Straßenbahn nach Hause.', 'richtig', 'Sie nimmt die Straßenbahn Nummer 3 direkt nach Hause.', 'ستستقل الترام رقم 3 مباشرة إلى المنزل.', 'Nachricht 2'),
      ],
    },
    {
      theme: 'Beruf & Freizeit: Praktikum & Flohmarkt',
      partTitleDe: 'Lesen Teil 1 · Kurze Nachrichten & E-Mails (Richtig / Falsch)',
      instructionsDe: 'Lesen Sie die beiden kurzen E-Mails und entscheiden Sie: Richtig oder Falsch?',
      instructionsAr: 'اقرأ الرسالتين القصيرتين وحدد صحيح أم خطأ.',
      texts: [
        {
          id: 'gb1-4a',
          label: 'E-Mail 1',
          title: 'Erster Tag im Praktikum',
          body: 'Hallo Herr Nouri, herzlich willkommen in unserer Bäckerei! Ihr Praktikum beginnt am Montag um 7:30 Uhr. Arbeitskleidung bekommen Sie von uns. Bitte bringen Sie nur feste, saubere Schuhe und Ihren Ausweis mit. Beste Grüße, Bäckerei König.',
        },
        {
          id: 'gb1-4b',
          label: 'Notiz 2',
          title: 'Fahrrad zu verkaufen',
          body: 'Ich verkaufe mein grünes Damenfahrrad. Es ist drei Jahre alt, fährt super und hat neues Licht. Preis: 95 Euro. Man kann es abends ab 18 Uhr in der Gartenstraße ansehen und ausprobieren. Telefon: 0176 445512.',
        },
      ],
      questions: [
        rf(1, 'Herr Nouri muss seine Arbeitskleidung selbst kaufen.', 'falsch', 'Arbeitskleidung bekommt er von der Bäckerei.', 'المخبز يوفر ملابس العمل مجاناً.', 'E-Mail 1'),
        rf(2, 'Herr Nouri soll am Montag seinen Ausweis mitbringen.', 'richtig', '„Bitte bringen Sie nur feste, saubere Schuhe und Ihren Ausweis mit.“', 'يجب إحضار حذاء متين وبطاقة الهوية.', 'E-Mail 1'),
        rf(3, 'Das Fahrrad ist ganz neu.', 'falsch', 'Es ist drei Jahre alt; nur das Licht ist neu.', 'الدراجة عمرها ثلاث سنوات، المصباح فقط جديد.', 'Notiz 2'),
        rf(4, 'Man darf das Fahrrad vor dem Kauf testen.', 'richtig', 'Man kann es ansehen und ausprobieren.', 'يمكن معاينة الدراجة وتجربتها قبل الشراء.', 'Notiz 2'),
        rf(5, 'Man kann das Fahrrad schon morgens um 9 Uhr ansehen.', 'falsch', 'Besichtigung ist erst abends ab 18 Uhr möglich.', 'المعاينة متاحة فقط في المساء بدءاً من الساعة السادسة.', 'Notiz 2'),
      ],
    },
  ],
  teil2: [
    {
      theme: 'Wegweiser & Websites: Reisen & Kultur',
      partTitleDe: 'Lesen Teil 2 · Wegweiser & Websites zuordnen (a oder b)',
      instructionsDe: 'Lesen Sie die Aufgaben und wählen Sie die passende Information bzw. Website (a oder b).',
      instructionsAr: 'اقرأ الموقف واختر الموقع أو اللوحة الإرشادية المناسبة (a أو b).',
      texts: [
        {
          id: 'gb2-1a',
          label: 'Info A',
          title: 'www.stadtbus-nord.de',
          body: 'Aktuelle Fahrpläne, Monatstickets für Bus und Straßenbahn, Nachtlinien am Wochenende. Kinder unter 6 Jahren fahren kostenlos.',
        },
        {
          id: 'gb2-1b',
          label: 'Info B',
          title: 'www.bahnhof-reisen.de',
          body: 'Fernzüge durch ganz Deutschland, günstige Sparpreise ab 19,90 €, Sitzplatzreservierung und Gruppenkarten für Reisen über 100 km.',
        },
      ],
      questions: [
        ab(1, 'Sie möchten jeden Tag mit dem Bus zur Arbeit fahren und suchen ein Monatsticket.', 'www.stadtbus-nord.de', 'www.bahnhof-reisen.de', 'a', 'Monatstickets für Bus und Straßenbahn gibt es auf stadtbus-nord.de.', 'تذاكر الحافلات الشهرية موجودة على موقع stadtbus-nord.de.'),
        ab(2, 'Sie planen am Wochenende eine Zugreise von Köln nach Berlin.', 'www.stadtbus-nord.de', 'www.bahnhof-reisen.de', 'b', 'Fernzüge durch ganz Deutschland bietet bahnhof-reisen.de.', 'قطارات المسافات الطويلة عبر ألمانيا يوفرها bahnhof-reisen.de.'),
        ab(3, 'Sie möchten wissen, ob Ihr 4-jähriger Sohn im Stadtbus bezahlen muss.', 'www.stadtbus-nord.de', 'www.bahnhof-reisen.de', 'a', 'Auf stadtbus-nord.de steht: Kinder unter 6 Jahren fahren kostenlos.', 'المعلومة حول ركوب الأطفال دون السادسة مجاناً موجودة في Info A.'),
        ab(4, 'Sie reisen mit Freunden in eine andere Stadt und möchten Plätze reservieren.', 'www.stadtbus-nord.de', 'www.bahnhof-reisen.de', 'b', 'Sitzplatzreservierung und Gruppenkarten stehen auf bahnhof-reisen.de.', 'حجز المقاعد وتذاكر المجموعات في bahnhof-reisen.de.'),
      ],
    },
    {
      theme: 'Wegweiser im Kaufhaus & Rathaus',
      partTitleDe: 'Lesen Teil 2 · Wegweiser im Gebäude (a oder b)',
      instructionsDe: 'Wo finden Sie die gesuchte Abteilung? Wählen Sie a oder b.',
      instructionsAr: 'أين تجد القسم المطلوب؟ اختر a أو b.',
      texts: [
        {
          id: 'gb2-2a',
          label: 'Tafel A',
          title: 'Kaufhaus Zentrum — Etagen',
          body: 'UG: Lebensmittel & Bäckerei · EG: Parfüm & Bücher · 1. OG: Damen- und Herrenmode · 2. OG: Kinderspielzeug & Sport · 3. OG: Café & Kundentoiletten.',
        },
        {
          id: 'gb2-2b',
          label: 'Tafel B',
          title: 'Bürgeramt — Wegweiser',
          body: 'EG Raum 10: Anmeldung & Meldebescheinigung · 1. OG Raum 112: Reisepass & Personalausweis · 2. OG Raum 205: Führerschein & Kfz-Zulassung.',
        },
      ],
      questions: [
        ab(1, 'Sie möchten einen Fußball für Ihren Sohn kaufen. Wohin gehen Sie im Kaufhaus?', 'Ins 2. OG', 'Ins EG', 'a', 'Kinderspielzeug & Sport befinden sich im 2. OG.', 'قسم الألعاب والرياضة في الطابق الثاني (2. OG).'),
        ab(2, 'Sie sind neu in der Stadt und müssen Ihre Wohnung anmelden.', 'EG Raum 10', '2. OG Raum 205', 'a', 'Anmeldung & Meldebescheinigung sind im EG Raum 10.', 'تسجيل السكن يتم في الطابق الأرضي غرفة 10.'),
        ab(3, 'Sie brauchen einen neuen Personalausweis.', '1. OG Raum 112', 'EG Raum 10', 'a', 'Reisepass & Personalausweis werden im 1. OG Raum 112 bearbeitet.', 'استخراج الهوية في الطابق الأول غرفة 112.'),
        ab(4, 'Sie möchten nach dem Einkaufen im Kaufhaus einen Kaffee trinken.', 'Im UG', 'Im 3. OG', 'b', 'Das Café ist im 3. OG.', 'المقهى يقع في الطابق الثالث (3. OG).'),
      ],
    },
    {
      theme: 'Websites: Sprachschule & Bibliothek',
      partTitleDe: 'Lesen Teil 2 · Online-Angebote vergleichen (a oder b)',
      instructionsDe: 'Welches Angebot passt zu jeder Situation? Wählen Sie a oder b.',
      instructionsAr: 'أي عرض يناسب كل موقف؟ اختر a أو b.',
      texts: [
        {
          id: 'gb2-3a',
          label: 'Angebot A',
          title: 'Volkshochschule Aktiv',
          body: 'Abendkurse für Deutsch A1–B2, Computerkurse für Anfänger und Kochabende. Anmeldung online oder dienstags im Büro.',
        },
        {
          id: 'gb2-3b',
          label: 'Angebot B',
          title: 'Stadtbibliothek am Markt',
          body: 'Über 40.000 Bücher, Hörbücher, Filme und ruhige Lernplätze mit kostenlosem WLAN. Ausleihe für Schüler und Studenten gratis.',
        },
      ],
      questions: [
        ab(1, 'Sie arbeiten tagsüber und möchten abends Deutsch lernen.', 'Volkshochschule Aktiv', 'Stadtbibliothek am Markt', 'a', 'Abendkurse für Deutsch bietet die Volkshochschule Aktiv.', 'دورات الألمانية المسائية في Volkshochschule Aktiv.'),
        ab(2, 'Sie suchen einen ruhigen Platz mit WLAN, um für eine Prüfung zu lernen.', 'Volkshochschule Aktiv', 'Stadtbibliothek am Markt', 'b', 'Ruhige Lernplätze mit kostenlosem WLAN gibt es in der Stadtbibliothek.', 'أماكن الدراسة الهادئة مع واي فاي مجاني في المكتبة.'),
        ab(3, 'Sie möchten kostenlos deutsche Hörbücher ausleihen.', 'Volkshochschule Aktiv', 'Stadtbibliothek am Markt', 'b', 'Hörbücher zum Ausleihen bietet die Stadtbibliothek.', 'الكتب الصوتية للاستعارة متوفرة في المكتبة.'),
        ab(4, 'Sie möchten lernen, besser mit dem Computer zu arbeiten.', 'Volkshochschule Aktiv', 'Stadtbibliothek am Markt', 'a', 'Computerkurse für Anfänger gibt es bei der Volkshochschule Aktiv.', 'دورات الحاسوب للمبتدئين في Volkshochschule Aktiv.'),
      ],
    },
    {
      theme: 'Websites: Wohnung & Hotel',
      partTitleDe: 'Lesen Teil 2 · Angebote unterscheiden (a oder b)',
      instructionsDe: 'Lesen Sie die Kurzbeschreibungen und wählen Sie das passende Portal.',
      instructionsAr: 'اقرأ الوصف القصير واختر الموقع المناسب.',
      texts: [
        {
          id: 'gb2-4a',
          label: 'Portal A',
          title: 'www.wg-zimmer-fix.de',
          body: 'Möblierte Zimmer in Wohngemeinschaften für Studenten und Auszubildende. Miete ab 380 € warm, Mindestdauer 3 Monate.',
        },
        {
          id: 'gb2-4b',
          label: 'Portal B',
          title: 'www.hotel-sparfuchs.de',
          body: 'Kurzurlaub für 1 bis 7 Nächte: günstige Doppelzimmer mit Frühstück im Stadtzentrum, kostenlose Stornierung bis 18 Uhr am Anreisetag.',
        },
      ],
      questions: [
        ab(1, 'Sie machen für ein halbes Jahr ein Praktikum und suchen ein Zimmer.', 'www.wg-zimmer-fix.de', 'www.hotel-sparfuchs.de', 'a', 'Längere Aufenthalte (ab 3 Monaten) in einer WG bietet wg-zimmer-fix.de.', 'غرف السكن المشترك لمدة أطول من 3 أشهر في Portal A.'),
        ab(2, 'Sie besuchen am Wochenende eine Messe und brauchen ein Zimmer für zwei Nächte.', 'www.wg-zimmer-fix.de', 'www.hotel-sparfuchs.de', 'b', 'Kurzaufenthalte von 1 bis 7 Nächten bietet hotel-sparfuchs.de.', 'الإقامة القصيرة لليلتين مع الإفطار في Portal B.'),
        ab(3, 'Sie möchten ein Zimmer inklusive Frühstück im Stadtzentrum buchen.', 'www.wg-zimmer-fix.de', 'www.hotel-sparfuchs.de', 'b', 'Doppelzimmer mit Frühstück im Zentrum gibt es bei hotel-sparfuchs.de.', 'غرف مع إفطار في وسط المدينة متوفرة في Portal B.'),
        ab(4, 'Sie haben noch keine Möbel und suchen ein günstiges Zimmer für die Ausbildung.', 'www.wg-zimmer-fix.de', 'www.hotel-sparfuchs.de', 'a', 'Möblierte WG-Zimmer für Auszubildende stehen auf wg-zimmer-fix.de.', 'غرف مفروشة للمتدربين في Portal A.'),
      ],
    },
  ],
  teil3: [
    {
      theme: 'Schilder: Arzt, Bahnhof & Supermarkt',
      partTitleDe: 'Lesen Teil 3 · Schilder & öffentliche Hinweise (Richtig / Falsch)',
      instructionsDe: 'Lesen Sie die Schilder und entscheiden Sie: Richtig oder Falsch?',
      instructionsAr: 'اقرأ اللوحات الإرشادية وحدد ما إذا كانت العبارة صحيحة أم خاطئة.',
      texts: [
        { id: 'gb3-1a', label: 'Schild 1', title: 'Apotheke am Markt', body: 'Öffnungszeiten: Mo–Fr 8:00–18:30 Uhr, Sa 9:00–13:00 Uhr. Sonntags geschlossen. Notdienst-Apotheke siehe Aushang links.' },
        { id: 'gb3-1b', label: 'Schild 2', title: 'Im Bus', body: 'Bitte vor der Fahrt Fahrkarte entwerten! Essen und offene Getränke sind im Bus nicht erlaubt. Fahrräder nur außerhalb der Stoßzeit (9–15 Uhr).' },
        { id: 'gb3-1c', label: 'Schild 3', title: 'Parkhaus Mitte', body: 'Erste Stunde: 2,00 €. Jede weitere Stunde: 1,50 €. Bitte zahlen Sie am Automaten vor der Ausfahrt — nur Kartenzahlung möglich!' },
      ],
      questions: [
        rf(1, 'Am Samstagnachmittag um 15 Uhr kann man in der Apotheke Medikamente kaufen.', 'falsch', 'Samstags schließt die Apotheke schon um 13:00 Uhr.', 'تغلق الصيدلية يوم السبت الساعة الواحدة ظهراً.', 'Schild 1'),
        rf(2, 'Im Bus darf man keinen offenen Kaffee trinken.', 'richtig', 'Essen und offene Getränke sind im Bus nicht erlaubt.', 'المشروبات المفتوحة ممنوعة داخل الحافلة.', 'Schild 2'),
        rf(3, 'Um 11 Uhr vormittags darf man ein Fahrrad im Bus mitnehmen.', 'richtig', 'Zwischen 9 und 15 Uhr ist die Fahrradmitnahme erlaubt.', 'مسموح اصطحاب الدراجة بين الساعة 9 و15.', 'Schild 2'),
        rf(4, 'Im Parkhaus Mitte kann man bar mit Münzen bezahlen.', 'falsch', 'Auf dem Schild steht: „nur Kartenzahlung möglich!“', 'الدفع في المرآب متاح بالبطاقة فقط.', 'Schild 3'),
      ],
    },
    {
      theme: 'Hinweise: Schwimmbad, Museum & Praxis',
      partTitleDe: 'Lesen Teil 3 · Schilder & öffentliche Hinweise (Richtig / Falsch)',
      instructionsDe: 'Lesen Sie die Aushänge und prüfen Sie die Aussagen.',
      instructionsAr: 'اقرأ الإعلانات المعلقة وحدد صحيح أم خطأ.',
      texts: [
        { id: 'gb3-2a', label: 'Schild 1', title: 'Stadtmuseum', body: 'Eintritt: Erwachsene 6 €, Schüler und Studierende frei. Fotografieren ohne Blitz erlaubt. Montags wegen Reinigung geschlossen.' },
        { id: 'gb3-2b', label: 'Schild 2', title: 'Arztpraxis Dr. Sommer', body: 'Rezepte und Überweisungen können ohne Termin abgeholt werden (Mo–Do 10–12 Uhr). Bitte Versichertenkarte immer mitbringen!' },
        { id: 'gb3-2c', label: 'Schild 3', title: 'Waschsalon', body: 'Letzter Waschgang beginnt um 21:00 Uhr. Waschmittel ist im Preis (4 €) enthalten. Bitte keine Haustiere mitbringen.' },
      ],
      questions: [
        rf(1, 'Studierende müssen im Stadtmuseum 6 Euro bezahlen.', 'falsch', 'Für Schüler und Studierende ist der Eintritt frei.', 'الدخول للطلاب مجاني.', 'Schild 1'),
        rf(2, 'Man darf im Museum Fotos mit Blitz machen.', 'falsch', 'Fotografieren ist nur ohne Blitz erlaubt.', 'التصوير مسموح بدون فلاش فقط.', 'Schild 1'),
        rf(3, 'Für ein Rezept braucht man bei Dr. Sommer keinen Termin.', 'richtig', 'Rezepte können Mo–Do 10–12 Uhr ohne Termin abgeholt werden.', 'يمكن استلام الوصفة الطبية دون موعد.', 'Schild 2'),
        rf(4, 'Im Waschsalon muss man sein eigenes Waschmittel mitbringen.', 'falsch', 'Waschmittel ist bereits im Preis von 4 € enthalten.', 'مسحوق الغسيل مشمول في السعر.', 'Schild 3'),
      ],
    },
    {
      theme: 'Hinweise: Hausordnung & Freizeit',
      partTitleDe: 'Lesen Teil 3 · Schilder & öffentliche Hinweise (Richtig / Falsch)',
      instructionsDe: 'Entscheiden Sie für jede Aussage: Richtig oder Falsch?',
      instructionsAr: 'حدد لكل عبارة: صحيح أم خطأ.',
      texts: [
        { id: 'gb3-3a', label: 'Schild 1', title: 'Hausordnung', body: 'Nachtruhe gilt von 22:00 bis 6:00 Uhr sowie sonntags ganztägig. Bitte Fahrräder nur im Fahrradkeller, nicht im Treppenhaus abstellen.' },
        { id: 'gb3-3b', label: 'Schild 2', title: 'Bäckerei Sonnenschein', body: 'Ab 18 Uhr alle Brötchen und Brote 30 % günstiger! Sonntagmorgen frisch geöffnet von 7:30 bis 11:30 Uhr.' },
        { id: 'gb3-3c', label: 'Schild 3', title: 'Fitnessstudio FitLife', body: 'Bitte immer ein eigenes Handtuch auf die Geräte legen und saubere Sportschuhe tragen. Probetraining dienstags kostenlos.' },
      ],
      questions: [
        rf(1, 'Man darf sein Fahrrad im Treppenhaus abstellen.', 'falsch', 'Fahrräder gehören nur in den Fahrradkeller.', 'يُمنع وضع الدراجات في درج البناية.', 'Schild 1'),
        rf(2, 'Die Bäckerei Sonnenschein ist am Sonntagvormittag geöffnet.', 'richtig', 'Sonntags von 7:30 bis 11:30 Uhr geöffnet.', 'المخبز مفتوح صباح الأحد.', 'Schild 2'),
        rf(3, 'Abends ab 18 Uhr kosten Brötchen in der Bäckerei weniger.', 'richtig', 'Ab 18 Uhr gibt es 30 % Rabatt.', 'تتوفر خصومات بنسبة 30% بدءاً من السادسة مساءً.', 'Schild 2'),
        rf(4, 'Im Fitnessstudio bekommt man kostenlos ein Handtuch für die Geräte.', 'falsch', 'Man muss ein eigenes Handtuch mitbringen.', 'يجب إحضار منشفة شخصية.', 'Schild 3'),
      ],
    },
    {
      theme: 'Hinweise: Post, Schule & Park',
      partTitleDe: 'Lesen Teil 3 · Schilder & öffentliche Hinweise (Richtig / Falsch)',
      instructionsDe: 'Lesen Sie die Hinweise und wählen Sie Richtig oder Falsch.',
      instructionsAr: 'اقرأ الإرشادات واختر صحيح أو خطأ.',
      texts: [
        { id: 'gb3-4a', label: 'Schild 1', title: 'Paketshop', body: 'Pakete werden 7 Werktage aufbewahrt. Zur Abholung benötigen Sie Ihren Personalausweis oder Reisepass sowie die Abholkarte.' },
        { id: 'gb3-4b', label: 'Schild 2', title: 'Stadtpark', body: 'Grillen ist nur auf der markierten Grillwiese am Südteich erlaubt. Hunde bitte an der Leine führen. Park schließt um 22 Uhr.' },
        { id: 'gb3-4c', label: 'Schild 3', title: 'Sprachzentrum', body: 'Anmeldung für Prüfungen spätestens 4 Wochen vor dem Prüfungstermin im Sekretariat (Raum 02). Prüfungsgebühr per Überweisung.' },
      ],
      questions: [
        rf(1, 'Ohne Ausweis kann man im Paketshop kein Paket abholen.', 'richtig', 'Personalausweis oder Reisepass ist zur Abholung nötig.', 'الهوية أو جواز السفر ضروريان لاستلام الطرد.', 'Schild 1'),
        rf(2, 'Man darf überall im Stadtpark grillen.', 'falsch', 'Grillen ist nur auf der markierten Grillwiese am Südteich erlaubt.', 'الشواء مسموح فقط في المنطقة المحددة.', 'Schild 2'),
        rf(3, 'Hunde dürfen im Stadtpark frei ohne Leine laufen.', 'falsch', 'Hunde müssen an der Leine geführt werden.', 'يجب تقييد الكلاب بالمقود.', 'Schild 2'),
        rf(4, 'Man kann sich noch eine Woche vor der Prüfung anmelden.', 'falsch', 'Anmeldung spätestens 4 Wochen vorher.', 'يجب التسجيل قبل 4 أسابيع على الأقل.', 'Schild 3'),
      ],
    },
  ],
};

export const GOETHE_BASIC_SB: Record<LiveSprachbausteinePart, readonly TelcSprachbausteineSet[]> = {
  teil1: [
    {
      theme: 'E-Mail an die Sprachschule',
      textTitle: 'Anmeldung zum A2-Kurs',
      clozeText:
        'Sehr geehrte Damen und Herren,\nich wohne [1] zwei Monaten in Frankfurt und [2] gern einen Deutschkurs besuchen. Morgens arbeite ich, [3] habe ich nur am Abend Zeit. Wann [4] der nächste A2-Kurs? Wie viel [5] das Lehrbuch? Ich freue mich [6] Ihre Antwort.\nMit freundlichen Grüßen\nRami Mansour',
      questions: [
        mc(1, 'Lücke [1]', 'seit', 'vor', 'nach', 'a', '„seit“ + Dativ beschreibt eine Zeitspanne bis heute.', 'نستخدم seit لمدة مستمرة حتى الآن.'),
        mc(2, 'Lücke [2]', 'möchte', 'möchten', 'möchtest', 'a', '1. Person Singular: ich möchte.', 'التصريف مع ich هو möchte.'),
        mc(3, 'Lücke [3]', 'deshalb', 'weil', 'ob', 'a', 'Nach „deshalb“ folgt das Verb direkt an Position 2.', 'بعد deshalb يأتي الفعل مباشرة في المركز الثاني.'),
        mc(4, 'Lücke [4]', 'beginnt', 'beginnen', 'beginnst', 'a', 'Subjekt „der nächste A2-Kurs“ (Singular) → beginnt.', 'الفاعل مفرد لذا نستخدم beginnt.'),
        mc(5, 'Lücke [5]', 'kostet', 'kosten', 'kostest', 'a', 'Subjekt „das Lehrbuch“ (Singular) → kostet.', 'الفاعل مفرد (das Lehrbuch) فيكون الفعل kostet.'),
        mc(6, 'Lücke [6]', 'auf', 'mit', 'aus', 'a', 'Feste Verbindung: sich freuen auf + Akkusativ.', 'التركيب الصحيح هو sich freuen auf.'),
      ],
    },
    {
      theme: 'Brief aus dem Urlaub',
      textTitle: 'Grüße vom Bodensee',
      clozeText:
        'Liebe Nadia,\nseit Montag [1] wir am Bodensee. Das Wetter ist wunderbar und wir fahren jeden Tag [2] dem Fahrrad am See entlang. Gestern haben wir [3] altes Schloss besucht. Am Abend [4] wir in einem kleinen Restaurant gegessen. Am Sonntag fahren wir wieder [5] Hause. Ich zeige [6] bald alle Fotos!\nLiebe Grüße, Amina',
      questions: [
        mc(1, 'Lücke [1]', 'sind', 'haben', 'werden', 'a', 'Ortsangabe mit „sein“: wir sind am Bodensee.', 'للمكان نستخدم الفعل sein مع wir ← sind.'),
        mc(2, 'Lücke [2]', 'mit', 'zu', 'bei', 'a', 'Verkehrsmittel: mit dem Fahrrad fahren.', 'مع وسائل النقل نستخدم mit.'),
        mc(3, 'Lücke [3]', 'ein', 'eine', 'einen', 'a', '„das Schloss“ ist neutral im Akkusativ → ein.', 'كلمة Schloss محايد في النصب لذا نستخدم ein.'),
        mc(4, 'Lücke [4]', 'haben', 'sind', 'waren', 'a', 'Perfekt von „essen“ wird mit „haben“ gebildet.', 'الماضي التام للفعل essen يأخذ haben.'),
        mc(5, 'Lücke [5]', 'nach', 'zu', 'in', 'a', 'Feste Wendung für Richtung: nach Hause fahren.', 'التعبير الثابت للعودة للمنزل هو nach Hause.'),
        mc(6, 'Lücke [6]', 'dir', 'dich', 'du', 'a', '„zeigen“ + Dativ der Person → dir.', 'الفعل zeigen يأخذ الشخص في الداتيف dir.'),
      ],
    },
    {
      theme: 'Einladung zum Essen',
      textTitle: 'Wochenende bei uns',
      clozeText:
        'Hallo Lukas,\nwie geht es [1]? Am Samstagabend koche ich Couscous und [2] dich herzlich ein! Kannst du [3] 19 Uhr kommen? Wenn du möchtest, [4] du gern deine Schwester mitbringen. Schreib mir bitte kurz, [5] du Zeit hast. Wir freuen uns [6] dich!\nBis Samstag, Youssef',
      questions: [
        mc(1, 'Lücke [1]', 'dir', 'dich', 'du', 'a', 'Feste Redewendung: Wie geht es dir? (Dativ).', 'السؤال الثابت عن الحال يأخذ الداتيف dir.'),
        mc(2, 'Lücke [2]', 'lade', 'lädt', 'einlade', 'a', 'Trennbares Verb „einladen“: ich lade ... ein.', 'الفعل المنفصل einladen يُصرّف ich lade ... ein.'),
        mc(3, 'Lücke [3]', 'um', 'am', 'im', 'a', 'Vor genauen Uhrzeiten steht immer „um“.', 'قبل الساعات نستخدم um دائماً.'),
        mc(4, 'Lücke [4]', 'kannst', 'kann', 'könnt', 'a', '2. Person Singular von „können“ → du kannst.', 'مع الضمير du يصبح الفعل kannst.'),
        mc(5, 'Lücke [5]', 'ob', 'weil', 'denn', 'a', 'Indirekte Ja/Nein-Frage → ob.', 'للسؤال غير المباشر نستخدم ob.'),
        mc(6, 'Lücke [6]', 'auf', 'über', 'bei', 'a', 'Zukünftiges Treffen: sich freuen auf.', 'للحدث المستقبلي نستخدم sich freuen auf.'),
      ],
    },
    {
      theme: 'Wohnungssuche per E-Mail',
      textTitle: 'Interesse an der 2-Zimmer-Wohnung',
      clozeText:
        'Sehr geehrte Frau Brandt,\nich habe [1] Anzeige im Internet gelesen und interessiere mich sehr [2] die Wohnung in der Parkstraße. Ich arbeite [3] Krankenpfleger im Klinikum und bin ruhig [4] zuverlässig. Wann [5] ich die Wohnung besichtigen? Vielen Dank im [6]!\nMit freundlichen Grüßen\nOmar Al-Mansoor',
      questions: [
        mc(1, 'Lücke [1]', 'Ihre', 'Ihr', 'Ihrem', 'a', '„die Anzeige“ ist feminin Akkusativ → Ihre Anzeige.', 'كلمة Anzeige مؤنث في النصب لذا نستخدم Ihre.'),
        mc(2, 'Lücke [2]', 'für', 'über', 'an', 'a', 'Feste Verbindung: sich interessieren für + Akkusativ.', 'الفعل sich interessieren يأخذ حرف الجر für.'),
        mc(3, 'Lücke [3]', 'als', 'wie', 'für', 'a', 'Berufsbezeichnung ohne Artikel: arbeiten als.', 'قبل المهنة نستخدم als.'),
        mc(4, 'Lücke [4]', 'und', 'aber', 'oder', 'a', 'Zwei positive Eigenschaften werden mit „und“ verbunden.', 'نربط صفتين إيجابيتين بـ und.'),
        mc(5, 'Lücke [5]', 'kann', 'kannst', 'können', 'a', '1. Person Singular: ich kann.', 'التصريف مع ich هو kann.'),
        mc(6, 'Lücke [6]', 'Voraus', 'Morgen', 'Anfang', 'a', 'Feste Briefformel: Vielen Dank im Voraus.', 'الصيغة الرسمية الثابتة هي Vielen Dank im Voraus.'),
      ],
    },
  ],
  teil2: [
    buildWbSet(
      'Alltag in der neuen Stadt',
      'Mein erster Monat in Köln',
      'Seit vier Wochen wohne ich in Köln. Meine neue Wohnung ist sehr [1] und liegt direkt neben einer Haltestelle. Jeden Morgen [2] ich mit der Straßenbahn zum Deutschkurs. Die Lehrerin [3] alles sehr geduldig. Nach dem Unterricht kaufe ich oft frisches Obst auf dem [4]. Am Wochenende treffe ich neue [5] im Park. Ich fühle mich hier schon sehr [6].',
      [
        { key: 'a', word: 'hell' },
        { key: 'b', word: 'fahre' },
        { key: 'c', word: 'erklärt' },
        { key: 'd', word: 'Markt' },
        { key: 'e', word: 'Freunde' },
        { key: 'f', word: 'wohl' },
        { key: 'g', word: 'spät' },
        { key: 'h', word: 'kalt' },
      ],
      [
        [1, 'a', 'Eine Wohnung ist „hell“ (mit viel Licht).', 'الشقة مضيئة (hell).'],
        [2, 'b', 'Mit der Straßenbahn → ich fahre.', 'مع الترام نستخدم الفعل fahre.'],
        [3, 'c', 'Die Lehrerin „erklärt“ den Stoff.', 'المعلمة تشرح (erklärt).'],
        [4, 'd', 'Frisches Obst kauft man auf dem „Markt“.', 'نشتري الفواكه الطازجة من السوق (Markt).'],
        [5, 'e', 'Im Park trifft man „Freunde“.', 'ألتقي بأصدقاء جدد (Freunde).'],
        [6, 'f', 'Feste Wendung: sich wohl fühlen.', 'التعبير الثابت sich wohl fühlen (أشعر بالراحة).'],
      ]
    ),
    buildWbSet(
      'Arztbesuch & Gesundheit',
      'Gute Besserung',
      'Gestern hatte ich starkes [1] und Halsschmerzen. Deshalb bin ich morgens sofort zum [2] gegangen. Im Wartezimmer musste ich nur zehn Minuten [3]. Der Arzt hat mich untersucht und ein [4] für die Apotheke geschrieben. Außerdem soll ich viel warmen [5] trinken und drei Tage im Bett [6].',
      [
        { key: 'a', word: 'Fieber' },
        { key: 'b', word: 'Arzt' },
        { key: 'c', word: 'warten' },
        { key: 'd', word: 'Rezept' },
        { key: 'e', word: 'Tee' },
        { key: 'f', word: 'bleiben' },
        { key: 'g', word: 'Ticket' },
        { key: 'h', word: 'tanzen' },
      ],
      [
        [1, 'a', 'Starkes „Fieber“ passt zu Halsschmerzen.', 'حمى شديدة (Fieber).'],
        [2, 'b', 'Wenn man krank ist, geht man zum „Arzt“.', 'نذهب إلى الطبيب (Arzt).'],
        [3, 'c', 'Im Wartezimmer muss man „warten“.', 'في غرفة الانتظار ننتظر (warten).'],
        [4, 'd', 'Für die Apotheke schreibt der Arzt ein „Rezept“.', 'يكتب الطبيب وصفة طبية (Rezept).'],
        [5, 'e', 'Warmen „Tee“ trinken hilft bei Halsschmerzen.', 'شرب الشاي الدافئ (Tee).'],
        [6, 'f', 'Im Bett „bleiben“.', 'البقاء في السرير (bleiben).'],
      ]
    ),
    buildWbSet(
      'Reisen mit der Bahn',
      'Ausflug nach Dresden',
      'Am Samstag machen wir einen [1] nach Dresden. Die Fahrkarten haben wir schon online [2]. Unser Zug fährt um 8:15 Uhr auf [3] 7 ab. Für die Fahrt nehmen wir Brötchen und Wasser [4]. In Dresden möchten wir zuerst die Altstadt [5] und am Nachmittag ein Museum besuchen. Um 20 Uhr kommen wir wieder [6].',
      [
        { key: 'a', word: 'Ausflug' },
        { key: 'b', word: 'gebucht' },
        { key: 'c', word: 'Gleis' },
        { key: 'd', word: 'mit' },
        { key: 'e', word: 'besichtigen' },
        { key: 'f', word: 'zurück' },
        { key: 'g', word: 'teuer' },
        { key: 'h', word: 'schlafen' },
      ],
      [
        [1, 'a', 'Einen „Ausflug“ machen.', 'القيام برحلة يومية (Ausflug).'],
        [2, 'b', 'Fahrkarten online „buchen“ → gebucht.', 'حجزنا التذاكر عبر الإنترنت (gebucht).'],
        [3, 'c', 'Züge fahren auf einem „Gleis“ ab.', 'ينطلق القطار من الرصيف (Gleis).'],
        [4, 'd', 'Trennbares Verb „mitnehmen“ → nehmen ... mit.', 'نأخذ معنا (mit).'],
        [5, 'e', 'Eine Altstadt „besichtigen“.', 'زيارة ومشاهدة المدينة القديمة (besichtigen).'],
        [6, 'f', 'Trennbares Verb „zurückkommen“ → kommen ... zurück.', 'نعود (zurück).'],
      ]
    ),
    buildWbSet(
      'Einkaufen & Kochen',
      'Abendessen mit Freunden',
      'Heute Abend kommen vier Freunde zum Essen. Zuerst schreibe ich eine [1] für den Supermarkt. Ich brauche frisches [2], Reis, Tomaten und Olivenöl. Beim Einkaufen vergesse ich fast das [3], aber an der Kasse fällt es mir wieder ein. Zu Hause [4] ich das Gemüse und decke den [5]. Alle sagen später, das Essen war sehr [6].',
      [
        { key: 'a', word: 'Einkaufsliste' },
        { key: 'b', word: 'Gemüse' },
        { key: 'c', word: 'Salz' },
        { key: 'd', word: 'koche' },
        { key: 'e', word: 'Tisch' },
        { key: 'f', word: 'lecker' },
        { key: 'g', word: 'Koffer' },
        { key: 'h', word: 'Schuh' },
      ],
      [
        [1, 'a', 'Vor dem Supermarkt schreibt man eine „Einkaufsliste“.', 'قائمة تسوق (Einkaufsliste).'],
        [2, 'b', 'Frisches „Gemüse“ passt zu Tomaten.', 'خضروات طازجة (Gemüse).'],
        [3, 'c', 'Zum Kochen braucht man „Salz“.', 'الملح للطبخ (Salz).'],
        [4, 'd', 'Gemüse „koche“ ich zu Hause.', 'أطبخ الخضار (koche).'],
        [5, 'e', 'Feste Verbindung: den „Tisch“ decken.', 'تجهيز المائدة (den Tisch decken).'],
        [6, 'f', 'Gutes Essen ist „lecker“.', 'الطعام كان لذيذاً (lecker).'],
      ]
    ),
  ],
};

export const GOETHE_BASIC_HOEREN: Record<LiveHoerenPart, readonly TelcHoerenSet[]> = {
  teil1: [
    {
      theme: 'Alltagsgespräche: Einkauf & Verabredung',
      audioContextDe: 'Goethe A1/A2 Hören Teil 1 · Drei kurze Alltagsgespräche (zweimal hören).',
      transcript: [
        { speaker: 'Verkäuferin', text: 'Guten Tag! Die blauen Jacken kosten heute nur 45 Euro statt 60 Euro. Welche Größe brauchen Sie?' },
        { speaker: 'Kunde', text: 'Größe M, bitte. Haben Sie sie auch in Schwarz?' },
        { speaker: 'Verkäuferin', text: 'In Schwarz leider nur in L, aber in Blau haben wir M noch da.' },
        { speaker: 'Freundin', text: 'Wann treffen wir uns vorm Kino? Der Film fängt um 20:15 Uhr an.' },
        { speaker: 'Freund', text: 'Lass uns um 19:45 Uhr kommen, dann können wir noch gemütlich Popcorn kaufen.' },
      ],
      questions: [
        mc(1, 'Wie viel kostet die blaue Jacke heute?', '45 Euro', '60 Euro', '54 Euro', 'a', 'Heute kostet sie im Angebot 45 Euro.', 'سعر السترة اليوم 45 يورو.'),
        mc(2, 'Welche Farbe gibt es noch in Größe M?', 'Blau', 'Schwarz', 'Grün', 'a', 'Nur in Blau ist Größe M noch vorhanden.', 'اللون الأزرق فقط متوفر بمقاس M.'),
        mc(3, 'Wann möchten sich die Freunde treffen?', 'Um 19:45 Uhr', 'Um 20:15 Uhr', 'Um 19:15 Uhr', 'a', 'Sie treffen sich um 19:45 Uhr vor dem Kino.', 'سيلتقيان الساعة 19:45.'),
      ],
    },
    {
      theme: 'Alltagsgespräche: Restaurant & Bahnhof',
      audioContextDe: 'Goethe A1/A2 Hören Teil 1 · Kurze Gespräche im Alltag.',
      transcript: [
        { speaker: 'Kellner', text: 'Was möchten Sie trinken? Wir haben frischen Apfelsaft und Mineralwasser.' },
        { speaker: 'Gast', text: 'Ein großes Glas Mineralwasser ohne Kohlensäure und eine Gemüsesuppe, bitte.' },
        { speaker: 'Passagier', text: 'Entschuldigung, fährt dieser Bus zum Hauptbahnhof?' },
        { speaker: 'Fahrerin', text: 'Nein, das ist die Linie 14 zum Stadion. Nehmen Sie die Linie 6 auf der anderen Straßenseite.' },
      ],
      questions: [
        mc(1, 'Was bestellt der Gast zu trinken?', 'Mineralwasser ohne Kohlensäure', 'Frischen Apfelsaft', 'Kaffee mit Milch', 'a', 'Der Gast bestellt stilles Mineralwasser.', 'طلب الضيف ماءً معدنياً بدون غاز.'),
        mc(2, 'Welche Linie fährt zum Hauptbahnhof?', 'Linie 6', 'Linie 14', 'Linie 4', 'a', 'Die Linie 6 auf der anderen Straßenseite fährt zum Hauptbahnhof.', 'الخط رقم 6 يتجه إلى المحطة الرئيسية.'),
        mc(3, 'Wohin fährt der Bus Linie 14?', 'Zum Stadion', 'Zum Flughafen', 'Ins Zentrum', 'a', 'Die Fahrerin sagt: „Linie 14 zum Stadion“.', 'الخط 14 يتجه إلى الملعب.'),
      ],
    },
    {
      theme: 'Alltagsgespräche: Sport & Wetter',
      audioContextDe: 'Goethe A1/A2 Hören Teil 1 · Kurze Gespräche unter Freunden.',
      transcript: [
        { speaker: 'Anna', text: 'Gehen wir morgen Nachmittag im Park joggen?' },
        { speaker: 'Ben', text: 'Morgen soll es stark regnen. Wie wäre es stattdessen mit Tischtennis in der Sporthalle?' },
        { speaker: 'Anna', text: 'Gute Idee! Ich reserviere gleich einen Tisch für 16 Uhr.' },
      ],
      questions: [
        mc(1, 'Warum möchte Ben nicht im Park joggen?', 'Weil es regnen soll.', 'Weil er krank ist.', 'Weil er arbeiten muss.', 'a', 'Ben sagt, dass es morgen stark regnen soll.', 'لأن التوقعات تشير إلى مطر غزير غداً.'),
        mc(2, 'Was möchten Anna und Ben stattdessen machen?', 'Tischtennis spielen', 'Ins Schwimmbad gehen', 'Ins Kino gehen', 'a', 'Sie spielen Tischtennis in der Sporthalle.', 'سيلعبان تنس الطاولة في القاعة.'),
        mc(3, 'Um wie viel Uhr reserviert Anna den Tisch?', 'Um 16 Uhr', 'Um 15 Uhr', 'Um 18 Uhr', 'a', 'Anna reserviert für 16 Uhr.', 'تحجز آنا الطاولة للساعة الرابعة عصراً.'),
      ],
    },
    {
      theme: 'Alltagsgespräche: Sprachkurs & Wochenende',
      audioContextDe: 'Goethe A1/A2 Hören Teil 1 · Kurze Dialoge im Kurs.',
      transcript: [
        { speaker: 'Tarek', text: 'Hast du schon das neue Wörterbuch gekauft?' },
        { speaker: 'Mona', text: 'Nein, ich habe es mir kostenlos in der Bibliothek ausgeliehen. Das spart 22 Euro.' },
        { speaker: 'Tarek', text: 'Super Tipp! Dann gehe ich nach dem Kurs um 13 Uhr auch dorthin.' },
      ],
      questions: [
        mc(1, 'Woher hat Mona das Wörterbuch?', 'Aus der Bibliothek', 'Aus der Buchhandlung', 'Von ihrem Lehrer', 'a', 'Mona hat es in der Bibliothek ausgeliehen.', 'استعارته منى من المكتبة.'),
        mc(2, 'Wie viel Geld spart Mona dadurch?', '22 Euro', '13 Euro', '12 Euro', 'a', 'Mona spart 22 Euro.', 'توفر منى 22 يورو.'),
        mc(3, 'Wann möchte Tarek in die Bibliothek gehen?', 'Um 13 Uhr', 'Morgen früh', 'Am Samstag', 'a', 'Er geht nach dem Kurs um 13 Uhr dorthin.', 'سيذهب طارق الساعة الواحدة بعد الدرس.'),
      ],
    },
  ],
  teil2: [
    {
      theme: 'Durchsagen: Bahnhof & Kaufhaus',
      audioContextDe: 'Goethe A1/A2 Hören Teil 2 · Öffentliche Durchsagen (Richtig / Falsch).',
      transcript: [
        { speaker: 'Bahnhof-Durchsage', text: 'Achtung auf Gleis 5: Der Regionalexpress nach Stuttgart fährt heute ausnahmsweise von Gleis 8 ab. Die Abfahrtszeit bleibt 14:22 Uhr.' },
        { speaker: 'Kaufhaus-Durchsage', text: 'Liebe Kundinnen und Kunden, unsere Spielwarenabteilung im zweiten Stock schließt heute schon um 18 Uhr wegen Umbauarbeiten. Alle anderen Etagen bleiben bis 20 Uhr geöffnet.' },
      ],
      questions: [
        rf(1, 'Der Zug nach Stuttgart fährt heute von Gleis 8 ab.', 'richtig', 'Gleiswechsel von Gleis 5 auf Gleis 8.', 'نعم، تغير الرصيف إلى الرصيف 8.'),
        rf(2, 'Der Zug nach Stuttgart hat Verspätung.', 'falsch', 'Die Abfahrtszeit bleibt 14:22 Uhr.', 'موعد الانطلاق بقي كما هو 14:22.'),
        rf(3, 'Das ganze Kaufhaus schließt heute um 18 Uhr.', 'falsch', 'Nur die Spielwarenabteilung im 2. Stock schließt um 18 Uhr.', 'قسم الألعاب فقط يغلق الساعة السادسة.'),
      ],
    },
    {
      theme: 'Durchsagen: Flughafen & Supermarkt',
      audioContextDe: 'Goethe A1/A2 Hören Teil 2 · Durchsagen im Alltag.',
      transcript: [
        { speaker: 'Flughafen', text: 'Letzter Aufruf für Flug LH 412 nach Wien: Bitte begeben Sie sich sofort zu Ausgang B14. Das Boarding endet in fünf Minuten.' },
        { speaker: 'Supermarkt', text: 'Achtung: Der Fahrer des weißen Kleinwagens mit dem Kennzeichen K-AB 204 wird gebeten, sofort sein Fahrzeug umzuparken — Sie blockieren die Ausfahrt.' },
      ],
      questions: [
        rf(1, 'Der Flug nach Wien geht von Ausgang B14 ab.', 'richtig', 'Ausgang B14 wird genannt.', 'الرحلة إلى فيينا من البوابة B14.'),
        rf(2, 'Das Einsteigen dauert noch eine halbe Stunde.', 'falsch', 'Das Boarding endet in fünf Minuten.', 'ينتهي الصعود للطائرة خلال خمس دقائق.'),
        rf(3, 'Ein weißes Auto blockiert die Ausfahrt am Supermarkt.', 'richtig', 'Der Fahrer soll das weiße Auto sofort umparken.', 'سيارة بيضاء تغلق المخرج.'),
      ],
    },
    {
      theme: 'Durchsagen: Museum & Zug',
      audioContextDe: 'Goethe A1/A2 Hören Teil 2 · Kurze Informationen.',
      transcript: [
        { speaker: 'Museum', text: 'Liebe Besucher, in zehn Minuten beginnt im Erdgeschoss eine kostenlose Führung durch die Ausstellung „Altes Berlin“. Treffpunkt ist an der Kasse.' },
        { speaker: 'Zugbegleiter', text: 'Werte Fahrgäste, das Bordbistro in Wagen 4 ist heute leider geschlossen. Kalte Getränke erhalten Sie im Wagen 2.' },
      ],
      questions: [
        rf(1, 'Für die Führung im Museum muss man extra bezahlen.', 'falsch', 'Die Führung ist kostenlos.', 'الجولة الإرشادية مجانية.'),
        rf(2, 'Der Treffpunkt für die Führung ist an der Kasse.', 'richtig', 'Treffpunkt ist im Erdgeschoss an der Kasse.', 'نقطة الالتقاء عند الصندوق.'),
        rf(3, 'Im Zug kann man heute im Wagen 2 kalte Getränke bekommen.', 'richtig', 'Wagen 4 ist zu, kalte Getränke gibt es in Wagen 2.', 'المشروبات الباردة متوفرة في العربة 2.'),
      ],
    },
    {
      theme: 'Durchsagen: Radio-Wetter & Verkehr',
      audioContextDe: 'Goethe A1/A2 Hören Teil 2 · Kurze Radiomeldungen.',
      transcript: [
        { speaker: 'Radio', text: 'Hier der Verkehrsservice: Auf der Autobahn A3 Richtung Köln gibt es vier Kilometer Stau nach einer Baustelle. Bitte nutzen Sie die Umleitung über die B8. Und zum Wetter: Morgen bleibt es trocken bei sonnigen 21 Grad.' },
      ],
      questions: [
        rf(1, 'Auf der Autobahn A3 gibt es Stau wegen einer Baustelle.', 'richtig', 'Vier Kilometer Stau nach einer Baustelle.', 'يوجد ازدحام بطول 4 كم بسبب أعمال طريق.'),
        rf(2, 'Die Fahrer sollen auf der A3 bleiben.', 'falsch', 'Es wird eine Umleitung über die B8 empfohlen.', 'ينصح الراديو بالتحويلة عبر طريق B8.'),
        rf(3, 'Morgen wird es sonnig und warm.', 'richtig', 'Trocken bei sonnigen 21 Grad.', 'الطقس غداً مشمس ومعتدل (21 درجة).'),
      ],
    },
  ],
  teil3: [
    {
      theme: 'Telefonnachrichten: Termin & Lieferung',
      audioContextDe: 'Goethe A1/A2 Hören Teil 3 · Nachrichten auf der Mailbox.',
      transcript: [
        { speaker: 'Mailbox 1', text: 'Hallo Frau Aziz, hier ist Autohaus Meier. Ihr Auto ist fertig repariert! Sie können es heute bis 17:30 Uhr abholen. Die Rechnung beträgt 180 Euro.' },
        { speaker: 'Mailbox 2', text: 'Hi, hier ist Jonas. Ich habe meine Jacke bei dir vergessen. Ich hole sie morgen um 18 Uhr ab, okay?' },
      ],
      questions: [
        mc(1, 'Bis wann kann Frau Aziz ihr Auto heute abholen?', 'Bis 17:30 Uhr', 'Bis 18:00 Uhr', 'Bis 16:30 Uhr', 'a', 'Das Autohaus nennt 17:30 Uhr.', 'يمكن استلام السيارة حتى الساعة 17:30.'),
        mc(2, 'Wie hoch ist die Reparaturrechnung?', '180 Euro', '108 Euro', '280 Euro', 'a', 'Die Rechnung beträgt 180 Euro.', 'قيمة الفاتورة 180 يورو.'),
        mc(3, 'Was hat Jonas vergessen?', 'Seine Jacke', 'Seinen Schlüssel', 'Seine Tasche', 'a', 'Jonas hat seine Jacke vergessen.', 'نسي يوناس سترته.'),
      ],
    },
    {
      theme: 'Telefonnachrichten: Sprachschule & Arzt',
      audioContextDe: 'Goethe A1/A2 Hören Teil 3 · Nachrichten auf dem Anrufbeantworter.',
      transcript: [
        { speaker: 'Sprachschule', text: 'Guten Tag, hier ist die Sprachschule Dialog. Ihr Zertifikat ist heute angekommen! Bitte holen Sie es persönlich am Mittwoch zwischen 10 und 15 Uhr ab.' },
        { speaker: 'Praxis', text: 'Hier Praxis Dr. Lang. Ihre Blutwerte sind alle in Ordnung. Sie brauchen nicht extra vorbeizukommen.' },
      ],
      questions: [
        mc(1, 'Was kann man am Mittwoch in der Sprachschule abholen?', 'Das Zertifikat', 'Das neue Lehrbuch', 'Die Rechnung', 'a', 'Das Zertifikat ist angekommen.', 'وصلت الشهادة ويمكن استلامها.'),
        mc(2, 'Wann ist die Abholung am Mittwoch möglich?', '10 bis 15 Uhr', '8 bis 12 Uhr', '15 bis 18 Uhr', 'a', 'Zwischen 10 und 15 Uhr.', 'بين الساعة 10 و15.'),
        mc(3, 'Wie sind die Blutwerte?', 'Alles in Ordnung', 'Man muss sofort kommen', 'Ein Test fehlt noch', 'a', 'Die Blutwerte sind alle in Ordnung.', 'نتائج التحليل كلها سليمة.'),
      ],
    },
    {
      theme: 'Telefonnachrichten: Einladung & Möbelhaus',
      audioContextDe: 'Goethe A1/A2 Hören Teil 3 · Mailbox-Ansagen.',
      transcript: [
        { speaker: 'Möbelhaus', text: 'Guten Tag, Möbelhaus Nord. Wir liefern Ihren neuen Schreibtisch am Freitag zwischen 9 und 12 Uhr. Bitte sorgen Sie dafür, dass jemand zu Hause ist.' },
        { speaker: 'Tante Helga', text: 'Hallo mein Lieber, am Sonntag gibt es um 15 Uhr Kaffee und Erdbeerkuchen bei mir. Sag mir bitte kurz Bescheid!' },
      ],
      questions: [
        mc(1, 'Was wird am Freitag geliefert?', 'Ein Schreibtisch', 'Ein Sofa', 'Ein Kleiderschrank', 'a', 'Das Möbelhaus liefert den neuen Schreibtisch.', 'سيتم توصيل المكتب الجديد.'),
        mc(2, 'Wann kommt die Lieferung?', 'Freitag 9–12 Uhr', 'Freitag 14–17 Uhr', 'Samstag 9–12 Uhr', 'a', 'Freitag zwischen 9 und 12 Uhr.', 'يوم الجمعة بين التاسعة والثانية عشرة.'),
        mc(3, 'Wozu lädt Tante Helga am Sonntag ein?', 'Zu Kaffee und Kuchen', 'Zum Abendessen', 'Ins Theater', 'a', 'Um 15 Uhr gibt es Kaffee und Erdbeerkuchen.', 'دعتهم للقهوة والكعك الساعة الثالثة عصراً.'),
      ],
    },
    {
      theme: 'Telefonnachrichten: Sportkurs & Nachbar',
      audioContextDe: 'Goethe A1/A2 Hören Teil 3 · Kurze Sprachnachrichten.',
      transcript: [
        { speaker: 'Trainerin', text: 'Hallo, hier ist Katja vom Yogakurs. Heute fällt der Kurs wegen Krankheit leider aus. Wir holen die Stunde nächsten Donnerstag um 19 Uhr nach.' },
        { speaker: 'Nachbar', text: 'Hallo, hier ist Herr Braun aus dem 3. Stock. Der Paketbote hat ein Paket für Sie bei mir abgegeben. Klingeln Sie einfach heute Abend ab 19 Uhr!' },
      ],
      questions: [
        mc(1, 'Warum findet der Yogakurs heute nicht statt?', 'Die Trainerin ist krank.', 'Die Halle ist geschlossen.', 'Es gibt zu wenige Teilnehmer.', 'a', 'Der Kurs fällt wegen Krankheit aus.', 'أُلغيت الحصة بسبب المرض.'),
        mc(2, 'Wann wird die Yogastunde nachgeholt?', 'Nächsten Donnerstag um 19 Uhr', 'Morgen früh', 'Am Sonntag', 'a', 'Nächsten Donnerstag um 19 Uhr.', 'الخميس القادم الساعة السابعة مساءً.'),
        mc(3, 'Wo liegt das Paket?', 'Bei Herrn Braun im 3. Stock', 'Im Paketshop', 'Vor der Haustür', 'a', 'Der Nachbar im 3. Stock hat es angenommen.', 'الطرد عند الجار السيد براون في الطابق الثالث.'),
      ],
    },
  ],
};

export const GOETHE_BASIC_SCHREIBEN: Record<'A1' | 'A2', readonly TelcSchreibenSet[]> = {
  A1: [
    {
      theme: 'Formular & E-Mail: Sprachkurs buchen',
      taskType: 'Goethe-Zertifikat A1 · Teil 1 (Formular) + Teil 2 (Kurze E-Mail)',
      title: 'Anmeldeformular & E-Mail an die Sprachschule',
      situationDe: 'Teil 1: Füllen Sie 5 Angaben für Ihre Freundin Nadia El Amrani aus (Wohnort: Bonn, Kurs: A1 Intensiv ab 10. Juni, Zahlung: Überweisung). Teil 2: Schreiben Sie eine kurze E-Mail (ca. 30 Wörter) an die Touristeninformation in Dresden.',
      situationAr: 'الجزء 1: تعبئة استمارة التسجيل. الجزء 2: كتابة بريد إلكتروني قصير (حوالي 30 كلمة) إلى مكتب السياحة في دريسدن.',
      instructionsDe: 'Beantworten Sie alle drei Inhaltspunkte klar, mit passender Anrede und Grußformel.',
      register: 'formell',
      minWords: 35,
      contentPoints: [
        'Formular: Name, Wohnort, Kursart, Startdatum, Zahlungsart kurz angeben',
        'E-Mail: Warum schreiben Sie? (Reise nach Dresden im August)',
        'Fragen Sie nach günstigen Hotels im Zentrum',
        'Fragen Sie nach einem kostenlosen Stadtplan',
      ],
      redemittel: [
        { category: 'Anrede & Grund', phrases: ['Sehr geehrte Damen und Herren,', 'ich möchte im August nach Dresden fahren.'] },
        { category: 'Fragen & Gruß', phrases: ['Können Sie mir bitte ... schicken?', 'Mit freundlichen Grüßen'] },
      ],
      modelSolution: `Teil 1 (Formular): Name: Nadia El Amrani | Ort: Bonn | Kurs: A1 Intensiv | Beginn: 10. Juni | Zahlung: Überweisung.\n\nTeil 2 (E-Mail):\nSehr geehrte Damen und Herren,\n\nich möchte im August eine Woche Urlaub in Dresden machen. Können Sie mir bitte Informationen über günstige Hotels im Zentrum senden? Außerdem brauche ich einen Stadtplan.\n\nVielen Dank und mit freundlichen Grüßen\nNadia El Amrani`,
      modelSolutionNotesDe: 'Goethe-A1-Bewertung: Alle Formularfelder korrekt + alle 3 Leitpunkte mit formeller Anrede/Gruß erfüllt (volle Punktzahl).',
    },
    {
      theme: 'Formular & E-Mail: Hotelzimmer reservieren',
      taskType: 'Goethe-Zertifikat A1 · Formular + kurze E-Mail',
      title: 'Hotelbuchung & Anfrage',
      situationDe: 'Sie reisen mit Ihrer Familie nach Hamburg und brauchen ein Hotelzimmer für drei Nächte (14.–17. Juli). Schreiben Sie an das Hotel Hafenblick.',
      situationAr: 'أنت مسافر مع عائلتك إلى هامبورغ وتحتاج غرفة فندقية لثلاث ليالٍ. اكتب للفندق.',
      instructionsDe: 'Schreiben Sie ca. 35 Wörter und decken Sie alle Punkte ab.',
      register: 'formell',
      minWords: 35,
      contentPoints: [
        'Wann kommen Sie und wie lange bleiben Sie?',
        'Wie viele Personen sind Sie?',
        'Fragen Sie nach dem Preis mit Frühstück.',
      ],
      redemittel: [
        { category: 'Buchung', phrases: ['Ich möchte gern ein Zimmer reservieren.', 'Wir bleiben drei Nächte.'] },
        { category: 'Preis', phrases: ['Wie viel kostet das Zimmer mit Frühstück?'] },
      ],
      modelSolution: `Sehr geehrte Damen und Herren,\n\nwir kommen vom 14. bis 17. Juli nach Hamburg und möchten gern ein Familienzimmer für drei Personen reservieren. Wie viel kostet das Zimmer pro Nacht mit Frühstück? Bitte schicken Sie mir eine kurze Antwort.\n\nMit freundlichen Grüßen\nYoussef Karimi`,
      modelSolutionNotesDe: 'Goethe-A1-Kriterien: Klarer Zeitraum, Personenzahl, konkrete Preisfrage, korrekte Höflichkeitsform.',
    },
    {
      theme: 'Formular & E-Mail: Einladung zur Party',
      taskType: 'Goethe-Zertifikat A1 · Informelle E-Mail',
      title: 'Einladung an Freunde',
      situationDe: 'Sie haben am nächsten Samstag Geburtstag und laden Ihre Freundin Clara zu einer kleinen Feier ein.',
      situationAr: 'عيد ميلادك السبت القادم وتريد دعوة صديقتك كلارا لحفلة صغيرة.',
      instructionsDe: 'Schreiben Sie eine freundliche E-Mail (mind. 30 Wörter).',
      register: 'informell',
      minWords: 30,
      contentPoints: [
        'Wann und wo ist die Party?',
        'Was soll Clara mitbringen (oder nicht)?',
        'Bitten Sie um eine Antwort.',
      ],
      redemittel: [
        { category: 'Einladung', phrases: ['Liebe Clara,', 'ich lade dich herzlich zu meiner Party ein!'] },
        { category: 'Abschluss', phrases: ['Bitte sag mir kurz Bescheid.', 'Liebe Grüße'] },
      ],
      modelSolution: `Liebe Clara,\n\nam Samstag habe ich Geburtstag und mache ab 18 Uhr eine kleine Party bei mir zu Hause. Ich koche warmes Essen, du brauchst nur gute Laune mitzubringen! Kannst du kommen? Bitte schreib mir kurz.\n\nLiebe Grüße\nSalma`,
      modelSolutionNotesDe: 'Goethe-A1-Kriterien: Informelles Register („du“), klare Zeit/Ort, alle 3 Inhaltspunkte sauber umgesetzt.',
    },
    {
      theme: 'Formular & E-Mail: Termin beim Sprachkurs absagen',
      taskType: 'Goethe-Zertifikat A1 · Kurze Mitteilung',
      title: 'Entschuldigung für den Unterricht',
      situationDe: 'Sie sind krank und können morgen nicht in den Deutschkurs kommen. Schreiben Sie Ihrer Lehrerin Frau Lindner.',
      situationAr: 'أنت مريض ولن تستطيع حضور درس الألمانية غداً. اكتب لمعلمتك.',
      instructionsDe: 'Schreiben Sie ca. 35 Wörter mit passender Anrede.',
      register: 'formell',
      minWords: 35,
      contentPoints: [
        'Warum können Sie morgen nicht kommen?',
        'Wann kommen Sie wieder in den Kurs?',
        'Fragen Sie nach den Hausaufgaben.',
      ],
      redemittel: [
        { category: 'Entschuldigung', phrases: ['Leider bin ich krank.', 'Ich kann morgen nicht kommen.'] },
        { category: 'Hausaufgaben', phrases: ['Welche Hausaufgaben haben wir bis Donnerstag?'] },
      ],
      modelSolution: `Liebe Frau Lindner,\n\nes tut mir leid, aber ich habe heute Fieber und kann morgen leider nicht in den Kurs kommen. Am Donnerstag bin ich wieder gesund und komme in den Unterricht. Können Sie mir bitte die Hausaufgaben schicken?\n\nViele Grüße\nAmine`,
      modelSolutionNotesDe: 'Goethe-A1-Kriterien: Klare Begründung, Rückkehrtermin und Frage nach Hausaufgaben.',
    },
  ],
  A2: [
    {
      theme: 'SMS & E-Mail: Verspätung & Kursanmeldung',
      taskType: 'Goethe-Zertifikat A2 · Teil 1 (SMS) + Teil 2 (Halbformelle E-Mail)',
      title: 'Treffen verschieben & E-Mail an die Chefin',
      situationDe: 'Teil 1 (SMS an Ihren Freund Paul): Sie stehen im Stau und kommen 20 Minuten später ins Café. Teil 2 (E-Mail an Ihre Chefin Frau Becker): Sie wurden zum Firmenfest eingeladen, können aber erst ab 19 Uhr kommen.',
      situationAr: 'الجزء 1: رسالة نصية لصديقك حول التأخر 20 دقيقة. الجزء 2: بريد إلكتروني لمديرتك حول الحضور لحفل الشركة.',
      instructionsDe: 'Schreiben Sie beide Texte (zusammen mind. 65 Wörter) und beachten Sie das passende Register (du / Sie).',
      register: 'halbformell',
      minWords: 65,
      contentPoints: [
        'SMS: Entschuldigen Sie sich und nennen Sie den Grund + neue Uhrzeit',
        'E-Mail: Bedanken Sie sich für die Einladung zum Firmenfest',
        'Erklären Sie, warum Sie erst ab 19 Uhr kommen können',
        'Fragen Sie, ob Sie etwas (z. B. Kuchen/Salat) mitbringen sollen',
      ],
      redemittel: [
        { category: 'SMS (informell)', phrases: ['Hi Paul, es tut mir leid!', 'Ich stehe im Stau und komme 20 Minuten später.'] },
        { category: 'E-Mail (formell)', phrases: ['Vielen Dank für die freundliche Einladung.', 'Soll ich etwas zum Buffet mitbringen?'] },
      ],
      modelSolution: `Teil 1 (SMS):\nHi Paul, tut mir echt leid! Mein Bus steht im Stau, deshalb komme ich etwa 20 Minuten später ins Café. Bestell dir ruhig schon einen Kaffee! Bis gleich!\n\nTeil 2 (E-Mail):\nSehr geehrte Frau Becker,\n\nvielen Dank für die freundliche Einladung zum Sommerfest am Freitag! Ich komme sehr gern. Leider habe ich bis 18:30 Uhr noch einen Arzttermin, deshalb kann ich erst um 19 Uhr da sein. Soll ich gern einen Salat oder Kuchen für das Buffet mitbringen?\n\nMit freundlichen Grüßen\nKarim Benali`,
      modelSolutionNotesDe: 'Goethe-A2-Bewertung: Sicherer Wechsel zwischen du-SMS und Sie-E-Mail, Nebensätze mit „deshalb/weil“, alle Punkte vollständig.',
    },
    {
      theme: 'SMS & E-Mail: Fahrrad leihen & Wohnung besichtigen',
      taskType: 'Goethe-Zertifikat A2 · Teil 1 + Teil 2',
      title: 'Bitte an Nachbarin & E-Mail an den Vermieter',
      situationDe: 'Ihr Vermieter Herr Scholz möchte am Mittwoch die Heizung in Ihrer Wohnung prüfen lassen. Sie arbeiten aber bis 16 Uhr. Schreiben Sie ihm eine E-Mail.',
      situationAr: 'يريد المؤجر فحص التدفئة يوم الأربعاء لكنك تعمل حتى الرابعة عصراً. اكتب له بريداً إلكترونياً.',
      instructionsDe: 'Schreiben Sie ca. 60 Wörter und schlagen Sie zwei Lösungen vor.',
      register: 'formell',
      minWords: 60,
      contentPoints: [
        'Warum können Sie am Mittwochvormittag nicht zu Hause sein?',
        'Wann haben Sie am Mittwoch oder Donnerstag Zeit?',
        'Alternativ: Ihre Nachbarin hat den Ersatzschlüssel.',
      ],
      redemittel: [
        { category: 'Termin', phrases: ['Am Mittwochvormittag bin ich leider bei der Arbeit.', 'Ab 16:30 Uhr bin ich zu Hause.'] },
        { category: 'Vorschlag', phrases: ['Falls der Techniker früher kommt, kann meine Nachbarin öffnen.'] },
      ],
      modelSolution: `Sehr geehrter Herr Scholz,\n\nvielen Dank für Ihre Nachricht wegen der Heizung. Am Mittwochvormittag arbeite ich leider bis 16 Uhr und bin nicht zu Hause. Passt es dem Techniker am Mittwoch ab 16:30 Uhr oder am Donnerstagvormittag? Falls er früher kommen muss, kann ich meiner Nachbarin Frau Vogel meinen Ersatzschlüssel geben. Bitte geben Sie mir kurz Bescheid.\n\nMit freundlichen Grüßen\nLina Haddad`,
      modelSolutionNotesDe: 'Goethe-A2-Kriterien: Höfliche Formulierung, klare Alternativtermine, gute Satzverknüpfung.',
    },
    {
      theme: 'E-Mail: Sportkurs & Wochenende planen',
      taskType: 'Goethe-Zertifikat A2 · Halbformelle E-Mail',
      title: 'Neuer Schwimmkurs im Verein',
      situationDe: 'Sie möchten sich bei einem Sportverein in Ihrer Stadt anmelden und haben mehrere Fragen an die Vereinsleitung.',
      situationAr: 'تريد التسجيل في نادٍ رياضي في مدينتك ولديك عدة أسئلة لإدارة النادي.',
      instructionsDe: 'Schreiben Sie mindestens 60 Wörter mit allen drei Punkten.',
      register: 'formell',
      minWords: 60,
      contentPoints: [
        'Welchen Sport möchten Sie machen und wie viel Erfahrung haben Sie?',
        'Fragen Sie nach Trainingszeiten am Abend und den Kosten.',
        'Fragen Sie nach einem kostenlosen Probetraining.',
      ],
      redemittel: [
        { category: 'Interesse', phrases: ['Ich interessiere mich für Ihren Verein.', 'Ich habe schon etwas Erfahrung in ...'] },
        { category: 'Fragen', phrases: ['Gibt es ein kostenloses Probetraining?', 'Wie hoch ist der Monatsbeitrag?'] },
      ],
      modelSolution: `Sehr geehrte Damen und Herren,\n\nich wohne seit kurzem hier und interessiere mich sehr für Ihren Schwimmkurs. Ich kann schon gut schwimmen, möchte aber meine Technik verbessern. Da ich tagsüber arbeite, suche ich einen Kurs ab 18 Uhr. Wie hoch ist der Monatsbeitrag und kann ich nächste Woche einmal kostenlos zum Probetraining kommen?\n\nVielen Dank im Voraus und freundliche Grüße\nTariq Mansour`,
      modelSolutionNotesDe: 'Goethe-A2-Kriterien: Klar strukturierte Anfrage mit Nebensatz „da“, alle Punkte abgedeckt.',
    },
    {
      theme: 'E-Mail: Dank für das Geschenk & Einladung',
      taskType: 'Goethe-Zertifikat A2 · Persönliche E-Mail',
      title: 'Herzlichen Dank für das schöne Wochenende',
      situationDe: 'Sie waren am Wochenende bei Ihren Freunden Jonas und Mia zu Besuch. Bedanken Sie sich und laden Sie beide zu sich ein.',
      situationAr: 'زرت صديقيك في عطلة نهاية الأسبوع. اشكرهما وادعهما لزيارتك.',
      instructionsDe: 'Schreiben Sie ca. 65 Wörter im freundlichen Ton.',
      register: 'informell',
      minWords: 60,
      contentPoints: [
        'Bedanken Sie sich und nennen Sie, was Ihnen besonders gefallen hat.',
        'Schreiben Sie, dass Sie gut nach Hause gekommen sind.',
        'Laden Sie beide im nächsten Monat zu sich ein.',
      ],
      redemittel: [
        { category: 'Dank', phrases: ['Vielen Dank für das tolle Wochenende!', 'Besonders schön fand ich ...'] },
        { category: 'Gegeneinladung', phrases: ['Nächsten Monat seid ihr bei mir eingeladen!'] },
      ],
      modelSolution: `Liebe Mia, lieber Jonas,\n\nvielen Dank noch einmal für das wunderbare Wochenende bei euch! Besonders schön fand ich unsere Radtour am See und das leckere Abendessen im Garten. Mein Zug war pünktlich und ich bin gut zu Hause angekommen. Im nächsten Monat möchte ich euch herzlich zu mir einladen — passt euch das zweite Wochenende? Ich freue mich schon auf euch!\n\nLiebe Grüße\nNadia`,
      modelSolutionNotesDe: 'Goethe-A2-Kriterien: Perfekt & Präteritum sicher angewandt, natürliche persönliche Sprache.',
    },
  ],
};

export const GOETHE_BASIC_SPRECHEN: readonly TelcSprechenSet[] = [
  {
    theme: 'Wortkarten: Alltag, Wohnen & Gemeinsam einen Ausflug planen',
    title: 'Goethe A1/A2 Sprechen · Vorstellen, Wortkarten & Gemeinsam planen',
    topicSummaryDe: 'Typischer Ablauf: Teil 1 sich vorstellen, Teil 2 Fragen mit Wortkarten (Thema: Wohnen & Einkaufen), Teil 3 gemeinsam einen Sonntagsausflug planen.',
    parts: [
      {
        partNumber: 1,
        title: 'Teil 1: Sich vorstellen & Rückfragen',
        taskDescriptionDe: 'Stellen Sie sich kurz vor (Name, Alter, Wohnort, Beruf/Studium, Sprachen, Hobbys) und buchstabieren Sie Ihren Nachnamen.',
        taskDescriptionAr: 'قدّم نفسك باختصار وتهجّ اسم عائلتك.',
        guidingQuestions: ['Woher kommen Sie und wo wohnen Sie jetzt?', 'Welche Sprachen sprechen Sie?', 'Was machen Sie gern am Wochenende?'],
        redemittel: [
          { de: 'Mein Name ist ... und ich komme aus ...', ar: 'اسمي ... وأنا من ...' },
          { de: 'In meiner Freizeit koche und lese ich gern.', ar: 'في وقت فراغي أحب الطبخ والقراءة.' },
        ],
        sampleDialogue: [
          { speaker: 'Prüferin', text: 'Bitte stellen Sie sich kurz vor.' },
          { speaker: 'Teilnehmer', text: 'Guten Tag! Ich heiße Omar, bin 25 Jahre alt und wohne seit sechs Monaten in Köln. Ich lerne Deutsch für meine Ausbildung und spiele gern Fußball.' },
        ],
      },
      {
        partNumber: 2,
        title: 'Teil 2: Wortkarten (Thema: Einkaufen & Wohnen)',
        taskDescriptionDe: 'Ziehen Sie Wortkarten („Supermarkt“, „Wohnung“, „Frühstück“, „Verkehrsmittel“) und stellen Sie Ihrem Partner Fragen.',
        taskDescriptionAr: 'اسحب بطاقات الكلمات ووجّه أسئلة لزميلك ثم أجب عن أسئلته.',
        guidingQuestions: ['Wo kaufen Sie meistens ein?', 'Wie kommen Sie zum Deutschkurs?', 'Wie groß ist Ihre Wohnung?'],
        redemittel: [
          { de: 'Wo kaufst du normalerweise frisches Gemüse ein?', ar: 'من أين تشتري عادة الخضار الطازجة؟' },
          { de: 'Ich fahre jeden Morgen mit der U-Bahn.', ar: 'أذهب كل صباح بالمترو.' },
        ],
        sampleDialogue: [
          { speaker: 'Partner A', text: 'Karte „Frühstück“: Was isst du morgens am liebsten?' },
          { speaker: 'Partner B', text: 'Meistens esse ich Brot mit Käse und trinke einen großen Kaffee. Und du?' },
        ],
      },
      {
        partNumber: 3,
        title: 'Teil 3: Gemeinsam einen Ausflug planen',
        taskDescriptionDe: 'Sie möchten am Sonntag zusammen einen Ausflug machen. Einigen Sie sich auf Ziel, Treffpunkt, Uhrzeit und Verpflegung.',
        taskDescriptionAr: 'خططا معاً لرحلة يوم الأحد: الوجهة، الموعد، مكان اللقاء، والطعام.',
        guidingQuestions: ['Wohin fahren wir — an den See oder in die Berge?', 'Wann treffen wir uns am Bahnhof?', 'Was nehmen wir zu essen mit?'],
        redemittel: [
          { de: 'Wollen wir am Sonntag an den See fahren?', ar: 'هل نذهب يوم الأحد إلى البحيرة؟' },
          { de: 'Das ist eine super Idee! Ich bringe Obst und Wasser mit.', ar: 'فكرة رائعة! سأحضر الفواكه والماء.' },
        ],
        sampleDialogue: [
          { speaker: 'Partner A', text: 'Hast du am Sonntag Zeit? Wir könnten an den See fahren.' },
          { speaker: 'Partner B', text: 'Ja gern! Treffen wir uns um 10 Uhr am Hauptbahnhof? Ich mache Sandwiches für uns.' },
        ],
      },
    ],
  },
  {
    theme: 'Wortkarten: Freizeit, Sport & Abschiedsparty planen',
    title: 'Goethe A1/A2 Sprechen · Freizeit & Kursfest planen',
    topicSummaryDe: 'Sich vorstellen, Wortkarten zu Freizeit & Sport sowie gemeinsame Organisation einer kleinen Kurs-Abschiedsparty.',
    parts: [
      {
        partNumber: 1,
        title: 'Teil 1: Kurze Vorstellung',
        taskDescriptionDe: 'Erzählen Sie kurz über Ihre Familie, Ihren Beruf und Ihre Lernziele auf Deutsch.',
        taskDescriptionAr: 'تحدث باختصار عن عائلتك وعملك وهدفك من تعلم الألمانية.',
        guidingQuestions: ['Warum lernen Sie Deutsch?', 'Haben Sie Geschwister?'],
        redemittel: [{ de: 'Ich lerne Deutsch, weil ich hier arbeiten möchte.', ar: 'أتعلم الألمانية لأنني أريد العمل هنا.' }],
        sampleDialogue: [
          { speaker: 'Teilnehmerin', text: 'Ich bin Salma, 23 Jahre alt. Ich habe zwei Brüder und möchte bald eine Ausbildung in der Pflege beginnen.' },
        ],
      },
      {
        partNumber: 2,
        title: 'Teil 2: Wortkarten (Freizeit & Sport)',
        taskDescriptionDe: 'Stellen Sie Fragen zu den Karten: „Sport“, „Musik“, „Kino“, „Wochenende“.',
        taskDescriptionAr: 'اطرح أسئلة باستخدام بطاقات: الرياضة، الموسيقى، السينما، عطلة نهاية الأسبوع.',
        guidingQuestions: ['Treibst du regelmäßig Sport?', 'Wie oft gehst du ins Kino?'],
        redemittel: [{ de: 'Welchen Sport machst du am liebsten?', ar: 'ما هي رياضتك المفضلة؟' }],
        sampleDialogue: [
          { speaker: 'Partner A', text: 'Treibst du gern Sport?' },
          { speaker: 'Partner B', text: 'Ja, ich gehe zweimal pro Woche schwimmen.' },
        ],
      },
      {
        partNumber: 3,
        title: 'Teil 3: Gemeinsam eine Abschiedsparty planen',
        taskDescriptionDe: 'Ihr Deutschkurs endet am Freitag. Planen Sie gemeinsam das Fest (Ort, Musik, Essen, Geschenk für die Lehrerin).',
        taskDescriptionAr: 'خططا معاً لحفلة نهاية الدورة يوم الجمعة.',
        guidingQuestions: ['Wo feiern wir?', 'Was schenken wir unserer Lehrerin?'],
        redemittel: [{ de: 'Wie wäre es mit Blumen und einer Karte?', ar: 'ما رأيك بباقة زهور وبطاقة؟' }],
        sampleDialogue: [
          { speaker: 'Partner A', text: 'Sollen wir im Park feiern oder im Kursraum?' },
          { speaker: 'Partner B', text: 'Bei gutem Wetter im Park! Ich bringe Musik mit und du kaufst Blumen für Frau Weber, einverstanden?' },
        ],
      },
    ],
  },
  {
    theme: 'Wortkarten: Gesundheit, Reisen & Krankenbesuch planen',
    title: 'Goethe A1/A2 Sprechen · Reisen & Besuch organisieren',
    topicSummaryDe: 'Alltagsfragen zu Reisen & Gesundheit sowie gemeinsames Planen eines Besuchs bei einem kranken Kurskollegen.',
    parts: [
      {
        partNumber: 1,
        title: 'Teil 1: Vorstellung & Telefonnummer',
        taskDescriptionDe: 'Stellen Sie sich vor und nennen Sie Ihre Telefonnummer und Ihren Geburtsort.',
        taskDescriptionAr: 'قدّم نفسك واذكر رقم هاتفك ومكان ولادتك.',
        guidingQuestions: ['Wo sind Sie geboren?', 'Wie ist Ihre Telefonnummer?'],
        redemittel: [{ de: 'Ich bin in Casablanca geboren und wohne jetzt in Hamburg.', ar: 'ولدت في الدار البيضاء وأسكن الآن في هامبورغ.' }],
        sampleDialogue: [{ speaker: 'Teilnehmer', text: 'Mein Name ist Karim, geboren in Rabat. Meine Nummer ist 0176 334455.' }],
      },
      {
        partNumber: 2,
        title: 'Teil 2: Wortkarten (Reisen & Urlaub)',
        taskDescriptionDe: 'Bilden Sie Fragen zu den Karten „Hotel“, „Zug“, „Sommer“, „Foto“.',
        taskDescriptionAr: 'كوّن أسئلة حول الفندق، القطار، الصيف، والصور.',
        guidingQuestions: ['Fährst du lieber mit dem Zug oder mit dem Auto?', 'Wohin möchtest du im Sommer reisen?'],
        redemittel: [{ de: 'Ich reise am liebsten mit dem Zug, weil das bequem ist.', ar: 'أفضل السفر بالقطار لأنه مريح.' }],
        sampleDialogue: [
          { speaker: 'Partner A', text: 'Wo übernachtest du im Urlaub — im Hotel oder in einer Ferienwohnung?' },
          { speaker: 'Partner B', text: 'Lieber in einer Ferienwohnung, da kann man selbst kochen.' },
        ],
      },
      {
        partNumber: 3,
        title: 'Teil 3: Gemeinsam einen Krankenbesuch planen',
        taskDescriptionDe: 'Ihr Mitschüler Lukas liegt mit gebrochenem Bein zu Hause. Planen Sie gemeinsam einen Besuch (Wann? Was mitbringen? Hausaufgaben?).',
        taskDescriptionAr: 'خططا معاً لزيارة زميلكما المريض لوكاس.',
        guidingQuestions: ['Wann besuchen wir Lukas?', 'Was nehmen wir ihm mit?'],
        redemittel: [{ de: 'Wir können ihm Obst und die Kopien vom Kurs mitbringen.', ar: 'يمكننا إحضار الفواكه وأوراق الدرس له.' }],
        sampleDialogue: [
          { speaker: 'Partner A', text: 'Wollen wir Lukas am Donnerstag nach dem Kurs besuchen?' },
          { speaker: 'Partner B', text: 'Gute Idee! Ich kaufe frische Orangen und bringe die Arbeitsblätter mit.' },
        ],
      },
    ],
  },
  {
    theme: 'Wortkarten: Arbeit, Lernen & Lerngruppe gründen',
    title: 'Goethe A1/A2 Sprechen · Lernen & Lerngruppe planen',
    topicSummaryDe: 'Wortkarten zu Arbeit und Lernen sowie gemeinsames Organisieren einer wöchentlichen Lerngruppe.',
    parts: [
      {
        partNumber: 1,
        title: 'Teil 1: Sich vorstellen',
        taskDescriptionDe: 'Erzählen Sie kurz über Ihren Tagesablauf und Ihren Lieblingsort in Ihrer Stadt.',
        taskDescriptionAr: 'تحدث باختصار عن يومك ومكانك المفضل في مدينتك.',
        guidingQuestions: ['Wann stehen Sie morgens auf?', 'Was mögen Sie an Ihrer Stadt?'],
        redemittel: [{ de: 'Ich stehe um 7 Uhr auf und lerne vormittags Deutsch.', ar: 'أستيقظ الساعة السابعة وأتعلم الألمانية صباحاً.' }],
        sampleDialogue: [{ speaker: 'Teilnehmerin', text: 'Ich bin Nadia. Mir gefällt besonders der große Stadtpark hier.' }],
      },
      {
        partNumber: 2,
        title: 'Teil 2: Wortkarten (Arbeit & Lernen)',
        taskDescriptionDe: 'Stellen Sie Fragen zu „Computer“, „Wörterbuch“, „Pause“, „Prüfung“.',
        taskDescriptionAr: 'اطرح أسئلة حول الحاسوب، القاموس، الاستراحة، والامتحان.',
        guidingQuestions: ['Wie lernst du neue Wörter?', 'Was machst du in der Pause?'],
        redemittel: [{ de: 'Ich schreibe neue Wörter auf kleine Karten.', ar: 'أكتب الكلمات الجديدة على بطاقات صغيرة.' }],
        sampleDialogue: [
          { speaker: 'Partner A', text: 'Lernst du gern mit dem Computer?' },
          { speaker: 'Partner B', text: 'Ja, damit kann ich gut hören und Grammatik üben.' },
        ],
      },
      {
        partNumber: 3,
        title: 'Teil 3: Gemeinsam eine Lerngruppe planen',
        taskDescriptionDe: 'In zwei Wochen ist die Prüfung. Planen Sie gemeinsam zwei Lerntermine (Ort, Uhrzeit, Themen).',
        taskDescriptionAr: 'خططا معاً لموعدين للمراجعة قبل الامتحان.',
        guidingQuestions: ['Lernen wir in der Bibliothek oder im Café?', 'Welche Themen üben wir zuerst?'],
        redemittel: [{ de: 'In der Bibliothek ist es ruhig, dort können wir gut üben.', ar: 'المكتبة هادئة ويمكننا التدرب فيها جيداً.' }],
        sampleDialogue: [
          { speaker: 'Partner A', text: 'Sollen wir uns dienstags und donnerstags um 15 Uhr in der Bibliothek treffen?' },
          { speaker: 'Partner B', text: 'Perfekt! Dienstag üben wir Lesen und Schreiben, Donnerstag Sprechen.' },
        ],
      },
    ],
  },
];

/* ============================================================================
 * GOETHE B1 & B2 — 4 THEMATIC SETS PER PART
 * ============================================================================ */

export const GOETHE_MID_LESEN: Record<LiveLesenPart, readonly TelcLesenSet[]> = {
  teil1: [
    {
      theme: 'Blogbeitrag: Ein Jahr ohne eigenes Auto',
      partTitleDe: 'Lesen Teil 1 · Blogbeitrag (Richtig / Falsch)',
      instructionsDe: 'Lesen Sie den Blogbeitrag von Tobias und entscheiden Sie, ob die Aussagen 1–6 richtig oder falsch sind.',
      instructionsAr: 'اقرأ تدوينة توبياس وحدد ما إذا كانت العبارات من 1 إلى 6 صحيحة أم خاطئة.',
      texts: [
        {
          id: 'gm1-1',
          label: 'Blogbeitrag',
          title: 'Mein Experiment: Zwölf Monate ohne Auto',
          body: 'Vor einem Jahr habe ich mein altes Auto verkauft — nicht aus Protest, sondern weil die Reparatur teurer gewesen wäre als der Wagen selbst. Eigentlich wollte ich nach zwei Monaten ein neues kaufen, doch dann begann mein Experiment. Anfangs fiel es mir schwer, vor allem an regnerischen Montagmorgen um sechs Uhr auf den Bus zu warten. Nach wenigen Wochen merkte ich jedoch, wie entspannt die Fahrt ist: Ich lese endlich wieder Bücher, statt im Stau zu fluchen. Für große Einkäufe leihe ich mir am Wochenende ein Carsharing-Fahrzeug direkt um die Ecke. Finanziell spare ich rund 250 Euro im Monat. Nur wenn ich meine Großeltern auf dem Dorf besuche, fehlt mir manchmal die Flexibilität, weil dort sonntags kaum Busse fahren. Trotzdem steht mein Entschluss fest: Ein eigenes Auto schaffe ich mir so schnell nicht wieder an.',
        },
      ],
      questions: [
        rf(1, 'Tobias hat sein Auto verkauft, weil er gegen den Straßenverkehr protestieren wollte.', 'falsch', 'Er verkaufte es, weil eine Reparatur zu teuer gewesen wäre.', 'باعه لأن تكلفة التصليح كانت مرتفعة جداً، وليس للاحتجاج.'),
        rf(2, 'Ursprünglich plante Tobias, bald wieder ein eigenes Auto zu kaufen.', 'richtig', 'Er wollte eigentlich nach zwei Monaten ein neues kaufen.', 'نعم، كان ينوي شراء سيارة جديدة بعد شهرين.'),
        rf(3, 'In den ersten Tagen fand er das Busfahren sofort angenehm.', 'falsch', 'Anfangs fiel es ihm bei Regen morgens schwer.', 'في البداية وجد الانتظار في المطر صعباً.'),
        rf(4, 'Unterwegs im Bus nutzt Tobias die Zeit jetzt zum Lesen.', 'richtig', '„Ich lese endlich wieder Bücher, statt im Stau zu fluchen.“', 'يستغل وقت الحافلة الآن في قراءة الكتب.'),
        rf(5, 'Durch den Verzicht spart er jeden Monat deutlich Geld.', 'richtig', 'Er spart rund 250 Euro im Monat.', 'يوفر حوالي 250 يورو شهرياً.'),
        rf(6, 'Am Ende des Jahres kauft sich Tobias wegen seiner Großeltern doch ein neues Auto.', 'falsch', 'Er bleibt bei seinem Entschluss, kein eigenes Auto zu kaufen.', 'قرر ألا يشتري سيارة خاصة في الوقت القريب.'),
      ],
    },
    {
      theme: 'Blogbeitrag: Ehrenamt in der Nachbarschaftshilfe',
      partTitleDe: 'Lesen Teil 1 · Blogbeitrag (Richtig / Falsch)',
      instructionsDe: 'Lesen Sie den Erfahrungsbericht von Mirjam und prüfen Sie die Aussagen 1–6.',
      instructionsAr: 'اقرأ تجربة ميريام التطوعية وحدد صحيح أم خطأ.',
      texts: [
        {
          id: 'gm1-2',
          label: 'Blogbeitrag',
          title: 'Zwei Stunden pro Woche, die alles verändern',
          body: 'Nach meinem Umzug nach Leipzig kannte ich zunächst niemanden außer meinen Kollegen im Büro. Eine Bekannte erzählte mir von einem lokalen Nachbarschaftsprojekt, das Freiwillige für Einkaufshilfe und Vorlesen bei älteren Menschen sucht. Ich meldete mich an, obwohl ich zuerst unsicher war, ob ich neben meinem Vollzeitjob genug Energie hätte. Seit acht Monaten besuche ich nun jeden Mittwochnachmittag Frau Köhler, eine 84-jährige ehemalige Musiklehrerin. Manchmal gehen wir gemeinsam spazieren, manchmal trinken wir einfach Tee und schauen alte Fotos an. Geld bekomme ich dafür nicht, aber ich habe in ihr eine echte Freundin gefunden. Außerdem hat mir das Projekt geholfen, meinen Stadtteil wirklich kennenzulernen. Ich kann nur jedem empfehlen, so ein Ehrenamt einmal auszuprobieren — die Zeit kommt doppelt zurück.',
        },
      ],
      questions: [
        rf(1, 'Mirjam hatte nach ihrem Umzug nach Leipzig sofort viele Freunde.', 'falsch', 'Sie kannte anfangs niemanden außer ihren Kollegen.', 'لم تكن تعرف أحداً سوى زملاء العمل.'),
        rf(2, 'Sie war am Anfang nicht sicher, ob sie neben der Arbeit genug Kraft hat.', 'richtig', 'Sie war unsicher, ob neben dem Vollzeitjob genug Energie bleibt.', 'كانت مترددة في البداية بسبب دوامها الكامل.'),
        rf(3, 'Mirjam besucht Frau Köhler jeden Tag nach der Arbeit.', 'falsch', 'Sie besucht sie einmal pro Woche am Mittwochnachmittag.', 'تزورها مرة واحدة أسبوعياً كل أربعاء.'),
        rf(4, 'Frau Köhler hat früher Musik unterrichtet.', 'richtig', 'Sie ist eine ehemalige Musiklehrerin.', 'كانت السيدة كوهلر معلمة موسيقى سابقاً.'),
        rf(5, 'Mirjam erhält für ihre Hilfe eine kleine Bezahlung.', 'falsch', '„Geld bekomme ich dafür nicht.“', 'العمل تطوعي بالكامل بدون أجر مالي.'),
        rf(6, 'Durch das Ehrenamt fühlt sich Mirjam in ihrem Viertel stärker zu Hause.', 'richtig', 'Das Projekt half ihr, den Stadtteil kennenzulernen.', 'ساعدها التطوع على التعرف على حيّها جيداً.'),
      ],
    },
    {
      theme: 'Blogbeitrag: Digital Detox im Sommerurlaub',
      partTitleDe: 'Lesen Teil 1 · Blogbeitrag (Richtig / Falsch)',
      instructionsDe: 'Lesen Sie den Blogbeitrag von Samir und entscheiden Sie: Richtig oder Falsch?',
      instructionsAr: 'اقرأ تدوينة سمير حول العطلة بدون هاتف وحدد صحيح أم خطأ.',
      texts: [
        {
          id: 'gm1-3',
          label: 'Blogbeitrag',
          title: 'Zehn Tage Offline-Urlaub in den Bergen',
          body: 'Eigentlich schaue ich beruflich und privat fast alle zehn Minuten auf mein Smartphone. Deshalb buchte ich im Juli bewusst eine einfache Berghütte im Allgäu — ohne WLAN und mit kaum Mobilfunkempfang. Die ersten zwei Tage waren ehrlich gesagt merkwürdig: Immer wieder griff meine Hand reflexartig in die Hosentasche, obwohl es keine neuen Nachrichten gab. Ab dem dritten Tag passierte jedoch etwas Unerwartetes: Mein Kopf wurde ruhiger, ich schlief deutlich besser und bemerkte beim Wandern kleine Details, an denen ich sonst vorbeigelaufen wäre. Meine Kamera ersetzte das Handy, und abends führte ich lange Gespräche mit anderen Gästen. Ganz ohne Smartphone will ich im Alltag natürlich nicht leben, aber seit der Rückkehr schalte ich mein Handy ab 21 Uhr konsequent in den Flugmodus.',
        },
      ],
      questions: [
        rf(1, 'Im Alltag nutzt Samir sein Smartphone sehr selten.', 'falsch', 'Er schaut fast alle zehn Minuten darauf.', 'ينظر إلى هاتفه كل عشر دقائق تقريباً في الأيام العادية.'),
        rf(2, 'In der Berghütte gab es schnelles WLAN.', 'falsch', 'Sie war bewusst ohne WLAN gewählt.', 'الكوخ الجبلي كان بدون واي فاي.'),
        rf(3, 'Schon am ersten Abend vermisste Samir sein Handy überhaupt nicht.', 'falsch', 'Die ersten zwei Tage griff er noch reflexartig in die Tasche.', 'في اليومين الأولين كانت يده تمتد للهاتف تلقائياً.'),
        rf(4, 'Nach einigen Tagen verbesserte sich sein Schlaf.', 'richtig', 'Ab dem dritten Tag schlief er deutlich besser.', 'تحسّن نومه بوضوح بدءاً من اليوم الثالث.'),
        rf(5, 'Samir hat nach dem Urlaub sein Smartphone komplett abgeschafft.', 'falsch', 'Er möchte im Alltag nicht ganz darauf verzichten, nutzt aber ab 21 Uhr den Flugmodus.', 'لم يتخلَّ عن الهاتف كلياً بل يضعه على وضع الطيران بعد التاسعة مساءً.'),
        rf(6, 'Auf der Hütte kam Samir leichter mit anderen Urlaubern ins Gespräch.', 'richtig', 'Abends führte er lange Gespräche mit anderen Gästen.', 'أجرى محادثات طويلة مع النزلاء الآخرين.'),
      ],
    },
    {
      theme: 'Blogbeitrag: Berufswechsel mit 32 Jahren',
      partTitleDe: 'Lesen Teil 1 · Blogbeitrag (Richtig / Falsch)',
      instructionsDe: 'Lesen Sie den Blogeintrag von Elena und prüfen Sie die Aussagen 1–6.',
      instructionsAr: 'اقرأ قصة إيلينا حول تغيير المهنة وحدد صحيح أم خطأ.',
      texts: [
        {
          id: 'gm1-4',
          label: 'Blogbeitrag',
          title: 'Vom Büro in die Tischlerei — mein Neustart',
          body: 'Zehn Jahre lang arbeitete ich im Marketing einer großen Agentur. Das Gehalt war gut, doch am Ende des Tages hatte ich selten das Gefühl, etwas wirklich Greifbares geschaffen zu haben. Nach einem Wochenendkurs im Möbelbau ließ mich der Gedanke nicht mehr los: Ich wollte noch einmal eine handwerkliche Ausbildung machen. Viele Freunde warnten mich vor dem niedrigeren Einkommen während der Lehrzeit. Dank meiner Ersparnisse und eines verständnisvollen Meisterbetriebs wagte ich den Schritt trotzdem. Heute, im zweiten Ausbildungsjahr, bin ich körperlich zwar abends oft müder als früher, aber deutlich zufriedener. Wenn ich am Freitag einen selbst gebauten Holztisch ausliefere, weiß ich genau, warum sich der Mut gelohnt hat.',
        },
      ],
      questions: [
        rf(1, 'Elena verließ die Werbeagentur vor allem wegen des schlechten Gehalts.', 'falsch', 'Das Gehalt war gut; ihr fehlte das Gefühl, etwas Greifbares zu schaffen.', 'الراتب كان جيداً، لكنها أرادت عملاً ملموساً.'),
        rf(2, 'Ein Wochenendkurs weckte ihren Wunsch nach einer handwerklichen Ausbildung.', 'richtig', 'Ein Kurs im Möbelbau gab den Anstoß.', 'دورة نهاية الأسبوع في صناعة الأثاث ألهمتها الفكرة.'),
        rf(3, 'Alle ihre Freunde waren sofort begeistert von dem Plan.', 'falsch', 'Viele warnten vor dem geringeren Einkommen.', 'حذرها كثير من أصدقائها من انخفاض الدخل.'),
        rf(4, 'Elena konnte die Ausbildung auch dank ihrer Ersparnisse finanzieren.', 'richtig', '„Dank meiner Ersparnisse ... wagte ich den Schritt.“', 'ساعدتها مدخراتها على خوض التجربة.'),
        rf(5, 'Die Arbeit als Tischlerin ist körperlich weniger anstrengend als im Büro.', 'falsch', 'Sie ist abends körperlich oft müder als früher.', 'العمل اليدوي أكثر إجهاداً جسدياً.'),
        rf(6, 'Elena bereut ihren Berufswechsel nicht.', 'richtig', 'Sie ist deutlich zufriedener und findet, dass sich der Mut gelohnt hat.', 'هي أكثر رضا ولا تندم على قرارها.'),
      ],
    },
  ],
  teil2: [
    {
      theme: 'Presseartikel: Vier-Tage-Woche im Praxistest',
      partTitleDe: 'Lesen Teil 2 · Presseartikel (Multiple Choice a / b / c)',
      instructionsDe: 'Lesen Sie den Zeitungsartikel und wählen Sie bei jeder Aufgabe die richtige Lösung (a, b oder c).',
      instructionsAr: 'اقرأ المقال الصحفي واختر الإجابة الصحيحة (a أو b أو c).',
      texts: [
        {
          id: 'gm2-1',
          label: 'Presseartikel',
          title: 'Weniger Stunden, gleiche Leistung?',
          body: 'In einem bundesweiten Pilotprojekt haben 45 deutsche Unternehmen ein halbes Jahr lang die Vier-Tage-Woche bei vollem Gehalt getestet. Wissenschaftler der Universität Münster begleiteten den Versuch. Das Ergebnis überraschte selbst skeptische Betriebe: Die Produktivität blieb in fast allen Firmen stabil oder stieg leicht an, weil überflüssige Besprechungen gekürzt und Arbeitsabläufe klarer organisiert wurden. Zudem sank die Zahl der Krankheitstage spürbar. Gleichzeitig weisen Wirtschaftsverbände darauf hin, dass das Modell nicht in jeder Branche funktioniert: Im Pflegebereich, im Handwerk oder in der Gastronomie lässt sich Präsenzzeit kaum verdichten. Mehr als zwei Drittel der teilnehmenden Unternehmen wollen die kürzere Arbeitswoche dennoch dauerhaft beibehalten.',
        },
      ],
      questions: [
        mc(1, 'Wie wurde das Pilotprojekt in den 45 Unternehmen vergütet?', 'Die Beschäftigten erhielten weiterhin ihr volles Gehalt.', 'Das Gehalt wurde um zwanzig Prozent gekürzt.', 'Es gab eine zusätzliche Prämie für Überstunden.', 'a', 'Getestet wurde die Vier-Tage-Woche „bei vollem Gehalt“.', 'تمت التجربة مع الاحتفاظ بالراتب الكامل.'),
        mc(2, 'Warum blieb die Leistung trotz kürzerer Arbeitszeit hoch?', 'Sitzungen wurden reduziert und Abläufe besser strukturiert.', 'Alle Mitarbeitenden arbeiteten am Wochenende zu Hause weiter.', 'Die Firmen stellten doppelt so viele Hilfskräfte ein.', 'a', 'Überflüssige Besprechungen wurden gekürzt und Abläufe klarer organisiert.', 'تم تقليص الاجتماعات غير الضرورية وتنظيم سير العمل.'),
        mc(3, 'Welchen positiven Effekt beobachteten die Forschenden außerdem?', 'Es gab weniger Krankmeldungen.', 'Die Energiepreise sanken um die Hälfte.', 'Alle Kunden kauften häufiger online ein.', 'a', '„Zudem sank die Zahl der Krankheitstage spürbar.“', 'انخفض عدد أيام الإجازات المرضية بوضوح.'),
        mc(4, 'Wo sehen Wirtschaftsverbände Grenzen des Modells?', 'In Branchen mit fester Anwesenheitspflicht wie Pflege oder Gastronomie.', 'Ausschließlich in großen Softwareunternehmen.', 'Nur bei Behörden in Großstädten.', 'a', 'In Pflege, Handwerk und Gastronomie lässt sich Präsenzzeit kaum verdichten.', 'في قطاعات مثل التمريض والحرف والمطاعم يصعب تقليص ساعات التواجد.'),
        mc(5, 'Wie entschieden sich die meisten Firmen nach dem Test?', 'Über zwei Drittel möchten das Modell fortführen.', 'Fast alle kehrten sofort zur Fünf-Tage-Woche zurück.', 'Sie verlängerten die Arbeitszeit auf sechs Tage.', 'a', 'Mehr als zwei Drittel wollen die kürzere Arbeitswoche dauerhaft behalten.', 'قررت أكثر من ثلثي الشركات الاستمرار في النظام.'),
      ],
    },
    {
      theme: 'Presseartikel: Vertikale Gärten in Großstädten',
      partTitleDe: 'Lesen Teil 2 · Presseartikel (Multiple Choice a / b / c)',
      instructionsDe: 'Lesen Sie den Artikel und lösen Sie die Aufgaben 1–5.',
      instructionsAr: 'اقرأ المقال الصحفي وأجب عن الأسئلة من 1 إلى 5.',
      texts: [
        {
          id: 'gm2-2',
          label: 'Presseartikel',
          title: 'Grüne Fassaden gegen Sommerhitze',
          body: 'In dicht bebauten Innenstädten steigen die Temperaturen im Sommer oft um mehrere Grad höher als im Umland. Weil Platz für neue Parks fehlt, setzen immer mehr Stadtplaner auf begrünte Hauswände und Dächer. Messungen in Stuttgart und Berlin zeigen, dass bepflanzte Fassaden Gebäude im Hochsommer um bis zu fünf Grad kühlen und gleichzeitig Feinstaub binden. Außerdem speichern die Pflanzen Regenwasser und entlasten bei Starkregen die Kanalisation. Kritiker bemängeln allerdings die hohen Anschaffungs- und Pflegekosten für automatische Bewässerungssysteme. Deshalb fördern mehrere Kommunen Hauseigentümer inzwischen mit Zuschüssen von bis zu 50 Prozent der Baukosten.',
        },
      ],
      questions: [
        mc(1, 'Warum setzen Städte verstärkt auf begrünte Fassaden?', 'Es gibt in der Innenstadt kaum freie Flächen für neue Parks.', 'Parks werden von den Bürgern nicht mehr genutzt.', 'Pflanzen wachsen an Wänden schneller als im Boden.', 'a', '„Weil Platz für neue Parks fehlt...“', 'بسبب نقص المساحات الفارغة لإنشاء حدائق جديدة.'),
        mc(2, 'Welche Wirkung haben begrünte Hauswände im Sommer?', 'Sie senken die Temperatur am Gebäude und filtern Feinstaub.', 'Sie machen Klimaanlagen im Winter überflüssig.', 'Sie verdoppeln die Helligkeit in den Wohnungen.', 'a', 'Sie kühlen um bis zu fünf Grad und binden Feinstaub.', 'تبرد المباني حتى 5 درجات وتنقي الهواء من الغبار الدقيق.'),
        mc(3, 'Wie helfen die Pflanzen bei starkem Regen?', 'Sie nehmen Wasser auf und entlasten die Kanalisation.', 'Sie leiten das Wasser direkt auf die Straße.', 'Sie verhindern Gewitter in der Innenstadt.', 'a', 'Die Pflanzen speichern Regenwasser.', 'تخزن مياه الأمطار وتخفف الضغط عن شبكات الصرف.'),
        mc(4, 'Was wird an vertikalen Gärten kritisch gesehen?', 'Die hohen Kosten für Einrichtung und Pflege.', 'Dass die Fassaden dadurch lauter werden.', 'Dass sie die Häuser im Sommer aufheizen.', 'a', 'Hohe Anschaffungs- und Pflegekosten werden bemängelt.', 'ارتفاع تكاليف التركيب والصيانة والري.'),
        mc(5, 'Wie unterstützen einige Städte interessierte Eigentümer?', 'Sie übernehmen bis zur Hälfte der Baukosten als Zuschuss.', 'Sie liefern kostenlos neue Fenster.', 'Sie erlassen zehn Jahre lang alle Steuern.', 'a', 'Kommunen fördern mit Zuschüssen von bis zu 50 Prozent.', 'تقدم البلديات دعماً مالياً يصل إلى 50% من تكلفة البناء.'),
      ],
    },
    {
      theme: 'Presseartikel: Bibliotheken der Zukunft',
      partTitleDe: 'Lesen Teil 2 · Presseartikel (Multiple Choice a / b / c)',
      instructionsDe: 'Lesen Sie den Bericht und wählen Sie jeweils a, b oder c.',
      instructionsAr: 'اقرأ التقرير واختر الإجابة الصحيحة.',
      texts: [
        {
          id: 'gm2-3',
          label: 'Presseartikel',
          title: 'Mehr als Bücherregale: Offene Lernräume für alle',
          body: 'Lange Zeit galten öffentliche Bibliotheken als stille Orte, an denen man vor allem Romane auslieh. Heute erleben sie einen bemerkenswerten Wandel: In vielen Städten verwandeln sie sich in lebendige Treffpunkte ohne Konsumzwang. Neben gedruckten Büchern stehen dort 3D-Drucker, Nähmaschinen, Tonstudios und Gruppenräume für Studierende zur Verfügung. Manche Bibliotheken testen sogar verlängerte Öffnungszeiten am Sonntag ohne Personal vor Ort — Mitglieder öffnen die Tür einfach mit ihrem Bibliotheksausweis. Gerade für Menschen mit kleinerem Einkommen bieten diese Häuser einen wertvollen Zugang zu Bildung und digitaler Technik.',
        },
      ],
      questions: [
        mc(1, 'Wie verändern sich viele Stadtbibliotheken heute?', 'Sie werden zu vielseitigen Treffpunkten und Lernorten.', 'Sie verleihen künftig nur noch gedruckte Romane.', 'Sie schließen alle Lesesäle für Studierende.', 'a', 'Sie verwandeln sich in lebendige Treffpunkte ohne Konsumzwang.', 'تتحول المكتبات إلى ملتقيات حيوية ومراكز تعلم متنوعة.'),
        mc(2, 'Was kann man in modernen Bibliotheken inzwischen oft zusätzlich nutzen?', 'Geräte wie 3D-Drucker, Nähmaschinen und Gruppenräume.', 'Kostenlose Hotelzimmer für Touristen.', 'Einen Fahrservice nach Hause.', 'a', 'Im Text werden 3D-Drucker, Nähmaschinen, Tonstudios und Gruppenräume genannt.', 'تتوفر طابعات ثلاثية الأبعاد وآلات خياطة وغرف مجموعات.'),
        mc(3, 'Wie funktioniert der Sonntagsbetrieb in einigen Pilotbibliotheken?', 'Mitglieder betreten das Gebäude selbstständig mit ihrem Ausweis.', 'Man muss eine Woche vorher einen Termin buchen.', 'Nur Mitarbeitende der Stadtverwaltung haben Zutritt.', 'a', 'Sie öffnen die Tür einfach mit dem Bibliotheksausweis.', 'يدخل الأعضاء باستخدام بطاقة المكتبة بدون موظفين.'),
        mc(4, 'Was bedeutet „ohne Konsumzwang“ im Zusammenhang mit Bibliotheken?', 'Man darf sich dort aufhalten, ohne etwas kaufen zu müssen.', 'Man darf dort keine Getränke mitbringen.', 'Der Ausweis kostet keinen Beitrag mehr.', 'a', 'Im Gegensatz zu Cafés muss man nichts bestellen.', 'يمكن البقاء في المكان دون الحاجة لشراء شيء.'),
        mc(5, 'Für wen sind diese Angebote laut Artikel besonders wichtig?', 'Für Menschen mit geringerem Budget.', 'Ausschließlich für professionelle Musiker.', 'Nur für Kinder im Vorschulalter.', 'a', 'Besonders wertvoll für Menschen mit kleinerem Einkommen.', 'مهمة جداً لأصحاب الدخل المحدود للوصول للتعليم والتقنية.'),
      ],
    },
    {
      theme: 'Presseartikel: Reparieren statt Wegwerfen',
      partTitleDe: 'Lesen Teil 2 · Presseartikel (Multiple Choice a / b / c)',
      instructionsDe: 'Lesen Sie den Artikel und kreuzen Sie a, b oder c an.',
      instructionsAr: 'اقرأ المقال واختر a أو b أو c.',
      texts: [
        {
          id: 'gm2-4',
          label: 'Presseartikel',
          title: 'Warum Repair-Cafés boomen',
          body: 'Ein defekter Toaster, ein wackeliger Stuhl oder ein langsamer Laptop: Noch vor wenigen Jahren landeten solche Geräte fast automatisch im Müll. Heute finden in Deutschland über tausend sogenannte Repair-Cafés statt. Dort helfen ehrenamtliche Technikerinnen und Handwerker Besuchern dabei, kaputte Alltagsgegenstände gemeinsam wieder instand zu setzen. Die Hilfe kostet nichts — bezahlt werden nur Ersatzteile und freiwillige Spenden für Kaffee und Kuchen. Neben dem Umweltschutz schätzen viele Gäste den sozialen Austausch zwischen Jung und Alt. Zudem hat die Europäische Union ein „Recht auf Reparatur“ beschlossen, das Hersteller verpflichtet, Ersatzteile länger anzubieten.',
        },
      ],
      questions: [
        mc(1, 'Was ist das Prinzip eines Repair-Cafés?', 'Ehrenamtliche unterstützen Gäste beim gemeinsamen Reparieren.', 'Man gibt Geräte ab und holt sie nach zwei Wochen repariert ab.', 'Dort werden ausschließlich gebrauchte Kaffeemaschinen verkauft.', 'a', 'Besucher reparieren gemeinsam mit ehrenamtlichen Helfern.', 'يساعد متطوعون الزوار في إصلاح أجهزتهم معاً.'),
        mc(2, 'Was müssen Besucher im Repair-Café bezahlen?', 'Nur nötige Ersatzteile sowie freiwillige Spenden.', 'Eine feste Stundenpauschale von 40 Euro.', 'Einen jährlichen Mitgliedsbeitrag.', 'a', 'Die Hilfe ist kostenlos; nur Ersatzteile und freiwillige Spenden.', 'المساعدة مجانية، ويُدفع فقط ثمن قطع الغيار أو تبرع اختياري.'),
        mc(3, 'Was gefällt vielen Besuchern neben dem Umweltschutz besonders?', 'Die Begegnung zwischen verschiedenen Generationen.', 'Dass die Reparatur schneller geht als im Fachgeschäft.', 'Dass man dort neue Laptops gewinnen kann.', 'a', 'Sie schätzen den sozialen Austausch zwischen Jung und Alt.', 'التواصل الاجتماعي بين الشباب وكبار السن.'),
        mc(4, 'Was verpflichtet Hersteller durch die neue EU-Regelung?', 'Ersatzteile über einen längeren Zeitraum bereitzustellen.', 'Alle Geräte kostenlos auszutauschen.', 'Nur noch Holzprodukte herzustellen.', 'a', 'Das „Recht auf Reparatur“ verpflichtet zu länger verfügbaren Ersatzteilen.', 'يلزم الشركات المصنعة بتوفير قطع الغيار لفترة أطول.'),
        mc(5, 'Wie verbreitet sind Repair-Cafés heute in Deutschland?', 'Es gibt inzwischen mehr als tausend solcher Initiativen.', 'Sie existieren bisher nur in drei Modellstädten.', 'Sie finden ausschließlich einmal im Jahr statt.', 'a', 'Über tausend Repair-Cafés finden in Deutschland statt.', 'يوجد أكثر من ألف مقهى إصلاح في ألمانيا.'),
      ],
    },
  ],
  teil3: [
    {
      theme: 'Leserbriefe & Regeln: Smartphone-Verbot an Schulen',
      partTitleDe: 'Lesen Teil 3 · Leserbriefe & Kommentare (Meinungen zuordnen / Richtig-Falsch)',
      instructionsDe: 'Lesen Sie die vier Leserbriefe zum Thema „Handyverbot in der Schule“ und die Schulordnung. Beantworten Sie die Fragen 1–6.',
      instructionsAr: 'اقرأ آراء القراء الأربعة واللائحة المدرسية ثم أجب عن الأسئلة 1–6.',
      texts: [
        { id: 'gm3-1a', label: 'Kommentar A (Katrin, Lehrerin)', title: 'Mehr Ruhe in den Pausen', body: 'Seit unsere Schule das Handy in den Pausen verbietet, reden die Kinder endlich wieder miteinander und spielen auf dem Hof. Im Unterricht setzen wir Tablets gezielt ein — private Smartphones lenken dagegen nur ab.' },
        { id: 'gm3-1b', label: 'Kommentar B (Jonas, Schüler 17)', title: 'Lieber Medienkompetenz üben', body: 'Ein komplettes Verbot löst das Problem nicht. Im Studium und Beruf müssen wir selbstständig mit digitalen Geräten umgehen können. Sinnvoller wären klare Regeln statt pauschaler Verbote.' },
        { id: 'gm3-1c', label: 'Kommentar C (Herr Demir, Vater)', title: 'Erreichbarkeit nach dem Unterricht', body: 'Während des Unterrichts gehört das Handy ausgeschaltet in die Tasche. Nach Schulschluss muss mein Sohn mich aber anrufen können, wenn der Bus ausfällt.' },
        { id: 'gm3-1d', label: 'Schulordnung (Auszug)', title: 'Nutzungsregel', body: 'Private Mobiltelefone sind auf dem Schulgelände zwischen 7:45 und 13:30 Uhr lautlos im Spind oder in der Schultasche aufzubewahren. Bei Notfällen steht das Sekretariat jederzeit zur Verfügung.' },
      ],
      questions: [
        rf(1, 'Katrin lehnt jegliche digitale Technik im Unterricht ab.', 'falsch', 'Im Unterricht setzt ihre Schule gezielt Tablets ein.', 'تستخدم المدرسة الأجهزة اللوحية بشكل هادف في الدرس.', 'Kommentar A'),
        rf(2, 'Jonas spricht sich gegen ein vollständiges Handyverbot aus.', 'richtig', 'Er plädiert für Medienkompetenz und klare Regeln statt Verbot.', 'يرى يوناس أن المنع الكامل لا يحل المشكلة.', 'Kommentar B'),
        rf(3, 'Herr Demir möchte, dass sein Sohn das Handy auch im Unterricht nutzen darf.', 'falsch', 'Während des Unterrichts soll es ausgeschaltet in der Tasche bleiben.', 'يرى أنه يجب إغلاقه أثناء الحصص.', 'Kommentar C'),
        rf(4, 'Laut Schulordnung dürfen Schüler ihr Handy erst nach 13:30 Uhr wieder auf dem Gelände nutzen.', 'richtig', 'Das Verbot gilt zwischen 7:45 und 13:30 Uhr.', 'تسري القاعدة بين 7:45 و13:30.', 'Schulordnung'),
        rf(5, 'Bei dringenden Notfällen können Eltern die Schule über das Sekretariat erreichen.', 'richtig', '„Bei Notfällen steht das Sekretariat jederzeit zur Verfügung.“', 'في الحالات الطارئة يتوفر مكتب السكرتارية دائماً.', 'Schulordnung'),
        rf(6, 'Katrin beobachtet nach dem Pausenverbot mehr persönliche Gespräche unter Schülern.', 'richtig', '„Die Kinder reden endlich wieder miteinander.“', 'تلاحظ كاترين أن الطلاب عادوا للتحدث مع بعضهم.', 'Kommentar A'),
      ],
    },
    {
      theme: 'Kommentare & Regeln: Homeoffice-Pflicht oder Präsenz?',
      partTitleDe: 'Lesen Teil 3 · Lesermeinungen & Betriebsvereinbarung',
      instructionsDe: 'Lesen Sie die Kommentare und die Betriebsvereinbarung und prüfen Sie die Aussagen 1–6.',
      instructionsAr: 'اقرأ التعليقات واتفاقية العمل وحدد صحيح أم خطأ.',
      texts: [
        { id: 'gm3-2a', label: 'Kommentar A (Sabine)', title: 'Zeitgewinn für die Familie', body: 'Durch drei Tage Homeoffice pro Woche spare ich täglich 90 Minuten Pendelzeit. Ich arbeite konzentrierter und kann nachmittags meine Kinder abholen.' },
        { id: 'gm3-2b', label: 'Kommentar B (Mehmet)', title: 'Teamgeist braucht Begegnung', body: 'Viele gute Ideen entstehen bei uns spontan in der Kaffeeküche. Für neue Auszubildende ist es schwierig, wenn fast alle Kollegen nur per Bildschirm erreichbar sind.' },
        { id: 'gm3-2c', label: 'Betriebsvereinbarung', title: 'Mobiles Arbeiten § 4', body: 'Nach der Probezeit können Beschäftigte bis zu zwei Tage pro Woche mobil arbeiten. Dienstags gilt für alle Teams Anwesenheitspflicht im Büro. Die Arbeitsmittel stellt das Unternehmen bereit.' },
      ],
      questions: [
        rf(1, 'Sabine verliert im Homeoffice mehr Zeit als im Büro.', 'falsch', 'Sie spart täglich 90 Minuten Fahrzeit.', 'توفر سابين 90 دقيقة يومياً من التنقل.', 'Kommentar A'),
        rf(2, 'Mehmet hält Präsenz im Büro besonders für Berufseinsteiger für wichtig.', 'richtig', 'Für neue Auszubildende ist reine Bildschirmkommunikation schwierig.', 'يرى مهمت أن الحضور مهم خصوصاً للمتدربين الجدد.', 'Kommentar B'),
        rf(3, 'Schon in der Probezeit darf man laut Betriebsvereinbarung zwei Tage im Homeoffice arbeiten.', 'falsch', 'Erst „nach der Probezeit“ ist mobiles Arbeiten möglich.', 'العمل عن بُعد مسموح بعد فترة التجربة فقط.', 'Betriebsvereinbarung'),
        rf(4, 'Am Dienstag müssen alle Mitarbeitenden im Büro sein.', 'richtig', 'Dienstags gilt Anwesenheitspflicht für alle Teams.', 'يوم الثلاثاء حضور إلزامي لجميع الفرق.', 'Betriebsvereinbarung'),
        rf(5, 'Beschäftigte müssen ihren Laptop für das Homeoffice selbst kaufen.', 'falsch', 'Die Arbeitsmittel stellt das Unternehmen bereit.', 'توفر الشركة معدات العمل.', 'Betriebsvereinbarung'),
        rf(6, 'Beide Kommentatoren vertreten exakt dieselbe Meinung.', 'falsch', 'Sabine betont die Vorteile des Homeoffice, Mehmet die Vorteile von Präsenz.', 'لكل منهما وجهة نظر مختلفة حول العمل المنزلي.', 'Kommentar A/B'),
      ],
    },
    {
      theme: 'Kommentare & Regeln: Autofreie Innenstädte',
      partTitleDe: 'Lesen Teil 3 · Leserbriefe & Stadtinfo',
      instructionsDe: 'Lesen Sie die Meinungen und die Hinweise der Stadtverwaltung (Richtig / Falsch).',
      instructionsAr: 'اقرأ آراء السكان وإرشادات البلدية وحدد صحيح أم خطأ.',
      texts: [
        { id: 'gm3-3a', label: 'Kommentar A (Frau Winkler, Buchhändlerin)', title: 'Mehr Laufkundschaft', body: 'Zuerst hatte ich Angst vor Umsatzverlusten. Doch seit die Hauptstraße verkehrsberuhigt ist, verweilen viel mehr Menschen vor meinem Schaufenster und kommen spontan herein.' },
        { id: 'gm3-3b', label: 'Kommentar B (Herr Brandt, Handwerker)', title: 'Ausnahmen für Betriebe nötig', body: 'Für Spaziergänger ist eine ruhige Innenstadt wunderbar. Aber wir Handwerker müssen schwere Werkzeuge zu Kunden bringen — ohne Liefergenehmigung klappt das nicht.' },
        { id: 'gm3-3c', label: 'Stadtinfo', title: 'Zufahrtsregelung Altstadt', body: 'Lieferverkehr und Handwerksbetriebe mit Sonderausweis dürfen montags bis samstags von 6:00 bis 10:30 Uhr einfahren. Für mobilitätseingeschränkte Personen stehen 20 kostenlose Parkplätze am Nordtor bereit.' },
      ],
      questions: [
        rf(1, 'Frau Winkler verzeichnet seit der Verkehrsberuhigung weniger Kunden.', 'falsch', 'Es kommen sogar mehr Menschen spontan in ihre Buchhandlung.', 'ازداد عدد الزبائن العابرين في مكتبتها.', 'Kommentar A'),
        rf(2, 'Herr Brandt wünscht sich Sonderregeln für Handwerksfahrzeuge.', 'richtig', 'Er betont die Notwendigkeit einer Liefergenehmigung.', 'يطالب بتصاريح دخول لسيارات الحرفيين.', 'Kommentar B'),
        rf(3, 'Handwerker mit Sonderausweis dürfen um 8 Uhr morgens in die Altstadt fahren.', 'richtig', 'Einfahrt ist Mo–Sa von 6:00 bis 10:30 Uhr erlaubt.', 'الدخول مسموح بين 6:00 و10:30 صباحاً.', 'Stadtinfo'),
        rf(4, 'Auch am Sonntagvormittag ist der reguläre Lieferverkehr erlaubt.', 'falsch', 'Die Regelung gilt nur montags bis samstags.', 'القاعدة تسري من الاثنين إلى السبت فقط.', 'Stadtinfo'),
        rf(5, 'Am Nordtor gibt es kostenfreie Parkplätze für Menschen mit eingeschränkter Mobilität.', 'richtig', '20 kostenlose Parkplätze am Nordtor.', 'يوجد 20 موقفاً مجانياً عند البوابة الشمالية.', 'Stadtinfo'),
        rf(6, 'Frau Winkler war von Anfang an völlig sorgenfrei wegen der Sperrung.', 'falsch', 'Zuerst hatte sie Angst vor Umsatzverlusten.', 'كانت قلقة في البداية من انخفاض المبيعات.', 'Kommentar A'),
      ],
    },
    {
      theme: 'Kommentare & Regeln: Trinkgeld & Kartenzahlung',
      partTitleDe: 'Lesen Teil 3 · Lesermeinungen & Kundenhinweis',
      instructionsDe: 'Prüfen Sie anhand der Texte, ob die Aussagen 1–6 richtig oder falsch sind.',
      instructionsAr: 'تحقق من صحة العبارات 1–6 اعتماداً على النصوص.',
      texts: [
        { id: 'gm3-4a', label: 'Kommentar A (Lukas)', title: 'Karte spart Zeit', body: 'Ich habe fast nie Bargeld dabei. Wenn ein Café nur Barzahlung akzeptiert, gehe ich oft weiter — auch kleine Beträge zahle ich lieber kontaktlos.' },
        { id: 'gm3-4b', label: 'Kommentar B (Frau Berger)', title: 'Überblick mit Bargeld', body: 'Mit Scheinen und Münzen merke ich viel besser, wie viel ich in der Woche ausgebe. Außerdem funktioniert Bargeld auch dann, wenn das Internet einmal ausfällt.' },
        { id: 'gm3-4c', label: 'Aushang Bistro', title: 'Zahlungshinweis', body: 'In unserem Bistro können Sie ab jedem Betrag bar, per EC-Karte oder Smartphone bezahlen. Trinkgeld geben Sie gern freiwillig — es wird vollständig unter dem gesamten Service- und Küchenteam aufgeteilt.' },
      ],
      questions: [
        rf(1, 'Lukas besucht Cafés, die nur Bargeld nehmen, besonders gern.', 'falsch', 'Er geht dann oft weiter.', 'يمر غالباً إلى مقهى آخر إذا كان الدفع نقداً فقط.', 'Kommentar A'),
        rf(2, 'Frau Berger schätzt an Bargeld die bessere Ausgabenkontrolle.', 'richtig', 'Sie merkt damit besser, wie viel sie ausgibt.', 'يساعدها النقد على مراقبة مصاريفها.', 'Kommentar B'),
        rf(3, 'Im Bistro gilt ein Mindestbetrag von 10 Euro für Kartenzahlung.', 'falsch', 'Man kann „ab jedem Betrag“ mit Karte zahlen.', 'يمكن الدفع بالبطاقة لأي مبلغ دون حد أدنى.', 'Aushang Bistro'),
        rf(4, 'Das Trinkgeld im Bistro geht ausschließlich an die Bedienung.', 'falsch', 'Es wird unter dem gesamten Service- und Küchenteam aufgeteilt.', 'يُوزع الإكرامية على فريق الخدمة والمطبخ معاً.', 'Aushang Bistro'),
        rf(5, 'Frau Berger nennt die Unabhängigkeit vom Internet als Vorteil von Bargeld.', 'richtig', 'Bargeld funktioniert auch bei Internetausfall.', 'تذكر أنه يعمل حتى عند انقطاع الإنترنت.', 'Kommentar B'),
        rf(6, 'Im Bistro ist das Geben von Trinkgeld verpflichtend.', 'falsch', 'Es ist ausdrücklich freiwillig.', 'الإكرامية اختيارية وليست إلزامية.', 'Aushang Bistro'),
      ],
    },
  ],
};

export const GOETHE_MID_SB: Record<LiveSprachbausteinePart, readonly TelcSprachbausteineSet[]> = {
  teil1: [
    {
      theme: 'Goethe B1/B2 Grammatik: Praktikumsbewerbung',
      textTitle: 'Bewerbung um ein Fachpraktikum',
      clozeText:
        'Sehr geehrte Frau König,\nmit großem Interesse habe ich [1] Ihrer Website gelesen, dass Sie ab Oktober Praktikanten suchen. [2] ich derzeit im fünften Semester Informatik studiere, möchte ich meine theoretischen Kenntnisse gern praktisch anwenden. Bereits im letzten Jahr [3] ich ein kleines Webprojekt [4], bei [5] ich für die Datenbank zuständig war. Ihre Firma spricht mich besonders an, [6] Sie nachhaltige Softwarelösungen entwickeln. Ich arbeite sowohl selbstständig [7] auch gern im Team. Über eine Einladung zu einem persönlichen Gespräch [8] ich mich sehr freuen. Alle Zeugnisse sende ich [9] im Anhang. Vielen Dank [10] Ihre Zeit!\nMit freundlichen Grüßen\nYassin El Amrani',
      questions: [
        mc(1, 'Lücke [1]', 'auf', 'in', 'an', 'a', 'Standardpräposition: auf einer Website lesen.', 'نستخدم auf مع المواقع الإلكترونية.'),
        mc(2, 'Lücke [2]', 'Da', 'Obwohl', 'Trotzdem', 'a', 'Kausaler Nebensatz am Satzanfang: Da ...', 'أداة السبب في بداية الجملة Da.'),
        mc(3, 'Lücke [3]', 'habe', 'bin', 'werde', 'a', 'Perfekt mit „haben“ (durchgeführt).', 'الماضي التام مع haben.'),
        mc(4, 'Lücke [4]', 'durchgeführt', 'durchführen', 'durchzuführen', 'a', 'Partizip II nach „habe“ → durchgeführt.', 'التصريف الثالث بعد habe.'),
        mc(5, 'Lücke [5]', 'dem', 'den', 'der', 'a', 'Relativpronomen für „das Projekt“ nach „bei“ (Dativ) → dem.', 'اسم موصول محايد في الداتيف dem.'),
        mc(6, 'Lücke [6]', 'weil', 'denn', 'damit', 'a', 'Nebensatz mit Verbendstellung (entwickeln) → weil.', 'الفعل في النهاية يتطلب weil.'),
        mc(7, 'Lücke [7]', 'als', 'wie', 'oder', 'a', 'Zweiteiliger Konnektor: sowohl ... als auch.', 'التركيب المزدوج sowohl ... als auch.'),
        mc(8, 'Lücke [8]', 'würde', 'werde', 'war', 'a', 'Höflicher Konjunktiv II: würde ich mich freuen.', 'صيغة التأدب würde ich mich freuen.'),
        mc(9, 'Lücke [9]', 'Ihnen', 'Sie', 'Ihr', 'a', '„senden“ + Dativ der Person → Ihnen.', 'الفعل senden يأخذ الداتيف Ihnen.'),
        mc(10, 'Lücke [10]', 'für', 'über', 'auf', 'a', 'Feste Verbindung: Vielen Dank für + Akkusativ.', 'التركيب الصحيح Vielen Dank für.'),
      ],
    },
    {
      theme: 'Goethe B1/B2 Grammatik: Leserbrief zu Nachtzügen',
      textTitle: 'Mehr Nachtzüge durch Europa',
      clozeText:
        'Sehr geehrte Redaktion,\nIhren Artikel über neue Nachtzugverbindungen habe ich mit großer Zustimmung gelesen. [1] immer mehr Menschen klimafreundlich reisen möchten, sind viele Strecken noch zu teuer. [2] man früh genug bucht, findet man manchmal günstige Plätze, [3] kurzfristig bleibt das Flugzeug oft billiger. Meiner Meinung [4] sollte die Bahn stärker gefördert [5]. Außerdem wäre es wichtig, [6] die Buchung grenzüberschreitender Tickets einfacher wird. Ich bin überzeugt, dass moderne Schlafwagen für Geschäftsreisende [7] Urlauber attraktiv sind. Ohne verlässliche Fahrpläne [8] jedoch viele Pendler beim Auto bleiben. Ich hoffe, [9] die Politik dieses Thema ernst nimmt und bald konkrete Schritte [10].',
      questions: [
        mc(1, 'Lücke [1]', 'Obwohl', 'Weil', 'Deshalb', 'a', 'Gegensatz mit Verb am Ende → Obwohl.', 'أداة التناقض Obwohl.'),
        mc(2, 'Lücke [2]', 'Wenn', 'Als', 'Ob', 'a', 'Allgemeine Bedingung in der Gegenwart → Wenn.', 'شرط عام في المضارع Wenn.'),
        mc(3, 'Lücke [3]', 'aber', 'weil', 'dass', 'a', 'Hauptsatz-Gegensatz an Position 0 → aber.', 'استدراك بين جملتين رئيسيتين aber.'),
        mc(4, 'Lücke [4]', 'nach', 'zu', 'bei', 'a', 'Feste Wendung: Meiner Meinung nach.', 'التعبير الثابت Meiner Meinung nach.'),
        mc(5, 'Lücke [5]', 'werden', 'sein', 'haben', 'a', 'Passiv mit Modalverb: gefördert werden.', 'مبني للمجهول مع فعل ناقص werden.'),
        mc(6, 'Lücke [6]', 'dass', 'ob', 'was', 'a', 'Nebensatz nach „wäre es wichtig“ → dass.', 'جملة مكملة بـ dass.'),
        mc(7, 'Lücke [7]', 'und', 'als', 'trotz', 'a', 'Aufzählung zweier Gruppen → und.', 'الربط بين مجموعتين بـ und.'),
        mc(8, 'Lücke [8]', 'werden', 'wurden', 'sind', 'a', 'Prognose im Futur I → werden ... bleiben.', 'توقع مستقبلي باستخدام werden.'),
        mc(9, 'Lücke [9]', 'dass', 'weil', 'wenn', 'a', 'Nach „hoffen“ folgt ein dass-Satz.', 'بعد hoffen نستخدم dass.'),
        mc(10, 'Lücke [10]', 'einleitet', 'einleiten', 'eingeleitet', 'a', 'Subjekt „die Politik“ (Singular) im Nebensatz → einleitet.', 'الفاعل مفرد في جملة فرعية einleitet.'),
      ],
    },
    {
      theme: 'Goethe B1/B2 Grammatik: Beschwerde über Online-Bestellung',
      textTitle: 'Reklamation zu Bestellung Nr. 8841',
      clozeText:
        'Sehr geehrte Damen und Herren,\nvor zwei Wochen habe ich in [1] Online-Shop eine Kaffeemaschine bestellt. Laut Lieferbestätigung [2] das Paket bereits am Montag ankommen. [3] es erst am Freitag geliefert wurde, fehlte die deutsche Bedienungsanleitung. Zudem ist der Wassertank beschädigt, [4] ich das Gerät gar nicht benutzen kann. Ich habe bereits zweimal versucht, Ihren Kundenservice telefonisch [5], aber leider nahm niemand ab. Da ich das Gerät dringend benötige, bitte ich Sie [6] eine schnelle Ersatzlieferung. Sollte [7] bis zum 15. Mai keine Lösung geben, trete ich [8] Kaufvertrag zurück. Eine Kopie der Rechnung füge ich dieser E-Mail [9]. Ich erwarte Ihre Rückmeldung [10] fünf Werktagen.',
      questions: [
        mc(1, 'Lücke [1]', 'Ihrem', 'Ihren', 'Ihrer', 'a', '„in“ + Dativ maskulin („der Shop“) → Ihrem.', 'بعد in (مكان) مذكر داتيف Ihrem.'),
        mc(2, 'Lücke [2]', 'sollte', 'musste', 'darf', 'a', 'Geplante Ankündigung in der Vergangenheit: sollte ankommen.', 'كان من المفترض sollte.'),
        mc(3, 'Lücke [3]', 'Als', 'Wenn', 'Ob', 'a', 'Einmaliges Ereignis in der Vergangenheit → Als.', 'حدث مفرد في الماضي Als.'),
        mc(4, 'Lücke [4]', 'sodass', 'obwohl', 'damit', 'a', 'Folge (Konsekutivsatz) → sodass.', 'نتيجة بحيث sodass.'),
        mc(5, 'Lücke [5]', 'zu erreichen', 'erreichen', 'erreicht', 'a', 'Nach „versuchen“ steht Infinitiv mit „zu“.', 'بعد versuchen يأتي المصدر مع zu.'),
        mc(6, 'Lücke [6]', 'um', 'für', 'über', 'a', 'Feste Verbindung: bitten um + Akkusativ.', 'الفعل bitten يأخذ um.'),
        mc(7, 'Lücke [7]', 'es', 'man', 'das', 'a', 'Feste Wendung: es gibt → sollte es geben.', 'التعبير الثابت es gibt.'),
        mc(8, 'Lücke [8]', 'vom', 'aus', 'mit', 'a', 'Feste Wendung: vom Kaufvertrag zurücktreten.', 'التراجع عن العقد vom Kaufvertrag.'),
        mc(9, 'Lücke [9]', 'bei', 'zu', 'an', 'a', 'Trennbares Verb: beifügen → füge ... bei.', 'الفعل المنفصل beifügen.'),
        mc(10, 'Lücke [10]', 'innerhalb', 'während', 'seit', 'a', 'Fristangabe: innerhalb (von) fünf Werktagen.', 'تحديد المهلة innerhalb.'),
      ],
    },
    {
      theme: 'Goethe B1/B2 Grammatik: Auslandssemester',
      textTitle: 'Erfahrungsbericht aus Wien',
      clozeText:
        'Liebe Kommilitonen,\nwer über ein Auslandssemester nachdenkt, [1] unbedingt Wien in Betracht ziehen. Obwohl die Wohnungssuche anfangs Geduld [2], hat sich jede Mühe gelohnt. An der Universität wurde ich von einem Buddy-Programm unterstützt, [3] mir den Start enorm erleichtert hat. Neben den spannenden Seminaren habe ich gelernt, selbstständiger [4] und neue Perspektiven einzunehmen. Besonders beeindruckt hat mich, [5] gut der öffentliche Nahverkehr funktioniert. Man kann [6] wenig Geld das ganze Semester mobil sein. Wenn ich noch einmal entscheiden [7], würde ich wieder sofort fahren. Allen Interessierten rate ich, sich frühzeitig [8] ein Stipendium zu bewerben. Bei Fragen könnt ihr euch jederzeit [9] mich wenden — ich helfe euch [10] gern weiter!',
      questions: [
        mc(1, 'Lücke [1]', 'sollte', 'müsst', 'sollen', 'a', 'Subjekt „wer“ verlangt 3. Person Singular → sollte.', 'الفاعل wer يعامل معاملة المفرد sollte.'),
        mc(2, 'Lücke [2]', 'erforderte', 'erfordern', 'erfordertet', 'a', 'Präteritum Singular zu „die Wohnungssuche“.', 'ماضٍ بسيط للمفرد erforderte.'),
        mc(3, 'Lücke [3]', 'das', 'die', 'der', 'a', 'Relativpronomen für „das Programm“ (neutral Nominativ) → das.', 'اسم موصول محايد das.'),
        mc(4, 'Lücke [4]', 'zu arbeiten', 'arbeiten', 'gearbeitet', 'a', 'Erweiterter Infinitiv nach „gelernt“ → zu arbeiten.', 'مصدر موسع مع zu.'),
        mc(5, 'Lücke [5]', 'wie', 'dass', 'ob', 'a', 'Gradfrage im Nebensatz: wie gut ...', 'لبيان الدرجة wie gut.'),
        mc(6, 'Lücke [6]', 'für', 'bei', 'aus', 'a', 'Preisangabe: für wenig Geld.', 'مع السعر نستخدم für.'),
        mc(7, 'Lücke [7]', 'könnte', 'kann', 'konnte', 'a', 'Konjunktiv II im Wenn-Satz passend zu „würde“.', 'صيغة الشرط غير الواقعي könnte.'),
        mc(8, 'Lücke [8]', 'um', 'auf', 'an', 'a', 'Feste Verbindung: sich bewerben um + Akkusativ.', 'الفعل sich bewerben يأخذ um.'),
        mc(9, 'Lücke [9]', 'an', 'zu', 'bei', 'a', 'Feste Verbindung: sich wenden an + Akkusativ.', 'الفعل sich wenden يأخذ an.'),
        mc(10, 'Lücke [10]', 'sehr', 'viel', 'mehr', 'a', 'Steigerung von „gern“ → sehr gern.', 'نستخدم sehr قبل gern.'),
      ],
    },
  ],
  teil2: [
    buildWbSet(
      'Goethe B1/B2 Wortschatz: Nachhaltiger Konsum',
      'Bewusster einkaufen im Alltag',
      'Immer mehr Verbraucher achten beim Einkaufen nicht nur auf den Preis, sondern auch auf [1] und Herkunft. Regionale Lebensmittel haben kürzere [2] und bleiben dadurch länger frisch. Auch bei Kleidung wächst das [3] an langlebigen Materialien statt billiger Massenware. Secondhand-Läden und Tauschbörsen sind längst keine [4] mehr, sondern ein fester Trend. Experten betonen jedoch, dass nachhaltiger Konsum für alle bezahlbar [5] muss. Klare Siegel auf Verpackungen helfen dabei, bewusste [6] zu treffen.',
      [
        { key: 'a', word: 'Qualität' },
        { key: 'b', word: 'Transportwege' },
        { key: 'c', word: 'Interesse' },
        { key: 'd', word: 'Ausnahme' },
        { key: 'e', word: 'bleiben' },
        { key: 'f', word: 'Entscheidungen' },
        { key: 'g', word: 'Störungen' },
        { key: 'h', word: 'Wetterlagen' },
        { key: 'i', word: 'Verluste' },
      ],
      [
        [1, 'a', 'Preis, „Qualität“ und Herkunft bilden eine logische Reihe.', 'الجودة (Qualität) مع السعر والمصدر.'],
        [2, 'b', 'Regionale Produkte haben kürzere „Transportwege“.', 'مسافات نقل أقصر (Transportwege).'],
        [3, 'c', 'Das „Interesse“ an + Dativ wächst.', 'يزداد الاهتمام (Interesse).'],
        [4, 'd', 'Keine „Ausnahme“ mehr = inzwischen ganz normal.', 'لم تعد استثناءً (Ausnahme).'],
        [5, 'e', 'Bezahlbar „bleiben“.', 'أن يبقى في متناول الجميع (bleiben).'],
        [6, 'f', 'Funktionsverbgefüge: „Entscheidungen“ treffen.', 'اتخاذ قرارات واعية (Entscheidungen).'],
      ]
    ),
    buildWbSet(
      'Goethe B1/B2 Wortschatz: Lebenslanges Lernen',
      'Weiterbildung im Berufsleben',
      'Die Arbeitswelt verändert sich durch Digitalisierung in hohem [1]. Wer beruflich erfolgreich bleiben möchte, sollte regelmäßig neue [2] erwerben. Viele Betriebe bieten ihren Beschäftigten inzwischen bezahlte [3] oder Online-Seminare an. Dabei geht es nicht nur um Fachwissen, sondern auch um soziale [4] wie Teamfähigkeit und Konfliktlösung. Wer neugierig bleibt, steigert nicht nur seine [5] auf dem Arbeitsmarkt, sondern gewinnt auch persönlich an [6].',
      [
        { key: 'a', word: 'Tempo' },
        { key: 'b', word: 'Fähigkeiten' },
        { key: 'c', word: 'Fortbildungen' },
        { key: 'd', word: 'Kompetenzen' },
        { key: 'e', word: 'Chancen' },
        { key: 'f', word: 'Sicherheit' },
        { key: 'g', word: 'Rechnungen' },
        { key: 'h', word: 'Verspätungen' },
        { key: 'i', word: 'Zufälle' },
      ],
      [
        [1, 'a', 'Feste Wendung: in hohem „Tempo“.', 'بوتيرة عالية (Tempo).'],
        [2, 'b', 'Neue „Fähigkeiten“ erwerben.', 'اكتساب مهارات جديدة (Fähigkeiten).'],
        [3, 'c', 'Bezahlte „Fortbildungen“ im Betrieb.', 'دورات تدريبية مدفوعة (Fortbildungen).'],
        [4, 'd', 'Soziale „Kompetenzen“ wie Teamfähigkeit.', 'كفاءات اجتماعية (Kompetenzen).'],
        [5, 'e', 'Seine „Chancen“ auf dem Arbeitsmarkt steigern.', 'رفع الفرص في سوق العمل (Chancen).'],
        [6, 'f', 'Persönlich an „Sicherheit“ gewinnen.', 'اكتساب الثقة والأمان (Sicherheit).'],
      ]
    ),
    buildWbSet(
      'Goethe B1/B2 Wortschatz: Gesunder Schlaf',
      'Erholung für Körper und Geist',
      'Ausreichender Schlaf ist eine zentrale [1] für Konzentration und Gesundheit. Studien zeigen, dass ständige Erreichbarkeit am Abend die innere [2] stört. Mediziner empfehlen deshalb feste [3] und mindestens eine Stunde ohne Bildschirm vor dem Einschlafen. Auch ein kühles, dunkles Schlafzimmer verbessert die [4] deutlich. Wer dauerhaft zu wenig schläft, riskiert nicht nur Müdigkeit, sondern auch langfristige [5] für das Herz-Kreislauf-System. Schon kleine Routinen bringen oft eine spürbare [6].',
      [
        { key: 'a', word: 'Voraussetzung' },
        { key: 'b', word: 'Ruhe' },
        { key: 'c', word: 'Schlafzeiten' },
        { key: 'd', word: 'Erholung' },
        { key: 'e', word: 'Folgen' },
        { key: 'f', word: 'Verbesserung' },
        { key: 'g', word: 'Einladung' },
        { key: 'h', word: 'Umleitung' },
        { key: 'i', word: 'Bezahlung' },
      ],
      [
        [1, 'a', 'Eine zentrale „Voraussetzung“ für Gesundheit.', 'شرط أساسي للصحة (Voraussetzung).'],
        [2, 'b', 'Die innere „Ruhe“ stören.', 'تزعج الهدوء الداخلي (Ruhe).'],
        [3, 'c', 'Feste „Schlafzeiten“ einhalten.', 'أوقات نوم ثابتة (Schlafzeiten).'],
        [4, 'd', 'Verbessert die „Erholung“.', 'يحسّن الراحة والاستشفاء (Erholung).'],
        [5, 'e', 'Langfristige „Folgen“ riskieren.', 'عواقب طويلة الأمد (Folgen).'],
        [6, 'f', 'Eine spürbare „Verbesserung“ bringen.', 'تحسن ملموس (Verbesserung).'],
      ]
    ),
    buildWbSet(
      'Goethe B1/B2 Wortschatz: Ehrenamt im Sportverein',
      'Gemeinschaft durch Sport',
      'Sportvereine leisten in Deutschland einen wichtigen [1] zum gesellschaftlichen Zusammenhalt. Millionen Menschen engagieren sich dort ohne Bezahlung als Trainer oder [2]. Gerade für Kinder bietet das regelmäßige Training nicht nur Bewegung, sondern auch klare [3] und Fairness. Viele Vereine klagen jedoch über sinkende [4] bei freiwilligen Helfern. Kommunen suchen daher nach Wegen, das Ehrenamt stärker zu [5] und bürokratische [6] abzubauen.',
      [
        { key: 'a', word: 'Beitrag' },
        { key: 'b', word: 'Organisatoren' },
        { key: 'c', word: 'Regeln' },
        { key: 'd', word: 'Zahlen' },
        { key: 'e', word: 'würdigen' },
        { key: 'f', word: 'Hürden' },
        { key: 'g', word: 'Ferien' },
        { key: 'h', word: 'Preise' },
        { key: 'i', word: 'Züge' },
      ],
      [
        [1, 'a', 'Funktionsverbgefüge: einen „Beitrag“ leisten.', 'تقديم مساهمة مهمة (Beitrag).'],
        [2, 'b', 'Trainer oder „Organisatoren“.', 'مدربون أو منظمون (Organisatoren).'],
        [3, 'c', 'Klare „Regeln“ und Fairness.', 'قواعد واضحة (Regeln).'],
        [4, 'd', 'Sinkende „Zahlen“ bei Helfern.', 'تراجع الأعداد (Zahlen).'],
        [5, 'e', 'Das Ehrenamt stärker „würdigen“.', 'تقدير العمل التطوعي (würdigen).'],
        [6, 'f', 'Bürokratische „Hürden“ abbauen.', 'إزالة العقبات البيروقراطية (Hürden).'],
      ]
    ),
  ],
};

export const GOETHE_MID_HOEREN: Record<LiveHoerenPart, readonly TelcHoerenSet[]> = {
  teil1: [
    {
      theme: 'Radio-Kurzmeldungen: Kultur, Verkehr & Gesundheit',
      audioContextDe: 'Goethe B1/B2 Hören Teil 1 · Kurze Radiobeiträge (MC a/b/c).',
      transcript: [
        { speaker: 'Moderatorin', text: 'Das Stadttheater eröffnet am Samstag eine neue Reihe für junge Familien: Alle Vormittagsvorstellungen kosten künftig einheitlich fünf Euro, und im Foyer gibt es eine kostenlose Kinderbetreuung für Geschwister unter drei Jahren.' },
        { speaker: 'Reporter', text: 'Achtung Pendler: Wegen Gleisarbeiten zwischen Hauptbahnhof und Messe fahren am gesamten Wochenende Ersatzbusse im Zehn-Minuten-Takt. Bitte planen Sie rund 15 Minuten mehr Fahrzeit ein.' },
      ],
      questions: [
        mc(1, 'Was bietet das Stadttheater neu für Familien an?', 'Günstige Vormittagsvorstellungen mit Betreuung für Kleinkinder.', 'Kostenlosen Eintritt für alle Abendstücke.', 'Einen kostenlosen Shuttleservice ab dem Bahnhof.', 'a', 'Fünf Euro vormittags plus kostenlose Betreuung unter drei Jahren.', 'عروض صباحية بـ 5 يورو مع رعاية مجانية للصغار.'),
        mc(2, 'Wie kommen Fahrgäste am Wochenende zur Messe?', 'Mit Ersatzbussen alle zehn Minuten.', 'Mit der gewohnten S-Bahn ohne Änderung.', 'Nur mit dem eigenen Auto.', 'a', 'Ersatzbusse im Zehn-Minuten-Takt.', 'حافلات بديلة كل عشر دقائق.'),
        mc(3, 'Wie viel zusätzliche Zeit sollten Reisende einplanen?', 'Etwa 15 Minuten.', 'Eine ganze Stunde.', 'Keine zusätzliche Zeit.', 'a', 'Rund 15 Minuten mehr Fahrzeit.', 'حوالي 15 دقيقة إضافية.'),
      ],
    },
    {
      theme: 'Radio-Beitrag: Stadtradeln & Klimaschutz',
      audioContextDe: 'Goethe B1/B2 Hören Teil 1 · Lokale Aktion im Radio.',
      transcript: [
        { speaker: 'Sprecher', text: 'Ab Montag startet wieder die dreiwöchige Aktion „Stadtradeln“. Schulen, Firmen und Privatpersonen können Teams bilden und ihre geradelten Kilometer per App eintragen. Ziel ist es, möglichst viele Alltagswege vom Auto aufs Fahrrad zu verlagern. Die Gewinnerteams erhalten Gutscheine für lokale Fahrradwerkstätten.' },
      ],
      questions: [
        mc(1, 'Wie lange dauert die Aktion „Stadtradeln“?', 'Drei Wochen.', 'Einen ganzen Sommer.', 'Ein Wochenende.', 'a', 'Dreiwöchige Aktion ab Montag.', 'تستمر الحملة ثلاثة أسابيع.'),
        mc(2, 'Wer darf an der Aktion teilnehmen?', 'Schulen, Unternehmen und Privatpersonen in Teams.', 'Nur professionelle Radsportler.', 'Nur Schülerinnen und Schüler.', 'a', 'Offen für Schulen, Firmen und Privatpersonen.', 'متاحة للمدارس والشركات والأفراد.'),
        mc(3, 'Was gewinnen die besten Teams?', 'Gutscheine für Fahrradwerkstätten.', 'Neue Elektroautos.', 'Kostenlose Flugtickets.', 'a', 'Gutscheine für lokale Fahrradwerkstätten.', 'قسائم لورش تصليح الدراجات المحلية.'),
      ],
    },
    {
      theme: 'Radio-Tipp: Berufsmesse für Ausbildung',
      audioContextDe: 'Goethe B1/B2 Hören Teil 1 · Veranstaltungshinweis.',
      transcript: [
        { speaker: 'Moderator', text: 'Am Freitag und Samstag präsentieren sich über 90 Ausbildungsbetriebe aus Handwerk, Pflege und IT in der Messehalle Süd. Besucher können direkt Bewerbungsmappen prüfen lassen und kostenlose Bewerbungsfotos machen. Eine Voranmeldung ist nicht nötig.' },
      ],
      questions: [
        mc(1, 'Wie viele Betriebe nehmen an der Messe teil?', 'Über 90 Ausbildungsbetriebe.', 'Genau 19 Betriebe.', 'Weniger als 30 Betriebe.', 'a', 'Über 90 Betriebe aus Handwerk, Pflege und IT.', 'أكثر من 90 شركة تدريب مهني.'),
        mc(2, 'Welcher Service wird vor Ort kostenlos angeboten?', 'Check der Bewerbungsunterlagen und Bewerbungsfotos.', 'Kostenlose Sprachprüfungen.', 'Fahrstunden für Auszubildende.', 'a', 'Bewerbungsmappen-Check und Fotos sind kostenlos.', 'مراجعة ملفات التقديم والتقاط صور السيرة مجاناً.'),
        mc(3, 'Muss man sich vorher online anmelden?', 'Nein, eine Voranmeldung ist nicht erforderlich.', 'Ja, spätestens eine Woche vorher.', 'Nur für Unternehmen.', 'a', 'Eine Voranmeldung ist nicht nötig.', 'لا حاجة للتسجيل المسبق.'),
      ],
    },
    {
      theme: 'Radio-Interview: Urban Gardening auf dem Dach',
      audioContextDe: 'Goethe B1/B2 Hören Teil 1 · Kurzer Bericht.',
      transcript: [
        { speaker: 'Projektleiterin', text: 'Auf dem Dach unseres Parkhauses bauen heute 60 Nachbarn Tomaten, Kräuter und Erdbeeren an. Jeder zahlt nur 25 Euro im Jahr für Wasser und Erde. Besonders schön: Familien ohne eigenen Balkon haben hier ein Stück Natur mitten in der Stadt.' },
      ],
      questions: [
        mc(1, 'Wo befindet sich der Gemeinschaftsgarten?', 'Auf dem Dach eines Parkhauses.', 'Vor dem Hauptbahnhof.', 'Im Keller eines Wohnblocks.', 'a', 'Auf dem Dach des Parkhauses.', 'على سطح مرآب للسيارات.'),
        mc(2, 'Wofür wird der Jahresbeitrag von 25 Euro genutzt?', 'Für Wasser und Erde.', 'Für teure Gartengeräte.', 'Für die Miete des Parkhauses.', 'a', '25 Euro im Jahr für Wasser und Erde.', 'للماء والتربة الزراعية.'),
        mc(3, 'Wer profitiert laut Projektleiterin besonders?', 'Familien ohne eigenen Balkon.', 'Supermärkte in der Umgebung.', 'Nur Gartenbau-Studenten.', 'a', 'Familien ohne eigenen Balkon erhalten Natur in der Stadt.', 'العائلات التي لا تملك شرفة خاصة.'),
      ],
    },
  ],
  teil2: [
    {
      theme: 'Interview: Karriere durch duale Ausbildung',
      audioContextDe: 'Goethe B1/B2 Hören Teil 2 · Radiointerview mit einem Ausbildungsberater.',
      transcript: [
        { speaker: 'Interviewerin', text: 'Herr Baumann, viele junge Menschen denken zuerst an ein Studium. Warum lohnt sich eine duale Ausbildung heute besonders?' },
        { speaker: 'Herr Baumann', text: 'Zum einen verdienen Auszubildende vom ersten Monat an eigenes Geld und sammeln echte Praxiserfahrung. Zum anderen suchen Betriebe händeringend Fachkräfte — die Übernahmechancen sind hervorragend, und mit dem Meistertitel oder Fachwirt stehen später sogar Führungspositionen offen.' },
        { speaker: 'Interviewerin', text: 'Welche Rolle spielen Sprachkenntnisse für internationale Bewerber?' },
        { speaker: 'Herr Baumann', text: 'Mindestens ein solides B1- oder besser B2-Niveau erleichtert vor allem die Berufsschule enorm. Viele Betriebe bieten aber zusätzlich berufsbezogene Deutschkurse an.' },
      ],
      questions: [
        mc(1, 'Welchen Vorteil der dualen Ausbildung nennt Herr Baumann zuerst?', 'Eigenes Einkommen und Praxis ab dem ersten Monat.', 'Längere Semesterferien als an der Universität.', 'Man braucht keine Prüfungen abzulegen.', 'a', 'Verdienst ab Monat 1 und echte Praxiserfahrung.', 'دخل شهري وخبرة عملية منذ الشهر الأول.'),
        mc(2, 'Welche Perspektiven bestehen nach der Ausbildung?', 'Gute Übernahmechancen und Aufstieg z. B. zum Meister.', 'Man muss danach zwingend ins Ausland gehen.', 'Es gibt keine Weiterbildungsmöglichkeiten.', 'a', 'Meistertitel oder Fachwirt öffnen Führungspositionen.', 'فرص توظيف عالية وترقية مهنية كـ Meister.'),
        mc(3, 'Warum empfiehlt Herr Baumann B1/B2-Deutschkenntnisse?', 'Weil man damit dem Unterricht in der Berufsschule gut folgen kann.', 'Weil Englisch sonst verboten ist.', 'Nur für das Vorstellungsgespräch.', 'a', 'Solides B1/B2 erleichtert die Berufsschule enorm.', 'يسهّل متابعة الدروس النظرية في المدرسة المهنية.'),
      ],
    },
    {
      theme: 'Führung: Historisches Technikmuseum',
      audioContextDe: 'Goethe B1/B2 Hören Teil 2 · Museumsführung (MC a/b/c).',
      transcript: [
        { speaker: 'Museumsführerin', text: 'Willkommen in unserer neuen Abteilung „Energie im Wandel“. Im ersten Saal sehen Sie eine originale Dampfmaschine aus dem Jahr 1898, die damals eine ganze Textilfabrik antrieb. Im zweiten Stock laden interaktive Stationen dazu ein, selbst Wind- und Solarenergie zu testen. Bitte beachten Sie: Im historischen Saal darf nicht mit Blitz fotografiert werden, im zweiten Stock ist alles erlaubt.' },
      ],
      questions: [
        mc(1, 'Wozu diente die Dampfmaschine von 1898 früher?', 'Sie versorgte eine Textilfabrik mit Antrieb.', 'Sie erzeugte Strom für Straßenbahnen.', 'Sie war Teil eines Schiffes.', 'a', 'Sie trieb eine ganze Textilfabrik an.', 'كانت تشغّل مصنعاً للنسيج.'),
        mc(2, 'Was erwartet die Besucher im zweiten Stock?', 'Interaktive Stationen zu erneuerbaren Energien.', 'Ein geschlossenes Archiv.', 'Das Museumsrestaurant.', 'a', 'Stationen zum Testen von Wind- und Solarenergie.', 'محطات تفاعلية لتجربة طاقة الرياح والطاقة الشمسية.'),
        mc(3, 'Welche Fotoregel gilt im ersten Saal?', 'Fotos sind nur ohne Blitz erlaubt.', 'Fotografieren ist komplett verboten.', 'Nur Gruppenfotos sind gestattet.', 'a', 'Im historischen Saal kein Blitzlicht.', 'التصوير مسموح بدون فلاش فقط في القاعة التاريخية.'),
      ],
    },
    {
      theme: 'Interview: Ehrenamtliche Sprachpaten',
      audioContextDe: 'Goethe B1/B2 Hören Teil 2 · Gespräch mit einer Projektkoordinatorin.',
      transcript: [
        { speaker: 'Moderator', text: 'Wie funktioniert Ihr Sprachpaten-Projekt genau?' },
        { speaker: 'Koordinatorin', text: 'Wir bringen Neuankömmlinge mit Einheimischen zusammen, die sich einmal pro Woche privat treffen — beim Spazierengehen, Kochen oder Museumsbesuch. Es geht ausdrücklich nicht um Grammatikunterricht, sondern ums freie Sprechen im Alltag. Viele Tandems bleiben über Jahre befreundet.' },
      ],
      questions: [
        mc(1, 'Was ist das Hauptziel der wöchentlichen Treffen?', 'Freies Sprechen in echten Alltagssituationen.', 'Strenges Grammatiktraining mit Tests.', 'Vorbereitung auf Führerscheinprüfungen.', 'a', 'Es geht nicht um Grammatikunterricht, sondern ums freie Sprechen.', 'الهدف هو التحدث الحر في المواقف اليومية.'),
        mc(2, 'Wo treffen sich die Sprachpaten typischerweise?', 'Bei Freizeitaktivitäten wie Spaziergängen oder Kochen.', 'Ausschließlich in Klassenzimmern.', 'Nur per Telefon.', 'a', 'Beim Spazierengehen, Kochen oder Museumsbesuch.', 'خلال أنشطة يومية كالمشي أو الطبخ.'),
        mc(3, 'Was passiert häufig nach Ende der offiziellen Projektzeit?', 'Aus vielen Tandems entstehen dauerhafte Freundschaften.', 'Der Kontakt wird automatisch beendet.', 'Die Teilnehmer müssen Gebühren zahlen.', 'a', 'Viele Tandems bleiben über Jahre befreundet.', 'تتحول كثير من الثنائيات إلى صداقات طويلة الأمد.'),
      ],
    },
    {
      theme: 'Interview: Nachhaltiger Tourismus in den Alpen',
      audioContextDe: 'Goethe B1/B2 Hören Teil 2 · Radiointerview.',
      transcript: [
        { speaker: 'Journalist', text: 'Wie reagieren Bergdörfer auf weniger Schnee im Winter?' },
        { speaker: 'Tourismus-Expertin', text: 'Immer mehr Regionen investieren nicht länger in neue Skilifte, sondern setzen auf Ganzjahrestourismus: gut ausgebaute Wanderwege, Mountainbike-Routen, lokale Kulinarik und autofreie Anreise mit der Bahn. Gäste, die mit dem Zug anreisen, erhalten in vielen Orten sogar eine kostenlose Gästekarte für alle Bergbusse.' },
      ],
      questions: [
        mc(1, 'Worauf setzen viele Alpenregionen künftig verstärkt?', 'Auf vielfältigen Tourismus zu allen Jahreszeiten.', 'Auf noch größere Skilifte.', 'Auf den Bau neuer Autobahnen.', 'a', 'Sie setzen auf Ganzjahrestourismus statt neuer Skilifte.', 'تتجه المناطق للسياحة طوال العام بدل المصاعد الجديدة.'),
        mc(2, 'Welchen Vorteil bekommen Bahnreisende in vielen Orten?', 'Eine kostenlose Gästekarte für regionale Busse.', 'Gratis Übernachtungen im Hotel.', 'Kostenlose Skiausrüstung.', 'a', 'Kostenlose Gästekarte für alle Bergbusse.', 'بطاقة ضيف مجانية لاستخدام الحافلات الجبلية.'),
        mc(3, 'Welcher Grund löste dieses Umdenken aus?', 'Weniger Schnee in den Wintermonaten.', 'Zu wenige Hotels in den Dörfern.', 'Sinkendes Interesse am Wandern.', 'a', 'Die Reaktion auf weniger Schnee im Winter.', 'تراجع كمية الثلوج في الشتاء.'),
      ],
    },
  ],
  teil3: [
    {
      theme: 'Diskussion: Bargeldlos bezahlen — Pro & Contra',
      audioContextDe: 'Goethe B1/B2 Hören Teil 3 · Gespräch unter Freunden (Richtig / Falsch).',
      transcript: [
        { speaker: 'Nora', text: 'Ich finde es super, dass man inzwischen sogar beim Bäcker mit dem Handy zahlen kann. Das geht blitzschnell und man schleppt kein Kleingeld mit sich herum.' },
        { speaker: 'David', text: 'Stimmt schon, praktisch ist es. Mich stört aber, dass Banken genau sehen können, wo ich einkaufe. Außerdem gebe ich mit Karte unbewusst mehr Geld aus als mit Bargeld.' },
        { speaker: 'Nora', text: 'Da hast du recht — für mein Wochenbudget hebe ich mir manchmal auch noch 50 Euro bar ab. Eine Mischung aus beidem ist wahrscheinlich am besten.' },
      ],
      questions: [
        rf(1, 'Nora bezahlt kleine Beträge beim Bäcker gern digital.', 'richtig', 'Sie findet Handyzahlung beim Bäcker super.', 'تفضّل نورا الدفع بالهاتف حتى في المخبز.'),
        rf(2, 'David hat Bedenken wegen Datenschutz und Ausgabenkontrolle.', 'richtig', 'Banken sehen seine Einkäufe und er gibt mit Karte mehr aus.', 'يقلق ديفيد بشأن الخصوصية والتحكم بالمصاريف.'),
        rf(3, 'Nora lehnt Bargeld komplett ab.', 'falsch', 'Sie hebt manchmal 50 Euro bar ab und befürwortet eine Mischung.', 'ترى نورا أن الجمع بين النقد والبطاقة هو الأفضل.'),
      ],
    },
    {
      theme: 'Gespräch: Wohngemeinschaft oder eigene Wohnung?',
      audioContextDe: 'Goethe B1/B2 Hören Teil 3 · Gespräch zwischen zwei Studierenden.',
      transcript: [
        { speaker: 'Leila', text: 'Ich ziehe nächsten Monat in eine Dreier-WG. Allein könnte ich mir die Miete in München niemals leisten, und ich mag es, abends zusammen zu kochen.' },
        { speaker: 'Tobias', text: 'Ich habe drei Jahre in einer WG gewohnt — das war lustig, aber vor Prüfungen hat mich der Lärm manchmal gestresst. In meiner kleinen Einzimmerwohnung kann ich endlich in Ruhe lernen.' },
      ],
      questions: [
        rf(1, 'Leila zieht vor allem aus finanziellen und sozialen Gründen in eine WG.', 'richtig', 'Günstigere Miete und gemeinsames Kochen.', 'تختار ليلى السكن المشترك بسبب الإيجار والرفقة.'),
        rf(2, 'Tobias hat noch nie in einer WG gelebt.', 'falsch', 'Er hat drei Jahre lang in einer WG gewohnt.', 'عاش توبياس ثلاث سنوات في سكن مشترك.'),
        rf(3, 'Tobias genießt in seiner eigenen Wohnung vor allem die Ruhe beim Lernen.', 'richtig', 'Er kann dort endlich ungestört für Prüfungen lernen.', 'يقدّر توبياس الهدوء أثناء الدراسة في شقته.'),
      ],
    },
    {
      theme: 'Gespräch: Sprachen lernen mit Apps oder im Kurs?',
      audioContextDe: 'Goethe B1/B2 Hören Teil 3 · Erfahrungsaustausch.',
      transcript: [
        { speaker: 'Samir', text: 'Für Vokabeln in der Bahn sind Sprach-Apps genial — zehn Minuten täglich bringen echt viel.' },
        { speaker: 'Clara', text: 'Ja, als Ergänzung nutze ich sie auch. Aber richtig frei sprechen habe ich erst im Präsenzkurs gelernt, weil mir die Lehrerin direkt Feedback gibt.' },
        { speaker: 'Samir', text: 'Genau! Erst die Kombination aus App und echtem Gespräch funktioniert bei mir wirklich gut.' },
      ],
      questions: [
        rf(1, 'Samir nutzt Sprach-Apps gern unterwegs für Vokabeln.', 'richtig', 'Zehn Minuten täglich in der Bahn.', 'يستخدم سمير التطبيقات لحفظ المفردات في القطار.'),
        rf(2, 'Clara findet, dass eine App einen Sprachkurs vollständig ersetzt.', 'falsch', 'Sie nutzt Apps nur als Ergänzung zum Kurs.', 'تستخدم كلارا التطبيقات كمكمل للدورة فقط.'),
        rf(3, 'Beide sind sich einig, dass die Kombination am besten hilft.', 'richtig', 'Samir stimmt Clara zu: Kombination aus App und Gespräch.', 'يتفق الاثنان على أن الجمع بينهما هو الأفضل.'),
      ],
    },
    {
      theme: 'Gespräch: Ehrenamtliche Nachhilfe für Kinder',
      audioContextDe: 'Goethe B1/B2 Hören Teil 3 · Unterhaltung nach der Uni.',
      transcript: [
        { speaker: 'Hanna', text: 'Ich gebe seit diesem Semester zweimal pro Woche ehrenamtlich Mathe-Nachhilfe in einem Jugendzentrum.' },
        { speaker: 'Kenan', text: 'Kostet dich das nicht zu viel Zeit neben den Klausuren?' },
        { speaker: 'Hanna', text: 'Es sind nur drei Stunden pro Woche, und wenn ein Kind endlich eine Aufgabe versteht, motiviert mich das selbst enorm.' },
      ],
      questions: [
        rf(1, 'Hanna bekommt für die Nachhilfe ein hohes Honorar.', 'falsch', 'Sie macht es ehrenamtlich.', 'تقدم هانا الدروس بشكل تطوعي.'),
        rf(2, 'Kenan fragt sich, ob Hanna dafür genug Zeit neben dem Studium hat.', 'richtig', 'Er fragt wegen der Zeit neben den Klausuren.', 'يتساءل كينان عن الوقت المتاح مع الامتحانات.'),
        rf(3, 'Hanna empfindet die Tätigkeit als belastend und möchte aufhören.', 'falsch', 'Sie sagt, die Fortschritte der Kinder motivieren sie enorm.', 'تشعر هانا بتحفيز كبير من تقدم الأطفال.'),
      ],
    },
  ],
};

export const GOETHE_MID_SCHREIBEN: Record<'B1' | 'B2', readonly TelcSchreibenSet[]> = {
  B1: [
    {
      theme: 'Goethe B1 Schreiben: Forumsbeitrag + Formelle E-Mail',
      taskType: 'Goethe-Zertifikat B1 · Teil 2 (Meinungsäußerung) + Teil 3 (Formelle E-Mail)',
      title: 'Online-Einkaufen (Forum) & Terminabsage beim Berater',
      situationDe: 'Teil 1 (Forumsbeitrag, ca. 80 Wörter): Im Online-Forum wird über das Thema „Einkaufen im Internet oder im Geschäft?“ diskutiert. Schreiben Sie Ihre Meinung. Teil 2 (Formelle E-Mail, ca. 45 Wörter): Sie können Ihren Beratungstermin bei Frau Seidel im Berufsinformationszentrum am Donnerstag nicht wahrnehmen.',
      situationAr: 'الجزء 1: رأيك في منتدى حول التسوق عبر الإنترنت مقابل المتاجر. الجزء 2: بريد رسمي للاعتذار عن موعد استشارة.',
      instructionsDe: 'Schreiben Sie zuerst Ihren Forumsbeitrag mit Begründung und Beispiel, danach die höfliche formelle E-Mail.',
      register: 'formell',
      minWords: 120,
      contentPoints: [
        'Forum: Ihre persönliche Erfahrung mit Online-Shopping',
        'Forum: Vorteile und Nachteile abwägen + eigene Meinung klar formulieren',
        'E-Mail: Höflich entschuldigen & Grund nennen',
        'E-Mail: Um einen neuen Termin in der nächsten Woche bitten',
      ],
      redemittel: [
        { category: 'Forumsbeitrag', phrases: ['Ich finde dieses Thema sehr aktuell.', 'Einerseits ..., andererseits ...', 'Meiner Meinung nach ...'] },
        { category: 'Formelle E-Mail', phrases: ['Leider muss ich unseren Termin am Donnerstag absagen.', 'Wäre ein neuer Termin nächste Woche möglich?'] },
      ],
      modelSolution: `Teil 1 (Forumsbeitrag):\nDas Thema Online-Einkaufen beschäftigt mich sehr, weil ich selbst regelmäßig Bücher und Technik im Internet bestelle. Einerseits spart man dadurch viel Zeit und kann Preise bequem vergleichen. Andererseits fehlen die persönliche Beratung im Laden und viele Pakete verursachen zusätzlichen Verpackungsmüll. Meiner Meinung nach ist eine gute Mischung sinnvoll: Kleidung und Lebensmittel kaufe ich lieber direkt in den Geschäften meiner Stadt, damit die Innenstadt lebendig bleibt.\n\nTeil 2 (Formelle E-Mail):\nSehr geehrte Frau Seidel,\n\nleider muss ich unseren Beratungstermin am Donnerstag um 10 Uhr kurzfristig absagen, weil ich an diesem Vormittag eine wichtige Prüfung habe. Ich bitte vielmals um Entschuldigung. Könnten wir den Termin auf nächste Woche Dienstag oder Mittwoch verschieben?\n\nMit freundlichen Grüßen\nNadia Benali`,
      modelSolutionNotesDe: 'Goethe-B1-Kriterien: Klar strukturierter Forumsbeitrag (Pro/Contra + eigene Erfahrung) und adressatengerechte, höfliche E-Mail.',
    },
    {
      theme: 'Goethe B1 Schreiben: Sport in der Schule + Beschwerde',
      taskType: 'Goethe-Zertifikat B1 · Forumsbeitrag + formelle E-Mail',
      title: 'Mehr Sport im Alltag & Anfrage an die Hausverwaltung',
      situationDe: 'Schreiben Sie einen Forumsbeitrag zur Frage „Brauchen Kinder mehr Sport in der Schule?“ und eine kurze formelle E-Mail an Ihre Hausverwaltung wegen einer kaputten Lampe im Treppenhaus.',
      situationAr: 'مشاركة منتدى حول الرياضة في المدرسة + بريد رسمي لإدارة البناية حول مصباح معطل.',
      instructionsDe: 'Decken Sie beide Teile klar getrennt mit insgesamt mindestens 120 Wörtern ab.',
      register: 'formell',
      minWords: 120,
      contentPoints: [
        'Forum: Warum ist Bewegung für Kinder wichtig?',
        'Forum: Eigene Erfahrung und konkrete Meinung',
        'E-Mail: Problem im Treppenhaus sachlich beschreiben',
        'E-Mail: Um baldige Reparatur bitten',
      ],
      redemittel: [
        { category: 'Meinung', phrases: ['Ich bin fest davon überzeugt, dass ...', 'Aus eigener Erfahrung weiß ich, ...'] },
        { category: 'Hausverwaltung', phrases: ['Hiermit möchte ich Ihnen melden, dass ...', 'Bitte lassen Sie den Schaden bald beheben.'] },
      ],
      modelSolution: `Teil 1 (Forumsbeitrag):\nIch bin fest davon überzeugt, dass Kinder heute mehr Sport in der Schule brauchen. Viele Jugendliche sitzen nach dem Unterricht stundenlang vor Bildschirmen und bewegen sich zu wenig. Durch regelmäßigen Sport bleiben sie nicht nur gesund, sondern lernen auch Teamgeist und Fairness. In meiner Schulzeit habe ich den Sportunterricht immer als wichtigen Ausgleich empfunden. Deshalb sollte mindestens dreimal pro Woche Sport auf dem Stundenplan stehen.\n\nTeil 2 (E-Mail):\nSehr geehrte Damen und Herren,\n\nhiermit möchte ich Ihnen melden, dass seit gestern Abend das Licht im Treppenhaus im zweiten Stock nicht mehr funktioniert. Da es abends auf der Treppe sehr dunkel ist, besteht Unfallgefahr. Ich bitte Sie, den Schaden möglichst bald reparieren zu lassen.\n\nMit freundlichen Grüßen\nOmar Haddad`,
      modelSolutionNotesDe: 'Goethe-B1-Kriterien: Logische Begründungen, gute Konnektoren („nicht nur ... sondern auch“, „da“), passendes Register.',
    },
    {
      theme: 'Goethe B1 Schreiben: Fremdsprachen im Kindergarten + Einladung',
      taskType: 'Goethe-Zertifikat B1 · Forumsbeitrag + formelle E-Mail',
      title: 'Frühes Sprachenlernen & Bitte um Informationen (VHS)',
      situationDe: 'Äußern Sie Ihre Meinung im Forum zum Thema „Sollten Kinder schon im Kindergarten eine Fremdsprache lernen?“ und schreiben Sie an die Volkshochschule wegen eines B2-Kurses.',
      situationAr: 'رأيك في تعلم اللغات في الروضة + بريد للاستفسار عن دورة B2.',
      instructionsDe: 'Verfassen Sie beide Texte kohärent (mind. 120 Wörter).',
      register: 'formell',
      minWords: 120,
      contentPoints: [
        'Forum: Vorteile frühen Sprachenlernens & mögliche Bedenken',
        'Forum: Ihr persönliches Fazit',
        'E-Mail: Interesse am B2-Abendkurs äußern',
        'E-Mail: Nach Terminen, Kosten und Einstufungstest fragen',
      ],
      redemittel: [
        { category: 'Abwägen', phrases: ['Auf der einen Seite ..., auf der anderen Seite ...', 'Solange es spielerisch bleibt, ...'] },
        { category: 'Anfrage', phrases: ['Ich interessiere mich für ...', 'Könnten Sie mir bitte mitteilen, ob ...?'] },
      ],
      modelSolution: `Teil 1 (Forumsbeitrag):\nDas Thema frühes Sprachenlernen finde ich sehr spannend. Auf der einen Seite lernen junge Kinder neue Klänge und Wörter fast mühelos und ohne Angst vor Fehlern. Auf der anderen Seite dürfen sie nicht unter Leistungsdruck stehen. Solange die zweite Sprache im Kindergarten spielerisch mit Liedern und Spielen vermittelt wird, halte ich das für eine große Chance für ihre Zukunft.\n\nTeil 2 (E-Mail):\nSehr geehrte Damen und Herren,\n\nich habe vor kurzem die B1-Prüfung bestanden und interessiere mich für Ihren nächsten B2-Abendkurs. Könnten Sie mir bitte mitteilen, wann der Kurs beginnt, wie hoch die Gebühren sind und ob vorher ein Einstufungstest nötig ist?\n\nMit freundlichen Grüßen\nSalma Idrissi`,
      modelSolutionNotesDe: 'Goethe-B1-Kriterien: Differenzierte Stellungnahme + präzise indirekte Fragen in der formellen E-Mail.',
    },
    {
      theme: 'Goethe B1 Schreiben: Haustiere in der Stadt + Terminverschiebung',
      taskType: 'Goethe-Zertifikat B1 · Forumsbeitrag + formelle E-Mail',
      title: 'Haustiere in Mietwohnungen & E-Mail an den Kursleiter',
      situationDe: 'Diskutieren Sie im Forum über Haustiere in der Großstadt und informieren Sie Ihren Kursleiter Herrn Walter über Ihre Verspätung am nächsten Montag.',
      situationAr: 'مناقشة تربية الحيوانات الأليفة في المدينة + إعلام المعلم بالتأخر يوم الاثنين.',
      instructionsDe: 'Schreiben Sie mind. 120 Wörter mit sauberer Gliederung.',
      register: 'formell',
      minWords: 120,
      contentPoints: [
        'Forum: Bedeutung von Haustieren & Verantwortung in der Stadt',
        'Forum: Klare eigene Position',
        'E-Mail: Grund für die Verspätung am Montag nennen',
        'E-Mail: Ankündigen, wann Sie eintreffen & um Verständnis bitten',
      ],
      redemittel: [
        { category: 'Stellungnahme', phrases: ['Zwar bringen Haustiere viel Freude, jedoch ...', 'Entscheidend ist, dass ...'] },
        { category: 'Entschuldigung', phrases: ['Ich bitte um Ihr Verständnis.', 'Ich werde etwa ab 10 Uhr im Unterricht sein.'] },
      ],
      modelSolution: `Teil 1 (Forumsbeitrag):\nZwar bringen Haustiere wie Hunde oder Katzen viel Freude und helfen besonders älteren Menschen gegen Einsamkeit, jedoch bedeutet ein Tier in der Großstadt auch große Verantwortung. Wer den ganzen Tag im Büro arbeitet und kaum Zeit für Spaziergänge hat, sollte sich meiner Ansicht nach keinen Hund anschaffen. Entscheidend ist, dass das Wohl des Tieres immer an erster Stelle steht.\n\nTeil 2 (E-Mail):\nSehr geehrter Herr Walter,\n\nam kommenden Montag habe ich um 8:30 Uhr einen wichtigen Termin bei der Ausländerbehörde, der sich leider nicht verschieben lässt. Deshalb komme ich etwas später und werde voraussichtlich ab 10:15 Uhr im Unterricht sein. Ich bitte um Ihr Verständnis.\n\nMit freundlichen Grüßen\nYoussef Mansour`,
      modelSolutionNotesDe: 'Goethe-B1-Kriterien: „zwar ... jedoch“, klare Argumentationslinie, angemessene formelle E-Mail.',
    },
  ],
  B2: [
    {
      theme: 'Goethe B2 Schreiben: Forumsbeitrag (Homeoffice) + Formelle E-Mail',
      taskType: 'Goethe-Zertifikat B2 · Teil 1 (Forumsbeitrag) + Teil 2 (Formelle E-Mail)',
      title: 'Mobiles Arbeiten (Stellungnahme) & Beschwerde an Kursanbieter',
      situationDe: 'Teil 1 (Forumsbeitrag, ca. 150 Wörter): Äußern Sie Ihre Meinung zum Thema „Homeoffice als neuer Standard in der Arbeitswelt“. Nennen Sie Gründe für die Verbreitung, wägen Sie Vor- und Nachteile ab und machen Sie einen Vorschlag für eine faire Lösung. Teil 2 (Formelle E-Mail, ca. 100 Wörter): In Ihrem gebuchten B2-Vorbereitungskurs fallen wiederholt Unterrichtsstunden aus. Schreiben Sie höflich, aber bestimmt an die Schulleitung.',
      situationAr: 'الجزء 1: مقال منتدى معمق حول العمل عن بُعد (150 كلمة). الجزء 2: رسالة رسمية لإدارة المعهد بسبب إلغاء حصص متكرر.',
      instructionsDe: 'Achten Sie auf B2-Konnektoren, sachlich-überzeugende Argumentation und klare Absatzstruktur.',
      register: 'formell',
      minWords: 160,
      contentPoints: [
        'Teil 1: Eigene Position klar einleiten & Gründe für Homeoffice nennen',
        'Teil 1: Vor- und Nachteile differenziert abwägen + Alternativmodell (Hybrid) vorschlagen',
        'Teil 2: Problem konkret schildern & Verständnis zeigen',
        'Teil 2: Nachholtermine oder anteilige Erstattung fordern',
      ],
      redemittel: [
        { category: 'B2-Argumentation', phrases: ['Ein wesentlicher Grund dafür liegt darin, dass ...', 'Dem steht jedoch gegenüber, dass ...', 'Als tragfähiger Kompromiss bietet sich ... an.'] },
        { category: 'Formelle Beschwerde', phrases: ['Leider sehe ich mich veranlasst, mich an Sie zu wenden.', 'Ich bitte Sie um eine zeitnahe Lösung bis zum ...'] },
      ],
      modelSolution: `Teil 1 (Forumsbeitrag — Homeoffice als neuer Standard):\nIn der aktuellen Debatte über moderne Arbeitsformen halte ich mobiles Arbeiten für eine sinnvolle Ergänzung, jedoch nicht als vollständigen Ersatz für das Büro. Ein wesentlicher Grund für die starke Verbreitung liegt darin, dass digitale Werkzeuge heute fast überall ortsunabhängiges Arbeiten ermöglichen und viele Beschäftigte lange Pendelzeiten einsparen möchten.\n\nEin klarer Vorteil besteht in der besseren Vereinbarkeit von Beruf und Familie sowie in der ruhigeren Arbeitsatmosphäre. Dem steht jedoch gegenüber, dass der informelle Austausch im Team leidet und sich Berufliches und Privates oft kaum noch trennen lassen. Als tragfähiger Kompromiss bietet sich daher ein hybrides Modell mit zwei bis drei Präsenztagen pro Woche an, das Flexibilität und persönlichen Zusammenhalt optimal verbindet.\n\nTeil 2 (Formelle E-Mail):\nSehr geehrte Frau Schulleiterin,\n\nseit drei Wochen besuche ich Ihren B2-Intensivkurs und bin mit der fachlichen Qualität grundsätzlich sehr zufrieden. Leider sehe ich mich dennoch veranlasst, mich an Sie zu wenden, da in den letzten beiden Wochen bereits vier Unterrichtseinheiten kurzfristig ausgefallen sind. Da meine Prüfung schon im kommenden Monat stattfindet, bin ich auf eine lückenlose Vorbereitung angewiesen. Ich habe volles Verständnis für krankheitsbedingte Ausfälle, möchte Sie jedoch höflich bitten, zeitnah Ersatztermine anzubieten oder eine Vertretungslehrkraft einzusetzen. Über eine Rückmeldung bis Freitag wäre ich Ihnen sehr dankbar.\n\nMit freundlichen Grüßen\nAmine Tahiri`,
      modelSolutionNotesDe: 'Goethe-B2-Bewertungskriterien: Erfüllung aller Leitpunkte, differenzierte B2-Konnektoren, angemessener Beschwerdeton ohne Schärfe, sehr gute Kohärenz.',
    },
    {
      theme: 'Goethe B2 Schreiben: Plastiktüten/Verpackungsmüll + Praktikumsbitte',
      taskType: 'Goethe-Zertifikat B2 · Teil 1 (Forumsbeitrag) + Teil 2 (Formelle E-Mail)',
      title: 'Verpackungsmüll reduzieren & E-Mail an die Praktikumsbetreuerin',
      situationDe: 'Teil 1: Diskutieren Sie im Forum Maßnahmen gegen übermäßigen Verpackungsmüll im Supermarkt. Teil 2: Sie machen ein Praktikum und möchten einen Tag Sonderurlaub für eine wichtige Sprachprüfung beantragen.',
      situationAr: 'الجزء 1: تقليل نفايات التغليف في المتاجر. الجزء 2: طلب يوم إجازة رسمي لأداء امتحان لغة.',
      instructionsDe: 'Schreiben Sie strukturiert und überzeugend (mind. 160 Wörter).',
      register: 'formell',
      minWords: 160,
      contentPoints: [
        'Teil 1: Position, Ursachen des Müllproblems & konkrete Alternativen (Mehrweg, Pfand)',
        'Teil 1: Abwägung zwischen Komfort und Umweltschutz',
        'Teil 2: Höfliche Bitte um Freistellung mit Datum & Grund',
        'Teil 2: Angebot, die Stunden nachzuarbeiten',
      ],
      redemittel: [
        { category: 'Diskussion', phrases: ['Angesichts wachsender Müllberge ...', 'Zwar bieten Einwegverpackungen Komfort, dennoch ...'] },
        { category: 'Antrag', phrases: ['Hiermit möchte ich Sie höflich um Freistellung bitten.', 'Selbstverständlich bin ich bereit, die versäumte Zeit nachzuarbeiten.'] },
      ],
      modelSolution: `Teil 1 (Forumsbeitrag):\nAngesichts wachsender Müllberge halte ich verbindliche Maßnahmen gegen Einwegverpackungen für längst überfällig. Viele Lebensmittel werden heute aus hygienischen oder logistischen Gründen mehrfach in Kunststoff verpackt. Zwar bieten solche Verpackungen im Alltag Komfort und längere Haltbarkeit, dennoch belasten sie Böden und Meere erheblich. Sinnvolle Alternativen sind Pfandsysteme für Mehrwegbehälter, Unverpackt-Stationen im Supermarkt sowie Anreize für eigene Taschen. Meines Erachtens sollten Politik, Handel und Verbraucher hier gemeinsam Verantwortung übernehmen.\n\nTeil 2 (Formelle E-Mail):\nSehr geehrte Frau Keller,\n\nmein Praktikum in Ihrer Abteilung macht mir großen Spaß und ich lerne jeden Tag viel dazu. Am Donnerstag, dem 18. Juni, findet jedoch meine offizielle Goethe-B2-Prüfung statt, deren Termin nicht verschoben werden kann. Hiermit möchte ich Sie höflich bitten, mich an diesem Tag freizustellen. Selbstverständlich bin ich gern bereit, die ausgefallenen Stunden in derselben Woche nachzuarbeiten. Vielen Dank für Ihr Verständnis!\n\nMit freundlichen Grüßen\nSalma El Idrissi`,
      modelSolutionNotesDe: 'Goethe-B2-Kriterien: Gehobene Präpositionen („angesichts“), ausgewogene Pro-Contra-Struktur, kooperative formelle Bitte.',
    },
    {
      theme: 'Goethe B2 Schreiben: Ehrenamtliches Sozialjahr + Event-Feedback',
      taskType: 'Goethe-Zertifikat B2 · Teil 1 (Forumsbeitrag) + Teil 2 (Formelle E-Mail)',
      title: 'Soziales Jahr nach der Schule & Vorschlag an den Chef',
      situationDe: 'Teil 1: Sollte ein soziales Jahr nach dem Schulabschluss für alle verpflichtend sein? Teil 2: Schreiben Sie Ihrem Abteilungsleiter eine E-Mail mit einem Verbesserungsvorschlag für die Einarbeitung neuer Mitarbeitender.',
      situationAr: 'الجزء 1: السنة الاجتماعية الإلزامية بعد المدرسة. الجزء 2: اقتراح لتحسين إدماج الموظفين الجدد.',
      instructionsDe: 'Beachten Sie B2-Register, klare Gliederung und differenzierte Argumente.',
      register: 'formell',
      minWords: 160,
      contentPoints: [
        'Teil 1: Stellungnahme, Pro- und Contra-Argumente, alternative Fördermodelle',
        'Teil 2: Positiver Einstieg + beobachtete Schwierigkeit neuer Kollegen',
        'Teil 2: Konkreter Vorschlag (Patenmodell/Leitfaden) + Gesprächsangebot',
      ],
      redemittel: [
        { category: 'Argumentation', phrases: ['Befürworter argumentieren häufig, dass ...', 'Kritisch sehe ich hingegen den Zwangscharakter ...'] },
        { category: 'Vorschlag', phrases: ['Ich möchte gern eine Anregung mit Ihnen teilen.', 'Gern stelle ich die Idee kurz vor.'] },
      ],
      modelSolution: `Teil 1 (Forumsbeitrag):\nEin soziales Jahr nach der Schule stärkt nachweislich das gesellschaftliche Miteinander, dennoch stehe ich einer gesetzlichen Pflicht skeptisch gegenüber. Befürworter argumentieren zu Recht, dass junge Menschen im Pflegeheim oder Umweltprojekt wertvolle Lebenserfahrung sammeln. Kritisch sehe ich hingegen den Zwangscharakter, da unmotivierte Freiwillige den Einrichtungen kaum helfen und der Berufseinstieg verzögert wird. Besser wäre es, das freiwillige soziale Jahr durch höhere Vergütung und Vorteile bei der Studienplatzvergabe deutlich attraktiver zu gestalten.\n\nTeil 2 (Formelle E-Mail):\nSehr geehrter Herr Hartmann,\n\nich arbeite sehr gern in unserem Team und schätze die kollegiale Atmosphäre. Bei den letzten Neueinstellungen ist mir jedoch aufgefallen, dass sich neue Kolleginnen anfangs nur schwer in unsere internen Softwareprogramme einfinden. Deshalb möchte ich vorschlagen, einen kurzen digitalen Leitfaden zu erstellen und jeder neuen Kraft für vier Wochen eine feste Ansprechperson zur Seite zu stellen. Gern übernehme ich die Vorbereitung eines ersten Entwurfs und bespreche die Idee bei Gelegenheit mit Ihnen.\n\nMit freundlichen Grüßen\nYoussef Benali`,
      modelSolutionNotesDe: 'Goethe-B2-Kriterien: Klare Gegenüberstellung von Argumenten, konstruktiver Ton im beruflichen Schriftverkehr.',
    },
    {
      theme: 'Goethe B2 Schreiben: Künstliche Intelligenz im Unterricht + Projektanfrage',
      taskType: 'Goethe-Zertifikat B2 · Teil 1 (Forumsbeitrag) + Teil 2 (Formelle E-Mail)',
      title: 'KI-Tools in der Bildung & Bitte um Fristverlängerung',
      situationDe: 'Teil 1: Wie sollten Schulen und Universitäten mit KI-Schreibprogrammen umgehen? Teil 2: Sie arbeiten an einer Projektarbeit und bitten Ihren Dozenten wegen eines technischen Datenverlusts höflich um drei Tage Fristverlängerung.',
      situationAr: 'الجزء 1: التعامل مع أدوات الذكاء الاصطناعي في التعليم. الجزء 2: طلب تمديد موعد تسليم بحث جامعي 3 أيام.',
      instructionsDe: 'Schreiben Sie ca. 170 Wörter in überzeugendem B2-Deutsch.',
      register: 'formell',
      minWords: 160,
      contentPoints: [
        'Teil 1: Chancen und Risiken von KI-Tools beim Lernen',
        'Teil 1: Konkreter Vorschlag für sinnvolle Prüfungsformen',
        'Teil 2: Ursache der Verzögerung ehrlich erklären',
        'Teil 2: Aktuellen Arbeitsstand zeigen & konkretes neues Abgabedatum nennen',
      ],
      redemittel: [
        { category: 'Bildung', phrases: ['Ein pauschales Verbot greift meines Erachtens zu kurz.', 'Entscheidend ist der kritische Umgang mit ...'] },
        { category: 'Fristverlängerung', phrases: ['Ich möchte Sie höflich um eine kurze Fristverlängerung bitten.', 'Den bisherigen Entwurf kann ich Ihnen vorab zusenden.'] },
      ],
      modelSolution: `Teil 1 (Forumsbeitrag):\nKünstliche Intelligenz verändert das Lernen rasant, und ein pauschales Verbot an Schulen greift meines Erachtens zu kurz. Zwar besteht das Risiko, dass Lernende Texte unreflektiert übernehmen und weniger selbstständig formulieren. Gleichzeitig können KI-Tools beim Üben von Fremdsprachen, beim Strukturieren von Ideen und bei individuellen Erklärungen enorm helfen. Statt Verbote auszusprechen, sollten Bildungseinrichtungen Quellenkritik lehren und verstärkt mündliche Präsentationen sowie Projektgespräche bewerten.\n\nTeil 2 (Formelle E-Mail):\nSehr geehrter Herr Dr. Weber,\n\nich arbeite derzeit intensiv an meiner Seminararbeit zum Thema Stadtentwicklung. Leider ist gestern die Festplatte meines Laptops ausgefallen, sodass ich die letzten beiden Kapitel aus meinen Notizen neu rekonstruieren muss. Etwa siebzig Prozent des Textes sind bereits gesichert. Daher möchte ich Sie höflich um eine Fristverlängerung um drei Tage bis Montag, den 22. Mai, bitten. Gern sende ich Ihnen meinen bisherigen Stand schon heute zur Einsicht zu.\n\nMit freundlichen Grüßen\nKarim Benali`,
      modelSolutionNotesDe: 'Goethe-B2-Kriterien: Hohe sprachliche Präzision, transparente und verantwortungsbewusste Kommunikation.',
    },
  ],
};

export const GOETHE_MID_SPRECHEN: readonly TelcSprechenSet[] = [
  {
    theme: 'Vortrag & Diskussion: Gesunde Ernährung am Arbeitsplatz',
    title: 'Goethe B1/B2 Sprechen · Vortrag (Alternativen vergleichen) & Diskussion',
    topicSummaryDe: 'Typisches Goethe-B1/B2-Format: Teil 1 strukturierter Vortrag (ca. 3–4 Min.) mit Vor- und Nachteilen, Teil 2 kontroverse Diskussion & Einigung.',
    parts: [
      {
        partNumber: 1,
        title: 'Teil 1: Strukturierter Vortrag',
        taskDescriptionDe: 'Halten Sie einen kurzen Vortrag zum Thema „Gesunde Ernährung im Arbeitsalltag“. Stellen Sie mehrere Möglichkeiten vor (Kantine, Vorkochen, Lieferdienst), nennen Sie Vor- und Nachteile und schildern Sie eine Option genauer.',
        taskDescriptionAr: 'قدّم عرضاً منظماً حول التغذية الصحية في العمل مع مقارنة البدائل (المقصف، الطبخ المسبق، التوصيل).',
        guidingQuestions: ['Welche Möglichkeiten gibt es für das Mittagessen im Beruf?', 'Welche Vor- und Nachteile hat das Vorkochen zu Hause?', 'Welche Lösung bevorzugen Sie persönlich?'],
        redemittel: [
          { de: 'Mein Vortrag beschäftigt sich heute mit dem Thema ...', ar: 'يتناول عرضي اليوم موضوع ...' },
          { de: 'Ein wesentlicher Vorteil dieser Möglichkeit besteht darin, dass ...', ar: 'تتمثل ميزة أساسية لهذا الخيار في أن ...' },
          { de: 'Abschließend lässt sich festhalten, dass ...', ar: 'ختاماً يمكن القول إن ...' },
        ],
        sampleDialogue: [
          { speaker: 'Kandidat', text: 'Ich möchte heute verschiedene Möglichkeiten für gesundes Essen am Arbeitsplatz vergleichen. Besonders praktisch finde ich das Vorkochen, weil man Zutaten selbst wählt und Geld spart — allerdings kostet es abends etwas Zeit.' },
          { speaker: 'Partnerin', text: 'Danke für den interessanten Vortrag! Hast du schon einmal in einer Firmenkantine gegessen?' },
        ],
      },
      {
        partNumber: 2,
        title: 'Teil 2: Diskussion — Sollten Softdrinks höher besteuert werden?',
        taskDescriptionDe: 'Tauschen Sie Argumente für und gegen eine Zuckersteuer auf süße Getränke aus und versuchen Sie, zu einer gemeinsamen Empfehlung zu kommen.',
        taskDescriptionAr: 'ناقشا فرض ضريبة إضافية على المشروبات السكرية وتوصلا إلى توصية مشتركة.',
        guidingQuestions: ['Schützt eine höhere Steuer wirklich die Gesundheit?', 'Sind Aufklärung und klare Kennzeichnung wirksamer?'],
        redemittel: [
          { de: 'Da stimme ich dir teilweise zu, allerdings ...', ar: 'أتفق معك جزئياً، ولكن ...' },
          { de: 'Wäre es nicht sinnvoller, beides zu kombinieren?', ar: 'أليس من الأفضل الجمع بين الأمرين؟' },
        ],
        sampleDialogue: [
          { speaker: 'Partner A', text: 'Höhere Preise motivieren Hersteller, weniger Zucker einzusetzen — das zeigt die Erfahrung aus Großbritannien.' },
          { speaker: 'Partner B', text: 'Gutes Argument! Trotzdem sollten wir gleichzeitig bessere Ernährungsbildung in Schulen fördern.' },
        ],
      },
      {
        partNumber: 3,
        title: 'Teil 3: Kurz-Fazit & Empfehlung',
        taskDescriptionDe: 'Fassen Sie Ihr gemeinsames Diskussionsergebnis in zwei bis drei Sätzen prägnant zusammen.',
        taskDescriptionAr: 'لخّصا نتيجة النقاش المشتركة في جملتين أو ثلاث.',
        guidingQuestions: ['Worauf haben wir uns geeinigt?'],
        redemittel: [{ de: 'Zusammenfassend sind wir uns einig, dass ...', ar: 'خلاصة القول إننا متفقون على أن ...' }],
        sampleDialogue: [
          { speaker: 'Partner A', text: 'Zusammenfassend empfehlen wir klare Nährwert-Ampeln plus eine maßvolle Steuer für stark gezuckerte Getränke.' },
        ],
      },
    ],
  },
  {
    theme: 'Vortrag & Diskussion: Öffentlicher Nahverkehr kostenlos?',
    title: 'Goethe B1/B2 Sprechen · Mobilität in der Stadt',
    topicSummaryDe: 'Vortrag über nachhaltige Verkehrsmittel in Großstädten + Diskussion über kostenlosen ÖPNV.',
    parts: [
      {
        partNumber: 1,
        title: 'Teil 1: Vortrag — Verkehrsmittel im Vergleich',
        taskDescriptionDe: 'Vergleichen Sie Fahrrad, U-Bahn/Bus und Carsharing für den täglichen Arbeitsweg.',
        taskDescriptionAr: 'قارن بين الدراجة والمواصلات العامة وتشارك السيارات للتنقل اليومي.',
        guidingQuestions: ['Was zählt für Berufstätige am meisten: Kosten, Tempo oder Zuverlässigkeit?'],
        redemittel: [{ de: 'Im Vergleich zum eigenen Auto bietet die U-Bahn den Vorteil, dass ...', ar: 'مقارنة بالسيارة الخاصة يوفر المترو ميزة أن ...' }],
        sampleDialogue: [{ speaker: 'Kandidatin', text: 'Auf kurzen Strecken ist das Fahrrad unschlagbar, doch bei Regen und größeren Entfernungen bleibt der Nahverkehr die zuverlässigste Lösung.' }],
      },
      {
        partNumber: 2,
        title: 'Teil 2: Diskussion — Kostenloser Nahverkehr für alle?',
        taskDescriptionDe: 'Diskutieren Sie Finanzierung, Klimaschutz und Überfüllung der Züge.',
        taskDescriptionAr: 'ناقشا المواصلات العامة المجانية من حيث التمويل وحماية المناخ والازدحام.',
        guidingQuestions: ['Wer finanziert kostenlose Busse und Bahnen?', 'Reicht ein günstiges Jahresticket statt Nulltarif?'],
        redemittel: [{ de: 'Ein häufiges Gegenargument ist die Finanzierung, aber ...', ar: 'الحجة المضادة الشائعة هي التمويل، ولكن ...' }],
        sampleDialogue: [
          { speaker: 'Partner A', text: 'Ohne Ticketpreise steigen deutlich mehr Menschen um.' },
          { speaker: 'Partner B', text: 'Stimmt, aber zuerst muss das Netz pünktlicher und dichter werden — sonst wechseln Autofahrer trotzdem nicht.' },
        ],
      },
      {
        partNumber: 3,
        title: 'Teil 3: Einigung formulieren',
        taskDescriptionDe: 'Schlagen Sie eine realistische Übergangslösung vor.',
        taskDescriptionAr: 'اقترحا حلاً انتقالياً واقعياً.',
        guidingQuestions: ['Welche Gruppen sollten zuerst kostenlos fahren?'],
        redemittel: [{ de: 'Als ersten Schritt schlagen wir vor, ...', ar: 'كخطوة أولى نقترح ...' }],
        sampleDialogue: [{ speaker: 'Partner B', text: 'Als ersten Schritt sollte der ÖPNV für Schüler, Azubis und Rentner kostenlos sein, während wir das Streckennetz ausbauen.' }],
      },
    ],
  },
  {
    theme: 'Vortrag & Diskussion: Studium im Ausland vs. im Heimatland',
    title: 'Goethe B1/B2 Sprechen · Bildungswege & Auslandserfahrung',
    topicSummaryDe: 'Vortrag über Möglichkeiten für Auslandserfahrung + Diskussion über Chancen und Hürden eines Auslandsstudiums.',
    parts: [
      {
        partNumber: 1,
        title: 'Teil 1: Vortrag — Wege ins Ausland',
        taskDescriptionDe: 'Stellen Sie verschiedene Möglichkeiten vor: Auslandssemester, Praktikum im Ausland, Sprachreise.',
        taskDescriptionAr: 'قدّم خيارات التجربة في الخارج: فصل دراسي، تدريب، أو رحلة لغوية.',
        guidingQuestions: ['Welche Option bringt den größten Nutzen für den Beruf?'],
        redemittel: [{ de: 'Besonders nachhaltig wirkt meiner Erfahrung nach ...', ar: 'الأكثر تأثيراً حسب خبرتي هو ...' }],
        sampleDialogue: [{ speaker: 'Kandidat', text: 'Ein Auslandspraktikum verbindet Sprachpraxis direkt mit Berufserfahrung — ideal für den Lebenslauf.' }],
      },
      {
        partNumber: 2,
        title: 'Teil 2: Diskussion — Sollte jedes Studium ein Auslandssemester enthalten?',
        taskDescriptionDe: 'Besprechen Sie finanzielle Hürden, familiäre Verpflichtungen und interkulturelle Kompetenz.',
        taskDescriptionAr: 'ناقشا ما إذا كان ينبغي إلزام كل طالب بفصل دراسي في الخارج.',
        guidingQuestions: ['Kann sich jeder Studierende ein Auslandssemester leisten?'],
        redemittel: [{ de: 'Man darf dabei nicht vergessen, dass ...', ar: 'لا ينبغي أن ننسى أن ...' }],
        sampleDialogue: [
          { speaker: 'Partner A', text: 'Interkulturelle Erfahrung ist enorm wertvoll, aber eine Pflicht wäre unfair für Studierende mit Kindern oder Nebenjob.' },
          { speaker: 'Partner B', text: 'Genau, mehr Stipendien sind besser als Zwang.' },
        ],
      },
      {
        partNumber: 3,
        title: 'Teil 3: Gemeinsames Fazit',
        taskDescriptionDe: 'Fassen Sie Ihre Empfehlung für Hochschulen zusammen.',
        taskDescriptionAr: 'لخّصا توصيتكما للجامعات.',
        guidingQuestions: ['Wie können Unis mehr Studierende unterstützen?'],
        redemittel: [{ de: 'Unser Fazit lautet daher: ...', ar: 'لذلك فإن خلاصتنا هي: ...' }],
        sampleDialogue: [{ speaker: 'Partner A', text: 'Freiwillige Auslandsaufenthalte stark durch Stipendien fördern und virtuelle Austauschprojekte ergänzen.' }],
      },
    ],
  },
  {
    theme: 'Vortrag & Diskussion: Soziale Medien — Chancen & Grenzen',
    title: 'Goethe B1/B2 Sprechen · Digitale Kommunikation',
    topicSummaryDe: 'Vortrag über verschiedene Formen digitaler Information + Diskussion über Altersgrenzen bei sozialen Netzwerken.',
    parts: [
      {
        partNumber: 1,
        title: 'Teil 1: Vortrag — Wie informieren wir uns heute?',
        taskDescriptionDe: 'Vergleichen Sie klassische Zeitungen, Online-Portale, Podcasts und soziale Medien.',
        taskDescriptionAr: 'قارن بين الصحف التقليدية والمواقع والبودكاست ومنصات التواصل.',
        guidingQuestions: ['Wo ist die Gefahr von Fehlinformationen am größten?'],
        redemittel: [{ de: 'Während Podcasts tiefgehende Hintergründe liefern, ...', ar: 'بينما يقدم البودكاست خلفيات معمقة، ...' }],
        sampleDialogue: [{ speaker: 'Kandidatin', text: 'Soziale Medien liefern Nachrichten in Sekunden, doch geprüfte Quellen wie Qualitätszeitungen bleiben unverzichtbar.' }],
      },
      {
        partNumber: 2,
        title: 'Teil 2: Diskussion — Strengere Altersgrenzen für soziale Netzwerke?',
        taskDescriptionDe: 'Tauschen Sie Argumente für eine Altersgrenze ab 16 Jahren versus Medienerziehung aus.',
        taskDescriptionAr: 'ناقشا فرض حد عمري صارم (16 عاماً) مقابل التربية الإعلامية.',
        guidingQuestions: ['Lassen sich Altersgrenzen technisch überhaupt kontrollieren?'],
        redemittel: [{ de: 'Ich sehe das etwas differenzierter, weil ...', ar: 'أرى الأمر بشكل أكثر تفصيلاً لأن ...' }],
        sampleDialogue: [
          { speaker: 'Partner A', text: 'Ein klares Mindestalter schützt jüngere Kinder vor Cybermobbing.' },
          { speaker: 'Partner B', text: 'Richtig, aber ohne Begleitung durch Eltern und Schule umgehen Jugendliche solche Sperren leicht.' },
        ],
      },
      {
        partNumber: 3,
        title: 'Teil 3: Schlussfolgerung',
        taskDescriptionDe: 'Formulieren Sie eine ausgewogene Empfehlung.',
        taskDescriptionAr: 'صوغا توصية متوازنة.',
        guidingQuestions: ['Wie schützen wir Jugendliche am wirksamsten?'],
        redemittel: [{ de: 'Wir halten eine Kombination aus ... und ... für am sinnvollsten.', ar: 'نرى أن الجمع بين ... و... هو الأجدى.' }],
        sampleDialogue: [{ speaker: 'Partner B', text: 'Wir empfehlen klare Schutzregeln für Plattformen plus verpflichtende Medienkunde ab der 5. Klasse.' }],
      },
    ],
  },
];
