import type { TelcSimExamSet } from '../../types/telcSimulator';

/**
 * GoGermany – telc Deutsch B2 Modelltests 1–3
 * Installed from telc-b2-modelltests-1-3_3647c886.json with full LV1–LV3, SB1–SB2 & SA sections.
 */
export const TELC_B2_GOGERMANY_1: TelcSimExamSet = {
  id: 'telc-b2-gogermany-01',
  title: 'telc Deutsch B2 – Modelltest 1 (Gesundheit, Umwelt & Alltag)',
  subtitle: 'Kompletter Prüfungssatz für GoGermany (Lesen, Sprachbausteine & Schreiben)',
  level: 'B2',
  durationMinutes: 90,
  isBuiltIn: true,
  createdAt: '2026-12-04T11:02:00.000Z',
  lv1: {
    instruction:
      'Lesen Sie zuerst die zehn Überschriften (A–J). Lesen Sie dann die fünf Texte (1–5) und entscheiden Sie, welche Überschrift am besten zu welchem Text passt. Jede Überschrift darf nur einmal verwendet werden.',
    headings: [
      { letter: 'A', text: 'Warum künstliches Licht in Städten den Schlafrhythmus stört' },
      { letter: 'B', text: 'Mit dem eigenen Sprudelgerät schweres Schleppen vermeiden' },
      { letter: 'C', text: 'Neue Steuervorteile für Besitzer von Elektroautos' },
      { letter: 'D', text: 'Wie Bienen durch geringen Koffeingehalt besser lernen' },
      { letter: 'E', text: 'Immer mehr Schulkinder verzichten auf das Frühstück' },
      { letter: 'F', text: 'Trinkwasser aus dem Hahn: Günstig und streng kontrolliert' },
      { letter: 'G', text: 'Warum kurze Bewegungseinheiten im Büro den Rücken schützen' },
      { letter: 'H', text: 'Gefährliche Schadstoffe in alten Plastikflaschen entdeckt' },
      { letter: 'I', text: 'Wie Zugvögel durch milde Winter ihre Routen ändern' },
      { letter: 'J', text: 'Sauerstoff im Mineralwasser bringt keinen zusätzlichen Nutzen' },
    ],
    texts: [
      {
        id: 1,
        text: 'Viele Hersteller werben damit, dass mit zusätzlichem Sauerstoff angereichertes Wasser die Konzentration steigert und müde Menschen wieder fit macht. Ernährungswissenschaftler widersprechen dieser Behauptung jedoch deutlich: Der menschliche Organismus nimmt Sauerstoff fast ausschließlich über die Lunge auf, während über den Magen nur winzige Mengen verwertet werden können. Wer sich also mehr Energie wünscht, sollte lieber einen Spaziergang an der frischen Luft machen, statt viel Geld für teure Spezialgetränke auszugeben.',
        correctHeading: 'J',
        explanation:
          'Text 1 erklärt, dass mit Sauerstoff angereichertes Wasser keine zusätzliche Energie liefert und ein Spaziergang effektiver ist (Überschrift J).',
      },
      {
        id: 2,
        text: 'Kaffee hilft nicht nur Menschen dabei, morgens wacher zu werden – auch Honigbienen profitieren von geringen Mengen Koffein im Blütennektar bestimmter Pflanzen. Verhaltensbiologen fanden heraus, dass sich die Insekten den Duft einer Nahrungsquelle deutlich länger merken können, wenn der Nektar leicht koffeinhaltig ist. Davon profitieren beide Seiten: Die Bienen finden schneller ergiebige Blüten, und die Pflanzen werden zuverlässiger bestäubt.',
        correctHeading: 'D',
        explanation:
          'Text 2 beschreibt, wie geringer Koffeingehalt im Nektar das Gedächtnis von Bienen verbessert (Überschrift D).',
      },
      {
        id: 3,
        text: 'Wer regelmäßig Mineralwasser trinkt, kennt das mühsame Tragen schwerer Getränkekästen in den dritten oder vierten Stock. Dabei lässt sich frisches Sprudelwasser inzwischen problemlos selbst herstellen. Moderne Wassersprudler versetzen normales Leitungswasser per Knopfdruck mit Kohlensäure, sodass man je nach Geschmack leichtes oder kräftiges Prickeln wählen und sogar Fruchtsirup hinzufügen kann.',
        correctHeading: 'B',
        explanation:
          'Text 3 zeigt, wie man mit einem Wassersprudler zu Hause Sprudel zubereitet und keine Kästen mehr schleppen muss (Überschrift B).',
      },
      {
        id: 4,
        text: 'Satellitenaufnahmen zeigen, dass Großstädte rund um den Globus nachts immer heller erleuchtet sind. Was für Sicherheit auf den Straßen sorgt, hat allerdings Schattenseiten für Mensch und Natur. Mediziner warnen davor, dass dauerhafte Beleuchtung vor dem Schlafzimmerfenster die Produktion des Schlafhormons Melatonin hemmt und langfristig zu Erschöpfung führen kann. Gleichzeitig verlieren viele nachtaktive Insekten und Zugvögel durch die Lichtglocke die Orientierung.',
        correctHeading: 'A',
        explanation:
          'Text 4 behandelt die negativen Folgen der nächtlichen Lichtverschmutzung für den Schlaf des Menschen und für Tiere (Überschrift A).',
      },
      {
        id: 5,
        text: 'Langes Sitzen am Computer gehört für Millionen Berufstätige zum Alltag und führt häufig zu schmerzhaften Verspannungen im Nacken- und Lendenbereich. Orthopäden empfehlen deshalb, mindestens einmal pro Stunde für zwei bis drei Minuten aufzustehen, sich zu strecken oder ein paar Schritte durch den Raum zu gehen. Bereits diese kleinen Unterbrechungen fördern die Durchblutung der Muskulatur und beugen chronischen Beschwerden wirksam vor.',
        correctHeading: 'G',
        explanation:
          'Text 5 erläutert, wie kurze Bewegungspausen am Arbeitsplatz Rücken- und Nackenschmerzen verhindern (Überschrift G).',
      },
    ],
  },
  lv2: {
    instruction:
      'Lesen Sie den folgenden Text und lösen Sie die Aufgaben 6 bis 10. Entscheiden Sie, welche Lösung (a, b oder c) jeweils richtig ist.',
    title: 'Mehrwegsysteme im Supermarkt: Einkaufen ohne Einwegplastik',
    subtitle:
      'Warum immer mehr Händler auf wiederverwendbare Behälter setzen – und wo die Hürden liegen',
    paragraphs: [
      'Jeden Tag fallen in deutschen Haushalten riesige Mengen an Verpackungsmüll an, besonders durch Einwegkunststoffe aus dem Lebensmitteleinzelhandel. Um diese Flut einzudämmen, testen immer mehr Supermärkte sogenannte Unverpackt-Stationen und Mehrwegsysteme. An der Frischetheke für Käse und Wurst dürfen Kundinnen und Kunden in vielen Filialen inzwischen ihre eigenen sauberen Vorratsdosen mitbringen, in die die Ware direkt hineingelegt wird.',
      'Trotz positiver Rückmeldungen nutzen bislang jedoch nur wenige Verbraucher dieses Angebot regelmäßig. Nach Beobachtungen von Filialleitern liegt das selten am fehlenden Umweltbewusstsein, sondern meist an der Gewohnheit: Viele Menschen entscheiden erst spontan im Geschäft, was sie zum Abendessen kochen möchten, und haben dann keine geeigneten Behälter dabei. Einige Handelsketten reagieren darauf, indem sie wiederverwendbare Dosen gegen ein geringes Pfand ausgeben, die beim nächsten Einkauf zurückgebracht und industriell gereinigt werden.',
      'Allerdings erfordert ein solches Pfandsystem erhebliche Investitionen in Spültechnik, Logistik und Hygieneprüfungen. Zudem sind lose angebotene Bio-Lebensmittel in spezialisierten Unverpackt-Läden oft teurer als abgepackte Standardware im Discounter, weil kleinere Händler beim Einkauf geringere Mengen abnehmen. Dennoch sind sich Umweltexperten einig, dass schon kleine Veränderungen im Einkaufsverhalten – wie der konsequente Verzicht auf dünne Plastiktüten in der Obstabteilung – einen spürbaren Beitrag zur Müllvermeidung leisten.',
    ],
    questions: [
      {
        id: 6,
        numberLabel: '6',
        question: 'Wie können Kunden an vielen Frischetheken Verpackungsmüll vermeiden?',
        options: {
          a: 'Sie wiegen ihre Einkäufe an der Kasse selbst ab.',
          b: 'Sie lassen sich die Lebensmittel in eigene mitgebrachte Dosen füllen.',
          c: 'Sie bestellen ihre Einkäufe ausschließlich online ohne Verpackung.',
        },
        correctOption: 'b',
        explanation:
          'Im ersten Absatz steht, dass Kunden an der Frischetheke ihre eigenen sauberen Vorratsdosen mitbringen können.',
      },
      {
        id: 7,
        numberLabel: '7',
        question: 'Warum nutzen viele Kunden die eigenen Behälter bisher noch selten?',
        options: {
          a: 'Weil sie oft spontan einkaufen und keine Dosen dabeihaben.',
          b: 'Weil das Personal an der Theke eigene Behälter meist ablehnt.',
          c: 'Weil das Mitbringen eigener Dosen extra Geld kostet.',
        },
        correctOption: 'a',
        explanation:
          'Im zweiten Absatz wird erklärt, dass viele spontan im Laden entscheiden, was sie kaufen, und dann keine Behälter dabeihaben.',
      },
      {
        id: 8,
        numberLabel: '8',
        question: 'Welche Lösung bieten einige Supermärkte für spontane Einkäufe an?',
        options: {
          a: 'Kostenlose Papiertüten für alle gekühlten Produkte.',
          b: 'Mehrwegdosen im Pfandsystem, die nach der Rückgabe gespült werden.',
          c: 'Rabatte von 50 Prozent auf unverpackte Tiefkühlware.',
        },
        correctOption: 'b',
        explanation:
          'Einige Handelsketten geben wiederverwendbare Dosen gegen Pfand aus und reinigen sie nach der Rückgabe professionell.',
      },
      {
        id: 9,
        numberLabel: '9',
        question: 'Warum sind Waren in reinen Unverpackt-Läden häufig etwas teurer?',
        options: {
          a: 'Weil diese Geschäfte kleinere Einkaufsmengen abnehmen als große Ketten.',
          b: 'Weil dort ausschließlich importierte Luxusprodukte verkauft werden.',
          c: 'Weil die Kunden für die Benutzung der Waagen bezahlen müssen.',
        },
        correctOption: 'a',
        explanation:
          'Im dritten Absatz heißt es, dass kleinere Händler beim Einkauf geringere Mengen abnehmen und daher nicht zu Discounter-Preisen einkaufen können.',
      },
      {
        id: 10,
        numberLabel: '10',
        question: 'Was betonen Umweltexperten am Ende des Artikels?',
        options: {
          a: 'Nur ein gesetzliches Verbot aller Supermärkte kann das Müllproblem lösen.',
          b: 'Bereits kleine Schritte jedes Einzelnen helfen, viel Müll einzusparen.',
          c: 'Plastiktüten in der Obstabteilung sind umweltfreundlicher als Stoffnetze.',
        },
        correctOption: 'b',
        explanation:
          'Laut letztem Satz leisten schon kleine Veränderungen im Einkaufsverhalten einen spürbaren Beitrag zur Müllvermeidung.',
      },
    ],
  },
  lv3: {
    instruction:
      'Lesen Sie zuerst die zehn Situationen (11–20) und dann die zwölf Anzeigen (A–L). Welche Anzeige passt zu welcher Situation? Sie können jede Anzeige nur einmal verwenden. Wenn keine Anzeige passt, wählen Sie „X“.',
    ads: [
      {
        letter: 'A',
        title: 'Repair-Café Neustadt – Gemeinsam reparieren statt wegwerfen',
        content:
          'Ist Ihr Toaster defekt oder wackelt der Stuhl? Jeden ersten Samstag im Monat helfen ehrenamtliche Handwerker Ihnen kostenlos bei der Reparatur von Kleingeräten, Fahrrädern und Kleidung. Kaffee und Kuchen auf Spendenbasis.',
      },
      {
        letter: 'B',
        title: 'Tauschring Nachbarschaft e.V.',
        content:
          'Ob Bohrmaschine, Leiter oder Kinderfahrrad: Bei uns leihen Sie Dinge aus, statt sie teuer neu zu kaufen. Außerdem tauschen Mitglieder Nachhilfe gegen Gartenarbeit – ganz ohne Geld!',
      },
      {
        letter: 'C',
        title: 'Ferienhof Bergblick im Allgäu',
        content:
          'Erleben Sie erholsame Tage auf unserem biologischen Bauernhof! Geräumige Ferienwohnungen für Familien, Mithilfe im Stall für Kinder und frische Milch direkt vom Hof. Ganzjährig geöffnet.',
      },
      {
        letter: 'D',
        title: 'Fahrschule Sicher ans Ziel – Intensivkurse in den Ferien',
        content:
          'Führerschein Klasse B in nur drei Wochen! Täglicher Theorieunterricht am Vormittag und flexible Fahrstunden auf modernen Schalt- und Automatikfahrzeugen.',
      },
      {
        letter: 'E',
        title: 'Sprachinstitut Dialog – Prüfungstraining telc B2 & C1',
        content:
          'Gezielte Vorbereitung auf alle Prüfungsteile inkl. Modelltests unter realistischen Bedingungen und individueller Korrektur Ihrer Briefe. Abend- und Wochenendkurse.',
      },
      {
        letter: 'F',
        title: 'Tierpension Pfötchenhotel',
        content:
          'Liebevolle Betreuung für Hunde und Katzen während Ihrer Urlaubsreise. Großes eingezäuntes Freigelände, tägliche Spaziergänge und tierärztliche Betreuung bei Bedarf.',
      },
      {
        letter: 'G',
        title: 'Hausarztpraxis Dr. med. Mertens – Reisemedizin & Impfberatung',
        content:
          'Planen Sie eine Fernreise? Wir beraten Sie umfassend zu notwendigen Schutzimpfungen und Reiseapotheke. Bitte Impfpass mitbringen. Termine auch online buchbar.',
      },
      {
        letter: 'H',
        title: 'Büroservice FlexWork – Arbeitsplätze stunden- oder tageweise mieten',
        content:
          'Ruhige Schreibtische mit schnellem WLAN, Drucker und Besprechungsraum im Stadtzentrum. Ideal für Selbstständige und Reisende, die unterwegs konzentriert arbeiten müssen.',
      },
      {
        letter: 'I',
        title: 'Secondhand-Buchladen „Leselust“',
        content:
          'Tausende gebrauchte Romane, Fachbücher und Sprachlehrwerke zum halben Preis. Wir kaufen auch gut erhaltene Bücher gegen Barzahlung oder Gutschein an.',
      },
      {
        letter: 'J',
        title: 'Seniorenhilfe Aktiv im Alltag',
        content:
          'Zuverlässige Unterstützung für ältere Menschen beim Einkaufen, bei Arztbesuchen oder im Haushalt. Qualifizierte Alltagsbegleiter mit viel Geduld und Herz.',
      },
      {
        letter: 'K',
        title: 'Stadttheater – Blick hinter die Kulissen',
        content:
          'Spannende Führung durch Bühnenbildwerkstatt, Kostümabteilung und Technikraum. Jeden Sonntag um 11:00 Uhr. Eintritt 8 €, Kinder unter 12 Jahren frei.',
      },
      {
        letter: 'L',
        title: 'Kochstudio Genusswelt – Vegetarische Küche für Einsteiger',
        content:
          'Lernen Sie in geselliger Runde, wie man abwechslungsreiche vegetarische Menüs zubereitet. Alle Zutaten aus regionalem Bio-Anbau sind im Kurspreis von 55 € enthalten.',
      },
    ],
    situations: [
      {
        id: 11,
        numberLabel: '11',
        situation:
          'Ihre Kaffeemaschine funktioniert nicht mehr richtig und Sie möchten sie unter fachkundiger Anleitung selbst reparieren.',
        correctAd: 'A',
        explanation:
          'Im Repair-Café (Anzeige A) helfen ehrenamtliche Handwerker kostenlos bei der Reparatur von Kleingeräten.',
      },
      {
        id: 12,
        numberLabel: '12',
        situation:
          'Sie planen im Sommer eine Reise nach Südostasien und möchten sich vorher ärztlich über empfohlene Impfungen informieren.',
        correctAd: 'G',
        explanation:
          'Anzeige G bietet reisemedizinische Beratung und Informationen zu Schutzimpfungen vor Fernreisen.',
      },
      {
        id: 13,
        numberLabel: '13',
        situation:
          'Sie möchten am Wochenende eine geführte Wanderung durch die Alpen mit Übernachtung in einer Berghütte buchen.',
        correctAd: 'X',
        explanation:
          'Keine der Anzeigen bietet geführte Alpenwanderungen mit Hüttenübernachtung an (Anzeige C ist nur ein Ferienhof). Daher X.',
      },
      {
        id: 14,
        numberLabel: '14',
        situation:
          'Sie brauchen nur für ein Wochenende eine Bohrmaschine, möchten aber kein neues Gerät kaufen.',
        correctAd: 'B',
        explanation:
          'Beim Tauschring Nachbarschaft (Anzeige B) kann man Werkzeuge wie eine Bohrmaschine ausleihen, statt sie zu kaufen.',
      },
      {
        id: 15,
        numberLabel: '15',
        situation:
          'Sie suchen für Ihre betagte Großmutter jemanden, der sie regelmäßig zum Arzt begleitet und für sie einkauft.',
        correctAd: 'J',
        explanation:
          'Anzeige J vermittelt qualifizierte Alltagsbegleiter für Senioren zum Einkaufen und für Arztbesuche.',
      },
      {
        id: 16,
        numberLabel: '16',
        situation:
          'Sie möchten sich abends gezielt auf die telc-B2-Prüfung vorbereiten und Ihre schriftlichen Texte korrigieren lassen.',
        correctAd: 'E',
        explanation:
          'Das Sprachinstitut Dialog (Anzeige E) bietet Abendkurse zur telc-B2-Vorbereitung inklusive Briefkorrektur.',
      },
      {
        id: 17,
        numberLabel: '17',
        situation:
          'Sie sind geschäftlich in der Stadt unterwegs und benötigen für einen Tag einen ruhigen Arbeitsplatz mit Internetanschluss.',
        correctAd: 'H',
        explanation: 'FlexWork (Anzeige H) vermietet Schreibtische mit schnellem WLAN tageweise.',
      },
      {
        id: 18,
        numberLabel: '18',
        situation:
          'Sie suchen für Ihren Hund eine zuverlässige Unterkunft, während Sie eine Woche im Urlaub sind.',
        correctAd: 'F',
        explanation:
          'Die Tierpension Pfötchenhotel (Anzeige F) betreut Hunde während der Urlaubsreise.',
      },
      {
        id: 19,
        numberLabel: '19',
        situation:
          'Sie möchten alte Fachbücher verkaufen und gleichzeitig günstige gebrauchte Romane für den Urlaub finden.',
        correctAd: 'I',
        explanation:
          'Anzeige I kauft gut erhaltene Bücher an und verkauft gebrauchte Romane und Fachbücher.',
      },
      {
        id: 20,
        numberLabel: '20',
        situation:
          'Sie suchen einen privaten Klavierlehrer, der Ihnen zweimal pro Woche Unterricht gibt.',
        correctAd: 'X',
        explanation: 'Keine Anzeige bietet Musik- oder Klavierunterricht an. Daher ist X richtig.',
      },
    ],
  },
  sb1: {
    instruction:
      'Lesen Sie den folgenden Text und entscheiden Sie, welches Wort (a, b oder c) in die jeweilige Lücke (21–30) passt.',
    title: 'Bewerbung um ein Praktikum im Medienbereich',
    textTemplate:
      'Sehr geehrte Frau Dr. Weber,\n\nmit großem Interesse habe ich auf Ihrer Internetseite gelesen, {{1}} Sie ab dem kommenden Herbst Praktikumsplätze in Ihrer Online-Redaktion vergeben. Da ich derzeit Medienwissenschaften im vierten Semester studiere, möchte ich mich gerne {{2}} eine solche Stelle bewerben.\n\nWährend meines Studiums konnte ich bereits erste praktische Erfahrungen sammeln, {{3}} ich für unsere Universitätszeitung regelmäßig Artikel über Kultur- und Hochschulthemen verfasst habe. Dabei habe ich gelernt, komplexe Sachverhalte verständlich und {{4}} aufzubereiten.\n\nBesonders reizt mich an Ihrem Verlag die Möglichkeit, sowohl an gedruckten Ausgaben {{5}} auch an digitalen Formaten mitzuarbeiten. Ich bin es gewohnt, im Team zu arbeiten, bringe aber ebenso viel Eigeninitiative {{6}}, wenn es darum geht, neue Themen vorzuschlagen.\n\nÜber eine Einladung zu einem persönlichen Gespräch, {{7}} dem ich Ihnen meine bisherigen Textproben vorstellen kann, würde ich mich sehr freuen. Sollten Sie vorab noch Fragen haben, stehe ich Ihnen selbstverständlich jederzeit telefonisch {{8}} Verfügung.\n\nVielen Dank im Voraus für die Prüfung meiner Unterlagen, {{9}} ich Ihnen im Anhang {{10}} habe.\n\nMit freundlichen Grüßen\nLukas Hartmann',
    gaps: [
      {
        id: 1,
        numberLabel: '21',
        options: { a: 'dass', b: 'ob', c: 'weil' },
        correctOption: 'a',
        explanation: 'Nach „habe ich gelesen, …“ folgt ein Aussagesatz mit der Konjunktion „dass“.',
      },
      {
        id: 2,
        numberLabel: '22',
        options: { a: 'für', b: 'um', c: 'auf' },
        correctOption: 'b',
        explanation: 'Die feste Verbverbindung für Stellen lautet „sich um eine Stelle bewerben“.',
      },
      {
        id: 3,
        numberLabel: '23',
        options: { a: 'indem', b: 'damit', c: 'obwohl' },
        correctOption: 'a',
        explanation:
          '„indem“ beschreibt die Art und Weise, wie die praktischen Erfahrungen gesammelt wurden.',
      },
      {
        id: 4,
        numberLabel: '24',
        options: { a: 'ansprechend', b: 'ansprechende', c: 'ansprechendes' },
        correctOption: 'a',
        explanation:
          'Adverbiale Verwendung parallel zu „verständlich“ (ohne Endung: „verständlich und ansprechend“).',
      },
      {
        id: 5,
        numberLabel: '25',
        options: { a: 'wie', b: 'als', c: 'sondern' },
        correctOption: 'b',
        explanation: 'Zweiteilige Konjunktion: „sowohl … als auch …“.',
      },
      {
        id: 6,
        numberLabel: '26',
        options: { a: 'an', b: 'mit', c: 'ein' },
        correctOption: 'b',
        explanation: 'Trennbares Verb: „Eigeninitiative mitbringen“.',
      },
      {
        id: 7,
        numberLabel: '27',
        options: { a: 'in', b: 'bei', c: 'zu' },
        correctOption: 'b',
        explanation: '„bei einem Gespräch“ → Relativsatz mit Präposition: „bei dem ich …“.',
      },
      {
        id: 8,
        numberLabel: '28',
        options: { a: 'zur', b: 'in', c: 'für' },
        correctOption: 'a',
        explanation: 'Feste Wendung im formellen Brief: „jemandem zur Verfügung stehen“.',
      },
      {
        id: 9,
        numberLabel: '29',
        options: { a: 'denen', b: 'deren', c: 'die' },
        correctOption: 'c',
        explanation: 'Akkusativ Plural („die Unterlagen“ → Relativpronomen „die“).',
      },
      {
        id: 10,
        numberLabel: '30',
        options: { a: 'beigefügt', b: 'eingefügt', c: 'zugefügt' },
        correctOption: 'a',
        explanation: 'Standardformel in Bewerbungen: „im Anhang beigefügt habe“.',
      },
    ],
  },
  sb2: {
    instruction:
      'Lesen Sie den folgenden Text und entscheiden Sie, welches Wort aus dem Wortkasten (A–O) in welche Lücke (31–40) passt. Jedes Wort darf nur einmal verwendet werden. Fünf Wörter bleiben übrig.',
    title: 'Reklamation nach einer Online-Bestellung',
    textTemplate:
      'Sehr geehrte Damen und Herren,\n\nam 12. Oktober habe ich in Ihrem Online-Shop unter der Bestellnummer 48921 eine Kaffeemaschine bestellt, die gestern bei mir {{1}} ist. Leider musste ich beim Auspacken {{2}}, dass der Wassertank einen deutlichen Riss aufweist und das Gerät somit nicht {{3}} werden kann.\n\nDa ich die Maschine dringend benötige, bitte ich Sie um einen schnellstmöglichen {{4}} gegen ein einwandfreies Gerät. Selbstverständlich sende ich Ihnen die beschädigte Ware umgehend zurück, sobald Sie mir einen kostenlosen {{5}} zur Verfügung gestellt haben.\n\nSollte das Modell derzeit nicht auf {{6}} sein, wäre ich auch mit einer vollständigen {{7}} des Kaufpreises einverstanden. Bitte teilen Sie mir bis spätestens Freitag mit, wie wir weiter {{8}} sollen.\n\nFotos des Schadens habe ich dieser E-Mail zur besseren {{9}} angehängt. Vielen Dank im Voraus für eine rasche {{10}} meines Anliegens.\n\nMit freundlichen Grüßen\nNadia Benali',
    wordBank: [
      { letter: 'A', word: 'ANGEKOMMEN' },
      { letter: 'B', word: 'AUSTAUSCH' },
      { letter: 'C', word: 'BEARBEITUNG' },
      { letter: 'D', word: 'BENUTZT' },
      { letter: 'E', word: 'DOKUMENTATION' },
      { letter: 'F', word: 'ERSTATTUNG' },
      { letter: 'G', word: 'FESTSTELLEN' },
      { letter: 'H', word: 'LAGER' },
      { letter: 'I', word: 'RETOURENSCHEIN' },
      { letter: 'J', word: 'VERFAHREN' },
      { letter: 'K', word: 'BESTÄTIGT' },
      { letter: 'L', word: 'GEKAUFT' },
      { letter: 'M', word: 'VERSPÄTUNG' },
      { letter: 'N', word: 'RECHNUNG' },
      { letter: 'O', word: 'GARANTIE' },
    ],
    gaps: [
      {
        id: 1,
        numberLabel: '31',
        correctLetter: 'A',
        explanation: 'Perfekt mit „ist“: „die gestern bei mir angekommen ist“.',
      },
      {
        id: 2,
        numberLabel: '32',
        correctLetter: 'G',
        explanation: 'Feste Wendung bei Reklamationen: „Leider musste ich feststellen, dass …“.',
      },
      {
        id: 3,
        numberLabel: '33',
        correctLetter: 'D',
        explanation: 'Passiv mit Modalverb: „nicht benutzt werden kann“.',
      },
      {
        id: 4,
        numberLabel: '34',
        correctLetter: 'B',
        explanation: 'Umtausch eines defekten Produkts: „um einen schnellstmöglichen Austausch“.',
      },
      {
        id: 5,
        numberLabel: '35',
        correctLetter: 'I',
        explanation: 'Für die kostenlose Rücksendung benötigt man einen „Retourenschein“.',
      },
      {
        id: 6,
        numberLabel: '36',
        correctLetter: 'H',
        explanation: 'Feste Wendung im Handel: „auf Lager sein“ (= vorrätig sein).',
      },
      {
        id: 7,
        numberLabel: '37',
        correctLetter: 'F',
        explanation: 'Rückzahlung des Geldes: „Erstattung des Kaufpreises“.',
      },
      {
        id: 8,
        numberLabel: '38',
        correctLetter: 'J',
        explanation: 'Formelle Frage nach dem weiteren Vorgehen: „wie wir weiter verfahren sollen“.',
      },
      {
        id: 9,
        numberLabel: '39',
        correctLetter: 'E',
        explanation: 'Fotos dienen „zur besseren Dokumentation“ des Schadens.',
      },
      {
        id: 10,
        numberLabel: '40',
        correctLetter: 'C',
        explanation: 'Höfliche Schlussformel: „für eine rasche Bearbeitung meines Anliegens“.',
      },
    ],
  },
  sa: {
    instruction:
      'Wählen Sie EINE der beiden Aufgaben (Bitte um Information ODER Beschwerde) und schreiben Sie mindestens 150 Wörter. Gehen Sie auf alle vier Leitpunkte ein.',
    durationMinutes: 30,
    maxPoints: 45,
    topics: [
      {
        id: 'A',
        category: 'Bitte um Information',
        title: 'Anfrage zu einem Intensiv-Sprachkurs in Deutschland',
        situation:
          'Sie planen, im Sommer für zwei Monate nach Deutschland zu reisen, um einen B2-Intensivkurs zu besuchen und anschließend die telc-B2-Prüfung abzulegen.',
        sourceText:
          'Anzeige: „Sprachakademie Rhein-Main · Sommer-Intensivkurse B1–C1 · Unterkunft in Gastfamilien möglich · Offizielles telc-Prüfungszentrum.“',
        bulletPoints: [
          'Stellen Sie sich kurz vor und erklären Sie, warum Sie das B2-Zertifikat benötigen.',
          'Fragen Sie nach den genauen Kursterminen im Juli und August sowie der Teilnehmerzahl pro Klasse.',
          'Erkundigen Sie sich nach den Kosten für eine Unterkunft in einer Gastfamilie.',
          'Fragen Sie, ob direkt am Kursende ein telc-B2-Prüfungstermin stattfindet.',
        ],
        targetWordsMin: 150,
        targetWordsMax: 220,
        sampleSolution:
          'Betreff: Anfrage zum B2-Sommer-Intensivkurs und zur telc-Prüfung\n\nSehr geehrte Damen und Herren,\n\nich habe Ihre Anzeige über die Sommer-Intensivkurse an der Sprachakademie Rhein-Main gelesen und interessiere mich sehr für eine Teilnahme. Mein Name ist Karim Mansouri, ich bin 23 Jahre alt und komme aus Marokko. Da ich im kommenden Jahr eine Ausbildung im Gesundheitswesen in Deutschland beginnen möchte, benötige ich dringend ein anerkanntes B2-Zertifikat.\n\nKönnten Sie mir bitte mitteilen, an welchen Daten die Intensivkurse im Juli und August genau stattfinden und wie viele Teilnehmende maximal in einer Lerngruppe sind? Mir ist ein kleiner Kurs wichtig, damit man viel Gelegenheit zum Sprechen hat.\n\nDa ich für die zwei Monate eine Unterkunft benötige, würde ich außerdem gerne wissen, wie hoch die monatlichen Kosten für ein Zimmer in einer Gastfamilie inklusive Verpflegung sind und wie weit die Familien ungefähr von Ihrer Sprachschule entfernt wohnen.\n\nAbschließend möchte ich mich erkundigen, ob direkt im Anschluss an den Sommerkurs ein offizieller telc-B2-Prüfungstermin in Ihrem Haus angeboten wird und bis wann ich mich dafür anmelden müsste.\n\nVielen Dank im Voraus für Ihre Antwort.\n\nMit freundlichen Grüßen\nKarim Mansouri',
      },
      {
        id: 'B',
        category: 'Beschwerde',
        title: 'Beschwerde über einen unpünktlichen Umzugsservice',
        situation:
          'Sie haben letzte Woche eine Umzugsfirma beauftragt, Ihre Möbel in Ihre neue Wohnung zu transportieren. Leider lief dabei vieles schief.',
        sourceText:
          'Werbung der Firma: „Pünktlich, sorgfältig und zum garantierten Festpreis – Ihr stressfreier Umzug!“',
        bulletPoints: [
          'Schildern Sie, was Sie gebucht hatten und welche Erwartungen Sie hatten.',
          'Beschreiben Sie konkret, welche Probleme am Umzugstag aufgetreten sind (Verspätung, beschädigte Möbel).',
          'Erklären Sie, welche Folgen diese Probleme für Sie hatten.',
          'Fordern Sie eine angemessene Teilrückerstattung des gezahlten Preises und setzen Sie eine Frist.',
        ],
        targetWordsMin: 150,
        targetWordsMax: 220,
        sampleSolution:
          'Betreff: Beschwerde über Ihren Umzugsservice am 15. November (Auftragsnummer 7742)\n\nSehr geehrte Damen und Herren,\n\nam vergangenen Samstag habe ich Ihr Unternehmen für meinen Umzug innerhalb von Köln beauftragt. Aufgrund Ihrer Werbung hatte ich einen pünktlichen und sorgfältigen Transport meiner Möbel erwartet, wofür ich vorab den vereinbarten Festpreis von 650 Euro bezahlt habe.\n\nLeider bin ich mit Ihrer Leistung äußerst unzufrieden. Erstens trafen Ihre Mitarbeiter erst mit drei Stunden Verspätung ein, ohne mich vorher telefonisch zu informieren. Zweitens wurden beim Tragen durch das Treppenhaus mein Esstisch sowie ein Bücherregal deutlich zerkratzt, weil die Möbel nicht ausreichend mit Schutzdecken gesichert waren.\n\nDurch die erhebliche Verspätung konnte ich die alte Wohnung nicht rechtzeitig an den Vermieter übergeben und musste einen zusätzlichen Urlaubstag nehmen. Zudem muss ich den beschädigten Tisch nun auf eigene Kosten reparieren lassen.\n\nAus diesem Grund fordere ich eine Rückerstattung von 200 Euro auf mein Konto. Bitte überweisen Sie diesen Betrag bis spätestens zum 15. Dezember, andernfalls sehe ich mich gezwungen, den Verbraucherschutz einzuschalten.\n\nMit freundlichen Grüßen\nSamira Tazi',
      },
    ],
    criteriaChecklist: [
      {
        id: 'b2_c1',
        label: 'Aufgabenbewältigung (alle 4 Leitpunkte)',
        description: 'Alle vier geforderten Inhaltspunkte wurden ausführlich und logisch behandelt.',
      },
      {
        id: 'b2_c2',
        label: 'Kommunikative Gestaltung & Register',
        description: 'Angemessener formeller Stil, klare Absatzstruktur und passende Grußformeln.',
      },
      {
        id: 'b2_c3',
        label: 'Formale Richtigkeit (B2-Grammatik)',
        description: 'Sichere Verwendung von Nebensätzen, Passiv, Konjunktiv II und Präpositionen.',
      },
      {
        id: 'b2_c4',
        label: 'Wortschatzspektrum & Verknüpfung',
        description: 'Abwechslungsreiche B2-Formulierungen und flüssige Satzverbindungen.',
      },
    ],
  },
};

