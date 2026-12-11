import type { B1TelcSpezialSet } from '../types/b1TelcSpezial';

export const B1_TELC_SPEZIAL_PART_3: B1TelcSpezialSet[] = [
  // ============================================================================
  // SET 05 — Wohnen, Nachbarschaft & Stadtleben
  // ============================================================================
  {
    id: 'b1-spezial-set-05',
    setNumber: 5,
    code: 'B1-SP-05',
    titleDe: 'Set 05 · Wohnen, Nachbarschaft & Stadtleben',
    titleAr: 'المجموعة 05 · السكن، الجيرة والحياة في المدينة',
    themeTag: 'Wohnen & Stadt',
    isFreeForGuests: false,
    writtenDurationMinutes: 90,
    hoerenDurationMinutes: 30,
    schreibenDurationMinutes: 30,
    lesen1: {
      instructionDe:
        'Lesen Sie zuerst die fünf Texte und ordnen Sie jedem Text die passende Überschrift (a–j) zu.',
      instructionAr: 'اقرأ النصوص الخمسة أولاً ثم اختر العنوان الأنسب لكل نص من (a–j).',
      headings: {
        a: 'Jung und Alt wohnen unter einem Dach: Hilfe gegen Wohnraum',
        b: 'Gemeinschaftsgärten bringen Nachbarn im Viertel zusammen',
        c: 'Neue Regeln für die Mülltrennung in Mehrfamilienhäusern',
        d: 'Warum viele Familien aus dem Zentrum ins Umland ziehen',
        e: 'Kostenlose Energieberatung hilft Mietern beim Heizkosten-Sparen',
        f: 'Balkon-Solaranlagen werden in Mietwohnungen einfacher erlaubt',
        g: 'Stadtbibliothek verleiht jetzt auch Werkzeuge und Nähmaschinen',
        h: 'Straßenfest im Bahnhofsviertel wegen Bauarbeiten verschoben',
        i: 'Hausmeisterservice rund um die Uhr für Seniorenwohnungen',
        j: 'Lärmschutz: Welche Ruhezeiten am Sonntag im Haus gelten',
      },
      texts: [
        {
          number: 1,
          paragraphs: [
            'In vielen Universitätsstädten finden Studierende kaum noch bezahlbare Zimmer, während ältere Menschen oft allein in großen Wohnungen leben. Das Projekt „Wohnen für Hilfe“ bringt beide Seiten zusammen: Studierende zahlen nur eine geringe Nebenkostenpauschale und helfen dafür im Alltag — etwa beim Einkaufen, im Garten oder beim Vorlesen.',
          ],
          solution: 'a',
          explanationDe: 'Studierende und Senioren wohnen zusammen und tauschen Alltagshilfe gegen günstigen Wohnraum (Überschrift a).',
          explanationAr: 'مشروع السكن المشترك بين الشباب وكبار السن مقابل المساعدة اليومية (العنوان a).',
        },
        {
          number: 2,
          paragraphs: [
            'Auf einer früher ungenutzten Wiese zwischen drei großen Wohnhäusern in Dortmund wachsen heute Tomaten, Kräuter und Sonnenblumen. Über vierzig Mieterinnen und Mieter aus zwölf Ländern pflegen gemeinsam die Hochbeete, tauschen Rezepte aus und feiern im Sommer kleine Erntefeste. Der Garten hat die Nachbarschaft spürbar lebendiger gemacht.',
          ],
          solution: 'b',
          explanationDe: 'Ein Gemeinschaftsgarten verbindet Nachbarn unterschiedlicher Herkunft im Wohnviertel (Überschrift b).',
          explanationAr: 'الحدائق المشتركة تجمع الجيران من مختلف الثقافات وتنعش الحي (العنوان b).',
        },
        {
          number: 3,
          paragraphs: [
            'Hohe Mieten und enge Wohnungen im Stadtzentrum bewegen immer mehr junge Eltern dazu, nach Häusern oder größeren Wohnungen in kleineren Nachbarstädten zu suchen. Da viele Berufstätige heute teilweise im Homeoffice arbeiten können, nehmen sie den etwas längeren Weg in die Innenstadt gern in Kauf, wenn Kinder dafür im Grünen aufwachsen.',
          ],
          solution: 'd',
          explanationDe: 'Wegen hoher Mieten und dank Homeoffice ziehen viele Familien aus dem Zentrum ins Umland (Überschrift d).',
          explanationAr: 'تنتقل عائلات كثيرة من وسط المدينة إلى الضواحي بسبب الإيجارات والعمل عن بعد (العنوان d).',
        },
        {
          number: 4,
          paragraphs: [
            'Nicht nur für das Klima, sondern auch für den eigenen Geldbeutel lohnt sich richtiges Heizen und Lüften. Die Verbraucherzentrale schickt deshalb auf Wunsch kostenlose Fachleute direkt in die Wohnung. Sie prüfen Fensterdichtungen, stellen Heizkörper optimal ein und zeigen einfache Tricks, mit denen Haushalte bis zu fünfzehn Prozent Energie einsparen.',
          ],
          solution: 'e',
          explanationDe: 'Kostenlose Energieberater helfen Mietern konkret beim Senken der Heizkosten (Überschrift e).',
          explanationAr: 'الاستشارة المجانية للطاقة تساعد المستأجرين على خفض فاتورة التدفئة (العنوان e).',
        },
        {
          number: 5,
          paragraphs: [
            'Wer nur zweimal im Jahr eine Bohrmaschine oder eine Nähmaschine braucht, muss sie heute nicht mehr teuer kaufen. Die Zentralbibliothek hat eine „Bibliothek der Dinge“ eröffnet: Mit einem normalen Bibliotheksausweis lassen sich dort Bohrer, Kuchenformen, Beamer und sogar Wanderstöcke für zwei Wochen gebührenfrei ausleihen.',
          ],
          solution: 'g',
          explanationDe: 'In der Stadtbibliothek kann man jetzt neben Büchern auch Werkzeuge und Nähmaschinen ausleihen (Überschrift g).',
          explanationAr: 'تتيح المكتبة الآن استعارة الأدوات وآلات الخياطة مجاناً ببطاقة المكتبة (العنوان g).',
        },
      ],
    },
    lesen2: {
      instructionDe:
        'Lesen Sie den folgenden Artikel und lösen Sie die Aufgaben 6 bis 10 (a, b oder c).',
      instructionAr: 'اقرأ المقال التالي وأجب عن الأسئلة 6–10 باختيار (a أو b أو c).',
      articleTitle: 'Gute Nachbarschaft im Hochhaus: Wie ein Hausprojekt das Miteinander verändert',
      articleSubtitle: 'Von anonymen Fluren zu gemeinsamen Kochabenden und gegenseitiger Hilfe',
      paragraphs: [
        'In einem zwölfstöckigen Wohnhaus am Stadtrand von Nürnberg kannten sich die rund hundert Bewohnerinnen und Bewohner jahrelang kaum beim Namen. Man grüßte sich kurz im Aufzug, holte seine Post ab und schloss schnell wieder die Wohnungstür. Besonders ältere Menschen und neu zugezogene Familien fühlten sich in der großen Wohnanlage oft allein.',
        'Vor zwei Jahren starteten drei Mieterinnen deshalb eine einfache Idee: Sie hängten im Eingangsbereich ein großes schwarzes Brett mit dem Titel „Nachbarn helfen Nachbarn“ auf. Wer eine Leiter ausleihen wollte, jemanden zum Blumengießen im Urlaub suchte oder Unterstützung beim Ausfüllen von Formularen brauchte, konnte dort einen Zettel anbringen.',
        'Schon nach wenigen Wochen war das Brett voller Angebote und Gesuche. Ein pensionierter Elektriker bot Hilfe bei kleinen Reparaturen an, eine Studentin gab Kindern aus dem Haus günstig Nachhilfe in Mathematik, und zwei junge Familien organisierten eine Tauschkiste für Kinderkleidung im Keller. Plötzlich entstanden im Treppenhaus echte Gespräche statt nur knapper Grüße.',
        'Da das Projekt so gut ankam, stellte die Wohnungsbaugesellschaft dem Haus schließlich einen kleinen leerstehenden Raum im Erdgeschoss zur Verfügung. Dort findet nun jeden ersten Samstag im Monat ein gemeinsames Frühstück statt, zu dem jeder etwas aus seiner Küche mitbringt. Auch Konflikte — etwa wegen lauter Musik oder falsch abgestellter Kinderwagen — lassen sich seitdem viel freundlicher klären, weil man sich persönlich kennt.',
        'Hausbewohnerin Fatma Yilmaz sagt, dass sie früher überlegt hatte umzuziehen, nun aber unbedingt bleiben möchte. Das Beispiel aus Nürnberg zeigt, dass gute Nachbarschaft selbst in großen Wohnblöcken möglich ist: Oft braucht es nur ein paar engagierte Menschen, die den ersten Schritt machen.',
      ],
      questions: [
        {
          number: 6,
          question: 'Wie war die Atmosphäre im Hochhaus vor dem Projekt?',
          options: {
            a: 'Es gab ständig heftige Streitigkeiten zwischen allen Mietern.',
            b: 'Die Bewohner kannten sich kaum und lebten eher anonym nebeneinander.',
            c: 'Die meisten Wohnungen standen jahrelang leer.',
          },
          solution: 'b',
          evidenceQuote:
            'kannten sich die rund hundert Bewohnerinnen und Bewohner jahrelang kaum beim Namen. Man grüßte sich kurz im Aufzug',
          explanationDe: 'Absatz 1 beschreibt das anonyme Nebeneinander, bei dem man sich kaum beim Namen kannte.',
          explanationAr: 'لم يكن السكان يعرفون أسماء بعضهم البعض وكان التواصل يقتصر على تحية سريعة.',
        },
        {
          number: 7,
          question: 'Womit begann das Nachbarschaftsprojekt vor zwei Jahren?',
          options: {
            a: 'Mit einem schwarzen Brett für gegenseitige Hilfe im Eingangsbereich.',
            b: 'Mit einem großen Straßenfest der Stadt Nürnberg.',
            c: 'Mit einer kostenpflichtigen Smartphone-App des Vermieters.',
          },
          solution: 'a',
          evidenceQuote:
            'Sie hängten im Eingangsbereich ein großes schwarzes Brett mit dem Titel „Nachbarn helfen Nachbarn“ auf.',
          explanationDe: 'Drei Mieterinnen hängten ein schwarzes Brett im Eingangsbereich auf (Absatz 2).',
          explanationAr: 'بدأ المشروع بلوحة إعلانات في المدخل لتبادل المساعدات بين الجيران.',
        },
        {
          number: 8,
          question: 'Welches Angebot entstand unter anderem durch das schwarze Brett?',
          options: {
            a: 'Ein privater Lieferdienst für Supermärkte.',
            b: 'Mathe-Nachhilfe, kleine Reparaturen und eine Kleider-Tauschkiste.',
            c: 'Ein kostenloser Fahrdienst zum Flughafen.',
          },
          solution: 'b',
          evidenceQuote:
            'eine Studentin gab Kindern aus dem Haus günstig Nachhilfe in Mathematik, und zwei junge Familien organisierten eine Tauschkiste für Kinderkleidung im Keller',
          explanationDe: 'Absatz 3 nennt Reparaturen, Mathe-Nachhilfe und die Tauschkiste für Kinderkleidung.',
          explanationAr: 'دروس تقوية في الرياضيات، إصلاحات بسيطة، وصندوق لتبادل ملابس الأطفال.',
        },
        {
          number: 9,
          question: 'Wie hat die Wohnungsbaugesellschaft das Projekt unterstützt?',
          options: {
            a: 'Sie hat allen Mietern die Miete halbiert.',
            b: 'Sie stellte einen Gemeinschaftsraum im Erdgeschoss zur Verfügung.',
            c: 'Sie bezahlte einen Koch für das monatliche Frühstück.',
          },
          solution: 'b',
          evidenceQuote:
            'stellte die Wohnungsbaugesellschaft dem Haus schließlich einen kleinen leerstehenden Raum im Erdgeschoss zur Verfügung',
          explanationDe: 'Laut Absatz 4 bekam das Haus einen leerstehenden Raum im Erdgeschoss für Treffen.',
          explanationAr: 'وفّرت شركة الإسكان غرفة فارغة في الطابق الأرضي لاجتماعات الجيران.',
        },
        {
          number: 10,
          question: 'Welchen Nebeneffekt hat das bessere Kennenlernen im Haus?',
          options: {
            a: 'Alltagskonflikte werden heute viel freundlicher gelöst.',
            b: 'Niemand benutzt mehr den Aufzug.',
            c: 'Viele Bewohner möchten nun doch umziehen.',
          },
          solution: 'a',
          evidenceQuote:
            'lassen sich seitdem viel freundlicher klären, weil man sich persönlich kennt',
          explanationDe: 'In Absatz 4 steht, dass Konflikte (z. B. Musik, Kinderwagen) viel freundlicher gelöst werden.',
          explanationAr: 'أصبحت الخلافات اليومية تُحل بطريقة ودّية أكثر لأن الجيران يعرفون بعضهم شخصياً.',
        },
      ],
    },
    lesen3: {
      instructionDe:
        'Ordnen Sie jeder Situation (11–20) die passende Anzeige (a–l) zu. Wenn keine Anzeige passt, wählen Sie X.',
      instructionAr: 'طابق كل موقف (11–20) بالإعلان المناسب (a–l) أو اختر X.',
      notices: [
        { key: 'a', title: 'Mieterverein Nürnberg — Beratung bei Mietfragen', text: 'Nebenkostenabrechnung prüfen, Fragen zu Kaution, Mieterhöhung oder Mängeln in der Wohnung. Persönliche Rechtsberatung für Mitglieder.' },
        { key: 'b', title: 'Umzugsservice „Stark & Schnell“', text: 'Komplett-Umzüge, Möbelmontage und Entrümpelung zu Festpreisen. Kostenlose Besichtigung und Umzugskartons zum Ausleihen. Tel. 0911-448210.' },
        { key: 'c', title: 'WG-Zimmer in 3er-Wohngemeinschaft frei!', text: 'Helles 16-m²-Zimmer in ruhiger Lage nahe der U-Bahn. Gemeinsame Wohnküche, Balkon, WLAN inklusive. 420 € warm. Ideal für Studierende oder Azubis.' },
        { key: 'd', title: 'Sozialkaufhaus „Fundgrube“ — Möbel & Hausrat', text: 'Günstige gebrauchte Sofas, Tische, Regale, Lampen und Geschirr in sehr gutem Zustand. Lieferung gegen kleinen Aufpreis möglich. Mo–Sa 9–18 Uhr.' },
        { key: 'e', title: 'Maler- & Renovierungsservice Meister Klein', text: 'Wände streichen, Tapezieren und Laminat verlegen — sauber, pünktlich und zuverlässig. Ideal bei Auszug oder Einzug. Kostenloses Angebot!' },
        { key: 'f', title: 'Schlüsseldienst 24 Stunden — Faire Festpreise', text: 'Tür zugefallen oder Schlüssel abgebrochen? Wir helfen rund um die Uhr ohne versteckte Anfahrtskosten. Kartenzahlung möglich.' },
        { key: 'g', title: 'Balkon-Gärtnern: Workshop für Einsteiger', text: 'Kräuter, Tomaten und Erdbeeren selbst auf kleinem Balkon anbauen. Samstag 14–17 Uhr im Umweltzentrum. Inklusive Saatgut und Erde (15 €).' },
        { key: 'h', title: 'Nachbarschafts-Flohmarkt im Hinterhof', text: 'Am Sonntag 11–16 Uhr: Bücher, Spielzeug, Kleidung, Kaffee und selbst gebackener Kuchen. Keine Standgebühr für Bewohner des Stadtteils!' },
        { key: 'i', title: 'Bürgerbüro Online-Terminservice', text: 'Wohnsitz anmelden, Personalausweis beantragen oder Meldebescheinigung abholen: Buchen Sie Ihren Wunschtermin bequem online ohne lange Wartezeit.' },
        { key: 'j', title: 'Waschsalon „SauberFix“ — Täglich 6 bis 23 Uhr', text: 'Große Waschmaschinen bis 14 kg (ideal für Bettdecken und Gardinen) und schnelle Trockner. Waschmittel automatisch inklusive.' },
        { key: 'k', title: 'Haus- & Gartenhilfe für Senioren', text: 'Einkaufen, Fensterputzen, Rasenmähen und Begleitung zu Arztterminen. Zuverlässige Helfer aus der Nachbarschaft, abrechenbar über Pflegekasse.' },
        { key: 'l', title: 'Lagerboxen mieten — Trocken & sicher', text: 'Zwischenlager für Möbel und Kartons von 2 bis 15 m² monatlich kündbar. Zugang täglich mit persönlichem Code.' },
      ],
      situations: [
        { number: 11, situation: 'Sie sind gerade in eine neue Stadt gezogen und müssen Ihren Wohnsitz beim Amt anmelden.', solution: 'i', explanationDe: 'Beim Bürgerbüro (Anzeige i) kann man online einen Termin zur Wohnsitzanmeldung buchen.', explanationAr: 'الإعلان i يتيح حجز موعد عبر الإنترنت لتسجيل السكن في مكتب المواطنين.' },
        { number: 12, situation: 'Ihre Nebenkostenabrechnung erscheint Ihnen viel zu hoch und Sie möchten sie fachlich prüfen lassen.', solution: 'a', explanationDe: 'Der Mieterverein (Anzeige a) prüft Nebenkostenabrechnungen und berät bei Mietfragen.', explanationAr: 'جمعية المستأجرين في الإعلان a تراجع فواتير التكاليف الإضافية وتقدم استشارة.' },
        { number: 13, situation: 'Sie ziehen bald aus und suchen einen Handwerker, der Ihre Wohnung weiß streicht.', solution: 'e', explanationDe: 'Anzeige e bietet professionelles Streichen und Renovieren bei Ein- und Auszug.', explanationAr: 'الإعلان e يقدم خدمة دهان وتجديد الشقق عند الانتقال.' },
        { number: 14, situation: 'Ihr jüngerer Bruder beginnt eine Ausbildung und sucht ein bezahlbares Zimmer in einer WG.', solution: 'c', explanationDe: 'Anzeige c bietet ein WG-Zimmer für 420 € warm, ideal für Azubis und Studierende.', explanationAr: 'الإعلان c غرفة في سكن مشترك بسعر مناسب للمتدربين والطلاب.' },
        { number: 15, situation: 'Sie möchten für ein paar Monate Ihre Möbel sicher unterstellen, während Sie im Ausland arbeiten.', solution: 'l', explanationDe: 'Anzeige l vermietet monatlich kündbare, sichere Lagerboxen für Möbel.', explanationAr: 'الإعلان l يؤجر صناديق تخزين آمنة وجافة للأثاث.' },
        { number: 16, situation: 'Sie suchen einen günstigen Flug nach Istanbul für nächste Woche.', solution: 'x', explanationDe: 'Keine Anzeige bietet Flüge an → X.', explanationAr: 'لا يوجد إعلان لتذاكر طيران، إذن الإجابة X.' },
        { number: 17, situation: 'Sie haben Ihre erste eigene Wohnung und suchen preiswerte gebrauchte Möbel und Geschirr.', solution: 'd', explanationDe: 'Das Sozialkaufhaus (Anzeige d) verkauft günstige gebrauchte Möbel und Hausrat.', explanationAr: 'الإعلان d يبيع أثاثاً وأدوات منزلية مستعملة بأسعار مناسبة.' },
        { number: 18, situation: 'Ihre große Winterbettdecke passt nicht in Ihre normale Waschmaschine zu Hause.', solution: 'j', explanationDe: 'Der Waschsalon (Anzeige j) hat große 14-kg-Maschinen speziell für Bettdecken.', explanationAr: 'المغسلة في الإعلان j لديها غسالات كبيرة مناسبة للألحفة.' },
        { number: 19, situation: 'Sie möchten lernen, wie man auf einem kleinen Balkon selbst Kräuter und Tomaten zieht.', solution: 'g', explanationDe: 'Der Workshop (Anzeige g) zeigt Balkon-Gärtnern für Einsteiger.', explanationAr: 'ورشة العمل في الإعلان g تعلم زراعة الأعشاب والطماطم على الشرفة.' },
        { number: 20, situation: 'Sie suchen eine Klavierlehrerin für Ihre Tochter.', solution: 'x', explanationDe: 'Es gibt keine Anzeige für Klavierunterricht → X.', explanationAr: 'لا يوجد إعلان لدروس البيانو، إذن الإجابة X.' },
      ],
    },
    sb1: {
      instructionDe: 'Lesen Sie die folgende E-Mail und wählen Sie für jede Lücke (21–30) das passende Wort (a, b oder c).',
      instructionAr: 'اقرأ الرسالة التالية واختر الكلمة الصحيحة (a أو b أو c) لكل فراغ (21–30).',
      textTitle: 'E-Mail an einen Freund: Endlich eine neue Wohnung gefunden!',
      paragraphs: [
        'Lieber Lukas,',
        'ich habe großartige Neuigkeiten: Nach vier Monaten Suche habe ich endlich eine wunderbare Zweizimmerwohnung [21]! Sie liegt in einer ruhigen Seitenstraße, [22] trotzdem bin ich in zehn Minuten mit der Straßenbahn im Zentrum.',
        'Am besten gefällt mir der sonnige Balkon, [23] man sogar bis in den Park sehen kann. Die Küche ist schon eingebaut, sodass ich keinen neuen Herd kaufen [24]. Nur das Wohnzimmer muss ich noch streichen, [25] die Wände im Moment noch dunkelgelb sind.',
        'Am Samstag in zwei Wochen ziehe ich offiziell [26]. Ein paar Freunde helfen mir schon beim Tragen der Kartons und Möbel. Hättest du vielleicht Lust und Zeit, uns ab 10 Uhr ein bisschen [27] helfen? Natürlich sorge ich für reichlich Pizza, Kuchen [28] kalte Getränke!',
        'Und sobald alle Kisten ausgepackt sind, lade ich dich natürlich zu meiner Einweihungsparty [29]. Ruf mich doch einfach an, [30] du weißt, ob es bei dir klappt.',
        'Viele liebe Grüße\nDein Karim',
      ],
      gaps: [
        { number: 21, options: { a: 'gefunden', b: 'finden', c: 'fand' }, solution: 'a', explanationDe: 'Perfekt mit „habe“ + Partizip II: „habe ... gefunden“.', explanationAr: 'صيغة الماضي التام Perfekt مع habe تتطلب gefunden.' },
        { number: 22, options: { a: 'aber', b: 'weil', c: 'obwohl' }, solution: 'a', explanationDe: 'Hauptsatzverbindung mit Gegensatz: „..., aber trotzdem bin ich ...“.', explanationAr: 'ربط جملتين رئيسيتين بتناقض يتطلب aber.' },
        { number: 23, options: { a: 'von dem', b: 'auf dem', c: 'in dem' }, solution: 'a', explanationDe: 'Blickrichtung vom Balkon aus: „von dem man ... sehen kann“.', explanationAr: 'من الشرفة يمكن رؤية الحديقة: von dem.' },
        { number: 24, options: { a: 'darf', b: 'muss', c: 'soll' }, solution: 'b', explanationDe: 'Keine Notwendigkeit: „keinen neuen Herd kaufen muss“.', explanationAr: 'لست مضطراً لشراء موقد جديد: muss.' },
        { number: 25, options: { a: 'weil', b: 'denn', c: 'ob' }, solution: 'a', explanationDe: 'Kausaler Nebensatz mit Verb „sind“ am Ende → „weil“.', explanationAr: 'الفعل sind في نهاية الجملة لذا نستخدم weil.' },
        { number: 26, options: { a: 'ein', b: 'um', c: 'aus' }, solution: 'b', explanationDe: 'Trennbares Verb „umziehen“ (= die Wohnung wechseln): „ziehe ich ... um“.', explanationAr: 'الفعل المنفصل umziehen (الانتقال لسكن جديد) يأخذ البادئة um.' },
        { number: 27, options: { a: 'zu', b: 'um', c: 'für' }, solution: 'a', explanationDe: 'Infinitivsatz nach „Lust und Zeit haben“: „zu helfen“.', explanationAr: 'بعد Lust und Zeit haben نستخدم المصدر مع zu.' },
        { number: 28, options: { a: 'oder', b: 'und', c: 'aber' }, solution: 'b', explanationDe: 'Aufzählung: „Pizza, Kuchen und kalte Getränke“.', explanationAr: 'حرف العطف للجمع: und.' },
        { number: 29, options: { a: 'ein', b: 'mit', c: 'vor' }, solution: 'a', explanationDe: 'Trennbares Verb „einladen“: „lade ich dich ... ein“.', explanationAr: 'الفعل einladen يحتاج البادئة ein في نهاية الجملة.' },
        { number: 30, options: { a: 'sobald', b: 'bevor', c: 'obwohl' }, solution: 'a', explanationDe: 'Zeitpunkt: „sobald du weißt“ (= gleich wenn du es weißt).', explanationAr: 'بمجرد أن تعرف: sobald.' },
      ],
    },
    sb2: {
      instructionDe: 'Lesen Sie die folgende formelle E-Mail an die Hausverwaltung und wählen Sie für jede Lücke (31–40) das passende Wort (a–o).',
      instructionAr: 'اقرأ البريد الرسمي لإدارة المبنى واختر الكلمة المناسبة (a–o) لكل فراغ (31–40).',
      textTitle: 'Schadensmeldung an die Hausverwaltung: Defekte Heizung',
      paragraphs: [
        'Sehr geehrte Damen und Herren,',
        'ich wohne seit zwei Jahren in der Gartenstraße 14 im dritten Obergeschoss links und wende mich heute [31] eines Problems mit der Heizung an Sie.',
        'Seit gestern Morgen bleibt der Heizkörper im Wohnzimmer vollständig kalt, [32] ich das Ventil auf die höchste Stufe gestellt habe. Da die Temperaturen nachts derzeit [33] null Grad sinken, kühlt die Wohnung sehr schnell aus.',
        'Ich habe bereits versucht, die Heizung selbst zu entlüften, [34] leider hat das nichts geändert. Auch meine Nachbarin im vierten Stock berichtete mir heute früh, [35] ihre Heizung ebenfalls nicht richtig warm wird.',
        'Deshalb möchte ich Sie bitten, möglichst bald einen Handwerker zu schicken, [36] den Schaden zu überprüfen und zu beheben. Montag und Mittwoch bin ich ab 15:00 Uhr [37] Hause; an den anderen Tagen könnte ich den Schlüssel bei meiner Nachbarin Frau Meier hinterlegen.',
        'Bitte teilen Sie mir kurz mit, [38] der Techniker vorbeikommen kann. Sie erreichen mich jederzeit [39] meine Mobilnummer.',
        'Vielen Dank im Voraus für Ihre schnelle [40].',
        'Mit freundlichen Grüßen\nHassan El-Amrani',
      ],
      wordBank: {
        a: 'ABER',
        b: 'DASS',
        c: 'HILFE',
        d: 'OBWOHL',
        e: 'ODER',
        f: 'SEIT',
        g: 'TROTZ',
        h: 'UM',
        i: 'UNTER',
        j: 'WANN',
        k: 'WEGEN',
        l: 'WEIL',
        m: 'ZU',
        n: 'ZWISCHEN',
        o: 'ÜBER',
      },
      gaps: [
        { number: 31, solution: 'k', explanationDe: 'Präposition mit Genitiv: „wegen eines Problems“.', explanationAr: 'بسبب مشكلة (حرف جر يتطلب المضاف إليه): WEGEN.' },
        { number: 32, solution: 'd', explanationDe: 'Konzessiver Nebensatz: „obwohl ich das Ventil ... gestellt habe“.', explanationAr: 'بالرغم من أنني ضبطت الصمام: OBWOHL.' },
        { number: 33, solution: 'i', explanationDe: 'Temperaturangabe: „unter null Grad sinken“.', explanationAr: 'تحت الصفر: UNTER null Grad.' },
        { number: 34, solution: 'a', explanationDe: 'Gegensatz im Hauptsatz: „..., aber leider hat das nichts geändert“.', explanationAr: 'ولكن للأسف لم يتغير شيء: ABER.' },
        { number: 35, solution: 'b', explanationDe: 'Indirekte Wiedergabe nach „berichtete mir“: „dass ihre Heizung ...“.', explanationAr: 'بعد الفعل berichten نستخدم DASS.' },
        { number: 36, solution: 'h', explanationDe: 'Finalsatz „um ... zu überprüfen“.', explanationAr: 'لكي يفحص العطل: UM ... zu.' },
        { number: 37, solution: 'm', explanationDe: 'Feste Ortsangabe: „zu Hause“.', explanationAr: 'في المنزل: ZU Hause.' },
        { number: 38, solution: 'j', explanationDe: 'Indirekte Zeitfrage: „wann der Techniker vorbeikommen kann“.', explanationAr: 'سؤال غير مباشر عن الوقت: WANN.' },
        { number: 39, solution: 'o', explanationDe: 'Telefonische Erreichbarkeit mit Akkusativ: „über meine Mobilnummer“.', explanationAr: 'يمكنكم التواصل معي عبر رقم هاتفي المحمول: ÜBER.' },
        { number: 40, solution: 'c', explanationDe: '„für Ihre schnelle Hilfe“.', explanationAr: 'شكراً على مساعدتكم السريعة: HILFE.' },
      ],
    },
    hoeren: {
      teil1: {
        instructionDe: 'Sie hören fünf kurze Aussagen zum Thema „Stadt oder Land — Wo wohnt es sich besser?“. Richtig (+) oder falsch (-)?',
        instructionAr: 'استمع لخمس آراء حول السكن في المدينة أم الريف وحدد صحيح (+) أم خطأ (-).',
        topicDe: 'Wohnen Sie lieber in der Großstadt oder auf dem Land?',
        items: [
          { number: 41, statement: 'Sprecher 1 genießt das große Kulturangebot in der Großstadt.', solution: 'richtig', explanationDe: 'Er liebt Kinos, Theater und Restaurants direkt vor der Tür.', explanationAr: 'صحيح: يستمتع بتنوع العروض الثقافية والمطاعم في المدينة.' },
          { number: 42, statement: 'Sprecherin 2 möchte bald vom Dorf in die Innenstadt ziehen.', solution: 'falsch', explanationDe: 'Sie liebt die Ruhe und ihren großen Garten auf dem Land und möchte dort bleiben.', explanationAr: 'خطأ: تحب الهدوء والحديقة في الريف ولا تريد الانتقال للمدينة.' },
          { number: 43, statement: 'Sprecher 3 findet eine Kleinstadt mit guter Bahnverbindung ideal.', solution: 'richtig', explanationDe: 'Er wohnt in einer Kleinstadt: ruhiger als die Metropole, aber in 20 Minuten per Zug im Zentrum.', explanationAr: 'صحيح: يفضل مدينة صغيرة هادئة بقطار سريع للمركز.' },
          { number: 44, statement: 'Sprecherin 4 hat in der Großstadt problemlos eine günstige Wohnung gefunden.', solution: 'falsch', explanationDe: 'Sie musste acht Monate suchen und fand die Mieten extrem hoch.', explanationAr: 'خطأ: بحثت ثمانية أشهر وكانت الإيجارات مرتفعة جداً.' },
          { number: 45, statement: 'Sprecher 5 findet es auf dem Land gut, dass alle Nachbarn sich kennen.', solution: 'richtig', explanationDe: 'Er schätzt den engen Zusammenhalt und die Hilfsbereitschaft im Dorf.', explanationAr: 'صحيح: يقدّر الترابط وتعاون الجيران في القرية.' },
        ],
        transcript: [
          { number: 41, speaker: 'Sprecher 1', text: 'Ich bin ein echter Stadtmensch. Ich liebe es, dass ich abends spontan ins Kino, ins Theater oder in ein neues Restaurant gehen kann, ohne lange zu fahren.' },
          { number: 42, speaker: 'Sprecherin 2', text: 'Vor fünf Jahren sind wir aufs Dorf gezogen und würden nie wieder zurück in die Innenstadt wollen. Unsere Kinder können draußen spielen, und wir haben einen großen Garten.' },
          { number: 43, speaker: 'Sprecher 3', text: 'Für mich ist unsere Kleinstadt perfekt: Man hat Ruhe und faire Mieten, aber mit dem Regionalzug bin ich in zwanzig Minuten mitten in der Großstadt.' },
          { number: 44, speaker: 'Sprecherin 4', text: 'Eigentlich mag ich die Stadt sehr, aber die Wohnungssuche war furchtbar. Ich habe acht Monate gesucht, und am Ende war die Miete viel teurer als geplant.' },
          { number: 45, speaker: 'Sprecher 5', text: 'Auf dem Land kennt jeder jeden. Wenn man mal Hilfe braucht oder ein Paket ankommt, springt sofort ein Nachbar ein — das mag ich total.' },
        ],
      },
      teil2: {
        instructionDe: 'Sie hören ein Radio-Interview mit einer Wohnberaterin über die Wohnungssuche in Deutschland. Richtig (+) oder falsch (-)?',
        instructionAr: 'استمع لمقابلة مع مستشارة سكن حول البحث عن شقة في ألمانيا وحدد صحيح (+) أم خطأ (-).',
        interviewTitleDe: 'Radio-Interview: Erfolgreich eine Wohnung finden — Tipps für Mietende',
        items: [
          { number: 46, statement: 'Frau Becker berät seit zehn Jahren Wohnungssuchende in Frankfurt.', solution: 'richtig', explanationDe: 'Sie erwähnt ihre zehnjährige Beratungserfahrung in Frankfurt.', explanationAr: 'صحيح: تعمل في تقديم استشارات السكن في فرانكفورت منذ عشر سنوات.' },
          { number: 47, statement: 'Man sollte alle Bewerbungsunterlagen erst nach der Besichtigung zusammenstellen.', solution: 'falsch', explanationDe: 'Sie rät dringend, die Mappe schon vor der ersten Besichtigung komplett fertig zu haben.', explanationAr: 'خطأ: يجب تجهيز جميع الأوراق قبل موعد المعاينة.' },
          { number: 48, statement: 'Eine kurze persönliche Vorstellung in der Nachricht erhöht die Chancen auf eine Einladung.', solution: 'richtig', explanationDe: 'Vermieter schätzen höfliche, persönliche Nachrichten mit Infos zu Beruf und Haushaltsgröße.', explanationAr: 'صحيح: التعريف الشخصي المختصر والمهذب يزيد فرص الدعوة للمعاينة.' },
          { number: 49, statement: 'Die Warmmiete enthält bereits die Nebenkosten wie Heizung und Wasser.', solution: 'richtig', explanationDe: 'Sie erklärt den Unterschied zwischen Kaltmiete und Warmmiete inkl. Nebenkosten.', explanationAr: 'صحيح: الإيجار الدافئ يشمل التكاليف الإضافية مثل التدفئة والماء.' },
          { number: 50, statement: 'Die Mietkaution darf in Deutschland bis zu sechs Monatskaltmieten betragen.', solution: 'falsch', explanationDe: 'Gesetzlich erlaubt sind höchstens drei Kaltmieten.', explanationAr: 'خطأ: الحد القانوني الأقصى للتأمين هو ثلاثة أشهر إيجار بارد.' },
          { number: 51, statement: 'Bei der Besichtigung sollte man auch die Fenster, den Wasserdruck und die Heizung prüfen.', solution: 'richtig', explanationDe: 'Diese drei Punkte empfiehlt sie ausdrücklich bei jeder Wohnungsbesichtigung.', explanationAr: 'صحيح: يُنصح بفحص النوافذ وضغط الماء والتدفئة أثناء المعاينة.' },
          { number: 52, statement: 'Wohnungsbaugenossenschaften bieten oft faire und stabile Mieten an.', solution: 'richtig', explanationDe: 'Sie empfiehlt, sich auch direkt bei kommunalen Gesellschaften und Genossenschaften zu bewerben.', explanationAr: 'صحيح: الجمعيات السكنية تقدم إيجارات عادلة ومستقرة.' },
          { number: 53, statement: 'Man sollte Geld für die Kaution am besten schon vor der Besichtigung ins Ausland überweisen.', solution: 'falsch', explanationDe: 'Sie warnt streng vor Betrug: niemals Geld überweisen, bevor man die Wohnung gesehen und den Vertrag unterschrieben hat!', explanationAr: 'خطأ: تحذر بشدة من الاحتيال وعدم تحويل أي مبلغ قبل المعاينة والعقد.' },
          { number: 54, statement: 'Ein Übergabeprotokoll beim Einzug schützt Mieter bei einem späteren Auszug.', solution: 'richtig', explanationDe: 'Alle vorhandenen Kratzer oder Mängel werden darin festgehalten.', explanationAr: 'صحيح: محضر التسليم عند الدخول يحمي المستأجر لاحقاً.' },
          { number: 55, statement: 'Die Beratungsstelle hilft auch kostenlos beim Prüfen von Mietverträgen.', solution: 'richtig', explanationDe: 'Sie bietet eine kostenlose Erstprüfung von Mietverträgen an.', explanationAr: 'صحيح: يساعد المركز أيضاً في مراجعة عقود الإيجار.' },
        ],
        transcript: [
          { speaker: 'Moderator', text: 'Herzlich willkommen! Eine Wohnung in der Großstadt zu finden ist oft schwer. Heute gibt uns Petra Becker Tipps — sie berät seit zehn Jahren Wohnungssuchende in Frankfurt. Frau Becker, was ist der häufigste Fehler?' },
          { speaker: 'Frau Becker', text: 'Viele fangen erst nach der Besichtigung an, Gehaltsnachweise oder die Schufa-Auskunft zu besorgen. Dann ist die Wohnung meist schon weg. Halten Sie Ihre Mappe immer sofort bereit und schreiben Sie eine freundliche, persönliche Anfrage!' },
          { speaker: 'Moderator', text: 'Viele Neulinge verwechseln Kaltmiete und Warmmiete. Was ist der Unterschied?' },
          { speaker: 'Frau Becker', text: 'Die Kaltmiete ist nur der reine Preis für die Wohnung. In der Warmmiete sind bereits die monatlichen Nebenkosten wie Heizung, Wasser und Müllabfuhr enthalten. Strom und Internet kommen meist extra dazu.' },
          { speaker: 'Moderator', text: 'Und wie hoch darf die Kaution sein?' },
          { speaker: 'Frau Becker', text: 'Gesetzlich höchstens drei Monatskaltmieten — und ganz wichtig: Überweisen Sie niemals Geld vor einer Besichtigung! Wenn jemand eine Kaution vorab per Auslandsüberweisung verlangt, handelt es sich fast immer um Betrug.' },
          { speaker: 'Moderator', text: 'Worauf sollte man bei der Besichtigung und beim Einzug achten?' },
          { speaker: 'Frau Becker', text: 'Schauen Sie sich Fenster, Heizkörper und Wasserdruck genau an. Beim Einzug sollten Sie unbedingt ein schriftliches Übergabeprotokoll machen, damit alte Mängel dokumentiert sind. Außerdem lohnt es sich sehr, direkt bei Wohnungsbaugenossenschaften anzufragen — dort sind die Mieten oft besonders fair. Und falls Sie unsicher sind: Wir prüfen Ihren Mietvertrag in unserer Beratungsstelle gern kostenlos.' },
        ],
      },
      teil3: {
        instructionDe: 'Sie hören fünf kurze Nachrichten rund um Haus & Nachbarschaft. Richtig (+) oder falsch (-)?',
        instructionAr: 'استمع لخمس رسائل قصيرة حول المنزل والجيرة وحدد صحيح (+) أم خطأ (-).',
        items: [
          { number: 56, statement: 'Morgen Vormittag wird im Haus für zwei Stunden das Wasser abgestellt.', solution: 'richtig', explanationDe: 'Von 9 bis 11 Uhr wird das Wasser wegen Rohrarbeiten abgestellt.', explanationAr: 'صحيح: سينقطع الماء غداً من التاسعة حتى الحادية عشرة صباحاً.' },
          { number: 57, statement: 'Die Müllabfuhr holt die gelben Säcke diese Woche schon am Dienstag ab.', solution: 'falsch', explanationDe: 'Wegen des Feiertags verschiebt sich die Abholung um einen Tag auf Donnerstag.', explanationAr: 'خطأ: تأجلت عملية جمع النفايات إلى يوم الخميس.' },
          { number: 58, statement: 'Nachbarin Frau König hat ein Paket für Herrn Mansour angenommen.', solution: 'richtig', explanationDe: 'Er kann das Paket ab 18 Uhr im zweiten Stock rechts abholen.', explanationAr: 'صحيح: استلمت الجارة طرداً له ويمكنه أخذه بعد السادسة مساءً.' },
          { number: 59, statement: 'Der Aufzug im Gebäude ist die ganze Woche defekt.', solution: 'falsch', explanationDe: 'Die Wartung dauert heute nur bis 14 Uhr.', explanationAr: 'خطأ: الصيانة تستمر اليوم حتى الساعة الثانية ظهراً فقط.' },
          { number: 60, statement: 'Am Samstag findet im Innenhof ein gemeinsames Nachbarschaftsgrillen statt.', solution: 'richtig', explanationDe: 'Die Hausgemeinschaft lädt ab 16 Uhr zum Grillen ein.', explanationAr: 'صحيح: حفلة شواء للجيران يوم السبت الساعة الرابعة عصراً.' },
        ],
        transcript: [
          { number: 56, contextDe: 'Nachricht der Hausverwaltung', text: 'Achtung, liebe Mieterinnen und Mieter der Lindenstraße 8: Wegen dringender Rohrarbeiten müssen wir morgen von 9 bis 11 Uhr das Wasser im gesamten Haus abstellen. Bitte legen Sie sich einen kleinen Vorrat an.' },
          { number: 57, contextDe: 'Ansage der Stadtreinigung', text: 'Wichtiger Hinweis zur Müllabfuhr: Wegen des Feiertags am Montag verschiebt sich die Abholung der gelben Säcke diese Woche von Mittwoch auf Donnerstag. Bitte stellen Sie die Säcke bis 7 Uhr bereit.' },
          { number: 58, contextDe: 'Nachricht auf dem Anrufbeantworter', text: 'Hallo Herr Mansour, hier ist Ihre Nachbarin Frau König aus dem zweiten Stock rechts. Der Postbote hat heute Mittag ein großes Paket für Sie bei mir abgegeben. Kommen Sie einfach heute Abend ab 18 Uhr vorbei!' },
          { number: 59, contextDe: 'Hinweis vom Hausmeister', text: 'Guten Morgen zusammen! Heute zwischen 10 und 14 Uhr findet die jährliche Wartung unseres Aufzugs statt. In dieser Zeit benutzen Sie bitte das Treppenhaus. Ab 14 Uhr läuft alles wieder normal.' },
          { number: 60, contextDe: 'Einladung der Hausgemeinschaft', text: 'Liebe Nachbarn, das Wetter soll wunderbar werden! Deshalb laden wir alle am Samstag ab 16 Uhr herzlich zum gemeinsamen Nachbarschaftsgrillen im Innenhof ein. Grill und Kohle sind da!' },
        ],
      },
    },
    schreiben: {
      instructionDe:
        'Ihre neuen Nachbarn haben Sie zu einem kleinen Einzugsfest eingeladen. Schreiben Sie eine Antwort (ca. 120–150 Wörter) und gehen Sie auf alle vier Punkte ein.',
      instructionAr: 'دعاك جيرانك الجدد لحفلة الانتقال للسكن. اكتب رداً (120–150 كلمة) يشمل النقاط الأربع.',
      promptTitleDe: 'Antwort auf die Einladung der neuen Nachbarn',
      receivedMessageDe:
        'Liebe Nachbarin, lieber Nachbar! Wir sind letzte Woche in den 2. Stock links eingezogen und möchten das Haus gern besser kennenlernen. Deshalb laden wir Sie am Samstag um 17 Uhr herzlich zu Kaffee, Kuchen und kleinen Snacks bei uns ein. Geben Sie uns gern kurz Bescheid! Herzliche Grüße, Familie Hartmann',
      guidingPoints: [
        { de: 'Heißen Sie Familie Hartmann herzlich im Haus willkommen und bedanken Sie sich.', ar: 'رحّب بعائلة هارتمان في المبنى واشكرهم على الدعوة.' },
        { de: 'Stellen Sie sich kurz vor (Name, Etage, wer bei Ihnen wohnt).', ar: 'عرّف بنفسك باختصار (الاسم، الطابق، من يسكن معك).' },
        { de: 'Sagen Sie zu und bieten Sie an, etwas zum Essen oder Trinken mitzubringen.', ar: 'وافق على الحضور واعرض إحضار طعام أو مشروبات.' },
        { de: 'Bieten Sie praktische Hilfe im neuen Viertel an (z. B. Einkaufen, Ärzte, Bus).', ar: 'اعرض مساعدتك العملية في الحي الجديد.' },
      ],
      redemittel: [
        { de: 'Herzlich willkommen in unserem Haus! Vielen Dank für Ihre freundliche Einladung.', ar: 'أهلاً وسهلاً بكم في مبنانا! شكراً جزيلاً على دعوتكم اللطيفة.' },
        { de: 'Wir wohnen direkt über Ihnen im dritten Stock.', ar: 'نحن نسكن فوقكم مباشرة في الطابق الثالث.' },
        { de: 'Gern bringe ich eine Spezialität aus meiner Heimat mit.', ar: 'بكل سرور سأحضر طبقاً تقليدياً من بلدي.' },
      ],
      modelLetterDe: `Liebe Familie Hartmann,

herzlich willkommen in unserem Haus! Vielen Dank für Ihre sehr nette Einladung, über die ich mich wirklich gefreut habe. Es ist schön, dass Sie die Nachbarschaft direkt kennenlernen möchten.

Kurz zu mir: Ich heiße Samira, wohne seit drei Jahren zusammen mit meinem Mann im dritten Stock rechts und arbeite als Apothekerin. Wir fühlen uns hier in der Straße sehr wohl, weil das Haus ruhig und freundlich ist.

Am Samstag um 17 Uhr kommen wir sehr gern vorbei! Damit Sie nicht alles allein vorbereiten müssen, bringe ich gern marokkanisches Gebäck und frischen Minztee mit. Falls jemand Allergien hat, sagen Sie mir bitte einfach kurz Bescheid.

Wenn Sie in den ersten Wochen Fragen zum Stadtteil haben — etwa zu guten Bäckereien, Ärzten oder den besten Busverbindungen —, helfen wir Ihnen jederzeit sehr gern weiter.

Wir freuen uns schon auf Samstag!

Herzliche Grüße
Samira & Karim`,
      modelLetterAr: `عائلة هارتمان العزيزة،

أهلاً وسهلاً بكم في مبنانا! شكراً جزيلاً على دعوتكم اللطيفة التي أسعدتني حقاً.

نبذة سريعة عني: اسمي سميرة وأسكن منذ ثلاث سنوات مع زوجي في الطابق الثالث يميناً وأعمل صيدلانية، ونشعر براحة كبيرة في هذا الحي الهادئ.

سنحضر يوم السبت الساعة الخامسة بكل سرور! وحتى لا تحضروا كل شيء وحدكم، سأحضر معي حلويات مغربية وشاي النعناع الطازج.

وإذا كانت لديكم أي أسئلة عن الحي مثل المخابز أو الأطباء أو خطوط الحافلات، فنحن جاهزون للمساعدة دائماً.

نتطلع للقائكم يوم السبت!
تحياتي القلبية
سميرة وكريم`,
    },
    sprechen: {
      teil1: {
        titleDe: 'Teil 1: Kontaktaufnahme (Sich kennenlernen)',
        taskDe: 'Sprechen Sie mit Ihrer Partnerin / Ihrem Partner über Ihre aktuelle Wohnsituation und Ihren Traum vom Wohnen.',
        taskAr: 'تحدثا عن وضع السكن الحالي وعن حلم السكن المثالي.',
        topics: [
          { de: 'Wohnung, WG oder Haus?', ar: 'شقة أم سكن مشترك أم منزل؟' },
          { de: 'Lage & Nachbarschaft', ar: 'الموقع والجيرة' },
          { de: 'Was Ihnen zu Hause besonders wichtig ist', ar: 'ما يهمك جداً في المنزل' },
          { de: 'Unterschiede zum Wohnen im Heimatland', ar: 'الاختلافات عن السكن في بلدك الأصلي' },
        ],
        redemittel: [
          { de: 'Besonders wichtig ist mir eine helle Wohnung mit Balkon.', ar: 'المهم بالنسبة لي جداً شقة مشرقة مع شرفة.' },
          { de: 'Mit meinen Nachbarn verstehe ich mich zum Glück sehr gut.', ar: 'لحسن الحظ علاقتي بجيراني ممتازة.' },
        ],
        sampleDialogue: [
          { speaker: 'Teilnehmer/in A', text: 'Hallo, ich bin Layla. Ich wohne in einer kleinen Zweizimmerwohnung mit Balkon und habe sehr freundliche Nachbarn. Wie wohnst du?' },
          { speaker: 'Teilnehmer/in B', text: 'Ich bin Tobias und lebe momentan in einer Dreier-WG in der Nähe der Universität. Das ist günstig und man ist nie allein.' },
        ],
      },
      teil2: {
        titleDe: 'Teil 2: Über ein Thema sprechen',
        topicDe: 'Wohngemeinschaft (WG) oder eigene Wohnung?',
        topicAr: 'السكن المشترك أم شقة خاصة مستقلة؟',
        statementA: {
          person: 'Klara (23, Auszubildende)',
          quote: 'In einer WG teilt man sich die Miete und die Nebenkosten. Außerdem kochen wir oft zusammen, reden über unseren Tag und fühlen uns in einer fremden Stadt nicht einsam.',
        },
        statementB: {
          person: 'Anton (35, Techniker)',
          quote: 'Nach der Arbeit brauche ich meine Ruhe. In einer eigenen Wohnung muss ich mich mit niemandem über Putzpläne, laute Musik oder ein besetztes Bad streiten.',
        },
        guidingQuestions: [
          'Stellen Sie die Aussage auf Ihrer Karte kurz vor.',
          'Haben Sie selbst schon einmal in einer WG gewohnt?',
          'Welche Regeln sind wichtig, damit das Zusammenleben gut funktioniert?',
        ],
        redemittel: [
          { de: 'Für Studierende und Neuzugezogene finde ich eine WG ideal.', ar: 'للطلاب والقادمين الجدد أجد السكن المشترك مثالياً.' },
          { de: 'Später wünschen sich jedoch die meisten mehr Privatsphäre.', ar: 'ولكن لاحقاً يفضل معظم الناس خصوصية أكبر.' },
        ],
        sampleDialogue: [
          { speaker: 'Teilnehmer/in A', text: 'Klara betont, dass eine WG günstiger ist und man schnell Anschluss findet. Gerade am Anfang in einer neuen Stadt stimmt das total.' },
          { speaker: 'Teilnehmer/in B', text: 'Anton schätzt dagegen seine Ruhe und keine Diskussionen über den Putzplan. Deshalb kommt es stark auf die Lebensphase an.' },
        ],
      },
      teil3: {
        titleDe: 'Teil 3: Gemeinsam etwas planen',
        scenarioDe: 'Sie möchten für Ihr Wohnhaus am Wochenende einen gemeinsamen Nachbarschaftstag (Flohmarkt & Kaffee im Hof) organisieren. Planen Sie das Fest zusammen.',
        scenarioAr: 'تريدان تنظيم يوم للجيران في المبنى (سوق مستعمل وقهوة في الفناء). خططا للفعالية معاً.',
        planningPoints: [
          { de: 'Datum, Uhrzeit & Genehmigung durch die Hausverwaltung', ar: 'التاريخ والوقت وموافقة إدارة المبنى' },
          { de: 'Information an alle Nachbarn (Aushang im Treppenhaus)', ar: 'إبلاغ جميع الجيران (إعلان في المدخل)' },
          { de: 'Tische, Kaffee, Kuchen & Spiele für Kinder', ar: 'الطاولات، القهوة، الكعك وألعاب الأطفال' },
          { de: 'Aufräumen nach dem Fest', ar: 'التنظيف بعد انتهاء الحفل' },
        ],
        redemittel: [
          { de: 'Ich gestalte gern einen schönen Aushang auf Deutsch und hänge ihn im Flur auf.', ar: 'سأصمم بكل سرور إعلاناً جميلاً وأعلقه في المدخل.' },
          { de: 'Sollen wir vorher kurz die Hausverwaltung informieren?', ar: 'هل نبلغ إدارة المبنى مسبقاً بشكل سريع؟' },
        ],
        sampleDialogue: [
          { speaker: 'Teilnehmer/in A', text: 'Lass uns den Nachbarschaftstag für Sonntag von 14 bis 18 Uhr planen! Ich rufe morgen die Hausverwaltung an und frage wegen des Hofes.' },
          { speaker: 'Teilnehmer/in B', text: 'Super! Ich schreibe den Aushang fürs Treppenhaus und organisiere zwei Klapptische sowie Kaffee und Kuchen. Am Ende räumen wir alle zusammen auf.' },
        ],
      },
    },
  },
];
