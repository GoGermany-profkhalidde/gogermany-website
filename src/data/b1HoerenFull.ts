import type { HoerenExercise } from '../types/exam';

export const B1_HOEREN_FULL: HoerenExercise[] = [
  // ==========================================
  // B1 HÖREN TEIL 1 (Globalverstehen · je 5 Ansagen & 5 Fragen)
  // ==========================================
  {
    id: 'b1-hoeren-teil1',
    level: 'B1',
    category: 'hoeren',
    part: 1,
    title: 'Teil 1 · Alltag & Ansagen',
    partLabel: 'Hören B1 · Teil 1 · Globalverstehen',
    instructions:
      'Sie hören fünf kurze Ansagen am Telefon, im Supermarkt und am Bahnhof. Sie hören jeden Text einmal. Entscheiden Sie: Richtig oder Falsch?',
    transcript: [
      {
        speaker: 'Ansage 1 (Supermarkt)',
        line: 'Liebe Kundinnen und Kunden, unser Bäckereistand im Eingangsbereich schließt heute wegen Inventur bereits um 18 Uhr. Alle anderen Kassen bleiben wie gewohnt bis 21 Uhr geöffnet.',
      },
      {
        speaker: 'Ansage 2 (Bahnhof)',
        line: 'Achtung auf Gleis 4: Der Regionalexpress nach Hannover fährt heute abweichend von Gleis 7 ab. Bitte nutzen Sie die Unterführung.',
      },
      {
        speaker: 'Ansage 3 (Arztpraxis)',
        line: 'Guten Tag, hier ist die Praxis Dr. König. Unser Telefon ist bis 14 Uhr nur für Notfälle besetzt. Rezepte können Sie gern per E-Mail vorbestellen.',
      },
      {
        speaker: 'Ansage 4 (Sprachschule)',
        line: 'Hallo zusammen, der B1-Kurs findet diese Woche nicht in Raum 204, sondern im Erdgeschoss in Raum 12 statt. Bitte bringen Sie Ihr Arbeitsbuch mit.',
      },
      {
        speaker: 'Ansage 5 (Reisebüro)',
        line: 'Hallo Frau Schneider, hier spricht Herr Baum vom Reisebüro. Ihre Zugfahrkarten nach Basel liegen ab sofort abholbereit. Wir haben heute bis 19 Uhr geöffnet.',
      },
    ],
    statements: [
      {
        number: 1,
        text: 'Der gesamte Supermarkt schließt heute bereits um 18 Uhr.',
        correct: 'falsch',
        explanation: 'Nur der Bäckereistand schließt um 18 Uhr; die Kassen bleiben bis 21 Uhr offen.',
        segmentIndex: 0,
      },
      {
        number: 2,
        text: 'Der Zug nach Hannover fährt heute nicht von Gleis 4, sondern von Gleis 7.',
        correct: 'richtig',
        explanation: 'Der Regionalexpress fährt abweichend von Gleis 7 ab.',
        segmentIndex: 1,
      },
      {
        number: 3,
        text: 'Patienten können Rezepte auch per E-Mail bestellen.',
        correct: 'richtig',
        explanation: 'Die Ansage weist ausdrücklich auf die Vorbestellung per E-Mail hin.',
        segmentIndex: 2,
      },
      {
        number: 4,
        text: 'Der Deutschkurs fällt diese Woche aus.',
        correct: 'falsch',
        explanation: 'Der Kurs findet statt, nur in Raum 12 im Erdgeschoss.',
        segmentIndex: 3,
      },
      {
        number: 5,
        text: 'Frau Schneider kann ihre Fahrkarten noch heute bis 19 Uhr abholen.',
        correct: 'richtig',
        explanation: 'Die Karten liegen ab sofort bis 19 Uhr zur Abholung bereit.',
        segmentIndex: 4,
      },
    ],
  },
  {
    id: 'b1-hoeren-teil1-reisen',
    level: 'B1',
    category: 'hoeren',
    part: 1,
    title: 'Teil 1 · Reisen & Termine',
    partLabel: 'Hören B1 · Teil 1 · Globalverstehen',
    instructions:
      'Sie hören fünf Telefon- und Radioansagen zu Reisen, Terminen und Öffnungszeiten. Entscheiden Sie: Richtig oder Falsch?',
    transcript: [
      {
        speaker: 'Ansage 1 (Zahnarztpraxis)',
        line: 'Guten Tag, Frau Demir, hier spricht die Zahnarztpraxis am Markt. Ihr Termin am Donnerstag um 10 Uhr muss leider um eine Stunde auf 11 Uhr verschoben werden. Bitte rufen Sie uns kurz zurück.',
      },
      {
        speaker: 'Ansage 2 (Flughafen)',
        line: 'Wichtige Information für Fluggäste nach Wien: Wegen starken Nebels verzögert sich der Abflug um rund dreißig Minuten. Das neue Boarding beginnt voraussichtlich um 15:20 Uhr an Gate A8.',
      },
      {
        speaker: 'Ansage 3 (Autowerkstatt)',
        line: 'Hallo Herr Peters, hier ist die Werkstatt AutoFit. Ihr Wagen hat die Inspektion bestanden, allerdings müssen wir noch auf eine neue Bremsleuchte warten. Sie können das Auto morgen ab 13 Uhr abholen.',
      },
      {
        speaker: 'Ansage 4 (Hotel)',
        line: 'Herzlich willkommen im Hotel Seeblick! Das Frühstücksbuffet servieren wir heute ausnahmsweise bereits ab 6:30 Uhr im Wintergarten. Am Nachmittag laden wir alle Gäste zu Kaffee und Kuchen ein.',
      },
      {
        speaker: 'Ansage 5 (Paketshop)',
        line: 'Sehr geehrter Kunde, Ihr Paket konnte gestern nicht zugestellt werden und liegt nun sieben Tage lang in der Filiale Bahnhofstraße 14 für Sie bereit. Bitte bringen Sie Ihren Personalausweis mit.',
      },
    ],
    statements: [
      {
        number: 1,
        text: 'Der Zahnarzttermin von Frau Demir findet am Donnerstag bereits um 9 Uhr statt.',
        correct: 'falsch',
        explanation: 'Der Termin wurde um eine Stunde nach hinten auf 11 Uhr verschoben.',
        segmentIndex: 0,
      },
      {
        number: 2,
        text: 'Der Flug nach Wien startet wegen Nebels etwa eine halbe Stunde später.',
        correct: 'richtig',
        explanation: 'Der Abflug verzögert sich um rund 30 Minuten.',
        segmentIndex: 1,
      },
      {
        number: 3,
        text: 'Herr Peters kann sein Auto noch heute Abend in der Werkstatt abholen.',
        correct: 'falsch',
        explanation: 'Das Auto ist erst morgen ab 13 Uhr abholbereit.',
        segmentIndex: 2,
      },
      {
        number: 4,
        text: 'Im Hotel Seeblick gibt es heute ab 6:30 Uhr Frühstück im Wintergarten.',
        correct: 'richtig',
        explanation: 'Das Frühstück wird heute ausnahmsweise ab 6:30 Uhr serviert.',
        segmentIndex: 3,
      },
      {
        number: 5,
        text: 'Für die Abholung des Pakets im Paketshop braucht man einen Personalausweis.',
        correct: 'richtig',
        explanation: 'Der Kunde soll seinen Personalausweis mitbringen.',
        segmentIndex: 4,
      },
    ],
  },
  {
    id: 'b1-hoeren-teil1-freizeit',
    level: 'B1',
    category: 'hoeren',
    part: 1,
    title: 'Teil 1 · Service & Freizeit',
    partLabel: 'Hören B1 · Teil 1 · Globalverstehen',
    instructions:
      'Sie hören fünf kurze Nachrichten aus Alltag, Sport und Stadtservice. Entscheiden Sie: Richtig oder Falsch?',
    transcript: [
      {
        speaker: 'Ansage 1 (Sportstudio)',
        line: 'Liebe Mitglieder, der Yoga-Kurs am Dienstagabend fällt wegen Krankheit der Trainerin leider aus. Als Ersatz bieten wir zur selben Zeit ein leichtes Rückentraining in Raum 2 an.',
      },
      {
        speaker: 'Ansage 2 (Stadtwerke)',
        line: 'Wichtige Mitteilung für Anwohner der Gartenstraße: Morgen zwischen 8 und 12 Uhr wird wegen Bauarbeiten das kalte Wasser kurzzeitig abgestellt. Bitte füllen Sie sich vorher etwas Wasser ab.',
      },
      {
        speaker: 'Ansage 3 (Theaterkasse)',
        line: 'Guten Tag, hier ist das Stadttheater. Ihre reservierten Karten für die Vorstellung am Samstag bleiben bis dreißig Minuten vor Beginn an der Abendkasse hinterlegt.',
      },
      {
        speaker: 'Ansage 4 (Musikschule)',
        line: 'Hallo Lukas, hier spricht Frau Sommer von der Musikschule. Dein Gitarrenunterricht findet ab nächster Woche immer mittwochs um 16:30 Uhr statt, nicht mehr montags.',
      },
      {
        speaker: 'Ansage 5 (Möbelhaus)',
        line: 'Verehrte Kundinnen und Kunden, heute erhalten Sie in unserer Küchenabteilung zwanzig Prozent Rabatt auf alle sofort lieferbaren Tische und Stühle. Nutzen Sie unsere kostenlose Parkgarage.',
      },
    ],
    statements: [
      {
        number: 1,
        text: 'Am Dienstagabend findet im Sportstudio statt Yoga ein Rückentraining statt.',
        correct: 'richtig',
        explanation: 'Als Ersatz wird zur selben Zeit ein leichtes Rückentraining angeboten.',
        segmentIndex: 0,
      },
      {
        number: 2,
        text: 'In der Gartenstraße gibt es morgen den ganzen Tag lang kein Wasser.',
        correct: 'falsch',
        explanation: 'Das Wasser wird nur zwischen 8 und 12 Uhr abgestellt.',
        segmentIndex: 1,
      },
      {
        number: 3,
        text: 'Die Theaterkarten müssen bereits eine Stunde vor Beginn abgeholt werden.',
        correct: 'falsch',
        explanation: 'Sie bleiben bis 30 Minuten vor Vorstellungsbeginn hinterlegt.',
        segmentIndex: 2,
      },
      {
        number: 4,
        text: 'Lukas hat seinen Gitarrenunterricht künftig am Mittwoch.',
        correct: 'richtig',
        explanation: 'Der Unterricht wechselt ab nächster Woche auf Mittwoch 16:30 Uhr.',
        segmentIndex: 3,
      },
      {
        number: 5,
        text: 'Das Möbelhaus verlangt heute Gebühren für die Nutzung der Parkgarage.',
        correct: 'falsch',
        explanation: 'Die Parkgarage ist kostenlos nutzbar.',
        segmentIndex: 4,
      },
    ],
  },

  // ==========================================
  // B1 HÖREN TEIL 2 (Detailverstehen · je 10 Fragen)
  // ==========================================
  {
    id: 'b1-hoeren-teil2',
    level: 'B1',
    category: 'hoeren',
    part: 2,
    title: 'Teil 2 · Ehrenamt: Fahrradwerkstatt',
    partLabel: 'Hören B1 · Teil 2 · Detailverstehen (10 Aussagen)',
    instructions:
      'Sie hören ein ausführliches Radiogespräch mit Martin Kramer über seine ehrenamtliche Fahrradwerkstatt. Entscheiden Sie: Richtig oder Falsch?',
    transcript: [
      {
        speaker: 'Moderatorin',
        line: 'Hallo und herzlich willkommen beim Stadtmagazin! Heute zu Gast ist Martin Kramer, der seit vier Jahren ehrenamtlich Fahrräder für geflüchtete Familien und Studierende repariert. Martin, wie bist du auf diese Idee gekommen?',
      },
      {
        speaker: 'Martin Kramer',
        line: 'Eigentlich ganz zufällig. In meinem Keller standen drei alte Räder, die niemand mehr fuhr. Über das Stadtteilzentrum habe ich dann gemerkt, wie viele Menschen dringend ein einfaches Fahrrad für den Weg zur Arbeit oder zur Sprachschule brauchen.',
      },
      {
        speaker: 'Moderatorin',
        line: 'Und wie wurde aus den drei alten Fahrrädern eine richtige Werkstatt?',
      },
      {
        speaker: 'Martin Kramer',
        line: 'Zuerst habe ich auf dem Hof meiner Eltern geschraubt. Als die Nachbarn davon hörten, brachten sie immer mehr ungenutzte Räder vorbei. Bald darauf stellte uns die Grundschule kostenlos zwei Abstellräume im alten Hinterhof zur Verfügung.',
      },
      {
        speaker: 'Moderatorin',
        line: 'Wie oft öffnet eure kleine Werkstatt denn in der Woche?',
      },
      {
        speaker: 'Martin Kramer',
        line: 'Wir treffen uns jeden Samstagnachmittag von 14 bis 18 Uhr. Mittlerweile helfen sechs Freiwillige mit, und ein örtlicher Fahrradhändler spendet uns regelmäßig gebrauchte Reifen, Bremszüge und Klingeln.',
      },
      {
        speaker: 'Moderatorin',
        line: 'Müssen die Menschen für ein Fahrrad bei euch etwas bezahlen?',
      },
      {
        speaker: 'Martin Kramer',
        line: 'Nein, die Fahrräder verschenken wir komplett kostenlos. Nur wer später ein ganz neues Schloss möchte, kauft es selbst im Geschäft. Außerdem zeigen wir jedem gleich bei der Abholung, wie man Luft aufpumpt und das Licht kontrolliert.',
      },
      {
        speaker: 'Moderatorin',
        line: 'Kann bei euch jeder mitmachen, auch ohne handwerkliche Ausbildung?',
      },
      {
        speaker: 'Martin Kramer',
        line: 'Auf jeden Fall! Einen Schlauch wechseln oder eine Kette ölen lernt man in zwanzig Minuten. Wichtig ist nur, dass man Freude am Helfen hat. Wer Lust hat, kommt einfach mit bequemer Kleidung vorbei – im Winter gibt es auch immer heißen Tee.',
      },
    ],
    statements: [
      {
        number: 1,
        text: 'Martin Kramer repariert seit vier Jahren beruflich gegen Bezahlung Fahrräder.',
        correct: 'falsch',
        explanation: 'Er arbeitet ehrenamtlich und nicht gegen Bezahlung.',
        segmentIndex: 0,
      },
      {
        number: 2,
        text: 'Die erste Idee entstand, weil in Martins eigenem Keller drei alte Räder standen.',
        correct: 'richtig',
        explanation: 'Er begann mit drei ungenutzten Rädern aus seinem Keller.',
        segmentIndex: 1,
      },
      {
        number: 3,
        text: 'Viele Besucher brauchen die Räder für den Weg zur Arbeit oder zur Sprachschule.',
        correct: 'richtig',
        explanation: 'Über das Stadtteilzentrum erfuhr er von genau diesem Bedarf.',
        segmentIndex: 1,
      },
      {
        number: 4,
        text: 'Die Werkstatt muss jeden Monat hohe Miete an die Grundschule zahlen.',
        correct: 'falsch',
        explanation: 'Die Grundschule stellt die zwei Abstellräume kostenlos zur Verfügung.',
        segmentIndex: 3,
      },
      {
        number: 5,
        text: 'Die Werkstatt hat jeden Samstagnachmittag vier Stunden lang geöffnet.',
        correct: 'richtig',
        explanation: 'Geöffnet ist samstags von 14 bis 18 Uhr.',
        segmentIndex: 5,
      },
      {
        number: 6,
        text: 'Ein lokaler Fahrradhändler unterstützt das Projekt mit gespendeten Teilen.',
        correct: 'richtig',
        explanation: 'Er spendet regelmäßig gebrauchte Reifen, Bremszüge und Klingeln.',
        segmentIndex: 5,
      },
      {
        number: 7,
        text: 'Wer ein repariertes Fahrrad bekommt, muss fünfzig Euro Pfand zahlen.',
        correct: 'falsch',
        explanation: 'Die Fahrräder werden komplett kostenlos verschenkt.',
        segmentIndex: 7,
      },
      {
        number: 8,
        text: 'Bei der Übergabe wird erklärt, wie man das Licht überprüft und Luft aufpumpt.',
        correct: 'richtig',
        explanation: 'Martin und sein Team zeigen dies gleich bei der Abholung.',
        segmentIndex: 7,
      },
      {
        number: 9,
        text: 'Nur ausgebildete Zweiradmechaniker dürfen in der Werkstatt mithelfen.',
        correct: 'falsch',
        explanation: 'Jeder interessierte Helfer ohne Ausbildung ist willkommen.',
        segmentIndex: 9,
      },
      {
        number: 10,
        text: 'Freiwillige sollen für die Arbeit im Team eigene teure Werkzeuge kaufen.',
        correct: 'falsch',
        explanation: 'Man braucht nur bequeme Kleidung und Freude am Helfen.',
        segmentIndex: 9,
      },
    ],
  },
  {
    id: 'b1-hoeren-teil2-umzug',
    level: 'B1',
    category: 'hoeren',
    part: 2,
    title: 'Teil 2 · Umzug aufs Land',
    partLabel: 'Hören B1 · Teil 2 · Detailverstehen (10 Aussagen)',
    instructions:
      'Sie hören ein Interview mit Sabine Hoffmann über ihren Umzug von der Großstadt in ein kleines Dorf. Entscheiden Sie: Richtig oder Falsch?',
    transcript: [
      {
        speaker: 'Moderator',
        line: 'Frau Hoffmann, Sie haben zehn Jahre lang mitten in Hamburg gewohnt und sind vor einem Jahr in ein Dorf mit 900 Einwohnern gezogen. Was hat Sie zu diesem Schritt bewegt?',
      },
      {
        speaker: 'Sabine Hoffmann',
        line: 'Vor allem die Ruhe und die hohen Mieten in der Stadt. Als mein Sohn in die Grundschule kam, wünschten wir uns einen kleinen Garten und weniger Straßenlärm direkt vor dem Schlafzimmerfenster.',
      },
      {
        speaker: 'Moderator',
        line: 'Haben Sie denn sofort eine passende Wohnung oder ein Haus gefunden?',
      },
      {
        speaker: 'Sabine Hoffmann',
        line: 'Die Suche hat fast acht Monate gedauert. Im Internet standen kaum Anzeigen, deshalb haben wir beim Bäcker und im Rathaus Zettel aufgehängt. Genau so haben wir schließlich ein älteres Bauernhaus zur Miete gefunden.',
      },
      {
        speaker: 'Moderator',
        line: 'Wie funktioniert jetzt Ihr Arbeitsweg als Buchhalterin?',
      },
      {
        speaker: 'Sabine Hoffmann',
        line: 'Zum Glück kann ich an drei Tagen pro Woche im Homeoffice arbeiten. An den anderen beiden Tagen fahre ich mit dem Fahrrad zehn Minuten zum Regionalbahnhof und nehme den Zug nach Hamburg – das dauert rund vierzig Minuten.',
      },
      {
        speaker: 'Moderator',
        line: 'War es schwer, im Dorf neue Kontakte zu knüpfen?',
      },
      {
        speaker: 'Sabine Hoffmann',
        line: 'Am Anfang hatte ich tatsächlich etwas Respekt davor. Aber schon am ersten Wochenende brachte die Nachbarin einen Apfelkuchen vorbei. Über den Elternabend der Schule und den Sportverein lernt man hier fast alle Menschen sehr schnell kennen.',
      },
      {
        speaker: 'Moderator',
        line: 'Vermissen Sie manchmal etwas aus dem Großstadtleben?',
      },
      {
        speaker: 'Sabine Hoffmann',
        line: 'Manchmal vermisse ich die große Auswahl an Restaurants spät am Abend oder spontane Kinobesuche zu Fuß. Aber sobald ich morgens die Vögel im Garten höre, weiß ich, dass unsere Entscheidung richtig war.',
      },
    ],
    statements: [
      {
        number: 1,
        text: 'Sabine Hoffmann hat früher zehn Jahre lang in einer Großstadt gelebt.',
        correct: 'richtig',
        explanation: 'Sie wohnte zehn Jahre lang mitten in Hamburg.',
        segmentIndex: 0,
      },
      {
        number: 2,
        text: 'Ein wichtiger Grund für den Umzug waren die steigenden Mietpreise in Hamburg.',
        correct: 'richtig',
        explanation: 'Sie nennt die Ruhe und die hohen Mieten als Hauptgründe.',
        segmentIndex: 1,
      },
      {
        number: 3,
        text: 'Die Familie fand ihr neues Zuhause innerhalb einer einzigen Woche online.',
        correct: 'falsch',
        explanation: 'Die Suche dauerte fast acht Monate.',
        segmentIndex: 3,
      },
      {
        number: 4,
        text: 'Durch Zettel beim Bäcker und im Rathaus wurden sie auf das Haus aufmerksam.',
        correct: 'richtig',
        explanation: 'Genau über diese Aushänge fanden sie das Bauernhaus.',
        segmentIndex: 3,
      },
      {
        number: 5,
        text: 'Sabine Hoffmann muss jeden Tag fünfmal pro Woche ins Büro in Hamburg fahren.',
        correct: 'falsch',
        explanation: 'Sie arbeitet an drei Tagen im Homeoffice und fährt nur an zwei Tagen.',
        segmentIndex: 5,
      },
      {
        number: 6,
        text: 'Sie fährt mit dem Bus von ihrer Haustür direkt bis in die Hamburger Innenstadt.',
        correct: 'falsch',
        explanation: 'Sie radelt zehn Minuten zum Bahnhof und fährt dann mit dem Regionalzug.',
        segmentIndex: 5,
      },
      {
        number: 7,
        text: 'Die Zugfahrt vom Regionalbahnhof nach Hamburg dauert etwa vierzig Minuten.',
        correct: 'richtig',
        explanation: 'Die Bahnfahrt dauert rund vierzig Minuten.',
        segmentIndex: 5,
      },
      {
        number: 8,
        text: 'Im Dorf hatten die Nachbarn am Anfang überhaupt kein Interesse an der neuen Familie.',
        correct: 'falsch',
        explanation: 'Schon am ersten Wochenende brachte eine Nachbarin Kuchen vorbei.',
        segmentIndex: 7,
      },
      {
        number: 9,
        text: 'Über den Sportverein und die Schule fand sie rasch Anschluss.',
        correct: 'richtig',
        explanation: 'Über Elternabend und Sportverein lernt man dort schnell Leute kennen.',
        segmentIndex: 7,
      },
      {
        number: 10,
        text: 'Manchmal fehlen ihr abends die verschiedenen Restaurants und das nahe Kino.',
        correct: 'richtig',
        explanation: 'Genau diese Großstadtangebote vermisst sie gelegentlich.',
        segmentIndex: 9,
      },
    ],
  },
  {
    id: 'b1-hoeren-teil2-weiterbildung',
    level: 'B1',
    category: 'hoeren',
    part: 2,
    title: 'Teil 2 · Beruf & Weiterbildung',
    partLabel: 'Hören B1 · Teil 2 · Detailverstehen (10 Aussagen)',
    instructions:
      'Sie hören ein Gespräch mit Lukas Weber über seinen Berufswechsel vom Koch zum IT-Techniker. Entscheiden Sie: Richtig oder Falsch?',
    transcript: [
      {
        speaker: 'Moderatorin',
        line: 'Willkommen in unserer Sendung „Neustart im Beruf“! Lukas Weber, Sie haben zwölf Jahre lang als Koch gearbeitet und sitzen heute als IT-Support-Spezialist in einem Krankenhaus. Wann kam der Wunsch nach Veränderung?',
      },
      {
        speaker: 'Lukas Weber',
        line: 'Mit Mitte dreißig merkte ich, dass die langen Abendschichten und Wochenenden in der Küche kaum noch zu meinem Familienleben passten. Ich wollte wieder regelmäßige Arbeitszeiten haben.',
      },
      {
        speaker: 'Moderatorin',
        line: 'Warum haben Sie sich ausgerechnet für die Computertechnik entschieden?',
      },
      {
        speaker: 'Lukas Weber',
        line: 'Ich habe schon früher zu Hause die Computer von Freunden repariert und gern logische Fehler gesucht. Eine Beraterin bei der Agentur für Arbeit hat mir dann eine zweijährige Umschulung empfohlen.',
      },
      {
        speaker: 'Moderatorin',
        line: 'Wie sah diese Umschulung konkret aus?',
      },
      {
        speaker: 'Lukas Weber',
        line: 'In den ersten fünfzehn Monaten hatte ich Unterricht zu Netzwerken, Software und Datenschutz. Danach folgte ein neunmonatiges Praktikum genau hier in der Klinik – und dort wurde ich anschließend fest übernommen.',
      },
      {
        speaker: 'Moderatorin',
        line: 'War es schwer, nach vielen Berufsjahren wieder die Schulbank zu drücken?',
      },
      {
        speaker: 'Lukas Weber',
        line: 'Die ersten zwei Monate waren anstrengend, vor allem wegen der englischen Fachbegriffe. Aber wir waren eine tolle Gruppe mit Teilnehmenden zwischen 25 und 50 Jahren und haben oft nach dem Unterricht zusammen gelernt.',
      },
      {
        speaker: 'Moderatorin',
        line: 'Hilft Ihnen Ihre Erfahrung aus der Gastronomie auch im neuen Job?',
      },
      {
        speaker: 'Lukas Weber',
        line: 'Unbedingt! In der Küche musste ich in stressigen Momenten ruhig bleiben – genau das schätzen die Ärztinnen und Pfleger heute, wenn ein Drucker auf der Station dringend repariert werden muss.',
      },
    ],
    statements: [
      {
        number: 1,
        text: 'Lukas Weber hat zwölf Jahre lang in der Gastronomie als Koch gearbeitet.',
        correct: 'richtig',
        explanation: 'Er war zwölf Jahre lang Koch.',
        segmentIndex: 0,
      },
      {
        number: 2,
        text: 'Er verließ seinen alten Beruf, weil er mehr Zeit am Abend und Wochenende für die Familie wollte.',
        correct: 'richtig',
        explanation: 'Abendschichten und Wochenendarbeit passten nicht mehr zum Familienleben.',
        segmentIndex: 1,
      },
      {
        number: 3,
        text: 'Vor der Umschulung hatte Lukas noch nie Interesse an Computern.',
        correct: 'falsch',
        explanation: 'Er reparierte schon früher privat Computer für Freunde.',
        segmentIndex: 3,
      },
      {
        number: 4,
        text: 'Die Berufsberatung unterstützte ihn bei der Wahl der passenden Umschulung.',
        correct: 'richtig',
        explanation: 'Eine Beraterin der Agentur für Arbeit empfahl ihm die Umschulung.',
        segmentIndex: 3,
      },
      {
        number: 5,
        text: 'Die gesamte Umschulung dauerte lediglich drei Monate.',
        correct: 'falsch',
        explanation: 'Es handelte sich um eine zweijährige Umschulung (15 Monate Kurs + 9 Monate Praktikum).',
        segmentIndex: 5,
      },
      {
        number: 6,
        text: 'Sein langes Praktikum absolvierte er bereits in dem Krankenhaus, in dem er heute arbeitet.',
        correct: 'richtig',
        explanation: 'Nach dem neunmonatigen Praktikum in der Klinik wurde er dort übernommen.',
        segmentIndex: 5,
      },
      {
        number: 7,
        text: 'Am Anfang fielen ihm besonders die englischen Fachwörter etwas schwer.',
        correct: 'richtig',
        explanation: 'Die englischen Fachbegriffe waren in den ersten zwei Monaten anstrengend.',
        segmentIndex: 7,
      },
      {
        number: 8,
        text: 'In seiner Lerngruppe waren ausschließlich junge Schulabgänger unter 20.',
        correct: 'falsch',
        explanation: 'Die Teilnehmenden waren zwischen 25 und 50 Jahre alt.',
        segmentIndex: 7,
      },
      {
        number: 9,
        text: 'Lukas findet, dass seine frühere Berufserfahrung im neuen Job völlig nutzlos ist.',
        correct: 'falsch',
        explanation: 'Seine Ruhe in Stresssituationen aus der Küche hilft ihm heute sehr.',
        segmentIndex: 9,
      },
      {
        number: 10,
        text: 'Heute kümmert sich Lukas im Krankenhaus um technische Probleme wie defekte Drucker.',
        correct: 'richtig',
        explanation: 'Er arbeitet dort als IT-Support-Spezialist.',
        segmentIndex: 9,
      },
    ],
  },

  // ==========================================
  // B1 HÖREN TEIL 3 (Selektives Verstehen · je 5 Durchsagen & 5 Fragen)
  // ==========================================
  {
    id: 'b1-hoeren-teil3',
    level: 'B1',
    category: 'hoeren',
    part: 3,
    title: 'Teil 3 · Wetter, Verkehr & Stadt',
    partLabel: 'Hören B1 · Teil 3 · Selektives Verstehen',
    instructions:
      'Sie hören kurze Informationen aus dem Lokalradio und von Stadtbetrieben. Entscheiden Sie: Richtig oder Falsch?',
    transcript: [
      {
        speaker: 'Hinweis 1 (Wetter)',
        line: 'Für das kommende Wochenende wird am Samstagvormittag noch leichter Regen erwartet; ab dem späten Nachmittag lockert es auf, und am Sonntag scheint bei 22 Grad durchgehend die Sonne.',
      },
      {
        speaker: 'Hinweis 2 (Verkehr)',
        line: 'Wegen Bauarbeiten an den Straßenbahngleisen fährt die Linie 4 bis Freitagabend nicht bis zum Hauptbahnhof, sondern endet bereits am Rathausplatz. Ersatzbusse stehen bereit.',
      },
      {
        speaker: 'Hinweis 3 (Museum)',
        line: 'Das Naturkundemuseum bietet am kommenden Sonntag anlässlich seines Jubiläums freien Eintritt für alle Kinder und Jugendlichen unter 18 Jahren; Erwachsene zahlen den normalen Preis.',
      },
      {
        speaker: 'Hinweis 4 (Bücherei)',
        line: 'In den Sommerferien ändert die Stadtbibliothek ihre Öffnungszeiten nicht – sie bleibt wie gewohnt dienstags bis samstags geöffnet.',
      },
      {
        speaker: 'Hinweis 5 (Stadtfest)',
        line: 'Aufgrund der hohen Temperaturen verlegt die Stadt das Kinderkonzert am Samstagnachmittag vom Marktplatz in den schattigen Schlosspark. Der Eintritt bleibt kostenlos.',
      },
    ],
    statements: [
      {
        number: 1,
        text: 'Am Sonntag soll es laut Wetterbericht trocken und sonnig bleiben.',
        correct: 'richtig',
        explanation: 'Am Sonntag scheint bei 22 Grad durchgehend die Sonne.',
        segmentIndex: 0,
      },
      {
        number: 2,
        text: 'Die Straßenbahnlinie 4 fährt bis Freitagabend ganz normal bis zum Hauptbahnhof.',
        correct: 'falsch',
        explanation: 'Sie endet bereits am Rathausplatz; es fahren Ersatzbusse.',
        segmentIndex: 1,
      },
      {
        number: 3,
        text: 'Am Sonntag erhalten auch alle erwachsenen Besucher freien Eintritt ins Naturkundemuseum.',
        correct: 'falsch',
        explanation: 'Nur Kinder und Jugendliche unter 18 Jahren haben freien Eintritt.',
        segmentIndex: 2,
      },
      {
        number: 4,
        text: 'Die Öffnungszeiten der Stadtbibliothek ändern sich während der Sommerferien nicht.',
        correct: 'richtig',
        explanation: 'Sie bleibt wie gewohnt dienstags bis samstags geöffnet.',
        segmentIndex: 3,
      },
      {
        number: 5,
        text: 'Das Kinderkonzert am Samstag findet im Schlosspark statt und kostet keinen Eintritt.',
        correct: 'richtig',
        explanation: 'Es wurde in den schattigen Schlosspark verlegt und bleibt kostenlos.',
        segmentIndex: 4,
      },
    ],
  },
  {
    id: 'b1-hoeren-teil3-kultur',
    level: 'B1',
    category: 'hoeren',
    part: 3,
    title: 'Teil 3 · Kultur & Einkauf',
    partLabel: 'Hören B1 · Teil 3 · Selektives Verstehen',
    instructions:
      'Sie hören fünf kurze Veranstaltungstipps und Kundenhinweise. Entscheiden Sie: Richtig oder Falsch?',
    transcript: [
      {
        speaker: 'Hinweis 1 (Wochenmarkt)',
        line: 'Der Bio-Wochenmarkt auf dem Domplatz findet diese Woche wegen des Stadtlaufs nicht am Samstag, sondern ausnahmsweise schon am Freitag von 8 bis 14 Uhr statt.',
      },
      {
        speaker: 'Hinweis 2 (Kino)',
        line: 'Im Programmkino Gloria läuft am Mittwochabend um 20 Uhr eine französische Komödie im Original mit deutschen Untertiteln. Karten können ab sofort online gebucht werden.',
      },
      {
        speaker: 'Hinweis 3 (Kaufhaus)',
        line: 'Liebe Kundinnen und Kunden, wir schließen unsere Lebensmittelabteilung in zwanzig Minuten. Bitte bezahlen Sie Ihren Einkauf an den Kassen 1 bis 4.',
      },
      {
        speaker: 'Hinweis 4 (Flohmarkt)',
        line: 'Für den großen Kinder-Flohmarkt am kommenden Sonntag auf dem Schulhof der Pestalozzischule ist keine Anmeldung nötig. Eine Standgebühr wird nicht erhoben.',
      },
      {
        speaker: 'Hinweis 5 (Volkshochschule)',
        line: 'Im neuen Kochkurs der Volkshochschule zum Thema mediterrane Küche sind noch drei Plätze frei. Zutaten werden gemeinsam vor Ort gestellt.',
      },
    ],
    statements: [
      {
        number: 1,
        text: 'Der Bio-Wochenmarkt findet diese Woche bereits am Freitag statt.',
        correct: 'richtig',
        explanation: 'Wegen des Stadtlaufs wird er auf Freitag von 8 bis 14 Uhr vorverlegt.',
        segmentIndex: 0,
      },
      {
        number: 2,
        text: 'Der Film am Mittwoch im Kino Gloria wird komplett auf Deutsch synchronisiert gezeigt.',
        correct: 'falsch',
        explanation: 'Er läuft im französischen Original mit deutschen Untertiteln.',
        segmentIndex: 1,
      },
      {
        number: 3,
        text: 'Die Lebensmittelabteilung des Kaufhauses bleibt heute noch über zwei Stunden geöffnet.',
        correct: 'falsch',
        explanation: 'Sie schließt bereits in zwanzig Minuten.',
        segmentIndex: 2,
      },
      {
        number: 4,
        text: 'Wer beim Kinder-Flohmarkt verkaufen möchte, muss vorher ein Formular einsenden.',
        correct: 'falsch',
        explanation: 'Es ist weder eine Anmeldung nötig noch fällt eine Standgebühr an.',
        segmentIndex: 3,
      },
      {
        number: 5,
        text: 'Im mediterranen Kochkurs der Volkshochschule gibt es noch wenige freie Plätze.',
        correct: 'richtig',
        explanation: 'Es sind noch drei Plätze frei.',
        segmentIndex: 4,
      },
    ],
  },
  {
    id: 'b1-hoeren-teil3-gesundheit',
    level: 'B1',
    category: 'hoeren',
    part: 3,
    title: 'Teil 3 · Gesundheit & Sport',
    partLabel: 'Hören B1 · Teil 3 · Selektives Verstehen',
    instructions:
      'Sie hören fünf Hinweise aus Apotheke, Schwimmbad, Bahn und Sportverein. Entscheiden Sie: Richtig oder Falsch?',
    transcript: [
      {
        speaker: 'Hinweis 1 (Apotheke)',
        line: 'Die Bahnhofsapotheke übernimmt an diesem Sonntag den Notdienst von 8 Uhr morgens bis Montag um 8 Uhr. Medikamente werden bei dringendem Bedarf auch mit einem ärztlichen Rezept nach Hause geliefert.',
      },
      {
        speaker: 'Hinweis 2 (Freibad)',
        line: 'Bei sonnigem Wetter öffnet das Freibad am Waldrand ab sofort wieder täglich von 7 bis 20 Uhr. Frühschwimmer erhalten bis 9 Uhr einen ermäßigten Eintrittspreis.',
      },
      {
        speaker: 'Hinweis 3 (Zugansage)',
        line: 'Meine Damen und Herren im ICE 512 nach Frankfurt: Unser Bordbistro im Wagen 6 ist heute wieder geöffnet und bietet warme Speisen sowie frischen Kaffee an.',
      },
      {
        speaker: 'Hinweis 4 (Blutspende)',
        line: 'Das Rote Kreuz lädt am Donnerstag zwischen 14 und 19 Uhr zur Blutspende ins Bürgerhaus ein. Bitte denken Sie daran, vorab ausreichend Wasser zu trinken.',
      },
      {
        speaker: 'Hinweis 5 (Radclub)',
        line: 'Unsere gemütliche Familien-Radtour am Sonntag startet um 10 Uhr am Rathausbrunnen und führt über zwanzig Kilometer auf ebenen Feldwegen zum Badesee.',
      },
    ],
    statements: [
      {
        number: 1,
        text: 'Die Bahnhofsapotheke hat am Sonntag rund um die Uhr Notdienst.',
        correct: 'richtig',
        explanation: 'Der Notdienst dauert von Sonntag 8 Uhr bis Montag 8 Uhr.',
        segmentIndex: 0,
      },
      {
        number: 2,
        text: 'Im Freibad zahlen alle Besucher bis 9 Uhr morgens den vollen Tagespreis.',
        correct: 'falsch',
        explanation: 'Frühschwimmer erhalten bis 9 Uhr einen ermäßigten Eintrittspreis.',
        segmentIndex: 1,
      },
      {
        number: 3,
        text: 'Im ICE nach Frankfurt bleibt das Bordbistro heute geschlossen.',
        correct: 'falsch',
        explanation: 'Das Bordbistro im Wagen 6 ist heute geöffnet.',
        segmentIndex: 2,
      },
      {
        number: 4,
        text: 'Vor der Blutspende am Donnerstag sollte man genug Wasser getrunken haben.',
        correct: 'richtig',
        explanation: 'Die Durchsage bittet darum, vorab ausreichend Wasser zu trinken.',
        segmentIndex: 3,
      },
      {
        number: 5,
        text: 'Die Familien-Radtour am Sonntag führt über steile Bergstraßen.',
        correct: 'falsch',
        explanation: 'Die Strecke verläuft über zwanzig Kilometer auf ebenen Feldwegen.',
        segmentIndex: 4,
      },
    ],
  },
];
