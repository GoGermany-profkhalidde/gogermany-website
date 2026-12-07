import type { TelcA1OfficialExam } from '../../types/telcLevels';

export const TELC_A1_EXAMS_PART_1: TelcA1OfficialExam[] = [
  /* ==========================================================================
   * TELC A1 — MODELLPRÜFUNG 1 (Gratis testen): Kennenlernen, Wohnen & Alltag
   * ======================================================================== */
  {
    id: 'telc-a1-modell-1',
    level: 'A1',
    examNumber: 1,
    label: 'telc Deutsch A1 · Modellprüfung 1',
    themeDe: 'Kennenlernen, Wohnen & Alltag',
    themeAr: 'التعارف والسكن والحياة اليومية',
    isFreeForGuests: true,
    hoeren: {
      teil1: {
        instructionDe:
          'Sie hören sechs kurze Alltagsgespräche (1–6). Wählen Sie jeweils die richtige Antwort (a, b oder c).',
        transcript: [
          { speaker: 'Gespräch 1', text: 'Mann: Entschuldigung, wie spät ist es bitte? – Frau: Es ist Viertel vor drei. – Mann: Oh, um drei Uhr kommt mein Bus! Danke!' },
          { speaker: 'Gespräch 2', text: 'Frau: Woher kommst du, Omar? – Mann: Ich komme aus Marokko, aus Casablanca. Aber jetzt wohne ich in Köln.' },
          { speaker: 'Gespräch 3', text: 'Kunde: Was kostet der rote Stuhl hier? – Verkäufer: Er kostet 45 Euro. Der weiße Tisch daneben kostet 90 Euro.' },
          { speaker: 'Gespräch 4', text: 'Freundin: Wie viele Zimmer hat deine neue Wohnung? – Freund: Zwei Zimmer, eine Küche und ein kleines Bad. Und einen Balkon!' },
          { speaker: 'Gespräch 5', text: 'Mann: Wann stehst du morgens auf? – Frau: Unter der Woche immer um halb sieben. Am Sonntag erst um neun Uhr.' },
          { speaker: 'Gespräch 6', text: 'Nachbar: Ist das Ihr Fahrrad im Hof? – Frau: Nein, mein Fahrrad ist blau. Das grüne Rad gehört Herrn Weber.' },
        ],
        items: [
          { number: 1, prompt: 'Wie spät ist es jetzt?', options: { a: '14:15 Uhr.', b: '14:45 Uhr.', c: '15:00 Uhr.' }, correctKey: 'b', explanationDe: 'Viertel vor drei bedeutet 14:45 Uhr.' },
          { number: 2, prompt: 'Wo wohnt Omar jetzt?', options: { a: 'In Casablanca.', b: 'In Berlin.', c: 'In Köln.' }, correctKey: 'c', explanationDe: 'Er kommt aus Casablanca, wohnt aber jetzt in Köln.' },
          { number: 3, prompt: 'Wie viel kostet der rote Stuhl?', options: { a: '45 Euro.', b: '54 Euro.', c: '90 Euro.' }, correctKey: 'a', explanationDe: 'Der rote Stuhl kostet 45 Euro.' },
          { number: 4, prompt: 'Wie viele Zimmer hat die neue Wohnung?', options: { a: 'Ein Zimmer.', b: 'Zwei Zimmer.', c: 'Drei Zimmer.' }, correctKey: 'b', explanationDe: 'Zwei Zimmer, Küche, Bad und Balkon.' },
          { number: 5, prompt: 'Wann steht die Frau am Montag auf?', options: { a: 'Um 6:30 Uhr.', b: 'Um 7:30 Uhr.', c: 'Um 9:00 Uhr.' }, correctKey: 'a', explanationDe: 'Unter der Woche immer um halb sieben (6:30 Uhr).' },
          { number: 6, prompt: 'Welche Farbe hat das Fahrrad der Frau?', options: { a: 'Grün.', b: 'Blau.', c: 'Rot.' }, correctKey: 'b', explanationDe: 'Ihr Fahrrad ist blau.' },
        ],
      },
      teil2: {
        instructionDe:
          'Sie hören vier Durchsagen am Bahnhof, am Flughafen oder im Supermarkt (7–10). Ist die Aussage richtig oder falsch?',
        transcript: [
          { speaker: 'Durchsage 7 (Bahnhof)', text: 'Achtung auf Gleis 5: Der Zug nach Hamburg fährt heute um 11:20 Uhr ab. Bitte einsteigen!' },
          { speaker: 'Durchsage 8 (Supermarkt)', text: 'Liebe Kunden, heute kostet ein Kilo Bananen nur 1,29 Euro. Wir haben bis 20 Uhr geöffnet.' },
          { speaker: 'Durchsage 9 (Flughafen)', text: 'Frau Nadia Benali, gebucht nach Paris, bitte kommen Sie sofort zum Informationsschalter in Halle A.' },
          { speaker: 'Durchsage 10 (Kaufhaus)', text: 'Achtung: Das Kaufhaus schließt in zehn Minuten. Bitte gehen Sie jetzt zu den Kassen im Erdgeschoss.' },
        ],
        items: [
          { number: 7, statement: 'Der Zug nach Hamburg fährt von Gleis 5 ab.', correctKey: 'richtig', explanationDe: 'In der Durchsage wird Gleis 5 genannt.' },
          { number: 8, statement: 'Der Supermarkt schließt heute um 18 Uhr.', correctKey: 'falsch', explanationDe: 'Er hat bis 20 Uhr geöffnet.' },
          { number: 9, statement: 'Frau Benali soll zum Informationsschalter in Halle A kommen.', correctKey: 'richtig', explanationDe: 'Sie wird gebeten, nach Halle A zu kommen.' },
          { number: 10, statement: 'Die Kassen sind im zweiten Stock.', correctKey: 'falsch', explanationDe: 'Die Kassen sind im Erdgeschoss.' },
        ],
      },
      teil3: {
        instructionDe:
          'Sie hören fünf Telefonnachrichten auf dem Anrufbeantworter (11–15). Wählen Sie a, b oder c.',
        transcript: [
          { speaker: 'Nachricht 11', text: 'Hallo Paul, hier ist Lisa. Meine neue Handynummer ist 0172 448190. Ruf mich bitte heute Abend an!' },
          { speaker: 'Nachricht 12', text: 'Guten Tag Herr Salem, hier ist die Hausverwaltung. Ihr neuer Briefkastenschlüssel ist fertig. Sie können ihn am Donnerstag ab 9 Uhr abholen.' },
          { speaker: 'Nachricht 13', text: 'Hallo Mama, hier ist Jonas! Ich komme heute nicht um 18 Uhr, sondern erst um 19 Uhr zum Abendessen. Bis gleich!' },
          { speaker: 'Nachricht 14', text: 'Hallo Mina, hier ist Katja. Kannst du morgen bitte Brot und Milch mitbringen? Kaffee haben wir noch genug.' },
          { speaker: 'Nachricht 15', text: 'Guten Tag, hier ist die Post. Wir konnten Ihr Paket nicht abgeben. Es liegt bei Ihrem Nachbarn Herrn Klein im ersten Stock.' },
        ],
        items: [
          { number: 11, prompt: 'Wann soll Paul Lisa anrufen?', options: { a: 'Heute Mittag.', b: 'Heute Abend.', c: 'Morgen früh.' }, correctKey: 'b', explanationDe: 'Lisa sagt: Ruf mich bitte heute Abend an.' },
          { number: 12, prompt: 'Wann kann Herr Salem den Schlüssel abholen?', options: { a: 'Am Dienstag.', b: 'Am Mittwoch.', c: 'Am Donnerstag.' }, correctKey: 'c', explanationDe: 'Am Donnerstag ab 9 Uhr.' },
          { number: 13, prompt: 'Wann kommt Jonas zum Abendessen?', options: { a: 'Um 18 Uhr.', b: 'Um 19 Uhr.', c: 'Um 20 Uhr.' }, correctKey: 'b', explanationDe: 'Er kommt erst um 19 Uhr.' },
          { number: 14, prompt: 'Was soll Mina mitbringen?', options: { a: 'Kaffee und Kuchen.', b: 'Brot und Milch.', c: 'Äpfel und Käse.' }, correctKey: 'b', explanationDe: 'Brot und Milch; Kaffee ist noch da.' },
          { number: 15, prompt: 'Wo ist das Paket?', options: { a: 'In der Postfiliale.', b: 'Im Erdgeschoss.', c: 'Bei Herrn Klein im 1. Stock.' }, correctKey: 'c', explanationDe: 'Es liegt bei Nachbar Herrn Klein im ersten Stock.' },
        ],
      },
    },
    lesen: {
      teil1: {
        instructionDe: 'Lesen Sie die zwei kurzen Nachrichten und entscheiden Sie: richtig oder falsch (16–20)?',
        texts: [
          {
            id: 'a1-1-t1',
            title: 'E-Mail von Anna',
            body: 'Hallo Samir,\nwie geht es dir? Am Samstag habe ich Geburtstag und mache eine kleine Party in meiner neuen Wohnung in der Parkstraße 8. Die Party beginnt um 18 Uhr. Es gibt Pizza, Salat und Musik. Kannst du kommen? Bring bitte nichts mit – nur gute Laune!\nLiebe Grüße\nAnna',
          },
          {
            id: 'a1-1-t2',
            title: 'Zettel an der Haustür',
            body: 'Liebe Nachbarn!\nAm Freitag von 9 bis 12 Uhr putzt eine Firma unser Treppenhaus. Bitte stellen Sie keine Schuhe und keine Kinderwagen in den Flur.\nVielen Dank!\nHausmeister Herr Schulz',
          },
        ],
        items: [
          { number: 16, statement: 'Anna feiert am Samstag ihren Geburtstag.', correctKey: 'richtig', explanationDe: 'Am Samstag hat Anna Geburtstag.' },
          { number: 17, statement: 'Die Party von Anna beginnt um 15 Uhr.', correctKey: 'falsch', explanationDe: 'Sie beginnt um 18 Uhr.' },
          { number: 18, statement: 'Samir soll einen Kuchen zur Party mitbringen.', correctKey: 'falsch', explanationDe: 'Anna schreibt: Bring bitte nichts mit.' },
          { number: 19, statement: 'Am Freitagvormittag wird das Treppenhaus geputzt.', correctKey: 'richtig', explanationDe: 'Am Freitag von 9 bis 12 Uhr.' },
          { number: 20, statement: 'Am Freitag sollen Schuhe im Flur stehen bleiben.', correctKey: 'falsch', explanationDe: 'Man soll keine Schuhe in den Flur stellen.' },
        ],
      },
      teil2: {
        instructionDe: 'Lesen Sie die fünf Situationen (21–25). Welche Internetseite (a oder b) passt?',
        items: [
          {
            number: 21,
            situation: 'Sie möchten eine günstige Wohnung in Berlin mieten.',
            adA: { url: 'www.berlin-mieten-jetzt.de', title: 'Wohnungen in Berlin', body: '1- bis 3-Zimmer-Wohnungen zur Miete in allen Stadtteilen. Ab 420 €.' },
            adB: { url: 'www.hotel-berlin-urlaub.de', title: 'Hotels in Berlin', body: 'Schöne Hotelzimmer im Zentrum für Ihren Kurzurlaub ab 69 € pro Nacht.' },
            correctKey: 'a',
            explanationDe: 'Seite a bietet Mietwohnungen an, Seite b nur Hotels.',
          },
          {
            number: 22,
            situation: 'Sie möchten am Abend einen Deutschkurs A1 besuchen.',
            adA: { url: 'www.vhs-morgen.de', title: 'Deutsch am Vormittag', body: 'A1-Intensivkurs Montag bis Freitag von 9:00 bis 12:15 Uhr.' },
            adB: { url: 'www.sprachschule-abend.de', title: 'Deutsch am Abend', body: 'A1-Kurs Dienstag und Donnerstag von 18:30 bis 20:30 Uhr.' },
            correctKey: 'b',
            explanationDe: 'Seite b bietet den A1-Kurs am Abend an.',
          },
          {
            number: 23,
            situation: 'Sie brauchen ein neues Bett und einen Tisch für Ihre Wohnung.',
            adA: { url: 'www.moebel-paradies.de', title: 'Möbel günstig kaufen', body: 'Betten, Tische, Stühle und Schränke. Schnelle Lieferung.' },
            adB: { url: 'www.garten-blumen-welt.de', title: 'Alles für den Garten', body: 'Blumen, Bäume und Gartengeräte für Frühling und Sommer.' },
            correctKey: 'a',
            explanationDe: 'Bei Möbel-Paradies gibt es Betten und Tische.',
          },
          {
            number: 24,
            situation: 'Sie möchten wissen, wie das Wetter morgen in München wird.',
            adA: { url: 'www.bahn-fahrplan.de', title: 'Züge nach München', body: 'Alle Abfahrtszeiten und günstige Tickets nach München.' },
            adB: { url: 'www.wetter-aktuell.de', title: 'Wetterbericht Deutschland', body: 'Sonne oder Regen? Temperaturen heute und morgen für jede Stadt.' },
            correctKey: 'b',
            explanationDe: 'Auf wetter-aktuell.de steht der Wetterbericht für morgen.',
          },
          {
            number: 25,
            situation: 'Sie suchen eine Telefonnummer von einem Zahnarzt in Ihrer Stadt.',
            adA: { url: 'www.aerzte-verzeichnis.de', title: 'Ärzte in Ihrer Nähe', body: 'Adressen, Sprechzeiten und Telefonnummern von Hausärzten und Zahnärzten.' },
            adB: { url: 'www.tierarzt-hilft.de', title: 'Tierklinik 24h', body: 'Hilfe für Hunde, Katzen und kleine Tiere rund um die Uhr.' },
            correctKey: 'a',
            explanationDe: 'Seite a enthält Telefonnummern von Zahnärzten.',
          },
        ],
      },
      teil3: {
        instructionDe: 'Lesen Sie die fünf Schilder/Hinweise (26–30). Ist die Aussage richtig oder falsch?',
        items: [
          { number: 26, contextTitle: 'An der Bäckerei', contextText: 'Öffnungszeiten: Mo–Sa 6:30–18:00 Uhr · Sonntag geschlossen', statement: 'Am Sonntag kann man hier morgens frische Brötchen kaufen.', correctKey: 'falsch', explanationDe: 'Sonntag ist geschlossen.' },
          { number: 27, contextTitle: 'Im Bus', contextText: 'Bitte Fahrschein beim Einsteigen vorn zeigen!', statement: 'Man soll dem Fahrer beim Einsteigen das Ticket zeigen.', correctKey: 'richtig', explanationDe: 'Fahrschein vorn beim Einsteigen zeigen.' },
          { number: 28, contextTitle: 'Im Park', contextText: 'Hunde bitte an der Leine führen!', statement: 'Hunde dürfen im Park ohne Leine frei laufen.', correctKey: 'falsch', explanationDe: 'Hunde müssen an der Leine sein.' },
          { number: 29, contextTitle: 'An der Tür eines Büros', contextText: 'Pause von 12:00 bis 13:00 Uhr. Ab 13:00 Uhr sind wir wieder für Sie da.', statement: 'Um 12:30 Uhr ist das Büro geschlossen.', correctKey: 'richtig', explanationDe: 'Zwischen 12 und 13 Uhr ist Pause.' },
          { number: 30, contextTitle: 'Im Hausflur', contextText: 'Rauchen im ganzen Gebäude verboten!', statement: 'Im Treppenhaus darf man nicht rauchen.', correctKey: 'richtig', explanationDe: 'Rauchen ist im ganzen Gebäude verboten.' },
        ],
      },
    },
    schreiben: {
      teil1: {
        instructionDe: 'Ihr Freund Ali möchte Mitglied in der Stadtbibliothek werden. Helfen Sie ihm und ergänzen Sie die 5 Angaben im Formular.',
        formTitle: 'Anmeldung – Stadtbibliothek',
        contextText:
          'Ihr Freund heißt Ali Benali. Er ist am 12.04.1998 geboren und wohnt in der Gartenstraße 15, 50670 Köln. Seine Telefonnummer ist 0176-332190. Er ist Student und zahlt deshalb keinen Beitrag.',
        gaps: [
          { number: 1, label: 'Vorname', acceptedAnswers: ['Ali'], displayAnswer: 'Ali', explanationDe: 'Vorname: Ali.' },
          { number: 2, label: 'Nachname', acceptedAnswers: ['Benali'], displayAnswer: 'Benali', explanationDe: 'Nachname: Benali.' },
          { number: 3, label: 'Geburtsdatum', acceptedAnswers: ['12.04.1998', '12.4.1998'], displayAnswer: '12.04.1998', explanationDe: 'Geburtsdatum: 12.04.1998.' },
          { number: 4, label: 'Straße und Hausnummer', acceptedAnswers: ['Gartenstraße 15', 'Gartenstr. 15'], displayAnswer: 'Gartenstraße 15', explanationDe: 'Adresse: Gartenstraße 15.' },
          { number: 5, label: 'Beruf / Status', acceptedAnswers: ['Student'], displayAnswer: 'Student', explanationDe: 'Er ist Student.' },
        ],
      },
      teil2: {
        instructionDe: 'Schreiben Sie eine kurze E-Mail (ca. 30 Wörter) an Ihren Freund Lukas. Schreiben Sie zu allen drei Punkten.',
        situation: 'Sie sind in eine neue Wohnung umgezogen und laden Lukas ein.',
        leitpunkte: [
          'Schreiben Sie, dass Sie eine neue Wohnung haben (wie sie ist).',
          'Laden Sie Lukas am Sonntag ein.',
          'Schreiben Sie die Uhrzeit und Ihre neue Adresse.',
        ],
        minWords: 30,
        redemittel: [
          'Lieber Lukas, ich habe eine neue Wohnung!',
          'Ich lade dich am Sonntag um ... Uhr ein.',
          'Meine neue Adresse ist ...',
        ],
        modelSolution:
          'Lieber Lukas,\n\nich habe jetzt eine neue, helle Wohnung mit Balkon! Ich möchte dich am Sonntag um 15 Uhr zu Kaffee und Kuchen einladen. Meine neue Adresse ist Blumenstraße 10. Hast du Zeit?\n\nViele Grüße\n[Name]',
      },
    },
    sprechen: {
      teil1: {
        title: 'Teil 1: Sich vorstellen, buchstabieren & Zahlen (~3 Min.)',
        instructionDe: 'Stellen Sie sich vor, buchstabieren Sie Ihren Nachnamen und nennen Sie Ihre Telefonnummer.',
        keywords: ['Name', 'Alter', 'Land', 'Wohnort', 'Sprachen', 'Beruf', 'Hobby'],
        spellWord: 'B-E-N-A-L-I (Benali)',
        phoneNumber: '0176 – 48 29 10 5',
        sampleIntro:
          'Guten Tag! Ich heiße Karim Benali. Ich bin 25 Jahre alt und komme aus Marokko. Jetzt wohne ich in Köln. Ich spreche Arabisch, Französisch und ein bisschen Deutsch. Ich bin Elektriker von Beruf und mein Hobby ist Fußball. Mein Nachname wird B-E-N-A-L-I geschrieben. Meine Handynummer ist 0-1-7-6, 4-8-2-9-1-0-5.',
      },
      teil2: {
        title: 'Teil 2: Wortkarten – Fragen stellen & antworten (~6 Min.)',
        instructionDe: 'Ziehen Sie Wortkarten zum Thema „Alltag & Wohnen“, stellen Sie eine Frage und antworten Sie dem Partner.',
        themeLabel: 'Thema: Wohnen & Alltag',
        wordCards: [
          { word: 'Wohnung', sampleQuestion: 'Ist deine Wohnung groß oder klein?', sampleAnswer: 'Meine Wohnung ist klein, aber sehr schön und hell.' },
          { word: 'Frühstück', sampleQuestion: 'Was isst du gern zum Frühstück?', sampleAnswer: 'Ich esse gern Brot mit Käse und trinke Tee.' },
          { word: 'Wochenende', sampleQuestion: 'Was machst du am Wochenende?', sampleAnswer: 'Am Wochenende schlafe ich lange und treffe Freunde.' },
          { word: 'Deutschkurs', sampleQuestion: 'Wann beginnt dein Deutschkurs?', sampleAnswer: 'Mein Deutschkurs beginnt morgens um 9 Uhr.' },
        ],
      },
      teil3: {
        title: 'Teil 3: Bildkarten – Bitten formulieren & reagieren (~6 Min.)',
        instructionDe: 'Schauen Sie die Bildkarte an, formulieren Sie eine höfliche Bitte und reagieren Sie auf Ihren Partner.',
        pictureCards: [
          { cardLabel: 'Ein Glas Wasser', iconCue: '🥤', sampleRequest: 'Kannst du mir bitte ein Glas Wasser geben?', sampleReaction: 'Ja, sehr gern! Hier bitte.' },
          { cardLabel: 'Ein Stift / Kugelschreiber', iconCue: '🖊️', sampleRequest: 'Entschuldigung, hast du einen Stift für mich?', sampleReaction: 'Natürlich, nimm bitte diesen blauen Stift!' },
          { cardLabel: 'Ein geschlossenes Fenster', iconCue: '🪟', sampleRequest: 'Es ist warm hier. Kannst du bitte das Fenster öffnen?', sampleReaction: 'Ja, klar, ich mache es sofort auf.' },
          { cardLabel: 'Ein Handy (verboten)', iconCue: '📵', sampleRequest: 'Bitte schalten Sie hier Ihr Handy aus!', sampleReaction: 'Oh, entschuldigung! Ich mache es sofort aus.' },
        ],
      },
    },
  },

  /* ==========================================================================
   * TELC A1 — MODELLPRÜFUNG 2: Einkaufen, Essen & Restaurant
   * ======================================================================== */
  {
    id: 'telc-a1-modell-2',
    level: 'A1',
    examNumber: 2,
    label: 'telc Deutsch A1 · Modellprüfung 2',
    themeDe: 'Einkaufen, Essen & Restaurant',
    themeAr: 'التسوق والطعام والمطعم',
    isFreeForGuests: false,
    hoeren: {
      teil1: {
        instructionDe: 'Sie hören sechs kurze Gespräche (1–6). Wählen Sie a, b oder c.',
        transcript: [
          { speaker: 'Gespräch 1', text: 'Kellner: Was möchten Sie trinken? – Frau: Einen Apfelsaft, bitte. Kein Wasser. – Kellner: Kommt sofort!' },
          { speaker: 'Gespräch 2', text: 'Verkäufer: Wie viel Käse darf es sein? – Kunde: 200 Gramm bitte. Und noch sechs Brötchen.' },
          { speaker: 'Gespräch 3', text: 'Mann: Was kostet diese schwarze Jacke? – Verkäuferin: Heute im Angebot nur 39 Euro! Normal kostet sie 55 Euro.' },
          { speaker: 'Gespräch 4', text: 'Frau: Isst du gern Fisch? – Mann: Nein, ich mag keinen Fisch. Ich esse am liebsten Nudeln mit Tomatensoße.' },
          { speaker: 'Gespräch 5', text: 'Kundin: Entschuldigung, wo finde ich Reis? – Mitarbeiter: In Gang 4, gleich neben den Nudeln.' },
          { speaker: 'Gespräch 6', text: 'Kellner: Das macht zusammen 18,50 Euro. – Gast: Hier sind 20 Euro, stimmt so! – Kellner: Vielen Dank!' },
        ],
        items: [
          { number: 1, prompt: 'Was trinkt die Frau?', options: { a: 'Wasser.', b: 'Apfelsaft.', c: 'Kaffee.' }, correctKey: 'b', explanationDe: 'Sie bestellt einen Apfelsaft.' },
          { number: 2, prompt: 'Wie viele Brötchen kauft der Kunde?', options: { a: 'Vier.', b: 'Sechs.', c: 'Acht.' }, correctKey: 'b', explanationDe: 'Er kauft 200 Gramm Käse und sechs Brötchen.' },
          { number: 3, prompt: 'Wie viel kostet die Jacke heute?', options: { a: '39 Euro.', b: '49 Euro.', c: '55 Euro.' }, correctKey: 'a', explanationDe: 'Heute im Angebot kostet sie 39 Euro.' },
          { number: 4, prompt: 'Was isst der Mann am liebsten?', options: { a: 'Fisch.', b: 'Suppe.', c: 'Nudeln.' }, correctKey: 'c', explanationDe: 'Er isst am liebsten Nudeln mit Tomatensoße.' },
          { number: 5, prompt: 'Wo steht der Reis im Supermarkt?', options: { a: 'In Gang 2.', b: 'In Gang 4.', c: 'An der Kasse.' }, correctKey: 'b', explanationDe: 'In Gang 4 neben den Nudeln.' },
          { number: 6, prompt: 'Wie viel bezahlt der Gast?', options: { a: '18,50 Euro.', b: '20 Euro.', c: '25 Euro.' }, correctKey: 'b', explanationDe: 'Er gibt 20 Euro und sagt „stimmt so“.' },
        ],
      },
      teil2: {
        instructionDe: 'Sie hören vier Durchsagen (7–10). Richtig oder falsch?',
        transcript: [
          { speaker: 'Durchsage 7 (Supermarkt)', text: 'Liebe Kunden, Kasse 3 öffnet jetzt für Sie! Bitte legen Sie Ihre Waren auf das Band.' },
          { speaker: 'Durchsage 8 (Bäckerei)', text: 'Ab 17 Uhr bekommen Sie bei uns alle Brötchen und Brote zum halben Preis!' },
          { speaker: 'Durchsage 9 (Einkaufszentrum)', text: 'Der Fahrer des roten Autos mit dem Kennzeichen M-AB 204 möchte bitte sofort zum Ausgang kommen.' },
          { speaker: 'Durchsage 10 (Kaufhaus)', text: 'Im dritten Stock finden Sie heute unsere große Wintermode-Abteilung mit warmen Mänteln und Mützen.' },
        ],
        items: [
          { number: 7, statement: 'Kasse 3 wird jetzt geschlossen.', correctKey: 'falsch', explanationDe: 'Kasse 3 öffnet jetzt.' },
          { number: 8, statement: 'Ab 17 Uhr ist Brot in der Bäckerei billiger.', correctKey: 'richtig', explanationDe: 'Es kostet ab 17 Uhr den halben Preis.' },
          { number: 9, statement: 'Das gesuchte Auto ist blau.', correctKey: 'falsch', explanationDe: 'Es ist ein rotes Auto.' },
          { number: 10, statement: 'Warme Mäntel gibt es im dritten Stock.', correctKey: 'richtig', explanationDe: 'Wintermode ist im dritten Stock.' },
        ],
      },
      teil3: {
        instructionDe: 'Sie hören fünf Telefonnachrichten (11–15). Wählen Sie a, b oder c.',
        transcript: [
          { speaker: 'Nachricht 11', text: 'Hallo Amir, hier ist Sara. Ich mache heute Abend Pizza! Kaufst du bitte Tomaten und Käse ein? Danke!' },
          { speaker: 'Nachricht 12', text: 'Guten Tag, hier ist das Restaurant Milano. Ihr Tisch für vier Personen heute um 19:30 Uhr ist reserviert. Wir freuen uns auf Sie!' },
          { speaker: 'Nachricht 13', text: 'Hallo Papa, ich bin noch im Schuhgeschäft. Ich brauche noch zwanzig Minuten, dann komme ich nach Hause.' },
          { speaker: 'Nachricht 14', text: 'Guten Tag Frau Yilmaz, hier ist das Modehaus Stern. Ihre blaue Hose ist jetzt geändert und fertig zur Abholung.' },
          { speaker: 'Nachricht 15', text: 'Hallo Tom, hier ist Max. Ich kann heute leider nicht mit dir essen gehen, ich muss bis 20 Uhr arbeiten. Geht es morgen?' },
        ],
        items: [
          { number: 11, prompt: 'Was soll Amir einkaufen?', options: { a: 'Tomaten und Käse.', b: 'Brot und Butter.', c: 'Äpfel und Saft.' }, correctKey: 'a', explanationDe: 'Tomaten und Käse für die Pizza.' },
          { number: 12, prompt: 'Für wie viele Personen ist der Tisch reserviert?', options: { a: 'Zwei.', b: 'Vier.', c: 'Sechs.' }, correctKey: 'b', explanationDe: 'Ein Tisch für vier Personen.' },
          { number: 13, prompt: 'Wo ist das Kind gerade?', options: { a: 'In der Schule.', b: 'Im Schuhgeschäft.', c: 'Im Park.' }, correctKey: 'b', explanationDe: 'Noch im Schuhgeschäft.' },
          { number: 14, prompt: 'Was ist fertig zur Abholung?', options: { a: 'Eine blaue Hose.', b: 'Ein weißes Hemd.', c: 'Eine schwarze Jacke.' }, correctKey: 'a', explanationDe: 'Die geänderte blaue Hose.' },
          { number: 15, prompt: 'Warum kann Max heute nicht essen gehen?', options: { a: 'Er ist krank.', b: 'Er muss lange arbeiten.', c: 'Er fährt weg.' }, correctKey: 'b', explanationDe: 'Er muss bis 20 Uhr arbeiten.' },
        ],
      },
    },
    lesen: {
      teil1: {
        instructionDe: 'Lesen Sie die zwei Texte und entscheiden Sie: richtig oder falsch (16–20)?',
        texts: [
          {
            id: 'a1-2-t1',
            title: 'Speisekarte – Café Sonne',
            body: 'Frühstück täglich 8:00–11:30 Uhr:\nKleines Frühstück (2 Brötchen, Butter, Marmelade, Kaffee oder Tee): 6,50 €\nGroßes Frühstück (mit Ei, Käse und Orangensaft): 10,50 €\nMittagsmenü ab 12:00 Uhr: Tagessuppe mit Brot 5,90 €',
          },
          {
            id: 'a1-2-t2',
            title: 'Nachricht von Karim',
            body: 'Hallo Julia,\nich bin beim Einkaufen auf dem Markt. Die Erdbeeren sind heute sehr frisch, ich kaufe zwei Kilo! Hast du noch Zucker zu Hause? Ich backe heute Nachmittag einen Kuchen für uns.\nBis gleich, Karim',
          },
        ],
        items: [
          { number: 16, statement: 'Im Café Sonne gibt es Frühstück bis 11:30 Uhr.', correctKey: 'richtig', explanationDe: 'Frühstück täglich 8:00–11:30 Uhr.' },
          { number: 17, statement: 'Das kleine Frühstück kostet 10,50 Euro.', correctKey: 'falsch', explanationDe: 'Das kleine Frühstück kostet 6,50 €.' },
          { number: 18, statement: 'Ab 12 Uhr kann man im Café eine Suppe essen.', correctKey: 'richtig', explanationDe: 'Mittagsmenü ab 12 Uhr: Tagessuppe mit Brot.' },
          { number: 19, statement: 'Karim kauft Äpfel im Supermarkt.', correctKey: 'falsch', explanationDe: 'Er kauft Erdbeeren auf dem Markt.' },
          { number: 20, statement: 'Karim möchte heute Nachmittag einen Kuchen backen.', correctKey: 'richtig', explanationDe: 'Er backt heute Nachmittag einen Kuchen.' },
        ],
      },
      teil2: {
        instructionDe: 'Lesen Sie die fünf Situationen (21–25). Welche Seite (a oder b) passt?',
        items: [
          {
            number: 21,
            situation: 'Sie möchten heute Abend Pizza nach Hause bestellen.',
            adA: { url: 'www.pizza-schnell-express.de', title: 'Pizza Lieferservice', body: 'Heiße Pizza und Pasta direkt zu Ihnen nach Hause – täglich bis 23 Uhr!' },
            adB: { url: 'www.kochschule-italien.de', title: 'Italienisch kochen lernen', body: 'Wochenendkurse für Anfänger in unserer Kochschule.' },
            correctKey: 'a',
            explanationDe: 'Seite a liefert Pizza direkt nach Hause.',
          },
          {
            number: 22,
            situation: 'Sie suchen warme Winterschuhe für Kinder.',
            adA: { url: 'www.schuhwelt-familie.de', title: 'Schuhwelt für Groß & Klein', body: 'Stiefel, Sportschuhe und Winterschuhe für Kinder und Erwachsene.' },
            adB: { url: 'www.herrenmode-klassik.de', title: 'Herrenanzüge', body: 'Elegante Anzüge, Hemden und Krawatten für Männer.' },
            correctKey: 'a',
            explanationDe: 'Schuhwelt hat Winterschuhe für Kinder.',
          },
          {
            number: 23,
            situation: 'Sie möchten ein einfaches Rezept für Gemüsesuppe finden.',
            adA: { url: 'www.lecker-kochen-leicht.de', title: '1000 einfache Rezepte', body: 'Suppen, Salate und Kuchen – Schritt für Schritt erklärt.' },
            adB: { url: 'www.teller-und-toepfe.de', title: 'Küchengeschirr Shop', body: 'Günstige Töpfe, Pfannen und Messer online kaufen.' },
            correctKey: 'a',
            explanationDe: 'Seite a bietet einfache Kochrezepte.',
          },
          {
            number: 24,
            situation: 'Sie möchten online einen Tisch im Restaurant reservieren.',
            adA: { url: 'www.restaurant-linde.de', title: 'Gasthaus Zur Linde', body: 'Deutsche Küche. Online-Tischreservierung für 2 bis 12 Personen.' },
            adB: { url: 'www.baeckerei-frueh.de', title: 'Bäckerei Früh', body: 'Täglich frisches Brot und Brötchen zum Mitnehmen. Keine Sitzplätze.' },
            correctKey: 'a',
            explanationDe: 'Bei Gasthaus Zur Linde kann man online einen Tisch reservieren.',
          },
          {
            number: 25,
            situation: 'Sie möchten frischen Tee und Kaffee kaufen.',
            adA: { url: 'www.tee-und-kaffee-haus.de', title: 'Welt der Aromen', body: 'Grüner Tee, Minztee, schwarzer Tee und frische Kaffeebohnen.' },
            adB: { url: 'www.sport-fitness-shop.de', title: 'Sportartikel Online', body: 'Bälle, Trainingsanzüge und Trinkflaschen.' },
            correctKey: 'a',
            explanationDe: 'Seite a verkauft Tee und Kaffee.',
          },
        ],
      },
      teil3: {
        instructionDe: 'Lesen Sie die fünf Schilder (26–30). Richtig oder falsch?',
        items: [
          { number: 26, contextTitle: 'Im Restaurant', contextText: 'Heute nur Barzahlung möglich – EC-Gerät defekt.', statement: 'Man kann heute im Restaurant mit Bankkarte bezahlen.', correctKey: 'falsch', explanationDe: 'Heute ist nur Barzahlung möglich.' },
          { number: 27, contextTitle: 'Im Supermarkt', contextText: 'Obst & Gemüse bitte selbst abwiegen!', statement: 'Kunden sollen Obst und Gemüse selbst wiegen.', correctKey: 'richtig', explanationDe: 'Bitte selbst abwiegen.' },
          { number: 28, contextTitle: 'Am Eiscafé', contextText: '1 Kugel Eis: 1,50 € · 3 Kugeln: 4,00 €', statement: 'Drei Kugeln Eis kosten zusammen 4,50 Euro.', correctKey: 'falsch', explanationDe: 'Drei Kugeln kosten 4,00 €.' },
          { number: 29, contextTitle: 'Im Bekleidungsgeschäft', contextText: 'Umkleidekabinen links neben der Kasse · Maximal 5 Teile mitnehmen.', statement: 'Man darf nicht mehr als fünf Kleidungsstücke in die Kabine mitnehmen.', correctKey: 'richtig', explanationDe: 'Maximal 5 Teile.' },
          { number: 30, contextTitle: 'Am Wochenmarkt', contextText: 'Jeden Samstag von 7:00 bis 13:00 Uhr auf dem Marktplatz.', statement: 'Am Samstag um 11 Uhr ist der Markt geöffnet.', correctKey: 'richtig', explanationDe: '11 Uhr liegt zwischen 7 und 13 Uhr.' },
        ],
      },
    },
    schreiben: {
      teil1: {
        instructionDe: 'Ihre Freundin Nora möchte eine Torte bestellen. Ergänzen Sie die 5 Angaben im Bestellschein.',
        formTitle: 'Tortenbestellung – Konditorei Süß',
        contextText:
          'Frau Nora Mansouri bestellt für den 20.06.2026 eine Schokoladentorte für 10 Personen. Sie holt die Torte um 14:00 Uhr ab. Ihre Telefonnummer ist 0152-991820.',
        gaps: [
          { number: 1, label: 'Name', acceptedAnswers: ['Nora Mansouri', 'Mansouri, Nora'], displayAnswer: 'Nora Mansouri', explanationDe: 'Name: Nora Mansouri.' },
          { number: 2, label: 'Datum der Abholung', acceptedAnswers: ['20.06.2026', '20.6.2026'], displayAnswer: '20.06.2026', explanationDe: 'Am 20.06.2026.' },
          { number: 3, label: 'Uhrzeit der Abholung', acceptedAnswers: ['14:00', '14:00 Uhr', '14 Uhr'], displayAnswer: '14:00 Uhr', explanationDe: 'Um 14:00 Uhr.' },
          { number: 4, label: 'Torte / Geschmack', acceptedAnswers: ['Schokoladentorte', 'Schokolade'], displayAnswer: 'Schokoladentorte', explanationDe: 'Eine Schokoladentorte.' },
          { number: 5, label: 'Anzahl der Personen', acceptedAnswers: ['10', '10 Personen'], displayAnswer: '10', explanationDe: 'Für 10 Personen.' },
        ],
      },
      teil2: {
        instructionDe: 'Schreiben Sie eine kurze E-Mail (ca. 30 Wörter) an das Restaurant „Bella Italia“.',
        situation: 'Sie möchten am Freitagabend einen Tisch reservieren.',
        leitpunkte: [
          'Für wie viele Personen brauchen Sie den Tisch?',
          'An welchem Tag und um welche Uhrzeit kommen Sie?',
          'Fragen Sie nach vegetarischem Essen.',
        ],
        minWords: 30,
        redemittel: [
          'Sehr geehrte Damen und Herren, ich möchte gern einen Tisch reservieren.',
          'Wir kommen am Freitag um ... Uhr mit ... Personen.',
          'Haben Sie auch vegetarische Gerichte?',
        ],
        modelSolution:
          'Sehr geehrte Damen und Herren,\n\nich möchte gern am Freitag um 19:00 Uhr einen Tisch für vier Personen reservieren. Eine Freundin isst kein Fleisch: Haben Sie auch vegetarische Gerichte auf der Karte? Vielen Dank!\n\nMit freundlichen Grüßen\n[Name]',
      },
    },
    sprechen: {
      teil1: {
        title: 'Teil 1: Sich vorstellen, buchstabieren & Zahlen (~3 Min.)',
        instructionDe: 'Stellen Sie sich vor, buchstabieren Sie Ihren Namen und nennen Sie Ihre Hausnummer und Telefonnummer.',
        keywords: ['Name', 'Alter', 'Land', 'Wohnort', 'Lieblingsessen', 'Hobby'],
        spellWord: 'M-A-N-S-O-U-R-I (Mansouri)',
        phoneNumber: '0151 – 72 34 89 0',
        sampleIntro:
          'Hallo! Ich heiße Sara Mansouri, bin 23 Jahre alt und komme aus Tunesien. Ich wohne in Hamburg und lerne Deutsch. Ich koche sehr gern. Mein Nachname ist M-A-N-S-O-U-R-I.',
      },
      teil2: {
        title: 'Teil 2: Wortkarten – Thema Essen & Einkaufen (~6 Min.)',
        instructionDe: 'Stellen Sie Fragen mit den Wortkarten und antworten Sie.',
        themeLabel: 'Thema: Essen & Einkaufen',
        wordCards: [
          { word: 'Supermarkt', sampleQuestion: 'Wann gehst du meistens in den Supermarkt?', sampleAnswer: 'Ich gehe meistens am Nachmittag um 17 Uhr einkaufen.' },
          { word: 'Lieblingsessen', sampleQuestion: 'Was ist dein Lieblingsessen?', sampleAnswer: 'Mein Lieblingsessen ist Couscous mit Gemüse und Hähnchen.' },
          { word: 'Kaffee / Tee', sampleQuestion: 'Trinkst du lieber Kaffee oder Tee?', sampleAnswer: 'Morgens trinke ich Kaffee, aber am Abend lieber Tee.' },
          { word: 'Restaurant', sampleQuestion: 'Gehst du oft ins Restaurant?', sampleAnswer: 'Nein, nur manchmal am Wochenende mit meiner Familie.' },
        ],
      },
      teil3: {
        title: 'Teil 3: Bildkarten – Bitten formulieren & reagieren (~6 Min.)',
        instructionDe: 'Formulieren Sie eine Bitte zur Bildkarte und reagieren Sie.',
        pictureCards: [
          { cardLabel: 'Salzstreuer', iconCue: '🧂', sampleRequest: 'Kannst du mir bitte das Salz geben?', sampleReaction: 'Ja, natürlich! Hier bitte.' },
          { cardLabel: 'Rechnung im Café', iconCue: '🧾', sampleRequest: 'Entschuldigung, ich möchte bitte zahlen!', sampleReaction: 'Sehr gern, ich bringe sofort die Rechnung.' },
          { cardLabel: 'Einkaufstasche', iconCue: '🛍️', sampleRequest: 'Entschuldigung, ich brauche bitte eine Tüte.', sampleReaction: 'Gern, sie kostet 30 Cent.' },
          { cardLabel: 'Apfel', iconCue: '🍎', sampleRequest: 'Ich hätte gern ein Kilo rote Äpfel, bitte.', sampleReaction: 'Gern! Darf es noch etwas sein?' },
        ],
      },
    },
  },

  /* ==========================================================================
   * TELC A1 — MODELLPRÜFUNG 3: Bahnhof, Reisen & Hotel
   * ======================================================================== */
  {
    id: 'telc-a1-modell-3',
    level: 'A1',
    examNumber: 3,
    label: 'telc Deutsch A1 · Modellprüfung 3',
    themeDe: 'Bahnhof, Reisen & Hotel',
    themeAr: 'المحطة والسفر والفندق',
    isFreeForGuests: false,
    hoeren: {
      teil1: {
        instructionDe: 'Sie hören sechs kurze Gespräche (1–6). Wählen Sie a, b oder c.',
        transcript: [
          { speaker: 'Gespräch 1', text: 'Reisender: Wann fährt der nächste Zug nach Frankfurt? – Mitarbeiter: Um 10:15 Uhr von Gleis 2.' },
          { speaker: 'Gespräch 2', text: 'Gast: Hat das Zimmer WLAN? – Rezeption: Ja, kostenlos! Das Passwort steht auf Ihrer Zimmerkarte.' },
          { speaker: 'Gespräch 3', text: 'Tourist: Entschuldigung, fährt die Linie 6 zum Museum? – Frau: Nein, nehmen Sie den Bus Nummer 12!' },
          { speaker: 'Gespräch 4', text: 'Mann: Wie lange bleibst du in Wien? – Frau: Vier Tage – von Donnerstag bis Sonntag.' },
          { speaker: 'Gespräch 5', text: 'Kunde: Was kostet eine Fahrkarte für die Straßenbahn? – Verkäufer: Ein Einzelticket kostet 3 Euro, ein Tagesticket 7 Euro.' },
          { speaker: 'Gespräch 6', text: 'Gast: Wo ist der Frühstücksraum? – Mitarbeiter: Im ersten Stock, direkt neben dem Aufzug.' },
        ],
        items: [
          { number: 1, prompt: 'Von welchem Gleis fährt der Zug nach Frankfurt ab?', options: { a: 'Gleis 2.', b: 'Gleis 10.', c: 'Gleis 15.' }, correctKey: 'a', explanationDe: 'Um 10:15 Uhr von Gleis 2.' },
          { number: 2, prompt: 'Was kostet das WLAN im Hotel?', options: { a: '5 Euro.', b: 'Es ist kostenlos.', c: 'Es gibt kein WLAN.' }, correctKey: 'b', explanationDe: 'Das WLAN ist kostenlos.' },
          { number: 3, prompt: 'Welcher Bus fährt zum Museum?', options: { a: 'Bus 6.', b: 'Bus 12.', c: 'Bus 20.' }, correctKey: 'b', explanationDe: 'Der Bus Nummer 12.' },
          { number: 4, prompt: 'Wie viele Tage bleibt die Frau in Wien?', options: { a: 'Zwei Tage.', b: 'Vier Tage.', c: 'Sieben Tage.' }, correctKey: 'b', explanationDe: 'Vier Tage von Donnerstag bis Sonntag.' },
          { number: 5, prompt: 'Wie viel kostet das Tagesticket?', options: { a: '3 Euro.', b: '5 Euro.', c: '7 Euro.' }, correctKey: 'c', explanationDe: 'Das Tagesticket kostet 7 Euro.' },
          { number: 6, prompt: 'Wo gibt es Frühstück im Hotel?', options: { a: 'Im Erdgeschoss.', b: 'Im ersten Stock.', c: 'Im Keller.' }, correctKey: 'b', explanationDe: 'Im ersten Stock neben dem Aufzug.' },
        ],
      },
      teil2: {
        instructionDe: 'Sie hören vier Durchsagen (7–10). Richtig oder falsch?',
        transcript: [
          { speaker: 'Durchsage 7 (Bahnhof)', text: 'Der ICE 512 nach Stuttgart hat heute 15 Minuten Verspätung. Wir bitten um Entschuldigung.' },
          { speaker: 'Durchsage 8 (Flughafen)', text: 'Flug LH 204 nach Madrid startet jetzt an Ausgang A7. Bitte halten Sie Ihren Pass bereit.' },
          { speaker: 'Durchsage 9 (Schiff)', text: 'Liebe Gäste, die Hafenrundfahrt dauert eine Stunde. Warme Getränke bekommen Sie an Deck.' },
          { speaker: 'Durchsage 10 (Bus)', text: 'Nächster Halt: Hauptbahnhof. Hier können Sie in die U-Bahn und alle Regionalzüge umsteigen.' },
        ],
        items: [
          { number: 7, statement: 'Der ICE nach Stuttgart fährt heute pünktlich ab.', correctKey: 'falsch', explanationDe: 'Er hat 15 Minuten Verspätung.' },
          { number: 8, statement: 'Die Passagiere nach Madrid sollen ihren Pass bereithalten.', correctKey: 'richtig', explanationDe: 'Bitte halten Sie Ihren Pass bereit.' },
          { number: 9, statement: 'Die Hafenrundfahrt dauert zwei Stunden.', correctKey: 'falsch', explanationDe: 'Sie dauert eine Stunde.' },
          { number: 10, statement: 'Am nächsten Halt kann man in die U-Bahn umsteigen.', correctKey: 'richtig', explanationDe: 'Am Hauptbahnhof kann man in U-Bahn und Regionalzüge umsteigen.' },
        ],
      },
      teil3: {
        instructionDe: 'Sie hören fünf Telefonnachrichten (11–15). Wählen Sie a, b oder c.',
        transcript: [
          { speaker: 'Nachricht 11', text: 'Hallo Leon, hier ist Papa! Unser Zug kommt um 16:40 Uhr auf Gleis 4 an. Kannst du uns mit dem Auto abholen?' },
          { speaker: 'Nachricht 12', text: 'Guten Tag, hier ist das Hotel Nordstern. Ihr Einzelzimmer ab Montag ist bestätigt. Die Rezeption ist bis 22 Uhr besetzt.' },
          { speaker: 'Nachricht 13', text: 'Hallo Mina, hier ist Julia! Ich bin schon am Meer. Das Wetter ist toll, 26 Grad und Sonne! Bis nächsten Montag!' },
          { speaker: 'Nachricht 14', text: 'Guten Tag Herr Youssef, hier ist das Reisebüro. Ihr Flugticket liegt ab sofort bei uns bereit. Wir öffnen morgen um 9 Uhr.' },
          { speaker: 'Nachricht 15', text: 'Hallo Sami, ich habe meinen Koffer am Bahnhof im Schließfach Nummer 18 gelassen. Der Schlüssel liegt auf dem Küchentisch!' },
        ],
        items: [
          { number: 11, prompt: 'Wann kommt der Zug von Papa an?', options: { a: 'Um 16:14 Uhr.', b: 'Um 16:40 Uhr.', c: 'Um 17:40 Uhr.' }, correctKey: 'b', explanationDe: 'Um 16:40 Uhr auf Gleis 4.' },
          { number: 12, prompt: 'Bis wann ist die Hotelrezeption besetzt?', options: { a: 'Bis 20 Uhr.', b: 'Bis 22 Uhr.', c: 'Die ganze Nacht.' }, correctKey: 'b', explanationDe: 'Bis 22 Uhr.' },
          { number: 13, prompt: 'Wie ist das Wetter bei Julia?', options: { a: 'Es regnet.', b: 'Es ist kalt.', c: 'Es ist warm und sonnig.' }, correctKey: 'c', explanationDe: '26 Grad und Sonne.' },
          { number: 14, prompt: 'Wann öffnet das Reisebüro morgen?', options: { a: 'Um 8 Uhr.', b: 'Um 9 Uhr.', c: 'Um 10 Uhr.' }, correctKey: 'b', explanationDe: 'Morgen um 9 Uhr.' },
          { number: 15, prompt: 'Wo liegt der Schlüssel für das Schließfach?', options: { a: 'Im Auto.', b: 'Auf dem Küchentisch.', c: 'In der Jackentasche.' }, correctKey: 'b', explanationDe: 'Er liegt auf dem Küchentisch.' },
        ],
      },
    },
    lesen: {
      teil1: {
        instructionDe: 'Lesen Sie die zwei Texte und entscheiden Sie: richtig oder falsch (16–20)?',
        texts: [
          {
            id: 'a1-3-t1',
            title: 'Postkarte aus Dresden',
            body: 'Liebe Oma,\nviele Grüße aus Dresden! Unser Hotel liegt direkt am Fluss und ist sehr gemütlich. Gestern waren wir im Museum und sind Schiff gefahren. Morgen fahren wir mit dem Zug weiter nach Leipzig. Es regnet leider ein bisschen, aber wir haben Spaß!\nDein Enkel Tim',
          },
          {
            id: 'a1-3-t2',
            title: 'Hotel-Information',
            body: 'Liebe Gäste!\nCheck-in: ab 14:00 Uhr · Check-out: bis 11:00 Uhr\nFrühstück im Erdgeschoss: 7:00 bis 10:00 Uhr\nHunde sind im Hotel leider nicht erlaubt.',
          },
        ],
        items: [
          { number: 16, statement: 'Tims Hotel liegt weit weg vom Fluss.', correctKey: 'falsch', explanationDe: 'Es liegt direkt am Fluss.' },
          { number: 17, statement: 'Morgen fährt Tim mit dem Zug nach Leipzig.', correctKey: 'richtig', explanationDe: 'Morgen geht es mit dem Zug weiter nach Leipzig.' },
          { number: 18, statement: 'In Dresden scheint gerade die ganze Zeit die Sonne.', correctKey: 'falsch', explanationDe: 'Es regnet ein bisschen.' },
          { number: 19, statement: 'Im Hotel gibt es bis 10 Uhr Frühstück.', correctKey: 'richtig', explanationDe: 'Frühstück von 7:00 bis 10:00 Uhr.' },
          { number: 20, statement: 'Man darf seinen Hund mit ins Hotel bringen.', correctKey: 'falsch', explanationDe: 'Hunde sind leider nicht erlaubt.' },
        ],
      },
      teil2: {
        instructionDe: 'Lesen Sie die fünf Situationen (21–25). Welche Seite (a oder b) passt?',
        items: [
          {
            number: 21,
            situation: 'Sie möchten ein günstiges Busticket von Berlin nach Hamburg kaufen.',
            adA: { url: 'www.fernbus-direkt.de', title: 'Fernbus Deutschland', body: 'Täglich günstige Busfahrten zwischen allen großen Städten ab 9,99 €.' },
            adB: { url: 'www.fahrrad-urlaub.de', title: 'Radtouren am Fluss', body: 'Schöne Fahrradwege und Karten für Ihren Aktivurlaub.' },
            correctKey: 'a',
            explanationDe: 'Fernbus-Direkt verkauft Bustickets zwischen großen Städten.',
          },
          {
            number: 22,
            situation: 'Sie suchen ein Hotelzimmer mit Frühstück am Meer.',
            adA: { url: 'www.strandhotel-ostsee.de', title: 'Strandhotel Ostsee', body: 'Doppel- und Einzelzimmer 100 m vom Strand, inklusive Frühstück.' },
            adB: { url: 'www.berghuette-alpen.de', title: 'Berghütte Alpenblick', body: 'Übernachten auf 1800 Metern Höhe – ideal zum Wandern.' },
            correctKey: 'a',
            explanationDe: 'Das Strandhotel Ostsee liegt am Meer mit Frühstück.',
          },
          {
            number: 23,
            situation: 'Sie möchten am Flughafen ein Auto für drei Tage mieten.',
            adA: { url: 'www.mietwagen-airport.de', title: 'Auto mieten am Flughafen', body: 'Kleinwagen und Familienautos direkt am Terminal ab 29 €/Tag.' },
            adB: { url: 'www.werkstatt-auto.de', title: 'Autowerkstatt Meister', body: 'Reifenwechsel, Ölwechsel und Reparaturen für alle Marken.' },
            correctKey: 'a',
            explanationDe: 'Seite a vermietet Autos direkt am Flughafen.',
          },
          {
            number: 24,
            situation: 'Sie möchten wissen, wann das Schloss in Heidelberg geöffnet ist.',
            adA: { url: 'www.schloss-heidelberg-info.de', title: 'Besucherinfos Schloss', body: 'Öffnungszeiten, Eintrittspreise und Führungen im Schloss Heidelberg.' },
            adB: { url: 'www.koffer-kaufen.de', title: 'Reisegepäck Online', body: 'Große und kleine Koffer sowie Rucksäcke.' },
            correctKey: 'a',
            explanationDe: 'Dort stehen Öffnungszeiten und Preise des Schlosses.',
          },
          {
            number: 25,
            situation: 'Sie suchen eine Stadtführung auf Deutsch in Köln.',
            adA: { url: 'www.koeln-rundgang.de', title: 'Köln erleben', body: 'Tägliche Stadtführungen auf Deutsch und Englisch ab dem Dom.' },
            adB: { url: 'www.koeln-wohnung.de', title: 'Immobilien Köln', body: 'Häuser und Grundstücke kaufen in Köln.' },
            correctKey: 'a',
            explanationDe: 'Seite a bietet Stadtführungen in Köln.',
          },
        ],
      },
      teil3: {
        instructionDe: 'Lesen Sie die fünf Schilder (26–30). Richtig oder falsch?',
        items: [
          { number: 26, contextTitle: 'Am Bahnhof', contextText: 'Fahrkartenautomat defekt! Tickets bitte im Reisezentrum (Halle links) kaufen.', statement: 'Man kann am Automaten gerade kein Ticket kaufen.', correctKey: 'richtig', explanationDe: 'Der Automat ist defekt.' },
          { number: 27, contextTitle: 'Im Hotelzimmer', contextText: 'Bitte schalten Sie beim Verlassen das Licht und die Heizung aus.', statement: 'Wenn man das Zimmer verlässt, soll man das Licht ausmachen.', correctKey: 'richtig', explanationDe: 'Licht und Heizung ausschalten.' },
          { number: 28, contextTitle: 'Am Flughafen', contextText: 'Handgepäck: Maximal 8 kg pro Person.', statement: 'Man darf 15 Kilo Handgepäck mitnehmen.', correctKey: 'falsch', explanationDe: 'Maximal 8 kg.' },
          { number: 29, contextTitle: 'Im Zug', contextText: 'Ruhebereich – Bitte nicht telefonieren!', statement: 'In diesem Wagen darf man laut telefonieren.', correctKey: 'falsch', explanationDe: 'Im Ruhebereich ist Telefonieren nicht erlaubt.' },
          { number: 30, contextTitle: 'Am Parkplatz', contextText: 'Parken für Hotelgäste kostenlos.', statement: 'Gäste des Hotels zahlen hier keine Parkgebühr.', correctKey: 'richtig', explanationDe: 'Parken ist für Hotelgäste kostenlos.' },
        ],
      },
    },
    schreiben: {
      teil1: {
        instructionDe: 'Ihr Freund Herr Yassin Rami bucht ein Hotel. Ergänzen Sie die 5 Angaben im Formular.',
        formTitle: 'Hotel-Anmeldung – Hotel Panorama',
        contextText:
          'Herr Yassin Rami wohnt in 10115 Berlin. Er reist am 05.08.2026 für 2 Nächte an und möchte ein Einzelzimmer mit Frühstück. Er zahlt mit Kreditkarte.',
        gaps: [
          { number: 1, label: 'Name', acceptedAnswers: ['Yassin Rami', 'Rami, Yassin'], displayAnswer: 'Yassin Rami', explanationDe: 'Name: Yassin Rami.' },
          { number: 2, label: 'Wohnort', acceptedAnswers: ['Berlin', '10115 Berlin'], displayAnswer: '10115 Berlin', explanationDe: 'Wohnort: 10115 Berlin.' },
          { number: 3, label: 'Anreisedatum', acceptedAnswers: ['05.08.2026', '5.8.2026'], displayAnswer: '05.08.2026', explanationDe: 'Anreise: 05.08.2026.' },
          { number: 4, label: 'Zimmertyp', acceptedAnswers: ['Einzelzimmer'], displayAnswer: 'Einzelzimmer', explanationDe: 'Einzelzimmer.' },
          { number: 5, label: 'Zahlungsart', acceptedAnswers: ['Kreditkarte', 'mit Kreditkarte'], displayAnswer: 'Kreditkarte', explanationDe: 'Er zahlt mit Kreditkarte.' },
        ],
      },
      teil2: {
        instructionDe: 'Schreiben Sie eine kurze E-Mail (ca. 30 Wörter) an die Touristeninformation in Hamburg.',
        situation: 'Sie fahren nächstes Wochenende nach Hamburg und brauchen Infos.',
        leitpunkte: [
          'Schreiben Sie, wann Sie nach Hamburg kommen.',
          'Fragen Sie nach einem günstigen Hotel.',
          'Fragen Sie nach einer Stadtrundfahrt oder einem Stadtplan.',
        ],
        minWords: 30,
        redemittel: [
          'Sehr geehrte Damen und Herren, ich fahre am ... nach Hamburg.',
          'Können Sie mir ein günstiges Hotel empfehlen?',
          'Bitte schicken Sie mir Informationen über eine Stadtrundfahrt.',
        ],
        modelSolution:
          'Sehr geehrte Damen und Herren,\n\nich komme nächstes Wochenende (Samstag bis Montag) nach Hamburg. Können Sie mir bitte ein günstiges Hotel im Zentrum empfehlen? Außerdem möchte ich gern wissen, wann eine Stadtrundfahrt stattfindet. Vielen Dank!\n\nMit freundlichen Grüßen\n[Name]',
      },
    },
    sprechen: {
      teil1: {
        title: 'Teil 1: Sich vorstellen, buchstabieren & Zahlen (~3 Min.)',
        instructionDe: 'Stellen Sie sich vor, buchstabieren Sie Ihren Wohnort und nennen Sie Ihr Geburtsjahr.',
        keywords: ['Name', 'Alter', 'Land', 'Wohnort', 'Beruf', 'Reisen'],
        spellWord: 'M-Ü-N-C-H-E-N (München)',
        phoneNumber: '0170 – 65 41 20 8',
        sampleIntro:
          'Guten Tag! Ich bin Tariq, 29 Jahre alt und komme aus Ägypten. Ich wohne in München. Das buchstabiert man M-Ü-N-C-H-E-N. Ich reise sehr gern mit dem Zug.',
      },
      teil2: {
        title: 'Teil 2: Wortkarten – Thema Reisen & Verkehr (~6 Min.)',
        instructionDe: 'Fragen Sie Ihren Partner mit den Wortkarten und antworten Sie.',
        themeLabel: 'Thema: Reisen & Verkehr',
        wordCards: [
          { word: 'Zug', sampleQuestion: 'Fährst du gern mit dem Zug?', sampleAnswer: 'Ja, im Zug kann ich lesen und aus dem Fenster schauen.' },
          { word: 'Urlaub', sampleQuestion: 'Wohin fährst du im Urlaub?', sampleAnswer: 'Im Sommer fahre ich gern ans Meer oder zu meiner Familie.' },
          { word: 'Hotel', sampleQuestion: 'Schläfst du lieber im Hotel oder bei Freunden?', sampleAnswer: 'Ich schlafe gern bei Freunden, aber im Urlaub auch im Hotel.' },
          { word: 'Auto', sampleQuestion: 'Hast du ein Auto?', sampleAnswer: 'Nein, ich habe kein Auto. Ich fahre Bus und Fahrrad.' },
        ],
      },
      teil3: {
        title: 'Teil 3: Bildkarten – Bitten formulieren & reagieren (~6 Min.)',
        instructionDe: 'Formulieren Sie eine Bitte zur Bildkarte und reagieren Sie.',
        pictureCards: [
          { cardLabel: 'Ein schwerer Koffer', iconCue: '🧳', sampleRequest: 'Entschuldigung, können Sie mir bitte mit dem Koffer helfen?', sampleReaction: 'Ja, sehr gern! Wohin soll er?' },
          { cardLabel: 'Ein Stadtplan', iconCue: '🗺️', sampleRequest: 'Haben Sie bitte einen Stadtplan für mich?', sampleReaction: 'Ja, hier bitte! Er ist kostenlos.' },
          { cardLabel: 'Eine Kamera', iconCue: '📷', sampleRequest: 'Können Sie bitte ein Foto von uns machen?', sampleReaction: 'Gern! Lächeln bitte!' },
          { cardLabel: 'Ein Zimmerschlüssel', iconCue: '🔑', sampleRequest: 'Ich hätte gern meinen Zimmerschlüssel für Zimmer 12, bitte.', sampleReaction: 'Einen Moment, hier ist Ihr Schlüssel.' },
        ],
      },
    },
  },
];
