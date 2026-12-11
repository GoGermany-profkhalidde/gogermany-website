import type { B1LesenTeil1Exercise } from '../types/b1LesenTeil1';

export const B1_LESEN_TEIL1_PART3: B1LesenTeil1Exercise[] = [
  {
    id: 'b1-lt1-17-andreas1',
    exerciseNumber: 17,
    code: 'B1-L1-17',
    title: '17 · Andreas 1',
    isFreeForGuests: false,
    recommendedMinutes: 20,
    headings: [
      { key: 'A', text: 'Märchen-Festspiele in Bremen' },
      { key: 'B', text: 'Griechische Botschaft bietet Sprachkurse für Schüler' },
      { key: 'C', text: 'Universitätsstadt wird 300 Jahre' },
      { key: 'D', text: 'Wissenschaft: Von der Körpergröße hängt das Gehalt ab' },
      { key: 'E', text: 'Durch Handel reich geworden' },
      { key: 'F', text: 'Interessante Universitätsstadt mit hoher Lebensqualität' },
      { key: 'G', text: 'Latein in deutschen Schulen wieder beliebter' },
      { key: 'H', text: 'Wer wenig lacht, verdient auch weniger' },
      { key: 'I', text: 'Fremdsprachen: Schüler lernen nur Englisch und Französisch' },
      { key: 'J', text: 'Griechisch wird in deutschen Schulen kaum unterrichtet' },
    ],
    texts: [
      {
        number: 1,
        text: 'In Deutschland lernen nur ganz wenige Schüler Griechisch. Es sind insgesamt nur 0,14 % aller Schüler. Vor 30 Jahren waren es noch 0,48 %. So berichtet die griechische Botschaft in Berlin in ihrem Europabericht. Griechisch wird meistens von Zwölftklässlern als dritte Fremdsprache neben Französisch und Englisch gewählt. Die wenigen Schüler, die Griechisch wählen, haben Verwandte in Griechenland.',
        solution: 'J',
        evidenceQuote:
          'In Deutschland lernen nur ganz wenige Schüler Griechisch. Es sind insgesamt nur 0,14 % aller Schüler.',
        explanationDe:
          'Nur 0,14 % der Schüler in Deutschland lernen Griechisch – das Fach wird kaum unterrichtet (J).',
        explanationAr:
          'يتعلم 0.14% فقط من التلاميذ في ألمانيا اللغة اليونانية، أي أنها نادراً ما تُدرّس في المدارس (J).',
      },
      {
        number: 2,
        text: 'Dem Meer verdankt die Hansestadt Bremen ihre Bedeutung. Bremer Kaufleute und Seefahrer nutzten die günstige geografische Lage, um in aller Welt heimisch zu werden. Seit Generationen haben sie Handel getrieben, sodass Geld in die Stadt floss. Das sieht man der Stadt heute noch an: das Alte Rathaus, das Kaufmannshaus und die historische Innenstadt. Außerdem war Bremen auch immer eine Heimat für Märchen – natürlich für das Märchen der Bremer Stadtmusikanten.',
        solution: 'E',
        evidenceQuote:
          'Seit Generationen haben sie Handel getrieben, sodass Geld in die Stadt floss.',
        explanationDe:
          'Bremen verdankt seinen historischen Reichtum und seine prächtigen Bauten dem jahrhundertelangen Handel (E).',
        explanationAr:
          'تدين مدينة بريمن بثرائها ومكانتها التاريخية للتجارة التي مارسها تجارها وبحارتها عبر الأجيال (E).',
      },
      {
        number: 3,
        text: 'Freiburg, die Hauptstadt des Schwarzwaldes, liegt in einer der sonnigsten Gegenden Deutschlands. Wo es so viel Sonne gibt, da ist auch viel Lebensfreude, und nicht zuletzt gehören auch die badische Küche und der badische Wein zum Besten, was in Deutschland geboten wird. Zum einmaligen Flair der gemütlichen Universitätsstadt trägt auch ihre Lage bei. Frankreich und die Schweiz sind nicht weit entfernt. Die Stadt selbst lockt mit vielen alten Straßen, zahlreichen Museen und Baudenkmälern. Über alles hinaus ragt die große Kirche, die nach 300-jähriger Bauzeit 1513 vollendet wurde.',
        solution: 'F',
        evidenceQuote:
          'Zum einmaligen Flair der gemütlichen Universitätsstadt trägt auch ihre Lage bei.',
        explanationDe:
          'Freiburg wird als sonnige, lebendige Universitätsstadt mit hervorragender Küche, Museen und hoher Lebensqualität beschrieben (F). C ist falsch (300 Jahre war die Bauzeit der Kirche).',
        explanationAr:
          'يصف النص مدينة فرايبورغ كمدينة جامعية جذابة تتمتع بجودة حياة عالية وطقس مشمس ومعالم ثقافية (F).',
      },
      {
        number: 4,
        text: 'In einer wissenschaftlichen Untersuchung hat man erforscht, warum bestimmte Menschen mehr Geld verdienen als andere. Britische Wissenschaftler behaupten, größeren Menschen zahlt der Chef mehr. Im Laufe des vergangenen Jahres haben zwei weitere Untersuchungen festgestellt: Wer wenig lacht oder häufig mit Kollegen trinken geht, verdient mehr. Nur: Nicht lachen und mit Kollegen trinken gehen, das kann man lernen. Aber wachsen?',
        solution: 'D',
        evidenceQuote:
          'Britische Wissenschaftler behaupten, größeren Menschen zahlt der Chef mehr.',
        explanationDe:
          'Laut britischer Studie erhalten größere Menschen ein höheres Gehalt (D). H ist das Gegenteil („wer wenig lacht, verdient mehr“).',
        explanationAr:
          'بحسب الدراسة البريطانية يحصل الأشخاص الأطول قامة على راتب أعلى (D)، بينما الخيار H يعكس ما ورد في النص.',
      },
      {
        number: 5,
        text: 'Das Statistische Bundesamt berichtet, dass in deutschen Schulen allgemein wieder mehr Latein gelernt wird. Allein in Thüringen hat sich die Anzahl in den letzten beiden Jahren verdoppelt. Während der Tiefpunkt bei Latein im vorletzten Jahr erreicht war, wählen zurzeit wieder mehr Schüler Latein als erste Fremdsprache. Als vorteilhaft hat sich offenbar vor allem das wittenbergische Modell erwiesen, das Latein in der fünften Klasse mit einer modernen Fremdsprache (Französisch, Englisch usw.) kombiniert. Allerdings sind hier meist nur drei Stunden für beide Sprachen pro Woche vorgesehen. Das sei bei Weitem zu wenig, kritisieren Lateinlehrer.',
        solution: 'G',
        evidenceQuote:
          'Das Statistische Bundesamt berichtet, dass in deutschen Schulen allgemein wieder mehr Latein gelernt wird.',
        explanationDe:
          'Die Schülerzahlen im Fach Latein steigen an deutschen Schulen wieder spürbar an (G).',
        explanationAr:
          'يفيد مكتب الإحصاء الفيدرالي بأن الإقبال على تعلم اللغة اللاتينية في المدارس الألمانية عاد للارتفاع مجدداً (G).',
      },
    ],
  },
  {
    id: 'b1-lt1-18-thomas',
    exerciseNumber: 18,
    code: 'B1-L1-18',
    title: '18 · Thomas',
    isFreeForGuests: false,
    recommendedMinutes: 20,
    headings: [
      { key: 'A', text: 'Eine Karte - viele Vorteile.' },
      { key: 'B', text: 'Endlich Ferien ohne Kinder.' },
      { key: 'C', text: 'Günstiger Urlaub für Vereinsmitglieder.' },
      { key: 'D', text: 'Meer statt Berge.' },
      { key: 'E', text: 'Neues Wohnprojekt für Alleinerziehende.' },
      { key: 'F', text: 'Reisebüros weltweit vernetzt.' },
      { key: 'G', text: 'Schweizer Seen weiterhin sehr beliebt.' },
      { key: 'H', text: 'Söhne schenken mehr als Töchter.' },
      { key: 'I', text: 'Söhne werden großzügiger beschenkt.' },
      { key: 'J', text: 'Beratung: Wo auch Kinder ihren Spaß haben.' },
    ],
    texts: [
      {
        number: 1,
        text: 'Das fängt ja gut an: Schon im Kinderzimmer werden Jungs bevorzugt - sie bekommen mehr geschenkt als Mädchen. Das ist das Ergebnis einer Untersuchung vom Bundesverband des Spielwaren-Einzelhandels. Bundesweit wurden 6500 Familien nach ihren Schenkgewohnheiten befragt. Fast immer wurden für die Söhne - auch schon im Babyalter - mehr gekauft. Zuständig für die Geschenke sind übrigens meist die Mütter.',
        solution: 'I',
        evidenceQuote:
          'Schon im Kinderzimmer werden Jungs bevorzugt - sie bekommen mehr geschenkt als Mädchen.',
        explanationDe:
          'Die Umfrage zeigt, dass Söhne mehr Geschenke bekommen als Töchter (I – Passiv, nicht H Aktiv).',
        explanationAr:
          'أظهرت الدراسة أن الأبناء الذكور يتلقون هدايا أكثر وأسخى من الفتيات (I).',
      },
      {
        number: 2,
        text: 'In diesem Sommer werden weitere 200 Großstadt-Jugendherbergen auf der ganzen Welt miteinander vernetzt. ICYN heißt das Zauberwort - International Communication Youth Network. Das System wurde speziell für Jugendherbergen entwickelt. Für nur 15 Euro Jahresgebühr kann man mit der ICYN-Karte weltweit nicht nur Übernachtungen in anderen Herbergen reservieren, sondern auch unbegrenzt im Internet surfen, sogar gratis übers Internet telefonieren, Bahn- und Flugtickets bargeldlos buchen sowie günstige Konzerttickets bekommen.',
        solution: 'A',
        evidenceQuote:
          'Für nur 15 Euro Jahresgebühr kann man mit der ICYN-Karte weltweit nicht nur Übernachtungen in anderen Herbergen reservieren, sondern auch unbegrenzt im Internet surfen',
        explanationDe:
          'Die ICYN-Karte bietet Jugendherbergsgästen gegen 15 Euro Jahresgebühr zahlreiche Vorteile weltweit (A).',
        explanationAr:
          'توفر بطاقة ICYN مقابل رسوم سنوية بسيطة مزايا متعددة عالمياً للحجز والإنترنت والتذاكر (A).',
      },
      {
        number: 3,
        text: 'Ob zu Hause, irgendwo in der Schweiz oder im Ausland: Ferien mit Kindern wollen gut geplant sein. Wo gibt es denn Orte, wo Kinder noch Abenteuer erleben, Hotels oder Wohnungen, in denen sie sich wohl fühlen, wo aber gleichzeitig auch die Eltern auf ihre Rechnung kommen? Ruth Michaela Richter gibt Tipps, verrät Adressen und zeigt Beispiele. Damit werden sogar Städtereisen oder Schlossferien in England interessant.',
        solution: 'J',
        evidenceQuote:
          'Ruth Michaela Richter gibt Tipps, verrät Adressen und zeigt Beispiele.',
        explanationDe:
          'Die Autorin gibt praktische Beratung und Tipps für Familienurlaub, bei dem auch Kinder Spaß haben (J).',
        explanationAr:
          'تقدم الكاتبة نصائح وعناوين وإرشادات لتخطيط إجازات ممتعة للأطفال والآباء معاً (J).',
      },
      {
        number: 4,
        text: 'Die Sehnsucht nach dem Meer ist in der Schweiz groß, vor allem bei der jüngeren Generation. Ein Drittel der Schweizerinnen und Schweizer würde nach einer Umfrage im Tausch für eine Meeresküste die Hälfte der Berge hergeben. Die Zeitschrift mare ließ über 1000 Personen in der Schweiz nach ihrem Verhältnis zum Meer befragen. Rund 42 Prozent der 15- bis 34-Jährigen würden - treu dem Motto der Jugendbewegung der 80er Jahre: Nieder mit den Alpen, freie Sicht aufs Mittelmeer - den Tausch eingehen. In der Deutschschweiz könnten sich nur 29 Prozent von den Bergen trennen, in der Romandie sind es 37 und im Tessin 43 Prozent.',
        solution: 'D',
        evidenceQuote:
          'Ein Drittel der Schweizerinnen und Schweizer würde nach einer Umfrage im Tausch für eine Meeresküste die Hälfte der Berge hergeben.',
        explanationDe:
          'Viele Schweizer, besonders jüngere, würden einen Teil der Berge gern gegen das Meer eintauschen (D).',
        explanationAr:
          'يبدي الكثير من السويسريين رغبة في استبدال جزء من الجبال بساحل بحري: البحر بدلاً من الجبال (D).',
      },
      {
        number: 5,
        text: 'Ob für die traditionelle Familie oder für Alleinerziehende: Der Verein für Familienherbergen in Gelsenkirchen bietet schon seit Jahren preisgünstige Ferien. Über 1100 Zimmer und Wohnungen - auch für das kleine Portemonnaie - stehen zwischen Nordsee und Sizilien den Mitgliedern im neuen Katalog zur Auswahl. Nichtmitglieder erhalten diesen Katalog gegen eine Gebühr von 5 Euro. Infos: Telefon 061/981 25 25 oder www.ferienwohnung.ch',
        solution: 'C',
        evidenceQuote:
          'Der Verein für Familienherbergen in Gelsenkirchen bietet schon seit Jahren preisgünstige Ferien. Über 1100 Zimmer und Wohnungen - auch für das kleine Portemonnaie - stehen zwischen Nordsee und Sizilien den Mitgliedern im neuen Katalog zur Auswahl.',
        explanationDe:
          'Der Verein für Familienherbergen vermittelt seinen Mitgliedern preisgünstige Urlaubsunterkünfte (C).',
        explanationAr:
          'توفر جمعية بيوت العائلات عطلات وإقامات بأسعار مناسبة لأعضائها بين بحر الشمال وصقلية (C).',
      },
    ],
  },
  {
    id: 'b1-lt1-19-paul',
    exerciseNumber: 19,
    code: 'B1-L1-19',
    title: '19 · Paul',
    isFreeForGuests: false,
    recommendedMinutes: 20,
    headings: [
      { key: 'A', text: 'Neue Untersuchung über Familien in der Schweiz' },
      { key: 'B', text: 'Ein Jahr preiswert reisen' },
      { key: 'C', text: 'Buchtipp: Ausflüge für Familien' },
      { key: 'D', text: 'Bahnfahren im nächsten Jahr um 25 % teurer!' },
      { key: 'E', text: 'Ein Unternehmen mit vielen beruflichen Möglichkeiten' },
      { key: 'F', text: 'Neue Kindersendung im Fernsehen' },
      { key: 'G', text: 'Der Film soll echt sein: Schweizer Filmteam in Indien' },
      { key: 'H', text: 'Wie man im Zug Leute kennenlernt' },
      { key: 'I', text: 'Jeden Tag ein Stück Wirklichkeit im Fernsehen' },
      { key: 'J', text: 'Filmaufnahmen im Berner Oberland' },
    ],
    texts: [
      {
        number: 1,
        text: 'Immer wieder drehen indische Regisseure Szenen ihrer Kinofilme in den Schweizer Bergen. Warum nehmen sie die Strapazen und hohen Kosten einer solch langen Reise auf sich? Das Hamburger Abendblatt begleitete eines dieser Filmteams auf dem Drehplatz im idyllischen Berner Oberland und erhielt spannende und heitere Antworten.',
        solution: 'J',
        evidenceQuote:
          'Das Hamburger Abendblatt begleitete eines dieser Filmteams auf dem Drehplatz im idyllischen Berner Oberland',
        explanationDe:
          'Indische Filmteams drehen im Berner Oberland in der Schweiz (J) – G vertauscht Indien und die Schweiz.',
        explanationAr:
          'يتحدث النص عن تصوير مشاهد أفلام سينمائية هندية في منطقة بيرنر أوبرلاند السويسرية (J).',
      },
      {
        number: 2,
        text: 'KIDTOURS – Ferien mit Kindern ist ein praktischer Ausflugsführer für Familien: mit 1.000 Tipps, Tricks und Ideen für jeden Geschmack, jedes Alter und jedes Budget. Das übersichtliche, hübsch illustrierte Nachschlagewerk erhalten Sie für 19,50 € im Buchhandel oder direkt beim Werd Verlag, www.werd.net.',
        solution: 'C',
        evidenceQuote:
          'KIDTOURS – Ferien mit Kindern ist ein praktischer Ausflugsführer für Familien',
        explanationDe:
          'Das Buch „KIDTOURS“ ist ein praktischer Ausflugsführer mit 1.000 Ideen für Familien (C).',
        explanationAr:
          'يعرض النص ترشيحاً لكتاب عملي يضم 1000 نصيحة وفكرة لرحلات ونزهات العائلات مع الأطفال (C).',
      },
      {
        number: 3,
        text: 'Das Halbtax-Abo ist Ihr Schlüssel zu günstigen Reisen mit Bahn, Bus und Schiff und präsentiert sich im praktischen Kreditkartenformat. Schon beim Abo selbst können Sie zünftig sparen: Für ein Jahr „halbtaxeln“ bezahlen Sie 150 Schweizer Franken. Und das ist noch nicht alles: Mit dem Halbtax-Abo sind Sie gut informiert. Zweimal jährlich erhalten Sie das Kundenmagazin mit vielen Reiseideen und exklusiven Reiseangeboten. Mit Ihrem Halbtax-Abo erhalten Sie 25 % Preisnachlass auf Zugfahrten von der Schweiz nach Deutschland und Österreich, wenn Sie Ihre Fahrkarte in der Schweiz kaufen. SBB CFF FFS – Schweizerische Bundesbahnen',
        solution: 'B',
        evidenceQuote:
          'Das Halbtax-Abo ist Ihr Schlüssel zu günstigen Reisen mit Bahn, Bus und Schiff',
        explanationDe:
          'Mit dem einjährigen Halbtax-Abo reist man günstig mit Bahn, Bus und Schiff (B) – D ist falsch (es gibt 25 % Rabatt, nicht Teuerung).',
        explanationAr:
          'تتيح بطاقة الاشتراك السنوي «Halbtax» السفر بأسعار مخفضة طوال عام كامل بالقطار والحافلة والسفينة (B).',
      },
      {
        number: 4,
        text: 'Dokumentarfilm und Seifenoper zusammen heißt Doku-Soap, stammt aus England und macht sich seit Jahren auch auf deutschen TV-Kanälen breit. Vor allem Privatsender haben sich als erfolgreiche Doku-Soap-Sender etabliert. In vielen TV-Serien kann man das wirkliche Leben von Menschen verfolgen und mit ihnen mitleben. Zurzeit besonders erfolgreich: die Sendung „Tausche Familie“, die täglich um 18 Uhr viele Zuschauer vor den Fernseher lockt.',
        solution: 'I',
        evidenceQuote:
          'In vielen TV-Serien kann man das wirkliche Leben von Menschen verfolgen und mit ihnen mitleben. Zurzeit besonders erfolgreich: die Sendung „Tausche Familie“, die täglich um 18 Uhr viele Zuschauer vor den Fernseher lockt.',
        explanationDe:
          'Tägliche Doku-Soaps im Fernsehen zeigen Ausschnitte aus dem wirklichen Leben der Menschen (I).',
        explanationAr:
          'تعرض مسلسلات «Doku-Soap» التلفزيونية يومياً جانباً من الحياة الواقعية للناس (I).',
      },
      {
        number: 5,
        text: 'Wir wollen dir bei der Berufswahl helfen: Die Deutsche Bahn – ein Unternehmen mit Zukunft. Viele Berufe ändern sich im Laufe der Zeit, genauso wie die Interessen im Leben. Und trotzdem gibt es Neigungen und Fähigkeiten, die du lange Zeit in deinem Leben behalten wirst. So zum Beispiel die Freude am Kontakt mit Menschen. Oder die Begeisterung für fremde Sprachen. Oder das Arbeiten in der freien Natur und im Team. Oder das Interesse an Technik und die Freude am Handwerk. Je nachdem, wofür du dich interessierst, kannst du bei der Deutschen Bahn aus insgesamt 15 Lehrberufen wählen. Um die richtige Entscheidung zu treffen, lohnt es sich, sich gründlich zu informieren, zum Beispiel auf unserer Website www.bahn.de.',
        solution: 'E',
        evidenceQuote:
          'Je nachdem, wofür du dich interessierst, kannst du bei der Deutschen Bahn aus insgesamt 15 Lehrberufen wählen.',
        explanationDe:
          'Die Deutsche Bahn wirbt mit 15 verschiedenen Ausbildungsberufen als Unternehmen mit vielfältigen Perspektiven (E).',
        explanationAr:
          'تقدم شركة السكك الحديدية الألمانية 15 مهنة تدريبية متنوعة، مما يجعلها شركة بفرص مهنية عديدة (E).',
      },
    ],
  },
  {
    id: 'b1-lt1-20-viktor',
    exerciseNumber: 20,
    code: 'B1-L1-20',
    title: '20 · Viktor',
    isFreeForGuests: false,
    recommendedMinutes: 20,
    headings: [
      { key: 'A', text: 'Nur wenige lesen im Zug' },
      { key: 'B', text: 'Bahnfahren bei älteren Menschen immer beliebter' },
      { key: 'C', text: 'Per Internet leichter ans Ziel' },
      { key: 'D', text: 'Männer fahren besser' },
      { key: 'E', text: 'Hilfe beim Reisen mit der Bahn' },
      { key: 'F', text: 'Frauen finden den richtigen Weg' },
      { key: 'G', text: 'Neuer Deutschkurs in Solothurn' },
      { key: 'H', text: 'Jetzt wird auch im Zug gelernt' },
      { key: 'I', text: 'Lesen im Zug ist beliebt' },
      { key: 'J', text: 'Neue Verkehrsregeln für Autofahrer' },
    ],
    texts: [
      {
        number: 1,
        text: 'Frauen kommen genauso gut an ihr Ziel wie Männer, sie geben nur nicht so damit an. Das ergab eine Studie der Eberhard Karls Universität Tübingen mit 600 Testpersonen. Frauen finden sich genauso gut zurecht wie Männer. Wenn Frauen allein unterwegs sind, fragen sie öfter nach dem Weg und freuen sich, wenn ihnen andere helfen. Die Tübinger Forscher nennen das ein kommunikatives Orientierungsmodell. Männer dagegen verfahren sich lieber dreimal, als einmal um Hilfe zu bitten. Dabei spielt offensichtlich die Erziehung eine Rolle.',
        solution: 'F',
        evidenceQuote:
          'Frauen kommen genauso gut an ihr Ziel wie Männer, sie geben nur nicht so damit an.',
        explanationDe:
          'Die Studie der Universität Tübingen belegt, dass Frauen sich genauso gut orientieren und den richtigen Weg finden (F).',
        explanationAr:
          'تثبت دراسة جامعة توبنغن أن النساء يجدن الطريق الصحيح بكفاءة تساوي الرجال ويصلن إلى وجهتهن بنجاح (F).',
      },
      {
        number: 2,
        text: 'Bahnfahren ist entspannend und lädt zum Lesen ein. Deswegen liest auch etwa die Hälfte aller Reisenden während ihrer Bahnfahrt. Frauen sind dabei lesefreudiger als Männer: 63 Prozent von ihnen steigen mit einem Buch in den Zug. Wer länger unterwegs ist, verbringt im Durchschnitt etwa eine Stunde und 28 Minuten mit dem Lesen eines Buches oder einer Zeitung. Ein Zehntel aller Bahnreisenden gesteht, keine Bücher zu lesen. Dies sind die wesentlichen Ergebnisse einer Studie der Stiftung Lesen in Zusammenarbeit mit der Deutschen Bahn.',
        solution: 'I',
        evidenceQuote:
          'Bahnfahren ist entspannend und lädt zum Lesen ein. Deswegen liest auch etwa die Hälfte aller Reisenden während ihrer Bahnfahrt.',
        explanationDe:
          'Rund die Hälfte aller Bahnreisenden liest während der Fahrt – Lesen im Zug ist sehr beliebt (I, nicht A).',
        explanationAr:
          'نحو نصف مسافري القطارات يقرؤون أثناء الرحلة، مما يوضح أن القراءة في القطار محبوبة جداً (I).',
      },
      {
        number: 3,
        text: 'Der frühere Verein junger Mädchen heißt nun Compagna und hat sich zu einem modernen gemeinnützigen Dienstleistungsbetrieb gewandelt. Das wichtigste Ziel des Vereins ist es weiterhin, Menschen zu begleiten. Diese Dienstleistung richtet sich vor allem an Menschen, die auf Hilfe angewiesen sind: alleinreisende Kinder, alte und behinderte Menschen. Die Reisenden werden am Ausgangsbahnhof abgeholt und mit öffentlichen Verkehrsmitteln bis zum Zielort begleitet.',
        solution: 'E',
        evidenceQuote:
          'Die Reisenden werden am Ausgangsbahnhof abgeholt und mit öffentlichen Verkehrsmitteln bis zum Zielort begleitet.',
        explanationDe:
          'Der Verein Compagna begleitet hilfebedürftige Reisende am Bahnhof und während der Bahnfahrt bis ans Ziel (E).',
        explanationAr:
          'تقدم جمعية «Compagna» خدمة مرافقة ومساعدة للمسافرين بالقطار والمواصلات العامة من محطة الانطلاق حتى الوصول (E).',
      },
      {
        number: 4,
        text: 'Christine Zumstein, Leiterin der Volkshochschule Solothurn (VHS), ist begeistert: Super gelaufen seien die Kurse, die die VHS in den Morgenzügen des letzten Quartals angeboten habe. Weil sich das Pilotprojekt von VHS und RBS auf der Strecke Solothurn–Bern bestens bewährt hat, sollen künftig auch Pendlerinnen und Pendler in umgekehrter Richtung die Möglichkeit erhalten, während der Bahnfahrt Sprachen zu lernen. In den Zügen ab Bern werden unter anderem ein Kurs in neuer Rechtschreibung sowie Englisch, Italienisch und Französisch angeboten.',
        solution: 'H',
        evidenceQuote:
          'sollen künftig auch Pendlerinnen und Pendler in umgekehrter Richtung die Möglichkeit erhalten, während der Bahnfahrt Sprachen zu lernen.',
        explanationDe:
          'Pendler können während der Zugfahrt zwischen Solothurn und Bern Sprach- und Rechtschreibkurse besuchen (H).',
        explanationAr:
          'يتيح المشروع المشترك للركاب تعلم اللغات والإملاء مباشرة أثناء رحلة القطار (H).',
      },
      {
        number: 5,
        text: 'Sie sind in der Schweiz zu einem Fest eingeladen, aber auf der Einladung steht nur die Adresse? Kein Problem, auch ohne Auto: Seit einiger Zeit hat der Internet-Fahrplan der Schweizerischen Bundesbahnen unter www.sbb.ch einen großen Bruder. Bisher konnte man nur Verbindungen von Bahnhof zu Bahnhof oder von Haltestelle zu Haltestelle abfragen. Neuerdings ist das auch für den Weg von einer Adresse zu einer anderen möglich. Der elektronische Fahrplan führt Sie automatisch zu der Haltestelle des öffentlichen Verkehrs, die der Zieladresse am nächsten liegt. Das ist mit einem Verkehrsleitsystem für Autos vergleichbar, das Sie allerdings auch einmal in der falschen Richtung durch Einbahnstraßen führen kann. Beim öffentlichen Verkehr kommt das glücklicherweise nicht vor.',
        solution: 'C',
        evidenceQuote:
          'Der elektronische Fahrplan führt Sie automatisch zu der Haltestelle des öffentlichen Verkehrs, die der Zieladresse am nächsten liegt.',
        explanationDe:
          'Mit dem erweiterten Online-Fahrplan auf sbb.ch findet man nun bequem von Adresse zu Adresse ans Ziel (C).',
        explanationAr:
          'يساعد جدول الرحلات الإلكتروني عبر الإنترنت في الوصول بسهولة من عنوان إلى آخر عبر المواصلات العامة (C).',
      },
    ],
  },
  {
    id: 'b1-lt1-21-alex-und-cora',
    exerciseNumber: 21,
    code: 'B1-L1-21',
    title: '21 · Alex und Cora',
    isFreeForGuests: false,
    recommendedMinutes: 20,
    headings: [
      { key: 'A', text: 'Eltern trotz Kritik mit der Schule zufrieden' },
      { key: 'B', text: 'Elektromobilität für Angestellte' },
      { key: 'C', text: 'STÄRKUNG VON BUS UND BAHN' },
      { key: 'D', text: 'Schule und Umweltschutz' },
      { key: 'E', text: 'Bald keine Firmenwagen mehr?' },
      { key: 'F', text: 'Ticketpreise bei der Bahn' },
      { key: 'G', text: 'Lehrerberuf wird immer attraktiver' },
      { key: 'H', text: 'Engagement für die Natur' },
      { key: 'I', text: 'Preissenkungen bei Bus, Straßenbahn und U-Bahn!' },
      { key: 'J', text: 'ZU WENIG LEHRER – STADT REAGIERT' },
    ],
    texts: [
      {
        number: 1,
        text: 'Sie haben Mitarbeiter, die gern mit dem Fahrrad zur Arbeit kommen? Warum dann nicht mehr E-Bikes leasen statt nur teure Firmenwagen? Gerade in Städten kommt man mit einem E-Bike schneller und bequemer ans Ziel als mit dem Auto. Und Parkplatzprobleme gibt es auch nicht. Sie fördern zudem die Gesundheit Ihrer Mitarbeiter und schonen die Umwelt, und dabei können Sie noch Steuern sparen. Bei der BikeLeasing GmbH bekommen Sie Angebote, die zu Ihnen passen. Melden Sie sich bei uns an, und wir kümmern uns um den Rest.',
        solution: 'B',
        evidenceQuote:
          'Warum dann nicht mehr E-Bikes leasen statt nur teure Firmenwagen?',
        explanationDe:
          'Ein Leasing-Anbieter empfiehlt Firmen, ihren Mitarbeitern E-Bikes (Elektromobilität) anzubieten (B).',
        explanationAr:
          'تقترح الشركة على أصحاب العمل توفير دراجات كهربائية للموظفين بدلاً من سيارات الشركة فقط (B).',
      },
      {
        number: 2,
        text: 'Die Bahn erhöht dieses Jahr die Ticketpreise nicht. Dies soll die Bahn attraktiver machen, sodass mehr Menschen die Züge nutzen. Ob dies wirklich erfolgreich ist, bestreiten manche Experten. Sie argumentieren, dass das Auto in Deutschland zu beliebt ist. Günstiger werden außerdem die Tickets im öffentlichen Nahverkehr, weil dann nicht mehr so viele Berufstätige mit dem Auto zur Arbeit fahren. Ob diese Maßnahmen wirklich erfolgreich sind, wird sich zeigen. Experten sind sich einig: Ein Schritt in die richtige Richtung!',
        solution: 'F',
        evidenceQuote:
          'Die Bahn erhöht dieses Jahr die Ticketpreise nicht. Dies soll die Bahn attraktiver machen, sodass mehr Menschen die Züge nutzen.',
        explanationDe:
          'Der Text behandelt die stabilen Ticketpreise bei der Bahn sowie vergünstigte Nahverkehrstickets (F).',
        explanationAr:
          'يناقش النص أسعار تذاكر القطار وتجميد زيادتها هذا العام لجعل القطار أكثر جاذبية للركاب (F).',
      },
      {
        number: 3,
        text: 'Vergangenen Monat wurden etwa tausend Eltern von der Stiftung Schulqualität befragt, ob sie mit der Schule ihrer Kinder zufrieden sind. Dabei sagten 80 %, dass die Schule gut oder sogar sehr gut sei. Und das, obwohl nur 40 % der Eltern denken, dass die Kinder in der Schule auf den Beruf vorbereitet werden. Die Schülerinnen und Schüler sollten mehr über Ökonomie lernen. Außerdem sagten über 60 %, dass das Thema Umweltschutz im Unterricht eine größere Rolle spielen sollte.',
        solution: 'A',
        evidenceQuote:
          'Dabei sagten 80 %, dass die Schule gut oder sogar sehr gut sei. Und das, obwohl nur 40 % der Eltern denken, dass die Kinder in der Schule auf den Beruf vorbereitet werden.',
        explanationDe:
          '80 % der Eltern bewerten die Schule positiv, obwohl sie bei Berufsvorbereitung und Umweltschutz Kritik äußern (A).',
        explanationAr:
          'أبدى 80% من أولياء الأمور رضاهم عن المدرسة رغم بعض الانتقادات المتعلقة بالإعداد المهني والبيئة (A).',
      },
      {
        number: 4,
        text: 'Berlin. In der Hauptstadt herrscht weiterhin Lehrermangel: Tausende Lehrkräfte fehlen. Mittlerweile unterrichten sogar schon Studierende die Schülerinnen und Schüler der Hauptstadt, weil sich nicht genügend ausgebildete Lehrkräfte finden. Die Unterrichtsqualität leidet stark. Daher plant der Berliner Senat eine Werbekampagne, um den Lehrerberuf attraktiver zu gestalten. Dabei sollen auch Menschen in anderen Berufen angesprochen werden, die ein fachliches Studium mitbringen. Außerdem denkt man über eine Erhöhung der Gehälter für Lehrerinnen und Lehrer nach.',
        solution: 'J',
        evidenceQuote:
          'In der Hauptstadt herrscht weiterhin Lehrermangel: Tausende Lehrkräfte fehlen.',
        explanationDe:
          'Wegen des akuten Lehrermangels plant der Berliner Senat eine Werbekampagne, Quereinsteiger-Programme und höhere Gehälter (J).',
        explanationAr:
          'تعاني برلين من نقص حاد في المعلمين، ولذلك يتحرك مجلس المدينة بحملات توظيف وخطط لرفع الرواتب (J).',
      },
      {
        number: 5,
        text: 'NaturVerband ist der größte Umweltverband in Deutschland. Er engagiert sich für Umwelt- und Tierschutz. Sie wollen sich auch aktiv gegen Umweltverschmutzung einsetzen? Sie wollen sich für mehr Naturschutz engagieren? Dann sind Sie bei uns richtig. Wir haben regelmäßige Treffen und führen Informationsveranstaltungen zu verschiedenen aktuellen Themen durch, außerdem gibt es eine monatliche Mitgliederzeitschrift. Melden Sie sich einfach bei uns.',
        solution: 'H',
        evidenceQuote:
          'Sie wollen sich für mehr Naturschutz engagieren? Dann sind Sie bei uns richtig.',
        explanationDe:
          'Der NaturVerband lädt Interessierte ein, sich aktiv für Natur-, Umwelt- und Tierschutz zu engagieren (H).',
        explanationAr:
          'يدعو أكبر اتحاد بيئي في ألمانيا المهتمين للمشاركة والعمل التطوعي في حماية الطبيعة والحيوان (H).',
      },
    ],
  },
  {
    id: 'b1-lt1-22-karla',
    exerciseNumber: 22,
    code: 'B1-L1-22',
    title: '22 · Karla',
    isFreeForGuests: false,
    recommendedMinutes: 20,
    headings: [
      { key: 'A', text: 'Autofahrer schlafen schlechter' },
      { key: 'B', text: 'Dieses Getränk bei Hitze vermeiden' },
      { key: 'C', text: 'Genuss, der uns gut tut' },
      { key: 'D', text: 'Kaffee hat keinen Einfluss auf die Gesundheit' },
      { key: 'E', text: 'Kaffeekonsum steigt auf sechs Tassen täglich' },
      { key: 'F', text: 'Leichter Schlaf bei heller Nacht' },
      { key: 'G', text: 'Mehr trinken bei starker Hitze' },
      { key: 'H', text: 'Stress auf dem Arbeitsweg führt zu Schlafmangel' },
      { key: 'I', text: 'Wenn Genussmittel gefährlich werden' },
      { key: 'J', text: 'Wissenschaftler empfehlen Mittagsschlaf' },
    ],
    texts: [
      {
        number: 1,
        text: 'Schätzungen zufolge werden weltweit täglich etwa drei Milliarden Tassen Kaffee getrunken. Viele Menschen benötigen das Koffein, um wach in den Tag zu starten. Aber ab einer bestimmten Menge kann Koffein zu einem erhöhten Blutdruck führen. Laut Wissenschaftlern gilt dieser als einer der wichtigsten Risikofaktoren für Herz-Kreislauf-Erkrankungen. Sie stellten fest: Bei mehr als sechs Tassen Kaffee pro Tag nimmt das Risiko für Herzerkrankungen um bis zu 22 Prozent zu.',
        solution: 'I',
        evidenceQuote:
          'Aber ab einer bestimmten Menge kann Koffein zu einem erhöhten Blutdruck führen. Laut Wissenschaftlern gilt dieser als einer der wichtigsten Risikofaktoren für Herz-Kreislauf-Erkrankungen.',
        explanationDe:
          'Zu viel Kaffee (mehr als sechs Tassen täglich) erhöht Blutdruck und Herzrisiko – das Genussmittel wird dann gefährlich (I).',
        explanationAr:
          'الإفراط في شرب القهوة (أكثر من 6 أكواب يومياً) يرفع ضغط الدم وخطر أمراض القلب، فيصبح المنبّه خطراً على الصحة (I).',
      },
      {
        number: 2,
        text: 'Um den Kreislauf in Schwung zu bringen, trinken viele Menschen Kaffee, vor allem wenn sie mehrere Stunden arbeiten und sich konzentrieren müssen. Diese anregende Wirkung des Koffeins hält aber nicht sehr lange an, denn die Müdigkeit kehrt anschließend zurück. Vor allem bei hohen Temperaturen sollte man nicht zu viel Kaffee trinken, weil einen das noch mehr ins Schwitzen bringt.',
        solution: 'B',
        evidenceQuote:
          'Vor allem bei hohen Temperaturen sollte man nicht zu viel Kaffee trinken, weil einen das noch mehr ins Schwitzen bringt.',
        explanationDe:
          'Bei starker Hitze sollte man Kaffee meiden bzw. nicht zu viel davon trinken, da er das Schwitzen verstärkt (B).',
        explanationAr:
          'يُنصح بتجنب الإكثار من شرب القهوة في درجات الحرارة العالية لأنها تزيد من التعرق (B).',
      },
      {
        number: 3,
        text: 'Wer eine neue Arbeitsstelle sucht, sollte sich über Folgendes im Klaren sein: Berufliches Pendeln wird oftmals als anstrengend angesehen. Eine gesundheitliche Belastung für viele Pendler ist zu wenig Schlaf. Wer nicht genug schläft, wird oft müde und unkonzentriert. Gründe für Schlafstörungen können auch die vielen Alltagsprobleme von Pendlern sein: Verspätungen, Staus, Baustellen oder einfach nur viel Verkehr.',
        solution: 'H',
        evidenceQuote:
          'Eine gesundheitliche Belastung für viele Pendler ist zu wenig Schlaf.',
        explanationDe:
          'Verspätungen, Staus und Verkehr auf dem Arbeitsweg belasten Pendler und führen zu Schlafmangel (H).',
        explanationAr:
          'التوتر اليومي أثناء التنقل إلى العمل بسبب الازدحام والتأخيرات يسبب قلة النوم واضطراباته لدى الموظفين (H).',
      },
      {
        number: 4,
        text: 'Ist der Vollmond daran schuld, dass wir nachts schlecht schlafen? Bisher konnte noch keine Studie zu 100 Prozent beweisen, dass der Vollmond wirklich zu Schlafstörungen führt. Allerdings vermutet man, dass die Qualität des Schlafes bei manchen Menschen durch die Helligkeit des Vollmondes leidet. Allein die Erwartung, in einer Vollmondnacht schlechter zu schlafen, kann diesen Effekt auslösen. Deshalb raten Schlafforscher sensiblen Menschen dazu, das Schlafzimmer abzudunkeln.',
        solution: 'F',
        evidenceQuote:
          'Allerdings vermutet man, dass die Qualität des Schlafes bei manchen Menschen durch die Helligkeit des Vollmondes leidet.',
        explanationDe:
          'Die Helligkeit einer Vollmondnacht kann die Schlafqualität beeinträchtigen, weshalb Abdunkeln hilft (F).',
        explanationAr:
          'قد يؤدي سطوع البدر في الليالي المضيئة إلى نوم خفيف وأقل جودة، لذا ينصح الخبراء بتعتيم غرفة النوم (F).',
      },
      {
        number: 5,
        text: 'Kann Kaffeetrinken doch gesund sein? Wenn man englischen Studien glaubt, gibt es mehr gesundheitliche Vorteile als Nachteile – eine gute Nachricht für regelmäßige Kaffeegenießer. Den größten positiven Effekt sollen diejenigen erreichen, die drei bis vier Tassen Kaffee am Tag trinken. Laut Forschern soll das Kaffeetrinken das Risiko für bestimmte Krankheiten senken, zum Beispiel für Krebserkrankungen. Auf den Kreislauf soll dieses beliebte Getränk keine negativen Auswirkungen haben.',
        solution: 'C',
        evidenceQuote:
          'Wenn man englischen Studien glaubt, gibt es mehr gesundheitliche Vorteile als Nachteile – eine gute Nachricht für regelmäßige Kaffeegenießer.',
        explanationDe:
          'Laut englischen Studien überwiegen beim maßvollen Kaffeegenuss (3–4 Tassen) die gesundheitlichen Vorteile (C).',
        explanationAr:
          'تشير الدراسات الإنجليزية إلى أن شرب القهوة باعتدال (3–4 أكواب) له فوائد صحية تفوق أضراره (C).',
      },
    ],
  },
  {
    id: 'b1-lt1-23-moritz',
    exerciseNumber: 23,
    code: 'B1-L1-23',
    title: '23 · Moritz',
    isFreeForGuests: false,
    recommendedMinutes: 20,
    headings: [
      { key: 'A', text: 'Bürgermeister eröffnet Weihnachtsmarkt' },
      { key: 'B', text: 'Glasflaschen nicht so gut wie gedacht' },
      { key: 'C', text: 'Innenstadt mit Christbäumen geschmückt' },
      { key: 'D', text: 'Laufend die Welt vom Müll befreien' },
      { key: 'E', text: 'Mit der eigenen Dose in den Supermarkt' },
      { key: 'F', text: 'Neue Sportart aus Schweden' },
      { key: 'G', text: 'Plastikflaschen immer beliebter' },
      { key: 'H', text: 'Regionale Produkte im Supermarkt' },
      { key: 'I', text: 'Supermarkt setzt auf Plastik' },
      { key: 'J', text: 'Weihnachtsmarkt für Kunst-Begeisterte' },
    ],
    texts: [
      {
        number: 1,
        text: 'Man muss auch mal mutig sein! Das dachte sich Jannik. Was ist daran so mutig? Seit drei Jahren kauft er regelmäßig in einem Unverpackt-Laden ein. „Dabei spare ich nicht nur eine Menge Plastik“, sagt er. „Auch an der Frische der Produkte merkt man einen Unterschied. Die Schokolade bei uns ist immer knackiger als im Supermarkt.“ Offenbar sind Unverpackt-Läden gerade im Trend. Das merkt man auch daran, dass in den letzten zwei Jahren doppelt so viele Läden eröffnet haben. Doch es funktioniert: Die Kundinnen und Kunden geben mehr aus, weil es der Umwelt guttut.',
        solution: 'E',
        evidenceQuote:
          'Seit drei Jahren kauft er regelmäßig in einem Unverpackt-Laden ein. „Dabei spare ich nicht nur eine Menge Plastik“, sagt er.',
        explanationDe:
          'In Unverpackt-Läden kaufen Kunden plastikfrei in mitgebrachten Behältern/Dosen ein – ein wachsender Umwelttrend (E).',
        explanationAr:
          'تنتشر المتاجر الخالية من التغليف حيث يتسوق الزبائن بعبواتهم الخاصة لتقليل النفايات البلاستيكية (E).',
      },
      {
        number: 2,
        text: 'Warum nicht das Angenehme mit dem Nützlichen verbinden? „Umweltschutz fängt mit kleinen Schritten an. Ich fahre jetzt seit Monaten mit meinem Rad zur Arbeit. Da tue ich etwas für mich, aber auch für die Umwelt“, sagt Lea. Seit ihrem Auslandssemester in Schweden ist sie überzeugt: „Dort ist Umweltschutz ganz selbstverständlich. Warum kann man nicht auch hier sein Hobby mit dem Umweltschutz verbinden?“',
        solution: 'D',
        evidenceQuote:
          'Warum kann man nicht auch hier sein Hobby mit dem Umweltschutz verbinden?',
        explanationDe:
          'Bewegung und Hobby werden direkt mit praktischem Umweltschutz im Alltag verbunden – nach dem offiziellen Lösungsschlüssel passt D.',
        explanationAr:
          'يربط النص بين ممارسة الهواية والنشاط اليومي وحماية البيئة بخطوات عملية، ويطابق مفتاح الحل الرسمي الخيار D.',
      },
      {
        number: 3,
        text: 'Wir merken deutlich, dass Getränke in Glasflaschen wieder beliebter werden, besonders Mineralwasser, berichtet Jürgen Fischer auf der Getränkemesse in Düsseldorf. Auch die Verkaufszahlen bestätigen diesen Trend. Dabei sind Glasflaschen nicht unbedingt besser für die Umwelt als Plastikflaschen. Der Grund ist unter anderem, dass Milch in Glasflaschen im Durchschnitt 721 Kilometer transportiert werden muss, bevor sie beim Verbraucher ankommt.',
        solution: 'B',
        evidenceQuote:
          'Dabei sind Glasflaschen nicht unbedingt besser für die Umwelt als Plastikflaschen.',
        explanationDe:
          'Trotz steigender Beliebtheit schneiden Glasflaschen wegen langer Transportwege ökologisch nicht automatisch besser ab als Plastik (B).',
        explanationAr:
          'رغم عودة شعبية القوارير الزجاجية، إلا أنها ليست بالضرورة أفضل للبيئة بسبب مسافات النقل الطويلة (B).',
      },
      {
        number: 4,
        text: 'Am 25. November beginnt wieder der Frankfurter Weihnachtsmarkt. Los geht es um 17:05 Uhr mit einem Glockenspiel von der Nikolaikirche. Danach gibt es eine Rede des Bürgermeisters. „Es ist für mich immer etwas ganz Besonderes, den Weihnachtsbaum mit seinen 6500 Lichtern zu sehen“, erzählt dieser der Frankfurter Rundschau. 700 Sterne sollen den Bavaria verschönern. Das hr-Roche-Abendprogramm sorgt mit Weihnachtsliedern für gemütliche Stimmung.',
        solution: 'A',
        evidenceQuote:
          'Am 25. November beginnt wieder der Frankfurter Weihnachtsmarkt. Los geht es um 17:05 Uhr mit einem Glockenspiel von der Nikolaikirche. Danach gibt es eine Rede des Bürgermeisters.',
        explanationDe:
          'Der Frankfurter Weihnachtsmarkt startet mit Glockenspiel und einer Eröffnungsrede des Bürgermeisters (A).',
        explanationAr:
          'يفتتح رئيس البلدية سوق عيد الميلاد في فرانكفورت بكلمة رسمية بعد قرع الأجراس (A).',
      },
      {
        number: 5,
        text: 'Ein Spaziergang in der Regensburger Altstadt ist in der Weihnachtszeit besonders schön. Im Schatten des Alten Rathauses lädt der Lucrezia-Markt zum Träumen ein. Suchen Sie noch ein besonderes Geschenk? Dann sind Sie dort genau richtig, denn Handwerker produzieren und verkaufen ihre Produkte aus Metall, Glas oder Holz. Kreativen wird eine Bühne für Musik und Theater geboten. Außerdem gibt es heißen Apfelsaft aus der Region.',
        solution: 'J',
        evidenceQuote:
          'denn Handwerker produzieren und verkaufen ihre Produkte aus Metall, Glas oder Holz. Kreativen wird eine Bühne für Musik und Theater geboten.',
        explanationDe:
          'Der Lucrezia-Weihnachtsmarkt in Regensburg bietet Kunsthandwerk, Musik und Theater für Kunst-Begeisterte (J).',
        explanationAr:
          'يستقطب سوق عيد الميلاد في ريغنسبورغ محبي الفن والحرف اليدوية والموسيقى والمسرح (J).',
      },
    ],
  },
  {
    id: 'b1-lt1-24-miroslav2',
    exerciseNumber: 24,
    code: 'B1-L1-24',
    title: '24 · Miroslav 2',
    isFreeForGuests: false,
    recommendedMinutes: 20,
    headings: [
      { key: 'A', text: 'Fremdsprachengymnasium im Grünen.' },
      { key: 'B', text: 'Wohnen in der Natur' },
      { key: 'C', text: 'Neu eröffnet: Lokal mit typischer Wiener Küche' },
      { key: 'D', text: 'Mehrheit der österreichischen Schüler ernährt sich ungesund' },
      { key: 'E', text: 'Beim Wandern die Natur entdecken' },
      { key: 'F', text: 'Gute Noten für Österreichs Schulen' },
      { key: 'G', text: 'Moderne Architektur zerstört Umwelt' },
      { key: 'H', text: 'Ernährungstipps für Jung und Alt' },
      { key: 'I', text: 'Österreichische Experten entdecken neue Pflanzenart' },
      { key: 'J', text: 'Gut Essen trotz kleiner Brieftasche' },
    ],
    texts: [
      {
        number: 1,
        text: 'Der Stararchitekt Norman Foster plant jetzt ein Natur-Wohnprojekt auf den Aspang-Gründen und will das historische Gebiet damit zu neuem Leben erwecken. Grünflächen und ein Teich sollen im Mittelpunkt der künftigen Stadt-Oase liegen. Wohnungen mit freiem Blick aufs Grüne, Geschäfte und Bildungseinrichtungen soll es ebenso geben wie Bürotürme, die bis zu 110 Meter hoch in den Himmel wachsen. Der Stararchitekt, der auch für den Umbau des Berliner Reichstagsgebäudes verantwortlich ist, plant weiters den optimalen Anschluss des Areals an die U- und S-Bahn.',
        solution: 'B',
        evidenceQuote:
          'Der Stararchitekt Norman Foster plant jetzt ein Natur-Wohnprojekt auf den Aspang-Gründen',
        explanationDe:
          'Norman Foster plant ein neues Natur-Wohnprojekt mit Grünflächen, Teich und Wohnungen mit Blick ins Grüne (B).',
        explanationAr:
          'يخطط المهندس المعماري نورمان فوستر لمشروع سكني طبيعي بمساحات خضراء وبركة وإطلالات على الطبيعة (B).',
      },
      {
        number: 2,
        text: 'Viele Wunder der Natur warten direkt vor unserer Haustür – wir kennen jedoch nur die wenigsten davon. Deshalb haben jetzt drei Schweizer Experten 14 tolle Wanderrouten mit den interessantesten „Natur-Geheimtipps“ zusammengestellt. Auf insgesamt 240 Seiten werden in dem Wanderführer besondere Pflanzenarten ebenso detailreich beschrieben wie häufig zu beobachtende oder gefährdete Tierarten und kulturhistorische Besonderheiten der Schweiz. Weiteres Plus des schlauen Buches: Es ist so handlich, dass es sogar in die Hosentasche passt!',
        solution: 'E',
        evidenceQuote:
          'Deshalb haben jetzt drei Schweizer Experten 14 tolle Wanderrouten mit den interessantesten „Natur-Geheimtipps“ zusammengestellt.',
        explanationDe:
          'Ein handlicher Wanderführer zeigt 14 Routen, auf denen man Pflanzen, Tiere und Naturwunder beim Wandern entdecken kann (E).',
        explanationAr:
          'يجمع دليل المشي 14 مساراً لاكتشاف عجائب الطبيعة والنباتات والحيوانات أثناء التنزه (E).',
      },
      {
        number: 3,
        text: 'Oft ist es schwierig, sich in dem großen Angebot an Restaurants und Gasthäusern in Wien zurechtzufinden, vor allem wenn man nicht viel Geld ausgeben möchte. Die neue Broschüre „Wiener Küche“ listet 80 empfehlenswerte Beisln, Cafés und Restaurants auf, wo man preiswert typische Wiener Speisen genießen kann. Gratis unter Tel. 4000/8080 (Tonband).',
        solution: 'J',
        evidenceQuote:
          'listet 80 empfehlenswerte Beisln, Cafés und Restaurants auf, wo man preiswert typische Wiener Speisen genießen kann.',
        explanationDe:
          'Die kostenlose Broschüre stellt 80 Lokale in Wien vor, in denen man auch mit kleinem Budget gut isst (J, nicht C: kein einzelnes neu eröffnetes Lokal).',
        explanationAr:
          'يضم الكتيب الجديد 80 مطعماً ومقهى في فيينا يمكن فيها تناول الطعام الجيد بأسعار مناسبة لميزانية محدودة (J).',
      },
      {
        number: 4,
        text: 'Die Mehrheit der Österreicher hat am heimischen Schulsystem nichts auszusetzen. In einer im Juni durchgeführten Umfrage des Meinungsforschungsinstituts Ifes gaben 74 Prozent von 2.000 Befragten den Schulen die Note 1 oder 2. Befragt nach dem vorhandenen Fremdsprachenangebot sprachen sich immerhin 39 Prozent dafür aus, dass dieser Bereich noch weiter ausgebaut werden sollte. Vor allem die Jungen, mit 57 Prozent, können von anderen Sprachen nicht genug bekommen.',
        solution: 'F',
        evidenceQuote:
          'gaben 74 Prozent von 2.000 Befragten den Schulen die Note 1 oder 2.',
        explanationDe:
          '74 % der Befragten vergeben die Note 1 oder 2 – Österreichs Schulen bekommen sehr gute Noten (F).',
        explanationAr:
          'منح 74% من المشاركين في الاستطلاع المدارس النمساوية التقدير 1 أو 2، أي تقييمات ممتازة (F).',
      },
      {
        number: 5,
        text: 'Jetzt liegt ein idealer Wegweiser durch den Ernährungsdschungel druckfrisch auf dem Tisch. Das praxisorientierte Schulbuch, das auch für Erwachsene eine empfehlenswerte Lektüre ist, zeigt die wichtigsten Zusammenhänge zwischen Nährstoffen, Lebensmitteln und den täglichen Essgewohnheiten auf und beinhaltet ein umfangreiches Basiswissen über die wesentlichen Fragen zur Ernährung. Dazu gibt es in jedem Kapitel zahlreiche Tipps, Aufgaben und einfache Rezepte zum Probieren. Brigitte Pleyer: „(Er)lebensmittel“, rororo, 15 Euro.',
        solution: 'H',
        evidenceQuote:
          'Das praxisorientierte Schulbuch, das auch für Erwachsene eine empfehlenswerte Lektüre ist, zeigt die wichtigsten Zusammenhänge zwischen Nährstoffen, Lebensmitteln und den täglichen Essgewohnheiten auf',
        explanationDe:
          'Das Buch bietet Ernährungswissen, Tipps und einfache Rezepte für Schüler und Erwachsene (Jung und Alt) (H).',
        explanationAr:
          'يقدم الكتاب نصائح ووصفات ومعلومات أساسية حول التغذية السليمة للطلاب والكبار على حد سواء (H).',
      },
    ],
  },
];
