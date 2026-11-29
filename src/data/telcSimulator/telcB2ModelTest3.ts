import { TelcSimExamSet } from '../../types/telcSimulator';

export const TELC_B2_MODEL_TEST_3: TelcSimExamSet = {
  id: 'telc-b2-modelltest-3',
  title: 'telc Deutsch B2 – Modelltest 3 (Komplett)',
  subtitle:
    'Komplette Original-Prüfung: Schlaf & Gesundheit, Ehrenamt, Stadtbegrünung, pflanzliche Ernährung, Info-Texte A–L, Sprachbausteine (Karim Mansouri & Nadia Chraibi) & Schriftlicher Ausdruck',
  level: 'B2',
  durationMinutes: 90,
  isBuiltIn: true,
  lv1: {
    instruction:
      'Lesen Sie zuerst die zehn Überschriften. Lesen Sie dann die fünf Texte und entscheiden Sie, welcher Text (1–5) am besten zu welcher Überschrift (A–J) passt. Sie dürfen jede Überschrift nur einmal verwenden.',
    headings: [
      { letter: 'A', text: 'Immer mehr Jugendliche verzichten komplett auf das Smartphone' },
      {
        letter: 'B',
        text: 'Schlafmangel beeinträchtigt die Leistungsfähigkeit im Alltag erheblich',
      },
      {
        letter: 'C',
        text: 'Warum der öffentliche Nahverkehr in Großstädten bald kostenlos wird',
      },
      {
        letter: 'D',
        text: 'Ehrenamtliches Engagement stärkt das Gemeinschaftsgefühl und hilft bei der Jobsuche',
      },
      {
        letter: 'E',
        text: 'Stadtbewohner setzen im Alltag zunehmend auf Alternativen zum eigenen Auto',
      },
      {
        letter: 'F',
        text: 'Wie städtische Grünflächen das Klima im Sommer spürbar verbessern',
      },
      {
        letter: 'G',
        text: 'Flexibles Arbeiten von zu Hause bringt Vorteile, erfordert aber klare Grenzen',
      },
      { letter: 'H', text: 'Viele Arbeitnehmer wünschen sich längere Mittagspausen im Büro' },
      {
        letter: 'I',
        text: 'Warum Parkanlagen in deutschen Innenstädten zunehmend geschlossen werden',
      },
      {
        letter: 'J',
        text: 'Freiwilligenarbeit im Ausland wird für Rentner immer unattraktiver',
      },
    ],
    texts: [
      {
        id: 1,
        text: 'Wer regelmäßig weniger als sechs Stunden pro Nacht schläft, merkt die Folgen meist schon am nächsten Morgen: Die Konzentration lässt nach, kleine Fehler häufen sich und die Geduld im Umgang mit Kollegen sinkt. Mediziner weisen darauf hin, dass dauerhafter Schlafentzug nicht nur die berufliche Produktivität mindert, sondern langfristig auch das Risiko für Herz-Kreislauf-Erkrankungen und Konzentrationsstörungen deutlich erhöht.',
        correctHeading: 'B',
        explanation:
          'Text 1 beschreibt die Folgen von regelmäßigem Schlafmangel auf Konzentration, Produktivität und Gesundheit – genau Überschrift B.',
      },
      {
        id: 2,
        text: 'Ob im Sportverein, bei der Tafel oder in der Nachbarschaftshilfe – Millionen Menschen engagieren sich in ihrer Freizeit unentgeltlich für andere. Neben dem guten Gefühl, etwas Sinnvolles zu tun, profitieren besonders junge Erwachsene davon: Personalverantwortliche achten bei Bewerbungen zunehmend auf soziales Engagement, weil es Teamfähigkeit und Verantwortungsbewusstsein zeigt.',
        correctHeading: 'D',
        explanation:
          'Unentgeltliches Engagement hilft der Gemeinschaft und wird von Personalverantwortlichen bei Bewerbungen geschätzt – das entspricht Überschrift D.',
      },
      {
        id: 3,
        text: 'In dicht bebauten Innenstädten heizen sich Asphalt und Beton im Sommer besonders stark auf. Stadtplaner setzen daher verstärkt auf begrünte Dächer, kleine Stadtparks und breite Baumalleen. Messungen zeigen, dass solche grünen Oasen die Lufttemperatur an heißen Tagen um mehrere Grad senken und gleichzeitig Feinstaub aus der Luft filtern.',
        correctHeading: 'F',
        explanation:
          'Begrünte Dächer, Stadtparks und Baumalleen senken die Sommertemperatur und filtern Feinstaub – passend zu Überschrift F.',
      },
      {
        id: 4,
        text: 'Das Arbeiten in den eigenen vier Wänden spart viel Zeit auf dem Arbeitsweg und ermöglicht eine bessere Vereinbarkeit von Familie und Beruf. Allerdings berichten viele Beschäftigte, dass ihnen ohne festen Arbeitsplatz im Büro der direkte Austausch mit dem Team fehlt und die Grenze zwischen Feierabend und Erreichbarkeit oft verschwimmt. Experten raten daher zu festen Arbeitszeiten und einem klar abgetrennten Arbeitsbereich.',
        correctHeading: 'G',
        explanation:
          'Homeoffice bietet Zeitersparnis und Flexibilität, braucht aber feste Arbeitszeiten und klare Abgrenzung zum Feierabend – genau Überschrift G.',
      },
      {
        id: 5,
        text: 'Ein eigener Pkw wird in vielen deutschen Metropolen immer seltener genutzt. Stattdessen greifen Berufspendler auf gut ausgebaute U-Bahn-Netze, Leihfahrräder und Carsharing-Angebote zurück. Obwohl die Ticketpreise im Nahverkehr zuletzt gestiegen sind, schätzen viele Bürger vor allem, dass sie im Berufsverkehr keinen Parkplatz suchen müssen und die Umwelt schonen.',
        correctHeading: 'E',
        explanation:
          'Berufspendler nutzen in Metropolen zunehmend U-Bahn, Leihfahrräder und Carsharing statt des eigenen Autos – exakt Überschrift E.',
      },
    ],
  },
  lv2: {
    instruction:
      'Lesen Sie den folgenden Text und entscheiden Sie, welche Lösung (a, b oder c) jeweils richtig ist.',
    title: 'Ernährung im Trend: Was hinter dem Boom pflanzlicher Lebensmittel steckt',
    subtitle: 'Flexitarier, verbesserte Produktqualität und kritische Hinweise von Verbraucherschützern',
    paragraphs: [
      'In deutschen Supermärkten hat sich das Angebot in den vergangenen Jahren sichtbar verändert. Wo früher nur wenige Sojaprodukte im Kühlregal standen, finden Kunden heute eine breite Auswahl an pflanzlichen Alternativen zu Milch, Käse, Wurst und Fleisch. Auffällig ist dabei, dass nicht nur Vegetarier und Veganer zu diesen Produkten greifen. Laut aktuellen Verbraucherumfragen bezeichnen sich immer mehr Menschen als sogenannte Flexitarier – sie essen zwar gelegentlich Fleisch, möchten ihren Konsum aber bewusst reduzieren.',
      'Die Gründe dafür sind vielfältig: Viele Verbraucher achten stärker auf ihre Gesundheit, andere möchten durch eine klimafreundlichere Ernährung ihren ökologischen Fußabdruck verkleinern oder das Tierwohl unterstützen. Gleichzeitig hat sich die Qualität der Ersatzprodukte stark verbessert, sodass Geschmack und Konsistenz den tierischen Vorbildern immer ähnlicher werden. Verbraucherschützer raten jedoch dazu, beim Einkauf genau auf die Zutatenliste zu schauen. Manche stark verarbeitete Fleischersatzprodukte enthalten viel Salz, Zucker oder Zusatzstoffe und sind daher nicht automatisch gesünder als unverarbeitete Lebensmittel wie Hülsenfrüchte, Nüsse oder frisches Gemüse.',
    ],
    questions: [
      {
        id: 6,
        numberLabel: '6',
        question: 'Wer kauft laut Umfragen heute vor allem pflanzliche Ersatzprodukte?',
        options: {
          a: 'Ausschließlich Menschen, die komplett auf tierische Produkte verzichten.',
          b: 'Auch viele Verbraucher, die ihren Fleischkonsum lediglich einschränken wollen.',
          c: 'Vor allem ältere Menschen aus gesundheitlichen Gründen.',
        },
        correctOption: 'b',
        explanation:
          'Im Text heißt es, dass nicht nur Vegetarier und Veganer zugreifen, sondern immer mehr Flexitarier, die ihren Fleischkonsum bewusst reduzieren möchten.',
      },
      {
        id: 7,
        numberLabel: '7',
        question: 'Welcher Grund wird im Text NICHT für den Kauf pflanzlicher Produkte genannt?',
        options: {
          a: 'Der Wunsch, das Klima und die Umwelt zu schützen.',
          b: 'Die deutlich niedrigeren Preise im Vergleich zu Fleisch.',
          c: 'Ein gestiegenes Bewusstsein für Gesundheit und Tierschutz.',
        },
        correctOption: 'b',
        explanation:
          'Gesundheit, Klimaschutz und Tierwohl werden ausdrücklich genannt – von niedrigeren Preisen gegenüber Fleisch ist im Text keine Rede.',
      },
      {
        id: 8,
        numberLabel: '8',
        question: 'Was hat sich bei den pflanzlichen Alternativen in den letzten Jahren geändert?',
        options: {
          a: 'Sie schmecken inzwischen deutlich besser und ähneln stärker dem Original.',
          b: 'Sie werden nur noch in speziellen Bioläden verkauft.',
          c: 'Sie enthalten grundsätzlich keine Gewürze oder Salz mehr.',
        },
        correctOption: 'a',
        explanation:
          'Laut Text hat sich die Qualität stark verbessert, „sodass Geschmack und Konsistenz den tierischen Vorbildern immer ähnlicher werden“.',
      },
      {
        id: 9,
        numberLabel: '9',
        question: 'Worauf weisen Verbraucherschützer beim Einkauf hin?',
        options: {
          a: 'Dass pflanzliche Produkte immer teurer sind als frisches Gemüse.',
          b: 'Dass fertige Ersatzprodukte oft unerwünschte Inhaltsstoffe wie viel Salz enthalten können.',
          c: 'Dass Hülsenfrüchte und Nüsse schwer verdaulich sind.',
        },
        correctOption: 'b',
        explanation:
          'Stark verarbeitete Fleischersatzprodukte können laut Verbraucherschützern viel Salz, Zucker oder Zusatzstoffe enthalten.',
      },
      {
        id: 10,
        numberLabel: '10',
        question: 'Welche Empfehlung lässt sich aus dem letzten Satz ableiten?',
        options: {
          a: 'Man sollte vor dem Kauf die Angaben zu den Inhaltsstoffen prüfen.',
          b: 'Man sollte komplett auf pflanzliche Produkte verzichten.',
          c: 'Man sollte nur noch tiefgekühlte Fertiggerichte kaufen.',
        },
        correctOption: 'a',
        explanation:
          'Verbraucherschützer raten dazu, beim Einkauf genau auf die Zutatenliste zu schauen und Zusatzstoffe zu prüfen.',
      },
    ],
  },
  lv3: {
    instruction:
      'Lesen Sie zuerst die zehn Situationen (11–20) und dann die zwölf Info-Texte (A–L). Welcher Info-Text passt zu welcher Situation? Sie können jeden Info-Text nur einmal verwenden. Manchmal gibt es keine Lösung. Markieren Sie dann X.',
    ads: [
      {
        letter: 'A',
        title: 'DRK Bildungszentrum',
        content:
          'Amtlich anerkannter Erste-Hilfe-Kurs für Führerscheinbewerber und Betriebshelfer. Jeden Samstag von 9:00 bis 16:30 Uhr. Anmeldung online.',
      },
      {
        letter: 'B',
        title: 'Sprach-Tandem Café International',
        content:
          'Jeden Dienstag ab 19 Uhr treffen sich Muttersprachler verschiedener Sprachen (u. a. Spanisch, Französisch, Arabisch, Deutsch) zum lockeren Austausch.',
      },
      {
        letter: 'C',
        title: 'Fotostudio Lichtblick',
        content:
          'Bewerbungsbilder vom Profi! Inklusive digitaler Retusche und sofortiger Mitnahme auf USB-Stick.',
      },
      {
        letter: 'D',
        title: 'Volkshochschule Gesundheit',
        content:
          'Fit trotz Nachtschicht – wie Schichtarbeiter ihren Schlafrhythmus und ihre Mahlzeiten optimal planen. Vortrag am Donnerstag, 19:30 Uhr.',
      },
      {
        letter: 'E',
        title: 'Musikhaus Harmonie',
        content:
          'Akustische Klaviere und Digitalpianos im flexiblen Mietkauf oder zur Kurzzeitmiete ab 3 Monaten – ideal für Studierende und Einsteiger.',
      },
      {
        letter: 'F',
        title: 'Genuss-Tour Altstadt',
        content:
          'Entdecken Sie unsere Stadt mit allen Sinnen! Bei unserem dreistündigen Rundgang am Sonntag probieren Sie regionale Spezialitäten an fünf Stationen.',
      },
      {
        letter: 'G',
        title: 'Haus Seeblick auf Sylt',
        content:
          'Komfortable, stufenlose Erdgeschoss-Ferienwohnung mit breiten Türen und rollstuhlgerechtem Bad. Freie Termine im Oktober und November!',
      },
      {
        letter: 'H',
        title: 'Salon Mobilé',
        content:
          'Keine Zeit für den Weg zum Friseur? Unsere Friseurmeisterin kommt mit kompletter Ausrüstung direkt zu Ihnen nach Hause – Schneiden, Färben, Styling.',
      },
      {
        letter: 'I',
        title: 'Handy-Klinik Express',
        content:
          'Displaybruch oder schwacher Akku? Wir tauschen Original-Akkus und Ladebuchsen für alle gängigen Smartphones innerhalb von zwei Stunden.',
      },
      {
        letter: 'J',
        title: 'Seniorenresidenz Parkblick',
        content:
          'Betreutes Wohnen mit hauseigenem Pflegedienst und großem Garten.',
      },
      {
        letter: 'K',
        title: 'CodeKids Sommercamp',
        content:
          'In den Sommerferien lernen Jugendliche zwischen 12 und 16 Jahren spielerisch ihre eigenen Spiele und Webseiten zu programmieren.',
      },
      {
        letter: 'L',
        title: 'Musikschule Taktgefühl',
        content:
          'Klavier- und Gitarrenunterricht für Anfänger und Fortgeschrittene jeden Alters.',
      },
    ],
    situations: [
      {
        id: 11,
        numberLabel: '11',
        situation:
          'Eine Bekannte sucht einen Wochenendkurs, in dem sie lernt, wie man professionelle Bewerbungsfotos selbst macht.',
        correctAd: 'X',
        explanation:
          'Anzeige C bietet nur fertige Bewerbungsfotos vom Profi an, aber keinen Wochenendkurs zum Selbstfotografieren – daher ist X richtig.',
      },
      {
        id: 12,
        numberLabel: '12',
        situation:
          'Ein Freund möchte am Abend einen Vortrag über gesunde Ernährung im Schichtdienst besuchen.',
        correctAd: 'D',
        explanation:
          'Anzeige D („Volkshochschule Gesundheit“) bietet am Donnerstag um 19:30 Uhr einen Abendvortrag über Schlaf und Mahlzeiten im Schichtdienst.',
      },
      {
        id: 13,
        numberLabel: '13',
        situation:
          'Sie suchen für Ihre Eltern eine barrierefreie Ferienwohnung an der Nordsee für den Herbst.',
        correctAd: 'G',
        explanation:
          'Anzeige G („Haus Seeblick auf Sylt“) liegt an der Nordsee, ist stufenlos und rollstuhlgerecht und hat freie Termine im Oktober/November (Herbst).',
      },
      {
        id: 14,
        numberLabel: '14',
        situation:
          'Ein Kollege sucht einen Sprachpartner (Tandem), um abends nach der Arbeit Spanisch gegen Deutsch zu üben.',
        correctAd: 'B',
        explanation:
          'Anzeige B („Sprach-Tandem Café International“) findet dienstags ab 19 Uhr statt und bietet u. a. Spanisch und Deutsch im Tandem.',
      },
      {
        id: 15,
        numberLabel: '15',
        situation:
          'Sie möchten Ihr altes Smartphone fachgerecht reparieren lassen, weil der Akku nicht mehr lädt.',
        correctAd: 'I',
        explanation:
          'Anzeige I („Handy-Klinik Express“) tauscht Akkus und Ladebuchsen für alle gängigen Smartphones innerhalb von zwei Stunden.',
      },
      {
        id: 16,
        numberLabel: '16',
        situation:
          'Eine Studentin sucht eine günstige Möglichkeit, ein Klavier für ein halbes Jahr zu mieten.',
        correctAd: 'E',
        explanation:
          'Anzeige E („Musikhaus Harmonie“) bietet Klaviere zur Kurzzeitmiete ab 3 Monaten speziell auch für Studierende (L ist nur Unterricht).',
      },
      {
        id: 17,
        numberLabel: '17',
        situation:
          'Ein Bekannter sucht einen Erste-Hilfe-Kurs am Samstag, den er für seinen Führerschein benötigt.',
        correctAd: 'A',
        explanation:
          'Anzeige A („DRK Bildungszentrum“) bietet jeden Samstag einen amtlich anerkannten Erste-Hilfe-Kurs für Führerscheinbewerber.',
      },
      {
        id: 18,
        numberLabel: '18',
        situation:
          'Sie suchen für Ihren Sohn einen Ferien-Programmierkurs in den Sommerferien.',
        correctAd: 'K',
        explanation:
          'Anzeige K („CodeKids Sommercamp“) bietet in den Sommerferien einen Programmierkurs für Jugendliche zwischen 12 und 16 Jahren.',
      },
      {
        id: 19,
        numberLabel: '19',
        situation:
          'Eine Nachbarin sucht einen mobilen Friseurservice, der zu ihr nach Hause kommt.',
        correctAd: 'H',
        explanation:
          'Anzeige H („Salon Mobilé“) kommt mit kompletter Ausrüstung direkt nach Hause zum Schneiden, Färben und Stylen.',
      },
      {
        id: 20,
        numberLabel: '20',
        situation:
          'Sie möchten am Sonntag mit Freunden an einer kulinarischen Stadtführung teilnehmen.',
        correctAd: 'F',
        explanation:
          'Anzeige F („Genuss-Tour Altstadt“) ist ein dreistündiger kulinarischer Stadtrundgang am Sonntag mit Spezialitäten an fünf Stationen.',
      },
    ],
  },
  sb1: {
    instruction:
      'Lesen Sie den folgenden Text und entscheiden Sie, welches Wort (a, b oder c) in die jeweilige Lücke (21–30) passt.',
    title: 'Rückfrage zu Vertragsunterlagen und Arbeitsbeginn',
    textTemplate: `Sehr geehrte Frau Dr. Weber,

vielen Dank für die rasche Zusendung der Vertragsunterlagen. Ich habe alle Punkte sorgfältig durchgelesen und bin mit den genannten Bedingungen vollständig {{1}}.

Allerdings hätte ich noch eine kurze Rückfrage {{2}} meines Arbeitsbeginns. Im Arbeitsvertrag ist bisher der 1. Oktober vorgesehen, doch ich wollte mich erkundigen, {{3}} es möglich wäre, bereits Mitte September zu starten, um mich in Ruhe in die neuen Abläufe {{4}}.

Zudem wäre ich Ihnen sehr dankbar, wenn Sie mir vorab den Ablauf des ersten Arbeitstages kurz mitteilen könnten, {{5}} ich mich bereits im Vorfeld optimal darauf vorbereiten kann. Könnten Sie mir außerdem sagen, an {{6}} ich mich bei meiner Ankunft am Empfang wenden soll? Bitte geben Sie mir auch kurz Bescheid, welche Unterlagen ich am ersten Tag noch im Original mitbringen {{7}}.

Ich bedanke mich bereits im Voraus {{8}} für Ihre freundliche Unterstützung und freue mich sehr darauf, schon bald Teil Ihres Teams zu {{9}}.

Mit {{10}} Grüßen
Karim Mansouri`,
    gaps: [
      {
        id: 1,
        numberLabel: '21',
        options: { a: 'einverstanden', b: 'zufrieden', c: 'bereit' },
        correctOption: 'a',
        explanation:
          'Feste Wendung bei Verträgen und Vereinbarungen: „mit den Bedingungen einverstanden sein“.',
      },
      {
        id: 2,
        numberLabel: '22',
        options: { a: 'wegen', b: 'bezüglich', c: 'trotz' },
        correctOption: 'b',
        explanation:
          'Die formelle Präposition „bezüglich + Genitiv“ bedeutet „im Hinblick auf“ und passt ideal nach „Rückfrage“.',
      },
      {
        id: 3,
        numberLabel: '23',
        options: { a: 'dass', b: 'ob', c: 'weil' },
        correctOption: 'b',
        explanation:
          'Indirekte Entscheidungsfrage (Ja/Nein-Frage) nach „sich erkundigen“ verlangt die Konjunktion „ob“.',
      },
      {
        id: 4,
        numberLabel: '24',
        options: { a: 'einzuarbeiten', b: 'einarbeiten', c: 'eingearbeitet' },
        correctOption: 'a',
        explanation:
          'Nach „um …“ folgt der Infinitiv mit „zu“; beim trennbaren Verb „einarbeiten“ steht „zu“ in der Mitte: „einzuarbeiten“.',
      },
      {
        id: 5,
        numberLabel: '25',
        options: { a: 'damit', b: 'dafür', c: 'davon' },
        correctOption: 'a',
        explanation:
          'Der Finalsatz (Zweck mit Verb am Satzende „vorbereiten kann“) wird mit der Subjunktion „damit“ eingeleitet.',
      },
      {
        id: 6,
        numberLabel: '26',
        options: { a: 'wer', b: 'wem', c: 'wen' },
        correctOption: 'c',
        explanation:
          'Das Verb „sich wenden an“ regiert den Akkusativ → „an wen“.',
      },
      {
        id: 7,
        numberLabel: '27',
        options: { a: 'darf', b: 'muss', c: 'möchte' },
        correctOption: 'b',
        explanation:
          'Frage nach einer verpflichtenden Vorgabe des Arbeitgebers → „welche Unterlagen ich mitbringen muss“.',
      },
      {
        id: 8,
        numberLabel: '28',
        options: { a: 'herzlich', b: 'freundlich', c: 'höflich' },
        correctOption: 'a',
        explanation:
          'Idiomatische Kollokation in formellen Briefen: „sich im Voraus herzlich bedanken“.',
      },
      {
        id: 9,
        numberLabel: '29',
        options: { a: 'sind', b: 'werden', c: 'worden' },
        correctOption: 'b',
        explanation:
          'Nach „zu“ folgt der Infinitiv; der Eintritt in ein Team heißt „Teil Ihres Teams werden“.',
      },
      {
        id: 10,
        numberLabel: '30',
        options: { a: 'freundlichen', b: 'freundliche', c: 'freundlichem' },
        correctOption: 'a',
        explanation:
          'Nach „Mit“ steht der Dativ Plural („Grüßen“), daher lautet die starke Adjektivendung „freundlichen“.',
      },
    ],
  },
  sb2: {
    instruction:
      'Lesen Sie den folgenden Text und entscheiden Sie, welches Wort aus dem Wortkasten (a–o) in die jeweilige Lücke (31–40) passt. Sie können jedes Wort nur einmal verwenden. Nicht alle Wörter passen in den Text.',
    title: 'Betreff: Reklamation unserer Pauschalreise – Buchungsnummer 482910',
    textTemplate: `Sehr geehrte Damen und Herren,

mit diesem Schreiben möchte ich eine formelle {{1}} über unsere Pauschalreise einreichen, die wir über Ihr Reisebüro gebucht haben. Leider entsprach unser einwöchiger {{2}} im Hotel „Sonnenblick“ in keinster Weise den Angaben in Ihrem Katalog.

Bereits am ersten Abend stellten wir erhebliche {{3}} fest, die wir umgehend an der Rezeption meldeten. Unser Zimmer befand sich in einem unzumutbaren {{4}}: Die Klimaanlage war defekt und im Badezimmer zeigte sich deutlicher Schimmel. Da die gesamte {{5}} zudem direkt neben einer lauten Baustelle lag, war an ruhige Nächte nicht zu denken. Auch die gebuchte {{6}} entsprach nicht der Beschreibung, da das Abendbuffet wiederholt kalt war und kaum frische Speisen angeboten wurden.

Für einen derart hohen {{7}} durften wir deutlich mehr Qualität und Verlässlichkeit erwarten. Von der erhofften {{8}} im Jahresurlaub konnte unter diesen Umständen leider keine Rede sein.

Ich fordere daher eine angemessene {{9}} von 35 Prozent des gesamten Reisepreises innerhalb von vierzehn Tagen. Bitte überweisen Sie den Betrag auf das Bankkonto, das bei der {{10}} angegeben wurde.

Mit freundlichen Grüßen
Nadia Chraibi`,
    wordBank: [
      { letter: 'a', word: 'Ablauf' },
      { letter: 'b', word: 'Aufenthalt' },
      { letter: 'c', word: 'Beschwerde' },
      { letter: 'd', word: 'Betreuung' },
      { letter: 'e', word: 'Buchung' },
      { letter: 'f', word: 'Entschädigung' },
      { letter: 'g', word: 'Erholung' },
      { letter: 'h', word: 'Leistung' },
      { letter: 'i', word: 'Mängel' },
      { letter: 'j', word: 'Preis' },
      { letter: 'k', word: 'Rückerstattung' },
      { letter: 'l', word: 'Übernachtung' },
      { letter: 'm', word: 'Unterkunft' },
      { letter: 'n', word: 'Verpflegung' },
      { letter: 'o', word: 'Zustand' },
    ],
    gaps: [
      {
        id: 1,
        numberLabel: '31',
        correctLetter: 'c',
        explanation: 'Feste formelle Wendung: „eine formelle Beschwerde einreichen“.',
      },
      {
        id: 2,
        numberLabel: '32',
        correctLetter: 'b',
        explanation: 'Maskulin Singular im Hotelkontext: „unser einwöchiger Aufenthalt“.',
      },
      {
        id: 3,
        numberLabel: '33',
        correctLetter: 'i',
        explanation: 'Plural „erhebliche … feststellen“ bei einer Reklamation → „Mängel“.',
      },
      {
        id: 4,
        numberLabel: '34',
        correctLetter: 'o',
        explanation: 'Feste Wendung: „sich in einem unzumutbaren Zustand befinden“.',
      },
      {
        id: 5,
        numberLabel: '35',
        correctLetter: 'm',
        explanation: 'Feminin Singular für das Hotelgebäude/Quartier: „die gesamte Unterkunft“.',
      },
      {
        id: 6,
        numberLabel: '36',
        correctLetter: 'n',
        explanation: 'Bezug zum Abendbuffet und den Speisen → „die gebuchte Verpflegung“.',
      },
      {
        id: 7,
        numberLabel: '37',
        correctLetter: 'j',
        explanation: 'Maskulin Akkusativ „Für einen derart hohen …“ → „Preis“.',
      },
      {
        id: 8,
        numberLabel: '38',
        correctLetter: 'g',
        explanation: 'Feminin Dativ im Urlaubskontext: „Von der erhofften Erholung“.',
      },
      {
        id: 9,
        numberLabel: '39',
        correctLetter: 'k',
        explanation: 'Bei prozentualer Rückzahlung des Reisepreises: „eine angemessene Rückerstattung“.',
      },
      {
        id: 10,
        numberLabel: '40',
        correctLetter: 'e',
        explanation: 'Feminin Dativ beim Reisekauf: „bei der Buchung angegeben“.',
      },
    ],
  },
  sa: {
    instruction:
      'Wählen Sie EINE der beiden Aufgaben (Thema 1: Beschwerde ODER Thema 2: Bitte um Information) und verfassen Sie einen formellen Brief bzw. eine formelle E-Mail (mindestens 150 Wörter). Gehen Sie auf alle vier Leitpunkte ein.',
    durationMinutes: 30,
    maxPoints: 45,
    topics: [
      {
        id: 'A',
        category: 'Beschwerde (Thema 1)',
        title: 'Beschwerde über eine mangelhafte Ferienwohnung',
        situation:
          'Sie haben für eine Woche eine barrierefreie Ferienwohnung über das Online-Portal „NordseeTraum“ gemietet. Vor Ort mussten Sie jedoch feststellen, dass mehrere zugesagte Ausstattungsmerkmale fehlten.',
        sourceText:
          'Inserat „NordseeTraum“: „Moderne, ruhige Ferienwohnung mit kostenlosem WLAN, voll ausgestatteter Küche und reserviertem Parkplatz direkt am Haus · Endreinigung im Preis inbegriffen.“ — Realität: Das WLAN fiel vier Tage lang aus, die Heizung im Wohnzimmer funktionierte kaum und der versprochene Parkplatz war dauerhaft blockiert.',
        bulletPoints: [
          'Nennen Sie den Anlass Ihres Schreibens und die Buchungsdaten Ihrer Ferienwohnung.',
          'Beschreiben Sie die konkreten Mängel im Vergleich zur Online-Beschreibung.',
          'Erklären Sie, wie der Vermieter vor Ort auf Ihre Reklamation reagiert hat.',
          'Fordern Sie eine konkrete Preisminderung und setzen Sie eine klare Antwortfrist.',
        ],
        targetWordsMin: 150,
        targetWordsMax: 220,
        sampleSolution: `Betreff: Beschwerde und Forderung nach Preisminderung – Buchungsnummer NT-73921

Sehr geehrte Damen und Herren,

vom 12. bis zum 19. Oktober habe ich über Ihr Portal „NordseeTraum“ die Ferienwohnung „Möwenblick“ (Buchungsnummer NT-73921) gemietet und den vollständigen Mietpreis im Voraus überwiesen. Leider muss ich mich heute schriftlich bei Ihnen beschweren, da die Unterkunft in mehreren wichtigen Punkten nicht den vertraglich zugesicherten Angaben entsprach.

In Ihrer Anzeige wurden schnelles, kostenloses WLAN, eine moderne Heizungsanlage sowie ein fest reservierter Parkplatz direkt vor dem Haus versprochen. Tatsächlich funktionierte der Internetzugang vier Tage lang überhaupt nicht, was für mich besonders ärgerlich war, da ich dringende berufliche E-Mails bearbeiten musste. Darüber hinaus blieb das Wohnzimmer trotz voll aufgedrehter Heizung unangenehm kühl, und der zugesagte Stellplatz war dauerhaft durch Fahrzeuge der Nachbarn blockiert.

Obwohl ich den zuständigen Verwalter bereits am zweiten Tag telefonisch über diese Mängel informiert habe, wurde während meines gesamten Aufenthalts keine Lösung geschaffen. Man vertröstete mich lediglich auf die kommende Woche.

Aus diesem Grund erwarte ich eine angemessene Rückerstattung von 30 Prozent des gezahlten Mietpreises. Bitte bestätigen Sie mir die Gutschrift schriftlich bis zum 30. Oktober. Sollte ich bis zu diesem Termin keine Rückmeldung erhalten, werde ich rechtliche Schritte prüfen und den Fall der Schlichtungsstelle melden.

Mit freundlichen Grüßen
Hicham El Fassi`,
      },
      {
        id: 'B',
        category: 'Bitte um Information (Thema 2)',
        title: 'Anfrage zu einem berufsbegleitenden Weiterbildungskurs',
        situation:
          'Sie arbeiten derzeit in Teilzeit und möchten sich an einer privaten Akademie im Bereich Projektmanagement weiterbilden. Sie haben eine kurze Anzeige gesehen und benötigen vor der Anmeldung genauere Auskünfte.',
        sourceText:
          'Akademie „KompetenzPlus“: „Zertifikatslehrgang Projektmanagement (Abend- und Wochenendformat) · Dauer: 4 Monate · Hybrid (Präsenz + Online) · Staatliche Förderung über Bildungsgutschein möglich.“',
        bulletPoints: [
          'Stellen Sie kurz Ihren beruflichen Hintergrund und Ihr Ziel für die Weiterbildung vor.',
          'Fragen Sie nach den genauen Unterrichtszeiten und dem Anteil an Online-Terminen.',
          'Erkundigen Sie sich nach den Gesamtkosten sowie den Voraussetzungen für eine Förderung.',
          'Bitten Sie um das vollständige Kursprogramm und einen persönlichen Beratungstermin.',
        ],
        targetWordsMin: 150,
        targetWordsMax: 220,
        sampleSolution: `Betreff: Informationsanfrage zum Zertifikatslehrgang Projektmanagement

Sehr geehrte Damen und Herren,

mit großem Interesse habe ich Ihre Ausschreibung zum viermonatigen Zertifikatslehrgang im Bereich Projektmanagement gelesen. Da ich seit drei Jahren in Teilzeit in der Verwaltung eines mittelständischen Betriebs tätig bin und künftig mehr Verantwortung bei der Planung interner Projekte übernehmen möchte, passt Ihr Angebot hervorragend zu meinen beruflichen Zielen.

Bevor ich mich verbindlich anmelde, hätte ich jedoch noch einige wichtige Fragen zur Organisation des Kurses. Zunächst würde ich gerne wissen, an welchen Abenden und Wochenenden der Unterricht genau stattfindet und wie hoch der Anteil der Online-Sitzungen im Vergleich zu den Präsenzterminen ist. Diese Information ist für mich entscheidend, um die Weiterbildung zuverlässig mit meinen Arbeitszeiten zu vereinbaren.

Darüber hinaus interessieren mich die genauen Gesamtkosten inklusive eventueller Prüfungsgebühren. In Ihrer Anzeige weisen Sie auf eine mögliche staatliche Förderung hin; könnten Sie mir bitte erläutern, welche Unterlagen für die Einlösung eines Bildungsgutscheins erforderlich sind?

Ich wäre Ihnen sehr dankbar, wenn Sie mir das ausführliche Kursprogramm per E-Mail zusenden und mir einen kurzen telefonischen Beratungstermin in der kommenden Woche vorschlagen könnten.

Vielen Dank im Voraus für Ihre Unterstützung. Über eine baldige Antwort freue ich mich sehr.

Mit freundlichen Grüßen
Amina Benjelloun`,
      },
    ],
    criteriaChecklist: [
      {
        id: 'b2m3_c1',
        label: 'Aufgabenbewältigung (alle 4 Leitpunkte)',
        description: 'Alle vier inhaltlichen Punkte sind vollständig und schlüssig ausgeführt.',
      },
      {
        id: 'b2m3_c2',
        label: 'Kommunikative Gestaltung & formeller Stil',
        description: 'Aussagekräftiger Betreff, korrekte Anrede, logische Absätze und formeller Schluss.',
      },
      {
        id: 'b2m3_c3',
        label: 'Formale Richtigkeit (Grammatik & Rechtschreibung)',
        description: 'Sichere Nebensatzstellung, korrekte Kasus- und Verbformen sowie saubere Zeichensetzung.',
      },
      {
        id: 'b2m3_c4',
        label: 'B2-Wortschatz & Konnektoren',
        description: 'Präzise formelle Wendungen (z. B. „darüber hinaus“, „aus diesem Grund“, „tatsächlich“).',
      },
      {
        id: 'b2m3_c5',
        label: 'Textlänge (mindestens 150 Wörter)',
        description: 'Der Brief erreicht mindestens 150 Wörter und bleibt sachlich-höflich.',
      },
    ],
  },
};
