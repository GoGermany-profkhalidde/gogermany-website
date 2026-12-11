import type { B1TelcSpezialSet } from '../types/b1TelcSpezial';

export const B1_TELC_SPEZIAL_PART_2: B1TelcSpezialSet[] = [
  // ============================================================================
  // SET 03 — Gesundheit, Sport & Ernährung
  // ============================================================================
  {
    id: 'b1-spezial-set-03',
    setNumber: 3,
    code: 'B1-SP-03',
    titleDe: 'Set 03 · Gesundheit, Sport & Ernährung',
    titleAr: 'المجموعة 03 · الصحة، الرياضة والتغذية',
    themeTag: 'Gesundheit & Sport',
    isFreeForGuests: false,
    writtenDurationMinutes: 90,
    hoerenDurationMinutes: 30,
    schreibenDurationMinutes: 30,
    lesen1: {
      instructionDe:
        'Lesen Sie die fünf Texte und ordnen Sie jedem Text die passende Überschrift (a–j) zu.',
      instructionAr: 'اقرأ النصوص الخمسة واختر العنوان الأنسب لكل نص من (a–j).',
      headings: {
        a: 'Kostenlose Sportkurse im Park für alle Altersgruppen',
        b: 'Warum ausreichend Wasser trinken die Konzentration steigert',
        c: 'Schulmensen setzen verstärkt auf regionales Gemüse',
        d: 'Schlafmangel erhöht das Risiko für Unfälle im Straßenverkehr',
        e: 'Apotheken beraten jetzt auch über Video-Sprechstunden',
        f: 'Laufgruppen motivieren Anfänger zum regelmäßigen Training',
        g: 'Neue Schwimmkurse speziell für erwachsene Nichtschwimmer',
        h: 'Weniger Zucker in Kindergetränken gefordert',
        i: 'Wie kurze Spaziergänge nach dem Essen der Gesundheit helfen',
        j: 'Fitnessstudios erweitern ihre Öffnungszeiten am Wochenende',
      },
      texts: [
        {
          number: 1,
          paragraphs: [
            'Von Mai bis September verwandeln sich die Wiesen im Stadtpark von Leipzig jeden Dienstag- und Donnerstagabend in ein großes Trainingsgelände. Qualifizierte Trainerinnen und Trainer leiten dort Yoga, Rückengymnastik und leichtes Ausdauertraining an. Eine Mitgliedschaft oder Anmeldung ist nicht nötig — jeder, der eine Matte und bequeme Kleidung mitbringt, darf kostenlos mitmachen.',
          ],
          solution: 'a',
          explanationDe: 'Im Stadtpark finden kostenlose Sportkurse für alle ohne Anmeldung statt (Überschrift a).',
          explanationAr: 'دورات رياضية مجانية في الحديقة لجميع الأعمار بدون تسجيل (العنوان a).',
        },
        {
          number: 2,
          paragraphs: [
            'Viele Menschen greifen bei Kopfschmerzen oder Müdigkeit am Nachmittag sofort zu Kaffee oder Tabletten. Ernährungsmediziner weisen jedoch darauf hin, dass oft schlicht ein Flüssigkeitsmangel dahintersteckt. Wer über den Tag verteilt regelmäßig stilles Wasser oder ungesüßten Tee trinkt, bleibt geistig wacher und beugt Konzentrationsproblemen wirksam vor.',
          ],
          solution: 'b',
          explanationDe: 'Ausreichend Wasser zu trinken hilft gegen Müdigkeit und stärkt die Konzentration (Überschrift b).',
          explanationAr: 'شرب الماء الكافي يعزز التركيز ويمنع التعب والصداع (العنوان b).',
        },
        {
          number: 3,
          paragraphs: [
            'Allein die Laufschuhe anzuziehen fällt vielen schwer, besonders bei kühlem Wetter. In zahlreichen Städten schließen sich deshalb Freizeitläufer über Vereine oder Nachbarschaftsgruppen zusammen. Feste Treffpunkte und das gemeinsame Tempo sorgen dafür, dass Einsteiger seltener aufgeben und Schritt für Schritt längere Strecken schaffen.',
          ],
          solution: 'f',
          explanationDe: 'Gemeinsame Laufgruppen helfen Anfängern dabei, motiviert dranzubleiben (Überschrift f).',
          explanationAr: 'مجموعات الجري الجماعي تحفّز المبتدئين على الاستمرار في التدريب (العنوان f).',
        },
        {
          number: 4,
          paragraphs: [
            'Nicht nur Kinder, sondern auch viele Erwachsene haben nie richtig schwimmen gelernt und trauen sich deshalb nicht ins tiefe Becken. Mehrere städtische Hallenbäder bieten nun abends geschützte Kurse in kleinen Gruppen an, in denen Erwachsene ohne Zeitdruck und ohne Zuschauer sicher schwimmen lernen können.',
          ],
          solution: 'g',
          explanationDe: 'Hallenbäder organisieren spezielle Schwimmkurse für erwachsene Nichtschwimmer (Überschrift g).',
          explanationAr: 'تقدم المسابح دورات سباحة خاصة للبالغين الذين لا يجيدون السباحة (العنوان g).',
        },
        {
          number: 5,
          paragraphs: [
            'Nach einem warmen Mittagessen verspüren viele Menschen den Wunsch, sich kurz auszuruhen. Eine neue medizinische Untersuchung zeigt jedoch, dass schon ein gemütlicher Spaziergang von fünfzehn Minuten an der frischen Luft den Blutzucker stabilisiert, die Verdauung unterstützt und neue Energie für den Nachmittag bringt.',
          ],
          solution: 'i',
          explanationDe: 'Schon ein 15-minütiger Spaziergang nach dem Essen wirkt sich positiv auf Blutzucker und Verdauung aus (Überschrift i).',
          explanationAr: 'المشي القصير بعد الطعام يساعد الهضم ويمنح طاقة جديدة (العنوان i).',
        },
      ],
    },
    lesen2: {
      instructionDe:
        'Lesen Sie den folgenden Artikel und lösen Sie die Aufgaben 6 bis 10 (a, b oder c).',
      instructionAr: 'اقرأ المقال التالي ثم أجب عن الأسئلة 6–10 باختيار (a أو b أو c).',
      articleTitle: 'Mit dem Fahrrad zur Arbeit: Warum immer mehr Pendler umsteigen',
      articleSubtitle: 'Gesünder ankommen, Geld sparen und gleichzeitig das Klima schützen',
      paragraphs: [
        'Noch vor zehn Jahren galt das Fahrrad in vielen deutschen Großstädten vor allem als Freizeitfahrzeug für sonnige Sonntage. Inzwischen nutzen Millionen Berufstätige das Rad täglich für den Weg ins Büro, in die Klinik oder in die Werkstatt. Besonders stark wächst die Zahl der Pedelecs, also Fahrräder mit elektrischer Unterstützung, die selbst hügelige Strecken von fünfzehn Kilometern mühelos machbar machen.',
        'Für viele Pendler spielt zunächst die Gesundheit eine zentrale Rolle. Wer jeden Werktag zwanzig bis dreißig Minuten Fahrrad fährt, bewegt sich regelmäßig an der frischen Luft, ohne abends noch extra ein Fitnessstudio besuchen zu müssen. Sportmediziner bestätigen, dass regelmäßiges Radfahren das Herz stärkt, Stress nach einem anstrengenden Arbeitstag abbaut und den Schlaf deutlich verbessert.',
        'Auch finanzielle Gründe geben häufig den Ausschlag. Steigende Benzinpreise, hohe Parkgebühren in Innenstädten und teure Werkstattrechnungen machen das Auto für kurze Strecken immer unattraktiver. Zudem bieten heute viele Arbeitgeber das sogenannte Dienstrad-Leasing an, bei dem Beschäftigte über ihre Firma ein modernes Fahrrad zu günstigen monatlichen Raten erhalten.',
        'Trotz dieses Booms sind die Bedingungen noch längst nicht überall ideal. Fahrradverbände kritisieren, dass viele Radwege zu schmal sind, plötzlich im Autoverkehr enden oder im Winter nicht schnell genug geräumt werden. Außerdem wünschen sich Pendler mehr sichere, überdachte Abstellplätze an Bahnhöfen und Arbeitsstätten, damit hochwertige Räder vor Diebstahl und Regen geschützt sind.',
        'Einige Städte reagieren bereits auf diese Kritik und bauen breite Radschnellwege sowie beleuchtete Fahrradparkhäuser. Verkehrsforscher gehen davon aus, dass noch deutlich mehr Menschen vom Auto aufs Rad umsteigen würden, wenn sie sich auf ihrem täglichen Arbeitsweg sicher fühlen. Die Verkehrswende beginnt für viele genau vor der eigenen Haustür.',
      ],
      questions: [
        {
          number: 6,
          question: 'Warum nutzen heute mehr Berufstätige das Fahrrad auch für längere Strecken?',
          options: {
            a: 'Weil Autos in deutschen Städten komplett verboten sind.',
            b: 'Weil Elektrofahrräder auch hügelige Wege leichter machbar machen.',
            c: 'Weil es keine öffentlichen Busse mehr gibt.',
          },
          solution: 'b',
          evidenceQuote:
            'Fahrräder mit elektrischer Unterstützung, die selbst hügelige Strecken von fünfzehn Kilometern mühelos machbar machen',
          explanationDe: 'Absatz 1 erklärt, dass Pedelecs (E-Bikes) auch längere, hügelige Wege mühelos ermöglichen.',
          explanationAr: 'بفضل الدراجات الكهربائية أصبحت المسافات الطويلة والطرق المرتفعة سهلة.',
        },
        {
          number: 7,
          question: 'Welchen Vorteil nennen Sportmediziner für tägliches Radfahren?',
          options: {
            a: 'Es ersetzt jeden Arztbesuch.',
            b: 'Es stärkt das Herz, baut Stress ab und verbessert den Schlaf.',
            c: 'Es hilft nur dann, wenn man mindestens zwei Stunden pro Tag fährt.',
          },
          solution: 'b',
          evidenceQuote:
            'dass regelmäßiges Radfahren das Herz stärkt, Stress nach einem anstrengenden Arbeitstag abbaut und den Schlaf deutlich verbessert',
          explanationDe: 'Diese drei gesundheitlichen Vorteile stehen wörtlich in Absatz 2.',
          explanationAr: 'يقوي القلب ويقلل التوتر ويحسّن النوم كما ورد في الفقرة الثانية.',
        },
        {
          number: 8,
          question: 'Wie unterstützen viele Arbeitgeber ihre Beschäftigten beim Umstieg aufs Rad?',
          options: {
            a: 'Sie bieten günstiges Dienstrad-Leasing über die Firma an.',
            b: 'Sie zahlen jedem Radfahrer das doppelte Gehalt.',
            c: 'Sie verkaufen gebrauchte Autos ihrer Mitarbeiter.',
          },
          solution: 'a',
          evidenceQuote:
            'bieten heute viele Arbeitgeber das sogenannte Dienstrad-Leasing an, bei dem Beschäftigte über ihre Firma ein modernes Fahrrad zu günstigen monatlichen Raten erhalten',
          explanationDe: 'In Absatz 3 wird das Dienstrad-Leasing zu günstigen Monatsraten erklärt.',
          explanationAr: 'توفر شركات كثيرة تأجير دراجات عمل بأقساط شهرية مخفضة.',
        },
        {
          number: 9,
          question: 'Was bemängeln Fahrradverbände an der aktuellen Situation?',
          options: {
            a: 'Es gibt zu viele Fahrradgeschäfte in den Innenstädten.',
            b: 'Radwege sind oft zu eng und im Winter schlecht geräumt.',
            c: 'Elektrofahrräder sind zu leise für Fußgänger.',
          },
          solution: 'b',
          evidenceQuote:
            'dass viele Radwege zu schmal sind, plötzlich im Autoverkehr enden oder im Winter nicht schnell genug geräumt werden',
          explanationDe: 'Absatz 4 nennt schmale, abrupt endende Radwege und mangelnde Winterräumung.',
          explanationAr: 'تنتقد الجمعيات ضيق مسارات الدراجات وعدم تنظيفها بسرعة في الشتاء.',
        },
        {
          number: 10,
          question: 'Wovon hängt es laut Verkehrsforschern ab, ob noch mehr Menschen umsteigen?',
          options: {
            a: 'Vom Preis der Sportbekleidung.',
            b: 'Davon, ob sie sich auf dem täglichen Weg sicher fühlen.',
            c: 'Nur von milden Temperaturen im Sommer.',
          },
          solution: 'b',
          evidenceQuote:
            'dass noch deutlich mehr Menschen vom Auto aufs Rad umsteigen würden, wenn sie sich auf ihrem täglichen Arbeitsweg sicher fühlen',
          explanationDe: 'Laut Absatz 5 ist das Sicherheitsgefühl auf dem Arbeitsweg entscheidend.',
          explanationAr: 'الأمان على الطريق اليومي هو العامل الحاسم لجذب المزيد من الموظفين.',
        },
      ],
    },
    lesen3: {
      instructionDe:
        'Ordnen Sie jeder Situation (11–20) die passende Anzeige (a–l) zu. Wenn keine Anzeige passt, wählen Sie X.',
      instructionAr: 'طابق كل موقف (11–20) بالإعلان المناسب (a–l) أو اختر X.',
      notices: [
        {
          key: 'a',
          title: 'Physiotherapie & Rückenschule am Park',
          text: 'Krankengymnastik, Massagen und Präventionskurse gegen Verspannungen. Alle gesetzlichen Krankenkassen, Abendtermine bis 20 Uhr. Tel. 0341-772190.',
        },
        {
          key: 'b',
          title: 'Bio-Gemüsekiste direkt vom Bauernhof',
          text: 'Jede Woche frisches Obst und Gemüse aus der Region bequem bis an Ihre Haustür geliefert. Ab 18 € pro Kiste, jederzeit pausierbar.',
        },
        {
          key: 'c',
          title: 'Familien-Schwimmbad „AquaPlus“',
          text: 'Hallenbad mit 25-Meter-Sportbecken, Babybecken und Sauna. Frühschwimmen Di & Do ab 6:30 Uhr. Familienkarte am Wochenende 14 €.',
        },
        {
          key: 'd',
          title: 'Ernährungsberatung bei Allergien & Unverträglichkeiten',
          text: 'Individuelle Beratung zu Laktose, Gluten und gesunder Alltagskost. Erstgespräch 45 Minuten, Bezuschussung durch Krankenkassen möglich.',
        },
        {
          key: 'e',
          title: 'Sportverein Eintracht — Neue Mitglieder willkommen!',
          text: 'Volleyball, Badminton, Tischtennis und Jogging für Erwachsene. Drei Probetrainings gratis! Monatsbeitrag nur 12 €. Trainingshalle Süd.',
        },
        {
          key: 'f',
          title: 'Yoga für Anfänger — Entspannung nach Feierabend',
          text: 'Sanfte Dehn- und Atemübungen gegen Stress. Donnerstags 19:00–20:15 Uhr. Matten und Decken werden kostenlos gestellt. 10 Termine: 95 €.',
        },
        {
          key: 'g',
          title: 'Zahnarztpraxis Dr. Lindemann — Auch samstags geöffnet',
          text: 'Professionelle Zahnreinigung, Vorsorge und schmerzfreie Behandlung für Angstpatienten. Online-Terminbuchung rund um die Uhr.',
        },
        {
          key: 'h',
          title: 'E-Bike-Verleih & Werkstatt am Kanal',
          text: 'Testen Sie moderne Elektrofahrräder für einen Tag (24 €) oder das ganze Wochenende (42 €). Helme und Schlösser inklusive.',
        },
        {
          key: 'i',
          title: 'Erste-Hilfe-Kurs für Führerschein & Betrieb',
          text: 'Anerkannter Tageskurs (9 Unterrichtseinheiten) jeden Samstag von 9 bis 16:30 Uhr. Bescheinigung sofort zum Mitnehmen. Gebühr: 50 €.',
        },
        {
          key: 'j',
          title: 'Kochabend: Mediterrane Küche leicht gemacht',
          text: 'Frischer Fisch, Olivenöl, Kräuter und knackige Salate — gesunder Genuss für die ganze Familie. Samstag 17–20 Uhr, inkl. Getränke.',
        },
        {
          key: 'k',
          title: 'Laufschuhe richtig anpassen — Kostenlose Fußanalyse',
          text: 'Sportfachgeschäft „Tempo“: Wir analysieren Ihren Laufstil auf dem Laufband und finden den perfekten Schuh für Gelenke und Rücken.',
        },
        {
          key: 'l',
          title: 'Blutspende-Aktion im Bürgerhaus',
          text: 'Am Mittwoch von 14 bis 19 Uhr. Helfen Sie Leben retten! Für alle Spenderinnen und Spender gibt es anschließend einen kleinen Imbiss und Getränke.',
        },
      ],
      situations: [
        {
          number: 11,
          situation: 'Sie haben oft Rückenschmerzen und suchen abends Krankengymnastik über Ihre Krankenkasse.',
          solution: 'a',
          explanationDe: 'Anzeige a bietet Physiotherapie für alle Kassen mit Abendterminen bis 20 Uhr.',
          explanationAr: 'الإعلان a يقدم علاجاً طبيعياً مقبولاً لدى جميع شركات التأمين وبمواعيد مسائية.',
        },
        {
          number: 12,
          situation: 'Sie möchten vor dem Kauf eines E-Bikes ein Modell erst einmal am Wochenende ausprobieren.',
          solution: 'h',
          explanationDe: 'Anzeige h verleiht moderne E-Bikes für einen Tag oder ein Wochenende.',
          explanationAr: 'الإعلان h يتيح تجربة واستئجار دراجات كهربائية لعطلة نهاية الأسبوع.',
        },
        {
          number: 13,
          situation: 'Ihre Tochter darf keine Milchprodukte essen und Sie suchen fachliche Hilfe für den Speiseplan.',
          solution: 'd',
          explanationDe: 'Anzeige d bietet Ernährungsberatung speziell bei Unverträglichkeiten wie Laktose.',
          explanationAr: 'الإعلان d يوفر استشارة غذائية لحالات الحساسية وعدم تحمل اللاكتوز.',
        },
        {
          number: 14,
          situation: 'Sie möchten günstig im Verein Volleyball spielen und es vorher unverbindlich testen.',
          solution: 'e',
          explanationDe: 'Der Sportverein (Anzeige e) bietet Volleyball mit drei kostenlosen Probetrainings an.',
          explanationAr: 'النادي الرياضي في الإعلان e يوفر كرة الطائرة مع 3 حصص تجريبية مجانية.',
        },
        {
          number: 15,
          situation: 'Sie suchen ein günstiges Hotelzimmer an der Ostsee für eine Woche.',
          solution: 'x',
          explanationDe: 'Keine Anzeige bietet Hotelzimmer an der Ostsee an → X.',
          explanationAr: 'لا يوجد إعلان عن حجز فندقي على بحر البلطيق، إذن الإجابة X.',
        },
        {
          number: 16,
          situation: 'Sie brauchen für Ihren Führerschein noch eine Bescheinigung über einen Erste-Hilfe-Kurs.',
          solution: 'i',
          explanationDe: 'Anzeige i ist ein anerkannter Erste-Hilfe-Kurs für den Führerschein mit sofortiger Bescheinigung.',
          explanationAr: 'الإعلان i دورة إسعافات أولية معتمدة لرخصة القيادة مع شهادة فورية.',
        },
        {
          number: 17,
          situation: 'Sie arbeiten unter der Woche lange und möchten am Samstag zur Zahnkontrolle gehen.',
          solution: 'g',
          explanationDe: 'Die Zahnarztpraxis in Anzeige g hat auch samstags geöffnet.',
          explanationAr: 'عيادة الأسنان في الإعلان g مفتوحة يوم السبت أيضاً.',
        },
        {
          number: 18,
          situation: 'Sie möchten jede Woche frisches regionales Gemüse nach Hause geliefert bekommen.',
          solution: 'b',
          explanationDe: 'Anzeige b liefert wöchentlich frisches Bio-Obst und Gemüse bis an die Haustür.',
          explanationAr: 'الإعلان b يوصل صندوق خضار وفواكه عضوية أسبوعياً حتى باب المنزل.',
        },
        {
          number: 19,
          situation: 'Sie suchen einen Kinderarzt, der Arabisch spricht.',
          solution: 'x',
          explanationDe: 'Unter den Anzeigen gibt es keinen Kinderarzt → X.',
          explanationAr: 'لا يوجد إعلان لطبيب أطفال ضمن الإعلانات، إذن الإجابة X.',
        },
        {
          number: 20,
          situation: 'Sie möchten am Donnerstagabend mit Yoga beginnen, besitzen aber noch keine eigene Matte.',
          solution: 'f',
          explanationDe: 'Anzeige f bietet Anfänger-Yoga donnerstags abends inklusive kostenloser Matten.',
          explanationAr: 'الإعلان f يقدم يوغا للمبتدئين مساء الخميس مع توفير الحصائر مجاناً.',
        },
      ],
    },
    sb1: {
      instructionDe:
        'Lesen Sie den folgenden Text und entscheiden Sie, welches Wort (a, b oder c) in die jeweilige Lücke (21–30) passt.',
      instructionAr: 'اقرأ النص التالي واختر الكلمة الصحيحة (a أو b أو c) لكل فراغ (21–30).',
      textTitle: 'E-Mail an einen Freund: Mein erster Halbmarathon-Trainingsplan',
      paragraphs: [
        'Lieber Florian,',
        'du wirst es kaum glauben, [21] ich habe mich letzte Woche für einen Zehn-Kilometer-Stadtlauf im Herbst angemeldet! Früher bin ich ja [22] gern gejoggt, aber seit ich den ganzen Tag im Büro sitze, merke ich, [23] mir Bewegung an der frischen Luft wirklich fehlt.',
        'Am Anfang war es gar nicht so leicht. Nach zehn Minuten war ich schon völlig außer Atem und wollte fast wieder [24]. Zum Glück habe ich eine nette Laufgruppe im Park gefunden, [25] sich dreimal pro Woche trifft. Gemeinsam macht das Training viel mehr Spaß, und die Trainerin gibt uns tolle Tipps, [26] wir richtig atmen und uns nicht überfordern.',
        'Auch bei meiner Ernährung achte ich jetzt mehr [27] frisches Gemüse und genug Wasser. Schon nach vier Wochen fühle ich mich morgens viel fitter und schlafe nachts deutlich [28].',
        'Hast du nicht Lust, im Oktober als Zuschauer mitzukommen [29] sogar selbst mitzulaufen? Danach lade ich dich auf eine große Pizza [30]!',
        'Bis bald\nDein Bilal',
      ],
      gaps: [
        { number: 21, options: { a: 'aber', b: 'denn', c: 'weil' }, solution: 'a', explanationDe: 'Gegensatz/Überraschung im Hauptsatz: „du wirst es kaum glauben, aber ...“.', explanationAr: 'للتعبير عن المفاجأة في جملة رئيسية نستخدم aber.' },
        { number: 22, options: { a: 'nie', b: 'immer', c: 'schon' }, solution: 'a', explanationDe: 'Der Gegensatz („aber seit ich ...“) zeigt, dass er früher „nie“ gern gejoggt ist.', explanationAr: 'السياق يوضح التناقض: سابقاً لم أكن أحب الجري أبداً (nie).' },
        { number: 23, options: { a: 'ob', b: 'dass', c: 'weil' }, solution: 'b', explanationDe: 'Objektsatz nach „merke ich“: „dass mir Bewegung fehlt“.', explanationAr: 'بعد الفعل merken نستخدم dass.' },
        { number: 24, options: { a: 'aufhören', b: 'aufgehört', c: 'höre auf' }, solution: 'a', explanationDe: 'Modalverb „wollte“ + Infinitiv am Ende: „aufhören“.', explanationAr: 'مع الفعل الناقص wollte نضع المصدر في النهاية: aufhören.' },
        { number: 25, options: { a: 'der', b: 'die', c: 'das' }, solution: 'b', explanationDe: 'Relativpronomen Femininum für „eine nette Laufgruppe“: „die sich ... trifft“.', explanationAr: 'كلمة Laufgruppe مؤنثة، لذا ضمير الوصل هو die.' },
        { number: 26, options: { a: 'wie', b: 'wann', c: 'wo' }, solution: 'a', explanationDe: 'Art und Weise: „Tipps, wie wir richtig atmen“.', explanationAr: 'نصائح حول كيفية التنفس الصحيح: wie.' },
        { number: 27, options: { a: 'auf', b: 'für', c: 'über' }, solution: 'a', explanationDe: 'Festes Verb: „achten auf + Akkusativ“.', explanationAr: 'الفعل achten يأخذ حرف الجر auf.' },
        { number: 28, options: { a: 'gut', b: 'besser', c: 'am besten' }, solution: 'b', explanationDe: 'Komparativ mit „deutlich“: „deutlich besser“.', explanationAr: 'صيغة المقارنة مع deutlich هي besser.' },
        { number: 29, options: { a: 'oder', b: 'sondern', c: 'aber' }, solution: 'a', explanationDe: 'Alternative: „mitzukommen oder sogar selbst mitzulaufen“.', explanationAr: 'للتخيير بين أمرين نستخدم oder.' },
        { number: 30, options: { a: 'ein', b: 'an', c: 'mit' }, solution: 'a', explanationDe: 'Trennbares Verb: „jemanden zu/auf etwas einladen“ → Präfix „ein“.', explanationAr: 'الفعل المنفصل einladen يتطلب البادئة ein في نهاية الجملة.' },
      ],
    },
    sb2: {
      instructionDe:
        'Lesen Sie den folgenden formellen Brief und wählen Sie für jede Lücke (31–40) das passende Wort aus dem Wortkasten (a–o).',
      instructionAr: 'اقرأ الرسالة الرسمية واختر لكل فراغ (31–40) الكلمة المناسبة من الصندوق (a–o).',
      textTitle: 'Anfrage an die Krankenkasse: Zuschuss für einen Gesundheitskurs',
      paragraphs: [
        'Sehr geehrte Damen und Herren,',
        'seit fünf Jahren bin ich bei Ihrer Krankenkasse versichert und habe bisher [31] sehr gute Erfahrungen mit Ihrem Kundenservice gemacht. Heute wende ich mich mit einer Frage [32] Thema Gesundheitsvorsorge an Sie.',
        'Da ich beruflich überwiegend am Computer arbeite, möchte ich ab nächstem Monat einen zertifizierten Rückenkurs bei der Volkshochschule besuchen. Der Kurs umfasst zehn Termine [33] 60 Minuten und kostet insgesamt 110 Euro.',
        'Auf Ihrer Internetseite habe ich gelesen, [34] Sie anerkannte Präventionskurse finanziell unterstützen. Könnten Sie mir bitte mitteilen, [35] hohen Zuschuss ich für diesen Kurs erhalten kann und welche Unterlagen ich nach Abschluss einreichen muss?',
        'Außerdem interessiert mich, [36] ich mich vor Beginn des Kurses bereits schriftlich bei Ihnen anmelden muss [37] ob die Teilnahmebescheinigung am Ende ausreicht. Die offizielle Kursnummer [38] ich Ihnen im Anhang dieser Nachricht mit.',
        'Für Ihre Unterstützung bedanke ich mich [39] im Voraus und freue mich auf eine kurze [40].',
        'Mit freundlichen Grüßen\nSalma Idrissi',
      ],
      wordBank: {
        a: 'DASS',
        b: 'HERZLICH',
        c: 'JE',
        d: 'OB',
        e: 'ODER',
        f: 'RÜCKMELDUNG',
        g: 'SCHICKE',
        h: 'SEIT',
        i: 'STETS',
        j: 'TROTZ',
        k: 'WEIL',
        l: 'WELCHE',
        m: 'WIE',
        n: 'ZUM',
        o: 'ZWISCHEN',
      },
      gaps: [
        { number: 31, solution: 'i', explanationDe: '„habe bisher stets sehr gute Erfahrungen gemacht“ (= immer).', explanationAr: 'STETS تعني دائماً في الأسلوب الرسمي.' },
        { number: 32, solution: 'n', explanationDe: '„mit einer Frage zum Thema ...“ (zu + dem).', explanationAr: 'سؤال حول موضوع: ZUM Thema.' },
        { number: 33, solution: 'c', explanationDe: '„zehn Termine je 60 Minuten“ (= pro Termin 60 Minuten).', explanationAr: 'كل جلسة مدتها 60 دقيقة: JE 60 Minuten.' },
        { number: 34, solution: 'a', explanationDe: 'Objektsatz nach „gelesen“: „dass Sie ... unterstützen“.', explanationAr: 'جملة تكميلية تستخدم DASS.' },
        { number: 35, solution: 'm', explanationDe: '„wie hohen Zuschuss“ (Gradfrage mit Adjektiv „hohen“).', explanationAr: 'للسؤال عن مقدار الدعم مع الصفة hohen نستخدم WIE.' },
        { number: 36, solution: 'd', explanationDe: 'Indirekte Ja/Nein-Frage: „ob ich mich ... anmelden muss“.', explanationAr: 'سؤال غير مباشر بمعنى هل: OB.' },
        { number: 37, solution: 'e', explanationDe: 'Alternative: „... anmelden muss oder ob die Teilnahmebescheinigung ...“.', explanationAr: 'أو للتخيير: ODER.' },
        { number: 38, solution: 'g', explanationDe: 'Trennbares Verb „mitschicken“: „schicke ich Ihnen ... mit“.', explanationAr: 'الفعل المنفصل mitschicken يصرف مع ich إلى SCHICKE.' },
        { number: 39, solution: 'b', explanationDe: 'Höfliche Dankesformel: „bedanke ich mich herzlich im Voraus“.', explanationAr: 'عبارة الشكر الرسمية: HERZLICH im Voraus.' },
        { number: 40, solution: 'f', explanationDe: '„auf eine kurze Rückmeldung“ (Femininum nach „eine kurze“).', explanationAr: 'بانتظار رد قصير: eine kurze RÜCKMELDUNG.' },
      ],
    },
    hoeren: {
      teil1: {
        instructionDe: 'Sie hören fünf kurze Aussagen zum Thema „Gesunde Ernährung im Alltag“. Richtig (+) oder falsch (-)?',
        instructionAr: 'استمع لخمس إفادات حول التغذية الصحية وحدد صحيح (+) أم خطأ (-).',
        topicDe: 'Wie wichtig ist Ihnen gesundes Essen im Alltag?',
        items: [
          { number: 41, statement: 'Sprecher 1 kocht abends für den nächsten Arbeitstag vor.', solution: 'richtig', explanationDe: 'Er kocht abends etwas mehr und nimmt das Essen mit ins Büro.', explanationAr: 'صحيح: يطبخ مساءً كمية إضافية ليأخذها للعمل في اليوم التالي.' },
          { number: 42, statement: 'Sprecherin 2 isst jeden Mittag in der Firmenkantine.', solution: 'falsch', explanationDe: 'Sie kauft sich mittags meistens einen Salat beim Bäcker, da die Kantine weit weg ist.', explanationAr: 'خطأ: تشتري سلطة من المخبز لأن مطعم الشركة بعيد.' },
          { number: 43, statement: 'Sprecher 3 versucht, weniger Fleisch zu essen.', solution: 'richtig', explanationDe: 'Er isst nur noch am Wochenende Fleisch und unter der Woche vegetarisch.', explanationAr: 'صحيح: يأكل اللحم في عطلة نهاية الأسبوع فقط.' },
          { number: 44, statement: 'Sprecherin 4 verzichtet vollständig auf Süßigkeiten.', solution: 'falsch', explanationDe: 'Sie gönnt sich nachmittags durchaus mal ein Stück dunkle Schokolade.', explanationAr: 'خطأ: تتناول أحياناً قطعة شوكولاتة داكنة.' },
          { number: 45, statement: 'Sprecher 5 kauft sein Obst und Gemüse am liebsten auf dem Wochenmarkt.', solution: 'richtig', explanationDe: 'Er geht jeden Samstagmorgen auf den Wochenmarkt, weil die Ware dort am frischesten ist.', explanationAr: 'صحيح: يشتري الفواكه والخضار من السوق الأسبوعي يوم السبت.' },
        ],
        transcript: [
          { number: 41, speaker: 'Sprecher 1', text: 'Damit ich im Büro nicht ständig Fast Food esse, koche ich abends einfach eine doppelte Portion und nehme mir den Rest in einer Dose für den nächsten Mittag mit.' },
          { number: 42, speaker: 'Sprecherin 2', text: 'Unsere Firmenkantine ist leider in einem anderen Gebäude ziemlich weit weg. Deshalb hole ich mir in der Mittagspause meistens einen frischen Salat oder ein Vollkornbrot beim Bäcker nebenan.' },
          { number: 43, speaker: 'Sprecher 3', text: 'Früher gab es bei mir fast täglich Wurst oder Fleisch. Seit einem Jahr esse ich von Montag bis Freitag vegetarisch und nur noch am Wochenende mal ein gutes Stück Fleisch.' },
          { number: 44, speaker: 'Sprecherin 4', text: 'Ich halte nichts von strengen Verboten. Ich koche gesund, aber nachmittags zum Kaffee gönne ich mir trotzdem gern ein oder zwei Stücke dunkle Schokolade.' },
          { number: 45, speaker: 'Sprecher 5', text: 'Samstagmorgens gehe ich immer mit einem großen Korb auf den Wochenmarkt. Das Obst und Gemüse dort schmeckt viel intensiver und hält sich länger als aus dem Supermarkt.' },
        ],
      },
      teil2: {
        instructionDe: 'Sie hören ein Radio-Interview mit einer Schlafmedizinerin. Entscheiden Sie: richtig (+) oder falsch (-)?',
        instructionAr: 'استمع لمقابلة إذاعية مع طبيبة مختصة بالنوم وحدد صحيح (+) أم خطأ (-).',
        interviewTitleDe: 'Radio-Interview: Endlich wieder gut schlafen — Tipps aus der Schlafforschung',
        items: [
          { number: 46, statement: 'Dr. Bergmann leitet eine Schlafambulanz in München.', solution: 'richtig', explanationDe: 'Sie wird als Leiterin der Schlafambulanz in München vorgestellt.', explanationAr: 'صحيح: تدير عيادة النوم في ميونخ.' },
          { number: 47, statement: 'Jeder erwachsene Mensch braucht exakt acht Stunden Schlaf.', solution: 'falsch', explanationDe: 'Das Schlafbedürfnis ist individuell und liegt meistens zwischen sechs und neun Stunden.', explanationAr: 'خطأ: حاجة النوم تختلف من شخص لآخر بين 6 و9 ساعات.' },
          { number: 48, statement: 'Feste Aufstehzeiten helfen dem Körper, einen guten Rhythmus zu finden.', solution: 'richtig', explanationDe: 'Regelmäßige Schlaf- und Aufstehzeiten sind ihr wichtigster Tipp.', explanationAr: 'صحيح: الاستيقاظ في وقت ثابت يساعد الجسم على تنظيم إيقاعه.' },
          { number: 49, statement: 'Ein sehr warmes Schlafzimmer fördert tiefen Schlaf.', solution: 'falsch', explanationDe: 'Ideal sind eher kühle Temperaturen zwischen 16 und 18 Grad.', explanationAr: 'خطأ: درجة الحرارة المثالية باردة نسبياً بين 16 و18 درجة.' },
          { number: 50, statement: 'Kaffee am späten Nachmittag kann bei vielen Menschen das Einschlafen erschweren.', solution: 'richtig', explanationDe: 'Koffein wirkt mehrere Stunden nach; sie empfiehlt nach 15 Uhr keinen Kaffee mehr.', explanationAr: 'صحيح: تنصح بتجنب القهوة بعد الساعة الثالثة عصراً.' },
          { number: 51, statement: 'Intensiver Sport kurz vor dem Zubettgehen macht sofort schläfrig.', solution: 'falsch', explanationDe: 'Starker Sport spät abends regt den Kreislauf an; besser ist Bewegung am Nachmittag.', explanationAr: 'خطأ: الرياضة الشديدة قبل النوم تنشّط الدورة الدموية وتؤخر النوم.' },
          { number: 52, statement: 'Wenn man nachts lange wach liegt, sollte man kurz aufstehen und etwas Ruhiges tun.', solution: 'richtig', explanationDe: 'Statt sich im Bett zu ärgern, hilft ruhiges Lesen bei gedimmtem Licht.', explanationAr: 'صحيح: يُنصح بالنهوض وقراءة شيء هادئ بدل التقلب في السرير.' },
          { number: 53, statement: 'Ein kurzer Mittagsschlaf von 15 bis 20 Minuten ist meistens unproblematisch.', solution: 'richtig', explanationDe: 'Ein Powernap bis 20 Minuten erfrischt, ohne den Nachtschlaf zu stören.', explanationAr: 'صحيح: قيلولة قصيرة بين 15 و20 دقيقة مفيدة ولا تؤثر سلباً.' },
          { number: 54, statement: 'Bei Schlafproblemen sollte man sofort Schlafmittel aus der Apotheke einnehmen.', solution: 'falsch', explanationDe: 'Sie warnt vor schneller Selbstmedikation und rät erst zu Routinen oder ärztlicher Abklärung.', explanationAr: 'خطأ: تحذر من تناول الحبوب المنومة بسرعة دون استشارة طبية.' },
          { number: 55, statement: 'Dauern Schlafstörungen länger als einen Monat an, sollte man einen Arzt aufsuchen.', solution: 'richtig', explanationDe: 'Bei anhaltenden Beschwerden über vier Wochen empfiehlt sie den Besuch beim Hausarzt.', explanationAr: 'صحيح: إذا استمرت المشكلة أكثر من شهر يجب مراجعة الطبيب.' },
        ],
        transcript: [
          { speaker: 'Moderator', text: 'Guten Abend! Millionen Menschen liegen nachts wach. Zu Gast ist heute Dr. Katja Bergmann, Leiterin der Schlafambulanz in München. Frau Dr. Bergmann, stimmt es eigentlich, dass jeder Mensch genau acht Stunden schlafen muss?' },
          { speaker: 'Dr. Bergmann', text: 'Nein, das ist ein Mythos. Manche fühlen sich nach sechseinhalb Stunden topfit, andere brauchen achteinhalb oder neun Stunden. Entscheidend ist, dass Sie tagsüber wach und leistungsfähig sind.' },
          { speaker: 'Moderator', text: 'Was ist der wirksamste Tipp für erholsamen Schlaf?' },
          { speaker: 'Dr. Bergmann', text: 'Ein regelmäßiger Rhythmus! Wenn Sie möglichst jeden Tag zur gleichen Zeit aufstehen, stellt sich Ihre innere Uhr perfekt darauf ein. Außerdem sollte das Schlafzimmer angenehm kühl sein — ideal sind 16 bis 18 Grad.' },
          { speaker: 'Moderator', text: 'Wie sieht es mit Kaffee und Sport am Abend aus?' },
          { speaker: 'Dr. Bergmann', text: 'Koffein bleibt lange im Körper; wer empfindlich ist, sollte nach 15 Uhr keinen Kaffee mehr trinken. Und auch beim Sport gilt: Bewegung ist super für den Schlaf, aber sehr anstrengendes Training direkt vor dem Bett pusht den Kreislauf zu stark.' },
          { speaker: 'Moderator', text: 'Was mache ich, wenn ich nachts aufwache und nicht mehr einschlafen kann?' },
          { speaker: 'Dr. Bergmann', text: 'Bleiben Sie nicht stundenlang wütend im Bett liegen und schauen Sie nicht auf die Uhr. Stehen Sie lieber kurz auf, lesen Sie bei warmem, schwachem Licht ein paar Seiten und legen Sie sich erst wieder hin, wenn die Müdigkeit kommt.' },
          { speaker: 'Moderator', text: 'Schadet ein Mittagsschlaf?' },
          { speaker: 'Dr. Bergmann', text: 'Solange er kurz bleibt — etwa 15 bis 20 Minuten am frühen Nachmittag — schadet er überhaupt nicht, sondern gibt frische Energie.' },
          { speaker: 
            'Moderator', text: 'Und ab wann sollte man professionelle Hilfe suchen?' },
          { speaker: 'Dr. Bergmann', text: 'Greifen Sie bitte nicht sofort auf eigene Faust zu Schlafmitteln. Wenn die Schlafprobleme länger als vier Wochen anhalten und den Alltag belasten, sprechen Sie unbedingt mit Ihrer Hausärztin oder Ihrem Hausarzt.' },
        ],
      },
      teil3: {
        instructionDe: 'Sie hören fünf kurze Durchsagen oder Nachrichten rund um Gesundheit & Sport. Richtig (+) oder falsch (-)?',
        instructionAr: 'استمع لخمس رسائل قصيرة حول الصحة والرياضة وحدد صحيح (+) أم خطأ (-).',
        items: [
          { number: 56, statement: 'Das Fitnessstudio öffnet am Feiertag erst um 10 Uhr.', solution: 'richtig', explanationDe: 'Am kommenden Feiertag ist das Studio von 10 bis 18 Uhr geöffnet.', explanationAr: 'صحيح: يفتح النادي في يوم العطلة الساعة العاشرة صباحاً.' },
          { number: 57, statement: 'Die Apotheke am Markt hat heute Nacht keinen Notdienst.', solution: 'falsch', explanationDe: 'Die Markt-Apotheke hat heute ab 20 Uhr durchgehend Notdienst.', explanationAr: 'خطأ: الصيدلية لديها مناوبة ليلية طوال الليل.' },
          { number: 58, statement: 'Der Yogakurs am Dienstag findet in einem anderen Raum statt.', solution: 'richtig', explanationDe: 'Wegen Bodenarbeiten findet der Kurs im Gymnastikraum B im Erdgeschoss statt.', explanationAr: 'صحيح: نُقلت الحصة إلى القاعة B في الطابق الأرضي.' },
          { number: 59, statement: 'Herr Al-Ali soll vor der Blutuntersuchung ein großes Frühstück essen.', solution: 'falsch', explanationDe: 'Er soll bitte nüchtern kommen und nur stilles Wasser trinken.', explanationAr: 'خطأ: يجب أن يأتي صائماً عن الطعام ويشرب الماء فقط.' },
          { number: 60, statement: 'Im Freibad ist das Wasser heute 24 Grad warm.', solution: 'richtig', explanationDe: 'Die Durchsage nennt 24 Grad Wassertemperatur und freien Eintritt für Kinder unter 6 Jahren.', explanationAr: 'صحيح: درجة حرارة الماء اليوم 24 درجة مئوية.' },
        ],
        transcript: [
          { number: 56, contextDe: 'Ansage im Fitnessstudio', text: 'Liebe Mitglieder, bitte denken Sie an unsere geänderten Öffnungszeiten am kommenden Feiertag: Wir öffnen erst um 10 Uhr morgens und schließen um 18 Uhr.' },
          { number: 57, contextDe: 'Telefonansage Apotheke', text: 'Guten Abend, hier ist die Apotheke am Markt. Heute Nacht ab 20 Uhr übernehmen wir für unseren Stadtteil den ärztlichen Apotheken-Notdienst. Bitte klingeln Sie am Nachtschalter.' },
          { number: 58, contextDe: 'Nachricht des Sportvereins', text: 'Hallo liebe Yogagruppe, wegen Reparaturarbeiten im großen Saal findet unser Kurs am Dienstag um 18:30 Uhr ausnahmsweise im Gymnastikraum B im Erdgeschoss statt.' },
          { number: 59, contextDe: 'Anruf der Hausarztpraxis', text: 'Guten Tag, Herr Al-Ali, hier ist die Praxis Dr. Sommer. Kleine Erinnerung für Ihre Blutuntersuchung morgen um 8 Uhr: Bitte kommen Sie nüchtern, essen Sie vorher nichts und trinken Sie nur ein Glas stilles Wasser.' },
          { number: 60, contextDe: 'Durchsage im Freibad', text: 'Herzlich willkommen im Sommerbad! Die aktuelle Wassertemperatur im Schwimmerbecken beträgt angenehme 24 Grad. Wir wünschen Ihnen einen erholsamen Badetag!' },
        ],
      },
    },
    schreiben: {
      instructionDe:
        'Ihr Freund möchte gesünder leben und bittet Sie in einer E-Mail um Tipps. Antworten Sie ihm (ca. 120–150 Wörter) und gehen Sie auf alle vier Punkte ein.',
      instructionAr:
        'يريد صديقك اتباع نمط حياة أكثر صحة وطلب نصيحتك عبر البريد. اكتب له رداً (120–150 كلمة) يشمل النقاط الأربع.',
      promptTitleDe: 'Tipps für einen gesünderen Alltag & gemeinsamer Sport',
      receivedMessageDe:
        'Hi! In den letzten Monaten fühle ich mich oft müde und habe kaum noch Sport gemacht. Du lebst ja ziemlich gesund und bist immer fit. Kannst du mir ein paar Tipps geben, wie ich wieder mehr Bewegung und besseres Essen in meinen Alltag bringen kann? Liebe Grüße, Jonas',
      guidingPoints: [
        { de: 'Zeigen Sie Verständnis für seine Situation und ermutigen Sie ihn.', ar: 'أظهر تفهماً لوضعه وشجّعه على البدء.' },
        { de: 'Geben Sie zwei konkrete Tipps für gesündere Ernährung im Alltag.', ar: 'قدّم نصيحتين عمليتين للتغذية الصحية اليومية.' },
        { de: 'Erzählen Sie, welchen Sport Sie selbst machen und wie er Ihnen hilft.', ar: 'احكِ له عن الرياضة التي تمارسها وكيف تساعدك.' },
        { de: 'Schlagen Sie ein gemeinsames Training am Wochenende vor.', ar: 'اقترح تدريباً مشتركاً في عطلة نهاية الأسبوع.' },
      ],
      redemittel: [
        { de: 'Ich kann dich sehr gut verstehen — mir ging es früher genauso!', ar: 'أستطيع تفهمك تماماً، فقد مررت بنفس التجربة سابقاً!' },
        { de: 'Wichtig ist, dass man mit kleinen Schritten beginnt.', ar: 'المهم أن يبدأ الإنسان بخطوات صغيرة.' },
        { de: 'Mir hilft es enorm, zweimal pro Woche abends zu joggen oder Fahrrad zu fahren.', ar: 'يساعدني كثيراً الجري أو ركوب الدراجة مرتين أسبوعياً.' },
        { de: 'Wie wäre es, wenn wir am Sonntagmorgen zusammen eine Runde im Park laufen?', ar: 'ما رأيك لو ركضنا معاً صباح الأحد في الحديقة؟' },
      ],
      modelLetterDe: `Lieber Jonas,

vielen Dank für deine Nachricht! Ich kann dich total gut verstehen, denn nach langen Arbeitstagen geht es mir manchmal genauso. Das Wichtigste ist, dass du jetzt etwas verändern willst — und mit kleinen Schritten schaffst du das ganz sicher!

Beim Essen helfen mir zwei einfache Dinge: Erstens koche ich abends oft eine größere Portion mit viel frischem Gemüse und nehme den Rest am nächsten Tag mit zur Arbeit. Zweitens habe ich immer eine große Wasserflasche auf dem Schreibtisch stehen, damit ich genug trinke und weniger Lust auf Süßigkeiten habe.

Ich selbst gehe zweimal pro Woche im Stadtpark joggen und fahre fast alle kurzen Wege mit dem Fahrrad. Seitdem bin ich abends viel entspannter und schlafe deutlich besser.

Wie wäre es, wenn wir am kommenden Sonntag um 10 Uhr zusammen eine lockere Runde im Park laufen? Danach können wir noch einen frischen Orangensaft trinken!

Sag mir einfach Bescheid, ob es dir passt.

Liebe Grüße
Rami`,
      modelLetterAr: `عزيزي يوناس،

شكراً على رسالتك! أتفهمك تماماً، فبعد أيام العمل الطويلة أشعر أحياناً بنفس الشيء. الأهم أنك قررت التغيير الآن، وبخطوات صغيرة ستنجح بكل تأكيد!

في التغذية يساعدني أمران بسيطان: أولاً أطبخ مساءً كمية أكبر مع خضار طازجة وآخذ الباقي للعمل في اليوم التالي، وثانياً أضع زجاجة ماء دائماً على مكتبي لأشرب ما يكفي وأقلل الحلويات.

أنا أمارس الجري مرتين أسبوعياً في الحديقة وأستخدم الدراجة للمشاوير القصيرة، ومنذ ذلك الحين أشعر بهدوء أكبر وأنام بشكل أفضل.

ما رأيك أن نركض معاً جولة خفيفة يوم الأحد القادم الساعة العاشرة في الحديقة ثم نشرب عصيراً طازجاً؟

أخبرني إن كان الوقت يناسبك!
تحياتي
رامي`,
    },
    sprechen: {
      teil1: {
        titleDe: 'Teil 1: Kontaktaufnahme (Sich kennenlernen)',
        taskDe: 'Sprechen Sie mit Ihrer Partnerin / Ihrem Partner über Alltag, Hobbys, Sport und wie Sie sich nach einem langen Tag entspannen.',
        taskAr: 'تحدث مع شريكك عن الحياة اليومية والرياضة وكيف تسترخي بعد يوم طويل.',
        topics: [
          { de: 'Vorstellung (Name, Wohnort, Tätigkeit)', ar: 'التعريف بالنفس' },
          { de: 'Sportarten & Bewegung im Alltag', ar: 'الرياضة والحركة اليومية' },
          { de: 'Lieblingsessen & Kochen', ar: 'الطعام المفضل والطبخ' },
          { de: 'Entspannung am Wochenende', ar: 'الاسترخاء في عطلة نهاية الأسبوع' },
        ],
        redemittel: [
          { de: 'Nach einem langen Tag entspanne ich mich am besten bei einem Spaziergang.', ar: 'بعد يوم طويل أسترخي بأفضل شكل من خلال نزهة مشي.' },
          { de: 'Kochst du lieber selbst oder gehst du gern ins Restaurant?', ar: 'هل تفضل الطبخ بنفسك أم الذهاب إلى المطعم؟' },
        ],
        sampleDialogue: [
          { speaker: 'Teilnehmer/in A', text: 'Hallo, ich bin Huda und wohne in Leipzig. Ich koche sehr gern frische mediterrane Gerichte und gehe zweimal pro Woche schwimmen. Und du?' },
          { speaker: 'Teilnehmer/in B', text: 'Ich heiße Daniel. Ich spiele am liebsten Fußball mit Freunden und fahre jeden Tag mit dem Rad zur Arbeit.' },
        ],
      },
      teil2: {
        titleDe: 'Teil 2: Über ein Thema sprechen',
        topicDe: 'Fitnessstudio oder Sport draußen in der Natur?',
        topicAr: 'النادي الرياضي أم ممارسة الرياضة في الطبيعة؟',
        statementA: {
          person: 'Timo (28, Informatiker)',
          quote: 'Im Fitnessstudio kann ich bei jedem Wetter trainieren, auch spätabends im Winter. Außerdem zeigen mir die Trainer genau, wie ich die Geräte richtig nutze.',
        },
        statementB: {
          person: 'Miriam (34, Lehrerin)',
          quote: 'Nach einem Tag in geschlossenen Räumen brauche ich frische Luft! Joggen im Wald oder Radfahren am Fluss kostet nichts und macht meinen Kopf sofort frei.',
        },
        guidingQuestions: [
          'Stellen Sie die Meinung auf Ihrer Karte kurz vor.',
          'Welche Erfahrungen haben Sie selbst mit Sport gemacht?',
          'Was empfehlen Sie Menschen, die wenig Zeit für Sport haben?',
        ],
        redemittel: [
          { de: 'Ein klarer Vorteil der Natur ist, dass es kostenlos ist und man frische Luft bekommt.', ar: 'الميزة الواضحة للطبيعة أنها مجانية وتوفر هواءً نقياً.' },
          { de: 'Im Winter finde ich jedoch ein Fitnessstudio sehr praktisch.', ar: 'لكن في الشتاء أجد النادي الرياضي عملياً جداً.' },
        ],
        sampleDialogue: [
          { speaker: 'Teilnehmer/in A', text: 'Timo bevorzugt das Fitnessstudio, weil er wetterunabhängig trainieren kann. Das verstehe ich gut, besonders wenn es im Winter früh dunkel wird.' },
          { speaker: 'Teilnehmer/in B', text: 'Miriam trainiert lieber draußen an der frischen Luft, weil es nichts kostet. Ich mache im Sommer gern Sport im Park und im Winter drinnen.' },
        ],
      },
      teil3: {
        titleDe: 'Teil 3: Gemeinsam etwas planen',
        scenarioDe: 'Sie möchten am Sonntag mit einer Gruppe von Freunden eine gesunde Radtour mit Picknick organisieren. Planen Sie den Ausflug gemeinsam.',
        scenarioAr: 'تريدان تنظيم رحلة دراجات صحية مع نزهة طعام يوم الأحد مع مجموعة أصدقاء. خططا للرحلة معاً.',
        planningPoints: [
          { de: 'Route, Startzeit und Treffpunkt', ar: 'المسار، وقت الانطلاق ونقطة التجمع' },
          { de: 'Gesundes Picknick & Getränke', ar: 'طعام النزهة الصحي والمشروبات' },
          { de: 'Fahrräder (auch für Freunde ohne eigenes Rad)', ar: 'الدراجات (بما في ذلك للأصدقاء بدون دراجة)' },
          { de: 'Schlechtwetter-Plan', ar: 'خطة بديلة في حال سوء الطقس' },
        ],
        redemittel: [
          { de: 'Wollen wir um 9:30 Uhr am Hauptbahnhof starten und am Fluss entlangfahren?', ar: 'هل نبدأ الساعة 9:30 من المحطة الرئيسية ونسير بمحاذاة النهر؟' },
          { de: 'Für das Picknick mache ich gern einen Nudelsalat und bringe frisches Obst mit.', ar: 'للنزهة أعدّ بكل سرور سلطة معكرونة وأحضر فواكه طازجة.' },
        ],
        sampleDialogue: [
          { speaker: 'Teilnehmer/in A', text: 'Lass uns die Radtour für Sonntag planen! Ich schlage vor, wir treffen uns um 10 Uhr am Stadtpark und fahren 15 Kilometer bis zum See.' },
          { speaker: 'Teilnehmer/in B', text: 'Perfekt, das schaffen alle gut! Ich bringe Wasser, Äpfel und Vollkornbrötchen mit. Und falls es regnet, gehen wir stattdessen zusammen ins Hallenbad.' },
        ],
      },
    },
  },

  // ============================================================================
  // SET 04 — Reisen, Mobilität & Umwelt
  // ============================================================================
  {
    id: 'b1-spezial-set-04',
    setNumber: 4,
    code: 'B1-SP-04',
    titleDe: 'Set 04 · Reisen, Mobilität & Umwelt',
    titleAr: 'المجموعة 04 · السفر، التنقل والبيئة',
    themeTag: 'Reisen & Umwelt',
    isFreeForGuests: false,
    writtenDurationMinutes: 90,
    hoerenDurationMinutes: 30,
    schreibenDurationMinutes: 30,
    lesen1: {
      instructionDe:
        'Lesen Sie zuerst die fünf Texte und ordnen Sie jedem Text die passende Überschrift (a–j) zu.',
      instructionAr: 'اقرأ النصوص الخمسة ثم اختر العنوان الأنسب لكل نص من (a–j).',
      headings: {
        a: 'Nachtzüge durch Europa erleben ein starkes Comeback',
        b: 'Mehrwegbecher in Cafés sparen Millionen Pappbecher',
        c: 'Urlaub auf dem Bauernhof wird bei Stadtfamilien immer beliebter',
        d: 'Wie Carsharing Parkplatzprobleme in Großstädten lindert',
        e: 'Neue Sicherheitskontrollen an deutschen Flughäfen',
        f: 'Kleidertauschpartys setzen ein Zeichen gegen Wegwerfmode',
        g: 'Städte pflanzen mehr Bäume gegen Sommerhitze',
        h: 'Wanderwege in den Alpen erhalten neue digitale Wegweiser',
        i: 'Warum immer mehr Menschen allein in den Urlaub fahren',
        j: 'Wochenendtickets für Bus und Bahn werden im Herbst günstiger',
      },
      texts: [
        {
          number: 1,
          paragraphs: [
            'Abends in München oder Berlin einsteigen und morgens ausgeruht in Wien, Zürich oder Venedig ankommen: Immer mehr Reisende entscheiden sich aus Klimaschutzgründen gegen Kurzstreckenflüge und buchen stattdessen einen Schlaf- oder Liegewagen. Bahngesellschaften bauen deshalb neue moderne Nachtzugverbindungen aus.',
          ],
          solution: 'a',
          explanationDe: 'Immer mehr Reisende nutzen wieder Nachtzüge durch Europa statt Kurzstreckenflügen (Überschrift a).',
          explanationAr: 'تشهد القطارات الليلية في أوروبا عودة قوية كبديل صديق للبيئة عن الطيران القصير (العنوان a).',
        },
        {
          number: 2,
          paragraphs: [
            'Früher landeten unzählige Einweg-Kaffeebecher nach wenigen Minuten im Straßenmüll. Seit Restaurants und Bäckereien auch wiederverwendbare Pfandbecher anbieten müssen, nutzen immer mehr Kundinnen und Kunden dieses System oder bringen ihren eigenen Thermobecher mit. Umweltverbände berichten bereits von deutlich weniger Müll in den Innenstädten.',
          ],
          solution: 'b',
          explanationDe: 'Durch Mehrweg- und Pfandbecher werden enorme Mengen an Einwegmüll eingespart (Überschrift b).',
          explanationAr: 'الأكواب القابلة لإعادة الاستخدام توفر ملايين الأكواب الورقية وتقلل النفايات (العنوان b).',
        },
        {
          number: 3,
          paragraphs: [
            'Ein eigenes Auto steht statistisch gesehen über zwanzig Stunden am Tag ungenutzt am Straßenrand. In vielen Wohnvierteln teilen sich Nachbarinnen und Nachbarn deshalb Fahrzeuge über Carsharing-Anbieter und zahlen nur dann, wenn sie wirklich fahren. Studien zeigen, dass ein geteiltes Auto im Schnitt acht bis zehn private Pkw ersetzt und so wertvollen Raum schafft.',
          ],
          solution: 'd',
          explanationDe: 'Carsharing ersetzt mehrere private Autos und entlastet die Parkplatzsituation in Städten (Überschrift d).',
          explanationAr: 'مشاركة السيارات تقلل الحاجة للسيارات الخاصة وتخفف أزمة المواقف (العنوان d).',
        },
        {
          number: 4,
          paragraphs: [
            'In vielen Kleiderschränken hängen Jacken, Hemden oder Kleider, die kaum getragen wurden. Bei immer mehr lokalen Tauschbörsen bringen Teilnehmende bis zu fünf gut erhaltene Kleidungsstücke mit und dürfen sich im Gegenzug genauso viele neue Lieblingsteile aussuchen — völlig kostenlos und nachhaltig.',
          ],
          solution: 'f',
          explanationDe: 'Kleidertauschpartys bieten eine nachhaltige Alternative zu ständig neu gekaufter Mode (Überschrift f).',
          explanationAr: 'حفلات تبادل الملابس تقدم بديلاً مستداماً ومجانياً ضد الاستهلاك المفرط (العنوان f).',
        },
        {
          number: 5,
          paragraphs: [
            'Während heiße Sommertage auf versiegelten Plätzen kaum auszuhalten sind, kann ein einziger großer Laubbaum die Temperatur in seiner Umgebung um mehrere Grad senken. Zahlreiche Kommunen legen deshalb neue kleine Parkflächen an und pflanzen hitzeresistente Baumarten entlang von Hauptstraßen und Schulhöfen.',
          ],
          solution: 'g',
          explanationDe: 'Kommunen pflanzen mehr Bäume, um Städte an heißen Sommertagen abzukühlen (Überschrift g).',
          explanationAr: 'تزرع المدن المزيد من الأشجار للتخفيف من حرارة الصيف (العنوان g).',
        },
      ],
    },
    lesen2: {
      instructionDe:
        'Lesen Sie den folgenden Artikel und lösen Sie die Aufgaben 6 bis 10 (a, b oder c).',
      instructionAr: 'اقرأ المقال التالي وأجب عن الأسئلة 6–10 باختيار (a أو b أو c).',
      articleTitle: 'Urlaub vor der Haustür: Warum viele Deutsche die eigene Region neu entdecken',
      articleSubtitle: 'Weniger Reisestress, nachhaltige Erholung und überraschende Lieblingsorte',
      paragraphs: [
        'Früher bedeutete ein richtiger Sommerurlaub für viele Menschen vor allem eines: möglichst weit wegfliegen, am liebsten ans Mittelmeer oder in ferne Länder. In den letzten Jahren lässt sich jedoch ein spürbarer Wandel beobachten. Immer mehr Familien, Paare und junge Reisende verbringen ihre freien Tage in Deutschland oder in direkt angrenzenden Nachbarländern — oft mit dem Zug statt mit dem Flugzeug.',
        'Ein wesentlicher Grund dafür sind die gestiegenen Kosten für Flüge und Hotels in klassischen Feriengebieten. Wer eine vierköpfige Familie hat, merkt schnell, wie teuer Flugtickets in den Schulferien geworden sind. Gleichzeitig spielen lange Wartezeiten an Flughäfen, Verspätungen und das wachsende Bewusstsein für den Klimaschutz eine immer größere Rolle bei der Urlaubsplanung.',
        'Reiseveranstalter und regionale Tourismusbüros reagieren kreativ auf diesen Trend. Statt großer Hotelanlagen entstehen kleine Ferienhäuser aus Holz, gemütliche Campingplätze an Seen und geführte Naturwanderungen. Besonders gefragt sind sogenannte Aktivurlaube, bei denen man tagsüber Kanu fährt, wandert oder historische Altstädte besichtigt und abends regionale Küche genießt.',
        'Auch die Familie Keller aus Köln entschied sich in diesem Sommer erstmals gegen eine Flugreise und fuhr stattdessen mit der Bahn in den Schwarzwald. „Unsere Kinder waren zuerst enttäuscht, weil es nicht ans Meer ging“, erzählt Mutter Sandra Keller. „Aber schon nach zwei Tagen im Wald, beim Schwimmen im Bergsee und auf der Sommerrodelbahn wollten sie gar nicht mehr nach Hause.“',
        'Tourismusforscher glauben allerdings nicht, dass Fernreisen komplett verschwinden werden. Viele Menschen träumen weiterhin davon, andere Kontinente kennenzulernen. Wahrscheinlicher ist eine neue Balance: seltener, aber dafür länger in die Ferne fliegen — und zwischendurch erholsame Kurzurlaube direkt in der eigenen Region genießen.',
      ],
      questions: [
        {
          number: 6,
          question: 'Welchen Trend beschreibt der erste Absatz?',
          options: {
            a: 'Immer mehr Menschen machen gar keinen Urlaub mehr.',
            b: 'Viele verbringen ihren Urlaub näher am Wohnort und reisen öfter mit dem Zug.',
            c: 'Flugreisen ans Mittelmeer sind deutlich billiger geworden.',
          },
          solution: 'b',
          evidenceQuote:
            'Immer mehr Familien, Paare und junge Reisende verbringen ihre freien Tage in Deutschland oder in direkt angrenzenden Nachbarländern — oft mit dem Zug statt mit dem Flugzeug.',
          explanationDe: 'Absatz 1 beschreibt Urlaub in Deutschland/Nachbarländern mit dem Zug.',
          explanationAr: 'يتجه المزيد من المسافرين لقضاء عطلتهم في ألمانيا أو الدول المجاورة بالقطار.',
        },
        {
          number: 7,
          question: 'Welche Gründe sprechen laut Absatz 2 gegen Flugreisen in den Ferien?',
          options: {
            a: 'Hohe Preise, Wartezeiten am Flughafen und Klimaschutz.',
            b: 'Zu wenige Flugverbindungen im Sommer.',
            c: 'Mangelnde Sprachkenntnisse im Ausland.',
          },
          solution: 'a',
          evidenceQuote:
            'Gleichzeitig spielen lange Wartezeiten an Flughäfen, Verspätungen und das wachsende Bewusstsein für den Klimaschutz eine immer größere Rolle',
          explanationDe: 'Absatz 2 nennt gestiegene Flug-/Hotelpreise, Wartezeiten, Verspätungen und Klimaschutz.',
          explanationAr: 'ارتفاع الأسعار، أوقات الانتظار الطويلة في المطارات، والوعي بحماية المناخ.',
        },
        {
          number: 8,
          question: 'Welche Angebote sind beim Urlaub in der Region besonders beliebt?',
          options: {
            a: 'Große Einkaufszentren und Freizeitparks.',
            b: 'Aktivurlaube mit Natur, Bewegung und regionalem Essen.',
            c: 'All-inclusive-Hotels mit Abendshows.',
          },
          solution: 'b',
          evidenceQuote:
            'Besonders gefragt sind sogenannte Aktivurlaube, bei denen man tagsüber Kanu fährt, wandert oder historische Altstädte besichtigt und abends regionale Küche genießt.',
          explanationDe: 'Absatz 3 beschreibt Aktivurlaube mit Kanu, Wandern, Altstädten und regionaler Küche.',
          explanationAr: 'العطلات النشطة مثل التجديف والمشي وزيارة المدن التاريخية والطعام المحلي.',
        },
        {
          number: 9,
          question: 'Wie gefiel den Kindern von Familie Keller der Urlaub im Schwarzwald?',
          options: {
            a: 'Sie blieben die ganze Woche enttäuscht.',
            b: 'Anfangs waren sie enttäuscht, später waren sie begeistert.',
            c: 'Sie wollten wegen des Wetters früher abreisen.',
          },
          solution: 'b',
          evidenceQuote:
            'Aber schon nach zwei Tagen im Wald, beim Schwimmen im Bergsee und auf der Sommerrodelbahn wollten sie gar nicht mehr nach Hause.',
          explanationDe: 'Nach anfänglicher Enttäuschung wollten sie gar nicht mehr nach Hause (Absatz 4).',
          explanationAr: 'في البداية شعروا بخيبة أمل لكن بعد يومين أحبوا المكان ولم يرغبوا بالعودة.',
        },
        {
          number: 10,
          question: 'Was erwarten Tourismusforscher für die Zukunft?',
          options: {
            a: 'Fernreisen werden in wenigen Jahren komplett verboten.',
            b: 'Menschen kombinieren seltenere Fernreisen mit häufigeren regionalen Kurzurlauben.',
            c: 'Niemand wird mehr ins Ausland reisen wollen.',
          },
          solution: 'b',
          evidenceQuote:
            'seltener, aber dafür länger in die Ferne fliegen — und zwischendurch erholsame Kurzurlaube direkt in der eigenen Region genießen',
          explanationDe: 'Absatz 5 prognostiziert eine neue Balance aus selteneren Fernreisen und regionalen Kurzurlauben.',
          explanationAr: 'يتوقع الباحثون توازناً بين رحلات بعيدة أقل عدداً وعطلات قصيرة قريبة.',
        },
      ],
    },
    lesen3: {
      instructionDe:
        'Ordnen Sie jeder Situation (11–20) die passende Anzeige (a–l) zu. Wenn keine Anzeige passt, wählen Sie X.',
      instructionAr: 'طابق كل موقف (11–20) بالإعلان المناسب (a–l) أو اختر X.',
      notices: [
        { key: 'a', title: 'Deutschlandticket & Abo-Beratung', text: 'Fahren Sie deutschlandweit mit allen Bussen und Regionalbahnen. Beratung zu Jobticket und Schüler-Ermäßigung im Mobilitätszentrum am Bahnhof.' },
        { key: 'b', title: 'Ferienwohnung im Schwarzwald (bis 5 Personen)', text: 'Gemütliche 3-Zimmer-Wohnung mit Balkon, Küche und Spielplatz am Haus. Direkt an Wanderwegen gelegen. Haustiere willkommen! Ab 75 €/Nacht.' },
        { key: 'c', title: 'Kanu-Tagestour auf der Mosel', text: 'Geführte 4-Stunden-Tour für Anfänger und Familien. Schwimmwesten, wasserdichte Tonnen und Einweisung inklusive. Jeden Samstag & Sonntag ab 10 Uhr.' },
        { key: 'd', title: 'Carsharing „StadtMobil“ — 0 € Anmeldegebühr im Mai', text: 'Über 120 Kleinwagen und Transporter an festen Stationen im Stadtgebiet. Abrechnung flexibel nach Stunden und Kilometern — ideal für Großeinkäufe oder Ausflüge.' },
        { key: 'e', title: 'Gepäckaufbewahrung & Schließfächer am Bahnhof', text: 'Lagern Sie Koffer und Rucksäcke sicher ab 4 € pro Tag, 24 Stunden zugänglich. Auch für große Fahrradtaschen geeignet.' },
        { key: 'f', title: 'Secondhand-Outdoor-Laden „Gipfelglück“', text: 'Geprüfte Wanderstiefel, Regenjacken, Rucksäcke und Zelte zu fairen Preisen. Wir kaufen auch gut erhaltene Ausrüstung an.' },
        { key: 'g', title: 'Mitfahrzentrale „Gemeinsam ans Ziel“', text: 'Günstig und klimafreundlich zwischen deutschen Großstädten reisen: Freie Plätze im Auto einfach über die App buchen oder selbst Fahrten anbieten.' },
        { key: 'h', title: 'Jugendherberge am Bodensee', text: 'Direkt am Ufer mit eigenem Badesteg, Fahrradkeller und reichhaltigem Frühstücksbuffet. Zimmer für Einzelreisende, Gruppen und Familien.' },
        { key: 'i', title: 'Umwelt-Aktionstag: Gemeinsam das Flussufer reinigen', text: 'Am Samstag 10–13 Uhr sammeln Freiwillige Müll entlang des Rheinufers. Handschuhe, Greifzangen und Mittagssuppe stellt die Stadt.' },
        { key: 'j', title: 'Sprachreise nach Spanien (2 Wochen)', text: 'Vormittags Spanischkurs in kleinen Gruppen, nachmittags Strand und Kulturprogramm in Valencia. Gastfamilie oder Apartment buchbar.' },
        { key: 'k', title: 'Werkstatt-Check „Urlaubsfit fürs Auto“', text: 'Bremsen, Reifen, Klimaanlage und Ölstand prüfen für nur 39 € vor Ihrer langen Sommerfahrt. Schnelle Termine innerhalb von 48 Stunden.' },
        { key: 'l', title: 'Reisevortrag mit Fotos: Mit dem Zug bis nach Lissabon', text: 'Donnerstag 19 Uhr in der Volkshochschule. Tipps zu Interrail-Pässen, günstigen Unterkünften und den schönsten Strecken. Eintritt frei!' },
      ],
      situations: [
        { number: 11, situation: 'Sie suchen eine Ferienwohnung in den Bergen, in die Sie auch Ihren Hund mitnehmen dürfen.', solution: 'b', explanationDe: 'Anzeige b ist eine Ferienwohnung im Schwarzwald, in der Haustiere willkommen sind.', explanationAr: 'الإعلان b شقة عطلات في الغابة السوداء ترحب بالحيوانات الأليفة.' },
        { number: 12, situation: 'Sie möchten für einen Umzug am Wochenende günstig einen kleinen Transporter stundenweise mieten.', solution: 'd', explanationDe: 'Carsharing „StadtMobil“ (Anzeige d) bietet auch Transporter mit flexibler Stundenabrechnung.', explanationAr: 'الإعلان d يوفر شاحنات نقل صغيرة بالساعة.' },
        { number: 13, situation: 'Sie brauchen eine gute Regenjacke und einen Wanderrucksack, möchten aber nicht neu kaufen.', solution: 'f', explanationDe: 'Der Secondhand-Outdoor-Laden (Anzeige f) verkauft geprüfte gebrauchte Regenjacken und Rucksäcke.', explanationAr: 'متجر المستلزمات المستعملة في الإعلان f يبيع سترات مطرية وحقائب مشي.' },
        { number: 14, situation: 'Sie möchten am Donnerstagabend kostenlos Tipps für eine lange Zugreise durch Europa bekommen.', solution: 'l', explanationDe: 'Der kostenlose Reisevortrag (Anzeige l) am Donnerstag gibt Tipps zu Interrail und Zugreisen.', explanationAr: 'المحاضرة المجانية يوم الخميس في الإعلان l تقدم نصائح للسفر بالقطار.' },
        { number: 15, situation: 'Sie möchten eine Kreuzfahrt auf einem großen Schiff durch die Karibik buchen.', solution: 'x', explanationDe: 'Keine Anzeige bietet eine Karibik-Kreuzfahrt an → X.', explanationAr: 'لا يوجد إعلان عن رحلة بحرية في الكاريبي، إذن الإجابة X.' },
        { number: 16, situation: 'Sie kommen mittags in der Stadt an und möchten Ihren Koffer für ein paar Stunden sicher abstellen.', solution: 'e', explanationDe: 'Anzeige e bietet Gepäckaufbewahrung und Schließfächer direkt am Bahnhof.', explanationAr: 'الإعلان e يوفر خزائن أمتعة آمنة في المحطة.' },
        { number: 17, situation: 'Sie möchten am Wochenende etwas für die Umwelt tun und bei einer Müllsammelaktion helfen.', solution: 'i', explanationDe: 'Anzeige i lädt am Samstag zum gemeinsamen Reinigen des Flussufers ein.', explanationAr: 'الإعلان i يدعو للمشاركة التطوعية في تنظيف ضفة النهر يوم السبت.' },
        { number: 18, situation: 'Sie fahren bald mit Ihrem Auto in den Urlaub und wollen vorher Bremsen und Klimaanlage kontrollieren lassen.', solution: 'k', explanationDe: 'Anzeige k bietet den Werkstatt-Check für Bremsen, Reifen und Klimaanlage an.', explanationAr: 'الإعلان k يقدم فحصاً شاملاً للفرامل والمكيف قبل السفر.' },
        { number: 19, situation: 'Sie möchten ein gebrauchtes Motorrad kaufen.', solution: 'x', explanationDe: 'Kein Motorrad-Verkauf in den Anzeigen → X.', explanationAr: 'لا يوجد إعلان لبيع دراجة نارية، إذن الإجابة X.' },
        { number: 20, situation: 'Sie möchten am Sonntag mit Ihrer Familie zum ersten Mal eine geführte Kanutour machen.', solution: 'c', explanationDe: 'Anzeige c bietet geführte Kanu-Tagestouren für Anfänger und Familien samstags und sonntags.', explanationAr: 'الإعلان c يوفر جولات تجديف مصحوبة بمرشد للعائلات والمبتدئين.' },
      ],
    },
    sb1: {
      instructionDe: 'Lesen Sie die Postkarte/E-Mail und wählen Sie für jede Lücke (21–30) das passende Wort (a, b oder c).',
      instructionAr: 'اقرأ الرسالة واختر الكلمة الصحيحة (a أو b أو c) لكل فراغ (21–30).',
      textTitle: 'Urlaubsgrüße aus dem Schwarzwald',
      paragraphs: [
        'Liebe Hanna,',
        'herzliche Grüße aus unserem Urlaub im Schwarzwald! Wir sind am Montag ganz entspannt [21] dem Zug angereist und wohnen in einer kleinen Ferienwohnung [22] Waldrand. Jeden Morgen weckt uns Vogelgezwitscher statt Straßenlärm — das ist einfach herrlich!',
        'Gestern haben wir eine lange Wanderung [23] einem wunderschönen Bergsee gemacht. [24] es zwischendurch kurz geregnet hat, war die Stimmung in unserer Gruppe großartig. In einer kleinen Hütte haben wir danach warmen Apfelkuchen gegessen, [25] frisch aus dem Ofen kam.',
        'Morgen möchten wir uns Fahrräder ausleihen, [26] das nächste Dorf und die alte Burg zu besichtigen. Am meisten freue ich mich darauf, [27] ich hier endlich einmal Zeit habe, mein dickes Buch zu Ende zu lesen.',
        'Am Sonntagabend kommen wir wieder [28] Hause zurück. Wenn du nächste Woche Zeit hast, zeige ich dir gern alle Fotos [29] erzähle dir von unseren Erlebnissen. Ich hoffe, dir geht es [30] gut!',
        'Alles Liebe\nDeine Layla',
      ],
      gaps: [
        { number: 21, options: { a: 'mit', b: 'durch', c: 'von' }, solution: 'a', explanationDe: 'Verkehrsmittel: „mit dem Zug“.', explanationAr: 'وسيلة المواصلات تأخذ حرف الجر mit.' },
        { number: 22, options: { a: 'im', b: 'am', c: 'zum' }, solution: 'b', explanationDe: 'Lage am Rand: „am Waldrand“ (an + dem).', explanationAr: 'على حافة الغابة: am Waldrand.' },
        { number: 23, options: { a: 'zu', b: 'in', c: 'nach' }, solution: 'a', explanationDe: 'Richtung zu einem Ort/See: „zu einem Bergsee“.', explanationAr: 'إلى بحيرة جبلية: zu einem Bergsee.' },
        { number: 24, options: { a: 'Weil', b: 'Obwohl', c: 'Damit' }, solution: 'b', explanationDe: 'Konzessiver Gegensatz (Regen vs. großartige Stimmung): „Obwohl“.', explanationAr: 'للتعبير عن التناقض (بالرغم من المطر) نستخدم Obwohl.' },
        { number: 25, options: { a: 'der', b: 'die', c: 'das' }, solution: 'a', explanationDe: 'Relativpronomen Maskulinum für „der Apfelkuchen“: „der frisch ... kam“.', explanationAr: 'كلمة Apfelkuchen مذكرة لذا نستخدم der.' },
        { number: 26, options: { a: 'um', b: 'für', c: 'damit' }, solution: 'a', explanationDe: 'Finalsatz mit Infinitiv „zu besichtigen“ → „um ... zu“.', explanationAr: 'جملة الغرض مع المصدر تتطلب um ... zu.' },
        { number: 27, options: { a: 'ob', b: 'dass', c: 'als' }, solution: 'b', explanationDe: 'Nach „darauf“ folgt hier ein dass-Satz: „darauf, dass ich ... Zeit habe“.', explanationAr: 'بعد darauf تأتي جملة فرعية تبدأ بـ dass.' },
        { number: 28, options: { a: 'nach', b: 'zu', c: 'in' }, solution: 'a', explanationDe: 'Richtung nach Hause: „nach Hause zurückkommen“.', explanationAr: 'العودة إلى المنزل تأخذ دائماً nach Hause.' },
        { number: 29, options: { a: 'aber', b: 'und', c: 'oder' }, solution: 'b', explanationDe: 'Aufzählung zweier Handlungen: „zeige Fotos und erzähle“.', explanationAr: 'للربط بين فعلين نستخدم und.' },
        { number: 30, options: { a: 'auch', b: 'noch', c: 'schon' }, solution: 'a', explanationDe: '„Ich hoffe, dir geht es auch gut!“', explanationAr: 'أتمنى أن تكوني بخير أيضاً: auch.' },
      ],
    },
    sb2: {
      instructionDe: 'Lesen Sie die folgende formelle Nachricht und wählen Sie für jede Lücke (31–40) das passende Wort aus dem Wortkasten (a–o).',
      instructionAr: 'اقرأ الرسالة الرسمية واختر لكل فراغ (31–40) الكلمة المناسبة من الصندوق (a–o).',
      textTitle: 'Reklamation / Rückfrage an eine Ferienwohnung',
      paragraphs: [
        'Sehr geehrter Herr Lindner,',
        'vom 10. bis 17. Juli haben wir Ihre Ferienwohnung „Seeblick“ gebucht und freuen uns schon sehr [31] unseren Aufenthalt. Vor unserer Abreise habe ich jedoch noch einige kurze Fragen.',
        'Da wir ohne Auto, sondern mit der Bahn anreisen, möchten wir gern wissen, [32] ein Bus direkt vom Bahnhof zu Ihrer Wohnung fährt. Unser Zug kommt voraussichtlich erst gegen 19:30 Uhr [33]. Ist eine Schlüsselübergabe um diese Uhrzeit noch [34]?',
        'Außerdem haben wir gelesen, dass im Preis Bettwäsche und Handtücher enthalten [35]. Müssen wir für unseren kleinen Sohn ein eigenes Kinderbett mitbringen [36] können Sie uns eines zur Verfügung stellen?',
        'Falls wir Fahrräder für Ausflüge nutzen möchten, gibt es im Haus einen abschließbaren Raum, in [37] man die Räder sicher abstellen kann? Den restlichen Mietbetrag werden wir, wie vereinbart, bis Ende dieser Woche [38].',
        'Vielen Dank im Voraus für Ihre [39] und freundliche [40].',
        'Mit freundlichen Grüßen\nFamilie Benomar',
      ],
      wordBank: {
        a: 'AN',
        b: 'AUF',
        c: 'DEM',
        d: 'GRÜSSE',
        e: 'HILFE',
        f: 'MÖGLICH',
        g: 'OB',
        h: 'ODER',
        i: 'SEIT',
        j: 'SIND',
        k: 'TROTZ',
        l: 'ÜBERWEISEN',
        m: 'WEIL',
        n: 'WÄHREND',
        o: 'ZU',
      },
      gaps: [
        { number: 31, solution: 'b', explanationDe: '„sich freuen auf + Akkusativ“ (Zukunft: unseren Aufenthalt).', explanationAr: 'التطلع لشيء في المستقبل يأخذ AUF.' },
        { number: 32, solution: 'g', explanationDe: 'Indirekte Ja/Nein-Frage: „wissen, ob ein Bus ... fährt“.', explanationAr: 'سؤال غير مباشر بمعنى هل: OB.' },
        { number: 33, solution: 'a', explanationDe: 'Trennbares Verb „ankommen“: „kommt ... gegen 19:30 Uhr an“.', explanationAr: 'الفعل المنفصل ankommen يتطلب AN في النهاية.' },
        { number: 34, solution: 'f', explanationDe: '„Ist eine Schlüsselübergabe ... noch möglich?“', explanationAr: 'هل التسليم لا يزال ممكناً: MÖGLICH.' },
        { number: 35, solution: 'j', explanationDe: 'Plural „Bettwäsche und Handtücher“ → „enthalten sind“.', explanationAr: 'الفاعل جمع لذا نصرف sein إلى SIND.' },
        { number: 36, solution: 'h', explanationDe: 'Alternative: „mitbringen oder können Sie ...“.', explanationAr: 'أو للتخيير: ODER.' },
        { number: 37, solution: 'c', explanationDe: 'Relativpronomen Maskulinum Dativ für „einen Raum“: „in dem man ...“.', explanationAr: 'ضمير وصل مذكر في حالة الجر: DEM.' },
        { number: 38, solution: 'l', explanationDe: 'Futur „werden wir ... überweisen“ (Infinitiv).', explanationAr: 'مع werden نضع المصدر في النهاية: ÜBERWEISEN.' },
        { number: 39, solution: 'e', explanationDe: '„Vielen Dank im Voraus für Ihre Hilfe“.', explanationAr: 'شكراً على مساعدتك: HILFE.' },
        { number: 40, solution: 'd', explanationDe: '„und freundliche Grüße“ (oder Dankesabschluss).', explanationAr: 'تحيات ودية: GRÜSSE.' },
      ],
    },
    hoeren: {
      teil1: {
        instructionDe: 'Sie hören fünf kurze Aussagen zum Thema „Umweltschutz im Alltag“. Richtig (+) oder falsch (-)?',
        instructionAr: 'استمع لخمس إفادات حول حماية البيئة اليومية وحدد صحيح (+) أم خطأ (-).',
        topicDe: 'Was tun Sie persönlich für die Umwelt?',
        items: [
          { number: 41, statement: 'Sprecherin 1 bringt beim Einkaufen immer eigene Stofftaschen mit.', solution: 'richtig', explanationDe: 'Sie vermeidet Plastiktüten und hat immer Stoffbeutel dabei.', explanationAr: 'صحيح: تحمل معها دائماً أكياس قماش عند التسوق.' },
          { number: 42, statement: 'Sprecher 2 fährt jeden Tag mit dem eigenen Auto zur Arbeit.', solution: 'falsch', explanationDe: 'Er hat sein Auto verkauft und nutzt jetzt das Deutschlandticket.', explanationAr: 'خطأ: باع سيارته ويستخدم تذكرة القطار والحافلات.' },
          { number: 43, statement: 'Sprecherin 3 achtet darauf, kaputte Kleidung zu reparieren.', solution: 'richtig', explanationDe: 'Sie näht Knöpfe an und flickt Hosen, statt sie sofort wegzuwerfen.', explanationAr: 'صحيح: تصلح ملابسها بدل رميها مباشرة.' },
          { number: 44, statement: 'Sprecher 4 lässt abends alle Elektrogeräte im Stand-by-Modus laufen.', solution: 'falsch', explanationDe: 'Er nutzt abschaltbare Steckerleisten, um Strom zu sparen.', explanationAr: 'خطأ: يطفئ الأجهزة تماماً عبر وصلات كهربائية بمفتاح.' },
          { number: 45, statement: 'Sprecherin 5 kauft Lebensmittel möglichst ohne unnötige Verpackung.', solution: 'richtig', explanationDe: 'Sie kauft lose Produkte im Unverpackt-Laden oder auf dem Markt.', explanationAr: 'صحيح: تشتري المنتجات بدون تغليف زائد.' },
        ],
        transcript: [
          { number: 41, speaker: 'Sprecherin 1', text: 'Ich habe in jeder Handtasche einen kleinen Stoffbeutel dabei. So muss ich im Supermarkt nie eine Plastiktüte kaufen und spare eine Menge Müll.' },
          { number: 42, speaker: 'Sprecher 2', text: 'Vor einem Jahr habe ich mein Auto verkauft. Mit dem Deutschlandticket komme ich super zur Arbeit, spare viel Geld und schone gleichzeitig das Klima.' },
          { number: 43, speaker: 'Sprecherin 3', text: 'Früher habe ich oft neue Kleidung gekauft. Heute kaufe ich viel bewusster ein und repariere kleine Löcher oder lose Knöpfe einfach selbst.' },
          { number: 44, speaker: 'Sprecher 4', text: 'Zu Hause haben wir überall Steckerleisten mit Schalter. Abends schalte ich Fernseher, Router und Computer komplett aus, damit kein unnötiger Strom im Stand-by verbraucht wird.' },
          { number: 45, speaker: 'Sprecherin 5', text: 'Mich ärgert der viele Plastikmüll bei Lebensmitteln. Deshalb kaufe ich Obst, Nudeln und Haferflocken am liebsten lose in eigenen Gläsern oder Stoffbeuteln.' },
        ],
      },
      teil2: {
        instructionDe: 'Sie hören ein Radio-Interview mit einem Reiseblogger über nachhaltiges Reisen mit dem Zug. Richtig (+) oder falsch (-)?',
        instructionAr: 'استمع لمقابلة مع مدوّن سفر حول السفر المستدام بالقطار وحدد صحيح (+) أم خطأ (-).',
        interviewTitleDe: 'Radio-Interview: Mit dem Zug quer durch Europa',
        items: [
          { number: 46, statement: 'Felix Weber reist seit drei Jahren ohne Flugzeug durch Europa.', solution: 'richtig', explanationDe: 'Er berichtet, dass er seit drei Jahren auf Flüge verzichtet.', explanationAr: 'صحيح: يسافر منذ ثلاث سنوات بدون طائرة.' },
          { number: 47, statement: 'Seine längste Zugreise führte ihn von Hamburg bis nach Sizilien.', solution: 'richtig', explanationDe: 'Hamburg–Sizilien nennt er als seine bisher längste Zugstrecke.', explanationAr: 'صحيح: كانت أطول رحلة له من هامبورغ إلى صقلية.' },
          { number: 48, statement: 'Er bucht seine Zugtickets immer erst am Abreisetag am Schalter.', solution: 'falsch', explanationDe: 'Er bucht mehrere Wochen im Voraus, weil Spartickets dann viel günstiger sind.', explanationAr: 'خطأ: يحجز قبل أسابيع للحصول على تذاكر التوفير الأرخص.' },
          { number: 49, statement: 'Während der Zugfahrt schreibt er oft Artikel für seinen Blog.', solution: 'richtig', explanationDe: 'Er nutzt die Fahrtzeit zum Schreiben, Lesen und Landschaft-Schauen.', explanationAr: 'صحيح: يستغل وقت الرحلة للكتابة والقراءة.' },
          { number: 50, statement: 'Er empfiehlt beim Umsteigen immer sehr knappe Zeiten von nur fünf Minuten.', solution: 'falsch', explanationDe: 'Er plant bewusst mindestens zwanzig bis dreißig Minuten Umsteigezeit ein.', explanationAr: 'خطأ: يخطط لفترة تبديل لا تقل عن 20 إلى 30 دقيقة.' },
          { number: 51, statement: 'Auf seinen Reisen hat er schon viele nette Menschen im Zug kennengelernt.', solution: 'richtig', explanationDe: 'Im Bordbistro oder Abteil kommt man leicht mit anderen Reisenden ins Gespräch.', explanationAr: 'صحيح: تعرف على الكثير من الأشخاص اللطفاء في القطار.' },
          { number: 52, statement: 'Für längere Strecken nimmt er immer zwei große Hartschalenkoffer mit.', solution: 'falsch', explanationDe: 'Er reist möglichst leicht mit nur einem Rucksack.', explanationAr: 'خطأ: يسافر بخفة بحقيبة ظهر واحدة فقط.' },
          { number: 53, statement: 'In Nachtzügen schläft Felix am liebsten im Liegewagen.', solution: 'richtig', explanationDe: 'Der Liegewagen bietet ein gutes Preis-Leistungs-Verhältnis zum Schlafen.', explanationAr: 'صحيح: يفضل عربة الأسرة المريحة في القطارات الليلية.' },
          { number: 54, statement: 'Er findet, dass Zugreisen für Familien mit Kindern völlig ungeeignet sind.', solution: 'falsch', explanationDe: 'Im Gegenteil: Kinder können im Zug herumlaufen, spielen und sind oft entspannter als im Auto.', explanationAr: 'خطأ: يرى أنها مناسبة جداً للعائلات لأن الأطفال يمكنهم الحركة واللعب.' },
          { number: 55, statement: 'Auf seinem Blog stellt er fertige Routen zum kostenlosen Herunterladen bereit.', solution: 'richtig', explanationDe: 'Am Ende nennt er seine kostenlosen Routenpläne auf der Website.', explanationAr: 'صحيح: يقدم خطط مسارات مجانية للتحميل على مدونته.' },
        ],
        transcript: [
          { speaker: 'Moderatorin', text: 'Schön, dass Sie zuhören! Unser Gast heute ist der Reiseblogger Felix Weber, der seit drei Jahren komplett ohne Flugzeug durch Europa reist. Felix, was war bisher deine längste Tour?' },
          { speaker: 'Felix', text: 'Hallo! Meine längste Reise ging von Hamburg über München und Rom bis hinunter nach Sizilien — inklusive der Zugfähre über das Meer. Das war ein unvergessliches Erlebnis!' },
          { speaker: 'Moderatorin', text: 'Viele sagen: Zugfahren ist doch viel zu teuer. Wie sparst du Geld?' },
          { speaker: 'Felix', text: 'Der wichtigste Trick ist frühes Buchen. Wer sechs bis acht Wochen vorab schaut, findet oft sehr günstige Sparpreise. Erst am Abreisetag am Schalter zu kaufen, wird dagegen wirklich teuer.' },
          { speaker: 'Moderatorin', text: 'Wird es dir auf langen Fahrten nicht langweilig?' },
          { speaker: 'Felix', text: 'Überhaupt nicht! Ich arbeite im Zug an meinen Blog-Artikeln, lese oder genieße einfach die Landschaft. Außerdem lernt man im Bordbistro super schnell interessante Leute kennen.' },
          { speaker: 'Moderatorin', text: 'Welche praktischen Tipps hast du fürs Umsteigen und Gepäck?' },
          { speaker: 'Felix', text: 'Plant unbedingt genug Puffer ein — lieber dreißig Minuten Umsteigezeit statt fünf, dann bleibt man bei Verspätungen ganz entspannt. Und nehmt wenig Gepäck mit! Ich reise immer nur mit einem leichten Rucksack. Auf sehr langen Strecken buche ich gern einen Platz im Nachtzug-Liegewagen.' },
          { speaker: 'Moderatorin', text: 'Eignet sich das auch für Familien mit Kindern?' },
          { speaker: 'Felix', text: 'Ja, absolut! Im Zug können Kinder aufstehen, malen oder ein Spiel spielen, statt stundenlang angeschnallt im Auto zu sitzen. Auf meinem Blog gibt es übrigens fertige Europa-Routen kostenlos zum Herunterladen.' },
        ],
      },
      teil3: {
        instructionDe: 'Sie hören fünf kurze Durchsagen zu Verkehr & Reisen. Richtig (+) oder falsch (-)?',
        instructionAr: 'استمع لخمس إعلانات قصيرة حول السفر والمواصلات وحدد صحيح (+) أم خطأ (-).',
        items: [
          { number: 56, statement: 'Auf der Autobahn A3 gibt es wegen einer Baustelle sechs Kilometer Stau.', solution: 'richtig', explanationDe: 'Der Verkehrsfunk meldet sechs Kilometer Stau auf der A3.', explanationAr: 'صحيح: يوجد ازدحام بطول 6 كيلومترات على الطريق السريع A3.' },
          { number: 57, statement: 'Das Bordbistro im ICE ist heute geschlossen.', solution: 'falsch', explanationDe: 'Das Bordbistro in Wagen 25 ist geöffnet und bietet warme Speisen an.', explanationAr: 'خطأ: المطعم في القطار مفتوح في العربة 25.' },
          { number: 58, statement: 'Die Buslinie 14 hält heute nicht an der Haltestelle „Rathausplatz“.', solution: 'richtig', explanationDe: 'Wegen des Wochenmarkts wird die Linie 14 umgeleitet und lässt Rathausplatz aus.', explanationAr: 'صحيح: لا تتوقف الحافلة 14 اليوم في ساحة البلدية بسبب السوق.' },
          { number: 59, statement: 'Das Museum schließt heute wegen einer Sonderveranstaltung schon um 15 Uhr.', solution: 'falsch', explanationDe: 'Es hat heute sogar länger geöffnet, nämlich bis 21 Uhr zur Langen Museumsnacht.', explanationAr: 'خطأ: المتحف مفتوح حتى التاسعة مساءً لفعالية ليلة المتاحف.' },
          { number: 60, statement: 'Reisende nach Zürich sollen ihre Ausweisdokumente bereithalten.', solution: 'richtig', explanationDe: 'Die Zugbegleitung erinnert vor der Grenze an Reisepass oder Personalausweis.', explanationAr: 'صحيح: طُلب من المسافرين إلى زيورخ تجهيز وثائق الهوية.' },
        ],
        transcript: [
          { number: 56, contextDe: 'Verkehrsfunk im Radio', text: 'Und hier die aktuellen Verkehrsmeldungen: Auf der A3 Richtung Frankfurt zwischen Würzburg und Aschaffenburg stehen Sie wegen einer Baustelle auf sechs Kilometern im Stau. Bitte fahren Sie vorsichtig.' },
          { number: 57, contextDe: 'Durchsage im ICE', text: 'Liebe Fahrgäste, herzlich willkommen im ICE nach Berlin! Unser Bordbistro in Wagen 25 ist ab sofort für Sie geöffnet. Wir bieten frischen Kaffee, belegte Brötchen und warme Mittagsgerichte.' },
          { number: 58, contextDe: 'Durchsage im Stadtbus', text: 'Liebe Fahrgäste der Linie 14, wegen des heutigen Wochenmarkts können wir die Haltestelle Rathausplatz leider nicht anfahren. Bitte steigen Sie stattdessen an der Haltestelle Stadtpark aus.' },
          { number: 59, contextDe: 'Ansage im Stadtmuseum', text: 'Guten Tag im Stadtmuseum! Heute findet die Lange Nacht der Museen statt. Deshalb bleiben unsere Ausstellungsräume ausnahmsweise bis 21 Uhr für Sie geöffnet.' },
          { number: 60, contextDe: 'Durchsage im Eurocity', text: 'Meine Damen und Herren, wir erreichen in Kürze die Schweizer Grenze auf dem Weg nach Zürich. Bitte halten Sie Ihren gültigen Personalausweis oder Reisepass für eine mögliche Kontrolle bereit.' },
        ],
      },
    },
    schreiben: {
      instructionDe:
        'Sie sind gerade aus einem tollen Kurzurlaub zurückgekommen und schreiben einer Freundin / einem Freund davon (ca. 120–150 Wörter). Gehen Sie auf alle vier Punkte ein.',
      instructionAr: 'عدت للتو من عطلة قصيرة رائعة واكتب عنها لصديقك (120–150 كلمة) متضمناً النقاط الأربع.',
      promptTitleDe: 'Bericht über einen nachhaltigen Kurzurlaub',
      receivedMessageDe:
        'Hallo! Wie war dein verlängertes Wochenende? Du wolltest doch zum ersten Mal mit dem Zug verreisen statt mit dem Auto. Erzähl mir unbedingt, wo du warst und wie es dir gefallen hat! Liebe Grüße, Miriam',
      guidingPoints: [
        { de: 'Beschreiben Sie, wohin Sie gefahren sind und wie die Anreise mit dem Zug war.', ar: 'صف إلى أين ذهبت وكيف كانت الرحلة بالقطار.' },
        { de: 'Berichten Sie von zwei Erlebnissen oder Aktivitäten vor Ort.', ar: 'احكِ عن نشاطين أو تجربتين في المكان.' },
        { de: 'Schreiben Sie, was Ihnen besonders gut oder weniger gut gefallen hat.', ar: 'اكتب ما الذي أعجبك جداً أو لم يعجبك.' },
        { de: 'Machen Sie einen Vorschlag für ein gemeinsames Treffen oder einen gemeinsamen Ausflug.', ar: 'اقترح لقاءً مشتركاً أو رحلة قادمة معاً.' },
      ],
      redemittel: [
        { de: 'Die Fahrt mit dem Zug war super entspannt und pünktlich.', ar: 'كانت الرحلة بالقطار مريحة جداً وفي موعدها.' },
        { de: 'Besonders beeindruckt hat mich die schöne Natur am See.', ar: 'أعجبتني جداً الطبيعة الجميلة عند البحيرة.' },
        { de: 'Nur am Samstag hat es leider kurz geregnet, aber das hat uns nicht gestört.', ar: 'فقط يوم السبت هطل مطر خفيف لكن ذلك لم يزعجنا.' },
      ],
      modelLetterDe: `Liebe Miriam,

vielen Dank für deine liebe Nachricht! Mein verlängertes Wochenende war wirklich traumhaft. Ich bin mit meiner Schwester für drei Tage an den Bodensee gefahren. Die Anreise mit dem Zug hat perfekt geklappt: Wir hatten Sitzplätze am Fenster, konnten in Ruhe Kaffee trinken und kamen völlig ohne Stau an.

Am ersten Tag haben wir uns Fahrräder ausgeliehen und sind fast dreißig Kilometer am Ufer entlanggefahren. Am nächsten Tag haben wir eine Bootsfahrt zu einer kleinen Blumeninsel gemacht und die historische Altstadt von Konstanz besichtigt.

Besonders gut hat mir gefallen, wie sauber das Wasser war und wie freundlich die Menschen dort sind. Nur unser Hotel war abends etwas hellhörig, aber das war zum Glück nicht schlimm.

Hast du nächsten Monat Lust, dass wir beide mal zusammen für ein Wochenende dorthin fahren? Ich würde dir gern meine Lieblingsorte zeigen!

Melde dich bald!
Herzliche Grüße
Tarik`,
      modelLetterAr: `عزيزتي ميريام،

شكراً على رسالتك اللطيفة! كانت عطلتي الطويلة رائعة حقاً. سافرت مع أختي لمدة ثلاثة أيام إلى بحيرة كونستانس بالقطار، وكانت الرحلة مريحة جداً وبدون ازدحام.

في اليوم الأول استأجرنا دراجات وتجولنا بمحاذاة الشاطئ، وفي اليوم الثاني قمنا برحلة قارب إلى جزيرة الزهور وزرنا المدينة القديمة.

أعجبني جداً نقاء الماء ولطف السكان، فقط الفندق كان صوت الغرف فيه مسموعاً قليلاً لكنه لم يكن مزعجاً.

هل ترغبين الشهر القادم أن نسافر معاً لعطلة نهاية أسبوع إلى هناك؟ سأكون سعيداً بتعريفك على أجمل الأماكن!

تحياتي القلبية
طارق`,
    },
    sprechen: {
      teil1: {
        titleDe: 'Teil 1: Kontaktaufnahme (Sich kennenlernen)',
        taskDe: 'Sprechen Sie miteinander über Ihren Wohnort, Reisen und wie Sie sich im Alltag fortbewegen.',
        taskAr: 'تحدثا معاً عن مكان السكن والسفر ووسائل التنقل اليومية.',
        topics: [
          { de: 'Name, Wohnort & Verkehrsanbindung', ar: 'الاسم، السكن والمواصلات' },
          { de: 'Lieblingsreiseziele', ar: 'وجهات السفر المفضلة' },
          { de: 'Auto, Bahn oder Fahrrad im Alltag?', ar: 'السيارة أم القطار أم الدراجة يومياً؟' },
          { de: 'Pläne für den nächsten Urlaub', ar: 'خطط العطلة القادمة' },
        ],
        redemittel: [
          { de: 'Im Alltag fahre ich meistens mit der Bahn, weil es entspannter ist.', ar: 'في حياتي اليومية أستخدم القطار غالباً لأنه أريح.' },
          { de: 'Mein Traumziel für den nächsten Sommer ist ...', ar: 'وجهتي المفضلة للصيف القادم هي ...' },
        ],
        sampleDialogue: [
          { speaker: 'Teilnehmer/in A', text: 'Hallo, ich heiße Yassin und lebe in Köln. Ich reise sehr gern ans Meer und fahre im Alltag fast immer mit Bus und Bahn. Wie ist das bei dir?' },
          { speaker: 'Teilnehmer/in B', text: 'Ich bin Nora. Ich liebe Wanderurlaub in den Bergen und nutze in der Stadt meistens mein Fahrrad.' },
        ],
      },
      teil2: {
        titleDe: 'Teil 2: Über ein Thema sprechen',
        topicDe: 'Braucht man in der Großstadt noch ein eigenes Auto?',
        topicAr: 'هل نحتاج إلى سيارة خاصة في المدينة الكبيرة؟',
        statementA: {
          person: 'David (36, Architekt)',
          quote: 'In der Stadt stehen Autos nur im Stau und nehmen viel Platz weg. Mit Bussen, Bahnen, Fahrrad und Carsharing komme ich viel günstiger und schneller ans Ziel.',
        },
        statementB: {
          person: 'Sabine (44, Verkäuferin)',
          quote: 'Wenn man kleine Kinder hat, schwere Einkäufe transportiert oder nachts arbeitet, ist ein eigenes Auto oft unverzichtbar — vor allem am Stadtrand.',
        },
        guidingQuestions: [
          'Fassen Sie den Standpunkt Ihrer Karte zusammen.',
          'Wie ist Ihre eigene Meinung zum Auto in der Stadt?',
          'Wie funktioniert der öffentliche Nahverkehr in Ihrer Heimatstadt?',
        ],
        redemittel: [
          { de: 'Im Stadtzentrum braucht man meiner Ansicht nach kein eigenes Auto.', ar: 'في وسط المدينة لا نحتاج في رأيي إلى سيارة خاصة.' },
          { de: 'Auf dem Land sieht die Situation allerdings ganz anders aus.', ar: 'أما في الريف فالوضع مختلف تماماً.' },
        ],
        sampleDialogue: [
          { speaker: 'Teilnehmer/in A', text: 'David meint, dass man in der Großstadt mit Bahn und Carsharing viel günstiger unterwegs ist. Das sehe ich genauso.' },
          { speaker: 'Teilnehmer/in B', text: 'Sabine weist aber zu Recht darauf hin, dass Familien oder Schichtarbeiter am Stadtrand oft auf ein Auto angewiesen sind.' },
        ],
      },
      teil3: {
        titleDe: 'Teil 3: Gemeinsam etwas planen',
        scenarioDe: 'Sie möchten am nächsten Wochenende gemeinsam einen umweltfreundlichen Tagesausflug mit dem Zug planen. Besprechen Sie alle Details.',
        scenarioAr: 'تريدان تخطيط رحلة يوم واحد صديقة للبيئة بالقطار في عطلة نهاية الأسبوع. ناقشا التفاصيل.',
        planningPoints: [
          { de: 'Ausflugsziel (Stadt, See oder Berge?)', ar: 'الوجهة (مدينة أم بحيرة أم جبال؟)' },
          { de: 'Zugverbindung & Gruppenticket', ar: 'مواعيد القطار والتذكرة الجماعية' },
          { de: 'Programm vor Ort & Verpflegung', ar: 'البرنامج والطعام' },
          { de: 'Was muss man einpacken?', ar: 'ماذا يجب أن نحضر معنا؟' },
        ],
        redemittel: [
          { de: 'Mit einem Länderticket können wir zu zweit sehr günstig fahren.', ar: 'بتذكرة الولاية يمكننا السفر معاً بسعر مخفض جداً.' },
          { de: 'Lass uns den Zug um 8:45 Uhr nehmen, dann haben wir den ganzen Tag Zeit.', ar: 'لنأخذ قطار الساعة 8:45 حتى نستفيد من اليوم كاملاً.' },
        ],
        sampleDialogue: [
          { speaker: 'Teilnehmer/in A', text: 'Sollen wir am Samstag mit dem Regionalzug nach Heidelberg fahren? Die Altstadt und das Schloss sind wunderschön!' },
          { speaker: 'Teilnehmer/in B', text: 'Super Vorschlag! Ich besorge das Gruppenticket über die App, und wir nehmen belegte Brötchen und wiederverwendbare Trinkflaschen mit.' },
        ],
      },
    },
  },
];
