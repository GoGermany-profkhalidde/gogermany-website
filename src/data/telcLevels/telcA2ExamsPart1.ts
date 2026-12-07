import type { TelcA2OfficialExam } from '../../types/telcLevels';

export const TELC_A2_EXAMS_PART_1: TelcA2OfficialExam[] = [
  /* ==========================================================================
   * TELC A2 — MODELLPRÜFUNG 1 (Gratis testen): Alltag, Einkaufen & Kaufhaus
   * ======================================================================== */
  {
    id: 'telc-a2-modell-1',
    level: 'A2',
    examNumber: 1,
    label: 'telc Deutsch A2 · Modellprüfung 1',
    themeDe: 'Alltag, Einkaufen & Kaufhaus',
    themeAr: 'الحياة اليومية والتسوق والمتاجر الكبرى',
    isFreeForGuests: true,
    hoeren: {
      teil1: {
        instructionDe:
          'Sie hören fünf kurze Ansagen und Nachrichten aus dem Alltag. Wählen Sie für jede Aufgabe (1–5) die richtige Lösung (a, b oder c).',
        transcript: [
          { speaker: 'Ansage 1 (Supermarkt)', text: 'Liebe Kundinnen und Kunden! Heute im Angebot: frische Erdbeeren für nur 1,99 Euro die Schale und Vollkornbrot aus unserer Bäckerei für 2,50 Euro. Die Fischtheke schließt heute bereits um 18 Uhr.' },
          { speaker: 'Ansage 2 (Anrufbeantworter)', text: 'Hallo Mina, hier ist Tobias. Ich habe deine rote Jacke gestern nach dem Abendessen bei mir gefunden. Ich bringe sie dir morgen um 17 Uhr ins Café am Bahnhof mit.' },
          { speaker: 'Ansage 3 (Bahnhof)', text: 'Achtung auf Gleis 3: Der Regionalzug nach Bremen fährt heute mit zehn Minuten Verspätung um 14:25 Uhr ab. Bitte bleiben Sie hinter der weißen Linie stehen.' },
          { speaker: 'Ansage 4 (Wetterbericht)', text: 'Das Wetter für Samstag: Am Vormittag scheint noch die Sonne bei 21 Grad. Am Nachmittag ziehen Wolken auf und ab 16 Uhr beginnt es im Westen leicht zu regnen.' },
          { speaker: 'Ansage 5 (Bäckerei)', text: 'Guten Tag, hier spricht die Bäckerei Lindner. Ihre bestellte Geburtstagstorte für 12 Personen ist fertig. Sie können sie heute bis 18:30 Uhr abholen.' },
        ],
        items: [
          {
            number: 1,
            prompt: 'Wann schließt die Fischtheke im Supermarkt heute?',
            options: { a: 'Um 17:00 Uhr.', b: 'Um 18:00 Uhr.', c: 'Um 19:00 Uhr.' },
            correctKey: 'b',
            explanationDe: 'In der Durchsage heißt es: Die Fischtheke schließt heute bereits um 18 Uhr.',
          },
          {
            number: 2,
            prompt: 'Was hat Mina bei Tobias vergessen?',
            options: { a: 'Ihre rote Jacke.', b: 'Ihre Tasche.', c: 'Ihren Schirm.' },
            correctKey: 'a',
            explanationDe: 'Tobias hat ihre rote Jacke nach dem Abendessen gefunden.',
          },
          {
            number: 3,
            prompt: 'Wann fährt der Zug nach Bremen heute ab?',
            options: { a: 'Um 14:15 Uhr.', b: 'Um 14:25 Uhr.', c: 'Um 14:35 Uhr.' },
            correctKey: 'b',
            explanationDe: 'Mit zehn Minuten Verspätung fährt er um 14:25 Uhr ab.',
          },
          {
            number: 4,
            prompt: 'Wie wird das Wetter am Samstagnachmittag?',
            options: { a: 'Es bleibt den ganzen Tag sonnig.', b: 'Es beginnt ab 16 Uhr leicht zu regnen.', c: 'Es schneit bei 2 Grad.' },
            correctKey: 'b',
            explanationDe: 'Nachmittags kommen Wolken und ab 16 Uhr leichter Regen.',
          },
          {
            number: 5,
            prompt: 'Bis wann kann die Geburtstagstorte abgeholt werden?',
            options: { a: 'Bis 16:30 Uhr.', b: 'Bis 18:30 Uhr.', c: 'Erst morgen früh.' },
            correctKey: 'b',
            explanationDe: 'Sie kann heute bis 18:30 Uhr abgeholt werden.',
          },
        ],
      },
      teil2: {
        instructionDe:
          'Sie hören ein Gespräch zwischen zwei Freunden über ihre Einkäufe für eine Party. Wer kauft was? Ordnen Sie den Personen (6–10) die richtige Antwort (a–g) zu.',
        conversationTitle: 'Einkaufsliste für die Geburtstagsfeier am Samstag',
        transcript: [
          { speaker: 'Julia', text: 'Hallo Farid! Ich freue mich schon auf unsere Party am Samstag. Lass uns kurz klären, wer was einkauft.' },
          { speaker: 'Farid', text: 'Gern! Ich fahre morgen mit dem Auto zum großen Getränkemarkt und hole Mineralwasser, Apfelsaft und Cola.' },
          { speaker: 'Julia', text: 'Super! Meine Schwester Anna hat gesagt, sie backt einen großen Schokoladenkuchen.' },
          { speaker: 'Farid', text: 'Klasse! Und was macht Lukas? Er wollte doch diesmal etwas Warmes vorbereiten.' },
          { speaker: 'Julia', text: 'Ja, Lukas kocht eine große Gemüsesuppe mit frischen Kräutern. Und seine Freundin Sophie bringt frisches Baguette vom Bäcker mit.' },
          { speaker: 'Farid', text: 'Fehlt noch der Salat! Kaufst du das Gemüse auf dem Wochenmarkt, Julia?' },
          { speaker: 'Julia', text: 'Nein, ich besorge die bunten Servietten, Kerzen und Pappbecher – und mein Bruder Karim macht einen frischen Obstsalat.' },
        ],
        options: [
          { key: 'a', label: 'Getränke (Wasser, Saft, Cola)' },
          { key: 'b', label: 'Schokoladenkuchen' },
          { key: 'c', label: 'Gemüsesuppe' },
          { key: 'd', label: 'Frisches Baguette' },
          { key: 'e', label: 'Servietten, Kerzen und Becher' },
          { key: 'f', label: 'Obstsalat' },
          { key: 'g', label: 'Käseplatte' },
        ],
        items: [
          { number: 6, prompt: 'Farid', correctKey: 'a', explanationDe: 'Farid fährt zum Getränkemarkt und kauft Wasser, Saft und Cola.' },
          { number: 7, prompt: 'Anna', correctKey: 'b', explanationDe: 'Anna backt einen Schokoladenkuchen.' },
          { number: 8, prompt: 'Lukas', correctKey: 'c', explanationDe: 'Lukas kocht eine große Gemüsesuppe.' },
          { number: 9, prompt: 'Sophie', correctKey: 'd', explanationDe: 'Sophie bringt frisches Baguette vom Bäcker mit.' },
          { number: 10, prompt: 'Julia', correctKey: 'e', explanationDe: 'Julia besorgt Servietten, Kerzen und Pappbecher.' },
        ],
      },
      teil3: {
        instructionDe:
          'Sie hören fünf kurze Alltagsgespräche (11–15). Wählen Sie jeweils die richtige Antwort (a, b oder c).',
        transcript: [
          { speaker: 'Gespräch 11 (Im Schuhgeschäft)', text: 'Kundin: Entschuldigung, haben Sie diese schwarzen Stiefel auch in Größe 39? – Verkäufer: Einen Moment bitte ... in Schwarz leider nur noch in 38 und 40. In Braun hätte ich 39 da. – Kundin: Schade, ich möchte sie lieber in Schwarz, dann schaue ich nächste Woche wieder vorbei.' },
          { speaker: 'Gespräch 12 (Im Café)', text: 'Kellner: Was darf ich Ihnen bringen? – Gast: Ich nehme einen Cappuccino und ein Stück Apfelkuchen. – Kellner: Apfelkuchen ist leider gerade aus. Wir haben noch Käsekuchen und Kirschkuchen. – Gast: Dann nehme ich gern den Käsekuchen.' },
          { speaker: 'Gespräch 13 (An der Kasse)', text: 'Kassiererin: Das macht zusammen 28,40 Euro. Möchten Sie bar oder mit Karte zahlen? – Kunde: Mit Karte bitte. Oh, ich brauche noch eine große Einkaufstasche. – Kassiererin: Gern, das kostet 1 Euro extra, also 29,40 Euro.' },
          { speaker: 'Gespräch 14 (Am Telefon)', text: 'Frau Becker: Hallo Herr Al-Ali, können wir unseren Termin am Dienstag von 10 Uhr auf 14 Uhr verschieben? – Herr Al-Ali: Dienstag um 14 Uhr habe ich Unterricht. Geht es auch am Mittwoch um 10 Uhr? – Frau Becker: Ja, Mittwoch um 10 Uhr passt perfekt!' },
          { speaker: 'Gespräch 15 (Auf der Straße)', text: 'Passant: Entschuldigung, wie komme ich zum Rathaus? – Frau: Gehen Sie hier geradeaus bis zur Ampel, dann links in die Poststraße. Nach 200 Metern sehen Sie das Rathaus rechts neben der Kirche.' },
        ],
        items: [
          { number: 11, prompt: 'Was kauft die Kundin im Schuhgeschäft?', options: { a: 'Braune Stiefel in Größe 39.', b: 'Schwarze Stiefel in Größe 40.', c: 'Sie kauft heute nichts.' }, correctKey: 'c', explanationDe: 'Ihre Größe ist in Schwarz nicht da, sie schaut nächste Woche wieder vorbei.' },
          { number: 12, prompt: 'Welchen Kuchen bestellt der Gast?', options: { a: 'Apfelkuchen.', b: 'Käsekuchen.', c: 'Kirschkuchen.' }, correctKey: 'b', explanationDe: 'Apfelkuchen ist aus, deshalb wählt er Käsekuchen.' },
          { number: 13, prompt: 'Wie viel bezahlt der Kunde insgesamt?', options: { a: '28,40 Euro.', b: '29,40 Euro.', c: '30,40 Euro.' }, correctKey: 'b', explanationDe: '28,40 Euro plus 1 Euro für die Einkaufstasche ergibt 29,40 Euro.' },
          { number: 14, prompt: 'Wann findet der Termin statt?', options: { a: 'Am Dienstag um 14 Uhr.', b: 'Am Mittwoch um 10 Uhr.', c: 'Am Mittwoch um 14 Uhr.' }, correctKey: 'b', explanationDe: 'Sie einigen sich auf Mittwoch um 10 Uhr.' },
          { number: 15, prompt: 'Wo befindet sich das Rathaus?', options: { a: 'Direkt an der ersten Ampel.', b: 'Links gegenüber dem Bahnhof.', c: 'In der Poststraße neben der Kirche.' }, correctKey: 'c', explanationDe: 'Nach links in die Poststraße, dann rechts neben der Kirche.' },
        ],
      },
    },
    lesen: {
      teil1: {
        instructionDe:
          'Sie sind im Kaufhaus „Zentrum“ und lesen die Informationstafel. In welchem Stockwerk finden Sie das Gesuchte? Wählen Sie a, b oder c (16–20).',
        boardTitle: 'KAUFHAUS ZENTRUM – Wegweiser',
        boardFloors: [
          { levelLabel: 'UG (Untergeschoss)', departments: 'Supermarkt · Bäckerei · Drogerie · Schlüsseldienst · Kundentoiletten' },
          { levelLabel: 'EG (Erdgeschoss)', departments: 'Information · Kosmetik · Parfümerie · Uhren & Schmuck · Taschen · Blumen' },
          { levelLabel: '1. OG', departments: 'Damenmode · Herrenmode · Schuhe · Änderungsschneiderei' },
          { levelLabel: '2. OG', departments: 'Kindermode · Spielwaren · Schreibwaren · Bücher · Sportartikel' },
          { levelLabel: '3. OG', departments: 'Elektrogeräte · Computer & Handys · Haushaltswaren · Geschirr · Café Panorama' },
        ],
        items: [
          { number: 16, prompt: 'Sie möchten einen neuen Wasserkocher und Teller kaufen.', options: { a: 'Im Untergeschoss.', b: 'Im 2. Obergeschoss.', c: 'Im 3. Obergeschoss.' }, correctKey: 'c', explanationDe: 'Elektrogeräte und Geschirr sind im 3. OG.' },
          { number: 17, prompt: 'Sie brauchen einen Ersatzschlüssel für Ihre Wohnung.', options: { a: 'Im Untergeschoss.', b: 'Im Erdgeschoss.', c: 'Im 1. Obergeschoss.' }, correctKey: 'a', explanationDe: 'Der Schlüsseldienst befindet sich im UG.' },
          { number: 18, prompt: 'Ihre neue Hose ist zu lang und soll kürzer genäht werden.', options: { a: 'Im Erdgeschoss.', b: 'Im 1. Obergeschoss.', c: 'Im 2. Obergeschoss.' }, correctKey: 'b', explanationDe: 'Die Änderungsschneiderei ist im 1. OG.' },
          { number: 19, prompt: 'Sie suchen ein Wörterbuch und ein Geschenk für ein Kind.', options: { a: 'Im 1. Obergeschoss.', b: 'Im 2. Obergeschoss.', c: 'Im 3. Obergeschoss.' }, correctKey: 'b', explanationDe: 'Bücher und Spielwaren liegen im 2. OG.' },
          { number: 20, prompt: 'Sie möchten einen Blumenstrauß kaufen.', options: { a: 'Im Untergeschoss.', b: 'Im Erdgeschoss.', c: 'Im 3. Obergeschoss.' }, correctKey: 'b', explanationDe: 'Blumen gibt es im Erdgeschoss.' },
        ],
      },
      teil2: {
        instructionDe: 'Lesen Sie den kurzen Zeitungsartikel und entscheiden Sie, ob die Sätze 21–25 richtig oder falsch sind.',
        articleTitle: 'Neuer Wochenmarkt auf dem Lindenplatz',
        articleParagraphs: [
          'Seit diesem Frühling gibt es jeden Mittwoch und Samstag auf dem Lindenplatz einen großen Wochenmarkt. Von 7:30 Uhr bis 13:30 Uhr verkaufen 25 Händler aus der Region frisches Obst, Gemüse, Käse, Honig und Blumen. Besonders beliebt ist der kleine Stand von Bauer Meier, der noch warmes Holzofenbrot anbietet.',
          'Viele Nachbarn kommen nicht nur zum Einkaufen, sondern trinken am Kaffeewagen auch zusammen einen Espresso. Wer mit dem Fahrrad kommt, findet am Nordeingang vierzig neue Fahrradständer. Autofahrer können im Parkhaus nebenan die erste Stunde kostenlos parken, wenn sie am Marktstand einen Zettel abholen.',
        ],
        items: [
          { number: 21, statement: 'Der Wochenmarkt auf dem Lindenplatz findet zweimal pro Woche statt.', correctKey: 'richtig', explanationDe: 'Er findet jeden Mittwoch und Samstag statt.' },
          { number: 22, statement: 'Man kann auf dem Markt bis 16 Uhr einkaufen.', correctKey: 'falsch', explanationDe: 'Der Markt ist von 7:30 bis 13:30 Uhr geöffnet.' },
          { number: 23, statement: 'Bei Bauer Meier gibt es frisches Brot.', correctKey: 'richtig', explanationDe: 'Er verkauft warmes Holzofenbrot.' },
          { number: 24, statement: 'Auf dem Markt gibt es keinen Kaffee zu kaufen.', correctKey: 'falsch', explanationDe: 'Es gibt einen Kaffeewagen, an dem Nachbarn Espresso trinken.' },
          { number: 25, statement: 'Autofahrer können im Parkhaus eine Stunde gratis parken, wenn sie einen Zettel vom Markt bekommen.', correctKey: 'richtig', explanationDe: 'Mit dem Zettel vom Marktstand ist die erste Stunde im Parkhaus kostenlos.' },
        ],
      },
      teil3: {
        instructionDe: 'Lesen Sie die fünf Situationen (26–30) und die acht Anzeigen (a–h). Welche Anzeige passt?',
        ads: [
          { key: 'a', title: 'Elektro-Outlet Nord', body: 'Waschmaschinen und Kühlschränke mit kleinen Kratzern 30 % günstiger. Mit 2 Jahren Garantie.' },
          { key: 'b', title: 'Fahrrad-Flohmarkt am Sonntag', body: 'Gebrauchte Damen-, Herren- und Kinderräder ab 40 €. 10–15 Uhr auf dem Schulhof der Goethe-Schule.' },
          { key: 'c', title: 'Kochkurs „Schnell & Lecker“', body: 'Dienstags 18–20 Uhr in der Volkshochschule. Ideal für Berufstätige, 15 € pro Abend.' },
          { key: 'd', title: 'Lieferservice FrischKorb', body: 'Wir bringen Ihren Supermarkteinkauf bis 21 Uhr direkt an die Wohnungstür. Ab 40 € Bestellwert versandkostenfrei.' },
          { key: 'e', title: 'Schneiderei Fadenfein', body: 'Reißverschlüsse austauschen, Hosen kürzen und Knöpfe annähen. Fertig in 48 Stunden.' },
          { key: 'f', title: 'Buchhandlung Seitenblick', body: 'Lernbücher Deutsch A1–C1, Kinderbücher und Romane. Bestellungen bis 17 Uhr sind am nächsten Morgen abholbereit.' },
          { key: 'g', title: 'Reinigung Blitzsauber', body: 'Anzüge, Mäntel und Gardinen schonend gereinigt. Abgabe Mo–Sa 8–19 Uhr.' },
          { key: 'h', title: 'Möbeltransport Klein & Schnell', body: 'Wir holen Ihre neuen Möbel im Möbelhaus ab und tragen sie in Ihre Wohnung. Ab 35 €.' },
        ],
        situations: [
          { number: 26, text: 'Ihre Waschmaschine ist kaputt und Sie suchen günstig ein neues Gerät mit Garantie.', correctKey: 'a', explanationDe: 'Elektro-Outlet Nord verkauft Waschmaschinen 30 % günstiger mit 2 Jahren Garantie.' },
          { number: 27, text: 'Der Reißverschluss Ihrer Winterjacke ist kaputt und muss schnell repariert werden.', correctKey: 'e', explanationDe: 'Schneiderei Fadenfein tauscht Reißverschlüsse in 48 Stunden aus.' },
          { number: 28, text: 'Sie suchen ein günstiges gebrauchtes Fahrrad für Ihre Tochter.', correctKey: 'b', explanationDe: 'Auf dem Fahrrad-Flohmarkt gibt es gebrauchte Kinderräder ab 40 €.' },
          { number: 29, text: 'Sie haben einen großen Schrank gekauft, besitzen aber kein eigenes Auto für den Transport.', correctKey: 'h', explanationDe: 'Möbeltransport Klein & Schnell holt Möbel ab und trägt sie in die Wohnung.' },
          { number: 30, text: 'Sie sind abends erst spät zu Hause und möchten Lebensmittel bequem liefern lassen.', correctKey: 'd', explanationDe: 'FrischKorb liefert Supermarkteinkäufe bis 21 Uhr an die Tür.' },
        ],
      },
    },
    schreiben: {
      teil1: {
        instructionDe: 'Lesen Sie die Information und ergänzen Sie die 5 fehlenden Angaben im Bestellformular.',
        formTitle: 'Kundenkarte & Lieferservice – Anmeldung',
        contextText:
          'Ihre Nachbarin Frau Petra Hofmann (geboren am 14.08.1968) wohnt in der Lindenstraße 22, 50674 Köln. Sie möchte jeden Freitag frisches Gemüse geliefert bekommen und möchte bequem per Bankeinzug bezahlen. Ihre Telefonnummer ist 0221-489210.',
        gaps: [
          { number: 1, label: 'Vor- und Nachname', placeholder: 'z. B. Petra Hofmann', acceptedAnswers: ['Petra Hofmann', 'Hofmann, Petra'], displayAnswer: 'Petra Hofmann', explanationDe: 'Name laut Text: Petra Hofmann.' },
          { number: 2, label: 'Straße und Hausnummer', placeholder: 'z. B. Musterstraße 1', acceptedAnswers: ['Lindenstraße 22', 'Lindenstr. 22'], displayAnswer: 'Lindenstraße 22', explanationDe: 'Adresse: Lindenstraße 22.' },
          { number: 3, label: 'Postleitzahl und Ort', placeholder: 'z. B. 50674 Köln', acceptedAnswers: ['50674 Köln', '50674 Koeln'], displayAnswer: '50674 Köln', explanationDe: 'PLZ und Stadt: 50674 Köln.' },
          { number: 4, label: 'Gewünschter Liefertag', placeholder: 'Wochentag', acceptedAnswers: ['Freitag', 'freitags', 'jeden Freitag'], displayAnswer: 'Freitag', explanationDe: 'Sie möchte jeden Freitag geliefert bekommen.' },
          { number: 5, label: 'Zahlungsart', placeholder: 'z. B. Bar / Bankeinzug', acceptedAnswers: ['Bankeinzug', 'per Bankeinzug'], displayAnswer: 'Bankeinzug', explanationDe: 'Zahlungsart laut Text: Bankeinzug.' },
        ],
      },
      teil2: {
        instructionDe: 'Schreiben Sie eine kurze E-Mail (ca. 45–60 Wörter) an Ihren Freund Samy zu allen drei Punkten.',
        situation: 'Sie möchten am Samstag zusammen mit Ihrem Freund Samy im Einkaufszentrum einkaufen gehen.',
        leitpunkte: [
          'Warum möchten Sie einkaufen gehen? (Was brauchen Sie?)',
          'Wann und wo wollen Sie sich treffen?',
          'Was möchten Sie nach dem Einkaufen zusammen machen?',
        ],
        minWords: 45,
        redemittel: [
          'Hast du am Samstag Zeit?',
          'Ich brauche dringend ..., deshalb möchte ich ...',
          'Wollen wir uns um ... Uhr vor ... treffen?',
          'Danach können wir noch zusammen ...',
        ],
        modelSolution:
          'Lieber Samy,\n\nhast du am Samstagvormittag Zeit? Ich brauche eine neue Winterjacke und warme Schuhe, deshalb möchte ich ins große Einkaufszentrum fahren. Wollen wir uns um 10:30 Uhr direkt vor dem Haupteingang treffen? Nach dem Einkaufen können wir gern noch zusammen im Café einen Kaffee trinken und etwas essen. Gib mir bitte kurz Bescheid!\n\nViele Grüße\n[Name]',
      },
    },
    sprechen: {
      teil1: {
        title: 'Teil 1: Fragen zur Person (~3 Min.)',
        instructionDe: 'Ziehen Sie vier Stichwortkarten und stellen Sie Ihrem Partner einfache Fragen.',
        keywordCards: [
          { keyword: 'Wohnort', sampleQuestion: 'Wo wohnst du und wie gefällt dir deine Stadt?', sampleAnswer: 'Ich wohne seit einem Jahr in Bremen. Die Stadt ist sehr schön und nicht zu laut.' },
          { keyword: 'Einkaufen', sampleQuestion: 'Wo kaufst du meistens Lebensmittel ein?', sampleAnswer: 'Ich kaufe zweimal pro Woche im Supermarkt um die Ecke und samstags auf dem Markt ein.' },
          { keyword: 'Beruf / Kurs', sampleQuestion: 'Was machst du von Montag bis Freitag?', sampleAnswer: 'Vormittags besuche ich den A2-Deutschkurs und nachmittags arbeite ich im Café.' },
          { keyword: 'Wochenende', sampleQuestion: 'Was machst du am liebsten am Sonntag?', sampleAnswer: 'Am Sonntag schlafe ich lange, koche mit meiner Familie und gehe spazieren.' },
        ],
      },
      teil2: {
        title: 'Teil 2: Über sich selbst erzählen (~6 Min.)',
        instructionDe: 'Erzählen Sie anhand der Themenkarte über Ihren Einkaufsalltag.',
        topicCardTitle: 'Einkaufen und Geld ausgeben',
        guidingPoints: ['Wie oft gehen Sie einkaufen?', 'Was kaufen Sie am liebsten?', 'Supermarkt oder Internet?', 'Mit wem gehen Sie einkaufen?'],
        redemittel: ['Ich gehe meistens ... Mal pro Woche einkaufen.', 'Am liebsten kaufe ich ...', 'Lebensmittel kaufe ich immer im Supermarkt, aber ...'],
        sampleMonologue:
          'Ich gehe meistens zweimal pro Woche einkaufen – am Mittwoch und am Samstag. Am liebsten kaufe ich frisches Obst, Gemüse und gutes Brot beim Bäcker. Kleidung kaufe ich lieber im Geschäft als im Internet, weil ich alles anprobieren möchte. Am Samstag gehe ich oft zusammen mit meinem Bruder einkaufen, weil wir dann gemeinsam kochen.',
      },
      teil3: {
        title: 'Teil 3: Gemeinsam etwas planen (~6 Min.)',
        instructionDe: 'Sie möchten zusammen ein Geburtstagsgeschenk für Ihre Deutschlehrerin kaufen. Finden Sie einen gemeinsamen Termin.',
        scenario: 'Wann gehen wir in die Stadt? Was schenken wir? Wie viel Geld geben wir aus?',
        scheduleHint: 'A hat Dienstag nachmittags frei, B hat Donnerstag ab 16 Uhr und Samstagvormittag Zeit.',
        redemittel: ['Hast du am Donnerstag um 16:30 Uhr Zeit?', 'Da kann ich leider nicht, aber wie ist es am Samstag?', 'Was meinst du: Blumen oder ein schönes Buch?'],
        sampleDialogue: [
          { speaker: 'Partner A', text: 'Wollen wir das Geschenk für Frau Meyer zusammen kaufen? Hast du am Dienstag um 15 Uhr Zeit?' },
          { speaker: 'Partner B', text: 'Dienstag muss ich arbeiten. Geht es am Samstag um 11 Uhr?' },
          { speaker: 'Partner A', text: 'Ja, Samstag um 11 Uhr ist super! Sollen wir Blumen und eine kleine Schachtel Pralinen kaufen?' },
          { speaker: 'Partner B', text: 'Tolle Idee! Jeder zahlt etwa fünf Euro. Treffen wir uns vor der Buchhandlung!' },
        ],
      },
    },
  },

  /* ==========================================================================
   * TELC A2 — MODELLPRÜFUNG 2: Bürgeramt, Wohnung & Umzug
   * ======================================================================== */
  {
    id: 'telc-a2-modell-2',
    level: 'A2',
    examNumber: 2,
    label: 'telc Deutsch A2 · Modellprüfung 2',
    themeDe: 'Bürgeramt, Wohnung & Umzug',
    themeAr: 'مكتب المواطنين والسكن والانتقال',
    isFreeForGuests: false,
    hoeren: {
      teil1: {
        instructionDe: 'Sie hören fünf kurze Ansagen (1–5). Wählen Sie a, b oder c.',
        transcript: [
          { speaker: 'Ansage 1 (Bürgeramt)', text: 'Willkommen beim Bürgeramt Süd. Unsere Öffnungszeiten sind Montag bis Mittwoch von 8 bis 15 Uhr, Donnerstag von 8 bis 18 Uhr und Freitag bis 12 Uhr. Bitte ziehen Sie eine Wartenummer.' },
          { speaker: 'Ansage 2 (Vermieter)', text: 'Guten Tag Herr Nabil, hier spricht Herr Wagner. Der Handwerker für das Küchenfenster kommt nicht am Montag, sondern am Dienstag um 9:30 Uhr. Vielen Dank!' },
          { speaker: 'Ansage 3 (Hausverwaltung)', text: 'Liebe Mieterinnen und Mieter, am kommenden Mittwoch wird der Strom im ganzen Haus von 10 bis 11 Uhr kurz abgestellt. Bitte nutzen Sie in dieser Zeit nicht den Aufzug.' },
          { speaker: 'Ansage 4 (Möbelhaus)', text: 'Durchsage im Möbelhaus: Der kleine Junge Leo sucht seine Mutter. Er wartet im Kinderparadies im Erdgeschoss neben dem Restaurant.' },
          { speaker: 'Ansage 5 (Post)', text: 'Guten Tag, Ihr Paket aus Marokko liegt ab sofort in der Postfiliale Hauptstraße 18 zur Abholung bereit. Bitte bringen Sie Ihren Ausweis mit. Die Filiale schließt um 18 Uhr.' },
        ],
        items: [
          { number: 1, prompt: 'An welchem Tag ist das Bürgeramt am längsten geöffnet?', options: { a: 'Am Montag.', b: 'Am Donnerstag.', c: 'Am Freitag.' }, correctKey: 'b', explanationDe: 'Donnerstags ist bis 18 Uhr geöffnet.' },
          { number: 2, prompt: 'Wann kommt der Handwerker?', options: { a: 'Am Montag um 9:30 Uhr.', b: 'Am Dienstag um 9:30 Uhr.', c: 'Am Dienstag um 11 Uhr.' }, correctKey: 'b', explanationDe: 'Er kommt am Dienstag um 9:30 Uhr.' },
          { number: 3, prompt: 'Was sollen die Mieter am Mittwoch zwischen 10 und 11 Uhr nicht benutzen?', options: { a: 'Die Haustür.', b: 'Den Aufzug.', c: 'Die Waschmaschine im Keller.' }, correctKey: 'b', explanationDe: 'Wegen der Stromabschaltung soll man den Aufzug nicht nutzen.' },
          { number: 4, prompt: 'Wo wartet der kleine Junge Leo?', options: { a: 'An der Kasse.', b: 'Auf dem Parkplatz.', c: 'Im Kinderparadies im Erdgeschoss.' }, correctKey: 'c', explanationDe: 'Er wartet im Kinderparadies im Erdgeschoss.' },
          { number: 5, prompt: 'Was muss man zur Abholung des Pakets mitbringen?', options: { a: 'Den Ausweis.', b: 'Den Mietvertrag.', c: 'Zehn Euro Gebühr.' }, correctKey: 'a', explanationDe: 'Bitte bringen Sie Ihren Ausweis mit.' },
        ],
      },
      teil2: {
        instructionDe: 'Zwei Nachbarn sprechen über die neuen Bewohner im Haus. Wer wohnt in welchem Stockwerk / was macht wer? Ordnen Sie 6–10 zu (a–g).',
        conversationTitle: 'Die neuen Nachbarn im Mehrfamilienhaus',
        transcript: [
          { speaker: 'Frau Klein', text: 'Hallo Herr Öztürk! Haben Sie schon unsere neuen Nachbarn kennengelernt?' },
          { speaker: 'Herr Öztürk', text: 'Ja, im Erdgeschoss wohnt jetzt Herr Schuster. Er ist Rentner und hat einen sehr lieben kleinen Hund.' },
          { speaker: 'Frau Klein', text: 'Und im ersten Stock wohnt seit gestern Familie Rossi mit zwei kleinen Kindern.' },
          { speaker: 'Herr Öztürk', text: 'Genau! Im zweiten Stock wohnt die Studentin Miriam – sie spielt manchmal wunderschön Klavier.' },
          { speaker: 'Frau Klein', text: 'Im dritten Stock ist letzte Woche Herr Youssef eingezogen. Er arbeitet als Krankenpfleger im Klinikum.' },
          { speaker: 'Herr Öztürk', text: 'Und ganz oben im Dachgeschoss wohnt immer noch Frau Brandt, die viele Blumen auf ihrem Balkon hat.' },
        ],
        options: [
          { key: 'a', label: 'Hat einen kleinen Hund' },
          { key: 'b', label: 'Familie mit zwei Kindern' },
          { key: 'c', label: 'Studentin, spielt Klavier' },
          { key: 'd', label: 'Arbeitet als Krankenpfleger' },
          { key: 'e', label: 'Hat viele Blumen auf dem Balkon' },
          { key: 'f', label: 'Arbeitet in einer Bäckerei' },
          { key: 'g', label: 'Hat drei Katzen' },
        ],
        items: [
          { number: 6, prompt: 'Herr Schuster (Erdgeschoss)', correctKey: 'a', explanationDe: 'Er ist Rentner und hat einen kleinen Hund.' },
          { number: 7, prompt: 'Familie Rossi (1. Stock)', correctKey: 'b', explanationDe: 'Familie Rossi hat zwei kleine Kinder.' },
          { number: 8, prompt: 'Miriam (2. Stock)', correctKey: 'c', explanationDe: 'Miriam ist Studentin und spielt Klavier.' },
          { number: 9, prompt: 'Herr Youssef (3. Stock)', correctKey: 'd', explanationDe: 'Herr Youssef arbeitet als Krankenpfleger.' },
          { number: 10, prompt: 'Frau Brandt (Dachgeschoss)', correctKey: 'e', explanationDe: 'Sie hat viele Blumen auf dem Balkon.' },
        ],
      },
      teil3: {
        instructionDe: 'Sie hören fünf kurze Gespräche (11–15). Wählen Sie a, b oder c.',
        transcript: [
          { speaker: 'Gespräch 11', text: 'Frau: Wie groß ist deine neue Wohnung? – Mann: Sie hat 58 Quadratmeter, zwei Zimmer, eine kleine Küche und einen Balkon zum Garten. – Frau: Klingt toll! Wie hoch ist die Warmmiete? – Mann: 640 Euro.' },
          { speaker: 'Gespräch 12', text: 'Mitarbeiterin: Guten Tag, was kann ich für Sie tun? – Mann: Ich bin letzte Woche umgezogen und möchte meine neue Adresse anmelden. – Mitarbeiterin: Haben Sie das Formular vom Vermieter dabei? – Mann: Ja, hier ist es zusammen mit meinem Pass.' },
          { speaker: 'Gespräch 13', text: 'Nachbarin: Entschuldigung, in welche Tonne gehören alte Zeitungen? – Nachbar: Papier und Kartons kommen immer in die blaue Tonne rechts am Tor. Plastik kommt in den gelben Sack.' },
          { speaker: 'Gespräch 14', text: 'Freund: Brauchst du am Samstag noch Hilfe beim Streichen? – Freundin: Sehr gern! Farbe und Pinsel habe ich schon gekauft. Kommst du um 10 Uhr? – Freund: Alles klar, bis Samstag!' },
          { speaker: 'Gespräch 15', text: 'Mann: Guten Tag, ich rufe wegen der Wohnungsanzeige an. Ist die Dreizimmerwohnung noch frei? – Maklerin: Ja, wir machen am Donnerstag um 17 Uhr eine Besichtigung. Soll ich Ihren Namen notieren? – Mann: Ja, bitte!' },
        ],
        items: [
          { number: 11, prompt: 'Wie viele Zimmer hat die neue Wohnung?', options: { a: 'Ein Zimmer.', b: 'Zwei Zimmer.', c: 'Drei Zimmer.' }, correctKey: 'b', explanationDe: 'Sie hat 58 Quadratmeter und zwei Zimmer.' },
          { number: 12, prompt: 'Warum ist der Mann im Bürgeramt?', options: { a: 'Er braucht einen neuen Führerschein.', b: 'Er möchte seine neue Adresse anmelden.', c: 'Er will eine Wohnung mieten.' }, correctKey: 'b', explanationDe: 'Er möchte nach dem Umzug seine neue Adresse anmelden.' },
          { number: 13, prompt: 'Welche Farbe hat die Tonne für alte Zeitungen?', options: { a: 'Gelb.', b: 'Grün.', c: 'Blau.' }, correctKey: 'c', explanationDe: 'Papier und Kartons gehören in die blaue Tonne.' },
          { number: 14, prompt: 'Was hat die Freundin schon besorgt?', options: { a: 'Neue Möbel.', b: 'Farbe und Pinsel.', c: 'Umzugskartons.' }, correctKey: 'b', explanationDe: 'Farbe und Pinsel hat sie bereits gekauft.' },
          { number: 15, prompt: 'Wann ist die Wohnungsbesichtigung?', options: { a: 'Am Donnerstag um 17 Uhr.', b: 'Am Freitag um 17 Uhr.', c: 'Am Samstag um 10 Uhr.' }, correctKey: 'a', explanationDe: 'Die Maklerin nennt Donnerstag um 17 Uhr.' },
        ],
      },
    },
    lesen: {
      teil1: {
        instructionDe: 'Lesen Sie die Informationstafel im Bürgeramt und wählen Sie a, b oder c (16–20).',
        boardTitle: 'BÜRGERAMT STADTMITTE – Wegweiser',
        boardFloors: [
          { levelLabel: 'Erdgeschoss (Zimmer 1–10)', departments: 'Information · Wartenummern · Fundbüro · Gelbe Säcke' },
          { levelLabel: '1. Stock (Zimmer 11–25)', departments: 'Einwohnermeldeamt (Anmeldung / Abmeldung) · Personalausweis · Reisepass' },
          { levelLabel: '2. Stock (Zimmer 26–40)', departments: 'Führerscheinstelle · Kfz-Zulassung · Parkausweis für Anwohner' },
          { levelLabel: '3. Stock (Zimmer 41–55)', departments: 'Standesamt (Heirat & Geburtsurkunde) · Wohngeldstelle · Familienkasse' },
        ],
        items: [
          { number: 16, prompt: 'Sie haben Ihren Schirm im Bus verloren und möchten nachfragen.', options: { a: 'Im Erdgeschoss.', b: 'Im 1. Stock.', c: 'Im 2. Stock.' }, correctKey: 'a', explanationDe: 'Das Fundbüro ist im Erdgeschoss.' },
          { number: 17, prompt: 'Sie brauchen einen neuen Reisepass.', options: { a: 'Im Erdgeschoss.', b: 'Im 1. Stock.', c: 'Im 3. Stock.' }, correctKey: 'b', explanationDe: 'Personalausweis und Reisepass gibt es im 1. Stock.' },
          { number: 18, prompt: 'Sie möchten einen Parkausweis für Ihre Straße beantragen.', options: { a: 'Im 1. Stock.', b: 'Im 2. Stock.', c: 'Im 3. Stock.' }, correctKey: 'b', explanationDe: 'Parkausweise für Anwohner werden im 2. Stock ausgestellt.' },
          { number: 19, prompt: 'Sie brauchen eine Geburtsurkunde für Ihr Baby.', options: { a: 'Im Erdgeschoss.', b: 'Im 2. Stock.', c: 'Im 3. Stock.' }, correctKey: 'c', explanationDe: 'Das Standesamt ist im 3. Stock.' },
          { number: 20, prompt: 'Sie sind umgezogen und möchten Ihren neuen Wohnsitz anmelden.', options: { a: 'Im Erdgeschoss.', b: 'Im 1. Stock.', c: 'Im 3. Stock.' }, correctKey: 'b', explanationDe: 'Das Einwohnermeldeamt ist im 1. Stock.' },
        ],
      },
      teil2: {
        instructionDe: 'Lesen Sie den Text und entscheiden Sie: richtig oder falsch (21–25)?',
        articleTitle: 'Hausordnung im Wohnpark am See',
        articleParagraphs: [
          'Herzlich willkommen im Wohnpark am See! Damit sich alle Nachbarn wohlfühlen, gelten in unseren Häusern klare Ruhezeiten: Mittags von 13 bis 15 Uhr und nachts ab 22 Uhr bis 7 Uhr morgens soll Musik nur in Zimmerlautstärke laufen. Waschen und Staubsaugen ist sonntags nicht erlaubt.',
          'Kinderwagen und Fahrräder dürfen aus Sicherheitsgründen nicht im Treppenhaus abgestellt werden; dafür steht hinter dem Haus ein abschließbarer Fahrradraum zur Verfügung. Jeder Haushalt reinigt einmal im Monat das Treppenhaus auf seiner Etage. Bei Fragen hilft unser Hausmeister Herr Köhler montags bis freitags von 8 bis 16 Uhr gern weiter.',
        ],
        items: [
          { number: 21, statement: 'Ab 22 Uhr abends beginnt die Nachtruhe.', correctKey: 'richtig', explanationDe: 'Nachts gilt Ruhezeit von 22 bis 7 Uhr.' },
          { number: 22, statement: 'Am Sonntag darf man den ganzen Tag staubsaugen.', correctKey: 'falsch', explanationDe: 'Waschen und Staubsaugen ist sonntags nicht erlaubt.' },
          { number: 23, statement: 'Fahrräder sollen im Fahrradraum hinter dem Haus abgestellt werden.', correctKey: 'richtig', explanationDe: 'Im Treppenhaus ist es verboten; hinter dem Haus gibt es den Fahrradraum.' },
          { number: 24, statement: 'Eine Reinigungsfirma putzt jede Woche das Treppenhaus.', correctKey: 'falsch', explanationDe: 'Jeder Haushalt reinigt einmal im Monat auf seiner Etage selbst.' },
          { number: 25, statement: 'Der Hausmeister ist auch am Samstag telefonisch erreichbar.', correctKey: 'falsch', explanationDe: 'Herr Köhler arbeitet montags bis freitags von 8 bis 16 Uhr.' },
        ],
      },
      teil3: {
        instructionDe: 'Ordnen Sie die fünf Situationen (26–30) den acht Anzeigen (a–h) zu.',
        ads: [
          { key: 'a', title: '2-Zimmer-Wohnung mit Balkon', body: '55 m², ruhige Lage nahe S-Bahn, Einbauküche vorhanden. 610 € warm, frei ab 1. Juni.' },
          { key: 'b', title: 'Umzugskartons günstig mieten', body: 'Stabile Kartons ab 1 € pro Stück für 4 Wochen. Lieferung und Abholung möglich.' },
          { key: 'c', title: 'Gebrauchtes Sofa zu verschenken', body: 'Bequemes graues 3-Sitzer-Sofa, sauber, nur für Selbstabholer im 2. Stock (ohne Aufzug).' },
          { key: 'd', title: 'Internet & WLAN sofort startklar', body: 'Schneller Glasfaser-Anschluss für neue Wohnungen ab 29,99 € im Monat. Kostenloser Router inklusive.' },
          { key: 'e', title: 'Klempner-Notdienst Schnellhilfe', body: 'Tropfender Wasserhahn oder verstopfter Abfluss? Wir helfen schnell und fair.' },
          { key: 'f', title: 'Hausratversicherung SicherHeim', body: 'Schutz für Ihre Möbel und Geräte bei Feuer, Wasser oder Einbruch schon ab 5 € pro Monat.' },
          { key: 'g', title: 'Gartenhilfe am Wochenende', body: 'Zuverlässiger Student mäht Rasen und schneidet Hecken für 15 € pro Stunde.' },
          { key: 'h', title: 'WG-Zimmer für Studenten', body: '14 m² möbliert in 4er-WG, direkt an der Uni. 350 € inklusive Nebenkosten.' },
        ],
        situations: [
          { number: 26, text: 'In Ihrer Küche tropft der Wasserhahn ununterbrochen und Sie brauchen einen Fachmann.', correctKey: 'e', explanationDe: 'Klempner-Notdienst Schnellhilfe repariert tropfende Wasserhähne.' },
          { number: 27, text: 'Sie ziehen bald um und möchten stabile Kisten für Ihre Bücher und Kleidung ausleihen.', correctKey: 'b', explanationDe: 'Anzeige b vermietet stabile Umzugskartons ab 1 €.' },
          { number: 28, text: 'Sie sind neu eingezogen und suchen einen günstigen WLAN-Anschluss mit Router.', correctKey: 'd', explanationDe: 'Anzeige d bietet Internet & WLAN inklusive kostenlosem Router.' },
          { number: 29, text: 'Sie suchen eine ruhige Zweizimmerwohnung mit eigener Küche in der Nähe der S-Bahn.', correctKey: 'a', explanationDe: 'Anzeige a bietet eine 2-Zimmer-Wohnung mit Einbauküche nahe S-Bahn.' },
          { number: 30, text: 'Sie brauchen ein Sofa für Ihr Wohnzimmer, möchten dafür aber kein Geld ausgeben.', correctKey: 'c', explanationDe: 'Ein gepflegtes graues Sofa wird an Selbstabholer verschenkt.' },
        ],
      },
    },
    schreiben: {
      teil1: {
        instructionDe: 'Ergänzen Sie die 5 Angaben im Anmeldeformular für die neue Wohnung.',
        formTitle: 'Wohnungsanmeldung – Bürgeramt',
        contextText:
          'Herr Rachid Mansour ist am 03.05.1994 in Rabat geboren. Er zieht am 01.07.2026 in die Bahnhofstraße 9, 40210 Düsseldorf ein. Sein neuer Vermieter heißt Thomas Weber.',
        gaps: [
          { number: 1, label: 'Nachname', acceptedAnswers: ['Mansour'], displayAnswer: 'Mansour', explanationDe: 'Nachname: Mansour.' },
          { number: 2, label: 'Vorname', acceptedAnswers: ['Rachid'], displayAnswer: 'Rachid', explanationDe: 'Vorname: Rachid.' },
          { number: 3, label: 'Geburtsdatum', acceptedAnswers: ['03.05.1994', '3.5.1994'], displayAnswer: '03.05.1994', explanationDe: 'Geburtsdatum: 03.05.1994.' },
          { number: 4, label: 'Einzugsdatum', acceptedAnswers: ['01.07.2026', '1.7.2026'], displayAnswer: '01.07.2026', explanationDe: 'Einzug am 01.07.2026.' },
          { number: 5, label: 'Name des Vermieters', acceptedAnswers: ['Thomas Weber', 'Weber'], displayAnswer: 'Thomas Weber', explanationDe: 'Vermieter: Thomas Weber.' },
        ],
      },
      teil2: {
        instructionDe: 'Schreiben Sie eine kurze Nachricht (ca. 45–60 Wörter) an Ihre neue Nachbarin Frau Berger.',
        situation: 'Sie ziehen nächste Woche in das Haus ein und möchten sich kurz vorstellen.',
        leitpunkte: [
          'Stellen Sie sich kurz vor (Name, wer mit Ihnen einzieht).',
          'Schreiben Sie, an welchem Tag der Umzug stattfindet (Entschuldigung für eventuellen Lärm).',
          'Laden Sie Frau Berger danach auf einen Kaffee ein.',
        ],
        minWords: 45,
        redemittel: [
          'Guten Tag Frau Berger, ich bin Ihr neuer Nachbar ...',
          'Am Samstag ziehen wir ein, es könnte kurz etwas lauter werden.',
          'Danach möchte ich Sie herzlich auf eine Tasse Kaffee einladen.',
        ],
        modelSolution:
          'Liebe Frau Berger,\n\nich heiße Karim und ziehe nächste Woche zusammen mit meiner Frau in die Wohnung neben Ihnen im zweiten Stock ein. Unser Umzug ist am Samstag von 9 bis 14 Uhr. Bitte entschuldigen Sie, falls es beim Tragen der Möbel kurz etwas lauter wird. Wenn alles fertig ist, laden wir Sie nächste Woche sehr gern auf Kaffee und Kuchen zu uns ein!\n\nFreundliche Grüße\nKarim',
      },
    },
    sprechen: {
      teil1: {
        title: 'Teil 1: Fragen zur Person (~3 Min.)',
        instructionDe: 'Stellen Sie sich gegenseitig Fragen zu den Stichwortkarten.',
        keywordCards: [
          { keyword: 'Wohnung / Haus', sampleQuestion: 'Wohnst du in einer Wohnung oder in einem Haus?', sampleAnswer: 'Ich wohne in einer gemütlichen Zweizimmerwohnung im dritten Stock.' },
          { keyword: 'Nachbarn', sampleQuestion: 'Wie sind deine Nachbarn?', sampleAnswer: 'Meine Nachbarn sind sehr freundlich, wir helfen uns oft mit Paketen.' },
          { keyword: 'Möbel', sampleQuestion: 'Welches Zimmer in deiner Wohnung magst du am liebsten?', sampleAnswer: 'Ich mag die Küche am liebsten, weil es dort sehr hell ist.' },
          { keyword: 'Stadtteil', sampleQuestion: 'Was gibt es in der Nähe deiner Wohnung?', sampleAnswer: 'Gleich um die Ecke sind eine Bäckerei, ein Park und die Bushaltestelle.' },
        ],
      },
      teil2: {
        title: 'Teil 2: Über sich selbst erzählen (~6 Min.)',
        instructionDe: 'Erzählen Sie über Ihre Wohnung und Ihre Traumwohnung.',
        topicCardTitle: 'Wie ich wohne',
        guidingPoints: ['Wie groß ist Ihre Wohnung?', 'Mit wem wohnen Sie?', 'Was gefällt Ihnen gut?', 'Was möchten Sie ändern?'],
        redemittel: ['Meine Wohnung hat ... Zimmer und liegt in ...', 'Besonders gut gefällt mir ...', 'In Zukunft hätte ich gern einen größeren Balkon.'],
        sampleMonologue:
          'Ich wohne seit acht Monaten mit meinem Mann in einer Zweizimmerwohnung in Köln. Sie ist 54 Quadratmeter groß und liegt sehr zentral. Besonders gut gefällt mir das helle Wohnzimmer und dass die Straßenbahn nur zwei Minuten entfernt ist. Leider haben wir keinen Balkon – in meiner Traumwohnung möchte ich unbedingt einen Balkon für viele Blumen.',
      },
      teil3: {
        title: 'Teil 3: Gemeinsam etwas planen (~6 Min.)',
        instructionDe: 'Ihr Freund zieht um und braucht Hilfe. Planen Sie gemeinsam den Umzugstag.',
        scenario: 'Wann treffen wir uns? Wer bringt Werkzeug oder Essen mit?',
        scheduleHint: 'A kann Samstag ab 9 Uhr, B hat bis 10 Uhr einen Arzttermin.',
        redemittel: ['Wann sollen wir bei ihm sein?', 'Um 10:30 Uhr passt es mir perfekt.', 'Ich bringe Werkzeug und Getränke mit.'],
        sampleDialogue: [
          { speaker: 'Partner A', text: 'Unser Freund Ali zieht am Samstag um. Treffen wir uns um 9 Uhr bei ihm?' },
          { speaker: 'Partner B', text: 'Um 9 Uhr habe ich noch einen Arzttermin. Ich komme um 10:30 Uhr direkt dazu!' },
          { speaker: 'Partner A', text: 'Kein Problem! Ich helfe schon mit den ersten Kartons, und du bringst Brötchen für die Pause mit, einverstanden?' },
        ],
      },
    },
  },

  /* ==========================================================================
   * TELC A2 — MODELLPRÜFUNG 3: Arbeit, Büro & Termine
   * ======================================================================== */
  {
    id: 'telc-a2-modell-3',
    level: 'A2',
    examNumber: 3,
    label: 'telc Deutsch A2 · Modellprüfung 3',
    themeDe: 'Arbeit, Büro & Termine',
    themeAr: 'العمل والمكتب وتنظيم المواعيد',
    isFreeForGuests: false,
    hoeren: {
      teil1: {
        instructionDe: 'Sie hören fünf Ansagen aus dem Arbeitsalltag (1–5). Wählen Sie a, b oder c.',
        transcript: [
          { speaker: 'Ansage 1', text: 'Guten Morgen, hier spricht Frau Sommer aus dem Sekretariat. Unsere Teambesprechung findet heute nicht in Raum 204, sondern im Konferenzraum 310 im dritten Stock statt.' },
          { speaker: 'Ansage 2', text: 'Hallo Herr Bahr, hier ist Ihre Chefin. Ich sitze leider im Stau und komme etwa dreißig Minuten später. Bitte fangen Sie um 9 Uhr schon mit den Kundenanrufen an.' },
          { speaker: 'Ansage 3', text: 'Liebe Kolleginnen und Kollegen, heute gibt es in der Kantine ab 11:30 Uhr Gemüselasagne, Hähnchen mit Reis oder frischen Salat. Das Menü kostet für Mitarbeiter 4,50 Euro.' },
          { speaker: 'Ansage 4', text: 'Willkommen bei der IT-Hotline. Wenn Ihr Computer nicht startet, drücken Sie die Eins. Für ein neues Passwort drücken Sie die Zwei.' },
          { speaker: 'Ansage 5', text: 'Hallo Nadia, hier ist Stefan aus dem Lager. Vergiss bitte nicht, heute vor 15 Uhr deinen Urlaubsantrag für den August bei Frau Klein abzugeben.' },
        ],
        items: [
          { number: 1, prompt: 'Wo findet die Teambesprechung heute statt?', options: { a: 'In Raum 204.', b: 'In Raum 310.', c: 'In der Kantine.' }, correctKey: 'b', explanationDe: 'Sie findet im Konferenzraum 310 statt.' },
          { number: 2, prompt: 'Warum kommt die Chefin später?', options: { a: 'Sie hat einen Arzttermin.', b: 'Sie steht im Stau.', c: 'Ihr Zug fällt aus.' }, correctKey: 'b', explanationDe: 'Sie sitzt im Stau und kommt 30 Minuten später.' },
          { number: 3, prompt: 'Wie viel kostet das Mittagessen für Mitarbeiter?', options: { a: '3,50 Euro.', b: '4,50 Euro.', c: '5,50 Euro.' }, correctKey: 'b', explanationDe: 'Das Menü kostet für Mitarbeiter 4,50 Euro.' },
          { number: 4, prompt: 'Welche Taste muss man für ein neues Passwort drücken?', options: { a: 'Die Eins.', b: 'Die Zwei.', c: 'Die Drei.' }, correctKey: 'b', explanationDe: 'Für ein neues Passwort drücken Sie die Zwei.' },
          { number: 5, prompt: 'Was soll Nadia bis 15 Uhr abgeben?', options: { a: 'Den Schlüssel für das Lager.', b: 'Ihren Urlaubsantrag für August.', c: 'Eine Rechnung.' }, correctKey: 'b', explanationDe: 'Sie soll ihren Urlaubsantrag bei Frau Klein abgeben.' },
        ],
      },
      teil2: {
        instructionDe: 'Zwei Kollegen sprechen über die Aufgaben im Büro. Wer macht was? Ordnen Sie 6–10 zu (a–g).',
        conversationTitle: 'Aufgabenverteilung für den Tag der offenen Tür',
        transcript: [
          { speaker: 'Maren', text: 'Hallo Kemal, nächste Woche ist unser Tag der offenen Tür. Hast du die Liste mit allen Aufgaben?' },
          { speaker: 'Kemal', text: 'Ja! Ich kümmere mich um die Computer und den Beamer im Vortragsraum.' },
          { speaker: 'Maren', text: 'Gut! Frau Richter begrüßt die Gäste am Haupteingang und verteilt die Namensschilder.' },
          { speaker: 'Kemal', text: 'Und wer macht Fotos für unsere Internetseite?' },
          { speaker: 'Maren', text: 'Das übernimmt Jonas, er hat eine sehr gute Kamera. Und Lena bestellt die Brötchen und den Kaffee.' },
          { speaker: 'Kemal', text: 'Perfekt! Und du, Maren?' },
          { speaker: 'Maren', text: 'Ich führe die Besucher durch unsere Werkstatt und erkläre die Maschinen.' },
        ],
        options: [
          { key: 'a', label: 'Computer und Beamer aufbauen' },
          { key: 'b', label: 'Gäste am Eingang begrüßen' },
          { key: 'c', label: 'Fotos für die Webseite machen' },
          { key: 'd', label: 'Brötchen und Kaffee bestellen' },
          { key: 'e', label: 'Besucher durch die Werkstatt führen' },
          { key: 'f', label: 'Musik spielen' },
          { key: 'g', label: 'Parkplätze einweisen' },
        ],
        items: [
          { number: 6, prompt: 'Kemal', correctKey: 'a', explanationDe: 'Kemal kümmert sich um Computer und Beamer.' },
          { number: 7, prompt: 'Frau Richter', correctKey: 'b', explanationDe: 'Sie begrüßt die Gäste am Haupteingang.' },
          { number: 8, prompt: 'Jonas', correctKey: 'c', explanationDe: 'Jonas macht Fotos für die Internetseite.' },
          { number: 9, prompt: 'Lena', correctKey: 'd', explanationDe: 'Lena bestellt Brötchen und Kaffee.' },
          { number: 10, prompt: 'Maren', correctKey: 'e', explanationDe: 'Maren führt die Besucher durch die Werkstatt.' },
        ],
      },
      teil3: {
        instructionDe: 'Sie hören fünf kurze Gespräche (11–15). Wählen Sie a, b oder c.',
        transcript: [
          { speaker: 'Gespräch 11', text: 'Kollege: Wann hast du heute Pause? – Kollegin: Um 12:30 Uhr. Wollen wir zusammen beim Italiener um die Ecke essen? – Kollege: Gern, bis gleich!' },
          { speaker: 'Gespräch 12', text: 'Chef: Herr Salem, wie lange arbeiten Sie schon in unserer Firma? – Herr Salem: Seit dem 1. März – also genau sechs Monate. Es gefällt mir sehr gut hier!' },
          { speaker: 'Gespräch 13', text: 'Sekretärin: Firma Nordbau, guten Tag. – Anrufer: Hallo, ich bin leider krank und kann heute nicht kommen. Ich gehe gleich zum Arzt. – Sekretärin: Gute Besserung! Rufen Sie bitte an, wie lange Sie krankgeschrieben sind.' },
          { speaker: 'Gespräch 14', text: 'Kunde: Wann ist mein Auto fertig? – Mechaniker: Die Reifen sind schon gewechselt, aber wir warten noch auf ein Ersatzteil. Sie können es morgen ab 14 Uhr abholen.' },
          { speaker: 'Gespräch 15', text: 'Kollegin: Fährst du mit dem Bus zur Arbeit? – Kollege: Früher ja, aber seit Mai fahre ich immer mit dem Fahrrad. Das dauert nur fünfzehn Minuten.' },
        ],
        items: [
          { number: 11, prompt: 'Wann gehen die Kollegen Mittag essen?', options: { a: 'Um 12:00 Uhr.', b: 'Um 12:30 Uhr.', c: 'Um 13:30 Uhr.' }, correctKey: 'b', explanationDe: 'Die Pause beginnt um 12:30 Uhr.' },
          { number: 12, prompt: 'Wie lange arbeitet Herr Salem schon in der Firma?', options: { a: 'Drei Monate.', b: 'Sechs Monate.', c: 'Zwei Jahre.' }, correctKey: 'b', explanationDe: 'Seit sechs Monaten.' },
          { number: 13, prompt: 'Warum ruft der Mann in der Firma an?', options: { a: 'Er kommt wegen Stau zu spät.', b: 'Er ist krank und geht zum Arzt.', c: 'Er möchte Urlaub beantragen.' }, correctKey: 'b', explanationDe: 'Er meldet sich krank.' },
          { number: 14, prompt: 'Wann kann der Kunde sein Auto abholen?', options: { a: 'Heute Abend.', b: 'Morgen früh um 9 Uhr.', c: 'Morgen ab 14 Uhr.' }, correctKey: 'c', explanationDe: 'Morgen ab 14 Uhr.' },
          { number: 15, prompt: 'Wie fährt der Kollege jetzt zur Arbeit?', options: { a: 'Mit dem Bus.', b: 'Mit dem Auto.', c: 'Mit dem Fahrrad.' }, correctKey: 'c', explanationDe: 'Seit Mai fährt er immer mit dem Fahrrad.' },
        ],
      },
    },
    lesen: {
      teil1: {
        instructionDe: 'Lesen Sie die Informationstafel im Bürogebäude und wählen Sie a, b oder c (16–20).',
        boardTitle: 'BÜROHAUS TECHNOPARK – Übersicht',
        boardFloors: [
          { levelLabel: 'Erdgeschoss', departments: 'Empfang & Besucherausweise · Poststelle · Cafeteria · Kopierraum' },
          { levelLabel: '1. Stock', departments: 'Personalabteilung (Bewerbungen & Verträge) · Lohnbuchhaltung' },
          { levelLabel: '2. Stock', departments: 'Kundenservice · Verkauf · Schulungsräume A & B' },
          { levelLabel: '3. Stock', departments: 'IT-Support · Geschäftsleitung · Großer Konferenzsaal' },
        ],
        items: [
          { number: 16, prompt: 'Sie haben ein Vorstellungsgespräch in der Personalabteilung.', options: { a: 'Im Erdgeschoss.', b: 'Im 1. Stock.', c: 'Im 2. Stock.' }, correctKey: 'b', explanationDe: 'Die Personalabteilung liegt im 1. Stock.' },
          { number: 17, prompt: 'Ihr Drucker funktioniert nicht und Sie brauchen Hilfe von der IT.', options: { a: 'Im 1. Stock.', b: 'Im 2. Stock.', c: 'Im 3. Stock.' }, correctKey: 'c', explanationDe: 'Der IT-Support befindet sich im 3. Stock.' },
          { number: 18, prompt: 'Sie möchten 50 Seiten ausdrucken und kopieren.', options: { a: 'Im Erdgeschoss.', b: 'Im 2. Stock.', c: 'Im 3. Stock.' }, correctKey: 'a', explanationDe: 'Der Kopierraum ist im Erdgeschoss.' },
          { number: 19, prompt: 'Sie besuchen heute ein Seminar in Schulungsraum B.', options: { a: 'Im Erdgeschoss.', b: 'Im 1. Stock.', c: 'Im 2. Stock.' }, correctKey: 'c', explanationDe: 'Die Schulungsräume A & B sind im 2. Stock.' },
          { number: 20, prompt: 'Sie haben eine Frage zu Ihrer Gehaltsabrechnung.', options: { a: 'Im 1. Stock.', b: 'Im 2. Stock.', c: 'Im 3. Stock.' }, correctKey: 'a', explanationDe: 'Die Lohnbuchhaltung ist im 1. Stock.' },
        ],
      },
      teil2: {
        instructionDe: 'Lesen Sie den Text und entscheiden Sie: richtig oder falsch (21–25)?',
        articleTitle: 'Mein erster Arbeitstag als Koch',
        articleParagraphs: [
          'Hallo, ich bin Matteo und arbeite seit letztem Monat in einem kleinen Hotelrestaurant am Rhein. Mein Arbeitstag beginnt um 10 Uhr morgens. Zuerst schneiden wir frisches Gemüse und bereiten die Soßen für das Mittagessen vor. Zwischen 12 und 14 Uhr ist es sehr stressig, weil viele Geschäftsleute aus den Büros nebenan essen kommen.',
          'Am Nachmittag habe ich zwei Stunden Pause. Um 17 Uhr beginnt der Abenddienst, der bis 21:30 Uhr dauert. Montags ist das Restaurant geschlossen, deshalb habe ich immer am Montag frei. Die Arbeit ist manchmal anstrengend, aber mein Team ist super nett und ich lerne jeden Tag neue Rezepte.',
        ],
        items: [
          { number: 21, statement: 'Matteo arbeitet schon seit fünf Jahren im Hotelrestaurant.', correctKey: 'falsch', explanationDe: 'Er arbeitet dort seit letztem Monat.' },
          { number: 22, statement: 'Zwischen 12 und 14 Uhr kommen viele Gäste zum Mittagessen.', correctKey: 'richtig', explanationDe: 'Viele Geschäftsleute aus den Büros kommen mittags.' },
          { number: 23, statement: 'Matteo hat am Nachmittag eine Pause von zwei Stunden.', correctKey: 'richtig', explanationDe: 'Am Nachmittag hat er zwei Stunden Pause.' },
          { number: 24, statement: 'Matteo arbeitet am Montag von morgens bis abends.', correctKey: 'falsch', explanationDe: 'Montags ist das Restaurant geschlossen; er hat frei.' },
          { number: 25, statement: 'Matteo versteht sich gut mit seinen Kollegen.', correctKey: 'richtig', explanationDe: 'Sein Team ist super nett.' },
        ],
      },
      teil3: {
        instructionDe: 'Ordnen Sie die Situationen (26–30) den Anzeigen (a–h) zu.',
        ads: [
          { key: 'a', title: 'Kellner/in für Café am Markt', body: 'Samstag & Sonntag 9–15 Uhr. Erfahrung nicht nötig, freundliches Lächeln wichtig. 14 €/Std.' },
          { key: 'b', title: 'Deutsch für den Beruf A2/B1', body: 'Abendkurs Mo & Mi 18:30–20:30 Uhr. Telefonieren, E-Mails und Gespräche mit Kunden.' },
          { key: 'c', title: 'Fahrer/in für Apotheken-Lieferservice', body: 'Vormittags 9–13 Uhr, Führerschein Klasse B nötig. Firmenauto wird gestellt.' },
          { key: 'd', title: 'Bewerbungsfotos & Lebenslauf-Check', body: 'Copyshop Zentrum: Wir drucken Ihre Bewerbungsmappe und machen sofort schöne Passfotos.' },
          { key: 'e', title: 'Praktikum im Kindergarten Sonnenschein', body: '4 Wochen ab Oktober. Ideal für junge Leute, die gern mit Kindern arbeiten.' },
          { key: 'f', title: 'Bürostuhl ergonomisch zu verkaufen', body: 'Fast neu, höhenverstellbar, schwarz. 65 € bei Selbstabholung.' },
          { key: 'g', title: 'Computerkurs für Anfänger', body: 'Samstagvormittag 10–13 Uhr: E-Mails schreiben, Dokumente speichern, sicher im Internet.' },
          { key: 'h', title: 'Lagerhelfer/in in Vollzeit', body: 'Waren verpacken und sortieren, Mo–Fr 7–15:30 Uhr, unbefristeter Vertrag.' },
        ],
        situations: [
          { number: 26, text: 'Sie haben einen Autoführerschein und suchen eine Arbeit am Vormittag.', correctKey: 'c', explanationDe: 'Der Apotheken-Lieferservice sucht Fahrer vormittags mit Führerschein B.' },
          { number: 27, text: 'Sie möchten lernen, wie man am Computer E-Mails schreibt und Dateien speichert.', correctKey: 'g', explanationDe: 'Der Computerkurs für Anfänger behandelt genau diese Themen.' },
          { number: 28, text: 'Sie suchen eine Vollzeitstelle im Lager von Montag bis Freitag.', correctKey: 'h', explanationDe: 'Anzeige h sucht Lagerhelfer in Vollzeit Mo–Fr.' },
          { number: 29, text: 'Sie möchten nur am Wochenende ein paar Stunden in einem Café arbeiten.', correctKey: 'a', explanationDe: 'Das Café am Markt sucht Kellner für Samstag & Sonntag.' },
          { number: 30, text: 'Ihre Schwester möchte vier Wochen lang die Arbeit in einem Kindergarten kennenlernen.', correctKey: 'e', explanationDe: 'Kindergarten Sonnenschein bietet ein 4-wöchiges Praktikum.' },
        ],
      },
    },
    schreiben: {
      teil1: {
        instructionDe: 'Ergänzen Sie die 5 Angaben im Urlaubsantrag.',
        formTitle: 'Urlaubsantrag – Firma NordLogistik',
        contextText:
          'Frau Nadia Haddad arbeitet in der Abteilung Verkauf (Personalnummer 309). Sie möchte vom 10.08.2026 bis zum 21.08.2026 insgesamt 10 Arbeitstage Urlaub nehmen. Ihre Vertretung im Büro ist Herr Martin Klein.',
        gaps: [
          { number: 1, label: 'Name der Mitarbeiterin', acceptedAnswers: ['Nadia Haddad', 'Haddad, Nadia'], displayAnswer: 'Nadia Haddad', explanationDe: 'Name: Nadia Haddad.' },
          { number: 2, label: 'Abteilung', acceptedAnswers: ['Verkauf'], displayAnswer: 'Verkauf', explanationDe: 'Abteilung: Verkauf.' },
          { number: 3, label: 'Personalnummer', acceptedAnswers: ['309'], displayAnswer: '309', explanationDe: 'Personalnummer: 309.' },
          { number: 4, label: 'Anzahl der Urlaubstage', acceptedAnswers: ['10', '10 Tage', '10 Arbeitstage'], displayAnswer: '10', explanationDe: 'Insgesamt 10 Arbeitstage.' },
          { number: 5, label: 'Vertretung im Büro', acceptedAnswers: ['Martin Klein', 'Herr Martin Klein', 'Klein'], displayAnswer: 'Martin Klein', explanationDe: 'Vertretung: Martin Klein.' },
        ],
      },
      teil2: {
        instructionDe: 'Schreiben Sie eine kurze E-Mail (ca. 45–60 Wörter) an Ihren Chef Herrn Weber.',
        situation: 'Sie sind heute erkältet und können nicht zur Arbeit kommen.',
        leitpunkte: [
          'Entschuldigen Sie sich und nennen Sie den Grund.',
          'Schreiben Sie, dass Sie heute zum Arzt gehen und die Krankmeldung schicken.',
          'Sagen Sie, wann Sie wahrscheinlich wieder arbeiten können.',
        ],
        minWords: 45,
        redemittel: [
          'Sehr geehrter Herr Weber, leider kann ich heute nicht kommen, weil ...',
          'Ich habe um ... Uhr einen Termin beim Arzt.',
          'Wahrscheinlich bin ich am ... wieder im Büro.',
        ],
        modelSolution:
          'Sehr geehrter Herr Weber,\n\nes tut mir sehr leid, aber ich bin heute stark erkältet und habe Fieber. Deshalb kann ich leider nicht zur Arbeit kommen. Um 9:30 Uhr gehe ich zum Arzt und schicke Ihnen sofort die Krankmeldung. Wahrscheinlich kann ich ab Donnerstag wieder normal arbeiten. Vielen Dank für Ihr Verständnis!\n\nMit freundlichen Grüßen\n[Name]',
      },
    },
    sprechen: {
      teil1: {
        title: 'Teil 1: Fragen zur Person (~3 Min.)',
        instructionDe: 'Stellen Sie Fragen zu den Stichwortkarten.',
        keywordCards: [
          { keyword: 'Arbeitszeit', sampleQuestion: 'Wann fängst du morgens an zu arbeiten?', sampleAnswer: 'Ich fange um 8 Uhr an und arbeite bis 16:30 Uhr.' },
          { keyword: 'Kollegen', sampleQuestion: 'Wie verstehst du dich mit deinen Kollegen?', sampleAnswer: 'Sehr gut, wir trinken oft zusammen Kaffee in der Pause.' },
          { keyword: 'Arbeitsweg', sampleQuestion: 'Wie kommst du zur Arbeit oder zum Kurs?', sampleAnswer: 'Ich nehme die Straßenbahn, das dauert zwanzig Minuten.' },
          { keyword: 'Urlaub', sampleQuestion: 'Wann hast du deinen nächsten Urlaub?', sampleAnswer: 'Im August habe ich zwei Wochen frei und besuche meine Familie.' },
        ],
      },
      teil2: {
        title: 'Teil 2: Über sich selbst erzählen (~6 Min.)',
        instructionDe: 'Erzählen Sie über Ihren normalen Arbeitstag oder Kurstag.',
        topicCardTitle: 'Mein Alltag von Montag bis Freitag',
        guidingPoints: ['Wann stehen Sie auf?', 'Was machen Sie vormittags?', 'Wo essen Sie mittags?', 'Was machen Sie nach Feierabend?'],
        redemittel: ['Mein Tag beginnt immer um ... Uhr.', 'Von ... bis ... Uhr arbeite ich / lerne ich Deutsch.', 'Nach Feierabend entspanne ich gern bei ...'],
        sampleMonologue:
          'Mein Tag beginnt unter der Woche um 6:30 Uhr. Nach dem Frühstück fahre ich mit dem Bus zur Arbeit. Ich arbeite von 8 bis 16 Uhr in einer Bäckerei. In der Mittagspause esse ich meistens ein Brötchen und einen Salat. Am Abend gehe ich zweimal pro Woche zum Deutschkurs und koche danach zu Hause.',
      },
      teil3: {
        title: 'Teil 3: Gemeinsam etwas planen (~6 Min.)',
        instructionDe: 'Sie möchten mit Ihrem Kollegen nach der Arbeit zusammen essen gehen. Finden Sie einen Termin und ein Restaurant.',
        scenario: 'Welcher Abend passt? Italienisch, asiatisch oder arabisch essen?',
        scheduleHint: 'A hat Mittwoch Englischkurs; beide haben Donnerstag ab 18 Uhr Zeit.',
        redemittel: ['Hast du am Donnerstag nach der Arbeit Zeit?', 'Worauf hast du Appetit?', 'Super, ich reserviere einen Tisch für 18:30 Uhr!'],
        sampleDialogue: [
          { speaker: 'Partner A', text: 'Wollen wir diese Woche mal zusammen nach der Arbeit essen gehen? Wie ist es am Mittwoch?' },
          { speaker: 'Partner B', text: 'Am Mittwoch habe ich leider einen Kurs. Aber am Donnerstag ab 18 Uhr bin ich frei!' },
          { speaker: 'Partner A', text: 'Perfekt! Möchtest du lieber Pizza oder lieber arabisch essen?' },
          { speaker: 'Partner B', text: 'Arabisch finde ich toll! Ich reserviere einen Tisch im Restaurant am Bahnhof für 18:30 Uhr.' },
        ],
      },
    },
  },
];
