import type { Exercise } from '../types/exam';
import {
  makeLesen1,
  makeLesen2,
  makeLesen3,
  makeSb1,
  makeSb2,
} from './levelExerciseHelpers';

export const A2_EXERCISES: Exercise[] = [
  // ==========================================
  // A2 LESEN TEIL 1
  // ==========================================
  makeLesen1('A2', 'a2-lesen1-beruf', 'Arbeit, Praktikum & Büroalltag', {
    texts: [
      {
        content:
          'Viele Firmen bieten heute gleitende Arbeitszeiten an. Das bedeutet, dass Mitarbeiterinnen und Mitarbeiter selbst entscheiden können, ob sie schon um 7:30 Uhr oder erst um 9:30 Uhr im Büro beginnen. Nur zwischen 10:00 und 15:00 Uhr müssen alle erreichbar sein.',
        correct: 'Flexible Arbeitszeiten am Morgen und Nachmittag',
        explanation: 'Text 1 erklärt das Modell der gleitenden Arbeitszeit.',
      },
      {
        content:
          'Für Jugendliche und Studierende ist ein vierwöchiges Praktikum in den Sommerferien eine gute Chance, einen Beruf genau kennenzulernen. Man verdient zwar meist noch nicht viel Geld, sammelt aber wichtige Erfahrungen für die spätere Bewerbung.',
        correct: 'Erste Berufserfahrung durch ein Sommerpraktikum',
        explanation: 'Text 2 beschreibt die Vorteile eines Praktikums in den Ferien.',
      },
      {
        content:
          'In der großen Kantine der Stadtwerke gibt es ab nächster Woche jeden Tag ein zusätzliches vegetarisches Gericht ohne Fleisch. Die Köche verwenden dafür Gemüse von Bauern aus der Umgebung und frische Kräuter.',
        correct: 'Neues vegetarisches Angebot in der Firmenkantine',
        explanation: 'Text 3 informiert über das tägliche fleischlose Menü in der Kantine.',
      },
      {
        content:
          'Wer viele Stunden am Schreibtisch arbeitet, sollte jede Stunde kurz aufstehen und ein paar Schritte gehen. Auch ein richtig eingestellter Bürostuhl und genug Tageslicht helfen gegen Müdigkeit und Rückenschmerzen am Nachmittag.',
        correct: 'Gesund bleiben bei der Arbeit am Computer',
        explanation: 'Text 4 gibt praktische Tipps gegen Rückenschmerzen und Müdigkeit im Büro.',
      },
      {
        content:
          'Unser neuer Computerkurs am Abend richtet sich an Berufstätige, die besser mit Tabellen und E-Mails arbeiten möchten. Der Unterricht findet jeweils dienstags von 18:30 bis 20:30 Uhr in kleinen Gruppen mit höchstens acht Personen statt.',
        correct: 'Abendkurs für sichere Büro-Software',
        explanation: 'Text 5 stellt einen Computerkurs für Berufstätige vor.',
      },
    ],
    distractors: [
      'Neue U-Bahn-Linie verbindet Flughafen und Bahnhof',
      'Schulferien werden in diesem Jahr verkürzt',
      'Großes Stadtfest mit Live-Musik am Fluss',
      'Wohnungsmieten sinken im ganzen Land',
      'Kostenlose Fahrräder für Touristen im Winter',
    ],
  }),
  makeLesen1('A2', 'a2-lesen1-gesundheit', 'Gesundheit, Sport & Ernährung', {
    texts: [
      {
        content:
          'Ärzte empfehlen, jeden Tag mindestens eine halbe Stunde an der frischen Luft zu spazieren. Ein schneller Spaziergang am Abend verbessert nicht nur die Kondition, sondern hilft auch dabei, nach einem langen Arbeitstag besser einzuschlafen.',
        correct: 'Tägliche Bewegung hilft beim Einschlafen',
        explanation: 'Text 1 zeigt den Zusammenhang zwischen Spaziergängen und gutem Schlaf.',
      },
      {
        content:
          'Viele Menschen trinken im Büro zu wenig Wasser und greifen stattdessen zu süßen Limonaden. Dabei ist stilles Mineralwasser oder ungesüßter Kräutertee viel gesünder und verhindert Kopfschmerzen am Nachmittag.',
        correct: 'Warum Wasser besser ist als süße Getränke',
        explanation: 'Text 2 rät zu Wasser und Tee statt süßen Limonaden.',
      },
      {
        content:
          'Der neue Lauftreff im Bürgerpark lädt Anfänger jeden Mittwochabend um 18:00 Uhr zu einer ruhigen Runde von fünf Kilometern ein. Niemand muss besonders schnell sein, denn die Gruppe läuft gemeinsam im Gesprächstempo.',
        correct: 'Gemeinsam langsam joggen am Mittwochabend',
        explanation: 'Text 3 beschreibt den Lauftreff für Anfänger im Bürgerpark.',
      },
      {
        content:
          'Immer mehr junge Familien kochen am Wochenende große Mengen Suppe oder Gemüse vor und frieren einzelne Portionen ein. So haben sie unter der Woche nach der Arbeit in wenigen Minuten ein warmes und gesundes Abendessen.',
        correct: 'Gesund kochen für die ganze Arbeitswoche',
        explanation: 'Text 4 erklärt das Vorkochen am Wochenende für stressfreie Abende.',
      },
      {
        content:
          'In der Stadtapotheke können Besucher am Freitag kostenlos ihren Blutdruck messen lassen. Eine Anmeldung ist nicht nötig, und man bekommt sofort praktische Hinweise für den Alltag mit nach Hause.',
        correct: 'Kostenloser Gesundheitscheck am Freitag in der Apotheke',
        explanation: 'Text 5 kündigt die kostenlose Blutdruckmessung an.',
      },
    ],
    distractors: [
      'Neues Restaurant öffnet im Einkaufszentrum',
      'Fußballstadion bekommt ein neues Dach',
      'Zahnarztpraxis sucht neue Mitarbeiterinnen',
      'Billige Flugreisen ans Mittelmeer im Herbst',
      'Schwimmwettbewerb für Profis fällt aus',
    ],
  }),
  makeLesen1('A2', 'a2-lesen1-freizeit', 'Kultur, Kino & Ausflüge', {
    texts: [
      {
        content:
          'Jeden ersten Sonntag im Monat öffnen alle städtischen Museen ihre Türen kostenlos für Besucherinnen und Besucher. Besonders beliebt sind die kurzen Führungen um 11:00 und 14:00 Uhr, bei denen man auch ohne Vorkenntnisse spannende Geschichten hört.',
        correct: 'Einmal im Monat gratis ins Museum gehen',
        explanation: 'Text 1 berichtet über den kostenlosen Museumssonntag.',
      },
      {
        content:
          'Das kleine Programmkino „Lichtblick“ zeigt diesen Monat jeden Dienstag um 19:30 Uhr deutsche Filme mit deutschen Untertiteln. So können auch Sprachschülerinnen und Sprachschüler der Handlung leicht folgen und neue Ausdrücke lernen.',
        correct: 'Filme im Kino mit Untertiteln für Deutschlernende',
        explanation: 'Text 2 beschreibt das Filmprogramm mit deutschen Untertiteln.',
      },
      {
        content:
          'Wer am Wochenende Lust auf Natur hat, kann mit dem Regionalzug in nur vierzig Minuten in das grüne Tal der Bergstraße fahren. Dort gibt es gut markierte Wanderwege, alte Burgen und gemütliche Cafés mit selbstgemachtem Apfelkuchen.',
        correct: 'Kurzer Ausflug mit dem Zug ins Grüne',
        explanation: 'Text 3 empfiehlt einen Tagesausflug per Regionalzug.',
      },
      {
        content:
          'Im Nachbarschaftshaus Nord treffen sich jeden Freitag um 17:00 Uhr Freunde von Brettspielen. Ob Schach, Karten oder neue Familienspiele – jeder darf gern eigene Spiele mitbringen oder einfach mitspielen.',
        correct: 'Gemeinsamer Spieleabend am Freitagnachmittag',
        explanation: 'Text 4 stellt das wöchentliche Brettspiel-Treffen vor.',
      },
      {
        content:
          'Die Stadtbücherei verleiht neben Romanen und Hörbüchern jetzt auch Musikinstrumente wie Gitarren und kleine Keyboards für vier Wochen. So können Interessierte zu Hause ausprobieren, ob ihnen das Spielen Spaß macht.',
        correct: 'Instrumente einfach in der Bibliothek ausleihen',
        explanation: 'Text 5 informiert über den neuen Verleih von Musikinstrumenten.',
      },
    ],
    distractors: [
      'Wochenmarkt zieht wegen Baustelle um',
      'Neue Brücke für Autos eröffnet im Norden',
      'Tierpark sucht freiwillige Helfer im Winter',
      'Flohmarkt wegen schlechten Wetters abgesagt',
      'Bahnhofsschalter bleiben am Montag geschlossen',
    ],
  }),
  makeLesen1(
    'A2',
    'a2-lesen1-extra-medien',
    'Extraübung: Handy, Internet & Lesen',
    {
      texts: [
        {
          content:
            'Eine aktuelle Umfrage zeigt, dass viele Jugendliche in Deutschland Nachrichten heute vor allem über kurze Videos auf dem Smartphone verfolgen. Gleichzeitig wünschen sich viele junge Menschen klare Erklärungen, welche Quellen wirklich verlässlich sind.',
          correct: 'Junge Leute informieren sich oft über das Handy',
          explanation: 'Text 1 behandelt den Nachrichtenkonsum über Smartphones.',
        },
        {
          content:
            'Immer mehr Berufstätige schalten ihr Diensthandy nach Feierabend um 18:00 Uhr komplett aus. Studien zeigen, dass man ohne ständige Nachrichten am Abend deutlich ruhiger schläft und am nächsten Tag konzentrierter arbeitet.',
          correct: 'Abends das Arbeitshandy ausschalten hilft der Erholung',
          explanation: 'Text 2 erklärt, warum Erreichbarkeitspausen am Abend wichtig sind.',
        },
        {
          content:
            'In der kostenlosen Online-Bücherei der Stadt können Mitglieder rund um die Uhr E-Books und digitale Zeitungen herunterladen. Nach zwei Wochen endet die Leihzeit automatisch, sodass man nie eine Mahngebühr zahlen muss.',
          correct: 'Digitale Bücher bequem rund um die Uhr lesen',
          explanation: 'Text 3 beschreibt den Service der Online-Bibliothek.',
        },
        {
          content:
            'Auf einem kostenlosen Workshop in der Volkshochschule lernen ältere Bürgerinnen und Bürger, wie man sichere Passwörter erstellt und gefährliche Phishing-E-Mails sofort erkennt. Eine Anmeldung ist telefonisch möglich.',
          correct: 'Kurs zeigt sicheres Verhalten im Internet',
          explanation: 'Text 4 stellt einen Sicherheitskurs für Senioren vor.',
        },
        {
          content:
            'Viele Reisende laden sich vor einer Zugfahrt eine Sprachlern-App mit Audiolektionen auf ihr Tablet. So nutzen sie die Fahrzeit sinnvoll, um vor dem Urlaub zwanzig Minuten neue Wörter und Sätze zu wiederholen.',
          correct: 'Fahrtzeit im Zug zum Sprachenlernen nutzen',
          explanation: 'Text 5 zeigt, wie Lern-Apps unterwegs genutzt werden.',
        },
      ],
      distractors: [
        'Fernseher werden im Handel viel teurer',
        'Briefmarken erhalten neue Motive im Herbst',
        'Postamt verkauft ab sofort keine Pakete mehr',
        'Schulkinder dürfen keine Bücher mehr mitbringen',
        'Konzerttickets nur noch an der Abendkasse',
      ],
    },
    true
  ),

  // ==========================================
  // A2 LESEN TEIL 2
  // ==========================================
  makeLesen2(
    'A2',
    'a2-lesen2-fahrrad',
    'Mit dem Fahrrad zur Arbeit',
    'Wie ein Leihrad-Programm die Firma von Amir verändert hat',
    [
      'Vor einem halben Jahr hat die Firma, in der Amir als Techniker arbeitet, ein neues Programm für alle Angestellten gestartet. Wer mindestens dreimal pro Woche mit dem Fahrrad ins Büro kommt, erhält einen monatlichen Zuschuss für die Reparatur oder den Kauf eines guten Fahrrads.',
      'Am Anfang war Amir skeptisch, weil sein Arbeitsweg acht Kilometer lang ist und er morgens oft müde war. Trotzdem hat er sich ein gebrauchtes Trekkingrad gekauft und es einfach zwei Wochen lang ausprobiert. Schon nach wenigen Tagen bemerkte er, dass er durch den frischen Fahrtwind viel schneller wach wird als im vollen Bus.',
      'Inzwischen fährt Amir fast bei jedem Wetter mit dem Rad und braucht morgens genau dreißig Minuten – genauso lange wie früher mit dem Bus, nur ohne Umsteigen und Warten an der Haltestelle. Wenn es sehr stark stürmt, nimmt er natürlich weiterhin den Zug.',
      'Auch für das Klima und das gute Gefühl im Team hat das Programm etwas verändert: Immer mehr Kolleginnen und Kollegen treffen sich jetzt morgens am neuen Fahrradkeller und tauschen Tipps für schöne Radwege durch den Stadtwald aus.',
    ],
    [
      {
        prompt: 'Was bietet Amirs Firma ihren Mitarbeitern seit einem halben Jahr an?',
        options: [
          'Kostenlose Bustickets für den Arbeitsweg',
          'Finanzielle Unterstützung für das Fahrradfahren',
          'Einen längeren Urlaub im Sommer',
        ],
        correctIndex: 1,
        explanation: 'Mitarbeiter erhalten einen monatlichen Zuschuss für Reparatur oder Kauf eines Fahrrads.',
      },
      {
        prompt: 'Warum wollte Amir am Anfang eigentlich nicht mit dem Rad fahren?',
        options: [
          'Weil er einen Weg von acht Kilometern hat und morgens oft müde war.',
          'Weil es in seiner Stadt keine Radwege gibt.',
          'Weil er kein Fahrrad fahren kann.',
        ],
        correctIndex: 0,
        explanation: 'Er war skeptisch wegen der 8 Kilometer und seiner Müdigkeit am Morgen.',
      },
      {
        prompt: 'Wie lange dauert Amirs Fahrt mit dem Fahrrad heute?',
        options: [
          'Deutlich länger als mit dem Bus',
          'Ungefähr fünfzehn Minuten',
          'Genauso lange wie früher mit dem Bus, etwa dreißig Minuten',
        ],
        correctIndex: 2,
        explanation: 'Er braucht genau dreißig Minuten – genauso lange wie mit dem Bus.',
      },
      {
        prompt: 'Wann fährt Amir nicht mit dem Fahrrad?',
        options: [
          'Wenn er müde ist',
          'Wenn es sehr stark stürmt',
          'Am Montag und Freitag',
        ],
        correctIndex: 1,
        explanation: 'Wenn es sehr stark stürmt, nimmt er weiterhin den Zug.',
      },
      {
        prompt: 'Wie hat sich der Kontakt zwischen den Kollegen verändert?',
        options: [
          'Sie sprechen am Fahrradkeller miteinander und teilen Tipps zu Radwegen.',
          'Sie arbeiten jetzt alle von zu Hause aus.',
          'Sie fahren am Wochenende zusammen mit dem Bus in den Wald.',
        ],
        correctIndex: 0,
        explanation: 'Sie treffen sich am Fahrradkeller und tauschen Tipps für Radwege aus.',
      },
    ]
  ),
  makeLesen2(
    'A2',
    'a2-lesen2-umzug',
    'Der Umzug in eine neue Stadt',
    'Warum Sofia von einem kleinen Dorf nach Hannover gezogen ist',
    [
      'Nach ihrer Ausbildung hat Sofia eine gute Arbeitsstelle in einer Apotheke in Hannover bekommen. Weil die Fahrt von ihrem Heimatdorf jeden Tag über neunzig Minuten gedauert hätte, entschloss sie sich, eine eigene Wohnung in der Stadt zu suchen.',
      'Die Suche war gar nicht so einfach, denn viele Wohnungen im Zentrum waren sehr teuer. Nach vier Wochen fand sie schließlich eine freundliche Zweizimmerwohnung in einem ruhigen Viertel, das nur zehn Minuten mit der Straßenbahn von ihrer Apotheke entfernt liegt.',
      'Am Umzugstag haben ihre Eltern und zwei gute Freunde aus dem Dorf geholfen. Sie haben einen kleinen Transporter gemietet, alle Kartons in den zweiten Stock getragen und am Abend gemeinsam auf dem Boden zwischen den Kisten Pizza gegessen.',
      'Heute wohnt Sofia schon seit vier Monaten in Hannover. Ihre Eltern besucht sie fast jedes zweite Wochenende, aber sie genießt auch die vielen neuen Cafés, das Theater und die kurzen Wege zur Arbeit sehr.',
    ],
    [
      {
        prompt: 'Warum ist Sofia nach Hannover umgezogen?',
        options: [
          'Weil sie dort eine Arbeitsstelle in einer Apotheke bekommen hat.',
          'Weil sie dort an der Universität studieren möchte.',
          'Weil ihre Freunde schon alle dort wohnen.',
        ],
        correctIndex: 0,
        explanation: 'Sie bekam eine Stelle in einer Apotheke in Hannover und wollte nicht so lange pendeln.',
      },
      {
        prompt: 'Wie lange hat die Wohnungssuche gedauert?',
        options: ['Vier Tage', 'Vier Wochen', 'Vier Monate'],
        correctIndex: 1,
        explanation: 'Nach vier Wochen fand sie eine Wohnung.',
      },
      {
        prompt: 'Wo liegt Sofias neue Wohnung?',
        options: [
          'Direkt neben ihren Eltern im Dorf',
          'In einem ruhigen Viertel, zehn Minuten per Straßenbahn von der Arbeit',
          'Im Erdgeschoss mitten im lauten Zentrum',
        ],
        correctIndex: 1,
        explanation: 'Die Wohnung liegt im ruhigen Viertel, zehn Minuten mit der Straßenbahn entfernt.',
      },
      {
        prompt: 'Wer hat Sofia beim Umzug geholfen?',
        options: [
          'Eine teure Umzugsfirma',
          'Ihre Kolleginnen aus der Apotheke',
          'Ihre Eltern und zwei Freunde aus dem Dorf',
        ],
        correctIndex: 2,
        explanation: 'Ihre Eltern und zwei gute Freunde haben geholfen.',
      },
      {
        prompt: 'Wie gefällt Sofia das Leben in Hannover heute?',
        options: [
          'Sie vermisst das Dorf und möchte bald zurückgehen.',
          'Sie genießt die Cafés, das Theater und die kurzen Wege.',
          'Sie arbeitet inzwischen wieder in ihrem Heimatdorf.',
        ],
        correctIndex: 1,
        explanation: 'Sie genießt die Cafés, das Theater und die kurzen Wege zur Arbeit.',
      },
    ]
  ),
  makeLesen2(
    'A2',
    'a2-lesen2-kochen',
    'Gemeinsam kochen am Abend',
    'Ein Kochtreff für Nachbarn und Sprachschüler',
    [
      'Jeden zweiten Freitagabend verwandelt sich die große Schulküche im Stadtteil West in einen lebendigen Treffpunkt. Unter dem Motto „Weltküche im Viertel“ kochen hier zehn bis fünfzehn Menschen zusammen Gerichte aus verschiedenen Ländern.',
      'Die Idee hatte vor zwei Jahren der Rentner Herr Becker, der nach dem Tod seiner Frau nicht mehr allein kochen und essen wollte. Gemeinsam mit dem Stadtteilverein organisierte er den Treffpunkt, an dem heute Jung und Alt teilnehmen.',
      'Die Regeln sind ganz einfach: Jedes Mal wählt eine andere Person ein Lieblingsrezept aus ihrer Heimat aus und kauft zusammen mit zwei Helfern die Zutaten ein. Die Kosten für Gemüse, Gewürze und Getränke werden am Ende fair durch alle geteilt – meist zahlt jeder nur rund sechs Euro.',
      'Während in den Töpfen gekocht wird, sprechen alle Deutsch miteinander, lernen neue Wörter rund ums Essen und tauschen lustige Geschichten aus. Um halb acht sitzen schließlich alle an einem langen Tisch und probieren die neuen Speisen.',
    ],
    [
      {
        prompt: 'Wie oft findet der Kochtreff „Weltküche im Viertel“ statt?',
        options: [
          'Jeden Tag am Mittag',
          'Jeden zweiten Freitagabend',
          'Einmal im Jahr im Sommer',
        ],
        correctIndex: 1,
        explanation: 'Im ersten Satz steht: „Jeden zweiten Freitagabend“.',
      },
      {
        prompt: 'Warum hat Herr Becker den Kochtreff gegründet?',
        options: [
          'Weil er früher Koch in einem großen Hotel war.',
          'Weil er nicht mehr allein kochen und essen wollte.',
          'Weil er ein eigenes Restaurant eröffnen möchte.',
        ],
        correctIndex: 1,
        explanation: 'Er wollte nach dem Tod seiner Frau nicht mehr allein kochen und essen.',
      },
      {
        prompt: 'Wie wird das Essen bezahlt?',
        options: [
          'Die Stadt bezahlt immer alle Zutaten.',
          'Jeder Gast bringt sein eigenes fertiges Essen mit.',
          'Die Kosten werden durch alle Teilnehmer fair geteilt.',
        ],
        correctIndex: 2,
        explanation: 'Die Kosten werden fair durch alle geteilt (ca. sechs Euro pro Person).',
      },
      {
        prompt: 'Was passiert, während die Gruppe zusammen kocht?',
        options: [
          'Alle sprechen Deutsch und lernen neue Wörter.',
          'Alle hören still Radio.',
          'Nur Herr Becker darf die Speisen zubereiten.',
        ],
        correctIndex: 0,
        explanation: 'Während gekocht wird, sprechen alle Deutsch und tauschen Geschichten aus.',
      },
      {
        prompt: 'Wann setzen sich alle gemeinsam zum Essen an den Tisch?',
        options: ['Um 18:00 Uhr', 'Um 19:30 Uhr', 'Um 21:00 Uhr'],
        correctIndex: 1,
        explanation: '„Um halb acht“ (19:30 Uhr) sitzen alle an einem langen Tisch.',
      },
    ]
  ),
  makeLesen2(
    'A2',
    'a2-lesen2-extra-verein',
    'Extraübung: Ein Ehrenamt im Sportverein',
    'Warum viele Deutsche in ihrer Freizeit freiwillig helfen',
    [
      'In Deutschland spielen Sportvereine eine wichtige Rolle im Alltag vieler Städte und Dörfer. Ob Fußball, Schwimmen, Tischtennis oder Turnen – fast alle Vereine funktionieren nur deshalb so gut, weil viele Mitglieder in ihrer Freizeit freiwillig und ohne Bezahlung mitarbeiten.',
      'Auch Jonas, ein 28-jähriger Bankkaufmann, engagiert sich jeden Dienstag- und Donnerstagnachmittag nach der Arbeit als Jugendtrainer in seinem Heimatverein. Er trainiert dort eine Gruppe von zwölf Mädchen und Jungen im Alter zwischen neun und elf Jahren.',
      'Am meisten freut sich Jonas, wenn schüchterne Kinder im Team mutiger werden, neue Freundschaften schließen und lernen, fair zu gewinnen oder auch einmal zu verlieren. Natürlich kostet das Training viel Zeit, aber der Verein übernimmt für ihn den Trainerschein.',
      'Außerdem organisiert Jonas zweimal im Jahr ein kleines Familienfest auf dem Sportplatz, bei dem Eltern Kuchen backen und miteinander ins Gespräch kommen. Für Jonas ist das Ehrenamt der beste Ausgleich zur ruhigen Arbeit am Computer.',
    ],
    [
      {
        prompt: 'Warum funktionieren viele Sportvereine in Deutschland so gut?',
        options: [
          'Weil viele Mitglieder freiwillig ohne Bezahlung helfen.',
          'Weil alle Trainer sehr hohe Gehälter bekommen.',
          'Weil die Vereine nur in großen Städten existieren.',
        ],
        correctIndex: 0,
        explanation: 'Viele Mitglieder arbeiten freiwillig und unbezahlt mit.',
      },
      {
        prompt: 'Was macht Jonas beruflich?',
        options: [
          'Er ist Lehrer in einer Grundschule.',
          'Er arbeitet als Bankkaufmann.',
          'Er ist professioneller Fußballspieler.',
        ],
        correctIndex: 1,
        explanation: 'Jonas ist ein 28-jähriger Bankkaufmann.',
      },
      {
        prompt: 'Wie alt sind die Kinder in Jonas’ Trainingsgruppe?',
        options: [
          'Zwischen sechs und acht Jahren',
          'Zwischen neun und elf Jahren',
          'Zwischen zwölf und sechzehn Jahren',
        ],
        correctIndex: 1,
        explanation: 'Die Kinder sind zwischen neun und elf Jahre alt.',
      },
      {
        prompt: 'Welche Unterstützung bekommt Jonas vom Verein?',
        options: [
          'Er bekommt ein kostenloses Auto.',
          'Der Verein bezahlt die Kosten für seinen Trainerschein.',
          'Er muss keinen Beitrag mehr bei der Bank zahlen.',
        ],
        correctIndex: 1,
        explanation: 'Der Verein übernimmt für ihn die Kosten für den Trainerschein.',
      },
      {
        prompt: 'Warum macht Jonas das Ehrenamt so viel Spaß?',
        options: [
          'Es ist ein guter Ausgleich zu seiner Arbeit am Computer.',
          'Er möchte dadurch bald in einer anderen Stadt wohnen.',
          'Er kann dort am Abend am Computer arbeiten.',
        ],
        correctIndex: 0,
        explanation: 'Es ist für ihn der beste Ausgleich zur Arbeit am Computer.',
      },
    ],
    true
  ),

  // ==========================================
  // A2 LESEN TEIL 3
  // ==========================================
  makeLesen3(
    'A2',
    'a2-lesen3-kurse',
    'Kurse & Workshops in der Volkshochschule',
    [
      { key: 'A', headline: 'Deutsch für den Beruf (A2+)', body: 'Telefonieren, kurze E-Mails schreiben und Kundengespräche üben. Di & Do 18:00–19:30 Uhr, 8 Wochen.' },
      { key: 'B', headline: 'Fotografie mit dem Smartphone', body: 'Bessere Porträts und Urlaubsfotos ohne teure Kamera. Samstag 10:00–15:00 Uhr, inkl. Stadtrundgang.' },
      { key: 'C', headline: 'Brot backen wie früher', body: 'Backkurs mit Sauerteig und Vollkornmehl. Freitag 17:00–21:00 Uhr, Schürze bitte mitbringen.' },
      { key: 'D', headline: 'Rückenfit nach der Arbeit', body: 'Sanfte Übungen gegen Verspannungen im Büroalltag. Montags 17:30–18:30 Uhr, Sportraum 2.' },
      { key: 'E', headline: 'Tabellenkalkulation Kompakt', body: 'Listen, einfache Formeln und Diagramme für Büro und Haushalt. Samstag und Sonntag je 4 Stunden.' },
      { key: 'F', headline: 'Spanisch für die Reise', body: 'Wichtige Sätze für Hotel, Restaurant und Einkauf in Spanien. Mittwochs 19:00–20:30 Uhr.' },
      { key: 'G', headline: 'Erste Hilfe im Alltag', body: 'Pflichtkurs für den Führerschein und sicheres Handeln bei Unfällen. Sonntag 9:00–16:30 Uhr.' },
      { key: 'H', headline: 'Nähen für Anfänger', body: 'Kissenbezüge und einfache Taschen mit der Nähmaschine nähen. Nähmaschinen sind im Raum vorhanden.' },
      { key: 'I', headline: 'Balkongarten & Kräuter', body: 'Tomaten, Basilikum und Minze auf kleinem Raum erfolgreich anbauen. Donnerstag 18:00–20:00 Uhr.' },
      { key: 'J', headline: 'Gitarre – Liedbegleitung', body: 'Bekannte Pop- und Volkslieder mit einfachen Akkorden spielen. Eigene Gitarre erforderlich.' },
      { key: 'K', headline: 'Bewerbungstraining Praxis', body: 'Lebenslauf prüfen, Anschreiben verbessern und kurze Vorstellungsgespräche üben. Freitag 14:00–18:00 Uhr.' },
      { key: 'L', headline: 'Schwimmen für Kinder', body: 'Schwimmkurs für Schulkinder ab 7 Jahren. Dienstags 15:30–16:15 Uhr im Lehrschwimmbecken.' },
    ],
    [
      { text: 'Sie suchen eine neue Arbeitsstelle und möchten Ihren Lebenslauf und Ihr Bewerbungsgespräch trainieren.', correctAd: 'K', explanation: 'Anzeige K (Bewerbungstraining Praxis) bietet genau das.' },
      { text: 'Sie möchten lernen, wie man mit dem eigenen Handy bessere Reisefotos macht.', correctAd: 'B', explanation: 'Anzeige B zeigt Fotografie mit dem Smartphone.' },
      { text: 'Sie machen bald Ihren Führerschein und brauchen dafür einen Erste-Hilfe-Kurs am Sonntag.', correctAd: 'G', explanation: 'Anzeige G ist der Erste-Hilfe-Pflichtkurs für den Führerschein am Sonntag.' },
      { text: 'Sie arbeiten viel am Computer und suchen am Montagabend leichte Übungen für Ihren Rücken.', correctAd: 'D', explanation: 'Anzeige D bietet montags um 17:30 Uhr Rückenfit nach der Arbeit.' },
      { text: 'Sie möchten im Sommer auf Ihrem kleinen Balkon frische Kräuter und Tomaten pflanzen.', correctAd: 'I', explanation: 'Anzeige I behandelt Balkongarten & Kräuter.' },
      { text: 'Sie möchten lernen, selbst Vollkornbrot zu backen.', correctAd: 'C', explanation: 'Anzeige C lehrt Brotbacken mit Sauerteig und Vollkornmehl.' },
      { text: 'Sie suchen einen Kurs für Japanisch, der am Freitagvormittag stattfindet.', correctAd: 'X', explanation: 'Es gibt keinen Japanischkurs im Angebot.' },
      { text: 'Sie möchten am Wochenende lernen, wie man am Computer Tabellen und Diagramme erstellt.', correctAd: 'E', explanation: 'Anzeige E vermittelt Tabellenkalkulation am Samstag und Sonntag.' },
      { text: 'Sie möchten nähen lernen, besitzen aber selbst keine Nähmaschine.', correctAd: 'H', explanation: 'Anzeige H stellt Nähmaschinen im Kursraum bereit.' },
      { text: 'Sie suchen einen Klavierkurs für fortgeschrittene Musiker.', correctAd: 'X', explanation: 'Es gibt nur einen Anfängerkurs für Gitarre, keinen Klavierkurs.' },
    ]
  ),
  makeLesen3(
    'A2',
    'a2-lesen3-wohnung',
    'Wohnungsanzeigen & Zimmervermittlung',
    [
      { key: 'A', headline: '2-Zimmer-Wohnung Zentrum', body: '54 qm, 3. Stock mit Aufzug, Einbauküche, kleiner Südbalkon. Miete 780 Euro warm. Keine Haustiere.' },
      { key: 'B', headline: 'WG-Zimmer für Studenten', body: '16 qm helles Zimmer in 3er-WG nahe der Universität. Küche und Bad gemeinsam. 390 Euro inkl. WLAN.' },
      { key: 'C', headline: 'Ruhiges Apartment im Grünen', body: '1-Zimmer-Apartment, 32 qm, Erdgeschoss mit kleiner Terrasse, direkt am Stadtwald. Hunde erlaubt. 520 Euro.' },
      { key: 'D', headline: 'Familienwohnung Nordstadt', body: '4 Zimmer, 98 qm, großes Wohnzimmer, Spielplatz im Hof, Nähe Grundschule. 1.150 Euro kalt.' },
      { key: 'E', headline: 'Möbliertes Zimmer auf Zeit', body: 'Für Praktikanten oder Berufstätige von Mai bis August. Bett, Schreibtisch, eigenes Bad. 480 Euro.' },
      { key: 'F', headline: 'Dachgeschoss mit Aussicht', body: '2,5 Zimmer, 65 qm, 4. Stock ohne Aufzug, frisch renoviert, große Fenster. 690 Euro warm.' },
      { key: 'G', headline: 'Haus mit großem Garten', body: 'Reihenhaus am Stadtrand, 5 Zimmer, Garage und Keller. Ideal für große Familien. 1.650 Euro.' },
      { key: 'H', headline: 'Günstige Wohnung für Paare', body: '2 Zimmer, 48 qm, 1. Stock, 5 Minuten bis zum Bahnhof, ohne Küche (muss mitgebracht werden). 590 Euro.' },
      { key: 'I', headline: 'Seniorenfreundlich wohnen', body: '2 Zimmer, 58 qm, barrierefrei im Erdgeschoss, breite Türen, Arzt und Supermarkt direkt gegenüber. 740 Euro.' },
      { key: 'J', headline: 'Büro oder Praxisfläche', body: '80 qm Gewerberaum im Stadtzentrum, 3 helle Räume, Wartezone und Teeküche. Keine Wohnnutzung.' },
      { key: 'K', headline: 'Tiefgaragen-Stellplatz', body: 'Sicherer Parkplatz für Pkw nahe dem Hauptbahnhof ab sofort zu vermieten. 75 Euro im Monat.' },
      { key: 'L', headline: 'Zimmer gegen Hilfe im Haushalt', body: 'Ältere Dame bietet kostenfreies Zimmer für Studentin gegen Einkaufshilfe und Gesellschaft.' },
    ],
    [
      { text: 'Sie machen für vier Monate ein Praktikum in der Stadt und suchen ein Zimmer mit Möbeln.', correctAd: 'E', explanation: 'Anzeige E bietet ein möbliertes Zimmer von Mai bis August.' },
      { text: 'Sie leben allein, haben einen kleinen Hund und wohnen gern ruhig in der Natur.', correctAd: 'C', explanation: 'Anzeige C liegt direkt am Stadtwald und erlaubt Hunde.' },
      { text: 'Ihr Großvater sucht eine barrierefreie Wohnung im Erdgeschoss in der Nähe von Geschäften.', correctAd: 'I', explanation: 'Anzeige I ist barrierefrei im Erdgeschoss nahe Arzt und Supermarkt.' },
      { text: 'Eine Familie mit zwei Kindern sucht eine Wohnung mit vier Zimmern nahe einer Grundschule.', correctAd: 'D', explanation: 'Anzeige D hat 4 Zimmer und liegt in Nähe einer Grundschule.' },
      { text: 'Sie studieren bald hier und suchen ein günstiges Zimmer in einer Wohngemeinschaft.', correctAd: 'B', explanation: 'Anzeige B ist ein 16-qm-WG-Zimmer nahe der Universität.' },
      { text: 'Sie suchen eine Wohnung im Zentrum mit Balkon und Aufzug, haben keine Haustiere.', correctAd: 'A', explanation: 'Anzeige A hat Aufzug, Balkon, Einbauküche und erlaubt keine Haustiere.' },
      { text: 'Sie suchen ein kleines Ferienhaus direkt am Meer für zwei Wochen im Juli.', correctAd: 'X', explanation: 'Es handelt sich nur um lokale Wohnungsangebote, keine Ferienhäuser am Meer.' },
      { text: 'Sie haben eigene Küchenmöbel und suchen eine günstige Zweizimmerwohnung nah am Bahnhof.', correctAd: 'H', explanation: 'Anzeige H ist 5 Minuten vom Bahnhof entfernt und wird ohne Küche vermietet.' },
      { text: 'Sie suchen einen sicheren Parkplatz für Ihr Auto in Bahnhofsnähe.', correctAd: 'K', explanation: 'Anzeige K vermietet einen Tiefgaragen-Stellplatz nahe Hauptbahnhof.' },
      { text: 'Sie möchten eine kostenlose Wohnung mit fünf Zimmern für Ihre Katze und zwei Hunde mieten.', correctAd: 'X', explanation: 'Kein Angebot passt auf eine kostenlose 5-Zimmer-Wohnung mit Tieren.' },
    ]
  ),
  makeLesen3(
    'A2',
    'a2-lesen3-reise',
    'Ausflüge & Unterkünfte am Wochenende',
    [
      { key: 'A', headline: 'Bauernhof Sonnental', body: 'Ferienwohnungen für Familien mit Kindern. Kühe füttern, Ponyreiten und großer Spielplatz.' },
      { key: 'B', headline: 'Jugendherberge Altstadt', body: 'Günstige Mehrbettzimmer für Schulklassen und junge Reisende. Frühstück inklusive, ab 26 Euro.' },
      { key: 'C', headline: 'Wellness-Hotel Waldruhe', body: 'Ruhige Zimmer nur für Erwachsene, große Sauna, Hallenbad und Massagen mitten im Wald.' },
      { key: 'D', headline: 'Campingplatz am See', body: 'Zeltplätze und Stellplätze für Wohnmobile direkt am Ufer. Bootsverleih und kleiner Laden.' },
      { key: 'E', headline: 'Geführte Radtour Elbe', body: 'Tagestour 45 km mit Leihfahrrad und Mittagspause am Fluss. Jeden Samstag ab 9:30 Uhr.' },
      { key: 'F', headline: 'Stadthotel Express', body: 'Modernes Business-Hotel 100 m vom Hauptbahnhof. Schnelles WLAN, früher Check-in ab 11 Uhr.' },
      { key: 'G', headline: 'Berghütte Adlerhorst', body: 'Einfache Übernachtung auf 1.800 m Höhe für geübte Wanderer. Nur zu Fuß erreichbar.' },
      { key: 'H', headline: 'Schiffsfahrt Rheinromantik', body: 'Dreistündige Fahrt vorbei an alten Burgen mit Mittagessen an Bord. Täglich um 11:00 Uhr.' },
      { key: 'I', headline: 'Weinprobe im Keller', body: 'Besichtigung eines alten Weinguts mit Verkostung von fünf regionalen Weinen. Ab 18 Jahren.' },
      { key: 'J', headline: 'Kletterpark Baumkrone', body: 'Spannende Kletterstrecken für Kinder und Erwachsene zwischen hohen Bäumen. Sicherung inklusive.' },
      { key: 'K', headline: 'Museumsschiff Elbe', body: 'Besichtigen Sie ein historisches Schiff von innen. Täglich 10–17 Uhr, Eintritt 6 Euro.' },
      { key: 'L', headline: 'Busreise nach Prag', body: 'Wochenendfahrt Freitag bis Sonntag inklusive Stadtführung und 2 Hotelübernachtungen, 189 Euro.' },
    ],
    [
      { text: 'Sie fahren mit Ihren zwei Kindern aufs Land, damit sie Tiere füttern und auf Ponys reiten können.', correctAd: 'A', explanation: 'Anzeige A (Bauernhof Sonnental) bietet Kühe füttern und Ponyreiten.' },
      { text: 'Sie suchen ein ruhiges Hotel mit Sauna, in dem es keine Kinder gibt.', correctAd: 'C', explanation: 'Anzeige C richtet sich nur an Erwachsene mit Sauna und Hallenbad.' },
      { text: 'Sie reisen mit einem Wohnmobil und möchten direkt am Wasser übernachten.', correctAd: 'D', explanation: 'Anzeige D bietet Stellplätze für Wohnmobile direkt am See.' },
      { text: 'Sie möchten am Samstag eine begleitete Radtour machen, besitzen aber vor Ort kein Fahrrad.', correctAd: 'E', explanation: 'Anzeige E bietet eine geführte Radtour mit Leihfahrrad am Samstag.' },
      { text: 'Sie reisen geschäftlich mit dem Zug an und brauchen ein Hotel gleich am Hauptbahnhof.', correctAd: 'F', explanation: 'Anzeige F liegt 100 m vom Hauptbahnhof entfernt.' },
      { text: 'Sie möchten ein ganzes Wochenende mit dem Bus nach Prag fahren.', correctAd: 'L', explanation: 'Anzeige L ist die Wochenend-Busreise nach Prag.' },
      { text: 'Sie möchten auf einem Schiff fahren und während der Fahrt etwas zu Mittag essen.', correctAd: 'H', explanation: 'Anzeige H kombiniert Schiffsfahrt mit Mittagessen an Bord.' },
      { text: 'Sie suchen eine kostenlose Flugreise für eine Woche nach Italien.', correctAd: 'X', explanation: 'Es gibt keine kostenlosen Flugreisen.' },
      { text: 'Sie suchen für Ihre Schulklasse eine preiswerte Übernachtung in der Altstadt.', correctAd: 'B', explanation: 'Anzeige B (Jugendherberge) bietet günstige Zimmer für Schulklassen.' },
      { text: 'Sie möchten am Sonntag einen privaten Tauchkurs im Ozean buchen.', correctAd: 'X', explanation: 'Es gibt kein Tauchkurs-Angebot.' },
    ]
  ),
  makeLesen3(
    'A2',
    'a2-lesen3-extra-flohmarkt',
    'Extraübung: Kleinanzeigen & Nachbarschaft',
    [
      { key: 'A', headline: 'Suche Nachhilfe in Mathe', body: 'Für unseren Sohn (6. Klasse). Einmal pro Woche nachmittags, wir zahlen 15 Euro pro Stunde.' },
      { key: 'B', headline: 'Verkaufe Damenfahrrad', body: '28 Zoll, 7 Gänge, Korb vorn, Licht funktioniert. Sehr guter Zustand, Festpreis 140 Euro.' },
      { key: 'C', headline: 'Babysitterin am Wochenende', body: 'Zuverlässige Studentin (22) betreut abends gern Ihre Kinder. Erfahrung und Referenzen vorhanden.' },
      { key: 'D', headline: 'Verschenke Bücherkiste', body: 'Ca. 30 deutsche Krimis und Romane kostenlos an Selbstabholer in der Gartenstraße.' },
      { key: 'E', headline: 'Umzugshelfer mit Transporter', body: 'Fahre kleine Möbel oder Kartons am Samstag innerhalb der Stadt. Günstig nach Absprache.' },
      { key: 'F', headline: 'Kater vermisst!', body: 'Seit Dienstagabend vermissen wir unseren roten Kater „Leo“ im Westviertel. Bitte melden!' },
      { key: 'G', headline: 'Tandempartner gesucht', body: 'Ich spreche Spanisch und möchte zweimal pro Woche auf Deutsch spazieren und sprechen.' },
      { key: 'H', headline: 'Schreibtisch aus Holz', body: 'Stabiler Bürotisch (140 x 70 cm) mit drei Schubladen wegen Umzug für 65 Euro zu verkaufen.' },
      { key: 'I', headline: 'Hundebetreuung tagsüber', body: 'Gehe während Ihrer Arbeitszeit mittags 45 Minuten mit Ihrem Hund spazieren. Pro Tag 12 Euro.' },
      { key: 'J', headline: 'Gitarre für Kinder', body: 'Kleine Konzertgitarre inkl. Tasche für Kinder von 7–10 Jahren. Kaum benutzt, 45 Euro.' },
      { key: 'K', headline: 'Suche Putzhilfe (m/w/d)', body: 'Für unsere 3-Zimmer-Wohnung jeden Freitagvormittag 3 Stunden. Faire Bezahlung.' },
      { key: 'L', headline: 'Flohmarkt am Park', body: 'Diesen Sonntag von 8:00 bis 14:00 Uhr. Kleidung, Spielzeug und Geschirr bei trockenem Wetter.' },
    ],
    [
      { text: 'Sie ziehen bald um und brauchen am Samstag jemanden mit einem großen Auto für Ihre Kartons.', correctAd: 'E', explanation: 'Anzeige E bietet Umzugshilfe mit Transporter am Samstag.' },
      { text: 'Sie lesen gern deutsche Romane und möchten kein Geld dafür ausgeben.', correctAd: 'D', explanation: 'Anzeige D verschenkt eine Kiste mit ca. 30 deutschen Krimis und Romanen.' },
      { text: 'Sie arbeiten bis 18 Uhr und suchen jemanden, der mittags mit Ihrem Hund ausgeht.', correctAd: 'I', explanation: 'Anzeige I geht mittags 45 Minuten mit dem Hund spazieren.' },
      { text: 'Sie suchen ein gebrauchtes Fahrrad für Ihre Fahrten in der Stadt.', correctAd: 'B', explanation: 'Anzeige B verkauft ein Damenfahrrad in sehr gutem Zustand.' },
      { text: 'Sie möchten am Samstagabend ins Theater gehen und brauchen jemanden für Ihre kleinen Kinder.', correctAd: 'C', explanation: 'Anzeige C bietet Kinderbetreuung am Wochenende.' },
      { text: 'Sie suchen einen neuen Tisch zum Lernen und Arbeiten für Ihr Zimmer.', correctAd: 'H', explanation: 'Anzeige H verkauft einen stabilen Holz-Schreibtisch.' },
      { text: 'Sie möchten Spanisch sprechen üben und dafür jemandem beim Deutschlernen helfen.', correctAd: 'G', explanation: 'Anzeige G sucht einen Tandempartner für Spanisch und Deutsch.' },
      { text: 'Sie möchten ein neues Auto direkt vom Hersteller kaufen.', correctAd: 'X', explanation: 'Es wird kein Auto verkauft.' },
      { text: 'Sie verdienen sich gern etwas Geld, indem Sie freitags eine Wohnung reinigen.', correctAd: 'K', explanation: 'Anzeige K sucht eine Putzhilfe für Freitagvormittag.' },
      { text: 'Sie suchen ein Klavier kostenlos zum Abholen.', correctAd: 'X', explanation: 'Es wird nur eine Kindergitarre für 45 Euro angeboten, kein kostenloses Klavier.' },
    ],
    true
  ),

  // ==========================================
  // A2 SPRACHBAUSTEINE TEIL 1
  // ==========================================
  makeSb1(
    'A2',
    'a2-sb1-ausflug',
    'Liebe Sara — Ausflug in die Berge',
    'Liebe Sara,',
    [
      'wie war deine Woche? Ich hoffe, du hattest {{1}} viel Stress im Büro. Ich schreibe dir heute, {{2}} ich eine schöne Idee für das nächste Wochenende habe.',
      'Mein Bruder und ich möchten am Sonntag einen Ausflug {{3}} die Berge machen. Wir nehmen früh um acht Uhr {{4}} Zug nach Garmisch und wollen dort eine leichte Wanderung unternehmen.',
      'Hast du Lust, mitzukommen? Es wäre toll, {{5}} wir wieder einmal den ganzen Tag zusammen verbringen könnten. Oben auf dem Berg gibt {{6}} eine gemütliche Hütte, wo wir zu Mittag essen wollen.',
      'Bitte zieh feste Schuhe {{7}} und vergiss eine warme Jacke nicht, weil es oben oft windig {{8}}. Sag mir bitte bis Freitag Bescheid, {{9}} ich auch eine Fahrkarte für dich kaufen {{10}}.',
    ],
    'Liebe Grüße\ndeine Hannah',
    [
      { number: 1, options: ['nicht zu', 'keinen zu', 'nie zu'], correctIndex: 0, explanation: 'Gradpartikel vor „viel“: „nicht zu viel Stress“.' },
      { number: 2, options: ['weil', 'denn', 'obwohl'], correctIndex: 0, explanation: 'Nebensatz (Verb „habe“ am Ende) -> Konjunktion „weil“.' },
      { number: 3, options: ['in', 'auf', 'nach'], correctIndex: 0, explanation: 'Richtung mit Akkusativ Plural: „in die Berge“.' },
      { number: 4, options: ['den', 'der', 'dem'], correctIndex: 0, explanation: 'Akkusativ maskulin („der Zug“): „den Zug“.' },
      { number: 5, options: ['wenn', 'wann', 'als'], correctIndex: 0, explanation: 'Bedingung/Wunsch in der Gegenwart/Zukunft: „wenn“.' },
      { number: 6, options: ['es', 'man', 'sich'], correctIndex: 0, explanation: 'Unpersönlicher Ausdruck: „es gibt“.' },
      { number: 7, options: ['an', 'auf', 'mit'], correctIndex: 0, explanation: 'Trennbares Verb „anziehen“ -> „zieh feste Schuhe an“.' },
      { number: 8, options: ['ist', 'sind', 'wird'], correctIndex: 0, explanation: '3. Person Singular zu „es“: „windig ist“.' },
      { number: 9, options: ['damit', 'dass', 'ob'], correctIndex: 0, explanation: 'Zweck/Absicht (Nebensatz): „damit ich kaufen kann“.' },
      { number: 10, options: ['kann', 'können', 'darfst'], correctIndex: 0, explanation: '1. Person Singular zu „ich“: „kann“.' },
    ]
  ),
  makeSb1(
    'A2',
    'a2-sb1-praktikum',
    'Lieber Jonas — Mein neues Praktikum',
    'Lieber Jonas,',
    [
      'ich wollte dir schon längst schreiben, aber in den letzten Tagen {{1}} ich leider kaum Zeit. Seit Montag mache ich nämlich ein Praktikum {{2}} einer kleinen Designagentur.',
      'Am ersten Tag war ich ziemlich nervös, {{3}} alle Kolleginnen und Kollegen waren sofort sehr freundlich zu mir. Mein Chef hat {{4}} gleich am Vormittag alle Räume gezeigt.',
      'Jetzt darf ich schon bei einem richtigen Projekt mitarbeiten und erste Entwürfe {{5}} den Computer erstellen. Die Arbeit gefällt mir viel besser, {{6}} ich gedacht habe.',
      'Jeden Mittag gehen wir zusammen in ein kleines Bistro um die Ecke, {{7}} dort das Essen sehr frisch und günstig ist. Abends komme ich zwar müde {{8}} Hause, aber ich freue mich jeden Morgen {{9}} den nächsten Tag. Am Wochenende treffen wir {{10}} gern!',
    ],
    'Bis Samstag\ndein Leon',
    [
      { number: 1, options: ['hatte', 'habe', 'bin'], correctIndex: 0, explanation: 'Präteritum in der Vergangenheit („in den letzten Tagen“): „hatte“.' },
      { number: 2, options: ['bei', 'zu', 'auf'], correctIndex: 0, explanation: 'Arbeitsstelle/Firma: „bei einer Designagentur“.' },
      { number: 3, options: ['aber', 'sondern', 'deshalb'], correctIndex: 0, explanation: 'Gegensatz nach positivem Satz: „aber“.' },
      { number: 4, options: ['mir', 'mich', 'ich'], correctIndex: 0, explanation: 'Dativobjekt zu „zeigen“ (Wem?): „hat mir gezeigt“.' },
      { number: 5, options: ['am', 'im', 'zum'], correctIndex: 0, explanation: 'Gerät/Arbeitsmittel: „am (= an dem) Computer“.' },
      { number: 6, options: ['als', 'wie', 'so'], correctIndex: 0, explanation: 'Komparativ „viel besser“ erfordert „als“.' },
      { number: 7, options: ['weil', 'aber', 'denn'], correctIndex: 0, explanation: 'Kausaler Nebensatz mit Verb am Ende („ist“): „weil“.' },
      { number: 8, options: ['nach', 'zu', 'in'], correctIndex: 0, explanation: 'Feste Wendung für Richtung: „nach Hause“.' },
      { number: 9, options: ['auf', 'über', 'für'], correctIndex: 0, explanation: '„sich freuen auf“ + Akkusativ für etwas Zukünftiges.' },
      { number: 10, options: ['uns', 'euch', 'sich'], correctIndex: 0, explanation: '1. Person Plural („wir“): „treffen wir uns“.' },
    ]
  ),
  makeSb1(
    'A2',
    'a2-sb1-geburtstag',
    'Liebe Mia — Einladung zum Grillfest',
    'Liebe Mia,',
    [
      'am kommenden Samstag wird mein Mann vierzig Jahre alt, und wir möchten diesen besonderen Tag {{1}} unseren Freunden feiern. Deshalb laden wir dich und deinen Partner {{2}} zu unserem Grillfest ein.',
      'Wir beginnen um 17:00 Uhr in unserem Garten. Wenn das Wetter schön bleibt, sitzen wir bis spät {{3}} die Nacht draußen. Falls es doch regnen {{4}}, haben wir genug Platz im Wohnzimmer.',
      'Für Würstchen, Steaks und kalte Getränke ist schon gesorgt. Vielleicht könntest du {{5}} kleinen Salat mitbringen? Das wäre eine große Hilfe {{6}} mich.',
      'Von der S-Bahn-Station „Lindenhof“ sind es nur fünf Minuten bis {{7}} uns. Wenn du Fragen zum Weg {{8}}, schreib mir einfach eine Nachricht. Wir würden {{9}} wirklich sehr freuen, {{10}} ihr dabei seid!',
    ],
    'Herzliche Grüße\ndeine Nadine',
    [
      { number: 1, options: ['mit', 'bei', 'von'], correctIndex: 0, explanation: 'Gemeinsamkeit: „mit unseren Freunden feiern“.' },
      { number: 2, options: ['herzlich', 'freundlich', 'richtig'], correctIndex: 0, explanation: 'Typische Formel: „herzlich einladen“.' },
      { number: 3, options: ['in', 'auf', 'an'], correctIndex: 0, explanation: 'Wendung: „bis spät in die Nacht“.' },
      { number: 4, options: ['sollte', 'wird', 'muss'], correctIndex: 0, explanation: 'Höfliche Eventualität im Konditionalsatz: „Falls es doch regnen sollte“.' },
      { number: 5, options: ['einen', 'ein', 'eine'], correctIndex: 0, explanation: 'Akkusativ maskulin („der Salat“): „einen kleinen Salat“.' },
      { number: 6, options: ['für', 'gegen', 'ohne'], correctIndex: 0, explanation: '„eine Hilfe für mich“.' },
      { number: 7, options: ['zu', 'nach', 'bei'], correctIndex: 0, explanation: 'Richtung zu Personen: „bis zu uns“.' },
      { number: 8, options: ['hast', 'habt', 'hättest'], correctIndex: 0, explanation: '2. Person Singular („du“): „hast“.' },
      { number: 9, options: ['uns', 'mich', 'euch'], correctIndex: 0, explanation: '1. Person Plural („wir“): „Wir würden uns freuen“.' },
      { number: 10, options: ['wenn', 'dass', 'ob'], correctIndex: 0, explanation: 'Bedingung nach „sich freuen“: „wenn ihr dabei seid“.' },
    ]
  ),
  makeSb1(
    'A2',
    'a2-sb1-extra-bahn',
    'Extraübung: Fundsache im Zug melden',
    'Sehr geehrte Damen und Herren,',
    [
      'gestern Nachmittag bin ich mit dem Regionalexpress um 15:10 Uhr {{1}} Köln nach Düsseldorf gefahren. Leider habe ich {{2}} Aussteigen meinen dunklen Rucksack im Wagen 3 vergessen.',
      'Der Rucksack stand oben in {{3}} Gepäckablage direkt über Platz 42. Im Rucksack befinden {{4}} ein graues Notizbuch, ein Schlüsselbund mit rotem Anhänger {{5}} meine Brille.',
      'Ich habe schon am Bahnhof in Düsseldorf nachgefragt, aber {{6}} wurde dort noch nichts abgegeben. Könnten Sie bitte in {{7}} zentralen Fundbüro nachsehen, ob der Rucksack gefunden wurde?',
      'Sie erreichen mich tagsüber unter {{8}} Telefonnummer 0176-4455889 oder per E-Mail. Ich kann den Rucksack jederzeit persönlich abholen, {{9}} er gefunden wird. Vielen Dank {{10}} Ihre Mühe!',
    ],
    'Mit freundlichen Grüßen\nDaniela Vogt',
    [
      { number: 1, options: ['von', 'aus', 'seit'], correctIndex: 0, explanation: 'Streckenangabe „von ... nach“: „von Köln nach Düsseldorf“.' },
      { number: 2, options: ['beim', 'zum', 'vom'], correctIndex: 0, explanation: 'Gleichzeitige Handlung: „beim (= bei dem) Aussteigen“.' },
      { number: 3, options: ['der', 'die', 'dem'], correctIndex: 0, explanation: 'Dativ feminin („die Gepäckablage“): „in der Gepäckablage“.' },
      { number: 4, options: ['sich', 'es', 'sie'], correctIndex: 0, explanation: 'Reflexivverb „sich befinden“: „befinden sich“.' },
      { number: 5, options: ['und', 'oder', 'sondern'], correctIndex: 0, explanation: 'Aufzählung am Ende: „und meine Brille“.' },
      { number: 6, options: ['leider', 'gern', 'sofort'], correctIndex: 0, explanation: 'Bedauern über negatives Ergebnis: „leider“.' },
      { number: 7, options: ['Ihrem', 'Ihren', 'Ihrer'], correctIndex: 0, explanation: 'Dativ neutrum („das Fundbüro“): „in Ihrem zentralen Fundbüro“.' },
      { number: 8, options: ['der', 'die', 'dem'], correctIndex: 0, explanation: 'Dativ feminin („die Telefonnummer“): „unter der Telefonnummer“.' },
      { number: 9, options: ['sobald', 'bevor', 'während'], correctIndex: 0, explanation: 'Zeitlicher Anschluss: „sobald er gefunden wird“.' },
      { number: 10, options: ['für', 'über', 'wegen'], correctIndex: 0, explanation: '„Vielen Dank für Ihre Mühe!“' },
    ],
    true
  ),

  // ==========================================
  // A2 SPRACHBAUSTEINE TEIL 2
  // ==========================================
  makeSb2(
    'A2',
    'a2-sb2-tagesablauf',
    'Ein ganz normaler Arbeitstag',
    [
      'Mein Wecker klingelt jeden Morgen pünktlich um sechs Uhr dreißig. Nach dem Aufstehen dusche ich schnell und bereite mir in der {{1}} ein gesundes Frühstück mit Haferflocken und Obst zu.',
      'Um sieben Uhr fünfzehn verlasse ich die {{2}} und gehe zur Haltestelle. Die Straßenbahn ist morgens meistens ziemlich {{3}}, sodass ich oft stehen muss. Gegen acht Uhr komme ich im {{4}} an.',
      'Zuerst schalte ich meinen Computer ein, lese die neuen {{5}} und trinke eine Tasse Kaffee mit meinen Kollegen. Am Vormittag haben wir meist eine kurze {{6}}, um die Aufgaben des Tages zu verteilen.',
      'Um zwölf Uhr dreißig mache ich eine halbe Stunde {{7}} und esse ein warmes Gericht in der Kantine. Nach Feierabend um siebzehn Uhr gehe ich noch zweimal pro Woche ins {{8}}, um etwas für meine {{9}} zu tun. Abends entspanne ich mich auf dem {{10}}.',
    ],
    [
      'Küche',
      'Wohnung',
      'voll',
      'Büro',
      'E-Mails',
      'Besprechung',
      'Pause',
      'Fitnessstudio',
      'Gesundheit',
      'Sofa',
      'Bahnhof',
      'teuer',
      'Urlaub',
      'lesen',
      'Kühlschrank',
    ],
    {
      1: 'Küche',
      2: 'Wohnung',
      3: 'voll',
      4: 'Büro',
      5: 'E-Mails',
      6: 'Besprechung',
      7: 'Pause',
      8: 'Fitnessstudio',
      9: 'Gesundheit',
      10: 'Sofa',
    },
    {
      1: 'Raum zum Frühstück zubereiten: „Küche“.',
      2: 'Man verlässt morgens die „Wohnung“.',
      3: 'Wenn viele Menschen fahren, ist die Bahn „voll“.',
      4: 'Arbeitsplatz mit Computer: „Büro“.',
      5: 'Am Computer liest man morgens „E-Mails“.',
      6: 'Kurzes Treffen im Team: „Besprechung“.',
      7: 'Mittagszeit zum Essen: „Pause“.',
      8: 'Ort für Sport am Abend: „Fitnessstudio“.',
      9: 'Sport tut man für seine „Gesundheit“.',
      10: 'Zum Entspannen zu Hause sitzt man auf dem „Sofa“.',
    }
  ),
  makeSb2(
    'A2',
    'a2-sb2-reisen',
    'Urlaubsplanung im Sommer',
    [
      'Jedes Jahr im Frühling beginnt unsere Familie mit der {{1}} für den Sommerurlaub. Mein Mann möchte am liebsten in die Berge fahren, weil man dort wunderbar {{2}} kann.',
      'Unsere Kinder wünschen sich dagegen einen {{3}} direkt am Meer, damit sie den ganzen Tag im Sand spielen und {{4}} können. Deshalb suchen wir oft nach einem Kompromiss.',
      'In diesem Jahr haben wir ein kleines Ferienhaus an einem großen {{5}} in Österreich gebucht. Dort gibt es sowohl hohes Gebirge als auch sauberes {{6}} zum Baden.',
      'Vor der Abfahrt schreiben wir immer eine lange {{7}}, damit wir weder die Badesachen noch die {{8}} vergessen. Da wir die Zimmer schon früh {{9}} haben, war der Preis für das Haus sehr {{10}}.',
    ],
    [
      'Planung',
      'wandern',
      'Strand',
      'schwimmen',
      'See',
      'Wasser',
      'Checkliste',
      'Reisepässe',
      'reserviert',
      'günstig',
      'Flughafen',
      'schreiben',
      'Winter',
      'Krankenhaus',
      'laut',
    ],
    {
      1: 'Planung',
      2: 'wandern',
      3: 'Strand',
      4: 'schwimmen',
      5: 'See',
      6: 'Wasser',
      7: 'Checkliste',
      8: 'Reisepässe',
      9: 'reserviert',
      10: 'günstig',
    },
    {
      1: 'Vorbereitung vor dem Urlaub: „Planung“.',
      2: 'Typische Aktivität in den Bergen: „wandern“.',
      3: 'Ort am Meer mit Sand: „Strand“.',
      4: 'Aktivität im Meer: „schwimmen“.',
      5: 'Gewässer in Österreich neben Bergen: „See“.',
      6: 'Im See badet man im sauberen „Wasser“.',
      7: 'Liste gegen Vergessen: „Checkliste“.',
      8: 'Wichtige Reisedokumente: „Reisepässe“.',
      9: 'Partizip II für Buchung: „reserviert“.',
      10: 'Niedriger Preis bei früher Buchung: „günstig“.',
    }
  ),
  makeSb2(
    'A2',
    'a2-sb2-sprachen',
    'Tipps zum Deutschlernen im Alltag',
    [
      'Viele Menschen glauben, dass man eine neue {{1}} nur im Klassenzimmer mit einem dicken Lehrbuch lernen kann. Dabei hilft der Alltag oft viel mehr, wenn man aufmerksam bleibt.',
      'Wer jeden Tag nur fünfzehn Minuten ein einfaches deutsches {{2}} hört oder einen kurzen Podcast beim Kochen einschaltet, gewöhnt sich schnell an die {{3}} und den Rhythmus.',
      'Sehr nützlich sind auch kleine {{4}} mit neuen Wörtern am Badezimmerspiegel oder am Kühlschrank. So wiederholt man schwierige {{5}} ganz nebenbei beim Zähneputzen.',
      'Außerdem sollte man keine {{6}} vor kleinen Fehlern haben. Im Supermarkt, beim Bäcker oder im {{7}} freuen sich die meisten Leute über ein freundliches {{8}} auf Deutsch. Jedes kleine {{9}} bringt mehr {{10}} für die nächste Prüfung.',
    ],
    [
      'Sprache',
      'Lied',
      'Aussprache',
      'Zettel',
      'Vokabeln',
      'Angst',
      'Verein',
      'Gespräch',
      'Üben',
      'Sicherheit',
      'Koffer',
      'Regen',
      'schlafen',
      'kalt',
      'Fenster',
    ],
    {
      1: 'Sprache',
      2: 'Lied',
      3: 'Aussprache',
      4: 'Zettel',
      5: 'Vokabeln',
      6: 'Angst',
      7: 'Verein',
      8: 'Gespräch',
      9: 'Üben',
      10: 'Sicherheit',
    },
    {
      1: 'Lerngegenstand: „eine neue Sprache“.',
      2: 'Was man hören kann neben Podcast: „ein Lied“.',
      3: 'Zusammen mit Rhythmus beim Hören: „Aussprache“.',
      4: 'Kleine Papiernotizen am Spiegel: „Zettel“.',
      5: 'Neue Wörter beim Lernen: „Vokabeln“.',
      6: 'Wendung: „keine Angst vor Fehlern haben“.',
      7: 'Alltagsort neben Bäcker/Supermarkt: „Verein“.',
      8: 'Kurzer Austausch mit anderen: „Gespräch“.',
      9: 'Substantiviertes Verb: „Jedes kleine Üben“.',
      10: 'Ergebnis des Übens: „mehr Sicherheit“.',
    }
  ),
  makeSb2(
    'A2',
    'a2-sb2-extra-umwelt',
    'Extraübung: Mülltrennung und Recycling zu Hause',
    [
      'In Deutschland achten viele Haushalte sehr genau darauf, ihren {{1}} richtig zu trennen. Vor fast jedem Mehrfamilienhaus stehen verschiedene bunte {{2}}, die regelmäßig abgeholt werden.',
      'Zeitungen, alte Hefte und kleine Kartons gehören in die blaue {{3}}. Joghurtbecher, leere Milchpackungen und Dosen aus Metall kommen dagegen in den gelben {{4}}.',
      'Gemüsereste, Kaffeesatz und Schalen von Bananen sammelt man am besten in einem kleinen Eimer für {{5}}. Daraus entsteht später wertvolle Erde für {{6}} und Gärten.',
      'Leere Flaschen aus Glas wirft man nach {{7}} sortiert in große Container an der Straße. Für viele Plastikflaschen bekommt man im Supermarkt sogar {{8}} zurück. Wer beim Einkaufen eine eigene {{9}} benutzt, vermeidet unnötigen {{10}}.',
    ],
    [
      'Müll',
      'Tonnen',
      'Papiertonne',
      'Sack',
      'Biomüll',
      'Parks',
      'Farben',
      'Pfand',
      'Stofftasche',
      'Abfall',
      'Urlaub',
      'Zucker',
      'singen',
      'Schnee',
      'Bleistift',
    ],
    {
      1: 'Müll',
      2: 'Tonnen',
      3: 'Papiertonne',
      4: 'Sack',
      5: 'Biomüll',
      6: 'Parks',
      7: 'Farben',
      8: 'Pfand',
      9: 'Stofftasche',
      10: 'Abfall',
    },
    {
      1: 'Thema des Textes: „Müll richtig trennen“.',
      2: 'Sammelbehälter vor dem Haus: „Tonnen“.',
      3: 'Für Zeitungen und Kartons: „blaue Papiertonne“.',
      4: 'Typischer Begriff in Deutschland: „gelber Sack“.',
      5: 'Organische Reste gehören zum „Biomüll“.',
      6: 'Ort für Erde/Kompost neben Gärten: „Parks“.',
      7: 'Altglas wird nach „Farben“ (weiß, grün, braun) sortiert.',
      8: 'Rückgeld für Flaschen: „Pfand“.',
      9: 'Wiederverwendbare Einkaufstasche: „Stofftasche“.',
      10: 'Synonym zu Müll am Textende: „Abfall“.',
    },
    true
  ),

  // ==========================================
  // A2 SCHREIBEN
  // ==========================================
  {
    id: 'a2-schreiben-party',
    level: 'A2',
    category: 'schreiben',
    title: 'Einladung zum Umzugsfest beantworten',
    taskType: 'Schreiben A2: Persönliche E-Mail',
    durationMinutes: 25,
    minWords: 80,
    flyerTitle: 'Aufgabe: Antwort auf eine Einladung',
    flyerParagraphs: [
      'Ihre Freundin Carla ist in eine neue Wohnung umgezogen und lädt Sie am nächsten Samstag um 18:00 Uhr zu einem kleinen Umzugsfest ein.',
    ],
    flyerContact: 'Empfängerin: Carla Neumann · carla@beispiel.de',
    promptIntro: 'Schreiben Sie Carla eine freundliche E-Mail (mindestens 80 Wörter).',
    bulletInstruction: 'Gehen Sie auf alle vier Punkte ein:',
    bullets: [
      'Bedanken Sie sich für die Einladung und sagen Sie zu.',
      'Fragen Sie nach der neuen Adresse und dem Weg vom Bahnhof.',
      'Bieten Sie an, etwas zu essen oder zu trinken mitzubringen.',
      'Fragen Sie, ob Sie noch einen Freund oder Ihre Schwester mitbringen dürfen.',
    ],
    closingReminder:
      'Achten Sie auf eine passende Anrede, alle vier Leitpunkte und eine freundliche Grußformel.',
    expectedKeywords: ['Einladung', 'Wohnung', 'Adresse', 'mitbringen', 'Samstag'],
    sampleLetter: `Betreff: Deine Einladung zum Umzugsfest am Samstag

Liebe Carla,

vielen Dank für deine liebe Einladung zu deinem Umzugsfest! Ich gratuliere dir herzlich zu deiner neuen Wohnung und komme am nächsten Samstag um 18 Uhr sehr gern vorbei.

Kannst du mir bitte noch deine genaue neue Adresse schicken? Ich fahre mit der S-Bahn und möchte wissen, wie ich vom Bahnhof am besten zu dir komme.

Ich möchte dir gern helfen und einen frischen Kartoffelsalat oder Getränke mitbringen. Sag mir einfach, was du noch brauchst. Darf ich vielleicht auch meine Schwester Sara mitbringen? Sie würde sich sehr freuen, dich wiederzusehen.

Bis Samstag und liebe Grüße
dein Tariq`,
  },
  {
    id: 'a2-schreiben-kurswechsel',
    level: 'A2',
    category: 'schreiben',
    title: 'E-Mail an die Sprachschule (Kurswechsel)',
    taskType: 'Schreiben A2: Halbformelle E-Mail',
    durationMinutes: 25,
    minWords: 80,
    flyerTitle: 'Aufgabe: Bitte um Wechsel der Kurszeit',
    flyerParagraphs: [
      'Sie besuchen aktuell den A2-Kurs am Vormittag. Ab nächstem Monat haben Sie eine neue Arbeitsstelle und müssen vormittags arbeiten. Deshalb möchten Sie in den Abendkurs wechseln.',
    ],
    flyerContact: 'Empfänger: Sprachschule Fokus · Herr Richter · buero@fokus-schule.de',
    promptIntro: 'Schreiben Sie eine höfliche E-Mail an Herrn Richter im Kursbüro.',
    bulletInstruction: 'Gehen Sie auf alle vier Punkte ein:',
    bullets: [
      'Warum können Sie nicht mehr am Vormittag zum Kurs kommen?',
      'In welchen Kurs möchten Sie ab nächstem Monat wechseln?',
      'Fragen Sie, an welchen Tagen und um wie viel Uhr der Abendkurs stattfindet.',
      'Fragen Sie, ob im Abendkurs noch ein Platz frei ist und ob Sie ein neues Buch brauchen.',
    ],
    closingReminder:
      'Verwenden Sie eine höfliche Anrede („Sehr geehrter Herr Richter,“) und „Mit freundlichen Grüßen“.',
    expectedKeywords: ['Arbeitsstelle', 'Vormittag', 'Abendkurs', 'Platz', 'Grüße'],
    sampleLetter: `Betreff: Wechsel in den A2-Abendkurs ab nächstem Monat

Sehr geehrter Herr Richter,

ich besuche zurzeit Ihren Deutschkurs A2 am Vormittag. Ab dem nächsten Monat fange ich jedoch eine neue Arbeitsstelle an und kann vormittags leider nicht mehr in den Unterricht kommen.

Deshalb möchte ich Sie fragen, ob ich ab nächstem Monat in den Abendkurs wechseln kann. An welchen Wochentagen und um wie viel Uhr findet der A2-Abendkurs genau statt?

Außerdem möchte ich gern wissen, ob dort noch ein Platz für mich frei ist und ob wir dasselbe Lehrbuch weiter benutzen.

Vielen Dank für Ihre Hilfe!

Mit freundlichen Grüßen
Nadia Al-Mansoor`,
  },
  {
    id: 'a2-schreiben-extra-urlaub',
    level: 'A2',
    category: 'schreiben',
    isExtra: true,
    title: 'Extraübung: Ferienwohnung am Meer anfragen',
    taskType: 'Schreiben A2: Formelle Anfrage',
    durationMinutes: 25,
    minWords: 80,
    flyerTitle: 'Aufgabe: Anfrage für eine Ferienwohnung auf Rügen',
    flyerParagraphs: [
      'Sie möchten mit Ihrer Familie (zwei Erwachsene und ein Kind) im Juli für eine Woche eine Ferienwohnung an der Ostsee mieten.',
    ],
    flyerContact: 'Empfänger: Ferienhaus Ostseeblick · Frau Möller · kontakt@ostseeblick.de',
    promptIntro: 'Schreiben Sie Frau Möller eine Anfrage per E-Mail.',
    bulletInstruction: 'Gehen Sie auf alle vier Punkte ein:',
    bullets: [
      'Wann und mit wie vielen Personen möchten Sie reisen?',
      'Wie weit ist die Wohnung vom Strand und vom Supermarkt entfernt?',
      'Fragen Sie, ob WLAN und ein Parkplatz für Ihr Auto vorhanden sind.',
      'Fragen Sie nach dem Gesamtpreis für eine Woche.',
    ],
    closingReminder: 'Achten Sie auf Datum, Betreff, höfliche Anrede und Grußformel.',
    expectedKeywords: ['Juli', 'Personen', 'Strand', 'Parkplatz', 'Preis'],
    sampleLetter: `Betreff: Anfrage für eine Ferienwohnung vom 12. bis 19. Juli

Sehr geehrte Frau Möller,

meine Familie und ich (zwei Erwachsene und unser achtjähriger Sohn) möchten vom 12. bis 19. Juli eine Woche Urlaub auf Rügen machen und interessieren uns für Ihre Ferienwohnung.

Könnten Sie mir bitte mitteilen, ob die Wohnung in dieser Woche noch frei ist? Außerdem möchten wir gern wissen, wie viele Minuten man zu Fuß bis zum Strand und zum nächsten Supermarkt braucht.

Haben Sie auch kostenloses WLAN und einen Parkplatz direkt am Haus? Bitte schreiben Sie mir auch den genauen Gesamtpreis inklusive Endreinigung.

Mit freundlichen Grüßen
Martin Hofbauer`,
  },

  // ==========================================
  // A2 SPRECHEN
  // ==========================================
  {
    id: 'a2-sprechen-alltag',
    level: 'A2',
    category: 'sprechen',
    title: 'Sprechen A2 Teil 1 & 2 · Kennenlernen & Alltag',
    partLabel: 'Mündliche Prüfung A2 · Teil 1 & 2 · ca. 10 Min.',
    durationMinutes: 10,
    overview:
      'In Teil 1 sprechen Sie mit Ihrem Partner über persönliche Angaben (Wohnort, Beruf, Freizeit). In Teil 2 stellen Sie einander Fragen zu vorgegebenen Alltagsthemen (Essen, Reisen, Medien) und antworten ausführlich.',
    tasks: [
      {
        heading: 'Teil 1: Sich kennenlernen (4 Stichpunkte)',
        description: 'Erzählen Sie in 4–5 Sätzen von sich und stellen Sie Ihrem Partner eine Nachfrage.',
        prompts: ['Seit wann wohnen Sie hier?', 'Was machen Sie beruflich oder in der Schule?', 'Was machen Sie am Wochenende gern?'],
      },
      {
        heading: 'Teil 2: Über den Alltag sprechen',
        description: 'Ziehen Sie ein Thema und erzählen Sie im Präsens und Perfekt.',
        prompts: ['Wie sieht Ihr normaler Morgen aus?', 'Wohin sind Sie im letzten Urlaub gefahren?'],
      },
    ],
    redemittel: [
      {
        category: 'Über Vergangenheit & Alltag berichten',
        phrases: [
          'Normalerweise stehe ich um sieben Uhr auf und ...',
          'Im letzten Sommer bin ich mit meiner Familie nach ... gefahren.',
          'Was machst du denn am liebsten nach der Arbeit?',
        ],
      },
    ],
  },
  {
    id: 'a2-sprechen-planen',
    level: 'A2',
    category: 'sprechen',
    title: 'Sprechen A2 Teil 3 · Gemeinsam etwas planen',
    partLabel: 'Mündliche Prüfung A2 · Teil 3 · ca. 5 Min.',
    durationMinutes: 5,
    overview:
      'Im dritten Teil der A2-Prüfung sollen Sie gemeinsam mit Ihrem Gesprächspartner einen Termin, einen Ausflug oder ein kleines Geschenk organisieren und eine gemeinsame Lösung finden.',
    tasks: [
      {
        heading: 'Situation: Gemeinsamer Ausflug am Sonntag',
        description: 'Machen Sie Vorschläge zu Uhrzeit, Treffpunkt, Verkehrsmittel und Essen.',
        prompts: ['Wann und wo treffen wir uns?', 'Fahren wir mit dem Zug oder mit dem Fahrrad?', 'Was nehmen wir zum Essen mit?'],
      },
    ],
    redemittel: [
      {
        category: 'Vorschläge machen & zustimmen',
        phrases: [
          'Wollen wir am Sonntag um zehn Uhr losfahren?',
          'Ich schlage vor, wir nehmen den Regionalzug um 9:45 Uhr.',
          'Das ist eine sehr gute Idee! Ich kann Brötchen und Obst mitbringen.',
          'Am Vormittag kann ich leider nicht, aber ab 14 Uhr habe ich Zeit.',
        ],
      },
    ],
  },
  {
    id: 'a2-sprechen-extra-beruf',
    level: 'A2',
    category: 'sprechen',
    isExtra: true,
    title: 'Extraübung Sprechen A2 · Wohnung, Arbeit & Freizeit',
    partLabel: 'Mündliche Prüfung A2 · Extraübung · 12 Min.',
    durationMinutes: 12,
    overview:
      'Zusätzliche Sprechübung für mehr Sicherheit im A2-Gespräch: Vergleichen Sie Wohnung und Stadtteil, sprechen Sie über Ihre Arbeitswoche und planen Sie ein gemeinsames Abendessen.',
    tasks: [
      {
        heading: 'Aufgabe A: Meine Wohnung & mein Stadtteil',
        description: 'Beschreiben Sie Ihre Wohnung (Zimmer, Lage, Nachbarn) in einfachen Nebensätzen.',
        prompts: ['„Ich wohne gern in meinem Viertel, weil ...“', '„Meine Wohnung hat zwei Zimmer und einen Balkon.“'],
      },
      {
        heading: 'Aufgabe B: Gemeinsam ein Abendessen planen',
        description: 'Einigen Sie sich mit Ihrem Partner auf Tag, Gericht und Einkaufsliste.',
        prompts: ['Was kochen wir zusammen?', 'Wer kauft welche Zutaten ein?'],
      },
    ],
    redemittel: [
      {
        category: 'Begründen mit weil / deshalb',
        phrases: [
          'Meine Wohnung gefällt mir gut, weil sie sehr hell ist.',
          'Der Supermarkt ist gleich um die Ecke, deshalb gehe ich zu Fuß einkaufen.',
          'Wollen wir am Freitagabend zusammen kochen?',
        ],
      },
    ],
  },
];
