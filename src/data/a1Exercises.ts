import type { Exercise } from '../types/exam';
import {
  makeLesen1,
  makeLesen2,
  makeLesen3,
  makeSb1,
  makeSb2,
} from './levelExerciseHelpers';

export const A1_EXERCISES: Exercise[] = [
  // ==========================================
  // A1 LESEN TEIL 1
  // ==========================================
  makeLesen1('A1', 'a1-lesen1-alltag', 'Alltag in der Stadt', {
    texts: [
      {
        content:
          'Die Bäckerei „Goldkorn“ am Marktplatz öffnet ab Montag schon um 6:00 Uhr. Jeden Morgen gibt es frische Brötchen, Croissants und warmen Kaffee zum Mitnehmen. Am Sonntag bleibt das Geschäft bis 12:00 Uhr geöffnet.',
        correct: 'Frühstück und frisches Brot am Marktplatz',
        explanation: 'Text 1 beschreibt die neuen Öffnungszeiten und das Angebot der Bäckerei am Marktplatz.',
      },
      {
        content:
          'In der Stadtbibliothek können Sie kostenlos Bücher, Zeitschriften und CDs ausleihen. Für Kinder gibt es jeden Mittwochnachmittag um 15:30 Uhr eine Vorlesestunde im ersten Stock. Bitte bringen Sie Ihren Ausweis mit.',
        correct: 'Bücher ausleihen und Geschichten für Kinder',
        explanation: 'Text 2 informiert über das Ausleihen von Medien und das Kinderprogramm in der Stadtbibliothek.',
      },
      {
        content:
          'Unser Hallenbad ist im Sommer renoviert worden und ab dieser Woche wieder für alle Gäste geöffnet. Das große Becken hat 28 Grad Wassertemperatur. Montags ist ab 18:00 Uhr nur Schwimmen für Erwachsene.',
        correct: 'Das Hallenbad ist wieder für Besucher offen',
        explanation: 'Text 3 berichtet über die Wiedereröffnung und die Temperaturen im Hallenbad.',
      },
      {
        content:
          'Die Sprachschule „Dialog“ startet nächste Woche neue Deutschkurse am Vormittag und am Abend. Ein Kurs dauert acht Wochen und kostet 180 Euro inklusive Lehrbuch. Die Anmeldung ist direkt im Büro möglich.',
        correct: 'Neue Deutschkurse beginnen nächste Woche',
        explanation: 'Text 4 nennt Starttermin, Preise und Anmeldung für neue Deutschkurse.',
      },
      {
        content:
          'Im Stadtpark gibt es am Samstag von 10:00 bis 16:00 Uhr ein großes Familienfest. Es gibt Musik, Spiele für Kinder und internationale Spezialitäten. Der Eintritt in den Park ist für alle Besucher frei.',
        correct: 'Musik und Spiele am Samstag im Stadtpark',
        explanation: 'Text 5 kündigt das kostenlose Familienfest im Stadtpark an.',
      },
    ],
    distractors: [
      'Neues Kino öffnet am Hauptbahnhof',
      'Fahrräder günstig im Internet kaufen',
      'Arztpraxis bleibt im August geschlossen',
      'Zug nach München fährt heute später',
      'Wetterbericht: Schnee im ganzen Land',
    ],
  }),
  makeLesen1('A1', 'a1-lesen1-reisen', 'Unterwegs & Verkehr', {
    texts: [
      {
        content:
          'Ab dem ersten Mai fährt die Buslinie 14 alle zehn Minuten vom Hauptbahnhof direkt ins Stadtzentrum. Am Wochenende fährt der letzte Bus erst um 1:00 Uhr nachts. Eine Einzelfahrt kostet zwei Euro fünfzig.',
        correct: 'Mehr Busse zwischen Bahnhof und Zentrum',
        explanation: 'Text 1 beschreibt den häufigeren Takt der Buslinie 14 ins Stadtzentrum.',
      },
      {
        content:
          'Am Flughafen Nord finden Reisende im Terminal B ein neues Informationsbüro. Mitarbeiter beantworten dort Fragen zu Flügen, Gepäck und Taxipreisen auf Deutsch, Englisch und Spanisch von 5:00 bis 23:00 Uhr.',
        correct: 'Hilfe für Reisende am Flughafen Nord',
        explanation: 'Text 2 stellt das neue Informationsbüro im Terminal B vor.',
      },
      {
        content:
          'Das kleine Hotel „Seeblick“ liegt nur fünf Minuten zu Fuß vom Bahnhof entfernt. Alle zwanzig Zimmer haben ein eigenes Bad, einen Balkon und kostenloses WLAN. Das Frühstück wird ab 6:30 Uhr serviert.',
        correct: 'Ruhiges Hotel in der Nähe des Bahnhofs',
        explanation: 'Text 3 beschreibt Lage und Ausstattung des Hotels Seeblick.',
      },
      {
        content:
          'Im Museum für Geschichte beginnt am Freitag eine neue Ausstellung über alte Züge und Autos. Besucher können über 40 historische Fahrzeuge sehen. Für Schulklassen ist der Besuch am Vormittag besonders günstig.',
        correct: 'Alte Autos und Züge im Museum ansehen',
        explanation: 'Text 4 informiert über eine Ausstellung historischer Fahrzeuge.',
      },
      {
        content:
          'Wer in der Stadt schnell unterwegs sein möchte, kann an zwanzig Stationen rote Leihfahrräder mieten. Die ersten dreißig Minuten kosten mit einer Stadtkarte nichts. Man kann das Rad an jeder Station zurückgeben.',
        correct: 'Fahrräder an vielen Stationen einfach ausleihen',
        explanation: 'Text 5 erklärt das System der roten Leihfahrräder in der Stadt.',
      },
    ],
    distractors: [
      'Flugtickets werden im Winter viel teurer',
      'Neue Brücke für Fußgänger gesperrt',
      'Kochkurs für Anfänger am Dienstagabend',
      'Großes Fußballspiel am Sonntag im Stadion',
      'Parkplatz vor dem Rathaus wird geschlossen',
    ],
  }),
  makeLesen1('A1', 'a1-lesen1-einkaufen', 'Einkaufen & Geschäfte', {
    texts: [
      {
        content:
          'Der große Supermarkt in der Lindenstraße hat jetzt längere Öffnungszeiten: Von Montag bis Samstag können Kunden von 7:00 bis 22:00 Uhr einkaufen. Parkplätze gibt es kostenlos direkt hinter dem Haus.',
        correct: 'Bis 22 Uhr im Supermarkt einkaufen',
        explanation: 'Text 1 informiert über die verlängerten Öffnungszeiten des Supermarkts.',
      },
      {
        content:
          'Die Buchhandlung „Lesezeichen“ verkauft jetzt auch schöne Postkarten, Kalender und Schreibhefte. Jeden Freitag gibt es zwanzig Prozent Rabatt auf alle Wörterbücher für Deutsch als Fremdsprache.',
        correct: 'Günstige Wörterbücher in der Buchhandlung',
        explanation: 'Text 2 beschreibt das Angebot und den Freitagsrabatt auf Wörterbücher.',
      },
      {
        content:
          'Die Apotheke am Bahnhof hat in dieser Woche Notdienst in der Nacht. Wenn Sie abends oder nachts Medikamente brauchen, klingeln Sie bitte rechts neben der Tür. Unsere Mitarbeiter helfen Ihnen sofort.',
        correct: 'Medikamente auch in der Nacht bekommen',
        explanation: 'Text 3 weist auf den Nachtdienst der Apotheke hin.',
      },
      {
        content:
          'Jeden Dienstag und Freitag findet vor dem Rathaus der Wochenmarkt statt. Bauern aus der Region verkaufen dort frisches Gemüse, Obst, Käse und Blumen. Viele Kunden bringen ihre eigenen Taschen mit.',
        correct: 'Frisches Obst und Gemüse auf dem Wochenmarkt',
        explanation: 'Text 4 beschreibt den regionalen Wochenmarkt vor dem Rathaus.',
      },
      {
        content:
          'Im Modegeschäft „Sommer“ beginnt morgen der große Schlussverkauf. Winterjacken, Pullover und warme Schuhe sind bis zur Hälfte billiger. Das Angebot gilt, solange noch Ware im Geschäft ist.',
        correct: 'Warme Kleidung jetzt viel billiger kaufen',
        explanation: 'Text 5 wirbt für den Schlussverkauf bei Winterkleidung.',
      },
    ],
    distractors: [
      'Neues Café sucht freundliche Kellner',
      'Musikschule lädt zum Sommerkonzert ein',
      'Schwimmkurs für Kinder im Juli',
      'Postamt zieht in eine andere Straße um',
      'Kostenlose Stadtführung am Sonntagmorgen',
    ],
  }),
  makeLesen1(
    'A1',
    'a1-lesen1-extra-wohnen',
    'Extraübung: Zuhause & Nachbarschaft',
    {
      texts: [
        {
          content:
            'Liebe Hausbewohner! Am Mittwochvormittag zwischen 9:00 und 12:00 Uhr wird das Treppenhaus gereinigt. Bitte stellen Sie in dieser Zeit keine Schuhe, Taschen oder Kinderwagen vor Ihre Wohnungstür.',
          correct: 'Treppenhaus am Mittwoch bitte frei halten',
          explanation: 'Text 1 bittet die Bewohner wegen der Reinigung um einen freien Hausflur.',
        },
        {
          content:
            'Im Hof hinter unserem Wohnhaus gibt es jetzt zehn neue Fahrradständer mit einem Dach gegen Regen. Jeder Mieter kann sein Fahrrad dort sicher abschließen. Der Zugang ist über den Seiteneingang möglich.',
          correct: 'Neue überdachte Plätze für Fahrräder im Hof',
          explanation: 'Text 2 informiert über die neuen Fahrradständer im Hinterhof.',
        },
        {
          content:
            'Bitte denken Sie an unsere Ruhezeiten im Haus: Ab 22:00 Uhr am Abend bis 7:00 Uhr am Morgen soll es in allen Wohnungen ruhig sein. Wenn Sie eine Feier planen, informieren Sie bitte vorher Ihre Nachbarn.',
          correct: 'Ab 22 Uhr leise sein im Wohnhaus',
          explanation: 'Text 3 erinnert an die Nachtruhe ab 22 Uhr.',
        },
        {
          content:
            'Für unsere Nachbarschaft gibt es am Samstag einen kleinen Flohmarkt im Garten. Wer Bücher, Geschirr oder Kleidung verkaufen möchte, braucht keinen Stand zu bezahlen. Kaffee und Kuchen bringen die Nachbarn mit.',
          correct: 'Flohmarkt für Nachbarn am Samstag im Garten',
          explanation: 'Text 4 lädt zum kostenlosen Nachbarschafts-Flohmarkt ein.',
        },
        {
          content:
            'Ab nächstem Monat steht vor dem Haus eine neue blaue Tonne für Altpapier und Kartons. Bitte falten Sie große Kartons vorher klein, damit genug Platz für alle Hausbewohner bleibt.',
          correct: 'Neue blaue Tonne für Papier vor dem Haus',
          explanation: 'Text 5 erklärt die Nutzung der neuen Papiertonne.',
        },
      ],
      distractors: [
        'Miete im Stadtzentrum steigt im Sommer',
        'Möbelgeschäft liefert nur am Freitag',
        'Katze im zweiten Stock vermisst',
        'Neuer Spielplatz wird im Herbst gebaut',
        'Heizung bleibt im ganzen Haus kalt',
      ],
    },
    true
  ),

  // ==========================================
  // A1 LESEN TEIL 2
  // ==========================================
  makeLesen2(
    'A1',
    'a1-lesen2-mein-tag',
    'Ein Samstag in Berlin',
    'Wie Lukas und seine Schwester ihren freien Tag verbringen',
    [
      'Am Samstag muss Lukas nicht früh aufstehen, weil er am Wochenende nicht arbeitet. Er schläft bis neun Uhr und trinkt dann zuerst eine große Tasse Kaffee in seiner Küche. Zum Frühstück isst er zwei Brötchen mit Käse und Tomaten.',
      'Um elf Uhr trifft er seine Schwester Maria am Alexanderplatz. Das Wetter ist sonnig und warm, deshalb gehen die beiden eine Stunde im Park spazieren und sprechen über ihre Familie. Danach kaufen sie in einem kleinen Buchladen ein Geburtstagsgeschenk für ihre Mutter.',
      'Um dreizehn Uhr haben beide Hunger und essen in einem Restaurant eine warme Suppe und Salat. Am Nachmittag fährt Maria mit der U-Bahn nach Hause, und Lukas besucht seinen Freund Jonas. Am Abend schauen sie zusammen ein Fußballspiel im Fernsehen.',
    ],
    [
      {
        prompt: 'Warum schläft Lukas am Samstag bis neun Uhr?',
        options: [
          'Weil er am Samstag nicht arbeiten muss.',
          'Weil er krank ist und im Bett bleibt.',
          'Weil seine Küche noch nicht fertig ist.',
        ],
        correctIndex: 0,
        explanation: 'Im ersten Absatz steht: „weil er am Wochenende nicht arbeitet“.',
      },
      {
        prompt: 'Was isst Lukas zum Frühstück?',
        options: [
          'Einen Kuchen mit Obst',
          'Zwei Brötchen mit Käse und Tomaten',
          'Eine warme Gemüsesuppe',
        ],
        correctIndex: 1,
        explanation: 'Zum Frühstück isst er zwei Brötchen mit Käse und Tomaten.',
      },
      {
        prompt: 'Wo treffen sich Lukas und Maria um elf Uhr?',
        options: [
          'Vor dem Haus von Jonas',
          'In einem Restaurant',
          'Am Alexanderplatz',
        ],
        correctIndex: 2,
        explanation: 'Sie treffen sich um elf Uhr am Alexanderplatz.',
      },
      {
        prompt: 'Was kaufen sie im Buchladen?',
        options: [
          'Ein Geschenk für ihre Mutter',
          'Ein Deutschbuch für den Kurs',
          'Eine Karte für ein Fußballspiel',
        ],
        correctIndex: 0,
        explanation: 'Sie kaufen ein Geburtstagsgeschenk für ihre Mutter.',
      },
      {
        prompt: 'Was macht Lukas am Abend?',
        options: [
          'Er fährt mit der U-Bahn nach Hause.',
          'Er sieht mit Jonas ein Fußballspiel im Fernsehen.',
          'Er geht allein im Park spazieren.',
        ],
        correctIndex: 1,
        explanation: 'Am Abend schauen Lukas und Jonas ein Fußballspiel im Fernsehen.',
      },
    ]
  ),
  makeLesen2(
    'A1',
    'a1-lesen2-deutschkurs',
    'Unser Deutschkurs am Morgen',
    'Lernen in einer internationalen Gruppe',
    [
      'Seit drei Wochen besuche ich jeden Morgen von Montag bis Freitag einen Deutschkurs in München. Der Unterricht beginnt um halb neun und endet um zwölf Uhr. In unserer Klasse lernen vierzehn Teilnehmerinnen und Teilnehmer aus acht verschiedenen Ländern zusammen.',
      'Unsere Lehrerin heißt Frau Berger. Sie erklärt neue Wörter sehr langsam und deutlich, und wir sprechen oft in kleinen Gruppen miteinander. Um zehn Uhr machen wir zwanzig Minuten Pause. Dann trinken wir im Hof Tee oder essen zusammen Obst.',
      'Nach dem Unterricht gehe ich oft noch für eine Stunde in die Bibliothek und mache meine Hausaufgaben. Am Nachmittag arbeite ich in einer Bäckerei. Dort kann ich direkt mit den Kunden Deutsch sprechen und neue Wörter üben.',
    ],
    [
      {
        prompt: 'Wann findet der Deutschkurs statt?',
        options: [
          'Nur am Samstag und Sonntag',
          'Von Montag bis Freitag am Vormittag',
          'Jeden Abend von 18 bis 21 Uhr',
        ],
        correctIndex: 1,
        explanation: 'Der Kurs läuft von Montag bis Freitag von 8:30 bis 12:00 Uhr.',
      },
      {
        prompt: 'Wie viele Personen lernen in der Klasse?',
        options: ['Acht Personen', 'Zwölf Personen', 'Vierzehn Personen'],
        correctIndex: 2,
        explanation: 'In der Klasse lernen vierzehn Teilnehmerinnen und Teilnehmer.',
      },
      {
        prompt: 'Wie lange dauert die Pause um zehn Uhr?',
        options: ['Zwanzig Minuten', 'Eine halbe Stunde', 'Zehn Minuten'],
        correctIndex: 0,
        explanation: 'Um zehn Uhr macht die Gruppe zwanzig Minuten Pause.',
      },
      {
        prompt: 'Wo macht die erzählende Person oft ihre Hausaufgaben?',
        options: ['In der Bäckerei', 'Im Hof', 'In der Bibliothek'],
        correctIndex: 2,
        explanation: 'Nach dem Unterricht geht sie oft in die Bibliothek für die Hausaufgaben.',
      },
      {
        prompt: 'Warum hilft die Arbeit in der Bäckerei beim Deutschlernen?',
        options: [
          'Weil dort ein Fernseher steht',
          'Weil sie dort direkt mit Kunden Deutsch sprechen kann',
          'Weil Frau Berger dort arbeitet',
        ],
        correctIndex: 1,
        explanation: 'In der Bäckerei spricht sie mit Kunden Deutsch und übt neue Wörter.',
      },
    ]
  ),
  makeLesen2(
    'A1',
    'a1-lesen2-urlaub',
    'Ferien am Bodensee',
    'Fünf Tage Ruhe am Wasser',
    [
      'Im Juli sind meine Frau und ich für fünf Tage an den Bodensee gefahren. Wir haben den Zug genommen, weil die Fahrt von Stuttgart nur zwei Stunden dauert und man kein Auto braucht. Unser kleines Hotel lag direkt am Wasser.',
      'Jeden Morgen sind wir nach dem Frühstück mit unseren Fahrrädern durch kleine Dörfer gefahren. Mittags haben wir oft frischen Fisch in einem Gasthaus gegessen. Einmal hat es am Nachmittag stark geregnet, deshalb haben wir zwei Stunden in einem Museum verbracht.',
      'Am letzten Tag haben wir eine große Schiffsfahrt über den See gemacht und viele Fotos von den Bergen geschossen. Die fünf Tage waren ruhig und sehr schön. Nächstes Jahr möchten wir gern wieder im Sommer an den Bodensee fahren.',
    ],
    [
      {
        prompt: 'Wie lange war das Paar am Bodensee?',
        options: ['Zwei Tage', 'Fünf Tage', 'Zwei Wochen'],
        correctIndex: 1,
        explanation: 'Im ersten Satz steht: „für fünf Tage an den Bodensee gefahren“.',
      },
      {
        prompt: 'Wie sind sie an den Bodensee gereist?',
        options: ['Mit dem Zug', 'Mit dem eigenen Auto', 'Mit dem Flugzeug'],
        correctIndex: 0,
        explanation: 'Sie haben den Zug genommen.',
      },
      {
        prompt: 'Was haben sie jeden Morgen gemacht?',
        options: [
          'Sie haben lange geschlafen.',
          'Sie sind mit dem Fahrrad gefahren.',
          'Sie sind im See geschwommen.',
        ],
        correctIndex: 1,
        explanation: 'Jeden Morgen sind sie nach dem Frühstück Fahrrad gefahren.',
      },
      {
        prompt: 'Warum waren sie an einem Nachmittag im Museum?',
        options: [
          'Weil es stark geregnet hat.',
          'Weil der Eintritt kostenlos war.',
          'Weil ihre Fahrräder kaputt waren.',
        ],
        correctIndex: 0,
        explanation: 'Weil es stark geregnet hat, gingen sie ins Museum.',
      },
      {
        prompt: 'Was haben sie am letzten Tag gemacht?',
        options: [
          'Sie sind auf einen Berg geklettert.',
          'Sie haben Freunde in Stuttgart besucht.',
          'Sie haben eine Schiffsfahrt über den See gemacht.',
        ],
        correctIndex: 2,
        explanation: 'Am letzten Tag machten sie eine große Schiffsfahrt.',
      },
    ]
  ),
  makeLesen2(
    'A1',
    'a1-lesen2-extra-arzt',
    'Extraübung: Ein Termin beim Hausarzt',
    'Schnelle Hilfe bei Erkältung und Fieber',
    [
      'Seit gestern Abend hat Timur Halsschmerzen und leichtes Fieber. Deshalb ruft er am Montagmorgen gleich um acht Uhr in der Arztpraxis von Frau Dr. Kurz an. Die freundliche Mitarbeiterin am Telefon gibt ihm schon für zehn Uhr einen Termin.',
      'Um kurz vor zehn geht Timur zu Fuß zur Praxis, die nur zehn Minuten von seiner Wohnung entfernt ist. Im Wartezimmer sitzen noch drei andere Patienten. Timur zeigt an der Anmeldung seine Krankenkassenkarte und wartet ungefähr fünfzehn Minuten.',
      'Frau Dr. Kurz untersucht ihn genau und sagt, dass er eine Erkältung hat. Er soll drei Tage zu Hause bleiben, viel warmen Tee trinken und sich ausruhen. Mit dem Rezept geht Timur anschließend direkt in die Apotheke nebenan und kauft Halstabletten.',
    ],
    [
      {
        prompt: 'Warum ruft Timur am Montagmorgen beim Arzt an?',
        options: [
          'Er hat Halsschmerzen und leichtes Fieber.',
          'Er möchte einen Impfpass abholen.',
          'Er hat sich das Bein gebrochen.',
        ],
        correctIndex: 0,
        explanation: 'Seit gestern Abend hat er Halsschmerzen und leichtes Fieber.',
      },
      {
        prompt: 'Wann hat Timur seinen Termin?',
        options: ['Um 8:00 Uhr', 'Um 10:00 Uhr', 'Am Nachmittag'],
        correctIndex: 1,
        explanation: 'Die Mitarbeiterin gibt ihm für zehn Uhr einen Termin.',
      },
      {
        prompt: 'Wie kommt Timur zur Arztpraxis?',
        options: ['Mit dem Bus', 'Mit dem Taxi', 'Zu Fuß'],
        correctIndex: 2,
        explanation: 'Er geht zu Fuß zur Praxis.',
      },
      {
        prompt: 'Was muss Timur an der Anmeldung zeigen?',
        options: [
          'Seinen Reisepass',
          'Seine Krankenkassenkarte',
          'Einen Brief von seinem Chef',
        ],
        correctIndex: 1,
        explanation: 'Timur zeigt an der Anmeldung seine Krankenkassenkarte.',
      },
      {
        prompt: 'Was soll Timur laut Frau Dr. Kurz machen?',
        options: [
          'Viel Sport im Freien machen',
          'Morgen wieder zur Arbeit gehen',
          'Drei Tage zu Hause bleiben und Tee trinken',
        ],
        correctIndex: 2,
        explanation: 'Er soll drei Tage zu Hause bleiben, Tee trinken und sich ausruhen.',
      },
    ],
    true
  ),

  // ==========================================
  // A1 LESEN TEIL 3
  // ==========================================
  makeLesen3(
    'A1',
    'a1-lesen3-schilder',
    'Schilder & Öffnungszeiten im Alltag',
    [
      { key: 'A', headline: 'Bäckerei Hahn', body: 'Mo–Sa 6:00–18:00 Uhr, So 8:00–11:00 Uhr. Frische Brötchen und Kaffee.' },
      { key: 'B', headline: 'Stadtbibliothek Mitte', body: 'Di–Fr 10:00–19:00 Uhr, Sa 10:00–14:00 Uhr. Montags geschlossen.' },
      { key: 'C', headline: 'Post-Filiale Nord', body: 'Briefe und Pakete abgeben: Mo–Fr 8:30–17:30 Uhr, Sa 9:00–12:00 Uhr.' },
      { key: 'D', headline: 'Kinderarzt Dr. Stein', body: 'Sprechstunde Mo–Fr 8:00–12:00 Uhr und nachmittags nach Terminvereinbarung.' },
      { key: 'E', headline: 'Café Sonnenschein', body: 'Täglich Frühstück bis 12:00 Uhr. Hausgemachter Kuchen ab 13:00 Uhr.' },
      { key: 'F', headline: 'Parkhaus Zentrum', body: '24 Stunden geöffnet. Erste halbe Stunde kostenlos, jede weitere Stunde 1,50 Euro.' },
      { key: 'G', headline: 'Sportgeschäft Fit', body: 'Sportschuhe, Bälle und Jacken. Heute 20 % Rabatt auf alle Fahrräder.' },
      { key: 'H', headline: 'Apotheke am Ring', body: 'Mo–Fr 8:00–18:30 Uhr, Sa 9:00–13:00 Uhr. Medikamente und Beratung.' },
      { key: 'I', headline: 'Pizzeria Bella', body: 'Warme Küche 11:30–22:30 Uhr. Dienstag Ruhetag.' },
      { key: 'J', headline: 'Fundbüro Rathaus', body: 'Schlüssel oder Taschen verloren? Mo–Do 9:00–15:00 Uhr, Zimmer 14.' },
      { key: 'K', headline: 'Reisebüro Stern', body: 'Zug- und Flugreisen weltweit. Beratung Mo–Sa 9:30–18:00 Uhr.' },
      { key: 'L', headline: 'Kino Palast', body: 'Neue Filme täglich um 16:00, 18:30 und 21:00 Uhr. Kinotag am Mittwoch: 6 Euro.' },
    ],
    [
      { text: 'Sie möchten am Sonntagmorgen um 9 Uhr frische Brötchen kaufen.', correctAd: 'A', explanation: 'Anzeige A (Bäckerei Hahn) ist sonntags von 8 bis 11 Uhr offen.' },
      { text: 'Sie haben Ihren Hausschlüssel verloren und möchten fragen, ob ihn jemand gefunden hat.', correctAd: 'J', explanation: 'Anzeige J ist das Fundbüro im Rathaus für verlorene Schlüssel.' },
      { text: 'Sie möchten am Mittwochabend günstig ins Kino gehen.', correctAd: 'L', explanation: 'Anzeige L bietet mittwochs den Kinotag für 6 Euro.' },
      { text: 'Sie möchten am Montagnachmittag ein Buch in der Bibliothek ausleihen.', correctAd: 'X', explanation: 'Anzeige B sagt ausdrücklich: Montags geschlossen.' },
      { text: 'Sie wollen am Samstagvormittag ein Paket verschicken.', correctAd: 'C', explanation: 'Anzeige C (Post-Filiale) hat samstags von 9 bis 12 Uhr offen.' },
      { text: 'Ihr Auto soll zwei Stunden sicher in der Stadt parken.', correctAd: 'F', explanation: 'Anzeige F (Parkhaus Zentrum) ist 24 Stunden geöffnet.' },
      { text: 'Sie möchten ein neues Fahrrad billiger kaufen.', correctAd: 'G', explanation: 'Anzeige G bietet heute 20 % Rabatt auf Fahrräder.' },
      { text: 'Sie suchen eine Wohnung mit drei Zimmern zur Miete.', correctAd: 'X', explanation: 'Keine der Anzeigen bietet Wohnungen zur Miete an.' },
      { text: 'Sie möchten am Donnerstagabend um 20 Uhr eine Pizza essen.', correctAd: 'I', explanation: 'Anzeige I hat donnerstags bis 22:30 Uhr warme Küche.' },
      { text: 'Sie brauchen am Samstagnachmittag um 11 Uhr eine Information für eine Urlaubsreise.', correctAd: 'K', explanation: 'Anzeige K (Reisebüro) berät samstags von 9:30 bis 18:00 Uhr.' },
    ]
  ),
  makeLesen3(
    'A1',
    'a1-lesen3-freizeit',
    'Freizeitangebote & Kurse',
    [
      { key: 'A', headline: 'Deutsch-Stammtisch', body: 'Jeden Donnerstag ab 18:30 Uhr im Café Kultur. Deutsch sprechen in lockerer Runde.' },
      { key: 'B', headline: 'Schwimmkurs Anfänger', body: 'Für Erwachsene: Montags und mittwochs 19:00–20:00 Uhr im Hallenbad Süd.' },
      { key: 'C', headline: 'Kochkurs Italienisch', body: 'Pasta und Tiramisu selbst machen. Samstag 14:00–18:00 Uhr, 35 Euro.' },
      { key: 'D', headline: 'Stadtführung Altstadt', body: 'Treffpunkt jeden Samstag 11:00 Uhr vor dem Dom. Dauer 90 Minuten, 8 Euro.' },
      { key: 'E', headline: 'Fußball für Kinder', body: 'Training für Mädchen und Jungen (6–10 Jahre), dienstags 16:00 Uhr Sportplatz.' },
      { key: 'F', headline: 'Gitarrenunterricht', body: 'Einzelstunden für Anfänger. Zeiten flexibel nach Absprache, Leihgitarre möglich.' },
      { key: 'G', headline: 'Wandergruppe Nord', body: 'Sonntags 9:30 Uhr ab Bahnhof. Leichte Touren von 8 km, kostenlos.' },
      { key: 'H', headline: 'Computerkurs Senioren', body: 'E-Mails schreiben und Fotos speichern. Freitags 10:00–11:30 Uhr in Raum 3.' },
      { key: 'I', headline: 'Yoga am Morgen', body: 'Entspannung für alle Altersgruppen, dienstags und donnerstags 8:00–9:00 Uhr.' },
      { key: 'J', headline: 'Fotoclub Stadtblick', body: 'Gemeinsame Fotospaziergänge jeden ersten Samstag im Monat um 15:00 Uhr.' },
      { key: 'K', headline: 'Tanzschule Walzer', body: 'Paartanz für Anfänger: Freitagabend 20:00–21:30 Uhr. Anmeldung zu zweit.' },
      { key: 'L', headline: 'Malen mit Aquarell', body: 'Kreativkurs am Mittwochabend 18:00–20:00 Uhr. Farben werden gestellt.' },
    ],
    [
      { text: 'Sie möchten am Donnerstagabend mit anderen Leuten Deutsch sprechen.', correctAd: 'A', explanation: 'Anzeige A lädt donnerstags ab 18:30 Uhr zum Deutsch-Stammtisch ein.' },
      { text: 'Ihr achtjähriger Sohn möchte am Nachmittag Fußball spielen.', correctAd: 'E', explanation: 'Anzeige E bietet Kinderfußball für 6–10 Jahre dienstags um 16 Uhr.' },
      { text: 'Sie möchten lernen, wie man italienische Pasta kocht.', correctAd: 'C', explanation: 'Anzeige C ist ein italienischer Kochkurs für Pasta und Tiramisu.' },
      { text: 'Sie möchten am Sonntagmorgen eine kleine Wanderung in einer Gruppe machen.', correctAd: 'G', explanation: 'Anzeige G wandert sonntags ab 9:30 Uhr 8 km.' },
      { text: 'Ihre Großmutter möchte lernen, wie man E-Mails am Computer schreibt.', correctAd: 'H', explanation: 'Anzeige H richtet sich an Senioren für E-Mails und Fotos.' },
      { text: 'Sie möchten am Dienstagabend um 21 Uhr Spanisch lernen.', correctAd: 'X', explanation: 'Es gibt keinen Spanischkurs am Dienstagabend.' },
      { text: 'Sie möchten Gitarre spielen lernen, haben aber noch kein eigenes Instrument.', correctAd: 'F', explanation: 'Anzeige F bietet Einzelstunden mit Leihgitarre.' },
      { text: 'Sie sind am Samstag in der Stadt und möchten die Altstadt kennenlernen.', correctAd: 'D', explanation: 'Anzeige D bietet samstags um 11 Uhr eine Altstadt-Stadtführung.' },
      { text: 'Sie suchen ein Schwimmbad, das am Sonntag um 6 Uhr morgens öffnet.', correctAd: 'X', explanation: 'Kein Angebot öffnet sonntags um 6 Uhr.' },
      { text: 'Sie und Ihr Partner möchten am Freitagabend tanzen lernen.', correctAd: 'K', explanation: 'Anzeige K bietet Paartanz am Freitagabend.' },
    ]
  ),
  makeLesen3(
    'A1',
    'a1-lesen3-bahnhof',
    'Informationen am Bahnhof & im Haus',
    [
      { key: 'A', headline: 'Schließfächer Gleis 1', body: 'Koffer und Taschen sicher einschließen. Klein 2 Euro, Groß 4 Euro pro Tag.' },
      { key: 'B', headline: 'Reisezentrum Schalter 1–4', body: 'Persönliche Fahrkartenberatung täglich von 6:30 bis 20:30 Uhr.' },
      { key: 'C', headline: 'Taxistand Ausgang Süd', body: 'Taxis stehen Tag und Nacht direkt vor dem Südausgang bereit.' },
      { key: 'D', headline: 'Supermarkt Express', body: 'Snacks, Getränke und Obst im Untergeschoss. Täglich bis 23:00 Uhr geöffnet.' },
      { key: 'E', headline: 'Geldautomat Bank Plus', body: 'Bargeld rund um die Uhr abheben. Neben der Information in der Haupthalle.' },
      { key: 'F', headline: 'Apotheke Bahnhofshalle', body: 'Arzneimittel und Pflaster: Mo–Sa 7:00–20:00 Uhr, So 10:00–18:00 Uhr.' },
      { key: 'G', headline: 'Wartesaal 1. Klasse', body: 'Ruhige Sitzplätze und kostenloser Kaffee mit gültiger 1.-Klasse-Fahrkarte.' },
      { key: 'H', headline: 'Fahrradparkhaus West', body: 'Bewachte Stellplätze für 500 Fahrräder. Tageskarte 1 Euro.' },
      { key: 'I', headline: 'Kiosk & Zeitschriften', body: 'Zeitungen, Romane und Briefmarken gegenüber von Gleis 3.' },
      { key: 'J', headline: 'Toiletten & Wickelraum', body: 'Saubere Sanitärräume im Untergeschoss. Gebühr 1 Euro, für Kinder frei.' },
      { key: 'K', headline: 'Telefon & SIM-Karten', body: 'Prepaid-Karten und Ladekabel im kleinen Laden neben dem Nordausgang.' },
      { key: 'L', headline: 'Café Bahnsteig', body: 'Belegte Brötchen und heißer Tee ab 5:30 Uhr morgens direkt an Gleis 2.' },
    ],
    [
      { text: 'Sie haben einen schweren Koffer und möchten ihn für drei Stunden sicher abstellen.', correctAd: 'A', explanation: 'Anzeige A bietet Schließfächer an Gleis 1.' },
      { text: 'Es ist 22:30 Uhr und Sie möchten schnell noch Wasser und Obst kaufen.', correctAd: 'D', explanation: 'Anzeige D (Supermarkt Express) hat täglich bis 23 Uhr geöffnet.' },
      { text: 'Sie brauchen Bargeld für Ihre Fahrkarte.', correctAd: 'E', explanation: 'Anzeige E verweist auf den Geldautomaten neben der Information.' },
      { text: 'Sie suchen um 2 Uhr nachts ein Taxi vor dem Bahnhof.', correctAd: 'C', explanation: 'Anzeige C (Taxistand Ausgang Süd) ist Tag und Nacht besetzt.' },
      { text: 'Ihr Handy-Ladekabel ist kaputt und Sie brauchen ein neues.', correctAd: 'K', explanation: 'Anzeige K verkauft Ladekabel neben dem Nordausgang.' },
      { text: 'Sie möchten am Sonntag um 12 Uhr in der Apotheke Pflaster kaufen.', correctAd: 'F', explanation: 'Anzeige F hat sonntags von 10 bis 18 Uhr offen.' },
      { text: 'Sie möchten schon um 5:45 Uhr morgens einen heißen Tee trinken.', correctAd: 'L', explanation: 'Anzeige L öffnet ab 5:30 Uhr direkt an Gleis 2.' },
      { text: 'Sie wollen ein Hotelzimmer für drei Nächte im Bahnhof buchen.', correctAd: 'X', explanation: 'Es gibt keine Hotelvermittlung in den Anzeigen.' },
      { text: 'Sie suchen eine aktuelle Tageszeitung für die Zugfahrt.', correctAd: 'I', explanation: 'Anzeige I (Kiosk) verkauft Zeitungen gegenüber von Gleis 3.' },
      { text: 'Sie möchten Ihr Auto für zwei Wochen am Bahnhof kostenlos parken.', correctAd: 'X', explanation: 'Es gibt nur ein Fahrradparkhaus, keinen kostenlosen Autoparkplatz.' },
    ]
  ),
  makeLesen3(
    'A1',
    'a1-lesen3-extra-stadtplan',
    'Extraübung: Service in der Stadt',
    [
      { key: 'A', headline: 'Schuhreparatur Fix', body: 'Absätze und Sohlen schnell repariert. Mo–Fr 9:00–18:00 Uhr, Hauptstraße 12.' },
      { key: 'B', headline: 'Wäscherei Sauber', body: 'Hemden waschen und bügeln. Abgabe täglich bis 19:00 Uhr.' },
      { key: 'C', headline: 'Friseur Schnitt', body: 'Haareschneiden ohne Termin! Di–Sa 9:00–17:30 Uhr, Herren und Damen.' },
      { key: 'D', headline: 'Blumenhaus Rose', body: 'Frische Sträuße und Pflanzen für jeden Tag. Auch sonntags 9:00–12:00 Uhr.' },
      { key: 'E', headline: 'Optiker Klarsicht', body: 'Kostenloser Sehtest und Brillenreparatur. Mo–Sa 9:30–18:00 Uhr.' },
      { key: 'F', headline: 'Büroservice Kopie', body: 'Kopieren, Drucken und Dokumente scannen. Auch samstags bis 14:00 Uhr.' },
      { key: 'G', headline: 'Schlüsseldienst Blitz', body: 'Nachmachen von Wohnungs- und Briefkastenschlüsseln in 5 Minuten.' },
      { key: 'H', headline: 'Fahrradwerkstatt Rad', body: 'Reifen wechseln und Bremsen prüfen. Ohne Anmeldung jeden Vormittag.' },
      { key: 'I', headline: 'Tierladen Bello', body: 'Futter und Spielzeug für Hunde, Katzen und Vögel. Mo–Sa 9:00–19:00 Uhr.' },
      { key: 'J', headline: 'Bäckerei Süß', body: 'Hochzeitstorten und frische Erdbeerkuchen auf Bestellung.' },
      { key: 'K', headline: 'Handy-Doktor', body: 'Display-Reparatur und Akkutausch für alle Smartphones in zwei Stunden.' },
      { key: 'L', headline: 'Schneiderin Nadel', body: 'Hosen kürzen und Jacken reparieren. Günstige Preise, Parkstraße 4.' },
    ],
    [
      { text: 'Ihre neue Hose ist zu lang und Sie möchten sie kürzen lassen.', correctAd: 'L', explanation: 'Anzeige L (Schneiderin Nadel) kürzt Hosen.' },
      { text: 'Sie brauchen schnell einen zweiten Wohnungsschlüssel für Ihre Frau.', correctAd: 'G', explanation: 'Anzeige G macht Schlüssel in 5 Minuten nach.' },
      { text: 'Der Reifen von Ihrem Fahrrad hat ein Loch und verliert Luft.', correctAd: 'H', explanation: 'Anzeige H (Fahrradwerkstatt) wechselt Reifen ohne Anmeldung.' },
      { text: 'Sie möchten am Sonntagmorgen Blumen zum Geburtstag kaufen.', correctAd: 'D', explanation: 'Anzeige D hat sonntags von 9 bis 12 Uhr geöffnet.' },
      { text: 'Sie möchten Dokumente für ein Amt kopieren und ausdrucken.', correctAd: 'F', explanation: 'Anzeige F bietet Kopieren, Drucken und Scannen.' },
      { text: 'Das Glas von Ihrem Handy ist kaputt und muss repariert werden.', correctAd: 'K', explanation: 'Anzeige K repariert Smartphone-Displays in zwei Stunden.' },
      { text: 'Sie brauchen am Montagmorgen um 10 Uhr einen neuen Haarschnitt.', correctAd: 'X', explanation: 'Anzeige C hat erst ab Dienstag (Di–Sa) geöffnet.' },
      { text: 'Sie möchten Futter für Ihre Katze kaufen.', correctAd: 'I', explanation: 'Anzeige I verkauft Futter für Hunde und Katzen.' },
      { text: 'Sie brauchen einen Führerschein-Kurs für Ihren Lkw.', correctAd: 'X', explanation: 'Keine Fahrschule ist in den Anzeigen aufgeführt.' },
      { text: 'Sie möchten Ihre Brille kostenlos überprüfen lassen.', correctAd: 'E', explanation: 'Anzeige E bietet kostenlose Sehtests.' },
    ],
    true
  ),

  // ==========================================
  // A1 SPRACHBAUSTEINE TEIL 1
  // ==========================================
  makeSb1(
    'A1',
    'a1-sb1-einladung',
    'Liebe Anna — Einladung zum Kaffee',
    'Liebe Anna,',
    [
      'wie geht {{1}} dir? Ich hoffe, du bist gesund und alles ist gut. Am Samstag {{2}} ich meinen Geburtstag und möchte dich sehr gern einladen.',
      'Wir treffen uns {{3}} Nachmittag um 15 Uhr in {{4}} Wohnung in der Gartenstraße 8. Meine Schwester backt {{5}} großen Schokoladenkuchen und wir trinken zusammen Kaffee oder Tee.',
      'Kannst du auch kommen? Wenn du Zeit {{6}}, bring bitte gute Laune mit! Ein Geschenk musst du {{7}} kaufen.',
      'Du fährst {{8}} besten mit dem Bus Nummer 5 bis zur Haltestelle „Stadtpark“. Von dort {{9}} es nur drei Minuten zu Fuß. Ruf mich bitte kurz {{10}}, ob du kommst.',
    ],
    'Viele Grüße\ndeine Laura',
    [
      { number: 1, options: ['es', 'er', 'sie'], correctIndex: 0, explanation: 'Standardformel: „Wie geht es dir?“' },
      { number: 2, options: ['feiere', 'feierst', 'feiert'], correctIndex: 0, explanation: '1. Person Singular: „ich feiere“.' },
      { number: 3, options: ['am', 'im', 'um'], correctIndex: 0, explanation: 'Bei Tageszeiten steht „am“: „am Nachmittag“.' },
      { number: 4, options: ['meiner', 'meine', 'mein'], correctIndex: 0, explanation: 'Dativ feminin nach „in“ (Wo?): „in meiner Wohnung“.' },
      { number: 5, options: ['einen', 'ein', 'eine'], correctIndex: 0, explanation: 'Akkusativ maskulin („der Kuchen“): „einen großen Schokoladenkuchen“.' },
      { number: 6, options: ['hast', 'habt', 'haben'], correctIndex: 0, explanation: '2. Person Singular: „du hast“.' },
      { number: 7, options: ['nicht', 'kein', 'nichts'], correctIndex: 0, explanation: 'Verneinung von Verben bzw. „ein Geschenk“ -> „nicht kaufen“.' },
      { number: 8, options: ['am', 'im', 'zum'], correctIndex: 0, explanation: 'Superlativ-Wendung: „am besten“.' },
      { number: 9, options: ['sind', 'ist', 'seid'], correctIndex: 1, explanation: 'Unpersönliches Subjekt „es“ -> „ist es“ (oder drei Minuten -> im Singular mit „es“: „ist es“).' },
      { number: 10, options: ['an', 'auf', 'mit'], correctIndex: 0, explanation: 'Trennbares Verb „anrufen“ -> „Ruf mich bitte kurz an“.' },
    ]
  ),
  makeSb1(
    'A1',
    'a1-sb1-neu-in-koeln',
    'Hallo Lukas — Neue Wohnung in Köln',
    'Hallo Lukas,',
    [
      'viele Grüße {{1}} Köln! Seit einer Woche wohne ich jetzt in {{2}} neuen Wohnung. Sie ist nicht sehr groß, {{3}} sehr hell und ruhig.',
      'Es gibt zwei Zimmer, eine kleine Küche {{4}} einen Balkon. Vom Balkon aus kann {{5}} viele grüne Bäume sehen.',
      'Mein Arbeitsplatz liegt ganz in der Nähe. Ich fahre jeden Morgen {{6}} dem Fahrrad ins Büro. Das dauert nur zehn Minuten.',
      'Am Wochenende möchte ich gern eine kleine Party {{7}}. Hast du {{8}} Sonntag Zeit? Dann {{9}} du meine neue Wohnung ansehen. Ich freue {{10}} schon auf deinen Besuch!',
    ],
    'Bis bald\ndein Marc',
    [
      { number: 1, options: ['aus', 'nach', 'in'], correctIndex: 0, explanation: 'Herkunft bei Grüßen: „Viele Grüße aus Köln“.' },
      { number: 2, options: ['meiner', 'meinem', 'meinen'], correctIndex: 0, explanation: 'Dativ feminin („die Wohnung“): „in meiner neuen Wohnung“.' },
      { number: 3, options: ['aber', 'denn', 'oder'], correctIndex: 0, explanation: 'Gegensatz: „nicht sehr groß, aber sehr hell“.' },
      { number: 4, options: ['und', 'als', 'wie'], correctIndex: 0, explanation: 'Aufzählung: „eine Küche und einen Balkon“.' },
      { number: 5, options: ['man', 'mich', 'mir'], correctIndex: 0, explanation: 'Unpersönliches Pronomen „man“ + Modalverb „kann“.' },
      { number: 6, options: ['mit', 'bei', 'zu'], correctIndex: 0, explanation: 'Verkehrsmittel mit „mit“ + Dativ: „mit dem Fahrrad“.' },
      { number: 7, options: ['machen', 'macht', 'mache'], correctIndex: 0, explanation: 'Infinitiv am Satzende nach „möchte“: „machen“.' },
      { number: 8, options: ['am', 'um', 'im'], correctIndex: 0, explanation: 'Wochentage mit „am“: „am Sonntag“.' },
      { number: 9, options: ['kannst', 'könnt', 'kann'], correctIndex: 0, explanation: '2. Person Singular: „du kannst“.' },
      { number: 10, options: ['mich', 'mir', 'dich'], correctIndex: 0, explanation: 'Reflexivverb „sich freuen“ (1. Ps. Sg.): „Ich freue mich“.' },
    ]
  ),
  makeSb1(
    'A1',
    'a1-sb1-wochenende',
    'Lieber Tom — Wochenende in Hamburg',
    'Lieber Tom,',
    [
      'danke für deine E-Mail! Nächste Woche fahre ich {{1}} zwei Tage nach Hamburg. Mein Zug fährt {{2}} Freitag um 8:15 Uhr ab.',
      'Ich bleibe bis Samstagabend dort {{3}} besuche meinen Bruder. Er wohnt schon seit drei {{4}} in Hamburg und kennt die Stadt sehr gut.',
      'Am Freitagabend möchten wir zusammen {{5}} Hafen gehen und dort Fisch essen. Wenn das Wetter schön {{6}}, machen wir am Samstag eine Schiffsfahrt.',
      'Hast du {{7}} Tipps für Hamburg? Welches Museum {{8}} besonders interessant? Schreib mir bitte {{9}} Antwort bis Donnerstag. Danke {{10}}!',
    ],
    'Herzliche Grüße\ndeine Sofia',
    [
      { number: 1, options: ['für', 'seit', 'vor'], correctIndex: 0, explanation: 'Zeitdauer in der Zukunft: „für zwei Tage“.' },
      { number: 2, options: ['am', 'im', 'an'], correctIndex: 0, explanation: 'Wochentag: „am Freitag“.' },
      { number: 3, options: ['und', 'aber', 'weil'], correctIndex: 0, explanation: 'Verbindung zweier Hauptsätze: „und“.' },
      { number: 4, options: ['Jahren', 'Jahre', 'Jahr'], correctIndex: 0, explanation: 'Nach „seit“ steht Dativ Plural: „seit drei Jahren“.' },
      { number: 5, options: ['zum', 'beim', 'vom'], correctIndex: 0, explanation: 'Richtung (Wohin?): „zum Hafen gehen“.' },
      { number: 6, options: ['ist', 'sind', 'hat'], correctIndex: 0, explanation: '„das Wetter ist schön“.' },
      { number: 7, options: ['noch', 'nie', 'mehr'], correctIndex: 0, explanation: 'Frage nach weiteren Tipps: „noch Tipps“.' },
      { number: 8, options: ['ist', 'bist', 'seid'], correctIndex: 0, explanation: '3. Person Singular („Welches Museum“): „ist“.' },
      { number: 9, options: ['eine', 'einen', 'ein'], correctIndex: 0, explanation: 'Akkusativ feminin („die Antwort“): „eine Antwort“.' },
      { number: 10, options: ['schön', 'gut', 'viel'], correctIndex: 0, explanation: 'Feste Wendung: „Danke schön!“' },
    ]
  ),
  makeSb1(
    'A1',
    'a1-sb1-extra-termin',
    'Extraübung: Kursanmeldung Sprachschule',
    'Guten Tag Frau Weber,',
    [
      'ich heiße Karim Mansour und wohne jetzt seit einem Monat {{1}} Frankfurt. Ich möchte gern einen Deutschkurs in {{2}} Schule besuchen.',
      'In meinem Heimatland habe ich {{3}} ein bisschen Deutsch gelernt, aber ich möchte noch besser sprechen {{4}} schreiben lernen.',
      'Ich arbeite nachmittags {{5}} 14 Uhr bis 19 Uhr. Deshalb suche ich {{6}} Kurs am Vormittag, zum Beispiel von 9 Uhr {{7}} 12 Uhr.',
      'Wann beginnt der nächste A1-Kurs {{8}} wie viel kostet er? Muss ich mich persönlich im Büro anmelden {{9}} geht das auch online? Vielen Dank {{10}} Ihre Antwort!',
    ],
    'Mit freundlichen Grüßen\nKarim Mansour',
    [
      { number: 1, options: ['in', 'auf', 'nach'], correctIndex: 0, explanation: 'Wohnort (Wo?): „in Frankfurt“.' },
      { number: 2, options: ['Ihrer', 'Ihre', 'Ihrem'], correctIndex: 0, explanation: 'Dativ feminin („die Schule“): „in Ihrer Schule“.' },
      { number: 3, options: ['schon', 'noch', 'immer'], correctIndex: 0, explanation: 'Bereits geschehen: „schon ein bisschen gelernt“.' },
      { number: 4, options: ['und', 'oder', 'denn'], correctIndex: 0, explanation: 'Beide Fähigkeiten: „sprechen und schreiben“.' },
      { number: 5, options: ['von', 'ab', 'seit'], correctIndex: 0, explanation: 'Zeitspanne „von ... bis“: „von 14 Uhr bis 19 Uhr“.' },
      { number: 6, options: ['einen', 'ein', 'eine'], correctIndex: 0, explanation: 'Akkusativ maskulin („der Kurs“): „einen Kurs“.' },
      { number: 7, options: ['bis', 'nach', 'zu'], correctIndex: 0, explanation: 'Zeitspanne „von 9 Uhr bis 12 Uhr“.' },
      { number: 8, options: ['und', 'aber', 'weil'], correctIndex: 0, explanation: 'Verbindung zweier Fragen: „und“.' },
      { number: 9, options: ['oder', 'als', 'wie'], correctIndex: 0, explanation: 'Alternative zwischen zwei Möglichkeiten: „oder“.' },
      { number: 10, options: ['für', 'über', 'auf'], correctIndex: 0, explanation: '„Vielen Dank für Ihre Antwort!“' },
    ],
    true
  ),

  // ==========================================
  // A1 SPRACHBAUSTEINE TEIL 2
  // ==========================================
  makeSb2(
    'A1',
    'a1-sb2-supermarkt',
    'Einkaufen auf dem Wochenmarkt',
    [
      'Jeden Samstagmorgen gehe ich gern auf den {{1}} vor dem Rathaus. Dort gibt es viele Stände mit frischem {{2}} und buntem Gemüse. Ich nehme immer eine große {{3}} von zu Hause mit.',
      'Zuerst kaufe ich zwei Kilo Äpfel und rote {{4}}. Die Verkäuferin ist sehr {{5}} und gibt mir oft noch eine kleine Birne gratis dazu. Danach gehe ich zum Käsestand und {{6}} ein Stück Bergkäse.',
      'Manchmal treffe ich auf dem Markt meine Nachbarin Frau Lang. Wir trinken zusammen einen {{7}} Kaffee an einem Stehtisch und sprechen über unsere {{8}}. Um elf Uhr gehe ich wieder nach {{9}} und koche ein leckeres {{10}} für meine Familie.',
    ],
    [
      'Wochenmarkt',
      'Obst',
      'Tasche',
      'Tomaten',
      'freundlich',
      'kaufe',
      'heißen',
      'Woche',
      'Hause',
      'Mittagessen',
      'Flugzeug',
      'schlafen',
      'kalt',
      'Schrank',
      'Abend',
    ],
    {
      1: 'Wochenmarkt',
      2: 'Obst',
      3: 'Tasche',
      4: 'Tomaten',
      5: 'freundlich',
      6: 'kaufe',
      7: 'heißen',
      8: 'Woche',
      9: 'Hause',
      10: 'Mittagessen',
    },
    {
      1: 'Ort des Einkaufs: „auf den Wochenmarkt“.',
      2: 'Paarung mit Gemüse: „frisches Obst und Gemüse“.',
      3: 'Gegenstand für Einkäufe: „eine große Tasche“.',
      4: 'Rotes Gemüse/Frucht: „rote Tomaten“.',
      5: 'Eigenschaft einer Person: „sehr freundlich“.',
      6: 'Passendes Verb im Präsens: „kaufe ein Stück Bergkäse“.',
      7: 'Adjektiv vor Kaffee: „einen heißen Kaffee“.',
      8: 'Gesprächsthema: „über unsere Woche“.',
      9: 'Feste Wendung: „nach Hause gehen“.',
      10: 'Um elf Uhr kocht man das „Mittagessen“.',
    }
  ),
  makeSb2(
    'A1',
    'a1-sb2-familie',
    'Meine Familie und unser Alltag',
    [
      'Meine Familie ist ziemlich groß und wir wohnen zusammen in einer {{1}} in Leipzig. Mein Vater arbeitet als {{2}} in einem Krankenhaus, und meine Mutter ist Lehrerin an einer {{3}}.',
      'Ich habe einen jüngeren {{4}}, er heißt Tim und ist zwölf Jahre alt. Morgens frühstücken wir alle gemeinsam um sieben {{5}} in der Küche. Danach fahren meine Eltern mit der {{6}} zur Arbeit, und Tim geht zu Fuß zur Schule.',
      'Am Nachmittag macht Tim zuerst seine {{7}} und spielt dann im Park Fußball mit seinen Freunden. Am {{8}} kochen wir oft zusammen und essen um halb sieben. Vor dem Schlafengehen {{9}} ich noch ein paar Seiten in einem {{10}}.',
    ],
    [
      'Wohnung',
      'Arzt',
      'Schule',
      'Bruder',
      'Uhr',
      'Straßenbahn',
      'Hausaufgaben',
      'Abend',
      'lese',
      'Buch',
      'Bahnhof',
      'Winter',
      'trinken',
      'Tisch',
      'blau',
    ],
    {
      1: 'Wohnung',
      2: 'Arzt',
      3: 'Schule',
      4: 'Bruder',
      5: 'Uhr',
      6: 'Straßenbahn',
      7: 'Hausaufgaben',
      8: 'Abend',
      9: 'lese',
      10: 'Buch',
    },
    {
      1: 'Wohnort der Familie: „in einer Wohnung“.',
      2: 'Beruf im Krankenhaus: „Arzt“.',
      3: 'Arbeitsort einer Lehrerin: „Schule“.',
      4: 'Männliches Geschwisterkind: „Bruder“.',
      5: 'Uhrzeit: „um sieben Uhr“.',
      6: 'Öffentliches Verkehrsmittel: „mit der Straßenbahn“.',
      7: 'Nach der Schule macht ein Kind seine „Hausaufgaben“.',
      8: 'Tageszeit für 18:30 Uhr: „Am Abend“.',
      9: '1. Person Singular: „lese ich“.',
      10: 'Man liest in einem „Buch“.',
    }
  ),
  makeSb2(
    'A1',
    'a1-sb2-wetter',
    'Die vier Jahreszeiten',
    [
      'In Deutschland gibt es vier verschiedene {{1}}. Im Frühling wird es langsam wärmer und überall blühen bunte {{2}}. Viele Menschen sitzen dann wieder gern im {{3}}.',
      'Im Sommer scheint oft die {{4}} und die Temperaturen steigen manchmal über dreißig Grad. In den {{5}} fahren viele Familien ans Meer oder in die Berge und gehen im See {{6}}.',
      'Im Herbst werden die Blätter gelb und rot, und es gibt oft {{7}} und kühlen Wind. Dann brauchen wir eine warme {{8}} und einen Regenschirm. Im {{9}} ist es sehr kalt und manchmal fällt weißer {{10}}.',
    ],
    [
      'Jahreszeiten',
      'Blumen',
      'Garten',
      'Sonne',
      'Ferien',
      'schwimmen',
      'Regen',
      'Jacke',
      'Winter',
      'Schnee',
      'Kuchen',
      'Computer',
      'teuer',
      'Abend',
      'lesen',
    ],
    {
      1: 'Jahreszeiten',
      2: 'Blumen',
      3: 'Garten',
      4: 'Sonne',
      5: 'Ferien',
      6: 'schwimmen',
      7: 'Regen',
      8: 'Jacke',
      9: 'Winter',
      10: 'Schnee',
    },
    {
      1: 'Überbegriff für Frühling, Sommer, Herbst, Winter: „Jahreszeiten“.',
      2: 'Im Frühling blühen „Blumen“.',
      3: 'Man sitzt draußen im „Garten“.',
      4: 'Im Sommer scheint die „Sonne“.',
      5: 'Urlaubszeit für Familien: „in den Ferien“.',
      6: 'Aktivität im See: „schwimmen“.',
      7: 'Herbstwetter neben Wind: „Regen“.',
      8: 'Kleidungsstück gegen Kälte: „warme Jacke“.',
      9: 'Kälteste Jahreszeit: „Im Winter“.',
      10: 'Im Winter fällt weißer „Schnee“.',
    }
  ),
  makeSb2(
    'A1',
    'a1-sb2-extra-fruehstueck',
    'Extraübung: Frühstück im Café',
    [
      'Am Sonntagmorgen gehen Jonas und Lena nicht zu Hause, sondern in einem kleinen {{1}} frühstücken. Das Café liegt direkt an einem ruhigen {{2}} mit alten Bäumen.',
      'Sie bestellen zwei Tassen Kaffee, frischen Orangensaft und ein großes Frühstück für {{3}} Personen. Auf dem Teller liegen Käse, Marmelade, Butter und ein warmes {{4}}.',
      'Der Kellner ist sehr schnell und bringt alles nach zehn {{5}}. Lena isst besonders gern Brötchen mit {{6}}, während Jonas lieber ein Ei und Tomaten nimmt. Nach dem {{7}} bezahlen sie zusammen zwanzig {{8}} und geben zwei Euro {{9}}. Danach machen sie noch einen schönen {{10}} durch die Altstadt.',
    ],
    [
      'Café',
      'Platz',
      'zwei',
      'Brötchen',
      'Minuten',
      'Marmelade',
      'Frühstück',
      'Euro',
      'Trinkgeld',
      'Spaziergang',
      'Schule',
      'kalt',
      'Montag',
      'schreiben',
      'Zug',
    ],
    {
      1: 'Café',
      2: 'Platz',
      3: 'zwei',
      4: 'Brötchen',
      5: 'Minuten',
      6: 'Marmelade',
      7: 'Frühstück',
      8: 'Euro',
      9: 'Trinkgeld',
      10: 'Spaziergang',
    },
    {
      1: 'Ort zum Frühstücken: „in einem kleinen Café“.',
      2: 'Ort in der Stadt: „an einem ruhigen Platz“.',
      3: 'Jonas und Lena = „zwei Personen“.',
      4: 'Backware zum Frühstück: „ein warmes Brötchen“.',
      5: 'Zeitangabe für Wartezeit: „nach zehn Minuten“.',
      6: 'Süßer Brotaufstrich: „Marmelade“.',
      7: 'Nach der Mahlzeit: „Nach dem Frühstück“.',
      8: 'Währung: „zwanzig Euro“.',
      9: 'Extra Geld für guten Service: „Trinkgeld“.',
      10: 'Aktivität zu Fuß durch die Stadt: „Spaziergang“.',
    },
    true
  ),

  // ==========================================
  // A1 SCHREIBEN
  // ==========================================
  {
    id: 'a1-schreiben-urlaub',
    level: 'A1',
    category: 'schreiben',
    title: 'Postkarte / E-Mail aus dem Urlaub',
    taskType: 'Schreiben A1: Kurze persönliche E-Mail',
    durationMinutes: 20,
    minWords: 45,
    flyerTitle: 'Aufgabe: Urlaubsgrüße an einen Freund',
    flyerParagraphs: [
      'Sie machen gerade fünf Tage Urlaub in Wien und möchten Ihrem Freund David eine kurze E-Mail schreiben.',
    ],
    flyerContact: 'Empfänger: David Weber · E-Mail: david@beispiel.de',
    promptIntro: 'Schreiben Sie David eine freundliche E-Mail (mindestens 45 Wörter).',
    bulletInstruction: 'Schreiben Sie etwas zu allen drei Punkten:',
    bullets: [
      'Wo sind Sie und wie ist das Wetter?',
      'Was machen Sie jeden Tag in Wien?',
      'Wann kommen Sie wieder nach Hause?',
    ],
    closingReminder:
      'Vergessen Sie die Anrede („Lieber David,“) und einen freundlichen Gruß am Ende nicht.',
    expectedKeywords: ['Wien', 'Wetter', 'Tag', 'Haus', 'Grüße'],
    sampleLetter: `Betreff: Liebe Grüße aus Wien!

Lieber David,

ich bin seit Montag mit meiner Familie im Urlaub in Wien. Das Wetter ist sehr schön und sonnig.

Jeden Tag gehen wir durch die Altstadt, besuchen ein Museum und trinken nachmittags Kaffee im Park. Die Stadt gefällt mir sehr gut!

Am Samstagabend fahren wir mit dem Zug wieder nach Hause. Nächste Woche treffen wir uns gern auf einen Kaffee.

Viele Grüße
dein Karim`,
  },
  {
    id: 'a1-schreiben-kurs',
    level: 'A1',
    category: 'schreiben',
    title: 'E-Mail an die Sprachschule (Krankmeldung)',
    taskType: 'Schreiben A1: Kurze Information an das Kursbüro',
    durationMinutes: 20,
    minWords: 45,
    flyerTitle: 'Aufgabe: Sie können nicht zum Deutschkurs kommen',
    flyerParagraphs: [
      'Sie sind heute krank und haben Fieber. Sie können diese Woche am Mittwoch und Donnerstag nicht in den Deutschkurs kommen.',
    ],
    flyerContact: 'Empfängerin: Frau Becker (Sprachschule) · kurse@beispiel.de',
    promptIntro: 'Schreiben Sie eine kurze E-Mail an Ihre Lehrerin Frau Becker.',
    bulletInstruction: 'Schreiben Sie zu allen drei Punkten:',
    bullets: [
      'Warum schreiben Sie?',
      'Wie lange können Sie nicht kommen?',
      'Fragen Sie nach den Hausaufgaben für das Wochenende.',
    ],
    closingReminder: 'Verwenden Sie eine höfliche Anrede und Grußformel.',
    expectedKeywords: ['krank', 'Deutschkurs', 'Hausaufgaben', 'Frau Becker', 'Grüße'],
    sampleLetter: `Betreff: Krankmeldung – Deutschkurs A1

Sehr geehrte Frau Becker,

leider bin ich heute krank und habe Fieber. Deshalb kann ich am Mittwoch und Donnerstag nicht in den Deutschkurs kommen.

Am Montag bin ich hoffentlich wieder gesund und im Unterricht. Können Sie mir bitte schreiben, welche Hausaufgaben wir bis Montag machen sollen?

Vielen Dank und herzliche Grüße
Amira Haddad`,
  },
  {
    id: 'a1-schreiben-extra-hotel',
    level: 'A1',
    category: 'schreiben',
    isExtra: true,
    title: 'Extraübung: Zimmer im Hotel reservieren',
    taskType: 'Schreiben A1: Anfrage an ein Hotel',
    durationMinutes: 20,
    minWords: 45,
    flyerTitle: 'Aufgabe: Hotelzimmer in München buchen',
    flyerParagraphs: [
      'Sie möchten vom 10. bis 13. August nach München reisen und suchen ein ruhiges Einzelzimmer mit Frühstück.',
    ],
    flyerContact: 'Empfänger: Hotel Stadtpark München · info@hotel-stadtpark.de',
    promptIntro: 'Schreiben Sie eine E-Mail an das Hotel.',
    bulletInstruction: 'Schreiben Sie zu allen drei Punkten:',
    bullets: [
      'Wann und wie lange kommen Sie nach München?',
      'Welches Zimmer möchten Sie buchen (mit Frühstück)?',
      'Fragen Sie nach dem Preis pro Nacht.',
    ],
    closingReminder: 'Vergessen Sie Anrede, Datum und Grußformel nicht.',
    expectedKeywords: ['Zimmer', 'August', 'Frühstück', 'Preis', 'Grüße'],
    sampleLetter: `Betreff: Zimmerreservierung vom 10. bis 13. August

Sehr geehrte Damen und Herren,

ich komme vom 10. bis 13. August für drei Nächte nach München und möchte gern ein ruhiges Einzelzimmer mit Frühstück in Ihrem Hotel reservieren.

Könnten Sie mir bitte schreiben, ob ein Zimmer frei ist und wie viel eine Nacht inklusive Frühstück kostet?

Vielen Dank im Voraus.

Mit freundlichen Grüßen
Samir Benali`,
  },

  // ==========================================
  // A1 SPRECHEN
  // ==========================================
  {
    id: 'a1-sprechen-vorstellung',
    level: 'A1',
    category: 'sprechen',
    title: 'Sprechen A1 Teil 1 · Sich vorstellen',
    partLabel: 'Mündliche Prüfung A1 · Teil 1 · ca. 5 Min.',
    durationMinutes: 5,
    overview:
      'Im ersten Teil der TELC A1-Prüfung stellen Sie sich kurz mit Namen, Alter, Land, Wohnort, Sprachen, Beruf und Hobbys vor und buchstabieren auf Nachfrage Ihren Namen oder nennen Ihre Telefonnummer.',
    tasks: [
      {
        heading: 'Kurze Vorstellung (7 Punkte)',
        description: 'Sprechen Sie zu allen sieben Stichwörtern einen einfachen, klaren Satz.',
        prompts: ['Name & Alter', 'Land & Wohnort', 'Sprachen, Beruf & Hobbys'],
      },
      {
        heading: 'Buchstabieren & Zahlen',
        description: 'Üben Sie das Buchstabieren Ihres Nachnamens und das Nennen Ihrer Telefonnummer.',
        prompts: ['Können Sie Ihren Nachnamen bitte buchstabieren?', 'Wie ist Ihre Handynummer?'],
      },
    ],
    redemittel: [
      {
        category: 'Sich vorstellen',
        phrases: [
          'Guten Tag! Ich heiße ... und bin ... Jahre alt.',
          'Ich komme aus ... und wohne jetzt in ...',
          'Ich spreche Arabisch, Französisch und ein bisschen Deutsch.',
          'Meine Hobbys sind Lesen, Kochen und Fußball spielen.',
        ],
      },
    ],
  },
  {
    id: 'a1-sprechen-bitten',
    level: 'A1',
    category: 'sprechen',
    title: 'Sprechen A1 Teil 2 & 3 · Fragen & Bitten',
    partLabel: 'Mündliche Prüfung A1 · Teil 2 & 3 · ca. 10 Min.',
    durationMinutes: 10,
    overview:
      'In Teil 2 ziehen Sie Wortkarten zu Alltagsthemen (Essen, Freizeit, Reisen) und stellen Ihrem Partner eine Frage. In Teil 3 ziehen Sie Bildkarten und formulieren eine höfliche Bitte.',
    tasks: [
      {
        heading: 'Teil 2: Um Informationen bitten',
        description: 'Formulieren Sie zu den Karten einfache W- oder Ja/Nein-Fragen.',
        prompts: ['Thema Essen: „Was frühstücken Sie gern?“', 'Thema Freizeit: „Wann gehen Sie einkaufen?“'],
      },
      {
        heading: 'Teil 3: Bitten formulieren und reagieren',
        description: 'Bitten Sie Ihren Partner höflich um etwas und reagieren Sie passend.',
        prompts: ['„Können Sie mir bitte ein Glas Wasser geben?“', '„Machen Sie bitte das Fenster auf?“'],
      },
    ],
    redemittel: [
      {
        category: 'Höfliche Bitten & Antworten',
        phrases: [
          'Können Sie mir bitte ... geben / zeigen?',
          'Entschuldigung, haben Sie einen Stift für mich?',
          'Ja, sehr gern! / Hier, bitte schön!',
        ],
      },
    ],
  },
  {
    id: 'a1-sprechen-extra-alltag',
    level: 'A1',
    category: 'sprechen',
    isExtra: true,
    title: 'Extraübung Sprechen A1 · Einkaufen & Weg',
    partLabel: 'Mündliche Prüfung A1 · Extraübung · 10 Min.',
    durationMinutes: 10,
    overview:
      'Praktische Dialogübung für den Alltag in Deutschland: Im Geschäft nach dem Preis fragen, Uhrzeiten verstehen und freundlich nach dem Weg zum Bahnhof fragen.',
    tasks: [
      {
        heading: 'Im Geschäft & auf dem Markt',
        description: 'Fragen Sie nach Mengen, Preisen und bezahlen Sie freundlich.',
        prompts: ['„Wie viel kostet ein Kilo Tomaten?“', '„Ich möchte bitte mit Karte zahlen.“'],
      },
      {
        heading: 'Nach dem Weg fragen',
        description: 'Erkundigen Sie sich nach dem Weg zur U-Bahn oder Apotheke.',
        prompts: ['„Entschuldigung, wo ist hier der Bahnhof?“', '„Gehen Sie geradeaus und dann links.“'],
      },
    ],
    redemittel: [
      {
        category: 'Einkaufen & Orientierung',
        phrases: [
          'Entschuldigung, was kostet das bitte?',
          'Wo finde ich hier die nächste Apotheke?',
          'Vielen Dank für Ihre Hilfe!',
        ],
      },
    ],
  },
];
