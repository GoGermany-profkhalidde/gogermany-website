import { TelcSimExamSet } from '../../types/telcSimulator';

export const TELC_B2_MODEL_TEST_4: TelcSimExamSet = {
  id: 'telc-b2-modelltest-4',
  title: 'telc Deutsch B2 – Modelltest 4 (Komplett)',
  subtitle:
    'Komplette Prüfungssimulation: Lebenslanges Lernen, digitale Medizin, Verbraucheralltag, 12 Info-Texte A–L, Sprachbausteine (Teile 1–2) & Schriftlicher Ausdruck inkl. Musterlösungen',
  level: 'B2',
  durationMinutes: 90,
  isBuiltIn: true,
  lv1: {
    instruction:
      'Lesen Sie zuerst die zehn Überschriften. Lesen Sie dann die fünf Texte und entscheiden Sie, welcher Text (1–5) am besten zu welcher Überschrift (A–J) passt. Sie dürfen jede Überschrift nur einmal verwenden.',
    headings: [
      {
        letter: 'A',
        text: 'Berufliche Weiterbildung sichert Fachkräften langfristig bessere Karrierechancen',
      },
      {
        letter: 'B',
        text: 'Warum gedruckte Tageszeitungen bei Jugendlichen wieder beliebter werden',
      },
      {
        letter: 'C',
        text: 'Reparatur-Cafés helfen Verbrauchern, Geld zu sparen und Elektroschrott zu vermeiden',
      },
      {
        letter: 'D',
        text: 'Telemedizin erleichtert die ärztliche Versorgung besonders in ländlichen Regionen',
      },
      {
        letter: 'E',
        text: 'Immer mehr Bibliotheken schließen wegen sinkender Besucherzahlen',
      },
      {
        letter: 'F',
        text: 'Gemeinsames Lernen in Bibliotheken erlebt durch moderne Arbeitsräume neuen Aufschwung',
      },
      {
        letter: 'G',
        text: 'Warum viele Handwerksbetriebe ihre Öffnungszeiten am Wochenende ausweiten',
      },
      {
        letter: 'H',
        text: 'Auslandssemester fördern nicht nur Sprachkenntnisse, sondern auch Selbstständigkeit',
      },
      {
        letter: 'I',
        text: 'Wie Patienten künftig vollständig ohne Hausarzt behandelt werden sollen',
      },
      {
        letter: 'J',
        text: 'Elektrogeräte müssen künftig kostenlos beim Hersteller abgegeben werden',
      },
    ],
    texts: [
      {
        id: 1,
        text: 'In vielen Dörfern und Kleinstädten müssen Patientinnen und Patienten weite Wege in Kauf nehmen, um eine Facharztpraxis zu erreichen. Durch Videosprechstunden und digitale Gesundheitsplattformen lassen sich Befunde heute jedoch rasch besprechen und Folgerezepte unkompliziert ausstellen. Ärztinnen betonen, dass digitale Angebote den persönlichen Besuch zwar nicht komplett ersetzen, aber gerade auf dem Land wertvolle Zeit sparen.',
        correctHeading: 'D',
        explanation:
          'Text 1 behandelt Videosprechstunden und digitale Angebote zur besseren ärztlichen Versorgung auf dem Land – genau Überschrift D.',
      },
      {
        id: 2,
        text: 'Wenn der Toaster nicht mehr heizt oder die Kaffeemaschine streikt, landen viele Geräte vorschnell im Müll. In ehrenamtlich organisierten Werkstätten reparieren erfahrene Techniker gemeinsam mit den Besitzern defekte Alltagsgegenstände gegen eine kleine Spende. So verlängert sich die Lebensdauer der Produkte, Haushalte sparen bares Geld und wertvolle Rohstoffe werden geschont.',
        correctHeading: 'C',
        explanation:
          'Ehrenamtliche Werkstätten (Reparatur-Cafés) reparieren defekte Geräte, sparen Geld und vermeiden Elektroschrott – passend zu Überschrift C.',
      },
      {
        id: 3,
        text: 'Längst sind Stadtbüchereien keine verstaubten Bücherspeicher mehr. Moderne Einrichtungen bieten ruhige Lernkabinen, schnelles WLAN, Gruppenräume und lange Öffnungszeiten bis in den Abend. Besonders Studierende, Berufstätige und Sprachlernende nutzen diese kostenlosen Orte täglich, um konzentriert zu arbeiten oder sich in Lerngruppen auszutauschen.',
        correctHeading: 'F',
        explanation:
          'Moderne Bibliotheken gewinnen durch Lernkabinen, WLAN und Gruppenräume neue Attraktivität für gemeinsames Lernen – exakt Überschrift F.',
      },
      {
        id: 4,
        text: 'Technologien und Anforderungen im Berufsleben verändern sich heute deutlich schneller als noch vor zwanzig Jahren. Wer regelmäßig an Fachseminaren teilnimmt oder zusätzliche Zertifikate erwirbt, bleibt für Arbeitgeber attraktiv und übernimmt häufiger anspruchsvolle Aufgaben. Viele Unternehmen unterstützen ihre Mitarbeitenden deshalb mit Bildungsurlaub oder übernehmen einen Teil der Kursgebühren.',
        correctHeading: 'A',
        explanation:
          'Regelmäßige Fachseminare und Zertifikate verbessern die berufliche Perspektive – genau Überschrift A.',
      },
      {
        id: 5,
        text: 'Wer während des Studiums ein oder zwei Semester an einer Partneruniversität im Ausland verbringt, kehrt meist mit weit mehr als nur besseren Fremdsprachenkenntnissen zurück. Das Zurechtfinden in einem neuen Alltag, der Umgang mit anderen Lernkulturen und das Knüpfen internationaler Kontakte stärken das Selbstvertrauen und die Problemlösungskompetenz nachhaltig.',
        correctHeading: 'H',
        explanation:
          'Ein Auslandssemester verbessert neben der Sprache auch Selbstvertrauen und Eigenständigkeit – passend zu Überschrift H.',
      },
    ],
  },
  lv2: {
    instruction:
      'Lesen Sie den folgenden Text und entscheiden Sie, welche Lösung (a, b oder c) jeweils richtig ist.',
    title: 'Die Vier-Tage-Woche im Praxistest: Was Unternehmen und Beschäftigte berichten',
    subtitle: 'Erfahrungen aus Pilotprojekten zu Produktivität, Gesundheit und Arbeitsorganisation',
    paragraphs: [
      'In zahlreichen europäischen Ländern haben Unternehmen in den vergangenen zwei Jahren getestet, wie sich eine Verkürzung der Arbeitszeit auf vier Tage pro Woche bei vollem Gehalt auswirkt. Die Befürchtung vieler Arbeitgeber, dass Projekte liegen bleiben oder die Umsätze einbrechen könnten, hat sich in den meisten Pilotbetrieben nicht bestätigt. Im Gegenteil: Viele Teams berichteten, dass Besprechungen deutlich kürzer und zielgerichteter durchgeführt wurden und überflüssige Routineaufgaben konsequent gestrichen wurden.',
      'Auch für die Beschäftigten zeigten die Studien spürbare Vorteile. Die Zahl der Krankmeldungen ging in vielen teilnehmenden Betrieben zurück, weil der zusätzliche freie Tag für Erholung, Arzttermine oder familiäre Verpflichtungen genutzt werden konnte. Gleichzeitig warnen Arbeitsforscher davor, das Modell pauschal für jede Branche zu empfehlen. In Bereichen mit festen Öffnungszeiten oder Schichtbetrieb – etwa in Krankenhäusern, im Einzelhandel oder in der Kinderbetreuung – lässt sich eine Arbeitszeitverkürzung nur umsetzen, wenn gleichzeitig zusätzliches Personal eingestellt wird.',
    ],
    questions: [
      {
        id: 6,
        numberLabel: '6',
        question: 'Was ergaben die meisten Pilotprojekte zur Vier-Tage-Woche aus Sicht der Unternehmen?',
        options: {
          a: 'Die Umsätze sind in fast allen Betrieben stark zurückgegangen.',
          b: 'Viele Teams arbeiteten strukturierter und reduzierten unnötige Besprechungen.',
          c: 'Die Gehälter der Mitarbeiter mussten um zwanzig Prozent gekürzt werden.',
        },
        correctOption: 'b',
        explanation:
          'Im ersten Absatz heißt es, dass Besprechungen kürzer und zielgerichteter wurden und überflüssige Routineaufgaben gestrichen wurden.',
      },
      {
        id: 7,
        numberLabel: '7',
        question: 'Welche positive Folge zeigte sich bei den Beschäftigten während der Testphase?',
        options: {
          a: 'Es gab in vielen Firmen weniger krankheitsbedingte Ausfälle.',
          b: 'Alle Mitarbeiter erhielten automatisch einen längeren Jahresurlaub.',
          c: 'Niemand musste mehr am Computer arbeiten.',
        },
        correctOption: 'a',
        explanation:
          'Laut Text ging die Zahl der Krankmeldungen zurück, da der freie Tag für Erholung und private Termine genutzt werden konnte.',
      },
      {
        id: 8,
        numberLabel: '8',
        question: 'Wie schätzen Arbeitsforscher die Übertragbarkeit des Modells auf alle Berufe ein?',
        options: {
          a: 'Sie halten die Vier-Tage-Woche in jeder Branche sofort für problemlos machbar.',
          b: 'Sie raten dazu, die besonderen Bedingungen einzelner Branchen zu berücksichtigen.',
          c: 'Sie lehnen das Modell für Büroberufe grundsätzlich ab.',
        },
        correctOption: 'b',
        explanation:
          'Arbeitsforscher warnen davor, „das Modell pauschal für jede Branche zu empfehlen“.',
      },
      {
        id: 9,
        numberLabel: '9',
        question: 'Welche Voraussetzung nennen Experten für Branchen mit Schichtbetrieb?',
        options: {
          a: 'Krankenhäuser müssten am Wochenende komplett geschlossen werden.',
          b: 'Die täglichen Schichten müssten ohne Pause verlängert werden.',
          c: 'Es müssten weitere Arbeitskräfte eingestellt werden.',
        },
        correctOption: 'c',
        explanation:
          'Im Schichtbetrieb lässt sich die Verkürzung laut Text nur umsetzen, „wenn gleichzeitig zusätzliches Personal eingestellt wird“.',
      },
      {
        id: 10,
        numberLabel: '10',
        question: 'Welche Grundhaltung vermittelt der gesamte Artikel?',
        options: {
          a: 'Eine ausgewogene Bewertung mit positiven Erfahrungen und realistischen Grenzen.',
          b: 'Eine rein kritische Ablehnung moderner Arbeitszeitmodelle.',
          c: 'Eine Werbeanzeige für eine bestimmte Unternehmensberatung.',
        },
        correctOption: 'a',
        explanation:
          'Der Artikel stellt sowohl die Erfolge in Pilotprojekten als auch die praktischen Grenzen in bestimmten Branchen sachlich dar.',
      },
    ],
  },
  lv3: {
    instruction:
      'Lesen Sie zuerst die zehn Situationen (11–20) und dann die zwölf Info-Texte (A–L). Welcher Info-Text passt zu welcher Situation? Sie können jeden Info-Text nur einmal verwenden. Manchmal gibt es keine Lösung. Markieren Sie dann X.',
    ads: [
      {
        letter: 'A',
        title: 'Bewerbungs-Check der Stadtbibliothek',
        content:
          'Jeden Mittwoch von 16:00 bis 18:30 Uhr prüfen erfahrene Personalberater kostenlos Ihren Lebenslauf und Ihr Anschreiben. Keine Voranmeldung nötig.',
      },
      {
        letter: 'B',
        title: 'Elektro-Treff Reparieren statt Wegwerfen',
        content:
          'Bringen Sie kaputte Küchengeräte, Lampen oder Radios am ersten Samstag im Monat ins Bürgerhaus Süd. Unsere freiwilligen Techniker helfen kostenlos bei der Reparatur.',
      },
      {
        letter: 'C',
        title: 'Schwimmclub Welle e. V.',
        content:
          'Leistungstraining für jugendliche Wettkampfschwimmer dienstags und donnerstags um 17 Uhr im Sportbad Ost.',
      },
      {
        letter: 'D',
        title: 'Umzugshilfe Studenten-Team',
        content:
          'Kräftige Studierende helfen zuverlässig beim Möbeltragen, Einpacken und Transporterfahren – flexibel buchbar auch am Wochenende zu fairen Stundenpreisen.',
      },
      {
        letter: 'E',
        title: 'VHS Intensivkurs Excel für den Beruf',
        content:
          'Lernen Sie Tabellenkalkulation, Formeln und Diagramme sicher anzuwenden! Zwei Abende pro Woche (Montag und Mittwoch, 18:30–20:45 Uhr). Teilnahmezertifikat inklusive.',
      },
      {
        letter: 'F',
        title: 'Kinder-Ferienbetreuung Bauernhof Sonnental',
        content:
          'In den Herbstferien erleben Kinder von 6 bis 11 Jahren Tiere, Gartenarbeit und Lagerfeuer. Ganztägige Betreuung von 8:00 bis 16:30 Uhr inklusive Mittagessen.',
      },
      {
        letter: 'G',
        title: 'Deutsch-Konversationsclub B2/C1',
        content:
          'Sie möchten flüssiger sprechen und Ihren Wortschatz erweitern? Jeden Freitag um 18 Uhr diskutieren wir aktuelle Themen in kleiner Runde im Kulturzentrum Mitte.',
      },
      {
        letter: 'H',
        title: 'Praxis für Physiotherapie Aktiv',
        content:
          'Rückenschule und gezielte Krankengymnastik nach ärztlicher Verordnung. Termine montags bis freitags von 7:30 bis 19:00 Uhr.',
      },
      {
        letter: 'I',
        title: 'Wohnungsberatung Mieterbund',
        content:
          'Fragen zur Nebenkostenabrechnung oder zu Mieterhöhungen? Unsere Rechtsberater prüfen Ihre Dokumente jeden Dienstagvormittag nach Terminvereinbarung.',
      },
      {
        letter: 'J',
        title: 'Fahrradverleih Flussradler',
        content:
          'Moderne E-Bikes und Tourenräder für Tagesausflüge entlang des Flussradwegs. Kinderanhänger und Helme kostenlos zubuchbar.',
      },
      {
        letter: 'K',
        title: 'Theatergruppe Bühnenlicht sucht Verstärkung',
        content:
          'Wir suchen spielfreudige Laienschauspielerinnen und -schauspieler für unser neues Winterstück. Proben jeden Montagabend.',
      },
      {
        letter: 'L',
        title: 'Secondhand-Kaufhaus Fundgrube',
        content:
          'Gut erhaltene Kleidung, Bücher und Geschirr zu kleinen Preisen. Geöffnet Montag bis Samstag von 10 bis 18 Uhr.',
      },
    ],
    situations: [
      {
        id: 11,
        numberLabel: '11',
        situation:
          'Eine Freundin möchte vor einer Bewerbung ihren Lebenslauf kostenlos von Fachleuten prüfen lassen.',
        correctAd: 'A',
        explanation:
          'Anzeige A („Bewerbungs-Check der Stadtbibliothek“) bietet jeden Mittwoch eine kostenlose Prüfung von Lebenslauf und Anschreiben durch Personalberater.',
      },
      {
        id: 12,
        numberLabel: '12',
        situation:
          'Ihr Bruder zieht nächsten Samstag in eine neue Wohnung und sucht bezahlbare Helfer zum Möbeltragen.',
        correctAd: 'D',
        explanation:
          'Anzeige D („Umzugshilfe Studenten-Team“) bietet zuverlässige Möbelträger auch am Wochenende zu fairen Stundenpreisen.',
      },
      {
        id: 13,
        numberLabel: '13',
        situation:
          'Eine Kollegin hat Zweifel an ihrer hohen Nebenkostenabrechnung und sucht fachliche Beratung.',
        correctAd: 'I',
        explanation:
          'Anzeige I („Wohnungsberatung Mieterbund“) prüft Nebenkostenabrechnungen und Fragen zu Mieterhöhungen.',
      },
      {
        id: 14,
        numberLabel: '14',
        situation:
          'Sie möchten abends nach der Arbeit lernen, professionell mit Excel-Tabellen und Formeln zu arbeiten.',
        correctAd: 'E',
        explanation:
          'Anzeige E („VHS Intensivkurs Excel für den Beruf“) findet abends (18:30–20:45 Uhr) statt und behandelt Formeln und Tabellenkalkulation.',
      },
      {
        id: 15,
        numberLabel: '15',
        situation:
          'Ein Bekannter sucht einen kostenlosen Gitarrenkurs für Anfänger am Sonntagvormittag.',
        correctAd: 'X',
        explanation:
          'Keiner der Info-Texte A–L bietet einen Gitarrenkurs an – daher ist X richtig.',
      },
      {
        id: 16,
        numberLabel: '16',
        situation:
          'Ihre Kaffeemaschine funktioniert nicht mehr und Sie möchten sie gemeinsam mit Helfern reparieren.',
        correctAd: 'B',
        explanation:
          'Anzeige B („Elektro-Treff Reparieren statt Wegwerfen“) hilft kostenlos bei der Reparatur defekter Küchengeräte.',
      },
      {
        id: 17,
        numberLabel: '17',
        situation:
          'Sie suchen für Ihre neunjährige Tochter eine ganztägige Betreuung in den Herbstferien.',
        correctAd: 'F',
        explanation:
          'Anzeige F („Bauernhof Sonnental“) bietet in den Herbstferien Ganztagesbetreuung (8:00–16:30 Uhr) für Kinder von 6 bis 11 Jahren.',
      },
      {
        id: 18,
        numberLabel: '18',
        situation:
          'Ein Freund auf Niveau B2 möchte einmal pro Woche abends freies Sprechen auf Deutsch trainieren.',
        correctAd: 'G',
        explanation:
          'Anzeige G („Deutsch-Konversationsclub B2/C1“) trifft sich jeden Freitag um 18 Uhr zum freien Diskutieren.',
      },
      {
        id: 19,
        numberLabel: '19',
        situation:
          'Eine Bekannte möchte am Wochenende mit ihrer Familie E-Bikes inklusive Kinderanhänger ausleihen.',
        correctAd: 'J',
        explanation:
          'Anzeige J („Fahrradverleih Flussradler“) verleiht E-Bikes mit kostenlos zubuchbarem Kinderanhänger.',
      },
      {
        id: 20,
        numberLabel: '20',
        situation:
          'Ein Kollege spielt gerne Theater in seiner Freizeit und sucht eine Amateur-Gruppe.',
        correctAd: 'K',
        explanation:
          'Anzeige K („Theatergruppe Bühnenlicht“) sucht Laienschauspielerinnen und -schauspieler für ein neues Theaterstück.',
      },
    ],
  },
  sb1: {
    instruction:
      'Lesen Sie den folgenden Text und entscheiden Sie, welches Wort (a, b oder c) in die jeweilige Lücke (21–30) passt.',
    title: 'Bewerbung um ein Stipendium für den Masterstudiengang',
    textTemplate: `Sehr geehrte Mitglieder der Auswahlkommission,

mit großem Interesse bewerbe ich mich um das diesjährige Begabtenstipendium Ihrer Stiftung. Bereits während meines Bachelorstudiums der Informatik habe ich mich intensiv {{1}} dem Thema nachhaltige Energieversorgung beschäftigt.

Besonders fasziniert mich die Frage, {{2}} moderne Softwarelösungen dazu beitragen können, den Stromverbrauch in öffentlichen Gebäuden spürbar zu senken. Aus diesem Grund habe ich im vergangenen Jahr ein freiwilliges Praktikum bei einem Forschungsinstitut absolviert, {{3}} ich wertvolle Praxiserfahrung sammeln konnte.

Neben meinen fachlichen Leistungen lege ich großen Wert {{4}} soziales Engagement. Seit zwei Jahren unterstütze ich ehrenamtlich internationale Studienanfänger dabei, sich an der Universität {{5}}. Diese Aufgabe macht mir viel Freude, {{6}} sie mir zeigt, wie wichtig gegenseitige Hilfe im Studienalltag ist.

Das Stipendium würde es mir ermöglichen, mich vollständig auf mein Masterstudium zu konzentrieren, {{7}} nebenbei mehrere Nebenjobs annehmen zu müssen. Alle erforderlichen Nachweise, {{8}} mein aktuelles Zeugnis und zwei Empfehlungsschreiben, habe ich dieser Bewerbung beigefügt.

Über eine Einladung zu einem persönlichen Auswahlgespräch {{9}} ich mich sehr freuen.

Mit freundlichen Grüßen
{{10}}
Tarik El Idrissi`,
    gaps: [
      {
        id: 1,
        numberLabel: '21',
        options: { a: 'mit', b: 'über', c: 'an' },
        correctOption: 'a',
        explanation: 'Feste Verb-Präposition-Verbindung: „sich beschäftigen mit + Dativ“.',
      },
      {
        id: 2,
        numberLabel: '22',
        options: { a: 'wie', b: 'als', c: 'obwohl' },
        correctOption: 'a',
        explanation: 'Indirekter Fragesatz nach der Art und Weise („die Frage, wie …“).',
      },
      {
        id: 3,
        numberLabel: '23',
        options: { a: 'wohin', b: 'bei dem', c: 'während' },
        correctOption: 'b',
        explanation: 'Relativsatz zu „ein Praktikum“ (Neutrum) mit Präposition „bei“ + Dativ → „bei dem“.',
      },
      {
        id: 4,
        numberLabel: '24',
        options: { a: 'auf', b: 'für', c: 'über' },
        correctOption: 'a',
        explanation: 'Feste Wendung: „großen Wert legen auf + Akkusativ“.',
      },
      {
        id: 5,
        numberLabel: '25',
        options: { a: 'orientieren', b: 'zu orientieren', c: 'orientiert' },
        correctOption: 'b',
        explanation: 'Nach „unterstützen dabei“ folgt der Infinitiv mit „zu“ → „sich zu orientieren“.',
      },
      {
        id: 6,
        numberLabel: '26',
        options: { a: 'trotzdem', b: 'weil', c: 'damit' },
        correctOption: 'b',
        explanation: 'Begründung mit Verb am Satzende („zeigt“) verlangt die Kausalkonjunktion „weil“.',
      },
      {
        id: 7,
        numberLabel: '27',
        options: { a: 'ohne', b: 'statt', c: 'trotz' },
        correctOption: 'a',
        explanation: 'Konstruktion „ohne … zu + Infinitiv“ drückt aus, dass etwas nicht nötig ist.',
      },
      {
        id: 8,
        numberLabel: '28',
        options: { a: 'einschließlich', b: 'darunter', c: 'außerdem' },
        correctOption: 'b',
        explanation: '„darunter“ hebt konkrete Beispiele innerhalb einer genannten Gruppe („Alle Nachweise“) hervor.',
      },
      {
        id: 9,
        numberLabel: '29',
        options: { a: 'werde', b: 'würde', c: 'wäre' },
        correctOption: 'b',
        explanation: 'Höflicher Konjunktiv II am Ende einer Bewerbung: „würde ich mich sehr freuen“.',
      },
      {
        id: 10,
        numberLabel: '30',
        options: { a: 'Ihr', b: 'Ihre', c: 'Hochachtungsvoll' },
        correctOption: 'a',
        explanation: 'Vor dem männlichen Namen Tarik steht im formellen Abschluss „Ihr“ (oder ohne Doppelgruß; hier passend „Ihr“).',
      },
    ],
  },
  sb2: {
    instruction:
      'Lesen Sie den folgenden Text und entscheiden Sie, welches Wort aus dem Wortkasten (a–o) in die jeweilige Lücke (31–40) passt. Sie können jedes Wort nur einmal verwenden. Nicht alle Wörter passen in den Text.',
    title: 'Mitteilung der Hausverwaltung: Modernisierung der Heizungsanlage',
    textTemplate: `Liebe Bewohnerinnen und Bewohner,

wie bereits in der letzten Eigentümerversammlung angekündigt, beginnt am kommenden Montag die umfassende {{1}} unserer zentralen Heizungsanlage. Ziel dieser Maßnahme ist es, den Energieverbrauch des gesamten Gebäudes spürbar zu senken und die {{2}} langfristig stabil zu halten.

Die ausführende Fachfirma wird während der gesamten {{3}} von insgesamt zehn Werktagen jeweils zwischen 8:00 und 17:00 Uhr im Keller arbeiten. In dieser Zeit kann es tagsüber zu kurzzeitigen {{4}} bei der Warmwasserversorgung kommen. Für die entstehenden {{5}} bitten wir Sie bereits im Voraus um Verständnis.

Damit die Techniker alle Heizkörper in den Wohnungen überprüfen können, benötigen sie am Donnerstag einen freien {{6}} zu Ihren Räumen. Sollten Sie an diesem Tag verhindert sein, bitten wir um eine rechtzeitige {{7}} an unser Büro, damit wir einen individuellen {{8}} mit Ihnen vereinbaren können.

Nach dem erfolgreichen {{9}} der Arbeiten erhalten alle Haushalte eine übersichtliche Anleitung zur optimalen Einstellung der neuen Thermostate. Bei weiteren {{10}} stehen wir Ihnen telefonisch jederzeit gerne zur Verfügung.

Ihre Hausverwaltung Nord`,
    wordBank: [
      { letter: 'a', word: 'Abschluss' },
      { letter: 'b', word: 'Anmeldung' },
      { letter: 'c', word: 'Dauer' },
      { letter: 'd', word: 'Ersatztermin' },
      { letter: 'e', word: 'Fragen' },
      { letter: 'f', word: 'Kosten' },
      { letter: 'g', word: 'Lieferung' },
      { letter: 'h', word: 'Modernisierung' },
      { letter: 'i', word: 'Nachricht' },
      { letter: 'j', word: 'Prüfung' },
      { letter: 'k', word: 'Rückmeldung' },
      { letter: 'l', word: 'Störungen' },
      { letter: 'm', word: 'Unannehmlichkeiten' },
      { letter: 'n', word: 'Wartung' },
      { letter: 'o', word: 'Zugang' },
    ],
    gaps: [
      {
        id: 1,
        numberLabel: '31',
        correctLetter: 'h',
        explanation: 'Bezug zum Titel: „die umfassende Modernisierung unserer zentralen Heizungsanlage“.',
      },
      {
        id: 2,
        numberLabel: '32',
        correctLetter: 'f',
        explanation: 'Plural „die … langfristig stabil halten“ im Energiekontext → „Kosten“.',
      },
      {
        id: 3,
        numberLabel: '33',
        correctLetter: 'c',
        explanation: 'Zeitraum „während der gesamten Dauer von insgesamt zehn Werktagen“.',
      },
      {
        id: 4,
        numberLabel: '34',
        correctLetter: 'l',
        explanation: 'Dativ Plural bei technischen Ausfällen: „zu kurzzeitigen Störungen“.',
      },
      {
        id: 5,
        numberLabel: '35',
        correctLetter: 'm',
        explanation: 'Standardformel in offiziellen Mitteilungen: „Für die entstehenden Unannehmlichkeiten bitten wir um Verständnis“.',
      },
      {
        id: 6,
        numberLabel: '36',
        correctLetter: 'o',
        explanation: 'Maskulin Akkusativ mit Präposition „zu“: „einen freien Zugang zu Ihren Räumen“.',
      },
      {
        id: 7,
        numberLabel: '37',
        correctLetter: 'k',
        explanation: 'Feminin Akkusativ im Schriftverkehr: „um eine rechtzeitige Rückmeldung bitten“.',
      },
      {
        id: 8,
        numberLabel: '38',
        correctLetter: 'd',
        explanation: 'Wenn man am regulären Tag verhindert ist, vereinbart man einen „individuellen Ersatztermin“.',
      },
      {
        id: 9,
        numberLabel: '39',
        correctLetter: 'a',
        explanation: 'Maskulin Dativ: „Nach dem erfolgreichen Abschluss der Arbeiten“.',
      },
      {
        id: 10,
        numberLabel: '40',
        correctLetter: 'e',
        explanation: 'Feste Schlussformel: „Bei weiteren Fragen stehen wir Ihnen jederzeit gerne zur Verfügung“.',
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
        title: 'Beschwerde über eine verspätete Möbellieferung',
        situation:
          'Sie haben vor sechs Wochen bei einem Online-Möbelhaus einen Schreibtisch und ein Bücherregal für Ihr Arbeitszimmer bestellt. Die Lieferung verzögerte sich stark und ein Teil kam beschädigt an.',
        sourceText:
          'Online-Shop „WohnWelt24“: „Lieferzeit 7–10 Werktage · Kostenlose Lieferung bis in die Wohnung · 100 % Qualitätsgarantie.“ — Realität: Lieferung erst nach fünf Wochen, der Fahrer stellte die Pakete nur im Hausflur ab und die Tischplatte hatte einen tiefen Kratzer.',
        bulletPoints: [
          'Nennen Sie Ihre Bestellnummer und den Grund Ihrer Beschwerde.',
          'Schildern Sie die konkreten Probleme bei Lieferzeit, Zustellung und Qualität.',
          'Erklären Sie, welche Folgen dies für Ihren Alltag im Homeoffice hat.',
          'Nennen Sie Ihre Forderung (Ersatz oder Preisnachlass) mit einer klaren Frist.',
        ],
        targetWordsMin: 150,
        targetWordsMax: 220,
        sampleSolution: `Betreff: Beschwerde über verspätete und beschädigte Lieferung – Bestellnummer WW-55419

Sehr geehrte Damen und Herren,

am 4. September habe ich in Ihrem Online-Shop „WohnWelt24“ unter der Bestellnummer WW-55419 einen Schreibtisch sowie ein Bücherregal bestellt und den Rechnungsbetrag von 680 Euro sofort beglichen. Leider sehe ich mich heute gezwungen, mich schriftlich bei Ihnen zu beschweren, da die Abwicklung meiner Bestellung in mehreren Punkten völlig inakzeptabel war.

Auf Ihrer Website garantieren Sie eine Lieferzeit von sieben bis zehn Werktagen inklusive Zustellung bis in die Wohnung. Tatsächlich traf die Ware erst nach fünf Wochen bei mir ein, ohne dass ich zuvor über die Verzögerung informiert wurde. Zudem weigerte sich der Spediteur, die schweren Pakete in die zweite Etage zu tragen, sodass ich sie selbst hinauftransportieren musste. Beim Auspacken stellte ich schließlich fest, dass die Tischplatte einen langen, tiefen Kratzer aufweist.

Da ich drei Tage pro Woche im Homeoffice arbeite, war ich dringend auf einen funktionierenden Arbeitsplatz angewiesen und musste wochenlang provisorisch am Küchentisch arbeiten.

Ich fordere Sie daher auf, mir bis zum kommenden Donnerstag entweder kostenlos eine unbeschädigte Ersatz-Tischplatte zu liefern oder mir einen Preisnachlass von 25 Prozent zu erstatten. Sollte ich bis dahin keine verbindliche Antwort erhalten, werde ich vom Kaufvertrag zurücktreten.

Mit freundlichen Grüßen
Samir Oukili`,
      },
      {
        id: 'B',
        category: 'Bitte um Information (Thema 2)',
        title: 'Anfrage zu einem beruflichen Sprachkurs Deutsch für den Beruf (B2/C1)',
        situation:
          'Sie haben bereits gute Deutschkenntnisse und möchten einen berufsbezogenen Kurs besuchen, der speziell auf Vorstellungsgespräche und geschäftliche Korrespondenz vorbereitet.',
        sourceText:
          'Institut „Sprache & Karriere“: „Berufssprachkurs Deutsch B2/C1 · 12 Wochen · Kleingruppen · Trainings für Bewerbung, Präsentation und Telefonate · Einstufungstest vor Kursbeginn.“',
        bulletPoints: [
          'Beschreiben Sie kurz Ihre aktuellen Deutschkenntnisse und Ihr berufliches Ziel.',
          'Fragen Sie nach den nächsten Startterminen und dem Ablauf des Einstufungstests.',
          'Erkundigen Sie sich nach der maximalen Gruppengröße und den Kursgebühren.',
          'Bitten Sie um Anmeldeunterlagen und eine rasche Rückmeldung.',
        ],
        targetWordsMin: 150,
        targetWordsMax: 220,
        sampleSolution: `Betreff: Anfrage zum Berufssprachkurs Deutsch B2/C1

Sehr geehrte Damen und Herren,

mit großem Interesse habe ich Ihr Angebot für den zwölfwöchigen Berufssprachkurs Deutsch B2/C1 entdeckt. Derzeit verfüge ich über das Sprachniveau B2 und möchte mich in den kommenden Monaten erfolgreich auf Stellen im Bereich Logistik und Einkauf bewerben. Deshalb suche ich ein gezieltes Training, das mich insbesondere in geschäftlicher Korrespondenz, Telefonaten und Bewerbungsgesprächen sicherer macht.

Bevor ich eine verbindliche Anmeldung vornehme, hätte ich noch einige organisatorische Fragen. Zunächst würde ich gerne erfahren, wann der nächste Kursdurchgang beginnt und ob die Kurse vormittags oder abends stattfinden. Da ich derzeit berufstätig bin, wäre ein Abendformat für mich besonders günstig.

Darüber hinaus möchte ich mich erkundigen, wie der angekündigte Einstufungstest abläuft und ob ich diesen online oder direkt bei Ihnen im Institut absolvieren muss. Schließlich wäre es sehr hilfreich zu wissen, wie viele Teilnehmende maximal in einer Gruppe lernen und wie hoch die gesamten Kursgebühren inklusive Lehrmaterialien sind.

Ich bitte Sie, mir die vollständigen Anmeldeunterlagen per E-Mail zuzusenden. Für Ihre Mühe bedanke ich mich bereits im Voraus und freue mich auf eine baldige Rückmeldung.

Mit freundlichen Grüßen
Nora Tazi`,
      },
    ],
    criteriaChecklist: [
      {
        id: 'b2m4_c1',
        label: 'Aufgabenbewältigung (alle 4 Leitpunkte)',
        description: 'Alle vier Leitpunkte wurden klar und vollständig umgesetzt.',
      },
      {
        id: 'b2m4_c2',
        label: 'Formeller Briefaufbau',
        description: 'Betreff, Anrede, gegliederte Absätze und passende Grußformel.',
      },
      {
        id: 'b2m4_c3',
        label: 'Grammatik & Orthografie',
        description: 'Korrekte Satzstellung, Zeiten, Präpositionen und Rechtschreibung.',
      },
      {
        id: 'b2m4_c4',
        label: 'Wortschatz & Kohärenz',
        description: 'Angemessener B2-Ausdruck und abwechslungsreiche Satzverbindungen.',
      },
      {
        id: 'b2m4_c5',
        label: 'Mindestens 150 Wörter',
        description: 'Textumfang erfüllt die offizielle B2-Vorgabe.',
      },
    ],
  },
};
