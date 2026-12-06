import type {
  LiveCefrLevel,
  LiveExamQuestion,
  LiveHoerenPart,
  LiveLesenPart,
  LiveSprachbausteinePart,
} from '../types/liveAiGenerator';
import type {
  TelcHoerenSet,
  TelcLesenSet,
  TelcSchreibenSet,
  TelcSprachbausteineSet,
  TelcSprechenSet,
} from './telcModelBankBasic';

interface DachScenario {
  id: string;
  country: 'Österreich' | 'Schweiz' | 'Deutschland';
  city: string;
  topic: string;
  institution: string;
  dachNote: string;
  factTrue1: string;
  factTrue2: string;
  factFalse: string;
  factFalseReason: string;
  factNotInText: string;
  timeInfo: string;
  priceInfo: string;
  adDetail: string;
  emailTask: string;
  schreibenType: 'Beschwerde' | 'Bewerbung' | 'Stellungnahme' | 'Formular & E-Mail' | 'Erörterung & Zusammenfassung';
  picturePrompt: string;
  debateQuestion: string;
}

const jaNein = (
  n: number,
  prompt: string,
  correct: 'ja' | 'nein',
  explanationDe: string,
  explanationAr: string,
  targetTextLabel?: string
): LiveExamQuestion => ({
  id: `oesd-jn-${n}`,
  number: n,
  prompt,
  targetTextLabel,
  options: [
    { key: 'ja', label: 'Ja' },
    { key: 'nein', label: 'Nein' },
  ],
  correctKey: correct,
  explanationDe,
  explanationAr,
});

const rfn = (
  n: number,
  prompt: string,
  correct: 'r' | 'f' | 'n',
  explanationDe: string,
  explanationAr: string,
  targetTextLabel?: string
): LiveExamQuestion => ({
  id: `oesd-rfn-${n}`,
  number: n,
  prompt,
  targetTextLabel,
  options: [
    { key: 'r', label: 'Richtig' },
    { key: 'f', label: 'Falsch' },
    { key: 'n', label: 'Nicht im Text' },
  ],
  correctKey: correct,
  explanationDe,
  explanationAr,
});

const mc = (
  n: number,
  prompt: string,
  a: string,
  b: string,
  c: string,
  correctKey: 'a' | 'b' | 'c',
  explanationDe: string,
  explanationAr: string
): LiveExamQuestion => ({
  id: `oesd-mc-${n}`,
  number: n,
  prompt,
  options: [
    { key: 'a', label: a },
    { key: 'b', label: b },
    { key: 'c', label: c },
  ],
  correctKey,
  explanationDe,
  explanationAr,
});

/* ============================================================================
 * 1. ÖSD A1 & A2 — 20 AUTHENTIC D-A-CH SCENARIOS (DIFFERENTIATED FOR A1 & A2)
 * ============================================================================ */

const OESD_BASIC_SCENARIOS: readonly DachScenario[] = [
  {
    id: 'b01', country: 'Österreich', city: 'Wien', topic: 'ÖBB-Bahnreise & Wochenendticket',
    institution: 'ÖBB Reisezentrum Wien Hauptbahnhof', dachNote: 'Österreich: „Jänner“ = Januar, „Bim“ = Straßenbahn.',
    factTrue1: 'Das Wochenendticket gilt von Freitag 18 Uhr bis Sonntag 24 Uhr in ganz Österreich.',
    factTrue2: 'Kinder unter sechs Jahren reisen in Begleitung kostenlos mit.',
    factFalse: 'Die Fahrkarte kann ausschließlich im Zug beim Schaffner gekauft werden.',
    factFalseReason: 'Sie wird am Automaten, am Schalter oder online in der ÖBB-App gekauft.',
    factNotInText: 'Ab Mai gibt es zusätzlich einen kostenlosen Kaffee im Zug.',
    timeInfo: 'Mo–So 6:00–21:00 Uhr', priceInfo: '39 Euro pro Person',
    adDetail: 'Günstige Zugreisen ab Wien nach Graz, Salzburg und Innsbruck.',
    emailTask: 'Sie planen eine Fahrt von Wien nach Salzburg und fragen nach Fahrzeiten und Familienrabatt.',
    schreibenType: 'Formular & E-Mail',
    picturePrompt: 'Zwei Reisende stehen mit Koffern an einer Anzeigetafel im Bahnhof Wien.',
    debateQuestion: 'Fahren Sie lieber mit dem Zug oder mit dem Bus in eine andere Stadt?',
  },
  {
    id: 'b02', country: 'Schweiz', city: 'Zürich', topic: 'Velo-Verleih am Zürichsee',
    institution: 'Züri-Velo Verleihstation Bürkliplatz', dachNote: 'Schweiz: „Velo“ = Fahrrad, „Billett“ = Fahrkarte.',
    factTrue1: 'Die ersten drei Stunden sind gegen Hinterlegung eines Ausweises gratis.',
    factTrue2: 'Helme und Kindersitze können auf Wunsch ohne Aufpreis ausgeliehen werden.',
    factFalse: 'Man muss das Velo bereits eine Woche im Voraus telefonisch reservieren.',
    factFalseReason: 'Spontane Ausleihe direkt vor Ort ohne Voranmeldung ist möglich.',
    factNotInText: 'Im Winter vermietet die Station auch Schlittschuhe.',
    timeInfo: 'Täglich 8:00–20:00 Uhr', priceInfo: 'Erste 3 Stunden gratis, danach 4 CHF/Std.',
    adDetail: 'Kostenloser Veloverleih am Seeufer für Ausflüge rund um Zürich.',
    emailTask: 'Sie möchten am Samstag zwei Velos mit Kindersitz reservieren und fragen nach den Bedingungen.',
    schreibenType: 'Formular & E-Mail',
    picturePrompt: 'Eine Familie fährt mit Velos entlang des sonnigen Zürichsees.',
    debateQuestion: 'Wie oft fahren Sie im Alltag mit dem Fahrrad oder Velo?',
  },
  {
    id: 'b03', country: 'Deutschland', city: 'München', topic: 'Volkshochschule Deutschkurs am Abend',
    institution: 'Münchner Volkshochschule (MVHS)', dachNote: 'Deutschland: „VHS“ = Volkshochschule für Erwachsenenbildung.',
    factTrue1: 'Der Abendkurs findet dienstags und donnerstags von 18:30 bis 20:45 Uhr statt.',
    factTrue2: 'Vor der Anmeldung gibt es jeden Mittwoch eine kostenlose Einstufungsberatung.',
    factFalse: 'Das Kursbuch ist automatisch im Kurspreis enthalten.',
    factFalseReason: 'Das Lehrbuch muss selbst in der Buchhandlung gekauft werden.',
    factNotInText: 'Alle Teilnehmer erhalten ein kostenloses Monatsticket für die U-Bahn.',
    timeInfo: 'Di & Do 18:30–20:45 Uhr', priceInfo: '145 Euro für 8 Wochen',
    adDetail: 'Abendkurse für Berufstätige auf Niveau A1 und A2 mitten in München.',
    emailTask: 'Sie arbeiten bis 17:30 Uhr und möchten sich für den A2-Abendkurs anmelden.',
    schreibenType: 'Formular & E-Mail',
    picturePrompt: 'Erwachsene Kursteilnehmer lernen gemeinsam in einem hellen Seminarraum.',
    debateQuestion: 'Lernen Sie lieber vormittags oder abends Deutsch?',
  },
  {
    id: 'b04', country: 'Österreich', city: 'Graz', topic: 'Bauernmarkt am Kaiser-Josef-Platz',
    institution: 'Grazer Bauernmarkt', dachNote: 'Österreich: „Paradeiser“ = Tomaten, „Erdäpfel“ = Kartoffeln, „Jause“ = Brotzeit.',
    factTrue1: 'Regionale Bäuerinnen verkaufen hier von Montag bis Samstag frisches Gemüse, Brot und Kürbiskernöl.',
    factTrue2: 'Besonders am Samstagvormittag gibt es viele Stände mit warmer Jause und Kaffee.',
    factFalse: 'Der Markt ist auch am Sonntag bis 18 Uhr geöffnet.',
    factFalseReason: 'Der Markt findet nur montags bis samstags bis 13 Uhr statt.',
    factNotInText: 'Jeden Freitag spielt eine Jazzband auf dem Marktplatz.',
    timeInfo: 'Mo–Sa 6:00–13:00 Uhr', priceInfo: 'Eintritt frei, regionale Direktpreise',
    adDetail: 'Steirische Spezialitäten, Erdäpfel, Paradeiser und frisches Bauernbrot direkt vom Hof.',
    emailTask: 'Sie laden Ihre Freundin zu einem Besuch auf dem Grazer Bauernmarkt am Samstag ein.',
    schreibenType: 'Formular & E-Mail',
    picturePrompt: 'Ein bunter Marktstand mit frischem Obst, Gemüse und regionalem Brot.',
    debateQuestion: 'Kaufen Sie lieber auf dem Wochenmarkt oder im Supermarkt ein?',
  },
  {
    id: 'b05', country: 'Schweiz', city: 'Bern', topic: 'Besuch im Freibad Marzili',
    institution: 'Freibad Marzili Bern', dachNote: 'Schweiz: „Badi“ = Schwimmbad, „Aare“ = Fluss in Bern.',
    factTrue1: 'Der Eintritt in das beliebte Freibad direkt an der Aare ist für alle Gäste kostenlos.',
    factTrue2: 'Für Wertsachen stehen abschließbare Kästchen mit Münzpfand bereit.',
    factFalse: 'Das Schwimmen in der Aare ist für Anfänger besonders einfach.',
    factFalseReason: 'Die Strömung der Aare ist stark — nur geübte Schwimmer dürfen hinein.',
    factNotInText: 'Im Freibad gibt es ein beheiztes Hallenbad für den Winter.',
    timeInfo: 'Mai–September 8:30–20:00 Uhr', priceInfo: 'Eintritt gratis',
    adDetail: 'Große Liegewiese, Kinderbecken und direkter Einstieg in die Aare.',
    emailTask: 'Schreiben Sie Ihrem Freund eine Nachricht und schlagen Sie einen Nachmittag in der Badi vor.',
    schreibenType: 'Formular & E-Mail',
    picturePrompt: 'Menschen liegen im Sommer auf einer grünen Wiese am Schwimmbecken.',
    debateQuestion: 'Gehen Sie im Sommer lieber ins Freibad oder in die Berge?',
  },
  {
    id: 'b06', country: 'Deutschland', city: 'Hamburg', topic: 'Hafenrundfahrt & Fischmarkt',
    institution: 'St. Pauli Landungsbrücken', dachNote: 'Norddeutschland: „Moin“ = freundlicher Gruß zu jeder Tageszeit.',
    factTrue1: 'Die klassische Hafenrundfahrt dauert eine Stunde und führt durch die historische Speicherstadt.',
    factTrue2: 'Mit dem regulären HVV-Tagesticket kann man zusätzlich die Hafenfähre Linie 62 nutzen.',
    factFalse: 'Der Hamburger Fischmarkt findet jeden Sonntagabend ab 18 Uhr statt.',
    factFalseReason: 'Der Fischmarkt öffnet frühmorgens ab 5 Uhr bis 9:30 Uhr.',
    factNotInText: 'Auf jedem Schiff gibt es eine kostenlose Führung auf Arabisch.',
    timeInfo: 'Abfahrt alle 30 Min. (10–17 Uhr)', priceInfo: '22 Euro Erwachsene, Kinder 11 Euro',
    adDetail: 'Containerschiffe hautnah erleben bei einer Rundfahrt ab Landungsbrücken.',
    emailTask: 'Sie besuchen Hamburg mit Ihrer Familie und fragen nach Gruppentickets für die Hafenrundfahrt.',
    schreibenType: 'Formular & E-Mail',
    picturePrompt: 'Ein Ausflugsschiff fährt vorbei an roten Backsteinhäusern im Hamburger Hafen.',
    debateQuestion: 'Welche Stadt am Wasser möchten Sie gern einmal besuchen?',
  },
  {
    id: 'b07', country: 'Österreich', city: 'Salzburg', topic: 'Familienkarte für das Haus der Natur',
    institution: 'Haus der Natur Salzburg', dachNote: 'Österreich: „Sackerl“ = Tüte, „Kassa“ = Kasse.',
    factTrue1: 'Das Museum zeigt Aquarien, eine Weltraumhalle und ein interaktives Science Center.',
    factTrue2: 'An der Kassa erhalten Familien mit zwei Erwachsenen und Kindern einen günstigen Kombipreis.',
    factFalse: 'Das Museum bleibt samstags und sonntags geschlossen.',
    factFalseReason: 'Es ist täglich von 9 bis 17 Uhr geöffnet.',
    factNotInText: 'Im Erdgeschoss kann man lebende Pinguine füttern.',
    timeInfo: 'Täglich 9:00–17:00 Uhr', priceInfo: 'Familienkarte 24 Euro',
    adDetail: 'Naturwissenschaft zum Anfassen für Kinder und Erwachsene mitten in Salzburg.',
    emailTask: 'Sie möchten mit einer Schulklasse das Museum besuchen und bitten um eine Führung.',
    schreibenType: 'Formular & E-Mail',
    picturePrompt: 'Kinder staunen vor einem großen beleuchteten Aquarium im Museum.',
    debateQuestion: 'Welche Museen finden Sie besonders interessant?',
  },
  {
    id: 'b08', country: 'Schweiz', city: 'Basel', topic: 'Tram-Abo & Stadtkarte Basel',
    institution: 'Basler Verkehrs-Betriebe (BVB)', dachNote: 'Schweiz: „Tram“ = Straßenbahn, „Chauffeur“ = Busfahrer.',
    factTrue1: 'Hotelgäste in Basel erhalten beim Check-in die BaselCard für kostenlose Fahrten mit Tram und Bus.',
    factTrue2: 'Außerdem bietet die Karte 50 Prozent Ermäßigung auf viele Museen und den Zoo.',
    factFalse: 'Die BaselCard gilt nur für eine einzige Fahrt vom Bahnhof ins Hotel.',
    factFalseReason: 'Sie gilt während des gesamten Hotelaufenthalts im gesamten Tarifnetz.',
    factNotInText: 'Mit der Karte darf man kostenlos im Rhein angeln.',
    timeInfo: 'Gültig rund um die Uhr', priceInfo: 'Für Hotelgäste kostenlos',
    adDetail: 'Grüne Trams verbinden Altstadt, Rheinpromenade und Hauptbahnhof im dichten Takt.',
    emailTask: 'Sie reisen nächste Woche nach Basel und fragen Ihr Hotel nach der BaselCard.',
    schreibenType: 'Formular & E-Mail',
    picturePrompt: 'Ein grünes Tram fährt über eine historische Brücke am Rhein.',
    debateQuestion: 'Nutzen Sie auf Reisen lieber öffentliche Verkehrsmittel oder ein Taxi?',
  },
  {
    id: 'b09', country: 'Deutschland', city: 'Berlin', topic: 'Anmeldung im Bürgeramt',
    institution: 'Bürgeramt Berlin-Mitte', dachNote: 'Deutschland: Nach einem Umzug besteht innerhalb von 14 Tagen Meldepflicht.',
    factTrue1: 'Wer eine neue Wohnung bezieht, muss sich innerhalb von zwei Wochen beim Bürgeramt anmelden.',
    factTrue2: 'Mitzubringen sind der Reisepass und die ausgefüllte Wohnungsgeberbestätigung des Vermieters.',
    factFalse: 'Die Anmeldung der Wohnung kostet 80 Euro Gebühr.',
    factFalseReason: 'Die Wohnungsanmeldung ist in Deutschland grundsätzlich kostenlos.',
    factNotInText: 'Am Samstag ist das Bürgeramt bis Mitternacht geöffnet.',
    timeInfo: 'Mo–Fr nach Online-Termin', priceInfo: 'Kostenlos',
    adDetail: 'Wohnsitz anmelden, Meldebescheinigung erhalten und Personalausweis aktualisieren.',
    emailTask: 'Sie sind neu in Berlin und bitten Ihren Vermieter um die Wohnungsgeberbestätigung.',
    schreibenType: 'Formular & E-Mail',
    picturePrompt: 'Eine Person füllt an einem hellen Schalter ein offizielles Formular aus.',
    debateQuestion: 'Was fanden Sie nach einem Umzug in eine neue Stadt am schwierigsten?',
  },
  {
    id: 'b10', country: 'Österreich', city: 'Innsbruck', topic: 'Seilbahnfahrt auf die Nordkette',
    institution: 'Innsbrucker Nordkettenbahnen', dachNote: 'Österreich: „Jausenstation“ = kleine Berghütte für Snacks.',
    factTrue1: 'Direkt vom Stadtzentrum erreicht man mit der modernen Bahn in 20 Minuten das Hochgebirge.',
    factTrue2: 'Oben auf der Seegrube gibt es ein Panoramarestaurant mit Blick über das Inntal.',
    factFalse: 'Für die Fahrt auf die Nordkette braucht man professionelle Bergsteiger-Ausrüstung.',
    factFalseReason: 'Die Fahrt ist bequem mit normalen Schuhen und warmer Jacke möglich.',
    factNotInText: 'Hunde dürfen in den Kabinen grundsätzlich nicht mitfahren.',
    timeInfo: 'Täglich 8:30–17:30 Uhr', priceInfo: 'Berg- und Talfahrt 44 Euro',
    adDetail: 'In wenigen Minuten aus der Altstadt auf fast 2.000 Meter Höhe.',
    emailTask: 'Sie möchten am Sonntag mit Freunden auf die Nordkette fahren und fragen nach Wetter- und Gruppenpreisen.',
    schreibenType: 'Formular & E-Mail',
    picturePrompt: 'Eine Seilbahn schwebt über verschneite Bergspitzen mit Blick auf eine Stadt im Tal.',
    debateQuestion: 'Machen Sie im Urlaub lieber Ausflüge in die Berge oder ans Meer?',
  },
  {
    id: 'b11', country: 'Schweiz', city: 'Luzern', topic: 'Bibliothek & Lernwerkstatt',
    institution: 'Stadtbibliothek Luzern', dachNote: 'Schweiz: „Grüezi“ = höfliche Begrüßung in der Deutschschweiz.',
    factTrue1: 'Neben Büchern und Zeitungen bietet die Bibliothek kostenlose Deutsch-Gesprächsgruppen am Dienstag.',
    factTrue2: 'Jugendliche unter 20 Jahren bekommen den Bibliotheksausweis gratis.',
    factFalse: 'Man darf Bücher nur für maximal drei Tage ausleihen.',
    factFalseReason: 'Die reguläre Ausleihfrist beträgt vier Wochen und lässt sich online verlängern.',
    factNotInText: 'In der Bibliothek wird täglich ein warmes Mittagessen serviert.',
    timeInfo: 'Di–Sa 10:00–18:00 Uhr', priceInfo: 'Jahreskarte Erwachsene 35 CHF',
    adDetail: 'Ruhige Arbeitsplätze, Gratis-WLAN und offener Deutsch-Treff für Neuzuzüger.',
    emailTask: 'Sie sind neu in Luzern und möchten sich für den kostenlosen Deutsch-Gesprächstreff anmelden.',
    schreibenType: 'Formular & E-Mail',
    picturePrompt: 'Leser sitzen mit Laptops und Büchern an großen Holztischen in einer Bibliothek.',
    debateQuestion: 'Lesen Sie lieber gedruckte Bücher oder auf dem Handy/Tablet?',
  },
  {
    id: 'b12', country: 'Deutschland', city: 'Köln', topic: 'Nachbarschafts-Flohmarkt im Park',
    institution: 'Bürgerzentrum Ehrenfeld', dachNote: 'Deutschland: „Flohmarkt“ = Markt für gebrauchte Kleidung, Möbel & Bücher.',
    factTrue1: 'Jeden ersten Sonntag im Monat verkaufen Nachbarn gebrauchte Kleidung, Kinderbücher und Geschirr.',
    factTrue2: 'Die Standgebühr von zehn Euro geht vollständig an die Jugendmusikschule im Viertel.',
    factFalse: 'Professionelle Händler mit Neuware sind auf dem Flohmarkt ausdrücklich erwünscht.',
    factFalseReason: 'Nur Privatpersonen mit gebrauchten Sachen dürfen einen Stand aufbauen.',
    factNotInText: 'Bei Regen wird der Flohmarkt in den Kölner Dom verlegt.',
    timeInfo: '1. Sonntag im Monat, 10–16 Uhr', priceInfo: 'Eintritt frei, Stand 10 Euro',
    adDetail: 'Stöbern, tauschen und selbstgebackenen Kuchen genießen im Stadtteilpark.',
    emailTask: 'Sie möchten beim nächsten Flohmarkt einen eigenen Tisch buchen und schreiben dem Bürgerzentrum.',
    schreibenType: 'Formular & E-Mail',
    picturePrompt: 'Besucher schauen an einem sonnigen Sonntag an bunten Tischen nach Büchern und Kleidung.',
    debateQuestion: 'Kaufen Sie manchmal gebrauchte Dinge auf dem Flohmarkt oder online?',
  },
  {
    id: 'b13', country: 'Österreich', city: 'Linz', topic: 'Ordination & Hausarzt-Termin',
    institution: 'Gemeinschaftspraxis Dr. Gruber Linz', dachNote: 'Österreich: „Ordination“ = Arztpraxis, „e-card“ = Gesundheitskarte.',
    factTrue1: 'Für reguläre Untersuchungen bittet die Ordination um telefonische Terminvereinbarung.',
    factTrue2: 'Bitte bringen Sie bei jedem Besuch unbedingt Ihre österreichische e-card mit.',
    factFalse: 'Die Praxis ist jeden Nachmittag bis 20 Uhr geöffnet.',
    factFalseReason: 'Nachmittagsordination gibt es nur montags und donnerstags bis 18 Uhr.',
    factNotInText: 'Im Wartezimmer gibt es ein kostenloses Fitnessgerät.',
    timeInfo: 'Mo/Do 8–12 & 14–18 Uhr, Di/Mi/Fr 8–12 Uhr', priceInfo: 'Alle Kassen',
    adDetail: 'Allgemeinmedizin, Impfberatung und Vorsorgeuntersuchungen im Zentrum von Linz.',
    emailTask: 'Sie haben starke Erkältung und bitten per E-Mail um einen schnellen Termin.',
    schreibenType: 'Formular & E-Mail',
    picturePrompt: 'Eine freundliche Ärztin spricht mit einem Patienten in einer modernen Praxis.',
    debateQuestion: 'Was tun Sie, um im Winter gesund und fit zu bleiben?',
  },
  {
    id: 'b14', country: 'Schweiz', city: 'St. Gallen', topic: 'Sportverein & Hallenbad-Kurs',
    institution: 'Sportclub St. Gallen', dachNote: 'Schweiz: „Turnhalle“ = Sporthalle, „Znüni“ = Pause am Vormittag.',
    factTrue1: 'Der Verein bietet abends Volleyball, Badminton und Rückengymnastik für Anfänger an.',
    factTrue2: 'Interessierte können zweimal kostenlos zum Schnuppertraining vorbeikommen.',
    factFalse: 'Man muss bereits in der ersten Stunde eine eigene Vereinsuniform kaufen.',
    factFalseReason: 'Normale Sportkleidung und Hallenschuhe reichen vollkommen aus.',
    factNotInText: 'Der Verein organisiert jedes Jahr eine Reise nach Australien.',
    timeInfo: 'Mo–Fr 18:00–21:00 Uhr', priceInfo: '120 CHF pro Halbjahr',
    adDetail: 'Gemeinsam fit bleiben — neue Mitglieder jeden Alters sind herzlich willkommen.',
    emailTask: 'Sie interessieren sich für den Badminton-Kurs und fragen nach einem kostenlosen Probetraining.',
    schreibenType: 'Formular & E-Mail',
    picturePrompt: 'Eine gemischte Sportgruppe spielt fröhlich Volleyball in einer hellen Halle.',
    debateQuestion: 'Welchen Sport treiben Sie gern allein und welchen lieber im Team?',
  },
  {
    id: 'b15', country: 'Deutschland', city: 'Freiburg', topic: 'Reparatur-Treff für Fahrräder',
    institution: 'Offene Fahrradwerkstatt Freiburg', dachNote: 'Deutschland: Freiburg gilt als eine der fahrradfreundlichsten Städte.',
    factTrue1: 'Jeden Donnerstag helfen Ehrenamtliche kostenlos beim Flicken von Reifen und Einstellen von Bremsen.',
    factTrue2: 'Werkzeug und Luftpumpen stehen vor Ort für alle Besucher bereit.',
    factFalse: 'Man gibt sein Fahrrad morgens ab und holt es eine Woche später fertig ab.',
    factFalseReason: 'Es ist eine Selbsthilfewerkstatt: Man repariert gemeinsam unter Anleitung.',
    factNotInText: 'Jeder Besucher erhält gratis einen neuen Fahrradhelm.',
    timeInfo: 'Donnerstags 16:30–19:30 Uhr', priceInfo: 'Kostenlos (Spende willkommen)',
    adDetail: 'Reifen flicken, Licht prüfen, Kette ölen — gemeinsam statt wegwerfen.',
    emailTask: 'Ihr Fahrradlicht ist kaputt; schreiben Sie der Werkstatt, ob Sie am Donnerstag vorbeikommen können.',
    schreibenType: 'Formular & E-Mail',
    picturePrompt: 'Zwei junge Menschen reparieren gemeinsam ein Fahrrad mit Werkzeug.',
    debateQuestion: 'Reparieren Sie kaputte Dinge lieber selbst oder kaufen Sie neu?',
  },
  {
    id: 'b16', country: 'Österreich', city: 'Wien', topic: 'Kaffeehaus-Kultur & Buchlesung',
    institution: 'Café Central Lesereihe', dachNote: 'Österreich: „Melange“ = Kaffee mit Milch und Milchschaum, „Obers“ = Sahne.',
    factTrue1: 'Jeden zweiten Mittwoch liest eine österreichische Autorin aus ihrem neuen Buch vor.',
    factTrue2: 'Der Eintritt zur Lesung ist frei, eine Tischreservierung wird jedoch empfohlen.',
    factFalse: 'Während der Lesung werden keine Getränke oder Kuchen serviert.',
    factFalseReason: 'Kaffee, Melange und Apfelstrudel können vor und nach der Lesung bestellt werden.',
    factNotInText: 'Die Lesungen werden live im Fernsehen übertragen.',
    timeInfo: 'Mittwochs 19:00 Uhr', priceInfo: 'Eintritt frei',
    adDetail: 'Literatur, klassische Kaffeehaus-Atmosphäre und offene Fragerunde.',
    emailTask: 'Sie möchten für sich und zwei Freunde einen Tisch für die Buchlesung reservieren.',
    schreibenType: 'Formular & E-Mail',
    picturePrompt: 'Gäste sitzen in einem traditionellen Wiener Kaffeehaus bei Kaffee und Zeitungen.',
    debateQuestion: 'Gehen Sie gern in Cafés, um Freunde zu treffen oder zu lesen?',
  },
  {
    id: 'b17', country: 'Schweiz', city: 'Winterthur', topic: 'Kochabend für Nachbarn',
    institution: 'Quartiertreff Winterthur', dachNote: 'Schweiz: „Quartier“ = Stadtteil/Wohnviertel, „Rüebli“ = Karotten.',
    factTrue1: 'Einmal im Monat kochen Menschen aus verschiedenen Ländern gemeinsam ein Drei-Gänge-Menü.',
    factTrue2: 'Alle Zutaten werden zusammen eingekauft und durch die Teilnehmer geteilt.',
    factFalse: 'Nur professionelle Köchinnen und Köche dürfen teilnehmen.',
    factFalseReason: 'Alle Nachbarn — auch Anfänger — sind herzlich eingeladen.',
    factNotInText: 'Jeder Gast bekommt am Ende ein Kochbuch geschenkt.',
    timeInfo: 'Letzter Freitag im Monat, 18 Uhr', priceInfo: 'Unkostenbeitrag 12 CHF',
    adDetail: 'Neue Rezepte entdecken, Deutsch sprechen und Nachbarn im Quartier kennenlernen.',
    emailTask: 'Sie möchten beim nächsten Kochabend ein Gericht aus Ihrer Heimat vorstellen und melden sich an.',
    schreibenType: 'Formular & E-Mail',
    picturePrompt: 'Nachbarn schneiden gemeinsam Gemüse in einer großen Gemeinschaftsküche.',
    debateQuestion: 'Welches Gericht aus Ihrer Heimat kochen Sie besonders gern für Gäste?',
  },
  {
    id: 'b18', country: 'Deutschland', city: 'Nürnberg', topic: 'Familientag im Tiergarten',
    institution: 'Tiergarten Nürnberg', dachNote: 'Deutschland: „Ermäßigung“ = Rabatt für Schüler, Studierende & Rentner.',
    factTrue1: 'An jedem ersten Dienstag im Monat zahlen Familien den halben Eintrittspreis.',
    factTrue2: 'Die Straßenbahn Linie 5 hält direkt vor dem Haupteingang des Tiergartens.',
    factFalse: 'Man darf im Park keine eigenen Brote und Getränke mitnehmen.',
    factFalseReason: 'Picknickplätze stehen im gesamten Gelände kostenlos zur Verfügung.',
    factNotInText: 'Der Tiergarten hat auch nachts bis 2 Uhr geöffnet.',
    timeInfo: 'Täglich 8:00–19:30 Uhr', priceInfo: 'Familientag: 50 % Rabatt',
    adDetail: 'Großer Landschaftszoo mit Spielplätzen, Picknickwiesen und Tierfütterungen.',
    emailTask: 'Sie planen mit Ihrer Familie einen Besuch am Dienstag und fragen nach Bollerwagen-Verleih.',
    schreibenType: 'Formular & E-Mail',
    picturePrompt: 'Eltern und Kinder beobachten Giraffen in einem großen grünen Park.',
    debateQuestion: 'Was machen Sie an einem sonnigen Wochenende am liebsten?',
  },
  {
    id: 'b19', country: 'Österreich', city: 'Klagenfurt', topic: 'Sommerurlaub am Wörthersee',
    institution: 'Tourismusinfo Klagenfurt', dachNote: 'Österreich: „Strandbad“ = gepflegter Badeplatz am See.',
    factTrue1: 'Mit der Kärnten Card kann man über 100 Ausflugsziele und Schifffahrten kostenlos nutzen.',
    factTrue2: 'Rund um den Wörthersee führt ein flacher Radweg, der auch für Kinder geeignet ist.',
    factFalse: 'Die Schiffe auf dem Wörthersee fahren nur im Winter.',
    factFalseReason: 'Die Linienschifffahrt verkehrt von April bis Oktober.',
    factNotInText: 'Alle Hotels am See bieten kostenlose Reitkurse an.',
    timeInfo: 'Saison April–Oktober', priceInfo: 'Wochenkarte ab 56 Euro',
    adDetail: 'Baden, Radfahren und Ausflugsschiffe im sonnigen Süden Österreichs.',
    emailTask: 'Sie suchen eine günstige Ferienwohnung am Wörthersee für eine Woche im August.',
    schreibenType: 'Formular & E-Mail',
    picturePrompt: 'Ein kleines Boot fährt auf einem klaren blauen See vor grünen Hügeln.',
    debateQuestion: 'Wie sieht Ihr perfekter Sommerurlaub aus?',
  },
  {
    id: 'b20', country: 'Deutschland', city: 'Dresden', topic: 'Musikschule & Chor für Erwachsene',
    institution: 'Offener Stadtchor Dresden', dachNote: 'Deutschland: „Probe“ = gemeinsames Üben im Chor oder Theater.',
    factTrue1: 'Der Chor probt jeden Montagabend ab 19:30 Uhr im Kulturhaus am Markt.',
    factTrue2: 'Notenkenntnisse sind für neue Sängerinnen und Sänger nicht notwendig.',
    factFalse: 'Neue Mitglieder müssen zuerst eine schwere Aufnahmeprüfung bestehen.',
    factFalseReason: 'Jeder, der Freude am Singen hat, darf ohne Prüfung mitsingen.',
    factNotInText: 'Der Chor reist jeden Monat für Konzerte nach Italien.',
    timeInfo: 'Montags 19:30–21:00 Uhr', priceInfo: '15 Euro pro Monat',
    adDetail: 'Pop, Volkslieder und internationale Melodien — gemeinsam singen entspannt.',
    emailTask: 'Sie singen gern und fragen per E-Mail, ob Sie nächsten Montag zur Probe kommen dürfen.',
    schreibenType: 'Formular & E-Mail',
    picturePrompt: 'Eine fröhliche Gruppe singt gemeinsam mit Notenblättern in einem Saal.',
    debateQuestion: 'Welche Musik hören Sie gern und spielen Sie ein Instrument?',
  },
];

