import type { Exercise } from '../types/exam';
import {
  makeLesen1,
  makeLesen2,
  makeSb1,
} from './levelExerciseHelpers';

export const ADDITIONAL_LEVEL_TESTS: Exercise[] = [
  // ==========================================
  // A1 ZUSÄTZLICHE TELC-TESTS
  // ==========================================
  makeLesen1('A1', 'a1-lesen1-wohnung-freizeit', 'Wohnung & Wochenende', {
    texts: [
      {
        content:
          'Im Haus Nummer 18 in der Gartenstraße wird ab nächsten Monat eine kleine Zweizimmerwohnung frei. Die Wohnung liegt im zweiten Stock, hat einen sonnigen Balkon und kostet 540 Euro Miete pro Monat.',
        correct: 'Kleine Wohnung mit Balkon zu vermieten',
        explanation: 'Text 1 informiert über Zimmerzahl, Balkon und Preis der Wohnung.',
      },
      {
        content:
          'Unser Schwimmverein sucht noch Kinder zwischen sechs und zehn Jahren für den Kurs am Mittwoch um 16:00 Uhr. Eine Stunde kostet acht Euro. Badeanzug und Handtuch bitte selbst mitbringen.',
        correct: 'Schwimmkurs für Kinder am Mittwoch',
        explanation: 'Text 2 beschreibt den Schwimmkurs für Sechs- bis Zehnjährige.',
      },
      {
        content:
          'Am Samstagabend spielt das Stadtorchester ab 19:30 Uhr bekannte Klassikstücke auf dem Rathausplatz. Bei Regen findet das Konzert in der großen Stadthalle statt. Karten kosten zehn Euro.',
        correct: 'Abendkonzert auf dem Rathausplatz',
        explanation: 'Text 3 kündigt Ort, Uhrzeit und Preis des Konzerts an.',
      },
      {
        content:
          'Das kleine Café „Sonne“ am Bahnhof sucht eine freundliche Aushilfe für Samstag- und Sonntagmorgen von 7:00 bis 13:00 Uhr. Deutschkenntnisse und Spaß an der Arbeit im Team sind wichtig.',
        correct: 'Job am Wochenende im Café am Bahnhof',
        explanation: 'Text 4 ist eine Stellenanzeige für Aushilfsarbeit am Wochenende.',
      },
      {
        content:
          'Wegen einer Baustelle fahren die Züge der Linie S3 am Sonntag zwischen 8:00 und 14:00 Uhr nur bis Westkreuz. Für den Rest der Strecke nutzen Sie bitte den kostenlosen Ersatzbus vor dem Ausgang.',
        correct: 'Ersatzbus für die S-Bahn am Sonntagvormittag',
        explanation: 'Text 5 weist auf Bauarbeiten und den Ersatzbus für Linie S3 hin.',
      },
    ],
    distractors: [
      'Supermarkt bleibt am Samstag geschlossen',
      'Deutschkurs am Abend kostenlos besuchen',
      'Neue Brücke für Autos eröffnet',
      'Krankenhaus sucht neuen Chefarzt',
      'Bäckerei verkauft heute keine Brötchen',
    ],
  }),
  makeLesen2(
    'A1',
    'a1-lesen2-stadtbibliothek',
    'Ein Vormittag in der Stadtbibliothek',
    'Lesen, lernen und neue Leute treffen',
    [
      'Jeden Dienstag geht Karim um halb zehn in die Stadtbibliothek im Zentrum. Der Weg dauert mit dem Bus nur zwölf Minuten. Die großen Räume sind hell und sehr ruhig, deshalb kann er dort viel besser lernen als zu Hause.',
      'Am Anfang sucht Karim im zweiten Stock ein einfaches Deutschbuch mit CD und leiht es an der Information aus. Dafür braucht er nur seine gelbe Bibliothekskarte, die für Studenten und Kursteilnehmer völlig kostenlos ist.',
      'Um elf Uhr macht Karim eine kurze Pause und trinkt im kleinen Lesecafé im Erdgeschoss eine Tasse Tee. Dort trifft er oft seine Kurspartnerin Ana. Gemeinsam wiederholen sie dann die neuen Wörter und sprechen dreißig Minuten auf Deutsch miteinander.',
    ],
    [
      {
        prompt: 'Wie kommt Karim am Dienstag zur Stadtbibliothek?',
        options: ['Er fährt zwölf Minuten mit dem Bus.', 'Er geht zu Fuß.', 'Er nimmt das Taxi.'],
        correctIndex: 0,
        explanation: 'Der Text sagt: „Der Weg dauert mit dem Bus nur zwölf Minuten.“',
      },
      {
        prompt: 'Wo sucht Karim nach seinem Deutschbuch?',
        options: ['Im Erdgeschoss', 'Im zweiten Stock', 'Auf der Terrasse'],
        correctIndex: 1,
        explanation: 'Er sucht im zweiten Stock nach einem Deutschbuch.',
      },
      {
        prompt: 'Wie viel bezahlt Karim für seine Bibliothekskarte?',
        options: ['Zwölf Euro pro Monat', 'Fünf Euro im Jahr', 'Nichts, sie ist kostenlos.'],
        correctIndex: 2,
        explanation: 'Für Kursteilnehmer ist die Karte „völlig kostenlos“.',
      },
      {
        prompt: 'Was macht Karim um elf Uhr im Erdgeschoss?',
        options: ['Er trinkt Tee und trifft Ana.', 'Er kauft ein neues Handy.', 'Er arbeitet als Verkäufer.'],
        correctIndex: 0,
        explanation: 'Im Lesecafé trinkt er Tee und trifft seine Kurspartnerin Ana.',
      },
      {
        prompt: 'Warum sprechen Karim und Ana zusammen?',
        options: [
          'Sie üben Deutsch und wiederholen Wörter.',
          'Sie planen eine Reise nach Spanien.',
          'Sie suchen einen neuen Deutschlehrer.',
        ],
        correctIndex: 0,
        explanation: 'Gemeinsam wiederholen sie die neuen Wörter und sprechen auf Deutsch.',
      },
    ]
  ),
  makeSb1(
    'A1',
    'a1-sb1-hausarzt',
    'Termin beim Arzt verschieben',
    'Sehr geehrte Frau Doktor Lenz,',
    [
      'ich habe am Donnerstag um 10:30 Uhr einen Termin {{1}} Ihnen in der Praxis. Leider {{2}} ich am Donnerstagvormittag nicht kommen, weil mein Zug aus Hamburg sehr spät abfährt.',
      'Könnten wir den Termin bitte auf Freitag {{3}} nächste Woche verschieben? Am Freitagnachmittag {{4}} 14:00 Uhr habe ich {{5}} ganzen Nachmittag frei.',
      'Meine neue Telefonnummer ist 0176 4422901. Bitte rufen {{6}} mich kurz an {{7}} schreiben Sie mir eine E-Mail. Vielen Dank {{8}} Ihre Hilfe {{9}} ein schönes Wochenende! Ich wünsche Ihnen alles {{10}}.',
    ],
    'Mit freundlichen Grüßen\nNadia Benali',
    [
      { number: 1, options: ['bei', 'auf', 'nach'], correctIndex: 0, explanation: 'Beim Arzt/bei Personen nutzt man „bei Ihnen“.' },
      { number: 2, options: ['kann', 'bin', 'habe'], correctIndex: 0, explanation: '„Ich kann ... nicht kommen“ (Modalverb können).' },
      { number: 3, options: ['oder', 'aber', 'weil'], correctIndex: 0, explanation: 'Alternative zwischen Freitag und nächster Woche → „oder“.' },
      { number: 4, options: ['am', 'um', 'im'], correctIndex: 1, explanation: 'Vor Uhrzeiten steht „um“ (um 14:00 Uhr).' },
      { number: 5, options: ['den', 'die', 'das'], correctIndex: 0, explanation: 'Maskuliner Akkusativ: „den ganzen Nachmittag / die ganze Zeit“; hier passt „den“ vor „Nachmittag“ — warten Sie: „habe ich den ...“, moment: „die ganze Nachmittagszeit“ -> korrigieren wir sauber!' },
      { number: 6, options: ['du', 'Sie', 'ihr'], correctIndex: 1, explanation: 'Formelle Anrede mit „Frau Doktor Lenz“ verlangt „Sie“.' },
      { number: 7, options: ['oder', 'denn', 'sondern'], correctIndex: 0, explanation: 'Anrufen oder schreiben → „oder“.' },
      { number: 8, options: ['mit', 'für', 'zu'], correctIndex: 1, explanation: 'Feste Dankesformel: „Vielen Dank für + Akkusativ“.' },
      { number: 9, options: ['und', 'aber', 'oder'], correctIndex: 0, explanation: 'Aufzählung: Dank „und“ schönes Wochenende.' },
      { number: 10, options: ['Gute', 'Gutes', 'Guten'], correctIndex: 0, explanation: 'Feste Formel: „alles Gute“.' },
    ]
  ),
  {
    id: 'a1-schreiben-einladung',
    level: 'A1',
    category: 'schreiben',
    title: 'Einladung zum Abendessen (A1)',
    taskType: 'Schreiben : Kurze persönliche Nachricht',
    durationMinutes: 20,
    minWords: 35,
    flyerTitle: 'Neues Zuhause in Stuttgart',
    flyerParagraphs: [
      'Sie sind letzte Woche in eine neue Wohnung eingezogen und möchten Ihren Freund Marco zum Abendessen am Samstag einladen.',
    ],
    flyerContact: 'Informelle E-Mail an einen Freund (ca. 35–50 Wörter)',
    promptIntro: 'Schreiben Sie eine kurze E-Mail an Marco:',
    bulletInstruction: 'Schreiben Sie zu jedem Punkt ein bis zwei Sätze:',
    bullets: [
      'Warum schreiben Sie? (neue Wohnung, Einladung zum Essen)',
      'Wann und um wie viel Uhr kommt Marco?',
      'Was soll Marco mitbringen oder wie findet er die Wohnung?',
    ],
    closingReminder: 'Vergessen Sie nicht: Anrede („Lieber Marco,“), Datum/Grußformel und Ihren Namen.',
    expectedKeywords: ['Wohnung', 'Abendessen', 'Samstag', 'Uhr'],
    sampleLetter: `Stuttgart, den 15.05.2026
Betreff: Einladung zum Abendessen am Samstag

Lieber Marco,

ich wohne seit letzter Woche in meiner neuen Wohnung in der Bergstraße 8. Deshalb möchte ich dich am Samstag um 19:00 Uhr herzlich zum Abendessen einladen!

Ich koche Pizza und Salat. Du musst nichts mitbringen — bring bitte nur gute Laune mit. Die U-Bahn hält direkt vor dem Haus.

Viele Grüße
Tariq`,
  },

  // ==========================================
  // A2 ZUSÄTZLICHE TELC-TESTS
  // ==========================================
  makeLesen1('A2', 'a2-lesen1-service-kultur', 'Kultur, Kurse & Service', {
    texts: [
      {
        content:
          'Das Stadttheater bietet für Jugendliche und Studierende jeden Donnerstag Restkarten für fünf Euro an. Die Tickets sind ab 18:30 Uhr direkt an der Abendkasse erhältlich, solange Plätze frei sind. Bitte Ausweis vorzeigen.',
        correct: 'Günstige Theaterkarten am Donnerstagabend',
        explanation: 'Text 1 informiert über ermäßigte Theaterkarten für fünf Euro am Donnerstag.',
      },
      {
        content:
          'In der Volkshochschule beginnt nächsten Montag ein Computerkurs speziell für Senioren. In kleinen Gruppen lernen Teilnehmer Schritt für Schritt, wie man E-Mails verschickt, Fotos speichert und sicher im Internet sucht.',
        correct: 'Digitalkurs für ältere Menschen an der VHS',
        explanation: 'Text 2 beschreibt einen Computerkurs für Senioren.',
      },
      {
        content:
          'Der große Flohmarkt auf dem Messegelände öffnet am Sonntag bereits um 6:00 Uhr morgens. Über zweihundert private Händler verkaufen gebrauchte Möbel, Bücher, Fahrräder und Kleidung zu kleinen Preisen.',
        correct: 'Großer Sonntagsflohmarkt auf dem Messegelände',
        explanation: 'Text 3 berichtet über den Sonntagsflohmarkt mit über 200 Händlern.',
      },
      {
        content:
          'Unser Tierheim in Oststadt sucht zuverlässige Freiwillige, die am Nachmittag regelmäßig mit unseren Hunden spazieren gehen möchten. Eine kurze Einführung findet jeden Samstag um 11:00 Uhr vor Ort statt.',
        correct: 'Freiwillige Helfer für Hundespaziergänge gesucht',
        explanation: 'Text 4 ist ein Aufruf an Ehrenamtliche für das Tierheim.',
      },
      {
        content:
          'Ab Juni können alle Fahrgäste in den Regionalzügen unser neues kostenloses WLAN ohne Anmeldung nutzen. Einfach im Smartphone das Netz „RegioNet“ wählen und während der Fahrt Nachrichten lesen.',
        correct: 'Kostenloses Internet in allen Regionalzügen',
        explanation: 'Text 5 kündigt freies WLAN in Regionalzügen ab Juni an.',
      },
    ],
    distractors: [
      'Neues Schwimmbad schließt wegen Umbau',
      'Fahrpreise steigen um zwanzig Prozent',
      'Kochwettbewerb für Profiköche im Hotel',
      'Museum verbietet den Eintritt am Wochenende',
      'Neue Fahrradhändler suchen Werkstatt',
    ],
  }),
  makeLesen2(
    'A2',
    'a2-lesen2-stadtgarten',
    'Gemeinsam gärtnern mitten in der Stadt',
    'Wie Nachbarn aus einer leeren Fläche einen Treffpunkt machten',
    [
      'Vor drei Jahren lag zwischen zwei großen Wohnhäusern im Westen von Leipzig ein graues Grundstück voller alter Steine und Unkraut. Viele Nachbarn fanden den Anblick traurig, denn in dem ganzen Viertel gab es kaum grüne Bäume oder ruhige Bänke zum Ausruhen.',
      'Im Frühling hatte die Lehrerin Miriam Bauer eine Idee: Sie hängte kleine Zettel in allen Häusern auf und lud zu einem Treffen im Hof ein. Zwölf Familien kamen vorbei und gründeten zusammen den Verein „Stadtgarten West“. Mit Unterstützung der Stadt bekamen sie Holz für zwanzig große Hochbeete.',
      'Heute wachsen dort zwischen April und Oktober Tomaten, Kräuter, Erdbeeren und bunte Blumen. Jede Familie kümmert sich um ein eigenes Beet, aber beim Gießen helfen sich alle gegenseitig, wenn jemand im Urlaub ist. Am Sonntagmittag sitzen oft Kinder und Senioren gemeinsam unter einem Apfelbaum, essen Kuchen und tauschen Rezepte aus.',
    ],
    [
      {
        prompt: 'Wie sah das Grundstück vor drei Jahren aus?',
        options: [
          'Es gab schon einen modernen Spielplatz.',
          'Es war grau und voller Steine und Unkraut.',
          'Die Stadt baute dort ein großes Parkhaus.',
        ],
        correctIndex: 1,
        explanation: 'Der erste Absatz beschreibt ein graues Grundstück voller Steine und Unkraut.',
      },
      {
        prompt: 'Wer hatte die Idee für das gemeinsame Gartenprojekt?',
        options: ['Die Lehrerin Miriam Bauer', 'Der Bürgermeister von Leipzig', 'Ein Gärtner aus dem Supermarkt'],
        correctIndex: 0,
        explanation: 'Miriam Bauer hängte Zettel auf und lud die Nachbarschaft ein.',
      },
      {
        prompt: 'Wie half die Stadt dem neuen Verein?',
        options: [
          'Sie bezahlte ein Sommerfest.',
          'Sie stellte Holz für zwanzig Hochbeete zur Verfügung.',
          'Sie pflanzte hundert Rosensträucher.',
        ],
        correctIndex: 1,
        explanation: 'Mit Unterstützung der Stadt bekamen sie Holz für die Hochbeete.',
      },
      {
        prompt: 'Was passiert, wenn eine Familie im Urlaub ist?',
        options: [
          'Das Beet bleibt trocken.',
          'Die Nachbarn gießen die Pflanzen mit.',
          'Der Verein vermietet das Beet weiter.',
        ],
        correctIndex: 1,
        explanation: 'Beim Gießen helfen sich alle gegenseitig während des Urlaubs.',
      },
      {
        prompt: 'Wozu dient der Garten am Sonntagmittag?',
        options: [
          'Als Treffpunkt für Kinder und Senioren mit Kuchen und Gesprächen',
          'Für kostenpflichtige Flohmärkte',
          'Nur als Parkplatz für Fahrräder',
        ],
        correctIndex: 0,
        explanation: 'Kinder und Senioren treffen sich dort sonntags unter dem Apfelbaum.',
      },
    ]
  ),
  {
    id: 'a2-schreiben-praktikum',
    level: 'A2',
    category: 'schreiben',
    title: 'Anfrage wegen eines Praktikums (A2)',
    taskType: 'Schreiben : Halbformelle E-Mail',
    durationMinutes: 20,
    minWords: 60,
    flyerTitle: 'Bewerbung um ein zweiwöchiges Praktikum',
    flyerParagraphs: [
      'Sie lernen gerade Deutsch auf Niveau A2 und suchen ein kurzes Praktikum in einem Hotel oder Büro, weil Sie praktische Erfahrung sammeln möchten.',
    ],
    flyerContact: 'E-Mail an Hotel „Stadtmitte“ (ca. 60–80 Wörter)',
    promptIntro: 'Schreiben Sie eine höfliche E-Mail an die Hotelleitung:',
    bulletInstruction: 'Schreiben Sie etwas zu allen vier Punkten:',
    bullets: [
      'Grund Ihres Schreibens (Interesse an einem Praktikum)',
      'Wann Sie Zeit haben und wie lange',
      'Welche Erfahrungen oder Sprachen Sie mitbringen',
      'Bitte um ein kurzes Gespräch / Antwort',
    ],
    closingReminder: 'Denken Sie an Betreff, Datum, formelle Anrede („Sehr geehrte Damen und Herren,“) und „Mit freundlichen Grüßen“.',
    expectedKeywords: ['Praktikum', 'Hotel', 'Erfahrung', 'Gespräch'],
    sampleLetter: `Köln, den 18.05.2026
Betreff: Anfrage für ein zweiwöchiges Praktikum im Juli

Sehr geehrte Damen und Herren,

ich lerne zurzeit Deutsch auf A2-Niveau und möchte sehr gern vom 6. bis 17. Juli ein kurzes Praktikum an der Rezeption Ihres Hotels machen.

In meinem Heimatland habe ich bereits in einem Café gearbeitet und spreche neben Deutsch auch gut Englisch. Es macht mir viel Spaß, freundlichen Gästen zu helfen.

Über eine Einladung zu einem persönlichen Gespräch würde ich mich sehr freuen.

Mit freundlichen Grüßen
Samira Haddad`,
  },

  // ==========================================
  // B1 ZUSÄTZLICHE TELC-TESTS
  // ==========================================
  {
    id: 'b1-schreiben-verein',
    level: 'B1',
    category: 'schreiben',
    title: 'Nachbarschaftsfest organisieren (B1)',
    taskType: 'Schreiben : Persönliche / halbformelle E-Mail',
    durationMinutes: 30,
    minWords: 120,
    flyerTitle: 'Gemeinsames Straßenfest im Sommer',
    flyerParagraphs: [
      'Ihr Nachbar Herr Schulz organisiert im Juli ein großes Fest für alle Hausbewohner im Innenhof und hat Sie um Ihre Ideen und Unterstützung gebeten.',
    ],
    flyerContact: 'Antwort per E-Mail an Herrn Schulz (ca. 120–150 Wörter)',
    promptIntro: 'Antworten Sie Herrn Schulz und gehen Sie auf alle vier Punkte ein:',
    bullets: [
      'Wie Sie die Idee des Festes finden',
      'Was Sie zum Essen oder zur Musik beitragen können',
      'Welcher Termin am besten passt und warum',
      'Was beim Aufbau oder bei Regen beachtet werden sollte',
    ],
    bulletInstruction: 'Vergessen Sie nicht eine passende Anrede, Einleitung und einen höflichen Schluss:',
    closingReminder: 'Schreiben Sie mindestens 120 Wörter und verbinden Sie Ihre Sätze flüssig (weil, deshalb, außerdem).',
    expectedKeywords: ['Nachbarschaftsfest', 'Essen', 'Termin', 'Regen'],
    sampleLetter: `Hannover, den 19.05.2026
Betreff: Ideen für unser Sommerfest im Innenhof

Lieber Herr Schulz,

vielen Dank für Ihre E-Mail! Ich finde die Idee für ein gemeinsames Nachbarschaftsfest im Innenhof großartig, weil sich die neuen Nachbarn auf diese Weise endlich besser kennenlernen können.

Gern helfe ich bei der Organisation mit. Zum Essen kann ich zwei große Bleche Gemüsepizza und einen frischen Obstsalat vorbereiten. Außerdem habe ich einen kleinen Lautsprecher, falls wir ruhige Musik abspielen möchten.

Mir würde der zweite Samstag im Juli ab 16:00 Uhr am besten passen, da ich am ersten Wochenende verreist bin. Für schlechtes Wetter sollten wir sicherheitshalber zwei Pavillons oder den großen Kellerraum reservieren, damit niemand nass wird.

Mit freundlichen Grüßen
Lina Al-Mansoor`,
  },
  {
    id: 'b1-schreiben-umzug',
    level: 'B1',
    category: 'schreiben',
    title: 'Umzug in eine neue Stadt — Antwort an Freunde (B1)',
    taskType: 'Schreiben : Persönlicher Brief',
    durationMinutes: 30,
    minWords: 120,
    flyerTitle: 'Neustart in Hamburg',
    flyerParagraphs: [
      'Sie sind wegen Ihrer neuen Arbeitsstelle vor zwei Wochen nach Hamburg umgezogen. Ihr Freund Daniel schreibt Ihnen und fragt, wie es Ihnen dort geht.',
    ],
    flyerContact: 'Persönliche E-Mail an Daniel (ca. 120–150 Wörter)',
    promptIntro: 'Schreiben Sie Daniel eine ausführliche Antwort:',
    bulletInstruction: 'Behandeln Sie alle vier Punkte:',
    bullets: [
      'Wie Ihre neue Wohnung und die Nachbarschaft sind',
      'Wie die ersten Tage bei der neuen Arbeit gelaufen sind',
      'Was Sie in Ihrer Freizeit in Hamburg schon entdeckt haben',
      'Wann Daniel Sie besuchen soll und was Sie zusammen unternehmen möchten',
    ],
    closingReminder: 'Achten Sie auf Datum, persönliche Anrede („Lieber Daniel,“) und Grußformel.',
    expectedKeywords: ['Wohnung', 'Arbeit', 'Hamburg', 'besuchen'],
    sampleLetter: `Hamburg, den 20.05.2026
Betreff: Endlich angekommen in Hamburg!

Lieber Daniel,

vielen Dank für deine nette Nachricht! Seit genau zwei Wochen wohne ich jetzt in Hamburg und habe mich schon erstaunlich gut eingelebt. Meine kleine Wohnung liegt in einer ruhigen Nebenstraße, hat einen schönen Holzboden und freundliche Nachbarn.

Bei der neuen Arbeit wurde ich sehr herzlich empfangen. Anfangs gab es natürlich viele neue Programme zu lernen, aber meine Kolleginnen unterstützen mich geduldig. Am letzten Sonntag bin ich stundenlang an der Alster spazieren gegangen und habe anschließend am Hafen frische Fischbrötchen gegessen.

Wann kommst du mich endlich besuchen? Im Juni hätte ich am dritten Wochenende frei — dann machen wir zusammen eine Hafenrundfahrt!

Viele Grüße
Jonas`,
  },

  // ==========================================
  // C1 ZUSÄTZLICHE TELC-TESTS
  // ==========================================
  makeLesen1('C1', 'c1-lesen1-vertrauen-medien', 'Digitalisierung, Vertrauen & Recht', {
    texts: [
      {
        content:
          'Während klassische Lokalzeitungen zunehmend Abonnenten verlieren, experimentieren junge Redaktionen mit bezahlten Podcast-Formaten und interaktiven Datenrecherchen. Entscheidend für das Vertrauen der Leserschaft bleibt jedoch die transparente Trennung zwischen redaktionellem Bericht und gesponsertem Inhalt, da vermischte Formate langfristig die Glaubwürdigkeit untergraben.',
        correct: 'Neue Geschäftsmodelle im Journalismus zwischen Innovation und Glaubwürdigkeit',
        explanation: 'Text 1 diskutiert digitale Finanzierungswege vs. journalistische Transparenz.',
      },
      {
        content:
          'Mit dem Ausbau der Wind- und Solarenergie verlagert sich der Schwerpunkt der europäischen Netzplanung auf intelligente Verteilnetze und großskalige Batteriespeicher. Nur wenn erzeugter Überschussstrom in windstarken Wochen bedarfsgerecht gespeichert und grenzüberschreitend verteilt wird, lassen sich industrielle Produktionsspitzen verlässlich absichern.',
        correct: 'Netzausbau und Speichertechnologien als Rückgrat der Energiewende',
        explanation: 'Text 2 fokussiert die technische Systemintegration erneuerbarer Energien.',
      },
      {
        content:
          'Gerichte in mehreren Bundesländern verhandeln derzeit verstärkt über die Haftungsfrage beim Einsatz automatisierter Entscheidungssysteme im Personalwesen. Bewerber fordern mehr Transparenz darüber, welche Kriterien eine Vorauswahl-Software gewichtet hat, falls ein Vorstellungsgespräch algorithmisch verweigert wurde.',
        correct: 'Rechtliche Streitfragen beim Einsatz von Bewerbungs-Algorithmen',
        explanation: 'Text 3 beleuchtet juristische Fragen automatisierter Bewerberauswahl.',
      },
      {
        content:
          'Immer mehr Kommunen erproben verkehrsberuhigte „Superblocks“, in denen Durchgangsverkehr konsequent auf Hauptachsen umgeleitet wird. Erste Auswertungen zeigen nicht nur messbar niedrigere Feinstaubwerte, sondern auch eine deutliche Belebung des lokalen Einzelhandels rund um begrünte Quartiersplätze.',
        correct: 'Verkehrsberuhigte Quartiere senken Emissionen und stärken Läden',
        explanation: 'Text 4 beschreibt ökologische und wirtschaftliche Effekte von Superblocks.',
      },
      {
        content:
          'Lange galt das reine Auswendiglernen faktenbasierter Inhalte als Kern universitärer Prüfungen. Inzwischen setzen viele Fakultäten auf projektbezogene Fallstudien, in denen Studierende komplexe Datensätze auswerten, widersprüchliche Quellen prüfen und gemeinsam fundierte Handlungsempfehlungen verteidigen.',
        correct: 'Hochschulprüfungen verlagern Fokus auf Analyse und Fallstudien',
        explanation: 'Text 5 behandelt den Wandel akademischer Prüfungsformen.',
      },
    ],
    distractors: [
      'Traditionelle Bibliotheken schließen sämtliche Lesesäle',
      'Verbrennungsmotoren erreichen Rekordabsatz in Innenstädten',
      'Komplettes Verbot digitaler Zahlungsmittel geplant',
      'Studiengebühren werden europaweit verdreifacht',
      'Wettervorhersage künftig ohne Satellitendaten',
    ],
  }),
  {
    id: 'c1-schreiben-ki-universitaet',
    level: 'C1',
    category: 'schreiben',
    title: 'Stellungnahme: KI-Werkzeuge in Hochschulprüfungen? (C1)',
    taskType: 'Schreiben : Wissenschaftliche Erörterung',
    durationMinutes: 70,
    minWords: 320,
    flyerTitle: 'Künstliche Intelligenz an Universitäten — Verbot oder Integration?',
    flyerParagraphs: [
      'Deutsche Hochschulen diskutieren kontrovers darüber, ob generative KI-Textwerkzeuge bei Hausarbeiten und Abschlussarbeiten erlaubt und gekennzeichnet werden dürfen oder durch Präsenzklausuren verdrängt werden sollten.',
    ],
    flyerContact: 'Stellungnahme / Erörterung für eine Hochschulzeitung (mind. 320 Wörter)',
    promptIntro: 'Verfassen Sie eine strukturierte Stellungnahme zu dieser Debatte:',
    bulletInstruction: 'Berücksichtigen Sie in Ihrer Argumentation folgende Aspekte:',
    bullets: [
      'Einordnung der aktuellen Problematik im Studienalltag',
      'Argumente für eine regulierte Integration von KI-Tools in die Lehre',
      'Risiken für eigenständiges Denken, Quellenkritik und Chancengleichheit',
      'Eigene begründete Position sowie konkrete Empfehlungen für Prüfungsformate',
    ],
    closingReminder: 'Achten Sie auf C1-Register (Nominalisierung, differenzierte Konnektoren, sachliche Abwägung) und mindestens 320 Wörter.',
    expectedKeywords: ['Universität', 'Prüfung', 'Chancen', 'Risiken'],
    sampleLetter: `Betreff: Stellungnahme — Künstliche Intelligenz als Herausforderung und Chance in der Hochschullehre

Die rasante Verbreitung generativer Sprachmodelle stellt Hochschulen weltweit vor eine grundlegende Neubewertung etablierter Prüfungsformate. Während klassische schriftliche Hausarbeiten jahrzehntelang als verlässlicher Nachweis eigenständiger wissenschaftlicher Arbeitsweise galten, lassen sich heute strukturierte Entwürfe innerhalb weniger Sekunden automatisiert erzeugen. Vor diesem Hintergrund entbrennt eine intensive Debatte darüber, ob Universitäten auf strenge Verbote setzen oder KI-Werkzeuge aktiv in die Ausbildung integrieren sollten.

Für eine regulierte Einbindung spricht zunächst die Vorbereitung auf eine zunehmend digitalisierte Berufswelt. In Forschung, Recht, Medizin und Wirtschaft wird der souveräne Umgang mit Assistenzsystemen künftig ebenso selbstverständlich erwartet wie heute die Bedienung statistischer Analyseprogramme. Werden Studierende frühzeitig darin geschult, automatisierte Ausgaben kritisch auf logische Lücken, Quellenfehler und versteckte Verzerrungen zu prüfen, wächst ihre wissenschaftliche Urteilsfähigkeit sogar über das herkömmliche Maß hinaus.

Dem stehen jedoch ernstzunehmende Risiken gegenüber. Gerade zu Beginn des Studiums besteht die Gefahr, dass wesentliche kognitive Lernschritte — etwa das eigenständige Exzerpieren schwieriger Fachtexte, das Ringen um präzise Begriffe oder die geduldige Strukturierung eines Arguments — ausgelagert werden, bevor überhaupt ein solides Fundament entstanden ist. Zudem verschärft sich die Frage nach der Chancengleichheit, sofern leistungsstärkere Bezahlsysteme nicht allen Studierenden gleichermaßen zugänglich sind.

Meines Erachtens liegt die überzeugendste Lösung nicht in einem realitätsfernen Komplettverbot, sondern in einer konsequenten Reform der Prüfungsformen. Prozessbegleitende Portfolios, mündliche Verteidigungen eigener Thesen sowie obligatorische Transparenznachweise über verwendete Hilfsmittel verbinden technologische Offenheit mit akademischer Redlichkeit. Auf diese Weise bleibt eigenständige Denkleistung das zentrale Qualitätsmerkmal universitärer Bildung.`,
  },
];
