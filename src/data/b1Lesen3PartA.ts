import type { Lesen3Exercise } from '../types/exam';
import { makeB1Lesen3 } from './b1LesenHelpers';

export const B1_LESEN3_PART_A: Lesen3Exercise[] = [
  makeB1Lesen3(
    'b1-l3-petra',
    'Petra',
    [
      {
        key: 'A',
        headline: 'Sprachstudio Hola — Abendkurse',
        body: 'Lebendige Spanischkurse für Anfänger ohne Vorkenntnisse sowie Fortgeschrittene in kleinen Gruppen von maximal acht Personen. Unterricht immer dienstags und donnerstags von 18:30 bis 20:00 Uhr in zentraler Lage nahe dem Hauptbahnhof; kostenlose Probestunde nach Anmeldung möglich.',
      },
      {
        key: 'B',
        headline: 'Digital-Treff 60+: Laptop & Internet sicher nutzen',
        body: 'Ruhiger Wochenendkurs speziell für Seniorinnen und Senioren ohne Vorkenntnisse, immer am Samstagvormittag von 10:00 bis 12:30 Uhr im Bürgerhaus Nord. Wir üben E-Mails schreiben, Fotos sortieren, Online-Fahrpläne nutzen und sichere Passwörter einrichten; kleine Teilnahmegebühr inklusive Skript.',
      },
      {
        key: 'C',
        headline: 'Wertstoffhof Nord — Elektroschrott-Annahme',
        body: 'Umweltgerechte Entsorgung alter Elektronik: Defekte Laptops, Flachbildschirme, Drucker, alte Handys und Kabel können montags bis samstags zwischen 08:00 und 17:00 Uhr von Privathaushalten kostenfrei abgegeben werden. Wichtige persönliche Daten sollten vorher gelöscht sein.',
      },
      {
        key: 'D',
        headline: 'Wildpark Grüntal — Erlebnis für Familien',
        body: 'Großes Ausflugsziel im Grünen mit über 200 heimischen Tieren wie Hirschen, Füchsen und Eulen, Abenteuerspielplatz, Picknickwiesen und großem Streichelzoo für Kinder. Täglich von 09:00 bis 18:00 Uhr geöffnet, vergünstigte Familienkarten am Wochenende.',
      },
      {
        key: 'E',
        headline: 'Schnelldienst Hausgeräte Meyer',
        body: 'Waschmaschine schleudert nicht mehr, Spülmaschine oder Elektroherd defekt? Unser erfahrener Monteur kommt im gesamten Stadtgebiet noch am selben Tag ohne Anfahrtskosten direkt zu Ihnen nach Hause – transparenter Kostenvoranschlag vor jeder Reparatur.',
      },
      {
        key: 'F',
        headline: 'Partyservice Schlemmerküche',
        body: 'Abwechslungsreiche warme Menüs, hausgemachte Suppen, knackige Salate und kleine Desserts für Geburtstage, Jubiläen oder Vereinsfeiern von 15 bis 100 Gästen. Zuverlässige Lieferung pünktlich zur gewünschten Uhrzeit inklusive passendem Geschirr auf Wunsch.',
      },
      {
        key: 'G',
        headline: 'Secondhand-Basar am Rathaus',
        body: 'Gut erhaltene, frisch gereinigte Jacken, warme Wintermäntel, Pullover und Stiefel für Damen und Herren zu sehr kleinen Preisen jeden Freitag und Samstag im Foyer am Rathausplatz. Große Auswahl an Herrengrößen von M bis XXL.',
      },
      {
        key: 'H',
        headline: 'Hallenbad Ost — Ferien-Schwimmwoche',
        body: 'Kompakter zehntägiger Intensivkurs für Kinder von 6 bis 10 Jahren während der Oster- und Sommerferien jeweils vormittags in kleinen Gruppen. Erfahrene Schwimmlehrer bereiten spielerisch auf das erste Schwimmabzeichen im Nichtschwimmer- und tiefen Becken vor.',
      },
      {
        key: 'I',
        headline: 'Autowerkstatt Blitz — Reifenwechsel',
        body: 'Schneller und sicherer Wechsel von Sommer- und Winterreifen inklusive fachgerechter Kontrolle der Profiltiefe und saisonaler Einlagerung in unserer trockenen Halle zum günstigen Festpreis; Termine auch kurzfristig am frühen Morgen ab 07:30 Uhr.',
      },
      {
        key: 'J',
        headline: 'Buchhandlung Seitenwind',
        body: 'Inhabergeführte Buchhandlung mitten in der Fußgängerzone mit spannenden Krimis, aktuellen Reiseführern, Hörbüchern und liebevoll ausgewählten Kinderbüchern. Bestellte Titel bis 17 Uhr liegen bereits am nächsten Morgen zur Abholung bereit.',
      },
      {
        key: 'K',
        headline: 'Tanzschule Walzertraum',
        body: 'Beschwingte Paartanzkurse am Sonntagabend ab 19:00 Uhr für Einsteiger ohne jede Tanzerfahrung: Langsamer Walzer, Discofox und Cha-Cha-Cha im historischen Ballsaal mit gemütlicher Pause an der Getränketheke.',
      },
      {
        key: 'L',
        headline: 'Blumenhaus Flora',
        body: 'Täglich frisch gebundene saisonale Blumensträuße, Balkonpflanzen und pflegeleichte Zimmerpflanzen direkt vom regionalen Gärtner. Auf Wunsch liebevolle Geschenkverpackung sowie Lieferung innerhalb des Zentrums.',
      },
    ],
    [
      {
        text: 'Sie möchten am Wochenende einen günstigen Computerkurs für ältere Menschen ohne Vorkenntnisse besuchen.',
        correctAd: 'B',
        explanation: 'Anzeige B bietet einen ruhigen Computerkurs speziell für Senioren am Samstag.',
      },
      {
        text: 'Ihre Waschmaschine ist kaputt und Sie suchen einen Handwerker, der noch heute vorbeikommt.',
        correctAd: 'E',
        explanation: 'Anzeige E repariert Haushaltsgeräte noch am selben Tag.',
      },
      {
        text: 'Sie suchen eine 3-Zimmer-Wohnung mit Garten zur Miete.',
        correctAd: 'X',
        explanation: 'Keine Anzeige vermietet Wohnungen.',
      },
      {
        text: 'Sie wollen am Samstag mit Ihren Kindern einen Tierpark besuchen.',
        correctAd: 'D',
        explanation: 'Anzeige D bewirbt den Familien-Wildpark.',
      },
      {
        text: 'Ihr Bruder sucht einen gebrauchten Wintermantel.',
        correctAd: 'G',
        explanation: 'Anzeige G bietet Secondhand-Wintermäntel für Herren.',
      },
      {
        text: 'Sie möchten abends nach der Arbeit Spanisch lernen.',
        correctAd: 'A',
        explanation: 'Anzeige A bietet Abendkurse für Spanisch.',
      },
      {
        text: 'Sie planen eine Feier für 25 Personen und möchten warmes Essen liefern lassen.',
        correctAd: 'F',
        explanation: 'Anzeige F liefert warme Buffets ab 15 Personen.',
      },
      {
        text: 'Sie suchen eine kostenlose Rechtsberatung wegen eines Arbeitsvertrags.',
        correctAd: 'X',
        explanation: 'Es gibt kein Angebot für Rechtsberatung.',
      },
      {
        text: 'Sie möchten Ihren alten Laptop umweltgerecht entsorgen.',
        correctAd: 'C',
        explanation: 'Anzeige C nimmt Elektroschrott kostenlos an.',
      },
      {
        text: 'Sie suchen für Ihre Tochter Schwimmunterricht in den Schulferien.',
        correctAd: 'H',
        explanation: 'Anzeige H bietet Ferien-Schwimmkurse für Kinder.',
      },
    ]
  ),
  makeB1Lesen3(
    'b1-l3-eva1',
    'EVA1',
    [
      {
        key: 'A',
        headline: 'Kinderbetreuung Sonnenschein',
        body: 'Zuverlässige, pädagogisch geschulte Babysitter und Tagesbetreuung für Kinder ab 2 Jahren – flexibel buchbar auch am späten Abend, am Wochenende oder bei plötzlichen Terminen. Alle Betreuerinnen verfügen über aktuelle Erste-Hilfe-Nachweise und persönliche Referenzen.',
      },
      {
        key: 'B',
        headline: 'Fahrrad-Station am See',
        body: 'Direkt am Uferweg gelegen: Verleih von gepflegten City-Rädern, reichweitenstarken E-Bikes, Fahrradhelmen und sicheren Kindersitzen zu fairen Tages- und Stundentarifen. Täglich einschließlich sonntags von 09:00 bis 19:00 Uhr geöffnet, Online-Reservierung für Gruppen möglich.',
      },
      {
        key: 'C',
        headline: 'Kochstudio Würzig — Vegetarisch genießen',
        body: 'Abendlicher Praxiskurs jeden Freitag ab 18:00 Uhr in unserer hellen Lehrküche: Gemeinsam bereiten wir schnelle, kreative Gemüsegerichte, bunte Currys und leckere Suppen ganz ohne Fleisch zu. Alle Zutaten und ein gemeinsames Essen am langen Tisch sind im Preis enthalten.',
      },
      {
        key: 'D',
        headline: 'Praxis für Physiotherapie Klar',
        body: 'Moderne Behandlung bei Nacken-, Schulter- und Rückenschmerzen: gezielte Rückenschule, medizinische Massagen und Krankengymnastik nach Terminvereinbarung. Speziell für Berufstätige bieten wir frühe Termine bereits montags bis freitags ab 07:00 Uhr vor Arbeitsbeginn an.',
      },
      {
        key: 'E',
        headline: 'Umzugshilfe Fix & Sicher',
        body: 'Stressfrei umziehen innerhalb der Stadt und Region: Kräftige, erfahrene Umzugshelfer kommen mit geräumigem Transporter, Decken und Sackkarre direkt vor Ihre Tür – auf Wunsch inklusive sorgfältigem Ab- und Aufbau von Schränken und Betten zum fairen Festpreis.',
      },
      {
        key: 'F',
        headline: 'Hundeschule Pfote',
        body: 'Entspanntes Welpentraining, Sozialisierung in kleinen Gruppen und individuelle Einzelstunden für Hunde aller Rassen samstags auf unserer eingezäunten Trainingswiese. Wir arbeiten geduldig ohne harte Strafen (Hinweis: keine Übernachtungsbetreuung oder Ferienpension).',
      },
      {
        key: 'G',
        headline: 'Nachhilfe-Zentrum Plus',
        body: 'Gezielte schulbegleitende Förderung in Englisch und Mathematik speziell für Schülerinnen und Schüler der Realschule und des Gymnasiums in ruhigen Zweiergruppen. Verlorener Unterrichtsstoff wird verständlich nachgeholt und Klassenarbeiten systematisch vorbereitet.',
      },
      {
        key: 'H',
        headline: 'Reisebüro Fernblick',
        body: 'Persönliche Beratung für entspannte Bahnreisen, kulturelle Städtereisen und familienfreundliche Hotels in Österreich, Südtirol und Italien. Wir übernehmen Sitzplatzreservierungen und organisieren auf Wunsch direkt die Fahrradmitnahme im Zug.',
      },
      {
        key: 'I',
        headline: 'Musik-Treff Gitarre',
        body: 'Abwechslungsreicher Gitarrenunterricht (Akustik- und Konzertgitarre) für Jugendliche und Erwachsene ohne Notenstress – sowohl einzeln als auch in Duos. Für alle Einsteiger ohne eigenes Instrument stellen wir im ersten Monat eine Leihgitarre kostenlos bereit.',
      },
      {
        key: 'J',
        headline: 'Stadttheater Kleines Haus',
        body: 'Unterhaltsame Komödien, moderne Schauspielstücke und schwungvolle Musicals jeweils am Freitag- und Samstagabend ab 19:30 Uhr. Restkarten für Studierende und Auszubildende dreißig Minuten vor Vorstellungsbeginn zum halben Preis an der Abendkasse.',
      },
      {
        key: 'K',
        headline: 'Bäckerei Goldkruste',
        body: 'Gemütliches Sonntagsfrühstück von 08:00 bis 13:00 Uhr mit knusprigen Brötchen, hausgemachter Marmelade, frischem Rührei und Kaffeespezialitäten auf der sonnigen Terrasse. Tischreservierung für größere Familienrunden empfohlen.',
      },
      {
        key: 'L',
        headline: 'Foto-Shop Pixel',
        body: 'Biometrische Passbilder für Reisepässe, Personalausweise und Visa sowie freundliche Bewerbungsfotos sofort zum Mitnehmen – ganz ohne vorherige Terminvereinbarung montags bis samstags direkt gegenüber vom Bürgeramt.',
      },
    ],
    [
      {
        text: 'Sie möchten am Freitagabend lernen, wie man abwechslungsreiche Gerichte ohne Fleisch kocht.',
        correctAd: 'C',
        explanation: 'Anzeige C bietet am Freitag einen vegetarischen Kochkurs.',
      },
      {
        text: 'Sie ziehen am nächsten Monat in eine andere Straße um und brauchen einen Transporter samt Helfern.',
        correctAd: 'E',
        explanation: 'Anzeige E bietet Umzugshilfe inklusive Transporter.',
      },
      {
        text: 'Sie suchen eine Wohnung für Ihren Hund während einer zweiwöchigen Flugreise.',
        correctAd: 'X',
        explanation: 'Es wird nur eine Hundeschule (F), keine Hundepension angeboten.',
      },
      {
        text: 'Ihr Sohn braucht Nachhilfe in Mathematik für die Realschule.',
        correctAd: 'G',
        explanation: 'Anzeige G bietet Mathe-Nachhilfe in kleinen Gruppen.',
      },
      {
        text: 'Sie wollen am Sonntag eine Radtour um den See machen und dafür zwei E-Bikes mieten.',
        correctAd: 'B',
        explanation: 'Anzeige B verleiht E-Bikes direkt am See.',
      },
      {
        text: 'Sie haben Rückenschmerzen und suchen frühmorgens vor der Arbeit Physiotherapie.',
        correctAd: 'D',
        explanation: 'Anzeige D bietet Physiotherapie bereits ab 7:00 Uhr.',
      },
      {
        text: 'Sie möchten am Samstagabend ins Kino gehen und brauchen jemanden, der auf Ihre Kinder aufpasst.',
        correctAd: 'A',
        explanation: 'Anzeige A vermittelt Babysitter auch für den Abend.',
      },
      {
        text: 'Sie möchten dringend einen neuen Reisepass beim Amt beantragen und brauchen dafür Fotos.',
        correctAd: 'L',
        explanation: 'Anzeige L fertigt Passbilder ohne Termin an.',
      },
      {
        text: 'Sie suchen eine Werkstatt, die Ihren kaputten Kühlschrank repariert.',
        correctAd: 'X',
        explanation: 'Keine Anzeige repariert Kühlschränke.',
      },
      {
        text: 'Sie wollen Gitarre spielen lernen, besitzen aber noch kein eigenes Instrument.',
        correctAd: 'I',
        explanation: 'Anzeige I verleiht im ersten Monat kostenlos eine Gitarre.',
      },
    ]
  ),
  makeB1Lesen3(
    'b1-l3-iris',
    'IRIS',
    [
      {
        key: 'A',
        headline: 'Textilreinigung Blitzblank',
        body: 'Schonende und gründliche Reinigung von Herrenanzügen, Kostümen, Wintermänteln und empfindlichen Gardinen inklusive Aufbügeln innerhalb von genau 24 Stunden. Eilservice am Wochenende gegen geringen Aufpreis direkt am Bahnhofsvorplatz.',
      },
      {
        key: 'B',
        headline: 'Campingplatz Waldidyll',
        body: 'Ruhige, gepflegte Stellplätze für Zelte und Wohnmobile direkt am schattigen Flussufer mit modernen Sanitäranlagen, kostenlosen Warmduschen und täglichem Brötchenservice ab 07:30 Uhr an der Rezeption. Kanuverleih hundert Meter entfernt.',
      },
      {
        key: 'C',
        headline: 'Yogastudio Atemraum',
        body: 'Entspannungs- und Rückenyoga am frühen Abend für Einsteiger aller Altersstufen montags und mittwochs um 18:00 Uhr. Sanfte Dehnungen lösen Verspannungen nach der Büroarbeit; Matten und Kissen werden kostenlos gestellt.',
      },
      {
        key: 'D',
        headline: 'Gartendienst Grüner Zweig',
        body: 'Zuverlässige Hilfe für Privatgärten: fachgerechter Heckenschnitt, gründliche Rasenpflege, Sträucher stutzen sowie umweltfreundliche Laub- und Grünschnittentsorgung inklusive Abtransport durch unsere eigenen Fahrzeuge. Kostenlose Besichtigung vorab.',
      },
      {
        key: 'E',
        headline: 'Optik Klarblick',
        body: 'Kostenloser und präziser Sehtest ohne lange Wartezeit durch geprüfte Augenoptikerinnen sowie eine große Auswahl an ultraleichten Lesebrillen und modernen Sonnenbrillen. Individuelle Anpassung der Fassung erfolgt sofort im Laden.',
      },
      {
        key: 'F',
        headline: 'Sprachschule Weltweit — Deutsch intensiv',
        body: 'Systematische Prüfungsvorbereitung auf die Niveaus B1 und B2 montags bis freitags am Vormittag von 09:00 bis 12:15 Uhr in kleinen Lerngruppen. Neuer Kursstart jeden ersten Montag im Monat inklusive zwei kostenlosen Modelltests.',
      },
      {
        key: 'G',
        headline: 'Flohmarkt im Parkhaus',
        body: 'Bei jedem Wetter trocken bummeln: Jeden ersten Sonntag im Monat von 09:00 bis 15:00 Uhr verwandelt sich unser komplett überdachtes Zentrumsparkhaus in einen großen Trödelmarkt mit gebrauchten Büchern, Schallplatten, Porzellan und Vintage-Schätzen.',
      },
      {
        key: 'H',
        headline: 'Kfz-Pflege Glanz',
        body: 'Gründliche Innenreinigung, Polsterwäsche und schonende Handpolitur für Pkw aller Marken nach flexibler Terminabsprache. Ideal zur Werterhaltung vor dem Weiterverkauf oder nach langen Familienurlauben.',
      },
      {
        key: 'I',
        headline: 'Jugendclub Nord — Bandprobenraum',
        body: 'Schallisolierter Proberaum im Keller des Jugendzentrums mit komplettem Schlagzeug, Mischpult und zwei Verstärkern zur kostenlosen Nutzung für junge Nachwuchsbands bis einschließlich 21 Jahre nach einmaliger Einweisung.',
      },
      {
        key: 'J',
        headline: 'Tierarztpraxis Dr. Weber',
        body: 'Umfassende medizinische Betreuung, Vorsorgeuntersuchungen und gesetzlich empfohlene Impfungen für Katzen, Kaninchen, Meerschweinchen und Hunde montags bis samstags. Offene Sprechstunde am Samstagvormittag von 09:00 bis 12:00 Uhr.',
      },
      {
        key: 'K',
        headline: 'Bistro Mittagssonne',
        body: 'Schneller, gesunder Mittagstisch täglich von 11:30 bis 14:30 Uhr mit täglich wechselnden frischen Salaten, hausgemachter Pasta und vegetarischen Suppen. Alle Gerichte auf Wunsch auch umweltfreundlich in Mehrwegboxen zum Mitnehmen.',
      },
      {
        key: 'L',
        headline: 'Schlüsseldienst Express',
        body: 'Schnelle, beschädigungsfreie Hilfe bei zugefallenen Wohnungstüren rund um die Uhr – auch an Sonn- und Feiertagen innerhalb von maximal dreißig Minuten zu transparenten, vorher telefonisch genannten Festpreisen.',
      },
    ],
    [
      {
        text: 'Sie möchten am Sonntag auch bei Regen auf einem überdachten Trödelmarkt stöbern.',
        correctAd: 'G',
        explanation: 'Anzeige G findet wettergeschützt im Parkhaus statt.',
      },
      {
        text: 'Ihre Katze braucht dringend eine jährliche Impfung am Samstag.',
        correctAd: 'J',
        explanation: 'Anzeige J bietet Impfungen für Kleintiere auch samstags.',
      },
      {
        text: 'Sie möchten Ihre Augen kostenlos testen lassen, weil Sie beim Lesen schlechter sehen.',
        correctAd: 'E',
        explanation: 'Anzeige E bietet kostenlose Sehtests und Lesebrillen.',
      },
      {
        text: 'Ihr Anzug muss für eine Hochzeit am Wochenende bis morgen gereinigt werden.',
        correctAd: 'A',
        explanation: 'Anzeige A reinigt Anzüge innerhalb von 24 Stunden.',
      },
      {
        text: 'Sie suchen eine Unterkunft im Zelt am Fluss für den Sommerurlaub.',
        correctAd: 'B',
        explanation: 'Anzeige B bietet Zeltplätze direkt am Fluss.',
      },
      {
        text: 'Sie suchen ein günstiges Fitnessstudio mit großem Schwimmbecken.',
        correctAd: 'X',
        explanation: 'Keines der Angebote umfasst ein Schwimmbecken.',
      },
      {
        text: 'Sie möchten vormittags einen Deutschkurs zur Vorbereitung auf B1 besuchen.',
        correctAd: 'F',
        explanation: 'Anzeige F bietet B1-Prüfungsvorbereitung am Vormittag.',
      },
      {
        text: 'Ihre Hecke im Garten ist zu hoch gewachsen und muss geschnitten werden.',
        correctAd: 'D',
        explanation: 'Anzeige D übernimmt Heckenschnitt in Privatgärten.',
      },
      {
        text: 'Sie suchen jemanden, der abends mit Ihnen eine Stunde Spanisch spricht.',
        correctAd: 'X',
        explanation: 'Es gibt keinen Spanisch-Tandempartner in den Anzeigen.',
      },
      {
        text: 'Ihr 18-jähriger Sohn sucht mit seiner Rockband einen Raum zum Üben.',
        correctAd: 'I',
        explanation: 'Anzeige I bietet Jugendlichen kostenlose Bandprobenräume.',
      },
    ]
  ),
  makeB1Lesen3(
    'b1-l3-sophie',
    'SOPHIE',
    [
      {
        key: 'A',
        headline: 'Senioren-Fahrdienst Sicher',
        body: 'Zuverlässige Begleitung und bequeme Abholung von zu Hause für ältere Menschen zu Arztterminen, Kliniken, Behörden oder größeren Einkäufen. Unsere geschulten Fahrer begleiten Sie direkt bis in das Wartezimmer der Praxis und holen Sie pünktlich wieder ab.',
      },
      {
        key: 'B',
        headline: 'Klavierstimmer Meisterhand',
        body: 'Präzises Stimmen, Regulieren der Mechanik und kleine Filzreparaturen an Klavieren und Konzertflügeln bei Ihnen zu Hause nach telefonischer Terminabsprache. Bitte beachten: reiner Wartungsservice, kein Instrumentenverleih für Veranstaltungen.',
      },
      {
        key: 'C',
        headline: 'Schwimmverein Delphin',
        body: 'Gelenkschonende Aquagymnastik bei angenehmen 29 Grad Wassertemperatur für Erwachsene aller Fitnessstufen jeden Dienstag- und Donnerstagabend von 19:30 bis 20:30 Uhr im Stadtbad West; Schnupperkarte für drei Abende erhältlich.',
      },
      {
        key: 'D',
        headline: 'Lernstudio Rechnen & Deutsch',
        body: 'Spielerische Leseförderung, sichere Rechtschreibung und geduldiges Rechentraining speziell für Kinder der 2. bis 4. Grundschulklasse in kleinen Gruppen am Nachmittag. Ganz ohne Leistungsdruck gewinnen Kinder Freude an Büchern und Textaufgaben.',
      },
      {
        key: 'E',
        headline: 'Werkstatt Fahrradprofi',
        body: 'Schnelle Sicherheitsinspektion, zuverlässiger Bremsenservice, Lichtreparatur und sofortiger Austausch geplatzter Schläuche oder Mäntel – bei Abgabe bis 11:00 Uhr in der Regel noch am selben Tag bis Geschäftsschluss um 18:00 Uhr abholbereit.',
      },
      {
        key: 'F',
        headline: 'Ferienwohnung Bergblick',
        body: 'Helle, besonders ruhige 2-Zimmer-Nichtraucherwohnung in den Tiroler Bergen mit sonnigem Südbalkon, komplett eingerichteter Wohnküche und direktem Einstieg in markierte Wanderwege. Ideal für Wanderer und Paare außerhalb des Stadttrubels.',
      },
      {
        key: 'G',
        headline: 'Café Kaffeeduft',
        body: 'Täglich frischer hausgemachter Obstkuchen, feine Kaffeespezialitäten aus regionaler Rösterei und ein offenes Buchtausch-Regal in ruhiger Lage am Marktplatz. Gemütliche Sessel laden zum entspannten Nachmittag mit Zeitung ein.',
      },
      {
        key: 'H',
        headline: 'Bewerbungsberatung Aktiv',
        body: 'Individuelle Unterstützung bei der Gestaltung moderner Lebensläufe, überzeugenden Anschreiben und gezieltem Training für schwierige Fragen im Vorstellungsgespräch – inklusive Video-Feedback auf Wunsch in Einzelterminen abends oder samstags.',
      },
      {
        key: 'I',
        headline: 'Schneiderei Nadelöhr',
        body: 'Hosen und Ärmel fachgerecht kürzen, klemmende Reißverschlüsse an Jacken und Taschen stabil erneuern sowie Kleider passgenau ändern – schnell, sauber und zum vorher vereinbarten günstigen Festpreis in der Gartenstraße.',
      },
      {
        key: 'J',
        headline: 'Töpferkurs TonArt',
        body: 'Kreativer Samstagsworkshop von 14:00 bis 17:30 Uhr speziell für erwachsene Anfänger ohne Vorkenntnisse: Unter fachkundiger Anleitung eigene Schalen, Müsli-Gefäße oder Kaffeetassen mit der Hand formen und anschließend bunt glasieren.',
      },
      {
        key: 'K',
        headline: 'Obsthof Sonnenhang',
        body: 'Knackige Äpfel, saftige Birnen, frisch gepresster Apfelsaft und saisonale Zwetschgen direkt ab Hof aus nachhaltigem regionalem Anbau. Geöffnet mittwochs bis samstags, Selbstpflücken an den Herbstwochenenden.',
      },
      {
        key: 'L',
        headline: 'Kino Sternlicht',
        body: 'Jeden Mittwoch ermäßigte Kinotickets für Studierende, Auszubildende und Schülerinnen sowie ausgewählte Originalfassungen mit deutschen Untertiteln ab 20:00 Uhr im großen Saal.',
      },
    ],
    [
      {
        text: 'Der Reißverschluss an Ihrer Lieblingsjacke klemmt und muss ersetzt werden.',
        correctAd: 'I',
        explanation: 'Anzeige I erneuert Reißverschlüsse schnell und günstig.',
      },
      {
        text: 'Sie möchten sich auf ein wichtiges Vorstellungsgespräch vorbereiten und Ihren Lebenslauf prüfen lassen.',
        correctAd: 'H',
        explanation: 'Anzeige H unterstützt bei Lebenslauf und Vorstellungsgespräch.',
      },
      {
        text: 'Ihr älterer Nachbar braucht eine Fahrt und Begleitung zum Augenarzt.',
        correctAd: 'A',
        explanation: 'Anzeige A bietet Fahr- und Begleitservice zu Arztterminen.',
      },
      {
        text: 'Sie suchen eine ruhige Unterkunft für einen Wanderurlaub in den Bergen.',
        correctAd: 'F',
        explanation: 'Anzeige F vermietet eine ruhige Ferienwohnung in Tirol.',
      },
      {
        text: 'Ihr Fahrradreifen hat ein Loch und Sie brauchen es schon heute Abend wieder.',
        correctAd: 'E',
        explanation: 'Anzeige E repariert Fahrräder am selben Tag.',
      },
      {
        text: 'Sie möchten lernen, wie man ein eigenes Auto repariert.',
        correctAd: 'X',
        explanation: 'Kein Angebot bietet Autoreparatur-Kurse.',
      },
      {
        text: 'Sie möchten am Samstag kreativ arbeiten und eigene Kaffeetassen formen.',
        correctAd: 'J',
        explanation: 'Anzeige J bietet einen Töpferkurs für Tassen und Schalen.',
      },
      {
        text: 'Ihre Tochter besucht die 3. Klasse und soll besser lesen lernen.',
        correctAd: 'D',
        explanation: 'Anzeige D bietet Leseförderung für Kinder der 2.–4. Klasse.',
      },
      {
        text: 'Sie suchen abends Wassergymnastik im Schwimmbad.',
        correctAd: 'C',
        explanation: 'Anzeige C bietet Aquagymnastik am Abend.',
      },
      {
        text: 'Sie möchten ein Klavier für drei Tage für ein Straßenfest mieten.',
        correctAd: 'X',
        explanation: 'Anzeige B stimmt Klaviere, verleiht aber keine.',
      },
    ]
  ),
];