export const TELC_B2_GOGERMANY_2: TelcSimExamSet = {
  id: 'telc-b2-gogermany-02',
  title: 'telc Deutsch B2 – Modelltest 2 (Arbeit, Bildung & Mobilität)',
  subtitle: 'Kompletter Prüfungssatz für GoGermany (Lesen, Sprachbausteine & Schreiben)',
  level: 'B2',
  durationMinutes: 90,
  isBuiltIn: true,
  createdAt: '2026-12-04T11:02:00.000Z',
  lv1: {
    instruction:
      'Lesen Sie zuerst die zehn Überschriften (A–J). Lesen Sie dann die fünf Texte (1–5) und entscheiden Sie, welche Überschrift am besten zu welchem Text passt.',
    headings: [
      { letter: 'A', text: 'Förderwochenende für junge Programmier-Talente' },
      { letter: 'B', text: 'Warum immer mehr Schulen auf digitale Tafeln verzichten' },
      { letter: 'C', text: 'Erste Parkuhren sorgten einst für Ärger unter Autofahrern' },
      { letter: 'D', text: 'Höhenluft im Gebirge stärkt Herz und Kreislauf' },
      { letter: 'E', text: 'Industrie wirbt gezielt um Frauen für technische Berufe' },
      { letter: 'F', text: 'Kostenlose Zugtickets für alle Auszubildenden geplant' },
      { letter: 'G', text: 'Wie Sportvereine Jugendliche vor Suchtgefahren schützen' },
      { letter: 'H', text: 'Studierende der Informatik meiden die Automobilbranche' },
      { letter: 'I', text: 'Neues Gesetz verbietet das Rauchen in privaten Autos' },
      { letter: 'J', text: 'Warum Bergsteiger im Sommer besonders gefährdet sind' },
    ],
    texts: [
      {
        id: 1,
        text: 'Aufgrund des deutlichen Mangels an Ingenieuren und Fachkräften in Bereichen wie Maschinenbau und Elektrotechnik starten Wirtschaftsverbände neue Initiativen. Vor allem Schülerinnen und junge Frauen sollen durch Schnuppertage in Betrieben und weibliche Vorbilder für technische Ausbildungsberufe und Studiengänge begeistert werden, in denen Männer bislang noch klar in der Mehrheit sind.',
        correctHeading: 'E',
        explanation:
          'Text 1 handelt von Initiativen, um Mädchen und junge Frauen für technische Berufe zu gewinnen (Überschrift E).',
      },
      {
        id: 2,
        text: 'Ein Urlaub in den Alpen dient nicht nur der Erholung, sondern hat auch messbare medizinische Vorteile. Untersuchungen zeigen, dass die dünnere Luft in Höhenlagen um 2.000 Meter den Blutdruck senkt und die Leistungsfähigkeit von Herz und Lunge steigert. Allerdings raten Ärzte dazu, dem Körper in den ersten Tagen genügend Ruhe zur Anpassung zu gönnen.',
        correctHeading: 'D',
        explanation:
          'Text 2 beschreibt die positive Wirkung der Höhenluft in den Bergen auf Herz, Lunge und Kreislauf (Überschrift D).',
      },
      {
        id: 3,
        text: 'Als in den 1950er Jahren in deutschen Innenstädten die ersten mechanischen Parkuhren aufgestellt wurden, reagierten viele Autofahrer verärgert. Die Geräte akzeptierten nur passende Münzen, gaben kein Wechselgeld zurück und erlaubten meist nur eine Stunde Parkzeit. Wer die Zeit überschritt, erhielt sofort einen Strafzettel.',
        correctHeading: 'C',
        explanation:
          'Text 3 blickt auf die Einführung der ersten Parkuhren und die Unzufriedenheit der Autofahrer zurück (Überschrift C).',
      },
      {
        id: 4,
        text: 'Jugendliche, die regelmäßig in einem Sportverein trainieren, sind nicht nur körperlich fitter, sondern auch deutlich widerstandsfähiger gegenüber Alkohol und Zigaretten. Sozialwissenschaftler erklären dies durch das starke Gemeinschaftsgefühl, feste Aufgaben und die Anerkennung im Team, wodurch junge Menschen seltener aus Langeweile zu Suchtmitteln greifen.',
        correctHeading: 'G',
        explanation:
          'Text 4 erklärt, warum die Mitgliedschaft in Sportvereinen Jugendliche vor Alkohol- und Nikotinkonsum schützt (Überschrift G).',
      },
      {
        id: 5,
        text: 'Bei einem dreitägigen Workshop in Berlin trafen sich rund fünfzig Jugendliche im Alter von zwölf bis achtzehn Jahren, um gemeinsam eigene Softwareprojekte zu entwickeln. Unterstützt von erfahrenen Informatikern arbeiteten sie in kleinen Teams an Apps und Spielen und knüpften wertvolle Kontakte zu Gleichgesinnten.',
        correctHeading: 'A',
        explanation:
          'Text 5 berichtet über ein Wochenend-Projekt zur Förderung junger Softwareentwickler (Überschrift A).',
      },
    ],
  },
  lv2: {
    instruction:
      'Lesen Sie den folgenden Text und lösen Sie die Aufgaben 6 bis 10. Entscheiden Sie, welche Lösung (a, b oder c) jeweils richtig ist.',
    title: 'Großraumbüro oder Einzelzimmer: Wie arbeitet es sich am besten?',
    subtitle:
      'Eine Studie untersucht die Zufriedenheit von Beschäftigten mit verschiedenen Büroformen',
    paragraphs: [
      'In vielen modernen Unternehmen verschwinden klassische Einzelbüros zunehmend und werden durch offene Arbeitslandschaften ersetzt. Arbeitgeber versprechen sich davon nicht nur niedrigere Miet- und Heizkosten, sondern auch eine schnellere Kommunikation zwischen den Abteilungen. Doch bei den Angestellten stößt dieser Trend häufig auf Skepsis.',
      'Eine Befragung von über tausend Berufstätigen durch eine Schweizer Hochschule zeigt, dass Lärm durch Telefonate und Gespräche der Kollegen im Großraumbüro als größte Belastung empfunden wird. Rund vier von fünf Befragten in Büros mit mehr als sechzehn Personen gaben an, sich regelmäßig gestört zu fühlen. Zudem klagten viele über häufigere Kopfschmerzen, Konzentrationsprobleme und eine höhere Zahl an Krankheitstagen im Vergleich zu Mitarbeitern in Zweier- oder Einzelbüros.',
      'Immobilienexperten beobachten dennoch, dass immer mehr Firmen flexible Arbeitsplatzkonzepte einführen, bei denen niemand mehr einen festen eigenen Schreibtisch besitzt. Wer morgens ins Büro kommt, sucht sich einen freien Platz und verstaut seine persönlichen Unterlagen abends in einem Rollcontainer. Damit dieses Modell funktioniert, richten erfolgreiche Unternehmen jedoch zusätzlich schallisolierte Rückzugsräume ein, in die man sich für vertrauliche Telefonate oder konzentrierte Schreibarbeit zurückziehen kann.',
    ],
    questions: [
      {
        id: 6,
        numberLabel: '6',
        question: 'Welchen Vorteil erhoffen sich Unternehmen von offenen Großraumbüros?',
        options: {
          a: 'Geringere Ausgaben für Miete und Energie sowie besseren Austausch.',
          b: 'Weniger Urlaubstage der Mitarbeiter im Sommer.',
          c: 'Dass Angestellte keine Computer mehr benötigen.',
        },
        correctOption: 'a',
        explanation:
          'Im ersten Absatz werden niedrigere Miet- und Heizkosten sowie schnellere Kommunikation als Gründe genannt.',
      },
      {
        id: 7,
        numberLabel: '7',
        question: 'Was ergab die Befragung der Schweizer Hochschule?',
        options: {
          a: 'In großen Büros arbeiten alle Beschäftigten deutlich schneller.',
          b: 'Der Geräuschpegel durch Gespräche und Telefonate stört die meisten Mitarbeiter.',
          c: 'Nur Führungskräfte wünschen sich ruhige Einzelbüros.',
        },
        correctOption: 'b',
        explanation:
          'Rund vier von fünf Befragten fühlten sich durch Telefonate und Gespräche regelmäßig gestört.',
      },
      {
        id: 8,
        numberLabel: '8',
        question: 'Welche gesundheitlichen Folgen wurden bei Beschäftigten in Großraumbüros festgestellt?',
        options: {
          a: 'Sie leiden häufiger unter Kopfschmerzen und fehlen öfter krankheitsbedingt.',
          b: 'Sie haben deutlich weniger Stress als Kollegen im Einzelbüro.',
          c: 'Es gibt keinerlei Unterschiede beim Krankenstand.',
        },
        correctOption: 'a',
        explanation:
          'Im zweiten Absatz werden häufigere Kopfschmerzen, Konzentrationsprobleme und mehr Krankheitstage genannt.',
      },
      {
        id: 9,
        numberLabel: '9',
        question: 'Wie funktionieren flexible Arbeitsplatzkonzepte in vielen Firmen?',
        options: {
          a: 'Jeder Mitarbeiter arbeitet ausschließlich von zu Hause aus.',
          b: 'Die Angestellten wählen täglich einen freien Tisch und nutzen Rollcontainer.',
          c: 'Die Büros werden jeden Monat komplett umgebaut.',
        },
        correctOption: 'b',
        explanation:
          'Laut Absatz 3 hat niemand mehr einen festen Schreibtisch, sondern sucht sich morgens einen freien Platz.',
      },
      {
        id: 10,
        numberLabel: '10',
        question: 'Wie lösen erfolgreiche Firmen das Problem der fehlenden Ruhe im Großraumbüro?',
        options: {
          a: 'Sie verbieten alle geschäftlichen Telefonate im gesamten Gebäude.',
          b: 'Sie schaffen spezielle schalldichte Räume für konzentriertes Arbeiten.',
          c: 'Sie kehren komplett zu Einzelbüros zurück.',
        },
        correctOption: 'b',
        explanation:
          'Im letzten Satz heißt es, dass Unternehmen schallisolierte Rückzugsräume einrichten.',
      },
    ],
  },
  lv3: {
    instruction:
      'Lesen Sie zuerst die zehn Situationen (11–20) und dann die zwölf Anzeigen (A–L). Welche Anzeige passt zu welcher Situation? Wenn keine Anzeige passt, wählen Sie „X“.',
    ads: [
      {
        letter: 'A',
        title: 'CarSharing CityMobil – Auto nutzen statt besitzen',
        content:
          'Über 200 Fahrzeuge im gesamten Stadtgebiet rund um die Uhr per App buchbar. Keine monatliche Grundgebühr für Studierende und Auszubildende. Benzin und Versicherung inklusive.',
      },
      {
        letter: 'B',
        title: 'Mitfahrzentrale Direkt – Günstig durch ganz Deutschland',
        content:
          'Fahren Sie als Mitfahrer bequem von Stadt zu Stadt und teilen Sie sich die Benzinkosten mit geprüften Fahrern. Täglich hunderte Verbindungen.',
      },
      {
        letter: 'C',
        title: 'Bewerbungs-Check & Karriereberatung',
        content:
          'Wir optimieren Ihren Lebenslauf und Ihr Anschreiben für den deutschen Arbeitsmarkt und trainieren mit Ihnen das Vorstellungsgespräch. Einzelberatung vor Ort oder per Video.',
      },
      {
        letter: 'D',
        title: 'Oldtimer-Werkstatt & Stellplätze „Trocken & Sicher“',
        content:
          'Beheizte und bewachte Einstellplätze für selten genutzte Fahrzeuge und Saisonautos. Auf Wunsch inklusive Batteriewartung und Reifendruckkontrolle.',
      },
      {
        letter: 'E',
        title: 'Fahrradverleih „Radlos“ am Hauptbahnhof',
        content:
          'Citybikes, Trekkingräder und E-Bikes für Tagesausflüge oder Wochenendtouren. Inklusive Helm, Schloss und Radwanderkarte.',
      },
      {
        letter: 'F',
        title: 'Volkshochschule – Steuererklärung leicht gemacht',
        content:
          'Wochenendseminar für Arbeitnehmer und Studierende: Welche Ausgaben können Sie absetzen und wie funktioniert die elektronische Abgabe? Gebühr: 38 €.',
      },
      {
        letter: 'G',
        title: 'Möbel-Mitnahme & Kleintransporte',
        content:
          'Sie haben ein Sofa oder eine Waschmaschine gekauft und kein eigenes Auto? Wir liefern Ihre Einkäufe noch am selben Tag bis in die Wohnung.',
      },
      {
        letter: 'H',
        title: 'Jugendherberge Seepark – Gruppenreisen & Schulklassen',
        content:
          'Preiswerte Mehrbettzimmer direkt am See mit Vollpension, Sportplätzen und Seminarräumen für Jugendgruppen und Vereine.',
      },
      {
        letter: 'I',
        title: 'Notdienst Schlüsseldienst & Sicherheitstechnik',
        content:
          '24 Stunden erreichbar zum garantierten Festpreis ohne versteckte Anfahrtskosten. Türöffnungen innerhalb von 30 Minuten.',
      },
      {
        letter: 'J',
        title: 'Digital-Café für Senioren',
        content:
          'Jeden Donnerstagvormittag erklären junge Freiwillige älteren Menschen kostenlos die Bedienung von Smartphone, Tablet und Online-Banking.',
      },
      {
        letter: 'K',
        title: 'Kletterhalle „Gipfelsturm“ – Schnupperkurs für Einsteiger',
        content:
          'Lernen Sie die Grundlagen des sicheren Kletterns unter Anleitung erfahrener Trainer. Leihausrüstung (Gurt und Schuhe) im Preis inbegriffen.',
      },
      {
        letter: 'L',
        title: 'Hotel Business-Plus – Zimmer mit komplettem Büroservice',
        content:
          'Ideal für Geschäftsreisende: Kostenloses Highspeed-Internet, Drucker und Scanner direkt auf dem Zimmer sowie ruhige Konferenzräume.',
      },
    ],
    situations: [
      {
        id: 11,
        numberLabel: '11',
        situation:
          'Sie besitzen kein eigenes Auto, möchten aber als Auszubildender gelegentlich für ein paar Stunden einen Wagen in Ihrer Stadt mieten.',
        correctAd: 'A',
        explanation:
          'CarSharing CityMobil (Anzeige A) bietet Autos per App ohne Grundgebühr für Azubis an.',
      },
      {
        id: 12,
        numberLabel: '12',
        situation:
          'Sie müssen geschäftlich verreisen und im Hotel abends noch Verträge ausdrucken und einscannen.',
        correctAd: 'L',
        explanation:
          'Hotel Business-Plus (Anzeige L) bietet Zimmer mit Drucker, Scanner und Büroservice.',
      },
      {
        id: 13,
        numberLabel: '13',
        situation:
          'Sie möchten sich um eine Stelle bewerben und suchen professionelle Hilfe bei der Überarbeitung Ihres Lebenslaufs.',
        correctAd: 'C',
        explanation:
          'Anzeige C bietet Optimierung von Lebenslauf und Anschreiben sowie Interviewtraining.',
      },
      {
        id: 14,
        numberLabel: '14',
        situation:
          'Ihr Großvater hat ein neues Smartphone bekommen und möchte lernen, wie er damit sicher Nachrichten verschickt.',
        correctAd: 'J',
        explanation:
          'Im Digital-Café für Senioren (Anzeige J) wird älteren Menschen die Smartphone-Bedienung erklärt.',
      },
      {
        id: 15,
        numberLabel: '15',
        situation:
          'Sie besitzen ein teures Sommerfahrzeug, das Sie im Winter nicht fahren und für mehrere Monate sicher unterstellen möchten.',
        correctAd: 'D',
        explanation:
          'Anzeige D vermietet bewachte und beheizte Stellplätze für selten genutzte Fahrzeuge.',
      },
      {
        id: 16,
        numberLabel: '16',
        situation:
          'Sie suchen einen Babysitter, der am Freitagabend auf Ihre zwei kleinen Kinder aufpasst.',
        correctAd: 'X',
        explanation: 'Keine der Anzeigen bietet Kinderbetreuung oder Babysitting an. Daher X.',
      },
      {
        id: 17,
        numberLabel: '17',
        situation:
          'Sie möchten lernen, wie Sie Ihre Einkommensteuer selbst am Computer ausfüllen können.',
        correctAd: 'F',
        explanation: 'Anzeige F ist ein VHS-Seminar zur elektronischen Steuererklärung.',
      },
      {
        id: 18,
        numberLabel: '18',
        situation:
          'Sie haben in einem Möbelhaus einen Schrank gekauft und suchen jemanden, der ihn sofort nach Hause transportiert.',
        correctAd: 'G',
        explanation:
          'Anzeige G übernimmt Kleintransporte und liefert gekaufte Möbel noch am selben Tag.',
      },
      {
        id: 19,
        numberLabel: '19',
        situation:
          'Sie möchten am Wochenende eine Radtour am Fluss machen und benötigen dafür ein Elektrofahrrad.',
        correctAd: 'E',
        explanation:
          'Der Fahrradverleih am Hauptbahnhof (Anzeige E) vermietet E-Bikes für Wochenendtouren.',
      },
      {
        id: 20,
        numberLabel: '20',
        situation:
          'Sie möchten eine Sprachreise nach Spanien buchen, um dort Spanisch zu lernen.',
        correctAd: 'X',
        explanation: 'Keine Anzeige vermittelt Sprachreisen ins Ausland. Daher X.',
      },
    ],
  },
  sb1: {
    instruction:
      'Lesen Sie den folgenden Text und entscheiden Sie, welches Wort (a, b oder c) in die jeweilige Lücke (21–30) passt.',
    title: 'Tipps gegen Prüfungsangst',
    textTemplate:
      'Viele Lernende kennen das unangenehme Gefühl kurz vor einer wichtigen Sprachprüfung: Das Herz schlägt schneller und man hat Angst, plötzlich alles {{1}} zu haben. Dabei ist eine gewisse Nervosität völlig normal und hilft dem Gehirn sogar {{2}}, sich besser zu konzentrieren.\n\nDamit die Aufregung jedoch nicht zu groß wird, sollten Sie bereits mehrere Wochen vor dem Termin mit einer realistischen Planung {{3}}. Teilen Sie den Lernstoff in kleine Einheiten ein, {{4}} Sie nicht erst am letzten Abend unter Zeitdruck geraten.\n\nSehr hilfreich ist es außerdem, Prüfungssituationen unter echten Bedingungen zu trainieren. Stellen Sie sich beim Bearbeiten eines Modelltests einen Wecker, {{5}} Sie ein Gefühl für die verfügbare Zeit bekommen. Wer weiß, wie schnell neunzig Minuten vergehen, bleibt am Prüfungstag deutlich {{6}}.\n\nAm Abend vor der Prüfung empfiehlt es sich, die Bücher rechtzeitig zur Seite zu legen. Ein langer Spaziergang oder ein Treffen mit Freunden sorgt {{7}}, dass Sie abschalten können. Ausreichend Schlaf ist nämlich viel wichtiger, {{8}} bis tief in die Nacht Vokabeln zu wiederholen.\n\nDenken Sie am Prüfungsmorgen daran, frühzeitig loszufahren, {{9}} mögliche Verspätungen bei Bus oder Bahn auszugleichen. Wenn Sie gut vorbereitet sind, gibt es keinen Grund, an Ihrem Erfolg zu {{10}}.',
    gaps: [
      {
        id: 1,
        numberLabel: '21',
        options: { a: 'vergessen', b: 'vergesst', c: 'vergessend' },
        correctOption: 'a',
        explanation: 'Infinitiv Perfekt: „alles vergessen zu haben“.',
      },
      {
        id: 2,
        numberLabel: '22',
        options: { a: 'dafür', b: 'dabei', c: 'daran' },
        correctOption: 'b',
        explanation: '„jemandem bei etwas helfen“ → Pronominaladverb „dabei“.',
      },
      {
        id: 3,
        numberLabel: '23',
        options: { a: 'anfangen', b: 'beginnen', c: 'starten' },
        correctOption: 'b',
        explanation: 'Feste Präposition: „mit einer Planung beginnen“ (stilistisch am besten auf B2).',
      },
      {
        id: 4,
        numberLabel: '24',
        options: { a: 'damit', b: 'weil', c: 'obwohl' },
        correctOption: 'a',
        explanation: 'Finalsatz (Zweck/Absicht): „damit Sie nicht unter Zeitdruck geraten“.',
      },
      {
        id: 5,
        numberLabel: '25',
        options: { a: 'so dass', b: 'trotzdem', c: 'während' },
        correctOption: 'a',
        explanation: 'Konsekutivsatz (Folge): „so dass Sie ein Gefühl bekommen“.',
      },
      {
        id: 6,
        numberLabel: '26',
        options: { a: 'gelassener', b: 'gelassen', c: 'gelassenste' },
        correctOption: 'a',
        explanation: 'Komparativ nach „deutlich“: „deutlich gelassener“.',
      },
      {
        id: 7,
        numberLabel: '27',
        options: { a: 'dafür', b: 'darüber', c: 'darauf' },
        correctOption: 'a',
        explanation: '„für etwas sorgen“ → Pronominaladverb „dafür“.',
      },
      {
        id: 8,
        numberLabel: '28',
        options: { a: 'wie', b: 'als', c: 'denn' },
        correctOption: 'b',
        explanation: 'Nach dem Komparativ („viel wichtiger“) steht immer „als“.',
      },
      {
        id: 9,
        numberLabel: '29',
        options: { a: 'um', b: 'für', c: 'ohne' },
        correctOption: 'a',
        explanation: 'Infinitivkonstruktion mit Zweck: „um … auszugleichen“.',
      },
      {
        id: 10,
        numberLabel: '30',
        options: { a: 'zweifeln', b: 'denken', c: 'hoffen' },
        correctOption: 'a',
        explanation: 'Feste Verbverbindung: „an etwas zweifeln“.',
      },
    ],
  },
  sb2: {
    instruction:
      'Lesen Sie den folgenden Text und entscheiden Sie, welches Wort aus dem Wortkasten (A–O) in welche Lücke (31–40) passt. Fünf Wörter bleiben übrig.',
    title: 'Kündigung einer Mitgliedschaft im Fitnessstudio',
    textTemplate:
      'Sehr geehrte Damen und Herren,\n\nhiermit kündige ich meine Mitgliedschaft in Ihrem Fitnessstudio (Mitgliedsnummer 10948) {{1}} zum nächstmöglichen Zeitpunkt, dem 31. März dieses Jahres.\n\nAufgrund eines beruflichen {{2}} in eine andere Stadt ist es mir leider nicht mehr möglich, Ihr Studio weiterhin regelmäßig zu {{3}}. Ich habe mich bei Ihnen stets sehr wohlgefühlt und möchte mich besonders für die kompetente {{4}} durch Ihr Trainerteam bedanken.\n\nBitte senden Sie mir eine schriftliche {{5}} dieser Kündigung unter Angabe des genauen Beendigungsdatums an meine oben genannte Adresse. Gleichzeitig widerrufe ich die Ihnen erteilte {{6}} zum Einzug der monatlichen Beiträge ab dem 1. April.\n\nMeine Mitgliedskarte werde ich am letzten Trainingstag persönlich am Empfang {{7}}. Sollten bis zum Vertragsende noch offene {{8}} bestehen, bitte ich um eine kurze Mitteilung.\n\nIch wünsche Ihrem gesamten Team weiterhin viel {{9}} und bedanke mich für die angenehme {{10}}.\n\nMit freundlichen Grüßen\nTariq Alami',
    wordBank: [
      { letter: 'A', word: 'ABGEBEN' },
      { letter: 'B', word: 'BESTÄTIGUNG' },
      { letter: 'C', word: 'BETREUUNG' },
      { letter: 'D', word: 'BESUCHEN' },
      { letter: 'E', word: 'EINZUGSERMÄCHTIGUNG' },
      { letter: 'F', word: 'ERFOLG' },
      { letter: 'G', word: 'FRISTGERECHT' },
      { letter: 'H', word: 'KOSTEN' },
      { letter: 'I', word: 'UMZUGS' },
      { letter: 'J', word: 'ZUSAMMENARBEIT' },
      { letter: 'K', word: 'VERLÄNGERUNG' },
      { letter: 'L', word: 'ABGELEHNT' },
      { letter: 'M', word: 'GEBÜHR' },
      { letter: 'N', word: 'VERTRAG' },
      { letter: 'O', word: 'ANMELDUNG' },
    ],
    gaps: [
      {
        id: 1,
        numberLabel: '31',
        correctLetter: 'G',
        explanation: 'Standardformel bei Kündigungen: „fristgerecht zum nächstmöglichen Zeitpunkt“.',
      },
      {
        id: 2,
        numberLabel: '32',
        correctLetter: 'I',
        explanation: 'Genitiv nach „Aufgrund eines beruflichen …“: „Umzugs“.',
      },
      {
        id: 3,
        numberLabel: '33',
        correctLetter: 'D',
        explanation: '„ein Fitnessstudio besuchen“.',
      },
      {
        id: 4,
        numberLabel: '34',
        correctLetter: 'C',
        explanation: 'Durch Trainer erfolgt eine fachliche „Betreuung“.',
      },
      {
        id: 5,
        numberLabel: '35',
        correctLetter: 'B',
        explanation: '„eine schriftliche Bestätigung dieser Kündigung“.',
      },
      {
        id: 6,
        numberLabel: '36',
        correctLetter: 'E',
        explanation: 'Rechtlicher Begriff für automatische Abbuchungen: „Einzugsermächtigung“.',
      },
      {
        id: 7,
        numberLabel: '37',
        correctLetter: 'A',
        explanation: '„die Mitgliedskarte am Empfang abgeben“.',
      },
      {
        id: 8,
        numberLabel: '38',
        correctLetter: 'H',
        explanation: '„offene Kosten“ (= noch nicht bezahlte Beträge).',
      },
      {
        id: 9,
        numberLabel: '39',
        correctLetter: 'F',
        explanation: 'Höflicher Wunsch am Briefende: „weiterhin viel Erfolg“.',
      },
      {
        id: 10,
        numberLabel: '40',
        correctLetter: 'J',
        explanation: 'Passender Schluss: „für die angenehme Zusammenarbeit“ (oder Zeit).',
      },
    ],
  },
  sa: {
    instruction:
      'Wählen Sie EINE der beiden Aufgaben und schreiben Sie mindestens 150 Wörter. Gehen Sie auf alle vier Leitpunkte ein.',
    durationMinutes: 30,
    maxPoints: 45,
    topics: [
      {
        id: 'A',
        category: 'Bitte um Information',
        title: 'Anfrage zu einem Ausbildungsplatz als Fachinformatiker',
        situation:
          'Sie haben auf einer Jobbörse eine Stellenanzeige eines IT-Unternehmens in Frankfurt gesehen, das Auszubildende sucht.',
        sourceText:
          'Stellenanzeige: „TechSolutions Frankfurt GmbH – Ausbildung zum Fachinformatiker für Anwendungsentwicklung · Start: 1. September · Internationale Bewerber willkommen!“',
        bulletPoints: [
          'Stellen Sie sich vor und beschreiben Sie Ihre bisherigen Kenntnisse im IT-Bereich und in der deutschen Sprache.',
          'Fragen Sie, welche schulischen Zeugnisse und Anerkennungen für die Bewerbung eingereicht werden müssen.',
          'Erkundigen Sie sich, ob das Unternehmen bei der Suche nach einer Unterkunft oder beim Visumsverfahren unterstützt.',
          'Fragen Sie, ob ein Vorstellungsgespräch per Videokonferenz möglich ist.',
        ],
        targetWordsMin: 150,
        targetWordsMax: 220,
        sampleSolution:
          'Betreff: Anfrage zur Ausbildung als Fachinformatiker für Anwendungsentwicklung\n\nSehr geehrte Damen und Herren,\n\nmit großem Interesse habe ich Ihre Stellenanzeige für die Ausbildung zum Fachinformatiker gelesen. Mein Name ist Youssef Bennani, ich bin 21 Jahre alt und lebe derzeit in Marokko. Nach meinem Abitur mit Schwerpunkt Mathematik habe ich bereits erste eigene Webprojekte programmiert und bereite mich aktuell auf die telc-B2-Prüfung vor.\n\nBevor ich Ihnen meine vollständigen Bewerbungsunterlagen zusende, möchte ich gerne einige organisatorische Fragen klären. Könnten Sie mir bitte mitteilen, ob für meine Bewerbung bereits eine offizielle Zeugnisanerkennung vorliegen muss oder ob zunächst beglaubigte Übersetzungen ausreichen?\n\nDa ich aus dem Ausland nach Frankfurt ziehen würde, interessiert mich außerdem, ob Ihr Unternehmen internationale Auszubildende beim Visumsverfahren oder bei der Suche nach einem Zimmer unterstützt.\n\nAbschließend möchte ich fragen, ob ein erstes Kennenlernen und Vorstellungsgespräch bequem per Videokonferenz stattfinden könnte.\n\nVielen Dank im Voraus für Ihre Rückmeldung.\n\nMit freundlichen Grüßen\nYoussef Bennani',
      },
      {
        id: 'B',
        category: 'Beschwerde',
        title: 'Beschwerde über mangelhafte Bedingungen in einem Sprachkurs',
        situation:
          'Sie besuchen seit zwei Wochen einen teuren Abendkurs an einer privaten Sprachschule, aber mehrere Versprechen aus dem Prospekt werden nicht eingehalten.',
        sourceText:
          'Kursprospekt: „Kleine Lerngruppen (max. 8 Personen) · Moderne Klimaanlage · Kostenlose Lernmaterialien inklusive.“',
        bulletPoints: [
          'Erklären Sie, welchen Kurs Sie gebucht haben und warum Sie sich für diese Schule entschieden haben.',
          'Beschreiben Sie die konkreten Mängel (überfüllter Raum, defekte Klimaanlage, fehlende Bücher).',
          'Schildern Sie, wie sich diese Situation auf Ihren Lernerfolg auswirkt.',
          'Fordern Sie eine schnelle Verbesserung oder eine teilweise Rückerstattung der Kursgebühr.',
        ],
        targetWordsMin: 150,
        targetWordsMax: 220,
        sampleSolution:
          'Betreff: Beschwerde über die Kursbedingungen im B2-Abendkurs\n\nSehr geehrte Damen und Herren,\n\nseit zwei Wochen nehme ich an Ihrem B2-Abendkurs teil. Ich habe mich bewusst für Ihre Sprachschule entschieden, weil Sie in Ihrem Prospekt kleine Lerngruppen mit maximal acht Personen, eine moderne Klimaanlage sowie kostenlose Unterrichtsmaterialien versprochen haben.\n\nLeider entspricht die Realität überhaupt nicht diesen Angaben. In unserem Kursraum sitzen inzwischen siebzehn Teilnehmende, sodass kaum Zeit für aktive Sprechübungen bleibt. Zudem funktioniert die Klimaanlage seit Beginn nicht, was das Konzentrieren am Abend extrem erschwert, und wir mussten unsere Lehrbücher entgegen der Vereinbarung selbst bezahlen.\n\nUnter diesen Umständen ist eine effektive Prüfungsvorbereitung kaum möglich, obwohl ich im kommenden Monat die offizielle telc-B2-Prüfung ablegen möchte. Ich bitte Sie daher dringend, die Gruppe bis kommenden Montag zu teilen und uns die Kosten für die Bücher zu erstatten. Sollte sich die Situation nicht kurzfristig ändern, erwarte ich eine angemessene Teilrückerstattung meiner Kursgebühr.\n\nMit freundlichen Grüßen\nSalma Idrissi',
      },
    ],
    criteriaChecklist: [
      {
        id: 'b2_c1',
        label: 'Aufgabenbewältigung (alle 4 Leitpunkte)',
        description: 'Alle vier geforderten Inhaltspunkte wurden ausführlich und logisch behandelt.',
      },
      {
        id: 'b2_c2',
        label: 'Kommunikative Gestaltung & Register',
        description: 'Angemessener formeller Stil, klare Absatzstruktur und passende Grußformeln.',
      },
      {
        id: 'b2_c3',
        label: 'Formale Richtigkeit (B2-Grammatik)',
        description: 'Sichere Verwendung von Nebensätzen, Passiv, Konjunktiv II und Präpositionen.',
      },
      {
        id: 'b2_c4',
        label: 'Wortschatzspektrum & Verknüpfung',
        description: 'Abwechslungsreiche B2-Formulierungen und flüssige Satzverbindungen.',
      },
    ],
  },
};

