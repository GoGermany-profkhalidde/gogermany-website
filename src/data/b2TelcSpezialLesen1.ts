import type { B2TelcSpezialLesen1Set } from '../types/b2TelcSpezial';

const COLLECTION = 'B2 telc Spezial – Teil 1';
const INSTR_DE =
  'Lesen Sie zuerst die zehn Überschriften (a–j). Lesen Sie dann die fünf Texte (1–5) und entscheiden Sie, welche Überschrift am besten zu welchem Text passt. Jede Überschrift darf nur einmal verwendet werden.';
const INSTR_AR =
  'اقرأ أولاً العناوين العشرة (a–j)، ثم اقرأ النصوص الخمسة (1–5) واختر العنوان الأنسب لكل نص. يُستخدم كل عنوان مرة واحدة فقط.';

export const B2_TELC_SPEZIAL_LESEN1_SETS: B2TelcSpezialLesen1Set[] = [
  {
    id: 'b2-spezial-t1-l1-set-1',
    part: 'lesen-1',
    setNumber: 1,
    collectionLabel: COLLECTION,
    titleDe: 'Set 1 · Wasser, Klima & Alltag',
    titleAr: 'المجموعة 1 · الماء، المناخ والحياة اليومية',
    themeTag: 'Umwelt & Getränke',
    durationMinutes: 15,
    maxPoints: 25,
    instructionDe: INSTR_DE,
    instructionAr: INSTR_AR,
    headings: {
      a: 'Regenwasser im Garten richtig speichern und nutzen',
      b: 'Trinkwasser mit Sprudel direkt aus der eigenen Küche',
      c: 'Wie Tiefenwasser über Jahrzehnte natürlich gefiltert wird',
      d: 'Hitzerekorde zwingen Landwirte zu neuen Bewässerungsplänen',
      e: 'Warum regelmäßiges Trinken die Konzentration im Büro steigert',
      f: 'Spaziergänge an der frischen Luft ersetzen den Nachmittagskaffee',
      g: 'Neue Grenzwerte für Mineralstoffe in abgefüllten Getränken',
      h: 'Sommerurlaub im Norden Europas verliert an Beliebtheit',
      i: 'Unbeständige Sommermonate: Meteorologen erwarten mehr Wechselwetter',
      j: 'Zuckerfreie Limonaden erobern die deutschen Supermarktregale',
    },
    texts: [
      {
        id: 1,
        paragraphs: [
          'Nach einem langen Vormittag vor dem Bildschirm greifen viele Berufstätige reflexartig zur nächsten Tasse Espresso. Arbeitsmediziner aus München raten jedoch zu einer weitaus einfacheren Alternative: zehn Minuten zügiges Gehen im Freien.',
          'Bereits ein kurzer Aufenthalt im Tageslicht regt den Kreislauf an, versorgt das Gehirn mit Sauerstoff und baut Stresshormone messbar ab. Wer diese Routine täglich pflegt, berichtet am späten Nachmittag von deutlich mehr Energie als reine Kaffeetrinker.',
        ],
        solution: 'f',
        explanationDe:
          'Text 1 beschreibt, dass ein kurzer Spaziergang an der frischen Luft wirksamer gegen das Nachmittagstief hilft als Kaffee.',
        explanationAr:
          'النص 1 يوضح أن المشي القصير في الهواء الطلق يعوض قهوة بعد الظهر ويجدد النشاط.',
      },
      {
        id: 2,
        paragraphs: [
          'Bis ein Tropfen Niederschlag als reines Mineralwasser in der Flasche landet, legt er eine erstaunliche Reise zurück. Über viele Jahre sickert das Wasser langsam durch Sand-, Lehm- und Kalkschichten tief in den Boden.',
          'Auf diesem Weg verliert es nicht nur Verunreinigungen, sondern nimmt gleichzeitig wertvolle Spurenelemente wie Kalzium und Magnesium aus dem Gestein auf, bevor es in unterirdischen Quellen geschützt lagert.',
        ],
        solution: 'c',
        explanationDe:
          'Text 2 schildert den jahrzehntelangen natürlichen Filterprozess von Regenwasser durch verschiedene Gesteinsschichten bis zur Quelle.',
        explanationAr:
          'النص 2 يشرح كيف يمر الماء عبر طبقات الأرض والصخور لعقود ليُرشَّح طبيعياً.',
      },
      {
        id: 3,
        paragraphs: [
          'Wochenlang wolkenloser Himmel und Temperaturen um dreißig Grad? Klimaforscher dämpfen allzu einfache Erwartungen an kommende Urlaubsmonate in Mitteleuropa.',
          'Zwar steigen die Durchschnittswerte weiter an, doch gleichzeitig nehmen plötzliche Starkregenereignisse und kühle Windphasen zu. Urlauber sollten deshalb künftig neben Sonnencreme immer auch wetterfeste Kleidung einpacken.',
        ],
        solution: 'i',
        explanationDe:
          'Text 3 betont, dass Sommer künftig nicht nur sonnig, sondern zunehmend wechselhaft mit Starkregen und kühlen Phasen werden.',
        explanationAr:
          'النص 3 يشير إلى أن أشهر الصيف ستشهد تقلبات جوية أكثر وليس فقط طقساً مشمساً مستقراً.',
      },
      {
        id: 4,
        paragraphs: [
          'Schwere Getränkekisten bis in den vierten Stock zu schleppen, gehört für immer mehr Haushalte der Vergangenheit an. Kompakte Wassersprudler verwandeln gewöhnliches Leitungswasser per Knopfdruck in erfrischendes Sprudelwasser.',
          'Verbraucherschützer loben vor allem die Einsparung von Einwegplastik und Transportwegen. Wichtig sei lediglich, die Glaskaraffen regelmäßig zu reinigen und die Kohlensäurezylinder rechtzeitig auszutauschen.',
        ],
        solution: 'b',
        explanationDe:
          'Text 4 handelt von Wassersprudlern für zu Hause, mit denen Leitungswasser ohne Kistenschleppen aufgesprudelt wird.',
        explanationAr:
          'النص 4 يتحدث عن أجهزة تحضير المياه الغازية المنزلية مباشرة من ماء الصنبور.',
      },
      {
        id: 5,
        paragraphs: [
          'Schon ein leichter Flüssigkeitsmangel von zwei Prozent führt dazu, dass Reaktionsfähigkeit und Aufmerksamkeit spürbar nachlassen. Dennoch vergessen viele Angestellte im stressigen Arbeitsalltag schlichtweg, rechtzeitig zu trinken.',
          'Ernährungsberater empfehlen, morgens eine volle Karaffe direkt neben die Tastatur zu stellen. Wer über den Tag verteilt anderthalb bis zwei Liter Wasser trinkt, vermeidet Kopfschmerzen und bleibt bis zum Feierabend geistig wach.',
        ],
        solution: 'e',
        explanationDe:
          'Text 5 erklärt, wie kontinuierliches Wassertrinken am Arbeitsplatz Müdigkeit vorbeugt und die Konzentration erhält.',
        explanationAr:
          'النص 5 يبيّن أهمية شرب الماء بانتظام للحفاظ على التركيز وتجنب الصداع في العمل.',
      },
    ],
  },
  {
    id: 'b2-spezial-t1-l1-set-2',
    part: 'lesen-1',
    setNumber: 2,
    collectionLabel: COLLECTION,
    titleDe: 'Set 2 · Berufswahl, Technik & Nachwuchs',
    titleAr: 'المجموعة 2 · اختيار المهنة، التكنولوجيا والجيل الصاعد',
    themeTag: 'Bildung & Karriere',
    durationMinutes: 15,
    maxPoints: 25,
    instructionDe: INSTR_DE,
    instructionAr: INSTR_AR,
    headings: {
      a: 'Praxiswochenende begeistert Jugendliche für Softwareentwicklung',
      b: 'Auslandssemester werden an deutschen Hochschulen immer teurer',
      c: 'Schulwettbewerb belohnt junge Forscher mit attraktiven Preisen',
      d: 'Verbände fordern mehr Förderung für Frauen in MINT-Berufen',
      e: 'Warum Eltern und Freundeskreis die Berufswahl stark beeinflussen',
      f: 'Ingenieurabsolventen streben häufig in die Automobilbranche',
      g: 'Handwerksbetriebe klagen über veraltete Werkstätten in Berufsschulen',
      h: 'Immer mehr Abiturienten entscheiden sich gegen ein Studium',
      i: 'Digitaler Unterricht ersetzt klassische Schulbücher ab Herbst',
      j: 'Neue Ausbildungsordnung für kaufmännische Berufe tritt in Kraft',
    },
    texts: [
      {
        id: 1,
        paragraphs: [
          'Ein ganzes Wochenende lang programmierten achtzig Schülerinnen und Schüler in Hamburg eigene Apps gegen Lebensmittelverschwendung. Begleitet wurden sie von erfahrenen Entwicklern, die Tipps zu Code-Struktur und Design gaben.',
          'Am Sonntagabend präsentierten die Teams ihre funktionsfähigen Prototypen vor einer Jury. Viele Teilnehmende entdeckten dabei erstmals, wie kreativ Informatik außerhalb des trockenen Schulstoffs sein kann.',
        ],
        solution: 'a',
        explanationDe:
          'Text 1 berichtet über ein Praxiswochenende, bei dem Jugendliche eigene Apps programmieren und für Informatik begeistert werden.',
        explanationAr:
          'النص 1 يتحدث عن عطلة نهاية أسبوع عملية لتشجيع الشباب على تطوير البرمجيات.',
      },
      {
        id: 2,
        paragraphs: [
          'Ob solarbetriebener Wasserfilter oder ein Algorithmus zur Früherkennung von Waldbränden: Beim bundesweiten Nachwuchswettbewerb reichten Jugendliche in diesem Jahr über zweitausend Projekte ein.',
          'Auf die Siegerinnen und Sieger warten nicht nur Geldprämien für die Weiterentwicklung ihrer Ideen, sondern auch mehrwöchige Forschungspraktika an renommierten Universitäten im In- und Ausland.',
        ],
        solution: 'c',
        explanationDe:
          'Text 2 stellt einen Forschungswettbewerb vor, bei dem junge Talente Geldpreise und Praktika gewinnen können.',
        explanationAr:
          'النص 2 يعرض مسابقة علمية للشباب تقدم جوائز مالية وتدريبات بحثية مميزة.',
      },
      {
        id: 3,
        paragraphs: [
          'Obwohl junge Frauen im Abitur hervorragende Noten in Mathematik und Physik erzielen, entscheiden sie sich später deutlich seltener für ein Ingenieurstudium als ihre männlichen Mitschüler.',
          'Wirtschaftsverbände und Hochschulen verlangen deshalb gezielte Mentoring-Programme sowie sichtbare weibliche Vorbilder in technischen Unternehmen, um dieses wertvolle Fachkräftepotenzial besser auszuschöpfen.',
        ],
        solution: 'd',
        explanationDe:
          'Text 3 thematisiert die Forderung nach mehr Programmen und Vorbildern, um Frauen für technische Berufe zu gewinnen.',
        explanationAr:
          'النص 3 يطالب بمزيد من الدعم والبرامج لتشجيع النساء على دخول المجالات التقنية والهندسية.',
      },
      {
        id: 4,
        paragraphs: [
          'Fragt man Sechzehnjährige nach ihrem Traumberuf, nennen sie erstaunlich oft Tätigkeiten, die im eigenen Familien- oder Bekanntenkreis ausgeübt werden. Berufsberater bestätigen diesen Trend seit Jahren.',
          'Fehlen im persönlichen Umfeld Einblicke in moderne Zukunftsbranchen, bleiben viele spannende Ausbildungswege schlicht unsichtbar. Betriebspraktika und Berufsmessen sollen diesen Horizont gezielt erweitern.',
        ],
        solution: 'e',
        explanationDe:
          'Text 4 zeigt, wie stark das familiäre und soziale Umfeld die Vorstellungen Jugendlicher bei der Berufswahl prägt.',
        explanationAr:
          'النص 4 يشرح تأثير الأسرة والمحيط الاجتماعي القوي في قرار اختيار المهنة لدى الشباب.',
      },
      {
        id: 5,
        paragraphs: [
          'Eine aktuelle Absolventenbefragung an Technischen Universitäten liefert ein klares Bild: Fast jeder dritte frisch examinierte Maschinenbauer und Elektrotechniker bewirbt sich zuerst bei einem großen Fahrzeughersteller oder Zulieferer.',
          'Ausschlaggebend sind neben attraktiven Einstiegsgehältern vor allem spannende Zukunftsprojekte rund um Elektromobilität, Batteriespeicher und autonomes Fahren.',
        ],
        solution: 'f',
        explanationDe:
          'Text 5 beschreibt, dass viele Absolventen technischer Studiengänge bevorzugt eine Karriere in der Fahrzeugindustrie anstreben.',
        explanationAr:
          'النص 5 يوضح أن عدداً كبيراً من خريجي الهندسة يفضلون العمل في قطاع صناعة السيارات.',
      },
    ],
  },
  {
    id: 'b2-spezial-t1-l1-set-3',
    part: 'lesen-1',
    setNumber: 3,
    collectionLabel: COLLECTION,
    titleDe: 'Set 3 · Bionik, Natur & Forschung',
    titleAr: 'المجموعة 3 · المحاكاة الحيوية، الطبيعة والبحث العلمي',
    themeTag: 'Wissenschaft & Natur',
    durationMinutes: 15,
    maxPoints: 25,
    instructionDe: INSTR_DE,
    instructionAr: INSTR_AR,
    headings: {
      a: 'Wie Wüstenkäfer Ingenieuren bei der Trinkwassergewinnung helfen',
      b: 'Warum Zugvögel im Herbst immer später nach Süden fliegen',
      c: 'Lernen von der Natur: Was die Wissenschaft der Bionik erforscht',
      d: 'Spezielle Hautstruktur einer Wüstenechse schützt Rohre vor Schmutz',
      e: 'Überlebenskünstler in extremen Trockengebieten faszinieren Forscher',
      f: 'Eine rollende Wüstenspinne liefert Ideen für neue Geländefahrzeuge',
      g: 'Tiefseefische erzeugen eigenes Licht zur Partnersuche',
      h: 'Botanische Gärten warnen vor eingeschleppten Pflanzenarten',
      i: 'Wie Bienenwaben den modernen Flugzeugbau stabiler machen',
      j: 'Klimawandel lässt Gletscher in den Alpen schneller schmelzen',
    },
    texts: [
      {
        id: 1,
        paragraphs: [
          'Auf den ersten Blick wirken Sandwüsten wie lebensfeindliche Ödlandschaften aus Hitze und Stein. Doch wer genauer hinsieht, entdeckt eine erstaunliche Vielfalt perfekt angepasster Tiere und Pflanzen.',
          'Über Jahrmillionen haben diese Organismen raffinierte Strategien entwickelt, um mit minimaler Feuchtigkeit und glühendem Sand zurechtzukommen – ein lebendiges Labor, das Forschungsteams aus aller Welt anzieht.',
        ],
        solution: 'e',
        explanationDe:
          'Text 1 führt in das Thema ein und beschreibt, wie extrem angepasste Wüstenbewohner das Interesse von Wissenschaftlern wecken.',
        explanationAr:
          'النص 1 يعرّف بكائنات الصحراء القادرة على التكيف مع الظروف القاسية والتي تجذب اهتمام الباحثين.',
      },
      {
        id: 2,
        paragraphs: [
          'Das Kunstwort Bionik verbindet Biologie und Technik zu einer zukunftsweisenden Disziplin. Fachleute beobachten zunächst genau, welche Lösungen die Evolution für Bewegungs-, Schutz- oder Energieprobleme gefunden hat.',
          'Erst wenn diese natürlichen Prinzipien bis ins kleinste Detail entschlüsselt sind, beginnt der eigentliche Transfer: Die gewonnenen Erkenntnisse fließen in neue Werkstoffe, Maschinen und Bauweisen ein.',
        ],
        solution: 'c',
        explanationDe:
          'Text 2 erklärt den Begriff und die Arbeitsweise der Bionik, die biologische Prinzipien in technische Erfindungen überträgt.',
        explanationAr:
          'النص 2 يشرح مفهوم علم المحاكاة الحيوية (Bionik) وكيف يحول حلول الطبيعة إلى تقنيات حديثة.',
      },
      {
        id: 3,
        paragraphs: [
          'In der Sahara gleitet eine kleine Echse blitzschnell durch feinen Sand, ohne dass auch nur ein Korn an ihren Schuppen haften bleibt. Unter dem Elektronenmikroskop entdeckten Materialforscher winzige Rillen im Nanometerbereich.',
          'Nach diesem Vorbild wurden glatte Innenbeschichtungen für Industrieleitungen entwickelt. Dadurch rutschen Staub und Granulate reibungslos hindurch, sodass Verstopfungen kaum noch auftreten.',
        ],
        solution: 'd',
        explanationDe:
          'Text 3 zeigt, wie die schmutzabweisende Mikrostruktur der Echsenhaut als Vorbild für verstopfungsfreie Leitungsrohre dient.',
        explanationAr:
          'النص 3 يوضح كيف استلهم الباحثون من بنية جلد سحلية صحراوية طلاءً يمنع انسداد الأنابيب.',
      },
      {
        id: 4,
        paragraphs: [
          'In küstennahen Trockengebieten fällt oft jahrelang kein Regen, doch morgens zieht dichter Nebel über die Dünen. Ein kleiner Käfer nutzt dies geschickt: An den feinen Höckern seines Panzers sammeln sich winzige Tropfen und rinnen direkt zu seinem Mund.',
          'Dieses Prinzip nutzen inzwischen große Kunststoffnetze in trockenen Bergregionen Südamerikas. An nebelreichen Tagen fangen sie mehrere tausend Liter sauberes Trinkwasser für umliegende Dörfer auf.',
        ],
        solution: 'a',
        explanationDe:
          'Text 4 beschreibt, wie das Nebelsammeln eines Wüstenkäfers als Vorbild für Nebelnetze zur Trinkwassergewinnung dient.',
        explanationAr:
          'النص 4 يشرح كيف ساعدت طريقة خنفساء صحراوية في جمع الضباب على ابتكار شبكات لتوفير مياه الشرب.',
      },
      {
        id: 5,
        paragraphs: [
          'Bei Gefahr ergreift eine in Südwestafrika heimische Spinne eine verblüffende Fluchttaktik: Sie zieht ihre Beine eng an den Körper und schlägt wie ein Rad schnelle Purzelbäume die steilen Sandhänge hinunter.',
          'Robotik-Ingenieure analysierten Zeitlupenaufnahmen dieser Bewegung und konstruierten daraus einen Prototyp für Erkundungsfahrzeuge, die in unwegsamem Gelände sowohl rollen als auch auf Beinen klettern können.',
        ],
        solution: 'f',
        explanationDe:
          'Text 5 handelt von einer rollenden Spinne, deren Fortbewegung als Inspiration für geländegängige Forschungsfahrzeuge dient.',
        explanationAr:
          'النص 5 يتحدث عن عنكبوت صحراوي يتدحرج كالعجلة وألهم المهندسين لتصميم مركبات استكشاف وعرة.',
      },
    ],
  },
  {
    id: 'b2-spezial-t1-l1-set-4',
    part: 'lesen-1',
    setNumber: 4,
    collectionLabel: COLLECTION,
    titleDe: 'Set 4 · Ernährung, Genuss & Kultur',
    titleAr: 'المجموعة 4 · التغذية، المذاق والثقافة',
    themeTag: 'Alltag & Konsum',
    durationMinutes: 15,
    maxPoints: 25,
    instructionDe: INSTR_DE,
    instructionAr: INSTR_AR,
    headings: {
      a: 'Süßigkeiten-Museum zeigt die lange Geschichte der Bonbons',
      b: 'Zuckersteuer in Nachbarländern zeigt erste Wirkung',
      c: 'Automat am Bahnhof rettet Snacks kurz vor dem Ablaufdatum',
      d: 'Warum Menschen bei Kummer gerne zu Schokolade greifen',
      e: 'Antike Badekultur prägte europäische Thermen bis heute',
      f: 'Historischer Wochenmarkt wird modernisiert und zieht neue Gäste an',
      g: 'Vegane Kochkurse boomen vor allem bei Berufsanfängern',
      h: 'Immer weniger Bäckereien backen noch nach alten Familienrezepten',
      i: 'Kaffeeanbau leidet unter ungewöhnlichen Kälteeinbrüchen',
      j: 'Neue App vergleicht Nährwerte von Tiefkühlprodukten',
    },
    texts: [
      {
        id: 1,
        paragraphs: [
          'Kleine bunte Zuckerwaren begeistern Kinder schon seit Jahrhunderten – doch ihre Wurzeln reichen bis in die Antike zurück, als Honig mit Kräutern und Blüten zu süßen Pastillen verarbeitet wurde.',
          'In einem spezialisierten Museum in Süddeutschland können Besucher historische Kupferkessel, alte Blechdosen und historische Werbeplakate bestaunen und live verfolgen, wie aus Zuckermasse fertige Bonbons entstehen.',
        ],
        solution: 'a',
        explanationDe:
          'Text 1 stellt ein Bonbon-Museum vor, das die Geschichte und Herstellung von Süßwaren präsentiert.',
        explanationAr:
          'النص 1 يعرّف بمتحف متخصص في تاريخ الحلوى وطرق صناعتها عبر العصور.',
      },
      {
        id: 2,
        paragraphs: [
          'Wer am Hauptbahnhof auf seinen Anschlusszug wartet, entdeckt seit kurzem einen ungewöhnlichen Verkaufsautomaten: Darin liegen Schokoriegel, Nüsse und Getränke zu stark reduzierten Preisen.',
          'Alle Artikel stehen kurz vor dem Mindesthaltbarkeitsdatum, sind aber geschmacklich und hygienisch einwandfrei. Das Pilotprojekt soll Reisende für bewussten Konsum sensibilisieren und unnötigen Lebensmittelabfall verringern.',
        ],
        solution: 'c',
        explanationDe:
          'Text 2 berichtet über einen Automaten am Bahnhof, der einwandfreie Snacks kurz vor dem Ablaufdatum günstig verkauft.',
        explanationAr:
          'النص 2 يتحدث عن جهاز بيع في محطة القطار ينقذ الوجبات الخفيفة قبل انتهاء صلاحيتها بأسعار مخفضة.',
      },
      {
        id: 3,
        paragraphs: [
          'Wo natürliche Thermalquellen aus dem Boden sprudeln, entstanden schon im Römischen Reich prachtvolle Badeanlagen mit beheizten Becken, Mosaikböden und Dampfräumen.',
          'Diese Häuser dienten nicht allein der Körperpflege, sondern waren lebendige Treffpunkte für Gespräche und Erholung – ein architektonisches und kulturelles Vorbild, an dem sich viele europäische Heilbäder noch heute orientieren.',
        ],
        solution: 'e',
        explanationDe:
          'Text 3 zeigt, wie die römische Thermenkultur als gesellschaftlicher Treffpunkt das europäische Bäderwesen geprägt hat.',
        explanationAr:
          'النص 3 يشرح تأثير ثقافة الحمامات الرومانية القديمة على المنتجعات والحمامات الأوروبية الحديثة.',
      },
      {
        id: 4,
        paragraphs: [
          'Nach einem anstrengenden Tag oder bei Enttäuschungen wandert die Hand fast automatisch zur Schokoladentafel. Psychologen erklären dieses Verhalten mit früh gelernten Belohnungsmustern aus der Kindheit.',
          'Zwar löst die Kombination aus Zucker und Fett kurzfristig angenehme Botenstoffe im Gehirn aus, doch der tröstende Effekt verfliegt rasch. Experten empfehlen deshalb, Stress lieber durch Bewegung oder Gespräche abzubauen.',
        ],
        solution: 'd',
        explanationDe:
          'Text 4 untersucht psychologische und biologische Gründe, weshalb Menschen bei Stress oder Kummer zu Schokolade greifen.',
        explanationAr:
          'النص 4 يوضح الأسباب النفسية والبيولوجية لتناول الشوكولاتة عند التوتر أو الحزن.',
      },
      {
        id: 5,
        paragraphs: [
          'Jahrelang kämpfte die denkmalgeschützte Markthalle im Stadtzentrum mit sinkenden Besucherzahlen und leerstehenden Ständen. Nach einer behutsamen Sanierung erstrahlt das Gebäude nun in neuem Glanz.',
          'Neben traditionellen Obst- und Käsehändlern sorgen heute kleine Streetfood-Küchen und verlängerte Abendöffnungszeiten dafür, dass auch junge Berufstätige den Markt wieder regelmäßig als Treffpunkt nutzen.',
        ],
        solution: 'f',
        explanationDe:
          'Text 5 beschreibt die erfolgreiche Modernisierung einer traditionsreichen Markthalle, die wieder ein breites Publikum anzieht.',
        explanationAr:
          'النص 5 يتحدث عن تجديد سوق تاريخي قديم وعودته لجذب الزوار والشباب.',
      },
    ],
  },
  {
    id: 'b2-spezial-t1-l1-set-5',
    part: 'lesen-1',
    setNumber: 5,
    collectionLabel: COLLECTION,
    titleDe: 'Set 5 · Wohnen, Mobilität & Gesellschaft',
    titleAr: 'المجموعة 5 · السكن، التنقل والمجتمع',
    themeTag: 'Stadt & Zusammenleben',
    durationMinutes: 15,
    maxPoints: 25,
    instructionDe: INSTR_DE,
    instructionAr: INSTR_AR,
    headings: {
      a: 'Gemeinschaftliches Wohnen im Alter gewinnt an Beliebtheit',
      b: 'Winzige Häuser liegen bei umweltbewussten Paaren im Trend',
      c: 'Digitale Plattformen erleichtern das Teilen von Autos und Werkzeugen',
      d: 'Ehrenamtliche Hilfe macht nachweislich zufriedener als Konsum',
      e: 'Städte bauen mehr sichere Fahrradparkhäuser an Bahnhöfen',
      f: 'Mietpreise in ländlichen Regionen steigen schneller als in Metropolen',
      g: 'Neue Nachtzugverbindungen verbinden europäische Hauptstädte',
      h: 'Lärmschutzgesetze erschweren Konzerte in Innenstädten',
      i: 'Immer mehr Familien ziehen wieder in Hochhäuser zurück',
      j: 'Wie Nachbarschaftsgärten das Stadtklima im Sommer kühlen',
    },
    texts: [
      {
        id: 1,
        paragraphs: [
          'Wenn die eigenen Kinder ausgezogen sind, empfinden viele Seniorinnen und Senioren das große Familienhaus plötzlich als zu still und zu pflegeintensiv. Gleichzeitig möchten sie keinesfalls ihre Selbstständigkeit aufgeben.',
          'Immer öfter entstehen daher Wohngemeinschaften für Menschen ab sechzig: Jede Person besitzt ein eigenes kleines Apartment, doch Küche, Garten und Freizeitaktivitäten werden gemeinsam organisiert.',
        ],
        solution: 'a',
        explanationDe:
          'Text 1 beschreibt das wachsende Interesse älterer Menschen an selbstbestimmten Senioren-Wohngemeinschaften.',
        explanationAr:
          'النص 1 يشرح تزايد إقبال كبار السن على السكن التشاركي المستقل.',
      },
      {
        id: 2,
        paragraphs: [
          'Zwanzig Quadratmeter Wohnfläche statt eines großen Eigenheims: Was früher undenkbar schien, gilt heute vielen Berufstätigen als bewusster Gegenentwurf zu hohen Baukosten und überfüllten Wohnungen.',
          'Die sogenannten Tiny Houses verbrauchen deutlich weniger Heizenergie und zwingen ihre Bewohner dazu, sich auf wirklich wichtige Dinge zu beschränken. Die größte Hürde bleibt in Deutschland allerdings die Suche nach einem passenden Grundstück.',
        ],
        solution: 'b',
        explanationDe:
          'Text 2 stellt den Trend zu minimalistischen Kleinhäusern („Tiny Houses“) und dessen Vorteile vor.',
        explanationAr:
          'النص 2 يعرض توجه البيوت الصغيرة جداً (Tiny Houses) وفوائدها البيئية والاقتصادية.',
      },
      {
        id: 3,
        paragraphs: [
          'Eine Bohrmaschine wird im Schnitt kaum fünfzehn Minuten im gesamten Leben genutzt, und auch private Pkw stehen die meiste Zeit ungenutzt am Straßenrand. Online-Tauschbörsen verändern dieses Konsumverhalten spürbar.',
          'Über lokale Apps leihen Nachbarn einander Gartengeräte, teilen Fahrten zur Arbeit oder buchen kurzfristig ein Gemeinschaftsauto. Das spart nicht nur Geld, sondern schont auch wertvolle Rohstoffe.',
        ],
        solution: 'c',
        explanationDe:
          'Text 3 behandelt Online-Plattformen für gemeinschaftliche Nutzung von Fahrzeugen und Alltagsgegenständen.',
        explanationAr:
          'النص 3 يتناول المنصات الرقمية التي تسهل مشاركة السيارات والأدوات بين الناس.',
      },
      {
        id: 4,
        paragraphs: [
          'Ein neues Paar Schuhe oder das aktuellste Smartphone hebt die Stimmung meist nur für wenige Tage. Glücksforscher untersuchten über mehrere Jahre, welche Aktivitäten dagegen langfristig für Lebensfreude sorgen.',
          'Das Ergebnis war eindeutig: Menschen, die regelmäßig Zeit in soziale Projekte, Nachhilfe oder Nachbarschaftshilfe investieren, berichten von deutlich höherer Zufriedenheit als Personen, die ihr Geld vor allem für materielle Güter ausgeben.',
        ],
        solution: 'd',
        explanationDe:
          'Text 4 vergleicht kurzfristige Konsumfreude mit dem nachhaltigen Glücksgefühl durch ehrenamtliches Engagement.',
        explanationAr:
          'النص 4 يوضح أن العمل التطوعي يمنح سعادة أعمق وأطول أمداً من التسوق والاستهلاك.',
      },
      {
        id: 5,
        paragraphs: [
          'Viele Pendler würden den Weg zum Bahnhof gerne mit dem Rad zurücklegen, scheuen jedoch das Risiko von Diebstahl oder Vandalismus. Mehrere Kommunen reagieren nun mit bewachten, wettergeschützten Fahrradstationen.',
          'Per Chipkarte lassen sich die Räder rund um die Uhr sicher abstellen und bei Bedarf sogar an Ladestationen für E-Bikes anschließen. Erste Auswertungen zeigen, dass die Stellplätze bereits nach wenigen Monaten fast vollständig ausgelastet sind.',
        ],
        solution: 'e',
        explanationDe:
          'Text 5 berichtet über neue, sichere Fahrradparkhäuser an Bahnhöfen, die Pendlern den Umstieg erleichtern.',
        explanationAr:
          'النص 5 يتحدث عن إنشاء مواقف آمنة ومحمية للدراجات عند محطات القطار.',
      },
    ],
  },
  {
    id: 'b2-spezial-t1-l1-set-6',
    part: 'lesen-1',
    setNumber: 6,
    collectionLabel: COLLECTION,
    titleDe: 'Set 6 · Sport, Lernen & Gesundheit',
    titleAr: 'المجموعة 6 · الرياضة، التعلم والصحة',
    themeTag: 'Gesundheit & Bildung',
    durationMinutes: 15,
    maxPoints: 25,
    instructionDe: INSTR_DE,
    instructionAr: INSTR_AR,
    headings: {
      a: 'Richtig dosiertes Training beugt Verletzungen beim Wiedereinstieg vor',
      b: 'Digitale Quiz-Apps fördern das Gedächtnis in kurzen Lernpausen',
      c: 'Schlafmangel bei Jugendlichen senkt die schulische Leistung',
      d: 'Warum Krafttraining ab fünfzig besonders wichtig für die Gelenke ist',
      e: 'Musikunterricht verbessert das Hörverständnis beim Fremdsprachenlernen',
      f: 'Outdoor-Sportgruppen ersetzen zunehmend klassische Fitnessstudios',
      g: 'Neue Richtlinien für Schulsport an besonders heißen Tagen',
      h: 'Immer mehr Betriebe bieten kostenlose Rückenschulen im Büro an',
      i: 'Wie Tiere im Winter ihren Stoffwechsel extrem verlangsamen',
      j: 'Ernährungsmythen rund um Eiweißshakes wissenschaftlich widerlegt',
    },
    texts: [
      {
        id: 1,
        paragraphs: [
          'Nach einer monatelangen Pause starten viele Freizeitsportler mit zu großem Ehrgeiz und laufen bereits in der ersten Woche weite Strecken. Orthopäden warnen vor dieser Überlastung, da Sehnen und Gelenke langsamer wachsen als die Kondition.',
          'Wer hingegen zwei- bis dreimal pro Woche moderat trainiert und gezielte Ruhetage einplant, steigert seine Ausdauer nachhaltig und reduziert das Risiko schmerzhafter Zerrungen erheblich.',
        ],
        solution: 'a',
        explanationDe:
          'Text 1 rät Wiedereinsteigern zu maßvollem Training mit Pausen, um Verletzungen zu vermeiden.',
        explanationAr:
          'النص 1 ينصح بالتدريب المتدرج وأخذ فترات راحة لتفادي الإصابات عند العودة للرياضة.',
      },
      {
        id: 2,
        paragraphs: [
          'Stundenlanges Pauken am Abend vor einer Prüfung bleibt selten dauerhaft im Gedächtnis. Neurowissenschaftler setzen stattdessen auf kurze, spielerische Wiederholungen über den Tag verteilt.',
          'Interaktive Quiz-Anwendungen nutzen genau dieses Prinzip: In fünfminütigen Einheiten in der Straßenbahn oder in der Mittagspause wiederholt das Gehirn gezielt schwierige Begriffe, bis sie sicher im Langzeitgedächtnis verankert sind.',
        ],
        solution: 'b',
        explanationDe:
          'Text 2 erklärt, warum kurze, regelmäßige Wiederholungen mit digitalen Quiz-Apps das Lernen effektiv unterstützen.',
        explanationAr:
          'النص 2 يوضح كيف تساعد تطبيقات الاختبارات القصيرة في ترسيخ المعلومات في الذاكرة طويلة المدى.',
      },
      {
        id: 3,
        paragraphs: [
          'Ab dem fünften Lebensjahrzehnt baut der menschliche Körper auf natürliche Weise Muskelmasse ab, wenn er nicht regelmäßig gefordert wird. Viele ältere Erwachsene setzen deshalb allein auf sanftes Spazierengehen – doch das reicht laut Sportmedizinern nicht aus.',
          'Gezielte Übungen mit leichten Gewichten oder dem eigenen Körpergewicht stabilisieren die Wirbelsäule, entlasten Knie sowie Hüften und erhalten die Beweglichkeit bis ins hohe Alter.',
        ],
        solution: 'd',
        explanationDe:
          'Text 3 betont den Nutzen von gezieltem Muskel- und Krafttraining ab 50 Jahren für Gelenkschutz und Mobilität.',
        explanationAr:
          'النص 3 يبرز أهمية تمارين تقوية العضلات بعد سن الخمسين لحماية المفاصل والحفاظ على الحركة.',
      },
      {
        id: 4,
        paragraphs: [
          'Eine gemeinsame Studie von Linguisten und Musikpädagogen zeigt einen erstaunlichen Zusammenhang: Wer regelmäßig ein Instrument spielt oder im Chor singt, erkennt feine Betonungen und Satzmelodien fremder Sprachen deutlich schneller.',
          'Der Grund liegt in den gemeinsamen Verarbeitungszentren des Gehirns für Rhythmus und Klang. Schon zweimal wöchentliches Musizieren trainiert das Gehör so nachhaltig, dass auch Ausspracheübungen leichter fallen.',
        ],
        solution: 'e',
        explanationDe:
          'Text 4 beschreibt, wie musikalisches Training die Wahrnehmung von Sprachmelodie und Aussprache in Fremdsprachen stärkt.',
        explanationAr:
          'النص 4 يشرح كيف يسهم تعلم الموسيقى في تحسين الاستماع والنطق عند تعلم اللغات الأجنبية.',
      },
      {
        id: 5,
        paragraphs: [
          'Wenn Frost den Boden verhärtet und kaum noch Nahrung zu finden ist, greifen Igel, Murmeltiere und Siebenschläfer zu einer faszinierenden Energiesparmaßnahme: Sie fahren ihre Körpertemperatur drastisch herunter.',
          'Der Herzschlag sinkt von mehreren hundert auf nur noch wenige Schläge pro Minute, und die Atmung setzt zeitweise fast vollständig aus. So überstehen die Tiere monatelang allein von ihren im Herbst angelegten Fettreserven.',
        ],
        solution: 'i',
        explanationDe:
          'Text 5 erläutert die biologischen Abläufe des Winterschlafs, bei dem Tiere Stoffwechsel und Herzfrequenz extrem drosseln.',
        explanationAr:
          'النص 5 يوضح كيف تبطئ بعض الحيوانات عملية الأيض ونبضات القلب بشكل كبير خلال السبات الشتوي.',
      },
    ],
  },
];
