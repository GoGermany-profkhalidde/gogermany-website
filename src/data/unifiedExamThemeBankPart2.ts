import type { UnifiedThemeBlueprint } from './unifiedExamThemeBankPart1';

export const THEME_BLUEPRINTS_PART_2: UnifiedThemeBlueprint[] = [
  // SET 9: Wohnen, Alltag & Konsum — Einkaufen, Reklamation & Nachhaltigkeit
  {
    setNumber: 9,
    slug: 'einkaufen-reklamation-nachhaltigkeit',
    domain: 'wohnen',
    domainLabelDe: 'Wohnen, Alltag & Konsum',
    title: 'Einkaufen, Reklamation & Nachhaltigkeit',
    readingTextsBasic: [
      {
        title: 'Umtausch und Garantie beim Einkauf',
        body: 'Wenn ein neues Gerät defekt ist, haben Kunden in Deutschland zwei Jahre Gewährleistung. Bewahren Sie deshalb den Kassenbon oder die Rechnung gut auf. Im Online-Handel kann man Waren meistens innerhalb von 14 Tagen zurückschicken.',
      },
      {
        title: 'Pfandsystem für Flaschen',
        body: 'Auf viele Plastikflaschen und Dosen zahlt man beim Einkauf 25 Cent Pfand. Wenn man die leeren Flaschen im Supermarkt am Automaten abgibt, bekommt man das Geld zurück. Das schützt die Umwelt.',
      },
      {
        title: 'Reparieren statt Wegwerfen',
        body: 'In vielen Städten gibt es kostenlose Repair-Cafés. Dort helfen Ehrenamtliche, kaputte Toaster, Fahrräder oder Kleidung zu reparieren. Das spart Geld und vermeidet Müll.',
      },
    ],
    readingTextsAdvanced: [
      {
        title: 'Verbraucherrechte im Online- und Einzelhandel',
        body: 'Bei Sachmängeln greift in Deutschland eine zweijährige gesetzliche Gewährleistung, wobei Händler zunächst nachbessern oder Ersatz liefern müssen. Beim Online-Kauf besteht zudem ein vierzehntägiges Widerrufsrecht ohne Angabe von Gründen, sofern es sich nicht um personalisierte Produkte handelt.',
      },
      {
        title: 'Kreislaufwirtschaft durch konsequentes Pfandsystem',
        body: 'Das deutsche Einweg- und Mehrwegpfandsystem erzielt Rücklaufquoten von über 95 Prozent. Durch die sortenreine Sammlung lassen sich Kunststoffe und Glas effizient wiederverwerten, wodurch Rohstoffe eingespart und Abfälle im öffentlichen Raum spürbar reduziert werden.',
      },
      {
        title: 'Repair-Cafés als Gegenbewegung zur Wegwerfkultur',
        body: 'Immer mehr Konsumenten hinterfragen kurzlebige Elektronikprodukte und besuchen ehrenamtliche Repair-Cafés. Unter fachkundiger Anleitung werden Kleingeräte instand gesetzt, was nicht nur Ressourcen schont, sondern auch technisches Alltagswissen an die nächste Generation weitergibt.',
      },
    ],
    readingQuestions: [
      { targetIndex: 0, promptBasic: 'Wie lange kann man online gekaufte Ware meistens zurücksenden?', promptAdvanced: 'Welches Recht schützt Verbraucher beim Online-Einkauf laut Text 1?', options: ['14 Tage Widerrufsrecht (und zwei Jahre Gewährleistung bei Mängeln).', 'Nur am selben Tag für eine Stunde.', 'Online-Käufe können nie reklamiert werden.'], correctIndex: 0, explanationDe: '14 Tage Widerrufsrecht im Online-Handel und 2 Jahre gesetzliche Gewährleistung.', explanationAr: 'حق الإرجاع لمدة 14 يوماً في التسوق الإلكتروني وضمان قانوني لمدة سنتين.', evidenceQuote: '14 Tagen / vierzehntägiges Widerrufsrecht' },
      { targetIndex: 1, promptBasic: 'Was passiert, wenn man leere Pfandflaschen zurückbringt?', promptAdvanced: 'Welchen ökologischen Effekt hat das deutsche Pfandsystem laut Text 2?', options: ['Man erhält das Pfand zurück und Rohstoffe werden recycelt.', 'Man muss eine Strafgebühr zahlen.', 'Die Flaschen werden verbrannt.'], correctIndex: 0, explanationDe: 'Rücklaufquoten über 95 % sichern effizientes Recycling und weniger Müll.', explanationAr: 'يسترد الزبون المبلغ وتُعاد تدوير القنينات بنسبة تفوق 95%.', evidenceQuote: 'Rücklaufquoten von über 95 Prozent' },
      { targetIndex: 2, promptBasic: 'Was macht man in einem Repair-Café?', promptAdvanced: 'Welchen doppelten Nutzen bieten Repair-Cafés laut Text 3?', options: ['Man repariert defekte Dinge mit Hilfe und schont Ressourcen.', 'Man kauft teure Luxusgeräte.', 'Man entsorgt Hausmüll.'], correctIndex: 0, explanationDe: 'Reparieren spart Geld, vermeidet Abfall und vermittelt praktisches Wissen.', explanationAr: 'إصلاح الأجهزة يحمي الموارد ويقلل النفايات وينقل الخبرة.', evidenceQuote: 'Ressourcen schont / technisches Alltagswissen' },
      { targetIndex: 0, promptBasic: 'Was sollte man nach dem Kauf gut aufbewahren?', promptAdvanced: 'Für welche Produkte gilt das 14-tägige Widerrufsrecht nicht?', options: ['Kassenbon/Rechnung aufbewahren; personalisierte Waren sind vom Widerruf ausgenommen.', 'Die Einkaufstüte aus Papier.', 'Den Werbeprospekt.'], correctIndex: 0, explanationDe: 'Belege sichern Ansprüche; Maßanfertigungen sind vom Widerruf ausgeschlossen.', explanationAr: 'يجب حفظ الفاتورة، والمنتجات المخصصة حسب الطلب مستثناة من الإرجاع.', evidenceQuote: 'personalisierte Produkte' },
      { targetIndex: 1, promptBasic: 'Wie hoch ist das Pfand auf viele Einweg-Plastikflaschen?', promptAdvanced: 'Warum funktioniert die Wiederverwertung beim Pfandsystem so gut?', options: ['25 Cent; durch sortenreine Sammlung am Automaten.', '5 Euro pro Flasche.', 'Pfand gibt es nur in Apotheken.'], correctIndex: 0, explanationDe: 'Sortenreine Rückgabe ermöglicht hochwertiges Recycling.', explanationAr: '25 سنتاً والجمع المنفصل يسهل إعادة التدوير.', evidenceQuote: 'sortenreine Sammlung' },
    ],
    sprachbausteineTitle: 'Reklamation eines defekten Laptops',
    sprachbausteineBodyBasic:
      'Sehr geehrte Damen und Herren, am 5. März habe ich [1] Ihrem Online-Shop einen Laptop bestellt. Leider funktioniert der Bildschirm [2] drei Tagen nicht mehr. [3] ich das Gerät dringend für meinen Deutschkurs brauche, bitte ich um eine schnelle Lösung. Ich schicke Ihnen das Gerät [4] Originalverpackung zurück. Bitte erstatten Sie mir den Betrag [5] senden Sie ein neues Gerät.',
    sprachbausteineBodyAdvanced:
      'Sehr geehrte Damen und Herren, am 5. März habe ich [1] Ihrem Online-Shop einen Laptop (Bestellnummer 8842) erworben. Bedauerlicherweise weist das Display bereits [2] drei Tagen einen Defekt auf. [3] ich das Gerät dringend für meine Prüfungsvorbereitung benötige, ersuche ich Sie um zügige Nacherfüllung. Das Gerät sende ich [4] vollständiger Originalverpackung zurück. Bitte tauschen Sie es aus [5] erstatten Sie den Kaufpreis.',
    sprachbausteineItems: [
      { prompt: 'Lücke [1]: Lokale Präposition (Dativ)', options: ['in', 'an', 'zu'], correctIndex: 0, explanationDe: '„in Ihrem Online-Shop“ (Dativ).', explanationAr: 'في متجركم الإلكتروني: in Ihrem Online-Shop.' },
      { prompt: 'Lücke [2]: Zeitdauer bis heute / nach Frist', options: ['seit / nach', 'gegen', 'ohne'], correctIndex: 0, explanationDe: '„seit drei Tagen“ (Beginn) bzw. „nach drei Tagen“.', explanationAr: 'منذ / بعد ثلاثة أيام.' },
      { prompt: 'Lücke [3]: Kausale Konjunktion', options: ['Da', 'Obwohl', 'Trotzdem'], correctIndex: 0, explanationDe: 'Begründet die Dringlichkeit am Satzanfang.', explanationAr: 'أداة التعليل Da.' },
      { prompt: 'Lücke [4]: Präposition mit Dativ', options: ['in', 'mit', 'über'], correctIndex: 0, explanationDe: '„in Originalverpackung“.', explanationAr: 'في العلبة الأصلية: in Originalverpackung.' },
      { prompt: 'Lücke [5]: Alternative Konjunktion', options: ['oder', 'weil', 'damit'], correctIndex: 0, explanationDe: 'Bietet zwei gleichwertige Lösungen an (Ersatz oder Erstattung).', explanationAr: 'للتخيير نستخدم oder.' },
    ],
    listeningTitle: 'Kundengespräch im Elektrogeschäft',
    listeningTranscriptBasic: [
      { speaker: 'Kundin', text: 'Entschuldigung, ich habe gestern diese Kopfhörer gekauft, aber die linke Seite funktioniert nicht.' },
      { speaker: 'Verkäufer', text: 'Das tut mir leid! Haben Sie den Kassenbon dabei? Dann tausche ich sie sofort gegen ein neues Paar um.' },
    ],
    listeningTranscriptAdvanced: [
      { speaker: 'Kundin', text: 'Guten Tag! Ich habe vor zwei Tagen diese Bluetooth-Kopfhörer bei Ihnen erworben, doch die linke Hörmuschel gibt keinen Ton mehr von sich.' },
      { speaker: 'Verkäufer', text: 'Das ist natürlich ärgerlich. Mit dem Kaufbeleg können wir den Artikel unmittelbar umtauschen oder Ihnen den Betrag direkt auf Ihre Karte zurückbuchen.' },
    ],
    listeningQuestions: [
      { prompt: 'Die Kundin reklamiert defekte Kopfhörer.', isTrueFalse: true, correctKey: 'richtig', explanationDe: 'Die linke Seite der Kopfhörer funktioniert nicht.', explanationAr: 'تشتكي الزبونة من عطل في السماعات.' },
      { prompt: 'Der Verkäufer bietet einen sofortigen Umtausch mit Kaufbeleg an.', isTrueFalse: true, correctKey: 'richtig', explanationDe: 'Mit Kassenbon erfolgt direkter Umtausch oder Erstattung.', explanationAr: 'يعرض البائع الاستبدال الفوري عند تقديم الفاتورة.' },
      { prompt: 'Die Kundin muss sechs Wochen auf eine Antwort warten.', isTrueFalse: true, correctKey: 'falsch', explanationDe: 'Die Lösung erfolgt sofort vor Ort.', explanationAr: 'يتم الحل فوراً في المتجر.' },
      { prompt: 'Was braucht der Verkäufer für den Umtausch?', isTrueFalse: false, options: ['Den Kassenbon bzw. Kaufbeleg.', 'Einen Reisepass.', 'Zwei Zeugen.'], correctKey: 'a', explanationDe: 'Der Kaufbeleg dient als Nachweis.', explanationAr: 'إيصال الشراء (الفاتورة).' },
    ],
    writingTaskType: 'Beschwerdebrief',
    writingTitle: 'Reklamation einer verspäteten und beschädigten Lieferung',
    writingSituation: 'Sie haben online einen Schreibtisch bestellt. Er kam zwei Wochen zu spät und hat einen tiefen Kratzer.',
    writingRegister: 'formell',
    writingPoints: [
      'Bestelldatum und genaue Beschreibung des Produkts',
      'Schilderung der beiden Mängel (Verspätung und Kratzer)',
      'Klare Forderung (Preisnachlass oder kostenloser Austausch)',
      'Fristsetzung für eine Rückmeldung (z. B. sieben Tage)',
    ],
    writingModelBasic:
      'Sehr geehrte Damen und Herren,\n\nam 2. April habe ich bei Ihnen einen Schreibtisch bestellt. Leider kam die Lieferung zwei Wochen zu spät an. Außerdem hat die Tischplatte einen großen Kratzer.\n\nIch bin sehr enttäuscht und bitte um einen kostenlosen Umtausch oder einen Preisnachlass von 30 Prozent. Bitte antworten Sie mir bis zum 25. April.\n\nMit freundlichen Grüßen\nHiba El-Fassi',
    writingModelAdvanced:
      'Sehr geehrte Damen und Herren,\n\nam 2. April habe ich über Ihren Online-Shop einen höhenverstellbaren Schreibtisch (Bestellnummer 4190) bestellt, dessen Lieferzeit mit fünf Werktagen angegeben war. Tatsächlich traf das Paket erst mit zweiwöchiger Verspätung bei mir ein.\n\nNoch ärgerlicher ist jedoch, dass die Tischplatte trotz unbeschädigter Außenverpackung einen tiefen Kratzer aufweist. In diesem Zustand kann ich die Ware nicht zum vollen Preis behalten.\n\nIch fordere Sie daher auf, mir entweder einen kostenlosen Austausch anzubieten oder einen angemessenen Preisnachlass von 25 Prozent zu gewähren. Bitte teilen Sie mir Ihre Entscheidung bis spätestens 25. April schriftlich mit.\n\nMit freundlichen Grüßen\nHiba El-Fassi',
    speakingPart1Topic: 'Nachhaltiges Einkaufen im Alltag',
    speakingPart1Task: 'Sprechen Sie darüber, worauf Sie beim Einkaufen besonders achten (Preis, Qualität, Umwelt).',
    speakingPart2Topic: 'Online-Shopping oder lokaler Einzelhandel?',
    speakingPart2Task: 'Diskutieren Sie die Auswirkungen des Online-Handels auf Innenstädte und Umwelt.',
    speakingPart3Topic: 'Kleidertausch-Nachmittag organisieren',
    speakingPart3Task: 'Planen Sie gemeinsam Raum, Werbung, Sortierung und Spende übriger Kleidung.',
    speakingDialogues: [
      [
        { speaker: 'Prüfling', text: 'Ich kaufe Obst und Gemüse am liebsten saisonal und unverpackt, weil man dadurch viel Plastikmüll vermeidet.' },
        { speaker: 'Prüfer/in', text: 'Achten Sie bei Kleidung auch auf Secondhand-Angebote?' },
      ],
      [
        { speaker: 'Partner A', text: 'Online-Bestellungen sind praktisch, aber die vielen Retouren belasten Klima und Paketboten enorm.' },
        { speaker: 'Partner B', text: 'Da hast du recht – vor Ort kann man Größen sofort probieren und lokale Läden unterstützen.' },
      ],
      [
        { speaker: 'Partner A', text: 'Sollen wir den Kleidertausch im Jugendzentrum machen und nicht getauschte Sachen spenden?' },
        { speaker: 'Partner B', text: 'Tolle Idee! Ich gestalte ein Plakat für unsere Sprachschule.' },
      ],
    ],
  },

  // SET 10: Umwelt, Klima & Energie — Erneuerbare Energien & Energiewende
  {
    setNumber: 10,
    slug: 'erneuerbare-energien',
    domain: 'umwelt',
    domainLabelDe: 'Umwelt, Klima & Energie',
    title: 'Erneuerbare Energien & Energiewende',
    readingTextsBasic: [
      {
        title: 'Strom aus Wind und Sonne',
        body: 'In Deutschland stammt inzwischen mehr als die Hälfte des Stroms aus erneuerbaren Quellen wie Windkraft und Solarenergie. Viele Hausbesitzer installieren Solarmodule auf ihrem Dach.',
      },
      {
        title: 'Energie sparen in der Wohnung',
        body: 'Mit kleinen Gewohnheiten spart man viel Strom und Heizkosten: Licht ausschalten, kurz stoßlüften statt das Fenster dauerhaft zu kippen und LED-Lampen verwenden.',
      },
      {
        title: 'Neue Berufe in der Energietechnik',
        body: 'Die Energiewende schafft viele neue Arbeitsplätze für Techniker, Elektroniker und Ingenieure. Fachkräfte für Solaranlagen und Wärmepumpen sind besonders gefragt.',
      },
    ],
    readingTextsAdvanced: [
      {
        title: 'Ausbau der Stromnetze und Speichertechnologien',
        body: 'Wind- und Solaranlagen decken bereits über fünfzig Prozent des deutschen Strombedarfs. Die zentrale Herausforderung besteht nun darin, leistungsfähige Stromtrassen vom windreichen Norden in den industriellen Süden auszubauen und überschüssige Energie in Großbatterien oder grünem Wasserstoff zu speichern.',
      },
      {
        title: 'Effizientes Heizen und Stromsparen im Haushalt',
        body: 'Energieberater betonen, dass bereits eine Absenkung der Raumtemperatur um ein Grad rund sechs Prozent Heizenergie einspart. Richtiges Stoßlüften bei abgedrehten Heizkörpern verhindert Schimmelbildung und senkt die jährliche Nebenkostenabrechnung merklich.',
      },
      {
        title: 'Grüne Technologien als Jobmotor',
        body: 'Die Transformation hin zu klimaneutraler Energieversorgung eröffnet hervorragende Berufschancen im Handwerk und Ingenieurwesen. Betriebe für Photovoltaik, Wärmepumpen und Gebäudeautomatisierung verzeichnen volle Auftragsbücher und suchen gezielt nach qualifiziertem Nachwuchs.',
      },
    ],
    readingQuestions: [
      { targetIndex: 0, promptBasic: 'Woher kommt heute mehr als die Hälfte des Stroms in Deutschland?', promptAdvanced: 'Welche technische Herausforderung nennt Text 1 bei der Energiewende?', options: ['Aus Wind und Sonne; Transportnetze und Energiespeicher müssen ausgebaut werden.', 'Nur aus Kohlekraftwerken.', 'Aus Batterien von Smartphones.'], correctIndex: 0, explanationDe: 'Über 50 % sind erneuerbar; Netzausbau und Speicher (Batterien/Wasserstoff) sind zentral.', explanationAr: 'أكثر من نصف الكهرباء من طاقة الرياح والشمس، والتحدي هو تطوير الشبكات والتخزين.', evidenceQuote: 'Stromtrassen / Großbatterien oder grünem Wasserstoff' },
      { targetIndex: 1, promptBasic: 'Wie lüftet man im Winter richtig?', promptAdvanced: 'Wie viel Heizenergie spart ein Grad niedrigere Raumtemperatur laut Text 2?', options: ['Kurz stoßlüften statt kippen; ein Grad weniger spart rund sechs Prozent.', 'Fenster den ganzen Tag gekippt lassen.', 'Die Heizung im Sommer voll aufdrehen.'], correctIndex: 0, explanationDe: 'Stoßlüften und 1 °C geringere Temperatur sparen ca. 6 % Heizenergie.', explanationAr: 'التهوية السريعة وخفض الحرارة بدرجة واحدة توفر نحو 6% من الطاقة.', evidenceQuote: 'rund sechs Prozent Heizenergie' },
      { targetIndex: 2, promptBasic: 'Welche Fachkräfte werden durch die Energiewende besonders gesucht?', promptAdvanced: 'Warum gelten grüne Technologien laut Text 3 als Jobmotor?', options: ['Techniker für Solaranlagen, Wärmepumpen und Elektrotechnik sind stark gefragt.', 'Alle Handwerksberufe verschwinden.', 'Es werden nur noch Piloten gesucht.'], correctIndex: 0, explanationDe: 'Photovoltaik, Wärmepumpen und Gebäudeautomatisierung schaffen viele sichere Stellen.', explanationAr: 'تخلق الطاقة الشمسية والمضخات الحرارية فرص عمل واسعة للمهندسين والتقنيين.', evidenceQuote: 'Photovoltaik, Wärmepumpen' },
      { targetIndex: 0, promptBasic: 'Wo bringen viele Hausbesitzer Solarmodule an?', promptAdvanced: 'In welcher Himmelsrichtung wird in Deutschland besonders viel Windstrom erzeugt?', options: ['Auf dem Dach; besonders viel Windkraft entsteht im Norden.', 'Im Keller ohne Fenster.', 'Unter der Straße.'], correctIndex: 0, explanationDe: 'Solarmodule liegen auf Dächern, Windparks schwerpunktmäßig im Norden.', explanationAr: 'الألواح على الأسطح ومعظم طاقة الرياح في الشمال.', evidenceQuote: 'windreichen Norden' },
      { targetIndex: 1, promptBasic: 'Was verhindert richtiges Stoßlüften zusätzlich?', promptAdvanced: 'Welcher Nebeneffekt wird beim Stoßlüften erwähnt?', options: ['Es beugt Schimmelbildung vor und senkt die Nebenkosten.', 'Es erhöht den Wasserverbrauch.', 'Es macht die Fenster kaputt.'], correctIndex: 0, explanationDe: 'Stoßlüften tauscht feuchte Luft schnell aus und schützt vor Schimmel.', explanationAr: 'يمنع تكون الرطوبة والعفن ويخفض الفاتورة.', evidenceQuote: 'verhindert Schimmelbildung' },
    ],
    sprachbausteineTitle: 'Leserbrief zur Solarenergie',
    sprachbausteineBodyBasic:
      'Sehr geehrte Redaktion, ich finde es großartig, [1] immer mehr Dächer Solaranlagen bekommen. Auch auf Balkonen [2] Mieter heute kleine Module nutzen. [3] die Anschaffung am Anfang etwas kostet, spart man später viel Stromgeld. Wichtig ist, [4] der Staat Familien dabei unterstützt. Nur gemeinsam können wir das Klima [5].',
    sprachbausteineBodyAdvanced:
      'Sehr geehrte Redaktion, es ist erfreulich, [1] der Ausbau von Photovoltaik so rasch voranschreitet. Selbst Mieter [2] mittlerweile über sogenannte Balkonkraftwerke eigenen Strom erzeugen. [3] die Investition anfangs spürbar ist, amortisiert sie sich durch sinkende Stromkosten. Entscheidend ist, [4] bürokratische Hürden weiter abgebaut werden. Nur gemeinsam lässt sich die Energiewende [5].',
    sprachbausteineItems: [
      { prompt: 'Lücke [1]: Nebensatzeinleitung nach Bewertung', options: ['dass', 'weil', 'ob'], correctIndex: 0, explanationDe: 'Nach „es ist erfreulich / großartig“ folgt ein dass-Satz.', explanationAr: 'بعد التقييم نستخدم الأداة dass.' },
      { prompt: 'Lücke [2]: Modalverb für Möglichkeit', options: ['können', 'müssen nicht', 'dürfen nicht'], correctIndex: 0, explanationDe: 'Drückt eine neue Möglichkeit für Mieter aus.', explanationAr: 'فعل الإمكانية können.' },
      { prompt: 'Lücke [3]: Konzessive Konjunktion (Gegensatz)', options: ['Obwohl', 'Weil', 'Damit'], correctIndex: 0, explanationDe: 'Gegensatz zwischen Anfangskosten und späterer Ersparnis → „Obwohl“.', explanationAr: 'للتناقض في بداية الجملة نستخدم Obwohl.' },
      { prompt: 'Lücke [4]: Nebensatz nach „Wichtig / Entscheidend ist“', options: ['dass', 'wenn', 'als'], correctIndex: 0, explanationDe: 'Inhaltssatz wird mit „dass“ eingeleitet.', explanationAr: 'نستخدم dass لإدخال الجملة المكملة.' },
      { prompt: 'Lücke [5]: Passendes Verb am Satzende', options: ['schützen / meistern', 'vergessen', 'stören'], correctIndex: 0, explanationDe: 'Sinnvoller Abschluss: „Klima schützen / Energiewende meistern“.', explanationAr: 'حماية المناخ / إنجاح التحول الطاقي.' },
    ],
    listeningTitle: 'Beratung zu einem Balkonkraftwerk',
    listeningTranscriptBasic: [
      { speaker: 'Mieterin', text: 'Hallo! Ich wohne in einer Mietwohnung. Kann ich trotzdem eigenen Solarstrom machen?' },
      { speaker: 'Berater', text: 'Ja, mit einem kleinen Balkonkraftwerk! Sie hängen ein Modul an das Geländer und stecken den Stecker in die Steckdose. Vorher informieren Sie kurz den Vermieter.' },
    ],
    listeningTranscriptAdvanced: [
      { speaker: 'Mieterin', text: 'Guten Tag! Lohnt sich ein Stecker-Solargerät auch für einen Zwei-Personen-Haushalt zur Miete?' },
      { speaker: 'Berater', text: 'Auf jeden Fall! Bei Südausrichtung deckt ein modernes Balkonkraftwerk oft zwanzig Prozent Ihres Jahresbedarfs. Die Anmeldung im Marktstammdatenregister dauert online nur fünf Minuten.' },
    ],
    listeningQuestions: [
      { prompt: 'Auch Mieter können mit einem Balkonkraftwerk eigenen Solarstrom erzeugen.', isTrueFalse: true, correctKey: 'richtig', explanationDe: 'Balkonkraftwerke eignen sich ausdrücklich für Mietwohnungen.', explanationAr: 'يمكن للمستأجرين أيضاً إنتاج الكهرباء الشمسية عبر شرفاتهم.' },
      { prompt: 'Die Anmeldung eines Balkonkraftwerks ist sehr unkompliziert geworden.', isTrueFalse: true, correctKey: 'richtig', explanationDe: 'Online dauert sie laut Berater nur rund fünf Minuten.', explanationAr: 'أصبح التسجيل الإلكتروني سريعاً ولا يستغرق سوى دقائق.' },
      { prompt: 'Ein Balkonkraftwerk funktioniert nur in Einfamilienhäusern mit großem Garten.', isTrueFalse: true, correctKey: 'falsch', explanationDe: 'Es wird direkt am Balkongeländer befestigt.', explanationAr: 'يُثبت مباشرة على شرفة الشقة.' },
      { prompt: 'Welcher Anteil des Strombedarfs lässt sich bei guter Lage oft decken?', isTrueFalse: false, options: ['Etwa zwanzig Prozent des Jahresbedarfs.', 'Hundert Prozent für die ganze Straße.', 'Null Prozent.'], correctKey: 'a', explanationDe: 'Der Berater nennt rund 20 % bei Südausrichtung.', explanationAr: 'حوالي عشرين بالمئة من الاستهلاك السنوي.' },
    ],
    writingTaskType: 'Forumsbeitrag',
    writingTitle: 'Energiesparen im Alltag – was bringt wirklich etwas?',
    writingSituation: 'In einem Umweltforum tauschen Leser Erfahrungen aus, wie Haushalte Energie und Geld sparen können.',
    writingRegister: 'halbformell',
    writingPoints: [
      'Warum Energiesparen für Umwelt und Geldbeutel wichtig ist',
      'Welche Maßnahmen Sie selbst zu Hause umsetzen',
      'Welche Rolle erneuerbare Energien in Ihrem Heimatland spielen',
      'Ein Wunsch an Politik und Energieanbieter',
    ],
    writingModelBasic:
      'Hallo zusammen,\n\nEnergiesparen schützt das Klima und senkt die Stromrechnung. Zu Hause benutze ich LED-Lampen, schalte Geräte ganz aus und lüfte im Winter immer kurz. In Marokko gibt es außerdem sehr große Solarparks wie Noor Ouarzazate. Ich wünsche mir, dass grüner Strom für alle günstig bleibt.\nViele Grüße, Bilal',
    writingModelAdvanced:
      'Hallo zusammen,\n\nangesichts steigender Energiepreise und des Klimawandels gewinnt bewusstes Energiesparen im Alltag enorm an Bedeutung. Schon im eigenen Haushalt lässt sich viel erreichen: Ich nutze schaltbare Steckdosenleisten, wasche überwiegend bei 30 Grad und achte auf konsequentes Stoßlüften.\n\nBesonders spannend finde ich die Zusammenarbeit zwischen Europa und Nordafrika – in Marokko zeigen Großprojekte wie das Solarkraftwerk Noor, welches enorme Potenzial in der Sonnenenergie steckt. Von Politik und Energieversorgern wünsche ich mir transparente Tarife und unbürokratische Förderungen für Mieter.\n\nViele Grüße\nBilal',
    speakingPart1Topic: 'Energiesparen zu Hause',
    speakingPart1Task: 'Erzählen Sie, wie Sie im Alltag Strom und Wasser sparen.',
    speakingPart2Topic: 'Windräder in der Nähe von Dörfern – sinnvoll oder störend?',
    speakingPart2Task: 'Diskutieren Sie Klimaschutz gegenüber Landschaftsbild und Akzeptanz vor Ort.',
    speakingPart3Topic: 'Umwelt-Projekttag an der Schule organisieren',
    speakingPart3Task: 'Planen Sie Informationsstände, Energie-Quiz, Plakate und Zeitplan.',
    speakingDialogues: [
      [
        { speaker: 'Prüfling', text: 'Ich ziehe abends den Stecker vom Ladegerät und nutze beim Kochen immer einen Deckel auf dem Topf.' },
        { speaker: 'Prüfer/in', text: 'Merken Sie das am Ende des Jahres bei der Abrechnung?' },
      ],
      [
        { speaker: 'Partner A', text: 'Windenergie ist sauber und lokal verfügbar; wenn Gemeinden finanziell beteiligt werden, steigt auch die Akzeptanz.' },
        { speaker: 'Partner B', text: 'Ein guter Punkt – Bürgerenergiegenossenschaften zeigen, dass das funktionieren kann.' },
      ],
      [
        { speaker: 'Partner A', text: 'Sollen wir ein kurzes Energie-Quiz mit kleinen nachhaltigen Preisen vorbereiten?' },
        { speaker: 'Partner B', text: 'Super! Ich übernehme die Fragen und bringe wiederverwendbare Trinkflaschen als Preise mit.' },
      ],
    ],
  },

  // SET 11: Umwelt, Klima & Energie — Klimawandel, Naturschutz & Wasserressourcen
  {
    setNumber: 11,
    slug: 'klimawandel-wasserressourcen',
    domain: 'umwelt',
    domainLabelDe: 'Umwelt, Klima & Energie',
    title: 'Klimawandel, Naturschutz & Wasserressourcen',
    readingTextsBasic: [
      {
        title: 'Heißere Sommer in Europa und Nordafrika',
        body: 'In den letzten Jahren werden die Sommer immer trockener und wärmer. Städte pflanzen deshalb mehr Bäume und bauen Trinkbrunnen, damit Menschen im Sommer Schatten und Wasser finden.',
      },
      {
        title: 'Wertvolles Trinkwasser schützen',
        body: 'Sauberes Wasser ist nicht selbstverständlich. Kurzes Duschen statt langer Vollbäder und das Sammeln von Regenwasser für den Garten helfen, diese wichtige Ressource zu bewahren.',
      },
      {
        title: 'Bienen und Stadtnatur stärken',
        body: 'Viele Kommunen verwandeln graue Rasenflächen in bunte Blumenwiesen. Wildbienen und Schmetterlinge finden dort wieder Nahrung, und die Parks sehen viel lebendiger aus.',
      },
    ],
    readingTextsAdvanced: [
      {
        title: 'Schwammstädte als Anpassung an den Klimawandel',
        body: 'Zunehmende Hitzewellen und Starkregen stellen urbane Infrastruktur auf die Probe. Sogenannte Schwammstädte entsiegeln Betonflächen, begrünen Dächer und speichern Regenwasser in Zisternen, um Überschwemmungen vorzubeugen und das Stadtklima im Hochsommer abzukühlen.',
      },
      {
        title: 'Nachhaltiges Wassermanagement in Trockenregionen',
        body: 'Weltweit sinken Grundwasserspiegel durch lange Dürreperioden und intensive Landwirtschaft. Moderne Tröpfchenbewässerung, aufbereitetes Brauchwasser sowie sparsame Haushaltsarmaturen gelten als entscheidende Bausteine für eine langfristig gesicherte Wasserversorgung.',
      },
      {
        title: 'Artenvielfalt vor der eigenen Haustür',
        body: 'Der Rückgang von Insekten gefährdet die Bestäubung zahlreicher Nutzpflanzen. Durch pestizidfreie Blühstreifen, naturnahe Parks und insektenfreundliche Balkonpflanzen können Städte überraschend artenreiche Rückzugsräume schaffen.',
      },
    ],
    readingQuestions: [
      { targetIndex: 0, promptBasic: 'Wie machen Städte heiße Sommer angenehmer?', promptAdvanced: 'Was charakterisiert das Konzept der „Schwammstadt“ in Text 1?', options: ['Mehr Bäume, begrünte Dächer und Speicherung von Regenwasser.', 'Noch mehr Asphalt-Parkplätze.', 'Abschaffung aller Parks.'], correctIndex: 0, explanationDe: 'Entsiegelung, Begrünung und Regenwasserspeicherung kühlen die Stadt und schützen vor Starkregen.', explanationAr: 'المدن الإسفنجية تخزن مياه الأمطار وتزيد المساحات الخضراء لتبريد المدينة.', evidenceQuote: 'begrünen Dächer und speichern Regenwasser' },
      { targetIndex: 1, promptBasic: 'Wie kann jeder im Alltag Wasser sparen?', promptAdvanced: 'Welche Lösungen nennt Text 2 für nachhaltiges Wassermanagement?', options: ['Kürzer duschen, Regenwasser nutzen und Tröpfchenbewässerung einsetzen.', 'Den Wasserhahn beim Zähneputzen laufen lassen.', 'Schwimmbäder täglich neu befüllen.'], correctIndex: 0, explanationDe: 'Sparsame Armaturen, Regenwasser und Tröpfchenbewässerung schonen Grundwasser.', explanationAr: 'الري بالتنقيط وترشيد الاستهلاك المنزلي يحافظان على المياه الجوفية.', evidenceQuote: 'Tröpfchenbewässerung / sparsame Haushaltsarmaturen' },
      { targetIndex: 2, promptBasic: 'Warum legen Städte Blumenwiesen an?', promptAdvanced: 'Weshalb ist der Schutz von Insekten laut Text 3 so wichtig?', options: ['Weil Wildbienen Nahrung finden und Nutzpflanzen bestäuben.', 'Weil Gras zu teuer ist.', 'Um Autos im Park zu parken.'], correctIndex: 0, explanationDe: 'Insekten sichern die Bestäubung wichtiger Nutzpflanzen.', explanationAr: 'الحشرات ضرورية لتلقيح النباتات الزراعية.', evidenceQuote: 'Bestäubung zahlreicher Nutzpflanzen' },
      { targetIndex: 0, promptBasic: 'Welche Wetterveränderung wird in Text 1 beschrieben?', promptAdvanced: 'Vor welchen beiden Extremen schützen Schwammstädte gleichzeitig?', options: ['Vor sommerlicher Hitze und Starkregen/Überschwemmungen.', 'Vor Schneestürmen im Juli.', 'Vor Erdbeben.'], correctIndex: 0, explanationDe: 'Sie kühlen bei Hitzewellen und nehmen Wasser bei Starkregen auf.', explanationAr: 'تحمي من موجات الحر والأمطار الغزيرة معاً.', evidenceQuote: 'Hitzewellen und Starkregen' },
      { targetIndex: 2, promptBasic: 'Wo können Bürger selbst etwas für Insekten tun?', promptAdvanced: 'Welche Rolle spielen private Balkone laut Text 3?', options: ['Durch insektenfreundliche Pflanzen auf Balkonen.', 'Durch den Einsatz starker Pestizide.', 'Durch künstliche Plastikblumen.'], correctIndex: 0, explanationDe: 'Pestizidfreie, blühende Balkonpflanzen helfen Wildbienen direkt.', explanationAr: 'زراعة نباتات مزهرة صديقة للنحل في الشرفات.', evidenceQuote: 'insektenfreundliche Balkonpflanzen' },
    ],
    sprachbausteineTitle: 'Vorschlag an das Umweltamt der Stadt',
    sprachbausteineBodyBasic:
      'Sehr geehrte Damen und Herren, in unserer Straße gibt es im Sommer kaum Schatten. Deshalb schlage ich [1], auf dem kleinen Platz drei neue Bäume [2] pflanzen. [3] der Hitze können ältere Menschen dort kaum sitzen. Viele Nachbarn wären bereit, beim Gießen [4] helfen. Ich hoffe [5] eine positive Antwort.',
    sprachbausteineBodyAdvanced:
      'Sehr geehrte Damen und Herren, unsere Wohnstraße heizt sich im Hochsommer extrem auf. Ich schlage daher [1], die versiegelte Fläche am Eckplatz zu begrünen und Schattenbäume [2] pflanzen. [3] der zunehmenden Hitzetage fehlt älteren Anwohnern ein kühler Aufenthaltsort. Mehrere Familien würden sich sogar als Baumpaten engagieren, um bei der Bewässerung [4] helfen. Ich hoffe [5] eine wohlwollende Prüfung.',
    sprachbausteineItems: [
      { prompt: 'Lücke [1]: Trennbares Verb „vorschlagen“', options: ['vor', 'an', 'ab'], correctIndex: 0, explanationDe: '„Ich schlage vor, ...“.', explanationAr: 'الفعل المنفصل vorschlagen يضع vor في نهاية الجملة.' },
      { prompt: 'Lücke [2]: Infinitiv mit „zu“', options: ['zu', 'zum', 'für'], correctIndex: 0, explanationDe: 'Infinitivsatz nach vorschlagen: „Bäume zu pflanzen“.', explanationAr: 'المصدر مع zu.' },
      { prompt: 'Lücke [3]: Kausale Präposition mit Genitiv', options: ['Wegen', 'Ohne', 'Gegen'], correctIndex: 0, explanationDe: '„Wegen der Hitze / Hitzetage“.', explanationAr: 'بسبب الحرارة: Wegen der Hitze.' },
      { prompt: 'Lücke [4]: Infinitiv nach „bereit sein / um ... zu“', options: ['zu', 'auf', 'mit'], correctIndex: 0, explanationDe: '„um bei der Bewässerung zu helfen“.', explanationAr: 'التركيب um ... zu helfen.' },
      { prompt: 'Lücke [5]: Präposition nach „hoffen“', options: ['auf', 'über', 'bei'], correctIndex: 0, explanationDe: '„hoffen auf + Akkusativ“.', explanationAr: 'الفعل hoffen يأخذ حرف الجر auf.' },
    ],
    listeningTitle: 'Reportage über eine städtische Baumpflanzaktion',
    listeningTranscriptBasic: [
      { speaker: 'Reporterin', text: 'Heute pflanzen rund hundert Freiwillige am Stadtrand neue junge Bäume. Warum machst du mit, Jonas?' },
      { speaker: 'Jonas', text: 'Nach dem letzten trockenen Sommer waren viele Bäume krank. Hier pflanzen wir hitzeresistente Arten, die auch mit weniger Regen gut wachsen.' },
    ],
    listeningTranscriptAdvanced: [
      { speaker: 'Reporterin', text: 'Über hundert Bürgerinnen und Bürger greifen heute zum Spaten. Herr Förster, welche Baumarten setzen Sie gezielt gegen die Trockenheit ein?' },
      { speaker: 'Förster', text: 'Wir setzen auf einen widerstandsfähigen Mischwald aus Eichen, Esskastanien und Linden. Monokulturen überstehen lange Dürren kaum noch, während gemischte Bestände deutlich stabiler bleiben.' },
    ],
    listeningQuestions: [
      { prompt: 'Freiwillige Bürger helfen heute dabei, neue Bäume zu pflanzen.', isTrueFalse: true, correctKey: 'richtig', explanationDe: 'Rund hundert Freiwillige nehmen an der Pflanzaktion teil.', explanationAr: 'يشارك نحو مئة متطوع في حملة التشجير.' },
      { prompt: 'Es werden gezielt Baumarten gewählt, die Trockenheit besser vertragen.', isTrueFalse: true, correctKey: 'richtig', explanationDe: 'Hitzeresistente Arten bzw. ein Mischwald sind widerstandsfähiger.', explanationAr: 'يتم اختيار أشجار مقاومة للجفاف والحرارة.' },
      { prompt: 'Monokulturen sind laut Bericht am besten gegen Dürre geschützt.', isTrueFalse: true, correctKey: 'falsch', explanationDe: 'Gerade Monokulturen sind anfällig; Mischwälder sind stabiler.', explanationAr: 'الغابات المختلطة أكثر صموداً من الزراعات الأحادية.' },
      { prompt: 'Was war der Auslöser für die Aktion?', isTrueFalse: false, options: ['Schäden durch trockene, heiße Sommer.', 'Der Bau eines neuen Flughafens.', 'Ein Wettbewerb im Fernsehen.'], correctKey: 'a', explanationDe: 'Trockene Sommer schädigten viele bestehende Bäume.', explanationAr: 'أضرار فصول الصيف الجافة والحارة.' },
    ],
    writingTaskType: 'Formelle Eingabe / Leserbrief',
    writingTitle: 'Mehr Grünflächen und Trinkwasserbrunnen in der Stadt',
    writingSituation: 'Die Stadtverwaltung sammelt Bürgervorschläge für den Klimaschutz in Ihrem Wohnviertel.',
    writingRegister: 'formell',
    writingPoints: [
      'Warum Sie sich an der Bürgerbefragung beteiligen',
      'Konkrete Probleme im Sommer (Hitze, fehlender Schatten)',
      'Zwei machbare Vorschläge für mehr Grün und Wasserschutz',
      'Bereitschaft, sich selbst an einer Nachbarschaftsaktion zu beteiligen',
    ],
    writingModelBasic:
      'Sehr geehrte Damen und Herren,\n\nich finde Ihre Umfrage zum Klimaschutz sehr gut. In unserem Viertel ist es im Sommer sehr heiß und es gibt wenige Bäume. Ich schlage vor, entlang der Hauptstraße mehr Bäume zu pflanzen und am Bahnhof einen kostenlosen Trinkbrunnen aufzustellen.\n\nBei einer Pflanzaktion am Wochenende helfe ich gerne mit.\n\nMit freundlichen Grüßen\nInes Mansouri',
    writingModelAdvanced:
      'Sehr geehrte Damen und Herren,\n\ngerade in dicht bebauten Wohnvierteln sind die Folgen der zunehmenden Sommerhitze inzwischen deutlich spürbar. Daher beteilige ich mich gerne an Ihrer Bürgerbefragung zur klimafreundlichen Stadtgestaltung.\n\nAuf dem Platz vor der Bibliothek fehlen bisher Schattenplätze und offene Wasserstellen, sodass ältere Menschen und Familien den Bereich mittags meiden. Als konkrete Maßnahmen schlage ich die Entsiegelung ungenutzter Randflächen, das Pflanzen trockenheitsresistenter Bäume sowie zwei frei zugängliche Trinkwasserbrunnen vor.\n\nSehr gerne engagiere ich mich gemeinsam mit Nachbarn bei einem Pflanztag zur Umsetzung dieser Ideen.\n\nMit freundlichen Grüßen\nInes Mansouri',
    speakingPart1Topic: 'Naturschutz in meiner Heimat und in Deutschland',
    speakingPart1Task: 'Vergleichen Sie Umweltprobleme wie Wasserknappheit oder Müllvermeidung in zwei Ländern.',
    speakingPart2Topic: 'Individueller Umweltschutz oder strenge Gesetze – was hilft mehr?',
    speakingPart2Task: 'Diskutieren Sie, welche Verantwortung Bürger und Politik beim Klimaschutz tragen.',
    speakingPart3Topic: 'Müllsammelaktion im Stadtpark planen',
    speakingPart3Task: 'Planen Sie gemeinsam Treffpunkt, Handschuhe/Säcke, Werbung und Entsorgung.',
    speakingDialogues: [
      [
        { speaker: 'Prüfling', text: 'Sowohl in Nordafrika als auch in Europa spürt man inzwischen, wie kostbar jeder Regentropfen für Landwirtschaft und Städte ist.' },
        { speaker: 'Prüfer/in', text: 'Welche konkreten Maßnahmen sehen Sie dort bereits?' },
      ],
      [
        { speaker: 'Partner A', text: 'Jeder Einzelne kann im Alltag Zeichen setzen, aber für große Industrie-Emissionen braucht es klare gesetzliche Vorgaben.' },
        { speaker: 'Partner B', text: 'Genau – Bewusstsein in der Bevölkerung und mutige Politik müssen Hand in Hand gehen.' },
      ],
      [
        { speaker: 'Partner A', text: 'Treffen wir uns am Samstag um 9 Uhr am Nordeingang? Die Stadt stellt kostenlos Greifzangen und Müllsäcke.' },
        { speaker: 'Partner B', text: 'Perfekt! Ich bringe noch eine Thermoskanne Kaffee für alle Helfer mit.' },
      ],
    ],
  },

  // SET 12: Umwelt, Klima & Energie — Elektromobilität & nachhaltiger Verkehr
  {
    setNumber: 12,
    slug: 'elektromobilitaet-verkehr',
    domain: 'umwelt',
    domainLabelDe: 'Umwelt, Klima & Energie',
    title: 'Elektromobilität & nachhaltiger Verkehr',
    readingTextsBasic: [
      {
        title: 'Mit dem Deutschlandticket unterwegs',
        body: 'Mit einem einzigen monatlichen Ticket können Fahrgäste in ganz Deutschland Busse, Straßenbahnen und Regionalzüge nutzen. Viele Pendler lassen deshalb ihr Auto öfter stehen.',
      },
      {
        title: 'Mehr Ladestationen für E-Autos',
        body: 'An Supermärkten, Parkhäusern und Autobahnen entstehen immer mehr Schnellladesäulen. Ein modernes Elektroauto lädt dort in zwanzig Minuten genug Strom für die Weiterfahrt.',
      },
      {
        title: 'Sichere Fahrradwege in der Innenstadt',
        body: 'Viele Städte bauen breitere Radwege, die klar von Autos getrennt sind. Wer kurze Strecken mit dem Fahrrad fährt, spart Geld, bleibt fit und erzeugt keine Abgase.',
      },
    ],
    readingTextsAdvanced: [
      {
        title: 'Tarifvereinfachung stärkt den öffentlichen Nahverkehr',
        body: 'Das bundesweit gültige Deutschlandticket hat den Tarifdschungel einzelner Verkehrsverbünde überwunden und Millionen Neukunden für Bus und Regionalbahn gewonnen. Dennoch fordern Fahrgastverbände dringend höhere Investitionen in Pünktlichkeit und dichtere Takte auf dem Land.',
      },
      {
        title: 'Ladeinfrastruktur und Reichweiten im Wandel',
        body: 'Während frühe Elektrofahrzeuge vor allem im Stadtverkehr überzeugten, ermöglichen heutige Batterien und Schnellladeparks problemlos Langstreckenfahrten. Kritiker mahnen jedoch transparente Strompreise an öffentlichen Säulen sowie ein konsequentes Batterie-Recycling an.',
      },
      {
        title: 'Verkehrswende auf zwei Rädern',
        body: 'Geschützte Radfahrstreifen und sichere Fahrradparkhäuser an Bahnhöfen erleichtern die Kombination aus Fahrrad und Bahn. Kommunen mit durchdachter Radinfrastruktur verzeichnen deutlich weniger Staus, geringere Lärmbelastung und spürbar bessere Luftwerte.',
      },
    ],
    readingQuestions: [
      { targetIndex: 0, promptBasic: 'Was ermöglicht das Deutschlandticket?', promptAdvanced: 'Welche Kritik äußern Fahrgastverbände trotz des Erfolgs laut Text 1?', options: ['Bundesweiten Nahverkehr mit einem Ticket; auf dem Land fehlen oft dichtere Takte und Pünktlichkeit.', 'Kostenlose Flüge innerhalb Europas.', 'Fahren ohne Führerschein.'], correctIndex: 0, explanationDe: 'Das Ticket vereinfacht Tarife enorm; Infrastruktur und Pünktlichkeit bleiben ausbaufähig.', explanationAr: 'توحّد التذكرة النقل العام، لكن لا تزال هناك حاجة لتحسين الدقة والخطوط في الأرياف.', evidenceQuote: 'Pünktlichkeit und dichtere Takte auf dem Land' },
      { targetIndex: 1, promptBasic: 'Wo entstehen viele neue Ladestationen?', promptAdvanced: 'Was fordern Kritiker bei der Elektromobilität in Text 2?', options: ['An Supermärkten/Autobahnen; gefordert werden transparente Preise und Batterie-Recycling.', 'Nur in privaten Werkstätten.', 'E-Autos dürfen nicht auf Autobahnen fahren.'], correctIndex: 0, explanationDe: 'Klare Ladetarife und Batterie-Recycling sind zentrale Forderungen.', explanationAr: 'يطالب النقاد بأسعار شفافة وإعادة تدوير البطاريات.', evidenceQuote: 'transparente Strompreise / Batterie-Recycling' },
      { targetIndex: 2, promptBasic: 'Welche Vorteile hat das Fahrradfahren in der Stadt?', promptAdvanced: 'Welchen Effekt hat gute Radinfrastruktur laut Text 3?', options: ['Weniger Staus, weniger Lärm und bessere Luftqualität.', 'Längere Parkplatzsuche.', 'Höhere Benzinkosten.'], correctIndex: 0, explanationDe: 'Sichere Radwege entlasten Straßen, senken Lärm und verbessern die Luft.', explanationAr: 'تقلل الازدحام والضوضاء وتحسن جودة الهواء.', evidenceQuote: 'weniger Staus, geringere Lärmbelastung' },
      { targetIndex: 1, promptBasic: 'Wie schnell lädt ein modernes E-Auto an einer Schnellladesäule?', promptAdvanced: 'Wie hat sich die Alltagstauglichkeit von E-Autos entwickelt?', options: ['In rund zwanzig Minuten; auch Langstrecken sind problemlos möglich.', 'Es dauert immer zwei volle Tage.', 'Man muss die Batterie jeden Monat tauschen.'], correctIndex: 0, explanationDe: 'Moderne Batterien und Schnelllader erlauben zügiges Nachladen.', explanationAr: 'الشحن السريع يتيح السفر لمسافات طويلة بسهولة.', evidenceQuote: 'zwanzig Minuten / Langstreckenfahrten' },
      { targetIndex: 2, promptBasic: 'Was hilft Pendlern, Fahrrad und Bahn zu kombinieren?', promptAdvanced: 'Welche Einrichtung am Bahnhof fördert den Umstieg laut Text 3?', options: ['Sichere Fahrradparkhäuser direkt am Bahnhof.', 'Mehr Parkplätze für Lkws.', 'Höhere Ticketpreise.'], correctIndex: 0, explanationDe: 'Sichere Abstellanlagen erleichtern die Kombination aus Rad und Zug.', explanationAr: 'مواقف الدراجات الآمنة في المحطات تشجع على دمج الدراجة بالقطار.', evidenceQuote: 'sichere Fahrradparkhäuser an Bahnhöfen' },
    ],
    sprachbausteineTitle: 'Beschwerde über Zugverspätungen',
    sprachbausteineBodyBasic:
      'Sehr geehrtes Serviceteam, ich fahre jeden Morgen [1] der Regionalbahn zur Arbeit. Leider hatte der Zug diese Woche dreimal [2] als dreißig Minuten Verspätung. [3] kam ich zweimal zu spät im Betrieb an. Ich wünsche mir bessere Informationen [4] Bahnsteig. Bitte prüfen Sie, [5] ich eine Erstattung erhalten kann.',
    sprachbausteineBodyAdvanced:
      'Sehr geehrtes Kundencenter, ich pendle werktäglich [1] dem Regionalexpress zu meinem Ausbildungsbetrieb. Bedauerlicherweise verzeichnete die Verbindung diese Woche dreimal [2] als dreißig Minuten Verspätung. [3] entstand mir erheblicher Zeitverlust am Arbeitsplatz. Insbesondere erwarte ich verlässliche Durchsagen [4] Bahnsteig. Bitte prüfen Sie zudem, [5] ein Anspruch auf Fahrgastrechte besteht.',
    sprachbausteineItems: [
      { prompt: 'Lücke [1]: Verkehrsmittel mit „mit“ (+ Dativ)', options: ['mit', 'bei', 'zu'], correctIndex: 0, explanationDe: '„mit der Bahn / mit dem Zug fahren“.', explanationAr: 'وسائل النقل تأخذ حرف الجر mit.' },
      { prompt: 'Lücke [2]: Komparativ „mehr als“', options: ['mehr', 'viel', 'sehr'], correctIndex: 0, explanationDe: 'Vor „als“ steht der Komparativ „mehr als“.', explanationAr: 'المقارنة قبل als هي mehr.' },
      { prompt: 'Lücke [3]: Konsekutives Adverb (Folge)', options: ['Deshalb / Dadurch', 'Obwohl', 'Trotz'], correctIndex: 0, explanationDe: 'Drückt die direkte Folge der Verspätungen aus.', explanationAr: 'يدل على النتيجة المباشرة للتأخير.' },
      { prompt: 'Lücke [4]: Lokale Präposition „am Bahnsteig“', options: ['am', 'im', 'in'], correctIndex: 0, explanationDe: 'Es heißt stets „am Bahnsteig“ (an dem).', explanationAr: 'على رصيف المحطة: am Bahnsteig.' },
      { prompt: 'Lücke [5]: Indirekte Entscheidungsfrage', options: ['ob', 'weil', 'damit'], correctIndex: 0, explanationDe: '„prüfen, ob ...“.', explanationAr: 'التحقق مما إذا كان: prüfen, ob.' },
    ],
    listeningTitle: 'Interview zur autofreien Innenstadt',
    listeningTranscriptBasic: [
      { speaker: 'Moderator', text: 'Ab Juni bleiben drei Straßen im Zentrum autofrei. Wie finden Sie das?' },
      { speaker: 'Bürgerin', text: 'Ich finde es toll! Man kann sicher zu Fuß gehen und in den Cafés draußen sitzen, ohne lauten Verkehr. Nur für Lieferwagen und Busse sollte es morgens eine Ausnahme geben.' },
    ],
    listeningTranscriptAdvanced: [
      { speaker: 'Moderator', text: 'Die Stadtverwaltung plant eine verkehrsberuhigte Altstadt. Begrüßen Sie diesen Schritt?' },
      { speaker: 'Bürgerin', text: 'Grundsätzlich sehr, denn die Aufenthaltsqualität für Familien und Einzelhandel steigt spürbar. Voraussetzung ist allerdings, dass Anwohner, Lieferverkehr und barrierefreie Buslinien verlässlich eingebunden bleiben.' },
    ],
    listeningQuestions: [
      { prompt: 'Die Befragte bewertet die autofreie Zone grundsätzlich positiv.', isTrueFalse: true, correctKey: 'richtig', explanationDe: 'Sie freut sich über mehr Ruhe, Sicherheit und Aufenthaltsqualität.', explanationAr: 'ترحب المواطنة بالفكرة لأنها تزيد الهدوء وجودة الحياة.' },
      { prompt: 'Sie wünscht sich Ausnahmen bzw. Lösungen für Busse und Lieferverkehr.', isTrueFalse: true, correctKey: 'richtig', explanationDe: 'Lieferverkehr, Anwohner und Busse müssen berücksichtigt bleiben.', explanationAr: 'تؤكد ضرورة مراعاة الحافلات وسيارات التوصيل.' },
      { prompt: 'Sie möchte, dass noch mehr Autobahnen durch die Altstadt gebaut werden.', isTrueFalse: true, correctKey: 'falsch', explanationDe: 'Sie befürwortet weniger Autoverkehr im Zentrum.', explanationAr: 'هي تؤيد تقليل حركة السيارات في الوسط.' },
      { prompt: 'Wer profitiert laut der Bürgerin besonders?', isTrueFalse: false, options: ['Fußgänger, Familien und Cafés/Einzelhandel.', 'Nur Tankstellen.', 'Der Flugverkehr.'], correctKey: 'a', explanationDe: 'Mehr Sicherheit und Ruhe beleben Cafés und Einkaufsstraßen.', explanationAr: 'المشاة والعائلات والمقاهي والمتاجر.' },
    ],
    writingTaskType: 'Diskussionsbeitrag',
    writingTitle: 'Autofreie Innenstädte – mehr Lebensqualität oder Problem für Pendler?',
    writingSituation: 'Ihre Stadt diskutiert online darüber, das Zentrum für private Autos zu sperren.',
    writingRegister: 'halbformell',
    writingPoints: [
      'Ihre klare Position zu autofreien Innenstädten',
      'Vorteile für Luftqualität, Sicherheit und Handel',
      'Welche Alternativen Pendler und Menschen auf dem Land brauchen',
      'Ihr persönlicher Kompromissvorschlag',
    ],
    writingModelBasic:
      'Hallo zusammen,\n\nich finde autofreie Innenstädte sehr gut, weil es dann leiser, sicherer und sauberer ist. Familien können entspannt spazieren gehen. Aber für Pendler aus den Dörfern braucht man große Park-and-Ride-Plätze am Stadtrand und häufigere Busse. Dann gewinnen alle.\nViele Grüße, Adam',
    writingModelAdvanced:
      'Sehr geehrte Teilnehmerinnen und Teilnehmer,\n\nautofreie Innenstädte bieten eine enorme Chance, die Lebensqualität in unseren Städten spürbar zu verbessern. Weniger Lärm, sauberere Luft und sichere Wege für Kinder und Radfahrer machen das Zentrum wieder zu einem echten Begegnungsort.\n\nGleichzeitig müssen wir die Bedürfnisse von Pendlern aus ländlichen Regionen sowie Menschen mit eingeschränkter Mobilität ernst nehmen. Ein bloßes Fahrverbot reicht daher nicht aus: Parallel dazu braucht es günstige Park-and-Ride-Anlagen am Stadtrand und barrierefreie Shuttlebusse im Zehn-Minuten-Takt.\n\nMit dieser Kombination wird die Verkehrswende sozial gerecht und erfolgreich.\n\nViele Grüße\nAdam',
    speakingPart1Topic: 'Wie ich mich im Alltag fortbewege',
    speakingPart1Task: 'Erzählen Sie, welche Verkehrsmittel Sie täglich nutzen und warum.',
    speakingPart2Topic: 'Kostenloser öffentlicher Nahverkehr für alle?',
    speakingPart2Task: 'Diskutieren Sie Finanzierung, Umweltvorteile und mögliche Überfüllung.',
    speakingPart3Topic: 'Gemeinsame Fahrradtour am Wochenende planen',
    speakingPart3Task: 'Einigen Sie sich auf Strecke, Fahrradverleih, Picknick und Rückfahrt bei Regen.',
    speakingDialogues: [
      [
        { speaker: 'Prüfling', text: 'Unter der Woche fahre ich mit der S-Bahn zum Sprachkurs, weil ich unterwegs noch Vokabeln wiederholen kann.' },
        { speaker: 'Prüfer/in', text: 'Ist Ihre Verbindung normalerweise pünktlich?' },
      ],
      [
        { speaker: 'Partner A', text: 'Kostenlose Busse würden viele Autofahrer überzeugen, aber die Städte brauchen Geld für den Ausbau neuer Linien.' },
        { speaker: 'Partner B', text: 'Genau, ein günstiges Sozial- oder Monatsticket ist oft der realistischere Mittelweg.' },
      ],
      [
        { speaker: 'Partner A', text: 'Wollen wir am Sonntag entlang des Flusses fahren? Dort ist der Weg komplett flach.' },
        { speaker: 'Partner B', text: 'Super! Und falls es regnet, nehmen wir einfach die Regionalbahn zurück.' },
      ],
    ],
  },

  // SET 13: Digitalisierung, Medien & Technik — Künstliche Intelligenz & Online-Lernen
  {
    setNumber: 13,
    slug: 'ki-online-lernen',
    domain: 'digitalisierung',
    domainLabelDe: 'Digitalisierung, Medien & Technik',
    title: 'Künstliche Intelligenz & Online-Lernen',
    readingTextsBasic: [
      {
        title: 'Sprachen lernen mit digitalen Programmen',
        body: 'Viele Schüler üben heute mit Apps und Online-Kursen Deutsch. Man kann flexibel abends oder im Bus lernen und bekommt sofort eine Korrektur. Trotzdem bleibt das Sprechen mit echten Lehrkräften sehr wichtig.',
      },
      {
        title: 'Künstliche Intelligenz im Büro',
        body: 'KI-Programme helfen heute beim Übersetzen von Texten, beim Sortieren von E-Mails und bei Terminplänen. Menschen müssen die Ergebnisse aber immer noch selbst prüfen, weil Computer auch Fehler machen.',
      },
      {
        title: 'Weiterbildung für alle Berufe',
        body: 'Weil sich die Technik schnell verändert, lernen Arbeitnehmer heute ihr ganzes Leben lang weiter. Viele Firmen bezahlen kurze Online-Kurse während der Arbeitszeit.',
      },
    ],
    readingTextsAdvanced: [
      {
        title: 'Adaptives Online-Lernen als Ergänzung zum Präsenzunterricht',
        body: 'Digitale Lernplattformen passen Übungen gezielt an individuelle Stärken und Fehlerprofile an. Bildungsexperten betonen jedoch, dass nachhaltiger Sprachfortschritt am besten im Blended-Learning-Format gelingt, das flexible Selbstlernphasen mit persönlichem Feedback durch erfahrene Lehrkräfte verbindet.',
      },
      {
        title: 'Künstliche Intelligenz als Werkzeug – nicht als Ersatz',
        body: 'In Medizin, Verwaltung und Industrie automatisieren KI-Systeme zeitraubende Routineanalysen und beschleunigen Arbeitsabläufe erheblich. Entscheidend bleibt dabei die menschliche Urteilskraft: Nur qualifizierte Fachkräfte können Quellen verifizieren, Verantwortung übernehmen und ethische Grenzen wahren.',
      },
      {
        title: 'Lebenslanges Lernen im digitalen Wandel',
        body: 'Die Halbwertszeit technischen Wissens sinkt kontinuierlich. Arbeitgeber investieren daher verstärkt in modulare Weiterbildungsprogramme, damit bestehende Teams neue digitale Werkzeuge sicher beherrschen, statt den Anschluss am Arbeitsmarkt zu verlieren.',
      },
    ],
    readingQuestions: [
      { targetIndex: 0, promptBasic: 'Was bleibt trotz guter Lern-Apps sehr wichtig?', promptAdvanced: 'Welches Lernmodell empfehlen Bildungsexperten in Text 1?', options: ['Blended Learning: digitale Übungen kombiniert mit echten Lehrkräften.', 'Gar keine Bücher mehr lesen.', 'Nur noch einmal im Jahr lernen.'], correctIndex: 0, explanationDe: 'Digitale Flexibilität plus persönliches Lehrer-Feedback bringt den größten Lernerfolg.', explanationAr: 'التعلم المدمج يجمع بين التطبيقات الرقمية وتوجيه الأساتذة الحقيقيين.', evidenceQuote: 'Blended-Learning-Format / echten Lehrkräften' },
      { targetIndex: 1, promptBasic: 'Warum müssen Menschen KI-Ergebnisse noch überprüfen?', promptAdvanced: 'Warum ersetzt KI qualifizierte Fachkräfte laut Text 2 nicht?', options: ['Weil Computer Fehler machen können und Menschen Verantwortung sowie Quellen prüfen.', 'Weil KI keinen Strom hat.', 'Weil KI keine Texte lesen kann.'], correctIndex: 0, explanationDe: 'Menschliche Kontrolle, Quellenprüfung und Verantwortung bleiben unverzichtbar.', explanationAr: 'التحقق البشري والمسؤولية الأخلاقية لا يمكن الاستغناء عنهما.', evidenceQuote: 'Quellen verifizieren, Verantwortung übernehmen' },
      { targetIndex: 2, promptBasic: 'Wie unterstützen viele Firmen die Weiterbildung?', promptAdvanced: 'Weshalb fördern Arbeitgeber modulare Weiterbildungen laut Text 3?', options: ['Sie finanzieren Kurse, damit Teams mit der schnellen Technik Schritt halten.', 'Sie verbieten neue Software.', 'Sie schließen alle Büros.'], correctIndex: 0, explanationDe: 'Technik ändert sich schnell; bezahlte Kurse sichern aktuelle Kompetenzen.', explanationAr: 'التطور التقني السريع يتطلب تكويناً مستمراً لفرق العمل.', evidenceQuote: 'modulare Weiterbildungsprogramme' },
      { targetIndex: 0, promptBasic: 'Welchen Vorteil haben Online-Kurse im Alltag?', promptAdvanced: 'Was zeichnet adaptive Lernplattformen in Text 1 aus?', options: ['Flexible Lernzeiten und Anpassung an persönliche Fehler/Stärken.', 'Man muss keine Prüfungen mehr ablegen.', 'Sie dauern nur eine Minute.'], correctIndex: 0, explanationDe: 'Man lernt zeitunabhängig mit sofortiger, personalisierter Rückmeldung.', explanationAr: 'مرونة الوقت والتكيّف مع نقاط القوة والضعف.', evidenceQuote: 'individuelle Stärken und Fehlerprofile' },
      { targetIndex: 1, promptBasic: 'Wobei helfen KI-Programme im Beruf bereits?', promptAdvanced: 'Welche Art von Aufgaben übernimmt KI laut Text 2 besonders gut?', options: ['Zeitraubende Routineanalysen, Übersetzungen und Organisation.', 'Persönliche Pflege am Krankenbett.', 'Handwerkliche Reparaturen vor Ort.'], correctIndex: 0, explanationDe: 'Routineaufgaben und Textorganisation werden beschleunigt.', explanationAr: 'المهام الروتينية والتحليلات وتنظيم النصوص.', evidenceQuote: 'zeitraubende Routineanalysen' },
    ],
    sprachbausteineTitle: 'Feedback zu einem Online-Deutschkurs',
    sprachbausteineBodyBasic:
      'Liebes GoGermany-Team, ich lerne seit zwei Monaten [1] Ihrer Plattform für meine Prüfung. Besonders hilfreich finde ich, [2] ich die Hörtexte zweimal abspielen kann. [3] Anfang hatte ich Probleme mit den Lückentexten, [4] jetzt verstehe ich die Grammatik viel besser. Vielen Dank für diese tolle Möglichkeit [5] Lernen!',
    sprachbausteineBodyAdvanced:
      'Sehr geehrtes GoGermany-Team, seit zwei Monaten bereite ich mich intensiv [1] Ihrer Online-Plattform auf meine Prüfung vor. Besonders schätze ich, [2] jede Lösung verständlich begründet wird. [3] Beginn fielen mir die Sprachbausteine schwer, [4] dank der gezielten Übungen habe ich deutliche Fortschritte erzielt. Herzlichen Dank für diese praxisnahe Unterstützung [5] Lernen!',
    sprachbausteineItems: [
      { prompt: 'Lücke [1]: Präposition bei „Plattform“', options: ['auf', 'aus', 'zu'], correctIndex: 0, explanationDe: 'Man lernt „auf einer Plattform“ (Dativ).', explanationAr: 'نقول auf einer Plattform.' },
      { prompt: 'Lücke [2]: Nebensatzeinleitung', options: ['dass', 'ob', 'wann'], correctIndex: 0, explanationDe: 'Nach „hilfreich finden / schätzen“ steht „dass“.', explanationAr: 'نستخدم الأداة dass.' },
      { prompt: 'Lücke [3]: Zeitlicher Beginn', options: ['Am / Zu', 'In', 'Über'], correctIndex: 0, explanationDe: '„Am Anfang“ bzw. „Zu Beginn“.', explanationAr: 'في البداية: Am Anfang / Zu Beginn.' },
      { prompt: 'Lücke [4]: Gegensatz-Konjunktion', options: ['aber / doch', 'weil', 'damit'], correctIndex: 0, explanationDe: 'Zeigt den positiven Wandel im Vergleich zum Anfang.', explanationAr: 'أداة استدراك للمقارنة بين البداية والآن.' },
      { prompt: 'Lücke [5]: Substantiviertes Verb „beim / zum Lernen“', options: ['zum / beim', 'von', 'mit'], correctIndex: 0, explanationDe: '„Möglichkeit zum Lernen“ / „Unterstützung beim Lernen“.', explanationAr: 'للتعلم / أثناء التعلم: zum / beim Lernen.' },
    ],
    listeningTitle: 'Diskussion im Sprachkurs: Online-Kurs oder Klassenzimmer?',
    listeningTranscriptBasic: [
      { speaker: 'Mona', text: 'Ich liebe Online-Unterricht! Ich spare jeden Tag eine Stunde Fahrtzeit und kann alles später noch einmal anschauen.' },
      { speaker: 'David', text: 'Das stimmt, aber im Klassenzimmer fällt es mir leichter, konzentriert zu bleiben und in der Pause mit den anderen Deutsch zu sprechen.' },
    ],
    listeningTranscriptAdvanced: [
      { speaker: 'Mona', text: 'Für mich ist der Online-Kurs ein echter Gewinn: Keine Anfahrt, flexible Wiederholungen und sofortiges digitales Material.' },
      { speaker: 'David', text: 'Die Flexibilität überzeugt mich auch, allerdings fehlt mir vor dem Bildschirm manchmal die spontane Gruppendynamik. Am idealsten finde ich zwei Abende online und samstags Präsenztraining.' },
    ],
    listeningQuestions: [
      { prompt: 'Mona schätzt am Online-Kurs vor allem die Zeitersparnis.', isTrueFalse: true, correctKey: 'richtig', explanationDe: 'Keine Anfahrt und flexible Wiederholungen sind für sie große Vorteile.', explanationAr: 'تقدّر منى توفير الوقت وإمكانية المراجعة في التعليم عن بُعد.' },
      { prompt: 'David vermisst beim reinen Online-Lernen den persönlichen Austausch in der Gruppe.', isTrueFalse: true, correctKey: 'richtig', explanationDe: 'Er schätzt Konzentration und Gruppendynamik im Klassenzimmer.', explanationAr: 'يفتقد ديفيد التفاعل المباشر مع المجموعة في القسم.' },
      { prompt: 'Beide sind sich einig, dass digitale Kurse überhaupt keine Vorteile haben.', isTrueFalse: true, correctKey: 'falsch', explanationDe: 'Auch David lobt die Flexibilität ausdrücklich.', explanationAr: 'كلاهما يعترف بمزايا التعلم الرقمي.' },
      { prompt: 'Welche Lösung bevorzugt David am Ende?', isTrueFalse: false, options: ['Eine Kombination aus Online-Abenden und Präsenz am Samstag.', 'Nur noch allein ohne Lehrer lernen.', 'Den Sprachkurs abbrechen.'], correctKey: 'a', explanationDe: 'David schlägt ein hybrides Modell vor.', explanationAr: 'الجمع بين حصص عبر الإنترنت وحصص حضورية يوم السبت.' },
    ],
    writingTaskType: 'Stellungnahme / Forumsbeitrag',
    writingTitle: 'Künstliche Intelligenz beim Sprachenlernen – Hilfe oder Gefahr?',
    writingSituation: 'In einem Lernforum wird diskutiert, ob Schüler KI-Tools beim Deutschlernen nutzen sollten.',
    writingRegister: 'halbformell',
    writingPoints: [
      'Ihre Erfahrung mit digitalen Lernhilfen oder KI',
      'Zwei sinnvolle Einsatzmöglichkeiten (z. B. Grammatikerklärung, Wortschatz)',
      'Welche Risiken entstehen, wenn man Texte komplett schreiben lässt',
      'Ihre persönliche Empfehlung für andere Lernende',
    ],
    writingModelBasic:
      'Hallo zusammen,\n\nich finde digitale Programme sehr hilfreich, wenn man sie richtig nutzt. Man kann schnell neue Wörter nachschlagen oder eigene Sätze prüfen lassen. Aber man darf nicht nur Texte kopieren, weil man in der Prüfung allein schreiben muss. Mein Tipp: Erst selbst schreiben und danach korrigieren lassen!\nViele Grüße, Leila',
    writingModelAdvanced:
      'Hallo zusammen,\n\nKünstliche Intelligenz eröffnet beim Sprachenlernen beeindruckende Möglichkeiten, sofern man sie verantwortungsvoll einsetzt. Besonders hilfreich finde ich digitale Werkzeuge zum gezielten Grammatiktraining, zur Wortschatzwiederholung sowie für erste Rückmeldungen zu selbst verfassten Übungstexten.\n\nDas größte Risiko besteht jedoch darin, sich komplette Hausaufgaben automatisch formulieren zu lassen. Wer das eigene Formulieren umgeht, scheitert spätestens in der realen Prüfung oder im Berufsgespräch. Meine klare Empfehlung lautet daher: Immer zuerst eigenständig denken und schreiben – und Technik anschließend nur als Korrektur- und Lernhilfe verwenden.\n\nViele Grüße\nLeila',
    speakingPart1Topic: 'Wie ich digital Deutsch lerne',
    speakingPart1Task: 'Stellen Sie Ihre liebsten Lernmethoden (Apps, Podcasts, Bücher, Kurs) vor.',
    speakingPart2Topic: 'Wird Künstliche Intelligenz viele Berufe ersetzen?',
    speakingPart2Task: 'Diskutieren Sie Chancen neuer Technologien und den Schutz von Arbeitsplätzen.',
    speakingPart3Topic: 'Online-Lerngruppe für die Prüfung gründen',
    speakingPart3Task: 'Planen Sie gemeinsam Plattform, feste Uhrzeiten, Themenplan und Spielregeln.',
    speakingDialogues: [
      [
        { speaker: 'Prüfling', text: 'Ich höre morgens deutsche Nachrichten-Podcasts und mache abends gezielt Leseverstehen mit Timer.' },
        { speaker: 'Prüfer/in', text: 'Was hilft Ihnen am meisten beim Sprechen?' },
      ],
      [
        { speaker: 'Partner A', text: 'Routineaufgaben verändern sich sicher, aber soziale und handwerkliche Berufe bleiben fest in menschlicher Hand.' },
        { speaker: 'Partner B', text: 'Richtig, deshalb ist lebenslange Weiterbildung heute so entscheidend.' },
      ],
      [
        { speaker: 'Partner A', text: 'Sollen wir uns dienstags und donnerstags um 19 Uhr per Video treffen und jeweils ein Thema diskutieren?' },
        { speaker: 'Partner B', text: 'Perfekt! Ich erstelle eine geteilte Liste mit unseren zehn Prüfungsthemen.' },
      ],
    ],
  },

  // SET 14: Digitalisierung, Medien & Technik — Soziale Medien, Smartphone & Datenschutz
  {
    setNumber: 14,
    slug: 'soziale-medien-datenschutz',
    domain: 'digitalisierung',
    domainLabelDe: 'Digitalisierung, Medien & Technik',
    title: 'Soziale Medien, Smartphone-Nutzung & Datenschutz',
    readingTextsBasic: [
      {
        title: 'Wie lange schauen wir aufs Handy?',
        body: 'Viele junge Erwachsene nutzen ihr Smartphone mehr als drei Stunden pro Tag. Kurze Videos kosten oft mehr Zeit als geplant. Wer abends das Handy ausschaltet, schläft meistens ruhiger.',
      },
      {
        title: 'Sichere Passwörter und Datenschutz',
        body: 'Für jedes wichtige Konto sollte man ein eigenes, langes Passwort wählen. Geben Sie niemals private Bankdaten oder Ausweisfotos an unbekannte Absender per Nachricht weiter.',
      },
      {
        title: 'Nachrichten kritisch prüfen',
        body: 'In sozialen Netzwerken verbreiten sich falsche Meldungen sehr schnell. Bevor man eine Nachricht teilt, sollte man prüfen, ob seriöse Zeitungen oder Sender dasselbe berichten.',
      },
    ],
    readingTextsAdvanced: [
      {
        title: 'Aufmerksamkeitsökonomie und digitale Balance',
        body: 'Algorithmen sozialer Plattformen sind gezielt darauf optimiert, Nutzer möglichst lange in der App zu halten. Studien belegen, dass häufige Push-Benachrichtigungen die Tiefenkonzentration zerstören; bewusste „Digital-Detox“-Phasen steigern dagegen Wohlbefinden und Lernleistung.',
      },
      {
        title: 'Datenschutz und Schutz vor Online-Betrug',
        body: 'In Deutschland schützt die Datenschutz-Grundverordnung (DSGVO) persönliche Daten streng, doch Eigenverantwortung bleibt unerlässlich. Zwei-Faktor-Authentifizierung, einzigartige Passwörter und gesundes Misstrauen gegenüber gefälschten E-Mails verhindern die meisten Phishing-Angriffe.',
      },
      {
        title: 'Medienkompetenz gegen Desinformation',
        body: 'Da reißerische Falschmeldungen emotionaler wirken als nüchterne Fakten, erreichen sie online oft mehr Reichweite. Medienpädagogen empfehlen den systematischen Quellencheck: Wer ist der Urheber, welche Belege werden genannt und bestätigen unabhängige Redaktionen die Meldung?',
      },
    ],
    readingQuestions: [
      { targetIndex: 0, promptBasic: 'Was passiert oft durch zu viele Push-Nachrichten oder Handyzeit am Abend?', promptAdvanced: 'Welchen Effekt haben bewusste Handy-Pausen („Digital Detox“) laut Text 1?', options: ['Benachrichtigungen stören die Konzentration; Handy-Pausen fördern Schlaf und Wohlbefinden.', 'Man lernt doppelt so schnell mit Push-Nachrichten.', 'Der Akku wird größer.'], correctIndex: 0, explanationDe: 'Weniger Ablenkung verbessert Tiefenkonzentration, Schlaf und Wohlbefinden.', explanationAr: 'تقليل الإشعارات وفترات الابتعاد عن الهاتف يحسّنان التركيز والنوم.', evidenceQuote: 'Tiefenkonzentration / Wohlbefinden und Lernleistung' },
      { targetIndex: 1, promptBasic: 'Wie schützt man seine Online-Konten am besten?', promptAdvanced: 'Welche Schutzmaßnahmen gegen Online-Betrug nennt Text 2?', options: ['Eigene lange Passwörter, Zwei-Faktor-Schutz und keine Daten an Unbekannte.', 'Dasselbe kurze Passwort überall nutzen.', 'Passwörter öffentlich posten.'], correctIndex: 0, explanationDe: 'Einzigartige Passwörter und Zwei-Faktor-Authentifizierung schützen wirksam.', explanationAr: 'كلمات مرور قوية وفريدة والمصادقة الثنائية تحمي الحسابات.', evidenceQuote: 'Zwei-Faktor-Authentifizierung, einzigartige Passwörter' },
      { targetIndex: 2, promptBasic: 'Was sollte man tun, bevor man eine Nachricht in sozialen Medien teilt?', promptAdvanced: 'Wie erkennt man laut Text 3 seriöse Informationen im Netz?', options: ['Urheber, Belege und unabhängige seriöse Quellen prüfen.', 'Sofort an alle Kontakte weiterleiten.', 'Nur auf die Anzahl der Likes achten.'], correctIndex: 0, explanationDe: 'Ein systematischer Quellencheck schützt vor Falschmeldungen.', explanationAr: 'التحقق من المصدر والأدلة ومقارنتها بوسائل إعلام موثوقة.', evidenceQuote: 'Quellencheck / unabhängige Redaktionen' },
      { targetIndex: 0, promptBasic: 'Wofür sind Algorithmen in sozialen Apps gemacht?', promptAdvanced: 'Welches Ziel verfolgen Plattform-Algorithmen laut Text 1?', options: ['Nutzer möglichst lange in der App zu halten.', 'Das Handy nach zehn Minuten auszuschalten.', 'Hausaufgaben zu korrigieren.'], correctIndex: 0, explanationDe: 'Algorithmen maximieren die Verweildauer auf der Plattform.', explanationAr: 'تهدف الخوارزميات لإبقاء المستخدم أطول وقت ممكن داخل التطبيق.', evidenceQuote: 'möglichst lange in der App zu halten' },
      { targetIndex: 1, promptBasic: 'Welches Gesetz schützt persönliche Daten in Europa?', promptAdvanced: 'Welche Rolle spielt Eigenverantwortung neben der DSGVO?', options: ['Die DSGVO schützt Daten, aber Nutzer müssen selbst vorsichtig mit Phishing umgehen.', 'Gesetze machen Passwörter überflüssig.', 'Datenschutz gilt nur für Banken.'], correctIndex: 0, explanationDe: 'Gesetzlicher Schutz und eigene Vorsicht ergänzen einander.', explanationAr: 'قانون حماية البيانات مهم لكن الحذر الشخصي يبقى أساسياً.', evidenceQuote: 'DSGVO / Eigenverantwortung bleibt unerlässlich' },
    ],
    sprachbausteineTitle: 'Warnung vor einer verdächtigen Nachricht',
    sprachbausteineBodyBasic:
      'Hallo Mama, ich wollte dir kurz sagen, [1] ich heute eine komische E-Mail von einer Bank bekommen habe. Dort stand, ich [2] sofort mein Passwort eingeben. [3] die Adresse komisch aussah, habe ich nicht geklickt. Bitte öffne niemals Links, [4] von unbekannten Personen kommen. Ruf mich einfach an, [5] du unsicher bist!',
    sprachbausteineBodyAdvanced:
      'Liebe Familie, ich möchte euch kurz warnen, [1] derzeit täuschend echte Betrugs-E-Mails im Umlauf sind. Darin wird behauptet, man [2] umgehend seine Kontodaten bestätigen. [3] mir die Absenderadresse verdächtig vorkam, habe ich die Nachricht sofort gelöscht. Bitte klickt niemals auf Links, [4] unerwartet per SMS oder Mail eintreffen. Ruft mich lieber kurz an, [5] ihr euch unsicher seid!',
    sprachbausteineItems: [
      { prompt: 'Lücke [1]: Nebensatz nach „sagen / warnen“', options: ['dass', 'ob', 'weil'], correctIndex: 0, explanationDe: 'Inhaltssatz wird mit „dass“ eingeleitet.', explanationAr: 'نستخدم الأداة dass.' },
      { prompt: 'Lücke [2]: Indirekte Rede / Modalverb', options: ['müsse / soll', 'darf nicht', 'kann nicht'], correctIndex: 0, explanationDe: 'Gibt die Aufforderung aus der Mail wieder.', explanationAr: 'نقل الأمر في الكلام غير المباشر.' },
      { prompt: 'Lücke [3]: Kausale Konjunktion am Satzanfang', options: ['Da', 'Obwohl', 'Trotzdem'], correctIndex: 0, explanationDe: 'Begründet, warum nicht geklickt wurde.', explanationAr: 'أداة التعليل Da.' },
      { prompt: 'Lücke [4]: Relativpronomen Plural', options: ['die', 'der', 'das'], correctIndex: 0, explanationDe: '„Links, die ...“ (Plural Nominativ).', explanationAr: 'ضمير الوصل للجمع die.' },
      { prompt: 'Lücke [5]: Bedingungssatz „falls / wenn“', options: ['wenn', 'weil', 'ob'], correctIndex: 0, explanationDe: 'Drückt eine Bedingung aus („wenn ihr unsicher seid“).', explanationAr: 'أداة الشرط wenn.' },
    ],
    listeningTitle: 'Schulprojekt: Eine Woche ohne soziale Netzwerke',
    listeningTranscriptBasic: [
      { speaker: 'Moderator', text: 'Die Klasse 10b hat sieben Tage lang auf soziale Medien verzichtet. Wie war das Experiment, Sara?' },
      { speaker: 'Sara', text: 'Am ersten Tag war es schwer, weil ich aus Gewohnheit ständig aufs Handy geschaut habe. Aber ab dem dritten Tag hatte ich plötzlich Zeit zum Lesen und habe mich viel ruhiger gefühlt.' },
    ],
    listeningTranscriptAdvanced: [
      { speaker: 'Moderator', text: 'Sara, eure Klasse hat im Rahmen einer Projektwoche sieben Tage komplett auf soziale Netzwerke verzichtet. Was war deine wichtigste Erkenntnis?' },
      { speaker: 'Sara', text: 'Erschreckend war, wie automatisch mein Griff zum Smartphone geworden war. Ab dem dritten Tag wich die Unruhe jedoch echter Entspannung – ich habe abends wieder ein Buch gelesen und mich mit Freunden persönlich statt nur im Chat getroffen.' },
    ],
    listeningQuestions: [
      { prompt: 'Zu Beginn des Experiments fiel der Verzicht aus Gewohnheit schwer.', isTrueFalse: true, correctKey: 'richtig', explanationDe: 'Sara merkte, wie automatisch sie zum Handy griff.', explanationAr: 'كان التخلي صعباً في البداية بسبب العادة اليومية.' },
      { prompt: 'Nach einigen Tagen fühlte sich Sara ruhiger und hatte mehr Zeit zum Lesen.', isTrueFalse: true, correctKey: 'richtig', explanationDe: 'Ab dem dritten Tag war sie entspannter und las wieder Bücher.', explanationAr: 'منذ اليوم الثالث شعرت بهدوء أكبر وعادت لقراءة الكتب.' },
      { prompt: 'Die Klasse hat das Experiment schon nach zwei Stunden abgebrochen.', isTrueFalse: true, correctKey: 'falsch', explanationDe: 'Sie führten das siebentägige Projekt durch.', explanationAr: 'استمرت التجربة لمدة سبعة أيام.' },
      { prompt: 'Was hat Sara statt langer Chats wieder häufiger gemacht?', isTrueFalse: false, options: ['Gelesen und Freunde persönlich getroffen.', 'Zehn Stunden ferngesehen.', 'Ein neues Smartphone gekauft.'], correctKey: 'a', explanationDe: 'Mehr Zeit für Bücher und persönliche Treffen.', explanationAr: 'القراءة واللقاء الشخصي مع الأصدقاء.' },
    ],
    writingTaskType: 'Forumsbeitrag',
    writingTitle: 'Handyverbot in Schulen – sinnvoll oder nicht?',
    writingSituation: 'In einem Eltern- und Schülerforum wird über strengere Smartphone-Regeln im Unterricht diskutiert.',
    writingRegister: 'halbformell',
    writingPoints: [
      'Ihre persönliche Haltung zu Smartphones in der Schule',
      'Welche Probleme Handys im Unterricht verursachen können',
      'Wann digitale Geräte im Unterricht sinnvoll sein können',
      'Welche klare Regelung Sie vorschlagen',
    ],
    writingModelBasic:
      'Hallo zusammen,\n\nich finde, während des Unterrichts sollten Handys in der Tasche bleiben, weil Nachrichten stark ablenken. Nur wenn die Lehrkraft ein digitales Quiz oder ein Wörterbuch erlaubt, darf man das Handy kurz benutzen. So lernt man konzentriert und modern.\nViele Grüße, Yasmine',
    writingModelAdvanced:
      'Hallo zusammen,\n\ndie Debatte über Smartphones an Schulen berührt eine zentrale Frage unserer digitalen Gegenwart. Aus meiner Sicht ist ein striktes Nutzungsverbot während des regulären Unterrichts absolut sinnvoll, da ständige Nachrichten die Aufmerksamkeit zersplittern und soziale Konflikte über Chats begünstigen.\n\nGleichzeitig sollte die Schule digitale Kompetenz nicht ausblenden: Für gezielte Recherchen oder interaktive Sprachübungen können schuleigene Tablets kontrolliert eingesetzt werden. Mein Vorschlag lautet daher: Private Handys bleiben bis zum Schulschluss stumm in der Tasche, während der bewusste Umgang mit Medien fest im Lehrplan verankert wird.\n\nViele Grüße\nYasmine',
    speakingPart1Topic: 'Meine Smartphone-Nutzung im Alltag',
    speakingPart1Task: 'Erzählen Sie, wofür Sie Ihr Handy täglich nutzen und wann Sie es bewusst weglegen.',
    speakingPart2Topic: 'Sollten Kinder unter 14 Jahren soziale Netzwerke nutzen dürfen?',
    speakingPart2Task: 'Diskutieren Sie Altersgrenzen, Medienerziehung und Risiken im Internet.',
    speakingPart3Topic: 'Handyfreien Spieleabend mit Freunden planen',
    speakingPart3Task: 'Planen Sie Ort, Brettspiele, Snacks und eine lustige Regel für alle Handys.',
    speakingDialogues: [
      [
        { speaker: 'Prüfling', text: 'Ich nutze mein Smartphone vor allem für Fahrpläne, Sprach-Apps und Kontakt zu meiner Familie im Ausland.' },
        { speaker: 'Prüfer/in', text: 'Könnten Sie eine Woche komplett darauf verzichten?' },
      ],
      [
        { speaker: 'Partner A', text: 'Für Kinder sind soziale Netzwerke oft überfordernd, deshalb halte ich klare Altersgrenzen für richtig.' },
        { speaker: 'Partner B', text: 'Zustimmung – und zusätzlich sollten Eltern gemeinsam mit ihren Kindern über Datenschutz sprechen.' },
      ],
      [
        { speaker: 'Partner A', text: 'Zu Beginn des Abends legen alle ihr Handy in eine Kiste, und wer zuerst nachschaut, bringt nächstes Mal den Kuchen!' },
        { speaker: 'Partner B', text: 'Abgemacht! Ich bringe zwei spannende Brettspiele mit.' },
      ],
    ],
  },

  // SET 15: Bildung, Wissenschaft & Gesellschaft — Studium, Ehrenamt, Integration & Reisen
  {
    setNumber: 15,
    slug: 'studium-ehrenamt-integration',
    domain: 'bildung',
    domainLabelDe: 'Bildung, Wissenschaft & Gesellschaft',
    title: 'Studium, Weiterbildung, Ehrenamt & Integration',
    readingTextsBasic: [
      {
        title: 'Studieren in Deutschland',
        body: 'An staatlichen Universitäten in Deutschland gibt es fast keine Studiengebühren; man zahlt meist nur einen Semesterbeitrag inklusive Ticket für Bus und Bahn. Gute Deutschkenntnisse sind für viele Fächer Voraussetzung.',
      },
      {
        title: 'Ehrenamt verbindet Menschen',
        body: 'Millionen Menschen engagieren sich freiwillig in Vereinen, bei der Feuerwehr oder in der Nachhilfe für Kinder. Ein Ehrenamt hilft anderen und macht es leicht, neue Freunde zu finden.',
      },
      {
        title: 'Kulturaustausch durch Reisen',
        body: 'Wer neue Regionen besucht, lernt andere Traditionen, Speisen und Denkweisen kennen. Viele junge Reisende wählen heute nachhaltige Zugreisen durch Europa.',
      },
    ],
    readingTextsAdvanced: [
      {
        title: 'Hochschulstandort Deutschland und lebenslange Weiterbildung',
        body: 'Staatliche Hochschulen in Deutschland ziehen durch gebührenfreie Studiengänge, moderne Forschungslabore und praxisorientierte Fachhochschulen hunderttausende internationale Studierende an. Neben dem klassischen Studium gewinnen berufsbegleitende Zertifikatskurse als Motor für gesellschaftlichen Aufstieg stetig an Gewicht.',
      },
      {
        title: 'Bürgerschaftliches Engagement als Brücke der Integration',
        body: 'Über dreißig Prozent der Bevölkerung in Deutschland engagieren sich ehrenamtlich – von Sportvereinen über Sprachpatenschaften bis hin zur Freiwilligen Feuerwehr. Studien zeigen, dass gemeinsames Engagement Zugewanderten den schnellsten Weg zu Netzwerken, Sprachpraxis und echter Zugehörigkeit eröffnet.',
      },
      {
        title: 'Interkulturelle Begegnungen und nachhaltiges Reisen',
        body: 'Reisen erweitert den persönlichen Horizont weit über touristische Sehenswürdigkeiten hinaus, wenn Begegnungen auf Augenhöhe stattfinden. Junge Reisende kombinieren zunehmend umweltfreundliche Bahnreisen mit Austauschprogrammen, um Sprache und Alltag anderer Länder authentisch zu erleben.',
      },
    ],
    readingQuestions: [
      { targetIndex: 0, promptBasic: 'Was zahlt man an staatlichen Universitäten in Deutschland meistens?', promptAdvanced: 'Was macht deutsche Hochschulen laut Text 1 international attraktiv?', options: ['Meist keine Studiengebühren, sondern nur einen Semesterbeitrag plus hohe Forschungsqualität.', '20.000 Euro Gebühr pro Monat.', 'Es gibt keine Fachhochschulen.'], correctIndex: 0, explanationDe: 'Staatliche Hochschulen sind weitgehend gebührenfrei (nur Semesterbeitrag mit Ticket).', explanationAr: 'الجامعات الحكومية شبه مجانية باستثناء رسوم الفصل التي تشمل تذكرة النقل.', evidenceQuote: 'gebührenfreie Studiengänge / Semesterbeitrag' },
      { targetIndex: 1, promptBasic: 'Wie hilft ein Ehrenamt bei der Integration?', promptAdvanced: 'Welchen Effekt hat ehrenamtliches Engagement laut Text 2?', options: ['Es schafft Netzwerke, Sprachpraxis und echte Zugehörigkeit.', 'Es verbietet den Kontakt zu Vereinen.', 'Es ist nur für Rentner erlaubt.'], correctIndex: 0, explanationDe: 'Gemeinsames Engagement verbindet Menschen und fördert Sprache und Freundschaften.', explanationAr: 'العمل التطوعي يفتح باب الصداقات وممارسة اللغة والاندماج الحقيقي.', evidenceQuote: 'Netzwerken, Sprachpraxis und echter Zugehörigkeit' },
      { targetIndex: 2, promptBasic: 'Wie reisen viele junge Menschen heute gern durch Europa?', promptAdvanced: 'Wie verbinden junge Reisende laut Text 3 Reisen und Lernen?', options: ['Mit umweltfreundlichen Zugreisen und Austauschprogrammen.', 'Ausschließlich mit Privatflugzeugen.', 'Ohne Kontakt zu Einheimischen.'], correctIndex: 0, explanationDe: 'Nachhaltige Bahnreisen und Austauschprogramme ermöglichen echte Begegnungen.', explanationAr: 'السفر بالقطار وبرامج التبادل الثقافي يتيحان تجربة أصيلة.', evidenceQuote: 'umweltfreundliche Bahnreisen mit Austauschprogrammen' },
      { targetIndex: 0, promptBasic: 'Was ist oft im Semesterbeitrag enthalten?', promptAdvanced: 'Welche Rolle spielen berufsbegleitende Weiterbildungen in Text 1?', options: ['Ein Ticket für Bus/Bahn; Weiterbildungen fördern beruflichen Aufstieg.', 'Eine kostenlose Wohnung.', 'Ein eigenes Auto.'], correctIndex: 0, explanationDe: 'Semesterticket und berufsbegleitende Kurse sind wichtige Vorteile.', explanationAr: 'تذكرة النقل مشمولة، والدورات المستمرة تعزز الترقية المهنية.', evidenceQuote: 'berufsbegleitende Zertifikatskurse' },
      { targetIndex: 1, promptBasic: 'Wo engagieren sich Menschen ehrenamtlich?', promptAdvanced: 'Wie hoch ist der Anteil ehrenamtlich Aktiver in Deutschland laut Text 2?', options: ['Über 30 Prozent – u. a. in Sportvereinen, Sprachpatenschaften und Feuerwehr.', 'Weniger als ein Prozent.', 'Nur in privaten Banken.'], correctIndex: 0, explanationDe: 'Mehr als 30 % engagieren sich in vielfältigen Bereichen.', explanationAr: 'أكثر من 30% يشاركون في الجمعيات والإطفاء التطوعي ورعاية اللغة.', evidenceQuote: 'Über dreißig Prozent' },
    ],
    sprachbausteineTitle: 'Anmeldung als ehrenamtlicher Sprachpate',
    sprachbausteineBodyBasic:
      'Sehr geehrtes Kulturzentrum, ich habe gelesen, [1] Sie freiwillige Helfer für die Hausaufgabenbetreuung suchen. Da ich selbst vor zwei Jahren [2] Deutschland gekommen bin, weiß ich gut, wie wichtig Unterstützung am Anfang ist. Ich spreche Arabisch, Französisch [3] Deutsch. Ab nächstem Monat habe ich jeden Mittwoch [4] Nachmittag Zeit. Über ein persönliches Gespräch [5] ich mich sehr freuen.',
    sprachbausteineBodyAdvanced:
      'Sehr geehrtes Kulturzentrum, mit großem Interesse habe ich erfahren, [1] Sie ehrenamtliche Sprachpaten für neu zugewanderte Jugendliche suchen. Da ich selbst vor zwei Jahren [2] Deutschland gekommen bin, kenne ich die Herausforderungen des Neubeginns aus eigener Erfahrung. Ich spreche Arabisch, Französisch [3] fließend Deutsch. Ab kommenden Monat stehe ich mittwochs [4] Nachmittag regelmäßig zur Verfügung. Über ein Kennenlerngespräch [5] ich mich sehr freuen.',
    sprachbausteineItems: [
      { prompt: 'Lücke [1]: Nebensatzeinleitung', options: ['dass', 'ob', 'weil'], correctIndex: 0, explanationDe: 'Nach „gelesen / erfahren“ folgt „dass“.', explanationAr: 'بعد الفعلين gelesen / erfahren نستخدم dass.' },
      { prompt: 'Lücke [2]: Richtung bei Ländern ohne Artikel', options: ['nach', 'in', 'zu'], correctIndex: 0, explanationDe: '„nach Deutschland kommen“ verlangt „nach“.', explanationAr: 'القدوم إلى ألمانيا يأخذ حرف الجر nach.' },
      { prompt: 'Lücke [3]: Aufzählung', options: ['und', 'oder', 'aber'], correctIndex: 0, explanationDe: 'Verbindet die gesprochenen Sprachen.', explanationAr: 'حرف العطف und.' },
      { prompt: 'Lücke [4]: Tageszeit „am Nachmittag“', options: ['am', 'im', 'um'], correctIndex: 0, explanationDe: 'Bei Tageszeiten (außer Nacht) steht „am“.', explanationAr: 'مع أوقات اليوم نستخدم am.' },
      { prompt: 'Lücke [5]: Höflicher Konjunktiv II', options: ['würde', 'werde', 'habe'], correctIndex: 0, explanationDe: '„würde ich mich sehr freuen“.', explanationAr: 'الصيغة المهذبة würde.' },
    ],
    listeningTitle: 'Radio-Porträt: Ehrenamt im internationalen Kulturcafé',
    listeningTranscriptBasic: [
      { speaker: 'Moderatorin', text: 'Jeden Freitag treffen sich im Kulturcafé Menschen aus zwanzig Ländern. Was passiert hier genau, Nadia?' },
      { speaker: 'Nadia', text: 'Wir trinken zusammen Tee, üben Deutsch im Alltag und helfen einander bei Briefen oder Bewerbungen. Der Eintritt ist kostenlos und jeder ist willkommen.' },
    ],
    listeningTranscriptAdvanced: [
      { speaker: 'Moderatorin', text: 'Nadia, euer internationales Sprachcafé feiert heute sein dreijähriges Bestehen. Was ist das Geheimnis eures Erfolgs?' },
      { speaker: 'Nadia', text: 'Bei uns begegnen sich Einheimische und Zugewanderte auf Augenhöhe – ohne Leistungsdruck. Neben lockeren Gesprächsrunden auf Deutsch organisieren wir monatliche Vorträge zu Studium, Ausbildung und Kultur.' },
    ],
    listeningQuestions: [
      { prompt: 'Im Kulturcafé treffen sich Menschen aus verschiedenen Ländern zum Deutschsprechen.', isTrueFalse: true, correctKey: 'richtig', explanationDe: 'Begegnung, Deutschpraxis und gegenseitige Hilfe stehen im Mittelpunkt.', explanationAr: 'يجتمع الناس من بلدان مختلفة لممارسة الألمانية والتعارف.' },
      { prompt: 'Das Angebot findet ohne Leistungsdruck und auf Augenhöhe statt.', isTrueFalse: true, correctKey: 'richtig', explanationDe: 'Nadia betont die entspannte Atmosphäre und kostenlose Offenheit.', explanationAr: 'يسود جو مريح ومتكافئ دون ضغط.' },
      { prompt: 'Für das Sprachcafé muss man teure Jahresgebühren bezahlen.', isTrueFalse: true, correctKey: 'falsch', explanationDe: 'Das Angebot ist ehrenamtlich und kostenlos.', explanationAr: 'الدخول مجاني والعمل تطوعي.' },
      { prompt: 'Was organisiert das Sprachcafé zusätzlich zu den Gesprächsrunden?', isTrueFalse: false, options: ['Vorträge zu Studium, Ausbildung und Hilfe bei Bewerbungen.', 'Autorennen.', 'Verpflichtende Klausuren jede Woche.'], correctKey: 'a', explanationDe: 'Praxisnahe Vorträge und Hilfe im Alltag ergänzen das Gespräch.', explanationAr: 'محاضرات حول الدراسة والتكوين ومساعدة في ملفات التقديم.' },
    ],
    writingTaskType: 'Formelle Anfrage / Bewerbung',
    writingTitle: 'Anfrage an die Studienberatung einer deutschen Hochschule',
    writingSituation: 'Sie möchten sich über die Voraussetzungen für ein Studium oder eine Weiterbildung in Deutschland informieren.',
    writingRegister: 'formell',
    writingPoints: [
      'Ihr Wunschfach und Ihr bisheriger Bildungsweg',
      'Frage nach anerkannten Sprachzertifikaten (TELC, Goethe, ÖSD)',
      'Frage zu Bewerbungsfristen und erforderlichen Dokumenten',
      'Bitte um einen kurzen Online-Beratungstermin',
    ],
    writingModelBasic:
      'Sehr geehrte Damen und Herren,\n\nich möchte im nächsten Jahr gerne Informatik an Ihrer Hochschule studieren. Ich habe mein Abitur in Marokko gemacht und lerne aktuell Deutsch auf dem Niveau B2.\n\nKönnen Sie mir bitte schreiben, welche Sprachzertifikate Sie anerkennen und bis wann die Bewerbungsfrist läuft? Gerne würde ich auch einen kurzen Online-Termin vereinbaren.\n\nMit freundlichen Grüßen\nMehdi Ziani',
    writingModelAdvanced:
      'Sehr geehrte Damen und Herren,\n\nmit großem Interesse informiere ich mich über den Bachelorstudiengang Informatik an Ihrer Hochschule. Nach meinem naturwissenschaftlichen Abitur in Marokko bereite ich mich derzeit gezielt auf meine B2-Sprachprüfung vor.\n\nKönnten Sie mir bitte mitteilen, welche offiziellen Sprachnachweise (z. B. TELC, Goethe-Zertifikat oder ÖSD) für die Zulassung anerkannt werden und welche Bewerbungsfristen für das kommende Wintersemester gelten? Zudem wäre ich für eine Übersicht der einzureichenden Beglaubigungen sehr dankbar.\n\nBesteht die Möglichkeit, in den kommenden Wochen ein kurzes Online-Beratungsgespräch zu vereinbaren? Vielen Dank im Voraus für Ihre Mühe.\n\nMit freundlichen Grüßen\nMehdi Ziani',
    speakingPart1Topic: 'Ein wichtiges Bildungsziel in meinem Leben',
    speakingPart1Task: 'Stellen Sie ein persönliches Lern-, Studien- oder Berufsziel vor und wie Sie es erreichen möchten.',
    speakingPart2Topic: 'Sollte ein soziales Pflichtjahr für junge Menschen eingeführt werden?',
    speakingPart2Task: 'Diskutieren Sie Nutzen für Gesellschaft und Persönlichkeit gegenüber Berufseinstieg.',
    speakingPart3Topic: 'Internationalen Kulturabend an der Sprachschule planen',
    speakingPart3Task: 'Planen Sie Musik, landestypische Speisen, kurze Präsentationen und Einladungen.',
    speakingDialogues: [
      [
        { speaker: 'Prüfling', text: 'Mein wichtigstes Ziel in diesem Jahr ist das bestandene Deutschzertifikat, damit ich meine Ausbildung in Deutschland beginnen kann.' },
        { speaker: 'Prüfer/in', text: 'Wie motivieren Sie sich an schwierigen Lerntagen?' },
      ],
      [
        { speaker: 'Partner A', text: 'Ein freiwilliges soziales Jahr finde ich großartig, weil junge Menschen Verantwortung lernen – aber Zwang passt nicht zu jedem Lebensweg.' },
        { speaker: 'Partner B', text: 'Einverstanden! Bessere Anerkennung für Freiwillige im Lebenslauf wäre ein viel stärkerer Anreiz.' },
      ],
      [
        { speaker: 'Partner A', text: 'Sollen wir beim Kulturabend jede Gruppe drei Minuten über ein traditionelles Fest ihres Landes erzählen lassen?' },
        { speaker: 'Partner B', text: 'Wunderbare Idee! Danach öffnen wir das internationale Buffet.' },
      ],
    ],
  },
];

