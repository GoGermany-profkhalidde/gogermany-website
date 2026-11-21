import type { Exercise } from '../types/exam';

export const C1_TOPICS_EXTRA: Exercise[] = [
  // ==========================================
  // C1 LESEN TEIL 1 (Zusätzliche Themen)
  // ==========================================
  {
    id: 'c1-lesen1-bildung-zukunft',
    level: 'C1',
    category: 'lesen-1',
    title: 'Hochschullehre & Kompetenzen im Wandel',
    instructions:
      'Ordnen Sie den fünf Kurztexten (1–5) die am besten passende Überschrift (A–J) zu.',
    headlines: [
      { key: 'A', text: 'Projektbasierte Seminare verknüpfen Theorie mit realen Praxisproblemen' },
      { key: 'B', text: 'Vorlesungen werden an deutschen Universitäten gesetzlich abgeschafft' },
      { key: 'C', text: 'Interdisziplinäre Studiengänge fördern vernetztes Problemlösen' },
      { key: 'D', text: 'Digitale Prüfungsformate ersetzen mündliche Kolloquien vollständig' },
      { key: 'E', text: 'Lernanalysen helfen Tutorien, gezielt auf Verständnisprobleme einzugehen' },
      { key: 'F', text: 'Peer-Feedback stärkt wissenschaftliches Schreiben im Grundstudium' },
      { key: 'G', text: 'Studiengebühren steigen in Europa flächendeckend um hundert Prozent' },
      { key: 'H', text: 'Campus-Bibliotheken verbieten Gruppenarbeitsräume am Wochenende' },
      { key: 'I', text: 'Mikro-Zertifikate dokumentieren spezialisierte Zusatzqualifikationen' },
      { key: 'J', text: 'Auslandssemester verlieren bei Arbeitgebern jegliche Bedeutung' },
    ],
    texts: [
      {
        number: 1,
        content:
          'Lange Zeit folgten ingenieur- und wirtschaftswissenschaftliche Bachelorstudiengänge einem streng theoretischen Aufbau: In den ersten vier Semestern wurden ausschließlich mathematische Grundlagen und Modellrechnungen vermittelt, bevor Studierende gegen Ende des Studiums eigene Praxisprojekte bearbeiteten. Viele Abbrecher beklagten dabei, dass der Bezug zu konkreten beruflichen Fragestellungen kaum erkennbar war.\n\nAn mehreren technischen Hochschulen arbeiten Studierende deshalb bereits ab dem dritten Semester in kleinen interdisziplinären Teams an realen Aufgabenstellungen von Kommunen, Stadtwerken oder regionalen Kliniken. Statt isolierte Klausuraufgaben zu rechnen, analysieren sie bestehende Abläufe, entwickeln funktionsfähige Prototypen und verteidigen ihre Lösungskonzepte am Semesterende vor externen Fachleuten aus der Praxis.',
        correctHeadline: 'A',
        explanation: 'Text 1 beschreibt projektbasierte Lehre an realen Praxisaufgaben.',
      },
      {
        number: 2,
        content:
          'Komplexe gesellschaftliche Herausforderungen wie die Klimaanpassung großer Ballungsräume, nachhaltige Lieferketten oder die Digitalisierung der Energieversorgung lassen sich kaum aus der Perspektive einer einzigen akademischen Disziplin lösen. In der Praxis scheitern technisch brillante Entwürfe häufig an wirtschaftlichen Hürden oder rechtlichen Rahmenbedingungen, weil Fachleute aus verschiedenen Fakultäten aneinander vorbeireden.\n\nNeue interdisziplinäre Masterprogramme an europäischen Universitäten ziehen daraus Konsequenzen und kombinieren Volkswirtschaft, angewandte Informatik und Umweltrecht in gemeinsamen Pflichtmodulen. Anhand realer Fallstudien lernen Absolventinnen, unterschiedliche Fachsprachen sicher zu verbinden, Zielkonflikte zwischen Ökologie, Kosten und Gesetzgebung abzuwägen und fundierte Entscheidungen in gemischten Teams vorzubereiten.',
        correctHeadline: 'C',
        explanation: 'Text 2 behandelt fächerübergreifende Studiengänge.',
      },
      {
        number: 3,
        content:
          'In großen Einführungsvorlesungen mit mehreren hundert Teilnehmenden bleibt Lehrenden im Semesteralltag oft wenig Zeit, individuelle Verständnisprobleme frühzeitig zu erkennen. Häufig fällt erst nach der zentralen Abschlussklausur am Semesterende auf, welche theoretischen Konzepte von großen Teilen des Jahrgangs falsch angewendet wurden.\n\nAbhilfe schaffen anonyme Auswertungen freiwilliger Online-Übungsaufgaben und wöchentlicher Kurztests auf der Lernplattform. Diese Lernanalysen zeigen Dozierenden bereits vor der nächsten Seminarsitzung, bei welchen Rechenschritten oder Definitionen sich typische Denkfehler häufen. Tutorinnen können ihre Erklärungen und Übungsbeispiele dadurch gezielt auf die tatsächlichen Hürden der aktuellen Lerngruppe abstimmen.',
        correctHeadline: 'E',
        explanation: 'Text 3 erläutert den gezielten Einsatz von Lernanalysen in der Lehre.',
      },
      {
        number: 4,
        content:
          'Wissenschaftliches Argumentieren, präzises Zitieren und der klare Aufbau einer empirischen Hausarbeit gehören zu den größten Hürden im ersten Studienjahr. Weil Lehrende angesichts knapper Betreuungszeiten meist erst die abgegebene Endfassung bewerten können, erhalten Studierende Rückmeldungen zu Stil und Logik oft zu spät für eine Überarbeitung.\n\nSchreibzentren setzen daher verstärkt auf strukturiertes Peer-Feedback bereits während der Entwurfsphase. Wenn Studierende Rohentwürfe von Kommilitoninnen anhand klarer Kriterienkataloge begutachten und begründete Verbesserungsvorschläge formulieren, profitieren keineswegs nur die Empfängerinnen: Schreibdidaktiker berichten, dass die Gutachtenden zugleich den kritischen Blick für Brüche und Unschärfen in ihren eigenen Texten deutlich schärfen.',
        correctHeadline: 'F',
        explanation: 'Text 4 zeigt den Nutzen von Peer-Feedback beim wissenschaftlichen Schreiben.',
      },
      {
        number: 5,
        content:
          'Angesichts rascher technologischer Veränderungen in Industrie, Gesundheitswesen und Verwaltung reicht ein einmal erworbenes Hochschuldiplom heute selten für ein gesamtes Berufsleben aus. Gleichzeitig verfügen viele Berufstätige mit Familie oder Vollzeitstelle nicht über die zeitlichen Spielräume, neben dem Job ein weiteres mehrjähriges Masterstudium zu absolvieren.\n\nNeben klassischen Abschlusszeugnissen vergeben Universitäten daher zunehmend kompakte digitale Nachweise für erfolgreich geprüfte Spezialmodule, etwa in Datenethik, Laborautomatisierung oder nachhaltigem Projektmanagement. Diese sogenannten Micro-Credentials lassen sich flexibel berufsbegleitend erwerben, dokumentieren gezielte Zusatzkompetenzen gegenüber Arbeitgebern und können bei Bedarf später sogar auf größere Studiengänge angerechnet werden.',
        correctHeadline: 'I',
        explanation: 'Text 5 stellt kompakte Zusatzqualifikationen (Mikro-Zertifikate) vor.',
      },
    ],
  },
  {
    id: 'c1-lesen1-energie-klima',
    level: 'C1',
    category: 'lesen-1',
    title: 'Klimapolitik, Rohstoffe & Kreislaufwirtschaft',
    instructions:
      'Ordnen Sie den fünf Kurztexten (1–5) die am besten passende Überschrift (A–J) zu.',
    headlines: [
      { key: 'A', text: 'Urban Mining gewinnt wertvolle Metalle aus abgerissenen Gebäuden zurück' },
      { key: 'B', text: 'Recht auf Reparatur verpflichtet Hersteller zu längerer Ersatzteilversorgung' },
      { key: 'C', text: 'Tiefseebergbau wird weltweit für die Trinkwassergewinnung genutzt' },
      { key: 'D', text: 'Geothermie nutzt tiefe Erdschichten zur klimaneutralen Fernwärmeversorgung' },
      { key: 'E', text: 'Kunststoffverpackungen ersetzen Glasflaschen vollständig im Handel' },
      { key: 'F', text: 'Agrarphotovoltaik verbindet Stromerzeugung und Ernte auf derselben Fläche' },
      { key: 'G', text: 'Stahlwerke verzichten ab sofort auf jegliche Energieversorgung' },
      { key: 'H', text: 'Moore speichern bei Wiedervernässung erhebliche Mengen Kohlenstoff' },
      { key: 'I', text: 'Windräder dürfen nur noch in Innenstädten errichtet werden' },
      { key: 'J', text: 'Kohlekraftwerke decken künftig den gesamten Wärmebedarf von Neubauten' },
    ],
    texts: [
      {
        number: 1,
        content:
          'Der Abriss älterer Bürokomplexe, Kaufhäuser und Fabrikhallen erzeugt in Europa alljährlich gewaltige Mengen an Bau- und Abbruchabfällen. Bislang wurden Stahlbeton, Metalle und Mauerwerk häufig mit schweren Baggern zerkleinert und als minderwertiges Füllmaterial im Straßenbau verwendet oder auf Deponien entsorgt, obwohl darin wertvolle Primärrohstoffe stecken.\n\nNach dem Prinzip des sogenannten Urban Mining betrachten Architektinnen und Ingenieure den bestehenden Gebäudebestand zunehmend als städtisches Rohstofflager. Noch bevor der Rückbau beginnt, erfassen Fachleute per Laserscan und digitalem Materialpass exakt, welche Kupferleitungen, Aluminiumprofile, Stahlträger und sortenreinen Ziegel verbaut wurden. Diese Bauteile werden zerstörungsfrei demontiert, geprüft und für ressourcenschonende Neubauten aufbereitet.',
        correctHeadline: 'A',
        explanation: 'Text 1 beschreibt Rohstoffrückgewinnung aus Bestandsgebäuden (Urban Mining).',
      },
      {
        number: 2,
        content:
          'Viele Verbraucherinnen kennen das Ärgernis aus eigener Erfahrung: Sobald ein kleiner Schalter an der Kaffeemaschine bricht oder der Akku eines kabellosen Staubsaugers nach drei Jahren nachlässt, lohnt sich eine Reparatur finanziell kaum oder scheitert an verklebten Gehäusen. Unzählige eigentlich noch funktionsfähige Geräte landen so vorzeitig im Elektroschrott.\n\nUm dieser Ressourcenverschwendung entgegenzuwirken, verpflichten neue europäische Regelungen zum Recht auf Reparatur Hersteller von Haushaltsgeräten und Elektronik zu mehr Langlebigkeit. Produzenten müssen funktionswichtige Ersatzteile bis zu zehn Jahre lang zu angemessenen Preisen bereithalten, standardisierte Verschleißteile wie Akkus ohne Spezialwerkzeug zugänglich machen und verständliche Reparaturanleitungen auch für freie Werkstätten veröffentlichen.',
        correctHeadline: 'B',
        explanation: 'Text 2 behandelt gesetzliche Vorgaben zur Reparierbarkeit.',
      },
      {
        number: 3,
        content:
          'Während in Großstädten bei der Wärmewende oft über einzelne Gebäudeheizungen diskutiert wird, schlummert unter zahlreichen Regionen Mitteleuropas eine nahezu unerschöpfliche, wetterunabhängige Energiequelle. In über zwei bis drei Kilometern Tiefe befinden sich unter Städten wie München, Wien oder Basel natürliche Gesteinsschichten, die heißes Thermalwasser mit Temperaturen über neunzig Grad führen.\n\nKommunale Energieversorger erschließen diese tiefe Geothermie über zwei parallele Bohrungen in einem geschlossenen Kreislauf: Das heiße Wasser wird an die Oberfläche gepumpt, gibt seine Wärme über Wärmetauscher an das städtische Fernwärmenetz ab und fließt anschließend abgekühlt zurück in die Tiefe. Auf diese Weise lassen sich tausende Wohnungen ganzjährig klimaneutral beheizen.',
        correctHeadline: 'D',
        explanation: 'Text 3 erklärt kommunale Fernwärme durch tiefe Geothermie.',
      },
      {
        number: 4,
        content:
          'Der Ausbau der Solarenergie steht in dicht besiedelten Ländern regelmäßig vor einem Flächenkonflikt: Landwirtinnen benötigen fruchtbare Böden für Lebensmittel, während Energieversorger große zusammenhängende Felder für Freiflächen-Photovoltaikanlagen suchen. Eine technische Verbindung beider Nutzungsformen verspricht nun einen Ausweg aus diesem Dilemma.\n\nAuf Versuchsflächen am Bodensee und in Brandenburg schweben halbtransparente Solarmodule auf hohen Stahlkonstruktionen mehrere Meter über Beerenkulturen, Apfelbäumen und Gemüsefeldern, sodass Traktoren problemlos darunter hindurchfahren können. Während die Module sauberen Strom erzeugen, spenden sie den Pflanzen zugleich wohltuenden Halbschatten an Hitzetagen und schützen empfindliche Früchte vor Hagelschlag und Starkregen.',
        correctHeadline: 'F',
        explanation: 'Text 4 erläutert die Doppelnutzung durch Agrarphotovoltaik.',
      },
      {
        number: 5,
        content:
          'Obwohl Moore weltweit nur einen kleinen Teil der Landoberfläche bedecken, speichern sie Schätzungen zufolge doppelt so viel Kohlenstoff wie alle Wälder der Erde zusammen. Über Jahrhunderte hinweg wurden in Mitteleuropa jedoch über neunzig Prozent der Moorflächen trockengelegt, um Torf abzubauen oder Weideland zu gewinnen. Sobald Sauerstoff in den trockenen Torfboden eindringt, zersetzt sich die organische Substanz und setzt über Jahrzehnte hinweg enorme Mengen Treibhausgase frei.\n\nNaturschutz- und Klimaprojekte setzen deshalb verstärkt auf Wiedervernässung: Alte Entwässerungsgräben werden geschlossen und der Grundwasserspiegel wieder dauerhaft angehoben. Dadurch stoppt nicht nur der schädliche Gasausstoß, sondern neu wachsendes Torfmoos bindet langfristig wieder CO2.',
        correctHeadline: 'H',
        explanation: 'Text 5 zeigt die Klimawirkung wiedervernässter Moore.',
      },
    ],
  },
  {
    id: 'c1-lesen1-demografie',
    level: 'C1',
    category: 'lesen-1',
    title: 'Demografie, Arbeitsmarkt & Pflege',
    instructions:
      'Ordnen Sie den fünf Kurztexten (1–5) die am besten passende Überschrift (A–J) zu.',
    headlines: [
      { key: 'A', text: 'Mehrgenerationenhäuser verbinden gegenseitige Alltagshilfe mit Wohnraum' },
      { key: 'B', text: 'Renteneintrittsalter wird europaweit auf fünfzig Jahre gesenkt' },
      { key: 'C', text: 'Anerkennungsverfahren für ausländische Berufsabschlüsse werden digitalisiert' },
      { key: 'D', text: 'Roboter übernehmen sämtliche ärztliche Gespräche in Krankenhäusern' },
      { key: 'E', text: 'Lebensarbeitszeitkonten ermöglichen bezahlte Auszeiten zur Weiterbildung' },
      { key: 'F', text: 'Teilzeitmodelle für Führungskräfte gewinnen in Konzernen an Akzeptanz' },
      { key: 'G', text: 'Pendler erhalten künftig keinen Lohn für Büroarbeit' },
      { key: 'H', text: 'Quereinsteiger stärken das Lehrpersonal an beruflichen Schulen' },
      { key: 'I', text: 'Betriebskindergärten werden in Deutschland vollständig abgeschafft' },
      { key: 'J', text: 'Handwerksbetriebe verzichten auf Ausbildungsvergütungen' },
    ],
    texts: [
      {
        number: 1,
        content:
          'Steigende Mietpreise treffen in Großstädten sowohl Alleinerziehende und Studierende als auch ältere Menschen, die nach dem Auszug der Kinder allein in großen Wohnungen leben und sich im Alltag gelegentlich Unterstützung wünschen. Zugleich suchen viele Familien verlässliche soziale Kontakte über die eigene Generation hinaus.\n\nIn städtischen Modellprojekten entstehen daher immer häufiger Mehrgenerationenhäuser, in denen Studierende, junge Familien und Seniorinnen unter einem Dach wohnen. Neben abgeschlossenen Privatwohnungen verfügen die Anlagen über großzügige Gemeinschaftsküchen, Werkstätten und Innenhöfe. Im Alltag entsteht so unkomplizierte gegenseitige Hilfe: Ältere Bewohner passen stundenweise auf Kinder auf oder lesen vor, während jüngere Nachbarn schwere Einkäufe tragen oder bei Behördenformularen helfen.',
        correctHeadline: 'A',
        explanation: 'Text 1 stellt das Prinzip von Mehrgenerationen-Wohnprojekten vor.',
      },
      {
        number: 2,
        content:
          'Ob in Krankenhäusern, Kindertagesstätten oder Ingenieurbüros – in zahlreichen Branchen fehlen tausende qualifizierte Fachkräfte, obwohl viele engagierte Bewerberinnen mit im Ausland erworbenen Berufs- oder Hochschulabschlüssen bereits im Land leben. Eine zentrale Hürde bildeten bislang langwierige, unübersichtliche Prüfverfahren.\n\nÜber Jahre hinweg mussten Zeugnisse, Lehrpläne und Arbeitsnachweise beglaubigt, übersetzt und auf dem Postweg zwischen verschiedenen Landesbehörden verschickt werden, was oft viele Monate dauerte. Einheitliche digitale Anerkennungsportale sollen diesen Rückstau nun deutlich verringern: Antragstellende laden Unterlagen zentral hoch, verfolgen den Bearbeitungsstatus transparent online und erhalten durch automatisierte Abgleiche oft innerhalb weniger Wochen eine verbindliche Rückmeldung.',
        correctHeadline: 'C',
        explanation: 'Text 2 beschreibt die Digitalisierung der Berufsanerkennung.',
      },
      {
        number: 3,
        content:
          'Viele Beschäftigte erleben Phasen im Berufsleben, in denen das reguläre Pensum kaum mit familiären Verpflichtungen oder dem Wunsch nach intensiver Weiterbildung vereinbar ist. Klassischer Jahresurlaub reicht für eine monatelange Pflege von Angehörigen oder ein kompaktes Aufbaustudium nicht aus, während ein unbezahlter Ausstieg finanzielle Lücken reißt.\n\nModerne Tarifverträge ermöglichen deshalb zunehmend langfristige Lebensarbeitszeitkonten. Über Jahre hinweg lassen sich geleistete Überstunden, Schichtzuschläge oder Teile von Sonderprämien steuerfrei als Zeitguthaben ansparen. Beschäftigte nutzen dieses angesammelte Polster später bei laufendem Monatsgehalt für eine bezahlte Familienauszeit, ein Sabbatical zur beruflichen Neuorientierung oder einen gleitenden Übergang in den Ruhestand.',
        correctHeadline: 'E',
        explanation: 'Text 3 erläutert flexible Lebensarbeitszeitkonten.',
      },
      {
        number: 4,
        content:
          'Führungspositionen in Konzernen, Verbänden und Behörden galten lange Zeit als unvereinbar mit Teilzeitarbeit: Wer Verantwortung für Teams, Budgets und strategische Entscheidungen tragen wollte, musste praktisch rund um die Uhr verfügbar sein. Dadurch blieben viele qualifizierte Fachkräfte mit Sorgeaufgaben von Leitungsfunktionen ausgeschlossen.\n\nImmer häufiger setzen progressive Organisationen nun auf sogenanntes Topsharing, bei dem sich zwei erfahrene Managerinnen eine Abteilungsleitung teilen. Beide arbeiten jeweils rund dreißig Stunden pro Woche, nutzen gemeinsame digitale Projektakten und stimmen sich in festen wöchentlichen Übergabegesprächen eng ab. Unternehmen profitieren dabei nicht nur von höherer Zufriedenheit, sondern auch von doppelter Perspektive und verlässlicher Vertretung bei Urlaub oder Krankheit.',
        correctHeadline: 'F',
        explanation: 'Text 4 beschreibt geteilte Führungspositionen (Topsharing).',
      },
      {
        number: 5,
        content:
          'An vielen gewerblichen und technischen Berufsschulen fehlen seit Jahren dringend benötigte Lehrkräfte in Fächern wie Mechatronik, Elektrotechnik, Pflegepädagogik oder Softwareentwicklung. Weil reguläre Lehramtsstudiengänge allein den steigenden Bedarf kaum decken können, suchen Kultusministerien verstärkt nach neuen Wegen in den Schuldienst.\n\nSpezielle Programme für Quereinsteiger öffnen erfahrener Berufspraxis den Zugang ins Klassenzimmer: Diplom-Ingenieurinnen, IT-Fachleute oder Handwerksmeister absolvieren neben einer ersten Unterrichtstätigkeit eine kompakte pädagogische und didaktische Zusatzqualifikation. Nach einem begleiteten einjährigen Praxistraining unterrichten sie Berufsschüler besonders lebensnah und bringen aktuelles Wissen aus modernen Betrieben direkt in den Unterricht ein.',
        correctHeadline: 'H',
        explanation: 'Text 5 behandelt den Quereinstieg an Berufsschulen.',
      },
    ],
  },
  {
    id: 'c1-lesen1-psychologie-lernforschung',
    level: 'C1',
    category: 'lesen-1',
    title: 'Kognitionsforschung & Lernpsychologie',
    instructions:
      'Ordnen Sie den fünf Kurztexten (1–5) die am besten passende Überschrift (A–J) zu.',
    headlines: [
      { key: 'A', text: 'Verteiltes Lernen über mehrere Wochen schlägt nächtliches Pauken' },
      { key: 'B', text: 'Schlafmangel verbessert die Erinnerungsleistung an komplexe Formeln' },
      { key: 'C', text: 'Handschriftliche Notizen aktivieren tiefere Verarbeitungsprozesse' },
      { key: 'D', text: 'Multitasking am Bildschirm verdoppelt die Lesegeschwindigkeit' },
      { key: 'E', text: 'Kurze Spaziergänge im Grünen stellen die Aufmerksamkeitsspanne wieder her' },
      { key: 'F', text: 'Aktives Abrufen von Wissen festigt Gedächtnisspuren wirksamer als reines Lesen' },
      { key: 'G', text: 'Musik mit schnellen Texten erleichtert das Auswendiglernen neuer Vokabeln' },
      { key: 'H', text: 'Bewegungspausen im Schulunterricht senken das Unfallrisiko auf null' },
      { key: 'I', text: 'Fehleranalyse im Unterricht fördert nachhaltiges mathematisches Verständnis' },
      { key: 'J', text: 'Prüfungsangst tritt ausschließlich bei mündlichen Kolloquien auf' },
    ],
    texts: [
      {
        number: 1,
        content:
          'Kurz vor großen Zwischen- oder Abschlussprüfungen greifen viele Studierende auf ein altbekanntes Notprogramm zurück: Zehn Stunden Stoff werden mit viel Kaffee in einer einzigen Nachtschicht vor der Klausur auswendig gelernt. Auf den ersten Blick scheint diese Taktik sogar aufzugehen, weil am nächsten Morgen noch viele Begriffe abrufbar sind.\n\nKognitionspsychologische Experimente belegen jedoch eindrucksvoll, wie trügerisch dieser kurzfristige Erfolg ist: Bereits wenige Tage nach der Prüfung verblasst das unter Zeitdruck eingetrichterte Wissen rasant. Deutlich wirksamer ist das sogenannte verteilte Lernen, bei dem kürzere Übungseinheiten über mehrere Wochen im wachsenden Abstand wiederholt werden – die Gedächtnisspuren vernetzen sich stabil im Langzeitgedächtnis.',
        correctHeadline: 'A',
        explanation: 'Text 1 belegt den Vorteil von verteiltem Lernen gegenüber kurzfristigem Pauken.',
      },
      {
        number: 2,
        content:
          'In Hörsälen und Seminarräumen gehören aufgeklappte Laptops heute zum gewohnten Bild. Wer schnell auf der Tastatur tippt, kann selbst zügige Ausführungen von Dozierenden beinahe lückenlos mitschreiben und verlässt die Veranstaltung mit einem beeindruckend umfangreichen digitalen Protokoll.\n\nVergleichende Lernstudien offenbaren allerdings einen entscheidenden Nachteil dieser Bequemlichkeit: Weil das Tippen oft mechanisch erfolgt, bleiben die gesprochenen Inhalte an der Oberfläche, ohne tief verarbeitet zu werden. Wer hingegen mit Stift auf Papier oder einem digitalen Schreibtablet eigene Notizen anfertigt, kann gar nicht jedes Wort festhalten. Das Gehirn muss Kernaussagen sofort auswählen, verdichten und in eigene Worte umformulieren, was das Verständnis erheblich vertieft.',
        correctHeadline: 'C',
        explanation: 'Text 2 vergleicht das Mitschreiben per Hand mit wortwörtlichem Tippen.',
      },
      {
        number: 3,
        content:
          'Nach neunzig Minuten intensiver Bildschirmarbeit oder konzentrierter Literaturrecherche sinkt die Aufmerksamkeitsspanne spürbar, und Flüchtigkeitsfehler häufen sich. Viele Lernende greifen in der Pause automatisch zum Smartphone, überfliegen Nachrichtenportale oder beantworten Kurznachrichten, um den Kopf vermeintlich abzuschalten.\n\nUmweltpsychologen wiesen in Vergleichstests jedoch nach, dass ständige digitale Reize das Arbeitsgedächtnis weiter belasten, statt es zu entlasten. Bereits ein zwanzigminütiger Spaziergang durch einen Stadtpark oder entlang eines begrünten Flussufers stellt die kognitive Leistungsfähigkeit wesentlich schneller wieder her: Natürliche Eindrücke lassen die Aufmerksamkeit sanft schweifen, senken das Stresshormon Cortisol und steigern die Konzentration im anschließenden Lernblock.',
        correctHeadline: 'E',
        explanation: 'Text 3 zeigt die Erholungswirkung kurzer Naturspaziergänge.',
      },
      {
        number: 4,
        content:
          'Beim Vorbereiten auf anspruchsvolle Fachtests lesen viele Studierende dieselben Lehrbuchkapitel drei- oder viermal hintereinander durch und streichen wichtige Passagen sorgfältig mit Leuchtstift an. Da ihnen die Formulierungen beim wiederholten Lesen immer bekannter vorkommen, entsteht eine trügerische Lernillusion: Man glaubt, den Stoff sicher zu beherrschen.\n\nGedächtnisforscher empfehlen stattdessen das aktive Abrufen, auch als Testing-Effekt bekannt. Deutlich wirksamer als passives Wiederlesen ist es, das Buch nach einem Abschnitt zu schließen, frei auf einem leeren Blatt zusammenzufassen und sich gezielte Verständnisfragen zu stellen. Gerade die geistige Anstrengung beim Suchen nach der Antwort festigt neuronale Verbindungen nachhaltig.',
        correctHeadline: 'F',
        explanation: 'Text 4 beschreibt den sogenannten Testing-Effekt (aktives Abrufen).',
      },
      {
        number: 5,
        content:
          'Im traditionellen Schul- und Hochschulunterricht werden Rechen- oder Argumentationsfehler häufig mit einem schnellen roten Strich abgehakt und möglichst rasch zugunsten der Musterlösung übergangen. Aus Angst vor Blamage scheuen sich viele Lernende deshalb, unfertige Überlegungen laut auszusprechen.\n\nFachdidaktikerinnen plädieren dagegen für eine bewusste Fehlerkultur als Motor nachhaltigen Verstehens. Wenn Lehrkräfte typische Fehlannahmen gezielt aufgreifen und gemeinsam im Plenum diskutieren, warum eine scheinbar plausible Abkürzung in die Irre führt, entdecken Schülerinnen die zugrunde liegende Struktur viel klarer. Wer selbst begründen kann, weshalb ein Lösungsweg scheitert, vermeidet denselben Denkfehler in zukünftigen Prüfungen dauerhaft.',
        correctHeadline: 'I',
        explanation: 'Text 5 zeigt die Bedeutung konstruktiver Fehleranalyse.',
      },
    ],
  },

  // ==========================================
  // C1 LESEN TEIL 2 (Zusätzliche Themen)
  // ==========================================
  {
    id: 'c1-lesen2-mikroplastik',
    level: 'C1',
    category: 'lesen-2',
    title: 'Mikroplastik in Binnengewässern',
    subtitle: 'Quellen, Transportwege und moderne Filtertechnologien in Kläranlagen',
    paragraphs: [
      'Wenn in öffentlichen Nachrichtenberichten und globalen Umweltkampagnen von Kunststoffabfällen die Rede ist, richten sich Blicke und Fernsehkameras fast reflexartig auf gewaltige treibende Müllteppiche in fernen tropischen Ozeanen. Umweltchemiker, Hydrologen und Gewässerökologinnen untersuchen jedoch seit Jahren mit ebenso großer Sorge ein weitaus unauffälligeres Phänomen direkt vor unserer eigenen Haustür: europäische Flüsse, Trinkwasser-Talsperren, Binnenseen und ufernahe Grundwasserleiter. Winzige Kunststoffpartikel unter fünf Millimetern Größe – in der Fachwelt als primäres und sekundäres Mikroplastik bezeichnet – gelangen längst nicht nur durch achtlos am Ufer zurückgelassene Getränkeflaschen oder zerrissene Einkaufstüten in heimische Ökosysteme.',
      'Systematische, über mehrere Jahre laufende Messkampagnen großer europäischer Forschungsverbünde liefern heute ein erstaunlich präzises Bild der tatsächlichen Eintragswege in Binnengewässer. Demnach bilden zwei ganz alltägliche zivilisatorische Quellen zusammen den weitaus größten Massenanteil: Zum einen entsteht beim kontinuierlichen Abrollen von Autoreifen auf rauem Straßenbelag jährlich tausendfach feinster Gummi-, Ruß- und Polymerabrieb, der vom nächsten kräftigen Regenschauer rasch in die Straßenkanalisation und Regenrückhaltebecken gespült wird. Zum anderen lösen sich bei nahezu jedem einzelnen Waschgang in privaten Haushalten hunderttausende mikroskopisch feine Synthetikfasern aus moderner Sport-, Fleece- und Funktionskleidung aus Polyester oder Polyamid und wandern über das häusliche Abwasser direkt weiter in kommunale Klärwerke.',
      'Eine zusätzliche, lokal oft stark konzentrierte Quelle bilden zudem der versehentliche Verlust roher industrieller Kunststoffpellets beim Bahn- oder Schiffsumschlag in Binnenhäfen sowie der großflächige Einsatz dünner landwirtschaftlicher Mulchfolien auf Gemüsefeldern, die unter jahrelanger UV-Sonneneinstrahlung spröde werden, in winzige Flocken zerfallen und langsam in tiefere Bodenschichten einwandern. Einmal in Fließgewässer oder ruhige Seen gelangt, verhalten sich die verschiedenartigen Partikel je nach Materialdichte und Biofilmbewuchs höchst unterschiedlich: Leichtere Teilchen treiben nahe der Wasseroberfläche, während schwerere Fasern langsam absinken und sich über Jahrzehnte im Flusssediment anreichern, wo sie regelmäßig von Filtrierern wie Muscheln, Insektenlarven und jungen Fischen mit der Nahrung aufgenommen werden.',
      'Wie effektiv die bestehende kommunale Abwassertechnik diesen fortlaufenden Zustrom bremst, prüfen spezialisierte Ingenieurteams derzeit an zahlreichen stark belasteten Flussabschnitten. Moderne dreistufige Klärwerke halten zwar bereits deutlich über neunzig Prozent der größeren Mikroplastik-Partikel zuverlässig mechanisch und biologisch im abgesetzten Klärschlamm zurück – was allerdings bei landwirtschaftlicher Verwertung desselben Schlamms neue Rückführungsfragen auf dem Acker aufwirft. Problematisch für Gewässer bleiben jedoch erstens winzige Fragmente im unteren Mikrometerbereich, die selbst feinste Rechen und Nachklärbecken ungehindert passieren, sowie zweitens heftige Starkregenereignisse, bei denen überlastete Mischwasserkanäle ungefiltert direkt über Entlastungsbauwerke in Flüsse überlaufen können.',
      'Um selbst kleinste Schwebstoffe, Arzneimittelrückstände und synthetische Fasern verlässlich zurückzuhalten, erproben moderne Pilotanlagen am Bodensee, am Niederrhein und im Ruhrgebiet derzeit eine aufwendige vierte Reinigungsstufe aus granulierten Aktivkohlefiltern, gezielter Ozonung und hochfeinen Ultrafiltrationsmembranen. Erste mehrjährige Messreihen belegen zwar eindrucksvoll eine drastische Verringerung der Partikelkonzentration im gereinigten Ablaufwasser, doch der flächendeckende bauliche Umbau tausender mittlerer und kleiner Klärwerke geht mit enormen kommunalen Investitionskosten und einem spürbar erhöhten Energieverbrauch einher.',
      'Umweltwissenschaftler und Wasserwirtschaftsverbände betonen deshalb übereinstimmend, dass selbst hochmoderne nachgeschaltete Filtertechnik am Ende des Abwasserrohrs allein keine dauerhaft tragfähige Lösung darstellt. Entscheidend bleibt vielmehr, den kritischen Eintrag bereits konsequent an seiner jeweiligen Quelle zu reduzieren – etwa durch abriebärmere, langlebige Reifenmischungen, dezentrale Filteranlagen für stark befahrene Straßenabflüsse sowie gesetzlich vorgeschriebene Mikrofaserfilter direkt in neuen Haushaltswaschmaschinen. Erst im intelligenten Zusammenspiel aus technischer Nachrüstung und präventiver Produktgestaltung lassen sich empfindliche Binnengewässer langfristig wirksam entlasten.',
    ],
    questions: [
      {
        number: 1,
        prompt: 'Was stellen Umweltchemiker bei europäischen Flüssen und Seen fest?',
        options: [
          { key: 'a', text: 'Mikroplastik entsteht dort fast ausschließlich durch weggeworfene Flaschen.' },
          { key: 'b', text: 'Reifenabrieb und Textilfasern bilden zentrale Quellen für Partikel.' },
          { key: 'c', text: 'Binnengewässer sind im Gegensatz zu Ozeanen völlig frei von Plastik.' },
        ],
        correct: 'b',
        explanation: 'Reifenabrieb und Synthetikfasern aus der Wäsche gehören zu den Hauptquellen.',
      },
      {
        number: 2,
        prompt: 'Wie wirksam sind klassische dreistufige Kläranlagen bei Mikroplastik?',
        options: [
          { key: 'a', text: 'Sie filtern den Großteil heraus, lassen aber kleinste Fragmente passieren.' },
          { key: 'b', text: 'Sie entfernen 100 Prozent aller Kunststoffe ohne Zusatztechnik.' },
          { key: 'c', text: 'Sie leiten sämtlichen Klärschlamm ungefiltert in den Fluss.' },
        ],
        correct: 'a',
        explanation: 'Über 90 % werden zurückgehalten, doch winzige Fragmente passieren weiterhin.',
      },
      {
        number: 3,
        prompt: 'Welche Schlussfolgerung ziehen Experten für eine nachhaltige Lösung?',
        options: [
          { key: 'a', text: 'Allein neue Klärwerks-Membranen reichen problemlos aus.' },
          { key: 'b', text: 'Neben besserer Filterung muss der Eintrag an der Quelle reduziert werden.' },
          { key: 'c', text: 'Funktionskleidung sollte in Europa verboten werden.' },
        ],
        correct: 'b',
        explanation: 'Abriebärmere Reifen und Filter in Waschmaschinen müssen die Klärtechnik ergänzen.',
      },
    ],
  },
  {
    id: 'c1-lesen2-stadtarchitektur',
    level: 'C1',
    category: 'lesen-2',
    title: 'Umbaukultur statt Abriss in der Architektur',
    subtitle: 'Warum Architekten bestehende Gebäude als wertvolle Rohstoffspeicher betrachten',
    paragraphs: [
      'Jahrzehntelang folgte die europäische Bau- und Immobilienbranche einem scheinbar unumstößlichen wirtschaftlichen Standardmuster: Sobald Bürogebäude, ältere Kaufhäuser, Verwaltungsbauten oder ehemalige Fabrikhallen aus den 1960er- und 1970er-Jahren nicht mehr den jeweils aktuellen Vorstellungen von Raumaufteilung, Energieeffizienz oder repräsentativer Fassadengestaltung entsprachen, rückten kurzerhand Abrissbagger an, um Baufreiheit für glänzende gläserne Neubauten zu schaffen. Angesichts des gewaltigen globalen Rohstoffbedarfs an Bausand sowie der enormen CO2-Emissionen bei der energieintensiven Herstellung von Zementklinker, Beton und Baustahl gerät diese gedankenlose Wegwerfmentalität im Bausektor jedoch zunehmend in die grundsätzliche Kritik von Klimaforschern, Ökonomen und engagierten Stadtplanerinnen.',
      'Im Mittelpunkt dieser fachlichen Debatte steht ein Schlüsselbegriff, der außerhalb von Architekturfakultäten lange Zeit kaum Beachtung fand: die sogenannte graue Energie eines bestehenden Bauwerks. Gemeint ist jene gewaltige Energiemenge, die bereits vor Jahrzehnten für die Gewinnung von Sand, Kalkstein und Eisenerz im Tagebau, deren industrielle Hochtemperaturverarbeitung zu Baustoffen, den Schwerlasttransport zur Baustelle sowie die eigentliche Errichtung des Gebäudes aufgewendet werden musste. Werden ein statisch völlig intaktes Betonskelett oder solide gemauerte Geschossdecken vorzeitig abgerissen, wird genau diese historisch investierte Energie buchstäblich auf Bauschuttdeponien vernichtet – und beim anschließenden Ersatzneubau unter neuen Emissionen ein zweites Mal verbraucht.',
      'Detaillierte Lebenszyklusanalysen führender technischer Universitäten belegen das beeindruckende Ausmaß dieses Einsparpotenzials heute mit klaren Zahlen: Bleiben tragende Stützen, tiefe Fundamente, Aufzugskerne und Geschossdecken eines Bestandsgebäudes erhalten und werden gezielt statisch sowie energetisch ertüchtigt, lassen sich im direkten Vergleich zu einem flächengleichen Ersatzneubau bis zu sechzig Prozent der gesamten Treibhausgasemissionen dauerhaft vermeiden. Gleichzeitig schont der konsequente Erhalt des vorhandenen Rohbaus knappe Deponieflächen und erspart umliegenden Anwohnerinnen und kleinen Gewerbetreibenden in dicht bebauten Innenstädten Monate voller Lärm, Feinstaub und schwerem Abbruchverkehr.',
      'Hartnäckige Vorurteile, wonach umgebaute Nachkriegsarchitektur gestalterisch zwangsläufig dunkel, unflexibel oder wenig einladend bleibe, widerlegen mutige Architekturbüros in Zürich, Berlin, Wien und Basel mittlerweile mit viel beachteten und preisgekrönten Projekten. Tiefe ehemalige Warenhäuser erhalten durch präzise eingeschnittene, begrünte Lichthöfe überraschend helle, kommunikative Arbeitswelten, während auf bestehende Flachdächer leichte, industriell vorgefertigte Holzhybrid-Geschosse aufgesetzt werden, die dringend benötigten städtischen Wohnraum schaffen, ohne einen einzigen weiteren Quadratmeter Naturboden zu versiegeln.',
      'Dennoch stößt die neue Umbaukultur im behördlichen Genehmigungsalltag nach wie vor häufig auf erhebliche strukturelle und juristische Hindernisse. Viele historisch gewachsene Landesbauordnungen, strenge Brandschutzvorgaben und schematische Schallschutzrichtlinien orientieren sich nämlich nach wie vor stillschweigend am Idealbild eines völlig frei geplanten Neubaus auf der grünen Wiese. Bestehende lichte Deckenhöhen oder minimal schmalere denkmalgeschützte Treppenhäuser verfehlen starre aktuelle Normwerte mitunter um wenige Zentimeter, was aufwendige Sonderkonstruktionen erzwingt oder Investoren aus Angst vor Haftungsrisiken doch wieder zurück zum scheinbar einfacheren Abriss treibt.',
      'Architektenkammern, Bauingenieurverbände und Umweltorganisationen fordern deshalb seit Längerem ein mutiges Umdenken in Baugesetzgebung und Förderpolitik: Amtliche Bauvorschriften sollten Bestandsbauten künftig flexibel, einzelfallbezogen und schutzzielorientiert bewerten, statt schematisch perfekte Neubaumaßstäbe an gewachsene Substanz anzulegen. Darüber hinaus plädieren Fachleute dafür, öffentliche Steueranreize und zinsgünstige Förderkredite konsequent am behutsamen Weiterbauen vorhandener Substanz auszurichten, damit Umnutzung und Sanierung endlich zum wirtschaftlichen Regelfall unserer Städte werden.',
    ],
    questions: [
      {
        number: 1,
        prompt: 'Was versteht der Text unter „grauer Energie“ eines Gebäudes?',
        options: [
          { key: 'a', text: 'Den Stromverbrauch der Heizungsanlage im Winter.' },
          { key: 'b', text: 'Die Energie, die bereits für Herstellung und Bau aufgewendet wurde.' },
          { key: 'c', text: 'Den Energieverlust durch ungedämmte Glasfassaden.' },
        ],
        correct: 'b',
        explanation: 'Graue Energie umfasst den Aufwand für Materialgewinnung, Transport und Bau.',
      },
      {
        number: 2,
        prompt: 'Welcher Vorteil entsteht, wenn tragende Strukturen erhalten bleiben?',
        options: [
          { key: 'a', text: 'Es lassen sich mehr als die Hälfte der Neubau-Emissionen vermeiden.' },
          { key: 'b', text: 'Die Bauzeit verlängert sich grundsätzlich um fünf Jahre.' },
          { key: 'c', text: 'Es werden keine Architekten mehr für den Umbau benötigt.' },
        ],
        correct: 'a',
        explanation: 'Bis zu 60 % der Emissionen können gegenüber einem Neubau eingespart werden.',
      },
      {
        number: 3,
        prompt: 'Was fordern Fachleute für die Förderung der Umbaukultur?',
        options: [
          { key: 'a', text: 'Ein vollständiges Verbot von Holz im Geschossbau.' },
          { key: 'b', text: 'Flexiblere Bauvorschriften für bestehende Gebäude.' },
          { key: 'c', text: 'Den Abriss aller Kaufhäuser aus den 1970er-Jahren.' },
        ],
        correct: 'b',
        explanation: 'Vorschriften sollten Bestandsbauten flexibel bewerten statt starrer Neubau-Normen.',
      },
    ],
  },

  // ==========================================
  // C1 LESEN TEIL 3 (Zusätzliches Thema)
  // ==========================================
  {
    id: 'c1-lesen3-kongresse-forschung',
    level: 'C1',
    category: 'lesen-3',
    title: 'Fachtagungen, Forschungsprojekte & Kulturförderung',
    instructions:
      'Ordnen Sie die zehn Situationen (1–10) den passenden Ausschreibungen (A–L) zu. Falls nichts passt, wählen Sie X.',
    situations: [
      {
        number: 1,
        text: 'Sie möchten als freier Wissenschaftsjournalist ein dreimonatiges Recherchestipendium für ein Klimaprojekt beantragen.',
        correctAd: 'B',
        explanation: 'Ausschreibung B fördert genau mehrmonatige Recherchen freier Wissenschaftsjournalisten.',
      },
      {
        number: 2,
        text: 'Ihr Institut sucht ein Förderprogramm zur Anschaffung energieeffizienter Labor-Kühlschränke.',
        correctAd: 'E',
        explanation: 'Ausschreibung E (GreenLab Fonds) bezuschusst stromsparende Laborgeräte.',
      },
      {
        number: 3,
        text: 'Sie suchen eine mehrtägige Konferenz über europäisches Urheberrecht im Oktober in München.',
        correctAd: 'X',
        explanation: 'Konferenz A behandelt Medizinrecht in Wien; Urheberrecht in München wird nicht angeboten.',
      },
      {
        number: 4,
        text: 'Eine junge Künstlerin möchte ihre Klanginstallation im Rahmen eines öffentlichen Stadtfestivals präsentieren.',
        correctAd: 'D',
        explanation: 'Ausschreibung D sucht experimentelle Klang- und Lichtkunst für das Herbstfestival.',
      },
      {
        number: 5,
        text: 'Sie möchten Ihre Dissertation in einem wissenschaftlichen Open-Access-Verlag ohne hohe Druckkostenzuschüsse publizieren.',
        correctAd: 'G',
        explanation: 'Ausschreibung G übernimmt Publikationskosten für Open-Access-Dissertationen.',
      },
      {
        number: 6,
        text: 'Ein Forschungsteam sucht kostenlose Übersetzung eines 200-seitigen Buches ins Japanische.',
        correctAd: 'X',
        explanation: 'Keines der Programme finanziert 200-seitige Übersetzungen ins Japanische.',
      },
      {
        number: 7,
        text: 'Sie planen ein Citizen-Science-Projekt mit Bürgerinnen zur Vogelzählung und suchen eine Anschubfinanzierung.',
        correctAd: 'C',
        explanation: 'Ausschreibung C unterstützt bürgerwissenschaftliche Umweltprojekte.',
      },
      {
        number: 8,
        text: 'Sie suchen einen Workshop, der Doktorandinnen auf Führungsaufgaben in außeruniversitären Unternehmen vorbereitet.',
        correctAd: 'F',
        explanation: 'Ausschreibung F richtet sich an Promovierende mit Karriereziel Wirtschaft.',
      },
      {
        number: 9,
        text: 'Ein Museum möchte barrierefreie Tastmodelle für sehbehinderte Besucher anfertigen lassen und sucht Fördergelder.',
        correctAd: 'H',
        explanation: 'Ausschreibung H fördert inklusive Ausstellungselemente in Museen.',
      },
      {
        number: 10,
        text: 'Sie möchten im Rahmen eines Rechtskongresses in Wien über medizinische Haftungsfragen diskutieren.',
        correctAd: 'A',
        explanation: 'Ausschreibung A lädt zum Symposium für Medizin- und Gesundheitsrecht in Wien.',
      },
    ],
    ads: [
      {
        key: 'A',
        headline: 'Wiener Symposium für Medizinrecht',
        body: '14.–16. November an der Universität Wien: Dreitägiger Fachkongress zu Patientenrechten, grenzüberschreitender Telemedizin, elektronischer Patientenakte und ärztlicher Haftung im europäischen Vergleich. Plenarvorträge, juristische Panels und Diskussionsrunden für Juristinnen, Ärztinnen und Ethikkommissionen. Tagungsgebühr inkl. Pausenverpflegung: 180 Euro.',
      },
      {
        key: 'B',
        headline: 'Recherchefonds Umwelt- und Wissenschaftsjournalismus',
        body: 'Freie Wissenschaftsjournalistinnen, Datenreporter und Sachbuchautorinnen aus dem deutschsprachigen Raum können sich ab sofort für zwei- bis viermonatige Stipendien (dotiert mit je 2.800 Euro pro Monat) zur vertieften Klimarecherche bewerben. Gefördert werden unabhängige Reportagen, Audio-Serien und datenbasierte Dossiers ohne Vorgabe bestimmter Verlage.',
      },
      {
        key: 'C',
        headline: 'Impulsprogramm Citizen Science',
        body: 'Die Stiftung Wissenschaft & Natur fördert Kooperationen zwischen Forschungsinstituten, Vereinen und engagierten Bürgerinnen – beispielsweise bei systematischen Vogelzählungen, Gewässeranalysen oder regionaler Biodiversitätsforschung. Anschubfinanzierung zwischen 5.000 und 25.000 Euro für Ausrüstung, digitale Erfassung und Workshops. Antragsfrist: 15. Dezember.',
      },
      {
        key: 'D',
        headline: 'Open Call: Klangräume im Herbstfestival',
        body: 'Für das diesjährige interdisziplinäre Stadtfestival im Oktober werden experimentelle Klang-, Akustik- und Lichtinstallationen für öffentliche Plätze, Passagen und Innenhöfe gesucht. Aufstrebende Künstlerinnen erhalten einen Produktionszuschuss von bis zu 4.000 Euro sowie technische Unterstützung beim Aufbau vor Ort.',
      },
      {
        key: 'E',
        headline: 'GreenLab-Initiative für Hochschulen',
        body: 'Das Bundesprogramm unterstützt Universitäts- und Forschungsinstitute mit Investitionszuschüssen von bis zu 50 % bei der Modernisierung energieintensiver Infrastruktur – insbesondere beim Austausch veralteter Tiefkühlgeräte, Ultratiefkühlschränke und Laborlüftungen gegen stromsparende Modelle. Anträge durch Institutsleitungen jederzeit online einreichbar.',
      },
      {
        key: 'F',
        headline: 'Career Bridge: Von der Promotion ins Management',
        body: 'Dreitägiges Intensivseminar (18.–20. Oktober, Campus West) speziell für Doktorandinnen und Postdocs aller Fachrichtungen mit Karriereziel Wirtschaft oder Verwaltung: agile Projektführung, Verhandlungsstrategien beim Berufseinstieg und souveräne Führung ohne disziplinarische Vorgesetztenfunktion. Maximal 14 Teilnehmende; Gebühr 95 Euro.',
      },
      {
        key: 'G',
        headline: 'Publikationsfonds Open Science',
        body: 'Der hochschulübergreifende Publikationsfonds übernimmt bis zu 100 % der Verlags- und Bearbeitungsgebühren für mit „magna“ oder „summa cum laude“ bewertete Dissertationen, die nach Begutachtung frei zugänglich als Open-Access-Monographie im Netz veröffentlicht werden. Einreichung der Gutachten zusammen mit dem Verlagsangebot möglich.',
      },
      {
        key: 'H',
        headline: 'Kultur inklusiv — Förderlinie Museen',
        body: 'Städtische Museen, Ausstellungshäuser und Gedenkstätten erhalten gezielte Fördermittel bis 30.000 Euro für die Umsetzung barrierefreier Vermittlungsformate: Anfertigung von taktilen Tastmodellen für sehbehinderte Besucherinnen, mehrsprachige Audiodeskriptionen, Führungen in Gebärdensprache sowie Informationstexte in Leichter Sprache.',
      },
      {
        key: 'I',
        headline: 'Sommerakademie Alte Musik',
        body: 'Zweiwöchige Meisterkurse für historisches Cembalo, Barockvioline, Laute und Kammermusikensemble auf Schloss Weinberg in Oberösterreich. Renommierte Dozentinnen arbeiten täglich intensiv mit fortgeschrittenen Musikstudierenden; Abschlusskonzert im barocken Festsaal inklusive Übernachtungsmöglichkeit im Gästehaus.',
      },
      {
        key: 'J',
        headline: 'Architekturpreis Holzbau Süd',
        body: 'Der jährliche Architekturwettbewerb prämiert beispielhafte mehrgeschossige Wohn-, Schul- und Gewerbebauten aus regionalem Holz in Süddeutschland, Österreich und der Schweiz. Eingereicht werden können fertiggestellte Objekte der letzten drei Jahre; Preisgeld insgesamt 20.000 Euro.',
      },
      {
        key: 'K',
        headline: 'Sprachkurs Niederländisch Intensiv',
        body: 'Vierwöchiger Online-Abendkurs für Studierende und Berufstätige ohne Vorkenntnisse (Niveau A1), montags bis donnerstags jeweils 18:00–20:00 Uhr live per Video. Schwerpunkt auf alltagsnahem Sprechen, Hörverständnis und kultureller Orientierung für geplante Praktika oder Aufenthalte in den Niederlanden.',
      },
      {
        key: 'L',
        headline: 'Regionales Startup-Treffen',
        body: 'Monatlicher offener Austausch für Gründerinnen und junge Selbstständige aus Handwerk, Design und nachhaltigem Gewerbe jeden letzten Dienstag ab 19:00 Uhr im Werkhof-Café. Kurze Erfahrungsimpulse zu Buchhaltung und Kundengewinnung, danach entspanntes Netzwerken ohne Anmeldung.',
      },
    ],
  },

  // ==========================================
  // C1 SPRACHBAUSTEINE TEIL 1 (Zusätzliche Themen)
  // ==========================================
  {
    id: 'c1-sb1-gutachten',
    level: 'C1',
    category: 'sprachbausteine-1',
    title: 'Gutachten zu kommunalen Klimaschutzmaßnahmen',
    salutation: 'Sehr geehrter Herr Oberbürgermeister,',
    paragraphs: [
      'wunschgemäß legen wir Ihnen hiermit unsere fachliche Einschätzung zum Entwurf des kommunalen Klimaschutzkonzepts vor, {{1}} wir insbesondere die geplanten Maßnahmen im Gebäudesektor beleuchtet haben.',
      'Positiv hervorzuheben ist der Ansatz, öffentliche Liegenschaften bis 2035 schrittweise klimaneutral zu sanieren. Damit dieses ambitionierte Ziel nicht an personellen Engpässen {{2}}, empfehlen wir jedoch den zeitnahen Aufbau einer zentralen Koordinierungsstelle im Bauamt.',
      'Hinsichtlich der geplanten Förderprogramme für private Hauseigentümer geben wir zu bedenken, {{3}} pauschale Zuschüsse oft vorwiegend wohlhabende Haushalte erreichen. Zielführender wäre eine soziale Staffelung, {{4}} auch Eigentümer mit geringerem Einkommen von der energetischen Modernisierung profitieren.',
      'Darüber hinaus erscheint es ratsam, den Ausbau der Fernwärmenetze eng {{5}} der kommunalen Verkehrsplanung abzustimmen, um mehrfache Straßenaufbrüche zu vermeiden. Für eine vertiefende Präsentation der Ergebnisse {{6}} dem Umweltausschuss stehen wir Ihnen gern zur Verfügung.',
    ],
    closing: 'Mit freundlichen Grüßen\nDr. Hannah Seidel · Institut für Stadtökologie',
    gaps: [
      {
        number: 1,
        options: [
          { key: 'a', text: 'wobei' },
          { key: 'b', text: 'weshalb' },
          { key: 'c', text: 'wogegen' },
        ],
        correct: 'a',
        explanation: 'Begleitender Aspekt innerhalb des Gutachtens: „wobei wir ... beleuchtet haben“.',
      },
      {
        number: 2,
        options: [
          { key: 'a', text: 'scheitert' },
          { key: 'b', text: 'bricht' },
          { key: 'c', text: 'verfehlt' },
        ],
        correct: 'a',
        explanation: 'Feste Verbindung: „an etwas scheitern“.',
      },
      {
        number: 3,
        options: [
          { key: 'a', text: 'dass' },
          { key: 'b', text: 'ob' },
          { key: 'c', text: 'falls' },
        ],
        correct: 'a',
        explanation: 'Inhaltssatz nach „zu bedenken geben“: „dass“.',
      },
      {
        number: 4,
        options: [
          { key: 'a', text: 'durch die' },
          { key: 'b', text: 'ohne die' },
          { key: 'c', text: 'gegen die' },
        ],
        correct: 'a',
        explanation: 'Relativsatz auf „eine soziale Staffelung“: „durch die auch Eigentümer ... profitieren“.',
      },
      {
        number: 5,
        options: [
          { key: 'a', text: 'mit' },
          { key: 'b', text: 'auf' },
          { key: 'c', text: 'über' },
        ],
        correct: 'a',
        explanation: '„etwas mit etwas abstimmen“.',
      },
      {
        number: 6,
        options: [
          { key: 'a', text: 'vor' },
          { key: 'b', text: 'an' },
          { key: 'c', text: 'zu' },
        ],
        correct: 'a',
        explanation: '„vor dem Umweltausschuss präsentieren“.',
      },
    ],
  },
  {
    id: 'c1-sb1-verlagslektorat',
    level: 'C1',
    category: 'sprachbausteine-1',
    title: 'Manuskriptprüfung — Antwort des Wissenschaftsverlags',
    salutation: 'Sehr geehrte Frau Dr. Köhler,',
    paragraphs: [
      'vielen Dank für die Zusendung Ihres Manuskripts zum Thema „Algorithmische Gerechtigkeit“, {{1}} wir in unserer Redaktionskonferenz ausführlich besprochen haben.',
      'Die theoretische Herleitung sowie die ausgewählten Fallstudien aus der Verwaltungspraxis haben uns inhaltlich sehr überzeugt. Bevor wir Ihnen jedoch einen Verlagsvertrag unterbreiten können, möchten wir Sie {{2}} einige strukturelle Überarbeitungen bitten.',
      'Insbesondere das vierte Kapitel fällt im Vergleich zu den übrigen Abschnitten deutlich knapper {{3}}. Hier wäre es wünschenswert, die europäische Rechtslage noch etwas präziser {{4}} stellen, damit auch Leserinnen ohne juristisches Vorwissen den Argumenten folgen können.',
      'Sofern Sie sich eine entsprechende Erweiterung bis Ende August vorstellen können, {{5}} wir die Veröffentlichung bereits für unser Herbstprogramm vorsehen. Über eine kurze Rückmeldung zu unserem Vorschlag würden wir uns sehr {{6}}.',
    ],
    closing: 'Mit besten Grüßen\nFlorian Beck · Lektorat Gesellschaft & Recht',
    gaps: [
      {
        number: 1,
        options: [
          { key: 'a', text: 'das' },
          { key: 'b', text: 'den' },
          { key: 'c', text: 'dem' },
        ],
        correct: 'a',
        explanation: 'Akkusativ Singular Neutrum („das Manuskript“): „das wir besprochen haben“.',
      },
      {
        number: 2,
        options: [
          { key: 'a', text: 'um' },
          { key: 'b', text: 'für' },
          { key: 'c', text: 'über' },
        ],
        correct: 'a',
        explanation: 'Feste Präposition: „jemanden um etwas bitten“.',
      },
      {
        number: 3,
        options: [
          { key: 'a', text: 'aus' },
          { key: 'b', text: 'ab' },
          { key: 'c', text: 'ein' },
        ],
        correct: 'a',
        explanation: 'Trennbares Verb „knapp ausfallen“ -> „fällt knapper aus“.',
      },
      {
        number: 4,
        options: [
          { key: 'a', text: 'darzu-' },
          { key: 'b', text: 'vorzu-' },
          { key: 'c', text: 'herzu-' },
        ],
        correct: 'a',
        explanation: '„etwas präziser darzustellen“ (darstellen).',
      },
      {
        number: 5,
        options: [
          { key: 'a', text: 'könnten' },
          { key: 'b', text: 'müssen' },
          { key: 'c', text: 'sollen' },
        ],
        correct: 'a',
        explanation: 'Höfliches Angebot im Konjunktiv II: „könnten wir ... vorsehen“.',
      },
      {
        number: 6,
        options: [
          { key: 'a', text: 'freuen' },
          { key: 'b', text: 'danken' },
          { key: 'c', text: 'wünschen' },
        ],
        correct: 'a',
        explanation: '„sich über eine Rückmeldung freuen“.',
      },
    ],
  },

  // ==========================================
  // C1 SPRACHBAUSTEINE TEIL 2 (Zusätzliche Themen)
  // ==========================================
  {
    id: 'c1-sb2-kinder-bilingual',
    level: 'C1',
    category: 'sprachbausteine-2',
    title: 'Mehrsprachige Erziehung im frühen Kindesalter',
    paragraphs: [
      'Lange Zeit hielt sich das Vorurteil, dass Kinder durch zwei Familiensprachen sprachlich überfordert würden. Aktuelle Studien der Entwicklungspsychologie widerlegen diese Annahme jedoch eindeutig, {{1}} das kindliche Gehirn unterschiedliche Lautsysteme erstaunlich mühelos auseinanderhält.',
      'Entscheidend für den Erfolg ist weniger eine starre Regelung, {{2}} ein regelmäßiger und lebendiger Austausch in beiden Sprachen. Wenn Kinder spüren, dass jede Sprache im Alltag tatsächlich gebraucht wird, entwickeln sie ganz natürlich ein Gespür dafür, {{3}} wem sie welches Idiom sprechen.',
      'Gelegentliches Mischen von Wörtern innerhalb eines Satzes deutet keineswegs auf Verwirrung {{4}}. Vielmehr nutzen Kinder gezielt das passende Wort aus ihrem gesamten Wortschatz, {{5}} sich präzise auszudrücken. Eltern sollten solche Übergangsphasen gelassen begleiten, {{6}} Druck auszuüben.',
    ],
    wordBank: [
      'zumal',
      'sondern',
      'mit',
      'hin',
      'um',
      'ohne',
      'obwohl',
      'auf',
      'damit',
      'weil',
    ],
    solutions: {
      1: 'zumal',
      2: 'sondern',
      3: 'mit',
      4: 'hin',
      5: 'um',
      6: 'ohne',
    },
    explanations: {
      1: 'Verstärkende Begründung: „zumal das Gehirn ... auseinanderhält“.',
      2: '„weniger ..., sondern ...“.',
      3: '„mit jemandem sprechen“ -> „mit wem sie sprechen“.',
      4: 'Trennbares Verb „hindeuten auf“ -> „deutet auf Verwirrung hin“.',
      5: 'Finalsatz mit Infinitiv: „um sich auszudrücken“.',
      6: '„ohne Druck auszuüben“.',
    },
  },
  {
    id: 'c1-sb2-museum-digital',
    level: 'C1',
    category: 'sprachbausteine-2',
    title: 'Digitale Sammlungen in Kunstmuseen',
    paragraphs: [
      'Viele bedeutende Museen öffnen ihre Depots zunehmend im Internet, {{1}} hunderttausende Gemälde und Grafiken meist im Verborgenen lagern. Hochauflösende Scans ermöglichen es Forschenden wie Kunstinteressierten weltweit, feinste Pinselstriche am Bildschirm zu betrachten, {{2}} ein Flugticket buchen zu müssen.',
      'Gleichwohl befürchten manche Kuratoren, dass virtuelle Rundgänge das reale Besuchserlebnis verdrängen könnten. Erfahrungen aus Amsterdam und Wien zeigen jedoch das Gegenteil: Wer ein Kunstwerk zunächst digital entdeckt, entwickelt häufig erst recht den Wunsch, {{3}} dem Original zu stehen. {{4}} dienen Online-Archive als Brücke zu neuem Publikum, {{5}} klassische Ausstellungen weiterhin durch ihre räumliche Atmosphäre faszinieren.',
    ],
    wordBank: [
      'obgleich',
      'ohne',
      'vor',
      'Somit',
      'während',
      'weil',
      'trotz',
      'hinter',
      'denn',
      'damit',
    ],
    solutions: {
      1: 'obgleich',
      2: 'ohne',
      3: 'vor',
      4: 'Somit',
      5: 'während',
    },
    explanations: {
      1: 'Konzessiver Nebensatz: „obgleich Gemälde meist im Verborgenen lagern“.',
      2: '„ohne ein Flugticket buchen zu müssen“.',
      3: 'Lokale Präposition: „vor dem Original stehen“.',
      4: 'Schlussfolgerung: „Somit dienen Online-Archive ...“.',
      5: 'Gleichzeitige Gegenüberstellung: „während klassische Ausstellungen faszinieren“.',
    },
  },
  {
    id: 'c1-sb1-stiftungsantrag',
    level: 'C1',
    category: 'sprachbausteine-1',
    title: 'Förderantrag für ein interdisziplinäres Graduiertenkolleg',
    salutation: 'Sehr geehrte Mitglieder des Auswahlgremiums,',
    paragraphs: [
      'mit großem Interesse reichen wir unseren gemeinsamen Projektantrag zum Thema „Resiliente Infrastrukturen im Klimawandel“ ein, {{1}} drei Lehrstühle unserer Universität maßgeblich beteiligt sind.',
      'Ziel des geplanten Graduiertenkollegs ist es, Nachwuchswissenschaftlerinnen aus Ingenieurwesen, Soziologie und Umweltrecht unter einem Dach {{2}} vernetzen. Gerade komplexe Extremwetterereignisse zeigen, {{3}} rein technische Lösungen ohne gesellschaftliche Akzeptanz häufig zu kurz greifen.',
      'Für die erste Förderphase beantragen wir zwölf Promotionsstipendien sowie Mittel für einen jährlichen internationalen Workshop, {{4}} dem aktuelle Forschungsergebnisse mit kommunalen Entscheidungsträgern diskutiert werden sollen.',
      'Angesichts der bereits zugesagten Grundausstattung durch das Rektorat sind wir zuversichtlich, {{5}} das Kolleg unmittelbar nach Bewilligung arbeitsfähig ist. Für Rückfragen zu unserem Finanzplan stehen wir jederzeit {{6}}.',
    ],
    closing: 'Mit vorzüglicher Hochachtung\nProf. Dr. Martin Lindner · Sprecher des Antragskonsortiums',
    gaps: [
      {
        number: 1,
        options: [
          { key: 'a', text: 'an dem' },
          { key: 'b', text: 'mit dem' },
          { key: 'c', text: 'über den' },
        ],
        correct: 'a',
        explanation: '„an einem Projektantrag beteiligt sein“ -> „an dem ... beteiligt sind“.',
      },
      {
        number: 2,
        options: [
          { key: 'a', text: 'zu' },
          { key: 'b', text: 'um' },
          { key: 'c', text: 'für' },
        ],
        correct: 'a',
        explanation: 'Infinitivsatz mit „zu“: „unter einem Dach zu vernetzen“.',
      },
      {
        number: 3,
        options: [
          { key: 'a', text: 'dass' },
          { key: 'b', text: 'ob' },
          { key: 'c', text: 'falls' },
        ],
        correct: 'a',
        explanation: 'Inhaltssatz nach „zeigen“: „dass rein technische Lösungen ...“.',
      },
      {
        number: 4,
        options: [
          { key: 'a', text: 'bei' },
          { key: 'b', text: 'nach' },
          { key: 'c', text: 'trotz' },
        ],
        correct: 'a',
        explanation: '„bei einem Workshop diskutiert werden“.',
      },
      {
        number: 5,
        options: [
          { key: 'a', text: 'dass' },
          { key: 'b', text: 'damit' },
          { key: 'c', text: 'weil' },
        ],
        correct: 'a',
        explanation: '„zuversichtlich sein, dass ...“.',
      },
      {
        number: 6,
        options: [
          { key: 'a', text: 'zur Verfügung' },
          { key: 'b', text: 'in Anspruch' },
          { key: 'c', text: 'unter Beweis' },
        ],
        correct: 'a',
        explanation: 'Feste Wendung: „jederzeit zur Verfügung stehen“.',
      },
    ],
  },
  {
    id: 'c1-lesen3-weiterbildung-karriere',
    level: 'C1',
    category: 'lesen-3',
    title: 'Akademische Weiterbildung & Fachseminare',
    instructions:
      'Ordnen Sie die zehn Situationen (1–10) den passenden Seminar- und Weiterbildungsangeboten (A–L) zu. Wenn keines passt, wählen Sie X.',
    situations: [
      {
        number: 1,
        text: 'Eine Ärztin sucht einen kompakten Wochenendkurs zur verständlichen Kommunikation schwieriger Diagnosen im Klinikalltag.',
        correctAd: 'C',
        explanation: 'Angebot C trainiert patientengerechte Gesprächsführung in der Medizin.',
      },
      {
        number: 2,
        text: 'Ein Bauingenieur möchte sich berufsbegleitend online im Bereich energieeffizientes Bauen mit Holz zertifizieren lassen.',
        correctAd: 'A',
        explanation: 'Angebot A vermittelt zertifiziertes Fachwissen zu nachhaltigem Holzbau berufsbegleitend.',
      },
      {
        number: 3,
        text: 'Sie suchen ein dreiwöchiges Präsenzpraktikum in der Automobilindustrie in Stuttgart.',
        correctAd: 'X',
        explanation: 'Keine Ausschreibung bietet ein Praktikum in der Automobilindustrie an.',
      },
      {
        number: 4,
        text: 'Eine Bibliothekarin interessiert sich für Methoden zur langfristigen Archivierung digitaler Forschungsdaten.',
        correctAd: 'E',
        explanation: 'Angebot E behandelt Forschungsdatenmanagement und digitale Langzeitarchivierung.',
      },
      {
        number: 5,
        text: 'Ein Projektmanager möchte lernen, wie er internationale Konflikte in virtuellen Teams konstruktiv moderiert.',
        correctAd: 'B',
        explanation: 'Angebot B schult Moderation und Konfliktlösung in verteilten Teams.',
      },
      {
        number: 6,
        text: 'Sie möchten lernen, wissenschaftliche Grafiken klar und täuschungsfrei für Publikationen zu gestalten.',
        correctAd: 'D',
        explanation: 'Angebot D fokussiert sich auf Datenvisualisierung für wissenschaftliche Journale.',
      },
      {
        number: 7,
        text: 'Ein Chemiker sucht einen kostenlosen Anfängerkurs für Schwedisch.',
        correctAd: 'X',
        explanation: 'Ein kostenloser Schwedischkurs wird nicht angeboten.',
      },
      {
        number: 8,
        text: 'Eine kommunale Planerin sucht ein Seminar zu Hitzeaktionsplänen und Stadtbegrünung.',
        correctAd: 'F',
        explanation: 'Angebot F richtet sich an Kommunen zur Klimaanpassung im urbanen Raum.',
      },
      {
        number: 9,
        text: 'Ein Doktorand möchte vor seinem ersten Fachvortrag in Englisch sicherer auftreten und souverän auf Fragen reagieren.',
        correctAd: 'G',
        explanation: 'Angebot G trainiert wissenschaftliche Konferenzvorträge auf Englisch.',
      },
      {
        number: 10,
        text: 'Eine Juristin sucht ein Update-Seminar zu aktuellen EU-Regeln für Künstliche Intelligenz.',
        correctAd: 'H',
        explanation: 'Angebot H vermittelt das aktuelle europäische KI-Recht.',
      },
    ],
    ads: [
      {
        key: 'A',
        headline: 'Zertifikatskurs Nachhaltiger Holzbau (Online)',
        body: 'Berufsbegleitendes Online-Zertifikatsmodul (12 Wochen, flexible Videoeinheiten plus Abendsprechstunde) für Architektinnen, Bauingenieure und Tragwerksplaner zu Statik, Brandschutzanforderungen, Feuchteschutz und Lebenszyklus-Ökobilanz moderner Holzhybridgebäude. Anerkannte Fortbildungspunkte der Ingenieurkammern inklusive Abschlussprüfung.',
      },
      {
        key: 'B',
        headline: 'Moderation in globalen Remote-Teams',
        body: 'Zweitägiger Praxisworkshop für Projektleitende und Teamkoordinatorinnen international besetzter Arbeitsgruppen: kulturell geprägte Kommunikationsstile erkennen, virtuelle Entscheidungsprozesse strukturiert moderieren und schwelende Konflikte über Zeitzonen hinweg konstruktiv klären. Mit Fallsimulationen und moderiertem Erfahrungsaustausch.',
      },
      {
        key: 'C',
        headline: 'Gesprächsführung in Klinik und Praxis',
        body: 'Kompaktes Wochenend-Kommunikationstraining (Samstag & Sonntag, 09:00–16:00 Uhr) für Ärztinnen, Ärzte und erfahrene Pflegekräfte zum einfühlsamen, zugleich klaren und verständlichen Überbringen ernster oder komplexer medizinischer Diagnosen im Klinikalltag. Praktische Übungen mit Schauspielpatientinnen und Video-Feedback.',
      },
      {
        key: 'D',
        headline: 'Datenvisualisierung für Wissenschaft & Presse',
        body: 'Intensivseminar (2 Tage, Hybridformat) für Forschende, Redakteurinnen und Analysten: Wie komplexe statistische Datensätze präzise, farbenblindfreundlich und ohne optische Verzerrung von Achsen oder Maßstäben in publikationsreife Grafiken und Abbildungen für Fachjournale übersetzt werden.',
      },
      {
        key: 'E',
        headline: 'Forschungsdatenmanagement & Langzeitarchivierung',
        body: 'Praxisorientiertes Fachseminar für wissenschaftliche Bibliothekarinnen, Archivare und Datenkuratoren zu internationalen Metadatenstandards, FAIR-Prinzipien, offenen Dateiformaten und technischen Strategien für die sichere, jahrzehntelange Archivierung digitaler Forschungsdaten in institutionellen Repositorien.',
      },
      {
        key: 'F',
        headline: 'Urbane Klimaanpassung: Schwammstadt & Schattenräume',
        body: 'Zweitägige Fachtagung für kommunale Stadtplanerinnen, Bauämter und Landschaftsarchitekten zu gezielter Flächenentsiegelung, unterirdischer Regenwasserretention, Straßenbäumen und verbindlichen kommunalen Hitzeaktionsplänen. Mit Exkursion zu bereits umgesetzten Modellquartieren und Leitfaden für Förderanträge.',
      },
      {
        key: 'G',
        headline: 'Conference Presenting in English (C1/C2)',
        body: 'Intensivtraining in Kleingruppen (max. 8 Personen) für Promovierende und Postdocs vor ihrem ersten internationalen Konferenzauftritt: präzise Strukturierung englischsprachiger Fachvorträge, wirkungsvolles Sprechtempo, Übergänge zwischen Folien und souveräne Reaktionen auf kritische Rückfragen in der Q&A-Runde.',
      },
      {
        key: 'H',
        headline: 'Kompaktseminar Europäisches KI-Recht',
        body: 'Tagesaktuelles Update-Seminar für Unternehmensjuristinnen, Compliance-Beauftragte und Rechtsanwälte zur praktischen Einordnung der aktuellen EU-Verordnung über Künstliche Intelligenz: Risikoklassifizierung von Systemen, gesetzliche Transparenz- und Dokumentationspflichten sowie zivilrechtliche Haftungsfragen anhand aktueller Praxisfälle.',
      },
      {
        key: 'I',
        headline: 'Rhetorik für Ehrenamtliche im Sportverein',
        body: 'Kostenloses Abendseminar (Donnerstag, 18:30–21:00 Uhr) für ehrenamtliche Vereinsvorstände und Abteilungsleiterinnen zur sicheren Leitung von Mitgliederversammlungen, klaren Kurzansprachen und souveränen Diskussionsführung bei kontroversen Satzungs- oder Budgetfragen.',
      },
      {
        key: 'J',
        headline: 'Steuerrecht für Kleinunternehmer',
        body: 'Halbtägiges Einführungsseminar für Soloselbstständige und Handwerksbetriebe zu Grundlagen der Einnahmen-Überschuss-Rechnung, Umsatzsteuer-Kleinunternehmerregelung, korrekter Rechnungsstellung und abzugsfähigen Betriebsausgaben. Kursgebühr 55 Euro inklusive Checklisten.',
      },
      {
        key: 'K',
        headline: 'Fotografie bei Nacht in Dresden',
        body: 'Geführte dreistündige Praxistour (Freitag, 20:00–23:00 Uhr) für Hobbyfotografen entlang der beleuchteten Altstadt und Elbuferpromenade. Tipps zu Langzeitbelichtung, ISO-Werten und sicherer Bildkomposition; eigenes Stativ bitte mitbringen.',
      },
      {
        key: 'L',
        headline: 'Italienische Küche — Pasta selbst gemacht',
        body: 'Geselliger Kochabend in der Lehrküche der Volkshochschule (Freitag, 18:00–21:30 Uhr): Gemeinsam kneten und formen wir frische Tagliatelle, Ravioli mit Ricotta-Kräuter-Füllung sowie zwei klassische Saucen. Kostenbeitrag 42 Euro inklusive Zutaten und Getränken.',
      },
    ],
  },
];
