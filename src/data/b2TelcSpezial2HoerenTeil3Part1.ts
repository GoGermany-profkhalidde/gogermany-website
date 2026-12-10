import type { B2TelcSpezial2HoerenTopic } from '../types/b2TelcSpezial2Hoeren';
import {
  buildHoerenTeil3Topic,
  type HoerenTeil3TopicSeed,
} from './b2TelcSpezial2HoerenHelpers';

const SEEDS_PART1: HoerenTeil3TopicSeed[] = [
  {
    topicNumber: 1,
    tocTitle: 'Telefon',
    subtitleAr: 'إعلانات ورسائل يومية 01 · الهاتف ومهرجانات الموسيقى',
    items: [
      {
        number: 56,
        statement:
          'Bei der Deutschen Telefon KG bekommen Sie nur Auskunft zu Telefonapparaten dieses Unternehmens.',
        solution: true,
        announcement:
          'Guten Tag, Sie sind verbunden mit dem Kundenservice der Deutschen Telefon KG. Bitte beachten Sie, dass wir über diese Hotline ausschließlich Auskünfte und technischen Support zu Telefonapparaten unseres eigenen Hauses erteilen können. Für Geräte anderer Hersteller wenden Sie sich bitte direkt an den jeweiligen Fachhändler.',
        evidenceQuote:
          'dass wir über diese Hotline ausschließlich Auskünfte und technischen Support zu Telefonapparaten unseres eigenen Hauses erteilen können',
        explanationDe:
          'Die Ansage bestätigt, dass Auskünfte ausschließlich zu Telefonapparaten der Deutschen Telefon KG gegeben werden.',
        explanationAr:
          'تؤكد الرسالة الصوتية أن الاستعلامات تُقدَّم حصرياً لأجهزة الهاتف التابعة لهذه الشركة نفسها.',
      },
      {
        number: 57,
        statement:
          'Im Rahmen des „BR3 Aquarena Weekends“ in Starnberg können Sie jeden Abend ein Feuerwerk betrachten.',
        solution: false,
        announcement:
          'Veranstaltungstipp für das Wochenende: Beim BR3 Aquarena Weekend am Starnberger See erwartet Sie von Freitag bis Sonntag ein buntes Bühnenprogramm direkt am Wasser. Als besonderer Höhepunkt steigt am Samstagabend um 22 Uhr ein großes Höhenfeuerwerk über dem See; am Freitag und Sonntag schließen die Konzerte ohne Feuerwerk.',
        evidenceQuote:
          'steigt am Samstagabend um 22 Uhr ein großes Höhenfeuerwerk über dem See; am Freitag und Sonntag schließen die Konzerte ohne Feuerwerk',
        explanationDe:
          'Das Feuerwerk findet nur am Samstagabend statt, nicht jeden Abend.',
        explanationAr:
          'العرض الناري يقام مساء السبت فقط وليس في كل مساء، لذلك العبارة خاطئة.',
      },
      {
        number: 58,
        statement:
          'Die Trierer Domorganisten spielen am 6. Juli in Michelstadt.',
        solution: false,
        announcement:
          'Kulturhinweis für Musikfreunde: Die bekannte Konzertreihe der Trierer Domorganisten macht in diesem Sommer Station in Südhessen. Das Gastkonzert in der Stadtkirche Michelstadt wurde jedoch kurzfristig vom 6. Juli auf den 16. Juli um 19 Uhr verlegt. Bereits gekaufte Eintrittskarten behalten ihre Gültigkeit.',
        evidenceQuote:
          'wurde jedoch kurzfristig vom 6. Juli auf den 16. Juli um 19 Uhr verlegt',
        explanationDe:
          'Das Konzert findet nicht am 6. Juli, sondern erst am 16. Juli statt.',
        explanationAr:
          'تم تأجيل الحفل الموسيقي من 6 يوليو إلى 16 يوليو، لذا العبارة خاطئة.',
      },
      {
        number: 59,
        statement:
          'Während des Musikfestivals „Sound of Frankfurt“ ist die Benutzung der U- und S-Bahnen gebührenfrei.',
        solution: false,
        announcement:
          'Ein Hinweis der Verkehrsbetriebe zum Musikfestival Sound of Frankfurt: Da in der Innenstadt kaum Parkplätze frei sind, empfehlen wir die Anreise mit U- und S-Bahnen. Für Festivalbesucher gibt es an allen Automaten ein günstiges Sonderticket für vier Euro, eine kostenlose Nutzung ohne Fahrschein ist jedoch nicht vorgesehen.',
        evidenceQuote:
          'eine kostenlose Nutzung ohne Fahrschein ist jedoch nicht vorgesehen',
        explanationDe:
          'Die Benutzung von U- und S-Bahnen ist nicht gebührenfrei, man benötigt ein Sonderticket.',
        explanationAr:
          'استخدام المترو والقطارات ليس مجانياً بل يتطلب تذكرة خاصة مخفّضة، لذلك العبارة خاطئة.',
      },
      {
        number: 60,
        statement:
          'Sie haben eine ungültige Servicerufnummer gewählt und werden daher automatisch weiterverbunden.',
        solution: false,
        announcement:
          'Achtung, wichtiger Hinweis: Die von Ihnen gewählte Servicerufnummer ist seit dem 1. Mai nicht mehr gültig. Eine automatische Weiterleitung ist leider nicht möglich. Bitte legen Sie auf und wählen Sie unsere neue zentrale Rufnummer 0800 44 22 10.',
        evidenceQuote:
          'Eine automatische Weiterleitung ist leider nicht möglich',
        explanationDe:
          'Man wird nicht automatisch weiterverbunden, sondern muss die neue Nummer selbst wählen.',
        explanationAr:
          'لا يوجد تحويل تلقائي للمكالمة بل يجب الاتصال بالرقم الجديد يدوياً، لذا العبارة خاطئة.',
      },
    ],
  },
  {
    topicNumber: 2,
    tocTitle: 'Musikfestivals',
    subtitleAr: 'إعلانات ورسائل يومية 02 · مهرجانات الموسيقى وحركة السير',
    items: [
      {
        number: 56,
        statement:
          'Während des Musikfestivals „Sound of Frankfurt“ gibt es verbilligte Fahrkarten für alle öffentlichen Verkehrsmittel.',
        solution: true,
        announcement:
          'Liebe Hörerinnen und Hörer, am kommenden Wochenende lockt das Musikfestival Sound of Frankfurt wieder zehntausende Besucher in die Mainmetropole. Der Rhein-Main-Verkehrsverbund bietet für die gesamte Dauer des Festivals verbilligte Sondertickets an, die in allen Bussen, Straßenbahnen sowie U- und S-Bahnen gelten.',
        evidenceQuote:
          'bietet für die gesamte Dauer des Festivals verbilligte Sondertickets an, die in allen Bussen, Straßenbahnen sowie U- und S-Bahnen gelten',
        explanationDe:
          'Es werden tatsächlich vergünstigte Fahrkarten für alle öffentlichen Verkehrsmittel angeboten.',
        explanationAr:
          'تتوفر بالفعل تذاكر مخفضة صالحة لجميع وسائل النقل العام طوال فترة المهرجان.',
      },
      {
        number: 57,
        statement:
          'Sie gehen am 3. Juli ins Konzert, weil Sie die beiden Leipziger Klaviervirtuosen hören möchten.',
        solution: false,
        announcement:
          'Hier eine wichtige Programmänderung der Konzertdirektion: Das für den 3. Juli geplante Klavierkonzert mit dem Leipziger Klavierduo muss wegen einer Handverletzung eines Pianisten umgestellt werden. An diesem Abend tritt stattdessen ein Streichquartett aus Wien auf; die Leipziger Virtuosen holen ihren Auftritt erst im Herbst nach.',
        evidenceQuote:
          'An diesem Abend tritt stattdessen ein Streichquartett aus Wien auf; die Leipziger Virtuosen holen ihren Auftritt erst im Herbst nach',
        explanationDe:
          'Am 3. Juli spielen die beiden Leipziger Klaviervirtuosen nicht, sodass sich der Besuch für sie nicht lohnt.',
        explanationAr:
          'لن يعزف عازفا البيانو من لايبزيغ يوم 3 يوليو بل فرقة وترية بديلة، لذلك العبارة خاطئة.',
      },
      {
        number: 58,
        statement:
          'Am Wochenende können Sie sich in Naumburg über die Bekämpfung von Krankheiten bei Apfelbäumen informieren.',
        solution: true,
        announcement:
          'Gartentipp für die Region: Am Samstag und Sonntag laden die Obstbaufreunde Naumburg zum großen Apfeltag auf das Gelände der alten Gärtnerei ein. Neben der Verkostung alter Sorten informieren Fachleute an mehreren Ständen praxisnah über die Vorbeugung und Bekämpfung von Krankheiten bei Apfelbäumen.',
        evidenceQuote:
          'informieren Fachleute an mehreren Ständen praxisnah über die Vorbeugung und Bekämpfung von Krankheiten bei Apfelbäumen',
        explanationDe:
          'Am Wochenende gibt es in Naumburg gezielte Informationen zur Bekämpfung von Apfelbaumkrankheiten.',
        explanationAr:
          'يقدّم الخبراء في ناومبورغ نهاية الأسبوع معلومات عملية حول مكافحة أمراض أشجار التفاح.',
      },
      {
        number: 59,
        statement: 'Im Handwerksmuseum werden Kleidungsstücke ausgestellt.',
        solution: false,
        announcement:
          'Ein Ausflugstipp für Familien: Das regionale Handwerksmuseum eröffnet heute seine neue Sonderausstellung unter dem Titel Holz und Eisen. Zu sehen sind über 200 historische Werkzeuge von Tischlern, Schmieden und Schuhmachern. Textilien oder historische Trachten sind in dieser Schau diesmal nicht vertreten.',
        evidenceQuote:
          'Textilien oder historische Trachten sind in dieser Schau diesmal nicht vertreten',
        explanationDe:
          'Im Handwerksmuseum werden Werkzeuge gezeigt, keine Kleidungsstücke.',
        explanationAr:
          'يعرض المتحف أدوات حرفية تاريخية ولا تُعرض فيه ملابس، لذلك العبارة خاطئة.',
      },
      {
        number: 60,
        statement:
          'Die Autobahn A5 ist zwischen Baden-Baden und Rastatt in beiden Richtungen gesperrt.',
        solution: false,
        announcement:
          'Aktuelle Verkehrsmeldung für die Autobahn A5: Zwischen Baden-Baden und Rastatt ist die Fahrbahn in Richtung Karlsruhe nach einem Lkw-Unfall derzeit komplett gesperrt. In der Gegenrichtung nach Basel läuft der Verkehr hingegen ohne Behinderungen weiter.',
        evidenceQuote:
          'In der Gegenrichtung nach Basel läuft der Verkehr hingegen ohne Behinderungen weiter',
        explanationDe:
          'Die A5 ist nur in Richtung Karlsruhe gesperrt, nicht in beiden Richtungen.',
        explanationAr:
          'الطريق السريع A5 مغلق في اتجاه واحد فقط نحو كارلسروه وليس في الاتجاهين.',
      },
    ],
  },
  {
    topicNumber: 3,
    tocTitle: 'Musikfestivals',
    subtitleAr: 'إعلانات ورسائل يومية 03 · تأجير السيارات والمهرجانات',
    items: [
      {
        number: 56,
        statement:
          'Geschäftsreisende werden gebeten, Mietwagen unter der Nummer 3223 zu buchen.',
        solution: true,
        announcement:
          'Willkommen bei EuroDrive Autovermietung. Für private Buchungen und Wochenendtarife wählen Sie bitte die Durchwahl 3100. Geschäftsreisende mit Firmenkonto bitten wir, ihre Mietwagen direkt über unsere Business-Hotline unter der Nummer 3223 zu reservieren.',
        evidenceQuote:
          'Geschäftsreisende mit Firmenkonto bitten wir, ihre Mietwagen direkt über unsere Business-Hotline unter der Nummer 3223 zu reservieren',
        explanationDe:
          'Geschäftsreisende sollen für Mietwagenbuchungen tatsächlich die Nummer 3223 nutzen.',
        explanationAr:
          'تطلب الرسالة من مسافري الأعمال حجز السيارات المستأجرة عبر الرقم 3223.',
      },
      {
        number: 57,
        statement:
          'Sie gehen am 3. Juli ins Konzert, weil Sie die beiden Leipziger Klaviervirtuosen hören möchten.',
        solution: false,
        announcement:
          'Achtung, Kulturmeldung: Das angekündigte Gastspiel der beiden Leipziger Klaviervirtuosen am 3. Juli im Stadtsaal muss krankheitsbedingt abgesagt werden. Das Konzert findet zwar statt, doch es spielt ersatzweise ein Bläserensemble aus München.',
        evidenceQuote:
          'Das angekündigte Gastspiel der beiden Leipziger Klaviervirtuosen am 3. Juli im Stadtsaal muss krankheitsbedingt abgesagt werden',
        explanationDe:
          'Die Leipziger Klaviervirtuosen treten am 3. Juli wegen Krankheit nicht auf.',
        explanationAr:
          'تم إلغاء عرض عازفي البيانو يوم 3 يوليو بسبب المرض، لذا العبارة خاطئة.',
      },
      {
        number: 58,
        statement:
          'Am Wochenende können Sie sich in Naumburg über die Bekämpfung von Krankheiten bei Apfelbäumen informieren.',
        solution: true,
        announcement:
          'Noch ein Tipp für Hobbygärtner: In Naumburg öffnet an diesem Samstag und Sonntag wieder der Obstbau-Infomarkt. Gartenberater zeigen dort kostenfrei, wie man Schädlinge erkennt und Krankheiten bei Apfelbäumen wirksam bekämpft.',
        evidenceQuote:
          'wie man Schädlinge erkennt und Krankheiten bei Apfelbäumen wirksam bekämpft',
        explanationDe:
          'Die Ansage bestätigt die Informationsmöglichkeit zur Bekämpfung von Apfelbaumkrankheiten in Naumburg.',
        explanationAr:
          'تؤكد الإذاعة إمكانية الحصول على معلومات حول مكافحة أمراض أشجار التفاح في ناومبورغ.',
      },
      {
        number: 59,
        statement: 'Im Handwerksmuseum werden Kleidungsstücke ausgestellt.',
        solution: false,
        announcement:
          'Hinweis zum Handwerksmuseum in der Altstadt: Die aktuelle Ausstellung widmet sich ausschließlich historischer Keramik und alten Schmiedearbeiten aus dem 19. Jahrhundert. Die geplante Schau über historische Arbeitskleidung wird erst im nächsten Frühjahr eröffnet.',
        evidenceQuote:
          'Die geplante Schau über historische Arbeitskleidung wird erst im nächsten Frühjahr eröffnet',
        explanationDe:
          'Derzeit werden Keramik und Schmiedearbeiten gezeigt, noch keine Kleidungsstücke.',
        explanationAr:
          'لا تُعرض ملابس حالياً في المتحف بل سيُفتتح معرض الملابس في الربيع القادم فقط.',
      },
      {
        number: 60,
        statement:
          'Die Autobahn A5 ist zwischen Baden-Baden und Rastatt in beiden Richtungen gesperrt.',
        solution: false,
        announcement:
          'Verkehrsfunk für Baden-Württemberg: Auf der A5 zwischen Baden-Baden und Rastatt kommt es wegen Fahrbahnreparaturen zu einer Sperrung in Fahrtrichtung Norden. Richtung Süden Richtung Freiburg bleiben alle drei Spuren frei befahrbar.',
        evidenceQuote:
          'Richtung Süden Richtung Freiburg bleiben alle drei Spuren frei befahrbar',
        explanationDe:
          'Die Autobahn ist nur Richtung Norden gesperrt, Richtung Süden bleibt sie offen.',
        explanationAr:
          'الإغلاق في الاتجاه الشمالي فقط بينما الاتجاه الجنوبي مفتوح بالكامل، لذا العبارة خاطئة.',
      },
    ],
  },
  {
    topicNumber: 4,
    tocTitle: 'Fahrschule',
    subtitleAr: 'إعلانات ورسائل يومية 04 · مدرسة القيادة والرحلات',
    items: [
      {
        number: 56,
        statement:
          'Bei der Fahrschule kann man sich über das Internet anmelden.',
        solution: true,
        announcement:
          'Hallo, hier ist der Anrufbeantworter der Fahrschule Lenkrad. Unser Büro ist heute leider geschlossen. Wenn Sie sich für unseren nächsten Theoriekurs anmelden möchten, können Sie das jederzeit bequem über das Online-Formular auf unserer Internetseite erledigen.',
        evidenceQuote:
          'können Sie das jederzeit bequem über das Online-Formular auf unserer Internetseite erledigen',
        explanationDe:
          'Die Anmeldung bei der Fahrschule ist über das Online-Formular im Internet möglich.',
        explanationAr:
          'يمكن التسجيل في مدرسة القيادة عبر الاستمارة الإلكترونية على موقعها في الإنترنت.',
      },
      {
        number: 57,
        statement:
          'Die Anruferin ist im Hinblick auf die Abfahrtszeit flexibel.',
        solution: false,
        announcement:
          'Hallo Katrin, hier ist Sabine wegen unserer gemeinsamen Fahrt nach München am Freitag. Ich habe um 14 Uhr noch einen wichtigen Arzttermin und muss abends pünktlich um 19 Uhr bei meiner Schwester sein. Deshalb kann ich wirklich nur genau um 15 Uhr abfahren, früher oder später klappt es bei mir leider nicht.',
        evidenceQuote:
          'Deshalb kann ich wirklich nur genau um 15 Uhr abfahren, früher oder später klappt es bei mir leider nicht',
        explanationDe:
          'Sabine legt sich fest auf genau 15 Uhr fest und ist zeitlich nicht flexibel.',
        explanationAr:
          'المتصلة مقيدة بالساعة 15:00 تحديداً وليست مرنة بشأن موعد المغادرة، لذا العبارة خاطئة.',
      },
      {
        number: 58,
        statement:
          'Für den Halb-Marathon kann man sich noch am Sonntag registrieren lassen.',
        solution: false,
        announcement:
          'Eine Durchsage für alle Laufbegeisterten: Der Startschuss für unseren jährlichen Stadtlauf und den Halb-Marathon fällt am Sonntagmorgen um neun Uhr. Bitte denken Sie daran, dass die Nachmeldung bereits am Samstagabend um 18 Uhr schließt; am Sonntag selbst sind keine Registrierungen mehr möglich.',
        evidenceQuote:
          'am Sonntag selbst sind keine Registrierungen mehr möglich',
        explanationDe:
          'Die Anmeldung endet am Samstagabend; am Sonntag kann man sich nicht mehr registrieren.',
        explanationAr:
          'يُغلق التسجيل مساء السبت ولا يمكن التسجيل يوم الأحد نفسه، لذا العبارة خاطئة.',
      },
      {
        number: 59,
        statement: 'Bei dem Flug nach Mallorca ändert sich die Abflugzeit.',
        solution: true,
        announcement:
          'Achtung, wichtige Fluggastinformation am Flughafen Düsseldorf: Der Ferienflug SunAir 412 nach Palma de Mallorca, ursprünglich geplant für 11 Uhr 20, startet heute wegen verspäteter Ankunft der Maschine erst um 12 Uhr 45 von Gate B14. Wir bitten um Ihr Verständnis.',
        evidenceQuote:
          'ursprünglich geplant für 11 Uhr 20, startet heute wegen verspäteter Ankunft der Maschine erst um 12 Uhr 45',
        explanationDe:
          'Die Abflugzeit des Flugs nach Mallorca verschiebt sich von 11:20 Uhr auf 12:45 Uhr.',
        explanationAr:
          'تغيّر موعد إقلاع الرحلة إلى مايوركا من 11:20 إلى 12:45، لذلك العبارة صحيحة.',
      },
      {
        number: 60,
        statement: 'In Halle D wird aus E-Books vorgelesen.',
        solution: false,
        announcement:
          'Liebe Besucherinnen und Besucher der Buchmesse, in wenigen Minuten beginnt unser Nachmittagsprogramm. In Halle D informieren Fachverlage über digitale Lesegeräte und E-Book-Formate, während die öffentlichen Lesungen bekannter Autoren ausschließlich im Literaturforum in Halle B stattfinden.',
        evidenceQuote:
          'während die öffentlichen Lesungen bekannter Autoren ausschließlich im Literaturforum in Halle B stattfinden',
        explanationDe:
          'In Halle D gibt es nur Infos zu E-Books, vorgelesen wird ausschließlich in Halle B.',
        explanationAr:
          'تُقام القراءات في القاعة B فقط، أما القاعة D ففيها معلومات تقنية فقط دون قراءة، لذا العبارة خاطئة.',
      },
    ],
  },
  {
    topicNumber: 5,
    tocTitle: 'Im Süden Deutschlands regnen',
    subtitleAr: 'إعلانات ورسائل يومية 05 · الطقس في جنوب ألمانيا والمرور',
    items: [
      {
        number: 56,
        statement: 'Im Süden Deutschlands wird es nachmittags regnen.',
        solution: true,
        announcement:
          'Und nun der Wetterbericht für heute: Im Norden bleibt es bis zum Abend freundlich und trocken. Im Süden Deutschlands ziehen dagegen ab dem frühen Nachmittag dichte Wolken auf, die verbreitet kräftigen Regen bis in die späten Abendstunden bringen.',
        evidenceQuote:
          'Im Süden Deutschlands ziehen dagegen ab dem frühen Nachmittag dichte Wolken auf, die verbreitet kräftigen Regen bis in die späten Abendstunden bringen',
        explanationDe:
          'Laut Wetterbericht setzt im Süden Deutschlands am Nachmittag Regen ein.',
        explanationAr:
          'تؤكد النشرة الجوية هطول أمطار بعد الظهر في جنوب ألمانيا، لذلك العبارة صحيحة.',
      },
      {
        number: 57,
        statement:
          'Die Busse verkehren zu anderen Zeiten als die Regionalzüge.',
        solution: false,
        announcement:
          'Verkehrshinweis der Bahn: Wegen Bauarbeiten an der Oberleitung fahren heute zwischen Neustadt und Hof Ersatzbusse anstelle der Regionalzüge. Die Busse halten direkt vor dem Bahnhofsgebäude und verkehren exakt nach dem regulären Fahrplan der ausfallenden Züge.',
        evidenceQuote:
          'und verkehren exakt nach dem regulären Fahrplan der ausfallenden Züge',
        explanationDe:
          'Die Ersatzbusse fahren genau zu denselben Zeiten wie die Regionalzüge.',
        explanationAr:
          'تنطلق الحافلات البديلة وفق جدول القطارات نفسه دون تغيير في الأوقات، لذا العبارة خاطئة.',
      },
      {
        number: 58,
        statement:
          'Auf der A3 von Würzburg nach Frankfurt gibt es aufgrund eines Unfalls eine Vollsperrung.',
        solution: false,
        announcement:
          'Hier der aktuelle Verkehrsdienst: Auf der Autobahn A3 von Würzburg in Richtung Frankfurt hat sich hinter Aschaffenburg ein Auffahrunfall ereignet. Der rechte Fahrstreifen ist blockiert, der Verkehr wird aber zweispurig an der Unfallstelle vorbeigeführt. Rechnen Sie mit rund zwanzig Minuten Zeitverlust.',
        evidenceQuote:
          'der Verkehr wird aber zweispurig an der Unfallstelle vorbeigeführt',
        explanationDe:
          'Es gibt keine Vollsperrung; zwei Fahrstreifen bleiben befahrbar.',
        explanationAr:
          'لا يوجد إغلاق كامل للطريق بل تبقى حارتان مفتوحتين أمام السير، لذلك العبارة خاطئة.',
      },
      {
        number: 59,
        statement:
          'Wenn Sie über Ihre Autoversicherung sprechen wollen, müssen Sie die 1 wählen.',
        solution: true,
        announcement:
          'Herzlich willkommen bei der Sicherheits-Versicherung AG. Um Sie schnell mit dem richtigen Berater zu verbinden, wählen Sie bitte jetzt: Drücken Sie die 1 für alle Fragen rund um Ihre Kfz- und Autoversicherung, die 2 für Hausrat- und Haftpflichtverträge sowie die 3 für die Schadensmeldung.',
        evidenceQuote:
          'Drücken Sie die 1 für alle Fragen rund um Ihre Kfz- und Autoversicherung',
        explanationDe:
          'Für Anliegen zur Autoversicherung muss man die Taste 1 drücken.',
        explanationAr:
          'تطلب الرسالة الضغط على الرقم 1 للاستفسار عن تأمين السيارة، لذا العبارة صحيحة.',
      },
      {
        number: 60,
        statement: 'Ihr Bekannter ist jederzeit telefonisch erreichbar.',
        solution: false,
        announcement:
          'Hi, hier ist Markus. Ich bin diese Woche auf einer Fortbildung und habe tagsüber mein Handy im Seminarraum komplett ausgeschaltet. Du erreichst mich erst abends zwischen 19 und 21 Uhr persönlich, ansonsten sprich mir einfach kurz auf die Mailbox.',
        evidenceQuote:
          'habe tagsüber mein Handy im Seminarraum komplett ausgeschaltet. Du erreichst mich erst abends zwischen 19 und 21 Uhr persönlich',
        explanationDe:
          'Markus ist tagsüber nicht erreichbar, sondern nur abends zwischen 19 und 21 Uhr.',
        explanationAr:
          'الهاتف مغلق طوال النهار ولا يمكن التواصل معه إلا مساءً بين 19 و21، لذا العبارة خاطئة.',
      },
    ],
  },
  {
    topicNumber: 6,
    tocTitle: 'Im Süden Deutschlands Schnee',
    subtitleAr: 'إعلانات ورسائل يومية 06 · الثلوج والقطار التاريخي',
    items: [
      {
        number: 56,
        statement:
          'Morgen muss man im Süden Deutschlands mit Schnee rechnen.',
        solution: true,
        announcement:
          'Hier sind die Wetteraussichten für morgen: Eine kalte Luftmasse aus den Alpen lässt die Temperaturen deutlich sinken. Während es im Norden nur leicht nieselt, fällt im Süden Deutschlands morgen verbreitet Schnee bis in die tieferen Lagen.',
        evidenceQuote:
          'fällt im Süden Deutschlands morgen verbreitet Schnee bis in die tieferen Lagen',
        explanationDe:
          'Die Wetteransage kündigt für morgen Schnee im Süden Deutschlands an.',
        explanationAr:
          'تتوقع النشرة الجوية تساقط الثلوج غداً في جنوب ألمانيا، لذلك العبارة صحيحة.',
      },
      {
        number: 57,
        statement: 'Die zwei Jungen sind von zu Hause weggelaufen.',
        solution: false,
        announcement:
          'Eine Durchsage der Polizei im Einkaufszentrum: Zwei etwa achtjährige Jungen wurden vor zehn Minuten an der Information im Erdgeschoss abgegeben, weil sie im Gedränge beim Spielzeuggeschäft ihre Eltern aus den Augen verloren haben. Die Eltern werden gebeten, die Kinder dort abzuholen.',
        evidenceQuote:
          'weil sie im Gedränge beim Spielzeuggeschäft ihre Eltern aus den Augen verloren haben',
        explanationDe:
          'Die beiden Jungen haben sich im Einkaufszentrum nur verlaufen, sie sind nicht von zu Hause weggelaufen.',
        explanationAr:
          'فقد الطفلان والديهما في زحام المركز التجاري ولم يهربا من المنزل، لذا العبارة خاطئة.',
      },
      {
        number: 58,
        statement:
          'Am Samstag können Sie einen Mitarbeiter der Firma anrufen.',
        solution: false,
        announcement:
          'Guten Tag, Sie rufen außerhalb unserer Geschäftszeiten bei der Haustechnik Weber an. Unsere Mitarbeiter sind persönlich von Montag bis Freitag zwischen 8 und 17 Uhr für Sie da. Am Samstag und Sonntag bleibt unser Telefonservice geschlossen.',
        evidenceQuote:
          'Am Samstag und Sonntag bleibt unser Telefonservice geschlossen',
        explanationDe:
          'Am Samstag ist kein Mitarbeiter telefonisch erreichbar.',
        explanationAr:
          'تغلق خدمة الهاتف يومي السبت والأحد ولا يتوفر موظفون، لذا العبارة خاطئة.',
      },
      {
        number: 59,
        statement:
          'Wegen einer Demonstration ist es verboten, in die Nürnberger Altstadt zu fahren.',
        solution: false,
        announcement:
          'Verkehrshinweis für Nürnberg: Wegen einer angemeldeten Kundgebung am Hauptmarkt kommt es heute Nachmittag in der Altstadt zu stockendem Verkehr. Die Zufahrt in die Altstadt bleibt jedoch über die westlichen Straßen weiterhin erlaubt, lediglich der direkte Bereich rund um den Hauptmarkt ist gesperrt.',
        evidenceQuote:
          'Die Zufahrt in die Altstadt bleibt jedoch über die westlichen Straßen weiterhin erlaubt',
        explanationDe:
          'Die Einfahrt in die Nürnberger Altstadt ist nicht generell verboten.',
        explanationAr:
          'الدخول إلى المدينة القديمة ما زال مسموحاً عبر الشوارع الغربية وليس ممنوعاً، لذا العبارة خاطئة.',
      },
      {
        number: 60,
        statement:
          'Die historische elektrische Eisenbahn wird im Dezember wie gewohnt fahren.',
        solution: true,
        announcement:
          'Gute Nachrichten für Eisenbahnfreunde: Die Renovierungsarbeiten an den Gleisen unserer historischen elektrischen Eisenbahn konnten schneller als geplant abgeschlossen werden. Im gesamten Dezember verkehren die Nostalgiezüge daher wieder ohne jede Einschränkung nach dem gewohnten Winterfahrplan.',
        evidenceQuote:
          'verkehren die Nostalgiezüge daher wieder ohne jede Einschränkung nach dem gewohnten Winterfahrplan',
        explanationDe:
          'Die historische elektrische Eisenbahn fährt im Dezember wieder ganz normal nach Plan.',
        explanationAr:
          'ستعمل السكة الحديدية الكهربائية التاريخية في ديسمبر كالمعتاد دون أي قيود، لذا العبارة صحيحة.',
      },
    ],
  },
  {
    topicNumber: 7,
    tocTitle: 'INTERNET PRÜFEN',
    subtitleAr: 'إعلانات ورسائل يومية 07 · تتبع الطلبات عبر الإنترنت',
    items: [
      {
        number: 56,
        statement:
          'Sie können im Internet prüfen, ob Ihre aktuelle Bestellung schon unterwegs ist.',
        solution: true,
        announcement:
          'Willkommen beim Kundenservice des Versandhauses Nord. Wenn Sie wissen möchten, ob Ihre aktuelle Bestellung unser Lager bereits verlassen hat und unterwegs ist, loggen Sie sich einfach auf unserer Website in Ihr Kundenkonto ein und prüfen Sie den Lieferstatus in Echtzeit.',
        evidenceQuote:
          'loggen Sie sich einfach auf unserer Website in Ihr Kundenkonto ein und prüfen Sie den Lieferstatus in Echtzeit',
        explanationDe:
          'Der Versandstatus der aktuellen Bestellung lässt sich direkt im Internet abrufen.',
        explanationAr:
          'يمكن التحقق عبر الإنترنت في حساب العميل ما إذا كان الطلب قد شُحن بالفعل.',
      },
      {
        number: 57,
        statement:
          'Man kann für die Nachtveranstaltung noch Karten im Internet kaufen.',
        solution: false,
        announcement:
          'Veranstaltungshinweis zur Langen Nacht der Museen: Das Online-Kontingent für unsere große Nachtveranstaltung ist seit heute Mittag restlos vergriffen. Wer noch dabei sein möchte, erhält die letzten verbliebenen Restkarten ausschließlich ab 19 Uhr direkt an der Abendkasse vor Ort.',
        evidenceQuote:
          'Das Online-Kontingent für unsere große Nachtveranstaltung ist seit heute Mittag restlos vergriffen',
        explanationDe:
          'Im Internet sind keine Karten mehr erhältlich, sondern nur noch an der Abendkasse.',
        explanationAr:
          'نفدت جميع التذاكر عبر الإنترنت ولم يعد ممكناً شراؤها إلا من شباك المساء، لذا العبارة خاطئة.',
      },
      {
        number: 58,
        statement: 'Die Teilnahme an der Party im Burghof kostet nichts.',
        solution: false,
        announcement:
          'Tipp für Samstagabend: Auf der alten Festung steigt ab 20 Uhr wieder die beliebte Sommerparty im historischen Burghof mit zwei Live-Bands. Der Eintritt beträgt zwölf Euro inklusive eines Begrüßungsgetränks; Jugendliche unter sechzehn Jahren zahlen die Hälfte.',
        evidenceQuote:
          'Der Eintritt beträgt zwölf Euro inklusive eines Begrüßungsgetränks',
        explanationDe:
          'Die Party ist nicht kostenlos, sondern kostet regulär zwölf Euro Eintritt.',
        explanationAr:
          'الحفل ليس مجانياً بل تبلغ رسوم الدخول 12 يورو، لذا العبارة خاطئة.',
      },
      {
        number: 59,
        statement:
          'In Bamberg kann man in der nächsten Woche besonders günstig Mitglied in einem Sportverein werden.',
        solution: false,
        announcement:
          'Sportnachricht aus Bamberg: In der kommenden Woche öffnen zwölf Bamberger Sportvereine ihre Hallen für kostenlose Schnuppertrainings in Leichtathletik, Basketball und Turnen. Wer anschließend fest eintreten möchte, zahlt allerdings den ganz regulären Jahresbeitrag ohne Sonderrabatt.',
        evidenceQuote:
          'zahlt allerdings den ganz regulären Jahresbeitrag ohne Sonderrabatt',
        explanationDe:
          'Nur das Schnuppertraining ist kostenlos, die Mitgliedschaft selbst ist nicht vergünstigt.',
        explanationAr:
          'التدريب التجريبي فقط مجاني، أما العضوية فتخضع للاشتراك العادي دون خصم، لذا العبارة خاطئة.',
      },
      {
        number: 60,
        statement:
          'Wer ein wichtiges Anliegen hat, soll eine andere Nummer wählen.',
        solution: true,
        announcement:
          'Sie haben den Anschluss der Hausverwaltung Bergmann erreicht. Leider ist unser Büro heute wegen einer internen Besprechung nicht besetzt. In wichtigen oder dringenden Fällen wählen Sie bitte unsere Notfallnummer 0172 99 88 410, dort hilft man Ihnen sofort weiter.',
        evidenceQuote:
          'In wichtigen oder dringenden Fällen wählen Sie bitte unsere Notfallnummer 0172 99 88 410',
        explanationDe:
          'Bei einem wichtigen Anliegen wird ausdrücklich auf eine andere Nummer verwiesen.',
        explanationAr:
          'في الحالات المهمة أو العاجلة يُطلب الاتصال برقم طوارئ آخر، لذلك العبارة صحيحة.',
      },
    ],
  },
  {
    topicNumber: 8,
    tocTitle: 'EHRENAMTS',
    subtitleAr: 'إعلانات ورسائل يومية 08 · يوم العمل التطوعي والأنشطة',
    items: [
      {
        number: 56,
        statement:
          'Man kann am „Tag des Ehrenamts“ probeweise mithelfen.',
        solution: true,
        announcement:
          'Veranstaltungstipp für das kommende Wochenende: Am Samstag findet im ganzen Stadtgebiet der Tag des Ehrenamts statt. Mehr als dreißig soziale Initiativen und Vereine laden Interessierte ein, für einige Stunden unverbindlich und probeweise bei verschiedenen Projekten mitzuhelfen.',
        evidenceQuote:
          'für einige Stunden unverbindlich und probeweise bei verschiedenen Projekten mitzuhelfen',
        explanationDe:
          'Interessierte können am Tag des Ehrenamts unverbindlich probeweise mithelfen.',
        explanationAr:
          'يتيح يوم العمل التطوعي المشاركة التجريبية دون التزام لبضع ساعات، لذا العبارة صحيحة.',
      },
      {
        number: 57,
        statement: 'Die Skateboard-Vorführung fällt dieses Mal aus.',
        solution: false,
        announcement:
          'Aktuelle Info zum Jugendfestival im Stadtpark: Trotz der wechselhaften Wettervorhersage findet das gesamte Programm wie geplant statt. Auch die beliebte Skateboard-Vorführung am Nachmittag wird nicht abgesagt, sondern bei Regen einfach in die überdachte Skaterhalle nebenan verlegt.',
        evidenceQuote:
          'Auch die beliebte Skateboard-Vorführung am Nachmittag wird nicht abgesagt, sondern bei Regen einfach in die überdachte Skaterhalle nebenan verlegt',
        explanationDe:
          'Die Skateboard-Vorführung fällt nicht aus, sondern findet notfalls in der Halle statt.',
        explanationAr:
          'لن يُلغى عرض التزلج بل سيُنقل إلى القاعة المغطاة عند هطول المطر، لذا العبارة خاطئة.',
      },
      {
        number: 58,
        statement: 'Vor Passwort-Programmen wird gewarnt.',
        solution: false,
        announcement:
          'Unser Technik-Tipp am Morgen: Viele Internetnutzer verwenden aus Bequemlichkeit überall dasselbe unsichere Kennwort. IT-Experten raten deshalb ausdrücklich dazu, geprüfte Passwort-Programme zu nutzen, die komplexe Kombinationen sicher speichern und vor Datendiebstahl schützen.',
        evidenceQuote:
          'IT-Experten raten deshalb ausdrücklich dazu, geprüfte Passwort-Programme zu nutzen',
        explanationDe:
          'Vor Passwort-Programmen wird nicht gewarnt, sondern deren Nutzung wird empfohlen.',
        explanationAr:
          'لا يتم التحذير من برامج كلمات المرور بل ينصح الخبراء باستخدامها، لذا العبارة خاطئة.',
      },
      {
        number: 59,
        statement:
          'Es wird empfohlen, mit dem Fahrrad zum Volkspark zu fahren.',
        solution: false,
        announcement:
          'Hinweis zum Sommerfest im Volkspark: Da rund um das Gelände neue Radwege gebaut werden und es kaum Abstellmöglichkeiten für Fahrräder gibt, bitten die Veranstalter alle Gäste, das Rad heute zu Hause zu lassen und stattdessen die verstärkt fahrende Straßenbahnlinie 4 zu nutzen.',
        evidenceQuote:
          'bitten die Veranstalter alle Gäste, das Rad heute zu Hause zu lassen und stattdessen die verstärkt fahrende Straßenbahnlinie 4 zu nutzen',
        explanationDe:
          'Es wird nicht das Fahrrad, sondern die Straßenbahn empfohlen.',
        explanationAr:
          'يُطلب ترك الدراجة في المنزل واستخدام الترام، لذلك العبارة خاطئة.',
      },
      {
        number: 60,
        statement:
          'Wenn man das Training ausprobieren möchte, muss man vorher Bescheid sagen.',
        solution: true,
        announcement:
          'Hallo, hier ist der Anrufbeantworter des Fitness- und Kampfsportstudios Aktiv. Du interessierst dich für ein kostenloses Probetraining? Super, dann melde dich bitte unbedingt spätestens einen Tag vorher kurz telefonisch oder per E-Mail an, damit unser Trainer einen Platz für dich einplanen kann.',
        evidenceQuote:
          'dann melde dich bitte unbedingt spätestens einen Tag vorher kurz telefonisch oder per E-Mail an',
        explanationDe:
          'Für das Probetraining ist eine vorherige Anmeldung erforderlich.',
        explanationAr:
          'يجب إبلاغ النادي مسبقاً عبر الهاتف أو البريد قبل حضور التدريب التجريبي، لذا العبارة صحيحة.',
      },
    ],
  },
  {
    topicNumber: 9,
    tocTitle: 'EHRENAMTS',
    subtitleAr: 'إعلانات ورسائل يومية 09 · يوم العمل التطوعي (نسخة 2)',
    items: [
      {
        number: 56,
        statement:
          'Man kann am „Tag des Ehrenamts“ probeweise mithelfen.',
        solution: true,
        announcement:
          'Guten Morgen im Lokalradio! Am Sonntag lädt unsere Stadt zum jährlichen Tag des Ehrenamts auf den Rathausplatz ein. Wer sich überlegt, künftig im Tierheim oder in der Nachbarschaftshilfe aktiv zu werden, kann an diesem Tag direkt probeweise mit anpacken.',
        evidenceQuote:
          'kann an diesem Tag direkt probeweise mit anpacken',
        explanationDe:
          'Am Tag des Ehrenamts kann man direkt probeweise mithelfen.',
        explanationAr:
          'يمكن المشاركة التجريبية مباشرة في يوم العمل التطوعي، لذلك العبارة صحيحة.',
      },
      {
        number: 57,
        statement: 'Die Skateboard-Vorführung fällt dieses Mal aus.',
        solution: false,
        announcement:
          'Eine gute Nachricht für alle Fans des Straßenfestes: Entgegen früherer Gerüchte musste die große Skateboard-Vorführung nicht gestrichen werden. Die Rampe ist bereits aufgebaut und die Profis starten pünktlich um 15 Uhr ihre Show.',
        evidenceQuote:
          'musste die große Skateboard-Vorführung nicht gestrichen werden. Die Rampe ist bereits aufgebaut und die Profis starten pünktlich um 15 Uhr ihre Show',
        explanationDe:
          'Die Skateboard-Vorführung findet wie angekündigt um 15 Uhr statt.',
        explanationAr:
          'لم يُلغَ عرض التزلج بل سيبدأ في موعده الساعة 15:00، لذا العبارة خاطئة.',
      },
      {
        number: 58,
        statement: 'Vor Passwort-Programmen wird gewarnt.',
        solution: false,
        announcement:
          'Kurzinfo aus der Verbraucherzentrale: Immer mehr Nutzer klagen über geknackte Konten im Netz. Als wirksamer Schutz empfehlen Datenschützer heute ausdrücklich seriöse Passwort-Programme statt handgeschriebener Zettel neben dem Bildschirm.',
        evidenceQuote:
          'empfehlen Datenschützer heute ausdrücklich seriöse Passwort-Programme',
        explanationDe:
          'Passwort-Programme werden empfohlen, nicht davor gewarnt.',
        explanationAr:
          'ينصح خبراء حماية البيانات ببرامج كلمات المرور الموثوقة ولا يحذرون منها، لذا العبارة خاطئة.',
      },
      {
        number: 59,
        statement:
          'Es wird empfohlen, mit dem Fahrrad zum Volkspark zu fahren.',
        solution: false,
        announcement:
          'Wichtige Mitteilung für Besucher des Konzerts im Volkspark: Wegen umfangreicher Kanalarbeiten sind die Radwege zum Park gesperrt. Bitte verzichten Sie auf das Fahrrad und nutzen Sie die kostenlosen Shuttlebusse ab dem Hauptbahnhof.',
        evidenceQuote:
          'Bitte verzichten Sie auf das Fahrrad und nutzen Sie die kostenlosen Shuttlebusse ab dem Hauptbahnhof',
        explanationDe:
          'Vom Fahrrad wird abgeraten; stattdessen werden Shuttlebusse empfohlen.',
        explanationAr:
          'يُنصح بالاستغناء عن الدراجة واستخدام الحافلات الترددية المجانية، لذا العبارة خاطئة.',
      },
      {
        number: 60,
        statement:
          'Wenn man das Training ausprobieren möchte, sollte man vorher Bescheid sagen.',
        solution: true,
        announcement:
          'Willkommen beim Sportclub Nordstern. Wenn Sie unsere neuen Kursangebote unverbindlich ausprobieren möchten, geben Sie uns bitte vorab kurz Bescheid, damit wir die Gruppengröße im Blick behalten können.',
        evidenceQuote:
          'geben Sie uns bitte vorab kurz Bescheid, damit wir die Gruppengröße im Blick behalten können',
        explanationDe:
          'Interessenten für das Probetraining sollen vorher kurz Bescheid geben.',
        explanationAr:
          'يُطلب إبلاغ النادي مسبقاً عند الرغبة في تجربة التدريب، لذلك العبارة صحيحة.',
      },
    ],
  },
  {
    topicNumber: 10,
    tocTitle: 'Demonstration',
    subtitleAr: 'إعلانات ورسائل يومية 10 · المظاهرة والحفلات الموسيقية',
    items: [
      {
        number: 56,
        statement:
          'Die Demonstration findet in Frankfurt vor der Alten Oper statt.',
        solution: false,
        announcement:
          'Verkehrs- und Stadtinfo für Frankfurt: Für heute Nachmittag ist eine große Demonstration für mehr bezahlbaren Wohnraum angemeldet. Der ursprünglich vor der Alten Oper geplante Versammlungsort wurde jedoch auf den Römerberg verlegt; vor der Alten Oper bleibt alles ruhig.',
        evidenceQuote:
          'Der ursprünglich vor der Alten Oper geplante Versammlungsort wurde jedoch auf den Römerberg verlegt',
        explanationDe:
          'Die Demonstration wurde von der Alten Oper auf den Römerberg verlegt.',
        explanationAr:
          'نُقلت المظاهرة من أمام الأوبرا القديمة إلى ساحة رومربيرغ، لذا العبارة خاطئة.',
      },
      {
        number: 57,
        statement:
          'In der kommenden Saison wird eine Symphonie von Mahler aufgeführt.',
        solution: true,
        announcement:
          'Kulturvorschau des Sinfonieorchesters: Unser neues Spielzeitprogramm für die kommende Saison steht fest. Neben Werken von Mozart und Brahms erwartet das Publikum im November als Höhepunkt eine große Aufführung der Fünften Symphonie von Gustav Mahler.',
        evidenceQuote:
          'erwartet das Publikum im November als Höhepunkt eine große Aufführung der Fünften Symphonie von Gustav Mahler',
        explanationDe:
          'In der kommenden Saison steht tatsächlich eine Symphonie von Mahler auf dem Programm.',
        explanationAr:
          'يتضمن برنامج الموسم القادم عزف السيمفونية الخامسة لغوستاف مالر، لذا العبارة صحيحة.',
      },
      {
        number: 58,
        statement:
          'Die Weltmeisterschaften im Eiskunstlauf finden in der Dortmunder Helmut-Körnig-Halle statt.',
        solution: false,
        announcement:
          'Sportmeldung aus Dortmund: Die Vorbereitungen für die Weltmeisterschaften im Eiskunstlauf laufen auf Hochtouren. Während die Pressekonferenzen in der Helmut-Körnig-Halle stattfinden, werden alle Wettkämpfe auf dem Eis in der großen Westfalenhalle ausgetragen.',
        evidenceQuote:
          'werden alle Wettkämpfe auf dem Eis in der großen Westfalenhalle ausgetragen',
        explanationDe:
          'Die Wettkämpfe finden in der Westfalenhalle statt, nicht in der Helmut-Körnig-Halle.',
        explanationAr:
          'تقام مسابقات التزلج في قاعة Westfalenhalle وليس في Helmut-Körnig-Halle، لذا العبارة خاطئة.',
      },
      {
        number: 59,
        statement:
          'Die Autobahn A980 ist nur mit Schneeketten befahrbar.',
        solution: false,
        announcement:
          'Winterverkehrsdienst für das Allgäu: Auf der A980 zwischen Waltenhofen und dem Autobahndreieck Allgäu liegt zwar noch Schneematsch, die Strecke ist aber geräumt und mit normalen Winterreifen gut passierbar. Eine Schneekettenpflicht besteht derzeit nicht.',
        evidenceQuote:
          'Eine Schneekettenpflicht besteht derzeit nicht',
        explanationDe:
          'Auf der A980 reichen Winterreifen aus, Schneeketten sind nicht vorgeschrieben.',
        explanationAr:
          'لا توجد إلزامية لسلاسل الثلج بل تكفي الإطارات الشتوية العادية، لذا العبارة خاطئة.',
      },
      {
        number: 60,
        statement:
          'Für die Vermittlung einer Mitfahrgelegenheit per E-Mail erhebt „fahre mit“ keine Gebühren.',
        solution: true,
        announcement:
          'Willkommen bei der Mitfahrzentrale fahre mit. Wenn Sie eine Fahrt über unsere telefonische Hotline buchen, berechnen wir eine kleine Servicepauschale. Nutzen Sie dagegen unsere Vermittlung per E-Mail, bleibt dieser Dienst für Sie komplett gebührenfrei.',
        evidenceQuote:
          'Nutzen Sie dagegen unsere Vermittlung per E-Mail, bleibt dieser Dienst für Sie komplett gebührenfrei',
        explanationDe:
          'Die Vermittlung per E-Mail ist bei „fahre mit“ tatsächlich kostenlos.',
        explanationAr:
          'الوساطة عبر البريد الإلكتروني لدى الخدمة مجانية بالكامل، لذلك العبارة صحيحة.',
      },
    ],
  },
  {
    topicNumber: 11,
    tocTitle: 'Wochenanfang',
    subtitleAr: 'إعلانات ورسائل يومية 11 · بداية الأسبوع وتحذيرات السير',
    items: [
      {
        number: 56,
        statement:
          'Am Wochenanfang soll man einen Aufenthalt im Freien vermeiden.',
        solution: true,
        announcement:
          'Amtliche Wetterwarnung für unsere Region: Zu Beginn der neuen Woche zieht ein schweres Sturmtief mit orkanartigen Böen über das Land. Die Behörden raten dringend dazu, am Montag und Dienstag möglichst im Haus zu bleiben und jeden unnötigen Aufenthalt im Freien zu vermeiden.',
        evidenceQuote:
          'und jeden unnötigen Aufenthalt im Freien zu vermeiden',
        explanationDe:
          'Wegen des Sturmtiefs am Wochenanfang soll man sich nicht im Freien aufhalten.',
        explanationAr:
          'تحذّر السلطات من العاصفة في بداية الأسبوع وتنصح بتجنب التواجد في الخارج، لذا العبارة صحيحة.',
      },
      {
        number: 57,
        statement:
          'Abends ist das Risiko, einen Wildunfall zu haben, am größten.',
        solution: true,
        announcement:
          'Ein Sicherheitshinweis des Automobilclubs für den Herbst: Besonders auf waldreichen Landstraßen wechseln Rehe und Wildschweine jetzt häufig die Fahrbahn. Statistiken zeigen, dass die Gefahr eines Wildunfalls gerade in den Abendstunden bei einsetzender Dämmerung am höchsten ist.',
        evidenceQuote:
          'dass die Gefahr eines Wildunfalls gerade in den Abendstunden bei einsetzender Dämmerung am höchsten ist',
        explanationDe:
          'Das Risiko für Wildunfälle ist tatsächlich am Abend am größten.',
        explanationAr:
          'تؤكد الإحصاءات أن خطر حوادث الحيوانات البرية يكون في أعلى مستوى خلال ساعات المساء.',
      },
      {
        number: 58,
        statement:
          'Man kann bei dem Fest an verschiedenen Orten Musik hören.',
        solution: true,
        announcement:
          'Veranstaltungstipp für Samstag: Beim großen Altstadtfest verwandelt sich die ganze Innenstadt in eine Open-Air-Bühne. Auf dem Marktplatz spielen Rockbands, im Schlosshof erklingt Jazz und vor der Stadtkirche gibt es klassische Chormusik.',
        evidenceQuote:
          'Auf dem Marktplatz spielen Rockbands, im Schlosshof erklingt Jazz und vor der Stadtkirche gibt es klassische Chormusik',
        explanationDe:
          'Auf dem Fest gibt es Live-Musik an mehreren verschiedenen Plätzen.',
        explanationAr:
          'تُعزف الموسيقى في عدة مواقع مختلفة داخل المهرجان، لذا العبارة صحيحة.',
      },
      {
        number: 59,
        statement:
          'In dringenden Fällen können Sie die Firma ab Montag erreichen.',
        solution: false,
        announcement:
          'Guten Tag, Sie sind verbunden mit dem Elektroservice Kunze. Unser Büro macht Betriebsferien und öffnet regulär wieder am kommenden Montag um acht Uhr. In dringenden Notfällen wie einem Stromausfall erreichen Sie unseren Bereitschaftsdienst aber auch schon das ganze Wochenende rund um die Uhr.',
        evidenceQuote:
          'In dringenden Notfällen wie einem Stromausfall erreichen Sie unseren Bereitschaftsdienst aber auch schon das ganze Wochenende rund um die Uhr',
        explanationDe:
          'In dringenden Fällen ist der Notdienst sofort am Wochenende erreichbar, nicht erst ab Montag.',
        explanationAr:
          'في الحالات الطارئة تتوفر خدمة المناوبة طوال عطلة نهاية الأسبوع وليس ابتداءً من الاثنين فقط، لذا العبارة خاطئة.',
      },
      {
        number: 60,
        statement: 'Am Abend werden Verkehrsbehinderungen erwartet.',
        solution: false,
        announcement:
          'Verkehrsmeldung für den Großraum Stuttgart: Wegen einer Baustelle im Tunnel kommt es heute Vormittag und über die Mittagszeit noch zu längeren Staus. Bis spätestens 16 Uhr werden jedoch alle Absperrungen abgebaut, sodass der Verkehr am Abend wieder völlig flüssig rollt.',
        evidenceQuote:
          'sodass der Verkehr am Abend wieder völlig flüssig rollt',
        explanationDe:
          'Am Abend sind keine Verkehrsbehinderungen mehr zu erwarten, sondern nur tagsüber.',
        explanationAr:
          'تُزال الحواجز قبل الرابعة عصراً وتعود حركة السير سلسة مساءً، لذا العبارة خاطئة.',
      },
    ],
  },
  {
    topicNumber: 12,
    tocTitle: 'Im August',
    subtitleAr: 'إعلانات ورسائل يومية 12 · فعاليات أغسطس والتبرعات',
    items: [
      {
        number: 56,
        statement: 'Im August gibt es jeden Tag eine Aufführung.',
        solution: false,
        announcement:
          'Theaterhinweis für die Sommerpause: Unsere beliebten Freilichtaufführungen im Park finden den ganzen August hindurch statt. Gespielt wird jeweils von Mittwoch bis Sonntag um 20 Uhr; am Montag und Dienstag bleibt die Bühne geschlossen.',
        evidenceQuote:
          'Gespielt wird jeweils von Mittwoch bis Sonntag um 20 Uhr; am Montag und Dienstag bleibt die Bühne geschlossen',
        explanationDe:
          'Am Montag und Dienstag wird nicht gespielt, also gibt es nicht jeden Tag eine Aufführung.',
        explanationAr:
          'المسرح مغلق يومي الاثنين والثلاثاء، لذا لا توجد عروض يومياً في أغسطس.',
      },
      {
        number: 57,
        statement: 'Zur Station Grünberg kommen Sie mit der U-Bahn-Linie 68.',
        solution: false,
        announcement:
          'Wichtige Durchsage der Verkehrsbetriebe: Wegen Gleisbauarbeiten ist die U-Bahn-Linie U6 heute zwischen Zentrum und Grünberg unterbrochen. Fahrgäste mit dem Ziel Station Grünberg steigen bitte am Hauptplatz in die Buslinie 68 um.',
        evidenceQuote:
          'steigen bitte am Hauptplatz in die Buslinie 68 um',
        explanationDe:
          'Die Linie 68 ist eine Buslinie, keine U-Bahn-Linie.',
        explanationAr:
          'الخط 68 هو خط حافلات بديل وليس خط مترو، لذلك العبارة خاطئة.',
      },
      {
        number: 58,
        statement:
          'In weniger dringlichen Fällen soll man eine Nachricht hinterlassen.',
        solution: true,
        announcement:
          'Sie haben die Praxis von Dr. Hoffmann erreicht. Wir befinden uns momentan in der Mittagspause. Bei akuten Beschwerden wählen Sie bitte den ärztlichen Notdienst; bei weniger dringenden Anliegen wie Rezeptwünschen sprechen Sie uns bitte nach dem Signalton eine Nachricht auf das Band.',
        evidenceQuote:
          'bei weniger dringenden Anliegen wie Rezeptwünschen sprechen Sie uns bitte nach dem Signalton eine Nachricht auf das Band',
        explanationDe:
          'Bei weniger dringenden Anliegen soll man tatsächlich eine Nachricht auf dem Anrufbeantworter hinterlassen.',
        explanationAr:
          'في الحالات غير العاجلة يُطلب ترك رسالة صوتية على جهاز الرد الآلي، لذا العبارة صحيحة.',
      },
      {
        number: 59,
        statement:
          'Am Mittwoch und Donnerstag können Sie Sachspenden vorbeibringen.',
        solution: true,
        announcement:
          'Aufruf der Nachbarschaftshilfe: Für unsere Herbstaktion sammeln wir wieder gut erhaltene Kinderkleidung, Spielsachen und Haushaltswaren. Ihre Sachspenden nehmen wir diese Woche am Mittwoch und Donnerstag jeweils zwischen 10 und 18 Uhr in unserem Lager in der Lindenstraße entgegen.',
        evidenceQuote:
          'Ihre Sachspenden nehmen wir diese Woche am Mittwoch und Donnerstag jeweils zwischen 10 und 18 Uhr in unserem Lager in der Lindenstraße entgegen',
        explanationDe:
          'Sachspenden können am Mittwoch und Donnerstag abgegeben werden.',
        explanationAr:
          'يمكن تسليم التبرعات العينية يومي الأربعاء والخميس، لذلك العبارة صحيحة.',
      },
      {
        number: 60,
        statement:
          'Nur an den Nachmittagen wird eine hohe Verkehrsdichte erwartet.',
        solution: false,
        announcement:
          'Reisewetter- und Verkehrsprognose zum Ferienbeginn: Auf den Autobahnen Richtung Süden rechnen die Verkehrsclubs sowohl am frühen Morgen ab sechs Uhr als auch den gesamten Nachmittag über mit dichtem Reiseverkehr und längeren Wartezeiten.',
        evidenceQuote:
          'sowohl am frühen Morgen ab sechs Uhr als auch den gesamten Nachmittag über mit dichtem Reiseverkehr',
        explanationDe:
          'Hohe Verkehrsdichte wird schon am frühen Morgen erwartet, nicht nur nachmittags.',
        explanationAr:
          'يُتوقع الازدحام المروري صباحاً باكراً وبعد الظهر معاً وليس بعد الظهر فقط، لذا العبارة خاطئة.',
      },
    ],
  },
  {
    topicNumber: 13,
    tocTitle: 'Fundbüro',
    subtitleAr: 'إعلانات ورسائل يومية 13 · مكتب المفقودات والقطار',
    items: [
      {
        number: 56,
        statement: 'Sie müssen nicht persönlich beim Fundbüro nachfragen.',
        solution: true,
        announcement:
          'Guten Tag, hier spricht der automatische Informationsdienst des städtischen Fundbüros. Wenn Sie etwas verloren haben, müssen Sie nicht extra persönlich bei uns vorbeikommen: Alle abgegebenen Gegenstände werden täglich in unsere Online-Datenbank eingetragen und können bequem von zu Hause gesucht werden.',
        evidenceQuote:
          'müssen Sie nicht extra persönlich bei uns vorbeikommen: Alle abgegebenen Gegenstände werden täglich in unsere Online-Datenbank eingetragen',
        explanationDe:
          'Man kann Fundstücke online suchen und muss nicht persönlich erscheinen.',
        explanationAr:
          'لا داعي للحضور الشخصي لمكتب المفقودات إذ يمكن البحث عن المفقودات عبر قاعدة البيانات على الإنترنت.',
      },
      {
        number: 57,
        statement:
          'Die Wettervorhersage können Sie nach den Mittagsnachrichten hören.',
        solution: true,
        announcement:
          'Sie hören Radio Mitteldeutschland. Bevor wir gleich um zwölf Uhr die ausführlichen Mittagsnachrichten senden, gibt es noch zwei Musiktitel. Direkt im Anschluss an die Nachrichten melden wir uns dann aus dem Wetterstudio mit der genauen Vorhersage für das Wochenende.',
        evidenceQuote:
          'Direkt im Anschluss an die Nachrichten melden wir uns dann aus dem Wetterstudio mit der genauen Vorhersage für das Wochenende',
        explanationDe:
          'Die Wettervorhersage folgt direkt nach den Mittagsnachrichten.',
        explanationAr:
          'تُذاع النشرة الجوية مباشرة بعد أخبار الظهيرة، لذلك العبارة صحيحة.',
      },
      {
        number: 58,
        statement: 'Sie dürfen Ihr Rad spontan im Zug mitnehmen.',
        solution: false,
        announcement:
          'Ein wichtiger Hinweis für Reisende im Intercity nach Berlin: Die Fahrradstellplätze in diesem Zug sind streng begrenzt. Eine spontane Mitnahme ohne vorherige Platzreservierung ist nicht gestattet; bitte buchen Sie Ihren Fahrradplatz mindestens einen Tag vor Abfahrt.',
        evidenceQuote:
          'Eine spontane Mitnahme ohne vorherige Platzreservierung ist nicht gestattet',
        explanationDe:
          'Man darf das Fahrrad nicht spontan mitnehmen, sondern braucht vorher eine Reservierung.',
        explanationAr:
          'لا يُسمح باصطحاب الدراجة عفوياً دون حجز مسبق، لذلك العبارة خاطئة.',
      },
      {
        number: 59,
        statement:
          'Am Donnerstag sehen Sie das deutsche Team im Halbfinale.',
        solution: false,
        announcement:
          'Sportprogramm im Fernsehen: Nach dem spannenden Viertelfinalsieg steht die deutsche Mannschaft nun im Halbfinale der Europameisterschaft. Da der Spielplan kurzfristig geändert wurde, wird die Partie nicht wie angekündigt am Donnerstag, sondern erst am Freitagabend um 20 Uhr 45 live übertragen.',
        evidenceQuote:
          'wird die Partie nicht wie angekündigt am Donnerstag, sondern erst am Freitagabend um 20 Uhr 45 live übertragen',
        explanationDe:
          'Das Halbfinale mit dem deutschen Team läuft am Freitagabend, nicht am Donnerstag.',
        explanationAr:
          'تُعرض مباراة نصف النهائي مساء الجمعة وليس الخميس، لذا العبارة خاطئة.',
      },
      {
        number: 60,
        statement:
          'Während der Sperrung kann man die üblichen Bushaltestellen benutzen.',
        solution: true,
        announcement:
          'Achtung, Verkehrsmeldung für den Stadtbusverkehr: Wegen der Asphaltierung der Bahnhofstraße ist die Straße heute für private Pkw voll gesperrt. Linienbusse dürfen die Baustelle jedoch weiterhin passieren, sodass alle gewohnten Haltestellen wie üblich bedient werden.',
        evidenceQuote:
          'sodass alle gewohnten Haltestellen wie üblich bedient werden',
        explanationDe:
          'Linienbusse fahren trotz Sperrung weiter und halten an den üblichen Bushaltestellen.',
        explanationAr:
          'تستمر الحافلات في التوقف عند جميع المحطات المعتادة رغم إغلاق الشارع للسيارات الخاصة.',
      },
    ],
  },
  {
    topicNumber: 14,
    tocTitle: 'Ausgang 26',
    subtitleAr: 'إعلانات ورسائل يومية 14 · المخرج 26 والتقديم',
    items: [
      {
        number: 56,
        statement: 'Sie sollen zum Ausgang 26 kommen.',
        solution: true,
        announcement:
          'Letzter Aufruf am Flughafen München für die Passagiere des Fluges LH 840 nach Lissabon: Die Maschine ist jetzt zum Einsteigen bereit. Bitte begeben Sie sich umgehend zum Ausgang 26, die Türen schließen in wenigen Minuten.',
        evidenceQuote:
          'Bitte begeben Sie sich umgehend zum Ausgang 26',
        explanationDe:
          'Die Durchsage fordert die Fluggäste auf, sofort zum Ausgang 26 zu kommen.',
        explanationAr:
          'يطلب النداء من المسافرين التوجه فوراً إلى البوابة أو المخرج 26، لذا العبارة صحيحة.',
      },
      {
        number: 57,
        statement:
          'Um die zuständige Abteilung zu erreichen, müssen Sie die 3 wählen.',
        solution: false,
        announcement:
          'Willkommen beim Kundencenter der Stadtwerke. Für Fragen zu Ihrer Jahresabrechnung drücken Sie bitte die 1. Wenn Sie einen Zählerstand melden möchten, wählen Sie die 2. Die Taste 3 verbindet Sie derzeit nur mit unserer automatischen Bandansage zu den Öffnungszeiten.',
        evidenceQuote:
          'Die Taste 3 verbindet Sie derzeit nur mit unserer automatischen Bandansage zu den Öffnungszeiten',
        explanationDe:
          'Mit der 3 erreicht man keine zuständige Fachabteilung, sondern nur eine Bandansage.',
        explanationAr:
          'الرقم 3 يوصلك برسالة مسجلة لأوقات العمل فقط وليس بالقسم المختص، لذا العبارة خاطئة.',
      },
      {
        number: 58,
        statement:
          'Bei der Service-Nummer bekommen Sie Karten für eine Führung.',
        solution: false,
        announcement:
          'Guten Tag, Sie haben die Service-Nummer des Stadtschlosses erreicht. Über diese Leitung erhalten Sie Informationen zu unseren Ausstellungen und barrierefreien Zugängen. Eintrittskarten für die Schlossführungen können telefonisch jedoch nicht reserviert werden, sondern sind nur direkt an der Museumskasse erhältlich.',
        evidenceQuote:
          'Eintrittskarten für die Schlossführungen können telefonisch jedoch nicht reserviert werden, sondern sind nur direkt an der Museumskasse erhältlich',
        explanationDe:
          'Über die Service-Nummer gibt es keine Karten für Führungen; sie werden nur an der Kasse verkauft.',
        explanationAr:
          'لا يمكن حجز تذاكر الجولات عبر رقم الخدمة بل من شباك المتحف مباشرة، لذا العبارة خاطئة.',
      },
      {
        number: 59,
        statement: 'Sie können sich am Sonntag um ein Uhr bewerben.',
        solution: true,
        announcement:
          'Hinweis für Jobsuchende: Das neue Hotel am Hafen sucht Verstärkung für Empfang und Service. Alle Interessierten sind eingeladen, am kommenden Sonntag zwischen 11 und 15 Uhr einfach mit ihrem Lebenslauf beim offenen Bewerbertag vorbeizukommen und sich direkt vor Ort zu bewerben.',
        evidenceQuote:
          'am kommenden Sonntag zwischen 11 und 15 Uhr einfach mit ihrem Lebenslauf beim offenen Bewerbertag vorbeizukommen und sich direkt vor Ort zu bewerben',
        explanationDe:
          'Da der Bewerbertag am Sonntag von 11 bis 15 Uhr läuft, kann man sich um 13 Uhr (ein Uhr) bewerben.',
        explanationAr:
          'يوم التقديم المفتوح يوم الأحد من 11 إلى 15، ما يعني إمكانية التقديم الساعة الواحدة ظهراً.',
      },
      {
        number: 60,
        statement: 'In der Bäckerstraße dürfen Sie nicht fahren.',
        solution: true,
        announcement:
          'Aktuelle Baustelleninfo der Stadtverwaltung: Wegen eines Wasserrohrbruchs ist die Bäckerstraße ab sofort für den gesamten Fahrzeugverkehr voll gesperrt. Autofahrer werden gebeten, den Bereich weiträumig über den Ring zu umfahren.',
        evidenceQuote:
          'ist die Bäckerstraße ab sofort für den gesamten Fahrzeugverkehr voll gesperrt',
        explanationDe:
          'Die Bäckerstraße ist komplett für alle Fahrzeuge gesperrt.',
        explanationAr:
          'شارع Bäckerstraße مغلق بالكامل أمام جميع المركبات، لذلك العبارة صحيحة.',
      },
    ],
  },
];

export const B2_TELC_SPEZIAL2_HOEREN_TEIL3_PART1: B2TelcSpezial2HoerenTopic[] =
  SEEDS_PART1.map(buildHoerenTeil3Topic);
