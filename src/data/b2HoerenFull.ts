import type { HoerenExercise } from '../types/exam';

export const B2_HOEREN_FULL: HoerenExercise[] = [
  // ==========================================
  // B2 HÖREN TEIL 1 (Globalverstehen · 5 Aussagen)
  // ==========================================
  {
    id: 'b2-hoeren-teil1',
    level: 'B2',
    category: 'hoeren',
    part: 1,
    title: 'Teil 1 · Nachrichten & Alltag',
    partLabel: 'Hören B2 · Teil 1 · Globalverstehen',
    instructions:
      'Sie hören fünf kurze Meldungen und Gespräche. Entscheiden Sie beim Hören, ob jede Aussage richtig oder falsch ist.',
    transcript: [
      {
        speaker: 'Meldung 1 (Verkehr & Bahn)',
        line: 'Wegen Bauarbeiten an der Brücke bei Würzburg verkehren am kommenden Wochenende zwischen 6 Uhr und 22 Uhr keine Regionalzüge auf der Strecke. Für Fahrgäste stehen jedoch alle dreißig Minuten Busse am Bahnhofsvorplatz bereit.',
      },
      {
        speaker: 'Meldung 2 (Kulturtipp)',
        line: 'Die beliebte Freiluft-Ausstellung im Stadtpark wird aufgrund des großen Besucherandrangs um drei Wochen verlängert. Der Eintritt bleibt für Jugendliche unter achtzehn Jahren weiterhin frei, Erwachsene zahlen fünf Euro.',
      },
      {
        speaker: 'Meldung 3 (Wetterwarnung)',
        line: 'In den Bergregionen oberhalb von tausend Metern sinkt die Schneefallgrenze heute Nacht deutlich. Autofahrer werden gebeten, nur mit Winterreifen zu fahren, während es in den Tälern lediglich leicht regnet.',
      },
      {
        speaker: 'Meldung 4 (Stadtbibliothek)',
        line: 'Die Zentralbibliothek modernisiert am Montag ihre Ausleihautomaten. Aus diesem Grund bleiben die Lesesäle ganztägig geschlossen; zurückgegebene Bücher können aber rund um die Uhr über die Außenklappe eingeworfen werden.',
      },
      {
        speaker: 'Meldung 5 (Sportverein)',
        line: 'Der Schwimmkurs für erwachsene Anfänger wechselt ab November vom Dienstagabend auf den Donnerstag um 19 Uhr. Bereits angemeldete Teilnehmer müssen sich nicht neu einschreiben.',
      },
    ],
    statements: [
      {
        number: 1,
        text: 'Am Wochenende fallen zwischen Würzburg und dem Zielbahnhof alle Züge ersatzlos aus.',
        correct: 'falsch',
        explanation: 'Falsch: Es verkehren alle 30 Minuten Ersatzbusse am Bahnhofsvorplatz.',
        segmentIndex: 0,
      },
      {
        number: 2,
        text: 'Jugendliche unter 18 Jahren können die Freiluft-Ausstellung kostenlos besuchen.',
        correct: 'richtig',
        explanation: 'Richtig: Der Eintritt bleibt für unter 18-Jährige frei.',
        segmentIndex: 1,
      },
      {
        number: 3,
        text: 'In den Tälern wird über Nacht starker Schneefall erwartet.',
        correct: 'falsch',
        explanation: 'Falsch: Schnee fällt oberhalb von 1000 Metern; in den Tälern regnet es leicht.',
        segmentIndex: 2,
      },
      {
        number: 4,
        text: 'Am Montag kann man ausgeliehene Bücher trotz der Schließung zurückgeben.',
        correct: 'richtig',
        explanation: 'Richtig: Die Rückgabe über die Außenklappe ist rund um die Uhr möglich.',
        segmentIndex: 3,
      },
      {
        number: 5,
        text: 'Teilnehmer des Schwimmkurses müssen sich für den neuen Termin nochmals anmelden.',
        correct: 'falsch',
        explanation: 'Falsch: Bereits angemeldete Teilnehmer müssen sich nicht neu einschreiben.',
        segmentIndex: 4,
      },
    ],
  },
  {
    id: 'b2-hoeren-teil1-medien',
    level: 'B2',
    category: 'hoeren',
    part: 1,
    title: 'Teil 1 · Medien & Gesellschaft',
    partLabel: 'Hören B2 · Teil 1 · Globalverstehen',
    instructions:
      'Sie hören fünf kurze Radiobeiträge über Gesellschaft, Medien und Konsum. Entscheiden Sie: Richtig oder Falsch?',
    transcript: [
      {
        speaker: 'Beitrag 1 (Leseverhalten)',
        line: 'Laut einer neuen Buchhandelsstudie greifen junge Erwachsene unter dreißig wieder häufiger zu gedruckten Romanen statt ausschließlich zu E-Books, weil sie abends bewusst Abstand vom Bildschirm suchen.',
      },
      {
        speaker: 'Beitrag 2 (Ehrenamt)',
        line: 'In mehreren deutschen Städten testen Hochschulen ein neues Modell: Studierende erhalten zwei Leistungspunkte für regelmäßige Nachhilfe an Grundschulen in sozial schwächeren Stadtteilen.',
      },
      {
        speaker: 'Beitrag 3 (Lebensmittel)',
        line: 'Ein Supermarktverbund kennzeichnet Obst und Gemüse mit kleinen Schönheitsfehlern ab sofort mit einem eigenen Etikett und verkauft sie dreißig Prozent günstiger, um Lebensmittelverschwendung zu bremsen.',
      },
      {
        speaker: 'Beitrag 4 (Fahrradverkehr)',
        line: 'In Bremen wird die dritte große Fahrradstraße eröffnet: Autos dürfen dort nur noch als Anlieger im Schritttempo einfahren, während Radfahrende Vorrang haben.',
      },
      {
        speaker: 'Beitrag 5 (Senioren & Digitalisierung)',
        line: 'Freiwillige Jugendliche erklären älteren Bürgerinnen jeden Mittwoch im Rathaus kostenfrei, wie man digitale Bahntickets bucht oder Online-Termine beim Bürgeramt vereinbart.',
      },
    ],
    statements: [
      {
        number: 1,
        text: 'Viele junge Erwachsene bevorzugen abends wieder gedruckte Bücher, um Bildschirme zu meiden.',
        correct: 'richtig',
        explanation: 'Richtig: Sie suchen bewusst Abstand vom Bildschirm.',
        segmentIndex: 0,
      },
      {
        number: 2,
        text: 'Studierende erhalten für die Grundschul-Nachhilfe einen regulären Stundenlohn in bar.',
        correct: 'falsch',
        explanation: 'Falsch: Sie erhalten dafür zwei Leistungspunkte im Studium.',
        segmentIndex: 1,
      },
      {
        number: 3,
        text: 'Obst mit kleinen optischen Mängeln wird in dem Supermarkt günstiger angeboten.',
        correct: 'richtig',
        explanation: 'Richtig: Es wird mit 30 Prozent Preisnachlass verkauft.',
        segmentIndex: 2,
      },
      {
        number: 4,
        text: 'Auf der neuen Bremer Fahrradstraße herrscht ein vollständiges Fahrverbot auch für Anwohner.',
        correct: 'falsch',
        explanation: 'Falsch: Anlieger dürfen im Schritttempo einfahren.',
        segmentIndex: 3,
      },
      {
        number: 5,
        text: 'Die digitale Sprechstunde für Senioren im Rathaus ist kostenpflichtig.',
        correct: 'falsch',
        explanation: 'Falsch: Jugendliche erklären die digitalen Angebote kostenfrei.',
        segmentIndex: 4,
      },
    ],
  },
  {
    id: 'b2-hoeren-teil1-arbeit',
    level: 'B2',
    category: 'hoeren',
    part: 1,
    title: 'Teil 1 · Arbeit & Mobilität',
    partLabel: 'Hören B2 · Teil 1 · Globalverstehen',
    instructions:
      'Sie hören fünf Kurzberichte zu Arbeitswelt, Mobilität und Wohnen. Entscheiden Sie: Richtig oder Falsch?',
    transcript: [
      {
        speaker: 'Beitrag 1 (Ausbildung)',
        line: 'Handwerksbetriebe in Süddeutschland bieten Azubis immer häufiger eine Vier-Tage-Woche oder Zuschüsse zum Deutschlandticket an, um mehr Schulabgänger für Berufe wie Tischler oder Elektriker zu gewinnen.',
      },
      {
        speaker: 'Beitrag 2 (Carsharing)',
        line: 'In kleineren Gemeinden unter 15.000 Einwohnern teilen sich immer öfter Nachbarschaftsvereine gemeinsam ein Elektroauto, das über eine einfache App reserviert werden kann.',
      },
      {
        speaker: 'Beitrag 3 (Bürobeleuchtung)',
        line: 'Eine arbeitsmedizinische Untersuchung zeigt, dass Tageslichtlampen in Großraumbüros im Winter die Müdigkeit am Nachmittag senken, die Konzentration jedoch erst durch regelmäßige Bewegungspausen stabil bleibt.',
      },
      {
        speaker: 'Beitrag 4 (Nachtruhe)',
        line: 'Nach Beschwerden über Lieferlärm testen Großstädte leise Elektro-Lkw für Supermarktlieferungen vor 7 Uhr morgens, damit Anwohner ungestört schlafen können.',
      },
      {
        speaker: 'Beitrag 5 (Mehrgenerationen-Wohnen)',
        line: 'In Freiburg teilen sich Studierende günstigen Wohnraum mit älteren Alleinstehenden und helfen im Gegenzug beim Einkaufen oder bei der Gartenarbeit.',
      },
    ],
    statements: [
      {
        number: 1,
        text: 'Einige Handwerksbetriebe locken Auszubildende mit Zuschüssen zum Nahverkehrsticket.',
        correct: 'richtig',
        explanation: 'Richtig: Genannt werden Vier-Tage-Woche und Zuschüsse zum Deutschlandticket.',
        segmentIndex: 0,
      },
      {
        number: 2,
        text: 'Nachbarschaftliches Carsharing existiert laut Bericht ausschließlich in Millionenstädten.',
        correct: 'falsch',
        explanation: 'Falsch: Gerade kleinere Gemeinden unter 15.000 Einwohnern nutzen dieses Modell.',
        segmentIndex: 1,
      },
      {
        number: 3,
        text: 'Tageslichtlampen allein garantieren den ganzen Tag über volle Konzentration ohne Pausen.',
        correct: 'falsch',
        explanation: 'Falsch: Erst regelmäßige Bewegungspausen halten die Konzentration stabil.',
        segmentIndex: 2,
      },
      {
        number: 4,
        text: 'Leise Elektro-Lkw sollen Anwohner vor frühem Lieferlärm schützen.',
        correct: 'richtig',
        explanation: 'Richtig: Sie werden für Lieferungen vor 7 Uhr getestet.',
        segmentIndex: 3,
      },
      {
        number: 5,
        text: 'Studierende in Freiburg übernehmen im Wohnprojekt gelegentlich Alltagshilfen für Senioren.',
        correct: 'richtig',
        explanation: 'Richtig: Sie helfen beim Einkaufen oder im Garten.',
        segmentIndex: 4,
      },
    ],
  },

  // ==========================================
  // B2 HÖREN TEIL 2 (Detailverstehen · je 10 Fragen)
  // ==========================================
  {
    id: 'b2-hoeren-teil2',
    level: 'B2',
    category: 'hoeren',
    part: 2,
    title: 'Teil 2 · Laptops im Café',
    partLabel: 'Hören B2 · Teil 2 · Detailverstehen (10 Aussagen)',
    instructions:
      'Sie hören ein Radiointerview mit der Café-Besitzerin Frau Lindner über Laptops im Café. Entscheiden Sie, ob die Aussagen richtig oder falsch sind.',
    transcript: [
      {
        speaker: 'Moderator',
        line: 'Frau Lindner, in Ihrem Café in Berlin sitzen vormittags fast alle Gäste vor ihren Laptops. Stört Sie das eigentlich?',
      },
      {
        speaker: 'Frau Lindner',
        line: 'Grundsätzlich freue ich mich über jeden Gast. Problematisch wird es nur, wenn jemand einen einzigen Espresso bestellt und dann vier Stunden lang einen großen Vierertisch blockiert, während mittags Familien keinen Platz finden.',
      },
      {
        speaker: 'Moderator',
        line: 'Haben Sie deshalb das WLAN abgeschaltet, wie man es aus anderen Städten kennt?',
      },
      {
        speaker: 'Frau Lindner',
        line: 'Nein, das wäre mir zu unfreundlich. Stattdessen haben wir zwei lange Holztische am Fenster speziell für Laptop-Nutzer eingerichtet, mit Steckdosen unter der Bank. Die kleinen runden Tische in der Mitte bleiben dagegen laptopfreie Zone für Gespräche und Kuchen.',
      },
      {
        speaker: 'Moderator',
        line: 'Wie sind die Reaktionen auf diese Aufteilung, und gilt sie auch samstags?',
      },
      {
        speaker: 'Frau Lindner',
        line: 'Erstaunlich positiv! Viele Freelancer schätzen die klare Regel, weil sie sich an den Holztischen nicht gehetzt fühlen. Am Wochenende schalten wir das Arbeits-WLAN allerdings komplett aus, damit wieder echte Kaffeehaus-Atmosphäre herrscht.',
      },
      {
        speaker: 'Moderator',
        line: 'Haben Sie beobachtet, ob durch die Regel der Umsatz gesunken ist?',
      },
      {
        speaker: 'Frau Lindner',
        line: 'Im Gegenteil: Seitdem wir zusätzlich ein günstiges Mittagsmenü für Berufstätige anbieten, bestellen auch die Laptop-Gäste mittags eine Suppe oder ein belegtes Brot und bleiben zufriedener.',
      },
      {
        speaker: 'Moderator',
        line: 'Welche Empfehlung würden Sie anderen Café-Betreibern geben?',
      },
      {
        speaker: 'Frau Lindner',
        line: 'Man sollte Regeln freundlich und offen kommunizieren – am besten mit einem kleinen Schild auf dem Tisch statt mit strengen Ermahnungen durch das Personal.',
      },
    ],
    statements: [
      {
        number: 1,
        text: 'Frau Lindner ärgert sich, wenn Gäste mit sehr wenig Konsum große Tische stundenlang besetzen.',
        correct: 'richtig',
        explanation: 'Richtig: Ein Espresso für vier Stunden an einem Vierertisch ist für sie problematisch.',
        segmentIndex: 1,
      },
      {
        number: 2,
        text: 'Das Café hat das WLAN vollständig an allen Tagen abgeschaltet.',
        correct: 'falsch',
        explanation: 'Falsch: Werktags steht weiterhin WLAN zur Verfügung.',
        segmentIndex: 3,
      },
      {
        number: 3,
        text: 'Alle Tische im Café dürfen jederzeit mit dem Laptop genutzt werden.',
        correct: 'falsch',
        explanation: 'Falsch: Die runden Tische in der Mitte sind laptopfreie Zone.',
        segmentIndex: 3,
      },
      {
        number: 4,
        text: 'An den Holztischen am Fenster gibt es eigene Steckdosen unter der Bank.',
        correct: 'richtig',
        explanation: 'Richtig: Unter der Bank befinden sich Steckdosen für Laptop-Nutzer.',
        segmentIndex: 3,
      },
      {
        number: 5,
        text: 'Viele Selbstständige empfinden die klare Tischaufteilung als unangenehm und unfreundlich.',
        correct: 'falsch',
        explanation: 'Falsch: Viele Freelancer schätzen die klare Regel, weil sie sich nicht gehetzt fühlen.',
        segmentIndex: 5,
      },
      {
        number: 6,
        text: 'Am Wochenende bleibt das Arbeits-WLAN im Café ausgeschaltet.',
        correct: 'richtig',
        explanation: 'Richtig: Samstags und sonntags wird das WLAN abgeschaltet.',
        segmentIndex: 5,
      },
      {
        number: 7,
        text: 'Durch das neue Konzept hat das Café deutlich weniger Geld verdient.',
        correct: 'falsch',
        explanation: 'Falsch: Der Umsatz ist sogar gestiegen.',
        segmentIndex: 7,
      },
      {
        number: 8,
        text: 'Viele arbeitende Gäste bestellen seit der Einführung des Mittagsmenüs auch eine Mahlzeit.',
        correct: 'richtig',
        explanation: 'Richtig: Mittags bestellen sie gern eine Suppe oder ein belegtes Brot.',
        segmentIndex: 7,
      },
      {
        number: 9,
        text: 'Frau Lindner lässt Verstöße gegen die Laptop-Regel sofort laut vom Personal rügen.',
        correct: 'falsch',
        explanation: 'Falsch: Sie bevorzugt freundliche Tischschilder statt strenger Ermahnungen.',
        segmentIndex: 9,
      },
      {
        number: 10,
        text: 'Andere Cafés sollten laut Frau Lindner ihre Hausregeln klar und höflich sichtbar machen.',
        correct: 'richtig',
        explanation: 'Richtig: Offene und freundliche Kommunikation wird empfohlen.',
        segmentIndex: 9,
      },
    ],
  },
  {
    id: 'b2-hoeren-teil2-homeoffice',
    level: 'B2',
    category: 'hoeren',
    part: 2,
    title: 'Teil 2 · Homeoffice & Teamkultur',
    partLabel: 'Hören B2 · Teil 2 · Detailverstehen (10 Aussagen)',
    instructions:
      'Sie hören ein Interview mit der Personalberaterin Frau Dr. Weber über hybrides Arbeiten in mittelständischen Firmen. Entscheiden Sie: Richtig oder Falsch?',
    transcript: [
      {
        speaker: 'Moderator',
        line: 'Frau Dr. Weber, immer mehr Betriebe rufen ihre Mitarbeitenden wieder häufiger ins Büro zurück. Warum gibt es diesen Trend?',
      },
      {
        speaker: 'Dr. Weber',
        line: 'Viele Geschäftsführungen haben bemerkt, dass neue Kolleginnen im reinen Homeoffice deutlich langsamer eingearbeitet werden. Kurze spontane Rückfragen am Schreibtisch lassen sich durch geplante Videoanrufe nur schwer ersetzen.',
      },
      {
        speaker: 'Moderator',
        line: 'Heißt das, das Homeoffice verschwindet bald wieder vollständig?',
      },
      {
        speaker: 'Dr. Weber',
        line: 'Keineswegs. Unternehmen, die eine strikte Fünf-Tage-Präsenzpflicht einführen, verlieren sofort qualifizierte Bewerber. Bewährt haben sich zwei bis drei gemeinsame Bürotage pro Woche, sogenannte Ankertage.',
      },
      {
        speaker: 'Moderator',
        line: 'Was passiert an solchen Ankertagen anders als früher im Büro?',
      },
      {
        speaker: 'Dr. Weber',
        line: 'An diesen Tagen stehen Team-Meetings, kreative Workshops und persönlicher Austausch im Vordergrund. Konzentrierte Einzelarbeit – etwa das Verfassen längerer Berichte – verlegen viele bewusst auf die Tage zu Hause.',
      },
      {
        speaker: 'Moderator',
        line: 'Brauchen Führungskräfte dafür neue Fähigkeiten?',
      },
      {
        speaker: 'Dr. Weber',
        line: 'Unbedingt! Früher galt leider oft Anwesenheit automatisch als Leistung. Heute müssen Vorgesetzte klare Ziele vereinbaren und Ergebnisse bewerten, statt Arbeitsstunden im Büro zu zählen.',
      },
      {
        speaker: 'Moderator',
        line: 'Welche Rolle spielt das Bürogebäude selbst in Zukunft?',
      },
      {
        speaker: 'Dr. Weber',
        line: 'Es verwandelt sich von einem reinen Reihen-Schreibtisch-Raum in einen Treffpunkt mit kleinen Besprechungsnischen, ruhigen Telefonkabinen und einer großen Gemeinschaftsküche.',
      },
    ],
    statements: [
      {
        number: 1,
        text: 'Neue Mitarbeitende finden sich im reinen Homeoffice oft langsamer in ihre Aufgaben ein.',
        correct: 'richtig',
        explanation: 'Richtig: Einarbeitung und spontane Rückfragen sind vor Ort leichter.',
        segmentIndex: 1,
      },
      {
        number: 2,
        text: 'Videoanrufe ersetzen den spontanen Austausch zwischen Schreibtischen vollständig problemlos.',
        correct: 'falsch',
        explanation: 'Falsch: Sie können kurze spontane Rückfragen nur schwer ersetzen.',
        segmentIndex: 1,
      },
      {
        number: 3,
        text: 'Firmen mit strenger Fünf-Tage-Büropflicht haben es schwerer auf dem Bewerbermarkt.',
        correct: 'richtig',
        explanation: 'Richtig: Sie verlieren dadurch qualifizierte Bewerber.',
        segmentIndex: 3,
      },
      {
        number: 4,
        text: 'Dr. Weber empfiehlt zwei bis drei gemeinsame Bürotage pro Woche.',
        correct: 'richtig',
        explanation: 'Richtig: Diese nennt sie Ankertage.',
        segmentIndex: 3,
      },
      {
        number: 5,
        text: 'An den Bürotagen sollten alle still für sich arbeiten und überhaupt nicht miteinander sprechen.',
        correct: 'falsch',
        explanation: 'Falsch: Im Vordergrund stehen Workshops, Meetings und Austausch.',
        segmentIndex: 5,
      },
      {
        number: 6,
        text: 'Lange, ruhige Schreibaufgaben werden häufig besser zu Hause erledigt.',
        correct: 'richtig',
        explanation: 'Richtig: Konzentrierte Einzelarbeit legen viele auf die Homeoffice-Tage.',
        segmentIndex: 5,
      },
      {
        number: 7,
        text: 'Führungskräfte sollen weiterhin vor allem kontrollieren, wer am längsten am Schreibtisch sitzt.',
        correct: 'falsch',
        explanation: 'Falsch: Entscheidend sind heute klare Ziele und Ergebnisse statt Anwesenheitszählung.',
        segmentIndex: 7,
      },
      {
        number: 8,
        text: 'Für Vorgesetzte ist Zielvereinbarung wichtiger geworden als reine Präsenzkontrolle.',
        correct: 'richtig',
        explanation: 'Richtig: Dr. Weber betont genau diesen Wandel im Führungsstil.',
        segmentIndex: 7,
      },
      {
        number: 9,
        text: 'Moderne Büros werden künftig völlig ohne Gemeinschaftsküchen gebaut.',
        correct: 'falsch',
        explanation: 'Falsch: Gemeinschaftsküchen und Treffpunkte werden sogar zentral.',
        segmentIndex: 9,
      },
      {
        number: 10,
        text: 'Kleine Telefonkabinen helfen im Büro, ungestörte Gespräche zu führen.',
        correct: 'richtig',
        explanation: 'Richtig: Ruhige Telefonkabinen gehören zur neuen Bürogestaltung.',
        segmentIndex: 9,
      },
    ],
  },
  {
    id: 'b2-hoeren-teil2-tourismus',
    level: 'B2',
    category: 'hoeren',
    part: 2,
    title: 'Teil 2 · Nachhaltiger Tourismus',
    partLabel: 'Hören B2 · Teil 2 · Detailverstehen (10 Aussagen)',
    instructions:
      'Sie hören ein Gespräch mit dem Tourismusexperten Herrn Becker über sanftes Reisen in den Alpen. Entscheiden Sie: Richtig oder Falsch?',
    transcript: [
      {
        speaker: 'Moderatorin',
        line: 'Herr Becker, viele bekannte Ferienorte in den Alpen leiden im Sommer wie im Winter unter völlig überfüllten Straßen und Wanderwegen. Wie steuern Regionen dagegen?',
      },
      {
        speaker: 'Herr Becker',
        line: 'Ein wirksames Mittel sind kostenlose Gästekarten für Bus und Bahn. Wer im Hotel übernachtet, lässt das Auto ab der Ankunft stehen und nutzt alle regionalen Bergbusse gratis.',
      },
      {
        speaker: 'Moderatorin',
        line: 'Reicht ein kostenloser Bus denn aus, um Tagestouristen zu lenken?',
      },
      {
        speaker: 'Herr Becker',
        line: 'Nicht allein. Beliebte Bergseen beschränken an sonnigen Wochenenden zusätzlich die Zahl der Parkplätze. Wer früh online ein Parkticket bucht, kommt entspannt an; spontane Ausflügler werden rechtzeitig an Park-and-Ride-Stationen geleitet.',
      },
      {
        speaker: 'Moderatorin',
        line: 'Wie reagieren Hotels und Ferienwohnungen auf den Wunsch nach mehr Nachhaltigkeit?',
      },
      {
        speaker: 'Herr Becker',
        line: 'Immer mehr Gastgeber beziehen ihre Lebensmittel direkt von umliegenden Bauernhöfen und verzichten am Frühstücksbuffet komplett auf winzige Plastikverpackungen für Butter oder Marmelade.',
      },
      {
        speaker: 'Moderatorin',
        line: 'Spielt auch die Reisezeit eine Rolle?',
      },
      {
        speaker: 'Herr Becker',
        line: 'Eine riesige! Viele Gäste entdecken heute die ruhige Nebensaison im Mai oder Oktober. Einige Gemeinden bieten dann günstige Pakete mit geführten Kräuterwanderungen oder Kochkursen an.',
      },
      {
        speaker: 'Moderatorin',
        line: 'Worauf sollten Reisende selbst bei der Planung achten?',
      },
      {
        speaker: 'Herr Becker',
        line: 'Lieber eine Woche an einem Ort bleiben und die Umgebung per Rad oder zu Fuß erkunden, statt in fünf Tagen vier verschiedene Regionen abzufahren – das spart Geld, Zeit und schont die Natur.',
      },
    ],
    statements: [
      {
        number: 1,
        text: 'Viele Alpenregionen haben besonders an schönen Tagen mit starkem Verkehrsaufkommen zu kämpfen.',
        correct: 'richtig',
        explanation: 'Richtig: Überfüllte Straßen und Wanderwege werden als Problem genannt.',
        segmentIndex: 0,
      },
      {
        number: 2,
        text: 'Übernachtungsgäste müssen in Pilotregionen für jeden regionalen Bus extra bezahlen.',
        correct: 'falsch',
        explanation: 'Falsch: Mit der Gästekarte nutzen sie Bus und Bahn kostenlos.',
        segmentIndex: 1,
      },
      {
        number: 3,
        text: 'An einigen Bergseen müssen Besucher ihren Parkplatz bereits im Voraus online buchen.',
        correct: 'richtig',
        explanation: 'Richtig: Die Parkplätze werden begrenzt und vorab online reserviert.',
        segmentIndex: 3,
      },
      {
        number: 4,
        text: 'Ohne Online-Parkticket werden Ausflügler an Park-and-Ride-Plätze umgeleitet.',
        correct: 'richtig',
        explanation: 'Richtig: Spontane Gäste werden rechtzeitig zu P+R-Stationen geleitet.',
        segmentIndex: 3,
      },
      {
        number: 5,
        text: 'Nachhaltige Hotels kaufen ihr Gemüse hauptsächlich aus weit entfernten Großlagern.',
        correct: 'falsch',
        explanation: 'Falsch: Sie beziehen Lebensmittel direkt von umliegenden Bauernhöfen.',
        segmentIndex: 5,
      },
      {
        number: 6,
        text: 'Am Frühstücksbuffet ersetzen größere Gläser zunehmend kleine Einzelverpackungen.',
        correct: 'richtig',
        explanation: 'Richtig: Auf winzige Plastikverpackungen wird verzichtet.',
        segmentIndex: 5,
      },
      {
        number: 7,
        text: 'In der Nebensaison bleiben laut Herrn Becker grundsätzlich alle Hotels geschlossen.',
        correct: 'falsch',
        explanation: 'Falsch: Viele Gäste nutzen gerade Mai und Oktober mit speziellen Paketen.',
        segmentIndex: 7,
      },
      {
        number: 8,
        text: 'Im Frühjahr und Herbst bieten einige Orte geführte Wanderungen zu günstigen Preisen an.',
        correct: 'richtig',
        explanation: 'Richtig: Es gibt günstige Pakete mit Kräuterwanderungen oder Kochkursen.',
        segmentIndex: 7,
      },
      {
        number: 9,
        text: 'Herr Becker empfiehlt, innerhalb einer Woche möglichst viele Städte kurz zu besuchen.',
        correct: 'falsch',
        explanation: 'Falsch: Er rät dazu, länger an einem einzigen Ort zu bleiben.',
        segmentIndex: 9,
      },
      {
        number: 10,
        text: 'Längere Aufenthalte an einem Ort sparen sowohl Geld als auch Belastung für die Natur.',
        correct: 'richtig',
        explanation: 'Richtig: Es spart Geld, Zeit und schont die Umwelt.',
        segmentIndex: 9,
      },
    ],
  },

  // ==========================================
  // B2 HÖREN TEIL 3 (Selektives Verstehen · je 5 Ansagen & 5 Fragen)
  // ==========================================
  {
    id: 'b2-hoeren-teil3',
    level: 'B2',
    category: 'hoeren',
    part: 3,
    title: 'Teil 3 · Durchsagen & Hinweise',
    partLabel: 'Hören B2 · Teil 3 · Selektives Verstehen',
    instructions:
      'Sie hören kurze Ansagen, Durchsagen und Veranstaltungshinweise. Entscheiden Sie, ob die Aussagen richtig oder falsch sind.',
    transcript: [
      {
        speaker: 'Ansage 1 (Museum)',
        line: 'Liebe Besucherinnen und Besucher, die Sonderausstellung über historische Brücken im zweiten Obergeschoss schließt in zwanzig Minuten. Das Museumscafé im Erdgeschoss bleibt jedoch noch bis 19 Uhr für Sie geöffnet.',
      },
      {
        speaker: 'Ansage 2 (Telefonansage Praxis)',
        line: 'Sie sind verbunden mit der Gemeinschaftspraxis am Lindenplatz. Vom 12. bis 16. Mai bleibt unsere Praxis wegen einer internen Fortbildung geschlossen. In dringenden Fällen vertritt uns Dr. Richter in der Bahnhofstraße 9.',
      },
      {
        speaker: 'Ansage 3 (Flughafen)',
        line: 'Achtung Passagiere des Fluges LH 412 nach Rom: Das Boarding verschiebt sich um 25 Minuten und findet nicht am Gate B4, sondern am Gate B12 statt.',
      },
      {
        speaker: 'Ansage 4 (Sportzentrum)',
        line: 'Wegen Wartungsarbeiten am Filtersystem bleibt das Lehrschwimmbecken am Mittwochvormittag gesperrt. Alle Fitnessräume im Obergeschoss können wie gewohnt ab 7 Uhr genutzt werden.',
      },
      {
        speaker: 'Ansage 5 (Buchhandlung)',
        line: 'Die Autorenlesung mit Klara Sommer muss heute Abend krankheitsbedingt leider entfallen. Bereits erworbene Eintrittskarten werden an der Kasse vollständig erstattet oder behalten für den Ersatztermin im Juni ihre Gültigkeit.',
      },
    ],
    statements: [
      {
        number: 1,
        text: 'Das Museumscafé schließt heute bereits in zwanzig Minuten.',
        correct: 'falsch',
        explanation: 'Falsch: Nur die Sonderausstellung schließt in 20 Minuten; das Café bleibt bis 19 Uhr offen.',
        segmentIndex: 0,
      },
      {
        number: 2,
        text: 'Während der Praxisschließung übernimmt Dr. Richter die Vertretung.',
        correct: 'richtig',
        explanation: 'Richtig: Dr. Richter in der Bahnhofstraße 9 übernimmt dringende Fälle.',
        segmentIndex: 1,
      },
      {
        number: 3,
        text: 'Der Flug nach Rom startet wie geplant am Gate B4.',
        correct: 'falsch',
        explanation: 'Falsch: Das Gate wurde auf B12 verlegt.',
        segmentIndex: 2,
      },
      {
        number: 4,
        text: 'Die Fitnessräume im Sportzentrum sind am Mittwochvormittag regulär geöffnet.',
        correct: 'richtig',
        explanation: 'Richtig: Nur das Lehrschwimmbecken ist gesperrt.',
        segmentIndex: 3,
      },
      {
        number: 5,
        text: 'Bereits gekaufte Tickets für die Lesung können nicht zurückgegeben werden.',
        correct: 'falsch',
        explanation: 'Falsch: Sie werden entweder vollständig erstattet oder bleiben für Juni gültig.',
        segmentIndex: 4,
      },
    ],
  },
  {
    id: 'b2-hoeren-teil3-kultur',
    level: 'B2',
    category: 'hoeren',
    part: 3,
    title: 'Teil 3 · Veranstaltungen & Bahn',
    partLabel: 'Hören B2 · Teil 3 · Selektives Verstehen',
    instructions:
      'Sie hören fünf aktuelle Mitteilungen zu Bahnverkehr, Oper und Stadtservice. Entscheiden Sie: Richtig oder Falsch?',
    transcript: [
      {
        speaker: 'Mitteilung 1 (Opernhaus)',
        line: 'Liebe Operngäste, die heutige Vorstellung von „Die Zauberflöte“ beginnt zehn Minuten später, weil ein Teil der Besucher wegen eines Staus auf der Ringstraße verspätet eintrifft.',
      },
      {
        speaker: 'Mitteilung 2 (Fernverkehr)',
        line: 'Fahrgäste des IC 2045 nach Köln werden gebeten, den Zugabschnitt B nicht zu betreten. Eine Tür im Wagen 11 ist defekt und bleibt während der Fahrt verschlossen.',
      },
      {
        speaker: 'Mitteilung 3 (Bürgeramt)',
        line: 'Ab kommenden Montag bietet das Bürgeramt Nord jeden ersten Donnerstag im Monat verlängerte Sprechzeiten bis 20 Uhr an. Eine Online-Terminbuchung bleibt jedoch erforderlich.',
      },
      {
        speaker: 'Mitteilung 4 (Botanischer Garten)',
        line: 'Das große Tropenhaus im Botanischen Garten wird am Freitag nach sechsmonatiger Sanierung wiedereröffnet. Am Eröffnungswochenende finden stündliche Kurzführungen ohne Aufpreis statt.',
      },
      {
        speaker: 'Mitteilung 5 (Kunsthalle)',
        line: 'Bitte beachten Sie, dass große Rucksäcke und Regenschirme aus Sicherheitsgründen vor Betreten der Ausstellungsräume kostenlos an der Garderobe abgegeben werden müssen.',
      },
    ],
    statements: [
      {
        number: 1,
        text: 'Die Opernvorstellung beginnt heute wegen eines technischen Defekts eine Stunde später.',
        correct: 'falsch',
        explanation: 'Falsch: Sie startet nur zehn Minuten später wegen eines Verkehrsstaus.',
        segmentIndex: 0,
      },
      {
        number: 2,
        text: 'Im Zug nach Köln ist im Wagen 11 eine Tür defekt.',
        correct: 'richtig',
        explanation: 'Richtig: Die defekte Tür bleibt während der Fahrt verschlossen.',
        segmentIndex: 1,
      },
      {
        number: 3,
        text: 'Am langen Donnerstag im Bürgeramt Nord kann man künftig ohne Termin erscheinen.',
        correct: 'falsch',
        explanation: 'Falsch: Eine Online-Terminbuchung bleibt erforderlich.',
        segmentIndex: 2,
      },
      {
        number: 4,
        text: 'Die Kurzführungen im wiedereröffneten Tropenhaus kosten nichts extra.',
        correct: 'richtig',
        explanation: 'Richtig: Sie finden am Wochenende ohne Aufpreis statt.',
        segmentIndex: 3,
      },
      {
        number: 5,
        text: 'Für die Abgabe von Rucksäcken in der Kunsthalle zahlt man zwei Euro Gebühr.',
        correct: 'falsch',
        explanation: 'Falsch: Die Garderobe ist kostenlos.',
        segmentIndex: 4,
      },
    ],
  },
  {
    id: 'b2-hoeren-teil3-service',
    level: 'B2',
    category: 'hoeren',
    part: 3,
    title: 'Teil 3 · Service, Wetter & Termine',
    partLabel: 'Hören B2 · Teil 3 · Selektives Verstehen',
    instructions:
      'Sie hören fünf kurze Service- und Radiohinweise. Entscheiden Sie: Richtig oder Falsch?',
    transcript: [
      {
        speaker: 'Hinweis 1 (Wetterdienst)',
        line: 'Der Deutsche Wetterdienst meldet für heute Nachmittag kräftige Windböen an der Nordseeküste. Fährverbindungen zu den kleineren Halligen können vorübergehend ausfallen.',
      },
      {
        speaker: 'Hinweis 2 (Elektromarkt)',
        line: 'Wichtige Kundeninfo: Unser Abhollager im Erdgeschoss schließt heute ausnahmsweise bereits um 18:30 Uhr, während die Verkaufsfläche noch bis 20 Uhr geöffnet bleibt.',
      },
      {
        speaker: 'Hinweis 3 (Hochschule)',
        line: 'Studieninteressierte können sich noch bis zum 15. Juli für zulassungsfreie Bachelorstudiengänge online einschreiben. Beratungsgespräche bietet das Studierendensekretariat täglich telefonisch an.',
      },
      {
        speaker: 'Hinweis 4 (Kundenservice Bank)',
        line: 'Herzlich willkommen bei der Stadtbank. Bei Verlust Ihrer Girokarte wählen Sie bitte sofort die Taste 1 für die automatische Kartensperrung, für allgemeine Fragen bleiben Sie in der Leitung.',
      },
      {
        speaker: 'Hinweis 5 (Radrennen)',
        line: 'Am Sonntagvormittag zwischen 8 und 13 Uhr bleibt die Rheinpromenade wegen des jährlichen Halbmarathons für Autos gesperrt. Fußgänger und Anwohner können die Querungen nutzen.',
      },
    ],
    statements: [
      {
        number: 1,
        text: 'Wegen starken Windes könnten an der Nordsee einzelne Fähren ausfallen.',
        correct: 'richtig',
        explanation: 'Richtig: Kräftige Böen können Fährverbindungen vorübergehend unterbrechen.',
        segmentIndex: 0,
      },
      {
        number: 2,
        text: 'Im Elektromarkt schließen Lager und Verkaufsräume heute gleichzeitig um 18:30 Uhr.',
        correct: 'falsch',
        explanation: 'Falsch: Nur das Abhollager schließt um 18:30 Uhr, der Verkauf bleibt bis 20 Uhr offen.',
        segmentIndex: 1,
      },
      {
        number: 3,
        text: 'Eine Einschreibung für zulassungsfreie Fächer ist bis Mitte Juli online möglich.',
        correct: 'richtig',
        explanation: 'Richtig: Frist ist der 15. Juli.',
        segmentIndex: 2,
      },
      {
        number: 4,
        text: 'Wer eine verlorene Karte sperren möchte, muss bei der Stadtbank zunächst die Taste 1 drücken.',
        correct: 'richtig',
        explanation: 'Richtig: Taste 1 führt zur automatischen Kartensperrung.',
        segmentIndex: 3,
      },
      {
        number: 5,
        text: 'Die Rheinpromenade ist am Sonntag den ganzen Abend lang für Fußgänger gesperrt.',
        correct: 'falsch',
        explanation: 'Falsch: Sie ist vormittags von 8 bis 13 Uhr für Autos gesperrt; Fußgänger dürfen passieren.',
        segmentIndex: 4,
      },
    ],
  },

  // ==========================================
  // B2 TÜRKEI HÖREN (المواضيع الجديدة) · Teil 1, Teil 2, Teil 3
  // ==========================================
  {
    id: 'b2-hoeren-tr-teil1',
    level: 'B2',
    category: 'hoeren',
    part: 1,
    groupLabel: 'Türkei Hören (المواضيع الجديدة)',
    title: 'Türkei Hören · Teil 1',
    partLabel: 'Türkei Hören (المواضيع الجديدة) · Teil 1',
    instructions:
      'Sie hören fünf kurze Berichte aus aktuellen Prüfungsthemen. Entscheiden Sie, ob jede Aussage richtig oder falsch ist.',
    transcript: [
      {
        speaker: 'Beitrag 1 (Nachtzüge)',
        line: 'Immer mehr Reisende entdecken bequeme Schlafwagenverbindungen durch Mitteleuropa. Wer früh bucht, bezahlt für eine Fahrt über Nacht oft weniger als für einen kurzfristigen Inlandsflug mit Gepäckzuschlag.',
      },
      {
        speaker: 'Beitrag 2 (Stadtimkerei)',
        line: 'Auf den Dächern von Hotels und Ministerien stehen in Wien mittlerweile hunderte Bienenstöcke. Da in Parks keine Pestizide gesprüht werden, liefern Stadthonig-Völker überraschend große Erträge.',
      },
      {
        speaker: 'Beitrag 3 (Bibliothek der Dinge)',
        line: 'In München leihen Anwohner neben Büchern längst auch Bohrmaschinen, Nähmaschinen oder Zelte kostenlos mit ihrem Büchereiausweis aus.',
      },
      {
        speaker: 'Beitrag 4 (Trinkwasserbrunnen)',
        line: 'Um in heißen Sommern Einwegflaschen einzusparen, haben mehrere Städte hundert zusätzliche kostenlose Trinkwasserbrunnen entlang belebter Fußgängerzonen installiert.',
      },
      {
        speaker: 'Beitrag 5 (Reparatur-Cafés)',
        line: 'Ehrenamtliche Techniker helfen am ersten Samstag im Monat bei Kaffee und Kuchen dabei, Toaster, Lampen oder Kaffeemaschinen wieder flottzumachen – gezahlt wird lediglich Materialaufwand.',
      },
    ],
    statements: [
      {
        number: 1,
        text: 'Frühbucher zahlen im Nachtzug häufig weniger als für einen späten Inlandsflug.',
        correct: 'richtig',
        explanation: 'Richtig: Der Beitrag hebt den Preisvorteil bei früher Buchung hervor.',
        segmentIndex: 0,
      },
      {
        number: 2,
        text: 'Stadthonig enthält laut Bericht mehr Pestizide als Honig vom Land.',
        correct: 'falsch',
        explanation: 'Falsch: In städtischen Parks werden keine Pestizide gesprüht.',
        segmentIndex: 1,
      },
      {
        number: 3,
        text: 'In München braucht man für das Ausleihen von Werkzeugen keinen eigenen Spezialausweis.',
        correct: 'richtig',
        explanation: 'Richtig: Der normale Büchereiausweis genügt.',
        segmentIndex: 2,
      },
      {
        number: 4,
        text: 'An den neuen Trinkwasserbrunnen zahlt man 50 Cent pro Flasche.',
        correct: 'falsch',
        explanation: 'Falsch: Das Trinkwasser an den Brunnen ist kostenlos.',
        segmentIndex: 3,
      },
      {
        number: 5,
        text: 'Im Reparatur-Café muss nur eventuelles Ersatzmaterial bezahlt werden.',
        correct: 'richtig',
        explanation: 'Richtig: Die Hilfe ist ehrenamtlich, gezahlt wird nur Materialaufwand.',
        segmentIndex: 4,
      },
    ],
  },
  {
    id: 'b2-hoeren-tr-teil2',
    level: 'B2',
    category: 'hoeren',
    part: 2,
    groupLabel: 'Türkei Hören (المواضيع الجديدة)',
    title: 'Türkei Hören · Teil 2',
    partLabel: 'Türkei Hören (المواضيع الجديدة) · Teil 2 (10 Aussagen)',
    instructions:
      'Sie hören ein ausführliches Gespräch mit dem Energieberater Herrn Seidel über Balkonsolar und Energiekosten im Alltag. Entscheiden Sie, ob jede Aussage richtig oder falsch ist.',
    transcript: [
      {
        speaker: 'Moderatorin',
        line: 'Herr Seidel, viele Mieter fragen sich, ob sich ein kleines Balkonkraftwerk überhaupt lohnt. Wie schätzen Sie das aktuell ein?',
      },
      {
        speaker: 'Herr Seidel',
        line: 'Absolut! Zwei Module decken tagsüber bereits Kühlschrank, WLAN-Router und Stand-by-Geräte ab. Die Anschaffungskosten haben sich meist nach drei bis vier Jahren amortisiert.',
      },
      {
        speaker: 'Moderatorin',
        line: 'Braucht man für die Montage am Geländer einen Elektriker?',
      },
      {
        speaker: 'Herr Seidel',
        line: 'Nein, moderne Sets steckt man einfach in eine normale Haushaltssteckdose. Man sollte lediglich vorher kurz mit der Hausverwaltung klären, dass das Geländer sicher verschraubt werden darf.',
      },
      {
        speaker: 'Moderatorin',
        line: 'Muss man die Anlage danach bei Behörden anmelden?',
      },
      {
        speaker: 'Herr Seidel',
        line: 'Eine kurze Online-Registrierung im offiziellen Marktstammdatenregister dauert heute höchstens fünf Minuten. Früher benötigte man zusätzlich ein aufwendiges Formular beim Netzbetreiber – das entfällt inzwischen.',
      },
      {
        speaker: 'Moderatorin',
        line: 'Was passiert mit dem Strom, wenn man mittags gar nicht zu Hause ist?',
      },
      {
        speaker: 'Herr Seidel',
        line: 'Überschüssiger Strom fließt ohne Vergütung ins allgemeine Hausnetz. Deshalb lohnt es sich, die Waschmaschine oder den Geschirrspüler per Zeitschaltuhr genau in die sonnigen Mittagsstunden zu legen.',
      },
      {
        speaker: 'Moderatorin',
        line: 'Und wie sieht es auf schattigen Nordbalkonen aus?',
      },
      {
        speaker: 'Herr Seidel',
        line: 'Dort ist der Ertrag leider deutlich geringer. Wer seinen Balkon Richtung Süden, Osten oder Westen ausgerichtet hat, erzielt dagegen auch im Frühling und Herbst zuverlässig Strom.',
      },
    ],
    statements: [
      {
        number: 1,
        text: 'Laut Herrn Seidel dauert es mindestens zehn Jahre, bis sich Balkonmodule rechnen.',
        correct: 'falsch',
        explanation: 'Falsch: Die Kosten amortisieren sich meist nach drei bis vier Jahren.',
        segmentIndex: 1,
      },
      {
        number: 2,
        text: 'Balkonsolar liefert tagsüber Strom für Grundgeräte wie Kühlschrank und Router.',
        correct: 'richtig',
        explanation: 'Richtig: Genau diese Dauerverbraucher werden tagsüber abgedeckt.',
        segmentIndex: 1,
      },
      {
        number: 3,
        text: 'Mieter müssen vor dem Anschließen zwingend eine neue Starkstromleitung verlegen lassen.',
        correct: 'falsch',
        explanation: 'Falsch: Moderne Sets passen in eine normale Haushaltssteckdose.',
        segmentIndex: 3,
      },
      {
        number: 4,
        text: 'Vor der Befestigung am Geländer sollte die Hausverwaltung informiert werden.',
        correct: 'richtig',
        explanation: 'Richtig: Eine kurze Abstimmung zur sicheren Montage wird empfohlen.',
        segmentIndex: 3,
      },
      {
        number: 5,
        text: 'Die Online-Registrierung dauert etwa zwei Stunden mit dem Steuerberater.',
        correct: 'falsch',
        explanation: 'Falsch: Sie dauert online höchstens fünf Minuten.',
        segmentIndex: 5,
      },
      {
        number: 6,
        text: 'Ein separates Anmeldeformular beim örtlichen Netzbetreiber wird heute nicht mehr verlangt.',
        correct: 'richtig',
        explanation: 'Richtig: Das zusätzliche Formular beim Netzbetreiber entfällt.',
        segmentIndex: 5,
      },
      {
        number: 7,
        text: 'Für ungenutzten Strom aus dem Balkonkraftwerk erhält man monatlich viel Geld ausgezahlt.',
        correct: 'falsch',
        explanation: 'Falsch: Überschüssiger Strom fließt ohne Vergütung ins Netz.',
        segmentIndex: 7,
      },
      {
        number: 8,
        text: 'Herr Seidel rät dazu, die Waschmaschine mittags bei Sonnenschein laufen zu lassen.',
        correct: 'richtig',
        explanation: 'Richtig: So nutzt man den selbst erzeugten Strom direkt aus.',
        segmentIndex: 7,
      },
      {
        number: 9,
        text: 'Nordbalkone produzieren genauso viel Strom wie Südbalkone.',
        correct: 'falsch',
        explanation: 'Falsch: Auf schattigen Nordbalkonen ist der Ertrag deutlich geringer.',
        segmentIndex: 9,
      },
      {
        number: 10,
        text: 'Auch Ost- und Westbalkone liefern im Frühling und Herbst zuverlässig Energie.',
        correct: 'richtig',
        explanation: 'Richtig: Süd-, Ost- und Westausrichtung bringen gute Erträge.',
        segmentIndex: 9,
      },
    ],
  },
  {
    id: 'b2-hoeren-tr-teil3',
    level: 'B2',
    category: 'hoeren',
    part: 3,
    groupLabel: 'Türkei Hören (المواضيع الجديدة)',
    title: 'Türkei Hören · Teil 3',
    partLabel: 'Türkei Hören (المواضيع الجديدة) · Teil 3',
    instructions:
      'Sie hören fünf aktuelle Meldungen zu Reisen, Freizeit und Weiterbildung. Entscheiden Sie, ob jede Aussage richtig oder falsch ist.',
    transcript: [
      {
        speaker: 'Meldung 1',
        line: 'Die Volkshochschule bietet ab kommenden Monat kostenlose Schnupperabende für digitale Fotografie an. Kameras können während des Kurses vor Ort ausgeliehen werden.',
      },
      {
        speaker: 'Meldung 2',
        line: 'Auf der Fähre zur Insel Amrum entfällt ab Freitag wegen Niedrigwassers die letzte Spätverbindung um 21:30 Uhr. Alle Tagesfahrten finden planmäßig statt.',
      },
      {
        speaker: 'Meldung 3',
        line: 'Das neue Nachbarschaftshaus sucht freiwillige Vorlesepaten für Grundschulkinder jeden Mittwochnachmittag zwischen 15 und 17 Uhr.',
      },
      {
        speaker: 'Meldung 4',
        line: 'Aufgrund starker Nachfrage verlängert das Freilichttheater die Spielzeit von „Sommernacht“ um zwei zusätzliche Aufführungen am kommenden Wochenende.',
      },
      {
        speaker: 'Meldung 5',
        line: 'Am Hauptbahnhof steht seit heute eine kostenfreie Fahrrad-Servicestation mit Luftpumpe und Innensechskantschlüsseln rund um die Uhr direkt neben Ausgang Ost bereit.',
      },
    ],
    statements: [
      {
        number: 1,
        text: 'Teilnehmer des Fotokurses müssen zwingend eine eigene Spiegelreflexkamera mitbringen.',
        correct: 'falsch',
        explanation: 'Falsch: Kameras können vor Ort ausgeliehen werden.',
        segmentIndex: 0,
      },
      {
        number: 2,
        text: 'Die Fähre nach Amrum fällt den gesamten Tag über aus.',
        correct: 'falsch',
        explanation: 'Falsch: Alle Tagesfahrten finden planmäßig statt; nur 21:30 Uhr entfällt.',
        segmentIndex: 1,
      },
      {
        number: 3,
        text: 'Das Nachbarschaftshaus sucht ehrenamtliche Helfer für Mittwochnachmittage.',
        correct: 'richtig',
        explanation: 'Richtig: Es werden freiwillige Vorlesepaten für Mittwoch 15–17 Uhr gesucht.',
        segmentIndex: 2,
      },
      {
        number: 4,
        text: 'Das Freilichttheater zeigt „Sommernacht“ zwei weitere Male am Wochenende.',
        correct: 'richtig',
        explanation: 'Richtig: Die Spielzeit wurde um zwei Zusatzaufführungen verlängert.',
        segmentIndex: 3,
      },
      {
        number: 5,
        text: 'Die neue Fahrrad-Servicestation am Ausgang Ost ist kostenlos und rund um die Uhr zugänglich.',
        correct: 'richtig',
        explanation: 'Richtig: Sie steht kostenfrei und jederzeit bereit.',
        segmentIndex: 4,
      },
    ],
  },
];
