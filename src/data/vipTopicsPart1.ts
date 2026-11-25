import type { VipTopicData } from '../types/vip';

export const VIP_TOPICS_PART_1: VipTopicData[] = [
  // =========================================================================
  // 1. ARBEIT, BERUF, BEWERBUNG & ARBEITSWELT
  // =========================================================================
  {
    id: 'arbeit',
    order: 1,
    titleDe: 'Arbeit, Beruf, Bewerbung & Arbeitswelt',
    shortTitle: 'Arbeit & Beruf',
    subtitleDe: 'Homeoffice, Bewerbungsgespräch, Arbeitszeiten, Weiterbildung & Fachkräftemangel',
    keyVocab: [
      'die Stellenausschreibung',
      'das Vorstellungsgespräch',
      'die Vereinbarkeit von Beruf und Familie',
      'die Gleitzeit',
      'die Weiterbildung',
      'der Fachkräftemangel',
      'die Kündigungsfrist',
      'eigenverantwortlich arbeiten',
    ],
    providerFocusNote: {
      telc: 'Bei telc B1/B2 sehr häufig als formeller Brief (Bewerbung oder Beschwerde über Arbeitsbedingungen) sowie in Sprachbausteinen zu Arbeitsverträgen.',
      goethe: 'Bei Goethe B1/B2 beliebt als Forumsbeitrag (Homeoffice / 4-Tage-Woche) und als Vortrag im Modul Sprechen Teil 1.',
      oesd: 'Bei ÖSD B1/B2 typisch mit Fokus auf DACH-Arbeitsmarkt, Lehre/Ausbildung und formelle E-Mail-Kommunikation im Betrieb.',
    },
    levels: {
      B1: {
        level: 'B1',
        readingTitle: 'Flexibel arbeiten: Wie Gleitzeit den Arbeitsalltag verändert',
        readingSourceLabel: 'Prüfungstext B1 · Arbeitswelt',
        readingPassage:
          'Immer mehr mittelständische Unternehmen in Deutschland führen flexible Arbeitszeiten ein. Bei der sogenannten Gleitzeit können Mitarbeiter selbst entscheiden, ob sie morgens schon um sieben Uhr oder erst um neun Uhr im Büro anfangen. Voraussetzung ist meist eine feste Kernzeit zwischen zehn und fünfzehn Uhr, in der alle Teammitglieder erreichbar sein müssen. Laut einer aktuellen Umfrage der Industrie- und Handelskammer berichten 74 Prozent der Befragten, dass sie durch flexible Zeiten weniger Stress auf dem Arbeitsweg erleben und Familie sowie Beruf besser vereinbaren können. Allerdings weist die Personalberaterin Sabine Kröger darauf hin, dass klare Absprachen im Team nötig sind. Ohne verlässliche Übergaben könnten Kundenanfragen liegen bleiben. Deshalb testen viele Betriebe das Modell zunächst für sechs Monate und werten danach die Erfahrungen gemeinsam aus.',
        readingQuestions: [
          {
            id: 'arb-b1-r1',
            prompt: 'Was bedeutet die Kernzeit bei der Gleitzeit?',
            options: [
              'Alle Mitarbeiter müssen zwischen 10 und 15 Uhr erreichbar sein.',
              'Mitarbeiter dürfen insgesamt nur fünf Stunden am Tag arbeiten.',
              'Niemand darf vor neun Uhr morgens mit der Arbeit beginnen.',
            ],
            correctIndex: 0,
            explanation:
              'Im Text steht ausdrücklich: „Voraussetzung ist meist eine feste Kernzeit zwischen zehn und fünfzehn Uhr, in der alle Teammitglieder erreichbar sein müssen.“ Antwort A ist daher richtig.',
          },
          {
            id: 'arb-b1-r2',
            prompt: 'Welches Risiko nennt Personalberaterin Sabine Kröger?',
            options: [
              'Die Gehälter der Mitarbeiter sinken bei flexiblen Arbeitszeiten.',
              'Ohne gute Absprachen könnten Anfragen von Kunden unbearbeitet bleiben.',
              'Die meisten Beschäftigten möchten gar nicht flexibel arbeiten.',
            ],
            correctIndex: 1,
            explanation:
              'Sabine Kröger betont, dass ohne verlässliche Übergaben Kundenanfragen liegen bleiben könnten (Antwort B). Von sinkenden Gehältern oder Ablehnung steht nichts im Text.',
          },
          {
            id: 'arb-b1-r3',
            prompt: 'Wie gehen viele Firmen vor, wenn sie Gleitzeit einführen?',
            options: [
              'Sie führen das Modell sofort ohne Testphase dauerhaft ein.',
              'Sie erlauben Gleitzeit nur für Führungskräfte.',
              'Sie erproben das Modell ein halbes Jahr lang und prüfen dann die Ergebnisse.',
            ],
            correctIndex: 2,
            explanation:
              'Im letzten Satz heißt es: „Deshalb testen viele Betriebe das Modell zunächst für sechs Monate und werten danach die Erfahrungen gemeinsam aus.“ (sechs Monate = ein halbes Jahr).',
          },
        ],
        sprachbausteineIntro: 'Ergänzen Sie den kurzen Bewerbungstext grammatikalisch korrekt (B1).',
        sprachbausteine: [
          {
            id: 'arb-b1-s1',
            gapNumber: 1,
            sentenceBefore: 'Mit großem Interesse habe ich Ihre Stellenanzeige gelesen und möchte mich hiermit ',
            sentenceAfter: ' die ausgeschriebene Stelle als Kaufmann bewerben.',
            options: ['auf', 'um', 'für'],
            correctIndex: 1,
            explanation:
              'Das reflexive Verb „sich bewerben“ steht im Standarddeutschen fest mit „um + Akkusativ“ (sich um eine Stelle bewerben).',
          },
          {
            id: 'arb-b1-s2',
            gapNumber: 2,
            sentenceBefore: 'In den letzten drei Jahren habe ich in einem internationalen Team gearbeitet, ',
            sentenceAfter: ' ich viel Erfahrung im Kundenkontakt sammeln konnte.',
            options: ['sodass', 'obwohl', 'trotzdem'],
            correctIndex: 0,
            explanation:
              '„sodass“ drückt eine logische Folge (Konsekutivsatz) aus. „obwohl“ (Gegensatz) und „trotzdem“ (Hauptsatzadverb) passen grammatikalisch und inhaltlich nicht.',
          },
          {
            id: 'arb-b1-s3',
            gapNumber: 3,
            sentenceBefore: 'Über eine Einladung zu einem persönlichen Gespräch ',
            sentenceAfter: ' ich mich sehr freuen.',
            options: ['werde', 'würde', 'habe'],
            correctIndex: 1,
            explanation:
              'In höflichen Schlussformeln von Bewerbungen verwendet man den Konjunktiv II: „Ich würde mich sehr freuen.“',
          },
        ],
        writing: {
          taskType: 'Halbformelle / Formelle E-Mail (B1)',
          title: 'Bewerbung um ein Praktikum im Betrieb',
          situation:
            'Sie suchen ein vierwöchiges Praktikum in einem deutschen Unternehmen, um Berufserfahrung zu sammeln. Schreiben Sie eine formelle E-Mail an die Personalabteilung (Frau Weber).',
          points: [
            'Grund Ihres Schreibens und gewünschter Zeitraum',
            'Ihre bisherigen Kenntnisse und Erfahrungen',
            'Warum Sie genau in dieser Firma arbeiten möchten',
            'Bitte um ein kurzes Gespräch und Rückmeldung',
          ],
          minWords: 90,
          maxWords: 150,
          structureOutline: [
            { step: '1. Anrede', detail: 'Sehr geehrte Frau Weber,' },
            { step: '2. Einleitung', detail: 'Anlass nennen: Bewerbung um ein Praktikum + konkreter Zeitraum.' },
            { step: '3. Hauptteil (Qualifikation)', detail: 'Ausbildung/Sprachkenntnisse + Motivation für das Unternehmen.' },
            { step: '4. Schluss & Gruß', detail: 'Höfliche Bitte um ein Gespräch + Mit freundlichen Grüßen.' },
          ],
          redemittel: [
            'Sehr geehrte Frau',
            'hiermit möchte ich mich um',
            'Ich verfüge über',
            'Besonders interessant finde ich',
            'Über eine Einladung',
            'Mit freundlichen Grüßen',
          ],
          requiredKeywords: ['praktikum', 'erfahrung', 'zeitraum', 'gespräch', 'firma'],
          modelSolution:
            'Sehr geehrte Frau Weber,\n\nmit großem Interesse habe ich auf Ihrer Website gelesen, dass Ihr Unternehmen regelmäßig Praktikanten aufnimmt. Hiermit möchte ich mich um ein vierwöchiges Praktikum im kommenden Monat bewerben.\n\nIch habe bereits eine kaufmännische Ausbildung in meinem Heimatland abgeschlossen und lerne derzeit intensiv Deutsch auf dem Niveau B1. Besonders interessant finde ich Ihre internationale Arbeitsweise, da ich meine Sprachkenntnisse und meine Organisationserfahrung gern praktisch einsetzen möchte.\n\nÜber eine Einladung zu einem persönlichen Vorstellungsgespräch würde ich mich sehr freuen. Vielen Dank im Voraus für Ihre Rückmeldung.\n\nMit freundlichen Grüßen\nKarim Benali',
        },
        speaking: {
          teil1: {
            title: 'Vortrag: Sollten alle Büromitarbeiter im Homeoffice arbeiten dürfen?',
            prompt: 'Halten Sie einen kurzen Vortrag (ca. 3 Minuten) über Vor- und Nachteile von Homeoffice, eigene Erfahrungen und die Situation in Ihrem Heimatland.',
            structure: [
              'Einleitung: Thema vorstellen und Struktur nennen',
              'Persönliche Erfahrungen oder Beispiele aus dem Bekanntenkreis',
              'Situation im Heimatland im Vergleich zu Deutschland',
              'Vor- und Nachteile abwägen + eigenes Fazit',
            ],
            samplePresentation:
              'Heute möchte ich über das Thema „Homeoffice“ sprechen. Zuerst berichte ich über meine eigenen Erfahrungen, danach über die Situation in meinem Heimatland und schließlich nenne ich Vor- und Nachteile. Viele meiner Freunde arbeiten zweimal pro Woche von zu Hause. Ein großer Vorteil ist, dass man keine Zeit im Verkehr verliert und ruhiger arbeiten kann. Ein Nachteil ist jedoch, dass der persönliche Kontakt zu den Kollegen fehlt. Meiner Meinung nach ist ein gemischtes Modell am besten.',
            examinerTip: 'Verwenden Sie klare Übergänge („Zuerst…“, „Einerseits… andererseits…“, „Zusammenfassend lässt sich sagen…“).',
          },
          teil2: {
            title: 'Diskussion: Ist ein hohes Gehalt wichtiger als ein gutes Arbeitsklima?',
            statement: '„Ein gutes Team und freundliche Kollegen sind wichtiger als das Gehalt.“',
            proArguments: [
              'Man verbringt rund acht Stunden täglich mit Kollegen – ein gutes Klima schützt vor Stress.',
              'In einem motivierten Team lernt man schneller und bleibt länger im Betrieb.',
              'Gesundheit und Lebensfreude lassen sich nicht allein mit Geld ersetzen.',
            ],
            contraArguments: [
              'In Großstädten sind Mieten und Lebenshaltungskosten sehr hoch.',
              'Ein faires Gehalt ist auch ein Zeichen für Wertschätzung der eigenen Leistung.',
              'Wer eine Familie unterstützt, braucht finanzielle Sicherheit.',
            ],
            redemittel: [
              'Ich bin der Ansicht, dass …',
              'Da stimme ich dir teilweise zu, aber …',
              'Ein wichtiges Argument dafür ist …',
              'Auf der anderen Seite muss man bedenken, dass …',
            ],
            examinerTip: 'Gehen Sie aktiv auf das Argument Ihres Partners ein, statt nur auswendig gelernte Sätze aufzusagen.',
          },
          teil3: {
            title: 'Gemeinsam etwas planen: Abschiedsfeier für eine Kollegin',
            scenario: 'Ihre beliebte Kollegin Frau Klein verlässt nach zehn Jahren die Firma. Planen Sie gemeinsam eine kleine Abschiedsfeier.',
            planningPoints: ['Wann und wo findet die Feier statt?', 'Welches Geschenk kaufen wir?', 'Wer organisiert Essen und Getränke?', 'Wie laden wir alle Kollegen ein?'],
            dialogueTemplate: [
              { speaker: 'Kandidat A', line: 'Hallo! Wir müssen ja die Abschiedsfeier für Frau Klein planen. Hast du schon eine Idee, wann wir sie machen könnten?' },
              { speaker: 'Kandidat B', line: 'Ich schlage nächsten Freitag um 15 Uhr im großen Besprechungsraum vor, dann haben fast alle Zeit.' },
              { speaker: 'Kandidat A', line: 'Super Idee! Und was schenken wir ihr? Vielleicht einen Gutschein für eine Buchhandlung und Blumen?' },
              { speaker: 'Kandidat B', line: 'Das passt perfekt, denn sie liest sehr gern. Ich sammle das Geld im Team ein und kaufe den Gutschein.' },
              { speaker: 'Kandidat A', line: 'Perfekt, dann kümmere ich mich um Kaffee, Kuchen und die Einladungs-E-Mail an alle Abteilungen.' },
            ],
            examinerTip: 'Einigen Sie sich bei jedem Punkt sichtbar und fassen Sie am Ende kurz zusammen, wer was übernimmt.',
          },
        },
        listening: {
          title: 'Radiointerview: Quereinstieg in Pflege und Handwerk',
          context: 'Sie hören ein kurzes Radiointerview mit einem Berufsberater der Agentur für Arbeit.',
          durationHint: 'ca. 1:15 Min. · Deutsch (de-DE)',
          transcript:
            'Moderatorin: Guten Morgen, Herr Brandt! Viele Menschen überlegen heute, noch einmal einen neuen Beruf zu lernen. Wo sind die Chancen aktuell am größten? Herr Brandt: Guten Morgen! Besonders gute Möglichkeiten gibt es in der Krankenpflege, in der Kinderbetreuung und im modernen Handwerk, zum Beispiel bei Solartechnik. Moderatorin: Braucht man dafür immer ein Studium? Herr Brandt: Nein, überhaupt nicht. Oft reicht eine anerkannte duale Ausbildung oder eine gezielte Weiterbildung von zwölf bis achtzehn Monaten. Wichtig sind gute Deutschkenntnisse auf mindestens B1- oder B2-Niveau sowie Zuverlässigkeit. Moderatorin: Wer bezahlt eine solche Weiterbildung? Herr Brandt: Wenn jemand arbeitssuchend gemeldet ist, übernimmt häufig die Agentur für Arbeit die Kosten über einen Bildungsgutschein. Ich empfehle jedem, frühzeitig einen kostenlosen Beratungstermin zu vereinbaren.',
          questions: [
            {
              id: 'arb-b1-h1',
              prompt: 'In welchen Bereichen sieht Herr Brandt besonders gute Chancen?',
              options: [
                'Nur in der Bankenbranche und im Journalismus.',
                'In der Pflege, der Kinderbetreuung und im modernen Handwerk.',
                'Ausschließlich an Universitäten.',
              ],
              correctIndex: 1,
              explanation:
                'Herr Brandt nennt ausdrücklich Krankenpflege, Kinderbetreuung und modernes Handwerk (z. B. Solartechnik).',
            },
            {
              id: 'arb-b1-h2',
              prompt: 'Wie können Weiterbildungen laut dem Berufsberater finanziert werden?',
              options: [
                'Über einen Bildungsgutschein der Agentur für Arbeit.',
                'Teilnehmer müssen immer alles privat im Voraus bezahlen.',
                'Nur über einen Bankkredit.',
              ],
              correctIndex: 0,
              explanation:
                'Er erklärt: „übernimmt häufig die Agentur für Arbeit die Kosten über einen Bildungsgutschein.“',
            },
          ],
        },
      },
      B2: {
        level: 'B2',
        readingTitle: 'Vier-Tage-Woche im Praxistest: Produktivitätsschub oder Personalengpass?',
        readingSourceLabel: 'Prüfungstext B2 · Arbeitsmarkt & Wirtschaft',
        readingPassage:
          'Im Rahmen eines bundesweiten Pilotprojekts haben 45 Unternehmen verschiedener Branchen sechs Monate lang die Vier-Tage-Woche bei vollem Lohnausgleich erprobt. Ziel der wissenschaftlichen Begleitstudie war es zu prüfen, ob sich Arbeitszeitverkürzungen ohne Produktivitätsverluste umsetzen lassen. Die nun veröffentlichten Ergebnisse zeichnen ein differenziertes Bild: In wissensintensiven Dienstleistungsunternehmen sowie IT-Agenturen blieben Umsatz und Projektqualität stabil, da überflüssige Besprechungen konsequent gestrichen und Arbeitsprozesse digitalisiert wurden. Zudem sank die Zahl der krankheitsbedingten Fehltage um fast ein Fünftel, während sich die Zahl qualifizierter Bewerbungen deutlich erhöhte. Ganz anders stellte sich die Lage jedoch in Schichtbetrieben, im Einzelhandel und in Pflegeeinrichtungen dar. Dort ist die Anwesenheit vor Ort unabdingbar, sodass eine verkürzte Wochenarbeitszeit nur durch Neueinstellungen auszugleichen wäre – angesichts des akuten Fachkräftemangels eine kaum lösbare Hürde. Arbeitsmarktforscher plädieren daher gegen pauschale gesetzliche Vorgaben und empfehlen branchenspezifische Modelle.',
        readingQuestions: [
          {
            id: 'arb-b2-r1',
            prompt: 'Warum blieb die Produktivität in IT- und Dienstleistungsfirmen trotz kürzerer Arbeitszeit stabil?',
            options: [
              'Weil die Mitarbeiter heimlich am Wochenende weiterarbeiteten.',
              'Weil unnötige Meetings abgeschafft und Abläufe effizienter digitalisiert wurden.',
              'Weil die Gehälter um zwanzig Prozent gekürzt wurden.',
            ],
            correctIndex: 1,
            explanation:
              'Im Text heißt es: „da überflüssige Besprechungen konsequent gestrichen und Arbeitsprozesse digitalisiert wurden.“ Zudem erfolgte der Test „bei vollem Lohnausgleich“.',
          },
          {
            id: 'arb-b2-r2',
            prompt: 'Welche Schwierigkeit trat in Pflegeeinrichtungen und im Einzelhandel auf?',
            options: [
              'Die Beschäftigten wollten nicht auf einen freien Tag verzichten.',
              'Die Kunden akzeptierten keine digitalen Rechnungen.',
              'Wegen der erforderlichen Präsenz bräuchte man zusätzliches Personal, das kaum zu finden ist.',
            ],
            correctIndex: 2,
            explanation:
              'Der Text erklärt, dass Präsenz vor Ort unabdingbar ist und Neueinstellungen wegen des akuten Fachkräftemangels kaum möglich sind.',
          },
          {
            id: 'arb-b2-r3',
            prompt: 'Welche Schlussfolgerung ziehen die Arbeitsmarktforscher?',
            options: [
              'Die Vier-Tage-Woche sollte gesetzlich für alle Betriebe vorgeschrieben werden.',
              'Es sollten flexible, an die jeweilige Branche angepasste Lösungen bevorzugt werden.',
              'Das Pilotprojekt sei vollständig gescheitert und müsse abgebrochen werden.',
            ],
            correctIndex: 1,
            explanation:
              'Am Textende steht: „plädieren daher gegen pauschale gesetzliche Vorgaben und empfehlen branchenspezifische Modelle.“',
          },
        ],
        sprachbausteineIntro: 'Wählen Sie die stilistisch und grammatikalisch passende B2-Ergänzung.',
        sprachbausteine: [
          {
            id: 'arb-b2-s1',
            gapNumber: 1,
            sentenceBefore: 'Angesichts ',
            sentenceAfter: ' Fachkräftemangels investieren viele Kliniken gezielt in Sprachkurse.',
            options: ['des zunehmenden', 'dem zunehmenden', 'den zunehmenden'],
            correctIndex: 0,
            explanation:
              'Die Präposition „angesichts“ verlangt den Genitiv: „angesichts des zunehmenden Fachkräftemangels“.',
          },
          {
            id: 'arb-b2-s2',
            gapNumber: 2,
            sentenceBefore: 'Die neue Arbeitszeitregelung trägt maßgeblich ',
            sentenceAfter: ' bei, die Mitarbeiterzufriedenheit nachhaltig zu steigern.',
            options: ['darüber', 'dazu', 'daran'],
            correctIndex: 1,
            explanation:
              'Die feste Verbverbindung lautet „beitragen zu + Dativ“, mit folgendem Infinitivsatz steht das Korrelat „dazu“.',
          },
          {
            id: 'arb-b2-s3',
            gapNumber: 3,
            sentenceBefore: 'Je klarer die Aufgaben verteilt werden, ',
            sentenceAfter: ' reibungsloser verläuft die Zusammenarbeit im Team.',
            options: ['umso', 'als', 'sondern'],
            correctIndex: 0,
            explanation:
              'Die zweiteilige Konjunktion für proportionale Vergleiche lautet „je + Komparativ …, desto/umso + Komparativ …“.',
          },
        ],
        writing: {
          taskType: 'Formelle Beschwerde / Stellungnahme (telc & Goethe B2)',
          title: 'Beschwerde über nicht eingehaltene Bedingungen bei einer beruflichen Weiterbildung',
          situation:
            'Sie haben einen kostenpflichtigen B2-Berufssprachkurs mit Bewerbungstraining gebucht. Leider fielen mehrere Termine aus, die Gruppengröße war doppelt so hoch wie versprochen und das Einzelcoaching fand nie statt. Schreiben Sie eine formelle Beschwerde an die Kursleitung.',
          points: [
            'Schildern Sie konkret, welche Versprechen nicht eingehalten wurden',
            'Erklären Sie, welche Folgen das für Ihre Prüfungsvorbereitung hat',
            'Fordern Sie eine angemessene Lösung (Nachholtermine oder teilweise Rückerstattung)',
            'Setzen Sie eine sachliche Frist für die Antwort',
          ],
          minWords: 150,
          maxWords: 220,
          structureOutline: [
            { step: '1. Betreff & Anrede', detail: 'Sachlicher Betreff + Sehr geehrte Damen und Herren,' },
            { step: '2. Einleitung & Anlass', detail: 'Kursnummer/Zeitraum nennen und Enttäuschung höflich, aber bestimmt ausdrücken.' },
            { step: '3. Mängeldarstellung', detail: 'Ausgefallene Termine, überfüllte Gruppe, fehlendes Coaching mit klaren Konnektoren.' },
            { step: '4. Forderung & Frist', detail: 'Konkreter Lösungsvorschlag, Rückmeldefrist (14 Tage) und formeller Schluss.' },
          ],
          redemittel: [
            'Sehr geehrte Damen und Herren',
            'hiermit möchte ich mich über',
            'Entgegen Ihrer schriftlichen Zusicherung',
            'Aus diesem Grund fordere ich',
            'Ich bitte Sie um eine schriftliche Rückmeldung bis zum',
            'Mit freundlichen Grüßen',
          ],
          requiredKeywords: ['beschwerde', 'kurs', 'coaching', 'rückerstattung', 'rückmeldung'],
          modelSolution:
            'Betreff: Beschwerde über den Berufssprachkurs „Deutsch im Beruf B2“ (Kursnummer 408)\n\nSehr geehrte Damen und Herren,\n\nhiermit möchte ich mich über die Durchführung des oben genannten Kurses beschweren, an dem ich seit dem 1. März teilnehme. Leider entspricht das Angebot in mehreren Punkten nicht der vertraglichen Leistungsbeschreibung.\n\nEntgegen Ihrer schriftlichen Zusicherung von maximal zwölf Teilnehmenden sitzen derzeit 24 Personen im Kursraum, wodurch intensives Sprechtraining kaum möglich ist. Darüber hinaus fielen bereits vier Unterrichtstage ersatzlos aus, und das im Preis enthaltene individuelle Bewerbungscoaching hat bislang nicht stattgefunden. Da meine offizielle B2-Prüfung bereits in wenigen Wochen ansteht, gefährden diese Mängel meinen Prüfungserfolg erheblich.\n\nAus diesem Grund fordere ich Sie auf, die ausgefallenen Stunden zeitnah nachzuholen und das Einzelcoaching spätestens nächste Woche zu ermöglichen. Sollte dies nicht realisierbar sein, erwarte ich eine anteilige Rückerstattung der Kursgebühren in Höhe von 30 Prozent.\n\nIch bitte Sie um eine schriftliche Rückmeldung bis zum 18. des Monats.\n\nMit freundlichen Grüßen\nNadia Mansouri',
        },
        speaking: {
          teil1: {
            title: 'Präsentation B2: Lebenslanges Lernen und Weiterbildung im Beruf',
            prompt: 'Stellen Sie das Thema strukturiert vor, nennen Sie mindestens zwei konkrete Formen der Weiterbildung, wägen Sie Chancen und Belastungen ab und geben Sie eine begründete Empfehlung.',
            structure: [
              'Aufhänger & Relevanz (Digitalisierung verändert Berufsbilder)',
              'Formen: Betriebliche Schulungen vs. berufsbegleitende Online-Kurse',
              'Vorteile (Aufstiegschancen, Jobsicherheit) & Nachteile (Zeitdruck, Kosten)',
              'Persönliche Einschätzung & Appell an Arbeitgeber',
            ],
            samplePresentation:
              'In meiner Präsentation befasse ich mich mit der Frage, wie lebenslanges Lernen heute erfolgreich gestaltet werden kann. Durch den raschen technologischen Wandel reicht eine einmal abgeschlossene Ausbildung oft nicht mehr aus. Besonders wirksam sind berufsbegleitende Zertifikatskurse sowie interne Praxisworkshops. Während erstere hohe zeitliche Flexibilität bieten, fördern Workshops den direkten Austausch im Team. Ein zentraler Nachteil ist jedoch die Doppelbelastung neben Beruf und Familie. Daher sollten Arbeitgeber Weiterbildungen nicht nur finanziell unterstützen, sondern auch bezahlte Lernzeit gewähren.',
            examinerTip: 'Nutzen Sie auf B2-Niveau Nominalisierungen und gehobene Konnektoren („demgegenüber“, „infolgedessen“, „vorausgesetzt, dass“).',
          },
          teil2: {
            title: 'Diskussion B2: Sollte KI im Bewerbungsverfahren über Kandidaten entscheiden?',
            statement: '„Automatisierte KI-Systeme prüfen Bewerbungen objektiver als Menschen.“',
            proArguments: [
              'Große Mengen an Lebensläufen werden deutlich schneller vorausgewählt.',
              'Unbewusste menschliche Vorurteile aufgrund von Namen oder Fotos können reduziert werden.',
              'Klare Qualifikationskriterien werden einheitlich geprüft.',
            ],
            contraArguments: [
              'Ungewöhnliche Lebensläufe oder Quereinsteiger werden von Algorithmen oft pauschal aussortiert.',
              'Trainingsdaten können historische Diskriminierung unbemerkt fortsetzen.',
              'Persönlichkeit, Motivation und Teamfähigkeit lassen sich nur im menschlichen Gespräch beurteilen.',
            ],
            redemittel: [
              'Zwar lässt sich nicht bestreiten, dass …, jedoch …',
              'Dem möchte ich entgegenhalten, dass …',
              'Entscheidend ist aus meiner Sicht die Frage, ob …',
              'Können wir uns darauf verständigen, dass …?',
            ],
            examinerTip: 'Zeigen Sie differenzierte Argumentation: Erst das Gegenargument anerkennen („Zwar…“), dann den eigenen Schwerpunkt setzen.',
          },
          teil3: {
            title: 'Problemlösung & Planung: Einführung eines Mentoring-Programms für neue Mitarbeitende',
            scenario: 'In Ihrer Firma kündigen viele neue internationale Fachkräfte schon in der Probezeit. Entwickeln Sie gemeinsam ein praxisnahes Einarbeitungs- und Mentoring-Konzept.',
            planningPoints: ['Rolle der Mentoren (Patensystem)', 'Sprachliche Unterstützung im Arbeitsalltag', 'Regelmäßige Feedbackgespräche', 'Budget und Zeitausgleich für Mentoren'],
            dialogueTemplate: [
              { speaker: 'Kandidat A', line: 'Die hohe Fluktuation in der Probezeit ist ein ernstes Problem. Mein erster Vorschlag wäre, jedem neuen Kollegen eine feste Bezugsperson zur Seite zu stellen.' },
              { speaker: 'Kandidat B', line: 'Das halte ich für sehr sinnvoll. Allerdings müssten die Mentoren dafür wöchentlich zwei Stunden von ihren regulären Aufgaben freigestellt werden, sonst entsteht Überlastung.' },
              { speaker: 'Kandidat A', line: 'Da hast du absolut recht. Außerdem könnten wir ein kurzes Fachglossar mit den wichtigsten Begriffen unseres Betriebs zusammenstellen.' },
              { speaker: 'Kandidat B', line: 'Ausgezeichnet! Wenn wir zusätzlich nach vier und zwölf Wochen strukturierte Feedbackgespräche einplanen, erkennen wir Schwierigkeiten frühzeitig.' },
            ],
            examinerTip: 'Auf B2 wird kooperative Problemlösung bewertet: greifen Sie Vorschläge konstruktiv auf und verfeinern Sie sie mit konkreten Bedingungen.',
          },
        },
        listening: {
          title: 'Podiumsdiskussion: Anerkennung ausländischer Berufsabschlüsse',
          context: 'Sie hören einen Auszug aus einer Fachsendung zum Thema Fachkräftezuwanderung und Berufsanerkennung in Deutschland.',
          durationHint: 'ca. 1:25 Min. · Deutsch (de-DE)',
          transcript:
            'Moderator: Frau Dr. Seidel, viele gut ausgebildete Fachkräfte aus dem Ausland berichten, dass die Anerkennung ihrer Zeugnisse oft Monate dauert. Was muss sich ändern? Dr. Seidel: Tatsächlich verlieren wir wertvolle Zeit, weil jedes Bundesland eigene Zuständigkeiten hat und viele Unterlagen noch in Papierform geprüft werden. Ein wichtiger Fortschritt ist jedoch die sogenannte Anerkennungspartnerschaft: Fachkräfte können bereits in Deutschland arbeiten und parallel fehlende theoretische Module nachholen. Moderator: Reicht das für den Pflegesektor aus? Dr. Seidel: Es ist ein guter Anfang, aber die Betriebe brauchen zusätzlich verbindliche Sprachbegleitung am Arbeitsplatz. Wer acht Stunden im Schichtdienst arbeitet, schafft es kaum, abends noch allein B2-Fachsprache zu lernen. Deshalb fördern erfolgreiche Kliniken den Deutschunterricht direkt während der Arbeitszeit.',
          questions: [
            {
              id: 'arb-b2-h1',
              prompt: 'Was kritisiert Frau Dr. Seidel am bisherigen Anerkennungsverfahren?',
              options: [
                'Dass ausländische Fachkräfte überhaupt keine Zeugnisse einreichen dürfen.',
                'Dass unterschiedliche Zuständigkeiten der Bundesländer und Papierprozesse zu langen Wartezeiten führen.',
                'Dass die Anerkennung nur online in englischer Sprache stattfindet.',
              ],
              correctIndex: 1,
              explanation:
                'Sie benennt die unterschiedlichen Zuständigkeiten der Bundesländer und die Prüfung in Papierform als Ursache für den Zeitverlust.',
            },
            {
              id: 'arb-b2-h2',
              prompt: 'Warum bieten erfolgreiche Kliniken laut Dr. Seidel Sprachunterricht während der Arbeitszeit an?',
              options: [
                'Weil Mitarbeitende im Schichtdienst abends kaum noch Kapazität haben, allein Fachsprache zu lernen.',
                'Weil Sprachschulen abends gesetzlich geschlossen sind.',
                'Weil der Unterricht dadurch kostenlos für die Krankenkassen ist.',
              ],
              correctIndex: 0,
              explanation:
                'Dr. Seidel erklärt wörtlich, dass Beschäftigte nach acht Stunden Schichtdienst es kaum schaffen, abends noch allein B2-Fachsprache zu lernen.',
            },
          ],
        },
      },
    },
  },

  // =========================================================================
  // 2. GESUNDHEIT, MEDIZIN, PFLEGE & ERNÄHRUNG
  // =========================================================================
  {
    id: 'gesundheit',
    order: 2,
    titleDe: 'Gesundheit, Medizin, Pflege & Ernährung',
    shortTitle: 'Gesundheit & Pflege',
    subtitleDe: 'Arztbesuch, gesunde Ernährung, Prävention, Stressabbau & Gesundheitswesen',
    keyVocab: [
      'die Vorsorgeuntersuchung',
      'die ausgewogene Ernährung',
      'das Gesundheitswesen',
      'der Bewegungsmangel',
      'die Krankenversicherung',
      'die Pflegefachkraft',
      'Stress abbauen',
      'die Nebenwirkung',
    ],
    providerFocusNote: {
      telc: 'Klassisches Kernthema in telc B1/B2 (insbesondere Pflege, Prävention, Sport im Alltag und Terminabsagen beim Arzt).',
      goethe: 'Sehr häufig im Modul Schreiben (Forumsbeitrag zu Fast Food / Zuckersteuer / Fitness-Apps) und Sprechen Teil 1.',
      oesd: 'Regelmäßig in Hör- und Lesetexten zu gesunder Ernährung, Hausarztversorgung und mentaler Gesundheit.',
    },
    levels: {
      B1: {
        level: 'B1',
        readingTitle: 'Kleine Schritte im Alltag: Warum 30 Minuten Bewegung so viel bewirken',
        readingSourceLabel: 'Prüfungstext B1 · Gesundheit & Prävention',
        readingPassage:
          'Viele Menschen glauben, dass man jeden Tag eine Stunde im Fitnessstudio trainieren muss, um gesund zu bleiben. Sportmediziner widersprechen diesem Mythos jedoch deutlich. Bereits dreißig Minuten zügiges Gehen an fünf Tagen pro Woche senken das Risiko für Herz-Kreislauf-Erkrankungen spürbar und verbessern die Schlafqualität. Entscheidend ist nicht die sportliche Höchstleistung, sondern die Regelmäßigkeit. Wer viel im Büro sitzt, kann einfache Gewohnheiten einbauen: die Treppe statt des Aufzugs nehmen, eine Haltestelle früher aus dem Bus aussteigen oder in der Mittagspause eine kurze Runde im Park drehen. Gleichzeitig warnen Ernährungsberater davor, Bewegung als Ausrede für ungesundes Essen zu nutzen. Frisches Gemüse, ausreichend Wasser und wenig Zucker bleiben ebenso wichtig wie körperliche Aktivität.',
        readingQuestions: [
          {
            id: 'ges-b1-r1',
            prompt: 'Was sagen Sportmediziner über das tägliche Training im Fitnessstudio?',
            options: [
              'Man braucht kein tägliches Fitnessstudio; regelmäßige Alltagsbewegung reicht oft schon aus.',
              'Nur intensives Krafttraining schützt das Herz.',
              'Spazierengehen hat keinen Einfluss auf den Schlaf.',
            ],
            correctIndex: 0,
            explanation:
              'Im Text heißt es, Sportmediziner widersprechen dem Mythos vom täglichen Fitnessstudio; bereits 30 Minuten zügiges Gehen senken das Risiko und verbessern den Schlaf.',
          },
          {
            id: 'ges-b1-r2',
            prompt: 'Wovor warnen Ernährungsberater im letzten Abschnitt?',
            options: [
              'Dass man in der Mittagspause nicht spazieren gehen sollte.',
              'Dass man wegen der Bewegung auf eine gesunde Ernährung verzichtet.',
              'Dass zu viel Wasser schädlich ist.',
            ],
            correctIndex: 1,
            explanation:
              'Sie warnen davor, „Bewegung als Ausrede für ungesundes Essen zu nutzen“.',
          },
        ],
        sprachbausteineIntro: 'Ergänzen Sie die Nachricht an eine Arztpraxis korrekt (B1).',
        sprachbausteine: [
          {
            id: 'ges-b1-s1',
            gapNumber: 1,
            sentenceBefore: 'Leider muss ich meinen Termin am Donnerstag absagen, ',
            sentenceAfter: ' ich beruflich kurzfristig verreisen muss.',
            options: ['weil', 'denn', 'deshalb'],
            correctIndex: 0,
            explanation:
              'Das Verb „muss“ steht am Satzende (Nebensatz). Deshalb ist die Subjunktion „weil“ richtig („denn“ und „deshalb“ stehen im Hauptsatz).',
          },
          {
            id: 'ges-b1-s2',
            gapNumber: 2,
            sentenceBefore: 'Wäre es möglich, den Termin auf die nächste Woche ',
            sentenceAfter: '?',
            options: ['verschieben', 'zu verschieben', 'verschoben'],
            correctIndex: 1,
            explanation:
              'Nach „Wäre es möglich, …“ folgt ein Infinitivsatz mit „zu“: „zu verschieben“.',
          },
          {
            id: 'ges-b1-s3',
            gapNumber: 3,
            sentenceBefore: 'Seit einer Woche leide ich ',
            sentenceAfter: ' starken Rückenschmerzen.',
            options: ['an', 'unter', 'von'],
            correctIndex: 1,
            explanation:
              'Bei Schmerzen oder Beschwerden verwendet man „leiden unter + Dativ“ („unter starken Rückenschmerzen leiden“).',
          },
        ],
        writing: {
          taskType: 'Persönliche / Halbformelle E-Mail (B1)',
          title: 'Ratschläge an einen Freund mit viel Stress und Schlafproblemen',
          situation:
            'Ihr Freund Lukas arbeitet sehr viel, isst oft Fast Food und schläft schlecht. Er bittet Sie um Tipps für einen gesünderen Alltag.',
          points: [
            'Zeigen Sie Verständnis für seine Situation',
            'Geben Sie zwei konkrete Tipps zu Ernährung und Bewegung',
            'Berichten Sie, was Ihnen selbst gegen Stress hilft',
            'Schlagen Sie vor, am Wochenende gemeinsam etwas Entspannendes zu unternehmen',
          ],
          minWords: 85,
          maxWords: 145,
          structureOutline: [
            { step: '1. Anrede & Einstieg', detail: 'Lieber Lukas, danke für deine Nachricht – ich verstehe gut, wie anstrengend das ist.' },
            { step: '2. Konkrete Tipps', detail: 'Kleine Mahlzeiten vorkochen, abends kein Handy, 20 Min. Spaziergang.' },
            { step: '3. Eigene Erfahrung', detail: 'Was dir selbst nach einem langen Arbeitstag hilft.' },
            { step: '4. Vorschlag & Gruß', detail: 'Gemeinsamer Spaziergang oder Radtour am Sonntag + Liebe Grüße.' },
          ],
          redemittel: [
            'Lieber Lukas',
            'Es tut mir leid zu hören, dass',
            'An deiner Stelle würde ich',
            'Mir persönlich hilft es sehr',
            'Wie wäre es, wenn wir',
            'Liebe Grüße',
          ],
          requiredKeywords: ['stress', 'schlaf', 'ernährung', 'bewegung', 'wochenende'],
          modelSolution:
            'Lieber Lukas,\n\nes tut mir wirklich leid zu hören, dass du in letzter Zeit so viel Stress hast und schlecht schläfst. Ich kenne dieses Gefühl gut, wenn man im Beruf unter Druck steht.\n\nAn deiner Stelle würde ich zunächst kleine Dinge ändern: Koche dir abends einfach etwas Frisches für den nächsten Tag vor, statt Fast Food zu essen, und schalte das Handy eine Stunde vor dem Schlafen aus. Mir persönlich hilft es sehr, nach der Arbeit eine halbe Stunde im Park spazieren zu gehen. Danach kann ich viel besser abschalten und ruhiger schlafen.\n\nWie wäre es, wenn wir am kommenden Sonntag zusammen eine entspannte Fahrradtour machen und anschließend gesund kochen? Schreib mir gern, ob du Zeit hast!\n\nLiebe Grüße\nSamir',
        },
        speaking: {
          teil1: {
            title: 'Vortrag B1: Gesunde Ernährung im stressigen Alltag',
            prompt: 'Sprechen Sie über Essgewohnheiten heute, Fast Food vs. selbst kochen, Ihre persönlichen Erfahrungen und Ihre Meinung.',
            structure: ['Einleitung', 'Eigene Essgewohnheiten', 'Situation im Heimatland', 'Vor- und Nachteile von Fast Food & Fazit'],
            samplePresentation:
              'Heute spreche ich über gesunde Ernährung im Alltag. Wenn ich lange arbeite, bin ich oft müde und habe wenig Lust zu kochen. Trotzdem versuche ich, dreimal pro Woche frisches Gemüse zuzubereiten. In meinem Heimatland kochen Familien meistens gemeinsam mit frischen Zutaten, aber bei jungen Menschen wird Fast Food immer beliebter. Fast Food spart zwar Zeit, enthält jedoch viel Fett und Zucker. Deshalb finde ich, dass man zumindest unter der Woche bewusst und ausgewogen essen sollte.',
            examinerTip: 'Nennen Sie konkrete Lebensmittel und Alltagsbeispiele – das macht Ihren Vortrag lebendig und authentisch.',
          },
          teil2: {
            title: 'Diskussion B1: Braucht man Fitness-Apps und Smartwatches für die Gesundheit?',
            statement: '„Gesundheits-Apps motivieren Menschen, sich mehr zu bewegen.“',
            proArguments: ['Schrittzähler motivieren durch klare Tagesziele.', 'Man erkennt ungesunde Schlafmuster schneller.'],
            contraArguments: ['Ständiges Messen kann zusätzlichen Druck auslösen.', 'Sensible Gesundheitsdaten sind oft nicht sicher geschützt.'],
            redemittel: ['Einerseits motivieren Apps, andererseits …', 'Meiner Erfahrung nach …', 'Ich sehe das etwas kritischer, weil …'],
            examinerTip: 'Stellen Sie Ihrem Gesprächspartner mindestens eine direkte Rückfrage („Nutzt du selbst solche Apps?“).',
          },
          teil3: {
            title: 'Gemeinsam planen: Gesundheitstag in der Sprachschule',
            scenario: 'Ihre Sprachschule möchte einen „Tag der Gesundheit“ organisieren. Planen Sie das Programm gemeinsam.',
            planningPoints: ['Sportliche Aktivität', 'Gesundes Buffet', 'Vortrag oder Workshop', 'Zeitplan und Raum'],
            dialogueTemplate: [
              { speaker: 'Kandidat A', line: 'Für unseren Gesundheitstag schlage ich vor, dass wir morgens mit einer halben Stunde leichtem Yoga im Hof starten.' },
              { speaker: 'Kandidat B', line: 'Gute Idee! Wer nicht mitmachen möchte, könnte stattdessen an einem kurzen Vortrag über Stressabbau teilnehmen.' },
              { speaker: 'Kandidat A', line: 'Und mittags bereiten alle Kurse zusammen ein gesundes Buffet mit Salaten, Obst und Vollkornbrot vor.' },
              { speaker: 'Kandidat B', line: 'Abgemacht! Ich frage die Schulleitung wegen der Räume, und du gestaltest das Plakat für die Anmeldung.' },
            ],
            examinerTip: 'Wechseln Sie zwischen Vorschlägen („Wir könnten…“), Zustimmung und sanften Alternativen.',
          },
        },
        listening: {
          title: 'Durchsage & Information: Hausärztlicher Notdienst',
          context: 'Sie hören eine Information einer Krankenkasse zur medizinischen Versorgung am Wochenende.',
          durationHint: 'ca. 1:05 Min. · Deutsch (de-DE)',
          transcript:
            'Herzlich willkommen beim Servicetelefon Ihrer Krankenkasse. Wenn Sie am Wochenende oder an Feiertagen krank werden, aber kein lebensbedrohlicher Notfall vorliegt, wählen Sie bitte bundesweit die kostenlose Rufnummer 116 117. Dort erfahren Sie, welche Bereitschaftspraxis in Ihrer Nähe geöffnet hat. Bitte rufen Sie den Notruf 112 wirklich nur bei akuten Notfällen wie starker Atemnot, Brustschmerzen oder schweren Unfällen an. Denken Sie bei jedem Besuch in einer Bereitschaftspraxis unbedingt an Ihre elektronische Gesundheitskarte und Ihren aktuellen Medikamentenplan.',
          questions: [
            {
              id: 'ges-b1-h1',
              prompt: 'Wann sollte man die Nummer 116 117 anrufen?',
              options: [
                'Bei schweren Unfällen und akuter Atemnot.',
                'Wenn man am Wochenende krank ist, aber kein lebensbedrohlicher Notfall vorliegt.',
                'Wenn man eine neue Krankenkassenkarte bestellen möchte.',
              ],
              correctIndex: 1,
              explanation:
                'Die 116 117 ist der ärztliche Bereitschaftsdienst für nicht lebensbedrohliche Erkrankungen außerhalb der regulären Praxiszeiten.',
            },
            {
              id: 'ges-b1-h2',
              prompt: 'Was soll man in die Bereitschaftspraxis mitbringen?',
              options: [
                'Den Reisepass und Bargeld.',
                'Die elektronische Gesundheitskarte und den Medikamentenplan.',
                'Nur ein ärztliches Attest vom Arbeitgeber.',
              ],
              correctIndex: 1,
              explanation:
                'Am Ende wird ausdrücklich auf die elektronische Gesundheitskarte und den aktuellen Medikamentenplan hingewiesen.',
            },
          ],
        },
      },
      B2: {
        level: 'B2',
        readingTitle: 'Telemedizin im ländlichen Raum: Entlastung oder Zwei-Klassen-Medizin?',
        readingSourceLabel: 'Prüfungstext B2 · Gesundheitswesen & Digitalisierung',
        readingPassage:
          'In vielen ländlichen Regionen Deutschlands suchen Gemeinden verzweifelt nach Nachfolgern für in den Ruhestand gehende Hausärzte. Als vielversprechende Antwort gilt die Telemedizin: Über zertifizierte Videosprechstunden lassen sich Routinekontrollen, Folgeverordnungen und erste Einschätzungen bei leichten Infekten ohne lange Anfahrtswege durchführen. Studien aus Modellregionen zeigen, dass insbesondere chronisch kranke Patienten profitieren, wenn Vitalwerte wie Blutdruck oder Blutzucker digital übermittelt und regelmäßig ärztlich ausgewertet werden. Gleichwohl warnen Patientenverbände vor überzogenen Erwartungen. Gerade hochbetagte Menschen verfügen häufig weder über die technische Ausstattung noch über die erforderliche digitale Routine, um selbstständig eine Videosprechstunde zu nutzen. Zudem kann keine Kamera eine gründliche körperliche Untersuchung oder das vertrauensvolle persönliche Gespräch vollständig ersetzen. Gesundheitsexperten empfehlen daher hybride Versorgungszentren, in denen medizinische Fachangestellte vor Ort Messungen vornehmen und bei Bedarf per Video Fachärzte hinzuschalten.',
        readingQuestions: [
          {
            id: 'ges-b2-r1',
            prompt: 'Welcher Vorteil der Telemedizin wird für chronisch kranke Menschen hervorgehoben?',
            options: [
              'Sie müssen keine Medikamente mehr einnehmen.',
              'Wichtige Messwerte können laufend digital an Ärzte übermittelt und überwacht werden.',
              'Videosprechstunden sind für sie steuerlich absetzbar.',
            ],
            correctIndex: 1,
            explanation:
              'Der Text nennt explizit die digitale Übermittlung und regelmäßige ärztliche Auswertung von Vitalwerten wie Blutdruck oder Blutzucker.',
          },
          {
            id: 'ges-b2-r2',
            prompt: 'Welches Problem befürchten Patientenverbände bei einer rein digitalen Versorgung?',
            options: [
              'Dass ältere Patienten technisch ausgeschlossen werden und körperliche Untersuchungen fehlen.',
              'Dass Ärzte auf dem Land zu wenig verdienen.',
              'Dass Apotheken dadurch komplett schließen müssen.',
            ],
            correctIndex: 0,
            explanation:
              'Patientenverbände weisen auf fehlende technische Ausstattung/Routine bei Hochbetagten sowie die Unersetzbarkeit körperlicher Untersuchungen hin.',
          },
        ],
        sprachbausteineIntro: 'Vervollständigen Sie den Fachtext zur Präventionsmedizin (B2).',
        sprachbausteine: [
          {
            id: 'ges-b2-s1',
            gapNumber: 1,
            sentenceBefore: 'Durch regelmäßige Vorsorgeuntersuchungen lassen ',
            sentenceAfter: ' zahlreiche Erkrankungen bereits im Frühstadium erkennen.',
            options: ['sich', 'sie', 'man'],
            correctIndex: 0,
            explanation:
              'Passiversatzform „sich lassen + Infinitiv“ (= können erkannt werden): „lassen sich zahlreiche Erkrankungen erkennen“.',
          },
          {
            id: 'ges-b2-s2',
            gapNumber: 2,
            sentenceBefore: 'Anstatt Symptome lediglich mit Schmerzmitteln zu unterdrücken, ',
            sentenceAfter: ' eine gründliche Ursachenforschung im Vordergrund stehen.',
            options: ['sollte', 'sollten', 'würden'],
            correctIndex: 0,
            explanation:
              'Das Subjekt „eine gründliche Ursachenforschung“ steht im Singular, daher ist „sollte“ korrekt.',
          },
          {
            id: 'ges-b2-s3',
            gapNumber: 3,
            sentenceBefore: 'Trotz ',
            sentenceAfter: ' Aufklärungskampagnen bleibt der Zuckerkonsum in Deutschland auf hohem Niveau.',
            options: ['intensiver', 'intensive', 'intensiven'],
            correctIndex: 0,
            explanation:
              '„trotz“ regiert den Genitiv Plural ohne Artikel: „trotz intensiver Aufklärungskampagnen“.',
          },
        ],
        writing: {
          taskType: 'Forumsbeitrag / Erörterung (Goethe & ÖSD B2)',
          title: 'Sollte eine verpflichtende Zuckersteuer auf Softdrinks eingeführt werden?',
          situation:
            'In einem Online-Gesundheitsforum wird intensiv über eine staatliche Steuer auf stark zuckerhaltige Getränke diskutiert. Verfassen Sie einen strukturierten Forumsbeitrag.',
          points: [
            'Äußern Sie Ihre klare Meinung zur Einführung einer Zuckersteuer',
            'Nennen Sie Gründe für den hohen Zuckerkonsum im Alltag',
            'Wägen Sie Vor- und Nachteile einer solchen Steuer ab',
            'Schlagen Sie ergänzende Maßnahmen für gesündere Ernährung vor',
          ],
          minWords: 150,
          maxWords: 220,
          structureOutline: [
            { step: '1. Einstieg & Position', detail: 'Relevanz des Themas (Übergewicht, Diabetes) + klare eigene Position.' },
            { step: '2. Ursachenanalyse', detail: 'Versteckter Zucker, aggressive Werbung, niedrige Preise.' },
            { step: '3. Pro & Contra', detail: 'Steuer senkt Rezepturen (wie in Großbritannien), aber belastet Geringverdiener.' },
            { step: '4. Alternativen & Fazit', detail: 'Ernährungsbildung in Schulen, klare Ampelkennzeichnung + Schlussfolgerung.' },
          ],
          redemittel: [
            'Angesichts der steigenden Zahl von',
            'Meiner Überzeugung nach',
            'Ein wesentliches Argument für',
            'Dem steht jedoch entgegen, dass',
            'Darüber hinaus wäre es sinnvoll',
            'Zusammenfassend lässt sich festhalten',
          ],
          requiredKeywords: ['zuckersteuer', 'gesundheit', 'werbung', 'bildung', 'ernährung'],
          modelSolution:
            'Angesichts der steigenden Zahl ernährungsbedingter Erkrankungen wie Diabetes halte ich die Einführung einer gestaffelten Zuckersteuer auf Softdrinks für einen sinnvollen Schritt.\n\nEin wesentlicher Grund für den hohen Zuckerkonsum liegt darin, dass gesüßte Getränke allgegenwärtig, extrem günstig und stark beworben sind. Viele Verbraucher unterschätzen zudem, wie viel Zucker sich in vermeintlich harmlosen Eistees oder Fruchtsaftgetränken verbirgt.\n\nFür eine Zuckersteuer spricht vor allem die positive Erfahrung anderer Länder: Hersteller reduzieren dort häufig freiwillig den Zuckergehalt ihrer Rezepturen, um höhere Abgaben zu vermeiden. Dem steht jedoch entgegen, dass pauschale Konsumsteuern Haushalte mit geringem Einkommen überproportional belasten können und allein noch kein Ernährungsbewusstsein schaffen.\n\nDarüber hinaus wäre es sinnvoll, verpflichtende Ernährungsbildung an Schulen einzuführen, die Nutri-Score-Kennzeichnung verbindlich zu machen und kostenloses Trinkwasser im öffentlichen Raum auszubauen. Zusammenfassend lässt sich festhalten, dass eine Zuckersteuer nur im Zusammenspiel mit Aufklärung ihre volle präventive Wirkung entfaltet.',
        },
        speaking: {
          teil1: {
            title: 'Präsentation B2: Psychische Gesundheit am Arbeitsplatz',
            prompt: 'Präsentieren Sie Ursachen von Burnout, konkrete Präventionsmöglichkeiten für Betriebe und deren Wirksamkeit.',
            structure: ['Einleitung', 'Ursachen (ständige Erreichbarkeit, Zeitdruck)', 'Betriebliche Maßnahmen', 'Kritische Bewertung & Fazit'],
            samplePresentation:
              'Psychische Belastungen gehören heute zu den häufigsten Ursachen für lange Krankschreibungen. Ständige digitale Erreichbarkeit, Personalmangel und unklare Erwartungen führen immer häufiger zu Erschöpfung. Unternehmen können wirksam gegensteuern, indem sie verbindliche Regeln gegen E-Mails nach Feierabend einführen und Führungskräfte im gesundheitsorientierten Leiten schulen. Während kostenlose Obstkörbe allein wenig verändern, stärken realistische Arbeitsmengen und offene Gesprächskultur die psychische Stabilität nachhaltig.',
            examinerTip: 'Vermeiden Sie bloßes Aufzählen; bewerten Sie, *welche* Maßnahme wirksamer ist und *warum*.',
          },
          teil2: {
            title: 'Diskussion B2: Sollten Pflegeberufe deutlich höher vergütet werden?',
            statement: '„Höhere Gehälter allein lösen den Pflegenotstand nicht.“',
            proArguments: ['Schichtdienst und Zeitdruck müssen ebenfalls reduziert werden.', 'Mehr Wertschätzung und verlässliche Dienstpläne sind entscheidend.'],
            contraArguments: ['Ohne attraktive Bezahlung entscheiden sich zu wenige junge Menschen für den Beruf.', 'Faire Löhne sind die Grundvoraussetzung, um Fachkräfte im Beruf zu halten.'],
            redemittel: ['Das eine schließt das andere nicht aus …', 'Zweifellos spielen finanzielle Anreize eine Rolle, allerdings …', 'Langfristig entscheidend ist …'],
            examinerTip: 'Führen Sie den Dialog aktiv zu einem ausgewogenen Kompromiss.',
          },
          teil3: {
            title: 'Planung B2: Betriebliches Gesundheitsprogramm für eine Firma mit 80 Mitarbeitenden',
            scenario: 'Die Geschäftsleitung stellt ein Budget für Gesundheitsprävention bereit. Entscheiden Sie gemeinsam, wie das Geld optimal eingesetzt wird.',
            planningPoints: ['Ergonomische Arbeitsplätze vs. Fitnesszuschuss', 'Gesunde Kantine', 'Workshops zur Stressbewältigung', 'Erfolgskontrolle nach einem Jahr'],
            dialogueTemplate: [
              { speaker: 'Kandidat A', line: 'Da die meisten Kolleginnen und Kollegen im Büro sitzen, sollten wir zunächst in höhenverstellbare Schreibtische investieren.' },
              { speaker: 'Kandidat B', line: 'Ergonomie ist definitiv wichtig. Um das Budget nicht komplett aufzubrauchen, könnten wir zusätzlich einen monatlichen Zuschuss zum Sportverein anbieten.' },
              { speaker: 'Kandidat A', line: 'Einverstanden! Außerdem schlage ich vor, anonym zu befragen, welche Angebote nach sechs Monaten tatsächlich genutzt werden.' },
              { speaker: 'Kandidat B', line: 'Sehr professionell – so können wir das Programm gezielt an den tatsächlichen Bedarf anpassen.' },
            ],
            examinerTip: 'Nennen Sie Budgetabwägungen und Nachhaltigkeit – das überzeugt Prüfer auf B2-Niveau.',
          },
        },
        listening: {
          title: 'Wissenschaftsbericht: Schlafmangel und Leistungsfähigkeit',
          context: 'Sie hören einen kurzen Bericht aus einem Gesundheitsmagazin im Radio.',
          durationHint: 'ca. 1:15 Min. · Deutsch (de-DE)',
          transcript:
            'Wer dauerhaft weniger als sechs Stunden pro Nacht schläft, riskiert weit mehr als nur Müdigkeit am nächsten Morgen. Neurowissenschaftliche Studien belegen, dass im Tiefschlaf Erinnerungen gefestigt und Stoffwechselprodukte im Gehirn abgebaut werden. Bereits nach einer Woche mit chronischem Schlafdefizit sinkt die Konzentrationsfähigkeit auf das Niveau eines leicht alkoholisierten Autofahrers. Besonders problematisch ist künstliches blaues Licht von Bildschirmen am späten Abend, da es die Ausschüttung des Schlafhormons Melatonin verzögert. Schlafforscher raten daher zu festen Aufstehzeiten – auch am Wochenende – sowie zu einem kühlen, abgedunkelten Schlafzimmer.',
          questions: [
            {
              id: 'ges-b2-h1',
              prompt: 'Warum stören Bildschirme am späten Abend das Einschlafen?',
              options: [
                'Sie erhöhen die Raumtemperatur im Schlafzimmer.',
                'Ihr blaues Licht verzögert die Produktion des Schlafhormons Melatonin.',
                'Sie verhindern vollständig das Träumen.',
              ],
              correctIndex: 1,
              explanation:
                'Im Hörtext heißt es: „da es die Ausschüttung des Schlafhormons Melatonin verzögert.“',
            },
            {
              id: 'ges-b2-h2',
              prompt: 'Was empfehlen Schlafforscher für das Wochenende?',
              options: [
                'Möglichst bis mittags auszuschlafen.',
                'Ebenfalls feste Aufstehzeiten einzuhalten.',
                'Keinen Sport zu treiben.',
              ],
              correctIndex: 1,
              explanation:
                'Die Empfehlung lautet wörtlich: „zu festen Aufstehzeiten – auch am Wochenende“.',
            },
          ],
        },
      },
    },
  },

  // =========================================================================
  // 3. WOHNEN, MIETE, UMZUG & NACHBARSCHAFT
  // =========================================================================
  {
    id: 'wohnen',
    order: 3,
    titleDe: 'Wohnen, Miete, Umzug & Nachbarschaft',
    shortTitle: 'Wohnen & Miete',
    subtitleDe: 'Wohnungssuche, Mietvertrag, Hausordnung, Stadt vs. Land & Wohnungsmangel',
    keyVocab: [
      'die Kaltmiete / Warmmiete',
      'die Nebenkostenabrechnung',
      'die Kaution',
      'der Mietvertrag',
      'die Hausordnung',
      'die Wohngemeinschaft (WG)',
      'der Wohnungsmangel',
      'die Mängelanzeige',
    ],
    providerFocusNote: {
      telc: 'Eines der häufigsten Prüfungsthemen überhaupt: Beschwerdebrief an Vermieter (Heizung defekt, Lärm) und Wohnungsanzeigen (Lesen Teil 3).',
      goethe: 'Sehr beliebt für Sprechen Teil 1 (Stadt vs. Land, WG-Leben) und formelle E-Mails an die Hausverwaltung.',
      oesd: 'Häufige Aufgaben zu Mietrecht-Alltag, Nachbarschaftskonflikten und Wohnformen für Studierende/Familien.',
    },
    levels: {
      B1: {
        level: 'B1',
        readingTitle: 'Wohnen für Hilfe: Wenn Studierende bei Senioren einziehen',
        readingSourceLabel: 'Prüfungstext B1 · Wohnformen',
        readingPassage:
          'In vielen deutschen Universitätsstädten sind bezahlbare Zimmer für Studierende kaum noch zu finden. Gleichzeitig leben viele ältere Menschen allein in großen Häusern oder Wohnungen, nachdem ihre Kinder ausgezogen sind. Das Projekt „Wohnen für Hilfe“ bringt beide Generationen zusammen. Das Prinzip ist einfach: Pro Quadratmeter Wohnfläche helfen die Studierenden etwa eine Stunde im Monat im Haushalt – sie kaufen ein, mähen den Rasen, begleiten die Senioren zum Arzt oder helfen bei Fragen rund um das Smartphone. Nur die Nebenkosten wie Strom und Wasser werden regulär bezahlt. Pflegeleistungen sind allerdings ausdrücklich ausgeschlossen. Eine Mitarbeiterin der Beratungsstelle begleitet beide Seiten vor dem Einzug und prüft, ob die Erwartungen zusammenpassen. So entstehen oft langjährige Freundschaften, von denen beide Seiten profitieren.',
        readingQuestions: [
          {
            id: 'woh-b1-r1',
            prompt: 'Was müssen Studierende bei „Wohnen für Hilfe“ finanziell bezahlen?',
            options: [
              'Die normale Kaltmiete und die Kaution.',
              'Nur die Nebenkosten wie Strom und Wasser.',
              'Überhaupt nichts, auch keinen Strom.',
            ],
            correctIndex: 1,
            explanation:
              'Im Text steht: „Nur die Nebenkosten wie Strom und Wasser werden regulär bezahlt.“ Die eigentliche Miete wird durch Alltagshilfe ausgeglichen.',
          },
          {
            id: 'woh-b1-r2',
            prompt: 'Welche Aufgabe gehört NICHT zum Projekt?',
            options: [
              'Einkaufen und Gartenarbeit.',
              'Hilfe beim Smartphone.',
              'Medizinische Pflegeleistungen.',
            ],
            correctIndex: 2,
            explanation:
              'Der Text sagt klar: „Pflegeleistungen sind allerdings ausdrücklich ausgeschlossen.“',
          },
        ],
        sprachbausteineIntro: 'Ergänzen Sie die E-Mail an die Hausverwaltung (B1).',
        sprachbausteine: [
          {
            id: 'woh-b1-s1',
            gapNumber: 1,
            sentenceBefore: 'Seit gestern funktioniert die Heizung in unserem Wohnzimmer ',
            sentenceAfter: ' mehr.',
            options: ['kein', 'nicht', 'nichts'],
            correctIndex: 1,
            explanation:
              'Die zeitliche Verneinung lautet „nicht mehr“ (vor Verben/Satzende).',
          },
          {
            id: 'woh-b1-s2',
            gapNumber: 2,
            sentenceBefore: 'Obwohl ich den Hausmeister bereits angerufen habe, ',
            sentenceAfter: ' bisher niemand vorbeigekommen.',
            options: ['ist', 'hat', 'wurde'],
            correctIndex: 0,
            explanation:
              'Das Verb „vorbeikommen“ (Bewegung) bildet das Perfekt mit „sein“: „ist bisher niemand vorbeigekommen“.',
          },
          {
            id: 'woh-b1-s3',
            gapNumber: 3,
            sentenceBefore: 'Ich bitte Sie ',
            sentenceAfter: ', möglichst schnell einen Techniker zu schicken.',
            options: ['darüber', 'dafür', 'darum'],
            correctIndex: 2,
            explanation:
              'Die feste Verbindung lautet „jemanden bitten um + Akkusativ“, mit Infinitivsatz steht „darum“.',
          },
        ],
        writing: {
          taskType: 'Formelle E-Mail an den Vermieter (telc / Goethe B1)',
          title: 'Schadensmeldung: Defekte Heizung in der Mietwohnung',
          situation:
            'In Ihrer Mietwohnung ist die Heizung im Winter ausgefallen. Schreiben Sie eine E-Mail an Ihren Vermieter, Herrn Bauer.',
          points: [
            'Beschreiben Sie das Problem und seit wann es besteht',
            'Erklären Sie, warum eine schnelle Reparatur dringend ist',
            'Nennen Sie Zeiten, zu denen ein Handwerker kommen kann',
            'Bitten Sie um eine baldige Rückmeldung',
          ],
          minWords: 85,
          maxWords: 145,
          structureOutline: [
            { step: '1. Anrede', detail: 'Sehr geehrter Herr Bauer,' },
            { step: '2. Problem schildern', detail: 'Seit zwei Tagen bleiben die Heizkörper kalt (Wohnung 3. OG).' },
            { step: '3. Dringlichkeit & Terminzeiten', detail: 'Außentemperaturen unter 0 Grad; erreichbar ab 16 Uhr oder vormittags.' },
            { step: '4. Bitte um Antwort & Gruß', detail: 'Vielen Dank für schnelle Hilfe + Mit freundlichen Grüßen.' },
          ],
          redemittel: [
            'Sehr geehrter Herr',
            'ich schreibe Ihnen, weil',
            'Seit zwei Tagen',
            'Da es draußen sehr kalt ist',
            'Ein Handwerker könnte',
            'Mit freundlichen Grüßen',
          ],
          requiredKeywords: ['heizung', 'wohnung', 'kalt', 'handwerker', 'reparatur'],
          modelSolution:
            'Sehr geehrter Herr Bauer,\n\nich schreibe Ihnen, weil die Heizung in meiner Wohnung in der Gartenstraße 12 seit vorgestern Abend nicht mehr funktioniert. Alle Heizkörper im Wohn- und Schlafzimmer bleiben komplett kalt.\n\nDa die Temperaturen draußen aktuell unter null Grad liegen, ist es in der Wohnung sehr unangenehm und eine schnelle Reparatur ist dringend notwendig. Ich habe bereits versucht, die Heizung zu entlüften, aber das Problem besteht weiterhin.\n\nEin Handwerker könnte gern morgen zwischen 8:00 und 11:00 Uhr oder ab 16:30 Uhr vorbeikommen. Sie erreichen mich telefonisch unter 0176 44556677. Ich bitte Sie um eine kurze Rückmeldung, wann der Techniker erscheinen kann.\n\nMit freundlichen Grüßen\nYoussef Haddad',
        },
        speaking: {
          teil1: {
            title: 'Vortrag B1: Leben in der Großstadt oder auf dem Land?',
            prompt: 'Vergleichen Sie das Wohnen in der Stadt und auf dem Land, berichten Sie von Ihren Erfahrungen und äußern Sie Ihren Wunsch.',
            structure: ['Einleitung', 'Eigene Wohnsituation', 'Vor- und Nachteile Stadt', 'Vor- und Nachteile Land + Fazit'],
            samplePresentation:
              'Ich möchte heute darüber sprechen, ob das Leben in der Großstadt oder auf dem Land besser ist. Ich selbst wohne derzeit in einer größeren Stadt, bin aber in einem kleinen Ort aufgewachsen. In der Stadt findet man leichter Arbeit, gute Busverbindungen und viele kulturelle Angebote. Andererseits sind die Mieten extrem hoch und es ist oft laut. Auf dem Land hat man Ruhe, Natur und günstigere Wohnungen, braucht jedoch meistens ein eigenes Auto. Für mich wäre eine kleine Stadt mit guter Zugverbindung ideal.',
            examinerTip: 'Nutzen Sie Vergleichsstrukturen wie „im Vergleich dazu“, „während man in der Stadt…“, „dagegen“.',
          },
          teil2: {
            title: 'Diskussion B1: Sollten junge Erwachsene lieber in einer WG oder allein wohnen?',
            statement: '„Eine Wohngemeinschaft ist die beste Wohnform für junge Leute.“',
            proArguments: ['Man teilt sich Miete, Strom und Internetkosten.', 'Man findet schnell Anschluss in einer neuen Stadt.'],
            contraArguments: ['Es gibt oft Streit über Putzpläne und Lautstärke.', 'Man hat weniger Privatsphäre.'],
            redemittel: ['Ein klarer Vorteil einer WG ist …', 'Allerdings kann es schwierig werden, wenn …', 'Wie siehst du das?'],
            examinerTip: 'Achten Sie auf flüssige Rückfragen und echtes Zuhören.',
          },
          teil3: {
            title: 'Gemeinsam planen: Umzugshilfe für einen gemeinsamen Freund',
            scenario: 'Ihr Freund Tobias zieht am Samstag in eine neue Wohnung um. Planen Sie gemeinsam, wie Sie ihm helfen.',
            planningPoints: ['Transporter organisieren', 'Treffpunkt und Uhrzeit', 'Verpflegung für alle Helfer', 'Werkzeug und Kartons'],
            dialogueTemplate: [
              { speaker: 'Kandidat A', line: 'Am Samstag zieht Tobias um. Sollen wir einen kleinen Transporter mieten oder reicht mein Kombi?' },
              { speaker: 'Kandidat B', line: 'Für das Sofa und den Kleiderschrank brauchen wir unbedingt einen Transporter. Ich frage meinen Schwager, er hat einen Lieferwagen.' },
              { speaker: 'Kandidat A', line: 'Klasse! Dann treffen wir uns um 9 Uhr vor seiner alten Wohnung. Ich bringe Werkzeug und belegte Brötchen mit.' },
              { speaker: 'Kandidat B', line: 'Super, ich besorge Mineralwasser und Kaffee für alle Helfer.' },
            ],
            examinerTip: 'Verwenden Sie freundliche Modalverben und Konjunktiv II („Sollen wir…“, „Ich könnte…“).',
          },
        },
        listening: {
          title: 'Telefonat: Besichtigungstermin für eine 2-Zimmer-Wohnung',
          context: 'Sie hören ein Telefongespräch zwischen einer Maklerin und einem Wohnungsinteressenten.',
          durationHint: 'ca. 1:05 Min. · Deutsch (de-DE)',
          transcript:
            'Maklerin: Immobilienbüro Stein, guten Tag! Interessent: Guten Tag, mein Name ist Rami Al-Mansoor. Ich rufe wegen der Zweizimmerwohnung in der Schillerstraße an. Ist sie noch frei? Maklerin: Ja, die Wohnung ist ab dem ersten Oktober verfügbar. Die Kaltmiete beträgt 680 Euro, dazu kommen 170 Euro Nebenkosten. Interessent: Das passt gut in mein Budget. Wann könnte ich die Wohnung besichtigen? Maklerin: Wir bieten am Mittwoch um 17 Uhr eine Besichtigung an. Bitte bringen Sie eine Kopie Ihres Ausweises, die letzten drei Gehaltsabrechnungen und eine Schufa-Auskunft mit. Interessent: Vielen Dank, ich bin am Mittwoch pünktlich um 17 Uhr da!',
          questions: [
            {
              id: 'woh-b1-h1',
              prompt: 'Wie hoch ist die gesamte Warmmiete pro Monat?',
              options: ['680 Euro', '850 Euro', '750 Euro'],
              correctIndex: 1,
              explanation:
                '680 Euro Kaltmiete + 170 Euro Nebenkosten ergeben genau 850 Euro Warmmiete.',
            },
            {
              id: 'woh-b1-h2',
              prompt: 'Welche Unterlagen soll Herr Al-Mansoor zur Besichtigung mitbringen?',
              options: [
                'Nur die Kaution in bar.',
                'Ausweiskopie, die letzten drei Gehaltsabrechnungen und eine Schufa-Auskunft.',
                'Einen Arbeitsvertrag und ein polizeiliches Führungszeugnis.',
              ],
              correctIndex: 1,
              explanation:
                'Die Maklerin nennt wörtlich: Ausweiskopie, die letzten drei Gehaltsabrechnungen und eine Schufa-Auskunft.',
            },
          ],
        },
      },
      B2: {
        level: 'B2',
        readingTitle: 'Wohnraumkrise in Ballungsräumen: Zwischen Mietpreisbremse und Neubauoffensive',
        readingSourceLabel: 'Prüfungstext B2 · Gesellschaft & Wohnungspolitik',
        readingPassage:
          'In deutschen Metropolen wie München, Berlin oder Frankfurt übersteigt die Nachfrage nach bezahlbarem Wohnraum das Angebot seit Jahren bei Weitem. Während Mieterverbände eine konsequente Verschärfung der Mietpreisbremse sowie mehr kommunalen Wohnungsbau fordern, verweisen Immobilienökonomen auf stark gestiegene Baukosten, hohe Zinsen und langwierige Genehmigungsverfahren. Nach ihrer Einschätzung führen zu strenge Preisdeckel dazu, dass private Investoren Bauprojekte verschieben, was den Mangel langfristig weiter verschärft. Zunehmend rückt daher das Konzept der Nachverdichtung in den Fokus: Durch den Ausbau von Dachgeschossen, die Aufstockung von Supermärkten oder die Umwandlung leer stehender Bürogebäude ließe sich neuer Wohnraum schaffen, ohne zusätzliche Grünflächen zu versiegeln. Stadtplaner betonen jedoch, dass nachhaltige Wohnungspolitik nur gelingen kann, wenn gleichzeitig der öffentliche Nahverkehr im Umland massiv ausgebaut wird, um den Druck von den Innenstädten zu nehmen.',
        readingQuestions: [
          {
            id: 'woh-b2-r1',
            prompt: 'Welches Gegenargument bringen Immobilienökonomen gegen strenge Mietpreisdeckel vor?',
            options: [
              'Dass private Investoren weniger bauen und sich der Wohnungsmangel dadurch langfristig verstärkt.',
              'Dass Mieter dann zu große Wohnungen anmieten.',
              'Dass Dachgeschosse nicht mehr ausgebaut werden dürfen.',
            ],
            correctIndex: 0,
            explanation:
              'Im Text steht: „führen zu strenge Preisdeckel dazu, dass private Investoren Bauprojekte verschieben, was den Mangel langfristig weiter verschärft.“',
          },
          {
            id: 'woh-b2-r2',
            prompt: 'Was versteht der Text unter „Nachverdichtung“?',
            options: [
              'Den Abriss historischer Altstädte zugunsten von Parkplätzen.',
              'Die Schaffung von Wohnraum in bestehenden Gebäuden ohne neue Flächenversiegelung.',
              'Die Verpflichtung von Familien, in kleinere Wohnungen zu ziehen.',
            ],
            correctIndex: 1,
            explanation:
              'Beispiele im Text: Ausbau von Dachgeschossen, Aufstockung von Supermärkten, Umwandlung leer stehender Büros ohne neue Grünflächen zu versiegeln.',
          },
        ],
        sprachbausteineIntro: 'Ergänzen Sie den formellen Mieterbrief grammatikalisch präzise (B2).',
        sprachbausteine: [
          {
            id: 'woh-b2-s1',
            gapNumber: 1,
            sentenceBefore: 'Trotz mehrfacher mündlicher Hinweise ',
            sentenceAfter: ' der Wasserschaden im Badezimmer bislang nicht behoben.',
            options: ['wurde', 'worden', 'sei'],
            correctIndex: 0,
            explanation:
              'Vorgangspassiv Präteritum für ein abgeschlossenes/bisheriges Geschehen: „wurde … nicht behoben“.',
          },
          {
            id: 'woh-b2-s2',
            gapNumber: 2,
            sentenceBefore: 'Sollte der Mangel nicht innerhalb von vierzehn Tagen beseitigt werden, behalte ich ',
            sentenceAfter: ' eine angemessene Mietminderung vor.',
            options: ['mich', 'mir', 'sich'],
            correctIndex: 1,
            explanation:
              '„sich (Dativ) etwas (Akkusativ) vorbehalten“ -> „behalte ich mir eine Mietminderung vor“.',
          },
          {
            id: 'woh-b2-s3',
            gapNumber: 3,
            sentenceBefore: 'Die Nebenkostenabrechnung weist mehrere Posten auf, ',
            sentenceAfter: ' Höhe nicht nachvollziehbar ist.',
            options: ['deren', 'dessen', 'denen'],
            correctIndex: 0,
            explanation:
              'Relativpronomen im Genitiv Plural (Bezugswort: „mehrere Posten“): „deren Höhe“.',
          },
        ],
        writing: {
          taskType: 'Formeller Beschwerdebrief (telc B2 Klassiker)',
          title: 'Beschwerde über anhaltende Lärmbelästigung und mangelnde Reinigung im Wohnhaus',
          situation:
            'In Ihrem Mehrfamilienhaus wird seit Wochen das Treppenhaus nicht gereinigt, obwohl Sie dafür Nebenkosten zahlen. Zudem gibt es fast jede Nacht nach 22 Uhr starken Lärm durch Bauarbeiten und Musik im Erdgeschoss. Schreiben Sie an die Hausverwaltung.',
          points: [
            'Schildern Sie beide Missstände sachlich und konkret',
            'Beziehen Sie sich auf die Hausordnung und Ihre Nebenkosten',
            'Bitten Sie um konkrete Maßnahmen innerhalb einer Frist',
            'Kündigen Sie höflich, aber bestimmt weitere Schritte (z. B. Mietminderung) an',
          ],
          minWords: 150,
          maxWords: 220,
          structureOutline: [
            { step: '1. Betreff & Anrede', detail: 'Betreff mit Adresse/Wohnung + Sehr geehrte Damen und Herren,' },
            { step: '2. Darstellung der Mängel', detail: 'Ausgefallene Treppenhausreinigung + wiederholte Ruhestörung nach 22 Uhr.' },
            { step: '3. Vertragsbezug', detail: 'Hinweis auf Hausordnung und bezahlte Betriebskosten.' },
            { step: '4. Forderung, Frist & Konsequenz', detail: '14-Tage-Frist zur Abhilfe + Vorbehalt einer Mietminderung.' },
          ],
          redemittel: [
            'Sehr geehrte Damen und Herren',
            'leider sehe ich mich gezwungen',
            'Entgegen der geltenden Hausordnung',
            'Dies beeinträchtigt meine Wohnqualität erheblich',
            'Ich fordere Sie daher auf',
            'behalte ich mir vor',
            'Mit freundlichen Grüßen',
          ],
          requiredKeywords: ['hausordnung', 'lärm', 'nebenkosten', 'frist', 'mietminderung'],
          modelSolution:
            'Betreff: Mängelanzeige wegen Lärmbelästigung und ausbleibender Hausreinigung (Mozartstraße 18, 2. OG)\n\nSehr geehrte Damen und Herren,\n\nleider sehe ich mich gezwungen, Ihnen zwei anhaltende Missstände in unserem Wohnhaus mitzuteilen, die meine Wohnqualität erheblich beeinträchtigen.\n\nZum einen wurde das Treppenhaus seit mittlerweile vier Wochen nicht mehr gereinigt, obwohl ich über meine monatlichen Nebenkosten regelmäßig für den Reinigungsdienst bezahle. Zum anderen kommt es entgegen der geltenden Hausordnung fast täglich nach 22 Uhr zu starkem Lärm aus der Gewerbeeinheit im Erdgeschoss, wodurch ein ruhiger Schlaf kaum möglich ist.\n\nIch fordere Sie daher auf, die vertraglich vereinbarte Reinigung umgehend wieder sicherzustellen und die Verantwortlichen im Erdgeschoss schriftlich zur Einhaltung der gesetzlichen Nachtruhe aufzufordern. Sollten diese Mängel nicht innerhalb von vierzehn Tagen behoben sein, behalte ich mir vor, die Miete angemessen zu mindern.\n\nIch bitte um eine schriftliche Bestätigung Ihrer Maßnahmen.\n\nMit freundlichen Grüßen\nSalma El-Idrissi',
        },
        speaking: {
          teil1: {
            title: 'Präsentation B2: Neue Wohnformen – Tiny Houses und Mehrgenerationenhäuser',
            prompt: 'Stellen Sie alternative Wohnkonzepte vor, vergleichen Sie Vor- und Nachteile und bewerten Sie deren Zukunftsfähigkeit.',
            structure: ['Einleitung (steigende Mieten & Einsamkeit)', 'Vorstellung zweier Konzepte', 'Abwägung (Platz, Gemeinschaft, Kosten)', 'Fazit'],
            samplePresentation:
              'Angesichts steigender Immobilienpreise und des demografischen Wandels gewinnen alternative Wohnformen an Bedeutung. Tiny Houses bieten minimale Nebenkosten und einen geringen ökologischen Fußabdruck, stoßen jedoch bei Familien und im deutschen Baurecht schnell an Grenzen. Mehrgenerationenhäuser hingegen verbinden Privatsphäre mit gegenseitiger Unterstützung im Alltag, erfordern allerdings ein hohes Maß an Kompromissbereitschaft. Langfristig halte ich gemeinschaftliche Wohnprojekte für besonders zukunftsfähig.',
            examinerTip: 'Verbinden Sie gesellschaftliche Trends (demografischer Wandel, Nachhaltigkeit) mit dem Wohnthema.',
          },
          teil2: {
            title: 'Diskussion B2: Sollte der Staat Ferienwohnungen in Innenstädten verbieten?',
            statement: '„Kurzzeitvermietungen an Touristen verschärfen die Wohnungsnot unzumutbar.“',
            proArguments: ['Wertvoller Wohnraum wird dauerhaft dem regulären Mietmarkt entzogen.', 'Anwohner leiden unter häufigem Gästewechsel und Lärm.'],
            contraArguments: ['Private Eigentümer können durch zeitweise Vermietung hohe Kosten ausgleichen.', 'Strenge Obergrenzen (z. B. 60 Tage/Jahr) sind verhältnismäßiger als ein Totalverbot.'],
            redemittel: ['Ein vollständiges Verbot halte ich für überzogen, hingegen …', 'Man darf nicht außer Acht lassen, dass …'],
            examinerTip: 'Differenzieren Sie zwischen Totalverbot und gezielter Regulierung.',
          },
          teil3: {
            title: 'Planung B2: Nachbarschaftsfest zur Lösung von Konflikten im Wohnblock',
            scenario: 'In Ihrem Haus mit 20 Parteien gibt es Spannungen wegen Mülltrennung und Lärm. Planen Sie eine Hausversammlung mit anschließendem Kennenlernen.',
            planningPoints: ['Einladung mehrsprachig formulieren', 'Klare, positive Tagesordnung', 'Moderation ohne Schuldzuweisungen', 'Gemeinsamer Ausklang im Hof'],
            dialogueTemplate: [
              { speaker: 'Kandidat A', line: 'Wenn wir nur über Regeln schimpfen, kommt niemand. Ich schlage vor, die Einladung freundlich und in mehreren Sprachen im Hausflur auszuhängen.' },
              { speaker: 'Kandidat B', line: 'Eine sehr gute Idee! Zuerst besprechen wir kurz und sachlich die Mülltrennung sowie Ruhezeiten, und danach laden wir zu Kaffee und Gebäck in den Innenhof ein.' },
              { speaker: 'Kandidat A', line: 'So lernen sich die Nachbarn endlich persönlich kennen – das löst viele Konflikte langfristig.' },
            ],
            examinerTip: 'Betonen Sie Konfliktlösung auf Augenhöhe.',
          },
        },
        listening: {
          title: 'Radioreportage: Genossenschaftliches Wohnen',
          context: 'Sie hören eine Reportage über Wohnungsbaugenossenschaften in deutschen Städten.',
          durationHint: 'ca. 1:15 Min. · Deutsch (de-DE)',
          transcript:
            'Während die Mieten auf dem freien Markt weiter klettern, zahlen Mitglieder einer Wohnungsgenossenschaft oft deutlich weniger als den örtlichen Durchschnitt. Das Geheimnis liegt in der Rechtsform: Genossenschaften arbeiten nicht gewinnorientiert, sondern ausschließlich im Interesse ihrer Mitglieder. Wer einziehen möchte, erwirbt zunächst Genossenschaftsanteile – vergleichbar mit einer Kaution, die beim Auszug wieder ausgezahlt wird. Im Gegenzug genießen Mieter ein lebenslanges Wohnrecht ohne Angst vor Eigenbedarfskündigungen. Der einzige Haken: Wegen der enormen Beliebtheit führen fast alle großen Genossenschaften mehrjährige Wartelisten.',
          questions: [
            {
              id: 'woh-b2-h1',
              prompt: 'Warum sind die Mieten bei Wohnungsgenossenschaften meist günstiger?',
              options: [
                'Weil Genossenschaften nicht auf maximale Gewinne ausgerichtet sind.',
                'Weil die Wohnungen keine Heizung haben.',
                'Weil der Staat die gesamte Miete übernimmt.',
              ],
              correctIndex: 0,
              explanation:
                'Im Hörtext wird erklärt: „Genossenschaften arbeiten nicht gewinnorientiert, sondern ausschließlich im Interesse ihrer Mitglieder.“',
            },
            {
              id: 'woh-b2-h2',
              prompt: 'Welchen Nachteil nennt der Bericht?',
              options: [
                'Man bekommt seine Anteile beim Auszug nicht zurück.',
                'Man muss oft mehrere Jahre auf eine freie Wohnung warten.',
                'Es besteht ein hohes Risiko für Eigenbedarfskündigungen.',
              ],
              correctIndex: 1,
              explanation:
                'Am Ende heißt es: „Wegen der enormen Beliebtheit führen fast alle großen Genossenschaften mehrjährige Wartelisten.“',
            },
          ],
        },
      },
    },
  },

  // =========================================================================
  // 4. UMWELT, KLIMASCHUTZ, ENERGIE & NACHHALTIGKEIT
  // =========================================================================
  {
    id: 'umwelt',
    order: 4,
    titleDe: 'Umwelt, Klimaschutz, Energie & Nachhaltigkeit',
    shortTitle: 'Umwelt & Klima',
    subtitleDe: 'Mülltrennung, erneuerbare Energien, Plastikvermeidung & Klimawandel',
    keyVocab: [
      'die Mülltrennung',
      'erneuerbare Energien',
      'der Klimawandel',
      'die Nachhaltigkeit',
      'Verpackungsmüll vermeiden',
      'der CO2-Ausstoß',
      'Ressourcen schonen',
      'das Pfandsystem',
    ],
    providerFocusNote: {
      telc: 'Sehr beliebtes Thema in Leseverstehen Teil 1/2 und mündlicher Diskussion (Umweltschutz im Alltag vs. staatliche Gesetze).',
      goethe: 'Standardthema in B1/B2 Schreiben (Forumsbeitrag Plastikverbot / Energiesparen) und Sprechen Teil 1.',
      oesd: 'Häufige Texte zu Naturschutz im Alpenraum, Recycling, Ökostrom und nachhaltigem Konsum.',
    },
    levels: {
      B1: {
        level: 'B1',
        readingTitle: 'Unverpackt einkaufen: Weniger Plastik im Einkaufskorb',
        readingSourceLabel: 'Prüfungstext B1 · Alltag & Umweltschutz',
        readingPassage:
          'Jeder Einwohner in Deutschland produziert im Durchschnitt über 200 Kilogramm Verpackungsmüll pro Jahr. Um diese Menge zu verringern, öffnen in immer mehr Städten sogenannte Unverpackt-Läden. Dort bringen Kunden ihre eigenen Gläser, Stoffbeutel oder Dosen mit. Vor dem Einkauf werden die leeren Behälter an einer Waage gewogen, damit man später wirklich nur das Gewicht der Lebensmittel bezahlt. Nudeln, Reis, Nüsse, Gewürze und sogar Waschmittel lassen sich genau in der Menge abfüllen, die man braucht. Das verhindert zusätzlich, dass Lebensmittel im Müll landen. Zwar sind manche Bio-Produkte dort etwas teurer als im Discounter, doch viele Kunden schätzen die hohe Qualität und das gute Gefühl, aktiv etwas für die Umwelt zu tun.',
        readingQuestions: [
          {
            id: 'umw-b1-r1',
            prompt: 'Warum werden die mitgebrachten Gläser vor dem Einkauf gewogen?',
            options: [
              'Damit die Kunden nur den Inhalt und nicht das Glas bezahlen.',
              'Weil Gläser schwerer als ein Kilogramm verboten sind.',
              'Um zu prüfen, ob die Gläser sauber sind.',
            ],
            correctIndex: 0,
            explanation:
              'Im Text steht: „damit man später wirklich nur das Gewicht der Lebensmittel bezahlt.“',
          },
          {
            id: 'umw-b1-r2',
            prompt: 'Welchen weiteren Vorteil hat das exakte Abfüllen?',
            options: [
              'Die Produkte sind immer billiger als im Discounter.',
              'Es werden weniger Lebensmittel weggeworfen.',
              'Man braucht keinen Kassenzettel.',
            ],
            correctIndex: 1,
            explanation:
              '„Das verhindert zusätzlich, dass Lebensmittel im Müll landen.“',
          },
        ],
        sprachbausteineIntro: 'Ergänzen Sie den kurzen Text zum Energiesparen (B1).',
        sprachbausteine: [
          {
            id: 'umw-b1-s1',
            gapNumber: 1,
            sentenceBefore: 'Um Strom zu sparen, sollte man Geräte ganz ausschalten, ',
            sentenceAfter: ' sie im Standby-Modus laufen zu lassen.',
            options: ['statt', 'ohne', 'damit'],
            correctIndex: 0,
            explanation:
              'Die Alternative wird mit „(an)statt … zu + Infinitiv“ ausgedrückt.',
          },
          {
            id: 'umw-b1-s2',
            gapNumber: 2,
            sentenceBefore: 'Wenn wir öfter mit dem Fahrrad fahren, ',
            sentenceAfter: ' wir nicht nur die Umwelt, sondern bleiben auch fit.',
            options: ['schonen', 'schonten', 'geschont'],
            correctIndex: 0,
            explanation:
              'Realer Konditionalsatz im Präsens: „Wenn wir … fahren, schonen wir …“.',
          },
          {
            id: 'umw-b1-s3',
            gapNumber: 3,
            sentenceBefore: 'Viele Menschen achten heute stärker ',
            sentenceAfter: ', regionale Produkte zu kaufen.',
            options: ['darauf', 'daran', 'damit'],
            correctIndex: 0,
            explanation:
              'Feste Verbindung: „achten auf + Akkusativ“ -> Korrelat „darauf“.',
          },
        ],
        writing: {
          taskType: 'Forumsbeitrag / Meinungstext (Goethe B1 Teil 2)',
          title: 'Umweltschutz im Alltag – Was kann jeder Einzelne tun?',
          situation:
            'In einer Internet-Diskussion behauptet ein Teilnehmer, dass Umweltschutz im Alltag sinnlos sei, weil nur große Firmen etwas ändern könnten. Schreiben Sie Ihre Meinung.',
          points: [
            'Nehmen Sie Stellung zu der Aussage',
            'Nennen Sie konkrete Beispiele, wie Sie selbst die Umwelt schützen',
            'Erklären Sie, warum das Verhalten jedes Einzelnen wichtig ist',
            'Sagen Sie, was Politik und Unternehmen zusätzlich tun sollten',
          ],
          minWords: 85,
          maxWords: 145,
          structureOutline: [
            { step: '1. Einstieg & Meinung', detail: 'Klare Ablehnung der Aussage: Jeder Beitrag zählt.' },
            { step: '2. Eigene Beispiele', detail: 'Mülltrennung, Stofftasche, öffentliche Verkehrsmittel, Stromsparen.' },
            { step: '3. Wirkung vieler Menschen', detail: 'Wenn Millionen Menschen nachhaltiger kaufen, ändern auch Firmen ihr Angebot.' },
            { step: '4. Schluss', detail: 'Zusammenspiel von Bürgern, Wirtschaft und Politik.' },
          ],
          redemittel: [
            'Ich bin nicht der Meinung, dass',
            'Meiner Ansicht nach kann jeder',
            'In meinem Alltag achte ich darauf',
            'Wenn viele Menschen so handeln',
            'Natürlich müssen auch Unternehmen',
            'Zusammenfassend finde ich',
          ],
          requiredKeywords: ['umwelt', 'alltag', 'müll', 'unternehmen', 'politik'],
          modelSolution:
            'Ich bin nicht der Meinung, dass Umweltschutz im Alltag sinnlos ist. Natürlich tragen große Unternehmen eine enorme Verantwortung, aber auch jeder einzelne Mensch kann viel bewegen.\n\nIn meinem Alltag achte ich darauf, Müll konsequent zu trennen, Stofftaschen statt Plastiktüten zu benutzen und kurze Wege zu Fuß oder mit dem Bus zurückzulegen. Außerdem drehe ich die Heizung abends etwas herunter.\n\nWenn Millionen Verbraucher nachhaltige und regionale Produkte kaufen, merken auch die Firmen schnell, dass sie umweltfreundlicher produzieren müssen. Gleichzeitig sollte die Politik den öffentlichen Nahverkehr günstiger machen. Zusammenfassend finde ich, dass Politik, Wirtschaft und Bürger gemeinsam handeln müssen.',
        },
        speaking: {
          teil1: {
            title: 'Vortrag B1: Mülltrennung und Recycling in Deutschland',
            prompt: 'Sprechen Sie über Mülltrennung, das Pfandsystem, Ihre Erfahrungen und Unterschiede zu Ihrem Heimatland.',
            structure: ['Einleitung', 'Wie funktioniert Mülltrennung in Deutschland?', 'Vergleich mit dem Heimatland', 'Vorteile & Fazit'],
            samplePresentation:
              'Heute spreche ich über das Thema Mülltrennung und Recycling. Als ich nach Deutschland kam, fand ich die verschiedenen Tonnen für Papier, Biomüll, Verpackungen und Restmüll am Anfang kompliziert. Besonders beeindruckt hat mich das Pfandsystem für Flaschen, weil dadurch kaum Plastik auf den Straßen liegt. In meinem Heimatland wird leider noch weniger getrennt, aber das Bewusstsein wächst. Ich bin überzeugt, dass Recycling eine wichtige Grundlage für eine saubere Zukunft ist.',
            examinerTip: 'Persönliche Aha-Erlebnisse („Als ich nach Deutschland kam…“) machen Ihren Vortrag glaubwürdig.',
          },
          teil2: {
            title: 'Diskussion B1: Sollten Plastiktüten komplett verboten werden?',
            statement: '„Ein komplettes Verbot von Plastiktüten schützt die Meere.“',
            proArguments: ['Plastik zerfällt erst nach Jahrhunderten und gefährdet Tiere.', 'Stoffbeutel sind stabil und jahrelang wiederverwendbar.'],
            contraArguments: ['Auch die Herstellung von Baumwolltaschen verbraucht viel Wasser.', 'Für feuchte Abfälle brauchen manche Haushalte Alternativen.'],
            redemittel: ['Dafür spricht vor allem …', 'Allerdings sollte man nicht vergessen …'],
            examinerTip: 'Benutzen Sie kurze, präzise Begründungen mit „weil“ und „deshalb“.',
          },
          teil3: {
            title: 'Gemeinsam planen: Aufräumaktion im Stadtpark',
            scenario: 'Ihre Kursgruppe möchte am Sonntag im Stadtpark Müll sammeln. Planen Sie die Aktion.',
            planningPoints: ['Treffpunkt und Dauer', 'Handschuhe und Müllsäcke', 'Wer informiert die Stadtverwaltung?', 'Kleines Picknick danach'],
            dialogueTemplate: [
              { speaker: 'Kandidat A', line: 'Am Sonntag wollen wir den Stadtpark aufräumen. Wann sollen wir starten?' },
              { speaker: 'Kandidat B', line: 'Am besten um 10 Uhr am Haupteingang, dann sind wir gegen 13 Uhr fertig.' },
              { speaker: 'Kandidat A', line: 'Gut! Ich frage bei der Stadtverwaltung nach kostenlosen Greifzangen und Müllsäcken.' },
              { speaker: 'Kandidat B', line: 'Super, und ich bringe Arbeitshandschuhe sowie Thermoskannen mit Tee für die Pause mit.' },
            ],
            examinerTip: 'Klären Sie jeden der vier Planungspunkte konkret.',
          },
        },
        listening: {
          title: 'Umwelttipp im Radio: Richtig heizen und lüften',
          context: 'Sie hören einen kurzen Verbrauchertipp zur Heizperiode.',
          durationHint: 'ca. 1:05 Min. · Deutsch (de-DE)',
          transcript:
            'Wenn es draußen frostig wird, steigen die Heizkosten rasant an. Dabei lässt sich schon mit einem einfachen Trick viel Energie sparen: Senken Sie die Raumtemperatur im Wohnzimmer um nur ein Grad ab, sparen Sie rund sechs Prozent Heizkosten. Wichtig ist außerdem das richtige Lüften. Lassen Sie Fenster im Winter niemals stundenlang gekippt, denn dadurch kühlen die Wände aus und es kann Schimmel entstehen. Öffnen Sie stattdessen dreimal täglich für fünf Minuten alle Fenster weit – das nennt man Stoßlüften. Vergessen Sie dabei nicht, die Heizkörper kurz zuzudrehen.',
          questions: [
            {
              id: 'umw-b1-h1',
              prompt: 'Wie viel Heizkosten spart man, wenn man die Temperatur um ein Grad senkt?',
              options: ['Etwa sechs Prozent.', 'Etwa sechzig Prozent.', 'Nur ein Prozent.'],
              correctIndex: 0,
              explanation: 'Der Sprecher sagt ausdrücklich: „sparen Sie rund sechs Prozent Heizkosten.“',
            },
            {
              id: 'umw-b1-h2',
              prompt: 'Warum sollte man Fenster im Winter nicht dauerhaft kippen?',
              options: [
                'Weil sonst Straßenlärm zu laut ist.',
                'Weil die Wände auskühlen und Schimmel entstehen kann.',
                'Weil die Fenster kaputtgehen.',
              ],
              correctIndex: 1,
              explanation: 'Im Text heißt es: „denn dadurch kühlen die Wände aus und es kann Schimmel entstehen.“',
            },
          ],
        },
      },
      B2: {
        level: 'B2',
        readingTitle: 'Energiewende unter Druck: Warum der Netzausbau zum Schlüsselprojekt wird',
        readingSourceLabel: 'Prüfungstext B2 · Energie & Klimapolitik',
        readingPassage:
          'Deutschland hat beim Ausbau von Wind- und Solarenergie in den vergangenen Jahren spürbare Fortschritte erzielt; inzwischen stammt mehr als die Hälfte des erzeugten Stroms aus erneuerbaren Quellen. Dennoch gerät die Energiewende an eine strukturelle Engstelle: Während im windreichen Norden enorme Strommengen produziert werden, liegen viele große Industriezentren im Süden des Landes. Da die erforderlichen Hochspannungsleitungen über Jahre hinweg durch Klagen, komplizierte Planungsverfahren und lokale Proteste verzögert wurden, müssen Windräder bei starkem Wind regelmäßig abgeregelt werden – obwohl gleichzeitig im Süden Gaskraftwerke einspringen müssen. Neben dem beschleunigten Netzausbau setzen Energieforscher daher verstärkt auf Großbatteriespeicher und intelligente Stromnetze, die Verbrauchsspitzen etwa beim Laden von Elektroautos flexibel an das Wetterangebot anpassen. Nur durch das Zusammenspiel aus Erzeugung, Transport und Speicherung lasse sich eine bezahlbare und klimaneutrale Energieversorgung dauerhaft gewährleisten.',
        readingQuestions: [
          {
            id: 'umw-b2-r1',
            prompt: 'Warum müssen Windkraftanlagen im Norden manchmal abgeschaltet werden?',
            options: [
              'Weil es im Norden zu wenig Wind gibt.',
              'Weil Leitungen fehlen, um den überschüssigen Strom in den Süden zu transportieren.',
              'Weil Windstrom teurer ist als Gasstrom.',
            ],
            correctIndex: 1,
            explanation:
              'Wegen verzögerter Hochspannungsleitungen fehlt die Transportkapazität von Nord nach Süd, weshalb Windräder abgeregelt werden müssen.',
          },
          {
            id: 'umw-b2-r2',
            prompt: 'Welche Rolle spielen intelligente Stromnetze laut Energieforschern?',
            options: [
              'Sie passen Stromverbrauch wie das Laden von E-Autos flexibel an die aktuelle Erzeugung an.',
              'Sie ersetzen vollständig alle Windräder.',
              'Sie verbieten den Stromverbrauch nachts.',
            ],
            correctIndex: 0,
            explanation:
              'Im Text steht: „intelligente Stromnetze, die Verbrauchsspitzen etwa beim Laden von Elektroautos flexibel an das Wetterangebot anpassen.“',
          },
        ],
        sprachbausteineIntro: 'Wählen Sie die korrekte B2-Formulierung zum Thema Nachhaltigkeit.',
        sprachbausteine: [
          {
            id: 'umw-b2-s1',
            gapNumber: 1,
            sentenceBefore: 'Die Klimakrise lässt sich nur bewältigen, ',
            sentenceAfter: ' Staaten weltweit verbindliche Ziele vereinbaren.',
            options: ['indem', 'obgleich', 'während'],
            correctIndex: 0,
            explanation:
              '„indem“ beschreibt das Mittel bzw. die Art und Weise (Instrumentalsatz), wie ein Ziel erreicht wird.',
          },
          {
            id: 'umw-b2-s2',
            gapNumber: 2,
            sentenceBefore: 'Viele Verbraucher sind zwar bereit, nachhaltiger einzukaufen, scheuen ',
            sentenceAfter: ' häufig vor den höheren Preisen zurück.',
            options: ['jedoch', 'deshalb', 'sondern'],
            correctIndex: 0,
            explanation:
              '„zwar …, jedoch …“ bildet einen präzisen konzessiven Gegensatz.',
          },
          {
            id: 'umw-b2-s3',
            gapNumber: 3,
            sentenceBefore: 'Durch den Ausbau des Schienennetzes könnte der CO2-Ausstoß erheblich verringert ',
            sentenceAfter: '.',
            options: ['werden', 'worden', 'würde'],
            correctIndex: 0,
            explanation:
              'Modalverb im Konjunktiv II + Passiv Infinitiv: „könnte … verringert werden“.',
          },
        ],
        writing: {
          taskType: 'Stellungnahme / Forumsbeitrag (Goethe & telc B2)',
          title: 'Sollten Kurzstreckenflüge innerhalb Deutschlands verboten werden?',
          situation:
            'In einem Nachrichtenportal wird diskutiert, ob Inlandsflüge unter 500 Kilometern zugunsten der Bahn verboten werden sollen. Schreiben Sie eine differenzierte Stellungnahme.',
          points: [
            'Positionieren Sie sich klar zu einem möglichen Verbot',
            'Begründen Sie die ökologische Problematik von Kurzstreckenflügen',
            'Benennen Sie Voraussetzungen, die die Bahn dafür erfüllen muss',
            'Ziehen Sie ein ausgewogenes Fazit',
          ],
          minWords: 150,
          maxWords: 220,
          structureOutline: [
            { step: '1. Einleitung & These', detail: 'Hoher CO2-Ausstoß pro Kilometer -> sinnvolle Lenkung Richtung Schiene.' },
            { step: '2. Ökologische Argumente', detail: 'Start- und Landephase verbrauchen unverhältnismäßig viel Kerosin.' },
            { step: '3. Gegenargumente / Bedingungen', detail: 'Unpünktlichkeit und hohe Preise der Bahn müssen zuerst gelöst werden.' },
            { step: '4. Fazit', detail: 'Verbot sinnvoll auf Strecken mit schneller, verlässlicher ICE-Verbindung.' },
          ],
          redemittel: [
            'In der aktuellen Debatte um',
            'Es steht außer Frage, dass',
            'Allerdings muss berücksichtigt werden, dass',
            'Eine zwingende Voraussetzung dafür ist',
            'Alles in allem plädiere ich dafür',
          ],
          requiredKeywords: ['kurzstreckenflüge', 'bahn', 'klima', 'pünktlichkeit', 'verbot'],
          modelSolution:
            'In der aktuellen Debatte um wirksamen Klimaschutz halte ich eine deutliche Einschränkung von Kurzstreckenflügen innerhalb Deutschlands für sinnvoll – vorausgesetzt, es existiert eine verlässliche Alternative auf der Schiene.\n\nEs steht außer Frage, dass Flugzeuge auf kurzen Distanzen im Vergleich zur Bahn ein Vielfaches an CO2 ausstoßen, da Start und Landung besonders viel Kerosin verbrauchen. Auf Strecken wie Frankfurt–Stuttgart oder Berlin–Hamburg lassen sich Reisen bereits heute problemlos mit dem Schnellzug zurücklegen.\n\nAllerdings muss berücksichtigt werden, dass viele Geschäftsreisende und Urlauber nur deshalb das Flugzeug wählen, weil die Bahn häufig unter Verspätungen, Zugausfällen und hohen Ticketpreisen leidet. Eine zwingende Voraussetzung für ein Verbot ist daher eine spürbare Verbesserung von Pünktlichkeit, Taktung und Preisgestaltung im Schienenverkehr sowie eine gute Anbindung an internationale Flughäfen.\n\nAlles in allem plädiere ich dafür, Inlandsflüge überall dort schrittweise abzuschaffen, wo eine direkte Zugverbindung unter vier Stunden zuverlässig verfügbar ist.',
        },
        speaking: {
          teil1: {
            title: 'Präsentation B2: Fast Fashion und ökologische Verantwortung',
            prompt: 'Erläutern Sie die Folgen von Billigmode für Umwelt und Arbeitsbedingungen und stellen Sie nachhaltige Alternativen vor.',
            structure: ['Einleitung', 'Probleme (Wasserverbrauch, Textilmüll)', 'Alternativen (Secondhand, Reparatur, Siegel)', 'Bewertung'],
            samplePresentation:
              'Kaum eine Branche wächst so schnell wie die sogenannte Fast Fashion. Jährlich landen Millionen Tonnen kaum getragener Kleidung im Müll, während die Produktion immense Mengen Wasser und Chemikalien verschlingt. Nachhaltige Alternativen sind Secondhand-Plattformen, Kleidertauschpartys sowie langlebige Naturmaterialien mit transparenten Gütesiegeln. Zwar sind fair produzierte Kleidungsstücke teurer, doch wer bewusster und seltener kauft, schont langfristig sowohl den Geldbeutel als auch das Klima.',
            examinerTip: 'Strukturieren Sie Ihren Vortrag mit klaren Ursache-Wirkung-Ketten.',
          },
          teil2: {
            title: 'Diskussion B2: Klimaschutz durch Verbote oder durch technische Innovation?',
            statement: '„Technische Erfindungen lösen den Klimawandel besser als staatliche Verbote.“',
            proArguments: ['Innovationen schaffen Akzeptanz und neue Arbeitsplätze.', 'Verbote lösen oft gesellschaftlichen Widerstand aus.'],
            contraArguments: ['Neue Technologien brauchen oft Jahrzehnte bis zur Marktreife.', 'Klare Grenzwerte setzen überhaupt erst den Anreiz für grüne Innovationen.'],
            redemittel: ['Beide Ansätze bedingen einander …', 'Reine Freiwilligkeit hat in der Vergangenheit gezeigt, dass …'],
            examinerTip: 'Verbinden Sie die beiden Pole am Ende zu einer reifen Synthese.',
          },
          teil3: {
            title: 'Planung B2: Nachhaltigkeitskonzept für ein Sprachinstitut',
            scenario: 'Ihr Institut möchte seinen ökologischen Fußabdruck innerhalb eines Jahres halbieren. Entwickeln Sie gemeinsam einen Maßnahmenplan.',
            planningPoints: ['Papierreduktion (digitale Skripte)', 'Energie & Beleuchtung', 'Ökostrom & Mülltrennung', 'Motivation von Dozenten und Lernenden'],
            dialogueTemplate: [
              { speaker: 'Kandidat A', line: 'Der größte Papierverbrauch entsteht bei uns durch tägliche Kopien. Wir könnten Übungsblätter künftig standardmäßig digital bereitstellen.' },
              { speaker: 'Kandidat B', line: 'Gute Maßnahme! Für Lernende ohne Tablet sollten wir aber weiterhin kleine Druckkontingente auf Recyclingpapier vorhalten.' },
              { speaker: 'Kandidat A', line: 'Stimmt, Inklusion bleibt wichtig. Zusätzlich könnten wir auf zertifizierten Ökostrom umsteigen und Bewegungsmelder in den Fluren installieren.' },
            ],
            examinerTip: 'Achten Sie auf realistische, umsetzbare Vorschläge statt abstrakter Parolen.',
          },
        },
        listening: {
          title: 'Fachbeitrag: Schwammstädte gegen Hitzewellen und Starkregen',
          context: 'Sie hören einen kurzen Radiobericht über klimafeste Stadtplanung.',
          durationHint: 'ca. 1:15 Min. · Deutsch (de-DE)',
          transcript:
            'Immer häufiger erleben europäische Städte im Sommer extreme Hitzeperioden und plötzlichen Starkregen. Asphaltierte Straßen und Betonplätze heizen sich stark auf und lassen Regenwasser kaum versickern, sodass Kanalisationen schnell überlastet sind. Die Lösung vieler Stadtplaner heißt „Schwammstadt“: Begrünte Dächer, entsiegelte Hinterhöfe, unterirdische Zisternen und schattenspendende Straßenbäume nehmen Regenwasser wie ein Schwamm auf. An heißen Tagen verdunstet das gespeicherte Wasser und kühlt die Umgebung spürbar ab. Zwar erfordert der Umbau erhebliche Investitionen, doch die Vermeidung von Hochwasserschäden spart den Kommunen langfristig Milliarden.',
          questions: [
            {
              id: 'umw-b2-h1',
              prompt: 'Wie funktioniert das Prinzip der „Schwammstadt“?',
              options: [
                'Alle Straßen werden komplett überdacht.',
                'Regenwasser wird durch Grünflächen, Bäume und Speicher aufgenommen und kühlt bei Hitze die Stadt.',
                'Regenwasser wird sofort aus der Stadt in Flüsse gepumpt.',
              ],
              correctIndex: 1,
              explanation:
                'Im Beitrag heißt es, begrünte Dächer, entsiegelte Flächen und Zisternen speichern Regenwasser, das an heißen Tagen verdunstet und kühlt.',
            },
            {
              id: 'umw-b2-h2',
              prompt: 'Wie werden die hohen Umbaukosten im Bericht bewertet?',
              options: [
                'Sie rechnen sich langfristig, weil teure Hochwasserschäden verhindert werden.',
                'Sie sind für alle Städte unbezahlbar.',
                'Sie werden komplett von Privatpersonen getragen.',
              ],
              correctIndex: 0,
              explanation:
                'Der letzte Satz betont: „doch die Vermeidung von Hochwasserschäden spart den Kommunen langfristig Milliarden.“',
            },
          ],
        },
      },
    },
  },

  // =========================================================================
  // 5. DIGITALISIERUNG, MEDIEN, INTERNET & SOZIALE NETZWERKE
  // =========================================================================
  {
    id: 'digitalisierung',
    order: 5,
    titleDe: 'Digitalisierung, Medien, Internet & soziale Netzwerke',
    shortTitle: 'Digital & Medien',
    subtitleDe: 'Smartphones, Social Media, Datenschutz, Fake News & Künstliche Intelligenz',
    keyVocab: [
      'der Datenschutz',
      'soziale Netzwerke',
      'die Bildschirmzeit',
      'die Medienkompetenz',
      'die Falschmeldung (Fake News)',
      'die Künstliche Intelligenz',
      'die ständige Erreichbarkeit',
      'Quellen kritisch prüfen',
    ],
    providerFocusNote: {
      telc: 'Hochfrequentes Prüfungsthema in B1 und B2 (Smartphone-Nutzung, digitale Behördengänge, Online-Kurse).',
      goethe: 'Sehr häufig als Forumsbeitrag (Social Media bei Jugendlichen, KI in der Schule) und Sprechen Teil 1.',
      oesd: 'Stark vertreten in Meinungsartikeln zu Medienkonsum, Datenschutz und digitaler Kommunikation.',
    },
    levels: {
      B1: {
        level: 'B1',
        readingTitle: 'Digital Detox: Eine Woche ohne Smartphone im Selbsttest',
        readingSourceLabel: 'Prüfungstext B1 · Medien & Alltag',
        readingPassage:
          'Im Durchschnitt schauen Menschen in Deutschland mehr als fünfzigmal am Tag auf ihr Smartphone. Die Studentin Lena Hofstetter wollte herausfinden, wie sich eine ganze Woche ohne mobiles Internet anfühlt. Für ihr Experiment nutzte sie nur ein einfaches altes Handy zum Telefonieren und legte das Smartphone in eine Schublade. Die ersten beiden Tage fielen ihr überraschend schwer: Immer wieder griff sie automatisch in die Jackentasche, wenn sie auf die Straßenbahn wartete, und hatte Angst, wichtige Nachrichten in der Uni-Gruppe zu verpassen. Ab dem dritten Tag veränderte sich jedoch ihr Alltag spürbar. Sie las wieder abends ein Buch, schlief ruhiger und unterhielt sich intensiver mit ihren Mitbewohnern. Ganz auf das Smartphone verzichten möchte Lena künftig nicht, aber sie hat feste Handy-Zeiten eingeführt und alle unnötigen Benachrichtigungen abgeschaltet.',
        readingQuestions: [
          {
            id: 'dig-b1-r1',
            prompt: 'Wie erging es Lena in den ersten zwei Tagen ihres Experiments?',
            options: [
              'Sie fand die Umstellung sofort völlig mühelos.',
              'Sie griff aus Gewohnheit nach dem Handy und sorgte sich, etwas zu verpassen.',
              'Sie brach das Experiment am zweiten Tag ab.',
            ],
            correctIndex: 1,
            explanation:
              'Im Text steht, die ersten beiden Tage fielen ihr schwer: sie griff automatisch in die Tasche und hatte Angst, Nachrichten zu verpassen.',
          },
          {
            id: 'dig-b1-r2',
            prompt: 'Was hat Lena nach der Woche an ihrem Verhalten geändert?',
            options: [
              'Sie hat ihr Smartphone verkauft.',
              'Sie nutzt das Smartphone wieder genauso oft wie früher.',
              'Sie hat feste Zeiten festgelegt und unnötige Benachrichtigungen deaktiviert.',
            ],
            correctIndex: 2,
            explanation:
              'Im Schlusssatz steht: „sie hat feste Handy-Zeiten eingeführt und alle unnötigen Benachrichtigungen abgeschaltet.“',
          },
        ],
        sprachbausteineIntro: 'Ergänzen Sie die Ratschläge zum sicheren Umgang mit dem Internet (B1).',
        sprachbausteine: [
          {
            id: 'dig-b1-s1',
            gapNumber: 1,
            sentenceBefore: 'Man sollte niemals dasselbe Passwort ',
            sentenceAfter: ' verschiedene Internetkonten verwenden.',
            options: ['für', 'über', 'auf'],
            correctIndex: 0,
            explanation: 'Korrekte Präposition: „verwenden für + Akkusativ“.',
          },
          {
            id: 'dig-b1-s2',
            gapNumber: 2,
            sentenceBefore: 'Bevor man eine Nachricht in sozialen Netzwerken teilt, sollte man prüfen, ',
            sentenceAfter: ' die Quelle seriös ist.',
            options: ['dass', 'ob', 'weil'],
            correctIndex: 1,
            explanation:
              'Bei einer indirekten Ja/Nein-Frage („Ist die Quelle seriös?“) steht die Konjunktion „ob“.',
          },
          {
            id: 'dig-b1-s3',
            gapNumber: 3,
            sentenceBefore: 'Viele Kinder verbringen zu viel Zeit am Bildschirm, ',
            sentenceAfter: ' ihre Augen und ihre Konzentration leiden.',
            options: ['wodurch', 'trotzdem', 'denn'],
            correctIndex: 0,
            explanation:
              '„wodurch“ leitet einen weiterführenden Nebensatz (Folge mit Verb am Ende) ein.',
          },
        ],
        writing: {
          taskType: 'Persönliche / Halbformelle E-Mail (B1)',
          title: 'Meinung zum Smartphone-Verbot in der Schule',
          situation:
            'In einem Eltern- und Schülerforum wird gefragt, ob Handys in der Schule tagsüber ausgeschaltet bleiben sollten. Schreiben Sie Ihren Beitrag.',
          points: [
            'Schreiben Sie, ob Sie für oder gegen ein Verbot sind',
            'Nennen Sie Vorteile von Smartphones beim Lernen',
            'Erklären Sie mögliche Probleme im Unterricht',
            'Machen Sie einen realistischen Kompromissvorschlag',
          ],
          minWords: 85,
          maxWords: 145,
          structureOutline: [
            { step: '1. Einstieg & Position', detail: 'Klare Haltung: Im Unterricht aus, gezielte Nutzung erlaubt.' },
            { step: '2. Probleme', detail: 'Ablenkung, schlechtere Konzentration, weniger Gespräche in der Pause.' },
            { step: '3. Vorteile', detail: 'Wörterbücher, Recherche, Lern-Apps.' },
            { step: '4. Kompromiss', detail: 'Handy-Parkplatz im Klassenzimmer; Nutzung nur auf Anweisung der Lehrkraft.' },
          ],
          redemittel: [
            'Zum Thema Handyverbot möchte ich sagen',
            'Einerseits sind Smartphones praktisch',
            'Andererseits lenken sie',
            'Als guten Kompromiss schlage ich vor',
            'Meiner Meinung nach',
          ],
          requiredKeywords: ['smartphone', 'unterricht', 'ablenkung', 'lernen', 'kompromiss'],
          modelSolution:
            'Zum Thema Smartphone-Verbot in der Schule möchte ich sagen, dass ich klare Regeln sehr sinnvoll finde.\n\nEinerseits sind Smartphones beim Lernen durchaus hilfreich, zum Beispiel für schnelle Recherche, digitale Wörterbücher oder interaktive Lern-Apps. Andererseits führen ständige Nachrichten zu starker Ablenkung im Unterricht, und in den Pausen reden die Schüler oft weniger miteinander, weil alle nur auf den Bildschirm schauen.\n\nAls guten Kompromiss schlage ich vor, dass Handys während des Unterrichts lautlos in einer Box liegen und nur dann benutzt werden dürfen, wenn die Lehrkraft eine digitale Aufgabe stellt. Meiner Meinung nach lernen Jugendliche so einen verantwortungsvollen Umgang mit Medien.',
        },
        speaking: {
          teil1: {
            title: 'Vortrag B1: Soziale Netzwerke – Kontakt halten oder Zeitverschwendung?',
            prompt: 'Sprechen Sie über Ihre Nutzung sozialer Medien, Vor- und Nachteile und Ihre Empfehlung.',
            structure: ['Einleitung', 'Eigene Nutzung', 'Chancen (Familie im Ausland, Lerngruppen)', 'Risiken (Zeitverlust, Datenschutz) & Fazit'],
            samplePresentation:
              'Heute spreche ich über soziale Netzwerke. Für Menschen, deren Familie im Ausland lebt, sind Plattformen wie WhatsApp oder Instagram wunderbar, um täglich in Kontakt zu bleiben. Außerdem nutze ich Lerngruppen, um Deutsch zu üben. Der Nachteil ist allerdings, dass man oft stundenlang kurze Videos schaut und wertvolle Lernzeit verliert. Ich empfehle daher, ein tägliches Zeitlimit einzustellen.',
            examinerTip: 'Verwenden Sie konkrete Zeitangaben und echte Nutzungsbeispiele.',
          },
          teil2: {
            title: 'Diskussion B1: Sind gedruckte Zeitungen und Bücher bald überflüssig?',
            statement: '„In zehn Jahren liest niemand mehr gedruckte Bücher.“',
            proArguments: ['E-Books sparen Platz und sind unterwegs sofort verfügbar.', 'Online-Nachrichten sind aktueller als Tageszeitungen.'],
            contraArguments: ['Viele Menschen entspannen besser mit echtem Papier ohne Bildschirmlicht.', 'Gedruckte Bücher bleiben beliebte Geschenke.'],
            redemittel: ['Das glaube ich eher nicht, denn …', 'Zwar sind E-Books praktisch, aber …'],
            examinerTip: 'Halten Sie Blickkontakt und reagieren Sie spontan auf die Argumente Ihres Partners.',
          },
          teil3: {
            title: 'Gemeinsam planen: Kurs-Workshop „Sicher im Internet“',
            scenario: 'Ihre Kursgruppe möchte älteren Nachbarn in einem kleinen Workshop erklären, wie sie sicher im Internet surfen.',
            planningPoints: ['Themen des Workshops', 'Wann und wo?', 'Geräte und Materialien', 'Wie machen wir Werbung?'],
            dialogueTemplate: [
              { speaker: 'Kandidat A', line: 'Für unseren Internet-Workshop sollten wir drei einfache Themen wählen: sichere Passwörter, Online-Betrug erkennen und Videotelefonie.' },
              { speaker: 'Kandidat B', line: 'Perfekt! Wir könnten den Workshop am Samstagnachmittag im Bürgerzentrum anbieten und eine kurze gedruckte Anleitung mit großen Buchstaben austeilen.' },
              { speaker: 'Kandidat A', line: 'Das ist sehr hilfreich. Ich hänge Zettel beim Bäcker und in der Apotheke aus.' },
            ],
            examinerTip: 'Denken Sie an praktische Details für die Zielgruppe (große Schrift, langsames Tempo).',
          },
        },
        listening: {
          title: 'Verbrauchertipp: Vorsicht vor Phishing-Nachrichten',
          context: 'Sie hören eine Warnung der Verbraucherzentrale zum sicheren Online-Banking.',
          durationHint: 'ca. 1:05 Min. · Deutsch (de-DE)',
          transcript:
            'Immer wieder erhalten Bürger täuschend echt aussehende E-Mails oder SMS, die angeblich von ihrer Bank oder einem Paketdienst stammen. Häufig behaupten die Absender, das Konto werde innerhalb von 24 Stunden gesperrt, wenn man nicht sofort auf einen Link klickt und seine Daten bestätigt. Genau dieser künstliche Zeitdruck ist ein typisches Warnsignal für Betrug. Seriöse Banken fragen niemals per E-Mail oder SMS nach Passwörtern oder PIN-Nummern. Löschen Sie verdächtige Nachrichten sofort und rufen Sie bei Unsicherheit direkt über die offizielle Telefonnummer Ihrer Bank an.',
          questions: [
            {
              id: 'dig-b1-h1',
              prompt: 'Woran erkennt man laut dem Beitrag häufig eine betrügerische Nachricht?',
              options: [
                'An künstlichem Zeitdruck und der Aufforderung, Daten über einen Link einzugeben.',
                'Daran, dass sie immer nachts geschickt wird.',
                'Daran, dass sie keinen Betreff hat.',
              ],
              correctIndex: 0,
              explanation:
                'Die Verbraucherzentrale nennt den künstlichen Zeitdruck (Kontosperrung in 24 Stunden) und Links zur Dateneingabe als typisches Warnsignal.',
            },
            {
              id: 'dig-b1-h2',
              prompt: 'Wie soll man reagieren, wenn man unsicher ist?',
              options: [
                'Auf die E-Mail antworten und nachfragen.',
                'Den Link kurz öffnen, aber nichts eintippen.',
                'Die Nachricht löschen und direkt die offizielle Nummer der Bank anrufen.',
              ],
              correctIndex: 2,
              explanation:
                'Im Schlusssatz heißt es: „Löschen Sie verdächtige Nachrichten sofort und rufen Sie bei Unsicherheit direkt über die offizielle Telefonnummer Ihrer Bank an.“',
            },
          ],
        },
      },
      B2: {
        level: 'B2',
        readingTitle: 'Künstliche Intelligenz in Redaktionen: Effizienzgewinn auf Kosten des Vertrauens?',
        readingSourceLabel: 'Prüfungstext B2 · Medienethik & Technologie',
        readingPassage:
          'Textgenerierende KI-Systeme halten zunehmend Einzug in Medienhäuser und Nachrichtenredaktionen. Standardisierte Meldungen wie Börsenkurse, Wetterberichte oder Sporttabellen werden vielerorts bereits automatisiert erstellt, sodass Journalisten mehr Zeit für aufwendige Hintergrundrecherchen gewinnen sollen. Kritiker aus der Medienwissenschaft beobachten diese Entwicklung jedoch mit Sorge. Da KI-Modelle auf statistischen Wahrscheinlichkeiten basieren, können sie überzeugend klingende, aber sachlich falsche Aussagen erfinden – ein Phänomen, das als Halluzinieren bezeichnet wird. Gelangen ungeprüfte Inhalte in Umlauf, droht ein nachhaltiger Vertrauensverlust in seriösen Journalismus. Besonders heikel ist der Einsatz synthetischer Bilder und Stimmen, die sich kaum noch von echten Aufnahmen unterscheiden lassen. Fachverbände fordern daher eine verbindliche Kennzeichnungspflicht für KI-generierte Inhalte sowie strikte redaktionelle Endkontrollen durch menschliche Fachkräfte.',
        readingQuestions: [
          {
            id: 'dig-b2-r1',
            prompt: 'Welches Ziel verfolgen Redaktionen mit dem Einsatz von KI bei Standardmeldungen?',
            options: [
              'Alle menschlichen Journalisten sofort zu entlassen.',
              'Redakteuren mehr Zeit für tiefgehende Recherchen zu verschaffen.',
              'Ausschließlich Unterhaltungsromane zu schreiben.',
            ],
            correctIndex: 1,
            explanation:
              'Im Text heißt es: „sodass Journalisten mehr Zeit für aufwendige Hintergrundrecherchen gewinnen sollen.“',
          },
          {
            id: 'dig-b2-r2',
            prompt: 'Was fordern Fachverbände zum Schutz der Glaubwürdigkeit?',
            options: [
              'Ein weltweites Verbot digitaler Zeitungen.',
              'Klare Kennzeichnung von KI-Inhalten und menschliche Endkontrollen.',
              'Dass Leser selbst prüfen müssen, ob Texte erfunden sind.',
            ],
            correctIndex: 1,
            explanation:
              'Am Textende werden eine verbindliche Kennzeichnungspflicht sowie strikte redaktionelle Endkontrollen durch Menschen gefordert.',
          },
        ],
        sprachbausteineIntro: 'Ergänzen Sie den B2-Text zur digitalen Verwaltung.',
        sprachbausteine: [
          {
            id: 'dig-b2-s1',
            gapNumber: 1,
            sentenceBefore: 'Die Digitalisierung von Behördengängen trägt dazu bei, lange Wartezeiten ',
            sentenceAfter: '.',
            options: ['abzubauen', 'abbauen', 'abgebaut'],
            correctIndex: 0,
            explanation:
              'Bei trennbaren Verben steht „zu“ zwischen Präfix und Stamm: „ab-zu-bauen“.',
          },
          {
            id: 'dig-b2-s2',
            gapNumber: 2,
            sentenceBefore: 'In ',
            sentenceAfter: ' Hinblick auf den Datenschutz gelten in der Europäischen Union besonders strenge Vorschriften.',
            options: ['diesem', 'dieser', 'dieses'],
            correctIndex: 0,
            explanation: '„der Hinblick“ ist maskulin, Dativ nach „in“ -> „In diesem Hinblick“.',
          },
          {
            id: 'dig-b2-s3',
            gapNumber: 3,
            sentenceBefore: 'Je stärker Algorithmen unsere Nachrichtenauswahl steuern, desto wichtiger ',
            sentenceAfter: ' eine fundierte Medienkompetenz.',
            options: ['wird', 'werden', 'würden'],
            correctIndex: 0,
            explanation: 'Das Subjekt „eine fundierte Medienkompetenz“ steht im Singular -> „wird“.',
          },
        ],
        writing: {
          taskType: 'Erörterung / Stellungnahme (Goethe & ÖSD B2)',
          title: 'Künstliche Intelligenz beim Fremdsprachenlernen – Chance oder Risiko?',
          situation:
            'In einem Bildungsblog wird kontrovers diskutiert, ob KI-Übersetzer und Chatbots das eigenständige Sprachenlernen fördern oder ersetzen. Schreiben Sie einen fundierten Beitrag.',
          points: [
            'Legen Sie Ihren Standpunkt klar dar',
            'Nennen Sie konkrete Lernvorteile durch KI-Tools',
            'Zeigen Sie Grenzen und Risiken bei übermäßiger Nutzung auf',
            'Erklären Sie, warum menschliche Lehrkräfte unverzichtbar bleiben',
          ],
          minWords: 150,
          maxWords: 220,
          structureOutline: [
            { step: '1. Einleitung & These', detail: 'KI ist ein wertvolles Hilfsmittel, ersetzt aber kein eigenes Lernen.' },
            { step: '2. Chancen', detail: 'Sofortiges Feedback zu Grammatik, Vokabeltraining rund um die Uhr.' },
            { step: '3. Risiken', detail: 'Passives Kopieren von Texten, Verlust echter Sprachsicherheit in Prüfungen.' },
            { step: '4. Rolle der Lehrkraft & Fazit', detail: 'Empathie, Kulturverständnis und gezielte Motivation durch Dozenten.' },
          ],
          redemittel: [
            'Künstliche Intelligenz verändert derzeit',
            'Ein unbestreitbarer Vorteil besteht darin, dass',
            'Gleichzeitig birgt eine unkritische Nutzung die Gefahr',
            'Darüber hinaus bleibt die menschliche Begleitung',
            'Abschließend lässt sich sagen',
          ],
          requiredKeywords: ['intelligenz', 'sprachenlernen', 'feedback', 'risiko', 'lehrkräfte'],
          modelSolution:
            'Künstliche Intelligenz verändert derzeit das Fremdsprachenlernen tiefgreifend. Meiner Ansicht nach stellen KI-Werkzeuge eine hervorragende Ergänzung dar, sofern sie bewusst und aktiv eingesetzt werden.\n\nEin unbestreitbarer Vorteil besteht darin, dass Lernende rund um die Uhr sofortiges Feedback zu Grammatik, Wortschatz und Satzbau erhalten. Gerade beim selbstständigen Üben lassen sich typische Fehler schnell erkennen und korrigieren.\n\nGleichzeitig birgt eine unkritische Nutzung das Risiko, dass Lernende Texte lediglich übersetzen oder fertig generieren lassen, ohne eigene Formulierungen zu trainieren. In einer realen Prüfungssituation oder im Berufsalltag fällt diese fehlende Sprachsicherheit sofort auf.\n\nDarüber hinaus bleiben erfahrene Lehrkräfte unverzichtbar, weil sie individuelle Lernblockaden erkennen, kulturelle Feinheiten vermitteln und persönlich motivieren können. Abschließend lässt sich sagen, dass KI das Sprachenlernen spürbar beschleunigen kann, aber das eigene Denken und die Begleitung durch Menschen niemals ersetzen darf.',
        },
        speaking: {
          teil1: {
            title: 'Präsentation B2: Datenschutz vs. Komfort in der digitalen Welt',
            prompt: 'Erläutern Sie, wo wir im Alltag Daten preisgeben, welche Risiken bestehen und wie man sich sinnvoll schützt.',
            structure: ['Einleitung', 'Alltagsbeispiele (Apps, Kundenkarten, Smart-Home)', 'Risiken (Datenhandel, Profiling)', 'Schutzmaßnahmen & Fazit'],
            samplePresentation:
              'Jeden Tag tauschen wir persönliche Daten gegen digitalen Komfort – sei es bei kostenlosen Apps, Navigationsdiensten oder Bonusprogrammen im Supermarkt. Viele Nutzer übersehen dabei, dass aus Standort- und Kaufdaten detaillierte Persönlichkeitsprofile erstellt werden können. Wirksame Gegenmaßnahmen sind datensparsame Einstellungen, Zwei-Faktor-Authentifizierung und das bewusste Prüfen von App-Berechtigungen. Datenschutz bedeutet keinen Verzicht auf Fortschritt, sondern digitale Selbstbestimmung.',
            examinerTip: 'Nutzen Sie präzisen B2-Wortschatz wie „digitale Selbstbestimmung“, „Datensparsamkeit“ und „Nutzerprofil“.',
          },
          teil2: {
            title: 'Diskussion B2: Sollte es ein Mindestalter von 16 Jahren für soziale Netzwerke geben?',
            statement: '„Jugendliche unter 16 Jahren sollten keinen Zugang zu Social Media haben.“',
            proArguments: ['Schutz vor Cybermobbing, Schlafmangel und unrealistischen Schönheitsidealen.', 'Konzentrationsfähigkeit in der Schule wird gestärkt.'],
            contraArguments: ['Alterskontrollen lassen sich technisch leicht umgehen.', 'Besser ist frühzeitige Medienerziehung in Schule und Familie.'],
            redemittel: ['Aus Jugendschutzperspektive ist das nachvollziehbar, dennoch …', 'Entscheidend ist die praktische Umsetzbarkeit …'],
            examinerTip: 'Stellen Sie sowohl Schutzinteressen als auch praktische Machbarkeit gegenüber.',
          },
          teil3: {
            title: 'Planung B2: Digitaler Leitfaden für eine neue Online-Lerngruppe',
            scenario: 'Sie gründen eine internationale B2-Prüfungsvorbereitungsgruppe online. Legen Sie gemeinsam verbindliche Regeln und Tools fest.',
            planningPoints: ['Videokonferenz-Plattform & feste Termine', 'Gemeinsame Dokumentenablage', 'Regeln für Kameras & Pünktlichkeit', 'Umgang mit Datenschutz'],
            dialogueTemplate: [
              { speaker: 'Kandidat A', line: 'Damit unsere Online-Gruppe effizient bleibt, sollten wir zweimal wöchentlich zu festen Zeiten üben und die Kameras einschalten.' },
              { speaker: 'Kandidat B', line: 'Einverstanden – Mimik ist beim Sprechen extrem wichtig. Außerdem sollten wir vereinbaren, dass keine Sitzungen ohne Zustimmung aufgezeichnet werden.' },
              { speaker: 'Kandidat A', line: 'Unbedingt! Und für unsere Übungsbriefe nutzen wir einen gemeinsamen geschützten Ordner.' },
            ],
            examinerTip: 'Nennen Sie konkrete Regeln für Verbindlichkeit und Datenschutz.',
          },
        },
        listening: {
          title: 'Interview: Medienkompetenz gegen Desinformation',
          context: 'Sie hören ein Interview mit einer Journalistin über den Umgang mit Falschmeldungen im Netz.',
          durationHint: 'ca. 1:15 Min. · Deutsch (de-DE)',
          transcript:
            'Interviewer: Frau Kaya, warum verbreiten sich Falschmeldungen in sozialen Medien oft schneller als seriöse Korrekturen? Frau Kaya: Weil Desinformation gezielt starke Emotionen wie Empörung oder Angst anspricht. Wer wütend ist, klickt auf „Teilen“, bevor er die Quelle prüft. Interviewer: Welche einfache Regel hilft im Alltag? Frau Kaya: Die Drei-Sekunden-Regel: Kurz innehalten, das Impressum prüfen und schauen, ob mindestens zwei unabhängige, anerkannte Medien ebenfalls über das Ereignis berichten. Wenn eine sensationelle Nachricht nirgendwo sonst auftaucht, ist größte Vorsicht geboten.',
          questions: [
            {
              id: 'dig-b2-h1',
              prompt: 'Warum werden Falschmeldungen laut Frau Kaya besonders schnell geteilt?',
              options: [
                'Weil sie gezielt starke Emotionen wie Wut oder Angst auslösen.',
                'Weil sie immer kürzer als zehn Wörter sind.',
                'Weil sie von Behörden verschickt werden.',
              ],
              correctIndex: 0,
              explanation:
                'Sie erklärt: „Weil Desinformation gezielt starke Emotionen wie Empörung oder Angst anspricht.“',
            },
            {
              id: 'dig-b2-h2',
              prompt: 'Was empfiehlt Frau Kaya zur Überprüfung einer sensationellen Meldung?',
              options: [
                'Sie sofort an Freunde weiterzuleiten, um deren Meinung zu hören.',
                'Das Impressum zu prüfen und zu schauen, ob mindestens zwei unabhängige seriöse Medien ebenfalls berichten.',
                'Nur auf die Anzahl der Likes zu achten.',
              ],
              correctIndex: 1,
              explanation:
                'Sie nennt das Prüfen des Impressums und den Abgleich mit mindestens zwei unabhängigen, anerkannten Medien.',
            },
          ],
        },
      },
    },
  },
];
