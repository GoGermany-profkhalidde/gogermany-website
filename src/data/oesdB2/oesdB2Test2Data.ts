import type { OesdB2ModelTest } from '../../types/oesdB2ModelTests';

export const OESD_B2_TEST_2: OesdB2ModelTest = {
  id: 'test-2',
  testNumber: 2,
  title: 'ÖSD B2 · Modelltest 2',
  subtitle: 'Kinder & Haustiere · Frauen im Beruf · Ernährung · Familie & Sprachreisen',
  topicsSummary: 'Lesen (4 Aufgaben) · Hören (2 Aufgaben) · Schreiben (2 Aufgaben) · Sprechen (3 Aufgaben)',
  sourceLabel: 'ÖSD Zertifikat B2 · Modelltest 2 (GoGermany.club)',
  reading: {
    durationLabel: 'insgesamt 90 Minuten',
    totalPoints: 20,
    task1: {
      points: 5,
      instructions:
        'Lesen Sie zuerst den folgenden Text und lösen Sie dann die 5 Aufgaben. Kreuzen Sie die richtige Antwort an.',
      articleTitle: 'Brauchen Kinder Haustiere?',
      articleSections: [
        {
          paragraphs: [
            'Fast jedes Kind äußert irgendwann hartnäckig den Wunsch nach einem eigenen Haustier. Doch eine solche Entscheidung will gut durchdacht sein: Ein Tier ist kein vorübergehendes Spielzeug, das man nach kurzer Zeit gelangweilt liegen lässt, sondern eine langfristige Verantwortung über viele Jahre hinweg.',
          ],
        },
        {
          heading: 'Wie wichtig sind Haustiere für ein Kind?',
          paragraphs: [
            'Untersuchungen zeigen, dass sich Kinder im Volksschulalter, die mit einem Heimtier aufwachsen, häufig ausgesprochen positiv in ihrer Gesamtpersönlichkeit entwickeln. Laut Prof. Reinhold Bergler vom Hamburger Forschungskreis Heimtiere und Prof. R. Poresky von der Kansas State University werden solche Kinder oft aktiver, leiden deutlich seltener unter Einsamkeit oder sozialer Isolation und übernehmen ganz nebenbei Verantwortung. Auch unruhige oder schwierige Kinder finden oft mehr innere Ruhe und Ausgeglichenheit. Selbst Kinder, die sonst stundenlang vor dem Computer sitzen, entdecken durch tägliche Spaziergänge und das gemeinsame Spielen mit einem Hund oft ihre Begeisterung für die Natur. Besonders in Großstädten bildet das Haustier oft die wichtigste Brücke zur Tier- und Pflanzenwelt und stärkt die soziale Kompetenz im Umgang mit anderen.',
          ],
        },
        {
          heading: 'Ab wann kann ein Kind für ein Tier selbstständig sorgen?',
          paragraphs: [
            'Die Wiener Tierärztin Dr. Kernstock betont, dass es kein starres Mindestalter gibt, sondern vor allem die persönliche Reife des Kindes zählt. Fest steht jedoch: Ein Kindergartenkind wäre mit der eigenständigen Versorgung überfordert und braucht unbedingt die verlässliche Hilfe der Eltern. Dennoch sollte es von Anfang an kleine altersgerechte Aufgaben übernehmen und einen respektvollen, artgerechten Umgang lernen. Mit etwa acht Jahren können viele Kinder bereits einen Großteil der Pflege übernehmen, während die Hauptverantwortung für einen Hund oder eine Katze frühestens ab etwa zwölf Jahren realistisch ist.',
          ],
        },
        {
          heading: 'Welche Art von Haustier eignet sich für Kinder am besten?',
          paragraphs: [
            'Viele Eltern greifen beim ersten Haustier aus Kosten- und Zeitgründen zu kleinen Tieren wie Hamstern, Meerschweinchen oder Kaninchen. Davon rät Dr. Kernstock ausdrücklich ab: Diese Arten sind überwiegend nachtaktiv, ruhen tagsüber und eignen sich überhaupt nicht als Kuscheltiere, die man ständig hochnehmen kann. Sofern die Familie bereit ist, sich langfristig zu binden, sind Hund oder Katze – selbst bei kleineren Kindern – deutlich besser geeignet.',
          ],
        },
        {
          heading: 'Hund oder Katze?',
          paragraphs: [
            'Während Katzen eigenständiger sind und sich lange selbst beschäftigen können, suchen Hunde intensiv die Nähe und Aufmerksamkeit ihrer Bezugspersonen.',
          ],
        },
        {
          heading: 'Besteht eine Gefahr – Tier und Baby?',
          paragraphs: [
            'Ob es zu Eifersucht kommt, hängt stark vom Wesen des jeweiligen Tieres ab. Wird das Tier frühzeitig und ruhig an den Familienzuwachs gewöhnt, verläuft das Zusammenleben meist problemlos. Dennoch gilt eine eiserne Regel: Ein Tier darf niemals unbeaufsichtigt mit einem Kleinkind allein bleiben. Kleinkinder werden beim Spielen rasch übermütig, und wenn dem Tier das Spielverhalten zu viel wird, kann es sich zur Wehr setzen. Kinder müssen daher früh begreifen, dass fressende oder schlafende Tiere tabu sind.',
          ],
        },
      ],
      questions: [
        {
          number: 1,
          prompt: 'Kinder, die ein Tier haben, …',
          options: {
            A: 'sind seltener einsam und weniger zurückgezogen, als Kinder ohne Tiere.',
            B: 'können auch zu Problemkindern werden.',
            C: 'haben oft Schwierigkeiten, ihre soziale Kompetenz zu erweitern.',
          },
          correctOption: 'A',
        },
        {
          number: 2,
          prompt: 'Kinder, die viel Zeit vor dem Computer verbringen, …',
          options: {
            A: 'gehen nicht gern Gassi.',
            B: 'spielen nicht gern mit ihrem Hund.',
            C: 'können gerade durch den Hund die Natur lieb gewinnen.',
          },
          correctOption: 'C',
        },
        {
          number: 3,
          prompt: 'Für Kinder, die noch in den Kindergarten gehen, …',
          options: {
            A: 'darf man kein Haustier kaufen.',
            B: 'ist es keine angemessene Aufgabe, sich um ein Tier allein kümmern zu müssen.',
            C: 'kann man ein Tier kaufen, und sie lernen es schnell Verantwortung zu übernehmen.',
          },
          correctOption: 'B',
        },
        {
          number: 4,
          prompt: 'Als erstes Haustier sollte man einem Kind …',
          options: {
            A: 'am besten einen Hund oder eine Katze kaufen.',
            B: 'ein pflegeleichtes Kleintier kaufen.',
            C: 'eher Nachttiere kaufen, weil sie ruhiger sind und viel schlafen.',
          },
          correctOption: 'A',
        },
        {
          number: 5,
          prompt: 'Für Kleinkinder können Haustiere gefährlich werden,',
          options: {
            A: 'weil die Tiere immer sehr viel fressen.',
            B: 'wenn dem Tier das Spielverhalten vom Kind nicht mehr entspricht.',
            C: 'wenn das Kind eifersüchtig reagiert.',
          },
          correctOption: 'B',
        },
      ],
    },
    task2: {
      points: 5,
      instructions:
        'Lesen Sie die 10 Überschriften und ordnen Sie dann den Texten (1–5) die passende Überschrift (A–J) zu. Pro Text passt nur eine Überschrift.',
      headings: [
        { letter: 'A', text: 'Frauen verdienen in der Finanzbranche mehr als in den technischen Berufen' },
        { letter: 'B', text: 'Frauen verdienen während der Elternzeit weniger als Männer' },
        { letter: 'C', text: 'Tipps zum sicheren Chatten' },
        { letter: 'D', text: 'Internet ist in erster Linie für den Bezug von Informationen wichtig' },
        { letter: 'E', text: 'Deutsche Frauen chatten weniger gern als Frauen in anderen europäischen Ländern' },
        { letter: 'F', text: 'Wenig Frauen in Führungspositionen' },
        { letter: 'G', text: 'Atlas der gefährlichen Chats' },
        { letter: 'H', text: 'Deutsche Internet-Userinnen aktiver als der europäische Durchschnitt' },
        { letter: 'I', text: 'Bücherkauf im Internet immer beliebter' },
        { letter: 'J', text: 'Frauen verdienen bis zu 25 Prozent weniger' },
      ],
      texts: [
        {
          number: 1,
          content:
            'Während im Jahr 2005 im europäischen Schnitt 41 Prozent der Frauen das Internet nutzten, lag der Anteil in Deutschland bereits bei 45 Prozent – das zeigte eine Erhebung des Branchenverbands EIAA. Sowohl bei den 16- bis 24-Jährigen (81 Prozent gegenüber 74 Prozent europaweit) als auch bei Frauen über 55 Jahre (21 Prozent gegenüber 15 Prozent) liegt Deutschland klar vorn. Am häufigsten nutzen weibliche Internetnutzer Suchmaschinen (84 Prozent), wohingegen nur rund elf Prozent regelmäßig chatten.',
          correctHeading: 'H',
        },
        {
          number: 2,
          content:
            'Ein Gehaltsvergleich des Wirtschaftsmagazins WirtschaftsWoche zeigt, dass Frauen in Deutschland je nach Branche fast ein Viertel weniger Gehalt erhalten als männliche Kollegen. Als Ursache gilt unter anderem, dass Frauen während der Elternzeit häufig reguläre Gehaltsrunden verpassen und so finanziell zurückfallen. Darüber hinaus verhandeln Frauen ihr Gehalt laut Analyse oft zurückhaltender und akzeptieren häufiger das erste Angebot, weshalb die Kenntnis des eigenen Marktwerts besonders wichtig sei.',
          correctHeading: 'J',
        },
        {
          number: 3,
          content:
            'Auf der Website jugendschutz.net ist ein umfassender Chat-Atlas erschienen, der beliebte Chat-Angebote für Kinder und Jugendliche prüft, potenzielle Gefahren bewertet und konkrete Hinweise für eine sichere Nutzung vermittelt. Gegliedert in die Bereiche „Kinder-Chats“ und „Allgemeine Chats“ enthält die Übersicht jeweils Altersempfehlungen und Risikoeinschätzungen, um Eltern und Kindern eine verlässliche Orientierung beim sicheren Chatten zu bieten.',
          correctHeading: 'C',
        },
        {
          number: 4,
          content:
            'Die Zahl der Internetnutzer in Österreich wächst kontinuierlich, und eine aktuelle Erhebung zeigt klar, wofür das Netz vorrangig eingesetzt wird: An erster Stelle steht die Informationssuche (56 Prozent), dicht gefolgt von privaten E-Mails (51 Prozent) und geschäftlicher Korrespondenz (40 Prozent). Für Online-Einkäufe nutzen hingegen bislang nur 5 Prozent das Internet, da viele noch skeptisch sind; am ehesten werden Bücher (40 Prozent), Kleidung und Schuhe (19 Prozent) sowie Musik-CDs (13 Prozent) bestellt.',
          correctHeading: 'D',
        },
        {
          number: 5,
          content:
            'Laut einer Studie des Instituts für Arbeitsmarkt- und Berufsforschung (IAB) sind Frauen in leitenden Positionen weiterhin deutlich unterrepräsentiert und verdienen selbst an der Spitze weniger als Männer. Neben geringerer Wochenarbeitszeit und selteneren technischen Studienabschlüssen zeigen Zahlen aus Großunternehmen mit mindestens 500 Beschäftigten ein klares Ungleichgewicht: In der obersten Führungsebene liegt der Frauenanteil bei lediglich vier Prozent, in Aufsichtsräten großer Banken und Sparkassen bei 15 Prozent.',
          correctHeading: 'F',
        },
      ],
    },
    task3: {
      points: 5,
      situation:
        'Ein Kollege schickt Ihnen folgenden Zeitungsartikel per Fax. Leider ist der rechte Rand abgeschnitten.',
      instructions:
        'Rekonstruieren Sie den Text, indem Sie die fehlenden Wörter bzw. Wortteile an den rechten Rand schreiben. Es gibt für jede Lücke eine Lösung mit maximal drei Buchstaben.',
      articleHeadingPrefix: 'Ungesunde Ernährung: Österreich isst sich kr',
      articleHeadingExampleGap: 'ank',
      lines: [
        {
          gapNumber: null,
          textBeforeGap: 'Dass die Essgewohnheiten der meisten Österreicher',
        },
        {
          gapNumber: 1,
          textBeforeGap: 'nach wie vor alles andere als ausgewogen und ges',
          officialFragment: 'und',
          officialFullWord: 'gesund',
          acceptedAnswers: ['und', 'gesund'],
        },
        {
          gapNumber: 2,
          textBeforeGap: 'sind, zeigt eine Studie des Gallup-Instituts auf. So ',
          trailingPunctuation: '-',
          officialFragment: 'ga',
          officialFullWord: 'ga- (gaben)',
          acceptedAnswers: ['ga', 'ga-', 'gaben'],
        },
        {
          gapNumber: 3,
          textBeforeGap: 'ben mehr als 60 Prozent der Befragten an, bei ',
          officialFragment: 'der',
          officialFullWord: 'der',
          acceptedAnswers: ['der'],
        },
        {
          gapNumber: 4,
          textBeforeGap: 'letzten Hauptmahlzeit Fleisch konsumiert zu hab',
          trailingPunctuation: ',',
          officialFragment: 'en',
          officialFullWord: 'haben',
          acceptedAnswers: ['en', 'haben'],
        },
        {
          gapNumber: 5,
          textBeforeGap: 'Fisch hingegen stand nur bei etwa jedem Sechsten a',
          officialFragment: 'uf',
          officialFullWord: 'auf',
          acceptedAnswers: ['uf', 'auf'],
        },
        {
          gapNumber: 6,
          textBeforeGap: 'dem Speiseplan, bei ebenso wenigen Obst. 76 Proz',
          officialFragment: 'ent',
          officialFullWord: 'Prozent',
          acceptedAnswers: ['ent', 'prozent'],
        },
        {
          gapNumber: 7,
          textBeforeGap: 'der Befragten waren davon überzeugt, dass sich ',
          officialFragment: 'die',
          officialFullWord: 'die',
          acceptedAnswers: ['die'],
        },
        {
          gapNumber: 8,
          textBeforeGap: 'heimische Bevölkerung schlecht ernährt. Ebenso vi',
          officialFragment: 'ele',
          officialFullWord: 'viele',
          acceptedAnswers: ['ele', 'viele'],
        },
        {
          gapNumber: 9,
          textBeforeGap: 'glauben aber, dass die eigenen Essgewohnheiten v',
          officialFragment: 'om',
          officialFullWord: 'vom',
          acceptedAnswers: ['om', 'vom'],
        },
        {
          gapNumber: 10,
          textBeforeGap: 'gesundheitlichen Standpunkt her "zufriedenstell',
          trailingPunctuation: '"',
          officialFragment: 'end',
          officialFullWord: 'zufriedenstellend',
          acceptedAnswers: ['end', 'zufriedenstellend'],
        },
        {
          gapNumber: 11,
          textBeforeGap: 'seien. Vorurteile wie „Gesunde Ernährung ',
          officialFragment: 'ist',
          officialFullWord: 'ist',
          acceptedAnswers: ['ist'],
        },
        {
          gapNumber: 12,
          textBeforeGap: 'kompliziert und teuer“ sind noch immer sehr w',
          officialFragment: 'eit',
          officialFullWord: 'weit',
          acceptedAnswers: ['eit', 'weit'],
        },
        {
          gapNumber: 13,
          textBeforeGap: 'verbreitet und lassen den Konsumenten ',
          officialFragment: 'zu',
          officialFullWord: 'zu',
          acceptedAnswers: ['zu'],
        },
        {
          gapNumber: 14,
          textBeforeGap: 'Fertigprodukten und Fast-Food greifen. Ohne Folg',
          officialFragment: 'en',
          officialFullWord: 'Folgen',
          acceptedAnswers: ['en', 'folgen'],
        },
        {
          gapNumber: 15,
          textBeforeGap: 'bleiben diese Alltagssünden freilich nicht: Jed',
          officialFragment: 'er',
          officialFullWord: 'Jeder',
          acceptedAnswers: ['er', 'jeder'],
        },
        {
          gapNumber: 16,
          textBeforeGap: 'Fünfte gab an, sich müde und ausgebrannt zu fühl',
          trailingPunctuation: '.',
          officialFragment: 'en',
          officialFullWord: 'fühlen',
          acceptedAnswers: ['en', 'fühlen'],
        },
        {
          gapNumber: 17,
          textBeforeGap: 'Die Wirkung gesunder Ernährung auf das körperlic',
          officialFragment: 'he',
          officialFullWord: 'körperliche',
          acceptedAnswers: ['he', 'körperliche'],
        },
        {
          gapNumber: 18,
          textBeforeGap: 'Wohlbefinden dürfte vielen dennoch nicht ganz kl',
          officialFragment: 'ar',
          officialFullWord: 'klar',
          acceptedAnswers: ['ar', 'klar'],
        },
        {
          gapNumber: 19,
          textBeforeGap: 'sein: Zweifeln doch 33 Prozent daran, dass richtig',
          officialFragment: 'e',
          officialFullWord: 'richtige',
          acceptedAnswers: ['e', 'richtige'],
        },
        {
          gapNumber: 20,
          textBeforeGap: 'Ernährung und Wohlbefinden in irgendein',
          officialFragment: 'em',
          officialFullWord: 'irgendeinem',
          acceptedAnswers: ['em', 'irgendeinem'],
        },
        {
          gapNumber: null,
          textBeforeGap: 'Zusammenhang stehen.',
        },
      ],
    },
    task4: {
      points: 5,
      situation:
        'Sie haben folgenden Werbebrief erhalten. Leider haben Sie beim Öffnen der Post eine Tasse Kaffee verschüttet und können einige Wörter nicht mehr lesen.',
      instructions:
        'Lesen Sie den Text und ergänzen Sie die fehlenden Wörter. Die Lösungen müssen sinngemäß, grammatikalisch und orthografisch passen.',
      salutation: 'Sehr geehrte Leser und Leserinnen,',
      paragraphs: [
        'Sie suchen noch nach einer Geschenkidee? Wenn Sie nicht wissen, was Sie zu Weihnachten oder {{1}} Geburtstag schenken sollen, dann entscheiden Sie sich einfach {{2}} unser Geschenkabo. Verschenken Sie Lesespass für {{3}} ganzes Jahr und machen Sie Ihren Freunden {{4}} Bekannten eine Freude mit dem Jahresabo der Zeitschrift „Astronomie heute“.',
        'Pünktlich zu dem von Ihnen gewünschten Termin verschicken wir das erste Heft zusammen {{5}} einer Grußkarte in Ihrem Namen an den Beschenkten. Mit einem Geschenkabo bringen Sie sich 10 Mal {{6}} Jahr in gute Erinnerung!',
        'Zusätzlich zum Abonnement erhält der Beschenkte freien Online-Zugang zu allen Astronomie-heute-Ausgaben seit Erscheinen des Magazins.',
        'Und {{7}} auch Sie Grund zur Freude haben, erhalten Sie als Dank für Ihre Bestellung ein Geschenk von uns.',
        'Sie erhalten die ersten 2 Monate als DANKESCHÖN gratis. Sie verschenken Astronomie heute für 12 Monate, bezahlen aber nur 10. Die Porto- und Versandkosten sind inklusive.',
        'Bei Fragen wenden Sie {{8}} bitte an abo@astronomieheute.de. Sie {{9}} uns jederzeit auch unter der Telefonnummer 6221 / 5286-360 erreichen. Wir informieren Sie auch über andere Angebote gern.',
        'Bitte beachten Sie, dass dieses Angebot nur für Deutschland gültig {{10}}.',
        'Abonnieren Sie also ganz unverbindlich – und jederzeit abbestellbar – unsere Zeitschrift. Wir freuen uns über Ihr Interesse!',
      ],
      closing: 'Mit freundlichen Grüßen',
      signatureName: 'Ihr Astronomie heute-Team',
      signatureOrg: 'Redaktion & Leserservice',
      gaps: [
        { number: 1, officialAnswerDisplay: 'zum', acceptedAnswers: ['zum'] },
        { number: 2, officialAnswerDisplay: 'für', acceptedAnswers: ['für'] },
        { number: 3, officialAnswerDisplay: 'ein', acceptedAnswers: ['ein'] },
        { number: 4, officialAnswerDisplay: 'oder', acceptedAnswers: ['oder', 'und'] },
        { number: 5, officialAnswerDisplay: 'mit', acceptedAnswers: ['mit'] },
        { number: 6, officialAnswerDisplay: 'im', acceptedAnswers: ['im', 'pro'] },
        { number: 7, officialAnswerDisplay: 'damit', acceptedAnswers: ['damit'] },
        { number: 8, officialAnswerDisplay: 'sich', acceptedAnswers: ['sich'] },
        { number: 9, officialAnswerDisplay: 'können', acceptedAnswers: ['können'] },
        { number: 10, officialAnswerDisplay: 'ist', acceptedAnswers: ['ist'] },
      ],
    },
  },
  listening: {
    durationLabel: 'insgesamt ca. 30 Minuten',
    totalPoints: 20,
    task1: {
      points: 10,
      trackLabel: 'Track 3',
      situation:
        'Sie hören ein Interview mit Herrn Professor Haffner über das Familienbild in der heutigen Gesellschaft.',
      instructions:
        'Lesen Sie die folgenden Aussagen und entscheiden Sie jeweils, ob sie richtig oder falsch sind. Sie hören den Text zweimal.',
      statements: [
        {
          number: 1,
          sectionLabel: 'Abschnitt 1',
          statement:
            'Professor Haffner meint, Verheiratete ohne Kinder kann man eigentlich nicht als Familie bezeichnen.',
          correctAnswer: 'R',
        },
        {
          number: 2,
          sectionLabel: 'Abschnitt 1',
          statement:
            'Menschen definieren den Begriff der Familie häufig traditionell und stereotypisch.',
          correctAnswer: 'R',
        },
        {
          number: 3,
          sectionLabel: 'Abschnitt 1',
          statement:
            'Der Professor denkt, dass Kinder nur in traditionellen Familien gut aufwachsen können.',
          correctAnswer: 'F',
        },
        {
          number: 4,
          sectionLabel: 'Abschnitt 2',
          statement:
            'Die meisten Studentinnen wollen heutzutage keine Kinder, weil ihnen die Karriere und das Studium wichtiger sind.',
          correctAnswer: 'F',
        },
        {
          number: 5,
          sectionLabel: 'Abschnitt 2',
          statement:
            'Im Alter wollen die Menschen neue Immobilien kaufen oder ihr altes Haus umbauen, um dort allein wohnen zu können.',
          correctAnswer: 'F',
        },
        {
          number: 6,
          sectionLabel: 'Abschnitt 2',
          statement:
            'Eine Familie garantiert nicht unbedingt, dass man im Alter nicht allein bleibt.',
          correctAnswer: 'R',
        },
        {
          number: 7,
          sectionLabel: 'Abschnitt 3',
          statement: 'Je älter man wird, eine desto wichtigere Rolle spielt die Familie.',
          correctAnswer: 'R',
        },
        {
          number: 8,
          sectionLabel: 'Abschnitt 3',
          statement:
            'Nur ein Kind kann dem Leben einen Sinn geben, meint Professor Haffner.',
          correctAnswer: 'F',
        },
        {
          number: 9,
          sectionLabel: 'Abschnitt 4',
          statement:
            'Das Leben der Menschen ändert sich oft spontan durch die Zeugung eines Kindes.',
          correctAnswer: 'F',
        },
        {
          number: 10,
          sectionLabel: 'Abschnitt 4',
          statement:
            'Herr Haffner denkt, dass das menschliche Leben selbst nicht planbar ist.',
          correctAnswer: 'R',
        },
      ],
      transcriptTitle: 'Transkription · Test 2, Aufgabe 1 (Interview mit Prof. Axel Haffner)',
      transcriptIntro:
        'Prof. Axel Haffner lehrt Entwicklungspsychologie an der Ruhr-Universität Bochum, ist verheiratet und Vater von vier Kindern zwischen 6 und 24 Jahren.',
      transcriptTurns: [
        {
          speaker: 'Reporterin',
          text: 'Herr Professor Haffner, was macht eigentlich die perfekte Familie aus?',
        },
        {
          speaker: 'Prof. Haffner',
          text: 'Schon der Begriff Familie ist gar nicht leicht abzugrenzen. In der Psychologie sprechen wir in der Regel erst dann von Familie, wenn es sich um eine Lebensgemeinschaft mit Kindern handelt – verheiratete Paare ohne Kinder fallen streng genommen nicht darunter. Und was „perfekt“ ist, lässt sich erst recht nicht pauschal bestimmen, weil Kinder und Erwachsene sehr unterschiedliche Bedürfnisse haben.',
        },
        {
          speaker: 'Reporterin',
          text: 'Welches Idealbild haben die Menschen heute im Kopf?',
        },
        {
          speaker: 'Prof. Haffner',
          text: 'In Befragungen nennen die meisten nach wie vor traditionelle und stereotypische Vorstellungen – ganz wie im Bilderbuch: Vater, Mutter, Kind. In der gelebten Wirklichkeit gibt es jedoch längst viele andere Formen: Patchwork-Familien, Alleinerziehende oder gleichgeschlechtliche Eltern mit Adoptivkindern. Grundsätzlich eignen sich all diese Lebensformen gut, um Kinder großzuziehen; für die Kinder selbst sind diese Unterschiede relativ nebensächlich.',
        },
        {
          speaker: 'Reporterin',
          text: 'Warum gibt es dennoch so viele Singles und eine so niedrige Geburtenrate?',
        },
        {
          speaker: 'Prof. Haffner',
          text: 'Wenn wir junge Studentinnen befragen, wünschen sich die allermeisten durchaus Kinder, eine stabile Partnerschaft und einen gleichberechtigten Partner, der im Haushalt und bei der Kinderbetreuung mitzieht. Doch oft schiebt sich zunächst ein Studium, eine Promotion oder eine berufliche Chance dazwischen – der Kinderwunsch wird immer wieder vertagt, bis sich die ursprüngliche Lebensplanung auflöst.',
        },
        {
          speaker: 'Reporterin',
          text: 'Bedeutet das, dass immer mehr Menschen im Alter einsam bleiben?',
        },
        {
          speaker: 'Prof. Haffner',
          text: 'Nicht zwangsläufig. Es entstehen neue, altersgerechte Gemeinschaftsformen: Menschen im mittleren bis höheren Alter schließen sich zusammen, kaufen oder bauen gemeinsam Immobilien um, um dort als selbst gewählte Wahlfamilie zusammenzuleben. Umgekehrt bietet auch eine klassische Familie keine absolute Garantie gegen Einsamkeit im Alter – etwa wenn die Kinder aus beruflichen Gründen weit wegziehen.',
        },
        {
          speaker: 'Reporterin',
          text: 'Warum sprechen ältere Menschen so gern über ihre Familie? Und fehlt Menschen ohne Kinder etwas Wesentliches?',
        },
        {
          speaker: 'Prof. Haffner',
          text: 'Mit steigendem Alter werden wir tatsächlich familienorientierter – für Großeltern zählen Kinder und Enkel meist zu den wichtigsten Themen ihres Lebens. Dennoch wäre es falsch zu behaupten, dass nur ein Kind dem Leben Sinn verleihen kann. Lebenssinn entsteht sehr individuell und kann genauso aus anderen Lebensleistungen und Aufgaben erwachsen.',
        },
        {
          speaker: 'Reporterin',
          text: 'Würden Sie jungen Menschen heute zu mehr Spontaneität bei der Familiengründung raten?',
        },
        {
          speaker: 'Prof. Haffner',
          text: 'Heute entwerfen Menschen sehr genaue Lebenspläne; dass ein Kind das Leben ganz spontan verändert, kommt durch zuverlässige Verhütung nur noch selten vor. Dabei geht allerdings ein Stück Natürlichkeit verloren – denn Kindererziehung und das menschliche Leben insgesamt sind dynamische Prozesse, die sich ohnehin nicht vollständig durchplanen lassen.',
        },
      ],
    },
    task2: {
      points: 10,
      trackLabel: 'Track 4',
      situation:
        'Frau Steinfeld möchte ihre Englischkenntnisse verbessern und erkundigt sich nach Sprachreisen in einem Reisebüro. Der Angestellte informiert sie über Sprachaufenthalte in England, Malta und Neuseeland.',
      instructions:
        'Hören Sie nun das Gespräch und ergänzen Sie die fehlenden Informationen oder kreuzen Sie das entsprechende Kästchen an. Sie hören den Text nur ein Mal.',
      columns: ['London Royal School', 'Malta St. Julians', 'Neuseeland Nelson'],
      rows: [
        {
          id: 'preis',
          label: 'Preis',
          cells: [
            {
              kind: 'text',
              suffix: 'Euro',
              officialDisplay: '740 Euro',
              acceptedTextAnswers: ['740', '740 euro', '740€'],
            },
            {
              kind: 'text',
              suffix: 'Euro',
              officialDisplay: '645 Euro',
              acceptedTextAnswers: ['645', '645 euro', '645€'],
            },
            {
              kind: 'text',
              suffix: 'Euro',
              officialDisplay: '2095 Euro',
              acceptedTextAnswers: ['2095', '2.095', '2095 euro', '2.095 euro'],
            },
          ],
        },
        {
          id: 'stundenzahl',
          label: 'Stundenzahl',
          cells: [
            {
              kind: 'text',
              officialDisplay: '25',
              acceptedTextAnswers: ['25', '25 stunden', '25 std'],
            },
            {
              kind: 'text',
              officialDisplay: '30',
              acceptedTextAnswers: ['30', '30 stunden', '30 std'],
            },
            {
              kind: 'text',
              officialDisplay: '20',
              acceptedTextAnswers: ['20', '20 stunden', '20 std'],
            },
          ],
        },
        {
          id: 'dauer_ue',
          label: 'Dauer der Unterrichtseinheiten',
          cells: [
            {
              kind: 'text',
              suffix: 'Min. pro UE',
              officialDisplay: '45 Minuten pro UE',
              acceptedTextAnswers: ['45', '45 min', '45 minuten', '45 minuten pro ue'],
            },
            {
              kind: 'text',
              suffix: 'Min. pro UE',
              officialDisplay: '50 Minuten pro UE',
              acceptedTextAnswers: ['50', '50 min', '50 minuten', '50 minuten pro ue'],
            },
            {
              kind: 'text',
              suffix: 'Min. pro UE',
              officialDisplay: '60 Minuten pro UE',
              acceptedTextAnswers: ['60', '60 min', '60 minuten', '60 minuten pro ue'],
            },
          ],
        },
        {
          id: 'unterkunft',
          label: 'Unterkunft',
          cells: [
            {
              kind: 'checkboxes',
              options: ['Hotel', 'Gastfamilie', 'selbst organisieren'],
              officialDisplay: 'Hotel',
              correctCheckboxes: ['Hotel'],
            },
            {
              kind: 'checkboxes',
              options: ['Hotel', 'Gastfamilie', 'selbst organisieren'],
              officialDisplay: 'Hotel, Gastfamilie',
              correctCheckboxes: ['Hotel', 'Gastfamilie'],
            },
            {
              kind: 'checkboxes',
              options: ['Hotel', 'Gastfamilie', 'selbst organisieren'],
              officialDisplay: 'Gastfamilie, selbst organisieren',
              correctCheckboxes: ['Gastfamilie', 'selbst organisieren'],
            },
          ],
        },
        {
          id: 'freizeit',
          label: 'Freizeitprogramme',
          cells: [
            {
              kind: 'checkboxes',
              options: ['Stadtrundfahrt', 'Ausflüge', 'Tauchen'],
              officialDisplay: 'Stadtrundfahrt',
              correctCheckboxes: ['Stadtrundfahrt'],
            },
            {
              kind: 'checkboxes',
              options: ['Stadtrundfahrt', 'Ausflüge', 'Tauchen'],
              officialDisplay: 'Ausflüge, Tauchen',
              correctCheckboxes: ['Ausflüge', 'Tauchen'],
            },
            {
              kind: 'checkboxes',
              options: ['Stadtrundfahrt', 'Ausflüge', 'Tauchen'],
              officialDisplay: 'Stadtrundfahrt, Ausflüge, Tauchen',
              correctCheckboxes: ['Stadtrundfahrt', 'Ausflüge', 'Tauchen'],
            },
          ],
        },
        {
          id: 'internet',
          label: 'Internetzugang in der Sprachschule',
          cells: [
            {
              kind: 'radio',
              options: ['ja', 'nein'],
              officialDisplay: 'nein',
              correctRadio: 'nein',
            },
            {
              kind: 'radio',
              options: ['ja', 'nein'],
              officialDisplay: 'ja',
              correctRadio: 'ja',
            },
            {
              kind: 'radio',
              options: ['ja', 'nein'],
              officialDisplay: 'ja',
              correctRadio: 'ja',
            },
          ],
        },
        {
          id: 'unterricht',
          label: 'Unterricht',
          cells: [
            {
              kind: 'range',
              rangeStartPrefix: 'von',
              rangeSeparator: 'bis',
              officialDisplay: '9.00–12.15',
              acceptedRangePairs: [
                ['9.00', '12.15'],
                ['9:00', '12:15'],
                ['09:00', '12:15'],
                ['09.00', '12.15'],
                ['9', '12.15'],
                ['9', '12:15'],
              ],
            },
            {
              kind: 'range',
              rangeStartPrefix: 'von',
              rangeSeparator: 'bis',
              officialDisplay: '10.00–15.00',
              acceptedRangePairs: [
                ['10.00', '15.00'],
                ['10:00', '15:00'],
                ['10', '15'],
              ],
            },
            {
              kind: 'range',
              rangeStartPrefix: 'von',
              rangeSeparator: 'bis',
              officialDisplay: '13.30–17.45',
              acceptedRangePairs: [
                ['13.30', '17.45'],
                ['13:30', '17:45'],
              ],
            },
          ],
        },
        {
          id: 'mindestalter',
          label: 'Mindestalter der Teilnehmer',
          cells: [
            {
              kind: 'text',
              suffix: 'Jahre',
              officialDisplay: '12 Jahre',
              acceptedTextAnswers: ['12', '12 jahre'],
            },
            {
              kind: 'text',
              suffix: 'Jahre',
              officialDisplay: '16 Jahre',
              acceptedTextAnswers: ['16', '16 jahre'],
            },
            {
              kind: 'text',
              suffix: 'Jahre',
              officialDisplay: '21 Jahre',
              acceptedTextAnswers: ['21', '21 jahre'],
            },
          ],
        },
        {
          id: 'anmeldefrist',
          label: 'Anmeldefrist',
          cells: [
            {
              kind: 'text',
              officialDisplay: '10. Juni',
              acceptedTextAnswers: ['10. juni', '10 juni', '10.06', '10.6'],
            },
            {
              kind: 'text',
              officialDisplay: '25. Mai',
              acceptedTextAnswers: ['25. mai', '25 mai', '25.05', '25.5'],
            },
            {
              kind: 'text',
              officialDisplay: '15. April',
              acceptedTextAnswers: ['15. april', '15 april', '15.04', '15.4'],
            },
          ],
        },
        {
          id: 'lehrbuch',
          label: 'Lehrbuch im Preis inbegriffen',
          cells: [
            {
              kind: 'radio',
              options: ['ja', 'nein'],
              officialDisplay: 'nein',
              correctRadio: 'nein',
            },
            {
              kind: 'radio',
              options: ['ja', 'nein'],
              officialDisplay: 'ja',
              correctRadio: 'ja',
            },
            {
              kind: 'radio',
              options: ['ja', 'nein'],
              officialDisplay: 'ja',
              correctRadio: 'ja',
            },
          ],
        },
      ],
      transcriptTitle: 'Transkription · Test 2, Aufgabe 2 (Sprachreisen im Reisebüro)',
      transcriptTurns: [
        {
          speaker: 'Frau Steinfeld',
          text: 'Grüß Gott! Ich möchte mich nach einem Englisch-Sprachaufenthalt in England, Malta oder Neuseeland erkundigen.',
        },
        {
          speaker: 'Angestellter',
          text: 'Sehr gern! Auf Malta in St. Julians haben wir derzeit ein günstiges Angebot für 645 Euro. Darin sind 30 Unterrichtsstunden zu je 50 Minuten enthalten, und Sie können im Hotel oder bei einer Gastfamilie wohnen.',
        },
        {
          speaker: 'Frau Steinfeld',
          text: 'Wie sehen die anderen beiden Ziele aus?',
        },
        {
          speaker: 'Angestellter',
          text: 'In London an der Royal School zahlen Sie 740 Euro für 25 Stunden zu je 45 Minuten. Dort ist ausschließlich die Unterbringung im Hotel möglich, keine Gastfamilie. In Neuseeland, in Nelson, umfasst der Kurs 20 Stunden zu je 60 Minuten und kostet wegen der weiteren Anreise 2095 Euro. Dort wohnen Sie entweder bei einer Gastfamilie oder organisieren Ihre Unterkunft selbst.',
        },
        {
          speaker: 'Frau Steinfeld',
          text: 'Sind Lehrmaterialien und Internet in der Schule enthalten?',
        },
        {
          speaker: 'Angestellter',
          text: 'Auf Malta und in Neuseeland sind das Lehrbuch im Preis inbegriffen und ein Internetzugang in der Sprachschule vorhanden. In London an der Royal School müssen Sie das Lehrbuch extra kaufen und es gibt keinen Internetzugang in der Schule.',
        },
        {
          speaker: 'Frau Steinfeld',
          text: 'Welches Freizeitprogramm und welche Unterrichtszeiten gelten?',
        },
        {
          speaker: 'Angestellter',
          text: 'In London ist eine Stadtrundfahrt dabei; der Unterricht findet vormittags von 9.00 bis 12.15 Uhr statt. Auf Malta werden Ausflüge und Tauchen angeboten, bei Unterricht von 10.00 bis 15.00 Uhr. In Neuseeland haben Sie sogar Stadtrundfahrt, Ausflüge und Tauchen im Programm, und der Kurs läuft nachmittags von 13.30 bis 17.45 Uhr.',
        },
        {
          speaker: 'Frau Steinfeld',
          text: 'Gibt es ein Mindestalter und welche Anmeldefristen muss ich beachten?',
        },
        {
          speaker: 'Angestellter',
          text: 'Das Mindestalter liegt in London bei 12 Jahren, auf Malta bei 16 Jahren und in Neuseeland bei 21 Jahren. Bei den Fristen sollten Sie rasch entscheiden: Für Neuseeland endet die Anmeldung am 15. April, für Malta am 25. Mai und für London am 10. Juni.',
        },
        {
          speaker: 'Frau Steinfeld',
          text: 'Herzlichen Dank für die ausführliche Übersicht! Auf Wiederschauen.',
        },
      ],
    },
  },
  writing: {
    durationLabel: 'insgesamt 90 Minuten',
    totalPoints: 30,
    task1: {
      points: 15,
      situation:
        'Sie haben das Silvesterangebot eines Salzburger Hotels in Anspruch genommen, waren aber mit den Dienstleistungen recht unzufrieden:',
      instructions:
        'Schreiben Sie einen Beschwerdebrief an das Hotel, in dem Sie auf alle vier angegebenen Punkte eingehen. Schreiben Sie mindestens 120 Wörter und achten Sie auf den formellen Briefaufbau.',
      minWords: 120,
      adTitle: 'Silvester in Salzburg erleben!',
      adBodyParagraphs: [
        'Verbringen Sie den Jahreswechsel in Salzburg. Die weihnachtlich geschmückte Stadt, mit etwas Glück romantisch verschneit, und am 31. dann das spektakuläre Silvester-Fest in der Altstadt. Ein großes Feuerwerk, das auf allen Stadtbergen Salzburgs gezündet wird, taucht die Stadt Salzburg in ein ganz besonderes Licht.',
        '29. Dezember – 2. Januar · Inkludierte Leistungen:',
      ],
      adBullets: [
        '4 × Nächtigung / Buffetfrühstück in einem 4-Sterne-Hotel',
        'Begrüßungsdrink bei Ankunft im Hotel',
        '1 Rundfahrt „Salzburger Höhepunkte“ (Stadtrundfahrt und Salzkammergut-Tour inklusive Hotelabholung)',
        '31. Dezember: Besuch einer Silvestergala mit Abendessen und Live-Musik',
        '1. Jänner: Besuch eines Neujahrskonzertes',
        'ein kleines Souvenir & Informationsmaterial über Salzburg',
      ],
      adFooterLines: [
        'Hotel: sehr gutes Firstclass-Hotel, zentral gelegen',
        'Preis pro Person: Doppelbettzimmer EUR 580,– · Einzelzimmer EUR 690,–',
        'Alle genannten Preise verstehen sich pro Person, inklusive aller Abgaben und Steuern.',
      ],
      marginNotes: [
        {
          note: 'Abfahrt vom Hauptbahnhof',
          relatesTo: 'Rundfahrt angeblich inklusive Hotelabholung',
        },
        {
          note: 'keine Live-Musik, nur Musik vom Band',
          relatesTo: 'Silvestergala mit Abendessen und Live-Musik',
        },
        {
          note: '3 km vom Stadtzentrum entfernt',
          relatesTo: 'Hotel angeblich zentral gelegen',
        },
        {
          note: 'Kurtaxe und Mehrwertsteuer zahlen müssen',
          relatesTo: 'Preise angeblich inklusive aller Abgaben und Steuern',
        },
      ],
      modelGuidancePoints: [
        'Formeller Briefkopf (Absender, Empfänger, Datum, Betreff wie „Beschwerde über das Silvesterangebot in Salzburg“).',
        'Alle vier Mängel klar benennen und dem Prospektversprechen gegenüberstellen (Abfahrt Hauptbahnhof statt Hotelabholung, fehlende Live-Musik, Lage 3 km außerhalb, zusätzliche Kurtaxe & MwSt.).',
        'Sachlicher, höflicher Ton mit konkreter Forderung nach angemessener Preisreduktion bzw. Rückerstattung der zu Unrecht berechneten Steuern.',
      ],
    },
    task2: {
      points: 15,
      instructions:
        'Wählen Sie eine der folgenden Aufgabenstellungen (Variante A, B oder C). Schreiben Sie mindestens 120 Wörter.',
      minWords: 120,
      variants: [
        {
          id: 'A',
          topicTitle: 'Radfahren (Leserbrief)',
          promptIntro:
            'Sie haben in den letzten Wochen folgende Meinungen zum Thema „Radfahren“ gelesen. Schreiben Sie nun einen Leserbrief.',
          stimulusQuotes: [
            '„Radfahren statt Autofahren! Auf Strecken bis 5 km wäre das Fahrrad sehr oft eine gute und gesunde Alternative!“',
            '„Radwege sind kein Luxus, sondern sie erhöhen die Verkehrssicherheit, besonders für Kinder und Jugendliche. Zugleich nutzen sie dem Tourismus und sind daher ein Wirtschaftsfaktor.“',
            '„10 Prozent weniger Körpergewicht in sechs Monaten. Ganz ohne Diät, nur durch Radeln. Das funktioniert, bestätigt eine Studie der deutschen Sporthochschule Köln. Wer regelmäßig dreimal pro Woche auf den Drahtesel steigt, baut Fett ab und Muskeln auf.“',
          ],
          bulletPoints: [
            'Wie ist die Situation in Ihrem Heimatland? (Radwege usw.)',
            'Fahren Sie selber Rad? Schreiben Sie über Ihre Erfahrungen.',
            'Schreiben Sie Ihre Meinung über das Thema.',
          ],
        },
        {
          id: 'B',
          topicTitle: 'Allein reisen (Internet-Forum)',
          promptIntro:
            'Sie haben in einem Internet-Forum folgende Meinung zum Thema „Allein reisen“ gelesen. Schreiben Sie Ihre Meinung zum Thema.',
          stimulusQuotes: [
            '„Wenn ich allein in den Urlaub fahre, brauche ich mich nicht anzupassen. Ich kann tun, was ich gerade will. Ich genieße die Einsamkeit und die völlige Ruhe. Es tut mir gut, mit meinen Gedanken allein zu sein. Ich kann nachdenken, zu mir selbst finden. Auf der anderen Seite bin ich so viel offener für neue Bekanntschaften.“',
          ],
          bulletPoints: [
            'Welche Vor- und Nachteile hat man, wenn man allein reist?',
            'Schreiben Sie über Ihre Erfahrungen.',
            'Wie ist die Situation in Ihrem Heimatland? Ist es üblich, allein zu reisen?',
            'Würden Sie gern allein in den Urlaub fahren?',
          ],
        },
        {
          id: 'C',
          topicTitle: 'Bücher oder Filme?',
          promptIntro:
            'Sie haben folgende Schlagzeilen zum Thema „Bücher oder Filme?“ gelesen. Schreiben Sie nun Ihre Meinung über das Thema.',
          stimulusQuotes: [
            'Wer sagt, Filme sind besser als Bücher, hat noch nie eins gelesen oder ist einfach nur faul.',
            'Bücher sind besser als Filme, weil man da die Fähigkeit der eigenen Fantasie bzw. Vorstellungskraft nutzen kann und bei Filmen hat das schon jemand gemacht.',
            'Filme machen mehr Spaß als Bücher, sie sind viel interessanter und lustiger.',
          ],
          bulletPoints: [
            'Nehmen Sie zu den Schlagzeilen Stellung und vergleichen Sie Bücher und Filme.',
            'Schildern Sie Ihre persönlichen Lese- und Filmgewohnheiten.',
            'Begründen Sie Ihre eigene Meinung ausführlich.',
          ],
        },
      ],
    },
  },
  speaking: {
    durationLabel: 'insgesamt ca. 15–20 Minuten',
    totalPoints: 30,
    task1: {
      title: 'Aufgabe 1 · Kontaktaufnahme',
      durationLabel: 'ca. 5 Minuten',
      situation:
        'Sie reisen in Ihre Heimatstadt und haben soeben eine Person mit dem gleichen Reiseziel kennen gelernt. Beginnen Sie ein intensiveres Gespräch.',
      bulletPoints: [
        'Erkundigen Sie sich nach dem Zweck und Ziel der Reise Ihres Gesprächspartners und überlegen Sie, ob und wie Sie der Person in Ihrer Heimatstadt behilflich sein könnten.',
        'Überlegen Sie, ob Sie gemeinsam etwas unternehmen könnten, und wenn ja, was.',
      ],
      closingPrompt: 'Beginnen Sie das Gespräch.',
    },
    task2: {
      title: 'Aufgabe 2 · Über ein Bild sprechen',
      durationLabel: 'ca. 5 Minuten',
      instructions: 'Wählen Sie eines der drei Bilder aus und:',
      bulletPoints: [
        'begründen Sie, warum Sie sich für dieses Bild entschieden haben,',
        'beschreiben Sie das Bild und',
        'gehen Sie dann auf das Thema des Bildes ein (Was sagt für Sie das Bild aus?).',
      ],
      images: [
        {
          id: 't2-img-1',
          label: 'Bild 1',
          imageUrl: '/assets/oesd-b2/test2-bild1.jpg',
          altText: 'Ein geparktes Auto mit einer großen Parkkralle am Vorderrad (Nummer 122)',
          themeHints: ['Verkehrsregeln & Strafen', 'Parkplatznot in Großstädten', 'Alltagsärger & Mobilität'],
        },
        {
          id: 't2-img-2',
          label: 'Bild 2',
          imageUrl: '/assets/oesd-b2/test2-bild2.jpg',
          altText: 'Ein Kind im Strickpullover im Freien hält eine große Blume direkt vor sein Gesicht',
          themeHints: ['Kindheit & Natur', 'Schüchternheit / Identität', 'Fantasie & Geborgenheit'],
        },
        {
          id: 't2-img-3',
          label: 'Bild 3',
          imageUrl: '/assets/oesd-b2/test2-bild3.jpg',
          altText: 'Nahaufnahme einer tropfnassen, leicht verärgert blickenden Katze',
          themeHints: ['Haustiere & Tierpflege', 'Unangenehme Situationen', 'Wetter & Stimmungen'],
        },
      ],
    },
    task3: {
      title: 'Aufgabe 3 · Diskussion',
      durationLabel: 'ca. 5 Minuten',
      topicTitle: 'Kino oder DVD?',
      situation:
        'Sie und Ihr Gesprächspartner haben folgende Stellungnahmen zum Thema „Kino oder DVD?“ gelesen und sollen darüber diskutieren. Formulieren Sie zuerst Ihre Meinung und fragen Sie dann Ihren Gesprächspartner nach seiner Ansicht. Diskutieren Sie und versuchen Sie, Ihren Gesprächspartner mit Argumenten zu überzeugen.',
      opinions: [
        {
          heading: 'Ich liebe DVDs und gehe wirklich ungern ins Kino.',
          authorLabel: 'Petra (18)',
          text: 'Für mich sind Filme auf DVD bzw. für zu Hause unschlagbar: Die Auswahl ist riesig, und man entdeckt selbst seltene Filmklassiker, die kaum noch im Kino laufen. Zu Hause kann man die Sprache selbst wählen, jederzeit pausieren und frei lachen oder kommentieren, ohne andere zu stören. Im Kino lohnt sich der hohe Eintrittspreis bei vielen aktuellen Produktionen meiner Meinung nach nicht mehr – und selbst gemachtes Popcorn schmeckt außerdem besser und kostet nur einen Bruchteil.',
        },
        {
          heading: 'Kino ist geil!',
          authorLabel: 'Peter (38)',
          text: 'Schon beim ersten Treffen führt der klassische Weg ins Kino – für mich hat das Kino eine ganz besondere Magie. Sobald man das Foyer betritt, riecht es nach frischem Popcorn, überall hängen Filmplakate, und im Saal sorgen die riesige Leinwand und bequeme Sessel für echtes Erlebnisgefühl. Außerdem sieht man die neuesten Filme sofort, ohne monatelang warten zu müssen. Zu Hause schauen ist zwar gemütlich, aber im Kino ist Leben, man geht unter Leute und erlebt den Film gemeinsam.',
        },
      ],
    },
  },
};
