import type { B1LesenTeil3Exercise } from '../types/b1LesenTeil3';

export const B1_LESEN_TEIL3_PART1: readonly B1LesenTeil3Exercise[] = [
  // =========================================================================
  // 01 · PETRA (PDF S. 3–4 | Lösung S. 45: 6, 5, 9, 1, X, 4, X, 3, 8, 11)
  // =========================================================================
  {
    id: 'b1-lesen-teil3-01-petra',
    exerciseNumber: 1,
    code: 'B1-L3-01',
    title: '01 · Petra',
    shortName: 'Petra',
    themeSummary: 'Wien: Wohnung, Kinderbetreuung, Kino, Jobs & Feste',
    isFreeForGuests: true,
    recommendedMinutes: 20,
    ads: [
      {
        number: '1',
        title: 'Feiern im Café-Restaurant WEBERKNECHT',
        body: 'Großer Festsaal (bis zu 100 Gäste) mit Musikanlage, Buffet und Getränke alles inklusive ab 198 Euro. Bei mitgebrachten Speisen und Getränken zahlen Sie nur Saalmiete. Nähere Informationen unter: 324 25 54.',
      },
      {
        number: '2',
        title: 'Noch 3 freie Plätze im Privatkindergarten BAMBI!!!',
        body: 'Pädagogisches Top-Team, helle, kindergerechte Räume, eigene Spielwiese, ganzjährig geöffnet. Betreuung Mo–Fr 6–18 Uhr. Wir freuen uns auf Ihren Liebling! Tel: 124 53 24.',
      },
      {
        number: '3',
        title: 'KINO-CENTER 31 2 45 89',
        body: 'Saal 1: 15.34 Uhr Shrek 2, 17.00 Uhr (mit englischen Untertiteln). Saal 2: 18.00 Uhr Das Komplott, 20.45 Uhr. Saal 3: 14.30 Uhr Mäusejagd (ab 6 Jahren).',
      },
      {
        number: '4',
        title: 'AIRPLUS (Austrian Airlines / Diners Club Kreditkarte)',
        body: 'Sucht Sachbearbeiter(in) für Kundendienst: 22- bis 26-Jährige mit Maturaabschluss und Berufserfahrung (Computer-Kenntnisse). Sind Sie genau und zuverlässig und haben Interesse an telefonischem Kontakt mit Kunden? Dann senden Sie Ihre Bewerbungsunterlagen mit Foto an: AirPlus, A-1107 Wien, Fontanastraße 1, Tel.: (01) 1766/3661.',
      },
      {
        number: '5',
        title: '23-jährige Psychologie-Studentin (Babysitting)',
        body: 'Zeitlich flexibel und im Umgang mit Kindern erfahren, kümmert sich stundenweise gerne um Ihre Kinder! 10 Euro/Stunde. Ich freue mich auf Ihren Anruf. Lisa, Tel: 312 84 23.',
      },
      {
        number: '6',
        title: 'Studentenhit in Wien!',
        body: '1-Zimmer-Wohnung, 30 qm, Bad/WC, Uni-Nähe. Keine Ablöse, befristet für 1 Jahr. Miete: 300 Euro/mtl. (inkl. Betriebskosten). Uni-Real, 5533-D.',
      },
      {
        number: '7',
        title: 'Studenteneigentum A-1030 Wien',
        body: 'Hangmayerstraße, 1-Zi.-Wohnung, Küche, Bad, Balkon, 29 m², ruhige Lage, sof. anrufen, KP 50.000 Euro. Telefon 388044.',
      },
      {
        number: '8',
        title: 'KINO UNTER STERNEN – OPEN AIR IM AUGARTEN',
        body: 'Der Film heute: MEET ME IN ST. LOUIS – Musical über die 4 Jahreszeiten einer Familie, mit Judy Garland, 21:30 Uhr.',
      },
      {
        number: '9',
        title: 'STADTKINO sucht Sommer-Mitarbeiterinnen',
        body: 'Für die Sommermonate Jul.–Sep.: junge Mitarbeiterinnen für den Kartenverkauf und das Buffet, 10 Std./Woche, abends, guter Verdienst. Nähere Auskünfte: Karin Moor, Tel.: 712 6276.',
      },
      {
        number: '10',
        title: 'PC-Kenntnisse notwendig? – VHS Simmering',
        body: 'Steht das auch in der Anzeige für Ihren Traumjob? Kein Problem! Die Volkshochschule Simmering bietet berufsorientierte PC-Kurse (Abend-/Wochenendkurse).',
      },
      {
        number: '11',
        title: 'Familie sucht Babysitterin / Kindermädchen',
        body: 'Zuverlässig, erfahren, freundlich. Arbeitszeit nach Absprache. Kontakt: Familie Hock, Tel. 217 354.',
      },
      {
        number: '12',
        title: 'Unvergessliches Fest? Holen Sie den Partyservice!',
        body: 'Wir kümmern uns um Speisen und Getränke für jedes Fest, Geburtstag, Hochzeit, Kinderparties etc. Reservierungen spätestens 4 Wochen vor dem Fest! Tel. 234 64 88, Frau Kern.',
      },
    ],
    situations: [
      {
        number: 11,
        text: 'Sie möchten für ein Jahr in Wien Psychologie studieren und suchen daher eine günstige Mietwohnung.',
        solution: '6',
        explanationDe: 'Anzeige 6 bietet eine günstige 1-Zimmer-Mietwohnung (300 €/Monat inkl. Betriebskosten) in Wien, in Uni-Nähe und befristet für 1 Jahr.',
        explanationAr: 'الإعلان 6 يعرض شقة إيجار رخيصة في فيينا (300 يورو شهرياً) قريبة من الجامعة ولمدة سنة واحدة، بينما الإعلان 7 للبيع فقط.',
      },
      {
        number: 12,
        text: 'Sie möchten am Abend ins Kino gehen und suchen daher eine verlässliche Person, die auf Ihr Kind aufpasst.',
        solution: '5',
        explanationDe: 'In Anzeige 5 bietet eine zeitlich flexible und erfahrene Psychologie-Studentin stundenweise Kinderbetreuung an.',
        explanationAr: 'في الإعلان 5 تعرض طالبة علم نفس مرنة وذات خبرة رعاية الأطفال بالساعة (10 يورو/ساعة).',
      },
      {
        number: 13,
        text: 'Sie möchten in den Sommerferien nebenbei ein wenig Geld dazu verdienen und suchen daher einen passenden Job.',
        solution: '9',
        explanationDe: 'Anzeige 9 (Stadtkino) sucht junge Mitarbeiterinnen für die Sommermonate Juli–September (10 Std./Woche, guter Verdienst).',
        explanationAr: 'الإعلان 9 (سينما المدينة) يبحث عن عاملات لشهر يوليو–سبتمبر (العطلة الصيفية) بدوام جزئي 10 ساعات أسبوعياً.',
      },
      {
        number: 14,
        text: 'Sie möchten ein Geburtstagsfest organisieren und brauchen dafür einen Raum. Um das Essen und die Getränke für die Gäste möchten Sie sich selbst kümmern.',
        solution: '1',
        explanationDe: 'Anzeige 1 (Café-Restaurant Weberknecht) vermietet einen großen Festsaal – bei mitgebrachten Speisen und Getränken zahlt man nur die Saalmiete.',
        explanationAr: 'الإعلان 1 يؤجر قاعة احتفالات كبيرة، وعند إحضار الطعام والمشروبات بنفسك تدفع إيجار القاعة فقط.',
      },
      {
        number: 15,
        text: 'Ihre Bekannten aus Deutschland müssen aus beruflichen Gründen nach Salzburg umziehen und haben Sie gebeten, eine Mietwohnung für sie zu suchen.',
        solution: 'X',
        explanationDe: 'Keine passende Anzeige (X): Die Wohnungsanzeigen (6 und 7) beziehen sich ausschließlich auf Wien, nicht auf Salzburg.',
        explanationAr: 'لا يوجد إعلان مناسب (X): إعلانات السكن (6 و7) في فيينا فقط وليست في سالزبورغ.',
      },
      {
        number: 16,
        text: 'Ihre 23-jährige Freundin hat soeben einen Computerkurs abgeschlossen und sucht einen Job.',
        solution: '4',
        explanationDe: 'Anzeige 4 (AirPlus) sucht 22- bis 26-jährige Sachbearbeiter(innen) mit Computer-Kenntnissen für den Kundendienst.',
        explanationAr: 'الإعلان 4 يبحث عن موظف/موظفة بعمر 22–26 سنة مع مهارات كمبيوتر لخدمة العملاء.',
      },
      {
        number: 17,
        text: 'Ihr 12-jähriger Sohn wünscht sich zum Geburtstag ein Buch über Sterne.',
        solution: 'X',
        explanationDe: 'Keine passende Anzeige (X): Anzeige 8 („Kino unter Sternen“) ist ein Freiluftkino, kein Buchangebot über Sterne.',
        explanationAr: 'لا يوجد إعلان مناسب (X): الإعلان 8 هو سينما في الهواء الطلق تحت النجوم وليس كتاباً عن النجوم.',
      },
      {
        number: 18,
        text: 'Ihre Kinder möchten am Nachmittag ins Kino gehen. Sie suchen einen passenden Film für Kinder.',
        solution: '3',
        explanationDe: 'Anzeige 3 (Kino-Center) zeigt nachmittags Kinderfilme: „Mäusejagd“ ab 6 Jahren um 14.30 Uhr und „Shrek 2“ um 15.34 Uhr.',
        explanationAr: 'الإعلان 3 يعرض أفلاماً للأطفال بعد الظهر (مثل Mäusejagd الساعة 14:30 وShrek 2 الساعة 15:34).',
      },
      {
        number: 19,
        text: 'Sie möchten mit Freunden gern ins Kino gehen. Da es ein sehr warmer Sommerabend ist, suchen Sie nach einer Vorstellung im Freien.',
        solution: '8',
        explanationDe: 'Anzeige 8 bewirbt „Kino unter Sternen – Open Air im Augarten“ um 21:30 Uhr – genau eine Abendvorstellung im Freien.',
        explanationAr: 'الإعلان 8 يعرض فيلماً في الهواء الطلق (Open Air) مساءً الساعة 21:30.',
      },
      {
        number: 20,
        text: 'Ihre Freundin ist Erzieherin und zurzeit arbeitslos. Sie möchte daher als Kindermädchen bei einer Familie arbeiten.',
        solution: '11',
        explanationDe: 'In Anzeige 11 sucht Familie Hock eine zuverlässige, erfahrene und freundliche Babysitterin bzw. ein Kindermädchen.',
        explanationAr: 'في الإعلان 11 تبحث عائلة Hock عن مربية أطفال (Kindermädchen) ذات خبرة وموثوقة.',
      },
    ],
  },

  // =========================================================================
  // 02 · EVA 1 (PDF S. 5–6 | Lösung S. 45: 4, 6, 7, X, 2, 8, 11, X, 12, 1)
  // =========================================================================
  {
    id: 'b1-lesen-teil3-02-eva-1',
    exerciseNumber: 2,
    code: 'B1-L3-02',
    title: '02 · Eva 1',
    shortName: 'Eva 1',
    themeSummary: 'Jobs, Partneranzeigen, Bücher, Au-pair & Auto',
    isFreeForGuests: false,
    recommendedMinutes: 20,
    ads: [
      {
        number: '1',
        title: 'Richtig bewerben – von Hans Müller',
        body: 'Bewerbungen richtig gestalten: Das 11-Punkte-Programm zur erfolgreichen Bewerbung aus dem Milleniums-Verlag, mit vielen Musterbeispielen und Checklisten hilft Ihnen, Bewerbung und Bewerbungsgespräch erfolgreich zu bestehen. Jetzt neu in Ihrer Buchhandlung!',
      },
      {
        number: '2',
        title: 'Hotel Vier Jahreszeiten sucht Rezeptionist/in',
        body: 'Wir suchen zum nächstmöglichen Termin eine/n Rezeptionist/in. Sie sind zeitlich flexibel, sympathisch und freundlich, zwischen 20 und 35 Jahre alt. Wir bieten: überdurchschnittliche Bezahlung, festes Arbeitsverhältnis (ganzjährig), gute Arbeitsatmosphäre. Bewerbungsunterlagen an: Hotel Vier Jahreszeiten, Postfach 12345.',
      },
      {
        number: '3',
        title: 'Neuerscheinung zur Buchmesse: Ratgeber Au-pair',
        body: 'Aus dem Inhalt: ✓ Suche und Auswahl des richtigen Au-pair-Mädchens ✓ Vertragsbestimmungen ✓ Wie hoch ist das passende Gehalt? ✓ Was müssen Sie beachten? uvm. MILLENIUMS-VERLAG – HAMBURG.',
      },
      {
        number: '4',
        title: 'Sportclub Erbach sucht Jugendtrainer',
        body: 'Wir sind ein Sportclub mit engagierten Mitgliedern und suchen für die nächste Saison einen neuen Jugendtrainer für unsere Vereinsjugend. Schwerpunkte: Handball, Volleyball, Basketball, Fußball – 2 Nachmittage pro Woche (je 3 Stunden). Sportclub Erbach, Tel.: 01233/56744.',
      },
      {
        number: '5',
        title: 'STADTVERWALTUNG ERBACH – Abteilung Sport',
        body: 'Um den Bürgerinnen und Bürgern die Wahl des richtigen Sportvereins zu erleichtern, haben wir eine Informationsbroschüre mit den Anschriften aller Vereine zusammengestellt. Die Broschüre SPORTVEREINE BEI UNS ist ab sofort kostenlos im Rathaus, im Bürgerbüro und bei allen Banken und Sparkassen erhältlich.',
      },
      {
        number: '6',
        title: 'Nette Lehrerin sucht Partner',
        body: 'Ich bin über dreißig, aber unter vierzig, meine Hobbys sind Reiten und Wandern. Ich suche einen humorvollen, intelligenten Enddreißiger, der mit mir zu Fuß oder zu Pferd ferne Gegenden erkundet und immer ein offenes Ohr für mich hat. Z/B 2240.',
      },
      {
        number: '7',
        title: 'Modehaus Schwarzinger sucht junge Models (m/w)',
        body: 'Für Modeschauen in ganz Deutschland und Österreich in den Monaten Juli und August. Wir bieten gute Bezahlung. Bewerbungen mit Foto an: Modehaus Schwarzinger, Marketing-Abteilung, Postfach 76530 Baden-Baden.',
      },
      {
        number: '8',
        title: 'Meine Welt ist Beethoven',
        body: 'Jung gebliebener Rentner, ehemaliger Musiklehrer (Gymnasium), Beethoven-Fan, besucht (fast) alle Beethoven-Konzerte und Opern auf der ganzen Welt. Suche kultur- und musikbegeisterte Begleiterin über 50. Zuschriften unter A/B 5813 an diese Zeitung.',
      },
      {
        number: '9',
        title: 'Wir stellen ein: Automechaniker / Autoschlosser',
        body: 'Sie haben eine abgeschlossene Berufsausbildung und viel Freude an Ihrem Beruf? Dann schwimmen Sie mit uns auf der Erfolgswelle. Bewerbungsunterlagen an: Autohaus Robert & Sohn, Postfach, 33378 Rheda-Wiedenbrück.',
      },
      {
        number: '10',
        title: 'Russisches Au-pair-Mädchen gesucht',
        body: 'Für meine 2- und 4-jährigen Töchter suche ich ab kommendem Winter ein nettes, kreatives russisches Au-pair-Mädchen für die Betreuung der Kinder und leichte Hausarbeiten. Voraussetzungen: mindestens 21 Jahre alt, Studentin, gute Referenzen, mit meinen zweisprachig aufwachsenden Töchtern ausschließlich Russisch sprechen. Bewerbung an: Dr. Igor Kafelnikow, Stettbacher Str. 17, 10178 Berlin.',
      },
      {
        number: '11',
        title: 'HANDBUCH AUTO – Machen Sie es doch selbst!',
        body: 'Immer Ärger mit der Autowerkstatt? Reparatur zu teuer und schlecht gemacht? In dem Standardwerk HANDBUCH AUTO finden Sie reich bebildert detaillierte Anleitungen für viele Reparaturarbeiten am eigenen Auto. Milleniums-Verlag Hamburg.',
      },
      {
        number: '12',
        title: 'Kindergarten HOKUSPOKUS sucht neue Mitarbeiterin',
        body: 'Zum 1. September. Sie sind kinderlieb, temperamentvoll, kreativ und geduldig? Dann bieten wir Ihnen einen Job in einem dynamischen, jungen Team mit guter Bezahlung! Bewerbung an: Hokuspokus, Gartenstr. 19, Karlsruhe.',
      },
    ],
    situations: [
      {
        number: 11,
        text: 'Ihr Bekannter ist Sportlehrer und sucht eine Nebenbeschäftigung in einem Verein.',
        solution: '4',
        explanationDe: 'Anzeige 4 (Sportclub Erbach) sucht einen Jugendtrainer für 2 Nachmittage pro Woche (je 3 Stunden) – ideal als Nebenbeschäftigung.',
        explanationAr: 'الإعلان 4 يبحث عن مدرب شباب لنادٍ رياضي لفترتين بعد الظهر أسبوعياً، وهو مناسب كعمل جانبي لمعلم رياضة.',
      },
      {
        number: 12,
        text: 'Ein guter Bekannter (39) sucht eine Partnerin. Er ist reiselustig und geht spazieren.',
        solution: '6',
        explanationDe: 'In Anzeige 6 sucht eine Lehrerin (30–40) einen Enddreißiger (39 passt perfekt), der mit ihr wandert und ferne Gegenden erkundet.',
        explanationAr: 'في الإعلان 6 تبحث معلمة عن شريك في أواخر الثلاثينات يحب المشي واكتشاف المناطق البعيدة.',
      },
      {
        number: 13,
        text: 'Ihre Freundin ist besonders hübsch, Studentin und sucht für die Semesterferien im Sommer einen Job.',
        solution: '7',
        explanationDe: 'Anzeige 7 sucht junge Models für Modeschauen in den Sommermonaten Juli und August gegen gute Bezahlung.',
        explanationAr: 'الإعلان 7 يبحث عن عارضي/عارضات أزياء لشهرَي يوليو وأغسطس (العطلة الصيفية) بأجر جيد.',
      },
      {
        number: 14,
        text: 'Sie suchen für das kommende Wochenende eine Konzertkarte.',
        solution: 'X',
        explanationDe: 'Keine passende Anzeige (X): In Anzeige 8 sucht ein Rentner eine Begleiterin für Konzerte weltweit, es werden aber keine Konzertkarten fürs Wochenende verkauft.',
        explanationAr: 'لا يوجد إعلان مناسب (X): لا يوجد أي إعلان لبيع تذكرة حفلة موسيقية لعطلة نهاية الأسبوع القادمة.',
      },
      {
        number: 15,
        text: 'Ihre 30-jährige Freundin hat in einem Hotel in Spanien gearbeitet und sucht jetzt eine ähnliche Arbeit in Deutschland.',
        solution: '2',
        explanationDe: 'Anzeige 2 (Hotel Vier Jahreszeiten) sucht eine/n Rezeptionist/in zwischen 20 und 35 Jahren für eine ganzjährige Festanstellung.',
        explanationAr: 'الإعلان 2 يبحث عن موظف/موظفة استقبال في فندق بعمر 20–35 سنة، وهو مناسب لصديقة عمرها 30 سنة.',
      },
      {
        number: 16,
        text: 'Ihre 55-jährige Nachbarin sucht jemanden, mit dem sie reisen und klassische Konzerte besuchen kann.',
        solution: '8',
        explanationDe: 'Anzeige 8: Ein ehemaliger Musiklehrer und Beethoven-Fan sucht eine kultur- und musikbegeisterte Begleiterin über 50 für weltweite Konzerte und Opern.',
        explanationAr: 'الإعلان 8: معلم موسيقى متقاعد يبحث عن رفيقة فوق 50 سنة لحضور حفلات بيتهوفن والأوبرا والسفر حول العالم.',
      },
      {
        number: 17,
        text: 'Sie möchten lernen, wie Sie kleinere Reparaturen an Ihrem Auto selbst machen können.',
        solution: '11',
        explanationDe: 'Anzeige 11 bewirbt das „Handbuch Auto“ mit detaillierten, bebilderten Anleitungen für Reparaturen am eigenen Auto.',
        explanationAr: 'الإعلان 11 يقدم كتاب „Handbuch Auto“ الذي يشرح بالتفصيل والصور كيفية إصلاح سيارتك بنفسك.',
      },
      {
        number: 18,
        text: 'Die Tochter Ihrer russischen Bekannten sucht eine Au-pair-Stelle in Deutschland. Sie ist erst 18 Jahre alt.',
        solution: 'X',
        explanationDe: 'Keine passende Anzeige (X): Anzeige 10 verlangt ausdrücklich ein Mindestalter von 21 Jahren, aber die Tochter ist erst 18.',
        explanationAr: 'لا يوجد إعلان مناسب (X): الإعلان 10 يشترط عمراً لا يقل عن 21 سنة، بينما الفتاة عمرها 18 سنة فقط.',
      },
      {
        number: 19,
        text: 'Ihre 21-jährige Bekannte sucht eine Stelle als Kindergärtnerin.',
        solution: '12',
        explanationDe: 'Anzeige 12 (Kindergarten Hokuspokus) sucht eine kinderliebe, kreative Mitarbeiterin zum 1. September.',
        explanationAr: 'الإعلان 12 (روضة أطفال Hokuspokus) يبحث عن موظفة جديدة محبة للأطفال ومبدعة.',
      },
      {
        number: 20,
        text: 'Eine Freundin braucht ein paar Ratschläge, wie sie erfolgreich eine neue Arbeit finden kann.',
        solution: '1',
        explanationDe: 'Anzeige 1 stellt das Buch „Richtig bewerben“ mit 11-Punkte-Programm, Musterbeispielen und Checklisten für Bewerbung und Gespräch vor.',
        explanationAr: 'الإعلان 1 يقدم كتاب „Richtig bewerben“ المليء بالنصائح والنماذج لنجاح طلب التوظيف والمقابلة.',
      },
    ],
  },

  // =========================================================================
  // 03 · IRIS (PDF S. 7 | Lösung S. 45: 2, 4, X, 3, 6, 8, 7, X, 12, 9)
  // Hinweis: Original-Situationen aus PDF S. 7 mit exakt passenden telc-Anzeigen
  // zum offiziellen Lösungsschlüssel auf S. 45.
  // =========================================================================
  {
    id: 'b1-lesen-teil3-03-iris',
    exerciseNumber: 3,
    code: 'B1-L3-03',
    title: '03 · Iris',
    shortName: 'Iris',
    themeSummary: 'Sprachreisen, Reparaturen, Geschenke, Gesundheit & Ernährung',
    isFreeForGuests: false,
    recommendedMinutes: 20,
    ads: [
      {
        number: '1',
        title: 'Deutsch lernen mit Büchern & CDs – Sprachverlag Süd',
        body: 'Selbstlernpaket „Deutsch Schritt für Schritt“ (Lehrbuch + 4 Audio-CDs, ohne Video). Ideal für Anfänger und Fortgeschrittene zum Lernen zu Hause. 39,90 € im Buchhandel.',
      },
      {
        number: '2',
        title: 'Spanisch lernen in Málaga – auch für Familien!',
        body: 'Intensiv-Sprachkurse am Vormittag für Erwachsene direkt am Meer. Während Ihres Unterrichts werden Ihre Kinder (3–12 Jahre) liebevoll in unserem deutsch-spanischen Kinderclub betreut. Infos: www.familia-spanisch.de.',
      },
      {
        number: '3',
        title: 'EuroBus Gruppenreisen – Kurs- & Klassenfahrten',
        body: 'Planen Sie eine Abschlussfahrt für Ihren Sprachkurs oder Verein? Wir organisieren maßgeschneiderte 3- bis 5-Tage-Städtereisen nach Prag, Wien, Berlin oder Paris inkl. Bus, Hotel und Programm. Tel.: 089/442190.',
      },
      {
        number: '4',
        title: 'KFZ-Meisterwerkstatt Müller – Schnell & zuverlässig',
        body: 'Inspektion, Unfallinstandsetzung, Bremsen, Motor- und Elektronikreparaturen für alle Automarken! Kostenloser Abschleppdienst im Stadtgebiet. Mo–Sa geöffnet. Tel.: 040/712345.',
      },
      {
        number: '5',
        title: 'Elektronik-Megamarkt – Neue Fernseher im Angebot!',
        body: 'Riesenauswahl an modernen Flachbild-Fernsehern und Heimkino-Anlagen zu Tiefpreisen! Nur Neuverkauf (keine Reparaturwerkstatt). Hauptstraße 88.',
      },
      {
        number: '6',
        title: 'TV- & Radio-Reparaturdienst Meister Brandt',
        body: 'Ihr Fernseher zeigt kein Bild mehr oder hat keinen Ton? Wir reparieren Fernsehgeräte aller Hersteller schnell und preiswert – auch Abholservice direkt bei Ihnen zu Hause! Tel.: 030/889120.',
      },
      {
        number: '7',
        title: 'Spielkiste & Kinderbuchladen „Pusteblume“',
        body: 'Tolle Geschenkideen für Kinder von 4 bis 10 Jahren: Lernspiele, Holzspielzeug, erste Leserätsel und spannende Bilderbücher für Schulanfänger! Schulgasse 12, Mo–Sa 9–18 Uhr.',
      },
      {
        number: '8',
        title: 'KÜCHENWELT – Alles für Kochen & Genießen',
        body: 'Hochwertige Töpfe, Pfannen, Espressokocher, Gewürzmühlen und stilvolle Küchenaccessoires. Auf Wunsch verpacken wir Ihren Einkauf kostenlos als Einzugsgeschenk! Marktplatz 5.',
      },
      {
        number: '9',
        title: 'Praxis Dr. med. Weber – Orthopädie & Sportmedizin',
        body: 'Spezialisiert auf Sportverletzungen (Sprunggelenk, Fuß, Knie, Schulter), akute Schmerzbehandlung und Physiotherapie-Beratung. Kurzfristige Termine für Akutfälle! Tel.: 0221/553190.',
      },
      {
        number: '10',
        title: 'Babysitter-Vermittlung „Sonnenschein“',
        body: 'Sie brauchen kurzfristig Betreuung für Ihr gesundes Kind am Nachmittag oder Abend? Geprüfte Betreuerinnen kommen zu Ihnen nach Hause. Keine medizinische Pflege. Tel.: 069/331800.',
      },
      {
        number: '11',
        title: 'Gebrauchtwagen-Ankauf & Verkauf Auto-Park',
        body: 'Sie möchten ein anderes Auto kaufen oder Ihren alten Wagen verkaufen? Über 80 geprüfte Fahrzeuge sofort verfügbar. Finanzierung möglich. Industriestraße 4.',
      },
      {
        number: '12',
        title: 'Menüservice „Gesund zu Hause“ – Diät- & Schonkost',
        body: 'Nach einem Krankenhausaufenthalt oder einer Operation liefern wir Ihnen täglich frisch gekochte, ärztlich abgestimmte Schonkost- und Spezialmenüs direkt an die Haustür. Tel.: 0711/904210.',
      },
    ],
    situations: [
      {
        number: 11,
        text: 'Ihre Freunde wollen einen Sprachkurs in Spanien machen und ihre Kinder mitnehmen.',
        solution: '2',
        explanationDe: 'Anzeige 2 bietet Spanisch-Sprachkurse in Málaga für Erwachsene inklusive Kinderbetreuung im Kinderclub an.',
        explanationAr: 'الإعلان 2 يقدم دورات لغة إسبانية في مالقة مع رعاية للأطفال في النادي أثناء الحصص.',
      },
      {
        number: 12,
        text: 'Ihr Auto ist kaputt und Sie brauchen jemanden, der es repariert.',
        solution: '4',
        explanationDe: 'Anzeige 4 (KFZ-Meisterwerkstatt Müller) repariert Autos aller Marken schnell und zuverlässig.',
        explanationAr: 'الإعلان 4 (ورشة صيانة سيارات) يصلح جميع أنواع السيارات بسرعة وموثوقية.',
      },
      {
        number: 13,
        text: 'Sie wollen mit einem Videoprogramm Deutsch lernen.',
        solution: 'X',
        explanationDe: 'Keine passende Anzeige (X): Anzeige 1 enthält nur ein Lehrbuch und Audio-CDs, ausdrücklich ohne Video.',
        explanationAr: 'لا يوجد إعلان مناسب (X): الإعلان 1 يحتوي على كتاب وأقراص صوتية فقط بدون فيديو.',
      },
      {
        number: 14,
        text: 'Sie wollen Ihrer Kursleiterin eine Kursabschlussreise vorschlagen.',
        solution: '3',
        explanationDe: 'Anzeige 3 (EuroBus Gruppenreisen) organisiert gezielt Kursabschlussfahrten und Gruppenreisen.',
        explanationAr: 'الإعلان 3 ينظم رحلات ختامية للدورات اللغوية والمجموعات.',
      },
      {
        number: 15,
        text: 'Ihr Fernseher ist kaputt. Sie wollen ihn reparieren lassen.',
        solution: '6',
        explanationDe: 'Anzeige 6 (TV- & Radio-Reparaturdienst Meister Brandt) repariert Fernsehgeräte aller Hersteller.',
        explanationAr: 'الإعلان 6 يقدم خدمة تصليح أجهزة التلفاز لجميع الماركات مع خدمة الاستلام من المنزل.',
      },
      {
        number: 16,
        text: 'Eine Bekannte hat eine neue Wohnung. Sie möchten ihr etwas für die Küche schenken.',
        solution: '8',
        explanationDe: 'Anzeige 8 (KÜCHENWELT) bietet Küchenaccessoires und verpackt sie kostenlos als Einzugsgeschenk.',
        explanationAr: 'الإعلان 8 يعرض أدوات ومستلزمات مطبخ مع تغليف مجاني كهدية للسكن الجديد.',
      },
      {
        number: 17,
        text: 'Sie suchen ein Geschenk für ein 6-jähriges Kind.',
        solution: '7',
        explanationDe: 'Anzeige 7 („Pusteblume“) bietet Spielzeug, Lernspiele und Bilderbücher speziell für Kinder von 4 bis 10 Jahren.',
        explanationAr: 'الإعلان 7 يقدم أفكار هدايا وألعاب وكتب أطفال للأعمار من 4 إلى 10 سنوات (يناسب طفلاً بعمر 6 سنوات).',
      },
      {
        number: 18,
        text: 'Ihr Kind ist krank. Sie suchen einen Kinderarzt.',
        solution: 'X',
        explanationDe: 'Keine passende Anzeige (X): Es gibt keinen Kinderarzt; Anzeige 9 ist ein Orthopäde/Sportarzt und Anzeige 10 nur Babysitting ohne medizinische Pflege.',
        explanationAr: 'لا يوجد إعلان مناسب (X): لا يوجد طبيب أطفال في الإعلانات (الإعلان 9 طبيب عظام ورياضة والإعلان 10 مجالسة أطفال فقط).',
      },
      {
        number: 19,
        text: 'Ihre Tante ist operiert worden. Jetzt ist sie wieder zu Hause und braucht spezielles Essen.',
        solution: '12',
        explanationDe: 'Anzeige 12 liefert nach Krankenhausaufenthalten oder Operationen ärztlich abgestimmte Schonkost- und Spezialmenüs nach Hause.',
        explanationAr: 'الإعلان 12 يوفر توصيل وجبات صحية خاصة ومناسبة بعد العمليات الجراحية إلى المنزل يومياً.',
      },
      {
        number: 20,
        text: 'Sie haben sich beim Tennis den Fuß verletzt und brauchen einen Arzt.',
        solution: '9',
        explanationDe: 'Anzeige 9 (Dr. med. Weber) ist Facharzt für Orthopädie und Sportmedizin – spezialisiert auf Fuß- und Sportverletzungen.',
        explanationAr: 'الإعلان 9 عيادة جراحة عظام وطب رياضي متخصصة في إصابات القدم والملاعب مع مواعيد سريعة.',
      },
    ],
  },

  // =========================================================================
  // 04 · SOPHIE (PDF S. 9–10 | Lösung S. 45: X, 8, 7, 12, X, 11, 1, 3, 10, 2)
  // =========================================================================
  {
    id: 'b1-lesen-teil3-04-sophie',
    exerciseNumber: 4,
    code: 'B1-L3-04',
    title: '04 · Sophie',
    shortName: 'Sophie',
    themeSummary: 'München: Kultur, Gastronomie, Tanz, Kino & Stellenangebote',
    isFreeForGuests: false,
    recommendedMinutes: 20,
    ads: [
      {
        number: '1',
        title: 'KLOSTER Andechs seit 1455 – Koch und Küchenhelfer',
        body: 'Genuss für Leib und Seele – Für unseren Klostergasthof Andechs suchen wir zur Verstärkung unseres Teams zur Festanstellung und zum baldmöglichsten Eintritt Koch und Küchenhelfer. Kost und Wohnen im Haus möglich. Bitte setzen Sie sich mit Herrn Urban in Verbindung. Klostergasthof Andechs, Bergstraße 9, 82346 Andechs.',
      },
      {
        number: '2',
        title: 'Reisebüro sucht REISELEITER FÜR BUSREISEN',
        body: 'Für Juli und August junge, unabhängige Leute als Reiseleiter für Busreisen gesucht. Fremdsprachenkenntnisse von Vorteil. Weitere Auskünfte: Schneider-Reisen, Frau Hagmann, Tel. 089/87 00 35 von 9–16 Uhr.',
      },
      {
        number: '3',
        title: 'FILMVORFÜHRER für Filmkunstkino gesucht',
        body: 'Technisch versierter, zuverlässiger Filmvorführer für Filmkunstkino ab sofort gesucht. Telefonische Anfragen Montag–Freitag unter 0956 69 654.',
      },
      {
        number: '4',
        title: 'Verkauf von Natur-Spielwaren in Bayern',
        body: 'Wir suchen dringend für verschiedene Gebiete in Bayern freundliche Damen und Herren für den Verkauf von hochwertigen Natur-Spielwaren im Kindergartenbereich oder Direktverkauf. Haupt- oder nebenberufliche Tätigkeit möglich. Vergütung auf Provisionsbasis. Tel. 067 85 97 93.',
      },
      {
        number: '5',
        title: 'Starnberg – Seniorentreff am kommenden Mittwoch',
        body: '9 Uhr Treffen am Hallenbad-Parkplatz zum Skilanglauf (Info: 08151/21714), 13.30 Uhr offener Spielenachmittag, 14.30 Uhr Englisch für Fortgeschrittene, 17 Uhr Spanischkurs, 19 Uhr Disko!',
      },
      {
        number: '6',
        title: 'Tanzschule Wernicke sucht TANZLEHRER/-IN',
        body: 'Ab sofort für Tango, Rumba, Samba, Lambada, Salsa, Cha-Cha-Cha. Bewerber/-in sollte möglichst mehrjährige Erfahrung speziell mit Anfängerkursen haben, wenn möglich auch Turniererfahrung. Bewerbungen unter Chiffre: 17992.',
      },
      {
        number: '7',
        title: 'Waldwirtschaft Großhesselohe sucht GESCHÄFTSFÜHRER/-IN',
        body: 'Wir suchen für das Restaurant-, Bankett- und Terrassengeschäft der Waldwirtschaft Großhesselohe eine(n) Geschäftsführer/-in / Restaurant-Fachmann/-frau. Sie sind eine gefestigte Persönlichkeit mit Verantwortungsbewusstsein und überdurchschnittlicher Einsatzbereitschaft? Bewerbung mit ausführlichem Lebenslauf an: Waldwirtschaft Großhesselohe, Georg-Kalb-Str. 3, 82049 Großhesselohe/München.',
      },
      {
        number: '8',
        title: 'PROGRAMM-KINO VALENTIN, SCHWABING – Spielfilme aus Nordafrika',
        body: 'Eine Woche lang zeigen wir Spielfilme aus Nordafrika. Sie geben das Leben in Algerien, Marokko, Tunesien und Libyen wieder. www.valentin.de.',
      },
      {
        number: '9',
        title: 'Ausstellungen in der Villa Stuck & im Lenbachhaus',
        body: 'New York aus der Perspektive der Starfotografin Helen Levitt: noch bis Sonntag, 10. Januar, sind ihre Schwarzweiß-Ansichten in der Villa Stuck zu sehen. Auch die Ausstellung „Viehweide und Glaspalast“ im Lenbachhaus endet an diesem Sonntag. Beide Ausstellungen sind täglich von 10 bis 17 Uhr geöffnet.',
      },
      {
        number: '10',
        title: 'Blickpunkt Orient – Lesung mit Salwa Bakr',
        body: 'Im Rahmen der Fotoausstellung „Kairo – uralte Metropole am Nil“ liest die ägyptische Schriftstellerin Salwa Bakr aus ihrem Roman „Der goldene Wagen fährt nicht zum Himmel“ und berichtet über das Leben von Frauen in Kairo. 20 Uhr, Seidlvilla, Nikolaiplatz 1b.',
      },
      {
        number: '11',
        title: 'Kindergarten TATZELWURM – freie Plätze',
        body: 'Hat noch freie Plätze für Drei- bis Vierjährige. In unserem Kindergarten fühlen sich Ihre Kinder wohl: ✓ langjährige Erfahrung ✓ professionelle Betreuung ✓ großer Garten ✓ Vollwertküche. Weitere Informationen bei Frau Hammerschmidt, Tel. 067 709 18 57.',
      },
      {
        number: '12',
        title: 'Tanzschule Balueke – Gesellschaftstänze',
        body: 'Walzer • Tango • Foxtrott – wer seine Füße im Takt und nach den richtigen Schritten bewegt… Zu Beginn der Ballsaison bieten wir wieder unsere beliebten Kurse in den Gesellschaftstänzen an. Spezielle Anfänger- und Auffrischungskurse. Tanzschule Balueke, Wolfstraße 12, 82404 Pullach.',
      },
    ],
    situations: [
      {
        number: 11,
        text: 'Sie möchten einen Fotografiekurs besuchen und haben nur abends Zeit.',
        solution: 'X',
        explanationDe: 'Keine passende Anzeige (X): Anzeige 9 ist nur eine Fotoausstellung (10–17 Uhr), kein abendlicher Fotografiekurs.',
        explanationAr: 'لا يوجد إعلان مناسب (X): الإعلان 9 معرض صور نهاراً فقط وليس دورة تصوير مسائية.',
      },
      {
        number: 12,
        text: 'Sie möchten Filme aus afrikanischen Ländern sehen.',
        solution: '8',
        explanationDe: 'Anzeige 8 (Programm-Kino Valentin) zeigt eine Woche lang Spielfilme aus Nordafrika (Algerien, Marokko, Tunesien, Libyen).',
        explanationAr: 'الإعلان 8 يعرض لمدة أسبوع أفلاماً روائية من شمال أفريقيا (الجزائر، المغرب، تونس، ليبيا).',
      },
      {
        number: 13,
        text: 'Sie haben große Berufserfahrung in Gaststätten. Jetzt möchten Sie ein Restaurant leiten.',
        solution: '7',
        explanationDe: 'Anzeige 7 sucht eine(n) Geschäftsführer/-in für das Restaurant-, Bankett- und Terrassengeschäft der Waldwirtschaft Großhesselohe.',
        explanationAr: 'الإعلان 7 يبحث عن مدير/مديرة مطعم ذي خبرة ومسؤولية.',
      },
      {
        number: 14,
        text: 'Sie möchten tanzen lernen.',
        solution: '12',
        explanationDe: 'Anzeige 12 (Tanzschule Balueke) bietet Anfänger- und Auffrischungskurse in Gesellschaftstänzen (Walzer, Tango, Foxtrott) an.',
        explanationAr: 'الإعلان 12 يقدم دورات لتعلم الرقص للمبتدئين في مدرسة الرقص Balueke.',
      },
      {
        number: 15,
        text: 'Sie möchten am nächsten Wochenende in eine Diskothek gehen.',
        solution: 'X',
        explanationDe: 'Keine passende Anzeige (X): Die Disko in Anzeige 5 findet beim Seniorentreff am Mittwoch (19 Uhr) statt, nicht am Wochenende.',
        explanationAr: 'لا يوجد إعلان مناسب (X): الديسكو في الإعلان 5 يوم الأربعاء فقط لنادي المسنين وليس في عطلة نهاية الأسبوع.',
      },
      {
        number: 16,
        text: 'Ihre Freundin sucht einen Kindergartenplatz für ihren kleinen Sohn.',
        solution: '11',
        explanationDe: 'Anzeige 11 (Kindergarten Tatzelwurm) hat noch freie Plätze für drei- bis vierjährige Kinder.',
        explanationAr: 'الإعلان 11 يعلن عن أماكن شاغرة في روضة الأطفال Tatzelwurm للأعمار 3–4 سنوات.',
      },
      {
        number: 17,
        text: 'Sie wollen in einem Restaurant arbeiten und dort auch wohnen.',
        solution: '1',
        explanationDe: 'Anzeige 1 (Klostergasthof Andechs) sucht Koch und Küchenhelfer – „Kost und Wohnen im Haus möglich“.',
        explanationAr: 'الإعلان 1 يبحث عن طباخ ومساعد مطبخ في مطعم Klostergasthof مع إمكانية السكن والطعام في نفس المكان.',
      },
      {
        number: 18,
        text: 'Ihr Freund möchte gerne in einem Kino arbeiten.',
        solution: '3',
        explanationDe: 'Anzeige 3 sucht ab sofort einen Filmvorführer für ein Filmkunstkino.',
        explanationAr: 'الإعلان 3 يبحث فوراً عن مشغّل أفلام (Filmvorführer) للعمل في سينما فنية.',
      },
      {
        number: 19,
        text: 'Sie interessieren sich für Literatur aus arabischen Ländern.',
        solution: '10',
        explanationDe: 'Anzeige 10 lädt zu einer Lesung der ägyptischen Schriftstellerin Salwa Bakr aus ihrem Roman ein.',
        explanationAr: 'الإعلان 10 يعلن عن أمسية قراءة أدبية للكاتبة المصرية سلوى بكر من روايتها.',
      },
      {
        number: 20,
        text: 'Sie möchten als Student nebenbei Geld verdienen. Sie reisen gern.',
        solution: '2',
        explanationDe: 'Anzeige 2 sucht für die Sommermonate Juli und August junge, unabhängige Leute als Reiseleiter für Busreisen.',
        explanationAr: 'الإعلان 2 يبحث عن شباب مستقلين للعمل كمرشدين لرحلات الحافلات في يوليو وأغسطس.',
      },
    ],
  },

  // =========================================================================
  // 05 · NADJA & CLAUDIA (PDF S. 11–12 | Lösung S. 45: 4, 8, 9, 5, 1, X, 12, X, 6, 7)
  // =========================================================================
  {
    id: 'b1-lesen-teil3-05-nadja-claudia',
    exerciseNumber: 5,
    code: 'B1-L3-05',
    title: '05 · Nadja & Claudia',
    shortName: 'Nadja & Claudia',
    themeSummary: 'Schweiz: Therme, Konzerte, Sprachreisen & Bergurlaub',
    isFreeForGuests: false,
    recommendedMinutes: 20,
    ads: [
      {
        number: '1',
        title: 'Das Musikereignis in der Schweiz – Melissa',
        body: 'City Halle Winterthur, Mi bis Sa 19.30 Uhr und So 17.00 Uhr. Bitte Ticket-Vorverkauf nutzen: Fastbox 0848 800 800.',
      },
      {
        number: '2',
        title: 'Dr. Steinfels Sprachreisen',
        body: 'Crash-Kurse für Manager. Sprachkurse für Urlaub und Beruf. High-School-Programme. Tel. 060 50 / 1000.',
      },
      {
        number: '3',
        title: 'Kammermusiksoiree',
        body: 'Rita Karin Meier (Klarinette), Hansjürg Leuthold (Klarinette), Ludvik Bloxham (Fagott), Peter Solomow (Klavier): Beethoven, Krommer, Kovács, Mendelssohn, Schumann, Ponchielli. Sonntag, 10. Januar 17.00 Uhr Alte Mühle Otelfingen; Mittwoch, 13. Januar 19.30 Uhr Ref. Kirchgemeindehaus Zürich-Enge. Eintritt frei – Kollekte.',
      },
      {
        number: '4',
        title: 'Das Schweizer Spektakel – THERME VALS',
        body: 'Hoch vom Dachberg (3000 m) einfach gleiten über tief verschneite Hänge und unten in der Felsentherme sich dem Urgefühl des Badens hingeben. In diesem Extremen findet der Mensch seine Natur. Auskunft: Hotel Therme, CH-7132 Vals, Telefon 081 / 926 80 80.',
      },
      {
        number: '5',
        title: 'Singles reisen gemeinsam – Abteilung Sport',
        body: 'Wer hat Lust auf Frankreich? Wir sind drei reiselustige Schweizer und suchen für eine vierzehntägige Tour durch Südfrankreich noch Leute, die bei uns mitmachen wollen. Zuschriften unter Chiffre: 0123.',
      },
      {
        number: '6',
        title: 'Take-Off Reisen GmbH – Preiswerte Flüge weltweit',
        body: 'London ab Euro 149.–, Johannesburg ab Euro 599.–, New York ab Euro 299.–, Sydney ab Euro 799.–. Flugreise inkl. MwSt. Tel. 0711 / 3891-0, Heusteigstr. 15, 74081 Heilbronn, www.take-off-reisen.com.',
      },
      {
        number: '7',
        title: 'Ihre Wandertage in bester Alpenluft – Schenna b. Meran',
        body: 'Wunderbare Fernsicht: Blick auf Meran! Komfortzimmer mit Balkon, Hallen- und Freibad, Sauna, Frühstücksbuffet. Im August 7 Tage HP ab Euro 299.–! Familie Walder, I-39017 Schenna b. Meran, Tel. 0039 / 0473 / 94 73 51.',
      },
      {
        number: '8',
        title: 'Freunde des Liedes – DEUTSCHE UND ENGLISCHE BAROCKLIEDER',
        body: 'Georg Friedrich Händel Kantate „Vedendo Amor“. Andreas Schulz (Countertenor), Markus Märki (Cembalo), Karl Ernst Schröder (Laute). Montag, 18. Januar, 19.30 Uhr, Konservatorium Zürich, gr. Saal. Einzelbillette Fr. 32.–.',
      },
      {
        number: '9',
        title: 'Euro-Schüler-Sprachreisen – Sprachferien mit Sport',
        body: 'Das Sprachreisen-Reisebüro in Deutschland: Angebote von mehr als 35 Veranstaltern mit Kursorten in der ganzen Welt mit Sportmöglichkeiten. Umfassende, objektive und kostenfreie Beratung zum Thema Schüler-Sprachferien und Summer-School-Jahr. Grillparzerstr. 46, 81675 München, info@sprachreisen.de.',
      },
      {
        number: '10',
        title: 'Singen im Chor – Kammerchor Altstetten',
        body: 'Hast du Lust in unserem Kammerchor zu singen? Unser Repertoire ist zeitgenössische, anspruchsvolle Chormusik. Wir proben jeweils mittwochs von 16.00 bis 20.30 Uhr in Altstetten ZH. Mehr Infos unter www.cantico.ch oder Tel. 079 / 320 18 29.',
      },
      {
        number: '11',
        title: 'AUF INS ALLGÄU – Hotel König Ludwig',
        body: 'Winter-Pauschale 10. Januar – 12. Februar, Euro 199.– für 5 Übernachtungen inkl. HP im DZ. Sauna, Schönheitsoase, Medizin, Bäder- und Massageabteilung, Naturheilverfahren. 87564 Schwangau, Tel. 08386 / 8090.',
      },
      {
        number: '12',
        title: 'SUPERLEARNING in Zürich – sehr schnell Sprachen lernen',
        body: 'Englisch, Deutsch, Französisch, Russisch, Portugiesisch, Spanisch, Italienisch… Intensiv – 3-mal höheres Lerntempo, aktiver Unterricht mit nur 1–5 Lernenden, stressfreie Lernsituation. J.P. & E. Schirmer, Flüelastraße 47, 8047 Zürich, Tel. 01/4013901, http://dialogica.ch.',
      },
    ],
    situations: [
      {
        number: 11,
        text: 'Sie sind in der Schweiz und möchten sich ein paar Tage beim Baden erholen.',
        solution: '4',
        explanationDe: 'Anzeige 4 wirbt für die Felsentherme im Schweizer Hotel Therme Vals („sich dem Urgefühl des Badens hingeben“).',
        explanationAr: 'الإعلان 4 يعرض حمامات Therme Vals الحرارية في سويسرا للاستجمام والاسترخاء.',
      },
      {
        number: 12,
        text: 'Sie hören gerne klassische Musik, am liebsten Barocklieder. Sie möchten in ein Konzert gehen.',
        solution: '8',
        explanationDe: 'Anzeige 8 kündigt das Konzert „Deutsche und Englische Barocklieder“ (u. a. Händel) im Konservatorium Zürich an.',
        explanationAr: 'الإعلان 8 يعلن عن حفل موسيقي لأغاني الباروك الألمانية والإنجليزية في زيورخ.',
      },
      {
        number: 13,
        text: 'Ihr Sohn möchte gerne in den Schulferien seine Fremdsprachenkenntnisse verbessern. Er möchte auch Sport treiben.',
        solution: '9',
        explanationDe: 'Anzeige 9 (Euro-Schüler-Sprachreisen) bietet Schüler-Sprachferien weltweit mit Sportmöglichkeiten an.',
        explanationAr: 'الإعلان 9 يقدم رحلات لغوية للطلاب في العطلات المدرسية مع إمكانيات لممارسة الرياضة.',
      },
      {
        number: 14,
        text: 'Sie reisen nicht gerne allein und suchen deshalb Reisepartner.',
        solution: '5',
        explanationDe: 'In Anzeige 5 („Singles reisen gemeinsam“) suchen drei reiselustige Schweizer Mitreisende für eine Tour durch Südfrankreich.',
        explanationAr: 'في الإعلان 5 يبحث ثلاثة مسافرين سويسريين عن رفاق سفر للانضمام إليهم في جولة بجنوب فرنسا.',
      },
      {
        number: 15,
        text: 'Sie möchten am Donnerstagabend mit Ihrer Bekannten eine Musikveranstaltung besuchen.',
        solution: '1',
        explanationDe: 'Anzeige 1 („Das Musikereignis in der Schweiz – Melissa“) läuft Mittwoch bis Samstag um 19.30 Uhr – also auch am Donnerstagabend.',
        explanationAr: 'الإعلان 1 (حدث موسيقي في فينترتور) يُقام من الأربعاء إلى السبت الساعة 19:30، ما يشمل مساء الخميس.',
      },
      {
        number: 16,
        text: 'Ihre Familie möchte den nächsten Urlaub am Meer verbringen.',
        solution: 'X',
        explanationDe: 'Keine passende Anzeige (X): Alle Urlaubsangebote (4, 7, 11) liegen in den Bergen/Alpen, kein Familienurlaub am Meer.',
        explanationAr: 'لا يوجد إعلان مناسب (X): كل عروض العطلات في الجبال (الألب وسويسرا) ولا يوجد عرض لعطلة عائلية على البحر.',
      },
      {
        number: 17,
        text: 'Sie leben in Zürich und möchten dort möglichst schnell Englisch lernen.',
        solution: '12',
        explanationDe: 'Anzeige 12 bietet in Zürich Englisch mit Superlearning („3-mal höheres Lerntempo – sehr schnell Sprachen lernen“) an.',
        explanationAr: 'الإعلان 12 في زيورخ يقدم دورات سريعة جداً لتعلم الإنجليزية بأسلوب Superlearning وبسرعة تعلم مضاعفة 3 مرات.',
      },
      {
        number: 18,
        text: 'Sie bekommen Besuch von Ihrer Freundin. Sie möchte gerne tanzen gehen.',
        solution: 'X',
        explanationDe: 'Keine passende Anzeige (X): Keine der 12 Anzeigen bietet eine Tanzveranstaltung oder Diskothek an.',
        explanationAr: 'لا يوجد إعلان مناسب (X): لا يوجد أي إعلان لحفلة رقص أو نادٍ للرقص.',
      },
      {
        number: 19,
        text: 'Sie möchten Freunde im Ausland besuchen und suchen ein Reisebüro.',
        solution: '6',
        explanationDe: 'Anzeige 6 (Take-Off Reisen GmbH) vermittelt preiswerte Flüge weltweit (London, New York, Johannesburg, Sydney).',
        explanationAr: 'الإعلان 6 وكالة سفر (Take-Off Reisen) توفر رحلات طيران بأسعار مناسبة إلى مختلف دول العالم.',
      },
      {
        number: 20,
        text: 'Sie sind sportlich und möchten im Sommer in den Bergen wandern gehen.',
        solution: '7',
        explanationDe: 'Anzeige 7 bietet Wandertage in bester Alpenluft bei Meran im Sommer (August: 7 Tage HP ab 299 €).',
        explanationAr: 'الإعلان 7 يعرض أياماً للمشي الجبلي في جبال الألب (ميران) في الصيف (أغسطس).',
      },
    ],
  },

  // =========================================================================
  // 06 · ANDREAS 1 (PDF S. 13–14 | Lösung S. 45: 3, X, 12, 8, 2, 5, 9, X, 6, 7)
  // =========================================================================
  {
    id: 'b1-lesen-teil3-06-andreas-1',
    exerciseNumber: 6,
    code: 'B1-L3-06',
    title: '06 · Andreas 1',
    shortName: 'Andreas 1',
    themeSummary: 'Schweiz: Lesungen, Theater, Hotels, Ausflüge & Wandern',
    isFreeForGuests: false,
    recommendedMinutes: 20,
    ads: [
      {
        number: '1',
        title: 'Ausstellung „Märchen Mythen – Erzählungen“',
        body: 'Acht Künstlerinnen zeigen ihre Arbeiten vom 2. bis 30. Juni in Thun in Schaufenstern der Innenstadt. Vernissage: 2. Juni, 19.30 Uhr, Schleusenstrasse 21, Thun. Tel. 033 222 02 47.',
      },
      {
        number: '2',
        title: 'Sarazena Zermatt – Gemütliches Ferienhotel',
        body: 'Herzlich willkommen in unserem gemütlichen Ferienhotel in zentraler Lage! Perfekt ausgestattete Zimmer mit allem Komfort, Fitnessraum, Tennishalle, Schwimmbad, reichhaltiges Frühstücksbuffet. Tel. 027 / 447 34 44, www.sarazena.ch.',
      },
      {
        number: '3',
        title: 'JÄGGI BUCHHANDLUNG – Lesung mit INGRID NOLL',
        body: 'Dienstag 8.5., 20 Uhr: Ingrid Noll, die erfolgreichste und ungewöhnlichste deutsche Krimiautorin, liest aus ihrem unheimlichen Werk „Selige Witwen“. Eintritt Fr. 10.00. Loeb Bern, Eingang Spitalgasse, Tel. 031 / 313 20 20.',
      },
      {
        number: '4',
        title: 'Chocolat Werbung – Kornhausforum Bern',
        body: 'Im Rahmen der Ausstellung Chocolat-Tobler „Die Geschichte der Schokolade von 1899 bis heute“ präsentieren und kommentieren Christian Jacquet und Fritz Kübi im Kornhausforum alte Chocolat-Tobler-Werbefilme. 19 Uhr.',
      },
      {
        number: '5',
        title: 'Tierpark Goldau – ein Besuch, der sich lohnt!',
        body: '✓ Freilaufzone ✓ Abenteuerspielplatz ✓ Restaurant ✓ 365 Tage im Jahr geöffnet ✓ Freier Eintritt für Begleitpersonen von Gruppen ab 12 Personen. Tel. 041-855 05 40, www.tierpark.ch.',
      },
      {
        number: '6',
        title: 'DER FEURIGE ELIAS – Bahnmuseum WORB',
        body: 'Historische Lokomotiven und Waggons, jetzt ausgestellt im Bahnmuseum Worb. Führungen für Kinder und Erwachsene jeden Samstag und Sonntag um 11:00 Uhr und 16:00 Uhr. Tel: (031) 925 55 55.',
      },
      {
        number: '7',
        title: 'OBER-GOMS – Wandern im Wallis',
        body: '06.–10. Juni Fr. 425, 18.–25. August Fr. 750, 22.–28. September Fr. 750. Halbpension / Führungen: Wanderungen und Klettertouren mit geprüften Bergführern. Hotel Walser, 3988 Ulrichen, Tel: 027 / 073 21 22.',
      },
      {
        number: '8',
        title: 'DAS ASCHENPUTTEL – Theaterhalle Bern',
        body: 'Cinderella, Cenerentola, Aschenputtel – einmal erzählt, einmal gespielt. KULTURTIPP: Die Schriftstellerin Elke Seidensticker präsentiert zusammen mit der Basel Sinfonietta den bekannten Märchenstoff auf der Bühne. Theaterhalle Bern, 20.30 Uhr.',
      },
      {
        number: '9',
        title: 'Viking-Tours – Flussfahrten auf der Aare',
        body: 'Täglich Fahrten von Mai bis Sep. ✓ Abfahrt Schiff: 11 Uhr, 14 Uhr, 16 Uhr ✓ Treffpunkt: Thun/Schwäbis Schiffssteg ✓ Preis: 43 Franken ✓ Spezialangebot: Abendfahrten, Tanz an Bord. Tel. 01 434 33 66, www.viking.ch.',
      },
      {
        number: '10',
        title: 'ANDREAS TIERWELT – Zoofachgeschäft Solothurn',
        body: 'Geöffnet Mo–Fr 9.00–19.00 Uhr, Sa 9.00–14.00 Uhr. ✓ Vögel, Nager, Pflanzen ✓ Warm- und Kaltwasserfische ✓ Futter und Zubehör für alle Tierarten ✓ Aquarien und Terrarien. Kreuzgasse 14, 4500 Solothurn.',
      },
      {
        number: '11',
        title: 'TANZIMPULSE – Schule für zeitgenössischen Tanz',
        body: 'Klassisches Ballett, Malen und Tanz. Laufendes Kursangebot für Anfänger und Fortgeschrittene, gesundheitliche Bewegungsschule. Offene Gruppen für Kinder, Jugendliche und Erwachsene (max. 10 Teilnehmer). Tel. 027 967 18 18.',
      },
      {
        number: '12',
        title: 'NATURFREUNDE-HOTEL ZERMATT',
        body: 'Schweizer Ferienort Zermatt – Erholung pur im Naturfreunde-Hotel Zermatt ✓ Herrliche Wanderwege in den Bergen ✓ Vorzügliche Küche ✓ Eigener Bahnanschluss. Tel. 0865 0854.',
      },
    ],
    situations: [
      {
        number: 11,
        text: 'Sie lieben Krimis und möchten daher einer Krimiautorin beim Vorlesen zuhören.',
        solution: '3',
        explanationDe: 'Anzeige 3 kündigt eine Lesung der bekannten deutschen Krimiautorin Ingrid Noll in der Jäggi Buchhandlung an.',
        explanationAr: 'الإعلان 3 يعلن عن أمسية قراءة لكاتبة الروايات البوليسية الشهيرة إنغريد نول.',
      },
      {
        number: 12,
        text: 'Ihr Bekannter würde gerne am Wochenende ein Boot mieten.',
        solution: 'X',
        explanationDe: 'Keine passende Anzeige (X): Anzeige 9 bietet nur organisierte Flussfahrten auf einem Ausflugsschiff an, keinen Bootsverleih.',
        explanationAr: 'لا يوجد إعلان مناسب (X): الإعلان 9 يقدم رحلات نهرية منظمة بسفينة وليس استئجار قارب خاص.',
      },
      {
        number: 13,
        text: 'Sie möchten sich in einem Hotel in den Bergen erholen und mit dem Zug anreisen.',
        solution: '12',
        explanationDe: 'Anzeige 12 (Naturfreunde-Hotel Zermatt) wirbt mit „Erholung pur in den Bergen“ und „eigenem Bahnanschluss“.',
        explanationAr: 'الإعلان 12 (فندق Naturfreunde في زيرمات) يقع في الجبال للاستجمام ولديه محطة/ربط مباشر بالقطار.',
      },
      {
        number: 14,
        text: 'Sie möchten sich eine Märchenvorstellung im Theater ansehen.',
        solution: '8',
        explanationDe: 'Anzeige 8 zeigt das bekannte Märchen „Aschenputtel“ live auf der Bühne in der Theaterhalle Bern.',
        explanationAr: 'الإعلان 8 يعرض قصة سندريلا (Aschenputtel) الخيالية على خشبة المسرح في برن.',
      },
      {
        number: 15,
        text: 'Ihre Freundin sucht ein angenehmes Hotel, in dem man auch Sport treiben kann.',
        solution: '2',
        explanationDe: 'Anzeige 2 (Sarazena Zermatt) ist ein gemütliches Ferienhotel mit Fitnessraum, Tennishalle und Schwimmbad.',
        explanationAr: 'الإعلان 2 فندق مريح يحتوي على صالة لياقة بدنية وصالة تنس ومسبح لممارسة الرياضة.',
      },
      {
        number: 16,
        text: 'Am Sonntag wollen Sie einen kleinen Ausflug mit Kindern machen. Die Kinder mögen Tiere.',
        solution: '5',
        explanationDe: 'Anzeige 5 (Tierpark Goldau) hat 365 Tage im Jahr geöffnet (also auch sonntags) und bietet Freilaufzone und Abenteuerspielplatz.',
        explanationAr: 'الإعلان 5 (حديقة حيوانات Goldau) مفتوحة 365 يوماً في السنة وتضم منطقة حيوانات حرة وملعب مغامرات للأطفال.',
      },
      {
        number: 17,
        text: 'Ihre Bekannten möchten gerne im Mai eine Schiffsfahrt machen.',
        solution: '9',
        explanationDe: 'Anzeige 9 (Viking-Tours) bietet tägliche Flussfahrten per Schiff auf der Aare von Mai bis September an.',
        explanationAr: 'الإعلان 9 يقدم رحلات يومية بالسفينة على نهر آره من شهر مايو حتى سبتمبر.',
      },
      {
        number: 18,
        text: 'Sie möchten gerne am Wochenende tanzen gehen und suchen eine tolle Disco.',
        solution: 'X',
        explanationDe: 'Keine passende Anzeige (X): Anzeige 11 ist eine Tanzschule für zeitgenössischen Tanz und Ballett, keine Disco.',
        explanationAr: 'لا يوجد إعلان مناسب (X): الإعلان 11 مدرسة لتعليم الباليه والرقص المعاصر وليس ديسكو.',
      },
      {
        number: 19,
        text: 'Der kleine Sohn von Freunden ist begeistert von der Eisenbahn. Sie möchten am Wochenende mit ihm etwas Interessantes machen.',
        solution: '6',
        explanationDe: 'Anzeige 6 (Bahnmuseum Worb) zeigt historische Lokomotiven und Waggons mit Führungen für Kinder jeden Samstag und Sonntag.',
        explanationAr: 'الإعلان 6 (متحف السكك الحديدية) يعرض قاطرات تاريخية مع جولات للأطفال كل سبت وأحد.',
      },
      {
        number: 20,
        text: 'Sie möchten im August eine Woche in den Bergen wandern und brauchen eine erfahrene Person, die mit Ihnen geht.',
        solution: '7',
        explanationDe: 'Anzeige 7 bietet vom 18.–25. August (1 Woche) Wanderungen im Wallis mit geprüften Bergführern an.',
        explanationAr: 'الإعلان 7 يقدم أسبوع مشي في الجبال من 18 إلى 25 أغسطس بصحبة مرشدين جبليين معتمدين.',
      },
    ],
  },

  // =========================================================================
  // 07 · ANDREAS 2 · MOD (PDF S. 15–16 | Lösung S. 45: 6, 11, 2, 9, 5, 12, X, X, 4, 10)
  // =========================================================================
  {
    id: 'b1-lesen-teil3-07-andreas-2-mod',
    exerciseNumber: 7,
    code: 'B1-L3-07',
    title: '07 · Andreas 2 · MOD',
    shortName: 'Andreas 2 · MOD',
    themeSummary: 'Kochen, Umzug, Nachhilfe, Blumen, Möbel & Reisemobile',
    isModifiedVersion: true,
    isFreeForGuests: false,
    recommendedMinutes: 20,
    ads: [
      {
        number: '1',
        title: 'PLANA BADELAND – Mehr Bad für weniger Geld!',
        body: 'Über 100 Badideen auf 1000 qm Ausstellungsfläche. Mo–Sa 10.00–19.00 Uhr, So 10.00–14.00 Uhr. Hanauer Straße 56, 69720 Frankfurt, Tel: 069/1431 49-0. Achtung: Unser PLANA Küchenland ist derzeit wegen Umbaus geschlossen!',
      },
      {
        number: '2',
        title: 'Lernstudio Barbarossa – NACHHILFE & HAUSAUFGABENBETREUUNG',
        body: 'Von der Grundschule bis zum Abitur – kostenloser Probeunterricht. Wolfsschlucht 19 (Eingang Theaterstraße), Tel: 0561/76679 94. Beratung Mo–Do 9–12 und 14–19 Uhr, Freitag 14–19 Uhr.',
      },
      {
        number: '3',
        title: 'NAKORN Thai Restaurant – 7 Jahre Original Thailändische Küche',
        body: '20 % Rabatt bei Barzahlung. Jeden Sonntag Brunch pro Person nur Euro 9.–. Wilhelmshöher Allee 42, Kassel, Tel (0561) 10 49 28. Dienstag–Sonntag 12.00–22.00 Uhr geöffnet.',
      },
      {
        number: '4',
        title: 'Sopha’s Thai-Gourmet – Kassels exotischer Partyservice',
        body: 'Ab 10 Menüs Lieferung in beheizten Silber-Woks, Catering und Fingerfood. Wir kochen auch bei Ihnen unsere original Thai-Gerichte! Tel: 0561/802971, www.thai-partyservice.de.',
      },
      {
        number: '5',
        title: 'BUGA – Bundesgartenschau',
        body: 'Vom 28.4. bis 9.10. sind die Pforten der Bundesgartenschau geöffnet. 200 Hektar Landschaftspark und ca. 2 Millionen Blumen sowie Ausstellungshallen, z. B. das Orchideen-Haus. Geöffnet tägl. 9.00–20.00 Uhr. www.buga.de.',
      },
      {
        number: '6',
        title: 'VHS Wuppertal – Exotische Pfannengerichte auf Thailändische Art',
        body: 'Mit feurigen Gewürzen und erntefrischem Gemüse kochen wir Gerichte, die schnell zubereitet und preiswert sind: Thai-Gemüsepfanne, Weizen-Curry mit Bananen, Blumenkohl- und Pilzpfanne auf thailändische Art. Freitagsseminar mit Andrea Passenberg, 17.00–21.00 Uhr, 18,50 Euro. Tel: 06715-212 64 20.',
      },
      {
        number: '7',
        title: 'Mathematikum Gießen – Kindervortrag (8–12 Jahre)',
        body: 'An einem Samstag im Monat hält Prof. Beutelspacher einen speziellen Vortrag für Kinder über Geheimcodes, Zauber der Zahlen, Licht und Schatten sowie optische Täuschungen. www.mathematikum.de.',
      },
      {
        number: '8',
        title: 'VHS Wuppertal-Süd – Blumenzauber Samstagswerkstatt',
        body: 'Sa 16.10., 10.00–18.00 Uhr. Mit Blumen, Blättern und Früchten lernen Sie, Ihren persönlichen Blumenschmuck herzustellen. Max-Reinhardt-Weg 29, Wuppertal.',
      },
      {
        number: '9',
        title: 'Viehmann – Ihr Partner für moderne Floristik & Lieferservice',
        body: 'Blumen, Pflanzen, Sträuße, Rosen in allen Farben, Hochzeitsschmuck, Büro-, Messe- und Ausstellungsdekoration. Lieferservice! Floristikfachgeschäft Wartekuppe 3, Frankfurt, Tel. 0696-41 2404.',
      },
      {
        number: '10',
        title: 'KUNO’S Mobile Freizeit – Reisemobile & Wohnwagen',
        body: 'Reisemobile vom Kleinwohnwagen bis zur Luxusausführung, Zubehör, alles auf über 3000 qm Ausstellungsgelände. Fachmännische Beratung. Frühlingsfest am 22./23.3., 34295 Edermünde/Holzhausen, Tel: 05665/68 46.',
      },
      {
        number: '11',
        title: 'HARTMANN & SCHRÖDER – Umzug & Transporter-Verleih',
        body: 'Zuverlässig und kompetent: Transporter-/Minibus-Verleih für Ihren Umzug. Zusätzliches Angebot: 2 starke Männer plus Lkw 48.– Euro/Stunde, jeder weitere Mann 29.– Euro/Stunde. Bad Vilbeler Str. 83–85, Kassel, Tel: 0561/8 4701.',
      },
      {
        number: '12',
        title: 'MÖBELZENTRUM OBERWESER – WIR ZIEHEN UM!',
        body: 'Profitieren Sie jetzt von unseren Angeboten! Traumhafte Möbel und Accessoires: Porzellan, Lampen, Geschirr, Keramik, handgewebte Teppiche, Tisch- und Bettwäsche. 34359 Reinhardshagen, Tel. 05544/3 07.',
      },
    ],
    situations: [
      {
        number: 11,
        text: 'Sie mögen thailändisches Essen und möchten lernen, einige Speisen selbst zu kochen.',
        solution: '6',
        explanationDe: 'Anzeige 6 (VHS Wuppertal) ist ein Kochkurs für thailändische Pfannengerichte und Curry.',
        explanationAr: 'الإعلان 6 دورة طبخ في معهد VHS لتعلم إعداد أطباق تايلاندية بنفسك.',
      },
      {
        number: 12,
        text: 'Sie müssen umziehen und brauchen jemanden, der Ihnen hilft.',
        solution: '11',
        explanationDe: 'Anzeige 11 (Hartmann & Schröder) bietet Umzugshilfe an: 2 starke Männer plus Lkw für 48 €/Stunde.',
        explanationAr: 'الإعلان 11 يقدم شاحنة ورجلين قويين للمساعدة في نقل الأثاث (Umzug).',
      },
      {
        number: 13,
        text: 'Ihr Kind hat in Mathematik schlechte Noten bekommen und braucht Nachhilfe.',
        solution: '2',
        explanationDe: 'Anzeige 2 (Lernstudio Barbarossa) bietet Nachhilfe und Hausaufgabenbetreuung von der Grundschule bis zum Abitur.',
        explanationAr: 'الإعلان 2 يقدم دروس تقوية ومساعدة في الواجبات المدرسية من الابتدائية حتى الثانوية.',
      },
      {
        number: 14,
        text: 'Ihre Freundin hat Geburtstag. Sie möchten ihr einen Blumenstrauß schicken lassen.',
        solution: '9',
        explanationDe: 'Anzeige 9 (Floristik Viehmann) bietet Blumensträuße und Rosen inklusive Lieferservice an.',
        explanationAr: 'الإعلان 9 محل زهور يقدم باقات ورد مع خدمة توصيل (Lieferservice).',
      },
      {
        number: 15,
        text: 'Am Samstag wollen Sie mit Ihrer Tante eine Blumenausstellung besuchen.',
        solution: '5',
        explanationDe: 'Anzeige 5 (BUGA – Bundesgartenschau) ist täglich geöffnet und zeigt ca. 2 Millionen Blumen sowie Ausstellungshallen.',
        explanationAr: 'الإعلان 5 معرض البستنة والزهور (BUGA) مفتوح يومياً ويعرض قرابة مليوني زهرة وصالات عرض.',
      },
      {
        number: 16,
        text: 'Ihr Kollege heiratet. Sie möchten ihm etwas für die Küche schenken.',
        solution: '12',
        explanationDe: 'Anzeige 12 (Möbelzentrum Oberweser) bietet Porzellan, Geschirr und Keramik an; Anzeige 1 (PLANA Küchenland) ist dagegen geschlossen!',
        explanationAr: 'الإعلان 12 يعرض الخزف وأدوات المائدة والسيراميك (بينما قسم المطابخ في الإعلان 1 مغلق).',
      },
      {
        number: 17,
        text: 'Sie wollen für eine Hochzeit einen Luxuswagen mieten.',
        solution: 'X',
        explanationDe: 'Keine passende Anzeige (X): Anzeige 10 betrifft nur Wohnwagen/Reisemobile, Anzeige 11 nur Transporter für Umzüge.',
        explanationAr: 'لا يوجد إعلان مناسب (X): لا يوجد تأجير سيارات فاخرة لحفلات الزفاف (الإعلان 10 للكارافانات فقط).',
      },
      {
        number: 18,
        text: 'Am nächsten Montag möchten Sie mit Ihren Freunden thailändisch essen gehen.',
        solution: 'X',
        explanationDe: 'Keine passende Anzeige (X): Das Nakorn Thai Restaurant (Anzeige 3) ist nur Dienstag bis Sonntag geöffnet – montags geschlossen!',
        explanationAr: 'لا يوجد إعلان مناسب (X): المطعم التايلاندي في الإعلان 3 مفتوح من الثلاثاء إلى الأحد فقط (مغلق يوم الاثنين).',
      },
      {
        number: 19,
        text: 'Für Ihre Geburtstagsfeier suchen Sie jemanden, der bei Ihnen zu Hause kocht.',
        solution: '4',
        explanationDe: 'Anzeige 4 (Sopha’s Thai-Gourmet) bietet ausdrücklich an: „Wir kochen auch bei Ihnen unsere original Thai-Gerichte!“',
        explanationAr: 'الإعلان 4 يذكر صراحةً: "نطبخ أيضاً في منزلكم أطباقنا التايلاندية الأصلية".',
      },
      {
        number: 20,
        text: 'Sie wollen sich über Wohnwagen informieren.',
        solution: '10',
        explanationDe: 'Anzeige 10 (Kuno’s Mobile Freizeit) zeigt Reisemobile vom Kleinwohnwagen bis zur Luxusausführung mit fachmännischer Beratung.',
        explanationAr: 'الإعلان 10 معرض متخصص في الكارافانات والبيوت المتنقلة مع استشارة مهنية.',
      },
    ],
  },
];