/* ============================================================================
 * 2. ÖSD B1 & B2 — 20 AUTHENTIC D-A-CH SCENARIOS (R/F/N + BILD + BESCHWERDE/BEWERBUNG)
 * ============================================================================ */

const OESD_MID_SCENARIOS: readonly DachScenario[] = [
  {
    id: 'm01', country: 'Österreich', city: 'Wien', topic: 'Klimaticket Österreich & öffentlicher Verkehr',
    institution: 'Verkehrsverbund Ost-Region (VOR)', dachNote: 'Österreich: „Klimaticket“ = landesweite Jahreskarte für fast alle Öffis.',
    factTrue1: 'Mit einer einzigen Jahreskarte lassen sich nahezu alle Züge, Busse und Straßenbahnen in ganz Österreich nutzen.',
    factTrue2: 'Seit Einführung des Tickets sind besonders viele Berufspendler vom Zweitauto auf die Bahn umgestiegen.',
    factFalse: 'Das Klimaticket gilt ausschließlich innerhalb der Stadt Wien.',
    factFalseReason: 'Es gilt österreichweit in allen Bundesländern, nicht nur in Wien.',
    factNotInText: 'Ab dem kommenden Jahr soll der Preis des Tickets um 40 Prozent gesenkt werden.',
    timeInfo: '12 Monate gültig ab Wunschdatum', priceInfo: 'Jahreskarte inkl. Jugendrabatt',
    adDetail: 'Öffis in ganz Österreich — einfach einsteigen ohne Einzelbilletts.',
    emailTask: 'Sie haben ein Klimaticket bestellt, aber die Plastikkarte kam seit drei Wochen nicht an. Schreiben Sie eine formelle Beschwerde an den Kundenservice.',
    schreibenType: 'Beschwerde',
    picturePrompt: 'Ein moderner Zug fährt in den Wiener Hauptbahnhof ein, während Pendler mit Fahrrädern einsteigen.',
    debateQuestion: 'Sollte der öffentliche Nahverkehr in Großstädten vollständig aus Steuern finanziert werden?',
  },
  {
    id: 'm02', country: 'Schweiz', city: 'Zürich', topic: 'Duale Berufslehre & Schnupperlehre in der Schweiz',
    institution: 'Berufsinformationszentrum (BIZ) Kanton Zürich', dachNote: 'Schweiz: „Lehre / Berufslehre“ = Ausbildung, „Schnupperlehre“ = Kurzpraktikum.',
    factTrue1: 'Rund zwei Drittel der Jugendlichen in der Schweiz entscheiden sich nach der obligatorischen Schule für eine Berufslehre.',
    factTrue2: 'Mit der Berufsmaturität steht Lernenden später sogar der direkte Zugang zu Fachhochschulen offen.',
    factFalse: 'Wer eine Berufslehre macht, kann in der Schweiz später nicht mehr studieren.',
    factFalseReason: 'Durch die Berufsmaturität oder Passerelle ist ein Hochschulstudium problemlos möglich.',
    factNotInText: 'Alle Lehrbetriebe im Kanton Zürich zahlen ihren Lernenden ab dem ersten Jahr über 3.000 Franken.',
    timeInfo: 'Dauer: 3 bis 4 Jahre', priceInfo: 'Lehrlingslohn ab 1. Lehrjahr',
    adDetail: 'BIZ-Beratung zu über 240 anerkannten Lehrberufen in Technik, Gesundheit und Handel.',
    emailTask: 'Sie bewerben sich um eine Lehrstelle als Informatiker/Pflegefachperson bei einem Betrieb in Zürich. Verfassen Sie ein formelles Bewerbungsschreiben.',
    schreibenType: 'Bewerbung',
    picturePrompt: 'Eine junge Auszubildende arbeitet gemeinsam mit ihrem Ausbilder an einer modernen Maschine.',
    debateQuestion: 'Bietet eine praxisnahe Berufslehre heute bessere Chancen als ein theoretisches Studium?',
  },
  {
    id: 'm03', country: 'Deutschland', city: 'München', topic: 'Bezahlbarer Wohnraum & Genossenschaften',
    institution: 'Wohnungsbaugenossenschaft Isar eG', dachNote: 'Deutschland: „Genossenschaft“ = gemeinschaftliche Vermieter mit fairen Mieten.',
    factTrue1: 'Wohnungsgenossenschaften vermieten dauerhaft unter dem freien Marktpreis, weil sie keinen maximalen Gewinn anstreben.',
    factTrue2: 'Mitglieder erhalten ein lebenslanges Wohnrecht und können über Sanierungen demokratisch mitbestimmen.',
    factFalse: 'In einer Genossenschaftswohnung muss man nach fünf Jahren automatisch wieder ausziehen.',
    factFalseReason: 'Genossenschaften bieten im Gegenteil besonders sicheres, unbefristetes Wohnen.',
    factNotInText: 'Die Stadt München plant, bis 2028 alle privaten Mietwohnungen abzuschaffen.',
    timeInfo: 'Bewerbungsfenster quartalsweise', priceInfo: 'Genossenschaftsanteile rückzahlbar',
    adDetail: 'Gemeinschaftlich wohnen mit stabilen Mieten und geteilten Gästezimmern.',
    emailTask: 'Äußern Sie in einer strukturierten Stellungnahme Ihre Meinung zum Thema „Steigende Mieten in Großstädten — was hilft wirklich?“',
    schreibenType: 'Stellungnahme',
    picturePrompt: 'Ein begrünter Innenhof eines modernen Wohnhauses, in dem Nachbarn aller Generationen sitzen.',
    debateQuestion: 'Sollte der Staat strengere Mietobergrenzen einführen oder lieber mehr Neubauten fördern?',
  },
  {
    id: 'm04', country: 'Österreich', city: 'Graz', topic: 'Reparaturbonus für Elektrogeräte',
    institution: 'Umweltservice Steiermark', dachNote: 'Österreich: Der „Reparaturbonus“ fördert die Reparatur von Handys, Waschmaschinen & Co.',
    factTrue1: 'Bürgerinnen und Bürger erhalten einen staatlichen Gutschein, der bis zu 50 Prozent der Reparaturkosten übernimmt.',
    factTrue2: 'Ziel des Programms ist es, Elektroschrott zu reduzieren und lokale Handwerksbetriebe zu stärken.',
    factFalse: 'Der Bonus gilt ausschließlich für den Kauf brandneuer Smartphones.',
    factFalseReason: 'Er fördert ausdrücklich die Reparatur bestehender Geräte, nicht den Neukauf.',
    factNotInText: 'Im letzten Jahr wurden in Graz genau 14.500 Kaffeemaschinen repariert.',
    timeInfo: 'Online-Bon 3 Wochen gültig', priceInfo: 'Bis zu 200 Euro Zuschuss',
    adDetail: 'Partnerbetriebe in ganz Österreich reparieren Haushalts- und Elektronikgeräte gefördert.',
    emailTask: 'Sie haben Ihren Laptop bei einem Partnerbetrieb reparieren lassen, doch der Fehler trat nach zwei Tagen erneut auf. Schreiben Sie eine Beschwerde.',
    schreibenType: 'Beschwerde',
    picturePrompt: 'Ein Techniker in einer Werkstatt öffnet mit feinem Werkzeug ein defektes Notebook.',
    debateQuestion: 'Warum werfen viele Menschen Geräte lieber weg, statt sie reparieren zu lassen?',
  },
  {
    id: 'm05', country: 'Schweiz', city: 'Basel', topic: 'Mehrsprachigkeit im Schweizer Berufsalltag',
    institution: 'Handelskammer beider Basel', dachNote: 'Schweiz: Vier Landessprachen (Deutsch, Französisch, Italienisch, Rätoromanisch).',
    factTrue1: 'In der Grenzregion Basel arbeiten täglich Zehntausende Pendler aus der Schweiz, Deutschland und Frankreich zusammen.',
    factTrue2: 'Betriebe schätzen Mitarbeitende, die neben sicherem Hochdeutsch auch Grundlagen in Französisch oder Englisch mitbringen.',
    factFalse: 'In Schweizer Unternehmen wird schriftlich ausschließlich im lokalen Dialekt kommuniziert.',
    factFalseReason: 'Für E-Mails, Verträge und Medien ist Standarddeutsch („Schriftdeutsch“) die verbindliche Norm.',
    factNotInText: 'Ab nächstem Jahr wird Italienisch Pflichtfach an allen Basler Grundschulen.',
    timeInfo: 'Interkulturelle Workshops monatlich', priceInfo: 'Für Mitarbeitende gefördert',
    adDetail: 'Dreiländereck Basel: Karrierechancen in Pharma, Logistik und Forschung.',
    emailTask: 'Verfassen Sie ein Bewerbungsschreiben für ein halbjähriges Praktikum in einem internationalen Unternehmen in Basel.',
    schreibenType: 'Bewerbung',
    picturePrompt: 'Ein vielfältiges Team bespricht Pläne an einem Konferenztisch mit Blick auf den Rhein.',
    debateQuestion: 'Welche Vorteile und Herausforderungen bringt Mehrsprachigkeit am Arbeitsplatz?',
  },
  {
    id: 'm06', country: 'Deutschland', city: 'Stuttgart', topic: 'Ehrenamt & Feuerwehr im Wandel',
    institution: 'Landesstelle für Bürgerengagement Baden-Württemberg', dachNote: 'Deutschland: Rund 29 Millionen Menschen engagieren sich freiwillig.',
    factTrue1: 'Viele soziale Angebote — von Sportvereinen über Tafeln bis zur Freiwilligen Feuerwehr — funktionieren nur dank Ehrenamtlicher.',
    factTrue2: 'Immer mehr Menschen bevorzugen heute zeitlich begrenzte Projekte statt einer jahrzehntelangen Vereinsbindung.',
    factFalse: 'Das Interesse am Ehrenamt ist bei jungen Erwachsenen völlig verschwunden.',
    factFalseReason: 'Junge Menschen engagieren sich weiterhin stark, jedoch häufiger projektbezogen und flexibel.',
    factNotInText: 'Ehrenamtliche erhalten ab 2027 automatisch zwei Wochen zusätzlichen bezahlten Urlaub.',
    timeInfo: 'Flexible Einsatzzeiten', priceInfo: 'Aufwandsentschädigung steuerfrei',
    adDetail: 'Projektbörse für Nachhilfe, Umweltpflege und Seniorenbegleitung.',
    emailTask: 'Schreiben Sie eine Stellungnahme zur Frage: „Wie können Städte und Firmen das Ehrenamt besser unterstützen?“',
    schreibenType: 'Stellungnahme',
    picturePrompt: 'Freiwillige Helfer verteilen Lebensmittelkisten und lachen im Gespräch mit älteren Nachbarn.',
    debateQuestion: 'Sollte ehrenamtliches Engagement im Lebenslauf stärker anerkannt werden?',
  },
  {
    id: 'm07', country: 'Österreich', city: 'Salzburg', topic: 'Sanfter Tourismus & Naturschutz in den Alpen',
    institution: 'Nationalpark Hohe Tauern', dachNote: 'Österreich: „Alm“ = Bergweide im Sommer, „Jause“ = Brotzeit.',
    factTrue1: 'Um sensible Bergwiesen zu schützen, setzt der Nationalpark auf geführte Wanderungen und elektrische Shuttlebusse.',
    factTrue2: 'Besucher lernen auf Lehrpfaden, wie der Rückgang der Gletscher die Wasserversorgung beeinflusst.',
    factFalse: 'Autos dürfen inzwischen auf allen Almwegen bis zum Gipfel hinauffahren.',
    factFalseReason: 'Viele Seitentäler sind bewusst für den privaten Autoverkehr gesperrt.',
    factNotInText: 'Der Eintritt in den Nationalpark kostet künftig 30 Euro pro Tag.',
    timeInfo: 'Führungen Mai–Oktober', priceInfo: 'Mit Gästekarte gratis',
    adDetail: 'Naturerlebnis mit Rangern: Murmeltiere beobachten und regionale Almkäse kosten.',
    emailTask: 'Sie haben eine geführte Bergtour gebucht, die jedoch unorganisiert ablief und gekürzt wurde. Schreiben Sie eine sachliche Beschwerde.',
    schreibenType: 'Beschwerde',
    picturePrompt: 'Wanderer gehen auf einem schmalen Bergpfad mit Blick auf einen glasklaren Gebirgssee.',
    debateQuestion: 'Wie lässt sich Tourismus in den Alpen umweltverträglich gestalten?',
  },
  {
    id: 'm08', country: 'Schweiz', city: 'Bern', topic: 'Direkte Demokratie & Volksabstimmungen',
    institution: 'Polit-Forum Bern', dachNote: 'Schweiz: Bürger stimmen viermal jährlich direkt über Sachfragen ab („Abstimmungssonntag“).',
    factTrue1: 'Schweizer Stimmberechtigte erhalten vor jeder Abstimmung ein offizielles Informationsheft mit Pro- und Contra-Argumenten.',
    factTrue2: 'Neben der Stimmabgabe im Wahllokal nutzen über 80 Prozent bequem die briefliche Abstimmung von zu Hause.',
    factFalse: 'In der Schweiz darf man nur einmal alle vier Jahre über politische Fragen abstimmen.',
    factFalseReason: 'Volksabstimmungen finden in der Regel viermal pro Jahr statt.',
    factNotInText: 'Jugendliche dürfen seit diesem Jahr bereits ab 14 Jahren national abstimmen.',
    timeInfo: 'Ausstellung Di–Sa geöffnet', priceInfo: 'Eintritt kostenlos',
    adDetail: 'Diskussionsabende und Führungen zur politischen Kultur der Schweiz.',
    emailTask: 'Schreiben Sie eine Stellungnahme: „Mehr Volksabstimmungen über lokale Projekte — Chance oder Risiko?“',
    schreibenType: 'Stellungnahme',
    picturePrompt: 'Bürgerinnen diskutieren engagiert bei einer öffentlichen Gemeindeversammlung.',
    debateQuestion: 'Welche Vor- und Nachteile haben direkte Volksabstimmungen?',
  },
  {
    id: 'm09', country: 'Deutschland', city: 'Hamburg', topic: 'Lebensmittelrettung & Fairteiler',
    institution: 'Initiative Foodsharing Hamburg', dachNote: 'Deutschland: „Mindesthaltbarkeitsdatum (MHD)“ ist kein Wegwerfdatum.',
    factTrue1: 'Freiwillige holen abends unverkauftes Brot und Gemüse bei Bäckereien ab und stellen es in öffentliche Fairteiler-Schränke.',
    factTrue2: 'Viele Produkte sind auch nach Ablauf des Mindesthaltbarkeitsdatums bei richtiger Lagerung noch einwandfrei genießbar.',
    factFalse: 'Die geretteten Lebensmittel werden im Fairteiler gegen Bargeld verkauft.',
    factFalseReason: 'Alle Lebensmittel in Fairteilern werden kostenlos weitergegeben.',
    factNotInText: 'Supermärkte in Hamburg zahlen für jedes weggeworfene Brot 5 Euro Strafe.',
    timeInfo: 'Abholungen täglich abends', priceInfo: '100 % kostenlos & ehrenamtlich',
    adDetail: 'Über 30 Fairteiler-Stationen in allen Hamburger Stadtteilen.',
    emailTask: 'Sie möchten ein lokales Foodsharing-Projekt in Ihrem Wohnort starten und schreiben eine Stellungnahme für die Stadtteilzeitung.',
    schreibenType: 'Stellungnahme',
    picturePrompt: 'Ein gut gefüllter hölzerner Fairteiler-Schrank mit frischem Brot, Äpfeln und Gemüse.',
    debateQuestion: 'Wie können Privathaushalte und Supermärkte weniger Lebensmittel verschwenden?',
  },
  {
    id: 'm10', country: 'Österreich', city: 'Innsbruck', topic: 'Digitales Lernen & Sprachzertifikate',
    institution: 'ÖSD Prüfungszentrum Tirol', dachNote: 'Österreich: Das ÖSD berücksichtigt gleichberechtigt Standardvarianten aus D-A-CH.',
    factTrue1: 'In ÖSD-Prüfungen begegnen Teilnehmende authentischen Texten und Sprechern aus Österreich, Deutschland und der Schweiz.',
    factTrue2: 'Regionale Standardwörter wie „Jänner“, „Velo“ oder „Abitur“ werden im D-A-CH-Konzept als gleichwertig anerkannt.',
    factFalse: 'In einer ÖSD-Prüfung dürfen Teilnehmende ausschließlich österreichische Begriffe verwenden.',
    factFalseReason: 'Alle drei Standardvarietäten (D, A, CH) sind voll anerkannt.',
    factNotInText: 'Ab Herbst finden alle mündlichen ÖSD-Prüfungen nur noch ohne Prüfer statt.',
    timeInfo: 'Prüfungstermine monatlich', priceInfo: 'Modulweise oder komplett buchbar',
    adDetail: 'International anerkannte Deutschzertifikate von A1 bis C2.',
    emailTask: 'Sie haben sich für eine B2-Prüfung angemeldet, aber keine Bestätigung erhalten. Schreiben Sie eine höfliche Beschwerde/Nachfrage.',
    schreibenType: 'Beschwerde',
    picturePrompt: 'Zwei Prüflinge üben konzentriert mit Karteikarten und einem Laptop im Seminarraum.',
    debateQuestion: 'Wie bereitet man sich am effektivsten auf eine mündliche Sprachprüfung vor?',
  },
  {
    id: 'm11', country: 'Schweiz', city: 'Luzern', topic: 'Homeoffice & Work-Life-Balance',
    institution: 'Arbeitswelt-Forum Zentralschweiz', dachNote: 'Schweiz: „Ferien“ = Urlaub, „Spital“ = Krankenhaus.',
    factTrue1: 'Laut Umfragen schätzen Pendler besonders den Zeitgewinn durch zwei Homeoffice-Tage pro Woche.',
    factTrue2: 'Viele Betriebe definieren feste Kernzeiten, damit Teams trotz mobiler Arbeit gut erreichbar bleiben.',
    factFalse: 'Im Homeoffice entfallen laut Arbeitsrecht sämtliche Pausenregelungen.',
    factFalseReason: 'Ruhezeiten und Pausen gelten beim mobilen Arbeiten genauso wie im Büro.',
    factNotInText: 'Ab nächstem Monat schließen 70 Prozent aller Bürogebäude in Luzern dauerhaft.',
    timeInfo: 'Hybrid-Modelle 40–60 %', priceInfo: 'Arbeitgeber stellt Laptop bereit',
    adDetail: 'Praxisleitfaden für faires hybrides Arbeiten in KMU.',
    emailTask: 'Bewerben Sie sich auf eine Stelle als Projektassistent/in in Luzern mit flexiblen Arbeitszeiten.',
    schreibenType: 'Bewerbung',
    picturePrompt: 'Eine Frau arbeitet am Laptop an einem hellen Tisch am Fenster mit Blick auf Berge.',
    debateQuestion: 'Hilft Homeoffice der Gesundheit oder führt es zu mehr Stress durch ständige Erreichbarkeit?',
  },
  {
    id: 'm12', country: 'Deutschland', city: 'Köln', topic: 'Kulturpass für junge Erwachsene',
    institution: 'Kulturamt Köln', dachNote: 'Deutschland: Förderbudget für 18-Jährige für Bücher, Konzerte & Museen.',
    factTrue1: 'Mit dem digitalen Kulturpass erhalten junge Erwachsene ein Guthaben für Buchhandlungen, Kinos, Theater und Konzerte.',
    factTrue2: 'Ausgeschlossen sind große Online-Versandkonzerne, damit das Geld lokale Kultureinrichtungen stärkt.',
    factFalse: 'Das Guthaben kann für beliebige Elektronikartikel oder Kleidung verwendet werden.',
    factFalseReason: 'Es ist zweckgebunden für Kulturangebote wie Bücher, Musik und Eintrittskarten.',
    factNotInText: 'Der Kulturpass gilt künftig für alle Bürger ab 65 Jahren.',
    timeInfo: 'Digital per App einlösbar', priceInfo: 'Staatlich finanziertes Budget',
    adDetail: 'Über 200 Kölner Bühnen, Kinos und Buchläden nehmen teil.',
    emailTask: 'Verfassen Sie eine Stellungnahme: „Sollte der Staat Jugendlichen kulturelle Gutscheine finanzieren?“',
    schreibenType: 'Stellungnahme',
    picturePrompt: 'Jugendliche stöbern begeistert in einer kleinen unabhängigen Buchhandlung.',
    debateQuestion: 'Wie lassen sich junge Menschen stärker für Theater, Museen und Bücher begeistern?',
  },
  {
    id: 'm13', country: 'Österreich', city: 'Linz', topic: 'Industriestadt wird Kultur- & Technikzentrum',
    institution: 'Ars Electronica Center Linz', dachNote: 'Österreich: „HTL“ = Höhere Technische Lehranstalt.',
    factTrue1: 'Linz hat sich in den letzten Jahrzehnten von einer reinen Stahlstadt zu einem bekannten Zentrum für Medienkunst und Robotik gewandelt.',
    factTrue2: 'Im „Museum der Zukunft“ können Besucher selbst testen, wie künstliche Intelligenz Bilder und Musik erzeugt.',
    factFalse: 'Das Zentrum richtet sich ausschließlich an ausgebildete Informatik-Professoren.',
    factFalseReason: 'Die Ausstellungen sind verständlich für Familien, Schulklassen und Laien konzipiert.',
    factNotInText: 'Im kommenden Sommer zieht das Museum komplett nach Wien um.',
    timeInfo: 'Di–So 10:00–18:00 Uhr', priceInfo: 'Eintritt 14 Euro, ermäßigt 10 Euro',
    adDetail: 'Interaktive Labore zu KI, Robotik, Nachhaltigkeit und Kunst.',
    emailTask: 'Bewerben Sie sich um ein Sommerpraktikum im Bereich Besucherbetreuung & Technikvermittlung in Linz.',
    schreibenType: 'Bewerbung',
    picturePrompt: 'Besucher stehen in einem futuristischen Ausstellungsraum vor einer riesigen digitalen Projektion.',
    debateQuestion: 'Macht künstliche Intelligenz unseren Alltag leichter oder sollten wir vorsichtiger sein?',
  },
  {
    id: 'm14', country: 'Schweiz', city: 'St. Gallen', topic: 'Textiltradition & nachhaltige Mode',
    institution: 'Textilmuseum St. Gallen', dachNote: 'Schweiz: St. Galler Stickereien sind weltweit bekannt.',
    factTrue1: 'Neben historischen Spitzen zeigt das Museum heute, wie recycelte Fasern und faire Lieferketten die Modebranche verändern.',
    factTrue2: 'Viele Konsumenten achten wieder stärker auf langlebige Stoffe statt schneller Wegwerfmode.',
    factFalse: 'Nachhaltige Textilien können heute nur noch aus Plastikflaschen hergestellt werden.',
    factFalseReason: 'Verwendet werden auch Bio-Baumwolle, Leinen, Hanf und recycelte Naturfasern.',
    factNotInText: 'Jeder Besucher erhält am Ausgang ein kostenloses T-Shirt.',
    timeInfo: 'Täglich 10:00–17:00 Uhr', priceInfo: 'Eintritt 12 CHF',
    adDetail: 'Sonderausstellung „Stoff der Zukunft“ — Mode zwischen Handwerk und Umwelt.',
    emailTask: 'Schreiben Sie eine Stellungnahme zum Thema „Fast Fashion vs. bewusster Kleidungskonsum“.',
    schreibenType: 'Stellungnahme',
    picturePrompt: 'Ein Kleiderständer mit schlichten Naturstoffen in einem kleinen Atelier mit Nähmaschine.',
    debateQuestion: 'Sind Sie bereit, für fair produzierte Kleidung mehr Geld auszugeben?',
  },
  {
    id: 'm15', country: 'Deutschland', city: 'Frankfurt', topic: 'Anerkennung ausländischer Berufsabschlüsse',
    institution: 'IQ-Beratungsstelle Hessen', dachNote: 'Deutschland: „Anerkennungsbescheid“ prüft die Gleichwertigkeit eines Abschlusses.',
    factTrue1: 'Die Beratungsstellen helfen Fachkräften kostenlos bei der Übersetzung, Einreichung und Finanzierung von Anpassungskursen.',
    factTrue2: 'Bei reglementierten Berufen wie Pflege oder Medizin ist die offizielle Anerkennung Voraussetzung für die volle Berufserlaubnis.',
    factFalse: 'Für eine erste Beratung muss man eine hohe Gebühr von 500 Euro bezahlen.',
    factFalseReason: 'Die individuelle Anerkennungsberatung im IQ-Netzwerk ist kostenfrei.',
    factNotInText: 'Alle Verfahren werden seit Januar innerhalb von 48 Stunden abgeschlossen.',
    timeInfo: 'Beratung nach Termin (vor Ort & online)', priceInfo: 'Beratung kostenlos',
    adDetail: 'Wegweiser durch Berufsanerkennung, Fachsprachprüfung und Weiterbildung.',
    emailTask: 'Ihr Antrag auf Berufsanerkennung liegt seit fünf Monaten ohne Rückmeldung vor. Schreiben Sie eine höfliche, bestimmte Beschwerde/Sachstandsanfrage.',
    schreibenType: 'Beschwerde',
    picturePrompt: 'Eine Beraterin geht an einem Schreibtisch gemeinsam mit einem Bewerber Zeugnisse durch.',
    debateQuestion: 'Wie könnte der Berufseinstieg internationaler Fachkräfte im D-A-CH-Raum erleichtert werden?',
  },
  {
    id: 'm16', country: 'Österreich', city: 'Wien', topic: 'Pflegeberuf & Quereinstieg',
    institution: 'Wiener Gesundheitsverbund', dachNote: 'Österreich: „Pflegestipendium“ unterstützt Auszubildende und Umsteiger finanziell.',
    factTrue1: 'Um mehr Fachkräfte zu gewinnen, erhalten Auszubildende in der Pflege monatliche Ausbildungsbeiträge und Stipendien.',
    factTrue2: 'Gerade Quereinsteiger aus anderen Branchen bringen wertvolle Lebenserfahrung in Kliniken und Pflegeheime mit.',
    factFalse: 'Für eine Pflegeausbildung darf man nicht älter als 22 Jahre sein.',
    factFalseReason: 'Es gibt keine starre Altersgrenze; ausdrücklich werden auch Quereinsteiger gesucht.',
    factNotInText: 'Alle Wiener Krankenhäuser führen ab sofort die Drei-Tage-Woche ein.',
    timeInfo: 'Lehrgangsstart Frühjahr & Herbst', priceInfo: 'Ausbildungsbeitrag ab 600 €/Monat',
    adDetail: 'Sinnstiftender Beruf mit sicherer Zukunftsperspektive in Wien.',
    emailTask: 'Verfassen Sie ein Bewerbungsschreiben für die Pflegeausbildung am Wiener Gesundheitsverbund.',
    schreibenType: 'Bewerbung',
    picturePrompt: 'Eine Pflegefachkraft misst freundlich lächelnd den Blutdruck einer älteren Patientin.',
    debateQuestion: 'Was muss sich ändern, damit mehr Menschen den Pflegeberuf wählen?',
  },
  {
    id: 'm17', country: 'Schweiz', city: 'Zürich', topic: 'Carsharing & E-Mobilität im Quartier',
    institution: 'Mobility Genossenschaft Schweiz', dachNote: 'Schweiz: „Parkieren“ = parken, „Führerausweis“ = Führerschein.',
    factTrue1: 'Ein einziges Carsharing-Fahrzeug ersetzt laut Studien im Schnitt mehr als zehn private Pkw in dichten Stadtquartieren.',
    factTrue2: 'Nutzer buchen Autos flexibel per App ab einer Stunde und zahlen nur für gefahrene Zeit und Kilometer.',
    factFalse: 'Man muss sich mindestens für ein festes Auto pro Woche verpflichten.',
    factFalseReason: 'Es gibt keine Mindestnutzung; man bucht genau dann, wenn man ein Fahrzeug braucht.',
    factNotInText: 'Alle Carsharing-Autos dürfen in der Schweiz kostenlos auf Busspuren fahren.',
    timeInfo: 'Rund um die Uhr buchbar', priceInfo: 'Ab 3 CHF/Std. + km-Tarif',
    adDetail: 'Über 3.000 Fahrzeuge an Bahnhöfen und Quartierplätzen in der ganzen Schweiz.',
    emailTask: 'Ein gebuchtes Carsharing-Fahrzeug war verschmutzt und der Akku fast leer. Schreiben Sie eine formelle Beschwerde.',
    schreibenType: 'Beschwerde',
    picturePrompt: 'Eine Frau entriegelt mit dem Smartphone ein Elektroauto an einer Ladestation in der Stadt.',
    debateQuestion: 'Braucht man in einer Großstadt heute überhaupt noch ein eigenes Auto?',
  },
  {
    id: 'm18', country: 'Deutschland', city: 'Leipzig', topic: 'Stadtgärten & Klimaanpassung',
    institution: 'Grünflächenamt Leipzig', dachNote: 'Deutschland: „Schrebergarten / Kleingarten“ hat in Leipzig seinen historischen Ursprung.',
    factTrue1: 'Neben traditionellen Kleingärten entstehen heute offene Nachbarschaftsgärten auf ehemaligen Brachflächen.',
    factTrue2: 'Bäume, Beete und unversiegelte Böden kühlen die umliegenden Wohnblocks im Hochsommer spürbar ab.',
    factFalse: 'Gemeinschaftsgärten stehen nur Hauseigentümern offen.',
    factFalseReason: 'Alle Anwohnerinnen und Anwohner — besonders Mieter ohne Balkon — können mitmachen.',
    factNotInText: 'Die Stadt Leipzig verschenkt ab Mai 10.000 Rasenmäher an Bürger.',
    timeInfo: 'Offene Gartentage mittwochs & samstags', priceInfo: 'Mitmachen kostenlos',
    adDetail: 'Gemeinsam gärtnern, Regenwasser sammeln und Kinder an Natur heranführen.',
    emailTask: 'Schreiben Sie eine Stellungnahme: „Grünflächen oder neue Parkplätze — was brauchen unsere Städte dringender?“',
    schreibenType: 'Stellungnahme',
    picturePrompt: 'Kinder und Erwachsene gießen gemeinsam Gemüsebeete zwischen Wohnhäusern.',
    debateQuestion: 'Wie wichtig sind Parks und Gärten für das Zusammenleben in einer Großstadt?',
  },
  {
    id: 'm19', country: 'Österreich', city: 'Klagenfurt', topic: 'Zweisprachige Bildung & Nachbarschaft',
    institution: 'Bildungsdirektion Kärnten', dachNote: 'Österreich: In Kärnten ist Slowenisch neben Deutsch anerkannte Minderheitensprache.',
    factTrue1: 'In vielen Kindergärten und Volksschulen lernen Kinder spielerisch beide Sprachen und entdecken gemeinsame Traditionen.',
    factTrue2: 'Unternehmen im Alpen-Adria-Raum schätzen zweisprachige Absolventen für Handel und Tourismus.',
    factFalse: 'Zweisprachige Schulen stehen nur Kindern aus zweisprachigen Familien offen.',
    factFalseReason: 'Alle interessierten Familien können ihre Kinder unabhängig von der Muttersprache anmelden.',
    factNotInText: 'Jede Schule in Kärnten bietet ab Herbst auch Japanisch als Pflichtfach an.',
    timeInfo: 'Anmeldung im Februar', priceInfo: 'Öffentliche Schulen gebührenfrei',
    adDetail: 'Sprachen verbinden Regionen: Bildung im Dreiländereck Österreich–Slowenien–Italien.',
    emailTask: 'Verfassen Sie eine Stellungnahme zum Thema „Vorteile mehrsprachiger Erziehung für Kinder“.',
    schreibenType: 'Stellungnahme',
    picturePrompt: 'Grundschulkinder basteln gemeinsam Plakate mit Wörtern in zwei Sprachen.',
    debateQuestion: 'Sollten Kinder schon in der Grundschule regelmäßig eine zweite Sprache lernen?',
  },
  {
    id: 'm20', country: 'Deutschland', city: 'Freiburg', topic: 'Solarenergie auf Balkon & Dach',
    institution: 'Energieagentur Regio Freiburg', dachNote: 'Deutschland: „Balkonkraftwerk“ = kleines Stecker-Solargerät für Mieter.',
    factTrue1: 'Auch Mieter können mit kompakten Stecker-Solargeräten am Balkongeländer einen Teil ihres eigenen Stroms erzeugen.',
    factTrue2: 'Vereinfachte Anmelderegeln und sinkende Anschaffungspreise haben zu einem starken Boom geführt.',
    factFalse: 'Für jedes Balkonkraftwerk muss zwingend eine teure Baugenehmigung beantragt werden.',
    factFalseReason: 'In der Regel genügt eine einfache Online-Registrierung und die Abstimmung mit dem Vermieter.',
    factNotInText: 'Ein einziges Balkonmodul deckt den kompletten Winterheizbedarf eines Mehrfamilienhauses.',
    timeInfo: 'Kostenlose Bürgerberatung dienstags', priceInfo: 'Kommunaler Zuschuss bis 200 €',
    adDetail: 'Unabhängige Beratung zu Solartechnik, Stromsparen und Fördermitteln.',
    emailTask: 'Sie möchten ein Balkonkraftwerk anbringen und bitten Ihre Hausverwaltung um Zustimmung — oder beschweren sich über eine pauschale Ablehnung.',
    schreibenType: 'Beschwerde',
    picturePrompt: 'Zwei dunkle Solarmodule sind ordentlich an einem sonnigen Wohnungsbalkon montiert.',
    debateQuestion: 'Wie können auch Mieterinnen und Mieter aktiv zum Klimaschutz beitragen?',
  },
];

