import type { B1SprechenTeil2Topic } from '../types/b1SprechenTeil2';

export const B1_SPRECHEN_TEIL2_PART1: readonly B1SprechenTeil2Topic[] = [
  // 01. Smartphone (PDF S. 4) — GRATIS FÜR GÄSTE
  {
    id: 'b1-s2-01-smartphone',
    topicNumber: 1,
    code: 'B1-S2-01',
    title: 'Smartphone',
    categoryId: 'handy-internet-kommunikation',
    pdfPage: 4,
    isFreeForGuests: true,
    personA:
      'Manche Kinder halten schon im Kinderwagen ein Smartphone in der Hand. Fachleute sagen aber, dass Kinder unter vier Jahren gar kein Handy haben sollen und zwischen vier und sechs Jahren höchstens 20 bis 30 Minuten pro Tag. Das finde ich auch gut so.',
    personB:
      'Das Smartphone gehört zu unserem Leben. Deshalb sollten Kleinkinder auch so früh wie möglich lernen, damit umzugehen. Früher haben Kinder mit Holzspielzeug gespielt, heute spielen sie mit elektronischen Geräten. Was soll daran schlecht sein? Die Welt verändert sich eben.',
    proPersonA: [
      {
        de: 'Klare Altersgrenzen schützen die Augen und die Konzentration kleiner Kinder.',
        ar: 'تحديد عمر واضح يحمي عيون الأطفال الصغار وقدرتهم على التركيز.',
      },
      {
        de: 'Ohne Bildschirm spielen Kinder aktiver, bewegen sich mehr und sprechen mehr mit den Eltern.',
        ar: 'بدون شاشات يلعب الأطفال بنشاط أكبر ويتحركون ويتحدثون أكثر مع والديهم.',
      },
      {
        de: 'Fachleute warnen vor zu früher Handynutzung, weil sie die Entwicklung bremsen kann.',
        ar: 'يحذر الخبراء من الاستخدام المبكر جداً للهاتف لأنه قد يبطئ نمو الطفل.',
      },
    ],
    contraPersonB: [
      {
        de: 'Digitale Geräte gehören heute zum Alltag, deshalb hilft ein früher und sicherer Umgang.',
        ar: 'الأجهزة الرقمية جزء من حياتنا اليومية، لذا يساعد التعامل المبكر والآمن معها.',
      },
      {
        de: 'Es gibt gute Lern-Apps und Kinderlieder, die spielerisch Wissen vermitteln können.',
        ar: 'توجد تطبيقات تعليمية وأغانٍ مفيدة للأطفال تنقل المعرفة بطريقة ممتعة.',
      },
      {
        de: 'Ein strenges Verbot macht das Smartphone für Kinder oft noch interessanter.',
        ar: 'المنع الصارم يجعل الهاتف الذكي أكثر جاذبية وفضولاً للأطفال غالباً.',
      },
    ],
    opinionSamples: [
      {
        de: 'Meiner Meinung nach hat Person A recht, weil Kleinkinder unter vier Jahren lieber draußen spielen sollten.',
        ar: 'في رأيي أن الشخص A على حق، لأن الأطفال دون الرابعة ينبغي أن يلعبوا في الخارج.',
      },
      {
        de: 'Ich habe bei meinem kleinen Neffen erlebt, dass er nach einer halben Stunde am Handy sehr unruhig wird.',
        ar: 'لقد لاحظت مع ابن أخي الصغير أنه يصبح متوتراً جداً بعد نصف ساعة على الهاتف.',
      },
      {
        de: 'Ich finde einen Mittelweg am besten: erst ab fünf oder sechs Jahren und nur kurz gemeinsam mit den Eltern.',
        ar: 'أرى أن الحل الوسط هو الأفضل: بدءاً من عمر الخامسة أو السادسة ولمدة قصيرة مع الوالدين فقط.',
      },
    ],
    partnerQuestions: [
      {
        tagDe: 'Nachfragen',
        de: 'Ab welchem Alter sollten Kinder deiner Meinung nach ein eigenes Smartphone bekommen?',
        ar: 'في رأيك، من أي عمر ينبغي أن يحصل الأطفال على هاتف ذكي خاص بهم؟',
      },
      {
        tagDe: 'Zustimmen',
        de: 'Da stimme ich dir voll zu! Bewegung und echtes Spielzeug sind für Kleinkinder viel wichtiger.',
        ar: 'أوافقك الرأي تماماً! الحركة والألعاب الحقيقية أهم بكثير للأطفال الصغار.',
      },
      {
        tagDe: 'Widersprechen',
        de: 'Das sehe ich etwas anders, denn mit kurzen Lernvideos unter Aufsicht lernen Kinder heute sehr schnell.',
        ar: 'أرى الأمر بشكل مختلف قليلاً، لأن الفيديوهات التعليمية القصيرة تحت الإشراف تساعد الأطفال على التعلم بسرعة.',
      },
    ],
  },

  // 02. Smartphone in der Schule (PDF S. 4)
  {
    id: 'b1-s2-02-smartphone-in-der-schule',
    topicNumber: 2,
    code: 'B1-S2-02',
    title: 'Smartphone in der Schule',
    categoryId: 'handy-internet-kommunikation',
    pdfPage: 4,
    isFreeForGuests: false,
    personA:
      'Ich bin Lehrerin und nutze das Smartphone oft. Es ist wirklich hilfreich, wenn man sofort eine Information im Internet findet. Meine Schüler dürfen es auch im Unterricht benutzen. Dann finden sie zum Beispiel Filme, Bilder und Musik zu dem Thema, das wir gerade behandeln. Das macht ihnen Spaß.',
    personB:
      'Meine Kinder sind den ganzen Tag am Smartphone, und das nervt mich. Sie müssen nicht auch noch in der Schule damit spielen. Außerdem finde ich, dass man mit einem Smartphone sowieso nicht lernen kann. Sobald eine Nachricht kommt, konzentrieren sie sich nicht mehr auf den Unterricht.',
    proPersonA: [
      {
        de: 'Schüler können im Unterricht sofort Fakten, Wörter und aktuelle Beispiele recherchieren.',
        ar: 'يمكن للتلاميذ البحث فوراً أثناء الدرس عن المعلومات والكلمات والأمثلة الحديثة.',
      },
      {
        de: 'Videos, Bilder und Lern-Apps machen den Unterricht moderner und motivierender.',
        ar: 'الفيديوهات والصور والتطبيقات التعليمية تجعل الدرس أكثر حداثة وتحفيزاً.',
      },
      {
        de: 'Jugendliche lernen unter Anleitung der Lehrkraft, digitale Medien sinnvoll einzusetzen.',
        ar: 'يتعلم الشباب بإشراف المعلم كيفية استخدام الوسائط الرقمية بشكل هادف.',
      },
    ],
    contraPersonB: [
      {
        de: 'Ständige Nachrichten aus sozialen Netzwerken lenken stark vom Unterricht ab.',
        ar: 'الرسائل المستمرة من شبكات التواصل الاجتماعي تشتت الانتباه بقوة عن الدرس.',
      },
      {
        de: 'Viele Kinder nutzen das Handy schon in der Freizeit zu lange und brauchen bildschirmfreie Pausen.',
        ar: 'يستخدم كثير من الأطفال الهاتف طويلاً في وقت الفراغ ويحتاجون إلى فترات راحة دون شاشات.',
      },
      {
        de: 'Ohne Smartphone schreiben und merken sich Schüler den Stoff oft gründlicher.',
        ar: 'بدون الهاتف الذكي يكتب التلاميذ ويحفظون المادة الدراسية بشكل أعمق غالباً.',
      },
    ],
    opinionSamples: [
      {
        de: 'Ich bin der Meinung, dass Smartphones im Unterricht nur für bestimmte Aufgaben erlaubt sein sollten.',
        ar: 'أرى أنه ينبغي السماح بالهواتف الذكية في الصف فقط لمهام تعليمية محددة.',
      },
      {
        de: 'In meinem Deutschkurs nutzen wir manchmal Wörterbuch-Apps, aber ansonsten bleiben die Handys in der Tasche.',
        ar: 'في دورة اللغة الألمانية نستخدم أحياناً تطبيقات القاموس، لكن بقية الوقت تبقى الهواتف في الحقيبة.',
      },
      {
        de: 'Wenn es klare Regeln gibt, stört das Handy nicht, sondern hilft wirklich beim Lernen.',
        ar: 'إذا وُجدت قواعد واضحة فإن الهاتف لا يزعج، بل يساعد حقاً في التعلم.',
      },
    ],
    partnerQuestions: [
      {
        tagDe: 'Nachfragen',
        de: 'Durftest du früher in deiner Schule das Handy benutzen oder war es streng verboten?',
        ar: 'هل كان يُسمح لك باستخدام الهاتف في مدرستك سابقاً أم كان ممنوعاً بشدة؟',
      },
      {
        tagDe: 'Zustimmen',
        de: 'Genau das denke ich auch: Klare Regeln im Klassenzimmer sind die beste Lösung.',
        ar: 'هذا بالضبط ما أعتقده أيضاً: القواعد الواضحة داخل الصف هي الحل الأفضل.',
      },
      {
        tagDe: 'Widersprechen',
        de: 'Ich bin da anderer Meinung, weil Schul-Tablets viel besser geeignet sind als private Handys.',
        ar: 'لي رأي آخر هنا، لأن الأجهزة اللوحية المدرسية أنسب بكثير من الهواتف الخاصة.',
      },
    ],
  },

  // 03. Handy (PDF S. 5)
  {
    id: 'b1-s2-03-handy',
    topicNumber: 3,
    code: 'B1-S2-03',
    title: 'Handy',
    categoryId: 'handy-internet-kommunikation',
    pdfPage: 5,
    isFreeForGuests: false,
    personA:
      'Das Thema ist nicht neu, aber immer noch sehr nervig. Überall sieht man Menschen, die sich mit ihren Handys beschäftigen. Es kann doch nicht sein, dass ein kleines Gerät unser ganzes Leben bestimmt. Nicht einmal auf der Autobahn können manche Menschen die Finger davon lassen.',
    personB:
      'Mein Handy ist mein ständiger Begleiter. Inzwischen kann ich ohne Geld und Schlüssel das Haus verlassen, aber nicht ohne mein Handy. Und ich muss zugeben, zum Telefonieren brauche ich es gar nicht so oft. Viel wichtiger sind mein Terminplaner und meine Apps.',
    proPersonA: [
      {
        de: 'Zu viel Handynutzung macht abhängig und stört echte Gespräche im Alltag.',
        ar: 'الإفراط في استخدام الهاتف يسبب الإدمان ويؤثر سلباً على المحادثات الحقيقية.',
      },
      {
        de: 'Am Steuer ist das Handy extrem gefährlich und verursacht schwere Unfälle.',
        ar: 'استخدام الهاتف أثناء القيادة خطير للغاية ويسبب حوادث جسيمة.',
      },
      {
        de: 'Wer ständig aufs Display schaut, verpasst schöne Momente in seiner Umgebung.',
        ar: 'من ينظر باستمرار إلى الشاشة يفوّت اللحظات الجميلة من حوله.',
      },
    ],
    contraPersonB: [
      {
        de: 'Das Handy ersetzt heute Kalender, Fahrkarte, Navigation, Kamera und sogar das Portemonnaie.',
        ar: 'يغني الهاتف اليوم عن المفكرة والتذكرة والملاحة والكاميرا وحتى المحفظة.',
      },
      {
        de: 'Im Notfall oder bei Terminänderungen ist man sofort erreichbar.',
        ar: 'في حالات الطوارئ أو عند تغيير المواعيد يمكن الوصول إلى الشخص فوراً.',
      },
      {
        de: 'Praktische Apps sparen im Alltag viel Zeit bei Bankgeschäften und Organisation.',
        ar: 'التطبيقات العملية توفر الكثير من الوقت في المعاملات البنكية والتنظيم اليومي.',
      },
    ],
    opinionSamples: [
      {
        de: 'Ich verstehe beide Seiten, weil das Handy extrem praktisch ist, aber auch schnell zur Sucht werden kann.',
        ar: 'أتفهم كلا الرأيين، لأن الهاتف عملي جداً ولكنه قد يتحول بسرعة إلى إدمان.',
      },
      {
        de: 'Aus eigener Erfahrung weiß ich, dass ich ohne meine Kalender- und Fahrplan-App kaum noch auskomme.',
        ar: 'من تجربتي الشخصية أعرف أنني بالكاد أستطيع الاستغناء عن تطبيق المواعيد والمواصلات.',
      },
      {
        de: 'Trotzdem lege ich mein Handy beim Essen mit Freunden und beim Autofahren konsequent weg.',
        ar: 'ومع ذلك أضع هاتفي جانباً بحزم عند تناول الطعام مع الأصدقاء وأثناء القيادة.',
      },
    ],
    partnerQuestions: [
      {
        tagDe: 'Nachfragen',
        de: 'Könntest du einen ganzen Tag ohne dein Handy verbringen, oder würde dir etwas fehlen?',
        ar: 'هل يمكنك قضاء يوم كامل بدون هاتفك، أم ستشعر بأن شيئاً ينقصك؟',
      },
      {
        tagDe: 'Zustimmen',
        de: 'Du hast völlig recht, beim Autofahren sollte das Handy absolut tabu sein.',
        ar: 'معك كل الحق، أثناء القيادة يجب أن يكون الهاتف ممنوعاً تماماً.',
      },
      {
        tagDe: 'Widersprechen',
        de: 'Ich sehe das nicht so streng – das Problem ist nicht das Handy, sondern wie wir es benutzen.',
        ar: 'لا أرى الأمر بهذه الصرامة؛ المشكلة ليست في الهاتف نفسه بل في طريقة استخدامنا له.',
      },
    ],
  },

  // 04. Handynutzung in öffentlichen Verkehrsmitteln (PDF S. 5)
  {
    id: 'b1-s2-04-handynutzung-oepnv',
    topicNumber: 4,
    code: 'B1-S2-04',
    title: 'Handynutzung in öffentlichen Verkehrsmitteln',
    categoryId: 'handy-internet-kommunikation',
    pdfPage: 5,
    isFreeForGuests: false,
    personA:
      'Beim täglichen Pendeln mit Bus und Bahn ist mein Smartphone ein unverzichtbarer Begleiter. Ich nutze es, um Nachrichten zu schreiben, Musik zu hören und mit Lern-Apps die Fahrzeit sinnvoll zu nutzen. So wird jede Fahrt nicht nur angenehmer, sondern auch produktiver. Dank moderner Technik kann ich unterwegs flexibel und vernetzt bleiben.',
    personB:
      'Früher schätzte ich die Fahrten mit Bus und Bahn sehr – die ruhige Atmosphäre und die Gespräche mit anderen Fahrgästen waren etwas Besonderes. Heute ist das anders: Überall höre ich laute Musik oder Telefonate, und die meisten Menschen starren nur auf ihre Handys. Selbst in Gruppen spricht kaum noch jemand miteinander. Ich finde das wirklich schade.',
    proPersonA: [
      {
        de: 'Pendler können lange Fahrzeiten sinnvoll zum Lernen, Lesen oder Organisieren nutzen.',
        ar: 'يستطيع المسافرون يومياً استغلال وقت الرحلة الطويل في التعلم أو القراءة أو التنظيم.',
      },
      {
        de: 'Mit Kopfhörern kann man entspannt Musik oder Podcasts hören, ohne andere zu stören.',
        ar: 'باستخدام سماعات الأذن يمكن الاستماع بهدوء للموسيقى أو البودكاست دون إزعاج الآخرين.',
      },
      {
        de: 'Bei Verspätungen kann man schnell Anschlussverbindungen prüfen oder Bescheid geben.',
        ar: 'عند تأخر القطار يمكن التحقق بسرعة من المواصلات البديلة أو إبلاغ الآخرين.',
      },
    ],
    contraPersonB: [
      {
        de: 'Laute Telefonate und Videos ohne Kopfhörer stören die Ruhe der anderen Fahrgäste.',
        ar: 'المكالمات العالية ومشاهدة الفيديوهات بدون سماعات تزعج هدوء بقية الركاب.',
      },
      {
        de: 'Durch das ständige Starren aufs Display entstehen kaum noch nette Gespräche unterwegs.',
        ar: 'بسبب التحديق المستمر في الشاشة لم تعد تحدث محادثات لطيفة أثناء الطريق.',
      },
      {
        de: 'Selbst Freunde, die zusammen fahren, reden oft weniger miteinander.',
        ar: 'حتى الأصدقاء الذين يسافرون معاً يتحدثون بشكل أقل فيما بينهم غالباً.',
      },
    ],
    opinionSamples: [
      {
        de: 'Ich finde, man darf das Handy in Bus und Bahn gern benutzen, solange man Rücksicht auf andere nimmt.',
        ar: 'أرى أنه لا بأس باستخدام الهاتف في الحافلة والقطار طالما نراعي الآخرين.',
      },
      {
        de: 'Ich selbst lerne im Zug oft deutsche Vokabeln mit einer App und trage dabei immer Kopfhörer.',
        ar: 'أنا نفسي أتعلم في القطار مفردات ألمانية عبر تطبيق وأضع السماعات دائماً.',
      },
      {
        de: 'Was mich aber wirklich nervt, sind laute Videotelefonate direkt neben mir.',
        ar: 'لكن ما يزعجني حقاً هو مكالمات الفيديو الصاخبة بجانبي مباشرة.',
      },
    ],
    partnerQuestions: [
      {
        tagDe: 'Nachfragen',
        de: 'Was machst du am liebsten, wenn du länger mit dem Bus oder der Bahn fährst?',
        ar: 'ماذا تفضل أن تفعل عندما تسافر لمدة طويلة بالحافلة أو القطار؟',
      },
      {
        tagDe: 'Zustimmen',
        de: 'Das stimmt absolut! Mit Kopfhörern und ohne lautes Telefonieren ist es für alle angenehm.',
        ar: 'هذا صحيح تماماً! مع السماعات ودون مكالمات صاخبة تكون الرحلة مريحة للجميع.',
      },
      {
        tagDe: 'Widersprechen',
        de: 'Ehrlich gesagt spreche ich im Zug sowieso selten mit Fremden, deshalb finde ich mein Handy dort ideal.',
        ar: 'بصراحة نادراً ما أتحدث مع الغرباء في القطار، لذلك أجد هاتفي مثالياً هناك.',
      },
    ],
  },

  // 05. Immer online (PDF S. 6)
  {
    id: 'b1-s2-05-immer-online',
    topicNumber: 5,
    code: 'B1-S2-05',
    title: 'Immer online',
    categoryId: 'handy-internet-kommunikation',
    pdfPage: 6,
    isFreeForGuests: false,
    personA:
      'Ich bin lieber offline. Zu viel Zeit am Bildschirm ist nicht gut für die Gesundheit. Ich sehe das bei meinen Kindern: Sie spielen ständig am Computer. Ich finde, man sollte das Internet nur gezielt nutzen.',
    personB:
      'Ich bin immer online, denn tagsüber arbeite ich am Computer. Abends sitze ich mit meinem Notebook da, spiele ein Musikinstrument und arbeite noch etwas. Danach ruhe ich mich aus. Ich habe das Gefühl, dass ich offline gehen könnte, aber dabei fühle ich mich nicht wohl.',
    proPersonA: [
      {
        de: 'Weniger Bildschirmzeit schont Augen, Rücken und verbessert die Schlafqualität.',
        ar: 'تقليل وقت الشاشة يحمي العيون والظهر ويحسّن جودة النوم.',
      },
      {
        de: 'Bewusste Offline-Zeiten verhindern Stress und das Gefühl, ständig erreichbar sein zu müssen.',
        ar: 'أوقات الانفصال الواعية تمنع التوتر والشعور بضرورة التواجد الدائم.',
      },
      {
        de: 'Wer das Internet gezielt nutzt, hat mehr Zeit für Familie, Natur und echte Hobbys.',
        ar: 'من يستخدم الإنترنت بشكل هادف يملك وقتاً أطول للعائلة والطبيعة والهوايات الحقيقية.',
      },
    ],
    contraPersonB: [
      {
        de: 'Für viele Berufe, Kurse und Projekte ist man heute fast den ganzen Tag auf das Internet angewiesen.',
        ar: 'في كثير من المهن والدورات والمشاريع يعتمد المرء اليوم على الإنترنت معظم اليوم.',
      },
      {
        de: 'Online findet man schnell Inspiration, Noten, Lernvideos und Kontakt zu Freunden weltweit.',
        ar: 'عبر الإنترنت نجد بسرعة الإلهام والفيديوهات التعليمية والتواصل مع الأصدقاء حول العالم.',
      },
      {
        de: 'Viele Menschen fühlen sich sicherer und informierter, wenn sie jederzeit verbunden sind.',
        ar: 'يشعر كثير من الناس بأمان واطلاع أكبر عندما يكونون متصلين في أي وقت.',
      },
    ],
    opinionSamples: [
      {
        de: 'Ich stimme Person A zu, denn dauernd online zu sein macht auf Dauer müde und unkonzentriert.',
        ar: 'أوافق الشخص A، لأن البقاء متصلاً باستمرار يسبب التعب وقلة التركيز على المدى الطويل.',
      },
      {
        de: 'Früher habe ich bis spät in die Nacht auf mein Handy geschaut und schlecht geschlafen.',
        ar: 'في السابق كنت أنظر إلى هاتفي حتى وقت متأخر من الليل وكنت أنام بشكل سيئ.',
      },
      {
        de: 'Seit ich ab 22 Uhr das WLAN ausschalte, bin ich am nächsten Morgen viel fitter.',
        ar: 'منذ أن أطفئ الواي فاي الساعة العاشرة مساءً أستيقظ في الصباح بنشاط أكبر بكثير.',
      },
    ],
    partnerQuestions: [
      {
        tagDe: 'Nachfragen',
        de: 'Wie viele Stunden am Tag bist du ungefähr online, und machst du manchmal bewusst Pause?',
        ar: 'كم ساعة تقريباً تكون متصلاً بالإنترنت يومياً، وهل تأخذ استراحة واعية أحياناً؟',
      },
      {
        tagDe: 'Zustimmen',
        de: 'Ja, das kenne ich gut! Eine digitale Pause am Abend tut dem Kopf wirklich gut.',
        ar: 'نعم، أعرف ذلك جيداً! الاستراحة الرقمية في المساء تفيد الذهن حقاً.',
      },
      {
        tagDe: 'Widersprechen',
        de: 'Für mich ist es schwer, offline zu sein, weil meine Familie im Ausland lebt und wir täglich schreiben.',
        ar: 'يصعب عليّ أن أكون غير متصل، لأن عائلتي تعيش في الخارج ونتراسل يومياً.',
      },
    ],
  },

  // 06. TikTok (PDF S. 6)
  {
    id: 'b1-s2-06-tiktok',
    topicNumber: 6,
    code: 'B1-S2-06',
    title: 'TikTok',
    categoryId: 'handy-internet-kommunikation',
    pdfPage: 6,
    isFreeForGuests: false,
    personA:
      'Unsere Tochter postet regelmäßig Videos auf TikTok. Anfangs habe ich mir Sorgen gemacht. Aber nun sehe ich, wie gut es ihr tut. Sie hat wirklich Talent als Schauspielerin und Sängerin, und das kann sie so mit anderen teilen. Ihre Videos haben viel Erfolg.',
    personB:
      'Manche Menschen verbringen Stunden mit TikTok-Videos. Das ist doch reine Zeitverschwendung. Warum sollten einem die Darstellungen und Meinungen fremder Leute wichtig sein? Ich würde mir lieber ein schönes Hobby suchen. Es gibt so viele Möglichkeiten.',
    proPersonA: [
      {
        de: 'Kreative junge Menschen können ihre Talente wie Musik, Schauspiel oder Kochen zeigen.',
        ar: 'يستطيع الشباب المبدعون عرض مواهبهم مثل الموسيقى أو التمثيل أو الطبخ.',
      },
      {
        de: 'Positive Rückmeldungen stärken das Selbstbewusstsein und bringen neue Kontakte.',
        ar: 'التعليقات الإيجابية تقوّي الثقة بالنفس وتفتح باباً لتعارف جديد.',
      },
      {
        de: 'Es gibt dort auch kurze Lernvideos, zum Beispiel für Deutsch, Sport oder Rezepte.',
        ar: 'توجد هناك أيضاً فيديوهات تعليمية قصيرة، مثلاً لتعلم الألمانية أو الرياضة أو الوصفات.',
      },
    ],
    contraPersonB: [
      {
        de: 'Man verliert beim Scrollen sehr leicht das Zeitgefühl und verschwendet Stunden.',
        ar: 'يفقد المرء بسهولة الإحساس بالوقت أثناء التصفح ويضيع ساعات طويلة.',
      },
      {
        de: 'Viele Videos sind oberflächlich oder verbreiten falsche Informationen.',
        ar: 'كثير من الفيديوهات سطحية أو تنشر معلومات غير صحيحة.',
      },
      {
        de: 'Wer eigene Videos postet, muss vorsichtig mit Datenschutz und negativen Kommentaren sein.',
        ar: 'من ينشر فيديوهات خاصة يجب أن يحذر بشأن حماية البيانات والتعليقات السلبية.',
      },
    ],
    opinionSamples: [
      {
        de: 'Meiner Ansicht nach kommt es darauf an, wie man TikTok nutzt – kreativ oder nur passiv.',
        ar: 'في نظري يتوقف الأمر على كيفية استخدام تيك توك: بشكل إبداعي أم بشكل سلبي فقط.',
      },
      {
        de: 'Ich schaue mir manchmal kurze Deutsch-Tipps an, aber ich stelle mir einen Timer auf 15 Minuten.',
        ar: 'أشاهد أحياناً نصائح قصيرة للألمانية، لكني أضبط مؤقتاً لمدة 15 دقيقة فقط.',
      },
      {
        de: 'Für Kinder und Jugendliche sollten Eltern unbedingt darauf achten, was sie dort veröffentlichen.',
        ar: 'بالنسبة للأطفال والمراهقين يجب على الوالدين الانتباه حتماً لما ينشرونه هناك.',
      },
    ],
    partnerQuestions: [
      {
        tagDe: 'Nachfragen',
        de: 'Nutzt du selbst TikTok oder andere Video-Apps, und welche Inhalte schaust du dir an?',
        ar: 'هل تستخدم تيك توك أو تطبيقات فيديو أخرى، وما نوع المحتوى الذي تشاهده؟',
      },
      {
        tagDe: 'Zustimmen',
        de: 'Da hast du recht: Als Lernhilfe ist es toll, aber stundenlanges Scrollen bringt nichts.',
        ar: 'معك حق: كوسيلة مساعدة للتعلم هو رائع، لكن التصفح لساعات طويلة لا يفيد.',
      },
      {
        tagDe: 'Widersprechen',
        de: 'Ich finde TikTok gar nicht so schlecht, weil es nach einem harten Tag einfach lustig und entspannend ist.',
        ar: 'لا أرى تيك توك سيئاً لهذه الدرجة، لأنه مسلٍّ ومريح بعد يوم عمل شاق.',
      },
    ],
  },

  // 07. Brief oder E-Mail (PDF S. 7)
  {
    id: 'b1-s2-07-brief-oder-email',
    topicNumber: 7,
    code: 'B1-S2-07',
    title: 'Brief oder E-Mail',
    categoryId: 'handy-internet-kommunikation',
    pdfPage: 7,
    isFreeForGuests: false,
    personA:
      'Ich finde es schade, dass viele Menschen nicht mehr mit der Hand schreiben wollen. Ich freue mich immer über einen handgeschriebenen Brief oder eine Karte, zum Beispiel zum Geburtstag. Das ist viel persönlicher als eine E-Mail oder eine Nachricht am Telefon.',
    personB:
      'Briefe schreibe ich nie. Wozu auch? Es dauert viel zu lange, bis ein Brief endlich ankommt. Eine E-Mail oder eine Nachricht per Telefon ist sofort beim Empfänger. Dabei kann ich auch Emojis benutzen. Briefe finde ich altmodisch.',
    proPersonA: [
      {
        de: 'Ein handgeschriebener Brief zeigt Wertschätzung, weil man sich bewusst Zeit nimmt.',
        ar: 'الرسالة المكتوبة بخط اليد تُظهر التقدير لأن الكاتب يخصص وقتاً حقيقياً لها.',
      },
      {
        de: 'Briefe und Postkarten kann man aufbewahren und noch Jahre später gern wieder lesen.',
        ar: 'يمكن الاحتفاظ بالرسائل والبطاقات البريدية وإعادة قراءتها بسرور بعد سنوات.',
      },
      {
        de: 'Zu besonderen Anlässen wie Geburtstagen wirkt eine echte Karte viel herzlicher.',
        ar: 'في المناسبات الخاصة مثل أعياد الميلاد تبدو البطاقة الحقيقية أكثر دفئاً وحميمية.',
      },
    ],
    contraPersonB: [
      {
        de: 'E-Mails und Chatnachrichten kommen weltweit in Sekunden an und kosten kein Porto.',
        ar: 'الرسائل الإلكترونية والدردشة تصل حول العالم خلال ثوانٍ ولا تكلف طوابع بريدية.',
      },
      {
        de: 'Man kann Fotos, Dokumente und Emojis direkt mitschicken und Fehler leicht korrigieren.',
        ar: 'يمكن إرفاق الصور والمستندات والرموز التعبيرية بسهولة وتصحيح الأخطاء بسرعة.',
      },
      {
        de: 'Digitale Kommunikation spart Papier und ist im Berufsalltag unverzichtbar.',
        ar: 'التواصل الرقمي يوفر الورق ولا غنى عنه في الحياة المهنية اليومية.',
      },
    ],
    opinionSamples: [
      {
        de: 'Im Alltag schreibe ich natürlich fast nur E-Mails und Nachrichten, weil es schnell und einfach geht.',
        ar: 'في الحياة اليومية أكتب بالطبع رسائل إلكترونية فقط تقريباً لأنها سريعة وسهلة.',
      },
      {
        de: 'Trotzdem schicke ich meiner Familie aus dem Urlaub immer noch gern eine echte Postkarte.',
        ar: 'مع ذلك ما زلت أحب أن أرسل لعائلتي بطاقة بريدية حقيقية من العطلة.',
      },
      {
        de: 'Ich finde, beides hat seinen Platz: E-Mails für den Alltag und handgeschriebene Karten für Feste.',
        ar: 'أعتقد أن لكليهما مكانه: البريد الإلكتروني لليوميات والبطاقات اليدوية للمناسبات.',
      },
    ],
    partnerQuestions: [
      {
        tagDe: 'Nachfragen',
        de: 'Wann hast du zum letzten Mal einen Brief oder eine Postkarte mit der Hand geschrieben?',
        ar: 'متى كانت آخر مرة كتبت فيها رسالة أو بطاقة بريدية بخط اليد؟',
      },
      {
        tagDe: 'Zustimmen',
        de: 'Das sehe ich genauso! Über eine echte Geburtstagskarte freut man sich viel mehr als über eine SMS.',
        ar: 'أرى الأمر بالمثل تماماً! يفرح المرء ببطاقة عيد ميلاد حقيقية أكثر بكثير من رسالة نصية.',
      },
      {
        tagDe: 'Widersprechen',
        de: 'Ich persönlich finde Sprachnachrichten und Fotos am Handy genauso persönlich wie einen Brief.',
        ar: 'أنا شخصياً أجد الرسائل الصوتية والصور على الهاتف شخصية بقدر الرسالة الورقية.',
      },
    ],
  },

  // 08. Lebensmittel im Internet (PDF S. 8)
  {
    id: 'b1-s2-08-lebensmittel-im-internet',
    topicNumber: 8,
    code: 'B1-S2-08',
    title: 'Lebensmittel im Internet',
    categoryId: 'einkaufen-geld',
    pdfPage: 8,
    isFreeForGuests: false,
    personA:
      'Ich kaufe oft Lebensmittel im Internet. Das spart viel Zeit, denn ich muss nicht lange an der Supermarktkasse warten. Außerdem kann ich auch um Mitternacht einkaufen, wenn die Geschäfte schon geschlossen sind.',
    personB:
      'Lebensmittel kaufe ich am liebsten auf dem Markt. Da ist alles frisch und ich kann mich mit dem Verkäufer unterhalten. Ich möchte die Waren in die Hand nehmen, bevor ich sie kaufe. Das geht im Internet natürlich nicht.',
    proPersonA: [
      {
        de: 'Online-Einkauf spart viel Zeit, weil man nicht anfahren und nicht an der Kasse anstehen muss.',
        ar: 'التسوق عبر الإنترنت يوفر الكثير من الوقت دون تنقل أو انتظار عند الصندوق.',
      },
      {
        de: 'Man kann rund um die Uhr bestellen, auch abends nach der Arbeit oder am Wochenende.',
        ar: 'يمكن الطلب على مدار الساعة، حتى في المساء بعد العمل أو في عطلة نهاية الأسبوع.',
      },
      {
        de: 'Schwere Einkäufe wie Getränke werden direkt bis an die Wohnungstür geliefert.',
        ar: 'المشتريات الثقيلة مثل المشروبات تُوصَّل مباشرة إلى باب الشقة.',
      },
    ],
    contraPersonB: [
      {
        de: 'Auf dem Markt oder im Laden kann man Obst und Gemüse selbst ansehen und auf Frische prüfen.',
        ar: 'في السوق أو المتجر يمكن فحص الفواكه والخضروات بنفسك والتأكد من طزاجتها.',
      },
      {
        de: 'Man hat persönlichen Kontakt zu Verkäufern und bekommt gute Tipps zur Zubereitung.',
        ar: 'يوجد تواصل شخصي مع البائعين والحصول على نصائح مفيدة حول التحضير.',
      },
      {
        de: 'Online-Lieferungen verursachen oft extra Lieferkosten und viel Verpackungsmüll.',
        ar: 'التوصيل عبر الإنترنت يسبب غالباً رسوم توصيل إضافية وكثيراً من نفايات التغليف.',
      },
    ],
    opinionSamples: [
      {
        de: 'Ich kaufe frisches Obst, Gemüse und Brot lieber selbst im Geschäft oder auf dem Markt.',
        ar: 'أفضل شراء الفواكه والخضروات الطازجة والخبز بنفسي من المتجر أو السوق.',
      },
      {
        de: 'Aber für schwere Sachen oder wenn ich krank bin, finde ich einen Lieferdienst sehr hilfreich.',
        ar: 'لكن للأشياء الثقيلة أو عندما أكون مريضاً أجد خدمة التوصيل مفيدة جداً.',
      },
      {
        de: 'Bei mir zu Hause vergleiche ich gern direkt die Qualität, bevor ich etwas in den Korb lege.',
        ar: 'أحب دائماً مقارنة الجودة مباشرة قبل وضع أي منتج في السلة.',
      },
    ],
    partnerQuestions: [
      {
        tagDe: 'Nachfragen',
        de: 'Hast du schon einmal Lebensmittel online bestellt, und warst du mit der Frische zufrieden?',
        ar: 'هل سبق أن طلبت مواد غذائية عبر الإنترنت، وهل كنت راضياً عن مدى طزاجتها؟',
      },
      {
        tagDe: 'Zustimmen',
        de: 'Ja, da bin ich deiner Meinung! Besonders für ältere Menschen oder Familien ist Lieferung super.',
        ar: 'نعم، أوافقك الرأي! خصوصاً لكبار السن أو العائلات فإن التوصيل رائع جداً.',
      },
      {
        tagDe: 'Widersprechen',
        de: 'Ich gehe eigentlich gern in den Supermarkt, weil mir dort erst gute Ideen fürs Kochen kommen.',
        ar: 'أنا في الحقيقة أحب الذهاب إلى السوبرماركت لأن أفكار الطبخ تأتيني هناك.',
      },
    ],
  },

  // 09. Bauernmarkt (PDF S. 8)
  {
    id: 'b1-s2-09-bauernmarkt',
    topicNumber: 9,
    code: 'B1-S2-09',
    title: 'Bauernmarkt',
    categoryId: 'einkaufen-geld',
    pdfPage: 8,
    isFreeForGuests: false,
    personA:
      'Ich kaufe meistens am Samstag auf dem Bauernmarkt ein. Dort bekomme ich frisches Gemüse aus der Umgebung. Es gibt auch Brot und sogar Biofleisch. Im Supermarkt kommt vieles aus der Fabrik und schmeckt nicht so gut. Außerdem unterstütze ich mit meinem Einkauf die kleinen Bauernbetriebe.',
    personB:
      'Ich gehe selten auf den Bauernmarkt. Ich habe nicht viel Zeit, also kaufe ich meine Lebensmittel lieber im Supermarkt. Dort finde ich alles an einem Ort, und es ist oft billiger. Natürlich ist frisches Gemüse vom Bauernmarkt besser, aber für mich ist es einfach praktischer, schnell im Supermarkt einzukaufen.',
    proPersonA: [
      {
        de: 'Die Produkte sind frisch, saisonal, regional und schmecken oft viel aromatischer.',
        ar: 'المنتجات طازجة وموسمية ومحلية وغالباً ما يكون طعمها ألذ بكثير.',
      },
      {
        de: 'Man unterstützt direkt lokale Bauernhöfe und vermeidet lange Transportwege.',
        ar: 'يدعم المرء المزارع المحلية مباشرة ويقلل من مسافات النقل الطويلة.',
      },
      {
        de: 'Auf dem Bauernmarkt gibt es weniger Plastikverpackungen und eine schöne Atmosphäre.',
        ar: 'في سوق المزارعين توجد عبوات بلاستيكية أقل وأجواء جميلة ومريحة.',
      },
    ],
    contraPersonB: [
      {
        de: 'Im Supermarkt bekommt man alle Produkte an einem Ort, auch Haushaltswaren.',
        ar: 'في السوبرماركت يجد المرء كل المنتجات في مكان واحد بما فيها مستلزمات المنزل.',
      },
      {
        de: 'Supermärkte haben lange Öffnungszeiten, während der Bauernmarkt oft nur vormittags stattfindet.',
        ar: 'السوبرماركت يفتح لساعات طويلة، بينما سوق المزارعين يكون صباحاً فقط غالباً.',
      },
      {
        de: 'Viele Lebensmittel sind im Supermarkt günstiger, was bei kleinem Budget wichtig ist.',
        ar: 'كثير من الأطعمة أرخص في السوبرماركت، وهذا مهم عند محدودية الميزانية.',
      },
    ],
    opinionSamples: [
      {
        de: 'Ich gehe am Wochenende sehr gern auf den Wochenmarkt, weil das Gemüse dort viel frischer ist.',
        ar: 'أحب الذهاب في عطلة نهاية الأسبوع إلى السوق الأسبوعي لأن الخضار هناك أطزج بكثير.',
      },
      {
        de: 'Unter der Woche kaufe ich aber aus Zeitgründen meistens schnell im Supermarkt um die Ecke ein.',
        ar: 'أما خلال أيام الأسبوع فأشتري بسرعة من السوبرماركت القريب بسبب ضيق الوقت.',
      },
      {
        de: 'Meiner Meinung nach lohnt es sich, zumindest Obst und Käse ab und zu direkt vom Bauern zu kaufen.',
        ar: 'في رأيي يستحق الأمر شراء الفاكهة والجبن على الأقل من المزارعين بين الحين والآخر.',
      },
    ],
    partnerQuestions: [
      {
        tagDe: 'Nachfragen',
        de: 'Gibt es in deiner Stadt einen guten Bauernmarkt, und kaufst du dort manchmal ein?',
        ar: 'هل يوجد في مدينتك سوق مزارعين جيد، وهل تتسوق منه أحياناً؟',
      },
      {
        tagDe: 'Zustimmen',
        de: 'Stimmt genau! Die Kombination aus Markt am Samstag und Supermarkt unter der Woche ist ideal.',
        ar: 'صحيح تماماً! الجمع بين السوق يوم السبت والسوبرماركت طوال الأسبوع مثالي.',
      },
      {
        tagDe: 'Widersprechen',
        de: 'Für mich ist der Bauernmarkt leider oft zu teuer, deshalb schaue ich im Supermarkt nach Bio-Angeboten.',
        ar: 'بالنسبة لي سوق المزارعين غالٍ جداً للأسف، لذا أبحث في السوبرماركت عن العروض العضوية.',
      },
    ],
  },

  // 10. Im Internet bestellen (PDF S. 9)
  {
    id: 'b1-s2-10-im-internet-bestellen',
    topicNumber: 10,
    code: 'B1-S2-10',
    title: 'Im Internet bestellen',
    categoryId: 'einkaufen-geld',
    pdfPage: 9,
    isFreeForGuests: false,
    personA:
      'Am liebsten bestelle ich meine Kleidung im Internet. Die Auswahl ist viel größer als im Laden. Überfüllte Geschäfte mag ich nicht. Ich suche die Kleidung lieber zu Hause aus und probiere sie dann in aller Ruhe an. Was mir nicht gefällt, kann ich problemlos zurückschicken.',
    personB:
      'Ich kaufe nicht oft Kleidung. Aber wenn ich etwas brauche, nehme ich mir Zeit und gehe in die Stadt. Im Internet zu bestellen, mag ich nicht. Die Farben sind oft ganz anders als auf den Fotos. Auch der Stoff sieht auf den Bildern meistens besser aus.',
    proPersonA: [
      {
        de: 'Online gibt es eine riesige Auswahl an Größen, Marken und günstigen Preisen.',
        ar: 'توجد عبر الإنترنت تشكيلة هائلة من المقاسات والماركات والأسعار المناسبة.',
      },
      {
        de: 'Man vermeidet volle Innenstädte und kann die Kleidung gemütlich zu Hause anprobieren.',
        ar: 'يتجنب المرء ازدحام الأسواق ويستطيع قياس الملابس براحة في المنزل.',
      },
      {
        de: 'Dank Rückgaberecht lassen sich unpassende Artikel einfach wieder zurücksenden.',
        ar: 'بفضل حق الإرجاع يمكن إعادة القطع غير المناسبة بسهولة.',
      },
    ],
    contraPersonB: [
      {
        de: 'Im Geschäft kann man Stoffqualität, Schnitt und echte Farben sofort prüfen.',
        ar: 'في المتجر يمكن التحقق فوراً من جودة القماش والتصميم والألوان الحقيقية.',
      },
      {
        de: 'Viele Rücksendungen belasten die Umwelt durch zusätzlichen Paketverkehr und Müll.',
        ar: 'كثرة المرتجعات تضر بالبيئة بسبب زيادة نقل الطرود والنفايات.',
      },
      {
        de: 'Ein Einkaufsbummel in der Stadt unterstützt lokale Läden und macht mit Freunden Spaß.',
        ar: 'جولة التسوق في المدينة تدعم المتاجر المحلية وتكون ممتعة مع الأصدقاء.',
      },
    ],
    opinionSamples: [
      {
        de: 'Ich bestelle manchmal Schuhe oder Jacken online, wenn ich meine genaue Größe schon kenne.',
        ar: 'أطلب أحياناً الأحذية أو السترات عبر الإنترنت عندما أعرف مقاسي الدقيق مسبقاً.',
      },
      {
        de: 'Bei Hosen oder festlicher Kleidung gehe ich aber viel lieber in ein echtes Geschäft.',
        ar: 'أما بالنسبة للسراويل أو ملابس المناسبات فأفضل الذهاب إلى متجر حقيقي.',
      },
      {
        de: 'Ich hatte schon oft die Erfahrung, dass bestellte Kleidung auf den Fotos viel schöner aussah als in echt.',
        ar: 'مررت كثيراً بتجربة أن الملابس المطلوبة بدت في الصور أجمل بكثير مما هي عليه في الواقع.',
      },
    ],
    partnerQuestions: [
      {
        tagDe: 'Nachfragen',
        de: 'Kaufst du deine Kleidung lieber im Internet oder gehst du lieber in die Stadt?',
        ar: 'هل تفضل شراء ملابسك عبر الإنترنت أم الذهاب إلى وسط المدينة؟',
      },
      {
        tagDe: 'Zustimmen',
        de: 'Genau, das Problem mit den falschen Größen und Farben beim Online-Shopping kenne ich auch.',
        ar: 'بالضبط، مشكلة المقاسات والألوان المختلفة في التسوق الإلكتروني أعرفها أيضاً.',
      },
      {
        tagDe: 'Widersprechen',
        de: 'Ich finde Online-Bestellen praktischer, weil ich in kleinen Städten viele Größen gar nicht finde.',
        ar: 'أجد الطلب عبر الإنترنت أكثر عملية، لأنني في المدن الصغيرة لا أجد الكثير من المقاسات.',
      },
    ],
  },

  // 11. Gefahren im Internet (PDF S. 9)
  {
    id: 'b1-s2-11-gefahren-im-internet',
    topicNumber: 11,
    code: 'B1-S2-11',
    title: 'Gefahren im Internet',
    categoryId: 'einkaufen-geld',
    pdfPage: 9,
    isFreeForGuests: false,
    personA:
      'Ich kaufe regelmäßig im Internet ein und erledige auch meine ganzen Bankgeschäfte online. Ich habe dabei keine Sorge, dass etwas passiert. Falschgeld, Betrug und Diebstahl gab es früher auch schon.',
    personB:
      'Ich kaufe ganz selten im Internet. Ich gehe lieber in richtige Geschäfte und lasse mich dort auch beraten. Außerdem gehe ich immer persönlich zu meiner Bank. So ist es fast unmöglich, dass andere Personen an meine Daten gelangen.',
    proPersonA: [
      {
        de: 'Online-Banking und Online-Shops sparen sehr viel Zeit und Wege im Alltag.',
        ar: 'الخدمات البنكية والمتاجر الإلكترونية توفر الكثير من الوقت والتنقل يومياً.',
      },
      {
        de: 'Mit starken Passwörtern, Zwei-Faktor-Schutz und bekannten Seiten ist es heute recht sicher.',
        ar: 'مع كلمات مرور قوية والتحقق الثنائي والمواقع المعروفة يصبح الاستخدام آمناً إلى حد كبير.',
      },
      {
        de: 'Risiken gab es auch in der analogen Welt, man muss nur aufmerksam bleiben.',
        ar: 'المخاطر كانت موجودة أيضاً في العالم التقليدي، والمهم فقط هو البقاء منتبهاً.',
      },
    ],
    contraPersonB: [
      {
        de: 'Gefälschte Webseiten, Phishing-Mails und Datenklau sind echte Gefahren für Verbraucher.',
        ar: 'المواقع المزيفة ورسائل الاحتيال وسرقة البيانات مخاطر حقيقية على المستهلكين.',
      },
      {
        de: 'Bei persönlichen Bankterminen oder im Laden bekommt man vertrauenswürdige Beratung.',
        ar: 'عند زيارة البنك أو المتجر شخصياً يحصل المرء على استشارة موثوقة.',
      },
      {
        de: 'Wer weniger Daten im Netz teilt, schützt seine Privatsphäre deutlich besser.',
        ar: 'من يشارك بيانات أقل على الإنترنت يحمي خصوصيته بشكل أفضل بكثير.',
      },
    ],
    opinionSamples: [
      {
        de: 'Ich nutze Online-Banking fast jeden Tag, aber ich achte sehr genau auf sichere Passwörter.',
        ar: 'أستخدم الخدمات البنكية عبر الإنترنت كل يوم تقريباً، لكني أهتم جداً بكلمات مرور آمنة.',
      },
      {
        de: 'Ein Bekannter hat einmal auf einen falschen Link geklickt und beinahe Geld verloren.',
        ar: 'أحد معارفي ضغط مرة على رابط مزيف وكاد أن يخسر المال بسبب ذلك.',
      },
      {
        de: 'Deshalb denke ich: Man muss keine Angst haben, aber man sollte immer vorsichtig und kritisch bleiben.',
        ar: 'لذلك أعتقد أنه لا داعي للخوف، ولكن يجب البقاء دائماً حذراً ويقظاً.',
      },
    ],
    partnerQuestions: [
      {
        tagDe: 'Nachfragen',
        de: 'Wie schützt du deine persönlichen Daten, wenn du im Internet einkaufst oder überweist?',
        ar: 'كيف تحمي بياناتك الشخصية عندما تتسوق أو تحول المال عبر الإنترنت؟',
      },
      {
        tagDe: 'Zustimmen',
        de: 'Da hast du völlig recht: Vorsicht ist besser als Angst, vor allem bei unbekannten Shops.',
        ar: 'معك كل الحق: الحذر أفضل من الخوف، وخصوصاً مع المتاجر غير المعروفة.',
      },
      {
        tagDe: 'Widersprechen',
        de: 'Ich vertraue Online-Zahlungen trotzdem noch nicht ganz und bezahle lieber per Rechnung oder bar.',
        ar: 'مع ذلك ما زلت لا أثق تماماً بالدفع الإلكتروني وأفضل الدفع بالفاتورة أو نقداً.',
      },
    ],
  },

  // 12. Kleidung und Mode (PDF S. 10)
  {
    id: 'b1-s2-12-kleidung-und-mode',
    topicNumber: 12,
    code: 'B1-S2-12',
    title: 'Kleidung und Mode',
    categoryId: 'einkaufen-geld',
    pdfPage: 10,
    isFreeForGuests: false,
    personA:
      'Ich bin ein sehr realistischer Mensch und will nur etwas anziehen, was ich mir leisten kann und was bequem ist. Natürlich sehe ich auch gern gut gekleidete Menschen in modischer Kleidung, aber für solche teuren Sachen möchte ich nicht bezahlen. Ich möchte mein Geld lieber für etwas ausgeben, das für mich nützlich ist.',
    personB:
      'Ich bin ein Fan von Mode. Zu Hause habe ich eine Menge Modezeitschriften. Die Kleidungsstücke, die ich vor einem Monat gekauft habe, sind für mich schon alt. Jeden Monat gebe ich einen Teil meines Gehalts für neue Kleidung aus. Das Aussehen ist sehr wichtig, besonders in der heutigen Zeit. Wenn man nicht gut aussieht, hat man sowohl im Leben als auch im Beruf weniger Chancen.',
    proPersonA: [
      {
        de: 'Bequeme und bezahlbare Kleidung schont das Budget für wichtigere Lebensziele.',
        ar: 'الملابس المريحة ذات السعر المناسب تحافظ على الميزانية لأهداف حياتية أهم.',
      },
      {
        de: 'Wer nicht jedem Modetrend folgt, konsumiert nachhaltiger und schützt die Umwelt.',
        ar: 'من لا يلاحق كل صيحة موضة يستهلك بشكل أكثر استدامة ويحمي البيئة.',
      },
      {
        de: 'Persönlichkeit, Freundlichkeit und Kompetenz zählen mehr als teure Marken.',
        ar: 'الشخصية واللطف والكفاءة أهم من الماركات الغالية.',
      },
    ],
    contraPersonB: [
      {
        de: 'Ein gepflegtes und modisches Auftreten macht im Beruf und bei Bewerbungen einen guten ersten Eindruck.',
        ar: 'المظهر الأنيق والمرتب يترك انطباعاً أولياً ممتازاً في العمل ومقابلات التوظيف.',
      },
      {
        de: 'Mode kann Spaß machen und die eigene Kreativität und Persönlichkeit ausdrücken.',
        ar: 'الموضة يمكن أن تكون ممتعة وتعبر عن الإبداع والشخصية.',
      },
      {
        de: 'Wer sich in seiner Kleidung attraktiv fühlt, tritt oft selbstbewusster auf.',
        ar: 'من يشعر بالثقة والجاذبية في ملابسه يتصرف بثقة أكبر غالباً.',
      },
    ],
    opinionSamples: [
      {
        de: 'Ich stehe eher auf der Seite von Person A, weil Bequemlichkeit für mich am wichtigsten ist.',
        ar: 'أنا أميل أكثر إلى رأي الشخص A لأن الراحة هي الأهم بالنسبة لي.',
      },
      {
        de: 'Natürlich ziehe ich mich für ein Vorstellungsgespräch schick an, aber ich brauche keine teuren Marken.',
        ar: 'بالطبع أرتدي ملابس أنيقة لمقابلة عمل، لكني لا أحتاج إلى ماركات باهظة الثمن.',
      },
      {
        de: 'Jeden Monat neue Kleidung zu kaufen finde ich übertrieben und nicht gut für die Umwelt.',
        ar: 'شراء ملابس جديدة كل شهر أراه مبالغاً فيه وغير جيد للبيئة.',
      },
    ],
    partnerQuestions: [
      {
        tagDe: 'Nachfragen',
        de: 'Wie wichtig ist dir Mode im Alltag, und achtest du beim Kauf auf Marken?',
        ar: 'ما مدى أهمية الموضة لك في حياتك اليومية، وهل تهتم بالماركات عند الشراء؟',
      },
      {
        tagDe: 'Zustimmen',
        de: 'Das finde ich auch: Sauber und gepflegt zu sein ist wichtiger als der neueste Trend.',
        ar: 'أرى ذلك أيضاً: النظافة والأناقة البسيطة أهم من أحدث صيحات الموضة.',
      },
      {
        tagDe: 'Widersprechen',
        de: 'Ich glaube schon, dass modische Kleidung im Beruf manchmal Türen öffnen kann.',
        ar: 'أعتقد بالفعل أن الملابس العصرية الأنيقة قد تفتح أحياناً أبواباً في المجال المهني.',
      },
    ],
  },

  // 13. Kleidung (PDF S. 10)
  {
    id: 'b1-s2-13-kleidung',
    topicNumber: 13,
    code: 'B1-S2-13',
    title: 'Kleidung',
    categoryId: 'einkaufen-geld',
    pdfPage: 10,
    isFreeForGuests: false,
    personA:
      'Ich kaufe nicht so viele Klamotten, aber wenn ich etwas kaufe, achte ich immer auf die Qualität. Schließlich möchte ich die Kleidung lange tragen und nicht nach kurzer Zeit wegwerfen.',
    personB:
      'Ich habe nicht viel Zeit zum Shoppen. Hemden oder Hosen kaufe ich meistens, wenn ich in der Stadt bin und etwas zu tun habe. Ich probiere sie nicht einmal an. Wenn ich sie später trage, gefallen sie mir nicht mehr. Oder nach dem ersten Waschen merke ich, dass sie zu billig verarbeitet sind und die Farben nicht mehr so gut sind wie vorher.',
    proPersonA: [
      {
        de: 'Gute Qualität hält viele Jahre und spart auf lange Sicht sogar Geld.',
        ar: 'الجودة العالية تدوم لسنوات طويلة وتوفر المال فعلياً على المدى البعيد.',
      },
      {
        de: 'Weniger, aber bessere Kleidung zu kaufen reduziert Textilmüll und schont Ressourcen.',
        ar: 'شراء ملابس أقل ولكن بجودة أعلى يقلل نفايات النسيج ويحافظ على الموارد.',
      },
      {
        de: 'Hochwertige Stoffe sitzen besser und bleiben auch nach vielen Wäschen schön.',
        ar: 'الأقمشة الجيدة تناسب الجسم بشكل أفضل وتبقى جميلة حتى بعد غسلات كثيرة.',
      },
    ],
    contraPersonB: [
      {
        de: 'Im stressigen Alltag haben viele Berufstätige kaum Zeit für langes Anprobieren.',
        ar: 'في الحياة اليومية المزدحمة لا يجد كثير من العاملين وقتاً طويلاً للقياس.',
      },
      {
        de: 'Günstige Kleidung ermöglicht es, auch mit kleinerem Einkommen Abwechslung zu haben.',
        ar: 'الملابس الرخيصة تتيح التنويع حتى مع دخل محدود.',
      },
      {
        de: 'Manchmal lohnt sich der schnelle Kauf bei einfachen Basics wie T-Shirts oder Socken.',
        ar: 'أحياناً يكون الشراء السريع مناسباً للقطع الأساسية البسيطة مثل القمصان والجوارب.',
      },
    ],
    opinionSamples: [
      {
        de: 'Meiner Meinung nach hat Person A recht: Wer billig kauft, kauft oft zweimal.',
        ar: 'في رأيي أن الشخص A محق: من يشتري الرخيص يضطر غالباً للشراء مرتين.',
      },
      {
        de: 'Mir ist es früher auch passiert, dass ein billiges Hemd nach dem ersten Waschen eingelaufen ist.',
        ar: 'حدث معي سابقاً أيضاً أن قميصاً رخيصاً انكمش بعد أول غسلة.',
      },
      {
        de: 'Deshalb nehme ich mir lieber einmal pro Saison Zeit, probiere alles an und achte auf gute Stoffe.',
        ar: 'لذلك أخصص وقتاً مرة في كل موسم، وأقيس كل شيء وأنتبه لجودة القماش.',
      },
    ],
    partnerQuestions: [
      {
        tagDe: 'Nachfragen',
        de: 'Probierst du Kleidung vor dem Kauf immer an, oder kaufst du manchmal spontan?',
        ar: 'هل تقيس الملابس دائماً قبل الشراء أم تشتري أحياناً بشكل عفوي وسريع؟',
      },
      {
        tagDe: 'Zustimmen',
        de: 'Ja, genau! Qualität zahlt sich am Ende immer aus, besonders bei Schuhen und Winterjacken.',
        ar: 'نعم تماماً! الجودة تؤتي ثمارها في النهاية دائماً، وخاصة في الأحذية ومعاطف الشتاء.',
      },
      {
        tagDe: 'Widersprechen',
        de: 'Teure Kleidung ist leider auch nicht automatisch besser – man muss immer auf das Material schauen.',
        ar: 'الملابس الغالية ليست بالضرورة أفضل تلقائياً؛ يجب دائماً النظر إلى نوع القماش.',
      },
    ],
  },

  // 14. Geld sparen (PDF S. 11)
  {
    id: 'b1-s2-14-geld-sparen',
    topicNumber: 14,
    code: 'B1-S2-14',
    title: 'Geld sparen',
    categoryId: 'einkaufen-geld',
    pdfPage: 11,
    isFreeForGuests: false,
    personA:
      'Ich bin eine sparsame Person und muss nachdenken, was ich kaufen soll. Überflüssige und teure Dinge kaufe ich auf keinen Fall. Mir ist es wichtig, Geld zu sparen.',
    personB:
      'Wenn ich meinen Lohn erhalte, gehe ich gern shoppen. Ich kaufe alles, was mir gefällt. Mir ist egal, ob ich diese Dinge wirklich brauche oder nicht. Man lebt ja nur einmal.',
    proPersonA: [
      {
        de: 'Ersparnisse geben Sicherheit für Notfälle wie kaputte Geräte oder Krankheit.',
        ar: 'المدخرات تمنح الأمان في حالات الطوارئ مثل تعطل الأجهزة أو المرض.',
      },
      {
        de: 'Durch Sparen kann man sich langfristig größere Träume wie Reisen oder eine Wohnung erfüllen.',
        ar: 'من خلال الادخار يمكن تحقيق أحلام أكبر على المدى الطويل مثل السفر أو شراء مسكن.',
      },
      {
        de: 'Bewusstes Einkaufen verhindert Schulden und unnötigen Stress am Monatsende.',
        ar: 'الشراء الواعي يمنع الديون والتوتر غير الضروري في نهاية الشهر.',
      },
    ],
    contraPersonB: [
      {
        de: 'Man arbeitet hart für sein Geld und möchte sich ab und zu auch etwas Schönes gönnen.',
        ar: 'يعمل الإنسان بجد من أجل ماله ويرغب أحياناً في مكافأة نفسه بشيء جميل.',
      },
      {
        de: 'Zu strenges Sparen kann die Lebensfreude im Hier und Jetzt stark einschränken.',
        ar: 'التقشف الشديد قد يحد كثيراً من متعة الحياة في الحاضر.',
      },
      {
        de: 'Spontane kleine Freuden oder Geschenke sorgen für gute Laune im Alltag.',
        ar: 'المشتريات الصغيرة العفوية أو الهدايا تضفي بهجة على الحياة اليومية.',
      },
    ],
    opinionSamples: [
      {
        de: 'Ich finde eine gute Balance am besten: jeden Monat einen festen Betrag sparen und den Rest genießen.',
        ar: 'أجد أن التوازن الجيد هو الأفضل: ادخار مبلغ ثابت كل شهر والاستمتاع بالباقي.',
      },
      {
        de: 'Seit ich ein Haushaltsbuch führe, merke ich schnell, wofür ich unnötig Geld ausgebe.',
        ar: 'منذ أن أصبحت أدوّن مصاريفي، ألاحظ بسرعة أين أنفق المال دون داعٍ.',
      },
      {
        de: 'Alles sofort auszugeben wie Person B halte ich für riskant, weil immer etwas Unerwartetes passieren kann.',
        ar: 'إنفاق كل شيء فوراً مثل الشخص B أراه مخاطرة، لأن أموراً غير متوقعة قد تحدث دائماً.',
      },
    ],
    partnerQuestions: [
      {
        tagDe: 'Nachfragen',
        de: 'Bist du eher ein sparsamer Mensch oder gibst du dein Geld gern spontan aus?',
        ar: 'هل أنت شخص مقتصد أم تفضل إنفاق مالك بعفوية؟',
      },
      {
        tagDe: 'Zustimmen',
        de: 'Das ist eine super Idee! Ein kleiner Notgroschen auf dem Konto beruhigt ungemein.',
        ar: 'هذه فكرة رائعة! وجود مبلغ احتياطي صغير في الحساب يبعث على الطمأنينة كثيراً.',
      },
      {
        tagDe: 'Widersprechen',
        de: 'Wenn die Preise so stark steigen, ist Sparen manchmal leichter gesagt als getan.',
        ar: 'مع ارتفاع الأسعار الكبير يكون الادخار أحياناً أسهل بالقول منه بالفعل.',
      },
    ],
  },

  // 15. Essensgewohnheiten (PDF S. 12)
  {
    id: 'b1-s2-15-essensgewohnheiten',
    topicNumber: 15,
    code: 'B1-S2-15',
    title: 'Essensgewohnheiten',
    categoryId: 'essen-kochen',
    pdfPage: 12,
    isFreeForGuests: false,
    personA:
      'Geregelte Essensgewohnheiten sind mir sehr wichtig. Ich esse am liebsten zu festen Zeiten und möglichst gesund. Morgens frühstücke ich zu Hause, mittags esse ich in der Kantine und abends koche ich oft selbst. Ich finde es wichtig, sich beim Essen Zeit zu nehmen und bewusst zu essen.',
    personB:
      'Meine Essgewohnheiten sind ganz anders. Ich habe keinen festen Essplan und esse, wenn ich Hunger habe. Oft esse ich unterwegs oder bestelle mir etwas Schnelles. Für mich ist das praktisch und spart Zeit. In meinem Alltag ist Flexibilität wichtiger als feste Essenszeiten.',
    proPersonA: [
      {
        de: 'Feste, gesunde Mahlzeiten geben dem Körper gleichmäßig Energie und fördern die Gesundheit.',
        ar: 'الوجبات المنتظمة والصحية تمنح الجسم طاقة متوازنة وتدعم الصحة.',
      },
      {
        de: 'Wer in Ruhe und bewusst isst, genießt das Essen mehr und überisst sich seltener.',
        ar: 'من يأكل بهدوء ووعي يستمتع بالطعام أكثر ولا يفرط في الأكل غالباً.',
      },
      {
        de: 'Selbst zu kochen ist günstiger und gesünder als häufiges Fast Food.',
        ar: 'الطبخ في المنزل أوفر وأكثر صحة من الوجبات السريعة المتكررة.',
      },
    ],
    contraPersonB: [
      {
        de: 'Bei Schichtarbeit oder unregelmäßigen Terminen sind feste Essenszeiten oft kaum möglich.',
        ar: 'مع العمل بنظام الورديات أو المواعيد غير المنتظمة يصعب الالتزام بأوقات ثابتة للأكل.',
      },
      {
        de: 'Nach dem eigenen Hungergefühl zu essen ist flexibel und verhindert Zwang.',
        ar: 'الأكل عند الشعور بالجوع يمنح مرونة ويمنع الإلزام غير المريح.',
      },
      {
        de: 'Essen unterwegs oder per Lieferdienst spart nach langen Arbeitstagen wertvolle Zeit.',
        ar: 'تناول الطعام أثناء التنقل أو عبر التوصيل يوفر وقتاً ثميناً بعد أيام العمل الطويلة.',
      },
    ],
    opinionSamples: [
      {
        de: 'Mir sind regelmäßige Mahlzeiten sehr wichtig, vor allem ein gutes Frühstück am Morgen.',
        ar: 'الوجبات المنتظمة مهمة جداً لي، وخصوصاً إفطار جيد في الصباح.',
      },
      {
        de: 'Wenn ich zu lange nichts esse oder nur Fast Food bestelle, bekomme ich schnell Kopfschmerzen.',
        ar: 'عندما أبقى طويلاً دون طعام أو أطلب وجبات سريعة فقط، أصاب بسرعة بالصداع.',
      },
      {
        de: 'Manchmal bereite ich mein Essen abends vor, damit ich unterwegs trotzdem gesund essen kann.',
        ar: 'أحياناً أحضّر طعامي في المساء لأتمكن من الأكل الصحي حتى أثناء التنقل.',
      },
    ],
    partnerQuestions: [
      {
        tagDe: 'Nachfragen',
        de: 'Isst du zu festen Uhrzeiten oder eher flexibel, wenn du gerade Hunger bekommst?',
        ar: 'هل تتناول طعامك في أوقات ثابتة أم بمرونة عندما تشعر بالجوع؟',
      },
      {
        tagDe: 'Zustimmen',
        de: 'Genau, Essen vorzubereiten ist der beste Trick für gesunde Ernährung im stressigen Alltag.',
        ar: 'بالضبط، تحضير الطعام مسبقاً هو أفضل حيلة للتغذية الصحية في الحياة اليومية المزدحمة.',
      },
      {
        tagDe: 'Widersprechen',
        de: 'Ich kann morgens gar nichts essen; ich esse lieber erst mittags, wenn ich wirklich Hunger habe.',
        ar: 'أنا لا أستطيع أكل شيء في الصباح؛ أفضل الأكل ظهراً عندما أشعر بالجوع فعلاً.',
      },
    ],
  },

  // 16. Gemeinsame Mahlzeiten (PDF S. 12)
  {
    id: 'b1-s2-16-gemeinsame-mahlzeiten',
    topicNumber: 16,
    code: 'B1-S2-16',
    title: 'Gemeinsame Mahlzeiten',
    categoryId: 'essen-kochen',
    pdfPage: 12,
    isFreeForGuests: false,
    personA:
      'Gemeinsame Mahlzeiten sind sehr wichtig in unserer Familie. Wir helfen alle beim Kochen. Mindestens einmal am Tag, meistens abends, sitzen wir alle um den großen Tisch, essen und erzählen uns gegenseitig, was am Tag so los war. Beim Essen fällt das Erzählen leicht.',
    personB:
      'Mein Mann und ich arbeiten, und unser Sohn studiert. So hat jeder seinen eigenen Rhythmus, und wir sitzen fast nie zusammen an einem Tisch. Ich finde das in Ordnung. So ist das eben in unserer Zeit.',
    proPersonA: [
      {
        de: 'Gemeinsames Essen stärkt den Zusammenhalt und fördert offene Gespräche in der Familie.',
        ar: 'تناول الطعام معاً يقوي الترابط الأسري ويشجع على الحديث المفتوح داخل العائلة.',
      },
      {
        de: 'Wenn alle zusammen kochen, lernen Kinder wichtige Alltagskompetenzen und Teamarbeit.',
        ar: 'عندما يطبخ الجميع معاً يتعلم الأطفال مهارات حياتية مهمة وروح التعاون.',
      },
      {
        de: 'Feste Familienmahlzeiten schaffen ein schönes Ritual und reduzieren Alltagsstress.',
        ar: 'الوجبات العائلية الثابتة تخلق تقليداً جميلاً وتخفف من ضغوط الحياة اليومية.',
      },
    ],
    contraPersonB: [
      {
        de: 'Unterschiedliche Arbeits-, Schul- und Studienzeiten machen tägliche gemeinsame Essen oft unmöglich.',
        ar: 'اختلاف أوقات العمل والمدرسة والجامعة يجعل الأكل المشترك يومياً صعباً للغاية غالباً.',
      },
      {
        de: 'Jeder kann in seinem eigenen Tempo essen, ohne dass Stress durch Warten entsteht.',
        ar: 'يستطيع كل فرد الأكل وفق إيقاعه الخاص دون توتر بسبب الانتظار.',
      },
      {
        de: 'Eine Familie kann sich auch beim Spazierengehen oder am Wochenende austauschen.',
        ar: 'يمكن للعائلة أن تتواصل وتتبادل الحديث أيضاً أثناء التنزه أو في عطلة نهاية الأسبوع.',
      },
    ],
    opinionSamples: [
      {
        de: 'In meiner Familie war das gemeinsame Abendessen schon immer der schönste Moment des Tages.',
        ar: 'في عائلتي كان العشاء المشترك دائماً أجمل لحظة في اليوم.',
      },
      {
        de: 'Ich verstehe zwar, dass es unter der Woche manchmal stressig ist, aber am Wochenende sollte man zusammen essen.',
        ar: 'أتفهم أن الأمر صعب أحياناً خلال الأسبوع، لكن في عطلة نهاية الأسبوع ينبغي الأكل معاً.',
      },
      {
        de: 'Beim gemeinsamen Essen erfährt man sofort, wie es den anderen wirklich geht.',
        ar: 'أثناء تناول الطعام معاً يعرف الإنسان فوراً كيف حال الآخرين حقاً.',
      },
    ],
    partnerQuestions: [
      {
        tagDe: 'Nachfragen',
        de: 'Wie oft isst du mit deiner Familie oder deinen Freunden gemeinsam an einem Tisch?',
        ar: 'كم مرة تتناول الطعام مع عائلتك أو أصدقائك على مائدة واحدة؟',
      },
      {
        tagDe: 'Zustimmen',
        de: 'Das sehe ich genauso! Beim Essen ohne Handy entstehen die besten Gespräche.',
        ar: 'أرى الأمر بالمثل تماماً! أثناء الأكل بدون هواتف تدور أجمل الأحاديث.',
      },
      {
        tagDe: 'Widersprechen',
        de: 'Man sollte sich da keinen Druck machen – wenn es zeitlich nicht passt, ist das auch kein Problem.',
        ar: 'لا ينبغي وضع ضغط على النفس؛ إذا لم يناسب الوقت فليس في ذلك مشكلة أيضاً.',
      },
    ],
  },

  // 17. Essen kochen (PDF S. 13)
  {
    id: 'b1-s2-17-essen-kochen',
    topicNumber: 17,
    code: 'B1-S2-17',
    title: 'Essen kochen',
    categoryId: 'essen-kochen',
    pdfPage: 13,
    isFreeForGuests: false,
    personA:
      'Kochen ist meine Leidenschaft! Ich liebe es, neue Rezepte auszuprobieren, und besitze eine Sammlung von Rezeptbüchern. Ich stehe stundenlang am Herd und zaubere leckere Gerichte für meine Familie – und natürlich auch für mich!',
    personB:
      'Ich koche selten. Ich lebe allein, da lohnt es sich nicht, sich die Mühe zu machen. Außerdem macht es mir nicht so viel Spaß, in der Küche zu stehen. Wenn ich einmal richtig gut essen möchte, gehe ich in mein Lieblingsrestaurant.',
    proPersonA: [
      {
        de: 'Beim Selbstkochen weiß man genau, welche frischen Zutaten im Essen stecken.',
        ar: 'عند الطبخ بنفسك تعرف تماماً المكونات الطازجة الموجودة في الطعام.',
      },
      {
        de: 'Kochen ist ein kreatives Hobby, spart viel Geld und macht Freunden und Familie Freude.',
        ar: 'الطبخ هواية إبداعية، ويوفر الكثير من المال ويسعد الأصدقاء والعائلة.',
      },
      {
        de: 'Neue internationale Rezepte auszuprobieren bringt Abwechslung auf den Tisch.',
        ar: 'تجربة وصفات عالمية جديدة تضفي تنوعاً رائعاً على المائدة.',
      },
    ],
    contraPersonB: [
      {
        de: 'Für eine einzelne Person einzukaufen, zu kochen und abzuwaschen ist oft viel Aufwand.',
        ar: 'التسوق والطبخ وغسل الأطباق لشخص واحد فقط يتطلب جهداً كبيراً غالباً.',
      },
      {
        de: 'Nicht jeder hat Freude am Kochen oder nach der Arbeit noch genug Energie dafür.',
        ar: 'ليس الجميع يستمتع بالطبخ أو يملك طاقة كافية لذلك بعد العمل.',
      },
      {
        de: 'Im Restaurant kann man entspannen und professionell zubereitete Gerichte genießen.',
        ar: 'في المطعم يمكن الاسترخاء والاستمتاع بأطباق مُعدّة باحتراف.',
      },
    ],
    opinionSamples: [
      {
        de: 'Ich koche sehr gern, besonders traditionelle Gerichte aus meiner Heimat.',
        ar: 'أحب الطبخ كثيراً، وخاصة الأطباق التقليدية من بلدي.',
      },
      {
        de: 'Wenn ich allein bin, koche ich einfach eine größere Portion und esse am nächsten Tag noch einmal davon.',
        ar: 'عندما أكون وحدي أطبخ كمية أكبر وأتناول منها مرة أخرى في اليوم التالي.',
      },
      {
        de: 'Trotzdem gehe ich ab und zu gern ins Restaurant, um mich bedienen zu lassen.',
        ar: 'ومع ذلك أحب الذهاب إلى المطعم بين الحين والآخر لأرتاح من عناء المطبخ.',
      },
    ],
    partnerQuestions: [
      {
        tagDe: 'Nachfragen',
        de: 'Kochst du gern selbst, und was ist dein absolutes Lieblingsgericht?',
        ar: 'هل تحب الطبخ بنفسك، وما هو طبقك المفضل على الإطلاق؟',
      },
      {
        tagDe: 'Zustimmen',
        de: 'Das stimmt! Für zwei Tage vorzukochen ist für Singles wirklich die beste Lösung.',
        ar: 'هذا صحيح! الطبخ ليومين مسبقاً هو فعلاً أفضل حل لمن يعيش بمفرده.',
      },
      {
        tagDe: 'Widersprechen',
        de: 'Ich koche eigentlich nur am Wochenende; unter der Woche reicht mir ein schneller Salat oder ein Brot.',
        ar: 'أنا أطبخ في الحقيقة في عطلة نهاية الأسبوع فقط؛ أما في أيام الأسبوع فتكفيني سلطة سريعة أو سندويش.',
      },
    ],
  },

  // 18. Essen (PDF S. 13)
  {
    id: 'b1-s2-18-essen',
    topicNumber: 18,
    code: 'B1-S2-18',
    title: 'Essen',
    categoryId: 'essen-kochen',
    pdfPage: 13,
    isFreeForGuests: false,
    personA:
      'Wegen der vielen Arbeit kann ich keine lange Mittagspause machen. Deshalb entscheide ich mich immer für einen schnellen Imbiss aus einem kleinen Laden nebenan. Je nach Jahreszeit gibt es entweder einen frischen Salat oder nur Obst. Am Abend koche ich ein warmes Essen für meine Familie oder manchmal nur für meinen Mann.',
    personB:
      'Wir sind Auszubildende und mittags essen wir immer in der Kantine. Dort gibt es eine große Auswahl an leckeren Gerichten. Mir gefällt besonders, dass ich mit freundlichen Kollegen essen kann. Nach einem anstrengenden Arbeitstag muss ich auch nicht selbst kochen, weil ich allein wohne.',
    proPersonA: [
      {
        de: 'Ein leichter Snack wie Salat oder Obst mittags macht nicht müde und hält die Konzentration hoch.',
        ar: 'وجبة خفيفة مثل السلطة أو الفاكهة ظهراً لا تسبب الخمول وتحافظ على التركيز.',
      },
      {
        de: 'Abends in Ruhe warm für die Familie zu kochen sorgt für gute Qualität und Gemütlichkeit.',
        ar: 'طبخ وجبة ساخنة بهدوء للعائلة مساءً يضمن جودة جيدة وأجواء دافئة.',
      },
      {
        de: 'Eine kurze Mittagspause erlaubt es manchmal, früher Feierabend zu machen.',
        ar: 'استراحة الغداء القصيرة تسمح أحياناً بإنهاء العمل في وقت أبكر.',
      },
    ],
    contraPersonB: [
      {
        de: 'In der Kantine bekommt man mittags günstig und ohne Aufwand eine warme, abwechslungsreiche Mahlzeit.',
        ar: 'في مقصف العمل يحصل المرء ظهراً بسعر مناسب ودون عناء على وجبة ساخنة ومتنوعة.',
      },
      {
        de: 'Das gemeinsame Mittagessen mit Kollegen verbessert das Arbeitsklima und entspannt.',
        ar: 'تناول الغداء مع الزملاء يحسّن أجواء العمل ويساعد على الاسترخاء.',
      },
      {
        de: 'Abends hat man nach Feierabend mehr Freizeit, weil man nicht mehr lange kochen muss.',
        ar: 'في المساء يملك الشخص وقت فراغ أطول لأنه لا يضطر للطبخ طويلاً بعد العمل.',
      },
    ],
    opinionSamples: [
      {
        de: 'Mir gefällt das Modell von Person B sehr gut, weil eine warme Mahlzeit mittags viel Kraft gibt.',
        ar: 'يعجبني أسلوب الشخص B كثيراً، لأن الوجبة الساخنة وقت الغداء تمنح طاقة كبيرة.',
      },
      {
        de: 'Außerdem finde ich eine richtige Pause mit Kollegen wichtig, um kurz vom Stress abzuschalten.',
        ar: 'كما أرى أن الاستراحة الحقيقية مع الزملاء مهمة للفصل قليلاً عن ضغط العمل.',
      },
      {
        de: 'Wenn es keine Kantine gibt, nehme ich mir am liebsten selbst gekochtes Essen in einer Dose mit.',
        ar: 'إذا لم يكن هناك مقصف فأفضل أخذ طعام مطبوخ في المنزل معي في علبة.',
      },
    ],
    partnerQuestions: [
      {
        tagDe: 'Nachfragen',
        de: 'Isst du lieber mittags oder abends warm, und habt ihr am Arbeitsplatz eine Kantine?',
        ar: 'هل تفضل تناول وجبة ساخنة ظهراً أم مساءً، وهل يوجد مقصف في مكان عملك؟',
      },
      {
        tagDe: 'Zustimmen',
        de: 'Ja, da stimme ich dir zu! Mit Kollegen in der Pause zu plaudern tut wirklich gut.',
        ar: 'نعم، أوافقك الرأي! الدردشة مع الزملاء أثناء الاستراحة مفيدة ومريحة حقاً.',
      },
      {
        tagDe: 'Widersprechen',
        de: 'Ich esse mittags lieber etwas Leichtes, denn nach einem großen Kantinenessen werde ich sofort müde.',
        ar: 'أفضل أكل شيء خفيف ظهراً، لأنني بعد وجبة كبيرة في المقصف أشعر بالنعاس فوراً.',
      },
    ],
  },
];
