import type { B2TelcSpezialLesen1Set } from '../types/b2TelcSpezial';

const LESEN1_INSTRUCTION_DE =
  'Lesen Sie zuerst die zehn Überschriften (a–j). Lesen Sie dann die fünf Texte (1–5) und entscheiden Sie, welche Überschrift am besten zu welchem Text passt. Jede Überschrift darf nur einmal verwendet werden.';
const LESEN1_INSTRUCTION_AR =
  'اقرأ العناوين العشرة (a–j) أولاً، ثم اقرأ النصوص الخمسة (1–5) واختر العنوان الأنسب لكل نص. يُستخدم كل عنوان مرة واحدة فقط.';

export const B2_TELC_SPEZIAL_TEIL3_LESEN1_SETS: B2TelcSpezialLesen1Set[] = [
  {
    id: 'b2sp-t3-l1-set13',
    part: 'lesen-1',
    setNumber: 13,
    collectionLabel: 'B2 telc Spezial – Teil 3',
    titleDe: 'Set 13 · Künstliche Intelligenz & Technik im Alltag',
    titleAr: 'المجموعة 13 · الذكاء الاصطناعي والتقنية في الحياة اليومية',
    themeTag: 'Technik & Alltag',
    durationMinutes: 15,
    maxPoints: 25,
    instructionDe: LESEN1_INSTRUCTION_DE,
    instructionAr: LESEN1_INSTRUCTION_AR,
    headings: {
      a: 'Digitale Übersetzungshilfen erleichtern Gespräche im Bürgeramt',
      b: 'Ernteroboter unterstützen Obstbauern bei empfindlichen Früchten',
      c: 'Ärzte sollen künftig vollständig durch Computer ersetzt werden',
      d: 'Intelligente Software hilft Radiologen bei der Früherkennung',
      e: 'Sprachgesteuerte Apps geben sehbehinderten Menschen mehr Freiheit',
      f: 'Banken schließen alle Online-Portale wegen Sicherheitsmängeln',
      g: 'Automatisierte Prüfsysteme stoppen verdächtige Kartenabbuchungen sofort',
      h: 'Roboter übernehmen ab nächstem Jahr den gesamten Schulunterricht',
      i: 'Smartphones ohne Internetzugang werden wieder Pflicht',
      j: 'Bürgerämter verzichten künftig auf persönliche Beratungstermine',
    },
    texts: [
      {
        id: 1,
        paragraphs: [
          'Wer neu in eine deutsche Stadt zieht und im Einwohnermeldeamt komplizierte Anträge klären muss, stößt sprachlich schnell an Grenzen. Mehrere Rathäuser testen daher mobile Übersetzungsterminals, die gesprochene Sätze in Sekundenschnelle schriftlich und akustisch in über zwanzig Sprachen übertragen.',
          'Die Mitarbeitenden betonen, dass die Geräte kein menschliches Gespräch ersetzen, aber Missverständnisse bei Fristen und Formularen deutlich reduzieren.',
        ],
        solution: 'a',
        explanationDe:
          'Text 1 schildert, wie Übersetzungsterminals die Verständigung im Bürgeramt erleichtern.',
        explanationAr:
          'يوضح النص 1 كيف تسهل أجهزة الترجمة الرقمية التواصل في مكاتب خدمات المواطنين.',
      },
      {
        id: 2,
        paragraphs: [
          'Erdbeeren und Äpfel verlangen bei der Ernte Fingerspitzengefühl, weil schon leichte Druckstellen die Ware unverkäuflich machen. Neu entwickelte Agrarroboter erkennen mit optischen Kameras den Reifegrad jeder einzelnen Frucht und greifen mit weichen Silikonfingern zu.',
          'Landwirtschaftliche Betriebe erhoffen sich dadurch Entlastung bei der Suche nach Saisonkräften sowie weniger Ernteverluste in heißen Wochen.',
        ],
        solution: 'b',
        explanationDe:
          'Text 2 beschreibt Ernteroboter, die empfindliches Obst behutsam pflücken.',
        explanationAr:
          'يتحدث النص 2 عن روبوتات الحصاد التي تساعد مزارعي الفاكهة في قطف الثمار الحساسة.',
      },
      {
        id: 3,
        paragraphs: [
          'In großen Kliniken müssen Radiologen täglich Hunderte Schichtaufnahmen auf winzige Veränderungen untersuchen. Lernfähige Bildanalyse-Programme markieren auffällige Stellen heute bereits vorab, sodass Fachärzte diese Bereiche besonders genau prüfen können.',
          'Die abschließende Diagnose bleibt selbstverständlich in ärztlicher Hand, doch die Kombination aus menschlicher Erfahrung und digitaler Zweitmeinung erhöht die Trefferquote nachweislich.',
        ],
        solution: 'd',
        explanationDe:
          'Text 3 zeigt, wie intelligente Software Radiologen bei der Früherkennung unterstützt.',
        explanationAr:
          'يبين النص 3 كيف تساعد البرمجيات الذكية أطباء الأشعة في الكشف المبكر عن الحالات.',
      },
      {
        id: 4,
        paragraphs: [
          'Im Supermarkt die Zutatenliste auf einer Verpackung entziffern oder am Bahnhof den richtigen Ausgang finden: Moderne Hilfs-Apps nutzen die Smartphone-Kamera, um Texte laut vorzulesen und Hindernisse akustisch zu beschreiben.',
          'Für blinde und stark sehbehinderte Menschen bedeutet diese Technik im Alltag einen spürbaren Gewinn an Selbstständigkeit und Spontaneität.',
        ],
        solution: 'e',
        explanationDe:
          'Text 4 erklärt, wie sprachgesteuerte Kamera-Apps sehbehinderten Menschen mehr Unabhängigkeit geben.',
        explanationAr:
          'يشرح النص 4 كيف تمنح التطبيقات الصوتية المكفوفين وضعاف البصر استقلالية أكبر في الحياة اليومية.',
      },
      {
        id: 5,
        paragraphs: [
          'Wird eine Kreditkarte morgens in München eingesetzt und zehn Minuten später für eine Online-Bestellung auf einem anderen Kontinent genutzt, schlagen moderne Analysesysteme sofort Alarm. Algorithmen vergleichen jede Zahlung in Millisekunden mit dem üblichen Muster des Karteninhabers.',
          'Bei ungewöhnlichen Abweichungen wird die Transaktion vorläufig angehalten und der Kunde per App um eine Bestätigung gebeten.',
        ],
        solution: 'g',
        explanationDe:
          'Text 5 erläutert automatisierte Sicherheitssysteme gegen verdächtige Kartenabbuchungen.',
        explanationAr:
          'يتناول النص 5 الأنظمة الآلية التي توقف عمليات السحب المشبوهة بالبطاقات البنكية فوراً.',
      },
    ],
  },
  {
    id: 'b2sp-t3-l1-set14',
    part: 'lesen-1',
    setNumber: 14,
    collectionLabel: 'B2 telc Spezial – Teil 3',
    titleDe: 'Set 14 · Studium, Forschung & Hochschulalltag',
    titleAr: 'المجموعة 14 · الدراسة الجامعية والبحث العلمي',
    themeTag: 'Hochschule & Bildung',
    durationMinutes: 15,
    maxPoints: 25,
    instructionDe: LESEN1_INSTRUCTION_DE,
    instructionAr: LESEN1_INSTRUCTION_AR,
    headings: {
      a: 'Duale Studiengänge verbinden akademische Theorie mit fester Praxisvergütung',
      b: 'Universitäten schaffen sämtliche schriftlichen Abschlussarbeiten ab',
      c: 'Frei zugängliche Fachliteratur erleichtert weltweiten Wissensaustausch',
      d: 'Studierende aus Deutschland wählen verstärkt Universitäten im Norden Europas',
      e: 'Schreibzentren an Hochschulen helfen bei wissenschaftlichen Hausarbeiten',
      f: 'Interessierte Bürger sammeln wertvolle Beobachtungsdaten für Forscher',
      g: 'Hochschulbibliotheken öffnen nur noch am Wochenende für Besucher',
      h: 'Auslandssemester dürfen künftig nicht mehr anerkannt werden',
      i: 'Präsenzvorlesungen werden an deutschen Universitäten verboten',
      j: 'Studiengebühren steigen in Skandinavien für alle Europäer massiv an',
    },
    texts: [
      {
        id: 1,
        paragraphs: [
          'Kleine Seminargruppen, moderne Campus-Ausstattung und ein großes Angebot englischsprachiger Kurse ziehen immer mehr deutsche Studierende nach Schweden, Finnland und Dänemark. Besonders Fächer rund um Nachhaltigkeit und digitale Gestaltung verzeichnen starken Zulauf.',
          'Viele Rückkehrer loben vor allem das entspannte Verhältnis zwischen Lehrenden und Studierenden, das offene Fragen im Seminar selbstverständlich macht.',
        ],
        solution: 'd',
        explanationDe:
          'Text 1 berichtet über die wachsende Beliebtheit von Auslandssemestern in Nordeuropa.',
        explanationAr:
          'يتحدث النص 1 عن تزايد إقبال الطلاب الألمان على الجامعات في شمال أوروبا.',
      },
      {
        id: 2,
        paragraphs: [
          'Zugvögel im eigenen Garten zählen, die Wasserqualität kleiner Bäche messen oder historische Postkarten digitalisieren: Bei sogenannten Citizen-Science-Projekten wirken tausende Freiwillige aktiv an echten Forschungsstudien mit.',
          'Wissenschaftler erhalten so flächendeckende Datensätze, die ein kleines Institut allein niemals erheben könnte, während die Teilnehmenden faszinierende Einblicke in wissenschaftliche Methoden gewinnen.',
        ],
        solution: 'f',
        explanationDe:
          'Text 2 beschreibt Citizen-Science-Projekte, bei denen Bürger Daten für Forscher sammeln.',
        explanationAr:
          'يشرح النص 2 مشاريع علم المواطن التي يجمع فيها المتطوعون بيانات قيّمة للباحثين.',
      },
      {
        id: 3,
        paragraphs: [
          'Zwischen Hörsaal und Werkhalle wechseln Studierende in dualen Programmen im dreimonatigen Rhythmus. Während sie an der Hochschule wissenschaftliche Grundlagen vertiefen, wenden sie ihr Wissen im Partnerunternehmen unmittelbar an realen Projekten an.',
          'Ein großer Pluspunkt für viele Schulabgänger ist neben der starken Praxisnähe das monatliche Gehalt, das finanzielle Unabhängigkeit während des Studiums ermöglicht.',
        ],
        solution: 'a',
        explanationDe:
          'Text 3 stellt duale Studiengänge als Verbindung von Studium, Praxis und fester Vergütung vor.',
        explanationAr:
          'يوضح النص 3 أن الدراسة المزدوجة تجمع بين النظرية الأكاديمية والتطبيق العملي براتب شهري.',
      },
      {
        id: 4,
        paragraphs: [
          'Lange Zeit lagen viele Forschungsergebnisse hinter teuren Bezahlschranken großer Fachverlage verborgen. Dank des Open-Access-Prinzips veröffentlichen immer mehr Hochschulen und Stiftungen ihre Studien heute kostenfrei im Internet.',
          'Davon profitieren nicht nur kleinere Universitäten in aller Welt, sondern auch Lehrkräfte, medizinische Fachkräfte und mittelständische Betriebe.',
        ],
        solution: 'c',
        explanationDe:
          'Text 4 erklärt die Vorteile frei zugänglicher Fachliteratur (Open Access) für den Wissensaustausch.',
        explanationAr:
          'يبين النص 4 كيف يسهل الوصول المفتوح والمجاني للأبحاث العلمية تبادل المعرفة عالمياً.',
      },
      {
        id: 5,
        paragraphs: [
          'Die erste zwanzigseitige Hausarbeit stellt viele Erstsemester vor unerwartete Hürden: Wie grenzt man eine Forschungsfrage sinnvoll ein, und wie zitiert man Quellen korrekt? Genau hier setzen universitäre Schreibzentren an.',
          'In individuellen Beratungsgesprächen und kompakten Workshops lernen Studierende Schritt für Schritt, komplexe Argumente klar und überzeugend zu gliedern.',
        ],
        solution: 'e',
        explanationDe:
          'Text 5 schildert, wie Schreibzentren Studierende beim Verfassen wissenschaftlicher Arbeiten unterstützen.',
        explanationAr:
          'يتناول النص 5 دور مراكز الكتابة الأكاديمية في مساعدة الطلاب على إعداد أبحاثهم الجامعية.',
      },
    ],
  },
  {
    id: 'b2sp-t3-l1-set15',
    part: 'lesen-1',
    setNumber: 15,
    collectionLabel: 'B2 telc Spezial – Teil 3',
    titleDe: 'Set 15 · Natur, Wasser & Artenschutz',
    titleAr: 'المجموعة 15 · الطبيعة والمياه وحماية الأنواع',
    themeTag: 'Natur & Ökologie',
    durationMinutes: 15,
    maxPoints: 25,
    instructionDe: LESEN1_INSTRUCTION_DE,
    instructionAr: LESEN1_INSTRUCTION_AR,
    headings: {
      a: 'Bunte Blühstreifen am Wegesrand schaffen Lebensraum für Wildbienen',
      b: 'Naturnahe Flussauen bieten wirksamen Schutz vor Überschwemmungen',
      c: 'Biber sollen aus europäischen Flüssen wieder vertrieben werden',
      d: 'Heimische Biber gestalten Gewässer positiv für viele Tierarten um',
      e: 'Meeresbiologen züchten hitzeresistente Korallen im Forschungslabor',
      f: 'Getreideanbau wird in Mitteleuropa komplett eingestellt',
      g: 'Neue Getreidesorten kommen besser mit langen Trockenphasen zurecht',
      h: 'Straßenränder müssen aus Sicherheitsgründen wöchentlich gemäht werden',
      i: 'Flüsse werden wieder verstärkt in gerade Betonkanäle geleitet',
      j: 'Regenwälder wachsen inzwischen schneller als vor hundert Jahren',
    },
    texts: [
      {
        id: 1,
        paragraphs: [
          'Statt kurz geschorener Rasenflächen säumen in immer mehr Städten und Dörfern heimische Margeriten, Kornblumen und Klatschmohn die Straßenränder. Wenn die Grünflächen erst spät im Jahr gemäht werden, finden Wildbienen und Schmetterlinge über Monate hinweg reichlich Nahrung.',
          'Neben dem ökologischen Nutzen freuen sich auch viele Kommunen über geringere Pflegekosten und lebendige Farbakzente im Ortsbild.',
        ],
        solution: 'a',
        explanationDe:
          'Text 1 zeigt, wie Wildblumen-Blühstreifen Wildbienen und Insekten neuen Lebensraum bieten.',
        explanationAr:
          'يوضح النص 1 كيف توفر أشرطة الزهور البرية على جوانب الطرق موطناً وغذاءً للنحل البري.',
      },
      {
        id: 2,
        paragraphs: [
          'Wo Flüsse in der Vergangenheit begradigt und zwischen enge Deiche gezwängt wurden, schießen Wassermassen bei starkem Dauerregen ungebremst flussabwärts. Wasserwirtschaftsämter verlegen deshalb an ausgewählten Abschnitten die Dämme weiter ins Hinterland.',
          'Entstehen wieder breite Auenlandschaften, kann sich das Hochwasser dort schadlos ausbreiten und entlastet die dahinterliegenden Städte erheblich.',
        ],
        solution: 'b',
        explanationDe:
          'Text 2 beschreibt den natürlichen Hochwasserschutz durch wiederhergestellte Flussauen.',
        explanationAr:
          'يشرح النص 2 كيف تحمي السهول النهرية الطبيعية المدن من مخاطر الفيضانات.',
      },
      {
        id: 3,
        paragraphs: [
          'Lange Zeit galt der Biber in weiten Teilen Deutschlands als ausgerottet, heute baut das kräftige Nagetier wieder an zahlreichen Bächen seine Dämme aus Ästen und Schlamm. Die aufgestauten Tümpel speichern Wasser selbst in trockenen Sommermonaten.',
          'Von diesen vielfältigen Kleinbiotopen profitieren zugleich Frösche, Libellen, seltene Wasservögel und junge Fische.',
        ],
        solution: 'd',
        explanationDe:
          'Text 3 würdigt die positive ökologische Wirkung von Bibern auf Gewässer und Artenvielfalt.',
        explanationAr:
          'يبين النص 3 الدور الإيجابي للقندس في تحسين البيئة المائية ودعم تنوع الكائنات الحية.',
      },
      {
        id: 4,
        paragraphs: [
          'Erwärmt sich das Meerwasser über längere Zeit, verlieren tropische Korallenriffe ihre lebenswichtigen Algen und bleichen aus. In spezialisierten Meerwasser-Aquarien untersuchen Forschungsteams derzeit Korallenarten, die von Natur aus höhere Temperaturen verkraften.',
          'Kleine Ableger dieser robusten Kolonien werden anschließend gezielt in geschädigten Küstenabschnitten ausgepflanzt, um die Regeneration der Riffe zu beschleunigen.',
        ],
        solution: 'e',
        explanationDe:
          'Text 4 berichtet über die Laborzucht hitzeresistenter Korallen zum Schutz von Riffen.',
        explanationAr:
          'يتحدث النص 4 عن استزراع الشعاب المرجانية المقاومة للحرارة في المختبرات لحماية البحار.',
      },
      {
        id: 5,
        paragraphs: [
          'Heiße Frühsommer mit wochenlanger Dürre machen klassischen Weizenfeldern zunehmend zu schaffen. Pflanzenzüchter greifen deshalb verstärkt auf alte regionale Sorten zurück und kombinieren deren tiefreichende Wurzeln mit ertragreichen modernen Linien.',
          'Erste Feldversuche bestätigen, dass diese angepassten Sorten selbst bei deutlich weniger Niederschlag stabile Ernten liefern.',
        ],
        solution: 'g',
        explanationDe:
          'Text 5 behandelt neue, trockenresistente Getreidesorten für trockene Sommer.',
        explanationAr:
          'يشرح النص 5 تطوير أصناف جديدة من الحبوب أكثر قدرة على تحمل فترات الجفاف الطويلة.',
      },
    ],
  },
  {
    id: 'b2sp-t3-l1-set16',
    part: 'lesen-1',
    setNumber: 16,
    collectionLabel: 'B2 telc Spezial – Teil 3',
    titleDe: 'Set 16 · Wohnen, Nachbarschaft & neue Bauideen',
    titleAr: 'المجموعة 16 · السكن والجوار وأفكار البناء الجديدة',
    themeTag: 'Wohnen & Bauen',
    durationMinutes: 15,
    maxPoints: 25,
    instructionDe: LESEN1_INSTRUCTION_DE,
    instructionAr: LESEN1_INSTRUCTION_AR,
    headings: {
      a: 'Wohnprojekte bringen Jung und Alt unter einem gemeinsamen Dach zusammen',
      b: 'Leerstehende Kaufhäuser werden zu gemischten Bildungs- und Kulturorten',
      c: 'Altbauten dürfen in Innenstädten nicht mehr modernisiert werden',
      d: 'Kompakte Kleinhäuser bieten bezahlbare Wohnlösungen auf Zeit',
      e: 'Wohnanlagen teilen elektrische Lastenräder für den Wocheneinkauf',
      f: 'Aufzüge und bodengleiche Duschen machen historische Häuser zukunftsfest',
      g: 'Hochhäuser werden künftig ausschließlich aus Glas errichtet',
      h: 'Mietverträge in Großstädten werden auf maximal sechs Monate begrenzt',
      i: 'Privatgärten müssen überall durch Parkhäuser ersetzt werden',
      j: 'Neue Vorschriften verbieten Gemeinschaftsräume in Mietshäusern',
    },
    texts: [
      {
        id: 1,
        paragraphs: [
          'Alleinlebende Senioren schätzen verlässliche Kontakte im Haus, während junge Familien oft eine helfende Hand nach der Schule suchen. In Mehrgenerationen-Wohnprojekten teilen sich Menschen verschiedener Altersgruppen bewusst Gemeinschaftsküchen, Gärten und Werkstätten.',
          'Jede Partei behält dabei ihre eigene abgeschlossene Wohnung, profitiert aber im Alltag von gegenseitiger Unterstützung und lebendiger Nachbarschaft.',
        ],
        solution: 'a',
        explanationDe:
          'Text 1 beschreibt Mehrgenerationen-Wohnprojekte für Jung und Alt.',
        explanationAr:
          'يصف النص 1 مشاريع السكن متعددة الأجيال التي تجمع الشباب وكبار السن في مبنى واحد.',
      },
      {
        id: 2,
        paragraphs: [
          'Wenn traditionsreiche Warenhäuser in Fußgängerzonen schließen, bleiben oft gewaltige Gebäude im Herzen der Stadt verwaist. Mehrere Kommunen nutzen diese zentralen Flächen nun als lebendige Mischung aus Stadtbibliothek, Volkshochschule, Markthalle und Start-up-Büros.',
          'Statt aufwändiger Abrisse bleibt die bestehende Bausubstanz erhalten und belebt die umliegenden Geschäftsstraßen neu.',
        ],
        solution: 'b',
        explanationDe:
          'Text 2 zeigt die kreative Umnutzung leerstehender Kaufhäuser zu Kultur- und Bildungsorten.',
        explanationAr:
          'يوضح النص 2 إعادة توظيف المتاجر الكبرى الفارغة كمراكز ثقافية وتعليمية نابضة بالحياة.',
      },
      {
        id: 3,
        paragraphs: [
          'Zwischen zwanzig und dreißig Quadratmeter Wohnfläche, klug verbaute Klappmöbel und minimale Heizkosten: Modulare Kleinhäuser ziehen längst nicht mehr nur Aussteiger an. Auf ungenutzten Baulücken können sie zeitlich befristet bezahlbaren Wohnraum für Studierende oder Berufspendler schaffen.',
          'Wird das Grundstück später anderweitig benötigt, lassen sich die leichten Holzmodule komplett abbauen und an einem neuen Standort weiter nutzen.',
        ],
        solution: 'd',
        explanationDe:
          'Text 3 stellt kompakte modulare Kleinhäuser als flexible, bezahlbare Wohnlösung vor.',
        explanationAr:
          'يتحدث النص 3 عن المنازل الصغيرة المدمجة كحل سكني مؤقت وميسور التكلفة.',
      },
      {
        id: 4,
        paragraphs: [
          'Getränkekisten transportieren, zwei Kinder zur Kita bringen oder einen kleinen Schrank abholen: Nicht jeder Haushalt möchte dafür ein eigenes Zweitauto unterhalten. Immer mehr Wohnungsbaugenossenschaften stellen ihren Mietern daher gemeinschaftlich buchbare E-Lastenräder direkt im Innenhof bereit.',
          'Über eine Haus-App reservieren Bewohner das passende Rad für einige Stunden kostenlos oder gegen eine winzige Wartungspauschale.',
        ],
        solution: 'e',
        explanationDe:
          'Text 4 schildert das Teilen elektrischer Lastenräder in Wohnanlagen.',
        explanationAr:
          'يشرح النص 4 توفير دراجات شحن كهربائية مشتركة لسكان المجمعات السكنية لتسهيل التسوق.',
      },
      {
        id: 5,
        paragraphs: [
          'Hohe Decken und knarrende Holzdielen machen Altbauten besonders beliebt, doch steile Treppenhäuser und hohe Badewannen werden im Alter oft zum Hindernis. Durch nachträglich angebaute Außenaufzüge, verbreiterte Türrahmen und schwellenlose Bäder lassen sich viele historische Häuser behutsam anpassen.',
          'So können langjährige Mieter selbst mit Gehhilfe in ihrem vertrauten Viertel wohnen bleiben.',
        ],
        solution: 'f',
        explanationDe:
          'Text 5 beschreibt barrierefreie Umbauten in Altbauten wie Außenaufzüge und bodengleiche Duschen.',
        explanationAr:
          'يبين النص 5 كيف تساعد المصاعد والحمامات الخالية من العتبات في تكييف المباني القديمة لكبار السن.',
      },
    ],
  },
  {
    id: 'b2sp-t3-l1-set17',
    part: 'lesen-1',
    setNumber: 17,
    collectionLabel: 'B2 telc Spezial – Teil 3',
    titleDe: 'Set 17 · Konsum, Energie & Verbraucherrechte',
    titleAr: 'المجموعة 17 · الاستهلاك والطاقة وحقوق المستهلك',
    themeTag: 'Verbraucher & Markt',
    durationMinutes: 15,
    maxPoints: 25,
    instructionDe: LESEN1_INSTRUCTION_DE,
    instructionAr: LESEN1_INSTRUCTION_AR,
    headings: {
      a: 'Nachfüllstationen für Nudeln und Nüsse erobern reguläre Supermärkte',
      b: 'Farbskalen auf Lebensmitteln helfen beim raschen Vergleich im Regal',
      c: 'Flexible Strompreise belohnen das Waschen bei viel Wind und Sonne',
      d: 'Ein Pflicht-Button erleichtert das Kündigen von Online-Verträgen',
      e: 'Abendliche Wochenmärkte kommen Berufstätigen zeitlich entgegen',
      f: 'Supermärkte stellen komplett auf reine Online-Lieferung um',
      g: 'Verbraucher müssen Verträge künftig wieder per Einschreiben kündigen',
      h: 'Stromzähler werden ab sofort nur noch einmal alle fünf Jahre abgelesen',
      i: 'Wochenmärkte dürfen nur noch im Winter öffnen',
      j: 'Lebensmittelhersteller verzichten vollständig auf Zutatenlisten',
    },
    texts: [
      {
        id: 1,
        paragraphs: [
          'Bislang musste man für unverpackte Haferflocken, Linsen oder Mandeln oft eigens einen spezialisierten Bioladen aufsuchen. Inzwischen integrieren auch große Supermarktketten feste Abfüllstationen direkt neben der Obstabteilung.',
          'Kunden wiegen ihre mitgebrachten Behälter an einer elektronischen Waage leer ab, füllen die gewünschte Menge ein und sparen so bei jedem Einkauf mehrere Kunststoffbeutel ein.',
        ],
        solution: 'a',
        explanationDe:
          'Text 1 zeigt, wie Abfüllstationen für unverpackte Grundnahrungsmittel in reguläre Supermärkte einziehen.',
        explanationAr:
          'يتناول النص 1 انتشار محطات التعبئة دون تغليف للمعكرونة والمكسرات داخل المتاجر الكبرى.',
      },
      {
        id: 2,
        paragraphs: [
          'Kleingedruckte Nährwerttabellen auf der Rückseite von Verpackungen werden beim schnellen Einkauf nach Feierabend selten studiert. Eine gut sichtbare fünfstufige Farbskala auf der Vorderseite zeigt hingegen auf einen Blick, wie ausgewogen ein Produkt im Vergleich zu ähnlichen Artikeln derselben Kategorie ist.',
          'Verbraucherzentralen beobachten, dass viele Hersteller daraufhin den Zucker- und Salzgehalt in Müslis und Fertigsoßen spürbar gesenkt haben.',
        ],
        solution: 'b',
        explanationDe:
          'Text 2 beschreibt den Nutzen farbiger Nährwert-Skalen für schnelle Vergleiche beim Einkauf.',
        explanationAr:
          'يوضح النص 2 كيف تساعد مؤشرات الألوان الغذائية على مقارنة المنتجات بسرعة أثناء التسوق.',
      },
      {
        id: 3,
        paragraphs: [
          'Wenn mittags kräftig die Sonne scheint oder nachts starker Wind weht, ist an der Strombörse oft reichlich günstige Energie vorhanden. Mit dynamischen Stromtarifen und einem intelligenten Messsystem können Haushalte ihre Waschmaschine oder das Elektroauto gezielt in diese preiswerten Stunden legen.',
          'Dadurch sinkt nicht nur die eigene Jahresrechnung, sondern das Stromnetz wird in Spitzenzeiten spürbar entlastet.',
        ],
        solution: 'c',
        explanationDe:
          'Text 3 erklärt dynamische Stromtarife, die Verbrauch bei hohem Angebot erneuerbarer Energie belohnen.',
        explanationAr:
          'يشرح النص 3 تعرفات الكهرباء المرنة التي تكافئ تشغيل الأجهزة في أوقات وفرة طاقة الشمس والرياح.',
      },
      {
        id: 4,
        paragraphs: [
          'Ein Zeitschriften-Abo oder eine Fitnessstudio-Mitgliedschaft war online oft in zwei Minuten abgeschlossen, doch die Kündigung versteckte sich in endlosen Untermenüs. Seit der Einführung des gesetzlichen Kündigungsbuttons müssen Anbieter auf ihrer Website eine klar beschriftete Schaltfläche bereitstellen.',
          'Mit wenigen Klicks und einer sofortigen E-Mail-Bestätigung lassen sich laufende Verträge nun rechtssicher und ohne Papierkram beenden.',
        ],
        solution: 'd',
        explanationDe:
          'Text 4 erläutert die Erleichterung von Vertragskündigungen durch den gesetzlichen Kündigungsbutton.',
        explanationAr:
          'يبين النص 4 كيف يسهل زر الإلغاء الإلزامي إنهاء الاشتراكات والعقود الإلكترونية بسهولة.',
      },
      {
        id: 5,
        paragraphs: [
          'Klassische Bauernmärkte öffnen häufig dienstags und freitags am Vormittag – genau dann, wenn viele Menschen im Büro oder in der Werkstatt stehen. Immer mehr Städte richten daher zusätzliche Feierabendmärkte von 16 bis 20 Uhr ein.',
          'Regionale Erzeuger bieten dort frisches Gemüse, Käse und Brot an, während kleine Stände mit warmen Snacks den Einkauf zu einem geselligen Treffpunkt im Viertel machen.',
        ],
        solution: 'e',
        explanationDe:
          'Text 5 berichtet über abendliche Wochenmärkte, die Berufstätigen entgegenkommen.',
        explanationAr:
          'يتحدث النص 5 عن الأسواق الأسبوعية المسائية التي تلائم أوقات الموظفين بعد انتهاء العمل.',
      },
    ],
  },
  {
    id: 'b2sp-t3-l1-set18',
    part: 'lesen-1',
    setNumber: 18,
    collectionLabel: 'B2 telc Spezial – Teil 3',
    titleDe: 'Set 18 · Kunst, Kultur & digitales Erbe',
    titleAr: 'المجموعة 18 · الفن والثقافة والتراث الرقمي',
    themeTag: 'Kultur & Geschichte',
    durationMinutes: 15,
    maxPoints: 25,
    instructionDe: LESEN1_INSTRUCTION_DE,
    instructionAr: LESEN1_INSTRUCTION_AR,
    headings: {
      a: 'Archive retten historische Filmklassiker durch aufwendige Digitalisierung',
      b: 'Offene Straßenmusik-Tage verwandeln Innenstädte in kostenlose Bühnen',
      c: 'Ehemalige Fabriken und Zechen ziehen als Kulturorte neue Besucher an',
      d: 'Jugendtheater lassen Schülerinnen und Schüler eigene Stücke entwickeln',
      e: 'Virtuelle 3D-Rundgänge öffnen historische Schlösser für alle Welt',
      f: 'Museen verbieten künftig sämtliche Ausstellungen zur Industriegeschichte',
      g: 'Alte Filmrollen dürfen aus Sicherheitsgründen nicht mehr gezeigt werden',
      h: 'Straßenmusik wird in deutschen Innenstädten vollständig untersagt',
      i: 'Theater schließen alle Jugendabteilungen wegen fehlender Ideen',
      j: 'Historische Schlösser dürfen künftig nicht mehr fotografiert werden',
    },
    texts: [
      {
        id: 1,
        paragraphs: [
          'Jahrzehntealte Filmrollen aus Zelluloid schrumpfen, verblassen oder werden mit der Zeit brüchig. In spezialisierten Filmarchiven scannen Fachleute jedes einzelne Bild hochauflösend ein, entfernen Kratzer behutsam und stellen den ursprünglichen Ton wieder her.',
          'Auf diese Weise bleiben wertvolle Zeitdokumente und Klassiker der Kinogeschichte auch für künftige Generationen in gestochen scharfer Qualität erhalten.',
        ],
        solution: 'a',
        explanationDe:
          'Text 1 schildert die aufwendige Restaurierung und Digitalisierung alter Filmklassiker.',
        explanationAr:
          'يشرح النص 1 جهود الأرشيفات في ترميم ورقمنة الأفلام التاريخية الكلاسيكية.',
      },
      {
        id: 2,
        paragraphs: [
          'An einem Juni-Wochenende erklingen in über achtzig Städten von der Fußgängerzone bis zum Stadtpark kostenlose Konzerte von Hobbybands, Chören und Solisten. Ganz gleich ob Klassik, Jazz oder Folk – wer Lust hat, meldet sich vorab für einen Spielort an.',
          'Die offene Veranstaltung bringt Musik mitten in den Alltag und lädt Passanten spontan zum Stehenbleiben und Mitklatschen ein.',
        ],
        solution: 'b',
        explanationDe:
          'Text 2 beschreibt offene Straßenmusik-Festivals mit kostenlosen Bühnen in der Stadt.',
        explanationAr:
          'يتحدث النص 2 عن أيام موسيقى الشوارع المفتوحة التي تحول المدن إلى مسارح مجانية.',
      },
      {
        id: 3,
        paragraphs: [
          'Wo früher Kohle gefördert oder Stahl geschmolzen wurde, begeistern heute gewaltige Maschinenhallen als Kulisse für Ausstellungen, Konzerte und Lichtkunst. Besonders im Ruhrgebiet und im Saarland hat sich die Industriekultur zu einem echten Publikumsmagneten entwickelt.',
          'Ehemalige Bergleute führen Besuchergruppen oft persönlich durch die Anlagen und verbinden Technikgeschichte mit lebendigen eigenen Erinnerungen.',
        ],
        solution: 'c',
        explanationDe:
          'Text 3 zeigt, wie ehemalige Fabriken und Zechen als lebendige Kulturorte genutzt werden.',
        explanationAr:
          'يوضح النص 3 تحول المصانع والمناجم القديمة إلى مراكز ثقافية ومتاحف تجذب الزوار.',
      },
      {
        id: 4,
        paragraphs: [
          'Statt ausschließlich klassische Dramen nachzuspielen, öffnen viele Stadt- und Staatstheater heute eigene Jugendclubs, in denen Teenager selbst Texte schreiben, Kostüme entwerfen und Regie führen. Themen wie Freundschaft, Zukunftsängste oder soziale Medien stehen dabei im Mittelpunkt.',
          'Pädagogen beobachten, wie stark die gemeinsame Bühnenarbeit das Selbstvertrauen und die Ausdrucksfähigkeit der Jugendlichen stärkt.',
        ],
        solution: 'd',
        explanationDe:
          'Text 4 stellt Jugendtheater vor, in denen Jugendliche eigene Stücke erarbeiten.',
        explanationAr:
          'يبين النص 4 كيف تتيح مسارح الشباب للطلاب تأليف وإخراج عروضهم المسرحية الخاصة.',
      },
      {
        id: 5,
        paragraphs: [
          'Nicht jeder Interessierte kann eine weite Reise antreten oder enge Wendeltreppen in mittelalterlichen Burgen hinaufsteigen. Mit hochauflösenden Laserscans erstellen Kulturstiftungen heute interaktive 3D-Modelle ganzer Schlösser und historischer Bibliotheken.',
          'Am heimischen Bildschirm lassen sich Fresken, Möbel und Infotafeln bis ins kleinste Detail erkunden – inklusive mehrsprachiger Audiokommentare.',
        ],
        solution: 'e',
        explanationDe:
          'Text 5 beschreibt virtuelle 3D-Rundgänge durch historische Schlösser und Kulturstätten.',
        explanationAr:
          'يتناول النص 5 الجولات الافتراضية ثلاثية الأبعاد التي تفتح القصور التاريخية للجميع حول العالم.',
      },
    ],
  },
];
