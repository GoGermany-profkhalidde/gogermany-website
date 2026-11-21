import type { HoerenExercise } from '../types/exam';

export const A2_HOEREN_FULL: HoerenExercise[] = [
  // ==========================================
  // A2 HÖREN TEIL 1 (Globalverstehen · je 5 Ansagen & 5 Fragen)
  // ==========================================
  {
    id: 'a2-hoeren-t1-1',
    level: 'A2',
    category: 'hoeren',
    part: 1,
    title: 'Teil 1 · Nachrichten & Termine',
    partLabel: 'Hören A2 · Teil 1 · Globalverstehen',
    instructions:
      'Sie hören fünf kurze Nachrichten am Telefon und im Radio. Sie hören jeden Text einmal. Entscheiden Sie: Richtig oder Falsch?',
    transcript: [
      {
        speaker: 'Praxis Dr. Hoffmann',
        line: 'Guten Tag, Frau Demir! Leider müssen wir Ihren Termin am Mittwoch um 11 Uhr verschieben. Könnten Sie am Donnerstag schon um 9:30 Uhr kommen?',
      },
      {
        speaker: 'Wetterbericht',
        line: 'Und hier das Wetter für das Wochenende: Am Samstag bleibt es im Süden sonnig bei 22 Grad, am Sonntag zieht am Nachmittag Regen auf.',
      },
      {
        speaker: 'Kollegin Julia',
        line: 'Hallo! Ich bin heute im Homeoffice, weil mein Zug ausgefallen ist. Wenn du Fragen zum Projekt hast, ruf mich einfach auf dem Handy an.',
      },
      {
        speaker: 'Fahrschule Zentral',
        line: 'Hallo Lukas, hier spricht Herr Klein von der Fahrschule. Deine Fahrstunde am Freitag beginnt heute zwanzig Minuten später, also um 16:20 Uhr.',
      },
      {
        speaker: 'Stadtwerke',
        line: 'Achtung in der Schillerstraße: Wegen Bauarbeiten wird am Dienstag zwischen 8 und 12 Uhr das Wasser kurz abgestellt.',
      },
    ],
    statements: [
      {
        number: 1,
        text: 'Der Arzttermin von Frau Demir findet wie geplant am Mittwoch statt.',
        correct: 'falsch',
        explanation: 'Die Praxis möchte den Termin auf Donnerstag um 9:30 Uhr verschieben.',
        segmentIndex: 0,
      },
      {
        number: 2,
        text: 'Am Samstag soll es im Süden sonnig und warm bleiben.',
        correct: 'richtig',
        explanation: 'Für Samstag werden im Süden Sonne und 22 Grad gemeldet.',
        segmentIndex: 1,
      },
      {
        number: 3,
        text: 'Julia arbeitet heute von zu Hause aus.',
        correct: 'richtig',
        explanation: 'Sie ist im Homeoffice, weil ihr Zug ausgefallen ist.',
        segmentIndex: 2,
      },
      {
        number: 4,
        text: 'Lukas hat am Freitag schon um 16:00 Uhr seine Fahrstunde.',
        correct: 'falsch',
        explanation: 'Die Fahrstunde beginnt zwanzig Minuten später um 16:20 Uhr.',
        segmentIndex: 3,
      },
      {
        number: 5,
        text: 'In der Schillerstraße gibt es am Dienstagvormittag Bauarbeiten.',
        correct: 'richtig',
        explanation: 'Am Dienstag von 8 bis 12 Uhr wird dort wegen Bauarbeiten das Wasser abgestellt.',
        segmentIndex: 4,
      },
    ],
  },
  {
    id: 'a2-hoeren-t1-2',
    level: 'A2',
    category: 'hoeren',
    part: 1,
    title: 'Teil 1 · Beruf & Alltag',
    partLabel: 'Hören A2 · Teil 1 · Globalverstehen',
    instructions:
      'Sie hören fünf kurze Alltagssituationen aus Beruf und Freizeit. Entscheiden Sie: Richtig oder Falsch?',
    transcript: [
      {
        speaker: 'Abteilungsleiter',
        line: 'Guten Morgen zusammen! Vergessen Sie bitte nicht, dass heute um 14 Uhr unsere kurze Besprechung zur Urlaubsplanung im Raum B stattfindet.',
      },
      {
        speaker: 'Vermieter Herr Vogel',
        line: 'Hallo Frau Bauer! Der Handwerker kommt morgen Vormittag zwischen 9 und 11 Uhr, um die Heizung im Wohnzimmer zu prüfen.',
      },
      {
        speaker: 'Radio Kultur',
        line: 'Am kommenden Samstag feiert das Stadtmuseum seinen zehnten Geburtstag. Alle Besucherinnen und Besucher erhalten den ganzen Tag freien Eintritt.',
      },
      {
        speaker: 'Freundin Mia',
        line: 'Hey! Ich habe zwei Karten für das Konzert am Freitagabend gewonnen. Hast du Lust mitzukommen? Es fängt um 20 Uhr an.',
      },
      {
        speaker: 'Kundendienst',
        line: 'Guten Tag! Ihr neuer Kühlschrank ist eingetroffen. Bitte rufen Sie uns zurück, damit wir einen Liefertermin für nächste Woche vereinbaren.',
      },
    ],
    statements: [
      {
        number: 1,
        text: 'Die Besprechung zur Urlaubsplanung ist um 14 Uhr.',
        correct: 'richtig',
        explanation: 'Sie findet um 14 Uhr in Raum B statt.',
        segmentIndex: 0,
      },
      {
        number: 2,
        text: 'Der Handwerker möchte das Badezimmer reparieren.',
        correct: 'falsch',
        explanation: 'Er prüft die Heizung im Wohnzimmer.',
        segmentIndex: 1,
      },
      {
        number: 3,
        text: 'Am Samstag kostet der Eintritt ins Stadtmuseum nichts.',
        correct: 'richtig',
        explanation: 'Zum Jubiläum gibt es den ganzen Tag freien Eintritt.',
        segmentIndex: 2,
      },
      {
        number: 4,
        text: 'Mia muss die Konzertkarten noch im Internet kaufen.',
        correct: 'falsch',
        explanation: 'Mia hat die zwei Karten bereits gewonnen.',
        segmentIndex: 3,
      },
      {
        number: 5,
        text: 'Der Kunde soll zurückrufen, um einen Liefertermin zu vereinbaren.',
        correct: 'richtig',
        explanation: 'Der Kundendienst bittet um einen Rückruf für nächste Woche.',
        segmentIndex: 4,
      },
    ],
  },
  {
    id: 'a2-hoeren-t1-3',
    level: 'A2',
    category: 'hoeren',
    part: 1,
    title: 'Teil 1 · Reisen & Unterwegs',
    partLabel: 'Hören A2 · Teil 1 · Globalverstehen',
    instructions:
      'Sie hören fünf kurze Ansagen und Gespräche auf Reisen. Entscheiden Sie: Richtig oder Falsch?',
    transcript: [
      {
        speaker: 'Flugbegleiterin',
        line: 'Herzlich willkommen an Bord unseres Fluges nach Zürich. Die Flugzeit beträgt heute voraussichtlich fünfundfünfzig Minuten.',
      },
      {
        speaker: 'Hotel Bergblick',
        line: 'Guten Tag! Unser Wellnessbereich mit Sauna und Schwimmbad ist heute Abend wegen Reinigung erst ab 19 Uhr wieder geöffnet.',
      },
      {
        speaker: 'Touristeninformation',
        line: 'Die geführte Bootstour über den See startet heute wegen des starken Windes nicht um 14 Uhr, sondern erst um 15:30 Uhr.',
      },
      {
        speaker: 'Mietwagenstation',
        line: 'Bitte bringen Sie das Auto am Sonntag mit vollem Tank zurück und werfen Sie den Schlüssel in den blauen Briefkasten neben der Tür.',
      },
      {
        speaker: 'Zugbegleiter',
        line: 'Liebe Fahrgäste! Im vorderen Zugteil befindet sich heute ein ruhiger Arbeitsbereich. Bitte telefonieren Sie dort nicht.',
      },
    ],
    statements: [
      {
        number: 1,
        text: 'Der Flug nach Zürich dauert fast eine Stunde.',
        correct: 'richtig',
        explanation: 'Die Flugzeit beträgt 55 Minuten.',
        segmentIndex: 0,
      },
      {
        number: 2,
        text: 'Der Wellnessbereich ist am Abend komplett geschlossen.',
        correct: 'falsch',
        explanation: 'Er öffnet heute Abend ab 19 Uhr wieder.',
        segmentIndex: 1,
      },
      {
        number: 3,
        text: 'Die Bootstour startet wegen des Windes später als geplant.',
        correct: 'richtig',
        explanation: 'Sie startet erst um 15:30 Uhr statt um 14 Uhr.',
        segmentIndex: 2,
      },
      {
        number: 4,
        text: 'Der Mietwagen muss am Sonntag nicht vollgetankt werden.',
        correct: 'falsch',
        explanation: 'Das Auto soll mit vollem Tank zurückgebracht werden.',
        segmentIndex: 3,
      },
      {
        number: 5,
        text: 'Im ruhigen Arbeitsbereich im Zug soll man nicht telefonieren.',
        correct: 'richtig',
        explanation: 'Der Zugbegleiter bittet darum, dort nicht zu telefonieren.',
        segmentIndex: 4,
      },
    ],
  },
  {
    id: 'a2-hoeren-t1-extra',
    level: 'A2',
    category: 'hoeren',
    part: 1,
    isExtra: true,
    title: 'Extraübung Teil 1 · Nachbarschaft & Haus',
    partLabel: 'Hören A2 · Extraübung · Teil 1',
    instructions:
      'Zusätzliche A2-Übung: Sie hören fünf kurze Nachrichten aus der Nachbarschaft. Entscheiden Sie: Richtig oder Falsch?',
    transcript: [
      {
        speaker: 'Nachbarin Frau Schulz',
        line: 'Hallo! Ich habe versehentlich ein Paket für Sie angenommen, weil Sie nicht zu Hause waren. Sie können es ab 18 Uhr bei mir abholen.',
      },
      {
        speaker: 'Hausverwaltung',
        line: 'Liebe Mieter, am kommenden Montag wird ab 8 Uhr der Garten hinter dem Haus gemäht. Bitte räumen Sie Stühle und Tische zur Seite.',
      },
      {
        speaker: 'Stadtteilzentrum',
        line: 'Unser Nachbarschaftsfrühstück am Sonntag beginnt um 10 Uhr. Bringen Sie gern eine Kleinigkeit mit, Kaffee und Brötchen sind schon da.',
      },
      {
        speaker: 'Reparaturservice',
        line: 'Guten Tag! Ihre Waschmaschine ist nicht kaputt, nur der Schlauch war locker. Die Reparatur hat genau zwanzig Minuten gedauert.',
      },
      {
        speaker: 'Tierheim',
        line: 'Vielen Dank für Ihre Nachricht! Wir haben heute Nachmittag eine junge graue Katze gefunden, sie trägt aber kein Halsband.',
      },
    ],
    statements: [
      {
        number: 1,
        text: 'Frau Schulz hat ein Paket für ihren Nachbarn angenommen.',
        correct: 'richtig',
        explanation: 'Das Paket kann ab 18 Uhr bei ihr abgeholt werden.',
        segmentIndex: 0,
      },
      {
        number: 2,
        text: 'Die Gartenarbeiten finden am Wochenende statt.',
        correct: 'falsch',
        explanation: 'Sie finden am kommenden Montag ab 8 Uhr statt.',
        segmentIndex: 1,
      },
      {
        number: 3,
        text: 'Beim Nachbarschaftsfrühstück muss jeder seinen eigenen Kaffee mitbringen.',
        correct: 'falsch',
        explanation: 'Kaffee und Brötchen sind bereits da.',
        segmentIndex: 2,
      },
      {
        number: 4,
        text: 'Die Waschmaschine brauchte nur einen festgemachten Schlauch.',
        correct: 'richtig',
        explanation: 'Nur der Schlauch war locker, sie ist nicht kaputt.',
        segmentIndex: 3,
      },
      {
        number: 5,
        text: 'Die gefundene Katze im Tierheim trägt ein rotes Halsband.',
        correct: 'falsch',
        explanation: 'Sie trägt kein Halsband.',
        segmentIndex: 4,
      },
    ],
  },

  // ==========================================
  // A2 HÖREN TEIL 2 (Detailverstehen · je 10 Aussagen)
  // ==========================================
  {
    id: 'a2-hoeren-t2-1',
    level: 'A2',
    category: 'hoeren',
    part: 2,
    title: 'Teil 2 · Ein Interview über Radfahren',
    partLabel: 'Hören A2 · Teil 2 · Detailverstehen',
    instructions:
      'Sie hören ein kurzes Radiogespräch mit Anna Weber über ihren Weg zur Arbeit mit dem Fahrrad. Entscheiden Sie: Richtig oder Falsch?',
    transcript: [
      {
        speaker: 'Moderator',
        line: 'Heute sprechen wir mit Anna Weber. Frau Weber, Sie fahren seit zwei Jahren jeden Tag mit dem Fahrrad ins Büro. Warum haben Sie damit angefangen?',
      },
      {
        speaker: 'Anna Weber',
        line: 'Früher bin ich immer mit dem Auto gefahren, aber morgens stand ich oft dreißig Minuten im Stau. Mit dem Fahrrad brauche ich genau fünfundzwanzig Minuten bis zu meiner Firma im Zentrum.',
      },
      {
        speaker: 'Moderator',
        line: 'Und was machen Sie, wenn es im Herbst oder Winter kalt ist und regnet?',
      },
      {
        speaker: 'Anna Weber',
        line: 'Ich habe eine sehr gute Regenjacke und warme Handschuhe gekauft. Nur wenn im Januar Schnee und Eis auf den Straßen liegen, nehme ich sicherheitshalber die S-Bahn.',
      },
      {
        speaker: 'Moderator',
        line: 'Was gefällt Ihnen an der Fahrt besonders gut?',
      },
      {
        speaker: 'Anna Weber',
        line: 'Ich fühle mich morgens sofort wach und spare außerdem jeden Monat viel Geld für Benzin und Parkgebühren. Außerdem haben wir bei der Arbeit eine schöne Dusche und sichere Fahrradplätze.',
      },
    ],
    statements: [
      {
        number: 1,
        text: 'Anna Weber fährt seit zwei Jahren mit dem Fahrrad zur Arbeit.',
        correct: 'richtig',
        explanation: 'Der Moderator erwähnt, dass sie seit zwei Jahren täglich Rad fährt.',
        segmentIndex: 0,
      },
      {
        number: 2,
        text: 'Früher ist Anna Weber immer mit dem Bus ins Büro gefahren.',
        correct: 'falsch',
        explanation: 'Früher ist sie immer mit dem Auto gefahren.',
        segmentIndex: 1,
      },
      {
        number: 3,
        text: 'Die Fahrt mit dem Fahrrad dauert 25 Minuten.',
        correct: 'richtig',
        explanation: 'Sie braucht genau 25 Minuten ins Zentrum.',
        segmentIndex: 1,
      },
      {
        number: 4,
        text: 'Ihre Firma liegt weit außerhalb der Stadt.',
        correct: 'falsch',
        explanation: 'Die Firma liegt im Zentrum.',
        segmentIndex: 1,
      },
      {
        number: 5,
        text: 'Bei leichtem Regen fährt Anna trotzdem mit dem Fahrrad.',
        correct: 'richtig',
        explanation: 'Sie hat dafür eine Regenjacke und warme Handschuhe gekauft.',
        segmentIndex: 3,
      },
      {
        number: 6,
        text: 'Bei Schnee und Eis nimmt Anna lieber die S-Bahn.',
        correct: 'richtig',
        explanation: 'Sicherheitshalber fährt sie dann mit der S-Bahn.',
        segmentIndex: 3,
      },
      {
        number: 7,
        text: 'Anna gibt jetzt mehr Geld für den Arbeitsweg aus als früher.',
        correct: 'falsch',
        explanation: 'Sie spart jeden Monat Geld für Benzin und Parkgebühren.',
        segmentIndex: 5,
      },
      {
        number: 8,
        text: 'Durch das Radfahren fühlt sich Anna morgens wacher.',
        correct: 'richtig',
        explanation: 'Sie fühlt sich morgens sofort wach.',
        segmentIndex: 5,
      },
      {
        number: 9,
        text: 'In ihrer Firma gibt es keine Abstellplätze für Fahrräder.',
        correct: 'falsch',
        explanation: 'Es gibt sichere Fahrradplätze und eine Dusche.',
        segmentIndex: 5,
      },
      {
        number: 10,
        text: 'Anna nutzt in der Firma manchmal die Dusche.',
        correct: 'richtig',
        explanation: 'Sie erwähnt positiv die schöne Dusche bei der Arbeit.',
        segmentIndex: 5,
      },
    ],
  },
  {
    id: 'a2-hoeren-t2-2',
    level: 'A2',
    category: 'hoeren',
    part: 2,
    title: 'Teil 2 · Umzug in eine neue Stadt',
    partLabel: 'Hören A2 · Teil 2 · Detailverstehen',
    instructions:
      'Sie hören ein Gespräch über den Umzug von Markus nach Hamburg. Entscheiden Sie: Richtig oder Falsch?',
    transcript: [
      {
        speaker: 'Moderatorin',
        line: 'Markus, du bist vor sechs Monaten von Nürnberg nach Hamburg gezogen. War die Wohnungssuche schwierig?',
      },
      {
        speaker: 'Markus',
        line: 'Ja, am Anfang schon! Ich habe fast zehn Wochen gesucht und viele E-Mails geschrieben. Zum Glück hat mir dann ein neuer Kollege einen Tipp gegeben.',
      },
      {
        speaker: 'Moderatorin',
        line: 'Wie sieht deine Wohnung jetzt aus?',
      },
      {
        speaker: 'Markus',
        line: 'Es ist eine helle Zweizimmerwohnung im dritten Stock mit einer kleinen Küche. Einen Balkon hat sie leider nicht, aber direkt gegenüber liegt ein schöner Stadtpark.',
      },
      {
        speaker: 'Moderatorin',
        line: 'Hast du dich in Hamburg schon eingelebt?',
      },
      {
        speaker: 'Markus',
        line: 'Ja, sehr gut! Ich habe mich in einem Sportverein angemeldet und spiele dort zweimal pro Woche Badminton. So habe ich schnell nette Leute kennengelernt.',
      },
    ],
    statements: [
      {
        number: 1,
        text: 'Markus wohnt seit sechs Monaten in Hamburg.',
        correct: 'richtig',
        explanation: 'Er ist vor sechs Monaten umgezogen.',
        segmentIndex: 0,
      },
      {
        number: 2,
        text: 'Vorher hat Markus in Berlin gewohnt.',
        correct: 'falsch',
        explanation: 'Er ist von Nürnberg nach Hamburg gezogen.',
        segmentIndex: 0,
      },
      {
        number: 3,
        text: 'Markus hat sofort nach zwei Tagen eine Wohnung gefunden.',
        correct: 'falsch',
        explanation: 'Er hat fast zehn Wochen lang gesucht.',
        segmentIndex: 1,
      },
      {
        number: 4,
        text: 'Ein Kollege hat ihm bei der Wohnungssuche geholfen.',
        correct: 'richtig',
        explanation: 'Ein neuer Kollege gab ihm den entscheidenden Tipp.',
        segmentIndex: 1,
      },
      {
        number: 5,
        text: 'Die Wohnung hat zwei Zimmer und liegt im dritten Stock.',
        correct: 'richtig',
        explanation: 'Es ist eine Zweizimmerwohnung im dritten Stock.',
        segmentIndex: 3,
      },
      {
        number: 6,
        text: 'Markus hat einen großen Balkon zum Sitzen.',
        correct: 'falsch',
        explanation: 'Die Wohnung hat leider keinen Balkon.',
        segmentIndex: 3,
      },
      {
        number: 7,
        text: 'Gegenüber der Wohnung gibt es einen Park.',
        correct: 'richtig',
        explanation: 'Direkt gegenüber liegt ein schöner Stadtpark.',
        segmentIndex: 3,
      },
      {
        number: 8,
        text: 'Markus spielt in einem Sportverein Tennis.',
        correct: 'falsch',
        explanation: 'Er spielt zweimal pro Woche Badminton.',
        segmentIndex: 5,
      },
      {
        number: 9,
        text: 'Durch den Verein hat Markus neue Bekannte gefunden.',
        correct: 'richtig',
        explanation: 'Er hat dort schnell nette Leute kennengelernt.',
        segmentIndex: 5,
      },
      {
        number: 10,
        text: 'Markus fühlt sich in Hamburg noch sehr einsam.',
        correct: 'falsch',
        explanation: 'Er hat sich schon sehr gut eingelebt.',
        segmentIndex: 5,
      },
    ],
  },
  {
    id: 'a2-hoeren-t2-3',
    level: 'A2',
    category: 'hoeren',
    part: 2,
    title: 'Teil 2 · Urlaub auf dem Bauernhof',
    partLabel: 'Hören A2 · Teil 2 · Detailverstehen',
    instructions:
      'Sie hören einen Bericht von Familie Richter über ihren Familienurlaub im Allgäu. Entscheiden Sie: Richtig oder Falsch?',
    transcript: [
      {
        speaker: 'Moderator',
        line: 'Frau Richter, Sie waren im Sommer mit Ihren zwei Kindern eine Woche auf einem Bauernhof im Allgäu. Wie war es dort?',
      },
      {
        speaker: 'Frau Richter',
        line: 'Es war traumhaft! Wir hatten eine gemütliche Ferienwohnung aus Holz. Morgens um acht Uhr stand immer frische Milch vor unserer Tür.',
      },
      {
        speaker: 'Moderator',
        line: 'Was haben die Kinder den ganzen Tag gemacht?',
      },
      {
        speaker: 'Frau Richter',
        line: 'Unsere Kinder durften dem Bauern beim Füttern der Kühe und Hühner helfen und sind oft auf den Ponys geritten. Langweilig wurde es nie.',
      },
      {
        speaker: 'Moderator',
        line: 'Und was haben Sie als Eltern unternommen?',
      },
      {
        speaker: 'Frau Richter',
        line: 'Wir haben kleine Wanderungen in den Bergen gemacht und abends auf dem Hof gegrillt. Nächstes Jahr fahren wir bestimmt wieder hin!',
      },
    ],
    statements: [
      {
        number: 1,
        text: 'Familie Richter hat eine Woche im Allgäu verbracht.',
        correct: 'richtig',
        explanation: 'Sie waren eine Woche auf einem Bauernhof im Allgäu.',
        segmentIndex: 0,
      },
      {
        number: 2,
        text: 'Die Familie hat in einem großen Stadthotel geschlafen.',
        correct: 'falsch',
        explanation: 'Sie hatten eine Ferienwohnung auf einem Bauernhof.',
        segmentIndex: 1,
      },
      {
        number: 3,
        text: 'Jeden Morgen bekamen sie frische Milch.',
        correct: 'richtig',
        explanation: 'Um acht Uhr stand frische Milch vor ihrer Tür.',
        segmentIndex: 1,
      },
      {
        number: 4,
        text: 'Die Kinder durften Tiere füttern.',
        correct: 'richtig',
        explanation: 'Sie halfen beim Füttern der Kühe und Hühner.',
        segmentIndex: 3,
      },
      {
        number: 5,
        text: 'Auf dem Bauernhof gab es keine Pferde oder Ponys.',
        correct: 'falsch',
        explanation: 'Die Kinder sind oft auf Ponys geritten.',
        segmentIndex: 3,
      },
      {
        number: 6,
        text: 'Den Kindern war im Urlaub manchmal langweilig.',
        correct: 'falsch',
        explanation: 'Frau Richter sagt ausdrücklich, dass es nie langweilig wurde.',
        segmentIndex: 3,
      },
      {
        number: 7,
        text: 'Die Eltern haben Wanderungen in den Bergen gemacht.',
        correct: 'richtig',
        explanation: 'Sie haben kleine Wanderungen unternommen.',
        segmentIndex: 5,
      },
      {
        number: 8,
        text: 'Abends hat die Familie immer im Restaurant gegessen.',
        correct: 'falsch',
        explanation: 'Abends haben sie auf dem Hof gegrillt.',
        segmentIndex: 5,
      },
      {
        number: 9,
        text: 'Familie Richter hat drei Kinder.',
        correct: 'falsch',
        explanation: 'Sie waren mit ihren zwei Kindern dort.',
        segmentIndex: 0,
      },
      {
        number: 10,
        text: 'Sie möchten diesen Urlaub gern wiederholen.',
        correct: 'richtig',
        explanation: 'Nächstes Jahr fahren sie bestimmt wieder hin.',
        segmentIndex: 5,
      },
    ],
  },

  // ==========================================
  // A2 HÖREN TEIL 3 (Selektives Verstehen · je 5 Aussagen)
  // ==========================================
  {
    id: 'a2-hoeren-t3-1',
    level: 'A2',
    category: 'hoeren',
    part: 3,
    title: 'Teil 3 · Alltag & Organisation',
    partLabel: 'Hören A2 · Teil 3 · Selektives Verstehen',
    instructions:
      'Sie hören fünf Gespräche zwischen Freunden und Bekannten. Entscheiden Sie: Richtig oder Falsch?',
    transcript: [
      {
        speaker: 'Gespräch 1 (Sabine & Jan)',
        line: 'Sabine: Jan, kannst du am Samstag beim Umzug helfen? — Jan: Vormittags arbeite ich bis 13 Uhr, aber ab 14 Uhr komme ich sehr gern!',
      },
      {
        speaker: 'Gespräch 2 (Kunde & Verkäuferin)',
        line: 'Kunde: Haben Sie diesen Pullover auch in Größe M? — Verkäuferin: In Blau leider nicht mehr, aber in Grau habe ich noch einen in Größe M.',
      },
      {
        speaker: 'Gespräch 3 (Kollegen)',
        line: 'Lea: Gehst du heute Mittag in die Kantine? — Ben: Nein, ich habe mir heute Salate und ein Käsebrot von zu Hause mitgebracht.',
      },
      {
        speaker: 'Gespräch 4 (Ehepaar)',
        line: 'Sie: Sollen wir die Zugtickets für den Urlaub heute buchen? — Er: Ja, online sind sie im Moment noch zwanzig Euro günstiger als am Schalter.',
      },
      {
        speaker: 'Gespräch 5 (Freundinnen)',
        line: 'Mona: Wie war dein neuer Yogakurs gestern Abend? — Sara: Die Lehrerin war super, aber der Raum war mir ein bisschen zu kalt.',
      },
    ],
    statements: [
      {
        number: 1,
        text: 'Jan kann am Samstagmorgen um 10 Uhr beim Umzug helfen.',
        correct: 'falsch',
        explanation: 'Er arbeitet bis 13 Uhr und kommt erst ab 14 Uhr.',
        segmentIndex: 0,
      },
      {
        number: 2,
        text: 'Den Pullover in Größe M gibt es noch in grauer Farbe.',
        correct: 'richtig',
        explanation: 'In Grau hat die Verkäuferin noch Größe M.',
        segmentIndex: 1,
      },
      {
        number: 3,
        text: 'Ben hat sich sein Mittagessen selbst mitgebracht.',
        correct: 'richtig',
        explanation: 'Er hat Salate und ein Käsebrot von zu Hause dabei.',
        segmentIndex: 2,
      },
      {
        number: 4,
        text: 'Die Zugtickets sind am Bahnhofsschalter billiger als online.',
        correct: 'falsch',
        explanation: 'Online sind sie zwanzig Euro günstiger.',
        segmentIndex: 3,
      },
      {
        number: 5,
        text: 'Sara fand die Yogalehrerin sehr gut.',
        correct: 'richtig',
        explanation: 'Sie sagt: „Die Lehrerin war super“.',
        segmentIndex: 4,
      },
    ],
  },
  {
    id: 'a2-hoeren-t3-2',
    level: 'A2',
    category: 'hoeren',
    part: 3,
    title: 'Teil 3 · Sprachschule & Hobbys',
    partLabel: 'Hören A2 · Teil 3 · Selektives Verstehen',
    instructions:
      'Sie hören fünf Gespräche über Kurse, Kultur und Freizeit. Entscheiden Sie: Richtig oder Falsch?',
    transcript: [
      {
        speaker: 'Gespräch 1 (Anmeldung)',
        line: 'Mitarbeiterin: Der A2-Kurs am Dienstag ist schon voll. Aber am Donnerstagabend haben wir noch zwei Plätze frei.',
      },
      {
        speaker: 'Gespräch 2 (Bibliothek)',
        line: 'Leser: Kann ich diese zwei Bücher noch zwei Wochen länger behalten? — Mitarbeiter: Ja klar, ich verlängere sie Ihnen gleich am Computer.',
      },
      {
        speaker: 'Gespräch 3 (Sportplatz)',
        line: 'Trainer: Nächste Woche trainieren wir wegen der Reparatur in der großen Halle erst ab 19 Uhr auf dem Außenplatz.',
      },
      {
        speaker: 'Gespräch 4 (Kino)',
        line: 'Tom: Wollen wir in die Komödie gehen? — Lisa: Eigentlich schaue ich lieber einen spannenden Krimi, der läuft um 20:15 Uhr.',
      },
      {
        speaker: 'Gespräch 5 (Garten)',
        line: 'Nachbar: Deine Tomaten sehen toll aus! — Nachbarin: Danke! Ich gieße sie jeden Abend, wenn die Sonne weg ist.',
      },
    ],
    statements: [
      {
        number: 1,
        text: 'Im A2-Kurs am Donnerstag gibt es noch freie Plätze.',
        correct: 'richtig',
        explanation: 'Am Donnerstagabend sind noch zwei Plätze frei.',
        segmentIndex: 0,
      },
      {
        number: 2,
        text: 'Der Leser muss seine Bücher heute sofort zurückgeben.',
        correct: 'falsch',
        explanation: 'Der Mitarbeiter verlängert die Bücher um zwei Wochen.',
        segmentIndex: 1,
      },
      {
        number: 3,
        text: 'Nächste Woche findet das Training draußen statt.',
        correct: 'richtig',
        explanation: 'Wegen Reparatur der Halle wird auf dem Außenplatz trainiert.',
        segmentIndex: 2,
      },
      {
        number: 4,
        text: 'Lisa möchte am liebsten eine Komödie sehen.',
        correct: 'falsch',
        explanation: 'Lisa schaut lieber einen spannenden Krimi.',
        segmentIndex: 3,
      },
      {
        number: 5,
        text: 'Die Nachbarin gießt ihre Tomaten immer am Abend.',
        correct: 'richtig',
        explanation: 'Sie gießt sie jeden Abend nach Sonnenuntergang.',
        segmentIndex: 4,
      },
    ],
  },
  {
    id: 'a2-hoeren-t3-3',
    level: 'A2',
    category: 'hoeren',
    part: 3,
    title: 'Teil 3 · Verabredungen & Einkauf',
    partLabel: 'Hören A2 · Teil 3 · Selektives Verstehen',
    instructions:
      'Sie hören fünf Alltagsdialoge beim Einkaufen und am Telefon. Entscheiden Sie: Richtig oder Falsch?',
    transcript: [
      {
        speaker: 'Gespräch 1 (Blumenladen)',
        line: 'Kunde: Haben Sie auch gelbe Rosen? — Floristin: Heute leider nicht, aber wir haben schöne gelbe Tulpen ganz frisch aus Holland.',
      },
      {
        speaker: 'Gespräch 2 (Restaurant)',
        line: 'Gast: Können wir heute Abend um 19 Uhr einen Tisch für vier Personen reservieren? — Kellner: Gern, auf welchen Namen bitte?',
      },
      {
        speaker: 'Gespräch 3 (Büro)',
        line: 'Chef: Frau Peters, haben Sie schon die neue Telefonliste ausgedruckt? — Frau Peters: Ja, sie liegt bereits auf Ihrem Schreibtisch.',
      },
      {
        speaker: 'Gespräch 4 (Technikmarkt)',
        line: 'Kundin: Wie lange habe ich Garantie auf diesen Drucker? — Verkäufer: Sie bekommen bei uns zwei Jahre Herstellergarantie inklusive Kassenbon.',
      },
      {
        speaker: 'Gespräch 5 (Freunde)',
        line: 'Paul: Kommst du morgen mit an den See? — Felix: Gern, aber ich muss um 17 Uhr wieder zurück sein, weil meine Eltern zu Besuch kommen.',
      },
    ],
    statements: [
      {
        number: 1,
        text: 'Im Blumenladen gibt es heute gelbe Rosen.',
        correct: 'falsch',
        explanation: 'Heute gibt es keine gelben Rosen, nur gelbe Tulpen.',
        segmentIndex: 0,
      },
      {
        number: 2,
        text: 'Der Gast reserviert einen Tisch für vier Personen.',
        correct: 'richtig',
        explanation: 'Er bestellt einen Tisch für vier Personen um 19 Uhr.',
        segmentIndex: 1,
      },
      {
        number: 3,
        text: 'Die Telefonliste muss erst noch gedruckt werden.',
        correct: 'falsch',
        explanation: 'Frau Peters hat sie bereits ausgedruckt und hingelegt.',
        segmentIndex: 2,
      },
      {
        number: 4,
        text: 'Auf den Drucker gibt es zwei Jahre Garantie.',
        correct: 'richtig',
        explanation: 'Der Verkäufer bestätigt zwei Jahre Garantie.',
        segmentIndex: 3,
      },
      {
        number: 5,
        text: 'Felix hat den ganzen Abend am See Zeit.',
        correct: 'falsch',
        explanation: 'Er muss um 17 Uhr wegen des Besuchs seiner Eltern zurück sein.',
        segmentIndex: 4,
      },
    ],
  },
];
