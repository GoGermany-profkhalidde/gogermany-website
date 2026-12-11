import type { B1TelcSpezialSet } from '../types/b1TelcSpezial';

export const B1_TELC_SPEZIAL_PART_1: B1TelcSpezialSet[] = [
  // ============================================================================
  // SET 01 — Alltag, Ehrenamt & Medien (Gratis für Gäste)
  // ============================================================================
  {
    id: 'b1-spezial-set-01',
    setNumber: 1,
    code: 'B1-SP-01',
    titleDe: 'Set 01 · Alltag, Ehrenamt & Medien',
    titleAr: 'المجموعة 01 · الحياة اليومية، العمل التطوعي والإعلام',
    themeTag: 'Alltag & Medien',
    isFreeForGuests: true,
    writtenDurationMinutes: 90,
    hoerenDurationMinutes: 30,
    schreibenDurationMinutes: 30,
    lesen1: {
      instructionDe:
        'Lesen Sie zuerst die fünf Texte. Lesen Sie dann die zehn Überschriften (a–j) und entscheiden Sie, welche Überschrift am besten zu welchem Text passt. Jede Überschrift darf nur einmal verwendet werden.',
      instructionAr:
        'اقرأ النصوص الخمسة أولاً ثم اختر العنوان الأنسب لكل نص من العناوين العشرة (a–j). يُستخدم كل عنوان مرة واحدة فقط.',
      headings: {
        a: 'Nachbarschaftshilfe über eine neue Stadtteil-App',
        b: 'Warum immer mehr Jugendliche wieder Bücher aus Papier lesen',
        c: 'Reparatur-Cafés retten alte Elektrogeräte vor dem Müll',
        d: 'Kostenlose Computerkurse für Seniorinnen und Senioren im Bürgerhaus',
        e: 'Neue Öffnungszeiten für alle öffentlichen Bibliotheken',
        f: 'Studie zeigt: Weniger Bildschirmzeit verbessert den Schlaf',
        g: 'Ehrenamtliche Vorlesepaten besuchen Grundschulen am Nachmittag',
        h: 'Flohmarkt für gebrauchte Fahrräder im Stadtpark',
        i: 'Lokaler Radiosender sucht junge Moderatorinnen und Moderatoren',
        j: 'Gemeinsam kochen gegen die Einsamkeit im Viertel',
      },
      texts: [
        {
          number: 1,
          paragraphs: [
            'Jeden zweiten Samstag im Monat öffnen im Gemeindesaal von Hannover-Linden lange Werkbänke. Freiwillige Technikerinnen und Rentner helfen dort Besucherinnen und Besuchern dabei, kaputte Kaffeemaschinen, Toaster oder Lampen wieder zum Laufen zu bringen. Die Reparatur kostet nichts; bezahlt werden müssen nur eventuelle Ersatzteile. Ziel der Initiative ist es, weniger Elektroschrott zu produzieren und praktisches Wissen weiterzugeben.',
          ],
          solution: 'c',
          explanationDe:
            'Im Text geht es um ehrenamtliche Helfer, die kaputte Elektrogeräte kostenlos reparieren, um Elektroschrott zu vermeiden — genau das beschreibt Überschrift c.',
          explanationAr:
            'يتحدث النص عن مقاهي الإصلاح التي ينقذ فيها المتطوعون الأجهزة الكهربائية القديمة من النفايات، وهذا يطابق العنوان c.',
        },
        {
          number: 2,
          paragraphs: [
            'Eine aktuelle Umfrage unter Schülerinnen und Schülern zwischen 14 und 18 Jahren hat Buchhändler überrascht: Trotz Smartphones und Streaming-Diensten greifen viele Jugendliche abends wieder öfter zu gedruckten Romanen. Besonders beliebte Buchtipps verbreiten sich zunächst über kurze Videos in sozialen Netzwerken und sorgen dann dafür, dass junge Leserinnen und Leser echte Buchhandlungen besuchen.',
          ],
          solution: 'b',
          explanationDe:
            'Der Text erklärt, dass Jugendliche trotz digitaler Medien wieder häufiger gedruckte Bücher lesen (Überschrift b).',
          explanationAr:
            'يوضح النص سبب عودة المزيد من الشباب لقراءة الكتب الورقية رغم الهواتف الذكية، لذا العنوان الصحيح هو b.',
        },
        {
          number: 3,
          paragraphs: [
            'Wer abends vor dem Einschlafen noch eine Stunde lang Nachrichten am Smartphone liest, schläft laut einer Untersuchung der Universität Köln deutlich unruhiger. Das helle Licht der Displays signalisiert dem Gehirn, dass es noch Tag ist. Teilnehmende, die ihr Handy 45 Minuten vor dem Zubettgehen weglegten, wachten morgens erholter auf und konnten sich tagsüber besser konzentrieren.',
          ],
          solution: 'f',
          explanationDe:
            'Die Kölner Studie belegt den Zusammenhang zwischen geringerer Bildschirmzeit am Abend und besserem Schlaf (Überschrift f).',
          explanationAr:
            'تؤكد الدراسة أن تقليل وقت الشاشة قبل النوم يحسّن جودة النوم والتركيز، وهو ما يعبر عنه العنوان f.',
        },
        {
          number: 4,
          paragraphs: [
            'Im Stadtteilzentrum Nord treffen sich dienstags und donnerstags ältere Menschen, die sicherer im Umgang mit Tablets, Online-Banking und digitalen Fahrkarten werden möchten. Studierende der örtlichen Hochschule erklären Schritt für Schritt, wie man E-Mails verschickt, Arzttermine online bucht und verdächtige Nachrichten erkennt. Die Teilnahme ist kostenlos und ohne Vorkenntnisse möglich.',
          ],
          solution: 'd',
          explanationDe:
            'Im Bürgerhaus/Stadtteilzentrum lernen ältere Menschen kostenlos den Umgang mit digitalen Geräten (Überschrift d).',
          explanationAr:
            'يدور النص حول دورات مجانية لاستخدام الحاسوب والأجهزة الرقمية لكبار السن، وبالتالي العنوان d هو الصحيح.',
        },
        {
          number: 5,
          paragraphs: [
            'Seit diesem Schuljahr kommen einmal pro Woche 25 freiwillige Helferinnen und Helfer in verschiedene Grundschulen der Region. Nach dem regulären Unterricht setzen sie sich in kleinen Gruppen mit Kindern zusammen und lesen spannende Abenteuer- und Tiergeschichten vor. Lehrkräfte berichten, dass die Kinder dadurch nicht nur ihren Wortschatz erweitern, sondern auch mehr Freude am eigenen Lesen entwickeln.',
          ],
          solution: 'g',
          explanationDe:
            'Freiwillige kommen nachmittags in Grundschulen, um Kindern Geschichten vorzulesen — genau das trifft Überschrift g.',
          explanationAr:
            'يتناول النص متطوعين يزورون المدارس الابتدائية بعد الظهر للقراءة للأطفال، وهذا يطابق العنوان g.',
        },
      ],
    },
    lesen2: {
      instructionDe:
        'Lesen Sie den folgenden Zeitungsartikel und lösen Sie die Aufgaben 6 bis 10. Entscheiden Sie, welche Lösung (a, b oder c) richtig ist.',
      instructionAr:
        'اقرأ المقال الصحفي التالي ثم أجب عن الأسئلة من 6 إلى 10 باختيار الإجابة الصحيحة (a أو b أو c).',
      articleTitle: 'Ein Monat ohne Smartphone: Was eine Familie in Bremen erlebt hat',
      articleSubtitle: 'Weniger Stress, mehr Gespräche — aber auch überraschende Hindernisse im Alltag',
      paragraphs: [
        'Als die Familie Berger aus Bremen im Januar beschloss, dreißig Tage lang auf ihre Smartphones zu verzichten, reagierten Freunde und Kollegen zunächst ungläubig. Mutter Katrin (42), Vater Thomas (45) und ihre beiden Kinder Lukas (15) und Mia (12) merkten schon länger, dass beim Abendessen ständig Nachrichten blinkten und jeder nach der Arbeit oder Schule allein auf seinen Bildschirm schaute. Deshalb schlossen sie alle vier Handys für einen Monat in eine Holzkiste im Flur ein.',
        'Für dringende Anrufe nutzte die Familie wieder das alte Festnetztelefon im Wohnzimmer und kaufte zwei einfache Tastenhandys ohne Internetzugang. Schon in der ersten Woche fiel Katrin Berger auf, wie oft sie automatisch in ihre Jackentasche griff, wenn sie an der Straßenbahnhaltestelle warten musste. Ohne Smartphone dauerte das Warten anfangs länger, doch bald begann sie, andere Fahrgäste zu beobachten oder ein Buch aus der Tasche zu holen.',
        'Die größte Herausforderung war allerdings nicht die Freizeit, sondern die Organisation des Alltags. Da die Kinder keinen Zugang mehr zu den Klassen-Chats hatten, mussten sie Mitschüler abends anrufen, um Änderungen im Stundenplan zu erfahren. Auch beim Einkaufen und auf Ausflügen fehlten digitale Fahrpläne und Navigationskarten. Vater Thomas druckte deshalb sonntags wichtige Busverbindungen aus und kaufte einen gedruckten Stadtplan für das Handschuhfach.',
        'Nach zwei Wochen veränderte sich die Stimmung zu Hause deutlich. Lukas, der sonst abends oft bis Mitternacht kurze Videos angesehen hatte, spielte plötzlich wieder Gitarre und verabredete sich häufiger persönlich mit Freunden auf dem Sportplatz. Die Familie kochte öfter gemeinsam, redete länger am Esstisch und machte am Wochenende eine Fahrradtour, ohne jedes Foto sofort zu teilen.',
        'Am Ende des Experiments holten alle ihre Smartphones wieder aus der Holzkiste, doch ganz zurück zum alten Alltag wollen die Bergers nicht. Seit Februar gelten zu Hause feste Regeln: Ab 20 Uhr liegen alle Geräte im Flur auf einer Ladestation, und im Schlafzimmer sind Handys komplett verboten. Katrin Berger zieht ein klares Fazit: Das Smartphone sei ein nützliches Werkzeug, dürfe aber nicht das Familienleben bestimmen.',
      ],
      questions: [
        {
          number: 6,
          question: 'Warum hat Familie Berger das Experiment ohne Smartphone gestartet?',
          options: {
            a: 'Weil die Handys der Kinder kaputt gegangen waren.',
            b: 'Weil die Geräte die gemeinsame Familienzeit immer öfter störten.',
            c: 'Weil die Schule ein Handyverbot für alle Familien eingeführt hatte.',
          },
          solution: 'b',
          evidenceQuote:
            'dass beim Abendessen ständig Nachrichten blinkten und jeder nach der Arbeit oder Schule allein auf seinen Bildschirm schaute',
          explanationDe:
            'Im ersten Absatz steht, dass ständig Nachrichten beim Abendessen blinkten und jeder allein auf seinen Bildschirm schaute.',
          explanationAr:
            'بدأت العائلة التجربة لأن الهواتف والرسائل كانت تقاطع وقت العائلة باستمرار وتجعل كل فرد ينظر لشاشته بمفرده.',
        },
        {
          number: 7,
          question: 'Wie blieb die Familie während des Monats telefonisch erreichbar?',
          options: {
            a: 'Sie nutzte das Festnetztelefon und einfache Handys ohne Internet.',
            b: 'Sie benutzte die Smartphones nur morgens für zehn Minuten.',
            c: 'Sie kommunizierte ausschließlich über E-Mails am Arbeitsplatz.',
          },
          solution: 'a',
          evidenceQuote:
            'nutzte die Familie wieder das alte Festnetztelefon im Wohnzimmer und kaufte zwei einfache Tastenhandys ohne Internetzugang',
          explanationDe:
            'Absatz 2 nennt ausdrücklich das Festnetztelefon und zwei einfache Tastenhandys ohne Internetzugang.',
          explanationAr:
            'استخدمت العائلة الهاتف الأرضي القديم وهاتفين بسيطين بأزرار بدون إنترنت للاتصالات الضرورية.',
        },
        {
          number: 8,
          question: 'Was war für die Familie im Alltag besonders schwierig?',
          options: {
            a: 'Die Kinder fanden keine Freizeitbeschäftigung mehr.',
            b: 'Informationen zu Schule, Fahrplänen und Wegen waren schwerer zu bekommen.',
            c: 'Die Großeltern konnten die Familie nicht mehr besuchen.',
          },
          solution: 'b',
          evidenceQuote:
            'Da die Kinder keinen Zugang mehr zu den Klassen-Chats hatten, mussten sie Mitschüler abends anrufen, um Änderungen im Stundenplan zu erfahren.',
          explanationDe:
            'Im dritten Absatz wird beschrieben, dass Klassen-Chats, digitale Fahrpläne und Navigationskarten fehlten.',
          explanationAr:
            'الصعوبة الأكبر كانت في تنظيم الحياة اليومية مثل معرفة تغييرات الجدول المدرسي ومواعيد الحافلات بدون التطبيقات.',
        },
        {
          number: 9,
          question: 'Was veränderte sich bei Sohn Lukas nach zwei Wochen?',
          options: {
            a: 'Er schaute noch mehr Videos am Computer an.',
            b: 'Er widmete sich wieder Hobbys und traf Freunde häufiger direkt.',
            c: 'Er brach das Experiment vorzeitig ab.',
          },
          solution: 'b',
          evidenceQuote:
            'spielte plötzlich wieder Gitarre und verabredete sich häufiger persönlich mit Freunden auf dem Sportplatz',
          explanationDe:
            'Lukas spielte wieder Gitarre und traf sich persönlich mit Freunden auf dem Sportplatz (Absatz 4).',
          explanationAr:
            'بعد أسبوعين عاد لوكاس للعزف على الجيتار ومقابلة أصدقائه شخصياً في الملعب بدلاً من مشاهدة الفيديوهات.',
        },
        {
          number: 10,
          question: 'Wie geht die Familie nach dem Ende des Experiments mit den Smartphones um?',
          options: {
            a: 'Sie verzichtet nun dauerhaft auf alle Smartphones.',
            b: 'Sie nutzt die Handys wieder genau wie vor dem Experiment.',
            c: 'Sie hält sich abends und im Schlafzimmer an feste Handyregeln.',
          },
          solution: 'c',
          evidenceQuote:
            'Ab 20 Uhr liegen alle Geräte im Flur auf einer Ladestation, und im Schlafzimmer sind Handys komplett verboten.',
          explanationDe:
            'Laut Absatz 5 nutzen sie die Handys wieder, aber mit festen Regeln ab 20 Uhr und einem Verbot im Schlafzimmer.',
          explanationAr:
            'عادت العائلة لاستخدام الهواتف ولكن وفق قواعد ثابتة: وضعها في الممر منذ الثامنة مساءً ومنعها تماماً في غرفة النوم.',
        },
      ],
    },
    lesen3: {
      instructionDe:
        'Lesen Sie zuerst die zehn Situationen (11–20) und dann die zwölf Anzeigen (a–l). Finden Sie für jede Situation die passende Anzeige. Wenn es keine passende Anzeige gibt, wählen Sie X.',
      instructionAr:
        'اقرأ المواقف العشرة (11–20) ثم الإعلانات الاثني عشر (a–l)، واختر الإعلان المناسب لكل موقف. إذا لم يوجد إعلان مناسب اختر X.',
      notices: [
        {
          key: 'a',
          title: 'Ehrenamt im Tierheim Süd',
          text: 'Wir suchen zuverlässige Tierfreunde ab 18 Jahren, die am Wochenende mit unseren Hunden spazieren gehen oder bei der Pflege der Katzen helfen. Einweisung jeden Samstag um 10 Uhr. Tel. 0421-553120.',
        },
        {
          key: 'b',
          title: 'Sprachcafé Deutsch–Arabisch–Englisch',
          text: 'Jeden Mittwoch von 17:30 bis 19:30 Uhr im Kulturhaus Mitte. In lockerer Runde sprechen wir über Alltag, Beruf und Kultur. Getränke frei, keine Anmeldung nötig.',
        },
        {
          key: 'c',
          title: 'Fotokurs für Einsteiger (Wochenende)',
          text: 'Lernen Sie an einem Samstag- und Sonntagvormittag die Grundlagen Ihrer Digitalkamera: Licht, Porträts und Straßenfotografie. Eigene Kamera erforderlich. Gebühr: 65 €. www.foto-atelier-nord.de',
        },
        {
          key: 'd',
          title: 'Hilfe bei Bewerbungen — Kostenlose Beratung',
          text: 'Unsere erfahrenen Coaches prüfen Lebenslauf und Anschreiben auf Deutsch und üben mit Ihnen das Vorstellungsgespräch. Immer donnerstags 15–18 Uhr im Jugend- und Berufszentrum.',
        },
        {
          key: 'e',
          title: 'Gebrauchte Laptops & Tablets günstig kaufen',
          text: 'Generalüberholte Business-Geräte mit 12 Monaten Garantie, ideal für Schule, Studium und Homeoffice. Beratung auch auf Englisch. Technik-Börse am Bahnhof, Mo–Sa 10–19 Uhr.',
        },
        {
          key: 'f',
          title: 'Kinderbetreuung am Abend gesucht!',
          text: 'Nette Familie sucht erfahrene Babysitterin für zwei Kinder (4 und 7 Jahre), zweimal im Monat freitags ab 19 Uhr. Gute Bezahlung, Nichtraucherin bevorzugt.',
        },
        {
          key: 'g',
          title: 'Stadtführung per Fahrrad — Jeden Sonntag',
          text: 'Entdecken Sie versteckte Parks, historische Brücken und moderne Architektur in 3 Stunden. Leihfahrräder können für 8 € dazugebucht werden. Treffpunkt: Marktplatz 11 Uhr.',
        },
        {
          key: 'h',
          title: 'Gitarrenunterricht für Jugendliche und Erwachsene',
          text: 'Einzel- oder Kleingruppenunterricht für Anfänger und Fortgeschrittene. Erste Probestunde gratis! Leihinstrumente für die ersten zwei Monate vorhanden. Tel. 0421-889410.',
        },
        {
          key: 'i',
          title: 'Lernpaten für Grundschulkinder gesucht',
          text: 'Unterstützen Sie Kinder beim Lesen und bei den Hausaufgaben (2 Stunden pro Woche am Nachmittag). Ehrenamtlich mit Fahrtkostenerstattung und Zertifikat für den Lebenslauf.',
        },
        {
          key: 'j',
          title: 'Kino-Abend in Originalfassung mit Untertiteln',
          text: 'Jeden Dienstag um 20 Uhr zeigen wir europäische Filme mit deutschen Untertiteln im Programmkino „Lichtblick“. Studierende zahlen nur 6,50 € Eintritt.',
        },
        {
          key: 'k',
          title: 'Kochkurs: Schnelle vegetarische Feierabendküche',
          text: 'Am Freitag, 18–21 Uhr lernen Sie sechs gesunde Gerichte, die in unter 25 Minuten fertig sind. Alle Zutaten und Rezeptheft inklusive (38 €). VHS-Lehrküche.',
        },
        {
          key: 'l',
          title: 'Fahrrad-Selbsthilfewerkstatt „Speiche“',
          text: 'Bremsen einstellen, Reifen flicken oder Licht reparieren: Bei uns nutzen Sie professionelles Werkzeug kostenlos, und unsere Helfer geben Tipps. Di & Do 16–20 Uhr.',
        },
      ],
      situations: [
        {
          number: 11,
          situation: 'Sie möchten am Wochenende ehrenamtlich Zeit mit Hunden verbringen.',
          solution: 'a',
          explanationDe: 'Anzeige a sucht Freiwillige, die am Wochenende mit Hunden im Tierheim spazieren gehen.',
          explanationAr: 'الإعلان a يبحث عن متطوعين في نهاية الأسبوع للمشي مع الكلاب في مأوى الحيوانات.',
        },
        {
          number: 12,
          situation: 'Ihre Freundin sucht einen günstigen, aber zuverlässigen Laptop mit Garantie fürs Studium.',
          solution: 'e',
          explanationDe: 'Anzeige e bietet gebrauchte Business-Laptops mit 12 Monaten Garantie speziell für Studium und Schule.',
          explanationAr: 'الإعلان e يوفر حواسيب محمولة مستعملة بضمان 12 شهراً ومناسبة للدراسة.',
        },
        {
          number: 13,
          situation: 'Sie möchten Ihr Fahrrad selbst reparieren, besitzen aber nicht das richtige Werkzeug.',
          solution: 'l',
          explanationDe: 'In der Selbsthilfewerkstatt (Anzeige l) kann man Werkzeug kostenlos nutzen und bekommt Tipps.',
          explanationAr: 'الورشة الذاتية في الإعلان l تتيح استخدام الأدوات مجاناً لإصلاح الدراجة بنفسك.',
        },
        {
          number: 14,
          situation: 'Sie möchten eine dreitägige Busreise nach Prag buchen.',
          solution: 'x',
          explanationDe: 'Keine der zwölf Anzeigen bietet eine Busreise nach Prag oder eine mehrtägige Auslandsreise an.',
          explanationAr: 'لا يوجد أي إعلان عن رحلة بالحافلة إلى براغ، لذا الإجابة الصحيحة هي X.',
        },
        {
          number: 15,
          situation: 'Ihr Nachbar bereitet sich auf eine Bewerbung vor und möchte seinen Lebenslauf prüfen lassen.',
          solution: 'd',
          explanationDe: 'Anzeige d bietet kostenlose Bewerbungsberatung inkl. Prüfung von Lebenslauf und Anschreiben.',
          explanationAr: 'الإعلان d يقدم استشارة مجانية لمراجعة السيرة الذاتية ورسالة التقديم.',
        },
        {
          number: 16,
          situation: 'Sie möchten mittwochs ohne Anmeldung ungezwungen Deutsch sprechen und neue Leute treffen.',
          solution: 'b',
          explanationDe: 'Das Sprachcafé (Anzeige b) findet jeden Mittwoch ohne Anmeldung in lockerer Runde statt.',
          explanationAr: 'مقهى اللغات في الإعلان b يُعقد كل أربعاء بدون تسجيل مسبق.',
        },
        {
          number: 17,
          situation: 'Sie suchen am Freitagabend einen Kurs, in dem man schnelle Gerichte ohne Fleisch kocht.',
          solution: 'k',
          explanationDe: 'Anzeige k ist ein vegetarischer Kochkurs am Freitagabend für schnelle Gerichte unter 25 Minuten.',
          explanationAr: 'الإعلان k يقدم دورة طبخ نباتي سريعة مساء الجمعة.',
        },
        {
          number: 18,
          situation: 'Ihr Bruder möchte Gitarre lernen, hat aber noch kein eigenes Instrument.',
          solution: 'h',
          explanationDe: 'Anzeige h bietet Gitarrenunterricht und stellt Leihinstrumente für die ersten zwei Monate bereit.',
          explanationAr: 'الإعلان h يوفر دروس جيتار مع إمكانية استعارة آلة لأول شهرين.',
        },
        {
          number: 19,
          situation: 'Sie suchen eine kostenlose Rechtsberatung wegen Problemen mit Ihrem Vermieter.',
          solution: 'x',
          explanationDe: 'Es gibt keine Anzeige zur Mietrechtsberatung; die richtige Wahl ist X.',
          explanationAr: 'لا يوجد إعلان يقدم استشارة قانونية حول الإيجار، لذا الإجابة X.',
        },
        {
          number: 20,
          situation: 'Sie möchten einmal pro Woche nachmittags Grundschulkinder beim Lesen unterstützen.',
          solution: 'i',
          explanationDe: 'Anzeige i sucht ehrenamtliche Lernpaten für Grundschulkinder am Nachmittag (Lesen & Hausaufgaben).',
          explanationAr: 'الإعلان i يبحث عن متطوعين لمساعدة تلاميذ المرحلة الابتدائية في القراءة بعد الظهر.',
        },
      ],
    },
    sb1: {
      instructionDe:
        'Lesen Sie den folgenden Text und entscheiden Sie, welches Wort (a, b oder c) in die jeweilige Lücke (21–30) passt.',
      instructionAr:
        'اقرأ الرسالة التالية واختر الكلمة الصحيحة (a أو b أو c) لكل فراغ من 21 إلى 30.',
      textTitle: 'E-Mail an eine gute Freundin: Neues Ehrenamt in der Stadtbibliothek',
      paragraphs: [
        'Liebe Samira,',
        'es tut mir leid, dass ich mich erst heute bei dir melde, [21] ich in den letzten zwei Wochen sehr viel zu tun hatte. Wie du weißt, wollte ich schon lange etwas Sinnvolles in meiner Freizeit machen. Seit Anfang des Monats helfe ich deshalb ehrenamtlich [22] der Stadtbibliothek in unserem Viertel.',
        'Jeden Mittwochnachmittag sortiere ich neue Bücher ein und helfe Besucherinnen und Besuchern, [23] nach bestimmten Romanen oder Lernmaterialien suchen. Besonders schön finde ich den Lesekreis für Kinder, [24] um 16 Uhr beginnt. Am Anfang war ich ein bisschen nervös, [25] ich noch nie vor einer Gruppe vorgelesen hatte. Inzwischen macht es mir aber riesigen Spaß, [26] die Kinder immer so neugierige Fragen stellen.',
        'Am nächsten Samstag veranstaltet die Bibliothek ein kleines Sommerfest im Hof. Es gibt Kaffee, Kuchen und einen großen Bücherflohmarkt. Hast du nicht Lust, [27] vorbeizukommen? Wir könnten danach zusammen essen gehen und uns in Ruhe [28] deine Urlaubspläne unterhalten.',
        'Bitte sag mir bis Donnerstag Bescheid, [29] du Zeit hast. Ich würde mich wirklich sehr [30] freuen!',
        'Herzliche Grüße\nDeine Nadia',
      ],
      gaps: [
        {
          number: 21,
          options: { a: 'weil', b: 'trotzdem', c: 'deshalb' },
          solution: 'a',
          explanationDe: 'Kausaler Nebensatz (Verb am Ende „hatte“): nur „weil“ passt grammatisch und inhaltlich.',
          explanationAr: 'جملة سبب فرعية والفعل في النهاية، لذا نستخدم أداة الربط weil.',
        },
        {
          number: 22,
          options: { a: 'auf', b: 'in', c: 'zu' },
          solution: 'b',
          explanationDe: 'Wo hilft sie? In der Stadtbibliothek (Dativ lokal: in + der).',
          explanationAr: 'السؤال عن المكان (أين؟) مع المكتبة يتطلب حرف الجر in + Dativ.',
        },
        {
          number: 23,
          options: { a: 'den', b: 'die', c: 'deren' },
          solution: 'b',
          explanationDe: 'Relativpronomen Plural Nominativ für „Besucherinnen und Besuchern“: „die nach ... suchen“.',
          explanationAr: 'ضمير وصل في حالة الرفع للجمع يعود على الزوار: die.',
        },
        {
          number: 24,
          options: { a: 'der', b: 'das', c: 'den' },
          solution: 'a',
          explanationDe: 'Relativpronomen Maskulinum Nominativ für „der Lesekreis“: „der um 16 Uhr beginnt“.',
          explanationAr: 'كلمة Lesekreis مذكرة وموقعها فاعل في جملة الوصل، فنختار der.',
        },
        {
          number: 25,
          options: { a: 'obwohl', b: 'da', c: 'damit' },
          solution: 'b',
          explanationDe: '„da“ (= weil) gibt den Grund für ihre Nervosität an.',
          explanationAr: 'الأداة da تعطي السبب (بما أنني لم أقرأ من قبل أمام مجموعة).',
        },
        {
          number: 26,
          options: { a: 'denn', b: 'weil', c: 'aber' },
          solution: 'b',
          explanationDe: 'Da das Verb „stellen“ am Ende steht, braucht der Satz die Subjunktion „weil“ (nicht „denn“).',
          explanationAr: 'الفعل stellen في نهاية الجملة، لذلك نستخدم weil وليس denn.',
        },
        {
          number: 27,
          options: { a: 'auch', b: 'noch', c: 'erst' },
          solution: 'a',
          explanationDe: '„Hast du nicht Lust, auch vorbeizukommen?“ ist die natürliche Einladungsformulierung.',
          explanationAr: 'التعبير الطبيعي للدعوة هو: ألا ترغبين في الحضور أيضاً (auch)؟',
        },
        {
          number: 28,
          options: { a: 'von', b: 'über', c: 'mit' },
          solution: 'b',
          explanationDe: 'Festes Verb mit Präposition: sich unterhalten über + Akkusativ.',
          explanationAr: 'الفعل sich unterhalten يأخذ حرف الجر über + Akkusativ.',
        },
        {
          number: 29,
          options: { a: 'dass', b: 'wenn', c: 'ob' },
          solution: 'c',
          explanationDe: 'Indirekte Ja/Nein-Frage („Hast du Zeit?“) → „ob du Zeit hast“.',
          explanationAr: 'سؤال غير مباشر إجابته نعم أو لا يتطلب استخدام ob.',
        },
        {
          number: 30,
          options: { a: 'darauf', b: 'darüber', c: 'dafür' },
          solution: 'b',
          explanationDe: 'Sich freuen über (hier: über deine Zusage/darüber) oder allgemein „mich sehr darüber freuen“.',
          explanationAr: 'التعبير الصحيح هنا هو darüber freuen (سأسعد بذلك كثيراً).',
        },
      ],
    },
    sb2: {
      instructionDe:
        'Lesen Sie den folgenden formellen Brief und wählen Sie für jede Lücke (31–40) das passende Wort aus dem Wortkasten (a–o). Jedes Wort darf nur einmal verwendet werden.',
      instructionAr:
        'اقرأ الرسالة الرسمية التالية واختر لكل فراغ (31–40) الكلمة المناسبة من صندوق الكلمات (a–o). كل كلمة تُستخدم مرة واحدة فقط.',
      textTitle: 'Anfrage an die Volkshochschule: Medien- und Computerkurs',
      paragraphs: [
        'Sehr geehrte Damen und Herren,',
        'mit großem Interesse habe ich gestern auf Ihrer Website gelesen, [31] Sie im kommenden Semester einen neuen Abendkurs zum Thema „Sicher im digitalen Alltag“ anbieten. Da ich im Beruf häufiger mit Tabellenprogrammen und E-Mail-Kalendern arbeiten muss, möchte ich meine Kenntnisse [32] diesem Bereich gezielt verbessern.',
        'Leider konnte ich Ihrer Kursbeschreibung nicht genau entnehmen, [33] Vorkenntnisse für die Teilnahme erwartet werden. Außerdem würde ich gern wissen, ob die Teilnehmenden eigene Laptops mitbringen müssen [34] ob im Kursraum Computer zur Verfügung stehen.',
        'Da ich dienstags bis 18:00 Uhr arbeite, wäre ein Kursbeginn ab 18:30 Uhr [35] mich ideal. Könnten Sie mir bitte mitteilen, an welchem Wochentag der Kurs stattfindet und wie hoch die gesamte Gebühr [36] Lehrmaterial ist?',
        'Falls es noch freie Plätze gibt, würde ich mich [37] eine kurze Rückmeldung per E-Mail sehr freuen. [38] möchte ich wissen, bis wann die Anmeldung spätestens erfolgen muss und [39] eine Ermäßigung für Auszubildende möglich ist.',
        'Vielen Dank im Voraus für Ihre Mühe und [40] Antwort.',
        'Mit freundlichen Grüßen\nKarim Benali',
      ],
      wordBank: {
        a: 'AUSSERDEM',
        b: 'DASS',
        c: 'FÜR',
        d: 'IHRE',
        e: 'IN',
        f: 'INKLUSIVE',
        g: 'OB',
        h: 'ODER',
        i: 'SEIT',
        j: 'TROTZ',
        k: 'ÜBER',
        l: 'WEIL',
        m: 'WELCHE',
        n: 'WÄHREND',
        o: 'ZU',
      },
      gaps: [
        {
          number: 31,
          solution: 'b',
          explanationDe: 'Objektsatz nach „gelesen“: „..., dass Sie ... anbieten.“',
          explanationAr: 'جملة مفعول به بعد الفعل gelesen تتطلب الأداة DASS.',
        },
        {
          number: 32,
          solution: 'e',
          explanationDe: 'Feste Wendung: „in diesem Bereich“ (Dativ).',
          explanationAr: 'التعبير الثابت هو in diesem Bereich (في هذا المجال).',
        },
        {
          number: 33,
          solution: 'm',
          explanationDe: 'Indirekte Frage nach Art/Umfang: „welche Vorkenntnisse erwartet werden“.',
          explanationAr: 'سؤال غير مباشر عن نوع المعرفة المسبقة المطلوبة: WELCHE.',
        },
        {
          number: 34,
          solution: 'h',
          explanationDe: 'Alternative zwischen zwei Optionen: „... mitbringen müssen oder ob ...“.',
          explanationAr: 'الاختيار بين بديلين يتطلب حرف العطف ODER.',
        },
        {
          number: 35,
          solution: 'c',
          explanationDe: '„für mich ideal“ (Präposition für + Akkusativ).',
          explanationAr: 'التعبير الصحيح هو für mich ideal (مثالي بالنسبة لي).',
        },
        {
          number: 36,
          solution: 'f',
          explanationDe: '„die gesamte Gebühr inklusive Lehrmaterial“ (= einschließlich Lehrmaterial).',
          explanationAr: 'الرسوم الإجمالية شاملةً للمواد التعليمية: INKLUSIVE.',
        },
        {
          number: 37,
          solution: 'k',
          explanationDe: 'Festes Verb: „sich freuen über + Akkusativ“ (eine kurze Rückmeldung).',
          explanationAr: 'الفعل sich freuen يأخذ حرف الجر ÜBER.',
        },
        {
          number: 38,
          solution: 'a',
          explanationDe: 'Satzanfang mit Zusatzfrage (Inversion „möchte ich“): „Außerdem möchte ich wissen...“.',
          explanationAr: 'لبداية جملة إضافة معلومة مع قلب الفعل والفاعل نستخدم AUSSERDEM.',
        },
        {
          number: 39,
          solution: 'g',
          explanationDe: 'Indirekte Ja/Nein-Frage: „und ob eine Ermäßigung ... möglich ist“.',
          explanationAr: 'سؤال غير مباشر بمعنى "هل يوجد تخفيض" يتطلب OB.',
        },
        {
          number: 40,
          solution: 'd',
          explanationDe: 'Höfliche Schlussformel: „für Ihre Mühe und Ihre Antwort“.',
          explanationAr: 'صيغة الختام الرسمية المهذبة: IHRE Antwort.',
        },
      ],
    },
    hoeren: {
      teil1: {
        instructionDe:
          'Sie hören nun fünf kurze Aussagen zum Thema „Nachrichten und Medien im Alltag“. Entscheiden Sie beim Hören, ob die Aussagen 41 bis 45 richtig (+) oder falsch (-) sind.',
        instructionAr:
          'تستمع الآن إلى خمس إفادات قصيرة حول موضوع الأخبار والإعلام. حدد أثناء الاستماع هل الجمل 41–45 صحيحة (+) أم خاطئة (-).',
        topicDe: 'Wie informieren Sie sich über aktuelle Nachrichten?',
        items: [
          {
            number: 41,
            statement: 'Sprecher 1 liest morgens am liebsten eine gedruckte Tageszeitung.',
            solution: 'richtig',
            explanationDe: 'Sprecher 1 sagt, dass er beim Frühstück eine echte Zeitung aus Papier braucht.',
            explanationAr: 'المتحدث الأول يفضل قراءة الصحيفة الورقية أثناء الإفطار، إذن الجملة صحيحة.',
          },
          {
            number: 42,
            statement: 'Sprecherin 2 hört auf dem Weg zur Arbeit Nachrichten-Podcasts.',
            solution: 'richtig',
            explanationDe: 'Sie hört jeden Morgen in der U-Bahn einen kurzen Nachrichten-Podcast.',
            explanationAr: 'المتحدثة الثانية تستمع إلى بودكاست إخباري في طريقها للعمل، إذن الجملة صحيحة.',
          },
          {
            number: 43,
            statement: 'Sprecher 3 verfolgt aktuelle Meldungen fast rund um die Uhr am Handy.',
            solution: 'falsch',
            explanationDe: 'Er hat Push-Nachrichten ausgeschaltet und schaut nur einmal abends die Tagesschau.',
            explanationAr: 'خطأ: هو أوقف الإشعارات ويشاهد الأخبار مرة واحدة فقط في المساء.',
          },
          {
            number: 44,
            statement: 'Sprecherin 4 informiert sich vor allem über lokale Radio-Sendungen.',
            solution: 'richtig',
            explanationDe: 'Sie hat das Lokalradio in der Küche an, um zu erfahren, was in ihrer Stadt passiert.',
            explanationAr: 'صحيح: تستمع للراديو المحلي في المطبخ لمعرفة أخبار مدينتها.',
          },
          {
            number: 45,
            statement: 'Sprecher 5 glaubt allen Nachrichten in sozialen Netzwerken sofort.',
            solution: 'falsch',
            explanationDe: 'Er prüft Meldungen aus sozialen Medien immer noch einmal bei seriösen Nachrichtenseiten.',
            explanationAr: 'خطأ: هو يتحقق دائماً من صحة الأخبار عبر مواقع إخبارية موثوقة.',
          },
        ],
        transcript: [
          {
            number: 41,
            speaker: 'Sprecher 1',
            text: 'Ich arbeite den ganzen Tag am Computer. Deshalb brauche ich morgens beim Kaffee eine richtige Tageszeitung aus Papier. Ich blättere gern in Ruhe durch den Lokalteil und die Politikseiten.',
          },
          {
            number: 42,
            speaker: 'Sprecherin 2',
            text: 'Früher habe ich kaum Nachrichten gelesen, weil ich morgens keine Zeit hatte. Jetzt höre ich jeden Tag in der U-Bahn auf dem Weg ins Büro einen 15-minütigen Nachrichten-Podcast. Das passt perfekt.',
          },
          {
            number: 43,
            speaker: 'Sprecher 3',
            text: 'Mich haben die ständigen Eilmeldungen auf dem Smartphone total gestresst. Vor einem halben Jahr habe ich alle Benachrichtigungen ausgeschaltet. Jetzt schaue ich einfach abends um 20 Uhr die Hauptnachrichten im Fernsehen.',
          },
          {
            number: 44,
            speaker: 'Sprecherin 4',
            text: 'Bei mir läuft beim Kochen immer unser lokaler Radiosender. Mich interessiert besonders, welche Baustellen es gibt, was der Stadtrat plant und welche Konzerte am Wochenende stattfinden.',
          },
          {
            number: 45,
            speaker: 'Sprecher 5',
            text: 'Viele meiner Freunde teilen Nachrichten in sozialen Netzwerken. Ich sehe das zwar oft zuerst dort, aber ich glaube nicht sofort alles, sondern schaue immer noch auf zwei bekannten Nachrichtenseiten nach, ob es wirklich stimmt.',
          },
        ],
      },
      teil2: {
        instructionDe:
          'Sie hören ein Radio-Interview mit einer Leiterin eines Freiwilligenzentrums. Entscheiden Sie beim Hören, ob die Aussagen 46 bis 55 richtig (+) oder falsch (-) sind.',
        instructionAr:
          'تستمع إلى مقابلة إذاعية مع مديرة مركز للتطوع. حدد هل الجمل من 46 إلى 55 صحيحة (+) أم خاطئة (-).',
        interviewTitleDe: 'Radio-Interview: Ehrenamt in Deutschland — Wie man das passende Projekt findet',
        items: [
          {
            number: 46,
            statement: 'Frau Lindner leitet seit fünf Jahren das Freiwilligenzentrum in Mannheim.',
            solution: 'richtig',
            explanationDe: 'Sie erwähnt am Anfang, dass sie seit fünf Jahren die Leitung innehat.',
            explanationAr: 'صحيح: تدير السيدة ليندنر المركز منذ خمس سنوات.',
          },
          {
            number: 47,
            statement: 'Im Zentrum melden sich fast nur Rentnerinnen und Rentner an.',
            solution: 'falsch',
            explanationDe: 'Sie betont, dass auch viele Studierende und Berufstätige zwischen 20 und 45 kommen.',
            explanationAr: 'خطأ: يشارك أيضاً الكثير من الطلاب والموظفين الشباب.',
          },
          {
            number: 48,
            statement: 'Ein Ehrenamt muss mindestens zehn Stunden pro Woche dauern.',
            solution: 'falsch',
            explanationDe: 'Viele Projekte brauchen nur ein bis zwei Stunden pro Woche oder einzelne Einsätze.',
            explanationAr: 'خطأ: يمكن التطوع لساعة أو ساعتين أسبوعياً فقط.',
          },
          {
            number: 49,
            statement: 'Neu zugezogene Menschen nutzen das Ehrenamt oft, um Kontakte zu knüpfen.',
            solution: 'richtig',
            explanationDe: 'Frau Lindner nennt Kontakte und Sprachpraxis als wichtigen Grund für Neuzugezogene.',
            explanationAr: 'صحيح: يساعد العمل التطوعي القادمين الجدد على تكوين صداقات وممارسة اللغة.',
          },
          {
            number: 50,
            statement: 'Für ein Ehrenamt bei der Hausaufgabenhilfe braucht man ein abgeschlossenes Lehramtsstudium.',
            solution: 'falsch',
            explanationDe: 'Man braucht Geduld und Freude am Erklären, aber kein Lehramtsstudium.',
            explanationAr: 'خطأ: لا يُشترط شهادة تدريس بل الصبر والرغبة في الشرح.',
          },
          {
            number: 51,
            statement: 'Das Freiwilligenzentrum bietet vor dem Start ein persönliches Beratungsgespräch an.',
            solution: 'richtig',
            explanationDe: 'In einem kostenlosen Gespräch wird gemeinsam nach dem passenden Projekt gesucht.',
            explanationAr: 'صحيح: يقدم المركز جلسة استشارية شخصية مجانية قبل البدء.',
          },
          {
            number: 52,
            statement: 'Die Freiwilligen sind während ihres Einsatzes über den Verein versichert.',
            solution: 'richtig',
            explanationDe: 'Sie erklärt ausdrücklich, dass Unfall- und Haftpflichtversicherung über den Träger laufen.',
            explanationAr: 'صحيح: المتطوعون مؤمَّن عليهم أثناء فترة التطوع.',
          },
          {
            number: 53,
            statement: 'Wer im Ehrenamt hilft, bekommt keinen Nachweis für Bewerbungen.',
            solution: 'falsch',
            explanationDe: 'Auf Wunsch stellt das Zentrum eine offizielle Bescheinigung aus, die bei Arbeitgebern geschätzt wird.',
            explanationAr: 'خطأ: يمنح المركز شهادة رسمية مفيدة جداً لملفات التقديم للعمل.',
          },
          {
            number: 54,
            statement: 'Am kommenden Samstag gibt es eine Ehrenamtsmesse im Rathaus.',
            solution: 'richtig',
            explanationDe: 'Über 30 Vereine stellen sich am Samstag von 11 bis 16 Uhr im Rathaus vor.',
            explanationAr: 'صحيح: يُقام معرض للتطوع يوم السبت القادم في مبنى البلدية.',
          },
          {
            number: 55,
            statement: 'Für den Besuch der Messe muss man vorher online ein Ticket kaufen.',
            solution: 'falsch',
            explanationDe: 'Der Eintritt ist frei und man kann einfach ohne Anmeldung vorbeikommen.',
            explanationAr: 'خطأ: الدخول مجاني ولا حاجة لشراء تذكرة أو تسجيل مسبق.',
          },
        ],
        transcript: [
          {
            speaker: 'Moderator',
            text: 'Guten Morgen bei Radio Kurpfalz! Heute sprechen wir über das Ehrenamt. Zu Gast ist Sabine Lindner, die seit fünf Jahren das Freiwilligenzentrum in Mannheim leitet. Frau Lindner, wer engagiert sich eigentlich bei Ihnen?',
          },
          {
            speaker: 'Frau Lindner',
            text: 'Guten Morgen! Viele denken sofort an Rentnerinnen und Rentner, aber das Bild hat sich stark verändert. Über die Hälfte unserer neuen Freiwilligen sind Studierende oder Berufstätige zwischen zwanzig und fünfundvierzig Jahren.',
          },
          {
            speaker: 'Moderator',
            text: 'Haben Berufstätige überhaupt genug Zeit dafür?',
          },
          {
            speaker: 'Frau Lindner',
            text: 'Absolut! Ein Ehrenamt bedeutet heute nicht mehr, dass man zehn Stunden jede Woche fest gebunden ist. Viele unserer Projekte brauchen nur ein bis zwei Stunden pro Woche, oder man hilft flexibel bei einzelnen Veranstaltungen mit.',
          },
          {
            speaker: 'Moderator',
            text: 'Welche Gründe nennen die Menschen, wenn sie zu Ihnen kommen?',
          },
          {
            speaker: 'Frau Lindner',
            text: 'Einerseits möchten sie etwas Sinnvolles für die Gesellschaft tun. Andererseits kommen viele Menschen, die neu in die Stadt gezogen sind — auch viele internationale Fachkräfte —, weil sie über ein Ehrenamt schnell nette Kontakte finden und ganz nebenbei ihr Deutsch im Alltag verbessern.',
          },
          {
            speaker: 'Moderator',
            text: 'Braucht man bestimmte Qualifikationen, zum Beispiel für die Hausaufgabenhilfe?',
          },
          {
            speaker: 'Frau Lindner',
            text: 'Nein, ein abgeschlossenes Lehramtsstudium braucht niemand. Wichtig sind Geduld, Zuverlässigkeit und Freude am Umgang mit Kindern. Bevor jemand startet, führen wir immer ein kostenloses, persönliches Beratungsgespräch, um gemeinsam das passende Projekt zu finden.',
          },
          {
            speaker: 'Moderator',
            text: 'Wie sieht es mit Versicherung und Nachweisen aus?',
          },
          {
            speaker: 'Frau Lindner',
            text: 'Alle Freiwilligen sind während ihres Einsatzes automatisch unfall- und haftpflichtversichert. Und natürlich stellen wir gern eine offizielle Bescheinigung aus — viele Arbeitgeber achten in Bewerbungen sehr positiv auf soziales Engagement.',
          },
          {
            speaker: 'Moderator',
            text: 'Und am Wochenende kann man Sie persönlich treffen, richtig?',
          },
          {
            speaker: 'Frau Lindner',
            text: 'Genau! Am kommenden Samstag findet von 11 bis 16 Uhr unsere große Ehrenamtsmesse im Rathaus statt. Über dreißig Vereine stellen sich vor. Der Eintritt ist völlig frei, und niemand muss vorher ein Ticket buchen — kommen Sie einfach vorbei!',
          },
        ],
      },
      teil3: {
        instructionDe:
          'Sie hören fünf kurze Durchsagen oder Nachrichten auf dem Anrufbeantworter. Entscheiden Sie für jede Aufgabe (56–60), ob die Aussage richtig (+) oder falsch (-) ist.',
        instructionAr:
          'تستمع إلى خمس إعلانات أو رسائل صوتية قصيرة. حدد لكل مهمة (56–60) ما إذا كانت العبارة صحيحة (+) أم خاطئة (-).',
        items: [
          {
            number: 56,
            statement: 'Der Zug nach Frankfurt fährt heute von Gleis 9 statt Gleis 4 ab.',
            solution: 'richtig',
            explanationDe: 'In der Durchsage wird Gleiswechsel von Gleis 4 auf Gleis 9 angekündigt.',
            explanationAr: 'صحيح: تم تغيير رصيف القطار المتجه إلى فرانكفورت من 4 إلى 9.',
          },
          {
            number: 57,
            statement: 'Die Stadtbibliothek bleibt wegen Bauarbeiten den ganzen Monat geschlossen.',
            solution: 'falsch',
            explanationDe: 'Sie schließt nur am kommenden Freitag ab 14 Uhr wegen einer Systemumstellung.',
            explanationAr: 'خطأ: المكتبة مغلقة يوم الجمعة القادم فقط ابتداءً من الساعة الثانية ظهراً.',
          },
          {
            number: 58,
            statement: 'Im Supermarkt gibt es frische Erdbeeren heute günstiger.',
            solution: 'richtig',
            explanationDe: 'Die Schale Erdbeeren kostet heute nur 1,99 Euro im Tagesangebot.',
            explanationAr: 'صحيح: الفراولة الطازجة عليها عرض مخفض اليوم بسعر 1.99 يورو.',
          },
          {
            number: 59,
            statement: 'Der Zahnarzttermin von Herrn Kaya wurde auf Dienstagvormittag verschoben.',
            solution: 'falsch',
            explanationDe: 'Der neue Termin ist am Mittwochnachmittag um 15:30 Uhr.',
            explanationAr: 'خطأ: الموعد الجديد يوم الأربعاء بعد الظهر الساعة 15:30.',
          },
          {
            number: 60,
            statement: 'Das Open-Air-Konzert findet trotz Regen im großen Saal statt.',
            solution: 'richtig',
            explanationDe: 'Wegen des starken Regens wird das Konzert in den großen Saal des Kulturhauses verlegt.',
            explanationAr: 'صحيح: نُقل الحفل بسبب المطر إلى القاعة الكبرى داخل المركز الثقافي.',
          },
        ],
        transcript: [
          {
            number: 56,
            contextDe: 'Bahnhofsdurchsage',
            text: 'Achtung auf Gleis 4! Der Regionalexpress nach Frankfurt Hauptbahnhof, planmäßige Abfahrt 14:18 Uhr, fährt heute abweichend von Gleis 9 ab. Bitte benutzen Sie die Unterführung.',
          },
          {
            number: 57,
            contextDe: 'Anrufbeantworter der Stadtbibliothek',
            text: 'Guten Tag, Sie sind mit der Stadtbibliothek verbunden. Bitte beachten Sie: Wegen einer technischen Systemumstellung schließen wir am kommenden Freitag ausnahmsweise bereits um 14 Uhr. Ab Samstag sind wir wieder wie gewohnt für Sie da.',
          },
          {
            number: 58,
            contextDe: 'Durchsage im Supermarkt',
            text: 'Liebe Kundinnen und Kunden, heute in unserer Obstabteilung im Tagesangebot: frische regionale Erdbeeren, die 500-Gramm-Schale für nur 1 Euro 99! Greifen Sie zu, solange der Vorrat reicht.',
          },
          {
            number: 59,
            contextDe: 'Nachricht der Zahnarztpraxis',
            text: 'Guten Tag, Herr Kaya, hier spricht die Praxis Dr. Weber. Leider müssen wir Ihren Termin morgen verschieben. Wir haben für Sie einen neuen Termin am Mittwoch um 15:30 Uhr reserviert. Bitte rufen Sie uns kurz zurück, falls das nicht passt.',
          },
          {
            number: 60,
            contextDe: 'Durchsage im Kulturzentrum',
            text: 'Liebe Gäste, wegen des anhaltenden Regens kann das angekündigte Sommerkonzert leider nicht im Garten stattfinden. Es wird aber nicht abgesagt, sondern beginnt pünktlich um 19 Uhr im großen Saal im ersten Obergeschoss.',
          },
        ],
      },
    },
    schreiben: {
      instructionDe:
        'Sie haben von einem Freund eine E-Mail erhalten. Schreiben Sie eine Antwort-E-Mail (ca. 120–150 Wörter) und gehen Sie dabei auf alle vier Leitpunkte ein. Vergessen Sie nicht Anrede und Gruß.',
      instructionAr:
        'تلقيت رسالة بريد إلكتروني من صديقك. اكتب رداً (حوالي 120–150 كلمة) يتضمن النقاط الإرشادية الأربع جميعها مع التحية والختام.',
      promptTitleDe: 'Einladung zum Stadtteilfest & gemeinsames Wochenende',
      receivedMessageDe:
        'Hallo! Wie geht es dir? Nächsten Samstag findet in meinem Stadtteil ein großes Nachbarschaftsfest mit Musik, internationalem Essen und Flohmarkt statt. Ich helfe dort ehrenamtlich an einem Stand mit und wollte dich fragen, ob du vorbeikommen möchtest! Schreib mir doch bald. Liebe Grüße, Daniel',
      guidingPoints: [
        {
          de: 'Bedanken Sie sich für die Einladung und sagen Sie, ob Sie kommen können.',
          ar: 'اشكره على الدعوة وأخبره هل ستتمكن من الحضور أم لا.',
        },
        {
          de: 'Schreiben Sie, was Sie zum Fest mitbringen oder wobei Sie helfen möchten.',
          ar: 'اكتب ماذا ستجلب معك للحفل أو كيف يمكنك المساعدة.',
        },
        {
          de: 'Fragen Sie nach praktischen Details (Uhrzeit, Treffpunkt, Anfahrt).',
          ar: 'اسأل عن التفاصيل العملية (الوقت، مكان اللقاء، كيفية الوصول).',
        },
        {
          de: 'Machen Sie einen Vorschlag, was Sie nach dem Fest gemeinsam unternehmen können.',
          ar: 'قدّم اقتراحاً لما يمكنكما فعله معاً بعد انتهاء الحفل.',
        },
      ],
      redemittel: [
        {
          de: 'Vielen Dank für deine liebe Einladung, über die ich mich sehr gefreut habe!',
          ar: 'شكراً جزيلاً على دعوتك اللطيفة التي أسعدتني كثيراً!',
        },
        {
          de: 'Sehr gern komme ich am Samstag vorbei und unterstütze dich auch am Stand.',
          ar: 'بكل سرور سأحضر يوم السبت وأساعدك أيضاً في الجناح.',
        },
        {
          de: 'Kannst du mir noch schreiben, wann es genau losgeht und wie ich am besten dorthin komme?',
          ar: 'هل يمكنك أن تكتب لي متى يبدأ بالضبط وكيف أصل إلى هناك بأفضل طريقة؟',
        },
        {
          de: 'Nach dem Fest könnten wir noch gemeinsam eine Kleinigkeit essen gehen.',
          ar: 'بعد الحفل يمكننا أن نذهب معاً لتناول وجبة خفيفة.',
        },
      ],
      modelLetterDe: `Lieber Daniel,

vielen Dank für deine nette E-Mail und die Einladung zum Nachbarschaftsfest! Ich habe mich sehr darüber gefreut. Natürlich komme ich am nächsten Samstag sehr gern vorbei, denn ich finde solche Stadtteilfeste immer toll und freue mich darauf, dich wiederzusehen.

Da du dort ehrenamtlich an einem Stand hilfst, möchte ich dich gern unterstützen. Ich könnte entweder zwei Stunden beim Verkauf mithelfen oder einen selbst gebackenen Schokoladenkuchen für das internationale Buffet mitbringen. Sag mir einfach, was dir lieber ist!

Könntest du mir bitte noch schreiben, um wie viel Uhr das Fest genau beginnt und wo wir uns treffen können? Außerdem wäre es super, wenn du mir kurz erklärst, welche Bus- oder Bahnlinie ich vom Hauptbahnhof nehmen soll.

Wenn dein Dienst am Nachmittag vorbei ist, könnten wir am Abend noch zusammen in ein gemütliches Café gehen oder am Fluss spazieren gehen und in Ruhe plaudern.

Ich freue mich schon auf deine Antwort!

Herzliche Grüße
Amine`,
      modelLetterAr: `عزيزي دانيال،

شكراً جزيلاً على رسالتك اللطيفة والدعوة لحضور مهرجان الحي! لقد أسعدتني كثيراً. بالطبع سأحضر يوم السبت القادم بكل سرور، فأنا أحب مثل هذه الفعاليات وأتشوق لرؤيتك مجدداً.

بما أنك تتطوع في أحد الأجنحة، أود مساعدتك أيضاً. يمكنني إما المساعدة في البيع لمدة ساعتين أو إحضار كعكة شوكولاتة منزلية للبوفيه الدولي. أخبرني فقط بما تفضله!

هل يمكنك أن تكتب لي في أي ساعة يبدأ المهرجان بالضبط وأين نلتقي؟ سيكون رائعاً أيضاً لو أوضحت لي خط الحافلة أو القطار الذي أركبه من المحطة الرئيسية.

وعندما تنتهي نوبتك بعد الظهر، يمكننا الذهاب مساءً إلى مقهى هادئ أو التنزه بجانب النهر والدردشة على مهل.

أتطلع إلى ردك!
تحياتي القلبية
أمين`,
    },
    sprechen: {
      teil1: {
        titleDe: 'Teil 1: Kontaktaufnahme (Sich kennenlernen)',
        taskDe:
          'Unterhalten Sie sich mit Ihrer Gesprächspartnerin / Ihrem Gesprächspartner und stellen Sie sich gegenseitig vor. Gehen Sie auf die folgenden Stichpunkte ein.',
        taskAr: 'تحدث مع شريكك في الامتحان وعرّفا بأنفسكما باستخدام النقاط التالية.',
        topics: [
          { de: 'Name, Herkunft & Wohnort', ar: 'الاسم، البلد الأصلي ومكان السكن' },
          { de: 'Beruf, Studium oder Ausbildung', ar: 'المهنة، الدراسة أو التكوين المهني' },
          { de: 'Sprachen & warum Sie Deutsch lernen', ar: 'اللغات وسبب تعلمك للألمانية' },
          { de: 'Freizeit, Hobbys & Ehrenamt', ar: 'أوقات الفراغ، الهوايات والعمل التطوعي' },
        ],
        redemittel: [
          {
            de: 'Hallo, ich heiße ... und wohne seit ... in ...',
            ar: 'مرحباً، اسمي ... وأسكن منذ ... في ...',
          },
          {
            de: 'Ursprünglich komme ich aus ..., aber jetzt lebe ich in Deutschland.',
            ar: 'في الأصل أنا من ...، ولكنني أعيش الآن في ألمانيا.',
          },
          {
            de: 'In meiner Freizeit lese ich gern, mache Sport und engagiere mich ehrenamtlich.',
            ar: 'في وقت فراغي أحب القراءة وممارسة الرياضة والعمل التطوعي.',
          },
          {
            de: 'Und was machst du beruflich? Wie lange lernst du schon Deutsch?',
            ar: 'وماذا تعمل أنت؟ ومنذ متى تتعلم اللغة الألمانية؟',
          },
        ],
        sampleDialogue: [
          {
            speaker: 'Teilnehmer/in A',
            text: 'Hallo! Ich heiße Sara, komme ursprünglich aus Marokko und wohne seit einem Jahr in Bremen. Ich mache gerade eine Ausbildung zur Pflegefachkraft. Und wie heißt du?',
          },
          {
            speaker: 'Teilnehmer/in B',
            text: 'Freut mich, Sara! Ich bin Tarik, komme aus Tunesien und arbeite als Elektrotechniker. Deutsch lerne ich seit anderthalb Jahren, weil ich es im Beruf jeden Tag brauche. Was machst du gern in deiner Freizeit?',
          },
          {
            speaker: 'Teilnehmer/in A',
            text: 'Am Wochenende gehe ich gern joggen und lese Bücher. Außerdem helfe ich einmal pro Woche in einem Sprachcafé mit. Hast du auch ein Hobby?',
          },
        ],
      },
      teil2: {
        titleDe: 'Teil 2: Über ein Thema sprechen',
        topicDe: 'Smartphones im Alltag — Nützlicher Helfer oder Zeitfresser?',
        topicAr: 'الهواتف الذكية في الحياة اليومية — أداة مفيدة أم مضيعة للوقت؟',
        statementA: {
          person: 'Laura (26, Studentin)',
          quote:
            'Ohne mein Smartphone könnte ich meinen Alltag kaum organisieren: Fahrpläne, Lern-Apps, Bankgeschäfte und Kontakt zur Familie im Ausland — alles funktioniert schnell an einem Ort.',
        },
        statementB: {
          person: 'Markus (39, Handwerker)',
          quote:
            'Mich stört, dass heute kaum noch jemand richtig zuhört. Selbst im Café oder bei Familienfeiern schauen alle ständig auf ihr Handy. Deshalb lege ich mein Gerät abends bewusst weg.',
        },
        guidingQuestions: [
          'Berichten Sie kurz, was die Person auf Ihrem Blatt sagt.',
          'Wie ist Ihre eigene Meinung und Erfahrung mit Smartphones im Alltag?',
          'Welche Regeln finden Sie im Umgang mit digitalen Medien sinnvoll?',
        ],
        redemittel: [
          {
            de: 'Auf meinem Blatt steht die Meinung von ..., die/der meint, dass ...',
            ar: 'في ورقتي يوجد رأي ... الذي يرى أن ...',
          },
          {
            de: 'Einerseits finde ich Smartphones sehr praktisch, andererseits kosten sie oft zu viel Zeit.',
            ar: 'من ناحية أجد الهواتف الذكية عملية جداً، ومن ناحية أخرى تضيع الكثير من الوقت.',
          },
          {
            de: 'Aus meiner eigenen Erfahrung kann ich sagen, dass feste bildschirmfreie Zeiten sehr helfen.',
            ar: 'من تجربتي الشخصية يمكنني القول إن تخصيص أوقات بدون شاشات يساعد كثيراً.',
          },
          {
            de: 'Wie siehst du das? Nutzt du dein Handy abends auch viel?',
            ar: 'ما رأيك أنت؟ هل تستخدم هاتفك كثيراً في المساء أيضاً؟',
          },
        ],
        sampleDialogue: [
          {
            speaker: 'Teilnehmer/in A',
            text: 'Auf meinem Blatt berichtet Laura, dass das Smartphone ihren Alltag enorm erleichtert, besonders für Fahrpläne, Lern-Apps und den Kontakt zur Familie. Ich stimme ihr teilweise zu, denn auch ich nutze viele Sprach-Apps.',
          },
          {
            speaker: 'Teilnehmer/in B',
            text: 'Bei mir sagt Markus dagegen, dass Handys echte Gespräche stören, und er legt sein Gerät abends weg. Das finde ich sehr vernünftig. Bei uns zu Hause bleiben die Handys beim Essen auch in der Tasche.',
          },
        ],
      },
      teil3: {
        titleDe: 'Teil 3: Gemeinsam etwas planen',
        scenarioDe:
          'Ihr Deutschkurs hat die B1-Prüfung bestanden! Sie möchten gemeinsam mit Ihrer Partnerin / Ihrem Partner eine kleine Abschiedsfeier für den Kurs organisieren. Planen Sie die Feier zusammen.',
        scenarioAr:
          'نجح صفكم في امتحان B1! خطط مع زميلك لتنظيم حفلة وداع صغيرة لصف اللغة الألمانية.',
        planningPoints: [
          { de: 'Wann und wo soll die Feier stattfinden?', ar: 'متى وأين ستُقام الحفلة؟' },
          { de: 'Essen und Getränke (wer bringt was mit?)', ar: 'الطعام والمشروبات (من سيحضر ماذا؟)' },
          { de: 'Programm, Musik und kleines Geschenk für die Lehrkraft', ar: 'البرنامج، الموسيقى وهدية صغيرة للأستاذ/ة' },
          { de: 'Einladung an alle Kursteilnehmenden & Kosten', ar: 'دعوة جميع الطلاب وتقسيم التكاليف' },
        ],
        redemittel: [
          {
            de: 'Was hältst du davon, wenn wir die Feier am Freitagnachmittag im Park machen?',
            ar: 'ما رأيك لو أقمنا الحفلة يوم الجمعة بعد الظهر في الحديقة؟',
          },
          {
            de: 'Das ist eine super Idee! Aber was machen wir, falls es regnet?',
            ar: 'فكرة رائعة! ولكن ماذا نفعل إذا هطل المطر؟',
          },
          {
            de: 'Ich könnte mich um die Getränke und die Musik kümmern. Übernimmst du das Geschenk?',
            ar: 'يمكنني التكفل بالمشروبات والموسيقى. هل تتولى أنت الهدية؟',
          },
          {
            de: 'Abgemacht! Dann schreiben wir heute Abend eine Nachricht in die Kursgruppe.',
            ar: 'اتفقنا! إذن نكتب رسالة هذا المساء في مجموعة الصف.',
          },
        ],
        sampleDialogue: [
          {
            speaker: 'Teilnehmer/in A',
            text: 'Hallo! Wollen wir unsere Abschiedsfeier für den B1-Kurs planen? Ich schlage vor, wir treffen uns nächsten Freitag um 17 Uhr im Gemeinschaftsraum unserer Sprachschule.',
          },
          {
            speaker: 'Teilnehmer/in B',
            text: 'Gute Idee, da sind wir unabhängig vom Wetter! Beim Essen finde ich ein internationales Buffet am besten — jeder bringt eine Spezialität aus seinem Land mit. Ich besorge Säfte, Wasser und Servietten.',
          },
          {
            speaker: 'Teilnehmer/in A',
            text: 'Super! Und für unsere Lehrerin könnten wir gemeinsam Geld sammeln und einen Blumenstrauß sowie eine Karte mit allen Unterschriften schenken. Ich schicke heute Abend alle Infos in unsere Gruppe.',
          },
        ],
      },
    },
  },

  // ============================================================================
  // SET 02 — Beruf, Weiterbildung & Homeoffice
  // ============================================================================
  {
    id: 'b1-spezial-set-02',
    setNumber: 2,
    code: 'B1-SP-02',
    titleDe: 'Set 02 · Beruf, Weiterbildung & Homeoffice',
    titleAr: 'المجموعة 02 · العمل، التأهيل المهني والعمل عن بُعد',
    themeTag: 'Beruf & Karriere',
    isFreeForGuests: false,
    writtenDurationMinutes: 90,
    hoerenDurationMinutes: 30,
    schreibenDurationMinutes: 30,
    lesen1: {
      instructionDe:
        'Lesen Sie zuerst die fünf Texte. Lesen Sie dann die zehn Überschriften (a–j) und entscheiden Sie, welche Überschrift am besten zu welchem Text passt.',
      instructionAr:
        'اقرأ النصوص الخمسة أولاً ثم اختر العنوان الأنسب لكل نص من العناوين العشرة (a–j).',
      headings: {
        a: 'Handwerksbetriebe bieten flexible Teilzeit-Ausbildungen an',
        b: 'Warum viele Firmen wieder feste Bürotage einführen',
        c: 'Schnellere Anerkennung ausländischer Berufsabschlüsse geplant',
        d: 'Berufsmesse im Stadion lockt tausende Schülerinnen und Schüler',
        e: 'Betriebliche Gesundheitskurse senken die Zahl der Krankheitstage',
        f: 'Neue Gesetze für Minijobs in der Gastronomie',
        g: 'Mentorenprogramm hilft Berufseinsteigern in den ersten Monaten',
        h: 'Online-Weiterbildung abends nach Feierabend immer beliebter',
        i: 'Wie man im Vorstellungsgespräch Gehaltsfragen beantwortet',
        j: 'Firmenwagen werden schrittweise durch E-Bikes ersetzt',
      },
      texts: [
        {
          number: 1,
          paragraphs: [
            'Nach mehreren Jahren mit fast vollständigem Homeoffice bitten zahlreiche Unternehmen ihre Mitarbeitenden wieder an zwei oder drei festen Tagen pro Woche ins Büro. Personalverantwortliche berichten, dass spontane Gespräche in der Kaffeeküche und gemeinsame Projektplanung vor Ort neue Ideen fördern und vor allem neuen Kolleginnen und Kollegen die Einarbeitung erleichtern.',
          ],
          solution: 'b',
          explanationDe:
            'Unternehmen führen wieder feste Bürotage ein, um Austausch und Einarbeitung zu verbessern (Überschrift b).',
          explanationAr:
            'توضح الفقرة سبب إعادة الكثير من الشركات لأيام حضور ثابتة في المكتب، وهو ما يطابق العنوان b.',
        },
        {
          number: 2,
          paragraphs: [
            'Immer mehr Berufstätige nutzen digitale Lernplattformen, um sich neben dem Vollzeitjob weiterzuqualifizieren. Besonders gefragt sind Kurse in Projektmanagement, Buchhaltung und moderner Software. Da die Unterrichtseinheiten aufgezeichnet werden, können die Teilnehmenden abends nach Feierabend oder am Wochenende in ihrem eigenen Tempo lernen.',
          ],
          solution: 'h',
          explanationDe:
            'Der Text beschreibt die wachsende Beliebtheit flexibler Online-Weiterbildungen nach Feierabend (Überschrift h).',
          explanationAr:
            'يتحدث النص عن تزايد الإقبال على التدريب والتطوير عبر الإنترنت مساءً بعد انتهاء العمل (العنوان h).',
        },
        {
          number: 3,
          paragraphs: [
            'Damit auch Eltern kleiner Kinder oder Menschen, die Angehörige pflegen, einen anerkannten Beruf erlernen können, ermöglichen immer mehr Bäckereien, Elektriker und Tischlereien eine Ausbildung in Teilzeit. Die wöchentliche Arbeitszeit wird dabei reduziert, während die Ausbildungsdauer entsprechend angepasst wird. Viele Betriebe gewinnen so hochmotivierte Nachwuchskräfte.',
          ],
          solution: 'a',
          explanationDe:
            'Handwerksbetriebe bieten flexible Teilzeit-Ausbildungen für Menschen mit familiären Pflichten an (Überschrift a).',
          explanationAr:
            'تتيح الشركات الحرفية تكويناً مهنياً بدوام جزئي مرن للآباء ومقدمي الرعاية (العنوان a).',
        },
        {
          number: 4,
          paragraphs: [
            'In einem großen Industrieunternehmen in Stuttgart bekommt jeder neue Mitarbeitende am ersten Arbeitstag eine erfahrene Kollegin oder einen Kollegen als persönliche Ansprechperson zur Seite gestellt. In den ersten sechs Monaten treffen sie sich regelmäßig, klären Fragen zu Arbeitsabläufen und geben offenes Feedback. Die Kündigungsrate in der Probezeit ist dadurch spürbar gesunken.',
          ],
          solution: 'g',
          explanationDe:
            'Erfahrene Kollegen begleiten Berufseinsteiger als Mentoren in den ersten Monaten (Überschrift g).',
          explanationAr:
            'يساعد برنامج الإرشاد الموظفين الجدد خلال الأشهر الأولى في الشركة (العنوان g).',
        },
        {
          number: 5,
          paragraphs: [
            'Wer viel am Schreibtisch sitzt, klagt häufig über Rückenschmerzen und Verspannungen. Deshalb finanzieren viele Arbeitgeber inzwischen kurze Bewegungspausen, ergonomische Stühle und wöchentliche Rückenschule direkt im Betrieb. Eine aktuelle Auswertung zeigt, dass Unternehmen mit solchen Angeboten deutlich weniger krankheitsbedingte Ausfälle verzeichnen.',
          ],
          solution: 'e',
          explanationDe:
            'Gesundheitsangebote im Betrieb reduzieren Rückenschmerzen und die Zahl der Krankheitstage (Überschrift e).',
          explanationAr:
            'تؤكد الفقرة أن الدورات الصحية في مكان العمل تقلل من أيام الغياب المرضي (العنوان e).',
        },
      ],
    },
    lesen2: {
      instructionDe:
        'Lesen Sie den folgenden Artikel und lösen Sie die Aufgaben 6 bis 10 (a, b oder c).',
      instructionAr: 'اقرأ المقال التالي ثم أجب عن الأسئلة من 6 إلى 10 باختيار (a أو b أو c).',
      articleTitle: 'Die Vier-Tage-Woche im Test: Erfahrungen aus einer Handwerksfirma',
      articleSubtitle: 'Weniger Arbeitstage bei gleichem Gehalt — funktioniert das wirklich?',
      paragraphs: [
        'Als Tischlermeister Jörg Schneider vor einem Jahr in seinem Betrieb mit zwölf Angestellten die Vier-Tage-Woche vorschlug, waren nicht nur seine Kunden, sondern auch die eigenen Mitarbeiter skeptisch. Viele befürchteten, dass bei weniger Arbeitstagen der Lohn gekürzt würde oder wichtige Aufträge liegen blieben. Schneider versicherte jedoch von Anfang an, dass alle das volle Gehalt behalten und lediglich die Arbeitszeit von 40 auf 36 Stunden sinken sollte.',
        'Um dieses Ziel zu erreichen, musste das Team die gesamte Arbeitsorganisation überdenken. Früher fuhren die Handwerker oft unvorbereitet zu Baustellen und merkten erst dort, dass Schrauben oder Werkzeuge fehlten. Jetzt wird jeder Einsatz am Vortag genau geplant, und kurze Morgenbesprechungen dauern höchstens zehn Minuten. Außerdem wurden unnötige Papierformulare durch ein einfaches digitales Auftragsprogramm ersetzt.',
        'Damit Kunden weiterhin an fünf Tagen pro Woche jemanden erreichen können, arbeitet die Belegschaft in zwei versetzten Gruppen: Die eine Hälfte hat montags frei, die andere Hälfte freitags. Im Büro ist die Telefonzentrale dadurch durchgehend besetzt, und dringende Reparaturen können ohne Verzögerung angenommen werden.',
        'Nach zwölf Monaten zeigt die Bilanz ein überraschend klares Ergebnis. Der Umsatz der Tischlerei ist nicht gesunken, sondern sogar leicht gestiegen, weil die Fehlerquote bei Montagen abnahm und weniger Zeit im Stau verloren ging. Gleichzeitig melden sich die Mitarbeiter spürbar seltener krank. Für Gesellin Yasmin Al-Mansoor bedeutet der freie Freitag vor allem mehr Zeit für ihre Familie und einen Sprachkurs.',
        'Ein weiterer Vorteil zeigte sich bei der Suche nach Fachkräften: Während andere Handwerksbetriebe monatelang vergeblich nach Bewerbern suchen, erhielt Jörg Schneider auf seine letzte Stellenanzeige innerhalb von zwei Wochen über dreißig Bewerbungen. Trotzdem warnt der Chef davor, das Modell einfach überall zu kopieren — es funktioniere nur dort, wo Team und Leitung bereit seien, alte Gewohnheiten gemeinsam zu verändern.',
      ],
      questions: [
        {
          number: 6,
          question: 'Worüber machten sich die Mitarbeiter zu Beginn des Projekts Sorgen?',
          options: {
            a: 'Sie fürchteten weniger Lohn oder unerledigte Aufträge.',
            b: 'Sie wollten nicht am Samstag arbeiten.',
            c: 'Sie hatten Angst, dass die Firma umziehen müsste.',
          },
          solution: 'a',
          evidenceQuote:
            'Viele befürchteten, dass bei weniger Arbeitstagen der Lohn gekürzt würde oder wichtige Aufträge liegen blieben.',
          explanationDe: 'Absatz 1 nennt ausdrücklich die Angst vor Lohnkürzungen und liegen bleibenden Aufträgen.',
          explanationAr: 'خشي الموظفون في البداية من تخفيض الراتب أو تراكم الطلبات غير المنجزة.',
        },
        {
          number: 7,
          question: 'Was änderte die Tischlerei, um in vier Tagen genauso viel zu schaffen?',
          options: {
            a: 'Sie stellte doppelt so viele Lehrlinge ein.',
            b: 'Sie plante Einsätze besser vor und digitalisierte Formulare.',
            c: 'Sie nahm nur noch kleine Aufträge in der Nachbarschaft an.',
          },
          solution: 'b',
          evidenceQuote:
            'Jetzt wird jeder Einsatz am Vortag genau geplant, und kurze Morgenbesprechungen dauern höchstens zehn Minuten.',
          explanationDe: 'Absatz 2 beschreibt die präzise Vorplanung am Vortag, kurze Besprechungen und digitale Aufträge.',
          explanationAr: 'نظّمت الورشة العمل بشكل أفضل في اليوم السابق واستبدلت الأوراق ببرنامج رقمي.',
        },
        {
          number: 8,
          question: 'Wie bleibt der Betrieb trotz Vier-Tage-Woche an fünf Tagen für Kunden erreichbar?',
          options: {
            a: 'Der Chef arbeitet allein am Freitag und Montag.',
            b: 'Ein externes Callcenter beantwortet alle Anrufe.',
            c: 'Zwei Gruppen wechseln sich bei den freien Tagen ab.',
          },
          solution: 'c',
          evidenceQuote:
            'arbeitet die Belegschaft in zwei versetzten Gruppen: Die eine Hälfte hat montags frei, die andere Hälfte freitags',
          explanationDe: 'Laut Absatz 3 hat eine Gruppe montags und die andere freitags frei.',
          explanationAr: 'يعمل الفريق في مجموعتين: نصفهم يأخذ عطلة الاثنين والنصف الآخر يوم الجمعة.',
        },
        {
          number: 9,
          question: 'Welches wirtschaftliche Ergebnis brachte das erste Testjahr?',
          options: {
            a: 'Der Umsatz sank deutlich, aber die Stimmung war besser.',
            b: 'Der Umsatz stieg leicht, und es gab weniger Fehler und Krankheitstage.',
            c: 'Der Betrieb musste die Preise um zwanzig Prozent erhöhen.',
          },
          solution: 'b',
          evidenceQuote:
            'Der Umsatz der Tischlerei ist nicht gesunken, sondern sogar leicht gestiegen, weil die Fehlerquote bei Montagen abnahm',
          explanationDe: 'Absatz 4 bestätigt leicht steigenden Umsatz, weniger Fehler und seltenere Krankmeldungen.',
          explanationAr: 'ارتفعت المبيعات قليلاً وانخفضت الأخطاء وأيام الغياب المرضي.',
        },
        {
          number: 10,
          question: 'Welche Auswirkung hatte die Vier-Tage-Woche auf Bewerbungen?',
          options: {
            a: 'Der Betrieb erhielt ungewöhnlich viele Bewerbungen in kurzer Zeit.',
            b: 'Es bewarben sich nur noch Auszubildende ohne Erfahrung.',
            c: 'Die Suche nach Fachkräften dauerte länger als früher.',
          },
          solution: 'a',
          evidenceQuote:
            'erhielt Jörg Schneider auf seine letzte Stellenanzeige innerhalb von zwei Wochen über dreißig Bewerbungen',
          explanationDe: 'In Absatz 5 steht, dass über 30 Bewerbungen innerhalb von zwei Wochen eingingen.',
          explanationAr: 'تلقى صاحب الورشة أكثر من ثلاثين طلب توظيف خلال أسبوعين فقط.',
        },
      ],
    },
    lesen3: {
      instructionDe:
        'Ordnen Sie jeder Situation (11–20) die passende Anzeige (a–l) zu. Gibt es keine passende Anzeige, wählen Sie X.',
      instructionAr: 'طابق كل موقف (11–20) بالإعلان المناسب (a–l)، واختر X عند عدم وجود إعلان مناسب.',
      notices: [
        {
          key: 'a',
          title: 'Intensivkurs Deutsch für den Beruf (B1/B2)',
          text: 'Trainieren Sie Telefonate, E-Mails, Besprechungen und Fachwortschatz. Abendkurs Mo & Mi 18:30–20:45 Uhr. Förderung über BAMF möglich. Sprachschule Horizont.',
        },
        {
          key: 'b',
          title: 'Coworking-Space „Werkraum“ — Tages- & Monatspässe',
          text: 'Ruhige Arbeitsplätze mit schnellem Glasfaser-WLAN, Telefonkabinen für Videokonferenzen und Kaffee-Flatrate. Direkt am Hauptbahnhof, Zugang 7–22 Uhr.',
        },
        {
          key: 'c',
          title: 'Beratungsstelle Berufsanerkennung',
          text: 'Haben Sie im Ausland studiert oder eine Ausbildung abgeschlossen? Wir informieren kostenlos über das Anerkennungsverfahren und helfen beim Zusammenstellen Ihrer Unterlagen.',
        },
        {
          key: 'd',
          title: 'Workshop: Sicher auftreten im Vorstellungsgespräch',
          text: 'Samstag 10–16 Uhr: Typische Fragen, Körpersprache, Stärken überzeugend präsentieren. Kleine Gruppe (max. 8 Personen). Teilnahmegebühr: 45 €.',
        },
        {
          key: 'e',
          title: 'Aushilfe im Bio-Bistro (Wochenende)',
          text: 'Freundliches Team sucht Servicekraft für Samstag und Sonntag (je 5 Stunden). Gute Deutschkenntnisse erwünscht, Erfahrung nicht zwingend nötig. 15 €/Stunde.',
        },
        {
          key: 'f',
          title: 'Ergonomische Büromöbel — Werksverkauf',
          text: 'Höhenverstellbare Schreibtische und orthopädische Drehstühle für Ihr Homeoffice direkt vom Hersteller bis zu 40 % reduziert. Lieferung innerhalb von 3 Tagen.',
        },
        {
          key: 'g',
          title: 'Excel & Office-Grundlagen an einem Wochenende',
          text: 'Formeln, Tabellen, Diagramme und Serienbriefe praxisnah lernen. Ideal für kaufmännische Berufe. Inklusive Zertifikat und Übungsdateien. VHS-Campus.',
        },
        {
          key: 'h',
          title: 'Kinder-Ferienbetreuung für berufstätige Eltern',
          text: 'In den Sommerferien betreuen pädagogische Fachkräfte Kinder von 6 bis 12 Jahren (8–16 Uhr) mit Sport, Ausflügen und warmem Mittagessen.',
        },
        {
          key: 'i',
          title: 'Ausbildungsmesse „Zukunft Handwerk & Technik“',
          text: 'Am 18. Mai präsentieren 60 regionale Firmen Ausbildungsplätze in Mechatronik, Pflege, IT und Handwerk. Kostenloser Bewerbungsmappen-Check vor Ort! Messehalle 2.',
        },
        {
          key: 'j',
          title: 'Professionelle Bewerbungsfotos ohne Termin',
          text: 'Fotostudio Lichtpunkt: Natürliche Porträts für Lebenslauf und LinkedIn inklusive Retusche und digitaler Datei in 20 Minuten. Studentenrabatt 20 %.',
        },
        {
          key: 'k',
          title: 'Lkw-Führerschein in 6 Wochen (Vollzeit)',
          text: 'Fahrschule Express: Theorie und Praxis für Klasse C/CE mit staatlicher Förderung (Bildungsgutschein). Kursstart jeden 1. Montag im Monat.',
        },
        {
          key: 'l',
          title: 'Steuerhilfe-Verein für Arbeitnehmer',
          text: 'Wir erstellen Ihre jährliche Einkommensteuererklärung für Mitglieder und prüfen Ihren Steuerbescheid. Termine nach Vereinbarung, auch abends.',
        },
      ],
      situations: [
        {
          number: 11,
          situation: 'Sie arbeiten im Homeoffice, aber zu Hause ist es oft zu laut für Videokonferenzen.',
          solution: 'b',
          explanationDe: 'Der Coworking-Space (Anzeige b) bietet ruhige Arbeitsplätze und Telefonkabinen für Videokonferenzen.',
          explanationAr: 'مساحة العمل المشترك في الإعلان b توفر أماكن هادئة وكبائن لمكالمات الفيديو.',
        },
        {
          number: 12,
          situation: 'Ihr Cousin hat im Ausland einen Ingenieur-Abschluss gemacht und möchte ihn in Deutschland anerkennen lassen.',
          solution: 'c',
          explanationDe: 'Anzeige c informiert kostenlos über die Anerkennung ausländischer Abschlüsse.',
          explanationAr: 'الإعلان c يقدم استشارة مجانية حول معادلة الشهادات الأجنبية.',
        },
        {
          number: 13,
          situation: 'Sie möchten abends nach der Arbeit berufsbezogenes Deutsch für E-Mails und Telefonate üben.',
          solution: 'a',
          explanationDe: 'Anzeige a bietet einen Abendkurs „Deutsch für den Beruf“ (Mo & Mi abends).',
          explanationAr: 'الإعلان a يقدم دورة مسائية للغة الألمانية المهنية للمكالمات ورسائل البريد.',
        },
        {
          number: 14,
          situation: 'Sie suchen eine Wohnung mit drei Zimmern in der Nähe des Hauptbahnhofs.',
          solution: 'x',
          explanationDe: 'Keine Anzeige bietet eine Mietwohnung an → X.',
          explanationAr: 'لا يوجد إعلان عن شقة للإيجار، إذن الإجابة الصحيحة X.',
        },
        {
          number: 15,
          situation: 'Ihre Schwester braucht schnell gute Fotos für ihren neuen Lebenslauf.',
          solution: 'j',
          explanationDe: 'Anzeige j macht professionelle Bewerbungsfotos ohne Termin in 20 Minuten.',
          explanationAr: 'الإعلان j يوفر صور تقديم مهنية بدون موعد خلال 20 دقيقة.',
        },
        {
          number: 16,
          situation: 'Sie suchen einen neuen, rückenfreundlichen Schreibtischstuhl für Ihr Arbeitszimmer.',
          solution: 'f',
          explanationDe: 'Anzeige f verkauft ergonomische Schreibtische und orthopädische Drehstühle fürs Homeoffice.',
          explanationAr: 'الإعلان f يبيع كراسي ومكاتب صحية مريحة للعمل المنزلي.',
        },
        {
          number: 17,
          situation: 'Sie möchten am Wochenende neben dem Studium etwas Geld in einem Café oder Bistro verdienen.',
          solution: 'e',
          explanationDe: 'Das Bio-Bistro (Anzeige e) sucht eine Aushilfe speziell für Samstag und Sonntag.',
          explanationAr: 'الإعلان e يبحث عن مساعد في مقهى عضوي يومي السبت والأحد.',
        },
        {
          number: 18,
          situation: 'Sie haben nächste Woche ein wichtiges Jobinterview und wollen vorher typische Fragen trainieren.',
          solution: 'd',
          explanationDe: 'Der Samstags-Workshop (Anzeige d) trainiert typische Fragen und sicheres Auftreten im Vorstellungsgespräch.',
          explanationAr: 'ورشة العمل في الإعلان d تدرب على أسئلة مقابلة العمل والحضور الواثق.',
        },
        {
          number: 19,
          situation: 'Sie möchten einen Italienischkurs für Ihren Sommerurlaub buchen.',
          solution: 'x',
          explanationDe: 'Es gibt keinen Italienischkurs unter den Anzeigen → X.',
          explanationAr: 'لا توجد دورة لغة إيطالية ضمن الإعلانات، لذا الإجابة X.',
        },
        {
          number: 20,
          situation: 'Sie möchten schnell und praxisnah lernen, wie man Tabellen und Formeln in Excel erstellt.',
          solution: 'g',
          explanationDe: 'Anzeige g ist ein Wochenendkurs zu Excel-Formeln, Tabellen und Diagrammen.',
          explanationAr: 'الإعلان g دورة عملية لتعلم الجداول والصيغ في برنامج إكسل.',
        },
      ],
    },
    sb1: {
      instructionDe:
        'Lesen Sie den folgenden Text und entscheiden Sie, welches Wort (a, b oder c) in die jeweilige Lücke (21–30) passt.',
      instructionAr: 'اقرأ النص التالي واختر الكلمة الصحيحة (a أو b أو c) لكل فراغ (21–30).',
      textTitle: 'E-Mail an einen Kollegen: Erste Woche in der neuen Abteilung',
      paragraphs: [
        'Hallo Tobias,',
        'wie versprochen schreibe ich dir heute, [21] meine erste Woche in der neuen Abteilung gelaufen ist. Am Montag war ich ehrlich gesagt ziemlich aufgeregt, [22] ich fast niemanden im Team persönlich kannte. Zum Glück haben mich alle sehr herzlich aufgenommen!',
        'Meine neue Teamleiterin Frau Bergmann hat sich gleich am ersten Morgen viel Zeit [23] mich genommen und mir alle wichtigen Projekte erklärt. Besonders hilfreich ist, [24] ich einen festen Paten habe, den ich jederzeit fragen kann, [25] etwas unklar ist.',
        'Am Donnerstag hatten wir unsere erste gemeinsame Besprechung [26] einem Kunden aus München. Ich durfte sogar schon eine kleine Präsentation halten, [27] mir am Ende viel Lob eingebracht hat. Außerdem gefällt es mir sehr gut, dass ich ab nächstem Monat zweimal pro Woche [28] Homeoffice arbeiten darf.',
        'Wollen wir nächste Woche [29] der Mittagspause zusammen in die Kantine gehen? Ich habe dir noch so viel zu [30]!',
        'Viele Grüße\nYoussef',
      ],
      gaps: [
        {
          number: 21,
          options: { a: 'wie', b: 'was', c: 'wer' },
          solution: 'a',
          explanationDe: 'Indirekte Frage nach dem Verlauf: „wie meine erste Woche gelaufen ist“.',
          explanationAr: 'سؤال غير مباشر عن كيفية سير الأسبوع الأول يتطلب wie.',
        },
        {
          number: 22,
          options: { a: 'obwohl', b: 'weil', c: 'damit' },
          solution: 'b',
          explanationDe: 'Grund für die Aufregung: „weil ich fast niemanden kannte“.',
          explanationAr: 'الجملة توضح سبب التوتر، لذلك نستخدم weil.',
        },
        {
          number: 23,
          options: { a: 'für', b: 'mit', c: 'an' },
          solution: 'a',
          explanationDe: 'Feste Wendung: „sich Zeit für jemanden nehmen“.',
          explanationAr: 'التعبير الثابت هو sich Zeit für jemanden nehmen.',
        },
        {
          number: 24,
          options: { a: 'ob', b: 'dass', c: 'wenn' },
          solution: 'b',
          explanationDe: 'Faktischer Nebensatz nach „Besonders hilfreich ist“: „dass ich ... habe“.',
          explanationAr: 'جملة تكميلية لتأكيد حقيقة تستخدم الأداة dass.',
        },
        {
          number: 25,
          options: { a: 'als', b: 'wenn', c: 'bevor' },
          solution: 'b',
          explanationDe: 'Wiederholte Bedingung in der Gegenwart: „wenn etwas unklar ist“.',
          explanationAr: 'للشرط المتكرر في الحاضر نستخدم wenn.',
        },
        {
          number: 26,
          options: { a: 'mit', b: 'bei', c: 'von' },
          solution: 'a',
          explanationDe: '„eine Besprechung mit einem Kunden“ (Dativ).',
          explanationAr: 'اجتماع مع عميل: mit einem Kunden.',
        },
        {
          number: 27,
          options: { a: 'die', b: 'was', c: 'der' },
          solution: 'b',
          explanationDe: 'Bezug auf den gesamten vorangehenden Satz (dass er präsentieren durfte) → Relativpronomen „was“.',
          explanationAr: 'ضمير الوصل was يعود هنا على الجملة السابقة بالكامل.',
        },
        {
          number: 28,
          options: { a: 'im', b: 'am', c: 'zum' },
          solution: 'a',
          explanationDe: 'Standardwendung: „im Homeoffice arbeiten“.',
          explanationAr: 'التعبير الصحيح هو im Homeoffice arbeiten.',
        },
        {
          number: 29,
          options: { a: 'in', b: 'auf', c: 'zu' },
          solution: 'a',
          explanationDe: 'Temporal: „in der Mittagspause“.',
          explanationAr: 'في استراحة الغداء: in der Mittagspause.',
        },
        {
          number: 30,
          options: { a: 'erzählen', b: 'erzählt', c: 'erzählte' },
          solution: 'a',
          explanationDe: 'Nach „zu“ folgt der Infinitiv: „viel zu erzählen“.',
          explanationAr: 'بعد zu يأتي الفعل دائماً في صيغة المصدر: erzählen.',
        },
      ],
    },
    sb2: {
      instructionDe:
        'Lesen Sie den folgenden Brief und wählen Sie für jede Lücke (31–40) das passende Wort aus dem Wortkasten (a–o).',
      instructionAr: 'اقرأ الرسالة التالية واختر لكل فراغ (31–40) الكلمة المناسبة من الصندوق (a–o).',
      textTitle: 'Bewerbung um eine Weiterbildung / Praktikumsplatz in der Logistik',
      paragraphs: [
        'Sehr geehrte Frau Hartmann,',
        'mit großem Interesse habe ich Ihre Stellenanzeige auf dem Jobportal gelesen und bewerbe mich hiermit [31] das ausgeschriebene dreimonatige Praktikum im Bereich Logistikplanung.',
        'Vor zwei Jahren habe ich meine kaufmännische Ausbildung erfolgreich abgeschlossen und [32] in einem mittelständischen Handelsunternehmen gearbeitet. Zu meinen Aufgaben gehörten die Terminplanung [33] die Kommunikation mit internationalen Lieferanten. Dabei habe ich gelernt, auch in stressigen Situationen stets ruhig [34] organisiert zu bleiben.',
        'Da ich meine Fachkenntnisse in der digitalen Lagerverwaltung vertiefen möchte, reizt mich Ihr Unternehmen [35]. Ich arbeite sehr gern im Team, übernehme aber [36] gern Verantwortung für eigene Aufgabenbereiche.',
        'Das Praktikum könnte ich ab dem 1. Oktober beginnen, [37] mein aktueller Arbeitsvertrag Ende September ausläuft. Im Anhang sende ich Ihnen meinen Lebenslauf sowie meine Zeugnisse [38] PDF-Datei.',
        'Über eine Einladung zu einem persönlichen Gespräch, in [39] ich Sie von meiner Motivation überzeugen kann, würde ich mich sehr [40].',
        'Mit freundlichen Grüßen\nMehdi Haddad',
      ],
      wordBank: {
        a: 'ALS',
        b: 'AUCH',
        c: 'BESONDERS',
        d: 'DANACH',
        e: 'DEM',
        f: 'DENN',
        g: 'FREUEN',
        h: 'OBWOHL',
        i: 'SEITDEM',
        j: 'SOWIE',
        k: 'TROTZDEM',
        l: 'UM',
        m: 'UND',
        n: 'WEIL',
        o: 'WÄHREND',
      },
      gaps: [
        {
          number: 31,
          solution: 'l',
          explanationDe: 'Festes Verb: „sich bewerben um + Akkusativ“.',
          explanationAr: 'الفعل sich bewerben يأخذ دائماً حرف الجر UM.',
        },
        {
          number: 32,
          solution: 'd',
          explanationDe: 'Zeitliche Abfolge: erst Ausbildung abgeschlossen und „danach“ gearbeitet.',
          explanationAr: 'للدلالة على التتابع الزمني نستخدم DANACH (وبعد ذلك).',
        },
        {
          number: 33,
          solution: 'j',
          explanationDe: 'Formelle Aufzählung: „die Terminplanung sowie die Kommunikation“.',
          explanationAr: 'في اللغة الرسمية للربط بين عنصرين نستخدم SOWIE.',
        },
        {
          number: 34,
          solution: 'm',
          explanationDe: 'Zwei Adjektive verbunden: „ruhig und organisiert“.',
          explanationAr: 'للربط بين صفتين (هادئاً ومنظماً) نستخدم UND.',
        },
        {
          number: 35,
          solution: 'c',
          explanationDe: '„reizt mich Ihr Unternehmen besonders“ (= in besonderem Maße).',
          explanationAr: 'تثير شركتكم اهتمامي بشكل خاص: BESONDERS.',
        },
        {
          number: 36,
          solution: 'b',
          explanationDe: '„übernehme aber auch gern Verantwortung“.',
          explanationAr: 'ولكني أتحمل أيضاً المسؤولية بكل سرور: AUCH.',
        },
        {
          number: 37,
          solution: 'n',
          explanationDe: 'Kausaler Nebensatz (Verb am Ende „ausläuft“): „weil mein aktueller Arbeitsvertrag ... ausläuft“.',
          explanationAr: 'جملة سبب بفعل في النهاية تتطلب WEIL.',
        },
        {
          number: 38,
          solution: 'a',
          explanationDe: 'Dateiformat-Angabe: „als PDF-Datei“.',
          explanationAr: 'بصيغة ملف PDF: ALS PDF-Datei.',
        },
        {
          number: 39,
          solution: 'e',
          explanationDe: 'Relativpronomen Neutrum Dativ für „das Gespräch“: „in dem ich Sie ... überzeugen kann“.',
          explanationAr: 'ضمير وصل محايد في حالة الجر يعود على das Gespräch: DEM.',
        },
        {
          number: 40,
          solution: 'g',
          explanationDe: 'Konjunktiv-II-Schlussformel: „würde ich mich sehr freuen“.',
          explanationAr: 'الصيغة الرسمية المعتادة مع würde mich: FREUEN.',
        },
      ],
    },
    hoeren: {
      teil1: {
        instructionDe:
          'Sie hören fünf kurze Aussagen zum Thema „Homeoffice oder Büro?“. Entscheiden Sie, ob die Aussagen 41–45 richtig (+) oder falsch (-) sind.',
        instructionAr: 'استمع لخمس آراء حول العمل من المنزل أو المكتب وحدد صحيح (+) أم خطأ (-).',
        topicDe: 'Arbeiten Sie lieber im Homeoffice oder im Büro?',
        items: [
          {
            number: 41,
            statement: 'Sprecherin 1 spart durch das Homeoffice jeden Tag viel Fahrtzeit.',
            solution: 'richtig',
            explanationDe: 'Sie sagt, dass sie früher fast zwei Stunden täglich im Auto saß.',
            explanationAr: 'صحيح: وفّرت قرابة ساعتين يومياً كانت تقضيها في القيادة.',
          },
          {
            number: 42,
            statement: 'Sprecher 2 möchte am liebsten nur noch von zu Hause aus arbeiten.',
            solution: 'falsch',
            explanationDe: 'Ihm fehlt der Kontakt zu den Kollegen; er findet eine Mischung (3 Tage Büro, 2 Tage Homeoffice) am besten.',
            explanationAr: 'خطأ: يفضل نظاماً مختلطاً لأنه يفتقد التواصل مع الزملاء.',
          },
          {
            number: 43,
            statement: 'Sprecherin 3 kann in ihrer kleinen Wohnung schlecht konzentriert arbeiten.',
            solution: 'richtig',
            explanationDe: 'Sie hat kein eigenes Arbeitszimmer und geht deshalb lieber ins Büro.',
            explanationAr: 'صحيح: ليس لديها غرفة مكتب خاصة في شقتها الصغيرة.',
          },
          {
            number: 44,
            statement: 'Sprecher 4 findet Online-Meetings genauso angenehm wie persönliche Gespräche.',
            solution: 'falsch',
            explanationDe: 'Er findet lange Videokonferenzen anstrengend und löst Probleme lieber persönlich im Büro.',
            explanationAr: 'خطأ: يجد مكالمات الفيديو الطويلة متعبة ويفضل النقاش الشخصي.',
          },
          {
            number: 45,
            statement: 'Sprecherin 5 schätzt die Ruhe im Homeoffice bei schwierigen Texten.',
            solution: 'richtig',
            explanationDe: 'Für Berichte und Übersetzungen braucht sie absolute Ruhe, die sie zu Hause findet.',
            explanationAr: 'صحيح: تقدر الهدوء في المنزل عند كتابة التقارير الصعبة.',
          },
        ],
        transcript: [
          {
            number: 41,
            speaker: 'Sprecherin 1',
            text: 'Für mich ist das Homeoffice ein riesiger Gewinn. Früher stand ich jeden Morgen und Abend fast zwei Stunden im Stau. Jetzt kann ich diese Zeit für Sport und meine Kinder nutzen.',
          },
          {
            number: 42,
            speaker: 'Sprecher 2',
            text: 'Ganz allein zu Hause sitzen möchte ich nicht, da fehlen mir die Gespräche mit den Kollegen. Aber drei Tage im Büro und zwei Tage im Homeoffice sind für mich die perfekte Mischung.',
          },
          {
            number: 43,
            speaker: 'Sprecherin 3',
            text: 'Ich wohne in einer kleinen Zweizimmerwohnung ohne Arbeitszimmer. Am Küchentisch bekomme ich schnell Rückenschmerzen und werde ständig abgelenkt. Deshalb fahre ich lieber ins Büro.',
          },
          {
            number: 44,
            speaker: 'Sprecher 4',
            text: 'Ehrlich gesagt machen mich endlose Videokonferenzen ziemlich müde. Wenn wir ein technisches Problem lösen müssen, geht das persönlich an einer Tafel im Büro viel schneller und entspannter.',
          },
          {
            number: 45,
            speaker: 'Sprecherin 5',
            text: 'In unserem Großraumbüro klingelt ständig das Telefon. Wenn ich komplizierte Berichte schreiben muss, arbeite ich zu Hause einfach viel konzentrierter und bin deutlich schneller fertig.',
          },
        ],
      },
      teil2: {
        instructionDe:
          'Sie hören ein Radio-Interview mit einem Berufsberater zum Thema „Quereinstieg und Weiterbildung“. Entscheiden Sie: richtig (+) oder falsch (-)?',
        instructionAr: 'استمع لمقابلة مع مستشار مهني حول تغيير المسار المهني والتدريب المستمر وحدد صحيح (+) أم خطأ (-).',
        interviewTitleDe: 'Radio-Interview: Mit 35 noch einmal neu anfangen?',
        items: [
          {
            number: 46,
            statement: 'Herr Baumann arbeitet als Berufsberater bei der Agentur für Arbeit.',
            solution: 'richtig',
            explanationDe: 'Der Moderator stellt ihn als erfahrenen Berufsberater der Agentur für Arbeit vor.',
            explanationAr: 'صحيح: يعمل السيد باومان مستشاراً مهنياً في وكالة العمل.',
          },
          {
            number: 47,
            statement: 'Ein Berufswechsel nach dem 35. Lebensjahr ist in Deutschland heute sehr selten.',
            solution: 'falsch',
            explanationDe: 'Herr Baumann sagt, dass heute fast jeder dritte Arbeitnehmer im Laufe des Lebens die Branche wechselt.',
            explanationAr: 'خطأ: تغيير المجال المهني أصبح شائعاً جداً اليوم.',
          },
          {
            number: 48,
            statement: 'Besonders in der IT, Pflege und bei erneuerbaren Energien werden Quereinsteiger gesucht.',
            solution: 'richtig',
            explanationDe: 'Diese drei Bereiche nennt er ausdrücklich als besonders offen für Quereinsteiger.',
            explanationAr: 'صحيح: ذكر هذه المجالات الثلاثة بالتحديد.',
          },
          {
            number: 49,
            statement: 'Man muss jede Weiterbildung komplett aus eigener Tasche bezahlen.',
            solution: 'falsch',
            explanationDe: 'Es gibt staatliche Förderungen wie den Bildungsgutschein oder Zuschüsse durch den Arbeitgeber.',
            explanationAr: 'خطأ: يوجد دعم حكومي مثل قسيمة التعليم أو دعم من صاحب العمل.',
          },
          {
            number: 50,
            statement: 'Ein kurzes Praktikum hilft dabei, den neuen Beruf realistisch kennenzulernen.',
            solution: 'richtig',
            explanationDe: 'Er empfiehlt dringend ein ein- oder zweiwöchiges Schnupperpraktikum vor der Entscheidung.',
            explanationAr: 'صحيح: ينصح بتدريب قصير للتعرف على المهنة الجديدة على أرض الواقع.',
          },
          {
            number: 51,
            statement: 'Berufserfahrung aus früheren Jobs ist beim Wechsel völlig wertlos.',
            solution: 'falsch',
            explanationDe: 'Kompetenzen wie Kundenkontakt, Organisation oder Teamarbeit sind überall gefragt.',
            explanationAr: 'خطأ: المهارات السابقة مثل التنظيم والتواصل مع العملاء مهمة جداً.',
          },
          {
            number: 52,
            statement: 'Viele Weiterbildungen können heute berufsbegleitend in Teilzeit besucht werden.',
            solution: 'richtig',
            explanationDe: 'Das ermöglicht, weiter Geld zu verdienen, während man etwas Neues lernt.',
            explanationAr: 'صحيح: يمكن حضور الكثير من الدورات بالتوازي مع العمل بدوام جزئي.',
          },
          {
            number: 53,
            statement: 'Für ein Beratungsgespräch muss man bereits arbeitslos gemeldet sein.',
            solution: 'falsch',
            explanationDe: 'Auch Menschen in einem festen Job können die kostenlose Berufsberatung nutzen.',
            explanationAr: 'خطأ: يمكن للموظفين الحاليين أيضاً الاستفادة من الاستشارة المجانية.',
          },
          {
            number: 54,
            statement: 'Herr Baumann rät dazu, den alten Job erst zu kündigen, wenn ein klarer Plan steht.',
            solution: 'richtig',
            explanationDe: 'Er empfiehlt erst Beratung, Finanzierung und Kursstart zu klären, bevor man kündigt.',
            explanationAr: 'صحيح: ينصح بوضع خطة واضحة قبل ترك العمل القديم.',
          },
          {
            number: 55,
            statement: 'Auf der Website der Agentur gibt es kostenlose Online-Tests zu persönlichen Stärken.',
            solution: 'richtig',
            explanationDe: 'Er erwähnt das Online-Selbsterkundungstool am Ende des Interviews.',
            explanationAr: 'صحيح: توجد اختبارات مجانية عبر الإنترنت لمعرفة نقاط القوة الشخصية.',
          },
        ],
        transcript: [
          {
            speaker: 'Moderator',
            text: 'Willkommen zu unserem Berufsmagazin! Bei uns im Studio ist Martin Baumann, Berufsberater bei der Agentur für Arbeit. Herr Baumann, viele Menschen denken mit 35 oder 40: „Für einen neuen Beruf bin ich doch zu alt.“ Stimmt das?',
          },
          {
            speaker: 'Herr Baumann',
            text: 'Überhaupt nicht! Im Gegenteil: Heute wechselt fast jede dritte Person im Laufe ihres Arbeitslebens mindestens einmal die Branche. Ein Quereinstieg ist mittlerweile völlig normal.',
          },
          {
            speaker: 'Moderator',
            text: 'In welchen Bereichen hat man aktuell besonders gute Chancen?',
          },
          {
            speaker: 'Herr Baumann',
            text: 'Sehr gute Möglichkeiten gibt es in der IT-Branche, im Gesundheits- und Pflegebereich sowie bei erneuerbaren Energien, zum Beispiel in der Solartechnik. Viele Betriebe suchen dort dringend motivierte Menschen.',
          },
          {
            speaker: 'Moderator',
            text: 'Eine Umschulung oder Weiterbildung kostet aber oft viel Geld. Wer bezahlt das?',
          },
          {
            speaker: 'Herr Baumann',
            text: 'Niemand muss das einfach allein schultern. Wenn die Voraussetzungen stimmen, übernehmen wir die Kosten über einen Bildungsgutschein, und auch viele Arbeitgeber beteiligen sich an Weiterbildungen. Außerdem gibt es zahlreiche Kurse berufsbegleitend in Teilzeit, sodass man weiter sein Gehalt verdient.',
          },
          {
            speaker: 'Moderator',
            text: 'Was raten Sie jemandem, der noch unsicher ist, welcher neue Beruf passt?',
          },
          {
            speaker: 'Herr Baumann',
            text: 'Erstens: Machen Sie unbedingt ein ein- oder zweiwöchiges Praktikum, um den echten Alltag kennenzulernen. Zweitens: Vergessen Sie nie, dass Ihre frühere Erfahrung — etwa Kundenkontakt, Organisation oder Teamarbeit — enorm wertvoll bleibt.',
          },
          {
            speaker: 'Moderator',
            text: 'Darf man eigentlich auch zur Berufsberatung kommen, wenn man noch fest angestellt ist?',
          },
          {
            speaker: 'Herr Baumann',
            text: 'Selbstverständlich! Unsere Beratung ist auch für Berufstätige völlig kostenlos. Ich rate sogar ausdrücklich dazu, den alten Job erst dann zu kündigen, wenn Finanzierung und Plan sicher stehen. Und wer sofort starten möchte, findet auf unserer Website kostenlose Online-Tests, um die eigenen Stärken zu entdecken.',
          },
        ],
      },
      teil3: {
        instructionDe:
          'Sie hören fünf kurze Nachrichten oder Durchsagen aus dem Berufsalltag. Entscheiden Sie: richtig (+) oder falsch (-)?',
        instructionAr: 'استمع لخمس رسائل قصيرة من بيئة العمل وحدد صحيح (+) أم خطأ (-).',
        items: [
          {
            number: 56,
            statement: 'Das Vorstellungsgespräch von Frau Demir findet in Raum 304 im dritten Stock statt.',
            solution: 'richtig',
            explanationDe: 'Die Personalabteilung nennt ausdrücklich Raum 304 im dritten Stock.',
            explanationAr: 'صحيح: المقابلة في الغرفة 304 بالطابق الثالث.',
          },
          {
            number: 57,
            statement: 'Die Kantine bleibt heute wegen einer Personalversammlung geschlossen.',
            solution: 'falsch',
            explanationDe: 'Sie schließt heute lediglich eine Stunde früher, nämlich um 13:30 Uhr.',
            explanationAr: 'خطأ: المطعم مفتوح ولكنه يغلق أبكر بساعة (الساعة 13:30).',
          },
          {
            number: 58,
            statement: 'Alle Mitarbeitenden sollen heute Abend ihre Computer herunterfahren.',
            solution: 'richtig',
            explanationDe: 'Die IT-Abteilung installiert nachts ein Sicherheitsupdate und bittet darum, alle PCs auszuschalten.',
            explanationAr: 'صحيح: طلب قسم تقنية المعلومات إغلاق الحواسيب للتحديث الأمني.',
          },
          {
            number: 59,
            statement: 'Der Englischkurs am Donnerstag fällt ersatzlos aus.',
            solution: 'falsch',
            explanationDe: 'Er wird nicht abgesagt, sondern findet ausnahmsweise online per Video statt.',
            explanationAr: 'خطأ: لن يُلغى بل سيُعقد عبر الإنترنت.',
          },
          {
            number: 60,
            statement: 'Herr Schulz hat seine Unterlagen an der Rezeption vergessen.',
            solution: 'richtig',
            explanationDe: 'Die Rezeption meldet, dass seine Bewerbungsmappe dort abgeholt werden kann.',
            explanationAr: 'صحيح: ترك ملف أوراقه عند مكتب الاستقبال.',
          },
        ],
        transcript: [
          {
            number: 56,
            contextDe: 'Anruf der Personalabteilung',
            text: 'Guten Tag, Frau Demir, hier ist die Firma Nordtech. Wir freuen uns auf Ihr Vorstellungsgespräch morgen um 10 Uhr. Bitte melden Sie sich am Empfang und kommen Sie dann in Raum 304 im dritten Stock.',
          },
          {
            number: 57,
            contextDe: 'Durchsage im Bürogebäude',
            text: 'Liebe Kolleginnen und Kollegen, ein kurzer Hinweis zur Kantine: Wegen einer internen Reinigung schließt die Essensausgabe heute ausnahmsweise bereits um 13:30 Uhr statt um 14:30 Uhr.',
          },
          {
            number: 58,
            contextDe: 'Mitteilung der IT-Abteilung',
            text: 'Achtung, wichtige Information der IT: Heute Nacht um 22 Uhr führen wir ein großes Sicherheitsupdate durch. Bitte speichern Sie alle Dokumente und fahren Sie Ihre Computer vor Feierabend vollständig herunter.',
          },
          {
            number: 59,
            contextDe: 'Nachricht der Sprachschule',
            text: 'Hallo zusammen, hier spricht Ihre Lehrerin Frau Klein. Da der Kursraum am Donnerstag renoviert wird, fällt unser Englischkurs nicht aus, sondern findet wie gewohnt um 18 Uhr online über unseren Videolink statt.',
          },
          {
            number: 60,
            contextDe: 'Nachricht der Rezeption',
            text: 'Guten Tag, Herr Schulz, hier ist der Empfang im Gewerbepark West. Sie haben nach Ihrem Termin heute Morgen Ihre blaue Mappe mit Zeugnissen bei uns am Tresen liegen lassen. Sie können sie bis 18 Uhr abholen.',
          },
        ],
      },
    },
    schreiben: {
      instructionDe:
        'Sie arbeiten in einer Firma und möchten an einer beruflichen Weiterbildung teilnehmen. Schreiben Sie eine formelle E-Mail an Ihre Vorgesetzte Frau Dr. Keller (ca. 120–150 Wörter) und gehen Sie auf alle vier Punkte ein.',
      instructionAr:
        'تعمل في شركة وترغب في حضور دورة تدريبية مهنية. اكتب بريداً رسمياً لمديرتك (120–150 كلمة) متضمناً النقاط الأربع.',
      promptTitleDe: 'Antrag auf Teilnahme an einer beruflichen Weiterbildung',
      receivedMessageDe:
        'Situation: Sie haben im Internet einen zweitägigen Kurs „Projektmanagement & digitale Kommunikation“ gefunden, der nächsten Monat am Donnerstag und Freitag stattfindet. Sie möchten Ihre Vorgesetzte Frau Dr. Keller fragen, ob Sie teilnehmen dürfen und ob die Firma die Kosten übernimmt.',
      guidingPoints: [
        {
          de: 'Nennen Sie das Thema, den Termin und die Dauer der Weiterbildung.',
          ar: 'اذكر موضوع الدورة، موعدها ومدتها.',
        },
        {
          de: 'Begründen Sie, welchen Nutzen der Kurs für Ihre Arbeit im Team hat.',
          ar: 'اشرح الفائدة التي ستعود على عملك والفريق من هذه الدورة.',
        },
        {
          de: 'Erklären Sie, wie Ihre Aufgaben während Ihrer Abwesenheit geregelt werden.',
          ar: 'وضّح كيف سيتم تنظيم مهامك أثناء غيابك.',
        },
        {
          de: 'Fragen Sie höflich nach Freistellung und einer möglichen Kostenübernahme.',
          ar: 'اطلب بأدب إذن التفرغ وإمكانية تحمل الشركة للتكاليف.',
        },
      ],
      redemittel: [
        {
          de: 'Ich möchte mich heute mit einer Bitte bezüglich einer beruflichen Weiterbildung an Sie wenden.',
          ar: 'أود التواصل معك اليوم بخصوص طلب لحضور دورة تدريبية مهنية.',
        },
        {
          de: 'Die Inhalte dieses Kurses wären für unsere laufenden Projekte äußerst hilfreich.',
          ar: 'محتوى هذه الدورة سيكون مفيداً للغاية لمشاريعنا الحالية.',
        },
        {
          de: 'Meine Vertretung für diese beiden Tage habe ich bereits mit meinem Kollegen abgestimmt.',
          ar: 'لقد نسّقت بالفعل مع زميلي لينوب عني خلال هذين اليومين.',
        },
        {
          de: 'Besteht die Möglichkeit, dass unser Unternehmen die Kursgebühr ganz oder teilweise übernimmt?',
          ar: 'هل هناك إمكانية أن تتحمل شركتنا رسوم الدورة كلياً أو جزئياً؟',
        },
      ],
      modelLetterDe: `Sehr geehrte Frau Dr. Keller,

ich wende mich heute mit einer Bitte an Sie. Im Internet habe ich eine zweitägige Weiterbildung zum Thema „Projektmanagement und digitale Kommunikation“ gefunden, die am 14. und 15. Mai bei der Industrie- und Handelskammer stattfindet.

Da wir in unserem Team immer mehr Projekte digital planen und mit externen Partnern abstimmen, wären die vermittelten Methoden für meine tägliche Arbeit sehr nützlich. Nach dem Kurs könnte ich die wichtigsten Ergebnisse gern in unserer Teambesprechung vorstellen, damit alle Kolleginnen und Kollegen davon profitieren.

Für die beiden Tage meiner Abwesenheit habe ich bereits mit Herrn Weber gesprochen. Er ist bereit, dringende Kundenanfragen zu übernehmen, und ich würde alle laufenden Aufgaben vorher abschließen.

Deshalb möchte ich Sie höflich fragen, ob Sie mir für diese zwei Tage Bildungsurlaub bzw. eine Freistellung genehmigen könnten und ob unsere Firma die Teilnahmegebühr von 290 Euro übernehmen kann.

Über eine positive Rückmeldung würde ich mich sehr freuen.

Mit freundlichen Grüßen
Nabil Mansour`,
      modelLetterAr: `سيدتي الفاضلة الدكتورة كيلر،

أتوجه إليكِ اليوم بطلب بخصوص دورة تدريبية مهنية مدتها يومان بعنوان «إدارة المشاريع والتواصل الرقمي»، ستُعقد يومي 14 و15 مايو في غرفة التجارة والصناعة.

بما أننا نخطط في فريقنا لمشاريع أكثر بشكل رقمي، فإن الأساليب التي تقدمها الدورة ستكون مفيدة جداً لعملي اليومي، ويمكنني بعدها مشاركة أهم النقاط مع الزملاء في اجتماع الفريق.

أما بخصوص يومي غيابي فقد تحدثت بالفعل مع السيد فيبر، وهو مستعد لمتابعة طلبات العملاء العاجلة، وسأنجز جميع المهام الجارية مسبقاً.

لذلك أستأذنكِ بأدب في الموافقة على تفرغي لهذين اليومين وإمكانية تحمل الشركة لرسوم الدورة البالغة 290 يورو.

يسعدني جداً تلقي ردكِ الإيجابي.
مع أطيب التحيات
نبيل منصور`,
    },
    sprechen: {
      teil1: {
        titleDe: 'Teil 1: Kontaktaufnahme (Sich kennenlernen)',
        taskDe: 'Lernen Sie Ihre Gesprächspartnerin / Ihren Gesprächspartner kennen und sprechen Sie über Beruf, Sprachlernen und Zukunftspläne.',
        taskAr: 'تعرّف على شريكك وتحدثا عن العمل وتعلم اللغة والخطط المستقبلية.',
        topics: [
          { de: 'Aktueller Beruf oder Wunschberuf', ar: 'المهنة الحالية أو المهنة المرغوبة' },
          { de: 'Erfahrungen mit dem Deutschlernen', ar: 'التجربة مع تعلم اللغة الألمانية' },
          { de: 'Alltag zwischen Arbeit und Freizeit', ar: 'التوازن بين العمل ووقت الفراغ' },
          { de: 'Pläne nach der B1-Prüfung', ar: 'الخطط بعد اجتياز امتحان B1' },
        ],
        redemittel: [
          { de: 'Nach der B1-Prüfung möchte ich unbedingt den B2-Kurs besuchen.', ar: 'بعد امتحان B1 أرغب بالتأكيد في الالتحاق بدورة B2.' },
          { de: 'In meinem Beruf ist Teamarbeit besonders wichtig.', ar: 'في مهنتي يُعد العمل الجماعي مهماً جداً.' },
        ],
        sampleDialogue: [
          {
            speaker: 'Teilnehmer/in A',
            text: 'Hallo, ich bin Omar und arbeite seit zwei Jahren in der Logistik. Nach der B1-Prüfung möchte ich eine Weiterbildung machen. Und was planst du?',
          },
          {
            speaker: 'Teilnehmer/in B',
            text: 'Ich heiße Lina und möchte eine Ausbildung im Büro beginnen. Deshalb ist mir gutes Berufsdeutsch sehr wichtig.',
          },
        ],
      },
      teil2: {
        titleDe: 'Teil 2: Über ein Thema sprechen',
        topicDe: 'Homeoffice — Die Zukunft der Arbeit?',
        topicAr: 'العمل من المنزل — هل هو مستقبل العمل؟',
        statementA: {
          person: 'Nadine (31, Buchhalterin)',
          quote: 'Seit ich drei Tage pro Woche von zu Hause arbeite, bin ich viel ausgeglichener. Ich spare jeden Tag über eine Stunde Fahrtzeit und kann Familie und Beruf endlich gut verbinden.',
        },
        statementB: {
          person: 'Stefan (47, Projektleiter)',
          quote: 'Im Homeoffice verschwimmen oft die Grenzen zwischen Arbeit und Freizeit. Außerdem merke ich, dass das Gemeinschaftsgefühl im Team leidet, wenn man sich kaum noch persönlich sieht.',
        },
        guidingQuestions: [
          'Fassen Sie kurz die Aussage Ihrer Karte zusammen.',
          'Welche Vorteile und Nachteile hat Homeoffice aus Ihrer Sicht?',
          'Wie ist die Situation in Ihrem Heimatland oder Ihrem Beruf?',
        ],
        redemittel: [
          { de: 'Meiner Meinung nach ist ein hybrides Modell die beste Lösung.', ar: 'في رأيي النموذج المختلط هو الحل الأفضل.' },
          { de: 'Allerdings darf man nicht vergessen, dass viele Berufe gar nicht im Homeoffice möglich sind.', ar: 'ولكن يجب ألا ننسى أن الكثير من المهن لا يمكن أداؤها من المنزل.' },
        ],
        sampleDialogue: [
          {
            speaker: 'Teilnehmer/in A',
            text: 'Nadine auf meinem Blatt betont, dass Homeoffice viel Pendelzeit spart und Familien hilft. Ich finde das überzeugend, vor allem in Großstädten.',
          },
          {
            speaker: 'Teilnehmer/in B',
            text: 'Stefan auf meiner Karte warnt aber davor, dass der Teamgeist verloren geht. Deshalb finde ich zwei Tage Homeoffice und drei Tage im Büro ideal.',
          },
        ],
      },
      teil3: {
        titleDe: 'Teil 3: Gemeinsam etwas planen',
        scenarioDe: 'Ein neuer Kollege aus dem Ausland fängt nächste Woche in Ihrer Firma an. Planen Sie gemeinsam einen Willkommenstag, damit er sich schnell wohlfühlt.',
        scenarioAr: 'يبدأ زميل جديد من الخارج العمل في شركتكم الأسبوع القادم. خطط مع شريكك ليوم ترحيبي له.',
        planningPoints: [
          { de: 'Begrüßung & Rundgang durch die Firma', ar: 'الترحيب وجولة تعريفية في الشركة' },
          { de: 'Gemeinsames Mittagessen oder Frühstück', ar: 'غداء أو إفطار جماعي' },
          { de: 'Hilfe bei praktischen Fragen (Wohnung, Verkehr, Abläufe)', ar: 'المساعدة في الأسئلة العملية (السكن، المواصلات، الإجراءات)' },
          { de: 'Wer übernimmt welche Aufgabe?', ar: 'من يتولى كل مهمة؟' },
        ],
        redemittel: [
          { de: 'Wir könnten morgens mit einem gemeinsamen Frühstück im Team starten.', ar: 'يمكننا أن نبدأ الصباح بإفطار جماعي مع الفريق.' },
          { de: 'Ich zeige ihm gern die Abteilungen und erkläre das Computersystem.', ar: 'سأريه الأقسام بكل سرور وأشرح له نظام الحاسوب.' },
        ],
        sampleDialogue: [
          {
            speaker: 'Teilnehmer/in A',
            text: 'Wollen wir für unseren neuen Kollegen ein kleines Willkommensfrühstück um 9 Uhr organisieren? Ich bringe frische Brötchen und Kaffee mit.',
          },
          {
            speaker: 'Teilnehmer/in B',
            text: 'Super Idee! Danach mache ich mit ihm einen Rundgang durchs Haus und stelle ihm alle Abteilungen vor. Mittags gehen wir gemeinsam in die Kantine.',
          },
        ],
      },
    },
  },
];
