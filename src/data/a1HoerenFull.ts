import type { HoerenExercise } from '../types/exam';

export const A1_HOEREN_FULL: HoerenExercise[] = [
  // ==========================================
  // A1 HÖREN TEIL 1 (Globalverstehen · je 5 Ansagen & 5 Fragen)
  // ==========================================
  {
    id: 'a1-hoeren-t1-1',
    level: 'A1',
    category: 'hoeren',
    part: 1,
    title: 'Teil 1 · Alltag & Einkaufen',
    partLabel: 'Hören A1 · Teil 1 · Globalverstehen',
    instructions:
      'Sie hören fünf kurze Alltagstexte und Gespräche. Sie hören jeden Text einmal. Entscheiden Sie: Richtig oder Falsch?',
    transcript: [
      {
        speaker: 'Kundin (Bäckerei)',
        line: 'Guten Morgen! Ich möchte bitte drei Brötchen und ein kleines Vollkornbrot. Was kostet das zusammen?',
      },
      {
        speaker: 'Verkäufer (Bäckerei)',
        line: 'Guten Morgen! Drei Brötchen und ein Brot kosten zusammen genau vier Euro zwanzig.',
      },
      {
        speaker: 'Ansage (Supermarkt)',
        line: 'Liebe Kundinnen und Kunden! Heute haben wir frische Äpfel im Angebot: Ein Kilo kostet nur einen Euro neunundneunzig.',
      },
      {
        speaker: 'Frau Meyer (Sprachschule)',
        line: 'Hallo Paul! Unser Deutschkurs beginnt heute nicht um neun Uhr, sondern erst um neun Uhr dreißig.',
      },
      {
        speaker: 'Kellner (Café)',
        line: 'Möchten Sie noch etwas trinken? Heute haben wir leider keinen Orangensaft mehr, aber frischen Apfelsaft.',
      },
    ],
    statements: [
      {
        number: 1,
        text: 'Die Kundin kauft drei Brötchen und ein großes Brot.',
        correct: 'falsch',
        explanation: 'Sie kauft drei Brötchen und ein kleines Vollkornbrot.',
        segmentIndex: 0,
      },
      {
        number: 2,
        text: 'Die Backwaren kosten zusammen 4,20 Euro.',
        correct: 'richtig',
        explanation: 'Der Verkäufer nennt den Gesamtpreis von vier Euro zwanzig.',
        segmentIndex: 1,
      },
      {
        number: 3,
        text: 'Im Supermarkt gibt es heute ein günstiges Angebot für Äpfel.',
        correct: 'richtig',
        explanation: 'Ein Kilo Äpfel kostet heute 1,99 Euro im Angebot.',
        segmentIndex: 2,
      },
      {
        number: 4,
        text: 'Der Deutschkurs beginnt heute schon um 8:30 Uhr.',
        correct: 'falsch',
        explanation: 'Der Kurs beginnt heute erst um 9:30 Uhr.',
        segmentIndex: 3,
      },
      {
        number: 5,
        text: 'Im Café gibt es heute frischen Apfelsaft.',
        correct: 'richtig',
        explanation: 'Orangensaft ist aus, aber es gibt frischen Apfelsaft.',
        segmentIndex: 4,
      },
    ],
  },
  {
    id: 'a1-hoeren-t1-2',
    level: 'A1',
    category: 'hoeren',
    part: 1,
    title: 'Teil 1 · Freizeit & Termine',
    partLabel: 'Hören A1 · Teil 1 · Globalverstehen',
    instructions:
      'Sie hören fünf kurze Gespräche und Nachrichten über Freizeit und Termine. Entscheiden Sie: Richtig oder Falsch?',
    transcript: [
      {
        speaker: 'Tom',
        line: 'Hallo Lena! Gehen wir am Samstag zusammen ins Kino? Der neue Film läuft um 19 Uhr im Zentrum.',
      },
      {
        speaker: 'Arztpraxis Dr. Weber',
        line: 'Guten Tag, hier spricht die Praxis Dr. Weber. Ihr Termin am Dienstag um 10 Uhr ist bestätigt. Bitte bringen Sie Ihre Versichertenkarte mit.',
      },
      {
        speaker: 'Schwimmbad-Info',
        line: 'Willkommen im Stadtbad! Das Schwimmbad ist montags bis samstags von 7 bis 21 Uhr geöffnet. Am Sonntag schließen wir um 18 Uhr.',
      },
      {
        speaker: 'Mitarbeiterin (Museum)',
        line: 'Die Eintrittskarte für Erwachsene kostet acht Euro. Kinder und Jugendliche unter 16 Jahren zahlen keinen Eintritt.',
      },
      {
        speaker: 'Lisa',
        line: 'Entschuldigung, ich komme heute zehn Minuten später zum Treffen. Die Straßenbahn steht im Stau.',
      },
    ],
    statements: [
      {
        number: 1,
        text: 'Tom möchte am Samstagabend ins Kino gehen.',
        correct: 'richtig',
        explanation: 'Er fragt nach dem Film am Samstag um 19 Uhr.',
        segmentIndex: 0,
      },
      {
        number: 2,
        text: 'Der Patient soll beim Arzttermin seine Versichertenkarte mitbringen.',
        correct: 'richtig',
        explanation: 'Die Praxis bittet um die Versichertenkarte.',
        segmentIndex: 1,
      },
      {
        number: 3,
        text: 'Das Stadtbad ist am Sonntag geschlossen.',
        correct: 'falsch',
        explanation: 'Am Sonntag ist das Bad geöffnet und schließt um 18 Uhr.',
        segmentIndex: 2,
      },
      {
        number: 4,
        text: 'Kinder unter 16 Jahren müssen im Museum vier Euro zahlen.',
        correct: 'falsch',
        explanation: 'Kinder und Jugendliche unter 16 Jahren zahlen keinen Eintritt.',
        segmentIndex: 3,
      },
      {
        number: 5,
        text: 'Lisa verspätet sich wegen der Straßenbahn.',
        correct: 'richtig',
        explanation: 'Die Straßenbahn steht im Stau, daher kommt sie zehn Minuten später.',
        segmentIndex: 4,
      },
    ],
  },
  {
    id: 'a1-hoeren-t1-3',
    level: 'A1',
    category: 'hoeren',
    part: 1,
    title: 'Teil 1 · Restaurant & Hotel',
    partLabel: 'Hören A1 · Teil 1 · Globalverstehen',
    instructions:
      'Sie hören fünf kurze Informationen aus Hotels und Restaurants. Entscheiden Sie: Richtig oder Falsch?',
    transcript: [
      {
        speaker: 'Rezeption (Hotel Sonne)',
        line: 'Guten Tag! Ihr Einzelzimmer liegt im zweiten Stock. Das Frühstück servieren wir jeden Morgen von 7 bis 10 Uhr im Erdgeschoss.',
      },
      {
        speaker: 'Kellner (Pizzeria)',
        line: 'Möchten Sie drinnen sitzen oder lieber auf der Terrasse? Auf der Terrasse ist noch ein schöner Tisch frei.',
      },
      {
        speaker: 'Rezeptionistin (Hotel Park)',
        line: 'Das WLAN ist im ganzen Haus kostenlos. Das Passwort steht auf Ihrer Zimmerkarte.',
      },
      {
        speaker: 'Koch (Kantine)',
        line: 'Heute gibt es Gemüsesuppe mit Brot für fünf Euro. Fisch haben wir heute leider nicht auf der Speisekarte.',
      },
      {
        speaker: 'Gast (Café)',
        line: 'Entschuldigung, ich möchte gern mit Karte bezahlen. Geht das bei Ihnen?',
      },
    ],
    statements: [
      {
        number: 1,
        text: 'Im Hotel Sonne gibt es Frühstück ab 7 Uhr.',
        correct: 'richtig',
        explanation: 'Das Frühstück wird von 7 bis 10 Uhr serviert.',
        segmentIndex: 0,
      },
      {
        number: 2,
        text: 'Auf der Terrasse gibt es keinen freien Tisch mehr.',
        correct: 'falsch',
        explanation: 'Auf der Terrasse ist noch ein schöner Tisch frei.',
        segmentIndex: 1,
      },
      {
        number: 3,
        text: 'Für das WLAN im Hotel Park müssen Gäste extra bezahlen.',
        correct: 'falsch',
        explanation: 'Das WLAN ist im ganzen Haus kostenlos.',
        segmentIndex: 2,
      },
      {
        number: 4,
        text: 'In der Kantine gibt es heute kein Fischgericht.',
        correct: 'richtig',
        explanation: 'Der Koch sagt, dass es heute keinen Fisch auf der Speisekarte gibt.',
        segmentIndex: 3,
      },
      {
        number: 5,
        text: 'Der Gast im Café möchte bar bezahlen.',
        correct: 'falsch',
        explanation: 'Der Gast fragt ausdrücklich nach Kartenzahlung.',
        segmentIndex: 4,
      },
    ],
  },
  {
    id: 'a1-hoeren-t1-extra',
    level: 'A1',
    category: 'hoeren',
    part: 1,
    isExtra: true,
    title: 'Extraübung Teil 1 · Unterwegs in der Stadt',
    partLabel: 'Hören A1 · Extraübung · Teil 1',
    instructions:
      'Zusätzliche A1-Übung: Sie hören fünf kurze Hinweise aus der Stadt. Entscheiden Sie: Richtig oder Falsch?',
    transcript: [
      {
        speaker: 'Busfahrer',
        line: 'Nächster Halt: Hauptbahnhof. Bitte alle aussteigen! Dieser Bus fährt nicht weiter.',
      },
      {
        speaker: 'Bibliothek',
        line: 'Liebe Besucherinnen und Besucher, die Bibliothek schließt in fünfzehn Minuten um 19 Uhr.',
      },
      {
        speaker: 'Apotheke',
        line: 'Die Tabletten nehmen Sie bitte zweimal am Tag nach dem Essen mit einem Glas Wasser.',
      },
      {
        speaker: 'Postfiliale',
        line: 'Ihr Paket liegt ab morgen früh um neun Uhr in unserer Filiale am Marktplatz bereit.',
      },
      {
        speaker: 'Passant',
        line: 'Gehen Sie hier einfach geradeaus und dann die zweite Straße links. Dort sehen Sie sofort den Bahnhof.',
      },
    ],
    statements: [
      {
        number: 1,
        text: 'Der Bus fährt nach dem Hauptbahnhof noch weiter zum Flughafen.',
        correct: 'falsch',
        explanation: 'Am Hauptbahnhof müssen alle aussteigen, der Bus fährt nicht weiter.',
        segmentIndex: 0,
      },
      {
        number: 2,
        text: 'Die Bibliothek schließt um 19 Uhr.',
        correct: 'richtig',
        explanation: 'Die Ansage kündigt die Schließung um 19 Uhr an.',
        segmentIndex: 1,
      },
      {
        number: 3,
        text: 'Man soll die Tabletten vor dem Essen einnehmen.',
        correct: 'falsch',
        explanation: 'Die Tabletten sollen nach dem Essen eingenommen werden.',
        segmentIndex: 2,
      },
      {
        number: 4,
        text: 'Das Paket kann man ab morgen früh abholen.',
        correct: 'richtig',
        explanation: 'Ab morgen früh um 9 Uhr liegt es am Marktplatz bereit.',
        segmentIndex: 3,
      },
      {
        number: 5,
        text: 'Zum Bahnhof geht man zuerst geradeaus und dann die zweite Straße links.',
        correct: 'richtig',
        explanation: 'Der Passant beschreibt genau diesen Weg.',
        segmentIndex: 4,
      },
    ],
  },

  // ==========================================
  // A1 HÖREN TEIL 2 (Durchsagen & kurze Informationen · je 10 Aussagen)
  // ==========================================
  {
    id: 'a1-hoeren-t2-1',
    level: 'A1',
    category: 'hoeren',
    part: 2,
    title: 'Teil 2 · Durchsagen am Bahnhof',
    partLabel: 'Hören A1 · Teil 2 · Detailverstehen',
    instructions:
      'Sie hören kurze Durchsagen am Bahnhof und im Zug. Entscheiden Sie bei jeder Aussage: Richtig oder Falsch?',
    transcript: [
      {
        speaker: 'Durchsage 1',
        line: 'Achtung auf Gleis 3: Der Intercity nach Frankfurt hat heute ungefähr zehn Minuten Verspätung. Wir bitten um Entschuldigung.',
      },
      {
        speaker: 'Durchsage 2',
        line: 'Der Regionalzug nach Augsburg fährt heute nicht von Gleis 5, sondern von Gleis 8.',
      },
      {
        speaker: 'Durchsage 3',
        line: 'Liebe Fahrgäste, im Wagen 4 befindet sich unser Bordbistro. Dort bekommen Sie warme Getränke und kleine Snacks.',
      },
      {
        speaker: 'Durchsage 4',
        line: 'Nächster Halt: München Ost. Fahrgäste zum Flughafen steigen bitte hier in die S-Bahn Linie 8 um.',
      },
      {
        speaker: 'Durchsage 5',
        line: 'Das Reisezentrum am Bahnhof hat heute von 6 bis 20 Uhr geöffnet. Fahrkarten gibt es auch am Automaten.',
      },
    ],
    statements: [
      {
        number: 1,
        text: 'Der Intercity nach Frankfurt fährt auf Gleis 3.',
        correct: 'richtig',
        explanation: 'Die Durchsage richtet sich an Reisende auf Gleis 3.',
        segmentIndex: 0,
      },
      {
        number: 2,
        text: 'Der Zug nach Frankfurt ist heute eine Stunde zu spät.',
        correct: 'falsch',
        explanation: 'Die Verspätung beträgt nur ungefähr zehn Minuten.',
        segmentIndex: 0,
      },
      {
        number: 3,
        text: 'Der Regionalzug nach Augsburg fährt heute von Gleis 8.',
        correct: 'richtig',
        explanation: 'Er fährt abweichend von Gleis 8 statt Gleis 5.',
        segmentIndex: 1,
      },
      {
        number: 4,
        text: 'Gleis 5 ist heute das richtige Gleis für den Zug nach Augsburg.',
        correct: 'falsch',
        explanation: 'Der Zug fährt heute von Gleis 8.',
        segmentIndex: 1,
      },
      {
        number: 5,
        text: 'Das Bordbistro ist im Wagen 4.',
        correct: 'richtig',
        explanation: 'Im Wagen 4 befindet sich das Bordbistro.',
        segmentIndex: 2,
      },
      {
        number: 6,
        text: 'Im Bordbistro gibt es nur kalte Getränke.',
        correct: 'falsch',
        explanation: 'Dort gibt es warme Getränke und kleine Snacks.',
        segmentIndex: 2,
      },
      {
        number: 7,
        text: 'In München Ost kann man in die S-Bahn zum Flughafen umsteigen.',
        correct: 'richtig',
        explanation: 'Die S-Bahn Linie 8 fährt ab München Ost zum Flughafen.',
        segmentIndex: 3,
      },
      {
        number: 8,
        text: 'Zum Flughafen nimmt man die U-Bahn Linie 8.',
        correct: 'falsch',
        explanation: 'Man nimmt die S-Bahn Linie 8.',
        segmentIndex: 3,
      },
      {
        number: 9,
        text: 'Das Reisezentrum schließt heute um 20 Uhr.',
        correct: 'richtig',
        explanation: 'Öffnungszeiten sind von 6 bis 20 Uhr.',
        segmentIndex: 4,
      },
      {
        number: 10,
        text: 'Man kann Fahrkarten nur im Reisezentrum kaufen.',
        correct: 'falsch',
        explanation: 'Fahrkarten gibt es auch am Automaten.',
        segmentIndex: 4,
      },
    ],
  },
  {
    id: 'a1-hoeren-t2-2',
    level: 'A1',
    category: 'hoeren',
    part: 2,
    title: 'Teil 2 · Sprachschule & Alltag',
    partLabel: 'Hören A1 · Teil 2 · Detailverstehen',
    instructions:
      'Sie hören kurze Informationen aus einer Sprachschule. Entscheiden Sie: Richtig oder Falsch?',
    transcript: [
      {
        speaker: 'Sekretariat',
        line: 'Guten Morgen! Unser Büro ist montags bis donnerstags von 8 bis 16 Uhr geöffnet. Am Freitag schließen wir bereits um 13 Uhr.',
      },
      {
        speaker: 'Kursleiterin',
        line: 'Der A1-Abendkurs findet immer dienstags und donnerstags von 18 bis 20 Uhr in Raum 102 statt.',
      },
      {
        speaker: 'Hausmeister',
        line: 'Im zweiten Stock gibt es eine kleine Küche. Kaffee und Tee sind für alle Kursteilnehmer kostenlos.',
      },
      {
        speaker: 'Prüfungsamt',
        line: 'Die nächste A1-Prüfung findet am 15. Mai statt. Bitte melden Sie sich bis spätestens 1. Mai an.',
      },
      {
        speaker: 'Bibliothekarin',
        line: 'Sie können in unserer Mediathek gern einfache Bücher und Hör-CDs für vier Wochen ausleihen.',
      },
    ],
    statements: [
      {
        number: 1,
        text: 'Das Sekretariat ist am Dienstag bis 16 Uhr geöffnet.',
        correct: 'richtig',
        explanation: 'Montags bis donnerstags ist von 8 bis 16 Uhr offen.',
        segmentIndex: 0,
      },
      {
        number: 2,
        text: 'Am Freitag arbeitet das Sekretariat auch bis 16 Uhr.',
        correct: 'falsch',
        explanation: 'Am Freitag schließt das Büro bereits um 13 Uhr.',
        segmentIndex: 0,
      },
      {
        number: 3,
        text: 'Der A1-Abendkurs läuft zweimal pro Woche.',
        correct: 'richtig',
        explanation: 'Er findet dienstags und donnerstags statt.',
        segmentIndex: 1,
      },
      {
        number: 4,
        text: 'Der A1-Abendkurs dauert am Abend drei Stunden.',
        correct: 'falsch',
        explanation: 'Von 18 bis 20 Uhr sind zwei Stunden.',
        segmentIndex: 1,
      },
      {
        number: 5,
        text: 'Kaffee und Tee kosten im zweiten Stock einen Euro.',
        correct: 'falsch',
        explanation: 'Kaffee und Tee sind kostenlos.',
        segmentIndex: 2,
      },
      {
        number: 6,
        text: 'Die Küche befindet sich im zweiten Stock.',
        correct: 'richtig',
        explanation: 'Der Hausmeister nennt den zweiten Stock.',
        segmentIndex: 2,
      },
      {
        number: 7,
        text: 'Die nächste A1-Prüfung ist im Mai.',
        correct: 'richtig',
        explanation: 'Der Prüfungstermin ist der 15. Mai.',
        segmentIndex: 3,
      },
      {
        number: 8,
        text: 'Man kann sich bis zum 14. Mai für die Prüfung anmelden.',
        correct: 'falsch',
        explanation: 'Anmeldeschluss ist spätestens der 1. Mai.',
        segmentIndex: 3,
      },
      {
        number: 9,
        text: 'In der Mediathek gibt es einfache Bücher zum Ausleihen.',
        correct: 'richtig',
        explanation: 'Man kann dort einfache Bücher und Hör-CDs ausleihen.',
        segmentIndex: 4,
      },
      {
        number: 10,
        text: 'Die Ausleihfrist in der Mediathek beträgt nur eine Woche.',
        correct: 'falsch',
        explanation: 'Die Ausleihfrist beträgt vier Wochen.',
        segmentIndex: 4,
      },
    ],
  },
  {
    id: 'a1-hoeren-t2-3',
    level: 'A1',
    category: 'hoeren',
    part: 2,
    title: 'Teil 2 · Kaufhaus & Supermarkt',
    partLabel: 'Hören A1 · Teil 2 · Detailverstehen',
    instructions:
      'Sie hören Durchsagen in einem großen Kaufhaus. Entscheiden Sie: Richtig oder Falsch?',
    transcript: [
      {
        speaker: 'Durchsage 1',
        line: 'Herzlich willkommen im Kaufhaus Zentrum! Im Erdgeschoss finden Sie heute Kosmetik, Taschen und Schuhe.',
      },
      {
        speaker: 'Durchsage 2',
        line: 'Im dritten Stock erwartet Sie unsere große Sportabteilung mit zwanzig Prozent Rabatt auf alle Laufschuhe.',
      },
      {
        speaker: 'Durchsage 3',
        line: 'Unser Kundenrestaurant im vierten Stock bietet heute ein warmes Mittagsmenü mit Suppe für sieben Euro fünfzig.',
      },
      {
        speaker: 'Durchsage 4',
        line: 'Bitte beachten Sie: Der Aufzug neben dem Nordausgang wird heute gewartet. Nutzen Sie bitte die Rolltreppe.',
      },
      {
        speaker: 'Durchsage 5',
        line: 'An der Information im Erdgeschoss können Sie gekaufte Geschenke kostenlos einpacken lassen.',
      },
    ],
    statements: [
      {
        number: 1,
        text: 'Schuhe findet man im Erdgeschoss.',
        correct: 'richtig',
        explanation: 'Im Erdgeschoss gibt es Kosmetik, Taschen und Schuhe.',
        segmentIndex: 0,
      },
      {
        number: 2,
        text: 'Taschen verkauft das Kaufhaus im zweiten Stock.',
        correct: 'falsch',
        explanation: 'Taschen liegen im Erdgeschoss.',
        segmentIndex: 0,
      },
      {
        number: 3,
        text: 'Auf Laufschuhe gibt es 20 Prozent Rabatt.',
        correct: 'richtig',
        explanation: 'In der Sportabteilung kosten Laufschuhe 20 % weniger.',
        segmentIndex: 1,
      },
      {
        number: 4,
        text: 'Die Sportabteilung ist im ersten Stock.',
        correct: 'falsch',
        explanation: 'Sie befindet sich im dritten Stock.',
        segmentIndex: 1,
      },
      {
        number: 5,
        text: 'Das Mittagsmenü im Restaurant kostet 7,50 Euro.',
        correct: 'richtig',
        explanation: 'Der Preis beträgt sieben Euro fünfzig.',
        segmentIndex: 2,
      },
      {
        number: 6,
        text: 'Das Kundenrestaurant liegt im Keller.',
        correct: 'falsch',
        explanation: 'Das Restaurant befindet sich im vierten Stock.',
        segmentIndex: 2,
      },
      {
        number: 7,
        text: 'Der Aufzug am Nordausgang funktioniert heute normal.',
        correct: 'falsch',
        explanation: 'Er wird heute gewartet; Kunden sollen die Rolltreppe nehmen.',
        segmentIndex: 3,
      },
      {
        number: 8,
        text: 'Man kann die Rolltreppe nutzen.',
        correct: 'richtig',
        explanation: 'Die Durchsage verweist auf die Rolltreppe.',
        segmentIndex: 3,
      },
      {
        number: 9,
        text: 'Geschenke werden an der Information eingepackt.',
        correct: 'richtig',
        explanation: 'Dieser Service befindet sich an der Information im Erdgeschoss.',
        segmentIndex: 4,
      },
      {
        number: 10,
        text: 'Das Einpacken von Geschenken kostet zwei Euro.',
        correct: 'falsch',
        explanation: 'Dieser Service ist kostenlos.',
        segmentIndex: 4,
      },
    ],
  },

  // ==========================================
  // A1 HÖREN TEIL 3 (Telefonansagen · je 5 Fragen)
  // ==========================================
  {
    id: 'a1-hoeren-t3-1',
    level: 'A1',
    category: 'hoeren',
    part: 3,
    title: 'Teil 3 · Anrufbeantworter zu Hause',
    partLabel: 'Hören A1 · Teil 3 · Selektives Verstehen',
    instructions:
      'Sie hören fünf Nachrichten auf dem Anrufbeantworter. Entscheiden Sie: Richtig oder Falsch?',
    transcript: [
      {
        speaker: 'Nachricht 1 (Mama)',
        line: 'Hallo mein Kind, hier ist Mama. Ich komme am Sonntag gegen 14 Uhr vorbei und bringe einen Erdbeerkuchen mit.',
      },
      {
        speaker: 'Nachricht 2 (Peter)',
        line: 'Hi! Hier ist Peter. Können wir unser Fußballspiel am Freitag auf 17 Uhr verschieben? Um 16 Uhr habe ich noch einen Termin.',
      },
      {
        speaker: 'Nachricht 3 (Zahnarzt)',
        line: 'Guten Tag, Praxis Dr. Sommer. Frau Dr. Sommer ist heute krank. Wir müssen Ihren Termin leider auf nächste Woche verschieben.',
      },
      {
        speaker: 'Nachricht 4 (Möbelhaus)',
        line: 'Guten Tag, hier spricht das Möbelhaus Blau. Ihr neues Sofa wird am Donnerstag zwischen 9 und 12 Uhr geliefert.',
      },
      {
        speaker: 'Nachricht 5 (Sara)',
        line: 'Hallo! Ich bin heute Abend bei meinen Eltern. Wollen wir morgen früh um 9 Uhr zusammen frühstücken?',
      },
    ],
    statements: [
      {
        number: 1,
        text: 'Die Mutter kommt am Sonntag und bringt Kuchen mit.',
        correct: 'richtig',
        explanation: 'Sie kommt gegen 14 Uhr mit einem Erdbeerkuchen.',
        segmentIndex: 0,
      },
      {
        number: 2,
        text: 'Peter möchte schon um 15 Uhr Fußball spielen.',
        correct: 'falsch',
        explanation: 'Er möchte das Spiel auf 17 Uhr verschieben.',
        segmentIndex: 1,
      },
      {
        number: 3,
        text: 'Der Zahnarzttermin findet heute wie geplant statt.',
        correct: 'falsch',
        explanation: 'Frau Dr. Sommer ist krank, der Termin wird verschoben.',
        segmentIndex: 2,
      },
      {
        number: 4,
        text: 'Das neue Sofa kommt am Donnerstagvormittag.',
        correct: 'richtig',
        explanation: 'Lieferung ist am Donnerstag zwischen 9 und 12 Uhr.',
        segmentIndex: 3,
      },
      {
        number: 5,
        text: 'Sara möchte morgen früh zusammen frühstücken.',
        correct: 'richtig',
        explanation: 'Sie schlägt vor, morgen früh um 9 Uhr zu frühstücken.',
        segmentIndex: 4,
      },
    ],
  },
  {
    id: 'a1-hoeren-t3-2',
    level: 'A1',
    category: 'hoeren',
    part: 3,
    title: 'Teil 3 · Verabredung am Telefon',
    partLabel: 'Hören A1 · Teil 3 · Selektives Verstehen',
    instructions:
      'Sie hören fünf kurze Telefonansagen von Freunden und Kollegen. Entscheiden Sie: Richtig oder Falsch?',
    transcript: [
      {
        speaker: 'Nachricht 1 (Lukas)',
        line: 'Hallo! Ich stehe schon vor dem Kino und habe die Eintrittskarten gekauft. Wir sitzen in Reihe 7.',
      },
      {
        speaker: 'Nachricht 2 (Nina)',
        line: 'Hi, hier ist Nina! Vergiss bitte deine Regenjacke nicht, im Radio haben sie für heute Nachmittag Regen gemeldet.',
      },
      {
        speaker: 'Nachricht 3 (Chef Herr Klein)',
        line: 'Guten Morgen! Unser Teamtreffen findet heute nicht im großen Saal, sondern in meinem Büro statt.',
      },
      {
        speaker: 'Nachricht 4 (Bruder Max)',
        line: 'Hey! Ich fahre gleich mit dem Auto zum Supermarkt. Brauchst du noch Milch oder Käse?',
      },
      {
        speaker: 'Nachricht 5 (Werkstatt)',
        line: 'Guten Tag, Autohaus Berg. Ihr Fahrrad ist repariert! Sie können es heute bis 18 Uhr abholen. Es kostet 25 Euro.',
      },
    ],
    statements: [
      {
        number: 1,
        text: 'Lukas hat die Kinokarten bereits gekauft.',
        correct: 'richtig',
        explanation: 'Er steht vor dem Kino und hat die Karten schon.',
        segmentIndex: 0,
      },
      {
        number: 2,
        text: 'Am Nachmittag soll heute die Sonne scheinen.',
        correct: 'falsch',
        explanation: 'Im Radio wurde Regen für den Nachmittag gemeldet.',
        segmentIndex: 1,
      },
      {
        number: 3,
        text: 'Das Teamtreffen findet im Büro von Herrn Klein statt.',
        correct: 'richtig',
        explanation: 'Nicht im großen Saal, sondern in seinem Büro.',
        segmentIndex: 2,
      },
      {
        number: 4,
        text: 'Max geht zu Fuß zum Bäcker.',
        correct: 'falsch',
        explanation: 'Er fährt mit dem Auto zum Supermarkt.',
        segmentIndex: 3,
      },
      {
        number: 5,
        text: 'Die Reparatur kostet 25 Euro.',
        correct: 'richtig',
        explanation: 'Die Werkstatt nennt genau 25 Euro.',
        segmentIndex: 4,
      },
    ],
  },
  {
    id: 'a1-hoeren-t3-3',
    level: 'A1',
    category: 'hoeren',
    part: 3,
    title: 'Teil 3 · Service & Auskunft',
    partLabel: 'Hören A1 · Teil 3 · Selektives Verstehen',
    instructions:
      'Sie hören fünf automatische Telefonansagen von Büros und Geschäften. Entscheiden Sie: Richtig oder Falsch?',
    transcript: [
      {
        speaker: 'Bürgerbüro',
        line: 'Willkommen beim Bürgerbüro! Am Mittwoch ist unser Büro nur nachmittags von 13 bis 17 Uhr geöffnet.',
      },
      {
        speaker: 'Musikschule',
        line: 'Guten Tag, Musikschule Klang. Während der Schulferien findet kein Unterricht statt. Ab Montag sind wir wieder da.',
      },
      {
        speaker: 'Tierarzt',
        line: 'Praxis für Tiere Dr. Wolf: Die Sprechstunde für Hunde und Katzen beginnt täglich um 15 Uhr.',
      },
      {
        speaker: 'Reisebüro',
        line: 'Reisebüro Fernweh: Alle Mitarbeiter sprechen gerade mit Kunden. Bitte rufen Sie in zehn Minuten noch einmal an.',
      },
      {
        speaker: 'Pizzeria Roma',
        line: 'Pizzeria Roma, guten Abend! Wir liefern heute wegen des schlechten Wetters leider nicht, aber Sie können Ihre Pizza gern abholen.',
      },
    ],
    statements: [
      {
        number: 1,
        text: 'Am Mittwochvormittag ist das Bürgerbüro geschlossen.',
        correct: 'richtig',
        explanation: 'Mittwochs ist nur nachmittags von 13 bis 17 Uhr offen.',
        segmentIndex: 0,
      },
      {
        number: 2,
        text: 'In den Schulferien gibt es Unterricht in der Musikschule.',
        correct: 'falsch',
        explanation: 'Während der Schulferien findet kein Unterricht statt.',
        segmentIndex: 1,
      },
      {
        number: 3,
        text: 'Die Tierarztpraxis öffnet jeden Tag um 15 Uhr für Tiere.',
        correct: 'richtig',
        explanation: 'Die Sprechstunde beginnt täglich um 15 Uhr.',
        segmentIndex: 2,
      },
      {
        number: 4,
        text: 'Im Reisebüro kann man sofort mit einem Mitarbeiter sprechen.',
        correct: 'falsch',
        explanation: 'Alle Mitarbeiter sind im Gespräch; man soll in 10 Minuten anrufen.',
        segmentIndex: 3,
      },
      {
        number: 5,
        text: 'Die Pizzeria Roma liefert heute Pizza nach Hause.',
        correct: 'falsch',
        explanation: 'Heute gibt es keine Lieferung, nur Abholung.',
        segmentIndex: 4,
      },
    ],
  },
];
