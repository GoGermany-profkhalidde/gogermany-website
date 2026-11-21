import type {
  SchreibenExercise,
  SprechenExercise,
} from '../types/exam';

interface SchreibenSeed {
  id: string;
  title: string;
  taskType: string;
  flyerTitle: string;
  flyerParagraphs: string[];
  recipientLines: [string, string, string];
  flyerContact: string;
  promptIntro: string;
  bullets: string[];
  subject: string;
  expectedKeywords: string[];
  reasonPara: string;
  problemPara: string;
  reactionPara: string;
  demandPara: string;
}

function makeB2Schreiben(seed: SchreibenSeed): SchreibenExercise {
  const [orgName, orgStreet, orgCity] = seed.recipientLines;
  const sampleLetter = `Maria Beispiel
Lindenweg 8
44777 Heimerstädt

${orgName}
${orgStreet}
${orgCity}

20.05.2026

Betreff: ${seed.subject}

Sehr geehrte Damen und Herren,

${seed.reasonPara}

${seed.problemPara}

${seed.reactionPara}

${seed.demandPara}

Mit freundlichen Grüßen
Maria Beispiel`;

  return {
    id: seed.id,
    level: 'B2',
    category: 'schreiben',
    title: seed.title,
    taskType: seed.taskType,
    durationMinutes: 30,
    minWords: 150,
    flyerTitle: seed.flyerTitle,
    flyerParagraphs: seed.flyerParagraphs,
    flyerContact: seed.flyerContact,
    promptIntro: seed.promptIntro,
    bulletInstruction:
      'Behandeln Sie entweder a) mindestens drei der folgenden Punkte oder b) mindestens zwei und einen weiteren Aspekt Ihrer Wahl:',
    bullets: seed.bullets,
    closingReminder:
      'Vergessen Sie nicht: Absender, Anschrift, Datum, Betreffzeile, Anrede und Schlussformel. Schreiben Sie mindestens 150 Wörter.',
    expectedKeywords: seed.expectedKeywords,
    sampleLetter,
  };
}

