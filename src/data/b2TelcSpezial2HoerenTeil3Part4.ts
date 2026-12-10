import type { B2TelcSpezial2HoerenTopic } from '../types/b2TelcSpezial2Hoeren';
import {
  buildHoerenTeil3Topic,
  type HoerenTeil3TopicSeed,
} from './b2TelcSpezial2HoerenHelpers';

const SEEDS_PART4: HoerenTeil3TopicSeed[] = [
  {
    topicNumber: 43,
    tocTitle: 'Ein Teil der kostenlosen',
    subtitleAr: 'إعلانات ورسائل يومية 43 · مهرجان الأدب المجاني والقطارات',
    items: [
      {
        number: 56,
        statement:
          'Der IC 865 fährt heute nicht nach Hamburg, sondern nur bis Bonn.',
        solution: false,
        announcement:
          'Durchsage am Bahnsteig: Der Intercity 865 von Stuttgart nach Hamburg verkehrt heute auf einer geänderten Route über das rechte Rheinufer. Der planmäßige Zwischenhalt in Bonn entfällt daher ersatzlos; der Zug fährt aber ohne Umsteigen weiter bis zu seinem Ziel Hamburg Hauptbahnhof.',
        evidenceQuote:
          'Der planmäßige Zwischenhalt in Bonn entfällt daher ersatzlos; der Zug fährt aber ohne Umsteigen weiter bis zu seinem Ziel Hamburg Hauptbahnhof',
        explanationDe:
          'Der Zug hält nicht in Bonn, sondern fährt tatsächlich bis Hamburg weiter.',
        explanationAr:
          'يتجاوز القطار محطة بون ويواصل رحلته إلى هامبورغ وليس العكس، لذا العبارة خاطئة.',
      },
      {
        number: 57,
        statement:
          'Ein Teil der kostenlosen Veranstaltungen beim Literaturfest findet an spannenden Orten in der Stadt statt.',
        solution: true,
        announcement:
          'Kulturtipp zum großen Literaturfest: Viele der Lesungen sind in diesem Jahr bei freiem Eintritt zugänglich. Ein Teil dieser kostenlosen Veranstaltungen wurde bewusst an ungewöhnliche, spannende Orte in der Stadt verlegt, etwa in einen alten Wasserturm, eine ehemalige Druckerei und auf ein Museumsboot.',
        evidenceQuote:
          'Ein Teil dieser kostenlosen Veranstaltungen wurde bewusst an ungewöhnliche, spannende Orte in der Stadt verlegt',
        explanationDe:
          'Tatsächlich findet ein Teil der kostenlosen Lesungen an spannenden Orten der Stadt statt.',
        explanationAr:
          'تُقام مجموعة من الفعاليات المجانية في أماكن مميزة ومثيرة في المدينة، لذا العبارة صحيحة.',
      },
      {
        number: 58,
        statement:
          'Die Firma Sanitärbedarf Frieder & Hansen ist sechs Tage die Woche für Anfragen erreichbar.',
        solution: true,
        announcement:
          'Guten Tag bei der Firma Sanitärbedarf Frieder & Hansen. Für Bestellungen, Ersatzteile und telefonische Anfragen sind unsere Fachberater von Montag bis einschließlich Samstag, also an sechs Tagen der Woche, persönlich für Sie da.',
        evidenceQuote:
          'von Montag bis einschließlich Samstag, also an sechs Tagen der Woche, persönlich für Sie da',
        explanationDe:
          'Die Firma ist von Montag bis Samstag, also sechs Tage pro Woche, erreichbar.',
        explanationAr:
          'الشركة متاحة للاستفسارات من الاثنين إلى السبت أي ستة أيام في الأسبوع، لذا العبارة صحيحة.',
      },
      {
        number: 59,
        statement:
          'Bewohner des Musikerviertels müssen am Donnerstagnachmittag für zwei Stunden zu Hause bleiben.',
        solution: false,
        announcement:
          'Wichtige Mitteilung der Feuerwehr für das Musikerviertel: Am Donnerstagnachmittag wird auf einer Baustelle ein alter Blindgänger entschärft. Zwischen 14 und 16 Uhr müssen alle Bewohner ihre Wohnungen aus Sicherheitsgründen verlassen; niemand darf in diesen zwei Stunden zu Hause bleiben.',
        evidenceQuote:
          'müssen alle Bewohner ihre Wohnungen aus Sicherheitsgründen verlassen; niemand darf in diesen zwei Stunden zu Hause bleiben',
        explanationDe:
          'Die Bewohner müssen ihre Wohnungen verlassen und dürfen gerade nicht zu Hause bleiben.',
        explanationAr:
          'يجب على السكان إخلاء منازلهم لمدة ساعتين ولا يُسمح بالبقاء في المنزل، لذا العبارة خاطئة.',
      },
      {
        number: 60,
        statement:
          'Zum Valentinstag gibt es heute eine spezielle Beratung für Schmuck und Kosmetikartikel.',
        solution: false,
        announcement:
          'Herzlich willkommen im Einkaufszentrum Galeria! Passend zum heutigen Valentinstag bieten Ihnen unsere Floristen im Erdgeschoss eine kostenlose Stilberatung für individuelle Blumensträuße und Pralinengeschenke an. Die Abteilungen für Schmuck und Kosmetik arbeiten heute ohne spezielle Sonderberatung.',
        evidenceQuote:
          'Die Abteilungen für Schmuck und Kosmetik arbeiten heute ohne spezielle Sonderberatung',
        explanationDe:
          'Die spezielle Valentinstagsberatung gilt für Blumen und Pralinen, nicht für Schmuck und Kosmetik.',
        explanationAr:
          'الاستشارة الخاصة متعلقة بالزهور والشوكولاتة وليس بالمجوهرات ومستحضرات التجميل، لذا العبارة خاطئة.',
      },
    ],
  },
  {
    topicNumber: 44,
    tocTitle: 'Auf der Viktoriabrücke',
    subtitleAr: 'إعلانات ورسائل يومية 44 · جسر فيكتوريا وفاتورة الكهرباء',
    items: [
      {
        number: 56,
        statement:
          'Die nächtlichen Temperaturen gehen in der ganzen Region auf null Grad zurück.',
        solution: false,
        announcement:
          'Und hier der Nachtwetterbericht: Während es im Flachland und in den Städten mit sechs bis acht Grad recht mild bleibt, kühlt es lediglich in den höchsten Bergtälern kurz vor Sonnenaufgang stellenweise auf null Grad ab.',
        evidenceQuote:
          'Während es im Flachland und in den Städten mit sechs bis acht Grad recht mild bleibt',
        explanationDe:
          'Null Grad werden nur vereinzelt in den Bergtälern erreicht, nicht in der ganzen Region.',
        explanationAr:
          'تصل الحرارة إلى الصفر في بعض الوديان الجبلية فقط وليس في المنطقة بأكملها، لذا العبارة خاطئة.',
      },
      {
        number: 57,
        statement:
          'An der Abendkasse sind die Karten für das Konzert der Gruppe Sing Slow günstiger als im Vorverkauf.',
        solution: false,
        announcement:
          'Konzerttipp für Freitag: Die A-cappella-Gruppe Sing Slow tritt im Kulturforum auf. Sichern Sie sich Ihre Tickets am besten schon jetzt im Vorverkauf für 18 Euro, denn an der Abendkasse steigt der Preis auf 23 Euro.',
        evidenceQuote:
          'im Vorverkauf für 18 Euro, denn an der Abendkasse steigt der Preis auf 23 Euro',
        explanationDe:
          'An der Abendkasse sind die Karten teurer (23 €) als im Vorverkauf (18 €).',
        explanationAr:
          'التذاكر في شباك المساء أغلى (23 يورو) من البيع المسبق (18 يورو)، لذا العبارة خاطئة.',
      },
      {
        number: 58,
        statement:
          'Auf der Viktoriabrücke kann wegen Bauarbeiten stadteinwärts nur eine Fahrbahn genutzt werden.',
        solution: true,
        announcement:
          'Verkehrsdurchsage für die Stadt: Auf der Viktoriabrücke werden diese Woche die Fahrbahndecke und das Geländer saniert. In Richtung stadteinwärts steht wegen der Bauarbeiten daher nur eine einzige Fahrbahn zur Verfügung; bitte planen Sie mehr Zeit ein.',
        evidenceQuote:
          'In Richtung stadteinwärts steht wegen der Bauarbeiten daher nur eine einzige Fahrbahn zur Verfügung',
        explanationDe:
          'Stadteinwärts ist auf der Viktoriabrücke wegen der Baustelle nur eine Spur nutzbar.',
        explanationAr:
          'بسبب أعمال الصيانة على جسر فيكتوريا لا يتاح سوى مسار واحد باتجاه وسط المدينة، لذا العبارة صحيحة.',
      },
      {
        number: 59,
        statement:
          'Wenn man den Eindruck hat, man hat zu viel für den Strom bezahlt, wählt man die 2.',
        solution: true,
        announcement:
          'Willkommen beim Kundenservice Ihres Energieversorgers. Wenn Sie einen Umzug melden möchten, drücken Sie die 1. Haben Sie Fragen zu Ihrer Stromrechnung oder den Eindruck, dass Ihre Abrechnung zu hoch ausgefallen ist, wählen Sie bitte die 2 für unsere Rechnungsprüfung.',
        evidenceQuote:
          'oder den Eindruck, dass Ihre Abrechnung zu hoch ausgefallen ist, wählen Sie bitte die 2',
        explanationDe:
          'Bei einer vermutlich zu hohen Stromrechnung soll man die Taste 2 wählen.',
        explanationAr:
          'عند الاعتقاد بأن فاتورة الكهرباء مرتفعة أكثر من اللازم يجب اختيار الرقم 2، لذا العبارة صحيحة.',
      },
      {
        number: 60,
        statement:
          'Beim Fest in Bergheim finden Darbietungen von internationalen Theatergruppen statt.',
        solution: false,
        announcement:
          'Veranstaltungshinweis für Bergheim: Beim diesjährigen Heimatfest am Wochenende stehen das traditionelle Handwerk, Blaskapellen aus den Nachbardörfern und zwei lokale Laientheatergruppen aus dem Kreis auf dem Programm. Internationale Ensembles sind in diesem Jahr nicht eingeladen.',
        evidenceQuote:
          'Internationale Ensembles sind in diesem Jahr nicht eingeladen',
        explanationDe:
          'Es treten nur lokale Gruppen auf, keine internationalen Theatergruppen.',
        explanationAr:
          'تشارك فرق محلية فقط ولا توجد فرق مسرحية دولية هذا العام، لذا العبارة خاطئة.',
      },
    ],
  },
  {
    topicNumber: 45,
    tocTitle: 'Die Buchpräsentation',
    subtitleAr: 'إعلانات ورسائل يومية 45 · تقديم الكتاب وجولات حديقة الحيوان',
    items: [
      {
        number: 56,
        statement:
          'Die Buchpräsentation beginnt laut Programm in 30 Minuten.',
        solution: true,
        announcement:
          'Liebe Gäste unserer Buchhandlung, eine kurze Durchsage: Es ist jetzt genau 18 Uhr 30. Laut unserem Abendprogramm beginnt um 19 Uhr, also in exakt dreißig Minuten, die mit Spannung erwartete Buchpräsentation im ersten Obergeschoss. Nehmen Sie gern schon Platz.',
        evidenceQuote:
          'Laut unserem Abendprogramm beginnt um 19 Uhr, also in exakt dreißig Minuten, die mit Spannung erwartete Buchpräsentation',
        explanationDe:
          'Die Buchpräsentation startet laut Programm genau in 30 Minuten.',
        explanationAr:
          'يبدأ حفل تقديم الكتاب بحسب البرنامج بعد ثلاثين دقيقة بالضبط، لذا العبارة صحيحة.',
      },
      {
        number: 57,
        statement:
          'Patienten, die zu einer Nachbehandlung kommen, werden zu Schalter 3 gebeten.',
        solution: false,
        announcement:
          'Information in der Ambulanz: Neue Patientinnen und Patienten melden sich bitte zur Erstaufnahme an Schalter 3. Alle Patienten, die heute zu einer Kontrolluntersuchung oder Nachbehandlung kommen, gehen bitte direkt weiter zu Schalter 1 im hinteren Flur.',
        evidenceQuote:
          'Alle Patienten, die heute zu einer Kontrolluntersuchung oder Nachbehandlung kommen, gehen bitte direkt weiter zu Schalter 1',
        explanationDe:
          'Patienten zur Nachbehandlung sollen zu Schalter 1, nicht zu Schalter 3.',
        explanationAr:
          'يُطلب من مرضى المتابعة التوجه إلى الشباك رقم 1 وليس الشباك 3، لذا العبارة خاطئة.',
      },
      {
        number: 58,
        statement:
          'Dienstags gibt es für einen Friseurbesuch zu Hause ein Sonderangebot.',
        solution: false,
        announcement:
          'Willkommen beim mobilen Friseurdienst SchnittMobil. Wir kommen gern direkt zu Ihnen nach Hause! Bitte beachten Sie, dass unser günstiger Dienstag-Spartarif mit zwanzig Prozent Rabatt ausschließlich bei einem Besuch in unserem Salon in der Hauptstraße gilt und nicht für Hausbesuche.',
        evidenceQuote:
          'ausschließlich bei einem Besuch in unserem Salon in der Hauptstraße gilt und nicht für Hausbesuche',
        explanationDe:
          'Das Dienstags-Sonderangebot gilt nur im Salon, nicht für Besuche zu Hause.',
        explanationAr:
          'عرض يوم الثلاثاء يسري في الصالون فقط ولا يشمل الزيارات المنزلية، لذا العبارة خاطئة.',
      },
      {
        number: 59,
        statement: 'Die Führungen im Tierpark beginnen in der Kassazone.',
        solution: true,
        announcement:
          'Liebe Besucherinnen und Besucher des Tierparks! Um 14 Uhr starten wieder unsere kostenlosen Themenführungen zu den Bären und Greifvögeln. Alle Teilnehmer treffen sich bitte fünf Minuten vorher in der Kassazone am Haupteingang, wo die Führungen beginnen.',
        evidenceQuote:
          'in der Kassazone am Haupteingang, wo die Führungen beginnen',
        explanationDe:
          'Treffpunkt und Start der Tierparkführungen ist die Kassazone.',
        explanationAr:
          'تبدأ الجولات الإرشادية في حديقة الحيوان من منطقة صناديق التذاكر، لذا العبارة صحيحة.',
      },
      {
        number: 60,
        statement: 'Die Besucher werden zum Mitmachen eingeladen.',
        solution: true,
        announcement:
          'Herzlich willkommen auf der Mitmach-Bühne unseres Straßenfestes! Gleich startet unser großer Trommel- und Tanzworkshop. Zuschauen ist schön, aber noch schöner ist es aktiv: Alle Besucher jeden Alters sind herzlich eingeladen, direkt auf die Fläche zu kommen und selbst mitzumachen!',
        evidenceQuote:
          'Alle Besucher jeden Alters sind herzlich eingeladen, direkt auf die Fläche zu kommen und selbst mitzumachen',
        explanationDe:
          'Die Ansage lädt alle Besucher ausdrücklich zum Mitmachen ein.',
        explanationAr:
          'تدعو الإذاعة جميع الزوار صراحةً إلى المشاركة الفعّالة بأنفسهم، لذا العبارة صحيحة.',
      },
    ],
  },
  {
    topicNumber: 46,
    tocTitle: 'Konzert ist am 29 Mai',
    subtitleAr: 'إعلانات ورسائل يومية 46 · حفل 29 مايو ودورات الكبار والأطفال',
    items: [
      {
        number: 56,
        statement: 'Ein Konzert ist am 29. Mai in Frankfurt.',
        solution: false,
        announcement:
          'Tournee-Update für Popfans: Die Band Lichtblick kommt im Frühjahr auf Deutschlandtour. Das für den 29. Mai geplante Konzert findet allerdings nicht in Frankfurt statt, sondern in Köln; in Frankfurt gastiert die Band erst am 5. Juni.',
        evidenceQuote:
          'Das für den 29. Mai geplante Konzert findet allerdings nicht in Frankfurt statt, sondern in Köln',
        explanationDe:
          'Am 29. Mai spielt die Band in Köln, nicht in Frankfurt.',
        explanationAr:
          'حفل 29 مايو يقام في كولونيا وليس في فرانكفورت، لذلك العبارة خاطئة.',
      },
      {
        number: 57,
        statement: 'Wir können am Nachmittag die Firma anrufen.',
        solution: false,
        announcement:
          'Guten Tag, Sie haben den Anschluss der Druckerei Becker erreicht. Wegen einer Betriebsfeier am heutigen Nachmittag sind unsere Büros ab 12 Uhr 30 nicht mehr besetzt. Telefonisch erreichen Sie uns wieder morgen früh ab 8 Uhr.',
        evidenceQuote:
          'Wegen einer Betriebsfeier am heutigen Nachmittag sind unsere Büros ab 12 Uhr 30 nicht mehr besetzt',
        explanationDe:
          'Am Nachmittag ist die Firma wegen einer Betriebsfeier telefonisch nicht erreichbar.',
        explanationAr:
          'المكاتب مغلقة بعد الظهر بسبب احتفال الشركة ولا يمكن الاتصال بها، لذا العبارة خاطئة.',
      },
      {
        number: 58,
        statement: 'Der Kurs für Erwachsene kostet 280 Euro.',
        solution: true,
        announcement:
          'Willkommen bei der Segelschule Seebrise. Unsere einwöchigen Grundkurse starten jeden Montag. Für Jugendliche berechnen wir 190 Euro, während der komplette Praxis- und Theoriekurs für Erwachsene genau 280 Euro inklusive Prüfungsgebühr kostet.',
        evidenceQuote:
          'während der komplette Praxis- und Theoriekurs für Erwachsene genau 280 Euro inklusive Prüfungsgebühr kostet',
        explanationDe:
          'Die Ansage nennt exakt 280 Euro als Preis für den Erwachsenenkurs.',
        explanationAr:
          'تبلغ تكلفة الدورة المخصصة للبالغين 280 يورو بالضبط، لذا العبارة صحيحة.',
      },
      {
        number: 59,
        statement: 'Es gibt auch Programme für Kinder.',
        solution: true,
        announcement:
          'Freizeittipp für das Museumsuferfest: Neben Führungen und Konzerten für Erwachsene haben die Organisatoren auch ein eigenes, buntes Kinderprogramm mit Malzelt, Schatzsuche und Märchenerzählern vorbereitet.',
        evidenceQuote:
          'haben die Organisatoren auch ein eigenes, buntes Kinderprogramm mit Malzelt, Schatzsuche und Märchenerzählern vorbereitet',
        explanationDe:
          'Für Kinder gibt es ein eigenes abwechslungsreiches Programm.',
        explanationAr:
          'توجد أيضاً برامج متنوعة مخصصة للأطفال ضمن المهرجان، لذا العبارة صحيحة.',
      },
      {
        number: 60,
        statement: 'Die Veranstaltung findet am Sonntag statt.',
        solution: false,
        announcement:
          'Terminhinweis des Kulturvereins: Unsere lange Filmnacht im Schlosshof findet wegen des erwarteten Regens am Wochenende bereits einen Tag früher statt, nämlich am Samstagabend ab 20 Uhr; am Sonntag gibt es keine Vorführung.',
        evidenceQuote:
          'nämlich am Samstagabend ab 20 Uhr; am Sonntag gibt es keine Vorführung',
        explanationDe:
          'Die Veranstaltung läuft am Samstagabend, nicht am Sonntag.',
        explanationAr:
          'تقام الفعالية مساء السبت ولا يوجد عرض يوم الأحد، لذا العبارة خاطئة.',
      },
    ],
  },
  {
    topicNumber: 47,
    tocTitle: 'Autobahn A4 / 50 cent',
    subtitleAr: 'إعلانات ورسائل يومية 47 · الطريق السريع A4 وتذاكر السينما',
    items: [
      {
        number: 56,
        statement: 'Auf der Autobahn A4 ist nur eine Fahrspur gesperrt.',
        solution: true,
        announcement:
          'Aktuelle Verkehrsinfo für Sachsen: Auf der Autobahn A4 zwischen Dresden und Chemnitz muss wegen Leitplankenarbeiten kurzfristig eine Fahrspur gesperrt werden. Die beiden übrigen Spuren bleiben frei befahrbar.',
        evidenceQuote:
          'muss wegen Leitplankenarbeiten kurzfristig eine Fahrspur gesperrt werden. Die beiden übrigen Spuren bleiben frei befahrbar',
        explanationDe:
          'Es ist tatsächlich nur eine Fahrspur auf der A4 gesperrt.',
        explanationAr:
          'أُغلق مسار واحد فقط على الطريق السريع A4 وبقي المساران الآخران مفتوحين، لذا العبارة صحيحة.',
      },
      {
        number: 57,
        statement:
          'Das Sommer Sonnen-Festival beginnt am Samstag um 21 Uhr.',
        solution: false,
        announcement:
          'Musiktipp für das Wochenende: Das Sommer-Sonnen-Festival am Badesee startet am Samstag bereits um 15 Uhr nachmittags mit regionalen Nachwuchsbands. Um 21 Uhr tritt lediglich der letzte Hauptact des Abends auf.',
        evidenceQuote:
          'startet am Samstag bereits um 15 Uhr nachmittags mit regionalen Nachwuchsbands',
        explanationDe:
          'Das Festival beginnt schon um 15 Uhr, nicht erst um 21 Uhr.',
        explanationAr:
          'يبدأ المهرجان الساعة 15:00 عصراً وليس الساعة 21:00، لذا العبارة خاطئة.',
      },
      {
        number: 58,
        statement:
          'Kinder unter 14 Jahren zahlen weniger für den Kinobesuch.',
        solution: true,
        announcement:
          'Willkommen an der Programmansage des Capitol Kinos! Eine reguläre Eintrittskarte kostet bei uns 11 Euro. Für Kinder unter vierzehn Jahren bieten wir in allen Nachmittags- und Abendvorstellungen einen ermäßigten Kinderpreis von nur 6 Euro 50 an.',
        evidenceQuote:
          'Für Kinder unter vierzehn Jahren bieten wir in allen Nachmittags- und Abendvorstellungen einen ermäßigten Kinderpreis von nur 6 Euro 50 an',
        explanationDe:
          'Kinder unter 14 Jahren zahlen einen deutlich niedrigeren Eintrittspreis.',
        explanationAr:
          'يدفع الأطفال دون سن 14 عاماً سعراً مخفضاً لتذكرة السينما، لذا العبارة صحيحة.',
      },
      {
        number: 59,
        statement: 'Der Zug nach Hamburg hat 15 Minuten Verspätung.',
        solution: false,
        announcement:
          'Bahnhofsdurchsage auf Gleis 8: Der ICE 682 nach Hamburg Hauptbahnhof hatte ursprünglich 15 Minuten Verspätung angekündigt, konnte unterwegs aber Zeit aufholen und fährt heute nun voraussichtlich 35 Minuten später ab als geplant.',
        evidenceQuote:
          'fährt heute nun voraussichtlich 35 Minuten später ab als geplant',
        explanationDe:
          'Die aktuelle Verspätung beträgt 35 Minuten, nicht 15 Minuten.',
        explanationAr:
          'تأخر القطار المتجه إلى هامبورغ أصبح 35 دقيقة وليس 15 دقيقة، لذا العبارة خاطئة.',
      },
      {
        number: 60,
        statement: 'Die Teilnahme am Gewinnspiel kostet 50 Cent.',
        solution: true,
        announcement:
          'Rufen Sie jetzt an bei unserem Radio-Quiz und gewinnen Sie eine Städtereise nach Rom! Die Teilnahme erfolgt über unsere Telefon-Hotline; jeder Anruf aus dem deutschen Festnetz kostet einmalig genau 50 Cent.',
        evidenceQuote:
          'jeder Anruf aus dem deutschen Festnetz kostet einmalig genau 50 Cent',
        explanationDe:
          'Ein Anruf zur Teilnahme am Gewinnspiel kostet 50 Cent.',
        explanationAr:
          'تكلفة الاتصال للمشاركة في المسابقة هي 50 سنتاً بالفعل، لذا العبارة صحيحة.',
      },
    ],
  },
  {
    topicNumber: 48,
    tocTitle: 'Beim Klassik-Radio',
    subtitleAr: 'إعلانات ورسائل يومية 48 · إذاعة الكلاسيك ومهرجان الصيف (نسخة 2)',
    items: [
      {
        number: 56,
        statement:
          'Beim Klassik-Radio kann man Karten für ein Konzert in Frankfurt gewinnen.',
        solution: true,
        announcement:
          'Willkommen bei Klassik-Radio! In unserer heutigen Mittagssendung verlosen wir unter allen Hörern, die unser Musikrätsel lösen, fünfmal zwei Eintrittskarten für das Sinfoniekonzert am kommenden Freitag in Frankfurt.',
        evidenceQuote:
          'verlosen wir unter allen Hörern, die unser Musikrätsel lösen, fünfmal zwei Eintrittskarten für das Sinfoniekonzert am kommenden Freitag in Frankfurt',
        explanationDe:
          'Bei Klassik-Radio kann man Konzertkarten für Frankfurt gewinnen.',
        explanationAr:
          'يمكن الفوز بتذاكر حفل موسيقي في فرانكفورت عبر مسابقة إذاعة الكلاسيك، لذا العبارة صحيحة.',
      },
      {
        number: 57,
        statement:
          'Für den Engelberg-Lauf in Miltenberg ist eine frühzeitige Anmeldung erforderlich.',
        solution: false,
        announcement:
          'Laufevent in Miltenberg: Am Wochenende steigt wieder der Engelberg-Lauf. Eine frühzeitige Anmeldung Wochen im Voraus ist nicht nötig; Läufer können sich ganz unkompliziert noch am Wettkampftag morgens direkt am Start registrieren.',
        evidenceQuote:
          'Eine frühzeitige Anmeldung Wochen im Voraus ist nicht nötig; Läufer können sich ganz unkompliziert noch am Wettkampftag morgens direkt am Start registrieren',
        explanationDe:
          'Eine frühzeitige Anmeldung ist nicht erforderlich.',
        explanationAr:
          'لا يشترط التسجيل المبكر بل يمكن التسجيل صباح يوم السباق، لذا العبارة خاطئة.',
      },
      {
        number: 58,
        statement:
          'Der Radiosender Bayern 1 informiert auf seiner Website über das Sommernachtsfest.',
        solution: true,
        announcement:
          'Hinweis von Bayern 1: Alle Details zum großen Sommernachtsfest, einschließlich Parkmöglichkeiten, Bühnenzeiten und Einlassregeln, hat unsere Redaktion ab sofort ausführlich auf der Bayern-1-Website veröffentlicht.',
        evidenceQuote:
          'hat unsere Redaktion ab sofort ausführlich auf der Bayern-1-Website veröffentlicht',
        explanationDe:
          'Bayern 1 stellt alle Infos zum Sommernachtsfest auf seiner Website bereit.',
        explanationAr:
          'تقدم إذاعة بايرن 1 جميع تفاصيل مهرجان ليلة الصيف على موقعها الإلكتروني، لذا العبارة صحيحة.',
      },
      {
        number: 59,
        statement:
          'Auf der A3 hat es in der Nähe von Erlangen einen Unfall gegeben.',
        solution: false,
        announcement:
          'Verkehrsmeldung auf der A3 bei Erlangen: Hier kommt es aktuell zu zähfließendem Verkehr wegen einer Wanderbaustelle der Straßenmeisterei. Ein Unfall liegt auf diesem Streckenabschnitt nicht vor.',
        evidenceQuote:
          'Ein Unfall liegt auf diesem Streckenabschnitt nicht vor',
        explanationDe:
          'Der Stau bei Erlangen entsteht durch eine Baustelle, nicht durch einen Unfall.',
        explanationAr:
          'الازدحام بسبب ورشة متنقلة ولا يوجد أي حادث مروري، لذا العبارة خاطئة.',
      },
      {
        number: 60,
        statement:
          'Funk-Mobil bietet Dienstleistungen für Autofahrer an.',
        solution: false,
        announcement:
          'Hier ist Funk-Mobil, Ihr Partner für günstige Mobilfunkverträge und Prepaid-Karten. Wir betreuen Privatkunden rund um Handy und Tablet; Kfz-Services oder Leistungen für Autofahrer bieten wir nicht an.',
        evidenceQuote:
          'Kfz-Services oder Leistungen für Autofahrer bieten wir nicht an',
        explanationDe:
          'Funk-Mobil bietet nur Mobilfunktarife an, keine Dienste für Autofahrer.',
        explanationAr:
          'لا تقدم الشركة خدمات لسائقي السيارات بل عقود هواتف محمولة فقط، لذا العبارة خاطئة.',
      },
    ],
  },
  {
    topicNumber: 49,
    tocTitle: 'Open-Air-Kino',
    subtitleAr: 'إعلانات ورسائل يومية 49 · السينما المفتوحة والباص إلى المطار',
    items: [
      {
        number: 56,
        statement:
          'Das Open-Air-Kino zeigt im Juli an jedem Wochentag einen Film.',
        solution: false,
        announcement:
          'Sommertipp für Filmfans: Unser beliebtes Open-Air-Kino im Schlosspark läuft den gesamten Juli hindurch. Vorgeführt werden aktuelle Filme jeweils von Donnerstag bis Sonntag nach Einbruch der Dunkelheit; montags bis mittwochs bleibt die Leinwand dunkel.',
        evidenceQuote:
          'montags bis mittwochs bleibt die Leinwand dunkel',
        explanationDe:
          'Montags bis mittwochs laufen keine Filme, also nicht an jedem Wochentag.',
        explanationAr:
          'لا تُعرض أفلام من الاثنين حتى الأربعاء، لذا لا توجد عروض في كل يوم من أيام الأسبوع.',
      },
      {
        number: 57,
        statement:
          'Zum Flughafen muss man am Westkreuz in einen Bus umsteigen.',
        solution: true,
        announcement:
          'Wichtige Durchsage der S-Bahn: Wegen Bauarbeiten auf der Flughafenstrecke endet die S-Bahn-Linie S9 heute bereits an der Station Westkreuz. Fahrgäste mit dem Ziel Flughafen müssen dort bitte in den bereitstehenden Ersatzbus umsteigen.',
        evidenceQuote:
          'Fahrgäste mit dem Ziel Flughafen müssen dort bitte in den bereitstehenden Ersatzbus umsteigen',
        explanationDe:
          'Wegen der Bauarbeiten muss man am Westkreuz in den Bus zum Flughafen umsteigen.',
        explanationAr:
          'للوصول إلى المطار يجب تبديل القطار إلى الحافلة البديلة في محطة Westkreuz، لذا العبارة صحيحة.',
      },
      {
        number: 58,
        statement:
          'In akuten Notfällen soll man zur Vertretungspraxis gehen.',
        solution: false,
        announcement:
          'Sie haben die Hausarztpraxis Dr. Weber erreicht. Wir befinden uns bis Freitag im Urlaub. Für normale Rezepte und leichte Beschwerden wenden Sie sich bitte an unsere Vertretungspraxis in der Marktstraße. In akuten oder lebensbedrohlichen Notfällen rufen Sie bitte sofort den Rettungsdienst unter 112 oder fahren direkt in die Notaufnahme des Klinikums.',
        evidenceQuote:
          'In akuten oder lebensbedrohlichen Notfällen rufen Sie bitte sofort den Rettungsdienst unter 112 oder fahren direkt in die Notaufnahme des Klinikums',
        explanationDe:
          'In akuten Notfällen soll man nicht zur Vertretungspraxis, sondern die 112 rufen oder in die Notaufnahme fahren.',
        explanationAr:
          'في الحالات الطارئة الحادة يُطلب الاتصال بالإسعاف 112 أو التوجه للطوارئ وليس للعيادة البديلة، لذا العبارة خاطئة.',
      },
      {
        number: 59,
        statement:
          'Die Abgabe von Bücherspenden ist nur von Montag bis Freitag möglich.',
        solution: false,
        announcement:
          'Mitteilung der Stadtbücherei: Für unseren großen Bücherbasar freuen wir uns über gut erhaltene Romane und Sachbücher. Sie können Ihre Bücherspenden nicht nur unter der Woche, sondern auch jeden Samstagvormittag zwischen 9 und 13 Uhr bei uns abgeben.',
        evidenceQuote:
          'sondern auch jeden Samstagvormittag zwischen 9 und 13 Uhr bei uns abgeben',
        explanationDe:
          'Bücherspenden werden auch samstags angenommen, nicht nur von Montag bis Freitag.',
        explanationAr:
          'يمكن تسليم التبرعات بالكتب صباح السبت أيضاً وليس فقط من الاثنين للجمعة، لذا العبارة خاطئة.',
      },
      {
        number: 60,
        statement: 'Auf der A8 ist vor allem abends mit Stau zu rechnen.',
        solution: false,
        announcement:
          'Verkehrsprognose für die A8 München Richtung Salzburg: Am Samstag beginnt die Hauptreisewelle sehr früh. Der stärkste Stau wird zwischen sieben Uhr morgens und dem frühen Nachmittag erwartet; gegen Abend entspannt sich die Lage auf der gesamten Strecke deutlich.',
        evidenceQuote:
          'Der stärkste Stau wird zwischen sieben Uhr morgens und dem frühen Nachmittag erwartet; gegen Abend entspannt sich die Lage auf der gesamten Strecke deutlich',
        explanationDe:
          'Der Stau tritt vor allem morgens und mittags auf, abends entspannt sich der Verkehr.',
        explanationAr:
          'يتركز الازدحام صباحاً وظهراً بينما تخف الحركة مساءً، لذلك العبارة خاطئة.',
      },
    ],
  },
  {
    topicNumber: 50,
    tocTitle: 'Aktionstag',
    subtitleAr: 'إعلانات ورسائل يومية 50 · يوم الفعاليات ونادي الملاكمة',
    items: [
      {
        number: 56,
        statement:
          'Interessierte können beim Aktionstag Aufgaben unverbindlich ausprobieren.',
        solution: true,
        announcement:
          'Veranstaltungshinweis unserer Gemeinde: Beim diesjährigen sozialen Aktionstag öffnen über zwanzig gemeinnützige Vereine ihre Türen. Interessierte können sich direkt vor Ort informieren und verschiedene Aufgaben ganz ohne Verpflichtung unverbindlich ausprobieren.',
        evidenceQuote:
          'verschiedene Aufgaben ganz ohne Verpflichtung unverbindlich ausprobieren',
        explanationDe:
          'Beim Aktionstag lassen sich Aufgaben unverbindlich ausprobieren.',
        explanationAr:
          'يمكن للمهتمين تجربة المهام دون أي التزام خلال يوم الفعاليات، لذا العبارة صحيحة.',
      },
      {
        number: 57,
        statement:
          'Die Akrobatik-Vorführung fällt wegen des starken Windes komplett aus.',
        solution: false,
        announcement:
          'Durchsage auf dem Stadtfest: Wegen der frischen Windböen können unsere Hochseilartisten heute leider nicht auf dem großen Außenplatz auftreten. Die Akrobatik-Vorführung fällt aber nicht aus, sondern findet um 16 Uhr trocken und windgeschützt in der angrenzenden Mehrzweckhalle statt.',
        evidenceQuote:
          'Die Akrobatik-Vorführung fällt aber nicht aus, sondern findet um 16 Uhr trocken und windgeschützt in der angrenzenden Mehrzweckhalle statt',
        explanationDe:
          'Die Vorführung fällt nicht aus, sondern wird in die Mehrzweckhalle verlegt.',
        explanationAr:
          'لن يُلغى العرض الأكروباتي بل سيُنقل إلى القاعة المغلقة، لذلك العبارة خاطئة.',
      },
      {
        number: 58,
        statement:
          'In dem Beitrag wird vor der Nutzung von Passwort-Managern gewarnt.',
        solution: false,
        announcement:
          'Unser Digital-Tipp heute: Immer wieder werden einfache Kennwörter gehackt. Unsere Sicherheitsexperten raten daher im heutigen Beitrag ausdrücklich zur Verwendung moderner Passwort-Manager, da diese jedes Konto zuverlässig mit einem eigenen starken Passwort absichern.',
        evidenceQuote:
          'raten daher im heutigen Beitrag ausdrücklich zur Verwendung moderner Passwort-Manager',
        explanationDe:
          'Der Beitrag empfiehlt Passwort-Manager ausdrücklich und warnt nicht vor ihnen.',
        explanationAr:
          'يشجع التقرير بوضوح على استخدام برامج إدارة كلمات المرور ولا يحذر منها، لذا العبارة خاطئة.',
      },
      {
        number: 59,
        statement:
          'Besuchern wird empfohlen, ihr Auto am Nordeingang des Parks abzustellen.',
        solution: false,
        announcement:
          'Parkinfo zum Parkfest: Der Parkplatz am Nordeingang ist heute vollständig für Einsatzfahrzeuge und Künstler gesperrt. Wir empfehlen allen Autofahrern, stattdessen das große Parkhaus am Südbahnhof zu nutzen.',
        evidenceQuote:
          'Der Parkplatz am Nordeingang ist heute vollständig für Einsatzfahrzeuge und Künstler gesperrt',
        explanationDe:
          'Am Nordeingang dürfen Besucher nicht parken; empfohlen wird das Parkhaus am Südbahnhof.',
        explanationAr:
          'الموقف عند المدخل الشمالي مغلق للزوار ويُنصح باستخدام مرآب المحطة الجنوبية، لذا العبارة خاطئة.',
      },
      {
        number: 60,
        statement:
          'Für das Probetraining im Box-Club muss man sich vorher anmelden.',
        solution: false,
        announcement:
          'Hallo, hier ist der Box-Club Ringfrei! Lust auf ein intensives Workout? Jeden Dienstag und Donnerstag um 18 Uhr bieten wir ein kostenloses Probetraining an. Eine vorherige Anmeldung ist überhaupt nicht nötig: Pack einfach Sportkleidung ein und komm spontan vorbei!',
        evidenceQuote:
          'Eine vorherige Anmeldung ist überhaupt nicht nötig: Pack einfach Sportkleidung ein und komm spontan vorbei',
        explanationDe:
          'Man kann spontan ohne vorherige Anmeldung zum Probetraining kommen.',
        explanationAr:
          'لا حاجة للتسجيل المسبق إذ يمكن الحضور عفوياً مباشرة إلى التدريب التجريبي، لذا العبارة خاطئة.',
      },
    ],
  },
  {
    topicNumber: 51,
    tocTitle: 'Klavierkonzert',
    subtitleAr: 'إعلانات ورسائل يومية 51 · حفل البيانو والحديقة النباتية',
    items: [
      {
        number: 56,
        statement:
          'Festivalbesucher erhalten beim Vorzeigen ihres Tickets Rabatt auf Bus und Bahn.',
        solution: false,
        announcement:
          'Verkehrsinfo zum Open-Air-Festival am See: Bitte denken Sie daran, sich vor dem Einsteigen einen regulären Fahrschein zu lösen. Die Festival-Eintrittskarte beinhaltet in diesem Jahr leider weder freie Fahrt noch einen Rabatt für Busse und Bahnen.',
        evidenceQuote:
          'beinhaltet in diesem Jahr leider weder freie Fahrt noch einen Rabatt für Busse und Bahnen',
        explanationDe:
          'Mit dem Festivalticket gibt es keinen Rabatt auf Bus und Bahn.',
        explanationAr:
          'تذكرة المهرجان لا تمنح خصماً على الحافلات أو القطارات هذا العام، لذا العبارة خاطئة.',
      },
      {
        number: 57,
        statement:
          'Das Klavierkonzert am 3. Juli findet wegen einer Erkrankung der Künstler nicht statt.',
        solution: false,
        announcement:
          'Kulturmeldung aus dem Konzerthaus: Gute Nachrichten für alle Kartenbesitzer! Obwohl einer der ursprünglich angekündigten Pianisten erkrankt ist, findet das Klavierkonzert am 3. Juli wie geplant statt, da ein international gefeierter Gastpianist aus Prag kurzfristig einspringt.',
        evidenceQuote:
          'findet das Klavierkonzert am 3. Juli wie geplant statt, da ein international gefeierter Gastpianist aus Prag kurzfristig einspringt',
        explanationDe:
          'Das Konzert fällt nicht aus, sondern findet mit einem Ersatzpianisten wie geplant statt.',
        explanationAr:
          'يُقام حفل البيانو في موعده يوم 3 يوليو بمشاركة عازف بديل ولن يُلغى، لذا العبارة خاطئة.',
      },
      {
        number: 58,
        statement:
          'Im Botanischen Garten gibt es am Sonntag Tipps zur Pflege von Obstbäumen.',
        solution: true,
        announcement:
          'Gartentipp für Sonntag: Der Botanische Garten lädt Hobbygärtner zu einem praxisnahen Thementag ein. Zwischen 11 und 16 Uhr zeigen unsere Gärtnermeister vor Ort, wie man Obstbäume richtig schneidet und das ganze Jahr über gesund pflegt.',
        evidenceQuote:
          'zeigen unsere Gärtnermeister vor Ort, wie man Obstbäume richtig schneidet und das ganze Jahr über gesund pflegt',
        explanationDe:
          'Am Sonntag gibt es im Botanischen Garten tatsächlich Pflegetipps für Obstbäume.',
        explanationAr:
          'تُقدَّم يوم الأحد في الحديقة النباتية نصائح عملية للعناية بأشجار الفاكهة، لذا العبارة صحيحة.',
      },
      {
        number: 59,
        statement:
          'Die Sonderausstellung im Museum zeigt historische Arbeitskleidung aus Leder.',
        solution: false,
        announcement:
          'Ausstellungstipp im Stadtmuseum: Unsere neue Sonderausstellung widmet sich der Geschichte des Schuhmacher- und Sattlerhandwerks. Ausgestellt sind ausschließlich historische Werkzeuge, Nähmaschinen und Entwurfszeichnungen; Kleidungsstücke aus Leder sind nicht Teil der Sammlung.',
        evidenceQuote:
          'Kleidungsstücke aus Leder sind nicht Teil der Sammlung',
        explanationDe:
          'Es werden Werkzeuge und Zeichnungen gezeigt, keine historische Arbeitskleidung aus Leder.',
        explanationAr:
          'لا يضم المعرض ملابس عمل جلدية بل أدوات ورسومات تاريخية فقط، لذا العبارة خاطئة.',
      },
      {
        number: 60,
        statement:
          'Die A6 ist zwischen Baden-Baden und Rastatt in beide Richtungen gesperrt.',
        solution: false,
        announcement:
          'Verkehrsfunk Südwest: Auf der A5 zwischen Baden-Baden und Rastatt gibt es wegen einer Fahrbahnsanierung nur eine einspurige Baustelle Richtung Norden. Die A6 verläuft deutlich weiter nördlich und ist im gesamten Abschnitt frei befahrbar; eine Vollsperrung in beide Richtungen besteht nicht.',
        evidenceQuote:
          'eine Vollsperrung in beide Richtungen besteht nicht',
        explanationDe:
          'Weder die A6 noch der Abschnitt zwischen Baden-Baden und Rastatt sind in beide Richtungen gesperrt.',
        explanationAr:
          'لا يوجد إغلاق في الاتجاهين على الطريق A6، لذلك العبارة خاطئة.',
      },
    ],
  },
  {
    topicNumber: 52,
    tocTitle: 'Süddeutschland',
    subtitleAr: 'إعلانات ورسائل يومية 52 · ثلوج جنوب ألمانيا والمدينة القديمة',
    items: [
      {
        number: 56,
        statement: 'Morgen wird in Süddeutschland mit Neuschnee gerechnet.',
        solution: true,
        announcement:
          'Aktueller Winterwetterbericht: Über Nacht erreicht eine Kaltfront den Süden der Republik. Daher muss morgen in ganz Süddeutschland oberhalb von vierhundert Metern mit ergiebigem Neuschnee und glatten Straßen gerechnet werden.',
        evidenceQuote:
          'muss morgen in ganz Süddeutschland oberhalb von vierhundert Metern mit ergiebigem Neuschnee und glatten Straßen gerechnet werden',
        explanationDe:
          'Für morgen wird in Süddeutschland tatsächlich Neuschnee vorhergesagt.',
        explanationAr:
          'تتوقع النشرة الجوية تساقط ثلوج جديدة غداً في جنوب ألمانيا، لذا العبارة صحيحة.',
      },
      {
        number: 57,
        statement:
          'Die Polizei sucht Kinder, die von zu Hause geflohen sind.',
        solution: false,
        announcement:
          'Polizeidurchsage vom Stadtfest: Zwei kleine Geschwister haben sich im Menschengewühl beim Karussell von ihren Eltern getrennt und warten nun wohlbehalten am Polizeistand neben dem Rathaus. Die Eltern der beiden Kinder werden gebeten, sich dort zu melden.',
        evidenceQuote:
          'haben sich im Menschengewühl beim Karussell von ihren Eltern getrennt und warten nun wohlbehalten am Polizeistand',
        explanationDe:
          'Die Kinder sind nicht von zu Hause geflohen, sondern warten sicher am Polizeistand auf ihre Eltern.',
        explanationAr:
          'الأطفال لم يهربوا من المنزل بل ضاعوا في الزحام وينتظرون ذويهم بأمان عند نقطة الشرطة، لذا العبارة خاطئة.',
      },
      {
        number: 58,
        statement:
          'Samstags gibt es bei der Firma telefonische Beratung.',
        solution: false,
        announcement:
          'Sie haben die Service-Hotline der Küchenwelt Nord erreicht. Unsere Berater nehmen Ihre Anrufe montags bis freitags von 9 bis 18 Uhr entgegen. Am Samstag sind zwar unsere Ausstellungsräume geöffnet, unsere telefonische Beratung bleibt an Samstagen jedoch geschlossen.',
        evidenceQuote:
          'unsere telefonische Beratung bleibt an Samstagen jedoch geschlossen',
        explanationDe:
          'Samstags ist die telefonische Beratung geschlossen.',
        explanationAr:
          'تُغلق الاستشارة الهاتفية أيام السبت، لذلك العبارة خاطئة.',
      },
      {
        number: 59,
        statement:
          'Besucher können problemlos mit dem Auto in die Altstadt fahren.',
        solution: false,
        announcement:
          'Verkehrsmeldung zum historischen Altstadtmarkt: Wegen der zahlreichen Marktstände und des hohen Fußgängeraufkommens bleibt die gesamte Altstadt heute für den privaten Autoverkehr komplett gesperrt. Bitte nutzen Sie die Park-and-Ride-Plätze am Stadtrand.',
        evidenceQuote:
          'bleibt die gesamte Altstadt heute für den privaten Autoverkehr komplett gesperrt',
        explanationDe:
          'Die Altstadt ist für Autos gesperrt, man kann dort nicht problemlos hineinfahren.',
        explanationAr:
          'المدينة القديمة مغلقة بالكامل أمام السيارات الخاصة اليوم، لذا العبارة خاطئة.',
      },
      {
        number: 60,
        statement: 'Die historische Bahn fährt im Dezember nach Plan.',
        solution: false,
        announcement:
          'Mitteilung des Eisenbahnvereins: Aufgrund unerwarteter Reparaturen an der historischen Dampflokomotive müssen leider sämtliche Nikolaus- und Sonderfahrten der historischen Bahn im gesamten Dezember ausfallen. Der Betrieb startet erst wieder im Frühling.',
        evidenceQuote:
          'müssen leider sämtliche Nikolaus- und Sonderfahrten der historischen Bahn im gesamten Dezember ausfallen',
        explanationDe:
          'Die historische Bahn fällt im Dezember wegen Reparaturen komplett aus.',
        explanationAr:
          'أُلغيت جميع رحلات القطار التاريخي في ديسمبر بسبب أعمال الصيانة، لذا العبارة خاطئة.',
      },
    ],
  },
  {
    topicNumber: 53,
    tocTitle: 'Zugverkehr',
    subtitleAr: 'إعلانات ورسائل يومية 53 · حركة القطارات وتراخيص المواقف',
    items: [
      {
        number: 56,
        statement:
          'Der Zugverkehr nach Westend ist aufgrund von Personalmangel unterbrochen.',
        solution: false,
        announcement:
          'Aktuelle Störungsmeldung der Regionalbahn: Zwischen Hauptbahnhof und Westend ist der Zugverkehr derzeit leider komplett unterbrochen. Grund für die Sperrung ist ein umgestürzter Baum in der Oberleitung nach dem nächtlichen Sturm; mit Personalmangel hat der Ausfall nichts zu tun.',
        evidenceQuote:
          'Grund für die Sperrung ist ein umgestürzter Baum in der Oberleitung nach dem nächtlichen Sturm; mit Personalmangel hat der Ausfall nichts zu tun',
        explanationDe:
          'Ursache der Unterbrechung ist ein umgestürzter Baum, kein Personalmangel.',
        explanationAr:
          'سبب توقف القطارات سقوط شجرة على الأسلاك وليس نقص الموظفين، لذا العبارة خاطئة.',
      },
      {
        number: 57,
        statement:
          'Kursanmeldungen sind trotz geschlossener Anmeldezentrale online möglich.',
        solution: true,
        announcement:
          'Willkommen bei der Volkshochschule. Wegen Wartungsarbeiten bleibt unsere persönliche Anmeldezentrale im Haus diese Woche geschlossen. Sie können sich jedoch rund um die Uhr problemlos online über unsere Website für alle Kurse anmelden.',
        evidenceQuote:
          'Sie können sich jedoch rund um die Uhr problemlos online über unsere Website für alle Kurse anmelden',
        explanationDe:
          'Trotz der geschlossenen Zentrale ist die Kursanmeldung online möglich.',
        explanationAr:
          'يمكن التسجيل في الدورات عبر الإنترنت على مدار الساعة رغم إغلاق مكتب التسجيل، لذا العبارة صحيحة.',
      },
      {
        number: 58,
        statement:
          'Die neuen Parkausweise sind ab sofort ausschließlich digital verfügbar.',
        solution: false,
        announcement:
          'Hinweis des Bürgeramts für Anwohner: Ab diesem Monat können Bewohnerparkausweise bequem digital über die Stadt-App beantragt werden. Wer kein Smartphone nutzt, erhält den neuen Parkausweis aber selbstverständlich weiterhin auch in gedruckter Papierform im Bürgerbüro.',
        evidenceQuote:
          'erhält den neuen Parkausweis aber selbstverständlich weiterhin auch in gedruckter Papierform im Bürgerbüro',
        explanationDe:
          'Die Parkausweise gibt es sowohl digital als auch weiterhin auf Papier, nicht ausschließlich digital.',
        explanationAr:
          'تتوفر تصاريح الوقوف ورقياً أيضاً في مكتب المواطنين وليس رقمياً حصراً، لذا العبارة خاطئة.',
      },
      {
        number: 59,
        statement:
          'Das Museum bietet am Wochenende freien Eintritt für alle Altersgruppen.',
        solution: false,
        announcement:
          'Wochenendhinweis des Kunstmuseums: Im Rahmen unserer Jugendkulturtage erhalten an diesem Samstag und Sonntag alle Schülerinnen, Schüler und Studierenden unter 25 Jahren freien Eintritt. Erwachsene ab 25 Jahren zahlen den regulären Eintrittspreis.',
        evidenceQuote:
          'Erwachsene ab 25 Jahren zahlen den regulären Eintrittspreis',
        explanationDe:
          'Freien Eintritt gibt es nur für junge Besucher unter 25, nicht für alle Altersgruppen.',
        explanationAr:
          'الدخول المجاني يقتصر على الشباب دون 25 عاماً بينما يدفع البالغون السعر العادي، لذا العبارة خاطئة.',
      },
      {
        number: 60,
        statement:
          'Die Verpflegung der Freiwilligen wird vom Veranstalter übernommen.',
        solution: true,
        announcement:
          'Aufruf an alle Helferinnen und Helfer des Stadtmarathons: Wer uns am Sonntag entlang der Laufstrecke freiwillig unterstützt, braucht kein eigenes Essen mitzubringen. Für alle Freiwilligen stellt der Veranstalter den ganzen Tag über kostenlos warme Mahlzeiten, Obst und Getränke bereit.',
        evidenceQuote:
          'Für alle Freiwilligen stellt der Veranstalter den ganzen Tag über kostenlos warme Mahlzeiten, Obst und Getränke bereit',
        explanationDe:
          'Der Veranstalter sorgt kostenlos für Essen und Getränke der Freiwilligen.',
        explanationAr:
          'يتكفل المنظم بتوفير الوجبات والمشروبات مجاناً لجميع المتطوعين، لذا العبارة صحيحة.',
      },
    ],
  },
  {
    topicNumber: 54,
    tocTitle: 'Musikfest',
    subtitleAr: 'إعلانات ورسائل يومية 54 · المهرجان الموسيقي وتطبيق MoveSmart',
    items: [
      {
        number: 56,
        statement:
          'Das Musikfest wendet sich vornehmlich an Berufsmusiker.',
        solution: false,
        announcement:
          'Veranstaltungstipp für das kommende Wochenende: Beim offenen Musikfest im Stadtpark stehen die Freude am gemeinsamen Musizieren im Mittelpunkt. Das Fest richtet sich ausdrücklich an Laien, Schulbands und Hobbymusiker jeden Alters und nicht an Berufsmusiker.',
        evidenceQuote:
          'richtet sich ausdrücklich an Laien, Schulbands und Hobbymusiker jeden Alters und nicht an Berufsmusiker',
        explanationDe:
          'Das Musikfest ist für Hobbymusiker und Laien gedacht, nicht vornehmlich für Profis.',
        explanationAr:
          'المهرجان موجه للهواة والفرق المدرسية وليس للموسيقيين المحترفين، لذا العبارة خاطئة.',
      },
      {
        number: 57,
        statement:
          '„MoveSmart“ unterstützt umweltschonende Verkehrsentscheidungen.',
        solution: true,
        announcement:
          'Unser App-Tipp der Woche: Die neue Mobilitäts-App MoveSmart vergleicht für jede Strecke nicht nur Fahrzeiten, sondern berechnet auch den genauen CO2-Ausstoß von Bus, Bahn, Fahrrad und Carsharing. So unterstützt MoveSmart Nutzer gezielt bei umweltschonenden Verkehrsentscheidungen im Alltag.',
        evidenceQuote:
          'So unterstützt MoveSmart Nutzer gezielt bei umweltschonenden Verkehrsentscheidungen im Alltag',
        explanationDe:
          'MoveSmart hilft Nutzern tatsächlich dabei, umweltfreundlichere Verkehrsmittel zu wählen.',
        explanationAr:
          'يساعد التطبيق المستخدمين فعلاً على اتخاذ قرارات تنقل صديقة للبيئة، لذا العبارة صحيحة.',
      },
      {
        number: 58,
        statement:
          'Die Sendung „Zeitzeugen erzählen“ nutzt ausschließlich Interviews aus den 80er-Jahren.',
        solution: false,
        announcement:
          'Hörtipp für heute Abend: In unserer Reihe Zeitzeugen erzählen blicken wir auf ein halbes Jahrhundert Stadtgeschichte zurück. Neben historischen Tonaufnahmen aus den 80er-Jahren enthält die Sendung vor allem brandneue Interviews, die unsere Redaktion erst in diesem Jahr geführt hat.',
        evidenceQuote:
          'enthält die Sendung vor allem brandneue Interviews, die unsere Redaktion erst in diesem Jahr geführt hat',
        explanationDe:
          'Es werden nicht nur Aufnahmen aus den 80ern genutzt, sondern vor allem aktuelle Interviews.',
        explanationAr:
          'يستخدم البرنامج مقابلات حديثة أُجريت هذا العام أيضاً وليس فقط من الثمانينيات، لذا العبارة خاطئة.',
      },
      {
        number: 59,
        statement:
          '„Jobwechsel 40+“ ist speziell für Berufseinsteiger konzipiert.',
        solution: false,
        announcement:
          'Messehinweis aus dem Arbeitsamt: Am Donnerstag findet im Berufsinformationszentrum die Tagung Jobwechsel 40+ statt. Das Programm richtet sich gezielt an erfahrene Fachkräfte ab vierzig Jahren, die sich beruflich noch einmal neu orientieren möchten; für junge Berufseinsteiger gibt es im Herbst eine eigene Messe.',
        evidenceQuote:
          'richtet sich gezielt an erfahrene Fachkräfte ab vierzig Jahren, die sich beruflich noch einmal neu orientieren möchten',
        explanationDe:
          'Jobwechsel 40+ richtet sich an erfahrene Arbeitnehmer ab 40, nicht an Berufseinsteiger.',
        explanationAr:
          'البرنامج مخصص لأصحاب الخبرة فوق سن الأربعين وليس للمبتدئين في سوق العمل، لذا العبارة خاطئة.',
      },
      {
        number: 60,
        statement:
          'Das Zentrum ermöglicht Besuchern eigenständige Experimente.',
        solution: false,
        announcement:
          'Information zum neuen Forschungszentrum für Physik: Bei den geführten Besuchertagen erhalten Gäste spannende Einblicke in unsere Labore und erleben Vorführungen unserer Wissenschaftler. Aus strengen Sicherheitsgründen dürfen Besucher jedoch keinerlei Geräte anfassen oder eigenständige Experimente durchführen.',
        evidenceQuote:
          'dürfen Besucher jedoch keinerlei Geräte anfassen oder eigenständige Experimente durchführen',
        explanationDe:
          'Besucher dürfen aus Sicherheitsgründen keine eigenen Experimente machen.',
        explanationAr:
          'لا يُسمح للزوار بإجراء تجارب بأنفسهم لأسباب تتعلق بالسلامة، لذا العبارة خاطئة.',
      },
    ],
  },
  {
    topicNumber: 55,
    tocTitle: 'Akrobatik-Show im Park',
    subtitleAr: 'إعلانات ورسائل يومية 55 · عرض الأكروبات والتحذير من سرقة البيانات',
    items: [
      {
        number: 56,
        statement:
          'Interessierte können am Aktionstag die ehrenamtliche Arbeit direkt austesten.',
        solution: true,
        announcement:
          'Stadtnachricht zum Wochenende: Am Samstag findet wieder unser großer Ehrenamts-Aktionstag statt. An über fünfundzwanzig Stationen können Interessierte die vielfältige ehrenamtliche Arbeit nicht nur kennenlernen, sondern sie direkt vor Ort praktisch austesten.',
        evidenceQuote:
          'sondern sie direkt vor Ort praktisch austesten',
        explanationDe:
          'Interessierte können die ehrenamtliche Arbeit am Aktionstag direkt praktisch ausprobieren.',
        explanationAr:
          'يمكن للمهتمين تجربة العمل التطوعي عملياً وبشكل مباشر خلال يوم الفعاليات، لذا العبارة صحيحة.',
      },
      {
        number: 57,
        statement:
          'Die geplante Akrobatik-Show im Park muss dieses Jahr entfallen.',
        solution: false,
        announcement:
          'Gute Nachricht für alle Besucher unseres Sommerfestivals: Entgegen einer falschen Meldung in den sozialen Medien muss die große Akrobatik-Show im Park nicht abgesagt werden. Die Künstler sind bereits eingetroffen und treten wie angekündigt heute um 17 Uhr auf.',
        evidenceQuote:
          'muss die große Akrobatik-Show im Park nicht abgesagt werden. Die Künstler sind bereits eingetroffen und treten wie angekündigt heute um 17 Uhr auf',
        explanationDe:
          'Die Akrobatik-Show entfällt nicht, sondern findet planmäßig um 17 Uhr statt.',
        explanationAr:
          'لن يُلغى عرض الأكروبات في الحديقة بل سيُقام في موعده الساعة 17:00، لذا العبارة خاطئة.',
      },
      {
        number: 58,
        statement:
          'Nutzer werden vor einer neuen Methode zum Datendiebstahl gewarnt.',
        solution: true,
        announcement:
          'Sicherheitshinweis der Polizei und Verbraucherzentrale: Aktuell warnen Experten alle Smartphone- und Internetnutzer dringend vor einer neuen raffinierten Methode zum Datendiebstahl, bei der gefälschte Paketbenachrichtigungen per SMS verschickt werden. Bitte klicken Sie keinesfalls auf verdächtige Links.',
        evidenceQuote:
          'warnen Experten alle Smartphone- und Internetnutzer dringend vor einer neuen raffinierten Methode zum Datendiebstahl',
        explanationDe:
          'Experten warnen ausdrücklich vor einer neuen Methode des Datendiebstahls.',
        explanationAr:
          'يحذّر الخبراء المستخدمين من طريقة جديدة متطورة لسرقة البيانات، لذا العبارة صحيحة.',
      },
      {
        number: 59,
        statement:
          'Die Besucher sollten für die Anreise zum Festival das Rad nutzen.',
        solution: true,
        announcement:
          'Anreisetipp für das Open-Air-Festival am Stadtrand: Rund um das Gelände stehen praktisch keine Pkw-Parkplätze zur Verfügung. Die Veranstalter empfehlen allen Besuchern aus der Stadt daher ausdrücklich, für die Anreise das Fahrrad zu nutzen; direkt am Eingang gibt es einen großen bewachten Fahrradparkplatz.',
        evidenceQuote:
          'empfehlen allen Besuchern aus der Stadt daher ausdrücklich, für die Anreise das Fahrrad zu nutzen',
        explanationDe:
          'Besuchern wird ausdrücklich empfohlen, mit dem Fahrrad anzureisen.',
        explanationAr:
          'يوصي المنظمون الزوار صراحة باستخدام الدراجة للوصول إلى المهرجان، لذا العبارة صحيحة.',
      },
      {
        number: 60,
        statement:
          'Für die Teilnahme am Schnuppertraining ist eine Voranmeldung nötig.',
        solution: false,
        announcement:
          'Willkommen beim Sportverein Eintracht! Am kommenden Mittwochnachmittag laden wir alle Neugierigen zu unserem offenen Schnuppertraining ein. Eine Voranmeldung ist dafür nicht erforderlich; kommen Sie einfach rechtzeitig in Sportkleidung in die Halle.',
        evidenceQuote:
          'Eine Voranmeldung ist dafür nicht erforderlich',
        explanationDe:
          'Für das Schnuppertraining braucht man keine Voranmeldung.',
        explanationAr:
          'التسجيل المسبق غير مطلوب لحضور التدريب التجريبي، لذلك العبارة خاطئة.',
      },
    ],
  },
  {
    topicNumber: 56,
    tocTitle: 'In Raum C23',
    subtitleAr: 'إعلانات ورسائل يومية 56 · القاعة C23 والمقابلة الشخصية (نسخة 2)',
    items: [
      {
        number: 56,
        statement: 'In Raum C23 trägt ein bekannter Schriftsteller etwas vor.',
        solution: false,
        announcement:
          'Kurzfristige Raumänderung auf der Literaturtagung: Die angekündigte Lesung des bekannten Schriftstellers findet wegen des großen Andrangs nicht in Raum C23, sondern im großen Hörsaal A1 statt. In Raum C23 tagt stattdessen der Arbeitskreis Übersetzung.',
        evidenceQuote:
          'Die angekündigte Lesung des bekannten Schriftstellers findet wegen des großen Andrangs nicht in Raum C23, sondern im großen Hörsaal A1 statt',
        explanationDe:
          'Der Schriftsteller liest im Hörsaal A1, nicht in Raum C23.',
        explanationAr:
          'نُقلت قراءة الكاتب المعروف إلى المدرج A1 وليس في القاعة C23، لذا العبارة خاطئة.',
      },
      {
        number: 57,
        statement:
          'Wenn Ihre Software nicht funktioniert, erhalten Sie über Internet Unterstützung.',
        solution: true,
        announcement:
          'Guten Tag beim Kundenservice von TechPoint. Falls Ihre Software abstürzt oder nicht wie gewünscht funktioniert, besuchen Sie einfach unser Hilfsportal im Internet: Dort erhalten Sie sofort technische Unterstützung durch unseren Online-Assistenten und unsere Chat-Experten.',
        evidenceQuote:
          'Dort erhalten Sie sofort technische Unterstützung durch unseren Online-Assistenten und unsere Chat-Experten',
        explanationDe:
          'Bei Softwareproblemen bekommt man Unterstützung über das Internetportal.',
        explanationAr:
          'تتوفر المساعدة التقنية الفورية لمشكلات البرمجيات عبر بوابة المساعدة على الإنترنت، لذا العبارة صحيحة.',
      },
      {
        number: 58,
        statement:
          'In der Stadtbibliothek präsentiert heute eine Hochschule ihr Angebot vor allem für Berufstätige.',
        solution: false,
        announcement:
          'Hinweis der Stadtbibliothek: Heute Nachmittag stellt die Technische Universität in unserem Vortragssaal ihr neues Studienangebot vor. Im Fokus stehen heute ausdrücklich internationale Austauschprogramme für junge Abiturienten; ein Infoabend für Berufstätige folgt erst nächsten Monat.',
        evidenceQuote:
          'Im Fokus stehen heute ausdrücklich internationale Austauschprogramme für junge Abiturienten; ein Infoabend für Berufstätige folgt erst nächsten Monat',
        explanationDe:
          'Die heutige Präsentation richtet sich an Abiturienten, nicht vor allem an Berufstätige.',
        explanationAr:
          'يركز العرض اليوم على خريجي الثانوية بينما يُعقد لقاء الموظفين الشهر القادم، لذا العبارة خاطئة.',
      },
      {
        number: 59,
        statement:
          'Im Internet finden Sie auch Angebote für spezielle Zielgruppen.',
        solution: false,
        announcement:
          'Information der Familienbildungsstätte: Auf unserer Website sind momentan nur die allgemeinen Standardkurse sichtbar. Unsere besonderen Angebote für spezielle Zielgruppen wie Alleinerziehende und Senioren werden ausschließlich in unserer gedruckten Broschüre im Foyer aufgeführt.',
        evidenceQuote:
          'Unsere besonderen Angebote für spezielle Zielgruppen wie Alleinerziehende und Senioren werden ausschließlich in unserer gedruckten Broschüre im Foyer aufgeführt',
        explanationDe:
          'Die Angebote für spezielle Zielgruppen stehen nicht im Internet, sondern nur in der Broschüre.',
        explanationAr:
          'عروض الفئات الخاصة غير موجودة على الإنترنت بل في الكتيب المطبوع فقط، لذا العبارة خاطئة.',
      },
      {
        number: 60,
        statement:
          'Wenn man jemanden persönlich sprechen möchte, braucht man keinen Termin.',
        solution: true,
        announcement:
          'Willkommen bei der Studienberatung. Unsere Mitarbeiter stehen Ihnen von Montag bis Freitag zwischen 10 und 15 Uhr für persönliche Gespräche vor Ort zur Verfügung. Wenn Sie jemanden persönlich sprechen möchten, kommen Sie einfach vorbei – Sie brauchen dafür keinen Termin.',
        evidenceQuote:
          'kommen Sie einfach vorbei – Sie brauchen dafür keinen Termin',
        explanationDe:
          'Für ein persönliches Gespräch wird ausdrücklich kein Termin benötigt.',
        explanationAr:
          'لا تحتاج إلى موعد مسبق للتحدث شخصياً مع أحد المستشارين، لذا العبارة صحيحة.',
      },
    ],
  },
];

export const B2_TELC_SPEZIAL2_HOEREN_TEIL3_PART4: B2TelcSpezial2HoerenTopic[] =
  SEEDS_PART4.map(buildHoerenTeil3Topic);
