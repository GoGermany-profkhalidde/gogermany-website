import type { B2TelcSpezial2HoerenTopic } from '../types/b2TelcSpezial2Hoeren';
import {
  buildHoerenTeil2Topic,
  type HoerenTeil2TopicSeed,
} from './b2TelcSpezial2HoerenHelpers';

const TEIL2_SEEDS_PART5: HoerenTeil2TopicSeed[] = [
  // =========================================================================
  // 53 Wohnmobilen (Key: 46 F, 47 F, 48 R, 49 F, 50 F, 51 R, 52 F, 53 R, 54 F, 55 F)
  // =========================================================================
  {
    topicNumber: 53,
    tocTitle: 'Wohnmobilen',
    subtitleAr: 'السفر بالبيوت المتنقلة · حلقة إذاعة بايرن 3 ومسابقة العطلة الإسبانية',
    guestName: 'Herr Schilp',
    moderatorLabel: 'Moderator',
    items: [
      {
        number: 46,
        statement:
          'In der Sendung von Bayern 3 können Sie u. a. ein Zelt gewinnen.',
        solution: false,
        question:
          'Willkommen im Bayern-3-Reisemagazin rund um Urlaub mit Wohnmobilen! Gibt es heute bei unserem Quiz eigentlich wieder Zelte zu gewinnen?',
        answer:
          'Nein, Zelte verlosen wir heute nicht — bei Bayern 3 dreht sich heute alles um Wohnmobile, Campingführer und Stellplatz-Gutscheine.',
        evidenceQuote: 'Zelte verlosen wir heute nicht',
        explanationDe:
          'Falsch: In der Bayern-3-Sendung wird kein Zelt verlost.',
        explanationAr: 'خطأ: لا يمكن الفوز بخيمة في حلقة بايرن 3 اليوم.',
      },
      {
        number: 47,
        statement:
          'Für das Wohnmobil Camper 500F benötigt man einen Zusatzführerschein.',
        solution: false,
        question:
          'Unser Studiogast Herr Schilp kennt das Modell Camper 500F genau: Ist dafür ein Zusatzführerschein vorgeschrieben?',
        answer:
          'Nein, überhaupt nicht! Weil der Camper 500F unter dreieinhalb Tonnen wiegt, genügt die normale Fahrerlaubnis Klasse B ohne jeden Zusatzführerschein.',
        evidenceQuote:
          'genügt die normale Fahrerlaubnis Klasse B ohne jeden Zusatzführerschein',
        explanationDe:
          'Falsch: Für den Camper 500F ist kein Zusatzführerschein erforderlich.',
        explanationAr:
          'خطأ: لا حاجة لرخصة قيادة إضافية لقيادة «Camper 500F»، بل تكفي الفئة العادية B.',
      },
      {
        number: 48,
        statement:
          'Der Hauptpreis des Gewinnspiels ist ein vierwöchiger Urlaub in Spanien.',
        solution: true,
        question: 'Was ist denn der große Hauptpreis unserer heutigen Verlosung?',
        answer:
          'Der glückliche Gewinner darf sich auf einen kompletten vierwöchigen Urlaub mit dem Wohnmobil in Spanien freuen.',
        evidenceQuote:
          'auf einen kompletten vierwöchigen Urlaub mit dem Wohnmobil in Spanien freuen',
        explanationDe:
          'Richtig: Hauptpreis ist ein vierwöchiger Spanien-Urlaub im Wohnmobil.',
        explanationAr: 'صحيح: الجائزة الكبرى هي عطلة لمدة أربعة أسابيع في إسبانيا.',
      },
      {
        number: 49,
        statement:
          'Sie können in der Sendung auch Bildbände über verschiedene Länder gewinnen.',
        solution: false,
        question: 'Liegen als Trostpreise wieder große Länder-Bildbände bereit?',
        answer:
          'Nein, statt Bildbänden über fremde Länder verlosen wir heute kompakte Stellplatz-Atlanten für Wohnmobilfahrer.',
        evidenceQuote:
          'statt Bildbänden über fremde Länder verlosen wir heute kompakte Stellplatz-Atlanten',
        explanationDe:
          'Falsch: Es werden Stellplatz-Atlanten verlost, keine Bildbände.',
        explanationAr:
          'خطأ: لا تُمنح كتب مصوّرة عن الدول في هذه الحلقة، بل أطالس لمواقف العربات المتنقلة.',
      },
      {
        number: 50,
        statement:
          'Wohnmobile für Reisen in Europa sollte man erst am Urlaubsort mieten.',
        solution: false,
        question:
          'Lohnt es sich bei Europareisen, erst ins Flugzeug zu steigen und das Wohnmobil vor Ort zu mieten?',
        answer:
          'Innerhalb Europas lohnt sich das selten: Man sollte das Fahrzeug besser schon hier zu Hause mieten und gemütlich losfahren.',
        evidenceQuote:
          'Man sollte das Fahrzeug besser schon hier zu Hause mieten',
        explanationDe:
          'Falsch: Für Reisen in Europa empfiehlt er, das Wohnmobil schon zu Hause zu mieten.',
        explanationAr:
          'خطأ: يُفضَّل استئجار البيت المتنقل من الوطن عند السفر داخل أوروبا لا في وجهة العطلة.',
      },
      {
        number: 51,
        statement: 'Reisende mit Wohnmobilen schätzen ihre Unabhängigkeit.',
        solution: true,
        question: 'Was macht den besonderen Reiz dieser Reiseform aus?',
        answer:
          'Vor allem die Flexibilität: Reisende mit Wohnmobilen schätzen ihre Unabhängigkeit von Hotelzeiten und festen Routen über alles.',
        evidenceQuote:
          'Reisende mit Wohnmobilen schätzen ihre Unabhängigkeit von Hotelzeiten und festen Routen',
        explanationDe:
          'Richtig: Wohnmobilreisende legen besonders großen Wert auf Unabhängigkeit.',
        explanationAr:
          'صحيح: يقدّر المسافرون بالبيوت المتنقلة استقلاليتهم عن مواعيد الفنادق والمسارات الثابتة.',
      },
      {
        number: 52,
        statement:
          'Auf Luxus muss man im Wohnwagen auch heute noch verzichten.',
        solution: false,
        question:
          'Stimmt das Klischee, dass man im Wohnwagen bis heute auf Komfort und Luxus verzichten muss?',
        answer:
          'Überhaupt nicht mehr! Mit Fußbodenheizung, Satelliten-TV und schicker Küche muss man im modernen Wohnwagen heute auf Luxus keinesfalls mehr verzichten.',
        evidenceQuote:
          'muss man im modernen Wohnwagen heute auf Luxus keinesfalls mehr verzichten',
        explanationDe:
          'Falsch: Moderne Wohnwagen bieten heute durchaus Luxus und hohen Komfort.',
        explanationAr:
          'خطأ: لم يعد المرء مضطراً للتخلي عن الرفاهية في العربات المتنقلة الحديثة.',
      },
      {
        number: 53,
        statement:
          'Wer den Urlaub mit dem Wohnmobil erst einmal ausprobieren will, sollte ein gebrauchtes Fahrzeug kaufen.',
        solution: true,
        question:
          'Und wenn jemand nicht immer mieten möchte, aber noch unsicher ist — neu kaufen oder gebraucht?',
        answer:
          'Ganz klar: Wer den Urlaub mit dem Wohnmobil erst einmal über ein, zwei Saisons ausprobieren will, sollte erst ein gebrauchtes Fahrzeug kaufen.',
        evidenceQuote: 'sollte erst ein gebrauchtes Fahrzeug kaufen',
        explanationDe:
          'Richtig: Zum Ausprobieren rät er zum Kauf eines gebrauchten Wohnmobils.',
        explanationAr:
          'صحيح: يُنصح من يريد تجربة عطلة البيت المتنقل بشراء عربة مستعملة في البداية.',
      },
      {
        number: 54,
        statement:
          'Deutsche zahlen für ein Wohnmobil durchschnittlich 200.000 Euro.',
        solution: false,
        question:
          'Geben die Deutschen im Schnitt wirklich zweihunderttausend Euro für ihr Mobil aus?',
        answer:
          'Nein, das sind nur seltene Spitzenmodelle — im Durchschnitt zahlen Deutsche rund sechzigtausend Euro für ein Wohnmobil.',
        evidenceQuote:
          'im Durchschnitt zahlen Deutsche rund sechzigtausend Euro für ein Wohnmobil',
        explanationDe:
          'Falsch: Der Durchschnittspreis liegt bei rund 60.000 Euro, nicht 200.000 Euro.',
        explanationAr:
          'خطأ: يدفع الألمان نحو 60 ألف يورو في المتوسط وليس 200 ألف يورو.',
      },
      {
        number: 55,
        statement:
          'Der Mietpreis für ein Wohnmobil hängt von der Jahreszeit ab.',
        solution: false,
        question:
          'Schwankt der Mietpreis bei Ihrem neuen Ganzjahrestarif je nach Saison?',
        answer:
          'Nein, bei diesem einheitlichen Tarif bleibt die Tagesmiete konstant — der Mietpreis hängt dort also nicht von der Jahreszeit ab.',
        evidenceQuote:
          'der Mietpreis hängt dort also nicht von der Jahreszeit ab',
        explanationDe:
          'Falsch: Der vorgestellte Tarif ist ganzjährig gleich und unabhängig von der Jahreszeit.',
        explanationAr:
          'خطأ: سعر الإيجار المذكور ثابت طوال العام ولا يتأثر بالموسم.',
      },
    ],
  },

  // =========================================================================
  // 54 Bibliothek (Key: 46 F, 47 R, 48 R, 49 F, 50 R, 51 F, 52 F, 53 F, 54 R, 55 F)
  // =========================================================================
  {
    topicNumber: 54,
    tocTitle: 'Bibliothek',
    subtitleAr: 'المكتبة العامة · أستريد نوفاك ودور المكتبات الحديثة كمراكز مجتمعية وتقنية',
    guestName: 'Astrid Nowak',
    moderatorLabel: 'Moderator',
    items: [
      {
        number: 46,
        statement:
          'Astrid Nowak hat ihr ganzes Berufsleben in der Stadtbibliothek verbracht.',
        solution: false,
        question:
          'Frau Nowak, Sie leiten heute unsere Stadtbibliothek. Haben Sie schon Ihr gesamtes Berufsleben hier verbracht?',
        answer:
          'Nein, keineswegs! Bevor ich vor acht Jahren zur Stadtbibliothek kam, habe ich lange in einem Verlag und anschließend an einer Universitätsbibliothek gearbeitet.',
        evidenceQuote:
          'Bevor ich vor acht Jahren zur Stadtbibliothek kam, habe ich lange in einem Verlag',
        explanationDe:
          'Falsch: Sie arbeitete früher in einem Verlag und an einer Unibibliothek, nicht immer in der Stadtbibliothek.',
        explanationAr:
          'خطأ: لم تقضِ أستريد نوفاك كامل حياتها المهنية في مكتبة المدينة، بل عملت سابقاً في دار نشر ومكتبة جامعية.',
      },
      {
        number: 47,
        statement:
          'Die meisten Besucher/innen der Stadtbibliothek wollen Medien ausleihen.',
        solution: true,
        question: 'Warum kommen die Menschen heute hauptsächlich zu Ihnen ins Haus?',
        answer:
          'Nach wie vor wollen die allermeisten Besucherinnen und Besucher einfach Bücher, Hörbücher oder andere Medien ausleihen.',
        evidenceQuote:
          'wollen die allermeisten Besucherinnen und Besucher einfach Bücher, Hörbücher oder andere Medien ausleihen',
        explanationDe:
          'Richtig: Das Ausleihen von Medien ist weiterhin der Hauptgrund für die meisten Besuche.',
        explanationAr:
          'صحيح: يأتي معظم زوار مكتبة المدينة بالدرجة الأولى لاستعارة الكتب والوسائط.',
      },
      {
        number: 48,
        statement:
          'Viele halten sich gern in den attraktiven Räumen der Bibliothek auf.',
        solution: true,
        question:
          'Gehen die Leute nach dem Ausleihen sofort wieder oder bleiben sie länger?',
        answer:
          'Immer mehr bleiben stundenlang: Viele halten sich einfach gern in unseren hellen, attraktiven Räumen auf, um dort zu lesen, zu lernen oder Freunde zu treffen.',
        evidenceQuote:
          'Viele halten sich einfach gern in unseren hellen, attraktiven Räumen auf',
        explanationDe:
          'Richtig: Die attraktiven Räume laden viele Besucher zum längeren Verweilen ein.',
        explanationAr:
          'صحيح: يحب كثير من الزوار قضاء الوقت داخل القاعات الجذابة والمريحة للمكتبة.',
      },
      {
        number: 49,
        statement:
          'Die Bibliothek bietet ihre Dienstleistungen seit Jahren auch sonntags an.',
        solution: false,
        question:
          'Kann man Ihre Bibliothek schon seit vielen Jahren auch am Sonntag nutzen?',
        answer:
          'Nein, leider erst ganz neu! Über Jahre hatten wir sonntags geschlossen; erst seit diesem Frühjahr testen wir die Sonntagsöffnung in einem Pilotprojekt.',
        evidenceQuote:
          'Über Jahre hatten wir sonntags geschlossen; erst seit diesem Frühjahr testen wir die Sonntagsöffnung',
        explanationDe:
          'Falsch: Die Sonntagsöffnung ist ein neues Pilotprojekt und besteht nicht schon seit Jahren.',
        explanationAr:
          'خطأ: لم تكن المكتبة مفتوحة أيام الأحد منذ سنوات، بل بدأت بتجربة ذلك حديثاً فقط.',
      },
      {
        number: 50,
        statement:
          'Die vielfältigen Angebote der Bibliothek sind gratis nutzbar.',
        solution: true,
        question:
          'Muss man für den Aufenthalt, das WLAN und Ihre Veranstaltungen Eintritt zahlen?',
        answer:
          'Nein, abgesehen von einer kleinen Ausleihgebühr für Erwachsene sind fast alle vielfältigen Angebote im Haus für jedermann komplett gratis nutzbar.',
        evidenceQuote:
          'sind fast alle vielfältigen Angebote im Haus für jedermann komplett gratis nutzbar',
        explanationDe:
          'Richtig: Die vielfältigen Angebote der Bibliothek stehen kostenlos zur Verfügung.',
        explanationAr:
          'صحيح: يمكن للجميع الاستفادة من العروض المتنوعة داخل المكتبة مجاناً.',
      },
      {
        number: 51,
        statement:
          'Ein Angebotsschwerpunkt sind Informationsmedien für jüngere Leute.',
        solution: false,
        question:
          'Liegt Ihr Schwerpunkt bei den Informationsmedien vor allem auf jungen Leuten?',
        answer:
          'Nein, unser Informationsangebot richtet sich ausdrücklich an alle Generationen — ein besonderer Schwerpunkt liegt derzeit sogar eher bei älteren Menschen und Berufstätigen.',
        evidenceQuote:
          'ein besonderer Schwerpunkt liegt derzeit sogar eher bei älteren Menschen und Berufstätigen',
        explanationDe:
          'Falsch: Informationsmedien für jüngere Leute sind kein spezieller Schwerpunkt.',
        explanationAr:
          'خطأ: لا تركز وسائط المعلومات على الشباب فقط، بل تركز حالياً أكثر على كبار السن والعاملين.',
      },
      {
        number: 52,
        statement:
          'Man kann in der Bibliothek auch elektronische Geräte mieten.',
        solution: false,
        question:
          'Können Besucher sich bei Ihnen Tablets oder Laptops gegen Miete mit nach Hause nehmen?',
        answer:
          'Mieten kann man bei uns keine Geräte: Unsere Tablets und E-Reader stehen nur vor Ort im Haus zur Verfügung oder werden mit dem normalen Bibliotheksausweis ohne Mietgebühr verliehen.',
        evidenceQuote: 'Mieten kann man bei uns keine Geräte',
        explanationDe:
          'Falsch: Elektronische Geräte werden in der Bibliothek nicht vermietet.',
        explanationAr:
          'خطأ: لا يمكن استئجار الأجهزة الإلكترونية مقابل أجر في المكتبة.',
      },
      {
        number: 53,
        statement:
          'Heute finden nur Kurse aus dem Bereich Medien und Technik statt.',
        solution: false,
        question:
          'Bieten Sie in Ihrem Kursprogramm heute ausschließlich Kurse zu Medien und Technik an?',
        answer:
          'Keineswegs! Neben Medienkursen haben wir auch Sprachcafés, Schreibwerkstätten, Vorlesestunden für Kinder und sogar Näh- und Handarbeitsrunden.',
        evidenceQuote:
          'Neben Medienkursen haben wir auch Sprachcafés, Schreibwerkstätten, Vorlesestunden für Kinder',
        explanationDe:
          'Falsch: Es gibt weit mehr Kurse als nur solche aus dem Bereich Medien und Technik.',
        explanationAr:
          'خطأ: لا تقتصر الدورات على الإعلام والتقنية، بل تشمل مقاهي لغات وورش كتابة وقراءة.',
      },
      {
        number: 54,
        statement:
          'Es gibt einen Raum, in dem man mit anderen zusammen moderne technische Werkzeuge ausprobieren kann.',
        solution: true,
        question: 'Was genau verbirgt sich hinter Ihrem neuen „Makerspace“?',
        answer:
          'Das ist ein offener Kreativraum, in dem man gemeinsam mit anderen moderne technische Werkzeuge wie 3D-Drucker oder Lasercutter ausprobieren kann.',
        evidenceQuote:
          'in dem man gemeinsam mit anderen moderne technische Werkzeuge wie 3D-Drucker oder Lasercutter ausprobieren kann',
        explanationDe:
          'Richtig: Im Makerspace können Besucher gemeinsam moderne Technik ausprobieren.',
        explanationAr:
          'صحيح: توجد قاعة يمكن فيها تجربة الأدوات التقنية الحديثة مع الآخرين مثل الطابعات ثلاثية الأبعاد.',
      },
      {
        number: 55,
        statement:
          'Die Bibliotheken in Deutschland werden genauso häufig genutzt wie Kinos oder Museen.',
        solution: false,
        question:
          'Haben Bibliotheken in Deutschland ungefähr ähnlich viele Besucher wie Kinos oder Museen?',
        answer:
          'Tatsächlich sogar viel mehr! Öffentliche Bibliotheken sind die meistbesuchten Kultureinrichtungen in Deutschland und verzeichnen deutlich mehr Besuche als Kinos oder Museen.',
        evidenceQuote:
          'verzeichnen deutlich mehr Besuche als Kinos oder Museen',
        explanationDe:
          'Falsch: Bibliotheken werden deutlich häufiger besucht als Kinos oder Museen, nicht nur genauso häufig.',
        explanationAr:
          'خطأ: تشهد المكتبات في ألمانيا زيارات أكثر بكثير من دور السينما أو المتاحف وليست متساوية معها.',
      },
    ],
  },

  // =========================================================================
  // 55 Eisschwimmen (Key: 46 F, 47 F, 48 R, 49 F, 50 R, 51 R, 52 F, 53 F, 54 R, 55 R)
  // =========================================================================
  {
    topicNumber: 55,
    tocTitle: 'Eisschwimmen',
    subtitleAr: 'السباحة في المياه المتجمدة · إلياس فوندرليش وفوائد التحدي الشتوي',
    guestName: 'Elias Wunderlich',
    moderatorLabel: 'Moderatorin',
    items: [
      {
        number: 46,
        statement:
          'Mit der Gründung der Eisschwimmervereinigung wollte Elias Wunderlich dem Eisschwimmen unter anderem zu einem offiziellen Status verhelfen.',
        solution: false,
        question:
          'Herr Wunderlich, haben Sie Ihre Eisschwimmervereinigung gegründet, um daraus eine offiziell anerkannte olympische Sportart zu machen?',
        answer:
          'Nein, ein offizieller Status war nie unser Ziel — wir wollten einfach Gleichgesinnte zusammenbringen, damit niemand allein im eiskalten Wasser schwimmen muss.',
        evidenceQuote:
          'ein offizieller Status war nie unser Ziel — wir wollten einfach Gleichgesinnte zusammenbringen',
        explanationDe:
          'Falsch: Ihm ging es um Gemeinschaft und Sicherheit, nicht um einen offiziellen Status.',
        explanationAr:
          'خطأ: لم يكن هدفه منح السباحة الجليدية صفة رسمية، بل جمع الهواة للسباحة معاً بأمان.',
      },
      {
        number: 47,
        statement:
          'Das Eisschwimmen hat Elias Wunderlich durch den Austausch mit anderen Sportlern entdeckt.',
        solution: false,
        question:
          'Haben Sie diesen Sport durch Tipps anderer Schwimmer entdeckt?',
        answer:
          'Nein, ich bin ganz allein darauf gekommen, als ich nach einem langen Herbst einfach nicht aufhören wollte, im See zu schwimmen, selbst als das Wasser unter fünf Grad sank.',
        evidenceQuote:
          'ich bin ganz allein darauf gekommen, als ich nach einem langen Herbst einfach nicht aufhören wollte, im See zu schwimmen',
        explanationDe:
          'Falsch: Er entdeckte das Eisschwimmen für sich selbst, nicht durch andere Sportler.',
        explanationAr:
          'خطأ: اكتشف السباحة في المياه الجليدية بمفرده وليس عبر التواصل مع رياضيين آخرين.',
      },
      {
        number: 48,
        statement:
          'Die Ärzte sind sich einig, dass Eisschwimmen die Gesundheit fördert.',
        solution: true,
        question: 'Was sagt eigentlich die Medizin zu diesem frostigen Hobby?',
        answer:
          'Solange man gesund ist und langsam anfängt, sind sich die Ärzte einig, dass regelmäßiges Eisschwimmen das Immunsystem stärkt und die Gesundheit fördert.',
        evidenceQuote:
          'sind sich die Ärzte einig, dass regelmäßiges Eisschwimmen das Immunsystem stärkt und die Gesundheit fördert',
        explanationDe:
          'Richtig: Mediziner bestätigen die gesundheitsfördernde Wirkung bei gesunden Menschen.',
        explanationAr:
          'صحيح: يتفق الأطباء على أن السباحة المنتظمة في الماء البارد تقوي المناعة وتعزز الصحة.',
      },
      {
        number: 49,
        statement:
          'Nur durchtrainierte Menschen sollten Eisschwimmen betreiben.',
        solution: false,
        question:
          'Muss man dafür eigentlich ein durchtrainierter Hochleistungssportler sein?',
        answer:
          'Überhaupt nicht! Nicht nur durchtrainierte Menschen können eisschwimmen — bei uns gehen auch ganz normale Berufstätige und fitte Senioren ins kalte Wasser.',
        evidenceQuote: 'Nicht nur durchtrainierte Menschen können eisschwimmen',
        explanationDe:
          'Falsch: Auch normal sportliche Menschen können Eisschwimmen betreiben.',
        explanationAr:
          'خطأ: لا تقتصر هذه الرياضة على أصحاب اللياقة الخارقة، بل يمكن للأشخاص العاديين ممارستها.',
      },
      {
        number: 50,
        statement:
          'Für den Einstieg in den Eisschwimmsport ist der Winterbeginn der beste Zeitpunkt.',
        solution: true,
        question: 'Wann fängt man am klügsten mit dem Training an?',
        answer:
          'Gerade der Übergang zum Winterbeginn ist ideal, weil die Wassertemperaturen dann allmählich sinken und man sich Schritt für Schritt an die Kälte gewöhnt.',
        evidenceQuote:
          'der Übergang zum Winterbeginn ist ideal, weil die Wassertemperaturen dann allmählich sinken',
        explanationDe:
          'Richtig: Der Winterbeginn eignet sich am besten für den schrittweisen Einstieg.',
        explanationAr:
          'صحيح: بداية الشتاء هي التوقيت الأنسب للبدء والتأقلم التدريجي مع انخفاض الحرارة.',
      },
      {
        number: 51,
        statement:
          'Elias Wunderlich hält sich strikt an seine eigenen Empfehlungen.',
        solution: true,
        question:
          'Bleiben Sie selbst bei Ihren Sicherheitsregeln konsequent oder übertreiben Sie manchmal?',
        answer:
          'Ich nehme das extrem ernst und halte mich ohne Ausnahme strikt an meine eigenen Empfehlungen, etwa nie allein ins Wasser zu gehen und die Zeit genau zu stoppen.',
        evidenceQuote:
          'halte mich ohne Ausnahme strikt an meine eigenen Empfehlungen',
        explanationDe:
          'Richtig: Er befolgt seine eigenen Sicherheitsregeln konsequent.',
        explanationAr:
          'صحيح: يلتزم إلياس فوندرليش بصرامة بتوصياته وقواعد الأمان الخاصة به.',
      },
      {
        number: 52,
        statement:
          'Warmhaltendes Fett wird auch durch die Reaktion des Körpers auf Kälte erzeugt.',
        solution: false,
        question:
          'Bildet der Körper durch die Kälte eigentlich automatisch zusätzliches warmhaltendes Fett?',
        answer:
          'Nein, das stimmt so nicht: Der Körper erzeugt durch die Kälte kein neues Fett, sondern aktiviert eher die Durchblutung und verbrennt sogar besonders viel Energie.',
        evidenceQuote: 'Der Körper erzeugt durch die Kälte kein neues Fett',
        explanationDe:
          'Falsch: Durch Kälte wird kein neues warmhaltendes Fett gebildet.',
        explanationAr:
          'خطأ: لا يُنتج الجسم دهوناً إضافية للتدفئة استجابةً للبرد، بل يحرق طاقة أكبر.',
      },
      {
        number: 53,
        statement:
          'Bei Wettbewerben ist schützende Ganzkörperbekleidung vorgesehen.',
        solution: false,
        question:
          'Tragen die Teilnehmer bei offiziellen Eisschwimm-Wettbewerben wärmende Neoprenanzüge?',
        answer:
          'Nein, Neopren- oder Ganzkörperanzüge sind streng verboten — erlaubt sind ausschließlich normale Badehose oder Badeanzug, Schwimmbrille und eine Silikonkappe.',
        evidenceQuote: 'Neopren- oder Ganzkörperanzüge sind streng verboten',
        explanationDe:
          'Falsch: Bei Wettbewerben sind nur normale Badekleidung, Brille und Kappe erlaubt.',
        explanationAr:
          'خطأ: يُمنع ارتداء البدلات الواقية الكاملة في المسابقات وتُستخدم ملابس السباحة العادية فقط.',
      },
      {
        number: 54,
        statement:
          'Elias Wunderlich nimmt an Wettbewerben teil, um zu siegen.',
        solution: true,
        question:
          'Geht es Ihnen bei Meisterschaften nur ums Dabeisein oder um Medaillen?',
        answer:
          'Ich gebe es offen zu: Wenn ich bei einem Wettbewerb am Start stehe, packt mich der Ehrgeiz und ich trete an, um zu siegen.',
        evidenceQuote: 'ich trete an, um zu siegen',
        explanationDe: 'Richtig: Bei Wettkämpfen ist sein klares Ziel der Sieg.',
        explanationAr:
          'صحيح: يشارك إلياس في المسابقات بطموح واضح من أجل تحقيق الفوز.',
      },
      {
        number: 55,
        statement:
          'Laut Elias Wunderlich kann Eisschwimmen zur Abhängigkeit führen.',
        solution: true,
        question:
          'Warum gehen Sie trotz eisiger Temperaturen immer wieder ins Wasser?',
        answer:
          'Wegen der gewaltigen Endorphinausschüttung danach — ich sage oft, Eisschwimmen kann richtiggehend zu einer kleinen Abhängigkeit führen, weil man dieses Glücksgefühl immer wieder sucht.',
        evidenceQuote:
          'Eisschwimmen kann richtiggehend zu einer kleinen Abhängigkeit führen',
        explanationDe:
          'Richtig: Durch die Glückshormone kann Eisschwimmen laut ihm süchtig machen.',
        explanationAr:
          'صحيح: يوضح أن السباحة في الجليد قد تؤدي إلى نوع من الإدمان بسبب هرمونات السعادة.',
      },
    ],
  },

  // =========================================================================
  // 56 Die Ausbildung (Key: 46 R, 47 R, 48 F, 49 R, 50 F, 51 R, 52 F, 53 R, 54 F, 55 R)
  // =========================================================================
  {
    topicNumber: 56,
    tocTitle: 'Die Ausbildung',
    subtitleAr: 'التأهيل المهني للمربيات · قانون رياض الأطفال الجديد وتطوير اللغة المبكر',
    guestName: 'Herr Teichmann',
    moderatorLabel: 'Moderator',
    items: [
      {
        number: 46,
        statement:
          'Viele befürchten, dass es durch das neue Gesetz zu weiteren Mittelkürzungen kommt.',
        solution: true,
        question:
          'Herr Teichmann, das neue Kindergartengesetz sorgt für heftige Debatten. Worin liegt die größte Sorge der Träger und Eltern?',
        answer:
          'Viele befürchten ganz konkret, dass es durch das neue Gesetz zu weiteren schmerzhaften Mittelkürzungen bei den einzelnen Einrichtungen kommt.',
        evidenceQuote:
          'dass es durch das neue Gesetz zu weiteren schmerzhaften Mittelkürzungen bei den einzelnen Einrichtungen kommt',
        explanationDe:
          'Richtig: Viele befürchten infolge des Gesetzes weitere finanzielle Kürzungen.',
        explanationAr:
          'صحيح: يخشى كثيرون أن يؤدي القانون الجديد إلى مزيد من تقليص التمويل.',
      },
      {
        number: 47,
        statement:
          'In Zukunft werden weniger Erzieherinnen gebraucht als heute.',
        solution: true,
        question:
          'Wie entwickelt sich denn langfristig der Personalbedarf in den Kitas der Region?',
        answer:
          'Aufgrund der stark rückläufigen Geburtenzahlen in den kommenden Jahren gehen Prognosen davon aus, dass in Zukunft tatsächlich weniger Erzieherinnen gebraucht werden als heute.',
        evidenceQuote:
          'dass in Zukunft tatsächlich weniger Erzieherinnen gebraucht werden als heute',
        explanationDe:
          'Richtig: Wegen sinkender Geburtenzahlen wird künftig ein geringerer Bedarf erwartet.',
        explanationAr:
          'صحيح: تشير التوقعات إلى انخفاض الحاجة للمربيات مستقبلاً مقارنة باليوم.',
      },
      {
        number: 48,
        statement:
          'Künftig soll es mehr Krippenplätze für Kinder unter drei Jahren geben.',
        solution: false,
        question:
          'Sieht das neue Gesetz wenigstens deutlich mehr Krippenplätze für die Unter-Dreijährigen vor?',
        answer:
          'Leider nein, der Ausbau zusätzlicher Krippenplätze für Kinder unter drei Jahren ist in dem vorliegenden Entwurf gar nicht fest verankert.',
        evidenceQuote:
          'der Ausbau zusätzlicher Krippenplätze für Kinder unter drei Jahren ist in dem vorliegenden Entwurf gar nicht fest verankert',
        explanationDe:
          'Falsch: Mehr Krippenplätze für unter Dreijährige sind im Gesetz nicht vorgesehen.',
        explanationAr:
          'خطأ: لا ينص القانون الجديد على زيادة مقاعد الحضانة للأطفال دون سن الثالثة.',
      },
      {
        number: 49,
        statement: 'Der Besuch von Kindergärten soll kostenlos werden.',
        solution: true,
        question:
          'Was ist denn aus Sicht der Eltern eine positive Neuerung in den Plänen?',
        answer:
          'Sehr begrüßt wird das Ziel, dass der reguläre Besuch von Kindergärten schrittweise komplett kostenlos werden soll.',
        evidenceQuote:
          'dass der reguläre Besuch von Kindergärten schrittweise komplett kostenlos werden soll',
        explanationDe:
          'Richtig: Der Kindergartenbesuch soll künftig gebührenfrei werden.',
        explanationAr: 'صحيح: من المخطط أن يصبح الالتحاق برياض الأطفال مجانياً.',
      },
      {
        number: 50,
        statement:
          'Die Mehrheit der Kleinkinder wird auch weiterhin zu Hause betreut werden.',
        solution: false,
        question:
          'Bleibt die große Mehrheit der Kleinkinder künftig dennoch komplett daheim bei den Eltern?',
        answer:
          'Nein, dieser Trend hat sich längst gedreht: Weil immer mehr beide Elternteile berufstätig sind, wird nicht mehr die Mehrheit der Kleinkinder ausschließlich zu Hause betreut.',
        evidenceQuote:
          'wird nicht mehr die Mehrheit der Kleinkinder ausschließlich zu Hause betreut',
        explanationDe:
          'Falsch: Die Mehrheit der Kleinkinder wird künftig nicht mehr nur zu Hause betreut.',
        explanationAr:
          'خطأ: لن تبقى غالبية الأطفال الصغار تحت الرعاية المنزلية فقط بسبب عمل الوالدين.',
      },
      {
        number: 51,
        statement:
          'Bei Bedarf setzt die Sprachförderung im vierten Lebensjahr ein.',
        solution: true,
        question:
          'Wann wird überprüft, ob ein Kind zusätzliche Hilfe beim Deutschlernen braucht?',
        answer:
          'Bereits zwei Jahre vor der Einschulung: Bei Bedarf setzt die gezielte Sprachförderung schon im vierten Lebensjahr ein.',
        evidenceQuote:
          'Bei Bedarf setzt die gezielte Sprachförderung schon im vierten Lebensjahr ein',
        explanationDe:
          'Richtig: Wenn nötig, beginnt die Sprachförderung im vierten Lebensjahr.',
        explanationAr:
          'صحيح: يبدأ الدعم اللغوي عند الحاجة منذ السنة الرابعة من عمر الطفل.',
      },
      {
        number: 52,
        statement:
          'Deutsche Kinder haben keinen Anspruch auf staatliche Sprachförderung.',
        solution: false,
        question:
          'Gilt diese staatliche Förderung ausschließlich für Kinder mit Migrationshintergrund?',
        answer:
          'Nein, das wäre völlig falsch: Auch deutsche Kinder haben selbstverständlich vollen Anspruch auf staatliche Sprachförderung, wenn Sprachdefizite festgestellt werden.',
        evidenceQuote:
          'Auch deutsche Kinder haben selbstverständlich vollen Anspruch auf staatliche Sprachförderung',
        explanationDe:
          'Falsch: Auch deutsche Kinder haben bei Bedarf Anspruch auf Sprachförderung.',
        explanationAr:
          'خطأ: للأطفال الألمان أيضاً حق كامل في الدعم اللغوي الحكومي عند وجود حاجة.',
      },
      {
        number: 53,
        statement:
          'Im Elternhaus wird die Sprachförderung der Kinder immer häufiger vernachlässigt.',
        solution: true,
        question:
          'Warum benötigen heute eigentlich immer mehr Kinder schon vor der Schule Sprachtraining?',
        answer:
          'Wir beobachten leider, dass im Elternhaus weniger vorgelesen und gesprochen wird und die Sprachförderung der Kinder dort immer häufiger vernachlässigt wird.',
        evidenceQuote:
          'die Sprachförderung der Kinder dort immer häufiger vernachlässigt wird',
        explanationDe:
          'Richtig: In vielen Familien wird die sprachliche Förderung zunehmend vernachlässigt.',
        explanationAr:
          'صحيح: يُلاحظ إهمال متزايد لتطوير لغة الأطفال داخل المنزل بسبب قلة القراءة والحديث معهم.',
      },
      {
        number: 54,
        statement:
          'Herr Teichmann sieht in Bezug auf Sprachförderung auch auf Seiten der Politik Handlungsbedarf.',
        solution: false,
        question:
          'Müsste die Politik beim Thema Sprachförderung Ihrer Meinung nach noch neue Programme auflegen?',
        answer:
          'Nein, die Politik hat die Rahmenbedingungen und Förderprogramme bereits geschaffen — jetzt sehe ich vor allem die Eltern und nicht mehr die Politik in der Pflicht.',
        evidenceQuote:
          'jetzt sehe ich vor allem die Eltern und nicht mehr die Politik in der Pflicht',
        explanationDe:
          'Falsch: Herr Teichmann sieht hier nicht die Politik, sondern vor allem die Eltern in der Verantwortung.',
        explanationAr:
          'خطأ: يرى السيد تايشمان أن المسؤولية الآن تقع على عاتق الآباء وليس على السياسة.',
      },
      {
        number: 55,
        statement:
          'Die Ausbildung der Erzieherinnen soll künftig an Hochschulen angesiedelt sein.',
        solution: true,
        question:
          'Wie sollte sich die Qualifizierung der pädagogischen Fachkräfte in Zukunft verändern?',
        answer:
          'Um das Niveau international anzugleichen, soll die Ausbildung der Erzieherinnen künftig nicht mehr nur an Fachschulen, sondern an Hochschulen angesiedelt sein.',
        evidenceQuote:
          'soll die Ausbildung der Erzieherinnen künftig nicht mehr nur an Fachschulen, sondern an Hochschulen angesiedelt sein',
        explanationDe:
          'Richtig: Die Erzieherinnen-Ausbildung soll künftig an Hochschulen stattfinden.',
        explanationAr:
          'صحيح: يُقترح نقل تأهيل المربيات مستقبلاً ليصبح على مستوى الجامعات والكليات العليا.',
      },
    ],
  },

  // =========================================================================
  // 57 Thomas (Key: 46 R, 47 F, 48 R, 49 F, 50 F, 51 F, 52 F, 53 F, 54 R, 55 F)
  // =========================================================================
  {
    topicNumber: 57,
    tocTitle: 'Thomas',
    subtitleAr: 'توماس هيرشباوم · التحول من الإدارة إلى العمل بنصف دوام من أجل الأسرة',
    guestName: 'Thomas Hirschbaum',
    moderatorLabel: 'Moderatorin',
    items: [
      {
        number: 46,
        statement:
          'Nach seinem Studium hat Thomas Hirschbaum zuerst im IT-Bereich gearbeitet.',
        solution: true,
        question:
          'Herr Hirschbaum, heute sprechen wir über Teilzeit in Führungspositionen. Wie hat Ihre Karriere direkt nach dem Studium begonnen?',
        answer:
          'Nach meinem Informatikstudium habe ich zunächst einige Jahre ganz klassisch als Entwickler im IT-Bereich gearbeitet.',
        evidenceQuote:
          'habe ich zunächst einige Jahre ganz klassisch als Entwickler im IT-Bereich gearbeitet',
        explanationDe:
          'Richtig: Direkt nach dem Studium startete er im IT-Bereich.',
        explanationAr:
          'صحيح: عمل توماس هيرشباوم بعد تخرجه أولاً في مجال تقنية المعلومات (IT).',
      },
      {
        number: 47,
        statement: 'Er hat den Managementbereich in seiner Firma gegründet.',
        solution: false,
        question:
          'Haben Sie die Managementabteilung in Ihrem Unternehmen damals selbst aufgebaut?',
        answer:
          'Nein, der Managementbereich bestand schon lange vor mir; ich bin dort lediglich als Projektleiter eingestiegen und später aufgestiegen.',
        evidenceQuote: 'der Managementbereich bestand schon lange vor mir',
        explanationDe:
          'Falsch: Die Managementabteilung gab es bereits, er hat sie nicht gegründet.',
        explanationAr:
          'خطأ: لم يؤسس قسم الإدارة في شركته، بل كان قائماً قبل انضمامه.',
      },
      {
        number: 48,
        statement:
          'Es hat ihm gefallen, Verantwortung für sein 50-köpfiges Team zu haben.',
        solution: true,
        question:
          'War es Ihnen nicht manchmal zu viel, ein Team aus fünfzig Leuten zu führen?',
        answer:
          'Ganz im Gegenteil: Es hat mir unglaublich viel Freude gemacht, Verantwortung für mein fünfzigköpfiges Team zu tragen und Projekte gemeinsam voranzubringen.',
        evidenceQuote:
          'Es hat mir unglaublich viel Freude gemacht, Verantwortung für mein fünfzigköpfiges Team zu tragen',
        explanationDe:
          'Richtig: Die Führungsverantwortung für das 50-köpfige Team gefiel ihm sehr.',
        explanationAr:
          'صحيح: استمتع كثيراً بتحمّل المسؤولية عن فريقه المكون من خمسين موظفاً.',
      },
      {
        number: 49,
        statement:
          'Seine Eltern haben erwartet, dass er einmal mehr Geld verdient als sie.',
        solution: false,
        question:
          'Haben Ihre Eltern früher Druck gemacht, dass Sie finanziell einmal besser dastehen als sie?',
        answer:
          'Nein, überhaupt nicht! Meinen Eltern war immer nur wichtig, dass ich glücklich bin — sie haben nie erwartet, dass ich mehr Geld verdiene als sie.',
        evidenceQuote:
          'sie haben nie erwartet, dass ich mehr Geld verdiene als sie',
        explanationDe:
          'Falsch: Seine Eltern hatten keine solche finanzielle Erwartungshaltung.',
        explanationAr:
          'خطأ: لم يتوقع والداه أبداً أن يكسب مالاً أكثر منهما، بل أرادا سعادته فقط.',
      },
      {
        number: 50,
        statement:
          'Seit seinem Start ins Berufsleben hatte er keine Freizeit mehr.',
        solution: false,
        question:
          'Hatten Sie seit Ihrem Berufseinstieg überhaupt keine Freizeit mehr?',
        answer:
          'Das wäre übertrieben: In den ersten Berufsjahren hatte ich durchaus noch genügend freie Abende und Wochenenden für Sport und Freunde; erst später mit der Führungsrolle wurde es knapp.',
        evidenceQuote:
          'In den ersten Berufsjahren hatte ich durchaus noch genügend freie Abende und Wochenenden',
        explanationDe:
          'Falsch: Anfangs hatte er noch Freizeit; erst später wurde sie sehr knapp.',
        explanationAr:
          'خطأ: كان لديه وقت فراغ في بداياته المهنية ولم يفتقده منذ أول يوم عمل.',
      },
      {
        number: 51,
        statement:
          'Er hat sich oft nicht gut gefühlt, wenn er an seine Familie dachte.',
        solution: false,
        question:
          'Hatten Sie im Büro oft ein schlechtes Gewissen gegenüber Ihrer Familie?',
        answer:
          'Seltsamerweise zunächst nicht: Ich war so im Job-Tunnel, dass ich gar nicht merkte, wie wenig Zeit blieb — ein schlechtes Gefühl kam erst viel später nach einem Gespräch mit meiner Frau.',
        evidenceQuote:
          'Ich war so im Job-Tunnel, dass ich gar nicht merkte, wie wenig Zeit blieb — ein schlechtes Gefühl kam erst viel später',
        explanationDe:
          'Falsch: Er hatte nicht ständig ein schlechtes Gefühl, sondern bemerkte das Problem erst spät.',
        explanationAr:
          'خطأ: لم يشعر بالسوء دائماً تجاه أسرته، بل أدرك قلة الوقت المخصص لهم في مرحلة متأخرة.',
      },
      {
        number: 52,
        statement:
          'Nach seinem 40. Geburtstag hatte er den Wunsch, mal einen Monat Urlaub zu machen.',
        solution: false,
        question:
          'Wollten Sie nach Ihrem vierzigsten Geburtstag einfach mal vier Wochen am Stück Urlaub nehmen?',
        answer:
          'Nein, ein einzelner Monat Urlaub hätte nichts geändert — ich wollte mein Arbeitsleben dauerhaft umstellen und jede Woche mehr Zeit mit meinen Kindern haben.',
        evidenceQuote:
          'ein einzelner Monat Urlaub hätte nichts geändert — ich wollte mein Arbeitsleben dauerhaft umstellen',
        explanationDe:
          'Falsch: Er wollte keinen einmonatigen Urlaub, sondern eine dauerhafte Veränderung.',
        explanationAr:
          'خطأ: لم يرغب في إجازة لمدة شهر، بل في تغيير دائم لنظام عمله.',
      },
      {
        number: 53,
        statement:
          'Sein Chef war sofort mit dem Vorschlag einverstanden, die Arbeit anders zu organisieren.',
        solution: false,
        question:
          'Hat Ihr Chef Ihrer Idee von Jobsharing in der Abteilungsleitung sofort begeistert zugestimmt?',
        answer:
          'Ganz im Gegenteil: Mein Chef war anfangs extrem skeptisch und es brauchte mehrere zähe Gespräche, bis er sich darauf einließ.',
        evidenceQuote:
          'Mein Chef war anfangs extrem skeptisch und es brauchte mehrere zähe Gespräche',
        explanationDe:
          'Falsch: Der Chef war zunächst skeptisch und nicht sofort einverstanden.',
        explanationAr: 'خطأ: لم يوافق مديره فوراً، بل كان متشككاً جداً في البداية.',
      },
      {
        number: 54,
        statement:
          'Wie sein Kollege arbeitet Thomas Hirschbaum jetzt halbtags.',
        solution: true,
        question: 'Wie teilen Sie sich die Führungsstelle heute konkret auf?',
        answer:
          'Wir teilen uns eine Vollzeitstelle im Jobsharing: Genau wie mein Kollege arbeite ich jetzt halbtags, also zwanzig Stunden pro Woche.',
        evidenceQuote: 'Genau wie mein Kollege arbeite ich jetzt halbtags',
        explanationDe:
          'Richtig: Sowohl er als auch sein Kollege arbeiten nun halbtags.',
        explanationAr:
          'صحيح: يعمل توماس هيرشباوم الآن بنصف دوام مثل زميله عبر نظام تقاسم الوظيفة.',
      },
      {
        number: 55,
        statement: 'Trotzdem steht die Arbeit für ihn an oberster Stelle.',
        solution: false,
        question:
          'Hat die Karriere für Sie trotz der halbierten Stundenzahl immer noch oberste Priorität?',
        answer:
          'Nein, das hat sich komplett geändert: Heute stehen meine Familie und meine Gesundheit ganz klar an erster Stelle, nicht mehr die Arbeit.',
        evidenceQuote:
          'Heute stehen meine Familie und meine Gesundheit ganz klar an erster Stelle, nicht mehr die Arbeit',
        explanationDe:
          'Falsch: Heute haben Familie und Gesundheit oberste Priorität, nicht die Arbeit.',
        explanationAr:
          'خطأ: لم يعد العمل في المقام الأول بالنسبة له، بل أصبحت الأسرة والصحة أولويته القصوى.',
      },
    ],
  },

  // =========================================================================
  // 58 Frau Kiddar 3 (Key: 46 F, 47 R, 48 R, 49 F, 50 F, 51 R, 52 R, 53 F, 54 R, 55 F)
  // =========================================================================
  {
    topicNumber: 58,
    tocTitle: 'Frau Kiddar 3',
    subtitleAr: 'السيدة كيدار (الجزء 3) · الحياة والعمل في مالطا وثقافتها ولغاتها',
    guestName: 'Frau Kiddar',
    moderatorLabel: 'Moderator',
    items: [
      {
        number: 46,
        statement: 'Frau Kiddar stammt aus Düsseldorf.',
        solution: false,
        question:
          'Frau Kiddar, Sie leben im sonnigen Süden — kommen Sie ursprünglich aus Düsseldorf?',
        answer:
          'Nein, in Düsseldorf habe ich nur studiert; ursprünglich stamme ich aus dem Norden, aus Bremen.',
        evidenceQuote: 'ursprünglich stamme ich aus dem Norden, aus Bremen',
        explanationDe:
          'Falsch: Frau Kiddar stammt aus Bremen, nicht aus Düsseldorf.',
        explanationAr:
          'خطأ: تنحدر السيدة كيدار من مدينة بريمن وليس من دوسلدورف.',
      },
      {
        number: 47,
        statement: 'Sie lebt heute auf Malta.',
        solution: true,
        question: 'Und wo befindet sich heute Ihr fester Lebensmittelpunkt?',
        answer:
          'Ich lebe heute mit meiner Familie dauerhaft auf der Mittelmeerinsel Malta und fühle mich dort sehr wohl.',
        evidenceQuote:
          'Ich lebe heute mit meiner Familie dauerhaft auf der Mittelmeerinsel Malta',
        explanationDe: 'Richtig: Ihr heutiger Wohnort ist auf Malta.',
        explanationAr: 'صحيح: تعيش السيدة كيدار اليوم بشكل دائم في جزيرة مالطا.',
      },
      {
        number: 48,
        statement: 'Sie ist auf Malta beruflich tätig.',
        solution: true,
        question:
          'Genießen Sie auf der Insel nur den Ruhestand oder arbeiten Sie dort auch?',
        answer:
          'Oh, für den Ruhestand bin ich noch viel zu jung — ich bin auf Malta voll beruflich tätig und organisiere Sprach- und Kulturreisen.',
        evidenceQuote: 'ich bin auf Malta voll beruflich tätig',
        explanationDe:
          'Richtig: Sie arbeitet auf Malta und lebt dort nicht im Ruhestand.',
        explanationAr:
          'صحيح: تعمل السيدة كيدار مهنياً في مالطا في تنظيم الرحلات اللغوية والثقافية.',
      },
      {
        number: 49,
        statement: 'Frau Kiddar möchte gerne bald nach Valletta ziehen.',
        solution: false,
        question:
          'Planen Sie eigentlich, demnächst direkt in die Hauptstadt Valletta umzuziehen?',
        answer:
          'Nein, Valletta ist zwar wunderschön zum Bummeln, aber zum Wohnen ist es mir zu trubelig und eng — ich bleibe lieber in meinem ruhigen Küstenort.',
        evidenceQuote:
          'zum Wohnen ist es mir zu trubelig und eng — ich bleibe lieber in meinem ruhigen Küstenort',
        explanationDe:
          'Falsch: Sie möchte nicht nach Valletta ziehen, sondern in ihrem ruhigen Ort bleiben.',
        explanationAr:
          'خطأ: لا ترغب في الانتقال إلى فاليتا، بل تفضل البقاء في بلدتها الساحلية الهادئة.',
      },
      {
        number: 50,
        statement:
          'Sie genießt es, das ganze Jahr über im Mittelmeer zu baden.',
        solution: false,
        question:
          'Gehen Sie dort das ganze Jahr über bis in den Januar hinein im Meer schwimmen?',
        answer:
          'Nein, das überlasse ich den ganz Abgehärteten! Von November bis April ist mir das Mittelmeer definitiv zu kalt, da bade ich nicht mehr.',
        evidenceQuote:
          'Von November bis April ist mir das Mittelmeer definitiv zu kalt, da bade ich nicht mehr',
        explanationDe:
          'Falsch: Im Winterhalbjahr ist ihr das Meer zu kalt zum Baden.',
        explanationAr:
          'خطأ: لا تسبح طوال العام لأن مياه البحر تكون باردة جداً بالنسبة لها في الشتاء.',
      },
      {
        number: 51,
        statement:
          'Der Moderator weiß nicht, wie viel Grad das Mittelmeer im Winter hat.',
        solution: true,
        question:
          'Ehrlich gesagt habe ich keine Ahnung, wie viel Grad das Mittelmeer bei Ihnen im Winter eigentlich hat — wie kalt wird es denn?',
        answer:
          'Das fragen viele! Im Januar und Februar sinkt die Wassertemperatur auf etwa fünfzehn Grad, das ist für mich eindeutig zu frisch.',
        evidenceQuote:
          'Im Januar und Februar sinkt die Wassertemperatur auf etwa fünfzehn Grad',
        explanationDe:
          'Richtig: Der Moderator sagt ausdrücklich, dass er die Wintertemperatur des Meeres nicht kennt.',
        explanationAr:
          'صحيح: يعترف المذيع صراحة بأنه لا يعرف درجة حرارة البحر المتوسط في الشتاء.',
      },
      {
        number: 52,
        statement:
          'Frau Kiddar weist darauf hin, dass die Einwohner Maltas ursprünglich aus verschiedenen Regionen stammten.',
        solution: true,
        question:
          'Wie würden Sie die Kultur und Geschichte der Bevölkerung beschreiben?',
        answer:
          'Malta ist ein echter Schmelztiegel: Die Einwohner stammten ursprünglich aus ganz verschiedenen Regionen rund ums Mittelmeer — von Phöniziern und Arabern bis zu Italienern und Briten.',
        evidenceQuote:
          'Die Einwohner stammten ursprünglich aus ganz verschiedenen Regionen rund ums Mittelmeer',
        explanationDe:
          'Richtig: Sie betont die vielfältige Herkunft der maltesischen Bevölkerung.',
        explanationAr:
          'صحيح: تشير إلى أن سكان مالطا ينحدرون أصلاً من مناطق وثقافات مختلفة حول المتوسط.',
      },
      {
        number: 53,
        statement:
          'Die Malteser haben sich ihr gegenüber aber zurückhaltend, ja misstrauisch verhalten.',
        solution: false,
        question:
          'Waren die Einheimischen Ihnen als Deutsche gegenüber anfangs eher verschlossen oder misstrauisch?',
        answer:
          'Überhaupt nicht! Die Malteser haben mich vom ersten Tag an unglaublich herzlich, offen und gastfreundlich aufgenommen.',
        evidenceQuote:
          'Die Malteser haben mich vom ersten Tag an unglaublich herzlich, offen und gastfreundlich aufgenommen',
        explanationDe:
          'Falsch: Die Malteser waren ihr gegenüber herzlich und gastfreundlich, nicht misstrauisch.',
        explanationAr:
          'خطأ: استقبلها المالطيون بحفاوة وترحاب كبيرين ولم يكونوا متحفظين أو مرتابين.',
      },
      {
        number: 54,
        statement:
          'Der Moderator denkt, dass es auf Malta drei Amtssprachen gibt.',
        solution: true,
        question:
          'Wenn ich richtig informiert bin, gibt es auf Malta doch sogar drei Amtssprachen — Maltesisch, Englisch und Italienisch, oder?',
        answer:
          'Fast, viele denken das, aber offiziell sind es nur zwei Amtssprachen: Maltesisch und Englisch; Italienisch verstehen zwar viele, es ist aber keine Amtssprache mehr.',
        evidenceQuote:
          'offiziell sind es nur zwei Amtssprachen: Maltesisch und Englisch',
        explanationDe:
          'Richtig: Der Moderator nimmt irrtümlich an, dass Malta drei Amtssprachen hat.',
        explanationAr:
          'صحيح: يظن المذيع أن لمالطا ثلاث لغات رسمية، فتصحح له أنها لغتان فقط.',
      },
      {
        number: 55,
        statement:
          'Frau Kiddar plant, bald die maltesische Sprache zu lernen.',
        solution: false,
        question:
          'Haben Sie vor, demnächst einen Sprachkurs für Maltesisch zu belegen?',
        answer:
          'Ehrlich gesagt nicht — ich komme im Alltag und im Beruf mit Englisch wunderbar zurecht und habe nicht vor, die sehr schwere maltesische Sprache noch komplett zu lernen.',
        evidenceQuote:
          'habe nicht vor, die sehr schwere maltesische Sprache noch komplett zu lernen',
        explanationDe:
          'Falsch: Sie plant nicht, Maltesisch zu lernen, da Englisch für sie ausreicht.',
        explanationAr:
          'خطأ: لا تخطط لتعلم اللغة المالطية لأنها تتدبر أمورها اليومية والمهنية بالإنجليزية.',
      },
    ],
  },

  // =========================================================================
  // 59 Matteo (Key: 46 F, 47 R, 48 F, 49 R, 50 F, 51 R, 52 R, 53 F, 54 F, 55 R)
  // =========================================================================
  {
    topicNumber: 59,
    tocTitle: 'Matteo',
    subtitleAr: 'ماتيو · الشيف ومدرسته للطبخ وفلسفته في النكهة والبساطة',
    guestName: 'Matteo',
    moderatorLabel: 'Moderatorin',
    items: [
      {
        number: 46,
        statement: 'Matteos erstes Restaurant schloss wegen eines Küchenbrands.',
        solution: false,
        question:
          'Matteo, Ihr erstes eigenes Restaurant musste damals nach drei Jahren schließen. Stimmt das Gerücht, dass es dort einen Küchenbrand gab?',
        answer:
          'Nein, gebrannt hat es bei mir zum Glück nie! Ich musste damals schließen, weil der Vermieter die Miete verdoppelte und wir das nicht mehr stemmen konnten.',
        evidenceQuote:
          'gebrannt hat es bei mir zum Glück nie! Ich musste damals schließen, weil der Vermieter die Miete verdoppelte',
        explanationDe:
          'Falsch: Grund für die Schließung war die Mieterhöhung, kein Küchenbrand.',
        explanationAr:
          'خطأ: لم يُغلق مطعمه الأول بسبب حريق في المطبخ، بل بسبب مضاعفة الإيجار.',
      },
      {
        number: 47,
        statement: 'Matteo wuchs hauptsächlich bei seinem Onkel auf dem Land auf.',
        solution: true,
        question: 'Woher kommt Ihre große Liebe zu frischen regionalen Zutaten?',
        answer:
          'Weil meine Eltern Schicht arbeiteten, bin ich hauptsächlich bei meinem Onkel auf dem Land aufgewachsen und habe schon als kleiner Junge Gemüse geerntet.',
        evidenceQuote:
          'bin ich hauptsächlich bei meinem Onkel auf dem Land aufgewachsen',
        explanationDe:
          'Richtig: Er verbrachte seine Kindheit überwiegend auf dem Land bei seinem Onkel.',
        explanationAr: 'صحيح: نشأ ماتيو بشكل أساسي لدى عمه في الريف.',
      },
      {
        number: 48,
        statement:
          'Auf dem Bauernhof gab es keine anderen Kinder außer Matteo.',
        solution: false,
        question: 'Waren Sie dort draußen auf dem Hof oft ganz allein?',
        answer:
          'Überhaupt nicht! Mein Onkel hatte selbst drei Kinder und die Nachbarskinder kamen täglich zum Spielen rüber — auf dem Bauernhof war immer Leben.',
        evidenceQuote:
          'Mein Onkel hatte selbst drei Kinder und die Nachbarskinder kamen täglich zum Spielen rüber',
        explanationDe:
          'Falsch: Auf dem Hof lebten auch die Kinder des Onkels und Nachbarskinder.',
        explanationAr:
          'خطأ: كان هناك أطفال آخرون في المزرعة، وهم أبناء عمه وأطفال الجيران.',
      },
      {
        number: 49,
        statement: 'Die Ausbildung war für Matteo psychisch sehr belastend.',
        solution: true,
        question:
          'Wie haben Sie Ihre Kochausbildung in der Sternegastronomie erlebt?',
        answer:
          'Der raue Ton, das Geschrei und der extreme Zeitdruck haben mich an meine Grenzen gebracht — die Ausbildung war für mich psychisch enorm belastend.',
        evidenceQuote: 'die Ausbildung war für mich psychisch enorm belastend',
        explanationDe:
          'Richtig: Die Ausbildungszeit stellte für ihn eine starke psychische Belastung dar.',
        explanationAr:
          'صحيح: كانت فترة التدريب المهني مرهقة جداً نفسياً بالنسبة لماتيو.',
      },
      {
        number: 50,
        statement:
          'Bei Bewerbern achtet Matteo zuerst auf gute Noten und Diplome.',
        solution: false,
        question:
          'Wenn Sie heute selbst junge Köche einstellen — schauen Sie als Erstes auf Zeugnisse und Diplome?',
        answer:
          'Nein, Papier ist mir ziemlich egal! Mir ist viel wichtiger, dass jemand beim Probekochen Leidenschaft, Neugier und Teamgeist zeigt als perfekte Noten.',
        evidenceQuote:
          'Mir ist viel wichtiger, dass jemand beim Probekochen Leidenschaft, Neugier und Teamgeist zeigt als perfekte Noten',
        explanationDe:
          'Falsch: Leidenschaft und Teamgeist zählen für ihn mehr als Noten und Diplome.',
        explanationAr:
          'خطأ: لا يركز أولاً على الدرجات والشهادات، بل على الشغف وروح الفريق.',
      },
      {
        number: 51,
        statement:
          'Der Geschmack des Essens ist Matteo wichtiger als das Aussehen.',
        solution: true,
        question:
          'Heute fotografieren viele Gäste ihre Teller für soziale Netzwerke. Wie wichtig ist Ihnen die Optik?',
        answer:
          'Natürlich soll ein Teller appetitlich aussehen, aber für mich ist der pure, ehrliche Geschmack eines Gerichts immer deutlich wichtiger als das kunstvolle Aussehen.',
        evidenceQuote:
          'für mich ist der pure, ehrliche Geschmack eines Gerichts immer deutlich wichtiger als das kunstvolle Aussehen',
        explanationDe:
          'Richtig: Für Matteo hat der Geschmack klaren Vorrang vor der Optik.',
        explanationAr: 'صحيح: يضع ماتيو مذاق الطعام الأصيل فوق مظهره الخارجي.',
      },
      {
        number: 52,
        statement: 'Seine Kochschule ist in erster Linie für Erwachsene gedacht.',
        solution: true,
        question: 'Für welche Zielgruppe bieten Sie Ihre neue Kochschule an?',
        answer:
          'Ab und zu machen wir zwar Ferienkurse für Kinder, aber unsere Kochschule ist in erster Linie für Erwachsene gedacht, die nach Feierabend entspannt kochen lernen wollen.',
        evidenceQuote:
          'unsere Kochschule ist in erster Linie für Erwachsene gedacht',
        explanationDe:
          'Richtig: Die Hauptzielgruppe seiner Kochschule sind Erwachsene.',
        explanationAr: 'صحيح: مدرسته للطبخ موجهة بالدرجة الأولى للبالغين.',
      },
      {
        number: 53,
        statement: 'Matteo lehnt Fertiggerichte und Fast Food komplett ab.',
        solution: false,
        question:
          'Darf man vor einem Spitzenkoch überhaupt zugeben, mal eine Tiefkühlpizza oder Fast Food zu essen?',
        answer:
          'Aber klar! Ich lehne Fertiggerichte und Fast Food keineswegs komplett ab — ab und zu gönne ich mir selbst eine gute Currywurst oder schnelle Nudeln, wenn es spät wird.',
        evidenceQuote:
          'Ich lehne Fertiggerichte und Fast Food keineswegs komplett ab',
        explanationDe:
          'Falsch: Er verurteilt Fast Food und Fertiggerichte nicht pauschal.',
        explanationAr:
          'خطأ: لا يرفض الوجبات السريعة والجاهزة تماماً، بل يتناولها أحياناً بنفسه.',
      },
      {
        number: 54,
        statement:
          'Matteo findet TV-Kochshows eine absolute Zeitverschwendung.',
        solution: false,
        question:
          'Halten Sie die vielen Kochshows im Fernsehen eigentlich für reine Zeitverschwendung?',
        answer:
          'Nein, gar nicht! Auch wenn manches übertrieben inszeniert ist, wecken TV-Kochshows bei vielen Zuschauern überhaupt erst die Lust, selbst zum Kochlöffel zu greifen.',
        evidenceQuote:
          'wecken TV-Kochshows bei vielen Zuschauern überhaupt erst die Lust, selbst zum Kochlöffel zu greifen',
        explanationDe:
          'Falsch: Er sieht TV-Kochshows durchaus positiv, da sie zum Kochen motivieren.',
        explanationAr:
          'خطأ: لا يرى برامج الطبخ التلفزيونية مضيعة للوقت، لأنها تحفز الناس على الطبخ.',
      },
      {
        number: 55,
        statement: 'Privat kocht Matteo am liebsten ganz einfache Mahlzeiten.',
        solution: true,
        question:
          'Stehen Sie zu Hause am Sonntag eigentlich stundenlang für ein Fünf-Gänge-Menü am Herd?',
        answer:
          'Bloß nicht! Privat koche ich am liebsten ganz einfache Mahlzeiten — Pasta mit frischen Tomaten und Basilikum oder ein gutes Butterbrot machen mich völlig glücklich.',
        evidenceQuote: 'Privat koche ich am liebsten ganz einfache Mahlzeiten',
        explanationDe:
          'Richtig: Zu Hause bevorzugt er ganz schlichte, einfache Gerichte.',
        explanationAr: 'صحيح: يفضل ماتيو في حياته الخاصة تحضير وجبات بسيطة جداً.',
      },
    ],
  },

  // =========================================================================
  // 60 Mallorca (Neu) (Key: 46 F, 47 R, 48 F, 49 R, 50 R, 51 F, 52 F, 53 R, 54 F, 55 R)
  // =========================================================================
  {
    topicNumber: 60,
    tocTitle: 'Mallorca (Neu)',
    subtitleAr: 'مايوركا واتجاهات السفر الجديدة · السياحة الباردة (Coolcationing) وسفر كبار السن',
    guestName: 'Dr. Weber',
    moderatorLabel: 'Moderator',
    items: [
      {
        number: 46,
        statement: 'Mallorca ist als Reiseziel laut Dr. Weber am Ende.',
        solution: false,
        question:
          'Herr Dr. Weber, immer mehr Touristen klagen über Sommerhitze im Süden. Ist der Klassiker Mallorca als Reiseziel damit am Ende?',
        answer:
          'Keineswegs! Mallorca ist noch lange nicht am Ende — die Insel verlagert ihre Saison lediglich stärker ins Frühjahr und in den Herbst und bleibt extrem beliebt.',
        evidenceQuote: 'Mallorca ist noch lange nicht am Ende',
        explanationDe:
          'Falsch: Dr. Weber betont, dass Mallorca weiterhin beliebt ist und keineswegs am Ende.',
        explanationAr:
          'خطأ: يؤكد الدكتور فيبر أن مايوركا لم تنتهِ كوجهة سياحية بل ما زالت مرغوبة جداً.',
      },
      {
        number: 47,
        statement: '„Coolcationing“ ist Urlaub in kühleren Gebieten.',
        solution: true,
        question:
          'In der Reisebranche fällt gerade ständig der Begriff „Coolcationing“. Was genau bedeutet das?',
        answer:
          'Das Wort setzt sich aus „cool“ und „vacation“ zusammen und beschreibt Urlaub in kühleren Gebieten, etwa in Skandinavien, Schottland oder den Alpen, um der extremen Sommerhitze zu entfliehen.',
        evidenceQuote:
          'beschreibt Urlaub in kühleren Gebieten, etwa in Skandinavien, Schottland oder den Alpen',
        explanationDe:
          'Richtig: Coolcationing bezeichnet das Reisen in kühlere Urlaubsregionen.',
        explanationAr:
          'صحيح: يعني مصطلح «Coolcationing» قضاء العطلة في مناطق أكثر برودة هرباً من الحر.',
      },
      {
        number: 48,
        statement:
          'Nordeuropa-Reisenden ist ein günstiger Preis sehr wichtig.',
        solution: false,
        question:
          'Achten Urlauber, die nach Norwegen oder Schweden reisen, vor allem auf Schnäppchenpreise?',
        answer:
          'Eher nicht: Wer nach Nordeuropa fährt, weiß um die hohen Lebenshaltungskosten — dort zählen Natur, Ruhe und Nachhaltigkeit viel mehr als ein niedriger Preis.',
        evidenceQuote:
          'dort zählen Natur, Ruhe und Nachhaltigkeit viel mehr als ein niedriger Preis',
        explanationDe:
          'Falsch: Für Nordeuropa-Reisende stehen Natur und Ruhe im Vordergrund, nicht ein günstiger Preis.',
        explanationAr:
          'خطأ: لا يُعد السعر الرخيص أولوية للمسافرين إلى شمال أوروبا، بل الطبيعة والهدوء.',
      },
      {
        number: 49,
        statement: 'In Schweden wird das Jedermannsrecht oft missbraucht.',
        solution: true,
        question:
          'Bringt der neue Touristenstrom in den Norden denn auch Probleme mit sich?',
        answer:
          'Leider ja: In Schweden beobachten Gemeinden zunehmend, dass das freie Jedermannsrecht von unerfahrenen Campern oft missbraucht wird, etwa durch Müll oder illegales Lagerfeuer.',
        evidenceQuote:
          'dass das freie Jedermannsrecht von unerfahrenen Campern oft missbraucht wird',
        explanationDe:
          'Richtig: Das schwedische Jedermannsrecht wird zunehmend missbraucht.',
        explanationAr:
          'صحيح: يُساء استخدام «حق الجميع في الطبيعة» في السويد بشكل متزايد من قبل بعض السياح.',
      },
      {
        number: 50,
        statement: 'Albaniens Tourismus-Infrastruktur wurde schnell modernisiert.',
        solution: true,
        question:
          'Welche neuen Ziele im Mittelmeerraum holen gerade stark auf?',
        answer:
          'Ganz weit vorn liegt Albanien: Dort wurden Straßen, Hotels und Flughäfen in wenigen Jahren rasant ausgebaut — die Tourismus-Infrastruktur wurde extrem schnell modernisiert.',
        evidenceQuote:
          'die Tourismus-Infrastruktur wurde extrem schnell modernisiert',
        explanationDe:
          'Richtig: Albanien hat seine touristische Infrastruktur sehr zügig modernisiert.',
        explanationAr:
          'صحيح: تم تحديث البنية التحتية السياحية في ألبانيا بسرعة كبيرة خلال سنوات قليلة.',
      },
      {
        number: 51,
        statement: 'Das Baltikum zieht Touristen durch viele Golfplätze an.',
        solution: false,
        question:
          'Sind es im Baltikum vor allem luxuriöse Golfplätze, die deutsche Gäste anlocken?',
        answer:
          'Nein, überhaupt nicht! Das Baltikum punktet mit historischen Hansestädten, endlosen Ostseestränden und unberührten Wäldern, nicht mit Golfplätzen.',
        evidenceQuote:
          'Das Baltikum punktet mit historischen Hansestädten, endlosen Ostseestränden und unberührten Wäldern, nicht mit Golfplätzen',
        explanationDe:
          'Falsch: Städte, Strände und Wälder locken Touristen ins Baltikum, nicht Golfplätze.',
        explanationAr:
          'خطأ: تجذب دول البلطيق السياح بمدنها التاريخية وشواطئها وغاباتها وليس بملاعب الغولف.',
      },
      {
        number: 52,
        statement:
          'Laut Dr. Weber sind Visum-Regeln das Hauptproblem bei Ost-Reisen.',
        solution: false,
        question:
          'Scheitern Reisen nach Osteuropa vor allem an komplizierten Visum-Regeln?',
        answer:
          'Nein, innerhalb der EU und in weiten Teilen Osteuropas braucht man gar kein Visum — die Einreiseregeln sind also längst nicht mehr das Hauptproblem.',
        evidenceQuote:
          'die Einreiseregeln sind also längst nicht mehr das Hauptproblem',
        explanationDe:
          'Falsch: Visum-Regeln stellen laut Dr. Weber nicht das Hauptproblem dar.',
        explanationAr:
          'خطأ: ليست قوانين التأشيرات هي المشكلة الرئيسية للسفر إلى شرق أوروبا.',
      },
      {
        number: 53,
        statement:
          'Reisen in den Osten scheitern oft an schlechten Verbindungen.',
        solution: true,
        question:
          'Was hält Reisende dann tatsächlich von Zielen weiter östlich ab?',
        answer:
          'Vor allem die Erreichbarkeit: Viele Reisen in den Osten scheitern schlicht an fehlenden Direktflügen oder umständlichen und schlechten Bahnverbindungen.',
        evidenceQuote:
          'Viele Reisen in den Osten scheitern schlicht an fehlenden Direktflügen oder umständlichen und schlechten Bahnverbindungen',
        explanationDe:
          'Richtig: Mangelhafte Flug- und Bahnverbindungen sind das eigentliche Hindernis.',
        explanationAr:
          'صحيح: غالباً ما تعيق ضعف وسائل النقل وقلة الرحلات المباشرة السفر إلى الشرق.',
      },
      {
        number: 54,
        statement: 'Senioren bevorzugen heute vor allem gemütliche Urlaube.',
        solution: false,
        question:
          'Wie verreisen ältere Menschen heute — suchen Senioren noch immer vor allem ruhige Busreisen und gemütliche Kuren?',
        answer:
          'Dieses Bild ist völlig überholt: Die heutige Seniorengeneration ist fit und neugierig und bevorzugt längst nicht mehr nur gemütliche Strand- oder Kururlaube.',
        evidenceQuote:
          'bevorzugt längst nicht mehr nur gemütliche Strand- oder Kururlaube',
        explanationDe:
          'Falsch: Viele Senioren wünschen sich heute aktive Reisen statt nur gemütlicher Urlaube.',
        explanationAr:
          'خطأ: لم يعد كبار السن اليوم يفضلون العطلات الهادئة المريحة فقط كما في السابق.',
      },
      {
        number: 55,
        statement: '„Best-Ager“ buchen immer öfter schwierige Fernwanderungen.',
        solution: true,
        question:
          'Welche konkreten Angebote liegen bei der Generation 60 plus besonders im Trend?',
        answer:
          'Ein starker Trend sind Aktivreisen: Sogenannte „Best-Ager“ buchen immer öfter anspruchsvolle, schwierige Fernwanderungen in den Alpen oder auf Weitwanderwegen in Europa.',
        evidenceQuote:
          'Sogenannte „Best-Ager“ buchen immer öfter anspruchsvolle, schwierige Fernwanderungen',
        explanationDe:
          'Richtig: Ältere Reisende buchen zunehmend anspruchsvolle Fernwanderungen.',
        explanationAr:
          'صحيح: يحجز كبار السن النشطون بشكل متزايد رحلات مشي طويلة وصعبة.',
      },
    ],
  },

  // =========================================================================
  // 61 Janis (Key: 46 F, 47 F, 48 R, 49 F, 50 R, 51 F, 52 R, 53 F, 54 F, 55 R)
  // =========================================================================
  {
    topicNumber: 61,
    tocTitle: 'Janis',
    subtitleAr: 'يانيس · كاتب روايات الفانتازيا وعملية التأليف الإبداعي',
    guestName: 'Janis',
    moderatorLabel: 'Moderatorin',
    items: [
      {
        number: 46,
        statement:
          'Janis findet, dass Autoren heute von Kritikern ignoriert werden.',
        solution: false,
        question:
          'Janis, Ihr neuer Fantasy-Roman steht auf den Bestsellerlisten. Haben Sie das Gefühl, dass junge Autoren heute von Literaturkritikern ignoriert werden?',
        answer:
          'Nein, überhaupt nicht! Gerade im Feuilleton und in Podcasts erhalten auch Genre-Autoren heute wieder sehr viel fundierte Aufmerksamkeit von Kritikern.',
        evidenceQuote:
          'erhalten auch Genre-Autoren heute wieder sehr viel fundierte Aufmerksamkeit von Kritikern',
        explanationDe:
          'Falsch: Janis findet nicht, dass Autoren von Kritikern ignoriert werden.',
        explanationAr:
          'خطأ: لا يرى يانيس أن النقاد يتجاهلون المؤلفين، بل يلاحظ اهتماماً كبيراً بهم.',
      },
      {
        number: 47,
        statement: 'Das Setting seines Romans basiert auf einer Weltreise.',
        solution: false,
        question:
          'Haben Sie die Schauplätze Ihres Romans auf einer großen Weltreise gesammelt?',
        answer:
          'Nein, ich war gar nicht auf Weltreise — das gesamte Setting basiert auf meiner Heimat an der Nordseeküste und auf alten historischen Karten aus der Bibliothek.',
        evidenceQuote:
          'ich war gar nicht auf Weltreise — das gesamte Setting basiert auf meiner Heimat an der Nordseeküste',
        explanationDe:
          'Falsch: Der Schauplatz beruht auf seiner Heimat und historischen Karten, nicht auf einer Weltreise.',
        explanationAr:
          'خطأ: لا يعتمد مكان روايته على رحلة حول العالم، بل على موطنه وخرائط تاريخية.',
      },
      {
        number: 48,
        statement: 'Sein Biologie-Studium hilft ihm beim Entwurf der Monster.',
        solution: true,
        question:
          'Ihre fantastischen Kreaturen wirken erstaunlich glaubwürdig. Woher nehmen Sie die Ideen?',
        answer:
          'Da hilft mir mein abgeschlossenes Biologie-Studium enorm: Wenn ich neue Monster entwerfe, überlege ich genau, wie ihr Stoffwechsel, ihr Skelett und ihr Lebensraum wirklich funktionieren würden.',
        evidenceQuote:
          'Da hilft mir mein abgeschlossenes Biologie-Studium enorm: Wenn ich neue Monster entwerfe',
        explanationDe:
          'Richtig: Sein Biologiestudium unterstützt ihn beim glaubwürdigen Entwurf seiner Wesen.',
        explanationAr:
          'صحيح: تساعده دراسته لعلم الأحياء كثيراً في تصميم الوحوش والكائنات الخيالية بشكل مقنع.',
      },
      {
        number: 49,
        statement: 'Janis schreibt seine ersten Entwürfe handschriftlich.',
        solution: false,
        question:
          'Gehören Sie zu den Autoren, die ihre Erstfassung romantisch mit Füller ins Notizbuch schreiben?',
        answer:
          'Nein, meine Handschrift könnte ich hinterher selbst kaum entziffern! Ich tippe schon die allerersten Entwürfe direkt am Laptop.',
        evidenceQuote:
          'Ich tippe schon die allerersten Entwürfe direkt am Laptop',
        explanationDe:
          'Falsch: Er schreibt seine ersten Entwürfe am Laptop, nicht mit der Hand.',
        explanationAr:
          'خطأ: يكتب يانيس مسوداته الأولى مباشرة على الحاسوب المحمول وليس بخط اليد.',
      },
      {
        number: 50,
        statement: 'Der Autor korrigiert niemals während des ersten Schreibens.',
        solution: true,
        question:
          'Feilen Sie an jedem Satz so lange, bis er perfekt klingt, bevor Sie weiterschreiben?',
        answer:
          'Auf keinen Fall! Ich habe mir eine eiserne Regel gesetzt: Ich korrigiere niemals während des ersten Schreibens, sondern lasse die Geschichte erst einmal komplett fließen.',
        evidenceQuote: 'Ich korrigiere niemals während des ersten Schreibens',
        explanationDe:
          'Richtig: Beim Schreiben der Erstfassung nimmt er keinerlei Korrekturen vor.',
        explanationAr:
          'صحيح: لا يقوم الكاتب بأي تصحيح أثناء كتابة المسودة الأولى مطلقاً.',
      },
      {
        number: 51,
        statement: 'Janis findet den Plot wichtiger als die Charaktere.',
        solution: false,
        question:
          'Was entscheidet für Sie über ein großartiges Buch — eine ausgefeilte Handlung oder starke Figuren?',
        answer:
          'Ganz klar die Figuren! Selbst der genialste Plot bleibt leer, wenn einem die Charaktere egal sind — deshalb sind mir lebendige Charaktere viel wichtiger als der Plot.',
        evidenceQuote:
          'deshalb sind mir lebendige Charaktere viel wichtiger als der Plot',
        explanationDe:
          'Falsch: Für ihn sind die Charaktere wichtiger als die Handlung (Plot).',
        explanationAr: 'خطأ: يرى أن الشخصيات أهم بكثير من الحبكة وليس العكس.',
      },
      {
        number: 52,
        statement: 'Früher versuchte Janis, Erfolg durch Trends zu kopieren.',
        solution: true,
        question:
          'Haben Sie Ihren eigenen Stil sofort gefunden oder gab es Umwege?',
        answer:
          'Oh, ich habe einige Umwege gemacht: Ganz am Anfang habe ich leider versucht, schnelle Erfolge zu erzielen, indem ich angesagte Buchtrends kopierte — das ging völlig schief.',
        evidenceQuote:
          'Ganz am Anfang habe ich leider versucht, schnelle Erfolge zu erzielen, indem ich angesagte Buchtrends kopierte',
        explanationDe:
          'Richtig: Zu Beginn versuchte er erfolglos, populäre Trends nachzuahmen.',
        explanationAr:
          'صحيح: حاول يانيس في بداياته تقليد الصيحات الأدبية الرائجة لتحقيق النجاح.',
      },
      {
        number: 53,
        statement:
          'Der Verlag hat das Buchende gegen seinen Willen geändert.',
        solution: false,
        question:
          'Mussten Sie beim Schlusskapitel eigentlich einem harten Diktat Ihres Verlags nachgeben?',
        answer:
          'Nein, meine Lektorin hat zwar kluge Fragen gestellt, aber der Verlag hat nichts gegen meinen Willen geändert — das Ende stammt zu hundert Prozent aus meiner eigenen Überzeugung.',
        evidenceQuote: 'der Verlag hat nichts gegen meinen Willen geändert',
        explanationDe:
          'Falsch: Der Verlag hat das Ende nicht gegen seinen Willen umgeschrieben.',
        explanationAr: 'خطأ: لم تغيّر دار النشر نهاية الكتاب ضد إرادته.',
      },
      {
        number: 54,
        statement: 'Janis braucht Stille und Einsamkeit zum Schreiben.',
        solution: false,
        question:
          'Schließen Sie sich beim Schreiben in einem absolut stillen Arbeitszimmer ein?',
        answer:
          'Im Gegenteil! In völliger Stille werde ich unruhig — am produktivsten schreibe ich im lebendigen Café mit Stimmengewirr und klappernden Kaffeetassen um mich herum.',
        evidenceQuote:
          'am produktivsten schreibe ich im lebendigen Café mit Stimmengewirr',
        explanationDe:
          'Falsch: Er schreibt lieber in belebten Cafés als in völliger Stille und Einsamkeit.',
        explanationAr:
          'خطأ: لا يحتاج إلى الصمت والعزلة، بل يكتب بأفضل شكل في المقاهي المزدحمة.',
      },
      {
        number: 55,
        statement:
          'Er rät jungen Autoren, soziale Medien nicht zu wichtig zu nehmen.',
        solution: true,
        question:
          'Welchen Tipp geben Sie Nachwuchsautorinnen und -autoren mit auf den Weg?',
        answer:
          'Konzentriert euch aufs Handwerk und nehmt soziale Medien nicht zu wichtig — ein gutes Buch entsteht am Schreibtisch und nicht durch tägliche Kurzvideos.',
        evidenceQuote: 'nehmt soziale Medien nicht zu wichtig',
        explanationDe:
          'Richtig: Er empfiehlt jungen Autoren, sozialen Medien nicht zu viel Bedeutung beizumessen.',
        explanationAr:
          'صحيح: ينصح المؤلفين الشباب بعدم المبالغة في أهمية وسائل التواصل الاجتماعي.',
      },
    ],
  },

  // =========================================================================
  // 62 Journalisten - Weber (Key: 46 F, 47 R, 48 F, 49 R, 50 F, 51 R, 52 R, 53 F, 54 R, 55 R)
  // =========================================================================
  {
    topicNumber: 62,
    tocTitle: 'Journalisten - Weber',
    subtitleAr: 'الصحفيون · الرياضي والصحفي فيبر ومستقبل مهنة الصحافة الرياضية',
    guestName: 'Herr Weber',
    moderatorLabel: 'Moderator',
    items: [
      {
        number: 46,
        statement: 'Weber ist heute vor Auftritten gar nicht mehr nervös.',
        solution: false,
        question:
          'Herr Weber, Sie moderieren seit zwanzig Jahren große Livesendungen. Kennen Sie vor einem Auftritt überhaupt noch Lampenfieber?',
        answer:
          'Oh doch, und wie! Kurz bevor die rote Kameralampe angeht, bin ich auch heute immer noch ein bisschen nervös — ein gesundes Kribbeln gehört einfach dazu.',
        evidenceQuote: 'bin ich auch heute immer noch ein bisschen nervös',
        explanationDe:
          'Falsch: Herr Weber ist auch heute noch vor Auftritten etwas nervös.',
        explanationAr:
          'خطأ: ما يزال فيبر يشعر ببعض التوتر قبل الظهور على الهواء حتى اليوم.',
      },
      {
        number: 47,
        statement: 'Im Studium ist Weber die Praxis besonders wichtig.',
        solution: true,
        question:
          'Sie unterrichten inzwischen auch angehende Journalisten an der Hochschule. Worauf legen Sie dort den größten Wert?',
        answer:
          'Theorie allein reicht nicht: Im Studium ist mir die echte journalistische Praxis besonders wichtig, damit die Studierenden früh selbst recherchieren und moderieren.',
        evidenceQuote:
          'Im Studium ist mir die echte journalistische Praxis besonders wichtig',
        explanationDe:
          'Richtig: Er legt im Journalistikstudium großen Wert auf Praxisbezug.',
        explanationAr:
          'صحيح: يولي فيبر أهمية خاصة للجانب العملي والتطبيقي في الدراسة.',
      },
      {
        number: 48,
        statement: 'Weber dreht in seiner Freizeit gerne eigene Filme.',
        solution: false,
        question:
          'Nehmen Sie privat im Urlaub auch ständig die Kamera mit und drehen eigene Filme?',
        answer:
          'Bloß nicht! Im Beruf habe ich jeden Tag Kameras um mich — in meiner Freizeit lasse ich die Technik komplett liegen und gehe lieber wandern oder lese ein Buch.',
        evidenceQuote:
          'in meiner Freizeit lasse ich die Technik komplett liegen und gehe lieber wandern',
        explanationDe:
          'Falsch: In seiner Freizeit dreht er keine eigenen Filme, sondern schaltet ab.',
        explanationAr:
          'خطأ: لا يصور أفلاماً خاصة في وقت فراغه، بل يبتعد عن الكاميرات والتقنية.',
      },
      {
        number: 49,
        statement: 'Journalisten müssen heute multimedial arbeiten können.',
        solution: true,
        question:
          'Reicht es heute noch aus, nur gut für eine gedruckte Zeitung schreiben zu können?',
        answer:
          'Längst nicht mehr: Journalisten müssen heute zwingend multimedial arbeiten können — also Texte schreiben, kurze Videos schneiden und für Audio oder Online aufbereiten.',
        evidenceQuote:
          'Journalisten müssen heute zwingend multimedial arbeiten können',
        explanationDe:
          'Richtig: Multimediales Arbeiten ist heute eine unverzichtbare Kompetenz.',
        explanationAr: 'صحيح: يجب على الصحفيين اليوم إتقان العمل متعدد الوسائط.',
      },
      {
        number: 50,
        statement: 'Sportjournalist ist heute kein realistischer Berufswunsch.',
        solution: false,
        question:
          'Sollten junge Leute den Traum vom Sportjournalismus heute lieber gleich begraben?',
        answer:
          'Nein, gar nicht! Zwar ist die Konkurrenz groß, aber mit Ausdauer und Vielseitigkeit ist Sportjournalist nach wie vor ein absolut realistischer Berufswunsch.',
        evidenceQuote:
          'ist Sportjournalist nach wie vor ein absolut realistischer Berufswunsch',
        explanationDe:
          'Falsch: Er hält Sportjournalist weiterhin für ein realistisches Berufsziel.',
        explanationAr:
          'خطأ: يرى أن مهنة الصحفي الرياضي ما زالت هدفاً مهنياً واقعياً وممكناً.',
      },
      {
        number: 51,
        statement: 'Ein guter Journalist braucht Entdeckergeist.',
        solution: true,
        question:
          'Welche persönliche Eigenschaft macht jemanden zu einem wirklich guten Journalisten?',
        answer:
          'Vor allem unbändige Neugier: Ein guter Journalist braucht echten Entdeckergeist, um hinter die Kulissen zu blicken und Geschichten zu finden, die andere übersehen.',
        evidenceQuote: 'Ein guter Journalist braucht echten Entdeckergeist',
        explanationDe:
          'Richtig: Entdeckergeist und Neugier sind für ihn unverzichtbar.',
        explanationAr:
          'صحيح: يحتاج الصحفي الجيد إلى روح الاستكشاف والفضول للوصول إلى القصص المميزة.',
      },
      {
        number: 52,
        statement: 'Ein Unfall beendete Webers Karriere als Handballer.',
        solution: true,
        question:
          'Sie waren ja früher selbst leistungsorientierter Handballer — warum haben Sie aufgehört?',
        answer:
          'Ein schwerer Sportunfall mit kompliziertem Kniebruch beendete meine aktive Karriere als Handballer von einem Tag auf den anderen.',
        evidenceQuote:
          'Ein schwerer Sportunfall mit kompliziertem Kniebruch beendete meine aktive Karriere als Handballer',
        explanationDe:
          'Richtig: Wegen eines Unfalls musste er den aktiven Handballsport beenden.',
        explanationAr: 'صحيح: أنهى حادث رياضي وإصابة في الركبة مسيرته كلاعب كرة يد.',
      },
      {
        number: 53,
        statement: 'Weber sammelte erst nach dem Studium Berufserfahrung.',
        solution: false,
        question:
          'Haben Sie Ihre ersten Artikel eigentlich erst nach dem Uni-Abschluss geschrieben?',
        answer:
          'Nein, ich habe schon vom ersten Semester an als freier Mitarbeiter für die Lokalzeitung berichtet und bereits während des Studiums reichlich Berufserfahrung gesammelt.',
        evidenceQuote:
          'bereits während des Studiums reichlich Berufserfahrung gesammelt',
        explanationDe:
          'Falsch: Er sammelte bereits während des Studiums journalistische Erfahrung.',
        explanationAr: 'خطأ: اكتسب خبرته المهنية أثناء الدراسة الجامعية وليس بعدها.',
      },
      {
        number: 54,
        statement: 'Journalisten sollten gegenüber Stars neutral bleiben.',
        solution: true,
        question:
          'Wie geht man im Interview um, wenn man selbst großer Fan eines Sportstars ist?',
        answer:
          'Die eigene Begeisterung muss man draußen lassen: Journalisten sollten auch gegenüber großen Stars stets professionell distanziert und neutral bleiben.',
        evidenceQuote:
          'Journalisten sollten auch gegenüber großen Stars stets professionell distanziert und neutral bleiben',
        explanationDe:
          'Richtig: Professionelle Neutralität gegenüber Stars ist ihm sehr wichtig.',
        explanationAr: 'صحيح: يجب على الصحفيين الحفاظ على الحياد المهني تجاه النجوم.',
      },
      {
        number: 55,
        statement: 'Weber rät nach dem Abitur zu Praktika in Redaktionen.',
        solution: true,
        question:
          'Was empfehlen Sie Schülerinnen und Schülern direkt nach dem Abitur?',
        answer:
          'Ich rate jedem, direkt nach dem Abitur erst einmal mehrere Praktika in verschiedenen Redaktionen zu machen, um den Alltag live zu erleben.',
        evidenceQuote:
          'direkt nach dem Abitur erst einmal mehrere Praktika in verschiedenen Redaktionen zu machen',
        explanationDe:
          'Richtig: Nach dem Abitur empfiehlt er praktische Erfahrungen durch Redaktionspraktika.',
        explanationAr:
          'صحيح: ينصح الطلاب بعد الثانوية بالقيام بتدريبات عملية في هيئات التحرير.',
      },
    ],
  },

  // =========================================================================
  // 63 Lukas (Key: 46 R, 47 R, 48 F, 49 R, 50 F, 51 R, 52 F, 53 R, 54 R, 55 F)
  // =========================================================================
  {
    topicNumber: 63,
    tocTitle: 'Lukas',
    subtitleAr: 'لوكاس · تجربة العمل كـ Au-Pair في إسبانيا وتعلم اللغة داخل الأسرة',
    guestName: 'Lukas',
    moderatorLabel: 'Moderatorin',
    items: [
      {
        number: 46,
        statement: 'Lukas war nach dem Schulabschluss zunächst unentschlossen.',
        solution: true,
        question:
          'Lukas, du bist gerade aus einem Jahr als Au-Pair in Spanien zurückgekehrt. Wusstest du nach dem Abitur sofort, was du studieren wolltest?',
        answer:
          'Überhaupt nicht! Nach dem Schulabschluss war ich total unentschlossen, welches Studium zu mir passt, und wollte erst einmal Abstand gewinnen.',
        evidenceQuote: 'Nach dem Schulabschluss war ich total unentschlossen',
        explanationDe:
          'Richtig: Direkt nach der Schule wusste Lukas noch nicht, wie es weitergehen sollte.',
        explanationAr:
          'صحيح: كان لوكاس متردداً وغير حاسم بشأن خطوته التالية بعد إنهاء المدرسة.',
      },
      {
        number: 47,
        statement: 'Die Lehrer halfen dem Gastschüler bei Sprachproblemen kaum.',
        solution: true,
        question:
          'Du hattest früher schon einmal einen spanischen Gastschüler in deiner Klasse — wie lief das für ihn?',
        answer:
          'Ziemlich hart: Die Lehrer gingen kaum auf seine Sprachprobleme ein und ließen ihn meistens einfach zusehen, sodass er sich vieles selbst erarbeiten musste.',
        evidenceQuote: 'Die Lehrer gingen kaum auf seine Sprachprobleme ein',
        explanationDe:
          'Richtig: Der Gastschüler erhielt von den Lehrern kaum Unterstützung bei Sprachproblemen.',
        explanationAr:
          'صحيح: بالكاد ساعد المعلمون الطالب الضيف في تجاوز مشكلاته اللغوية.',
      },
      {
        number: 48,
        statement: 'Spanien ist als Au-Pair-Land aktuell wenig gefragt.',
        solution: false,
        question:
          'Haben nur wenige junge Deutsche Interesse an einem Au-Pair-Jahr in Spanien?',
        answer:
          'Ganz im Gegenteil! Spanien gehört aktuell zu den beliebtesten und am stärksten gefragten Au-Pair-Ländern in Europa.',
        evidenceQuote:
          'Spanien gehört aktuell zu den beliebtesten und am stärksten gefragten Au-Pair-Ländern',
        explanationDe: 'Falsch: Spanien ist als Au-Pair-Land derzeit sehr gefragt.',
        explanationAr:
          'خطأ: تحظى إسبانيا حالياً بإقبال كبير كوجهة لبرامج «Au-Pair».',
      },
      {
        number: 49,
        statement: 'Lukas dachte auch über einen Aufenthalt in Italien nach.',
        solution: true,
        question:
          'Stand Spanien bei dir von der ersten Minute an als einziges Zielland fest?',
        answer:
          'Nicht sofort — ich habe lange auch über einen Aufenthalt in Italien nachgedacht, weil mir die Sprache und das Essen dort ebenfalls sehr gefallen.',
        evidenceQuote:
          'habe lange auch über einen Aufenthalt in Italien nachgedacht',
        explanationDe:
          'Richtig: Italien war ebenfalls eine Option, über die er nachdachte.',
        explanationAr: 'صحيح: فكّر لوكاس أيضاً في قضاء فترة إقامته في إيطاليا.',
      },
      {
        number: 50,
        statement:
          'Früher schickte man Au-Pairs vor allem zur Arbeit nach England.',
        solution: false,
        question:
          'Waren Au-Pairs historisch gesehen vor allem billige Arbeitskräfte, die nach England geschickt wurden?',
        answer:
          'Nein, der ursprüngliche Gedanke entstand eher zwischen der Schweiz und Frankreich, und im Mittelpunkt stand nicht harte Arbeit, sondern der kulturelle Sprachaustausch auf Augenhöhe.',
        evidenceQuote:
          'im Mittelpunkt stand nicht harte Arbeit, sondern der kulturelle Sprachaustausch auf Augenhöhe',
        explanationDe:
          'Falsch: Ursprünglich ging es nicht vor allem um Arbeit in England, sondern um Sprachaustausch.',
        explanationAr:
          'خطأ: لم يكن الهدف قديماً إرسالهم للعمل في إنجلترا، بل للتبادل اللغوي والثقافي.',
      },
      {
        number: 51,
        statement: 'Lukas rät dazu, unbedingt einen Vertrag abzuschließen.',
        solution: true,
        question:
          'Was ist dein wichtigster praktischer Tipp vor der Abreise zur Gastfamilie?',
        answer:
          'Ich rate jedem, unbedingt vorab einen schriftlichen Vertrag abzuschließen, in dem Arbeitszeiten, Taschengeld und freie Tage genau geregelt sind.',
        evidenceQuote:
          'unbedingt vorab einen schriftlichen Vertrag abzuschließen',
        explanationDe:
          'Richtig: Lukas empfiehlt nachdrücklich einen schriftlichen Au-Pair-Vertrag.',
        explanationAr:
          'صحيح: ينصح لوكاس بضرورة إبرام عقد مكتوب يحدد ساعات العمل والحقوق مسبقاً.',
      },
      {
        number: 52,
        statement:
          'Lukas kritisiert die hohen Kosten der Vermittlungsagenturen.',
        solution: false,
        question:
          'Fandest du die Gebühren deiner Vermittlungsagentur überzogen teuer?',
        answer:
          'Nein, gar nicht! Die Agentur hat bei Fragen sofort geholfen und für mich war der faire Betrag jeden Cent wert — da gibt es nichts zu kritisieren.',
        evidenceQuote:
          'für mich war der faire Betrag jeden Cent wert — da gibt es nichts zu kritisieren',
        explanationDe:
          'Falsch: Er empfand die Agenturkosten als fair und kritisiert sie nicht.',
        explanationAr:
          'خطأ: لا ينتقد لوكاس تكاليف وكالات التوسط، بل يراها عادلة ومستحقة.',
      },
      {
        number: 53,
        statement: 'Lukas fühlte sich anfangs nicht als Teil der Familie.',
        solution: true,
        question:
          'Hast du dich bei deiner Gastfamilie gleich in der ersten Woche wie zu Hause gefühlt?',
        answer:
          'Ehrlich gesagt nicht: In den ersten Wochen war alles noch etwas förmlich und ich fühlte mich eher wie ein Angestellter und noch nicht wirklich als Teil der Familie.',
        evidenceQuote:
          'fühlte mich eher wie ein Angestellter und noch nicht wirklich als Teil der Familie',
        explanationDe:
          'Richtig: Zu Beginn fühlte er sich noch fremd und nicht als Familienmitglied.',
        explanationAr:
          'صحيح: لم يشعر في البداية أنه جزء من الأسرة المضيفة بل كغريب أو موظف.',
      },
      {
        number: 54,
        statement:
          'Die Reise nach Madrid stärkte den Zusammenhalt mit der Familie.',
        solution: true,
        question: 'Wann hat sich euer Verhältnis dann spürbar verändert?',
        answer:
          'Der Wendepunkt war ein gemeinsames verlängertes Wochenende in Madrid: Diese Reise hat uns enorm zusammengeschweißt und den Zusammenhalt mit der Familie nachhaltig gestärkt.',
        evidenceQuote:
          'Diese Reise hat uns enorm zusammengeschweißt und den Zusammenhalt mit der Familie nachhaltig gestärkt',
        explanationDe:
          'Richtig: Durch den gemeinsamen Ausflug nach Madrid wuchsen sie eng zusammen.',
        explanationAr:
          'صحيح: عززت الرحلة المشتركة إلى مدريد الترابط والألفة مع الأسرة المضيفة.',
      },
      {
        number: 55,
        statement: 'Lukas lernte Spanisch hauptsächlich im Sprachkurs.',
        solution: false,
        question:
          'Hast du dein fließendes Spanisch vor allem dem täglichen Sprachkurs zu verdanken?',
        answer:
          'Der Kurs hat zwar Grundlagen gelegt, aber wirklich Spanisch gelernt habe ich nicht dort, sondern im Alltag beim Spielen und Quatschen mit den Gastkindern und Freunden.',
        evidenceQuote:
          'wirklich Spanisch gelernt habe ich nicht dort, sondern im Alltag beim Spielen und Quatschen mit den Gastkindern',
        explanationDe:
          'Falsch: Er lernte Spanisch vor allem im Familienalltag, nicht hauptsächlich im Kurs.',
        explanationAr:
          'خطأ: تعلّم لوكاس الإسبانية أساساً من الحياة اليومية مع الأطفال وليس من دورة اللغة.',
      },
    ],
  },
];

export const B2_TELC_SPEZIAL2_HOEREN_TEIL2_PART5: B2TelcSpezial2HoerenTopic[] =
  TEIL2_SEEDS_PART5.map(buildHoerenTeil2Topic);