/* ============================================================================
 * 3. ÖSD C1 & C2 — 20 AUTHENTIC D-A-CH SCIENTIFIC & ECONOMIC SCENARIOS
 * ============================================================================ */

const OESD_ADV_SCENARIOS: readonly DachScenario[] = [
  {
    id: 'a01', country: 'Schweiz', city: 'Zürich', topic: 'Quantenforschung & Technologietransfer an der ETH',
    institution: 'ETH Zürich — Zentrum für Technologietransfer', dachNote: 'Schweiz: Enge Verzahnung von Grundlagenforschung und Spin-off-Gründungen.',
    factTrue1: 'Zahlreiche Schweizer Start-ups entstehen unmittelbar aus universitären Forschungslaboren und sichern hohe Wertschöpfung.',
    factTrue2: 'Entscheidend für den Markterfolg ist neben wissenschaftlicher Exzellenz der rasche Zugang zu Risikokapital und Fachkräften.',
    factFalse: 'Grundlagenforschung wird an der ETH ausschließlich von privaten Großbanken finanziert.',
    factFalseReason: 'Sie stützt sich primär auf öffentliche Bundesmittel, ergänzt durch Drittmittel und Kooperationen.',
    factNotInText: 'Bis 2029 wird jedes Schweizer Unternehmen über einen eigenen Quantencomputer verfügen.',
    timeInfo: 'Symposium im Herbst', priceInfo: 'Forschungsbericht open access',
    adDetail: 'Wie wissenschaftliche Durchbrüche den Weg aus dem Labor in die Wirtschaft finden.',
    emailTask: 'Fassen Sie die Thesen zum Technologietransfer zusammen und erörtern Sie, wie stark Universitäten wirtschaftlichen Nutzen priorisieren sollten.',
    schreibenType: 'Erörterung & Zusammenfassung',
    picturePrompt: 'Wissenschaftler prüfen ein hochkomplexes optisches Laborinstrument.',
    debateQuestion: 'Gefährdet eine starke Wirtschaftsorientierung die Freiheit der Grundlagenforschung?',
  },
  {
    id: 'a02', country: 'Österreich', city: 'Wien', topic: 'Sozialer Wohnbau als internationales Modell',
    institution: 'Institut für Stadtforschung Wien', dachNote: 'Österreich: „Gemeindebau“ = kommunale Wohnanlagen mit sozialer Durchmischung.',
    factTrue1: 'Mehr als die Hälfte der Wiener Bevölkerung lebt in kommunalen oder öffentlich geförderten Wohnungen mit stabilen Mieten.',
    factTrue2: 'Durch hohe Einkommensgrenzen entsteht eine breite soziale Durchmischung statt isolierter Problemviertel.',
    factFalse: 'Geförderte Wohnungen in Wien stehen ausschließlich Studierenden zur Verfügung.',
    factFalseReason: 'Sie richten sich an breite Schichten der arbeitenden Bevölkerung und Familien.',
    factNotInText: 'Wien hat im letzten Jahr alle privaten Bauträger vollständig verboten.',
    timeInfo: 'Tagung zur Stadtökonomie', priceInfo: 'Studie frei abrufbar',
    adDetail: 'Langfristige Bodenpolitik und geförderter Wohnbau im europäischen Vergleich.',
    emailTask: 'Erörtern Sie anhand des Wiener Modells die Vor- und Nachteile langfristiger staatlicher Boden- und Wohnbaupolitik.',
    schreibenType: 'Erörterung & Zusammenfassung',
    picturePrompt: 'Großzügige Wohnanlage mit begrünten Höfen, Spielplätzen und Nahversorgung.',
    debateQuestion: 'Lässt sich das Wiener Wohnungsmodell auf andere europäische Metropolen übertragen?',
  },
  {
    id: 'a03', country: 'Deutschland', city: 'Frankfurt', topic: 'Geldpolitik, Inflation & Kaufkraft im Euroraum',
    institution: 'Institut für Makroökonomie Frankfurt', dachNote: 'Deutschland: Frankfurt am Main ist Sitz der Europäischen Zentralbank (EZB).',
    factTrue1: 'Zinserhöhungen dämpfen mittelfristig den Preisauftrieb, verteuern zugleich jedoch Investitionskredite für Unternehmen und Bauherren.',
    factTrue2: 'Ökonomen debattieren intensiv über den Zielkonflikt zwischen Preisstabilität und konjunktureller Dynamik.',
    factFalse: 'Zinsentscheidungen der Zentralbank wirken stets unmittelbar innerhalb weniger Tage auf Verbraucherpreise.',
    factFalseReason: 'Geldpolitische Impulse entfalten ihre volle Wirkung erfahrungsgemäß erst mit mehreren Quartalen Verzögerung.',
    factNotInText: 'Die EZB plant ab nächstem Jahr eine Rückkehr zu nationalen Währungen.',
    timeInfo: 'Quartalsbericht Geldpolitik', priceInfo: 'Öffentliches Diskussionspapier',
    adDetail: 'Analyse der Wechselwirkungen zwischen Leitzins, Arbeitsmarkt und Inflation.',
    emailTask: 'Erörtern Sie den wirtschaftspolitischen Zielkonflikt zwischen Inflationsbekämpfung und Wachstumsförderung.',
    schreibenType: 'Erörterung & Zusammenfassung',
    picturePrompt: 'Skyline des Frankfurter Bankenviertels mit moderner Glasarchitektur.',
    debateQuestion: 'Wie lassen sich Haushalte mit geringem Einkommen bei hoher Inflation zielgenau entlasten?',
  },
  {
    id: 'a04', country: 'Österreich', city: 'Graz', topic: 'Dekarbonisierung der Grundstoffindustrie',
    institution: 'Kompetenzzentrum Grüne Metallurgie Steiermark', dachNote: 'Österreich: Steiermark & Oberösterreich sind Kernregionen der Stahl- und Fahrzeugindustrie.',
    factTrue1: 'Die Umstellung von Kohlehochöfen auf Elektrolichtbogenöfen und grünen Wasserstoff erfordert Milliardeninvestitionen und riesige Mengen erneuerbaren Stroms.',
    factTrue2: 'Ohne verlässliche europäische Leitmärkte droht die Abwanderung energieintensiver Betriebe in Länder mit schwächeren Umweltauflagen.',
    factFalse: 'Grüner Stahl lässt sich bereits heute günstiger produzieren als herkömmlicher Hochofenstahl.',
    factFalseReason: 'Hohe Strom- und Wasserstoffkosten machen klimaneutralen Stahl vorerst teurer.',
    factNotInText: 'Österreich will bis 2027 sämtliche Industrieproduktion einstellen.',
    timeInfo: 'Industrieforum Frühjahr', priceInfo: 'Fachpublikation',
    adDetail: 'Transformationspfade für klimaneutrale Produktion im Herzen Europas.',
    emailTask: 'Verfassen Sie eine akademische Erörterung zur Frage: „Industriestandort vs. Klimaneutralität — Widerspruch oder Zukunftsstrategie?“',
    schreibenType: 'Erörterung & Zusammenfassung',
    picturePrompt: 'Moderne Industrieanlage mit Solarfeldern und Wasserstoff-Speichertanks.',
    debateQuestion: 'Sollte der Staat industrielle Transformation direkt subventionieren oder über CO2-Preise steuern?',
  },
  {
    id: 'a05', country: 'Schweiz', city: 'Basel', topic: 'Biomedizin, Genforschung & ethische Grenzen',
    institution: 'Bioethik-Kommission Universität Basel', dachNote: 'Schweiz: Basel zählt zu den weltweit führenden Life-Science-Standorten.',
    factTrue1: 'Präzise Gen-Scheren eröffnen neue Therapien gegen bisher unheilbare Erbkrankheiten, werfen jedoch tiefgreifende ethische Fragen auf.',
    factTrue2: 'Fachgremien fordern international abgestimmte Schutzgrenzen, um missbräuchliche Eingriffe in die menschliche Keimbahn zu verhindern.',
    factFalse: 'Die medizinische Forschung lehnt jegliche gesetzliche Regulierung neuer Gentechniken ab.',
    factFalseReason: 'Gerade viele Forschende verlangen klare, weltweit verbindliche ethische Leitplanken.',
    factNotInText: 'Ab kommendem Jahr werden Gentherapien kostenlos in jeder Apotheke verabreicht.',
    timeInfo: 'Ethik-Kolloquium Basel', priceInfo: 'Tagungsband online',
    adDetail: 'Medizinischer Fortschritt zwischen Heilungschance und gesellschaftlicher Verantwortung.',
    emailTask: 'Fassen Sie die zentralen ethischen Argumente zusammen und nehmen Sie differenziert zu modernen Gentherapien Stellung.',
    schreibenType: 'Erörterung & Zusammenfassung',
    picturePrompt: 'Biochemikerin analysiert Zellproben an einem digitalen Mikroskop.',
    debateQuestion: 'Wo verlaufen die ethischen Grenzen medizinischer Machbarkeit?',
  },
  {
    id: 'a06', country: 'Deutschland', city: 'München', topic: 'Künstliche Intelligenz & Arbeitsproduktivität',
    institution: 'Wirtschaftsforschungsinstitut München', dachNote: 'Deutschland: Mittelstand als Rückgrat der Volkswirtschaft.',
    factTrue1: 'Während Großkonzerne KI-Systeme rasch integrieren, zögern viele mittelständische Betriebe wegen Datenschutzfragen und fehlender Fachkräfte.',
    factTrue2: 'Empirische Daten zeigen die größten Produktivitätsgewinne dort, wo KI menschliche Expertise ergänzt statt ersetzt.',
    factFalse: 'Studien belegen, dass KI im Mittelstand bereits flächendeckend alle Verwaltungsstellen ersetzt hat.',
    factFalseReason: 'Im Mittelstand verläuft die Einführung schrittweise und meist unterstützend.',
    factNotInText: 'Die Bundesregierung plant eine Pflicht zur Nutzung einheitlicher KI-Software bis Dezember.',
    timeInfo: 'Konjunkturstudie Herbst', priceInfo: 'Kostenloser Download',
    adDetail: 'Digitalisierung im deutschsprachigen Mittelstand — Chancen und Hemmnisse.',
    emailTask: 'Erörtern Sie die wirtschaftlichen und sozialen Folgen des KI-Einsatzes in mittelständischen Unternehmen.',
    schreibenType: 'Erörterung & Zusammenfassung',
    picturePrompt: 'Ingenieure vergleichen auf einem großen Bildschirm Produktionsdaten mit Analysen.',
    debateQuestion: 'Wie können mittelständische Betriebe technologisch Schritt halten, ohne Beschäftigte zu überfordern?',
  },
  {
    id: 'a07', country: 'Österreich', city: 'Innsbruck', topic: 'Alpen-Hydrologie & Wasserwirtschaft im Klimawandel',
    institution: 'Institut für Gebirgsforschung Innsbruck', dachNote: 'Österreich: „Wasserkraft“ deckt über 60 % der österreichischen Stromerzeugung.',
    factTrue1: 'Der rapide Rückgang alpiner Gletscher verändert die saisonale Wasserführung großer Flüsse und stellt Wasserkraftwerke vor neue Herausforderungen.',
    factTrue2: 'Um Nutzungskonflikte zwischen Energiegewinnung, Landwirtschaft und Naturschutz zu entschärfen, bedarf es grenzüberschreitender Wasserstrategien.',
    factFalse: 'Schmelzende Gletscher garantieren dauerhaft steigende Wassermengen in allen Sommermonaten.',
    factFalseReason: 'Nach einer Übergangsphase sinkt das sommerliche Schmelzwasserangebot langfristig deutlich.',
    factNotInText: 'Österreich schaltet bis 2030 alle Wasserkraftwerke ab.',
    timeInfo: 'Alpen-Klimabericht', priceInfo: 'Wissenschaftliche Kurzfassung',
    adDetail: 'Folgen der Gletscherschmelze für Energie, Trinkwasser und Ökosysteme.',
    emailTask: 'Fassen Sie die ökologischen Folgen der Gletscherschmelze zusammen und erörtern Sie politische Anpassungsstrategien.',
    schreibenType: 'Erörterung & Zusammenfassung',
    picturePrompt: 'Ein schmelzender Hochgebirgsgletscher speist einen hellblauen Stausee.',
    debateQuestion: 'Wie lassen sich Energiesicherheit und Gewässerschutz im Alpenraum vereinbaren?',
  },
  {
    id: 'a08', country: 'Schweiz', city: 'Bern', topic: 'Föderalismus zwischen Bürgernähe und Effizienz',
    institution: 'Zentrum für Demokratie & Föderalismus Bern', dachNote: 'Schweiz: 26 Kantone mit weitreichender Autonomie in Bildung und Steuern.',
    factTrue1: 'Föderale Strukturen ermöglichen passgenaue regionale Lösungen und fördern politischen Wettbewerb um erfolgreiche Reformen.',
    factTrue2: 'In Krisen oder bei digitalen Infrastrukturprojekten können 26 unterschiedliche kantonale Vorgaben jedoch rasche Entscheidungen erschweren.',
    factFalse: 'Im Schweizer Föderalismus legt der Bund sämtliche Schul- und Steuersätze zentral fest.',
    factFalseReason: 'Bildung und weite Teile der Steuerpolitik liegen wesentlich in der Zuständigkeit der Kantone.',
    factNotInText: 'Die Kantone haben beschlossen, ab 2028 ein gemeinsames Parlament ohne Regionen einzuführen.',
    timeInfo: 'Politikwissenschaftliche Reihe', priceInfo: 'Open Access',
    adDetail: 'Stärken und Reibungsverluste föderaler Systeme im D-A-CH-Vergleich.',
    emailTask: 'Erörtern Sie die Vor- und Nachteile föderaler Staatsstrukturen im Vergleich zu zentralistischen Modellen.',
    schreibenType: 'Erörterung & Zusammenfassung',
    picturePrompt: 'Historisches Bundeshaus in Bern mit einem offenen Platz voller Passanten.',
    debateQuestion: 'Überwiegen im Bildungs- und Gesundheitswesen die Vorteile regionaler Autonomie oder einheitlicher Standards?',
  },
  {
    id: 'a09', country: 'Deutschland', city: 'Berlin', topic: 'Plattformökonomie & soziale Absicherung',
    institution: 'Institut für Arbeitsrecht & Digitalwirtschaft Berlin', dachNote: 'Deutschland: Debatte über „Scheinselbstständigkeit“ bei Liefer- und Fahrdiensten.',
    factTrue1: 'Digitale Vermittlungsplattformen bieten flexible Zuverdienste, verlagern aber oft unternehmerische Risiken auf einzelne Fahrer und Kuriere.',
    factTrue2: 'Europäische Richtlinien zielen darauf ab, klare Kriterien für faire Löhne, Unfallschutz und transparente Algorithmen zu etablieren.',
    factFalse: 'Plattformbeschäftigte verfügen automatisch überall über unbefristete Vollzeitverträge.',
    factFalseReason: 'Viele arbeiten befristet oder als Solo-Selbstständige mit schwächerer sozialer Absicherung.',
    factNotInText: 'Alle Liefer-Apps wurden in Berlin per Gerichtsbeschluss dauerhaft verboten.',
    timeInfo: 'Arbeitsmarktkonferenz', priceInfo: 'Dossier abrufbar',
    adDetail: 'Regulierung digitaler Arbeit zwischen Flexibilität und Arbeitnehmerschutz.',
    emailTask: 'Analysieren und erörtern Sie, wie Arbeitsrecht mit neuen digitalen Plattformmodellen Schritt halten kann.',
    schreibenType: 'Erörterung & Zusammenfassung',
    picturePrompt: 'Ein Fahrradkurier prüft eine Lieferroute auf dem Smartphone an einer belebten Kreuzung.',
    debateQuestion: 'Wie viel Flexibilität darf auf Kosten sozialer Absicherung gehen?',
  },
  {
    id: 'a10', country: 'Österreich', city: 'Salzburg', topic: 'Kulturökonomie & Festspiel-Tourismus',
    institution: 'Forschungsstelle Kulturwirtschaft Salzburg', dachNote: 'Österreich: Die Salzburger Festspiele generieren erhebliche regionale Wertschöpfung.',
    factTrue1: 'Große Kulturfestivals sichern Tausende Arbeitsplätze in Hotellerie, Gastronomie und Handwerk weit über den eigentlichen Kunstbetrieb hinaus.',
    factTrue2: 'Gleichzeitig klagen Einheimische über steigende Immobilienpreise und zeitweise überfüllte Altstadtgassen.',
    factFalse: 'Kulturfestivals verursachen für die Region ausschließlich finanzielle Verluste.',
    factFalseReason: 'Sie erwirtschaften ein Vielfaches der öffentlichen Zuschüsse an regionaler Wertschöpfung und Steuern.',
    factNotInText: 'Die Salzburger Festspiele finden künftig nur noch alle drei Jahre statt.',
    timeInfo: 'Kulturökonomischer Bericht', priceInfo: 'Öffentlich zugänglich',
    adDetail: 'Zwischen internationaler Strahlkraft und Lebensqualität der Stadtbevölkerung.',
    emailTask: 'Erörtern Sie die wirtschaftlichen Chancen und sozialen Nebenwirkungen kultureller Großereignisse für historische Städte.',
    schreibenType: 'Erörterung & Zusammenfassung',
    picturePrompt: 'Festlich gekleidete Konzertbesucher flanieren vor einer barocken Fassade in Salzburg.',
    debateQuestion: 'Wie können Kulturstädte Tourismus und bezahlbares Wohnen für Einheimische in Balance halten?',
  },
  {
    id: 'a11', country: 'Schweiz', city: 'St. Gallen', topic: 'Unternehmensethik & nachhaltige Finanzmärkte',
    institution: 'Forschungszentrum Nachhaltige Ökonomie St. Gallen', dachNote: 'Schweiz: ESG-Kriterien = Umwelt, Soziales und verantwortungsvolle Unternehmensführung.',
    factTrue1: 'Immer mehr institutionelle Anleger prüfen Klimarisiken und soziale Standards, weil fehlende Nachhaltigkeit auch finanzielle Risiken birgt.',
    factTrue2: 'Gleichzeitig erschweren uneinheitliche Bewertungskriterien die Unterscheidung zwischen echtem Engagement und bloßem Greenwashing.',
    factFalse: 'Nachhaltige Fonds erzielen nachweislich grundsätzlich gar keine Rendite.',
    factFalseReason: 'Langfristige Studien zeigen wettbewerbsfähige Renditen bei teils geringeren Ausfallrisiken.',
    factNotInText: 'Alle Banken in St. Gallen vergeben Kredite ab sofort zinslos.',
    timeInfo: 'Jahresbericht Nachhaltigkeit', priceInfo: 'Open Access',
    adDetail: 'Transparenzstandards gegen Greenwashing auf internationalen Finanzmärkten.',
    emailTask: 'Fassen Sie die Kritik an fehlenden Standards zusammen und erörtern Sie die Wirksamkeit nachhaltiger Geldanlagen.',
    schreibenType: 'Erörterung & Zusammenfassung',
    picturePrompt: 'Studierende analysieren Wirtschaftsgrafiken in einem modernen Hörsaal.',
    debateQuestion: 'Können Kapitalmärkte den ökologischen Wandel wirksam beschleunigen?',
  },
  {
    id: 'a12', country: 'Deutschland', city: 'Hamburg', topic: 'Welthandel, Häfen & grüne Schifffahrt',
    institution: 'Institut für Maritime Wirtschaft Hamburg', dachNote: 'Deutschland: Über 80 % des weltweiten Warenhandels laufen über den Seeweg.',
    factTrue1: 'Die internationale Seeschifffahrt sucht nach klimaneutralen Treibstoffen wie grünem Methanol oder Ammoniak, um Schweröl abzulösen.',
    factTrue2: 'Landstromanlagen in großen Häfen verringern bereits heute Lärm und Abgase für angrenzende Stadtteile erheblich.',
    factFalse: 'Containerschiffe fahren heute bereits mehrheitlich emissionsfrei mit Solarzellen.',
    factFalseReason: 'Große Frachtschiffe nutzen überwiegend noch fossile Kraftstoffe; Alternativen befinden sich im Hochlauf.',
    factNotInText: 'Der Hamburger Hafen schließt ab 2029 für sämtliche Frachtschiffe aus Asien.',
    timeInfo: 'Maritime Studie', priceInfo: 'Frei verfügbar',
    adDetail: 'Logistikketten im Wandel zwischen Versorgungssicherheit und Klimazielen.',
    emailTask: 'Erörtern Sie die Herausforderungen der Dekarbonisierung globaler Transport- und Lieferketten.',
    schreibenType: 'Erörterung & Zusammenfassung',
    picturePrompt: 'Riesige Containerbrücken beladen ein Frachtschiff im Hamburger Hafen bei Sonnenuntergang.',
    debateQuestion: 'Sollte globaler Handel stärker regionalisiert werden oder überwiegen die Vorteile weltweiter Arbeitsteilung?',
  },
  {
    id: 'a13', country: 'Österreich', city: 'Linz', topic: 'Kreislaufwirtschaft & Rohstoffsouveränität',
    institution: 'Forschungsverbund Circular Economy Oberösterreich', dachNote: 'Österreich: Hohe Recyclingquoten bei Papier, Glas und Industriemetallen.',
    factTrue1: 'Systematisches Recycling seltener Metalle aus Elektronikschrott verringert die Abhängigkeit Europas von wenigen Rohstofflieferanten.',
    factTrue2: 'Entscheidend ist ein kreislauffähiges Produktdesign, bei dem Geräte bereits ab Werk leicht zerlegbar konstruiert werden.',
    factFalse: 'Recycling ersetzt jede Notwendigkeit, den Gesamtverbrauch an Rohstoffen zu senken.',
    factFalseReason: 'Wissenschaftler betonen, dass Langlebigkeit und Reduktion ebenso wichtig sind wie Recycling.',
    factNotInText: 'In Oberösterreich wird seit diesem Jahr gar kein Kunststoff mehr verwendet.',
    timeInfo: 'Symposium Ressourceneffizienz', priceInfo: 'Tagungsbericht online',
    adDetail: 'Vom linearen Wegwerfmodell zu geschlossenen Stoffkreisläufen.',
    emailTask: 'Fassen Sie die Prinzipien der Kreislaufwirtschaft zusammen und erörtern Sie politische sowie unternehmerische Hebel.',
    schreibenType: 'Erörterung & Zusammenfassung',
    picturePrompt: 'Sortierte Metall- und Kunststoffgranulate in einer hochmodernen Recyclinganlage.',
    debateQuestion: 'Wie lässt sich Produktlanglebigkeit wirtschaftlich attraktiver machen als schneller Ersatz?',
  },
  {
    id: 'a14', country: 'Schweiz', city: 'Genf / Zürich', topic: 'Multilateralismus & internationale Diplomatie',
    institution: 'Schweizerische Gesellschaft für Außenpolitik', dachNote: 'Schweiz: Tradition der Neutralität und Sitz zahlreicher internationaler Organisationen.',
    factTrue1: 'Globale Herausforderungen wie Klimawandel, Pandemien oder Cybersicherheit lassen sich durch nationale Alleingänge kaum wirksam bewältigen.',
    factTrue2: 'Gleichzeitig geraten internationale Institutionen durch geopolitische Spannungen unter Reform- und Legitimationsdruck.',
    factFalse: 'Internationale Verträge spielen im 21. Jahrhundert keinerlei praktische Rolle mehr.',
    factFalseReason: 'In Bereichen wie Luftfahrt, Handel, Umwelt und Menschenrechten bleiben sie unverzichtbare Grundlage.',
    factNotInText: 'Die Vereinten Nationen verlegen ihren gesamten Hauptsitz ab Herbst nach Bern.',
    timeInfo: 'Außenpolitisches Kolloquium', priceInfo: 'Eintritt frei',
    adDetail: 'Zukunft internationaler Zusammenarbeit in einer multipolaren Welt.',
    emailTask: 'Erörtern Sie die Leistungsfähigkeit und Reformbedürftigkeit internationaler Organisationen in der Gegenwart.',
    schreibenType: 'Erörterung & Zusammenfassung',
    picturePrompt: 'Delegierte diskutieren mit Kopfhörern in einem großen runden Konferenzsaal.',
    debateQuestion: 'Warum bleibt multilaterale Diplomatie trotz langsamer Kompromisse unverzichtbar?',
  },
  {
    id: 'a15', country: 'Deutschland', city: 'Heidelberg', topic: 'Personalisierte Medizin & Datenschutz',
    institution: 'Interdisziplinäres Gesundheitszentrum Heidelberg', dachNote: 'Deutschland: „Elektronische Patientenakte (ePA)“ als Kernprojekt der Digitalisierung.',
    factTrue1: 'Die Auswertung großer medizinischer Datenmengen ermöglicht präzisere Krebsbehandlungen mit geringeren Nebenwirkungen.',
    factTrue2: 'Patientenverbände verlangen zugleich höchste Verschlüsselungsstandards und volle Kontrolle darüber, wer Gesundheitsdaten einsehen darf.',
    factFalse: 'Digitale Gesundheitsdaten werden automatisch ohne Einwilligung an Arbeitgeber weitergeleitet.',
    factFalseReason: 'Strenge Datenschutzgesetze untersagen eine solche Weitergabe strikt.',
    factNotInText: 'Ab sofort werden alle Operationen in Heidelberg ausschließlich von Robotern durchgeführt.',
    timeInfo: 'Medizininformatik-Forum', priceInfo: 'Öffentlicher Vortrag',
    adDetail: 'Fortschritte personalisierter Diagnostik im Spannungsfeld zum Datenschutz.',
    emailTask: 'Erörtern Sie die Chancen und datenschutzrechtlichen Risiken einer flächendeckenden elektronischen Patientenakte.',
    schreibenType: 'Erörterung & Zusammenfassung',
    picturePrompt: 'Ärztin bespricht digitale Befunddaten auf einem Tablet mit einem Patienten.',
    debateQuestion: 'Wo endet der sinnvolle Datenschutz und wo behindert er lebensrettende Forschung?',
  },
  {
    id: 'a16', country: 'Österreich', city: 'Wien', topic: 'Medienkompetenz & öffentlich-rechtlicher Rundfunk',
    institution: 'Medienforschungsinstitut Wien', dachNote: 'Österreich/D-A-CH: ORF (AT), SRG SSR (CH), ARD/ZDF (DE).',
    factTrue1: 'Unabhängige, beitragsfinanzierte Medien sollen verlässliche Information, kulturelle Vielfalt und regionale Berichterstattung jenseits von Klickzahlen sichern.',
    factTrue2: 'Kritiker fordern indessen schlankere Strukturen, größere Transparenz bei den Kosten und attraktivere digitale Formate für jüngere Zielgruppen.',
    factFalse: 'Öffentlich-rechtliche Sender senden ausschließlich klassische Radioprogramme ohne Online-Angebote.',
    factFalseReason: 'Mediatheken, Podcasts und Faktencheck-Formate gehören heute zu ihren Kernangeboten.',
    factNotInText: 'Der ORF wird im kommenden Monat vollständig privatisiert.',
    timeInfo: 'Medientage Wien', priceInfo: 'Studie online',
    adDetail: 'Rolle unabhängiger Medien im Zeitalter algorithmischer Nachrichtenströme.',
    emailTask: 'Erörtern Sie die Bedeutung und Reformnotwendigkeit des öffentlich-rechtlichen Rundfunks im D-A-CH-Raum.',
    schreibenType: 'Erörterung & Zusammenfassung',
    picturePrompt: 'Journalistinnen arbeiten an Monitoren in einer modernen Nachrichtenredaktion.',
    debateQuestion: 'Braucht eine demokratische Gesellschaft einen solidarisch finanzierten öffentlichen Rundfunk?',
  },
  {
    id: 'a17', country: 'Schweiz', city: 'Lausanne / Zürich', topic: 'Schienenverkehr & Alpentransit (NEAT)',
    institution: 'Verkehrswissenschaftliches Institut Schweiz', dachNote: 'Schweiz: Der Gotthard-Basistunnel ist mit 57 km der längste Eisenbahntunnel der Welt.',
    factTrue1: 'Durch massive Investitionen in Basistunnel und leistungsfähige Zulaufstrecken verlagert die Schweiz über zwei Drittel des alpenquerenden Güterverkehrs auf die Schiene.',
    factTrue2: 'Eine eng abgestimmte Infrastrukturplanung mit den Nachbarländern Deutschland, Österreich und Italien bleibt jedoch unerlässlich.',
    factFalse: 'Durch den Bau des Gotthard-Basistunnels ist die Fahrzeit zwischen Nord- und Südschweiz länger geworden.',
    factFalseReason: 'Flachbahnstrecken haben Reise- und Gütertransportzeiten deutlich verkürzt.',
    factNotInText: 'Im Gotthard-Basistunnel dürfen ab nächstem Jahr auch private Pkw fahren.',
    timeInfo: 'Verkehrsbericht Alpenraum', priceInfo: 'Kostenfrei abrufbar',
    adDetail: 'Wie langfristige Verkehrsplanung Güter von der Autobahn auf die Bahn verlagert.',
    emailTask: 'Fassen Sie die Erfolgsfaktoren der Schweizer Bahnpolitik zusammen und erörtern Sie deren Übertragbarkeit auf Europa.',
    schreibenType: 'Erörterung & Zusammenfassung',
    picturePrompt: 'Ein moderner Schnellzug fährt durch eine spektakuläre Alpenlandschaft aus einem Tunnel.',
    debateQuestion: 'Warum gelingt die Verlagerung von Gütern auf die Schiene in manchen Ländern besser als in anderen?',
  },
  {
    id: 'a18', country: 'Deutschland', city: 'Dresden', topic: 'Halbleiterforschung & europäische Technologiesouveränität',
    institution: 'Forschungscluster Mikroelektronik Sachsen', dachNote: 'Deutschland: „Silicon Saxony“ zählt zu Europas wichtigsten Halbleiterstandorten.',
    factTrue1: 'Halbleiter bilden die unverzichtbare Grundlage für Medizintechnik, Energienetze, Fahrzeuge und Kommunikationssysteme.',
    factTrue2: 'Der Ausbau europäischer Produktionskapazitäten verringert geopolitische Risiken, verlangt jedoch enorme Investitionen in Ausbildung und Wasserrecycling.',
    factFalse: 'Mikrochips werden in Europa heute nahezu vollständig ohne internationale Lieferanten hergestellt.',
    factFalseReason: 'Die Chipproduktion beruht weiterhin auf hochspezialisierten globalen Wertschöpfungsketten.',
    factNotInText: 'Alle Halbleiterfabriken in Dresden stellen ab Herbst auf manuelle Handarbeit um.',
    timeInfo: 'Technologietag Sachsen', priceInfo: 'Bericht online',
    adDetail: 'Zwischen industriepolitischer Förderung und globaler Arbeitsteilung.',
    emailTask: 'Erörtern Sie Chancen und Risiken staatlicher Industriepolitik zur Stärkung europäischer Schlüsseltechnologien.',
    schreibenType: 'Erörterung & Zusammenfassung',
    picturePrompt: 'Techniker im Reinraum prüfen glänzende Silizium-Wafer unter hellem Licht.',
    debateQuestion: 'Wie viel technologische Eigenständigkeit braucht Europa im 21. Jahrhundert?',
  },
  {
    id: 'a19', country: 'Österreich', city: 'Wien / Graz', topic: 'Alternde Gesellschaft & Generationenvertrag',
    institution: 'Demografie-Zentrum Österreich', dachNote: 'Österreich: „Pension“ = Rente im österreichischen Standarddeutsch.',
    factTrue1: 'Steigende Lebenserwartung und niedrige Geburtenraten verschieben das Verhältnis zwischen Erwerbstätigen und Pensionsbeziehern spürbar.',
    factTrue2: 'Ökonomen diskutieren neben einem höheren faktischen Pensionsantrittsalter vor allem bessere Kinderbetreuung und gezielte Qualifizierung älterer Beschäftigter.',
    factFalse: 'Die demografische Entwicklung betrifft ausschließlich das Pensionssystem und hat keine Auswirkungen auf den Arbeitsmarkt.',
    factFalseReason: 'Sie verschärft gleichzeitig den Fachkräftemangel in nahezu allen Branchen.',
    factNotInText: 'Österreich hebt das gesetzliche Pensionsalter ab Januar sofort auf 75 Jahre an.',
    timeInfo: 'Demografie-Symposium', priceInfo: 'Bericht frei zugänglich',
    adDetail: 'Nachhaltige Sozialsysteme zwischen Generationengerechtigkeit und Lebensarbeitszeit.',
    emailTask: 'Erörtern Sie tragfähige Reformansätze zur Sicherung des Generationenvertrags in alternden Gesellschaften.',
    schreibenType: 'Erörterung & Zusammenfassung',
    picturePrompt: 'Ältere und jüngere Kolleginnen arbeiten partnerschaftlich gemeinsam an einem Projekt.',
    debateQuestion: 'Wie lässt sich der Generationenvertrag fair zwischen Jung und Alt neu austarieren?',
  },
  {
    id: 'a20', country: 'Deutschland', city: 'Freiburg / Basel', topic: 'Grenzüberschreitende Wissenschaftsregion Oberrhein',
    institution: 'Eucor — The European Campus', dachNote: 'D-A-CH/Europa: Hochschulverbund über Deutschland, Frankreich und die Schweiz hinweg.',
    factTrue1: 'Studierende können ohne zusätzliche Studiengebühren Vorlesungen und Labore an fünf Partneruniversitäten in drei Ländern nutzen.',
    factTrue2: 'Solche regionalen Kooperationen zeigen, wie europäische Integration im Alltag ganz praktisch Mehrwert für Forschung und Berufseinstieg schafft.',
    factFalse: 'Studierende dürfen immer nur an einer einzigen Universität im Verbund Kurse belegen.',
    factFalseReason: 'Gerade die freie Kurswahl über Landesgrenzen hinweg ist das Kernprinzip des Verbunds.',
    factNotInText: 'Alle fünf Universitäten werden im kommenden Jahr zu einer einzigen Schule zusammengelegt.',
    timeInfo: 'Semesterstart Oktober & April', priceInfo: 'Mobilitätskostenzuschuss verfügbar',
    adDetail: 'Gemeinsame Studiengänge und Forschung am Dreiländereck.',
    emailTask: 'Fassen Sie das Konzept grenzüberschreitender Hochschulverbünde zusammen und erörtern Sie deren Nutzen für Wissenschaft und Gesellschaft.',
    schreibenType: 'Erörterung & Zusammenfassung',
    picturePrompt: 'Internationale Studierende diskutieren auf einem sonnigen Universitätscampus am Rhein.',
    debateQuestion: 'Welche Bedeutung haben grenzüberschreitende Bildungsprojekte für den Zusammenhalt Europas?',
  },
];

