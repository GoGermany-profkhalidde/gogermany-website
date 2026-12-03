import type { TelcArchiveTopicCard } from '../../types/telcArchive';

export const TELC_ARCHIVE_B2_SPRACH_HOEREN: TelcArchiveTopicCard[] = [
  {
    id: 'b2-sb1-programmierer',
    level: 'B2',
    part: 'sprachbausteine-1',
    titleDe: 'Programmierer',
    titleAr: 'مبرمج',
    subtitleDe: 'Berufseinstieg in der IT, Bewerbung & Teamarbeit',
    tags: ['Programmierer', 'IT', 'Beruf', 'مبرمج', 'المعلوميات'],
    versions: [
      {
        versionNumber: 1,
        versionLabel: 'Version 1',
        estimatedMinutes: 10,
        source: 'builtin',
        payload: {
          kind: 'sprachbausteine-1',
          instructionDe:
            'Lesen Sie den folgenden Text und entscheiden Sie, welches Wort (a, b oder c) in die jeweilige Lücke [21]–[30] passt.',
          instructionAr:
            'اقرأ النص التالي واختر الكلمة أو التركيب النحوي الصحيح (a أو b أو c) لكل فراغ من 21 إلى 30.',
          textTitle: 'Mein Start als Programmierer in München',
          textWithGaps:
            'Lieber Tariq,\n\nseit drei Wochen arbeite ich nun endlich [21] Softwareentwickler in einem mittelständischen Unternehmen in München, und ich wollte dir unbedingt von meinen ersten Eindrücken berichten. [22] ich am ersten Tag ziemlich nervös war, haben mich meine neuen Kolleginnen und Kollegen sofort sehr herzlich aufgenommen.\n\nMein Aufgabenbereich ist äußerst spannend: Ich entwickle Schnittstellen für eine App, [23] kleinen Handwerksbetrieben bei der digitalen Terminplanung hilft. Besonders schätze ich, [24] wir jeden Morgen eine kurze Besprechung abhalten, in der jeder seine Fragen offen ansprechen kann. Wenn ich einmal bei einer komplizierten Funktion nicht weiterkomme, nimmt sich meine Teamleiterin immer Zeit, [25] wir das Problem gemeinsam lösen können.\n\nDie Einarbeitung erfolgt Schritt für Schritt, [26] ich nebenbei auch mein Fachdeutsch kontinuierlich verbessern kann. Zweimal pro Woche darf ich sogar [27] Homeoffice arbeiten, was mir täglich über eine Stunde Fahrtzeit erspart. Allerdings lege ich großen Wert [28], regelmäßig persönlich im Büro zu sein, weil man beim gemeinsamen Mittagessen viel schneller Kontakte knüpft.\n\nFalls du ebenfalls darüber nachdenkst, dich in Deutschland im IT-Bereich zu bewerben, empfehle ich dir, bereits jetzt eigene kleine Projekte auf GitHub zu zeigen. In meinem Vorstellungsgespräch hat man nämlich genau [29] meinen praktischen Beispielen gefragt. Melde dich doch am Wochenende einmal, [30] wir in Ruhe telefonieren können!\n\nHerzliche Grüße\nYoussef',
          items: [
            {
              id: 'b2-prog-v1-21',
              number: 21,
              options: { a: 'wie', b: 'als', c: 'für' },
              correctKey: 'b',
              explanationDe:
                'Bei Berufsbezeichnungen nach „arbeiten“ steht im Deutschen immer „als“ (arbeiten als Programmierer/Softwareentwickler).',
              explanationAr:
                'مع أسماء المهن بعد الفعل arbeiten نستخدم دائماً als (أعمل كمطور برمجيات).',
            },
            {
              id: 'b2-prog-v1-22',
              number: 22,
              options: { a: 'Obwohl', b: 'Trotzdem', c: 'Deshalb' },
              correctKey: 'a',
              explanationDe:
                '„Obwohl“ leitet einen konzessiven Nebensatz mit Verb am Ende („war“) ein.',
              explanationAr:
                'الأداة Obwohl تربط جملة فرعية للتناقض (رغم أنني كنت متوتراً) وتضع الفعل في النهاية.',
            },
            {
              id: 'b2-prog-v1-23',
              number: 23,
              options: { a: 'der', b: 'das', c: 'die' },
              correctKey: 'c',
              explanationDe:
                'Das Relativpronomen bezieht sich auf „eine App“ (feminin, Nominativ) → „die“.',
              explanationAr:
                'ضمير الوصل يعود على كلمة die App (مؤنث في حالة الرفع) لذا نختار die.',
            },
            {
              id: 'b2-prog-v1-24',
              number: 24,
              options: { a: 'ob', b: 'dass', c: 'weil' },
              correctKey: 'b',
              explanationDe:
                'Nach „ich schätze (es)“ folgt ein Inhaltssatz mit „dass“.',
              explanationAr:
                'بعد الفعل schätzen (أُقدّر أن...) تأتي أداة الربط dass.',
            },
            {
              id: 'b2-prog-v1-25',
              number: 25,
              options: { a: 'damit', b: 'um', c: 'trotz' },
              correctKey: 'a',
              explanationDe:
                'Bei unterschiedlichen Subjekten („Teamleiterin“ / „wir“) steht im Finalsatz „damit“ + konjugiertes Verb.',
              explanationAr:
                'عند اختلاف الفاعل في الجملة الغائية (لكي نحل المشكلة معاً) نستخدم damit.',
            },
            {
              id: 'b2-prog-v1-26',
              number: 26,
              options: { a: 'sodass', b: 'währenddessen', c: 'anstatt' },
              correctKey: 'a',
              explanationDe:
                '„sodass“ drückt die positive Folge aus und leitet einen Nebensatz ein.',
              explanationAr:
                'الأداة sodass تعبر عن النتيجة (بحيث أستطيع تحسين لغتي الألمانية المهنية).',
            },
            {
              id: 'b2-prog-v1-27',
              number: 27,
              options: { a: 'im', b: 'auf', c: 'zu' },
              correctKey: 'a',
              explanationDe:
                'Die feste Wendung lautet „im Homeoffice arbeiten“.',
              explanationAr:
                'التعبير الصحيح والثابت هو im Homeoffice arbeiten (العمل عن بُعد من المنزل).',
            },
            {
              id: 'b2-prog-v1-28',
              number: 28,
              options: { a: 'dafür', b: 'darauf', c: 'darüber' },
              correctKey: 'b',
              explanationDe:
                'Die feste Verbindung lautet „Wert legen auf + Akkusativ“ → Pronominaladverb „darauf“.',
              explanationAr:
                'الفعل المركب Wert legen auf يأخذ الظرف الضميري darauf.',
            },
            {
              id: 'b2-prog-v1-29',
              number: 29,
              options: { a: 'nach', b: 'über', c: 'mit' },
              correctKey: 'a',
              explanationDe:
                'Das Verb „fragen“ verlangt die Präposition „nach + Dativ“ („nach meinen praktischen Beispielen“).',
              explanationAr:
                'الفعل fragen يتطلب حرف الجر nach + Dativ (سألوا عن أمثلتي العملية).',
            },
            {
              id: 'b2-prog-v1-30',
              number: 30,
              options: { a: 'wenn', b: 'damit', c: 'seitdem' },
              correctKey: 'b',
              explanationDe:
                'Hier wird der Zweck des Anrufs genannt („damit wir telefonieren können“).',
              explanationAr:
                'هنا نوضح الغاية من التواصل (لكي نتحدث عبر الهاتف بهدوء) لذا نختار damit.',
            },
          ],
        },
      },
      {
        versionNumber: 2,
        versionLabel: 'Version 2',
        estimatedMinutes: 10,
        source: 'builtin',
        payload: {
          kind: 'sprachbausteine-1',
          instructionDe:
            'Lesen Sie den folgenden Text und entscheiden Sie, welches Wort (a, b oder c) in die jeweilige Lücke [21]–[30] passt.',
          instructionAr:
            'اقرأ النص التالي واختر الكلمة الصحيحة (a أو b أو c) لكل فراغ من 21 إلى 30.',
          textTitle: 'Weiterbildung für Entwickler: Künstliche Intelligenz im Arbeitsalltag',
          textWithGaps:
            'Sehr geehrte Frau Weber,\n\nvielen Dank [21] die Einladung zur internen Fortbildung im kommenden Monat. Da unser Entwicklungsteam derzeit ein neues Kundenportal programmiert, interessiert mich [22] Thema automatisierte Code-Prüfung ganz besonders.\n\nIn den vergangenen Monaten habe ich bemerkt, [23] moderne Assistenzwerkzeuge Routineaufgaben erheblich beschleunigen können. Dennoch bin ich überzeugt [24], dass erfahrene Programmierer weiterhin unverzichtbar bleiben, weil komplexe Sicherheitsfragen gründlich geprüft [25] müssen.\n\nKönnten Sie mir bitte vorab mitteilen, [26] für den Workshop ein eigener Laptop benötigt wird oder ob Schulungsgeräte zur Verfügung stehen? Außerdem wäre es hilfreich zu wissen, [27] welche Programmiersprachen sich die praktischen Übungen konzentrieren.\n\n[28] meines Urlaubs in der letzten Augustwoche kann ich leider nicht am zweiten Termin teilnehmen, aber der erste Termin am 14. August passt mir hervorragend. Ich freue mich bereits sehr [29], die neuen Methoden gemeinsam mit den Kolleginnen aus Hamburg auszuprobieren, und stehe für Rückfragen jederzeit [30] Verfügung.\n\nMit freundlichen Grüßen\nMehdi Benali',
          items: [
            {
              id: 'b2-prog-v2-21',
              number: 21,
              options: { a: 'für', b: 'über', c: 'auf' },
              correctKey: 'a',
              explanationDe: 'Feste Wendung: „vielen Dank für + Akkusativ“.',
              explanationAr: 'التعبير الصحيح هو vielen Dank für (شكراً جزيلاً على).',
            },
            {
              id: 'b2-prog-v2-22',
              number: 22,
              options: { a: 'der', b: 'das', c: 'den' },
              correctKey: 'b',
              explanationDe: '„das Thema“ ist Neutrum Nominativ (Subjekt des Satzes).',
              explanationAr: 'كلمة Thema محايدة (das Thema) وهي الفاعل هنا.',
            },
            {
              id: 'b2-prog-v2-23',
              number: 23,
              options: { a: 'dass', b: 'ob', c: 'als' },
              correctKey: 'a',
              explanationDe: 'Nach „ich habe bemerkt“ steht ein faktischer dass-Satz.',
              explanationAr: 'بعد الفعل bemerken (لاحظت أن) نستخدم dass.',
            },
            {
              id: 'b2-prog-v2-24',
              number: 24,
              options: { a: 'daran', b: 'davon', c: 'damit' },
              correctKey: 'b',
              explanationDe: '„überzeugt sein von“ → Pronominaladverb „davon“.',
              explanationAr: 'الصفة überzeugt sein von تأخذ الظرف الضميري davon.',
            },
            {
              id: 'b2-prog-v2-25',
              number: 25,
              options: { a: 'sein', b: 'werden', c: 'haben' },
              correctKey: 'b',
              explanationDe: 'Passiv mit Modalverb: „geprüft werden müssen“.',
              explanationAr: 'صيغة المبني للمجهول مع الفعل المساعد müssen تتطلب werden.',
            },
            {
              id: 'b2-prog-v2-26',
              number: 26,
              options: { a: 'ob', b: 'dass', c: 'wann' },
              correctKey: 'a',
              explanationDe: 'Indirekte Ja/Nein-Frage („wird ein Laptop benötigt oder...?“) → „ob“.',
              explanationAr: 'للسؤال غير المباشر بصيغة هل (هل نحتاج حاسوباً أم لا) نستخدم ob.',
            },
            {
              id: 'b2-prog-v2-27',
              number: 27,
              options: { a: 'an', b: 'auf', c: 'bei' },
              correctKey: 'b',
              explanationDe: '„sich konzentrieren auf + Akkusativ“.',
              explanationAr: 'الفعل sich konzentrieren يأخذ دائماً حرف الجر auf.',
            },
            {
              id: 'b2-prog-v2-28',
              number: 28,
              options: { a: 'Wegen', b: 'Trotz', c: 'Durch' },
              correctKey: 'a',
              explanationDe: 'Kausale Präposition mit Genitiv („Wegen meines Urlaubs“ = aus diesem Grund).',
              explanationAr: 'حرف الجر Wegen مع المضاف إليه يعني «بسبب إجازتي».',
            },
            {
              id: 'b2-prog-v2-29',
              number: 29,
              options: { a: 'darauf', b: 'darüber', c: 'dafür' },
              correctKey: 'a',
              explanationDe: 'Zukünftige Freude: „sich freuen auf“ → „darauf“.',
              explanationAr:
                'عند التطلع لحدث مستقبلي نستخدم sich freuen auf → darauf.',
            },
            {
              id: 'b2-prog-v2-30',
              number: 30,
              options: { a: 'in', b: 'zur', c: 'bei' },
              correctKey: 'b',
              explanationDe: 'Feste formelle Wendung: „zur Verfügung stehen“.',
              explanationAr: 'التعبير الرسمي الثابت هو zur Verfügung stehen (رهن الإشارة).',
            },
          ],
        },
      },
    ],
  },
  {
    id: 'b2-sb2-umwelt-klima',
    level: 'B2',
    part: 'sprachbausteine-2',
    titleDe: 'Umwelt & Klima',
    titleAr: 'البيئة والمناخ',
    subtitleDe: 'Klimaschutz im Alltag, Energie & nachhaltige Projekte',
    tags: ['Umwelt', 'Klima', 'Nachhaltigkeit', 'البيئة', 'المناخ'],
    versions: [
      {
        versionNumber: 1,
        versionLabel: 'Version 1',
        estimatedMinutes: 10,
        source: 'builtin',
        payload: {
          kind: 'sprachbausteine-2',
          instructionDe:
            'Lesen Sie den folgenden Text und wählen Sie aus dem Wortkasten (a–o) das passende Wort für jede Lücke [31]–[40]. Jedes Wort kann nur einmal verwendet werden.',
          instructionAr:
            'اقرأ النص التالي واختر الكلمة المناسبة من الصندوق (a–o) لكل فراغ من 31 إلى 40. كل كلمة تُستخدم مرة واحدة فقط.',
          textTitle: 'Bürgerinitiative für Solardächer in unserer Gemeinde',
          textWithGaps:
            'Sehr geehrte Mitglieder des Stadtrats,\n\nin den vergangenen Sommern haben wir alle gespürt, wie stark die Hitzewellen auch unsere Region [31]. Immer mehr Bürgerinnen und Bürger möchten deshalb selbst einen aktiven Beitrag zum Klimaschutz leisten, [32] die hohen Investitionskosten viele Haushalte noch abschrecken.\n\nUnsere Nachbarschaftsinitiative schlägt vor, kommunale Dächer – [33] Schulen, Sporthallen und Bibliotheken – systematisch mit Solaranlagen auszustatten. Durch ein genossenschaftliches Modell könnten sich Einwohner bereits mit kleinen Beträgen [34] und gleichzeitig von günstigerem Ökostrom profitieren.\n\nNachbarstädte haben mit diesem Ansatz sehr gute Erfahrungen gemacht: Innerhalb von drei Jahren ließ sich der städtische Stromverbrauch aus fossilen Quellen deutlich [35]. Darüber [36] stärkt ein solches Projekt das Bewusstsein junger Menschen für erneuerbare Energien, wenn die Erträge live auf einer Anzeigetafel im Schulhof sichtbar sind.\n\n[37] der aktuellen Haushaltslage wissen wir selbstverständlich, dass jede Ausgabe sorgfältig geprüft werden muss. Dennoch sind wir überzeugt, dass sich die Anlage durch die eingesparten Energiekosten mittelfristig selbst [38].\n\nWir bitten Sie daher herzlich, unseren Vorschlag auf die Tagesordnung der nächsten Sitzung zu [39], und würden unser Konzept gerne persönlich [40].\n\nMit freundlichen Grüßen\nInitiative „Sonne für unsere Stadt“',
          wordBank: [
            { key: 'a', word: 'beteiligen' },
            { key: 'b', word: 'belasten' },
            { key: 'c', word: 'finanziert' },
            { key: 'd', word: 'hinaus' },
            { key: 'e', word: 'insbesondere' },
            { key: 'f', word: 'obwohl' },
            { key: 'g', word: 'senken' },
            { key: 'h', word: 'setzen' },
            { key: 'i', word: 'trotz' },
            { key: 'j', word: 'vorstellen' },
            { key: 'k', word: 'angesichts' },
            { key: 'l', word: 'vermeiden' },
            { key: 'm', word: 'während' },
            { key: 'n', word: 'absagen' },
            { key: 'o', word: 'entlang' },
          ],
          items: [
            {
              id: 'b2-umw-v1-31',
              number: 31,
              correctKey: 'b',
              explanationDe:
                '„wie stark die Hitzewellen unsere Region belasten“ (Subjekt Plural → Verb „belasten“).',
              explanationAr: 'الفعل belasten يعني «تُثقل كاهل منطقتنا / تؤثر عليها سلباً».',
            },
            {
              id: 'b2-umw-v1-32',
              number: 32,
              correctKey: 'f',
              explanationDe:
                'Konzessiver Gegensatz zwischen Wunsch und hohen Kosten → „obwohl“.',
              explanationAr: 'تعبير عن التناقض بين الرغبة وارتفاع التكاليف ← obwohl (رغم أن).',
            },
            {
              id: 'b2-umw-v1-33',
              number: 33,
              correctKey: 'e',
              explanationDe:
                '„insbesondere“ hebt Beispiele besonders hervor („vor allem Schulen...“).',
              explanationAr: 'كلمة insbesondere تعني «ولا سيما / خصوصاً» قبل ذكر الأمثلة.',
            },
            {
              id: 'b2-umw-v1-34',
              number: 34,
              correctKey: 'a',
              explanationDe:
                '„sich mit kleinen Beträgen beteiligen“ (feste reflexive Wendung).',
              explanationAr: 'الفعل sich beteiligen يعني «المشاركة / المساهمة بمبالغ صغيرة».',
            },
            {
              id: 'b2-umw-v1-35',
              number: 35,
              correctKey: 'g',
              explanationDe:
                'Einen Verbrauch reduziert man → „den Stromverbrauch deutlich senken“.',
              explanationAr: 'مع استهلاك الكهرباء نستخدم الفعل senken (خفض الاستهلاك).',
            },
            {
              id: 'b2-umw-v1-36',
              number: 36,
              correctKey: 'd',
              explanationDe:
                'Feste Konnektor-Verbindung: „Darüber hinaus“ (= außerdem).',
              explanationAr: 'التعبير الثابت Darüber hinaus يعني «علاوة على ذلك».',
            },
            {
              id: 'b2-umw-v1-37',
              number: 37,
              correctKey: 'k',
              explanationDe:
                '„Angesichts + Genitiv“ (= im Hinblick auf die aktuelle Haushaltslage).',
              explanationAr: 'حرف الجر Angesichts + Genitiv يعني «بالنظر إلى الوضع المالي الحالي».',
            },
            {
              id: 'b2-umw-v1-38',
              number: 38,
              correctKey: 'c',
              explanationDe:
                '„sich selbst finanzieren“ (3. Person Singular: „finanziert“).',
              explanationAr: 'التعبير sich selbst finanzieren يعني أن المشروع يمول نفسه بنفسه.',
            },
            {
              id: 'b2-umw-v1-39',
              number: 39,
              correctKey: 'h',
              explanationDe:
                'Feste Wendung: „etwas auf die Tagesordnung setzen“.',
              explanationAr: 'التعبير الرسمي الثابت هو auf die Tagesordnung setzen (إدراج على جدول الأعمال).',
            },
            {
              id: 'b2-umw-v1-40',
              number: 40,
              correctKey: 'j',
              explanationDe:
                '„unser Konzept persönlich vorstellen“ (= präsentieren).',
              explanationAr: 'الفعل vorstellen يعني «تقديم وعرض المشروع شخصياً».',
            },
          ],
        },
      },
      {
        versionNumber: 2,
        versionLabel: 'Version 2',
        estimatedMinutes: 10,
        source: 'builtin',
        payload: {
          kind: 'sprachbausteine-2',
          instructionDe:
            'Lesen Sie den folgenden Text und wählen Sie aus dem Wortkasten (a–o) das passende Wort für jede Lücke [31]–[40]. Jedes Wort kann nur einmal verwendet werden.',
          instructionAr:
            'اقرأ النص التالي واختر الكلمة المناسبة من الصندوق (a–o) لكل فراغ من 31 إلى 40.',
          textTitle: 'Mehrweg statt Einweg: Erfahrungen aus unserem Café',
          textWithGaps:
            'Liebe Gäste,\n\nvor genau einem Jahr haben wir uns entschieden, in unserem Café komplett auf Einwegbecher zu [31]. Anfangs waren wir unsicher, [32] unsere Stammkundschaft diese Umstellung im hektischen Berufsalltag annehmen würde.\n\nHeute können wir stolz berichten, dass mehr als neunzig Prozent unserer Gäste das neue Pfandsystem begeistert [33]. Wer seinen eigenen Thermobecher mitbringt, erhält [34] einen kleinen Rabatt auf jedes Heißgetränk. Auf diese Weise konnten wir in zwölf Monaten über 40.000 Becher Müll [35].\n\nNatürlich brachte die Veränderung auch organisatorische Herausforderungen mit [36]: Wir mussten eine leistungsfähigere Spülmaschine anschaffen und zusätzliche Lagerfläche für die Rückgabebecher schaffen. [37] dieser einmaligen Ausgaben hat sich der Schritt wirtschaftlich gelohnt, da wir keine teuren Wegwerfverpackungen mehr nachkaufen müssen.\n\nAls nächsten Schritt möchten wir künftig auch unsere Backwaren möglichst [38] verpacken und verstärkt regionale Bio-Zutaten verwenden. Falls Sie weitere Ideen haben, wie wir noch nachhaltiger arbeiten können, [39] Sie uns gerne jederzeit an – wir freuen uns über jede [40]!\n\nIhr Café-Team',
          wordBank: [
            { key: 'a', word: 'Anregung' },
            { key: 'b', word: 'einsparen' },
            { key: 'c', word: 'nutzen' },
            { key: 'd', word: 'ob' },
            { key: 'e', word: 'plastikfrei' },
            { key: 'f', word: 'sich' },
            { key: 'g', word: 'sprechen' },
            { key: 'h', word: 'Trotz' },
            { key: 'i', word: 'verzichten' },
            { key: 'j', word: 'zudem' },
            { key: 'k', word: 'damit' },
            { key: 'l', word: 'verlieren' },
            { key: 'm', word: 'wegen' },
            { key: 'n', word: 'ihn' },
            { key: 'o', word: 'Absage' },
          ],
          items: [
            {
              id: 'b2-umw-v2-31',
              number: 31,
              correctKey: 'i',
              explanationDe: 'Feste Wendung: „auf etwas verzichten“.',
              explanationAr: 'الفعل verzichten auf يعني «الاستغناء عن الأكواب ذات الاستخدام الواحد».',
            },
            {
              id: 'b2-umw-v2-32',
              number: 32,
              correctKey: 'd',
              explanationDe: 'Indirekte Frage nach „unsicher“ → „ob“.',
              explanationAr: 'بعد كلمة unsicher (غير متأكد) نستخدم ob (ما إذا كان...).',
            },
            {
              id: 'b2-umw-v2-33',
              number: 33,
              correctKey: 'c',
              explanationDe: '„das neue Pfandsystem begeistert nutzen“.',
              explanationAr: 'الفعل nutzen يعني «يستخدمون نظام الرهن بحماس».',
            },
            {
              id: 'b2-umw-v2-34',
              number: 34,
              correctKey: 'j',
              explanationDe: '„zudem“ (= außerdem / zusätzlich).',
              explanationAr: 'كلمة zudem تعني «إضافة إلى ذلك».',
            },
            {
              id: 'b2-umw-v2-35',
              number: 35,
              correctKey: 'b',
              explanationDe: '„über 40.000 Becher Müll einsparen“ (= vermeiden/sparen).',
              explanationAr: 'الفعل einsparen يعني «توفير / تقليص النفايات».',
            },
            {
              id: 'b2-umw-v2-36',
              number: 36,
              correctKey: 'f',
              explanationDe: 'Feste Wendung: „Herausforderungen mit sich bringen“.',
              explanationAr: 'التعبير الثابت mit sich bringen يعني «جلب معه تحديات».',
            },
            {
              id: 'b2-umw-v2-37',
              number: 37,
              correctKey: 'h',
              explanationDe: 'Konzessive Präposition mit Genitiv: „Trotz dieser einmaligen Ausgaben“.',
              explanationAr: 'حرف الجر Trotz يعني «على الرغم من هذه المصاريف».',
            },
            {
              id: 'b2-umw-v2-38',
              number: 38,
              correctKey: 'e',
              explanationDe: 'Adverbial zu „verpacken“: „möglichst plastikfrei verpacken“.',
              explanationAr: 'كلمة plastikfrei تعني «تغليف خالٍ من البلاستيك قدر الإمكان».',
            },
            {
              id: 'b2-umw-v2-39',
              number: 39,
              correctKey: 'g',
              explanationDe: 'Trennbare Imperativform: „sprechen Sie uns gerne jederzeit an“.',
              explanationAr: 'الفعل المنفصل ansprechen بصيغة الأمر المحترم: sprechen Sie uns an.',
            },
            {
              id: 'b2-umw-v2-40',
              number: 40,
              correctKey: 'a',
              explanationDe: '„über jede Anregung“ (= jeder hilfreiche Vorschlag).',
              explanationAr: 'كلمة Anregung تعني «اقتراح أو فكرة بناءة».',
            },
          ],
        },
      },
    ],
  },
  {
    id: 'b2-hs-arbeitswelt',
    level: 'B2',
    part: 'hoeren-schreiben',
    titleDe: 'Arbeitswelt & Beruf',
    titleAr: 'عالم الشغل',
    subtitleDe: 'Radiointerview (Richtig/Falsch) & B2-Brief mit Musterlösung',
    tags: ['Arbeit', 'Beruf', 'Ausbildung', 'Hören', 'Schreiben', 'عالم الشغل'],
    versions: [
      {
        versionNumber: 1,
        versionLabel: 'Version 1',
        estimatedMinutes: 30,
        source: 'builtin',
        payload: {
          kind: 'hoeren-schreiben',
          instructionDe:
            'Hören Sie das Radiointerview über moderne Arbeitsmodelle und entscheiden Sie, ob die Aussagen (1–6) richtig oder falsch sind. Trainieren Sie danach die B2-Schreibaufgabe.',
          instructionAr:
            'استمع إلى المقابلة الإذاعية حول نماذج العمل الحديثة وحدد هل الجمل (1–6) صحيحة أم خاطئة، ثم تدرب على مهمة الكتابة B2.',
          listeningTitle: 'Radiointerview: Flexible Arbeitszeiten & Ausbildung im Mittelstand',
          listeningContextDe:
            'Sie hören ein Gespräch zwischen einer Moderatorin und Herrn Dr. Lorenz, Personalchef eines Maschinenbauunternehmens in Stuttgart.',
          listeningContextAr:
            'تستمع إلى حوار إذاعي بين مذيعة ومدير موارد بشرية في شركة هندسة ميكانيكية بمدينة شتوتغارت.',
          listeningTranscript: [
            {
              speaker: 'Moderatorin',
              text: 'Guten Tag, Herr Dr. Lorenz. Viele Betriebe klagen über Fachkräftemangel. Wie schaffen Sie es, dennoch jedes Jahr alle Ausbildungsplätze zu besetzen?',
            },
            {
              speaker: 'Dr. Lorenz',
              text: 'Wir haben vor vier Jahren unsere gesamte Bewerbung vereinfacht. Früher mussten junge Leute seitenlange Dokumente einschicken; heute reicht zunächst ein kurzes Online-Profil, und wir laden deutlich schneller zu einem praktischen Kennenlerntag in unsere Werkstatt ein.',
            },
            {
              speaker: 'Moderatorin',
              text: 'Spielen Schulnoten dabei überhaupt keine Rolle mehr?',
            },
            {
              speaker: 'Dr. Lorenz',
              text: 'Natürlich schauen wir auf Mathematik und Deutsch, aber eine mittelmäßige Note schreckt uns nicht mehr sofort ab. Viel wichtiger ist uns, dass jemand zuverlässig ist, Teamgeist zeigt und echtes Interesse an Technik mitbringt.',
            },
            {
              speaker: 'Moderatorin',
              text: 'Sie bieten inzwischen auch die Vier-Tage-Woche an – gilt das für die gesamte Belegschaft?',
            },
            {
              speaker: 'Dr. Lorenz',
              text: 'In der Entwicklung und Verwaltung testen wir derzeit flexible Vier-Tage-Modelle bei gleichbleibender Wochenarbeitszeit. In der Produktion arbeiten wir allerdings weiterhin an fünf Tagen im Schichtbetrieb, weil unsere Kunden pünktliche Lieferungen erwarten.',
            },
            {
              speaker: 'Moderatorin',
              text: 'Und wie unterstützen Sie internationale Auszubildende, zum Beispiel aus Nordafrika?',
            },
            {
              speaker: 'Dr. Lorenz',
              text: 'Wir organisieren in den ersten sechs Monaten bezahlten Fachsprachunterricht während der Arbeitszeit und stellen jedem neuen Azubi einen erfahrenen Paten im Betrieb zur Seite. Außerdem helfen wir aktiv bei der Wohnungssuche, was erfahrungsgemäß die größte Hürde am Anfang ist.',
            },
          ],
          listeningItems: [
            {
              id: 'b2-arb-v1-1',
              number: 1,
              statement: 'Bewerber müssen heute noch ausführlichere Unterlagen einsenden als vor vier Jahren.',
              isTrue: false,
              explanationDe:
                'Falsch: Dr. Lorenz erklärt, dass die Bewerbung vereinfacht wurde und zunächst ein kurzes Online-Profil genügt.',
              explanationAr: 'خطأ: تم تبسيط التقديم ويكفي حالياً ملف إلكتروني مختصر في البداية.',
            },
            {
              id: 'b2-arb-v1-2',
              number: 2,
              statement: 'Das Unternehmen lädt Bewerber rasch zu einem praktischen Kennenlerntag ein.',
              isTrue: true,
              explanationDe:
                'Richtig: Er erwähnt ausdrücklich den schnellen praktischen Kennenlerntag in der Werkstatt.',
              explanationAr: 'صحيح: تدعو الشركة المترشحين بسرعة إلى يوم تعارف عملي في الورشة.',
            },
            {
              id: 'b2-arb-v1-3',
              number: 3,
              statement: 'Für Dr. Lorenz sind Zuverlässigkeit und Teamgeist wichtiger als perfekte Schulnoten.',
              isTrue: true,
              explanationDe:
                'Richtig: Mittelmäßige Noten schrecken nicht sofort ab; Zuverlässigkeit, Teamgeist und Interesse zählen mehr.',
              explanationAr: 'صحيح: الموثوقية وروح الفريق والاهتمام الحقيقي أهم من النقط المدرسية المثالية.',
            },
            {
              id: 'b2-arb-v1-4',
              number: 4,
              statement: 'Die Vier-Tage-Woche gilt bereits in allen Abteilungen einschließlich der Produktion.',
              isTrue: false,
              explanationDe:
                'Falsch: In der Produktion wird weiterhin an fünf Tagen im Schichtbetrieb gearbeitet.',
              explanationAr: 'خطأ: في قسم الإنتاج يستمر العمل لخمسة أيام بنظام الورديات.',
            },
            {
              id: 'b2-arb-v1-5',
              number: 5,
              statement: 'Internationale Auszubildende müssen den Fachsprachkurs privat nach Feierabend bezahlen.',
              isTrue: false,
              explanationDe:
                'Falsch: Der Betrieb organisiert bezahlten Fachsprachunterricht während der Arbeitszeit.',
              explanationAr: 'خطأ: توفر الشركة دروس لغة مهنية مدفوعة خلال ساعات العمل.',
            },
            {
              id: 'b2-arb-v1-6',
              number: 6,
              statement: 'Das Unternehmen unterstützt neue internationale Azubis auch bei der Suche nach einer Wohnung.',
              isTrue: true,
              explanationDe:
                'Richtig: Dr. Lorenz betont, dass der Betrieb aktiv bei der Wohnungssuche hilft.',
              explanationAr: 'صحيح: تساعد الشركة المتدربين الجدد بشكل فعلي في البحث عن سكن.',
            },
          ],
          writingTask: {
            titleDe: 'Bitte um Informationen zu einem Berufspraktikum (telc B2)',
            titleAr: 'رسالة طلب معلومات حول تدريب مهني (مستوى B2)',
            situationDe:
              'Sie möchten in einem deutschen Unternehmen ein dreimonatiges Fachpraktikum absolvieren, um Ihre Chancen auf einen Ausbildungsplatz zu verbessern. Schreiben Sie eine formelle E-Mail an die Personalabteilung.',
            promptPointsDe: [
              'Stellen Sie sich kurz vor und erklären Sie Ihr Interesse an dem Unternehmen.',
              'Fragen Sie nach den genauen Aufgabenbereichen während des Praktikums.',
              'Erkundigen Sie sich nach zeitlichen Rahmenbedingungen und eventueller Vergütung.',
              'Bitten Sie um Auskunft, welche Bewerbungsunterlagen benötigt werden.',
            ],
            promptPointsAr: [
              'عرّف بنفسك باختصار ووضح سبب اهتمامك بالشركة.',
              'اسأل عن المهام الدقيقة خلال فترة التدريب.',
              'استفسر عن التوقيت والشروط وإمكانية وجود تعويض مالي.',
              'اطلب معرفة الوثائق المطلوبة لتقديم ملف الترشح.',
            ],
            minWords: 150,
            modelAnswer:
              'Betreff: Anfrage zu einem dreimonatigen Fachpraktikum ab Oktober\n\nSehr geehrte Damen und Herren,\n\nmit großem Interesse habe ich auf Ihrer Internetseite gelesen, dass Ihr Unternehmen regelmäßig Praktikums- und Ausbildungsplätze im technischen Bereich anbietet. Derzeit bereite ich mich intensiv auf eine berufliche Ausbildung in Deutschland vor und verfüge bereits über Deutschkenntnisse auf dem Niveau B2 sowie erste praktische Erfahrungen aus meiner Heimat.\n\nDa mich Ihre innovativen Projekte im Bereich nachhaltiger Produktion besonders ansprechen, möchte ich mich gerne um ein dreimonatiges Fachpraktikum bewerben. Vorab hätte ich jedoch noch einige Fragen: Welche konkreten Aufgaben würden mich im Arbeitsalltag erwarten, und besteht die Möglichkeit, mehrere Abteilungen kennenzulernen?\n\nDarüber hinaus wäre ich Ihnen sehr dankbar für eine Information darüber, ab welchem Zeitpunkt freie Plätze zur Verfügung stehen und ob für Praktikantinnen und Praktikanten eine Aufwandsentschädigung oder Unterstützung bei der Unterkunftssuche vorgesehen ist. Abschließend möchte ich mich erkundigen, welche Unterlagen Sie für eine vollständige Bewerbung benötigen und an welche Ansprechperson ich diese senden darf.\n\nÜber eine kurze Rückmeldung würde ich mich sehr freuen.\n\nMit freundlichen Grüßen\nKarim El Mansouri',
            checklistDe: [
              'Klare, sachliche Betreffzeile und formelle Anrede („Sehr geehrte Damen und Herren,“)',
              'Alle vier Inhaltspunkte logisch miteinander verknüpft (Konnektoren: da, darüber hinaus, abschließend)',
              'Mindestens 150 Wörter im höflichen B2-Register (Konjunktiv II: hätte, wäre, würde)',
              'Passender formeller Schlussgruß („Mit freundlichen Grüßen“)',
            ],
          },
        },
      },
      {
        versionNumber: 2,
        versionLabel: 'Version 2',
        estimatedMinutes: 30,
        source: 'builtin',
        payload: {
          kind: 'hoeren-schreiben',
          instructionDe:
            'Hören Sie das Gespräch über berufliche Weiterbildung und bewerten Sie die Aussagen (1–5). Üben Sie anschließend die B2-Beschwerde.',
          instructionAr:
            'استمع إلى الحوار حول التكوين المهني المستمر وحدد صحة الجمل (1–5)، ثم تدرب على رسالة الشكوى B2.',
          listeningTitle: 'Podcast: Quereinstieg & Weiterbildung neben dem Beruf',
          listeningContextDe:
            'Eine Berufsberaterin der Arbeitsagentur erklärt, wie Beschäftigte einen Berufswechsel erfolgreich planen.',
          listeningContextAr:
            'مستشارة مهنية تشرح كيف يخطط الموظفون لتغيير مسارهم المهني والتكوين المستمر بنجاح.',
          listeningTranscript: [
            {
              speaker: 'Moderator',
              text: 'Frau Hartmann, immer mehr Menschen möchten mit dreißig oder vierzig noch einmal beruflich umsatteln. Ist ein Quereinstieg wirklich realistisch?',
            },
            {
              speaker: 'Frau Hartmann',
              text: 'Absolut, vor allem in Bereichen wie Pflege, IT-Support, Erziehung oder erneuerbare Energien. Allerdings sollte niemand übereilt kündigen, bevor die Finanzierung und der genaue Weiterbildungsweg geklärt sind.',
            },
            {
              speaker: 'Moderator',
              text: 'Welche finanzielle Unterstützung gibt es denn in Deutschland?',
            },
            {
              speaker: 'Frau Hartmann',
              text: 'Über den sogenannten Bildungsgutschein übernimmt die Arbeitsagentur unter bestimmten Voraussetzungen die gesamten Kursgebühren und sogar Fahrtkosten. Wichtig ist, dass der Kursanbieter offiziell zertifiziert ist.',
            },
            {
              speaker: 'Moderator',
              text: 'Lohnt sich auch eine Teilzeit-Weiterbildung neben dem aktuellen Job?',
            },
            {
              speaker: 'Frau Hartmann',
              text: 'Für viele ist das die sicherste Lösung, weil das monatliche Einkommen weiterläuft. Man braucht dafür zwar gutes Zeitmanagement am Abend, sammelt aber wertvolle Referenzen ohne finanzielles Risiko.',
            },
          ],
          listeningItems: [
            {
              id: 'b2-arb-v2-1',
              number: 1,
              statement: 'Ein Quereinstieg ist laut Frau Hartmann ab dreißig Jahren kaum noch möglich.',
              isTrue: false,
              explanationDe:
                'Falsch: Sie bezeichnet den Quereinstieg als absolut realistisch, besonders in Mangelberufen.',
              explanationAr: 'خطأ: تؤكد المستشارة أن تغيير المسار المهني واقعي جداً خاصة في المهن المطلوبة.',
            },
            {
              id: 'b2-arb-v2-2',
              number: 2,
              statement: 'Man sollte seine alte Stelle erst kündigen, wenn Finanzierung und Plan feststehen.',
              isTrue: true,
              explanationDe:
                'Richtig: Sie warnt ausdrücklich vor einer übereilten Kündigung.',
              explanationAr: 'صحيح: تنصح بعدم الاستقالة المتسرعة قبل تأمين التمويل والخطة.',
            },
            {
              id: 'b2-arb-v2-3',
              number: 3,
              statement: 'Mit einem Bildungsgutschein können Kursgebühren und Fahrtkosten gefördert werden.',
              isTrue: true,
              explanationDe:
                'Richtig: Die Arbeitsagentur kann unter Voraussetzungen Gebühren und Fahrtkosten übernehmen.',
              explanationAr: 'صحيح: قسيمة التكوين تغطي رسوم الدورة وحتى مصاريف التنقل بشروط معينة.',
            },
            {
              id: 'b2-arb-v2-4',
              number: 4,
              statement: 'Jeder beliebige private Kursanbieter darf Bildungsgutscheine einlösen.',
              isTrue: false,
              explanationDe:
                'Falsch: Der Anbieter muss offiziell zertifiziert sein.',
              explanationAr: 'خطأ: يجب أن يكون معهد التكوين معتمداً رسمياً.',
            },
            {
              id: 'b2-arb-v2-5',
              number: 5,
              statement: 'Eine berufsbegleitende Weiterbildung in Teilzeit reduziert das finanzielle Risiko.',
              isTrue: true,
              explanationDe:
                'Richtig: Das monatliche Einkommen läuft weiter, sodass kein finanzielles Risiko entsteht.',
              explanationAr: 'صحيح: التكوين الجزئي موازاة مع العمل يضمن استمرار الدخل الشهري دون مخاطرة مالية.',
            },
          ],
          writingTask: {
            titleDe: 'Beschwerde über einen abgesagten Online-Berufskurs (telc B2)',
            titleAr: 'رسالة شكوى حول إلغاء دورة مهنية عبر الإنترنت (مستوى B2)',
            situationDe:
              'Sie haben einen kostenpflichtigen Online-Kurs „Bewerbungstraining & Fachdeutsch B2“ gebucht. Zwei Tage vor Beginn wurde der Kurs kurzfristig verschoben, und die versprochenen Unterlagen fehlen noch. Schreiben Sie eine formelle Beschwerde.',
            promptPointsDe: [
              'Schildern Sie genau, welchen Kurs Sie gebucht haben und was passiert ist.',
              'Erklären Sie, welche Nachteile Ihnen durch die kurzfristige Verschiebung entstehen.',
              'Fordern Sie eine konkrete Lösung (Ersatztermin oder vollständige Rückerstattung).',
              'Setzen Sie eine angemessene Frist für die Antwort.',
            ],
            promptPointsAr: [
              'اشرح بدقة الدورة التي حجزتها وما الذي حدث.',
              'وضح الأضرار التي لحقت بك بسبب التأجيل المفاجئ.',
              'اطلب حلاً محدداً (موعد بديل مناسب أو استرجاع كامل للمبلغ).',
              'حدد مهلة زمنية معقولة لتلقي الرد.',
            ],
            minWords: 150,
            modelAnswer:
              'Betreff: Beschwerde – Kurzfristige Verschiebung des Kurses „Fachdeutsch B2“ (Buchungsnr. 4821)\n\nSehr geehrte Damen und Herren,\n\nvor drei Wochen habe ich über Ihr Portal den Online-Kurs „Bewerbungstraining & Fachdeutsch B2“ gebucht und die Kursgebühr von 240 Euro fristgerecht überwiesen. Zu meiner großen Enttäuschung erhielt ich jedoch erst zwei Tage vor dem geplanten Start die Nachricht, dass der Kurs um vier Wochen verschoben wird. Zudem habe ich bis heute keinen Zugang zu den versprochenen Lernunterlagen erhalten.\n\nDiese kurzfristige Änderung bringt mich in eine schwierige Lage, da ich mir meine Arbeitszeiten extra für diesen Zeitraum freigehalten habe und bereits im kommenden Monat wichtige Vorstellungsgespräche anstehen. Am neuen Termin kann ich aus beruflichen Gründen leider nicht teilnehmen.\n\nIch bitte Sie daher um einen zeitnahen Ersatzkurs in diesem Monat oder um die vollständige Rückerstattung der bereits gezahlten Kursgebühr auf mein Konto. Bitte geben Sie mir bis spätestens zum 20. dieses Monats eine verbindliche Rückmeldung.\n\nMit freundlichen Grüßen\nSalma Idrissi',
            checklistDe: [
              'Sachlicher, höflicher aber bestimmter Beschwerdeton ohne Beleidigungen',
              'Buchungsdaten, Problem, persönliche Auswirkung und klare Forderung genannt',
              'Konkrete Antwortfrist gesetzt',
              'Strukturierte Absätze mit mindestens 150 Wörtern',
            ],
          },
        },
      },
    ],
  },
];
