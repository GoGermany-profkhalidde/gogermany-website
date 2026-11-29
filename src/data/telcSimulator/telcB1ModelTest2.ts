import { TelcSimExamSet } from '../../types/telcSimulator';

export const TELC_B1_MODEL_TEST_2: TelcSimExamSet = {
  id: 'telc-b1-modelltest-2',
  title: 'telc Deutsch B1 – Modelltest 2 (Komplett)',
  subtitle:
    'Komplette B1-Prüfung (110 Punkte): Leseverstehen (inkl. 12 Situationen in Teil 3 = 30 Pkt.), Sprachbausteine (Teile 1–2) & Schriftlicher Ausdruck (Halbformeller Brief & Formelle E-Mail)',
  level: 'B1',
  durationMinutes: 90,
  isBuiltIn: true,
  lv1: {
    instruction:
      'Lesen Sie zuerst die zehn Überschriften. Lesen Sie dann die fünf Texte und entscheiden Sie, welcher Text (1–5) am besten zu welcher Überschrift (A–J) passt. Sie dürfen jede Überschrift nur einmal verwenden.',
    headings: [
      { letter: 'A', text: 'Neues Fahrradparkhaus am Bahnhof bietet Platz für über 500 Räder' },
      { letter: 'B', text: 'Tipps für einen günstigen Urlaub mit dem Zug in Deutschland' },
      { letter: 'C', text: 'Gemeinschaftsgarten in der Stadt bringt Nachbarn zusammen' },
      { letter: 'D', text: 'Warum immer weniger Menschen im Sommer verreisen' },
      { letter: 'E', text: 'Kochkurs für Kinder zeigt, wie einfach gesundes Essen ist' },
      { letter: 'F', text: 'Altes Kino öffnet nach Renovierung wieder seine Türen' },
      { letter: 'G', text: 'Stadt verbietet Fahrräder in der gesamten Innenstadt' },
      { letter: 'H', text: 'Kostenlose Computerhilfe für Seniorinnen und Senioren im Stadtteilzentrum' },
      { letter: 'I', text: 'Neues Schwimmbad bleibt wegen Bauarbeiten geschlossen' },
      { letter: 'J', text: 'Buchhandlung veranstaltet kostenlose Lesungen für Jugendliche' },
    ],
    texts: [
      {
        id: 1,
        text: 'Mitten zwischen großen Wohnhäusern wachsen seit diesem Frühjahr Tomaten, Kräuter und Sonnenblumen. Über vierzig Anwohner pflegen dort gemeinsam kleine Beete, gießen gegenseitig ihre Pflanzen und trinken am Wochenende zusammen Kaffee. Viele Teilnehmer sagen, dass sie durch das Projekt zum ersten Mal ihre Nachbarn richtig kennengelernt haben.',
        correctHeading: 'C',
        explanation:
          'Anwohner pflegen gemeinsam Beete in der Stadt und lernen ihre Nachbarn kennen – das passt genau zu Überschrift C.',
      },
      {
        id: 2,
        text: 'Jeden Donnerstagnachmittag sitzen im Bürgerzentrum junge Freiwillige neben älteren Besuchern und erklären geduldig, wie man Fotos auf dem Smartphone verschickt, sichere Passwörter erstellt oder Online-Termine beim Arzt bucht. Das Angebot ist gratis und hilft vielen älteren Menschen, im digitalen Alltag selbstständig zu bleiben.',
        correctHeading: 'H',
        explanation:
          'Freiwillige bieten älteren Menschen kostenlose Hilfe bei Smartphone und Computer – exakt Überschrift H.',
      },
      {
        id: 3,
        text: 'Pünktlich zum Monatsbeginn wurde direkt neben dem Hauptbahnhof ein modernes zweistöckiges Parkhaus für Fahrräder eröffnet. Pendler können ihr Rad dort trocken, sicher und sogar mit Ladestation für E-Bikes abstellen. Wer eine Monatskarte für Bus und Bahn besitzt, zahlt nur einen kleinen Betrag.',
        correctHeading: 'A',
        explanation:
          'Ein neues, sicheres Fahrradparkhaus direkt am Hauptbahnhof – genau Überschrift A.',
      },
      {
        id: 4,
        text: 'Nach fast zwei Jahren Umbauzeit können Filmfans in der Altstadt endlich wieder gemütliche Abende im „Capitol“ erleben. Die neuen Betreiber haben die historischen Sessel restauriert, moderne Tontechnik eingebaut und zeigen neben aktuellen Filmen auch Klassiker in Originalsprache.',
        correctHeading: 'F',
        explanation:
          'Das historische Kino „Capitol“ öffnet nach zweijähriger Renovierung wieder – passend zu Überschrift F.',
      },
      {
        id: 5,
        text: 'In den Ferien lernen Acht- bis Zwölfjährige in der Jugendküche, wie man frische Gemüsesuppe, Vollkornpizza und Obstsalat zubereitet. Unter Anleitung einer Ernährungsberaterin schnippeln, rühren und probieren die Kinder alles selbst. Am Ende nehmen sie ein eigenes Rezeptheft mit nach Hause.',
        correctHeading: 'E',
        explanation:
          'Kinder lernen im Kochkurs, einfach und gesund zu kochen – genau Überschrift E.',
      },
    ],
  },
  lv2: {
    instruction:
      'Lesen Sie den folgenden Text und entscheiden Sie, welche Lösung (a, b oder c) jeweils richtig ist.',
    title: 'Mit dem Fahrrad zur Arbeit: Warum immer mehr Berufstätige umsteigen',
    subtitle: 'Erfahrungen von Pendlern, Arbeitgebern und Stadtplanern',
    paragraphs: [
      'Jeden Morgen um halb acht schwingt sich Markus Klein auf sein Fahrrad und fährt neun Kilometer ins Büro. Früher stand der 36-jährige Buchhalter auf derselben Strecke fast täglich im Stau und suchte anschließend zwanzig Minuten nach einem Parkplatz. Heute braucht er mit dem Rad immer genau dreißig Minuten – ganz unabhängig vom Berufsverkehr. Außerdem spart er jeden Monat viel Geld für Benzin und Parkgebühren.',
      'Immer mehr Unternehmen in Deutschland unterstützen diesen Trend. Viele Firmen stellen überdachte Fahrradständer, Duschen und Umkleideräume zur Verfügung oder bieten ihren Mitarbeitern günstige Leasing-Verträge für E-Bikes an. Betriebsärzte beobachten, dass Beschäftigte, die regelmäßig mit dem Fahrrad zur Arbeit fahren, seltener gestresst sind und fitter in den Arbeitstag starten. Ein Problem bleibt jedoch in vielen Städten bestehen: Schmale oder schlecht beleuchtete Radwege schrecken vor allem im Herbst und Winter noch viele Menschen vom Umstieg ab.',
    ],
    questions: [
      {
        id: 6,
        numberLabel: '6',
        question: 'Warum fährt Markus Klein heute lieber mit dem Fahrrad ins Büro?',
        options: {
          a: 'Weil er kein eigenes Auto mehr besitzt.',
          b: 'Weil er schneller ankommt, keinen Parkplatz suchen muss und Geld spart.',
          c: 'Weil sein Arbeitgeber Autos auf dem Firmengelände verboten hat.',
        },
        correctOption: 'b',
        explanation:
          'Markus steht nicht mehr im Stau, sucht keinen Parkplatz mehr, braucht immer genau 30 Minuten und spart Benzin- und Parkkosten.',
      },
      {
        id: 7,
        numberLabel: '7',
        question: 'Wie fördern viele Firmen das Radfahren ihrer Mitarbeiter?',
        options: {
          a: 'Sie bauen Duschen, überdachte Abstellplätze und bieten E-Bike-Leasing an.',
          b: 'Sie schenken jedem Mitarbeiter einmal im Jahr ein neues Fahrrad.',
          c: 'Sie erlauben allen Radfahrern, zwei Stunden später zu beginnen.',
        },
        correctOption: 'a',
        explanation:
          'Im zweiten Abschnitt werden überdachte Fahrradständer, Duschen, Umkleideräume und günstige E-Bike-Leasing-Verträge genannt.',
      },
      {
        id: 8,
        numberLabel: '8',
        question: 'Was stellen Betriebsärzte bei regelmäßigen Radpendlern fest?',
        options: {
          a: 'Sie haben häufiger Erkältungen als Autofahrer.',
          b: 'Sie sind morgens oft müde und unkonzentriert.',
          c: 'Sie wirken entspannter und starten fitter in den Arbeitstag.',
        },
        correctOption: 'c',
        explanation:
          'Betriebsärzte beobachten, dass Radpendler „seltener gestresst sind und fitter in den Arbeitstag starten“.',
      },
      {
        id: 9,
        numberLabel: '9',
        question: 'Was hindert viele Berufstätige noch daran, ganzjährig Fahrrad zu fahren?',
        options: {
          a: 'Zu hohe Preise für Fahrradhelme.',
          b: 'Unsichere oder zu enge Radwege, besonders in der dunklen Jahreszeit.',
          c: 'Fehlende Fahrradgeschäfte in den Innenstädten.',
        },
        correctOption: 'b',
        explanation:
          'Laut Text schrecken „schmale oder schlecht beleuchtete Radwege“ vor allem im Herbst und Winter viele Menschen ab.',
      },
      {
        id: 10,
        numberLabel: '10',
        question: 'Wie lange braucht Markus Klein mit dem Fahrrad für seinen Arbeitsweg?',
        options: {
          a: 'Ungefähr eine halbe Stunde.',
          b: 'Fast eine ganze Stunde.',
          c: 'Nur neun Minuten.',
        },
        correctOption: 'a',
        explanation:
          'Er fährt neun Kilometer und braucht dafür „immer genau dreißig Minuten“ (= eine halbe Stunde).',
      },
    ],
  },
  lv3: {
    instruction:
      'Lesen Sie zuerst die zwölf Situationen (11–22) und dann die zwölf Anzeigen (A–L). Welche Anzeige passt zu welcher Situation? Sie können jede Anzeige nur einmal verwenden. Manchmal gibt es keine passende Anzeige. Markieren Sie dann X.',
    ads: [
      {
        letter: 'A',
        title: 'Sprachschule Wortreich',
        content:
          'Abendkurs Deutsch B1/B2 für Berufstätige: Dienstag und Donnerstag von 18:30 bis 20:45 Uhr. Kleine Gruppen, erfahrene Lehrkräfte.',
      },
      {
        letter: 'B',
        title: 'Tierpension Pfötchen',
        content:
          'Sie fahren in den Urlaub? Wir betreuen Ihren Hund liebevoll mit viel Auslauf und eigenem Garten – tage- oder wochenweise.',
      },
      {
        letter: 'C',
        title: 'Flohmarkt am Parksee',
        content:
          'Jeden ersten Sonntag im Monat von 8 bis 15 Uhr: Gebrauchte Kleidung, Spielzeug, Bücher und Fahrräder. Standmiete nur 10 Euro.',
      },
      {
        letter: 'D',
        title: 'Café Bohne sucht Aushilfe (m/w/d)',
        content:
          'Für Samstag und Sonntag suchen wir freundliche Studierende für Service und Kasse. Guter Stundenlohn plus Trinkgeld!',
      },
      {
        letter: 'E',
        title: 'Möbel-Taxi Schnell',
        content:
          'Sie haben ein Sofa oder einen Schrank gekauft? Wir holen Ihre Möbel vom Möbelhaus ab und liefern sie noch am selben Tag in Ihre Wohnung.',
      },
      {
        letter: 'F',
        title: 'Gebrauchter Kinderwagen zu verkaufen',
        content:
          'Sehr gut erhaltener Kombikinderwagen in Dunkelblau inklusive Regenschutz für 90 Euro VB. Nur Abholung in der Weststadt.',
      },
      {
        letter: 'G',
        title: 'Nachhilfe Mathe & Englisch',
        content:
          'Studentin gibt geduldige Einzelnachhilfe für Schülerinnen und Schüler der Klassen 5 bis 10 – bei Ihnen zu Hause oder online.',
      },
      {
        letter: 'H',
        title: 'Sportverein Aktiv – Yoga am Morgen',
        content:
          'Entspannt in den Tag starten! Neuer Anfängerkurs jeden Montag und Mittwoch von 8:00 bis 9:00 Uhr. Kostenlose Probestunde!',
      },
      {
        letter: 'I',
        title: 'Zahnarztpraxis Dr. Lindner',
        content:
          'Moderne Zahnmedizin für die ganze Familie. Neu: Abendsprechstunde jeden Mittwoch bis 20:00 Uhr für Berufstätige.',
      },
      {
        letter: 'J',
        title: 'Ferienwohnung Schwarzwald-Idylle',
        content:
          'Gemütliche 2-Zimmer-Wohnung mit Balkon und Blick auf den Wald. Ideal für Wanderer, Hunde sind herzlich willkommen!',
      },
      {
        letter: 'K',
        title: 'PC-Service Direkt',
        content:
          'Ihr Laptop ist langsam oder startet nicht mehr? Wir reparieren Computer aller Marken schnell und günstig in unserer Werkstatt am Marktplatz.',
      },
      {
        letter: 'L',
        title: 'Musik-Treff Gitarre für Erwachsene',
        content:
          'Sie wollten schon immer Gitarre spielen lernen? Unser lockerer Gruppenkurs für Anfänger startet am 15. Oktober (freitags, 19 Uhr).',
      },
    ],
    situations: [
      {
        id: 11,
        numberLabel: '11',
        situation:
          'Sie arbeiten tagsüber und suchen einen Deutschkurs am Abend.',
        correctAd: 'A',
        explanation:
          'Anzeige A („Sprachschule Wortreich“) bietet einen Abendkurs Dienstag und Donnerstag von 18:30 bis 20:45 Uhr für Berufstätige.',
      },
      {
        id: 12,
        numberLabel: '12',
        situation:
          'Ihre Familie fliegt für eine Woche in den Urlaub und sucht jemanden, der sich um Ihren Hund kümmert.',
        correctAd: 'B',
        explanation:
          'Anzeige B („Tierpension Pfötchen“) betreut Hunde während des Urlaubs tage- oder wochenweise.',
      },
      {
        id: 13,
        numberLabel: '13',
        situation:
          'Ihr Sohn hat Schwierigkeiten in Mathematik in der 7. Klasse und braucht Hilfe.',
        correctAd: 'G',
        explanation:
          'Anzeige G bietet Einzelnachhilfe in Mathe und Englisch für die Klassen 5 bis 10.',
      },
      {
        id: 14,
        numberLabel: '14',
        situation:
          'Sie haben einen neuen Kleiderschrank gekauft, aber kein großes Auto für den Transport.',
        correctAd: 'E',
        explanation:
          'Anzeige E („Möbel-Taxi Schnell“) holt gekaufte Möbel ab und liefert sie noch am selben Tag in die Wohnung.',
      },
      {
        id: 15,
        numberLabel: '15',
        situation:
          'Eine Freundin sucht eine bezahlte Arbeit für das Wochenende neben dem Studium.',
        correctAd: 'D',
        explanation:
          'Anzeige D („Café Bohne“) sucht Studierende als Aushilfe für Samstag und Sonntag.',
      },
      {
        id: 16,
        numberLabel: '16',
        situation:
          'Sie möchten ein gebrauchtes Auto kaufen, das nicht mehr als 4.000 Euro kostet.',
        correctAd: 'X',
        explanation:
          'Keine der Anzeigen A–L verkauft ein Auto – deshalb ist X richtig.',
      },
      {
        id: 17,
        numberLabel: '17',
        situation:
          'Ihr Laptop stürzt ständig ab und Sie suchen eine Werkstatt zur Reparatur.',
        correctAd: 'K',
        explanation:
          'Anzeige K („PC-Service Direkt“) repariert langsame oder defekte Laptops aller Marken in der Werkstatt.',
      },
      {
        id: 18,
        numberLabel: '18',
        situation:
          'Sie möchten morgens vor der Arbeit einen ruhigen Yoga-Kurs für Anfänger besuchen.',
        correctAd: 'H',
        explanation:
          'Anzeige H („Yoga am Morgen“) ist ein Anfängerkurs montags und mittwochs von 8:00 bis 9:00 Uhr.',
      },
      {
        id: 19,
        numberLabel: '19',
        situation:
          'Ein Kollege hat Zahnschmerzen, kann aber erst abends nach 18 Uhr zum Arzt gehen.',
        correctAd: 'I',
        explanation:
          'Anzeige I („Zahnarztpraxis Dr. Lindner“) bietet jeden Mittwoch eine Abendsprechstunde bis 20:00 Uhr.',
      },
      {
        id: 20,
        numberLabel: '20',
        situation:
          'Ihre Schwester bekommt bald ein Baby und sucht günstig einen gebrauchten Kinderwagen.',
        correctAd: 'F',
        explanation:
          'Anzeige F verkauft einen sehr gut erhaltenen Kombikinderwagen für 90 Euro VB.',
      },
      {
        id: 21,
        numberLabel: '21',
        situation:
          'Sie möchten im Urlaub im Wald wandern gehen und Ihren Hund mitnehmen.',
        correctAd: 'J',
        explanation:
          'Anzeige J („Ferienwohnung Schwarzwald-Idylle“) ist ideal für Wanderer und heißt Hunde herzlich willkommen.',
      },
      {
        id: 22,
        numberLabel: '22',
        situation:
          'Ein Freund möchte alte Bücher und Kleidung am Sonntag verkaufen.',
        correctAd: 'C',
        explanation:
          'Anzeige C („Flohmarkt am Parksee“) findet am Sonntag statt und erlaubt den Verkauf von Kleidung und Büchern für 10 Euro Standmiete.',
      },
    ],
  },
  sb1: {
    instruction:
      'Lesen Sie den folgenden Text und entscheiden Sie, welches Wort (a, b oder c) in die jeweilige Lücke (21–30) passt.',
    title: 'Nachricht an eine Freundin über den neuen Job',
    textTemplate: `Liebe Miriam,

entschuldige bitte, {{1}} ich dir so lange nicht geschrieben habe, aber in den letzten Wochen war bei mir wirklich viel los! Ich habe nämlich eine tolle Neuigkeit: Seit dem 1. Mai arbeite ich {{2}} einer neuen Firma hier in Köln.

Am Anfang war ich ziemlich nervös, {{3}} ich noch niemanden im Team kannte. Aber schon am ersten Tag waren alle Kolleginnen und Kollegen sehr freundlich und haben mir alles in Ruhe {{4}}. Besonders gut gefällt mir, dass ich zweimal pro Woche von zu Hause arbeiten {{5}}.

Mein neuer Arbeitsweg dauert mit der Straßenbahn nur zwanzig Minuten, {{6}} ich morgens endlich etwas länger schlafen kann. Nächsten Samstag möchte ich meinen neuen Job gerne mit ein paar Freunden {{7}}. Hast du Lust und Zeit, ab 19 Uhr bei mir {{8}}? Ich koche eine große Portion Lasagne und du brauchst wirklich nichts {{9}}.

Gib mir bitte bis Donnerstag kurz Bescheid, {{10}} du kommen kannst. Ich freue mich schon sehr auf dich!

Liebe Grüße
Deine Nadia`,
    gaps: [
      {
        id: 1,
        numberLabel: '21',
        options: { a: 'dass', b: 'ob', c: 'wenn' },
        correctOption: 'a',
        explanation: 'Nach „entschuldige bitte“ folgt ein Aussagesatz mit „dass“.',
      },
      {
        id: 2,
        numberLabel: '22',
        options: { a: 'zu', b: 'bei', c: 'auf' },
        correctOption: 'b',
        explanation: 'Arbeitgeber nennt man mit der Präposition „bei + Dativ“ („bei einer neuen Firma“).',
      },
      {
        id: 3,
        numberLabel: '23',
        options: { a: 'weil', b: 'denn', c: 'trotzdem' },
        correctOption: 'a',
        explanation: 'Verb am Satzende („kannte“) verlangt die Nebensatz-Konjunktion „weil“.',
      },
      {
        id: 4,
        numberLabel: '24',
        options: { a: 'erklären', b: 'erklärt', c: 'erklärte' },
        correctOption: 'b',
        explanation: 'Perfekt mit „haben“ verlangt das Partizip II „erklärt“.',
      },
      {
        id: 5,
        numberLabel: '25',
        options: { a: 'darf', b: 'muss', c: 'soll' },
        correctOption: 'a',
        explanation: 'Erlaubnis des Arbeitgebers → „von zu Hause arbeiten darf“.',
      },
      {
        id: 6,
        numberLabel: '26',
        options: { a: 'sodass', b: 'obwohl', c: 'als' },
        correctOption: 'a',
        explanation: 'Folge (Konsekutivsatz) des kurzen Arbeitswegs → „sodass ich länger schlafen kann“.',
      },
      {
        id: 7,
        numberLabel: '27',
        options: { a: 'feiern', b: 'gefeiert', c: 'feiere' },
        correctOption: 'a',
        explanation: 'Nach dem Modalverb „möchte“ steht am Satzende der Infinitiv „feiern“.',
      },
      {
        id: 8,
        numberLabel: '28',
        options: { a: 'vorbeikommen', b: 'vorbeizukommen', c: 'vorbeigekommen' },
        correctOption: 'b',
        explanation: 'Nach „Hast du Lust und Zeit“ folgt der Infinitiv mit „zu“ beim trennbaren Verb: „vorbeizukommen“.',
      },
      {
        id: 9,
        numberLabel: '29',
        options: { a: 'mitzubringen', b: 'mitbringen', c: 'mitgebracht' },
        correctOption: 'a',
        explanation: 'Die Wendung „nicht brauchen + zu + Infinitiv“ verlangt „mitzubringen“.',
      },
      {
        id: 10,
        numberLabel: '30',
        options: { a: 'wann', b: 'ob', c: 'wie' },
        correctOption: 'b',
        explanation: 'Indirekte Ja/Nein-Frage („Kannst du kommen?“) wird mit „ob“ eingeleitet.',
      },
    ],
  },
  sb2: {
    instruction:
      'Lesen Sie den folgenden Text und entscheiden Sie, welches Wort aus dem Wortkasten (a–o) in die jeweilige Lücke (31–40) passt. Sie können jedes Wort nur einmal verwenden. Nicht alle Wörter passen in den Text.',
    title: 'Anfrage an eine Jugendherberge für einen Gruppenausflug',
    textTemplate: `Sehr geehrte Damen und Herren,

unser Deutschkurs plant für das erste Wochenende im Juni einen gemeinsamen {{1}} in Ihre Region. Insgesamt sind wir achtzehn erwachsene Teilnehmerinnen und Teilnehmer aus verschiedenen Ländern und suchen eine gemütliche {{2}} für zwei Nächte.

Auf Ihrer Internetseite haben wir gesehen, dass Sie sowohl Doppelzimmer als auch kleine Mehrbettzimmer anbieten. Könnten Sie uns bitte mitteilen, ob vom 5. bis zum 7. Juni noch genügend {{3}} frei sind? Außerdem möchten wir gerne wissen, wie hoch der {{4}} pro Person inklusive Frühstück ist.

Da zwei Personen aus unserer Gruppe vegetarisch essen, wäre es uns wichtig zu erfahren, ob Ihre {{5}} auch fleischlose Gerichte anbietet. Für den Samstagabend suchen wir außerdem einen kleinen {{6}}, in dem wir zusammen Spiele spielen und Musik hören können.

Falls Sie interessante Tipps für geführte {{7}} oder schöne Wanderwege in der Umgebung haben, freuen wir uns sehr über Ihre {{8}}.

Bitte senden Sie uns ein unverbindliches {{9}} per E-Mail zu. Für Ihre freundliche {{10}} bedanken wir uns schon jetzt herzlich.

Mit freundlichen Grüßen
Omar Benali`,
    wordBank: [
      { letter: 'a', word: 'Angebot' },
      { letter: 'b', word: 'Ausflug' },
      { letter: 'c', word: 'Ausweis' },
      { letter: 'd', word: 'Betten' },
      { letter: 'e', word: 'Empfehlungen' },
      { letter: 'f', word: 'Gepäck' },
      { letter: 'g', word: 'Hilfe' },
      { letter: 'h', word: 'Küche' },
      { letter: 'i', word: 'Parkplatz' },
      { letter: 'j', word: 'Preis' },
      { letter: 'k', word: 'Raum' },
      { letter: 'l', word: 'Rechnung' },
      { letter: 'm', word: 'Stadtrundgänge' },
      { letter: 'n', word: 'Unterkunft' },
      { letter: 'o', word: 'Wetter' },
    ],
    gaps: [
      {
        id: 1,
        numberLabel: '31',
        correctLetter: 'b',
        explanation: 'Maskulin Akkusativ: „einen gemeinsamen Ausflug planen“.',
      },
      {
        id: 2,
        numberLabel: '32',
        correctLetter: 'n',
        explanation: 'Feminin Akkusativ für ein Quartier zum Übernachten: „eine gemütliche Unterkunft“.',
      },
      {
        id: 3,
        numberLabel: '33',
        correctLetter: 'd',
        explanation: 'Plural „genügend … frei sind“ in einer Jugendherberge → „Betten“.',
      },
      {
        id: 4,
        numberLabel: '34',
        correctLetter: 'j',
        explanation: 'Maskulin Nominativ „wie hoch der … pro Person ist“ → „Preis“.',
      },
      {
        id: 5,
        numberLabel: '35',
        correctLetter: 'h',
        explanation: 'Feminin Singular für die Zubereitung der Mahlzeiten: „ob Ihre Küche fleischlose Gerichte anbietet“.',
      },
      {
        id: 6,
        numberLabel: '36',
        correctLetter: 'k',
        explanation: 'Maskulin Akkusativ „einen kleinen … in dem wir spielen können“ → „Raum“.',
      },
      {
        id: 7,
        numberLabel: '37',
        correctLetter: 'm',
        explanation: 'Plural „geführte …“ im Freizeitkontext → „Stadtrundgänge“.',
      },
      {
        id: 8,
        numberLabel: '38',
        correctLetter: 'e',
        explanation: 'Bezug zu „Tipps“ → „über Ihre Empfehlungen“.',
      },
      {
        id: 9,
        numberLabel: '39',
        correctLetter: 'a',
        explanation: 'Feste Wendung vor einer Buchung: „ein unverbindliches Angebot zusenden“.',
      },
      {
        id: 10,
        numberLabel: '40',
        correctLetter: 'g',
        explanation: 'Feste Schlussformel: „Für Ihre freundliche Hilfe bedanken wir uns“.',
      },
    ],
  },
  sa: {
    instruction:
      'Wählen Sie EINE der beiden B1-Schreibaufgaben (Thema A: Halbformeller Brief an eine Freundin ODER Thema B: Formelle E-Mail an eine Sprachschule) und schreiben Sie einen zusammenhängenden Text (mindestens 150 Wörter) zu allen vier Leitpunkten.',
    durationMinutes: 30,
    maxPoints: 45,
    topics: [
      {
        id: 'A',
        category: 'Halbformeller / Persönlicher Brief (B1)',
        title: 'Antwort auf die Einladung zu einer Einweihungsparty',
        situation:
          'Ihr Freund Lukas ist in eine neue Wohnung umgezogen und hat Sie für nächsten Samstagabend zu seiner Einweihungsparty eingeladen. Schreiben Sie ihm eine E-Mail.',
        sourceText:
          'E-Mail von Lukas: „Hallo! Endlich sind alle Umzugskartons ausgepackt und ich möchte meine neue Wohnung nächsten Samstag ab 18 Uhr mit euch feiern. Kannst du kommen? Sag mir bitte kurz Bescheid, ob du jemanden mitbringst!“',
        bulletPoints: [
          'Bedanken Sie sich für die Einladung und gratulieren Sie zur neuen Wohnung.',
          'Schreiben Sie, ob Sie kommen können und wann genau Sie ankommen.',
          'Fragen Sie nach der neuen Adresse und wie Sie mit Bus oder Bahn hinkommen.',
          'Bieten Sie an, etwas zu essen oder zu trinken mitzubringen.',
        ],
        targetWordsMin: 150,
        targetWordsMax: 210,
        sampleSolution: `Betreff: Deine Einweihungsparty am Samstag – ich komme sehr gerne!

Lieber Lukas,

vielen Dank für deine nette E-Mail und die Einladung zu deiner Einweihungsparty! Ich gratuliere dir ganz herzlich zu deiner neuen Wohnung und freue mich sehr für dich, dass der Umzug so gut geklappt hat und alle Kartons schon ausgepackt sind.

Natürlich komme ich am Samstag sehr gerne vorbei, um mit dir zu feiern. Da ich bis 17:30 Uhr noch beim Sport bin, schaffe ich es wahrscheinlich nicht ganz pünktlich um 18 Uhr, sondern werde gegen 18:45 Uhr bei dir sein. Ich hoffe, das ist in Ordnung für dich. Übrigens komme ich allein, weil meine Schwester an diesem Wochenende leider unterwegs ist.

Kannst du mir bitte noch deine neue genaue Adresse schicken? Ich weiß noch gar nicht, in welcher Straße du jetzt wohnst und welche Bus- oder Straßenbahnlinie vom Hauptbahnhof am besten zu dir fährt.

Außerdem möchte ich nicht mit leeren Händen kommen. Soll ich einen großen Nudelsalat oder lieber einen selbst gebackenen Kuchen mitbringen? Sag mir einfach kurz Bescheid, was dir am besten passt.

Ich freue mich schon riesig auf Samstag und darauf, deine neue Wohnung zu sehen!

Herzliche Grüße
Dein Mehdi`,
      },
      {
        id: 'B',
        category: 'Formelle E-Mail (B1)',
        title: 'Anmeldung zu einem Deutsch-Prüfungsvorbereitungskurs',
        situation:
          'Sie möchten in zwei Monaten die Prüfung telc Deutsch B1 ablegen und haben eine Anzeige der Volkshochschule für einen vierwöchigen Vorbereitungskurs gesehen.',
        sourceText:
          'Volkshochschule Stadtmitte: „Prüfungstraining telc Deutsch B1 · Dauer: 4 Wochen · Übung von Lesen, Hören, Schreiben und Sprechen · Anmeldung ab sofort möglich.“',
        bulletPoints: [
          'Erklären Sie, warum Sie schreiben und wann Sie die Prüfung machen möchten.',
          'Beschreiben Sie kurz Ihre bisherigen Deutschkenntnisse.',
          'Fragen Sie nach den genauen Kurstagen, Uhrzeiten und Kosten.',
          'Fragen Sie, wie Sie sich anmelden können und ob Lehrmaterial inklusive ist.',
        ],
        targetWordsMin: 150,
        targetWordsMax: 210,
        sampleSolution: `Betreff: Anfrage zum Prüfungsvorbereitungskurs telc Deutsch B1

Sehr geehrte Damen und Herren,

ich habe auf Ihrer Internetseite gelesen, dass Sie einen vierwöchigen Vorbereitungskurs für die Prüfung telc Deutsch B1 anbieten. Da ich diese Prüfung in zwei Monaten ablegen möchte, interessiere ich mich sehr für Ihren Kurs und hätte dazu noch einige Fragen.

Ich lerne seit ungefähr einem Jahr Deutsch und habe bereits den regulären B1-Kurs erfolgreich abgeschlossen. Im Alltag kann ich schon recht gut sprechen und verstehen, aber vor allem beim Schreiben von Briefen und beim Hörverstehen möchte ich vor dem Prüfungstag noch sicherer werden.

Könnten Sie mir bitte mitteilen, an welchen Wochentagen und zu welchen Uhrzeiten der Kurs stattfindet? Da ich vormittags arbeite, wäre ein Kurs am späten Nachmittag oder am Abend für mich ideal. Außerdem möchte ich gerne wissen, wie hoch die Kursgebühr ist und ob die Übungsbücher und Modelltests bereits im Preis enthalten sind.

Zum Schluss würde ich gerne erfahren, bis wann ich mich anmelden muss und ob eine Anmeldung online möglich ist.

Vielen Dank im Voraus für Ihre Antwort.

Mit freundlichen Grüßen
Khadija Alaoui`,
      },
    ],
    criteriaChecklist: [
      {
        id: 'b1m2_c1',
        label: 'Alle 4 Leitpunkte bearbeitet',
        description: 'Jeder Punkt aus der Aufgabenstellung wird sinnvoll und vollständig behandelt.',
      },
      {
        id: 'b1m2_c2',
        label: 'Passende Anrede & Grußformel',
        description: 'Halbformell („Lieber Lukas,“ / „Herzliche Grüße“) oder formell („Sehr geehrte Damen und Herren,“).',
      },
      {
        id: 'b1m2_c3',
        label: 'Satzbau & B1-Grammatik',
        description: 'Korrekte Nebensätze (weil, dass, ob, wenn) und passende Verbformen.',
      },
      {
        id: 'b1m2_c4',
        label: 'Verständlicher Wortschatz & Struktur',
        description: 'Klare Absätze und flüssige Übergänge zwischen den Gedanken.',
      },
      {
        id: 'b1m2_c5',
        label: 'Ausreichende Textlänge',
        description: 'Der Text ist ausführlich und gut lesbar (Empfehlung: ca. 150 Wörter).',
      },
    ],
  },
};