/* ============================================================================
 * 4. BUILDERS FOR ALL 6 LEVELS (A1, A2, B1, B2, C1, C2) — 20 SETS EACH!
 * ============================================================================ */

function getScenariosForLevel(level: LiveCefrLevel): readonly DachScenario[] {
  if (level === 'A1' || level === 'A2') return OESD_BASIC_SCENARIOS;
  if (level === 'B1' || level === 'B2') return OESD_MID_SCENARIOS;
  return OESD_ADV_SCENARIOS;
}

function buildOesdLesenSet(
  level: LiveCefrLevel,
  part: LiveLesenPart,
  s: DachScenario,
  idx: number,
  all: readonly DachScenario[]
): TelcLesenSet {
  const peer1 = all[(idx + 3) % all.length];
  const peer2 = all[(idx + 7) % all.length];
  const peer3 = all[(idx + 11) % all.length];
  const peer4 = all[(idx + 15) % all.length];
  const theme = `${s.topic} (${s.city}, ${s.country} · ${level})`;

  if (level === 'A1' || level === 'A2') {
    if (part === 'teil1') {
      const refList = [
        { key: 'A', text: `${s.institution} (${s.city}): ${s.adDetail} (${s.priceInfo})` },
        { key: 'B', text: `${peer1.institution} (${peer1.city}): ${peer1.adDetail} (${peer1.priceInfo})` },
        { key: 'C', text: `${peer2.institution} (${peer2.city}): ${peer2.adDetail} (${peer2.priceInfo})` },
        { key: 'D', text: `${peer3.institution} (${peer3.city}): ${peer3.adDetail} (${peer3.priceInfo})` },
        { key: 'E', text: `${peer4.institution} (${peer4.city}): ${peer4.adDetail} (${peer4.priceInfo})` },
      ];
      return {
        theme,
        partTitleDe: `ÖSD ${level} Lesen Teil 1 · Situationen & Zeitungsanzeigen (D-A-CH)`,
        instructionsDe: 'Lesen Sie die Situationen 1–4 und ordnen Sie die passende Zeitungsanzeige (A–E) aus Deutschland, Österreich oder der Schweiz zu.',
        instructionsAr: 'اقرأ المواقف 1–4 وطابقها مع الإعلان المناسب (A–E) من ألمانيا أو النمسا أو سويسرا وفق نظام ÖSD.',
        referenceList: refList,
        texts: [
          {
            id: `oesd-b1-${s.id}`,
            label: `Landeskunde-Tipp (${s.country})`,
            title: `${s.city} · ${s.topic}`,
            body: `${s.dachNote} Vergleichen Sie die fünf regionalen Anzeigen A–E genau mit den Wünschen der Personen.`,
          },
        ],
        questions: [
          {
            id: 'oesd-q1', number: 1, targetTextLabel: 'Situation 1',
            prompt: `Sie sind in ${s.city} und interessieren sich für: ${s.topic}.`,
            options: [{ key: 'A', label: `Anzeige A (${s.city})` }, { key: 'B', label: `Anzeige B (${peer1.city})` }, { key: 'C', label: `Anzeige C (${peer2.city})` }, { key: 'D', label: `Anzeige D (${peer3.city})` }],
            correctKey: 'A',
            explanationDe: `Anzeige A (${s.institution}) bietet genau dieses Angebot in ${s.city}.`,
            explanationAr: `الإعلان A يطابق العرض المطلوب في ${s.city}.`,
          },
          {
            id: 'oesd-q2', number: 2, targetTextLabel: 'Situation 2',
            prompt: `Ihre Freundin sucht ein passendes Angebot zum Thema „${peer1.topic}“ in ${peer1.city}.`,
            options: [{ key: 'B', label: `Anzeige B (${peer1.city})` }, { key: 'A', label: `Anzeige A (${s.city})` }, { key: 'C', label: `Anzeige C (${peer2.city})` }, { key: 'E', label: `Anzeige E (${peer4.city})` }],
            correctKey: 'B',
            explanationDe: `Anzeige B (${peer1.institution}) deckt „${peer1.topic}“ ab.`,
            explanationAr: `الإعلان B يناسب موضوع ${peer1.topic}.`,
          },
          {
            id: 'oesd-q3', number: 3, targetTextLabel: 'Situation 3',
            prompt: `Sie planen einen Besuch in ${peer2.city} und möchten Infos zu „${peer2.topic}“.`,
            options: [{ key: 'C', label: `Anzeige C (${peer2.city})` }, { key: 'B', label: `Anzeige B (${peer1.city})` }, { key: 'D', label: `Anzeige D (${peer3.city})` }, { key: 'E', label: `Anzeige E (${peer4.city})` }],
            correctKey: 'C',
            explanationDe: `Anzeige C stammt von ${peer2.institution} in ${peer2.city}.`,
            explanationAr: `الإعلان C يخص ${peer2.city}.`,
          },
          {
            id: 'oesd-q4', number: 4, targetTextLabel: 'Situation 4',
            prompt: `Ein Kollege fragt nach „${peer3.topic}“ (${peer3.priceInfo}).`,
            options: [{ key: 'D', label: `Anzeige D (${peer3.city})` }, { key: 'A', label: `Anzeige A (${s.city})` }, { key: 'C', label: `Anzeige C (${peer2.city})` }, { key: 'E', label: `Anzeige E (${peer4.city})` }],
            correctKey: 'D',
            explanationDe: `Anzeige D nennt genau ${peer3.priceInfo} bei ${peer3.institution}.`,
            explanationAr: `الإعلان D يحتوي على السعر والموضوع المطلوبين.`,
          },
        ],
      };
    }

    // Teil 2 & Teil 3: Authentic ÖSD A1/A2 Ja/Nein questions
    const isPart3 = part === 'teil3';
    return {
      theme,
      partTitleDe: isPart3
        ? `ÖSD ${level} Lesen Teil 3 · Hinweise & Aushänge aus ${s.country} (Ja / Nein)`
        : `ÖSD ${level} Lesen Teil 2 · Informationstext aus ${s.city} (Ja / Nein)`,
      instructionsDe: 'Lesen Sie den Text genau und beantworten Sie die Fragen mit Ja oder Nein.',
      instructionsAr: 'اقرأ النص بعناية وأجب عن الأسئلة بـ نعم (Ja) أو لا (Nein) وفق نمط ÖSD.',
      texts: [
        {
          id: `oesd-b2-${s.id}`,
          label: `${s.country} · ${s.city}`,
          title: `${s.institution}: ${s.topic}`,
          body: `${s.factTrue1} ${s.factTrue2} Öffnungszeiten / Gültigkeit: ${s.timeInfo}. Kosten: ${s.priceInfo}. Hinweis: ${s.factFalseReason} (${s.dachNote})`,
        },
      ],
      questions: [
        jaNein(1, `Stimmt das? ${s.factTrue1}`, 'ja', `Ja, das steht direkt im Text: „${s.factTrue1}“`, 'نعم، هذه المعلومة مذكورة صراحة في النص.'),
        jaNein(2, `Stimmt das? ${s.factFalse}`, 'nein', `Nein! ${s.factFalseReason}`, `لا، النص يوضح: ${s.factFalseReason}`),
        jaNein(3, `Stimmt das? ${s.factTrue2}`, 'ja', `Ja, im Text steht: „${s.factTrue2}“`, 'نعم، المعلومة صحيحة ومذكورة في النص.'),
        jaNein(4, `Gilt die Information „${s.timeInfo}“ für dieses Angebot?`, 'ja', `Ja, die angegebene Zeit lautet: ${s.timeInfo}.`, `نعم، التوقيت المذكور هو ${s.timeInfo}.`),
      ],
    };
  }

  if (level === 'B1' || level === 'B2') {
    if (part === 'teil1') {
      const refList = [
        { key: 'a', text: `${s.topic} (${s.city})` },
        { key: 'b', text: `${peer1.topic} (${peer1.city})` },
        { key: 'c', text: `${peer2.topic} (${peer2.city})` },
        { key: 'd', text: `${peer3.topic} (${peer3.city})` },
        { key: 'e', text: `${peer4.topic} (${peer4.city})` },
        { key: 'f', text: 'Neues Gesetz zum Nachtflugverbot am Flughafen' },
        { key: 'g', text: 'Historische Ausstellung über Schifffahrt im Mittelalter' },
      ];
      return {
        theme,
        partTitleDe: `ÖSD ${level} Lesen Teil 1 · Globalverstehen (5 Kurztexte aus D-A-CH zuordnen)`,
        instructionsDe: 'Lesen Sie die 5 Kurztexte aus Österreich, der Schweiz und Deutschland und ordnen Sie jedem Text die passende Überschrift (a–g) zu.',
        instructionsAr: 'اقرأ النصوص الخمسة القصيرة من النمسا وسويسرا وألمانيا واختر لكل نص العنوان المناسب (a–g).',
        referenceList: refList,
        texts: [
          { id: 't1', label: 'Text 1', title: `${s.country} · ${s.city}`, body: `${s.factTrue1} ${s.factTrue2} (${s.dachNote})` },
          { id: 't2', label: 'Text 2', title: `${peer1.country} · ${peer1.city}`, body: `${peer1.factTrue1} ${peer1.factTrue2}` },
          { id: 't3', label: 'Text 3', title: `${peer2.country} · ${peer2.city}`, body: `${peer2.factTrue1} ${peer2.factTrue2}` },
          { id: 't4', label: 'Text 4', title: `${peer3.country} · ${peer3.city}`, body: `${peer3.factTrue1} ${peer3.factTrue2}` },
          { id: 't5', label: 'Text 5', title: `${peer4.country} · ${peer4.city}`, body: `${peer4.factTrue1} ${peer4.factTrue2}` },
        ],
        questions: [
          { id: 'q1', number: 1, targetTextLabel: 'Text 1', prompt: 'Welche Überschrift passt zu Text 1?', options: [{ key: 'a', label: refList[0].text }, { key: 'b', label: refList[1].text }, { key: 'f', label: refList[5].text }, { key: 'g', label: refList[6].text }], correctKey: 'a', explanationDe: `Text 1 behandelt ${s.topic} in ${s.city}.`, explanationAr: `النص 1 يتناول ${s.topic}.` },
          { id: 'q2', number: 2, targetTextLabel: 'Text 2', prompt: 'Welche Überschrift passt zu Text 2?', options: [{ key: 'b', label: refList[1].text }, { key: 'c', label: refList[2].text }, { key: 'f', label: refList[5].text }, { key: 'g', label: refList[6].text }], correctKey: 'b', explanationDe: `Text 2 informiert über ${peer1.topic}.`, explanationAr: `النص 2 يتحدث عن ${peer1.topic}.` },
          { id: 'q3', number: 3, targetTextLabel: 'Text 3', prompt: 'Welche Überschrift passt zu Text 3?', options: [{ key: 'c', label: refList[2].text }, { key: 'd', label: refList[3].text }, { key: 'f', label: refList[5].text }, { key: 'a', label: refList[0].text }], correctKey: 'c', explanationDe: `Text 3 beschreibt ${peer2.topic}.`, explanationAr: `النص 3 يعرض ${peer2.topic}.` },
          { id: 'q4', number: 4, targetTextLabel: 'Text 4', prompt: 'Welche Überschrift passt zu Text 4?', options: [{ key: 'd', label: refList[3].text }, { key: 'e', label: refList[4].text }, { key: 'g', label: refList[6].text }, { key: 'b', label: refList[1].text }], correctKey: 'd', explanationDe: `Text 4 handelt von ${peer3.topic}.`, explanationAr: `النص 4 يتناول ${peer3.topic}.` },
          { id: 'q5', number: 5, targetTextLabel: 'Text 5', prompt: 'Welche Überschrift passt zu Text 5?', options: [{ key: 'e', label: refList[4].text }, { key: 'a', label: refList[0].text }, { key: 'f', label: refList[5].text }, { key: 'g', label: refList[6].text }], correctKey: 'e', explanationDe: `Text 5 thematisiert ${peer4.topic}.`, explanationAr: `النص 5 يركز على ${peer4.topic}.` },
        ],
      };
    }

    if (part === 'teil2') {
      // Classic ÖSD B1/B2 Haupttext mit Richtig / Falsch / Nicht im Text!
      return {
        theme,
        partTitleDe: `ÖSD ${level} Lesen Teil 2 · Detailverstehen (Richtig / Falsch / Nicht im Text)`,
        instructionsDe: 'Lesen Sie den Haupttext aus dem D-A-CH-Raum und entscheiden Sie für jede Aussage: Richtig (R), Falsch (F) oder Nicht im Text (N)?',
        instructionsAr: 'اقرأ النص الرئيسي من دول D-A-CH وحدد لكل عبارة: صحيح (R) أم خطأ (F) أم غير مذكور في النص (N) وفق نظام ÖSD.',
        texts: [
          {
            id: `oesd-m2-${s.id}`,
            label: `Haupttext (${s.country} · ${s.city})`,
            title: `${s.topic} — Bericht aus ${s.city}`,
            body: `Bei ${s.institution} in ${s.city} rückt das Thema „${s.topic}“ derzeit stark in den Fokus der Öffentlichkeit. ${s.factTrue1} Darüber hinaus zeigen aktuelle Erfahrungen aus der Praxis: ${s.factTrue2} Entgegen verbreiteten Missverständnissen gilt jedoch klar: ${s.factFalseReason} Interessierte Bürgerinnen und Bürger können sich direkt vor Ort informieren (${s.timeInfo}; Konditionen: ${s.priceInfo}). Landeskundlicher Hinweis: ${s.dachNote}`,
          },
        ],
        questions: [
          rfn(1, s.factTrue1, 'r', `Richtig: Der Text bestätigt diese Aussage ausdrücklich.`, 'صحيح (R): العبارة مذكورة بوضوح في النص.'),
          rfn(2, s.factFalse, 'f', `Falsch: Im Text steht das Gegenteil — ${s.factFalseReason}`, `خطأ (F): النص يذكر العكس — ${s.factFalseReason}`),
          rfn(3, s.factNotInText, 'n', `Nicht im Text: Zu dieser konkreten Angabe enthält der Artikel keine Information.`, 'غير مذكور في النص (N): لم يتطرق النص لهذه المعلومة إطلاقاً.'),
          rfn(4, s.factTrue2, 'r', `Richtig: Diese Praxiserfahrung wird im zweiten Abschnitt genannt.`, 'صحيح (R): وردت هذه النقطة في الفقرة الثانية.'),
          rfn(5, `Das Angebot von ${s.institution} richtet sich nur an Menschen mit Wohnsitz außerhalb von ${s.country}.`, 'f', `Falsch: Es richtet sich an interessierte Bürgerinnen und Bürger vor Ort in ${s.city} (${s.country}).`, 'خطأ (F): العرض موجه للمهتمين محلياً وليس فقط للمقيمين خارج البلاد.'),
        ],
      };
    }

    // Teil 3: Selektives Verstehen D-A-CH Angebote + x
    const refList = [
      { key: 'A', text: `${s.institution} (${s.city}, ${s.country}): ${s.adDetail} · ${s.priceInfo}` },
      { key: 'B', text: `${peer1.institution} (${peer1.city}, ${peer1.country}): ${peer1.adDetail} · ${peer1.priceInfo}` },
      { key: 'C', text: `${peer2.institution} (${peer2.city}, ${peer2.country}): ${peer2.adDetail} · ${peer2.priceInfo}` },
      { key: 'D', text: `${peer3.institution} (${peer3.city}, ${peer3.country}): ${peer3.adDetail} · ${peer3.priceInfo}` },
      { key: 'E', text: `${peer4.institution} (${peer4.city}, ${peer4.country}): ${peer4.adDetail} · ${peer4.priceInfo}` },
    ];
    return {
      theme,
      partTitleDe: `ÖSD ${level} Lesen Teil 3 · Selektives Verstehen (D-A-CH Anzeigen A–E oder X)`,
      instructionsDe: 'Ordnen Sie jeder Situation die passende Anzeige (A–E) zu. Wenn keine Anzeige passt, wählen Sie X.',
      instructionsAr: 'طابق كل موقف مع الإعلان المناسب (A–E)، أو اختر X إذا لم يوجد إعلان مناسب.',
      referenceList: refList,
      texts: [
        { id: `oesd-m3-${s.id}`, label: 'D-A-CH Marktplatz', title: 'Regionale Angebote & Initiativen', body: `Prüfen Sie die fünf Anzeigen aus Österreich, der Schweiz und Deutschland. Für eine Situation gibt es bewusst kein passendes Angebot (X).` },
      ],
      questions: [
        { id: 'q1', number: 1, targetTextLabel: 'Situation 1', prompt: `Sie suchen Informationen zu „${s.topic}“ in ${s.city}.`, options: [{ key: 'A', label: 'Anzeige A' }, { key: 'B', label: 'Anzeige B' }, { key: 'C', label: 'Anzeige C' }, { key: 'x', label: 'X (Keine passende Anzeige)' }], correctKey: 'A', explanationDe: `Anzeige A (${s.institution}) passt exakt.`, explanationAr: 'الإعلان A مطابق تماماً.' },
        { id: 'q2', number: 2, targetTextLabel: 'Situation 2', prompt: `Ein Freund zieht nach ${peer1.city} und interessiert sich für „${peer1.topic}“.`, options: [{ key: 'B', label: 'Anzeige B' }, { key: 'A', label: 'Anzeige A' }, { key: 'D', label: 'Anzeige D' }, { key: 'x', label: 'X (Keine passende Anzeige)' }], correctKey: 'B', explanationDe: `Anzeige B bietet genau das in ${peer1.city}.`, explanationAr: 'الإعلان B يناسب هذا الموقف.' },
        { id: 'q3', number: 3, targetTextLabel: 'Situation 3', prompt: `Sie möchten einen privaten Tauchkurs am Mittelmeer buchen.`, options: [{ key: 'x', label: 'X (Keine passende Anzeige)' }, { key: 'C', label: 'Anzeige C' }, { key: 'D', label: 'Anzeige D' }, { key: 'E', label: 'Anzeige E' }], correctKey: 'x', explanationDe: 'Keine der D-A-CH-Anzeigen bietet einen Tauchkurs am Mittelmeer an → X.', explanationAr: 'لا يوجد أي إعلان لدورة غوص، لذا الإجابة X.' },
        { id: 'q4', number: 4, targetTextLabel: 'Situation 4', prompt: `Sie recherchieren zu „${peer2.topic}“ (${peer2.country}).`, options: [{ key: 'C', label: 'Anzeige C' }, { key: 'B', label: 'Anzeige B' }, { key: 'E', label: 'Anzeige E' }, { key: 'x', label: 'X (Keine passende Anzeige)' }], correctKey: 'C', explanationDe: `Anzeige C (${peer2.institution}) behandelt dieses Thema.`, explanationAr: 'الإعلان C يطابق البحث.' },
        { id: 'q5', number: 5, targetTextLabel: 'Situation 5', prompt: `Eine Kollegin sucht Angebote rund um „${peer3.topic}“ in ${peer3.city}.`, options: [{ key: 'D', label: 'Anzeige D' }, { key: 'A', label: 'Anzeige A' }, { key: 'E', label: 'Anzeige E' }, { key: 'x', label: 'X (Keine passende Anzeige)' }], correctKey: 'D', explanationDe: `Anzeige D (${peer3.institution}) in ${peer3.city} passt.`, explanationAr: 'الإعلان D هو الصحيح.' },
      ],
    };
  }

  // C1 & C2: Scientific & economic texts from D-A-CH
  if (part === 'teil1') {
    const refList = [
      { key: 'a', text: `Kernbefund: ${s.factTrue1}` },
      { key: 'b', text: `Erfolgsbedingung: ${s.factTrue2}` },
      { key: 'c', text: `Klarstellung: ${s.factFalseReason}` },
      { key: 'd', text: `Forschungsfokus: ${s.adDetail}` },
      { key: 'e', text: 'Vollständiger Rückzug des Staates aus sämtlichen Infrastrukturbereichen' },
      { key: 'f', text: 'Verbot internationaler Forschungskooperationen ab dem kommenden Jahr' },
    ];
    return {
      theme,
      partTitleDe: `ÖSD ${level} Lesen Teil 1 · Wissenschafts- & Wirtschaftstext (Zusammenfassung zuordnen)`,
      instructionsDe: 'Lesen Sie den Fachtext aus dem D-A-CH-Raum und ordnen Sie den vier Abschnitten [1]–[4] die passende Kernaussage (a–f) zu.',
      instructionsAr: 'اقرأ النص العلمي/الاقتصادي من دول D-A-CH وطابق الفقرات [1]–[4] مع الفكرة المركزية المناسبة (a–f).',
      referenceList: refList,
      texts: [
        {
          id: `oesd-a1-${s.id}`,
          label: `Fachtext (${s.institution})`,
          title: `${s.topic} (${s.city}, ${s.country})`,
          body: `[1] Aktuelle Studien von ${s.institution} untersuchen folgende Leitfrage: ${s.adDetail} (${s.dachNote})\n\n[2] Empirisch lässt sich zunächst festhalten: ${s.factTrue1}\n\n[3] Für eine nachhaltige Umsetzung reicht dies allein jedoch nicht aus: ${s.factTrue2}\n\n[4] Zugleich räumen Fachleute mit vereinfachten Annahmen auf: ${s.factFalseReason}`,
        },
      ],
      questions: [
        { id: 'q1', number: 1, targetTextLabel: 'Abschnitt [1]', prompt: 'Welche Kernaussage entspricht Abschnitt [1]?', options: [{ key: 'd', label: refList[3].text }, { key: 'a', label: refList[0].text }, { key: 'e', label: refList[4].text }, { key: 'f', label: refList[5].text }], correctKey: 'd', explanationDe: 'Abschnitt [1] benennt den Forschungsfokus der Studie.', explanationAr: 'الفقرة 1 تحدد محور البحث.' },
        { id: 'q2', number: 2, targetTextLabel: 'Abschnitt [2]', prompt: 'Welche Kernaussage entspricht Abschnitt [2]?', options: [{ key: 'a', label: refList[0].text }, { key: 'b', label: refList[1].text }, { key: 'e', label: refList[4].text }, { key: 'f', label: refList[5].text }], correctKey: 'a', explanationDe: 'Abschnitt [2] formuliert den zentralen empirischen Kernbefund.', explanationAr: 'الفقرة 2 تعرض النتيجة الأساسية.' },
        { id: 'q3', number: 3, targetTextLabel: 'Abschnitt [3]', prompt: 'Welche Kernaussage entspricht Abschnitt [3]?', options: [{ key: 'b', label: refList[1].text }, { key: 'c', label: refList[2].text }, { key: 'e', label: refList[4].text }, { key: 'd', label: refList[3].text }], correctKey: 'b', explanationDe: 'Abschnitt [3] nennt die zentrale Bedingung für langfristigen Erfolg.', explanationAr: 'الفقرة 3 توضح شرط النجاح.' },
        { id: 'q4', number: 4, targetTextLabel: 'Abschnitt [4]', prompt: 'Welche Kernaussage entspricht Abschnitt [4]?', options: [{ key: 'c', label: refList[2].text }, { key: 'a', label: refList[0].text }, { key: 'f', label: refList[5].text }, { key: 'e', label: refList[4].text }], correctKey: 'c', explanationDe: 'Abschnitt [4] korrigiert ein verbreitetes Missverständnis.', explanationAr: 'الفقرة 4 تصحح افتراضاً شائعاً.' },
      ],
    };
  }

  return {
    theme,
    partTitleDe: part === 'teil2'
      ? `ÖSD ${level} Lesen Teil 2 · Wissenschaftliche Detailanalyse (R / F / N)`
      : `ÖSD ${level} Lesen Teil 3 · Wirtschafts- & Gesellschaftsanalyse (R / F / N)`,
    instructionsDe: 'Analysieren Sie den Fachtext und bewerten Sie die Thesen 1–5 als Richtig (R), Falsch (F) oder Nicht im Text (N).',
    instructionsAr: 'حلّل النص الأكاديمي وحدد لكل عبارة: صحيح (R) أم خطأ (F) أم غير مذكور في النص (N).',
    texts: [
      {
        id: `oesd-a2-${s.id}`,
        label: `Wissenschaft & Wirtschaft · ${s.country}`,
        title: `${s.topic} (${s.institution})`,
        body: `In der wirtschafts- und gesellschaftswissenschaftlichen Debatte im D-A-CH-Raum gewinnt das Thema „${s.topic}“ spürbar an Gewicht. Forschende an der Einrichtung „${s.institution}“ (${s.city}) heben hervor: ${s.factTrue1} Zugleich mahnen die Autorinnen zur Differenzierung: ${s.factTrue2} Pauschale Behauptungen greifen regelmäßig zu kurz, denn: ${s.factFalseReason} (${s.dachNote})`,
      },
    ],
    questions: [
      rfn(1, s.factTrue1, 'r', 'Richtig: Dieser zentrale Befund wird ausdrücklich bestätigt.', 'صحيح (R): النتيجة مذكورة صراحة.'),
      rfn(2, s.factFalse, 'f', `Falsch: Der Text widerspricht dieser Annahme — ${s.factFalseReason}`, `خطأ (F): النص ينفي ذلك — ${s.factFalseReason}`),
      rfn(3, s.factNotInText, 'n', 'Nicht im Text: Zu dieser Prognose macht der Beitrag keine Aussage.', 'غير مذكور في النص (N): لم يرد أي ذكر لهذا التوقع.'),
      rfn(4, s.factTrue2, 'r', 'Richtig: Diese differenzierte Bedingung wird im zweiten Teil hervorgehoben.', 'صحيح (R): شرط مؤكد في النص.'),
      rfn(5, `Die Studie stammt von ${s.institution} mit Standort in ${s.city}.`, 'r', `Richtig: ${s.institution} in ${s.city} wird als Quelle genannt.`, 'صحيح (R): الجهة والمدينة مذكورتان في النص.'),
    ],
  };
}