export const B2_SCHREIBEN_FULL: SchreibenExercise[] = [
  makeB2Schreiben({
    id: 'b2-schreiben-faharradtour',
    title: 'Faharradtour',
    taskType: 'Schreiben : Beschwerdebrief',
    flyerTitle: 'Mehr bewegen — aber wie? Radeln mit Spaß!',
    flyerParagraphs: [
      'Freundliche junge Trainer begleiten Sie jeden Abend und am Wochenende auf unseren Radtouren und gehen gern auf Ihre Fragen zu Sport und Gesundheit ein.',
      'Ein großes Angebot moderner Leihräder steht auf dem Vereinsgelände bereit. Einstündige Touren kosten 5,00 EUR oder 25,00 EUR pro Monat als Mitglied.',
    ],
    recipientLines: ['Radel dich munter e. V.', 'Heidewiese 1', '44777 Heimerstädt'],
    flyerContact: 'info@radeldichmunter.de · Tel. 0234/889911',
    promptIntro:
      'Sie haben an einer Fahrradtour mit Trainer teilgenommen. Leider waren Sie nicht zufrieden. Schreiben Sie einen Beschwerdebrief an den Verein.',
    bullets: [
      'Warum Sie das Angebot sehr interessiert hat.',
      'Beschreiben Sie detailliert die Probleme.',
      'Was Ihnen an der Fahrradtour gefallen hat.',
      'Beschreiben Sie genau die Reaktion des Trainers auf Ihre Fragen.',
    ],
    subject: 'Beschwerde über die Fahrradtour „Radeln mit Spaß“ vom 14.05.2026',
    expectedKeywords: ['Fahrradtour', 'Trainer', 'Rad', 'Mitglied', 'Erstattung', 'Problem'],
    reasonPara:
      'letzte Woche habe ich Ihre Anzeige gelesen und mich sofort für eine Tour angemeldet, weil ich nach längerer Büroarbeit dringend mehr Bewegung suchte und das Konzept mit modernen Leihrädern sowie fachkundiger Begleitung sehr ansprechend fand. Positiv erwähnen möchte ich lediglich die landschaftlich wirklich schöne Strecke entlang des Sees.',
    problemPara:
      'Leider wurden meine Erwartungen jedoch völlig enttäuscht: Zunächst mussten wir über zwanzig Minuten warten, bis überhaupt genügend Räder ausgegeben wurden, und bei meinem Leihrad funktionierte die Gangschaltung kaum. Außerdem fuhr die Gruppe ein viel zu hohes Tempo, sodass ungeübte Teilnehmer kaum mithalten konnten.',
    reactionPara:
      'Als ich den Trainer freundlich auf meine Schmerzen im Knie sowie auf allgemeine Gesundheitstipps ansprach, reagierte er ausgesprochen gereizt und meinte lediglich, ich solle eben schneller treten, sonst verliere ich den Anschluss.',
    demandPara:
      'Da die versprochene Leistung nicht erbracht wurde, erwarte ich eine Rückerstattung der Teilnahmegebühr von 5,00 Euro bis zum Monatsende. Andernfalls werde ich auf eine Mitgliedschaft verzichten.',
  }),
  makeB2Schreiben({
    id: 'b2-schreiben-staubsaugroboter',
    title: 'Staubsaugroboter',
    taskType: 'Schreiben : Beschwerdebrief',
    flyerTitle: 'CleanBot X4 — Sauberkeit per Knopfdruck',
    flyerParagraphs: [
      'Unser leiser CleanBot X4 reinigt Hartböden und Teppiche völlig selbstständig mit 120 Minuten Akkulaufzeit und präziser Hinderniserkennung.',
      'Lieferung in 48 Stunden, 2 Jahre Vollgarantie und jederzeit erreichbarer Kundenservice.',
    ],
    recipientLines: ['Haushaltstechnik Nord GmbH', 'Industriering 14', '22081 Hamburg'],
    flyerContact: 'service@haushalt-nord.de · Kundenservice 040/123456',
    promptIntro:
      'Sie haben den Staubsaugroboter CleanBot X4 bestellt, doch das Gerät hat mehrere Mängel. Schreiben Sie eine Reklamation an den Kundenservice.',
    bullets: [
      'Warum Sie sich für dieses Modell entschieden haben.',
      'Welche technischen Mängel beim Betrieb aufgetreten sind.',
      'Wie Ihre Erfahrungen mit dem Kundenservice bisher waren.',
      'Welche Lösung Sie erwarten (Umtausch oder Erstattung).',
    ],
    subject: 'Reklamation meines Staubsaugroboters CleanBot X4 (Bestell-Nr. 84920)',
    expectedKeywords: ['Staubsaugroboter', 'Akku', 'Garantie', 'Umtausch', 'Erstattung'],
    reasonPara:
      'vor zwei Wochen habe ich in Ihrem Online-Shop den CleanBot X4 bestellt, da ich beruflich stark eingespannt bin und mir eine besonders lange Akkulaufzeit sowie eine schonende Navigation um meine Holzmöbel herum versprochen wurde.',
    problemPara:
      'Bereits beim dritten Einsatz schaltete sich der Roboter jedoch nach zwanzig Minuten mitten im Wohnzimmer ab. Zudem erkennt der Sensor offenbar keine Stuhlbeine, stößt kräftig gegen Regale und findet nicht allein zur Ladestation zurück.',
    reactionPara:
      'Auf meine erste E-Mail an Ihren Kundenservice vor fünf Tagen erhielt ich bislang nur eine automatische Empfangsbestätigung, und Ihre telefonische Hotline war trotz mehrerer Versuche dauerhaft besetzt.',
    demandPara:
      'Da das Gerät selbstverständlich noch unter Ihre zweijährige Vollgarantie fällt, bitte ich innerhalb von zehn Tagen um einen kostenlosen Umtausch gegen ein einwandfreies Gerät oder um die vollständige Rückerstattung des Kaufpreises.',
  }),
  makeB2Schreiben({
    id: 'b2-schreiben-wohnen-und-zeit',
    title: 'Wohnen und Zeit',
    taskType: 'Schreiben : Beschwerdebrief',
    flyerTitle: 'Initiative „Wohnen und Zeit“ — Tauschbörse für Wohnraum',
    flyerParagraphs: [
      'Studierende helfen Senioren im Haushalt und beim Einkauf und wohnen dafür mietfrei in einem ruhigen, möblierten Zimmer.',
      'Verbindliche Einführungstreffen, klare Wochenstundenpläne und feste Ansprechpartner durch unseren Koordinationsservice.',
    ],
    recipientLines: ['Agentur Wohnen und Zeit', 'Rathausgasse 9', '50667 Köln'],
    flyerContact: 'kontakt@wohnen-und-zeit.de',
    promptIntro:
      'Sie nehmen am Projekt „Wohnen und Zeit“ teil, doch die Absprachen werden nicht eingehalten. Schreiben Sie an die Koordinationsstelle.',
    bullets: [
      'Warum Sie sich für dieses Wohnprojekt beworben haben.',
      'Welche Probleme bei den Aufgaben und Zeiten entstanden sind.',
      'Wie Ihre Vermieterin auf Ihren Hinweis reagiert hat.',
      'Was Sie sich von der Agentur konkret wünschen.',
    ],
    subject: 'Beschwerde über fehlende Absprachen im Projekt „Wohnen und Zeit“',
    expectedKeywords: ['Wohnen', 'Zimmer', 'Stunden', 'Vereinbarung', 'Lösung'],
    reasonPara:
      'vor drei Monaten habe ich mich für Ihr Projekt angemeldet, weil ich die Verbindung aus sozialem Austausch und bezahlbarem Wohnraum während meines Studiums für eine wunderbare Idee hielt.',
    problemPara:
      'Leider entspricht mein Alltag nicht der vertraglichen Vereinbarung von maximal acht Hilfsstunden pro Woche. Statt leichter Gartenarbeit und Einkäufen verlangt Frau Hartmann mittlerweile tägliche Renovierungs- und Putzarbeiten bis spät abends, sodass mein Studium stark leidet. Außerdem ist das Zimmer unzureichend beheizt.',
    reactionPara:
      'Als ich sie freundlich auf unseren schriftlichen Wochenplan hinwies, zeigte sie wenig Verständnis und meinte, als junge Person müsse man eben flexibel helfen.',
    demandPara:
      'Ich bitte Sie daher dringend um ein moderiertes Klärungsgespräch in dieser Woche oder um eine Vermittlung in einen anderen passenden Haushalt gemäß Ihren Richtlinien.',
  }),
  makeB2Schreiben({
    id: 'b2-schreiben-autovermitung',
    title: 'Autovermitung',
    taskType: 'Schreiben : Beschwerdebrief',
    flyerTitle: 'CityDrive Autovermietung — Mobil ohne Stress',
    flyerParagraphs: [
      'Neuwertige Fahrzeuge aller Klassen, volle Klimaanlage, Navigationssystem inklusive und transparente Preise ohne versteckte Zusatzgebühren.',
      'Schnelle Übergabe am Bahnhof innerhalb von 10 Minuten.',
    ],
    recipientLines: ['CityDrive Mobility GmbH', 'Bahnhofsallee 24', '60329 Frankfurt'],
    flyerContact: 'kundenbetreuung@citydrive-mobil.de',
    promptIntro:
      'Sie haben für das Wochenende ein Auto gemietet, waren aber sehr unzufrieden. Schreiben Sie an die Zentrale der Autovermietung.',
    bullets: [
      'Welches Fahrzeug Sie aus welchem Grund gemietet hatten.',
      'Welche Mängel das Auto hatte und welche Gebühren berechnet wurden.',
      'Wie der Mitarbeiter bei der Rückgabe reagiert hat.',
      'Welche Entschädigung oder Rückzahlung Sie fordern.',
    ],
    subject: 'Beschwerde über Fahrzeugzustand und Rechnung (Vertrag CD-7741)',
    expectedKeywords: ['Autovermietung', 'Fahrzeug', 'Rechnung', 'Gebühren', 'Erstattung'],
    reasonPara:
      'am vergangenen Freitag habe ich bei Ihrer Station am Hauptbahnhof einen Kombi mit Navigationssystem reserviert, weil ich mit meiner Familie und viel Gepäck zu einer Familienfeier nach Heidelberg fahren wollte.',
    problemPara:
      'Nach fast fünfzig Minuten Wartezeit erhielten wir jedoch lediglich einen deutlich kleineren Kleinwagen ohne eingebautes Navi, dessen Klimaanlage bei 29 Grad Außentemperatur komplett ausgefallen war. Zu allem Überfluss wurden mir auf der Schlussrechnung 45 Euro für eine angebliche Innenreinigung berechnet, obwohl wir den Wagen sauber übergeben haben.',
    reactionPara:
      'Auf meinen Hinweis bei der Rückgabe zuckte Ihr Mitarbeiter lediglich mit den Schultern und verwies unfreundlich auf das Kleingedruckte.',
    demandPara:
      'Ich fordere Sie hiermit auf, die unberechtigte Reinigungsgebühr von 45 Euro sowie einen angemessenen Preisnachlass wegen der fehlenden Fahrzeugklasse innerhalb von vierzehn Tagen zurückzuerstatten.',
  }),
  makeB2Schreiben({
    id: 'b2-schreiben-freizeitverein',
    title: 'Freizeitverein',
    taskType: 'Schreiben : Beschwerdebrief',
    flyerTitle: 'Freizeitverein „Aktiv am Abend“',
    flyerParagraphs: [
      'Vielfältige Kurse für jedes Alter: Kochen, Fotografie, Wandern und Theater in kleinen Gruppen bis maximal 12 Personen.',
      'Persönliche Betreuung und gut ausgestattete Vereinsräume.',
    ],
    recipientLines: ['Freizeitverein Aktiv am Abend', 'Schillerplatz 6', '70173 Stuttgart'],
    flyerContact: 'vorstand@aktiv-am-abend.de',
    promptIntro:
      'Sie sind Mitglied im Freizeitverein geworden, aber die Kurse finden nicht wie beschrieben statt. Schreiben Sie an den Vorstand.',
    bullets: [
      'Warum Sie dem Freizeitverein beigetreten sind.',
      'Was an der Organisation und den Räumen nicht stimmt.',
      'Wie die Kursleitung auf Ihre Kritik reagiert hat.',
      'Welche Konsequenzen Sie sonst ziehen werden.',
    ],
    subject: 'Beschwerde über überfüllte Kurse und ausgefallene Termine',
    expectedKeywords: ['Freizeitverein', 'Mitglied', 'Kurs', 'Gruppe', 'Beitrag'],
    reasonPara:
      'vor zwei Monaten bin ich Ihrem Verein beigetreten, nachdem ich mich nach einem Umzug auf gemeinsame Kultur- und Wanderabende in kleinen Gruppen gefreut hatte.',
    problemPara:
      'Leider waren in meinem Fotokurs statt der versprochenen zwölf Teilnehmer insgesamt fünfundzwanzig Personen angemeldet, sodass weder genügend Tische noch Leihkameras vorhanden waren. Zudem wurden zwei Wandertermine weniger als zwei Stunden vorher per E-Mail abgesagt, ohne einen Ersatztermin anzubieten.',
    reactionPara:
      'Als ich nach dem Kurs das Gespräch mit dem Leiter suchte, erklärte er mir schroff, man müsse eben wirtschaftlich arbeiten und könne keine kleineren Gruppen finanzieren.',
    demandPara:
      'Sollte sich die Gruppengröße nicht kurzfristig normalisieren, sehe ich mich gezwungen, meine Mitgliedschaft außerordentlich zu kündigen und die anteilige Rückzahlung meines Jahresbeitrags zu verlangen.',
  }),
  makeB2Schreiben({
    id: 'b2-schreiben-engagement',
    title: 'Engagement',
    taskType: 'Schreiben : Beschwerdebrief',
    flyerTitle: 'Bürgerbüro für ehrenamtliches Engagement',
    flyerParagraphs: [
      'Sie möchten sich sinnvoll für Nachbarn oder Kinder engagieren? Wir vermitteln Sie passend zu Ihren Zeiten an lokale Schulen und Seniorenheime.',
      'Kostenlose Einführungsschulung, Fahrtkostenerstattung und Versicherungsschutz.',
    ],
    recipientLines: ['Koordinationsstelle Ehrenamt', 'Marktstraße 12', '28195 Bremen'],
    flyerContact: 'info@ehrenamt-bremen.de',
    promptIntro:
      'Sie wollten sich ehrenamtlich engagieren, doch die Organisation lief sehr chaotisch. Schreiben Sie an die Koordinationsstelle.',
    bullets: [
      'Warum Sie sich freiwillig engagieren wollten.',
      'Welche Missverständnisse und Mängel bei Ihrem Einsatz auftraten.',
      'Wie man vor Ort mit Ihrem Engagement umgegangen ist.',
      'Was Sie sich für die weitere Zusammenarbeit wünschen.',
    ],
    subject: 'Rückmeldung und Beschwerde zu meiner Ehrenamtsvermittlung',
    expectedKeywords: ['Engagement', 'ehrenamtlich', 'Schulung', 'Fahrtkosten', 'Organisation'],
    reasonPara:
      'aus Überzeugung wollte ich mich zweimal pro Woche als Lesehelfer in einer Grundschule einbringen und habe mich daher mit großer Motivation bei Ihrer Stelle angemeldet.',
    problemPara:
      'Bedauerlicherweise wusste die Schulleitung bei meinem vereinbarten ersten Termin überhaupt nichts von meinem Kommen. Zudem wurde die angekündigte Einführungsschulung kommentarlos gestrichen, und auf meine eingereichten Bahntickets habe ich bis heute keine Fahrtkostenerstattung erhalten.',
    reactionPara:
      'Auf meine telefonische Nachfrage bei Ihrem Büro erhielt ich die knappe Auskunft, freiwillige Helfer müssten sich eben selbst vor Ort durchfragen.',
    demandPara:
      'Ich schätze die Arbeit mit Kindern sehr, erwarte jedoch künftig verlässliche Absprachen, einen festen Ansprechpartner sowie die zeitnahe Erstattung meiner Auslagen.',
  }),
  makeB2Schreiben({
    id: 'b2-schreiben-kursbeschreibung',
    title: 'Kursbeschreibung',
    taskType: 'Schreiben : Beschwerdebrief',
    flyerTitle: 'Sprachakademie Dialog — Intensivkurs Wirtschaftsdeutsch B2',
    flyerParagraphs: [
      'Praxisnahes Training für Beruf und Karriere in Gruppen bis maximal 8 Teilnehmern mit muttersprachlichen Dozenten.',
      'Inklusive aktueller Lehrbücher und offiziellem Teilnahmezertifikat.',
    ],
    recipientLines: ['Sprachakademie Dialog', 'Universitätsring 22', '04109 Leipzig'],
    flyerContact: 'leitung@akademie-dialog.de',
    promptIntro:
      'Der gebuchte Sprachkurs entspricht nicht der Kursbeschreibung. Schreiben Sie eine Beschwerde an die Schulleitung.',
    bullets: [
      'Warum Sie genau diesen Kurs gebucht haben.',
      'In welchen Punkten die Realität von der Beschreibung abweicht.',
      'Was Ihnen dennoch positiv aufgefallen ist.',
      'Welche Ausgleichsmaßnahme oder Teilrückerstattung Sie fordern.',
    ],
    subject: 'Beschwerde über Abweichungen vom Kursprogramm „Wirtschaftsdeutsch B2“',
    expectedKeywords: ['Kurs', 'Teilnehmer', 'Lehrbuch', 'Preis', 'Erstattung'],
    reasonPara:
      'ich habe mich für Ihren Intensivkurs angemeldet, da ich im kommenden Herbst beruflich Verhandlungen auf Deutsch führen muss und mich besonders die garantierte Kleingruppe von acht Personen überzeugt hat. Positiv hervorheben möchte ich immerhin das engagierte Auftreten unseres Dozenten.',
    problemPara:
      'Tatsächlich sitzen wir jedoch zu siebzehnt in einem viel zu engen Raum ohne funktionierende Lüftung, sodass kaum Zeit für individuelle Sprechübungen bleibt. Darüber hinaus mussten wir das Lehrbuch entgegen Ihrer Anzeige für 32 Euro selbst im Buchhandel kaufen, und moderne Geschäftsbriefe wurden bislang gar nicht behandelt.',
    reactionPara:
      'Am Empfang teilte man mir leider nur mit, dass kurzfristig keine anderen Räume verfügbar seien.',
    demandPara:
      'Ich bitte Sie daher umgehend um die Teilung der Gruppe gemäß Vertrag sowie um Erstattung der Buchkosten und eines angemessenen Teilbetrags der Kursgebühr.',
  }),
  makeB2Schreiben({
    id: 'b2-schreiben-hotel',
    title: 'Hotel',
    taskType: 'Schreiben : Beschwerdebrief',
    flyerTitle: 'Parkhotel Seeblick — Erholung pur im Grünen',
    flyerParagraphs: [
      'Ruhige Zimmer mit Seeblick, reichhaltiges Bio-Frühstücksbuffet, moderner Wellnessbereich mit Sauna und kostenfreies WLAN.',
      'Ideal für entspannte Urlaubstage.',
    ],
    recipientLines: ['Parkhotel Seeblick GmbH', 'Uferpromenade 5', '88131 Lindau'],
    flyerContact: 'direktion@parkhotel-seeblick.de',
    promptIntro:
      'Ihr Aufenthalt im Parkhotel Seeblick war voller Enttäuschungen. Schreiben Sie eine Beschwerde an die Hotelleitung.',
    bullets: [
      'Warum Sie das Parkhotel für Ihren Urlaub gewählt haben.',
      'Welche Mängel bei Zimmer, Verpflegung und Wellnessbereich vorlagen.',
      'Wie die Rezeption auf Ihre Reklamation reagiert hat.',
      'Welche Entschädigung Sie erwarten.',
    ],
    subject: 'Beschwerde über unseren Aufenthalt vom 08. bis 11. Mai (Zimmer 204)',
    expectedKeywords: ['Hotel', 'Zimmer', 'Frühstück', 'Wellness', 'Preisminderung'],
    reasonPara:
      'mein Partner und ich hatten ein langes Wochenende in Ihrem Haus gebucht, um nach einer arbeitsreichen Zeit im Wellnessbereich zu entspannen und die ruhige Aussicht auf den See zu genießen.',
    problemPara:
      'Statt Erholung erwartete uns jedoch ab 7 Uhr morgens lauter Baulärm direkt vor unserem Fenster, das obendrein auf eine graue Garagenwand statt auf den See blickte. Außerdem war die finnische Sauna wegen eines Defekts während unseres gesamten Aufenthalts gesperrt, und beim Frühstück fehlten um 9 Uhr bereits frische Brötchen sowie Obst.',
    reactionPara:
      'Obwohl ich diese Mängel gleich am ersten Tag an der Rezeption meldete, wurde mir weder ein ruhigeres Zimmer noch ein Ausgleich angeboten.',
    demandPara:
      'Aufgrund der erheblichen Beeinträchtigungen bitte ich Sie innerhalb von vierzehn Tagen um eine Preisminderung von dreißig Prozent des Übernachtungspreises auf mein Konto.',
  }),
  makeB2Schreiben({
    id: 'b2-schreiben-schmelzkaese',
    title: 'Schmelzkäse',
    taskType: 'Schreiben : Beschwerdebrief',
    flyerTitle: 'Alpenfrisch Feinkost — Naturreiner Schmelzkäse',
    flyerParagraphs: [
      'Unser neuer Kräuter-Schmelzkäse besteht aus reiner Bergmilch ohne künstliche Aromen und Konservierungsstoffe.',
      'Praktische Wiederverschluss-Box für langanhaltende Frische.',
    ],
    recipientLines: ['Alpenfrisch Molkerei AG', 'Sennereiweg 3', '87435 Kempten'],
    flyerContact: 'verbraucherservice@alpenfrisch.de',
    promptIntro:
      'Sie haben mehrere Packungen dieses Schmelzkäses gekauft, doch Geschmack und Verpackung waren mangelhaft. Schreiben Sie an den Hersteller.',
    bullets: [
      'Warum Sie sich beim Einkauf für dieses Produkt entschieden haben.',
      'Welche Probleme mit Geschmack, Haltbarkeit oder Verpackung aufgetreten sind.',
      'Was Ihnen beim Lesen der Zutatenliste zusätzlich aufgefallen ist.',
      'Was Sie vom Unternehmen erwarten.',
    ],
    subject: 'Reklamation zu Ihrem Produkt „Alpenfrisch Kräuter-Schmelzkäse“',
    expectedKeywords: ['Schmelzkäse', 'Verpackung', 'Zutaten', 'Qualität', 'Ersatz'],
    reasonPara:
      'als treuer Käufer Ihrer Milchprodukte habe ich vergangenen Dienstag gleich drei Packungen Ihres neuen Kräuter-Schmelzkäses erworben, weil mich das Versprechen reiner Bergmilch ohne künstliche Zusätze angesprochen hat.',
    problemPara:
      'Leider ließen sich zwei der Deckel bereits nach dem ersten Öffnen nicht mehr richtig verschließen, sodass der Käse innerhalb von zwei Tagen austrocknete. Bei der dritten Packung war die Konsistenz zudem klumpig und der Geschmack unangenehm säuerlich, obwohl das Mindesthaltbarkeitsdatum noch drei Wochen entfernt lag.',
    reactionPara:
      'Besonders geärgert hat mich beim genaueren Lesen der Rückseite, dass entgegen der groß gedruckten Werbung durchaus Schmelzsalze und Stabilisatoren enthalten sind.',
    demandPara:
      'Ich sende Ihnen die Chargennummer per Foto im Anhang und bitte um eine Stellungnahme zur Qualitätskontrolle sowie um einen angemessenen Ersatz der mangelhaften Ware.',
  }),
  makeB2Schreiben({
    id: 'b2-schreiben-renovierungskurs',
    title: 'Renovierungskurs',
    taskType: 'Schreiben : Beschwerdebrief',
    flyerTitle: 'Werkstatt Plus — Wochenendkurs „Selbst renovieren leicht gemacht“',
    flyerParagraphs: [
      'Lernen Sie Tapezieren, Streichen und Laminatverlegen Schritt für Schritt unter Anleitung erfahrener Handwerksmeister.',
      'Werkzeug, Schutzkleidung und Mittagessen sind in der Kursgebühr von 140 EUR enthalten.',
    ],
    recipientLines: ['Bildungswerkstatt Plus GmbH', 'Handwerkerhof 7', '44137 Dortmund'],
    flyerContact: 'kurse@werkstatt-plus.de',
    promptIntro:
      'Sie haben an dem Renovierungskurs teilgenommen, waren aber unzufrieden. Schreiben Sie eine Beschwerde an den Veranstalter.',
    bullets: [
      'Aus welchem Anlass Sie den Kurs gebucht haben.',
      'Welche Punkte in der Organisation und Ausstattung nicht gestimmt haben.',
      'Wie der Kursleiter auf Fragen reagiert hat.',
      'Welche Lösung oder Rückzahlung Sie verlangen.',
    ],
    subject: 'Beschwerde über den Wochenendkurs „Selbst renovieren“ vom 09./10. Mai',
    expectedKeywords: ['Renovierungskurs', 'Werkzeug', 'Meister', 'Gebühr', 'Erstattung'],
    reasonPara:
      'da ich nächsten Monat in eine ältere Altbauwohnung umziehe, wollte ich vorab praktische Grundkenntnisse im Tapezieren und Laminatverlegen erwerben und habe deshalb Ihren praxisorientierten Kurs gebucht.',
    problemPara:
      'Entgegen Ihrer Ankündigung musste unsere Sechzehnergruppe jedoch mit nur vier abgenutzten Tapeziermessern auskommen, Schutzkleidung fehlte komplett, und das Thema Laminatverlegen wurde am Sonntagnachmittag wegen Zeitmangels gestrichen. Statt eines Mittagessens gab es lediglich trockene Brötchen.',
    reactionPara:
      'Als mehrere Teilnehmer nach praktischen Tipps für schwierige Zimmerecken fragten, wimmelte uns der Kursleiter ab und verwies lediglich auf kurze Lehrvideos im Internet.',
    demandPara:
      'Da zentrale Kursinhalte nicht vermittelt wurden und die Ausstattung mangelhaft war, fordere ich eine anteilige Rückerstattung von mindestens 70 Euro auf mein Konto.',
  }),
  makeB2Schreiben({
    id: 'b2-schreiben-naturmuseum',
    title: 'Naturmuseum',
    taskType: 'Schreiben : Beschwerdebrief',
    flyerTitle: 'Naturmuseum Süd — Familien-Erlebnistag',
    flyerParagraphs: [
      'Interaktive Ausstellung über heimische Wälder, geführte Kinder-Rallyes jede Stunde und großes Museumscafé mit regionalen Speisen.',
      'Familienkarte für nur 18 EUR den ganzen Tag gültig.',
    ],
    recipientLines: ['Naturmuseum Süd', 'Museumsplatz 1', '80333 München'],
    flyerContact: 'besucherservice@naturmuseum-sued.de',
    promptIntro:
      'Ihr Besuch am Familien-Erlebnistag im Naturmuseum verlief sehr enttäuschend. Schreiben Sie an die Museumsleitung.',
    bullets: [
      'Warum Sie mit Ihrer Familie das Museum besucht haben.',
      'Was vor Ort geschlossen oder defekt war.',
      'Wie das Personal an der Kasse reagiert hat.',
      'Was Sie zur Wiedergutmachung erwarten.',
    ],
    subject: 'Beschwerde über unseren Besuch am Familien-Erlebnistag',
    expectedKeywords: ['Naturmuseum', 'Ausstellung', 'Kinder', 'Eintritt', 'Gutschein'],
    reasonPara:
      'am vergangenen Sonntag sind wir eigens aus Augsburg angereist, um unseren Kindern einen spannenden Einblick in heimische Tierwelten zu ermöglichen und an den beworbenen Mitmach-Rallyes teilzunehmen.',
    problemPara:
      'Leider waren jedoch zwei der drei Hauptbereiche wegen Umbaus abgesperrt, ohne dass dies auf Ihrer Website erwähnt wurde. Bei mehreren interaktiven Bildschirmen funktionierte der Ton nicht, die stündliche Kinder-Rallye fiel mangels Personal komplett aus, und auch das Museumscafé war geschlossen.',
    reactionPara:
      'Als ich an der Kasse nach einer teilweisen Ermäßigung fragte, erklärte man mir kühl, man habe eben Pech gehabt, da Familienkarten grundsätzlich nicht erstattet würden.',
    demandPara:
      'Ich bitte um eine Überprüfung Ihrer Besucherinformation sowie als Wiedergutmachung um kostenfreie Eintrittsgutscheine für einen erneuten Besuch nach Abschluss der Bauarbeiten.',
  }),
  makeB2Schreiben({
    id: 'b2-schreiben-appartement',
    title: 'Appartement',
    taskType: 'Schreiben : Beschwerdebrief',
    flyerTitle: 'Ferienresidenz Sonnenschein — Modernes Appartement am Meer',
    flyerParagraphs: [
      'Neu renoviertes Zwei-Zimmer-Appartement mit Balkon, voll ausgestatteter Küche, schnellem WLAN und nur 150 Meter bis zum Strand.',
      'Persönliche Schlüsselübergabe und Endreinigung inklusive.',
    ],
    recipientLines: ['Ferienagentur Küste', 'Dünenweg 11', '23774 Heiligenhafen'],
    flyerContact: 'service@ferienagentur-kueste.de',
    promptIntro:
      'Das gemietete Ferienappartement hatte erhebliche Mängel. Schreiben Sie einen Beschwerdebrief an die Vermietungsagentur.',
    bullets: [
      'Warum Sie sich für dieses Appartement entschieden haben.',
      'Welche Mängel Sie bei Ihrer Ankunft festgestellt haben.',
      'Wie die Agentur vor Ort auf Ihren Anruf reagiert hat.',
      'Welche Erstattung Sie nun geltend machen.',
    ],
    subject: 'Mängelrüge zum gemieteten Ferienappartement Nr. 14 (02.–09. Mai)',
    expectedKeywords: ['Appartement', 'Mängel', 'Küche', 'Strand', 'Mietminderung'],
    reasonPara:
      'für unseren einwöchigen Urlaub an der Ostsee hatten wir bewusst Ihr frisch renoviertes Appartement gebucht, weil wir abends gern selbst kochen und nach langen Spaziergängen auf dem sonnigen Balkon sitzen wollten.',
    problemPara:
      'Bei der Ankunft fanden wir jedoch eine unzureichend gereinigte Wohnung vor: Der Herd war defekt, im Bad tropfte der Wasserhahn unaufhörlich, und vom Balkon blickte man auf eine laute Großbaustelle. Zudem betrug der Weg zum Strand mindestens einen Kilometer statt der versprochenen 150 Meter.',
    reactionPara:
      'Als ich noch am Anreisetag Ihre Notfallnummer anrief, versprach man zwar sofortige Abhilfe, doch bis zu unserer Abreise erschien weder ein Techniker noch eine Reinigungskraft.',
    demandPara:
      'Angesichts dieser erheblichen Abweichungen von der Objektbeschreibung fordere ich eine Mietminderung von dreißig Prozent des Reisepreises innerhalb von zwei Wochen.',
  }),
  makeB2Schreiben({
    id: 'b2-schreiben-backstage-musical',
    title: 'Backstage Musical',
    taskType: 'Schreiben : Beschwerdebrief',
    flyerTitle: 'Musical-Erlebnis „Backstage Exklusiv“',
    flyerParagraphs: [
      'Erleben Sie ein unvergessliches Abendprogramm: Erstklässige Sitzplätze der Kategorie 1, 60-minütige exklusive Backstage-Führung mit Darstellern und Begrüßungssekt.',
      'Limitierte VIP-Tickets für 165 EUR pro Person.',
    ],
    recipientLines: ['StageEvent Kultur GmbH', 'Theaterring 40', '20354 Hamburg'],
    flyerContact: 'vip@stageevent-kultur.de',
    promptIntro:
      'Sie haben teure VIP-Tickets für „Backstage Musical“ gekauft, aber das Programm entsprach nicht der Werbung. Schreiben Sie an den Veranstalter.',
    bullets: [
      'Für welchen besonderen Anlass Sie die Tickets gekauft haben.',
      'Was während des Abends gefehlt hat oder mangelhaft war.',
      'Wie das Betreuungsteam vor Ort reagiert hat.',
      'Welche Entschädigung Sie erwarten.',
    ],
    subject: 'Beschwerde über VIP-Paket „Backstage Musical“ am 15. Mai',
    expectedKeywords: ['Musical', 'Backstage', 'Führung', 'Tickets', 'Erstattung'],
    reasonPara:
      'zum runden Geburtstag meiner Schwester hatte ich zwei exklusive VIP-Karten gekauft, da sie ein großer Musical-Fan ist und wir uns vor allem auf das persönliche Gespräch mit den Darstellern hinter der Bühne gefreut hatten.',
    problemPara:
      'Die Führung dauerte jedoch statt sechzig Minuten lediglich knapp zwanzig Minuten im Treppenhaus, Darsteller bekamen wir überhaupt nicht zu Gesicht, und der angekündigte Begrüßungssekt war bereits vergriffen. Zudem waren unsere angeblichen Plätze der Kategorie 1 durch eine Stützsäule teilweise sichtbehindert.',
    reactionPara:
      'Auf unsere höfliche Nachfrage beim Einlass erhielten wir bloß die Antwort, bei vollem Haus müsse man mit kleinen Einschränkungen rechnen.',
    demandPara:
      'Da der Aufpreis von 75 Euro pro Karte für das VIP-Paket in keinem Verhältnis zur erbrachten Leistung stand, bitte ich um die Erstattung der Preisdifferenz.',
  }),
  makeB2Schreiben({
    id: 'b2-schreiben-meine-kiste',
    title: 'Meine Kiste',
    taskType: 'Schreiben : Beschwerdebrief',
    flyerTitle: 'Meine Kiste — Wöchentliche Bio-Gemüsekiste direkt nach Hause',
    flyerParagraphs: [
      'Jede Woche knackiges Obst und Gemüse von regionalen Höfen, individuell nach Ihren Wünschen anpassbar und pünktlich donnerstags vor Ihrer Tür.',
      'Jederzeit pausierbar per Klick.',
    ],
    recipientLines: ['Meine Kiste Direktlieferung GmbH', 'Feldstraße 18', '79100 Freiburg'],
    flyerContact: 'hallo@meinekiste-bio.de',
    promptIntro:
      'Sie haben das Abo „Meine Kiste“ getestet, doch Lieferung und Qualität bereiten Probleme. Schreiben Sie an den Anbieter.',
    bullets: [
      'Warum Sie sich für das Gemüse-Abo entschieden haben.',
      'Welche Fehler bei den Lieferungen und der Ware auftraten.',
      'Welche Probleme es beim Pausieren des Abos gab.',
      'Was Sie nun von dem Unternehmen verlangen.',
    ],
    subject: 'Reklamation zu meinem Abo „Meine Kiste“ (Kunden-Nr. MK-3091)',
    expectedKeywords: ['Kiste', 'Lieferung', 'Gemüse', 'Abo', 'Kündigung'],
    reasonPara:
      'ich hatte mich für Ihr Abo angemeldet, weil ich regionale Betriebe unterstützen wollte und mir das flexible Auswählen der Gemüsesorten im Alltag viel Zeit ersparen sollte.',
    problemPara:
      'Leider enthielt die letzte Kiste bereits faulige Tomaten sowie schimmelige Erdbeeren, und meine online hinterlegten Ausschlusswünsche wurden völlig ignoriert. Darüber hinaus wurde mir für letzte Woche eine weitere Lieferung berechnet, obwohl ich das Abo vier Tage vorab rechtzeitig im Kundenkonto pausiert hatte.',
    reactionPara:
      'Auf meine E-Mail mit Fotos der verdorbenen Ware habe ich bislang überhaupt keine Antwort erhalten.',
    demandPara:
      'Ich fordere Sie auf, mir den zu Unrecht abgebuchten Betrag von 29,90 Euro umgehend gutzuschreiben und meine sofortige Kündigung schriftlich zu bestätigen.',
  }),
  makeB2Schreiben({
    id: 'b2-schreiben-apps',
    title: 'Apps',
    taskType: 'Schreiben : Beschwerdebrief',
    flyerTitle: 'LinguaPro App — Sicher zur Sprachprüfung',
    flyerParagraphs: [
      'Über 500 interaktive Hör- und Schreibübungen, persönliche Fehleranalyse und Offline-Modus für unterwegs.',
      '14 Tage kostenlos testen, danach 14,90 EUR monatlich – jederzeit mit einem Klick kündbar.',
    ],
    recipientLines: ['AppWerk Digital GmbH', 'Torstraße 102', '10119 Berlin'],
    flyerContact: 'support@appwerk-digital.de',
    promptIntro:
      'Sie haben eine Lern-App abonniert, doch wichtige Funktionen fehlen und die Kündigung klappt nicht. Schreiben Sie an den Support.',
    bullets: [
      'Wofür Sie die App heruntergeladen haben.',
      'Welche technischen Fehler Ihnen aufgefallen sind.',
      'Welche Probleme bei der Kündigung entstanden sind.',
      'Was Sie vom Anbieter erwarten.',
    ],
    subject: 'Beschwerde über technische Mängel und Abrechnung der App „LinguaPro“',
    expectedKeywords: ['App', 'Abo', 'Offline', 'Kündigung', 'Erstattung'],
    reasonPara:
      'im Hinblick auf meine anstehende Sprachprüfung hatte ich Ihr Premium-Abo gewählt, da ich während meiner täglichen Bahnfahrt im Offline-Modus üben und meine Texte korrigieren lassen wollte.',
    problemPara:
      'Nach dem jüngsten Update stürzt die Anwendung jedoch jedes Mal ab, sobald man eine Audiodatei ohne Internetverbindung starten möchte. Zudem fehlt ein funktionierender Kündigungs-Button im Menü, obwohl Sie explizit mit einfacher Ein-Klick-Kündigung werben, sodass mir inzwischen bereits zwei Monatsbeiträge abgebucht wurden.',
    reactionPara:
      'Der automatisierte Chat-Assistent auf Ihrer Website dreht sich leider im Kreis und stellt keinen Kontakt zu echten Mitarbeitern her.',
    demandPara:
      'Ich erkläre hiermit vorsorglich erneut die sofortige Kündigung meines Abonnements und bitte um Rückerstattung der beiden letzten Monatsgebühren von insgesamt 29,80 Euro.',
  }),
  makeB2Schreiben({
    id: 'b2-schreiben-kultur',
    title: 'Kultur',
    taskType: 'Schreiben : Beschwerdebrief',
    flyerTitle: 'Kulturpass Stadt — Ein Jahr grenzenlose Kultur',
    flyerParagraphs: [
      'Mit unserem Kulturpass erhalten Sie 50 % Ermäßigung in allen städtischen Museen, Theatern und Konzerthäusern sowie bevorzugten Einlass ohne Wartezeit.',
      'Einmalig 65 EUR pro Jahr.',
    ],
    recipientLines: ['Kulturamt der Stadt', 'Residenzplatz 3', '97070 Würzburg'],
    flyerContact: 'kulturpass@stadt-kultur.de',
    promptIntro:
      'Sie haben den städtischen Kulturpass gekauft, konnten die versprochenen Vorteile aber oft nicht nutzen. Schreiben Sie an das Kulturamt.',
    bullets: [
      'Warum Sie sich den Kulturpass angeschafft haben.',
      'Bei welchen Veranstaltungen es Probleme mit dem Rabatt oder Einlass gab.',
      'Wie das Kassenpersonal reagiert hat.',
      'Was Sie sich für den weiteren Gültigkeitszeitraum wünschen.',
    ],
    subject: 'Beschwerde über fehlende Akzeptanz des Kulturpasses',
    expectedKeywords: ['Kulturpass', 'Ermäßigung', 'Museum', 'Theater', 'Kasse'],
    reasonPara:
      'als großer Theater- und Musikfreund habe ich mir Anfang des Jahres den Kulturpass gekauft, um regelmäßig Konzerte zu besuchen und Ausstellungen ohne lange Warteschlangen zu erleben.',
    problemPara:
      'Leider wurde mir sowohl im Stadttheater als auch bei zwei Sonderausstellungen im Kunstmuseum die versprochene Ermäßigung von fünfzig Prozent verweigert, da angeblich „Gastspiele und Sonderausstellungen ausgeschlossen“ seien – ein Hinweis, der in Ihrem Prospekt nirgends stand. Auch einen separaten Einlass ohne Wartezeit gab es an keinem der Häuser.',
    reactionPara:
      'An der Theaterkasse meinte man lediglich, ich solle mich direkt bei der Stadt beschweren, das Personal könne daran nichts ändern.',
    demandPara:
      'Ich bitte um eine verbindliche Klärung mit den teilnehmenden Häusern oder um die anteilige Rückerstattung des Kaufpreises, falls zentrale Leistungen weiterhin ausgeschlossen bleiben.',
  }),
  makeB2Schreiben({
    id: 'b2-schreiben-reisburo',
    title: 'Reisburo',
    taskType: 'Schreiben : Beschwerdebrief',
    flyerTitle: 'Reisebüro Horizont — Rundum sorglos in den Süden',
    flyerParagraphs: [
      'Individuelle Pauschalreisen inklusive Flughafentransfer, deutschsprachiger Reiseleitung vor Ort und garantierter Umbuchungsoption bis 14 Tage vor Abflug.',
    ],
    recipientLines: ['Reisebüro Horizont GmbH', 'Königsallee 51', '40212 Düsseldorf'],
    flyerContact: 'reklamation@horizont-reisen.de',
    promptIntro:
      'Bei Ihrer über das Reisebüro Horizont gebuchten Reise gab es mehrere Pannen. Schreiben Sie eine Beschwerde.',
    bullets: [
      'Welche Reise Sie gebucht hatten und was Ihnen wichtig war.',
      'Was beim Transfer, Hotel oder der Reiseleitung schiefging.',
      'Wie Ihre Ansprechpartnerin auf Ihre Beschwerde reagiert hat.',
      'Welche Entschädigung Sie erwarten.',
    ],
    subject: 'Reisebeschwerde zur Buchung HR-99180 (Mallorca, 03.–10. Mai)',
    expectedKeywords: ['Reisebüro', 'Transfer', 'Hotel', 'Reiseleitung', 'Erstattung'],
    reasonPara:
      'wir hatten unsere einwöchige Urlaubsreise ausdrücklich als Rundum-sorglos-Paket in Ihrem Büro gebucht, um nach einem anstrengenden Arbeitsjahr ohne Organisationsstress erholen zu können.',
    problemPara:
      'Nach unserer Ankunft am Flughafen wartete jedoch kein Transferbus auf uns, sodass wir für 65 Euro selbst ein Taxi nehmen mussten. Im Hotel erhielten wir ein Zimmer direkt über der lauten Anlieferungsrampe statt der gebuchten ruhigen Gartenseite, und eine deutschsprachige Reiseleitung war während der gesamten Woche telefonisch nicht erreichbar.',
    reactionPara:
      'Als ich nach meiner Rückkehr in Ihrer Filiale die Taxiquittung vorlegte, verwies die Mitarbeiterin jede Verantwortung von sich und erklärte, der Veranstalter vor Ort sei zuständig.',
    demandPara:
      'Ich fordere Sie als unseren Vertragspartner auf, die Taxikosten von 65 Euro zu erstatten sowie eine angemessene Reisepreisminderung innerhalb von vierzehn Tagen zu prüfen.',
  }),
  makeB2Schreiben({
    id: 'b2-schreiben-schlaflos',
    title: 'Schlaflos',
    taskType: 'Schreiben : Beschwerdebrief',
    flyerTitle: 'Schlafzentrum „Schlaflos Ade“ — Individuelles Coaching',
    flyerParagraphs: [
      'Finden Sie in vier Wochen zurück zu erholsamem Schlaf! Persönliche Schlafanalyse, ruhige Gruppenabende und individuelle Entspannungsübungen mit Psychologen.',
      'Garantierte Geld-zurück-Zufriedenheitsgarantie.',
    ],
    recipientLines: ['Zentrum Schlaflos Ade', 'Parkstraße 19', '30159 Hannover'],
    flyerContact: 'info@schlaflos-ade.de',
    promptIntro:
      'Sie haben an dem teuren Schlaf-Seminar „Schlaflos“ teilgenommen, sind aber enttäuscht. Schreiben Sie an den Anbieter.',
    bullets: [
      'Warum Sie sich für das Coaching angemeldet haben.',
      'Was an den Inhalten und Rahmenbedingungen nicht passte.',
      'Wie auf Ihre Bitte nach persönlicher Beratung reagiert wurde.',
      'Wieso Sie nun von der Geld-zurück-Garantie Gebrauch machen.',
    ],
    subject: 'Beschwerde und Antrag auf Rückerstattung zum Schlaf-Coaching',
    expectedKeywords: ['Schlaf', 'Seminar', 'Beratung', 'Garantie', 'Erstattung'],
    reasonPara:
      'seit Monaten leide ich unter Ein- und Durchschlafstörungen, weshalb mich Ihr Versprechen einer persönlichen Schlafanalyse durch erfahrene Psychologen sofort zum Kauf des Kurses für 290 Euro bewegt hat.',
    problemPara:
      'Leider beschränkten sich alle vier Abende auf allgemeine Vorträge mit Standardfolien, die man in jedem kostenlosen Ratgeber nachlesen kann. Die versprochene individuelle Analyse meines Schlaftagebuchs fand gar nicht statt, und der Raum lag zudem neben einer lauten Hauptstraße.',
    reactionPara:
      'Auf meinen Hinweis nach der dritten Sitzung versicherte mir die Kursleiterin lediglich, Entspannung brauche eben Geduld.',
    demandPara:
      'Da die zentralen Bestandteile Ihres Angebots nicht eingehalten wurden, mache ich hiermit fristgerecht von Ihrer Geld-zurück-Garantie Gebrauch und bitte um Rücküberweisung der Kursgebühr.',
  }),
  makeB2Schreiben({
    id: 'b2-schreiben-kino-sonnental',
    title: 'Kino sonnental',
    taskType: 'Schreiben : Beschwerdebrief',
    flyerTitle: 'Kino Sonnental — Kinoerlebnis mit Atmosphäre',
    flyerParagraphs: [
      'Bequeme Komfortsessel, brillante 4K-Projektion und glasklarer Raumklang, dazu frische Snacks ohne lange Warteschlangen dank Online-Buchung.',
    ],
    recipientLines: ['Kino Sonnental Betriebs GmbH', 'Kinopassage 2', '90402 Nürnberg'],
    flyerContact: 'leitung@kino-sonnental.de',
    promptIntro:
      'Ihr Kinobesuch im Kino Sonnental wurde durch mehrere Störungen verdorben. Schreiben Sie an die Kinoleitung.',
    bullets: [
      'Welchen Film Sie warum ausgewählt haben.',
      'Welche technischen und organisatorischen Probleme aufgetreten sind.',
      'Wie das Personal auf Beschwerden im Saal reagiert hat.',
      'Was Sie vom Kino als Ausgleich erwarten.',
    ],
    subject: 'Beschwerde über die Abendvorstellung am 16. Mai im Saal 1',
    expectedKeywords: ['Kino', 'Vorstellung', 'Ton', 'Tickets', 'Erstattung'],
    reasonPara:
      'auf die Premiere des neuen europäischen Spielfilms hatten meine Freunde und ich uns seit Wochen gefreut und extra vier Komfortplätze für insgesamt 68 Euro online vorbestellt.',
    problemPara:
      'Trotz unserer Online-Tickets mussten wir über fünfundzwanzig Minuten in der Eingangsschlange stehen, weil nur eine einzige Kasse besetzt war. Im Saal selbst war der Ton während des gesamten Films deutlich zu leise und von einem ständigen Brummen überlagert, und mehrere Sessel in unserer Reihe klemmten.',
    reactionPara:
      'Als zwei Gäste kurz nach Filmbeginn beim Einlasspersonal Bescheid gaben, versprach man sich darum zu kümmern, doch nichts veränderte sich.',
    demandPara:
      'Ich bitte Sie, die Technik in Saal 1 umgehend prüfen zu lassen und uns entweder den Eintrittspreis zu erstatten oder kostenlose Freikarten für einen regulären Abend auszustellen.',
  }),
  makeB2Schreiben({
    id: 'b2-schreiben-fotobuch',
    title: 'Fotobuch',
    taskType: 'Schreiben : Beschwerdebrief',
    flyerTitle: 'PrintMoment — Ihr hochwertiges Fotobuch in 3 Tagen',
    flyerParagraphs: [
      'Brillante Farben auf festem Fotopapier, stabiler Hardcover-Einband und garantierte Express-Lieferung innerhalb von 72 Stunden.',
    ],
    recipientLines: ['PrintMoment Fotodruck AG', 'Druckereistraße 8', '55116 Mainz'],
    flyerContact: 'reklamation@printmoment.de',
    promptIntro:
      'Sie haben ein Fotobuch als Geschenk bestellt, aber Lieferung und Druckqualität waren fehlerhaft. Schreiben Sie an die Firma.',
    bullets: [
      'Für welchen Anlass Sie das Fotobuch erstellt haben.',
      'Welche Druckfehler und Lieferverzögerungen aufgetreten sind.',
      'Wie der Kundenservice telefonisch reagiert hat.',
      'Welche schnelle Lösung Sie benötigen.',
    ],
    subject: 'Reklamation meiner Fotobuch-Bestellung PM-55821',
    expectedKeywords: ['Fotobuch', 'Druck', 'Lieferung', 'Geschenk', 'Neudruck'],
    reasonPara:
      'für den siebzigsten Geburtstag meiner Mutter hatte ich mit viel Mühe ein siebzigseitiges Familien-Fotobuch gestaltet und wegen des knappen Datums extra den teureren Expressversand bezahlt.',
    problemPara:
      'Leider traf das Paket erst nach acht Tagen statt nach zweiundsiebzig Stunden ein – also zu spät für die Feier. Hinzu kommt, dass alle Bilder auf den Seiten 12 bis 30 einen starken Grünstich aufweisen und zwei Seiten bereits lose aus der Bindung hängen.',
    reactionPara:
      'Als ich anrief, behauptete Ihr Mitarbeiter zunächst ohne Prüfung, die schlechten Farben lägen sicher an meinen eigenen Fotos.',
    demandPara:
      'Da die Originaldateien einwandfrei sind, bestehe ich auf einem kostenlosen, fehlerfreien Neudruck sowie der Rückerstattung des Expresszuschlags bis kommende Woche.',
  }),
  makeB2Schreiben({
    id: 'b2-schreiben-kosmetik-shop',
    title: 'Kosmetik-Shop',
    taskType: 'Schreiben : Beschwerdebrief',
    flyerTitle: 'NaturGlanz Kosmetik-Shop — Sanfte Pflege online',
    flyerParagraphs: [
      '100 % zertifizierte Naturkosmetik ohne Mikroplastik, versandkostenfrei ab 35 EUR und 30 Tage kostenloses Rückgaberecht.',
    ],
    recipientLines: ['NaturGlanz Online-Shop GmbH', 'Blütenweg 15', '69115 Heidelberg'],
    flyerContact: 'service@naturglanz-shop.de',
    promptIntro:
      'Bei Ihrer Bestellung im Kosmetik-Shop lief vieles schief. Schreiben Sie eine formelle Reklamation.',
    bullets: [
      'Was Sie bestellt haben und warum Sie diesen Shop gewählt haben.',
      'Welche Artikel beschädigt oder falsch geliefert wurden.',
      'Welche Probleme es bei der Rücksendung gibt.',
      'Was Sie vom Kundenservice fordern.',
    ],
    subject: 'Beschwerde über fehlerhafte Lieferung (Bestellung NG-20914)',
    expectedKeywords: ['Kosmetik', 'Bestellung', 'beschädigt', 'Rücksendung', 'Erstattung'],
    reasonPara:
      'weil ich empfindliche Haut habe und auf Mikroplastik verzichten möchte, habe ich bei Ihnen vier Pflegeprodukte im Wert von 64 Euro bestellt.',
    problemPara:
      'Als das Paket eintraf, war eine Glasflasche der Reinigungsmilch wegen fehlenden Polstermaterials zerbrochen und hatte den gesamten Karton durchweicht. Statt der bestellten Nachtcreme lag zudem ein völlig anderes Shampoo bei, und entgegen Ihrem Versprechen soll ich das Rücksendeporto nun selbst tragen.',
    reactionPara:
      'Auf meine erste Reklamation per E-Mail erhielt ich bislang lediglich einen Gutscheincode über fünf Euro statt einer echten Lösung.',
    demandPara:
      'Bitte senden Sie mir umgehend ein kostenloses Rücksendeetikett zu und erstatten Sie den vollständigen Betrag für die unbrauchbaren und falsch gelieferten Artikel.',
  }),
  makeB2Schreiben({
    id: 'b2-schreiben-informatik-shop',
    title: 'Informatik-Shop',
    taskType: 'Schreiben : Beschwerdebrief',
    flyerTitle: 'TechPunkt Informatik-Shop — Hardware für Profis',
    flyerParagraphs: [
      'Geprüfte Notebooks, schnelle Lieferung in 24 Stunden, kostenlose Erstkonfiguration und kompetente Telefonberatung.',
    ],
    recipientLines: ['TechPunkt Computer GmbH', 'Siliconallee 4', '01069 Dresden'],
    flyerContact: 'support@techpunkt-shop.de',
    promptIntro:
      'Sie haben im Informatik-Shop einen Laptop bestellt, der nicht richtig funktioniert. Schreiben Sie eine Beschwerde.',
    bullets: [
      'Für welchen Zweck Sie den Laptop dringend benötigt haben.',
      'Welche Mängel und Lieferprobleme aufgetreten sind.',
      'Wie die Hotline auf Ihr Problem reagiert hat.',
      'Welche Frist und Lösung Sie setzen.',
    ],
    subject: 'Mängelanzeige zu meinem Notebook-Kauf (Rechnung TP-44102)',
    expectedKeywords: ['Laptop', 'Hardware', 'Garantie', 'Reparatur', 'Frist'],
    reasonPara:
      'für meine freiberufliche Projektarbeit brauchte ich kurzfristig ein leistungsfähiges Notebook und habe mich aufgrund der zugesagten 24-Stunden-Lieferung für Ihr Haus entschieden.',
    problemPara:
      'Das Gerät kam jedoch nicht nur mit vier Tagen Verspätung an, sondern überhitzt bereits nach fünfzehn Minuten Bürobetrieb so stark, dass der Lüfter extrem laut wird und sich der Bildschirm zweimal unerwartet abgeschaltet hat. Außerdem war die angekündigte Erstkonfiguration nicht durchgeführt.',
    reactionPara:
      'In Ihrer Beratungshotline wurde ich dreimal weiterverbunden, bevor die Leitung schließlich abbrach.',
    demandPara:
      'Ich setze Ihnen hiermit eine Frist von zehn Werktagen zur Lieferung eines mängelfreien Austauschgeräts; andernfalls trete ich vom Kaufvertrag zurück.',
  }),
  makeB2Schreiben({
    id: 'b2-schreiben-tikki-takka',
    title: 'TIKKI TAKKA',
    taskType: 'Schreiben : Beschwerdebrief',
    flyerTitle: 'TIKKI TAKKA Indoor-Sport- & Fußballpark',
    flyerParagraphs: [
      'Moderne Kunstrasenplätze mit Klimaanlage, elektronischer Torzählung, sauberen Umkleiden und idealen Gruppenpaketen für Firmen und Geburtstage.',
    ],
    recipientLines: ['TIKKI TAKKA Sportarena GmbH', 'Stadionring 90', '45131 Essen'],
    flyerContact: 'events@tikkitakka-arena.de',
    promptIntro:
      'Sie haben bei TIKKI TAKKA ein Gruppenevent gebucht, waren aber mit Organisation und Anlage sehr unzufrieden. Schreiben Sie an die Geschäftsleitung.',
    bullets: [
      'Welchen Anlass Sie bei TIKKI TAKKA gefeiert haben.',
      'Was an den Plätzen, Umkleiden oder Getränken nicht in Ordnung war.',
      'Wie die Hallenaufsicht auf Ihre Reklamation reagiert hat.',
      'Welchen Preisnachlass Sie erwarten.',
    ],
    subject: 'Beschwerde über unser Firmen-Event bei TIKKI TAKKA am 12. Mai',
    expectedKeywords: ['TIKKI TAKKA', 'Platz', 'Umkleide', 'Event', 'Erstattung'],
    reasonPara:
      'für den Jahresausflug unserer zwölfköpfigen Abteilung hatten wir bei Ihnen das zweistündige Fußball-Paket inklusive Getränke-Flatrate gebucht, weil uns die modernen Kunstrasenplätze auf Ihrer Website begeistert hatten.',
    problemPara:
      'Bei unserer Ankunft war unser reservierter Platz jedoch noch zwanzig Minuten lang von einer anderen Gruppe blockiert. In unserer Halle funktionierte die Klimaanlage nicht, die elektronische Anzeigetafel war ausgeschaltet, und in den Umkleiden gab es weder warmes Wasser noch Seife.',
    reactionPara:
      'Als ich die Aufsicht darauf aufmerksam machte, hieß es bloß, am Wochenende könne kein Techniker kommen.',
    demandPara:
      'Da wir einen Großteil der gebuchten Leistungen nicht wie vereinbart nutzen konnten, bitte ich um eine Rückerstattung von dreißig Prozent des Gesamtpreises.',
  }),
  makeB2Schreiben({
    id: 'b2-schreiben-partyservice',
    title: 'Partyservice',
    taskType: 'Schreiben : Beschwerdebrief',
    flyerTitle: 'Partyservice Gaumenfreude — Catering für jeden Anlass',
    flyerParagraphs: [
      'Frische kalte und warme Buffets, pünktliche Lieferung inklusive Geschirr, vegetarische und vegane Spezialitäten nach Wunsch.',
    ],
    recipientLines: ['Gaumenfreude Catering GmbH', 'Genussstraße 12', '86150 Augsburg'],
    flyerContact: 'info@gaumenfreude-catering.de',
    promptIntro:
      'Der gebuchte Partyservice hat Ihre Familienfeier durch Verspätung und fehlendes Essen stark beeinträchtigt. Schreiben Sie eine Beschwerde.',
    bullets: [
      'Für welche Feier Sie das Catering bestellt hatten.',
      'Was bei Lieferung, Temperatur und Auswahl schiefgelaufen ist.',
      'Wie der Fahrer bzw. das Büro reagiert hat.',
      'Welche Rechnungskürzung Sie verlangen.',
    ],
    subject: 'Reklamation zu unserer Catering-Lieferung vom 09. Mai (Auftrag GF-812)',
    expectedKeywords: ['Partyservice', 'Buffet', 'Verspätung', 'vegetarisch', 'Preisnachlass'],
    reasonPara:
      'für das dreißigköpfige Jubiläum meiner Eltern hatte ich bei Ihnen ein warmes und kaltes Buffet inklusive besonderer veganer Vorspeisen für 18:30 Uhr bestellt.',
    problemPara:
      'Das Catering traf jedoch mit über einer Stunde Verspätung erst um 19:40 Uhr ein, als unsere Gäste bereits sehr hungrig waren. Obendrein waren die warmen Hauptgerichte nur noch lauwarm, das vereinbarte Geschirr fehlte vollständig, und für unsere vier veganen Gäste gab es lediglich einen kleinen grünen Salat.',
    reactionPara:
      'Als ich noch am Abend im Notdienst anrief, erklärte man mir lapidar, im Stadtverkehr könne man keine Pünktlichkeit garantieren.',
    demandPara:
      'Ich bin nicht bereit, unter diesen Umständen den vollen Rechnungsbetrag zu zahlen, und fordere eine schriftliche Korrektur der Rechnung mit einem Nachlass von mindestens dreißig Prozent.',
  }),
  makeB2Schreiben({
    id: 'b2-schreiben-spiele-aus-aller-welt',
    title: 'Spiele aus aller Welt',
    taskType: 'Schreiben : Beschwerdebrief',
    flyerTitle: 'Messe „Spiele aus aller Welt“ — Brett- und Familienspaß',
    flyerParagraphs: [
      'Über 200 Spieltische zum kostenlosen Ausprobieren, kompetente Erklär-Guides an jedem Stand und ruhige Familienecke für Kinder.',
    ],
    recipientLines: ['Messegesellschaft Spiel & Kultur', 'Messeplatz 4', '76137 Karlsruhe'],
    flyerContact: 'besucher@spiele-aller-welt.de',
    promptIntro:
      'Sie haben die Veranstaltung „Spiele aus aller Welt“ besucht, waren aber sehr enttäuscht. Schreiben Sie an den Veranstalter.',
    bullets: [
      'Warum Sie die Messe mit Ihrer Familie besucht haben.',
      'Welche Mängel Sie an den Tischen, bei den Guides und Preisen erlebt haben.',
      'Wie das Personal am Infostand reagiert hat.',
      'Was Sie sich für das nächste Jahr oder als Erstattung wünschen.',
    ],
    subject: 'Kritik und Beschwerde zur Messe „Spiele aus aller Welt“',
    expectedKeywords: ['Spiele', 'Messe', 'Tische', 'Eintritt', 'Familie'],
    reasonPara:
      'als leidenschaftliche Brettspiel-Familie wollten wir am Samstag neue internationale Spiele testen und haben deshalb vier Tageskarten inklusive Parkplatz bezahlt.',
    problemPara:
      'Leider waren fast alle Spieltische dauerhaft überfüllt, weil deutlich zu viele Besucher in die enge Halle gelassen wurden. An den wenigen freien Tischen fehlten vollständige Spielanleitungen, und von den beworbenen Erklär-Guides war weit und breit niemand zu sehen.',
    reactionPara:
      'Am Infostand zuckte man auf unsere Nachfrage nur mit den Schultern und verwies auf den großen Andrang am Wochenende.',
    demandPara:
      'Ich empfehle Ihnen dringend ein Zeitfenster-Ticketsystem für das nächste Jahr und bitte angesichts der unzumutbaren Bedingungen um die Erstattung der Hälfte unseres Eintrittspreises.',
  }),
  makeB2Schreiben({
    id: 'b2-schreiben-schlafen-kann-man-lernen',
    title: 'Schlafen kann man\nlernen',
    taskType: 'Schreiben : Beschwerdebrief',
    flyerTitle: 'Workshop „Schlafen kann man lernen“ — Endlich ausgeschlafen!',
    flyerParagraphs: [
      'Wissenschaftlich fundiertes Tagesseminar in kleiner Runde, persönliche Einzelanalyse Ihrer Schlafgewohnheiten und umfangreiches Handbuch inklusive.',
    ],
    recipientLines: ['Akademie für Gesundheit GmbH', 'Allee am Park 11', '34117 Kassel'],
    flyerContact: 'seminar@gesundheit-kassel.de',
    promptIntro:
      'Der Workshop „Schlafen kann man lernen“ hat Ihre Erwartungen überhaupt nicht erfüllt. Schreiben Sie an den Veranstalter.',
    bullets: [
      'Aus welchem Grund Sie dieses Seminar besucht haben.',
      'Was an Inhalt, Gruppengröße und Unterlagen mangelhaft war.',
      'Wie die Seminarleitung auf Hinweise aus der Gruppe reagierte.',
      'Welche Rückerstattung Sie verlangen.',
    ],
    subject: 'Beschwerde über den Workshop „Schlafen kann man lernen“ am 10. Mai',
    expectedKeywords: ['Schlafen', 'Workshop', 'Handbuch', 'Gruppe', 'Erstattung'],
    reasonPara:
      'da ich beruflich oft Schichtdienst arbeite, suchte ich dringend nach praxisnahen Strategien zur besseren Regeneration und habe mich wegen der versprochenen Einzelanalyse angemeldet.',
    problemPara:
      'Tatsächlich nahmen statt einer kleinen Gruppe über dreißig Personen teil, sodass persönliche Fragen gar nicht besprochen werden konnten. Der Referent verbrachte zudem einen Großteil des Nachmittags damit, teure Nahrungsergänzungsmittel zu bewerben, und das angekündigte Handbuch wurde mangels Drucks nicht ausgegeben.',
    reactionPara:
      'Als einige Teilnehmer baten, zur eigentlichen Schlafmedizin zurückzukehren, erklärte der Leiter gereizt, dies gehöre nun einmal zu seinem Gesamtkonzept.',
    demandPara:
      'Ich sehe hierin eine klare Abweichung von Ihrer Ausschreibung und bitte um eine Rückerstattung von mindestens fünfzig Prozent der Seminargebühr.',
  }),
  makeB2Schreiben({
    id: 'b2-schreiben-rundum-sorglos-unterwegs',
    title: 'Rundum sorglos\nunterwegs',
    taskType: 'Schreiben : Beschwerdebrief',
    flyerTitle: 'Reiseversicherung „Rundum sorglos unterwegs“',
    flyerParagraphs: [
      'Voller Schutz bei Reiseabbruch, Gepäckverlust und Arztkosten im Ausland – unkomplizierte Schadensmeldung per App und Auszahlung innerhalb von 5 Werktagen.',
    ],
    recipientLines: ['SicherReisen Versicherung AG', 'Versicherungsplatz 8', '50679 Köln'],
    flyerContact: 'schaden@sicherreisen-ag.de',
    promptIntro:
      'Trotz Ihres Schutzpakets „Rundum sorglos unterwegs“ weigert sich die Versicherung zu zahlen. Schreiben Sie eine formelle Beschwerde.',
    bullets: [
      'Wann und warum Sie diesen Tarif abgeschlossen haben.',
      'Welcher Schaden im Urlaub entstanden ist.',
      'Welche Probleme es bei der Bearbeitung und Kommunikation gab.',
      'Welche Zahlung Sie innerhalb welcher Frist erwarten.',
    ],
    subject: 'Beschwerde über Ablehnung meines Leistungsantrags (Police RS-90432)',
    expectedKeywords: ['Versicherung', 'Gepäck', 'Auszahlung', 'Belege', 'Frist'],
    reasonPara:
      'vor unserer dreiwöchigen Fernreise habe ich bewusst Ihren Premium-Schutz abgeschlossen, um im Ernstfall schnell und unbürokratisch abgesichert zu sein.',
    problemPara:
      'Auf dem Hinflug ging mein Koffer für vier Tage verloren, sodass ich notwendige Kleidung und Hygieneartikel im Wert von 190 Euro vor Ort kaufen musste. Obwohl ich alle Quittungen sowie die Verlustmeldung der Fluggesellschaft noch am selben Tag über Ihre App hochgeladen habe, warten wir nun schon seit fünf Wochen auf eine Auszahlung.',
    reactionPara:
      'Gestern erhielt ich lediglich eine pauschale Ablehnung mit dem Hinweis, Quittungen müssten im Original per Post gesendet werden – obwohl Sie ausdrücklich mit digitaler App-Abwicklung werben.',
    demandPara:
      'Alle Belege liegen Ihnen digital lesbar vor. Ich bitte Sie daher um erneute Prüfung und Überweisung des erstattungsfähigen Betrags von 190 Euro innerhalb von zehn Tagen.',
  }),
  makeB2Schreiben({
    id: 'b2-schreiben-digibike',
    title: 'DIGIBIKE',
    taskType: 'Schreiben : Beschwerdebrief',
    flyerTitle: 'DIGIBIKE — Ihr smartes E-Bike für Stadt & Tour',
    flyerParagraphs: [
      'Reichweite bis 110 km, integrierter Diebstahlschutz per GPS-App, wartungsarmer Riemenantrieb und kostenloser Vor-Ort-Reparaturservice im ersten Jahr.',
    ],
    recipientLines: ['DIGIBIKE Mobility GmbH', 'Radweg 22', '48143 Münster'],
    flyerContact: 'service@digibike-bikes.de',
    promptIntro:
      'Ihr neues E-Bike von DIGIBIKE weist mehrere technische Fehler auf und der Service reagiert nicht. Schreiben Sie eine Beschwerde.',
    bullets: [
      'Warum Sie sich für das Modell DIGIBIKE entschieden haben.',
      'Welche Mängel am Akku, der App oder dem Rad aufgetreten sind.',
      'Welche Erfahrungen Sie mit dem Reparaturservice gemacht haben.',
      'Welche konkrete Maßnahme Sie nun verlangen.',
    ],
    subject: 'Reklamation zu meinem E-Bike DIGIBIKE City S (Rahmen-Nr. DB-7812)',
    expectedKeywords: ['DIGIBIKE', 'Akku', 'GPS', 'Reparatur', 'Umtausch'],
    reasonPara:
      'für meinen täglichen fünfzehn Kilometer langen Arbeitsweg hatte ich im April Ihr E-Bike gekauft, weil mich vor allem die hohe Reichweite und der mobile Vor-Ort-Service überzeugt haben.',
    problemPara:
      'Bereits nach zwei Wochen fiel die Akku-Reichweite trotz voller Ladung auf knapp fünfunddreißig Kilometer ab. Zudem verliert die GPS-App ständig die Verbindung zum Fahrrad, sodass sich das elektronische Schloss morgens zweimal gar nicht öffnen ließ und ich zu spät zur Arbeit kam.',
    reactionPara:
      'Auf meine Online-Serviceanfrage vor zwölf Tagen hat sich bis heute kein mobiler Techniker bei mir gemeldet.',
    demandPara:
      'Ich fordere Sie auf, innerhalb von sieben Tagen einen verbindlichen Vor-Ort-Termin zu bestätigen oder mir ein funktionierendes Ersatzrad zur Verfügung zu stellen.',
  }),
  makeB2Schreiben({
    id: 'b2-schreiben-fitwatch',
    title: 'FITWATCH',
    taskType: 'Schreiben : Beschwerdebrief',
    flyerTitle: 'FITWATCH Pro 3 — Ihr smarter Gesundheitscoach am Handgelenk',
    flyerParagraphs: [
      'Präzise Herzfrequenzmessung, wasserdicht bis 50 Meter, 14 Tage Akkulaufzeit und automatische Synchronisierung mit allen gängigen Smartphones.',
    ],
    recipientLines: ['FitTech Electronics GmbH', 'Ringstraße 77', '80331 München'],
    flyerContact: 'support@fittech-wear.de',
    promptIntro:
      'Ihre neue FITWATCH misst ungenau und der Akku hält kaum zwei Tage. Schreiben Sie eine Reklamation an den Hersteller.',
    bullets: [
      'Warum Sie genau diese Sportuhr gekauft haben.',
      'Welche Defekte beim Tragen und Laden aufgetreten sind.',
      'Wie der Händler oder Support auf Ihre Anfrage reagiert hat.',
      'Welche Lösung (Umtausch oder Geld zurück) Sie verlangen.',
    ],
    subject: 'Reklamation meiner Sportuhr FITWATCH Pro 3 (Bestell-Nr. FW-3391)',
    expectedKeywords: ['FITWATCH', 'Akku', 'Messung', 'Garantie', 'Erstattung'],
    reasonPara:
      'als regelmäßiger Schwimmer und Läufer habe ich mich vor drei Wochen für Ihre Uhr entschieden, da eine vierzehntägige Akkulaufzeit und volle Wasserdichtigkeit versprochen wurden.',
    problemPara:
      'Schon beim ersten Schwimmtraining beschlug jedoch das Display von innen, und die Uhr zählt Schritte selbst dann weiter, wenn ich im Zug sitze. Zudem entlädt sich der Akku inzwischen innerhalb von nur vierzig Stunden komplett, und die Verbindung zum Smartphone bricht ständig ab.',
    reactionPara:
      'Ihr E-Mail-Support empfahl mir lediglich ein Zurücksetzen auf Werkseinstellungen, was jedoch keinerlei Besserung brachte.',
    demandPara:
      'Da das Gerät offensichtlich fehlerhaft produziert wurde, bitte ich im Rahmen der gesetzlichen Gewährleistung um die vollständige Rückerstattung des Kaufpreises gegen Rücksendung der Uhr.',
  }),
  makeB2Schreiben({
    id: 'b2-schreiben-nachbarschaft-vernetzt',
    title: 'Unsere Nachbarschaft\nvernetzt sich',
    taskType: 'Schreiben : Beschwerdebrief',
    flyerTitle: 'Plattform „Unsere Nachbarschaft vernetzt sich“',
    flyerParagraphs: [
      'Werkzeuge teilen, Einkäufe erledigen, Nachhilfe finden – sicher, werbefrei, geprüft durch Postident und kostenlos für alle Stadtteile.',
    ],
    recipientLines: ['NachbarNet Portal GmbH', 'Kiezweg 4', '10435 Berlin'],
    flyerContact: 'team@nachbarschaft-vernetzt.de',
    promptIntro:
      'Die Plattform „Unsere Nachbarschaft vernetzt sich“ hält ihre Versprechen bezüglich Datenschutz und Kostenfreiheit nicht ein. Schreiben Sie an den Betreiber.',
    bullets: [
      'Warum Sie sich bei der Plattform registriert haben.',
      'Welche störenden Entwicklungen (Werbung, Gebühren, Spam) Sie beobachtet haben.',
      'Was Sie von einer guten Nachbarschaftsplattform erwarten.',
      'Welche Konsequenzen Sie ankündigen, falls nichts geändert wird.',
    ],
    subject: 'Beschwerde über unerwünschte Werbung und versteckte Gebühren',
    expectedKeywords: ['Nachbarschaft', 'Plattform', 'Werbung', 'Datenschutz', 'Konto'],
    reasonPara:
      'vor vier Monaten bin ich Ihrem Portal beigetreten, weil ich in meinem neuen Viertel gern nette Nachbarn kennenlernen und gelegentlich eine Bohrmaschine ausleihen oder älteren Menschen beim Einkaufen helfen wollte.',
    problemPara:
      'Inzwischen besteht der Feed jedoch fast ausschließlich aus kommerziellen Kleinanzeigen von Handwerksfirmen, obwohl das Portal ausdrücklich als werbefrei angekündigt wurde. Außerdem muss man seit Kurzem fünf Euro zahlen, um mehr als zwei Nachrichten pro Woche schreiben zu dürfen, und ich erhalte verdächtige Spam-Anfragen von ungeprüften Profilen.',
    reactionPara:
      'Auf meinen Beitrag im Hilfeforum wurde dieser ohne jede Begründung gelöscht.',
    demandPara:
      'Bitte stellen Sie die angekündigte Werbefreiheit sowie eine verlässliche Nutzerprüfung wieder her und löschen Sie andernfalls mein gesamtes Konto inklusive aller gespeicherten Daten.',
  }),
];

