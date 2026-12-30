import type { OesdB1PrepModelTest, OesdB1PrepTestId } from '../types/oesdB1Prep';

export const OESD_B1_PREP_MODEL_TESTS: readonly OesdB1PrepModelTest[] = [
  // =========================================================================
  // MODELLTEST 1
  // =========================================================================
  {
    id: 'b1-test-1',
    testNumber: 1,
    title: 'Modelltest 1',
    subtitle: 'Alltag, Mobilität, Ehrenamt & Stadtleben',
    topicsSummary:
      'Blog (Umzug nach Graz) · Artikel (Autofreie Innenstädte) · Anzeigen (Kursangebote) · Meinungen (Smartphone in der Schule) · Hausordnung (Stadtbibliothek)',
    readingParts: [
      {
        partNumber: 1,
        title: 'Teil 1 · Blogbeitrag (Richtig / Falsch)',
        instruction:
          'Lesen Sie den Blogbeitrag und entscheiden Sie für die Aufgaben 1–4, ob die Aussagen richtig (R) oder falsch (F) sind.',
        textHeading: 'Lukas’ Blog: Mein erster Monat in Graz',
        paragraphs: [
          'Vor vier Wochen bin ich wegen meiner neuen Stelle als Mechatroniker von Nürnberg nach Graz gezogen. Viele Freunde hatten mich gewarnt, dass ein Umzug in ein anderes Land kompliziert sei, aber zum Glück hat mir meine neue Firma bei der Wohnungssuche geholfen. Schon am zweiten Tag konnte ich den Mietvertrag für eine kleine Zweizimmerwohnung in der Nähe des Murufers unterschreiben.',
          'Am meisten überrascht hat mich, wie schnell ich hier neue Kontakte geknüpft habe. In meiner Straße gibt es ein kleines Nachbarschaftscafé, in dem man sonntags gemeinsam frühstückt. Dort habe ich auch Anna kennengelernt, die mir sofort erklärt hat, welche Wörter in Österreich anders sind – zum Beispiel „Sackerl“ statt Tüte oder „Jänner“ statt Januar.',
          'Nur mein Auto habe ich bislang kaum bewegt. In Graz kommt man mit dem Fahrrad und der Straßenbahn überall schneller hin, und Parkplätze im Zentrum sind teuer. Nächsten Monat möchte ich das Auto deshalb abmelden und mir ein gutes Trekkingrad kaufen.',
        ],
        questions: [
          {
            id: 't1-r1-q1',
            number: 1,
            prompt: 'Lukas musste sich in Graz ganz allein eine Wohnung suchen.',
            options: [
              { key: 'R', label: 'Richtig' },
              { key: 'F', label: 'Falsch' },
            ],
            correctKey: 'F',
            explanationDe:
              'Falsch: Im Text steht, dass ihm seine neue Firma bei der Wohnungssuche geholfen hat.',
          },
          {
            id: 't1-r1-q2',
            number: 2,
            prompt: 'Im Nachbarschaftscafé hat Lukas eine Bekanntschaft gemacht.',
            options: [
              { key: 'R', label: 'Richtig' },
              { key: 'F', label: 'Falsch' },
            ],
            correctKey: 'R',
            explanationDe:
              'Richtig: Dort hat er Anna kennengelernt, die ihm österreichische Begriffe erklärt hat.',
          },
          {
            id: 't1-r1-q3',
            number: 3,
            prompt: 'Lukas fährt jeden Tag mit dem Auto ins Grazer Stadtzentrum.',
            options: [
              { key: 'R', label: 'Richtig' },
              { key: 'F', label: 'Falsch' },
            ],
            correctKey: 'F',
            explanationDe:
              'Falsch: Er hat sein Auto bislang kaum bewegt und nutzt Fahrrad und Straßenbahn.',
          },
          {
            id: 't1-r1-q4',
            number: 4,
            prompt: 'Lukas plant, bald auf ein eigenes Auto zu verzichten.',
            options: [
              { key: 'R', label: 'Richtig' },
              { key: 'F', label: 'Falsch' },
            ],
            correctKey: 'R',
            explanationDe:
              'Richtig: Er möchte das Auto nächsten Monat abmelden und stattdessen ein Trekkingrad kaufen.',
          },
        ],
      },
      {
        partNumber: 2,
        title: 'Teil 2 · Presseartikel (Multiple Choice a / b / c)',
        instruction:
          'Lesen Sie den Artikel aus einer Tageszeitung und wählen Sie bei den Aufgaben 5–7 die richtige Lösung (a, b oder c).',
        textHeading: 'Weniger Autos, mehr Lebensqualität: Bilanz nach einem Jahr',
        paragraphs: [
          'Vor genau zwölf Monaten sperrte die Stadt Salzburg drei zentrale Einkaufsstraßen für den privaten Autoverkehr. Nur noch Lieferfahrzeuge zwischen 6 und 10 Uhr morgens, Fahrräder und elektrische Kleinbusse dürfen dort fahren. Viele Geschäftsleute befürchteten zunächst, dass Kundinnen und Kunden wegbleiben würden.',
          'Die erste Jahresbilanz zeigt jedoch ein anderes Bild: Die Zahl der Fußgängerinnen und Fußgänger stieg um fast dreißig Prozent. Besonders Cafés, Bäckereien und kleine Buchhandlungen berichten von höheren Umsätzen, weil Menschen länger verweilen, wenn kein Motorenlärm stört. Kritisch äußern sich lediglich einige ältere Bewohnerinnen und Bewohner der Randbezirke, die sich häufigere Busverbindungen am Abend wünschen.',
          'Die Stadtverwaltung hat bereits reagiert und kündigt ab Herbst einen Zehn-Minuten-Takt bis 23 Uhr an. Außerdem sollen zweihundert neue, überdachte Fahrradstellplätze entstehen.',
        ],
        questions: [
          {
            id: 't1-r2-q5',
            number: 5,
            prompt: 'Wer darf in den gesperrten Straßen nach 10 Uhr noch fahren?',
            options: [
              { key: 'a', label: 'a) Alle Lieferwagen ohne zeitliche Begrenzung' },
              { key: 'b', label: 'b) Fahrräder und elektrische Kleinbusse' },
              { key: 'c', label: 'c) Private Pkw mit Sondergenehmigung für Einkäufe' },
            ],
            correctKey: 'b',
            explanationDe:
              'Lieferfahrzeuge dürfen nur zwischen 6 und 10 Uhr einfahren; Fahrräder und elektrische Kleinbusse dürfen dort fahren.',
          },
          {
            id: 't1-r2-q6',
            number: 6,
            prompt: 'Wie hat sich die Maßnahme auf die Geschäfte ausgewirkt?',
            options: [
              { key: 'a', label: 'a) Viele Cafés und kleine Läden melden mehr Umsatz.' },
              { key: 'b', label: 'b) Die meisten Geschäfte verloren dreißig Prozent ihrer Gäste.' },
              { key: 'c', label: 'c) Nur große Einkaufszentren profitierten davon.' },
            ],
            correctKey: 'a',
            explanationDe:
              'Besonders Cafés, Bäckereien und kleine Buchhandlungen berichten von höheren Umsätzen.',
          },
          {
            id: 't1-r2-q7',
            number: 7,
            prompt: 'Was plant die Stadtverwaltung als nächsten Schritt?',
            options: [
              { key: 'a', label: 'a) Die Straßen wieder für Autos zu öffnen.' },
              { key: 'b', label: 'b) Abends mehr Busse fahren zu lassen und Radplätze zu bauen.' },
              { key: 'c', label: 'c) Kostenlose Parkhäuser im Zentrum zu errichten.' },
            ],
            correctKey: 'b',
            explanationDe:
              'Ab Herbst gibt es einen Zehn-Minuten-Takt bis 23 Uhr sowie 200 neue überdachte Fahrradstellplätze.',
          },
        ],
      },
      {
        partNumber: 3,
        title: 'Teil 3 · Anzeigen zuordnen (a / b / c / 0)',
        instruction:
          'Lesen Sie die Anzeigen (A–C) und ordnen Sie den Situationen 8–10 die passende Anzeige zu. Wenn keine Anzeige passt, wählen Sie 0.',
        textHeading: 'Schwarzes Brett – Angebote im Stadtteil',
        paragraphs: [
          'Anzeige A · Repair-Café am Samstag: Ist Ihr Toaster defekt oder wackelt der Stuhl? Ehrenamtliche Techniker helfen Ihnen jeden ersten Samstag im Monat (14–18 Uhr) im Bürgerhaus kostenlos bei der Reparatur. Werkzeug ist vorhanden, Kaffee gibt es gegen eine kleine Spende.',
          'Anzeige B · Sprach-Tandem Deutsch–Arabisch & Spanisch: Jeden Mittwoch ab 18:30 Uhr treffen sich Lernende und Muttersprachler im Kulturzentrum Süd. Kein Unterricht, sondern entspannte Gespräche über Alltag und Beruf. Eintritt frei, keine Anmeldung nötig.',
          'Anzeige C · Kochkurs „Schnelle Alltagsküche“: Ab 12. Mai jeweils dienstags (19–21 Uhr) in der Volkshochschule. Gebühr 48 € inkl. Zutaten. Ideal für Berufstätige, die in 20 Minuten frisch kochen möchten. Anmeldung bis 5. Mai erforderlich.',
        ],
        questions: [
          {
            id: 't1-r3-q8',
            number: 8,
            prompt: 'Karim möchte regelmäßig ohne Kurspflicht sein gesprochenes Deutsch üben.',
            options: [
              { key: 'A', label: 'Anzeige A' },
              { key: 'B', label: 'Anzeige B' },
              { key: 'C', label: 'Anzeige C' },
              { key: '0', label: '0 (keine passt)' },
            ],
            correctKey: 'B',
            explanationDe:
              'Anzeige B bietet wöchentliche Sprach-Tandem-Gespräche ohne Anmeldung und ohne klassischen Unterricht.',
          },
          {
            id: 't1-r3-q9',
            number: 9,
            prompt: 'Frau Weber sucht jemanden, der ihr Fahrrad unter der Woche vormittags repariert.',
            options: [
              { key: 'A', label: 'Anzeige A' },
              { key: 'B', label: 'Anzeige B' },
              { key: 'C', label: 'Anzeige C' },
              { key: '0', label: '0 (keine passt)' },
            ],
            correctKey: '0',
            explanationDe:
              'Anzeige A findet nur samstags nachmittags (14–18 Uhr) statt; keine Anzeige passt für vormittags unter der Woche.',
          },
          {
            id: 't1-r3-q10',
            number: 10,
            prompt: 'Nadia arbeitet Vollzeit und möchte abends lernen, einfache warme Gerichte zuzubereiten.',
            options: [
              { key: 'A', label: 'Anzeige A' },
              { key: 'B', label: 'Anzeige B' },
              { key: 'C', label: 'Anzeige C' },
              { key: '0', label: '0 (keine passt)' },
            ],
            correctKey: 'C',
            explanationDe:
              'Anzeige C ist ein Abend-Kochkurs für Berufstätige mit schnellen 20-Minuten-Gerichten.',
          },
        ],
      },
      {
        partNumber: 4,
        title: 'Teil 4 · Lesermeinungen (Ja / Nein)',
        instruction:
          'Diskussion: „Sollten Smartphones in der Schule komplett verboten werden?“ Entscheiden Sie, ob die Personen dafür (Ja) oder dagegen (Nein) sind.',
        textHeading: 'Forum: Smartphones im Schulalltag',
        paragraphs: [
          '11 · Martin (Vater, 44): „Ich sehe bei meiner Tochter, wie schwer es ist, sich zu konzentrieren, wenn dauernd Nachrichten aufblinken. Im Unterricht haben Handys nichts verloren – die Geräte sollten morgens eingesammelt und erst nach Schulschluss zurückgegeben werden.“',
          '12 · Selma (Lehrerin, 36): „Ein generelles Verbot löst das Problem nicht. Jugendliche müssen lernen, sinnvoll mit digitalen Geräten umzugehen. Wenn wir das Smartphone gezielt für Recherchen oder Lern-Apps einsetzen, üben sie Medienkompetenz statt heimlich unter dem Tisch zu tippen.“',
          '13 · Tobias (Schüler, 16): „In den Pausen finde ich es entspannter, wenn alle miteinander reden statt aufs Display zu starren. Seit unsere Schule eine handyfreie Zone eingeführt hat, spielen wir wieder Tischtennis und niemand wird mehr heimlich gefilmt. Deshalb unterstütze ich die Regel.“',
        ],
        questions: [
          {
            id: 't1-r4-q11',
            number: 11,
            prompt: 'Ist Martin für ein Smartphone-Verbot in der Schule?',
            options: [
              { key: 'Ja', label: 'Ja' },
              { key: 'Nein', label: 'Nein' },
            ],
            correctKey: 'Ja',
            explanationDe:
              'Ja: Martin fordert, die Geräte morgens einzusammeln und erst nach Schulschluss zurückzugeben.',
          },
          {
            id: 't1-r4-q12',
            number: 12,
            prompt: 'Ist Selma für ein komplettes Smartphone-Verbot?',
            options: [
              { key: 'Ja', label: 'Ja' },
              { key: 'Nein', label: 'Nein' },
            ],
            correctKey: 'Nein',
            explanationDe:
              'Nein: Selma lehnt ein generelles Verbot ab und plädiert für gezielten Einsatz im Unterricht.',
          },
          {
            id: 't1-r4-q13',
            number: 13,
            prompt: 'Ist Tobias für ein Smartphone-Verbot in der Schule?',
            options: [
              { key: 'Ja', label: 'Ja' },
              { key: 'Nein', label: 'Nein' },
            ],
            correctKey: 'Ja',
            explanationDe:
              'Ja: Tobias nennt positive Erfahrungen mit der handyfreien Zone und unterstützt die Regel.',
          },
        ],
      },
      {
        partNumber: 5,
        title: 'Teil 5 · Infoblatt & Regeln (Multiple Choice a / b / c)',
        instruction:
          'Lesen Sie den Auszug aus der Benutzerordnung der Stadtbibliothek und wählen Sie die richtige Antwort (a, b oder c).',
        textHeading: 'Benutzerordnung der Stadtbibliothek – Wichtige Hinweise',
        paragraphs: [
          '§ 3 Ausleihe und Verlängerung: Mit einem gültigen Bibliotheksausweis können bis zu 20 Medien gleichzeitig ausgeliehen werden. Bücher werden für vier Wochen, Filme und Zeitschriften für zwei Wochen ausgegeben. Eine Verlängerung ist bis zu zweimal online oder telefonisch möglich, sofern keine Vormerkung durch eine andere Person vorliegt.',
          '§ 5 Lesesaal und Ruhezonen: Im gesamten Lesesaal ist das Telefonieren nicht gestattet; Mobiltelefone sind auf lautlos zu stellen. Wasser in fest verschließbaren Flaschen darf mitgebracht werden, warme Getränke und Speisen sind hingegen nur im Foyer erlaubt.',
        ],
        questions: [
          {
            id: 't1-r5-q14',
            number: 14,
            prompt: 'Wann kann man ein ausgeliehenes Buch NICHT verlängern?',
            options: [
              { key: 'a', label: 'a) Wenn man es per Telefon verlängern möchte.' },
              { key: 'b', label: 'b) Wenn jemand anderes das Buch bereits reserviert hat.' },
              { key: 'c', label: 'c) Wenn man mehr als fünf Medien ausgeliehen hat.' },
            ],
            correctKey: 'b',
            explanationDe:
              'Laut § 3 ist eine Verlängerung nur möglich, sofern keine Vormerkung durch eine andere Person vorliegt.',
          },
          {
            id: 't1-r5-q15',
            number: 15,
            prompt: 'Was ist im Lesesaal erlaubt?',
            options: [
              { key: 'a', label: 'a) Leise Telefonate bis zwei Minuten.' },
              { key: 'b', label: 'b) Kaffee im geschlossenen Becher.' },
              { key: 'c', label: 'c) Wasser in einer fest verschließbaren Flasche.' },
            ],
            correctKey: 'c',
            explanationDe:
              'Laut § 5 darf nur Wasser in fest verschließbaren Flaschen mitgenommen werden; warme Getränke nur im Foyer.',
          },
        ],
      },
    ],
    listeningParts: [
      {
        partNumber: 1,
        title: 'Teil 1 · Kurze Ansagen & Nachrichten',
        instruction:
          'Lesen Sie die Transkription (oder nutzen Sie sie als Hörtext) und beantworten Sie die Aufgaben 1–3.',
        situation: 'Sie hören zwei kurze Nachrichten auf der Mailbox und eine Durchsage am Bahnhof.',
        transcriptTitle: 'Transkription · Modelltest 1, Hörverstehen Teil 1',
        transcriptLines: [
          {
            speaker: 'Nachricht 1 (Zahnarztpraxis Dr. Lindner)',
            text: 'Guten Tag, Frau Al-Mansoor, hier ist die Praxis Dr. Lindner. Ihr Kontrolltermin am Donnerstag um 15:30 Uhr muss leider verschoben werden, weil Herr Doktor Lindner auf einer Fortbildung ist. Wir können Ihnen stattdessen Freitag um 10:15 Uhr anbieten. Bitte rufen Sie uns bis Mittwochmittag zurück.',
          },
          {
            speaker: 'Durchsage 2 (Hauptbahnhof Wien)',
            text: 'Achtung, Gleis 7: Der Railjet 642 nach Innsbruck – planmäßige Abfahrt 14:28 Uhr – fährt heute wegen Bauarbeiten erst um 14:43 Uhr und abweichend von Gleis 9 ab. Der Speisewagen befindet sich im vorderen Zugteil.',
          },
        ],
        questions: [
          {
            id: 't1-l1-q1',
            number: 1,
            prompt: 'Warum wird der Zahnarzttermin verschoben?',
            options: [
              { key: 'a', label: 'a) Die Praxis wird am Donnerstag renoviert.' },
              { key: 'b', label: 'b) Der Arzt nimmt an einer Weiterbildung teil.' },
              { key: 'c', label: 'c) Die Patientin hat den Termin abgesagt.' },
            ],
            correctKey: 'b',
            explanationDe:
              'Im Text heißt es: „weil Herr Doktor Lindner auf einer Fortbildung ist“.',
          },
          {
            id: 't1-l1-q2',
            number: 2,
            prompt: 'Der Ersatztermin ist am Freitagvormittag.',
            options: [
              { key: 'R', label: 'Richtig' },
              { key: 'F', label: 'Falsch' },
            ],
            correctKey: 'R',
            explanationDe: 'Richtig: Der vorgeschlagene Termin ist Freitag um 10:15 Uhr.',
          },
          {
            id: 't1-l1-q3',
            number: 3,
            prompt: 'Von welchem Gleis fährt der Railjet nach Innsbruck heute ab?',
            options: [
              { key: 'a', label: 'a) Von Gleis 7' },
              { key: 'b', label: 'b) Von Gleis 9' },
              { key: 'c', label: 'c) Von Gleis 14' },
            ],
            correctKey: 'b',
            explanationDe: 'Der Zug fährt abweichend von Gleis 9 ab.',
          },
        ],
      },
      {
        partNumber: 2,
        title: 'Teil 2 · Führung im Naturkundemuseum',
        instruction: 'Lesen Sie die Transkription der Führung und wählen Sie a, b oder c (Aufgaben 4–6).',
        situation: 'Eine Museumsführerin begrüßt eine Besuchergruppe am Eingang.',
        transcriptTitle: 'Transkription · Modelltest 1, Hörverstehen Teil 2',
        transcriptLines: [
          {
            speaker: 'Museumsführerin',
            text: 'Herzlich willkommen im Haus der Natur! Bevor wir starten, bitte ich Sie, größere Rucksäcke in den Schließfächern im Untergeschoss abzugeben – dafür benötigen Sie keine Münze, sondern nur Ihre Eintrittskarte. Unsere Tour dauert knapp eine Stunde und beginnt in der Erdgeschichte. Fotos ohne Blitz sind überall erlaubt, nur in der Sonderausstellung „Nachtaktive Tiere“ bitten wir Sie, die Kamera in der Tasche zu lassen. Im Anschluss treffen wir uns im Museumscafé, wo Sie mit Ihrem Ticket ein kostenloses Getränk erhalten.',
          },
        ],
        questions: [
          {
            id: 't1-l2-q4',
            number: 4,
            prompt: 'Was braucht man für die Schließfächer?',
            options: [
              { key: 'a', label: 'a) Eine Zwei-Euro-Münze' },
              { key: 'b', label: 'b) Die Eintrittskarte' },
              { key: 'c', label: 'c) Einen Personalausweis' },
            ],
            correctKey: 'b',
            explanationDe: 'Man benötigt keine Münze, sondern nur die Eintrittskarte.',
          },
          {
            id: 't1-l2-q5',
            number: 5,
            prompt: 'Wo darf man NICHT fotografieren?',
            options: [
              { key: 'a', label: 'a) Im gesamten Museum' },
              { key: 'b', label: 'b) In der Abteilung Erdgeschichte' },
              { key: 'c', label: 'c) In der Sonderausstellung über nachtaktive Tiere' },
            ],
            correctKey: 'c',
            explanationDe:
              'Nur in der Sonderausstellung „Nachtaktive Tiere“ muss die Kamera in der Tasche bleiben.',
          },
          {
            id: 't1-l2-q6',
            number: 6,
            prompt: 'Was ist im Eintrittspreis zusätzlich enthalten?',
            options: [
              { key: 'a', label: 'a) Ein Gratis-Getränk im Museumscafé' },
              { key: 'b', label: 'b) Ein Ausstellungskatalog' },
              { key: 'c', label: 'c) Ein Gutschein für den nächsten Besuch' },
            ],
            correctKey: 'a',
            explanationDe: 'Mit dem Ticket erhält man im Museumscafé ein kostenloses Getränk.',
          },
        ],
      },
      {
        partNumber: 3,
        title: 'Teil 3 · Gespräch unter Kollegen (Richtig / Falsch)',
        instruction: 'Entscheiden Sie anhand des Gesprächs, ob die Aussagen 7–9 richtig (R) oder falsch (F) sind.',
        situation: 'Zwei Kollegen sprechen in der Mittagspause über den geplanten Betriebsausflug.',
        transcriptTitle: 'Transkription · Modelltest 1, Hörverstehen Teil 3',
        transcriptLines: [
          {
            speaker: 'Jonas',
            text: 'Sag mal, Katja, hast du schon gehört, wohin unser Betriebsausflug im Juni geht?',
          },
          {
            speaker: 'Katja',
            text: 'Ja, wir waren eigentlich für eine Schifffahrt auf der Donau, aber die Mehrheit hat bei der Umfrage für die Wanderung im Wienerwald gestimmt. Danach essen wir gemeinsam beim Heurigen.',
          },
          {
            speaker: 'Jonas',
            text: 'Oh, das klingt gut! Aber mein Knie macht gerade Probleme – muss man da steil bergauf laufen?',
          },
          {
            speaker: 'Katja',
            text: 'Keine Sorge, die Personalabteilung hat zwei Routen geplant: eine sportliche und einen flachen Panoramaweg von 45 Minuten. Außerdem fährt ein Bus direkt zum Gasthaus für alle, die gar nicht wandern können.',
          },
        ],
        questions: [
          {
            id: 't1-l3-q7',
            number: 7,
            prompt: 'Die Firma macht im Juni eine Schifffahrt auf der Donau.',
            options: [
              { key: 'R', label: 'Richtig' },
              { key: 'F', label: 'Falsch' },
            ],
            correctKey: 'F',
            explanationDe: 'Falsch: Die Mehrheit hat für die Wanderung im Wienerwald gestimmt.',
          },
          {
            id: 't1-l3-q8',
            number: 8,
            prompt: 'Jonas hat Bedenken wegen gesundheitlicher Probleme.',
            options: [
              { key: 'R', label: 'Richtig' },
              { key: 'F', label: 'Falsch' },
            ],
            correctKey: 'R',
            explanationDe: 'Richtig: Sein Knie macht Probleme, weshalb er nach steilen Wegen fragt.',
          },
          {
            id: 't1-l3-q9',
            number: 9,
            prompt: 'Wer nicht wandern kann, darf trotzdem mit dem Bus zum Essen kommen.',
            options: [
              { key: 'R', label: 'Richtig' },
              { key: 'F', label: 'Falsch' },
            ],
            correctKey: 'R',
            explanationDe:
              'Richtig: Ein Bus fährt direkt zum Gasthaus für alle, die gar nicht wandern können.',
          },
        ],
      },
      {
        partNumber: 4,
        title: 'Teil 4 · Radiodiskussion (Zuordnung)',
        instruction:
          'Wer sagt was? Ordnen Sie die Aussagen 10–12 der richtigen Person zu: Moderator (M), Frau Berger (B) oder Herr Krenn (K).',
        situation: 'In einer Radiosendung wird über die Vier-Tage-Woche diskutiert.',
        transcriptTitle: 'Transkription · Modelltest 1, Hörverstehen Teil 4',
        transcriptLines: [
          {
            speaker: 'Moderator (M)',
            text: 'Heute fragen wir: Ist die Vier-Tage-Woche das Arbeitsmodell der Zukunft? Frau Berger, Ihr Handwerksbetrieb testet sie seit acht Monaten.',
          },
          {
            speaker: 'Frau Berger (B)',
            text: 'Genau, und unsere Erfahrung ist durchweg positiv. Unsere Mitarbeitenden arbeiten von Montag bis Donnerstag etwas konzentrierter, machen weniger Überstunden und die Krankmeldungen sind deutlich zurückgegangen.',
          },
          {
            speaker: 'Herr Krenn (K)',
            text: 'In Büros oder einzelnen Handwerksfirmen klappt das vielleicht, aber im Krankenhaus oder in der Pflege können wir die Station am Freitag nicht einfach schließen. Dort bräuchten wir erst deutlich mehr Fachkräfte.',
          },
          {
            speaker: 'Moderator (M)',
            text: 'Ein wichtiger Punkt – flexible Modelle hängen also stark von der jeweiligen Branche ab.',
          },
        ],
        questions: [
          {
            id: 't1-l4-q10',
            number: 10,
            prompt: 'Seit der Einführung fehlen weniger Angestellte wegen Krankheit.',
            options: [
              { key: 'M', label: 'Moderator (M)' },
              { key: 'B', label: 'Frau Berger (B)' },
              { key: 'K', label: 'Herr Krenn (K)' },
            ],
            correctKey: 'B',
            explanationDe:
              'Frau Berger berichtet, dass die Krankmeldungen deutlich zurückgegangen sind.',
          },
          {
            id: 't1-l4-q11',
            number: 11,
            prompt: 'Im Gesundheitsbereich fehlt bisher das Personal für kürzere Arbeitswochen.',
            options: [
              { key: 'M', label: 'Moderator (M)' },
              { key: 'B', label: 'Frau Berger (B)' },
              { key: 'K', label: 'Herr Krenn (K)' },
            ],
            correctKey: 'K',
            explanationDe:
              'Herr Krenn betont, dass man im Krankenhaus und in der Pflege erst mehr Fachkräfte bräuchte.',
          },
          {
            id: 't1-l4-q12',
            number: 12,
            prompt: 'Nicht jede Branche kann dasselbe Arbeitszeitmodell nutzen.',
            options: [
              { key: 'M', label: 'Moderator (M)' },
              { key: 'B', label: 'Frau Berger (B)' },
              { key: 'K', label: 'Herr Krenn (K)' },
            ],
            correctKey: 'M',
            explanationDe:
              'Der Moderator fasst zusammen, dass flexible Modelle stark von der jeweiligen Branche abhängen.',
          },
        ],
      },
    ],
    writingTasks: [
      {
        taskNumber: 1,
        title: 'Aufgabe 1 · Persönliche E-Mail (ca. 80 Wörter)',
        targetWords: 80,
        durationHint: 'ca. 20 Minuten',
        situation:
          'Sie haben vor Kurzem einen Sprachkurs beendet und zusammen mit Ihrer Kursgruppe eine kleine Abschiedsfeier organisiert. Schreiben Sie einer Freundin / einem Freund davon.',
        points: [
          'Beschreiben Sie: Wie war die Abschiedsfeier?',
          'Begründen Sie: Warum hat Ihnen der Kurs besonders gut gefallen?',
          'Schlagen Sie ein Treffen vor, bei dem Sie die Fotos zeigen möchten.',
        ],
        modelAnswer: `Liebe Sara,

wie geht es dir? Ich wollte dir unbedingt von unserer Abschiedsfeier erzählen! Am Freitag haben wir das Ende unseres B1-Kurses in einem gemütlichen Lokal gefeiert. Alle haben Spezialitäten aus ihrem Heimatland mitgebracht, und wir haben viel gelacht und Musik gehört.

Der Kurs hat mir besonders gut gefallen, weil unsere Lehrerin sehr geduldig war und wir jeden Tag viel frei gesprochen haben. Ich habe dabei echte Freunde gefunden.

Hast du am kommenden Samstag Zeit für einen Kaffee? Dann kann ich dir alle Fotos zeigen!

Liebe Grüße
Tarek`,
      },
      {
        taskNumber: 2,
        title: 'Aufgabe 2 · Meinungsäußerung im Online-Forum (ca. 80 Wörter)',
        targetWords: 80,
        durationHint: 'ca. 25 Minuten',
        situation:
          'Im Internetforum „Stadtleben heute“ lesen Sie den Beitrag: „Immer mehr Menschen bestellen Kleidung und Lebensmittel online. Unsere kleinen Geschäfte in der Innenstadt verschwinden dadurch.“ Schreiben Sie Ihre Meinung.',
        points: [
          'Nehmen Sie klar Stellung zum Online-Einkauf.',
          'Nennen Sie mindestens einen Vorteil und einen Nachteil.',
          'Schreiben Sie, wie Sie selbst meistens einkaufen.',
        ],
        modelAnswer: `Das Thema Online-Shopping finde ich sehr wichtig. Einerseits ist es natürlich praktisch, weil man rund um die Uhr Preise vergleichen kann und schwere Einkäufe nach Hause geliefert bekommt. Andererseits finde ich es sehr schade, wenn kleine Bäckereien, Buchläden und Boutiquen in der Innenstadt schließen müssen. Außerdem entsteht durch viele Pakete und Rücksendungen enorm viel Müll. Ich selbst bestelle nur selten Elektronik online. Lebensmittel und Kleidung kaufe ich lieber vor Ort, weil ich die Qualität direkt prüfen und lokale Geschäfte unterstützen möchte.`,
      },
      {
        taskNumber: 3,
        title: 'Aufgabe 3 · Kurze halbformelle Mitteilung (ca. 40 Wörter)',
        targetWords: 40,
        durationHint: 'ca. 15 Minuten',
        situation:
          'Sie haben nächste Woche einen Termin bei Ihrem Kursleiter, Herrn Berger, um über Ihre Prüfungsanmeldung zu sprechen. Leider müssen Sie zu dieser Zeit dringend arbeiten.',
        points: [
          'Entschuldigen Sie sich höflich und erklären Sie den Grund.',
          'Bitten Sie um einen neuen Termin.',
        ],
        modelAnswer: `Sehr geehrter Herr Berger,

es tut mir sehr leid, aber ich kann unseren Termin am Dienstag leider nicht wahrnehmen, weil ich kurzfristig eine wichtige Schicht in der Arbeit übernehmen muss. Wäre es möglich, das Gespräch auf Donnerstag nach 16 Uhr zu verschieben?

Vielen Dank im Voraus und freundliche Grüße
Lina Haddad`,
      },
    ],
    speakingParts: [
      {
        partNumber: 1,
        title: 'Teil 1 · Gemeinsam etwas planen',
        durationHint: 'ca. 3 Minuten',
        situation:
          'Ein gemeinsamer Kollege zieht in eine neue Wohnung um und braucht Hilfe. Planen Sie gemeinsam mit Ihrer Partnerin / Ihrem Partner, wie Sie beim Umzug helfen können.',
        bulletPoints: [
          'Wann treffen Sie sich und wie lange können Sie helfen?',
          'Wie organisieren Sie den Transport (Auto / Transporter / Kartons)?',
          'Wer bringt Essen und Getränke für die Helfer mit?',
          'Welches kleine Einzugsgeschenk möchten Sie besorgen?',
        ],
        usefulPhrases: [
          'Was hältst du davon, wenn wir uns schon um 9 Uhr treffen?',
          'Ich könnte meinen Bruder fragen, ob er uns seinen Lieferwagen leiht.',
          'Das ist eine gute Idee! Dann kümmere ich mich um belegte Brötchen und Wasser.',
          'Einverstanden, so machen wir es!',
        ],
        sampleDialogue: [
          {
            speaker: 'Person A',
            text: 'Hallo! Sam zieht am Samstag um. Wollen wir gemeinsam überlegen, wie wir ihm am besten helfen?',
          },
          {
            speaker: 'Person B',
            text: 'Sehr gern! Hast du ab 9 Uhr morgens Zeit? Dann schaffen wir die schweren Möbel vor dem Mittag.',
          },
          {
            speaker: 'Person A',
            text: 'Ja, 9 Uhr passt super. Wie machen wir das mit dem Transport? Ich habe nur ein kleines Auto.',
          },
          {
            speaker: 'Person B',
            text: 'Kein Problem, ich kann bei der Autovermietung einen günstigen Kleintransporter reservieren. Bringst du Getränke und Snacks mit?',
          },
          {
            speaker: 'Person A',
            text: 'Abgemacht! Und als Einzugsgeschenk könnten wir zusammen eine schöne Zimmerpflanze kaufen.',
          },
        ],
      },
      {
        partNumber: 2,
        title: 'Teil 2 · Ein Thema präsentieren',
        durationHint: 'ca. 3–4 Minuten',
        situation: 'Wählen Sie ein Thema und halten Sie eine kurze, strukturierte Präsentation (5 Folien-Punkte).',
        bulletPoints: [
          'Thema: „Sport im Alltag – Pflicht oder Vergnügen?“',
          '1. Persönliche Erfahrungen mit Bewegung und Sport',
          '2. Situation im Heimatland (beliebte Sportarten)',
          '3. Vor- und Nachteile von Fitnessstudios vs. Sport im Freien',
          '4. Eigene Meinung & Abschluss / Dank für die Aufmerksamkeit',
        ],
        usefulPhrases: [
          'Ich möchte heute über das Thema „Sport im Alltag“ sprechen.',
          'Zuerst erzähle ich von meinen persönlichen Erfahrungen …',
          'Ein großer Vorteil von Sport im Freien ist, dass er kostenlos ist.',
          'Zusammenfassend kann ich sagen … Vielen Dank für Ihre Aufmerksamkeit!',
        ],
        sampleDialogue: [
          {
            speaker: 'Präsentation (Kurzfassung)',
            text: 'Guten Tag! Mein Thema heute lautet „Sport im Alltag“. Ich selbst gehe dreimal pro Woche joggen, weil ich nach der Arbeit abschalten möchte. In meinem Heimatland spielen viele junge Menschen abends Fußball oder gehen spazieren. Ein Vorteil von Fitnessstudios ist das wetterunabhängige Training, ein Nachteil sind die monatlichen Kosten. Meiner Meinung nach sollte jeder täglich mindestens 30 Minuten aktiv sein. Vielen Dank fürs Zuhören – haben Sie noch Fragen?',
          },
        ],
      },
      {
        partNumber: 3,
        title: 'Teil 3 · Über ein Thema sprechen (Rückmeldung & Fragen)',
        durationHint: 'ca. 2 Minuten',
        situation: 'Geben Sie nach der Präsentation Ihrer Partnerin / Ihrem Partner eine freundliche Rückmeldung und stellen Sie eine Anschlussfrage.',
        bulletPoints: [
          'Loben Sie den Aufbau oder ein konkretes Detail der Präsentation.',
          'Stellen Sie eine interessierte Nachfrage zum Thema.',
          'Beantworten Sie Rückfragen zu Ihrer eigenen Präsentation klar und höflich.',
        ],
        usefulPhrases: [
          'Deine Präsentation hat mir sehr gut gefallen, sie war klar strukturiert.',
          'Besonders interessant fand ich den Punkt über …',
          'Ich habe noch eine Frage: Trainierst du lieber allein oder in einer Gruppe?',
        ],
        sampleDialogue: [
          {
            speaker: 'Person B',
            text: 'Danke für deine interessante Präsentation! Besonders gut fand ich den Vergleich zwischen Fitnessstudio und Natur. Läufst du auch im Winter draußen?',
          },
          {
            speaker: 'Person A',
            text: 'Vielen Dank! Wenn es nicht glatt ist, laufe ich auch im Winter mit warmer Kleidung. Bei starkem Regen mache ich Übungen zu Hause.',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // MODELLTEST 2
  // =========================================================================
  {
    id: 'b1-test-2',
    testNumber: 2,
    title: 'Modelltest 2',
    subtitle: 'Arbeit, Ausbildung, Gesundheit & Medien',
    topicsSummary:
      'Blog (Teilzeit neben dem Studium) · Artikel (Schlaf & Konzentration) · Anzeigen (Freizeit & Sport) · Meinungen (Homeoffice) · Infoschild (Fitnessstudio)',
    readingParts: [
      {
        partNumber: 1,
        title: 'Teil 1 · Blogbeitrag (Richtig / Falsch)',
        instruction: 'Lesen Sie den Erfahrungsbericht und markieren Sie für die Aufgaben 1–4 Richtig (R) oder Falsch (F).',
        textHeading: 'Miriam schreibt: Arbeiten neben dem Studium',
        paragraphs: [
          'Seit Beginn meines zweiten Semesters arbeite ich zwölf Stunden pro Woche in einer kleinen Buchhandlung. Am Anfang hatte ich Angst, dass meine Noten darunter leiden könnten, aber das Gegenteil ist passiert: Weil meine Zeit knapper ist, plane ich meine Lerntage viel genauer.',
          'Meine Chefin zeigt großes Verständnis vor Prüfungen. Wenn ich im Juni mehrere Klausuren schreibe, darf ich meine Schichten mit einer Kollegin tauschen und die Stunden in den Semesterferien nachholen. Dafür springe ich im Dezember gern zusätzlich ein, wenn im Weihnachtsgeschäft besonders viel los ist.',
          'Das Gehalt reicht zwar nicht für die gesamte Miete, deckt aber meine Lebensmittel und das Semesterticket. Noch wichtiger finde ich jedoch, dass ich im Umgang mit Kundinnen und Kunden viel sicherer geworden bin.',
        ],
        questions: [
          {
            id: 't2-r1-q1',
            number: 1,
            prompt: 'Miriams Studienleistungen sind durch den Nebenjob schlechter geworden.',
            options: [
              { key: 'R', label: 'Richtig' },
              { key: 'F', label: 'Falsch' },
            ],
            correctKey: 'F',
            explanationDe:
              'Falsch: Das Gegenteil ist passiert – sie plant ihre Lerntage seitdem viel genauer.',
          },
          {
            id: 't2-r1-q2',
            number: 2,
            prompt: 'In Prüfungsphasen kann Miriam ihre Arbeitszeiten flexibel tauschen.',
            options: [
              { key: 'R', label: 'Richtig' },
              { key: 'F', label: 'Falsch' },
            ],
            correctKey: 'R',
            explanationDe:
              'Richtig: Sie darf vor Klausuren Schichten tauschen und Stunden in den Ferien nachholen.',
          },
          {
            id: 't2-r1-q3',
            number: 3,
            prompt: 'Mit dem Nebenjob bezahlt Miriam ihre komplette Wohnung.',
            options: [
              { key: 'R', label: 'Richtig' },
              { key: 'F', label: 'Falsch' },
            ],
            correctKey: 'F',
            explanationDe: 'Falsch: Das Gehalt reicht nicht für die gesamte Miete.',
          },
          {
            id: 't2-r1-q4',
            number: 4,
            prompt: 'Im Dezember übernimmt Miriam gelegentlich zusätzliche Schichten.',
            options: [
              { key: 'R', label: 'Richtig' },
              { key: 'F', label: 'Falsch' },
            ],
            correctKey: 'R',
            explanationDe: 'Richtig: Im Weihnachtsgeschäft springt sie gern zusätzlich ein.',
          },
        ],
      },
      {
        partNumber: 2,
        title: 'Teil 2 · Presseartikel (Multiple Choice a / b / c)',
        instruction: 'Lesen Sie den Gesundheitsartikel und wählen Sie a, b oder c (Aufgaben 5–7).',
        textHeading: 'Warum sieben Stunden Schlaf für das Gedächtnis entscheidend sind',
        paragraphs: [
          'Wer abends lange auf Bildschirme schaut, schläft oft deutlich später ein. Eine neue Studie der Universität Zürich zeigt, dass vor allem regelmäßige Schlafenszeiten wichtiger sind als das lange Ausschlafen am Wochenende. Teilnehmende, die auch am Samstag und Sonntag zur ähnlichen Uhrzeit aufstanden, konnten sich Vokabeln am Montag um ein Viertel besser merken.',
          'Schlafforscher empfehlen, das Smartphone mindestens eine Stunde vor dem Zubettgehen beiseitezulegen und stattdessen ein gedrucktes Buch zu lesen oder einen kurzen Spaziergang zu machen. Auch ein kühles Schlafzimmer von rund 18 Grad fördert den Tiefschlaf.',
        ],
        questions: [
          {
            id: 't2-r2-q5',
            number: 5,
            prompt: 'Was ergab die Studie der Universität Zürich?',
            options: [
              { key: 'a', label: 'a) Langes Ausschlafen am Sonntag verbessert das Gedächtnis am meisten.' },
              { key: 'b', label: 'b) Gleichmäßige Schlafenszeiten helfen beim Merken neuer Inhalte.' },
              { key: 'c', label: 'c) Wer wenig schläft, lernt schneller Vokabeln.' },
            ],
            correctKey: 'b',
            explanationDe:
              'Regelmäßige Schlafenszeiten auch am Wochenende führten zu 25 % besserer Merkfähigkeit.',
          },
          {
            id: 't2-r2-q6',
            number: 6,
            prompt: 'Was raten die Experten für die Stunde vor dem Schlafen?',
            options: [
              { key: 'a', label: 'a) Auf Bildschirme verzichten und lieber ein Buch lesen.' },
              { key: 'b', label: 'b) Die Heizung im Schlafzimmer hochdrehen.' },
              { key: 'c', label: 'c) Noch schnell alle Nachrichten beantworten.' },
            ],
            correctKey: 'a',
            explanationDe:
              'Das Smartphone soll eine Stunde vorher weggelegt werden; empfohlen werden Lesen oder Spazierengehen.',
          },
          {
            id: 't2-r2-q7',
            number: 7,
            prompt: 'Welche Raumtemperatur wird für guten Tiefschlaf genannt?',
            options: [
              { key: 'a', label: 'a) Etwa 24 Grad' },
              { key: 'b', label: 'b) Etwa 18 Grad' },
              { key: 'c', label: 'c) Unter 10 Grad' },
            ],
            correctKey: 'b',
            explanationDe: 'Ein kühles Schlafzimmer von rund 18 Grad fördert den Tiefschlaf.',
          },
        ],
      },
      {
        partNumber: 3,
        title: 'Teil 3 · Anzeigen zuordnen (A / B / C / 0)',
        instruction: 'Ordnen Sie den Situationen 8–10 die passende Anzeige zu (oder 0, wenn keine passt).',
        textHeading: 'Sport & Freizeit in der Region',
        paragraphs: [
          'Anzeige A · Laufgruppe „Donau-Runner“: Offener Lauftreff für Anfänger und Fortgeschrittene. Treffpunkt jeden Donnerstag um 18:00 Uhr an der Reichsbrücke. Kostenlos, keine Mitgliedschaft nötig.',
          'Anzeige B · Schwimmkurs für Erwachsene: Kraul- und Brusttechnik verbessern! 8 Termine ab 3. Juni, montags 19:30–20:30 Uhr im Hallenbad Nord. Kursgebühr 95 € inkl. Eintritt.',
          'Anzeige C · Familien-Klettertag: Jeden Sonntagvormittag (10–13 Uhr) in der Kletterhalle West. Ausrüstung kann vor Ort ausgeliehen werden. Kinder ab 6 Jahren in Begleitung eines Erwachsenen.',
        ],
        questions: [
          {
            id: 't2-r3-q8',
            number: 8,
            prompt: 'Omar möchte ohne Kosten mit anderen nach Feierabend joggen gehen.',
            options: [
              { key: 'A', label: 'Anzeige A' },
              { key: 'B', label: 'Anzeige B' },
              { key: 'C', label: 'Anzeige C' },
              { key: '0', label: '0 (keine passt)' },
            ],
            correctKey: 'A',
            explanationDe: 'Anzeige A ist ein kostenloser Lauftreff am Donnerstag um 18 Uhr.',
          },
          {
            id: 't2-r3-q9',
            number: 9,
            prompt: 'Elena sucht für ihren dreijährigen Sohn einen Kletterkurs am Wochenende.',
            options: [
              { key: 'A', label: 'Anzeige A' },
              { key: 'B', label: 'Anzeige B' },
              { key: 'C', label: 'Anzeige C' },
              { key: '0', label: '0 (keine passt)' },
            ],
            correctKey: '0',
            explanationDe: 'Anzeige C gilt erst für Kinder ab 6 Jahren.',
          },
          {
            id: 't2-r3-q10',
            number: 10,
            prompt: 'Herr Keller möchte unter Anleitung seine Schwimmtechnik verbessern.',
            options: [
              { key: 'A', label: 'Anzeige A' },
              { key: 'B', label: 'Anzeige B' },
              { key: 'C', label: 'Anzeige C' },
              { key: '0', label: '0 (keine passt)' },
            ],
            correctKey: 'B',
            explanationDe: 'Anzeige B bietet einen Erwachsenen-Schwimmkurs für Kraul- und Brusttechnik.',
          },
        ],
      },
      {
        partNumber: 4,
        title: 'Teil 4 · Lesermeinungen (Ja / Nein)',
        instruction: 'Diskussion: „Sollten alle Büroangestellten ein Recht auf Homeoffice haben?“ (Ja = dafür / Nein = dagegen).',
        textHeading: 'Leserbriefe: Homeoffice als Pflichtrecht?',
        paragraphs: [
          '11 · Farid (Softwareentwickler, 31): „Durch zwei Tage Homeoffice pro Woche spare ich vier Stunden Fahrzeit und bin deutlich ruhiger bei der Arbeit. Jede Firma sollte das fest ermöglichen.“',
          '12 · Petra (Teamleiterin, 49): „Ein gesetzliches Recht für alle halte ich für schwierig. Gerade neue Auszubildende brauchen den direkten Kontakt im Büro, um schnell Fragen zu stellen und ins Team hineinzuwachsen.“',
          '13 · Hanna (Buchhalterin, 38): „Mit zwei kleinen Kindern rettet mir das Arbeiten von zu Hause oft den Tag. Deshalb bin ich klar dafür, dass Beschäftigte zumindest teilweise im Homeoffice arbeiten dürfen.“',
        ],
        questions: [
          {
            id: 't2-r4-q11',
            number: 11,
            prompt: 'Ist Farid für ein Recht auf Homeoffice?',
            options: [
              { key: 'Ja', label: 'Ja' },
              { key: 'Nein', label: 'Nein' },
            ],
            correctKey: 'Ja',
            explanationDe: 'Ja: Farid spart Fahrzeit und fordert, dass jede Firma Homeoffice ermöglicht.',
          },
          {
            id: 't2-r4-q12',
            number: 12,
            prompt: 'Ist Petra für ein generelles Recht auf Homeoffice?',
            options: [
              { key: 'Ja', label: 'Ja' },
              { key: 'Nein', label: 'Nein' },
            ],
            correctKey: 'Nein',
            explanationDe:
              'Nein: Petra hält ein gesetzliches Recht für schwierig, besonders wegen Auszubildender.',
          },
          {
            id: 't2-r4-q13',
            number: 13,
            prompt: 'Ist Hanna für ein Recht auf Homeoffice?',
            options: [
              { key: 'Ja', label: 'Ja' },
              { key: 'Nein', label: 'Nein' },
            ],
            correctKey: 'Ja',
            explanationDe: 'Ja: Hanna ist klar dafür, zumindest teilweise von zu Hause arbeiten zu dürfen.',
          },
        ],
      },
      {
        partNumber: 5,
        title: 'Teil 5 · Regeln im Fitnessstudio (a / b / c)',
        instruction: 'Lesen Sie die Studio-Hinweise und wählen Sie die richtige Antwort (Aufgaben 14–15).',
        textHeading: 'Hausordnung Aktiv-Studio',
        paragraphs: [
          'Trainingsbereich: Bitte trainieren Sie ausschließlich mit sauberen Hallensportschuhen und legen Sie auf jedes Gerät ein eigenes Handtuch. Nach dem Training müssen Gewichte zurückgelegt und Griffe mit dem bereitgestellten Desinfektionsspray abgewischt werden.',
          'Vertragspause: Bei Krankheit von mehr als drei Wochen (mit ärztlichem Attest) oder Auslandsaufenthalt ab einem Monat kann die Mitgliedschaft kostenlos pausiert werden. Der Antrag muss vor Beginn der Pause am Empfang eingereicht werden.',
        ],
        questions: [
          {
            id: 't2-r5-q14',
            number: 14,
            prompt: 'Was muss man beim Training im Studio beachten?',
            options: [
              { key: 'a', label: 'a) Man muss ein eigenes Handtuch auf die Geräte legen.' },
              { key: 'b', label: 'b) Man darf mit normalen Straßenschuhen trainieren.' },
              { key: 'c', label: 'c) Desinfektionsspray muss man selbst kaufen.' },
            ],
            correctKey: 'a',
            explanationDe: 'Auf jedes Gerät muss ein eigenes Handtuch gelegt werden.',
          },
          {
            id: 't2-r5-q15',
            number: 15,
            prompt: 'Wann kann man den Vertrag kostenlos pausieren?',
            options: [
              { key: 'a', label: 'a) Bei jeder Erkältung ab drei Tagen.' },
              { key: 'b', label: 'b) Bei Krankheit über drei Wochen mit ärztlicher Bestätigung.' },
              { key: 'c', label: 'c) Auch rückwirkend nach dem Urlaub.' },
            ],
            correctKey: 'b',
            explanationDe:
              'Kostenlose Pause ab mehr als drei Wochen Krankheit mit ärztlichem Attest (Antrag vorab).',
          },
        ],
      },
    ],
    listeningParts: [
      {
        partNumber: 1,
        title: 'Teil 1 · Ansagen im Alltag',
        instruction: 'Lesen Sie die Transkription und lösen Sie die Aufgaben 1–3.',
        situation: 'Sie hören eine Ansage im Supermarkt und eine Mailbox-Nachricht.',
        transcriptTitle: 'Transkription · Modelltest 2, Hörverstehen Teil 1',
        transcriptLines: [
          {
            speaker: 'Supermarkt-Durchsage',
            text: 'Liebe Kundinnen und Kunden, ein kurzer Hinweis: Der silberne Kombi mit dem Kennzeichen W-4821K steht im Halteverbot vor der Lieferzone. Bitte fahren Sie das Fahrzeug umgehend um, da in fünf Minuten ein Lkw anliefert. Außerdem schließen unsere Frischetheken heute bereits um 19:30 Uhr.',
          },
          {
            speaker: 'Nachricht (Volkshochschule)',
            text: 'Guten Tag! Ihr Deutschkurs B1-Abend beginnt nicht wie angekündigt im Raum 204, sondern im Raum 108 im ersten Stock. Das Kursbuch können Sie direkt vor Ort im Sekretariat abholen.',
          },
        ],
        questions: [
          {
            id: 't2-l1-q1',
            number: 1,
            prompt: 'Warum soll der Fahrer des silbernen Kombis sein Auto wegfahren?',
            options: [
              { key: 'a', label: 'a) Weil der Parkplatz um 19:30 Uhr schließt.' },
              { key: 'b', label: 'b) Weil bald ein Liefer-Lkw kommt.' },
              { key: 'c', label: 'c) Weil das Licht am Auto noch brennt.' },
            ],
            correctKey: 'b',
            explanationDe: 'Das Auto blockiert die Lieferzone und in fünf Minuten kommt ein Lkw.',
          },
          {
            id: 't2-l1-q2',
            number: 2,
            prompt: 'Der Deutschkurs findet im zweiten Stock statt.',
            options: [
              { key: 'R', label: 'Richtig' },
              { key: 'F', label: 'Falsch' },
            ],
            correctKey: 'F',
            explanationDe: 'Falsch: Der Kurs wurde in Raum 108 im ersten Stock verlegt.',
          },
          {
            id: 't2-l1-q3',
            number: 3,
            prompt: 'Wo bekommen die Kursteilnehmenden das Buch?',
            options: [
              { key: 'a', label: 'a) In der Buchhandlung nebenan' },
              { key: 'b', label: 'b) Im Sekretariat der Volkshochschule' },
              { key: 'c', label: 'c) Per Post nach Hause' },
            ],
            correctKey: 'b',
            explanationDe: 'Das Kursbuch kann direkt vor Ort im Sekretariat abgeholt werden.',
          },
        ],
      },
      {
        partNumber: 2,
        title: 'Teil 2 · Informationsabend zur Ausbildung',
        instruction: 'Wählen Sie für die Aufgaben 4–6 die richtige Antwort (a, b oder c).',
        situation: 'Ein Ausbildungsberater informiert Jugendliche und Erwachsene über duale Ausbildungen.',
        transcriptTitle: 'Transkription · Modelltest 2, Hörverstehen Teil 2',
        transcriptLines: [
          {
            speaker: 'Ausbildungsberater',
            text: 'Schön, dass so viele gekommen sind! In einer dualen Ausbildung verbinden Sie Theorie und Praxis: Drei bis vier Tage pro Woche arbeiten Sie im Betrieb, an ein bis zwei Tagen besuchen Sie die Berufsschule. Von Anfang an erhalten Sie eine monatliche Ausbildungsvergütung. Wenn Sie sich noch unsicher sind, welcher Beruf zu Ihnen passt, empfehle ich zuerst ein einwöchiges Schnupperpraktikum. Unsere Berufsberatung hilft Ihnen jeden Dienstag ohne Termin bei den Bewerbungsunterlagen.',
          },
        ],
        questions: [
          {
            id: 't2-l2-q4',
            number: 4,
            prompt: 'Wie ist eine duale Ausbildung aufgebaut?',
            options: [
              { key: 'a', label: 'a) Erst zwei Jahre Schule, danach ein Jahr Betrieb.' },
              { key: 'b', label: 'b) Wechsel zwischen Betrieb und Berufsschule pro Woche.' },
              { key: 'c', label: 'c) Nur Abendkurse ohne Bezahlung.' },
            ],
            correctKey: 'b',
            explanationDe: 'Man arbeitet 3–4 Tage im Betrieb und besucht 1–2 Tage die Berufsschule.',
          },
          {
            id: 't2-l2-q5',
            number: 5,
            prompt: 'Was empfiehlt der Berater bei Unsicherheit über den Berufswunsch?',
            options: [
              { key: 'a', label: 'a) Ein kurzes Schnupperpraktikum' },
              { key: 'b', label: 'b) Sofort einen dreijährigen Vertrag unterschreiben' },
              { key: 'c', label: 'c) Ein Jahr abwarten' },
            ],
            correctKey: 'a',
            explanationDe: 'Er empfiehlt ein einwöchiges Schnupperpraktikum.',
          },
          {
            id: 't2-l2-q6',
            number: 6,
            prompt: 'Wann kann man ohne Termin zur Bewerbungshilfe kommen?',
            options: [
              { key: 'a', label: 'a) Jeden Montag' },
              { key: 'b', label: 'b) Jeden Dienstag' },
              { key: 'c', label: 'c) Nur mit schriftlicher Einladung' },
            ],
            correctKey: 'b',
            explanationDe: 'Die Berufsberatung hilft jeden Dienstag ohne Termin.',
          },
        ],
      },
      {
        partNumber: 3,
        title: 'Teil 3 · Alltagsgespräch (Richtig / Falsch)',
        instruction: 'Entscheiden Sie für die Aufgaben 7–9: Richtig (R) oder Falsch (F)?',
        situation: 'Zwei Freundinnen sprechen über eine neue Sprachlern-App.',
        transcriptTitle: 'Transkription · Modelltest 2, Hörverstehen Teil 3',
        transcriptLines: [
          {
            speaker: 'Dina',
            text: 'Ich übe jetzt jeden Morgen in der U-Bahn fünfzehn Minuten mit einer App deutsche Artikel und Verben. Das macht richtig Spaß!',
          },
          {
            speaker: 'Sophie',
            text: 'Klingt super! Kostet die App viel?',
          },
          {
            speaker: 'Dina',
            text: 'Die Basisversion ist komplett gratis, nur für die Audio-Dialoge müsste man zahlen. Aber fürs freie Sprechen ersetzt keine App einen echten Gesprächspartner – deshalb gehe ich mittwochs weiter ins Sprachtandem.',
          },
        ],
        questions: [
          {
            id: 't2-l3-q7',
            number: 7,
            prompt: 'Dina nutzt die App auf dem Weg in der U-Bahn.',
            options: [
              { key: 'R', label: 'Richtig' },
              { key: 'F', label: 'Falsch' },
            ],
            correctKey: 'R',
            explanationDe: 'Richtig: Sie übt jeden Morgen 15 Minuten in der U-Bahn.',
          },
          {
            id: 't2-l3-q8',
            number: 8,
            prompt: 'Alle Funktionen der App sind kostenpflichtig.',
            options: [
              { key: 'R', label: 'Richtig' },
              { key: 'F', label: 'Falsch' },
            ],
            correctKey: 'F',
            explanationDe: 'Falsch: Die Basisversion ist komplett gratis.',
          },
          {
            id: 't2-l3-q9',
            number: 9,
            prompt: 'Dina findet, dass eine App echte Gespräche nicht ersetzen kann.',
            options: [
              { key: 'R', label: 'Richtig' },
              { key: 'F', label: 'Falsch' },
            ],
            correctKey: 'R',
            explanationDe: 'Richtig: Deshalb geht sie mittwochs weiter ins Sprachtandem.',
          },
        ],
      },
      {
        partNumber: 4,
        title: 'Teil 4 · Gesprächsrunde über Ernährung (Zuordnung)',
        instruction: 'Ordnen Sie die Aussagen 10–12 zu: Moderatorin (M), Dr. Bauer (B) oder Frau Novak (N).',
        situation: 'Im Radio diskutieren zwei Gäste über vegetarisches Essen in Kantinen.',
        transcriptTitle: 'Transkription · Modelltest 2, Hörverstehen Teil 4',
        transcriptLines: [
          {
            speaker: 'Moderatorin (M)',
            text: 'Immer mehr Kantinen bieten täglich zwei fleischlose Gerichte an. Ist das ein sinnvoller Trend?',
          },
          {
            speaker: 'Dr. Bauer (B)',
            text: 'Aus medizinischer Sicht eindeutig ja: Weniger Fleisch und mehr Hülsenfrüchte senken das Risiko für Herz-Kreislauf-Erkrankungen spürbar.',
          },
          {
            speaker: 'Frau Novak (N)',
            text: 'Wichtig ist nur, dass niemand gezwungen wird. Wenn das vegetarische Gericht frisch gewürzt und günstig ist, wählen es die Gäste ganz freiwillig – ganz ohne Verbote.',
          },
        ],
        questions: [
          {
            id: 't2-l4-q10',
            number: 10,
            prompt: 'Fleischlose Mahlzeiten mit Hülsenfrüchten sind gut für das Herz.',
            options: [
              { key: 'M', label: 'Moderatorin (M)' },
              { key: 'B', label: 'Dr. Bauer (B)' },
              { key: 'N', label: 'Frau Novak (N)' },
            ],
            correctKey: 'B',
            explanationDe: 'Dr. Bauer hebt die gesundheitlichen Vorteile für Herz und Kreislauf hervor.',
          },
          {
            id: 't2-l4-q11',
            number: 11,
            prompt: 'Gute Qualität überzeugt Gäste besser als Verbote.',
            options: [
              { key: 'M', label: 'Moderatorin (M)' },
              { key: 'B', label: 'Dr. Bauer (B)' },
              { key: 'N', label: 'Frau Novak (N)' },
            ],
            correctKey: 'N',
            explanationDe: 'Frau Novak betont freiwillige Wahl durch guten Geschmack und fairen Preis.',
          },
          {
            id: 't2-l4-q12',
            number: 12,
            prompt: 'Stellt fest, dass Kantinen ihr vegetarisches Angebot bereits ausbauen.',
            options: [
              { key: 'M', label: 'Moderatorin (M)' },
              { key: 'B', label: 'Dr. Bauer (B)' },
              { key: 'N', label: 'Frau Novak (N)' },
            ],
            correctKey: 'M',
            explanationDe: 'Die Moderatorin nennt diese Entwicklung zu Beginn der Sendung.',
          },
        ],
      },
    ],
    writingTasks: [
      {
        taskNumber: 1,
        title: 'Aufgabe 1 · Persönliche E-Mail (ca. 80 Wörter)',
        targetWords: 80,
        durationHint: 'ca. 20 Minuten',
        situation: 'Sie haben gestern ein Vorstellungsgespräch für einen Ausbildungsplatz oder eine neue Arbeitsstelle gehabt. Schreiben Sie Ihrem Freund davon.',
        points: [
          'Berichten Sie: Wie ist das Gespräch gelaufen?',
          'Beschreiben Sie: Was gefällt Ihnen an der Firma besonders?',
          'Bitten Sie um einen Rat oder schlagen Sie ein Telefonat vor.',
        ],
        modelAnswer: `Lieber Rami,

ich wollte dir sofort erzählen: Gestern hatte ich mein Vorstellungsgespräch in einer Elektrotechnik-Firma! Am Anfang war ich ziemlich nervös, aber die beiden Gesprächspartner waren sehr freundlich und haben mir alles ruhig erklärt.

Besonders gut gefällt mir an dem Betrieb, dass das Team sehr kollegial wirkt und man sogar Weiterbildungen bezahlt bekommt. Nächsten Mittwoch erfahre ich, ob ich die Stelle bekomme.

Hast du heute Abend kurz Zeit zum Telefonieren? Ich würde mich sehr über deine Meinung freuen!

Viele Grüße
Youssef`,
      },
      {
        taskNumber: 2,
        title: 'Aufgabe 2 · Forumsbeitrag (ca. 80 Wörter)',
        targetWords: 80,
        durationHint: 'ca. 25 Minuten',
        situation: 'In einer Online-Diskussion heißt es: „Wer heute eine neue Sprache lernt, braucht keinen Sprachkurs mehr – Apps und Videos reichen völlig aus.“ Schreiben Sie Ihre Meinung.',
        points: [
          'Stimmen Sie zu oder widersprechen Sie?',
          'Begründen Sie Ihre Meinung mit konkreten Erfahrungen.',
          'Geben Sie eine Empfehlung für Lernende.',
        ],
        modelAnswer: `Meiner Meinung nach sind Apps und Videos eine tolle Ergänzung, aber sie können einen richtigen Sprachkurs nicht vollständig ersetzen. Mit einer App kann man zwar überall flexibel Vokabeln und Grammatik wiederholen. Trotzdem fehlt oft das echte Gespräch und eine Lehrkraft, die Aussprache und Texte direkt korrigiert. Ich selbst habe am schnellsten Fortschritte gemacht, als ich beides kombiniert habe: zweimal pro Woche Unterricht in der Gruppe und täglich 15 Minuten Wiederholung am Handy. Diese Mischung kann ich jedem empfehlen.`,
      },
      {
        taskNumber: 3,
        title: 'Aufgabe 3 · Formelle Entschuldigung (ca. 40 Wörter)',
        targetWords: 40,
        durationHint: 'ca. 15 Minuten',
        situation: 'Ihr Kind ist krank und kann heute und morgen nicht in die Schule kommen. Schreiben Sie eine kurze Nachricht an die Klassenlehrerin, Frau Moser.',
        points: [
          'Entschuldigen Sie Ihr Kind für die beiden Tage.',
          'Fragen Sie nach den Hausaufgaben.',
        ],
        modelAnswer: `Sehr geehrte Frau Moser,

leider hat mein Sohn Adam heute starkes Fieber und kann heute und morgen nicht am Unterricht teilnehmen. Ich bitte um Entschuldigung. Könnten Sie mir bitte kurz schreiben, welche Hausaufgaben er nachholen soll, sobald es ihm besser geht?

Mit freundlichen Grüßen
Nadia Mansour`,
      },
    ],
    speakingParts: [
      {
        partNumber: 1,
        title: 'Teil 1 · Gemeinsam etwas planen',
        durationHint: 'ca. 3 Minuten',
        situation: 'Sie und Ihre Partnerin / Ihr Partner möchten am Wochenende gemeinsam einen Ausflug mit einer Gruppe aus dem Deutschkurs organisieren.',
        bulletPoints: [
          'Wohin soll der Ausflug gehen (See, Berge oder Nachbarstadt)?',
          'Wie fahren Sie dorthin (Zug / Gruppenticket)?',
          'Was steht auf dem Programm (Besichtigung, Picknick)?',
          'Wie informieren Sie alle Kursteilnehmenden?',
        ],
        usefulPhrases: [
          'Wie wäre es, wenn wir mit dem Zug an den See fahren?',
          'Mit einem Gruppenticket wird es für alle viel günstiger.',
          'Ich erstelle heute Abend eine Nachricht für unsere Kursgruppe.',
        ],
        sampleDialogue: [
          {
            speaker: 'Person A',
            text: 'Wollen wir am Sonntag mit unserem Deutschkurs einen kleinen Ausflug machen? Das Wetter soll sonnig werden.',
          },
          {
            speaker: 'Person B',
            text: 'Unbedingt! Ich schlage vor, wir fahren an den See und machen ein kleines Picknick.',
          },
          {
            speaker: 'Person A',
            text: 'Gute Idee! Mit dem Regionalzug dauert es nur 40 Minuten, und wir können ein Gruppenticket kaufen.',
          },
        ],
      },
      {
        partNumber: 2,
        title: 'Teil 2 · Ein Thema präsentieren',
        durationHint: 'ca. 3–4 Minuten',
        situation: 'Präsentieren Sie das Thema „Gesunde Ernährung im stressigen Alltag“.',
        bulletPoints: [
          '1. Eigene Essgewohnheiten unter der Woche',
          '2. Esskultur im Heimatland',
          '3. Vorteile von Selbstkochen vs. Fast Food',
          '4. Persönliches Fazit',
        ],
        usefulPhrases: [
          'Mein heutiges Thema ist „Gesunde Ernährung im Alltag“.',
          'Auf der einen Seite spart Fertigessen Zeit, auf der anderen Seite enthält es oft viel Zucker.',
          'Für mich persönlich gilt: Vorkochen am Abend spart Geld und ist gesünder.',
        ],
        sampleDialogue: [
          {
            speaker: 'Präsentation (Kurzfassung)',
            text: 'Heute spreche ich über gesunde Ernährung im Alltag. Wenn ich lange arbeite, nehme ich mir oft abends vorbereiteten Salat oder Reis mit Gemüse mit. In meiner Heimat kocht die Familie traditionell viel mit frischen Kräutern und Hülsenfrüchten. Zwar geht Fast Food schneller, aber selbst zu kochen ist günstiger und man weiß genau, welche Zutaten drin sind. Vielen Dank für Ihre Aufmerksamkeit!',
          },
        ],
      },
      {
        partNumber: 3,
        title: 'Teil 3 · Rückmeldung & Gespräch',
        durationHint: 'ca. 2 Minuten',
        situation: 'Reagieren Sie auf die Präsentation Ihrer Partnerin / Ihres Partners und stellen Sie eine weiterführende Frage.',
        bulletPoints: [
          'Bedanken Sie sich und heben Sie einen überzeugenden Aspekt hervor.',
          'Fragen Sie nach einem Lieblingsrezept oder einer Alltagserfahrung.',
        ],
        usefulPhrases: [
          'Das war sehr anschaulich erklärt – ich stimme dir beim Thema Vorkochen völlig zu.',
          'Welches schnelle Gericht kochst du unter der Woche am liebsten?',
        ],
        sampleDialogue: [
          {
            speaker: 'Person B',
            text: 'Danke für deinen Vortrag! Das mit dem Vorkochen finde ich super praktisch. Was kochst du am liebsten, wenn du nur 15 Minuten Zeit hast?',
          },
          {
            speaker: 'Person A',
            text: 'Am liebsten mache ich eine schnelle Gemüsesuppe oder Pasta mit Tomaten, Knoblauch und Olivenöl.',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // MODELLTEST 3
  // =========================================================================
  {
    id: 'b1-test-3',
    testNumber: 3,
    title: 'Modelltest 3',
    subtitle: 'Wohnen, Umwelt, Reisen & Nachbarschaft',
    topicsSummary:
      'Blog (Wohngemeinschaft) · Artikel (Nachtzüge in Europa) · Anzeigen (Wohnen & Hilfe) · Meinungen (Haustiere in der Stadt) · Hausordnung (Mülltrennung)',
    readingParts: [
      {
        partNumber: 1,
        title: 'Teil 1 · Blogbeitrag (Richtig / Falsch)',
        instruction: 'Lesen Sie den Blogtext und wählen Sie für die Aufgaben 1–4 Richtig (R) oder Falsch (F).',
        textHeading: 'Ein Jahr in einer Mehrgenerationen-WG',
        paragraphs: [
          'Als ich nach Linz zog, waren Einzelwohnungen kaum bezahlbar. Über ein Projekt der Stadt lernte ich Frau Gruber kennen, eine 72-jährige pensionierte Lehrerin mit einer großen Altbauwohnung. Das Prinzip heißt „Wohnen für Hilfe“: Ich zahle nur die Nebenkosten und helfe ihr dafür rund fünf Stunden pro Woche beim Einkaufen, im Garten oder am Computer.',
          'Zuerst dachten meine Freunde, wir hätten zu unterschiedliche Lebensrhythmen. In Wirklichkeit funktioniert das Zusammenleben wunderbar, weil wir von Anfang an klare Absprachen getroffen haben. Jeder hat sein eigenes Zimmer, und zweimal pro Woche kochen wir zusammen zu Abend. Ich habe von ihr nicht nur fantastische Kuchenrezepte gelernt, sondern fühle mich in der fremden Stadt richtig zu Hause.',
        ],
        questions: [
          {
            id: 't3-r1-q1',
            number: 1,
            prompt: 'Im Projekt „Wohnen für Hilfe“ bezahlt der Autor die volle normale Miete.',
            options: [
              { key: 'R', label: 'Richtig' },
              { key: 'F', label: 'Falsch' },
            ],
            correctKey: 'F',
            explanationDe:
              'Falsch: Er zahlt nur die Nebenkosten und hilft dafür etwa fünf Stunden pro Woche.',
          },
          {
            id: 't3-r1-q2',
            number: 2,
            prompt: 'Der Autor unterstützt Frau Gruber unter anderem bei technischen Fragen am Computer.',
            options: [
              { key: 'R', label: 'Richtig' },
              { key: 'F', label: 'Falsch' },
            ],
            correctKey: 'R',
            explanationDe: 'Richtig: Er hilft ihr beim Einkaufen, im Garten oder am Computer.',
          },
          {
            id: 't3-r1-q3',
            number: 3,
            prompt: 'Die beiden essen jeden Abend gemeinsam.',
            options: [
              { key: 'R', label: 'Richtig' },
              { key: 'F', label: 'Falsch' },
            ],
            correctKey: 'F',
            explanationDe: 'Falsch: Sie kochen zweimal pro Woche zusammen zu Abend.',
          },
          {
            id: 't3-r1-q4',
            number: 4,
            prompt: 'Klare Vereinbarungen haben das Zusammenleben leicht gemacht.',
            options: [
              { key: 'R', label: 'Richtig' },
              { key: 'F', label: 'Falsch' },
            ],
            correctKey: 'R',
            explanationDe: 'Richtig: Von Anfang an wurden klare Absprachen getroffen.',
          },
        ],
      },
      {
        partNumber: 2,
        title: 'Teil 2 · Presseartikel (Multiple Choice a / b / c)',
        instruction: 'Lesen Sie den Reisebericht und lösen Sie die Aufgaben 5–7.',
        textHeading: 'Comeback der Nachtzüge: Im Schlaf durch Europa',
        paragraphs: [
          'Vor zehn Jahren glaubten viele Verkehrsexperten, dass Nachtzüge wegen günstiger Flüge bald verschwinden würden. Heute sind die Schlafwagen von Wien, München und Zürich nach Rom, Amsterdam oder Paris oft Wochen im Voraus ausgebucht.',
          'Der Grund ist nicht nur der Wunsch vieler Reisender, klimafreundlicher unterwegs zu sein. Wer abends in der Innenstadt einsteigt und morgens ausgeschlafen am Zielbahnhof ankommt, spart eine Hotelübernachtung und vermeidet lange Wartezeiten am Flughafen. Moderne Züge bieten inzwischen sogar kleine Einzelkabinen mit eigener Dusche – allerdings sind diese deutlich teurer als der klassische Liegewagen.',
        ],
        questions: [
          {
            id: 't3-r2-q5',
            number: 5,
            prompt: 'Wie ist die aktuelle Nachfrage nach Nachtzügen?',
            options: [
              { key: 'a', label: 'a) Die meisten Züge fahren halb leer.' },
              { key: 'b', label: 'b) Viele Verbindungen sind frühzeitig ausgebucht.' },
              { key: 'c', label: 'c) Nachtzüge fahren nur noch im Sommer.' },
            ],
            correctKey: 'b',
            explanationDe: 'Die Schlafwagen sind oft Wochen im Voraus ausgebucht.',
          },
          {
            id: 't3-r2-q6',
            number: 6,
            prompt: 'Welcher praktische Vorteil wird neben dem Klimaschutz genannt?',
            options: [
              { key: 'a', label: 'a) Man spart eine Hotelübernachtung und Flughafen-Wartezeiten.' },
              { key: 'b', label: 'b) Die Tickets sind immer günstiger als jeder Bus.' },
              { key: 'c', label: 'c) Man kann kostenlos ein Auto mitnehmen.' },
            ],
            correctKey: 'a',
            explanationDe:
              'Reisende sparen eine Hotelübernachtung und vermeiden Wartezeiten am Flughafen.',
          },
          {
            id: 't3-r2-q7',
            number: 7,
            prompt: 'Was gilt für die neuen Einzelkabinen?',
            options: [
              { key: 'a', label: 'a) Sie kosten genauso viel wie ein Liegewagen.' },
              { key: 'b', label: 'b) Sie bieten mehr Komfort, sind aber spürbar teurer.' },
              { key: 'c', label: 'c) Sie haben keine Waschmöglichkeit.' },
            ],
            correctKey: 'b',
            explanationDe: 'Sie haben eine eigene Dusche, sind aber deutlich teurer als der Liegewagen.',
          },
        ],
      },
      {
        partNumber: 3,
        title: 'Teil 3 · Anzeigen zuordnen (A / B / C / 0)',
        instruction: 'Ordnen Sie den Situationen 8–10 die passende Anzeige zu (oder 0).',
        textHeading: 'Nachbarschaftsportal – Suche & Biete',
        paragraphs: [
          'Anzeige A · Möbel-Tauschbörse am Marktplatz: Bringen Sie gut erhaltene Kleinmöbel, Lampen oder Geschirr mit und nehmen Sie kostenlos etwas anderes mit nach Hause. Samstag, 10–15 Uhr.',
          'Anzeige B · Urlaubs-Blumenservice: Zuverlässiger Student gießt Ihre Zimmer- und Balkonpflanzen und leert Ihren Briefkasten während Ihres Urlaubs. 8 € pro Besuch im Stadtzentrum.',
          'Anzeige C · Kleingarten zu verpachten: 250 m² sonnige Parzelle mit kleiner Holzhütte am Stadtrand. Obstbäume vorhanden. Jahresgebühr 320 €.',
        ],
        questions: [
          {
            id: 't3-r3-q8',
            number: 8,
            prompt: 'Familie Demir fährt zwei Wochen weg und sucht jemanden für Balkonblumen und Post.',
            options: [
              { key: 'A', label: 'Anzeige A' },
              { key: 'B', label: 'Anzeige B' },
              { key: 'C', label: 'Anzeige C' },
              { key: '0', label: '0 (keine passt)' },
            ],
            correctKey: 'B',
            explanationDe: 'Anzeige B bietet genau Pflanzen- und Briefkastenservice im Urlaub.',
          },
          {
            id: 't3-r3-q9',
            number: 9,
            prompt: 'Lukas möchte seinen großen Kleiderschrank verkaufen.',
            options: [
              { key: 'A', label: 'Anzeige A' },
              { key: 'B', label: 'Anzeige B' },
              { key: 'C', label: 'Anzeige C' },
              { key: '0', label: '0 (keine passt)' },
            ],
            correctKey: '0',
            explanationDe:
              'Anzeige A ist nur ein kostenloser Tausch für Kleinmöbel, kein Verkauf für große Schränke.',
          },
          {
            id: 't3-r3-q10',
            number: 10,
            prompt: 'Herr und Frau Novak möchten am Stadtrand eigenes Obst und Gemüse anbauen.',
            options: [
              { key: 'A', label: 'Anzeige A' },
              { key: 'B', label: 'Anzeige B' },
              { key: 'C', label: 'Anzeige C' },
              { key: '0', label: '0 (keine passt)' },
            ],
            correctKey: 'C',
            explanationDe: 'Anzeige C bietet einen 250 m² Kleingarten am Stadtrand mit Obstbäumen.',
          },
        ],
      },
      {
        partNumber: 4,
        title: 'Teil 4 · Meinungen (Ja / Nein)',
        instruction: 'Thema: „Sollte man in einer Stadtwohnung einen Hund halten?“ (Ja = dafür / Nein = dagegen).',
        textHeading: 'Umfrage: Hunde in der Großstadt',
        paragraphs: [
          '11 · Clara (29): „Wenn man nah an einem Park wohnt und sich dreimal täglich genug Zeit für Spaziergänge nimmt, fühlt sich ein Hund auch in der Stadt wohl. Entscheidend ist die Zeit, nicht die Postleitzahl.“',
          '12 · Georg (55): „Die meisten Berufstätigen lassen den Hund acht Stunden allein in einer kleinen Wohnung. Das finde ich dem Tier gegenüber nicht fair – große Hunde gehören aufs Land.“',
          '13 · Leila (24): „Mein kleiner Mischling aus dem Tierheim ist super glücklich bei mir. Durch ihn kenne ich alle Nachbarn im Park und bewege mich bei jedem Wetter. Ich sage klar Ja!“',
        ],
        questions: [
          {
            id: 't3-r4-q11',
            number: 11,
            prompt: 'Findet Clara Hundehaltung in der Stadt in Ordnung?',
            options: [
              { key: 'Ja', label: 'Ja' },
              { key: 'Nein', label: 'Nein' },
            ],
            correctKey: 'Ja',
            explanationDe: 'Ja: Für Clara zählt ausreichend Zeit für Spaziergänge, nicht der Wohnort.',
          },
          {
            id: 't3-r4-q12',
            number: 12,
            prompt: 'Ist Georg dafür, Hunde in der Großstadt zu halten?',
            options: [
              { key: 'Ja', label: 'Ja' },
              { key: 'Nein', label: 'Nein' },
            ],
            correctKey: 'Nein',
            explanationDe: 'Nein: Er hält es für unfair, wenn Hunde lange allein in kleinen Wohnungen bleiben.',
          },
          {
            id: 't3-r4-q13',
            number: 13,
            prompt: 'Befürwortet Leila einen Hund in der Stadtwohnung?',
            options: [
              { key: 'Ja', label: 'Ja' },
              { key: 'Nein', label: 'Nein' },
            ],
            correctKey: 'Ja',
            explanationDe: 'Ja: Sie sagt ausdrücklich „Ich sage klar Ja!“.',
          },
        ],
      },
      {
        partNumber: 5,
        title: 'Teil 5 · Hausordnung (Multiple Choice a / b / c)',
        instruction: 'Lesen Sie den Aushang im Treppenhaus und wählen Sie a, b oder c (Aufgaben 14–15).',
        textHeading: 'Mitteilung der Hausverwaltung – Mülltrennung & Ruhezeiten',
        paragraphs: [
          'Müllraum: Bitte falten Sie Kartons vor dem Einwurf in die Altpapiertonne flach zusammen. Sperrmüll (alte Möbel, Matratzen, Elektrogeräte) darf nicht im Innenhof abgestellt werden, sondern muss selbst zum Recyclinghof gebracht oder kostenpflichtig zur Abholung angemeldet werden.',
          'Ruhezeiten: An Werktagen gilt die Nachtruhe von 22:00 bis 6:00 Uhr sowie eine Mittagsruhe von 13:00 bis 15:00 Uhr. Bohr- und Renovierungsarbeiten sind sonn- und feiertags grundsätzlich nicht erlaubt.',
        ],
        questions: [
          {
            id: 't3-r5-q14',
            number: 14,
            prompt: 'Was soll man mit einem defekten Fernseher tun?',
            options: [
              { key: 'a', label: 'a) Neben die Papiertonne im Innenhof stellen.' },
              { key: 'b', label: 'b) Zum Recyclinghof bringen oder eine Abholung anmelden.' },
              { key: 'c', label: 'c) Flach zusammenfalten und in den Restmüll werfen.' },
            ],
            correctKey: 'b',
            explanationDe:
              'Elektrogeräte gehören zum Sperrmüll/Recyclinghof und dürfen nicht im Innenhof stehen.',
          },
          {
            id: 't3-r5-q15',
            number: 15,
            prompt: 'Wann darf man ein Regal an die Wand bohren?',
            options: [
              { key: 'a', label: 'a) Am Sonntagvormittag um 10:00 Uhr.' },
              { key: 'b', label: 'b) Am Dienstag um 14:00 Uhr.' },
              { key: 'c', label: 'c) Am Mittwoch um 16:30 Uhr.' },
            ],
            correctKey: 'c',
            explanationDe:
              'Sonntags ist Bohren verboten, 13–15 Uhr ist Mittagsruhe – Mittwoch 16:30 Uhr ist erlaubt.',
          },
        ],
      },
    ],
    listeningParts: [
      {
        partNumber: 1,
        title: 'Teil 1 · Durchsagen & Telefonnachrichten',
        instruction: 'Lesen Sie die Transkription und beantworten Sie die Aufgaben 1–3.',
        situation: 'Sie hören eine Wetterwarnung im Radio und eine Nachricht einer Werkstatt.',
        transcriptTitle: 'Transkription · Modelltest 3, Hörverstehen Teil 1',
        transcriptLines: [
          {
            speaker: 'Verkehrsfunk',
            text: 'Wichtige Meldung für die Autobahn A1 Richtung Salzburg: Zwischen St. Pölten und Melk stehen nach einem Unfall derzeit sechs Kilometer Stau. Bitte weichen Sie über die Bundesstraße aus. Auf der Westbahnstrecke fahren alle Züge pünktlich.',
          },
          {
            speaker: 'Fahrradwerkstatt Rad-Fix',
            text: 'Hallo Herr Samir, Ihr Fahrrad ist fertig repariert! Die neuen Bremsen kosten zusammen mit der Inspektion 45 Euro. Wir haben heute bis 18 Uhr geöffnet – bringen Sie bitte den Abholschein mit.',
          },
        ],
        questions: [
          {
            id: 't3-l1-q1',
            number: 1,
            prompt: 'Was wird Autofahrenden Richtung Salzburg empfohlen?',
            options: [
              { key: 'a', label: 'a) Auf die Bundesstraße auszuweichen.' },
              { key: 'b', label: 'b) Wegen Zugausfällen auf der A1 zu bleiben.' },
              { key: 'c', label: 'c) Bis morgen früh zu warten.' },
            ],
            correctKey: 'a',
            explanationDe: 'Wegen 6 km Stau soll man über die Bundesstraße ausweichen.',
          },
          {
            id: 't3-l1-q2',
            number: 2,
            prompt: 'Die Züge auf der Westbahnstrecke haben große Verspätung.',
            options: [
              { key: 'R', label: 'Richtig' },
              { key: 'F', label: 'Falsch' },
            ],
            correctKey: 'F',
            explanationDe: 'Falsch: Alle Züge auf der Westbahnstrecke fahren pünktlich.',
          },
          {
            id: 't3-l1-q3',
            number: 3,
            prompt: 'Was muss Herr Samir zur Abholung des Fahrrads mitbringen?',
            options: [
              { key: 'a', label: 'a) Die alten Bremsen' },
              { key: 'b', label: 'b) Den Abholschein' },
              { key: 'c', label: 'c) Einen neuen Helm' },
            ],
            correctKey: 'b',
            explanationDe: 'Die Werkstatt bittet darum, den Abholschein mitzubringen.',
          },
        ],
      },
      {
        partNumber: 2,
        title: 'Teil 2 · Stadtrundgang für Neubürger',
        instruction: 'Wählen Sie die richtige Antwort a, b oder c (Aufgaben 4–6).',
        situation: 'Eine Mitarbeiterin der Stadt begrüßt neue Einwohnerinnen und Einwohner.',
        transcriptTitle: 'Transkription · Modelltest 3, Hörverstehen Teil 2',
        transcriptLines: [
          {
            speaker: 'Stadtführerin',
            text: 'Willkommen zu unserem Rundgang für alle, die neu in unserer Stadt sind! In Ihrer Begrüßungsmappe finden Sie einen Stadtplan und zwei Gutscheine: einen für das Stadtmuseum und einen für eine kostenlose Wochenkarte im Hallenbad. Zuerst spazieren wir zum Bürgerbüro, wo Sie Anmeldungen und Ausweise erledigen können. Danach schauen wir uns das Mehrgenerationenhaus an, das jeden Freitagnachmittag ein offenes Sprachcafé anbietet.',
          },
        ],
        questions: [
          {
            id: 't3-l2-q4',
            number: 4,
            prompt: 'Was enthält die Begrüßungsmappe?',
            options: [
              { key: 'a', label: 'a) Einen Stadtplan sowie Gutscheine für Museum und Hallenbad.' },
              { key: 'b', label: 'b) Ein Jahresticket für die Straßenbahn.' },
              { key: 'c', label: 'c) Gutscheine für lokale Restaurants.' },
            ],
            correctKey: 'a',
            explanationDe:
              'Die Mappe enthält einen Stadtplan und Gutscheine für Stadtmuseum und Hallenbad.',
          },
          {
            id: 't3-l2-q5',
            number: 5,
            prompt: 'Was ist die erste Station des Rundgangs?',
            options: [
              { key: 'a', label: 'a) Das Hallenbad' },
              { key: 'b', label: 'b) Das Bürgerbüro' },
              { key: 'c', label: 'c) Der Hauptbahnhof' },
            ],
            correctKey: 'b',
            explanationDe: 'Zuerst spaziert die Gruppe zum Bürgerbüro.',
          },
          {
            id: 't3-l2-q6',
            number: 6,
            prompt: 'Wann findet das Sprachcafé statt?',
            options: [
              { key: 'a', label: 'a) Jeden Freitagvormittag' },
              { key: 'b', label: 'b) Jeden Freitagnachmittag' },
              { key: 'c', label: 'c) Einmal im Monat samstags' },
            ],
            correctKey: 'b',
            explanationDe: 'Das offene Sprachcafé ist jeden Freitagnachmittag.',
          },
        ],
      },
      {
        partNumber: 3,
        title: 'Teil 3 · Nachbarschaftsgespräch (Richtig / Falsch)',
        instruction: 'Entscheiden Sie für die Aufgaben 7–9: Richtig (R) oder Falsch (F)?',
        situation: 'Zwei Nachbarn unterhalten sich über das geplante Hoffest.',
        transcriptTitle: 'Transkription · Modelltest 3, Hörverstehen Teil 3',
        transcriptLines: [
          {
            speaker: 'Frau Klein',
            text: 'Hallo Herr Al-Khatib, kommen Sie am Samstag auch zu unserem Hoffest? Es beginnt um 15 Uhr.',
          },
          {
            speaker: 'Herr Al-Khatib',
            text: 'Sehr gern! Ich habe vormittags noch Besuch, aber ab 16 Uhr sind meine Frau und ich auf jeden Fall dabei. Sollen wir etwas fürs Buffet mitbringen?',
          },
          {
            speaker: 'Frau Klein',
            text: 'Das wäre wunderbar – süße Kuchen haben wir schon genug, aber ein herzhafter Salat oder Falafel wären fantastisch! Bei Regen ziehen wir einfach in den Gemeinschaftsraum im Erdgeschoss um.',
          },
        ],
        questions: [
          {
            id: 't3-l3-q7',
            number: 7,
            prompt: 'Herr Al-Khatib kommt pünktlich um 15 Uhr zum Fest.',
            options: [
              { key: 'R', label: 'Richtig' },
              { key: 'F', label: 'Falsch' },
            ],
            correctKey: 'F',
            explanationDe: 'Falsch: Er und seine Frau kommen erst ab 16 Uhr.',
          },
          {
            id: 't3-l3-q8',
            number: 8,
            prompt: 'Frau Klein wünscht sich eher etwas Herzhaftes als Kuchen.',
            options: [
              { key: 'R', label: 'Richtig' },
              { key: 'F', label: 'Falsch' },
            ],
            correctKey: 'R',
            explanationDe: 'Richtig: Kuchen gibt es schon genug, sie wünscht sich Salat oder Falafel.',
          },
          {
            id: 't3-l3-q9',
            number: 9,
            prompt: 'Bei schlechtem Wetter fällt das Fest aus.',
            options: [
              { key: 'R', label: 'Richtig' },
              { key: 'F', label: 'Falsch' },
            ],
            correctKey: 'F',
            explanationDe: 'Falsch: Bei Regen findet es im Gemeinschaftsraum im Erdgeschoss statt.',
          },
        ],
      },
      {
        partNumber: 4,
        title: 'Teil 4 · Diskussion: Leben in der Stadt oder auf dem Land?',
        instruction: 'Wer sagt was? Moderator (M), Herr Hofstetter (H) oder Frau Yilmaz (Y).',
        situation: 'Radiogespräch über Vor- und Nachteile von Stadt- und Landleben.',
        transcriptTitle: 'Transkription · Modelltest 3, Hörverstehen Teil 4',
        transcriptLines: [
          {
            speaker: 'Moderator (M)',
            text: 'Immer mehr junge Familien ziehen aus den Großstädten ins Umland. Warum eigentlich?',
          },
          {
            speaker: 'Herr Hofstetter (H)',
            text: 'Für uns waren vor allem die hohen Mieten entscheidend. Auf dem Land haben wir für das gleiche Geld einen Garten für die Kinder und viel Ruhe.',
          },
          {
            speaker: 'Frau Yilmaz (Y)',
            text: 'Ich bleibe bewusst in der Stadt: Ich brauche kein eigenes Auto, meine Ärztin ist um die Ecke und abends kann ich spontan ins Theater oder in einen Sprachkurs gehen.',
          },
        ],
        questions: [
          {
            id: 't3-l4-q10',
            number: 10,
            prompt: 'Die Wohnkosten waren der Hauptgrund für den Umzug.',
            options: [
              { key: 'M', label: 'Moderator (M)' },
              { key: 'H', label: 'Herr Hofstetter (H)' },
              { key: 'Y', label: 'Frau Yilmaz (Y)' },
            ],
            correctKey: 'H',
            explanationDe: 'Herr Hofstetter nennt die hohen Mieten als Hauptgrund.',
          },
          {
            id: 't3-l4-q11',
            number: 11,
            prompt: 'Schätzt kurze Wege ohne Auto und kulturelle Angebote.',
            options: [
              { key: 'M', label: 'Moderator (M)' },
              { key: 'H', label: 'Herr Hofstetter (H)' },
              { key: 'Y', label: 'Frau Yilmaz (Y)' },
            ],
            correctKey: 'Y',
            explanationDe: 'Frau Yilmaz betont die Unabhängigkeit vom Auto und Kulturangebote.',
          },
          {
            id: 't3-l4-q12',
            number: 12,
            prompt: 'Beobachtet, dass viele junge Familien die Großstadt verlassen.',
            options: [
              { key: 'M', label: 'Moderator (M)' },
              { key: 'H', label: 'Herr Hofstetter (H)' },
              { key: 'Y', label: 'Frau Yilmaz (Y)' },
            ],
            correctKey: 'M',
            explanationDe: 'Der Moderator führt das Thema mit dieser Beobachtung ein.',
          },
        ],
      },
    ],
    writingTasks: [
      {
        taskNumber: 1,
        title: 'Aufgabe 1 · Persönliche E-Mail (ca. 80 Wörter)',
        targetWords: 80,
        durationHint: 'ca. 20 Minuten',
        situation: 'Sie sind gerade in eine neue Wohnung umgezogen und möchten Ihren Freund einladen.',
        points: [
          'Beschreiben Sie Ihre neue Wohnung und die Umgebung.',
          'Erzählen Sie, was noch nicht ganz fertig ist.',
          'Machen Sie einen Terminvorschlag für einen Besuch.',
        ],
        modelAnswer: `Lieber Sami,

endlich ist der Umzug geschafft! Meine neue Wohnung liegt im dritten Stock, hat einen sonnigen Balkon und ist nur fünf Minuten vom Park entfernt. Auch die Nachbarn sind sehr hilfsbereit.

Die Küche und das Schlafzimmer sind schon fertig eingerichtet, aber im Wohnzimmer stehen noch ein paar Bücherkartons, und die Lampen muss ich noch aufhängen.

Hast du nächsten Sonntag ab 15 Uhr Lust auf Kaffee und Kuchen bei mir? Ich würde dir sehr gern alles zeigen!

Bis bald
Amira`,
      },
      {
        taskNumber: 2,
        title: 'Aufgabe 2 · Meinungsäußerung (ca. 80 Wörter)',
        targetWords: 80,
        durationHint: 'ca. 25 Minuten',
        situation: 'Forumsthema: „Flugreisen innerhalb Europas sollten zugunsten von Zugverbindungen teurer werden.“ Schreiben Sie Ihre Meinung.',
        points: [
          'Nennen Sie Ihre Position zu Bahn vs. Flugzeug.',
          'Führen Sie Argumente für oder gegen teurere Flüge an.',
          'Beschreiben Sie, wie Sie selbst am liebsten reisen.',
        ],
        modelAnswer: `Ich finde es richtig, den Zugverkehr innerhalb Europas stärker zu fördern. Kurze Flüge belasten das Klima enorm, während man Strecken bis 600 Kilometer problemlos mit der Bahn zurücklegen kann. Allerdings reicht es nicht, Flüge einfach teurer zu machen – gleichzeitig müssen Zugtickets bezahlbarer und die Verbindungen pünktlicher werden, damit sich Familien eine Bahnreise leisten können. Ich selbst fahre auf kurzen und mittleren Strecken sehr gern mit dem Zug, weil man bequem lesen kann und direkt im Stadtzentrum ankommt.`,
      },
      {
        taskNumber: 3,
        title: 'Aufgabe 3 · Mitteilung an die Hausverwaltung (ca. 40 Wörter)',
        targetWords: 40,
        durationHint: 'ca. 15 Minuten',
        situation: 'In Ihrer Wohnung funktioniert die Heizung im Wohnzimmer seit gestern nicht mehr. Schreiben Sie eine kurze Nachricht an die Hausverwaltung.',
        points: [
          'Schildern Sie das Problem kurz und genau.',
          'Bitten Sie um einen baldigen Termin mit einem Techniker und nennen Sie Ihre Erreichbarkeit.',
        ],
        modelAnswer: `Sehr geehrte Damen und Herren,

in meiner Wohnung (Stiege 2, Tür 14) bleibt die Heizung im Wohnzimmer seit gestern Abend kalt. Könnten Sie bitte möglichst bald einen Techniker schicken? Ich bin werktags ab 15:30 Uhr zu Hause und telefonisch erreichbar.

Mit freundlichen Grüßen
Bilal Hassan`,
      },
    ],
    speakingParts: [
      {
        partNumber: 1,
        title: 'Teil 1 · Gemeinsam etwas planen',
        durationHint: 'ca. 3 Minuten',
        situation: 'Sie möchten gemeinsam einen Flohmarkt im Hof Ihres Wohnhauses organisieren.',
        bulletPoints: [
          'Datum und Uhrzeit festlegen',
          'Nachbarn informieren (Aushang / Zettel)',
          'Tische, Musik und kleine Getränke organisieren',
          'Was passiert mit nicht verkauften Sachen (Spende)?',
        ],
        usefulPhrases: [
          'Sollen wir den Flohmarkt am ersten Sonntag im Monat veranstalten?',
          'Ich kann einen zweisprachigen Aushang für das Treppenhaus gestalten.',
          'Gute Idee, die übrigen Kleider spenden wir an ein Sozialkaufhaus.',
        ],
        sampleDialogue: [
          {
            speaker: 'Person A',
            text: 'Wollen wir im Mai einen Flohmarkt in unserem Innenhof machen? Viele Nachbarn haben Bücher und Kleidung übrig.',
          },
          {
            speaker: 'Person B',
            text: 'Tolle Idee! Am besten samstags von 10 bis 14 Uhr. Ich kümmere mich um den Aushang im Haus.',
          },
          {
            speaker: 'Person A',
            text: 'Perfekt, und ich bringe eine Thermoskanne Kaffee und Becher mit. Alles, was übrig bleibt, spenden wir danach.',
          },
        ],
      },
      {
        partNumber: 2,
        title: 'Teil 2 · Ein Thema präsentieren',
        durationHint: 'ca. 3–4 Minuten',
        situation: 'Präsentieren Sie das Thema „Umweltschutz im Alltag – was kann jeder tun?“.',
        bulletPoints: [
          '1. Eigene Gewohnheiten (Mülltrennung, Einkauf, Verkehr)',
          '2. Bedeutung von Umweltschutz im Heimatland',
          '3. Welche kleinen Schritte haben die größte Wirkung?',
          '4. Abschluss & Dank',
        ],
        usefulPhrases: [
          'Ich möchte heute zeigen, wie wir im Alltag die Umwelt schützen können.',
          'Ein einfacher Schritt ist, Stofftaschen statt Plastiksackerln zu nutzen.',
          'Zusammenfassend denke ich, dass viele kleine Schritte gemeinsam viel bewirken.',
        ],
        sampleDialogue: [
          {
            speaker: 'Präsentation (Kurzfassung)',
            text: 'Mein Thema lautet „Umweltschutz im Alltag“. Bei mir zu Hause trennen wir konsequent Papier, Glas, Plastik und Biomüll. Außerdem fahre ich kurze Wege mit dem Fahrrad und kaufe regionales Gemüse. In meinem Heimatland wird Solarenergie immer wichtiger. Auch wenn einzelne Menschen nicht alles allein verändern können, machen bewusste Kaufentscheidungen im Alltag einen echten Unterschied. Vielen Dank fürs Zuhören!',
          },
        ],
      },
      {
        partNumber: 3,
        title: 'Teil 3 · Rückmeldung & Gespräch',
        durationHint: 'ca. 2 Minuten',
        situation: 'Geben Sie Feedback zur Präsentation und fragen Sie nach einem praktischen Alltagstipp.',
        bulletPoints: [
          'Nennen Sie, was Ihnen besonders gut gefallen hat.',
          'Stellen Sie eine konkrete Nachfrage zum Thema Müllvermeidung oder Energie.',
        ],
        usefulPhrases: [
          'Deine Beispiele waren sehr lebensnah und leicht verständlich.',
          'Wie sparst du im Winter zu Hause am besten Energie?',
        ],
        sampleDialogue: [
          {
            speaker: 'Person B',
            text: 'Danke für die klaren Tipps! Wie gehst du beim Einkaufen mit Plastikverpackungen um?',
          },
          {
            speaker: 'Person A',
            text: 'Ich gehe oft auf den Wochenmarkt und bringe meine eigenen wiederverwendbaren Netze für Obst und Gemüse mit.',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // MODELLTEST 4
  // =========================================================================
  {
    id: 'b1-test-4',
    testNumber: 4,
    title: 'Modelltest 4',
    subtitle: 'Kultur, Ehrenamt, Digitalisierung & Lernen',
    topicsSummary:
      'Blog (Erstes Konzert als Freiwillige) · Artikel (Bibliotheken als Treffpunkt) · Anzeigen (Weiterbildung) · Meinungen (Bargeldlos zahlen) · Hinweise (Museum & Audioguide)',
    readingParts: [
      {
        partNumber: 1,
        title: 'Teil 1 · Blogbeitrag (Richtig / Falsch)',
        instruction: 'Lesen Sie den Beitrag und entscheiden Sie für die Aufgaben 1–4: Richtig (R) oder Falsch (F).',
        textHeading: 'Hinter den Kulissen: Ehrenamt beim Sommerfestival',
        paragraphs: [
          'Letztes Wochenende habe ich zum ersten Mal als freiwillige Helferin bei einem Musikfestival in Innsbruck mitgearbeitet. Meine Aufgabe war es, am Eingang die Armbänder auszugeben und internationalen Gästen auf Deutsch und Englisch den Weg zu den Bühnen zu erklären.',
          'Geld bekommt man für diese Arbeit nicht, dafür durfte ich an allen drei Tagen kostenlos die Konzerte besuchen und bekam warmes Essen im Helferzelt. Besonders schön war die Stimmung im Team: Obwohl es am Samstagabend eine Stunde lang heftig regnete, blieben alle gut gelaunt. Nächstes Jahr melde ich mich auf jeden Fall wieder an – und diesmal möchte ich gern im Bereich Technik mithelfen.',
        ],
        questions: [
          {
            id: 't4-r1-q1',
            number: 1,
            prompt: 'Die Autorin hat beim Festival am Eingang gearbeitet.',
            options: [
              { key: 'R', label: 'Richtig' },
              { key: 'F', label: 'Falsch' },
            ],
            correctKey: 'R',
            explanationDe: 'Richtig: Sie gab am Eingang Armbänder aus und half Gästen bei der Orientierung.',
          },
          {
            id: 't4-r1-q2',
            number: 2,
            prompt: 'Für ihren Einsatz erhielt sie einen Stundenlohn.',
            options: [
              { key: 'R', label: 'Richtig' },
              { key: 'F', label: 'Falsch' },
            ],
            correctKey: 'F',
            explanationDe: 'Falsch: Sie bekam kein Geld, sondern freien Konzerteintritt und Verpflegung.',
          },
          {
            id: 't4-r1-q3',
            number: 3,
            prompt: 'Wegen des Regens am Samstagabend wurde das Festival abgebrochen.',
            options: [
              { key: 'R', label: 'Richtig' },
              { key: 'F', label: 'Falsch' },
            ],
            correctKey: 'F',
            explanationDe: 'Falsch: Es regnete eine Stunde, aber alle blieben gut gelaunt.',
          },
          {
            id: 't4-r1-q4',
            number: 4,
            prompt: 'Im nächsten Jahr möchte sie eine andere Aufgabe beim Festival ausprobieren.',
            options: [
              { key: 'R', label: 'Richtig' },
              { key: 'F', label: 'Falsch' },
            ],
            correctKey: 'R',
            explanationDe: 'Richtig: Sie möchte diesmal gern im Bereich Technik mithelfen.',
          },
        ],
      },
      {
        partNumber: 2,
        title: 'Teil 2 · Presseartikel (Multiple Choice a / b / c)',
        instruction: 'Lesen Sie den Kulturartikel und wählen Sie die richtige Antwort (Aufgaben 5–7).',
        textHeading: 'Mehr als Bücher: Wie moderne Bibliotheken sich verändern',
        paragraphs: [
          'Lange Zeit galten Bibliotheken als stille Räume, in denen man lediglich Romane oder Fachbücher ausleihen konnte. Heute entwickeln sich viele Stadtbüchereien zu offenen Treffpunkten für das ganze Viertel – und das ganz ohne Konsumzwang.',
          'Neben klassischen Regalen gibt es zunehmend „Bibliotheken der Dinge“: Dort können Mitglieder Nähmaschinen, Bohrmaschinen, Musikinstrumente oder Brettspiele für zwei Wochen ausleihen. Außerdem bieten viele Häuser kostenlose Computerkurse für Seniorinnen und Senioren sowie ruhige Lernplätze mit WLAN für Schülerinnen und Studierende an.',
        ],
        questions: [
          {
            id: 't4-r2-q5',
            number: 5,
            prompt: 'Was zeichnet moderne Stadtbüchereien laut Artikel aus?',
            options: [
              { key: 'a', label: 'a) Man muss im Café etwas kaufen, um dort sitzen zu dürfen.' },
              { key: 'b', label: 'b) Sie dienen als offene Treffpunkte ohne Konsumzwang.' },
              { key: 'c', label: 'c) Sie verleihen nur noch digitale E-Books.' },
            ],
            correctKey: 'b',
            explanationDe: 'Sie entwickeln sich zu offenen Treffpunkten ganz ohne Konsumzwang.',
          },
          {
            id: 't4-r2-q6',
            number: 6,
            prompt: 'Was findet man in einer „Bibliothek der Dinge“?',
            options: [
              { key: 'a', label: 'a) Praktische Gegenstände wie Werkzeug, Spiele oder Nähmaschinen.' },
              { key: 'b', label: 'b) Ausschließlich historische Gemälde.' },
              { key: 'c', label: 'c) Gebrauchte Kleidung zum Kaufen.' },
            ],
            correctKey: 'a',
            explanationDe:
              'Mitglieder können Nähmaschinen, Bohrmaschinen, Musikinstrumente oder Brettspiele ausleihen.',
          },
          {
            id: 't4-r2-q7',
            number: 7,
            prompt: 'Welches Angebot richtet sich speziell an ältere Menschen?',
            options: [
              { key: 'a', label: 'a) Gratis-Computerkurse' },
              { key: 'b', label: 'b) Nachtöffnungen bis 2 Uhr' },
              { key: 'c', label: 'c) Kostenlose Prüfungszertifikate' },
            ],
            correctKey: 'a',
            explanationDe: 'Viele Häuser bieten kostenlose Computerkurse für Seniorinnen und Senioren an.',
          },
        ],
      },
      {
        partNumber: 3,
        title: 'Teil 3 · Anzeigen zuordnen (A / B / C / 0)',
        instruction: 'Ordnen Sie den Situationen 8–10 die passende Anzeige zu (oder 0).',
        textHeading: 'Weiterbildung & Kurse im Herbst',
        paragraphs: [
          'Anzeige A · Excel & Office für den Beruf: Wochenend-Intensivkurs (Sa & So, 9–16 Uhr). Praktische Tabellen, Diagramme und E-Mail-Organisation. Zertifikat inklusive. 79 €.',
          'Anzeige B · Erste-Hilfe-Kurs für Führerschein & Alltag: 16 Stunden anerkanntes Zertifikat für Österreich und Deutschland. Termine jeden zweiten Freitag/Samstag. 65 €.',
          'Anzeige C · Fotografie mit dem Smartphone: Kreativer Abendspaziergang durch die Altstadt (Mittwoch 18–21 Uhr). Lernen Sie Licht und Bildaufbau besser zu nutzen. 25 €.',
        ],
        questions: [
          {
            id: 't4-r3-q8',
            number: 8,
            prompt: 'Sami macht bald den Führerschein und braucht eine offizielle Erste-Hilfe-Bescheinigung.',
            options: [
              { key: 'A', label: 'Anzeige A' },
              { key: 'B', label: 'Anzeige B' },
              { key: 'C', label: 'Anzeige C' },
              { key: '0', label: '0 (keine passt)' },
            ],
            correctKey: 'B',
            explanationDe: 'Anzeige B bietet das anerkannte 16-Stunden-Erste-Hilfe-Zertifikat.',
          },
          {
            id: 't4-r3-q9',
            number: 9,
            prompt: 'Mona arbeitet montags bis freitags und möchte am Wochenende ihre Büro-Kenntnisse vertiefen.',
            options: [
              { key: 'A', label: 'Anzeige A' },
              { key: 'B', label: 'Anzeige B' },
              { key: 'C', label: 'Anzeige C' },
              { key: '0', label: '0 (keine passt)' },
            ],
            correctKey: 'A',
            explanationDe: 'Anzeige A ist ein Wochenend-Intensivkurs für Excel und Office.',
          },
          {
            id: 't4-r3-q10',
            number: 10,
            prompt: 'Tariq möchte einen mehrwöchigen Kurs für professionelle Videobearbeitung besuchen.',
            options: [
              { key: 'A', label: 'Anzeige A' },
              { key: 'B', label: 'Anzeige B' },
              { key: 'C', label: 'Anzeige C' },
              { key: '0', label: '0 (keine passt)' },
            ],
            correctKey: '0',
            explanationDe: 'Keine der drei Anzeigen behandelt professionelle Videobearbeitung.',
          },
        ],
      },
      {
        partNumber: 4,
        title: 'Teil 4 · Meinungen (Ja / Nein)',
        instruction: 'Thema: „Sollte Bargeld abgeschafft und nur noch mit Karte oder Handy bezahlt werden?“ (Ja = dafür / Nein = dagegen).',
        textHeading: 'Umfrage: Zukunft ohne Bargeld?',
        paragraphs: [
          '11 · Kevin (27): „An der Kasse geht es mit Karte oder Smartphone viel schneller, und man muss keine schweren Münzen mit sich herumtragen. Ich zahle schon heute fast alles digital – Bargeld brauchen wir bald nicht mehr.“',
          '12 · Ingrid (63): „Mit Scheinen im Portemonnaie behalte ich viel besser den Überblick über meine Ausgaben. Außerdem funktioniert Bargeld auch dann, wenn das Internet oder ein Kartenlesegerät ausfällt. Ich bin klar dagegen.“',
          '13 · Tariq (34): „Karten sind praktisch, aber man sollte niemandem das Bargeld verbieten. Kinder lernen damit den Wert von Geld, und Datenschutz spielt für mich ebenfalls eine Rolle.“',
        ],
        questions: [
          {
            id: 't4-r4-q11',
            number: 11,
            prompt: 'Ist Kevin für eine Abschaffung des Bargelds?',
            options: [
              { key: 'Ja', label: 'Ja' },
              { key: 'Nein', label: 'Nein' },
            ],
            correctKey: 'Ja',
            explanationDe: 'Ja: Kevin meint, dass man Bargeld bald nicht mehr braucht.',
          },
          {
            id: 't4-r4-q12',
            number: 12,
            prompt: 'Ist Ingrid für die Abschaffung des Bargelds?',
            options: [
              { key: 'Ja', label: 'Ja' },
              { key: 'Nein', label: 'Nein' },
            ],
            correctKey: 'Nein',
            explanationDe: 'Nein: Sie behält mit Bargeld den Überblick und ist klar dagegen.',
          },
          {
            id: 't4-r4-q13',
            number: 13,
            prompt: 'Ist Tariq für die Abschaffung des Bargelds?',
            options: [
              { key: 'Ja', label: 'Ja' },
              { key: 'Nein', label: 'Nein' },
            ],
            correctKey: 'Nein',
            explanationDe: 'Nein: Man solle Bargeld wegen Kindern und Datenschutz nicht verbieten.',
          },
        ],
      },
      {
        partNumber: 5,
        title: 'Teil 5 · Besucherhinweise (Multiple Choice a / b / c)',
        instruction: 'Lesen Sie die Informationen zum Audioguide im Schlossmuseum und wählen Sie a, b oder c (Aufgaben 14–15).',
        textHeading: 'Schlossmuseum – Informationen zu Tickets & Audioguide',
        paragraphs: [
          'Audioguide: Der Audioguide ist in acht Sprachen verfügbar (inkl. Deutsch in einfacher Sprache und Arabisch) und kostet 4 € Leihgebühr; für Jugendliche unter 18 Jahren ist er kostenlos. Als Pfand hinterlegen Sie bitte an der Kasse einen Lichtbildausweis oder 20 € in bar.',
          'Ermäßigter Eintritt: Studierende, Auszubildende und Seniorinnen ab 65 Jahren erhalten gegen Vorlage eines gültigen Nachweises 30 % Rabatt. Jeden ersten Sonntag im Monat ist der Eintritt für alle Besucherinnen und Besucher frei.',
        ],
        questions: [
          {
            id: 't4-r5-q14',
            number: 14,
            prompt: 'Was gilt für die Ausleihe des Audioguides?',
            options: [
              { key: 'a', label: 'a) Man hinterlegt einen Ausweis oder 20 € als Pfand.' },
              { key: 'b', label: 'b) Er ist nur auf Deutsch und Englisch verfügbar.' },
              { key: 'c', label: 'c) Auch Kinder und Jugendliche zahlen 4 €.' },
            ],
            correctKey: 'a',
            explanationDe: 'Als Pfand wird ein Lichtbildausweis oder 20 € in bar hinterlegt.',
          },
          {
            id: 't4-r5-q15',
            number: 15,
            prompt: 'Wann bezahlt niemand Eintritt im Schlossmuseum?',
            options: [
              { key: 'a', label: 'a) Jeden Sonntag im Monat' },
              { key: 'b', label: 'b) Jeden ersten Sonntag im Monat' },
              { key: 'c', label: 'c) Nur mit Studierendenausweis' },
            ],
            correctKey: 'b',
            explanationDe: 'Jeden ersten Sonntag im Monat ist der Eintritt für alle frei.',
          },
        ],
      },
    ],
    listeningParts: [
      {
        partNumber: 1,
        title: 'Teil 1 · Kurze Durchsagen',
        instruction: 'Lesen Sie die Transkription und beantworten Sie die Aufgaben 1–3.',
        situation: 'Sie hören eine Ansage im Kulturzentrum und eine Sprachnachricht.',
        transcriptTitle: 'Transkription · Modelltest 4, Hörverstehen Teil 1',
        transcriptLines: [
          {
            speaker: 'Kulturzentrum-Ansage',
            text: 'Verehrte Gäste, in zehn Minuten beginnt unser Filmabend im Großen Saal. Aufgrund der großen Nachfrage öffnen wir auch den Balkon im ersten Stock. Im Anschluss an den Film gibt es eine halbstündige Fragerunde mit der Regisseurin.',
          },
          {
            speaker: 'Sprachnachricht von Lukas',
            text: 'Hey, ich bin’s! Ich habe eben beim Prüfungszentrum angerufen: Für die B1-Anmeldung müssen wir nicht extra persönlich vorbeifahren, sondern können den Ausweis und das Formular bis Freitag per E-Mail schicken. Lass uns das heute Abend zusammen machen!',
          },
        ],
        questions: [
          {
            id: 't4-l1-q1',
            number: 1,
            prompt: 'Was findet direkt nach dem Film statt?',
            options: [
              { key: 'a', label: 'a) Ein Konzert im Foyer' },
              { key: 'b', label: 'b) Ein Gespräch mit der Regisseurin' },
              { key: 'c', label: 'c) Eine Führung durch den ersten Stock' },
            ],
            correctKey: 'b',
            explanationDe: 'Nach dem Film gibt es eine halbstündige Fragerunde mit der Regisseurin.',
          },
          {
            id: 't4-l1-q2',
            number: 2,
            prompt: 'Für die B1-Prüfungsanmeldung muss man unbedingt persönlich ins Büro fahren.',
            options: [
              { key: 'R', label: 'Richtig' },
              { key: 'F', label: 'Falsch' },
            ],
            correctKey: 'F',
            explanationDe: 'Falsch: Ausweis und Formular können per E-Mail geschickt werden.',
          },
          {
            id: 't4-l1-q3',
            number: 3,
            prompt: 'Bis wann müssen die Unterlagen geschickt werden?',
            options: [
              { key: 'a', label: 'a) Bis Freitag' },
              { key: 'b', label: 'b) Bis Montag' },
              { key: 'c', label: 'c) Noch vor Mittag' },
            ],
            correctKey: 'a',
            explanationDe: 'Die Unterlagen können bis Freitag per E-Mail gesendet werden.',
          },
        ],
      },
      {
        partNumber: 2,
        title: 'Teil 2 · Einführung in einen Lernworkshop',
        instruction: 'Wählen Sie die richtige Lösung a, b oder c (Aufgaben 4–6).',
        situation: 'Eine Dozentin erklärt den Ablauf eines B1-Prüfungsworkshops.',
        transcriptTitle: 'Transkription · Modelltest 4, Hörverstehen Teil 2',
        transcriptLines: [
          {
            speaker: 'Dozentin',
            text: 'Guten Morgen! In unserem heutigen Workshop trainieren wir gezielt Zeitmanagement für die B1-Prüfung. Ein häufiger Fehler beim Lesen ist, dass man jedes einzelne unbekannte Wort verstehen möchte. Viel wichtiger ist es, zuerst die Aufgabenstellung zu markieren und dann gezielt nach Schlüsselwörtern im Text zu suchen. Nach unserer Pause um 11 Uhr üben wir in Zweiergruppen den mündlichen Teil – alle Arbeitsblätter dürfen Sie anschließend zum Weiterlernen mit nach Hause nehmen.',
          },
        ],
        questions: [
          {
            id: 't4-l2-q4',
            number: 4,
            prompt: 'Welcher typische Fehler beim Leseverstehen wird genannt?',
            options: [
              { key: 'a', label: 'a) Zu schnell abzugeben.' },
              { key: 'b', label: 'b) Jedes einzelne unbekannte Wort verstehen zu wollen.' },
              { key: 'c', label: 'c) Die Überschriften nicht zu lesen.' },
            ],
            correctKey: 'b',
            explanationDe:
              'Ein häufiger Fehler ist der Versuch, jedes einzelne unbekannte Wort zu verstehen.',
          },
          {
            id: 't4-l2-q5',
            number: 5,
            prompt: 'Was übt die Gruppe nach der Pause um 11 Uhr?',
            options: [
              { key: 'a', label: 'a) Den mündlichen Prüfungsteil zu zweit' },
              { key: 'b', label: 'b) Einen Grammatiktest am Computer' },
              { key: 'c', label: 'c) Einen formellen Brief' },
            ],
            correctKey: 'a',
            explanationDe: 'Nach der Pause üben sie in Zweiergruppen den mündlichen Teil.',
          },
          {
            id: 't4-l2-q6',
            number: 6,
            prompt: 'Was passiert mit den Arbeitsblättern am Ende?',
            options: [
              { key: 'a', label: 'a) Sie müssen wieder abgegeben werden.' },
              { key: 'b', label: 'b) Die Teilnehmenden dürfen sie behalten.' },
              { key: 'c', label: 'c) Sie werden erst nächste Woche verteilt.' },
            ],
            correctKey: 'b',
            explanationDe: 'Alle Arbeitsblätter dürfen zum Weiterlernen mit nach Hause genommen werden.',
          },
        ],
      },
      {
        partNumber: 3,
        title: 'Teil 3 · Gespräch nach einem Theaterbesuch (Richtig / Falsch)',
        instruction: 'Entscheiden Sie für die Aufgaben 7–9: Richtig (R) oder Falsch (F)?',
        situation: 'Zwei Freunde unterhalten sich nach einer Theateraufführung.',
        transcriptTitle: 'Transkription · Modelltest 4, Hörverstehen Teil 3',
        transcriptLines: [
          {
            speaker: 'Paul',
            text: 'Und, wie fandest du das Stück? Ich war überrascht, wie modern die Bühne gestaltet war.',
          },
          {
            speaker: 'Layla',
            text: 'Die Schauspieler waren großartig, besonders die Hauptdarstellerin! Nur die erste Hälfte war mir ein bisschen zu lang. Zum Glück gab es deutsche Übertitel, da habe ich wirklich alles verstanden.',
          },
          {
            speaker: 'Paul',
            text: 'Stimmt, das ist eine super Idee vom Stadttheater. Wollen wir gleich gegenüber noch eine Kleinigkeit essen?',
          },
        ],
        questions: [
          {
            id: 't4-l3-q7',
            number: 7,
            prompt: 'Layla fand die schauspielerische Leistung überzeugend.',
            options: [
              { key: 'R', label: 'Richtig' },
              { key: 'F', label: 'Falsch' },
            ],
            correctKey: 'R',
            explanationDe: 'Richtig: Sie bezeichnet die Schauspieler als großartig.',
          },
          {
            id: 't4-l3-q8',
            number: 8,
            prompt: 'Layla hatte große Mühe, die Dialoge zu verstehen.',
            options: [
              { key: 'R', label: 'Richtig' },
              { key: 'F', label: 'Falsch' },
            ],
            correctKey: 'F',
            explanationDe: 'Falsch: Dank der deutschen Übertitel hat sie wirklich alles verstanden.',
          },
          {
            id: 't4-l3-q9',
            number: 9,
            prompt: 'Paul schlägt vor, in der Nähe noch etwas zu essen.',
            options: [
              { key: 'R', label: 'Richtig' },
              { key: 'F', label: 'Falsch' },
            ],
            correctKey: 'R',
            explanationDe: 'Richtig: Er fragt, ob sie gleich gegenüber noch eine Kleinigkeit essen wollen.',
          },
        ],
      },
      {
        partNumber: 4,
        title: 'Teil 4 · Radiogespräch: Ehrenamtliche Arbeit',
        instruction: 'Ordnen Sie die Aussagen 10–12 zu: Moderatorin (M), Herr Schwarz (S) oder Frau Demir (D).',
        situation: 'Im Radio wird über freiwilliges Engagement gesprochen.',
        transcriptTitle: 'Transkription · Modelltest 4, Hörverstehen Teil 4',
        transcriptLines: [
          {
            speaker: 'Moderatorin (M)',
            text: 'Millionen Menschen engagieren sich im deutschsprachigen Raum ehrenamtlich. Was motiviert sie dazu?',
          },
          {
            speaker: 'Herr Schwarz (S)',
            text: 'Ich trainiere zweimal pro Woche eine Jugend-Fußballmannschaft. Wenn man sieht, wie Kinder aus verschiedenen Ländern zusammenwachsen, gibt einem das unglaublich viel Energie zurück.',
          },
          {
            speaker: 'Frau Demir (D)',
            text: 'Ehrenamt hilft auch bei der Berufsorientierung: Viele Jugendliche entdecken bei uns im Kulturverein ihre Stärken und erhalten am Ende eine offizielle Bestätigung für ihre Bewerbung.',
          },
        ],
        questions: [
          {
            id: 't4-l4-q10',
            number: 10,
            prompt: 'Durch Sport entsteht Gemeinschaft zwischen Kindern unterschiedlicher Herkunft.',
            options: [
              { key: 'M', label: 'Moderatorin (M)' },
              { key: 'S', label: 'Herr Schwarz (S)' },
              { key: 'D', label: 'Frau Demir (D)' },
            ],
            correctKey: 'S',
            explanationDe: 'Herr Schwarz spricht über seine Jugend-Fußballmannschaft.',
          },
          {
            id: 't4-l4-q11',
            number: 11,
            prompt: 'Freiwilligenarbeit kann bei späteren Bewerbungen nützlich sein.',
            options: [
              { key: 'M', label: 'Moderatorin (M)' },
              { key: 'S', label: 'Herr Schwarz (S)' },
              { key: 'D', label: 'Frau Demir (D)' },
            ],
            correctKey: 'D',
            explanationDe: 'Frau Demir nennt die offizielle Bestätigung für die Bewerbung.',
          },
          {
            id: 't4-l4-q12',
            number: 12,
            prompt: 'Weist darauf hin, wie verbreitet Ehrenamt im deutschsprachigen Raum ist.',
            options: [
              { key: 'M', label: 'Moderatorin (M)' },
              { key: 'S', label: 'Herr Schwarz (S)' },
              { key: 'D', label: 'Frau Demir (D)' },
            ],
            correctKey: 'M',
            explanationDe: 'Die Moderatorin nennt die Millionen engagierten Menschen zu Beginn.',
          },
        ],
      },
    ],
    writingTasks: [
      {
        taskNumber: 1,
        title: 'Aufgabe 1 · Persönliche E-Mail (ca. 80 Wörter)',
        targetWords: 80,
        durationHint: 'ca. 20 Minuten',
        situation: 'Sie haben am Wochenende ein interessantes Museum oder eine kulturelle Veranstaltung besucht. Schreiben Sie einem Freund davon.',
        points: [
          'Beschreiben Sie, wo Sie waren und was Sie dort gesehen haben.',
          'Erklären Sie, was Sie besonders beeindruckt hat.',
          'Schlagen Sie vor, bald gemeinsam dorthin zu gehen.',
        ],
        modelAnswer: `Lieber Karim,

am Sonntag habe ich das neue Technik- und Geschichtsmuseum in der Innenstadt besucht – es war fantastisch! Es gab nicht nur historische Exponate, sondern auch viele Stationen, an denen man selbst Experimente ausprobieren konnte.

Am meisten hat mich die Abteilung zur Zukunft der Energie beeindruckt, weil alles sehr anschaulich und verständlich erklärt war. Außerdem ist der Eintritt am ersten Sonntag im Monat sogar kostenlos!

Wollen wir nächsten Monat einmal zusammen hingehen und danach einen Kaffee trinken?

Liebe Grüße
Rana`,
      },
      {
        taskNumber: 2,
        title: 'Aufgabe 2 · Forumsbeitrag (ca. 80 Wörter)',
        targetWords: 80,
        durationHint: 'ca. 25 Minuten',
        situation: 'Im Forum wird diskutiert: „Sollten junge Menschen nach der Schule ein freiwilliges soziales Jahr machen?“ Schreiben Sie Ihre Meinung.',
        points: [
          'Nehmen Sie Stellung zu einem freiwilligen sozialen Jahr.',
          'Nennen Sie Vorteile und mögliche Bedenken.',
          'Schließen Sie mit einem persönlichen Fazit.',
        ],
        modelAnswer: `Ich halte ein freiwilliges soziales Jahr nach der Schule für eine sehr wertvolle Erfahrung. Junge Erwachsene lernen dabei Verantwortung zu übernehmen, neue Menschen kennenzulernen und herauszufinden, welcher Beruf wirklich zu ihnen passt. Natürlich verliert man dadurch formal ein Jahr vor dem Studium oder der Ausbildung, aber die persönliche Reife gleicht das meiner Meinung nach mehr als aus. Wichtig ist nur, dass es wirklich freiwillig bleibt und fair vergütet wird.`,
      },
      {
        taskNumber: 3,
        title: 'Aufgabe 3 · Kurze Mitteilung (ca. 40 Wörter)',
        targetWords: 40,
        durationHint: 'ca. 15 Minuten',
        situation: 'Sie wurden zu einem Vereinsabend eingeladen, können aber erst später dazustoßen. Schreiben Sie dem Organisator, Herrn Hofer.',
        points: [
          'Bedanken Sie sich für die Einladung.',
          'Sagen Sie, wann Sie voraussichtlich ankommen und was Sie mitbringen.',
        ],
        modelAnswer: `Sehr geehrter Herr Hofer,

vielen Dank für die freundliche Einladung zum Vereinsabend am Freitag! Ich komme sehr gern, schaffe es wegen meines Deutschkurses aber erst gegen 19:30 Uhr. Gern bringe ich Getränke und Gebäck mit.

Freundliche Grüße
Hassan Al-Jaber`,
      },
    ],
    speakingParts: [
      {
        partNumber: 1,
        title: 'Teil 1 · Gemeinsam etwas planen',
        durationHint: 'ca. 3 Minuten',
        situation: 'Sie und Ihre Partnerin / Ihr Partner möchten eine kleine Lerngruppe zur Vorbereitung auf die B1-Prüfung gründen.',
        bulletPoints: [
          'Wie oft und an welchem Ort treffen Sie sich?',
          'Welche Prüfungsteile üben Sie gemeinsam (Sprechen, Schreiben, Lesen)?',
          'Welche Materialien nutzen Sie (Modelltests, Karteikarten)?',
          'Wie viele Personen sollten maximal mitmachen?',
        ],
        usefulPhrases: [
          'Ich schlage vor, wir treffen uns zweimal pro Woche in der Bibliothek.',
          'Maximal vier Personen wäre ideal, damit jeder viel sprechen kann.',
          'Am besten bringen wir jedes Mal einen kurzen Modelltest mit.',
        ],
        sampleDialogue: [
          {
            speaker: 'Person A',
            text: 'Wollen wir vor der B1-Prüfung eine kleine Lerngruppe gründen? Allein fehlt mir oft die Übung fürs Sprechen.',
          },
          {
            speaker: 'Person B',
            text: 'Super Idee! Dienstag und Donnerstag ab 17 Uhr in der Stadtbibliothek wäre ruhig und zentral. Sollen wir noch zwei Leute aus dem Kurs fragen?',
          },
          {
            speaker: 'Person A',
            text: 'Ja, zu viert können wir perfekt Dialoge und Präsentationen mit Stoppuhr üben.',
          },
        ],
      },
      {
        partNumber: 2,
        title: 'Teil 2 · Ein Thema präsentieren',
        durationHint: 'ca. 3–4 Minuten',
        situation: 'Präsentieren Sie das Thema „Wie wichtig sind Fremdsprachen im Beruf?“.',
        bulletPoints: [
          '1. Eigene Erfahrungen beim Sprachenlernen',
          '2. Welche Fremdsprachen sind im Heimatland wichtig?',
          '3. Vorteile für Karriere und Alltag',
          '4. Abschluss & Einladung zu Fragen',
        ],
        usefulPhrases: [
          'Ich präsentiere heute das Thema „Fremdsprachen im Beruf“.',
          'Wer mehrere Sprachen spricht, hat deutlich bessere Chancen auf dem Arbeitsmarkt.',
          'Vielen Dank für Ihre Aufmerksamkeit – ich freue mich auf Ihre Fragen!',
        ],
        sampleDialogue: [
          {
            speaker: 'Präsentation (Kurzfassung)',
            text: 'Guten Tag! Heute spreche ich über Fremdsprachen im Beruf. Seit zwei Jahren lerne ich intensiv Deutsch, weil ich im deutschsprachigen Raum arbeiten möchte. In meinem Heimatland lernen die meisten in der Schule Englisch oder Französisch. Fremdsprachen öffnen nicht nur Türen für bessere Jobs, sondern helfen auch, andere Kulturen zu verstehen. Ein kleiner Nachteil ist der hohe Zeitaufwand, aber die Mühe lohnt sich auf jeden Fall. Vielen Dank!',
          },
        ],
      },
      {
        partNumber: 3,
        title: 'Teil 3 · Rückmeldung & Gespräch',
        durationHint: 'ca. 2 Minuten',
        situation: 'Bedanken Sie sich für die Präsentation und stellen Sie eine konkrete Rückfrage.',
        bulletPoints: [
          'Positives Feedback zu Inhalt und Sprache geben',
          'Nach der besten Lernmethode fragen',
        ],
        usefulPhrases: [
          'Deine Präsentation war sehr überzeugend und flüssig vorgetragen.',
          'Was hat dir persönlich beim Deutschlernen am meisten geholfen?',
        ],
        sampleDialogue: [
          {
            speaker: 'Person B',
            text: 'Danke für deinen tollen Vortrag! Was war für dich der beste Trick, um neue Wörter nicht wieder zu vergessen?',
          },
          {
            speaker: 'Person A',
            text: 'Mir hilft es am meisten, jedes neue Wort sofort in einem eigenen Alltagssatz laut auszusprechen.',
          },
        ],
      },
    ],
  },
];

export function getOesdB1PrepModelTestById(id: OesdB1PrepTestId): OesdB1PrepModelTest {
  return (
    OESD_B1_PREP_MODEL_TESTS.find((item) => item.id === id) ?? OESD_B1_PREP_MODEL_TESTS[0]
  );
}
