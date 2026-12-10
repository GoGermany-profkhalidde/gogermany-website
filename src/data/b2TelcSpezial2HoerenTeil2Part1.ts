import type { B2TelcSpezial2HoerenTopic } from '../types/b2TelcSpezial2Hoeren';
import {
  buildHoerenTeil2Topic,
  type HoerenTeil2TopicSeed,
} from './b2TelcSpezial2HoerenHelpers';

const TEIL2_SEEDS_PART1: HoerenTeil2TopicSeed[] = [
  // =========================================================================
  // 01 Matthias (Key: 46 R, 47 R, 48 R, 49 R, 50 F, 51 F, 52 R, 53 R, 54 R, 55 F)
  // =========================================================================
  {
    topicNumber: 1,
    tocTitle: 'Matthias',
    subtitleAr: 'ماتياس · معلم وخبير عناية بالأشجار',
    guestName: 'Matthias',
    moderatorLabel: 'Moderatorin',
    items: [
      {
        number: 46,
        statement:
          'Matthias arbeitet inzwischen ungefähr zu gleichen Teilen als Lehrer und als Baumpfleger.',
        solution: true,
        question:
          'Matthias, Sie verbinden zwei ganz unterschiedliche Berufe. Wie teilen Sie Ihre Arbeitszeit heute auf?',
        answer:
          'Am Anfang war die Schule klar mein Hauptberuf, aber mittlerweile teile ich meine Woche fast genau zur Hälfte zwischen dem Unterricht und der Baumpflege auf.',
        evidenceQuote:
          'mittlerweile teile ich meine Woche fast genau zur Hälfte zwischen dem Unterricht und der Baumpflege auf',
        explanationDe:
          'Richtig: Matthias bestätigt, dass er heute etwa je zur Hälfte als Lehrer und als Baumpfleger arbeitet.',
        explanationAr:
          'صحيح: يؤكد ماتياس أنه يوزع وقته حالياً بالتساوي تقريباً بين التدريس والعناية بالأشجار.',
      },
      {
        number: 47,
        statement:
          'Bei seiner Arbeit ist Matthias hauptsächlich im städtischen Raum tätig.',
        solution: true,
        question:
          'Arbeiten Sie eher tief im Wald oder vor allem dort, wo viele Menschen leben?',
        answer:
          'Viele stellen sich sofort Forstarbeit vor, doch tatsächlich bin ich überwiegend in Städten, Parks und an Straßenbäumen im Einsatz.',
        evidenceQuote:
          'tatsächlich bin ich überwiegend in Städten, Parks und an Straßenbäumen im Einsatz',
        explanationDe:
          'Richtig: Er arbeitet hauptsächlich im städtischen Bereich und nicht im tiefen Wald.',
        explanationAr:
          'صحيح: يعمل ماتياس في الغالب داخل المدن والحدائق العامة وليس في الغابات.',
      },
      {
        number: 48,
        statement: 'Baumpfleger war schon als Kind Matthias’ Traumberuf.',
        solution: true,
        question:
          'Wann entstand eigentlich Ihre Begeisterung für das Klettern und Pflegen von Bäumen?',
        answer:
          'Schon als kleiner Junge habe ich jede freie Minute in Baumkronen verbracht und davon geträumt, eines Tages genau das zu meinem Beruf zu machen.',
        evidenceQuote:
          'Schon als kleiner Junge habe ich jede freie Minute in Baumkronen verbracht und davon geträumt, eines Tages genau das zu meinem Beruf zu machen',
        explanationDe:
          'Richtig: Bereits in seiner Kindheit träumte Matthias davon, Baumpfleger zu werden.',
        explanationAr:
          'صحيح: كان حلم ماتياس منذ طفولته أن يعمل في العناية بالأشجار وتسلقها.',
      },
      {
        number: 49,
        statement:
          'Für Arbeiten in Städten verwendet Matthias normalerweise eine Hebebühne.',
        solution: true,
        question:
          'Klettern Sie in der Stadt immer mit dem Seil hinauf oder nutzen Sie andere Technik?',
        answer:
          'Bei Einsätzen im Stadtgebiet greifen wir im Regelfall zuerst zur Hebebühne, weil wir damit an Straßen und Plätzen sicher und präzise arbeiten können.',
        evidenceQuote:
          'Bei Einsätzen im Stadtgebiet greifen wir im Regelfall zuerst zur Hebebühne',
        explanationDe:
          'Richtig: Im städtischen Raum setzt er normalerweise eine Hebebühne ein.',
        explanationAr:
          'صحيح: يستخدم ماتياس عادةً منصة رفع آلية (Hebebühne) أثناء عمله في المدن.',
      },
      {
        number: 50,
        statement:
          'Als Baumpfleger überprüft Matthias Bäume auf ihre Verkehrssicherheit.',
        solution: false,
        question:
          'Erstellen Sie auch die offiziellen Gutachten zur Verkehrssicherheit der Bäume?',
        answer:
          'Nein, die eigentliche Prüfung der Verkehrssicherheit übernehmen zertifizierte Baumkontrolleure; ich führe danach die konkreten Schnitt- und Pflegearbeiten aus.',
        evidenceQuote:
          'die eigentliche Prüfung der Verkehrssicherheit übernehmen zertifizierte Baumkontrolleure',
        explanationDe:
          'Falsch: Die Prüfung der Verkehrssicherheit machen spezielle Baumkontrolleure, nicht Matthias selbst.',
        explanationAr:
          'خطأ: فحص السلامة المرورية للأشجار يتولاه مفتشون مختصون، بينما يقوم ماتياس بأعمال التقليم والعناية فقط.',
      },
      {
        number: 51,
        statement:
          'Für die professionelle Baumpflege benötigt Matthias nur wenige und preiswerte Arbeitsmittel.',
        solution: false,
        question:
          'Reichen für den Start ein paar einfache Seile und eine günstige Säge?',
        answer:
          'Ganz im Gegenteil: Professionelle Klettergurte, Spezialseile, Motorsägen und Schutzkleidung sind ausgesprochen umfangreich und kosten mehrere tausend Euro.',
        evidenceQuote:
          'sind ausgesprochen umfangreich und kosten mehrere tausend Euro',
        explanationDe:
          'Falsch: Die professionelle Ausrüstung ist sehr umfangreich und teuer.',
        explanationAr:
          'خطأ: المعدات الاحترافية كثيرة ومكلفة جداً وتصل قيمتها إلى عدة آلاف من اليوروهات.',
      },
      {
        number: 52,
        statement:
          'Bei Pando handelt es sich um einen einzigen, ungefähr 80.000 Jahre alten Baumstamm.',
        solution: true,
        question:
          'Sie erwähnen in Vorträgen gern „Pando“ in den USA. Was ist das Besondere daran?',
        answer:
          'Faszinierend ist, dass Pando im Grunde ein einziger gewaltiger Organismus aus einem rund 80.000 Jahre alten Hauptstamm mit riesigem Wurzelsystem ist.',
        evidenceQuote:
          'aus einem rund 80.000 Jahre alten Hauptstamm mit riesigem Wurzelsystem ist',
        explanationDe:
          'Richtig: Matthias beschreibt Pando als einen einzigen, etwa 80.000 Jahre alten Baumstamm bzw. Organismus.',
        explanationAr:
          'صحيح: يوضح ماتياس أن «باندو» يعود إلى جذع واحد ضخم يقدر عمره بنحو 80 ألف عام.',
      },
      {
        number: 53,
        statement:
          'Aus Sicherheitsgründen darf Matthias bei Kletterarbeiten grundsätzlich nicht allein arbeiten.',
        solution: true,
        question:
          'Wie streng sind die Sicherheitsvorschriften, wenn Sie hoch oben in der Krone klettern?',
        answer:
          'Die wichtigste Regel lautet ganz klar: Bei Klettereinsätzen darf ich aus Sicherheitsgründen niemals allein arbeiten; ein ausgebildeter Kollege muss immer am Boden sichern.',
        evidenceQuote:
          'Bei Klettereinsätzen darf ich aus Sicherheitsgründen niemals allein arbeiten',
        explanationDe:
          'Richtig: Aus Sicherheitsgründen ist Alleinarbeit beim Klettern grundsätzlich verboten.',
        explanationAr:
          'صحيح: يُمنع العمل منفرداً عند التسلق لأسباب تتعلق بالسلامة، ويجب وجود زميل للمراقبة والإنقاذ.',
      },
      {
        number: 54,
        statement:
          'Matthias hat bei seiner Arbeit bereits einen schweren Unfall erlitten.',
        solution: true,
        question:
          'Trotz aller Vorsicht: Gab es in Ihrer Laufbahn schon einmal einen wirklich ernsten Zwischenfall?',
        answer:
          'Leider ja, vor einigen Jahren brach ein morscher Ast unter mir weg und ich habe bei dem Sturz einen schweren Unfall mit längerem Krankenhausaufenthalt erlitten.',
        evidenceQuote:
          'ich habe bei dem Sturz einen schweren Unfall mit längerem Krankenhausaufenthalt erlitten',
        explanationDe:
          'Richtig: Matthias hatte tatsächlich schon einen schweren Arbeitsunfall.',
        explanationAr:
          'صحيح: تعرض ماتياس بالفعل لحادث عمل خطير سابقاً أدى إلى دخوله المستشفى.',
      },
      {
        number: 55,
        statement:
          'Matthias nutzt die Baumpflege als Ausgleich zu seinem anderen Beruf.',
        solution: false,
        question:
          'Ist die Baumpflege für Sie also eine Art entspannender Ausgleich zum Schulalltag?',
        answer:
          'Ehrlich gesagt sehe ich das nicht als Ausgleich: Beide Tätigkeiten fordern mich körperlich und geistig voll, sodass echte Erholung erst in meiner Freizeit stattfindet.',
        evidenceQuote:
          'Ehrlich gesagt sehe ich das nicht als Ausgleich: Beide Tätigkeiten fordern mich körperlich und geistig voll',
        explanationDe:
          'Falsch: Matthias betrachtet die Baumpflege nicht als Ausgleich zum Lehrerberuf, da beide Jobs sehr anstrengend sind.',
        explanationAr:
          'خطأ: لا يعتبر ماتياس العناية بالأشجار وسيلة ترويح أو توازن عن التدريس، لأن كلا العملين مرهقان تماماً.',
      },
    ],
  },

  // =========================================================================
  // 02 Obst und Gemüse (Key: 46 R, 47 F, 48 F, 49 R, 50 R, 51 F, 52 R, 53 F, 54 R, 55 F)
  // =========================================================================
  {
    topicNumber: 2,
    tocTitle: 'Obst und Gemüse',
    subtitleAr: 'الفواكه والخضروات العضوية الإقليمية وخدمة التوصيل',
    guestName: 'Herr Bergmann',
    moderatorLabel: 'Moderatorin',
    items: [
      {
        number: 46,
        statement:
          'Die Nachfrage nach regionalem Bio-Obst und Bio-Gemüse hat sich in den letzten Jahren spürbar verändert.',
        solution: true,
        question:
          'Herr Bergmann, wie hat sich das Kaufinteresse an regionalem Bio-Obst und Bio-Gemüse bei Ihnen entwickelt?',
        answer:
          'In den vergangenen Jahren haben wir eine deutliche Veränderung bei der Nachfrage erlebt, vor allem weil Verbraucher heute viel bewusster einkaufen als früher.',
        evidenceQuote:
          'haben wir eine deutliche Veränderung bei der Nachfrage erlebt',
        explanationDe:
          'Richtig: Der Sprecher bestätigt eine spürbare Veränderung der Nachfrage in den letzten Jahren.',
        explanationAr:
          'صحيح: يؤكد الضيف أن الطلب على الفواكه والخضروات العضوية الإقليمية تغيّر بشكل ملحوظ في السنوات الأخيرة.',
      },
      {
        number: 47,
        statement:
          'Viele Kundinnen und Kunden legen bei Bio-Produkten inzwischen mehr Wert auf Herkunft und Frische als auf einen möglichst niedrigen Preis.',
        solution: false,
        question:
          'Spielt der Preis bei Bio-Lebensmitteln für die meisten Kunden heute wirklich keine große Rolle mehr?',
        answer:
          'Das wäre schön, aber in der Praxis schauen sehr viele Kundinnen und Kunden trotz Bio-Bewusstsein zuerst auf einen möglichst niedrigen Preis und vergleichen genau mit dem Supermarkt.',
        evidenceQuote:
          'schauen sehr viele Kundinnen und Kunden trotz Bio-Bewusstsein zuerst auf einen möglichst niedrigen Preis',
        explanationDe:
          'Falsch: Laut dem Sprecher achten viele Kunden weiterhin vor allem auf einen niedrigen Preis.',
        explanationAr:
          'خطأ: يوضح المتحدث أن كثيراً من الزبائن ما زالوا يركزون أولاً على السعر المنخفض.',
      },
      {
        number: 48,
        statement:
          'Die Lieferung frischer Lebensmittel verursacht für kleinere Betriebe zusätzliche organisatorische und finanzielle Belastungen.',
        solution: false,
        question:
          'Bedeutet der Lieferdienst für Ihren kleinen Betrieb nicht enorme zusätzliche Kosten und organisatorischen Stress?',
        answer:
          'Überraschenderweise nein: Durch feste Routen und gebündelte Bestellungen sparen wir Lagerkosten und haben keinerlei zusätzliche finanzielle oder organisatorische Belastung.',
        evidenceQuote:
          'haben keinerlei zusätzliche finanzielle oder organisatorische Belastung',
        explanationDe:
          'Falsch: Der Sprecher erklärt, dass die gebündelte Lieferung keine zusätzlichen Belastungen verursacht.',
        explanationAr:
          'خطأ: ينفي المتحدث وجود أعباء مالية أو تنظيمية إضافية بفضل تجميع الطلبات وتنظيم المسارات.',
      },
      {
        number: 49,
        statement:
          'Nicht alle angebotenen Bio-Produkte stammen direkt aus der eigenen Produktion.',
        solution: true,
        question:
          'Wächst eigentlich alles, was in Ihren Bio-Kisten liegt, auf Ihren eigenen Feldern?',
        answer:
          'Nein, wir bauen zwar viel selbst an, aber einen Teil des Sortiments – etwa bestimmte Obstsorten – kaufen wir von befreundeten Bio-Höfen aus der Umgebung zu.',
        evidenceQuote:
          'einen Teil des Sortiments – etwa bestimmte Obstsorten – kaufen wir von befreundeten Bio-Höfen aus der Umgebung zu',
        explanationDe:
          'Richtig: Ein Teil der angebotenen Bio-Produkte wird von anderen Höfen zugekauft.',
        explanationAr:
          'صحيح: لا تأتي جميع المنتجات من مزرعته الخاصة، بل يشتري جزءاً منها من مزارع عضوية مجاورة.',
      },
      {
        number: 50,
        statement:
          'Digitale Bestellsysteme spielen beim Verkauf von Obst und Gemüse mittlerweile eine wichtige Rolle.',
        solution: true,
        question:
          'Wie bestellen die Haushalte heute am liebsten ihre wöchentliche Gemüsekiste?',
        answer:
          'Digitale Bestellsysteme per App und Online-Shop sind inzwischen unverzichtbar geworden und machen heute den Großteil unserer Verkäufe aus.',
        evidenceQuote:
          'Digitale Bestellsysteme per App und Online-Shop sind inzwischen unverzichtbar geworden',
        explanationDe:
          'Richtig: Digitale Bestellsysteme spielen heute eine zentrale Rolle im Verkauf.',
        explanationAr:
          'صحيح: أصبحت أنظمة الطلب الرقمية عبر الإنترنت والتطبيقات عنصراً أساسياً في المبيعات.',
      },
      {
        number: 51,
        statement:
          'Die Qualität der Produkte hängt nach Ansicht des Sprechers vor allem von einer schnellen Lieferung ab.',
        solution: false,
        question:
          'Ist eine möglichst schnelle Auslieferung der wichtigste Faktor für Top-Qualität?',
        answer:
          'Entscheidend für die Qualität sind vor allem gesunde Böden, die richtige Sortenwahl und der Erntezeitpunkt – eine schnelle Lieferung allein macht noch kein gutes Gemüse.',
        evidenceQuote:
          'Entscheidend für die Qualität sind vor allem gesunde Böden, die richtige Sortenwahl und der Erntezeitpunkt',
        explanationDe:
          'Falsch: Für die Qualität sind Boden, Sorte und Erntezeitpunkt ausschlaggebend, nicht vor allem das Liefertempo.',
        explanationAr:
          'خطأ: جودة المنتجات تعتمد أساساً على خصوبة التربة ونوع المحصول ووقت الحصاد وليس سرعة التوصيل فقط.',
      },
      {
        number: 52,
        statement:
          'Der persönliche Kontakt zu den Kundinnen und Kunden bleibt trotz Online-Bestellungen ein wichtiger Bestandteil des Geschäfts.',
        solution: true,
        question:
          'Geht durch die Online-Bestellungen nicht das Persönliche verloren?',
        answer:
          'Keineswegs: Das kurze Gespräch an der Haustür oder beim Abholen im Hofladen bleibt trotz Online-Shop ein unverzichtbarer Teil unserer Arbeit.',
        evidenceQuote:
          'Das kurze Gespräch an der Haustür oder beim Abholen im Hofladen bleibt trotz Online-Shop ein unverzichtbarer Teil unserer Arbeit',
        explanationDe:
          'Richtig: Der persönliche Kundenkontakt bleibt trotz digitaler Bestellungen sehr wichtig.',
        explanationAr:
          'صحيح: يظل التواصل الشخصي مع الزبائن جزءاً مهماً من العمل رغم الطلبات الإلكترونية.',
      },
      {
        number: 53,
        statement:
          'Durch den Lieferdienst können auch Menschen erreicht werden, die nicht regelmäßig auf den Wochenmarkt gehen können.',
        solution: false,
        question:
          'Gewinnen Sie über den Lieferdienst vor allem neue Kunden, die sonst nie auf den Wochenmarkt kommen?',
        answer:
          'Tatsächlich bestellen fast ausschließlich unsere langjährigen Wochenmarkt-Stammkunden auch online; wirklich neue Zielgruppen erreichen wir damit kaum.',
        evidenceQuote:
          'bestellen fast ausschließlich unsere langjährigen Wochenmarkt-Stammkunden auch online; wirklich neue Zielgruppen erreichen wir damit kaum',
        explanationDe:
          'Falsch: Fast nur bestehende Wochenmarkt-Kunden nutzen den Lieferdienst.',
        explanationAr:
          'خطأ: خدمة التوصيل يستخدمها تقريباً زبائن السوق الأسبوعي الدائمون أنفسهم ولا تجذب فئات جديدة تُذكر.',
      },
      {
        number: 54,
        statement:
          'Für kleinere Bio-Betriebe ist es schwierig, gleichzeitig nachhaltig und preislich konkurrenzfähig zu bleiben.',
        solution: true,
        question:
          'Wo liegt die größte wirtschaftliche Herausforderung für kleine Bio-Höfe?',
        answer:
          'Für kleine Betriebe ist es ein ständiger Spagat: Konsequent nachhaltig zu wirtschaften und gleichzeitig preislich mit großen Ketten mitzuhalten, ist extrem schwierig.',
        evidenceQuote:
          'Konsequent nachhaltig zu wirtschaften und gleichzeitig preislich mit großen Ketten mitzuhalten, ist extrem schwierig',
        explanationDe:
          'Richtig: Nachhaltigkeit und wettbewerbsfähige Preise zu verbinden ist für kleine Bio-Betriebe sehr schwer.',
        explanationAr:
          'صحيح: من الصعب جداً على المزارع العضوية الصغيرة الجمع بين الاستدامة والقدرة على المنافسة السعرية.',
      },
      {
        number: 55,
        statement:
          'Der Sprecher geht davon aus, dass regionale Lieferangebote für Bio-Lebensmittel in Zukunft weiter an Bedeutung gewinnen werden.',
        solution: false,
        question:
          'Rechnen Sie damit, dass regionale Bio-Lieferdienste in den nächsten Jahren stark weiterwachsen?',
        answer:
          'Da bin ich eher skeptisch: Nach dem kurzen Boom stagniert der Markt, und ich erwarte nicht, dass regionale Lieferangebote künftig weiter an Bedeutung gewinnen.',
        evidenceQuote:
          'ich erwarte nicht, dass regionale Lieferangebote künftig weiter an Bedeutung gewinnen',
        explanationDe:
          'Falsch: Der Sprecher ist skeptisch und erwartet keinen weiteren Bedeutungszuwachs.',
        explanationAr:
          'خطأ: المتحدث متشكك ولا يتوقع أن تزداد أهمية خدمات التوصيل العضوي الإقليمية مستقبلاً.',
      },
    ],
  },

  // =========================================================================
  // 03 Lisa Eisenberg 1 (Key: 46 F, 47 R, 48 R, 49 R, 50 F, 51 R, 52 F, 53 R, 54 F, 55 F)
  // =========================================================================
  {
    topicNumber: 3,
    tocTitle: 'Lisa Eisenberg 1',
    subtitleAr: 'ليزا آيزنبرغ 1 · شاحنة طعام ومطبخ إقليمي',
    guestName: 'Lisa Eisenberg',
    moderatorLabel: 'Moderator',
    items: [
      {
        number: 46,
        statement: 'Lisa Eisenberg war aus beruflichen Gründen in den USA.',
        solution: false,
        question:
          'Frau Eisenberg, Sie waren länger in den Vereinigten Staaten. Hatte Ihr damaliger Arbeitgeber Sie dorthin geschickt?',
        answer:
          'Nein, das war eine rein private Auszeit: Ich habe einfach Urlaub gemacht und Freunde an der Westküste besucht.',
        evidenceQuote:
          'das war eine rein private Auszeit: Ich habe einfach Urlaub gemacht und Freunde an der Westküste besucht',
        explanationDe:
          'Falsch: Sie reiste privat in die USA, nicht aus beruflichen Gründen.',
        explanationAr:
          'خطأ: سافرت ليزا إلى الولايات المتحدة في إجازة خاصة وليس لأسباب مهنية.',
      },
      {
        number: 47,
        statement:
          'Während einer Reise entschied sich Lisa Eisenberg für einen beruflichen Neuanfang.',
        solution: true,
        question:
          'Und genau auf dieser Reise kam Ihnen die Idee für Ihren eigenen Foodtruck?',
        answer:
          'Ja, unterwegs zwischen all den kreativen Straßenküchen fasste ich den festen Entschluss, meinen Bürojob aufzugeben und beruflich ganz neu anzufangen.',
        evidenceQuote:
          'fasste ich den festen Entschluss, meinen Bürojob aufzugeben und beruflich ganz neu anzufangen',
        explanationDe:
          'Richtig: Während ihrer Reise beschloss sie den beruflichen Neuanfang.',
        explanationAr:
          'صحيح: خلال تلك الرحلة قررت البدء من جديد في مسار مهني مختلف.',
      },
      {
        number: 48,
        statement:
          'Lisa Eisenbergs Geschäftsidee stieß in ihrem Bekanntenkreis auf Skepsis.',
        solution: true,
        question:
          'Wie reagierten Freunde und Bekannte, als Sie von Ihren Plänen erzählten?',
        answer:
          'Fast alle in meinem Bekanntenkreis schüttelten skeptisch den Kopf und meinten, ein mobiler Imbiss sei viel zu riskant.',
        evidenceQuote:
          'Fast alle in meinem Bekanntenkreis schüttelten skeptisch den Kopf',
        explanationDe:
          'Richtig: Ihr Bekanntenkreis reagierte skeptisch auf die Geschäftsidee.',
        explanationAr:
          'صحيح: قوبلت فكرة مشروعها بالشك والتردد من قبل معارفها.',
      },
      {
        number: 49,
        statement:
          'Lisa Eisenberg hat sich auf regionale Speisen spezialisiert.',
        solution: true,
        question:
          'Servieren Sie heute amerikanische Burger oder etwas ganz anderes?',
        answer:
          'Ich habe mich bewusst auf frische regionale Speisen mit Zutaten von Bauern aus der Umgebung spezialisiert.',
        evidenceQuote:
          'habe mich bewusst auf frische regionale Speisen mit Zutaten von Bauern aus der Umgebung spezialisiert',
        explanationDe:
          'Richtig: Ihr Schwerpunkt liegt klar auf regionalen Gerichten.',
        explanationAr:
          'صحيح: تخصصت ليزا في إعداد الأطباق الإقليمية الطازجة بمكونات محلية.',
      },
      {
        number: 50,
        statement:
          'In der Mittagszeit erzielt Lisa Eisenberg den Großteil ihres Umsatzes.',
        solution: false,
        question:
          'Verdienen Sie das meiste Geld mittags vor großen Bürogebäuden?',
        answer:
          'Mittags laufen die Verkäufe zwar ordentlich, aber den weitaus größten Teil unseres Umsatzes machen wir am Wochenende auf Festivals und privaten Feiern.',
        evidenceQuote:
          'den weitaus größten Teil unseres Umsatzes machen wir am Wochenende auf Festivals und privaten Feiern',
        explanationDe:
          'Falsch: Der Großteil des Umsatzes entsteht am Wochenende bei Veranstaltungen, nicht in der Mittagszeit.',
        explanationAr:
          'خطأ: تحقق الجزء الأكبر من دخلها في عطلات نهاية الأسبوع والمهرجانات وليس في وقت الغداء.',
      },
      {
        number: 51,
        statement:
          'Lisa Eisenberg muss nicht mehr aktiv nach Kunden suchen.',
        solution: true,
        question:
          'Müssen Sie heute noch viel Werbung machen, um genug Aufträge zu bekommen?',
        answer:
          'Zum Glück überhaupt nicht mehr: Durch Mundpropaganda sind wir Monate im Voraus ausgebucht und müssen niemanden mehr aktiv akquirieren.',
        evidenceQuote:
          'sind wir Monate im Voraus ausgebucht und müssen niemanden mehr aktiv akquirieren',
        explanationDe:
          'Richtig: Dank Mundpropaganda braucht sie nicht mehr aktiv nach Kunden zu suchen.',
        explanationAr:
          'صحيح: لم تعد بحاجة للبحث عن زبائن بسبب السمعة الطيبة والحجوزات المسبقة.',
      },
      {
        number: 52,
        statement:
          'Lisa Eisenberg bietet für Firmen täglich auch abends Gerichte an.',
        solution: false,
        question:
          'Können Unternehmen Sie jeden Abend für ihre Spätschichten buchen?',
        answer:
          'Nein, regulären täglichen Abendbetrieb für Firmen bieten wir nicht an – abends fahren wir nur nach individueller Vereinbarung zu besonderen Events.',
        evidenceQuote:
          'regulären täglichen Abendbetrieb für Firmen bieten wir nicht an',
        explanationDe:
          'Falsch: Sie bietet keinen täglichen Abendservice für Firmen an.',
        explanationAr:
          'خطأ: لا تقدم وجبات مسائية يومية للشركات، بل تشارك في مناسبات خاصة فقط.',
      },
      {
        number: 53,
        statement:
          'Es war für Lisa Eisenberg leicht, ein geeignetes Fahrzeug zu finden.',
        solution: true,
        question:
          'War es kompliziert, den passenden Verkaufswagen aufzutreiben?',
        answer:
          'Das ging erstaunlich leicht: Schon nach einer Woche fand ich einen fertig umgebauten Transporter in einwandfreiem Zustand.',
        evidenceQuote:
          'Das ging erstaunlich leicht: Schon nach einer Woche fand ich einen fertig umgebauten Transporter',
        explanationDe:
          'Richtig: Sie fand sehr schnell und problemlos ein geeignetes Fahrzeug.',
        explanationAr:
          'صحيح: كان من السهل عليها إيجاد عربة مناسبة ومجهزة خلال أسبوع واحد.',
      },
      {
        number: 54,
        statement:
          'Lisa Eisenberg hat als Studentin nebenbei in der Gastronomie gearbeitet.',
        solution: false,
        question:
          'Hatten Sie schon während des Studiums Erfahrungen im Restaurant oder Café gesammelt?',
        answer:
          'Tatsächlich überhaupt nicht: Während meines Studiums habe ich ausschließlich in einer Bibliothek gejobbt und hatte null Gastronomieerfahrung.',
        evidenceQuote:
          'Während meines Studiums habe ich ausschließlich in einer Bibliothek gejobbt und hatte null Gastronomieerfahrung',
        explanationDe:
          'Falsch: Als Studentin arbeitete sie in einer Bibliothek, nicht in der Gastronomie.',
        explanationAr:
          'خطأ: لم تعمل في المطاعم أثناء الدراسة، بل عملت فقط في مكتبة.',
      },
      {
        number: 55,
        statement:
          'In den nächsten Monaten wird Lisa Eisenberg einen zweiten Wagen kaufen.',
        solution: false,
        question:
          'Planen Sie angesichts der Nachfrage bald schon den Kauf eines zweiten Foodtrucks?',
        answer:
          'Nein, vorerst bleibt es bewusst bei einem einzigen Wagen, weil ich die Qualität selbst in der Küche kontrollieren möchte.',
        evidenceQuote:
          'vorerst bleibt es bewusst bei einem einzigen Wagen',
        explanationDe:
          'Falsch: Sie möchte in nächster Zeit keinen zweiten Wagen anschaffen.',
        explanationAr:
          'خطأ: لا تنوي شراء عربة ثانية في الأشهر المقبلة حفاظاً على جودة العمل.',
      },
    ],
  },

  // =========================================================================
  // 04 Frau Eichhorn (Key: 46 F, 47 F, 48 F, 49 R, 50 R, 51 R, 52 R, 53 F, 54 F, 55 R)
  // =========================================================================
  {
    topicNumber: 4,
    tocTitle: 'Frau Eichhorn',
    subtitleAr: 'السيدة آيشهورن · متجر منتجات محلية وتأسيس مشروع',
    guestName: 'Frau Eichhorn',
    moderatorLabel: 'Moderator',
    items: [
      {
        number: 46,
        statement:
          'Der Vater des Gründers hatte früher einen Stand auf einem Markt.',
        solution: false,
        question:
          'Frau Eichhorn, stammt Ihre Liebe zum Handel eigentlich vom Vater des Gründers, der früher Marktbeschicker war?',
        answer:
          'Das ist ein Missverständnis: Mein Vater war zeitlebens Buchhalter in einer Bank und hatte nie einen Marktstand.',
        evidenceQuote:
          'Mein Vater war zeitlebens Buchhalter in einer Bank und hatte nie einen Marktstand',
        explanationDe:
          'Falsch: Der Vater war Buchhalter und hatte keinen Marktstand.',
        explanationAr:
          'خطأ: كان والدها محاسباً في بنك ولم يمتلك يوماً كشكاً في السوق.',
      },
      {
        number: 47,
        statement:
          'Die ersten Schritte in die Selbstständigkeit waren problemlos.',
        solution: false,
        question:
          'Lief die Eröffnung Ihres Geschäfts am Anfang reibungslos ab?',
        answer:
          'Leider gar nicht: Genehmigungen verzögerten sich, der Umbau wurde teurer als geplant und wir hatten anfangs enorme Anlaufschwierigkeiten.',
        evidenceQuote:
          'wir hatten anfangs enorme Anlaufschwierigkeiten',
        explanationDe:
          'Falsch: Der Start in die Selbstständigkeit war mit großen Schwierigkeiten verbunden.',
        explanationAr:
          'خطأ: لم تكن الخطوات الأولى سهلة بل واجهت صعوبات كبيرة في البداية.',
      },
      {
        number: 48,
        statement:
          'Zu Beginn war es schwierig, passende Lieferanten zu finden.',
        solution: false,
        question:
          'Mussten Sie lange suchen, um verlässliche Produzenten zu finden?',
        answer:
          'Im Gegenteil, passende Lieferanten fanden wir sofort, denn viele kleine Manufakturen suchten dringend nach einem Verkaufsort in der Innenstadt.',
        evidenceQuote:
          'passende Lieferanten fanden wir sofort',
        explanationDe:
          'Falsch: Passende Lieferanten ließen sich von Anfang an problemlos finden.',
        explanationAr:
          'خطأ: لم يكن العثور على موردين صعباً بل وجدتهم فوراً منذ البداية.',
      },
      {
        number: 49,
        statement:
          'Frau Eichhorn erzählt, wie sie die ersten Kunden gewonnen hat.',
        solution: true,
        question:
          'Wie haben Sie denn überhaupt die allerersten Kunden in Ihren Laden geholt?',
        answer:
          'Ich habe kleine Kostproben auf dem Gehweg verteilt, Flyer in Nachbarhäusern eingeworfen und jeden Besucher persönlich willkommen geheißen – so kamen die ersten Stammkunden.',
        evidenceQuote:
          'Ich habe kleine Kostproben auf dem Gehweg verteilt, Flyer in Nachbarhäusern eingeworfen und jeden Besucher persönlich willkommen geheißen',
        explanationDe:
          'Richtig: Frau Eichhorn schildert konkret, mit welchen Aktionen sie ihre ersten Kunden gewann.',
        explanationAr:
          'صحيح: تحكي السيدة آيشهورن بالتفصيل كيف جذبت أول الزبائن عبر عينات التذوق والمنشورات.',
      },
      {
        number: 50,
        statement:
          'Das Angebot des Geschäfts richtet sich ausschließlich an Kunden aus der eigenen Stadt.',
        solution: true,
        question:
          'Verschicken Sie Ihre Waren auch bundesweit an auswärtige Käufer?',
        answer:
          'Nein, wir verzichten bewusst auf Fernversand; unser Angebot richtet sich ausschließlich an Kundinnen und Kunden direkt hier aus unserer Stadt.',
        evidenceQuote:
          'unser Angebot richtet sich ausschließlich an Kundinnen und Kunden direkt hier aus unserer Stadt',
        explanationDe:
          'Richtig: Das Geschäft bedient ausschließlich die lokale Kundschaft in der eigenen Stadt.',
        explanationAr:
          'صحيح: يقتصر عرض المتجر حصرياً على زبائن المدينة نفسها دون شحن خارجي.',
      },
      {
        number: 51,
        statement:
          'Anfangs hatten einige Kunden Zweifel an der Qualität der Produkte.',
        solution: true,
        question:
          'Vertrauten die Käufer den unbekannten Marken sofort?',
        answer:
          'In den ersten Monaten waren einige Kunden durchaus misstrauisch und zweifelten an der Qualität der noch unbekannten Hofprodukte.',
        evidenceQuote:
          'waren einige Kunden durchaus misstrauisch und zweifelten an der Qualität',
        explanationDe:
          'Richtig: Anfangs gab es bei manchen Kunden Zweifel an der Produktqualität.',
        explanationAr:
          'صحيح: في البداية كان لدى بعض الزبائن شكوك حول جودة المنتجات.',
      },
      {
        number: 52,
        statement:
          'Frau Eichhorn spricht über die Zusammenarbeit mit Produzenten und Lieferanten.',
        solution: true,
        question:
          'Wie gestalten Sie den Alltag mit Ihren Erzeugern und Lieferanten?',
        answer:
          'Wir pflegen eine sehr enge Zusammenarbeit mit den Produzenten und Lieferanten: Wir sprechen Saisonpläne gemeinsam ab und vereinbaren faire Einkaufspreise.',
        evidenceQuote:
          'Wir pflegen eine sehr enge Zusammenarbeit mit den Produzenten und Lieferanten',
        explanationDe:
          'Richtig: Frau Eichhorn beschreibt die partnerschaftliche Zusammenarbeit mit Produzenten und Lieferanten.',
        explanationAr:
          'صحيح: تتحدث السيدة آيشهورن عن تعاونها الوثيق والمباشر مع المنتجين والموردين.',
      },
      {
        number: 53,
        statement:
          'Der Inhaber plant, in naher Zukunft eine weitere Filiale in der Stadt zu eröffnen.',
        solution: false,
        question:
          'Steht demnächst schon eine zweite Filiale in einem anderen Stadtteil an?',
        answer:
          'Nein, eine weitere Filiale ist auf absehbare Zeit überhaupt nicht geplant; wir konzentrieren unsere ganze Kraft auf dieses eine Geschäft.',
        evidenceQuote:
          'eine weitere Filiale ist auf absehbare Zeit überhaupt nicht geplant',
        explanationDe:
          'Falsch: Es ist keine Eröffnung einer weiteren Filiale geplant.',
        explanationAr:
          'خطأ: لا توجد أي خطط لفتح فرع جديد في المستقبل القريب.',
      },
      {
        number: 54,
        statement:
          'Ein Verkauf der Produkte in andere Länder ist grundsätzlich vorgesehen.',
        solution: false,
        question:
          'Könnten Sie sich vorstellen, die Spezialitäten später auch ins Ausland zu exportieren?',
        answer:
          'Ausgeschlossen: Ein Verkauf in andere Länder passt nicht zu unserem regionalen Konzept und ist grundsätzlich nicht vorgesehen.',
        evidenceQuote:
          'Ein Verkauf in andere Länder passt nicht zu unserem regionalen Konzept und ist grundsätzlich nicht vorgesehen',
        explanationDe:
          'Falsch: Ein Export in andere Länder ist ausdrücklich nicht vorgesehen.',
        explanationAr:
          'خطأ: تصدير المنتجات وبيعها في دول أخرى غير مطروح إطلاقاً.',
      },
      {
        number: 55,
        statement:
          'Persönliche Beratung im Geschäft bleibt auch in Zukunft sehr wichtig.',
        solution: true,
        question:
          'Wird die individuelle Beratung im Laden langfristig ihren hohen Stellenwert behalten?',
        answer:
          'Auf jeden Fall: Die persönliche Beratung im Gespräch mit jedem Kunden bleibt auch in Zukunft das Herzstück unseres Geschäfts.',
        evidenceQuote:
          'Die persönliche Beratung im Gespräch mit jedem Kunden bleibt auch in Zukunft das Herzstück unseres Geschäfts',
        explanationDe:
          'Richtig: Persönliche Beratung bleibt auch künftig ein zentraler Bestandteil.',
        explanationAr:
          'صحيح: تبقى الاستشارة الشخصية داخل المتجر عنصراً أساسياً في المستقبل أيضاً.',
      },
    ],
  },

  // =========================================================================
  // 05 Herr Böhm (Key: 46 F, 47 F, 48 F, 49 F, 50 R, 51 R, 52 R, 53 R, 54 R, 55 R)
  // =========================================================================
  {
    topicNumber: 5,
    tocTitle: 'Herr Böhm',
    subtitleAr: 'السيد بوم · هندسة البناء والآلات الحديثة والسلامة',
    guestName: 'Herr Böhm',
    moderatorLabel: 'Moderatorin',
    items: [
      {
        number: 46,
        statement:
          'Amerikanische Politiker haben die Entscheidung für das Projekt getroffen.',
        solution: false,
        question:
          'Herr Böhm, stimmt es, dass amerikanische Politiker den Startschuss für Ihr Großprojekt gegeben haben?',
        answer:
          'Nein, die Entscheidung wurde ausschließlich von einem europäischen Konsortium aus Ingenieurverbänden und kommunalen Behörden getroffen – amerikanische Politiker waren daran nicht beteiligt.',
        evidenceQuote:
          'amerikanische Politiker waren daran nicht beteiligt',
        explanationDe:
          'Falsch: Europäische Verbände und Behörden entschieden über das Projekt, nicht amerikanische Politiker.',
        explanationAr:
          'خطأ: لم يتخذ السياسيون الأمريكيون القرار بل تحالف أوروبي من الهيئات والمهندسين.',
      },
      {
        number: 47,
        statement:
          'Herr Böhm wollte schon als Kind Bauingenieur werden.',
        solution: false,
        question:
          'Stand Ihr Berufswunsch Bauingenieur eigentlich schon im Kindesalter fest?',
        answer:
          'Keineswegs: Als Kind wollte ich unbedingt Musiker werden, und erst nach dem Abitur entdeckte ich meine Leidenschaft für das Bauingenieurwesen.',
        evidenceQuote:
          'Als Kind wollte ich unbedingt Musiker werden, und erst nach dem Abitur entdeckte ich meine Leidenschaft für das Bauingenieurwesen',
        explanationDe:
          'Falsch: Als Kind wollte er Musiker werden, nicht Bauingenieur.',
        explanationAr:
          'خطأ: أراد في طفولته أن يصبح موسيقياً ولم يختر الهندسة إلا بعد الثانوية.',
      },
      {
        number: 48,
        statement: 'Das älteste Bauwerk ist 80.000 Jahre alt.',
        solution: false,
        question:
          'Man liest gelegentlich, das älteste historische Bauwerk in Ihrem Vergleich sei 80.000 Jahre alt?',
        answer:
          'Da werden Zahlen verwechselt: Die ältesten bekannten Steinbauwerke der Menschheit sind rund 10.000 bis 12.000 Jahre alt, niemals 80.000 Jahre.',
        evidenceQuote:
          'Die ältesten bekannten Steinbauwerke der Menschheit sind rund 10.000 bis 12.000 Jahre alt, niemals 80.000 Jahre',
        explanationDe:
          'Falsch: Herr Böhm korrigiert das Alter auf etwa 10.000 bis 12.000 Jahre.',
        explanationAr:
          'خطأ: يصحح السيد بوم المعلومة مؤكداً أن أقدم المباني عمرها نحو 10 إلى 12 ألف عام وليس 80 ألف عام.',
      },
      {
        number: 49,
        statement: 'Herr Böhm arbeitet häufig an ähnlichen Projekten.',
        solution: false,
        question:
          'Gehören solche Sonderprojekte zu Ihrer wöchentlichen Routine?',
        answer:
          'Nein, dieses Vorhaben ist absolut einmalig; normalerweise betreue ich ganz andere, kleinere Infrastrukturprojekte.',
        evidenceQuote:
          'dieses Vorhaben ist absolut einmalig; normalerweise betreue ich ganz andere, kleinere Infrastrukturprojekte',
        explanationDe:
          'Falsch: Das Projekt ist eine Ausnahme und keine regelmäßige Arbeit für ihn.',
        explanationAr:
          'خطأ: هذا المشروع فريد من نوعه ولا يعمل السيد بوم عادةً على مشاريع مشابهة.',
      },
      {
        number: 50,
        statement:
          'Moderne Maschinen erhöhen die Sicherheit auf Baustellen.',
        solution: true,
        question:
          'Welchen Einfluss hat die neue Generation von Baumaschinen auf den Arbeitsschutz?',
        answer:
          'Durch ferngesteuerte und sensorgestützte moderne Maschinen wird die Sicherheit auf unseren Baustellen ganz erheblich erhöht.',
        evidenceQuote:
          'wird die Sicherheit auf unseren Baustellen ganz erheblich erhöht',
        explanationDe:
          'Richtig: Moderne Maschinen verbessern die Baustellensicherheit deutlich.',
        explanationAr:
          'صحيح: تساهم الآلات الحديثة المزودة بالحساسات في رفع مستوى السلامة في مواقع البناء.',
      },
      {
        number: 51,
        statement:
          'Früher mussten Bauarbeiter viele gefährliche Aufgaben selbst übernehmen.',
        solution: true,
        question:
          'Wie sah der Arbeitsalltag vor einigen Jahrzehnten im Vergleich zu heute aus?',
        answer:
          'Früher gab es kaum technische Hilfen, sodass Bauarbeiter viele hochgefährliche Arbeiten in großen Höhen oder engen Schächten direkt selbst ausführen mussten.',
        evidenceQuote:
          'sodass Bauarbeiter viele hochgefährliche Arbeiten in großen Höhen oder engen Schächten direkt selbst ausführen mussten',
        explanationDe:
          'Richtig: Früher übernahmen Bauarbeiter viele gefährliche Tätigkeiten manuell.',
        explanationAr:
          'صحيح: كان عمال البناء سابقاً مضطرين لتنفيذ الكثير من المهام الخطرة بأنفسهم.',
      },
      {
        number: 52,
        statement:
          'Herr Böhm arbeitete früher im Bereich Maschinenentwicklung.',
        solution: true,
        question:
          'Woher kennen Sie die Technik in den Maschinen eigentlich bis ins letzte Detail?',
        answer:
          'Bevor ich auf die Baustelle wechselte, habe ich zehn Jahre lang in der Maschinenentwicklung gearbeitet und selbst Sicherheitssysteme konstruiert.',
        evidenceQuote:
          'habe ich zehn Jahre lang in der Maschinenentwicklung gearbeitet',
        explanationDe:
          'Richtig: Herr Böhm war früher zehn Jahre in der Maschinenentwicklung tätig.',
        explanationAr:
          'صحيح: عمل السيد بوم سابقاً لمدة عشر سنوات في مجال تطوير الآلات.',
      },
      {
        number: 53,
        statement:
          'Am Anfang gab es finanzielle Probleme bei dem Projekt.',
        solution: true,
        question:
          'War die Finanzierung von der ersten Stunde an gesichert?',
        answer:
          'Am Anfang standen wir tatsächlich vor großen finanziellen Engpässen, weil die Materialpreise plötzlich stark gestiegen waren.',
        evidenceQuote:
          'Am Anfang standen wir tatsächlich vor großen finanziellen Engpässen',
        explanationDe:
          'Richtig: Zu Projektbeginn gab es erhebliche Finanzierungsprobleme.',
        explanationAr:
          'صحيح: واجه المشروع في بدايته مشكلات وصعوبات مالية حقيقية.',
      },
      {
        number: 54,
        statement:
          'Automatische Kontrollsysteme helfen dabei, Gefahren früher zu erkennen.',
        solution: true,
        question:
          'Welche Rolle spielen heute digitale Sensoren bei der Überwachung?',
        answer:
          'Automatische Kontrollsysteme messen permanent Druck und Erschütterungen und helfen uns enorm dabei, mögliche Gefahren viel früher zu erkennen.',
        evidenceQuote:
          'Automatische Kontrollsysteme messen permanent Druck und Erschütterungen und helfen uns enorm dabei, mögliche Gefahren viel früher zu erkennen',
        explanationDe:
          'Richtig: Automatische Systeme erkennen Risiken frühzeitig.',
        explanationAr:
          'صحيح: تساعد أنظمة المراقبة الآلية على اكتشاف المخاطر في وقت مبكر.',
      },
      {
        number: 55,
        statement:
          'Das Projekt wird heute durch europäische Fördermittel unterstützt.',
        solution: true,
        question:
          'Wie konnte die Finanzierung letztlich langfristig stabilisiert werden?',
        answer:
          'Inzwischen läuft alles stabil, denn das Projekt wird heute gezielt durch europäische Fördermittel unterstützt.',
        evidenceQuote:
          'das Projekt wird heute gezielt durch europäische Fördermittel unterstützt',
        explanationDe:
          'Richtig: Heute erhält das Projekt Unterstützung aus europäischen Förderprogrammen.',
        explanationAr:
          'صحيح: يحظى المشروع اليوم بدعم من برامج التمويل الأوروبية.',
      },
    ],
  },

  // =========================================================================
  // 06 Herr Gasser und Frau Janke (Key: 46 F, 47 F, 48 R, 49 R, 50 F, 51 F, 52 F, 53 R, 54 R, 55 R)
  // =========================================================================
  {
    topicNumber: 6,
    tocTitle: 'Herr Gasser und Frau Janke',
    subtitleAr: 'السيد غاسر والسيدة يانكه · التطوع في المراعي الجبلية',
    guestName: 'Josef Gasser & Eva Janke',
    moderatorLabel: 'Moderatorin',
    items: [
      {
        number: 46,
        statement:
          'Herr Gasser und Frau Janke haben zusammen Urlaub im Gebirge gemacht.',
        solution: false,
        question:
          'Herr Gasser, Frau Janke, haben Sie beide gemeinsam einen gemütlichen Wanderurlaub in den Bergen verbracht?',
        answer:
          'Josef Gasser: Nein, wir haben keinen gemeinsamen Urlaub gemacht – ich leite die Vermittlung für Bergbauernhilfe und Frau Janke hat über uns als freiwillige Helferin auf einer Alm gearbeitet.',
        evidenceQuote:
          'wir haben keinen gemeinsamen Urlaub gemacht – ich leite die Vermittlung für Bergbauernhilfe',
        explanationDe:
          'Falsch: Sie machten keinen gemeinsamen Urlaub, sondern kennen sich über die Bergbauernhilfe.',
        explanationAr:
          'خطأ: لم يقضيا عطلة معاً، بل يدير السيد غاسر تنسيق المساعدة الجبلية وتطوعت السيدة يانكه عبره.',
      },
      {
        number: 47,
        statement: 'Josef Gasser ist ein gebürtiger Tiroler.',
        solution: false,
        question:
          'Herr Gasser, Sie kennen Tirol wie Ihre Westentasche – sind Sie dort auch geboren?',
        answer:
          'Josef Gasser: Das denken viele, aber ich stamme ursprünglich aus Südtirol in Italien und bin erst als junger Erwachsener nach Nordtirol gezogen.',
        evidenceQuote:
          'ich stamme ursprünglich aus Südtirol in Italien und bin erst als junger Erwachsener nach Nordtirol gezogen',
        explanationDe:
          'Falsch: Josef Gasser ist kein gebürtiger (Nord-)Tiroler, sondern stammt aus Südtirol.',
        explanationAr:
          'خطأ: ليس السيد غاسر من مواليد تيرول النمساوية بل ينحدر أصلاً من جنوب تيرول.',
      },
      {
        number: 48,
        statement:
          'Die Bergbauern können kaum vom Verkauf ihrer Produkte leben.',
        solution: true,
        question:
          'Warum sind viele Bergbauernhöfe überhaupt auf ehrenamtliche Unterstützung angewiesen?',
        answer:
          'Josef Gasser: Die Erträge in extremen Höhenlagen sind niedrig, sodass die meisten Bergbauern allein vom Verkauf ihrer Milch und Käseprodukte kaum leben können.',
        evidenceQuote:
          'sodass die meisten Bergbauern allein vom Verkauf ihrer Milch und Käseprodukte kaum leben können',
        explanationDe:
          'Richtig: Vom Produktverkauf allein können Bergbauern ihren Lebensunterhalt kaum sichern.',
        explanationAr:
          'صحيح: لا يستطيع مزارعو الجبال بالكاد تأمين معيشتهم من بيع منتجاتهم فقط.',
      },
      {
        number: 49,
        statement:
          'Auch heute werden die steilen Hänge noch manuell bearbeitet.',
        solution: true,
        question:
          'Erledigen moderne Traktoren nicht längst das Mähen auf den Bergwiesen?',
        answer:
          'Josef Gasser: Auf den extrem steilen Hängen können gar keine Maschinen fahren; dort wird auch heute noch mit Sense und Rechen in reiner Handarbeit gearbeitet.',
        evidenceQuote:
          'dort wird auch heute noch mit Sense und Rechen in reiner Handarbeit gearbeitet',
        explanationDe:
          'Richtig: Steile Berghänge müssen weiterhin manuell bearbeitet werden.',
        explanationAr:
          'صحيح: ما زالت المنحدرات الجبلية الشديدة تُحصد وتُعالج يدوياً حتى اليوم.',
      },
      {
        number: 50,
        statement:
          'Josef Gasser findet, dass man die Berglandschaft sich selbst überlassen sollte.',
        solution: false,
        question:
          'Wäre es für die Natur nicht besser, die Almen einfach verwildern zu lassen?',
        answer:
          'Josef Gasser: Auf keinen Fall! Ohne regelmäßige Pflege würden die Wiesen verbuschen, die Artenvielfalt ginge verloren und Lawinen hätten leichteres Spiel.',
        evidenceQuote:
          'Ohne regelmäßige Pflege würden die Wiesen verbuschen, die Artenvielfalt ginge verloren',
        explanationDe:
          'Falsch: Herr Gasser betont, dass die Kulturlandschaft gepflegt werden muss.',
        explanationAr:
          'خطأ: يرفض السيد غاسر ترك المراعي دون عناية لأن ذلك يضر بالتنوع البيئي ويزيد مخاطر الانهيارات.',
      },
      {
        number: 51,
        statement:
          'Eva Janke begeistert sich immer noch für Flugreisen.',
        solution: false,
        question:
          'Frau Janke, fliegen Sie neben Ihren Bergwochen weiterhin gern in ferne Urlaubsziele?',
        answer:
          'Eva Janke: Früher bin ich ständig geflogen, aber heute reizen mich Flugreisen überhaupt nicht mehr; ich reise lieber mit der Bahn in die Berge.',
        evidenceQuote:
          'heute reizen mich Flugreisen überhaupt nicht mehr',
        explanationDe:
          'Falsch: Eva Janke hat kein Interesse mehr an Flugreisen.',
        explanationAr:
          'خطأ: لم تعد السيدة يانكه متحمسة لرحلات الطيران وتفضل السفر بالقطار إلى الجبال.',
      },
      {
        number: 52,
        statement:
          'Ihren ersten Einsatz auf der Alm hat sie allein organisiert.',
        solution: false,
        question:
          'Haben Sie Ihren allerersten Alm-Einsatz auf eigene Faust direkt mit einem Bauern vereinbart?',
        answer:
          'Eva Janke: Nein, ich habe das über die offizielle Vermittlungsstelle von Herrn Gasser organisiert, die für mich den passenden Hof ausgesucht hat.',
        evidenceQuote:
          'ich habe das über die offizielle Vermittlungsstelle von Herrn Gasser organisiert',
        explanationDe:
          'Falsch: Sie organisierte ihren ersten Einsatz nicht allein, sondern über die Vermittlungsstelle.',
        explanationAr:
          'خطأ: لم تنظم تجربتها الأولى بمفردها بل عبر مكتب التنسيق التابع للسيد غاسر.',
      },
      {
        number: 53,
        statement:
          'Für Frau Janke ist der Erholungswert trotz der Anstrengung sehr hoch.',
        solution: true,
        question:
          'Ist man nach einer Woche schwerer Arbeit auf der Alm nicht völlig erschöpft?',
        answer:
          'Eva Janke: Die Muskeln spürt man abends natürlich, aber der Kopf wird komplett frei – trotz der körperlichen Anstrengung ist der Erholungswert für mich enorm hoch.',
        evidenceQuote:
          'trotz der körperlichen Anstrengung ist der Erholungswert für mich enorm hoch',
        explanationDe:
          'Richtig: Trotz harter Arbeit empfindet Frau Janke den Erholungswert als sehr hoch.',
        explanationAr:
          'صحيح: رغم المجهود البدني الكبير، تشعر السيدة يانكه بقيمة استرخاء عالية جداً.',
      },
      {
        number: 54,
        statement:
          'Almhelferinnen und -helfer können vielfältige Aufgaben übernehmen.',
        solution: true,
        question:
          'Welche Tätigkeiten warten denn auf freiwillige Helferinnen und Helfer?',
        answer:
          'Josef Gasser: Das Spektrum ist riesig: Vom Heumachen über Zaunreparaturen bis hin zur Mithilfe im Haushalt oder bei der Kinderbetreuung gibt es sehr vielfältige Aufgaben.',
        evidenceQuote:
          'Vom Heumachen über Zaunreparaturen bis hin zur Mithilfe im Haushalt oder bei der Kinderbetreuung gibt es sehr vielfältige Aufgaben',
        explanationDe:
          'Richtig: Freiwillige können ganz unterschiedliche Aufgaben auf dem Hof übernehmen.',
        explanationAr:
          'صحيح: يمكن للمتطوعين القيام بمهام متنوعة تشمل الحصاد وإصلاح الأسوار والمساعدة المنزلية.',
      },
      {
        number: 55,
        statement:
          'Über die Dauer des Aufenthalts kann man frei entscheiden.',
        solution: true,
        question:
          'Gibt es eine feste Mindestzeit von mehreren Wochen, die man bleiben muss?',
        answer:
          'Josef Gasser: Nein, ob jemand nur wenige Tage, eine Woche oder einen ganzen Monat mithelfen möchte – über die Dauer des Aufenthalts entscheidet jeder frei.',
        evidenceQuote:
          'über die Dauer des Aufenthalts entscheidet jeder frei',
        explanationDe:
          'Richtig: Die Aufenthaltsdauer kann frei gewählt werden.',
        explanationAr:
          'صحيح: يمكن للمتطوع اختيار مدة الإقامة بحرية تامة.',
      },
    ],
  },

  // =========================================================================
  // 07 Influencerin Maria (Key: 46 R, 47 R, 48 R, 49 F, 50 F, 51 F, 52 R, 53 R, 54 F, 55 F)
  // =========================================================================
  {
    topicNumber: 7,
    tocTitle: 'Influencerin Maria',
    subtitleAr: 'المؤثرة ماريا · وسائل التواصل الاجتماعي والذكاء الاصطناعي',
    guestName: 'Maria',
    moderatorLabel: 'Moderator',
    items: [
      {
        number: 46,
        statement:
          'Maria war am Anfang überrascht, wie schnell ihre Beiträge im Internet Aufmerksamkeit bekamen.',
        solution: true,
        question:
          'Maria, hattest du damals damit gerechnet, dass deine ersten Videos sofort so viele Menschen erreichen?',
        answer:
          'Überhaupt nicht! Ich war am Anfang total überrascht, wie rasend schnell meine Beiträge tausende Aufrufe und Kommentare bekamen.',
        evidenceQuote:
          'Ich war am Anfang total überrascht, wie rasend schnell meine Beiträge tausende Aufrufe und Kommentare bekamen',
        explanationDe:
          'Richtig: Maria war von der schnellen Aufmerksamkeit zu Beginn sehr überrascht.',
        explanationAr:
          'صحيح: فوجئت ماريا في البداية بسرعة انتشار منشوراتها وجذبها للاهتمام.',
      },
      {
        number: 47,
        statement:
          'Ihre Familie stand ihrer Tätigkeit als Influencerin von Beginn an ohne Zweifel positiv gegenüber.',
        solution: true,
        question:
          'Wie haben deine Eltern reagiert, als dein Kanal plötzlich groß wurde?',
        answer:
          'Ich hatte riesiges Glück: Meine ganze Familie stand von der ersten Sekunde an ohne jegliche Zweifel hinter mir und hat mich begeistert unterstützt.',
        evidenceQuote:
          'Meine ganze Familie stand von der ersten Sekunde an ohne jegliche Zweifel hinter mir',
        explanationDe:
          'Richtig: Ihre Familie unterstützte sie von Anfang an vorbehaltlos.',
        explanationAr:
          'صحيح: وقفت عائلتها إلى جانبها بإيجابية ودون أي شك منذ اللحظة الأولى.',
      },
      {
        number: 48,
        statement:
          'Maria prüft Werbeangebote genau, bevor sie eine Zusammenarbeit annimmt.',
        solution: true,
        question:
          'Nimmst du jede Anfrage an, die in deinem Postfach landet?',
        answer:
          'Nein, ich prüfe jedes einzelne Werbeangebot sehr gründlich – Inhaltsstoffe, Unternehmen und Vertragskonditionen –, bevor ich überhaupt zusage.',
        evidenceQuote:
          'ich prüfe jedes einzelne Werbeangebot sehr gründlich',
        explanationDe:
          'Richtig: Maria kontrolliert Werbeangebote genau vor einer Zusage.',
        explanationAr:
          'صحيح: تفحص ماريا عروض الإعلان بدقة قبل قبول أي تعاون.',
      },
      {
        number: 49,
        statement:
          'Für Maria ist es wichtiger, authentisch zu bleiben, als möglichst viele Produkte zu präsentieren.',
        solution: false,
        question:
          'Verzichtest du für mehr Authentizität bewusst darauf, viele Produkte vorzustellen?',
        answer:
          'Ganz ehrlich: Als Unternehmerin zählt für mich die Produktvielfalt – möglichst viele Neuheiten zu präsentieren steht bei mir klar vor dem Wunsch, immer hundertprozentig privat-authentisch zu wirken.',
        evidenceQuote:
          'möglichst viele Neuheiten zu präsentieren steht bei mir klar vor dem Wunsch, immer hundertprozentig privat-authentisch zu wirken',
        explanationDe:
          'Falsch: Maria priorisiert eine große Bandbreite an Produktvorstellungen höher als reine Authentizität.',
        explanationAr:
          'خطأ: توضح ماريا أنها تفضل عرض أكبر عدد من المنتجات الجديدة على مجرد التركيز على العفوية.',
      },
      {
        number: 50,
        statement:
          'Negative Kommentare belasten Maria nie, weil sie diese grundsätzlich nicht liest.',
        solution: false,
        question:
          'Blendest du kritische oder gemeine Kommentare einfach komplett aus?',
        answer:
          'Schön wär’s! Ich lese fast alle Kommentare selbst, und manche verletzenden Nachrichten gehen mir tatsächlich ziemlich nah.',
        evidenceQuote:
          'Ich lese fast alle Kommentare selbst, und manche verletzenden Nachrichten gehen mir tatsächlich ziemlich nah',
        explanationDe:
          'Falsch: Sie liest die Kommentare durchaus und fühlt sich von negativen Reaktionen belastet.',
        explanationAr:
          'خطأ: تقرأ ماريا معظم التعليقات بنفسها وتتأثر أحياناً بالتعليقات السلبية.',
      },
      {
        number: 51,
        statement:
          'Maria sieht soziale Medien nicht nur als Unterhaltung, sondern auch als berufliche Möglichkeit.',
        solution: false,
        question:
          'Betrachtest du deinen Kanal langfristig als vollwertigen Beruf?',
        answer:
          'Für mich bleiben soziale Medien in erster Linie reine Freizeit-Unterhaltung; eine ernsthafte dauerhafte Berufsperspektive sehe ich darin ehrlich gesagt nicht.',
        evidenceQuote:
          'Für mich bleiben soziale Medien in erster Linie reine Freizeit-Unterhaltung; eine ernsthafte dauerhafte Berufsperspektive sehe ich darin ehrlich gesagt nicht',
        explanationDe:
          'Falsch: Maria betrachtet soziale Medien vor allem als Unterhaltung und nicht als echte berufliche Perspektive.',
        explanationAr:
          'خطأ: ترى ماريا وسائل التواصل للترفيه بالدرجة الأولى ولا تعتبرها مساراً مهنياً دائماً.',
      },
      {
        number: 52,
        statement:
          'Große Treffen mit Followern empfindet Maria immer als völlig entspannt.',
        solution: true,
        question:
          'Bist du vor riesigen Fantreffen mit hunderten Followern noch nervös?',
        answer:
          'Überhaupt nicht: Selbst bei großen Treffen mit vielen Followern fühle ich mich jedes Mal rundum wohl und völlig entspannt.',
        evidenceQuote:
          'Selbst bei großen Treffen mit vielen Followern fühle ich mich jedes Mal rundum wohl und völlig entspannt',
        explanationDe:
          'Richtig: Große Treffen mit Followern sind für Maria stets vollkommen entspannt.',
        explanationAr:
          'صحيح: تشعر ماريا دائماً بالراحة والاسترخاء التام خلال اللقاءات الكبيرة مع متابعيها.',
      },
      {
        number: 53,
        statement:
          'Künstliche Intelligenz nutzt Maria bereits gezielt, um ihre Arbeit effizienter zu organisieren.',
        solution: true,
        question:
          'Hilft dir künstliche Intelligenz schon bei deiner täglichen Planung?',
        answer:
          'Ja, ich setze KI-Tools bereits ganz gezielt für Redaktionspläne, Schnittnotizen und Untertitel ein, um meinen Arbeitsalltag effizienter zu organisieren.',
        evidenceQuote:
          'ich setze KI-Tools bereits ganz gezielt für Redaktionspläne, Schnittnotizen und Untertitel ein, um meinen Arbeitsalltag effizienter zu organisieren',
        explanationDe:
          'Richtig: Sie nutzt KI gezielt zur besseren Organisation ihrer Arbeit.',
        explanationAr:
          'صحيح: تستخدم ماريا أدوات الذكاء الاصطناعي بالفعل لتنظيم عملها بكفاءة أعلى.',
      },
      {
        number: 54,
        statement:
          'Maria möchte jungen Menschen zeigen, dass Erfolg im Internet auch mit Verantwortung verbunden ist.',
        solution: false,
        question:
          'Möchtest du Jugendlichen in deinen Videos bewusst pädagogische Lektionen über Verantwortung vermitteln?',
        answer:
          'Nein, ich will niemandem den Zeigefinger zeigen oder Verantwortung predigen – mein Kanal soll einfach leichte Unterhaltung ohne erhobenen moralischen Anspruch bleiben.',
        evidenceQuote:
          'ich will niemandem den Zeigefinger zeigen oder Verantwortung predigen',
        explanationDe:
          'Falsch: Maria möchte keine belehrende Vorbildrolle zum Thema Verantwortung einnehmen.',
        explanationAr:
          'خطأ: لا ترغب ماريا في تقديم دروس عن المسؤولية بل تريد إبقاء محتواها ترفيهياً خفيفاً.',
      },
      {
        number: 55,
        statement:
          'In Zukunft plant Maria, ihre Tätigkeit in den sozialen Medien vollständig aufzugeben.',
        solution: false,
        question:
          'Willst du dich in den nächsten Jahren komplett aus den sozialen Netzwerken zurückziehen?',
        answer:
          'Nein, ganz aufhören möchte ich auf keinen Fall; ich plane höchstens, irgendwann etwas seltener zu posten.',
        evidenceQuote:
          'ganz aufhören möchte ich auf keinen Fall',
        explanationDe:
          'Falsch: Sie plant keinen vollständigen Ausstieg aus den sozialen Medien.',
        explanationAr:
          'خطأ: لا تخطط للتوقف الكامل عن نشاطها في وسائل التواصل الاجتماعي.',
      },
    ],
  },

  // =========================================================================
  // 08 Dorothea (Key: 46 R, 47 F, 48 F, 49 R, 50 F, 51 F, 52 R, 53 R, 54 F, 55 R)
  // =========================================================================
  {
    topicNumber: 8,
    tocTitle: 'Dorothea',
    subtitleAr: 'دوروثيا آيشهورن · خدمة توصيل المنتجات الإقليمية',
    guestName: 'Dorothea Eichhorn',
    moderatorLabel: 'Moderator',
    items: [
      {
        number: 46,
        statement:
          'Dorothea Eichhorn hat sich mit einem Lieferdienst für regionale Produkte selbstständig gemacht.',
        solution: true,
        question:
          'Frau Eichhorn, womit genau haben Sie den Schritt in die Selbstständigkeit gewagt?',
        answer:
          'Ich habe einen eigenen Lieferdienst aufgebaut, der frische regionale Lebensmittel direkt von kleinen Erzeugern an Privathaushalte ausliefert.',
        evidenceQuote:
          'Ich habe einen eigenen Lieferdienst aufgebaut, der frische regionale Lebensmittel direkt von kleinen Erzeugern an Privathaushalte ausliefert',
        explanationDe:
          'Richtig: Dorothea Eichhorn gründete einen Lieferdienst für regionale Produkte.',
        explanationAr:
          'صحيح: أسست دوروثيا آيشهورن خدمة توصيل خاصة للمنتجات الإقليمية الطازجة.',
      },
      {
        number: 47,
        statement:
          'Es war für Dorothea Eichhorn nicht schwierig, Kunden zu finden.',
        solution: false,
        question:
          'Liefen Ihnen die Käufer nach dem Start gleich die Tür ein?',
        answer:
          'Ganz im Gegenteil: Es hat Monate gedauert und war ausgesprochen mühsam, die ersten verlässlichen Kunden von unserem Konzept zu überzeugen.',
        evidenceQuote:
          'war ausgesprochen mühsam, die ersten verlässlichen Kunden von unserem Konzept zu überzeugen',
        explanationDe:
          'Falsch: Die Kundengewinnung war anfangs sehr schwierig.',
        explanationAr:
          'خطأ: كان من الصعب جداً في البداية إقناع الزبائن الأوائل وجذبهم.',
      },
      {
        number: 48,
        statement:
          'Dorothea Eichhorns Vater hat einen eigenen Stand auf dem Wochenmarkt.',
        solution: false,
        question:
          'Steht Ihr Vater selbst jede Woche mit einem Stand auf dem Wochenmarkt?',
        answer:
          'Nein, mein Vater kauft zwar leidenschaftlich gern auf dem Wochenmarkt ein, aber er ist pensionierter Lehrer und hatte nie einen eigenen Stand.',
        evidenceQuote:
          'er ist pensionierter Lehrer und hatte nie einen eigenen Stand',
        explanationDe:
          'Falsch: Ihr Vater ist Lehrer im Ruhestand und hat keinen Marktstand.',
        explanationAr:
          'خطأ: والدها معلم متقاعد ولا يملك كشكاً في السوق الأسبوعي.',
      },
      {
        number: 49,
        statement:
          'Dorothea Eichhorns Kunden achten mehr auf die Qualität als auf den Preis der Produkte.',
        solution: true,
        question:
          'Schrecken die etwas höheren Preise regionaler Höfe Ihre Käufer nicht ab?',
        answer:
          'Bei unseren Stammkunden ist ganz klar zu merken: Ihnen sind Geschmack, Herkunft und Qualität deutlich wichtiger als der niedrigste Preis.',
        evidenceQuote:
          'Ihnen sind Geschmack, Herkunft und Qualität deutlich wichtiger als der niedrigste Preis',
        explanationDe:
          'Richtig: Ihren Kunden ist Qualität wichtiger als ein möglichst geringer Preis.',
        explanationAr:
          'صحيح: يهتم زبائنها بجودة المنتجات ومصدرها أكثر من السعر.',
      },
      {
        number: 50,
        statement: 'Die Ware wird samstags auch am Abend geliefert.',
        solution: false,
        question:
          'Fahren Ihre Lieferwagen auch am Samstagabend noch durch die Stadt?',
        answer:
          'Nein, am Samstag liefern wir ausschließlich vormittags bis 13 Uhr aus; am Nachmittag und Abend haben unsere Fahrer frei.',
        evidenceQuote:
          'am Samstag liefern wir ausschließlich vormittags bis 13 Uhr aus',
        explanationDe:
          'Falsch: Samstags erfolgen Lieferungen nur vormittags, nicht abends.',
        explanationAr:
          'خطأ: يتم التوصيل يوم السبت صباحاً فقط حتى الساعة الواحدة ظهراً وليس في المساء.',
      },
      {
        number: 51,
        statement:
          'Bei der Auslieferung werden teilweise Mehrwegverpackungen benutzt.',
        solution: false,
        question:
          'Verwenden Sie bei den Kisten eine Mischung aus Einweg- und Mehrwegverpackungen?',
        answer:
          'Nein, wir arbeiten konsequent ohne Ausnahmen: Sämtliche Waren werden zu hundert Prozent in recycelbaren Papiertüten geliefert, ein Mehrwegsystem nutzen wir bisher gar nicht.',
        evidenceQuote:
          'ein Mehrwegsystem nutzen wir bisher gar nicht',
        explanationDe:
          'Falsch: Es werden bislang überhaupt keine Mehrwegverpackungen eingesetzt.',
        explanationAr:
          'خطأ: لا تستخدم خدمة التوصيل أي عبوات قابلة لإعادة الاستخدام حتى الآن.',
      },
      {
        number: 52,
        statement:
          'Dorothea Eichhorn arbeitet nicht mit Großbetrieben zusammen.',
        solution: true,
        question:
          'Beliefern auch große Agrarkonzerne Ihr Lager?',
        answer:
          'Das schließen wir kategorisch aus: Wir kooperieren ausschließlich mit kleinen Familienhöfen und niemals mit industriellen Großbetrieben.',
        evidenceQuote:
          'Wir kooperieren ausschließlich mit kleinen Familienhöfen und niemals mit industriellen Großbetrieben',
        explanationDe:
          'Richtig: Sie arbeitet nicht mit Großbetrieben zusammen.',
        explanationAr:
          'صحيح: تتعامل حصرياً مع المزارع العائلية الصغيرة ولا تتعاون مع الشركات الكبرى.',
      },
      {
        number: 53,
        statement:
          'Die regionalen Produzenten konnten zahlreiche neue Kunden gewinnen.',
        solution: true,
        question:
          'Profitieren auch die Höfe selbst spürbar von Ihrem Lieferdienst?',
        answer:
          'Ja, absolut! Viele unserer regionalen Produzenten konnten über unsere Plattform zahlreiche neue Haushalte als Kunden gewinnen.',
        evidenceQuote:
          'Viele unserer regionalen Produzenten konnten über unsere Plattform zahlreiche neue Haushalte als Kunden gewinnen',
        explanationDe:
          'Richtig: Die regionalen Erzeuger gewannen viele neue Kunden hinzu.',
        explanationAr:
          'صحيح: تمكن المنتجون الإقليميون من كسب عدد كبير من الزبائن الجدد.',
      },
      {
        number: 54,
        statement:
          'Mit ihrem Konzept konnte Dorothea Eichhorn sofort Betriebe für die Zusammenarbeit gewinnen.',
        solution: false,
        question:
          'Waren die Landwirte von Ihrem Konzept auf Anhieb begeistert?',
        answer:
          'Anfangs überhaupt nicht: Ich musste etliche Höfe mehrfach besuchen und viel Überzeugungsarbeit leisten, bis die ersten Betriebe mitmachten.',
        evidenceQuote:
          'Ich musste etliche Höfe mehrfach besuchen und viel Überzeugungsarbeit leisten, bis die ersten Betriebe mitmachten',
        explanationDe:
          'Falsch: Die Betriebe ließen sich nicht sofort, sondern erst nach viel Überzeugungsarbeit gewinnen.',
        explanationAr:
          'خطأ: لم ينضم المزارعون فوراً بل تطلّب الأمر زيارات كثيرة وجهداً لإقناعهم.',
      },
      {
        number: 55,
        statement:
          'Dorothea Eichhorn möchte ihr Angebot vorerst nicht auf andere Städte ausweiten.',
        solution: true,
        question:
          'Planen Sie jetzt die Expansion in die Nachbarstädte?',
        answer:
          'Nein, wir wollen erst hier vor Ort stabil wachsen und möchten unser Angebot vorerst bewusst nicht auf andere Städte ausweiten.',
        evidenceQuote:
          'möchten unser Angebot vorerst bewusst nicht auf andere Städte ausweiten',
        explanationDe:
          'Richtig: Eine Ausweitung auf andere Städte ist vorerst nicht geplant.',
        explanationAr:
          'صحيح: لا ترغب دوروثيا حالياً في توسيع نطاق الخدمة إلى مدن أخرى.',
      },
    ],
  },

  // =========================================================================
  // 09 Suza Hotop (Key: 46 R, 47 F, 48 R, 49 R, 50 F, 51 F, 52 F, 53 R, 54 F, 55 F)
  // =========================================================================
  {
    topicNumber: 9,
    tocTitle: 'Suza Hotop',
    subtitleAr: 'الكاتبة الشابة سوزا هوتوب · الكتابة ونشر الرواية',
    guestName: 'Suza Hotop',
    moderatorLabel: 'Moderatorin',
    items: [
      {
        number: 46,
        statement:
          'Für die Autorin Suza Hotop ist Schreiben Freude und Anstrengung zugleich.',
        solution: true,
        question:
          'Suza, macht dir das Schreiben eigentlich immer nur Spaß oder ist es auch harte Arbeit?',
        answer:
          'Beides gehört untrennbar zusammen: Schreiben bereitet mir riesige Freude, aber es ist gleichzeitig auch echte körperliche und geistige Anstrengung.',
        evidenceQuote:
          'Schreiben bereitet mir riesige Freude, aber es ist gleichzeitig auch echte körperliche und geistige Anstrengung',
        explanationDe:
          'Richtig: Für sie verbindet das Schreiben Freude und Anstrengung zugleich.',
        explanationAr:
          'صحيح: تمثل الكتابة لسوزا متعة كبيرة ومجهوداً شاقاً في الوقت نفسه.',
      },
      {
        number: 47,
        statement:
          'Suza begann im Alter von zwölf Jahren mit ihrem Buch „Jenseits von“.',
        solution: false,
        question:
          'Stimmt es, dass du schon mit zwölf Jahren die ersten Kapitel deines Romans geschrieben hast?',
        answer:
          'Mit zwölf habe ich zwar erste kleine Gedichte verfasst, aber mit meinem Roman begann ich erst mit vierzehn Jahren.',
        evidenceQuote:
          'mit meinem Roman begann ich erst mit vierzehn Jahren',
        explanationDe:
          'Falsch: Sie begann das Buch nicht mit zwölf, sondern erst mit vierzehn Jahren.',
        explanationAr:
          'خطأ: لم تبدأ كتابة روايتها في سن الثانية عشرة بل في سن الرابعة عشرة.',
      },
      {
        number: 48,
        statement:
          'Am Anfang dachte Suza nicht daran, ihre Geschichte zu veröffentlichen.',
        solution: true,
        question:
          'War von der ersten Seite an dein Ziel, ein gedrucktes Buch im Buchladen zu sehen?',
        answer:
          'Nein, am Anfang schrieb ich nur für mich selbst und dachte nicht im Traum daran, die Geschichte jemals zu veröffentlichen.',
        evidenceQuote:
          'dachte nicht im Traum daran, die Geschichte jemals zu veröffentlichen',
        explanationDe:
          'Richtig: Anfangs hatte sie keinerlei Veröffentlichungspläne.',
        explanationAr:
          'صحيح: لم تفكر سوزا في البداية بنشر قصتها إطلاقاً بل كتبتها لنفسها فقط.',
      },
      {
        number: 49,
        statement:
          'Zuerst stellte Suza Auszüge ihrer Geschichte ins Internet.',
        solution: true,
        question:
          'Wie haben andere Leser überhaupt zum ersten Mal von deiner Welt erfahren?',
        answer:
          'Irgendwann nahm ich meinen Mut zusammen und stellte zunächst einzelne Auszüge der Geschichte kostenlos auf eine Schreibplattform ins Internet.',
        evidenceQuote:
          'stellte zunächst einzelne Auszüge der Geschichte kostenlos auf eine Schreibplattform ins Internet',
        explanationDe:
          'Richtig: Sie veröffentlichte zuerst Auszüge im Internet.',
        explanationAr:
          'صحيح: نشرت أولاً مقتطفات من قصتها على الإنترنت.',
      },
      {
        number: 50,
        statement:
          'Begeisterte Nutzer stellten den Kontakt zu einem Verlag her.',
        solution: false,
        question:
          'Haben dich Fans aus dem Forum direkt an deinen heutigen Verlag vermittelt?',
        answer:
          'Nein, die Leser haben mich zwar ermutigt, aber den Kontakt zum Verlag habe ich ganz klassisch selbst per Manuskript-Bewerbung hergestellt.',
        evidenceQuote:
          'den Kontakt zum Verlag habe ich ganz klassisch selbst per Manuskript-Bewerbung hergestellt',
        explanationDe:
          'Falsch: Suza kontaktierte den Verlag selbst, nicht ihre Online-Leser.',
        explanationAr:
          'خطأ: هي بنفسها من تواصل مع دار النشر وليس القراء عبر الإنترنت.',
      },
      {
        number: 51,
        statement:
          'Suza beschreibt bewusst Personen aus ihrem eigenen Umfeld.',
        solution: false,
        question:
          'Finden sich deine Freunde und Familienmitglieder eins zu eins in deinen Romanfiguren wieder?',
        answer:
          'Nein, ich vermeide es ganz bewusst, reale Menschen aus meinem Umfeld abzubilden; meine Figuren sind frei erfunden.',
        evidenceQuote:
          'ich vermeide es ganz bewusst, reale Menschen aus meinem Umfeld abzubilden',
        explanationDe:
          'Falsch: Sie beschreibt bewusst keine Personen aus ihrem eigenen Umfeld.',
        explanationAr:
          'خطأ: تتجنب عمداً تصوير أشخاص حقيقيين من محيطها الشخصي.',
      },
      {
        number: 52,
        statement:
          'Die Autorin plant im Vorfeld genau, was in der Geschichte passieren wird.',
        solution: false,
        question:
          'Erstellst du vor dem ersten Satz einen lückenlosen Kapitelplan bis zum Ende?',
        answer:
          'Überhaupt nicht: Ich lasse mich von meinen Figuren überraschen und plane vorher nie genau, wohin sich die Handlung entwickelt.',
        evidenceQuote:
          'plane vorher nie genau, wohin sich die Handlung entwickelt',
        explanationDe:
          'Falsch: Sie plant den Handlungsverlauf im Vorfeld nicht genau durch.',
        explanationAr:
          'خطأ: لا تخطط الكاتبة مسبقاً بدقة لما سيحدث في القصة بل تترك الأحداث تتطور.',
      },
      {
        number: 53,
        statement:
          'Suza folgt beim Schreiben keinen besonderen Vorbildern.',
        solution: true,
        question:
          'Gibt es bestimmte berühmte Autoren, deren Stil du nachahmst?',
        answer:
          'Ich lese zwar sehr viel, aber beim Schreiben folge ich keinen bestimmten literarischen Vorbildern, sondern suche meinen eigenen Ton.',
        evidenceQuote:
          'beim Schreiben folge ich keinen bestimmten literarischen Vorbildern',
        explanationDe:
          'Richtig: Sie orientiert sich beim Schreiben an keinen besonderen Vorbildern.',
        explanationAr:
          'صحيح: لا تتبع سوزا قدوة أدبية محددة أثناء الكتابة بل تبحث عن أسلوبها الخاص.',
      },
      {
        number: 54,
        statement:
          'Die junge Frau gab während des Radiointerviews eine Leseprobe.',
        solution: false,
        question:
          'Magst du uns zum Schluss noch eine Seite live hier im Studio vorlesen?',
        answer:
          'Heute habe ich das Buch leider gar nicht dabei, aber bei der Buchmesse nächste Woche gibt es eine ausführliche Lesung.',
        evidenceQuote:
          'Heute habe ich das Buch leider gar nicht dabei, aber bei der Buchmesse nächste Woche gibt es eine ausführliche Lesung',
        explanationDe:
          'Falsch: Während des Interviews findet keine Leseprobe statt.',
        explanationAr:
          'خطأ: لم تقدم قراءة لمقتطف من كتابها أثناء المقابلة الإذاعية.',
      },
      {
        number: 55,
        statement: 'Suza braucht immer Ruhe, um schreiben zu können.',
        solution: false,
        question:
          'Brauchst du zum Schreiben absolute Stille am Schreibtisch?',
        answer:
          'Im Gegenteil: Ich schreibe oft im vollen Café oder im Zug mit Musik auf den Ohren – absolute Ruhe brauche ich überhaupt nicht.',
        evidenceQuote:
          'Ich schreibe oft im vollen Café oder im Zug mit Musik auf den Ohren – absolute Ruhe brauche ich überhaupt nicht',
        explanationDe:
          'Falsch: Sie kann auch bei Trubel im Café oder Zug schreiben und braucht keine Stille.',
        explanationAr:
          'خطأ: لا تحتاج إلى الهدوء دائماً، بل تكتب غالباً في المقاهي والقطارات ومع الموسيقى.',
      },
    ],
  },

  // =========================================================================
  // 10 SUZA HOTOP (Key: 46 R, 47 F, 48 R, 49 R, 50 F, 51 F, 52 R, 53 R, 54 F, 55 F)
  // =========================================================================
  {
    topicNumber: 10,
    tocTitle: 'SUZA HOTOP',
    subtitleAr: 'سوزا هوتوب (النسخة الثانية) · رواية Jenseits von Zaram',
    guestName: 'Suza Hotop',
    moderatorLabel: 'Moderatorin',
    items: [
      {
        number: 46,
        statement:
          'Für die Autorin Suza Hotop ist Schreiben Freude und Anstrengung zugleich.',
        solution: true,
        question:
          'Suza, wie fühlt sich der Schreibprozess für dich an, wenn du monatelang an einem Roman arbeitest?',
        answer:
          'Für mich ist Schreiben immer beides zugleich: eine riesige Freude, aber an manchen Tagen auch eine große Anstrengung.',
        evidenceQuote:
          'Für mich ist Schreiben immer beides zugleich: eine riesige Freude, aber an manchen Tagen auch eine große Anstrengung',
        explanationDe:
          'Richtig: Schreiben bedeutet für sie gleichzeitig Freude und Anstrengung.',
        explanationAr:
          'صحيح: ترى الكاتبة أن الكتابة تجمع بين المتعة والجهد في آنٍ واحد.',
      },
      {
        number: 47,
        statement:
          'Suza begann im Alter von zwölf Jahren mit ihrem Buch „Jenseits von Zaram“.',
        solution: false,
        question:
          'Hast du die Arbeit an „Jenseits von Zaram“ wirklich schon mit zwölf Jahren begonnen?',
        answer:
          'Nein, da war ich etwas älter: Die ersten Szenen von „Jenseits von Zaram“ entstanden, als ich vierzehn Jahre alt war.',
        evidenceQuote:
          'Die ersten Szenen von „Jenseits von Zaram“ entstanden, als ich vierzehn Jahre alt war',
        explanationDe:
          'Falsch: Sie begann „Jenseits von Zaram“ mit vierzehn, nicht mit zwölf Jahren.',
        explanationAr:
          'خطأ: بدأت كتابة «ما وراء زارام» في سن الرابعة عشرة وليس في سن الثانية عشرة.',
      },
      {
        number: 48,
        statement:
          'Am Anfang dachte Suza nicht daran, ihre Geschichte zu veröffentlichen.',
        solution: true,
        question:
          'Hast du beim Schreiben von Beginn an auf einen Buchvertrag gehofft?',
        answer:
          'Nein, am Anfang dachte ich überhaupt nicht daran, meine Geschichte einmal zu veröffentlichen – sie war nur für die Schublade gedacht.',
        evidenceQuote:
          'am Anfang dachte ich überhaupt nicht daran, meine Geschichte einmal zu veröffentlichen',
        explanationDe:
          'Richtig: Zu Beginn hatte sie keine Absicht, den Text zu veröffentlichen.',
        explanationAr:
          'صحيح: لم تفكر في البداية بنشر قصتها على الإطلاق.',
      },
      {
        number: 49,
        statement:
          'Zuerst stellte Suza Auszüge ihrer Geschichte ins Internet.',
        solution: true,
        question:
          'Wo konnten fremde Leser deine Texte zum allerersten Mal entdecken?',
        answer:
          'Zuerst lud ich kurze Auszüge meiner Geschichte auf einer Internetseite für Hobbyautoren hoch, um Rückmeldungen zu bekommen.',
        evidenceQuote:
          'Zuerst lud ich kurze Auszüge meiner Geschichte auf einer Internetseite für Hobbyautoren hoch',
        explanationDe:
          'Richtig: Sie stellte zuerst Auszüge der Geschichte online.',
        explanationAr:
          'صحيح: نشرت أولاً أجزاءً من قصتها على الإنترنت للحصول على آراء القراء.',
      },
      {
        number: 50,
        statement:
          'Begeisterte Nutzer stellten den Kontakt zu einem Verlag her.',
        solution: false,
        question:
          'Hat eine Leserin aus der Community dein Manuskript an den Verlag weitergeleitet?',
        answer:
          'Nein, die positiven Kommentare gaben mir nur Mut; das Exposé habe ich schließlich ganz allein an mehrere Verlage geschickt.',
        evidenceQuote:
          'das Exposé habe ich schließlich ganz allein an mehrere Verlage geschickt',
        explanationDe:
          'Falsch: Suza bewarb sich eigenständig bei Verlagen.',
        explanationAr:
          'خطأ: أرسلت المسودة بنفسها إلى دور النشر ولم يربطها القراء بدار النشر.',
      },
      {
        number: 51,
        statement:
          'Suza beschreibt bewusst Personen aus ihrem eigenen Umfeld.',
        solution: false,
        question:
          'Dienen dir echte Freunde oder Verwandte gezielt als Vorlage für deine Figuren?',
        answer:
          'Nein, das vermeide ich strikt – ich beschreibe nie bewusst Personen aus meinem eigenen Umfeld, damit niemand sich bloßgestellt fühlt.',
        evidenceQuote:
          'ich beschreibe nie bewusst Personen aus meinem eigenen Umfeld',
        explanationDe:
          'Falsch: Ihre Figuren sind nicht bewusst nach Menschen aus ihrem Umfeld gestaltet.',
        explanationAr:
          'خطأ: تتجنب عمداً وصف أشخاص من محيطها الشخصي في رواياتها.',
      },
      {
        number: 52,
        statement:
          'Die Autorin plant nie ganz genau, was in der Geschichte passieren wird.',
        solution: true,
        question:
          'Steht die komplette Handlung bei dir schon vor dem Schreiben fest?',
        answer:
          'Nein, ich habe zwar eine grobe Idee, aber ich plane nie ganz genau im Voraus, was in jedem Kapitel passieren wird.',
        evidenceQuote:
          'ich plane nie ganz genau im Voraus, was in jedem Kapitel passieren wird',
        explanationDe:
          'Richtig: In dieser Variante lautet die Aussage „plant nie ganz genau“ – das stimmt exakt mit dem Interview überein.',
        explanationAr:
          'صحيح: تؤكد سوزا أنها لا تخطط بدقة كاملة مسبقاً لما سيقع في كل فصل.',
      },
      {
        number: 53,
        statement:
          'Suza folgt beim Schreiben keinen besonderen Vorbildern.',
        solution: true,
        question:
          'Orientierst du dich beim Schreiben an einem großen literarischen Vorbild?',
        answer:
          'Eigentlich nicht: Ich bewundere viele Bücher, aber beim eigenen Schreiben folge ich keinen besonderen Vorbildern.',
        evidenceQuote:
          'beim eigenen Schreiben folge ich keinen besonderen Vorbildern',
        explanationDe:
          'Richtig: Sie schreibt ohne besondere Vorbilder.',
        explanationAr:
          'صحيح: لا تعتمد على قدوة معينة أثناء الكتابة.',
      },
      {
        number: 54,
        statement:
          'Die junge Frau gab während des Radiointerviews eine Leseprobe.',
        solution: false,
        question:
          'Wollen wir zum Abschluss noch einen kurzen Abschnitt aus „Jenseits von Zaram“ hören?',
        answer:
          'Unsere Sendezeit ist leider schon fast um, deshalb heben wir uns die Leseprobe für meinen nächsten Besuch auf.',
        evidenceQuote:
          'deshalb heben wir uns die Leseprobe für meinen nächsten Besuch auf',
        explanationDe:
          'Falsch: Im Interview wird keine Leseprobe vorgetragen.',
        explanationAr:
          'خطأ: لم تُقرأ أي عينة من الكتاب خلال المقابلة بسبب ضيق وقت البث.',
      },
      {
        number: 55,
        statement: 'Suza braucht immer Ruhe, um schreiben zu können.',
        solution: false,
        question:
          'Kannst du dich nur in völliger Stille auf deine Fantasiewelt konzentrieren?',
        answer:
          'Gar nicht! Ein bisschen Stimmengewirr im Hintergrund stört mich kein bisschen; ich brauche also keineswegs immer Ruhe zum Schreiben.',
        evidenceQuote:
          'ich brauche also keineswegs immer Ruhe zum Schreiben',
        explanationDe:
          'Falsch: Sie braucht zum Schreiben nicht immer Ruhe.',
        explanationAr:
          'خطأ: لا تحتاج دائماً إلى الهدوء التام لتتمكن من الكتابة.',
      },
    ],
  },

  // =========================================================================
  // 11 Professor Steiner · Steiner vermittelt (Key: 46 F, 47 R, 48 F, 49 F, 50 F, 51 R, 52 F, 53 R, 54 R, 55 R)
  // =========================================================================
  {
    topicNumber: 11,
    tocTitle: 'Professor Steiner · Steiner vermittelt',
    subtitleAr: 'البروفيسور شتاينر · الصحافة الرياضية والتطبيق العملي',
    guestName: 'Professor Steiner',
    moderatorLabel: 'Moderatorin',
    items: [
      {
        number: 46,
        statement:
          'Professor Steiner ist heute gar nicht mehr nervös, wenn er moderieren muss.',
        solution: false,
        question:
          'Herr Professor Steiner, nach so vielen Jahren vor der Kamera – sind Sie vor einer Moderation überhaupt noch aufgeregt?',
        answer:
          'Oh doch, ein leichtes Lampenfieber gehört für mich bis heute immer dazu; ganz ohne Nervosität gehe ich nie auf Sendung.',
        evidenceQuote:
          'ein leichtes Lampenfieber gehört für mich bis heute immer dazu; ganz ohne Nervosität gehe ich nie auf Sendung',
        explanationDe:
          'Falsch: Professor Steiner hat vor Moderationen noch immer etwas Lampenfieber.',
        explanationAr:
          'خطأ: ما زال البروفيسور شتاينر يشعر بشيء من التوتر قبل التقديم حتى اليوم.',
      },
      {
        number: 47,
        statement:
          'Steiner vermittelt den Studierenden nicht nur theoretisches Wissen, sondern fordert auch, dass es praktisch angewendet wird.',
        solution: true,
        question:
          'Wie sieht Ihr Unterricht an der Hochschule für angehende Journalistinnen und Journalisten aus?',
        answer:
          'Mir reicht trockene Theorie nicht: Ich vermittle den Studierenden zwar die Grundlagen, verlange aber von Beginn an, dass sie das Wissen in echten Beiträgen praktisch anwenden.',
        evidenceQuote:
          'verlange aber von Beginn an, dass sie das Wissen in echten Beiträgen praktisch anwenden',
        explanationDe:
          'Richtig: Er verbindet Theorie mit der ausdrücklichen Forderung nach praktischer Anwendung.',
        explanationAr:
          'صحيح: لا يكتفي بالجانب النظري بل يطلب من الطلاب تطبيق المعرفة عملياً.',
      },
      {
        number: 48,
        statement:
          'Steiners Hobby ist es, experimentelle Filme zu machen.',
        solution: false,
        question:
          'Drehen Sie in Ihrer Freizeit privat experimentelle Kurzfilme?',
        answer:
          'Nein, das war mal ein Projekt meiner Studierenden – privat schalte ich die Kamera aus und gehe lieber in den Bergen wandern.',
        evidenceQuote:
          'privat schalte ich die Kamera aus und gehe lieber in den Bergen wandern',
        explanationDe:
          'Falsch: Experimentelle Filme sind nicht sein Hobby; privat wandert er lieber.',
        explanationAr:
          'خطأ: صناعة الأفلام التجريبية ليست هوايته بل يفضل المشي في الجبال في وقت فراغه.',
      },
      {
        number: 49,
        statement:
          'Journalisten sollten heute auf einzelne Medien spezialisiert sein.',
        solution: false,
        question:
          'Sollten sich junge Journalisten heute strikt auf ein einziges Medium wie Radio oder Zeitung festlegen?',
        answer:
          'Ganz im Gegenteil: Heute muss man crossmedial arbeiten können und Text, Audio sowie Video beherrschen, statt sich auf ein einzelnes Medium zu beschränken.',
        evidenceQuote:
          'Heute muss man crossmedial arbeiten können und Text, Audio sowie Video beherrschen, statt sich auf ein einzelnes Medium zu beschränken',
        explanationDe:
          'Falsch: Er plädiert für crossmediale Vielseitigkeit statt Spezialisierung auf ein Einzelmedium.',
        explanationAr:
          'خطأ: يرى أن الصحفي اليوم يجب أن يتقن عدة وسائط إعلامية لا وسيلة واحدة فقط.',
      },
      {
        number: 50,
        statement:
          'Sportjournalist zu werden, ist nach Steiners Ansicht heute fast ausgeschlossen.',
        solution: false,
        question:
          'Haben junge Bewerber im Sportjournalismus überhaupt noch eine realistische Chance?',
        answer:
          'Natürlich ist die Konkurrenz groß, aber wer engagiert ist und sauber recherchiert, hat nach wie vor gute Chancen – ausgeschlossen ist dieser Weg keineswegs.',
        evidenceQuote:
          'hat nach wie vor gute Chancen – ausgeschlossen ist dieser Weg keineswegs',
        explanationDe:
          'Falsch: Nach Steiners Ansicht bestehen weiterhin reale Chancen im Sportjournalismus.',
        explanationAr:
          'خطأ: يؤكد شتاينر أن الفرص ما زالت قائمة وليست شبه مستحيلة.',
      },
      {
        number: 51,
        statement: 'Journalisten sollten Lust haben, etwas zu entdecken.',
        solution: true,
        question:
          'Welche persönliche Eigenschaft halten Sie für angehende Journalisten für unverzichtbar?',
        answer:
          'Das Wichtigste ist echte Neugier: Gute Journalisten sollten immer Lust haben, neue Zusammenhänge und Geschichten zu entdecken.',
        evidenceQuote:
          'Gute Journalisten sollten immer Lust haben, neue Zusammenhänge und Geschichten zu entdecken',
        explanationDe:
          'Richtig: Entdeckerlust und Neugier sind für ihn entscheidend.',
        explanationAr:
          'صحيح: يشدد على ضرورة أن يمتلك الصحفي الفضول والرغبة في الاكتشاف.',
      },
      {
        number: 52,
        statement:
          'Steiner musste wegen einer Verletzung mit dem Fußballspielen aufhören.',
        solution: false,
        question:
          'Hat damals eine schwere Knieverletzung Ihre eigene Fußballkarriere beendet?',
        answer:
          'Nein, verletzt war ich zum Glück nie schwer – ich habe einfach gemerkt, dass mein Talent für den Profifußball nicht ausreicht, und mich für das Studium entschieden.',
        evidenceQuote:
          'verletzt war ich zum Glück nie schwer – ich habe einfach gemerkt, dass mein Talent für den Profifußball nicht ausreicht',
        explanationDe:
          'Falsch: Er hörte nicht wegen einer Verletzung auf, sondern wegen fehlenden Profitalents.',
        explanationAr:
          'خطأ: لم يتوقف عن كرة القدم بسبب إصابة، بل لأنه أدرك أن موهبته لا تكفي للاحتراف.',
      },
      {
        number: 53,
        statement:
          'Steiner hat während seines Journalistik-Studiums für das ZDF Fußballspiele moderiert.',
        solution: true,
        question:
          'Wie kamen Sie schon so früh zum Fernsehen?',
        answer:
          'Ich hatte Glück und konnte bereits während meines Journalistik-Studiums erste Fußballspiele beim ZDF moderieren.',
        evidenceQuote:
          'konnte bereits während meines Journalistik-Studiums erste Fußballspiele beim ZDF moderieren',
        explanationDe:
          'Richtig: Bereits während des Studiums moderierte er Fußballspiele beim ZDF.',
        explanationAr:
          'صحيح: قدّم مباريات كرة قدم لقناة ZDF أثناء دراسته الجامعية للصحافة.',
      },
      {
        number: 54,
        statement:
          'Steiner ist es wichtig, als Moderator den Sportlern gegenüber neutral zu bleiben.',
        solution: true,
        question:
          'Darf ein Sportmoderator im Studio offen für seinen Lieblingsverein schwärmen?',
        answer:
          'Für mich gilt eine eiserne Regel: Als Moderator muss ich allen Sportlern gegenüber fair und strikt neutral bleiben.',
        evidenceQuote:
          'Als Moderator muss ich allen Sportlern gegenüber fair und strikt neutral bleiben',
        explanationDe:
          'Richtig: Neutralität gegenüber den Sportlern ist ihm besonders wichtig.',
        explanationAr:
          'صحيح: يحرص شتاينر بشدة على الالتزام بالحياد التام تجاه جميع الرياضيين.',
      },
      {
        number: 55,
        statement:
          'Steiner rät Abiturienten dazu, verschiedene berufliche Möglichkeiten zu testen.',
        solution: true,
        question:
          'Welchen Tipp geben Sie Schülerinnen und Schülern kurz nach dem Abitur?',
        answer:
          'Ich rate allen Abiturienten, sich nicht sofort festzulegen, sondern durch Praktika verschiedene berufliche Möglichkeiten auszutesten.',
        evidenceQuote:
          'durch Praktika verschiedene berufliche Möglichkeiten auszutesten',
        explanationDe:
          'Richtig: Er empfiehlt Abiturienten, mehrere Berufsrichtungen auszuprobieren.',
        explanationAr:
          'صحيح: ينصح خريجي الثانوية بتجربة عدة خيارات مهنية قبل اتخاذ قرار نهائي.',
      },
    ],
  },

  // =========================================================================
  // 12 Professor Steiner · Steiner möchte (Key: 46 F, 47 R, 48 F, 49 F, 50 F, 51 F, 52 F, 53 F, 54 R, 55 R)
  // =========================================================================
  {
    topicNumber: 12,
    tocTitle: 'Professor Steiner · Steiner möchte',
    subtitleAr: 'البروفيسور شتاينر (النسخة المعدّلة) · الصحافة والتدريب',
    guestName: 'Professor Steiner',
    moderatorLabel: 'Moderatorin',
    items: [
      {
        number: 46,
        statement:
          'Professor Steiner ist heute gar nicht mehr nervös, wenn er moderieren muss.',
        solution: false,
        question:
          'Herr Professor Steiner, spüren Sie vor einer Live-Sendung heute keinerlei Nervosität mehr?',
        answer:
          'Doch, vor jeder Live-Moderation klopft mein Herz noch deutlich schneller – ganz ohne Aufregung geht es bei mir auch heute nicht.',
        evidenceQuote:
          'vor jeder Live-Moderation klopft mein Herz noch deutlich schneller',
        explanationDe:
          'Falsch: Auch heute ist er vor Moderationen noch nervös.',
        explanationAr:
          'خطأ: لا يزال يشعر بالتوتر وتسارع نبض القلب قبل التقديم المباشر.',
      },
      {
        number: 47,
        statement:
          'Steiner möchte, dass die Studierenden das Gelernte auch in der Praxis anwenden können.',
        solution: true,
        question:
          'Was ist Ihr oberstes Ziel in Ihren Seminaren an der Universität?',
        answer:
          'Ich möchte unbedingt, dass meine Studierenden das Gelernte nicht nur für Prüfungen auswendig lernen, sondern direkt in der redaktionellen Praxis anwenden können.',
        evidenceQuote:
          'dass meine Studierenden das Gelernte nicht nur für Prüfungen auswendig lernen, sondern direkt in der redaktionellen Praxis anwenden können',
        explanationDe:
          'Richtig: Ihm ist wichtig, dass Studierende ihr Wissen praktisch umsetzen können.',
        explanationAr:
          'صحيح: يريد شتاينر أن يتمكن الطلاب من تطبيق ما تعلموه عملياً.',
      },
      {
        number: 48,
        statement:
          'Steiners Hobby ist es, experimentelle Filme zu machen.',
        solution: false,
        question:
          'Stimmt das Gerücht, dass Sie in Ihrer Freizeit experimentelle Filme drehen?',
        answer:
          'Nein, das habe ich noch nie gemacht; meine Freizeit verbringe ich am liebsten beim Radfahren und Lesen.',
        evidenceQuote:
          'das habe ich noch nie gemacht; meine Freizeit verbringe ich am liebsten beim Radfahren und Lesen',
        explanationDe:
          'Falsch: Er dreht privat keine experimentellen Filme.',
        explanationAr:
          'خطأ: لم يصنع أفلاماً تجريبية قط، بل يفضل ركوب الدراجة والقراءة.',
      },
      {
        number: 49,
        statement:
          'Journalisten sollten heute auf einzelne Medien spezialisiert sein.',
        solution: false,
        question:
          'Reicht es heute, wenn ein Journalist ausschließlich für Printzeitungen schreibt?',
        answer:
          'Nein, eine reine Spezialisierung auf ein einziges Medium reicht heute nicht mehr aus; Redaktionen erwarten multimediale Flexibilität.',
        evidenceQuote:
          'eine reine Spezialisierung auf ein einziges Medium reicht heute nicht mehr aus',
        explanationDe:
          'Falsch: Journalisten sollten heute multimedial aufgestellt sein.',
        explanationAr:
          'خطأ: التخصص في وسيلة إعلامية واحدة لم يعد كافياً اليوم.',
      },
      {
        number: 50,
        statement:
          'Nach Steiners Ansicht ist der Berufswunsch Sportjournalist heutzutage unrealistisch.',
        solution: false,
        question:
          'Halten Sie den Traum vieler junger Menschen, Sportjournalist zu werden, für unrealistisch?',
        answer:
          'Nein, unrealistisch ist dieser Berufswunsch keinesfalls – durch Streamingdienste und Online-Portale entstehen sogar neue Stellen.',
        evidenceQuote:
          'unrealistisch ist dieser Berufswunsch keinesfalls',
        explanationDe:
          'Falsch: Er hält den Berufswunsch durchaus für realistisch.',
        explanationAr:
          'خطأ: لا يرى أن حلم الصحافة الرياضية غير واقعي بل تتوفر فرص جديدة عبر المنصات الرقمية.',
      },
      {
        number: 51,
        statement: 'Journalisten sollten Lust haben, etwas zu entdecken.',
        solution: false,
        question:
          'Geht es im modernen Nachrichtenalltag vor allem um abenteuerliche Entdeckerlust?',
        answer:
          'Viele stellen sich das so romantisch vor, aber im heutigen Redaktionsalltag zählen vor allem nüchterne Datenprüfung und Verlässlichkeit, weniger große Entdeckerlust.',
        evidenceQuote:
          'im heutigen Redaktionsalltag zählen vor allem nüchterne Datenprüfung und Verlässlichkeit, weniger große Entdeckerlust',
        explanationDe:
          'Falsch: In dieser modifizierten Variante betont er nüchterne Datenprüfung statt Entdeckerlust.',
        explanationAr:
          'خطأ: في هذه النسخة المعدّلة يركز على تدقيق البيانات والموثوقية أكثر من حب الاكتشاف.',
      },
      {
        number: 52,
        statement:
          'Steiner musste wegen einer Verletzung mit dem Fußballspielen aufhören.',
        solution: false,
        question:
          'Mussten Sie wegen eines Kreuzbandrisses Ihre aktive Zeit im Verein beenden?',
        answer:
          'Nein, von schweren Verletzungen blieb ich verschont; mir fehlte am Ende einfach die Zeit neben dem Studium.',
        evidenceQuote:
          'von schweren Verletzungen blieb ich verschont; mir fehlte am Ende einfach die Zeit neben dem Studium',
        explanationDe:
          'Falsch: Zeitmangel neben dem Studium war der Grund, keine Verletzung.',
        explanationAr:
          'خطأ: لم يتوقف بسبب إصابة بل بسبب ضيق الوقت إلى جانب الدراسة.',
      },
      {
        number: 53,
        statement:
          'Steiner hat während seines Journalistik-Studiums für das ZDF Fußballspiele kommentiert.',
        solution: false,
        question:
          'Haben Sie schon als Student beim ZDF ganze Fußballspiele live kommentiert?',
        answer:
          'Nein, live kommentieren durfte ich erst Jahre nach dem Abschluss; während des Studiums habe ich im Archiv lediglich Spielstatistiken zusammengestellt.',
        evidenceQuote:
          'live kommentieren durfte ich erst Jahre nach dem Abschluss; während des Studiums habe ich im Archiv lediglich Spielstatistiken zusammengestellt',
        explanationDe:
          'Falsch: Während des Studiums recherchierte er nur Statistiken; kommentiert hat er erst nach dem Abschluss.',
        explanationAr:
          'خطأ: لم يعلق على المباريات أثناء الدراسة بل عمل في جمع الإحصاءات بالأرشيف فقط.',
      },
      {
        number: 54,
        statement:
          'Steiner ist wichtig, als Moderator den Sportlern gegenüber neutral zu bleiben.',
        solution: true,
        question:
          'Wie halten Sie es mit der professionellen Distanz zu bekannten Athleten?',
        answer:
          'Das ist mir extrem wichtig: Ein glaubwürdiger Moderator muss den Sportlern gegenüber immer neutral bleiben.',
        evidenceQuote:
          'Ein glaubwürdiger Moderator muss den Sportlern gegenüber immer neutral bleiben',
        explanationDe:
          'Richtig: Neutralität gegenüber den Sportlern ist für ihn zentral.',
        explanationAr:
          'صحيح: يؤكد أن الحياد تجاه الرياضيين أمر بالغ الأهمية للمذيع الموثوق.',
      },
      {
        number: 55,
        statement:
          'Steiner rät Abiturienten dazu, verschiedene berufliche Möglichkeiten durch Tests auszuprobieren.',
        solution: true,
        question:
          'Wie finden junge Abiturienten am besten heraus, welcher Beruf wirklich zu ihnen passt?',
        answer:
          'Ich empfehle Abiturienten ausdrücklich, verschiedene berufliche Möglichkeiten durch Schnuppertage und Eignungstests auszuprobieren.',
        evidenceQuote:
          'verschiedene berufliche Möglichkeiten durch Schnuppertage und Eignungstests auszuprobieren',
        explanationDe:
          'Richtig: Er rät dazu, verschiedene Berufe gezielt zu testen.',
        explanationAr:
          'صحيح: ينصح الخريجين بتجربة مجالات مهنية مختلفة عبر اختبارات وتجارب قصيرة.',
      },
    ],
  },

  // =========================================================================
  // 13 Mallorca (Key: 46 F, 47 F, 48 R, 49 R, 50 F, 51 F, 52 R, 53 F, 54 F, 55 F)
  // =========================================================================
  {
    topicNumber: 13,
    tocTitle: 'Mallorca',
    subtitleAr: 'البروفيسور كيرش · السياحة في مايوركا وبلغاريا وسلوك المسافرين',
    guestName: 'Professor Kirsch',
    moderatorLabel: 'Moderator',
    items: [
      {
        number: 46,
        statement:
          'Die Zahl der deutschen Mallorca-Urlauber hat nur leicht abgenommen.',
        solution: false,
        question:
          'Herr Professor Kirsch, verzeichnet Mallorca bei den deutschen Gästen lediglich einen kleinen Rückgang?',
        answer:
          'Von einem leichten Rückgang kann keine Rede sein: Die Zahl der deutschen Mallorca-Urlauber ist in dieser Saison drastisch eingebrochen.',
        evidenceQuote:
          'Die Zahl der deutschen Mallorca-Urlauber ist in dieser Saison drastisch eingebrochen',
        explanationDe:
          'Falsch: Die Urlauberzahlen sind drastisch gesunken, nicht nur leicht.',
        explanationAr:
          'خطأ: انخفض عدد السياح الألمان في مايوركا بشكل حاد جداً وليس بشكل طفيف.',
      },
      {
        number: 47,
        statement:
          'Nach Professor Kirsch achten die Deutschen bei der Wahl ihrer Urlaubsreisen nicht besonders auf die Kosten.',
        solution: false,
        question:
          'Spielen die Reisepreise für deutsche Urlauber bei der Buchung kaum eine Rolle?',
        answer:
          'Im Gegenteil: Die Deutschen sind extrem preisbewusst geworden und vergleichen bei jeder Urlaubsbuchung sehr genau die Kosten.',
        evidenceQuote:
          'Die Deutschen sind extrem preisbewusst geworden und vergleichen bei jeder Urlaubsbuchung sehr genau die Kosten',
        explanationDe:
          'Falsch: Deutsche Urlauber achten sehr stark auf die Reisekosten.',
        explanationAr:
          'خطأ: يولي السياح الألمان اهتماماً كبيراً للتكاليف ويقارنون الأسعار بدقة.',
      },
      {
        number: 48,
        statement:
          'Einige Einheimische in Mallorca haben begonnen, sich gegen das Vordringen der deutschen Sprache zu wehren.',
        solution: true,
        question:
          'Wie reagieren die Bewohner der Insel auf die vielen deutschsprachigen Schilder und Speisekarten?',
        answer:
          'Inzwischen regt sich spürbarer Widerstand: Einige Einheimische auf Mallorca haben begonnen, sich aktiv gegen das Vordringen der deutschen Sprache zu wehren und fordern wieder mehr Katalanisch und Spanisch.',
        evidenceQuote:
          'Einige Einheimische auf Mallorca haben begonnen, sich aktiv gegen das Vordringen der deutschen Sprache zu wehren',
        explanationDe:
          'Richtig: Manche Einheimische wehren sich gegen die starke Verbreitung des Deutschen auf der Insel.',
        explanationAr:
          'صحيح: بدأ بعض السكان المحليين في مايوركا بمقاومة الانتشار المتزايد للغة الألمانية.',
      },
      {
        number: 49,
        statement:
          'Auf Mallorca wird der Staat wegen der Umweltbelastungen zur Kasse gebeten.',
        solution: true,
        question:
          'Wer trägt eigentlich die enormen Folgekosten der Umweltbelastungen durch den Massentourismus?',
        answer:
          'Für die hohen Kosten der Wasseraufbereitung und Müllentsorgung wird auf Mallorca vor allem der Staat wegen der Umweltbelastungen finanziell zur Kasse gebeten.',
        evidenceQuote:
          'wird auf Mallorca vor allem der Staat wegen der Umweltbelastungen finanziell zur Kasse gebeten',
        explanationDe:
          'Richtig: Der Staat muss für die Kosten der Umweltbelastungen aufkommen.',
        explanationAr:
          'صحيح: تتحمل الدولة في مايوركا التكاليف المالية الناتجة عن الأضرار البيئية.',
      },
      {
        number: 50,
        statement:
          'Viele Deutsche haben jetzt Rumänien und Ungarn als Reiseziel entdeckt.',
        solution: false,
        question:
          'Strömen die früheren Mallorca-Gäste jetzt scharenweise nach Rumänien und Ungarn?',
        answer:
          'Nein, Rumänien und Ungarn spielen im deutschen Massentourismus derzeit kaum eine Rolle; die Buchungszahlen dort stagnieren eher.',
        evidenceQuote:
          'Rumänien und Ungarn spielen im deutschen Massentourismus derzeit kaum eine Rolle',
        explanationDe:
          'Falsch: Rumänien und Ungarn werden derzeit nicht massenhaft von Deutschen neu entdeckt.',
        explanationAr:
          'خطأ: لا تلعب رومانيا والمجر حالياً دوراً كبيراً كوجهات سياحية جماهيرية للألمان.',
      },
      {
        number: 51,
        statement:
          'Professor Kirsch weist auf günstige Angebote für Golfspieler am Plattensee hin.',
        solution: false,
        question:
          'Lohnt sich für Golfspieler besonders ein günstiger Trip an den ungarischen Plattensee?',
        answer:
          'Am Plattensee geht es eher um Familien- und Badeurlaub; spezielle günstige Golfangebote gibt es eher an der portugiesischen Algarve, nicht am Plattensee.',
        evidenceQuote:
          'spezielle günstige Golfangebote gibt es eher an der portugiesischen Algarve, nicht am Plattensee',
        explanationDe:
          'Falsch: Professor Kirsch empfiehlt nicht den Plattensee für günstige Golfangebote.',
        explanationAr:
          'خطأ: لا يشير البروفيسور كيرش إلى عروض غولف رخيصة عند بحيرة بلاتون بل في البرتغال.',
      },
      {
        number: 52,
        statement:
          'Bulgarien hat sich als Urlaubsland sehr positiv entwickelt.',
        solution: true,
        question:
          'Welches osteuropäische Ziel gehört denn tatsächlich zu den großen Gewinnern?',
        answer:
          'Ganz klar Bulgarien: Mit modernisierten Hotels und fairen Preisen hat sich das Land als Urlaubsziel äußerst positiv entwickelt.',
        evidenceQuote:
          'hat sich das Land als Urlaubsziel äußerst positiv entwickelt',
        explanationDe:
          'Richtig: Bulgarien zeigt eine sehr positive touristische Entwicklung.',
        explanationAr:
          'صحيح: تطورت بلغاريا بشكل إيجابي جداً كوجهة سياحية.',
      },
      {
        number: 53,
        statement:
          'Viele Westdeutsche meiden Bulgarien, weil die Einreisemodalitäten abschreckend sind.',
        solution: false,
        question:
          'Schrecken komplizierte Einreisevorschriften viele Westdeutsche vor einer Reise nach Bulgarien ab?',
        answer:
          'Überhaupt nicht: Die Einreise ist völlig unkompliziert; wenn manche Westdeutsche zögern, dann höchstens wegen veralteter Vorurteile aus den achtziger Jahren.',
        evidenceQuote:
          'Die Einreise ist völlig unkompliziert',
        explanationDe:
          'Falsch: Die Einreisemodalitäten sind unkompliziert und kein Abschreckungsgrund.',
        explanationAr:
          'خطأ: إجراءات الدخول إلى بلغاريا بسيطة جداً وليست سبباً لابتعاد السياح.',
      },
      {
        number: 54,
        statement:
          'Seit Ende der neunziger Jahre geben die Deutschen mehr Geld für den Urlaub aus.',
        solution: false,
        question:
          'Steigen die privaten Urlaubsausgaben in Deutschland seit Ende der neunziger Jahre stetig an?',
        answer:
          'Nein, seit Ende der neunziger Jahre halten viele Haushalte ihr Geld eher zusammen und geben inflationsbereinigt weniger für den Jahresurlaub aus.',
        evidenceQuote:
          'geben inflationsbereinigt weniger für den Jahresurlaub aus',
        explanationDe:
          'Falsch: Die Urlaubsausgaben sind nicht gestiegen, sondern eher zurückgegangen.',
        explanationAr:
          'خطأ: منذ نهاية التسعينيات ينفق الألمان أموالاً أقل على العطلات وليس أكثر.',
      },
      {
        number: 55,
        statement:
          'Durch die Vielzahl aktiver Senioren entsteht eine höhere Nachfrage nach Abenteuerreisen in ferne Länder.',
        solution: false,
        question:
          'Buchen aktive Senioren heute verstärkt extreme Abenteuerreisen in ferne Länder?',
        answer:
          'Aktive Senioren reisen zwar viel, bevorzugen aber ganz klar gut organisierte Kultur- und Kreuzfahrten statt riskanter Abenteuerreisen in die Ferne.',
        evidenceQuote:
          'bevorzugen aber ganz klar gut organisierte Kultur- und Kreuzfahrten statt riskanter Abenteuerreisen',
        explanationDe:
          'Falsch: Senioren fragen eher Kultur- und Kreuzfahrten nach, keine Abenteuerreisen.',
        explanationAr:
          'خطأ: يفضل كبار السن الرحلات الثقافية والبحرية المنظمة بدلاً من رحلات المغامرة البعيدة.',
      },
    ],
  },

  // =========================================================================
  // 14 Mallorca (MOD) (Key: 46 F, 47 F, 48 R, 49 R, 50 F, 51 F, 52 R, 53 F, 54 F, 55 F)
  // =========================================================================
  {
    topicNumber: 14,
    tocTitle: 'Mallorca',
    subtitleAr: 'مايوركا (النسخة المعدّلة) · أسباب تراجع السياحة',
    guestName: 'Professor Kirsch',
    moderatorLabel: 'Moderator',
    items: [
      {
        number: 46,
        statement:
          'Die Zahl der deutschen Mallorca-Urlauber hat nur leicht abgenommen.',
        solution: false,
        question:
          'Herr Professor Kirsch, reden wir bei Mallorca nur über eine kleine Delle bei den deutschen Besucherzahlen?',
        answer:
          'Nein, das Minus ist erheblich: Die deutschen Besucherzahlen auf Mallorca sind deutlich stärker eingebrochen als erwartet.',
        evidenceQuote:
          'Die deutschen Besucherzahlen auf Mallorca sind deutlich stärker eingebrochen als erwartet',
        explanationDe:
          'Falsch: Es handelt sich um einen deutlichen Einbruch, nicht nur um einen leichten Rückgang.',
        explanationAr:
          'خطأ: تراجع أعداد السياح الألمان في مايوركا كان حاداً وليس طفيفاً.',
      },
      {
        number: 47,
        statement:
          'Nach Professor Kirsch achten die Deutschen bei der Wahl ihrer Urlaubsreisen nicht besonders auf die Kosten.',
        solution: false,
        question:
          'Lassen sich deutsche Urlauber bei ihrer Reiseplanung kaum vom Preis beeinflussen?',
        answer:
          'Doch, sehr sogar! Der Preis steht bei der Wahl des Urlaubsziels derzeit für die Mehrheit ganz oben auf der Liste.',
        evidenceQuote:
          'Der Preis steht bei der Wahl des Urlaubsziels derzeit für die Mehrheit ganz oben auf der Liste',
        explanationDe:
          'Falsch: Die Kosten sind für deutsche Urlauber sehr wichtig.',
        explanationAr:
          'خطأ: يمثل السعر العامل الأهم للأغلبية عند اختيار وجهة العطلة.',
      },
      {
        number: 48,
        statement:
          'Einige Einheimische in Mallorca haben begonnen, sich gegen das Vordringen der deutschen Sprache zu wehren.',
        solution: true,
        question:
          'Gibt es auf der Insel mittlerweile Kritik an der starken Präsenz der deutschen Sprache?',
        answer:
          'Ja, etliche Einheimische auf Mallorca wehren sich inzwischen offen gegen das Vordringen der deutschen Sprache im öffentlichen Raum.',
        evidenceQuote:
          'etliche Einheimische auf Mallorca wehren sich inzwischen offen gegen das Vordringen der deutschen Sprache',
        explanationDe:
          'Richtig: Einheimische beginnen sich gegen die Dominanz der deutschen Sprache zu wehren.',
        explanationAr:
          'صحيح: يعترض عدد من السكان المحليين على هيمنة اللغة الألمانية في الأماكن العامة.',
      },
      {
        number: 49,
        statement:
          'Für den Einbruch des Tourismus auf Mallorca sind verschiedene Faktoren verantwortlich.',
        solution: true,
        question:
          'Liegt der Rückgang auf Mallorca allein an der neuen Ökosteuer?',
        answer:
          'Nein, es ist das Zusammenspiel mehrerer Gründe: Gestiegene Preise, veränderte Urlaubstrends und starke Konkurrenz – für den Einbruch des Tourismus sind verschiedene Faktoren verantwortlich.',
        evidenceQuote:
          'für den Einbruch des Tourismus sind verschiedene Faktoren verantwortlich',
        explanationDe:
          'Richtig: Mehrere unterschiedliche Faktoren erklären den Tourismuseinbruch.',
        explanationAr:
          'صحيح: تقف عدة عوامل مجتمعة وراء تراجع السياحة في مايوركا.',
      },
      {
        number: 50,
        statement:
          'Viele Deutsche haben jetzt Rumänien und Ungarn als Reiseziel entdeckt.',
        solution: false,
        question:
          'Profitieren Rumänien und Ungarn massiv von dieser Entwicklung?',
        answer:
          'Nein, weder Rumänien noch Ungarn verzeichnen derzeit einen nennenswerten Ansturm deutscher Urlauber.',
        evidenceQuote:
          'weder Rumänien noch Ungarn verzeichnen derzeit einen nennenswerten Ansturm deutscher Urlauber',
        explanationDe:
          'Falsch: Rumänien und Ungarn erleben keinen großen deutschen Urlauberboom.',
        explanationAr:
          'خطأ: لا تشهد رومانيا أو المجر إقبالاً كبيراً من السياح الألمان حالياً.',
      },
      {
        number: 51,
        statement:
          'Professor Kirsch weist auf günstige Angebote für Golfspieler am Plattensee hin.',
        solution: false,
        question:
          'Heben Sie in Ihrer Studie günstige Golfpakete am Plattensee besonders hervor?',
        answer:
          'Nein, den Plattensee erwähne ich im Zusammenhang mit Golftourismus gar nicht; dort dominieren klassische Ferienwohnungen für Familien.',
        evidenceQuote:
          'den Plattensee erwähne ich im Zusammenhang mit Golftourismus gar nicht',
        explanationDe:
          'Falsch: Er verweist nicht auf günstige Golfangebote am Plattensee.',
        explanationAr:
          'خطأ: لا يذكر البروفيسور أي عروض غولف رخيصة في بحيرة بلاتون.',
      },
      {
        number: 52,
        statement:
          'Bulgarien hat sich als Urlaubsland sehr positiv entwickelt.',
        solution: true,
        question:
          'Wie bewerten Sie dagegen die Entwicklung am Schwarzen Meer in Bulgarien?',
        answer:
          'Bulgarien hat enorm aufgeholt, die Qualität der Hotels verbessert und sich als Urlaubsland sehr positiv entwickelt.',
        evidenceQuote:
          'sich als Urlaubsland sehr positiv entwickelt',
        explanationDe:
          'Richtig: Bulgarien hat sich touristisch sehr gut entwickelt.',
        explanationAr:
          'صحيح: شهدت بلغاريا تطوراً إيجابياً ملحوظاً كبلد سياحي.',
      },
      {
        number: 53,
        statement:
          'Viele Westdeutsche meiden Bulgarien, weil die Einreisemodalitäten abschreckend sind.',
        solution: false,
        question:
          'Halten strenge Grenzkontrollen westdeutsche Reisende von Bulgarien fern?',
        answer:
          'Keineswegs: Die Einreisemodalitäten sind absolut unproblematisch und schrecken heute niemanden mehr ab.',
        evidenceQuote:
          'Die Einreisemodalitäten sind absolut unproblematisch und schrecken heute niemanden mehr ab',
        explanationDe:
          'Falsch: Die Einreise ist unkompliziert und kein Hindernis.',
        explanationAr:
          'خطأ: إجراءات الدخول سهلة تماماً ولا تُبعد السياح.',
      },
      {
        number: 54,
        statement:
          'Seit Ende der neunziger Jahre geben die Deutschen mehr Geld für den Urlaub aus.',
        solution: false,
        question:
          'Steigt das Urlaubsbudget der Deutschen seit Ende der neunziger Jahre kontinuierlich?',
        answer:
          'Nein, tatsächlich beobachten wir seit Ende der neunziger Jahre eher Sparsamkeit und leicht sinkende Ausgaben pro Reise.',
        evidenceQuote:
          'beobachten wir seit Ende der neunziger Jahre eher Sparsamkeit und leicht sinkende Ausgaben pro Reise',
        explanationDe:
          'Falsch: Die Ausgaben für Urlaub sind seit Ende der 1990er Jahre nicht gestiegen.',
        explanationAr:
          'خطأ: يلاحظ الخبراء منذ نهاية التسعينيات ميلاً للتوفير وتراجعاً طفيفاً في إنفاق العطلات.',
      },
      {
        number: 55,
        statement:
          'Durch die Vielzahl aktiver Senioren entsteht eine höhere Nachfrage nach Abenteuerreisen in ferne Länder.',
        solution: false,
        question:
          'Sorgen aktive Senioren für einen Boom bei Fern-Abenteuerreisen?',
        answer:
          'Nein, diese Zielgruppe bucht eher komfortable Studien- und Wellnessreisen in Europa, keine anstrengenden Fern-Abenteuer.',
        evidenceQuote:
          'bucht eher komfortable Studien- und Wellnessreisen in Europa, keine anstrengenden Fern-Abenteuer',
        explanationDe:
          'Falsch: Senioren bevorzugen komfortable Reisen statt Fern-Abenteuerreisen.',
        explanationAr:
          'خطأ: يفضل كبار السن الرحلات المريحة والعلاجية في أوروبا لا رحلات المغامرة البعيدة.',
      },
    ],
  },
];

export const B2_TELC_SPEZIAL2_HOEREN_TEIL2_PART1: B2TelcSpezial2HoerenTopic[] =
  TEIL2_SEEDS_PART1.map(buildHoerenTeil2Topic);