function buildOesdSbSet(
  level: LiveCefrLevel,
  part: LiveSprachbausteinePart,
  s: DachScenario
): TelcSprachbausteineSet {
  const theme = `${s.topic} (${s.city}, ${s.country} · ${level})`;
  if (part === 'teil1') {
    if (level === 'A1' || level === 'A2') {
      return {
        theme,
        textTitle: `Nachricht aus ${s.city}: ${s.topic}`,
        clozeText: `Hallo aus ${s.city}!\nSeit zwei Wochen bin ich [1] ${s.country} und finde das Angebot „${s.topic}“ super. Gestern [2] ich bei ${s.institution} gewesen. Die Mitarbeiter [3] mir alles freundlich erklärt. Man kann dort [4] Montag bis Samstag vorbeikommen. Ich möchte nächste Woche wieder hingehen, [5] es mir sehr gut gefallen hat. Kommst du [6]?\nLiebe Grüße!`,
        questions: [
          mc(1, 'Lücke [1]', 'in', 'auf', 'an', 'a', 'Vor Ländernamen ohne Artikel (Deutschland, Österreich) oder im Allgemeinen hier „in“.', 'قبل أسماء الدول نستخدم in.'),
          mc(2, 'Lücke [2]', 'bin', 'habe', 'war', 'a', 'Perfekt von „sein“ → ich bin gewesen.', 'الماضي التام من sein يأخذ bin.'),
          mc(3, 'Lücke [3]', 'haben', 'sind', 'hatten', 'a', 'Perfekt von „erklären“ im Plural → haben erklärt.', 'الفعل erklären يأخذ haben في الجمع.'),
          mc(4, 'Lücke [4]', 'von', 'ab', 'seit', 'a', 'Zeitspanne mit „bis“ → von ... bis.', 'للفترة الزمنية نستخدم von ... bis.'),
          mc(5, 'Lücke [5]', 'weil', 'denn', 'aber', 'a', 'Verb „hat“ steht am Satzende → Nebensatz mit „weil“.', 'الفعل في النهاية يتطلب weil.'),
          mc(6, 'Lücke [6]', 'mit', 'bei', 'zu', 'a', 'Trennbares Verb „mitkommen“ → Kommst du mit?', 'الفعل المنفصل mitkommen.'),
        ],
      };
    }
    if (level === 'B1' || level === 'B2') {
      return {
        theme,
        textTitle: `D-A-CH Bericht (${s.city}): ${s.topic}`,
        clozeText: `In ${s.city} (${s.country}) diskutieren Fachleute intensiv [1] das Thema „${s.topic}“. [2] viele Bürger das Angebot bei ${s.institution} bereits schätzen, gibt es noch offene Fragen. Es [3] besonders wichtig, [4] alle Interessierten gut informiert [5]. Wer [6] dieses Thema interessiert, findet online aktuelle Daten (${s.timeInfo}). [7] klarer Regeln lassen sich Missverständnisse vermeiden. Man kann Kosten sparen, [8] man frühzeitig vergleicht. Über eine Rückmeldung [9] sich das Team vor Ort sehr freuen. Alles, [10] dort angeboten wird, stärkt die Region.`,
        questions: [
          mc(1, 'Lücke [1]', 'über', 'an', 'mit', 'a', 'Feste Verbindung: diskutieren über + Akkusativ.', 'الفعل diskutieren يأخذ über.'),
          mc(2, 'Lücke [2]', 'Obwohl', 'Weil', 'Deshalb', 'a', 'Konzessiver Gegensatz mit Verbendstellung → Obwohl.', 'أداة التناقض Obwohl.'),
          mc(3, 'Lücke [3]', 'ist', 'sind', 'haben', 'a', 'Subjekt „Es“ → ist.', 'مع Es نستخدم ist.'),
          mc(4, 'Lücke [4]', 'dass', 'ob', 'was', 'a', 'Nebensatz nach „es ist wichtig“ → dass.', 'جملة مكملة بـ dass.'),
          mc(5, 'Lücke [5]', 'werden', 'wird', 'haben', 'a', 'Vorgangspassiv Plural → informiert werden.', 'مبني للمجهول للجمع werden.'),
          mc(6, 'Lücke [6]', 'sich für', 'für sich', 'sich an', 'a', 'Reflexives Verb + Präposition: sich interessieren für.', 'التركيب sich interessieren für.'),
          mc(7, 'Lücke [7]', 'Mithilfe', 'Trotz', 'Ohne', 'a', 'Instrumentale Genitivpräposition: Mithilfe klarer Regeln.', 'بمساعدة القواعد الواضحة Mithilfe.'),
          mc(8, 'Lücke [8]', 'indem', 'sodass', 'obgleich', 'a', 'Modalsatz (Wie spart man?) → indem.', 'توضح الوسيلة indem.'),
          mc(9, 'Lücke [9]', 'würde', 'werde', 'hatte', 'a', 'Höflicher Konjunktiv II → würde sich freuen.', 'صيغة التأدب würde.'),
          mc(10, 'Lücke [10]', 'was', 'das', 'welche', 'a', 'Nach „alles“ steht immer das Relativpronomen „was“.', 'بعد alles نستخدم was دائماً.'),
        ],
      };
    }
    return {
      theme,
      textTitle: `Forschungsnotiz (${s.city}): ${s.topic}`,
      clozeText: `Die Debatte um „${s.topic}“ in ${s.country} gewinnt gegenwärtig spürbar [1] Gewicht. [2] eine aktuelle Untersuchung von ${s.institution} nahelegt, [3] langfristige Lösungen nur durch verlässliche Rahmenbedingungen erreichbar. [4] kurzfristige Effekte verlockend wirken mögen, bedarf es einer nachhaltigen [5]. Studien, [6] Methodik transparent offengelegt wird, stärken das Vertrauen der Öffentlichkeit. [7] ausreichender Datenbasis lassen sich Risiken realistischer einschätzen. Es gilt [8], ökonomische und gesellschaftliche Ziele [9] Einklang zu bringen — [10] entscheidet sich die Zukunftsfähigkeit der gesamten D-A-CH-Region.`,
      questions: [
        mc(1, 'Lücke [1]', 'an', 'in', 'mit', 'a', 'Feste Wendung: an Gewicht gewinnen.', 'التعبير an Gewicht gewinnen.'),
        mc(2, 'Lücke [2]', 'Wie', 'Ob', 'Weil', 'a', 'Quellenverweis: Wie eine Untersuchung nahelegt ...', 'للإحالة إلى دراسة Wie.'),
        mc(3, 'Lücke [3]', 'seien', 'sindet', 'waren', 'a', 'Indirekte Rede Plural im Konjunktiv I → seien.', 'كلام منقول Konjunktiv I للجمع seien.'),
        mc(4, 'Lücke [4]', 'Obgleich', 'Sofern', 'Indem', 'a', 'Gehobener Konzessivsatz → Obgleich.', 'أداة التناقض الراقية Obgleich.'),
        mc(5, 'Lücke [5]', 'Strategie', 'strategisch', 'Strategien', 'a', '„bedürfen“ + Genitiv feminin Singular → einer Strategie.', 'الفعل bedürfen يأخذ Genitiv.'),
        mc(6, 'Lücke [6]', 'deren', 'dessen', 'denen', 'a', 'Genitiv-Relativpronomen Plural („Studien“) → deren.', 'اسم موصول جمع للمضاف إليه deren.'),
        mc(7, 'Lücke [7]', 'Aufgrund', 'Mangels', 'Anstelle', 'a', 'Kausale Genitivpräposition: Aufgrund ausreichender Datenbasis.', 'استناداً إلى Aufgrund.'),
        mc(8, 'Lücke [8]', 'nunmehr', 'kaum', 'weder', 'a', 'Gehobenes Temporaladverb: es gilt nunmehr ...', 'الظرف الراقي nunmehr.'),
        mc(9, 'Lücke [9]', 'in', 'auf', 'über', 'a', 'Feste Wendung: etwas in Einklang bringen.', 'التعبير in Einklang bringen.'),
        mc(10, 'Lücke [10]', 'daran', 'dafür', 'davon', 'a', 'Feste Verbindung: sich entscheiden an → daran.', 'الارتباط الصحيح daran.'),
      ],
    };
  }

  // Teil 2: Wortkasten
  const wordBank = level === 'C1' || level === 'C2'
    ? [
        { key: 'a', word: 'Analyse' },
        { key: 'b', word: 'Rahmenbedingungen' },
        { key: 'c', word: 'Nachhaltigkeit' },
        { key: 'd', word: 'Kooperation' },
        { key: 'e', word: 'Perspektive' },
        { key: 'f', word: 'Erkenntnisse' },
        { key: 'g', word: 'Verspätungen' },
        { key: 'h', word: 'Verpackungen' },
      ]
    : [
        { key: 'a', word: 'Angebot' },
        { key: 'b', word: 'Erfahrungen' },
        { key: 'c', word: 'Informationen' },
        { key: 'd', word: 'Bürger' },
        { key: 'e', word: 'Qualität' },
        { key: 'f', word: 'Zukunft' },
        { key: 'g', word: 'Koffer' },
        { key: 'h', word: 'Schuhe' },
      ];
  const byKey = new Map<string, string>(wordBank.map((w) => [w.key, w.word]));
  const clozeText = level === 'C1' || level === 'C2'
    ? `Eine aktuelle [1] von ${s.institution} in ${s.city} beleuchtet „${s.topic}“. Entscheidend für langfristige [2] sind verlässliche rechtliche [3]. Zudem erfordert der Wandel eine enge [4] zwischen Wissenschaft, Wirtschaft und Politik. Die gewonnenen [5] eröffnen eine tragfähige [6] für die gesamte D-A-CH-Region.`
    : `In ${s.city} (${s.country}) nutzen immer mehr [1] das neue [2] bei ${s.institution} zum Thema „${s.topic}“. Viele berichten von positiven [3] und schätzen die hohe [4]. Aktuelle [5] findet man online (${s.timeInfo}). Damit entsteht ein wichtiges Projekt für die [6].`;

  const answerOrder = level === 'C1' || level === 'C2'
    ? ['a', 'c', 'b', 'd', 'f', 'e']
    : ['d', 'a', 'b', 'e', 'c', 'f'];
  const allKeys = wordBank.map((w) => w.key);

  return {
    theme,
    textTitle: `ÖSD ${level} Wortkasten · ${s.topic} (${s.city})`,
    clozeText,
    wordBank,
    questions: answerOrder.map((correctKey, i) => {
      const distractors = allKeys.filter((k) => k !== correctKey).slice(i % 3, (i % 3) + 3);
      return {
        id: `oesd-wb-${i + 1}`,
        number: i + 1,
        prompt: `Welches Wort aus dem Wortkasten passt in Lücke [${i + 1}]?`,
        options: [correctKey, ...distractors].map((k) => ({ key: k, label: byKey.get(k) ?? k })),
        correctKey,
        explanationDe: `„${byKey.get(correctKey)}“ passt inhaltlich und grammatikalisch exakt in Lücke [${i + 1}].`,
        explanationAr: `الكلمة „${byKey.get(correctKey)}“ هي الأنسب معنىً ونحواً للفراغ [${i + 1}].`,
      };
    }),
  };
}

