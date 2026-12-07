import type { TelcB1OfficialExam } from '../../types/telcLevels';

export const TELC_B1_EXAMS_PART_1: TelcB1OfficialExam[] = [
  /* ==========================================================================
   * TELC B1 — MODELLPRÜFUNG 1 (Gratis testen): Wohnen, Nachbarschaft & Umzug
   * ======================================================================== */
  {
    id: 'telc-b1-modell-1',
    level: 'B1',
    examNumber: 1,
    label: 'telc Deutsch B1 · Modellprüfung 1',
    themeDe: 'Wohnen, Nachbarschaft & Umzug',
    themeAr: 'السكن والجيران والانتقال في ألمانيا',
    isFreeForGuests: true,
    leseverstehen: {
      teil1: {
        instructionDe:
          'Lesen Sie zuerst die fünf Texte (1–5) und danach die zehn Überschriften (a–j). Welche Überschrift passt zu welchem Text? Jede Überschrift darf nur einmal verwendet werden.',
        headings: [
          { key: 'a', text: 'Günstige Möbel selbst reparieren statt neu kaufen' },
          { key: 'b', text: 'Wohngemeinschaften für Jung und Alt immer beliebter' },
          { key: 'c', text: 'So sparen Mieter im Winter spürbar Heizkosten' },
          { key: 'd', text: 'Neue Regeln für die Mülltrennung im Innenhof' },
          { key: 'e', text: 'Umzug am Wochenende: Wann Nachbarn informiert werden sollten' },
          { key: 'f', text: 'Kleiner Balkon als grüner Gemüsegarten mitten in der Stadt' },
          { key: 'g', text: 'Warum immer mehr Familien aufs Land ziehen' },
          { key: 'h', text: 'Kostenlose Rechtsberatung bei Problemen mit der Nebenkostenabrechnung' },
          { key: 'i', text: 'Ein Treppenhaus wird zur kleinen Nachbarschaftsbibliothek' },
          { key: 'j', text: 'Haustiere in Mietwohnungen: Was im Vertrag stehen muss' },
        ],
        texts: [
          {
            number: 1,
            text: 'In einem Mehrfamilienhaus in Nürnberg stand jahrelang ein altes Holzregal im Erdgeschoss leer. Vor sechs Monaten stellte die Rentnerin Hildegard Braun ihre ersten Krimis hinein und klebte einen Zettel dazu: „Nimm ein Buch, bring ein Buch.“ Inzwischen tauschen über zwanzig Hausbewohner regelmäßig Romane, Kochbücher und Kinderbücher aus. Besonders am Sonntagabend kommen dort oft Menschen ins Gespräch, die früher nur kurz im Flur grüßten.',
            correctKey: 'i',
            explanationDe: 'Ein leeres Regal im Hausflur wurde zu einer kleinen Bibliothek für die Nachbarn.',
          },
          {
            number: 2,
            text: 'Studenten suchen bezahlbaren Wohnraum, ältere Menschen leben oft allein in großen Wohnungen. Das Projekt „Wohnen für Hilfe“ in Freiburg bringt beide Gruppen zusammen: Für jeden Quadratmeter des eigenen Zimmers helfen Studierende eine Stunde im Monat beim Einkaufen, im Garten oder am Computer. Miete zahlen sie keine, sondern nur die laufenden Nebenkosten.',
            correctKey: 'b',
            explanationDe: 'Junge Studierende und Senioren teilen sich eine Wohnung und unterstützen sich gegenseitig.',
          },
          {
            number: 3,
            text: 'Viele Menschen glauben, dass man gekippte Fenster den ganzen Tag offen lassen sollte. Fachleute der Energieberatung raten jedoch zum kurzen Stoßlüften: Drei- bis viermal täglich für fünf Minuten alle Fenster weit öffnen und währenddessen die Heizung herunterdrehen. Schon ein Grad weniger Raumtemperatur senkt den jährlichen Energieverbrauch um rund sechs Prozent.',
            correctKey: 'c',
            explanationDe: 'Der Text gibt praktische Tipps zum richtigen Lüften und zum Senken der Heizkosten.',
          },
          {
            number: 4,
            text: 'Selbst auf nur drei Quadratmetern lassen sich frische Kräuter, Kirschtomaten und Pflücksalat anbauen. Wichtig sind tiefe Kübel mit Wasserabfluss und hochwertige Erde aus dem Gartenmarkt. Wer morgens oder spät abends gießt, verhindert, dass die Pflanzen in der Mittagssonne verbrennen, und kann den ganzen Sommer über direkt vor dem Wohnzimmerfenster ernten.',
            correctKey: 'f',
            explanationDe: 'Auch ein kleiner Stadtbalkon eignet sich gut für den Anbau von Kräutern und Gemüse.',
          },
          {
            number: 5,
            text: 'Ein wackeliger Küchenstuhl oder eine Kommode mit klemmender Schublade landet heute oft viel zu schnell auf dem Sperrmüll. In sogenannten offenen Holzwerkstätten können Besucher am Samstagnachmittag Werkzeug ausleihen und unter Anleitung erfahrener Tischler ihre Möbel wieder stabil machen. Man bezahlt lediglich das benötigte Material wie Schrauben, Leim oder Schleifpapier.',
            correctKey: 'a',
            explanationDe: 'In offenen Werkstätten reparieren Besucher beschädigte Möbel günstig selbst.',
          },
        ],
      },
      teil2: {
        instructionDe:
          'Lesen Sie den Zeitungsartikel und entscheiden Sie, welche Lösung (a, b oder c) jeweils richtig ist.',
        articleTitle: 'Ein Haus voller Werkzeuge – warum Teilen die Nachbarschaft verändert',
        articleSubtitle: 'In Leipzig leihen sich Mieter Bohrmaschine, Leiter und Nähmaschine statt alles doppelt zu kaufen',
        articleParagraphs: [
          'Als der Elektriker Lukas Bergmann vor drei Jahren in den Leipziger Westen zog, wollte er nur schnell zwei Bücherregale an der Wand befestigen. Im Baumarkt kostete eine gute Schlagbohrmaschine fast 140 Euro – viel Geld für ein Gerät, das danach vermutlich monatelang im Schrank liegen würde. Also klingelte er einfach bei seinen Nachbarn im zweiten Stock und lieh sich eine aus.',
          'Aus dieser spontanen Idee entstand wenige Wochen später das „Nachbar-Depot“, ein kleiner Raum im Fahrradkeller, den die Hausverwaltung kostenlos zur Verfügung stellte. Dort lagern heute über achtzig Gegenstände: eine große Klappleiter, ein Dampfreiniger, Campingzelte, sogar eine elektrische Nähmaschine und mehrere Gesellschaftsspiele für verregnete Sonntage.',
          'Alle Bewohner des Wohnblocks mit insgesamt 36 Parteien können Mitglied werden. Ein Jahresbeitrag von zwölf Euro deckt kleine Reparaturen oder neue Bohrer ab. Wer etwas ausleihen möchte, trägt seinen Namen und das Rückgabedatum in ein schlichtes Papierheft an der Tür ein. Eine komplizierte App wollten die Initiatoren bewusst nicht einführen, damit auch ältere Mieter ohne Smartphone problemlos mitmachen können.',
          'Die Hausverwaltung zieht nach zwei Jahren eine überraschend positive Bilanz: Nicht nur die Kellerabteile sind aufgeräumter, auch Beschwerden über Lärm oder Streit im Hof sind deutlich seltener geworden. „Wenn man sich gegenseitig die Heckenschere ausleiht, redet man bei kleinen Problemen sofort freundlich miteinander, statt gleich einen Brief zu schreiben“, erzählt Bergmann lachend.',
        ],
        questions: [
          {
            number: 6,
            prompt: 'Warum kaufte Lukas Bergmann keine eigene Bohrmaschine?',
            options: {
              a: 'Er wusste nicht, welches Modell für seine Wände passt.',
              b: 'Der Preis war ihm für die seltene Nutzung zu hoch.',
              c: 'Im Baumarkt gab es an diesem Tag keine Geräte mehr.',
            },
            correctKey: 'b',
            explanationDe: '140 Euro waren ihm zu viel für ein Gerät, das danach monatelang im Schrank liegen würde.',
          },
          {
            number: 7,
            prompt: 'Wie bekam die Initiative den Raum für das „Nachbar-Depot“?',
            options: {
              a: 'Die Hausverwaltung stellte ihn ohne Miete bereit.',
              b: 'Die Mieter bezahlten gemeinsam eine kleine Monatsmiete.',
              c: 'Lukas Bergmann räumte dafür seinen eigenen Keller aus.',
            },
            correctKey: 'a',
            explanationDe: 'Die Hausverwaltung stellte den Raum im Fahrradkeller kostenlos zur Verfügung.',
          },
          {
            number: 8,
            prompt: 'Wofür wird der Jahresbeitrag von zwölf Euro verwendet?',
            options: {
              a: 'Für die Reinigung des Treppenhauses.',
              b: 'Für die Miete des Fahrradkellers.',
              c: 'Für Ersatzteile und kleine Reparaturen an den Geräten.',
            },
            correctKey: 'c',
            explanationDe: 'Mit den zwölf Euro pro Jahr werden kleine Reparaturen oder neue Bohrer bezahlt.',
          },
          {
            number: 9,
            prompt: 'Warum nutzen die Bewohner ein Papierheft statt einer Smartphone-App?',
            options: {
              a: 'Weil es im Keller keinen Handyempfang gibt.',
              b: 'Damit auch ältere Nachbarn ohne Smartphone teilnehmen können.',
              c: 'Weil eine eigene App zu teuer in der Entwicklung war.',
            },
            correctKey: 'b',
            explanationDe: 'Die Initiatoren verzichteten bewusst auf eine App, um niemanden ohne Smartphone auszuschließen.',
          },
          {
            number: 10,
            prompt: 'Welche positive Folge beobachtet die Hausverwaltung seitdem?',
            options: {
              a: 'Die Mieten im Wohnblock konnten gesenkt werden.',
              b: 'Es gibt weniger Konflikte zwischen den Nachbarn.',
              c: 'Mehr Familien haben einen eigenen Garten bekommen.',
            },
            correctKey: 'b',
            explanationDe: 'Beschwerden über Lärm und Streit im Hof sind deutlich zurückgegangen.',
          },
        ],
      },
      teil3: {
        instructionDe:
          'Lesen Sie zuerst die zehn Situationen (11–20) und dann die zwölf Anzeigen (a–l). Welche Anzeige passt zu welcher Situation? Wenn es keine passende Anzeige gibt, wählen Sie „x“.',
        ads: [
          {
            key: 'a',
            title: 'Umzugs-Express Nord',
            body: 'Professionelle Umzüge am Werktag und am Samstag. Kartons gratis zur Ausleihe, inklusive Möbelabbau und Aufbau. Festpreis nach Besichtigung.',
          },
          {
            key: 'b',
            title: 'WG-Zimmer nahe Hauptbahnhof',
            body: 'Helles 16-m²-Zimmer ab 1. Mai in ruhiger 3er-WG (Nichtraucher). 380 € warm, Küche komplett ausgestattet. Ideal für Berufstätige oder Studierende.',
          },
          {
            key: 'c',
            title: 'Hausmeisterservice Grün & Klar',
            body: 'Treppenhausreinigung, Rasenmähen und Winterdienst für Mehrfamilienhäuser und Gewerbe. Zuverlässig seit 15 Jahren.',
          },
          {
            key: 'd',
            title: 'Schlüsseldienst 24h Sofort-Hilfe',
            body: 'Zugefallene Wohnungstür? Wir öffnen beschädigungsfrei in 25 Minuten im gesamten Stadtgebiet. Klare Preise ab 69 € – auch nachts.',
          },
          {
            key: 'e',
            title: 'Mieterverein Stadtmittelpunkt',
            body: 'Prüfung von Mietverträgen, Kaution und Nebenkostenabrechnungen durch Fachjuristen. Sprechstunde dienstags und donnerstags nach Anmeldung.',
          },
          {
            key: 'f',
            title: 'Secondhand-Möbelhalle Süd',
            body: 'Gepflegte Sofas, Esstische, Kleiderschränke und Waschmaschinen zu kleinen Preisen. Lieferung bis in die Wohnung gegen geringen Aufpreis.',
          },
          {
            key: 'g',
            title: 'Transporter-Verleih FlexiVan',
            body: 'Selbst fahren und sparen! Kleintransporter ab 39 € pro Tag inklusive 100 km. Führerschein Klasse B genügt. Abholung auch sonntags.',
          },
          {
            key: 'h',
            title: 'Malerbetrieb Farbenfroh',
            body: 'Wohnungsübergabe ohne Stress: Wir streichen Wände und Decken fachgerecht in Weiß und schließen alte Bohrlöcher. Kurzfristige Termine frei.',
          },
          {
            key: 'i',
            title: 'Ferienwohnung am Bodensee',
            body: 'Gemütliche 2-Zimmer-Wohnung mit Seeblick für bis zu 4 Personen. Buchbar ab 3 Nächten, Parkplatz direkt vor dem Haus.',
          },
          {
            key: 'j',
            title: 'Elektro-Notdienst Meister Weber',
            body: 'Stromausfall, defekter Herd oder kaputte Steckdose? Schnelle Reparatur durch geprüfte Elektriker von Montag bis Samstag.',
          },
          {
            key: 'k',
            title: 'Lagerbox SicherPlatz',
            body: 'Trockene, videoüberwachte Lagerräume von 2 bis 15 m². Monatlich kündbar – ideal bei Auslandssemester oder Renovierung.',
          },
          {
            key: 'l',
            title: 'Tiersitter-Netzwerk Pfötchen',
            body: 'Liebevolle Betreuung für Katzen, Hunde und Kleintiere in Ihrer Wohnung während Urlaub oder Geschäftsreise.',
          },
        ],
        situations: [
          {
            number: 11,
            text: 'Sie möchten beim Umzug Geld sparen und die Möbel mit Freunden in einem gemieteten Lieferwagen selbst fahren.',
            correctKey: 'g',
            explanationDe: 'FlexiVan vermietet Kleintransporter für Selbstfahrer ab 39 € pro Tag.',
          },
          {
            number: 12,
            text: 'Ihre Nebenkostenabrechnung erscheint Ihnen viel zu hoch. Sie möchten sie rechtlich überprüfen lassen.',
            correctKey: 'e',
            explanationDe: 'Der Mieterverein prüft Nebenkostenabrechnungen durch Fachjuristen.',
          },
          {
            number: 13,
            text: 'Vor der Schlüsselübergabe müssen Sie Ihre alte Wohnung weiß streichen lassen, haben aber keine Zeit dafür.',
            correctKey: 'h',
            explanationDe: 'Malerbetrieb Farbenfroh übernimmt das Streichen vor der Wohnungsübergabe.',
          },
          {
            number: 14,
            text: 'Ihre Tochter zieht für ihr Studium in eine neue Stadt und sucht ein günstiges Zimmer in einer Wohngemeinschaft.',
            correctKey: 'b',
            explanationDe: 'Anzeige b bietet ein 16-m²-WG-Zimmer für Studierende nahe Hauptbahnhof.',
          },
          {
            number: 15,
            text: 'Sie suchen eine neue 4-Zimmer-Eigentumswohnung mit Garten zum Kaufen.',
            correctKey: 'x',
            explanationDe: 'Keine der Anzeigen bietet eine Eigentumswohnung zum Kauf an.',
          },
          {
            number: 16,
            text: 'Sie gehen für vier Monate ins Ausland und müssen währenddessen Ihre Kisten und Möbel sicher unterstellen.',
            correctKey: 'k',
            explanationDe: 'Lagerbox SicherPlatz bietet monatlich kündbare Lagerräume bei Auslandsaufenthalt.',
          },
          {
            number: 17,
            text: 'Am späten Abend fällt Ihre Wohnungstür zu und der Schlüssel steckt innen.',
            correctKey: 'd',
            explanationDe: 'Der 24h-Schlüsseldienst öffnet zugefallene Türen auch nachts.',
          },
          {
            number: 18,
            text: 'Ihr Elektroherd funktioniert plötzlich nicht mehr und muss vom Fachmann repariert werden.',
            correctKey: 'j',
            explanationDe: 'Elektro-Notdienst Meister Weber repariert defekte Herde.',
          },
          {
            number: 19,
            text: 'Für Ihre erste eigene Wohnung brauchen Sie günstig einen gebrauchten Kleiderschrank und eine Waschmaschine.',
            correctKey: 'f',
            explanationDe: 'Die Secondhand-Möbelhalle Süd verkauft gebrauchte Möbel und Waschmaschinen günstig.',
          },
          {
            number: 20,
            text: 'Sie fahren eine Woche weg und suchen jemanden, der sich in Ihrer Wohnung um Ihre Katze kümmert.',
            correctKey: 'l',
            explanationDe: 'Das Tiersitter-Netzwerk Pfötchen betreut Katzen in der eigenen Wohnung.',
          },
        ],
      },
    },
    sprachbausteine: {
      teil1: {
        instructionDe:
          'Lesen Sie den folgenden Brief und wählen Sie für jede Lücke (21–30) das richtige Wort (a, b oder c).',
        title: 'E-Mail an einen Freund nach dem Umzug',
        bodyWithGaps:
          'Lieber Tariq,\n\nentschuldige bitte, dass ich mich erst heute bei dir melde, aber die letzten zwei Wochen [21] wirklich anstrengend. Endlich sind wir in unsere neue Wohnung im dritten Stock eingezogen! Am Samstag haben uns vier Freunde beim Tragen der schweren Kartons [22], sodass wir schon am Abend fertig waren.\n\nDie Wohnung gefällt uns sehr gut, [23] sie ein großes Wohnzimmer und einen sonnigen Balkon hat. Außerdem liegt sie ganz in der Nähe [24] Stadtparks, wo man morgens wunderbar joggen kann. Nur die Küche ist noch nicht komplett, weil wir auf den neuen Kühlschrank warten [25].\n\nAm kommenden Sonntag möchten wir eine kleine Einweihungsparty machen und dich herzlich [26] einladen. Wir fangen um 15 Uhr [27] Kaffee und selbst gebackenem Kuchen an. Wenn du möchtest, kannst du auch gern deine Schwester [28]. Gib mir bitte bis Freitag kurz Bescheid, [29] du Zeit hast. Ich freue mich schon sehr [30] deinen Besuch!\n\nViele Grüße\nNadia',
        items: [
          { number: 21, options: { a: 'waren', b: 'hatten', c: 'wurden' }, correctKey: 'a', explanationDe: 'Präteritum von „sein“: die Wochen waren anstrengend.' },
          { number: 22, options: { a: 'helfen', b: 'geholfen', c: 'halfen' }, correctKey: 'b', explanationDe: 'Perfekt mit „haben“ + Partizip II: haben geholfen.' },
          { number: 23, options: { a: 'obwohl', b: 'weil', c: 'damit' }, correctKey: 'b', explanationDe: 'Begründung (Kausalsatz): weil sie ein großes Wohnzimmer hat.' },
          { number: 24, options: { a: 'des', b: 'dem', c: 'den' }, correctKey: 'a', explanationDe: '„in der Nähe“ + Genitiv Maskulinum: in der Nähe des Stadtparks.' },
          { number: 25, options: { a: 'dürfen', b: 'müssen', c: 'sollen' }, correctKey: 'b', explanationDe: 'Notwendigkeit: weil wir noch warten müssen.' },
          { number: 26, options: { a: 'dazu', b: 'daran', c: 'davon' }, correctKey: 'a', explanationDe: 'einladen zu -> Pronominaladverb „dazu“.' },
          { number: 27, options: { a: 'bei', b: 'mit', c: 'zu' }, correctKey: 'b', explanationDe: 'anfangen mit + Dativ: mit Kaffee und Kuchen anfangen.' },
          { number: 28, options: { a: 'mitbringen', b: 'mitgebracht', c: 'mitbringst' }, correctKey: 'a', explanationDe: 'Modalverb „kannst“ verlangt Infinitiv am Satzende: mitbringen.' },
          { number: 29, options: { a: 'dass', b: 'ob', c: 'wann' }, correctKey: 'b', explanationDe: 'Indirekte Ja/Nein-Frage: Bescheid geben, ob du Zeit hast.' },
          { number: 30, options: { a: 'über', b: 'für', c: 'auf' }, correctKey: 'c', explanationDe: 'sich freuen auf + Akkusativ (Zukunft): auf deinen Besuch.' },
        ],
      },
      teil2: {
        instructionDe:
          'Lesen Sie den folgenden Brief und wählen Sie aus dem Wortkasten (a–o) das passende Wort für jede Lücke (31–40). Jedes Wort passt nur einmal.',
        title: 'Schreiben an die Hausverwaltung wegen einer defekten Heizung',
        bodyWithGaps:
          'Sehr geehrte Damen und Herren,\n\nich wohne seit zwei Jahren in Ihrer Wohnung in der Gartenstraße 14, 2. Obergeschoss links. Leider muss ich Ihnen heute ein dringendes Problem [31]: Seit gestern Morgen wird die Heizung im Wohnzimmer und im Schlafzimmer nicht mehr [32]. Obwohl ich alle Heizkörper voll aufgedreht habe, bleiben sie völlig [33].\n\nDa die Temperaturen nachts derzeit unter null Grad sinken, ist es in der Wohnung sehr [34]. Ich habe bereits versucht, den Hausmeister telefonisch zu [35], aber leider niemanden erreicht. Deshalb bitte ich Sie [36], möglichst schnell einen Techniker vorbeizuschicken.\n\nWerktags bin ich ab 16:30 Uhr persönlich [37] Hause. Falls der Handwerker früher kommen [38], kann ich den Ersatzschlüssel gern bei meiner Nachbarin Frau Kaya im Erdgeschoss hinterlegen. Bitte teilen Sie mir kurz mit, an [39] Tag der Termin stattfinden kann.\n\nFür Ihre rasche Hilfe danke ich Ihnen im [40].\n\nMit freundlichen Grüßen\nYoussef El-Amrani',
        wordBank: [
          { key: 'a', word: 'warm' },
          { key: 'b', word: 'melden' },
          { key: 'c', word: 'kalt' },
          { key: 'd', word: 'unangenehm' },
          { key: 'e', word: 'erreichen' },
          { key: 'f', word: 'darum' },
          { key: 'g', word: 'zu' },
          { key: 'h', word: 'möchte' },
          { key: 'i', word: 'welchem' },
          { key: 'j', word: 'Voraus' },
          { key: 'k', word: 'schreiben' },
          { key: 'l', word: 'trotzdem' },
          { key: 'm', word: 'offen' },
          { key: 'n', word: 'bei' },
          { key: 'o', word: 'warum' },
        ],
        items: [
          { number: 31, correctKey: 'b', explanationDe: 'ein Problem melden (formell gegenüber der Hausverwaltung).' },
          { number: 32, correctKey: 'a', explanationDe: 'Die Heizung wird nicht mehr warm.' },
          { number: 33, correctKey: 'c', explanationDe: 'Gegensatz zu aufgedreht: sie bleiben völlig kalt.' },
          { number: 34, correctKey: 'd', explanationDe: 'Bei Minusgraden ohne Heizung ist es sehr unangenehm.' },
          { number: 35, correctKey: 'e', explanationDe: 'jemanden telefonisch erreichen.' },
          { number: 36, correctKey: 'f', explanationDe: 'jemanden um etwas bitten -> ich bitte Sie darum.' },
          { number: 37, correctKey: 'g', explanationDe: 'Feste Wendung: zu Hause.' },
          { number: 38, correctKey: 'h', explanationDe: 'Falls der Handwerker früher kommen möchte.' },
          { number: 39, correctKey: 'i', explanationDe: 'an + Dativ Maskulinum: an welchem Tag.' },
          { number: 40, correctKey: 'j', explanationDe: 'Feste Brief-Schlussformel: im Voraus.' },
        ],
      },
    },
    hoerverstehen: {
      teil1: {
        instructionDe:
          'Sie hören fünf Personen, die über ihre Wohnsituation sprechen. Entscheiden Sie beim Hören, ob die Aussagen 41–45 richtig (+) oder falsch (-) sind.',
        title: 'Globalverstehen · Wie möchten Sie am liebsten wohnen?',
        transcript: [
          {
            speaker: 'Sprecher 41 (Jonas)',
            text: 'Ich lebe seit vier Jahren in einer Vierer-WG im Stadtzentrum. Natürlich ist die Küche manchmal nicht perfekt aufgeräumt, aber ich genieße es total, abends gemeinsam zu kochen und immer jemanden zum Reden zu haben. Allein wohnen könnte ich mir gerade gar nicht vorstellen.',
          },
          {
            speaker: 'Sprecherin 42 (Miriam)',
            text: 'Früher habe ich mitten in der Innenstadt gewohnt, aber der Verkehrslärm hat mich nachts kaum schlafen lassen. Seit wir ein kleines Reihenhaus am Stadtrand gemietet haben, fahre ich zwar zwanzig Minuten länger zur Arbeit, fühle mich dafür aber viel ausgeglichener.',
          },
          {
            speaker: 'Sprecher 43 (Herr Albers)',
            text: 'Viele denken, ein eigenes Haus sei die beste Geldanlage. Ich bleibe trotzdem bewusst Mieter. Wenn die Heizung kaputt geht oder das Dach repariert werden muss, kümmert sich der Vermieter darum, und ich bleibe beruflich flexibel.',
          },
          {
            speaker: 'Sprecherin 44 (Samira)',
            text: 'Unsere neue Wohnung liegt im Erdgeschoss mit einem kleinen Gartenstück. Meine beiden Kinder können direkt draußen spielen, ohne dass ich ständig Angst vor Autos haben muss. Das war für uns das wichtigste Kriterium beim Umzug.',
          },
          {
            speaker: 'Sprecher 45 (Tobias)',
            text: 'Mir reicht eine kleine Einzimmerwohnung völlig aus, solange mein Arbeitsplatz zu Fuß erreichbar ist. Ich verbringe den Großteil des Tages im Büro oder im Sportverein und brauche zu Hause einfach nur ein gemütliches Bett und schnelles Internet.',
          },
        ],
        statements: [
          { number: 41, statement: 'Der Sprecher möchte bald aus seiner WG ausziehen und allein leben.', correctKey: 'falsch', explanationDe: 'Er genießt das WG-Leben und kann sich Alleinwohnen gerade nicht vorstellen.' },
          { number: 42, statement: 'Die Sprecherin nimmt gern einen längeren Arbeitsweg für mehr Ruhe in Kauf.', correctKey: 'richtig', explanationDe: 'Sie fährt 20 Minuten länger, fühlt sich aber am ruhigen Stadtrand viel wohler.' },
          { number: 43, statement: 'Der Sprecher möchte lieber zur Miete wohnen als ein Haus kaufen.', correctKey: 'richtig', explanationDe: 'Er bleibt bewusst Mieter wegen Reparaturen und beruflicher Flexibilität.' },
          { number: 44, statement: 'Für die Familie der Sprecherin war ein großer Balkon am wichtigsten.', correctKey: 'falsch', explanationDe: 'Wichtig war ein sicherer Garten im Erdgeschoss für die Kinder.' },
          { number: 45, statement: 'Der Sprecher legt großen Wert darauf, zu Fuß zur Arbeit gehen zu können.', correctKey: 'richtig', explanationDe: 'Ihm reicht eine kleine Wohnung, solange der Arbeitsplatz zu Fuß erreichbar ist.' },
        ],
      },
      teil2: {
        instructionDe:
          'Sie hören ein Radiointerview mit einer Expertin zum Thema „Wohnungssuche in deutschen Großstädten“. Entscheiden Sie, ob die Aussagen 46–55 richtig (+) oder falsch (-) sind.',
        title: 'Detailverstehen · Tipps für die Wohnungssuche',
        transcript: [
          { speaker: 'Moderator', text: 'Guten Tag, Frau Dr. Lindner! Sie beraten seit zwölf Jahren Wohnungssuchende. Warum ist es aktuell in vielen Städten so schwer, eine bezahlbare Wohnung zu finden?' },
          { speaker: 'Dr. Lindner', text: 'Hallo! Vor allem in Universitätsstädten ziehen jedes Jahr tausende junge Menschen und Fachkräfte zu, während gleichzeitig zu wenige neue Wohnungen gebaut werden. Auf eine gute Anzeige melden sich manchmal innerhalb einer Stunde über hundert Interessenten.' },
          { speaker: 'Moderator', text: 'Was raten Sie Menschen, die gerade aktiv suchen?' },
          { speaker: 'Dr. Lindner', text: 'Das Wichtigste ist eine vollständige Bewerbungsmappe, die man schon vor der Besichtigung vorbereitet: Gehaltsnachweise der letzten drei Monate, eine Schufa-Auskunft, eine Kopie des Ausweises und ein kurzes, freundliches Anschreiben über sich selbst.' },
          { speaker: 'Moderator', text: 'Sollte man seine Unterlagen schon vor dem ersten Treffen per E-Mail schicken?' },
          { speaker: 'Dr. Lindner', text: 'Nein, empfindliche Dokumente wie Ausweiskopien sollte man erst schicken, wenn man die Wohnung gesehen hat und sich sicher ist, dass das Angebot seriös ist. Leider gibt es im Internet auch Betrüger, die Vorkasse für einen Schlüssel verlangen.' },
          { speaker: 'Moderator', text: 'Woran erkennt man solche unseriösen Angebote?' },
          { speaker: 'Dr. Lindner', text: 'Wenn die Miete extrem niedrig ist und der angebliche Vermieter im Ausland lebt und Geld vorab überwiesen haben möchte, sollte man sofort abbrechen. Die Kaution wird gesetzlich erst zu Beginn des Mietverhältnisses fällig und darf höchstens drei Nettokaltmieten betragen.' },
          { speaker: 'Moderator', text: 'Wo finden Suchende neben den großen Internetportalen noch Chancen?' },
          { speaker: 'Dr. Lindner', text: 'Über Wohnungsbaugenossenschaften, lokale Wochenzeitungen und persönliche Kontakte. Viele ältere Vermieter stellen ihre Wohnungen gar nicht online, sondern hängen einen Zettel im Supermarkt aus oder fragen im Bekanntenkreis.' },
        ],
        statements: [
          { number: 46, statement: 'Frau Dr. Lindner arbeitet seit zwölf Jahren in der Wohnungsberatung.', correctKey: 'richtig', explanationDe: 'Der Moderator sagt, dass sie seit zwölf Jahren Wohnungssuchende berät.' },
          { number: 47, statement: 'In Universitätsstädten stehen derzeit viele neue Wohnungen leer.', correctKey: 'falsch', explanationDe: 'Es werden im Gegenteil zu wenige neue Wohnungen gebaut.' },
          { number: 48, statement: 'Auf attraktive Anzeigen bewerben sich oft sehr viele Personen in kurzer Zeit.', correctKey: 'richtig', explanationDe: 'Manchmal melden sich innerhalb einer Stunde über hundert Interessenten.' },
          { number: 49, statement: 'Für die Bewerbungsmappe reichen Gehaltsnachweise der letzten drei Monate.', correctKey: 'falsch', explanationDe: 'Dazu gehören auch Schufa-Auskunft, Ausweiskopie und kurzes Anschreiben.' },
          { number: 50, statement: 'Ausweiskopien sollte man erst nach der Besichtigung weitergeben.', correctKey: 'richtig', explanationDe: 'Sensible Dokumente erst senden, wenn die Wohnung besichtigt wurde und seriös wirkt.' },
          { number: 51, statement: 'Betrüger verlangen häufig Geld, noch bevor man den Schlüssel bekommen hat.', correctKey: 'richtig', explanationDe: 'Sie fordern Vorkasse für einen Schlüssel.' },
          { number: 52, statement: 'Die Mietkaution darf bis zu sechs Monatsmieten betragen.', correctKey: 'falsch', explanationDe: 'Gesetzlich sind höchstens drei Nettokaltmieten erlaubt.' },
          { number: 53, statement: 'Man muss die Kaution schon vor der Vertragsunterschrift bezahlen.', correctKey: 'falsch', explanationDe: 'Sie wird erst zu Beginn des Mietverhältnisses fällig.' },
          { number: 54, statement: 'Wohnungsbaugenossenschaften sind eine gute Alternative zu Online-Portalen.', correctKey: 'richtig', explanationDe: 'Frau Dr. Lindner empfiehlt ausdrücklich Genossenschaften.' },
          { number: 55, statement: 'Ältere Vermieter inserieren ihre Wohnungen ausschließlich im Internet.', correctKey: 'falsch', explanationDe: 'Viele nutzen Aushänge im Supermarkt oder persönliche Kontakte.' },
        ],
      },
      teil3: {
        instructionDe:
          'Sie hören fünf kurze Durchsagen oder Telefonnachrichten. Entscheiden Sie für jede Aufgabe (56–60), ob die Aussage richtig (+) oder falsch (-) ist.',
        title: 'Selektives Verstehen · Alltag & Termine',
        transcript: [
          { speaker: 'Ansage 56 (Möbelhaus)', text: 'Guten Tag Herr Karimi, hier spricht Frau Scholz vom Möbelhaus Nord. Ihr bestelltes Sofa wird nicht wie geplant am Mittwoch, sondern bereits am Dienstagvormittag zwischen 9 und 12 Uhr geliefert. Bitte rufen Sie uns kurz an, falls das nicht passt.' },
          { speaker: 'Ansage 57 (Bürgeramt)', text: 'Willkommen beim Bürgeramt Mitte. Für die Anmeldung Ihres neuen Wohnsitzes benötigen Sie Ihren Personalausweis sowie die unterschriebene Wohnungsgeberbestätigung Ihres Vermieters. Ohne Termin ist derzeit keine Bearbeitung möglich.' },
          { speaker: 'Ansage 58 (Stadtwerke)', text: 'Achtung, liebe Anwohner der Schillerstraße: Wegen Reparaturarbeiten an der Hauptleitung wird am Donnerstag von 8 bis 11 Uhr das Trinkwasser abgestellt. Bitte füllen Sie sich rechtzeitig ausreichend Wasser ab.' },
          { speaker: 'Ansage 59 (Nachbarin)', text: 'Hallo Paul, hier ist Katja aus dem ersten Stock. Der Paketbote hat heute ein großes Paket für dich bei mir abgegeben. Ich bin ab 18 Uhr wieder zu Hause, dann kannst du es gern abholen.' },
          { speaker: 'Ansage 60 (Baumarkt)', text: 'Liebe Kundinnen und Kunden, unsere Gartenabteilung schließt heute wegen einer Inventur bereits um 17 Uhr. Alle anderen Abteilungen bleiben wie gewohnt bis 20 Uhr für Sie geöffnet.' },
        ],
        statements: [
          { number: 56, statement: 'Das Sofa wird einen Tag früher als ursprünglich geplant geliefert.', correctKey: 'richtig', explanationDe: 'Statt Mittwoch kommt es bereits am Dienstagvormittag.' },
          { number: 57, statement: 'Man kann seinen Wohnsitz im Bürgeramt ohne vorherigen Termin anmelden.', correctKey: 'falsch', explanationDe: 'Ohne Termin ist derzeit keine Bearbeitung möglich.' },
          { number: 58, statement: 'Am Donnerstagvormittag gibt es drei Stunden lang kein Leitungswasser.', correctKey: 'richtig', explanationDe: 'Von 8 bis 11 Uhr wird das Trinkwasser abgestellt.' },
          { number: 59, statement: 'Paul soll sein Paket morgens bei Katja abholen.', correctKey: 'falsch', explanationDe: 'Katja ist erst ab 18 Uhr wieder zu Hause.' },
          { number: 60, statement: 'Der gesamte Baumarkt schließt heute schon um 17 Uhr.', correctKey: 'falsch', explanationDe: 'Nur die Gartenabteilung schließt um 17 Uhr; der Rest bleibt bis 20 Uhr offen.' },
        ],
      },
    },
    schreiben: {
      instructionDe:
        'Lesen Sie die E-Mail Ihrer Freundin Sara und antworten Sie ihr. Schreiben Sie zu allen vier Punkten (mindestens 100 Wörter). Achten Sie auf Anrede, Gruß und logischen Aufbau.',
      title: 'Antwort auf eine Einladung zum Umzug & zur Einweihungsfeier',
      incomingSender: 'Sara <sara.benali@mail.de>',
      incomingText:
        'Hallo!\n\nich habe tolle Neuigkeiten: Nächsten Monat ziehe ich endlich in meine neue Wohnung am Stadtpark ein! Am Samstag, den 14. Mai, brauche ich noch ein paar helfende Hände für die Kartons und am Abend möchte ich mit allen Helfern Pizza essen und feiern. Hast du Zeit zu kommen? Außerdem suche ich noch Ideen, wie ich mein kleines Arbeitszimmer gemütlich einrichten kann. Melde dich bald!\n\nLiebe Grüße\nSara',
      leitpunkte: [
        'Gratulieren Sie Sara zur neuen Wohnung und fragen Sie nach Details zur Wohnung.',
        'Sagen Sie, ob Sie am 14. Mai beim Umzug helfen können und wann Sie kommen.',
        'Machen Sie einen konkreten Vorschlag für die Einrichtung des Arbeitszimmers.',
        'Bieten Sie an, etwas zum Essen oder Trinken für den Abend mitzubringen.',
      ],
      minWords: 100,
      redemittel: [
        'Herzlichen Glückwunsch zu deiner neuen Wohnung!',
        'Ich freue mich riesig für dich und helfe natürlich sehr gern.',
        'Für dein Arbeitszimmer hätte ich folgende Idee: ...',
        'Wenn du möchtest, kann ich gern ... mitbringen.',
      ],
      modelSolution:
        'Liebe Sara,\n\nvielen Dank für deine Nachricht und herzlichen Glückwunsch zu deiner neuen Wohnung! Die Lage direkt am Stadtpark klingt wirklich traumhaft. Wie groß ist die Wohnung denn, und hast du auch einen Balkon?\n\nAm Samstag, den 14. Mai, habe ich zum Glück frei und helfe dir sehr gern beim Tragen der Kartons. Ich könnte schon um 9:30 Uhr bei deiner alten Wohnung sein und mein Auto mitbringen, damit wir größere Sachen schneller transportieren können.\n\nFür dein kleines Arbeitszimmer empfehle ich dir helle Wandfarben und einen klappbaren Schreibtisch direkt am Fenster. Mit ein paar grünen Pflanzen und einem hohen Wandregal wirkt der Raum sofort größer und gemütlicher.\n\nFür die kleine Feier am Abend bringe ich gern einen frischen Obstsalat und kalte Getränke mit. Sag mir einfach Bescheid, ob ich noch Werkzeug einpacken soll!\n\nLiebe Grüße\nDein/e [Name]',
    },
    sprechen: {
      teil1: {
        title: 'Teil 1: Kontaktaufnahme (~3 Min.)',
        instructionDe:
          'Stellen Sie sich Ihrem Gesprächspartner vor und stellen Sie gegenseitig Fragen zu Wohnort, Alltag, Familie, Beruf und Sprachen.',
        prompts: [
          'Name & Herkunft',
          'Wohnort & Wohnsituation',
          'Familie & Freunde',
          'Beruf / Studium / Deutschkurs',
          'Hobbys & Freizeit',
        ],
        redemittel: [
          'Darf ich mich kurz vorstellen? Ich heiße ... und wohne seit ... in ...',
          'Wie gefällt dir dein Wohnort?',
          'Was machst du gern am Wochenende?',
        ],
        sampleDialogue: [
          { speaker: 'Teilnehmer A', text: 'Hallo! Ich heiße Karim, bin 26 Jahre alt und wohne seit anderthalb Jahren in Köln. Und wie heißt du?' },
          { speaker: 'Teilnehmer B', text: 'Freut mich, Karim! Ich bin Elena, komme aus Rumänien und lebe mit meinem Mann in einer Zweizimmerwohnung in Bonn. Gefällt dir Köln?' },
          { speaker: 'Teilnehmer A', text: 'Ja, sehr! Ich arbeite dort als Mechatroniker und spiele in meiner Freizeit gern Fußball im Verein. Was machst du beruflich?' },
        ],
      },
      teil2: {
        title: 'Teil 2: Über ein Thema sprechen (~6 Min.)',
        instructionDe:
          'Berichten Sie über das Thema anhand des Impulses, schildern Sie eigene Erfahrungen und diskutieren Sie mit Ihrem Partner.',
        topicTitle: 'Leben in der Großstadt oder auf dem Land?',
        impulseStatement:
          '„Auf dem Land ist die Luft besser und die Miete günstiger, aber ohne Auto kommt man kaum zur Arbeit.“ (Hanna, 34)',
        partnerQuestions: [
          'Wo wohnen Sie lieber – in der Stadt oder in einem Dorf?',
          'Wie ist die Wohnsituation in Ihrem Heimatland?',
          'Welche Vorteile hat das Leben im Stadtzentrum für junge Leute?',
        ],
        redemittel: [
          'In meinem Beispiel geht es um das Thema ...',
          'Aus eigener Erfahrung kann ich sagen, dass ...',
          'Einerseits ..., andererseits muss man bedenken, dass ...',
        ],
        sampleAnswer:
          'In meinem Text geht es um die Frage, ob man lieber in der Großstadt oder auf dem Land wohnen sollte. Hanna findet die gute Luft und die niedrigeren Mieten auf dem Land sehr positiv, kritisiert aber, dass man dort oft ein Auto braucht. Ich stimme ihr teilweise zu. In meiner Heimat habe ich in einer großen Stadt gewohnt, wo alle Geschäfte und Busse direkt vor der Tür waren. Hier in Deutschland lebe ich in einem ruhigen Vorort. Das finde ich ideal, weil ich schnell mit der S-Bahn ins Zentrum komme und abends trotzdem Ruhe habe.',
      },
      teil3: {
        title: 'Teil 3: Gemeinsam etwas planen (~6 Min.)',
        instructionDe:
          'Ein gemeinsamer Freund aus dem Deutschkurs zieht in eine neue Wohnung um. Planen Sie zusammen, wie Sie ihm helfen und welches Geschenk Sie kaufen.',
        scenario: 'Umzugshilfe und Einweihungsgeschenk für einen gemeinsamen Freund aus dem Deutschkurs planen.',
        planningPoints: [
          'Wann treffen wir uns zum Helfen?',
          'Wer besorgt ein Fahrzeug oder Kartons?',
          'Was schenken wir ihm zur Einweihung?',
          'Wer organisiert Essen und Getränke für die Pause?',
        ],
        redemittel: [
          'Wollen wir zuerst überlegen, wann wir Zeit haben?',
          'Ich schlage vor, dass wir ... Was meinst du dazu?',
          'Das ist eine super Idee! Dann übernehme ich ...',
        ],
        sampleDialogue: [
          { speaker: 'Teilnehmer A', text: 'Unser Freund Omar zieht am Samstag um. Hast du vormittags Zeit, ihm zu helfen?' },
          { speaker: 'Teilnehmer B', text: 'Ja, ab 9 Uhr bin ich frei. Sollen wir uns direkt vor seiner alten Wohnung treffen?' },
          { speaker: 'Teilnehmer A', text: 'Perfekt! Mein Bruder leiht uns seinen Kombi für die Kisten. Was könnten wir Omar zur Einweihung schenken?' },
          { speaker: 'Teilnehmer B', text: 'Wie wäre es mit einer schönen Zimmerpflanze und einem Gutschein fürs Möbelhaus? Und ich backe Brötchen für die Mittagspause.' },
        ],
      },
    },
  },

  /* ==========================================================================
   * TELC B1 — MODELLPRÜFUNG 2: Arbeit, Bewerbung & Praktikum
   * ======================================================================== */
  {
    id: 'telc-b1-modell-2',
    level: 'B1',
    examNumber: 2,
    label: 'telc Deutsch B1 · Modellprüfung 2',
    themeDe: 'Arbeit, Bewerbung & Praktikum',
    themeAr: 'العمل والتقديم على الوظائف والتدريب المهني',
    isFreeForGuests: false,
    leseverstehen: {
      teil1: {
        instructionDe:
          'Lesen Sie zuerst die fünf Texte (1–5) und danach die zehn Überschriften (a–j). Welche Überschrift passt zu welchem Text?',
        headings: [
          { key: 'a', text: 'Warum Pausen am Arbeitsplatz die Leistung steigern' },
          { key: 'b', text: 'Tipps für ein überzeugendes Vorstellungsgespräch per Video' },
          { key: 'c', text: 'Handwerksbetriebe suchen dringend junge Auszubildende' },
          { key: 'd', text: 'Vier-Tage-Woche: Erste Erfahrungen in mittelständischen Firmen' },
          { key: 'e', text: 'Wie man den ersten Tag im Praktikum gut meistert' },
          { key: 'f', text: 'Sprachkurse direkt im Unternehmen werden immer üblicher' },
          { key: 'g', text: 'Gehaltserhöhung: Wann der richtige Zeitpunkt gekommen ist' },
          { key: 'h', text: 'Anerkennung ausländischer Zeugnisse wird digitaler' },
          { key: 'i', text: 'Homeoffice: Klare Grenzen zwischen Arbeit und Freizeit nötig' },
          { key: 'j', text: 'Jobwechsel mit fünfzig: Ein mutiger Schritt lohnt sich' },
        ],
        texts: [
          {
            number: 1,
            text: 'Wer sein Vorstellungsgespräch heute von zu Hause aus führt, sollte vorher Technik und Hintergrund genau prüfen. Eine stabile Internetverbindung, gutes Licht von vorn und ein aufgeräumter Schreibtisch wirken sofort professionell. Experten empfehlen außerdem, direkt in die Kamera statt auf das eigene Bild zu schauen und sich wie bei einem persönlichen Termin ordentlich anzuziehen.',
            correctKey: 'b',
            explanationDe: 'Der Text gibt konkrete Empfehlungen für Video-Vorstellungsgespräche.',
          },
          {
            number: 2,
            text: 'Viele Beschäftigte essen ihr Brötchen direkt vor dem Bildschirm, um schneller fertig zu werden. Arbeitsmediziner warnen jedoch vor diesem Verhalten: Schon fünfzehn Minuten an der frischen Luft oder ein kurzes Gespräch mit Kollegen senken den Stress deutlich. Nach einer echten Erholungspause arbeiten Mitarbeiter konzentrierter und machen deutlich weniger Flüchtigkeitsfehler.',
            correctKey: 'a',
            explanationDe: 'Echte Pausen erhöhen Konzentration und Leistung am Arbeitsplatz.',
          },
          {
            number: 3,
            text: 'Immer mehr Bäckereien, Elektriker und Tischlereien bieten heute höhere Ausbildungsvergütungen, kostenlose Arbeitskleidung und Zuschüsse zum Führerschein an. Hintergrund ist der spürbare Mangel an Nachwuchs: Tausende Lehrstellen bleiben jedes Herbstsemester unbesetzt, obwohl ein Meistertitel später sehr gute Einkommenschancen eröffnet.',
            correctKey: 'c',
            explanationDe: 'Handwerksfirmen werben aktiv um Auszubildende wegen vieler offener Lehrstellen.',
          },
          {
            number: 4,
            text: 'In einem Logistikunternehmen bei Hannover treffen sich zwölf Mitarbeiter zweimal pro Woche eine Stunde vor Schichtende im Konferenzraum – nicht für eine Besprechung, sondern zum Deutschlernen. Die Firma bezahlt sowohl die Lehrkraft als auch die Hälfte der Unterrichtszeit. So verstehen neue Kollegen Sicherheitsregeln schneller und fühlen sich schneller im Team wohl.',
            correctKey: 'f',
            explanationDe: 'Firmen organisieren und finanzieren Deutschkurse direkt im Betrieb.',
          },
          {
            number: 5,
            text: 'Wer vom Küchentisch aus arbeitet, spart morgens den Stau, läuft aber Gefahr, abends um 21 Uhr noch dienstliche E-Mails zu beantworten. Psychologen empfehlen ein festes Feierabend-Ritual: Laptop zuklappen, Arbeitshandy ausschalten und eine kleine Runde spazieren gehen. Nur so lernt der Kopf, dass der Arbeitstag wirklich beendet ist.',
            correctKey: 'i',
            explanationDe: 'Im Homeoffice braucht man klare Regeln, um Arbeit und Freizeit zu trennen.',
          },
        ],
      },
      teil2: {
        instructionDe:
          'Lesen Sie den Zeitungsartikel und entscheiden Sie, welche Lösung (a, b oder c) richtig ist.',
        articleTitle: 'Vom Praktikum zum festen Vertrag: Wie Quereinsteiger die Pflege verstärken',
        articleSubtitle: 'Ein Modellprojekt in Dortmund begleitet Berufswechsler Schritt für Schritt in den neuen Alltag',
        articleParagraphs: [
          'Zwölf Jahre lang arbeitete Deniz Kaya als Verkäufer in einem Bekleidungsgeschäft. Als die Filiale schloss, wollte er keinen ähnlichen Job annehmen, sondern etwas tun, bei dem er Menschen direkt helfen kann. Über die Agentur für Arbeit erfuhr er von einem sechsmonatigen Einstiegsprogramm in einem Dortmunder Seniorenzentrum.',
          'Das Besondere an dem Konzept: Die Teilnehmer starten nicht sofort in den vollen Schichtdienst, sondern verbringen die ersten vier Wochen gemeinsam mit einer erfahrenen Mentorin. Sie lernen dort zunächst die Abläufe kennen, begleiten die Bewohner bei Spaziergängen und unterstützen bei den Mahlzeiten. Erst danach entscheiden sie, ob sie die dreijährige Ausbildung zur Pflegefachkraft beginnen möchten.',
          '„Viele Interessenten haben großen Respekt vor dem Beruf, wissen aber gar nicht genau, wie abwechslungsreich der Alltag ist“, erklärt Projektleiterin Sabine Walter. Dank des begleiteten Starts brechen weniger als zehn Prozent die anschließende Ausbildung ab – im bundesweiten Durchschnitt liegt diese Quote deutlich höher.',
          'Deniz Kaya hat inzwischen sein erstes Ausbildungsjahr erfolgreich abgeschlossen. Am Anfang sei ihm die Fachsprache in den Dokumentationen schwergefallen, erzählt er offen. Doch weil das Haus einmal pro Woche eine kostenlose Lernstunde anbietet, fühlt er sich heute sicher. „Wenn mir morgens eine 88-jährige Bewohnerin dankbar zulächelt, weiß ich, dass der Wechsel richtig war.“',
        ],
        questions: [
          {
            number: 6,
            prompt: 'Warum suchte Deniz Kaya nach einer neuen beruflichen Aufgabe?',
            options: {
              a: 'Er wollte schon als Jugendlicher Krankenpfleger werden.',
              b: 'Das Geschäft, in dem er arbeitete, wurde geschlossen.',
              c: 'Sein alter Chef schlug ihm eine Umschulung vor.',
            },
            correctKey: 'b',
            explanationDe: 'Die Bekleidungsfiliale schloss, woraufhin er einen neuen Beruf suchte.',
          },
          {
            number: 7,
            prompt: 'Was passiert in den ersten vier Wochen des Programms?',
            options: {
              a: 'Die Teilnehmer arbeiten sofort selbstständig im Nachtdienst.',
              b: 'Sie lernen den Alltag mit Unterstützung einer Mentorin kennen.',
              c: 'Sie besuchen ausschließlich theoretischen Unterricht an einer Schule.',
            },
            correctKey: 'b',
            explanationDe: 'In den ersten vier Wochen begleitet eine erfahrene Mentorin die Teilnehmer.',
          },
          {
            number: 8,
            prompt: 'Welchen Erfolg zeigt das Dortmunder Modellprojekt?',
            options: {
              a: 'Weniger Teilnehmer brechen die spätere Ausbildung ab.',
              b: 'Die Ausbildung dauert dort nur noch ein Jahr.',
              c: 'Alle Teilnehmer bekommen sofort ein doppelt so hohes Gehalt.',
            },
            correctKey: 'a',
            explanationDe: 'Weniger als zehn Prozent brechen ab – deutlich weniger als im Bundesdurchschnitt.',
          },
          {
            number: 9,
            prompt: 'Was bereitete Deniz Kaya zu Beginn der Ausbildung Schwierigkeiten?',
            options: {
              a: 'Die frühen Arbeitszeiten am Wochenende.',
              b: 'Die Zusammenarbeit mit den älteren Kollegen.',
              c: 'Die medizinische Fachsprache beim Schreiben von Berichten.',
            },
            correctKey: 'c',
            explanationDe: 'Am Anfang fiel ihm die Fachsprache in den Dokumentationen schwer.',
          },
          {
            number: 10,
            prompt: 'Wie hilft das Seniorenzentrum seinen Auszubildenden beim Lernen?',
            options: {
              a: 'Es bezahlt einen privaten Online-Kurs für zu Hause.',
              b: 'Es bietet jede Woche eine kostenfreie Lernstunde im Haus an.',
              c: 'Es gibt vor jeder Prüfung zwei Wochen Sonderurlaub.',
            },
            correctKey: 'b',
            explanationDe: 'Einmal pro Woche findet im Haus eine kostenlose Lernstunde statt.',
          },
        ],
      },
      teil3: {
        instructionDe:
          'Lesen Sie die zehn Situationen (11–20) und die zwölf Anzeigen (a–l). Welche Anzeige passt? Falls keine passt, wählen Sie „x“.',
        ads: [
          { key: 'a', title: 'Bewerbungsfoto-Studio Klarblick', body: 'Moderne Business-Porträts ohne Termin in 20 Minuten. Inklusive 3 digitaler Dateien für Online-Bewerbungen. 39 €.' },
          { key: 'b', title: 'Aushilfe Bäckerei Morgenglanz', body: 'Verkauf am Samstag und Sonntag von 7 bis 13 Uhr. Freundliches Team, 14 € pro Stunde, auch für Studierende.' },
          { key: 'c', title: 'Ausbildung Mechatroniker (m/w/d)', body: 'Start am 1. September. Realschulabschluss, technisches Interesse, gute Deutschkenntnisse (B1). Übernahmegarantie bei gutem Abschluss.' },
          { key: 'd', title: 'IHK-Anerkennungsberatung', body: 'Kostenlose Erstberatung zur Gleichwertigkeit ausländischer Berufsabschlüsse. Termine dienstags und mittwochs.' },
          { key: 'e', title: 'Bewerbungstraining Volkshochschule', body: 'Wochenendseminar: Lebenslauf optimieren, Anschreiben formulieren und Vorstellungsgespräche üben. Gebühr 28 €.' },
          { key: 'f', title: 'Teilzeitstelle Büroassistenz (20 Std.)', body: 'Telefondienst, Terminplanung und Kundenbetreuung vormittags (Mo–Fr 8–12 Uhr). Sicherer Umgang mit MS Office erforderlich.' },
          { key: 'g', title: 'Staplerschein in 2 Tagen', body: 'Theorie und Praxis nach DGUV-Vorschrift. Kursbeginn jeden Montag, Prüfung am Dienstag. Bildungsgutschein möglich.' },
          { key: 'h', title: 'Praktikum Grafikdesign (3 Monate)', body: 'Kreative Agentur sucht motivierte Praktikanten mit Grundkenntnissen in Photoshop. Vergütung 550 € monatlich.' },
          { key: 'i', title: 'Berufssprachkurs Deutsch B2', body: 'Abendkurs Mo–Do 18:00–20:30 Uhr, gefördert durch das BAMF. Schwerpunkt: Kommunikation im Betrieb und E-Mails.' },
          { key: 'j', title: 'Steuerberatung für Berufseinsteiger', body: 'Wir erstellen Ihre erste Einkommensteuererklärung und prüfen Werbungskosten für Fahrtwege und Arbeitsmittel.' },
          { key: 'k', title: 'Kinderbetreuung Spielnest', body: 'Flexible Nachmittagsbetreuung für Kinder von 3 bis 8 Jahren, 13 bis 18 Uhr. Ideal für berufstätige Eltern.' },
          { key: 'l', title: 'Reinigungskraft für Arztpraxis', body: 'Montag bis Freitag ab 18:30 Uhr (2 Stunden täglich). Festanstellung auf Minijob-Basis.' },
        ],
        situations: [
          { number: 11, text: 'Sie haben Ihren Beruf im Heimatland gelernt und möchten wissen, wie Ihr Zeugnis in Deutschland anerkannt wird.', correctKey: 'd', explanationDe: 'Die IHK-Anerkennungsberatung prüft die Gleichwertigkeit ausländischer Abschlüsse.' },
          { number: 12, text: 'Ihr Neffe interessiert sich für Technik und sucht eine reguläre Berufsausbildung ab Herbst.', correctKey: 'c', explanationDe: 'Ausbildung Mechatroniker startet am 1. September.' },
          { number: 13, text: 'Sie arbeiten tagsüber Vollzeit und möchten abends berufsbezogenes Deutsch auf B2-Niveau lernen.', correctKey: 'i', explanationDe: 'Der BAMF-Berufssprachkurs B2 findet abends von 18:00 bis 20:30 Uhr statt.' },
          { number: 14, text: 'Für Ihre Online-Bewerbung brauchen Sie kurzfristig ein professionelles Foto als Datei.', correctKey: 'a', explanationDe: 'Studio Klarblick liefert Business-Porträts inkl. digitaler Dateien in 20 Minuten.' },
          { number: 15, text: 'Sie suchen eine Vollzeitstelle als Lkw-Fernfahrer für internationale Strecken.', correctKey: 'x', explanationDe: 'Keine der Anzeigen bietet eine Stelle als Lkw-Fernfahrer an.' },
          { number: 16, text: 'Sie möchten am Wochenende üben, wie man einen deutschen Lebenslauf schreibt und im Gespräch auftritt.', correctKey: 'e', explanationDe: 'Das VHS-Wochenendseminar trainiert Lebenslauf, Anschreiben und Gespräch.' },
          { number: 17, text: 'Eine Mutter sucht eine Teilzeitstelle im Büro, bei der sie nur am Vormittag arbeiten muss.', correctKey: 'f', explanationDe: 'Die Büroassistenz in Teilzeit ist Mo–Fr von 8 bis 12 Uhr.' },
          { number: 18, text: 'Ihr Freund studiert und möchte am Samstag und Sonntag vormittags etwas Geld dazuverdienen.', correctKey: 'b', explanationDe: 'Bäckerei Morgenglanz sucht eine Aushilfe für Samstag und Sonntag 7–13 Uhr.' },
          { number: 19, text: 'Für eine Stelle im Lager müssen Sie schnell die Erlaubnis zum Fahren eines Gabelstaplers machen.', correctKey: 'g', explanationDe: 'Der Kurs „Staplerschein in 2 Tagen“ vermittelt die Lizenz in zwei Tagen.' },
          { number: 20, text: 'Ihre Schwester kann gut mit Bildbearbeitungsprogrammen umgehen und sucht ein bezahltes Praktikum.', correctKey: 'h', explanationDe: 'Die Kreativagentur bietet ein bezahltes 3-monatiges Praktikum Grafikdesign.' },
        ],
      },
    },
    sprachbausteine: {
      teil1: {
        instructionDe: 'Lesen Sie den Text und wählen Sie für jede Lücke (21–30) das richtige Wort (a, b oder c).',
        title: 'E-Mail an eine ehemalige Kurskollegin über den neuen Job',
        bodyWithGaps:
          'Liebe Amira,\n\nich habe endlich gute Nachrichten: Seit Montag arbeite ich als Praktikantin in [21] mittelständischen Architekturbüro in Stuttgart! Die ersten Tage waren sehr spannend, [22] ich viele neue Programme kennenlernen musste.\n\nMein Chef und die Kollegen sind sehr geduldig und erklären mir alles, [23] ich eine Frage habe. Besonders gut gefällt mir, dass wir morgens um 9 Uhr eine kurze Teambesprechung [24], in der jeder seine Aufgaben für den Tag vorstellt. Mittags gehen wir meistens gemeinsam [25] die Kantine nebenan.\n\nAm Anfang hatte ich ein bisschen Angst, ob mein Deutsch gut genug [26], aber die Kommunikation klappt viel besser als gedacht. Wenn das Praktikum Ende Juli [27], habe ich vielleicht sogar die Chance auf einen Ausbildungsplatz. Deshalb gebe ich mir natürlich besonders [28] Mühe.\n\nWie läuft es [29] dir im neuen Betrieb? Hast du Lust, uns am nächsten Freitagabend auf einen Kaffee zu [30]?\n\nAlles Gute und bis bald\nLina',
        items: [
          { number: 21, options: { a: 'einem', b: 'einen', c: 'einer' }, correctKey: 'a', explanationDe: 'in + Dativ Neutrum (das Büro): in einem mittelständischen Architekturbüro.' },
          { number: 22, options: { a: 'trotzdem', b: 'weil', c: 'ob' }, correctKey: 'b', explanationDe: 'Kausaler Nebensatz mit Verb am Ende: weil ich ... musste.' },
          { number: 23, options: { a: 'wenn', b: 'als', c: 'obwohl' }, correctKey: 'a', explanationDe: 'Wiederholte Bedingung in der Gegenwart: immer wenn ich eine Frage habe.' },
          { number: 24, options: { a: 'haben', b: 'sind', c: 'werden' }, correctKey: 'a', explanationDe: 'eine Besprechung haben.' },
          { number: 25, options: { a: 'in', b: 'auf', c: 'zu' }, correctKey: 'a', explanationDe: 'Wohin? -> in + Akkusativ: in die Kantine gehen.' },
          { number: 26, options: { a: 'bin', b: 'ist', c: 'seid' }, correctKey: 'b', explanationDe: 'Subjekt „mein Deutsch“ (3. Person Singular): gut genug ist.' },
          { number: 27, options: { a: 'endet', b: 'geendet', c: 'enden' }, correctKey: 'a', explanationDe: 'Präsens 3. Person Singular im Nebensatz: wenn das Praktikum endet.' },
          { number: 28, options: { a: 'viele', b: 'viel', c: 'mehr' }, correctKey: 'b', explanationDe: 'Unzählbares Nomen „Mühe“: sich viel Mühe geben.' },
          { number: 29, options: { a: 'mit', b: 'bei', c: 'von' }, correctKey: 'b', explanationDe: 'Wie läuft es bei dir?' },
          { number: 30, options: { a: 'treffen', b: 'getroffen', c: 'triffst' }, correctKey: 'a', explanationDe: 'Infinitiv mit „zu“: Lust haben, sich zu treffen.' },
        ],
      },
      teil2: {
        instructionDe: 'Wählen Sie aus dem Wortkasten (a–o) das passende Wort für jede Lücke (31–40).',
        title: 'Bewerbung um ein vierwöchiges Betriebspraktikum',
        bodyWithGaps:
          'Sehr geehrte Frau Brandt,\n\nauf Ihrer Internetseite habe ich mit großem [31] gelesen, dass Ihr Hotel regelmäßig Praktikanten im Bereich Rezeption und Gästebetreuung aufnimmt. Hiermit möchte ich mich [32] ein vierwöchiges Praktikum im August bewerben.\n\nDerzeit besuche ich einen Deutschkurs auf dem Niveau B1 und bereite mich auf die [33] im Juli vor. In meinem Heimatland habe ich bereits zwei Jahre lang in einem Reisebüro [34] und dort täglich internationale Gäste beraten. Dabei habe ich gelernt, auch in hektischen Situationen freundlich und [35] zu bleiben.\n\nNeben guten Englisch- und Arabischkenntnissen bringe ich sichere Computerkenntnisse [36]. Ich arbeite sehr gern im [37] und möchte die Abläufe in der deutschen Hotellerie genau kennenlernen.\n\nIm Anhang sende ich Ihnen meinen aktuellen [38] sowie meine Zeugnisse. Über eine Einladung zu einem persönlichen [39] würde ich mich sehr [40].\n\nMit freundlichen Grüßen\nMehdi Mansouri',
        wordBank: [
          { key: 'a', word: 'Interesse' },
          { key: 'b', word: 'um' },
          { key: 'c', word: 'Prüfung' },
          { key: 'd', word: 'gearbeitet' },
          { key: 'e', word: 'ruhig' },
          { key: 'f', word: 'mit' },
          { key: 'g', word: 'Team' },
          { key: 'h', word: 'Lebenslauf' },
          { key: 'i', word: 'Gespräch' },
          { key: 'j', word: 'freuen' },
          { key: 'k', word: 'für' },
          { key: 'l', word: 'Urlaub' },
          { key: 'm', word: 'schnell' },
          { key: 'n', word: 'auf' },
          { key: 'o', word: 'fragen' },
        ],
        items: [
          { number: 31, correctKey: 'a', explanationDe: 'Feste Wendung: mit großem Interesse gelesen.' },
          { number: 32, correctKey: 'b', explanationDe: 'sich bewerben um + Akkusativ.' },
          { number: 33, correctKey: 'c', explanationDe: 'sich auf die Prüfung vorbereiten.' },
          { number: 34, correctKey: 'd', explanationDe: 'Perfekt: ich habe in einem Reisebüro gearbeitet.' },
          { number: 35, correctKey: 'e', explanationDe: 'In hektischen Situationen freundlich und ruhig bleiben.' },
          { number: 36, correctKey: 'f', explanationDe: 'trennbares Verb „mitbringen“: bringe ich ... mit.' },
          { number: 37, correctKey: 'g', explanationDe: 'im Team arbeiten.' },
          { number: 38, correctKey: 'h', explanationDe: 'Bewerbungsunterlagen: Lebenslauf und Zeugnisse.' },
          { number: 39, correctKey: 'i', explanationDe: 'Einladung zu einem persönlichen Gespräch.' },
          { number: 40, correctKey: 'j', explanationDe: 'Standard-Schlussformel: würde ich mich sehr freuen.' },
        ],
      },
    },
    hoerverstehen: {
      teil1: {
        instructionDe: 'Sie hören fünf Meinungen zum Thema „Arbeiten im Homeoffice“. Richtig (+) oder falsch (-)?',
        title: 'Globalverstehen · Arbeiten von zu Hause',
        transcript: [
          { speaker: 'Sprecherin 41', text: 'Seit ich zweimal pro Woche zu Hause arbeite, spare ich jeden Tag anderthalb Stunden Zugfahrt. Diese gewonnene Zeit nutze ich für Sport und meine Familie. Ganz auf das Büro möchte ich aber nicht verzichten.' },
          { speaker: 'Sprecher 42', text: 'Ich habe das Homeoffice ein halbes Jahr lang ausprobiert und gemerkt, dass es nichts für mich ist. Mir fehlten die kurzen Gespräche an der Kaffeemaschine, bei denen oft die besten Ideen entstehen.' },
          { speaker: 'Sprecherin 43', text: 'In meiner kleinen Wohnung habe ich keinen eigenen Schreibtisch, deshalb sitze ich am Esstisch. Nach drei Stunden tut mir der Rücken weh. Ein ergonomischer Platz im Büro ist für mich viel besser.' },
          { speaker: 'Sprecher 44', text: 'Wenn ich wichtige Berichte schreiben muss, brauche ich absolute Ruhe. Im Großraumbüro klingelt ständig das Telefon, zu Hause schaffe ich dieselbe Aufgabe in der halben Zeit.' },
          { speaker: 'Sprecherin 45', text: 'Als Teamleiterin finde ich eine Mischung ideal: Drei Tage sehen wir uns persönlich im Büro, und an zwei Tagen kann jeder selbst entscheiden, von wo aus er arbeitet.' },
        ],
        statements: [
          { number: 41, statement: 'Die Sprecherin möchte am liebsten gar nicht mehr ins Büro fahren.', correctKey: 'falsch', explanationDe: 'Sie möchte nicht ganz auf das Büro verzichten.' },
          { number: 42, statement: 'Der Sprecher vermisste im Homeoffice den Austausch mit den Kollegen.', correctKey: 'richtig', explanationDe: 'Ihm fehlten die kurzen Gespräche an der Kaffeemaschine.' },
          { number: 43, statement: 'Die Sprecherin hat zu Hause ein perfekt eingerichtetes Arbeitszimmer.', correctKey: 'falsch', explanationDe: 'Sie sitzt am Esstisch und bekommt Rückenschmerzen.' },
          { number: 44, statement: 'Der Sprecher kann komplexe Texte zu Hause schneller bearbeiten.', correctKey: 'richtig', explanationDe: 'Er schafft Berichte zu Hause in der halben Zeit.' },
          { number: 45, statement: 'Die Teamleiterin bevorzugt eine Kombination aus Büro und Homeoffice.', correctKey: 'richtig', explanationDe: 'Drei Tage im Büro und zwei Tage flexibel findet sie ideal.' },
        ],
      },
      teil2: {
        instructionDe: 'Sie hören ein Gespräch mit einem Berufsberater über das duale Ausbildungssystem. Richtig (+) oder falsch (-)?',
        title: 'Detailverstehen · Duale Ausbildung in Deutschland',
        transcript: [
          { speaker: 'Moderatorin', text: 'Herr Krause, viele junge Menschen aus dem Ausland hören zum ersten Mal von der „dualen Ausbildung“. Wie funktioniert sie genau?' },
          { speaker: 'Herr Krause', text: 'Dual bedeutet zweigeteilt: Die Auszubildenden lernen drei bis vier Tage pro Woche praktisch direkt in einem Betrieb und gehen an ein bis zwei Tagen in die Berufsschule. Meistens dauert eine Ausbildung zweieinhalb bis drei Jahre.' },
          { speaker: 'Moderatorin', text: 'Verdient man während dieser Zeit schon eigenes Geld?' },
          { speaker: 'Herr Krause', text: 'Ja, das ist ein großer Vorteil gegenüber einem Studium. Jeder Betrieb zahlt eine monatliche Ausbildungsvergütung, die jedes Lehrjahr steigt. Der Besuch der staatlichen Berufsschule ist komplett kostenlos.' },
          { speaker: 'Moderatorin', text: 'Welches Sprachniveau braucht man, um eine gute Chance zu haben?' },
          { speaker: 'Herr Krause', text: 'Offiziell legen die Betriebe das selbst fest, aber ich empfehle mindestens ein sicheres B1-Niveau, bei Pflege- oder Büroberufen besser B2, damit man den Unterricht in der Berufsschule gut versteht.' },
          { speaker: 'Moderatorin', text: 'Was passiert, wenn jemand Schwierigkeiten in einzelnen Schulfächern hat?' },
          { speaker: 'Herr Krause', text: 'Die Agentur für Arbeit finanziert kostenlose Nachhilfe, sogenannte assistierte Ausbildung. Außerdem gibt es in fast jeder Kammer Ausbildungsberater, die bei Problemen zwischen Chef und Azubi vermitteln.' },
        ],
        statements: [
          { number: 46, statement: 'In der dualen Ausbildung lernt man sowohl im Betrieb als auch in der Berufsschule.', correctKey: 'richtig', explanationDe: 'Dual bedeutet Praxis im Betrieb und Theorie in der Berufsschule.' },
          { number: 47, statement: 'Eine duale Ausbildung dauert in der Regel nur ein Jahr.', correctKey: 'falsch', explanationDe: 'Sie dauert meistens zweieinhalb bis drei Jahre.' },
          { number: 48, statement: 'Auszubildende erhalten ab dem ersten Lehrjahr eine monatliche Vergütung.', correctKey: 'richtig', explanationDe: 'Der Betrieb zahlt jeden Monat eine Ausbildungsvergütung.' },
          { number: 49, statement: 'Die Ausbildungsvergütung bleibt über alle Jahre genau gleich.', correctKey: 'falsch', explanationDe: 'Sie steigt jedes Lehrjahr.' },
          { number: 50, statement: 'Für die staatliche Berufsschule müssen Azubis monatlich Gebühren zahlen.', correctKey: 'falsch', explanationDe: 'Der Besuch der staatlichen Berufsschule ist kostenlos.' },
          { number: 51, statement: 'Herr Krause empfiehlt mindestens ein sicheres B1-Niveau.', correctKey: 'richtig', explanationDe: 'Er nennt mindestens B1, für Pflege oder Büro besser B2.' },
          { number: 52, statement: 'Für Pflege- und Büroberufe ist B2 besonders hilfreich.', correctKey: 'richtig', explanationDe: 'Damit man den Berufsschulunterricht gut versteht.' },
          { number: 53, statement: 'Nachhilfe während der Ausbildung muss man immer selbst bezahlen.', correctKey: 'falsch', explanationDe: 'Die Agentur für Arbeit finanziert kostenlose Nachhilfe.' },
          { number: 54, statement: 'Bei Konflikten im Betrieb können Ausbildungsberater der Kammern helfen.', correctKey: 'richtig', explanationDe: 'Sie vermitteln bei Problemen zwischen Chef und Azubi.' },
          { number: 55, statement: 'Das Studium bietet genau wie die Ausbildung immer eine feste Monatsvergütung.', correctKey: 'falsch', explanationDe: 'Er bezeichnet die Vergütung ausdrücklich als Vorteil gegenüber einem Studium.' },
        ],
      },
      teil3: {
        instructionDe: 'Sie hören fünf kurze Nachrichten rund um Arbeit und Termine (56–60). Richtig (+) oder falsch (-)?',
        title: 'Selektives Verstehen · Telefonnachrichten im Arbeitsalltag',
        transcript: [
          { speaker: 'Ansage 56', text: 'Guten Tag Herr Nassar, hier spricht Frau Lindemann aus der Personalabteilung der Firma SolarTech. Ihr Vorstellungsgespräch am Donnerstag verschiebt sich um eine Stunde nach hinten – also von 10 Uhr auf 11 Uhr. Der Raum bleibt derselbe.' },
          { speaker: 'Ansage 57', text: 'Hallo Kolleginnen und Kollegen, bitte denkt daran, dass morgen ab 12 Uhr das Mitarbeiter-Sommerfest im Innenhof beginnt. Wer noch einen Salat oder Kuchen mitbringt, trägt sich bitte heute bis 16 Uhr in die Liste am Empfang ein.' },
          { speaker: 'Ansage 58', text: 'Hier spricht die Praxis Dr. König. Leider können wir Ihre Arbeitsunfähigkeitsbescheinigung heute nicht mehr ausdrucken, sie wird aber elektronisch direkt an Ihre Krankenkasse übermittelt. Gute Besserung!' },
          { speaker: 'Ansage 59', text: 'Guten Tag, hier ist das Jobcenter Süd. Für Ihren Beratungstermin am Montag bringen Sie bitte Ihren aktuellen Lebenslauf und die Teilnahmebescheinigung Ihres Integrationskurses mit.' },
          { speaker: 'Ansage 60', text: 'Achtung, Durchsage im Hauptgebäude: Die Kantine schließt heute wegen einer Wartung der Spülmaschine bereits um 13:30 Uhr. Kalte Snacks und Getränke erhalten Sie weiterhin in der Cafeteria im Erdgeschoss.' },
        ],
        statements: [
          { number: 56, statement: 'Das Vorstellungsgespräch findet nun eine Stunde später statt.', correctKey: 'richtig', explanationDe: 'Es wurde von 10 Uhr auf 11 Uhr verschoben.' },
          { number: 57, statement: 'Die Anmeldeliste für das Sommerfest liegt bis morgen Mittag aus.', correctKey: 'falsch', explanationDe: 'Man muss sich heute bis 16 Uhr eintragen.' },
          { number: 58, statement: 'Der Patient muss die Krankschreibung persönlich zur Krankenkasse bringen.', correctKey: 'falsch', explanationDe: 'Sie wird elektronisch direkt an die Krankenkasse übermittelt.' },
          { number: 59, statement: 'Zum Termin im Jobcenter soll der Lebenslauf mitgebracht werden.', correctKey: 'richtig', explanationDe: 'Lebenslauf und Teilnahmebescheinigung werden benötigt.' },
          { number: 60, statement: 'Nach 13:30 Uhr gibt es im ganzen Gebäude nichts mehr zu essen.', correctKey: 'falsch', explanationDe: 'In der Cafeteria im Erdgeschoss gibt es weiterhin kalte Snacks und Getränke.' },
        ],
      },
    },
    schreiben: {
      instructionDe: 'Lesen Sie die Nachricht Ihres Kollegen Lukas und schreiben Sie eine Antwort zu allen vier Punkten (mind. 100 Wörter).',
      title: 'Schichtwechsel und gemeinsames Projekt',
      incomingSender: 'Lukas Schneider <l.schneider@betrieb-nord.de>',
      incomingText:
        'Hallo,\n\nich habe eine große Bitte: Am kommenden Freitag habe ich eigentlich Spätschicht (14–22 Uhr), aber meine Eltern feiern an diesem Abend ihren 30. Hochzeitstag. Könntest du vielleicht mit mir tauschen und stattdessen am Montag meine Frühschicht übernehmen? Außerdem sollten wir noch kurz über die Präsentation für nächste Woche sprechen. Wann passt es dir?\n\nDanke und viele Grüße\nLukas',
      leitpunkte: [
        'Sagen Sie, ob Sie die Schicht am Freitag tauschen können und warum.',
        'Schlagen Sie einen konkreten Ersatztermin für den Schichttausch vor.',
        'Schlagen Sie vor, wann und wo Sie die Präsentation vorbereiten können.',
        'Gratulieren Sie Lukas’ Eltern zum Hochzeitstag.',
      ],
      minWords: 100,
      redemittel: [
        'Natürlich helfe ich dir gern aus!',
        'Am Freitag kann ich die Spätschicht übernehmen, wenn ...',
        'Wegen unserer Präsentation schlage ich vor, dass wir uns ... treffen.',
        'Richte deinen Eltern bitte herzliche Glückwünsche aus!',
      ],
      modelSolution:
        'Lieber Lukas,\n\nvielen Dank für deine Nachricht! Natürlich helfe ich dir sehr gern aus, denn der 30. Hochzeitstag deiner Eltern ist wirklich ein besonderes Fest. Am Freitag habe ich nichts Wichtiges vor, deshalb kann ich deine Spätschicht von 14 bis 22 Uhr problemlos übernehmen.\n\nAm Montag habe ich allerdings um 9 Uhr einen Zahnarzttermin, sodass die Frühschicht dort leider nicht passt. Könnten wir stattdessen am Mittwoch tauschen? Dann übernehme ich deine Frühschicht am Mittwoch und du arbeitest dafür am Freitag nicht.\n\nFür unsere gemeinsame Präsentation könnten wir uns am Donnerstag um 13 Uhr nach meiner Schicht im kleinen Besprechungsraum treffen. Ich bringe schon mal meine Notizen und die aktuellen Zahlen mit.\n\nRichte deinen Eltern bitte ganz herzliche Glückwünsche aus und feiert schön!\n\nViele Grüße\n[Name]',
    },
    sprechen: {
      teil1: {
        title: 'Teil 1: Kontaktaufnahme (~3 Min.)',
        instructionDe: 'Lernen Sie Ihren Partner kennen: Berufserfahrung, berufliche Pläne in Deutschland und Sprachlernen.',
        prompts: ['Aktueller Beruf oder Kurs', 'Bisherige Arbeitserfahrung', 'Traumberuf in Deutschland', 'Arbeitszeiten', 'Freizeitausgleich'],
        redemittel: ['In meinem Heimatland habe ich als ... gearbeitet.', 'Mein Ziel ist es, in Deutschland ...', 'Was gefällt dir an deinem Beruf am besten?'],
        sampleDialogue: [
          { speaker: 'Teilnehmer A', text: 'Hallo! Ich bin Samir und besuche gerade den B1-Kurs. In Marokko habe ich drei Jahre als Elektriker gearbeitet.' },
          { speaker: 'Teilnehmer B', text: 'Sehr interessant! Ich heiße Marta und möchte hier eine Ausbildung zur Erzieherin machen. Möchtest du deinen Abschluss anerkennen lassen?' },
        ],
      },
      teil2: {
        title: 'Teil 2: Über ein Thema sprechen (~6 Min.)',
        instructionDe: 'Sprechen Sie über den Impuls zum Thema „Berufswahl: Geld oder Spaß an der Arbeit?“',
        topicTitle: 'Was ist im Beruf wichtiger – hohes Gehalt oder Freude an der Arbeit?',
        impulseStatement: '„Man verbringt acht Stunden am Tag bei der Arbeit. Wenn das Team nicht stimmt, hilft auch das beste Gehalt nicht.“ (Klara, 29)',
        partnerQuestions: ['Was ist für Sie bei einem Arbeitsplatz am wichtigsten?', 'Haben Sie schon einmal einen Job gewechselt?', 'Welche Rolle spielen nette Kollegen?'],
        redemittel: ['Für mich persönlich zählt vor allem ...', 'Ich teile die Meinung von Klara, weil ...', 'Natürlich braucht man genug Geld zum Leben, aber ...'],
        sampleAnswer:
          'Klara meint, dass ein gutes Arbeitsklima wichtiger ist als ein sehr hohes Gehalt, weil wir so viel Zeit im Beruf verbringen. Ich finde, beides gehört zusammen. Man muss natürlich seine Miete und seine Familie bezahlen können. Trotzdem habe ich früher einmal in einer Firma gearbeitet, wo der Stress extrem hoch war – am Ende war ich oft krank. Heute arbeite ich mit netten Kollegen zusammen und gehe morgens gern zur Arbeit. Das ist viel wert.',
      },
      teil3: {
        title: 'Teil 3: Gemeinsam etwas planen (~6 Min.)',
        instructionDe: 'Ein beliebter Kollege verlässt Ihre Firma. Planen Sie gemeinsam eine kleine Abschiedsfeier im Büro.',
        scenario: 'Abschiedsfeier für den langjährigen Kollegen Herrn Weber im Konferenzraum der Firma organisieren.',
        planningPoints: ['Tag und Uhrzeit der Feier', 'Abschiedsgeschenk vom Team', 'Essen und Getränke', 'Einladungen an alle Kollegen'],
        redemittel: ['Sollen wir die Feier am Freitag nach der Arbeit machen?', 'Wie viel Geld sollte jeder für das Geschenk beisteuern?', 'Ich kann gern die Einladungs-E-Mail schreiben.'],
        sampleDialogue: [
          { speaker: 'Teilnehmer A', text: 'Herr Weber geht nächsten Freitag in Rente. Wollen wir ab 15 Uhr eine kleine Feier im Konferenzraum organisieren?' },
          { speaker: 'Teilnehmer B', text: 'Gute Idee! Dann sind noch alle Kollegen da. Als Geschenk schlage ich ein Fotobuch mit Erinnerungen aus der Firma und einen Restaurantgutschein vor.' },
        ],
      },
    },
  },

  /* ==========================================================================
   * TELC B1 — MODELLPRÜFUNG 3: Gesundheit, Sport & Ernährung
   * ======================================================================== */
  {
    id: 'telc-b1-modell-3',
    level: 'B1',
    examNumber: 3,
    label: 'telc Deutsch B1 · Modellprüfung 3',
    themeDe: 'Gesundheit, Sport & Ernährung',
    themeAr: 'الصحة والرياضة والتغذية المتوازنة',
    isFreeForGuests: false,
    leseverstehen: {
      teil1: {
        instructionDe: 'Lesen Sie die fünf Texte (1–5) und ordnen Sie ihnen die passende Überschrift (a–j) zu.',
        headings: [
          { key: 'a', text: 'Schlafmangel: Einfache Gewohnheiten für erholsame Nächte' },
          { key: 'b', text: 'Warum regelmäßiges Spazierengehen das Herz schützt' },
          { key: 'c', text: 'Kochen mit Kindern fördert gesunde Essgewohnheiten' },
          { key: 'd', text: 'Krankenkassen bezuschussen zertifizierte Sportkurse' },
          { key: 'e', text: 'Wie viel Wasser der Körper an heißen Tagen wirklich braucht' },
          { key: 'f', text: 'Vegetarische Kantinenmenüs werden immer beliebter' },
          { key: 'g', text: 'Richtig sitzen im Büro: Übungen gegen Nackenschmerzen' },
          { key: 'h', text: 'Laufen im Winter: Welche Kleidung Erkältungen verhindert' },
          { key: 'i', text: 'Zuckerfallen in fertigen Getränken und Joghurts erkennen' },
          { key: 'j', text: 'Online-Sprechstunden sparen Patienten lange Wartezeiten' },
        ],
        texts: [
          {
            number: 1,
            text: 'Wer abends im Bett noch lange Nachrichten auf dem Smartphone liest, schläft oft deutlich schlechter ein. Das helle blaue Licht signalisiert dem Gehirn, dass noch Tag ist. Schlafmediziner empfehlen, das Zimmer gut abzudunkeln, Bildschirme eine Stunde vor dem Zubettgehen auszuschalten und möglichst jeden Tag zur gleichen Zeit aufzustehen.',
            correctKey: 'a',
            explanationDe: 'Der Text beschreibt einfache Regeln für besseren Schlaf.',
          },
          {
            number: 2,
            text: 'Viele Versicherte wissen gar nicht, dass gesetzliche Krankenkassen bis zu zwei Präventionskurse pro Jahr finanziell unterstützen. Egal ob Rückenschule, Yoga oder Schwimmkurs – wenn der Anbieter anerkannt ist und man an mindestens achtzig Prozent der Termine teilnimmt, erstattet die Kasse oft zwischen 75 und 100 Prozent der Kursgebühr.',
            correctKey: 'd',
            explanationDe: 'Gesetzliche Krankenkassen zahlen Zuschüsse für anerkannte Gesundheits- und Sportkurse.',
          },
          {
            number: 3,
            text: 'Man muss keinen Marathon laufen, um etwas für seine Fitness zu tun. Schon dreißig Minuten zügiges Gehen an fünf Tagen in der Woche stärken den Kreislauf, senken den Blutdruck und verbessern die Laune. Der große Vorteil: Man braucht weder teure Ausrüstung noch ein Fitnessstudio und kann direkt vor der eigenen Haustür starten.',
            correctKey: 'b',
            explanationDe: 'Regelmäßiges zügiges Spazierengehen schützt Herz und Kreislauf.',
          },
          {
            number: 4,
            text: 'Ein bunter Fruchtjoghurt oder ein Glas Eistee aus dem Kühlregal wirkt auf den ersten Blick leicht und erfrischend. Ein Blick auf die Zutatenliste zeigt jedoch oft überraschend hohe Mengen an verstecktem Zucker – manchmal entsprechen schon 250 Milliliter sechs Stück Würfelzucker. Besser ist Naturjoghurt mit frischem Obst.',
            correctKey: 'i',
            explanationDe: 'Viele fertige Getränke und Joghurts enthalten unerwartet viel versteckten Zucker.',
          },
          {
            number: 5,
            text: 'Wenn Kinder beim Gemüsewaschen, Rühren und Abschmecken mithelfen dürfen, probieren sie deutlich mutiger neue Lebensmittel aus. Ernährungsexperten beobachten in Studien, dass junge Köche stolz auf ihr eigenes Gericht sind und später seltener zu Fast Food greifen.',
            correctKey: 'c',
            explanationDe: 'Gemeinsames Kochen motiviert Kinder zu gesünderer Ernährung.',
          },
        ],
      },
      teil2: {
        instructionDe: 'Lesen Sie den Artikel und wählen Sie die richtige Antwort (a, b oder c).',
        articleTitle: 'Mit dem Fahrrad zur Arbeit: Wie eine ganze Firma fitter wurde',
        articleSubtitle: 'Seit ein Softwareunternehmen in Münster Dienstfahrräder anbietet, sank der Krankenstand deutlich',
        articleParagraphs: [
          'Jeden Morgen um halb acht füllt sich der überdachte Fahrradständer vor dem Gebäude der Firma NordData in Münster. Vor zwei Jahren standen dort kaum zehn Räder, heute sind es über siebzig. Der Grund ist ein einfaches Gesundheitsprogramm, das die Geschäftsführung gemeinsam mit dem Betriebsrat ins Leben gerufen hat.',
          'Jeder Mitarbeiter kann sich über die Firma ein hochwertiges Fahrrad oder ein E-Bike leasen, wobei das Unternehmen die monatliche Versicherungs- und Wartungsgebühr übernimmt. Außerdem wurden im Erdgeschoss zwei moderne Duschen und verschließbare Spinde für trockene Wechselkleidung eingebaut, damit niemand verschwitzt am Schreibtisch sitzen muss.',
          'Besonders gut kam die „Frühlings-Challenge“ an: Wer zwischen April und Juni mindestens zwanzig Mal mit dem Rad ins Büro fuhr, erhielt einen zusätzlichen halben Urlaubstag. Auch Beschäftigte, die zwölf Kilometer entfernt in den umliegenden Dörfern wohnen, stiegen dank der elektrischen Unterstützung plötzlich vom Auto auf das Fahrrad um.',
          'Die Personalabteilung bemerkte den Effekt bereits nach einem Jahr: Die Zahl der Fehltage wegen Rückenschmerzen und Erkältungen ging um fast ein Fünftel zurück. Und selbst im November, wenn es draußen regnet, lassen viele Mitarbeiter ihr Auto inzwischen stehen – gute Regenkleidung vorausgesetzt.',
        ],
        questions: [
          {
            number: 6,
            prompt: 'Was hat sich vor dem Firmengebäude in den letzten zwei Jahren verändert?',
            options: {
              a: 'Es wurde ein neues Parkhaus für Autos gebaut.',
              b: 'Deutlich mehr Mitarbeiter kommen mit dem Fahrrad zur Arbeit.',
              c: 'Die Arbeitszeit beginnt jetzt für alle erst um neun Uhr.',
            },
            correctKey: 'b',
            explanationDe: 'Statt kaum zehn stehen dort heute über siebzig Fahrräder.',
          },
          {
            number: 7,
            prompt: 'Welche Kosten bezahlt das Unternehmen beim Fahrrad-Leasing?',
            options: {
              a: 'Den gesamten Kaufpreis des Fahrrads.',
              b: 'Die Gebühren für Versicherung und Wartung.',
              c: 'Die neue Sportkleidung aller Mitarbeiter.',
            },
            correctKey: 'b',
            explanationDe: 'Die Firma übernimmt die monatliche Versicherungs- und Wartungsgebühr.',
          },
          {
            number: 8,
            prompt: 'Warum wurden im Erdgeschoss Duschen und Spinde eingerichtet?',
            options: {
              a: 'Weil die Firma ein eigenes Fitnessstudio eröffnet hat.',
              b: 'Damit sich Radfahrer vor der Arbeit frisch machen und umziehen können.',
              c: 'Weil die alten Waschräume renoviert werden mussten.',
            },
            correctKey: 'b',
            explanationDe: 'So muss niemand verschwitzt am Schreibtisch sitzen.',
          },
          {
            number: 9,
            prompt: 'Was bekamen Mitarbeiter als Belohnung bei der „Frühlings-Challenge“?',
            options: {
              a: 'Einen Einkaufsgutschein für das Fahrradgeschäft.',
              b: 'Einen kostenlosen Fahrradhelm.',
              c: 'Einen halben Tag zusätzlichen Urlaub.',
            },
            correctKey: 'c',
            explanationDe: 'Nach mindestens 20 Radfahrten gab es einen zusätzlichen halben Urlaubstag.',
          },
          {
            number: 10,
            prompt: 'Welchen gesundheitlichen Nutzen stellte die Personalabteilung fest?',
            options: {
              a: 'Es gab fast zwanzig Prozent weniger Krankheitstage wegen Rücken und Erkältungen.',
              b: 'Alle Mitarbeiter nahmen durchschnittlich fünf Kilo ab.',
              c: 'Niemand im Unternehmen war im Winter krank.',
            },
            correctKey: 'a',
            explanationDe: 'Die Fehltage wegen Rückenschmerzen und Erkältungen sanken um fast ein Fünftel.',
          },
        ],
      },
      teil3: {
        instructionDe: 'Ordnen Sie die zehn Situationen (11–20) den zwölf Anzeigen (a–l) zu oder wählen Sie „x“.',
        ads: [
          { key: 'a', title: 'Hausarztpraxis Dr. Yilmaz', body: 'Allgemeinmedizin, Impfberatung, Vorsorgeuntersuchungen. Offene Akutsprechstunde täglich 8–9:30 Uhr. Sprachen: Deutsch, Türkisch, Arabisch.' },
          { key: 'b', title: 'Schwimmkurs für Erwachsene', body: 'Technik verbessern oder sicher schwimmen lernen in kleinen Gruppen (max. 8 Personen). Dienstags 19 Uhr im Hallenbad Ost.' },
          { key: 'c', title: 'Apotheke am Marktplatz (Notdienst)', body: 'Große Auswahl an Medikamenten, Blutdruckmessung und persönliche Beratung. Lieferservice für Senioren noch am selben Tag.' },
          { key: 'd', title: 'Biokiste Regional', body: 'Jede Woche frisches Obst und Gemüse direkt vom Bauernhof bis an Ihre Haustür. Flexibel pausierbar.' },
          { key: 'e', title: 'Physiotherapie & Rückenschule', body: 'Krankengymnastik auf Rezept sowie Präventionskurse gegen Verspannungen. Krankenkassen-Zuschuss möglich.' },
          { key: 'f', title: 'Lauftreff Stadtpark (kostenlos)', body: 'Jeden Sonntag um 10 Uhr am Haupteingang. Tempo-Gruppen für Anfänger (5 km) und Fortgeschrittene (10 km). Keine Anmeldung nötig.' },
          { key: 'g', title: 'Zahnarztpraxis Lächeln', body: 'Professionelle Zahnreinigung, schmerzarme Behandlung und Termine auch am Samstagvormittag.' },
          { key: 'h', title: 'Ernährungsberatung GesundLeben', body: 'Individuelle Beratung bei Lebensmittelallergien, Diabetes und gesunder Gewichtsabnahme. Erstgespräch 30 Min. kostenlos.' },
          { key: 'i', title: 'Yoga im Freien – Sommerspecial', body: 'Samstags um 9 Uhr auf der Schlosswiese. Bitte eigene Matte mitbringen. 8 € pro Teilnahme.' },
          { key: 'j', title: 'Blutspendedienst Rotes Kreuz', body: 'Helfen Sie Leben retten! Nächster Termin am Donnerstag 14–19 Uhr im Bürgerhaus. Kostenloser Gesundheitscheck und Imbiss inklusive.' },
          { key: 'k', title: 'Sportverein Blau-Weiß: Kinderfußball', body: 'Training für Mädchen und Jungen von 6 bis 12 Jahren. Mittwochs und freitags 16 Uhr. Schnuppertraining gratis.' },
          { key: 'l', title: 'Optiker Klarsicht', body: 'Kostenloser Sehtest ohne Termin. Große Auswahl an Brillen und Kontaktlinsen, Reparaturen sofort.' },
        ],
        situations: [
          { number: 11, text: 'Sie sitzen viel am Computer, haben oft Rückenschmerzen und suchen einen von der Krankenkasse geförderten Kurs.', correctKey: 'e', explanationDe: 'Physiotherapie & Rückenschule bietet Präventionskurse mit Kassen-Zuschuss.' },
          { number: 12, text: 'Ihre Großmutter ist schlecht zu Fuß und braucht ihre Medikamente direkt nach Hause geliefert.', correctKey: 'c', explanationDe: 'Die Apotheke am Marktplatz liefert Medikamente für Senioren am selben Tag.' },
          { number: 13, text: 'Sie möchten ohne Kosten am Wochenende mit anderen Anfängern gemeinsam joggen gehen.', correctKey: 'f', explanationDe: 'Der kostenlose Lauftreff im Stadtpark hat sonntags eine Anfängergruppe.' },
          { number: 14, text: 'Sie vertragen bestimmte Lebensmittel nicht und wünschen sich eine fachliche Ernährungsberatung.', correctKey: 'h', explanationDe: 'GesundLeben berät individuell bei Lebensmittelallergien.' },
          { number: 15, text: 'Sie suchen eine mehrwöchige Reha-Klinik in den Alpen.', correctKey: 'x', explanationDe: 'Keine Anzeige bietet eine Reha-Klinik in den Alpen an.' },
          { number: 16, text: 'Sie arbeiten montags bis freitags lange und brauchen einen Zahnarzttermin am Wochenende.', correctKey: 'g', explanationDe: 'Zahnarztpraxis Lächeln bietet Termine am Samstagvormittag.' },
          { number: 17, text: 'Ihr achtjähriger Sohn möchte gern in einem Verein Fußball spielen und es zuerst testen.', correctKey: 'k', explanationDe: 'Blau-Weiß bietet kostenloses Schnuppertraining für Kinder von 6 bis 12 Jahren.' },
          { number: 18, text: 'Sie möchten wöchentlich frisches regionales Gemüse geliefert bekommen, ohne selbst einkaufen zu müssen.', correctKey: 'd', explanationDe: 'Biokiste Regional liefert jede Woche frisches Obst und Gemüse nach Hause.' },
          { number: 19, text: 'Sie haben plötzlich Fieber und brauchen morgens schnell einen Hausarzt ohne vorherigen Termin.', correctKey: 'a', explanationDe: 'Dr. Yilmaz bietet täglich 8–9:30 Uhr eine offene Akutsprechstunde.' },
          { number: 20, text: 'Sie lesen abends schlecht und möchten spontan Ihre Sehstärke überprüfen lassen.', correctKey: 'l', explanationDe: 'Optiker Klarsicht bietet kostenlose Sehtests ohne Termin.' },
        ],
      },
    },
    sprachbausteine: {
      teil1: {
        instructionDe: 'Wählen Sie für jede Lücke (21–30) das richtige Wort (a, b oder c).',
        title: 'E-Mail an einen Freund über das neue Sportprogramm',
        bodyWithGaps:
          'Lieber Daniel,\n\nweißt du noch, wie müde ich in den letzten Monaten oft [21]? Weil ich den ganzen Tag im Büro sitze, hatte ich fast jeden Abend starke Rückenschmerzen. Deshalb habe ich mich vor vier Wochen in einem kleinen Sportverein [22].\n\nZweimal pro Woche gehe ich jetzt nach der Arbeit [23] Rückentraining, und am Samstag schwimme ich eine halbe Stunde. Am Anfang war es ziemlich schwer [24] mich, den inneren Schweinehund zu überwinden. Aber unser Trainer achtet sehr genau [25], dass alle die Übungen richtig ausführen.\n\nInzwischen fühle ich mich viel fitter und schlafe nachts auch [26] besser. Außerdem habe ich meine Ernährung ein wenig umgestellt: Statt süßer Limonade trinke ich jetzt meistens Wasser oder ungesüßten Tee, und mittags esse ich häufiger [27] frischen Salat.\n\nHast du nicht Lust, am nächsten Dienstag einfach mal [28] mir zum Probetraining zu kommen? Die erste Stunde ist völlig kostenlos, [29] du kannst in Ruhe ausprobieren, ob es dir gefällt. Schreib mir einfach, [30] wir uns um 18 Uhr vor der Halle treffen sollen!\n\nBis bald\nSalim',
        items: [
          { number: 21, options: { a: 'war', b: 'hatte', c: 'bin' }, correctKey: 'a', explanationDe: 'Präteritum von „sein“: wie müde ich oft war.' },
          { number: 22, options: { a: 'anmelden', b: 'angemeldet', c: 'meldete' }, correctKey: 'b', explanationDe: 'Perfekt: ich habe mich angemeldet.' },
          { number: 23, options: { a: 'zum', b: 'beim', c: 'vom' }, correctKey: 'a', explanationDe: 'Wohin? zum Rückentraining gehen.' },
          { number: 24, options: { a: 'für', b: 'bei', c: 'von' }, correctKey: 'a', explanationDe: 'es war schwer für + Akkusativ: für mich.' },
          { number: 25, options: { a: 'darauf', b: 'daran', c: 'darüber' }, correctKey: 'a', explanationDe: 'achten auf -> Pronominaladverb „darauf“.' },
          { number: 26, options: { a: 'viel', b: 'sehr', c: 'mehr' }, correctKey: 'a', explanationDe: 'Verstärkung vor Komparativ: viel besser.' },
          { number: 27, options: { a: 'einen', b: 'einem', c: 'ein' }, correctKey: 'a', explanationDe: 'essen + Akkusativ Maskulinum: einen frischen Salat.' },
          { number: 28, options: { a: 'mit', b: 'zu', c: 'bei' }, correctKey: 'a', explanationDe: 'Begleitung: mit + Dativ -> mit mir zum Probetraining.' },
          { number: 29, options: { a: 'und', b: 'aber', c: 'obwohl' }, correctKey: 'a', explanationDe: 'Addition zweier Hauptsätze: ist kostenlos, und du kannst ausprobieren.' },
          { number: 30, options: { a: 'ob', b: 'dass', c: 'weil' }, correctKey: 'a', explanationDe: 'Indirekte Ja/Nein-Frage: ob wir uns um 18 Uhr treffen sollen.' },
        ],
      },
      teil2: {
        instructionDe: 'Wählen Sie aus dem Wortkasten (a–o) das passende Wort für jede Lücke (31–40).',
        title: 'Anfrage an die Krankenkasse wegen eines Gesundheitskurses',
        bodyWithGaps:
          'Sehr geehrte Damen und Herren,\n\nich bin seit drei Jahren bei Ihrer Krankenkasse versichert und möchte mich heute über Ihre [31] für Gesundheitskurse informieren. Da ich in meinem Beruf viele Stunden am Schreibtisch [32], hat mir mein Hausarzt empfohlen, regelmäßig gezielte Übungen für den Rücken zu machen.\n\nIn meiner Nähe bietet die Volkshochschule ab dem 10. Oktober einen zehnwöchigen Kurs „Gesunder Rücken“ [33]. Die Kursgebühr [34] 120 Euro. Laut der Kursleitung ist das Angebot staatlich geprüft und zertifiziert.\n\nDaher möchte ich gern wissen, wie hoch Ihr [35] für diesen Kurs ist und welche Unterlagen ich nach Abschluss einreichen [36]. Genügt eine Teilnahmebescheinigung mit Stempel der Schule oder benötigen Sie zusätzlich die originale [37]?\n\nÜber eine kurze schriftliche [38] per E-Mail oder Post würde ich mich sehr freuen. Meine Versichertennummer lautet 4829103. Vielen Dank für Ihre [39] und Ihre [40]!\n\nMit freundlichen Grüßen\nNora Haddad',
        wordBank: [
          { key: 'a', word: 'Leistungen' },
          { key: 'b', word: 'verbringe' },
          { key: 'c', word: 'an' },
          { key: 'd', word: 'beträgt' },
          { key: 'e', word: 'Zuschuss' },
          { key: 'f', word: 'muss' },
          { key: 'g', word: 'Rechnung' },
          { key: 'h', word: 'Antwort' },
          { key: 'i', word: 'Mühe' },
          { key: 'j', word: 'Unterstützung' },
          { key: 'k', word: 'kostet' },
          { key: 'l', word: 'auf' },
          { key: 'm', word: 'darf' },
          { key: 'n', word: 'Frage' },
          { key: 'o', word: 'arbeiten' },
        ],
        items: [
          { number: 31, correctKey: 'a', explanationDe: 'Leistungen einer Krankenkasse.' },
          { number: 32, correctKey: 'b', explanationDe: 'Zeit / Stunden am Schreibtisch verbringen.' },
          { number: 33, correctKey: 'c', explanationDe: 'trennbares Verb „anbieten“: bietet einen Kurs an.' },
          { number: 34, correctKey: 'd', explanationDe: 'Formell: Die Gebühr beträgt 120 Euro.' },
          { number: 35, correctKey: 'e', explanationDe: 'finanzieller Zuschuss der Krankenkasse.' },
          { number: 36, correctKey: 'f', explanationDe: 'welche Unterlagen ich einreichen muss.' },
          { number: 37, correctKey: 'g', explanationDe: 'die originale Rechnung als Zahlungsnachweis.' },
          { number: 38, correctKey: 'h', explanationDe: 'Über eine kurze schriftliche Antwort freuen.' },
          { number: 39, correctKey: 'i', explanationDe: 'Vielen Dank für Ihre Mühe.' },
          { number: 40, correctKey: 'j', explanationDe: 'und Ihre Unterstützung!' },
        ],
      },
    },
    hoerverstehen: {
      teil1: {
        instructionDe: 'Sie hören fünf Personen über ihre Essgewohnheiten. Richtig (+) oder falsch (-)?',
        title: 'Globalverstehen · Wie ernähren Sie sich im Alltag?',
        transcript: [
          { speaker: 'Sprecherin 41', text: 'Ich koche am Sonntagabend immer zwei große Gerichte vor und fülle sie in kleine Dosen ab. So habe ich in der Woche im Büro ein warmes, gesundes Mittagessen und spare viel Geld.' },
          { speaker: 'Sprecher 42', text: 'Seit zwei Jahren esse ich kein Fleisch mehr, dafür aber viel Linsen, Bohnen und frisches Gemüse. Meine Familie war erst skeptisch, inzwischen probieren alle gern meine Rezepte.' },
          { speaker: 'Sprecherin 43', text: 'Morgens schaffe ich es einfach nicht zu frühstücken, ich trinke nur einen schwarzen Kaffee. Dafür mache ich mir um elf Uhr ein richtig gutes Vollkornbrot mit Käse und Tomaten.' },
          { speaker: 'Sprecher 44', text: 'Auf Süßigkeiten kann ich ehrlich gesagt nicht komplett verzichten. Ich achte aber darauf, nur nach dem Mittagessen ein kleines Stück dunkle Schokolade zu essen statt abends vor dem Fernseher.' },
          { speaker: 'Sprecherin 45', text: 'Unser Wochenmarkt am Samstag ist mein liebstes Ritual. Das Gemüse schmeckt dort viel intensiver als im Supermarkt, und ich kaufe nur das, was gerade Saison hat.' },
        ],
        statements: [
          { number: 41, statement: 'Die Sprecherin isst mittags meistens im Restaurant.', correctKey: 'falsch', explanationDe: 'Sie kocht sonntags vor und nimmt ihr Essen mit ins Büro.' },
          { number: 42, statement: 'Der Sprecher ernährt sich seit zwei Jahren vegetarisch.', correctKey: 'richtig', explanationDe: 'Er isst seit zwei Jahren kein Fleisch mehr.' },
          { number: 43, statement: 'Die Sprecherin isst morgens direkt nach dem Aufstehen ein großes Frühstück.', correctKey: 'falsch', explanationDe: 'Morgens trinkt sie nur Kaffee und isst erst um elf Uhr ein Brot.' },
          { number: 44, statement: 'Der Sprecher erlaubt sich ab und zu ein kleines Stück Schokolade.', correctKey: 'richtig', explanationDe: 'Nach dem Mittagessen isst er ein kleines Stück dunkle Schokolade.' },
          { number: 45, statement: 'Die Sprecherin kauft am liebsten saisonales Gemüse auf dem Markt.', correctKey: 'richtig', explanationDe: 'Sie geht samstags auf den Wochenmarkt und achtet auf Saisonware.' },
        ],
      },
      teil2: {
        instructionDe: 'Sie hören ein Radiointerview mit einem Sportarzt zum Thema „Richtig trainieren für Anfänger“. Richtig (+) oder falsch (-)?',
        title: 'Detailverstehen · Gesund mit Sport beginnen',
        transcript: [
          { speaker: 'Moderator', text: 'Dr. Peters, viele Menschen nehmen sich vor, endlich mehr Sport zu treiben, geben aber nach drei Wochen wieder auf. Woran liegt das?' },
          { speaker: 'Dr. Peters', text: 'Der häufigste Fehler ist ein zu schneller Start. Wer jahrelang keinen Sport gemacht hat und sofort fünfmal pro Woche eine Stunde joggt, überlastet Gelenke und Muskeln und verliert rasch die Lust.' },
          { speaker: 'Moderator', text: 'Wie sollte ein sinnvoller Einstieg aussehen?' },
          { speaker: 'Dr. Peters', text: 'Zwei bis drei lockere Einheiten pro Woche von jeweils zwanzig bis dreißig Minuten reichen am Anfang völlig aus. Beim Laufen gilt eine einfache Regel: Man sollte sich dabei noch in ganzen Sätzen unterhalten können.' },
          { speaker: 'Moderator', text: 'Muss man vor dem Start unbedingt zum Arzt gehen?' },
          { speaker: 'Dr. Peters', text: 'Für gesunde junge Menschen ist das nicht zwingend nötig. Ab etwa 35 Jahren oder wenn man Vorerkrankungen wie Bluthochdruck hat, empfehle ich aber vorher einen kurzen Sport-Check beim Hausarzt.' },
          { speaker: 'Moderator', text: 'Was hilft langfristig gegen mangelnde Motivation?' },
          { speaker: 'Dr. Peters', text: 'Feste Termine mit Freunden oder ein Verein. Wenn jemand am Dienstagabend auf dich wartet, sagst du bei leichtem Regen nicht so schnell ab. Und ganz wichtig: Zwischen zwei anstrengenden Trainingstagen braucht der Körper mindestens einen Ruhetag zur Regeneration.' },
        ],
        statements: [
          { number: 46, statement: 'Viele Sportanfänger hören auf, weil sie am Anfang zu viel trainieren.', correctKey: 'richtig', explanationDe: 'Ein zu schneller Start überlastet den Körper und nimmt die Freude.' },
          { number: 47, statement: 'Anfänger sollten sofort fünfmal pro Woche eine Stunde laufen.', correctKey: 'falsch', explanationDe: 'Genau davor warnt der Arzt.' },
          { number: 48, statement: 'Zwei bis drei kurze Einheiten pro Woche genügen für den Beginn.', correctKey: 'richtig', explanationDe: '20 bis 30 Minuten zwei- bis dreimal pro Woche reichen aus.' },
          { number: 49, statement: 'Beim lockeren Joggen sollte man noch sprechen können.', correctKey: 'richtig', explanationDe: 'Als Faustregel nennt er, sich in ganzen Sätzen unterhalten zu können.' },
          { number: 50, statement: 'Jeder Mensch unter zwanzig muss vor dem Sport zum Arzt.', correctKey: 'falsch', explanationDe: 'Für gesunde junge Menschen ist das nicht zwingend nötig.' },
          { number: 51, statement: 'Bei Bluthochdruck ist eine vorherige ärztliche Untersuchung sinnvoll.', correctKey: 'richtig', explanationDe: 'Ab 35 oder bei Vorerkrankungen wie Bluthochdruck empfiehlt er einen Check.' },
          { number: 52, statement: 'Gemeinsame Termine mit Freunden helfen beim Durchhalten.', correctKey: 'richtig', explanationDe: 'Man sagt seltener ab, wenn jemand auf einen wartet.' },
          { number: 53, statement: 'Bei leichtem Regen sollte man grundsätzlich keinen Sport im Freien machen.', correctKey: 'falsch', explanationDe: 'Er nennt Regen nur als Ausrede, die man mit Freunden seltener nutzt.' },
          { number: 54, statement: 'Zwischen intensiven Trainingstagen benötigt der Körper Erholung.', correctKey: 'richtig', explanationDe: 'Mindestens ein Ruhetag zur Regeneration ist wichtig.' },
          { number: 55, statement: 'Der Arzt empfiehlt, immer allein zu trainieren.', correctKey: 'falsch', explanationDe: 'Er empfiehlt gerade Freunde oder einen Verein.' },
        ],
      },
      teil3: {
        instructionDe: 'Sie hören fünf kurze Durchsagen oder Nachrichten (56–60). Richtig (+) oder falsch (-)?',
        title: 'Selektives Verstehen · Gesundheit & Freizeit',
        transcript: [
          { speaker: 'Ansage 56', text: 'Hallo Frau Demir, hier ist die Zahnarztpraxis am Ring. Ihr Kontrolltermin am Freitag um 11 Uhr findet wie vereinbart statt. Bitte denken Sie an Ihre Versichertenkarte und Ihr Bonusheft.' },
          { speaker: 'Ansage 57', text: 'Liebe Badegäste, das Schwimmerbecken ist heute von 17 bis 18:30 Uhr für das Vereinstraining reserviert. Das Erlebnisbecken und die Sauna stehen Ihnen durchgehend zur Verfügung.' },
          { speaker: 'Ansage 58', text: 'Hier spricht der Apotheken-Abholservice. Ihre bestellte Salbe ist eingetroffen und liegt bis Samstag um 13 Uhr an Schalter zwei für Sie bereit.' },
          { speaker: 'Ansage 59', text: 'Hallo Leon, hier ist Jonas! Unser Fußballspiel heute Abend findet wegen des starken Regens nicht auf dem Sportplatz, sondern in der Sporthalle der Realschule statt. Bring bitte Hallenschuhe mit!' },
          { speaker: 'Ansage 60', text: 'Liebe Kursmitglieder, unser Yogakurs am Mittwoch fällt diese Woche leider aus, weil die Kursleiterin erkrankt ist. Der Termin wird am Ende des Monats kostenlos nachgeholt.' },
        ],
        statements: [
          { number: 56, statement: 'Der Zahnarzttermin von Frau Demir wurde verschoben.', correctKey: 'falsch', explanationDe: 'Er findet wie vereinbart am Freitag um 11 Uhr statt.' },
          { number: 57, statement: 'Um 17:30 Uhr können normale Besucher das Schwimmerbecken nicht nutzen.', correctKey: 'richtig', explanationDe: 'Von 17 bis 18:30 Uhr ist es für das Vereinstraining reserviert.' },
          { number: 58, statement: 'Die bestellte Salbe kann noch bis Samstagmittag abgeholt werden.', correctKey: 'richtig', explanationDe: 'Sie liegt bis Samstag um 13 Uhr bereit.' },
          { number: 59, statement: 'Das Fußballspiel fällt wegen des Regens komplett aus.', correctKey: 'falsch', explanationDe: 'Es wird in die Sporthalle verlegt.' },
          { number: 60, statement: 'Die ausgefallene Yogastunde wird zu einem späteren Zeitpunkt nachgeholt.', correctKey: 'richtig', explanationDe: 'Sie wird am Monatsende kostenlos nachgeholt.' },
        ],
      },
    },
    schreiben: {
      instructionDe: 'Antworten Sie auf die E-Mail Ihres Freundes Tobias zu allen vier Punkten (mind. 100 Wörter).',
      title: 'Gemeinsamer Sportkurs & gesunder Alltag',
      incomingSender: 'Tobias <tobias.k@web.de>',
      incomingText:
        'Hallo!\n\nich merke in letzter Zeit, dass ich mich viel zu wenig bewege und abends oft müde bin. Ich würde gern ab nächstem Monat regelmäßig Sport machen – vielleicht schwimmen oder in einen Fitnesskurs gehen. Hast du Lust, zusammen mit mir anzufangen? Was machst du eigentlich, um fit zu bleiben? Schreib mir gern, welche Tage dir passen!\n\nViele Grüße\nTobias',
      leitpunkte: [
        'Reagieren Sie auf Tobias’ Idee und sagen Sie, ob Sie mitmachen möchten.',
        'Berichten Sie, welchen Sport Sie selbst gern machen oder ausprobieren möchten.',
        'Geben Sie einen Tipp für mehr Bewegung oder gesunde Ernährung im Alltag.',
        'Schlagen Sie einen konkreten Tag und eine Uhrzeit für das erste Treffen vor.',
      ],
      minWords: 100,
      redemittel: [
        'Deine Idee finde ich großartig, ich mache sehr gern mit!',
        'Mir geht es ähnlich, deshalb ...',
        'Im Alltag hilft es mir besonders, ...',
        'Wollen wir uns am ... um ... Uhr treffen?',
      ],
      modelSolution:
        'Lieber Tobias,\n\nvielen Dank für deine E-Mail! Deine Idee finde ich wirklich super und ich mache sehr gern mit. Mir geht es ähnlich wie dir: Nach einem langen Tag am Schreibtisch bin ich oft erschöpft, aber zu zweit fällt es viel leichter, sich zu motivieren.\n\nAm liebsten würde ich gemeinsam schwimmen gehen, weil das sehr gut für den Rücken ist und viel Spaß macht. Falls du lieber einen Rückenkurs im Verein testen möchtest, bin ich dafür aber auch offen.\n\nEin kleiner Tipp, der mir im Alltag sehr hilft: Ich steige auf dem Heimweg immer zwei Haltestellen früher aus und gehe den Rest zu Fuß. Außerdem trinke ich jetzt deutlich mehr Wasser statt Kaffee.\n\nWie passt dir nächsten Dienstag um 18:30 Uhr vor dem Hallenbad am Stadtpark? Gib mir kurz Bescheid, ob das klappt!\n\nViele Grüße\n[Name]',
    },
    sprechen: {
      teil1: {
        title: 'Teil 1: Kontaktaufnahme (~3 Min.)',
        instructionDe: 'Sprechen Sie kurz über sich, Ihren Alltag, Sport und Lieblingsgerichte.',
        prompts: ['Name & Wohnort', 'Tagesablauf', 'Sport & Bewegung', 'Lieblingsessen', 'Wochenende'],
        redemittel: ['In meiner Freizeit bewege ich mich gern ...', 'Ich koche am liebsten ...', 'Machst du regelmäßig Sport?'],
        sampleDialogue: [
          { speaker: 'Teilnehmer A', text: 'Hallo! Ich heiße Nadia, bin 28 Jahre alt und wohne in Hamburg. In meiner Freizeit gehe ich gern spazieren und koche mediterrane Gerichte.' },
          { speaker: 'Teilnehmer B', text: 'Das klingt lecker! Ich bin Victor und fahre jeden Tag mit dem Fahrrad zur Arbeit. Kochst du jeden Tag frisch?' },
        ],
      },
      teil2: {
        title: 'Teil 2: Über ein Thema sprechen (~6 Min.)',
        instructionDe: 'Diskutieren Sie das Thema „Fast Food oder selbst kochen?“',
        topicTitle: 'Gesunde Ernährung trotz wenig Zeit',
        impulseStatement: '„Nach neun Stunden Arbeit habe ich oft keine Kraft mehr zum Kochen, also bestelle ich Pizza.“ (Dennis, 31)',
        partnerQuestions: ['Kochen Sie selbst oder essen Sie oft auswärts?', 'Was ist ein typisches gesundes Gericht aus Ihrer Heimat?', 'Wie kann man schnell und trotzdem gesund kochen?'],
        redemittel: ['Ich kann Dennis gut verstehen, allerdings ...', 'Bei uns zu Hause legen wir Wert auf ...', 'Ein schnelles und gesundes Gericht ist ...'],
        sampleAnswer:
          'Dennis sagt, dass er nach einem langen Arbeitstag lieber Essen bestellt statt selbst zu kochen. Ich verstehe das gut, weil man abends wirklich müde ist. Trotzdem finde ich, dass man auch in zwanzig Minuten etwas Gesundes zubereiten kann, zum Beispiel Gemüsepfanne mit Reis oder einen Salat mit Ei und Vollkornbrot. In meiner Familie kochen wir meistens abends frisch, weil es günstiger ist und man genau weiß, was im Essen steckt.',
      },
      teil3: {
        title: 'Teil 3: Gemeinsam etwas planen (~6 Min.)',
        instructionDe: 'Ihre Deutschklasse möchte am Wochenende eine gemeinsame Fahrradtour mit Picknick organisieren.',
        scenario: 'Wochenend-Fahrradtour mit Picknick und Schlechtwetter-Alternative für die ganze Deutschklasse planen.',
        planningPoints: ['Route und Treffpunkt', 'Datum und Uhrzeit', 'Essen und Getränke für das Picknick', 'Plan B bei Regen'],
        redemittel: ['Wohin könnten wir fahren?', 'Was nehmen wir zum Picknick mit?', 'Und was machen wir, falls es regnet?'],
        sampleDialogue: [
          { speaker: 'Teilnehmer A', text: 'Wir planen die Fahrradtour für unseren Kurs. Sollen wir am Sonntag um 10 Uhr am Fluss entlang zum See fahren?' },
          { speaker: 'Teilnehmer B', text: 'Super, die Strecke ist flach und für alle leicht zu schaffen! Ich bringe belegte Brötchen und Äpfel mit. Falls es regnet, treffen wir uns einfach im Café am Markt.' },
        ],
      },
    },
  },
];
