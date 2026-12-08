import type { B2TelcSpezialLesen3Set } from '../types/b2TelcSpezial';

const LESEN3_INSTRUCTION_DE =
  'Lesen Sie zuerst die zehn Situationen (11–20) und dann die zwölf Anzeigen (a–l). Welche Anzeige passt zu welcher Situation? Sie können jede Anzeige nur einmal verwenden. Wenn keine Anzeige passt, wählen Sie „x“.';
const LESEN3_INSTRUCTION_AR =
  'اقرأ أولاً المواقف العشرة (11–20) ثم الإعلانات الاثني عشر (a–l). أي إعلان يناسب كل موقف؟ يمكن استخدام كل إعلان مرة واحدة فقط، وإذا لم يناسب أي إعلان اختر «x».';

export const B2_TELC_SPEZIAL_TEIL3_LESEN3_SETS: B2TelcSpezialLesen3Set[] = [
  {
    id: 'b2sp-t3-l3-set9',
    part: 'lesen-3',
    setNumber: 9,
    collectionLabel: 'B2 telc Spezial – Teil 3',
    titleDe: 'Set 9 · Wohnungssuche, Umzug & Haushalt',
    titleAr: 'المجموعة 9 · البحث عن سكن والانتقال والخدمات المنزلية',
    themeTag: 'Wohnen & Umzug',
    durationMinutes: 15,
    maxPoints: 25,
    instructionDe: LESEN3_INSTRUCTION_DE,
    instructionAr: LESEN3_INSTRUCTION_AR,
    notices: [
      {
        key: 'a',
        title: 'Mieterverein: Prüfung der Nebenkostenabrechnung',
        text: 'Fachberater kontrollieren Heiz-, Wasser- und Betriebskostenabrechnungen auf Rechenfehler. Offene Sprechstunde mittwochs 15–18 Uhr.',
      },
      {
        key: 'b',
        title: 'Transporter-Verleih „FlottMobil“ (Stundentarif)',
        text: 'Geräumige Kastenwagen mit Führerschein Klasse B bereits ab 14 Euro pro Stunde mietbar. Abholung rund um die Uhr per App.',
      },
      {
        key: 'c',
        title: 'Möbel-Aufbauservice & Küchenmontage',
        text: 'Gelernter Tischler montiert Schränke, Regale und Arbeitsplatten sauber und termingerecht. Auch kurzfristige Abendtermine möglich.',
      },
      {
        key: 'd',
        title: 'Kostenlose Energieberatung für Mieter',
        text: 'Strommessgeräte gratis ausleihen und individuelle Tipps zum sparsamen Heizen und Lüften erhalten. Telefonische Terminvergabe.',
      },
      {
        key: 'e',
        title: 'Sozialkaufhaus „Zweite Chance“ – Möbelabholung',
        text: 'Wir holen gut erhaltene Sofas, Tische und Stühle kostenlos bei Ihnen ab und geben sie günstig an Bedürftige weiter.',
      },
      {
        key: 'f',
        title: 'Lagerboxen „SicherRaum“ (ab 2 m²)',
        text: 'Trockene, videoüberwachte Lagerräume für Umzugskartons oder Winterreifen. Monatlich kündbar, Zugang täglich von 6 bis 22 Uhr.',
      },
      {
        key: 'g',
        title: 'Wohnungstausch-Börse der Stadtwerke',
        text: 'Familien suchen größere Wohnungen, Senioren kleinere: Über unsere kostenlose Plattform tauschen Mieter passende Wohnungen direkt.',
      },
      {
        key: 'h',
        title: 'Maler-Workshop: Wände streichen wie Profis',
        text: 'Samstagskurs im Baumarkt-Studio: Abkleben, Grundieren, saubere Kanten und Farbwahl. Teilnahme 29 Euro inkl. Übungsmaterial.',
      },
      {
        key: 'i',
        title: 'Schlüsseldienst zum Festpreis (24h)',
        text: 'Zugefallene Wohnungstür ohne Schaden öffnen – garantierte Festpreise ab 69 Euro ohne versteckte Anfahrtskosten.',
      },
      {
        key: 'j',
        title: 'Balkon-Pflanzberatung im Stadtgarten',
        text: 'Gärtnerin zeigt pflegeleichte Kräuter und insektenfreundliche Blumen für sonnige und schattige Balkone. Sonntag 11 Uhr, Eintritt frei.',
      },
      {
        key: 'k',
        title: 'Pflanzen- und Haustier-Sitting im Viertel',
        text: 'Nachbarschaftsnetzwerk vermittelt zuverlässige Helfer zum Blumengießen und Briefkastenleeren während Ihres Urlaubs.',
      },
      {
        key: 'l',
        title: 'Sperrmüll-Abholung online anmelden',
        text: 'Defekte Möbel und alte Matratzen werden zweimal pro Jahr kostenfrei direkt vor der Haustür vom städtischen Entsorgungsbetrieb abgeholt.',
      },
    ],
    situations: [
      {
        number: 11,
        situation:
          'Ihre neue Heizkostenabrechnung erscheint Ihnen viel zu hoch und Sie möchten sie fachkundig überprüfen lassen.',
        solution: 'a',
        explanationDe:
          'Anzeige a bietet eine fachliche Prüfung von Heiz- und Nebenkostenabrechnungen.',
        explanationAr:
          'الإعلان a يوفر فحصاً متخصصاً لفواتير التدفئة والمصاريف الجانبية.',
      },
      {
        number: 12,
        situation:
          'Sie ziehen um und möchten selbst für drei Stunden einen Transporter fahren, um Kartons zu transportieren.',
        solution: 'b',
        explanationDe:
          'Anzeige b vermietet Transporter stundenweise für Führerschein Klasse B.',
        explanationAr:
          'الإعلان b يؤجر شاحنات نقل صغيرة بنظام الساعة برخصة القيادة العادية.',
      },
      {
        number: 13,
        situation:
          'Sie haben ein gut erhaltenes Sofa übrig und möchten es kostenlos abholen und weitergeben lassen.',
        solution: 'e',
        explanationDe:
          'Anzeige e holt gut erhaltene Möbel kostenlos für das Sozialkaufhaus ab.',
        explanationAr:
          'الإعلان e يستلم الأثاث الجيد مجاناً لصالح المتجر الاجتماعي.',
      },
      {
        number: 14,
        situation:
          'Während eines dreimonatigen Auslandsaufenthalts müssen Sie zehn Umzugskartons trocken und sicher zwischenlagern.',
        solution: 'f',
        explanationDe:
          'Anzeige f vermietet monatlich kündbare, trockene Lagerboxen ab 2 m².',
        explanationAr:
          'الإعلان f يوفر صناديق تخزين جافة وآمنة بعقد شهري مرن.',
      },
      {
        number: 15,
        situation:
          'Sie möchten lernen, wie man beim Auszug selbst saubere Farbkanten an Wänden streicht.',
        solution: 'h',
        explanationDe:
          'Anzeige h ist ein Samstagskurs zum professionellen Streichen und Abkleben.',
        explanationAr:
          'الإعلان h ورشة عملية يوم السبت لتعلم دهان الجدران باحتراف.',
      },
      {
        number: 16,
        situation:
          'Sie suchen eine 4-Zimmer-Eigentumswohnung zum Kauf in der Innenstadt.',
        solution: 'x',
        explanationDe:
          'Keine Anzeige bietet eine Eigentumswohnung zum Kauf an (Lösung x).',
        explanationAr:
          'لا يوجد أي إعلان يعرض شقة تمليك للبيع (الإجابة x).',
      },
      {
        number: 17,
        situation:
          'Ein neues Küchenregal und eine Arbeitsplatte sollen abends von einem Handwerker fachgerecht montiert werden.',
        solution: 'c',
        explanationDe:
          'Anzeige c bietet Möbel- und Küchenmontage durch einen Tischler auch abends.',
        explanationAr:
          'الإعلان c خدمة تركيب مطابخ وأثاث على يد نجار متخصص مع مواعيد مسائية.',
      },
      {
        number: 18,
        situation:
          'Sie fahren zwei Wochen in den Urlaub und suchen jemanden aus der Nachbarschaft zum Gießen Ihrer Zimmerpflanzen.',
        solution: 'k',
        explanationDe:
          'Anzeige k vermittelt Nachbarn zum Blumengießen und Briefkastenleeren während des Urlaubs.',
        explanationAr:
          'الإعلان k شبكة جيران توفر مساعدة موثوقة لسقي النباتات أثناء السفر.',
      },
      {
        number: 19,
        situation:
          'Sie möchten herausfinden, welche Haushaltsgeräte in Ihrer Mietwohnung am meisten Strom verbrauchen.',
        solution: 'd',
        explanationDe:
          'Anzeige d verleiht kostenlos Strommessgeräte inklusive Energieberatung für Mieter.',
        explanationAr:
          'الإعلان d استشارة طاقة مجانية للمستأجرين مع استعارة أجهزة قياس استهلاك الكهرباء.',
      },
      {
        number: 20,
        situation:
          'Ihre alte, kaputte Matratze muss entsorgt werden, ohne dass Sie ein eigenes Auto haben.',
        solution: 'l',
        explanationDe:
          'Anzeige l ermöglicht die kostenfreie Sperrmüll-Abholung alter Matratzen vor der Haustür.',
        explanationAr:
          'الإعلان l يتيح حجز جمع النفايات الضخمة والفرشات القديمة مجاناً من أمام المنزل.',
      },
    ],
  },
  {
    id: 'b2sp-t3-l3-set10',
    part: 'lesen-3',
    setNumber: 10,
    collectionLabel: 'B2 telc Spezial – Teil 3',
    titleDe: 'Set 10 · Reisen, Natur & Wochenendausflüge',
    titleAr: 'المجموعة 10 · السفر والطبيعة ورحلات نهاية الأسبوع',
    themeTag: 'Reisen & Natur',
    durationMinutes: 15,
    maxPoints: 25,
    instructionDe: LESEN3_INSTRUCTION_DE,
    instructionAr: LESEN3_INSTRUCTION_AR,
    notices: [
      {
        key: 'a',
        title: 'Geführte Kräuterwanderung im Mittelgebirge',
        text: 'Drei Stunden leichte Wanderung mit Botanikerin: Wildkräuter erkennen und anschließend gemeinsam Kräuterquark probieren. Samstag 10 Uhr.',
      },
      {
        key: 'b',
        title: 'Kanuverleih am Flussbogen (inkl. Rücktransport)',
        text: 'Einsteigerfreundliche Tagestouren für Familien und Freunde. Schwimmwesten, wasserdichte Tonnen und Shuttle zurück zum Startpunkt inklusive.',
      },
      {
        key: 'c',
        title: 'Jugendherberge Seeblick – Familienzimmer',
        text: 'Günstige Übernachtung mit Frühstücksbuffet direkt am See. Spielzimmer, Fahrradkeller und Lunchpakete buchbar.',
      },
      {
        key: 'd',
        title: 'Sternwarte Bergkuppe: Nachtbeobachtung',
        text: 'Bei klarem Himmel blicken Besucher durch große Teleskope auf Mondkrater und Planeten. Freitag ab 21:30 Uhr, warme Kleidung empfohlen.',
      },
      {
        key: 'e',
        title: 'E-Bike-Verleih am Bahnhofsplatz',
        text: 'Moderne Trekking-E-Bikes mit Helmen und Tourenkarte. Tagesmiete 28 Euro, Reservierung bis einen Tag vorher empfohlen.',
      },
      {
        key: 'f',
        title: 'Stadtrundfahrt im historischen Doppeldecker',
        text: '90-minütige Rundfahrt mit Audioguide in zwölf Sprachen. Ein- und Aussteigen an acht Haltestellen den ganzen Tag über möglich.',
      },
      {
        key: 'g',
        title: 'Wochenend-Workshop: Reise-Skizzenbuch zeichnen',
        text: 'Mit Fineliner und Aquarellfarben Landschaften und Straßenszenen festhalten. Keine Vorkenntnisse nötig, Material wird gestellt.',
      },
      {
        key: 'h',
        title: 'Bauernhof-Erlebnistag für Kinder',
        text: 'Kälber füttern, Traktor besichtigen und frische Hofmilch probieren. Sonntag 11–16 Uhr auf dem Lindenhof, Eintritt 6 Euro.',
      },
      {
        key: 'i',
        title: 'Bahn-Ausflugsticket „Region Plus“',
        text: 'Bis zu fünf Personen fahren einen ganzen Tag lang beliebig oft mit Regionalzügen, Bussen und Straßenbahnen im gesamten Verbund für 34 Euro.',
      },
      {
        key: 'j',
        title: 'Erste-Hilfe-Outdoor-Training für Wanderer',
        text: 'Praxisorientierter Tageskurs: Verhalten bei Verstauchungen, Wetterumschwung und Orientierung im Gelände.',
      },
      {
        key: 'k',
        title: 'Klettersteig-Kurs für Fortgeschrittene (Alpen)',
        text: 'Dreitägige Hochtour ab 2.500 Meter Höhe. Schwindelfreiheit, sehr gute Kondition und eigene Kletterausrüstung erforderlich.',
      },
      {
        key: 'l',
        title: 'Schiffsrundfahrt mit Abendbuffet auf dem Rhein',
        text: 'Dreistündige Fahrt entlang beleuchteter Burgen jeden Samstagabend ab 19 Uhr. Live-Klaviermusik an Bord.',
      },
    ],
    situations: [
      {
        number: 11,
        situation:
          'Vier Freunde möchten am Samstag günstig zusammen mit Regionalbahn und Bus einen Tagesausflug unternehmen.',
        solution: 'i',
        explanationDe:
          'Anzeige i bietet das Gruppenticket „Region Plus“ für bis zu fünf Personen einen ganzen Tag lang.',
        explanationAr:
          'الإعلان i يقدم تذكرة جماعية ليوم كامل لما يصل إلى خمسة أشخاص بالقطارات الإقليمية والحافلات.',
      },
      {
        number: 12,
        situation:
          'Ihre Gäste aus dem Ausland möchten die Stadt bequem im Bus erkunden und Erklärungen in ihrer Muttersprache hören.',
        solution: 'f',
        explanationDe:
          'Anzeige f bietet eine Stadtrundfahrt mit Audioguide in zwölf Sprachen und flexiblem Ein- und Aussteigen.',
        explanationAr:
          'الإعلان f جولة سياحية بالحافلة مع دليل صوتي باثنتي عشرة لغة.',
      },
      {
        number: 13,
        situation:
          'Sie möchten mit Kindern zum ersten Mal eine sichere Bootstour auf einem ruhigen Fluss machen und danach bequem zum Auto zurückkehren.',
        solution: 'b',
        explanationDe:
          'Anzeige b bietet einsteigerfreundliche Kanutouren inklusive Schwimmwesten und Rücktransport.',
        explanationAr:
          'الإعلان b تأجير قوارب كانو مناسبة للمبتدئين والعائلات مع خدمة النقل للعودة.',
      },
      {
        number: 14,
        situation:
          'Am Freitagabend möchten Sie gemeinsam mit Ihrem Sohn Planeten durch ein echtes Teleskop beobachten.',
        solution: 'd',
        explanationDe:
          'Anzeige d lädt freitags ab 21:30 Uhr zur Nachtbeobachtung durch große Teleskope ein.',
        explanationAr:
          'الإعلان d أمسية رصد فلكي بالتيليسكوب يوم الجمعة لمشاهدة القمر والكواكب.',
      },
      {
        number: 15,
        situation:
          'Sie wandern häufig in abgelegenen Wäldern und möchten lernen, wie man sich bei Verletzungen unterwegs selbst hilft.',
        solution: 'j',
        explanationDe:
          'Anzeige j ist ein Erste-Hilfe-Outdoor-Kurs speziell für Wanderer.',
        explanationAr:
          'الإعلان j دورة إسعافات أولية في الطبيعة مخصصة لهواة المشي الجبلي.',
      },
      {
        number: 16,
        situation:
          'Ihre Eltern möchten ein paar Tage am Mittelmeer ein Ferienhaus mit Pool mieten.',
        solution: 'x',
        explanationDe:
          'Keine Anzeige bietet Ferienhäuser am Mittelmeer an (Lösung x).',
        explanationAr:
          'لا يوجد أي إعلان عن استئجار بيت عطلات على البحر المتوسط (الإجابة x).',
      },
      {
        number: 17,
        situation:
          'Sie kommen mit dem Zug an und möchten sich direkt am Bahnhof elektrische Fahrräder für eine Tagestour leihen.',
        solution: 'e',
        explanationDe:
          'Anzeige e bietet E-Bike-Verleih direkt am Bahnhofsplatz inklusive Helmen und Karte.',
        explanationAr:
          'الإعلان e تأجير دراجات كهربائية مباشرة في ساحة المحطة مع خوذ وخريطة.',
      },
      {
        number: 18,
        situation:
          'Am Wochenende möchten Sie ohne Vorkenntnisse ausprobieren, wie man unterwegs kleine Reiseskizzen malt.',
        solution: 'g',
        explanationDe:
          'Anzeige g ist ein Wochenend-Workshop für Reise-Skizzenbücher ohne Vorkenntnisse inkl. Material.',
        explanationAr:
          'الإعلان g ورشة نهاية أسبوع لرسم دفاتر السفر دون خبرة مسبقة مع توفير الأدوات.',
      },
      {
        number: 19,
        situation:
          'Sie suchen eine preiswerte Familienunterkunft mit Frühstück in unmittelbarer Nähe zu einem See.',
        solution: 'c',
        explanationDe:
          'Anzeige c bietet Familienzimmer mit Frühstücksbuffet direkt am See.',
        explanationAr:
          'الإعلان c نُزل شباب يوفر غرفاً عائلية بأسعار مناسبة مع إفطار على البحيرة مباشرة.',
      },
      {
        number: 20,
        situation:
          'Sie möchten bei einem Spaziergang lernen, welche wilden Kräuter essbar sind und wie man sie verwendet.',
        solution: 'a',
        explanationDe:
          'Anzeige a bietet eine geführte Kräuterwanderung mit Botanikerin und Verkostung.',
        explanationAr:
          'الإعلان a جولة مشي مع خبيرة نباتات للتعرف على الأعشاب البرية وتذوقها.',
      },
    ],
  },
  {
    id: 'b2sp-t3-l3-set11',
    part: 'lesen-3',
    setNumber: 11,
    collectionLabel: 'B2 telc Spezial – Teil 3',
    titleDe: 'Set 11 · Digitales, Technik & Weiterbildung',
    titleAr: 'المجموعة 11 · التقنية الرقمية والتطوير المهني',
    themeTag: 'IT & Weiterbildung',
    durationMinutes: 15,
    maxPoints: 25,
    instructionDe: LESEN3_INSTRUCTION_DE,
    instructionAr: LESEN3_INSTRUCTION_AR,
    notices: [
      {
        key: 'a',
        title: 'Tabellenkalkulation Excel – Aufbaukurs',
        text: 'Pivot-Tabellen, SVERWEIS und automatische Diagramme sicher anwenden. Zwei Samstage 9–16 Uhr im Bildungszentrum, Zertifikat inklusive.',
      },
      {
        key: 'b',
        title: 'Smartphone-Sprechstunde für sichere Passwörter',
        text: 'Kostenfreie Einzelberatung: Passwortmanager einrichten, Phishing-Mails erkennen und Zwei-Faktor-Schutz aktivieren. Donnerstags 16–18 Uhr.',
      },
      {
        key: 'c',
        title: 'Datenrettung & Laptop-Reinigung „BitDoc“',
        text: 'Wiederherstellung verlorener Dateien von defekten Festplatten und USB-Sticks. Kostenlose Erstdiagnose innerhalb von 24 Stunden.',
      },
      {
        key: 'd',
        title: 'Grundkurs Webdesign mit HTML & CSS',
        text: 'Eigene responsive Internetseiten Schritt für Schritt programmieren. Online-Abendkurs über acht Wochen, dienstags 19–21 Uhr.',
      },
      {
        key: 'e',
        title: 'Podcast produzieren – vom Mikrofon bis zur Veröffentlichung',
        text: 'Praxisworkshop im Medienlabor: Aufnahme, Schnitt mit kostenloser Software und Struktur eines guten Interviews.',
      },
      {
        key: 'f',
        title: 'Offenes 3D-Druck-Labor für Tüftler',
        text: 'Ersatzteile selbst entwerfen und drucken. Einführung immer am ersten Freitag im Monat um 17 Uhr, nur Materialkosten.',
      },
      {
        key: 'g',
        title: 'Präsentationen souverän gestalten',
        text: 'Klare Folien statt Textwüsten: Tipps zu Aufbau, Grafiken und sicherem Auftreten vor Publikum. Tagesseminar am Mittwoch.',
      },
      {
        key: 'h',
        title: 'Gebrauchte Business-Laptops für Studierende',
        text: 'Geprüfte Notebooks mit neuer SSD und 24 Monaten Gewährleistung ab 249 Euro. Vor Ort testbar im Campus-Shop.',
      },
      {
        key: 'i',
        title: 'Zehn-Finger-Tastschreiben in vier Abenden',
        text: 'Schneller und fehlerfreier tippen ohne auf die Tastatur zu schauen. Ideal für Auszubildende und Büroberufe.',
      },
      {
        key: 'j',
        title: 'Programmier-Club für Jugendliche (12–16 Jahre)',
        text: 'Kleine Spiele und Roboter mit Python und Mikrocontrollern entwickeln. Kostenlos, jeden Freitagnachmittag in der Stadtbücherei.',
      },
      {
        key: 'k',
        title: 'Buchhaltung & Steuer-Software für Kleinbetriebe',
        text: 'Rechnungen digital verwalten, Belege sortieren und Umsatzsteuer vorbereiten. Kompaktkurs am Wochenende für Selbstständige.',
      },
      {
        key: 'l',
        title: 'Künstliche Intelligenz im Büro sinnvoll nutzen',
        text: 'Texte strukturieren, E-Mails entwerfen und Datenschutz beachten: Praxisnahes Online-Seminar am Montagabend, 18–20:30 Uhr.',
      },
    ],
    situations: [
      {
        number: 11,
        situation:
          'Die externe Festplatte Ihres Kollegen wird nicht mehr erkannt und enthält wichtige Fotos, die gerettet werden sollen.',
        solution: 'c',
        explanationDe:
          'Anzeige c bietet Datenrettung von defekten Festplatten und USB-Sticks mit kostenloser Erstdiagnose.',
        explanationAr:
          'الإعلان c يقدم خدمة استعادة البيانات من الأقراص الصلبة المعطوبة مع فحص أولي مجاني.',
      },
      {
        number: 12,
        situation:
          'Sie arbeiten bereits mit Excel, möchten aber am Wochenende gezielt Pivot-Tabellen und komplexe Formeln lernen.',
        solution: 'a',
        explanationDe:
          'Anzeige a ist ein Excel-Aufbaukurs an zwei Samstagen zu Pivot-Tabellen und SVERWEIS.',
        explanationAr:
          'الإعلان a دورة متقدمة في إكسل يومي سبت لتعلم الجداول المحورية والصيغ.',
      },
      {
        number: 13,
        situation:
          'Ihr vierzehnjähriger Bruder begeistert sich für Roboter und möchte nach der Schule kostenlos programmieren lernen.',
        solution: 'j',
        explanationDe:
          'Anzeige j ist ein kostenloser Programmier-Club für 12–16-Jährige mit Python und Robotern.',
        explanationAr:
          'الإعلان j نادٍ مجاني للبرمجة والروبوتات لليافعين من 12 إلى 16 عاماً.',
      },
      {
        number: 14,
        situation:
          'Sie möchten lernen, wie Sie Ihre Online-Konten mit einem Passwortmanager und Zwei-Faktor-Schutz absichern.',
        solution: 'b',
        explanationDe:
          'Anzeige b bietet kostenlose Beratung zu Passwortmanagern und Zwei-Faktor-Schutz.',
        explanationAr:
          'الإعلان b استشارة مجانية لإعداد مدير كلمات المرور والمصادقة الثنائية.',
      },
      {
        number: 15,
        situation:
          'Eine Studentin braucht ein zuverlässiges, günstiges Notebook mit Garantie für ihre Abschlussarbeit.',
        solution: 'h',
        explanationDe:
          'Anzeige h verkauft geprüfte Business-Laptops für Studierende mit 24 Monaten Gewährleistung.',
        explanationAr:
          'الإعلان h يوفر أجهزة لابتوب مجددة ومضمونة بأسعار مناسبة للطلاب.',
      },
      {
        number: 16,
        situation:
          'Sie möchten abends von zu Hause aus lernen, wie man eigene Internetseiten programmiert.',
        solution: 'd',
        explanationDe:
          'Anzeige d ist ein Online-Abendkurs für HTML & CSS zum Erstellen eigener Websites.',
        explanationAr:
          'الإعلان d دورة مسائية عبر الإنترنت لتعلم تصميم وبرمجة المواقع بـ HTML و CSS.',
      },
      {
        number: 17,
        situation:
          'Am kleinen Plastikgriff Ihrer Kaffeemaschine ist ein Stück abgebrochen; Sie möchten ein Ersatzteil im 3D-Druck herstellen.',
        solution: 'f',
        explanationDe:
          'Anzeige f bietet ein offenes 3D-Druck-Labor zum Entwerfen und Drucken von Ersatzteilen.',
        explanationAr:
          'الإعلان f مختبر مفتوح للطباعة ثلاثية الأبعاد لتصميم وطباعة قطع الغيار.',
      },
      {
        number: 18,
        situation:
          'Sie suchen einen kostenlosen Handyvertrag mit unbegrenztem Datenvolumen fürs Ausland.',
        solution: 'x',
        explanationDe:
          'Keine Anzeige bewirbt Mobilfunk- oder Handyverträge (Lösung x).',
        explanationAr:
          'لا يوجد أي إعلان عن عقود هواتف محمولة أو باقات بيانات دولية (الإجابة x).',
      },
      {
        number: 19,
        situation:
          'Sie starten gerade eine kleine Firma und möchten am Wochenende lernen, wie man digitale Rechnungen und Steuern organisiert.',
        solution: 'k',
        explanationDe:
          'Anzeige k ist ein Wochenend-Kompaktkurs für Buchhaltung und Steuer-Software für Kleinbetriebe.',
        explanationAr:
          'الإعلان k دورة مكثفة في نهاية الأسبوع للمحاسبة وبرامج الضرائب للمشاريع الصغيرة.',
      },
      {
        number: 20,
        situation:
          'Sie möchten mit zwei Freunden eine eigene Audio-Sendung aufnehmen und professionell schneiden lernen.',
        solution: 'e',
        explanationDe:
          'Anzeige e ist ein Praxisworkshop zur Podcast-Produktion von Aufnahme bis Schnitt.',
        explanationAr:
          'الإعلان e ورشة عملية لإنتاج البودكاست من التسجيل وحتى المونتاج والنشر.',
      },
    ],
  },
  {
    id: 'b2sp-t3-l3-set12',
    part: 'lesen-3',
    setNumber: 12,
    collectionLabel: 'B2 telc Spezial – Teil 3',
    titleDe: 'Set 12 · Gesundheit, Beratung & Alltagshilfe',
    titleAr: 'المجموعة 12 · الصحة والاستشارات والمساعدة اليومية',
    themeTag: 'Gesundheit & Service',
    durationMinutes: 15,
    maxPoints: 25,
    instructionDe: LESEN3_INSTRUCTION_DE,
    instructionAr: LESEN3_INSTRUCTION_AR,
    notices: [
      {
        key: 'a',
        title: 'Apotheken-Notdienst & Medikamenten-Beratung',
        text: 'Rund um die Uhr erreichbar bei akuten Fragen zu Wechselwirkungen, Dosierung und offenen Nachtapotheken im Stadtgebiet.',
      },
      {
        key: 'b',
        title: 'Kostenloser Sehtest für Führerschein & Bildschirmarbeit',
        text: 'Optikermeister prüft Ihre Sehschärfe in 15 Minuten ohne Termin. Offizielle Bescheinigung für die Fahrschule gegen 7 Euro Gebühr.',
      },
      {
        key: 'c',
        title: 'Verbraucherzentrale: Hilfe bei Handy- & Stromverträgen',
        text: 'Unabhängige Prüfung unklarer Rechnungen, Preiserhöhungen und Widerrufsrechte. Termin online oder telefonisch vereinbaren.',
      },
      {
        key: 'd',
        title: 'Einkaufshilfe für ältere oder erkrankte Nachbarn',
        text: 'Ehrenamtliche übernehmen den Wocheneinkauf oder Apothekengänge für Menschen mit eingeschränkter Mobilität. Vermittlung über das Bürgerbüro.',
      },
      {
        key: 'e',
        title: 'Zahnprophylaxe-Infoabend für Eltern',
        text: 'Kinderzahnärztin erklärt richtige Putztechnik ab dem ersten Zahn und beantwortet Fragen zu Ernährung. Dienstag 18 Uhr, kostenfrei.',
      },
      {
        key: 'f',
        title: 'Schuldner- und Budgetberatung (vertraulich)',
        text: 'Gemeinnützige Beratungsstelle unterstützt kostenlos bei Haushaltsplanung, Ratenvereinbarungen und offenen Forderungen.',
      },
      {
        key: 'g',
        title: 'Reiseimpfberatung im Tropeninstitut',
        text: 'Individuelle Prüfung Ihres Impfpasses vor Fernreisen inklusive Empfehlungen zu Mückenschutz und Reiseapotheke.',
      },
      {
        key: 'h',
        title: 'Hörakustik-Studio: Kostenloser Hörcheck',
        text: 'Unverbindlicher Hörtest in ruhiger Kabine sowie Beratung zu individuellem Gehörschutz für Konzerte und Handwerk.',
      },
      {
        key: 'i',
        title: 'Physiotherapie am Park – Abendsprechstunde',
        text: 'Krankengymnastik, manuelle Therapie und Wärmebehandlungen auf Kassenrezept. Termine werktags auch zwischen 18 und 20 Uhr.',
      },
      {
        key: 'j',
        title: 'Beglaubigte Übersetzungen (Deutsch–Arabisch–Englisch)',
        text: 'Vereidigter Übersetzer fertigt anerkannte Übersetzungen für Geburtsurkunden, Zeugnisse und Führerscheine in 3–5 Werktagen an.',
      },
      {
        key: 'k',
        title: 'Selbsthilfegruppe „Aktiv bei Diabetes“',
        text: 'Monatlicher Erfahrungsaustausch zu Bewegung, Blutzuckermessung und alltagstauglichen Rezepten. Jeder erste Donnerstag im Monat, 17 Uhr.',
      },
      {
        key: 'l',
        title: 'Ergonomie-Beratung fürs Homeoffice',
        text: 'Online-Check von Schreibtischhöhe, Monitorabstand und Sitzhaltung gegen Schulter- und Kopfschmerzen. Dauer 30 Minuten.',
      },
    ],
    situations: [
      {
        number: 11,
        situation:
          'Sie planen eine Fernreise nach Südostasien und möchten vorher prüfen lassen, welche Impfungen sinnvoll sind.',
        solution: 'g',
        explanationDe:
          'Anzeige g bietet eine individuelle Reiseimpfberatung im Tropeninstitut.',
        explanationAr:
          'الإعلان g يقدم استشارة تطعيمات السفر قبل الرحلات البعيدة.',
      },
      {
        number: 12,
        situation:
          'Sie haben ein ärztliches Rezept für Physiotherapie, können aber wegen Ihrer Arbeitszeiten erst nach 18 Uhr kommen.',
        solution: 'i',
        explanationDe:
          'Anzeige i bietet Physiotherapie auf Kassenrezept mit Abendterminen zwischen 18 und 20 Uhr.',
        explanationAr:
          'الإعلان i عيادة علاج طبيعي بوصفة تأمين صحي مع مواعيد مسائية بين السادسة والثامنة.',
      },
      {
        number: 13,
        situation:
          'Für eine Bewerbung benötigen Sie eine amtlich anerkannte Übersetzung Ihres arabischen Hochschulzeugnisses.',
        solution: 'j',
        explanationDe:
          'Anzeige j bietet beglaubigte Übersetzungen für Zeugnisse und Urkunden (Deutsch–Arabisch).',
        explanationAr:
          'الإعلان j ترجمة محلفة ومعتمدة للشهادات والوثائق بين الألمانية والعربية.',
      },
      {
        number: 14,
        situation:
          'Ihre ältere Nachbarin hat sich den Fuß verstaucht und braucht vorübergehend jemanden, der für sie einkauft.',
        solution: 'd',
        explanationDe:
          'Anzeige d vermittelt ehrenamtliche Einkaufs- und Apothekengänge für eingeschränkte Nachbarn.',
        explanationAr:
          'الإعلان d خدمة تطوعية للتسوق وجلب الأدوية للجيران ذوي الحركة المحدودة.',
      },
      {
        number: 15,
        situation:
          'Ihr Stromanbieter hat den Abschlag unerwartet stark erhöht und Sie möchten die Rechnung unabhängig prüfen lassen.',
        solution: 'c',
        explanationDe:
          'Anzeige c bietet unabhängige Prüfung von Stromrechnungen und Preiserhöhungen durch die Verbraucherzentrale.',
        explanationAr:
          'الإعلان c مساعدة مستقلة من مركز حماية المستهلك لفحص فواتير الكهرباء والزيادات.',
      },
      {
        number: 16,
        situation:
          'Sie machen gerade den Führerschein und brauchen kurzfristig eine offizielle Sehtest-Bescheinigung.',
        solution: 'b',
        explanationDe:
          'Anzeige b bietet einen Sehtest ohne Termin inkl. offizieller Fahrschul-Bescheinigung.',
        explanationAr:
          'الإعلان b فحص نظر فوري دون موعد مع شهادة رسمية لمدرسة القيادة.',
      },
      {
        number: 17,
        situation:
          'Seitdem Sie viel im Homeoffice arbeiten, haben Sie abends häufig Kopfschmerzen und möchten Ihren Schreibtisch richtig einstellen lassen.',
        solution: 'l',
        explanationDe:
          'Anzeige l bietet einen 30-minütigen Online-Ergonomie-Check fürs Homeoffice.',
        explanationAr:
          'الإعلان l فحص إلكتروني لوضعية المكتب والشاشة في العمل المنزلي لتفادي الصداع وآلام الكتف.',
      },
      {
        number: 18,
        situation:
          'Ein Bekannter sucht einen Tierarzt für die Impfung seines jungen Hundes.',
        solution: 'x',
        explanationDe:
          'Keine Anzeige nennt tierärztliche Leistungen (Lösung x).',
        explanationAr:
          'لا يوجد أي إعلان عن طبيب بيطري أو تطعيم الحيوانات الأليفة (الإجابة x).',
      },
      {
        number: 19,
        situation:
          'Ein Freund arbeitet in einer lauten Schreinerei und sucht Beratung für maßgefertigten Gehörschutz.',
        solution: 'h',
        explanationDe:
          'Anzeige h berät im Hörakustik-Studio zu individuellem Gehörschutz für Handwerk und Konzerte.',
        explanationAr:
          'الإعلان h استشارة متخصصة حول واقيات السمع المخصصة للورش والحرف.',
      },
      {
        number: 20,
        situation:
          'Jemand hat den Überblick über mehrere Ratenzahlungen verloren und sucht kostenlose, vertrauliche Hilfe bei der Haushaltsplanung.',
        solution: 'f',
        explanationDe:
          'Anzeige f bietet kostenlose, vertrauliche Schuldner- und Budgetberatung.',
        explanationAr:
          'الإعلان f استشارة مجانية وسرية لتنظيم الميزانية والديون والأقساط.',
      },
    ],
  },
];