function buildOesdHoerenSet(
  level: LiveCefrLevel,
  part: LiveHoerenPart,
  s: DachScenario
): TelcHoerenSet {
  const theme = `${s.topic} (${s.city}, ${s.country} · ${level})`;
  const speakerRole = s.country === 'Österreich' ? 'ORF-Moderatorin' : s.country === 'Schweiz' ? 'SRF-Reporterin' : 'Radio-Moderator';

  if (level === 'A1' || level === 'A2') {
    return {
      theme,
      audioContextDe: `ÖSD ${level} Hören ${part.replace('teil', 'Teil ')} · D-A-CH Alltag (${s.city}, ${s.country}).`,
      transcript: [
        { speaker: speakerRole, text: `Guten Tag aus ${s.city}! Hier ein aktueller Tipp bei ${s.institution} zum Thema ${s.topic}.` },
        { speaker: 'Ansprechperson', text: `${s.factTrue1} Außerdem gilt: ${s.factTrue2} Wir sind zu folgenden Zeiten erreichbar: ${s.timeInfo}. Die Kosten liegen bei: ${s.priceInfo}. Wichtig: ${s.factFalseReason}` },
      ],
      questions: [
        jaNein(1, `Stimmt es? ${s.factTrue1}`, 'ja', `Ja, das wird in der Durchsage klar genannt.`, 'نعم، وردت هذه المعلومة في التسجيل.'),
        jaNein(2, `Stimmt es? ${s.factFalse}`, 'nein', `Nein: ${s.factFalseReason}`, `لا، الصحيح هو: ${s.factFalseReason}`),
        jaNein(3, `Gilt die Preisangabe „${s.priceInfo}“?`, 'ja', `Ja, die Ansprechperson nennt: ${s.priceInfo}.`, `نعم، السعر المذكور هو ${s.priceInfo}.`),
      ],
    };
  }

  return {
    theme,
    audioContextDe: `ÖSD ${level} Hören ${part.replace('teil', 'Teil ')} · D-A-CH Radiobeitrag & Experteninterview (${s.city}, ${s.country}).`,
    transcript: [
      { speaker: speakerRole, text: `Willkommen zu unserem D-A-CH-Magazin aus ${s.city}. Heute sprechen wir mit einer Expertin von ${s.institution} über „${s.topic}“.` },
      { speaker: 'Expertin', text: `Vielen Dank! Zunächst ist wichtig zu wissen: ${s.factTrue1} In der Praxis beobachten wir außerdem: ${s.factTrue2}` },
      { speaker: speakerRole, text: `Manchmal hört man jedoch die Aussage: ${s.factFalse} Stimmt das?` },
      { speaker: 'Expertin', text: `Nein, das ist ein häufiges Missverständnis. Tatsächlich gilt: ${s.factFalseReason} Übrigens noch ein regionaler Hinweis: ${s.dachNote}` },
    ],
    questions: [
      rfn(1, s.factTrue1, 'r', 'Richtig: Die Expertin nennt diesen Punkt gleich zu Beginn.', 'صحيح (R): ذكرت الخبيرة ذلك في بداية المقابلة.'),
      rfn(2, s.factFalse, 'f', `Falsch: Die Expertin korrigiert dies ausdrücklich — ${s.factFalseReason}`, `خطأ (F): صححت الخبيرة المعلومة — ${s.factFalseReason}`),
      rfn(3, s.factNotInText, 'n', 'Nicht im Text: Darüber wird im gesamten Interview nicht gesprochen.', 'غير مذكور في النص (N): لم يُذكر هذا في المقابلة.'),
      rfn(4, s.factTrue2, 'r', 'Richtig: Diese Beobachtung aus der Praxis wird direkt bestätigt.', 'صحيح (R): أكدت الخبيرة هذه الملاحظة العملية.'),
    ],
  };
}

