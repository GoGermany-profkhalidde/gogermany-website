import { TelcListeningTask } from '../../types/telcSimulator';

export const TELC_LISTENING_TASKS: TelcListeningTask[] = [
  // ======================== TEIL 1: GLOBALVERSTEHEN (4 Aufgaben) ========================
  {
    id: 'telc-hv-1',
    numberLabel: 'HV 1',
    level: 'B2',
    part: 1,
    partLabel: 'Teil 1: Globalverstehen',
    title: 'Kurznachricht: Neues Nachtzug-Netz in Europa',
    contextLabel: 'Radionachrichten · Wirtschaft & Verkehr',
    audioScript:
      'Und nun zu einer Meldung aus dem Verkehrsbereich: Immer mehr Reisende in Deutschland entscheiden sich für klimafreundliche Nachtzüge in europäische Nachbarländer. Die großen Bahngesellschaften planen daher, ab dem kommenden Winterfahrplan drei neue Direktverbindungen von München und Frankfurt nach Paris, Mailand und Wien einzuführen. Zwar sind die Schlafwagenabteile derzeit noch deutlich teurer als viele Billigflüge, dennoch waren die Züge im vergangenen Sommer fast vollständig ausgebucht. Verkehrsverbände fordern nun eine Senkung der Streckengebühren, damit Bahnreisen über Nacht künftig auch für Familien bezahlbarer werden.',
    questionType: 'rf',
    statementOrQuestion:
      'Aufgrund der hohen Nachfrage sollen bald weitere direkte Nachtzugverbindungen zwischen Deutschland und europäischen Großstädten eingerichtet werden.',
    options: [
      { key: 'R', label: 'Richtig' },
      { key: 'F', label: 'Falsch' },
    ],
    correctKey: 'R',
    explanation:
      'Im Hörtext heißt es, dass die Bahngesellschaften wegen der hohen Nachfrage ab dem Winterfahrplan drei neue Direktverbindungen nach Paris, Mailand und Wien einführen wollen.',
    points: 5,
  },
  {
    id: 'telc-hv-2',
    numberLabel: 'HV 2',
    level: 'B2',
    part: 1,
    partLabel: 'Teil 1: Globalverstehen',
    title: 'Radiobeitrag: Weniger Lebensmittelverschwendung durch Apps',
    contextLabel: 'Verbrauchermagazin · Nachhaltigkeit',
    audioScript:
      'Jedes Jahr landen in deutschen Bäckereien, Supermärkten und Restaurants tausende Tonnen einwandfreier Lebensmittel im Müll, weil sie kurz vor Ladenschluss nicht mehr verkauft wurden. Eine Smartphone-App bringt nun Betriebe und preisbewusste Kunden zusammen: Über die Anwendung können Nutzer am späten Nachmittag Überraschungstüten mit Brot, Gemüse oder warmen Speisen zum halben Preis reservieren. Obwohl das Konzept ursprünglich vor allem Studierende ansprach, nutzen heute Menschen aller Altersgruppen den Service. Einziger Nachteil: Man erfährt erst bei der Abholung genau, welche Produkte in der Tüte sind.',
    questionType: 'rf',
    statementOrQuestion:
      'Kunden können in der App bereits vor der Reservierung jedes einzelne Lebensmittel in ihrer Tüte genau auswählen.',
    options: [
      { key: 'R', label: 'Richtig' },
      { key: 'F', label: 'Falsch' },
    ],
    correctKey: 'F',
    explanation:
      'Falsch: Im letzten Satz wird ausdrücklich gesagt, dass man „erst bei der Abholung genau erfährt, welche Produkte in der Tüte sind“ (Überraschungstüten).',
    points: 5,
  },
  {
    id: 'telc-hv-3',
    numberLabel: 'HV 3',
    level: 'B1',
    part: 1,
    partLabel: 'Teil 1: Globalverstehen',
    title: 'Kurzmeldung: Kostenloser Museumssonntag in der Innenstadt',
    contextLabel: 'Lokalradio · Kultur & Freizeit',
    audioScript:
      'Gute Nachrichten für alle Kulturfans in unserer Stadt: Ab diesem Monat öffnen das Stadtmuseum, die Kunsthalle und das Naturkundemuseum jeden ersten Sonntag im Monat ihre Türen kostenlos für alle Besucherinnen und Besucher. Die Stadtverwaltung möchte damit besonders Familien und junge Leute erreichen, die sonst selten ein Museum besuchen. Eine vorherige Anmeldung ist nur für die beliebten Kinderführungen am Nachmittag nötig. Für den normalen Ausstellungsbesuch können Sie einfach spontan zwischen zehn und achtzehn Uhr vorbeikommen.',
    questionType: 'rf',
    statementOrQuestion:
      'Alle Besucher müssen sich vor dem kostenlosen Museumssonntag online anmelden, um die Ausstellungen sehen zu dürfen.',
    options: [
      { key: 'R', label: 'Richtig' },
      { key: 'F', label: 'Falsch' },
    ],
    correctKey: 'F',
    explanation:
      'Falsch: Eine vorherige Anmeldung ist nur für die Kinderführungen am Nachmittag erforderlich; für den normalen Ausstellungsbesuch kann man spontan kommen.',
    points: 5,
  },
  {
    id: 'telc-hv-4',
    numberLabel: 'HV 4',
    level: 'B1',
    part: 1,
    partLabel: 'Teil 1: Globalverstehen',
    title: 'Statement: Mehr Grün auf Schuldächern',
    contextLabel: 'Regionalnachrichten · Umwelt',
    audioScript:
      'In diesem Sommer haben zwölf Schulen in unserer Region damit begonnen, ihre flachen Dächer mit pflegeleichten Pflanzen und Wildblumen zu begrünen. Die Stadt übernimmt dabei achtzig Prozent der Baukosten. Laut dem Umweltamt bieten die begrünten Dächer nicht nur Lebensraum für Bienen und Insekten, sondern sorgen auch dafür, dass sich die Klassenräume im obersten Stockwerk an heißen Tagen weniger stark aufheizen. Gleichzeitig speichern die Pflanzen bei starkem Regen einen großen Teil des Wassers.',
    questionType: 'rf',
    statementOrQuestion:
      'Die neuen Pflanzendächer auf den Schulen helfen sowohl Insekten als auch gegen zu hohe Temperaturen in den oberen Klassenzimmern.',
    options: [
      { key: 'R', label: 'Richtig' },
      { key: 'F', label: 'Falsch' },
    ],
    correctKey: 'R',
    explanation:
      'Richtig: Das Umweltamt nennt beide Vorteile – Lebensraum für Bienen und Insekten sowie kühlere Klassenräume im obersten Stockwerk.',
    points: 5,
  },

  // ======================== TEIL 2: DETAILVERSTEHEN (3 Aufgaben) ========================
  {
    id: 'telc-hv-5',
    numberLabel: 'HV 5',
    level: 'B2',
    part: 2,
    partLabel: 'Teil 2: Detailverstehen',
    title: 'Radiointerview: Quereinstieg ins Handwerk',
    contextLabel: 'Wirtschaftsinterview · Beruf & Karriere',
    audioScript:
      'Moderatorin: Herr Lindemann, Sie haben zehn Jahre lang als Betriebswirt im Büro gearbeitet und vor drei Jahren eine Ausbildung zum Tischler begonnen. Was hat Sie zu diesem ungewöhnlichen Schritt bewegt? — Herr Lindemann: Ehrlich gesagt hat mir irgendwann das sichtbare Ergebnis meiner Arbeit gefehlt. Ich habe täglich stundenlang Tabellen ausgewertet und E-Mails beantwortet, aber am Abend hatte ich das Gefühl, nichts Greifbares geschaffen zu haben. Als ich privat einen Esstisch gebaut habe, merkte ich, wie glücklich mich die Arbeit mit Holz macht. — Moderatorin: War die Umstellung finanziell nicht sehr schwierig? — Herr Lindemann: Am Anfang war es natürlich ein großer Einschnitt, weil die Ausbildungsvergütung deutlich unter meinem früheren Gehalt lag. Deshalb habe ich vorher zwei Jahre lang gezielt Geld gespart. Heute, mit eigenem Meisterbrief, habe ich volle Auftragsbücher und verdiene wieder sehr gut. Meine kaufmännische Erfahrung hilft mir enorm bei der Buchhaltung und im Kundengespräch.',
    questionType: 'mc',
    statementOrQuestion: 'Welchen Hauptgrund nennt Herr Lindemann für seinen Berufswechsel zum Tischler?',
    options: [
      {
        key: 'a',
        label: 'Er hat seinen früheren Bürojob wegen einer Firmenschließung verloren.',
      },
      {
        key: 'b',
        label: 'Er vermisste bei seiner Bürotätigkeit greifbare, sichtbare Arbeitsergebnisse.',
      },
      {
        key: 'c',
        label: 'Er wollte sofort deutlich mehr Geld verdienen als im kaufmännischen Bereich.',
      },
    ],
    correctKey: 'b',
    explanation:
      'Herr Lindemann erklärt, dass ihm im Büro das sichtbare Ergebnis fehlte und er am Abend das Gefühl hatte, nichts Greifbares geschaffen zu haben.',
    points: 5,
  },
  {
    id: 'telc-hv-6',
    numberLabel: 'HV 6',
    level: 'B2',
    part: 2,
    partLabel: 'Teil 2: Detailverstehen',
    title: 'Reportage: Digitales Lernen im Studium',
    contextLabel: 'Bildungsreportage · Hochschule',
    audioScript:
      'An vielen deutschen Universitäten hat sich der Vorlesungsalltag in den letzten Jahren stark gewandelt. Aufgezeichnete Vorlesungen, digitale Skripte und Online-Übungsgruppen gehören heute zum Standard. Die Bildungsforscherin Dr. Katrin Meyer hat über zweitausend Studierende befragt, wie sie diese Entwicklung erleben. Das Ergebnis ist differenziert: Besonders Studierende mit Nebenjob oder Kindern schätzen die zeitliche Flexibilität enorm, weil sie schwierige Erklärungen abends noch einmal in Ruhe wiederholen können. Gleichzeitig klagen fast sechzig Prozent der Befragten darüber, dass sie sich im reinen Online-Studium oft isoliert fühlen und seltener Fragen stellen als im Hörsaal. Dr. Meyer empfiehlt Hochschulen daher ein kombiniertes Modell: Theorie online flexibel bereitstellen, aber Seminare und Diskussionen unbedingt wieder vor Ort abhalten.',
    questionType: 'mc',
    statementOrQuestion: 'Welches Modell empfiehlt Dr. Katrin Meyer den Hochschulen aufgrund ihrer Studie?',
    options: [
      {
        key: 'a',
        label:
          'Alle Vorlesungen und Seminare wieder ausschließlich im Hörsaal ohne digitale Angebote abzuhalten.',
      },
      {
        key: 'b',
        label: 'Das gesamte Studium komplett auf flexible Online-Videos umzustellen.',
      },
      {
        key: 'c',
        label:
          'Digitale Theorieangebote mit persönlichen Seminaren und Diskussionen vor Ort zu kombinieren.',
      },
    ],
    correctKey: 'c',
    explanation:
      'Dr. Meyer plädiert ausdrücklich für ein kombiniertes Modell: Theorie flexibel online, aber Seminare und Diskussionen persönlich vor Ort.',
    points: 5,
  },
  {
    id: 'telc-hv-7',
    numberLabel: 'HV 7',
    level: 'B1',
    part: 2,
    partLabel: 'Teil 2: Detailverstehen',
    title: 'Gespräch: Ehrenamt im Tierheim',
    contextLabel: 'Alltagsgespräch · Freizeit',
    audioScript:
      'Moderator: Hallo Lisa, du hilfst seit einem Jahr jedes Wochenende ehrenamtlich im städtischen Tierheim. Wie bist du dazu gekommen? — Lisa: Ich wollte eigentlich schon lange einen eigenen Hund haben, aber meine Wohnung ist leider zu klein und ich arbeite acht Stunden am Tag im Büro. Da hat mir eine Nachbarin erzählt, dass das Tierheim dringend zuverlässige Gassigeher sucht. — Moderator: Und darf jeder einfach vorbeikommen und einen Hund mitnehmen? — Lisa: Nein, ganz so einfach ist es nicht. Zuerst muss man an einem kurzen Einführungskurs am Samstagvormittag teilnehmen, in dem eine Tierpflegerin erklärt, worauf man beim Spazierengehen achten muss. Außerdem sollte man mindestens achtzehn Jahre alt sein. Danach kann man sich online feste Zeiten eintragen.',
    questionType: 'mc',
    statementOrQuestion: 'Was müssen neue Helfer tun, bevor sie im Tierheim mit einem Hund spazieren gehen dürfen?',
    options: [
      {
        key: 'a',
        label: 'Sie müssen einen kurzen Einführungskurs bei einer Tierpflegerin besuchen.',
      },
      {
        key: 'b',
        label: 'Sie müssen mindestens fünf Jahre lang selbst einen Hund besessen haben.',
      },
      {
        key: 'c',
        label: 'Sie müssen eine monatliche Gebühr an das Tierheim bezahlen.',
      },
    ],
    correctKey: 'a',
    explanation:
      'Lisa erklärt, dass man zuerst an einem kurzen Einführungskurs am Samstagvormittag teilnehmen muss und mindestens 18 Jahre alt sein sollte.',
    points: 5,
  },

  // ======================== TEIL 3: SELEKTIVES VERSTEHEN (3 Aufgaben) ========================
  {
    id: 'telc-hv-8',
    numberLabel: 'HV 8',
    level: 'B1',
    part: 3,
    partLabel: 'Teil 3: Selektives Verstehen',
    title: 'Durchsage am Hauptbahnhof: Gleisänderung ICE 572',
    contextLabel: 'Bahnhofsdurchsage · Reiseverkehr',
    audioScript:
      'Achtung, eine wichtige Information für die Reisenden des ICE 572 nach Hamburg-Altona über Hannover, planmäßige Abfahrt 14 Uhr 28. Wegen einer kurzfristigen Signalstörung fährt dieser Zug heute nicht von Gleis 7, sondern ausnahmsweise von Gleis 11 gegenüber ab. Die voraussichtliche Verspätung beträgt etwa zehn Minuten. Bitte beachten Sie außerdem, dass der Zug heute in umgekehrter Wagenreihung verkehrt: Die erste Klasse befindet sich in den Abschnitten A und B. Wir bitten um Ihr Verständnis.',
    questionType: 'mc',
    statementOrQuestion: 'Von welchem Gleis fährt der ICE 572 heute ab?',
    options: [
      { key: 'a', label: 'Von Gleis 7, jedoch zehn Minuten früher.' },
      { key: 'b', label: 'Von Gleis 11 mit etwa zehn Minuten Verspätung.' },
      {
        key: 'c',
        label: 'Der Zug fällt heute komplett aus und wird durch Busse ersetzt.',
      },
    ],
    correctKey: 'b',
    explanation:
      'In der Durchsage wird klar genannt: Abfahrt heute ausnahmsweise von Gleis 11 mit voraussichtlich zehn Minuten Verspätung.',
    points: 5,
  },
  {
    id: 'telc-hv-9',
    numberLabel: 'HV 9',
    level: 'B1',
    part: 3,
    partLabel: 'Teil 3: Selektives Verstehen',
    title: 'Anrufbeantworter: Gemeinschaftspraxis Dr. Becker',
    contextLabel: 'Telefonansage · Arztpraxis',
    audioScript:
      'Guten Tag, Sie sind verbunden mit dem Anrufbeantworter der Hausarztpraxis Dr. Becker und Kolleginnen. Wegen einer internen Fortbildung bleibt unsere Praxis am kommenden Freitag, den 14. November, den ganzen Tag geschlossen. Ab Montag sind wir wieder ab acht Uhr wie gewohnt für Sie da. In dringenden medizinischen Fällen übernimmt die Praxis Dr. Hofmann in der Schillerstraße 22 die Vertretung. Die Telefonnummer lautet 0221 48 92 10. Für Folgerezepte senden Sie uns bitte einfach eine E-Mail.',
    questionType: 'rf',
    statementOrQuestion:
      'Patienten mit dringenden Beschwerden können am Freitag die Vertretungspraxis in der Schillerstraße 22 aufsuchen.',
    options: [
      { key: 'R', label: 'Richtig' },
      { key: 'F', label: 'Falsch' },
    ],
    correctKey: 'R',
    explanation:
      'Richtig: Für dringende medizinische Fälle am Freitag übernimmt laut Ansage die Praxis Dr. Hofmann in der Schillerstraße 22 die Vertretung.',
    points: 5,
  },
  {
    id: 'telc-hv-10',
    numberLabel: 'HV 10',
    level: 'B2',
    part: 3,
    partLabel: 'Teil 3: Selektives Verstehen',
    title: 'Flughafen-Durchsage: Gate-Wechsel Flug LH 1184',
    contextLabel: 'Flughafendurchsage · Boarding',
    audioScript:
      'Sehr geehrte Fluggäste des Lufthansa-Fluges LH 1184 nach Zürich. Bitte beachten Sie eine kurzfristige Änderung Ihres Abflug-Gates: Das Boarding findet heute nicht an Gate A 14, sondern an Gate B 28 im Terminal 1 statt. Der Fußweg dorthin dauert etwa zwölf Minuten. Das Einsteigen beginnt planmäßig um 16 Uhr 45. Fluggäste mit Handgepäck, das größer als die erlaubten Maße ist, werden gebeten, ihre Koffer bereits am Schalter kostenlos aufzugeben, da die Maschine heute vollständig ausgebucht ist.',
    questionType: 'mc',
    statementOrQuestion: 'Was sollen Passagiere des Fluges LH 1184 jetzt beachten?',
    options: [
      {
        key: 'a',
        label:
          'Sie müssen zu Gate B 28 gehen und größere Handgepäckstücke kostenlos am Schalter aufgeben.',
      },
      {
        key: 'b',
        label: 'Der Flug nach Zürich startet erst morgen früh um 16 Uhr 45.',
      },
      {
        key: 'c',
        label:
          'Für jedes Handgepäckstück muss heute am Gate eine zusätzliche Gebühr bezahlt werden.',
      },
    ],
    correctKey: 'a',
    explanation:
      'Die Durchsage kündigt den Wechsel zu Gate B 28 an und bittet darum, zu großes Handgepäck kostenlos am Schalter aufzugeben.',
    points: 5,
  },
];
