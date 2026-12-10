import type { B2TelcSpezial2HoerenTopic } from '../types/b2TelcSpezial2Hoeren';
import {
  buildHoerenTeil3Topic,
  type HoerenTeil3TopicSeed,
} from './b2TelcSpezial2HoerenHelpers';

const SEEDS_PART2: HoerenTeil3TopicSeed[] = [
  {
    topicNumber: 15,
    tocTitle: 'Ausgang 26',
    subtitleAr: 'إعلانات ورسائل يومية 15 · المخرج 26 (نسخة 2)',
    items: [
      {
        number: 56,
        statement: 'In der Bäckerstraße dürfen Sie nicht fahren.',
        solution: true,
        announcement:
          'Verkehrsdurchsage für die Innenstadt: Wegen Kanalarbeiten ist die Bäckerstraße ab heute Morgen bis Freitagabend für alle Fahrzeuge vollständig gesperrt. Bitte weichen Sie über die Bahnhofstraße aus.',
        evidenceQuote:
          'ist die Bäckerstraße ab heute Morgen bis Freitagabend für alle Fahrzeuge vollständig gesperrt',
        explanationDe:
          'Die Bäckerstraße ist vollständig gesperrt; Autofahren ist dort nicht erlaubt.',
        explanationAr:
          'شارع Bäckerstraße مغلق بالكامل أمام المركبات ولا يُسمح بالقيادة فيه، لذا العبارة صحيحة.',
      },
      {
        number: 57,
        statement: 'Sie können sich am Sonntag um ein Uhr bewerben.',
        solution: true,
        announcement:
          'Aktuelles Stellenangebot aus der Gastronomie: Das neue Bistro am Stadtpark lädt am Sonntag von 12 bis 16 Uhr zu einem offenen Vorstellungsnachmittag ein. Interessierte Bewerberinnen und Bewerber können in diesem Zeitraum jederzeit spontan ihre Unterlagen abgeben.',
        evidenceQuote:
          'lädt am Sonntag von 12 bis 16 Uhr zu einem offenen Vorstellungsnachmittag ein',
        explanationDe:
          'Da der Vorstellungsnachmittag am Sonntag von 12 bis 16 Uhr dauert, kann man sich um 13 Uhr bewerben.',
        explanationAr:
          'باب التقديم مفتوح يوم الأحد من 12 إلى 16، أي يمكن التقديم الساعة الواحدة ظهراً.',
      },
      {
        number: 58,
        statement:
          'Bei der Service-Nummer bekommen Sie Karten für eine Führung.',
        solution: false,
        announcement:
          'Guten Tag, Sie sind mit der telefonischen Info-Line des Kunstmuseums verbunden. Hier erfahren Sie alles über aktuelle Öffnungszeiten und Anfahrtswege. Bitte beachten Sie, dass Tickets für Gruppen- oder Einzelführungen ausschließlich online über unsere Website gebucht werden können.',
        evidenceQuote:
          'dass Tickets für Gruppen- oder Einzelführungen ausschließlich online über unsere Website gebucht werden können',
        explanationDe:
          'Über die telefonische Service-Nummer gibt es keine Karten für Führungen.',
        explanationAr:
          'حجز تذاكر الجولات يتم عبر الموقع الإلكتروني فقط وليس عبر رقم الخدمة، لذا العبارة خاطئة.',
      },
      {
        number: 59,
        statement:
          'Um die zuständige Abteilung zu erreichen, müssen Sie die 3 wählen.',
        solution: false,
        announcement:
          'Willkommen bei der Stadtverwaltung. Für Fragen zum Einwohnermeldeamt drücken Sie die 1, für das Bürgerbüro und die zuständige Fachabteilung die 2. Wenn Sie die 3 wählen, hören Sie lediglich diese Ansage noch einmal von vorn.',
        evidenceQuote:
          'Wenn Sie die 3 wählen, hören Sie lediglich diese Ansage noch einmal von vorn',
        explanationDe:
          'Die zuständige Abteilung erreicht man mit der 2, nicht mit der 3.',
        explanationAr:
          'للوصول إلى القسم المختص يجب اختيار الرقم 2، أما الرقم 3 فيعيد الرسالة فقط، لذا العبارة خاطئة.',
      },
      {
        number: 60,
        statement: 'Sie sollen zum Ausgang 26 kommen.',
        solution: true,
        announcement:
          'Wichtige Flughafendurchsage für Flug EW 318 nach Wien: Wir bitten alle noch fehlenden Fluggäste, sich sofort zum Ausgang 26 zu begeben, da der Einsteigevorgang in Kürze beendet wird.',
        evidenceQuote:
          'sich sofort zum Ausgang 26 zu begeben',
        explanationDe:
          'Die Passagiere werden aufgefordert, sofort zum Ausgang 26 zu gehen.',
        explanationAr:
          'يُطلب من المسافرين التوجه فوراً إلى البوابة 26، لذلك العبارة صحيحة.',
      },
    ],
  },
  {
    topicNumber: 16,
    tocTitle: 'Blutspenden',
    subtitleAr: 'إعلانات ورسائل يومية 16 · التبرع بالدم والمسبح والحافلة',
    items: [
      {
        number: 56,
        statement:
          'Ihre Tochter kann am Freitag verschiedene Sportarten testen.',
        solution: true,
        announcement:
          'Freizeittipp für Familien: Am kommenden Freitag veranstaltet der Stadtsportbund einen offenen Schnuppertag für Kinder und Jugendliche. Von 14 bis 18 Uhr können Mädchen und Jungen kostenlos verschiedene Sportarten wie Handball, Judo, Tennis und Leichtathletik ausprobieren.',
        evidenceQuote:
          'können Mädchen und Jungen kostenlos verschiedene Sportarten wie Handball, Judo, Tennis und Leichtathletik ausprobieren',
        explanationDe:
          'Am Freitag können Kinder verschiedene Sportarten beim Schnuppertag testen.',
        explanationAr:
          'يمكن للأطفال والفتيات يوم الجمعة تجربة عدة أنواع من الرياضة مجاناً، لذا العبارة صحيحة.',
      },
      {
        number: 57,
        statement:
          'Sie können sich im Internet zum Blutspenden anmelden.',
        solution: false,
        announcement:
          'Aufruf des Blutspendedienstes: Am Dienstag macht unser Spendemobil wieder Station auf dem Rathausplatz. Eine Online-Anmeldung über das Internet ist für diesen mobilen Termin leider nicht eingerichtet; kommen Sie einfach zwischen 10 und 17 Uhr direkt mit Ihrem Personalausweis vorbei.',
        evidenceQuote:
          'Eine Online-Anmeldung über das Internet ist für diesen mobilen Termin leider nicht eingerichtet',
        explanationDe:
          'Eine Anmeldung zum Blutspenden über das Internet ist nicht möglich.',
        explanationAr:
          'التسجيل عبر الإنترنت للتبرع بالدم غير متاح لهذا الموعد، لذلك العبارة خاطئة.',
      },
      {
        number: 58,
        statement: 'Heute müssen Sie auf den Bus ausweichen.',
        solution: true,
        announcement:
          'Aktuelle Meldung der Nahverkehrsbetriebe: Wegen einer Oberleitungsstörung zwischen Hauptbahnhof und Südstadt fahren heute ganztägig keine Straßenbahnen. Für alle Fahrgäste ist ein Schienenersatzverkehr eingerichtet, sodass Sie heute auf den Ersatzbus umsteigen müssen.',
        evidenceQuote:
          'sodass Sie heute auf den Ersatzbus umsteigen müssen',
        explanationDe:
          'Wegen des Straßenbahnausfalls muss man heute den Ersatzbus nehmen.',
        explanationAr:
          'بسبب توقف الترام اليوم يتعين على الركاب استخدام الحافلة البديلة، لذا العبارة صحيحة.',
      },
      {
        number: 59,
        statement: 'Sie müssen das Bad früher verlassen.',
        solution: true,
        announcement:
          'Liebe Badegäste im Freizeitbad Welle, eine wichtige Durchsage: Wegen einer dringenden technischen Wartung an der Filteranlage schließen wir heute ausnahmsweise bereits um 18 Uhr statt um 21 Uhr. Wir bitten Sie daher, die Becken um 17 Uhr 30 zu verlassen.',
        evidenceQuote:
          'schließen wir heute ausnahmsweise bereits um 18 Uhr statt um 21 Uhr. Wir bitten Sie daher, die Becken um 17 Uhr 30 zu verlassen',
        explanationDe:
          'Da das Bad heute drei Stunden früher schließt, müssen die Gäste früher gehen.',
        explanationAr:
          'يُغلق المسبح اليوم باكراً عن المعتاد بسبب الصيانة التقنية، لذا يجب المغادرة مبكراً.',
      },
      {
        number: 60,
        statement: 'Für einen Termin müssen Sie anrufen.',
        solution: true,
        announcement:
          'Guten Tag, hier ist die Zahnarztpraxis Dr. Keller. Da wir unser digitales Buchungssystem gerade umstellen, sind derzeit keine Terminbuchungen per E-Mail oder Webseite möglich. Für eine Terminvereinbarung rufen Sie uns bitte während unserer Sprechzeiten persönlich an.',
        evidenceQuote:
          'Für eine Terminvereinbarung rufen Sie uns bitte während unserer Sprechzeiten persönlich an',
        explanationDe:
          'Termine können aktuell nur telefonisch vereinbart werden.',
        explanationAr:
          'تتطلب حجز المواعيد حالياً الاتصال الهاتفي المباشر بالعيادة، لذا العبارة صحيحة.',
      },
    ],
  },
  {
    topicNumber: 17,
    tocTitle: 'Reitturnier',
    subtitleAr: 'إعلانات ورسائل يومية 17 · بطولة الفروسية وليلة المتاحف',
    items: [
      {
        number: 56,
        statement:
          'Besucher des Reitturniers sollten möglichst Parkplätze außerhalb des Turniergeländes nutzen.',
        solution: true,
        announcement:
          'Verkehrshinweis zum internationalen Reitturnier am Wochenende: Die wenigen Stellplätze direkt am Reitstadion sind ausschließlich für Teilnehmer und Pferdetransporter reserviert. Alle Besucher werden gebeten, die ausgeschilderten Großparkplätze außerhalb des Geländes zu nutzen und den kostenlosen Pendelbus zu nehmen.',
        evidenceQuote:
          'Alle Besucher werden gebeten, die ausgeschilderten Großparkplätze außerhalb des Geländes zu nutzen',
        explanationDe:
          'Besucher sollen tatsächlich außerhalb des Turniergeländes parken.',
        explanationAr:
          'يُطلب من زوار بطولة الفروسية استخدام مواقف السيارات خارج ساحة البطولة، لذا العبارة صحيحة.',
      },
      {
        number: 57,
        statement:
          'Das Open-Air-Gospelkonzert wird live im Radio übertragen.',
        solution: false,
        announcement:
          'Musiktipp aus der Redaktion: Heute Abend begeistert der bekannte Gospelchor Voices of Joy bei einem großen Open-Air-Konzert im Schlosspark. Unser Sender schneidet das Konzert auf, sendet die Aufzeichnung allerdings erst am kommenden Sonntagabend um 20 Uhr und nicht live.',
        evidenceQuote:
          'sendet die Aufzeichnung allerdings erst am kommenden Sonntagabend um 20 Uhr und nicht live',
        explanationDe:
          'Das Konzert wird nicht live übertragen, sondern erst am Sonntag zeitversetzt gesendet.',
        explanationAr:
          'لن يُبث الحفل على الهواء مباشرة بل سيُذاع مسجلاً يوم الأحد القادم، لذا العبارة خاطئة.',
      },
      {
        number: 58,
        statement:
          'Bei der Berliner Museumsnacht können Sie die Museen mit einer Sonderbuslinie bequem erreichen.',
        solution: true,
        announcement:
          'Kulturtipp für Berlin: Bei der Langen Nacht der Museen öffnen über siebzig Häuser bis zwei Uhr morgens ihre Türen. Mit Ihrer Eintrittskarte können Sie alle teilnehmenden Museen bequem mit unseren eigens eingerichteten Sonderbuslinien im Zehn-Minuten-Takt erreichen.',
        evidenceQuote:
          'können Sie alle teilnehmenden Museen bequem mit unseren eigens eingerichteten Sonderbuslinien im Zehn-Minuten-Takt erreichen',
        explanationDe:
          'Spezielle Sonderbuslinien verbinden die Museen während der Museumsnacht.',
        explanationAr:
          'تتوفر خطوط حافلات خاصة تصل الزوار بسهولة إلى جميع المتاحف المشاركة، لذا العبارة صحيحة.',
      },
      {
        number: 59,
        statement:
          'Wegen Glätte ist die A5 zwischen Mannheim und Frankfurt in beide Richtungen voll gesperrt.',
        solution: false,
        announcement:
          'Aktuelle Verkehrsmeldung für Hessen: Auf der Autobahn A5 zwischen Mannheim und Frankfurt besteht wegen überfrierender Nässe erhöhte Rutschgefahr. Streufahrzeuge sind im Einsatz; es kommt zu zähfließendem Verkehr, eine Vollsperrung liegt aber in keiner Richtung vor.',
        evidenceQuote:
          'eine Vollsperrung liegt aber in keiner Richtung vor',
        explanationDe:
          'Die A5 ist nicht voll gesperrt, sondern trotz Glätte weiter befahrbar.',
        explanationAr:
          'لا يوجد إغلاق كامل للطريق في أي اتجاه رغم الانزلاق، لذلك العبارة خاطئة.',
      },
      {
        number: 60,
        statement:
          'Hotelreservierungen in Dresden sind ausschließlich telefonisch möglich.',
        solution: false,
        announcement:
          'Willkommen bei der Dresden Tourismus Information. Unsere Mitarbeiter beraten Sie gern telefonisch bei der Zimmersuche. Selbstverständlich können Sie alle Hotels und Pensionen in Dresden auch rund um die Uhr direkt online über unser Buchungsportal reservieren.',
        evidenceQuote:
          'können Sie alle Hotels und Pensionen in Dresden auch rund um die Uhr direkt online über unser Buchungsportal reservieren',
        explanationDe:
          'Hotelreservierungen sind nicht nur telefonisch, sondern auch online möglich.',
        explanationAr:
          'يمكن حجز الفنادق عبر الإنترنت على مدار الساعة وليس عبر الهاتف فقط، لذا العبارة خاطئة.',
      },
    ],
  },
  {
    topicNumber: 18,
    tocTitle: 'Delikatessen',
    subtitleAr: 'إعلانات ورسائل يومية 18 · المأكولات الشهية وقصر ميرابيل',
    items: [
      {
        number: 56,
        statement:
          'Bis 14 Uhr können Sie Delikatessen aus verschiedenen Ländern kaufen.',
        solution: false,
        announcement:
          'Herzlich willkommen auf dem internationalen Genussmarkt in der Markthalle! An über vierzig Ständen finden Sie heute Käse, Gewürze und feine Delikatessen aus aller Welt. Die Stände öffnen erst um 14 Uhr und bleiben bis 21 Uhr am Abend für Sie geöffnet.',
        evidenceQuote:
          'Die Stände öffnen erst um 14 Uhr und bleiben bis 21 Uhr am Abend für Sie geöffnet',
        explanationDe:
          'Der Verkauf beginnt erst ab 14 Uhr, nicht bis 14 Uhr.',
        explanationAr:
          'تفتح الأكشاك الساعة 14:00 وتستمر حتى 21:00 وليس حتى 14:00 فقط، لذا العبارة خاطئة.',
      },
      {
        number: 57,
        statement: 'Bis zum Start können Sie mit Ihrem Handy telefonieren.',
        solution: true,
        announcement:
          'Meine Damen und Herren, herzlich willkommen an Bord unseres Fluges nach Zürich. Solange wir noch am Flugsteig stehen und bis kurz vor dem Start dürfen Sie Ihr Mobiltelefon noch wie gewohnt zum Telefonieren nutzen. Sobald die Anschnallzeichen aufleuchten, bitten wir Sie, den Flugmodus einzuschalten.',
        evidenceQuote:
          'bis kurz vor dem Start dürfen Sie Ihr Mobiltelefon noch wie gewohnt zum Telefonieren nutzen',
        explanationDe:
          'Das Telefonieren mit dem Handy ist bis zum Start erlaubt.',
        explanationAr:
          'يُسمح بإجراء المكالمات بالهاتف حتى قبيل الإقلاع، لذلك العبارة صحيحة.',
      },
      {
        number: 58,
        statement: 'Vorführungen mit Tieren werden nicht geboten.',
        solution: true,
        announcement:
          'Veranstaltungshinweis zum Zirkus Solano: Erleben Sie bei uns moderne Artistik, faszinierende Lichteffekte und hochkarätige Akrobatik. Aus Gründen des Tierschutzes verzichten wir in unserem gesamten Programm bewusst komplett auf Vorführungen mit Tieren.',
        evidenceQuote:
          'verzichten wir in unserem gesamten Programm bewusst komplett auf Vorführungen mit Tieren',
        explanationDe:
          'Der Zirkus verzichtet vollständig auf Tierdarbietungen.',
        explanationAr:
          'يستغني السيرك بالكامل عن العروض التي تشمل الحيوانات، لذلك العبارة صحيحة.',
      },
      {
        number: 59,
        statement:
          'Am Wochenende können Sie Musik im Schloss Mirabell hören.',
        solution: true,
        announcement:
          'Kulturtipp für Salzburg: An diesem Samstag und Sonntag lädt der Marmorsaal im Schloss Mirabell wieder zu den beliebten Schlosskonzerten ein. Junge Kammermusiker spielen Werke von Wolfgang Amadeus Mozart und Franz Schubert.',
        evidenceQuote:
          'An diesem Samstag und Sonntag lädt der Marmorsaal im Schloss Mirabell wieder zu den beliebten Schlosskonzerten ein',
        explanationDe:
          'Am Wochenende finden im Schloss Mirabell Konzerte statt.',
        explanationAr:
          'تُقام حفلات موسيقية في قصر ميرابيل يومي السبت والأحد، لذلك العبارة صحيحة.',
      },
      {
        number: 60,
        statement:
          'Sie können Frau Dr. Schneider am Samstagabend anrufen.',
        solution: false,
        announcement:
          'Guten Tag, Sie haben die Tierarztpraxis von Frau Dr. Schneider erreicht. Unsere regulären Sprechzeiten sind Montag bis Freitag bis 18 Uhr sowie am Samstagvormittag von 9 bis 12 Uhr. Am Samstagnachmittag und Samstagabend bleibt die Praxis telefonisch nicht besetzt.',
        evidenceQuote:
          'Am Samstagnachmittag und Samstagabend bleibt die Praxis telefonisch nicht besetzt',
        explanationDe:
          'Am Samstagabend ist die Praxis nicht erreichbar, sondern nur am Samstagvormittag.',
        explanationAr:
          'لا ترد العيادة على الهاتف مساء السبت بل صباح السبت فقط، لذلك العبارة خاطئة.',
      },
    ],
  },
  {
    topicNumber: 19,
    tocTitle: 'Für ein Konzert (dem Bus gratis)',
    subtitleAr: 'إعلانات ورسائل يومية 19 · حفل موسيقي وحافلة مجانية',
    items: [
      {
        number: 56,
        statement:
          'Für ein Konzert morgen Abend kann man noch im Internet Karten kaufen.',
        solution: false,
        announcement:
          'Konzertmeldung aus der Stadthalle: Das große Sommerkonzert morgen Abend ist fast vollständig ausgebucht. Der Online-Kartenvorverkauf wurde heute Mittag bereits geschlossen; einige wenige Restkarten gibt es morgen ab 18 Uhr nur noch an der Abendkasse.',
        evidenceQuote:
          'Der Online-Kartenvorverkauf wurde heute Mittag bereits geschlossen',
        explanationDe:
          'Online gibt es keine Karten mehr, nur noch wenige Restkarten an der Abendkasse.',
        explanationAr:
          'أُغلق بيع التذاكر عبر الإنترنت، ولم تعد متاحة إلا في شباك المساء، لذا العبارة خاطئة.',
      },
      {
        number: 57,
        statement: 'Man kann mit dem Bus gratis zum Fest fahren.',
        solution: true,
        announcement:
          'Hinweis der Veranstalter zum Hafenfest: Bitte lassen Sie Ihr Auto stehen. Zwischen dem Hauptbahnhof und dem Festgelände verkehren alle fünfzehn Minuten Sonderbusse, die alle Besucher völlig kostenlos und ohne Fahrschein direkt zum Fest bringen.',
        evidenceQuote:
          'die alle Besucher völlig kostenlos und ohne Fahrschein direkt zum Fest bringen',
        explanationDe:
          'Die Sonderbusse fahren gratis direkt zum Festgelände.',
        explanationAr:
          'تنقل الحافلات الخاصة الزوار مجاناً بالكامل إلى موقع المهرجان، لذا العبارة صحيحة.',
      },
      {
        number: 58,
        statement:
          'Bei dem Filmfestival werden internationale Kinderfilme gezeigt.',
        solution: false,
        announcement:
          'Filmtipp der Woche: Ab Donnerstag startet im Programmkino Lichtblick das internationale Dokumentarfilmfestival. Im Mittelpunkt stehen gesellschaftskritische Beiträge für Erwachsene aus zwanzig Ländern; ein Kinderfilmprogramm ist in diesem Jahr leider nicht dabei.',
        evidenceQuote:
          'ein Kinderfilmprogramm ist in diesem Jahr leider nicht dabei',
        explanationDe:
          'Auf dem Festival laufen keine Kinderfilme, sondern Dokumentarfilme für Erwachsene.',
        explanationAr:
          'لا يتضمن المهرجان أفلام أطفال هذا العام بل أفلاماً وثائقية للكبار، لذا العبارة خاطئة.',
      },
      {
        number: 59,
        statement:
          'Das Busunternehmen Schneider kündigt neue Fernbusverbindungen an.',
        solution: true,
        announcement:
          'Meldung aus dem Reiseverkehr: Das regionale Busunternehmen Schneider erweitert ab dem kommenden Monat sein Streckennetz deutlich. Wie die Geschäftsführung heute mitteilte, werden vier neue tägliche Fernbusverbindungen nach Berlin, Hamburg, München und Prag eingeführt.',
        evidenceQuote:
          'werden vier neue tägliche Fernbusverbindungen nach Berlin, Hamburg, München und Prag eingeführt',
        explanationDe:
          'Das Busunternehmen Schneider startet tatsächlich neue Fernbusverbindungen.',
        explanationAr:
          'تعلن شركة الحافلات شنايدر عن أربعة خطوط مسافات طويلة جديدة، لذا العبارة صحيحة.',
      },
      {
        number: 60,
        statement:
          'Man kann sich für eine kostenlose Probestunde anmelden.',
        solution: false,
        announcement:
          'Willkommen bei der Musikschule Harmonie. Wenn Sie ein neues Instrument kennenlernen möchten, bieten wir Ihnen gern eine einzelne Schnupperstunde mit unseren Lehrkräften an. Für diese einmalige Probestunde berechnen wir eine kleine Unkostenpauschale von zehn Euro.',
        evidenceQuote:
          'Für diese einmalige Probestunde berechnen wir eine kleine Unkostenpauschale von zehn Euro',
        explanationDe:
          'Die Probestunde ist nicht kostenlos, sondern kostet zehn Euro.',
        explanationAr:
          'الحصة التجريبية ليست مجانية بل تبلغ رسومها 10 يورو، لذلك العبارة خاطئة.',
      },
    ],
  },
  {
    topicNumber: 20,
    tocTitle: 'Für ein Konzert (in der ganzen Stadt )',
    subtitleAr: 'إعلانات ورسائل يومية 20 · حفل موسيقي ومهرجان أفلام الأطفال',
    items: [
      {
        number: 56,
        statement:
          'Für ein Konzert morgen Abend kann man noch im Internet Karten kaufen.',
        solution: true,
        announcement:
          'Veranstaltungstipp für Musikfans: Für das morgige Abendkonzert in der Philharmonie sind überraschend noch Restplätze frei geworden. Interessierte können sich die verfügbaren Karten bis morgen Nachmittag um 16 Uhr ganz einfach über unseren Online-Shop im Internet sichern.',
        evidenceQuote:
          'können sich die verfügbaren Karten bis morgen Nachmittag um 16 Uhr ganz einfach über unseren Online-Shop im Internet sichern',
        explanationDe:
          'Für das Konzert morgen Abend sind weiterhin Tickets im Internet erhältlich.',
        explanationAr:
          'لا تزال التذاكر متوفرة عبر المتجر الإلكتروني لحفل مساء الغد، لذا العبارة صحيحة.',
      },
      {
        number: 57,
        statement: 'Heute ist das Busfahren in der ganzen Stadt umsonst.',
        solution: false,
        announcement:
          'Verkehrsinfo zum Aktionstag Mobilität: Heute fahren Besucher mit einem Veranstaltungsticket auf der zentralen Ringlinie 10 kostenlos. Auf allen übrigen Buslinien im Stadtgebiet gelten hingegen die regulären Fahrpreise des Verkehrsverbundes.',
        evidenceQuote:
          'Auf allen übrigen Buslinien im Stadtgebiet gelten hingegen die regulären Fahrpreise des Verkehrsverbundes',
        explanationDe:
          'Nur eine einzige Ringlinie ist mit Ticket frei, nicht das Busfahren in der ganzen Stadt.',
        explanationAr:
          'المجانية مقتصرة على خط واحد فقط بينما تخضع بقية الخطوط للتعرفة العادية، لذا العبارة خاطئة.',
      },
      {
        number: 58,
        statement:
          'Bei dem Filmfestival werden internationale Kinderfilme gezeigt.',
        solution: true,
        announcement:
          'Kinotipp für Familien: Am Wochenende eröffnet das beliebte Kinderfilmfestival in unserer Stadt. Drei Tage lang zeigt das Festival prämierte Kinderfilme aus Schweden, Frankreich, Japan und Kanada in deutscher Synchronfassung.',
        evidenceQuote:
          'zeigt das Festival prämierte Kinderfilme aus Schweden, Frankreich, Japan und Kanada',
        explanationDe:
          'Es werden tatsächlich internationale Kinderfilme aus verschiedenen Ländern gezeigt.',
        explanationAr:
          'يعرض المهرجان أفلام أطفال عالمية من عدة دول، لذلك العبارة صحيحة.',
      },
      {
        number: 59,
        statement:
          'Das Busunternehmen Schneider kündigt neue Fernbusverbindungen an.',
        solution: false,
        announcement:
          'Information des Busunternehmens Schneider: Wegen gestiegener Treibstoffkosten stellen wir unsere bisherigen Fernbuslinien zum Monatsende ein und konzentrieren uns künftig ausschließlich auf den regionalen Ausflugs- und Schülerverkehr. Neue Fernverbindungen sind nicht geplant.',
        evidenceQuote:
          'Neue Fernverbindungen sind nicht geplant',
        explanationDe:
          'Das Unternehmen streicht Fernbuslinien und plant keine neuen Verbindungen.',
        explanationAr:
          'لا تخطط الشركة لخطوط مسافات طويلة جديدة بل توقف الخطوط الحالية، لذا العبارة خاطئة.',
      },
      {
        number: 60,
        statement: 'Man kann eine kostenlose Probestunde vereinbaren.',
        solution: false,
        announcement:
          'Hallo, hier ist die Sprachschule LinguaPlus. Sie möchten vor der Kursbuchung einmal in den Unterricht hineinschnuppern? Gern organisieren wir für Sie eine Probestunde zum Kennenlernpreis von fünfzehn Euro, der bei einer späteren Anmeldung verrechnet wird.',
        evidenceQuote:
          'organisieren wir für Sie eine Probestunde zum Kennenlernpreis von fünfzehn Euro',
        explanationDe:
          'Die Probestunde kostet fünfzehn Euro und ist nicht kostenlos.',
        explanationAr:
          'الحصة التجريبية برسوم 15 يورو وليست مجانية، لذلك العبارة خاطئة.',
      },
    ],
  },
  {
    topicNumber: 21,
    tocTitle: 'In Raum C23',
    subtitleAr: 'إعلانات ورسائل يومية 21 · القاعة C23 والدعم البرمجي',
    items: [
      {
        number: 56,
        statement: 'In Raum C23 trägt ein bekannter Schriftsteller etwas vor.',
        solution: false,
        announcement:
          'Durchsage im Kulturzentrum: Wegen der hohen Besucherzahl mussten wir die Lesung des bekannten Schriftstellers Martin Walser kurzfristig verlegen. Die Lesung findet nicht wie gedruckt in Raum C23, sondern im großen Festsaal im Erdgeschoss statt; in Raum C23 läuft stattdessen ein Filmvortrag.',
        evidenceQuote:
          'Die Lesung findet nicht wie gedruckt in Raum C23, sondern im großen Festsaal im Erdgeschoss statt',
        explanationDe:
          'Der Schriftsteller liest im Festsaal, nicht in Raum C23.',
        explanationAr:
          'نُقلت قراءة الكاتب إلى القاعة الكبرى في الطابق الأرضي وليس في القاعة C23، لذا العبارة خاطئة.',
      },
      {
        number: 57,
        statement:
          'Wenn Ihre Software nicht funktioniert, erhalten Sie über das Internet Unterstützung.',
        solution: true,
        announcement:
          'Willkommen beim technischen Kundendienst von SoftHelp. Unsere Telefonleitungen sind derzeit überlastet. Sollte Ihre Software Probleme machen oder nicht richtig funktionieren, nutzen Sie bitte unseren Live-Chat und die Fernwartung auf unserer Website, dort helfen Ihnen unsere Techniker direkt weiter.',
        evidenceQuote:
          'nutzen Sie bitte unseren Live-Chat und die Fernwartung auf unserer Website, dort helfen Ihnen unsere Techniker direkt weiter',
        explanationDe:
          'Bei Softwareproblemen bekommt man Unterstützung über Live-Chat und Fernwartung im Internet.',
        explanationAr:
          'تتوفر المساعدة التقنية لمشكلات البرمجيات عبر الدردشة المباشرة والصيانة عن بُعد على الموقع، لذا العبارة صحيحة.',
      },
      {
        number: 58,
        statement:
          'In der Stadtbibliothek präsentiert heute eine Hochschule ihr Angebot vor allem für Berufstätige.',
        solution: false,
        announcement:
          'Veranstaltungshinweis der Stadtbibliothek: Heute Nachmittag stellt sich die Fachhochschule in unserem Lesesaal vor. Die Beratung richtet sich diesmal gezielt an Schülerinnen und Schüler der Oberstufe, die direkt nach dem Abitur ein Vollzeitstudium beginnen möchten; berufsbegleitende Programme werden erst im Herbst vorgestellt.',
        evidenceQuote:
          'Die Beratung richtet sich diesmal gezielt an Schülerinnen und Schüler der Oberstufe, die direkt nach dem Abitur ein Vollzeitstudium beginnen möchten',
        explanationDe:
          'Das Angebot richtet sich heute an Schüler, nicht vor allem an Berufstätige.',
        explanationAr:
          'العرض موجه اليوم لطلبة المرحلة الثانوية وليس للموظفين، لذا العبارة خاطئة.',
      },
      {
        number: 59,
        statement:
          'Im Internet finden Sie auch Angebote für spezielle Zielgruppen.',
        solution: false,
        announcement:
          'Guten Tag, hier ist die Volkshochschule Mitte. Auf unserer Internetseite finden Sie zurzeit nur die allgemeine Übersicht unserer Standardkurse. Unsere Spezialprogramme für Senioren, Kinder und Berufsrückkehrer sind derzeit leider nur in unserem gedruckten Programmheft aufgeführt.',
        evidenceQuote:
          'Unsere Spezialprogramme für Senioren, Kinder und Berufsrückkehrer sind derzeit leider nur in unserem gedruckten Programmheft aufgeführt',
        explanationDe:
          'Angebote für spezielle Zielgruppen stehen nur im gedruckten Heft, nicht im Internet.',
        explanationAr:
          'البرامج الخاصة بالفئات المستهدفة متوفرة في الكتيب المطبوع فقط وليست على الإنترنت، لذا العبارة خاطئة.',
      },
      {
        number: 60,
        statement:
          'Wenn man Dienstag oder Donnerstag jemanden persönlich sprechen möchte, braucht man einen Termin.',
        solution: false,
        announcement:
          'Sie haben das Servicebüro der Krankenkasse erreicht. Für persönliche Beratungsgespräche am Montag, Mittwoch und Freitag bitten wir um eine vorherige Terminvereinbarung. Jeden Dienstag und Donnerstag hingegen bieten wir offene Sprechstunden an, zu denen Sie ganz ohne Termin vorbeikommen können.',
        evidenceQuote:
          'Jeden Dienstag und Donnerstag hingegen bieten wir offene Sprechstunden an, zu denen Sie ganz ohne Termin vorbeikommen können',
        explanationDe:
          'Dienstags und donnerstags gibt es offene Sprechstunden ohne Termin.',
        explanationAr:
          'يوما الثلاثاء والخميس هما ساعات استقبال مفتوحة بدون موعد مسبق، لذا العبارة خاطئة.',
      },
    ],
  },
  {
    topicNumber: 22,
    tocTitle: 'Trainingsausfahrten',
    subtitleAr: 'إعلانات ورسائل يومية 22 · جولات الدراجات وسوق الزهور',
    items: [
      {
        number: 56,
        statement:
          'Trainingsausfahrten mit dem Rennvelo samstags empfehlen sich nur für besonders geübte Radfahrer.',
        solution: false,
        announcement:
          'Vereinsnachricht des Radsportclubs: Unsere samstäglichen Trainingsausfahrten mit dem Rennvelo starten wieder um neun Uhr am Stadion. Wir fahren in drei verschiedenen Leistungsgruppen, sodass ausdrücklich auch Einsteiger und weniger geübte Radfahrer herzlich willkommen sind.',
        evidenceQuote:
          'sodass ausdrücklich auch Einsteiger und weniger geübte Radfahrer herzlich willkommen sind',
        explanationDe:
          'Es gibt verschiedene Leistungsgruppen, daher sind die Ausfahrten nicht nur für besonders Geübte.',
        explanationAr:
          'توجد مجموعات بمستويات متعددة ترحب بالمبتدئين أيضاً وليس بالمحترفين فقط، لذا العبارة خاطئة.',
      },
      {
        number: 57,
        statement:
          'Auf dem Blumenmarkt in Groningen kann man auch Gartenzubehör kaufen.',
        solution: true,
        announcement:
          'Ausflugstipp für den Karfreitag: Der weltberühmte Blumenmarkt in Groningen verwandelt die Innenstadt in ein buntes Blütenmeer. Neben Millionen Schnittblumen, Zwiebeln und Stauden verkaufen zahlreiche Händler dort auch praktisches Gartenzubehör wie Scheren, Töpfe und Bewässerungssysteme.',
        evidenceQuote:
          'verkaufen zahlreiche Händler dort auch praktisches Gartenzubehör wie Scheren, Töpfe und Bewässerungssysteme',
        explanationDe:
          'Auf dem Blumenmarkt in Groningen wird tatsächlich auch Gartenzubehör angeboten.',
        explanationAr:
          'يبيع التجار في سوق الزهور بغرونينغن مستلزمات الحدائق أيضاً، لذلك العبارة صحيحة.',
      },
      {
        number: 58,
        statement:
          'In der Zooschule wird Unterricht nicht nur für Schüler, sondern auch für Rentner erteilt.',
        solution: false,
        announcement:
          'Information des Tierparks: Unsere Zooschule bietet ab dem neuen Halbjahr wieder spannende naturkundliche Führungen direkt bei den Gehegen an. Dieses Bildungsangebot richtet sich ausschließlich an Schulklassen und Kindergartengruppen; Kurse für Erwachsene oder Rentner stehen nicht auf dem Programm.',
        evidenceQuote:
          'Dieses Bildungsangebot richtet sich ausschließlich an Schulklassen und Kindergartengruppen; Kurse für Erwachsene oder Rentner stehen nicht auf dem Programm',
        explanationDe:
          'Die Zooschule richtet sich nur an Schüler und Kinder, nicht an Rentner.',
        explanationAr:
          'مدرسة حديقة الحيوان مخصصة لتلاميذ المدارس ورياض الأطفال فقط دون المتقاعدين، لذا العبارة خاطئة.',
      },
      {
        number: 59,
        statement:
          'Ein Markt wird Ende Juli für Kinder bis 16 Jahre in Stuttgart veranstaltet, wo sie ihre alten Bücher und Spielzeuge verkaufen können.',
        solution: true,
        announcement:
          'Freizeittipp für Stuttgart: Am letzten Juli-Wochenende lädt die Stadt wieder zum großen Kinderflohmarkt auf dem Schlossplatz ein. Kinder und Jugendliche bis einschließlich sechzehn Jahre dürfen dort ohne Standgebühr ihre gelesenen Bücher, Spiele und Spielzeuge verkaufen.',
        evidenceQuote:
          'Kinder und Jugendliche bis einschließlich sechzehn Jahre dürfen dort ohne Standgebühr ihre gelesenen Bücher, Spiele und Spielzeuge verkaufen',
        explanationDe:
          'Ende Juli findet in Stuttgart der Flohmarkt für Kinder bis 16 Jahre für Bücher und Spielzeug statt.',
        explanationAr:
          'يُقام سوق في شتوتغارت نهاية يوليو للأطفال حتى 16 عاماً لبيع كتبهم وألعابهم القديمة، لذا العبارة صحيحة.',
      },
      {
        number: 60,
        statement:
          'Auf der A94 zwischen München und Burghausen muss man langsam fahren, weil sich auf der Straße Gegenstände befinden.',
        solution: false,
        announcement:
          'Verkehrsfunk Bayern: Auf der Autobahn A94 zwischen München und Burghausen gibt es eine Baustellenengstelle wegen Erneuerung der Leitplanken. Bitte fahren Sie dort langsam, die Geschwindigkeit ist auf sechzig begrenzt. Die frühere Meldung über verlorene Ladung wurde inzwischen aufgehoben, die Fahrbahn ist frei von Gegenständen.',
        evidenceQuote:
          'Die frühere Meldung über verlorene Ladung wurde inzwischen aufgehoben, die Fahrbahn ist frei von Gegenständen',
        explanationDe:
          'Man muss wegen einer Baustelle langsam fahren, nicht wegen Gegenständen auf der Straße.',
        explanationAr:
          'القيادة البطيئة بسبب أعمال صيانة وليس بسبب وجود أشياء على الطريق، لذا العبارة خاطئة.',
      },
    ],
  },
  {
    topicNumber: 23,
    tocTitle: 'Das Geschäft',
    subtitleAr: 'إعلانات ورسائل يومية 23 · متجر التخصصات النمساوية والمهرجان',
    items: [
      {
        number: 56,
        statement:
          'Das Geschäft für österreichische Spezialitäten befindet sich in Check-in 2.',
        solution: true,
        announcement:
          'Durchsage am Flughafen: Sie suchen noch ein kulinarisches Mitbringsel aus den Alpen? Unser neu eröffnetes Fachgeschäft für österreichische Spezialitäten mit Sachertorte, Bergkäse und Kürbiskernöl finden Sie ab sofort direkt im Bereich Check-in 2 neben dem Informationsschalter.',
        evidenceQuote:
          'Unser neu eröffnetes Fachgeschäft für österreichische Spezialitäten mit Sachertorte, Bergkäse und Kürbiskernöl finden Sie ab sofort direkt im Bereich Check-in 2',
        explanationDe:
          'Das Spezialitätengeschäft liegt tatsächlich im Bereich Check-in 2.',
        explanationAr:
          'يقع متجر التخصصات النمساوية بالفعل في منطقة Check-in 2، لذلك العبارة صحيحة.',
      },
      {
        number: 57,
        statement:
          'Fortgeschrittene Schüler, Studenten, Profis und Lehrkräfte haben die Möglichkeit zu unterrichten.',
        solution: false,
        announcement:
          'Kulturhinweis zur Internationalen Sommerakademie für Musik: In zwei Wochen beginnen unsere Meisterkurse für Streicher und Bläser. Fortgeschrittene Schüler, Studenten, Profis und Lehrkräfte können sich noch als aktive Kursteilnehmer anmelden; unterrichtet werden die Klassen jedoch ausschließlich von international renommierten Professoren.',
        evidenceQuote:
          'unterrichtet werden die Klassen jedoch ausschließlich von international renommierten Professoren',
        explanationDe:
          'Die genannten Gruppen können teilnehmen, aber nicht selbst unterrichten.',
        explanationAr:
          'يمكن لتلك الفئات المشاركة كمتدربين فقط، أما التدريس فيقتصر على الأساتذة الدوليين، لذا العبارة خاطئة.',
      },
      {
        number: 58,
        statement:
          'Interessenten können auf der Messe nur Bestellungen aufgeben.',
        solution: false,
        announcement:
          'Messeinfo aus dem Ausstellungszentrum: Auf der diesjährigen Handwerks- und Wohnmesse können Besucher nicht nur Katalogware bestellen, sondern viele Dekorationsartikel, Küchenhelfer und Kleinmöbel direkt an den Ständen kaufen und sofort mit nach Hause nehmen.',
        evidenceQuote:
          'können Besucher nicht nur Katalogware bestellen, sondern viele Dekorationsartikel, Küchenhelfer und Kleinmöbel direkt an den Ständen kaufen und sofort mit nach Hause nehmen',
        explanationDe:
          'Man kann Artikel direkt vor Ort kaufen und mitnehmen, nicht nur bestellen.',
        explanationAr:
          'يمكن الشراء وأخذ البضائع مباشرة من المعرض وليس الاكتفاء بالطلب فقط، لذا العبارة خاطئة.',
      },
      {
        number: 59,
        statement:
          'Alle Studierenden müssen ab dem Wintersemester Studiengebühren bezahlen.',
        solution: false,
        announcement:
          'Hochschulnachricht aus dem Kultusministerium: Ab dem kommenden Wintersemester führt das Land eine Gebührenregelung für Langzeitstudierende ein, die ihre Regelstudienzeit um mehr als vier Semester überschreiten. Alle regulär Studierenden bleiben jedoch weiterhin vollständig von Studiengebühren befreit.',
        evidenceQuote:
          'Alle regulär Studierenden bleiben jedoch weiterhin vollständig von Studiengebühren befreit',
        explanationDe:
          'Nur Langzeitstudierende zahlen Gebühren, nicht alle Studierenden.',
        explanationAr:
          'الرسوم تشمل الطلبة المتأخرين لفترة طويلة فقط بينما يُعفى الطلبة النظاميون، لذا العبارة خاطئة.',
      },
      {
        number: 60,
        statement: 'Der Bürgermeister eröffnet das Fest.',
        solution: true,
        announcement:
          'Veranstaltungstipp für das Stadtfest am Freitag: Um 17 Uhr startet das bunte Programm auf der Hauptbühne vor dem Rathaus. Traditionell wird das Fest durch unseren Bürgermeister mit einer kurzen Begrüßungsrede und dem feierlichen Fassanstich offiziell eröffnet.',
        evidenceQuote:
          'Traditionell wird das Fest durch unseren Bürgermeister mit einer kurzen Begrüßungsrede und dem feierlichen Fassanstich offiziell eröffnet',
        explanationDe:
          'Der Bürgermeister eröffnet das Fest offiziell.',
        explanationAr:
          'يفتتح رئيس البلدية المهرجان رسمياً بكلمة ترحيبية، لذلك العبارة صحيحة.',
      },
    ],
  },
  {
    topicNumber: 24,
    tocTitle: 'Nach einer Großdemonstration',
    subtitleAr: 'إعلانات ورسائل يومية 24 · بعد المظاهرة ورحلة المشي',
    items: [
      {
        number: 56,
        statement:
          'Nach einer Großdemonstration liegen in Frankfurt Gegenstände auf den Straßen.',
        solution: false,
        announcement:
          'Polizeimeldung aus Frankfurt: Die große Demonstration durch die Innenstadt ist vor einer Stunde friedlich zu Ende gegangen. Die Stadtreinigung war sofort im Einsatz und hat sämtliche Straßen bereits komplett geräumt, sodass keinerlei Gegenstände oder Abfälle mehr auf den Fahrbahnen liegen.',
        evidenceQuote:
          'sodass keinerlei Gegenstände oder Abfälle mehr auf den Fahrbahnen liegen',
        explanationDe:
          'Die Straßen wurden schon komplett gereinigt; es liegen keine Gegenstände mehr dort.',
        explanationAr:
          'تم تنظيف الشوارع بالكامل ولم تبقَ أي أشياء على الطرقات، لذا العبارة خاطئة.',
      },
      {
        number: 57,
        statement:
          'Wer bei der Wanderung keinen Rucksack mitnehmen will, kann unterwegs etwas zu essen und zu trinken bekommen.',
        solution: true,
        announcement:
          'Ausflugstipp für Wanderfreunde: Am Sonntag führt unsere geführte Talwanderung zwölf Kilometer durch den Schwarzwald. Sie müssen keinen schweren Proviantrucksack mitschleppen, denn entlang der Strecke versorgen mehrere urige Hütten und Stände alle Wanderer mit warmen Speisen und kühlen Getränken.',
        evidenceQuote:
          'Sie müssen keinen schweren Proviantrucksack mitschleppen, denn entlang der Strecke versorgen mehrere urige Hütten und Stände alle Wanderer mit warmen Speisen und kühlen Getränken',
        explanationDe:
          'Unterwegs gibt es Hütten und Stände für Essen und Trinken, sodass kein eigener Proviant nötig ist.',
        explanationAr:
          'تتوفر أكشاك وأكواخ للطعام والشراب على طول الطريق لمن لا يريد حمل حقيبة ظهر، لذا العبارة صحيحة.',
      },
      {
        number: 58,
        statement:
          'Bei der Volkshochschule Tübingen kann man sich für alle Kurse problemlos per E-Mail anmelden.',
        solution: false,
        announcement:
          'Hinweis der Volkshochschule Tübingen: Das neue Herbstprogramm ist da. Für Vorträge und allgemeine Freizeitkurse nehmen wir Ihre Anmeldung gern per E-Mail entgegen. Für Sprachkurse mit Einstufungstest sowie Prüfungen ist jedoch eine persönliche Anmeldung vor Ort im Sekretariat zwingend erforderlich.',
        evidenceQuote:
          'Für Sprachkurse mit Einstufungstest sowie Prüfungen ist jedoch eine persönliche Anmeldung vor Ort im Sekretariat zwingend erforderlich',
        explanationDe:
          'Nicht für alle Kurse reicht eine E-Mail; für Sprachkurse und Prüfungen muss man persönlich kommen.',
        explanationAr:
          'لا يمكن التسجيل بالبريد الإلكتروني لجميع الدورات بل يتطلب بعضها الحضور الشخصي، لذا العبارة خاطئة.',
      },
      {
        number: 59,
        statement:
          'Im Klassikfunk kann man ab 20.15 Uhr CDs mit Musik von Verdi bestellen.',
        solution: false,
        announcement:
          'Programmtipp im Klassikfunk: Heute Abend ab 20 Uhr 15 widmen wir uns zwei Stunden lang den schönsten Opernarien von Giuseppe Verdi. Im Rahmen der Sendung stellen wir neue Einspielungen vor und verlosen drei CD-Boxen; ein direkter CD-Verkauf oder Bestellservice wird vom Sender aber nicht angeboten.',
        evidenceQuote:
          'ein direkter CD-Verkauf oder Bestellservice wird vom Sender aber nicht angeboten',
        explanationDe:
          'Man kann CDs gewinnen, aber nicht beim Sender bestellen.',
        explanationAr:
          'تُجرى مسابقة لربح الأقراص ولا توفر الإذاعة خدمة بيع أو طلب، لذا العبارة خاطئة.',
      },
      {
        number: 60,
        statement:
          'Kinder können während der Sommerferien im Römerkastell Saalburg übernachten.',
        solution: false,
        announcement:
          'Ferientipp für Familien im Taunus: Während der Sommerferien bietet das Römerkastell Saalburg wieder erlebnisreiche Tagesprogramme, bei denen Kinder wie echte Römer Brot backen und Spiele basteln können. Die Programme enden jeweils um 16 Uhr; Übernachtungen auf dem Museumsgelände sind aus Denkmalschutzgründen nicht möglich.',
        evidenceQuote:
          'Übernachtungen auf dem Museumsgelände sind aus Denkmalschutzgründen nicht möglich',
        explanationDe:
          'Es gibt nur Tagesprogramme; Übernachtungen im Kastell sind nicht erlaubt.',
        explanationAr:
          'البرامج نهارية فقط والمبيت غير مسموح في الموقع لأسباب حماية الآثار، لذا العبارة خاطئة.',
      },
    ],
  },
  {
    topicNumber: 25,
    tocTitle: 'Das Fest · Fahrkarte',
    subtitleAr: 'إعلانات ورسائل يومية 25 · المهرجان وتذكرة القطار',
    items: [
      {
        number: 56,
        statement: 'Heute kann man vormittags das Fest besuchen.',
        solution: true,
        announcement:
          'Guten Morgen liebe Hörer! Das große Bürgerfest im Stadtpark hat heute bereits um zehn Uhr am Vormittag seine Tore geöffnet. Schon jetzt warten ein Kunsthandwerkermarkt, Musikgruppen und das Familienfrühstück auf die ersten Gäste.',
        evidenceQuote:
          'hat heute bereits um zehn Uhr am Vormittag seine Tore geöffnet',
        explanationDe:
          'Das Fest ist schon ab 10 Uhr vormittags geöffnet.',
        explanationAr:
          'المهرجان مفتوح بالفعل منذ الساعة العاشرة صباحاً، لذلك العبارة صحيحة.',
      },
      {
        number: 57,
        statement: 'Der Verkauf beginnt um 9 Uhr morgens.',
        solution: false,
        announcement:
          'Durchsage für Besucher des Flohmarkts auf dem Messegelände: Die Händler dürfen ihre Stände bereits ab 8 Uhr aufbauen. Die Eingangstore für das Publikum und der offizielle Verkauf öffnen jedoch erst pünktlich um 10 Uhr.',
        evidenceQuote:
          'der offizielle Verkauf öffnen jedoch erst pünktlich um 10 Uhr',
        explanationDe:
          'Der Verkauf startet nicht um 9 Uhr, sondern erst um 10 Uhr.',
        explanationAr:
          'يبدأ البيع الرسمي الساعة 10:00 وليس 9:00 صباحاً، لذلك العبارة خاطئة.',
      },
      {
        number: 58,
        statement: 'Eintrittskarten für Jugendliche kosten 13,50 €.',
        solution: true,
        announcement:
          'Willkommen am Informationsband des Freizeitparks Sonnenland. Eine Tageskarte für Erwachsene kostet 24 Euro. Für Jugendliche zwischen dreizehn und siebzehn Jahren beträgt der ermäßigte Eintrittspreis genau 13 Euro 50.',
        evidenceQuote:
          'Für Jugendliche zwischen dreizehn und siebzehn Jahren beträgt der ermäßigte Eintrittspreis genau 13 Euro 50',
        explanationDe:
          'Jugendliche zahlen tatsächlich genau 13,50 Euro Eintritt.',
        explanationAr:
          'تبلغ تذكرة الدخول المخفضة للشباب 13.50 يورو بالضبط، لذا العبارة صحيحة.',
      },
      {
        number: 59,
        statement: 'Die Fahrkarte ist in bestimmten Zügen gültig.',
        solution: false,
        announcement:
          'Reisehinweis der Bahn zum neuen Flex-Sommerpass: Mit dieser Fahrkarte sind Sie nicht an eine einzelne Verbindung gebunden, sondern sie gilt deutschlandweit ohne Einschränkung in allen Nah- und Fernverkehrszügen, vom Regionalexpress bis zum ICE.',
        evidenceQuote:
          'sie gilt deutschlandweit ohne Einschränkung in allen Nah- und Fernverkehrszügen, vom Regionalexpress bis zum ICE',
        explanationDe:
          'Die Fahrkarte gilt in allen Zügen ohne Einschränkung, nicht nur in bestimmten.',
        explanationAr:
          'التذكرة صالحة في جميع القطارات بلا استثناء وليس في قطارات محددة فقط، لذا العبارة خاطئة.',
      },
      {
        number: 60,
        statement: 'Am Sonntag können Kinder ein Theaterstück anschauen.',
        solution: false,
        announcement:
          'Kulturtipp für Familien: Das geplante Puppentheaterstück für Kinder am kommenden Sonntag im Bürgerhaus muss leider wegen Erkrankung der Schauspieler entfallen. Stattdessen findet am Nachmittag eine Bastelwerkstatt statt.',
        evidenceQuote:
          'Das geplante Puppentheaterstück für Kinder am kommenden Sonntag im Bürgerhaus muss leider wegen Erkrankung der Schauspieler entfallen',
        explanationDe:
          'Das Kindertheaterstück am Sonntag fällt krankheitsbedingt aus.',
        explanationAr:
          'أُلغيت مسرحية الأطفال يوم الأحد بسبب مرض الممثلين، لذا العبارة خاطئة.',
      },
    ],
  },
  {
    topicNumber: 26,
    tocTitle: 'Das Fest · Fahrkarte',
    subtitleAr: 'إعلانات ورسائل يومية 26 · المهرجان ومسرح الأطفال (نسخة 2)',
    items: [
      {
        number: 56,
        statement: 'Heute kann man vormittags das Fest besuchen.',
        solution: true,
        announcement:
          'Liebe Gäste unserer Stadt, das traditionelle Frühlingsfest beginnt heute schon am Vormittag um 10 Uhr 30 mit einem Platzkonzert auf dem Marktplatz und läuft bis spät in den Abend.',
        evidenceQuote:
          'beginnt heute schon am Vormittag um 10 Uhr 30 mit einem Platzkonzert',
        explanationDe:
          'Man kann das Fest heute bereits ab 10:30 Uhr vormittags besuchen.',
        explanationAr:
          'يبدأ المهرجان صباح اليوم الساعة 10:30، لذلك العبارة صحيحة.',
      },
      {
        number: 57,
        statement: 'Das Fest auf der Wiese beginnt um 8 Uhr.',
        solution: false,
        announcement:
          'Hinweis zum Familienfest auf der großen Parkwiese: Ab 8 Uhr morgens fahren bereits die Lieferwagen zum Aufbau auf das Gelände. Für Besucherinnen und Besucher beginnt das Festprogramm allerdings erst um 11 Uhr.',
        evidenceQuote:
          'Für Besucherinnen und Besucher beginnt das Festprogramm allerdings erst um 11 Uhr',
        explanationDe:
          'Um 8 Uhr beginnt nur der Aufbau; das Fest selbst startet erst um 11 Uhr.',
        explanationAr:
          'يبدأ التجهيز الساعة 8:00 بينما يبدأ برنامج المهرجان للزوار الساعة 11:00 فقط، لذا العبارة خاطئة.',
      },
      {
        number: 58,
        statement: 'Eintrittskarten für Jugendliche kosten 13,50 €.',
        solution: true,
        announcement:
          'Information der Ausstellungshalle: Der reguläre Eintritt für Erwachsene liegt bei 19 Euro. Jugendliche bis achtzehn Jahre erhalten bei Vorlage ihres Ausweises die Eintrittskarte zum Sonderpreis von 13 Euro 50.',
        evidenceQuote:
          'erhalten bei Vorlage ihres Ausweises die Eintrittskarte zum Sonderpreis von 13 Euro 50',
        explanationDe:
          'Der Eintrittspreis für Jugendliche beträgt 13,50 Euro.',
        explanationAr:
          'سعر التذكرة للشباب هو 13.50 يورو بالفعل، لذلك العبارة صحيحة.',
      },
      {
        number: 59,
        statement: 'Die Fahrkarte ist in bestimmten Zügen gültig.',
        solution: false,
        announcement:
          'Informationen zu Ihrem Wochenend-Aktionsticket: Diese Fahrkarte ist ohne jede Zugbindung in sämtlichen Zügen der Bahn gültig, egal ob Sie Nahverkehrszüge, Intercity oder ICE nutzen möchten.',
        evidenceQuote:
          'ist ohne jede Zugbindung in sämtlichen Zügen der Bahn gültig',
        explanationDe:
          'Es gibt keine Beschränkung auf bestimmte Züge; das Ticket gilt in allen Zügen.',
        explanationAr:
          'التذكرة صالحة لجميع القطارات دون تقييد بقطارات معينة، لذا العبارة خاطئة.',
      },
      {
        number: 60,
        statement: 'Am Sonntag können Kinder ein Theaterstück anschauen.',
        solution: true,
        announcement:
          'Wochenendtipp für junge Zuschauer: Am Sonntag um 15 Uhr öffnet das kleine Stadttheater seine Türen für Kinder ab fünf Jahren. Aufgeführt wird das beliebte Märchen-Theaterstück Der gestiefelte Kater.',
        evidenceQuote:
          'Am Sonntag um 15 Uhr öffnet das kleine Stadttheater seine Türen für Kinder ab fünf Jahren. Aufgeführt wird das beliebte Märchen-Theaterstück',
        explanationDe:
          'Am Sonntagnachmittag wird tatsächlich ein Theaterstück für Kinder aufgeführt.',
        explanationAr:
          'تُعرض مسرحية مخصصة للأطفال عصر يوم الأحد، لذلك العبارة صحيحة.',
      },
    ],
  },
  {
    topicNumber: 27,
    tocTitle: 'Radio Konzert',
    subtitleAr: 'إعلانات ورسائل يومية 27 · إذاعة الكلاسيك وحفل فرانكفورت',
    items: [
      {
        number: 56,
        statement:
          'Beim Klassik-Radio kann man Karten für ein Konzert in Frankfurt gewinnen.',
        solution: true,
        announcement:
          'Und jetzt unser Gewinnspiel bei Klassik-Radio! Beantworten Sie einfach unsere heutige Musikfrage auf unserer Homepage und mit etwas Glück gewinnen Sie zwei Ehrenkarten für das große Galakonzert nächste Woche in der Alten Oper in Frankfurt.',
        evidenceQuote:
          'gewinnen Sie zwei Ehrenkarten für das große Galakonzert nächste Woche in der Alten Oper in Frankfurt',
        explanationDe:
          'Klassik-Radio verlost tatsächlich Konzertkarten für Frankfurt.',
        explanationAr:
          'يمكن الفوز بتذكرتين لحفل موسيقي في فرانكفورت عبر مسابقة إذاعة الكلاسيك، لذا العبارة صحيحة.',
      },
      {
        number: 57,
        statement:
          'Für den Engelberg-Lauf in Miltenberg ist eine frühzeitige Anmeldung erforderlich.',
        solution: false,
        announcement:
          'Sporttipp vom Untermain: Am Sonntag fällt wieder der Startschuss für den beliebten Engelberg-Lauf in Miltenberg. Sie müssen sich nicht Wochen im Voraus festlegen: Auch kurzentschlossene Läuferinnen und Läufer können sich noch bis eine halbe Stunde vor dem Start direkt am Sportplatz anmelden.',
        evidenceQuote:
          'Auch kurzentschlossene Läuferinnen und Läufer können sich noch bis eine halbe Stunde vor dem Start direkt am Sportplatz anmelden',
        explanationDe:
          'Eine frühzeitige Anmeldung ist nicht nötig; man kann sich noch kurz vor dem Start anmelden.',
        explanationAr:
          'لا يلزم التسجيل المبكر إذ يمكن التسجيل حتى قبل نصف ساعة من الانطلاق، لذا العبارة خاطئة.',
      },
      {
        number: 58,
        statement:
          'Der Radiosender Bayern 1 informiert auf seiner Website über das Sommernachtsfest.',
        solution: true,
        announcement:
          'Veranstaltungshinweis von Bayern 1: Am kommenden Samstag feiern wir wieder das große Sommernachtsfest im Park. Alle wichtigen Infos zu den auftretenden Bands, Anfahrtswegen und dem genauen Zeitplan haben wir für Sie übersichtlich auf unserer Bayern-1-Website zusammengestellt.',
        evidenceQuote:
          'haben wir für Sie übersichtlich auf unserer Bayern-1-Website zusammengestellt',
        explanationDe:
          'Alle Informationen zum Sommernachtsfest stehen auf der Website von Bayern 1.',
        explanationAr:
          'تنشر إذاعة بايرن 1 جميع المعلومات حول مهرجان ليلة الصيف على موقعها الإلكتروني، لذا العبارة صحيحة.',
      },
      {
        number: 59,
        statement:
          'Auf der A3 hat es in der Nähe von Erlangen einen Unfall gegeben.',
        solution: false,
        announcement:
          'Hier der aktuelle Verkehrsservice für Franken: Auf der A3 zwischen Erlangen und Nürnberg stockt der Verkehr auf rund vier Kilometern Länge. Grund dafür ist kein Unfall, sondern eine Tagesbaustelle zur Reparatur der Fahrbahndecke.',
        evidenceQuote:
          'Grund dafür ist kein Unfall, sondern eine Tagesbaustelle zur Reparatur der Fahrbahndecke',
        explanationDe:
          'Die Ursache für den Stau bei Erlangen ist eine Baustelle, kein Unfall.',
        explanationAr:
          'سبب الازدحام قرب إرلانغن هو ورشة صيانة وليس حادثاً مرورياً، لذا العبارة خاطئة.',
      },
      {
        number: 60,
        statement:
          'Funk-Mobil bietet Dienstleistungen für Autofahrer an.',
        solution: false,
        announcement:
          'Willkommen bei Funk-Mobil, Ihrem Spezialisten für moderne Smartphones und mobile Internettarife. Wir beraten Sie zu Handys, Tablets und Datenvolumen für unterwegs; Pannenhilfe oder Dienstleistungen rund ums Auto gehören dagegen nicht zu unserem Angebot.',
        evidenceQuote:
          'Pannenhilfe oder Dienstleistungen rund ums Auto gehören dagegen nicht zu unserem Angebot',
        explanationDe:
          'Funk-Mobil ist ein Mobilfunkanbieter und bietet keine Dienste für Autofahrer an.',
        explanationAr:
          'تختص الشركة بالهواتف والإنترنت ولا تقدم خدمات لسائقي السيارات، لذا العبارة خاطئة.',
      },
    ],
  },
  {
    topicNumber: 28,
    tocTitle: 'Sie Hören Den Anrufbeantworter-Buchhandlung',
    subtitleAr: 'إعلانات ورسائل يومية 28 · الرد الآلي للمكتبة والفنانون الدوليون',
    items: [
      {
        number: 56,
        statement: 'Sie hören den Anrufbeantworter einer Buchhandlung.',
        solution: true,
        announcement:
          'Guten Tag, hier spricht der automatische Anrufbeantworter der Buchhandlung Seitenweise am Marktplatz. Leider rufen Sie außerhalb unserer Öffnungszeiten an. Gern können Sie uns Ihre Buchbestellung nach dem Piepton auf Band sprechen; wir legen die Bücher morgen ab neun Uhr für Sie bereit.',
        evidenceQuote:
          'hier spricht der automatische Anrufbeantworter der Buchhandlung Seitenweise am Marktplatz',
        explanationDe:
          'Die Ansage stammt eindeutig vom Anrufbeantworter einer Buchhandlung.',
        explanationAr:
          'الرسالة صادرة بالفعل عن جهاز الرد الآلي لإحدى المكتبات لبيع الكتب، لذا العبارة صحيحة.',
      },
      {
        number: 57,
        statement:
          'Beim Jubiläumsfest im Schloss kann man selbst Musik machen.',
        solution: false,
        announcement:
          'Kulturmeldung zum Schlossjubiläum: Am Samstagabend laden wir zu einem festlichen Open-Air-Konzert im Schlosshof ein. Auf der Bühne treten ausschließlich professionelle Orchester und geladene Solisten auf; offene Mitmach-Sessions für Besucher sind bei diesem Festabend nicht vorgesehen.',
        evidenceQuote:
          'offene Mitmach-Sessions für Besucher sind bei diesem Festabend nicht vorgesehen',
        explanationDe:
          'Es spielen nur Profis; Besucher können beim Fest nicht selbst Musik machen.',
        explanationAr:
          'يعزف المحترفون فقط ولا تتوفر فقرات لعزف الزوار بأنفسهم، لذا العبارة خاطئة.',
      },
      {
        number: 58,
        statement:
          'Wer gerne und lange tanzt, sollte in Kulmbach vorbeischauen.',
        solution: false,
        announcement:
          'Veranstaltungstipp für Kulmbach: Am Wochenende findet in der Kulmbacher Altstadt das ruhige Literatur- und Lesefestival statt. In den historischen Innenhöfen stehen Autorenlesungen und Gesprächsrunden im Mittelpunkt; Tanzveranstaltungen oder Nachtpartys gibt es in diesem Rahmen nicht.',
        evidenceQuote:
          'Tanzveranstaltungen oder Nachtpartys gibt es in diesem Rahmen nicht',
        explanationDe:
          'In Kulmbach gibt es ein ruhiges Literaturfest und keine Tanzveranstaltungen.',
        explanationAr:
          'تقام في كولمباخ فعالية قراءة وأدب هادئة دون حفلات رقص، لذا العبارة خاطئة.',
      },
      {
        number: 59,
        statement:
          'Sie können sich für alle Kurse auch über das Internet registrieren.',
        solution: false,
        announcement:
          'Willkommen bei der Bildungsakademie Süd. Viele unserer Seminare können Sie bequem online buchen. Bitte beachten Sie aber, dass die Anmeldung für unsere Koch- und Werkstattkurse wegen der Sicherheitsbelehrung nicht im Internet möglich ist, sondern nur persönlich im Büro erfolgt.',
        evidenceQuote:
          'dass die Anmeldung für unsere Koch- und Werkstattkurse wegen der Sicherheitsbelehrung nicht im Internet möglich ist',
        explanationDe:
          'Für bestimmte Kurse ist keine Online-Registrierung möglich, also nicht für alle.',
        explanationAr:
          'بعض الدورات لا يمكن التسجيل فيها عبر الإنترنت بل شخصياً فقط، لذا العبارة خاطئة.',
      },
      {
        number: 60,
        statement:
          'Internationale Künstler treten an verschiedenen Plätzen in Esens auf.',
        solution: true,
        announcement:
          'Ferientipp an der Nordseeküste: Beim großen Straßenkunstfestival in Esens zeigen an diesem Wochenende Künstler aus zwölf Ländern ihr Können. Jongleure, Musiker und Akrobaten treten zeitgleich auf dem Marktplatz, vor der Kirche und in der Fußgängerzone auf.',
        evidenceQuote:
          'Künstler aus zwölf Ländern ihr Können. Jongleure, Musiker und Akrobaten treten zeitgleich auf dem Marktplatz, vor der Kirche und in der Fußgängerzone auf',
        explanationDe:
          'Internationale Künstler treten an mehreren verschiedenen Plätzen in Esens auf.',
        explanationAr:
          'يقدم فنانون دوليون عروضهم في عدة ساحات مختلفة في إيزنس، لذا العبارة صحيحة.',
      },
    ],
  },
];

export const B2_TELC_SPEZIAL2_HOEREN_TEIL3_PART2: B2TelcSpezial2HoerenTopic[] =
  SEEDS_PART2.map(buildHoerenTeil3Topic);
