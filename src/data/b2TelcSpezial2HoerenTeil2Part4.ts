import type { B2TelcSpezial2HoerenTopic } from '../types/b2TelcSpezial2Hoeren';
import {
  buildHoerenTeil2Topic,
  type HoerenTeil2TopicSeed,
} from './b2TelcSpezial2HoerenHelpers';

const TEIL2_SEEDS_PART4: HoerenTeil2TopicSeed[] = [
  // =========================================================================
  // 42 Frau Pesina (Key: 46 R, 47 R, 48 R, 49 F, 50 F, 51 F, 52 R, 53 F, 54 F, 55 R)
  // =========================================================================
  {
    topicNumber: 42,
    tocTitle: 'Frau Pesina',
    subtitleAr: 'السيدة بيسينا · إدارة سينما كوسموس العائلية وتاريخها الممتد لمئة عام',
    guestName: 'Frau Pesina',
    moderatorLabel: 'Moderatorin',
    items: [
      {
        number: 46,
        statement: 'Frau Pesina ist die Chefin des Kosmos Kinos.',
        solution: true,
        question:
          'Frau Pesina, herzlich willkommen im Studio! Sie leiten ja das traditionsreiche Kosmos Kino?',
        answer:
          'Vielen Dank! Ja, genau, ich bin die Chefin des Kosmos Kinos und führe unser Familienunternehmen inzwischen seit vielen Jahren.',
        evidenceQuote: 'ich bin die Chefin des Kosmos Kinos',
        explanationDe:
          'Richtig: Frau Pesina bestätigt, dass sie die Chefin des Kosmos Kinos ist.',
        explanationAr:
          'صحيح: تؤكد السيدة بيسينا أنها مديرة وصاحبة سينما كوسموس.',
      },
      {
        number: 47,
        statement:
          'Von Hanau nach Frankfurt braucht man weniger als eine halbe Stunde.',
        solution: true,
        question: 'Liegt Hanau eigentlich weit entfernt von Frankfurt?',
        answer:
          'Überhaupt nicht, von Hanau aus ist man mit dem Zug oder Auto in rund zwanzig Minuten, also in weniger als einer halben Stunde, mitten in Frankfurt.',
        evidenceQuote:
          'in weniger als einer halben Stunde, mitten in Frankfurt',
        explanationDe:
          'Richtig: Die Fahrt von Hanau nach Frankfurt dauert rund 20 Minuten, also unter einer halben Stunde.',
        explanationAr:
          'صحيح: تستغرق الرحلة من هاناو إلى فرانكفورت حوالي عشرين دقيقة أي أقل من نصف ساعة.',
      },
      {
        number: 48,
        statement:
          'Die Gründung des Kinos vor 100 Jahren war eher ein Zufall.',
        solution: true,
        question:
          'Hatte Ihre Familie damals vor hundert Jahren schon lange geplant, ein Kino zu eröffnen?',
        answer:
          'Eigentlich gar nicht, die Gründung vor hundert Jahren war eher ein Zufall, weil mein Großonkel spontan eine Filmvorführung im Gasthaus ausprobierte.',
        evidenceQuote: 'die Gründung vor hundert Jahren war eher ein Zufall',
        explanationDe:
          'Richtig: Das Kino entstand vor 100 Jahren eher zufällig und nicht nach langem Plan.',
        explanationAr:
          'صحيح: كان تأسيس السينما قبل مئة عام محض صدفة وليس تخطيطاً مسبقاً.',
      },
      {
        number: 49,
        statement: 'Der Großonkel baute sofort einen separaten Kinosaal.',
        solution: false,
        question:
          'Hat Ihr Großonkel dann gleich zu Beginn einen eigenen Kinosaal errichten lassen?',
        answer:
          'Nein, am Anfang zeigte er die Stummfilme einfach im hinteren Nebenzimmer einer Gaststätte; erst viele Jahre später wurde ein eigener Saal gebaut.',
        evidenceQuote:
          'erst viele Jahre später wurde ein eigener Saal gebaut',
        explanationDe:
          'Falsch: Der Großonkel baute nicht sofort einen separaten Kinosaal, sondern erst Jahre später.',
        explanationAr:
          'خطأ: لم يبنِ العم الأكبر قاعة سينما مستقلة فوراً، بل بعد سنوات طويلة.',
      },
      {
        number: 50,
        statement:
          'Nach ihrem Großonkel leitete gleich Frau Pesina das Kino.',
        solution: false,
        question:
          'Haben Sie das Kino direkt von Ihrem Großonkel übernommen?',
        answer:
          'Nein, dazwischen lagen noch zwei Generationen: Erst führte mein Großvater das Haus, dann meine Eltern, und erst danach habe ich übernommen.',
        evidenceQuote:
          'Erst führte mein Großvater das Haus, dann meine Eltern, und erst danach habe ich übernommen',
        explanationDe:
          'Falsch: Zwischen dem Großonkel und Frau Pesina leiteten noch Großvater und Eltern das Kino.',
        explanationAr:
          'خطأ: لم تتولَّ السيدة بيسينا الإدارة مباشرة بعد عمها الأكبر، بل أدارها جدها ثم والداها.',
      },
      {
        number: 51,
        statement:
          'Manchmal denkt sie, es wäre besser gewesen, die sichere Stelle bei der Bank zu behalten.',
        solution: false,
        question:
          'Bereuen Sie es manchmal, dass Sie Ihre feste Stelle bei der Bank aufgegeben haben?',
        answer:
          'Keinen einzigen Tag! Ich habe nie gedacht, ich hätte bei der Bank bleiben sollen, denn die Arbeit im Kino erfüllt mich total.',
        evidenceQuote:
          'Ich habe nie gedacht, ich hätte bei der Bank bleiben sollen',
        explanationDe:
          'Falsch: Sie bereut den Wechsel kein bisschen und wünscht sich die Bankstelle nicht zurück.',
        explanationAr:
          'خطأ: لم تندم أبداً على ترك وظيفتها في البنك ولا تفكر أن البقاء فيها كان أفضل.',
      },
      {
        number: 52,
        statement:
          'In dem Kino gibt es heute außer der Schwägerin und den beiden Schwestern auch noch weitere Mitarbeiter.',
        solution: true,
        question: 'Arbeiten im Kosmos Kino heute nur Familienmitglieder?',
        answer:
          'Nein, neben meiner Schwägerin und meinen beiden Schwestern unterstützen uns heute auch noch rund zehn weitere Mitarbeiter an der Kasse und in der Technik.',
        evidenceQuote:
          'neben meiner Schwägerin und meinen beiden Schwestern unterstützen uns heute auch noch rund zehn weitere Mitarbeiter',
        explanationDe:
          'Richtig: Neben den Familienmitgliedern arbeiten noch weitere Angestellte im Kino.',
        explanationAr:
          'صحيح: يعمل في السينما اليوم موظفون آخرون إلى جانب أختيها وزوجة أخيها.',
      },
      {
        number: 53,
        statement:
          'Der Arbeitsalltag im Kino läuft immer völlig reibungslos ab.',
        solution: false,
        question:
          'Nach so vielen Jahren Erfahrung läuft der Alltag bei Ihnen sicher völlig reibungslos?',
        answer:
          'Schön wär’s! Irgendetwas geht immer mal schief, sei es ein streikender Projektor oder eine verspätete Filmlieferung — reibungslos ist es fast nie.',
        evidenceQuote: 'reibungslos ist es fast nie',
        explanationDe:
          'Falsch: Im Kinoalltag gibt es regelmäßig kleine Pannen; es läuft nicht immer reibungslos.',
        explanationAr:
          'خطأ: لا يسير العمل اليومي في السينما دائماً بسلاسة تامة، إذ تحدث أعطال ومشكلات طارئة.',
      },
      {
        number: 54,
        statement:
          'Frau Pesina entscheidet immer allein, was im Kosmos Kino läuft.',
        solution: false,
        question:
          'Bestimmen Sie eigentlich ganz allein, welche Filme ins Programm kommen?',
        answer:
          'Nein, das Filmprogramm legen wir immer gemeinsam im Team fest, weil jeder unterschiedliche Geschmäcker und gute Ideen einbringt.',
        evidenceQuote: 'das Filmprogramm legen wir immer gemeinsam im Team fest',
        explanationDe:
          'Falsch: Sie entscheidet nicht allein, sondern plant das Programm gemeinsam mit ihrem Team.',
        explanationAr:
          'خطأ: لا تقرر السيدة بيسينا برنامج الأفلام بمفردها، بل بالتشاور مع الفريق.',
      },
      {
        number: 55,
        statement:
          'Manchmal gibt es in dem Kino ein spezielles Programm für Frauen.',
        solution: true,
        question:
          'Haben Sie neben den normalen Vorstellungen auch besondere Themenabende?',
        answer:
          'Ja, einmal im Monat veranstalten wir zum Beispiel unseren beliebten Frauenfilmabend mit einem speziellen Programm für Frauen und einem Glas Sekt.',
        evidenceQuote: 'mit einem speziellen Programm für Frauen',
        explanationDe:
          'Richtig: Es gibt regelmäßig ein spezielles Filmprogramm für Frauen.',
        explanationAr:
          'صحيح: تقدم السينما أحياناً برنامجاً سينمائياً خاصاً بالنساء.',
      },
    ],
  },

  // =========================================================================
  // 43 Herr Werner (Key: 46 R, 47 F, 48 F, 49 R, 50 R, 51 F, 52 R, 53 F, 54 R, 55 R)
  // =========================================================================
  {
    topicNumber: 43,
    tocTitle: 'Herr Werner',
    subtitleAr: 'السيد فيرنر · حالة الطقس والثلوج على قمة تسوغشبيتسه وغارميش-بارتنكيرشن',
    guestName: 'Herr Werner',
    moderatorLabel: 'Moderatorin',
    items: [
      {
        number: 46,
        statement:
          'Auf dem Gipfel der Zugspitze liegt ungefähr ein Meter Schnee.',
        solution: true,
        question:
          'Herr Werner, wir erreichen Sie live in Garmisch-Partenkirchen. Wie viel Schnee liegt denn aktuell oben auf der Zugspitze?',
        answer:
          'Guten Tag! Oben auf dem Gipfel der Zugspitze messen wir heute Morgen tatsächlich rund einen Meter Schnee, mitten im Sommer.',
        evidenceQuote:
          'Oben auf dem Gipfel der Zugspitze messen wir heute Morgen tatsächlich rund einen Meter Schnee',
        explanationDe:
          'Richtig: Auf dem Gipfel liegt derzeit ungefähr ein Meter Schnee.',
        explanationAr:
          'صحيح: يبلغ ارتفاع الثلوج على قمة تسوغشبيتسه حالياً نحو متر واحد.',
      },
      {
        number: 47,
        statement: 'Man kann derzeit auf der Zugspitze Ski fahren.',
        solution: false,
        question:
          'Können Urlauber bei so viel Neuschnee jetzt spontan die Skier anschnallen?',
        answer:
          'Nein, die Skilifte sind im Sommer außer Betrieb und die Pisten nicht präpariert, Skifahren ist dort oben derzeit also nicht möglich.',
        evidenceQuote: 'Skifahren ist dort oben derzeit also nicht möglich',
        explanationDe:
          'Falsch: Trotz des Schnees kann man aktuell auf der Zugspitze nicht Ski fahren.',
        explanationAr:
          'خطأ: لا يمكن التزلج حالياً على القمة لأن المصاعد مغلقة والمسارات غير مجهزة.',
      },
      {
        number: 48,
        statement:
          'Auch in Garmisch-Partenkirchen selbst hat es geschneit.',
        solution: false,
        question:
          'Sind die Straßen unten bei Ihnen in Garmisch-Partenkirchen ebenfalls weiß?',
        answer:
          'Nein, hier unten im Tal in Garmisch-Partenkirchen hat es nur geregnet, geschneit hat es erst oberhalb von zweitausend Metern.',
        evidenceQuote:
          'hier unten im Tal in Garmisch-Partenkirchen hat es nur geregnet',
        explanationDe:
          'Falsch: In Garmisch-Partenkirchen selbst hat es geregnet, nicht geschneit.',
        explanationAr:
          'خطأ: هطلت الأمطار فقط في غارميش-بارتنكيرشن ولم تتساقط الثلوج في الوادي.',
      },
      {
        number: 49,
        statement:
          'In der kommenden Woche erwartet man für die Zugspitzregion freundliches Wetter.',
        solution: true,
        question:
          'Wie sehen denn die Aussichten für die nächste Woche aus?',
        answer:
          'Die Wetterdienste melden ab Montag wieder Sonne und angenehme Temperaturen, wir erwarten für die kommende Woche also sehr freundliches Wetter in der Zugspitzregion.',
        evidenceQuote:
          'wir erwarten für die kommende Woche also sehr freundliches Wetter in der Zugspitzregion',
        explanationDe:
          'Richtig: Für nächste Woche wird in der Region freundliches Wetter vorhergesagt.',
        explanationAr:
          'صحيح: يُتوقع طقس لطيف ومشمس في منطقة تسوغشبيتسه خلال الأسبوع القادم.',
      },
      {
        number: 50,
        statement:
          'Am Sonntag wird ein Gottesdienst auf einer Bergstation abgehalten.',
        solution: true,
        question:
          'Gibt es am Wochenende trotz der kühlen Temperaturen eine besondere Veranstaltung?',
        answer:
          'Ja, am Sonntag findet wie geplant ein feierlicher Berggottesdienst oben auf der Bergstation statt, zu dem viele Gäste kommen.',
        evidenceQuote:
          'am Sonntag findet wie geplant ein feierlicher Berggottesdienst oben auf der Bergstation statt',
        explanationDe:
          'Richtig: Am Sonntag wird auf der Bergstation ein Gottesdienst abgehalten.',
        explanationAr:
          'صحيح: يُقام قداس يوم الأحد في إحدى المحطات الجبلية كما هو مخطط.',
      },
      {
        number: 51,
        statement:
          'Die Zugspitze kann man momentan wegen des Nebels nicht erkennen.',
        solution: false,
        question:
          'Hängt die Spitze denn gerade noch komplett in dichten Nebelwolken?',
        answer:
          'Nein, der Nebel hat sich vor einer Stunde verzogen — ich schaue gerade aus dem Fenster und sehe den schneebedeckten Gipfel der Zugspitze glasklar.',
        evidenceQuote:
          'sehe den schneebedeckten Gipfel der Zugspitze glasklar',
        explanationDe:
          'Falsch: Der Nebel ist weg und die Zugspitze ist momentan klar zu sehen.',
        explanationAr:
          'خطأ: انقشع الضباب وأصبحت قمة تسوغشبيتسه واضحة تماماً للعيان الآن.',
      },
      {
        number: 52,
        statement:
          'Die Urlauber in Garmisch-Partenkirchen haben bei jedem Wetter genügend Möglichkeiten zur Freizeitgestaltung.',
        solution: true,
        question:
          'Was machen die Feriengäste denn, wenn das Bergwetter mal nicht mitspielt?',
        answer:
          'Langweilig wird es niemandem: Mit Hallenbad, Museen, Wellness und Ausflugszielen haben Urlauber in Garmisch-Partenkirchen bei jedem Wetter genügend Möglichkeiten zur Freizeitgestaltung.',
        evidenceQuote:
          'haben Urlauber in Garmisch-Partenkirchen bei jedem Wetter genügend Möglichkeiten zur Freizeitgestaltung',
        explanationDe:
          'Richtig: Es gibt bei jedem Wetter zahlreiche Freizeitangebote für Urlauber.',
        explanationAr:
          'صحيح: تتوفر للمصطافين في غارميش-بارتنكيرشن خيارات ترفيهية كافية في جميع الأحوال الجوية.',
      },
      {
        number: 53,
        statement: 'Herr Werner erwartet keine Wetterbesserung.',
        solution: false,
        question:
          'Glauben Sie, das kühle Regenwetter bleibt uns jetzt den ganzen Monat erhalten?',
        answer:
          'Überhaupt nicht, ich bin absolut optimistisch und rechne schon in den nächsten Tagen mit einer deutlichen Wetterbesserung.',
        evidenceQuote:
          'rechne schon in den nächsten Tagen mit einer deutlichen Wetterbesserung',
        explanationDe:
          'Falsch: Herr Werner rechnet bald mit einer deutlichen Wetterbesserung.',
        explanationAr:
          'خطأ: يتوقع السيد فيرنر تحسناً واضحاً في الطقس خلال الأيام المقبلة.',
      },
      {
        number: 54,
        statement:
          'Auch in früheren Jahren hat es im Juni und August geschneit.',
        solution: true,
        question:
          'Ist so ein Sommer-Schnee auf fast dreitausend Metern eigentlich eine absolute Ausnahme?',
        answer:
          'Nein, im Hochgebirge kennen wir das gut: Auch in früheren Jahren hat es im Juni und August immer wieder oben auf dem Gipfel geschneit.',
        evidenceQuote:
          'Auch in früheren Jahren hat es im Juni und August immer wieder oben auf dem Gipfel geschneit',
        explanationDe:
          'Richtig: Sommerlicher Schneefall im Juni und August kam auch früher schon vor.',
        explanationAr:
          'صحيح: تساقطت الثلوج أيضاً في شهري يونيو وأغسطس خلال سنوات سابقة.',
      },
      {
        number: 55,
        statement: 'Herr Werner ist mit seinem Arbeitsplatz zufrieden.',
        solution: true,
        question:
          'Bei diesem Panorama direkt vor der Tür arbeiten Sie vermutlich sehr gern hier?',
        answer:
          'Ja, ich könnte mir keinen schöneren Ort vorstellen und bin mit meinem Arbeitsplatz hier in den Bergen rundum zufrieden.',
        evidenceQuote:
          'bin mit meinem Arbeitsplatz hier in den Bergen rundum zufrieden',
        explanationDe:
          'Richtig: Herr Werner betont, dass er mit seinem Arbeitsplatz sehr zufrieden ist.',
        explanationAr:
          'صحيح: يعبّر السيد فيرنر عن رضاه التام عن مكان عمله في الجبال.',
      },
    ],
  },

  // =========================================================================
  // 44 Wohnmobil (Key: 46 R, 47 F, 48 F, 49 F, 50 F, 51 R, 52 R, 53 R, 54 F, 55 F)
  // =========================================================================
  {
    topicNumber: 44,
    tocTitle: 'Wohnmobil',
    subtitleAr: 'البيوت المتنقلة (Wohnmobil) · السفر الحر والمسابقة الإذاعية مع توماس شيلب',
    guestName: 'Thomas Schilp',
    moderatorLabel: 'Moderator',
    items: [
      {
        number: 46,
        statement:
          'Der Hauptpreis des Gewinnspiels ist ein rund vierwöchiger Urlaub in Spanien.',
        solution: true,
        question:
          'Willkommen bei unserer Reisesendung! Thomas Schilp ist bei uns — und vorab zu unserem großen Gewinnspiel: Was wartet auf den Hauptgewinner?',
        answer:
          'Als Hauptpreis verlosen wir heute einen fast vierwöchigen Urlaub im Wohnmobil quer durch Spanien inklusive Campinggutscheinen.',
        evidenceQuote:
          'einen fast vierwöchigen Urlaub im Wohnmobil quer durch Spanien',
        explanationDe:
          'Richtig: Der Hauptpreis ist ein rund vierwöchiger Wohnmobilurlaub in Spanien.',
        explanationAr:
          'صحيح: الجائزة الكبرى في المسابقة هي عطلة لمدة أربعة أسابيع تقريباً في إسبانيا.',
      },
      {
        number: 47,
        statement:
          'Sie können in der Sendung auch schöne Bildbände über verschiedene Länder gewinnen.',
        solution: false,
        question:
          'Gibt es als weitere Preise heute wieder Reise-Bildbände zu gewinnen?',
        answer:
          'Diesmal nicht, statt Bildbänden verlosen wir heute praktische Campingführer und Gutscheine für Stellplätze in Europa.',
        evidenceQuote:
          'statt Bildbänden verlosen wir heute praktische Campingführer und Gutscheine',
        explanationDe:
          'Falsch: In dieser Sendung gibt es Campingführer und Gutscheine, keine Bildbände.',
        explanationAr:
          'خطأ: لا تتضمن الجوائز كتباً مصوّرة عن الدول، بل أدلة تخييم وقسائم.',
      },
      {
        number: 48,
        statement:
          'Thomas Schilp vertritt einen großen Wohnmobilhändler.',
        solution: false,
        question:
          'Herr Schilp, verkaufen Sie eigentlich selbst Wohnmobile bei einem großen Händler?',
        answer:
          'Nein, ich arbeite nicht für einen Händler, sondern bin Chefredakteur einer unabhängigen Fachzeitschrift für Camping und Caravaning.',
        evidenceQuote:
          'ich arbeite nicht für einen Händler, sondern bin Chefredakteur einer unabhängigen Fachzeitschrift',
        explanationDe:
          'Falsch: Thomas Schilp ist Redakteur einer Fachzeitschrift und vertritt keinen Wohnmobilhändler.',
        explanationAr:
          'خطأ: لا يمثل توماس شيلب تاجر عربات متنقلة، بل هو رئيس تحرير مجلة متخصصة مستقلة.',
      },
      {
        number: 49,
        statement:
          'Für das Wohnmobil Camper 500F benötigt man einen Zusatzführerschein.',
        solution: false,
        question:
          'Braucht man für ein modernes Modell wie den Camper 500F eigentlich einen speziellen Zusatzführerschein?',
        answer:
          'Nein, der Camper 500F bleibt unter dreieinhalb Tonnen, sodass der ganz normale Pkw-Führerschein völlig ausreicht — ein Zusatzführerschein ist nicht nötig.',
        evidenceQuote:
          'sodass der ganz normale Pkw-Führerschein völlig ausreicht — ein Zusatzführerschein ist nicht nötig',
        explanationDe:
          'Falsch: Der normale Pkw-Führerschein reicht für den Camper 500F aus.',
        explanationAr:
          'خطأ: لا يتطلب قيادة «Camper 500F» رخصة إضافية، بل تكفي رخصة السيارة العادية.',
      },
      {
        number: 50,
        statement:
          'Wohnmobile für Reisen in Europa sollte man erst am Urlaubsort mieten.',
        solution: false,
        question:
          'Empfehlen Sie bei Reisen innerhalb Europas, das Fahrzeug erst am Zielort zu mieten?',
        answer:
          'Für Reisen in Europa raten wir eher dazu, das Wohnmobil schon zu Hause zu mieten und die Fahrt dorthin direkt als Teil des Urlaubs zu genießen.',
        evidenceQuote:
          'Für Reisen in Europa raten wir eher dazu, das Wohnmobil schon zu Hause zu mieten',
        explanationDe:
          'Falsch: Innerhalb Europas sollte man das Wohnmobil besser schon am Wohnort mieten.',
        explanationAr:
          'خطأ: يُنصح عند السفر داخل أوروبا باستئجار البيت المتنقل من البلد الأم وليس في وجهة العطلة.',
      },
      {
        number: 51,
        statement:
          'Reisende mit Wohnmobilen schätzen ihre Unabhängigkeit.',
        solution: true,
        question:
          'Was fasziniert die Deutschen eigentlich am meisten am Urlaub im Wohnmobil?',
        answer:
          'Ganz klar die Freiheit: Reisende mit Wohnmobilen schätzen vor allem ihre Unabhängigkeit, spontan dort zu bleiben, wo es ihnen gefällt.',
        evidenceQuote:
          'Reisende mit Wohnmobilen schätzen vor allem ihre Unabhängigkeit',
        explanationDe:
          'Richtig: Die große Unabhängigkeit ist für Wohnmobilreisende besonders wichtig.',
        explanationAr:
          'صحيح: يقدّر المسافرون بالبيوت المتنقلة استقلاليتهم وحريتهم في اختيار مسارهم.',
      },
      {
        number: 52,
        statement:
          'Auf Luxus muss man im Wohnwagen auch heute nicht verzichten.',
        solution: true,
        question:
          'Ist Camping heute immer noch so spartanisch wie vor dreißig Jahren?',
        answer:
          'Keineswegs! Mit Klimaanlage, vollwertiger Küche und eigenem Bad muss man auch im Wohnwagen heute auf Luxus nicht mehr verzichten.',
        evidenceQuote:
          'muss man auch im Wohnwagen heute auf Luxus nicht mehr verzichten',
        explanationDe:
          'Richtig: Moderne Wohnwagen bieten heute durchaus Komfort und Luxus.',
        explanationAr:
          'صحيح: لا يضطر المرء اليوم للتخلي عن الرفاهية داخل العربات المتنقلة الحديثة.',
      },
      {
        number: 53,
        statement:
          'Wer den Urlaub mit dem Wohnmobil erst einmal ausprobieren will, sollte ein gebrauchtes Fahrzeug kaufen.',
        solution: true,
        question:
          'Und wenn jemand nicht nur mieten, sondern diese Urlaubsform länger ausprobieren möchte — was raten Sie da?',
        answer:
          'Wer das Wohnmobilreisen erst einmal ausprobieren möchte, sollte sich am besten ein günstiges gebrauchtes Fahrzeug kaufen statt sofort einen Neuwagen.',
        evidenceQuote:
          'sollte sich am besten ein günstiges gebrauchtes Fahrzeug kaufen',
        explanationDe:
          'Richtig: Zum Ausprobieren empfiehlt er eher den Kauf eines gebrauchten Wohnmobils.',
        explanationAr:
          'صحيح: ينصح من يريد تجربة هذا النوع من العطلات بشراء عربة مستعملة في البداية.',
      },
      {
        number: 54,
        statement:
          'Deutsche zahlen für ein Wohnmobil durchschnittlich 200.000 Euro.',
        solution: false,
        question:
          'Liegt der Durchschnittspreis in Deutschland wirklich schon bei zweihunderttausend Euro?',
        answer:
          'Nein, das gilt nur für absolute Luxusliner! Im Durchschnitt zahlen Käufer in Deutschland eher zwischen fünfzig- und siebzigtausend Euro für ein Wohnmobil.',
        evidenceQuote:
          'Im Durchschnitt zahlen Käufer in Deutschland eher zwischen fünfzig- und siebzigtausend Euro',
        explanationDe:
          'Falsch: Der Durchschnittspreis liegt weit unter 200.000 Euro.',
        explanationAr:
          'خطأ: يبلغ متوسط السعر بين 50 و70 ألف يورو وليس 200 ألف يورو.',
      },
      {
        number: 55,
        statement:
          'Der Mietpreis für ein Wohnmobil hängt von der Jahreszeit ab.',
        solution: false,
        question:
          'Spielt die Jahreszeit bei den Mietpreisen unserer Partnervermietung eigentlich eine Rolle?',
        answer:
          'Nein, bei dem hier vorgestellten Festpreismodell gilt das ganze Jahr über derselbe Tagessatz — der Mietpreis hängt dort also nicht von der Jahreszeit ab.',
        evidenceQuote:
          'der Mietpreis hängt dort also nicht von der Jahreszeit ab',
        explanationDe:
          'Falsch: Im Interview wird erklärt, dass der genannte Mietpreis nicht von der Jahreszeit abhängt.',
        explanationAr:
          'خطأ: وفق المقابلة يعتمد السعر الثابت طوال العام ولا يرتبط بالموسم أو الفصل.',
      },
    ],
  },

  // =========================================================================
  // 45 Straßenkinder - Die Kinder (Kids) (Key: 46 R, 47 R, 48 R, 49 F, 50 R, 51 R, 52 R, 53 F, 54 R, 55 F)
  // =========================================================================
  {
    topicNumber: 45,
    tocTitle: 'Straßenkinder - Die Kinder (Kids)',
    subtitleAr: 'أطفال الشوارع · العمل التطوعي للسيدة إيدلر مع المشردين والأطفال',
    guestName: 'Frau Edler',
    moderatorLabel: 'Moderatorin',
    items: [
      {
        number: 46,
        statement:
          'Frau Edler arbeitete früher für die Verkehrsbetriebe Leipzig.',
        solution: true,
        question:
          'Frau Edler, Sie engagieren sich seit Jahrzehnten für Kinder auf der Straße. Was war eigentlich Ihr früherer Beruf?',
        answer:
          'Ich habe früher viele Jahre lang bei den Leipziger Verkehrsbetrieben gearbeitet, bevor ich in den Ruhestand ging.',
        evidenceQuote:
          'Ich habe früher viele Jahre lang bei den Leipziger Verkehrsbetrieben gearbeitet',
        explanationDe:
          'Richtig: Frau Edler war früher bei den Verkehrsbetrieben Leipzig beschäftigt.',
        explanationAr:
          'صحيح: عملت السيدة إيدلر سابقاً في هيئة النقل العام في لايبزيغ.',
      },
      {
        number: 47,
        statement:
          'Zum ersten Mal wurde sie in Frankfurt mit dem Problem der Straßenkinder konfrontiert.',
        solution: true,
        question:
          'Wann sind Sie denn zum ersten Mal auf das Schicksal von Straßenkindern aufmerksam geworden?',
        answer:
          'Das war kurz nach der Wende bei einem Besuch in Frankfurt am Main: Dort wurde ich zum ersten Mal direkt mit dem Problem der Straßenkinder konfrontiert.',
        evidenceQuote:
          'in Frankfurt am Main: Dort wurde ich zum ersten Mal direkt mit dem Problem der Straßenkinder konfrontiert',
        explanationDe:
          'Richtig: In Frankfurt begegnete sie dem Problem der Straßenkinder zum ersten Mal.',
        explanationAr:
          'صحيح: واجهت مشكلة أطفال الشوارع لأول مرة خلال زيارة إلى فرانكفورت.',
      },
      {
        number: 48,
        statement:
          'Zu Anfang kümmerte sie sich um obdachlose Erwachsene.',
        solution: true,
        question:
          'Haben Sie Ihre Hilfsaktion direkt mit Jugendlichen begonnen?',
        answer:
          'Nein, ganz am Anfang habe ich mich in Leipzig zuerst um obdachlose Erwachsene gekümmert und warmes Essen verteilt, bevor die ersten Jugendlichen dazukamen.',
        evidenceQuote:
          'ganz am Anfang habe ich mich in Leipzig zuerst um obdachlose Erwachsene gekümmert',
        explanationDe:
          'Richtig: Zunächst half sie obdachlosen Erwachsenen, später auch Straßenkindern.',
        explanationAr:
          'صحيح: اعتنت في البداية بالبالغين المشردين قبل أن تبدأ مساعدة الأطفال.',
      },
      {
        number: 49,
        statement: 'Sie hat den Straßenkindern immer Geld gegeben.',
        solution: false,
        question:
          'Haben Sie den Kindern einfach Bargeld in die Hand gedrückt, wenn sie danach fragten?',
        answer:
          'Nein, Bargeld habe ich ihnen grundsätzlich nie gegeben; ich habe stattdessen lieber gemeinsam mit ihnen Essen oder warme Kleidung gekauft.',
        evidenceQuote:
          'Bargeld habe ich ihnen grundsätzlich nie gegeben',
        explanationDe:
          'Falsch: Sie gab den Kindern kein Bargeld, sondern kaufte Lebensmittel oder Kleidung.',
        explanationAr:
          'خطأ: لم تكن تعطي الأطفال نقوداً، بل كانت تشتري لهم الطعام أو الملابس.',
      },
      {
        number: 50,
        statement:
          'Die Kinder (Kids) wollten, nach Meinung von Frau Edler, Zigaretten kaufen.',
        solution: true,
        question: 'Warum wollten Sie kein Bargeld herausgeben?',
        answer:
          'Weil ich schnell gemerkt habe, dass die Kids sich von dem Geld meistens nur Zigaretten kaufen wollten statt etwas Vernünftiges zu essen.',
        evidenceQuote:
          'dass die Kids sich von dem Geld meistens nur Zigaretten kaufen wollten',
        explanationDe:
          'Richtig: Frau Edler war überzeugt, dass die Kinder das Geld für Zigaretten ausgeben wollten.',
        explanationAr:
          'صحيح: كانت السيدة إيدلر تعتقد أن الأطفال أرادوا المال لشراء السجائر.',
      },
      {
        number: 51,
        statement:
          'Sie hat mit den Kindern in leer stehenden Häusern übernachtet.',
        solution: true,
        question:
          'Wie haben Sie denn das Vertrauen dieser sehr misstrauischen Jugendlichen gewonnen?',
        answer:
          'Indem ich wirklich bei ihnen war — ich habe sogar mehrfach mit den Kindern in leer stehenden Häusern auf Matratzen übernachtet, damit sie merkten, dass ich sie ernst nehme.',
        evidenceQuote:
          'ich habe sogar mehrfach mit den Kindern in leer stehenden Häusern auf Matratzen übernachtet',
        explanationDe:
          'Richtig: Um Vertrauen aufzubauen, übernachtete sie tatsächlich mit ihnen in leer stehenden Häusern.',
        explanationAr:
          'صحيح: باتت معهم فعلاً في مبانٍ مهجورة لكسب ثقتهم.',
      },
      {
        number: 52,
        statement:
          'Die Kolleginnen hatten anfangs kein Verständnis für ihr Engagement.',
        solution: true,
        question:
          'Wie haben Ihre Kolleginnen bei der Arbeit auf diesen ungewöhnlichen Einsatz reagiert?',
        answer:
          'Am Anfang haben meine Kolleginnen nur den Kopf geschüttelt und hatten überhaupt kein Verständnis für mein Engagement nach Feierabend.',
        evidenceQuote:
          'hatten überhaupt kein Verständnis für mein Engagement',
        explanationDe:
          'Richtig: Zu Beginn stieß ihr Einsatz bei den Kolleginnen auf Unverständnis.',
        explanationAr:
          'صحيح: لم تتفهم زميلاتها في البداية التزامها وعملها التطوعي.',
      },
      {
        number: 53,
        statement:
          'Die Zahl der Kinder, die an den Weihnachtsfeiern teilnehmen, ist seit 1990 stark gesunken.',
        solution: false,
        question:
          'Kommen heute deutlich weniger Kinder zu Ihren Weihnachtsfeiern als Anfang der Neunzigerjahre?',
        answer:
          'Leider im Gegenteil: Seit 1990 ist die Zahl der Kinder auf unseren Weihnachtsfeiern nicht gesunken, sondern kontinuierlich gestiegen.',
        evidenceQuote:
          'Seit 1990 ist die Zahl der Kinder auf unseren Weihnachtsfeiern nicht gesunken, sondern kontinuierlich gestiegen',
        explanationDe:
          'Falsch: Die Teilnehmerzahl ist seit 1990 gestiegen, nicht gesunken.',
        explanationAr:
          'خطأ: ارتفع عدد الأطفال المشاركين في حفلات عيد الميلاد منذ 1990 ولم ينخفض.',
      },
      {
        number: 54,
        statement:
          'Sie sammelt noch heute bei den früheren Kollegen Geld für die Straßenkinder.',
        solution: true,
        question:
          'Unterstützen Sie Ihre ehemaligen Arbeitskollegen inzwischen bei den Spenden?',
        answer:
          'Ja, wunderbar sogar! Ich gehe noch heute regelmäßig in meinem alten Betrieb vorbei und sammle bei den früheren Kollegen Geld für die Straßenkinder.',
        evidenceQuote:
          'sammle bei den früheren Kollegen Geld für die Straßenkinder',
        explanationDe:
          'Richtig: Sie sammelt auch heute noch Spenden bei ihren ehemaligen Kollegen.',
        explanationAr:
          'صحيح: ما زالت تجمع التبرعات حتى اليوم من زملائها السابقين لصالح أطفال الشوارع.',
      },
      {
        number: 55,
        statement:
          'Mit einer Büchse herumzulaufen, ist ihr manchmal peinlich.',
        solution: false,
        question:
          'Ist es Ihnen nicht manchmal unangenehm, mit der Sammelbüchse um Geld zu bitten?',
        answer:
          'Überhaupt nicht! Mit der Büchse herumzulaufen ist mir nicht ein bisschen peinlich, schließlich bettle ich ja nicht für mich, sondern für die Kinder.',
        evidenceQuote:
          'Mit der Büchse herumzulaufen ist mir nicht ein bisschen peinlich',
        explanationDe:
          'Falsch: Es ist ihr keineswegs peinlich, für die Kinder Spenden zu sammeln.',
        explanationAr:
          'خطأ: لا تشعر بالحرج إطلاقاً من التجول بصندوق التبرعات لأنها تفعل ذلك لأجل الأطفال.',
      },
    ],
  },

  // =========================================================================
  // 46 Familie - Eltern (Key: 46 R, 47 R, 48 R, 49 F, 50 F, 51 R, 52 R, 53 R, 54 R, 55 R)
  // =========================================================================
  {
    topicNumber: 46,
    tocTitle: 'Familie - Eltern',
    subtitleAr: 'الأسرة والآباء · رعاية الأطفال والشباب خارج الأسرة والوقاية الأسرية',
    guestName: 'Herr Blaschitz',
    moderatorLabel: 'Moderatorin',
    items: [
      {
        number: 46,
        statement:
          'Fast 11500 Kinder leben nicht bei ihren leiblichen Eltern.',
        solution: true,
        question:
          'Herr Blaschitz, wie viele Kinder und Jugendliche wachsen derzeit eigentlich außerhalb ihrer Herkunftsfamilie auf?',
        answer:
          'Aktuellen Zahlen zufolge leben fast elftausendfünfhundert Kinder und Jugendliche nicht bei ihren leiblichen Eltern, sondern in Pflegefamilien oder Wohngruppen.',
        evidenceQuote:
          'leben fast elftausendfünfhundert Kinder und Jugendliche nicht bei ihren leiblichen Eltern',
        explanationDe:
          'Richtig: Fast 11.500 Kinder leben nicht bei ihren leiblichen Eltern.',
        explanationAr:
          'صحيح: يعيش قرابة 11500 طفل بعيداً عن والديهم البيولوجيين.',
      },
      {
        number: 47,
        statement:
          'Früher wurden Fälle von Gewalt in der Familie oft nicht bekannt.',
        solution: true,
        question:
          'Steigt die Zahl der Meldungen, weil es heute mehr Gewalt gibt als früher?',
        answer:
          'Nicht unbedingt — früher wurden Fälle von Gewalt in der Familie einfach viel öfter verschwiegen und blieben hinter verschlossenen Türen unbekannt.',
        evidenceQuote:
          'früher wurden Fälle von Gewalt in der Familie einfach viel öfter verschwiegen und blieben hinter verschlossenen Türen unbekannt',
        explanationDe:
          'Richtig: Früher blieben viele Fälle familiärer Gewalt im Verborgenen.',
        explanationAr:
          'صحيح: كانت حالات العنف الأسري في الماضي تُكتم ولا يُعرف عنها كثيراً.',
      },
      {
        number: 48,
        statement:
          'Kinder werden nicht sofort von ihren Familien getrennt.',
        solution: true,
        question:
          'Greift das Jugendamt bei Problemen immer sofort ein und nimmt die Kinder mit?',
        answer:
          'Nein, das ist immer nur der allerletzte Ausweg: Kinder werden nicht sofort von ihren Familien getrennt, zuerst versuchen wir mit intensiver Beratung zu helfen.',
        evidenceQuote:
          'Kinder werden nicht sofort von ihren Familien getrennt',
        explanationDe:
          'Richtig: Eine Trennung erfolgt nicht sofort, sondern erst nach anderen Hilfsangeboten.',
        explanationAr:
          'صحيح: لا يُفصل الأطفال فوراً عن أسرهم، بل تُقدم الاستشارة والمساعدة أولاً.',
      },
      {
        number: 49,
        statement:
          'Materielle Unterstützung wie Elektrogeräte kann keine Hilfe sein.',
        solution: false,
        question:
          'Bringt konkrete materielle Hilfe, etwa eine neue Waschmaschine, in überlasteten Familien überhaupt etwas?',
        answer:
          'Doch, sehr oft sogar! Gerade materielle Unterstützung wie dringend benötigte Elektrogeräte kann den Alltag enorm entlasten und eine wichtige Hilfe sein.',
        evidenceQuote:
          'materielle Unterstützung wie dringend benötigte Elektrogeräte kann den Alltag enorm entlasten und eine wichtige Hilfe sein',
        explanationDe:
          'Falsch: Materielle Hilfe wie Elektrogeräte kann Familien sehr wohl konkret entlasten.',
        explanationAr:
          'خطأ: يمكن للدعم المادي مثل الأجهزة الكهربائية أن يخفف العبء ويساعد الأسر بالفعل.',
      },
      {
        number: 50,
        statement:
          'Die Nachmittagsbetreuung für die ältesten Kinder ist kostenlos.',
        solution: false,
        question:
          'Ist die Nachmittagsbetreuung für die älteren Kinder für alle Familien komplett gebührenfrei?',
        answer:
          'Leider nein, gerade für die ältesten Kinder müssen die Eltern bei der Nachmittagsbetreuung immer noch einen monatlichen Beitrag zahlen.',
        evidenceQuote:
          'gerade für die ältesten Kinder müssen die Eltern bei der Nachmittagsbetreuung immer noch einen monatlichen Beitrag zahlen',
        explanationDe:
          'Falsch: Die Nachmittagsbetreuung für die ältesten Kinder ist nicht kostenlos.',
        explanationAr:
          'خطأ: رعاية ما بعد الظهيرة للأطفال الأكبر سناً ليست مجانية وتتطلب رسوماً شهرية.',
      },
      {
        number: 51,
        statement:
          'In Skandinavien gibt es eine bessere Familienvorsorge.',
        solution: true,
        question:
          'Gibt es Länder, von denen wir bei der präventiven Familienarbeit lernen könnten?',
        answer:
          'Auf jeden Fall! In Skandinavien gibt es seit Langem eine deutlich bessere und früher ansetzende Familienvorsorge als bei uns.',
        evidenceQuote:
          'In Skandinavien gibt es seit Langem eine deutlich bessere und früher ansetzende Familienvorsorge',
        explanationDe:
          'Richtig: Skandinavien dient als Vorbild für eine bessere Familienvorsorge.',
        explanationAr:
          'صحيح: تتمتع الدول الإسكندنافية برعاية ووقاية أسرية أفضل وأكثر تطوراً.',
      },
      {
        number: 52,
        statement:
          'Früher lernte man Erziehung an Modellsituationen in der Großfamilie.',
        solution: true,
        question:
          'Warum fühlen sich heute so viele junge Eltern mit der Erziehung überfordert?',
        answer:
          'Früher lebte man in der Großfamilie und lernte Erziehung ganz selbstverständlich an alltäglichen Modellsituationen mit Großeltern, Tanten und jüngeren Geschwistern.',
        evidenceQuote:
          'lernte Erziehung ganz selbstverständlich an alltäglichen Modellsituationen',
        explanationDe:
          'Richtig: In Großfamilien lernte man früher Erziehung direkt an Vorbildsituationen.',
        explanationAr:
          'صحيح: في الماضي كان الناس يتعلمون التربية من المواقف اليومية داخل الأسرة الممتدة.',
      },
      {
        number: 53,
        statement:
          'Der Kontakt zwischen Kindern und leiblichen Eltern wird möglichst erhalten.',
        solution: true,
        question:
          'Wenn ein Kind doch in einer Pflegefamilie lebt — bricht dann jede Verbindung zu den Eltern ab?',
        answer:
          'Nein, sofern es dem Kindeswohl nicht schadet, wird der regelmäßige Kontakt zwischen Kindern und leiblichen Eltern nach Möglichkeit erhalten.',
        evidenceQuote:
          'wird der regelmäßige Kontakt zwischen Kindern und leiblichen Eltern nach Möglichkeit erhalten',
        explanationDe:
          'Richtig: Man bemüht sich, den Kontakt zu den leiblichen Eltern aufrechtzuerhalten.',
        explanationAr:
          'صحيح: يُحافظ قدر الإمكان على التواصل بين الأطفال ووالديهم البيولوجيين.',
      },
      {
        number: 54,
        statement:
          'Es gibt spezielle WGs für Jugendliche, die nicht bei ihren Eltern leben.',
        solution: true,
        question:
          'Wo wohnen ältere Jugendliche, die nicht mehr in einer Pflegefamilie leben möchten?',
        answer:
          'Für Jugendliche, die nicht bei ihren Eltern leben, bieten wir spezielle betreute Wohngemeinschaften, also WGs, an, in denen sie Schritt für Schritt selbstständig werden.',
        evidenceQuote:
          'bieten wir spezielle betreute Wohngemeinschaften, also WGs, an',
        explanationDe:
          'Richtig: Es gibt eigene betreute WGs für Jugendliche ohne Elternhaus.',
        explanationAr:
          'صحيح: توجد مساكن مشتركة خاصة (WGs) للشباب الذين لا يعيشون مع والديهم.',
      },
      {
        number: 55,
        statement: 'Herr Blaschitz bittet die Hörer um Unterstützung.',
        solution: true,
        question:
          'Zum Abschluss unseres Gesprächs: Haben Sie noch einen Wunsch an unsere Hörerinnen und Hörer?',
        answer:
          'Ja, ich möchte unsere Hörer herzlich um Unterstützung bitten — sei es als ehrenamtlicher Pate, als Pflegefamilie oder mit einer kleinen Spende.',
        evidenceQuote:
          'ich möchte unsere Hörer herzlich um Unterstützung bitten',
        explanationDe:
          'Richtig: Am Ende ruft Herr Blaschitz die Hörer ausdrücklich zur Unterstützung auf.',
        explanationAr:
          'صحيح: يطلب السيد بلاشيتس من المستمعين في ختام المقابلة تقديم الدعم.',
      },
    ],
  },

  // =========================================================================
  // 47 Revolution Day (Key: 46 R, 47 R, 48 F, 49 F, 50 R, 51 R, 52 F, 53 R, 54 F, 55 F)
  // =========================================================================
  {
    topicNumber: 47,
    tocTitle: 'Revolution Day',
    subtitleAr: 'يوم ثورة الأزياء (Fashion Revolution Day) · الأزياء العادلة وحقوق عمال النسيج',
    guestName: 'Frau Lindner',
    moderatorLabel: 'Moderatorin',
    items: [
      {
        number: 46,
        statement: 'Am 24. April ist der Fashion Revolution Day.',
        solution: true,
        question:
          'Frau Lindner, jedes Jahr im Frühling machen weltweit Aktivisten auf Missstände in der Modeindustrie aufmerksam. Wann genau findet der Fashion Revolution Day statt?',
        answer:
          'Der Fashion Revolution Day findet jedes Jahr am 24. April statt und erinnert uns daran zu fragen, wer eigentlich unsere Kleidung näht.',
        evidenceQuote:
          'Der Fashion Revolution Day findet jedes Jahr am 24. April statt',
        explanationDe:
          'Richtig: Der Fashion Revolution Day wird am 24. April begangen.',
        explanationAr:
          'صحيح: يُصادف يوم ثورة الأزياء الرابع والعشرين من أبريل كل عام.',
      },
      {
        number: 47,
        statement:
          'Der Anlass für den Fashion Revolution Day ist der Einsturz des Fabrikgebäudes in Bangladesch.',
        solution: true,
        question: 'Welches konkrete Ereignis gab den Anstoß zu diesem Aktionstag?',
        answer:
          'Der traurige Anlass für den Fashion Revolution Day war der verheerende Einsturz des Textilfabrikgebäudes Rana Plaza in Bangladesch im April 2013.',
        evidenceQuote:
          'Der traurige Anlass für den Fashion Revolution Day war der verheerende Einsturz des Textilfabrikgebäudes Rana Plaza in Bangladesch',
        explanationDe:
          'Richtig: Der Tag geht auf den Fabrikeinsturz in Bangladesch zurück.',
        explanationAr:
          'صحيح: السبب المباشر لإطلاق هذا اليوم هو انهيار مبنى مصنع النسيج في بنغلاديش.',
      },
      {
        number: 48,
        statement:
          'Nur wenige Menschen wurden beim Einsturz schwer verletzt.',
        solution: false,
        question:
          'Gab es bei dem Unglück abgesehen von den Todesopfern nur wenige Schwerverletzte?',
        answer:
          'Leider ganz im Gegenteil: Neben über tausend Toten wurden mehr als zweitausend Menschen bei dem Einsturz zum Teil lebensgefährlich verletzt.',
        evidenceQuote:
          'wurden mehr als zweitausend Menschen bei dem Einsturz zum Teil lebensgefährlich verletzt',
        explanationDe:
          'Falsch: Über zweitausend Menschen wurden schwer verletzt, nicht nur wenige.',
        explanationAr:
          'خطأ: أُصيب أكثر من ألفي شخص بجروح خطيرة في الانهيار وليس عدداً قليلاً.',
      },
      {
        number: 49,
        statement: 'An diesem Tag wird nur schwarze Kleidung getragen.',
        solution: false,
        question:
          'Tragen die Teilnehmer am Fashion Revolution Day als Zeichen der Trauer ausschließlich schwarze Kleidung?',
        answer:
          'Nein, die Farbe spielt keine Rolle — man zieht vielmehr ein normales Kleidungsstück auf links an, sodass das Etikett außen sichtbar ist, und postet ein Foto.',
        evidenceQuote:
          'die Farbe spielt keine Rolle — man zieht vielmehr ein normales Kleidungsstück auf links an',
        explanationDe:
          'Falsch: Man trägt keine ausschließlich schwarze Kleidung, sondern Kleidung auf links gedreht.',
        explanationAr:
          'خطأ: لا يُرتدى اللون الأسود فقط، بل تُلبس الملابس بالمقلوب لإظهار ملصق الصنع.',
      },
      {
        number: 50,
        statement: 'Eine Näherin verdient dort ca. 20 Cent.',
        solution: true,
        question:
          'Wie viel kommt von einem billigen T-Shirt eigentlich bei einer Näherin an?',
        answer:
          'Oft erschreckend wenig: Eine Näherin verdient dort pro Stunde oder pro gefertigtem Stück gerade einmal circa zwanzig Cent.',
        evidenceQuote:
          'Eine Näherin verdient dort pro Stunde oder pro gefertigtem Stück gerade einmal circa zwanzig Cent',
        explanationDe:
          'Richtig: Der Verdienst einer Näherin liegt bei etwa 20 Cent.',
        explanationAr:
          'صحيح: لا تكسب الخياطة هناك سوى نحو عشرين سنتاً فقط.',
      },
      {
        number: 51,
        statement:
          'The Clean Clothes Kampagne fordert bereits seit Jahren einen existenzsichernden Lohn.',
        solution: true,
        question:
          'Welche Forderung stellt die Clean Clothes Kampagne an die großen Modekonzerne?',
        answer:
          'Die Clean Clothes Kampagne fordert bereits seit vielen Jahren verbindliche Sicherheitsstandards und vor allem einen existenzsichernden Lohn für alle Textilarbeiter.',
        evidenceQuote:
          'Die Clean Clothes Kampagne fordert bereits seit vielen Jahren verbindliche Sicherheitsstandards und vor allem einen existenzsichernden Lohn',
        explanationDe:
          'Richtig: Die Clean Clothes Kampagne setzt sich seit Jahren für existenzsichernde Löhne ein.',
        explanationAr:
          'صحيح: تطالب حملة «Clean Clothes» منذ سنوات بأجر يكفي لتأمين سبل العيش.',
      },
      {
        number: 52,
        statement:
          'Faire Mode ist im Geschäft teurer, weil größere Serien produziert werden.',
        solution: false,
        question:
          'Warum kosten fair produzierte Kleidungsstücke im Laden meistens mehr?',
        answer:
          'Zum einen wegen fairer Löhne und hochwertiger Materialien, zum anderen gerade weil dort viel kleinere Stückzahlen und eben keine riesigen Massen-Serien produziert werden.',
        evidenceQuote:
          'weil dort viel kleinere Stückzahlen und eben keine riesigen Massen-Serien produziert werden',
        explanationDe:
          'Falsch: Faire Mode ist teurer, weil kleinere Serien (nicht größere) produziert werden und faire Löhne gezahlt werden.',
        explanationAr:
          'خطأ: الأزياء العادلة أغلى بسبب إنتاج كميات أصغر (وليس سلاسل أكبر) ودفع أجور عادلة.',
      },
      {
        number: 53,
        statement:
          'Eine andere Attraktion ist das Filmscreening des Films "Traceable".',
        solution: true,
        question:
          'Was bieten Sie den Besuchern auf Ihrer Veranstaltung am 24. April noch an?',
        answer:
          'Eine weitere besondere Attraktion unseres Programms ist das kostenlose Filmscreening der Dokumentation „Traceable“ über Lieferketten in der Modewelt.',
        evidenceQuote:
          'ist das kostenlose Filmscreening der Dokumentation „Traceable“',
        explanationDe:
          'Richtig: Die Vorführung des Films „Traceable“ gehört zu den Attraktionen.',
        explanationAr:
          'صحيح: يُعد عرض فيلم «Traceable» أحد أبرز فقرات الفعالية.',
      },
      {
        number: 54,
        statement: 'Nach dem Film ist die Veranstaltung zu Ende.',
        solution: false,
        question: 'Gehen die Gäste direkt nach dem Abspann nach Hause?',
        answer:
          'Nein, nach dem Film geht es erst richtig weiter: Wir laden zu einer Podiumsdiskussion mit Designern und anschließend zu einer Kleidertauschparty ein.',
        evidenceQuote:
          'nach dem Film geht es erst richtig weiter: Wir laden zu einer Podiumsdiskussion mit Designern',
        explanationDe:
          'Falsch: Nach dem Film folgen noch eine Diskussion und weitere Programmpunkte.',
        explanationAr:
          'خطأ: لا تنتهي الفعالية بعد الفيلم، بل تتبعها ندوة نقاشية وتبادل ملابس.',
      },
      {
        number: 55,
        statement:
          'Weitere Informationen können auf der Webseite traceable.org abgerufen werden.',
        solution: false,
        question:
          'Findet man das gesamte Veranstaltungsprogramm auf der Seite traceable.org?',
        answer:
          'Nein, unter traceable.org gibt es nur Infos zum Film selbst; alle Details und Termine unserer Aktionen stehen auf fashionrevolution.org.',
        evidenceQuote:
          'alle Details und Termine unserer Aktionen stehen auf fashionrevolution.org',
        explanationDe:
          'Falsch: Die weiteren Veranstaltungsinformationen stehen auf fashionrevolution.org, nicht auf traceable.org.',
        explanationAr:
          'خطأ: تتوفر معلومات الفعالية على موقع fashionrevolution.org وليس على traceable.org.',
      },
    ],
  },

  // =========================================================================
  // 48 Bicycle (Key: 46 F, 47 F, 48 R, 49 F, 50 F, 51 R, 52 F, 53 F, 54 R, 55 F)
  // =========================================================================
  {
    topicNumber: 48,
    tocTitle: 'Bicycle',
    subtitleAr: 'مشروع بايسكل (Bicycle) · ورشة الدراجات الاجتماعية وتوظيف الشباب في غراتس',
    guestName: 'Gert Kronheimer',
    moderatorLabel: 'Moderatorin',
    items: [
      {
        number: 46,
        statement: 'Das ist ein Interview mit dem Restaurant "Bicycle".',
        solution: false,
        question:
          'Heute sprechen wir mit Gert Kronheimer über das Grazer Projekt „Bicycle“. Manche denken beim Namen vielleicht an ein Café oder Restaurant — was steckt wirklich dahinter?',
        answer:
          'Kein Restaurant, sondern ein sozialökonomischer Fahrradbetrieb: Wir reparieren, verkaufen und verleihen Fahrräder und bilden junge Menschen aus.',
        evidenceQuote:
          'Kein Restaurant, sondern ein sozialökonomischer Fahrradbetrieb',
        explanationDe:
          'Falsch: „Bicycle“ ist ein sozialökonomischer Fahrradbetrieb, kein Restaurant.',
        explanationAr:
          'خطأ: «Bicycle» ليس مطعماً، بل مشروع اجتماعي لإصلاح وبيع الدراجات.',
      },
      {
        number: 47,
        statement: 'Gert Kronheim ist der alleinige Gründer von Bicycle.',
        solution: false,
        question:
          'Haben Sie das Projekt damals ganz im Alleingang ins Leben gerufen?',
        answer:
          'Nein, ich war nicht der alleinige Gründer: Wir waren eine kleine Gruppe aus fünf engagierten Freunden und Sozialarbeitern, die gemeinsam gestartet sind.',
        evidenceQuote:
          'ich war nicht der alleinige Gründer: Wir waren eine kleine Gruppe aus fünf engagierten Freunden',
        explanationDe:
          'Falsch: Bicycle wurde von einer Gruppe gegründet, nicht von ihm allein.',
        explanationAr:
          'خطأ: لم يكن المؤسس الوحيد، بل أسست المشروع مجموعة من خمسة أصدقاء.',
      },
      {
        number: 48,
        statement:
          'Bicycle bietet Arbeitsplätze für junge Leute, die schon länger arbeitslos sind.',
        solution: true,
        question: 'Wen genau unterstützen Sie mit Ihrem Beschäftigungsprojekt?',
        answer:
          'Unser Kernziel ist es, befristete Arbeitsplätze und Qualifizierung für junge Leute anzubieten, die schon länger arbeitslos sind und wieder im Berufsleben Fuß fassen wollen.',
        evidenceQuote:
          'befristete Arbeitsplätze und Qualifizierung für junge Leute anzubieten, die schon länger arbeitslos sind',
        explanationDe:
          'Richtig: Bicycle schafft Arbeitsplätze für langzeitarbeitslose Jugendliche.',
        explanationAr:
          'صحيح: يوفر المشروع فرص عمل للشباب العاطلين عن العمل منذ فترة طويلة.',
      },
      {
        number: 49,
        statement: 'Bicycle gibt es schon seit 1926.',
        solution: false,
        question:
          'Besteht Ihr Betrieb wirklich schon seit fast hundert Jahren, also seit 1926?',
        answer:
          'Oh nein, da liegt eine Zahlendreher-Verwechslung vor: Bicycle wurde erst im Jahr 1986 gegründet, nicht 1926.',
        evidenceQuote: 'Bicycle wurde erst im Jahr 1986 gegründet, nicht 1926',
        explanationDe:
          'Falsch: Bicycle existiert seit 1986, nicht seit 1926.',
        explanationAr:
          'خطأ: تأسس مشروع «Bicycle» عام 1986 وليس عام 1926.',
      },
      {
        number: 50,
        statement:
          'Anlass für die Gründung von Bicycle war die steigende Arbeitslosigkeit Anfang der 80er Jahre.',
        solution: false,
        question:
          'War die steigende Arbeitslosigkeit Anfang der Achtzigerjahre der einzige direkte Anlass für Ihre Gründung?',
        answer:
          'Nein, der eigentliche Auslöser war Mitte der Achtziger ein Umweltprojekt zur Verkehrsberuhigung in der Innenstadt, aus dem erst später das Beschäftigungsmodell entstand.',
        evidenceQuote:
          'der eigentliche Auslöser war Mitte der Achtziger ein Umweltprojekt zur Verkehrsberuhigung',
        explanationDe:
          'Falsch: Anlass war nicht die Arbeitslosigkeit Anfang der 80er, sondern ein späteres Umwelt- und Mobilitätsprojekt.',
        explanationAr:
          'خطأ: لم تكن البطالة في مطلع الثمانينيات هي السبب، بل مشروع بيئي لتنظيم المرور لاحقاً.',
      },
      {
        number: 51,
        statement:
          'Gert Kronheimer findet, dass das Fahrrad für junge Leute interessant ist.',
        solution: true,
        question:
          'Lassen sich Jugendliche heute überhaupt für Fahrradtechnik begeistern?',
        answer:
          'Absolut! Ich merke jeden Tag, dass das Fahrrad für junge Leute ein extrem interessantes, greifbares Thema ist, weil man sofort sichtbare Ergebnisse schafft.',
        evidenceQuote:
          'dass das Fahrrad für junge Leute ein extrem interessantes, greifbares Thema ist',
        explanationDe:
          'Richtig: Er hält das Fahrrad für ein sehr attraktives Arbeitsfeld für Jugendliche.',
        explanationAr:
          'صحيح: يرى غيرت كرونهايمر أن الدراجة موضوع شيق وجذاب جداً للشباب.',
      },
      {
        number: 52,
        statement:
          'Das Fahrrad ist heute leider sehr unpopulär geworden.',
        solution: false,
        question:
          'Verliert das Fahrrad im Zeitalter der Autos bei Ihnen in der Stadt an Bedeutung?',
        answer:
          'Im Gegenteil! Das Fahrrad erlebt einen riesigen Boom und ist heute so populär wie nie zuvor, gerade auch durch E-Bikes und Lastenräder.',
        evidenceQuote: 'ist heute so populär wie nie zuvor',
        explanationDe:
          'Falsch: Das Fahrrad ist heute äußerst beliebt, keineswegs unpopulär.',
        explanationAr:
          'خطأ: على العكس تماماً، تحظى الدراجة اليوم بشعبية هائلة أكثر من أي وقت مضى.',
      },
      {
        number: 53,
        statement: 'Bei Bicycle kann man nur Vollzeit arbeiten.',
        solution: false,
        question:
          'Müssen alle Mitarbeiterinnen und Mitarbeiter bei Ihnen eine volle Vierzig-Stunden-Woche leisten?',
        answer:
          'Nein, gerade für junge Eltern oder Menschen mit gesundheitlichen Einschränkungen bieten wir neben Vollzeit natürlich auch flexible Teilzeitmodelle an.',
        evidenceQuote:
          'bieten wir neben Vollzeit natürlich auch flexible Teilzeitmodelle an',
        explanationDe:
          'Falsch: Bei Bicycle sind auch Teilzeitstellen möglich, nicht nur Vollzeit.',
        explanationAr:
          'خطأ: لا يقتصر العمل على الدوام الكامل فقط، بل تتوفر أيضاً نماذج للدوام الجزئي.',
      },
      {
        number: 54,
        statement:
          'Bei Bicycle werden im Jahr ungefähr 10000 Fahrräder repariert.',
        solution: true,
        question: 'Wie viele Räder gehen pro Jahr durch Ihre Werkstätten?',
        answer:
          'Unsere Werkstätten sind bestens ausgelastet: Pro Jahr reparieren wir bei Bicycle mittlerweile ungefähr zehntausend Fahrräder.',
        evidenceQuote:
          'Pro Jahr reparieren wir bei Bicycle mittlerweile ungefähr zehntausend Fahrräder',
        explanationDe:
          'Richtig: Jährlich werden rund 10.000 Fahrräder repariert.',
        explanationAr:
          'صحيح: يتم إصلاح نحو عشرة آلاف دراجة سنوياً في ورش المشروع.',
      },
      {
        number: 55,
        statement:
          'Sibylle Hartung ist nur eine Assistentin und keine Expertin für technische Fragen.',
        solution: false,
        question:
          'Ihre Kollegin Sibylle Hartung kümmert sich ja eher um den Empfang und weniger um Technik, stimmt das?',
        answer:
          'Da täuschen Sie sich gewaltig: Sibylle Hartung ist ausgebildete Zweiradmechaniker-Meisterin und unsere absolute Expertin für alle kniffligen technischen Fragen.',
        evidenceQuote:
          'Sibylle Hartung ist ausgebildete Zweiradmechaniker-Meisterin und unsere absolute Expertin für alle kniffligen technischen Fragen',
        explanationDe:
          'Falsch: Sibylle Hartung ist Mechanikermeisterin und technische Expertin, keine bloße Assistentin.',
        explanationAr:
          'خطأ: سيبيله هارتونغ ليست مجرد مساعدة، بل هي خبيرة فنية وميكانيكية معتمدة.',
      },
    ],
  },

  // =========================================================================
  // 49 Die Radiosendung (Key: 46 F, 47 R, 48 F, 49 R, 50 R, 51 F, 52 F, 53 R, 54 R, 55 F)
  // =========================================================================
  {
    topicNumber: 49,
    tocTitle: 'Die Radiosendung',
    subtitleAr: 'البرنامج الإذاعي · عدّاءة الألتراماراثون إيفا كوبر والتدريب القاسي',
    guestName: 'Eva Küpper',
    moderatorLabel: 'Moderator',
    items: [
      {
        number: 46,
        statement:
          'Die Radiosendung stellt wöchentlich Leute aus ganz Deutschland vor.',
        solution: false,
        question:
          'Hallo und herzlich willkommen zu unserer Sendung „Menschen aus unserer Region“! Heute porträtieren wir wieder eine ganz besondere Frau aus unserer Stadt: Eva Küpper.',
        answer:
          'Hallo, danke für die Einladung! Ich freue mich sehr, heute hier in Ihrer regionalen Wochensendung über meine Leidenschaft fürs Laufen zu sprechen.',
        evidenceQuote:
          'heute hier in Ihrer regionalen Wochensendung über meine Leidenschaft fürs Laufen zu sprechen',
        explanationDe:
          'Falsch: Die Sendung stellt Menschen aus der Region vor, nicht aus ganz Deutschland.',
        explanationAr:
          'خطأ: يستضيف البرنامج الأسبوعي شخصيات من المنطقة المحلية وليس من كل أنحاء ألمانيا.',
      },
      {
        number: 47,
        statement:
          'Eva Küpper läuft im Training wenigstens einmal pro Woche auch über die Marathondistanz.',
        solution: true,
        question:
          'Sie laufen Ultramarathons über hundert Kilometer. Wie lang sind denn Ihre normalen Trainingsläufe?',
        answer:
          'Um die Ausdauer zu halten, laufe ich im Training mindestens einmal pro Woche eine Strecke, die über die klassische Marathondistanz von 42 Kilometern hinausgeht.',
        evidenceQuote:
          'laufe ich im Training mindestens einmal pro Woche eine Strecke, die über die klassische Marathondistanz von 42 Kilometern hinausgeht',
        explanationDe:
          'Richtig: Mindestens einmal wöchentlich absolviert sie im Training mehr als eine Marathondistanz.',
        explanationAr:
          'صحيح: تركض إيفا في التدريب مرة واحدة أسبوعياً على الأقل مسافة تتجاوز الماراثون.',
      },
      {
        number: 48,
        statement:
          'Ihren Job als Bankangestellte würde Eva Küpper gerne kündigen.',
        solution: false,
        question:
          'Träumen Sie manchmal davon, Ihren Beruf als Bankangestellte an den Nagel zu hängen und Profi zu werden?',
        answer:
          'Nein, gar nicht! Ich mag meinen Job als Bankangestellte sehr und will ihn keinesfalls kündigen, weil er mir Struktur und einen tollen Ausgleich zum Sport gibt.',
        evidenceQuote:
          'Ich mag meinen Job als Bankangestellte sehr und will ihn keinesfalls kündigen',
        explanationDe:
          'Falsch: Sie möchte ihre Stelle bei der Bank behalten und nicht kündigen.',
        explanationAr:
          'خطأ: تحب وظيفتها في البنك ولا ترغب إطلاقاً في الاستقالة منها.',
      },
      {
        number: 49,
        statement:
          'Nach der Ausbildung hat Eva Küpper ihren Lebensstil radikal verändert.',
        solution: true,
        question: 'Waren Sie denn schon immer so sportlich?',
        answer:
          'Überhaupt nicht! Direkt nach meiner Ausbildung habe ich meinen Lebensstil radikal umgestellt — ich hörte mit dem Rauchen auf, ernährte mich gesund und begann zu laufen.',
        evidenceQuote:
          'Direkt nach meiner Ausbildung habe ich meinen Lebensstil radikal umgestellt',
        explanationDe:
          'Richtig: Nach ihrer Ausbildung änderte sie ihre Lebensweise grundlegend.',
        explanationAr:
          'صحيح: غيّرت أسلوب حياتها بشكل جذري بعد إنهاء تدريبها المهني.',
      },
      {
        number: 50,
        statement: 'Eva Küpper kommt ursprünglich aus München.',
        solution: true,
        question:
          'Sie leben jetzt im Rheinland — sind Sie auch hier aufgewachsen?',
        answer:
          'Nein, ursprünglich komme ich aus München; dort bin ich geboren und habe auch meine ganze Kindheit und Schulzeit verbracht.',
        evidenceQuote: 'ursprünglich komme ich aus München',
        explanationDe:
          'Richtig: Eva Küpper stammt ursprünglich aus München.',
        explanationAr:
          'صحيح: تنحدر إيفا كوبر في الأصل من مدينة ميونخ.',
      },
      {
        number: 51,
        statement:
          'Eva Küpper gefallen Dauerläufe in der Stadt genauso gut wie in den Bergen.',
        solution: false,
        question:
          'Macht Ihnen das Laufen durch die Stadt eigentlich genauso viel Spaß wie in den Bergen?',
        answer:
          'Ehrlich gesagt überhaupt nicht: Dauerläufe auf hartem Asphalt zwischen Ampeln in der Stadt mag ich viel weniger als ruhige Trails in den Bergen.',
        evidenceQuote:
          'Dauerläufe auf hartem Asphalt zwischen Ampeln in der Stadt mag ich viel weniger als ruhige Trails in den Bergen',
        explanationDe:
          'Falsch: Sie bevorzugt die Berge deutlich gegenüber Stadtläufen.',
        explanationAr:
          'خطأ: تفضل الجري في الجبال كثيراً ولا تستمتع بالجري في المدينة بالقدر نفسه.',
      },
      {
        number: 52,
        statement:
          'Während eines Ultramarathons wechselt Eva Küpper die Laufschuhe dreimal.',
        solution: false,
        question:
          'Wechseln Sie während eines langen Ultramarathons wirklich dreimal die Schuhe?',
        answer:
          'Nein, das wäre viel zu umständlich: Ich laufe die gesamte Strecke in einem einzigen gut eingelaufenen Paar Schuhe durch und wechsle höchstens einmal die Socken.',
        evidenceQuote:
          'Ich laufe die gesamte Strecke in einem einzigen gut eingelaufenen Paar Schuhe durch',
        explanationDe:
          'Falsch: Sie läuft den gesamten Ultramarathon in einem Paar Schuhe ohne dreifachen Wechsel.',
        explanationAr:
          'خطأ: لا تغيّر حذاءها ثلاث مرات، بل تركض السباق كاملاً بزوج واحد مريح.',
      },
      {
        number: 53,
        statement:
          'Die spezielle Uhr ist für Eva Küpper nicht nur im Training, sondern auch im Wettkampf wichtig.',
        solution: true,
        question:
          'Nutzen Sie Ihre GPS-Sportuhr vor allem zur Analyse im Training?',
        answer:
          'Nicht nur im Training: Meine spezielle Uhr ist für mich genauso im Wettkampf extrem wichtig, damit ich mein Tempo und meinen Puls exakt kontrollieren kann.',
        evidenceQuote:
          'Meine spezielle Uhr ist für mich genauso im Wettkampf extrem wichtig',
        explanationDe:
          'Richtig: Die Sportuhr spielt sowohl im Training als auch im Wettkampf eine zentrale Rolle.',
        explanationAr:
          'صحيح: ساعتها الرياضية الخاصة مهمة جداً لها في التدريب وفي السباقات على حد سواء.',
      },
      {
        number: 54,
        statement:
          'Solange der Körper gesund ist, will Eva Küpper weiterhin Ultramarathons laufen.',
        solution: true,
        question:
          'Haben Sie sich ein Alter gesetzt, in dem Sie mit den extremen Distanzen aufhören wollen?',
        answer:
          'Nein, eine feste Grenze habe ich nicht: Solange mein Körper gesund bleibt und die Gelenke mitmachen, möchte ich weiterhin Ultramarathons laufen.',
        evidenceQuote:
          'Solange mein Körper gesund bleibt und die Gelenke mitmachen, möchte ich weiterhin Ultramarathons laufen',
        explanationDe:
          'Richtig: Solange sie gesund bleibt, will sie weiter Ultramarathons laufen.',
        explanationAr:
          'صحيح: تنوي مواصلة سباقات الألتراماراثون ما دام جسدها بصحة جيدة.',
      },
      {
        number: 55,
        statement:
          'Nach dem Berlin Marathon kann Eva Küpper dem Lauf-Club offiziell beitreten.',
        solution: false,
        question:
          'Und nach dem kommenden Berlin-Marathon werden Sie dann offizielles Mitglied im renommierten 100-Marathon-Club?',
        answer:
          'Noch nicht ganz! Nach Berlin fehlen mir noch drei weitere anerkannte Läufe, bevor ich dem Club offiziell beitreten darf.',
        evidenceQuote:
          'Nach Berlin fehlen mir noch drei weitere anerkannte Läufe, bevor ich dem Club offiziell beitreten darf',
        explanationDe:
          'Falsch: Nach dem Berlin-Marathon fehlen ihr noch weitere Läufe für die Mitgliedschaft.',
        explanationAr:
          'خطأ: لن تستطيع الانضمام للنادي مباشرة بعد ماراثون برلين، إذ تنقصها ثلاثة سباقات أخرى.',
      },
    ],
  },

  // =========================================================================
  // 50 psychische (Key: 46 F, 47 F, 48 R, 49 R, 50 R, 51 F, 52 R, 53 R, 54 F, 55 F)
  // =========================================================================
  {
    topicNumber: 50,
    tocTitle: 'psychische',
    subtitleAr: 'الأمراض النفسية في بيئة العمل · أسباب الإجهاد والتوتر وسبل الوقاية',
    guestName: 'Dr. Richter',
    moderatorLabel: 'Moderatorin',
    items: [
      {
        number: 46,
        statement:
          'Weniger als zehn Prozent der Fehltage am Arbeitsplatz sind auf psychische Erkrankungen zurückzuführen.',
        solution: false,
        question:
          'Herr Dr. Richter, welchen Anteil machen psychische Erkrankungen heute an den Fehltagen im Beruf aus — liegt der noch unter zehn Prozent?',
        answer:
          'Leider deutlich höher: Inzwischen gehen rund sechzehn Prozent aller Fehltage am Arbeitsplatz auf psychische Erkrankungen zurück, also weit mehr als zehn Prozent.',
        evidenceQuote:
          'gehen rund sechzehn Prozent aller Fehltage am Arbeitsplatz auf psychische Erkrankungen zurück',
        explanationDe:
          'Falsch: Der Anteil liegt bei etwa 16 Prozent, nicht unter zehn Prozent.',
        explanationAr:
          'خطأ: تمثل الأمراض النفسية نحو 16% من أيام الغياب في العمل وليس أقل من 10%.',
      },
      {
        number: 47,
        statement:
          'Betroffene Arbeitnehmer sprechen relativ offen über ihre psychischen Probleme.',
        solution: false,
        question:
          'Reden Beschäftigte im Betrieb heute inzwischen offen über Burnout oder Depressionen?',
        answer:
          'Nach wie vor eher selten: Die meisten Betroffenen verschweigen ihre psychischen Probleme aus Angst vor Nachteilen und schieben lieber Rückenschmerzen vor.',
        evidenceQuote:
          'Die meisten Betroffenen verschweigen ihre psychischen Probleme aus Angst vor Nachteilen',
        explanationDe:
          'Falsch: Viele Betroffene verheimlichen ihre psychischen Probleme statt offen darüber zu sprechen.',
        explanationAr:
          'خطأ: غالباً ما يخفي الموظفون المصابون مشكلاتهم النفسية ولا يتحدثون عنها بصراحة.',
      },
      {
        number: 48,
        statement:
          'Auch Arbeitslosigkeit ist ein Risikofaktor für psychische Probleme.',
        solution: true,
        question:
          'Sind eigentlich nur Menschen mit zu viel Stress im Job gefährdet?',
        answer:
          'Nein, keineswegs! Auch längere Arbeitslosigkeit ist ein enormer Risikofaktor für psychische Probleme, weil Tagesstruktur und Anerkennung wegbrechen.',
        evidenceQuote:
          'Auch längere Arbeitslosigkeit ist ein enormer Risikofaktor für psychische Probleme',
        explanationDe:
          'Richtig: Arbeitslosigkeit erhöht ebenfalls das Risiko für psychische Erkrankungen.',
        explanationAr:
          'صحيح: تمثل البطالة أيضاً عامل خطر كبيراً للإصابة بالمشكلات النفسية.',
      },
      {
        number: 49,
        statement:
          'Schlechte Stimmung am Arbeitsplatz ist die Hauptursache für psychische Erkrankungen.',
        solution: true,
        question:
          'Was löst im Berufsleben am häufigsten seelische Belastungen aus?',
        answer:
          'Unsere Studien zeigen klar, dass ein vergiftetes Betriebsklima und dauerhaft schlechte Stimmung am Arbeitsplatz die Hauptursache für arbeitsbedingte psychische Erkrankungen sind.',
        evidenceQuote:
          'dauerhaft schlechte Stimmung am Arbeitsplatz die Hauptursache für arbeitsbedingte psychische Erkrankungen sind',
        explanationDe:
          'Richtig: Ein schlechtes Arbeitsklima ist die wichtigste Ursache.',
        explanationAr:
          'صحيح: الجو السيئ في مكان العمل هو السبب الرئيسي للأمراض النفسية المرتبطة بالمهنة.',
      },
      {
        number: 50,
        statement:
          'Menschen, die zu wenig zu tun haben, versuchen, das nicht zu zeigen.',
        solution: true,
        question:
          'Gibt es neben Überforderung eigentlich auch Unterforderung im Büro?',
        answer:
          'Ja, das sogenannte Boreout! Und Menschen, die im Job zu wenig zu tun haben, versuchen das fast immer zu verbergen und nach außen hin geschäftig zu wirken.',
        evidenceQuote:
          'Menschen, die im Job zu wenig zu tun haben, versuchen das fast immer zu verbergen',
        explanationDe:
          'Richtig: Unterforderte Mitarbeiter versuchen meist, ihren Arbeitsmangel nicht zu zeigen.',
        explanationAr:
          'صحيح: يحاول الأشخاص الذين لا يملكون عملاً كافياً إخفاء ذلك والتظاهر بالانشغال.',
      },
      {
        number: 51,
        statement:
          'Menschen, die am Arbeitsplatz wenig zu tun haben, sind besonders zufrieden.',
        solution: false,
        question:
          'Sind diejenigen mit wenig Arbeit dafür wenigstens entspannt und rundum zufrieden?',
        answer:
          'Ganz im Gegenteil: Dauerhafte Langeweile und das Gefühl, nicht gebraucht zu werden, machen extrem unzufrieden und können genauso krank machen wie Stress.',
        evidenceQuote:
          'Dauerhafte Langeweile und das Gefühl, nicht gebraucht zu werden, machen extrem unzufrieden',
        explanationDe:
          'Falsch: Chronische Unterforderung führt zu Unzufriedenheit, nicht zu Zufriedenheit.',
        explanationAr:
          'خطأ: قلة العمل والملل المستمر يسببان عدم الرضا الشديد وليس السعادة.',
      },
      {
        number: 52,
        statement:
          'Internet und Smartphone können einen Einfluss auf die Psyche haben.',
        solution: true,
        question:
          'Welche Rolle spielt die ständige digitale Erreichbarkeit?',
        answer:
          'Eine sehr große: Internet und Smartphone sorgen oft dafür, dass man abends nicht mehr abschaltet, und können dadurch einen starken negativen Einfluss auf die Psyche haben.',
        evidenceQuote:
          'Internet und Smartphone sorgen oft dafür, dass man abends nicht mehr abschaltet, und können dadurch einen starken negativen Einfluss auf die Psyche haben',
        explanationDe:
          'Richtig: Ständige Erreichbarkeit über Internet und Smartphone beeinflusst die Psyche.',
        explanationAr:
          'صحيح: يمكن للإنترنت والهاتف الذكي التأثير على الصحة النفسية بسبب التواصل المستمر.',
      },
      {
        number: 53,
        statement:
          'Wem seine Arbeit Spaß macht, der kann eher mehr leisten.',
        solution: true,
        question: 'Schützt Freude am Beruf vor schneller Erschöpfung?',
        answer:
          'Definitiv! Wem seine Arbeit wirklich Spaß macht und wer Sinn darin sieht, der bleibt psychisch stabiler und kann deutlich mehr leisten.',
        evidenceQuote:
          'Wem seine Arbeit wirklich Spaß macht und wer Sinn darin sieht, der bleibt psychisch stabiler und kann deutlich mehr leisten',
        explanationDe:
          'Richtig: Freude an der Arbeit steigert die Leistungsfähigkeit und Belastbarkeit.',
        explanationAr:
          'صحيح: من يستمتع بعمله يستطيع تقديم أداء أكبر ويكون أكثر استقراراً نفسياً.',
      },
      {
        number: 54,
        statement:
          'Bei Managern ist das Risiko für psychische Erkrankungen unter allen Berufsgruppen am höchsten.',
        solution: false,
        question:
          'Sind Führungskräfte und Manager statistisch die am stärksten betroffene Gruppe?',
        answer:
          'Nein, das ist ein Mythos! Manager haben viel Entscheidungsfreiheit; das höchste Risiko für psychische Erkrankungen besteht vielmehr in Pflege-, Callcenter- und Dienstleistungsberufen.',
        evidenceQuote:
          'das höchste Risiko für psychische Erkrankungen besteht vielmehr in Pflege-, Callcenter- und Dienstleistungsberufen',
        explanationDe:
          'Falsch: Nicht Manager, sondern Pflege- und Dienstleistungsberufe tragen das höchste Risiko.',
        explanationAr:
          'خطأ: ليست فئة المديرين هي الأكثر عرضة، بل العاملون في الرعاية ومراكز الاتصال والخدمات.',
      },
      {
        number: 55,
        statement:
          'Für die psychische Gesundheit ist es besser, arbeitslos zu sein, als eine nur durchschnittlich interessante Arbeit zu finden.',
        solution: false,
        question:
          'Sollte man psychisch gesehen also lieber arbeitslos bleiben, statt einen eher durchschnittlichen Job anzunehmen?',
        answer:
          'Nein, auf keinen Fall: Selbst eine nur durchschnittlich interessante Arbeit gibt Halt und soziale Kontakte und ist für die psychische Gesundheit fast immer besser als Arbeitslosigkeit.',
        evidenceQuote:
          'Selbst eine nur durchschnittlich interessante Arbeit gibt Halt und soziale Kontakte und ist für die psychische Gesundheit fast immer besser als Arbeitslosigkeit',
        explanationDe:
          'Falsch: Auch eine durchschnittliche Arbeit ist für die Psyche besser als Arbeitslosigkeit.',
        explanationAr:
          'خطأ: حتى العمل متوسط الإثارة أفضل للصحة النفسية من البطالة لأنه يمنح بنية وتواصلاً اجتماعياً.',
      },
    ],
  },

  // =========================================================================
  // 51 Herr Kemper (Key: 46 R, 47 F, 48 R, 49 F, 50 F, 51 R, 52 R, 53 F, 54 R, 55 R)
  // =========================================================================
  {
    topicNumber: 51,
    tocTitle: 'Herr Kemper',
    subtitleAr: 'السيد كيمبر · العمل التطوعي في مأوى الحيوانات ودوافعه الإنسانية',
    guestName: 'Herr Kemper',
    moderatorLabel: 'Moderatorin',
    items: [
      {
        number: 46,
        statement:
          'Herr Kemper arbeitet aus Dankbarkeit für die Hilfe, die er früher bekommen hat, ehrenamtlich.',
        solution: true,
        question:
          'Herr Kemper, was war für Sie der persönliche Grund, ein Ehrenamt im Tierheim zu übernehmen?',
        answer:
          'Vor einigen Jahren ging es mir gesundheitlich sehr schlecht und viele Menschen haben mir geholfen — heute arbeite ich aus Dankbarkeit dafür ehrenamtlich und möchte etwas zurückgeben.',
        evidenceQuote:
          'heute arbeite ich aus Dankbarkeit dafür ehrenamtlich und möchte etwas zurückgeben',
        explanationDe:
          'Richtig: Sein ehrenamtliches Engagement entspringt Dankbarkeit für frühere Hilfe.',
        explanationAr:
          'صحيح: يعمل السيد كيمبر تطوعياً بدافع الامتنان للمساعدة التي تلقاها في الماضي.',
      },
      {
        number: 47,
        statement:
          'Der Tierschutz hat für Herrn Kemper oberste Priorität.',
        solution: false,
        question:
          'War der Tierschutz dabei von Anfang an Ihr allerwichtigstes Anliegen?',
        answer:
          'Ehrlich gesagt stand der Tierschutz gar nicht an oberster Stelle; wichtiger war mir vor allem, überhaupt etwas Sinnvolles für die Gemeinschaft zu tun, und im Tierheim wurde gerade jemand gesucht.',
        evidenceQuote:
          'Ehrlich gesagt stand der Tierschutz gar nicht an oberster Stelle',
        explanationDe:
          'Falsch: Für ihn stand nicht der Tierschutz an erster Stelle, sondern soziales Engagement allgemein.',
        explanationAr:
          'خطأ: لم تكن حماية الحيوانات أولويته القصوى، بل تقديم عمل مفيد للمجتمع عموماً.',
      },
      {
        number: 48,
        statement:
          'Herr Kemper hat zuerst handwerkliche Arbeiten im Tierheim gemacht.',
        solution: true,
        question: 'Womit haben Sie an Ihren ersten Tagen im Tierheim begonnen?',
        answer:
          'Da ich gelernter Tischler bin, habe ich zuerst handwerkliche Arbeiten übernommen — kaputte Zäune geflickt, Hütten repariert und Regale gezimmert.',
        evidenceQuote:
          'habe ich zuerst handwerkliche Arbeiten übernommen',
        explanationDe:
          'Richtig: Zu Beginn erledigte er handwerkliche Reparaturen im Tierheim.',
        explanationAr:
          'صحيح: بدأ أولاً بالأعمال اليدوية والحرفية في مأوى الحيوانات.',
      },
      {
        number: 49,
        statement:
          'Herr Kemper hat es abgelehnt, Reinigungsarbeiten zu übernehmen.',
        solution: false,
        question:
          'Haben Sie gesagt, für das Putzen der Zwinger sind Sie nicht zuständig?',
        answer:
          'Keineswegs! Wenn Not am Mann war, habe ich selbstverständlich auch den Besen in die Hand genommen und Reinigungsarbeiten übernommen.',
        evidenceQuote:
          'habe ich selbstverständlich auch den Besen in die Hand genommen und Reinigungsarbeiten übernommen',
        explanationDe:
          'Falsch: Er lehnte Reinigungsarbeiten nicht ab, sondern half auch dabei mit.',
        explanationAr:
          'خطأ: لم يرفض أعمال التنظيف، بل شارك فيها بكل سرور عند الحاجة.',
      },
      {
        number: 50,
        statement:
          'Alle Helferinnen und Helfer arbeiten mehrmals in der Woche im Tierheim.',
        solution: false,
        question:
          'Kommen denn sämtliche Freiwillige mehrmals pro Woche zum Dienst?',
        answer:
          'Nein, das ist ganz unterschiedlich: Manche kommen dreimal die Woche, andere schaffen es aus beruflichen Gründen nur einmal im Monat am Wochenende.',
        evidenceQuote:
          'andere schaffen es aus beruflichen Gründen nur einmal im Monat am Wochenende',
        explanationDe:
          'Falsch: Nicht alle Helfer kommen mehrmals wöchentlich; manche helfen seltener.',
        explanationAr:
          'خطأ: لا يعمل جميع المتطوعين عدة مرات في الأسبوع، فبعضهم يأتي مرة في الشهر فقط.',
      },
      {
        number: 51,
        statement:
          'Greta hat angefangen, ehrenamtlich zu arbeiten, weil sie zu Hause Langeweile hatte.',
        solution: true,
        question:
          'Sie arbeiten dort auch mit der Rentnerin Greta zusammen — wie kam sie zum Tierheim?',
        answer:
          'Greta erzählte mir lachend, dass sie nach dem Renteneintritt einfach Langeweile zu Hause hatte und deshalb bei uns mit dem Ehrenamt angefangen hat.',
        evidenceQuote:
          'dass sie nach dem Renteneintritt einfach Langeweile zu Hause hatte und deshalb bei uns mit dem Ehrenamt angefangen hat',
        explanationDe:
          'Richtig: Greta begann das Ehrenamt wegen Langeweile zu Hause.',
        explanationAr:
          'صحيح: بدأت غريتا العمل التطوعي بسبب شعورها بالملل في المنزل بعد التقاعد.',
      },
      {
        number: 52,
        statement:
          'Herr Kemper hat einer jungen Frau geholfen, ihren beruflichen Weg zu finden.',
        solution: true,
        question:
          'Gibt es einen Moment im Ehrenamt, auf den Sie besonders stolz sind?',
        answer:
          'Ja, eine junge Frau ohne Ausbildungsplatz half bei mir in der Werkstatt mit; ich konnte ihr Kontakte vermitteln und ihr so helfen, endlich ihren beruflichen Weg als Schreinerin zu finden.',
        evidenceQuote:
          'ihr so helfen, endlich ihren beruflichen Weg als Schreinerin zu finden',
        explanationDe:
          'Richtig: Er half einer jungen Frau dabei, beruflich Fuß zu fassen.',
        explanationAr:
          'صحيح: ساعد شابة في العثور على مسارها المهني المناسب.',
      },
      {
        number: 53,
        statement:
          'Herr Kemper findet, dass sich jeder Mensch ehrenamtlich engagieren sollte.',
        solution: false,
        question:
          'Sind Sie der Meinung, dass eigentlich jeder Bürger ein Ehrenamt ausüben müsste?',
        answer:
          'Nein, einen moralischen Druck finde ich falsch — niemand muss sich verpflichtend ehrenamtlich engagieren, das sollte immer freiwillig bleiben.',
        evidenceQuote:
          'niemand muss sich verpflichtend ehrenamtlich engagieren, das sollte immer freiwillig bleiben',
        explanationDe:
          'Falsch: Er findet nicht, dass sich jeder ehrenamtlich engagieren muss.',
        explanationAr:
          'خطأ: لا يرى وجوب انخراط كل إنسان في العمل التطوعي، بل يجب أن يبقى اختيارياً.',
      },
      {
        number: 54,
        statement:
          'Herr Kemper hat auch Verständnis für Menschen, die sich nicht ehrenamtlich engagieren.',
        solution: true,
        question:
          'Verstehen Sie es also, wenn jemand nach Job und Familie keine Kraft mehr dafür hat?',
        answer:
          'Ja, absolut! Wer Vollzeit arbeitet und Kinder oder Angehörige betreut, leistet schon enorm viel — ich habe volles Verständnis für Menschen, die kein Ehrenamt übernehmen.',
        evidenceQuote:
          'ich habe volles Verständnis für Menschen, die kein Ehrenamt übernehmen',
        explanationDe:
          'Richtig: Herr Kemper zeigt großes Verständnis für Menschen ohne Ehrenamt.',
        explanationAr:
          'صحيح: يتفهم تماماً ظروف الأشخاص الذين لا يستطيعون القيام بعمل تطوعي.',
      },
      {
        number: 55,
        statement:
          'Herr Kemper wohnt in einem Haus, in dem Tierhaltung verboten ist.',
        solution: true,
        question:
          'Haben Sie selbst zu Hause eigentlich auch einen Hund oder eine Katze aus dem Tierheim?',
        answer:
          'Leider nicht, denn ich wohne zur Miete in einem Haus, in dem laut Mietvertrag jegliche Tierhaltung streng verboten ist.',
        evidenceQuote:
          'ich wohne zur Miete in einem Haus, in dem laut Mietvertrag jegliche Tierhaltung streng verboten ist',
        explanationDe:
          'Richtig: In seinem Wohnhaus ist die Haltung von Haustieren verboten.',
        explanationAr:
          'صحيح: يسكن السيد كيمبر في مبنى يُمنع فيه اقتناء الحيوانات الأليفة.',
      },
    ],
  },

  // =========================================================================
  // 52 Frau Hahn (Key: 46 F, 47 R, 48 F, 49 R, 50 F, 51 R, 52 F, 53 R, 54 F, 55 R)
  // =========================================================================
  {
    topicNumber: 52,
    tocTitle: 'Frau Hahn',
    subtitleAr: 'السيدة هان · إغلاق متجر بروك العريق وذكرياتها المهنية فيه',
    guestName: 'Frau Hahn',
    moderatorLabel: 'Moderator',
    items: [
      {
        number: 46,
        statement:
          'Der Journalist spricht mit einer Kundin im Kaufhaus.',
        solution: false,
        question:
          'Frau Hahn, heute öffnet das traditionsreiche Kaufhaus Brück zum letzten Mal seine Türen. Sie stehen hier hinter der Theke — wie lange arbeiten Sie schon in diesem Haus?',
        answer:
          'Seit genau achtunddreißig Jahren bin ich hier als Verkäuferin tätig, es fällt mir unglaublich schwer, heute Abschied von meinem Arbeitsplatz zu nehmen.',
        evidenceQuote:
          'Seit genau achtunddreißig Jahren bin ich hier als Verkäuferin tätig',
        explanationDe:
          'Falsch: Frau Hahn ist eine langjährige Verkäuferin im Kaufhaus, keine Kundin.',
        explanationAr:
          'خطأ: يتحدث الصحفي مع بائعة تعمل في المتجر منذ 38 عاماً وليس مع زبونة.',
      },
      {
        number: 47,
        statement:
          'Frau Hahn hat ihren Beruf im Kaufhaus Brück gelernt.',
        solution: true,
        question:
          'Haben Sie damals auch schon Ihre Ausbildung hier bei Brück gemacht?',
        answer:
          'Ja, genau, direkt nach der Schule habe ich meinen Beruf als Einzelhandelskauffrau hier im Kaufhaus Brück von der Pike auf gelernt.',
        evidenceQuote:
          'habe ich meinen Beruf als Einzelhandelskauffrau hier im Kaufhaus Brück von der Pike auf gelernt',
        explanationDe:
          'Richtig: Sie hat ihre Ausbildung im Kaufhaus Brück absolviert.',
        explanationAr:
          'صحيح: تعلّمت السيدة هان مهنتها وتدرّبت داخل متجر بروك نفسه.',
      },
      {
        number: 48,
        statement:
          'Frau Hahn wollte schon als Kind Verkäuferin im Kaufhaus Brück werden.',
        solution: false,
        question:
          'War es eigentlich schon Ihr großer Kindheitstraum, einmal hier bei Brück zu verkaufen?',
        answer:
          'Nein, als Kind wollte ich eigentlich immer Friseurin werden; auf das Kaufhaus Brück bin ich erst kurz vor dem Schulabschluss durch eine Anzeige gestoßen.',
        evidenceQuote:
          'als Kind wollte ich eigentlich immer Friseurin werden',
        explanationDe:
          'Falsch: Als Kind wollte sie Friseurin werden, nicht Verkäuferin bei Brück.',
        explanationAr:
          'خطأ: أرادت في طفولتها أن تصبح مصففة شعر ولم تحلم بالعمل بائعة في المتجر.',
      },
      {
        number: 49,
        statement:
          'Frau Hahn fand es wichtig, nette Kollegen zu haben.',
        solution: true,
        question:
          'Was hat dazu geführt, dass Sie fast vier Jahrzehnte im selben Betrieb geblieben sind?',
        answer:
          'Vor allem das familiäre Miteinander: Für mich war es immer besonders wichtig, nette und hilfsbereite Kollegen um mich zu haben.',
        evidenceQuote:
          'Für mich war es immer besonders wichtig, nette und hilfsbereite Kollegen um mich zu haben',
        explanationDe:
          'Richtig: Ein freundliches Kollegenteam war ihr immer sehr wichtig.',
        explanationAr:
          'صحيح: كان وجود زملاء لطفاء ومتعاونين أمراً مهماً جداً بالنسبة لها.',
      },
      {
        number: 50,
        statement:
          'Frau Hahns Mann arbeitet jetzt in demselben Kaufhaus wie sie.',
        solution: false,
        question:
          'Stimmt es, dass Ihr Ehemann aktuell ebenfalls noch hier im Kaufhaus arbeitet?',
        answer:
          'Nein, früher waren wir tatsächlich Kollegen hier im Haus, aber mein Mann ist schon vor drei Jahren in Rente gegangen.',
        evidenceQuote:
          'mein Mann ist schon vor drei Jahren in Rente gegangen',
        explanationDe:
          'Falsch: Ihr Mann arbeitete früher dort, ist aber inzwischen bereits in Rente.',
        explanationAr:
          'خطأ: لم يعد زوجها يعمل في المتجر الآن، فقد تقاعد قبل ثلاث سنوات.',
      },
      {
        number: 51,
        statement:
          'Der Mann von Frau Hahn hat als Schuhverkäufer gearbeitet.',
        solution: true,
        question: 'In welcher Abteilung war Ihr Mann damals eingesetzt?',
        answer:
          'Er hat jahrzehntelang in der zweiten Etage als Schuhverkäufer gearbeitet — dort haben wir uns übrigens auch kennengelernt.',
        evidenceQuote:
          'Er hat jahrzehntelang in der zweiten Etage als Schuhverkäufer gearbeitet',
        explanationDe:
          'Richtig: Ihr Ehemann war früher als Schuhverkäufer tätig.',
        explanationAr:
          'صحيح: عمل زوج السيدة هان لسنوات طويلة بائع أحذية في المتجر.',
      },
      {
        number: 52,
        statement:
          'Das Kaufhaus Brück wird nach der Schließung abgerissen.',
        solution: false,
        question:
          'Müssen die Bürger jetzt befürchten, dass dieses historische Gebäude abgerissen wird?',
        answer:
          'Zum Glück nicht: Die Fassade steht unter Denkmalschutz, das Haus wird nicht abgerissen, sondern innen zu modernen Büros und Wohnungen umgebaut.',
        evidenceQuote:
          'das Haus wird nicht abgerissen, sondern innen zu modernen Büros und Wohnungen umgebaut',
        explanationDe:
          'Falsch: Das Gebäude bleibt erhalten und wird umgebaut, nicht abgerissen.',
        explanationAr:
          'خطأ: لن يُهدم المبنى لأنه محمي أثرياً، بل سيُعاد تصميمه من الداخل.',
      },
      {
        number: 53,
        statement:
          'Frau Hahn findet es wichtig, in einem schönen Haus zu arbeiten.',
        solution: true,
        question:
          'Hat Ihnen diese elegante Architektur mit dem Lichthof bei der täglichen Arbeit viel bedeutet?',
        answer:
          'Unbedingt! Ich finde es sehr wichtig, in einem schönen, hellen Haus zu arbeiten — man verbringt schließlich den halben Tag dort.',
        evidenceQuote:
          'Ich finde es sehr wichtig, in einem schönen, hellen Haus zu arbeiten',
        explanationDe:
          'Richtig: Ein ansprechendes Gebäude als Arbeitsplatz bedeutet ihr viel.',
        explanationAr:
          'صحيح: ترى أنه من المهم جداً العمل في مبنى جميل ومشرق.',
      },
      {
        number: 54,
        statement:
          'Die neuen Inhaber hätten das Kaufhaus gerne weitergeführt.',
        solution: false,
        question:
          'Hätten die neuen Investoren den Kaufhausbetrieb eigentlich gerne fortgesetzt?',
        answer:
          'Nein, die neuen Inhaber hatten von Anfang an nur Interesse an der zentralen Immobilie und gar nicht vor, das Kaufhaus weiterzuführen.',
        evidenceQuote:
          'hatten von Anfang an nur Interesse an der zentralen Immobilie und gar nicht vor, das Kaufhaus weiterzuführen',
        explanationDe:
          'Falsch: Die neuen Eigentümer wollten das Kaufhaus nicht weiterführen.',
        explanationAr:
          'خطأ: لم يرغب الملاك الجدد في مواصلة تشغيل المتجر، بل اهتموا بالعقار فقط.',
      },
      {
        number: 55,
        statement:
          'Frau Hahn will nicht in einem anderen Kaufhaus arbeiten.',
        solution: true,
        question:
          'Werden Sie sich nun bei einer anderen großen Kaufhauskette bewerben?',
        answer:
          'Nein, nach fast vierzig Jahren bei Brück möchte ich definitiv nicht mehr in einem anderen Kaufhaus anfangen; ich genieße jetzt meinen vorgezogenen Ruhestand.',
        evidenceQuote:
          'möchte ich definitiv nicht mehr in einem anderen Kaufhaus anfangen',
        explanationDe:
          'Richtig: Sie lehnt es ab, noch in einem anderen Kaufhaus zu arbeiten.',
        explanationAr:
          'صحيح: لا ترغب السيدة هان في العمل في أي متجر آخر بعد إغلاق متجر بروك.',
      },
    ],
  },
];

export const B2_TELC_SPEZIAL2_HOEREN_TEIL2_PART4: B2TelcSpezial2HoerenTopic[] =
  TEIL2_SEEDS_PART4.map(buildHoerenTeil2Topic);
