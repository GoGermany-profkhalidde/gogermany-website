import type { TelcArchiveTopicCard } from '../../types/telcArchive';

export const TELC_ARCHIVE_B1_TOPICS: TelcArchiveTopicCard[] = [
  {
    id: 'b1-l1-wohnen-miete',
    level: 'B1',
    part: 'lesen-1',
    titleDe: 'Wohnen & Miete',
    titleAr: 'السكن والإيجار',
    subtitleDe: 'Wohnungssuche, WG-Leben, Nachbarschaft & Mietrecht',
    tags: ['Wohnen', 'Miete', 'WG', 'السكن', 'الإيجار'],
    versions: [
      {
        versionNumber: 1,
        versionLabel: 'Version 1',
        estimatedMinutes: 15,
        source: 'builtin',
        payload: {
          kind: 'lesen-1',
          instructionDe:
            'Lesen Sie zuerst die zehn Überschriften (a–j). Lesen Sie dann die fünf Texte (1–5) und entscheiden Sie, welche Überschrift am besten zu welchem Text passt.',
          instructionAr:
            'اقرأ العناوين العشرة (a–j) أولاً، ثم اقرأ النصوص الخمسة (1–5) واختر العنوان الأنسب لكل نص.',
          headlines: [
            { key: 'a', text: 'Wohnen für Hilfe: Studierende leben günstig bei Senioren' },
            { key: 'b', text: 'Tipps zum Energiesparen in alten Mietwohnungen' },
            { key: 'c', text: 'Alle Mieter müssen künftig ihr eigenes Haus bauen' },
            { key: 'd', text: 'Vor der Unterschrift: Worauf man beim Mietvertrag achten sollte' },
            { key: 'e', text: 'Gemeinsame Nachbarschaftsfeste verbessern das Klima im Haus' },
            { key: 'f', text: 'Warum immer mehr Familien aufs Land ziehen' },
            { key: 'g', text: 'Neue App verbietet Haustiere in allen Städten' },
            { key: 'h', text: 'Wohngemeinschaften sind auch bei Berufstätigen immer beliebter' },
            { key: 'i', text: 'Vermieter dürfen keine Nebenkosten mehr berechnen' },
            { key: 'j', text: 'Möbelhäuser schließen ihre Filialen am Wochenende' },
          ],
          texts: [
            {
              id: 'b1-wohn-v1-1',
              number: 1,
              text: 'In vielen Universitätsstädten sind die Mieten stark gestiegen. Eine beliebte Lösung ist das Projekt „Wohnen für Hilfe“: Ältere Menschen haben oft ein freies Zimmer in ihrer Wohnung und vermieten es sehr günstig an Studierende. Als Gegenleistung helfen die jungen Leute einige Stunden im Monat beim Einkaufen, im Garten oder am Computer.',
              correctHeadline: 'a',
              explanationDe:
                'Studierende wohnen günstig bei älteren Menschen und helfen dafür im Alltag → Überschrift A.',
              explanationAr:
                'يسكن الطلاب بسعر منخفض لدى كبار السن مقابل المساعدة في المهام اليومية → العنوان A.',
            },
            {
              id: 'b1-wohn-v1-2',
              number: 2,
              text: 'Wer endlich eine passende Wohnung gefunden hat, möchte den Vertrag oft sofort unterschreiben. Verbraucherschützer raten jedoch dazu, das Dokument in Ruhe zu Hause zu lesen. Besonders wichtig sind die Höhe der Nebenkosten, die Kündigungsfrist und die Frage, ob beim Auszug die Wände gestrichen werden müssen.',
              correctHeadline: 'd',
              explanationDe:
                'Der Text nennt wichtige Punkte, die man vor dem Unterschreiben eines Mietvertrags prüfen muss → Überschrift D.',
              explanationAr:
                'يوضح النص النقاط المهمة التي يجب التأكد منها قبل توقيع عقد الإيجار → العنوان D.',
            },
            {
              id: 'b1-wohn-v1-3',
              number: 3,
              text: 'Früher teilten sich vor allem junge Studierende eine Wohnung. Heute gründen auch immer mehr berufstätige Erwachsene eine sogenannte Berufstätigen-WG. Sie schätzen es, die hohen Wohnkosten in der Innenstadt zu teilen und abends nach der Arbeit jemanden zum Reden in der Küche zu haben.',
              correctHeadline: 'h',
              explanationDe:
                'Auch Menschen mit festem Job entscheiden sich häufiger für eine Wohngemeinschaft → Überschrift H.',
              explanationAr:
                'السكن المشترك (WG) أصبح شائعاً أيضاً بين الموظفين لتقاسم التكاليف والصحبة → العنوان H.',
            },
            {
              id: 'b1-wohn-v1-4',
              number: 4,
              text: 'Besonders im Winter steigen die Heizkosten in älteren Gebäuden schnell an. Schon einfache Maßnahmen helfen dabei, Geld zu sparen: Man sollte zweimal täglich kurz und kräftig lüften, statt die Fenster stundenlang gekippt zu lassen. Außerdem sollten Möbel nicht direkt vor der Heizung stehen.',
              correctHeadline: 'b',
              explanationDe:
                'Der Text gibt praktische Ratschläge zum richtigen Lüften und Heizen in Altbauwohnungen → Überschrift B.',
              explanationAr:
                'يقدم النص نصائح عملية لتوفير الطاقة والتدفئة في الشقق القديمة → العنوان B.',
            },
            {
              id: 'b1-wohn-v1-5',
              number: 5,
              text: 'In großen Mehrfamilienhäusern kennen sich die Bewohner oft kaum. Deshalb organisieren immer mehr Hausgemeinschaften im Sommer ein kleines Grillfest im Innenhof. Wenn man seine Nachbarn persönlich kennt, spricht man kleine Probleme wie laute Musik viel freundlicher an und hilft sich gegenseitig beim Paketeannehmen.',
              correctHeadline: 'e',
              explanationDe:
                'Ein kleines Fest im Hof stärkt das gute Miteinander unter Nachbarn → Überschrift E.',
              explanationAr:
                'حفلات الجيران المشتركة تقوي العلاقات وتخلق جواً ودياً داخل البناية → العنوان E.',
            },
          ],
        },
      },
      {
        versionNumber: 2,
        versionLabel: 'Version 2',
        estimatedMinutes: 15,
        source: 'builtin',
        payload: {
          kind: 'lesen-1',
          instructionDe:
            'Lesen Sie zuerst die zehn Überschriften (a–j). Lesen Sie dann die fünf Texte (1–5) und entscheiden Sie, welche Überschrift am besten zu welchem Text passt.',
          instructionAr:
            'اقرأ العناوين العشرة (a–j) أولاً، ثم اقرأ النصوص الخمسة (1–5) واختر العنوان الأنسب لكل نص.',
          headlines: [
            { key: 'a', text: 'Umzug leicht gemacht: Gute Planung spart Zeit und Stress' },
            { key: 'b', text: 'Was bei der Wohnungsübergabe ins Protokoll gehört' },
            { key: 'c', text: 'Kleine Zimmer mit hellen Farben optisch größer wirken lassen' },
            { key: 'd', text: 'Ruhezeiten im Haus: Wann laute Musik erlaubt ist' },
            { key: 'e', text: 'Gebrauchte Möbel aus Sozialkaufhäusern schonen das Budget' },
            { key: 'f', text: 'Warum Balkone künftig verboten werden' },
            { key: 'g', text: 'Städte verschenken Neubauwohnungen an Touristen' },
            { key: 'h', text: 'Heizungen müssen im Sommer immer voll eingeschaltet bleiben' },
            { key: 'i', text: 'Vermieter übernehmen künftig alle Umzugskosten' },
            { key: 'j', text: 'Wie man ein eigenes Hotel eröffnet' },
          ],
          texts: [
            {
              id: 'b1-wohn-v2-1',
              number: 1,
              text: 'Beim Einzug in eine neue Wohnung sollte man gemeinsam mit dem Vermieter jeden Raum genau anschauen. Kleine Kratzer im Boden oder Flecken an der Wand sollten schriftlich notiert und von beiden Seiten unterschrieben werden. So gibt es später beim Auszug keinen Streit um die Kaution.',
              correctHeadline: 'b',
              explanationDe:
                'Schriftliches Festhalten von Mängeln beim Einzug schützt die Kaution → Übergabeprotokoll (Überschrift B).',
              explanationAr:
                'تسجيل العيوب الصغيرة كتابياً في محضر تسليم الشقة يحمي مبلغ الضمان (Kaution) → العنوان B.',
            },
            {
              id: 'b1-wohn-v2-2',
              number: 2,
              text: 'Wer zum ersten Mal eine eigene Wohnung einrichtet, muss nicht alles neu kaufen. In vielen Städten bieten gemeinnützige Möbelhäuser gut erhaltene Tische, Regale und Stühle zu sehr niedrigen Preisen an. Oft kann man die Möbel gegen eine kleine Gebühr sogar direkt nach Hause liefern lassen.',
              correctHeadline: 'e',
              explanationDe:
                'Gut erhaltene Secondhand-Möbel aus gemeinnützigen Häusern sparen Geld → Überschrift E.',
              explanationAr:
                'شراء الأثاث المستعمل الجيد من المتاجر الاجتماعية يوفر الميزانية → العنوان E.',
            },
            {
              id: 'b1-wohn-v2-3',
              number: 3,
              text: 'In Deutschland gilt in den meisten Wohnhäusern ab 22 Uhr die sogenannte Nachtruhe. Wer eine Geburtstagsfeier plant, sollte die Nachbarn deshalb ein paar Tage vorher mit einem freundlichen Zettel im Hausflur informieren und abends rechtzeitig die Fenster schließen.',
              correctHeadline: 'd',
              explanationDe:
                'Es geht um Nachtruhe ab 22 Uhr und Rücksichtnahme bei Musik und Feiern → Überschrift D.',
              explanationAr:
                'يتعلق النص بأوقات الهدوء الليلي بعد الساعة العاشرة مساءً وإبلاغ الجيران عند الاحتفال → العنوان D.',
            },
            {
              id: 'b1-wohn-v2-4',
              number: 4,
              text: 'Viele Menschen unterschätzen, wie viel Arbeit ein Wohnungswechsel macht. Wer bereits vier Wochen vorher beginnt, Kartons zu packen, den Strom abzumelden und Helfer zu organisieren, vermeidet Hektik am letzten Tag und vergisst keine wichtigen Fristen.',
              correctHeadline: 'a',
              explanationDe:
                'Frühzeitige Vorbereitung verhindert Stress beim Umzug → Überschrift A.',
              explanationAr:
                'التخطيط المبكر قبل أربعة أسابيع يجعل الانتقال إلى سكن جديد أسهل وأقل توتراً → العنوان A.',
            },
            {
              id: 'b1-wohn-v2-5',
              number: 5,
              text: 'In einer Einzimmerwohnung zählt jeder Quadratmeter. Einrichtungsexperten empfehlen helle Wandfarben, große Spiegel und klappbare Tische. Dadurch reflektiert das Tageslicht besser und der Raum wirkt sofort offener und freundlicher.',
              correctHeadline: 'c',
              explanationDe:
                'Helle Farben und Spiegel lassen kleine Zimmer größer erscheinen → Überschrift C.',
              explanationAr:
                'الألوان الفاتحة والمرايا تجعل الغرف الصغيرة تبدو أوسع وأكثر إشراقاً → العنوان C.',
            },
          ],
        },
      },
    ],
  },
  {
    id: 'b1-l2-gesundheit-ernaehrung',
    level: 'B1',
    part: 'lesen-2',
    titleDe: 'Gesundheit & Ernährung',
    titleAr: 'الصحة والتغذية',
    subtitleDe: 'Gesund essen im Berufsalltag, Kantine & Trinkgewohnheiten',
    tags: ['Gesundheit', 'Ernährung', 'Essen', 'الصحة', 'التغذية'],
    versions: [
      {
        versionNumber: 1,
        versionLabel: 'Version 1',
        estimatedMinutes: 18,
        source: 'builtin',
        payload: {
          kind: 'lesen-2',
          instructionDe:
            'Lesen Sie den folgenden Text und wählen Sie für jede Aufgabe (6–10) die richtige Antwort (a, b oder c).',
          instructionAr:
            'اقرأ النص التالي ثم اختر الإجابة الصحيحة (a أو b أو c) لكل سؤال من 6 إلى 10.',
          articleTitle: 'Frisch statt Fast Food: Wie Berufstätige sich gesund ernähren können',
          articleSubtitle: 'Mit einfacher Vorbereitung klappt ausgewogenes Essen auch bei wenig Zeit',
          articleParagraphs: [
            'Morgens schnell einen Kaffee auf dem Weg zur Bahn, mittags ein belegtes Brötchen am Schreibtisch und abends eine Tiefkühlpizza – so sieht der Speiseplan vieler Berufstätiger aus. Wenn im Alltag wenig Zeit bleibt, greifen viele Menschen zu schnellen Fertigprodukten. Doch diese enthalten oft viel Zucker, Salz und ungesunde Fette, sodass man sich schon nach einer Stunde wieder müde fühlt.',
            'Die Ernährungsberaterin Hannah Vogel empfiehlt deshalb eine einfache Methode namens „Meal Prep“, also das Vorkochen für mehrere Tage. „Man muss am Sonntag nicht drei Stunden in der Küche stehen“, erklärt sie. Es genüge, eine größere Portion Reis, Linsen oder Ofengemüse zuzubereiten und in kleinen Boxen im Kühlschrank aufzubewahren. So hat man an drei Werktagen ein frisches Mittagessen, das zudem deutlich günstiger ist als der tägliche Besuch beim Imbiss.',
            'Auch viele Betriebskantinen reagieren auf den Wunsch nach leichterem Essen. Neben klassischen Fleischgerichten bieten sie heute fast täglich frische Salate, Suppen und vegetarische Menüs an. Besonders wichtig ist laut Experten außerdem, in der Pause wirklich vom Arbeitsplatz wegzugehen und langsam zu essen, statt nebenbei E-Mails zu lesen.',
            'Schließlich spielt das Trinken eine große Rolle für die Konzentration. Wer tagsüber zu wenig Wasser oder ungesüßten Tee trinkt, bekommt schneller Kopfschmerzen. Ein einfacher Trick hilft: Einfach morgens eine gefüllte Karaffe sichtbar auf den Tisch stellen – dann erinnert man sich ganz automatisch ans regelmäßige Trinken.',
          ],
          questions: [
            {
              id: 'b1-ges-v1-6',
              number: 6,
              question: 'Welches Problem haben viele Fertigprodukte laut dem ersten Abschnitt?',
              options: {
                a: 'Sie enthalten oft viel Zucker und Salz und machen schnell wieder müde.',
                b: 'Man kann sie nur abends im Restaurant bestellen.',
                c: 'Sie brauchen mehr als zwei Stunden zur Zubereitung.',
              },
              correctKey: 'a',
              explanationDe:
                'Im ersten Absatz wird beschrieben, dass Fertigprodukte viel Zucker, Salz und ungesunde Fette enthalten und rasch müde machen.',
              explanationAr:
                'الوجبات الجاهزة تحتوي غالباً على كثير من السكر والملح وتسبب التعب بسرعة.',
            },
            {
              id: 'b1-ges-v1-7',
              number: 7,
              question: 'Was versteht Hannah Vogel unter „Meal Prep“?',
              options: {
                a: 'Jeden Tag drei Stunden im Restaurant essen.',
                b: 'Essen in größerer Menge vorkochen und für mehrere Tage aufbewahren.',
                c: 'Komplett auf warmes Mittagessen verzichten.',
              },
              correctKey: 'b',
              explanationDe:
                'Im zweiten Absatz erklärt sie das Vorkochen größerer Portionen in Boxen für mehrere Werktage.',
              explanationAr:
                'يعني تحضير كمية أكبر من الطعام مسبقاً وحفظها في علب لعدة أيام عمل.',
            },
            {
              id: 'b1-ges-v1-8',
              number: 8,
              question: 'Was hat sich in vielen Betriebskantinen verändert?',
              options: {
                a: 'Es gibt dort gar kein Fleisch mehr.',
                b: 'Sie bieten neben klassischen Gerichten auch mehr Salate und vegetarische Speisen an.',
                c: 'Sie sind nur noch am Wochenende geöffnet.',
              },
              correctKey: 'b',
              explanationDe:
                'Im dritten Absatz steht, dass Kantinen neben Fleischgerichten fast täglich Salate, Suppen und vegetarische Menüs anbieten.',
              explanationAr:
                'أصبحت مطاعم الشركات تقدم يومياً سلطات وحساءً ووجبات نباتية إلى جانب الأطباق التقليدية.',
            },
            {
              id: 'b1-ges-v1-9',
              number: 9,
              question: 'Was empfehlen Experten für die Mittagspause?',
              options: {
                a: 'Beim Essen gleichzeitig alle E-Mails zu beantworten.',
                b: 'Die Pause auszulassen, um früher nach Hause zu gehen.',
                c: 'Den Arbeitsplatz kurz zu verlassen und in Ruhe zu essen.',
              },
              correctKey: 'c',
              explanationDe:
                'Im dritten Absatz raten Experten, vom Arbeitsplatz wegzugehen und langsam zu essen.',
              explanationAr:
                'ينصح الخبراء بمغادرة مكتب العمل أثناء الاستراحة وتناول الطعام بهدوء وبطء.',
            },
            {
              id: 'b1-ges-v1-10',
              number: 10,
              question: 'Welcher einfache Tipp hilft laut Text dabei, genug zu trinken?',
              options: {
                a: 'Morgens eine gefüllte Wasserkaraffe sichtbar auf den Tisch stellen.',
                b: 'Ausschließlich süße Limonaden im Büro zu trinken.',
                c: 'Erst abends vor dem Schlafen zwei Liter Wasser zu trinken.',
              },
              correctKey: 'a',
              explanationDe:
                'Im vierten Absatz wird die sichtbare Karaffe auf dem Tisch als einfache Erinnerung genannt.',
              explanationAr:
                'وضع إبريق ماء مملوء في مكان واضح على الطاولة صباحاً يذكرك بالشرب بانتظام.',
            },
          ],
        },
      },
      {
        versionNumber: 2,
        versionLabel: 'Version 2',
        estimatedMinutes: 18,
        source: 'builtin',
        payload: {
          kind: 'lesen-2',
          instructionDe:
            'Lesen Sie den folgenden Text über gesunden Schlaf und wählen Sie jeweils die richtige Antwort (a, b oder c).',
          instructionAr:
            'اقرأ النص التالي حول النوم الصحي واختر الإجابة الصحيحة (a أو b أو c) لكل سؤال.',
          articleTitle: 'Gut geschlafen? Warum regelmäßige Abendroutinen so wichtig sind',
          articleSubtitle: 'Kleine Gewohnheiten helfen Körper und Kopf zur Ruhe zu kommen',
          articleParagraphs: [
            'Viele Menschen schlafen unter der Woche zu wenig und hoffen, das Defizit am Wochenende auszugleichen. Schlafforscher betonen jedoch, dass ein stark schwankender Rhythmus den Körper eher durcheinanderbringt. Wer jeden Tag zu einer ähnlichen Uhrzeit aufsteht, fühlt sich langfristig deutlich fitter und wacher.',
            'Ein häufiger Grund für unruhige Nächte ist die Nutzung von Smartphones direkt im Bett. Das helle Licht der Bildschirme signalisiert dem Gehirn, dass es noch Tag sei, und verzögert die Ausschüttung des Schlafhormons Melatonin. Experten raten daher, Handy und Tablet mindestens dreißig Minuten vor dem Schlafen wegzulegen.',
            'Auch das Klima im Schlafzimmer spielt eine wichtige Rolle. Ein kühler, abgedunkelter Raum mit etwa 17 bis 18 Grad Celsius bietet die besten Bedingungen. Wer vor dem Schlafengehen kurz das Fenster öffnet, sorgt zusätzlich für frische Luft. Ein ruhiges Buch oder ein warmer Kräutertee helfen dabei, den stressigen Tag entspannt abzuschließen.',
          ],
          questions: [
            {
              id: 'b1-ges-v2-6',
              number: 6,
              question: 'Was sagen Schlafforscher über das Ausschlafen am Wochenende?',
              options: {
                a: 'Ein stark wechselnder Schlafrhythmus bringt den Körper eher aus dem Gleichgewicht.',
                b: 'Man sollte am Wochenende immer bis 13 Uhr schlafen.',
                c: 'Unter der Woche reichen vier Stunden Schlaf völlig aus.',
              },
              correctKey: 'a',
              explanationDe:
                'Im ersten Absatz heißt es, dass ein stark schwankender Rhythmus den Körper durcheinanderbringt.',
              explanationAr:
                'يشير الباحثون إلى أن التغير الكبير في أوقات النوم يربك الساعة البيولوجية للجسم.',
            },
            {
              id: 'b1-ges-v2-7',
              number: 7,
              question: 'Warum stören Smartphones im Bett das Einschlafen?',
              options: {
                a: 'Weil sie zu viel Wärme im Raum erzeugen.',
                b: 'Weil das helle Bildschirmlicht die Bildung des Schlafhormons verzögert.',
                c: 'Weil der Wecker sonst nicht funktioniert.',
              },
              correctKey: 'b',
              explanationDe:
                'Das helle Licht signalisiert dem Gehirn Tageslicht und verzögert die Ausschüttung von Melatonin.',
              explanationAr:
                'الضوء الساطع للشاشة يوهم الدماغ بأنه ما زال نهاراً ويؤخر إفراز هرمون النوم الميلاتونين.',
            },
            {
              id: 'b1-ges-v2-8',
              number: 8,
              question: 'Wann sollte man Handy und Tablet laut Experten spätestens weglegen?',
              options: {
                a: 'Fünf Minuten nach dem Aufstehen.',
                b: 'Mindestens eine halbe Stunde vor dem Schlafengehen.',
                c: 'Schon direkt nach dem Mittagessen.',
              },
              correctKey: 'b',
              explanationDe:
                'Im zweiten Absatz steht: „mindestens dreißig Minuten vor dem Schlafen“.',
              explanationAr:
                'ينصح الخبراء بترك الهاتف والتابلت قبل النوم بثلاثين دقيقة على الأقل.',
            },
            {
              id: 'b1-ges-v2-9',
              number: 9,
              question: 'Welche Temperatur wird im Text für das Schlafzimmer empfohlen?',
              options: {
                a: 'Etwa 17 bis 18 Grad Celsius.',
                b: 'Mindestens 25 Grad Celsius.',
                c: 'Unter 10 Grad Celsius.',
              },
              correctKey: 'a',
              explanationDe:
                'Im dritten Absatz werden 17 bis 18 Grad als optimale Temperatur genannt.',
              explanationAr:
                'درجة الحرارة المثالية المذكورة لغرفة النوم هي 17 إلى 18 درجة مئوية.',
            },
            {
              id: 'b1-ges-v2-10',
              number: 10,
              question: 'Was hilft abends beim Entspannen vor dem Einschlafen?',
              options: {
                a: 'Ein intensiver Krimi auf dem Smartphone.',
                b: 'Zwei Tassen starker Kaffee.',
                c: 'Frische Luft, ein ruhiges Buch oder ein warmer Kräutertee.',
              },
              correctKey: 'c',
              explanationDe:
                'Der letzte Satz empfiehlt kurzes Lüften, ein ruhiges Buch oder Kräutertee.',
              explanationAr:
                'تهوية الغرفة وقراءة كتاب هادئ أو شرب شاي الأعشاب الدافئ يساعد على الاسترخاء.',
            },
          ],
        },
      },
    ],
  },
  {
    id: 'b1-l3-freizeit-kurse',
    level: 'B1',
    part: 'lesen-3',
    titleDe: 'Tanzkurs & Freizeit',
    titleAr: 'دورة الرقص وأوقات الفراغ',
    subtitleDe: 'Freizeitangebote, Vereine & Kurse im Alltag (B1)',
    tags: ['Tanzkurs', 'Freizeit', 'Hobby', 'دورة الرقص', 'الهوايات'],
    versions: [
      {
        versionNumber: 1,
        versionLabel: 'Version 1',
        estimatedMinutes: 15,
        source: 'builtin',
        payload: {
          kind: 'lesen-3',
          instructionDe:
            'Lesen Sie die zehn Situationen (11–20) und die zwölf Anzeigen (a–l). Welche Anzeige passt zu welcher Situation? Wenn keine Anzeige passt, wählen Sie X.',
          instructionAr:
            'اقرأ المواقف العشرة (11–20) والإعلانات الاثني عشر (a–l)، واختر الإعلان المناسب لكل موقف أو X إذا لم يوجد.',
          ads: [
            {
              key: 'a',
              title: 'Tanzstudio Aktiv – Anfänger-Tanzkurs am Abend',
              text: 'Walzer, Discofox und Cha-Cha-Cha für Paare ohne Vorkenntnisse. 8 Abende immer dienstags von 19:30 bis 21:00 Uhr. 95 € pro Person.',
            },
            {
              key: 'b',
              title: 'Stadtbibliothek – Sprachcafé Deutsch',
              text: 'Jeden Donnerstag von 17 bis 18:30 Uhr treffen sich Menschen aus aller Welt zum freien Deutschsprechen bei Tee und Gebäck. Kostenlos und ohne Anmeldung!',
            },
            {
              key: 'c',
              title: 'Kochschule Genuss – Vegetarische Weltküche',
              text: 'Lernen Sie an einem Samstagabend (18–22 Uhr) fünf schnelle Gerichte ohne Fleisch aus dem Mittelmeerraum. Alle Zutaten und Rezepte inklusive, 55 €.',
            },
            {
              key: 'd',
              title: 'Fahrradwerkstatt „Selbsthilfe“',
              text: 'Reifen platt oder Bremse locker? Bei uns reparieren Sie Ihr Rad samstags (10–14 Uhr) mit Profi-Werkzeug selbst – unsere Helfer zeigen Ihnen, wie es geht! Kostenlos (Spende willkommen).',
            },
            {
              key: 'e',
              title: 'Schwimmverein Neptun – Schwimmen für Kinder',
              text: 'Anfängerkurse für Kinder von 5 bis 9 Jahren zur Vorbereitung auf das Seepferdchen-Abzeichen. Mittwochs 15 Uhr im Hallenbad Süd.',
            },
            {
              key: 'f',
              title: 'VHS Fotokurs – Bessere Bilder mit dem Smartphone',
              text: 'Sie brauchen keine teure Kamera! In diesem Wochenendkurs (Sa 10–15 Uhr) lernen Sie Licht, Perspektive und einfache Bildbearbeitung direkt am Handy.',
            },
            {
              key: 'g',
              title: 'Musikschule Klang – Gitarre für Erwachsene',
              text: 'Kleingruppe für Anfänger montags ab 18:30 Uhr. Keine Notenkenntnisse nötig! Leihgitarren sind für 10 € im Monat verfügbar.',
            },
            {
              key: 'h',
              title: 'Wandergruppe „Sonntags-Aktiv“',
              text: 'Jeden zweiten Sonntag unternehmen wir 10–12 km lange Wanderungen in den umliegenden Wäldern. Treffpunkt 9:30 Uhr am Hauptbahnhof. Offen für alle ab 18!',
            },
            {
              key: 'i',
              title: 'Schachclub König – Offener Spieleabend',
              text: 'Ob Anfänger oder erfahrener Spieler: Jeden Freitag ab 18 Uhr spielen wir im Bürgerzentrum Schach. Neue Gäste sind herzlich willkommen.',
            },
            {
              key: 'j',
              title: 'Computerkurs für Senioren (60+)',
              text: 'Sicher im Internet unterwegs: E-Mails schreiben, Bahntickets buchen und Videoanrufe mit der Familie. Vormittags dienstags 10–12 Uhr.',
            },
            {
              key: 'k',
              title: 'Laufgruppe Stadtpark (5 km)',
              text: 'Gemeinsam joggen macht mehr Spaß! Wir laufen jeden Mittwoch um 18 Uhr in gemütlichem Tempo eine 5-km-Runde – ideal für Wiedereinsteiger. Gratis!',
            },
            {
              key: 'l',
              title: 'Kreativ-Werkstatt – Töpfern am Wochenende',
              text: 'Gestalten Sie eigene Tassen und Schalen aus Ton! Zweitägiger Workshop Samstag und Sonntag nachmittags inkl. Material und Brennen.',
            },
          ],
          situations: [
            {
              id: 'b1-frei-v1-11',
              number: 11,
              text: 'Omar und seine Frau möchten abends unter der Woche gemeinsam zum ersten Mal einen klassischen Tanzkurs besuchen.',
              correctAd: 'a',
              explanationDe:
                'Anzeige A bietet einen Anfänger-Tanzkurs für Paare dienstags abends.',
              explanationAr: 'الإعلان A يقدم دورة رقص للمبتدئين للأزواج مساء يوم الثلاثاء.',
            },
            {
              id: 'b1-frei-v1-12',
              number: 12,
              text: 'Fatima möchte ohne Kosten und ohne Anmeldung einfach regelmäßig Deutsch im Gespräch üben.',
              correctAd: 'b',
              explanationDe:
                'Das Sprachcafé in Anzeige B ist kostenlos, ohne Anmeldung und bietet freies Sprechen.',
              explanationAr: 'مقهى اللغة في الإعلان B مجاني ودون تسجيل للتدرب على المحادثة بالألمانية.',
            },
            {
              id: 'b1-frei-v1-13',
              number: 13,
              text: 'Lukas’ Fahrrad hat eine kaputte Bremse; er möchte lernen, es am Samstag günstig selbst zu reparieren.',
              correctAd: 'd',
              explanationDe:
                'In der Selbsthilfe-Werkstatt (Anzeige D) repariert man sein Fahrrad samstags unter Anleitung selbst.',
              explanationAr: 'الورشة التعاونية في الإعلان D تتيح إصلاح الدراجة بنفسك يوم السبت بمساعدة مشرفين.',
            },
            {
              id: 'b1-frei-v1-14',
              number: 14,
              text: 'Frau Klein (67) möchte vormittags lernen, wie sie am Computer sicher Zugfahrkarten bucht.',
              correctAd: 'j',
              explanationDe:
                'Anzeige J ist ein Vormittagskurs ab 60 Jahren, unter anderem für das Buchen von Bahntickets.',
              explanationAr: 'الإعلان J هو دورة حاسوب صباحية لكبار السن تشمل حجز تذاكر القطار عبر الإنترنت.',
            },
            {
              id: 'b1-frei-v1-15',
              number: 15,
              text: 'Tarek besitzt keine teure Kamera, möchte aber am Wochenende lernen, mit seinem Handy schönere Fotos zu machen.',
              correctAd: 'f',
              explanationDe:
                'Anzeige F ist ein Samstagskurs speziell für bessere Smartphone-Fotos.',
              explanationAr: 'الإعلان F يقدم دورة نهاية الأسبوع لالتقاط صور احترافية بالهاتف الذكي.',
            },
            {
              id: 'b1-frei-v1-16',
              number: 16,
              text: 'Sie möchten am Samstagabend lernen, leckere Gerichte ohne Fleisch zu kochen.',
              correctAd: 'c',
              explanationDe:
                'Anzeige C bietet am Samstagabend einen vegetarischen Kochkurs.',
              explanationAr: 'الإعلان C يقدم دورة طبخ نباتي لذيذ مساء يوم السبت.',
            },
            {
              id: 'b1-frei-v1-17',
              number: 17,
              text: 'Yassine möchte abends ein Musikinstrument lernen, hat aber noch kein eigenes Instrument zu Hause.',
              correctAd: 'g',
              explanationDe:
                'Anzeige G bietet einen Gitarrenkurs am Abend inklusive günstiger Leihgitarren.',
              explanationAr: 'الإعلان G يقدم دورة غيتار مسائية مع إمكانية استئجار غيتار بسعر رمزي.',
            },
            {
              id: 'b1-frei-v1-18',
              number: 18,
              text: 'Ihr sechsjähriger Sohn soll am Nachmittag sicher schwimmen lernen.',
              correctAd: 'e',
              explanationDe:
                'Anzeige E bietet Schwimmkurse für Kinder von 5 bis 9 Jahren mittwochnachmittags.',
              explanationAr: 'الإعلان E يقدم دروس سباحة للأطفال من 5 إلى 9 سنوات بعد الظهر.',
            },
            {
              id: 'b1-frei-v1-19',
              number: 19,
              text: 'Sara möchte kostenlos und in lockerem Tempo mit anderen im Park joggen gehen.',
              correctAd: 'k',
              explanationDe:
                'Anzeige K ist eine kostenlose 5-km-Laufgruppe im Stadtpark.',
              explanationAr: 'الإعلان K هو مجموعة جري مجانية في الحديقة بوتيرة مريحة.',
            },
            {
              id: 'b1-frei-v1-20',
              number: 20,
              text: 'Ein junger Mann sucht einen kostenlosen Klavierkurs am Sonntagabend.',
              correctAd: 'x',
              explanationDe:
                'Keine Anzeige bietet einen kostenlosen Klavierkurs am Sonntagabend an → Lösung X.',
              explanationAr: 'لا يوجد أي إعلان لدورة بيانو مجانية مساء الأحد → الإجابة X.',
            },
          ],
        },
      },
      {
        versionNumber: 2,
        versionLabel: 'Version 2',
        estimatedMinutes: 15,
        source: 'builtin',
        payload: {
          kind: 'lesen-3',
          instructionDe:
            'Lesen Sie die zehn Situationen (11–20) und die zwölf Anzeigen (a–l). Welche Anzeige passt zu welcher Situation? Wenn keine Anzeige passt, wählen Sie X.',
          instructionAr:
            'اقرأ المواقف العشرة (11–20) والإعلانات (a–l)، واختر الإعلان الأنسب لكل موقف أو X إذا لم يوجد.',
          ads: [
            {
              key: 'a',
              title: 'Kletterhalle Gipfel – Schnupperklettern',
              text: 'Zwei Stunden sicheres Klettern mit Trainer inkl. Gurt und Leihschuhen. Samstags 14 Uhr, 29 €. Für Einsteiger ab 12 Jahren.',
            },
            {
              key: 'b',
              title: 'Sprachschule Welt – Intensivkurs Englisch B1',
              text: 'Vier Wochen täglich von 9 bis 12:30 Uhr. Ideal für den Beruf oder das Studium.',
            },
            {
              key: 'c',
              title: 'Bürger-Chor „Klangvoll“',
              text: 'Wir singen Pop, Rock und Klassiker! Proben jeden Dienstag ab 19 Uhr. Kein Vorsingen nötig, Teilnahme kostenlos.',
            },
            {
              key: 'd',
              title: 'Nähcafé „Faden & Stoff“',
              text: 'Nähmaschinen stundenweise mieten oder eigene Kleidung reparieren und ändern. Mittwochs bis samstags geöffnet.',
            },
            {
              key: 'e',
              title: 'Tennisclub Grün-Weiß – Feierabend-Training',
              text: 'Gruppentraining für erwachsene Anfänger donnerstags 18 Uhr. Schläger können kostenlos ausgeliehen werden.',
            },
            {
              key: 'f',
              title: 'Erste-Hilfe-Kurs für den Führerschein',
              text: 'Offiziell anerkannter Tageskurs (9 Unterrichtseinheiten) jeden Samstag im Rotkreuz-Haus. Teilnahmebescheinigung direkt im Anschluss.',
            },
            {
              key: 'g',
              title: 'Kino-Club „Filmfreunde“',
              text: 'Jeden ersten Montag im Monat zeigen wir internationale Filme in Originalsprache mit deutschen Untertiteln und diskutieren danach im Foyer.',
            },
            {
              key: 'h',
              title: 'Gemeinschaftsgarten „Grüne Oase“',
              text: 'Kein eigener Balkon? Pflegen Sie gemeinsam mit Nachbarn Gemüsebeete mitten im Viertel! Gartengeräte sind vorhanden.',
            },
            {
              key: 'i',
              title: 'Malkurs Aquarell für Einsteiger',
              text: 'In sechs Terminen (freitags 17–19 Uhr) lernen Sie Landschaften und Blumen mit Wasserfarben zu malen.',
            },
            {
              key: 'j',
              title: 'Tischtennis-Treff im Jugendhaus',
              text: 'Offenes Spielen für Jugendliche von 12 bis 17 Jahren täglich nach der Schule (14–18 Uhr). Eintritt frei!',
            },
            {
              key: 'k',
              title: 'Buchhandlung Seitenweise – Autorenlesung',
              text: 'Am Freitag um 19:30 Uhr liest die Journalistin Mara Vogt aus ihrem neuen Reisebuch über Marokko. Eintritt 8 €.',
            },
            {
              key: 'l',
              title: 'Rückenfit im Vereinsheim',
              text: 'Sanfte Gymnastik zur Stärkung der Rückenmuskulatur. Immer montags 18 Uhr, von den Krankenkassen anerkannt.',
            },
          ],
          situations: [
            {
              id: 'b1-frei-v2-11',
              number: 11,
              text: 'Bilal macht gerade seinen Führerschein und braucht am Samstag eine offizielle Bescheinigung über einen Erste-Hilfe-Kurs.',
              correctAd: 'f',
              explanationDe: 'Anzeige F bietet samstags den anerkannten Erste-Hilfe-Kurs mit direkter Bescheinigung.',
              explanationAr: 'الإعلان F يقدم دورة الإسعافات الأولية المعتمدة لرخصة السياقة يوم السبت مع الشهادة.',
            },
            {
              id: 'b1-frei-v2-12',
              number: 12,
              text: 'Amira singt sehr gerne und sucht einen kostenlosen Chor ohne Aufnahmeprüfung.',
              correctAd: 'c',
              explanationDe: 'Der Bürger-Chor in Anzeige C ist kostenlos und verlangt kein Vorsingen.',
              explanationAr: 'الجوقة في الإعلان C مجانية ولا تتطلب اختبار صوت مسبق.',
            },
            {
              id: 'b1-frei-v2-13',
              number: 13,
              text: 'Max möchte eine zu lange Hose kürzen, besitzt aber zu Hause keine Nähmaschine.',
              correctAd: 'd',
              explanationDe: 'Im Nähcafé (Anzeige D) kann man Nähmaschinen stundenweise nutzen und Kleidung ändern.',
              explanationAr: 'في مقهى الخياطة (الإعلان D) يمكن استئجار آلات الخياطة بالساعة وتعديل الملابس.',
            },
            {
              id: 'b1-frei-v2-14',
              number: 14,
              text: 'Sie möchten gemeinsam mit anderen im Stadtviertel eigenes Gemüse anbauen, haben aber keinen Garten.',
              correctAd: 'h',
              explanationDe: 'Der Gemeinschaftsgarten (Anzeige H) bietet gemeinsame Gemüsebeete im Viertel.',
              explanationAr: 'الحديقة الجماعية في الإعلان H تتيح زراعة الخضر مع الجيران وسط الحي.',
            },
            {
              id: 'b1-frei-v2-15',
              number: 15,
              text: 'Nora möchte das Klettern ausprobieren und braucht für den Anfang die komplette Ausrüstung leihweise.',
              correctAd: 'a',
              explanationDe: 'Anzeige A bietet Schnupperklettern mit Trainer, Gurt und Leihschuhen.',
              explanationAr: 'الإعلان A يقدم حصة تجريبية لتسلق الجدران مع مدرب ومعدات وأحذية للإعارة.',
            },
            {
              id: 'b1-frei-v2-16',
              number: 16,
              text: 'Hicham mag fremdsprachige Filme mit deutschen Untertiteln und spricht danach gerne mit anderen darüber.',
              correctAd: 'g',
              explanationDe: 'Anzeige G zeigt internationale Filme mit deutschen Untertiteln inklusive anschließender Diskussion.',
              explanationAr: 'الإعلان G يعرض أفلاماً دولية مع ترجمة ألمانية تليها مناقشة في القاعة.',
            },
            {
              id: 'b1-frei-v2-17',
              number: 17,
              text: 'Herr Baumann hat oft Rückenschmerzen und sucht montags abends eine Gymnastikgruppe.',
              correctAd: 'l',
              explanationDe: 'Anzeige L bietet montags um 18 Uhr Rückenfit-Gymnastik.',
              explanationAr: 'الإعلان L يقدم تمارين تقوية الظهر مساء كل يوم إثنين.',
            },
            {
              id: 'b1-frei-v2-18',
              number: 18,
              text: 'Ihr 14-jähriger Bruder möchte nach der Schule kostenlos mit Gleichaltrigen Tischtennis spielen.',
              correctAd: 'j',
              explanationDe: 'Anzeige J bietet kostenloses Tischtennis für 12- bis 17-Jährige nachmittags nach der Schule.',
              explanationAr: 'الإعلان J يتيح لعب كرة الطاولة مجاناً لليافعين بعد المدرسة.',
            },
            {
              id: 'b1-frei-v2-19',
              number: 19,
              text: 'Elena möchte am Freitagabend eine Buchlesung über Marokko besuchen.',
              correctAd: 'k',
              explanationDe: 'Anzeige K kündigt am Freitag um 19:30 Uhr eine Autorenlesung über Marokko an.',
              explanationAr: 'الإعلان K يعلن عن أمسية قراءة لكتاب سفر حول المغرب مساء الجمعة.',
            },
            {
              id: 'b1-frei-v2-20',
              number: 20,
              text: 'Paul sucht einen Online-Kurs für Spanisch am Wochenende.',
              correctAd: 'x',
              explanationDe: 'Es gibt keinen Spanisch-Onlinekurs in den Anzeigen (B ist Englisch am Vormittag) → Lösung X.',
              explanationAr: 'لا يوجد أي إعلان لدورة لغة إسبانية عبر الإنترنت → الإجابة X.',
            },
          ],
        },
      },
    ],
  },
  {
    id: 'b1-sb1-arbeitswelt',
    level: 'B1',
    part: 'sprachbausteine-1',
    titleDe: 'Arbeitswelt & Beruf',
    titleAr: 'عالم الشغل',
    subtitleDe: 'Erste Woche in der Ausbildung & Briefe im Berufsalltag (B1)',
    tags: ['Arbeit', 'Beruf', 'Ausbildung', 'عالم الشغل', 'التكوين المهني'],
    versions: [
      {
        versionNumber: 1,
        versionLabel: 'Version 1',
        estimatedMinutes: 10,
        source: 'builtin',
        payload: {
          kind: 'sprachbausteine-1',
          instructionDe:
            'Lesen Sie die folgende E-Mail und entscheiden Sie, welches Wort (a, b oder c) in die Lücken [21]–[30] passt.',
          instructionAr:
            'اقرأ البريد الإلكتروني التالي واختر الكلمة الصحيحة (a أو b أو c) لكل فراغ من 21 إلى 30.',
          textTitle: 'Meine erste Woche in der Pflegeausbildung',
          textWithGaps:
            'Liebe Nadia,\n\nwie geht es dir? Endlich komme ich dazu, dir [21] meiner neuen Ausbildung in Köln zu schreiben! Am Montag war mein erster Tag im Krankenhaus, und ich war morgens wirklich sehr aufgeregt.\n\nZum Glück sind alle auf meiner Station sehr freundlich. Eine erfahrene Krankenschwester hat mir alles genau gezeigt, [22] ich mich schnell zurechtgefunden habe. Am Anfang musste ich viele neue Fachwörter lernen, [23] nach drei Tagen ging es schon viel besser. Besonders schön finde ich, [24] die Patientinnen und Patienten sich immer über ein freundliches Lächeln freuen.\n\nZweimal pro Woche besuche ich die Berufsschule. Der Unterricht beginnt [25] 8 Uhr und dauert bis zum frühen Nachmittag. In meiner Klasse sind Auszubildende aus vielen verschiedenen Ländern, und wir helfen [26] gegenseitig beim Lernen.\n\nAm Wochenende habe ich frei. Wenn das Wetter gut ist, möchte ich [27] den Rhein spazieren gehen und mir den Kölner Dom ansehen. Hast du vielleicht nächsten Monat Lust, mich einmal [28] besuchen? Du kannst gerne [29] mir in meinem neuen Zimmer übernachten!\n\nIch freue mich schon sehr [30] deine Antwort.\n\nLiebe Grüße\nImane',
          items: [
            {
              id: 'b1-arb-v1-21',
              number: 21,
              options: { a: 'von', b: 'mit', c: 'auf' },
              correctKey: 'a',
              explanationDe: '„von etwas schreiben / erzählen“ + Dativ („von meiner neuen Ausbildung“).',
              explanationAr: 'الفعل schreiben von + Dativ يعني «الكتابة عن تدريبي الجديد».',
            },
            {
              id: 'b1-arb-v1-22',
              number: 22,
              options: { a: 'sodass', b: 'trotzdem', c: 'ob' },
              correctKey: 'a',
              explanationDe: 'Folgesatz mit Verb am Ende: „sodass ich mich schnell zurechtgefunden habe“.',
              explanationAr: 'الأداة sodass تربط النتيجة (بحيث تأقلمت بسرعة).',
            },
            {
              id: 'b1-arb-v1-23',
              number: 23,
              options: { a: 'weil', b: 'aber', c: 'denn' },
              correctKey: 'b',
              explanationDe: 'Gegensatz zwischen Hauptsätzen (Position 0): „aber nach drei Tagen ging es besser“.',
              explanationAr: 'للتعبير عن الاستدراك نستخدم aber (ولكن بعد ثلاثة أيام تحسن الوضع).',
            },
            {
              id: 'b1-arb-v1-24',
              number: 24,
              options: { a: 'dass', b: 'wenn', c: 'ob' },
              correctKey: 'a',
              explanationDe: 'Nach „Besonders schön finde ich,“ folgt ein dass-Satz.',
              explanationAr: 'بعد «أجد من الجميل جداً» نستخدم أداة الربط dass.',
            },
            {
              id: 'b1-arb-v1-25',
              number: 25,
              options: { a: 'am', b: 'um', c: 'im' },
              correctKey: 'b',
              explanationDe: 'Bei Uhrzeiten steht immer „um“ („um 8 Uhr“).',
              explanationAr: 'مع الساعات نستخدم دائماً حرف الجر um.',
            },
            {
              id: 'b1-arb-v1-26',
              number: 26,
              options: { a: 'uns', b: 'euch', c: 'sich' },
              correctKey: 'a',
              explanationDe: 'Subjekt ist „wir“ → reziprokes Pronomen „uns“ („wir helfen uns gegenseitig“).',
              explanationAr: 'الفاعل هو wir (نحن) لذا الضمير المتبادل هو uns (نساعد بعضنا البعض).',
            },
            {
              id: 'b1-arb-v1-27',
              number: 27,
              options: { a: 'am', b: 'an', c: 'im' },
              correctKey: 'b',
              explanationDe: 'Richtungsangabe „an + Akkusativ“ („an den Rhein spazieren gehen“).',
              explanationAr: 'للدلالة على الاتجاه نحو النهر نستخدم an + Akkusativ (an den Rhein).',
            },
            {
              id: 'b1-arb-v1-28',
              number: 28,
              options: { a: 'zu', b: 'für', c: 'um' },
              correctKey: 'a',
              explanationDe: 'Infinitivsatz nach „Lust haben“: „mich einmal zu besuchen“.',
              explanationAr: 'بعد العبارة Lust haben نستخدم المصدر مع zu (zu besuchen).',
            },
            {
              id: 'b1-arb-v1-29',
              number: 29,
              options: { a: 'zu', b: 'bei', c: 'nach' },
              correctKey: 'b',
              explanationDe: 'Ort bei Personen (Wo?): „bei mir übernachten“.',
              explanationAr: 'للمبيت عند شخص نستخدم حرف الجر bei + Dativ (bei mir).',
            },
            {
              id: 'b1-arb-v1-30',
              number: 30,
              options: { a: 'auf', b: 'über', c: 'an' },
              correctKey: 'a',
              explanationDe: 'Vorfreude auf etwas Zukünftiges: „sich freuen auf + Akkusativ“.',
              explanationAr: 'للتعبير عن التطلع لرد مستقبلي نستخدم sich freuen auf.',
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
            'Lesen Sie den folgenden Brief und wählen Sie für jede Lücke [21]–[30] die richtige Lösung (a, b oder c).',
          instructionAr:
            'اقرأ الرسالة التالية واختر الإجابة الصحيحة (a أو b أو c) لكل فراغ من 21 إلى 30.',
          textTitle: 'Einladung zum Vorstellungsgespräch – Rückmeldung',
          textWithGaps:
            'Sehr geehrter Herr Richter,\n\nvielen Dank [21] Ihre freundliche E-Mail und die Einladung zum Vorstellungsgespräch in Ihrem Betrieb. Ich habe mich sehr [22] gefreut, dass meine Bewerbung Ihr Interesse geweckt hat.\n\nDen vorgeschlagenen Termin am kommenden Donnerstag [23] 10:30 Uhr nehme ich sehr gerne wahr. Da ich mit dem Zug aus Bonn anreise, möchte ich sicherheitshalber [24], wie ich vom Hauptbahnhof am besten zu Ihrem Firmengelände komme. Gibt es eine direkte Busverbindung, [25] sollte ich lieber die Straßenbahn nehmen?\n\nAußerdem wollte ich fragen, [26] ich neben meinen Zeugnissen noch weitere Unterlagen mitbringen soll. Meinen Lebenslauf und mein B1-Zertifikat habe ich selbstverständlich bereits [27] Original dabei.\n\nFalls sich vorab noch Fragen ergeben, bin ich telefonisch jederzeit für Sie [28]. Ich bedanke mich nochmals [29] Ihr Vertrauen und freue mich darauf, Sie am Donnerstag persönlich [30].\n\nMit freundlichen Grüßen\nYoussef Amrani',
          items: [
            {
              id: 'b1-arb-v2-21',
              number: 21,
              options: { a: 'für', b: 'an', c: 'mit' },
              correctKey: 'a',
              explanationDe: 'Feste Wendung: „vielen Dank für + Akkusativ“.',
              explanationAr: 'نستخدم دائماً vielen Dank für.',
            },
            {
              id: 'b1-arb-v2-22',
              number: 22,
              options: { a: 'darauf', b: 'darüber', c: 'damit' },
              correctKey: 'b',
              explanationDe: 'Freude über etwas bereits Geschehenes (Einladung): „sich freuen über“ → „darüber“.',
              explanationAr: 'للفرح بشيء حدث بالفعل نستخدم sich freuen über ← darüber.',
            },
            {
              id: 'b1-arb-v2-23',
              number: 23,
              options: { a: 'am', b: 'um', c: 'im' },
              correctKey: 'b',
              explanationDe: 'Uhrzeit → „um 10:30 Uhr“.',
              explanationAr: 'قبل الساعة نستخدم حرف الجر um.',
            },
            {
              id: 'b1-arb-v2-24',
              number: 24,
              options: { a: 'fragen', b: 'fragt', c: 'gefragt' },
              correctKey: 'a',
              explanationDe: 'Nach dem Modalverb „möchte“ steht der Infinitiv am Satzende („fragen“).',
              explanationAr: 'بعد الفعل المساعد möchte يأتي الفعل في صيغة المصدر fragen.',
            },
            {
              id: 'b1-arb-v2-25',
              number: 25,
              options: { a: 'oder', b: 'aber', c: 'weil' },
              correctKey: 'a',
              explanationDe: 'Alternative zwischen Bus und Straßenbahn → „oder“.',
              explanationAr: 'للتخيير بين الحافلة والترام نستخدم oder (أو).',
            },
            {
              id: 'b1-arb-v2-26',
              number: 26,
              options: { a: 'dass', b: 'ob', c: 'wann' },
              correctKey: 'b',
              explanationDe: 'Indirekte Ja/Nein-Frage → „ob“.',
              explanationAr: 'في السؤال غير المباشر بصيغة «هل» نستخدم ob.',
            },
            {
              id: 'b1-arb-v2-27',
              number: 27,
              options: { a: 'im', b: 'am', c: 'zum' },
              correctKey: 'a',
              explanationDe: 'Feste Wendung: „im Original“ (= Originaldokumente).',
              explanationAr: 'التعبير الصحيح هو im Original (النسخ الأصلية).',
            },
            {
              id: 'b1-arb-v2-28',
              number: 28,
              options: { a: 'erreichbar', b: 'erreichen', c: 'erreicht' },
              correctKey: 'a',
              explanationDe: 'Adjektiv nach „sein“: „telefonisch jederzeit erreichbar sein“.',
              explanationAr: 'الصفة المناسبة مع الفعل sein هي erreichbar (متاح للتواصل هاتفياً).',
            },
            {
              id: 'b1-arb-v2-29',
              number: 29,
              options: { a: 'über', b: 'für', c: 'bei' },
              correctKey: 'b',
              explanationDe: '„sich bedanken für + Akkusativ“.',
              explanationAr: 'الفعل sich bedanken يأخذ حرف الجر für.',
            },
            {
              id: 'b1-arb-v2-30',
              number: 30,
              options: { a: 'kennenzulernen', b: 'kennenlernen', c: 'kennengelernt' },
              correctKey: 'a',
              explanationDe: 'Trennbares Verb im Infinitiv mit „zu“: „kennenzulernen“.',
              explanationAr: 'الفعل المنفصل kennenlernen عند دخول zu يصبح kennenzulernen.',
            },
          ],
        },
      },
    ],
  },
  {
    id: 'b1-sb2-reisen-schlafzug',
    level: 'B1',
    part: 'sprachbausteine-2',
    titleDe: 'Schlafzug & Reisen',
    titleAr: 'قطار النوم والسفر',
    subtitleDe: 'Zugbuchung, Reiseplanung & Hotelanfrage (B1)',
    tags: ['Schlafzug', 'Reisen', 'Zug', 'قطار النوم', 'السفر'],
    versions: [
      {
        versionNumber: 1,
        versionLabel: 'Version 1',
        estimatedMinutes: 10,
        source: 'builtin',
        payload: {
          kind: 'sprachbausteine-2',
          instructionDe:
            'Lesen Sie die folgende E-Mail und wählen Sie aus dem Wortkasten (a–o) das passende Wort für jede Lücke [31]–[40]. Jedes Wort kann nur einmal verwendet werden.',
          instructionAr:
            'اقرأ البريد الإلكتروني التالي واختر الكلمة المناسبة من الصندوق (a–o) لكل فراغ من 31 إلى 40.',
          textTitle: 'Anfrage zu einer Gruppenfahrt im Schlafzug nach Wien',
          textWithGaps:
            'Sehr geehrtes Reisebüro-Team,\n\nim kommenden Oktober planen meine Freunde und ich einen gemeinsamen Ausflug nach Wien. Da wir umweltfreundlich reisen möchten, interessieren wir uns [31] eine Fahrt im direkten Schlafzug ab Frankfurt.\n\nInsgesamt sind wir sechs Erwachsene und würden gerne ein gemeinsames Abteil [32]. Auf Ihrer Webseite habe ich gesehen, dass bei frühzeitiger Buchung besondere [33] für Gruppen angeboten werden. Könnten Sie uns bitte ein unverbindliches [34] für die Hin- und Rückfahrt schicken?\n\nWir möchten am Freitagabend [35] und am Sonntagnachmittag wieder zurückfahren. Außerdem wäre es für uns wichtig zu wissen, ob das Frühstück am Morgen bereits im [36] enthalten ist oder separat bezahlt werden muss.\n\nEin Mitglied unserer Gruppe hat ein schweres Fahrrad dabei; [37] es möglich, dieses ebenfalls im Zug mitzunehmen? Falls eine Reservierung für das Gepäck nötig ist, teilen Sie uns dies bitte rechtzeitig [38].\n\nVielen Dank im [39] für Ihre Mühe. Wir freuen uns auf Ihre baldige [40]!\n\nMit freundlichen Grüßen\nRami Haddad',
          wordBank: [
            { key: 'a', word: 'abreisen' },
            { key: 'b', word: 'Angebot' },
            { key: 'c', word: 'für' },
            { key: 'd', word: 'ist' },
            { key: 'e', word: 'mit' },
            { key: 'f', word: 'Preis' },
            { key: 'g', word: 'Rabatte' },
            { key: 'h', word: 'reservieren' },
            { key: 'i', word: 'Rückmeldung' },
            { key: 'j', word: 'Voraus' },
            { key: 'k', word: 'ankommen' },
            { key: 'l', word: 'gegen' },
            { key: 'm', word: 'Rechnung' },
            { key: 'n', word: 'sind' },
            { key: 'o', word: 'auf' },
          ],
          items: [
            {
              id: 'b1-zug-v1-31',
              number: 31,
              correctKey: 'c',
              explanationDe: '„sich interessieren für + Akkusativ“.',
              explanationAr: 'الفعل sich interessieren يأخذ دائماً حرف الجر für.',
            },
            {
              id: 'b1-zug-v1-32',
              number: 32,
              correctKey: 'h',
              explanationDe: '„ein gemeinsames Abteil reservieren“ (Infinitiv nach „würden gerne“).',
              explanationAr: 'الفعل reservieren يعني «حجز مقصورة مشتركة».',
            },
            {
              id: 'b1-zug-v1-33',
              number: 33,
              correctKey: 'g',
              explanationDe: 'Subjekt Plural („angeboten werden“): „besondere Rabatte“.',
              explanationAr: 'كلمة Rabatte (تخفيضات خاصة) جمع يناسب الفعل werden.',
            },
            {
              id: 'b1-zug-v1-34',
              number: 34,
              correctKey: 'b',
              explanationDe: 'Feste Wendung: „ein unverbindliches Angebot schicken“.',
              explanationAr: 'التعبير الصحيح هو ein unverbindliches Angebot (عرض سعر غير ملزم).',
            },
            {
              id: 'b1-zug-v1-35',
              number: 35,
              correctKey: 'a',
              explanationDe: 'Gegensatz zu „zurückfahren“: „am Freitagabend abreisen“.',
              explanationAr: 'الفعل abreisen يعني «المغادرة / الانطلاق مساء الجمعة».',
            },
            {
              id: 'b1-zug-v1-36',
              number: 36,
              correctKey: 'f',
              explanationDe: 'Feste Wendung: „im Preis enthalten sein“.',
              explanationAr: 'التعبير الثابت im Preis enthalten يعني «مشمول في السعر».',
            },
            {
              id: 'b1-zug-v1-37',
              number: 37,
              correctKey: 'd',
              explanationDe: 'Fragesatz im Singular: „ist es möglich, ...?“',
              explanationAr: 'بداية السؤال بصيغة المفرد: ist es möglich (هل من الممكن).',
            },
            {
              id: 'b1-zug-v1-38',
              number: 38,
              correctKey: 'e',
              explanationDe: 'Trennbares Verb „mitteilen“ → „teilen Sie uns dies bitte rechtzeitig mit“.',
              explanationAr: 'الفعل المنفصل mitteilen (إبلاغ) ينتهي بالجزء mit في آخر الجملة.',
            },
            {
              id: 'b1-zug-v1-39',
              number: 39,
              correctKey: 'j',
              explanationDe: 'Feste Grußformel: „Vielen Dank im Voraus“.',
              explanationAr: 'التعبير الثابت Vielen Dank im Voraus يعني «شكراً جزيلاً مسبقاً».',
            },
            {
              id: 'b1-zug-v1-40',
              number: 40,
              correctKey: 'i',
              explanationDe: 'Nach „baldige“ (feminin) passt „Rückmeldung“ (= Antwort).',
              explanationAr: 'كلمة Rückmeldung تعني «الرد القريب».',
            },
          ],
        },
      },
    ],
  },
  {
    id: 'b1-hs-umwelt-alltag',
    level: 'B1',
    part: 'hoeren-schreiben',
    titleDe: 'Umwelt & Klima im Alltag',
    titleAr: 'البيئة والمناخ في الحياة اليومية',
    subtitleDe: 'Hörtext über Mülltrennung & B1-E-Mail mit Musterlösung',
    tags: ['Umwelt', 'Klima', 'Alltag', 'Hören', 'Schreiben', 'البيئة'],
    versions: [
      {
        versionNumber: 1,
        versionLabel: 'Version 1',
        estimatedMinutes: 25,
        source: 'builtin',
        payload: {
          kind: 'hoeren-schreiben',
          instructionDe:
            'Hören Sie das Gespräch über Umweltschutz im Alltag und kreuzen Sie an, ob die Aussagen (1–5) richtig oder falsch sind. Üben Sie danach die B1-E-Mail.',
          instructionAr:
            'استمع إلى الحوار حول حماية البيئة في الحياة اليومية وحدد صحة الجمل (1–5)، ثم تدرب على كتابة إيميل B1.',
          listeningTitle: 'Alltagsgespräch: Mit dem Fahrrad zur Arbeit & Mülltrennung',
          listeningContextDe:
            'Sie hören ein Gespräch zwischen den Kollegen Samira und Tobias in der Kaffeeküche.',
          listeningContextAr:
            'تستمع إلى حوار بين الزميلين سميرة وتوبياس في مطبخ الشركة.',
          listeningTranscript: [
            {
              speaker: 'Samira',
              text: 'Hallo Tobias! Du siehst heute so sportlich aus – bist du etwa mit dem Fahrrad zur Arbeit gekommen?',
            },
            {
              speaker: 'Tobias',
              text: 'Ja genau! Seit drei Wochen lasse ich mein Auto von Montag bis Donnerstag stehen. Die Strecke ist nur sechs Kilometer lang, und morgens brauche ich mit dem Rad tatsächlich weniger Zeit als im Stau.',
            },
            {
              speaker: 'Samira',
              text: 'Das klingt toll! Und was machst du, wenn es stark regnet?',
            },
            {
              speaker: 'Tobias',
              text: 'Bei leichtem Regen ziehe ich einfach meine Regenjacke an. Nur wenn es wirklich stürmt oder schneit, nehme ich die Straßenbahn. Außerdem spart man pro Monat eine Menge Geld für Benzin.',
            },
            {
              speaker: 'Samira',
              text: 'Unsere Firma plant übrigens ab nächstem Monat, eine neue Fahrradgarage mit Ladestationen im Hof zu bauen. Und in der Küche sollen getrennte Mülleimer für Bioabfall und Papier stehen.',
            },
            {
              speaker: 'Tobias',
              text: 'Super Idee! Dann muss ich mein Rad endlich nicht mehr draußen an der Straße anschließen.',
            },
          ],
          listeningItems: [
            {
              id: 'b1-umw-v1-1',
              number: 1,
              statement: 'Tobias fährt seit drei Wochen von Montag bis Donnerstag mit dem Fahrrad zur Arbeit.',
              isTrue: true,
              explanationDe: 'Richtig: Er sagt ausdrücklich, dass er das Auto von Montag bis Donnerstag stehen lässt.',
              explanationAr: 'صحيح: يترك سيارته من الإثنين إلى الخميس ويذهب بالدراجة منذ ثلاثة أسابيع.',
            },
            {
              id: 'b1-umw-v1-2',
              number: 2,
              statement: 'Mit dem Fahrrad braucht Tobias morgens deutlich länger als mit dem Auto.',
              isTrue: false,
              explanationDe: 'Falsch: Er sagt, dass er mit dem Rad weniger Zeit braucht als im Stau.',
              explanationAr: 'خطأ: يستغرق بالدراجة وقتاً أقل مما يستغرقه في ازدحام السيارات.',
            },
            {
              id: 'b1-umw-v1-3',
              number: 3,
              statement: 'Schon bei leichtem Regen nimmt Tobias immer die Straßenbahn.',
              isTrue: false,
              explanationDe: 'Falsch: Bei leichtem Regen zieht er eine Regenjacke an; die Bahn nimmt er nur bei Sturm oder Schnee.',
              explanationAr: 'خطأ: في المطر الخفيف يرتدي معطف المطر، ولا يأخذ الترام إلا عند العاصفة أو الثلج.',
            },
            {
              id: 'b1-umw-v1-4',
              number: 4,
              statement: 'Das Unternehmen möchte im Hof eine neue Fahrradgarage bauen.',
              isTrue: true,
              explanationDe: 'Richtig: Samira berichtet von der geplanten Fahrradgarage mit Ladestationen.',
              explanationAr: 'صحيح: تخطط الشركة لبناء مرآب جديد للدراجات مع محطات شحن في الفناء.',
            },
            {
              id: 'b1-umw-v1-5',
              number: 5,
              statement: 'Bisher konnte Tobias sein Fahrrad in einer geschlossenen Tiefgarage abstellen.',
              isTrue: false,
              explanationDe: 'Falsch: Er musste es bisher draußen an der Straße anschließen.',
              explanationAr: 'خطأ: كان يضطر سابقاً لربط دراجته في الخارج بالشارع.',
            },
          ],
          writingTask: {
            titleDe: 'E-Mail an eine Freundin: Umwelttag im Stadtteil (telc B1)',
            titleAr: 'إيميل إلى صديقة حول يوم البيئة في الحي (مستوى B1)',
            situationDe:
              'Am letzten Samstag haben Sie bei einer Aufräum- und Pflanzaktion in Ihrem Stadtteil mitgeholfen. Schreiben Sie Ihrer Freundin Lisa eine E-Mail.',
            promptPointsDe: [
              'Beschreiben Sie, was Sie am Samstag gemacht haben und wer dabei war.',
              'Begründen Sie, warum Ihnen solche Aktionen wichtig sind.',
              'Fragen Sie Lisa, was sie im Alltag für die Umwelt tut.',
              'Schlagen Sie vor, beim nächsten Termin gemeinsam teilzunehmen.',
            ],
            promptPointsAr: [
              'صف ما فعلته يوم السبت ومن شارك معك.',
              'اشرح لماذا تعتبر هذه المبادرات مهمة بالنسبة لك.',
              'اسأل ليزا عما تفعله في حياتها اليومية لحماية البيئة.',
              'اقترح المشاركة معاً في الموعد القادم.',
            ],
            minWords: 120,
            modelAnswer:
              'Liebe Lisa,\n\nwie geht es dir? Ich möchte dir kurz von meinem letzten Samstag erzählen, weil ich etwas wirklich Schönes erlebt habe. In unserem Stadtteil gab es nämlich einen großen Umwelttag, bei dem ungefähr dreißig Nachbarn und einige Freunde von mir mitgemacht haben. Gemeinsam haben wir im Park Müll gesammelt und später zwanzig neue Bäume und Blumen gepflanzt.\n\nMir sind solche Aktionen sehr wichtig, denn jeder kleine Schritt hilft unserem Klima und macht das Viertel sauberer. Außerdem hat die gemeinsame Arbeit richtig viel Spaß gemacht, und zum Abschluss haben wir zusammen Kaffee getrunken.\n\nWas machst du eigentlich im Alltag für den Umweltschutz? Fährst du auch öfter mit dem Fahrrad? Der nächste Umwelttag findet schon im nächsten Monat statt. Hättest du Lust, dann gemeinsam mit mir hinzugehen?\n\nIch freue mich auf deine Antwort!\n\nLiebe Grüße\nAmine',
            checklistDe: [
              'Persönliche Anrede („Liebe Lisa,“) und passender Schlussgruß',
              'Alle vier Leitpunkte vollständig und nachvollziehbar beantwortet',
              'Korrekte Vergangenheitsformen (Perfekt) und Begründung mit „weil / denn“',
              'Mindestens 120 Wörter',
            ],
          },
        },
      },
      {
        versionNumber: 2,
        versionLabel: 'Version 2',
        estimatedMinutes: 25,
        source: 'builtin',
        payload: {
          kind: 'hoeren-schreiben',
          instructionDe:
            'Hören Sie die Radiodurchsage zu einem Repair-Café und bewerten Sie die Aussagen (1–5). Üben Sie danach die B1-E-Mail.',
          instructionAr:
            'استمع إلى الإعلان الإذاعي حول مقهى الإصلاح (Repair-Café) وحدد صحة الجمل (1–5)، ثم تدرب على إيميل B1.',
          listeningTitle: 'Radio-Tipp: Reparieren statt wegwerfen im Repair-Café',
          listeningContextDe:
            'Im Lokalradio wird ein ehrenamtliches Repair-Café im Stadtteilzentrum vorgestellt.',
          listeningContextAr:
            'يقدم الراديو المحلي مبادرة مقهى الإصلاح التطوعي في مركز الحي.',
          listeningTranscript: [
            {
              speaker: 'Sprecherin',
              text: 'Kennen Sie das? Der Toaster funktioniert plötzlich nicht mehr oder die Lampe flackert, und eigentlich will man das Gerät gar nicht sofort wegwerfen. Genau dafür öffnet diesen Samstag von 11 bis 16 Uhr wieder das Repair-Café im Stadtteilzentrum Nord.',
            },
            {
              speaker: 'Sprecherin',
              text: 'Ehrenamtliche Techniker und Bastler helfen Ihnen dabei, kleine Elektrogeräte, Fahrräder oder Kleidung gemeinsam zu reparieren. Die Hilfe ist komplett kostenlos; nur falls ein spezielles Ersatzteil bestellt werden muss, bezahlt man das Material selbst.',
            },
            {
              speaker: 'Sprecherin',
              text: 'Wichtig: Pro Person kann man maximal zwei Geräte mitbringen, damit alle Besucher eine Chance haben. Während der Wartezeit gibt es selbstgebackenen Kuchen und Kaffee gegen eine kleine Spende.',
            },
          ],
          listeningItems: [
            {
              id: 'b1-umw-v2-1',
              number: 1,
              statement: 'Das Repair-Café findet diesen Samstag von 11 bis 16 Uhr statt.',
              isTrue: true,
              explanationDe: 'Richtig: Die Öffnungszeit wird genau mit Samstag 11–16 Uhr angegeben.',
              explanationAr: 'صحيح: يُفتح مقهى الإصلاح يوم السبت من الساعة 11 إلى 16.',
            },
            {
              id: 'b1-umw-v2-2',
              number: 2,
              statement: 'Die Beratung und Hilfe durch die Techniker kostet 20 Euro pro Gerät.',
              isTrue: false,
              explanationDe: 'Falsch: Die Hilfe der Ehrenamtlichen ist komplett kostenlos.',
              explanationAr: 'خطأ: المساعدة التطوعية مجانية تماماً.',
            },
            {
              id: 'b1-umw-v2-3',
              number: 3,
              statement: 'Im Repair-Café kann man neben Elektrogeräten auch Kleidung reparieren lassen.',
              isTrue: true,
              explanationDe: 'Richtig: Es werden kleine Elektrogeräte, Fahrräder und Kleidung genannt.',
              explanationAr: 'صحيح: يمكن إصلاح الأجهزة الكهربائية الصغيرة والدراجات والملابس أيضاً.',
            },
            {
              id: 'b1-umw-v2-4',
              number: 4,
              statement: 'Jeder Besucher darf beliebig viele kaputte Geräte gleichzeitig mitbringen.',
              isTrue: false,
              explanationDe: 'Falsch: Pro Person sind maximal zwei Geräte erlaubt.',
              explanationAr: 'خطأ: يُسمح بحد أقصى بجهازين فقط لكل شخص.',
            },
            {
              id: 'b1-umw-v2-5',
              number: 5,
              statement: 'Eventuell benötigte Ersatzteile muss man selbst bezahlen.',
              isTrue: true,
              explanationDe: 'Richtig: Wenn ein spezielles Ersatzteil bestellt wird, zahlt man das Material selbst.',
              explanationAr: 'صحيح: إذا تطلب الأمر قطعة غيار خاصة، يدفع الزائر ثمن القطعة بنفسه.',
            },
          ],
          writingTask: {
            titleDe: 'E-Mail an einen Freund: Besuch im Repair-Café (telc B1)',
            titleAr: 'إيميل إلى صديق حول زيارة مقهى الإصلاح (مستوى B1)',
            situationDe:
              'Ihre Kaffeemaschine ist kaputt. Sie haben vom Repair-Café gehört und möchten Ihren Freund Jonas fragen, ob er am Samstag mitkommt.',
            promptPointsDe: [
              'Erzählen Sie, welches Gerät kaputt ist und was passiert ist.',
              'Erklären Sie kurz, wie das Repair-Café funktioniert.',
              'Schlagen Sie einen genauen Treffpunkt und eine Uhrzeit für Samstag vor.',
              'Fragen Sie, ob Jonas auch etwas zum Reparieren mitbringen möchte.',
            ],
            promptPointsAr: [
              'أخبره عن الجهاز المعطل وما الذي حدث له.',
              'اشرح باختصار كيف يعمل مقهى الإصلاح.',
              'اقترح مكاناً ووقتاً محددين للقاء يوم السبت.',
              'اسأله إن كان لديه أيضاً شيء يريد إصلاحه.',
            ],
            minWords: 120,
            modelAnswer:
              'Lieber Jonas,\n\nwie geht es dir? Stell dir vor: Gestern Morgen hat meine Kaffeemaschine plötzlich nicht mehr funktioniert, obwohl sie erst zwei Jahre alt ist. Ich möchte sie aber ungern sofort wegwerfen und eine neue kaufen.\n\nIm Radio habe ich zum Glück gehört, dass diesen Samstag im Stadtteilzentrum Nord ein Repair-Café stattfindet. Dort helfen ehrenamtliche Techniker kostenlos dabei, kaputte Geräte gemeinsam wieder zum Laufen zu bringen – man bezahlt höchstens neue Ersatzteile.\n\nHast du Lust, mich am Samstag dorthin zu begleiten? Wir könnten uns um 11:15 Uhr vor der U-Bahn-Station Nord treffen und danach noch einen Kaffee trinken. Hast du vielleicht auch ein altes Gerät oder eine kaputte Lampe, die du mitbringen möchtest?\n\nSag mir gerne bis Freitagabend Bescheid!\n\nViele Grüße\nNabil',
            checklistDe: [
              'Informelle Anrede und Grußformel passend zu einem Freund',
              'Alle 4 Punkte klar behandelt',
              'Treffpunkt und Uhrzeit konkret vorgeschlagen',
              'Mindestens 120 Wörter',
            ],
          },
        },
      },
    ],
  },
];