export const B2_SPRECHEN_FULL: SprechenExercise[] = [
  {
    id: 'b2-sprechen-teil1',
    level: 'B2',
    category: 'sprechen',
    title: 'Teil 1',
    partLabel: 'Sprechen · Teil 1 · Präsentation',
    durationMinutes: 6,
    overview:
      'Im ersten Teil der mündlichen Prüfung halten Sie eine kurze, frei vorgetragene Präsentation (ca. 3 Minuten) über ein persönliches Thema und beantworten anschließend Fragen Ihres Gesprächspartners.',
    tasks: [
      {
        heading: 'Mögliche Themen für Ihre Präsentation',
        description:
          'Wählen Sie eines der vertrauten Themen aus und strukturieren Sie Ihren Vortrag in Einleitung, persönliche Eindrücke und Fazit.',
        prompts: [
          'Ein Buch oder ein Film, der Sie besonders beeindruckt hat (Handlung, Hauptfigur, warum empfehlenswert)',
          'Eine Reise oder Stadt, die Ihnen in Erinnerung geblieben ist',
          'Ein wichtiges Ereignis oder ein bedeutender Mensch in Ihrem Leben',
          'Ein Sportereignis oder ein Hobby, das Ihren Alltag bereichert',
        ],
      },
      {
        heading: 'Rückfragen beantworten',
        description:
          'Nach Ihrem Kurzvortrag stellt Ihnen Ihr Partner ein bis zwei gezielte Nachfragen; anschließend wechseln die Rollen.',
        prompts: [
          'Begründen Sie Ihre Meinung anhand konkreter Beispiele',
          'Reagieren Sie offen und spontan auf das Interesse des Partners',
        ],
      },
    ],
    redemittel: [
      {
        category: 'Einstieg & Gliederung',
        phrases: [
          'Ich möchte Ihnen heute ein Thema vorstellen, das mich sehr beeindruckt hat, nämlich ...',
          'Zunächst erzähle ich kurz, worum es geht, und anschließend erkläre ich, warum es mir so gut gefallen hat.',
        ],
      },
      {
        category: 'Details & Begründung',
        phrases: [
          'Besonders fasziniert hat mich dabei, dass ...',
          'Ein unvergesslicher Moment war für mich, als ...',
        ],
      },
      {
        category: 'Schluss & Überleitung',
        phrases: [
          'Zusammenfassend kann ich dieses Buch / diesen Ort jedem wärmstens empfehlen.',
          'Vielen Dank für Ihre Aufmerksamkeit – haben Sie noch Fragen dazu?',
        ],
      },
    ],
  },
  {
    id: 'b2-sprechen-teil2-3',
    level: 'B2',
    category: 'sprechen',
    title: 'Teil 2 + 3',
    partLabel: 'Sprechen · Teil 2 (Diskussion) & Teil 3 (Planung)',
    durationMinutes: 10,
    overview:
      'In Teil 2 diskutieren Sie etwa 5 Minuten über einen kurzen Sachtext. In Teil 3 planen Sie gemeinsam ein konkretes Projekt oder Ereignis und einigen sich auf verbindliche Details.',
    tasks: [
      {
        heading: 'Teil 2: Diskussion über einen Zeitungsartikel',
        description:
          'Fassen Sie den Inhalt des kurzen Artikels mit eigenen Worten zusammen, nehmen Sie Stellung und gehen Sie aktiv auf die Argumente Ihres Partners ein.',
        prompts: [
          'Thema 1: „Autofreie Innenstädte — Gewinn für Lebensqualität oder Problem für Geschäfte?“',
          'Thema 2: „Homeoffice vs. Büro — Wie arbeiten wir in Zukunft am besten?“',
          'Thema 3: „Fast Food und Fertiggerichte — Warum kochen immer weniger junge Leute selbst?“',
        ],
      },
      {
        heading: 'Teil 3: Gemeinsam etwas planen',
        description:
          'Entwickeln Sie Schritt für Schritt einen realisierbaren Plan (Wer macht was? Wann? Wo? Kosten? Einladungen? Programm?).',
        prompts: [
          'Einen internationalen Kochabend für Ihren Deutschkurs organisieren',
          'Einen Tagesausflug für neue Kolleginnen und Kollegen planen',
          'Ein Abschiedsgeschenk und eine kleine Feier für Ihre Kursleiterin vorbereiten',
        ],
      },
    ],
    redemittel: [
      {
        category: 'Standpunkt & Widerspruch (Teil 2)',
        phrases: [
          'In dem Artikel geht es um die Frage, ob ...',
          'Aus meiner Sicht überwiegen die Vorteile, weil ...',
          'Da bin ich anderer Meinung: Man muss bedenken, dass ...',
          'Einerseits hast du recht, andererseits darf man nicht übersehen, dass ...',
        ],
      },
      {
        category: 'Vorschläge & Einigung (Teil 3)',
        phrases: [
          'Sollen wir zuerst überlegen, welcher Termin für alle passt?',
          'Das halte ich für eine sehr gute Idee! Ich könnte mich um die Getränke kümmern.',
          'Gut, dann fassen wir zusammen: Wir treffen uns am Samstag um 16 Uhr.',
        ],
      },
    ],
  },
  {
    id: 'b2-sprechen-struktur-2-3',
    level: 'B2',
    category: 'sprechen',
    title: 'Struktur 2 + 3',
    partLabel: 'Sprechen · Prüfungsstrategie & Musteraufbau 2 + 3',
    durationMinutes: 10,
    overview:
      'Dieser Leitfaden trainiert den idealen Gesprächsablauf für Teil 2 (Meinungsaustausch) und Teil 3 (Gemeinsame Planung), damit Sie flüssig moderieren, reagieren und überzeugen.',
    tasks: [
      {
        heading: '5-Schritte-Struktur für Teil 2 (Diskussion)',
        description:
          'Folgen Sie im Gespräch einem klaren roten Faden, statt bloß Monologe zu halten.',
        prompts: [
          '1. Kurze Kernaussage des Textes in 2 Sätzen zusammenfassen',
          '2. Eigene Erfahrung oder persönliches Beispiel einbringen',
          '3. Vor- und Nachteile sachlich gegeneinander abwägen',
          '4. Aktiv nach der Meinung des Partners fragen („Wie siehst du das?“)',
          '5. Gemeinsames Fazit oder Kompromiss formulieren',
        ],
      },
      {
        heading: 'Checkliste für Teil 3 (Gemeinsame Planung)',
        description:
          'Decken Sie gemeinsam mindestens vier organisatorische W-Fragen vollständig ab und verteilen Sie Aufgaben fair.',
        prompts: [
          'Wann & Wo? (Datum, Uhrzeit, Schlechtwetter-Alternative)',
          'Wer wird eingeladen und wie informieren wir alle?',
          'Was wird gegessen/getrunken und wer bezahlt wie viel?',
          'Welche Aufgaben übernehmen Sie, welche Ihr Partner?',
        ],
      },
    ],
    redemittel: [
      {
        category: 'Gespräch aktiv lenken',
        phrases: [
          'Darf ich kurz an deinen Punkt anknüpfen?',
          'Welcher Vorschlag gefällt dir für den Ort am besten?',
          'Wenn ich dich richtig verstehe, schlägst du vor, dass ...',
        ],
      },
      {
        category: 'Kompromisse & Abschluss',
        phrases: [
          'Das wäre ein fairer Kompromiss für beide Seiten.',
          'Dann sind wir uns in allen Punkten einig — ich übernehme also die Einkäufe und du die Einladungen.',
        ],
      },
    ],
  },
];
