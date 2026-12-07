import type {
  LiveExamProvider,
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

interface BasicScenarioSeed {
  id: string;
  wordCardTopic: string;
  theme: string;
  senderName: string;
  receiverName: string;
  city: string;
  place: string;
  dateTime: string;
  priceOrInfo: string;
  emailSubject: string;
  emailBodyA1: string;
  emailBodyA2: string;
  chatText: string;
  signTitle: string;
  signText: string;
  factTrue: string;
  factTrue2: string;
  factFalse: string;
  factFalseReason: string;
  announcementType: 'Bahnhof-Durchsage' | 'Supermarkt-Durchsage' | 'Arztpraxis-Ansage' | 'Alltagsdialog';
  announcementSpeaker: string;
  announcementLine1: string;
  announcementLine2: string;
  announcementQuestion: string;
  announcementCorrect: string;
  announcementWrong1: string;
  announcementWrong2: string;
  formTitle: string;
  formFields: readonly string[];
  inviteOrCancelPrompt: string;
  inviteOrCancelAr: string;
  modelEmailA1: string;
  modelEmailA2: string;
  wordCards: readonly [string, string, string, string];
  speakingSampleA: string;
  speakingSampleB: string;
  planTaskDe: string;
  planTaskAr: string;
}

const BASIC_EXPANSION_SCENARIOS: readonly BasicScenarioSeed[] = [
  {
    id: 'eb01',
    wordCardTopic: 'Einkaufen',
    theme: 'Einkaufen im Supermarkt & Wochenmarkt',
    senderName: 'Lina',
    receiverName: 'Omar',
    city: 'Köln',
    place: 'Supermarkt Marktfrisch',
    dateTime: 'Samstag, 09:30 Uhr',
    priceOrInfo: 'Äpfel 1,99 €/kg · Brot 2,40 €',
    emailSubject: 'Einkauf für Samstag',
    emailBodyA1: 'Hallo Omar, am Samstag kochen wir zusammen. Kannst du bitte Brot, Milch und sechs Äpfel kaufen? Der Supermarkt Marktfrisch öffnet schon um 7 Uhr. Wir treffen uns um 11 Uhr bei mir. Bis bald, Lina.',
    emailBodyA2: 'Lieber Omar, ich bereite für Samstag ein großes Mittagessen vor. Könntest du auf dem Rückweg vom Wochenmarkt frisches Brot, Käse und zwei Kilo Äpfel mitbringen? Wenn du willst, gehen wir vorher um 9:30 Uhr gemeinsam einkaufen und teilen die Kosten. Viele Grüße, Lina.',
    chatText: 'WhatsApp von Lina (08:45): Hey! Vergiss bitte die Einkaufstasche nicht. Bei Marktfrisch sind heute Erdbeeren im Angebot (1,99 €). Ich bin an Kasse 2!',
    signTitle: 'Supermarkt Marktfrisch · Öffnungszeiten',
    signText: 'Montag bis Samstag: 07:00 – 21:00 Uhr. Frisches Brot aus der Bäckerei ab 07:30 Uhr. Kartenzahlung ab 1 Euro möglich.',
    factTrue: 'Der Supermarkt Marktfrisch ist am Samstag ab 7 Uhr geöffnet.',
    factTrue2: 'Lina möchte am Samstag zusammen mit Omar kochen.',
    factFalse: 'Im Supermarkt kann man nur mit Bargeld bezahlen.',
    factFalseReason: 'Auf dem Schild steht, dass Kartenzahlung bereits ab 1 Euro möglich ist.',
    announcementType: 'Supermarkt-Durchsage',
    announcementSpeaker: 'Supermarkt-Durchsage',
    announcementLine1: 'Liebe Kundinnen und Kunden, heute gibt es frische Brötchen und Äpfel aus der Region im Sonderangebot an Stand 3.',
    announcementLine2: 'Bitte beachten Sie: Wir öffnen für Sie jetzt auch Kasse 4. Unser Markt schließt heute Abend um 21 Uhr.',
    announcementQuestion: 'Welche Kasse wird zusätzlich geöffnet?',
    announcementCorrect: 'Kasse 4',
    announcementWrong1: 'Kasse 1',
    announcementWrong2: 'Kasse 6',
    formTitle: 'Kundenkarte · Supermarkt Marktfrisch',
    formFields: ['Vor- und Nachname', 'Wohnort & Postleitzahl', 'E-Mail-Adresse', 'Lieblingsfiliale', 'Datum & Unterschrift'],
    inviteOrCancelPrompt: 'Einladung zum gemeinsamen Einkaufen & Kochen: Schreiben Sie Ihrer Freundin eine kurze E-Mail (wann treffen, was einkaufen, was sie mitbringen soll).',
    inviteOrCancelAr: 'اكتب بريداً إلكترونياً قصيراً لصديقتك تدعوها فيه للتسوق والطبخ معاً (متى تلتقيان، ماذا تشتريان، وماذا تحضر معها).',
    modelEmailA1: 'Liebe Sara,\nam Samstag möchte ich zusammen kochen. Hast du um 10 Uhr Zeit? Wir können zuerst im Supermarkt Gemüse und Brot kaufen. Bitte bring ein Getränk mit.\nViele Grüße\nAmine',
    modelEmailA2: 'Liebe Sara,\nich möchte dich am Samstag herzlich zum gemeinsamen Kochen einladen. Wir könnten uns um 9:30 Uhr vor dem Supermarkt Marktfrisch treffen und frische Zutaten einkaufen. Schreib mir bitte kurz, ob du Zeit hast und ob du ein Dessert mitbringen möchtest.\nHerzliche Grüße\nAmine',
    wordCards: ['Obst', 'Preis', 'Kasse', 'Öffnungszeiten'],
    speakingSampleA: 'Wo kaufst du am liebsten Obst und Gemüse ein?',
    speakingSampleB: 'Ich kaufe meistens samstags auf dem Wochenmarkt ein, weil dort alles frisch und günstig ist.',
    planTaskDe: 'Planen Sie gemeinsam den Einkauf für eine kleine Geburtstagsfeier am Wochenende.',
    planTaskAr: 'خططا معاً للتسوق لحفلة عيد ميلاد صغيرة في نهاية الأسبوع.',
  },
  {
    id: 'eb02',
    wordCardTopic: 'Familie',
    theme: 'Familienfest & Einladung zum Sonntag',
    senderName: 'Tante Miriam',
    receiverName: 'Youssef',
    city: 'Hannover',
    place: 'Garten in der Lindenstraße 14',
    dateTime: 'Sonntag, 14:00 Uhr',
    priceOrInfo: 'Kuchen und Tee sind vorbereitet',
    emailSubject: 'Einladung zum Familiennachmittag',
    emailBodyA1: 'Lieber Youssef, am Sonntag feiern wir Omas Geburtstag um 14 Uhr in unserem Garten. Alle Geschwister und Kinder kommen. Du brauchst keinen Kuchen mitzubringen, alles ist fertig. Liebe Grüße, Tante Miriam.',
    emailBodyA2: 'Lieber Youssef, am kommenden Sonntag möchten wir den 70. Geburtstag unserer Großmutter im Garten feiern. Ab 14 Uhr gibt es Kaffee und Kuchen, später grillen wir gemeinsam. Sag uns bitte bis Freitag Bescheid, ob deine Schwester auch mitkommt. Herzliche Grüße, Miriam.',
    chatText: 'SMS von Bruder Karim (11:20): Hallo Youssef! Ich hole dich am Sonntag um 13:30 Uhr mit dem Auto ab. Vergiss das Geschenk für Oma nicht!',
    signTitle: 'Familienzentrum Hannover',
    signText: 'Eltern-Kind-Treff jeden Dienstag und Donnerstag von 15:00 bis 17:30 Uhr. Eintritt frei, Anmeldung nicht nötig.',
    factTrue: 'Die Familienfeier beginnt am Sonntag um 14 Uhr im Garten.',
    factTrue2: 'Karim holt Youssef mit dem Auto ab.',
    factFalse: 'Youssef muss zwei große Kuchen für die Feier backen.',
    factFalseReason: 'Tante Miriam schreibt ausdrücklich, dass Kuchen bereits vorbereitet ist.',
    announcementType: 'Alltagsdialog',
    announcementSpeaker: 'Mutter',
    announcementLine1: 'Hallo Youssef, wir treffen uns am Sonntag schon um 13:45 Uhr bei Oma, damit wir den Tisch im Garten decken können.',
    announcementLine2: 'Onkel Tariq bringt die Blumen mit und deine Schwester macht den Obstsalat.',
    announcementQuestion: 'Was bringt Onkel Tariq zur Feier mit?',
    announcementCorrect: 'Blumen',
    announcementWrong1: 'Kaffee',
    announcementWrong2: 'Getränke',
    formTitle: 'Anmeldung · Familien-Ausflug im Stadtteil',
    formFields: ['Familienname', 'Anzahl Erwachsene', 'Anzahl Kinder', 'Telefonnummer', 'Vegetarisches Essen (Ja/Nein)'],
    inviteOrCancelPrompt: 'Einladung zum Familienessen: Laden Sie Ihren Onkel per E-Mail zum Abendessen am Sonntag ein (Uhrzeit, Adresse, Bitte um Rückmeldung).',
    inviteOrCancelAr: 'أرسل دعوة قصيرة لعمك عبر البريد الإلكتروني لحضور عشاء عائلي يوم الأحد (الوقت، العنوان، وطلب الرد).',
    modelEmailA1: 'Lieber Onkel,\nam Sonntag machen wir ein Familienessen bei uns. Es beginnt um 18 Uhr in der Hauptstraße 8. Kommst du auch? Bitte ruf mich kurz an.\nLiebe Grüße\nYoussef',
    modelEmailA2: 'Lieber Onkel,\nwir möchten dich und deine Familie am Sonntag um 18 Uhr herzlich zum Abendessen in unsere neue Wohnung in der Hauptstraße 8 einladen. Meine Mutter kocht dein Lieblingsgericht. Bitte gib uns bis Freitag kurz Bescheid, ob ihr kommen könnt.\nHerzliche Grüße\nYoussef',
    wordCards: ['Geschwister', 'Wochenende', 'Geburtstag', 'Besuch'],
    speakingSampleA: 'Wie oft besuchst du deine Familie am Wochenende?',
    speakingSampleB: 'Ich besuche meine Eltern fast jeden Sonntag und wir trinken zusammen Tee.',
    planTaskDe: 'Planen Sie gemeinsam ein kleines Familienpicknick im Park am Sonntagnachmittag.',
    planTaskAr: 'خططا معاً لنزهة عائلية صغيرة في الحديقة بعد ظهر يوم الأحد.',
  },
  {
    id: 'eb03',
    wordCardTopic: 'Freizeit',
    theme: 'Freizeit, Sportverein & Kinoabend',
    senderName: 'Jonas',
    receiverName: 'Salma',
    city: 'Leipzig',
    place: 'Kino Passage & Stadtpark',
    dateTime: 'Freitag, 19:15 Uhr',
    priceOrInfo: 'Kinokarte 9,50 € (Studenten 7 €)',
    emailSubject: 'Kino am Freitagabend?',
    emailBodyA1: 'Hallo Salma, am Freitag läuft ein neuer Film im Kino Passage um 19:15 Uhr. Möchtest du mitkommen? Die Karte kostet für Schüler nur 7 Euro. Treffpunkt ist um 18:45 Uhr vor dem Eingang. Gruß, Jonas.',
    emailBodyA2: 'Hallo Salma, nach der langen Kurswoche hätte ich Lust auf einen entspannten Freitagabend. Im Kino Passage zeigen sie um 19:15 Uhr eine deutsche Komödie. Wenn du magst, essen wir vorher noch eine Kleinigkeit im Café nebenan. Schreib mir bitte bis Donnerstag! Jonas.',
    chatText: 'WhatsApp von Salma (16:10): Super Idee! Ich bringe meinen Schülerausweis mit, dann kostet das Ticket nur 7 €. Bis Freitag um 18:45 Uhr!',
    signTitle: 'Sportverein Leipzig-Mitte',
    signText: 'Schwimmen, Fußball und Yoga für Anfänger. Probetraining jeden Mittwoch ab 18:00 Uhr kostenlos. Bitte Sportschuhe mitbringen.',
    factTrue: 'Der Film im Kino Passage startet am Freitag um 19:15 Uhr.',
    factTrue2: 'Mit einem Schülerausweis kostet die Kinokarte 7 Euro.',
    factFalse: 'Das Probetraining im Sportverein kostet 25 Euro.',
    factFalseReason: 'Das Probetraining am Mittwoch ist kostenlos.',
    announcementType: 'Alltagsdialog',
    announcementSpeaker: 'Trainerin',
    announcementLine1: 'Guten Tag! Willkommen im Sportverein Leipzig-Mitte. Unser Anfänger-Kurs im Schwimmen findet immer montags und donnerstags um 18 Uhr statt.',
    announcementLine2: 'Für das erste Training brauchen Sie nur Badekleidung und ein Handtuch. Die Umkleiden sind links neben dem Eingang.',
    announcementQuestion: 'An welchen Tagen findet der Schwimmkurs statt?',
    announcementCorrect: 'Montags und donnerstags',
    announcementWrong1: 'Dienstags und freitags',
    announcementWrong2: 'Nur am Samstag',
    formTitle: 'Mitgliedsantrag · Sport- und Freizeitverein',
    formFields: ['Vorname & Nachname', 'Geburtsdatum', 'Gewünschte Sportart', 'E-Mail / Telefon', 'Kurszeit (Abend/Wochenende)'],
    inviteOrCancelPrompt: 'Absage-E-Mail: Ihr Freund hat Sie ins Kino eingeladen, aber Sie müssen absagen (Entschuldigung, Grund nennen, neuen Termin vorschlagen).',
    inviteOrCancelAr: 'اعتذار عن موعد: دعاك صديقك للسينما لكن عليك الاعتذار (اعتذر، اذكر السبب، واقترح موعداً جديداً).',
    modelEmailA1: 'Lieber Jonas,\nvielen Dank für deine Einladung ins Kino. Es tut mir leid, aber am Freitag kann ich nicht kommen. Ich habe noch viel Arbeit. Haben wir am Samstag Zeit?\nViele Grüße\nSalma',
    modelEmailA2: 'Lieber Jonas,\ndanke für deine nette Einladung ins Kino Passage! Leider muss ich für Freitagabend absagen, weil meine Tante überraschend zu Besuch kommt. Hättest du stattdessen am Sonntagnachmittag Zeit? Dann lade ich dich vorher auf einen Kaffee ein.\nLiebe Grüße\nSalma',
    wordCards: ['Sport', 'Kino', 'Hobby', 'Musik'],
    speakingSampleA: 'Was machst du am liebsten in deiner Freizeit nach dem Deutschkurs?',
    speakingSampleB: 'Ich gehe dreimal pro Woche joggen und höre abends gern deutsche Podcasts.',
    planTaskDe: 'Planen Sie gemeinsam einen freien Samstagnachmittag (Sport, Kino oder Café).',
    planTaskAr: 'خططا معاً لقضاء بعد ظهر يوم السبت (رياضة، سينما أو مقهى).',
  },
  {
    id: 'eb04',
    wordCardTopic: 'Arztbesuch',
    theme: 'Arzttermin, Apotheke & Krankmeldung',
    senderName: 'Praxis Dr. Weber',
    receiverName: 'Herr Benali',
    city: 'Stuttgart',
    place: 'Hausarztpraxis am Marienplatz',
    dateTime: 'Dienstag, 10:15 Uhr',
    priceOrInfo: 'Gesundheitskarte bitte mitbringen',
    emailSubject: 'Bestätigung Ihres Arzttermins',
    emailBodyA1: 'Sehr geehrter Herr Benali, Ihr Termin bei Dr. Weber ist am Dienstag um 10:15 Uhr. Bitte kommen Sie 10 Minuten früher und bringen Sie Ihre Krankenkassenkarte mit. Bei Absage rufen Sie bitte einen Tag vorher an. Praxis Dr. Weber.',
    emailBodyA2: 'Sehr geehrter Herr Benali, wir bestätigen Ihren Untersuchungstermin am Dienstag um 10:15 Uhr in unserer Praxis am Marienplatz. Bitte bringen Sie Ihre elektronische Gesundheitskarte sowie eine Liste Ihrer aktuellen Medikamente mit. Sollten Sie verhindert sein, informieren Sie uns bitte 24 Stunden vorher.',
    chatText: 'SMS an Sprachschule (07:50): Guten Morgen Frau Klein, ich habe leider Fieber und gehe heute um 10 Uhr zum Arzt. Ich komme heute nicht in den Deutschkurs. Grüße, Karim.',
    signTitle: 'Sonnen-Apotheke · Notdienst',
    signText: 'Geöffnet Mo–Fr 08:00–18:30 Uhr, Samstag 08:30–13:00 Uhr. Nacht- und Sonntagsnotdienst am Schalter rechts klingeln.',
    factTrue: 'Herr Benali soll seine Krankenkassenkarte zum Termin mitbringen.',
    factTrue2: 'Die Praxis bittet Patienten, 10 Minuten früher zu erscheinen.',
    factFalse: 'Die Sonnen-Apotheke ist am Samstag den ganzen Tag bis 20 Uhr geöffnet.',
    factFalseReason: 'Am Samstag schließt die Apotheke bereits um 13:00 Uhr.',
    announcementType: 'Arztpraxis-Ansage',
    announcementSpeaker: 'Telefonansage Praxis Dr. Weber',
    announcementLine1: 'Guten Tag, Sie sind verbunden mit der Hausarztpraxis Dr. Weber. Unsere Sprechstunde ist Montag bis Freitag von 8 bis 12 Uhr sowie donnerstags von 15 bis 18 Uhr.',
    announcementLine2: 'Rezepte und Überweisungen können Sie ab 11 Uhr direkt an der Anmeldung abholen. In dringenden Notfällen wählen Sie bitte 116 117.',
    announcementQuestion: 'Wann hat die Praxis auch am Nachmittag geöffnet?',
    announcementCorrect: 'Am Donnerstag von 15 bis 18 Uhr',
    announcementWrong1: 'Am Dienstag von 14 bis 17 Uhr',
    announcementWrong2: 'Am Freitag bis 19 Uhr',
    formTitle: 'Patienten-Anmeldebogen · Hausarztpraxis',
    formFields: ['Nachname, Vorname', 'Geburtsdatum', 'Krankenkasse', 'Aktuelle Beschwerden', 'Telefonnummer für Rückrufe'],
    inviteOrCancelPrompt: 'Terminabsage / Verschiebung: Schreiben Sie Ihrer Arztpraxis eine kurze E-Mail, weil Sie Ihren Termin am Dienstag nicht wahrnehmen können (Grund + Bitte um neuen Termin).',
    inviteOrCancelAr: 'إلغاء أو تأجيل موعد طبي: اكتب بريداً قصيراً لعيادة الطبيب لأنك لا تستطيع الحضور يوم الثلاثاء (السبب + طلب موعد جديد).',
    modelEmailA1: 'Sehr geehrte Damen und Herren,\nich habe am Dienstag um 10:15 Uhr einen Termin bei Dr. Weber. Leider kann ich nicht kommen, weil ich arbeiten muss. Kann ich bitte am Donnerstag kommen?\nMit freundlichen Grüßen\nKarim Benali',
    modelEmailA2: 'Sehr geehrte Damen und Herren,\nleider muss ich meinen Termin bei Dr. Weber am Dienstag um 10:15 Uhr absagen, da ich unerwartet einen wichtigen Termin im Betrieb habe. Könnten Sie mir bitte einen neuen Termin am Donnerstagvormittag vorschlagen? Vielen Dank im Voraus.\nMit freundlichen Grüßen\nKarim Benali',
    wordCards: ['Termin', 'Apotheke', 'Fieber', 'Medikament'],
    speakingSampleA: 'Was machst du, wenn du im Winter eine starke Erkältung bekommst?',
    speakingSampleB: 'Ich trinke viel warmen Tee, bleibe im Bett und vereinbare bei Fieber sofort einen Termin beim Hausarzt.',
    planTaskDe: 'Eine Kurskollegin ist krank zu Hause. Planen Sie gemeinsam, wie Sie ihr helfen (Einkauf, Notizen vom Kurs).',
    planTaskAr: 'زميلة في الدورة مريضة في البيت. خططا معاً كيف تساعدانها (التسوق، ملاحظات الدرس).',
  },
  {
    id: 'eb05',
    wordCardTopic: 'Reisen',
    theme: 'Bahnreise, Bahnhof-Durchsage & Hotelbuchung',
    senderName: 'Hotel Alpenblick',
    receiverName: 'Frau Nadia',
    city: 'München',
    place: 'München Hauptbahnhof · Gleis 11',
    dateTime: 'Freitag, 08:25 Uhr',
    priceOrInfo: 'Einzelzimmer inkl. Frühstück 68 €/Nacht',
    emailSubject: 'Ihre Zimmerreservierung im Hotel Alpenblick',
    emailBodyA1: 'Sehr geehrte Frau Nadia, wir haben Ihr Einzelzimmer vom 12. bis 14. Mai reserviert. Das Frühstück ist von 7 bis 10 Uhr inklusive. Vom Hauptbahnhof fahren Sie nur 10 Minuten mit der U-Bahn. Herzlich willkommen!',
    emailBodyA2: 'Sehr geehrte Frau Nadia, vielen Dank für Ihre Buchung im Hotel Alpenblick. Ihr Zimmer steht am Anreisetag ab 14:00 Uhr für Sie bereit. Das Frühstücksbuffet ist im Preis von 68 Euro pro Nacht enthalten. Bei späterer Anreise nach 20 Uhr geben Sie uns bitte kurz Bescheid.',
    chatText: 'WhatsApp von Nadia (08:10): Bin schon am Hauptbahnhof! Mein Zug ICE 512 fährt heute leider von Gleis 14 statt Gleis 11. Ich komme gegen 12:30 Uhr in München an.',
    signTitle: 'DB Reisezentrum · Servicezeiten',
    signText: 'Fahrkarten & Beratung: Täglich 06:30 – 21:00 Uhr. Fahrkartenautomaten rund um die Uhr in der Haupthalle.',
    factTrue: 'Im Hotel Alpenblick ist das Frühstück im Zimmerpreis enthalten.',
    factTrue2: 'Der ICE 512 fährt heute von einem anderen Gleis ab.',
    factFalse: 'Man kann erst ab 18 Uhr im Hotel einchecken.',
    factFalseReason: 'Das Zimmer steht bereits ab 14:00 Uhr bereit.',
    announcementType: 'Bahnhof-Durchsage',
    announcementSpeaker: 'Bahnhof-Durchsage',
    announcementLine1: 'Achtung am Gleis 11! Der ICE 512 nach München Hauptbahnhof, planmäßige Abfahrt 8 Uhr 25, hat heute eine Gleisänderung.',
    announcementLine2: 'Bitte gehen Sie zu Gleis 14. Der Zug fährt pünktlich um 8 Uhr 25 von Gleis 14 ab. Wir bitten um Entschuldigung.',
    announcementQuestion: 'Von welchem Gleis fährt der ICE 512 heute ab?',
    announcementCorrect: 'Von Gleis 14',
    announcementWrong1: 'Von Gleis 11',
    announcementWrong2: 'Von Gleis 4',
    formTitle: 'Hotel-Anmeldeschein · Check-in',
    formFields: ['Vor- und Nachname', 'Anreisedatum & Abreisedatum', 'Heimatadresse', 'Pass- oder Ausweisnummer', 'Frühstück gewünscht (Ja/Nein)'],
    inviteOrCancelPrompt: 'Reise-Information: Schreiben Sie einem Freund eine E-Mail über Ihren Besuch am Wochenende (Ankunftszeit am Bahnhof, Gleis/Zugnummer, Bitte ums Abholen).',
    inviteOrCancelAr: 'معلومات السفر: اكتب بريداً لصديقك حول زيارتك في نهاية الأسبوع (وقت الوصول للمحطة، رقم القطار، وطلب استقبالك).',
    modelEmailA1: 'Lieber Tariq,\nam Freitag komme ich nach München! Mein Zug ICE 512 kommt um 12:30 Uhr am Hauptbahnhof an. Kannst du mich bitte abholen? Ich freue mich sehr.\nBis Freitag\nNadia',
    modelEmailA2: 'Lieber Tariq,\nich freue mich schon sehr auf unser Wochenende in München! Ich habe heute meine Fahrkarte gebucht: Mein Zug ICE 512 kommt am Freitag um 12:30 Uhr am Hauptbahnhof an. Hättest du Zeit, mich am Haupteingang abzuholen? Falls nicht, fahre ich direkt mit der U-Bahn zu dir.\nLiebe Grüße\nNadia',
    wordCards: ['Bahnhof', 'Fahrkarte', 'Hotel', 'Koffer'],
    speakingSampleA: 'Reist du lieber mit dem Zug oder mit dem Flugzeug?',
    speakingSampleB: 'Innerhalb von Deutschland reise ich lieber mit dem Zug, weil man direkt im Stadtzentrum ankommt.',
    planTaskDe: 'Planen Sie gemeinsam einen Tagesausflug mit dem Zug in eine andere Stadt.',
    planTaskAr: 'خططا معاً لرحلة يوم واحد بالقطار إلى مدينة أخرى.',
  },
  {
    id: 'eb06',
    wordCardTopic: 'Wohnen',
    theme: 'Wohnungssuche, Umzug & Hausordnung',
    senderName: 'Herr Schneider (Vermieter)',
    receiverName: 'Amine',
    city: 'Dortmund',
    place: 'Gartenstraße 22, 2. Stock',
    dateTime: 'Mittwoch, 17:00 Uhr',
    priceOrInfo: 'Warmmiete 620 € · 2 Zimmer, 48 m²',
    emailSubject: 'Besichtigung der 2-Zimmer-Wohnung',
    emailBodyA1: 'Hallo Herr Amine, Sie können die Wohnung in der Gartenstraße 22 am Mittwoch um 17 Uhr ansehen. Die Wohnung hat 2 Zimmer und einen Balkon. Bitte bringen Sie Ihren Ausweis mit. Mit freundlichen Grüßen, Schneider.',
    emailBodyA2: 'Sehr geehrter Herr Amine, vielen Dank für Ihr Interesse an unserer hellen 2-Zimmer-Wohnung. Der Besichtigungstermin findet am Mittwoch um 17:00 Uhr statt. Bitte klingeln Sie im 2. Stock bei „Schneider“ und bringen Sie Ihren Ausweis sowie eine Einkommensbescheinigung mit.',
    chatText: 'WhatsApp von Amine (17:40): Gute Nachrichten! Die Wohnung in der Gartenstraße ist super hell und ruhig. Ich ziehe nächsten Monat ein — hilfst du mir beim Umzug?',
    signTitle: 'Hausordnung · Gartenstraße 22',
    signText: 'Nachtruhe täglich von 22:00 bis 06:00 Uhr. Fahrräder bitte nur im Fahrradkeller abstellen, nicht im Treppenhaus.',
    factTrue: 'Die Wohnungsbesichtigung ist am Mittwoch um 17 Uhr.',
    factTrue2: 'Die Wohnung liegt im zweiten Stock und hat einen Balkon.',
    factFalse: 'Bewohner dürfen ihre Fahrräder im Treppenhaus abstellen.',
    factFalseReason: 'Laut Hausordnung gehören Fahrräder ausschließlich in den Fahrradkeller.',
    announcementType: 'Alltagsdialog',
    announcementSpeaker: 'Nachbarin Frau Braun',
    announcementLine1: 'Herzlich willkommen im Haus! Ich bin Frau Braun aus dem ersten Stock. Wenn Sie Hilfe mit der Mülltrennung brauchen, fragen Sie mich einfach.',
    announcementLine2: 'Die blaue Tonne im Hof ist für Papier, die gelbe für Verpackungen. Und am Samstagvormittag wird das Treppenhaus gereinigt.',
    announcementQuestion: 'Welche Farbe hat die Tonne für Papier?',
    announcementCorrect: 'Blau',
    announcementWrong1: 'Gelb',
    announcementWrong2: 'Braun',
    formTitle: 'Mietinteressenten-Formular · Wohnungsbesichtigung',
    formFields: ['Vor- und Nachname', 'Aktuelle Adresse', 'Beruf / Ausbildung', 'Gewünschtes Einzugsdatum', 'Haustiere (Ja/Nein)'],
    inviteOrCancelPrompt: 'Einladung zur Einweihungsparty: Sie haben eine neue Wohnung und laden Ihre Freunde am Samstag ein (Adresse, Uhrzeit, was es zu essen gibt).',
    inviteOrCancelAr: 'دعوة لحفلة الانتقال لشقة جديدة: ادعُ أصدقاءك يوم السبت (العنوان، الوقت، وماذا سيُقدم من طعام).',
    modelEmailA1: 'Hallo Freunde,\nich habe eine neue Wohnung in der Gartenstraße 22! Am Samstag um 16 Uhr mache ich eine kleine Party. Es gibt Pizza und Saft. Kommt ihr auch?\nLiebe Grüße\nAmine',
    modelEmailA2: 'Liebe Freunde,\nendlich bin ich in meine neue Wohnung in der Gartenstraße 22 eingezogen! Das möchte ich am Samstag ab 16:00 Uhr mit euch feiern. Für Snacks und Getränke ist gesorgt — ihr braucht nur gute Laune mitzubringen. Schreibt mir bitte kurz, ob ihr kommt.\nHerzliche Grüße\nAmine',
    wordCards: ['Wohnung', 'Miete', 'Balkon', 'Nachbarn'],
    speakingSampleA: 'Was ist dir bei einer neuen Wohnung besonders wichtig?',
    speakingSampleB: 'Mir ist wichtig, dass die Wohnung hell ist und eine gute Busverbindung zur Arbeit hat.',
    planTaskDe: 'Ihr Freund zieht am Samstag um. Planen Sie gemeinsam, wer das Auto fährt, wann Sie beginnen und was Sie zu essen organisieren.',
    planTaskAr: 'سينتقل صديقك لشقة جديدة يوم السبت. خططا معاً من يقود السيارة ومتى تبدآن وماذا تحضران للطعام.',
  },
  {
    id: 'eb07',
    wordCardTopic: 'Essen & Trinken',
    theme: 'Restaurant, Café & Tischreservierung',
    senderName: 'Bistro Sonnenschein',
    receiverName: 'Frau Amina',
    city: 'Frankfurt',
    place: 'Bistro Sonnenschein · Hauptwache',
    dateTime: 'Donnerstag, 19:00 Uhr',
    priceOrInfo: 'Tagesmenü 12,50 € · Vegetarisch & Halal',
    emailSubject: 'Ihre Tischreservierung für 4 Personen',
    emailBodyA1: 'Hallo Frau Amina, wir haben einen Tisch für 4 Personen am Donnerstag um 19 Uhr reserviert. Auf unserer Karte gibt es auch viele vegetarische Gerichte. Wir freuen uns auf Ihren Besuch! Bistro Sonnenschein.',
    emailBodyA2: 'Sehr geehrte Frau Amina, gern bestätigen wir Ihre Reservierung für vier Personen am Donnerstag um 19:00 Uhr am Fenster. Wie gewünscht bieten wir frische vegetarische Speisen und alkoholfreie Getränke an. Falls Sie sich verspäten, rufen Sie uns bitte kurz an.',
    chatText: 'WhatsApp von Amina (18:20): Hallo zusammen, der Tisch im Bistro Sonnenschein ist ab 19 Uhr auf meinen Namen reserviert. Die U-Bahn hält direkt davor!',
    signTitle: 'Bäckerei & Café Goldkorn',
    signText: 'Frühstücksangebot Mo–Fr 07:00–11:00 Uhr: Zwei Brötchen, Käse, Marmelade und ein Kaffee oder Tee für 6,90 Euro.',
    factTrue: 'Der Tisch im Bistro Sonnenschein ist für vier Personen reserviert.',
    factTrue2: 'Das Bistro bietet auch vegetarische Gerichte an.',
    factFalse: 'Das Frühstücksangebot bei Goldkorn gilt auch am Sonntagabend.',
    factFalseReason: 'Das Angebot gilt nur von Montag bis Freitag zwischen 7 und 11 Uhr.',
    announcementType: 'Supermarkt-Durchsage',
    announcementSpeaker: 'Supermarkt-Bäckerei Durchsage',
    announcementLine1: 'Verehrte Gäste, in unserer Backstation gibt es ab sofort ofenfrisches Vollkornbrot und Laugenbrezeln zum halben Preis.',
    announcementLine2: 'Außerdem erhalten Sie an der Frischetheke heute jeden frischen Gemüsesalat für nur 2 Euro 50.',
    announcementQuestion: 'Was kostet heute ein frischer Gemüsesalat an der Frischetheke?',
    announcementCorrect: '2,50 Euro',
    announcementWrong1: '5,00 Euro',
    announcementWrong2: '1,20 Euro',
    formTitle: 'Gruppen-Reservierung · Restaurant',
    formFields: ['Name der Kontaktperson', 'Datum & Uhrzeit', 'Personenzahl', 'Essenswünsche (z. B. vegetarisch)', 'Telefonnummer'],
    inviteOrCancelPrompt: 'Einladung ins Café: Laden Sie Ihren Kurskollegen nach dem Unterricht am Mittwoch in ein Café ein (Zeit, Ort, Grund).',
    inviteOrCancelAr: 'دعوة إلى مقهى: ادعُ زميلك في الدورة للذهاب إلى مقهى بعد الدرس يوم الأربعاء (الوقت، المكان، والسبب).',
    modelEmailA1: 'Hallo Bilal,\nhast du am Mittwoch nach dem Kurs um 13 Uhr Zeit? Ich möchte mit dir ins Café Goldkorn gehen. Wir können zusammen Kaffee trinken und für den Test lernen.\nViele Grüße\nAmina',
    modelEmailA2: 'Lieber Bilal,\nwir haben am Mittwoch nach dem Deutschkurs schon um 13:00 Uhr frei. Hast du Lust, zusammen ins Café Goldkorn neben der Schule zu gehen? Dort können wir gemütlich Tee trinken und gemeinsam die neuen Wörter für die Prüfung üben. Sag mir morgen kurz Bescheid!\nLiebe Grüße\nAmina',
    wordCards: ['Frühstück', 'Restaurant', 'Rechnung', 'Lieblingsessen'],
    speakingSampleA: 'Was isst du morgens am liebsten zum Frühstück?',
    speakingSampleB: 'Morgens esse ich meistens Brot mit Käse und Oliven und trinke eine große Tasse Tee.',
    planTaskDe: 'Sie möchten nach dem Deutschkurs zusammen essen gehen. Entscheiden Sie gemeinsam, wohin Sie gehen und wann Sie sich treffen.',
    planTaskAr: 'تريدان تناول الطعام معاً بعد درس الألمانية. قررا معاً إلى أين تذهبان ومتى تلتقيان.',
  },
  {
    id: 'eb08',
    wordCardTopic: 'Sprachkurs & Lernen',
    theme: 'Sprachschule, Kursanmeldung & Bibliothek',
    senderName: 'VHS Sprachzentrum',
    receiverName: 'Frau Hajar',
    city: 'Düsseldorf',
    place: 'Raum 204 · Berliner Allee 10',
    dateTime: 'Montag, 09:00 Uhr',
    priceOrInfo: 'Lehrbuch im Sekretariat erhältlich',
    emailSubject: 'Start Ihres neuen Deutschkurses',
    emailBodyA1: 'Liebe Frau Hajar, Ihr neuer Deutschkurs beginnt am Montag um 9 Uhr in Raum 204. Der Unterricht dauert bis 12:30 Uhr. Bitte bringen Sie ein Heft und einen Stift mit. Viel Erfolg! Ihr VHS-Team.',
    emailBodyA2: 'Sehr geehrte Frau Hajar, herzlich willkommen in unserem neuen Deutschkurs! Der Unterricht findet Montag bis Donnerstag von 9:00 bis 12:30 Uhr in Raum 204 statt. Das Kursbuch können Sie am ersten Tag ab 8:30 Uhr im Sekretariat abholen.',
    chatText: 'SMS von Lehrerin Frau Berg (14:00): Liebe Klasse, morgen schreiben wir einen kleinen Übungstest zu den Artikeln. Bringt bitte euer Arbeitsbuch mit!',
    signTitle: 'Stadtbibliothek Düsseldorf',
    signText: 'Deutsch-Lernbücher, Hörbücher und kostenloses WLAN im 1. Stock. Ausleihe für 4 Wochen mit Bibliotheksausweis.',
    factTrue: 'Der neue Deutschkurs startet am Montag um 9:00 Uhr in Raum 204.',
    factTrue2: 'In der Stadtbibliothek kann man Bücher für vier Wochen ausleihen.',
    factFalse: 'Der Unterricht findet auch am Freitagabend statt.',
    factFalseReason: 'Der Kurs findet von Montag bis Donnerstag vormittags statt.',
    announcementType: 'Alltagsdialog',
    announcementSpeaker: 'Sekretariat Sprachschule',
    announcementLine1: 'Guten Morgen! Für die Anmeldung zum nächsten Kurs füllen Sie bitte das grüne Formular aus und legen eine Kopie Ihres Ausweises dazu.',
    announcementLine2: 'Die nächste Prüfung findet am 24. Juni statt. Der Anmeldeschluss ist genau zwei Wochen vorher.',
    announcementQuestion: 'Bis wann muss man sich für die Prüfung anmelden?',
    announcementCorrect: 'Zwei Wochen vor dem Prüfungstermin',
    announcementWrong1: 'Am Tag der Prüfung',
    announcementWrong2: 'Einen Monat nach dem Kurs',
    formTitle: 'Kursanmeldung · Volkshochschule Deutschkurs',
    formFields: ['Vor- und Nachname', 'Muttersprache', 'Gewünschtes Kursniveau (A1/A2)', 'Kurszeit (Vormittag/Abend)', 'E-Mail-Adresse'],
    inviteOrCancelPrompt: 'Kurznachricht an die Sprachschule: Sie können morgen nicht in den Kurs kommen (Entschuldigung, Grund, Frage nach den Hausaufgaben).',
    inviteOrCancelAr: 'رسالة قصيرة لمدرسة اللغة: لا يمكنك الحضور غداً إلى الدرس (اعتذار، السبب، والسؤال عن الواجبات المنزلية).',
    modelEmailA1: 'Liebe Frau Berg,\nes tut mir leid, aber morgen kann ich nicht in den Kurs kommen. Ich habe um 10 Uhr einen Termin im Bürgeramt. Welche Hausaufgaben gibt es?\nViele Grüße\nHajar',
    modelEmailA2: 'Sehr geehrte Frau Berg,\nleider kann ich morgen nicht am Deutschunterricht teilnehmen, da ich um 10:00 Uhr einen wichtigen Termin beim Bürgeramt habe. Könnten Sie mir bitte kurz schreiben, welche Seiten wir im Arbeitsbuch machen sollen? Am Mittwoch bin ich wieder pünktlich da.\nMit freundlichen Grüßen\nHajar',
    wordCards: ['Wörterbuch', 'Hausaufgaben', 'Prüfung', 'Bibliothek'],
    speakingSampleA: 'Wie lernst du neue deutsche Wörter am besten?',
    speakingSampleB: 'Ich schreibe jedes neue Wort mit Artikel und einem Beispielsatz in mein Heft und wiederhole es abends.',
    planTaskDe: 'Sie möchten am Wochenende zusammen für die nächste Deutschprüfung lernen. Planen Sie Ort, Uhrzeit und Themen.',
    planTaskAr: 'تريدان الدراسة معاً في نهاية الأسبوع للامتحان القادم. خططا للمكان والوقت والمواضيع.',
  },
  {
    id: 'eb09',
    wordCardTopic: 'Arbeit & Alltag',
    theme: 'Arbeitsplatz, Schichtplan & Kollegen',
    senderName: 'Teamleitung Bäckerei Hof',
    receiverName: 'Mehdi',
    city: 'Nürnberg',
    place: 'Filiale Hauptmarkt',
    dateTime: 'Dienstag, 06:30 Uhr',
    priceOrInfo: 'Dienstkleidung wird gestellt',
    emailSubject: 'Ihr Arbeitsplan für nächste Woche',
    emailBodyA1: 'Hallo Mehdi, nächste Woche arbeitest du am Dienstag und Donnerstag von 6:30 bis 14:30 Uhr. Am Mittwoch hast du frei. Bitte melde dich, wenn du Fragen hast. Viele Grüße, Thomas.',
    emailBodyA2: 'Hallo Mehdi, anbei sende ich dir den Dienstplan für die kommende Woche. Deine Frühschichten sind am Dienstag, Donnerstag und Samstag jeweils ab 6:30 Uhr. Am Mittwoch und Sonntag hast du frei. Bei Tauschwünschen gib mir bitte bis Montagmittag Bescheid.',
    chatText: 'WhatsApp von Kollege Lukas (19:05): Hey Mehdi, könntest du am Donnerstag meine Spätschicht übernehmen? Ich tausche dafür gern am Samstag mit dir!',
    signTitle: 'Mitarbeiter-Info · Pausenraum',
    signText: 'Kaffee und Wasser sind für alle Mitarbeiter kostenlos. Bitte Arbeitskleidung am Ende der Woche in den Wäschekorb legen.',
    factTrue: 'Mehdi hat nächste Woche am Mittwoch frei.',
    factTrue2: 'Im Pausenraum gibt es kostenlosen Kaffee und Wasser.',
    factFalse: 'Mehdis Frühschicht beginnt erst um 9:00 Uhr.',
    factFalseReason: 'Die Frühschicht startet bereits um 6:30 Uhr.',
    announcementType: 'Bahnhof-Durchsage',
    announcementSpeaker: 'U-Bahn-Durchsage',
    announcementLine1: 'Nächster Halt: Hauptmarkt. Ausstieg in Fahrtrichtung rechts. Übergang zu den Buslinien 36 und 47.',
    announcementLine2: 'Bitte beachten Sie: Wegen Bauarbeiten fährt die Linie U2 heute nur bis Plärrer. Nutzen Sie ab dort den Ersatzbus.',
    announcementQuestion: 'Auf welcher Seite steigen die Fahrgäste am Hauptmarkt aus?',
    announcementCorrect: 'In Fahrtrichtung rechts',
    announcementWrong1: 'In Fahrtrichtung links',
    announcementWrong2: 'Nur an der vorderen Tür',
    formTitle: 'Urlaubsantrag · Mitarbeiterformular',
    formFields: ['Vor- und Nachname', 'Abteilung / Filiale', 'Erster Urlaubstag', 'Letzter Urlaubstag', 'Vertretung im Team'],
    inviteOrCancelPrompt: 'Nachricht an einen Kollegen: Antworten Sie auf die Bitte zum Schichttausch (zustimmen oder freundlich absagen + Gegenvorschlag).',
    inviteOrCancelAr: 'رسالة لزميل العمل: أجب عن طلبه بتبديل المناوبة (الموافقة أو الاعتذار بلطف + اقتراح بديل).',
    modelEmailA1: 'Hallo Lukas,\nja, gern! Ich kann am Donnerstag deine Spätschicht machen. Dann nehme ich am Samstag frei. Danke dir und bis morgen!\nGruß\nMehdi',
    modelEmailA2: 'Hallo Lukas,\ndanke für deine Nachricht! Am Donnerstag kann ich deine Spätschicht sehr gern übernehmen, weil ich vormittags Zeit habe. Wenn du dafür am Samstag für mich einspringst, passt das perfekt. Ich sage Thomas morgen kurz Bescheid.\nViele Grüße\nMehdi',
    wordCards: ['Pause', 'Kollegen', 'Arbeitszeit', 'Urlaub'],
    speakingSampleA: 'Wann beginnst du normalerweise morgens mit der Arbeit oder dem Unterricht?',
    speakingSampleB: 'Ich stehe um 6 Uhr auf und bin meistens um 8 Uhr pünktlich vor Ort.',
    planTaskDe: 'Ein Kollege hat nächste Woche Geburtstag. Planen Sie gemeinsam ein kleines Geschenk und eine Kaffeepause.',
    planTaskAr: 'عيد ميلاد أحد الزملاء الأسبوع القادم. خططا معاً لهدية صغيرة واستراحة قهوة.',
  },
  {
    id: 'eb10',
    wordCardTopic: 'Wetter & Ausflug',
    theme: 'Wetter, Stadtfest & Ausflug ins Grüne',
    senderName: 'Kulturamt Bremen',
    receiverName: 'Besucherinnen und Besucher',
    city: 'Bremen',
    place: 'Bürgerpark & Marktplatz',
    dateTime: 'Sonntag, 11:00 – 18:00 Uhr',
    priceOrInfo: 'Eintritt frei · Bei Regen im Festzelt',
    emailSubject: 'Einladung zum Sommerfest im Bürgerpark',
    emailBodyA1: 'Liebe Nachbarn, am Sonntag feiern wir ab 11 Uhr das große Sommerfest im Bürgerpark. Es gibt Musik, Spiele für Kinder und internationales Essen. Der Eintritt ist frei. Bei Regen gehen wir ins große Zelt.',
    emailBodyA2: 'Liebe Nachbarinnen und Nachbarn, am Sonntag von 11:00 bis 18:00 Uhr laden wir herzlich zum Sommerfest im Bürgerpark ein. Freuen Sie sich auf Live-Musik, einen Flohmarkt und Spezialitäten aus vielen Ländern. Auch bei leichtem Regen findet das Fest im überdachten Zelt statt.',
    chatText: 'WhatsApp von Samira (09:15): Der Wetterbericht sagt heute 23 Grad und Sonne! Nimm trotzdem eine leichte Jacke für den Abend mit. Wir sehen uns um 12 Uhr am Parkeingang!',
    signTitle: 'Bootsverleih am Parksee',
    signText: 'Täglich bei gutem Wetter von 10:00 bis 19:00 Uhr. Ruderboot 12 Euro pro Stunde. Schwimmwesten für Kinder kostenlos.',
    factTrue: 'Der Eintritt zum Sommerfest im Bürgerpark ist kostenlos.',
    factTrue2: 'Auch bei Regen wird das Fest im Festzelt durchgeführt.',
    factFalse: 'Schwimmwesten für Kinder kosten 10 Euro extra.',
    factFalseReason: 'Schwimmwesten für Kinder werden kostenlos gestellt.',
    announcementType: 'Bahnhof-Durchsage',
    announcementSpeaker: 'Regionalbahn-Durchsage',
    announcementLine1: 'Liebe Fahrgäste, herzlich willkommen im Regionalexpress nach Bremen Hauptbahnhof. Wegen des großen Sommerfestes fahren heute zusätzliche Busse direkt zum Bürgerpark.',
    announcementLine2: 'Unser nächster Halt ist Achim. Die voraussichtliche Ankunft in Bremen ist pünktlich um 10 Uhr 45.',
    announcementQuestion: 'Wie kommen die Fahrgäste heute leicht vom Bahnhof zum Bürgerpark?',
    announcementCorrect: 'Mit zusätzlichen Bussen direkt zum Park',
    announcementWrong1: 'Nur mit einem Taxi',
    announcementWrong2: 'Mit der Straßenbahn ab Mitternacht',
    formTitle: 'Anmeldung · Stand auf dem Nachbarschafts-Flohmarkt',
    formFields: ['Vor- und Nachname', 'Telefonnummer', 'Art der Waren (z. B. Bücher, Kleidung)', 'Benötigte Tischlänge (2 m / 3 m)', 'E-Mail für Bestätigung'],
    inviteOrCancelPrompt: 'Einladung zum Sommerfest: Laden Sie eine Freundin zum Sommerfest im Bürgerpark ein (Uhrzeit, Treffpunkt, Wetter/Kleidung).',
    inviteOrCancelAr: 'دعوة لمهرجان الصيف: ادعُ صديقتك إلى مهرجان الصيف في الحديقة (الوقت، نقطة اللقاء، والطقس/الملابس).',
    modelEmailA1: 'Liebe Farah,\nam Sonntag ist das Sommerfest im Bürgerpark. Es beginnt um 11 Uhr und der Eintritt ist frei. Das Wetter wird sonnig. Treffen wir uns um 12 Uhr am Eingang?\nLiebe Grüße\nSamira',
    modelEmailA2: 'Liebe Farah,\nam Sonntag findet von 11 bis 18 Uhr das Sommerfest im Bürgerpark statt — mit Live-Musik und internationalem Essen. Der Wetterbericht verspricht 23 Grad und Sonnenschein. Hast du Lust, dass wir uns um 12:00 Uhr am Haupteingang treffen? Nimm am besten eine leichte Jacke für den Abend mit.\nHerzliche Grüße\nSamira',
    wordCards: ['Sonne', 'Regen', 'Park', 'Sommer'],
    speakingSampleA: 'Welche Jahreszeit gefällt dir in Deutschland am besten?',
    speakingSampleB: 'Mir gefällt der Frühling am besten, weil es warm wird und man wieder lange Spaziergänge im Park machen kann.',
    planTaskDe: 'Sie planen für Sonntag einen Ausflug an den See. Überlegen Sie gemeinsam, was Sie bei Sonne oder bei Regen machen.',
    planTaskAr: 'تخططان لرحلة يوم الأحد إلى البحيرة. فكرا معاً ماذا تفعلان إذا كان الطقس مشمساً أو ممطراً.',
  },
];

function buildBasicLesenSet(
  provider: LiveExamProvider,
  level: 'A1' | 'A2',
  part: LiveLesenPart,
  s: BasicScenarioSeed,
  idx: number
): TelcLesenSet {
  const peer = BASIC_EXPANSION_SCENARIOS[(idx + 1) % BASIC_EXPANSION_SCENARIOS.length];
  const peer2 = BASIC_EXPANSION_SCENARIOS[(idx + 2) % BASIC_EXPANSION_SCENARIOS.length];
  const provLabel = provider === 'telc' ? 'telc' : provider === 'goethe' ? 'Goethe' : 'ÖSD';
  const emailBody = level === 'A1' ? s.emailBodyA1 : s.emailBodyA2;
  const theme = `${s.theme} (${provLabel} ${level} · Paket ${idx + 1})`;

  if (part === 'teil1') {
    return {
      theme,
      partTitleDe: `${provLabel} ${level} Lesen Teil 1 · E-Mail & Kurznachricht (SMS/WhatsApp)`,
      instructionsDe: 'Lies die E-Mail und die kurze Nachricht und entscheide: Richtig oder Falsch?',
      instructionsAr: 'اقرأ البريد الإلكتروني والرسالة القصيرة ثم حدد هل كل عبارة صحيحة أم خاطئة.',
      texts: [
        {
          id: `${s.id}-email`,
          label: 'E-Mail',
          title: `Betreff: ${s.emailSubject}`,
          body: emailBody,
        },
        {
          id: `${s.id}-chat`,
          label: 'SMS / WhatsApp',
          title: `Kurznachricht (${s.city})`,
          body: s.chatText,
        },
      ],
      questions: [
        {
          id: 'q-1',
          number: 1,
          targetTextLabel: 'E-Mail',
          prompt: s.factTrue,
          options: [
            { key: 'richtig', label: 'Richtig' },
            { key: 'falsch', label: 'Falsch' },
          ],
          correctKey: 'richtig',
          explanationDe: 'Richtig: Diese Angabe steht genau so in der Nachricht.',
          explanationAr: 'صحيح: هذه المعلومة مذكورة بوضوح في الرسالة.',
        },
        {
          id: 'q-2',
          number: 2,
          targetTextLabel: 'E-Mail / Chat',
          prompt: s.factTrue2,
          options: [
            { key: 'richtig', label: 'Richtig' },
            { key: 'falsch', label: 'Falsch' },
          ],
          correctKey: 'richtig',
          explanationDe: 'Richtig: Der Text bestätigt diese Information.',
          explanationAr: 'صحيح: النص يؤكد هذه المعلومة.',
        },
        {
          id: 'q-3',
          number: 3,
          targetTextLabel: 'Hinweis',
          prompt: s.factFalse,
          options: [
            { key: 'richtig', label: 'Richtig' },
            { key: 'falsch', label: 'Falsch' },
          ],
          correctKey: 'falsch',
          explanationDe: `Falsch: ${s.factFalseReason}`,
          explanationAr: `خطأ: ${s.factFalseReason}`,
        },
      ],
    };
  }

  if (part === 'teil2') {
    if (provider === 'oesd') {
      // ÖSD A1/A2 Lesen Teil 2 strictly keeps Ja / Nein order
      return {
        theme,
        partTitleDe: `ÖSD ${level} Lesen Teil 2 · Alltagsinfo & Hinweis (Ja / Nein)`,
        instructionsDe: 'Lesen Sie die Information und entscheiden Sie für jede Aussage: Ja oder Nein?',
        instructionsAr: 'اقرأ المعلومة وحدد لكل جملة: نعم (Ja) أم لا (Nein).',
        texts: [
          {
            id: `${s.id}-oesd-l2`,
            label: `Alltagsinfo · ${s.city}`,
            title: s.signTitle,
            body: `${s.signText}\n\nZusatzinfo (${s.dateTime}): ${emailBody}`,
          },
        ],
        questions: [
          {
            id: 'q-1',
            number: 1,
            prompt: s.factTrue,
            options: [
              { key: 'ja', label: 'Ja' },
              { key: 'nein', label: 'Nein' },
            ],
            correctKey: 'ja',
            explanationDe: 'Ja: Diese Information steht ausdrücklich im Text.',
            explanationAr: 'نعم (Ja): المعلومة موجودة في النص.',
          },
          {
            id: 'q-2',
            number: 2,
            prompt: s.factFalse,
            options: [
              { key: 'ja', label: 'Ja' },
              { key: 'nein', label: 'Nein' },
            ],
            correctKey: 'nein',
            explanationDe: `Nein: ${s.factFalseReason}`,
            explanationAr: `لا (Nein): ${s.factFalseReason}`,
          },
          {
            id: 'q-3',
            number: 3,
            prompt: s.factTrue2,
            options: [
              { key: 'ja', label: 'Ja' },
              { key: 'nein', label: 'Nein' },
            ],
            correctKey: 'ja',
            explanationDe: 'Ja: Der Text bestätigt diese Aussage.',
            explanationAr: 'نعم (Ja): النص يؤكد هذه العبارة.',
          },
        ],
      };
    }

    return {
      theme,
      partTitleDe: `${provLabel} ${level} Lesen Teil 2 · Anzeigen & Internetinfos zuordnen`,
      instructionsDe: 'Lies die Situationen und wähle jeweils die passende Anzeige (a, b oder c).',
      instructionsAr: 'اقرأ المواقف واختر الإعلان المناسب لكل موقف (a أو b أو c).',
      texts: [
        { id: 'ad-a', label: 'Anzeige a', title: s.signTitle, body: `${s.signText} (${s.priceOrInfo})` },
        { id: 'ad-b', label: 'Anzeige b', title: peer.signTitle, body: `${peer.signText} (${peer.priceOrInfo})` },
        { id: 'ad-c', label: 'Anzeige c', title: peer2.signTitle, body: `${peer2.signText} (${peer2.priceOrInfo})` },
      ],
      questions: [
        {
          id: 'q-1',
          number: 1,
          targetTextLabel: 'Situation 1',
          prompt: `Sie brauchen Informationen zum Thema „${s.wordCardTopic}“ (${s.place}). Welche Anzeige passt?`,
          options: [
            { key: 'a', label: `Anzeige a: ${s.signTitle}` },
            { key: 'b', label: `Anzeige b: ${peer.signTitle}` },
            { key: 'c', label: `Anzeige c: ${peer2.signTitle}` },
          ],
          correctKey: 'a',
          explanationDe: `Anzeige a (${s.signTitle}) liefert genau die passenden Angaben.`,
          explanationAr: `الإعلان a (${s.signTitle}) يحتوي على المعلومات المطلوبة.`,
        },
        {
          id: 'q-2',
          number: 2,
          targetTextLabel: 'Situation 2',
          prompt: `Ein Freund sucht Tipps zum Thema „${peer.wordCardTopic}“. Welche Anzeige hilft ihm?`,
          options: [
            { key: 'a', label: `Anzeige a: ${s.signTitle}` },
            { key: 'b', label: `Anzeige b: ${peer.signTitle}` },
            { key: 'c', label: `Anzeige c: ${peer2.signTitle}` },
          ],
          correctKey: 'b',
          explanationDe: `Anzeige b (${peer.signTitle}) passt genau zu „${peer.wordCardTopic}“.`,
          explanationAr: `الإعلان b هو الأنسب لهذا الموقف.`,
        },
        {
          id: 'q-3',
          number: 3,
          targetTextLabel: 'Situation 3',
          prompt: `Sie interessieren sich für „${peer2.wordCardTopic}“. Wo finden Sie das passende Angebot?`,
          options: [
            { key: 'a', label: `Anzeige a: ${s.signTitle}` },
            { key: 'b', label: `Anzeige b: ${peer.signTitle}` },
            { key: 'c', label: `Anzeige c: ${peer2.signTitle}` },
          ],
          correctKey: 'c',
          explanationDe: `Anzeige c (${peer2.signTitle}) gehört zum Bereich „${peer2.wordCardTopic}“.`,
          explanationAr: `الإعلان c يطابق هذا الاهتمام.`,
        },
      ],
    };
  }

  // Teil 3: Schilder & Hinweise
  return {
    theme,
    partTitleDe: `${provLabel} ${level} Lesen Teil 3 · Schilder, Wegweiser & Aushänge`,
    instructionsDe: 'Lies das Schild und die kurze Nachricht. Entscheide: Richtig oder Falsch?',
    instructionsAr: 'اقرأ اللوحة الإرشادية والرسالة القصيرة وحدد: صحيح أم خطأ.',
    texts: [
      { id: `${s.id}-sign`, label: 'Schild / Aushang', title: s.signTitle, body: s.signText },
      { id: `${s.id}-info`, label: 'Hinweis', title: `${s.place} (${s.city})`, body: `${s.dateTime} · ${s.priceOrInfo}. ${s.chatText}` },
    ],
    questions: [
      {
        id: 'q-1',
        number: 1,
        targetTextLabel: 'Schild',
        prompt: s.factFalse,
        options: [
          { key: 'richtig', label: 'Richtig' },
          { key: 'falsch', label: 'Falsch' },
        ],
        correctKey: 'falsch',
        explanationDe: `Falsch: ${s.factFalseReason}`,
        explanationAr: `خطأ: ${s.factFalseReason}`,
      },
      {
        id: 'q-2',
        number: 2,
        targetTextLabel: 'Hinweis',
        prompt: s.factTrue,
        options: [
          { key: 'richtig', label: 'Richtig' },
          { key: 'falsch', label: 'Falsch' },
        ],
        correctKey: 'richtig',
        explanationDe: 'Richtig: Diese Angabe stimmt mit dem Aushang überein.',
        explanationAr: 'صحيح: هذه المعلومة تتطابق مع اللوحة.',
      },
      {
        id: 'q-3',
        number: 3,
        targetTextLabel: 'Schild 2',
        prompt: `Das Angebot gilt in ${s.city} (${s.place}).`,
        options: [
          { key: 'richtig', label: 'Richtig' },
          { key: 'falsch', label: 'Falsch' },
        ],
        correctKey: 'richtig',
        explanationDe: `Richtig: Der Ort ${s.place} in ${s.city} wird genannt.`,
        explanationAr: `صحيح: المكان ${s.place} في ${s.city} مذكور بوضوح.`,
      },
    ],
  };
}

function buildBasicSbSet(
  provider: LiveExamProvider,
  level: 'A1' | 'A2',
  part: LiveSprachbausteinePart,
  s: BasicScenarioSeed,
  idx: number
): TelcSprachbausteineSet {
  const provLabel = provider === 'telc' ? 'telc' : provider === 'goethe' ? 'Goethe' : 'ÖSD';
  const theme = `${s.theme} (${provLabel} ${level} · Baustein ${idx + 1})`;

  if (part === 'teil1') {
    const questions: LiveExamQuestion[] = [
      {
        id: 'q-1', number: 1, targetTextLabel: 'Lücke [1]', prompt: 'Wähle die richtige Form für Lücke [1]:',
        options: [{ key: 'a', label: 'in' }, { key: 'b', label: 'auf' }, { key: 'c', label: 'unter' }],
        correctKey: 'a',
        explanationDe: 'Vor Städtenamen steht immer die Präposition „in“.',
        explanationAr: 'قبل أسماء المدن نستخدم دائماً حرف الجر in.',
      },
      {
        id: 'q-2', number: 2, targetTextLabel: 'Lücke [2]', prompt: 'Wähle die richtige Form für Lücke [2]:',
        options: [{ key: 'a', label: 'am' }, { key: 'b', label: 'im' }, { key: 'c', label: 'um' }],
        correctKey: 'a',
        explanationDe: 'Vor Wochentagen steht die Präposition „am“.',
        explanationAr: 'قبل أيام الأسبوع نستخدم حرف الجر am.',
      },
      {
        id: 'q-3', number: 3, targetTextLabel: 'Lücke [3]', prompt: 'Wähle die richtige Form für Lücke [3]:',
        options: [{ key: 'a', label: 'möchte' }, { key: 'b', label: 'möchtest' }, { key: 'c', label: 'möchten' }],
        correctKey: 'a',
        explanationDe: 'Mit dem Pronomen „ich“ heißt das Modalverb „möchte“.',
        explanationAr: 'مع الضمير ich يُصرف الفعل möchte.',
      },
      {
        id: 'q-4', number: 4, targetTextLabel: 'Lücke [4]', prompt: 'Wähle die richtige Form für Lücke [4]:',
        options: [{ key: 'a', label: 'mit' }, { key: 'b', label: 'ohne' }, { key: 'c', label: 'für' }],
        correctKey: 'a',
        explanationDe: '„mit + Dativ“ zeigt Begleitung an (mit dir).',
        explanationAr: 'حرف الجر mit يأتي مع Dativ (معك = mit dir).',
      },
      {
        id: 'q-5', number: 5, targetTextLabel: 'Lücke [5]', prompt: 'Wähle die richtige Form für Lücke [5]:',
        options: [{ key: 'a', label: level === 'A2' ? 'weil' : 'und' }, { key: 'b', label: 'oder' }, { key: 'c', label: 'aber' }],
        correctKey: 'a',
        explanationDe: level === 'A2' ? 'Im Nebensatz mit Grund steht „weil“ (Verb am Ende).' : '„und“ verbindet zwei positive Aussagen.',
        explanationAr: level === 'A2' ? 'لبيان السبب مع الفعل في النهاية نستخدم weil.' : 'أداة العطف und تربط جملتين متوافقتين.',
      },
      {
        id: 'q-6', number: 6, targetTextLabel: 'Lücke [6]', prompt: 'Wähle die richtige Form für Lücke [6]:',
        options: [{ key: 'a', label: 'hast' }, { key: 'b', label: 'bist' }, { key: 'c', label: 'wirst' }],
        correctKey: 'a',
        explanationDe: 'Feste Wendung: Zeit haben → Hast du Zeit?',
        explanationAr: 'التعبير الصحيح هو Zeit haben (هل لديك وقت؟).',
      },
    ];
    return {
      theme,
      textTitle: `Nachricht aus ${s.city}: ${s.wordCardTopic}`,
      clozeText: level === 'A2'
        ? `Hallo ${s.receiverName}!\nIch bin jetzt [1] ${s.city} und habe eine tolle Idee zum Thema „${s.wordCardTopic}“. Schon [2] Wochenende [3] ich gern [4] dir zu „${s.place}“ gehen, [5] es dort sehr nett ist (${s.priceOrInfo}). [6] du Zeit?\nLiebe Grüße, ${s.senderName}`
        : `Hallo ${s.receiverName}!\nIch bin [1] ${s.city}. Schon [2] Samstag [3] ich [4] dir zu „${s.place}“ gehen [5] wir können danach Kaffee trinken. [6] du Zeit?\nViele Grüße, ${s.senderName}`,
      questions,
    };
  }

  // Teil 2: Wortkasten
  const wordBank = [
    { key: 'a', word: 'Treffpunkt' },
    { key: 'b', word: 'Uhrzeit' },
    { key: 'c', word: 'Adresse' },
    { key: 'd', word: 'Antwort' },
    { key: 'e', word: 'Informationen' },
    { key: 'f', word: 'Wochenende' },
    { key: 'g', word: 'Schnee' },
    { key: 'h', word: 'Flugzeug' },
  ];
  const answers = ['f', 'a', 'b', 'c', 'e', 'd'] as const;
  const byKey = new Map<string, string>(wordBank.map((w) => [w.key, w.word]));
  const allKeys = wordBank.map((w) => w.key);

  return {
    theme,
    textTitle: `Wortkasten (${level}): ${s.theme}`,
    clozeText: `Liebe Freunde, am nächsten [1] planen wir etwas zum Thema „${s.wordCardTopic}“ in ${s.city}. Unser [2] ist direkt vor „${s.place}“. Die genaue [3] ist ${s.dateTime}. Die vollständige [4] schicke ich per WhatsApp. Alle weiteren [5] stehen im Programm (${s.priceOrInfo}). Ich freue mich auf eure schnelle [6]!`,
    wordBank,
    questions: answers.map((correctKey, i) => {
      const distractors = allKeys.filter((k) => k !== correctKey).slice(i % 3, (i % 3) + 3);
      return {
        id: `q-${i + 1}`,
        number: i + 1,
        targetTextLabel: `Lücke [${i + 1}]`,
        prompt: `Welches Wort aus dem Wortkasten passt in Lücke [${i + 1}]?`,
        options: [correctKey, ...distractors].map((k) => ({ key: k, label: byKey.get(k) ?? k })),
        correctKey,
        explanationDe: `Inhaltlich und grammatisch passt „${byKey.get(correctKey)}“ genau in Lücke [${i + 1}].`,
        explanationAr: `الكلمة الأنسب للفراغ [${i + 1}] هي «${byKey.get(correctKey)}».`,
      };
    }),
  };
}

function buildBasicHoerenSet(
  provider: LiveExamProvider,
  level: 'A1' | 'A2',
  part: LiveHoerenPart,
  s: BasicScenarioSeed,
  idx: number
): TelcHoerenSet {
  const provLabel = provider === 'telc' ? 'telc' : provider === 'goethe' ? 'Goethe' : 'ÖSD';
  const theme = `${s.announcementType}: ${s.theme} (${provLabel} ${level} · Audio ${idx + 1})`;
  const partLabel =
    part === 'teil1'
      ? 'Alltagsgespräch & Kurzmeldung'
      : part === 'teil2'
        ? 'Bahnhof- / Supermarkt-Durchsage'
        : 'Telefonansage & Information';

  return {
    theme,
    audioContextDe: `${provLabel} ${level} · ${partLabel} (${s.city} · ${s.place})`,
    transcript: [
      { speaker: s.announcementSpeaker, text: s.announcementLine1 },
      { speaker: s.announcementSpeaker, text: s.announcementLine2 },
      { speaker: 'Rückfrage / Zusatz', text: `Hinweis zu ${s.place}: ${s.dateTime} (${s.priceOrInfo}).` },
    ],
    questions: [
      {
        id: 'q-1',
        number: 1,
        prompt: s.announcementQuestion,
        options: [
          { key: 'a', label: s.announcementCorrect },
          { key: 'b', label: s.announcementWrong1 },
          { key: 'c', label: s.announcementWrong2 },
        ],
        correctKey: 'a',
        explanationDe: `In der Durchsage wird ausdrücklich „${s.announcementCorrect}“ genannt.`,
        explanationAr: `ذُكر في التسجيل بوضوح: «${s.announcementCorrect}».`,
      },
      {
        id: 'q-2',
        number: 2,
        prompt: `Die Durchsage bezieht sich auf „${s.place}“ in ${s.city}.`,
        options: [
          { key: 'richtig', label: 'Richtig (+)' },
          { key: 'falsch', label: 'Falsch (-)' },
        ],
        correctKey: 'richtig',
        explanationDe: `Richtig: ${s.place} in ${s.city} wird im Beitrag genannt.`,
        explanationAr: `صحيح: تم ذكر ${s.place} في ${s.city}.`,
      },
      {
        id: 'q-3',
        number: 3,
        prompt: s.factFalse,
        options: [
          { key: 'richtig', label: 'Richtig (+)' },
          { key: 'falsch', label: 'Falsch (-)' },
        ],
        correctKey: 'falsch',
        explanationDe: `Falsch: ${s.factFalseReason}`,
        explanationAr: `خطأ: ${s.factFalseReason}`,
      },
    ],
  };
}

function buildBasicSchreibenSet(
  provider: LiveExamProvider,
  level: 'A1' | 'A2',
  s: BasicScenarioSeed,
  idx: number
): TelcSchreibenSet {
  const provLabel = provider === 'telc' ? 'telc' : provider === 'goethe' ? 'Goethe' : 'ÖSD';
  return {
    theme: `${s.theme} (${provLabel} ${level} · Schreiben ${idx + 1})`,
    taskType: `${provLabel} ${level} · Teil 1 Anmeldeformular + Teil 2 Kurze Einladungs-/Absage-E-Mail`,
    title: `${s.formTitle} & E-Mail (${s.wordCardTopic})`,
    situationDe: `Teil 1 (Formular): Tragen Sie die 5 fehlenden Angaben in das Formular „${s.formTitle}“ ein (${s.formFields.join(', ')}).\n\nTeil 2 (E-Mail): ${s.inviteOrCancelPrompt}`,
    situationAr: `الجزء الأول (استمارة): املأ البيانات الخمسة في استمارة «${s.formTitle}».\nالجزء الثاني (بريد إلكتروني): ${s.inviteOrCancelAr}`,
    instructionsDe: `Fülle zuerst das kurze Formular aus und schreibe anschließend die E-Mail mit Anrede, allen 3 Leitpunkten und Grußformel (mind. ${level === 'A1' ? 30 : 50} Wörter).`,
    register: idx % 3 === 0 ? 'formell' : 'informell',
    minWords: level === 'A1' ? 30 : 50,
    contentPoints: [
      `Formularfelder vollständig ausfüllen: ${s.formFields.slice(0, 3).join(', ')}`,
      'Passende Anrede schreiben (z. B. Liebe/r ... oder Sehr geehrte Damen und Herren,)',
      'Alle geforderten Informationen klar nennen (Wann, Wo, Grund/Bitte)',
      'Mit freundlicher Grußformel und Ihrem Namen abschließen',
    ],
    redemittel: [
      {
        category: 'Einladen & Vorschlagen',
        phrases: ['Ich möchte dich herzlich einladen.', 'Hast du am Wochenende Zeit?', 'Wir treffen uns um ... Uhr vor ...'],
      },
      {
        category: 'Absagen & Verschieben',
        phrases: ['Es tut mir sehr leid, aber ich kann leider nicht kommen.', 'Können wir einen anderen Termin finden?', 'Vielen Dank für dein Verständnis!'],
      },
    ],
    modelSolution: `--- Teil 1: ${s.formTitle} ---\n${s.formFields.map((f, i) => `${i + 1}. ${f}: [Ausgefüllt]`).join('\n')}\n\n--- Teil 2: E-Mail ---\n${level === 'A1' ? s.modelEmailA1 : s.modelEmailA2}`,
    modelSolutionNotesDe: `Bewertungskriterien (${provLabel} ${level}): Formular komplett, alle 3 Inhaltspunkte abgedeckt, passende Anrede/Grußformel, klare Satzstellung.`,
  };
}

function buildBasicSprechenSet(
  provider: LiveExamProvider,
  level: 'A1' | 'A2',
  s: BasicScenarioSeed,
  idx: number
): TelcSprechenSet {
  const provLabel = provider === 'telc' ? 'telc' : provider === 'goethe' ? 'Goethe' : 'ÖSD';
  return {
    theme: `Alltagsthema „${s.wordCardTopic}“ (${provLabel} ${level} · Set ${idx + 1})`,
    title: `${provLabel} ${level} Sprechen · ${s.wordCardTopic}`,
    topicSummaryDe: `Sich vorstellen, Wortkarten zum Alltagsthema „${s.wordCardTopic}“ (${s.wordCards.join(', ')}) und gemeinsam planen.`,
    parts: [
      {
        partNumber: 1,
        title: `Teil 1 · Sich vorstellen (${s.city})`,
        taskDescriptionDe: `Stellen Sie sich kurz vor (Name, Alter, Wohnort ${s.city}, Beruf/Deutschkurs, Hobby) und buchstabieren Sie Ihren Nachnamen.`,
        taskDescriptionAr: 'قدّم نفسك باختصار (الاسم، العمر، مكان السكن، المهنة أو الدورة، الهواية) وتهجّ اسم العائلة.',
        guidingQuestions: [
          'Wie heißen Sie und woher kommen Sie?',
          'Wo wohnen Sie jetzt und wie lange lernen Sie schon Deutsch?',
          'Was machen Sie gern in Ihrer Freizeit?',
        ],
        redemittel: [
          { de: 'Mein Name ist ... und ich komme aus ...', ar: 'اسمي ... وأنا من ...' },
          { de: 'Ich wohne seit ... Monaten in ...', ar: 'أسكن منذ ... أشهر في ...' },
        ],
        sampleDialogue: [
          { speaker: 'Prüfer/in', text: 'Guten Tag! Bitte stellen Sie sich kurz vor.' },
          { speaker: 'Kandidat/in', text: `Guten Tag! Ich heiße Amine, bin 24 Jahre alt und wohne in ${s.city}. Ich lerne Deutsch für meine Ausbildung.` },
        ],
      },
      {
        partNumber: 2,
        title: `Teil 2 · Wortkarten zum Thema „${s.wordCardTopic}“`,
        taskDescriptionDe: `Ziehen Sie eine Wortkarte (${s.wordCards.join(' · ')}) und stellen Sie Ihrem Partner eine klare Frage. Ihr Partner antwortet direkt.`,
        taskDescriptionAr: `اسحب بطاقة كلمة من موضوع «${s.wordCardTopic}» واطرح سؤالاً واضحاً على شريكك ليجيب عليه.`,
        guidingQuestions: s.wordCards.map((w) => `Wortkarte „${w}“: Stellen Sie eine Frage mit „${w}“!`),
        redemittel: [
          { de: 'Kannst du mir sagen, ...?', ar: 'هل يمكنك أن تخبرني ...؟' },
          { de: 'Entschuldigung, ich habe eine Frage zu ...', ar: 'عفواً، لدي سؤال بخصوص ...' },
        ],
        sampleDialogue: [
          { speaker: 'Kandidat A', text: s.speakingSampleA },
          { speaker: 'Kandidat B', text: s.speakingSampleB },
        ],
      },
      {
        partNumber: 3,
        title: `Teil 3 · Gemeinsam planen (${s.wordCardTopic})`,
        taskDescriptionDe: s.planTaskDe,
        taskDescriptionAr: s.planTaskAr,
        guidingQuestions: [
          'Wann haben Sie beide Zeit?',
          'Wo treffen Sie sich genau?',
          'Wer bringt was mit?',
        ],
        redemittel: [
          { de: 'Hast du am Samstag um ... Uhr Zeit?', ar: 'هل لديك وقت يوم السبت الساعة ...؟' },
          { de: 'Das ist eine super Idee! Ich bringe ... mit.', ar: 'هذه فكرة رائعة! سأحضر معي ...' },
        ],
        sampleDialogue: [
          { speaker: 'Kandidat A', text: `Sollen wir uns am Samstag um 10 Uhr vor „${s.place}“ treffen?` },
          { speaker: 'Kandidat B', text: 'Ja, das passt mir sehr gut! Ich bringe die Getränke mit.' },
        ],
      },
    ],
  };
}

export function getBasicExpansionLesenSets(
  provider: LiveExamProvider,
  level: 'A1' | 'A2',
  part: LiveLesenPart
): TelcLesenSet[] {
  return BASIC_EXPANSION_SCENARIOS.map((s, idx) => buildBasicLesenSet(provider, level, part, s, idx));
}

export function getBasicExpansionSbSets(
  provider: LiveExamProvider,
  level: 'A1' | 'A2',
  part: LiveSprachbausteinePart
): TelcSprachbausteineSet[] {
  return BASIC_EXPANSION_SCENARIOS.map((s, idx) => buildBasicSbSet(provider, level, part, s, idx));
}

export function getBasicExpansionHoerenSets(
  provider: LiveExamProvider,
  level: 'A1' | 'A2',
  part: LiveHoerenPart
): TelcHoerenSet[] {
  return BASIC_EXPANSION_SCENARIOS.map((s, idx) => buildBasicHoerenSet(provider, level, part, s, idx));
}

export function getBasicExpansionSchreibenSets(
  provider: LiveExamProvider,
  level: 'A1' | 'A2'
): TelcSchreibenSet[] {
  return BASIC_EXPANSION_SCENARIOS.map((s, idx) => buildBasicSchreibenSet(provider, level, s, idx));
}

export function getBasicExpansionSprechenSets(
  provider: LiveExamProvider,
  level: 'A1' | 'A2'
): TelcSprechenSet[] {
  return BASIC_EXPANSION_SCENARIOS.map((s, idx) => buildBasicSprechenSet(provider, level, s, idx));
}
