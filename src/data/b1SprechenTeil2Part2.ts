import type { B1SprechenTeil2Topic } from '../types/b1SprechenTeil2';

export const B1_SPRECHEN_TEIL2_PART2: readonly B1SprechenTeil2Topic[] = [
  // 19. Auto, Bus oder Bahn (PDF S. 14)
  {
    id: 'b1-s2-19-auto-bus-oder-bahn',
    topicNumber: 19,
    code: 'B1-S2-19',
    title: 'Auto, Bus oder Bahn',
    categoryId: 'mobilitaet',
    pdfPage: 14,
    isFreeForGuests: false,
    personA:
      'Ich bin so froh, dass ich ein Auto habe. Das erleichtert mir den Alltag. So bin ich sehr flexibel, kann meine Musik einschalten und von A nach B fahren. Auf dem Weg zur Arbeit oder nach Hause muss ich auch nicht laute oder nervige Menschen ertragen.',
    personB:
      'Ich brauche kein Auto. Da ich in der Stadt lebe, komme ich mit der U-Bahn schnell voran. Ich muss auch keinen Parkplatz suchen. Inzwischen ist das Parken in den Städten richtig teuer geworden. So kann ich nach der Arbeit, wenn ich nach Hause fahre, entspannt sein.',
    proPersonA: [
      {
        de: 'Mit dem Auto ist man zeitlich unabhängig und erreicht auch Orte ohne gute Busverbindung.',
        ar: 'بالسيارة يكون الإنسان مستقلاً في وقته ويصل حتى للأماكن التي تفتقر لمواصلات جيدة.',
      },
      {
        de: 'Man fährt allein in Ruhe, kann eigene Musik hören und schwere Einkäufe leicht transportieren.',
        ar: 'يقود المرء بهدوء بمفرده ويستمع لموسيقاه وينقل المشتريات الثقيلة بسهولة.',
      },
      {
        de: 'Bei Regen oder Kälte muss man nicht an Haltestellen warten.',
        ar: 'عند المطر أو البرد لا يضطر المرء للانتظار في المحطات.',
      },
    ],
    contraPersonB: [
      {
        de: 'In Großstädten sind U-Bahn und S-Bahn oft schneller als das Auto im Berufsverkehr.',
        ar: 'في المدن الكبرى يكون المترو والقطار السريع غالباً أسرع من السيارة في الازدحام.',
      },
      {
        de: 'Man spart hohe Kosten für Benzin, Versicherung, Reparaturen und teure Parkplätze.',
        ar: 'يوفر المرء تكاليف باهظة للوقود والتأمين والإصلاحات ومواقف السيارات الغالية.',
      },
      {
        de: 'Öffentliche Verkehrsmittel sind deutlich umweltfreundlicher als einzelne Autos.',
        ar: 'المواصلات العامة صديقة للبيئة بشكل أكبر بكثير من السيارات الفردية.',
      },
    ],
    opinionSamples: [
      {
        de: 'Meiner Meinung nach hängt es stark davon ab, ob man in der Großstadt oder auf dem Land wohnt.',
        ar: 'في رأيي يعتمد الأمر كثيراً على ما إذا كان الشخص يعيش في مدينة كبيرة أم في الريف.',
      },
      {
        de: 'In der Stadt fahre ich fast immer mit der Bahn, weil ich die Parkplatzsuche hasse.',
        ar: 'في المدينة أتنقل دائماً تقريباً بالقطار لأنني أكره البحث عن موقف سيارة.',
      },
      {
        de: 'Für Ausflüge oder Großeinkäufe finde ich aber ein Auto oder Carsharing sehr praktisch.',
        ar: 'أما للرحلات أو التسوق الكبير فأجد السيارة أو خدمة مشاركة السيارات عملية جداً.',
      },
    ],
    partnerQuestions: [
      {
        tagDe: 'Nachfragen',
        de: 'Wie fährst du täglich zur Arbeit oder zum Sprachkurs – mit dem Auto oder mit Bus und Bahn?',
        ar: 'كيف تذهب يومياً إلى العمل أو دورة اللغة: بالسيارة أم بالحافلة والقطار؟',
      },
      {
        tagDe: 'Zustimmen',
        de: 'Genau so sehe ich das auch: In der Innenstadt ist die U-Bahn einfach stressfreier.',
        ar: 'أرى الأمر بالطريقة نفسها تماماً: في وسط المدينة المترو أقل توتراً بكثير.',
      },
      {
        tagDe: 'Widersprechen',
        de: 'Leider fallen Züge oft aus oder haben Verspätung, deshalb verlasse ich mich lieber aufs Auto.',
        ar: 'للأسف تتعطل القطارات أو تتأخر كثيراً، لذلك أفضل الاعتماد على السيارة.',
      },
    ],
  },

  // 20. Führerschein (PDF S. 14)
  {
    id: 'b1-s2-20-fuehrerschein',
    topicNumber: 20,
    code: 'B1-S2-20',
    title: 'Führerschein',
    categoryId: 'mobilitaet',
    pdfPage: 14,
    isFreeForGuests: false,
    personA:
      'Ich bin froh, dass ich einen Führerschein habe. Das erleichtert mir meinen Alltag. Es ist viel angenehmer, mit dem Auto zur Arbeit zu fahren. Ich muss keine lauten Menschen ertragen und habe meine Ruhe. Wenn ich privat etwas unternehmen möchte, bin ich sehr flexibel.',
    personB:
      'Ich brauche keinen Führerschein. Da ich sowieso in der Stadt lebe, komme ich mit Straßenbahnen und Bussen sehr schnell voran. Manchmal nerven mich meine Mitmenschen, aber für unsere Umwelt sind die öffentlichen Verkehrsmittel auf jeden Fall die bessere Option.',
    proPersonA: [
      {
        de: 'Ein Führerschein bietet große Flexibilität im Beruf, denn viele Arbeitgeber verlangen ihn.',
        ar: 'رخصة القيادة تمنح مرونة كبيرة في العمل لأن كثيراً من أصحاب العمل يطلبونها.',
      },
      {
        de: 'Man kann im Urlaub oder bei Umzügen jederzeit ein Auto oder einen Transporter mieten.',
        ar: 'يمكن في العطلة أو عند الانتقال استئجار سيارة أو شاحنة صغيرة في أي وقت.',
      },
      {
        de: 'Auch ohne eigenes Auto ist es im Notfall nützlich, selbst fahren zu können.',
        ar: 'حتى بدون سيارة خاصة من المفيد في حالات الطوارئ أن تستطيع القيادة بنفسك.',
      },
    ],
    contraPersonB: [
      {
        de: 'Der Führerschein ist in Deutschland inzwischen sehr teuer und kostet viel Zeit.',
        ar: 'الحصول على رخصة القيادة في ألمانيا أصبح مكلفاً جداً ويستغرق وقتاً طويلاً.',
      },
      {
        de: 'In Städten mit gutem Nahverkehr und Fahrradwegen kommt man hervorragend ohne aus.',
        ar: 'في المدن ذات المواصلات الجيدة ومسارات الدراجات يمكن العيش ممتازاً بدونها.',
      },
      {
        de: 'Weniger Autofahrer bedeuten weniger Staus und besseren Klimaschutz.',
        ar: 'عدد أقل من سائقي السيارات يعني ازدحاماً أقل وحماية أفضل للمناخ.',
      },
    ],
    opinionSamples: [
      {
        de: 'Ich finde es sehr sinnvoll, den Führerschein zu machen, auch wenn man nicht jeden Tag Auto fährt.',
        ar: 'أرى أنه من المفيد جداً الحصول على رخصة القيادة حتى لو لم يقد الشخص السيارة يومياً.',
      },
      {
        de: 'Bei vielen Stellenanzeigen in Deutschland steht der Führerschein Klasse B als wichtiger Vorteil.',
        ar: 'في كثير من إعلانات الوظائف في ألمانيا تُذكر رخصة القيادة فئة B كميزة مهمة.',
      },
      {
        de: 'Trotzdem fahre ich im Alltag wegen der Umwelt meistens mit dem Bus oder dem Fahrrad.',
        ar: 'ومع ذلك أتنقل في الحياة اليومية غالباً بالحافلة أو الدراجة حفاظاً على البيئة.',
      },
    ],
    partnerQuestions: [
      {
        tagDe: 'Nachfragen',
        de: 'Hast du schon einen Führerschein, oder planst du, ihn bald in Deutschland zu machen?',
        ar: 'هل لديك رخصة قيادة بالفعل، أم تخطط للحصول عليها قريباً في ألمانيا؟',
      },
      {
        tagDe: 'Zustimmen',
        de: 'Da gebe ich dir völlig recht: Für den Beruf ist der Führerschein oft eine große Hilfe.',
        ar: 'أوافقك الرأي تماماً: في مجال العمل تكون رخصة القيادة مساعدة كبيرة غالباً.',
      },
      {
        tagDe: 'Widersprechen',
        de: 'Bei über 3.000 Euro Kosten überlege ich mir zweimal, ob ich in der Stadt wirklich einen brauche.',
        ar: 'مع تكلفة تتجاوز 3000 يورو أفكر مرتين إن كنت أحتاجها حقاً داخل المدينة.',
      },
    ],
  },

  // 21. Öffentliche Verkehrsmittel (PDF S. 15)
  {
    id: 'b1-s2-21-oeffentliche-verkehrsmittel',
    topicNumber: 21,
    code: 'B1-S2-21',
    title: 'Öffentliche Verkehrsmittel',
    categoryId: 'mobilitaet',
    pdfPage: 15,
    isFreeForGuests: false,
    personA:
      'Im Sommer fahre ich immer mit dem Fahrrad zur Arbeit. Dann komme ich morgens schon munter ins Büro, und abends kann ich mich beim Fahren wunderbar entspannen. Nur wenn es regnet, nehme ich den Bus. Im Winter fahre ich immer mit einer Kollegin im Auto. Dafür gebe ich ihr etwas Benzingeld. So sparen wir beide und tun außerdem noch etwas für den Umweltschutz.',
    personB:
      'Mein Auto brauche ich am meisten für meine Freizeitaktivitäten. Am Wochenende machen wir Ausflüge, unter der Woche fahre ich in die Stadt, ins Kino oder zum Sport. Um zur Arbeit zu kommen, benutze ich auch das Auto. Und weil wir auf dem Land wohnen, muss ich ziemlich oft auch die Kinder irgendwohin bringen.',
    proPersonA: [
      {
        de: 'Fahrrad, Bus und Fahrgemeinschaften sparen Geld und reduzieren den CO₂-Ausstoß.',
        ar: 'الدراجة والحافلة ومشاركة السيارة توفر المال وتقلل انبعاثات ثاني أكسيد الكربون.',
      },
      {
        de: 'Radfahren hält fit, macht morgens wach und baut nach der Arbeit Stress ab.',
        ar: 'ركوب الدراجة يحافظ على اللياقة وينشط الجسم صباحاً ويخفف التوتر بعد العمل.',
      },
      {
        de: 'Mit einer Fahrgemeinschaft im Winter bleibt man flexibel und teilt sich die Benzinkosten.',
        ar: 'بمشاركة السيارة شتاءً يبقى المرء مرناً ويتقاسم تكاليف الوقود.',
      },
    ],
    contraPersonB: [
      {
        de: 'Auf dem Land fahren Busse oft zu selten, besonders abends und am Wochenende.',
        ar: 'في الريف تمر الحافلات قليلاً جداً، وخاصة في المساء وعطلات نهاية الأسبوع.',
      },
      {
        de: 'Für Familien mit Kindern ist das Auto bei Hobbys, Schule und Ausflügen kaum zu ersetzen.',
        ar: 'للعائلات التي لديها أطفال يصعب الاستغناء عن السيارة للأنشطة والمدرسة والرحلات.',
      },
      {
        de: 'Bei langen Strecken oder schlechtem Wetter ist man mit dem Auto schneller und bequemer unterwegs.',
        ar: 'في المسافات الطويلة أو الطقس السيئ يكون التنقل بالسيارة أسرع وأكثر راحة.',
      },
    ],
    opinionSamples: [
      {
        de: 'Ich finde die Idee von Person A großartig, verschiedene Verkehrsmittel je nach Wetter zu kombinieren.',
        ar: 'أعجبتني جداً فكرة الشخص A بالجمع بين وسائل نقل مختلفة حسب الطقس.',
      },
      {
        de: 'Auch das Deutschlandticket macht Bus und Bahn heute viel günstiger als früher.',
        ar: 'كما أن تذكرة ألمانيا تجعل الحافلات والقطارات اليوم أوفر بكثير من السابق.',
      },
      {
        de: 'Aber ich verstehe Person B gut: Wenn man auf dem Dorf wohnt, geht es mit Kindern schwer ohne Auto.',
        ar: 'لكني أتفهم الشخص B جيداً: عند السكن في القرية يصعب تدبر الأمر مع الأطفال دون سيارة.',
      },
    ],
    partnerQuestions: [
      {
        tagDe: 'Nachfragen',
        de: 'Bist du zufrieden mit dem öffentlichen Nahverkehr an deinem Wohnort?',
        ar: 'هل أنت راضٍ عن المواصلات العامة في مكان سكنك؟',
      },
      {
        tagDe: 'Zustimmen',
        de: 'Ja, eine Fahrgemeinschaft mit Kollegen ist wirklich eine clevere und günstige Idee.',
        ar: 'نعم، مشاركة السيارة مع الزملاء فكرة ذكية واقتصادية حقاً.',
      },
      {
        tagDe: 'Widersprechen',
        de: 'Im Winter fahre ich sogar bei Kälte noch Fahrrad – mit warmer Kleidung ist das kein Problem.',
        ar: 'في الشتاء أركب الدراجة حتى في البرد؛ مع الملابس الدافئة لا توجد مشكلة.',
      },
    ],
  },

  // 22. Auto kaufen (PDF S. 15)
  {
    id: 'b1-s2-22-auto-kaufen',
    topicNumber: 22,
    code: 'B1-S2-22',
    title: 'Auto kaufen',
    categoryId: 'mobilitaet',
    pdfPage: 15,
    isFreeForGuests: false,
    personA:
      'Ich möchte mir bald ein neues Auto kaufen. Ich habe schon lange dafür Geld gespart und möchte mir nun diesen Traum erfüllen. Für mich ist ein Auto mehr als nur ein Fahrzeug. Es ist auch ein Stück Lebensstil.',
    personB:
      'Derzeit ist meine Familie jeden Tag mit dem Motorrad unterwegs. Autos sind für uns eine teure Sache. Wir müssen jeden Monat viel Geld für Reparaturen ausgeben. Wir werden den Kauf eines Autos überdenken, wenn wir in Zukunft ein höheres Einkommen haben.',
    proPersonA: [
      {
        de: 'Ein neues Auto bietet moderne Sicherheitstechnik, Komfort und anfangs kaum Reparaturen.',
        ar: 'السيارة الجديدة توفر تقنيات أمان حديثة وراحة وقلة أعطال في البداية.',
      },
      {
        de: 'Wenn man lange dafür gespart hat, darf man sich diesen persönlichen Wunsch auch erfüllen.',
        ar: 'عندما يدخر المرء طويلاً لتحقيق هذا الحلم، فمن حقه أن يحققه.',
      },
      {
        de: 'Für Familien bietet ein Auto deutlich mehr Schutz vor Wetter und Unfällen als ein Motorrad.',
        ar: 'للعائلات توفر السيارة حماية أكبر بكثير من الطقس والحوادث مقارنة بالدراجة النارية.',
      },
    ],
    contraPersonB: [
      {
        de: 'Neuwagen verlieren schon in den ersten Jahren enorm viel an Wert.',
        ar: 'السيارات الجديدة تفقد جزءاً كبيراً من قيمتها خلال السنوات الأولى فقط.',
      },
      {
        de: 'Die laufenden Kosten für Versicherung, Steuer, Kraftstoff und Werkstatt belasten das Budget stark.',
        ar: 'التكاليف الجارية للتأمين والضرائب والوقود والصيانة تثقل الميزانية بقوة.',
      },
      {
        de: 'Es ist vernünftig, zuerst auf das Einkommen zu achten und keine hohen Schulden zu machen.',
        ar: 'من الحكمة مراعاة الدخل أولاً وعدم الوقوع في ديون كبيرة.',
      },
    ],
    opinionSamples: [
      {
        de: 'Meiner Meinung nach ist ein gutes gebrauchtes Auto oft die klügere Wahl als ein Neuwagen.',
        ar: 'في رأيي أن السيارة المستعملة الجيدة غالباً ما تكون خياراً أذكى من السيارة الجديدة.',
      },
      {
        de: 'Ich verstehe Person B sehr gut, weil man sich ein Auto finanziell wirklich leisten können muss.',
        ar: 'أتفهم الشخص B جيداً، لأنه يجب أن يكون المرء قادراً فعلاً على تحمل تكاليف السيارة.',
      },
      {
        de: 'Für mich ist ein Auto kein Statussymbol, sondern einfach ein praktisches Mittel, um sicher anzukommen.',
        ar: 'بالنسبة لي السيارة ليست رمزاً للمكانة، بل مجرد وسيلة عملية للوصول بأمان.',
      },
    ],
    partnerQuestions: [
      {
        tagDe: 'Nachfragen',
        de: 'Würdest du dir lieber ein neues Auto oder ein günstiges gebrauchtes Auto kaufen?',
        ar: 'هل تفضل شراء سيارة جديدة أم سيارة مستعملة بسعر مناسب؟',
      },
      {
        tagDe: 'Zustimmen',
        de: 'Genau! Ein Jahreswagen oder Gebrauchtwagen spart oft mehrere tausend Euro.',
        ar: 'بالضبط! السيارة المستعملة بحالة جيدة توفر غالباً عدة آلاف من اليوروهات.',
      },
      {
        tagDe: 'Widersprechen',
        de: 'Bei einem Gebrauchtwagen hat man manchmal Pech mit versteckten Reparaturen – da ist ein Neuwagen mit Garantie sicherer.',
        ar: 'مع السيارة المستعملة قد يواجه المرء أعطالاً خفية، لذا السيارة الجديدة مع ضمان أكثر أماناً.',
      },
    ],
  },

  // 23. Allein wohnen (PDF S. 16)
  {
    id: 'b1-s2-23-allein-wohnen',
    topicNumber: 23,
    code: 'B1-S2-23',
    title: 'Allein wohnen',
    categoryId: 'wohnen-nachbarschaft',
    pdfPage: 16,
    isFreeForGuests: false,
    personA:
      'Ich lebe gern allein. So kann ich tun und lassen, was ich will. Niemand mischt sich in meine Angelegenheiten ein. Wenn ich mich mal einsam fühle, treffe ich mich mit Freunden oder besuche meine Eltern.',
    personB:
      'Ich kann mir nicht vorstellen, allein zu leben. Das wäre mir zu langweilig! Ich lebe mit meiner Frau, unseren drei Kindern und meinem Schwiegervater zusammen. Da ist immer etwas los, aber das ist auch gut so.',
    proPersonA: [
      {
        de: 'Allein hat man maximale Freiheit, Ruhe und kann die Wohnung nach eigenem Geschmack gestalten.',
        ar: 'عند السكن بمفردك تحظى بأقصى قدر من الحرية والهدوء وتنسيق الشقة حسب ذوقك.',
      },
      {
        de: 'Es gibt keinen Streit über Ordnung, Musik, Besuch oder Haushaltsaufgaben.',
        ar: 'لا توجد خلافات حول الترتيب أو الموسيقى أو الضيوف أو الأعمال المنزلية.',
      },
      {
        de: 'Man lernt, selbstständig zu leben und Verantwortung für den eigenen Alltag zu tragen.',
        ar: 'يتعلم الإنسان الاستقلالية وتحمل المسؤولية الكاملة عن حياته اليومية.',
      },
    ],
    contraPersonB: [
      {
        de: 'Mit Familie zusammenzuleben schützt vor Einsamkeit und sorgt für tägliche Wärme und Hilfe.',
        ar: 'العيش مع العائلة يحمي من الوحدة ويوفر الدفء والمساعدة اليومية.',
      },
      {
        de: 'Man kann Miete, Einkäufe und Aufgaben im Haushalt gerecht aufteilen.',
        ar: 'يمكن تقاسم الإيجار والمشتريات والأعمال المنزلية بشكل عادل.',
      },
      {
        de: 'Im Mehrgenerationenhaus helfen Großeltern und Kinder einander auf natürliche Weise.',
        ar: 'في البيت الذي يجمع عدة أجيال يساعد الأجداد والأبناء بعضهم بشكل طبيعي.',
      },
    ],
    opinionSamples: [
      {
        de: 'Ich finde, für junge Erwachsene ist es eine tolle Erfahrung, eine Zeit lang allein zu wohnen.',
        ar: 'أعتقد أنه من الرائع للشباب تجربة السكن بمفردهم لفترة من الزمن.',
      },
      {
        de: 'Auf Dauer lebe ich aber lieber mit meiner Familie zusammen, weil es mir allein schnell zu still wird.',
        ar: 'لكن على المدى الطويل أفضل العيش مع عائلتي لأن الهدوء وحدي يشعرني بالملل بسرعة.',
      },
      {
        de: 'Wichtig ist vor allem, dass man trotzdem genug eigenen Rückzugsraum hat.',
        ar: 'الأهم قبل كل شيء هو أن يكون لكل شخص مساحة خاصة للراحة أيضاً.',
      },
    ],
    partnerQuestions: [
      {
        tagDe: 'Nachfragen',
        de: 'Wohnst du zurzeit allein oder mit anderen zusammen, und was gefällt dir daran am besten?',
        ar: 'هل تسكن حالياً بمفردك أم مع آخرين، وما أكثر ما يعجبك في ذلك؟',
      },
      {
        tagDe: 'Zustimmen',
        de: 'Da hast du recht! Allein zu wohnen ist teuer, aber man hat wunderbar seine Ruhe.',
        ar: 'معك حق! السكن منفرداً مكلف، لكنه يمنح راحة وهدوءاً رائعين.',
      },
      {
        tagDe: 'Widersprechen',
        de: 'Mir wäre ein Haus mit so vielen Personen wie bei Person B ehrlich gesagt viel zu laut.',
        ar: 'بصراحة سيكون المنزل الذي يضم هذا العدد الكبير من الأشخاص مثل الشخص B صاخباً جداً بالنسبة لي.',
      },
    ],
  },

  // 24. Ausziehen oder allein wohnen (PDF S. 16)
  {
    id: 'b1-s2-24-ausziehen-oder-allein-wohnen',
    topicNumber: 24,
    code: 'B1-S2-24',
    title: 'Ausziehen oder allein wohnen',
    categoryId: 'wohnen-nachbarschaft',
    pdfPage: 16,
    isFreeForGuests: false,
    personA:
      'Pünktlich zu meinem Geburtstag bin ich ausgezogen. Meine Wohnung hat nur ein Zimmer, eine kleine Küche und ein Bad. Zum Glück ist sie nicht so teuer. Meine Eltern wollten eigentlich nicht, dass ich ausziehe. Sie sagten, ich solle erst meine Ausbildung beenden. Aber ich habe sie überzeugt, dass ich meine Freiheit brauche. Ich möchte endlich auf eigenen Beinen stehen. Jetzt geben sie mir sogar ein bisschen Geld für die Miete.',
    personB:
      'Meine Eltern hätten nichts dagegen, dass ich ausziehe. Sie würden mir sogar das Geld für die Miete geben. Aber was soll ich allein in einer kleinen Wohnung? Im Haus meiner Eltern habe ich doch viel mehr Platz. Hier habe ich nicht nur mein eigenes Zimmer, sondern auch den Garten und die anderen Räume. Das ist viel bequemer. Natürlich bin ich bis zur Universität lange unterwegs, aber meine Mutter leiht mir ihr Auto.',
    proPersonA: [
      {
        de: 'Wer früh auszieht, wird schneller selbstständig und lernt, mit Geld und Haushalt umzugehen.',
        ar: 'من يستقل مبكراً يصبح أسرع في الاعتماد على نفسه ويتعلم إدارة المال والمنزل.',
      },
      {
        de: 'In der eigenen Wohnung hat man Privatsphäre und kann seinen Tagesablauf frei bestimmen.',
        ar: 'في الشقة الخاصة يتمتع الشخص بالخصوصية ويحدد جدول يومه بحرية.',
      },
      {
        de: 'Oft wohnt man näher an der Uni oder am Ausbildungsplatz und spart täglich Fahrzeit.',
        ar: 'غالباً ما يسكن المرء أقرب إلى الجامعة أو مكان التدريب ويوفر وقت التنقل يومياً.',
      },
    ],
    contraPersonB: [
      {
        de: 'Bei den Eltern zu wohnen spart sehr viel Geld für Miete, Strom und Möbel.',
        ar: 'السكن مع الوالدين يوفر الكثير من المال للإيجار والكهرباء والأثاث.',
      },
      {
        de: 'Im Elternhaus hat man meist mehr Platz, Komfort und Unterstützung im Alltag.',
        ar: 'في بيت الأهل تتوفر عادةً مساحة أكبر وراحة ودعم في الحياة اليومية.',
      },
      {
        de: 'Während der Ausbildung oder des Studiums kann man sich ohne finanziellen Druck aufs Lernen konzentrieren.',
        ar: 'أثناء التدريب أو الدراسة يمكن التركيز على التعلم دون ضغوط مالية.',
      },
    ],
    opinionSamples: [
      {
        de: 'Ich finde den Schritt von Person A sehr mutig und wichtig für die persönliche Entwicklung.',
        ar: 'أرى أن خطوة الشخص A شجاعة جداً ومهمة للنضج الشخصي.',
      },
      {
        de: 'Als ich zum ersten Mal allein gewohnt habe, war es am Anfang schwer, aber ich habe enorm viel gelernt.',
        ar: 'عندما سكنت وحدي لأول مرة كان الأمر صعباً في البداية، لكني تعلمت الكثير جداً.',
      },
      {
        de: 'Wenn die Mieten allerdings extrem hoch sind, ist es absolut verständlich, noch kurz bei den Eltern zu bleiben.',
        ar: 'لكن إذا كانت الإيجارات مرتفعة جداً فمن المفهوم تماماً البقاء لفترة إضافية عند الأهل.',
      },
    ],
    partnerQuestions: [
      {
        tagDe: 'Nachfragen',
        de: 'In welchem Alter ziehen junge Leute in deinem Heimatland normalerweise bei den Eltern aus?',
        ar: 'في أي عمر ينتقل الشباب عادةً للسكن خارج بيت الأهل في بلدك؟',
      },
      {
        tagDe: 'Zustimmen',
        de: 'Stimmt, auf eigenen Beinen zu stehen macht wirklich stolz und selbstbewusst.',
        ar: 'صحيح، الاعتماد على النفس يمنح فعلاً شعوراً بالفخر والثقة بالنفس.',
      },
      {
        tagDe: 'Widersprechen',
        de: 'Solange man noch kein eigenes Gehalt hat, finde ich es praktischer, bei den Eltern zu wohnen.',
        ar: 'ما دام الشخص لم يحصل بعد على راتبه الخاص فأجد السكن مع الأهل أكثر عملية.',
      },
    ],
  },

  // 25. Wohngemeinschaft (PDF S. 17)
  {
    id: 'b1-s2-25-wohngemeinschaft',
    topicNumber: 25,
    code: 'B1-S2-25',
    title: 'Wohngemeinschaft',
    categoryId: 'wohnen-nachbarschaft',
    pdfPage: 17,
    isFreeForGuests: false,
    personA:
      'Früher habe ich mit Freunden in einer Wohngemeinschaft gelebt. Allerdings hatten wir viele Meinungsverschiedenheiten über die Hausarbeit, das Herausbringen des Mülls und den Einkauf von Lebensmitteln. Jetzt wohne ich allein und genieße meine Unabhängigkeit.',
    personB:
      'Ich lebe gern in einer Wohngemeinschaft. Dort können wir viele Dinge miteinander teilen und um Hilfe bitten, wenn wir auf Schwierigkeiten stoßen. Wenn ich in Zukunft heirate, denke ich vielleicht anders darüber.',
    proPersonA: [
      {
        de: 'Ohne Mitbewohner gibt es keinen Ärger wegen Putzplan, Müll oder vollem Kühlschrank.',
        ar: 'بدون شركاء سكن لا توجد خلافات حول جدول التنظيف أو القمامة أو الثلاجة.',
      },
      {
        de: 'Man genießt Ruhe zum Lernen und Schlafen, wann immer man möchte.',
        ar: 'ينعم الشخص بالهدوء للدراسة والنوم متى شاء.',
      },
      {
        de: 'Allein wohnen schützt oft sogar Freundschaften vor Alltagsstreit.',
        ar: 'السكن منفرداً قد يحمي الصداقات نفسها من الخلافات اليومية.',
      },
    ],
    contraPersonB: [
      {
        de: 'In einer WG teilt man Miete, Internet und Nebenkosten – besonders in teuren Städten ein Riesenvorteil.',
        ar: 'في السكن المشترك يتقاسم السكان الإيجار والإنترنت والفواتير، وهذه ميزة ضخمة في المدن الغالية.',
      },
      {
        de: 'Man lernt schnell neue Leute kennen, übt Deutsch und ist nach dem Umzug nicht allein.',
        ar: 'يتعرف المرء بسرعة على أشخاص جدد ويمارس الألمانية ولا يشعر بالوحدة بعد الانتقال.',
      },
      {
        de: 'Mitbewohner helfen einander im Alltag, beim Kochen oder bei Problemen.',
        ar: 'يساعد شركاء السكن بعضهم في الحياة اليومية والطبخ وحل المشكلات.',
      },
    ],
    opinionSamples: [
      {
        de: 'Für Studierende und Neuankömmlinge in einer Stadt finde ich eine WG eine fantastische Lösung.',
        ar: 'للطلاب والوافدين الجدد إلى مدينة ما أرى أن السكن المشترك حل رائع جداً.',
      },
      {
        de: 'Damit es keinen Streit gibt wie bei Person A, braucht man aber von Anfang an einen klaren Putzplan.',
        ar: 'ولكي لا تحدث خلافات مثل الشخص A يجب وضع جدول تنظيف واضح منذ البداية.',
      },
      {
        de: 'Sobald ich eine eigene Familie gründe, möchte ich natürlich auch eine eigene Wohnung haben.',
        ar: 'بمجرد أن أؤسس عائلة خاصة بي، أريد بالطبع أن يكون لدي مسكن مستقل.',
      },
    ],
    partnerQuestions: [
      {
        tagDe: 'Nachfragen',
        de: 'Hast du schon einmal in einer WG gelebt, oder könntest du dir das vorstellen?',
        ar: 'هل سبق أن عشت في سكن مشترك، أم هل يمكنك تخيّل ذلك؟',
      },
      {
        tagDe: 'Zustimmen',
        de: 'Ja, das stimmt! In einer deutschsprachigen WG verbessert man sein Deutsch extrem schnell.',
        ar: 'نعم هذا صحيح! في سكن مشترك ناطق بالألمانية يتحسن مستوى اللغة بسرعة هائلة.',
      },
      {
        tagDe: 'Widersprechen',
        de: 'Ich brauche meine eigene Küche und mein eigenes Bad, deshalb wäre eine WG nichts für mich.',
        ar: 'أنا أحتاج إلى مطبخي وحمامي الخاصين، لذلك السكن المشترك لا يناسبني.',
      },
    ],
  },

  // 26. Umzug (PDF S. 17)
  {
    id: 'b1-s2-26-umzug',
    topicNumber: 26,
    code: 'B1-S2-26',
    title: 'Umzug',
    categoryId: 'wohnen-nachbarschaft',
    pdfPage: 17,
    isFreeForGuests: false,
    personA:
      'Ich bin sehr oft umgezogen, in der Regel alle vier bis fünf Jahre. Ich war immer in einer neuen Umgebung mit neuen Nachbarn. Das hat mir immer gutgetan. Ich halte es einfach nicht sehr lange an einem Ort aus, denn ich brauche die Veränderung.',
    personB:
      'Wir – mein Mann und ich – haben uns vor Kurzem ein Haus gekauft. Wir wollten nicht mehr Mieter sein und hatten auch keine Lust mehr auf Umzüge. Wir wohnen jetzt auf dem Land und fühlen uns dort sehr wohl. Zu unseren Nachbarn haben wir ein freundschaftliches Verhältnis. Also werden wir vermutlich nie wieder umziehen.',
    proPersonA: [
      {
        de: 'Ein Umzug bringt frische Eindrücke, neue Kontakte und oft neue berufliche Chancen.',
        ar: 'الانتقال يجلب انطباعات جديدة وعلاقات جديدة وغالباً فرصاً مهنية أفضل.',
      },
      {
        de: 'Beim Packen mistet man alte Dinge aus und startet leichter in einen neuen Lebensabschnitt.',
        ar: 'أثناء التوضيب يتخلص المرء من الأغراض القديمة ويبدأ مرحلة جديدة بخفة.',
      },
      {
        de: 'Man passt die Wohnung immer flexibel an die aktuelle Lebenssituation an.',
        ar: 'يكيف الإنسان مسكنه دائماً بمرونة حسب وضعه الحياتي الحالي.',
      },
    ],
    contraPersonB: [
      {
        de: 'Umzüge sind körperlich anstrengend, teuer und mit viel Bürokratie verbunden.',
        ar: 'الانتقال متعب بدنياً ومكلف ويرتبط بالكثير من الإجراءات الإدارية.',
      },
      {
        de: 'Wer lange an einem Ort bleibt, baut tiefe Freundschaften und ein echtes Heimatgefühl auf.',
        ar: 'من يبقى طويلاً في مكان واحد يبني صداقات عميقة وشعوراً حقيقياً بالاستقرار.',
      },
      {
        de: 'Gerade für Kinder ist ein stabiles Umfeld mit festen Freunden und derselben Schule wichtig.',
        ar: 'خاصة للأطفال، البيئة المستقرة مع أصدقاء دائمين ونفس المدرسة أمر مهم جداً.',
      },
    ],
    opinionSamples: [
      {
        de: 'Ich kann Person B gut verstehen, denn mein letzter Umzug war extrem stressig und teuer.',
        ar: 'أتفهم الشخص B جيداً، لأن آخر انتقال لي كان مرهقاً ومكلفاً للغاية.',
      },
      {
        de: 'Wenn ich mich in einer Wohnung und mit meinen Nachbarn wohlfühle, bleibe ich lieber lange dort.',
        ar: 'عندما أشعر بالراحة في شقة ومع جيراني أفضل البقاء هناك طويلاً.',
      },
      {
        de: 'Nur für einen wirklich guten Job oder eine größere Wohnung würde ich noch einmal umziehen.',
        ar: 'فقط من أجل وظيفة ممتازة حقاً أو شقة أكبر قد أنتقل مرة أخرى.',
      },
    ],
    partnerQuestions: [
      {
        tagDe: 'Nachfragen',
        de: 'Wie oft bist du in deinem Leben schon umgezogen, und was war dabei am schwierigsten?',
        ar: 'كم مرة انتقلت في حياتك، وما الذي كان الأصعب في ذلك؟',
      },
      {
        tagDe: 'Zustimmen',
        de: 'Ja, das stimmt: Das ganze Ummelden bei Behörden und der Möbeltransport kosten viel Kraft.',
        ar: 'نعم صحيح: تغيير العنوان لدى الدوائر الرسمية ونقل الأثاث يستهلكان الكثير من الجهد.',
      },
      {
        tagDe: 'Widersprechen',
        de: 'Ich finde Ortswechsel eigentlich spannend – neue Städte halten mich lebendig und neugierig.',
        ar: 'أنا أجد تغيير المكان مثيراً في الحقيقة؛ المدن الجديدة تبقيني نشيطاً وفضولياً.',
      },
    ],
  },

  // 27. Hauskauf oder Mieten (PDF S. 18)
  {
    id: 'b1-s2-27-hauskauf-oder-mieten',
    topicNumber: 27,
    code: 'B1-S2-27',
    title: 'Hauskauf oder Mieten',
    categoryId: 'wohnen-nachbarschaft',
    pdfPage: 18,
    isFreeForGuests: false,
    personA:
      'Vor 6 Jahren hatten mein Mann und ich unser eigenes Haus. Natürlich mussten wir sehr viel Geld dafür ausgeben. Aber die monatliche Miete ist auch zu hoch. Darüber hinaus sind ein Garten und viel Platz zum Spielen für unsere Kinder sehr wichtig.',
    personB:
      'Ein Haus besitzen? Nein, das ist mir unwichtig. Denn ich lebe allein und brauche nur ein kleines Zimmer. Ich bin mir auch nicht sicher, ob ich in den nächsten Jahren aus beruflichen Gründen ins Ausland ziehen muss.',
    proPersonA: [
      {
        de: 'Ein eigenes Haus ist eine gute Altersvorsorge, da man später keine Miete mehr zahlen muss.',
        ar: 'امتلاك منزل استثمار جيد للشيخوخة لأنك لا تدفع إيجاراً لاحقاً.',
      },
      {
        de: 'Man hat viel Platz, einen Garten für Kinder und kann alles nach eigenen Wünschen umbauen.',
        ar: 'تتوفر مساحة واسعة وحديقة للأطفال ويمكن التعديل في المنزل حسب الرغبة.',
      },
      {
        de: 'Niemand kann einem wegen Eigenbedarf kündigen oder plötzlich die Miete erhöhen.',
        ar: 'لا يمكن لأحد إنهاء العقد أو رفع الإيجار فجأة.',
      },
    ],
    contraPersonB: [
      {
        de: 'Wer mietet, bleibt beruflich flexibel und kann jederzeit in eine andere Stadt oder ins Ausland ziehen.',
        ar: 'المستأجر يبقى مرناً مهنياً ويمكنه الانتقال في أي وقت لمدينة أخرى أو للخارج.',
      },
      {
        de: 'Man braucht keinen riesigen Bankkredit und trägt nicht die Kosten für teure Dach- oder Heizungsreparaturen.',
        ar: 'لا يحتاج المرء إلى قرض بنكي ضخم ولا يتحمل تكاليف إصلاح السقف أو التدفئة الباهظة.',
      },
      {
        de: 'Für Singles reicht eine kleine Mietwohnung völlig aus und macht weniger Arbeit.',
        ar: 'لمن يعيش وحده تكفي شقة مستأجرة صغيرة تماماً وتحتاج جهداً أقل.',
      },
    ],
    opinionSamples: [
      {
        de: 'Für eine Familie mit Kindern ist ein eigenes Haus natürlich ein wunderbarer Traum.',
        ar: 'بالنسبة لعائلة لديها أطفال يُعد المنزل الخاص حلماً رائعاً بالطبع.',
      },
      {
        de: 'Aber bei den aktuellen Immobilienpreisen und Zinsen ist Mieten für viele Menschen realistischer.',
        ar: 'لكن مع أسعار العقارات والفوائد الحالية يكون الاستئجار أكثر واقعية لكثير من الناس.',
      },
      {
        de: 'Solange ich beruflich noch flexibel sein möchte, wohne ich lieber zur Miete.',
        ar: 'ما دمت أرغب في البقاء مرناً مهنياً فأفضل السكن بالإيجار.',
      },
    ],
    partnerQuestions: [
      {
        tagDe: 'Nachfragen',
        de: 'Träumst du von einem eigenen Haus oder findest du Mieten im Moment besser?',
        ar: 'هل تحلم بامتلاك منزل خاص أم ترى أن الاستئجار أفضل في الوقت الحالي؟',
      },
      {
        tagDe: 'Zustimmen',
        de: 'Genau, die hohen Kredite und Nebenkosten beim Hauskauf sollte man nicht unterschätzen.',
        ar: 'بالضبط، لا ينبغي الاستهانة بالقروض الكبيرة وتكاليف الصيانة عند شراء منزل.',
      },
      {
        tagDe: 'Widersprechen',
        de: 'Trotz hoher Preise lohnt sich Kaufen auf Dauer, weil das Haus später den Kindern gehört.',
        ar: 'رغم ارتفاع الأسعار يبقى الشراء مجدياً على المدى الطويل لأن المنزل يصبح ملكاً للأبناء لاحقاً.',
      },
    ],
  },

  // 28. Wohnen in der Stadt oder auf dem Land (PDF S. 18)
  {
    id: 'b1-s2-28-stadt-oder-land',
    topicNumber: 28,
    code: 'B1-S2-28',
    title: 'Wohnen in der Stadt oder auf dem Land',
    categoryId: 'wohnen-nachbarschaft',
    pdfPage: 18,
    isFreeForGuests: false,
    personA:
      'Ich wohne am liebsten in der Stadt. Wichtig sind für mich gute und nahe Einkaufsmöglichkeiten, kurze Wege zur Arbeit, ein attraktives Freizeitangebot, Kultur und Leben auf der Straße. Ich wohne allein in einer kleinen Wohnung mitten in der Stadt. Ich möchte aber bald mit meiner Freundin zusammenziehen. Ideal wäre für uns eine Wohnung in einer ruhigen Straße mit guten Verkehrsverbindungen zum Zentrum.',
    personB:
      'Wir haben lange in der Stadt gewohnt und sind jetzt aufs Land gezogen. Irgendwann konnten wir den Verkehrslärm und die Hektik nicht mehr ertragen. Als Tim, unser Sohn, geboren wurde, entschieden wir uns, in ein kleines Dorf zu ziehen. Wir wohnen jetzt in einem Einfamilienhaus. So etwas hätten wir in der Stadt nicht gefunden, denn dort sind die Mieten einfach zu hoch. Wir haben einen schönen Garten und genießen die Ruhe, die Natur und die gute Luft. Der einzige Nachteil ist, dass wir fast alles mit dem Auto erledigen müssen.',
    proPersonA: [
      {
        de: 'In der Stadt sind Arbeitsplätze, Ärzte, Schulen, Läden und Kulturangebote schnell erreichbar.',
        ar: 'في المدينة يمكن الوصول بسرعة إلى أماكن العمل والأطباء والمدارس والمتاجر والأنشطة الثقافية.',
      },
      {
        de: 'Man braucht dank U-Bahn, Bus und Fahrrad oft kein eigenes Auto.',
        ar: 'لا يحتاج المرء غالباً إلى سيارة خاصة بفضل المترو والحافلات والدراجة.',
      },
      {
        de: 'Das lebendige Stadtleben bietet viele Möglichkeiten, neue Menschen kennenzulernen.',
        ar: 'الحياة النابضة في المدينة توفر فرصاً كثيرة للتعرف على أشخاص جدد.',
      },
    ],
    contraPersonB: [
      {
        de: 'Auf dem Land gibt es Ruhe, frische Luft, viel Natur und deutlich günstigere Mieten.',
        ar: 'في الريف يوجد هدوء وهواء نقي وطبيعة جميلة وإيجارات أوفر بكثير.',
      },
      {
        de: 'Kinder können sicherer draußen spielen und haben oft einen eigenen Garten.',
        ar: 'يستطيع الأطفال اللعب في الخارج بأمان أكبر وغالباً ما تتوفر حديقة خاصة.',
      },
      {
        de: 'Die Nachbarschaft ist im Dorf meist persönlicher und hilfsbereiter als in der Großstadt.',
        ar: 'العلاقات بين الجيران في القرية عادةً أكثر دفئاً وتعاوناً من المدينة الكبيرة.',
      },
    ],
    opinionSamples: [
      {
        de: 'Ich finde einen ruhigen Stadtrand am besten, weil man dort Natur hat und trotzdem schnell im Zentrum ist.',
        ar: 'أفضل أطراف المدينة الهادئة لأنها تجمع بين الطبيعة وسرعة الوصول إلى المركز.',
      },
      {
        de: 'In jungen Jahren genieße ich die Angebote der Stadt, aber mit Kindern würde ich wohl aufs Land ziehen.',
        ar: 'في سن الشباب أستمتع بخدمات المدينة، لكن مع وجود أطفال قد أنتقل إلى الريف.',
      },
      {
        de: 'Der größte Nachteil auf dem Land ist für mich wirklich, dass man ohne Auto kaum flexibel ist.',
        ar: 'أكبر عيب في الريف بالنسبة لي فعلاً هو صعوبة التنقل بدون سيارة.',
      },
    ],
    partnerQuestions: [
      {
        tagDe: 'Nachfragen',
        de: 'Wo fühlst du dich wohler – mitten in der lebendigen Stadt oder im ruhigen Dorf?',
        ar: 'أين تشعر براحة أكبر: في قلب المدينة النابضة أم في قرية هادئة؟',
      },
      {
        tagDe: 'Zustimmen',
        de: 'Stimmt total! Am Stadtrand zu wohnen verbindet wirklich die Vorteile von beiden Welten.',
        ar: 'صحيح تماماً! السكن على أطراف المدينة يجمع حقاً بين مزايا العالمين.',
      },
      {
        tagDe: 'Widersprechen',
        de: 'Mir wäre es auf dem Land abends zu ruhig; ich brauche Cafés und Leben vor der Tür.',
        ar: 'الريف سيكون هادئاً أكثر من اللازم بالنسبة لي مساءً؛ أحب المقاهي والحركة القريبة.',
      },
    ],
  },

  // 29. Schöner Wohnen (PDF S. 19)
  {
    id: 'b1-s2-29-schoener-wohnen',
    topicNumber: 29,
    code: 'B1-S2-29',
    title: 'Schöner Wohnen',
    categoryId: 'wohnen-nachbarschaft',
    pdfPage: 19,
    isFreeForGuests: false,
    personA:
      'Ich liebe schöne Möbel und Bilder! In meiner Wohnung habe ich sogar ein paar Antiquitäten und moderne Designermöbel. Außerdem ist meine Wohnung immer aufgeräumt und alles hat seinen festen Platz. So fühle ich mich einfach wohl!',
    personB:
      'Für mich hat es keine Bedeutung, wie meine Einrichtung aussieht. Wichtig für mich ist, ob die Möbel bequem und praktisch sind. Die Qualität spielt auch eine wichtige Rolle. Denn wenn man Geld ausgibt, will man ja auch etwas davon haben.',
    proPersonA: [
      {
        de: 'Eine stilvoll eingerichtete und ordentliche Wohnung sorgt für Entspannung und Wohlbefinden.',
        ar: 'الشقة الأنيقة والمرتبة تمنح شعوراً بالاسترخاء والراحة النفسية.',
      },
      {
        de: 'Kunst, Bilder und schöne Möbel spiegeln die eigene Persönlichkeit wider.',
        ar: 'الفن واللوحات والأثاث الجميل تعكس شخصية صاحب المنزل.',
      },
      {
        de: 'Wenn alles seinen festen Platz hat, spart man Zeit beim Suchen und empfängt gern Gäste.',
        ar: 'عندما يكون لكل شيء مكانه الثابت نوفر وقت البحث ونستقبل الضيوف بسرور.',
      },
    ],
    contraPersonB: [
      {
        de: 'Möbel sollen im Alltag vor allem bequem, stabil und funktional sein.',
        ar: 'يجب أن يكون الأثاث في الحياة اليومية مريحاً ومتيناً وعملياً قبل كل شيء.',
      },
      {
        de: 'Teure Designermöbel sind oft unpraktisch oder zu empfindlich, besonders mit Kindern.',
        ar: 'أثاث المصممين الغالي يكون أحياناً غير عملي أو حساساً جداً خاصة مع الأطفال.',
      },
      {
        de: 'Gute Qualität und Langlebigkeit sind wichtiger als ein perfekter Katalog-Look.',
        ar: 'الجودة الجيدة وطول العمر أهم من المظهر المثالي الذي يشبه المجلات.',
      },
    ],
    opinionSamples: [
      {
        de: 'Für mich müssen Möbel zuerst bequem und praktisch sein, aber eine gemütliche Dekoration mag ich auch.',
        ar: 'بالنسبة لي يجب أن يكون الأثاث مريحاً وعملياً أولاً، لكني أحب الديكور الدافئ أيضاً.',
      },
      {
        de: 'Pflanzen, warmes Licht und ein paar Familienfotos machen eine Wohnung schön, ohne dass es teuer sein muss.',
        ar: 'النباتات والإضاءة الدافئة وبعض الصور العائلية تجعل الشقة جميلة دون تكلفة عالية.',
      },
      {
        de: 'Eine aufgeräumte Wohnung hilft mir außerdem sehr, nach der Arbeit abzuschalten.',
        ar: 'كما أن ترتيب الشقة يساعدني كثيراً على الراحة بعد العمل.',
      },
    ],
    partnerQuestions: [
      {
        tagDe: 'Nachfragen',
        de: 'Worauf achtest du am meisten, wenn du deine Wohnung einrichtest?',
        ar: 'ما أكثر شيء تهتم به عند تأثيث شقتك؟',
      },
      {
        tagDe: 'Zustimmen',
        de: 'Ja, genau! Zimmerpflanzen und gute Beleuchtung verändern einen Raum sofort.',
        ar: 'نعم بالضبط! نباتات الزينة والإضاءة الجيدة تغير أجواء الغرفة فوراً.',
      },
      {
        tagDe: 'Widersprechen',
        de: 'Mir macht es ehrlich gesagt nichts aus, wenn mal etwas herumliegt – Hauptsache, es ist gemütlich.',
        ar: 'بصراحة لا يزعجني إن كان هناك بعض الفوضى البسيطة؛ المهم أن يكون المكان مريحاً.',
      },
    ],
  },

  // 30. Nachbarn (PDF S. 19)
  {
    id: 'b1-s2-30-nachbarn',
    topicNumber: 30,
    code: 'B1-S2-30',
    title: 'Nachbarn',
    categoryId: 'wohnen-nachbarschaft',
    pdfPage: 19,
    isFreeForGuests: false,
    personA:
      'Bei uns im Haus wohnen so viele Leute, dass ich gar nicht alle Nachbarn kennen kann. Außerdem bin ich vor wenigen Wochen neu eingezogen und kenne hier niemanden. Ich wohne allein. Leider gibt es oft Streit zwischen Nachbarn, daher bin ich froh, wenn ich meine Ruhe habe.',
    personB:
      'Ich verstehe mich sehr gut mit meinen Nachbarn. Sie sind ungefähr so alt wie ich. Manchmal machen wir kleine Partys und besuchen uns gegenseitig. Ein Nachbar hat mir auch schon oft geholfen, denn er ist Handwerker und kann viele Reparaturen machen.',
    proPersonA: [
      {
        de: 'Etwas Distanz schützt die eigene Privatsphäre und verhindert Einmischung in persönliche Dinge.',
        ar: 'بعض المسافة تحمي الخصوصية وتمنع التدخل في الشؤون الشخصية.',
      },
      {
        de: 'In großen Wohnhäusern ist es ganz normal, nicht jeden Bewohner persönlich zu kennen.',
        ar: 'في العمارات الكبيرة من الطبيعي جداً ألا يعرف المرء كل السكان شخصياً.',
      },
      {
        de: 'Höfliche Zurückhaltung hilft manchmal, Konflikte im Haus zu vermeiden.',
        ar: 'التحفظ المهذب يساعد أحياناً على تجنب الخلافات داخل البناية.',
      },
    ],
    contraPersonB: [
      {
        de: 'Gute Nachbarn helfen im Alltag, nehmen Pakete an oder gießen im Urlaub die Blumen.',
        ar: 'الجيران الطيبون يساعدون في اليوميات، يستلمون الطرود أو يسقون النباتات أثناء السفر.',
      },
      {
        de: 'Ein freundliches Verhältnis sorgt für ein sicheres und angenehmes Wohngefühl.',
        ar: 'العلاقة الودية تمنح شعوراً بالأمان والراحة في السكن.',
      },
      {
        de: 'Besonders wenn man neu in einer Stadt ist, entstehen über Nachbarn tolle Kontakte.',
        ar: 'وخاصة عند الانتقال لمدينة جديدة تنشأ علاقات رائعة عبر الجيران.',
      },
    ],
    opinionSamples: [
      {
        de: 'Ich finde gute Nachbarschaft sehr wertvoll, solange man gegenseitig die Privatsphäre respektiert.',
        ar: 'أرى أن حسن الجوار أمر قيّم جداً طالما يحترم الجميع خصوصية بعضهم البعض.',
      },
      {
        de: 'Meine Nachbarin nimmt oft meine Pakete an, und ich helfe ihr manchmal beim Einkaufen.',
        ar: 'جارتي تستلم طرودي كثيراً، وأنا أساعدها أحياناً في التسوق.',
      },
      {
        de: 'Schon ein freundliches „Hallo“ im Treppenhaus macht die Atmosphäre im Haus viel besser.',
        ar: 'مجرد تحية لطيفة على الدرج تجعل الأجواء في المبنى أفضل بكثير.',
      },
    ],
    partnerQuestions: [
      {
        tagDe: 'Nachfragen',
        de: 'Wie ist dein Verhältnis zu deinen Nachbarn – grüßt ihr euch nur oder helft ihr euch auch?',
        ar: 'كيف هي علاقتك بجيرانك: هل تكتفون بالتحية أم تساعدون بعضكم أيضاً؟',
      },
      {
        tagDe: 'Zustimmen',
        de: 'Das sehe ich auch so! Hilfsbereitschaft unter Nachbarn ist im Alltag Gold wert.',
        ar: 'أرى ذلك أيضاً! التعاون بين الجيران في الحياة اليومية لا يُقدّر بثمن.',
      },
      {
        tagDe: 'Widersprechen',
        de: 'Partys mit Nachbarn brauche ich nicht unbedingt, aber ein nettes Gespräch im Flur mag ich gern.',
        ar: 'لا أحتاج بالضرورة إلى حفلات مع الجيران، لكني أحب الحديث اللطيف في الممر.',
      },
    ],
  },

  // 31. Gemeinschaftsgarten (PDF S. 20)
  {
    id: 'b1-s2-31-gemeinschaftsgarten',
    topicNumber: 31,
    code: 'B1-S2-31',
    title: 'Gemeinschaftsgarten',
    categoryId: 'wohnen-nachbarschaft',
    pdfPage: 20,
    isFreeForGuests: false,
    personA:
      'Wir nutzen seit einem Jahr ein Stück in einem Gemeinschaftsgarten. Wir bauen Gemüse und Kräuter an. So wissen wir, wo unser Essen herkommt. Wir können ganz sicher sein, dass es wirklich biologisch angebaut wurde. Außerdem macht uns die Arbeit im Freien viel Freude.',
    personB:
      'Meine Eltern sind Mieter in einem Gemeinschaftsgarten. Dort gibt es oft Stress, zum Beispiel wenn es lange nicht regnet und die teuren Pflanzen vertrocknen. Wenn sie in Urlaub fahren wollen, muss jemand den Garten für sie gießen. Ich kaufe mein Gemüse lieber im Laden.',
    proPersonA: [
      {
        de: 'Selbst angebautes Gemüse und Kräuter sind garantiert frisch, bio und schmecken hervorragend.',
        ar: 'الخضار والأعشاب المزروعة ذاتياً مضمونة الطزاجة والعضوية ولذيذة جداً.',
      },
      {
        de: 'Gartenarbeit an der frischen Luft entspannt und bringt Menschen aus der Nachbarschaft zusammen.',
        ar: 'العمل في الحديقة بالهواء الطلق يريح الأعصاب ويجمع الناس من الحي.',
      },
      {
        de: 'Auch Stadtmenschen ohne eigenen Garten können so Natur erleben und Kindern Pflanzen zeigen.',
        ar: 'حتى سكان المدن بدون حديقة خاصة يمكنهم تجربة الطبيعة وتعليم الأطفال الزراعة.',
      },
    ],
    contraPersonB: [
      {
        de: 'Ein Garten braucht regelmäßige Pflege, besonders im heißen Sommer beim Gießen.',
        ar: 'تحتاج الحديقة إلى عناية منتظمة، خاصة في الصيف الحار للسقي.',
      },
      {
        de: 'Vor dem Urlaub muss man immer eine zuverlässige Vertretung organisieren.',
        ar: 'قبل السفر في عطلة لا بد من ترتيب شخص موثوق للعناية بالحديقة.',
      },
      {
        de: 'Schlechte Ernten, Schädlinge oder Regeln im Gartenverein können Frust auslösen.',
        ar: 'ضعف المحصول أو الآفات أو قواعد جمعية الحدائق قد تسبب الإحباط.',
      },
    ],
    opinionSamples: [
      {
        de: 'Ich finde die Idee eines Gemeinschaftsgartens wunderbar, weil man Natur und Gemeinschaft verbindet.',
        ar: 'أجد فكرة الحديقة المشتركة رائعة لأنها تجمع بين الطبيعة وروح الجماعة.',
      },
      {
        de: 'Außerdem helfen sich die Mitglieder dort oft gegenseitig beim Gießen, wenn jemand im Urlaub ist.',
        ar: 'كما أن الأعضاء هناك غالباً ما يساعدون بعضهم في السقي عند سفر أحدهم.',
      },
      {
        de: 'Wer allerdings kaum Freizeit hat, sollte lieber erst klein mit Kräutern auf dem Balkon anfangen.',
        ar: 'أما من لا يملك وقت فراغ كافياً فمن الأفضل أن يبدأ بزراعة أعشاب بسيطة على الشرفة.',
      },
    ],
    partnerQuestions: [
      {
        tagDe: 'Nachfragen',
        de: 'Hättest du Lust auf einen kleinen Garten, oder kaufst du dein Gemüse lieber im Geschäft?',
        ar: 'هل تود أن تكون لديك حديقة صغيرة، أم تفضل شراء الخضار من المتجر؟',
      },
      {
        tagDe: 'Zustimmen',
        de: 'Ja, eigene Tomaten und Kräuter vom Balkon oder Garten schmecken einfach unvergleichlich!',
        ar: 'نعم، الطماطم والأعشاب المزروعة في الشرفة أو الحديقة لها طعم لا يُقارن!',
      },
      {
        tagDe: 'Widersprechen',
        de: 'Für mich wäre das leider zu viel Arbeit nach einem langen Arbeitstag.',
        ar: 'بالنسبة لي سيكون ذلك عملاً شاقاً إضافياً بعد يوم عمل طويل للأسف.',
      },
    ],
  },

  // 32. Urlaub mit Freunden (PDF S. 21)
  {
    id: 'b1-s2-32-urlaub-mit-freunden',
    topicNumber: 32,
    code: 'B1-S2-32',
    title: 'Urlaub mit Freunden',
    categoryId: 'urlaub-abenteuer',
    pdfPage: 21,
    isFreeForGuests: false,
    personA:
      'Es wäre mir zu langweilig, den Urlaub allein zu verbringen. Deshalb mache ich immer mit meinen Freunden Urlaub. Im Urlaub unternehmen wir sehr viel und organisieren gemeinsame Ausflüge.',
    personB:
      'Mein Mann und ich fahren nie zusammen mit Bekannten in den Urlaub. Wir mögen Ruhe und Erholung, deshalb möchten wir diese Zeit lieber zu zweit genießen. Das wäre in einer Gruppe zu schwierig.',
    proPersonA: [
      {
        de: 'Mit Freunden erlebt man lustige Momente und sammelt unvergessliche gemeinsame Erinnerungen.',
        ar: 'مع الأصدقاء يعيش المرء لحظات مرحة ويجمع ذكريات مشتركة لا تُنسى.',
      },
      {
        de: 'Man kann Kosten für Ferienwohnung oder Mietwagen teilen und gemeinsam Ausflüge planen.',
        ar: 'يمكن تقاسم تكاليف السكن أو السيارة المستأجرة وتخطيط الرحلات معاً.',
      },
      {
        de: 'In einer Gruppe wird es nie langweilig und man lernt oft neue Aktivitäten kennen.',
        ar: 'في المجموعة لا يشعر الإنسان بالملل أبداً ويجرب أنشطة جديدة.',
      },
    ],
    contraPersonB: [
      {
        de: 'In einer größeren Gruppe muss man ständig Kompromisse bei Zeiten, Essen und Budget machen.',
        ar: 'في مجموعة كبيرة لا بد من تقديم تنازلات مستمرة حول الأوقات والطعام والميزانية.',
      },
      {
        de: 'Zu zweit hat man mehr Ruhe, Flexibilität und echte Erholung ohne Diskussionen.',
        ar: 'مع الشريك فقط يحظى الإنسان بهدوء ومرونة وراحة حقيقية دون نقاشات.',
      },
      {
        de: 'Unterschiedliche Erwartungen an den Urlaub können im schlimmsten Fall zu Streit führen.',
        ar: 'اختلاف التوقعات حول العطلة قد يؤدي في أسوأ الأحوال إلى خلافات.',
      },
    ],
    opinionSamples: [
      {
        de: 'Ich mache sehr gern Kurzurlaube mit Freunden, aber einen langen Erholungsurlaub lieber mit der Familie.',
        ar: 'أحب قضاء العطلات القصيرة مع الأصدقاء، لكن العطلة الطويلة للراحة أفضلها مع العائلة.',
      },
      {
        de: 'Aus eigener Erfahrung weiß ich, dass man vorher genau über Budget und Tagespläne sprechen sollte.',
        ar: 'من تجربتي الشخصية أعرف أنه يجب الاتفاق مسبقاً على الميزانية وبرنامج اليوم.',
      },
      {
        de: 'Wenn jeder auch mal ein paar Stunden etwas allein machen darf, klappt der Gruppenurlaub super.',
        ar: 'إذا سُمح لكل شخص بقضاء بضع ساعات بحرية وحده فإن عطلة المجموعة تنجح بامتياز.',
      },
    ],
    partnerQuestions: [
      {
        tagDe: 'Nachfragen',
        de: 'Mit wem fährst du am liebsten in den Urlaub – mit Freunden, der Familie oder allein?',
        ar: 'مع من تفضل السفر في العطلة: مع الأصدقاء أم العائلة أم بمفردك؟',
      },
      {
        tagDe: 'Zustimmen',
        de: 'Das stimmt absolut! Gute Absprachen vor der Reise verhindern fast jeden Streit.',
        ar: 'هذا صحيح تماماً! الاتفاق الجيد قبل السفر يمنع معظم الخلافات.',
      },
      {
        tagDe: 'Widersprechen',
        de: 'Ich fahre sogar manchmal gern ganz allein weg, weil ich dann komplett frei entscheiden kann.',
        ar: 'أنا أسافر أحياناً بمفردي تماماً لأنني أستطيع حينها اتخاذ كل قراراتي بحرية كاملة.',
      },
    ],
  },

  // 33. Der ideale Urlaub (PDF S. 21)
  {
    id: 'b1-s2-33-der-ideale-urlaub',
    topicNumber: 33,
    code: 'B1-S2-33',
    title: 'Der ideale Urlaub',
    categoryId: 'urlaub-abenteuer',
    pdfPage: 21,
    isFreeForGuests: false,
    personA:
      'Ich möchte mich im Urlaub entspannen: stundenlang am Strand liegen, ein gutes Buch lesen, schön essen gehen oder einfach gar nichts tun. Meine Arbeit ist anstrengend genug. Deshalb brauche ich im Urlaub viel Erholung.',
    personB:
      'Ich möchte im Urlaub viel Sport treiben, Ausflüge unternehmen und Neues entdecken. Für mich ist ein Abenteuerurlaub der ideale Urlaub. Langweilen kann ich mich, wenn ich wieder zu Hause bin.',
    proPersonA: [
      {
        de: 'Nach anstrengenden Arbeitsmonaten helfen Ruhe und Ausschlafen, neue Kraft zu tanken.',
        ar: 'بعد أشهر عمل شاقة يساعد الهدوء والنوم الكافي على استعادة الطاقة.',
      },
      {
        de: 'Am Strand zu lesen und ohne Zeitdruck zu essen baut Stress besonders wirksam ab.',
        ar: 'القراءة على الشاطئ وتناول الطعام دون استعجال يخففان التوتر بفعالية كبيرة.',
      },
      {
        de: 'Ein entspannter Urlaub erfordert keine komplizierte Organisation.',
        ar: 'العطلة المريحة لا تتطلب تنظيماً معقداً أو جدولاً مزدحماً.',
      },
    ],
    contraPersonB: [
      {
        de: 'Ein Aktivurlaub bietet spannende Eindrücke, Kultur, Natur und körperliche Bewegung.',
        ar: 'العطلة النشطة تقدم تجارب مثيرة وثقافة وطبيعة وحركة بدنية.',
      },
      {
        de: 'Wer Ausflüge macht, lernt das Urlaubsland und seine Menschen wirklich kennen.',
        ar: 'من يقوم بالرحلات يتعرف حقاً على البلد الذي يزوره وعلى سكانه.',
      },
      {
        de: 'Abenteuer und neue Erlebnisse bleiben viel länger im Gedächtnis als nur Liegen am Strand.',
        ar: 'المغامرات والتجارب الجديدة تبقى في الذاكرة لفترة أطول بكثير من الاستلقاء فقط.',
      },
    ],
    opinionSamples: [
      {
        de: 'Für mich ist eine Mischung aus beidem ideal: vormittags Ausflüge und nachmittags entspannen am Meer.',
        ar: 'بالنسبة لي المزيج بين الاثنين هو المثالي: رحلات في الصباح واسترخاء على البحر بعد الظهر.',
      },
      {
        de: 'Letzten Sommer war ich erst zwei Tage wandern und habe danach vier Tage am Strand gelesen.',
        ar: 'الصيف الماضي مارست المشي في الطبيعة ليومين ثم قرأت أربعة أيام على الشاطئ.',
      },
      {
        de: 'So kommt man sowohl erholt als auch voller neuer Eindrücke nach Hause zurück.',
        ar: 'بهذه الطريقة يعود الإنسان مرتاحاً ومفعماً بذكريات وتجارب جديدة في آن واحد.',
      },
    ],
    partnerQuestions: [
      {
        tagDe: 'Nachfragen',
        de: 'Wie sieht dein persönlicher Traumurlaub aus – lieber Strand oder Berge und Abenteuer?',
        ar: 'كيف تبدو عطلة أحلامك الشخصية: الشاطئ أم الجبال والمغامرة؟',
      },
      {
        tagDe: 'Zustimmen',
        de: 'Genau meine Meinung! Eine gute Mischung aus Aktivität und Pause macht den Urlaub perfekt.',
        ar: 'هذا رأيي تماماً! التوازن بين النشاط والراحة يجعل العطلة مثالية.',
      },
      {
        tagDe: 'Widersprechen',
        de: 'Ich kann nicht still am Strand liegen; nach zwei Stunden brauche ich schon das nächste Ziel.',
        ar: 'لا أستطيع الجلوس ساكناً على الشاطئ؛ بعد ساعتين أحتاج فوراً إلى وجهة جديدة.',
      },
    ],
  },

  // 34. Abenteuer (PDF S. 22)
  {
    id: 'b1-s2-34-abenteuer',
    topicNumber: 34,
    code: 'B1-S2-34',
    title: 'Abenteuer',
    categoryId: 'urlaub-abenteuer',
    pdfPage: 22,
    isFreeForGuests: false,
    personA:
      'Ich hatte schon einige echte Grenzerfahrungen. Zum Beispiel haben wir in Namibia viele Tiere aus nächster Nähe beobachtet. Das war unvergesslich. Beim Freeclimbing, also beim Klettern ohne Hilfsmittel, und beim Tauchen mit Haien hatte ich außerdem einen echten Adrenalinkick.',
    personB:
      'Das Besondere finde ich meistens im Sommerurlaub an schönen Orten. Das kann am Meer, auf einem Berg oder in einem Tal sein. Dort verweile ich viele Stunden und genieße die Aussicht.',
    proPersonA: [
      {
        de: 'Außergewöhnliche Abenteuer stärken den Mut und zeigen, was man schaffen kann.',
        ar: 'المغامرات الاستثنائية تقوي الشجاعة وتُظهر للإنسان ما يستطيع تحقيقه.',
      },
      {
        de: 'Safaris oder besondere Naturerlebnisse bleiben als einmalige Erinnerungen fürs Leben.',
        ar: 'رحلات السفاري وتجارب الطبيعة الفريدة تبقى ذكريات لا تتكرر مدى الحياة.',
      },
      {
        de: 'Für manche Menschen ist der Adrenalinkick ein toller Ausgleich zum ruhigen Büroalltag.',
        ar: 'لبعض الناس يُعد الأدرينالين تعويضاً رائعاً عن روتين العمل المكتبي الهادئ.',
      },
    ],
    contraPersonB: [
      {
        de: 'Extremsportarten wie Klettern ohne Sicherung sind lebensgefährlich und riskant.',
        ar: 'الرياضات الخطرة مثل التسلق دون وسائل أمان شديدة الخطورة على الحياة.',
      },
      {
        de: 'Man braucht kein großes Risiko, um Schönheit und echte Glücksmomente in der Natur zu erleben.',
        ar: 'لا يحتاج المرء إلى مخاطرة كبيرة ليعيش الجمال ولحظات السعادة الحقيقية في الطبيعة.',
      },
      {
        de: 'Ruhige Naturerlebnisse am Meer oder in den Bergen sind sicher, günstig und nachhaltig.',
        ar: 'الاستمتاع الهادئ بالطبيعة على البحر أو في الجبال آمن واقتصادي ومستدام.',
      },
    ],
    opinionSamples: [
      {
        de: 'Eine Safari in Afrika fände ich faszinierend, aber Klettern ohne Sicherung wäre mir viel zu gefährlich.',
        ar: 'رحلة سفاري في إفريقيا تبدو لي مذهلة، لكن التسلق بدون أمان خطير جداً بالنسبة لي.',
      },
      {
        de: 'Ich genieße genau wie Person B lieber eine schöne Wanderung mit toller Aussicht in den Bergen.',
        ar: 'أفضل مثل الشخص B نزهة جميلة مع إطلالة رائعة في الجبال.',
      },
      {
        de: 'Abenteuer bedeutet für mich nicht Lebensgefahr, sondern neue Kulturen und Orte zu entdecken.',
        ar: 'المغامرة لا تعني عندي تعريض الحياة للخطر، بل اكتشاف ثقافات وأماكن جديدة.',
      },
    ],
    partnerQuestions: [
      {
        tagDe: 'Nachfragen',
        de: 'Was war das größte Abenteuer, das du bisher in deinem Leben erlebt hast?',
        ar: 'ما هي أكبر مغامرة عشتها حتى الآن في حياتك؟',
      },
      {
        tagDe: 'Zustimmen',
        de: 'Das sehe ich genauso! Sicherheit geht vor, auch wenn man etwas Spannendes ausprobiert.',
        ar: 'أرى الأمر بالمثل تماماً! السلامة أولاً حتى عند تجربة شيء مثير.',
      },
      {
        tagDe: 'Widersprechen',
        de: 'Mit professionellen Trainern würde ich Fallschirmspringen oder Tauchen schon einmal wagen.',
        ar: 'مع مدربين محترفين قد أجرؤ على تجربة القفز بالمظلة أو الغوص مرة واحدة.',
      },
    ],
  },
];
