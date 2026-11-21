import type { Exercise } from '../types/exam';
import {
  makeLesen1,
  makeLesen2,
  makeLesen3,
  makeSb1,
  makeSb2,
} from './levelExerciseHelpers';

export const EXTRA_EXERCISES: Exercise[] = [
  // ==========================================
  // B1 EXTRAÜBUNGEN
  // ==========================================
  makeLesen1(
    'B1',
    'b1-lesen1-extra-nachhaltigkeit',
    'Extraübung: Nachhaltiger Alltag & Energie',
    {
      texts: [
        {
          content:
            'Immer mehr Kommunen stellen ihre Straßenbeleuchtung auf moderne LED-Lampen mit Bewegungssensoren um. In ruhigen Nebenstraßen dimmt sich das Licht nach Mitternacht automatisch herunter, sobald niemand vorbeiläuft oder fährt. Dadurch sinkt der kommunale Stromverbrauch um bis zu sechzig Prozent, während Insekten in den Gärten spürbar weniger gestört werden.',
          correct: 'Intelligente Straßenlaternen sparen Strom und schützen Insekten',
          explanation: 'Text 1 beschreibt LED-Straßenlampen mit Bewegungssensoren.',
        },
        {
          content:
            'In vielen Wohnvierteln eröffnen ehrenamtliche Reparatur-Cafés, in denen Bürgerinnen und Bürger defekte Toaster, Kaffeemaschinen oder Radios gemeinsam mit erfahrenen Technikern wieder instand setzen. Statt ein Gerät sofort wegzuwerfen, lernt man bei Kaffee und Kuchen einfache Handgriffe. Mehr als zwei Drittel aller mitgebrachten Gegenstände funktionieren anschließend wieder zuverlässig.',
          correct: 'Kaputte Elektrogeräte gemeinsam im Repair-Café reparieren',
          explanation: 'Text 2 erklärt das Konzept der ehrenamtlichen Reparatur-Cafés.',
        },
        {
          content:
            'Wer beim Waschen der Alltagskleidung statt sechzig Grad regelmäßig nur dreißig Grad wählt, schont nicht nur empfindliche Stoffe, sondern halbiert nahezu den Energiebedarf der Maschine. Moderne Waschmittel lösen Flecken heute bereits bei niedrigen Temperaturen gründlich, sodass höhere Programme meist nur noch für Handtücher oder Bettwäsche nötig sind.',
          correct: 'Mit kühlerem Waschwasser Strom im Haushalt sparen',
          explanation: 'Text 3 zeigt, wie Waschen bei 30 Grad Energie spart.',
        },
        {
          content:
            'Mehrere Bäckereiketten testen inzwischen ein einfaches Pfandsystem für Kaffeebecher und Brottüten aus Stoff. Kundinnen zahlen beim ersten Kauf zwei Euro Pfand und geben den sauberen Becher beim nächsten Besuch einfach in einer beliebigen Filiale zurück. So landen täglich tausende Einwegbecher weniger im öffentlichen Müll.',
          correct: 'Bäckereien führen Pfandsystem für Becher und Stoffbeutel ein',
          explanation: 'Text 4 beschreibt das Mehrwegsystem in Bäckereien.',
        },
        {
          content:
            'Auf den Dächern von Schulen und Sporthallen installieren Städte gemeinsam mit Bürgerinitiativen zunehmend eigene Solaranlagen. Eltern und Anwohner können sich mit kleinen Beträgen an der Finanzierung beteiligen und erhalten über zwanzig Jahre hinweg eine feste jährliche Vergütung aus dem erzeugten Sonnenstrom für die Unterrichtsräume.',
          correct: 'Bürger finanzieren Solaranlagen auf Schuldächern mit',
          explanation: 'Text 5 behandelt Bürgerbeteiligungen an Solaranlagen auf Schulen.',
        },
      ],
      distractors: [
        'Heizungen in öffentlichen Schulen werden komplett abgeschaltet',
        'Autofahrer erhalten ab sofort kostenlose Parkplätze im Zentrum',
        'Elektrogeräte müssen alle zwei Jahre neu gekauft werden',
        'Neue Autobahn durch den Stadtwald geplant',
        'Supermärkte verbieten den Verkauf von frischem Gemüse',
      ],
    },
    true
  ),
  makeLesen2(
    'B1',
    'b1-lesen2-extra-homeoffice',
    'Extraübung: Arbeiten im Homeoffice',
    'Wie hybride Arbeitsmodelle den Berufsalltag verändern',
    [
      'Noch vor wenigen Jahren war es in vielen deutschen Unternehmen kaum vorstellbar, dass Angestellte regelmäßig von zu Hause aus arbeiten. Wer seinen Beruf am Schreibtisch ausübte, fuhr jeden Morgen ins Büro und verbrachte dort acht Stunden unter den Augen der Teamleitung.',
      'Heute hat sich ein gemischtes Modell durchgesetzt, das oft als hybrides Arbeiten bezeichnet wird. Viele Firmen erlauben ihren Mitarbeiterinnen und Mitarbeitern, zwei bis drei Tage pro Woche im Homeoffice zu bleiben und an den übrigen Tagen vor Ort mit dem Team zusammenzukommen.',
      'Für Berufstätige mit langen Arbeitswegen bedeutet das eine enorme Entlastung. Wer täglich neunzig Minuten im Zug oder im Stau gespart hat, gewinnt plötzlich mehr Zeit für Familie, Sport oder gesunde Mahlzeiten. Gleichzeitig berichten Personalabteilungen, dass konzentrierte Schreibarbeit in einer ruhigen Wohnung oft schneller gelingt als im Großraumbüro.',
      'Dennoch bringt die Arbeit in den eigenen vier Wänden auch Herausforderungen mit sich. Fehlt ein separates Arbeitszimmer, verschwimmen die Grenzen zwischen Beruf und Freizeit schnell: Manche Beschäftigte checken noch spät abends geschäftliche Nachrichten auf dem Sofa, und junge Kolleginnen vermissen den schnellen Rat zwischendurch auf dem Flur.',
      'Erfahrene Führungskräfte empfehlen deshalb klare Regeln im Team: feste Kernzeiten für Videokonferenzen, regelmäßige gemeinsame Bürotage für kreative Besprechungen und das bewusste Ausschalten des Arbeitscomputers am Ende des Arbeitstages.',
    ],
    [
      {
        prompt: 'Was bedeutet „hybrides Arbeiten“ laut dem Text?',
        options: [
          'Man arbeitet ausschließlich von zu Hause aus.',
          'Man wechselt zwischen Tagen im Homeoffice und Tagen im Büro.',
          'Man arbeitet nur noch vier Stunden pro Tag.',
        ],
        correctIndex: 1,
        explanation: 'Hybrides Arbeiten verbindet zwei bis drei Tage Homeoffice mit Bürotagen.',
      },
      {
        prompt: 'Welchen Vorteil haben Pendler durch das Homeoffice?',
        options: [
          'Sie sparen Fahrtzeit und gewinnen mehr Zeit für Familie oder Sport.',
          'Sie bekommen automatisch ein höheres Gehalt.',
          'Sie müssen keinen Computer mehr benutzen.',
        ],
        correctIndex: 0,
        explanation: 'Durch eingesparte Fahrtzeit bleibt mehr Zeit für Familie, Sport und Essen.',
      },
      {
        prompt: 'Welches Problem entsteht manchmal ohne eigenes Arbeitszimmer?',
        options: [
          'Das Internet funktioniert zu Hause überhaupt nicht.',
          'Arbeit und Freizeit lassen sich schlechter voneinander trennen.',
          'Man darf keine Videokonferenzen mehr führen.',
        ],
        correctIndex: 1,
        explanation: 'Die Grenzen zwischen Beruf und Freizeit verschwimmen leicht.',
      },
      {
        prompt: 'Was vermissen besonders jüngere Kolleginnen im Homeoffice?',
        options: [
          'Das kostenlose Frühstück in der Firma',
          'Die lange Fahrt mit der U-Bahn',
          'Den spontanen Austausch und schnellen Rat auf dem Flur',
        ],
        correctIndex: 2,
        explanation: 'Sie vermissen den schnellen Rat zwischendurch im Büro.',
      },
      {
        prompt: 'Was empfehlen Führungskräfte für ein gutes Teamklima?',
        options: [
          'Gemeinsame Bürotage und klare Regeln für Erreichbarkeit',
          'Das komplette Verbot von Homeoffice',
          'Videokonferenzen auch am späten Abend',
        ],
        correctIndex: 0,
        explanation: 'Klare Kernzeiten, gemeinsame Bürotage und rechtzeitiges Abschalten helfen.',
      },
    ],
    true
  ),
  makeLesen3(
    'B1',
    'b1-lesen3-extra-ehrenamt',
    'Extraübung: Vereine & Nachbarschaftsangebote',
    [
      { key: 'A', headline: 'Lese-Paten für Grundschulen', body: 'Ehrenamtliche lesen ein- bis zweimal pro Woche vormittags mit Kindern. Geduld und Freude am Lesen gewünscht.' },
      { key: 'B', headline: 'Reparatur-Treff am Samstag', body: 'Techniker und Hobby-Bastler reparieren kostenlos Fahrräder und Kleingeräte. Jeden 1. Samstag 10–14 Uhr.' },
      { key: 'C', headline: 'Sprachcafé International', body: 'Offener Treff für Neuankömmlinge und Einheimische. Jeden Mittwoch 17–19 Uhr bei Tee und Gebäck.' },
      { key: 'D', headline: 'Stadtteilgarten Grünfläche', body: 'Gemeinsames Gärtnern für Jung und Alt auf eigenen Hochbeeten. Treffen samstags um 14 Uhr.' },
      { key: 'E', headline: 'Besuchsdienst für Senioren', body: 'Zeit schenken: Spaziergänge, Vorlesen oder Gespräche mit älteren Menschen im Viertel, ca. 2 Std./Woche.' },
      { key: 'F', headline: 'Hausaufgabenhilfe Jugendclub', body: 'Studierende helfen Jugendlichen bei Mathe, Deutsch und Englisch. Dienstags und donnerstags 15–17 Uhr.' },
      { key: 'G', headline: 'Tafel-Ausgabe Helfer gesucht', body: 'Lebensmittel sortieren und an bedürftige Familien ausgeben. Donnerstags 9–13 Uhr, Führerschein hilfreich.' },
      { key: 'H', headline: 'Chor für alle Stimmen', body: 'Ohne Vorsingen! Moderne Popsongs und Klassiker jeden Montag von 19:30 bis 21:00 Uhr in der Aula.' },
      { key: 'I', headline: 'Digital-Sprechstunde', body: 'Hilfe bei Smartphone, Online-Terminen und Formularen für alle Generationen. Freitags 14–16 Uhr.' },
      { key: 'J', headline: 'Naturschutzbund Vogelzählung', body: 'Gemeinsame Exkursionen in den Auenwald zur Beobachtung seltener Vogelarten am Sonntagmorgen.' },
      { key: 'K', headline: 'Kleidertausch-Börse', body: 'Gut erhaltene Kleidung abgeben und Neues mitnehmen. Nächster Termin: Samstag, 18. Mai im Bürgerhaus.' },
      { key: 'L', headline: 'Theatergruppe Lampenfieber', body: 'Laienschauspieler proben zweimal monatlich kleine Komödien. Neue Gesichter jederzeit willkommen.' },
    ],
    [
      { text: 'Sie singen sehr gern in einer Gruppe, haben aber Angst vor einem schwierigen Vorsingen.', correctAd: 'H', explanation: 'Anzeige H (Chor für alle Stimmen) probt montags ohne Vorsingen.' },
      { text: 'Sie möchten am Samstagnachmittag gemeinsam mit Nachbarn Gemüse im Viertel anpflanzen.', correctAd: 'D', explanation: 'Anzeige D ist der Stadtteilgarten mit Treffen samstags um 14 Uhr.' },
      { text: 'Ihr Großvater hat Probleme beim Ausfüllen digitaler Formulare auf seinem Tablet.', correctAd: 'I', explanation: 'Anzeige I bietet freitags eine Digital-Sprechstunde für Smartphone und Formulare.' },
      { text: 'Sie haben vormittags Zeit und möchten Grundschulkindern beim Lesenlernen helfen.', correctAd: 'A', explanation: 'Anzeige A sucht Lese-Paten für Grundschulen am Vormittag.' },
      { text: 'Sie möchten im Kleiderschrank Platz schaffen und gegen andere gebrauchte Sachen tauschen.', correctAd: 'K', explanation: 'Anzeige K lädt zur Kleidertausch-Börse im Bürgerhaus ein.' },
      { text: 'Sie möchten sich zweimal pro Woche zwei Stunden Zeit für Gespräche mit älteren Menschen nehmen.', correctAd: 'E', explanation: 'Anzeige E ist der Besuchsdienst für Senioren.' },
      { text: 'Ihr defekter Toaster funktioniert nicht mehr und Sie suchen kostenlose Hilfe zur Reparatur.', correctAd: 'B', explanation: 'Anzeige B repariert samstags kostenlos Kleingeräte.' },
      { text: 'Sie suchen eine bezahlte Vollzeitstelle als Softwareentwickler.', correctAd: 'X', explanation: 'Es werden nur ehrenamtliche und Nachbarschaftsangebote aufgeführt.' },
      { text: 'Sie sprechen noch nicht perfekt Deutsch und suchen mittwochs nette Gespräche bei Tee.', correctAd: 'C', explanation: 'Anzeige C (Sprachcafé) trifft sich mittwochs von 17 bis 19 Uhr.' },
      { text: 'Sie möchten einen professionellen Segelschein am Meer machen.', correctAd: 'X', explanation: 'Ein Segelkurs wird nicht angeboten.' },
    ],
    true
  ),
  makeSb1(
    'B1',
    'b1-sb1-extra-bewerbung',
    'Extraübung: Bewerbung um ein Praktikum',
    'Sehr geehrte Frau Sommer,',
    [
      'mit großem Interesse habe ich auf Ihrer Internetseite gelesen, {{1}} Sie ab September einen Praktikumsplatz im Bereich Kundenservice anbieten. Da ich zurzeit eine kaufmännische Weiterbildung absolviere, passt diese Stelle {{2}} zu meinen beruflichen Zielen.',
      'In meinem Heimatland habe ich bereits drei Jahre lang {{3}} einem mittelständischen Unternehmen gearbeitet und dort täglich telefonische Anfragen beantwortet. Dabei habe ich gelernt, auch in hektischen Situationen ruhig {{4}} freundlich zu bleiben.',
      'Seit einem Jahr lebe ich in Deutschland und besuche {{5}} einen Deutschkurs auf dem Niveau B1, den ich nächsten Monat abschließen werde. Ich arbeite sehr sorgfältig, lerne schnell {{6}} freue mich auf die Zusammenarbeit in einem offenen Team.',
      'Gern würde ich {{7}} einem persönlichen Gespräch mehr über die Aufgaben in Ihrer Abteilung erfahren. Im Anhang finden Sie meinen Lebenslauf {{8}} meine Zeugnisse. Über eine Einladung zum Vorstellungsgespräch würde ich {{9}} sehr freuen. Vielen Dank {{10}} Ihre Zeit!',
    ],
    'Mit freundlichen Grüßen\nHassan Youssef',
    [
      { number: 1, options: ['dass', 'weil', 'obwohl'], correctIndex: 0, explanation: 'Indirekte Aussage nach „gelesen“: „dass“.' },
      { number: 2, options: ['hervorragend', 'kaum', 'selten'], correctIndex: 0, explanation: 'Positive Verstärkung: „passt hervorragend“.' },
      { number: 3, options: ['in', 'auf', 'an'], correctIndex: 0, explanation: 'Arbeitsplatz: „in einem Unternehmen“.' },
      { number: 4, options: ['und', 'oder', 'sondern'], correctIndex: 0, explanation: 'Kombination zweier Eigenschaften: „ruhig und freundlich“.' },
      { number: 5, options: ['derzeit', 'damals', 'nie'], correctIndex: 0, explanation: 'Gegenwart: „besuche derzeit“.' },
      { number: 6, options: ['und', 'aber', 'denn'], correctIndex: 0, explanation: 'Aufzählung positiver Eigenschaften: „und“.' },
      { number: 7, options: ['in', 'mit', 'zu'], correctIndex: 0, explanation: '„in einem persönlichen Gespräch“.' },
      { number: 8, options: ['sowie', 'als', 'wie'], correctIndex: 0, explanation: 'Formelle Aufzählung: „meinen Lebenslauf sowie meine Zeugnisse“.' },
      { number: 9, options: ['mich', 'mir', 'sich'], correctIndex: 0, explanation: '„ich würde mich freuen“.' },
      { number: 10, options: ['für', 'über', 'auf'], correctIndex: 0, explanation: '„Vielen Dank für Ihre Zeit!“' },
    ],
    true
  ),
  makeSb2(
    'B1',
    'b1-sb2-extra-verkehr',
    'Extraübung: Öffentlicher Nahverkehr in der Großstadt',
    [
      'Wer in einer großen Stadt lebt, steht oft vor der {{1}}, ob er ein eigenes Auto braucht oder lieber Bus und Bahn nutzt. Angesichts hoher Parkgebühren und voller {{2}} entscheiden sich immer mehr Menschen für den öffentlichen Nahverkehr.',
      'Mit einer praktischen Monatskarte kann man rund um die {{3}} U-Bahn, S-Bahn und Straßenbahn fahren, ohne jedes Mal ein neues {{4}} zu lösen. Besonders auf dem täglichen Weg zur {{5}} spart man so Geld und Nerven, weil man während der Fahrt lesen oder Musik hören kann.',
      'Allerdings gibt es auch manchmal {{6}} über Verspätungen oder volle Wagen zu den Stoßzeiten am Morgen. Viele Fahrgäste wünschen sich daher pünktlichere {{7}} und mehr Sitzplätze.',
      'Moderne Verkehrsbetriebe reagieren auf diese {{8}} und informieren über eine {{9}} in Echtzeit über Baustellen oder kürzere Umsteigezeiten. So bleibt der Nahverkehr eine umweltfreundliche {{10}} zum eigenen Pkw.',
    ],
    [
      'Frage',
      'Straßen',
      'Uhr',
      'Ticket',
      'Arbeit',
      'Beschwerden',
      'Verbindungen',
      'Wünsche',
      'App',
      'Alternative',
      'Urlaub',
      'Kuchen',
      'Kühlschrank',
      'schlafen',
      'Wetter',
    ],
    {
      1: 'Frage',
      2: 'Straßen',
      3: 'Uhr',
      4: 'Ticket',
      5: 'Arbeit',
      6: 'Beschwerden',
      7: 'Verbindungen',
      8: 'Wünsche',
      9: 'App',
      10: 'Alternative',
    },
    {
      1: 'Wendung: „vor der Frage stehen“.',
      2: 'Autos stehen auf vollen „Straßen“.',
      3: 'Redewendung: „rund um die Uhr“.',
      4: 'Fahrkarte: „ein neues Ticket lösen“.',
      5: 'Tägliches Ziel morgens: „Weg zur Arbeit“.',
      6: 'Kritik von Fahrgästen: „Beschwerden“.',
      7: 'Zug-/Busanschlüsse: „pünktlichere Verbindungen“.',
      8: 'Reaktion auf Anliegen: „auf diese Wünsche“.',
      9: 'Digitales Hilfsmittel: „über eine App“.',
      10: 'Gleichwertige Möglichkeit: „umweltfreundliche Alternative“.',
    },
    true
  ),
  {
    id: 'b1-hoeren-extra-gesundheit',
    level: 'B1',
    category: 'hoeren',
    part: 2,
    isExtra: true,
    title: 'Extraübung Teil 2 · Gesunder Schlaf & Alltag',
    partLabel: 'Hören B1 · Extraübung · Teil 2',
    instructions:
      'Zusätzliche B1-Übung: Sie hören einen Radiobeitrag mit einer Schlafmedizinerin über besseren Schlaf im Alltag. Entscheiden Sie: Richtig oder Falsch?',
    transcript: [
      {
        speaker: 'Moderator',
        line: 'Frau Dr. Brandt, viele Berufstätige klagen darüber, dass sie abends schlecht einschlafen können. Woran liegt das meist?',
      },
      {
        speaker: 'Dr. Brandt',
        line: 'Ein Hauptgrund ist tatsächlich das helle Bildschirmlicht von Smartphones und Laptops bis kurz vor dem Schlafengehen. Unser Gehirn denkt dann, es sei noch Tag.',
      },
      {
        speaker: 'Moderator',
        line: 'Was empfehlen Sie stattdessen für die letzte Stunde vor dem Zubettgehen?',
      },
      {
        speaker: 'Dr. Brandt',
        line: 'Am besten legt man das Handy eine Stunde vorher weg, lüftet das Schlafzimmer zehn Minuten lang und liest ein paar Seiten in einem Buch oder hört ruhige Musik.',
      },
      {
        speaker: 'Moderator',
        line: 'Hilft Sport am späten Abend beim Einschlafen?',
      },
      {
        speaker: 'Dr. Brandt',
        line: 'Sehr intensives Training direkt um 22 Uhr macht eher wach. Ein gemütlicher Spaziergang oder leichte Bewegung am Nachmittag sind dagegen ideal für eine erholsame Nacht.',
      },
    ],
    statements: [
      {
        number: 1,
        text: 'Viele berufstätige Menschen haben abends Schwierigkeiten beim Einschlafen.',
        correct: 'richtig',
        explanation: 'Der Moderator erwähnt, dass viele Berufstätige darüber klagen.',
        segmentIndex: 0,
      },
      {
        number: 2,
        text: 'Helles Bildschirmlicht am Abend hilft dem Gehirn beim Einschlafen.',
        correct: 'falsch',
        explanation: 'Das Licht lässt das Gehirn denken, es sei noch Tag.',
        segmentIndex: 1,
      },
      {
        number: 3,
        text: 'Dr. Brandt rät, das Handy eine Stunde vor dem Schlafen wegzulegen.',
        correct: 'richtig',
        explanation: 'Sie empfiehlt, es eine Stunde vorher wegzulegen.',
        segmentIndex: 3,
      },
      {
        number: 4,
        text: 'Das Schlafzimmer sollte vor dem Schlafen völlig geschlossen bleiben.',
        correct: 'falsch',
        explanation: 'Sie empfiehlt, zehn Minuten lang zu lüften.',
        segmentIndex: 3,
      },
      {
        number: 5,
        text: 'Ruhige Musik oder ein Buch am Abend unterstützen die Entspannung.',
        correct: 'richtig',
        explanation: 'Beides nennt sie als gute Alternative zum Bildschirm.',
        segmentIndex: 3,
      },
      {
        number: 6,
        text: 'Intensiver Sport um 22 Uhr sorgt sofort für tiefen Schlaf.',
        correct: 'falsch',
        explanation: 'Sehr intensives Training spät abends macht eher wach.',
        segmentIndex: 5,
      },
      {
        number: 7,
        text: 'Bewegung am Nachmittag wirkt sich positiv auf die Nachtruhe aus.',
        correct: 'richtig',
        explanation: 'Leichte Bewegung am Nachmittag ist ideal.',
        segmentIndex: 5,
      },
      {
        number: 8,
        text: 'Ein gemütlicher Abendspaziergang kann beim Schlafen helfen.',
        correct: 'richtig',
        explanation: 'Dr. Brandt empfiehlt einen gemütlichen Spaziergang.',
        segmentIndex: 5,
      },
      {
        number: 9,
        text: 'Dr. Brandt arbeitet als Sporttrainerin in einem Fitnessstudio.',
        correct: 'falsch',
        explanation: 'Sie ist Schlafmedizinerin.',
        segmentIndex: 0,
      },
      {
        number: 10,
        text: 'Das Thema der Sendung sind Schlaftabletten aus der Apotheke.',
        correct: 'falsch',
        explanation: 'Es geht um einfache Alltagsgewohnheiten für besseren Schlaf.',
        segmentIndex: 3,
      },
    ],
  },
  {
    id: 'b1-schreiben-extra-beschwerde',
    level: 'B1',
    category: 'schreiben',
    isExtra: true,
    title: 'Extraübung: Defekte Bestellung reklamieren',
    taskType: 'Schreiben B1: Beschwerde-E-Mail',
    durationMinutes: 30,
    minWords: 120,
    flyerTitle: 'Aufgabe: Reklamation einer Kaffeemaschine',
    flyerParagraphs: [
      'Sie haben vor einer Woche im Internet eine neue Kaffeemaschine für 129 Euro bestellt. Gestern ist das Paket angekommen, aber die Glaskanne hat einen Riss und die Maschine schaltet sich nach zehn Sekunden wieder aus.',
    ],
    flyerContact: 'Empfänger: Elektro-Shop Direkt · kundenservice@elektro-direkt.de',
    promptIntro: 'Schreiben Sie eine höfliche, aber klare Beschwerde an den Kundenservice.',
    bulletInstruction: 'Gehen Sie auf alle vier Punkte ein:',
    bullets: [
      'Wann und was haben Sie bestellt (Bestellnummer nennen)?',
      'Welche zwei Schäden haben Sie nach dem Auspacken festgestellt?',
      'Was erwarten Sie vom Verkäufer (Umtausch oder Geld zurück)?',
      'Bis wann erwarten Sie eine Antwort?',
    ],
    closingReminder: 'Achten Sie auf Betreff, Anrede, Datum und Schlussformel (mind. 120 Wörter).',
    expectedKeywords: ['Kaffeemaschine', 'defekt', 'Umtausch', 'Bestellnummer', 'Grüße'],
    sampleLetter: `Datum: 18.05.2026
Betreff: Reklamation meiner Bestellung Nr. 48291 – Defekte Kaffeemaschine

Sehr geehrte Damen und Herren,

vor einer Woche habe ich in Ihrem Online-Shop unter der Bestellnummer 48291 eine neue Kaffeemaschine zum Preis von 129 Euro bestellt. Leider musste ich nach der Lieferung gestern zwei erhebliche Mängel feststellen.

Erstens hat die mitgelieferte Glaskanne bereits einen deutlichen Riss am Rand. Zweitens funktioniert das Gerät selbst nicht richtig, denn die Maschine schaltet sich nach etwa zehn Sekunden automatisch wieder aus.

Da ich eine einwandfreie Maschine bezahlt habe, bitte ich Sie um einen schnellen, kostenlosen Umtausch gegen ein neues Gerät oder um die vollständige Erstattung des Kaufpreises.

Bitte teilen Sie mir bis zum 25. Mai mit, wie wir die Rücksendung organisieren können.

Mit freundlichen Grüßen
Lukas Weber`,
  },
  {
    id: 'b1-sprechen-extra-umwelt',
    level: 'B1',
    category: 'sprechen',
    isExtra: true,
    title: 'Extraübung Sprechen B1 · Plastik vermeiden im Alltag',
    partLabel: 'Mündliche Prüfung B1 · Extraübung · 15 Min.',
    durationMinutes: 15,
    overview:
      'Üben Sie den B1-Kurzvortrag zu einem wichtigen Alltagsthema: Wie kann man beim Einkaufen Verpackungen sparen? Danach sprechen Sie mit Ihrem Partner über eigene Gewohnheiten.',
    tasks: [
      {
        heading: 'Kurze Präsentation (ca. 3 Min.)',
        description: 'Stellen Sie das Thema strukturiert vor: Situation heute, Vor-/Nachteile von Mehrweg und Ihre eigene Meinung.',
        prompts: ['Persönliche Erfahrung beim Einkaufen', 'Situation im Heimatland', 'Vor- und Nachteile von Stofftaschen und Pfandflaschen'],
      },
      {
        heading: 'Gemeinsam planen: Umwelttag im Kurs',
        description: 'Planen Sie mit Ihrem Partner eine kleine Sammelaktion oder einen Vortrag für Ihre Sprachschule.',
        prompts: ['Wann findet die Aktion statt?', 'Wer erstellt Plakate und wer kauft Getränke?'],
      },
    ],
    redemittel: [
      {
        category: 'Vortrag strukturieren',
        phrases: [
          'Ich möchte heute über das Thema „Plastik im Alltag vermeiden“ sprechen.',
          'Ein großer Vorteil von Mehrwegflaschen ist, dass ...',
          'Zusammenfassend lässt sich sagen, dass jeder einen kleinen Beitrag leisten kann.',
        ],
      },
    ],
  },
  {
    id: 'b1-schreiben-extra-wohnung',
    level: 'B1',
    category: 'schreiben',
    isExtra: true,
    title: 'Extraübung: Wohnungssuche — Anfrage an Vermieter',
    taskType: 'Schreiben B1: Halbformelle E-Mail',
    durationMinutes: 30,
    minWords: 120,
    flyerTitle: 'Aufgabe: Interesse an einer 2-Zimmer-Wohnung',
    flyerParagraphs: [
      'Sie haben in der Zeitung eine Anzeige für eine ruhige 2-Zimmer-Wohnung mit Balkon gefunden und möchten einen Besichtigungstermin vereinbaren.',
    ],
    flyerContact: 'Empfänger: Hausverwaltung Bergmann · vermietung@bergmann-immobilien.de',
    promptIntro: 'Schreiben Sie der Hausverwaltung eine freundliche Bewerbungs-E-Mail.',
    bulletInstruction: 'Gehen Sie auf alle vier Punkte ein:',
    bullets: [
      'Stellen Sie sich kurz vor (Beruf, Einkommen, Haushaltsgröße).',
      'Warum interessieren Sie sich genau für diese Wohnung?',
      'Ab wann könnten Sie einziehen?',
      'Bitten Sie um einen Besichtigungstermin.',
    ],
    closingReminder: 'Vergessen Sie Anrede, Datum, Betreff und Grußformel nicht (mind. 120 Wörter).',
    expectedKeywords: ['Wohnung', 'Besichtigungstermin', 'Beruf', 'einziehen', 'Grüße'],
    sampleLetter: `Datum: 20.05.2026
Betreff: Anfrage zur 2-Zimmer-Wohnung in der Parkstraße – Besichtigungstermin

Sehr geehrte Damen und Herren,

mit großem Interesse habe ich Ihre Wohnungsanzeige für die ruhige 2-Zimmer-Wohnung in der Parkstraße gelesen. Gern möchte ich mich Ihnen kurz als Interessent vorstellen.

Ich bin 31 Jahre alt, arbeite seit vier Jahren unbefristet als Mechatroniker bei der Firma Nordtechnik und wohne allein ohne Haustiere. Da mein Arbeitsplatz nur fünfzehn Minuten entfernt liegt und ich in meiner Freizeit gern auf dem Balkon lese, passt Ihre Wohnung ideal zu meinen Vorstellungen.

Ein Einzug wäre für mich flexibel ab dem 1. Juli möglich. Alle notwendigen Unterlagen wie Einkommensnachweise und Schufa-Auskunft bringe ich gern mit.

Wann könnte ich die Wohnung einmal besichtigen? Über einen Terminvorschlag am späten Nachmittag würde ich mich sehr freuen.

Mit freundlichen Grüßen
Samir Yildiz`,
  },
  {
    id: 'b1-sprechen-extra-wohnen',
    level: 'B1',
    category: 'sprechen',
    isExtra: true,
    title: 'Extraübung Sprechen B1 · Stadt oder Land?',
    partLabel: 'Mündliche Prüfung B1 · Extraübung · 15 Min.',
    durationMinutes: 15,
    overview:
      'Üben Sie den Meinungsaustausch zu einem klassischen TELC-B1-Thema: Wohnen in der Großstadt oder auf dem Land? Danach planen Sie gemeinsam ein Wochenende auf dem Bauernhof.',
    tasks: [
      {
        heading: 'Präsentation: Wohnen in der Stadt oder auf dem Land',
        description: 'Vergleichen Sie Verkehr, Mieten, Freizeitangebote und Ruhe.',
        prompts: ['Wo wohnen Sie lieber und warum?', 'Welche Vorteile hat das Leben auf dem Dorf?', 'Welche Nachteile gibt es in Großstädten?'],
      },
      {
        heading: 'Gemeinsam planen: Ausflug am Wochenende',
        description: 'Organisieren Sie mit Ihrem Partner eine Übernachtung außerhalb der Stadt.',
        prompts: ['Wie kommen wir dorthin?', 'Was nehmen wir mit und wer bucht die Zimmer?'],
      },
    ],
    redemittel: [
      {
        category: 'Vergleichen & abwägen',
        phrases: [
          'In der Stadt gibt es zwar bessere Busverbindungen, aber die Mieten sind viel höher.',
          'Auf dem Land ist es ruhiger, jedoch braucht man oft ein eigenes Auto.',
          'Ich würde mich freuen, wenn wir am Samstag früh abfahren könnten.',
        ],
      },
    ],
  },

  // ==========================================
  // B2 EXTRAÜBUNGEN
  // ==========================================
  makeLesen1(
    'B2',
    'b2-lesen1-extra-digitalisierung',
    'Extraübung: Digitalisierung im Alltag & Beruf',
    {
      texts: [
        {
          content:
            'In vielen mittelständischen Handwerksbetrieben verdrängen digitale Baupläne und mobile Zeiterfassungs-Apps allmählich den klassischen Papierordner auf der Baustelle. Während ältere Meister anfangs befürchteten, die neue Technik koste im Tagesgeschäft zu viel Einarbeitungszeit, zeigen Erfahrungsberichte das Gegenteil: Änderungen der Kundschaft lassen sich sofort vor Ort aktualisieren, sodass teure Rückfahrten zur Zentrale oder Missverständnisse über Maße kaum noch vorkommen.',
          correct: 'Handwerksbetriebe profitieren auf Baustellen von digitalen Plänen',
          explanation: 'Text 1 zeigt, wie digitale Baupläne und Apps Handwerkern Zeit und Wege sparen.',
        },
        {
          content:
            'Immer mehr Kommunen richten sogenannte Bürgerterminals in Einkaufspassagen oder Bibliotheken ein, über die Einwohner Anträge auf neue Ausweise, Wohnsitzummeldungen oder Führungszeugnisse rund um die Uhr digital einreichen können. Wer beim Ausfüllen der elektronischen Formulare unsicher ist, erhält montags bis freitags telefonische Unterstützung oder nutzt vor Ort ein geschultes Beratungsteam im Rathaus.',
          correct: 'Digitale Selbstbedienungsterminals erleichtern Behördengänge',
          explanation: 'Text 2 beschreibt kommunale Terminals für Behördenanträge.',
        },
        {
          content:
            'Künstliche Sprachübersetzer in Smartphones erleichtern Touristinnen sowie internationalen Fachkräften zwar den spontanen Alltag, ersetzen im Krankenhaus oder vor Gericht jedoch keine qualifizierten Dolmetscher. Mediziner weisen darauf hin, dass automatisierte Programme bei feinen Nuancen, seltenen Dialekten oder juristischen Fachbegriffen weiterhin folgenschwere Fehlinterpretationen erzeugen können.',
          correct: 'Übersetzungs-Apps stoßen in sensiblen Berufsfeldern an Grenzen',
          explanation: 'Text 3 warnt vor den Risiken von Übersetzungs-Apps in Medizin und Justiz.',
        },
        {
          content:
            'Um junge Talente für technische Ausbildungsberufe zu begeistern, laden Berufsschulen neuerdings regionale Betriebe zu virtuellen Werkstattrundgängen ein. Schülerinnen und Schüler setzen im Klassenzimmer einfache Datenbrillen auf und verfolgen aus sicherer Perspektive, wie Industriemechanikerinnen große Fräsmaschinen einrichten oder Roboterarme programmieren, bevor sie sich für ein Betriebspraktikum bewerben.',
          correct: 'Virtuelle Einblicke wecken Interesse an technischen Berufen',
          explanation: 'Text 4 stellt virtuelle Werkstattrundgänge für Jugendliche vor.',
        },
        {
          content:
            'Nach einer Welle veralteter Passwörter in Unternehmen setzen IT-Sicherheitsabteilungen vermehrt auf passwortlose Anmeldeverfahren per Fingerabdruck oder physischem Sicherheitsschlüssel. Mitarbeitende müssen sich keine komplizierten Zeichenfolgen mehr merken, während die Gefahr erfolgreicher Phishing-Angriffe auf interne Firmendaten nach internen Messungen drastisch zurückgeht.',
          correct: 'Neue Anmeldemethoden ersetzen unsichere Passwortlisten',
          explanation: 'Text 5 erläutert Vorteile passwortloser Sicherheitsverfahren in Firmen.',
        },
      ],
      distractors: [
        'Alle deutschen Rathäuser schließen ihren Publikumsverkehr komplett',
        'Handwerker dürfen ab sofort keine Smartphones mehr nutzen',
        'Fremdsprachenunterricht wird an Berufsschulen abgeschafft',
        'Datenbrillen verursachen bei allen Jugendlichen sofortige Ablehnung',
        'Bürgerämter verlangen doppelte Gebühren für Online-Anträge',
      ],
    },
    true
  ),
  makeLesen2(
    'B2',
    'b2-lesen2-extra-arbeitszeit',
    'Extraübung: Die Vier-Tage-Woche in der Praxis',
    'Erfahrungen deutscher Unternehmen mit verkürzter Wochenarbeitszeit',
    [
      'In zahlreichen Branchen diskutieren Arbeitgeberverbände und Gewerkschaften derzeit intensiv darüber, ob eine Vier-Tage-Woche bei vollem Lohnausgleich wirtschaftlich tragfähig sein kann. Während Kritiker angesichts des spürbaren Fachkräftemangels vor sinkenden Produktionszahlen warnen, verweisen Befürworter auf internationale Pilotprojekte aus Großbritannien und Island mit bemerkenswert stabiler Leistungsbilanz.',
      'Seit knapp einem Jahr erproben nun auch mehrere Dutzend mittelständische Betriebe in Deutschland das Modell unter wissenschaftlicher Begleitung. Auffällig ist, dass die erfolgreiche Umsetzung kaum allein durch einfaches Streichen eines Arbeitstages gelingt. Vielmehr müssen zuvor Arbeitsabläufe gründlich durchleuchtet, überflüssige Routinebesprechungen verkürzt und interne Abstimmungswege deutlich verschlankt werden.',
      'In einer Dortmunder Softwareagentur einigte sich das zwanzigköpfige Team darauf, tägliche Fokuszeiten ohne störende Chatnachrichten einzuführen. Besprechungen wurden konsequent auf maximal fünfundzwanzig Minuten begrenzt und ausschließlich mit klarer Tagesordnung angesetzt. Nach neun Monaten zeigte sich, dass Kundenaufträge genauso pünktlich abgeschlossen wurden wie zuvor in fünf Arbeitstagen.',
      'Noch deutlicher profitierten Betriebe aus dem Handwerk und der Gastronomie bei der Personalsuche. Ein mittelständischer Elektrobetrieb in Baden-Württemberg erhielt nach der Umstellung auf eine 36-Stunden-Woche von Montag bis Donnerstag innerhalb weniger Wochen so viele qualifizierte Bewerbungen wie zuvor im gesamten Vorjahr zusammen, während sich die krankheitsbedingten Ausfalltage spürbar verringerten.',
      'Allerdings zeigen die Zwischenberichte der Arbeitsforscher auch klare Grenzen des Konzepts. In Bereichen mit durchgehender Präsenzpflicht wie der stationären Pflege, in Kindertagesstätten oder im Schichtbetrieb industrieller Anlagen lässt sich die Arbeitszeit nicht einfach durch straffere Organisation verdichten. Dort erfordert ein zusätzlicher freier Tag zwingend mehr Personal oder höhere Dienstleistungsgebühren.',
      'Arbeitsökonominnen ziehen daher ein differenziertes Fazit: Die Vier-Tage-Woche eignet sich nicht als starres Einheitsrezept für jede Branche, zwingt Unternehmen aber zu einer dringend überfälligen Modernisierung ihrer Arbeitskultur. Wo Führungskräfte Vertrauen schenken und Leerlauf abbauen, gewinnen sowohl Beschäftigte an Lebensqualität als auch Betriebe an Wettbewerbsfähigkeit.',
    ],
    [
      {
        prompt: 'Was war in den Pilotbetrieben eine wichtige Voraussetzung für den Erfolg der Vier-Tage-Woche?',
        options: [
          'Die Mitarbeiter verzichteten auf zwanzig Prozent ihres Gehalts.',
          'Arbeitsabläufe wurden vereinfacht und lange Besprechungen gekürzt.',
          'Kundenaufträge durften deutlich später erledigt werden.',
        ],
        correctIndex: 1,
        explanation: 'Abläufe mussten verschlankt und überflüssige Routinebesprechungen gekürzt werden.',
      },
      {
        prompt: 'Welche Maßnahme führte die Dortmunder Softwareagentur ein?',
        options: [
          'Ruhige Fokuszeiten ohne störende Chatnachrichten',
          'Die komplette Abschaffung aller Kundenaufträge',
          'Längere Besprechungen am Freitagvormittag',
        ],
        correctIndex: 0,
        explanation: 'Das Team führte tägliche Fokuszeiten ohne Chatnachrichten ein.',
      },
      {
        prompt: 'Welchen Vorteil erlebte der Elektrobetrieb in Baden-Württemberg?',
        options: [
          'Er musste weniger Steuern an die Stadt zahlen.',
          'Er bekam deutlich mehr Bewerbungen und hatte weniger Krankheitstage.',
          'Er konnte alle Baustellen ins Ausland verlagern.',
        ],
        correctIndex: 1,
        explanation: 'Die Bewerbungszahlen stiegen stark, und krankheitsbedingte Ausfälle sanken.',
      },
      {
        prompt: 'Wo stößt die Vier-Tage-Woche laut den Forschern an Grenzen?',
        options: [
          'In kleinen Softwareagenturen',
          'In Bereichen mit durchgehender Präsenzpflicht wie Pflege oder Kitas',
          'Bei Mitarbeitenden mit langem Arbeitsweg',
        ],
        correctIndex: 1,
        explanation: 'In Pflege, Kitas und Schichtbetrieben lässt sich Arbeit nicht einfach verdichten.',
      },
      {
        prompt: 'Wie lautet das Fazit der Arbeitsökonominnen am Textende?',
        options: [
          'Jedes Unternehmen sollte sofort die Vier-Tage-Woche gesetzlich einführen.',
          'Das Modell taugt nicht für jede Branche, fördert aber eine moderne Arbeitskultur.',
          'Die alte Fünf-Tage-Woche bietet immer höhere Lebensqualität.',
        ],
        correctIndex: 1,
        explanation: 'Es ist kein starres Einheitsrezept, regt aber zu einer moderneren Arbeitskultur an.',
      },
    ],
    true
  ),
  makeLesen3(
    'B2',
    'b2-lesen3-extra-weiterbildung',
    'Extraübung: Berufliche Weiterbildung & Stipendien',
    [
      { key: 'A', headline: 'IHK-Lehrgang Projektmanagement', body: 'Berufsbegleitender Zertifikatskurs samstags von 9–15 Uhr über vier Monate. Praxisnahe Methoden, Kosten 1.250 Euro (Bildungsprämie anrechenbar).' },
      { key: 'B', headline: 'Deutsch für Pflegekräfte (B2/C1)', body: 'Intensivtraining medizinische Fachsprache, Pflegeberichte und Patientengespräche. Abends 18:00–20:30 Uhr, anerkannt für Berufsanerkennung.' },
      { key: 'C', headline: 'Stipendium „Aufstieg durch Praxis“', body: 'Monatliche finanzielle Förderung bis 900 Euro für Gesellinnen und Meister mit mindestens zwei Jahren Berufserfahrung vor einem Studium.' },
      { key: 'D', headline: 'Online-Akademie Datenanalyse', body: 'Flexibles Selbstlernprogramm in Python und Excel-Dashboards mit wöchentlichen Live-Sprechstunden am Mittwochabend.' },
      { key: 'E', headline: 'Rhetorik & Verhandlungssicherheit', body: 'Zweitägiges Präsenzseminar am Wochenende für Führungskräfte und Projektleiter: souverän präsentieren vor kritischem Publikum.' },
      { key: 'F', headline: 'Bildungsurlaub Nachhaltigkeit', body: 'Fünftägige anerkannte Vollzeitwoche im Tagungshaus am See zum Thema Kreislaufwirtschaft und betriebliches Umweltmanagement.' },
      { key: 'G', headline: 'Ausbildungskurs Ausbildereignung', body: 'Vorbereitung auf die Ausbilderprüfung (AEVO) in nur zwei Wochen Vollzeit oder berufsbegleitend online.' },
      { key: 'H', headline: 'Existenzgründung Kompakt', body: 'Kostenlose Erstberatung der Wirtschaftsförderung zu Businessplan, Rechtsformen und Förderkrediten jeden Dienstagvormittag.' },
      { key: 'I', headline: 'Englisch Business Communication', body: 'Kleine Konversationsgruppen (max. 6 Personen) für internationale Telefonate und Verträge. Einstufungstest vor Kursbeginn.' },
      { key: 'J', headline: 'Arbeitsrecht für Betriebsräte', body: 'Dreitägiges Fachseminar zu Mitbestimmung, Arbeitszeitmodellen und Kündigungsschutz inklusive aktueller Urteile.' },
      { key: 'K', headline: 'Moderation digitaler Workshops', body: 'Methodenkoffer für interaktive Online-Meetings, digitale Whiteboards und produktive Gruppenarbeit im Homeoffice.' },
      { key: 'L', headline: 'Bewerbungs-Coaching 50+', body: 'Individuelle Einzelberatung zur beruflichen Neuorientierung für erfahrene Fachkräfte ab fünfzig Jahren.' },
    ],
    [
      { text: 'Sie arbeiten als Krankenpflegerin und möchten lernen, medizinische Pflegeberichte auf B2/C1-Niveau sicher zu formulieren.', correctAd: 'B', explanation: 'Anzeige B trainiert medizinische Fachsprache und Pflegeberichte.' },
      { text: 'Sie möchten sich selbstständig machen und suchen eine kostenlose Beratung zum Businessplan.', correctAd: 'H', explanation: 'Anzeige H bietet kostenlose Erstberatung zur Existenzgründung.' },
      { text: 'Sie haben nach Ihrer handwerklichen Ausbildung drei Jahre gearbeitet und suchen Geld für ein Studium.', correctAd: 'C', explanation: 'Anzeige C vergibt Stipendien für Berufserfahrene vor einem Studium.' },
      { text: 'Sie leiten oft digitale Team-Meetings und möchten Methoden für interaktive Online-Workshops erlernen.', correctAd: 'K', explanation: 'Anzeige K vermittelt die Moderation digitaler Workshops.' },
      { text: 'Sie arbeiten vollzeit und suchen eine samstags stattfindende Weiterbildung mit Zertifikat im Projektmanagement.', correctAd: 'A', explanation: 'Anzeige A läuft berufsbegleitend samstags.' },
      { text: 'Sie möchten Ihren gesetzlichen Bildungsurlaub für ein fünftägiges Seminar zum Umweltmanagement nutzen.', correctAd: 'F', explanation: 'Anzeige F ist ein fünftägiger anerkannter Bildungsurlaub.' },
      { text: 'Sie möchten am Wochenende üben, vor größeren Gruppen sicherer und überzeugender zu sprechen.', correctAd: 'E', explanation: 'Anzeige E ist ein Wochenendseminar für Rhetorik und Präsentation.' },
      { text: 'Sie suchen eine mehrjährige Ausbildung zur Pilotin bei einer Fluggesellschaft.', correctAd: 'X', explanation: 'Es gibt kein Angebot für eine Pilotenausbildung.' },
      { text: 'Sie sind 54 Jahre alt und wünschen sich eine persönliche Einzelberatung für einen beruflichen Neustart.', correctAd: 'L', explanation: 'Anzeige L bietet individuelles Bewerbungs-Coaching ab 50 Jahren.' },
      { text: 'Sie suchen einen kostenlosen Intensivkurs für chinesische Kalligrafie.', correctAd: 'X', explanation: 'Kalligrafiekurse sind nicht in den Anzeigen enthalten.' },
    ],
    true
  ),
  makeSb1(
    'B2',
    'b2-sb1-extra-reklamation',
    'Extraübung: Reklamation eines Hotelaufenthalts',
    'Sehr geehrte Damen und Herren,',
    [
      'vom 4. bis 7. Mai habe ich in Ihrem Haus ein Doppelzimmer mit Meerblick gebucht und mich sehr auf ein paar erholsame Tage gefreut. Leider entsprach der Aufenthalt {{1}} keiner Weise den Beschreibungen auf Ihrer Internetseite.',
      'Bereits bei unserer Ankunft mussten wir feststellen, {{2}} der Aufzug außer Betrieb war und wir unser schweres Gepäck selbst in den vierten Stock tragen mussten. Zudem funktionierte die Heizung im Badezimmer nicht, {{3}} es nachts sehr kühl wurde.',
      'Obwohl wir den Schaden umgehend an der Rezeption gemeldet haben, wurde uns weder ein anderes Zimmer angeboten {{4}} ein Techniker geschickt. Außerdem begann jeden Morgen um sieben Uhr direkt vor unserem Fenster eine laute Baustelle, {{5}} an Ausschlafen überhaupt nicht zu denken war.',
      'Da wir den vollen Zimmerpreis von 480 Euro im Voraus bezahlt haben, halte ich eine nachträgliche Preisminderung von dreißig Prozent {{6}} angemessen. Bitte überweisen Sie den entsprechenden Betrag {{7}} 14 Tagen auf mein unten genanntes Konto. Sollte ich bis Ende des Monats keine Antwort {{8}}, sehe ich mich gezwungen, {{9}} Verbraucherschutz einzuschalten. Vielen Dank {{10}} Voraus für Ihr Verständnis.',
    ],
    'Mit freundlichen Grüßen\nTobias Hartmann',
    [
      { number: 1, options: ['in', 'auf', 'mit'], correctIndex: 0, explanation: 'Feste Wendung: „in keiner Weise“.' },
      { number: 2, options: ['dass', 'weil', 'obwohl'], correctIndex: 0, explanation: 'Objektsatz nach „feststellen“: „dass“.' },
      { number: 3, options: ['sodass', 'damit', 'obwohl'], correctIndex: 0, explanation: 'Konsekutiver Nebensatz (Folge): „sodass“.' },
      { number: 4, options: ['noch', 'oder', 'und'], correctIndex: 0, explanation: 'Zweiteilige Verneinung: „weder ... noch“.' },
      { number: 5, options: ['weshalb', 'obwohl', 'falls'], correctIndex: 0, explanation: 'Folge im Relativanschluss: „weshalb“.' },
      { number: 6, options: ['für', 'als', 'zu'], correctIndex: 0, explanation: '„etwas für angemessen halten“.' },
      { number: 7, options: ['innerhalb von', 'seit', 'gegenüber'], correctIndex: 0, explanation: 'Fristangabe: „innerhalb von 14 Tagen“.' },
      { number: 8, options: ['erhalten', 'bekomme', 'geschickt'], correctIndex: 0, explanation: 'Infinitiv nach „sollte“: „erhalten“.' },
      { number: 9, options: ['den', 'dem', 'der'], correctIndex: 0, explanation: 'Akkusativ maskulin („der Verbraucherschutz“): „den“.' },
      { number: 10, options: ['im', 'am', 'zum'], correctIndex: 0, explanation: 'Feste Formel: „im Voraus“.' },
    ],
    true
  ),
  makeSb2(
    'B2',
    'b2-sb2-extra-klimawandel',
    'Extraübung: Stadtgrün gegen Sommerhitze',
    [
      'In dicht bebauten Großstädten steigen die Temperaturen im Hochsommer spürbar stärker an als im umliegenden Land. Dunkler Asphalt und breite Betonflächen speichern die {{1}} den ganzen Tag über und geben sie selbst in den Abendstunden kaum wieder ab.',
      'Stadtplaner setzen deshalb verstärkt auf sogenannte Schwammstädte, die {{2}} speichern und zugleich Schatten spenden. Alte Straßenbäume, begrünte Fassaden und schattige {{3}} können die gefühlte Temperatur an heißen Tagen um mehrere Grad senken.',
      'Ein erfolgreiches {{4}} beginnt häufig mit kleinen Veränderungen auf ungenutzten Parkplätzen. Wo früher Blech in der Sonne stand, entstehen schattige Treffpunkte mit Trinkbrunnen und {{5}} für die Nachbarschaft.',
      'Dennoch erfordert der Umbau eine enge {{6}} zwischen Umweltämtern, Verkehrsplanern und Anwohnern, damit Lieferzonen und {{7}} weiterhin erreichbar bleiben. Gut gepflegte Grünflächen verbessern nicht nur das {{8}}, sondern steigern langfristig auch die {{9}} und fördern das soziale {{10}} im Viertel.',
    ],
    [
      'Sonnenwärme',
      'Regenwasser',
      'Innenhöfe',
      'Konzept',
      'Sitzbänken',
      'Zusammenarbeit',
      'Rettungswege',
      'Stadtklima',
      'Lebensqualität',
      'Miteinander',
      'Autobahn',
      'Wintermantel',
      'Rechnung',
      'Kühlschrank',
      'Flugticket',
    ],
    {
      1: 'Sonnenwärme',
      2: 'Regenwasser',
      3: 'Innenhöfe',
      4: 'Konzept',
      5: 'Sitzbänken',
      6: 'Zusammenarbeit',
      7: 'Rettungswege',
      8: 'Stadtklima',
      9: 'Lebensqualität',
      10: 'Miteinander',
    },
    {
      1: 'Was Asphalt im Sommer speichert: „Sonnenwärme“.',
      2: 'Schwammstädte speichern „Regenwasser“.',
      3: 'Begrünte Orte neben Straßen und Fassaden: „Innenhöfe“.',
      4: 'Stadtplanerischer Plan: „Konzept“.',
      5: 'Treffpunkte zum Verweilen mit „Sitzbänken“.',
      6: 'Kooperation zwischen Ämtern: „Zusammenarbeit“.',
      7: 'Wichtige Zufahrten für Feuerwehr etc.: „Rettungswege“.',
      8: 'Klima in Städten: „Stadtklima“.',
      9: 'Wohlbefinden in der Stadt: „Lebensqualität“.',
      10: 'Sozialer Zusammenhalt: „soziales Miteinander“.',
    },
    true
  ),
  {
    id: 'b2-hoeren-extra-interview',
    level: 'B2',
    category: 'hoeren',
    part: 2,
    isExtra: true,
    title: 'Extraübung Teil 2 · Karrierewechsel mit 40',
    partLabel: 'Hören B2 · Extraübung · Teil 2',
    instructions:
      'Zusätzliche B2-Übung: Sie hören ein Radiointerview mit Katharina Berg über ihren beruflichen Neustart mit vierzig Jahren. Entscheiden Sie: Richtig oder Falsch?',
    transcript: [
      {
        speaker: 'Moderator',
        line: 'Frau Berg, Sie haben fast fünfzehn Jahre lang in einer Bank gearbeitet und sich dann mit vierzig Jahren entschieden, noch einmal ganz neu als Tischlerin anzufangen. Wie kam es dazu?',
      },
      {
        speaker: 'Katharina Berg',
        line: 'Die Arbeit in der Bank war zwar gut bezahlt und sicher, aber irgendwann merkte ich, dass mir die ständige Arbeit am Bildschirm keine echte Freude mehr bereitete. In meiner Freizeit baute ich bereits kleine Regale und Tische aus Holz.',
      },
      {
        speaker: 'Moderator',
        line: 'War eine neue Ausbildung finanziell nicht ein großes Risiko?',
      },
      {
        speaker: 'Katharina Berg',
        line: 'Natürlich musste ich meine Ausgaben stark einschränken und zwei Jahre lang von meinen Ersparnissen leben. Aber dank einer staatlichen Förderung für Umschulungen und einem kleinen Nebenjob ließ sich die Zeit gut überbrücken.',
      },
      {
        speaker: 'Moderator',
        line: 'Wie reagierten die jüngeren Auszubildenden in Ihrer Berufsschulklasse?',
      },
      {
        speaker: 'Katharina Berg',
        line: 'Anfangs waren alle überrascht, doch wir haben schnell als Team harmoniert. Heute leite ich meine eigene kleine Werkstatt für Maßmöbel und habe diesen mutigen Schritt noch keine Sekunde bereut.',
      },
    ],
    statements: [
      {
        number: 1,
        text: 'Katharina Berg arbeitete zuvor über zehn Jahre lang bei einer Bank.',
        correct: 'richtig',
        explanation: 'Sie arbeitete fast fünfzehn Jahre in einer Bank.',
        segmentIndex: 0,
      },
      {
        number: 2,
        text: 'Sie hat ihren alten Job verlassen, weil sie dort zu wenig Geld verdiente.',
        correct: 'falsch',
        explanation: 'Die Arbeit war gut bezahlt, machte ihr aber am Bildschirm keine Freude mehr.',
        segmentIndex: 1,
      },
      {
        number: 3,
        text: 'Schon vor der Umschulung baute sie in ihrer Freizeit Möbel aus Holz.',
        correct: 'richtig',
        explanation: 'Sie baute bereits Regale und Tische in ihrer Freizeit.',
        segmentIndex: 1,
      },
      {
        number: 4,
        text: 'Während der Umschulung konnte sie weiter genau so viel Geld ausgeben wie früher.',
        correct: 'falsch',
        explanation: 'Sie musste ihre Ausgaben stark einschränken.',
        segmentIndex: 3,
      },
      {
        number: 5,
        text: 'Sie erhielt während der Umorientierung eine staatliche Förderung.',
        correct: 'richtig',
        explanation: 'Sie erwähnt eine staatliche Förderung für Umschulungen.',
        segmentIndex: 3,
      },
      {
        number: 6,
        text: 'In der Berufsschule gab es große Konflikte mit den jüngeren Mitschülern.',
        correct: 'falsch',
        explanation: 'Nach kurzer Überraschung harmonierten alle schnell als Team.',
        segmentIndex: 5,
      },
      {
        number: 7,
        text: 'Katharina Berg arbeitet heute wieder als Angestellte in einem Büro.',
        correct: 'falsch',
        explanation: 'Sie leitet heute ihre eigene kleine Werkstatt für Maßmöbel.',
        segmentIndex: 5,
      },
      {
        number: 8,
        text: 'Sie ist mit ihrer Entscheidung zum Berufswechsel sehr zufrieden.',
        correct: 'richtig',
        explanation: 'Sie hat den Schritt noch keine Sekunde bereut.',
        segmentIndex: 5,
      },
      {
        number: 9,
        text: 'Die Umschulung dauerte insgesamt sechs Jahre.',
        correct: 'falsch',
        explanation: 'Sie überbrückte zwei Jahre mit Ersparnissen und Förderung.',
        segmentIndex: 3,
      },
      {
        number: 10,
        text: 'Nebenbei verdiente sie etwas Geld durch einen kleinen Nebenjob.',
        correct: 'richtig',
        explanation: 'Sie nutzte Ersparnisse, Förderung und einen kleinen Nebenjob.',
        segmentIndex: 3,
      },
    ],
  },
  {
    id: 'b2-schreiben-extra-fitness',
    level: 'B2',
    category: 'schreiben',
    isExtra: true,
    title: 'Extraübung: Beschwerde & Kündigung Fitnessstudio',
    taskType: 'Schreiben B2: Formeller Beschwerdebrief',
    durationMinutes: 30,
    minWords: 150,
    flyerTitle: 'Aufgabe: Mängel im Sportclub „VitaFit“',
    flyerParagraphs: [
      'Sie zahlen monatlich 59 Euro Mitgliedsbeitrag im Sportclub VitaFit. Seit vier Wochen sind jedoch die Umkleideräume wegen eines Wasserschadens gesperrt, die Hälfte der Laufbänder ist defekt und der versprochene Saunaabend fällt ohne Ankündigung aus.',
    ],
    flyerContact: 'Empfänger: Sportclub VitaFit GmbH · Geschäftsführung · service@vitafit-beispiel.de',
    promptIntro: 'Schreiben Sie eine formelle Beschwerde an die Geschäftsführung.',
    bulletInstruction: 'Gehen Sie auf alle vier Punkte ein:',
    bullets: [
      'Schildern Sie die konkreten Mängel der letzten Wochen.',
      'Erklären Sie, warum Sie mit dem Service nicht mehr einverstanden sind.',
      'Fordern Sie eine anteilige Beitragsrückerstattung oder eine Sonderkündigung.',
      'Setzen Sie eine klare Frist für eine schriftliche Rückmeldung.',
    ],
    closingReminder: 'Achten Sie auf vollständigen Briefkopf, Datum, Betreff, Anrede und Schlussformel (mind. 150 Wörter).',
    expectedKeywords: ['Mitgliedsbeitrag', 'Mängel', 'Erstattung', 'Kündigung', 'Frist'],
    sampleLetter: `Elena Novak
Birkenweg 18
50674 Köln

Sportclub VitaFit GmbH
Geschäftsführung
Neumarkt 22
50667 Köln

21.05.2026

Betreff: Beschwerde über erhebliche Mängel und Forderung nach Beitragserstattung (Mitgliedsnr. 77412)

Sehr geehrte Damen und Herren,

seit über zwei Jahren bin ich zahlendes Mitglied in Ihrem Sportclub VitaFit und entrichte monatlich einen Beitrag von 59 Euro. Leider muss ich mich heute über die unhaltbaren Zustände in Ihrem Studio während der vergangenen vier Wochen beschweren.

Seit fast einem Monat sind die gesamten Umkleideräume aufgrund eines Wasserschadens gesperrt, sodass nach dem Training weder geduscht noch sich ordentlich umgezogen werden kann. Darüber hinaus sind mehrere Laufbänder dauerhaft außer Betrieb, und der vertraglich zugesicherte Saunaabend fiel mehrfach ohne jede Vorankündigung aus. Auf meine mündliche Nachfrage am Empfang erhielt ich bedauerlicherweise weder eine konkrete Entschuldigung noch ein Datum für die Behebung der Schäden.

Da die Hauptleistungen Ihres Studios derzeit nur sehr eingeschränkt nutzbar sind, halte ich den vollen Mitgliedsbeitrag für nicht gerechtfertigt. Ich fordere daher eine anteilige Erstattung von mindestens fünfzig Prozent für den laufenden Monat oder alternativ die Anerkennung einer fristlosen Sonderkündigung zum Monatsende.

Bitte bestätigen Sie mir Ihren Vorschlag schriftlich bis zum 31. Mai 2026.

Mit freundlichen Grüßen
Elena Novak`,
  },
  {
    id: 'b2-sprechen-extra-ki',
    level: 'B2',
    category: 'sprechen',
    isExtra: true,
    title: 'Extraübung Sprechen B2 · Künstliche Intelligenz im Beruf',
    partLabel: 'Mündliche Prüfung B2 · Extraübung · 15 Min.',
    durationMinutes: 15,
    overview:
      'Trainieren Sie alle drei Teile der mündlichen B2-Prüfung anhand eines aktuellen Berufsthemas: KI-Werkzeuge im Arbeitsalltag diskutieren und eine gemeinsame Betriebsvereinbarung planen.',
    tasks: [
      {
        heading: 'Teil 1 & 2: Kurzpräsentation & Diskussion',
        description: 'Stellen Sie Chancen und Risiken von KI-Assistenten am Arbeitsplatz ausgewogen dar und reagieren Sie auf Gegenargumente.',
        prompts: ['Zeitersparnis bei Routineaufgaben', 'Qualitätskontrolle und Datenschutz', 'Welche Kompetenzen bleiben unverzichtbar?'],
      },
      {
        heading: 'Teil 3: Gemeinsam eine Team-Schulung planen',
        description: 'Planen Sie mit Ihrem Prüfungspartner einen halbtägigen Workshop für Ihre Kolleginnen und Kollegen.',
        prompts: ['Wann und wo findet der Workshop statt?', 'Welche Themen und praktischen Übungen gehören ins Programm?'],
      },
    ],
    redemittel: [
      {
        category: 'Differenziert argumentieren',
        phrases: [
          'Einerseits entlasten digitale Werkzeuge das Team erheblich, andererseits darf man den Datenschutz nicht vernachlässigen.',
          'Ich stimme Ihnen in diesem Punkt grundsätzlich zu, möchte aber ergänzen, dass ...',
          'Wie wäre es, wenn wir den Workshop in zwei praktische Module aufteilen?',
        ],
      },
    ],
  },

  // ==========================================
  // C1 EXTRAÜBUNGEN
  // ==========================================
  makeLesen1(
    'C1',
    'c1-lesen1-extra-bildung',
    'Extraübung: Hochschulreform & lebenslanges Lernen',
    {
      texts: [
        {
          content:
            'Immer mehr Universitäten öffnen ihre Masterstudiengänge über modulare Micro-Credentials für Berufstätige mit mehrjähriger Praxiserfahrung. Anstatt sich sofort für ein mehrjähriges Vollzeitstudium einzuschreiben, belegen Fachkräfte kompakte Zertifikatsmodule zu Datenethik, Energierecht oder klinischer Diagnostik, deren Leistungspunkte später flexibel auf einen regulären akademischen Abschluss angerechnet werden können.',
          correct: 'Modulare Hochschulzertifikate erleichtern berufsbegleitende Weiterbildung',
          explanation: 'Text 1 erläutert das Modell modularer Micro-Credentials an Hochschulen.',
        },
        {
          content:
            'In vielen geisteswissenschaftlichen Seminaren ersetzen forschungsnahe Projektarbeiten zunehmend klassische Auswendiglern-Klausuren am Semesterende. Studierende analysieren originale Archivbestände, führen strukturierte Experteninterviews oder entwickeln digitale Editionen, wodurch methodische Urteilskraft und wissenschaftliches Schreiben wesentlich nachhaltiger trainiert werden als durch bloße Reproduktion von Vorlesungsfolien.',
          correct: 'Praxisnahe Forschungsprojekte verdrängen reine Auswendiglern-Klausuren',
          explanation: 'Text 2 beschreibt den Wandel universitärer Prüfungsformate.',
        },
        {
          content:
            'Bildungsökonominnen warnen seit Langem davor, dass soziale Herkunft in vielen europäischen Schulsystemen weiterhin überproportional stark über den späteren Hochschulzugang entscheidet. Besonders gezielte Stipendienprogramme, die bereits in der Oberstufe fachliche Mentorinnen vermitteln und Studienkosten transparent erklären, bauen psychologische Schwellenängste bei Jugendlichen aus Nichtakademiker-Haushalten messbar ab.',
          correct: 'Frühes Mentoring baut soziale Hürden vor dem Studium ab',
          explanation: 'Text 3 zeigt die Wirkung früher Mentoring- und Stipendienprogramme.',
        },
        {
          content:
            'Große Forschungsbibliotheken verlagern ihre Budgets spürbar von gedruckten Einzelzeitschriften hin zu offenen Open-Access-Verträgen mit internationalen Wissenschaftsverlagen. Dadurch stehen begutachtete Fachartikel nicht mehr nur wohlhabenden Instituten hinter teuren Bezahlschranken offen, sondern weltweit auch kleineren Hochschulen, Krankenhäusern und freien Journalistinnen ohne Abozugang.',
          correct: 'Open-Access-Verträge sichern freien Zugang zu Forschungsergebnissen',
          explanation: 'Text 4 behandelt den Übergang zu Open-Access-Publikationen in Bibliotheken.',
        },
        {
          content:
            'Während digitale Lernplattformen flexible Wiederholungen rund um die Uhr ermöglichen, belegen Langzeitstudien die unverzichtbare Rolle persönlicher Präsenzseminare für komplexe Debatten. Gerade kontroverse ethische oder gesellschaftliche Fragestellungen erfordern spontane Rückfragen, unmittelbare Blickkontakte und geduldiges Zuhören, das asynchrone Videokurse kaum ersetzen können.',
          correct: 'Präsenzseminare bleiben für kontroverse Fachdebatten unersetzlich',
          explanation: 'Text 5 betont die Stärke persönlicher Seminardiskussionen gegenüber reinen Videokursen.',
        },
      ],
      distractors: [
        'Universitäten schaffen ab kommendem Wintersemester alle Prüfungen ab',
        'Bibliotheken verkaufen sämtliche Fachbücher an private Sammler',
        'Stipendien werden künftig ausschließlich nach Einkommen der Eltern vergeben',
        'Geisteswissenschaften ziehen vollständig in reine Online-Kurse um',
        'Ausländische Abschlüsse verlieren in Europa ihre Gültigkeit',
      ],
    },
    true
  ),
  makeLesen2(
    'C1',
    'c1-lesen2-extra-demografie',
    'Extraübung: Demografischer Wandel & Generationenvertrag',
    'Wie alternde Gesellschaften Arbeitsmärkte, Pflege und Renten neu austarieren müssen',
    [
      'Kaum ein Strukturwandel prägt die langfristige Wirtschaftspolitik europäischer Industrieländer so tiefgreifend wie die demografische Alterung. Während die Lebenserwartung dank medizinischer Fortschritte und besserer Lebensbedingungen über Jahrzehnte hinweg erfreulich gestiegen ist, gehen nun jene geburtenstarken Jahrgänge der Nachkriegszeit schrittweise in den Ruhestand, auf die eine deutlich kleinere Erwerbsgeneration folgt.',
      'Für das klassische Umlageverfahren der gesetzlichen Rentenversicherung erzeugt diese Verschiebung ein strukturelles Spannungsfeld. Wenn immer weniger aktive Beitragszahlerinnen und Beitragszahler für die Auszahlungen einer wachsenden Zahl von Rentnerinnen aufkommen müssen, geraten Beitragssätze, Rentenniveau und steuerliche Zuschüsse zwangsläufig unter Anpassungsdruck, sofern Produktivität und Erwerbsbeteiligung nicht spürbar steigen.',
      'Arbeitsmarktforscherinnen warnen jedoch davor, die Debatte verkürzt auf eine bloße Erhöhung des gesetzlichen Renteneintrittsalters zu verengen. Während Akademikerinnen in wissensintensiven Berufen häufig problemlos bis Ende sechzig tätig bleiben können, stoßen Beschäftigte in körperlich stark belastenden Branchen wie dem Bauwesen, der Logistik oder der Krankenpflege oft deutlich früher an gesundheitliche Grenzen.',
      'Ein zukunftsfähiger Ausweg liegt daher in flexibleren Übergängen und gezielter Prävention. Unternehmen, die altersgerechte Arbeitsplätze einrichten, regelmäßige Weiterbildungen auch für über Fünfzigjährige finanzieren und gleitende Teilzeitmodelle vor dem endgültigen Ausscheiden ermöglichen, halten wertvolles Erfahrungswissen deutlich länger im Betrieb und entlasten zugleich das Gesundheitssystem.',
      'Gleichzeitig gewinnt die gezielte Aktivierung bislang ungenutzter Erwerbspotenziale an Bedeutung. Der Ausbau verlässlicher Ganztagsbetreuung für Kinder erleichtert es vielen Eltern, ihre Wochenarbeitszeit ohne Karriereknick auszuweiten, während zügigere Anerkennungsverfahren für ausländische Berufsabschlüsse qualifizierten Zuwanderinnen den schnellen Einstieg in Mangelberufe ermöglichen.',
      'Letztlich entscheidet nicht allein die Statistik über das Gelingen des Generationenvertrags, sondern der politische Gestaltungswille zu fairer Lastenverteilung. Nur wenn betriebliche Gesundheitsförderung, verlässliche Alterssicherung und offene Einwanderungswege als zusammenhängende Reformaufgabe begriffen werden, lässt sich der Wohlstand einer älter werdenden Gesellschaft dauerhaft stabilisieren.',
    ],
    [
      {
        prompt: 'Worin besteht laut dem Text das zentrale Problem für das Renten-Umlageverfahren?',
        options: [
          'Immer weniger Erwerbstätige stehen einer wachsenden Zahl von Rentnern gegenüber.',
          'Die Lebenserwartung sinkt seit einigen Jahren wieder deutlich.',
          'Viele Unternehmen zahlen gar keine Beiträge mehr in die Rentenkasse ein.',
        ],
        correctIndex: 0,
        explanation: 'Geburtenstarke Jahrgänge gehen in Rente, während weniger Beitragszahler nachrücken.',
      },
      {
        prompt: 'Warum kritisieren Forscherinnen eine einseitige Anhebung des Rentenalters für alle?',
        options: [
          'Weil Akademiker generell früher in den Ruhestand gehen wollen.',
          'Weil körperlich belastende Berufe oft frühere gesundheitliche Grenzen setzen.',
          'Weil ältere Arbeitnehmer gesetzlich nicht mehr geschult werden dürfen.',
        ],
        correctIndex: 1,
        explanation: 'Bauwesen, Logistik oder Pflege belasten den Körper stärker als Büroberufe.',
      },
      {
        prompt: 'Welche betriebliche Maßnahme hilft laut Absatz 4, Erfahrungswissen länger zu halten?',
        options: [
          'Strenge Altersgrenzen bei Weiterbildungen',
          'Gleitende Teilzeitmodelle und altersgerechte Arbeitsplätze',
          'Die Abschaffung von Weiterbildungen für über Fünfzigjährige',
        ],
        correctIndex: 1,
        explanation: 'Altersgerechte Arbeitsplätze, Weiterbildung und gleitende Teilzeit halten Erfahrungswissen.',
      },
      {
        prompt: 'Wie lässt sich laut Absatz 5 zusätzliches Arbeitskräftepotenzial erschließen?',
        options: [
          'Durch bessere Kinderbetreuung und schnellere Anerkennung ausländischer Abschlüsse',
          'Durch längere Schulferien und kürzere Öffnungszeiten in Kitas',
          'Durch ein Verbot von Teilzeitarbeit für junge Familien',
        ],
        correctIndex: 0,
        explanation: 'Verlässliche Ganztagsbetreuung und zügigere Anerkennungsverfahren erhöhen das Potenzial.',
      },
      {
        prompt: 'Was betont der Schlussabsatz des Artikels?',
        options: [
          'Demografie bestimmt das wirtschaftliche Ergebnis völlig unabänderlich.',
          'Nur das Rentenalter entscheidet über den Erhalt des Wohlstands.',
          'Gesundheitsförderung, Alterssicherung und Zuwanderung müssen zusammengedacht werden.',
        ],
        correctIndex: 2,
        explanation: 'Die drei Bereiche bilden laut Schlussabsatz eine zusammenhängende Reformaufgabe.',
      },
    ],
    true
  ),
  makeLesen3(
    'C1',
    'c1-lesen3-extra-forschung',
    'Extraübung: Wissenschaftliche Förderprogramme & Kolloquien',
    [
      { key: 'A', headline: 'Graduiertenkolleg Urbane Resilienz', body: 'Dreijährige Promotionsstellen (TV-L E13, 65 %) für Stadtplanung, Umweltsoziologie und Hydrologie. Bewerbungsschluss 15. Juni mit Exposé.' },
      { key: 'B', headline: 'Fellowship Wissenschaftsjournalismus', body: 'Sechsmonatige Recherche-Stipendien für freie Journalistinnen zur Berichterstattung über Klimafolgen und Energietechnik. Monatlich 2.400 Euro.' },
      { key: 'C', headline: 'Symposium Klinische KI-Ethik', body: 'Zweitägige internationale Fachtagung an der Charité zu Haftungsfragen, Transparenzpflichten und Patientenaufklärung. Englisch und Deutsch.' },
      { key: 'D', headline: 'Open-Science-Preis der Allianz', body: 'Auszeichnung für Nachwuchsgruppen mit vorbildlicher Veröffentlichung von Forschungsdaten und reproduzierbarem Quellcode. Preisgeld 15.000 Euro.' },
      { key: 'E', headline: 'Workshop Drittmittelakquise DFG', body: 'Praxisorientiertes Training für Postdocs zur Strukturierung von Sachbeihilfe-Anträgen und Gutachterperspektiven. Online am 24. Oktober.' },
      { key: 'F', headline: 'Gastaufenthalt Europäische Archive', body: 'Reise- und Aufenthaltsstipendien bis zu acht Wochen für historische Quellenforschung in Wien, Prag oder Krakau. Fahrtkostenzuschuss inklusive.' },
      { key: 'G', headline: 'Brückenkurs Statistik mit R', body: 'Kompaktseminar für Doktorandinnen der Geistes- und Sozialwissenschaften ohne mathematisches Vorstudium. Drei Präsenztage im November.' },
      { key: 'H', headline: 'Transferfonds Hochschulausgründung', body: 'Anschubfinanzierung bis 50.000 Euro für forschungsbasierte Start-ups aus Laborprojekten noch vor der formalen Unternehmensgründung.' },
      { key: 'I', headline: 'Sommerschule Sprachkorpora', body: 'Einwöchiges Methodenprogramm zu digitaler Linguistik, Annotationsstandards und statistischer Textanalyse in Mannheim.' },
      { key: 'J', headline: 'Mentoring-Netzwerk Professorinnen', body: 'Einjähriges Begleitprogramm für habilitierende Wissenschaftlerinnen mit Fokus auf Berufungsverfahren und Gremienführung.' },
      { key: 'K', headline: 'Kolloquium Rechtsvergleichung', body: 'Monatliche abendliche Vortragsreihe zu europäischem Datenschutzrecht und Plattformregulierung. Eintritt frei, Hybridteilnahme möglich.' },
      { key: 'L', headline: 'Druckkostenzuschuss Monografien', body: 'Förderung für herausragende geisteswissenschaftliche Dissertationen zur Open-Access-Publikation in anerkannten Verlagen.' },
    ],
    [
      { text: 'Sie sind Postdoc und möchten lernen, wie man überzeugende Forschungsanträge bei der DFG formuliert.', correctAd: 'E', explanation: 'Anzeige E bietet einen Workshop zur DFG-Drittmittelakquise für Postdocs.' },
      { text: 'Sie schreiben eine historische Arbeit und müssen für sechs Wochen Originalakten in Prag auswerten.', correctAd: 'F', explanation: 'Anzeige F vergibt Stipendien für Archivforschung in Wien, Prag oder Krakau.' },
      { text: 'Ihr medizinisches Forschungsteam möchte für die transparente Veröffentlichung seiner Rohdaten ausgezeichnet werden.', correctAd: 'D', explanation: 'Anzeige D prämiert vorbildliche Open-Science-Datenpublikationen.' },
      { text: 'Sie forschen in der Medizinethik und suchen eine internationale Fachtagung zu KI-Haftungsfragen.', correctAd: 'C', explanation: 'Anzeige C lädt zum Symposium Klinische KI-Ethik.' },
      { text: 'Sie haben ein neues Material im Universitätslabor entwickelt und suchen Startkapital für eine Ausgründung.', correctAd: 'H', explanation: 'Anzeige H bietet Anschubfinanzierung für Hochschulausgründungen.' },
      { text: 'Sie arbeiten als freie Wissenschaftsjournalistin und suchen eine mehrmonatige Förderung für Klimarecherchen.', correctAd: 'B', explanation: 'Anzeige B vergibt ein sechsmonatiges Recherche-Stipendium.' },
      { text: 'Sie promovieren in Soziologie und möchten einen kompakten Einführungskurs in das Statistikprogramm R besuchen.', correctAd: 'G', explanation: 'Anzeige G richtet sich an Sozialwissenschaftler ohne Mathe-Vorstudium.' },
      { text: 'Sie suchen eine unbefristete Professur für theoretische Physik in den USA.', correctAd: 'X', explanation: 'Es wird keine Professur in den USA ausgeschrieben.' },
      { text: 'Ihre geisteswissenschaftliche Doktorarbeit wurde sehr gut bewertet und Sie suchen Geld für die Open-Access-Veröffentlichung.', correctAd: 'L', explanation: 'Anzeige L gewährt Druckkostenzuschüsse für Open-Access-Dissertationen.' },
      { text: 'Sie möchten einen dreiwöchigen Segel- und Tauchkurs auf Mallorca finanzieren lassen.', correctAd: 'X', explanation: 'Es werden ausschließlich akademische Förderprogramme vorgestellt.' },
    ],
    true
  ),
  makeSb1(
    'C1',
    'c1-sb1-extra-gutachten',
    'Extraübung: Wissenschaftliche Stellungnahme',
    'Sehr geehrte Mitglieder der Kommission,',
    [
      'im Namen unseres interdisziplinären Forschungsverbunds danken wir Ihnen für die Einladung, eine fachliche Einschätzung zum vorliegenden Gesetzentwurf {{1}} Nutzung kommunaler Gesundheitsdaten vorzulegen. Grundsätzlich begrüßen wir das Vorhaben, {{2}} eine verlässliche Datengrundlage für die Versorgungsforschung bislang häufig an zersplitterten Zuständigkeiten scheitert.',
      'Gleichwohl geben wir zu bedenken, dass der geplante Zugriff privater Analyseunternehmen {{3}} strengen rechtlichen Schranken unterworfen werden muss. Ohne eine verpflichtende Anonymisierung nach dem aktuellen Stand der Technik {{4}} das Vertrauen der Patientinnen und Patienten in ärztliche Schweigepflichten nachhaltig Schaden nehmen.',
      'Darüber hinaus halten wir es {{5}} unabdingbar, dass jede Auswertung von Datenbeständen vorab von einer unabhängigen Ethikkommission geprüft {{6}}. So lässt sich transparent nachvollziehen, {{7}} ein konkreter gesellschaftlicher Nutzen tatsächlich überwiegt.',
      'Wir regen zudem an, {{8}} Ausbau öffentlicher Forschungsdatenzentren vorrangig zu fördern, {{9}} sensible Informationen gar nicht erst an kommerzielle Dritte übertragen werden müssen. Für weiterführende Rückfragen stehen wir Ihnen selbstverständlich {{10}} zur Verfügung.',
    ],
    'Mit vorzüglicher Hochachtung\nProf. Dr. Miriam Albers',
    [
      { number: 1, options: ['zur', 'auf', 'über'], correctIndex: 0, explanation: 'Nominalanschluss: „Gesetzentwurf zur Nutzung“.' },
      { number: 2, options: ['da', 'obgleich', 'sofern'], correctIndex: 0, explanation: 'Kausale Begründung: „da“.' },
      { number: 3, options: ['unbedingt', 'kaum', 'beiläufig'], correctIndex: 0, explanation: 'Nachdrückliche Notwendigkeit: „unbedingt“.' },
      { number: 4, options: ['könnte', 'müsste', 'soll'], correctIndex: 0, explanation: 'Konjunktiv II der möglichen Folge: „könnte Schaden nehmen“.' },
      { number: 5, options: ['für', 'als', 'zu'], correctIndex: 0, explanation: 'Feste Wendung: „etwas für unabdingbar halten“.' },
      { number: 6, options: ['wird', 'werden', 'sei'], correctIndex: 0, explanation: 'Vorgangspassiv 3. Person Singular („jede Auswertung“): „geprüft wird“.' },
      { number: 7, options: ['ob', 'weil', 'damit'], correctIndex: 0, explanation: 'Indirekte Entscheidungsfrage nach „nachvollziehen“: „ob“.' },
      { number: 8, options: ['den', 'dem', 'der'], correctIndex: 0, explanation: 'Akkusativ maskulin („der Ausbau“): „den Ausbau“.' },
      { number: 9, options: ['sodass', 'obwohl', 'falls'], correctIndex: 0, explanation: 'Konsekutiver Nebensatz: „sodass ... nicht erst ...“.' },
      { number: 10, options: ['jederzeit', 'selten', 'vergeblich'], correctIndex: 0, explanation: 'Höfliche Schlussformel: „jederzeit zur Verfügung“.' },
    ],
    true
  ),
  makeSb2(
    'C1',
    'c1-sb2-extra-oekonomie',
    'Extraübung: Kreislaufwirtschaft in der Industrie',
    [
      'Jahrzehntelang folgte die industrielle Güterproduktion einem weitgehend linearen {{1}}: Rohstoffe wurden abgebaut, verarbeitet und am Ende ihrer Nutzungsdauer entsorgt. Angesichts knapper werdender {{2}} und steigender Entsorgungskosten gewinnt das Prinzip der {{3}} zunehmend an wirtschaftlicher Bedeutung.',
      'Entscheidend ist dabei nicht allein das spätere {{4}} einzelner Bauteile, sondern bereits eine durchdachte {{5}} neuer Produkte. Wenn Geräte so konstruiert werden, dass sich Akkus, Motoren und Gehäuse leicht {{6}} lassen, verlängert sich ihre durchschnittliche {{7}} erheblich.',
      'Erste Pilotfabriken etablieren zudem geschlossene {{8}}, bei denen gebrauchte Industriemaschinen zurückgenommen, generalüberholt und als geprüfte Qualität erneut in den {{9}} gelangen. Diese Entwicklung senkt den ökologischen {{10}} und macht Betriebe unabhängiger von volatilen Weltmärkten.',
    ],
    [
      'Muster',
      'Ressourcen',
      'Kreislaufwirtschaft',
      'Recycling',
      'Gestaltung',
      'austauschen',
      'Lebensdauer',
      'Lieferketten',
      'Markt',
      'Fußabdruck',
      'Zufall',
      'Widerspruch',
      'Urlaub',
      'Schaufenster',
      'Unterricht',
    ],
    {
      1: 'Muster',
      2: 'Ressourcen',
      3: 'Kreislaufwirtschaft',
      4: 'Recycling',
      5: 'Gestaltung',
      6: 'austauschen',
      7: 'Lebensdauer',
      8: 'Lieferketten',
      9: 'Markt',
      10: 'Fußabdruck',
    },
    {
      1: 'Strukturbegriff: „einem linearen Muster folgen“.',
      2: 'Knappe Rohstoffe: „Ressourcen“.',
      3: 'Zentraler Fachbegriff: „Kreislaufwirtschaft“.',
      4: 'Wiederverwertung nach Nutzung: „Recycling“.',
      5: 'Produktdesign: „durchdachte Gestaltung“.',
      6: 'Reparaturfreundlichkeit: „leicht austauschen lassen“.',
      7: 'Nutzungszeit von Geräten: „Lebensdauer“.',
      8: 'Industrielle Rückführungsprozesse: „geschlossene Lieferketten“.',
      9: 'Wiederverkauf: „in den Markt gelangen“.',
      10: 'Umweltbilanz: „ökologischer Fußabdruck“.',
    },
    true
  ),
  {
    id: 'c1-hoeren-extra-vortrag',
    level: 'C1',
    category: 'hoeren',
    part: 2,
    isExtra: true,
    title: 'Extraübung Teil 2 · Verhaltensökonomie im Alltag',
    partLabel: 'Hören C1 · Extraübung · Teil 2',
    instructions:
      'Zusätzliche C1-Übung: Sie hören einen Auszug aus einer hochschulöffentlichen Vorlesung über Nudging und Entscheidungsarchitektur. Entscheiden Sie: Richtig oder Falsch?',
    transcript: [
      {
        speaker: 'Prof. Stein',
        line: 'In der klassischen Wirtschaftstheorie ging man lange davon aus, dass Menschen jede Konsumentscheidung streng rational auf Basis vollständiger Informationen treffen.',
      },
      {
        speaker: 'Prof. Stein',
        line: 'Die empirische Verhaltensökonomie belegt jedoch eindrucksvoll, wie stark scheinbar nebensächliche Voreinstellungen – sogenannte Defaults – unser Handeln lenken.',
      },
      {
        speaker: 'Prof. Stein',
        line: 'Ein bekanntes Beispiel aus Kantinen zeigt: Stehen frisches Obst und Wasser auf Augenhöhe direkt neben den Kassen, während zuckerhaltige Snacks weiter hinten platziert sind, greifen deutlich mehr Gäste zu gesunden Speisen, ohne dass irgendetwas verboten werden muss.',
      },
      {
        speaker: 'Prof. Stein',
        line: 'Kritiker solcher sanften Anstöße – bekannt als Nudges – weisen allerdings zu Recht darauf hin, dass Entscheidungsarchitekturen stets transparent bleiben müssen, um verdeckte Manipulation zu vermeiden.',
      },
    ],
    statements: [
      {
        number: 1,
        text: 'Die klassische Ökonomie unterstellte stets streng rationale Entscheidungen.',
        correct: 'richtig',
        explanation: 'Prof. Stein verweist genau auf diese Annahme der klassischen Theorie.',
        segmentIndex: 0,
      },
      {
        number: 2,
        text: 'Die Verhaltensökonomie zeigt, dass Voreinstellungen kaum Einfluss haben.',
        correct: 'falsch',
        explanation: 'Empirische Studien belegen einen starken Einfluss sogenannter Defaults.',
        segmentIndex: 1,
      },
      {
        number: 3,
        text: 'Im Kantinenbeispiel werden zuckerhaltige Snacks gesetzlich verboten.',
        correct: 'falsch',
        explanation: 'Es wird nichts verboten, sondern lediglich anders platziert.',
        segmentIndex: 2,
      },
      {
        number: 4,
        text: 'Die Positionierung auf Augenhöhe erhöht die Wahl gesunder Speisen.',
        correct: 'richtig',
        explanation: 'Obst und Wasser auf Augenhöhe führen zu häufigerer Auswahl.',
        segmentIndex: 2,
      },
      {
        number: 5,
        text: 'Unter „Defaults“ versteht man technische Computerfehler.',
        correct: 'falsch',
        explanation: 'Defaults sind Voreinstellungen in Entscheidungssituationen.',
        segmentIndex: 1,
      },
      {
        number: 6,
        text: 'Kritiker fordern, dass Nudges für Betroffene nachvollziehbar bleiben.',
        correct: 'richtig',
        explanation: 'Sie mahnen Transparenz an, um verdeckte Manipulation zu verhindern.',
        segmentIndex: 3,
      },
      {
        number: 7,
        text: 'Der Begriff „Nudge“ bezeichnet laut Vortrag ein strenges Bußgeld.',
        correct: 'falsch',
        explanation: 'Ein Nudge ist ein sanfter Anstoß ohne Verbot.',
        segmentIndex: 3,
      },
      {
        number: 8,
        text: 'Das Beispiel der Kantine beruht auf fehlenden Informationen über Preise.',
        correct: 'falsch',
        explanation: 'Es beruht auf der räumlichen Anordnung von Angeboten.',
        segmentIndex: 2,
      },
      {
        number: 9,
        text: 'Die Verhaltensökonomie stützt sich laut Prof. Stein auf empirische Beobachtungen.',
        correct: 'richtig',
        explanation: 'Er spricht ausdrücklich von der empirischen Verhaltensökonomie.',
        segmentIndex: 1,
      },
      {
        number: 10,
        text: 'Prof. Stein lehnt jegliche Transparenz bei Entscheidungsarchitekturen ab.',
        correct: 'falsch',
        explanation: 'Er bezeichnet die Forderung nach Transparenz als berechtigt („zu Recht“).',
        segmentIndex: 3,
      },
    ],
  },
  {
    id: 'c1-schreiben-extra-eroerterung',
    level: 'C1',
    category: 'schreiben',
    isExtra: true,
    title: 'Extraübung: Erörterung — Homeoffice-Pflicht oder Präsenz?',
    taskType: 'Schreiben C1: Wissenschaftliche / Sachliche Erörterung',
    durationMinutes: 45,
    minWords: 250,
    flyerTitle: 'Thema: Präsenzkultur versus verbindliche Homeoffice-Tage',
    flyerParagraphs: [
      'In vielen Unternehmen wird derzeit kontrovers darüber diskutiert, ob Beschäftigte wieder vollständig ins Büro zurückkehren sollten oder ein gesetzlicher Anspruch auf mobiles Arbeiten sinnvoll ist.',
    ],
    flyerContact: 'Aufgabenformat: TELC Deutsch C1 Hochschule · Strukturierte Stellungnahme',
    promptIntro: 'Verfassen Sie eine differenzierte Erörterung (mindestens 250 Wörter).',
    bulletInstruction: 'Berücksichtigen Sie dabei folgende Leitpunkte:',
    bullets: [
      'Stellen Sie die Ausgangssituation auf dem aktuellen Arbeitsmarkt dar.',
      'Erörtern Sie zentrale Argumente für Präsenzarbeit im Unternehmen.',
      'Stellen Sie Vorteile und Risiken flexibler Homeoffice-Regelungen gegenüber.',
      'Formulieren Sie ein begründetes Fazit mit eigenem Lösungsvorschlag.',
    ],
    closingReminder:
      'Verwenden Sie gehobene Konnektoren, sachlichen Stil und eine klare Absatzstruktur.',
    expectedKeywords: ['Präsenz', 'Homeoffice', 'Flexibilität', 'Team', 'Fazit'],
    sampleLetter: `Betreff: Stellungnahme zur Debatte um Präsenzkultur und mobiles Arbeiten

Sehr geehrte Damen und Herren,

kaum eine arbeitsorganisatorische Frage wird seit dem Ende der Pandemie so kontrovers diskutiert wie das Verhältnis zwischen betrieblicher Präsenz und flexiblem Arbeiten im Homeoffice. Während zahlreiche Beschäftigte die gewonnene Zeitsouveränität nicht mehr missen möchten, drängen einzelne Unternehmensleitungen verstärkt auf eine Rückkehr an den Büroarbeitsplatz.

Für eine regelmäßige Präsenz vor Ort sprechen zunächst gewichtige kommunikative Gründe. Komplexe Entwicklungsprozesse, spontane Ideenfindungen sowie die Einarbeitung junger Berufseinsteigerinnen profitieren erheblich vom unmittelbaren persönlichen Austausch. Zudem stärkt das gemeinsame Arbeiten im selben Raum die Identifikation mit dem Unternehmen und verhindert, dass einzelne Teammitglieder sozial isoliert werden.

Demgegenüber stehen jedoch unübersehbare Vorzüge ortsflexibler Arbeitsmodelle. Durch den Wegfall langer Pendelstrecken sinken nicht nur verkehrsbedingte Emissionen, sondern auch die alltägliche psychische Belastung von Familien und Alleinerziehenden. Darüber hinaus zeigen zahlreiche Praxisstudien, dass konzentrierte Einzelaufgaben in einer ruhigen häuslichen Umgebung häufig produktiver erledigt werden als in lärmintensiven Großraumbüros. Gleichwohl birgt dauerhaftes Homeoffice das Risiko entgrenzter Arbeitszeiten, sofern klare Erreichbarkeitsregeln fehlen.

Zusammenfassend lässt sich festhalten, dass weder ein starrer Präsenzwang noch vollständige räumliche Zerstreuung zeitgemäß sind. Vielmehr empfiehlt sich ein verbindliches hybrides Modell mit zwei bis drei gemeinsamen Präsenztagen für Abstimmung und Teamkultur sowie flexiblen Homeoffice-Tagen für fokussierte Einzelarbeit.

Mit freundlichen Grüßen
Dr. Lukas Brandt`,
  },
  {
    id: 'c1-sprechen-extra-wissenschaft',
    level: 'C1',
    category: 'sprechen',
    isExtra: true,
    title: 'Extraübung Sprechen C1 · Energiewende & Infrastruktur',
    partLabel: 'Mündliche Prüfung C1 · Extraübung · 20 Min.',
    durationMinutes: 20,
    overview:
      'Simulieren Sie eine anspruchsvolle C1-Präsentation mit anschließender Kontrovers-Diskussion über den Ausbau erneuerbarer Energien, Stromnetze und Bürgerakzeptanz.',
    tasks: [
      {
        heading: 'Teil 1: Strukturierte Kurzpräsentation (ca. 4 Min.)',
        description: 'Führen Sie in das Spannungsfeld zwischen Klimazielen, Versorgungssicherheit und regionalen Bürgerinteressen ein.',
        prompts: ['Ausbau von Windkraft und Stromtrassen', 'Rolle von Speichern und Netzentgelten', 'Chancen früher Bürgerbeteiligung'],
      },
      {
        heading: 'Teil 2: Wissenschaftlich-argumentative Diskussion',
        description: 'Wägen Sie politische Instrumente (Subventionen vs. CO₂-Bepreisung) gegen gesellschaftliche Akzeptanz ab.',
        prompts: ['Wie lassen sich Genehmigungsverfahren beschleunigen, ohne Rechtsstandards auszuhöhlen?', 'Welche Rolle spielt kommunale Wertschöpfung?'],
      },
    ],
    redemittel: [
      {
        category: 'Akademischer Diskurs (C1)',
        phrases: [
          'Im Kern geht es bei dieser Kontroverse um den Zielkonflikt zwischen ... und ...',
          'Dieses Argument greift meines Erachtens zu kurz, sofern man berücksichtigt, dass ...',
          'Plausibler erscheint hingegen ein Ansatz, der ... mit ... verknüpft.',
        ],
      },
    ],
  },
];
