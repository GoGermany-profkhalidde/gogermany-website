import type { B1SprechenTeil3Task } from '../types/b1SprechenTeil3';

export const B1_SPRECHEN_TEIL3_PART2: B1SprechenTeil3Task[] = [
  {
    id: 'b1-s3-16-ausflug-neue-kollegen',
    code: 'B1-S3-16',
    taskNumber: 16,
    pdfPage: 22,
    title: 'Ausflug mit neuen Kollegen',
    categoryId: 'tagesausflug-planen',
    isTraining: false,
    isFreeForGuests: false,
    aufgabeDe:
      'Sie und Ihre Gesprächspartnerin/Ihr Gesprächspartner haben zwei neue Kollegen in Ihrer Firma. Sie möchten sich gemeinsam mit ihnen treffen und einen Ausflug organisieren. Tauschen Sie Ihre Ideen aus und einigen Sie sich am Ende auf einen Plan.',
    summaryAr: 'عندكم جوج زملاء جداد فالخدمة. وجدو خرجة باش تتعرفو عليهم.',
    planungspunkte: ['Wann?', 'Wo?', 'Verkehrsmittel?'],
    vorschlaege: [
      {
        de: 'Ich schlage vor, dass wir am kommenden Samstag um 10 Uhr einen Ausflug an den großen See außerhalb der Stadt machen.',
        ar: 'أقترح أن نقوم يوم السبت القادم الساعة العاشرة برحلة إلى البحيرة الكبيرة خارج المدينة.',
      },
      {
        de: 'Wir könnten bequem zusammen mit der Regionalbahn fahren, dann können wir schon unterwegs plaudern.',
        ar: 'يمكننا السفر معاً براحة بالقطار الإقليمي، وهكذا نتحدث ونتعارف منذ الطريق.',
      },
      {
        de: 'Dort können wir am Ufer spazieren gehen und mittags zusammen in einem Biergarten essen.',
        ar: 'هناك يمكننا التنزه على الضفة وتناول الغداء معاً في مطعم حديقة جميل.',
      },
    ],
    zustimmen: [
      {
        de: 'Das ist eine super Idee! Mit dem Zug kann sich jeder entspannen und niemand muss parken.',
        ar: 'فكرة رائعة! بالقطار يرتاح الجميع ولا يحتاج أحد للبحث عن موقف للسيارة.',
      },
      {
        de: 'Ein Ausflug an den See ist genau richtig, um die neuen Kollegen in lockerer Atmosphäre kennenzulernen.',
        ar: 'رحلة إلى البحيرة مناسبة تماماً للتعرف على الزملاء الجدد في جو مريح.',
      },
      {
        de: 'Ja, und wir können ein Gruppenticket kaufen, das ist für uns vier viel günstiger.',
        ar: 'نعم، ويمكننا شراء تذكرة جماعية، فهي أوفر بكثير لنا الأربعة.',
      },
    ],
    widersprechen: [
      {
        de: 'Samstagvormittag erledigen viele ihre Einkäufe. Wäre Sonntag ab 11 Uhr nicht entspannter?',
        ar: 'صباح السبت ينشغل الكثيرون بالتسوق. أليس يوم الأحد من الساعة الحادية عشرة أكثر راحة؟',
      },
      {
        de: 'Falls es regnet, ist der See nicht so schön. Sollen wir als Alternative die historische Altstadt in der Nachbarstadt besuchen?',
        ar: 'إذا أمطرت، فلن تكون البحيرة جميلة. هل نزور البلدة القديمة التاريخية في المدينة المجاورة كبديل؟',
      },
      {
        de: 'Mit meinem Auto wären wir flexibler und schneller dort als mit dem Zug. Ich kann euch alle drei mitnehmen.',
        ar: 'بسيارتي سنكون أكثر مرونة وأسرع من القطار. يمكنني أخذكم جميعاً معي.',
      },
    ],
    einigung: [
      {
        de: 'Prima, dann fahren wir am Sonntag um 11 Uhr mit dem Gruppenticket an den See und bei Regen in die Altstadt.',
        ar: 'ممتاز، إذن نسافر يوم الأحد الساعة الحادية عشرة بالتذكرة الجماعية إلى البحيرة وعند المطر إلى البلدة القديمة.',
      },
      {
        de: 'Ich frage heute die beiden neuen Kollegen, ob der Termin passt, und du schaust nach den Zugzeiten.',
        ar: 'أنا أسأل الزميلين الجديدين اليوم إن كان الموعد يناسبهما، وأنت تتحقق من مواعيد القطار.',
      },
      {
        de: 'Abgemacht! Ich freue mich auf einen schönen Tag mit dem Team.',
        ar: 'اتفقنا! أتطلع لقضاء يوم جميل مع الفريق.',
      },
    ],
  },
  {
    id: 'b1-s3-17-tierpark-besuchen',
    code: 'B1-S3-17',
    taskNumber: 17,
    pdfPage: 23,
    title: 'Tierpark besuchen',
    categoryId: 'tagesausflug-planen',
    isTraining: false,
    isFreeForGuests: false,
    aufgabeDe:
      'Sie und Ihre Gesprächspartnerin/Ihr Gesprächspartner möchten zusammen in den Tierpark gehen. Überlegen Sie mit Ihrem Gesprächspartner/Ihrer Gesprächspartnerin, was zu tun ist. Sie haben sich schon einen Zettel mit Notizen gemacht.',
    summaryAr: 'بغيتو تزورو حديقة الحيوانات بجوج وتوجدو الخرجة.',
    planungspunkte: [
      'Welcher Zoo oder Tierpark?',
      'Wann?',
      'Verkehrsmittel?',
      'Wen mitbringen?',
    ],
    vorschlaege: [
      {
        de: 'Ich würde gern am Sonntagvormittag um 10 Uhr in den großen Natur-Tierpark am Stadtrand gehen.',
        ar: 'أود الذهاب صباح الأحد الساعة العاشرة إلى حديقة الحيوانات الطبيعية الكبيرة في أطراف المدينة.',
      },
      {
        de: 'Dorthin fährt die Straßenbahn Linie 4 direkt bis zum Haupteingang.',
        ar: 'الترام رقم 4 يصل إلى هناك مباشرة حتى المدخل الرئيسي.',
      },
      {
        de: 'Wir könnten auch unsere Kinder oder meine kleine Nichte mitbringen, sie liebt Tiere über alles.',
        ar: 'يمكننا أيضاً اصطحاب أطفالنا أو ابنة أختي الصغيرة، فهي تحب الحيوانات كثيراً.',
      },
    ],
    zustimmen: [
      {
        de: 'Der Natur-Tierpark ist toll, weil die Tiere dort viel Platz haben und wir auch im Park spazieren können.',
        ar: 'الحديقة الطبيعية رائعة لأن الحيوانات لديها مساحة كبيرة هناك ويمكننا التنزه أيضاً.',
      },
      {
        de: 'Super Idee mit der Straßenbahn! Am Wochenende sind die Parkplätze am Zoo nämlich immer voll.',
        ar: 'فكرة ممتازة بالترام! في عطلة نهاية الأسبوع تكون مواقف السيارات عند الحديقة ممتلئة دائماً.',
      },
      {
        de: 'Ja, gern! Mit Kindern macht der Tierparkbesuch doppelt so viel Spaß.',
        ar: 'نعم بكل سرور! مع الأطفال تصبح زيارة حديقة الحيوانات ممتعة مضاعفاً.',
      },
    ],
    widersprechen: [
      {
        de: 'Am Sonntag ab 11 Uhr ist es im Tierpark extrem voll. Wollen wir nicht lieber schon am Samstag um 9:30 Uhr gehen?',
        ar: 'يوم الأحد من الساعة الحادية عشرة تكون الحديقة مزدحمة جداً. ألا نذهب يوم السبت الساعة التاسعة والنصف أفضل؟',
      },
      {
        de: 'Der Stadtzoo ist kleiner, aber viel näher und wir können dort auch die Pinguin-Fütterung sehen.',
        ar: 'حديقة المدينة أصغر لكنها أقرب بكثير ويمكننا مشاهدة إطعام البطاريق هناك.',
      },
      {
        de: 'Essen im Tierpark ist ziemlich teuer. Lass uns lieber selbst Brötchen und Obst mitnehmen.',
        ar: 'الطعام داخل الحديقة غالٍ نوعاً ما. لنحضر معنا شطائر وفواكه من البيت أفضل.',
      },
    ],
    einigung: [
      {
        de: 'Gut, dann fahren wir am Samstag um 9:30 Uhr mit der Straßenbahn in den Natur-Tierpark und nehmen unsere Kinder mit.',
        ar: 'جيد، إذن نذهب يوم السبت الساعة التاسعة والنصف بالترام إلى حديقة الحيوانات الطبيعية ونأخذ الأطفال معنا.',
      },
      {
        de: 'Ich schaue online nach günstigen Familientickets und du bereitest ein paar Snacks und Getränke vor.',
        ar: 'أنا أبحث عبر الإنترنت عن تذاكر عائلية مخفضة وأنت تحضر بعض الوجبات الخفيفة والمشروبات.',
      },
      {
        de: 'Perfekt, wir treffen uns um 9:15 Uhr an der Haltestelle!',
        ar: 'ممتاز، نلتقي الساعة التاسعة والربع عند المحطة!',
      },
    ],
  },
  {
    id: 'b1-s3-18-tag-im-wald-familien',
    code: 'B1-S3-18',
    taskNumber: 18,
    pdfPage: 24,
    title: 'Tag im Wald mit Familien',
    categoryId: 'tagesausflug-planen',
    isTraining: false,
    isFreeForGuests: false,
    aufgabeDe:
      'Sie wollen zusammen mit Ihrer Gesprächspartnerin/Ihrem Gesprächspartner und Ihren Familien einen Tag im Wald verbringen. Überlegen Sie zusammen mit Ihrer Gesprächspartnerin/Ihrem Gesprächspartner, was zu tun ist. Tauschen Sie Ideen aus und diskutieren Sie darüber. Einigen Sie sich zum Schluss.',
    summaryAr: 'بغيتو تدوزو نهار فالغابة مع العائلتين ديالكم.',
    planungspunkte: ['Wo?', 'Wann?', 'Aktivitäten?'],
    vorschlaege: [
      {
        de: 'Wie wäre es, wenn wir am Sonntag ab 10 Uhr in den Stadtwald fahren, wo es auch einen großen Waldspielplatz gibt?',
        ar: 'ما رأيك أن نذهب يوم الأحد من الساعة العاشرة إلى غابة المدينة حيث يوجد أيضاً ملعب كبير للأطفال؟',
      },
      {
        de: 'Als Aktivitäten könnten wir eine leichte Wanderung machen, danach picknicken und Federball spielen.',
        ar: 'كأنشطة يمكننا القيام بمشي خفيف ثم نزهة طعام ولعب الريشة الطائرة.',
      },
      {
        de: 'Die Kinder könnten im Wald Blätter sammeln oder eine kleine Schatzsuche machen.',
        ar: 'يمكن للأطفال جمع أوراق الشجر في الغابة أو القيام بلعبة البحث عن الكنز.',
      },
    ],
    zustimmen: [
      {
        de: 'Das klingt traumhaft! Ein Waldspielplatz ist super, dann wird es den Kindern garantiert nicht langweilig.',
        ar: 'هذا يبدو رائعاً! ملعب الغابة ممتاز ولن يشعر الأطفال بالملل إطلاقاً.',
      },
      {
        de: 'Ein Picknick im Grünen finde ich wunderbar. Wir können zwei große Decken mitnehmen.',
        ar: 'النزهة وسط الطبيعة رائعة جداً. يمكننا إحضار بطانيتين كبيرتين.',
      },
      {
        de: 'Ja, und ich bringe einen Ball und Federballschläger für alle mit.',
        ar: 'نعم، وسأحضر كرة ومضارب ريشة للجميع.',
      },
    ],
    widersprechen: [
      {
        de: 'Eine lange Wanderung ist für die kleinen Kinder vielleicht zu anstrengend. Lieber ein kurzer Rundweg von einer Stunde!',
        ar: 'المشي الطويل قد يكون متعباً للأطفال الصغار. الأفضل مسار دائري قصير لمدة ساعة!',
      },
      {
        de: 'Wenn es am Sonntag kalt oder nass ist, können wir nicht gut auf der Wiese sitzen. Prüfen wir vorher den Wetterbericht?',
        ar: 'إذا كان الجو بارداً أو ممطراً يوم الأحد فلن نستطيع الجلوس على العشب. هل نتحقق من النشرة الجوية مسبقاً؟',
      },
      {
        de: 'Am Sonntag sind die Parkplätze am Stadtwald schnell voll. Sollen wir lieber schon um 9:30 Uhr losfahren?',
        ar: 'يوم الأحد تمتلئ مواقف السيارات عند الغابة بسرعة. هل ننطلق الساعة التاسعة والنصف أفضل؟',
      },
    ],
    einigung: [
      {
        de: 'Abgemacht! Wir treffen uns am Sonntag um 9:30 Uhr am Parkplatz beim Waldspielplatz.',
        ar: 'اتفقنا! نلتقي يوم الأحد الساعة التاسعة والنصف عند موقف السيارات بجانب ملعب الغابة.',
      },
      {
        de: 'Meine Familie bringt Picknickdecken, Salate und Obst mit, und eure Familie besorgt Getränke, Brötchen und Spiele.',
        ar: 'عائلتي تحضر البطانيات والسلطات والفواكه، وعائلتكم تحضر المشروبات والشطائر والألعاب.',
      },
      {
        de: 'Perfekt, ich freue mich auf einen erholsamen Familientag in der Natur!',
        ar: 'ممتاز، أتطلع ليوم عائلي مريح في الطبيعة!',
      },
    ],
  },
  {
    id: 'b1-s3-19-wanderung',
    code: 'B1-S3-19',
    taskNumber: 19,
    pdfPage: 25,
    title: 'Wanderung',
    categoryId: 'tagesausflug-planen',
    isTraining: false,
    isFreeForGuests: false,
    aufgabeDe:
      'Sie und Ihre Gesprächspartnerin/Ihr Gesprächspartner möchten zusammen mit Freunden eine Wanderung machen. Überlegen Sie mit Ihrem Gesprächspartner/Ihrer Gesprächspartnerin, was zu tun ist. Sie haben sich schon einen Zettel mit Notizen gemacht.',
    summaryAr: 'بغيتو ديرو خرجة للمشي مع صحابكم.',
    planungspunkte: [
      'Wohin wandern?',
      'Wann?',
      'Wen einladen?',
      'Was mitbringen?',
    ],
    vorschlaege: [
      {
        de: 'Ich schlage vor, dass wir am Samstag um 9 Uhr im Naturpark rund um den Burgberg wandern gehen.',
        ar: 'أقترح أن نذهب للمشي يوم السبت الساعة التاسعة في المحمية الطبيعية حول تلة القلعة.',
      },
      {
        de: 'Wir könnten unsere vier engsten Freunde aus dem Deutschkurs einladen, die gern draußen sind.',
        ar: 'يمكننا دعوة أقرب أربعة أصدقاء من دورة اللغة الألمانية الذين يحبون الطبيعة.',
      },
      {
        de: 'Jeder sollte feste Wanderschuhe, eine Regenjacke, genug Wasser und ein kleines Vesper mitbringen.',
        ar: 'يجب على كل شخص إحضار حذاء مشي متين وسترة مطر وماء كافٍ ووجبة خفيفة.',
      },
    ],
    zustimmen: [
      {
        de: 'Der Weg am Burgberg hat eine fantastische Aussicht! Dort können wir oben eine schöne Pause machen.',
        ar: 'المسار عند تلة القلعة له إطلالة رائعة! ويمكننا أخذ استراحة جميلة في الأعلى.',
      },
      {
        de: 'Ja, gute Schuhe und genug Wasser sind das Wichtigste bei einer Wanderung.',
        ar: 'نعم، الحذاء الجيد والماء الكافي هما أهم شيء في رحلة المشي.',
      },
      {
        de: 'Super, ich packe auch eine kleine Erste-Hilfe-Tasche mit Pflastern für den Notfall ein.',
        ar: 'رائع، سأضع أيضاً حقيبة إسعافات أولية صغيرة مع لصقات طبية للضرورة.',
      },
    ],
    widersprechen: [
      {
        de: 'Der Aufstieg zum Burgberg ist ziemlich steil. Für Anfänger wäre der flachere Weg am Fluss entlang angenehmer.',
        ar: 'الصعود إلى التلة منحدر نوعاً ما. للمبتدئين سيكون المسار المستوي بجانب النهر أريح.',
      },
      {
        de: 'Wenn wir zu viele Leute einladen, laufen alle unterschiedlich schnell. Bleiben wir lieber bei maximal sechs Personen.',
        ar: 'إذا دعونا أشخاصاً كثيرين فسيختلف إيقاع المشي. لنكتفِ بستة أشخاص كحد أقصى.',
      },
      {
        de: '9 Uhr morgens am Samstag ist einigen vielleicht zu früh. Passt dir 10 Uhr am Bahnhof auch?',
        ar: 'الساعة التاسعة صباح السبت قد تكون مبكرة للبعض. هل تناسبك العاشرة في المحطة أيضاً؟',
      },
    ],
    einigung: [
      {
        de: 'Einverstanden! Wir starten am Samstag um 10 Uhr mit sechs Personen und nehmen die mittlere Route mit Blick auf die Burg.',
        ar: 'موافق! ننطلق يوم السبت الساعة العاشرة بستة أشخاص ونسلك المسار المتوسط المطل على القلعة.',
      },
      {
        de: 'Du schreibst unseren Freunden die Packliste und den Treffpunkt, und ich lade die Wanderkarte aufs Handy.',
        ar: 'أنت تكتب لأصدقائنا قائمة الأغراض ونقطة اللقاء، وأنا أحمّل خريطة المسار على الهاتف.',
      },
      {
        de: 'Abgemacht! Hoffentlich scheint am Samstag die Sonne.',
        ar: 'اتفقنا! نأمل أن تكون الشمس مشرقة يوم السبت.',
      },
    ],
  },
  {
    id: 'b1-s3-20-ausflug-hoechster-berg',
    code: 'B1-S3-20',
    taskNumber: 20,
    pdfPage: 26,
    title: 'Ausflug auf den höchsten Berg',
    categoryId: 'tagesausflug-planen',
    isTraining: false,
    isFreeForGuests: false,
    aufgabeDe:
      'Gemeinsam mit den anderen Teilnehmern Ihres Deutschkurses wollen Sie einen Ausflug auf den höchsten Berg Deutschlands machen: die Zugspitze in den Alpen. Sie und Ihre Partnerin bzw. Ihr Partner haben sich bereit erklärt, die Organisation zu übernehmen. Planen Sie gemeinsam den Ausflug. Sie haben sich schon diese Liste gemacht.',
    summaryAr:
      'غادي تنظمو لقسم الألمانية خرجة لأعلى جبل فألمانيا، تسوغشبيتسه فجبال الألب.',
    planungspunkte: [
      'Wie reisen?',
      'Übernachten?',
      'Kosten?',
      'Spezielle Kleidung einpacken?',
      'Wer übernimmt welche Aufgabe?',
    ],
    vorschlaege: [
      {
        de: 'Für unseren ganzen Deutschkurs schlage ich vor, dass wir mit dem Zug bis Garmisch-Partenkirchen fahren und dann die Seilbahn auf die Zugspitze nehmen.',
        ar: 'لكل صف الألمانية أقترح أن نسافر بالقطار إلى غارميش-بارتنكيرشن ثم نستقل التلفريك إلى قمة تسوغشبيتسه.',
      },
      {
        de: 'Da die Anreise weit ist, sollten wir eine Nacht in einer günstigen Jugendherberge in den Alpen übernachten.',
        ar: 'بما أن الطريق بعيد، يجب أن نبيت ليلة واحدة في بيت شباب رخيص في جبال الألب.',
      },
      {
        de: 'Oben auf fast 3000 Metern ist es immer sehr kalt, deshalb braucht jeder eine warme Jacke, Mütze, Sonnenbrille und feste Schuhe.',
        ar: 'في الأعلى على ارتفاع قريب من 3000 متر يكون الجو بارداً دائماً، لذلك يحتاج كل شخص سترة دافئة وقبعة ونظارة شمسية وحذاءً متيناً.',
      },
    ],
    zustimmen: [
      {
        de: 'Mit dem Zug und der Seilbahn ist das für eine große Gruppe am sichersten und entspanntesten!',
        ar: 'بالقطار والتلفريك يكون الأمر الأكثر أماناً وراحة لمجموعة كبيرة!',
      },
      {
        de: 'Eine Jugendherberge ist preiswert und wir können abends alle zusammen sitzen und erzählen.',
        ar: 'بيت الشباب اقتصادي ويمكننا الجلوس والحديث معاً في المساء.',
      },
      {
        de: 'Ja, der Hinweis zur warmen Kleidung ist extrem wichtig, weil viele nicht wissen, dass oben oft Schnee liegt.',
        ar: 'نعم، التنبيه حول الملابس الدافئة مهم جداً لأن كثيرين لا يعرفون أن الثلج موجود في الأعلى غالباً.',
      },
    ],
    widersprechen: [
      {
        de: 'Die Seilbahn plus Zug plus Übernachtung kann schnell über 120 Euro kosten. Vielleicht können wir einen Gruppenrabatt bekommen oder einen Reisebus mieten?',
        ar: 'التلفريك مع القطار والمبيت قد يتجاوز 120 يورو بسرعة. ربما نحصل على خصم جماعي أو نستأجر حافلة سياحية؟',
      },
      {
        de: 'Wenn wir sehr früh abfahren, könnten wir es theoretisch auch als Tagesausflug schaffen und die Übernachtung sparen.',
        ar: 'إذا انطلقنا باكراً جداً، يمكننا نظرياً جعلها رحلة يوم واحد وتوفير تكلفة المبيت.',
      },
      {
        de: 'Manche Teilnehmer haben Höhenangst in der Seilbahn. Zum Glück fährt auch die Zahnradbahn durch den Berg nach oben!',
        ar: 'بعض الطلاب لديهم خوف من المرتفعات في التلفريك. لحسن الحظ يوجد أيضاً قطار الجبل الذي يصعد عبر النفق!',
      },
    ],
    einigung: [
      {
        de: 'Super, dann organisieren wir eine Wochenendfahrt mit einer Übernachtung in der Jugendherberge und fragen nach Gruppenrabatt für Zug und Bahn.',
        ar: 'رائع، إذن ننظم رحلة نهاية أسبوع مع مبيت ليلة في بيت الشباب ونسأل عن خصم جماعي للقطار والتلفريك.',
      },
      {
        de: 'Ich berechne die genauen Kosten pro Person und reserviere die Jugendherberge, und du erstellst die Kleiderliste und sammelst die Anmeldungen im Kurs ein.',
        ar: 'أنا أحسب التكاليف الدقيقة للشخص وأحجز بيت الشباب، وأنت تعد قائمة الملابس وتجمع أسماء المسجلين في الصف.',
      },
      {
        de: 'Abgemacht! Morgen stellen wir den fertigen Plan im Deutschkurs vor.',
        ar: 'اتفقنا! غداً نعرض الخطة الجاهزة في درس الألمانية.',
      },
    ],
  },
  {
    id: 'b1-s3-21-schwimmausflug',
    code: 'B1-S3-21',
    taskNumber: 21,
    pdfPage: 27,
    title: 'Schwimmausflug',
    categoryId: 'tagesausflug-planen',
    isTraining: true,
    isFreeForGuests: false,
    aufgabeDe:
      'Ihre Kinder wollen mit Freunden an einem beliebten See schwimmen. Organisieren Sie die gemeinsame Fahrt. Besprechen Sie Ihre Ideen und einigen Sie sich auf einen Plan.',
    summaryAr:
      'ولادكم باغيين يمشيو مع صحابهم لبحيرة معروفة بالسباحة. نتوما غادي تنظمو الخرجة.',
    planungspunkte: [
      'Welcher Termin passt?',
      'Ist das Wetter zum Baden geeignet?',
      'Fahren Sie mit dem Zug oder dem Auto?',
      'Was nehmen Sie zum Essen und Trinken mit?',
    ],
    vorschlaege: [
      {
        de: 'Ich schlage vor, dass wir nächsten Samstag um 10 Uhr fahren, denn laut Wetterbericht sollen es sonnige 28 Grad werden.',
        ar: 'أقترح أن نذهب السبت القادم الساعة العاشرة لأن النشرة الجوية تتوقع طقساً مشمساً و28 درجة.',
      },
      {
        de: 'Mit dem Auto können wir bequem Sonnenschirme, Handtücher, Schwimmreifen und eine Kühlbox mitnehmen.',
        ar: 'بالسيارة يمكننا أخذ المظلات الشمسية والمناشف وأطواق السباحة وصندوق التبريد براحة.',
      },
      {
        de: 'Zum Essen und Trinken packen wir Wassermelone, belegte Brötchen, Müsliriegel und viel kaltes Wasser ein.',
        ar: 'للطعام والشراب نجهّز البطيخ وشطائر وألواح الحبوب والكثير من الماء البارد.',
      },
    ],
    zustimmen: [
      {
        de: '28 Grad und Sonne sind perfektes Badewetter! Und Wassermelone am See lieben alle Kinder.',
        ar: '28 درجة وشمس طقس مثالي للسباحة! وجميع الأطفال يحبون البطيخ عند البحيرة.',
      },
      {
        de: 'Ja, mit dem vielen Gepäck ist das Auto wirklich viel praktischer als der Zug.',
        ar: 'نعم، مع كل هذه الأغراض تكون السيارة عمليّة أكثر بكثير من القطار.',
      },
      {
        de: 'Super, ich denke auch an Sonnencreme und einen Wasserball für die Kinder.',
        ar: 'رائع، سأتذكر أيضاً كريم الوقاية من الشمس وكرة ماء للأطفال.',
      },
    ],
    widersprechen: [
      {
        de: 'Bei schönem Wetter gibt es am See oft lange Staus und kaum Parkplätze. Mit der S-Bahn sind wir in 25 Minuten stressfrei dort.',
        ar: 'في الطقس الجميل يكون هناك ازدحام مروري ومواقف قليلة عند البحيرة. بقطار S-Bahn نصل خلال 25 دقيقة دون توتر.',
      },
      {
        de: 'Wenn es am Samstag doch Gewitter gibt, müssen wir umdisponieren. Könnten wir dann als Plan B ins Hallenbad gehen?',
        ar: 'إذا حدثت عاصفة رعدية يوم السبت يجب أن نغير الخطة. هل يمكننا الذهاب للمسبح المغطى كخطة بديلة؟',
      },
      {
        de: 'In ein Auto passen nicht alle Kinder und Eltern. Wir müssten also entweder mit zwei Autos fahren oder doch den Zug nehmen.',
        ar: 'سيارة واحدة لا تتسع لجميع الأطفال والآباء. لذلك إما نذهب بسيارتين أو نأخذ القطار.',
      },
    ],
    einigung: [
      {
        de: 'Einverstanden! Wir fahren am Samstag um 9:30 Uhr mit zwei Autos, damit wir noch gute Parkplätze bekommen.',
        ar: 'موافق! ننطلق يوم السبت الساعة التاسعة والنصف بسيارتين حتى نجد مواقف جيدة.',
      },
      {
        de: 'Ich nehme die Kühlbox mit Getränken und Obst mit, und du kümmerst dich um Brötchen, Sonnenschirm und Schwimmsachen.',
        ar: 'أنا آخذ صندوق التبريد بالمشروبات والفواكه، وأنت تهتم بالشطائر والمظلة وأغراض السباحة.',
      },
      {
        de: 'Perfekt, und am Freitagabend checken wir gemeinsam nochmal den Wetterbericht!',
        ar: 'ممتاز، ومساء الجمعة نتحقق معاً مجدداً من النشرة الجوية!',
      },
    ],
  },
  {
    id: 'b1-s3-22-staedtereise-machen',
    code: 'B1-S3-22',
    taskNumber: 22,
    pdfPage: 28,
    title: 'Eine Städtereise machen',
    categoryId: 'reisen-uebernachtungen',
    isTraining: false,
    isFreeForGuests: false,
    aufgabeDe:
      'Sie und Ihre Gesprächspartnerin/Ihr Gesprächspartner möchten zusammen eine Städtereise machen. Überlegen Sie mit Ihrem Gesprächspartner/Ihrer Gesprächspartnerin, was zu tun ist. Sie haben sich schon einen Zettel mit Notizen gemacht.',
    summaryAr: 'بغيتو تسافرو لشي مدينة وتكتاشفوها بجوج.',
    planungspunkte: ['In welche Stadt reisen?', 'Wie?', 'Wann?', 'Übernachtung?'],
    vorschlaege: [
      {
        de: 'Ich würde sehr gern ein verlängertes Wochenende nach Hamburg oder München reisen, weil es dort so viele Sehenswürdigkeiten gibt.',
        ar: 'أود جداً السفر في عطلة نهاية أسبوع طويلة إلى هامبورغ أو ميونخ لأن فيهما الكثير من المعالم السياحية.',
      },
      {
        de: 'Am bequemsten fahren wir mit dem ICE, wenn wir früh buchen, bekommen wir ein günstiges Sparpreis-Ticket.',
        ar: 'الأكثر راحة أن نسافر بقطار ICE، وإذا حجزنا مبكراً نحصل على تذكرة مخفضة.',
      },
      {
        de: 'Als Übernachtung könnten wir ein zentrales 3-Sterne-Hotel oder eine schöne Ferienwohnung nahe am Bahnhof buchen.',
        ar: 'للمبيت يمكننا حجز فندق مركزي من 3 نجوم أو شقة سياحية جميلة قريبة من المحطة.',
      },
    ],
    zustimmen: [
      {
        de: 'Hamburg finde ich fantastisch! Der Hafen, die Speicherstadt und eine Bootstour sind sicher unvergesslich.',
        ar: 'هامبورغ أراها رائعة جداً! الميناء والمدينة القديمة وجولة القارب ستكون لا تُنسى بالتأكيد.',
      },
      {
        de: 'Ja, mit dem ICE kommen wir direkt im Stadtzentrum an und sparen uns den Stress am Flughafen.',
        ar: 'نعم، بقطار ICE نصل مباشرة إلى وسط المدينة ونوفر عناء المطار.',
      },
      {
        de: 'Ein Hotel mit Frühstück im Zentrum ist super, dann können wir morgens sofort loslaufen.',
        ar: 'فندق مع إفطار في المركز ممتاز، وهكذا ننطلق فوراً في الصباح.',
      },
    ],
    widersprechen: [
      {
        de: 'München ist bei Hotels ziemlich teuer. Wie wäre es stattdessen mit Dresden oder Leipzig? Die sind wunderschön und viel günstiger.',
        ar: 'ميونخ غالية نوعاً ما في الفنادق. ما رأيك في دريسدن أو لايبزيغ بدلاً منها؟ هما جميلتان جداً وأوفر بكثير.',
      },
      {
        de: 'Im nächsten Monat habe ich viel Arbeit. Könnten wir die Reise lieber im Mai planen, wenn das Wetter wärmer ist?',
        ar: 'في الشهر القادم لدي الكثير من العمل. هل نخطط للرحلة في مايو عندما يكون الطقس أدفأ؟',
      },
      {
        de: 'Der ICE kann kurzfristig teuer sein. Mit dem Fernbus zahlen wir nur die Hälfte, auch wenn es etwas länger dauert.',
        ar: 'قطار ICE قد يكون غالياً عند الحجز المتأخر. بالحافلة السياحية ندفع النصف فقط حتى لو استغرق الأمر وقتاً أطول قليلاً.',
      },
    ],
    einigung: [
      {
        de: 'Super, dann fahren wir im Mai von Freitag bis Sonntag mit dem ICE-Sparpreis nach Hamburg.',
        ar: 'رائع، إذن نسافر في مايو من الجمعة إلى الأحد بقطار ICE المخفض إلى هامبورغ.',
      },
      {
        de: 'Ich suche heute Abend drei gute Hotels im Zentrum heraus und du schaust nach den günstigsten Zugverbindungen.',
        ar: 'أنا أبحث هذا المساء عن ثلاثة فنادق جيدة في المركز وأنت تبحث عن أرخص مواعيد القطارات.',
      },
      {
        de: 'Abgemacht! Morgen buchen wir dann alles direkt zusammen.',
        ar: 'اتفقنا! غداً نحجز كل شيء معاً مباشرة.',
      },
    ],
  },
  {
    id: 'b1-s3-23-gruppenreise-berlin',
    code: 'B1-S3-23',
    taskNumber: 23,
    pdfPage: 29,
    title: 'Gruppenreise nach Berlin',
    categoryId: 'reisen-uebernachtungen',
    isTraining: false,
    isFreeForGuests: false,
    aufgabeDe:
      'Zusammen mit Ihrer Gesprächspartnerin/Ihrem Gesprächspartner und zwei Freunden haben Sie eine dreitägige Gruppenreise nach Berlin gebucht. Leider sind Ihre Freunde krank geworden und können nicht mitfahren. Für zwei Reisende ist das Gruppenticket aber zu teuer. Überlegen Sie mit Ihrem Gesprächspartner/Ihrer Gesprächspartnerin, was zu tun ist.',
    summaryAr:
      'حجزتو نتوما وصاحبين ديالكم رحلة لبرلين ديال 3 أيام. بجوجهم مرضو، والتذكرة غالية إلا مشيتو غير نتوما بجوج.',
    planungspunkte: [
      'Zu zweit fahren?',
      'Neuen Termin suchen?',
      'Andere Mitreisende suchen? Wen fragen?',
      'Gruppenticket verkaufen? Wie?',
    ],
    vorschlaege: [
      {
        de: 'Die beste Lösung wäre, wenn wir schnell zwei andere Freunde oder Kollegen fragen, ob sie spontan für die beiden einspringen möchten.',
        ar: 'أفضل حل هو أن نسأل بسرعة صديقين آخرين أو زميلين إن كانا يريدان الحلول مكانهما.',
      },
      {
        de: 'Wir könnten im Reisebüro anrufen und fragen, ob wir die Gruppenreise kostenlos auf einen neuen Termin verschieben können.',
        ar: 'يمكننا الاتصال بوكالة السفر والسؤال إن كان يمكننا تأجيل الرحلة الجماعية لموعد جديد مجاناً.',
      },
      {
        de: 'Falls niemand Zeit hat, könnten wir das Gruppenticket online auf Kleinanzeigen oder in unserer Uni-Gruppe zum halben Preis verkaufen.',
        ar: 'إذا لم يكن لدى أحد وقت، يمكننا بيع التذكرة الجماعية عبر الإنترنت أو في مجموعة الجامعة بنصف السعر.',
      },
    ],
    zustimmen: [
      {
        de: 'Zwei andere Mitreisende zu finden ist wirklich die beste Idee! Dann verfallen unsere Plätze nicht und wir sparen Geld.',
        ar: 'إيجاد مسافرين آخرين هي حقاً أفضل فكرة! هكذا لا تضيع مقاعدنا ونوفر المال.',
      },
      {
        de: 'Ja, ruf ruhig zuerst im Reisebüro an – vielleicht haben unsere kranken Freunde sogar eine Reiserücktrittsversicherung.',
        ar: 'نعم، اتصل أولاً بوكالة السفر، ربما لدى صديقينا المريضين تأمين ضد إلغاء السفر.',
      },
      {
        de: 'Stimmt, meine Schwester und ihr Freund wollten sowieso schon lange mal nach Berlin fahren!',
        ar: 'صحيح، أختي وصديقها كانا يريدان منذ فترة طويلة السفر إلى برلين!',
      },
    ],
    widersprechen: [
      {
        de: 'Einfach zu zweit zu fahren und den vollen Gruppenpreis zu bezahlen wäre viel zu teuer für uns beide.',
        ar: 'السفر بمفردنا ودفع سعر المجموعة بالكامل سيكون غالياً جداً علينا.',
      },
      {
        de: 'Tickets im Internet zu verkaufen ist manchmal riskant, wenn Namen auf dem Ticket stehen. Prüfen wir zuerst, ob man die Namen ändern darf.',
        ar: 'بيع التذاكر عبر الإنترنت قد يكون مخاطرة إذا كانت الأسماء مكتوبة عليها. لنتحقق أولاً إن كان تعديل الأسماء مسموحاً.',
      },
      {
        de: 'Einen neuen Termin zu finden wird schwer, weil ich im nächsten Monat keinen Urlaub mehr nehmen kann.',
        ar: 'إيجاد موعد جديد سيكون صعباً لأنني لا أستطيع أخذ إجازة أخرى الشهر القادم.',
      },
    ],
    einigung: [
      {
        de: 'Gut, machen wir es Schritt für Schritt: Du fragst sofort beim Reisebüro nach Umbuchung und Namensänderung.',
        ar: 'جيد، لنفعلها خطوة بخطوة: أنت تسأل فوراً في وكالة السفر عن التعديل وتغيير الأسماء.',
      },
      {
        de: 'Ich rufe gleichzeitig deine Schwester und zwei Bekannte aus unserem Kurs an, ob jemand einspringen möchte.',
        ar: 'وأنا أتصل في الوقت نفسه بأختك وبمعارف من دورتنا لنرى إن كان أحد سيحل محلهما.',
      },
      {
        de: 'Abgemacht! In einer Stunde telefonieren wir und entscheiden endgültig.',
        ar: 'اتفقنا! بعد ساعة نتصل ببعضنا ونتخذ القرار النهائي.',
      },
    ],
  },
  {
    id: 'b1-s3-24-ausflug-fahrrad-auto',
    code: 'B1-S3-24',
    taskNumber: 24,
    pdfPage: 30,
    title: 'Ausflug: Fahrrad oder Auto',
    categoryId: 'reisen-uebernachtungen',
    isTraining: false,
    isFreeForGuests: false,
    aufgabeDe:
      'Sie und Ihre Gesprächspartnerin/Ihr Gesprächspartner möchten gemeinsam mit ihren Freunden eine mehrtägige Fahrradtour machen. Überlegen Sie zusammen mit Ihrer Gesprächspartnerin/Ihrem Gesprächspartner, was zu tun ist. Tauschen Sie Ideen aus und diskutieren Sie darüber. Einigen Sie sich zum Schluss.',
    summaryAr:
      'باغيين تديرو مع صحابكم جولة بالبيكالات كتدوم عدة أيام. اتافقو على الموعد، شحال من واحد غادي يمشي، وفين غادي تباتو.',
    planungspunkte: ['Wie?', 'Wann?', 'Wie viele Personen?', 'Übernachtung?'],
    vorschlaege: [
      {
        de: 'Ich schlage vor, dass wir über ein langes Wochenende von Freitag bis Sonntag eine dreitägige Fahrradtour am Fluss entlang machen.',
        ar: 'أقترح أن نقوم خلال عطلة نهاية أسبوع طويلة من الجمعة إلى الأحد بجولة دراجات لثلاثة أيام بمحاذاة النهر.',
      },
      {
        de: 'Eine kleine Gruppe von vier bis sechs Personen ist ideal, damit wir auf den Radwegen sicher zusammenbleiben können.',
        ar: 'مجموعة صغيرة من أربعة إلى ستة أشخاص مثالية حتى نبقى معاً بأمان على مسارات الدراجات.',
      },
      {
        de: 'Für die Übernachtung könnten wir kleine Pensionen am Radweg vorbuchen, damit wir keine schweren Zelte transportieren müssen.',
        ar: 'للمبيت يمكننا حجز نُزُل صغيرة على طول المسار مسبقاً حتى لا نحمل خياماً ثقيلة.',
      },
    ],
    zustimmen: [
      {
        de: 'Eine Tour am Fluss entlang ist super, weil es dort kaum steile Berge gibt und die Landschaft wunderschön ist.',
        ar: 'جولة بمحاذاة النهر رائعة لأنها لا تحتوي على مرتفعات قاسية والمناظر خلابة.',
      },
      {
        de: 'Ja, in einer Pension zu übernachten ist viel bequemer, besonders nach 50 Kilometern auf dem Fahrrad!',
        ar: 'نعم، المبيت في نزل أريح بكثير خاصة بعد 50 كيلومتراً على الدراجة!',
      },
      {
        de: 'Und falls jemand kein gutes Fahrrad hat, können wir für ihn einfach ein E-Bike ausleihen.',
        ar: 'وإذا لم يكن لدى أحد دراجة جيدة، يمكننا ببساطة استئجار دراجة كهربائية له.',
      },
    ],
    widersprechen: [
      {
        de: 'Für die Anfahrt bis zum Startpunkt ist das Fahrrad zu weit. Könnten wir die Räder nicht erst mit dem Auto oder Zug dorthin bringen?',
        ar: 'للوصول إلى نقطة البداية المسافة بعيدة بالدراجة. ألا ننقل الدراجات أولاً بالسيارة أو القطار إلى هناك؟',
      },
      {
        de: 'Pensionen sind im Sommer schnell ausgebucht und teurer. Wie wäre es stattdessen auf einem Campingplatz mit kleinen Holzhütten?',
        ar: 'النُزُل تُحجز بسرعة في الصيف وتكون أغلى. ما رأيك بمخيم يحتوي على أكواخ خشبية صغيرة؟',
      },
      {
        de: '50 Kilometer pro Tag sind für ungeübte Freunde zu viel. Planen wir lieber entspannte 30 Kilometer pro Tag ein.',
        ar: '50 كيلومتراً في اليوم كثيرة على الأصدقاء غير المعتادين. لنخطط لـ 30 كيلومتراً مريحة يومياً.',
      },
    ],
    einigung: [
      {
        de: 'Abgemacht! Wir fahren mit fünf Personen am ersten Mai-Wochenende, bringen die Fahrräder im Zug zum Startpunkt und radeln 30 Kilometer am Tag.',
        ar: 'اتفقنا! نذهب بخمسة أشخاص في أول عطلة نهاية أسبوع من مايو، ننقل الدراجات بالقطار لنقطة البداية ونقود 30 كم يومياً.',
      },
      {
        de: 'Ich plane die Route und reserviere die beiden Übernachtungen, und du fragst die Freunde und kümmerst dich um Flickzeug und Helme.',
        ar: 'أنا أخطط للمسار وأحجز ليلتي المبيت، وأنت تسأل الأصدقاء وتهتم بأدوات الإصلاح والخوذات.',
      },
      {
        de: 'Super, das wird ein richtig tolles Abenteuer!',
        ar: 'رائع، ستكون مغامرة جميلة جداً!',
      },
    ],
  },
  {
    id: 'b1-s3-25-wochenende-waldhaus',
    code: 'B1-S3-25',
    taskNumber: 25,
    pdfPage: 31,
    title: 'Wochenende im Waldhaus',
    categoryId: 'reisen-uebernachtungen',
    isTraining: true,
    isFreeForGuests: false,
    aufgabeDe:
      'Verbringen Sie mit Ihrem Partner und gemeinsamen Freunden ein Wochenende in einem gemieteten Häuschen im Wald. Besprechen Sie verschiedene Möglichkeiten und entscheiden Sie gemeinsam.',
    summaryAr: 'بغيتو تكريو دار صغيرة وسط الغابة وتدوزو فيها الويكاند مع صحابكم.',
    planungspunkte: [
      'In welcher Gegend möchten Sie wohnen?',
      'Welches Wochenende passt?',
      'Was kostet das Haus?',
    ],
    vorschlaege: [
      {
        de: 'Ich schlage vor, dass wir ein gemütliches Holzhaus im Schwarzwald oder im Harz mieten, weil die Natur dort traumhaft ist.',
        ar: 'أقترح أن نستأجر بيتاً خشبياً مريحاً في الغابة السوداء أو منطقة هارتس لأن الطبيعة هناك ساحرة.',
      },
      {
        de: 'Als Termin würde das übernächste Wochenende von Freitagnachmittag bis Sonntagabend gut passen.',
        ar: 'كموعد سيناسبنا نهاية الأسبوع بعد القادمة من بعد ظهر الجمعة حتى مساء الأحد.',
      },
      {
        de: 'Ein Ferienhaus für sechs Personen kostet ungefähr 300 Euro fürs Wochenende, also nur 50 Euro pro Person.',
        ar: 'منزل عطلات لستة أشخاص يكلف حوالي 300 يورو لعطلة نهاية الأسبوع، أي 50 يورو فقط للشخص.',
      },
    ],
    zustimmen: [
      {
        de: '50 Euro pro Person für zwei Nächte im Wald finde ich absolut bezahlbar!',
        ar: '50 يورو للشخص لليلتين في الغابة أراها مناسبة جداً!',
      },
      {
        de: 'Der Schwarzwald klingt herrlich – dort können wir tagsüber wandern und abends am Kamin sitzen.',
        ar: 'الغابة السوداء تبدو رائعة، حيث يمكننا المشي نهاراً والجلوس أمام المدفأة مساءً.',
      },
      {
        de: 'Ja, wir sollten auch darauf achten, dass das Haus eine gute Küche hat, damit wir zusammen kochen können.',
        ar: 'نعم، يجب أن نتأكد أيضاً أن في البيت مطبخاً جيداً حتى نطبخ معاً.',
      },
    ],
    widersprechen: [
      {
        de: 'Der Schwarzwald ist für nur zwei Tage etwas weit zu fahren. Wäre eine ruhige Waldgegend, die höchstens zwei Stunden entfernt ist, nicht besser?',
        ar: 'الغابة السوداء بعيدة قليلاً ليومين فقط. أليست منطقة غابات هادئة تبعد ساعتين على الأكثر أفضل؟',
      },
      {
        de: 'Am übernächsten Wochenende hat eine Freundin leider Dienst. Könnten wir eine Woche später fahren?',
        ar: 'في نهاية الأسبوع بعد القادمة لدى صديقتنا عمل للأسف. هل يمكننا الذهاب بعد أسبوع؟',
      },
      {
        de: 'Vergessen wir nicht die Nebenkosten für Endreinigung und Strom – rechnen wir lieber mit 65 Euro pro Person.',
        ar: 'لا ننسَ التكاليف الإضافية للتنظيف والكهرباء، فلنحسب 65 يورو للشخص احتياطاً.',
      },
    ],
    einigung: [
      {
        de: 'Einverstanden! Wir buchen ein Waldhaus mit Kamin maximal zwei Stunden entfernt für das Wochenende in drei Wochen.',
        ar: 'موافق! نحجز بيتاً في الغابة بمدفأة يبعد ساعتين كحد أقصى لنهاية الأسبوع بعد ثلاثة أسابيع.',
      },
      {
        de: 'Ich vergleiche heute die Häuser und schicke die zwei besten Angebote in die Gruppe, und du kümmerst dich um die Einkaufsliste.',
        ar: 'أنا أقارن البيوت اليوم وأرسل أفضل عرضين في المجموعة، وأنت تهتم بقائمة التسوق.',
      },
      {
        de: 'Abgemacht! Das wird eine herrliche Auszeit vom Alltag.',
        ar: 'اتفقنا! ستكون استراحة رائعة من روتين الحياة اليومية.',
      },
    ],
  },
  {
    id: 'b1-s3-26-schiffsreise-planen',
    code: 'B1-S3-26',
    taskNumber: 26,
    pdfPage: 32,
    title: 'Schiffsreise planen',
    categoryId: 'schiffsreise',
    isTraining: false,
    isFreeForGuests: false,
    aufgabeDe:
      'Sie und Ihre Gesprächspartnerin/Ihr Gesprächspartner möchten gemeinsam eine Schiffsreise machen. Planen Sie die Reise. Überlegen Sie sich zusammen mit Ihrer Gesprächspartnerin/Ihrem Gesprächspartner, was zu tun ist. Sie haben sich schon einen Zettel mit Notizen gemacht.',
    summaryAr: 'بغيتو تسافرو بجوج فالباخرة وتخططو للرحلة والمصاريف.',
    planungspunkte: ['Wohin?', 'Wann?', 'Wie viel Geld?'],
    vorschlaege: [
      {
        de: 'Ich schlage vor, dass wir eine schöne Schiffsreise im Mittelmeer nach Italien und Griechenland machen.',
        ar: 'أقترح أن نقوم برحلة بحرية جميلة في البحر الأبيض المتوسط إلى إيطاليا واليونان.',
      },
      {
        de: 'Der beste Zeitpunkt wäre im September, weil es dann noch warm ist, aber nicht mehr so extrem heiß und voll.',
        ar: 'أفضل وقت سيكون في شهر سبتمبر لأن الجو لا يزال دافئاً ولكنه ليس شديد الحرارة أو مزدحماً.',
      },
      {
        de: 'Unser Budget sollte bei etwa 700 Euro pro Person liegen, inklusive Kabine und Vollpension.',
        ar: 'ينبغي أن تكون ميزانيتنا حوالي 700 يورو للشخص شاملة الغرفة والوجبات الكاملة.',
      },
    ],
    zustimmen: [
      {
        de: 'September im Mittelmeer ist ein Traum! Da können wir viele Städte sehen, ohne ständig Koffer zu packen.',
        ar: 'سبتمبر في البحر المتوسط حلم جميل! هكذا نزور مدناً كثيرة دون توضيب الحقائب كل يوم.',
      },
      {
        de: 'Ja, wenn das Essen an Bord schon im Preis enthalten ist, haben wir die Ausgaben super unter Kontrolle.',
        ar: 'نعم، عندما يكون الطعام على متن الباخرة مشمولاً في السعر نتحكم بالمصاريف بشكل ممتاز.',
      },
      {
        de: 'Genau, und wenn wir früh buchen, bekommen wir oft noch einen Frühbucherrabatt.',
        ar: 'بالضبط، وإذا حجزنا مبكراً نحصل غالباً على خصم الحجز المبكر.',
      },
    ],
    widersprechen: [
      {
        de: 'Eine große Kreuzfahrt im Mittelmeer plus Flug zum Hafen ist vielleicht teurer als 700 Euro. Wie wäre es mit einer gemütlichen Flusskreuzfahrt auf dem Rhein oder der Donau?',
        ar: 'رحلة بحرية كبيرة في المتوسط مع الطيران للميناء قد تتجاوز 700 يورو. ما رأيك برحلة نهرية مريحة على نهر الراين أو الدانوب؟',
      },
      {
        de: 'Im September habe ich leider eine wichtige Prüfung. Geht es bei dir auch im Oktober?',
        ar: 'في سبتمبر لدي امتحان مهم للأسف. هل يناسبك شهر أكتوبر أيضاً؟',
      },
      {
        de: 'Eine Innenkabine ohne Fenster finde ich etwas eng. Ich würde lieber 80 Euro mehr für ein Fenster ausgeben.',
        ar: 'غرفة داخلية بلا نافذة أجدها ضيقة قليلاً. أفضل دفع 80 يورو إضافية مقابل نافذة.',
      },
    ],
    einigung: [
      {
        de: 'Abgemacht! Wir vergleichen Angebote für das Mittelmeer und die Donau im Oktober mit maximal 800 Euro pro Person.',
        ar: 'اتفقنا! نقارن عروض البحر المتوسط ونهر الدانوب في أكتوبر بميزانية قصوى 800 يورو للشخص.',
      },
      {
        de: 'Ich schaue heute im Internet nach Frühbucher-Angeboten und du fragst morgen im Reisebüro nach.',
        ar: 'أنا أبحث اليوم على الإنترنت عن عروض الحجز المبكر وأنت تسأل غداً في وكالة السفر.',
      },
      {
        de: 'Perfekt, am Wochenende entscheiden wir uns dann für die schönste Route!',
        ar: 'ممتاز، وفي عطلة نهاية الأسبوع نختار أجمل مسار!',
      },
    ],
  },
  {
    id: 'b1-s3-27-gewonnene-schiffsreise',
    code: 'B1-S3-27',
    taskNumber: 27,
    pdfPage: 33,
    title: 'Eine gewonnene Schiffsreise planen',
    categoryId: 'schiffsreise',
    isTraining: false,
    isFreeForGuests: false,
    aufgabeDe:
      'Sie und Ihre Gesprächspartnerin/Ihr Gesprächspartner haben gemeinsam eine Schiffsreise im Wert von 3000 Euro gewonnen. Planen Sie die Reise. Überlegen Sie sich zusammen mit Ihrer Gesprächspartnerin/Ihrem Gesprächspartner, was zu tun ist. Sie haben sich schon einen Zettel mit Notizen gemacht.',
    summaryAr: 'ربحتو بجوج رحلة فالباخرة قيمتها 3000 أورو. خاصكم توجدو للسفر.',
    planungspunkte: ['Wohin?', 'Wann?', 'Wie lange?', 'Visa, Pässe', 'Koffer packen'],
    vorschlaege: [
      {
        de: 'Bei einem Gewinn von 3000 Euro können wir uns eine 10-tägige Traumreise durch die norwegischen Fjorde oder das Mittelmeer leisten!',
        ar: 'مع جائزة بقيمة 3000 يورو يمكننا الاستمتاع برحلة أحلام لمدة 10 أيام عبر مضايق النرويج أو البحر المتوسط!',
      },
      {
        de: 'Als Erstes sollten wir sofort prüfen, ob unsere Reisepässe noch mindestens sechs Monate gültig sind und ob wir irgendwo ein Visum brauchen.',
        ar: 'كأول خطوة يجب أن نتحقق فوراً من أن جوازي سفرنا صالحان لستة أشهر على الأقل وهل نحتاج تأشيرة في أي بلد.',
      },
      {
        de: 'Beim Kofferpacken denken wir an bequeme Ausflugskleidung, Badekleidung, eine warme Jacke für den Abend und schicke Kleidung fürs Abendessen.',
        ar: 'عند توضيب الحقائب نتذكر ملابس مريحة للرحلات وملابس سباحة وسترة دافئة للمساء وملابس أنيقة للعشاء.',
      },
    ],
    zustimmen: [
      {
        de: 'Oh, die norwegischen Fjorde sind der Wahnsinn! Und für Norwegen brauchen wir mit unserem Aufenthaltstitel kein extra Visum.',
        ar: 'يا سلام، مضايق النرويج مذهلة! وللنرويج لا نحتاج تأشيرة إضافية ببطاقة الإقامة الأوروبية.',
      },
      {
        de: 'Stimmt, Pässe und Dokumente zuerst zu kontrollieren ist super klug, damit es am Hafen keine Probleme gibt.',
        ar: 'صحيح، فحص الجوازات والوثائق أولاً ذكي جداً حتى لا تحدث أي مشاكل في الميناء.',
      },
      {
        de: 'Ja, und wir sollten auch Reiseapotheke, Ladekabel und eine Kamera einpacken.',
        ar: 'نعم، ويجب أن نضع أيضاً أدوية السفر وشواحن الهاتف والكاميرا.',
      },
    ],
    widersprechen: [
      {
        de: 'In Norwegen ist es selbst im Sommer manchmal kühl und regnerisch. Wäre eine sonnige Reise durch Spanien, Italien und Griechenland nicht schöner?',
        ar: 'في النرويج يكون الجو أحياناً بارداً وممطراً حتى في الصيف. أليست رحلة مشمسة عبر إسبانيا وإيطاليا واليونان أجمل؟',
      },
      {
        de: 'Zehn Tage Urlaub bekomme ich im Sommer leider nicht am Stück. Könnten wir lieber eine 7-tägige Luxusreise wählen?',
        ar: 'عشرة أيام إجازة متواصلة لن أحصل عليها في الصيف للأسف. هل نختار رحلة فاخرة لمدة 7 أيام أفضل؟',
      },
      {
        de: 'Falls die Route auch außerhalb der EU hält, müssen wir uns rechtzeitig um ein Visum kümmern. Fragen wir vorher genau beim Veranstalter nach!',
        ar: 'إذا كانت الرحلة تتوقف خارج الاتحاد الأوروبي فيجب الاهتمام بالتأشيرة مبكراً. لنسأل المنظم بدقة أولاً!',
      },
    ],
    einigung: [
      {
        de: 'Perfekt! Wir nehmen die 7-tägige Mittelmeer-Schiffsreise im Sommer, dann nutzen wir die 3000 Euro optimal aus.',
        ar: 'ممتاز! نختار الرحلة البحرية لمدة 7 أيام في البحر المتوسط في الصيف، وبذلك نستفيد من الـ 3000 يورو بأفضل شكل.',
      },
      {
        de: 'Ich rufe morgen beim Veranstalter an, kläre den genauen Termin und die Pass-Vorschriften, und du schreibst unsere gemeinsame Packliste.',
        ar: 'أنا أتصل غداً بالمنظم وأؤكد الموعد الدقيق وشروط الجوازات، وأنت تكتب قائمة الحقائب المشتركة.',
      },
      {
        de: 'Abgemacht! Ich kann immer noch kaum glauben, dass wir diese Reise gewonnen haben!',
        ar: 'اتفقنا! لا أزال بالكاد أصدق أننا ربحنا هذه الرحلة!',
      },
    ],
  },
  {
    id: 'b1-s3-28-computerkurs-besuchen',
    code: 'B1-S3-28',
    taskNumber: 28,
    pdfPage: 34,
    title: 'Einen Computerkurs besuchen',
    categoryId: 'kurs-auswaehlen',
    isTraining: false,
    isFreeForGuests: false,
    aufgabeDe:
      'Sie und Ihre Gesprächspartnerin/Ihr Gesprächspartner wollen Urlaubsfotos bearbeiten. Dazu müssen Sie ein Computerprogramm erlernen. Überlegen Sie mit Ihrem Gesprächspartner/Ihrer Gesprächspartnerin, was zu tun ist. Sie haben sich schon einen Zettel mit Notizen gemacht.',
    summaryAr: 'بغيتو تعدلو تصاور العطلة وخصكم تتعلمو برنامج ديال تعديل الصور.',
    planungspunkte: [
      'Ein gutes Programm finden?',
      'Einen Kurs besuchen?',
      'Lernen mit Buch?',
      'Zeitplan?',
      'Kosten?',
    ],
    vorschlaege: [
      {
        de: 'Ich schlage vor, dass wir zuerst ein kostenloses, anfängerfreundliches Programm wie GIMP oder Canva ausprobieren.',
        ar: 'أقترح أن نجرب أولاً برنامجاً مجانياً وسهلاً للمبتدئين مثل GIMP أو Canva.',
      },
      {
        de: 'Am schnellsten lernen wir es in einem Abendkurs an der Volkshochschule, weil man dort direkt Fragen stellen kann.',
        ar: 'أسرع طريقة للتعلم هي دورة مسائية في مركز تعليم الكبار (VHS) لأننا نستطيع طرح الأسئلة مباشرة هناك.',
      },
      {
        de: 'Ein Kurs an der Volkshochschule kostet meistens nur etwa 40 bis 60 Euro für vier Abende.',
        ar: 'الدورة في مركز تعليم الكبار تكلف غالباً من 40 إلى 60 يورو فقط لأربع أمسيات.',
      },
    ],
    zustimmen: [
      {
        de: 'Ein VHS-Kurs ist eine super Idee! Mit einem Lehrer macht man viel weniger Fehler als allein.',
        ar: 'دورة في VHS فكرة رائعة! مع أستاذ يرتكب المرء أخطاءً أقل بكثير من التعلم بمفرده.',
      },
      {
        de: 'Ja, ein kostenloses Programm am Anfang ist perfekt, dann müssen wir nicht sofort teure Software kaufen.',
        ar: 'نعم، برنامج مجاني في البداية مثالي فلا نضطر لشراء برامج غالية فوراً.',
      },
      {
        de: 'Und zusätzlich können wir uns ein Übungsbuch aus der Stadtbibliothek ausleihen, dann haben wir zu Hause etwas zum Nachschlagen.',
        ar: 'وبالإضافة إلى ذلك يمكننا استعارة كتاب تمارين من مكتبة المدينة لنرجع إليه في البيت.',
      },
    ],
    widersprechen: [
      {
        de: 'Abendkurse an der VHS sind oft schon ausgebucht und zeitlich unflexibel. Wie wäre es, wenn wir zusammen mit Online-Tutorials und einem guten Buch lernen?',
        ar: 'الدورات المسائية في VHS غالباً ما تكون ممتلئة وأوقاتها غير مرنة. ما رأيك أن نتعلم معاً عبر دروس أونلاين وكتاب جيد؟',
      },
      {
        de: 'Nur mit einem Buch zu lernen finde ich etwas trocken. Praktische Übungen am eigenen Laptop helfen viel mehr.',
        ar: 'التعلم من كتاب فقط أراه جافاً بعض الشيء. التمارين العملية على الحاسوب تساعد أكثر بكثير.',
      },
      {
        de: 'Unter der Woche bin ich abends oft müde. Ein Wochenend-Workshop am Samstag wäre für mich viel besser.',
        ar: 'خلال الأسبوع أكون متعباً في المساء غالباً. ورشة عمل في عطلة نهاية الأسبوع يوم السبت ستكون أفضل لي بكثير.',
      },
    ],
    einigung: [
      {
        de: 'Abgemacht! Wir suchen einen Wochenendkurs an der Volkshochschule für unter 60 Euro und leihen uns zusätzlich ein Buch aus.',
        ar: 'اتفقنا! نبحث عن دورة نهاية أسبوع في مركز VHS بأقل من 60 يورو ونستعير كتاباً إضافياً.',
      },
      {
        de: 'Ich schaue heute auf der Website der VHS nach freien Plätzen, und du installierst das Programm schon mal zum Testen.',
        ar: 'أنا أبحث اليوم في موقع VHS عن المقاعد المتاحة، وأنت تثبّت البرنامج للتجربة المبدئية.',
      },
      {
        de: 'Prima, dann sehen unsere Urlaubsfotos bald richtig professionell aus!',
        ar: 'ممتاز، وهكذا ستبدو صور عطلتنا احترافية جداً قريباً!',
      },
    ],
  },
  {
    id: 'b1-s3-29-sprachkurs-planen',
    code: 'B1-S3-29',
    taskNumber: 29,
    pdfPage: 35,
    title: 'Einen Sprachkurs planen',
    categoryId: 'kurs-auswaehlen',
    isTraining: false,
    isFreeForGuests: false,
    aufgabeDe:
      'Sie und Ihr Freund/Ihre Freundin planen, im Sommer einen weiteren Sprachkurs zu besuchen. Überlegen Sie sich zusammen mit Ihrer Gesprächspartnerin/Ihrem Gesprächspartner, was zu tun ist. Sie haben sich schon einen Zettel mit Notizen gemacht.',
    summaryAr: 'بغيتو تزيدو تقراو لغة فكورس آخر فالصيف.',
    planungspunkte: [
      'Wo?',
      'Wann?',
      'Wie lange?',
      'Wie anmelden?',
      'Welche Sprache?',
    ],
    vorschlaege: [
      {
        de: 'Ich würde im Sommer sehr gern einen Englisch- oder Spanischkurs besuchen, weil beide Sprachen für Beruf und Reisen super nützlich sind.',
        ar: 'أود في الصيف الالتحاق بدورة إنجليزية أو إسبانية لأن كلتا اللغتين مفيدتان جداً للعمل والسفر.',
      },
      {
        de: 'Ein vierwöchiger Sommer-Intensivkurs im Juli an der Volkshochschule oder einer Sprachschule im Zentrum wäre ideal.',
        ar: 'دورة صيفية مكثفة لأربعة أسابيع في يوليو بمركز VHS أو مدرسة لغات في وسط المدينة ستكون مثالية.',
      },
      {
        de: 'Wir können uns ganz einfach online anmelden und vorher einen kurzen Einstufungstest machen.',
        ar: 'يمكننا التسجيل بسهولة عبر الإنترنت وإجراء اختبار تحديد مستوى قصير قبل ذلك.',
      },
    ],
    zustimmen: [
      {
        de: 'Englisch finde ich perfekt! Das braucht man heute fast in jedem Job.',
        ar: 'الإنجليزية أراها مثالية! نحتاجها اليوم تقريباً في كل وظيفة.',
      },
      {
        de: 'Ein Intensivkurs über vier Wochen ist toll, weil man dabei richtig schnell Fortschritte macht.',
        ar: 'دورة مكثفة لأربعة أسابيع رائعة لأننا نحقق فيها تقدماً سريعاً جداً.',
      },
      {
        de: 'Ja, zusammen zu lernen motiviert viel mehr, weil wir nach dem Kurs direkt zusammen üben können.',
        ar: 'نعم، التعلم معاً يحفّز أكثر بكثير لأننا نستطيع المراجعة معاً مباشرة بعد الدرس.',
      },
    ],
    widersprechen: [
      {
        de: 'Jeden Tag vier Stunden im Hochsommer ist vielleicht etwas anstrengend. Wie wäre es mit dreimal pro Woche am Vormittag?',
        ar: 'أربع ساعات يومياً في عزّ الصيف قد تكون متعبة قليلاً. ما رأيك بثلاث مرات في الأسبوع صباحاً؟',
      },
      {
        de: 'Im Juli bin ich zwei Wochen im Urlaub. Passt dir ein Kurs ab Anfang August auch?',
        ar: 'في يوليو سأكون في عطلة لأسبوعين. هل تناسبك دورة تبدأ مطلع أغسطس أيضاً؟',
      },
      {
        de: 'Private Sprachschulen sind oft sehr teuer. Lass uns zuerst die Preise bei der Volkshochschule vergleichen.',
        ar: 'مدارس اللغات الخاصة غالباً ما تكون غالية جداً. لنقارن الأسعار أولاً في مركز تعليم الكبار.',
      },
    ],
    einigung: [
      {
        de: 'Gut, dann melden wir uns für einen Englischkurs ab Anfang August an der Volkshochschule an, dreimal pro Woche für vier Wochen.',
        ar: 'جيد، إذن نسجل في دورة لغة إنجليزية ابتداءً من مطلع أغسطس في مركز VHS، ثلاث مرات أسبوعياً لأربعة أسابيع.',
      },
      {
        de: 'Ich schaue heute nach den freien Kursplätzen und Preisen, und wir machen am Donnerstag gemeinsam die Online-Anmeldung.',
        ar: 'أنا أتحقق اليوم من المقاعد المتاحة والأسعار، ويوم الخميس نقوم بالتسجيل الإلكتروني معاً.',
      },
      {
        de: 'Abgemacht! Ich freue mich schon darauf, wieder gemeinsam etwas Neues zu lernen.',
        ar: 'اتفقنا! أتطلع بحماس لتعلم شيء جديد معاً مرة أخرى.',
      },
    ],
  },
];
