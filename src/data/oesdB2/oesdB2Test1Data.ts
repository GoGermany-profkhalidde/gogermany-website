import type { OesdB2ModelTest } from '../../types/oesdB2ModelTests';

export const OESD_B2_TEST_1: OesdB2ModelTest = {
  id: 'test-1',
  testNumber: 1,
  title: 'ÖSD B2 · Modelltest 1',
  subtitle: 'Wiener Tafel · Sprachbildung · Speiseeis · Afrikareisen & Fitnessstudios',
  topicsSummary: 'Lesen (4 Aufgaben) · Hören (2 Aufgaben) · Schreiben (2 Aufgaben) · Sprechen (3 Aufgaben)',
  sourceLabel: 'ÖSD Zertifikat B2 · Modelltest 1 (GoGermany.club)',
  reading: {
    durationLabel: 'insgesamt 90 Minuten',
    totalPoints: 20,
    task1: {
      points: 5,
      instructions:
        'Lesen Sie zuerst den folgenden Text und lösen Sie dann die 5 Aufgaben. Kreuzen Sie die richtige Antwort an. Die Reihenfolge der einzelnen Aufgaben folgt nicht immer der Reihenfolge des Textes.',
      articleTitle: 'Die Wiener Tafel',
      articleSubtitle: 'Brücke zwischen Überfluss und Mangel',
      articleSections: [
        {
          paragraphs: [
            'In unserer Gesellschaft treten zwei Gegensätze deutlich hervor: Einerseits landen große Mengen genießbarer Lebensmittel im Müll, andererseits fehlt es vielen Menschen am Nötigsten. Tag für Tag werden in Österreich enorme Mengen einwandfreier Produkte vernichtet, nur weil sie im Handel nicht mehr abgesetzt werden können – etwa durch Überproduktionen, Restbestände kurz vor Ablauf des Mindesthaltbarkeitsdatums, falsche Etiketten oder leichte Schäden an der Verpackung. Gleichzeitig leben in Österreich rund 1,1 Millionen Menschen in Armut, darunter ein Drittel Kinder. Dass Überfluss und Not unmittelbar nebeneinander bestehen, lässt sich jedoch ändern.',
            'Genau hier setzt das Konzept der Wiener Tafel an: Der Verein sammelt überschüssige Nahrungsmittel sowie Hygieneartikel direkt dort ein, wo sie anfallen, und liefert sie dorthin, wo sie dringend gebraucht werden. Dadurch erhalten sozial benachteiligte Menschen in Obdachlosenunterkünften, Flüchtlingsheimen und Mutter-Kind-Häusern wichtige Unterstützung. Derzeit beliefert die Organisation 55 karitative Einrichtungen im Raum Wien und erreicht damit bis zu 5000 Bedürftige.',
            'Die Wiener Tafel arbeitet als unabhängiger, gemeinnütziger Verein auf rein ehrenamtlicher Grundlage. Von der Geschäftsführung bis zu den Fahrerinnen und Fahrern engagieren sich die Helferinnen und Helfer unentgeltlich in ihrer Freizeit.',
            'Finanziert wird die Arbeit durch private Spenden und Sponsoring. Die gesammelten Waren gehen ohne Umwege und kostenfrei an anerkannte Sozialeinrichtungen. Davon profitieren alle Beteiligten: Betriebe sparen Entsorgungskosten und Lagerfläche, die Umwelt wird geschont und Lebensmittel landen bei den Menschen, die sie wirklich benötigen.',
            'Mehr als eine Million Menschen in Österreich bewegen sich an der Armutsgrenze – mit steigender Tendenz quer durch alle Bevölkerungsgruppen. Allein in der Bundeshauptstadt gelten über 5000 Menschen als wohnungslos. Ohne Rückhalt gelingt die Rückkehr in das gesellschaftliche Leben kaum, denn nur wer ausreichend versorgt und gesund ist, findet Kraft für Arbeit und Neuanfang.',
          ],
        },
        {
          heading: 'Geschichte',
          paragraphs: [
            'Ins Leben gerufen wurde die Wiener Tafel 1999 von Martin Haiderer, der die Initiative nach deutschem Vorbild zusammen mit Studierenden der Sozialakademie startete. Mit einem bescheidenen Startbudget von 5000 Schilling (umgerechnet 360 Euro) und viel Einsatz gelang der Aufbau in den ersten drei Jahren. Schon bald rollten die ersten Transporte – anfangs mit einem geliehenen Kleintransporter und privaten Autos. Nach einem Fernsehauftritt in der Sendung „Help TV“ im Jahr 2001 stellten Sponsoren einen eigenen Kleintransporter bereit, wodurch regelmäßige Lieferfahrten möglich wurden. Ohne Personalkosten, ohne eigene Lager- oder Büroräume und ohne Werbebudget entwickelte sich der Verein zu einer besonders effizienten sozialen Initiative.',
            'Im Jahr 2005 ermöglichten Förderer die Anschaffung des ersten Kühlwagens. Da der Bedarf weiter stieg, folgte 2006 ein zweiter Transporter. Seitdem sind die Fahrzeuge nahezu täglich im Einsatz, um bedürftige Menschen mit geretteten Lebensmitteln zu versorgen.',
            'Im Sommer 2006 ging der Verein noch einen Schritt weiter: Erstmals wurde eine bezahlte Fachkraft für die Logistik eingestellt, weil der wachsende organisatorische Aufwand allein im Ehrenamt nicht mehr zu stemmen war.',
            'Die Betreuerinnen und Betreuer kennen die Lebensgeschichte und die individuelle Notlage der Empfängerinnen und Empfänger. Mit bloßen Almosen allein ist nachhaltige Hilfe nicht erreichbar – es braucht fachkundige Begleitung. Erst das Zusammenspiel aus der materiellen Versorgung durch die Wiener Tafel und der professionellen Betreuung in den sozialen Institutionen eröffnet Betroffenen die Chance, ihr Leben wieder selbst in die Hand zu nehmen.',
          ],
        },
      ],
      questions: [
        {
          number: 1,
          prompt: 'Die Wiener Tafel versorgt …',
          options: {
            A: 'etwa 5000 bedürftige Menschen mit Lebensmitteln und Hygieneartikeln.',
            B: 'über 1 Million Bedürftige in ganz Österreich.',
            C: 'Kinder in 55 karitativen Einrichtungen.',
          },
          correctOption: 'A',
        },
        {
          number: 2,
          prompt: 'Der Geschäftsführer der Wiener Tafel …',
          options: {
            A: 'bekommt nur wenig Gehalt.',
            B: 'finanziert die Sozialeinrichtungen.',
            C: 'erhält kein Gehalt.',
          },
          correctOption: 'C',
        },
        {
          number: 3,
          prompt: 'Die Wiener Tafel wurde …',
          options: {
            A: 'von Martin Haiderer 1999 in Deutschland gegründet.',
            B: 'von Martin Haiderer und Studenten gegründet.',
            C: 'nach 3-jähriger Vorbereitungsarbeit 1999 gegründet.',
          },
          correctOption: 'B',
        },
        {
          number: 4,
          prompt: 'Die Wiener Tafel verfügt seit …',
          options: {
            A: 'der Gründung über einen Kleintransporter und einen Kühlwagen.',
            B: '2001 über einen Kleintransporter und einen Kühlwagen.',
            C: '2006 über zwei Transporter und einen Kühlwagen.',
          },
          correctOption: 'C',
        },
        {
          number: 5,
          prompt: 'Um den Bedürftigen nachhaltig helfen zu können, …',
          options: {
            A: 'reichen schon Almosen.',
            B: 'müssen die Wiener Tafel und die sozialen Institutionen zusammenarbeiten.',
            C: 'reicht es, wenn sie materiell versorgt werden.',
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
        { letter: 'A', text: "Immer mehr Mädchen in Deutschland entdecken mit Girls' Day ihre Zukunft" },
        { letter: 'B', text: 'Übersetzen und gewinnen!' },
        { letter: 'C', text: 'Neue Jobs im Bundeskanzleramt' },
        { letter: 'D', text: 'Mädchen und Jungs lernen unterschiedliche Fremdsprachen' },
        { letter: 'E', text: 'Kulturelle Vielfalt in der Europäischen Union' },
        { letter: 'F', text: 'Wettbewerb für Übersetzer der Europäischen Union' },
        { letter: 'G', text: 'DIE ENORME BEDEUTUNG DES SPRACHENLERNENS' },
        { letter: 'H', text: 'Mädchen lernen anders als Jungs – warum?' },
        { letter: 'I', text: 'Ministerin über Mädchen-Tag' },
        { letter: 'J', text: 'Technische Berufe im Wandel' },
      ],
      texts: [
        {
          number: 1,
          content:
            'Seit dem Europäischen Jahr der Sprachen 2001 wird jedes Jahr am 26. September der Europäische Tag der Sprachen begangen. Ziel dieses Aktionstages ist es, das Bewusstsein für die sprachliche Vielfalt Europas zu stärken und zum lebenslangen Lernen zu motivieren. Dabei wird vermittelt, warum Mehrsprachigkeit zu den wichtigsten Werten Europas zählt, wie Fremdsprachen den persönlichen Horizont erweitern, neue berufliche Chancen eröffnen und bei Kindern die sozialen Fähigkeiten fördern – ein Gewinn für das gesamte Leben.',
          correctHeading: 'G',
        },
        {
          number: 2,
          content:
            'Ob auf Verpackungen, in Untertiteln, Romanen oder Gebrauchsanweisungen – Übersetzungen begegnen uns im Alltag überall. Um jungen Menschen einen realistischen Einblick in diesen Beruf zu geben, richtet die Europäische Kommission zum 50. Jubiläum der EU einen Übersetzungswettbewerb in allen 27 Mitgliedstaaten aus. Teilnahmeberechtigt sind 17-jährige Schülerinnen und Schüler, die frei wählen dürfen, zwischen welchen der 23 EU-Amtssprachen sie übersetzen möchten. Die 27 besten Teilnehmenden – eine Person je Mitgliedstaat – erhalten ein Diplom sowie eine zweitägige Reise nach Brüssel samt erwachsener Begleitung.',
          correctHeading: 'B',
        },
        {
          number: 3,
          content:
            'Bei Mädchen reift die linke Gehirnhälfte früher als bei Jungen, zudem aktivieren sie beim Sprechen beide Gehirnhälften. Daher entwickeln Mädchen oft früher sprachliche Sicherheit und erwerben Fremdsprachen meist rascher. Bei Jungen bildet sich dagegen die rechte Gehirnhälfte schneller aus, was räumliches und logisches Denken begünstigt. Entsprechend zeigen Jungen oft frühe Stärken beim Rechnen, Bauen oder Knobeln und interessieren sich eher für technische Abläufe, während Mädchen häufig stärker auf Menschen, Beziehungen und Kooperation achten.',
          correctHeading: 'H',
        },
        {
          number: 4,
          content:
            'Mit rund 8000 Angeboten für über 135.000 Teilnehmerinnen erreicht der siebte bundesweite „Girls’ Day – Mädchen-Zukunftstag“ in Deutschland einen neuen Höchststand. Einmal im Jahr erhalten Schülerinnen Einblicke in Berufe aus Technik, Naturwissenschaften und IT. Noch immer konzentriert sich die Berufswahl vieler junger Frauen auf wenige klassische Felder, doch das Bild wandelt sich: Nach dem Aktionstag bewerten viele Teilnehmerinnen technische Branchen als vielfältig und teamorientiert. Immer mehr junge Frauen finden über diesen Tag ihren Ausbildungsplatz, und bereits jedes fünfte teilnehmende Unternehmen erhält Bewerbungen ehemaliger Teilnehmerinnen.',
          correctHeading: 'A',
        },
        {
          number: 5,
          content:
            'Rund 300 Schülerinnen nutzen den „Girls’ Day“, um im Bundeskanzleramt und den angeschlossenen Dienststellen neue Berufsperspektiven kennenzulernen. Frauenministerin Bures, die das Programm im Kanzleramt koordinierte, zog eine ausgesprochen positive Bilanz und kündigte eine Fortsetzung im kommenden Jahr an. Sie betonte, der Tag biete weit mehr als einen kurzen Betriebsbesuch: Ziel sei es, realistische Karrierewege jenseits traditioneller Frauenberufe und typischer Studienfächer aufzuzeigen und den Mädchen in direkten Gesprächen konkrete Möglichkeiten für ihre Zukunft zu eröffnen.',
          correctHeading: 'I',
        },
      ],
    },
    task3: {
      points: 5,
      situation:
        'Eine Freundin schickt Ihnen folgenden Zeitungsartikel per Fax. Leider ist der rechte Rand abgeschnitten.',
      instructions:
        'Rekonstruieren Sie den Text, indem Sie die fehlenden Wörter bzw. Wortteile an den rechten Rand schreiben. Es gibt für jede Lücke eine Lösung mit maximal drei Buchstaben.',
      articleHeadingPrefix: 'Eis – Hochgenuss an heißen Ta',
      articleHeadingExampleGap: 'gen',
      lines: [
        {
          gapNumber: 1,
          textBeforeGap: 'Das Thermometer hat die 25 Grad Marke endli',
          officialFragment: 'ch',
          officialFullWord: 'endlich',
          acceptedAnswers: ['ch', 'endlich'],
        },
        {
          gapNumber: 2,
          textBeforeGap: 'überschritten. Was gibt es da Schöner',
          trailingPunctuation: ',',
          officialFragment: 'es',
          officialFullWord: 'Schöneres',
          acceptedAnswers: ['es', 'schöneres'],
        },
        {
          gapNumber: 3,
          textBeforeGap: 'als sich ein erfrischendes Eis zu gönnen. Ab',
          officialFragment: 'er',
          officialFullWord: 'Aber',
          acceptedAnswers: ['er', 'aber'],
        },
        {
          gapNumber: 4,
          textBeforeGap: 'wie viele Kalorien bringt der kalte Genuss ',
          officialFragment: 'mit',
          officialFullWord: 'mit',
          acceptedAnswers: ['mit'],
        },
        {
          gapNumber: 5,
          textBeforeGap: 'sich? Und was ist eigentlich im Speiseeis ent',
          officialFragment: 'hal',
          officialFullWord: 'enthalten',
          acceptedAnswers: ['hal', 'hal-', 'enthalten'],
        },
        {
          gapNumber: 6,
          textBeforeGap: 'ten? Etwa acht Liter Speiseeis schleckt je',
          officialFragment: 'der',
          officialFullWord: 'jeder',
          acceptedAnswers: ['der', 'jeder'],
        },
        {
          gapNumber: 7,
          textBeforeGap: 'Deutsche im Jahr, sagt die Statis',
          trailingPunctuation: '.',
          officialFragment: 'tik',
          officialFullWord: 'Statistik',
          acceptedAnswers: ['tik', 'statistik'],
        },
        {
          gapNumber: 8,
          textBeforeGap: '85 Prozent des Speiseei',
          trailingPunctuation: ',',
          officialFragment: 'ses',
          officialFullWord: 'Speiseeises',
          acceptedAnswers: ['ses', 'speiseeises'],
        },
        {
          gapNumber: 9,
          textBeforeGap: 'das die Deutschen verzehren, w',
          officialFragment: 'ird',
          officialFullWord: 'wird',
          acceptedAnswers: ['ird', 'wird'],
        },
        {
          gapNumber: 10,
          textBeforeGap: 'industriell hergestellt. Der Rest entste',
          officialFragment: 'ht',
          officialFullWord: 'entsteht',
          acceptedAnswers: ['ht', 'entsteht'],
        },
        {
          gapNumber: 11,
          textBeforeGap: 'in Eisdielen. Sie stellen das Eis in ',
          officialFragment: 'der',
          officialFullWord: 'der',
          acceptedAnswers: ['der'],
        },
        {
          gapNumber: 12,
          textBeforeGap: 'Regel auch heute noch nach eigenen Re',
          officialFragment: 'zep',
          officialFullWord: 'Rezeptur(en)',
          acceptedAnswers: ['zep', 'zep-', 'zept', 'rezeptur', 'rezepturen'],
        },
        {
          gapNumber: 13,
          textBeforeGap: 'turen her. Die Lieblings-Eisgeschmacksricht',
          officialFragment: 'ung',
          officialFullWord: 'Eisgeschmacksrichtung',
          acceptedAnswers: ['ung', 'eisgeschmacksrichtung', 'geschmacksrichtung'],
        },
        {
          gapNumber: 14,
          textBeforeGap: 'aller Befragten ist laut einer neuen Stu',
          officialFragment: 'die',
          officialFullWord: 'Studie',
          acceptedAnswers: ['die', 'studie'],
        },
        {
          gapNumber: 15,
          textBeforeGap: 'mit 18,9 Prozent Vanille. 16,6 Prozent essen ',
          officialFragment: 'am',
          officialFullWord: 'am',
          acceptedAnswers: ['am'],
        },
        {
          gapNumber: 16,
          textBeforeGap: 'liebsten Schokoladeneis. Darauf fo',
          officialFragment: 'lgt',
          officialFullWord: 'folgt',
          acceptedAnswers: ['lgt', 'folgt'],
        },
        {
          gapNumber: 17,
          textBeforeGap: 'Stracciatellaeis mit 9,9 Prozent. Bei die',
          officialFragment: 'ser',
          officialFullWord: 'dieser',
          acceptedAnswers: ['ser', 'dieser'],
        },
        {
          gapNumber: 18,
          textBeforeGap: 'Umfrage hat Stracciatella damit Erdbee',
          officialFragment: 're',
          officialFullWord: 'Erdbeere',
          acceptedAnswers: ['re', 'erdbeere'],
        },
        {
          gapNumber: 19,
          textBeforeGap: 'in der Hitliste der beliebtes',
          officialFragment: 'ten',
          officialFullWord: 'beliebtesten',
          acceptedAnswers: ['ten', 'beliebtesten'],
        },
        {
          gapNumber: 20,
          textBeforeGap: 'Geschmacksrichtungen vom dritten Platz verdrä',
          trailingPunctuation: '.',
          officialFragment: 'ngt',
          officialFullWord: 'verdrängt',
          acceptedAnswers: ['ngt', 'verdrängt'],
        },
        {
          gapNumber: null,
          textBeforeGap: 'Inzwischen kann man aber zwischen über 70 Eisgeschmacksrichtungen wählen.',
        },
      ],
    },
    task4: {
      points: 5,
      situation:
        'Sie haben folgenden Werbebrief erhalten. Leider haben Sie beim Öffnen der Post ein Glas Wein verschüttet und können einige Wörter nicht mehr lesen.',
      instructions:
        'Lesen Sie den Text und ergänzen Sie die fehlenden Wörter. Die Lösungen müssen sinngemäß, grammatikalisch und orthografisch passen.',
      salutation: 'Sehr geehrte Damen und Herren,',
      paragraphs: [
        'gönnen Sie {{1}} in diesen heißen Sommertagen wieder einmal ein paar Tage in den Zillertaler Alpen in angenehm frischer Luft. Vergessen Sie den Alltagsstress und flüchten Sie ins Wellness-Hotel Seefeld.',
        '{{2}} Sie sich in unserem Bad entspannen wollen oder eine professionelle kosmetische Behandlung wünschen – wir sind gerne für Sie da. Begleitet {{3}} Ihr Wellness-Aufenthalt mit Piano- oder Geigenklängen. Während Sie im goldumrandeten Pool oder im warmen Whirlpool verweilen, sorgen wir {{4}} entsprechend anspruchsvollen Gaumengenuss. Nach erholsamen Augenblicken, {{5}} Sie in unserem Saunabereich verbringen, verwöhnt Sie unser Team {{6}} Wunsch mit exklusiven Anwendungen.',
        'Aber was machen Sie mit Ihrem treuen Begleiter? Nehmen Sie {{7}} einfach mit. Bei uns ist auch Ihr Hund herzlich willkommen. Genießen Sie gemeinsam Ihren Urlaub in einem Hundeparadies. In den Monaten Juli und August finden wöchentlich sogar geführte Hundewanderungen {{8}}.',
        'Fragen Sie uns auch nach ganz besonderen, individuellen Arrangements gemäß Ihren persönlichen Vorstellungen. Besuchen Sie unsere Internetseite {{9}} www.seefeld-wellness.at.',
        'Wir freuen uns schon auf {{10}}.',
      ],
      closing: 'Mit freundlichen Grüßen',
      signatureName: 'Herbert Stracks',
      signatureOrg: 'Wellnesshotel Seefeld',
      gaps: [
        { number: 1, officialAnswerDisplay: 'sich', acceptedAnswers: ['sich'] },
        { number: 2, officialAnswerDisplay: 'ob / wenn', acceptedAnswers: ['ob', 'wenn'] },
        { number: 3, officialAnswerDisplay: 'wird', acceptedAnswers: ['wird'] },
        { number: 4, officialAnswerDisplay: 'für', acceptedAnswers: ['für'] },
        { number: 5, officialAnswerDisplay: 'die', acceptedAnswers: ['die'] },
        { number: 6, officialAnswerDisplay: 'auf', acceptedAnswers: ['auf'] },
        { number: 7, officialAnswerDisplay: 'ihn', acceptedAnswers: ['ihn'] },
        { number: 8, officialAnswerDisplay: 'statt', acceptedAnswers: ['statt'] },
        { number: 9, officialAnswerDisplay: 'unter', acceptedAnswers: ['unter'] },
        {
          number: 10,
          officialAnswerDisplay: 'Sie / Ihren Besuch',
          acceptedAnswers: ['sie', 'ihren besuch', 'ihr kommen'],
        },
      ],
    },
  },
  listening: {
    durationLabel: 'insgesamt ca. 30 Minuten',
    totalPoints: 20,
    task1: {
      points: 10,
      trackLabel: 'Track 1',
      situation:
        'Sie hören jetzt ein Interview mit Frau Schirmer, der Besitzerin eines Reisebüros, das sich auf Afrika spezialisiert hat.',
      instructions:
        'Lesen Sie die folgenden Aussagen und kreuzen Sie jeweils die richtige Lösung an. Sie hören den Text zweimal.',
      statements: [
        {
          number: 1,
          sectionLabel: 'Abschnitt 1',
          statement: 'Frau Schirmer ist in Afrika zur Schule gegangen.',
          correctAnswer: 'R',
        },
        {
          number: 2,
          sectionLabel: 'Abschnitt 1',
          statement: 'Frau Schirmer meint, dass jede Reise ihren Höhepunkt haben muss.',
          correctAnswer: 'R',
        },
        {
          number: 3,
          sectionLabel: 'Abschnitt 2',
          statement:
            'Individuelle Safaris in kleinen Gruppen sind zwar teuer, aber bieten ein bleibendes Erlebnis.',
          correctAnswer: 'R',
        },
        {
          number: 4,
          sectionLabel: 'Abschnitt 2',
          statement:
            'Wenn man nicht so viel Geld hat, kann man schwer eine geeignete Unterkunft finden.',
          correctAnswer: 'F',
        },
        {
          number: 5,
          sectionLabel: 'Abschnitt 2',
          statement:
            'In Namibia gibt es viele Gastgeber, die sich auf Einheimische spezialisiert haben.',
          correctAnswer: 'F',
        },
        {
          number: 6,
          sectionLabel: 'Abschnitt 3',
          statement:
            'Frau Schirmer versucht zuerst in einem persönlichen Gespräch nach der Reise herauszufinden, welche Erfahrungen die Kunden haben.',
          correctAnswer: 'F',
        },
        {
          number: 7,
          sectionLabel: 'Abschnitt 3',
          statement:
            'Frau Schirmer ist bemüht, auch für Leute, die weniger Geld haben, eine Reise anzubieten.',
          correctAnswer: 'R',
        },
        {
          number: 8,
          sectionLabel: 'Abschnitt 3',
          statement:
            'Viele Touristen möchten nach der Beobachtung der Wale am Kap mit dem Bus weiterfahren.',
          correctAnswer: 'F',
        },
        {
          number: 9,
          sectionLabel: 'Abschnitt 4',
          statement:
            'Frau Schirmer versucht, durch ihre eigene Begeisterung den Kunden mehr Lust auf eine Afrikareise zu machen.',
          correctAnswer: 'R',
        },
        {
          number: 10,
          sectionLabel: 'Abschnitt 4',
          statement:
            'Viele Menschen erkranken an einer Virusinfektion, die in Afrika nicht geheilt werden kann.',
          correctAnswer: 'F',
        },
      ],
      transcriptTitle: 'Transkription · Test 1, Aufgabe 1 (Interview mit Frauke Schirmer)',
      transcriptIntro:
        'AFRIKA aktuell – Online-Tourismus-Magazin im Gespräch mit Frauke Schirmer, Inhaberin von Impala Tours und Expertin für das südliche Afrika.',
      transcriptTurns: [
        {
          speaker: 'AFRIKA aktuell',
          text: 'Namibia zählt ganz offensichtlich zu Ihren Lieblingsländern. Was begeistert Sie dort besonders?',
        },
        {
          speaker: 'Frauke Schirmer',
          text: 'Die enorme Weite, die abwechslungsreiche Landschaft und die herzliche Art der Menschen faszinieren mich immer wieder. Weil ich selbst regelmäßig in Namibia unterwegs bin, verfüge ich über verlässliche Kontakte – sowohl für Mietwagenreisen mit kleinerem Budget als auch für exklusive Fly-In-Safaris.',
        },
        {
          speaker: 'AFRIKA aktuell',
          text: 'Wie behaupten Sie sich als kleines Reisebüro gegen große Anbieter? Was macht Ihre Philosophie aus?',
        },
        {
          speaker: 'Frauke Schirmer',
          text: 'Vor der Gründung von Impala Tours habe ich mehrere Jahre in Südafrika gelebt und dort auch die Schule besucht. Da meine Familie sehr reiselustig war, interessierte ich mich schon früh für die Landschaften dort. Mir war immer wichtig, abseits der üblichen Touristenrouten unterwegs zu sein, damit jede Reise ihren ganz eigenen Charakter und ihre unverwechselbaren Höhepunkte bekommt.',
        },
        {
          speaker: 'AFRIKA aktuell',
          text: 'Gelten Länder im südlichen Afrika inzwischen nicht als recht kostspielige Reiseziele?',
        },
        {
          speaker: 'Frauke Schirmer',
          text: 'Grundsätzlich ist das südliche Afrika preiswert zu bereisen. Natürlich kosten exklusive Angebote wie individuelle Safaris in kleinen Gruppen oder Luxuscamps mitten in der Wildnis entsprechend mehr – doch wer einmal beim Sonnenuntergang Büffel und Giraffen aus nächster Nähe beobachtet hat, vergisst dieses Erlebnis sein Leben lang nicht.',
        },
        {
          speaker: 'AFRIKA aktuell',
          text: 'Und wie sieht es für Reisende mit kleinerem Budget aus?',
        },
        {
          speaker: 'Frauke Schirmer',
          text: 'Auch preisbewusste Urlauber müssen keineswegs auf Individualität verzichten. In Südafrika gibt es zahlreiche liebevoll geführte Gästehäuser auf sehr hohem Niveau, deren Gastgeber gern persönliche Tipps teilen. In Namibia wiederum haben sich viele Gästefarmen und Jagdfarmen darauf spezialisiert, Reisende komfortabel unterzubringen und ihnen auf Ausflügen die Tier- und Pflanzenwelt näherzubringen – denn niemand kennt das Land so gut wie die Einheimischen.',
        },
        {
          speaker: 'AFRIKA aktuell',
          text: 'Wie gehen Sie bei der konkreten Reiseplanung für Ihre Kundinnen und Kunden vor?',
        },
        {
          speaker: 'Frauke Schirmer',
          text: 'Am Anfang steht immer eine ausführliche persönliche Beratung vor der Reise, um genau zu erfahren, welche Wünsche und Vorstellungen die Kunden mitbringen – ob Natur, Kultur, Kleingruppe oder Mietwagen. Danach prüfen wir gemeinsam das Budget. Liegen die Kosten zunächst zu hoch, suchen wir zusammen eine passende Lösung, damit die Traumreise dennoch möglich wird.',
        },
        {
          speaker: 'AFRIKA aktuell',
          text: 'Sie lehnen standardisierte Pauschalreisen also bewusst ab?',
        },
        {
          speaker: 'Frauke Schirmer',
          text: 'Ja, denn Länder wie Südafrika, Namibia oder Botswana entfalten ihren wahren Zauber erst auf individuell geplanten Routen. Niemand möchte die Walbeobachtung am Kap überstürzt abbrechen, nur weil der Reisebus zur nächsten Etappe hupt, oder in anonymen Standardhotels übernachten. Deshalb empfehle ich persönlich ausgesuchte Gästehäuser und Farmen mit besonderer Atmosphäre.',
        },
        {
          speaker: 'AFRIKA aktuell',
          text: 'Ist diese maßgeschneiderte Planung nicht sehr aufwendig?',
        },
        {
          speaker: 'Frauke Schirmer',
          text: 'Schon, aber genau das macht für mich den Reiz aus. Ich schätze die Natur, die Menschen und die kulturelle Vielfalt dieser Region sehr und gebe diese Begeisterung in jedem Gespräch weiter. Viele meiner Kunden kommen wieder – nicht für dieselbe Route, sondern weil sie neugierig geworden sind und sich sprichwörtlich mit dem bekannten „Afrika-Fieber“ angesteckt haben, sobald sie aus dem südlichen Afrika heimkehren.',
        },
      ],
    },
    task2: {
      points: 10,
      trackLabel: 'Track 2',
      situation:
        'Herr Heiß ist vor kurzem aus beruflichen Gründen nach Wien gezogen. Er treibt regelmäßig Sport, daher hat er seine Freundin gebeten, für ihn Angebote von Fitnessstudios einzuholen.',
      instructions:
        'Hören Sie nun das Gespräch und ergänzen Sie die fehlenden Informationen oder kreuzen Sie das entsprechende Kästchen an. Sie hören den Text nur ein Mal.',
      columns: ['First Fitness', 'Phoenix', 'Spartacus'],
      rows: [
        {
          id: 'adresse',
          label: 'Adresse (Hausnummer)',
          cells: [
            {
              kind: 'text',
              prefix: 'Mariahilfer Straße',
              officialDisplay: 'Mariahilfer Straße 78',
              acceptedTextAnswers: ['78', 'mariahilfer straße 78', 'mariahilfer strasse 78'],
            },
            {
              kind: 'text',
              prefix: 'Porzellangasse',
              officialDisplay: 'Porzellangasse 14',
              acceptedTextAnswers: ['14', 'porzellangasse 14'],
            },
            {
              kind: 'text',
              prefix: 'Favoritenstraße',
              officialDisplay: 'Favoritenstraße 69',
              acceptedTextAnswers: ['69', 'favoritenstraße 69', 'favoritenstrasse 69'],
            },
          ],
        },
        {
          id: 'oeffnungszeiten',
          label: 'Öffnungszeiten',
          cells: [
            {
              kind: 'range',
              prefix: 'jeden Tag',
              rangeStartPrefix: 'von',
              rangeSeparator: 'bis',
              officialDisplay: 'jeden Tag von 7 bis 21',
              acceptedRangePairs: [
                ['7', '21'],
                ['7:00', '21:00'],
                ['7.00', '21.00'],
                ['07:00', '21:00'],
                ['7 uhr', '21 uhr'],
              ],
            },
            {
              kind: 'range',
              prefix: 'jeden Tag',
              rangeStartPrefix: 'von',
              rangeSeparator: 'bis',
              officialDisplay: 'jeden Tag von 6 bis 23',
              acceptedRangePairs: [
                ['6', '23'],
                ['6:00', '23:00'],
                ['6.00', '23.00'],
                ['06:00', '23:00'],
                ['6 uhr', '23 uhr'],
              ],
            },
            {
              kind: 'range',
              prefix: 'jeden Tag',
              rangeStartPrefix: 'von',
              rangeSeparator: 'bis',
              officialDisplay: 'jeden Tag von 8 bis 22',
              acceptedRangePairs: [
                ['8', '22'],
                ['8:00', '22:00'],
                ['8.00', '22.00'],
                ['08:00', '22:00'],
                ['8 uhr', '22 uhr'],
              ],
            },
          ],
        },
        {
          id: 'tageskarte',
          label: 'Eintrittspreis (Tageskarte)',
          cells: [
            {
              kind: 'text',
              suffix: 'Euro',
              officialDisplay: '16 Euro',
              acceptedTextAnswers: ['16', '16 euro', '16€', '16,00'],
            },
            {
              kind: 'text',
              suffix: 'Euro',
              officialDisplay: '10 Euro',
              acceptedTextAnswers: ['10', '10 euro', '10€', '10,00'],
            },
            {
              kind: 'text',
              suffix: 'Euro',
              officialDisplay: '14 Euro',
              acceptedTextAnswers: ['14', '14 euro', '14€', '14,00'],
            },
          ],
        },
        {
          id: 'monatskarte',
          label: 'Monatskarte',
          cells: [
            {
              kind: 'text',
              suffix: 'Euro',
              officialDisplay: '60 Euro',
              acceptedTextAnswers: ['60', '60 euro', '60€', '60,00'],
            },
            {
              kind: 'text',
              suffix: 'Euro',
              officialDisplay: '50 Euro',
              acceptedTextAnswers: ['50', '50 euro', '50€', '50,00'],
            },
            {
              kind: 'text',
              suffix: 'Euro',
              officialDisplay: '55 Euro',
              acceptedTextAnswers: ['55', '55 euro', '55€', '55,00'],
            },
          ],
        },
        {
          id: 'zusatzangebote',
          label: 'Zusatzangebote',
          cells: [
            {
              kind: 'checkboxes',
              options: ['Sauna', 'Whirlpool', 'Massage'],
              officialDisplay: 'Sauna, Whirlpool',
              correctCheckboxes: ['Sauna', 'Whirlpool'],
            },
            {
              kind: 'checkboxes',
              options: ['Sauna', 'Whirlpool', 'Massage'],
              officialDisplay: 'Sauna',
              correctCheckboxes: ['Sauna'],
            },
            {
              kind: 'checkboxes',
              options: ['Sauna', 'Whirlpool', 'Massage'],
              officialDisplay: 'Sauna, Whirlpool, Massage',
              correctCheckboxes: ['Sauna', 'Whirlpool', 'Massage'],
            },
          ],
        },
        {
          id: 'trainer',
          label: 'Persönlicher Trainer, individuell erstellter Fitnessplan',
          cells: [
            {
              kind: 'radio',
              options: ['möglich', 'nicht möglich'],
              officialDisplay: 'möglich',
              correctRadio: 'möglich',
            },
            {
              kind: 'radio',
              options: ['möglich', 'nicht möglich'],
              officialDisplay: 'nicht möglich',
              correctRadio: 'nicht möglich',
            },
            {
              kind: 'radio',
              options: ['möglich', 'nicht möglich'],
              officialDisplay: 'möglich',
              correctRadio: 'möglich',
            },
          ],
        },
        {
          id: 'training',
          label: 'Trainingsangebot',
          cells: [
            {
              kind: 'checkboxes',
              options: ['Aerobic', 'Bauch-Bein-Po', 'Yoga'],
              officialDisplay: 'Aerobic, Bauch-Bein-Po',
              correctCheckboxes: ['Aerobic', 'Bauch-Bein-Po'],
            },
            {
              kind: 'checkboxes',
              options: ['Aerobic', 'Bauch-Bein-Po', 'Yoga'],
              officialDisplay: 'Aerobic, Yoga',
              correctCheckboxes: ['Aerobic', 'Yoga'],
            },
            {
              kind: 'checkboxes',
              options: ['Aerobic', 'Bauch-Bein-Po', 'Yoga'],
              officialDisplay: 'Aerobic, Bauch-Bein-Po, Yoga',
              correctCheckboxes: ['Aerobic', 'Bauch-Bein-Po', 'Yoga'],
            },
          ],
        },
        {
          id: 'anreise',
          label: 'Anreise',
          cells: [
            {
              kind: 'checkboxes',
              options: ['U-Bahn', 'Straßenbahn', 'Bus'],
              officialDisplay: 'U-Bahn, Bus',
              correctCheckboxes: ['U-Bahn', 'Bus'],
            },
            {
              kind: 'checkboxes',
              options: ['U-Bahn', 'Straßenbahn', 'Bus'],
              officialDisplay: 'Straßenbahn',
              correctCheckboxes: ['Straßenbahn'],
            },
            {
              kind: 'checkboxes',
              options: ['U-Bahn', 'Straßenbahn', 'Bus'],
              officialDisplay: 'U-Bahn, Straßenbahn',
              correctCheckboxes: ['U-Bahn', 'Straßenbahn'],
            },
          ],
        },
        {
          id: 'radabstellplatz',
          label: 'Eigener Radabstellplatz',
          cells: [
            {
              kind: 'radio',
              options: ['vorhanden', 'nicht vorhanden'],
              officialDisplay: 'vorhanden',
              correctRadio: 'vorhanden',
            },
            {
              kind: 'radio',
              options: ['vorhanden', 'nicht vorhanden'],
              officialDisplay: 'nicht vorhanden',
              correctRadio: 'nicht vorhanden',
            },
            {
              kind: 'radio',
              options: ['vorhanden', 'nicht vorhanden'],
              officialDisplay: 'vorhanden',
              correctRadio: 'vorhanden',
            },
          ],
        },
      ],
      transcriptTitle: 'Transkription · Test 1, Aufgabe 2 (Fitnessstudios in Wien)',
      transcriptTurns: [
        {
          speaker: 'Herr Heiß',
          text: 'Susi, vielen Dank, dass du dich für mich nach passenden Fitnessstudios erkundigt hast! Was hast du herausgefunden?',
        },
        {
          speaker: 'Susi',
          text: 'Ich habe drei Studios verglichen: First Fitness in der Mariahilfer Straße, außerdem das Phoenix und das Spartacus.',
        },
        {
          speaker: 'Herr Heiß',
          text: 'Wo genau liegen die drei Adressen?',
        },
        {
          speaker: 'Susi',
          text: 'Das Phoenix findest du in der Porzellangasse 14, das Spartacus in der Favoritenstraße 69 und First Fitness liegt in der Mariahilfer Straße Nummer 78.',
        },
        {
          speaker: 'Herr Heiß',
          text: 'Wie sehen die Öffnungszeiten aus?',
        },
        {
          speaker: 'Susi',
          text: 'Alle drei haben täglich geöffnet: Spartacus von 8 bis 22 Uhr, das Phoenix besonders lange von 6 bis 23 Uhr und First Fitness von 7 bis 21 Uhr.',
        },
        {
          speaker: 'Herr Heiß',
          text: 'Wie komme ich mit öffentlichen Verkehrsmitteln dorthin?',
        },
        {
          speaker: 'Susi',
          text: 'Zum First Fitness kommst du bequem mit der U-Bahn und direkt vor der Tür hält auch der Bus. Das Spartacus erreichst du mit der U-Bahn oder der Straßenbahn – der Bus hält etwas weiter entfernt. Zum Phoenix fährst du am besten mit der Straßenbahn.',
        },
        {
          speaker: 'Herr Heiß',
          text: 'Und falls ich das Fahrrad nehme – gibt es Abstellplätze?',
        },
        {
          speaker: 'Susi',
          text: 'Im Spartacus und im First Fitness ist jeweils ein eigener Radabstellplatz vorhanden, beim Phoenix leider nicht.',
        },
        {
          speaker: 'Herr Heiß',
          text: 'Welche Kurse werden angeboten?',
        },
        {
          speaker: 'Susi',
          text: 'Das Spartacus bietet alle drei Kurse: Aerobic, Bauch-Bein-Po und Yoga. Im Phoenix gibt es Aerobic und Yoga, aber kein Bauch-Bein-Po. Bei First Fitness kannst du Aerobic und Bauch-Bein-Po besuchen, dort fehlt jedoch Yoga.',
        },
        {
          speaker: 'Herr Heiß',
          text: 'Kann man einen persönlichen Trainer und einen individuellen Trainingsplan bekommen?',
        },
        {
          speaker: 'Susi',
          text: 'Ja, im First Fitness und im Spartacus ist das möglich. Das Phoenix ist dafür zu klein und bietet das nicht an.',
        },
        {
          speaker: 'Herr Heiß',
          text: 'Wie liegen die Preise für Tageskarten und Monatskarten?',
        },
        {
          speaker: 'Susi',
          text: 'Eine Tageskarte kostet im Spartacus 14 Euro, im First Fitness 16 Euro und im Phoenix nur 10 Euro. Bei der Monatskarte liegt das Phoenix mit 50 Euro ebenfalls vorn, gefolgt vom Spartacus mit 55 Euro und First Fitness mit 60 Euro.',
        },
        {
          speaker: 'Herr Heiß',
          text: 'Und welche Wellness-Zusatzangebote gibt es?',
        },
        {
          speaker: 'Susi',
          text: 'First Fitness hat Sauna und Whirlpool. Im Spartacus bekommst du Sauna, Whirlpool und zusätzlich Massage. Im Phoenix gibt es zwar weder Whirlpool noch Massage, aber immerhin eine Sauna.',
        },
        {
          speaker: 'Herr Heiß',
          text: 'Super, ich habe mir alles notiert und entscheide mich jetzt in Ruhe!',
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
        'Sie haben im Sommer ein paar Tage am Klopeiner See in Kärnten verbracht und haben folgendes Angebot in Anspruch genommen:',
      instructions:
        'Leider waren Sie mit den Dienstleistungen nicht zufrieden. Schreiben Sie einen Brief an das Unternehmen, in dem Sie auf alle vier angegebenen Punkte eingehen. Schreiben Sie mindestens 120 Wörter und beachten Sie die formalen Kriterien dieser Textsorte (Adresse, Datum, Grußformeln).',
      minWords: 120,
      adEyebrow: 'Ein gut ausgebautes Radwegnetz am Klopeiner See wartet auf Sie!',
      adTitle: 'Fahrradverleih Bachmann',
      adBodyParagraphs: [
        'Gut beschilderte Radwege, oft weit entfernt von der nächsten Autostraße, führen Sie am Seeufer entlang und lassen Sie die Schönheit der Umgebung hautnah erleben.',
        'Schon bei der Auswahl des Fahrrades sind wir Ihnen behilflich, und die Einstellung des Sattels nach einer kurzen Probefahrt ist selbstverständlich.',
        'Wir bieten immer gepflegte, stabile Markenfahrräder mit Gangschaltung, Tragekörben, tiefem Einstieg bei Damen-Fahrrädern und extra bequemen Sätteln.',
        'Routenplanung, -beratung und Prospekte sind ebenfalls kostenlos.',
        'Wir sind sieben Tage in der Woche von 8 bis 20 Uhr für Sie da.',
      ],
      adFooterLines: ['Fahrradverleih Bachmann', '1453 St. Kanzian, Uferstraße 324'],
      marginNotes: [
        {
          note: 'Behinderungen durch Baustellen, Umleitung auf die Landstraße',
          relatesTo: 'Radwege angeblich abseits der Autostraße',
        },
        {
          note: 'keine Hilfe erhalten',
          relatesTo: 'Auswahl des Fahrrades & Einstellung des Sattels',
        },
        {
          note: 'alte Fahrräder in schlechtem Zustand',
          relatesTo: 'gepflegte, stabile Markenfahrräder',
        },
        {
          note: 'am Samstag erst ab 10 Uhr geöffnet',
          relatesTo: '7 Tage die Woche von 8 bis 20 Uhr',
        },
      ],
      modelGuidancePoints: [
        'Absender- und Empfängeradresse, Ort/Datum sowie klarer Betreff (z. B. „Beschwerde über Ihren Fahrradverleih am Klopeiner See“).',
        'Höfliche, aber sachlich-bestimmte Einleitung mit Verweis auf das Inserat und Ihren Aufenthalt.',
        'Alle vier Kritikpunkte nachvollziehbar ausführen (Baustellen/Umleitung, fehlende Beratung/Hilfe, Zustand der Räder, verspätete Öffnung am Samstag).',
        'Klare Forderung (z. B. teilweise Rückerstattung oder Entschuldigung) und formelle Grußformel („Mit freundlichen Grüßen“).',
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
          topicTitle: 'Fremdsprachen lernen',
          promptIntro:
            'Sie haben im Deutschkurs über das Thema „Fremdsprachen lernen“ diskutiert. Ihre Kurskollegen haben folgende Meinungen vertreten:',
          stimulusQuotes: [
            '„Man sollte mit dem Erlernen von Fremdsprachen so früh wie möglich, vielleicht schon im Kindergarten beginnen.“',
            '„Fremdsprachen kann man nie ganz erlernen. Vielmehr geht es um einen lebenslangen Lernprozess.“',
            '„Wer Fremdsprachen spricht, lernt eine andere Kultur besser kennen und hat es auch im Berufsleben leichter.“',
          ],
          bulletPoints: [
            'Was denken Sie über das Thema „Fremdsprachen lernen“ und die genannten Meinungen?',
            'Schildern Sie Ihre eigenen Erfahrungen und begründen Sie Ihre persönliche Meinung.',
            'Wie ist die Situation in Ihrem Land?',
          ],
        },
        {
          id: 'B',
          topicTitle: 'Bücher lesen (Forum)',
          promptIntro: 'Sie haben im Internet folgenden Aufruf gelesen:',
          stimulusTitle: 'Ihre Meinung ist uns wichtig',
          stimulusQuotes: [
            'Warum lesen die Menschen immer weniger Bücher und gehen auf Hörbücher über? Stimmt es, dass die Leute durch das Internet und das Fernsehen weniger Bücher lesen? Sind Büchermuffel dumm? Stimmt es, dass Menschen, die keine Bücher lesen, bei vielen Themen nicht mitreden können? Ab sofort sind Sie herzlich dazu eingeladen, in unserem neuen Forum zum Thema „Bücher lesen“ Stellung zu nehmen.',
          ],
          bulletPoints: [
            'Was denken Sie über das Thema „Bücher lesen“ und die Fragen oben?',
            'Beschreiben Sie Ihre eigenen Erfahrungen mit Büchern.',
            'Begründen Sie Ihre persönliche Meinung.',
          ],
        },
        {
          id: 'C',
          topicTitle: 'Extremsport',
          promptIntro: 'Sie haben in verschiedenen Zeitungen folgende Schlagzeilen gelesen:',
          stimulusQuotes: [
            'Erfahrungssuche, Erlebnissucht, extreme Selbsterfahrung und gesteigertes Lebensgefühl – Extremsportarten ziehen immer mehr Menschen in ihren Bann',
            'Extremsport – nur ein Zeitvertreib für Mutige und Freizeit-Rambos?',
            'Süchtig nach dem Kick – Grenz- oder Risikosuche im Extremsport: Die leidenschaftliche Bindung an den Risikosport steigert sich zu einer Besessenheit',
          ],
          bulletPoints: [
            'Was denken Sie über das Thema „Extremsport“ und die Schlagzeilen oben?',
            'Beschreiben Sie Ihre eigenen Erfahrungen (oder Erfahrungen von Freunden und Bekannten) zum Thema.',
            'Begründen Sie Ihre persönliche Meinung.',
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
        'Sie reisen mit der Bahn in Ihre Heimatstadt und haben soeben eine Person mit dem gleichen Reiseziel kennen gelernt. Beginnen Sie ein intensiveres Gespräch.',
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
          id: 't1-img-1',
          label: 'Bild 1',
          imageUrl: '/assets/oesd-b2/test1-bild1.jpg',
          altText: 'Junge mit Hemd und Fliege schaut durch ein kleines Fernrohr bzw. Kaleidoskop',
          themeHints: ['Neugier & Kindheit', 'Perspektivenwechsel', 'Zukunftsblick & Entdecken'],
        },
        {
          id: 't1-img-2',
          label: 'Bild 2',
          imageUrl: '/assets/oesd-b2/test1-bild2.jpg',
          altText: 'Stapel aus geschlossenen und weit aufgeschlagenen Büchern',
          themeHints: ['Bildung & Wissen', 'Lesen im digitalen Zeitalter', 'Studium & lebenslanges Lernen'],
        },
        {
          id: 't1-img-3',
          label: 'Bild 3',
          imageUrl: '/assets/oesd-b2/test1-bild3.jpg',
          altText: 'Ein Schlüsselbund liegt auf mehreren Geldscheinen',
          themeHints: ['Wohnen & Eigentum', 'Finanzielle Sicherheit', 'Geld als Schlüssel zum Erfolg?'],
        },
      ],
    },
    task3: {
      title: 'Aufgabe 3 · Diskussion',
      durationLabel: 'ca. 5 Minuten',
      topicTitle: 'Heiraten',
      situation:
        'Sie und Ihr Gesprächspartner haben folgende Stellungnahmen zum Thema „Heiraten“ gelesen und sollen darüber diskutieren. Sagen Sie zuerst Ihre Meinung und fragen Sie dann Ihren Gesprächspartner nach seiner Position. Diskutieren Sie und versuchen Sie, Ihren Gesprächspartner mit Argumenten zu überzeugen.',
      opinions: [
        {
          authorLabel: 'Martin (28)',
          text: 'Meiner Ansicht nach wirkt Heiraten heute etwas überholt – am Ende geht es doch nur um ein offizielles Dokument, und ein Ring signalisiert ohnehin jedem sofort, dass man vergeben ist. Entscheidend ist für mich, dass ich mit meiner Partnerin glücklich bin und sie liebe; eine Heiratsurkunde brauche ich dafür nicht. Außerdem habe ich oft miterlebt, dass bei manchen Paaren gerade nach der Hochzeit Konflikte auftreten. Hinzu kommen die hohen Kosten einer Hochzeitsfeier, die man viel sinnvoller in gemeinsame Erlebnisse wie eine große Reise investieren könnte. Deshalb möchte ich nicht heiraten – eine Garantie für die Ewigkeit gibt es ohnehin nicht.',
        },
        {
          authorLabel: 'Christa (24)',
          text: 'Für mich hat die Ehe eine tiefe Bedeutung und ist weit mehr als eine Formalität. Man geht bewusst eine feste Verbindung ein, die man idealerweise ein Leben lang teilen möchte – auch wenn das nicht immer gelingt. Mit der Heirat zeigt man nach außen, dass man ernsthaft zusammengehört. Ich verbinde damit Werte wie Verantwortung, Verlässlichkeit und Erwachsenwerden. Außerdem wünsche ich mir eine unvergessliche Feier im Sommer im Freien mit der ganzen Familie, ein schönes Brautkleid und anschließende Flitterwochen, um diese besondere Zeit gemeinsam zu genießen.',
        },
      ],
    },
  },
};