// Built-in German -> Arabic + German exam glossary for instant click-to-translate & Vokabel-Merkliste
export const EXAM_INLINE_GLOSSARY: Record<
  string,
  { ar: string; de: string }
> = {
  pflegefachkraft: { ar: 'ممرض(ة) مؤهل(ة)', de: 'Ausgebildete Fachkraft in der Kranken- oder Altenpflege' },
  frühdienst: { ar: 'الوردية الصباحية', de: 'Erste Arbeitsschicht am frühen Morgen' },
  nachtschicht: { ar: 'الوردية الليلية', de: 'Arbeitsschicht während der Nacht' },
  schichtdienst: { ar: 'العمل بنظام الورديات', de: 'Wechselnde Arbeitszeiten (Früh-, Spät-, Nachtschicht)' },
  übergabe: { ar: 'تسليم المهام والمعلومات', de: 'Weitergabe wichtiger Patienteninfos an die nächste Schicht' },
  ausbildung: { ar: 'التكوين المهني', de: 'Berufliche Qualifizierung in Betrieb und Berufsschule' },
  ausbildungsvergütung: { ar: 'راتب التكوين المهني', de: 'Monatliches Gehalt während der Ausbildung' },
  besuchszeiten: { ar: 'أوقات الزيارة', de: 'Festgelegte Zeiten für Angehörige im Krankenhaus' },
  belastbarkeit: { ar: 'القدرة على التحمل', de: 'Fähigkeit, mit Druck und Stress stabil umzugehen' },
  untersuchung: { ar: 'فحص طبي', de: 'Medizinische Prüfung des Gesundheitszustands' },
  ernährung: { ar: 'التغذية', de: 'Art und Zusammensetzung der täglichen Nahrung' },
  vollwertkost: { ar: 'غذاء متكامل وصحي', de: 'Wenig verarbeitete, nährstoffreiche Lebensmittel' },
  flüssigkeitsmangel: { ar: 'نقص السوائل', de: 'Zu geringe Wasseraufnahme im Körper' },
  konzentration: { ar: 'التركيز', de: 'Gebündelte geistige Aufmerksamkeit auf eine Aufgabe' },
  vorsorge: { ar: 'الوقاية والفحص المبكر', de: 'Maßnahmen zur frühen Erkennung von Krankheiten' },
  krankenkasse: { ar: 'صندوق التأمين الصحي', de: 'Versicherung, die medizinische Behandlungskosten trägt' },
  risikofaktoren: { ar: 'عوامل الخطر', de: 'Umstände, die eine Krankheit wahrscheinlicher machen' },
  spaziergang: { ar: 'نزهة مشياً على الأقدام', de: 'Entspanntes Gehen im Freien' },
  erschöpfung: { ar: 'الإرهاق الشديد', de: 'Tiefe körperliche oder geistige Müdigkeit' },
  schlafstörungen: { ar: 'اضطرابات النوم', de: 'Probleme beim Ein- oder Durchschlafen' },
  stresshormone: { ar: 'هرمونات التوتر', de: 'Botenstoffe, die bei Belastung ausgeschüttet werden' },
  sportverein: { ar: 'نادٍ رياضي', de: 'Gemeinnützige Gemeinschaft für regelmäßigen Sport' },
  berufsschule: { ar: 'المدرسة المهنية', de: 'Schule für den theoretischen Teil der dualen Ausbildung' },
  fachkräftemangel: { ar: 'نقص اليد العاملة المؤهلة', de: 'Fehlen qualifizierter Mitarbeiter in wichtigen Branchen' },
  meistertitel: { ar: 'شهادة الماستر المهني', de: 'Höchste berufliche Qualifikation im deutschen Handwerk' },
  anerkennung: { ar: 'الاعتراف بالشهادة', de: 'Offizielle Gleichstellung ausländischer Abschlüsse' },
  bewerbung: { ar: 'طلب التقديم للعمل', de: 'Schriftliche Unterlagen zur Vorstellung bei einem Arbeitgeber' },
  anschreiben: { ar: 'رسالة التحفيز والتقديم', de: 'Persönlicher Brief, der Motivation und Eignung erklärt' },
  lebenslauf: { ar: 'السيرة الذاتية', de: 'Tabellarische Übersicht über Bildung und Berufserfahrung' },
  vorstellungsgespräch: { ar: 'مقابلة العمل', de: 'Persönliches oder digitales Auswahlgespräch mit der Firma' },
  probezeit: { ar: 'فترة التجربة', de: 'Anfangsphase eines Arbeitsvertrags (meist bis 6 Monate)' },
  kündigungsfrist: { ar: 'مهلة إشعار إنهاء العقد', de: 'Zeitraum zwischen Kündigung und Ende des Vertrags' },
  urlaubsanspruch: { ar: 'الحق في الإجازة', de: 'Gesetzlich garantierte bezahlte Urlaubstage pro Jahr' },
  homeoffice: { ar: 'العمل من المنزل', de: 'Berufliche Tätigkeit vom eigenen Wohnort aus' },
  pendelzeiten: { ar: 'أوقات التنقل للعمل', de: 'Tägliche Fahrzeit zwischen Wohnung und Arbeitsplatz' },
  produktivität: { ar: 'الإنتاجية', de: 'Verhältnis von erzieltem Ergebnis und eingesetzter Zeit' },
  fehlzeiten: { ar: 'أيام الغياب', de: 'Tage, an denen Beschäftigte z. B. krankheitsbedingt fehlen' },
  kaltmiete: { ar: 'الإيجار الصافي (دون مصاريف)', de: 'Grundmiete einer Wohnung ohne Nebenkosten' },
  warmmiete: { ar: 'الإيجار الشامل للمصاريف', de: 'Gesamtmiete inklusive Heizung und Betriebskosten' },
  nebenkosten: { ar: 'المصاريف الإضافية للسكن', de: 'Laufende Kosten für Wasser, Heizung, Müll und Hauspflege' },
  kaution: { ar: 'مبلغ التأمين السكني', de: 'Sicherheitsleistung für den Vermieter (max. 3 Kaltmieten)' },
  übergabeprotokoll: { ar: 'محضر تسليم الشقة', de: 'Schriftlicher Nachweis über Zustand und Zählerstände beim Einzug' },
  hausordnung: { ar: 'النظام الداخلي للعمارة', de: 'Verbindliche Regeln für das Zusammenleben im Wohnhaus' },
  nachtruhe: { ar: 'ساعات الهدوء الليلي', de: 'Ruhezeit ab 22 Uhr ohne störenden Lärm' },
  nachbarschaft: { ar: 'الجيرة / الجيران', de: 'Gemeinschaft der Menschen im selben Haus oder Viertel' },
  vereinsamung: { ar: 'العزلة والوحدة', de: 'Zustand dauerhafter sozialer Isolation' },
  gewährleistung: { ar: 'الضمان القانوني للمنتج', de: 'Gesetzliches Recht auf Reparatur oder Ersatz bei Mängeln (2 Jahre)' },
  widerrufsrecht: { ar: 'حق التراجع والإرجاع', de: 'Recht, Online-Käufe binnen 14 Tagen zurückzugeben' },
  pfandsystem: { ar: 'نظام استرجاع القنينات', de: 'Rückgabe leerer Flaschen gegen Pfanderstattung im Supermarkt' },
  ressourcen: { ar: 'الموارد الطبيعية', de: 'Natürliche Rohstoffe wie Wasser, Holz oder Energie' },
  energiewende: { ar: 'التحول الطاقي', de: 'Umstellung von fossilen Brennstoffen auf erneuerbare Energien' },
  photovoltaik: { ar: 'الطاقة الشمسية الكهروضوئية', de: 'Umwandlung von Sonnenlicht in elektrischen Strom' },
  stoßlüften: { ar: 'التهوية السريعة والفعالة', de: 'Kurzes weites Öffnen der Fenster für schnellen Luftaustausch' },
  schimmelbildung: { ar: 'تكون العفن والرطوبة', de: 'Entstehung gesundheitsschädlicher Pilze an feuchten Wänden' },
  klimawandel: { ar: 'التغير المناخي', de: 'Langfristige Veränderung von Temperaturen und Wetterextremen' },
  schwammstadt: { ar: 'المدينة الإسفنجية', de: 'Stadtplanung, die Regenwasser speichert statt versiegelt' },
  grundwasser: { ar: 'المياه الجوفية', de: 'Unterirdische Wasservorräte als wichtige Trinkwasserquelle' },
  artenvielfalt: { ar: 'التنوع البيولوجي', de: 'Vielfalt an Tier- und Pflanzenarten in einem Lebensraum' },
  nahverkehr: { ar: 'النقل العمومي المحلي', de: 'Busse, Straßenbahnen, U-Bahnen und Regionalzüge' },
  elektromobilität: { ar: 'التنقل الكهربائي', de: 'Nutzung elektrisch angetriebener Fahrzeuge' },
  ladeinfrastruktur: { ar: 'البنية التحتية للشحن', de: 'Netz aus öffentlichen und privaten Ladestationen' },
  verkehrswende: { ar: 'التحول نحو نقل مستدام', de: 'Übergang zu klimafreundlicher Mobilität mit Bahn, Rad und E-Antrieb' },
  plattform: { ar: 'منصة رقمية', de: 'Online-System zum Lernen, Arbeiten oder Kommunizieren' },
  urteilskraft: { ar: 'القدرة على التقييم والحكم', de: 'Fähigkeit, Informationen kritisch und selbstständig zu bewerten' },
  weiterbildung: { ar: 'التكوين المستمر', de: 'Erwerb neuer beruflicher Fähigkeiten nach dem Abschluss' },
  datenschutz: { ar: 'حماية البيانات الشخصية', de: 'Schutz privater Informationen vor Missbrauch' },
  desinformation: { ar: 'التضليل الإعلامي والأخبار الزائفة', de: 'Absichtlich verbreitete falsche Informationen' },
  quellencheck: { ar: 'التحقق من المصدر', de: 'Überprüfung, ob eine Nachricht aus seriöser Quelle stammt' },
  studiengebühren: { ar: 'الرسوم الدراسية الجامعية', de: 'Kosten für ein Studium an einer Hochschule' },
  semesterbeitrag: { ar: 'مساهمة الفصل الدراسي', de: 'Verwaltungs- und Ticketbeitrag pro Semester' },
  ehrenamt: { ar: 'العمل التطوعي', de: 'Freiwilliges, unbezahltes Engagement für die Gesellschaft' },
  integration: { ar: 'الاندماج المجتمعي', de: 'Gleichberechtigte Teilhabe am gesellschaftlichen Leben' },
  zugehörigkeit: { ar: 'الشعور بالانتماء', de: 'Gefühl, vollwertiger Teil einer Gemeinschaft zu sein' },
  reklamation: { ar: 'شكوى واسترجاع منتج معيب', de: 'Offizielle Beanstandung einer fehlerhaften Ware oder Leistung' },
  vertrag: { ar: 'عقد', de: 'Verbindliche rechtliche Vereinbarung zwischen zwei Parteien' },
  gehalt: { ar: 'الراتب', de: 'Regelmäßige monatliche Bezahlung für Arbeit' },
  pünktlichkeit: { ar: 'الالتزام بالوقت', de: 'Rechtzeitiges Erscheinen zu vereinbarten Terminen' },
  sprache: { ar: 'اللغة', de: 'System zur mündlichen und schriftlichen Verständigung' },
  prüfung: { ar: 'الامتحان', de: 'Offizieller Test zur Überprüfung von Kenntnissen' },
};
