import { TelcSimExamSet } from '../../types/telcSimulator';

export const TELC_B2_MODEL_TEST_2: TelcSimExamSet = {
  id: 'telc-b2-modelltest-2',
  title: 'telc Deutsch B2 – Modelltest 2 (Leseverstehen & Sprachbausteine)',
  subtitle:
    'Kompletter B2-Modelltest zu Umwelt, Studium, Arbeitswelt & Reisen – inkl. LV 1–3 (Info-Texte A–L), SB 1–2 und Schriftlichem Ausdruck mit Musterlösungen',
  level: 'B2',
  durationMinutes: 90,
  isBuiltIn: true,
  lv1: {
    instruction:
      'Lesen Sie zuerst die zehn Überschriften (A–J). Lesen Sie dann die fünf Texte (1–5) und entscheiden Sie, welche Überschrift am besten zu welchem Text passt. Jede Überschrift darf nur einmal verwendet werden.',
    headings: [
      { letter: 'A', text: 'Wie digitale Stadtbibliotheken neue Zielgruppen erreichen' },
      { letter: 'B', text: 'Schlafmangel beeinträchtigt langfristig die berufliche Leistungsfähigkeit' },
      { letter: 'C', text: 'Ehrenamtliche Reparatur-Cafés gegen die Wegwerfgesellschaft' },
      { letter: 'D', text: 'Warum immer mehr junge Fachkräfte aufs Land ziehen' },
      { letter: 'E', text: 'Neue Studien warnen vor übermäßigem Kaffeekonsum im Büro' },
      { letter: 'F', text: 'Historische Buchhandlungen kämpfen um ihre Existenz' },
      { letter: 'G', text: 'Urbane Dachgärten verbessern das Stadtklima spürbar' },
      { letter: 'H', text: 'Flexible Arbeitszeiten erhöhen die Zufriedenheit in Familienbetrieben' },
      { letter: 'I', text: 'Kostenlose Fahrradkurse erleichtern die Integration in Großstädten' },
      { letter: 'J', text: 'Forschung entdeckt neuartige Stromspeicher aus Meersalz' },
    ],
    texts: [
      {
        id: 1,
        text: 'In vielen deutschen Metropolen verwandeln Umweltinitiativen ungenutzte Flachdächer von Bürogebäuden und Parkhäusern in begrünte Nutzflächen. Messungen der Technischen Universität München zeigen, dass diese Flächen im Hochsommer die Umgebungstemperatur um bis zu vier Grad senken können. Zudem speichern die Erdschichten große Mengen Regenwasser und entlasten bei Starkregen die städtische Kanalisation. Neben dem ökologischen Nutzen entstehen dort auch soziale Treffpunkte, an denen Nachbarn gemeinsam Kräuter und Gemüse anbauen.',
        correctHeading: 'G',
        explanation:
          'Text 1 beschreibt begrünte Flachdächer in Großstädten, die im Sommer Temperaturen senken und Regenwasser speichern – das entspricht genau Überschrift G.',
      },
      {
        id: 2,
        text: 'Wer heute eine moderne Universitäts- oder Stadtbibliothek betritt, findet längst nicht mehr nur klassische Regale voller gedruckter Romane. Viele kommunale Häuser bieten rund um die Uhr E-Books, Hörbücher, Sprachlern-Apps und sogar 3D-Drucker oder Lernstudios zur kostenlosen Nutzung an. Besonders Berufstätige und Studierende, die früher selten eine Bibliothek besuchten, nutzen die digitalen Ausleihangebote intensiv. Dadurch sind die Nutzerzahlen in zahlreichen Städten innerhalb von fünf Jahren um mehr als dreißig Prozent gestiegen.',
        correctHeading: 'A',
        explanation:
          'Text 2 zeigt, wie moderne Bibliotheken durch digitale Angebote (E-Books, Apps, Studios) neue Nutzergruppen wie Berufstätige und Studierende erreichen – passend zu Überschrift A.',
      },
      {
        id: 3,
        text: 'Ein defekter Toaster, ein wackeliger Stuhl oder ein Fahrrad mit kaputter Schaltung – statt diese Gegenstände sofort zu entsorgen, bringen immer mehr Bürger sie am Wochenende in ein offenes Werkstatttreffen. Dort helfen pensionierte Elektriker, Schneiderinnen und Hobbyhandwerker unentgeltlich dabei, Alltagsgegenstände gemeinsam wieder instand zu setzen. Die Organisatoren möchten nicht nur wertvolle Rohstoffe sparen, sondern auch praktisches Wissen an jüngere Generationen weitergeben.',
        correctHeading: 'C',
        explanation:
          'Im Mittelpunkt von Text 3 stehen ehrenamtliche Reparatur-Treffen gegen das Wegwerfen defekter Geräte – exakt Überschrift C.',
      },
      {
        id: 4,
        text: 'Lange Zeit galt der Umzug in große Ballungsräume als unverzichtbar für eine erfolgreiche Karriere. Durch den Ausbau des Homeoffice und schnellere Internetverbindungen kehrt sich dieser Trend jedoch spürbar um. Laut einer Umfrage des Instituts für Arbeitsmarkt- und Berufsforschung bevorzugen heute fast vierzig Prozent der hochqualifizierten Angestellten unter vierzig Jahren kleinere Gemeinden mit bezahlbarem Wohnraum und direkter Nähe zur Natur. Für viele ländliche Regionen eröffnet dies völlig neue wirtschaftliche Perspektiven.',
        correctHeading: 'D',
        explanation:
          'Text 4 erklärt, warum immer mehr junge Fachkräfte dank Homeoffice und günstigerem Wohnraum aus der Großstadt aufs Land ziehen – genau Überschrift D.',
      },
      {
        id: 5,
        text: 'Wer über Wochen hinweg weniger als sechs Stunden pro Nacht ruht, riskiert nicht nur Konzentrationsprobleme am nächsten Morgen. Arbeitsmediziner der Universität Freiburg haben in einer Langzeitstudie nachgewiesen, dass chronische Übermüdung die Fehlerquote bei komplexen Aufgaben fast verdoppelt und die Entscheidungsfähigkeit dauerhaft schwächt. Unternehmen setzen daher zunehmend auf Gesundheitsprogramme, in denen Beschäftigte lernen, digitale Erreichbarkeit am Abend konsequent zu begrenzen.',
        correctHeading: 'B',
        explanation:
          'Text 5 behandelt die langfristigen Folgen von Schlafmangel auf Fehlerquote und Leistungsfähigkeit im Beruf – exakt Überschrift B.',
      },
    ],
  },
  lv2: {
    instruction:
      'Lesen Sie den folgenden Text und lösen Sie die Aufgaben 6 bis 10. Entscheiden Sie, welche Lösung (a, b oder c) jeweils richtig ist.',
    title: 'Die Zukunft der Mobilität in europäischen Innenstädten',
    subtitle: 'Wie nachhaltige Verkehrskonzepte Umwelt, Handel und Lebensqualität verbinden',
    paragraphs: [
      'In zahlreichen europäischen Großstädten hat sich das Bild der Innenstädte innerhalb des letzten Jahrzehnts grundlegend gewandelt. Während jahrzehntelang der private Pkw im Zentrum der Verkehrsplanung stand, verfolgen Stadtplaner heute das Ziel, den öffentlichen Raum gerechter zwischen Fußgängern, Radfahrern und dem öffentlichen Nahverkehr aufzuteilen. Vorbilder wie Kopenhagen, Wien oder Paris zeigen, dass verkehrsberuhigte Zonen nicht nur die Luftqualität messbar verbessern, sondern auch den lokalen Einzelhandel beleben können.',
      'Zu Beginn stießen solche Umbauprojekte vielerorts auf heftige Kritik. Zahlreiche Geschäftsleute befürchteten, dass der Wegfall von Parkplätzen direkt vor den Schaufenstern zu deutlichen Umsatzrückgängen führen würde. Empirische Begleitstudien aus mehreren deutschen und österreichischen Städten zeichnen jedoch ein differenziertes Bild: Zwar kauften Autofahrer pro Besuch durchschnittlich etwas größere Mengen ein, doch Fußgänger und Radfahrer besuchten die Geschäfte deutlich häufiger und verweilten länger in den angrenzenden Cafés und Restaurants. Nach einer Übergangsphase von etwa einem Jahr verzeichneten die meisten Betriebe sogar leicht steigende Einnahmen.',
      'Eine entscheidende Voraussetzung für das Gelingen dieser Verkehrswende ist allerdings ein verlässlicher, bezahlbarer und eng getakteter öffentlicher Nahverkehr. Verkehrsforscher betonen, dass bloße Verbote für den Autoverkehr wenig bewirken, wenn Pendler aus dem Umland keine praktikable Alternative erhalten. Deshalb investieren viele Kommunen gleichzeitig in moderne Park-and-Ride-Anlagen am Stadtrand, in durchgehende Radschnellwege sowie in einheitliche digitale Fahrkarten, mit denen sich Bus, Bahn, Leihfahrräder und Carsharing über eine einzige App kombinieren lassen.',
      'Dennoch bleiben erhebliche Herausforderungen bestehen. Besonders Handwerksbetriebe, Lieferdienste und Menschen mit eingeschränkter Mobilität sind weiterhin auf eine direkte Zufahrt in die Stadtzentren angewiesen. Moderne Verkehrskonzepte sehen daher flexible Ausnahmeregelungen, zeitlich begrenzte Lieferfenster am frühen Morgen sowie elektrisch betriebene Kleinlaster vor, die Waren von zentralen Verteilstationen am Stadtrand geräuscharm bis vor die Haustür bringen.',
      'Experten sind sich einig, dass es keine Einheitslösung für alle Städte gibt. Entscheidend für die Akzeptanz in der Bevölkerung ist vielmehr eine frühzeitige Bürgerbeteiligung. Dort, wo Anwohner und Gewerbetreibende zunächst im Rahmen befristeter Testphasen mitreden und eigene Verbesserungsvorschläge einbringen durften, fielen die späteren Bewertungen deutlich positiver aus als bei Projekten, die ohne vorherigen Dialog beschlossen wurden.',
    ],
    questions: [
      {
        id: 6,
        numberLabel: '6',
        question: 'Was ist laut dem ersten Absatz das Hauptziel moderner Stadtplanung?',
        options: {
          a: 'Den Autoverkehr in sämtlichen Stadtteilen vollständig zu verbieten.',
          b: 'Den verfügbaren Straßenraum ausgewogener auf verschiedene Verkehrsteilnehmer zu verteilen.',
          c: 'Alle Parkhäuser in Einkaufszentren für den Einzelhandel umzubauen.',
        },
        correctOption: 'b',
        explanation:
          'Im 1. Absatz steht ausdrücklich, dass Stadtplaner das Ziel verfolgen, „den öffentlichen Raum gerechter zwischen Fußgängern, Radfahrern und dem öffentlichen Nahverkehr aufzuteilen“.',
      },
      {
        id: 7,
        numberLabel: '7',
        question: 'Welche Erfahrung machten viele Geschäftsleute nach der Einführung verkehrsberuhigter Zonen?',
        options: {
          a: 'Ihre Umsätze gingen dauerhaft zurück, weil Autofahrer ausblieben.',
          b: 'Die anfänglichen Befürchtungen bestätigten sich nur bei Restaurants und Cafés.',
          c: 'Nach einer Eingewöhnungszeit stiegen die Einnahmen bei den meisten Geschäften leicht an.',
        },
        correctOption: 'c',
        explanation:
          'Im 2. Absatz heißt es: „Nach einer Übergangsphase von etwa einem Jahr verzeichneten die meisten Betriebe sogar leicht steigende Einnahmen.“',
      },
      {
        id: 8,
        numberLabel: '8',
        question: 'Was halten Verkehrsforscher für notwendig, damit Pendler auf das Auto verzichten?',
        options: {
          a: 'Strengere Fahrverbote und deutlich höhere Parkgebühren im Umland.',
          b: 'Attraktive und zuverlässige Alternativen wie gut vernetzte Nahverkehrsangebote.',
          c: 'Kostenlose Elektroautos für alle Berufstätigen in Vororten.',
        },
        correctOption: 'b',
        explanation:
          'Absatz 3 betont, dass bloße Verbote wenig bewirken und ein verlässlicher, bezahlbarer Nahverkehr samt Park-and-Ride entscheidend ist.',
      },
      {
        id: 9,
        numberLabel: '9',
        question: 'Wie berücksichtigen neue Verkehrskonzepte die Bedürfnisse von Lieferdiensten und Handwerkern?',
        options: {
          a: 'Durch gezielte Ausnahmegenehmigungen, feste Lieferzeiten und elektrische Kleintransporter.',
          b: 'Indem alle Handwerksbetriebe an den Stadtrand verlegt werden.',
          c: 'Durch den vollständigen Verzicht auf Fußgängerzonen in der Innenstadt.',
        },
        correctOption: 'a',
        explanation:
          'Absatz 4 nennt flexible Ausnahmeregelungen, zeitlich begrenzte Lieferfenster am Morgen und elektrisch betriebene Kleinlaster.',
      },
      {
        id: 10,
        numberLabel: '10',
        question: 'Wodurch lässt sich die Zustimmung der Bürger zu Verkehrsprojekten deutlich erhöhen?',
        options: {
          a: 'Wenn fertige Pläne ohne lange Diskussionen rasch umgesetzt werden.',
          b: 'Wenn Bewohner und Gewerbetreibende bereits in befristeten Testphasen mitgestalten können.',
          c: 'Wenn alle europäischen Städte genau dasselbe Modell aus Kopenhagen übernehmen.',
        },
        correctOption: 'b',
        explanation:
          'Im 5. Absatz wird erklärt, dass frühzeitige Bürgerbeteiligung und befristete Testphasen zu deutlich positiveren Bewertungen führen.',
      },
    ],
  },
  lv3: {
    instruction:
      'Lesen Sie zuerst die zehn Situationen (11–20) und dann die zwölf Info-Texte (A–L). Welcher Info-Text passt zu welcher Situation? Sie können jeden Info-Text nur einmal verwenden. Wenn keine Anzeige passt, wählen Sie „X“.',
    ads: [
      {
        letter: 'A',
        title: 'Sprachakademie Rhein-Main – Intensivkurs Deutsch C1 Medizin',
        content:
          'Speziell für Ärztinnen und Ärzte aus dem Ausland zur Vorbereitung auf die Fachsprachprüfung. Montags bis freitags 09:00–13:00 Uhr in Frankfurt. Simulation von Arzt-Patienten-Gesprächen und Arztbriefen.',
      },
      {
        letter: 'B',
        title: 'Wohnungsbaugenossenschaft Süd – Familienfreundliche 4-Zimmer-Wohnung',
        content:
          'Ab sofort zu vermieten: 105 m², großer Südbalkon, Aufzug, eigener Spielplatz im ruhigen Innenhof. Schule und Kita in 5 Minuten zu Fuß erreichbar. Kaltmiete 1.290 €.',
      },
      {
        letter: 'C',
        title: 'AlpenAktiv – Geführte Bergwanderwoche für Einsteiger (Allgäu)',
        content:
          'Entdecken Sie in kleinen Gruppen (max. 10 Personen) die schönsten Panoramawege ohne schwierige Kletterpassagen. 6 Übernachtungen im Bio-Hotel mit Halbpension, erfahrener Bergführer inklusive.',
      },
      {
        letter: 'D',
        title: 'Bürger-PC-Hilfe e. V. – Kostenlose Technik-Sprechstunde für Senioren',
        content:
          'Probleme mit dem Smartphone, Tablet, Online-Banking oder Videotelefonaten? Jeden Mittwoch von 14:00 bis 17:00 Uhr helfen unsere Ehrenamtlichen kostenfrei im Stadtteilzentrum Nord.',
      },
      {
        letter: 'E',
        title: 'Kulturhaus Abendstern – Wochenend-Workshop Kreatives Schreiben',
        content:
          'Die Autorin Dr. Lena Bergmann zeigt Ihnen an einem Samstag und Sonntag praxisnahe Schreibtechniken. Teilnahmegebühr: 85 €, inkl. Getränke und Arbeitsmaterial.',
      },
      {
        letter: 'F',
        title: 'Berufsbegleitende Weiterbildung: Projektmanagement (IHK-Zertifikat)',
        content:
          'Qualifizieren Sie sich neben dem Beruf in 4 Monaten! Live-Online-Unterricht immer dienstags und donnerstags abends (18:30–21:00 Uhr). Offizieller Abschluss nach IHK-Standard.',
      },
      {
        letter: 'G',
        title: 'Musikschule Klangwerk – Gitarren- und Klavierunterricht für Kinder',
        content:
          'Einzel- und Gruppenunterricht für Kinder ab 6 Jahren. Leihinstrumente können günstig gemietet werden. Kostenlose Schnupperstunde nach telefonischer Vereinbarung.',
      },
      {
        letter: 'H',
        title: 'Fahrrad-Werkstatt „Kettenblitz“ – E-Bike-Service in 24 Stunden',
        content:
          'Bremsen einstellen, Reifen wechseln, Akku-Diagnose für alle gängigen E-Bike-Marken. Express-Service innerhalb von 24 Stunden im Stadtgebiet.',
      },
      {
        letter: 'I',
        title: 'Studentenwerk – Möblierte Einzelzimmer auf Zeit (Sommersemester)',
        content:
          'Für immatrikulierte Studierende und Austauschstudierende: Helle Einzelzimmer in modernen WGs nahe dem Campus, voll möbliert mit WLAN. Mietdauer 3 bis 6 Monate, Warmmiete ab 420 €.',
      },
      {
        letter: 'J',
        title: 'Kochstudio „Genusswelt“ – Vegetarische & Vegane Feierabendküche',
        content:
          'In 3 Stunden zaubern Sie fünf kreative, rein pflanzliche Gerichte für den Alltag. Nächster Termin: Freitag 18:00 Uhr. Alle Bio-Zutaten und ein Rezeptheft inklusive (69 €).',
      },
      {
        letter: 'K',
        title: 'Campus-Career-Service – Bewerbungstraining für Absolventen',
        content:
          'Kostenloses Coaching zu Lebenslauf, Anschreiben und Vorstellungsgespräch für Studierende im Abschlusssemester. Jeden Donnerstag im Studierendenhaus.',
      },
      {
        letter: 'L',
        title: 'Umweltverein Grünstadt – Baumpflanzaktion am Sonntag',
        content:
          'Helfen Sie mit, 500 junge Laubbäume im Stadtwald zu pflanzen! Treffpunkt Sonntag 09:30 Uhr am Forsthaus. Werkzeug und warmes Mittagessen werden gestellt.',
      },
    ],
    situations: [
      {
        id: 11,
        numberLabel: '11',
        situation:
          'Ihr Großvater hat ein neues Tablet bekommen und möchte lernen, wie er damit Videotelefonate mit seinen Enkeln führen kann, ohne dafür viel Geld auszugeben.',
        correctAd: 'D',
        explanation:
          'Anzeige D bietet eine kostenlose Technik-Sprechstunde speziell für Senioren zu Tablet und Videotelefonaten.',
      },
      {
        id: 12,
        numberLabel: '12',
        situation:
          'Eine befreundete Familie mit zwei kleinen Kindern sucht eine geräumige Wohnung mit Balkon in der Nähe einer Grundschule.',
        correctAd: 'B',
        explanation:
          'Anzeige B beschreibt eine 4-Zimmer-Wohnung (105 m²) mit Südbalkon sowie Schule und Kita in 5 Minuten Entfernung.',
      },
      {
        id: 13,
        numberLabel: '13',
        situation:
          'Sie arbeiten tagsüber Vollzeit und möchten sich abends online im Bereich Projektmanagement mit einem anerkannten Zertifikat weiterbilden.',
        correctAd: 'F',
        explanation:
          'Anzeige F bietet berufsbegleitendes Projektmanagement live online am Abend mit anerkanntem IHK-Zertifikat.',
      },
      {
        id: 14,
        numberLabel: '14',
        situation:
          'Ihr Kollege möchte am Wochenende einen Intensivkurs in Spanisch für den Urlaub besuchen.',
        correctAd: 'X',
        explanation:
          'Unter den Info-Texten A–L gibt es keinen Spanischkurs. Daher ist X richtig.',
      },
      {
        id: 15,
        numberLabel: '15',
        situation:
          'Eine Ärztin aus dem Ausland bereitet sich auf die medizinische Fachsprachprüfung vor und sucht einen speziellen Deutschkurs.',
        correctAd: 'A',
        explanation:
          'Anzeige A richtet sich gezielt an Ärztinnen und Ärzte aus dem Ausland zur Vorbereitung auf die Fachsprachprüfung (C1 Medizin).',
      },
      {
        id: 16,
        numberLabel: '16',
        situation:
          'Ihre neunjährige Nichte möchte Klavier lernen, besitzt aber noch kein eigenes Instrument und möchte den Unterricht zuerst unverbindlich testen.',
        correctAd: 'G',
        explanation:
          'Anzeige G bietet Klavierunterricht ab 6 Jahren, günstige Leihinstrumente und eine kostenlose Schnupperstunde.',
      },
      {
        id: 17,
        numberLabel: '17',
        situation:
          'Sie planen einen einwöchigen Wanderurlaub in den Bergen, haben aber noch wenig Erfahrung und möchten nicht klettern.',
        correctAd: 'C',
        explanation:
          'Anzeige C bietet eine geführte 6-Nächte-Bergwanderwoche für Einsteiger im Allgäu ohne schwierige Kletterpassagen.',
      },
      {
        id: 18,
        numberLabel: '18',
        situation:
          'Ihr Nachbar sucht einen professionellen Hundesitter, der seinen Hund zwei Wochen lang während seines Urlaubs betreut.',
        correctAd: 'X',
        explanation:
          'Keine der zwölf Anzeigen bietet eine Hundebetreuung an. Daher ist X richtig.',
      },
      {
        id: 19,
        numberLabel: '19',
        situation:
          'Sie kochen gerne ohne Fleisch und möchten an einem Freitagabend neue, schnelle Rezepte ausprobieren.',
        correctAd: 'J',
        explanation:
          'Anzeige J bietet am Freitagabend um 18:00 Uhr einen Kochkurs für vegetarische und vegane Alltagsgerichte.',
      },
      {
        id: 20,
        numberLabel: '20',
        situation:
          'Ein Austauschstudent sucht für ein Semester ein bereits eingerichtetes Zimmer in der Nähe der Universität.',
        correctAd: 'I',
        explanation:
          'Anzeige I richtet sich an Austauschstudierende und bietet möblierte Einzelzimmer auf Zeit nahe dem Campus.',
      },
    ],
  },
  sb1: {
    instruction:
      'Lesen Sie den folgenden Text und entscheiden Sie, welches Wort (a, b oder c) in die jeweilige Lücke (21–30) passt.',
    title: 'Brief an eine ehemalige Studienkollegin über den Berufsstart',
    textTemplate: `Liebe Miriam,

ich hoffe, es geht dir gut und du hast dich in deiner neuen Wohnung in Hamburg inzwischen richtig wohlgefühlt. Entschuldige bitte, {{1}} ich mich erst heute bei dir melde, aber in den letzten Wochen war im Büro unglaublich viel los.

Wie du vielleicht noch weißt, {{2}} ich mich im Herbst auf eine Stelle als Teamleiter in einer mittelständischen IT-Firma beworben. Vor drei Tagen kam endlich die erlösende Nachricht: Ich habe die Stelle bekommen! Obwohl ich mich riesig darüber freue, bin ich auch ein wenig nervös, {{3}} die neuen Aufgaben natürlich mit deutlich mehr Verantwortung verbunden sind.

Am kommenden Montag beginne ich bereits mit der Einarbeitung. Mein neuer Chef hat mir zugesichert, dass ich in den ersten vier Wochen {{4}} einem erfahrenen Kollegen begleitet werde. Das nimmt mir einen großen Teil der Anspannung. Außerdem gefällt mir sehr, {{5}} das Unternehmen großen Wert auf ein kollegiales Arbeitsklima legt.

Eigentlich wollte ich dich schon Ende dieses Monats besuchen kommen, {{6}} ich muss noch einige wichtige Termine wahrnehmen. Hättest du stattdessen am zweiten Wochenende im Mai Zeit? Ich würde mich sehr freuen, {{7}} wir gemeinsam am Hafen spazieren gehen und über alte Studienzeiten plaudern könnten.

Falls du bis dahin noch Hilfe beim Aufbauen deiner Bücherregale brauchst, sag mir einfach Bescheid – ich bringe gerne meinen Werkzeugkoffer {{8}}. Bis dahin wünsche ich dir weiterhin viel Erfolg in deinem Projekt und freue mich {{9}} deine baldige Antwort.

Herzliche Grüße {{10}} München
Dein Lukas`,
    gaps: [
      {
        id: 1,
        numberLabel: '21',
        options: { a: 'dass', b: 'weil', c: 'ob' },
        correctOption: 'a',
        explanation:
          'Nach „Entschuldige bitte, …“ folgt ein Inhaltssatz mit der Konjunktion „dass“.',
      },
      {
        id: 2,
        numberLabel: '22',
        options: { a: 'bin', b: 'habe', c: 'wurde' },
        correctOption: 'b',
        explanation:
          'Das reflexive Verb „sich bewerben“ bildet das Perfekt immer mit „haben“ („habe ich mich beworben“).',
      },
      {
        id: 3,
        numberLabel: '23',
        options: { a: 'trotzdem', b: 'da', c: 'damit' },
        correctOption: 'b',
        explanation:
          'Für eine Begründung im Nebensatz mit Verb am Ende passt die kausale Konjunktion „da“.',
      },
      {
        id: 4,
        numberLabel: '24',
        options: { a: 'durch', b: 'mit', c: 'von' },
        correctOption: 'c',
        explanation:
          'Im Passiv („begleitet werde“) wird die handelnde Person mit „von + Dativ“ angeschlossen.',
      },
      {
        id: 5,
        numberLabel: '25',
        options: { a: 'dass', b: 'was', c: 'wenn' },
        correctOption: 'a',
        explanation:
          'Nach „Außerdem gefällt mir sehr, …“ leitet „dass“ den Nebensatz ein.',
      },
      {
        id: 6,
        numberLabel: '26',
        options: { a: 'denn', b: 'aber', c: 'oder' },
        correctOption: 'b',
        explanation:
          'Zwischen Wunsch und Hindernis besteht ein Gegensatz → „aber“.',
      },
      {
        id: 7,
        numberLabel: '27',
        options: { a: 'als', b: 'wann', c: 'wenn' },
        correctOption: 'c',
        explanation:
          'Nach „Ich würde mich sehr freuen, …“ steht im Konditionalsatz „wenn“.',
      },
      {
        id: 8,
        numberLabel: '28',
        options: { a: 'mit', b: 'auf', c: 'ein' },
        correctOption: 'a',
        explanation:
          'Trennbares Verb „etwas mitbringen“ → „ich bringe … mit“.',
      },
      {
        id: 9,
        numberLabel: '29',
        options: { a: 'über', b: 'auf', c: 'für' },
        correctOption: 'b',
        explanation:
          'Bei etwas Zukünftigem verwendet man „sich freuen auf + Akkusativ“.',
      },
      {
        id: 10,
        numberLabel: '30',
        options: { a: 'von', b: 'bei', c: 'aus' },
        correctOption: 'c',
        explanation:
          'Feste Grußformel mit Stadtangabe: „Herzliche Grüße aus München“.',
      },
    ],
  },
  sb2: {
    instruction:
      'Lesen Sie den folgenden Text und entscheiden Sie, welches Wort aus dem Wortkasten (a–o) in welche Lücke (31–40) passt. Jedes Wort darf nur einmal verwendet werden. Fünf Wörter bleiben übrig.',
    title: 'Formelle Beschwerde an einen Reiseveranstalter',
    textTemplate: `Sehr geehrte Damen und Herren,

im vergangenen Monat habe ich über Ihr Reisebüro eine siebentägige Kulturreise nach Wien gebucht (Buchungsnummer 84920). Leider entsprach der Ablauf vor Ort in mehreren wesentlichen Punkten nicht den vertraglich {{1}} Leistungen.

Bereits bei unserer Ankunft stellte sich heraus, dass das gebuchte Vier-Sterne-Hotel im Stadtzentrum überbucht war. Ohne vorherige Ankündigung wurden wir in einer einfachen Unterkunft am Stadtrand {{2}}, wodurch sich die tägliche Fahrzeit zu den Sehenswürdigkeiten um über eine Stunde verlängerte.

Darüber hinaus fiel die im Prospekt {{3}} Stadtführung am zweiten Tag ersatzlos aus. Auf unsere Nachfrage hin erklärte die örtliche Reiseleitung lediglich, es stehe kurzfristig kein deutschsprachiger Stadtführer zur {{4}}. Ein solches Verhalten halte ich für völlig {{5}}.

Zwar bemühte sich das Personal in der Ersatzunterkunft um Freundlichkeit, {{6}} entsprach weder die Ausstattung der Zimmer noch das Frühstücksangebot dem von mir bezahlten Standard. Auch meine sofortige mündliche Reklamation vor Ort blieb leider ohne {{7}}.

Aus den genannten Gründen mache ich hiermit eine angemessene Reisepreisminderung {{8}} und bitte Sie um eine Erstattung von 25 Prozent des Gesamtpreises. Bitte überweisen Sie den entsprechenden Betrag {{9}} zum 30. dieses Monats auf das Ihnen bekannte Konto.

Ich sehe Ihrer schriftlichen {{10}} mit Interesse entgegen.

Mit freundlichen Grüßen
Karim Benali`,
    wordBank: [
      { letter: 'a', word: 'angekündigte' },
      { letter: 'b', word: 'bis' },
      { letter: 'c', word: 'dennoch' },
      { letter: 'd', word: 'Erfolg' },
      { letter: 'e', word: 'geltend' },
      { letter: 'f', word: 'inakzeptabel' },
      { letter: 'g', word: 'jedoch' },
      { letter: 'h', word: 'Stellungnahme' },
      { letter: 'i', word: 'untergebracht' },
      { letter: 'j', word: 'vereinbarten' },
      { letter: 'k', word: 'Verfügung' },
      { letter: 'l', word: 'wegen' },
      { letter: 'm', word: 'seit' },
      { letter: 'n', word: 'übernommen' },
      { letter: 'o', word: 'begeistert' },
    ],
    gaps: [
      {
        id: 1,
        numberLabel: '31',
        correctLetter: 'j',
        explanation:
          'Feste juristische Verbindung: „die vertraglich vereinbarten Leistungen“.',
      },
      {
        id: 2,
        numberLabel: '32',
        correctLetter: 'i',
        explanation:
          'Im Reisekontext bedeutet „in einer Unterkunft untergebracht werden“ (Passiv von „unterbringen“), dort einquartiert zu werden.',
      },
      {
        id: 3,
        numberLabel: '33',
        correctLetter: 'a',
        explanation:
          'Partizipialattribut zu „die Stadtführung“: „die im Prospekt angekündigte Stadtführung“.',
      },
      {
        id: 4,
        numberLabel: '34',
        correctLetter: 'k',
        explanation:
          'Feste Funktionsverbverbindung: „zur Verfügung stehen“.',
      },
      {
        id: 5,
        numberLabel: '35',
        correctLetter: 'f',
        explanation:
          'Prädikatives Adjektiv im Beschwerdebrief: „halte ich für völlig inakzeptabel“.',
      },
      {
        id: 6,
        numberLabel: '36',
        correctLetter: 'g',
        explanation:
          'Zweiteiliger Konnektor: „Zwar …, jedoch entsprach …“.',
      },
      {
        id: 7,
        numberLabel: '37',
        correctLetter: 'd',
        explanation:
          'Feste Wendung: „ohne Erfolg bleiben“.',
      },
      {
        id: 8,
        numberLabel: '38',
        correctLetter: 'e',
        explanation:
          'Feste formelle Wendung: „eine Reisepreisminderung geltend machen“.',
      },
      {
        id: 9,
        numberLabel: '39',
        correctLetter: 'b',
        explanation:
          'Fristsetzung: „bis zum 30. dieses Monats“.',
      },
      {
        id: 10,
        numberLabel: '40',
        correctLetter: 'h',
        explanation:
          'B2-Schlussformel: „Ich sehe Ihrer schriftlichen Stellungnahme mit Interesse entgegen.“',
      },
    ],
  },
  sa: {
    instruction:
      'Wählen Sie EINE der beiden Aufgaben (Thema 1 ODER Thema 2) und verfassen Sie einen formellen Brief bzw. eine formelle E-Mail (mindestens 150 Wörter). Nach dem Absenden können Sie Ihren Text mit der Musterlösung vergleichen.',
    durationMinutes: 30,
    maxPoints: 45,
    topics: [
      {
        id: 'A',
        category: 'Beschwerde (Reisen)',
        title: 'Beschwerde über eine mangelhafte Pauschalreise',
        situation:
          'Sie haben über den Reiseveranstalter „Sonnenreisen GmbH“ eine einwöchige Studienreise mit Hotel und geführten Ausflügen gebucht. Vor Ort entsprachen jedoch weder das Hotel noch die Ausflüge der Beschreibung im Katalog.',
        sourceText:
          'Katalogbeschreibung: „Ruhiges 4-Sterne-Hotel direkt am Meer · Täglich deutschsprachige Ausflüge · Reichhaltiges Frühstücksbuffet.“ — Tatsächliche Lage: Baustellenlärm ab 6 Uhr morgens, zwei Ausflüge fielen aus und die Reiseleitung war telefonisch nicht erreichbar.',
        bulletPoints: [
          'Nennen Sie Anlass und Buchungsdaten Ihres Schreibens und beschreiben Sie die konkreten Mängel.',
          'Erklären Sie, wie stark Ihr Urlaub durch diese Umstände beeinträchtigt wurde.',
          'Fordern Sie eine konkrete anteilige Rückerstattung des Reisepreises.',
          'Setzen Sie eine verbindliche Frist und nennen Sie Ihre nächsten Schritte bei ausbleibender Antwort.',
        ],
        targetWordsMin: 150,
        targetWordsMax: 220,
        sampleSolution: `Betreff: Beschwerde und Reisepreisminderung – Buchungsnummer SR-55412

Sehr geehrte Damen und Herren,

vom 10. bis 17. Juli habe ich über Ihr Unternehmen eine einwöchige Studienreise gebucht (Buchungsnummer SR-55412). Leider muss ich Ihnen mitteilen, dass der Aufenthalt in mehreren wesentlichen Punkten nicht Ihrer Katalogbeschreibung entsprach.

Statt des versprochenen ruhigen Vier-Sterne-Hotels direkt am Meer wurden wir in einem Gebäude neben einer Großbaustelle untergebracht, sodass bereits ab sechs Uhr morgens erheblicher Baulärm herrschte. Zudem fielen zwei der fest gebuchten deutschsprachigen Ausflüge ohne Begründung aus. Als ich versuchte, die örtliche Reiseleitung telefonisch zu erreichen, ging leider niemand ans Telefon.

Durch diese anhaltenden Störungen war an die dringend benötigte Erholung nicht zu denken, und der kulturelle Zweck der Studienreise wurde weitgehend verfehlt.

Aus den genannten Gründen mache ich hiermit eine angemessene Reisepreisminderung geltend und fordere eine Rückerstattung von 30 Prozent des gezahlten Gesamtpreises auf mein bekanntes Bankkonto.

Bitte überweisen Sie den Betrag bis zum 20. August und senden Sie mir eine kurze schriftliche Bestätigung. Sollte bis zu diesem Termin keine Reaktion erfolgen, werde ich die Angelegenheit an die Schlichtungsstelle für Reiseangelegenheiten weiterleiten.

Mit freundlichen Grüßen
Karim Benali`,
      },
      {
        id: 'B',
        category: 'Bitte um Information (Studium & Umwelt)',
        title: 'Anfrage zu einem berufsbegleitenden Weiterbildungsprogramm',
        situation:
          'Sie arbeiten derzeit in Teilzeit und möchten ab dem kommenden Herbst am „Weiterbildungszentrum Nord“ einen anerkannten Kurs für „Nachhaltiges Projektmanagement“ besuchen.',
        sourceText:
          'Info-Flyer: „Start: Oktober · Dauer: 6 Monate · Abends und samstags · IHK-Abschlusszertifikat · Individuelle Finanzierungsmöglichkeiten auf Anfrage.“',
        bulletPoints: [
          'Stellen Sie sich kurz vor und erklären Sie, warum Sie sich genau für diesen Kurs interessieren.',
          'Fragen Sie nach den genauen Unterrichtszeiten und ob eine teilweise Online-Teilnahme möglich ist.',
          'Erkundigen Sie sich nach den Gesamtkosten, Prüfungsgebühren sowie möglichen Förderungen.',
          'Bitten Sie um Informationsmaterial oder einen persönlichen Beratungstermin.',
        ],
        targetWordsMin: 150,
        targetWordsMax: 220,
        sampleSolution: `Betreff: Anfrage zur Weiterbildung „Nachhaltiges Projektmanagement“

Sehr geehrte Damen und Herren,

mit großem Interesse habe ich Ihren Informationsflyer zu dem berufsbegleitenden Lehrgang „Nachhaltiges Projektmanagement“ gelesen. Ich arbeite derzeit in Teilzeit in der Verwaltung eines mittelständischen Betriebes und möchte mich ab dem kommenden Herbst fachlich weiterqualifizieren, um künftig Umwelt- und Nachhaltigkeitsprojekte eigenständig koordinieren zu können.

Bevor ich mich verbindlich anmelde, hätte ich noch einige konkrete Fragen zum Ablauf. Könnten Sie mir bitte mitteilen, an welchen Wochentagen der Abendunterricht genau stattfindet und ob einzelne Module bei Bedarf auch online absolviert werden können?

Darüber hinaus wäre es für meine Finanzplanung sehr hilfreich zu wissen, wie hoch die gesamten Lehrgangs- und Prüfungsgebühren sind. Gibt es zudem die Möglichkeit, den Kurs über einen Bildungsgutschein oder eine Ratenzahlung zu finanzieren?

Abschließend möchte ich Sie bitten, mir ausführliches Informationsmaterial per E-Mail zuzusenden oder mir einen Termin für ein kurzes telefonisches Beratungsgespräch vorzuschlagen.

Vielen Dank im Voraus für Ihre Unterstützung. Ich freue mich auf Ihre baldige Antwort.

Mit freundlichen Grüßen
Nadia Mansouri`,
      },
    ],
    criteriaChecklist: [
      {
        id: 'b2m2_c1',
        label: 'Aufgabenbewältigung (alle 4 Leitpunkte)',
        description: 'Alle geforderten Inhaltspunkte wurden vollständig und nachvollziehbar behandelt.',
      },
      {
        id: 'b2m2_c2',
        label: 'Kommunikative Gestaltung & Textaufbau',
        description: 'Passender Betreff, formelle Anrede, logische Absätze und formelle Grußformel.',
      },
      {
        id: 'b2m2_c3',
        label: 'Formale Richtigkeit (Grammatik & Orthografie)',
        description: 'Korrekte Satzstellung, Kasusendungen, Groß-/Kleinschreibung und Umlaute.',
      },
      {
        id: 'b2m2_c4',
        label: 'Wortschatz & B2-Ausdrucksfähigkeit',
        description: 'Abwechslungsreicher, formeller Wortschatz ohne unnötige Wiederholungen.',
      },
      {
        id: 'b2m2_c5',
        label: 'Wortanzahl (mindestens 150 Wörter)',
        description: 'Der Text erreicht mindestens 150 Wörter.',
      },
    ],
  },
};