function buildOesdSchreibenSet(level: LiveCefrLevel, s: DachScenario): TelcSchreibenSet {
  const theme = `${s.topic} (${s.city}, ${s.country} · ${level})`;
  const criteriaNote =
    level === 'A1' || level === 'A2'
      ? `ÖSD-${level}-Bewertungskriterien: 1) Inhaltliche Vollständigkeit (alle Leitpunkte) · 2) Kommunikative Angemessenheit (Anrede/Gruß, Register) · 3) Wortschatz & Satzbau · 4) Rechtschreibung. Landeskunde (${s.country}): ${s.dachNote}`
      : level === 'B1' || level === 'B2'
        ? `ÖSD-${level}-Bewertungskriterien: 1) Erfüllung der Aufgabenstellung (alle 4 Punkte klar ausgeführt) · 2) Textaufbau & Kohärenz (Konnektoren, Absätze) · 3) Stilistische Angemessenheit (${s.schreibenType}) · 4) Grammatik & Wortschatzspektrum. D-A-CH-Kontext (${s.country}): ${s.dachNote}`
        : `ÖSD-${level}-Bewertungskriterien: 1) Präzise Textwiedergabe & eigenständige Argumentationstiefe · 2) Akademische Struktur & flüssige Textverknüpfung · 3) Differenzierter Fachwortschatz & Nominalstil · 4) Hohe grammatische Korrektheit. D-A-CH-Kontext (${s.country}): ${s.dachNote}`;

  if (level === 'A1' || level === 'A2') {
    const minWords = level === 'A1' ? 35 : 65;
    return {
      theme,
      taskType: `ÖSD Zertifikat ${level} · Formular & E-Mail (${s.country})`,
      title: `${s.topic} (${s.city})`,
      situationDe: `${s.emailTask} (${s.institution}, ${s.city}, ${s.country}). ${s.dachNote}`,
      situationAr: `مهمة كتابة ÖSD ${level} في سياق ${s.country} (${s.city}): ${s.topic}.`,
      instructionsDe: `Schreiben Sie eine klare, höfliche Nachricht (mind. ${minWords} Wörter) und beachten Sie alle Leitpunkte.`,
      register: level === 'A1' ? 'halbformell' : 'formell',
      minWords,
      contentPoints: [
        `Anlass Ihrer Nachricht an ${s.institution} (${s.city}) nennen`,
        `Wichtige Detailfrage zu Zeiten (${s.timeInfo}) oder Kosten (${s.priceInfo}) stellen`,
        `Eigenen Wunschtermin oder konkrete Situation kurz beschreiben`,
        `Freundlich um Rückmeldung bitten & passende Grußformel setzen`,
      ],
      redemittel: [
        { category: 'Anrede & Anlass', phrases: ['Sehr geehrte Damen und Herren,', `ich interessiere mich sehr für „${s.topic}“ in ${s.city}.`] },
        { category: 'Fragen & Gruß', phrases: ['Könnten Sie mir bitte mitteilen, ...?', 'Vielen Dank im Voraus und freundliche Grüße'] },
      ],
      modelSolution: `Anmelde-Kurzdaten: Name: Nadia Benali | Stadt: ${s.city} (${s.country}) | Thema: ${s.topic}.\n\nSehr geehrte Damen und Herren,\n\nich wohne seit kurzem in ${s.city} und interessiere mich sehr für Ihr Angebot „${s.topic}“ bei ${s.institution}. ${s.emailTask.replace('Sie ', 'Ich ').replace('Ihre ', 'meine ')} Könnten Sie mir bitte kurz schreiben, ob die Zeiten (${s.timeInfo}) noch aktuell sind und wie die Anmeldung genau funktioniert? Über eine baldige Antwort freue ich mich sehr.\n\nVielen Dank und mit freundlichen Grüßen\nNadia Benali`,
      modelSolutionNotesDe: criteriaNote,
    };
  }

  if (level === 'B1' || level === 'B2') {
    const minWords = level === 'B1' ? 120 : 160;
    return {
      theme,
      taskType: `ÖSD Zertifikat ${level} · ${s.schreibenType} (${s.country})`,
      title: `${s.schreibenType}: ${s.topic} (${s.city})`,
      situationDe: `${s.emailTask} Kontext (${s.city}, ${s.country}): ${s.factTrue1} (${s.dachNote})`,
      situationAr: `مهمة كتابة ÖSD ${level} (${s.schreibenType}) حول ${s.topic} في ${s.city} (${s.country}).`,
      instructionsDe: `Verfassen Sie einen gut gegliederten Text (mind. ${minWords} Wörter) im passenden formellen bzw. halbformellen Register.`,
      register: 'formell',
      minWords,
      contentPoints: [
        `Anlass und Bezug zu ${s.institution} (${s.city}) präzise einleiten`,
        `Zwei konkrete Argumente bzw. Sachverhalte verständlich darlegen`,
        `Eigene Erwartung, Lösungsvorschlag oder persönliche Perspektive formulieren`,
        `Adressatengerechten Schluss mit klarer Handlungsaufforderung verfassen`,
      ],
      redemittel: [
        { category: 'Einleitung', phrases: [`Mit diesem Schreiben wende ich mich an ${s.institution} in ${s.city}.`, 'Ein wesentlicher Grund für meine Nachricht ist ...'] },
        { category: 'Argumentation & Lösung', phrases: ['Einerseits ..., andererseits ...', 'Ich bitte Sie daher höflich um eine zeitnahe Rückmeldung.'] },
      ],
      modelSolution: `Betreff: ${s.schreibenType} — ${s.topic} (${s.city})\n\nSehr geehrte Damen und Herren,\n\nmit großem Interesse verfolge ich die aktuellen Entwicklungen rund um „${s.topic}“ bei ${s.institution} in ${s.city}. ${s.factTrue1} Zugleich zeigt meine persönliche Erfahrung, wie wichtig transparente Informationen und verlässliche Abläufe für alle Beteiligten sind.\n\n${s.schreibenType === 'Beschwerde' ? `Leider entsprach der bisherige Ablauf in meinem Fall nicht den zugesagten Standards (${s.timeInfo}). Ich habe volles Verständnis für hohe Nachfrage, möchte Sie jedoch höflich bitten, mein Anliegen zeitnah zu prüfen und mir bis Ende nächster Woche eine verbindliche Lösung vorzuschlagen.` : s.schreibenType === 'Bewerbung' ? `Durch meine bisherigen Erfahrungen, meine hohe Lernbereitschaft und meine sicheren Deutschkenntnisse auf Niveau ${level} möchte ich Ihr Team in ${s.city} engagiert unterstützen. Besonders reizt mich die praxisnahe Arbeitsweise Ihres Hauses.` : `Einerseits bietet dieses Modell beachtliche Vorteile (${s.factTrue2}), andererseits müssen mögliche Hürden frühzeitig bedacht werden (${s.factFalseReason}). Meines Erachtens liegt die überzeugendste Lösung in einer engen Zusammenarbeit zwischen Bürgern, Betrieben und lokalen Einrichtungen.`}\n\nÜber eine positive Rückmeldung bzw. ein persönliches Gespräch freue ich mich sehr.\n\nMit freundlichen Grüßen\nYoussef Benali`,
      modelSolutionNotesDe: criteriaNote,
    };
  }

  // C1 & C2: Zusammenfassung + Erörterung
  const minWords = level === 'C1' ? 210 : 250;
  return {
    theme,
    taskType: `ÖSD Zertifikat ${level} · Wissenschaftliche Zusammenfassung & Erörterung (${s.country})`,
    title: `${s.topic} — Analyse & Erörterung (${s.city})`,
    situationDe: `${s.emailTask} Bezugsquelle: ${s.institution} (${s.city}, ${s.country}). Kernbefunde: ${s.factTrue1} ${s.factTrue2}`,
    situationAr: `مهمة كتابة ÖSD ${level} (تلخيص ومناقشة أكاديمية) حول ${s.topic} في سياق ${s.country}.`,
    instructionsDe: `Fassen Sie zunächst die Ausgangsthesen präzise mit eigenen Worten (Konjunktiv I) zusammen und entwickeln Sie anschließend eine differenzierte Erörterung (mind. ${minWords} Wörter).`,
    register: 'formell',
    minWords,
    contentPoints: [
      `Neutrale Zusammenfassung der Kernbefunde von ${s.institution} (indirekte Rede)`,
      `Wirtschaftliche und gesellschaftliche Chancen differenziert analysieren`,
      `Gegenargumente, Risiken und strukturelle Hürden kritisch abwägen`,
      `Begründete eigene Schlussfolgerung für den D-A-CH-Raum ziehen`,
    ],
    redemittel: [
      { category: 'Zusammenfassung (Konjunktiv I)', phrases: [`Die Untersuchung von ${s.institution} legt dar, es sei ...`, 'Zugleich betonen die Forschenden, dass ...'] },
      { category: 'Erörterung & Fazit', phrases: ['Dem steht jedoch das ernst zu nehmende Risiko gegenüber, dass ...', 'Mithin bedarf es einer langfristigen Strategie, die ...'] },
    ],
    modelSolution: `Im Zentrum der aktuellen Debatte um „${s.topic}“ in ${s.country} steht eine Untersuchung von ${s.institution} in ${s.city}. Die Autorinnen führen darin aus, dass ${s.factTrue1.charAt(0).toLowerCase()}${s.factTrue1.slice(1)} Zugleich machen sie geltend, eine nachhaltige Umsetzung hänge entscheidend von folgenden Bedingungen ab: ${s.factTrue2}\n\nBei näherer Betrachtung erweist sich diese Einschätzung als äußerst plausibel, wenngleich sie um kritische Perspektiven ergänzt werden muss. Einerseits eröffnet das beschriebene Modell der gesamten D-A-CH-Region erhebliche wirtschaftliche und gesellschaftliche Entwicklungschancen. Andererseits gilt es, vereinfachten Heilsversprechen entgegenzutreten, denn ${s.factFalseReason.charAt(0).toLowerCase()}${s.factFalseReason.slice(1)}\n\nGerade im Vergleich zwischen Österreich, der Schweiz und Deutschland zeigt sich, dass technologischer oder institutioneller Wandel nur dann breite Akzeptanz findet, wenn ökonomische Effizienz mit sozialer Fairness und transparenter Kommunikation verbunden wird. Mithin liegt der Schlüssel zum Erfolg weder in bloßem Abwarten noch in übereiltem Aktionismus, sondern in einer verlässlichen, wissenschaftlich fundierten Langfriststrategie.`,
    modelSolutionNotesDe: criteriaNote,
  };
}

