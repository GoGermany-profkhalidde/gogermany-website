import { TelcSimExamSet } from '../../types/telcSimulator';

export const TELC_B1_MODEL_TEST_1: TelcSimExamSet = {
  id: 'telc-b1-modelltest-1',
  title: 'telc Deutsch B1 – Modelltest 1 (Komplett)',
  subtitle: 'Komplette Original-Simulation: Leseverstehen (Teile 1–3 inkl. 12 Situationen), Sprachbausteine (Teile 1–2) & Schriftlicher Ausdruck inkl. Musterlösungen',
  level: 'B1',
  durationMinutes: 90,
  isBuiltIn: true,
  lv1: {
    instruction:
      'Lesen Sie zuerst die zehn Überschriften (A–J). Lesen Sie dann die fünf Texte (1–5) und entscheiden Sie, welche Überschrift am besten zu welchem Text passt. Jede Überschrift darf nur einmal verwendet werden.',
    headings: [
      { letter: 'A', text: 'Gemeinsames Kochen verbindet Nachbarn aus vielen Ländern' },
      { letter: 'B', text: 'Immer mehr Menschen nutzen das Fahrrad auf dem Weg zur Arbeit' },
      { letter: 'C', text: 'Neue Öffnungszeiten im städtischen Hallenbad ab November' },
      { letter: 'D', text: 'Warum regelmäßige Pausen beim Lernen besonders wichtig sind' },
      { letter: 'E', text: 'Tipps für günstigen Urlaub am Meer im Winter' },
      { letter: 'F', text: 'Jugendliche gründen erfolgreichen Schüler-Flohmarkt für Bücher' },
      { letter: 'G', text: 'Alte Handys enthalten wertvolle Rohstoffe und sollten recycelt werden' },
      { letter: 'H', text: 'Großes Musikfestival muss wegen Regen abgesagt werden' },
      { letter: 'I', text: 'Kostenlose Sportkurse im Stadtpark für alle Altersgruppen' },
      { letter: 'J', text: 'Haustiere brauchen im Sommer besonders viel Schatten' },
    ],
    texts: [
      {
        id: 1,
        text: 'In fast jeder deutschen Schublade liegt mindestens ein altes Mobiltelefon, das niemand mehr benutzt. Umweltorganisationen weisen darauf hin, dass in diesen Geräten wichtige Metalle wie Gold, Silber und Kupfer stecken. Wer sein altes Handy nicht in den Hausmüll wirft, sondern an einer Sammelstelle oder im Elektronikgeschäft abgibt, schützt die Umwelt und hilft dabei, diese Stoffe wiederzuverwenden.',
        correctHeading: 'G',
        explanation:
          'Text 1 erklärt, dass ungenutzte alte Mobiltelefone wertvolle Metalle enthalten und recycelt statt weggeworfen werden sollten – passend zu Überschrift G.',
      },
      {
        id: 2,
        text: 'Jeden Sonntagmorgen treffen sich im Bürgerzentrum von Köln-Ehrenfeld etwa zwanzig Bewohner aus dem Viertel, um zusammen Gerichte aus ihrer Heimat zuzubereiten. Eine Familie aus Syrien bringt Gewürze mit, eine Nachbarin aus Polen backt Kuchen und junge Studierende schneiden Gemüse. Am Ende sitzen alle an einem langen Tisch, essen gemeinsam und tauschen Rezepte aus. Viele Teilnehmer sagen, dass sie durch das Projekt echte Freunde gefunden haben.',
        correctHeading: 'A',
        explanation:
          'Im Mittelpunkt von Text 2 steht das gemeinsame Kochen von Nachbarn verschiedener Herkunft, wodurch neue Freundschaften entstehen – genau Überschrift A.',
      },
      {
        id: 3,
        text: 'Viele Schülerinnen und Schüler glauben, dass sie vor einer Prüfung stundenlang ohne Unterbrechung am Schreibtisch sitzen müssen. Lernexperten raten jedoch dringend davon ab. Unser Gehirn braucht nach etwa 45 Minuten konzentrierter Arbeit eine kurze Erholung von zehn bis fünfzehn Minuten. Ein kurzer Spaziergang an der frischen Luft oder ein Glas Wasser helfen dabei, den gelernten Stoff deutlich besser im Gedächtnis zu behalten.',
        correctHeading: 'D',
        explanation:
          'Text 3 begründet, warum kurze Pausen nach 45 Minuten Lernen die Merkfähigkeit des Gehirns verbessern – exakt Überschrift D.',
      },
      {
        id: 4,
        text: 'Von Mai bis September verwandelt sich die große Wiese im Westpark jeden Dienstagnachmittag in ein Fitnessstudio unter freiem Himmel. Erfahrene Trainer bieten dort Gymnastik, Yoga und leichtes Lauftraining an. Eine Anmeldung ist nicht notwendig und die Teilnahme kostet keinen Cent. Egal ob Kinder, Berufstätige oder Rentner – jeder kann einfach in bequemer Kleidung vorbeikommen und mitmachen.',
        correctHeading: 'I',
        explanation:
          'Text 4 beschreibt kostenlose Sportangebote im Park ohne Anmeldung für Kinder, Berufstätige und Rentner – das entspricht Überschrift I.',
      },
      {
        id: 5,
        text: 'In einer aktuellen Umfrage gaben deutlich mehr Berufstätige als noch vor fünf Jahren an, täglich mit dem Rad ins Büro zu fahren. Gründe dafür sind neue, sichere Radwege, höhere Benzinpreise und die wachsende Beliebtheit von Elektrofahrrädern. Viele Arbeitgeber unterstützen diesen Trend, indem sie überdachte Fahrradstellplätze und Duschen zur Verfügung stellen.',
        correctHeading: 'B',
        explanation:
          'Text 5 handelt davon, dass immer mehr Berufstätige täglich mit dem Fahrrad zur Arbeit fahren – genau Überschrift B.',
      },
    ],
  },
  lv2: {
    instruction:
      'Lesen Sie den folgenden Text und lösen Sie die Aufgaben 6 bis 10. Entscheiden Sie, welche Lösung (a, b oder c) jeweils richtig ist.',
    title: 'Ein Jahr als Freiwillige im Naturschutzpark',
    subtitle: 'Warum sich die 20-jährige Hannah nach dem Abitur für ein Freiwilliges Ökologisches Jahr entschied',
    paragraphs: [
      'Nach dem Abitur wusste Hannah Weber noch nicht genau, welches Fach sie studieren wollte. Viele ihrer Klassenkameraden begannen sofort an der Universität oder reisten für mehrere Monate ins Ausland. Hannah entschied sich jedoch für einen anderen Weg: Sie bewarb sich für ein Freiwilliges Ökologisches Jahr (FÖJ) in einem großen Naturschutzpark im Norden Deutschlands.',
      'Seit September wohnt sie nun gemeinsam mit drei anderen Freiwilligen in einem kleinen Haus direkt am Waldrand. Ihr Arbeitstag beginnt meistens schon um halb acht. Je nach Jahreszeit sind die Aufgaben sehr abwechslungsreich: Im Herbst reparierte sie Wanderwege und pflanzte junge Bäume, im Winter half sie im Informationszentrum bei der Vorbereitung einer Ausstellung über heimische Vogelarten. Besonders viel Spaß machen ihr die Führungen mit Schulklassen, denen sie die Natur auf spielerische Weise erklärt.',
      'Am Anfang war die körperliche Arbeit draußen bei Wind und Regen ziemlich anstrengend. „In den ersten zwei Wochen bin ich abends schon um neun Uhr müde ins Bett gefallen“, erzählt Hannah lachend. Doch inzwischen hat sie sich gut daran gewöhnt und genießt es, den ganzen Tag an der frischen Luft zu sein. Für ihre Arbeit erhält sie ein monatliches Taschengeld von rund 420 Euro, und die Unterkunft im Park wird kostenlos gestellt.',
      'Ein wichtiger Bestandteil des Jahres sind außerdem fünf einwöchige Seminare, bei denen sich Jugendliche aus verschiedenen Einsatzstellen treffen. Dort diskutieren sie über Themen wie Klimaschutz, nachhaltige Landwirtschaft und berufliche Perspektiven. Für Hannah war genau eines dieser Seminare entscheidend: Nach einem Gespräch mit einer Biologin weiß sie heute sicher, dass sie im nächsten Herbst Umweltwissenschaften studieren möchte.',
    ],
    questions: [
      {
        id: 6,
        numberLabel: '6',
        question: 'Warum hat Hannah nach dem Abitur ein Freiwilliges Ökologisches Jahr begonnen?',
        options: {
          a: 'Weil sie keinen Studienplatz an ihrer Wunschuniversität bekommen hat.',
          b: 'Weil sie noch unsicher war, was sie später studieren möchte.',
          c: 'Weil ihre Klassenkameraden alle im gleichen Naturschutzpark arbeiten.',
        },
        correctOption: 'b',
        explanation:
          'Im 1. Absatz steht: „Nach dem Abitur wusste Hannah Weber noch nicht genau, welches Fach sie studieren wollte.“',
      },
      {
        id: 7,
        numberLabel: '7',
        question: 'Welche Aufgabe gefällt Hannah im Naturschutzpark besonders gut?',
        options: {
          a: 'Schulklassen durch die Natur zu führen und ihnen etwas zu erklären.',
          b: 'Den ganzen Winter über Wanderwege zu reparieren.',
          c: 'Alleine im Informationszentrum Eintrittskarten zu verkaufen.',
        },
        correctOption: 'a',
        explanation:
          'Im 2. Absatz heißt es ausdrücklich: „Besonders viel Spaß machen ihr die Führungen mit Schulklassen, denen sie die Natur auf spielerische Weise erklärt.“',
      },
      {
        id: 8,
        numberLabel: '8',
        question: 'Wie erlebte Hannah die ersten Wochen ihrer Tätigkeit?',
        options: {
          a: 'Sie fand die Arbeit sofort sehr leicht und entspannt.',
          b: 'Die körperliche Arbeit im Freien war anfangs sehr ermüdend für sie.',
          c: 'Sie wollte das Projekt wegen des schlechten Wetters sofort abbrechen.',
        },
        correctOption: 'b',
        explanation:
          'Absatz 3 beschreibt, dass die körperliche Arbeit bei Wind und Regen am Anfang anstrengend war und sie in den ersten zwei Wochen schon um 21 Uhr müde ins Bett fiel.',
      },
      {
        id: 9,
        numberLabel: '9',
        question: 'Was stimmt über die finanzielle Situation von Hannah während des FÖJ?',
        options: {
          a: 'Sie bekommt ein Taschengeld und muss keine Miete für ihr Zimmer bezahlen.',
          b: 'Sie muss die Unterkunft am Waldrand von ihrem Taschengeld selbst bezahlen.',
          c: 'Sie arbeitet völlig ohne Bezahlung, erhält aber kostenlose Zugtickets.',
        },
        correctOption: 'a',
        explanation:
          'Im 3. Absatz steht: „Für ihre Arbeit erhält sie ein monatliches Taschengeld von rund 420 Euro, und die Unterkunft im Park wird kostenlos gestellt.“',
      },
      {
        id: 10,
        numberLabel: '10',
        question: 'Welches Ergebnis hat das Freiwillige Jahr für Hannahs Zukunft gebracht?',
        options: {
          a: 'Sie möchte dauerhaft im Informationszentrum des Parks bleiben.',
          b: 'Sie will nach dem Jahr zunächst eine lange Weltreise machen.',
          c: 'Sie hat sich entschieden, im kommenden Herbst Umweltwissenschaften zu studieren.',
        },
        correctOption: 'c',
        explanation:
          'Im 4. Absatz heißt es, dass sie nach dem Gespräch mit einer Biologin heute sicher weiß, dass sie im nächsten Herbst Umweltwissenschaften studieren möchte.',
      },
    ],
  },
  lv3: {
    instruction:
      'Lesen Sie zuerst die zwölf Situationen (11–22) und dann die zehn Anzeigen (A–J). Welche Anzeige passt zu welcher Situation? Sie können jede Anzeige nur einmal verwenden. Wenn keine Anzeige passt, wählen Sie „X“.',
    ads: [
      {
        letter: 'A',
        title: 'Bäckerei Sonnenkorn – Aushilfe für Samstagvormittag gesucht!',
        content:
          'Freundliche Verkäuferin / freundlicher Verkäufer für unsere Filiale am Bahnhof gesucht. Arbeitszeit: samstags 07:00–13:00 Uhr. Gute Bezahlung, ideal für Studierende oder Schüler ab 18 Jahren. Keine Vorkenntnisse nötig.',
      },
      {
        letter: 'B',
        title: 'Volkshochschule Mitte – Computerkurs für Anfänger',
        content:
          'Lernen Sie Schritt für Schritt Textverarbeitung, E-Mails und sicheres Suchen im Internet. Immer dienstags 17:30–19:30 Uhr, 8 Termine. Kursgebühr: 65 €. Geräte stehen im Kursraum bereit.',
      },
      {
        letter: 'C',
        title: 'Schwimmverein Delphin – Schwimmkurs für Erwachsene',
        content:
          'Sie konnten als Kind nicht schwimmen lernen oder fühlen sich im Wasser unsicher? Kleine Gruppen (max. 6 Personen) im Lehrschwimmbecken. Donnerstags 19:00 Uhr. Geduldige Trainerinnen und Trainer.',
      },
      {
        letter: 'D',
        title: 'Umzugsservice Schnell & Sicher',
        content:
          'Wir transportieren Ihre Möbel zuverlässig im gesamten Stadtgebiet und bundesweit. Auf Wunsch inkl. Verpackungsmaterial und Möbelaufbau. Kostenloser Besichtigungstermin und faires Festpreisangebot.',
      },
      {
        letter: 'E',
        title: 'Tierheim Waldblick – Ehrenamtliche Hundeausführer gesucht',
        content:
          'Sie lieben Tiere, können aber selbst keinen Hund halten? Gehen Sie ein- bis zweimal pro Woche mit unseren Hunden spazieren! Kurze Einführung jeden Samstag um 10:00 Uhr im Tierheim.',
      },
      {
        letter: 'F',
        title: 'Sprachcafé International – Deutsch sprechen in entspannter Runde',
        content:
          'Jeden Mittwoch ab 18:00 Uhr im Café „Kulturpunkt“. Treffen Sie nette Leute aus aller Welt und üben Sie kostenlos Ihr Deutsch beim Kaffee. Alle Sprachniveaus von A2 bis C1 sind herzlich willkommen!',
      },
      {
        letter: 'G',
        title: 'Secondhand-Kinderladen „Kleine Welt“',
        content:
          'Gut erhaltene Kinderkleidung, Spielzeug, Kinderwagen und Kinderfahrräder zu sehr günstigen Preisen. Wir kaufen auch saubere Kleidung in den Größen 62 bis 140 an! Mo–Sa 10:00–18:00 Uhr.',
      },
      {
        letter: 'H',
        title: 'Familienhotel Seeblick – Ferienwohnungen direkt am Bodensee',
        content:
          'Große Ferienwohnungen mit Küche für bis zu 5 Personen, eigener Badestrand und kostenloser Fahrradverleih. Kinder bis 6 Jahre übernachten gratis! Jetzt für die Sommerferien reservieren.',
      },
      {
        letter: 'I',
        title: 'Nachhilfe-Studio „Lernplus“ – Mathematik & Physik für die Oberstufe',
        content:
          'Intensive Prüfungsvorbereitung auf das Abitur im Einzelunterricht oder in Zweiergruppen. Flexible Termine am Nachmittag. Erste Probestunde unverbindlich.',
      },
      {
        letter: 'J',
        title: 'Autohaus Bergmann – Gebrauchtwagen mit Garantie',
        content:
          'Über 50 geprüfte Gebrauchtwagen aller Marken mit 12 Monaten Garantie und neuem TÜV. Auch günstige Kleinwagen für Fahranfänger. Probefahrt jederzeit ohne Termin möglich.',
      },
    ],
    situations: [
      {
        id: 11,
        numberLabel: '11',
        situation:
          'Sie möchten Ihr Deutsch im freien Gespräch mit anderen Menschen verbessern, ohne für einen Kurs bezahlen zu müssen.',
        correctAd: 'F',
        explanation:
          'Anzeige F (Sprachcafé International) bietet jeden Mittwoch kostenloses Deutschsprechen in entspannter Runde.',
      },
      {
        id: 12,
        numberLabel: '12',
        situation:
          'Ihr Sohn hat in wenigen Monaten Abitur und braucht dringend Unterstützung im Fach Mathematik.',
        correctAd: 'I',
        explanation:
          'Anzeige I bietet gezielte Nachhilfe in Mathematik und Physik zur Abiturvorbereitung.',
      },
      {
        id: 13,
        numberLabel: '13',
        situation:
          'Sie ziehen nächsten Monat in eine neue Wohnung und suchen eine Firma, die Ihre schweren Möbel transportiert und wieder aufbaut.',
        correctAd: 'D',
        explanation:
          'Anzeige D ist ein Umzugsservice, der Möbeltransporte sowie auf Wunsch auch den Möbelaufbau zum Festpreis anbietet.',
      },
      {
        id: 14,
        numberLabel: '14',
        situation:
          'Ihre Nachbarin sucht einen günstigen Klavierlehrer, der zu ihr nach Hause kommt.',
        correctAd: 'X',
        explanation:
          'Keine der Anzeigen A–J bietet Klavierunterricht oder Musikunterricht an. Daher ist X richtig.',
      },
      {
        id: 15,
        numberLabel: '15',
        situation:
          'Sie haben gerade Ihren Führerschein bestanden und möchten ein zuverlässiges, preiswertes gebrauchtes Auto kaufen.',
        correctAd: 'J',
        explanation:
          'Anzeige J bietet geprüfte Gebrauchtwagen mit Garantie, darunter auch günstige Kleinwagen für Fahranfänger.',
      },
      {
        id: 16,
        numberLabel: '16',
        situation:
          'Ihre Tante hat bisher wenig Erfahrung mit dem Computer und möchte in einem Abendkurs die Grundlagen lernen.',
        correctAd: 'B',
        explanation:
          'Anzeige B ist ein Computerkurs für Anfänger an der Volkshochschule am Dienstagabend.',
      },
      {
        id: 17,
        numberLabel: '17',
        situation:
          'Ein Student sucht einen Nebenjob für den Samstagvormittag, um etwas Geld dazuzuverdienen.',
        correctAd: 'A',
        explanation:
          'Anzeige A sucht ausdrücklich eine Aushilfe (ideal für Studierende) für samstags von 07:00 bis 13:00 Uhr.',
      },
      {
        id: 18,
        numberLabel: '18',
        situation:
          'Sie möchten mit Ihrer Familie (zwei Erwachsene und zwei Kinder) Urlaub an einem See machen und dort selbst kochen können.',
        correctAd: 'H',
        explanation:
          'Anzeige H bietet Ferienwohnungen mit eigener Küche für bis zu 5 Personen direkt am Bodensee.',
      },
      {
        id: 19,
        numberLabel: '19',
        situation:
          'Sie möchten die zu klein gewordene Jacke Ihres Kindes verkaufen und günstig ein gebrauchtes Kinderfahrrad besorgen.',
        correctAd: 'G',
        explanation:
          'Anzeige G (Secondhand-Kinderladen) kauft Kinderkleidung an und verkauft günstig gebrauchte Kinderfahrräder.',
      },
      {
        id: 20,
        numberLabel: '20',
        situation:
          'Ihr Bruder möchte am Wochenende einen Kochkurs für italienische Pasta besuchen.',
        correctAd: 'X',
        explanation:
          'Unter den zehn Anzeigen gibt es keinen Kochkurs. Daher ist X richtig.',
      },
      {
        id: 21,
        numberLabel: '21',
        situation:
          'Eine erwachsene Freundin kann noch nicht sicher schwimmen und möchte es endlich in einer kleinen Gruppe lernen.',
        correctAd: 'C',
        explanation:
          'Anzeige C ist ein Schwimmkurs speziell für unsichere Erwachsene in kleinen Gruppen (max. 6 Personen).',
      },
      {
        id: 22,
        numberLabel: '22',
        situation:
          'Sie mögen Hunde sehr, dürfen in Ihrer Mietwohnung aber keinen eigenen Hund haben und möchten trotzdem regelmäßig mit Hunden spazieren gehen.',
        correctAd: 'E',
        explanation:
          'Anzeige E sucht ehrenamtliche Hundeausführer, die 1–2 Mal pro Woche mit Tierheimhunden spazieren gehen.',
      },
    ],
  },
  sb1: {
    instruction:
      'Lesen Sie den folgenden Text und entscheiden Sie, welches Wort (a, b oder c) in die jeweilige Lücke (23–32) passt.',
    title: 'E-Mail an eine gute Freundin',
    textTemplate: `Liebe Nadia,

vielen Dank für deine nette Nachricht und die schönen Fotos {{1}} deinem Urlaub in Spanien! Es sieht wirklich so aus, {{2}} hättest du eine wunderbare Woche gehabt.

Bei mir gibt es auch eine tolle Neuigkeit: Nächsten Samstag feiere ich meinen Geburtstag und möchte dich ganz herzlich {{3}} einladen. Die Feier beginnt um 18 Uhr bei mir zu Hause. Wenn das Wetter schön bleibt, können wir im Garten grillen. Falls es regnet, haben wir {{4}} im Wohnzimmer genug Platz für alle Gäste.

Ich habe schon einige Freunde aus unserem Deutschkurs eingeladen, {{5}} du auch alle gut kennst. Du musst natürlich nichts Großes mitbringen, aber {{6}} du möchtest, kannst du gerne einen kleinen Salat machen. Für Getränke und Kuchen habe ich bereits {{7}}.

Sag mir bitte bis Mittwoch kurz Bescheid, {{8}} du kommen kannst. Falls du nach der Feier nicht mehr spät mit dem Bus nach Hause fahren {{9}}, kannst du sehr gerne in meinem Gästezimmer übernachten.

Ich freue mich schon riesig {{10}} dich!

Liebe Grüße
Deine Samira`,
    gaps: [
      {
        id: 1,
        numberLabel: '23',
        options: { a: 'von', b: 'bei', c: 'mit' },
        correctOption: 'a',
        explanation:
          'Richtig ist „Fotos von deinem Urlaub“ (Präposition „von + Dativ“ für den Inhalt von Fotos).',
      },
      {
        id: 2,
        numberLabel: '24',
        options: { a: 'wie', b: 'als', c: 'dass' },
        correctOption: 'b',
        explanation:
          'Irrealer Vergleichssatz ohne „ob“ mit Verb direkt danach: „Es sieht so aus, als hättest du …“.',
      },
      {
        id: 3,
        numberLabel: '25',
        options: { a: 'dazu', b: 'dafür', c: 'darüber' },
        correctOption: 'a',
        explanation:
          'Das Verb lautet „jemanden zu etwas einladen“ → Pronominaladverb „dazu einladen“.',
      },
      {
        id: 4,
        numberLabel: '26',
        options: { a: 'weil', b: 'trotzdem', c: 'obwohl' },
        correctOption: 'b',
        explanation:
          'Im Hauptsatz nach dem Konditionalsatz drückt „trotzdem“ aus, dass die Feier auch bei Regen stattfindet.',
      },
      {
        id: 5,
        numberLabel: '27',
        options: { a: 'die', b: 'denen', c: 'deren' },
        correctOption: 'a',
        explanation:
          '„kennen“ verlangt den Akkusativ Plural („Freunde“ → Relativpronomen Akkusativ Plural „die“).',
      },
      {
        id: 6,
        numberLabel: '28',
        options: { a: 'wann', b: 'ob', c: 'wenn' },
        correctOption: 'c',
        explanation:
          'Bedingungssatz („falls/wenn du möchtest“) → „wenn“.',
      },
      {
        id: 7,
        numberLabel: '29',
        options: { a: 'gesorgt', b: 'gewartet', c: 'gefragt' },
        correctOption: 'a',
        explanation:
          'Die passende feste Verbindung lautet „für etwas sorgen“ (Perfekt: „habe ich bereits gesorgt“).',
      },
      {
        id: 8,
        numberLabel: '30',
        options: { a: 'dass', b: 'ob', c: 'weil' },
        correctOption: 'b',
        explanation:
          'Bei einer indirekten Ja/Nein-Frage nach „Bescheid sagen“ steht immer „ob“.',
      },
      {
        id: 9,
        numberLabel: '31',
        options: { a: 'willst', b: 'darfst', c: 'sollst' },
        correctOption: 'a',
        explanation:
          'Inhaltlich geht es um den eigenen Wunsch der Freundin („nicht mehr spät fahren willst“).',
      },
      {
        id: 10,
        numberLabel: '32',
        options: { a: 'über', b: 'an', c: 'auf' },
        correctOption: 'c',
        explanation:
          'Vorfreude auf ein zukünftiges Treffen drückt man mit „sich freuen auf + Akkusativ“ aus.',
      },
    ],
  },
  sb2: {
    instruction:
      'Lesen Sie den folgenden Text und entscheiden Sie, welches Wort aus dem Wortkasten (A–O) in welche Lücke (33–42) passt. Jedes Wort darf nur einmal verwendet werden. Fünf Wörter bleiben übrig.',
    title: 'Anfrage an eine Sprachschule',
    textTemplate: `Sehr geehrte Damen und Herren,

ich habe auf Ihrer Internetseite gelesen, dass Sie im nächsten Monat einen neuen Deutschkurs auf dem Niveau B1 {{1}}. Da ich mich gezielt auf die Prüfung vorbereiten möchte, habe ich noch einige Fragen zu diesem {{2}}.

Zunächst würde ich gerne wissen, an welchen Tagen der Unterricht {{3}} und wie viele Teilnehmer maximal in einer Gruppe sind. Da ich vormittags arbeite, wäre für mich ein Kurs am Abend besonders {{4}}.

Außerdem interessiere ich mich für die Gesamtkosten. Sind die Lehrbücher bereits im Preis {{5}} oder muss man sie extra kaufen? Ich würde mich auch freuen, wenn Sie mir mitteilen könnten, ob man vor der Anmeldung einen kostenlosen {{6}} machen kann.

Am Ende des Kurses möchte ich gerne die offizielle telc-Prüfung {{7}}. Findet diese Prüfung direkt in Ihrer Schule statt und bis wann muss man sich dafür {{8}}?

Vielen Dank im {{9}} für Ihre Mühe. Ich freue mich auf Ihre baldige {{10}}.

Mit freundlichen Grüßen
Youssef El Idrissi`,
    wordBank: [
      { letter: 'A', word: 'ABLEGEN' },
      { letter: 'B', word: 'ANBIETEN' },
      { letter: 'C', word: 'ANGEBOT' },
      { letter: 'D', word: 'ANMELDEN' },
      { letter: 'E', word: 'ANTWORT' },
      { letter: 'F', word: 'EINSTUFUNGSTEST' },
      { letter: 'G', word: 'ENTHALTEN' },
      { letter: 'H', word: 'GÜNSTIG' },
      { letter: 'I', word: 'STATTFINDET' },
      { letter: 'J', word: 'VORAUS' },
      { letter: 'K', word: 'VERBOTEN' },
      { letter: 'L', word: 'GESCHLOSSEN' },
      { letter: 'M', word: 'BESUCHT' },
      { letter: 'N', word: 'RECHNUNG' },
      { letter: 'O', word: 'PASSEND' },
    ],
    gaps: [
      {
        id: 1,
        numberLabel: '33',
        correctLetter: 'B',
        explanation:
          'Eine Sprachschule „bietet einen Kurs an“ → Infinitiv/Plural „anbieten“.',
      },
      {
        id: 2,
        numberLabel: '34',
        correctLetter: 'C',
        explanation:
          'Nach „zu diesem …“ (Dativ Neutrum/Maskulinum) passt inhaltlich „zu diesem Angebot“.',
      },
      {
        id: 3,
        numberLabel: '35',
        correctLetter: 'I',
        explanation:
          'Für Termine von Unterricht verwendet man „stattfinden“ (im Nebensatz zusammen: „stattfindet“).',
      },
      {
        id: 4,
        numberLabel: '36',
        correctLetter: 'O',
        explanation:
          'Weil der Schreiber vormittags arbeitet, ist ein Abendkurs zeitlich besonders „passend“ (nicht „günstig“ im Sinne von billig).',
      },
      {
        id: 5,
        numberLabel: '37',
        correctLetter: 'G',
        explanation:
          'Feste Wendung bei Preisangaben: „im Preis enthalten sein“ (= inklusive sein).',
      },
      {
        id: 6,
        numberLabel: '38',
        correctLetter: 'F',
        explanation:
          'Vor einem Sprachkurs macht man einen „Einstufungstest“, um das richtige Niveau zu bestimmen.',
      },
      {
        id: 7,
        numberLabel: '39',
        correctLetter: 'A',
        explanation:
          'Feste Wortverbindung im Prüfungsdeutsch: „eine Prüfung ablegen“.',
      },
      {
        id: 8,
        numberLabel: '40',
        correctLetter: 'D',
        explanation:
          'Reflexives Verb: „sich für eine Prüfung anmelden“.',
      },
      {
        id: 9,
        numberLabel: '41',
        correctLetter: 'J',
        explanation:
          'Standardformel am Briefende: „Vielen Dank im Voraus“.',
      },
      {
        id: 10,
        numberLabel: '42',
        correctLetter: 'E',
        explanation:
          'Passender Schluss einer Anfrage: „Ich freue mich auf Ihre baldige Antwort.“',
      },
    ],
  },
  sa: {
    instruction:
      'Wählen Sie EINE der beiden Aufgaben (Thema A: Halbformeller Brief ODER Thema B: Formelle E-Mail) und schreiben Sie mindestens 150 Wörter. Gehen Sie auf alle vier Leitpunkte ein. Nach dem Absenden können Sie Ihren Text mit der Musterlösung vergleichen.',
    durationMinutes: 30,
    maxPoints: 45,
    topics: [
      {
        id: 'A',
        category: 'Halbformeller Brief',
        title: 'Antwort an einen Freund nach einem Umzug',
        situation:
          'Ihr Freund Daniel ist vor einem Monat in eine andere Stadt gezogen und hat Ihnen geschrieben, dass er sich in seiner neuen Wohnung sehr wohlfühlt und Sie bald einladen möchte.',
        sourceText:
          'Auszug aus Daniels E-Mail: „Die neue Wohnung ist hell und ruhig, nur die Möbel sind noch nicht ganz fertig aufgebaut. Hast du im nächsten Monat Zeit, mich für ein Wochenende zu besuchen? Schreib mir auch, was es bei dir Neues gibt!“',
        bulletPoints: [
          'Bedanken Sie sich für die E-Mail und gratulieren Sie Daniel zur neuen Wohnung.',
          'Erzählen Sie, was bei Ihnen in den letzten Wochen passiert ist (Arbeit, Kurs oder Familie).',
          'Machen Sie einen konkreten Terminvorschlag für Ihren Besuch und fragen Sie, was Sie mitbringen können.',
          'Bieten Sie an, beim Aufbau der restlichen Möbel zu helfen.',
        ],
        targetWordsMin: 150,
        targetWordsMax: 200,
        sampleSolution: `Lieber Daniel,

vielen Dank für deine nette E-Mail! Ich habe mich sehr gefreut, wieder von dir zu hören, und gratuliere dir ganz herzlich zu deiner neuen Wohnung. Es klingt wunderbar, dass sie so hell und ruhig liegt und du dich dort schon richtig wohlfühlst.

Bei mir war in den letzten Wochen auch ziemlich viel los. Ich besuche momentan einen intensiven B1-Deutschkurs, weil ich im nächsten Monat meine Prüfung ablegen möchte. Außerdem hatte meine Schwester Geburtstag und wir haben mit der ganzen Familie eine schöne Feier organisiert.

Deine Einladung nehme ich natürlich sehr gerne an! Hättest du vielleicht am zweiten Wochenende im nächsten Monat Zeit? Ich könnte am Freitagabend mit dem Zug ankommen und bis Sonntag bleiben. Sag mir bitte kurz Bescheid, ob dir dieser Termin passt und was ich zum Essen oder als kleines Geschenk für die neue Wohnung mitbringen soll.

Übrigens helfe ich dir am Samstag sehr gerne dabei, die restlichen Möbel fertig aufzubauen. Ich bringe auch mein eigenes Werkzeug mit, dann geht es bestimmt ganz schnell!

Ich freue mich schon riesig auf unser Wiedersehen.

Liebe Grüße
Deine Samira`,
      },
      {
        id: 'B',
        category: 'Formelle E-Mail',
        title: 'Anmeldung zu einem Sportkurs und Rückfragen',
        situation:
          'Sie möchten im städtischen Sportverein einen Abendkurs „Fitness & Rücken-Training“ besuchen und schreiben eine E-Mail an die Kursleitung.',
        sourceText:
          'Aushang: „Rücken-Training für Berufstätige · Mittwochs 19:00 Uhr · Sporthalle Süd · Probestunde möglich.“',
        bulletPoints: [
          'Erklären Sie, warum Sie an diesem Sportkurs teilnehmen möchten.',
          'Fragen Sie nach den monatlichen Gebühren und ob man eine eigene Sportmatte mitbringen muss.',
          'Erkundigen Sie sich nach einem Termin für eine kostenlose Probestunde.',
          'Fragen Sie, wie die Anmeldung funktioniert, falls Ihnen der Kurs gefällt.',
        ],
        targetWordsMin: 150,
        targetWordsMax: 200,
        sampleSolution: `Betreff: Anfrage zum Abendkurs „Fitness & Rücken-Training“

Sehr geehrte Damen und Herren,

ich habe Ihren Aushang über den Abendkurs „Fitness & Rücken-Training“ gelesen und interessiere mich sehr für dieses Angebot. Da ich tagsüber viel am Schreibtisch sitze und häufig leichte Rückenschmerzen habe, möchte ich künftig regelmäßig etwas für meine Gesundheit tun. Die Uhrzeit am Mittwochabend passt perfekt zu meinen Arbeitszeiten.

Bevor ich mich fest anmelde, hätte ich jedoch noch einige Fragen. Könnten Sie mir bitte mitteilen, wie hoch die monatliche Kursgebühr ist und ob man für das Training eine eigene Sportmatte mitbringen muss oder ob Matten in der Sporthalle vorhanden sind?

Da auf dem Aushang steht, dass eine Probestunde möglich ist, möchte ich mich gerne erkundigen, ob ich bereits am kommenden Mittwoch um 19:00 Uhr einmal unverbindlich teilnehmen kann.

Außerdem würde ich gerne wissen, wie die verbindliche Anmeldung abläuft und welche Unterlagen ich dafür brauche, falls mir der Kurs gut gefällt.

Vielen Dank im Voraus für Ihre Antwort.

Mit freundlichen Grüßen
Youssef El Idrissi`,
      },
    ],
    criteriaChecklist: [
      {
        id: 'b1_c1',
        label: 'Alle 4 Leitpunkte vollständig beantwortet',
        description: 'Zu jedem der vier vorgegebenen Punkte wurden mindestens 2–3 klare Sätze geschrieben.',
      },
      {
        id: 'b1_c2',
        label: 'Kommunikative Gestaltung (Anrede, Einleitung, Schluss)',
        description: 'Passende Anrede (du/Sie je nach Thema), sinnvolle Reihenfolge der Gedanken und passende Grußformel.',
      },
      {
        id: 'b1_c3',
        label: 'Grammatik & Satzbau (B1-Niveau)',
        description: 'Korrekte Wortstellung in Nebensätzen (weil, dass, wenn, obwohl) sowie korrekte Zeitformen.',
      },
      {
        id: 'b1_c4',
        label: 'Wortschatz & Rechtschreibung',
        description: 'Verständlicher, abwechslungsreicher Wortschatz und korrekte Verwendung von Umlauten (ä, ö, ü, ß).',
      },
      {
        id: 'b1_c5',
        label: 'Angemessene Textlänge (ca. 150–200 Wörter)',
        description: 'Der Umfang liegt im empfohlenen Bereich für ein überzeugendes Prüfungsergebnis.',
      },
    ],
  },
};