export const TELC_B2_GOGERMANY_3: TelcSimExamSet = {
  id: 'telc-b2-gogermany-03',
  title: 'telc Deutsch B2 – Modelltest 3 (Wissenschaft, Gesellschaft & Freizeit)',
  subtitle: 'Kompletter Prüfungssatz für GoGermany (Lesen, Sprachbausteine & Schreiben)',
  level: 'B2',
  durationMinutes: 90,
  isBuiltIn: true,
  createdAt: '2026-12-04T11:02:00.000Z',
  lv1: {
    instruction:
      'Lesen Sie zuerst die zehn Überschriften (A–J). Lesen Sie dann die fünf Texte (1–5) und entscheiden Sie, welche Überschrift am besten zu welchem Text passt.',
    headings: [
      { letter: 'A', text: 'Warum gedruckte Bücher trotz E-Books beliebt bleiben' },
      { letter: 'B', text: 'Neues Gesetz verbietet den Verkauf von Brettspielen an Schulen' },
      { letter: 'C', text: 'Wie ehrenamtliche Hilfe das eigene Wohlbefinden steigert' },
      { letter: 'D', text: 'Zu viel Spielzeug kann die Fantasie von Kindern bremsen' },
      { letter: 'E', text: 'Warum junge Erwachsene keine Nachrichten mehr lesen' },
      { letter: 'F', text: 'Spürhunde erkennen verbotene Substanzen am Flughafen' },
      { letter: 'G', text: 'Klassische Nachrichtenmedien genießen weiterhin hohes Vertrauen' },
      { letter: 'H', text: 'Wie man durch Zucker langfristig bessere Noten schreibt' },
      { letter: 'I', text: 'Warum Katzen besser riechen können als Spürhunde' },
      { letter: 'J', text: 'Gemeinsames Spielen am Tisch stärkt den Zusammenhalt' },
    ],
    texts: [
      {
        id: 1,
        text: 'Vor einigen Jahren sagten Medienexperten voraus, dass klassische Bücher auf Papier schon bald durch elektronische Lesegeräte verdrängt würden. Doch die Verkaufszahlen zeigen ein anderes Bild: Viele Leserinnen und Leser schätzen es nach wie vor, ein Buch in den Händen zu halten, Seiten umzublättern und Notizen an den Rand zu schreiben – ganz ohne Akku und Bildschirm.',
        correctHeading: 'A',
        explanation:
          'Text 1 zeigt, dass gedruckte Bücher trotz digitaler Konkurrenz weiterhin stark nachgefragt werden (Überschrift A).',
      },
      {
        id: 2,
        text: 'Am Zoll leisten ausgebildete Spürhunde unverzichtbare Arbeit. Dank ihrer rund 200 Millionen Riechzellen können sie selbst kleinste Mengen versteckter Drogen oder verbotener Lebensmittel in Reisekoffern aufspüren. Nach einer mehrjährigen Ausbildung arbeiten die Tiere bis zu zehn Jahre lang an Flughäfen und Grenzen.',
        correctHeading: 'F',
        explanation:
          'Text 2 beschreibt den Einsatz von Spürhunden bei der Suche nach geschmuggelten Substanzen (Überschrift F).',
      },
      {
        id: 3,
        text: 'Obwohl Smartphones und Videospiele allgegenwärtig sind, verzeichnen Hersteller klassischer Brettspiele seit Jahren steigende Umsätze. Spieleforscher erklären dieses Phänomen damit, dass Familie und Freunde an einem gemeinsamen Tisch zusammensitzen, miteinander lachen und unmittelbare soziale Nähe erleben.',
        correctHeading: 'J',
        explanation:
          'Text 3 erklärt, warum analoge Brettspiele das Gemeinschaftsgefühl stärken (Überschrift J).',
      },
      {
        id: 4,
        text: 'Eine aktuelle Untersuchung zum Informationsverhalten junger Menschen widerlegt das Vorurteil, dass sich unter 30-Jährige nicht für Politik und Weltgeschehen interessieren. Zwar nutzen viele soziale Netzwerke für den Austausch, doch wenn es um verlässliche Nachrichten geht, vertrauen die meisten weiterhin klassischen Tageszeitungen und öffentlich-rechtlichen Sendern.',
        correctHeading: 'G',
        explanation:
          'Text 4 belegt, dass traditionelle Medien auch bei jungen Menschen als glaubwürdiger gelten als soziale Netzwerke (Überschrift G).',
      },
      {
        id: 5,
        text: 'Wer regelmäßig Zeit für andere Menschen aufwendet, spendet oder sich in einem Verein engagiert, tut nicht nur der Gesellschaft etwas Gutes, sondern auch sich selbst. Hirnforscher konnten nachweisen, dass großzügiges Handeln das Belohnungszentrum im Gehirn aktiviert und nachweislich zu mehr Lebenszufriedenheit führt.',
        correctHeading: 'C',
        explanation:
          'Text 5 zeigt den wissenschaftlichen Zusammenhang zwischen ehrenamtlichem Engagement und eigenem Glücksgefühl (Überschrift C).',
      },
    ],
  },
  lv2: {
    instruction:
      'Lesen Sie den folgenden Text und lösen Sie die Aufgaben 6 bis 10. Entscheiden Sie, welche Lösung (a, b oder c) jeweils richtig ist.',
    title: 'Mehrsprachig aufwachsen: Chancen und Missverständnisse',
    subtitle:
      'Was Entwicklungspsychologen Eltern raten, deren Kinder mit zwei oder mehr Sprachen groß werden',
    paragraphs: [
      'In einer globalisierten Welt wünschen sich viele Eltern, dass ihre Kinder schon früh mehrere Sprachen beherrschen. Entwicklungspsychologen bestätigen, dass mehrsprachig aufwachsende Kinder oft ein besseres Gespür für sprachliche Strukturen entwickeln und sich leichter in unterschiedliche Perspektiven hineinversetzen können.',
      'Entscheidend für den Erfolg ist jedoch, dass das Kind eine natürliche und emotionale Beziehung zur jeweiligen Sprache aufbaut. Fachleute raten Eltern davon ab, mit ihren Kindern krampfhaft in einer Fremdsprache zu sprechen, die sie selbst nicht sicher beherrschen. Viel sinnvoller ist es, wenn jedes Elternteil konsequent in seiner eigenen Muttersprache mit dem Kind kommuniziert, sodass klare und verlässliche Sprachgewohnheiten entstehen.',
      'Die früher weit verbreitete Sorge, dass zwei Sprachen Kleinkinder überfordern oder zu einer dauerhaften Sprachverzögerung führen könnten, gilt heute als widerlegt. Zwar mischen Kinder am Anfang gelegentlich Wörter aus beiden Sprachen in einem Satz, doch schon nach kurzer Zeit trennen sie beide Systeme mühelos voneinander. Selbst wenn der Kontakt zu einer zweiten Sprache nur an einigen Tagen pro Woche stattfindet, bereichert dies die sprachliche Entwicklung.',
    ],
    questions: [
      {
        id: 6,
        numberLabel: '6',
        question: 'Welchen Vorteil haben Kinder, die mehrsprachig aufwachsen?',
        options: {
          a: 'Sie lernen später automatisch fünf weitere Sprachen ohne Unterricht.',
          b: 'Sie erkennen Sprachstrukturen leichter und sind sozial flexibler.',
          c: 'Sie benötigen in der Schule keinen Fremdsprachenunterricht mehr.',
        },
        correctOption: 'b',
        explanation:
          'Laut Absatz 1 entwickeln sie ein besseres Gespür für Strukturen und können sich leichter in andere Perspektiven hineinversetzen.',
      },
      {
        id: 7,
        numberLabel: '7',
        question: 'Was empfehlen Psychologen den Eltern bei der zweisprachigen Erziehung?',
        options: {
          a: 'Jeder Elternteil sollte möglichst seine eigene Muttersprache sprechen.',
          b: 'Eltern sollten zu Hause ausschließlich Englisch verwenden.',
          c: 'Man sollte erst nach dem zehnten Lebensjahr mit einer zweiten Sprache beginnen.',
        },
        correctOption: 'a',
        explanation:
          'Im zweiten Absatz wird empfohlen, dass jedes Elternteil konsequent in seiner eigenen Muttersprache spricht.',
      },
      {
        id: 8,
        numberLabel: '8',
        question: 'Warum sollten Eltern nicht in einer Sprache reden, die sie selbst kaum sprechen?',
        options: {
          a: 'Weil dies im Kindergarten gesetzlich verboten ist.',
          b: 'Weil das Kind eine authentische, emotionale Bindung zur Sprache braucht.',
          c: 'Weil die Kinder sonst überhaupt nicht sprechen lernen.',
        },
        correctOption: 'b',
        explanation:
          'Entscheidend ist laut Text eine natürliche und emotionale Beziehung zur Sprache.',
      },
      {
        id: 9,
        numberLabel: '9',
        question: 'Wie bewerten Forscher heute das Mischen von Wörtern bei zweisprachigen Kindern?',
        options: {
          a: 'Als ein normales Anfangsstadium, das sich bald von selbst legt.',
          b: 'Als ein Zeichen dafür, dass das Kind überfordert ist.',
          c: 'Als eine dauerhafte Störung der Sprachentwicklung.',
        },
        correctOption: 'a',
        explanation:
          'Im dritten Absatz steht, dass Kinder am Anfang zwar gelegentlich Wörter mischen, beide Systeme aber bald mühelos trennen.',
      },
      {
        id: 10,
        numberLabel: '10',
        question: 'Was gilt, wenn ein Kind nur ein- oder zweimal pro Woche Kontakt zur zweiten Sprache hat?',
        options: {
          a: 'Es vergisst dadurch seine eigene Muttersprache.',
          b: 'Auch dieser regelmäßige Impuls wirkt sich positiv auf das Kind aus.',
          c: 'Ein so seltener Kontakt hat keinerlei Wirkung.',
        },
        correctOption: 'b',
        explanation:
          'Der letzte Satz betont, dass auch ein Kontakt an nur einigen Tagen pro Woche die Entwicklung bereichert.',
      },
    ],
  },
  lv3: {
    instruction:
      'Lesen Sie zuerst die zehn Situationen (11–20) und dann die zwölf Anzeigen (A–L). Welche Anzeige passt zu welcher Situation? Wenn keine Anzeige passt, wählen Sie „X“.',
    ads: [
      {
        letter: 'A',
        title: 'Naturkost-Lieferservice „Grüne Kiste“',
        content:
          'Wöchentlich frisches Obst und Gemüse aus regionalem Bio-Anbau direkt bis an Ihre Haustür. Flexibel pausierbar, inklusive Rezeptvorschlägen für die ganze Familie.',
      },
      {
        letter: 'B',
        title: 'Erste-Hilfe-Kurs für Führerscheinbewerber & Betriebe',
        content:
          'Anerkannte Bescheinigung an nur einem Tag (samstags 09:00–16:30 Uhr). Praktische Übungen zur Wiederbelebung und Wundversorgung.',
      },
      {
        letter: 'C',
        title: 'Musikschule Klangwerk – Gitarre, Klavier & Schlagzeug',
        content:
          'Einzel- und Gruppenunterricht für Kinder, Jugendliche und Erwachsene. Leihinstrumente für die ersten drei Monate verfügbar. Kostenlose Schnupperstunde.',
      },
      {
        letter: 'D',
        title: 'Stadtmuseum – Sonderausstellung „Leben ohne Strom“',
        content:
          'Wie gestaltete sich der Alltag auf dem Land vor der Erfindung des elektrischen Lichts? Geöffnet Di–So 10:00–18:00 Uhr.',
      },
      {
        letter: 'E',
        title: 'Fotokurs für Einsteiger – Bessere Bilder mit jeder Kamera',
        content:
          'Lernen Sie an einem Wochenende die Grundlagen von Belichtung, Perspektive und Bildaufbau. Geeignet für Digitalkameras und Smartphones.',
      },
      {
        letter: 'F',
        title: 'Freiwilligenagentur „Engagiert vor Ort“',
        content:
          'Sie möchten sich ehrenamtlich einbringen? Wir vermitteln passende Projekte im Umweltschutz, in der Nachbarschaftshilfe oder bei Sportvereinen.',
      },
      {
        letter: 'G',
        title: 'Lernstudio „MatheFit“ – Prüfungsvorbereitung Abitur',
        content:
          'Intensive Wiederholung aller prüfungsrelevanten Themen in kleinen Gruppen von maximal vier Schülern während der Osterferien.',
      },
      {
        letter: 'H',
        title: 'Fahrrad-Codierung & Diebstahlschutz durch die Polizei',
        content:
          'Lassen Sie Ihr Fahrrad kostenlos registrieren! Bitte Personalausweis und Kaufbeleg mitbringen. Diesen Samstag auf dem Rathausplatz.',
      },
      {
        letter: 'I',
        title: 'Übersetzungsbüro LinguaPro – Beglaubigte Urkunden',
        content:
          'Schnelle und anerkannte Übersetzungen von Zeugnissen, Geburtsurkunden und Verträgen für Behörden und Universitäten in über 25 Sprachen.',
      },
      {
        letter: 'J',
        title: 'Rückenschule & Entspannung am Feierabend',
        content:
          'Präventionskurs zur Stärkung der Rückenmuskulatur und zum Stressabbau. Von allen gesetzlichen Krankenkassen bezuschusst. Donnerstags 18:30 Uhr.',
      },
      {
        letter: 'K',
        title: 'Tierheim Sonnenschein – Katze oder Hund adoptieren',
        content:
          'Viele liebevolle Tiere suchen ein neues Zuhause. Besuchszeiten Mi–So 14:00–17:00 Uhr. Ausführliche Beratung vor der Vermittlung.',
      },
      {
        letter: 'L',
        title: 'Nachbarschafts-Flohmarkt im Westviertel',
        content:
          'Kleidung, Spielzeug, Geschirr und Raritäten von privat an privat. Sonntag von 10:00 bis 16:00 Uhr auf dem Marktplatz.',
      },
    ],
    situations: [
      {
        id: 11,
        numberLabel: '11',
        situation:
          'Sie benötigen für Ihre Bewerbung an einer deutschen Hochschule eine offiziell anerkannte deutsche Übersetzung Ihres Abiturzeugnisses.',
        correctAd: 'I',
        explanation:
          'Das Übersetzungsbüro LinguaPro (Anzeige I) fertigt beglaubigte Übersetzungen von Zeugnissen für Universitäten an.',
      },
      {
        id: 12,
        numberLabel: '12',
        situation:
          'Sie möchten sich am Wochenende vor Diebstahl schützen und Ihr neues Elektrofahrrad polizeilich registrieren lassen.',
        correctAd: 'H',
        explanation:
          'Anzeige H bietet eine kostenlose Fahrrad-Codierung durch die Polizei auf dem Rathausplatz an.',
      },
      {
        id: 13,
        numberLabel: '13',
        situation:
          'Sie suchen für Ihre Tochter einen Gitarrenkurs, bei dem man zunächst ein Instrument ausleihen kann.',
        correctAd: 'C',
        explanation:
          'Die Musikschule Klangwerk (Anzeige C) bietet Gitarrenunterricht und Leihinstrumente für die ersten drei Monate.',
      },
      {
        id: 14,
        numberLabel: '14',
        situation:
          'Sie haben wegen Ihrer Büroarbeit oft Rückenschmerzen und suchen einen Gesundheitskurs, der von der Krankenkasse unterstützt wird.',
        correctAd: 'J',
        explanation:
          'Anzeige J ist ein Präventionskurs für den Rücken, der von gesetzlichen Krankenkassen bezuschusst wird.',
      },
      {
        id: 15,
        numberLabel: '15',
        situation:
          'Sie möchten einmal pro Woche frisches Bio-Gemüse bequem nach Hause geliefert bekommen.',
        correctAd: 'A',
        explanation:
          'Der Naturkost-Lieferservice (Anzeige A) liefert wöchentlich frisches Bio-Obst und -Gemüse an die Haustür.',
      },
      {
        id: 16,
        numberLabel: '16',
        situation:
          'Sie möchten Ihren alten Kleiderschrank abbauen und suchen einen Schreiner, der ihn repariert.',
        correctAd: 'X',
        explanation:
          'Keine der Anzeigen bietet einen Schreiner- oder Reparaturservice für Möbel an. Daher X.',
      },
      {
        id: 17,
        numberLabel: '17',
        situation:
          'Sie machen bald Ihren Führerschein und brauchen noch die gesetzlich vorgeschriebene Erste-Hilfe-Bescheinigung.',
        correctAd: 'B',
        explanation:
          'Anzeige B bietet einen anerkannten eintägigen Erste-Hilfe-Kurs für Führerscheinbewerber.',
      },
      {
        id: 18,
        numberLabel: '18',
        situation:
          'Sie möchten sich in Ihrer Freizeit ehrenamtlich im Umweltschutz engagieren und suchen ein passendes Projekt.',
        correctAd: 'F',
        explanation:
          'Die Freiwilligenagentur (Anzeige F) vermittelt ehrenamtliche Projekte unter anderem im Umweltschutz.',
      },
      {
        id: 19,
        numberLabel: '19',
        situation:
          'Sie fotografieren gerne im Urlaub und möchten an einem Wochenende lernen, wie man bessere Aufnahmen macht.',
        correctAd: 'E',
        explanation: 'Anzeige E ist ein Wochenend-Fotokurs für Einsteiger.',
      },
      {
        id: 20,
        numberLabel: '20',
        situation: 'Sie suchen eine Ferienwohnung an der Nordsee für zwei Wochen im August.',
        correctAd: 'X',
        explanation: 'Keine Anzeige vermietet Ferienwohnungen an der Nordsee. Daher X.',
      },
    ],
  },
  sb1: {
    instruction:
      'Lesen Sie den folgenden Text und entscheiden Sie, welches Wort (a, b oder c) in die jeweilige Lücke (21–30) passt.',
    title: 'Einladung zum Ehemaligentreffen',
    textTemplate:
      'Liebe ehemalige Kursteilnehmerinnen und Kursteilnehmer,\n\nkaum zu glauben, {{1}} seit unserer gemeinsamen Abschlussprüfung schon wieder zwei Jahre vergangen sind! Viele von Ihnen haben uns in den letzten Monaten geschrieben und erzählt, {{2}} spannend ihr Studium oder ihre Ausbildung in Deutschland verläuft.\n\nDeshalb möchten wir Sie ganz herzlich zu unserem großen Ehemaligentreffen einladen, {{3}} am Samstag, dem 20. Juni, ab 16:00 Uhr in den Räumen unserer Sprachschule stattfindet. Es wäre eine wunderbare Gelegenheit, alte Freundschaften {{4}} und neue Kontakte zu knüpfen.\n\nFür ein kleines Buffet mit landestypischen Spezialitäten und kühlen Getränken ist selbstverständlich {{5}}. Wenn Sie möchten, können Sie gerne Fotos aus Ihrer Kurszeit mitbringen, {{6}} wir gemeinsam in Erinnerungen schwelgen können.\n\nDamit wir besser planen können, bitten wir Sie darum, uns bis zum 10. Juni kurz mitzuteilen, {{7}} Sie teilnehmen werden. Falls Sie jemanden aus Ihrem damaligen Kurs noch regelmäßig treffen, geben Sie diese Einladung bitte gerne {{8}}.\n\nWir freuen uns schon jetzt {{9}} ein fröhliches Wiedersehen mit Ihnen {{10}}!\n\nHerzliche Grüße\nIhr Team von GoGermany',
    gaps: [
      {
        id: 1,
        numberLabel: '21',
        options: { a: 'dass', b: 'ob', c: 'wenn' },
        correctOption: 'a',
        explanation: 'Aussagesatz nach „kaum zu glauben, dass …“.',
      },
      {
        id: 2,
        numberLabel: '22',
        options: { a: 'was', b: 'wie', c: 'wer' },
        correctOption: 'b',
        explanation: 'Gradangabe vor einem Adjektiv: „wie spannend …“.',
      },
      {
        id: 3,
        numberLabel: '23',
        options: { a: 'der', b: 'die', c: 'das' },
        correctOption: 'c',
        explanation: '„das Ehemaligentreffen“ (Neutrum Singular) → Relativpronomen „das“.',
      },
      {
        id: 4,
        numberLabel: '24',
        options: { a: 'aufzufrischen', b: 'auffrischen', c: 'aufgefrischt' },
        correctOption: 'a',
        explanation: 'Infinitiv mit „zu“ bei trennbarem Verb: „aufzufrischen“.',
      },
      {
        id: 5,
        numberLabel: '25',
        options: { a: 'gesorgt', b: 'gewartet', c: 'gekümmert' },
        correctOption: 'a',
        explanation: 'Zustandspassiv: „Für ein Buffet ist gesorgt“.',
      },
      {
        id: 6,
        numberLabel: '26',
        options: { a: 'damit', b: 'obwohl', c: 'seitdem' },
        correctOption: 'a',
        explanation:
          'Finalsatz (Zweck): „damit wir gemeinsam in Erinnerungen schwelgen können“.',
      },
      {
        id: 7,
        numberLabel: '27',
        options: { a: 'ob', b: 'dass', c: 'weil' },
        correctOption: 'a',
        explanation: 'Indirekte Ja/Nein-Frage: „mitzuteilen, ob Sie teilnehmen werden“.',
      },
      {
        id: 8,
        numberLabel: '28',
        options: { a: 'weiter', b: 'zurück', c: 'vorbei' },
        correctOption: 'a',
        explanation: 'Trennbares Verb: „eine Einladung weitergeben“.',
      },
      {
        id: 9,
        numberLabel: '29',
        options: { a: 'auf', b: 'über', c: 'an' },
        correctOption: 'a',
        explanation: 'Vorfreude auf ein zukünftiges Ereignis: „sich freuen auf + Akkusativ“.',
      },
      {
        id: 10,
        numberLabel: '30',
        options: { a: 'allen', b: 'alle', c: 'aller' },
        correctOption: 'a',
        explanation: 'Dativ Plural nach „mit“: „mit Ihnen allen“.',
      },
    ],
  },
  sb2: {
    instruction:
      'Lesen Sie den folgenden Text und entscheiden Sie, welches Wort aus dem Wortkasten (A–O) in welche Lücke (31–40) passt. Fünf Wörter bleiben übrig.',
    title: 'Wohnungsbewerbung an eine Hausverwaltung',
    textTemplate:
      'Sehr geehrte Damen und Herren,\n\nvielen Dank für die freundliche Besichtigung der 2-Zimmer-Wohnung in der Schillerstraße 14 am gestrigen Nachmittag. Die Wohnung hat mir außerordentlich gut {{1}}, sodass ich mich hiermit verbindlich um die {{2}} bewerbe.\n\nSeit Oktober arbeite ich in einer unbefristeten {{3}} als Pflegefachkraft am Städtischen Klinikum. Mein monatliches Nettoeinkommen reicht problemlos aus, um die Warmmiete zuverlässig zu {{4}}. Als ruhiger und ordentlicher Mieter lege ich großen Wert auf ein harmonisches {{5}} mit den Nachbarn.\n\nAlle gewünschten {{6}} – darunter meine letzten drei Gehaltsnachweise, eine aktuelle SCHUFA-Auskunft sowie eine Bescheinigung meines bisherigen Vermieters – habe ich dieser Nachricht als PDF-Datei {{7}}.\n\nEin Einzug wäre für mich flexibel bereits zum 1. des kommenden Monats {{8}}. Für eventuelle Rückfragen stehe ich Ihnen jederzeit gerne zur {{9}}.\n\nIch würde mich sehr über eine positive {{10}} freuen.\n\nMit freundlichen Grüßen\nHamza El Amrani',
    wordBank: [
      { letter: 'A', word: 'ANMIETUNG' },
      { letter: 'B', word: 'BEIGEFÜGT' },
      { letter: 'C', word: 'BEZAHLEN' },
      { letter: 'D', word: 'FESTANSTELLUNG' },
      { letter: 'E', word: 'GEFALLEN' },
      { letter: 'F', word: 'MITEINANDER' },
      { letter: 'G', word: 'MÖGLICH' },
      { letter: 'H', word: 'RÜCKMELDUNG' },
      { letter: 'I', word: 'UNTERLAGEN' },
      { letter: 'J', word: 'VERFÜGUNG' },
      { letter: 'K', word: 'KÜNDIGUNG' },
      { letter: 'L', word: 'VERSPÄTET' },
      { letter: 'M', word: 'KAUTION' },
      { letter: 'N', word: 'BESICHTIGT' },
      { letter: 'O', word: 'UMZUG' },
    ],
    gaps: [
      {
        id: 1,
        numberLabel: '31',
        correctLetter: 'E',
        explanation: 'Perfekt: „Die Wohnung hat mir außerordentlich gut gefallen“.',
      },
      {
        id: 2,
        numberLabel: '32',
        correctLetter: 'A',
        explanation: 'Formeller Ausdruck für das Mieten einer Wohnung: „um die Anmietung bewerben“.',
      },
      {
        id: 3,
        numberLabel: '33',
        correctLetter: 'D',
        explanation: 'Unbefristeter Arbeitsvertrag: „in einer unbefristeten Festanstellung“.',
      },
      {
        id: 4,
        numberLabel: '34',
        correctLetter: 'C',
        explanation: '„die Warmmiete zuverlässig zu bezahlen“.',
      },
      {
        id: 5,
        numberLabel: '35',
        correctLetter: 'F',
        explanation: 'Gutes Verhältnis im Haus: „ein harmonisches Miteinander“.',
      },
      {
        id: 6,
        numberLabel: '36',
        correctLetter: 'I',
        explanation: 'Nachweise und Bescheinigungen nennt man zusammenfassend „Unterlagen“.',
      },
      {
        id: 7,
        numberLabel: '37',
        correctLetter: 'B',
        explanation: '„als PDF-Datei beigefügt“.',
      },
      {
        id: 8,
        numberLabel: '38',
        correctLetter: 'G',
        explanation: '„Ein Einzug wäre … bereits möglich“.',
      },
      {
        id: 9,
        numberLabel: '39',
        correctLetter: 'J',
        explanation: 'Feste Formel: „zur Verfügung stehen“.',
      },
      {
        id: 10,
        numberLabel: '40',
        correctLetter: 'H',
        explanation: 'Höflicher Schluss: „über eine positive Rückmeldung freuen“.',
      },
    ],
  },
  sa: {
    instruction:
      'Wählen Sie EINE der beiden Aufgaben und schreiben Sie mindestens 150 Wörter. Gehen Sie auf alle vier Leitpunkte ein.',
    durationMinutes: 30,
    maxPoints: 45,
    topics: [
      {
        id: 'A',
        category: 'Bitte um Information',
        title: 'Anfrage zu einem Freiwilligen Sozialen Jahr (FSJ)',
        situation:
          'Sie möchten vor Ihrem Studium ein Jahr lang praktische Erfahrungen in einem deutschen Krankenhaus sammeln und schreiben an einen Träger für Freiwilligendienste.',
        sourceText:
          'Info-Flyer: „Freiwilliges Soziales Jahr (FSJ) in Kliniken und Pflegeeinrichtungen · Taschengeld & Seminarwochen inklusive.“',
        bulletPoints: [
          'Erklären Sie, warum Sie ein FSJ in einem Krankenhaus absolvieren möchten.',
          'Fragen Sie nach der Höhe des monatlichen Taschengeldes und ob eine Unterkunft gestellt wird.',
          'Erkundigen Sie sich nach den Voraussetzungen für Bewerber aus dem Ausland (Sprachniveau, Visum).',
          'Fragen Sie, bis wann die Bewerbung für den nächsten Starttermin eingehen muss.',
        ],
        targetWordsMin: 150,
        targetWordsMax: 220,
        sampleSolution:
          'Betreff: Anfrage zum Freiwilligen Sozialen Jahr (FSJ) im Krankenhaus\n\nSehr geehrte Damen und Herren,\n\nmit großem Interesse habe ich Ihren Informationsflyer über das Freiwillige Soziale Jahr gelesen. Da ich im kommenden Jahr Medizin studieren möchte, würde ich zuvor gerne zwölf Monate lang praktische Erfahrungen im Klinikalltag sammeln und die Arbeit mit Patientinnen und Patienten aus nächster Nähe kennenlernen.\n\nKönnten Sie mir bitte mitteilen, wie hoch das monatliche Taschengeld derzeit ist und ob für Freiwillige ein günstiges Zimmer im Personalwohnheim zur Verfügung gestellt wird?\n\nDa ich mich aus Marokko bewerbe, interessiert mich außerdem, welches Sprachzertifikat für eine Zusage erforderlich ist und welche konkreten Unterlagen ich für die Beantragung des Visums von Ihnen erhalte.\n\nAbschließend möchte ich fragen, bis zu welchem Datum meine vollständige Bewerbung für den Beginn im September bei Ihnen eingehen muss und ob ein persönliches Kennenlernen online möglich wäre.\n\nVielen Dank im Voraus für Ihre Unterstützung und Ihre baldige Antwort.\n\nMit freundlichen Grüßen\nImane Chraibi',
      },
      {
        id: 'B',
        category: 'Beschwerde',
        title: 'Beschwerde über eine verspätete und unvollständige Möbellieferung',
        situation:
          'Sie haben in einem Möbelhaus ein Bett und einen Kleiderschrank mit Aufbauservice bestellt, aber bei der Lieferung gab es erhebliche Probleme.',
        sourceText:
          'Lieferschein: „Garantierte Lieferung und fachgerechte Montage innerhalb von 10 Werktagen.“',
        bulletPoints: [
          'Nennen Sie Ihre Bestelldaten und erklären Sie, was vereinbart war.',
          'Beschreiben Sie, was bei der Lieferung schiefgelaufen ist (wochenlange Verspätung, fehlende Teile).',
          'Erklären Sie, welche Unannehmlichkeiten Ihnen dadurch entstanden sind.',
          'Fordern Sie eine sofortige Nachlieferung sowie einen Preisnachlass für die Unannehmlichkeiten.',
        ],
        targetWordsMin: 150,
        targetWordsMax: 220,
        sampleSolution:
          'Betreff: Beschwerde über meine Bestellung Nr. 90312 (Bett und Kleiderschrank)\n\nSehr geehrte Damen und Herren,\n\nvor vier Wochen habe ich in Ihrer Filiale ein Doppelbett und einen Kleiderschrank inklusive Aufbauservice bestellt. Laut Kaufvertrag wurde mir eine pünktliche Lieferung sowie eine fachgerechte Montage innerhalb von zehn Werktagen verbindlich zugesichert.\n\nLeider erfolgte die Zustellung erst gestern mit mehr als zwei Wochen Verspätung, ohne dass ich rechtzeitig informiert wurde. Zu allem Überfluss mussten Ihre Monteure beim Aufbau feststellen, dass die Türen des Kleiderschranks im Lager vergessen wurden, sodass der Schrank nun halbfertig in meinem Schlafzimmer steht.\n\nDa ich wegen des mehrfach verschobenen Termins bereits zweimal Urlaub nehmen musste und meine gesamte Kleidung seit Wochen in Umzugskartons lagert, bin ich äußerst verärgert. Ich erwarte, dass die fehlenden Schranktüren noch in dieser Woche kostenlos geliefert und montiert werden, und bitte um einen angemessenen Preisnachlass von 15 Prozent. Bitte bestätigen Sie mir den neuen Liefertermin bis spätestens Freitag schriftlich per E-Mail.\n\nMit freundlichen Grüßen\nMehdi Berrada',
      },
    ],
    criteriaChecklist: [
      {
        id: 'b2_c1',
        label: 'Aufgabenbewältigung (alle 4 Leitpunkte)',
        description: 'Alle vier geforderten Inhaltspunkte wurden ausführlich und logisch behandelt.',
      },
      {
        id: 'b2_c2',
        label: 'Kommunikative Gestaltung & Register',
        description: 'Angemessener formeller Stil, klare Absatzstruktur und passende Grußformeln.',
      },
      {
        id: 'b2_c3',
        label: 'Formale Richtigkeit (B2-Grammatik)',
        description: 'Sichere Verwendung von Nebensätzen, Passiv, Konjunktiv II und Präpositionen.',
      },
      {
        id: 'b2_c4',
        label: 'Wortschatzspektrum & Verknüpfung',
        description: 'Abwechslungsreiche B2-Formulierungen und flüssige Satzverbindungen.',
      },
    ],
  },
};

export const TELC_B2_GOGERMANY_EXAMS: TelcSimExamSet[] = [
  TELC_B2_GOGERMANY_1,
  TELC_B2_GOGERMANY_2,
  TELC_B2_GOGERMANY_3,
];