function buildOesdSprechenSet(level: LiveCefrLevel, s: DachScenario): TelcSprechenSet {
  const theme = `${s.topic} (${s.city}, ${s.country} · ${level})`;
  if (level === 'A1' || level === 'A2') {
    return {
      theme,
      title: `ÖSD ${level} Sprechen · Vorstellen & Planungsdialog (${s.city})`,
      topicSummaryDe: `D-A-CH-Alltag in ${s.city} (${s.country}): Teil 1 Sich vorstellen, Teil 2 Bild-/Themenkarte, Teil 3 Gemeinsam etwas planen. (${s.dachNote})`,
      parts: [
        {
          partNumber: 1,
          title: 'Teil 1: Sich vorstellen & kennenlernen',
          taskDescriptionDe: `Stellen Sie sich vor (Name, Wohnort, Sprachen, Alltag) und erzählen Sie kurz, ob Sie schon einmal in ${s.city} oder ${s.country} waren.`,
          taskDescriptionAr: 'قدّم نفسك وتحدث باختصار عن لغاتك وحياتك اليومية.',
          guidingQuestions: ['Wo wohnen Sie und warum lernen Sie Deutsch?', `Was wissen Sie über ${s.city} in ${s.country}?`],
          redemittel: [{ de: `Ich heiße ... und möchte gern einmal ${s.city} besuchen.`, ar: `اسمي ... وأود زيارة ${s.city} يوماً ما.` }],
          sampleDialogue: [{ speaker: 'Kandidat', text: `Grüezi / Guten Tag! Ich heiße Karim, lerne für das ÖSD-${level}-Zertifikat und interessiere mich sehr für ${s.country}.` }],
        },
        {
          partNumber: 2,
          title: 'Teil 2: Bild- & Themenkarte beschreiben',
          taskDescriptionDe: `Bildimpuls: „${s.picturePrompt}“ Beschreiben Sie kurz, was Sie sehen, und beantworten Sie die Frage: ${s.debateQuestion}`,
          taskDescriptionAr: 'صف الصورة باختصار وأجب عن السؤال المرتبط بها.',
          guidingQuestions: ['Was machen die Personen auf dem Bild?', s.debateQuestion],
          redemittel: [{ de: 'Auf dem Bild sehe ich ...', ar: 'أرى في الصورة ...' }],
          sampleDialogue: [{ speaker: 'Kandidatin', text: `Auf dem Bild sehe ich: ${s.picturePrompt} Ich finde das sehr angenehm.` }],
        },
        {
          partNumber: 3,
          title: `Teil 3: Gemeinsam einen Besuch in ${s.city} planen`,
          taskDescriptionDe: `Sie möchten am Wochenende gemeinsam ${s.institution} in ${s.city} besuchen (${s.timeInfo}, ${s.priceInfo}). Einigen Sie sich auf Tag, Treffpunkt und Verkehrsmittel.`,
          taskDescriptionAr: `خططا معاً لزيارة ${s.institution} في ${s.city} وحددا الموعد والمواصلات.`,
          guidingQuestions: ['Wann treffen wir uns?', 'Wie fahren wir dorthin?', 'Was nehmen wir mit?'],
          redemittel: [{ de: 'Wollen wir am Samstagvormittag zusammen hinfahren?', ar: 'هل نذهب معاً صباح السبت؟' }],
          sampleDialogue: [
            { speaker: 'Partner A', text: `Hast du am Samstag Zeit für ${s.topic} bei ${s.institution}?` },
            { speaker: 'Partner B', text: 'Ja super! Treffen wir uns um 10 Uhr am Bahnhof und fahren gemeinsam mit dem Bus.' },
          ],
        },
      ],
    };
  }

  if (level === 'B1' || level === 'B2') {
    return {
      theme,
      title: `ÖSD ${level} Sprechen · Bildbeschreibung & Diskussion (${s.city}, ${s.country})`,
      topicSummaryDe: `Typische ÖSD-${level}-Sprechkarten: Teil 1 Gemeinsam planen / informieren, Teil 2 Bildbeschreibung & Interpretation, Teil 3 Meinungsaustausch & Diskussion. (${s.dachNote})`,
      parts: [
        {
          partNumber: 1,
          title: 'Teil 1: Sprechkarte — Bildbeschreibung & Deutung',
          taskDescriptionDe: `Beschreiben Sie folgendes Foto strukturiert (Vordergrund, Personen, Atmosphäre) und stellen Sie den Bezug zum Thema „${s.topic}“ her: „${s.picturePrompt}“`,
          taskDescriptionAr: 'صف الصورة بشكل منظم واربطها بموضوع النقاش وفق نظام بطاقات ÖSD.',
          guidingQuestions: ['Was steht im Mittelpunkt des Bildes?', 'Welche Stimmung vermittelt die Szene?', 'Wie hängt das Bild mit Ihrem Alltag zusammen?'],
          redemittel: [
            { de: 'Im Mittelpunkt des Fotos steht ... / Im Hintergrund erkennt man ...', ar: 'في وسط الصورة نرى ... وفي الخلفية ...' },
            { de: 'Das Bild illustriert sehr treffend das Thema ...', ar: 'توضح الصورة بدقة موضوع ...' },
          ],
          sampleDialogue: [
            { speaker: 'Kandidat', text: `Auf diesem Foto sehen wir folgende Szene: ${s.picturePrompt} Das Bild verdeutlicht anschaulich, warum „${s.topic}“ in ${s.country} so aktuell ist.` },
          ],
        },
        {
          partNumber: 2,
          title: 'Teil 2: Standpunkt & Diskussion (Pro / Contra)',
          taskDescriptionDe: `Diskutieren Sie mit Ihrer Gesprächspartnerin die Streitfrage: „${s.debateQuestion}“ Gehen Sie auf Gegenargumente ein und vergleichen Sie Erfahrungen aus D-A-CH und Ihrem Heimatland.`,
          taskDescriptionAr: 'ناقش السؤال الجدلي مع شريكك وردّ على الحجج المضادة مع مقارنة تجارب D-A-CH وبلدك.',
          guidingQuestions: [s.debateQuestion, 'Welche Lösung wäre realistisch und fair?'],
          redemittel: [
            { de: 'Aus meiner Sicht spricht viel dafür, dass ...', ar: 'من وجهة نظري هناك الكثير مما يؤيد ...' },
            { de: 'Dein Argument leuchtet ein, dennoch gebe ich zu bedenken, dass ...', ar: 'حجتك مقنعة، غير أنني أود التنبيه إلى أن ...' },
          ],
          sampleDialogue: [
            { speaker: 'Partner A', text: `Zur Frage „${s.debateQuestion}“ denke ich: ${s.factTrue1}` },
            { speaker: 'Partner B', text: `Das stimmt, aber man sollte auch berücksichtigen: ${s.factFalseReason}` },
          ],
        },
        {
          partNumber: 3,
          title: `Teil 3: Gemeinsam eine Infoveranstaltung in ${s.city} planen`,
          taskDescriptionDe: `Organisieren Sie gemeinsam einen Themenabend zu „${s.topic}“ in Zusammenarbeit mit ${s.institution} (Ort, Gäste, Werbung, Ablauf).`,
          taskDescriptionAr: 'نظما معاً أمسية تعريفية حول الموضوع وحددا المكان والضيوف والبرنامج.',
          guidingQuestions: ['Wen laden wir als Gast ein?', 'Wie machen wir den Abend bekannt?'],
          redemittel: [{ de: 'Ich schlage vor, wir übernehmen die Aufgaben geteilt: ...', ar: 'أقترح أن نتقاسم المهام كالتالي: ...' }],
          sampleDialogue: [{ speaker: 'Partner A', text: `Ich frage bei ${s.institution} nach einem Raum und einer Expertin, und du erstellst das digitale Plakat — einverstanden?` }],
        },
      ],
    };
  }

  // C1 & C2: Akademische Debatte & Kurzvortrag
  return {
    theme,
    title: `ÖSD ${level} Sprechen · Kurzvortrag & Akademische Debatte (${s.city})`,
    topicSummaryDe: `Anspruchsvolles ÖSD-${level}-Format: Strukturierter Kurzvortrag zu einem D-A-CH-Wirtschafts-/Wissenschaftsthema + kontroverse Debatte. (${s.dachNote})`,
    parts: [
      {
        partNumber: 1,
        title: 'Teil 1: Strukturierter Fachvortrag',
        taskDescriptionDe: `Referieren Sie 4–5 Minuten über „${s.topic}“ am Beispiel von ${s.institution} (${s.city}, ${s.country}). Stellen Sie Kernbefunde, wirtschaftliche Relevanz und offene Konflikte dar.`,
        taskDescriptionAr: 'قدّم عرضاً أكاديمياً منظماً (4–5 دقائق) حول الموضوع الاقتصادي/العلمي مع تحليل التحديات.',
        guidingQuestions: ['Welche strukturellen Ursachen prägen diese Entwicklung?', 'Welche Lehren lassen sich für den gesamten D-A-CH-Raum ziehen?'],
        redemittel: [
          { de: 'Mein Beitrag gliedert sich in drei Abschnitte: Bestandsaufnahme, Kritik und Ausblick.', ar: 'ينقسم عرضي إلى ثلاثة أقسام: التشخيص، النقد، والنظرة المستقبلية.' },
          { de: 'Empirisch lässt sich am Beispiel von ... beobachten, dass ...', ar: 'يمكن ملاحظة ذلك تجريبياً من خلال مثال ...' },
        ],
        sampleDialogue: [{ speaker: 'Kandidatin', text: `Am Standort ${s.city} zeigt sich exemplarisch: ${s.factTrue1} Entscheidend für die Zukunftsfähigkeit bleibt jedoch: ${s.factTrue2}` }],
      },
      {
        partNumber: 2,
        title: 'Teil 2: Akademische Debatte & Rückfragen',
        taskDescriptionDe: `Debattieren Sie kontrovers die Leitfrage: „${s.debateQuestion}“ Verteidigen Sie Ihre These argumentativ gegen kritische Einwände der Prüfenden.`,
        taskDescriptionAr: 'خُض مناظرة أكاديمية حول السؤال المركزي ودافع عن أطروحتك أمام الاعتراضات.',
        guidingQuestions: [s.debateQuestion, 'Wo verlaufen die Grenzen politischer Steuerbarkeit?'],
        redemittel: [{ de: 'Diesem Einwand lässt sich entgegnen, dass ...', ar: 'يمكن الرد على هذا الاعتراض بأن ...' }],
        sampleDialogue: [
          { speaker: 'Prüfer', text: `Kritiker wenden ein: ${s.factFalse}` },
          { speaker: 'Kandidatin', text: `Diese Kritik greift meines Erachtens zu kurz, denn: ${s.factFalseReason}` },
        ],
      },
      {
        partNumber: 3,
        title: 'Teil 3: Pointierte Schlussbilanz',
        taskDescriptionDe: 'Ziehen Sie ein präzises, abgewogenes Fazit für Entscheidungsträger in Politik und Wirtschaft.',
        taskDescriptionAr: 'صُغ خاتمة متوازنة لصناع القرار.',
        guidingQuestions: ['Welche Priorität hat oberste Dringlichkeit?'],
        redemittel: [{ de: 'Bilanzierend lässt sich festhalten, dass ...', ar: 'وختاماً يمكن التلخيص بأن ...' }],
        sampleDialogue: [{ speaker: 'Kandidatin', text: 'Bilanzierend bedarf es verlässlicher Rahmenbedingungen, die Innovationskraft und gesellschaftliche Akzeptanz dauerhaft verbinden.' }],
      },
    ],
  };
}

export function getOesdLesenSets(level: LiveCefrLevel, part: LiveLesenPart): TelcLesenSet[] {
  const scenarios = getScenariosForLevel(level);
  return scenarios.map((s, idx) => buildOesdLesenSet(level, part, s, idx, scenarios));
}

export function getOesdSprachbausteineSets(
  level: LiveCefrLevel,
  part: LiveSprachbausteinePart
): TelcSprachbausteineSet[] {
  return getScenariosForLevel(level).map((s) => buildOesdSbSet(level, part, s));
}

export function getOesdHoerenSets(level: LiveCefrLevel, part: LiveHoerenPart): TelcHoerenSet[] {
  return getScenariosForLevel(level).map((s) => buildOesdHoerenSet(level, part, s));
}

export function getOesdSchreibenSets(level: LiveCefrLevel): TelcSchreibenSet[] {
  return getScenariosForLevel(level).map((s) => buildOesdSchreibenSet(level, s));
}

export function getOesdSprechenSets(level: LiveCefrLevel): TelcSprechenSet[] {
  return getScenariosForLevel(level).map((s) => buildOesdSprechenSet(level, s));
}
