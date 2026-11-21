import type { Lesen3Exercise } from '../types/exam';
import { makeB1Lesen3 } from './b1LesenHelpers';

export const B1_LESEN3_PART_B: Lesen3Exercise[] = [
  makeB1Lesen3(
    'b1-l3-nadja-claudia',
    'NADJA & CLAUDIA',
    [
      {
        key: 'A',
        headline: 'Buchclub Stadtmitte',
        body: 'Offener Lesekreis jeden letzten Donnerstag im Monat ab 19:00 Uhr im Gemeindesaal: Wir diskutieren in gemütlicher Runde bei Tee und Gebäck über aktuelle deutschsprachige und internationale Gegenwartsromane. Neue Gäste sind jederzeit ohne feste Anmeldung willkommen.',
      },
      {
        key: 'B',
        headline: 'Erste-Hilfe-Kurs Kompakt',
        body: 'Staatlich anerkannter ganztägiger Erste-Hilfe-Kurs für Führerscheinbewerber aller Klassen sowie betriebliche Ersthelfer jeden Samstag von 09:00 bis 16:30 Uhr. Offizielle Teilnahmebescheinigung direkt am Kursende zum Mitnehmen inklusive praktischer Wiederbelebungsübungen.',
      },
      {
        key: 'C',
        headline: 'Schreibwarenhaus Feder',
        body: 'Große Auswahl für Schule und Büro: ergonomische Schulranzen, karierte und linierte Hefte, Wandkalender, hochwertige Füller sowie umweltfreundliches Recycling-Druckerpapier. Freundliche Fachberatung bei der Erstausstattung zum Schulstart.',
      },
      {
        key: 'D',
        headline: 'Wanderverein Gipfelglück',
        body: 'Geführte Sonntagsausflüge für Naturliebhaber durch Wälder und Hügel der näheren Umgebung, Streckenlänge rund 10 km in angenehmem Tempo mit anschließender gemütlicher Einkehr in einem Dorfgasthaus. Treffpunkt jeweils 09:30 Uhr am Busbahnhof.',
      },
      {
        key: 'E',
        headline: 'PC-Hilfe vor Ort',
        body: 'Verständliche technische Unterstützung direkt bei Ihnen zu Hause: Einrichtung neuer WLAN-Router, drahtlose Verbindung von Druckern mit Laptop oder Tablet, Entfernung langsamer Werbeprogramme sowie sichere Datensicherung wichtiger Familienfotos für Privathaushalte.',
      },
      {
        key: 'F',
        headline: 'Tanztreff Salsa',
        body: 'Lebendiger Salsa-Anfängerkurs jeden Freitagabend ab 20:00 Uhr in angenehmer lockerer Atmosphäre – ein fester Tanzpartner ist ausdrücklich nicht nötig, da regelmäßig gewechselt wird. Bequeme Schuhe genügen für die ersten Schritte.',
      },
      {
        key: 'G',
        headline: 'Naturkostladen Kornblume',
        body: 'Täglich frisches Bio-Gemüse von Bauern aus dem Umland, ofenwarmes Vollkornbrot, Käsespezialitäten sowie vielfältige vegane Brotaufstriche ohne künstliche Konservierungsstoffe. Bringen Sie gern eigene Stoffbeutel und Schraubgläser zum Abfüllen mit.',
      },
      {
        key: 'H',
        headline: 'Babyschwimmen Wasserfloh',
        body: 'Behutsame Wassergewöhnung für Eltern mit ihren Babys im Alter von 4 bis 12 Monaten im angenehm 33 Grad warmen Lehrschwimmbecken. Spielerische Lieder fördern Sicherheit und Vertrauen – Hinweis: keine Ganztagsbetreuung oder Tagesmutter-Vermittlung.',
      },
      {
        key: 'I',
        headline: 'Möbeltransport Nord',
        body: 'Schneller und versicherter Transport einzelner sperriger Möbelstücke wie Sofas, Esstische, Waschmaschinen oder Kleiderschränke innerhalb des gesamten Stadtgebiets. Ideal bei Privatkäufen über Kleinanzeigen – inklusive zweier kräftiger Tragehelfer bis in Ihre Wohnung.',
      },
      {
        key: 'J',
        headline: 'Stadtmuseum Führung',
        body: 'Jeden Sonntag um 14:00 Uhr kostenlose einstündige Überblicksführung durch acht Jahrhunderte bewegter Stadtgeschichte. Lernen Sie alte Handwerksberufe, historische Karten und spannende Anekdoten aus unserer Region kennen; Treffpunkt im Foyer.',
      },
      {
        key: 'K',
        headline: 'Friseursalon Lockenkopf',
        body: 'Moderne Haarschnitte, Föhnen und Strähnen für Damen, Herren und Kinder ganz spontan ohne vorherige Terminbuchung dienstags bis samstags von 09:00 bis 18:00 Uhr. Kurze Wartezeiten bei einer Tasse Kaffee inklusive.',
      },
      {
        key: 'L',
        headline: 'Bootsverleih Stadtpark',
        body: 'Gemütliche stundenweise Vermietung von stabilen Ruderbooten und leichten Tretbooten für zwei bis vier Personen auf dem ruhigen Parksee im Sommerhalbjahr. Bitte beachten: ausschließlich Muskelkraft auf dem kleinen Parksee, keine Motorboote für offene Gewässer.',
      },
    ],
    [
      {
        text: 'Sie machen gerade den Führerschein und benötigen am Samstag einen Erste-Hilfe-Nachweis.',
        correctAd: 'B',
        explanation: 'Anzeige B bietet samstags den anerkannten Erste-Hilfe-Kurs.',
      },
      {
        text: 'Ihr neuer Drucker verbindet sich zu Hause nicht mit dem WLAN.',
        correctAd: 'E',
        explanation: 'Anzeige E richtet WLAN und Drucker vor Ort ein.',
      },
      {
        text: 'Sie möchten freitagabends tanzen lernen, haben aber keinen Tanzpartner.',
        correctAd: 'F',
        explanation: 'Anzeige F bietet Salsa am Freitag auch ohne Partner.',
      },
      {
        text: 'Sie interessieren sich für die Geschichte Ihrer Stadt und möchten sonntags eine Führung besuchen.',
        correctAd: 'J',
        explanation: 'Anzeige J lädt sonntags zur Führung zur Stadtgeschichte ein.',
      },
      {
        text: 'Sie möchten mit anderen Menschen regelmäßig über gelesene Bücher sprechen.',
        correctAd: 'A',
        explanation: 'Anzeige A beschreibt einen monatlichen Buchclub.',
      },
      {
        text: 'Sie suchen eine Tagesmutter für Ihr zweijähriges Kind.',
        correctAd: 'X',
        explanation: 'Es wird nur Babyschwimmen (H), keine Tagesmutter angeboten.',
      },
      {
        text: 'Sie möchten sich spontan ohne Termin die Haare schneiden lassen.',
        correctAd: 'K',
        explanation: 'Anzeige K schneidet Haare ohne Voranmeldung.',
      },
      {
        text: 'Sie haben ein gebrauchtes Sofa gekauft und brauchen jemanden für den Transport nach Hause.',
        correctAd: 'I',
        explanation: 'Anzeige I transportiert einzelne Möbelstücke innerhalb der Stadt.',
      },
      {
        text: 'Sie möchten am Wochenende ein Motorboot ohne Führerschein auf dem Meer mieten.',
        correctAd: 'X',
        explanation: 'Anzeige L verleiht nur Ruder- und Tretboote auf dem Parksee.',
      },
      {
        text: 'Sie möchten am Sonntag in einer Gruppe in der Natur wandern.',
        correctAd: 'D',
        explanation: 'Anzeige D organisiert sonntägliche Wanderungen.',
      },
    ]
  ),
  makeB1Lesen3(
    'b1-l3-andreas1',
    'ANDREAS1',
    [
      {
        key: 'A',
        headline: 'Kfz-Werkstatt Meister',
        body: 'Zuverlässige Inspektion nach Herstellervorgaben, fachgerechter Ölwechsel inklusive Filter, Bremsenprüfung und direkte Abnahme der Hauptuntersuchung für Pkw aller Automarken. Kostenloser Leihwagen oder Hol- und Bringservice innerhalb des Viertels nach Absprache.',
      },
      {
        key: 'B',
        headline: 'Volkshochschule — Fotokurs',
        body: 'Praxisnaher Kurs für bessere Urlaubs-, Natur- und Familienfotos mit dem eigenen Smartphone oder der Digitalkamera an drei Abenden im Oktober. Wir üben richtigen Bildaufbau, Lichtstimmung und einfache Bearbeitung direkt unterwegs.',
      },
      {
        key: 'C',
        headline: 'Pizzeria Bella Napoli',
        body: 'Knusprige Holzofenpizza nach neapolitanischem Rezept, frische Pastagerichte und gemischte Salate täglich bis 22:30 Uhr zum Mitnehmen oder als schneller, heißer Lieferservice direkt zu Ihnen nach Hause – ab zwanzig Euro lieferkostenfrei.',
      },
      {
        key: 'D',
        headline: 'Kindersachen-Börse',
        body: 'Großer Familienbasar am Samstag von 10:00 bis 14:00 Uhr im Gemeindehaus: gepflegte Kinderwagen, Buggys, sicheres Holzspielzeug, Bilderbücher und saisonale Baby- und Kinderkleidung aus zweiter Hand zu kleinen Preisen.',
      },
      {
        key: 'E',
        headline: 'Laufgruppe Aktiv',
        body: 'Gemeinsam macht Bewegung doppelt Spaß: Jeden Dienstag und Donnerstag treffen wir uns um 18:00 Uhr am Haupteingang des Stadtparks zu einer lockeren fünf bis acht Kilometer langen Joggingrunde in zwei verschiedenen Tempostufen.',
      },
      {
        key: 'F',
        headline: 'Zahnarztpraxis Dr. Klein',
        body: 'Einfühlsame, angstfreie Zahnbehandlung, Vorsorge und professionelle Zahnreinigung in moderner Praxis. Speziell für Berufstätige mit vollem Terminkalender bieten wir eine verlängerte Abendsprechstunde jeden Mittwoch bis 20:00 Uhr an.',
      },
      {
        key: 'G',
        headline: 'Reisebusunternehmen Sonnenschein',
        body: 'Bequeme Tagesfahrten ohne eigenes Auto ans Meer, an beliebte Seen und in die Mittelgebirge ab dem Zentralen Busbahnhof immer samstags und sonntags in modernen klimatisierten Reisebussen inklusive kleiner Bordverpflegung.',
      },
      {
        key: 'H',
        headline: 'Bücherhalle — Vorlesezeit',
        body: 'Jeden Freitag um 16:00 Uhr tauchen Kinder im Alter von 4 bis 7 Jahren auf bunten Sitzkissen in spannende Tier- und Abenteuergeschichten ein. Eintritt kostenlos, Eltern dürfen in der Zwischenzeit im Lesecafé schmökern.',
      },
      {
        key: 'I',
        headline: 'Malerbetrieb Farbensinn',
        body: 'Wohnungen beim Ein- oder Auszug streichen, Raufaser tapezieren und kleine Löcher sauber verspachteln – schnell, termintreu und ohne Schmutz zum garantierten Festpreis pro Quadratmeter. Kostenlose Besichtigung innerhalb von zwei Tagen.',
      },
      {
        key: 'J',
        headline: 'Sportgeschäft Gipfel',
        body: 'Großer Saison-Ausverkauf in unserer Outdoor-Abteilung: reduzierte Wanderschuhe namhafter Hersteller, ergonomische Tagesrucksäcke und atmungsaktive Regenjacken bis zu 40 % günstiger, solange der Vorrat reicht.',
      },
      {
        key: 'K',
        headline: 'Café Zuckermühle',
        body: 'Hausgemachte warme Waffeln mit heißen Kirschen, handwerklich hergestelltes Eis und fairer Bio-Kaffee täglich von 13:00 bis 19:00 Uhr in ruhiger Seitenstraße mit kleinem begrüntem Innenhof.',
      },
      {
        key: 'L',
        headline: 'Schreibbüro Fix',
        body: 'Staatlich vereidigte und beglaubigte Übersetzungen von Geburtsurkunden, Arbeits- und Schulzeugnissen sowie amtlichen Dokumenten für Behörden, Hochschulen und Arbeitgeber in über zwanzig Sprachen binnen weniger Werktage.',
      },
    ],
    [
      {
        text: 'Sie arbeiten tagsüber lange und suchen einen Zahnarzttermin am Mittwochabend.',
        correctAd: 'F',
        explanation: 'Anzeige F bietet mittwochs eine Sprechstunde bis 20 Uhr.',
      },
      {
        text: 'Sie brauchen eine beglaubigte Übersetzung Ihres Schulzeugnisses.',
        correctAd: 'L',
        explanation: 'Anzeige L erstellt beglaubigte Übersetzungen von Zeugnissen.',
      },
      {
        text: 'Ihre Wohnung soll vor dem Auszug frisch weiß gestrichen werden.',
        correctAd: 'I',
        explanation: 'Anzeige I übernimmt Malerarbeiten zum Festpreis.',
      },
      {
        text: 'Sie suchen gebrauchte Spielsachen und Kleidung für Ihr Baby.',
        correctAd: 'D',
        explanation: 'Anzeige D bewirbt eine Secondhand-Kindersachen-Börse.',
      },
      {
        text: 'Sie möchten lernen, wie Sie mit Ihrem Handy schönere Fotos im Urlaub machen.',
        correctAd: 'B',
        explanation: 'Anzeige B beschreibt einen Fotokurs für Handy und Kamera.',
      },
      {
        text: 'Sie suchen einen privaten Klavierlehrer für Ihren Sohn.',
        correctAd: 'X',
        explanation: 'Keine Anzeige bietet Klavierunterricht an.',
      },
      {
        text: 'Ihr Auto braucht dringend einen Ölwechsel und die Hauptuntersuchung.',
        correctAd: 'A',
        explanation: 'Anzeige A macht Ölwechsel und Hauptuntersuchung.',
      },
      {
        text: 'Sie möchten günstige Wanderschuhe für Ihren nächsten Urlaub kaufen.',
        correctAd: 'J',
        explanation: 'Anzeige J verkauft Wanderschuhe im Ausverkauf.',
      },
      {
        text: 'Sie suchen einen Deutschkurs am Wochenende auf Niveau C1.',
        correctAd: 'X',
        explanation: 'Es wird kein Deutschkurs in den Anzeigen angeboten.',
      },
      {
        text: 'Sie möchten abends nicht allein joggen, sondern in einer Gruppe laufen.',
        correctAd: 'E',
        explanation: 'Anzeige E lädt zum gemeinsamen Joggen im Stadtpark ein.',
      },
    ]
  ),
  makeB1Lesen3(
    'b1-l3-andreas2',
    'ANDREAS2',
    [
      {
        key: 'A',
        headline: 'Tierheim Hoffnung',
        body: 'Zuverlässige freiwillige Helferinnen und Helfer gesucht, die nach kurzer Einweisung mit unseren Tierheim-Hunden abwechslungsreiche Spaziergänge durch den nahegelegenen Wald unternehmen – besonders am Wochenende sowie feiertags zwischen 09:00 und 16:00 Uhr.',
      },
      {
        key: 'B',
        headline: 'Waschsalon Sauber',
        body: 'Moderner Selbstbedienungs-Waschsalon mit extragroßen 18-kg-Trommeln speziell für dicke Winterbettdecken, Daunenjacken und große Wohnzimmerteppiche sowie leistungsstarken Trocknern. Täglich durchgehend von 07:00 bis 22:00 Uhr geöffnet, kostenloses WLAN inklusive.',
      },
      {
        key: 'C',
        headline: 'VHS-Kurs Italienisch',
        body: 'Praxisnahes Urlaubsitalienisch für Anfänger ohne Vorkenntnisse, montags von 19:00 bis 20:30 Uhr über zehn Abende: Im Restaurant bestellen, nach dem Weg fragen, Zimmer buchen und erste sympathische Alltagsgespräche sicher führen.',
      },
      {
        key: 'D',
        headline: 'Kulturhaus — Jazzabend',
        body: 'Stimmungsvolles Live-Konzert am kommenden Samstagabend ab 20:00 Uhr im Gewölbekeller des Kulturhauses: Das Quartett um Saxophonist Lukas Berg spielt klassische Swing-Standards und moderne Eigenkompositionen. Eintritt 12 Euro an der Abendkasse.',
      },
      {
        key: 'E',
        headline: 'Elektrohandel Funk',
        body: 'Umweltfreundlich sparen beim Haushaltskauf: Werkstattgeprüfte, gründlich gereinigte gebrauchte Waschmaschinen, Trockner und Elektroherde bekannter Markenhersteller zu fairen Preisen inklusive einem vollen Jahr Garantie und günstiger Lieferung.',
      },
      {
        key: 'F',
        headline: 'Kletterhalle Hochhinaus',
        body: 'Spannender zweistündiger Schnupperkurs Klettern für Kinder ab 7 Jahren und erwachsene Einsteiger am Sonntagvormittag ab 10:30 Uhr. Zertifizierte Trainer sichern alle Teilnehmerinnen; Klettergurte und Hallenschuhe sind in der Kursgebühr enthalten.',
      },
      {
        key: 'G',
        headline: 'Apotheke am Bahnhof',
        body: 'Umfassende Beratung für Ihre Reiseapotheke, hochwertiger Sonnenschutz für empfindliche Kinderhaut sowie schnelle Blutdruckmessung jederzeit völlig ohne Termin montags bis samstags von 07:30 bis 20:00 Uhr direkt im Bahnhofsgebäude.',
      },
      {
        key: 'H',
        headline: 'Seniorenbüro — Einkaufshilfe',
        body: 'Engagierte junge Freiwillige aus der Nachbarschaft erledigen schwere Wocheneinkäufe, holen Getränkekisten aus dem Supermarkt oder bringen Rezepte aus der Apotheke für ältere Menschen mit eingeschränkter Mobilität kostenfrei bis an die Wohnungstür.',
      },
      {
        key: 'I',
        headline: 'Bäckerei Holzofen',
        body: 'Traditionelle Handwerksbäckerei mit echtem Natursauerteig: Täglich ab 06:30 Uhr ofenfrische Bauernbrote, knackige Dinkelbrötchen und am Wochenende feiner Blechkuchen nach alten Familienrezepten ohne künstliche Backmischungen.',
      },
      {
        key: 'J',
        headline: 'Flughafen-Shuttle Express',
        body: 'Zuverlässiger, pünktlicher Direkttransfer zum internationalen Flughafen direkt ab Ihrer eigenen Haustür rund um die Uhr – auch bei frühen Abflügen um vier Uhr morgens. Festpreis je nach Stadtbezirk, ausreichend Platz für große Koffer.',
      },
      {
        key: 'K',
        headline: 'Schreibwerkstatt',
        body: 'Kreatives Schreiben für Jugendliche zwischen 13 und 18 Jahren immer am Mittwochnachmittag von 16:30 bis 18:00 Uhr in der Jugendbibliothek. Gemeinsam entwickeln wir spannende Kurzgeschichten, Dialoge und kleine Hörspielszenen.',
      },
      {
        key: 'L',
        headline: 'Rechtsberatung Mieterschutz',
        body: 'Kompetente juristische Sprechstunde durch erfahrene Fachanwälte für Mitglieder bei unklaren Nebenkostenabrechnungen, ungerechtfertigten Mieterhöhungen, Wohnungsmängeln oder Fragen rund um die Kündigung des Mietvertrags.',
      },
    ],
    [
      {
        text: 'Sie möchten am Wochenende ehrenamtlich mit Hunden spazieren gehen.',
        correctAd: 'A',
        explanation: 'Anzeige A sucht Freiwillige als Gassigeher am Wochenende.',
      },
      {
        text: 'Sie haben Probleme mit der Nebenkostenabrechnung Ihrer Wohnung und suchen rechtlichen Rat.',
        correctAd: 'L',
        explanation: 'Anzeige L bietet Mietrechtsberatung zu Nebenkosten.',
      },
      {
        text: 'Ihre große Winterbettdecke passt nicht in Ihre kleine Waschmaschine zu Hause.',
        correctAd: 'B',
        explanation: 'Anzeige B bietet extra große Waschmaschinen für Bettdecken.',
      },
      {
        text: 'Sie fliegen früh morgens ab und brauchen ein Fahrzeug, das Sie direkt von zu Hause zum Flughafen bringt.',
        correctAd: 'J',
        explanation: 'Anzeige J fährt rund um die Uhr ab Haustür zum Flughafen.',
      },
      {
        text: 'Sie möchten vor Ihrer Reise nach Rom ein wenig Italienisch lernen.',
        correctAd: 'C',
        explanation: 'Anzeige C bietet Urlaubsitalienisch für Anfänger.',
      },
      {
        text: 'Sie suchen eine gebrauchte, aber geprüfte Waschmaschine mit Garantie.',
        correctAd: 'E',
        explanation: 'Anzeige E verkauft gebrauchte Geräte mit einem Jahr Garantie.',
      },
      {
        text: 'Sie suchen ein Zimmer in einer Wohngemeinschaft ab September.',
        correctAd: 'X',
        explanation: 'Keine Anzeige vermietet WG-Zimmer.',
      },
      {
        text: 'Sie möchten am Sonntag mit Ihren Kindern zum ersten Mal Klettern ausprobieren.',
        correctAd: 'F',
        explanation: 'Anzeige F bietet einen Schnupperkurs Klettern am Sonntag.',
      },
      {
        text: 'Sie möchten am Samstagabend gute Live-Musik hören.',
        correctAd: 'D',
        explanation: 'Anzeige D lädt samstags zum Jazz-Live-Konzert ein.',
      },
      {
        text: 'Sie suchen einen günstigen Gebrauchtwagen unter 3.000 Euro.',
        correctAd: 'X',
        explanation: 'Autos werden in keiner Anzeige verkauft.',
      },
    ]
  ),
  makeB1Lesen3(
    'b1-l3-carolina',
    'CAROLINA',
    [
      {
        key: 'A',
        headline: 'Musikschule Klang',
        body: 'Individueller Klavier-, Flöten- und Geigenunterricht für Kinder ab 5 Jahren durch erfahrene Musikpädagoginnen. Vor einer festen Anmeldung vereinbaren Sie ganz unverbindlich eine kostenlose dreißigminütige Probestunde inklusive passendem Leihinstrument.',
      },
      {
        key: 'B',
        headline: 'Hausmeisterdienst Fix',
        body: 'Zuverlässige Rundumbetreuung für Mehrfamilienhäuser und Gewerbeobjekte: pünktlicher Winterdienst, wöchentliche Treppenhausreinigung, Pflege von Außenanlagen sowie kleine Reparaturen an Türen, Schlössern und Beleuchtung rund ums Haus.',
      },
      {
        key: 'C',
        headline: 'Blutspendedienst Mitte',
        body: 'Freiwillig Leben retten direkt im Viertel: Jeden zweiten Freitag von 14:00 bis 19:00 Uhr im großen Saal des Rathauses nach vorheriger Online-Terminreservierung. Nach der kurzen Ruhepause erwartet alle Spenderinnen ein stärkender warmer Imbiss.',
      },
      {
        key: 'D',
        headline: 'Bio-Hofkiste Lieferservice',
        body: 'Jede Woche erntefrisches Obst, knackiges saisonales Gemüse und frische Küchenkräuter von regionalen Bio-Höfen bequem in Pfandkisten direkt vor Ihre Haustür geliefert. Inhalt individuell im Kundenkonto wählbar und jederzeit pausierbar.',
      },
      {
        key: 'E',
        headline: 'Nähkurs für Einsteiger',
        body: 'Abendkurs in kleiner Runde jeden Dienstag um 18:30 Uhr: Schritt für Schritt eigene Kissenbezüge, Stoffbeutel oder einfache Einkaufstaschen nähen lernen. Moderne Nähmaschinen, Scheren und Grundgarn sind komplett im Kursraum vorhanden.',
      },
      {
        key: 'F',
        headline: 'Theaterpädagogik Kids',
        body: 'Abwechslungsreiche fünftägige Ferien-Schauspielwoche für kreative Kinder von 8 bis 12 Jahren in den Sommerferien: Gemeinsam Rollen erfinden, Kostüme gestalten und am Freitagnachmittag stolz vor Eltern und Freunden auf der Bühne auftreten.',
      },
      {
        key: 'G',
        headline: 'Fahrradverleih Nordstrand',
        body: 'Direkt an der Promenade: Bequeme Tandems für Paare, sichere Kinderräder, Anhänger und praktische Gepäckkörbe stunden- oder tageweise günstig mieten. Kostenlose Übersichtskarte für Küstenradwege inklusive.',
      },
      {
        key: 'H',
        headline: 'Steuerhilfe-Verein',
        body: 'Verständliche und günstige Unterstützung für Arbeitnehmerinnen, Rentner und Auszubildende beim jährlichen Ausfüllen der Einkommensteuererklärung. Wir prüfen Belege, Homeoffice-Pauschalen und Werbungskosten nach Terminvereinbarung.',
      },
      {
        key: 'I',
        headline: 'Café Buchseite',
        body: 'Ruhiges Frühstücksangebot bis 13:00 Uhr mit frisch gepresstem Orangensaft, überregionalen Tageszeitungen zum Durchblättern und schnellem kostenlosem WLAN für entspannte Morgenstunden allein oder zu zweit.',
      },
      {
        key: 'J',
        headline: 'Schwimmhalle West — Frühschwimmen',
        body: 'Sportlich in den Arbeitstag starten: Dienstags und donnerstags öffnen die Bahnen bereits von 06:30 bis 08:30 Uhr exklusiv für Frühschwimmerinnen und Berufstätige zum stark ermäßigten halben Eintrittspreis.',
      },
      {
        key: 'K',
        headline: 'Schuhmacher Altstadt',
        body: 'Handwerksqualität statt Wegwerfen: Abgebrochene Absätze fachgerecht erneuern, abgelaufene Sohlen neu kleben oder nähen, Leder pflegen sowie eingerissene Ledertaschen und Rucksäcke stabil reparieren.',
      },
      {
        key: 'L',
        headline: 'Pflanzenbörse im Park',
        body: 'Am ersten Samstag im Mai zwischen 10:00 und 15:00 Uhr rund um den alten Parkbrunnen: Bewurzelte Zimmerpflanzen-Ableger, überzählige Gemüsesetzlinge, Blumentöpfe und Gartenzeitschriften kostenlos mit anderen Hobbygärtnern tauschen.',
      },
    ],
    [
      {
        text: 'Sie möchten lernen, einfache Taschen selbst zu nähen, besitzen aber keine eigene Maschine.',
        correctAd: 'E',
        explanation: 'Anzeige E stellt Nähmaschinen im Einsteigerkurs bereit.',
      },
      {
        text: 'Der Absatz an Ihren Stiefeln ist abgebrochen und muss repariert werden.',
        correctAd: 'K',
        explanation: 'Anzeige K repariert Schuhe und Absätze.',
      },
      {
        text: 'Sie möchten jede Woche frisches regionales Gemüse direkt geliefert bekommen.',
        correctAd: 'D',
        explanation: 'Anzeige D liefert wöchentlich frisches Bio-Gemüse nach Hause.',
      },
      {
        text: 'Sie suchen Hilfe beim Ausfüllen Ihrer jährlichen Steuererklärung.',
        correctAd: 'H',
        explanation: 'Anzeige H unterstützt Arbeitnehmer bei der Steuererklärung.',
      },
      {
        text: 'Ihre neunjährige Tochter interessiert sich fürs Theaterspielen in den Ferien.',
        correctAd: 'F',
        explanation: 'Anzeige F bietet eine Ferien-Schauspielwoche für 8–12-Jährige.',
      },
      {
        text: 'Sie möchten früh morgens vor der Arbeit günstig schwimmen gehen.',
        correctAd: 'J',
        explanation: 'Anzeige J bietet ab 6:30 Uhr ermäßigtes Frühschwimmen.',
      },
      {
        text: 'Sie haben viele Zimmerpflanzen-Ableger und möchten sie mit anderen tauschen.',
        correctAd: 'L',
        explanation: 'Anzeige L lädt zum kostenlosen Pflanzentausch ein.',
      },
      {
        text: 'Sie suchen einen Gebrauchtmarkt für gebrauchte Smartphones.',
        correctAd: 'X',
        explanation: 'Keine Anzeige handelt mit Smartphones.',
      },
      {
        text: 'Ihr Sohn möchte Geige ausprobieren, bevor Sie einen festen Vertrag unterschreiben.',
        correctAd: 'A',
        explanation: 'Anzeige A bietet kostenlose Probestunden für Geige.',
      },
      {
        text: 'Sie möchten ein ruhiges Hotelzimmer für eine Konferenz buchen.',
        correctAd: 'X',
        explanation: 'Keine Anzeige vermietet Hotelzimmer.',
      },
    ]
  ),
];
