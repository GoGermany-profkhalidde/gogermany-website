import type { TelcB2MuendlichT23Topic } from '../types/telcB2MuendlichT23';
import { TELC_B2_MUENDLICH_T2_INSTRUCTION_DE } from '../utils/telcB2MuendlichT23Logic';

export const TELC_B2_MUENDLICH_T23_PART1: TelcB2MuendlichT23Topic[] = [
  {
    id: 'b2-muendlich-t23-01',
    number: 1,
    numberLabel: '01',
    title: 'Wie entwickelt sich das Rauchen in Deutschland?',
    titleAr: 'كيف يتطور التدخين في ألمانيا؟',
    categoryDe: 'Gesundheit',
    categoryAr: 'الصحة',
    isFreeForGuests: true,
    teil2: {
      instructionDe: TELC_B2_MUENDLICH_T2_INSTRUCTION_DE,
      articleParagraphs: [
        'Das Rauchen galt lange Zeit als etwas, das erwachsene Filmstars tun, während es Kindern nicht erlaubt ist. Es ist kein Wunder, dass Rauchen eine geradezu magische Anziehung auf Jugendliche ausübt! Nach dem Motto „Seht her, jetzt bin ich auch erwachsen und kann tun, was ich will“, wirken Raucher in der Werbung schick, cool und lässig. Doch in der Realität sind Raucher oft eher schwach, nervös und kränklich. Der ganze Zauber entpuppt sich als Illusion. Bist du auch darauf reingefallen?',
        'Wie entwickelt sich das Rauchen in Deutschland? Obwohl die Gesamtzahl der Raucher insgesamt abnimmt (ca. 21 Millionen), steigt die Zahl der gerauchten Zigaretten weiterhin an. Jugendliche fangen immer früher mit dem Rauchen an. Die Zahl der rauchenden Mädchen und Frauen steigt ebenfalls. Was ist schuld daran, dass sie die erste Zigarette ausprobieren?',
        'Oft üben rauchende Freunde Druck aus, sei es als Mutprobe oder um das geringe Ansehen innerhalb einer Gruppe auszugleichen oder zu erhöhen. Wenn Eltern oder Geschwister rauchen, erscheint es oft als selbstverständlich und wird nachgeahmt. Man wird rauchenden Prominenten aus den Medien nacheifern, da sie einem als Vorbild dienen. Werbung verführt geschickt dazu, das Rauchen als cool und erwachsen darzustellen. Besonders in Filmen erscheinen rauchende Hauptfiguren cool, und man ahmt es nach.',
        'Man zeigt damit, dass man erwachsen ist und tun kann, was die Eltern verbieten. Rauchen wird manchmal als Protest getan, um persönliche Unsicherheiten zu überspielen. Man ist auch einfach neugierig, wie es schmeckt.',
      ],
    },
    teil3: {
      titleDe: 'Stadtprogramm für Studierende erstellen',
      titleAr: 'إعداد برنامج زيارة مدينة لمجموعة من الطلاب والطالبات',
      promptDe:
        'Mein Chef hat mir mitgeteilt, dass ich mich nächste Woche um eine Gruppe von Studenten und Studentinnen kümmern muss. Sie möchten unsere Stadt besichtigen. Kannst du mir helfen, damit wir gemeinsam ein gutes Programm erstellen können?',
    },
    help: {
      proArguments: [
        {
          de: 'Strenge Werbeverbote und höhere Tabaksteuern schützen besonders Jugendliche wirksam vor dem Einstieg.',
          ar: 'حظر الإعلانات الصارم وزيادة ضرائب التبغ تحمي الشباب بشكل فعّال من بدء التدخين.',
        },
        {
          de: 'Aufklärungsprojekte an Schulen und ehrliche Gespräche in der Familie stärken das Selbstbewusstsein gegen Gruppenzwang.',
          ar: 'مشاريع التوعية في المدارس والحوار الصادق داخل الأسرة تعزز الثقة بالنفس ضد ضغط الأقران.',
        },
        {
          de: 'Rauchfreie Zonen in Restaurants, Schulen und Bahnhöfen machen das Nichtrauchen zur gesellschaftlichen Norm.',
          ar: 'المناطق الخالية من التدخين في المطاعم والمدارس والمحطات تجعل عدم التدخين هو القاعدة المجتمعية.',
        },
      ],
      contraArguments: [
        {
          de: 'Reine Verbote erzeugen bei manchen Jugendlichen erst recht Trotz und Protestverhalten.',
          ar: 'الحظر وحده قد يولّد لدى بعض الشباب رد فعل عكسياً وميلاً للتحدي والاحتجاج.',
        },
        {
          de: 'In sozialen Medien und Filmen bleibt das Rauchen trotz klassischer Werbeverbote oft sichtbar.',
          ar: 'في وسائل التواصل الاجتماعي والأفلام يظل التدخين ظاهراً رغم حظر الإعلانات التقليدية.',
        },
        {
          de: 'Erwachsene sollten grundsätzlich selbst über ihren Konsum entscheiden dürfen, solange sie niemanden gefährden.',
          ar: 'ينبغي للبالغين أن يقرروا بأنفسهم ما يستهلكونه طالما لا يضرون الآخرين.',
        },
      ],
      opinionPhrases: [
        {
          de: 'Meiner Ansicht nach zeigt der Artikel sehr deutlich, dass Gruppenzwang und Vorbilder die Hauptursachen sind.',
          ar: 'من وجهة نظري، يوضح المقال بجلاء أن ضغط الأقران والقدوات هما السببان الرئيسيان.',
        },
        {
          de: 'Ich bin davon überzeugt, dass Prävention in der Schule wirksamer ist als bloße Verbote, weil Jugendliche Hintergründe verstehen müssen.',
          ar: 'أنا مقتنع بأن الوقاية في المدرسة أكثر فاعلية من مجرد المنع، لأن الشباب بحاجة إلى فهم الأسباب.',
        },
        {
          de: 'Aus eigener Erfahrung weiß ich, wie stark das Verhalten von Eltern und Freunden junge Menschen prägt.',
          ar: 'من تجربتي الخاصة أعلم مدى قوة تأثير سلوك الوالدين والأصدقاء على الشباب.',
        },
      ],
      solutionIdeas: [
        {
          de: 'Wir könnten vormittags eine geführte Altstadt-Tour organisieren und danach ein gemeinsames Mittagessen in einem typischen Lokal planen.',
          ar: 'يمكننا تنظيم جولة إرشادية في المدينة القديمة صباحاً، ثم التخطيط لغداء مشترك في مطعم تقليدي.',
        },
        {
          de: 'Für den Nachmittag schlage ich einen Museums- oder Campusbesuch sowie freie Zeit für eigene Erkundungen vor.',
          ar: 'لفترة بعد الظهر أقترح زيارة متحف أو الحرم الجامعي مع وقت حر للاستكشاف الشخصي.',
        },
        {
          de: 'Am besten teilen wir die Aufgaben auf: Ich reserviere die Tickets und das Restaurant, und du stellst den Zeitplan zusammen.',
          ar: 'من الأفضل أن نوزع المهام: سأحجز التذاكر والمطعم، وأنت تعدّ الجدول الزمني.',
        },
      ],
    },
  },
  {
    id: 'b2-muendlich-t23-02',
    number: 2,
    numberLabel: '02',
    title: 'Hochzeit nur zu zweit!',
    titleAr: 'زفاف لشخصين فقط!',
    categoryDe: 'Gesellschaft',
    categoryAr: 'المجتمع',
    isFreeForGuests: false,
    teil2: {
      instructionDe: TELC_B2_MUENDLICH_T2_INSTRUCTION_DE,
      articleParagraphs: [
        'Für Christiane und Olaf Witte ist der Traum vom glücklichsten Tag im Leben endlich Wirklichkeit geworden. Vor drei Tagen gaben sich die 29-jährige Bankkauffrau und der 30-jährige Berufsschullehrer aus dem hessischen Marburg das Ja-Wort. „Verheiratet zu sein, ist ein unbeschreiblich schönes Gefühl. Wir sind sehr glücklich“, erzählt Christiane Witte. Auch Olaf Witte schwelgt in Erinnerungen: „Die Hochzeitszeremonie war fantastisch. Es war genauso, wie wir es uns vorgestellt und gewünscht haben.“',
        'Es war eine Hochzeit ohne Gäste, nur ein Standesbeamter und ein Fotograf begleiteten das Brautpaar an diesem besonderen Tag. Geheiratet wurde weit weg von zu Hause, im 400 Kilometer entfernten Sankt Peter-Ording an der Nordseeküste. Familie und Freunde waren nicht eingeladen. „Unsere Eltern denken, wir würden in Norddeutschland Urlaub machen. Wir hoffen, dass sie nicht allzu sehr enttäuscht sind und unsere Entscheidung akzeptieren“, gesteht Olaf Witte.',
        'Was die Hochzeitsfeierlichkeiten und die Flitterwochen gekostet haben? Etwa 1.800 Euro haben die beiden für alles eingeplant. Mit ihrem Wunsch, bescheiden zu heiraten, sind Christiane und Olaf Witte nicht allein. Während für die Deutschen in vielen Bereichen das Beste gerade gut genug ist, zeigen sie sich beim Thema Hochzeit von ihrer sparsamen Seite. Viele Paare wünschen sich statt Feierlichkeiten im großen Stil eine Eheschließung im kleinen Kreis ohne großen finanziellen Aufwand. 38 Prozent würden höchstens 5.000 Euro für den schönsten Tag ihres Lebens ausgeben. Neun Prozent der Deutschen ist die eigene Hochzeit sogar nur bis zu 1.000 Euro wert. Das sind Ergebnisse einer aktuellen Umfrage der CreditPlus Bank AG.',
        'Indessen genießt Familie Witte vor Ort ihre Hochzeitsreise. Geplant sind Tagesausflüge in die nähere Umgebung, romantische Spaziergänge am Strand und Wattwanderungen. Zwei Wochen pures Glück und Entspannung – aber ob sich Familie und Freunde wirklich mit den beiden freuen können, wenn sie von ihrer Hochzeitsreise zurückkommen?',
      ],
    },
    teil3: {
      titleDe: 'Kursreise in ein deutschsprachiges Land planen',
      titleAr: 'التخطيط لرحلة الدورة إلى بلد ناطق بالألمانية',
      promptDe:
        'Viele Teilnehmerinnen und Teilnehmer aus Ihrem Kurs möchten eine Reise in eines der deutschsprachigen Länder unternehmen. Sie sollen gemeinsam bei der Planung helfen. Überlegt gemeinsam, was ihr tun könnt.',
    },
    help: {
      proArguments: [
        {
          de: 'Eine Hochzeit nur zu zweit spart enorm viel Geld, das das Paar in die gemeinsame Zukunft oder eine Reise investieren kann.',
          ar: 'الزفاف لشخصين فقط يوفر الكثير من المال يمكن للزوجين استثماره في مستقبلهما أو في رحلة.',
        },
        {
          de: 'Das Brautpaar steht ohne Organisationsstress und Erwartungsdruck ganz entspannt im Mittelpunkt.',
          ar: 'يكون العروسان في قلب الحدث بهدوء ودون توتر التنظيم أو ضغط التوقعات.',
        },
        {
          de: 'Die Zeremonie wird intimer, persönlicher und authentischer als ein riesiges Fest mit entfernten Bekannten.',
          ar: 'تكون المراسم أكثر حميمية وخصوصية وصدقاً من حفل ضخم مع معارف بعيدين.',
        },
      ],
      contraArguments: [
        {
          de: 'Eltern, Geschwister und enge Freunde können tief verletzt und enttäuscht sein, wenn sie ausgeschlossen werden.',
          ar: 'قد يشعر الوالدان والإخوة والأصدقاء المقربون بجرح عميق وخيبة أمل عند استبعادهم.',
        },
        {
          de: 'In vielen Kulturen ist eine Hochzeit ein wichtiges Familienfest, das zwei Familien miteinander verbindet.',
          ar: 'في ثقافات كثيرة يُعد الزفاف مناسبة عائلية مهمة تجمع بين عائلتين.',
        },
        {
          de: 'Das Heimlichtun gegenüber den eigenen Eltern kann das Vertrauen in der Familie langfristig belasten.',
          ar: 'إخفاء الأمر عن الوالدين قد يضر بالثقة داخل العائلة على المدى الطويل.',
        },
      ],
      opinionPhrases: [
        {
          de: 'Einerseits verstehe ich den Wunsch, Kosten und Stress zu vermeiden, andererseits fände ich es meinen Eltern gegenüber nicht fair.',
          ar: 'من جهة أتفهم الرغبة في تجنب التكاليف والتوتر، ومن جهة أخرى أرى أن ذلك غير منصف تجاه الوالدين.',
        },
        {
          de: 'Ein guter Kompromiss wäre aus meiner Sicht eine kleine standesamtliche Trauung und ein schlichtes Essen mit der engsten Familie.',
          ar: 'الحل الوسط الجيد في رأيي هو عقد قران بسيط مع عشاء متواضع لأقرب أفراد العائلة.',
        },
        {
          de: 'Bei uns im Heimatland spielt die Großfamilie bei Hochzeiten eine zentrale Rolle, weshalb diese Entscheidung dort sehr ungewöhnlich wäre.',
          ar: 'في بلدي تلعب العائلة الكبيرة دوراً محورياً في الأعراس، لذلك سيكون هذا القرار غير مألوف تماماً هناك.',
        },
      ],
      solutionIdeas: [
        {
          de: 'Zuerst sollten wir im Kurs eine kleine Umfrage machen, welches Reiseziel (z. B. Berlin, Wien oder München) und welches Budget gewünscht sind.',
          ar: 'أولاً ينبغي إجراء استطلاع صغير في الصف لمعرفة الوجهة المطلوبة (مثل برلين أو فيينا أو ميونخ) والميزانية.',
        },
        {
          de: 'Wir könnten günstige Gruppentickets bei der Bahn und eine Jugendherberge vergleichen, um die Kosten niedrig zu halten.',
          ar: 'يمكننا مقارنة تذاكر المجموعات المخفضة للقطار مع نُزل للشباب لإبقاء التكاليف منخفضة.',
        },
        {
          de: 'Außerdem planen wir ein ausgewogenes Kultur- und Freizeitprogramm, damit alle unterwegs viel Deutsch sprechen können.',
          ar: 'كما نخطط لبرنامج ثقافي وترفيهي متوازن ليتمكن الجميع من ممارسة اللغة الألمانية خلال الرحلة.',
        },
      ],
    },
  },
  {
    id: 'b2-muendlich-t23-03',
    number: 3,
    numberLabel: '03',
    title: 'Eine Woche ohne Internet!',
    titleAr: 'أسبوع كامل بدون إنترنت!',
    categoryDe: 'Bildung & Medien',
    categoryAr: 'التعليم والإعلام',
    isFreeForGuests: false,
    teil2: {
      instructionDe: TELC_B2_MUENDLICH_T2_INSTRUCTION_DE,
      articleParagraphs: [
        'Sind Seepferdchen Fische oder Säugetiere? Schnell hat das Kind genug von meinem inkompetenten Gerede und schlägt vor: „Schau doch im Computer nach.“ Aber das kann ich nicht, denn das Experiment heißt: eine Woche ohne Netz. Ab sofort gibt es auch keinen Zugang mehr zu Sehnsuchtsdingen wie einer neuen Schultasche oder der kommenden Sommermode. Diese sind nämlich ebenfalls im Rechner gespeichert, um wenige Tage später geliefert zu werden. In den Augen des Kindes ist der Computer deshalb eine Art moderner Weihnachtsmann.',
        'Am Ende der Woche hatte ich Rückenschmerzen, weil ich dank eines Online-Lieferservices verlernt habe, wie man Getränkekisten korrekt aus den Knien stemmt. Und es gab einen unerfreulichen Aufenthalt am Bahnhof, wo ich versuchte, zwei Fahrkarten zu kaufen. Im Internet dauert das etwa drei Minuten. Am Schalter brauchte ich ein Vielfaches dieser Zeit. Möglicherweise hat mir das angewöhnt, auch in schwierigen Situationen höflich zu sein? Die Bahnangestellten signalisierten irgendwie so etwas.',
        'Am Samstag waren wir auf einer Party von Freunden eingeladen. Wir fanden die Adresse, obwohl wir den alten Stadtplan benutzten. Doch die Bar war im Dunkeln, ein Fenster war mit Brettern vernagelt. Als wir sie auf dem Handy anriefen, klingelte es ins Leere, wahrscheinlich hörte niemand wegen der lauten Musik. Und natürlich hatten sie uns Bescheid gegeben. Am nächsten Morgen las ich in einer E-Mail: „Im Pudel hat es gebrannt. Wir feiern deshalb im ...“ Am Ende der Woche notierte ich: Das Internet ist so etwas wie ein allwissender Weihnachtsmann, der allen Menschen gewogen ist und sie zusammenbringt. Der hätte ebenfalls gewusst, dass Seepferdchen Fische sind.',
      ],
    },
    teil3: {
      titleDe: 'Präsentation über das Fremdsprachenlernen',
      titleAr: 'إعداد عرض تقديمي لطلاب مدرسة حول أهمية تعلم اللغات الأجنبية',
      promptDe:
        'Ihr seid von einer Schule eingeladen worden, um aus eurer Sicht und euren Erfahrungen über die Notwendigkeit des Fremdsprachenlernens zu berichten. Sammelt Argumente und macht eurem Partner bzw. eurer Partnerin Vorschläge. Erstellt zusammen eine Liste mit Stichpunkten für eine 15-minütige Präsentation vor den Schülern.',
    },
    help: {
      proArguments: [
        {
          de: 'Eine digitale Auszeit reduziert ständige Erreichbarkeit, Stress und gedankenloses Scrollen.',
          ar: 'الابتعاد المؤقت عن الإنترنت يقلل التوتر والانشغال المستمر والتصفح العشوائي.',
        },
        {
          de: 'Ohne Netz pflegt man wieder bewusster direkte Gespräche, liest Bücher und bewegt sich mehr im Alltag.',
          ar: 'بدون إنترنت نهتم أكثر بالحوار المباشر ونقرأ الكتب ونتحرك أكثر في الحياة اليومية.',
        },
        {
          de: 'Ein solches Experiment macht sichtbar, wie abhängig wir im Alltag bereits von digitalen Diensten sind.',
          ar: 'تُظهر مثل هذه التجربة مدى اعتمادنا الكبير على الخدمات الرقمية في تفاصيل يومنا.',
        },
      ],
      contraArguments: [
        {
          de: 'Im Berufs- und Alltagsleben verpasst man ohne E-Mail und Messenger wichtige kurzfristige Änderungen.',
          ar: 'في العمل والحياة اليومية قد تفوتنا تغييرات عاجلة ومهمة بدون بريد إلكتروني أو رسائل فورية.',
        },
        {
          de: 'Erledigungen wie Ticketkauf, Banking oder Recherchen kosten offline deutlich mehr Zeit und Aufwand.',
          ar: 'المهام اليومية كشراء التذاكر والمعاملات البنكية والبحث تستغرق وقتاً وجهداً أكبر بكثير بدون إنترنت.',
        },
        {
          de: 'Ein radikaler Verzicht ist oft unrealistisch; sinnvoller sind feste Offline-Zeiten am Abend oder Wochenende.',
          ar: 'الامتناع التام غير واقعي غالباً؛ والأجدى تحديد ساعات ثابتة للانفصال الرقمي مساءً أو في عطلة نهاية الأسبوع.',
        },
      ],
      opinionPhrases: [
        {
          de: 'Ich finde das Experiment sehr unterhaltsam, weil es humorvoll zeigt, wie selbstverständlich das Internet geworden ist.',
          ar: 'أجد التجربة ممتعة جداً لأنها تُظهر بأسلوب طريف كيف أصبح الإنترنت أمراً بديهياً.',
        },
        {
          de: 'Ganz ohne Internet könnte ich wegen meines Studiums und meiner Familie im Ausland kaum auskommen.',
          ar: 'بالكاد أستطيع الاستغناء تماماً عن الإنترنت بسبب دراستي وتواصلي مع عائلتي في الخارج.',
        },
        {
          de: 'Statt einer kompletten Woche ohne Netz befürworte ich bewusste Medienpausen von einigen Stunden pro Tag.',
          ar: 'بدلاً من أسبوع كامل بدون إنترنت أؤيد فترات راحة رقمية واعية لبضع ساعات يومياً.',
        },
      ],
      solutionIdeas: [
        {
          de: 'Wir beginnen die 15-minütige Präsentation mit einer kurzen interaktiven Frage an die Schüler, welche Sprachen sie sprechen.',
          ar: 'نبدأ العرض الذي يستغرق 15 دقيقة بسؤال تفاعلي قصير للطلاب حول اللغات التي يتحدثونها.',
        },
        {
          de: 'Im Hauptteil nennen wir drei klare Vorteile: bessere Berufschancen, selbstständiges Reisen und interkulturelles Verständnis.',
          ar: 'في القسم الرئيسي نذكر ثلاث فوائد واضحة: فرص عمل أفضل، سفر مستقل، وفهم ثقافي متبادل.',
        },
        {
          de: 'Zum Schluss teilen wir unsere persönlichen Lern-Tipps (Apps, Filme, Tandems) und lassen 3 Minuten für Fragen offen.',
          ar: 'في الختام نشارك نصائحنا العملية للتعلم (تطبيقات، أفلام، شركاء لغة) ونخصص 3 دقائق للأسئلة.',
        },
      ],
    },
  },
  {
    id: 'b2-muendlich-t23-04',
    number: 4,
    numberLabel: '04',
    title: 'Soll digitales Unterrichtsmaterial in den Schulen eingesetzt werden?',
    titleAr: 'هل ينبغي استخدام المواد التعليمية الرقمية في المدارس؟',
    categoryDe: 'Bildung & Medien',
    categoryAr: 'التعليم والإعلام',
    isFreeForGuests: false,
    teil2: {
      instructionDe: TELC_B2_MUENDLICH_T2_INSTRUCTION_DE,
      articleParagraphs: [
        'Ist der Einsatz von digitalem Unterrichtsmaterial in Schulen sinnvoll? In Amerika ist dies teilweise bereits Realität, in Deutschland wird es an einigen Schulen erprobt: Wird der flächendeckende Einsatz von elektronischem Unterrichtsmaterial bald Wirklichkeit? Dies scheint noch in weiter Ferne zu liegen, auch wenn Buchmessen zunehmend im Zeichen der Digitalisierung stehen.',
        'Befürworter argumentieren, dass traditionelle Schulbücher bereits auf zusätzliches Material aus dem Internet verweisen. Es sei folglich nur konsequent, Lerninhalte über elektronische Bücher zu vermitteln. Dies sei auch notwendig, damit die Schule den Anschluss an aktuelle Entwicklungen nicht verliert. Dagegen wenden sich die Befürworter gedruckter Schulbücher. Sie argumentieren, dass die Schule kein Experimentierfeld für neue Technologien sein sollte und die Methoden sowie Auswirkungen eines breiten Einsatzes von E-Books unzureichend erforscht sind. Darüber hinaus sei die Finanzierung eines solchen Vorhabens unsicher.',
        'Sogar die Befürworter stimmen zu, dass der Einsatz von E-Books im Unterricht beachtliche Investitionen erfordert. Aber sie sind der Meinung, dass diese Investitionen aufgrund der vielen Vorteile sinnvoll wären. Als Verteidigung für E-Books wird angeführt, dass sie schnell und unkompliziert aktualisiert werden können, während Schulbücher schnell veralten. Zahlreiche Funktionen unterstützen Schüler beim Lernen: Verlinkungen bieten zusätzliche Informationen; die Vorlesefunktion schult das Hörverständnis und Notizfunktionen ergänzen und festigen das Gelernte. Da Schüler heute bereits selbstverständlich mit mobilen Endgeräten umgehen, fördert der Einsatz digitaler Medien im Unterricht die Medienkompetenz, die kritische Fähigkeit und die Selbstorganisation der Schüler, so das Fazit der Befürworter.',
      ],
    },
    teil3: {
      titleDe: 'Flohmarkt im Stadtviertel organisieren',
      titleAr: 'تنظيم سوق للمستعمل مع الجيران في الحي',
      promptDe:
        'Zum Frühlingsbeginn möchten Sie in Ihrem Stadtviertel einen Flohmarkt organisieren. Sie wollen Ihre Nachbarn zum gemeinsamen Organisieren einladen und den Ablauf überlegen. Wie können Sie möglichst viele Leute dazu bewegen, mitzumachen? Machen Sie Ihrem Partner oder Ihrer Partnerin Vorschläge. Legen Sie gemeinsam ein passendes Datum und geeignete Örtlichkeiten fest und besprechen Sie die organisatorischen Details, um die Nachbarn zum Mitmachen zu bewegen.',
    },
    help: {
      proArguments: [
        {
          de: 'Digitale Materialien bleiben stets aktuell, sparen Papier und entlasten schwere Schulranzen.',
          ar: 'تبقى المواد الرقمية محدثة باستمرار وتوفر الورق وتخفف وزن الحقائب المدرسية.',
        },
        {
          de: 'Interaktive Funktionen wie Vorlese-Audio, Videos und Links erleichtern das Lernen für verschiedene Lerntypen.',
          ar: 'المزايا التفاعلية مثل القراءة الصوتية والفيديو والروابط تسهل التعلم لمختلف أنماط الطلاب.',
        },
        {
          de: 'Der gezielte Einsatz fördert Medienkompetenz und bereitet Schüler auf Studium und Beruf vor.',
          ar: 'يعزز الاستخدام الموجّه المهارات الرقمية ويؤهل الطلاب للدراسة الجامعية وسوق العمل.',
        },
      ],
      contraArguments: [
        {
          de: 'Die Anschaffung, Wartung und Finanzierung von Tablets und Lizenzen überfordert viele Schulen und Familien.',
          ar: 'شراء الأجهزة وصيانتها وتمويل التراخيص يثقل كاهل العديد من المدارس والأسر.',
        },
        {
          de: 'Lange Bildschirmzeiten können Augen belasten, ablenken und die Handschrift vernachlässigen.',
          ar: 'الجلوس الطويل أمام الشاشات قد يرهق العينين ويشتت التركيز ويضعف مهارة الكتابة اليدوية.',
        },
        {
          de: 'Ohne pädagogische Schulung der Lehrkräfte bringt moderne Technik allein keinen besseren Unterricht.',
          ar: 'بدون تدريب تربوي للمعلمين لا تحقق التقنية الحديثة وحدها جودة تعليمية أفضل.',
        },
      ],
      opinionPhrases: [
        {
          de: 'Ich spreche mich für eine sinnvolle Mischung aus gedruckten Büchern und digitalen Lernangeboten aus.',
          ar: 'أنا أؤيد مزيجاً مدروساً بين الكتب المطبوعة والمواد التعليمية الرقمية.',
        },
        {
          de: 'Entscheidend ist meiner Meinung nach, dass digitale Geräte das Lernen unterstützen und nicht vom Stoff ablenken.',
          ar: 'العامل الحاسم في رأيي هو أن تدعم الأجهزة الرقمية التعلم وألا تشتت الانتباه عن المادة.',
        },
        {
          de: 'Wichtig ist auch Chancengleichheit: Jedes Kind sollte unabhängig vom Einkommen der Eltern Zugang zu den Geräten haben.',
          ar: 'المهم أيضاً تكافؤ الفرص: يجب أن يحصل كل طفل على الأجهزة بغض النظر عن دخل الأسرة.',
        },
      ],
      solutionIdeas: [
        {
          de: 'Als Termin schlage ich einen Samstag im April von 10 bis 16 Uhr im Innenhof oder im kleinen Park unseres Viertels vor.',
          ar: 'كموعد أقترح يوم سبت في أبريل من الساعة 10 إلى 16 في الفناء الداخلي أو الحديقة الصغيرة بالحي.',
        },
        {
          de: 'Wir können farbige Flyer in Briefkästen werfen, Aushänge beim Bäcker anbringen und eine Nachbarschafts-Gruppe erstellen.',
          ar: 'يمكننا توزيع منشورات ملونة في صناديق البريد وتعليق إعلانات لدى المخبز وإنشاء مجموعة للجيران.',
        },
        {
          de: 'Mit Kaffee, selbstgebackenem Kuchen und einer Kinderecke motivieren wir noch mehr Nachbarn zum Mitmachen.',
          ar: 'بإضافة القهوة والكعك المنزلي وركن للأطفال نشجع عدداً أكبر من الجيران على المشاركة.',
        },
      ],
    },
  },
  {
    id: 'b2-muendlich-t23-05',
    number: 5,
    numberLabel: '05',
    title: 'Alternative Lebensform im Alter',
    titleAr: 'أسلوب حياة بديل في مرحلة الشيخوخة',
    categoryDe: 'Gesellschaft',
    categoryAr: 'المجتمع',
    isFreeForGuests: false,
    teil2: {
      instructionDe: TELC_B2_MUENDLICH_T2_INSTRUCTION_DE,
      articleParagraphs: [
        'Das Leben in einer Wohngemeinschaft, einer WG: Man liebt es oder man hasst es, und nicht jeder ist dafür gemacht. Dennoch sammeln viele Menschen im Laufe ihres Lebens Erfahrungen mit Wohngemeinschaften. Während unter Studenten noch Berge ungespülten Geschirrs zum Zank führen, sind die Konflikte bei älteren Menschen ganz andere.',
        'Ältere Menschen blicken auf ein wesentlich längeres Leben zurück, was andere Aspekte des Lebens in Pflege-WGs erstrebenswert erscheinen lässt. Sie streben nach einem selbstbestimmten und möglichst unabhängigen Leben in Gemeinschaft, um der gefürchteten Einsamkeit im Alter entgegenzuwirken und dennoch professionelle Unterstützung zu erhalten.',
        'Soziale Verbände hingegen fürchten eine Verschlechterung der aktuellen Pflegesituation und sprechen von einer Lösung, bei der pflegebedürftige Menschen aus Kostengründen in WGs „abgeschoben“ werden sollen. Auch Pflegebedürftige, die in einer Wohngemeinschaft leben, werden weiterhin auf ambulante Pflege oder eine Pflegekraft angewiesen sein. Viele pflegebedürftige Menschen wünschen sich jedoch lediglich Hilfestellungen, um einen durch Selbstständigkeit geprägten Lebensstil so weit wie möglich beizubehalten. Ein verklärter Blick auf vermeintlich selbstbestimmte Leben in Pflege-Wohngemeinschaften mag naiv erscheinen, aber für den einen oder anderen kann es genau das Richtige sein.',
      ],
    },
    teil3: {
      titleDe: 'Buchmesse im Kulturzentrum mitplanen',
      titleAr: 'المشاركة في التخطيط لمعرض كتاب في المركز الثقافي',
      promptDe:
        'An einem Kulturzentrum in Ihrer Stadt soll eine Buchmesse stattfinden. Sie möchten bei der Planung helfen und überlegen, was Sie dazu beitragen können. Denken Sie beispielsweise an Informationsmaterial oder Poster.',
    },
    help: {
      proArguments: [
        {
          de: 'Senioren- und Pflege-WGs bekämpfen effektiv die Einsamkeit im Alter und fördern tägliche soziale Kontakte.',
          ar: 'تُكافح السكنات المشتركة لكبار السن الوحدة بفاعلية وتعزز التواصل الاجتماعي اليومي.',
        },
        {
          de: 'Ältere Menschen behalten mehr Selbstbestimmung und Alltagskompetenz als in einem großen Pflegeheim.',
          ar: 'يحتفظ كبار السن بقدر أكبر من الاستقلالية وتقرير المصير مقارنة بدور الرعاية الكبيرة.',
        },
        {
          de: 'Miet- und Betreuungskosten lassen sich teilen, während gleichzeitig professionelle Pflege abrufbar bleibt.',
          ar: 'يمكن تقاسم تكاليف الإيجار والرعاية مع بقاء الدعم التمريضي المهني متاحاً عند الحاجة.',
        },
      ],
      contraArguments: [
        {
          de: 'Unterschiedliche Lebensgewohnheiten und Charaktere können im hohen Alter leicht zu Konflikten führen.',
          ar: 'اختلاف العادات والطباع في سن متقدمة قد يؤدي بسهولة إلى خلافات يومية.',
        },
        {
          de: 'Bei schwerer Pflegebedürftigkeit oder Demenz reicht eine einfache WG ohne Rund-um-die-Uhr-Fachkräfte oft nicht aus.',
          ar: 'في حالات الحاجة الشديدة للرعاية أو الخرف قد لا يكفي السكن المشترك دون كادر متخصص على مدار الساعة.',
        },
        {
          de: 'Es besteht die Gefahr, dass Pflege-WGs nur aus Kostenersparnis statt aus Überzeugung gefördert werden.',
          ar: 'هناك خطر أن تُستخدم هذه السكنات لتقليل التكاليف فقط بدلاً من ضمان جودة الرعاية.',
        },
      ],
      opinionPhrases: [
        {
          de: 'Für fitte oder leicht hilfsbedürftige Senioren halte ich eine WG für eine wunderbare Alternative zum Alleinleben.',
          ar: 'أرى السكن المشترك بديلاً رائعاً للعيش الفردي بالنسبة لكبار السن النشيطين أو ذوي الحاجة البسيطة للمساعدة.',
        },
        {
          de: 'In meiner Kultur kümmern sich meistens die Familien um ihre älteren Angehörigen, doch durch berufliche Mobilität ändern sich die Möglichkeiten.',
          ar: 'في ثقافتي تعتني الأسرة عادة بكبار السن، لكن تنقل الأبناء للعمل يغيّر الإمكانيات اليوم.',
        },
        {
          de: 'Wichtig ist, dass Senioren freiwillig wählen dürfen und regelmäßige Qualitätskontrollen stattfinden.',
          ar: 'المهم أن يختار كبار السن ذلك بحرية مع وجود رقابة منتظمة على جودة الرعاية.',
        },
      ],
      solutionIdeas: [
        {
          de: 'Wir könnten zweisprachige Poster und Programmflyer gestalten und in Bibliotheken, Schulen und Cafés auslegen.',
          ar: 'يمكننا تصميم ملصقات ومنشورات برنامجية ثنائية اللغة وتوزيعها في المكتبات والمدارس والمقاهي.',
        },
        {
          de: 'Zusätzlich organisieren wir eine Leseecke mit lokalen Autorinnen und Autoren sowie eine Büchertauschbörse.',
          ar: 'بالإضافة إلى ذلك ننظم ركن قراءة مع مؤلفين محليين ومنصة لتبادل الكتب.',
        },
        {
          de: 'Am Veranstaltungstag übernehmen wir den Empfang, den Infostand und begleiten die Besucher zu den Vorträgen.',
          ar: 'في يوم المعرض نتولى الاستقبال ومكتب المعلومات وإرشاد الزوار إلى المحاضرات.',
        },
      ],
    },
  },
  {
    id: 'b2-muendlich-t23-06',
    number: 6,
    numberLabel: '06',
    title: 'Fast Food kann süchtig machen',
    titleAr: 'الوجبات السريعة قد تسبب الإدمان',
    categoryDe: 'Gesundheit',
    categoryAr: 'الصحة',
    isFreeForGuests: false,
    teil2: {
      instructionDe: TELC_B2_MUENDLICH_T2_INSTRUCTION_DE,
      articleParagraphs: [
        'Ein unappetitliches Ergebnis eines Tierversuchs zeigt: Fettiges Essen kann offenbar genauso süchtig machen wie Drogen. In dem Experiment verloren Ratten zunehmend die Kontrolle über ihr Verhalten. Am Ende waren sie selbst mit Elektroschocks nicht mehr vom Fressen abzuhalten.',
        'Nikotin, Kokain, Heroin – und jetzt auch Fast Food? US-Forscher vergleichen exzessives Essen von stark fetthaltigen Speisen mit Drogenkonsum. Wer sich hemmungslos mit Fett oder auch Kuchen vollstopft, ähnlich wie ein Junkie, aktiviert für das Hirn extrem kalorienreiches Essen auf die gleiche Weise wie Drogenkonsum. „Das Hirn passt sich an, wenn das Tier die Hirnzentren fürs Wohlbefinden mit dem schmackhaften Essen überreizt und schraubt seine Aktivität zurück“, sagt Kenny. Ähnlich wie bei einer Drogensucht, um nicht in einen anhaltenden negativen Zustand zu verfallen, so der Forscher. Sie hatten erste Ergebnisse im Oktober bei einer Tagung vorgestellt, die ein internationales Presseecho auslösten. Die nun veröffentlichte Studie geht deutlich über die damals vorgestellten Details hinaus.',
        'Diesen Zusammenhang haben Paul Kenny und Paul Johnson vom Scripps-Forschungsinstitut in Jupiter, US-Bundesstaat Florida, nach eigenen Angaben jetzt festgestellt. In ihren Experimenten fütterten sie Ratten mit allem, was auch für Menschen verlockend ist: Würstchen, Schinkenspeck und sobald das Experiment begann, legten die Tiere an Gewicht zu. Als ihnen dann das fette Essen entzogen wurde, zeigten sie Entzugserscheinungen und bevorzugten das Hungern.',
        'Ein wichtiger Aspekt: Der Konsum aktiviert das Belohnungssystem im Gehirn auf die gleiche Weise wie bei menschlicher Sucht und sorgt für Wohlgefühl. Doch je mehr man konsumiert, desto mehr Verlangen entsteht, um das gleiche Wohlgefühl wie beim letzten Mal zu erzeugen. „Wir haben festgestellt, dass die Entwicklung von immer größer werdenden Defiziten im neuronalen Belohnungssystem einhergeht“, schreiben Johnson und Kenny. Zwar betonen die Wissenschaftler, dass die Ergebnisse nicht eins zu eins auf den Menschen übertragbar seien, aber die Studie zeigt, dass übermäßiger Konsum von kalorienreicher Nahrung suchtähnliche Reaktionen im Gehirn auslösen kann und dass Junk Food bei Ratten ähnliche Reaktionen hervorruft. Sie hatten selbst negative Reize ignoriert: Als ein Licht aufleuchtete, ignorierten die Nager die Gefahr und fraßen einfach weiter.',
      ],
    },
    teil3: {
      titleDe: 'Überraschungsfest für die Lehrerin organisieren',
      titleAr: 'تنظيم حفل مفاجئ للمعلمة',
      promptDe:
        'Ihre Kursteilnehmer möchten ein Überraschungsfest für ihre Lehrerin organisieren, und Sie sollen bei der Planung helfen. Überlegen Sie gemeinsam, was Sie tun können.',
    },
    help: {
      proArguments: [
        {
          de: 'Fett-, zucker- und salzreiches Fast Food überreizt das Belohnungssystem und fördert Übergewicht sowie Herz-Kreislauf-Erkrankungen.',
          ar: 'الوجبات السريعة الغنية بالدهون والسكر والملح تُفرط في تحفيز نظام المكافأة وتزيد السمنة وأمراض القلب.',
        },
        {
          de: 'Klare Nährwertampeln, Ernährungsbildung in Schulen und gesunde Kantinen helfen, bewusster zu essen.',
          ar: 'ملصقات التغذية الواضحة والتثقيف الغذائي في المدارس والمقاصف الصحية تساعد على الأكل الواعي.',
        },
        {
          de: 'Wer regelmäßig frisch kocht, verliert langfristig den starken Heißhunger auf stark verarbeitete Produkte.',
          ar: 'من يطبخ طعاماً طازجاً بانتظام يقل لديه مع الوقت الشغف القوي بالأطعمة المصنعة.',
        },
      ],
      contraArguments: [
        {
          de: 'Tierversuche lassen sich nicht eins zu eins auf das komplexe Essverhalten von Menschen übertragen.',
          ar: 'لا يمكن إسقاط نتائج التجارب على الحيوانات بشكل حرفي على السلوك الغذائي المعقد للإنسان.',
        },
        {
          de: 'Gelegentlicher Fast-Food-Konsum im stressigen Alltag ist noch keine Sucht, solange die Gesamternährung stimmt.',
          ar: 'تناول الوجبات السريعة أحياناً في الأيام المزدحمة لا يُعد إدماناً ما دام النظام الغذائي العام متوازناً.',
        },
        {
          de: 'Ein Vergleich mit harten Drogen wie Heroin wirkt übertrieben und kann echte Suchterkrankungen verharmlosen.',
          ar: 'مقارنة الوجبات السريعة بالمخدرات القوية تبدو مبالغاً فيها وقد تقلل من خطورة الإدمان الحقيقي.',
        },
      ],
      opinionPhrases: [
        {
          de: 'Mich überrascht das Ergebnis der Studie nicht, da man nach salzigen Snacks tatsächlich schnell noch mehr essen möchte.',
          ar: 'لا تفاجئني نتيجة الدراسة، إذ نشعر فعلاً برغبة سريعة في أكل المزيد بعد الوجبات الخفيفة المالحة.',
        },
        {
          de: 'Wichtig ist meiner Meinung nach das richtige Maß: Verbote helfen selten, aber bewusste Gewohnheiten schon.',
          ar: 'المهم في رأيي هو الاعتدال: المنع نادراً ما ينفع، لكن بناء عادات واعية يحقق نتيجة.',
        },
        {
          de: 'Ich finde, gesunde Lebensmittel sollten günstiger und im Alltag genauso schnell verfügbar sein wie Fast Food.',
          ar: 'أرى أنه يجب أن تكون الأطعمة الصحية أرخص ومتوفرة بسرعة مماثلة للوجبات السريعة.',
        },
      ],
      solutionIdeas: [
        {
          de: 'Wir halten alles in einer geheimen Chatgruppe ohne die Lehrerin fest und schmücken den Kursraum vor der letzten Stunde.',
          ar: 'ننسق كل شيء في مجموعة دردشة سرية بدون المعلمة ونزين القاعة قبل الحصة الأخيرة.',
        },
        {
          de: 'Jeder bringt ein typisches Gericht aus seinem Heimatland für ein internationales Buffet mit.',
          ar: 'يحضر كل مشارك طبقاً تقليدياً من بلده لإعداد بوفيه عالمي متنوع.',
        },
        {
          de: 'Als persönliches Geschenk sammeln wir Geld für einen Blumenstrauß und gestalten ein Dankesbuch mit Fotos und Nachrichten.',
          ar: 'كهدية شخصية نجمع مبلغاً لباقة زهور ونصمم دفتر شكر بالصور والرسائل.',
        },
      ],
    },
  },
  {
    id: 'b2-muendlich-t23-07',
    number: 7,
    numberLabel: '07',
    title: 'Rette Leben mit einer Blutspende',
    titleAr: 'أنقذ حياةً بالتبرع بالدم',
    categoryDe: 'Gesundheit',
    categoryAr: 'الصحة',
    isFreeForGuests: false,
    teil2: {
      instructionDe: TELC_B2_MUENDLICH_T2_INSTRUCTION_DE,
      articleParagraphs: [
        'Wer denkt heute schon an morgen? Unfälle passieren jeden Tag, und auch vor Krankheiten ist kein Mensch gefeit. Jeder kann unvorhergesehen fremdes Blut brauchen und ist froh, im Ernstfall ausreichend durch Blutkonserven versorgt zu werden. In Deutschland werden täglich 15.000 Blutspenden benötigt. Drohender Blutkonservenmangel: Tatsächlich spenden nur etwa drei bis fünf Prozent der Bevölkerung Blut, so Dr. Hans Gert Heuft, Leiter des Blutspendedienstes der Medizinischen Hochschule Hannover (MHH). Mittelfristig werden jedoch mehr Blutspenden gebraucht.',
        'Wie bereite ich mich auf eine Blutspende vor? Vor einer Spende ist es wichtig, etwas zu essen und viel zu trinken. Vor der Blutentnahme erfolgt ein kleiner Gesundheitscheck, um die Spendetauglichkeit festzustellen. Wenn keine Krankheit erkennbar ist, geht es weiter zur Blutentnahme. Ein kleiner Piks, und nach 20 bis 30 Minuten ist schon alles vorbei. Was bleibt, ist das gute Gefühl, mit der eigenen Spende Leben gerettet zu haben.',
        'Wer ist geeignet, Blut zu spenden? Doch Blutspenden ist keine große Sache. Es dauert nicht besonders lange, tut nicht weh, und fast jeder gesunde Mensch zwischen 18 und 68 Jahren, der mindestens 50 Kilogramm wiegt, kann spenden. Frauen dürfen maximal viermal, Männer höchstens sechsmal im Jahr spenden gehen, damit der Körper ausreichende Erholungszeiten bekommt.',
      ],
    },
    teil3: {
      titleDe: 'Infotag zum Thema Gesundheit planen',
      titleAr: 'التخطيط ليوم توعوي حول الصحة في مركز صحي',
      promptDe:
        'An einer Gesundheitszentrale in Ihrer Stadt soll ein Infotag zum Thema Gesundheit stattfinden. Sie sollen bei der Planung helfen und überlegen, was Sie tun können. Denken Sie beispielsweise an Aufklärungskampagnen, Vorträge oder Ernährungspläne. Planen Sie gemeinsam, was Sie organisieren können.',
    },
    help: {
      proArguments: [
        {
          de: 'Mit nur 30 Minuten Zeitaufwand kann man schwerkranken Patienten und Unfallopfern direkt das Leben retten.',
          ar: 'خلال 30 دقيقة فقط يمكننا إنقاذ حياة مرضى ومصابي حوادث بشكل مباشر.',
        },
        {
          de: 'Spender erhalten gleichzeitig einen kostenlosen kleinen Gesundheitscheck und erfahren ihre Blutgruppe.',
          ar: 'يحصل المتبرع في الوقت نفسه على فحص صحي بسيط مجاني ويعرف فصيلة دمه.',
        },
        {
          de: 'Regelmäßige Spenden stärken die gesellschaftliche Solidarität, denn jeder kann einmal selbst Blut benötigen.',
          ar: 'يعزز التبرع المنتظم التكافل الاجتماعي، فكل إنسان قد يحتاج يوماً إلى نقل دم.',
        },
      ],
      contraArguments: [
        {
          de: 'Viele Menschen haben Angst vor Nadeln oder befürchten Kreislaufprobleme nach der Entnahme.',
          ar: 'يخاف الكثير من الناس من الإبر أو يخشون الدوار وهبوط الدورة الدموية بعد التبرع.',
        },
        {
          de: 'Im vollen Berufsalltag fehlen oft gut erreichbare Spendetermine am Abend oder am Wochenende.',
          ar: 'في جدول العمل المزدحم تفتقر المدن أحياناً إلى مواعيد تبرع قريبة في المساء أو عطلة نهاية الأسبوع.',
        },
        {
          de: 'Strenge Ausschlusskriterien oder fehlende Aufklärung halten manche potenzielle Spender zurück.',
          ar: 'معايير الاستبعاد الصارمة أو نقص التوعية تمنع بعض المتبرعين المحتملين من المشاركة.',
        },
      ],
      opinionPhrases: [
        {
          de: 'Es hat mich nachdenklich gemacht, dass in Deutschland täglich 15.000 Spenden gebraucht werden, aber nur wenige Menschen spenden.',
          ar: 'أثار اهتمامي أن ألمانيا تحتاج 15 ألف وحدة دم يومياً بينما يتبرع عدد قليل فقط من السكان.',
        },
        {
          de: 'Ich bin der Ansicht, dass mobile Blutspendebusse an Universitäten und in Betrieben die Spendenbereitschaft stark erhöhen würden.',
          ar: 'أعتقد أن حافلات التبرع المتنقلة في الجامعات والشركات سترفع الإقبال على التبرع بشكل كبير.',
        },
        {
          de: 'Eine gute Lösung wäre es, Erstspender gemeinsam mit Freunden einzuladen, um ihnen die Angst zu nehmen.',
          ar: 'من الحلول الجيدة دعوة المتبرعين لأول مرة برفقة أصدقائهم لتخفيف القلق.',
        },
      ],
      solutionIdeas: [
        {
          de: 'Wir könnten kurze, praxisnahe Vorträge von Ärzten und Ernährungsberatern zu Blutspende, Bewegung und Stressabbau organisieren.',
          ar: 'يمكننا تنظيم محاضرات قصيرة وعملية لأطباء وأخصائيي تغذية حول التبرع بالدم والرياضة وتخفيف التوتر.',
        },
        {
          de: 'An interaktiven Ständen bieten wir kostenlose Blutdruckmessungen, gesunde Snacks und einfache Wochen-Ernährungspläne an.',
          ar: 'في أجنحة تفاعلية نقدم قياساً مجانياً لضغط الدم ووجبات صحية خفيفة وجداول تغذية أسبوعية بسيطة.',
        },
        {
          de: 'Zur Bewerbung nutzen wir mehrsprachige Flyer, das lokale Radio und soziale Medien der Stadt.',
          ar: 'للترويج نستخدم منشورات متعددة اللغات والإذاعة المحلية وحسابات المدينة على وسائل التواصل.',
        },
      ],
    },
  },
  {
    id: 'b2-muendlich-t23-08',
    number: 8,
    numberLabel: '08',
    title: 'Fernsehen bildet',
    titleAr: 'التلفاز يثقّف ويعلّم',
    categoryDe: 'Bildung & Medien',
    categoryAr: 'التعليم والإعلام',
    isFreeForGuests: false,
    teil2: {
      instructionDe: TELC_B2_MUENDLICH_T2_INSTRUCTION_DE,
      articleParagraphs: [
        'Eine weit verbreitete Ansicht ist, dass das Fernsehen nichts zur Bildung beiträgt, sondern im Gegenteil seine Zuschauer verdummt. Betrachtet man den Großteil der Sendungen, scheint sich diese Ansicht zu bestätigen. Der Großteil der Fernsehsendungen besteht aus Unterhaltung, wenn auch in unterschiedlicher Form. Von Spielfilmen, Serien, Talkshows bis hin zu den immer populärer werdenden Reality-Shows würde kaum jemand ernsthaft behaupten, dass sie zu einem Wissenszuwachs beitragen. Anders sieht es bei den Informations- und Wissenssendungen aus, die durchaus bildend wirken können. Vor allem der TV-Wissenschaftsjournalismus hat sich in den letzten Jahren weiter differenziert, so Professor Ruhrmann von der Jenaer Universität. Inhaltlich sei er serviceorientierter und unterhaltsamer geworden. Außerdem gebe es mehr und bessere Bilder, die umfassender eingeordnet und erklärt werden. „Dies sei ein Gewinn für die Zuschauer, denn Bilder und Filmbeiträge wirken viel eindringlicher und stärker als gelesene oder gesprochene Texte“, weiß Medien-Experte Ruhrmann.',
        'Um beim Fernsehen einen Lerneffekt zu erzielen, kommt es auf die Wahl der Programme an und somit auch auf ein gutes Maß an Selbstdisziplin. Denn ist es nicht verlockend, anstatt der Berichterstattung über die Grundlagen gesunder Ernährung einen unterhaltsamen Film anzuschauen? Gerade für Kinder ist daher der Nutzen des Fernsehens gering, insbesondere wenn sie unbeaufsichtigt fernsehen. Zwar gibt es eine Reihe gut gemachter, lehrreicher und unterhaltsamer Wissens- und Informationssendungen für Kinder, und dessen sind sich viele Eltern und Lehrer bewusst. Allerdings ergab eine Umfrage des Medienpädagogischen Forschungsverbundes Südwest, dass lediglich acht Prozent der befragten Kinder auf den Rat ihrer Eltern und fünf Prozent auf die Empfehlung von Lehrern hin solche Sendungen konsumieren. Doch wenn diese Sendungen gesehen werden, können sie eine Ergänzung zum schulischen Wissen sein und die Hemmschwelle zur Wissenschaft nehmen, denn Wissen lässt sich Kindern am schnellsten übermitteln, beispielsweise durch Quizfragen.',
      ],
    },
    teil3: {
      titleDe: 'Lernplan für ein 13-jähriges Kind mit schlechten Noten',
      titleAr: 'وضع خطة لمساعدة طفل عمره 13 عاماً على تحسين درجاته المدرسية',
      promptDe:
        'Das dreizehnjährige Kind eines Freundes hat schlechte Noten in der Schule. Überlegen Sie, was Sie tun können, um ihm zu helfen, die Noten zu verbessern. Entwickeln Sie dann gemeinsam einen Plan, wie das Kind in der Schule erfolgreicher werden kann.',
    },
    help: {
      proArguments: [
        {
          de: 'Hochwertige Dokumentationen, Nachrichten und Wissenschaftssendungen vermitteln komplexes Wissen anschaulich durch Bilder.',
          ar: 'الوثائقيات الجيدة والأخبار والبرامج العلمية تنقل المعرفة المعقدة بوضوح عبر الصورة.',
        },
        {
          de: 'Für Sprachlernende und Kinder bauen gut gemachte Wissens- und Quizformate Hemmschwellen ab und fördern das Hörverständnis.',
          ar: 'بالنسبة لمتعلمي اللغة والأطفال تقلل برامج المعرفة والمسابقات الحواجز وتنمي مهارة الاستماع.',
        },
        {
          de: 'Wissenssendungen können den Schulunterricht sinnvoll ergänzen und Neugier auf Naturwissenschaften wecken.',
          ar: 'يمكن لبرامج المعرفة أن تكمل التعليم المدرسي وتثير الفضول تجاه العلوم.',
        },
      ],
      contraArguments: [
        {
          de: 'Das Programm besteht überwiegend aus reiner Unterhaltung und Reality-Shows ohne Bildungswert.',
          ar: 'يتكون أغلب البرامج من ترفيه بحت وبرامج واقع دون قيمة تعليمية.',
        },
        {
          de: 'Ohne Selbstdisziplin oder Begleitung durch Eltern wählen Kinder selten freiwillig Bildungssendungen aus.',
          ar: 'دون انضباط ذاتي أو مرافقة الوالدين نادراً ما يختار الأطفال البرامج التعليمية بمفردهم.',
        },
        {
          de: 'Passives Fernsehen ersetzt weder aktives Lesen noch eigenes Nachdenken und Üben.',
          ar: 'المشاهدة السلبية للتلفاز لا تغني عن القراءة النشطة أو التفكير والتدريب الذاتي.',
        },
      ],
      opinionPhrases: [
        {
          de: 'Ich stimme dem Text zu: Nicht das Medium an sich ist gut oder schlecht, sondern die Auswahl der Sendungen.',
          ar: 'أتفق مع النص: ليست الوسيلة بحد ذاتها جيدة أو سيئة، بل اختيار البرامج هو ما يصنع الفرق.',
        },
        {
          de: 'Mir persönlich haben deutsche Dokumentationen und Nachrichten enorm beim Deutschlernen geholfen.',
          ar: 'شخصياً ساعدتني الوثائقيات والأخبار الألمانية بشكل كبير في تعلم اللغة الألمانية.',
        },
        {
          de: 'Eltern sollten meiner Meinung nach gelegentlich gemeinsam mit ihren Kindern Wissenssendungen schauen und darüber sprechen.',
          ar: 'أرى أن على الوالدين مشاهدة البرامج المعرفية أحياناً مع أطفالهم ومناقشتها معهم.',
        },
      ],
      solutionIdeas: [
        {
          de: 'Zuerst sprechen wir ruhig mit dem Kind und den Lehrkräften, um herauszufinden, in welchen Fächern genau Lücken bestehen.',
          ar: 'أولاً نتحدث بهدوء مع الطفل والمعلمين لمعرفة المواد التي توجد فيها ثغرات تحديداً.',
        },
        {
          de: 'Dann erstellen wir einen realistischen Wochenplan mit festen, kurzen Lernzeiten (z. B. 45 Minuten täglich) und handyfreien Pausen.',
          ar: 'بعد ذلك نضع جدولاً أسبوعياً واقعياً بأوقات دراسة قصيرة وثابتة (45 دقيقة يومياً) دون تشتيت بالهاتف.',
        },
        {
          de: 'Bei Bedarf organisieren wir gezielte Nachhilfe und belohnen kleine Fortschritte, damit das Kind wieder Motivation gewinnt.',
          ar: 'عند الحاجة ننظم دروس تقوية مركزة ونكافئ التقدم البسيط ليستعيد الطفل دافعيته وثقته.',
        },
      ],
    },
  },
  {
    id: 'b2-muendlich-t23-09',
    number: 9,
    numberLabel: '09',
    title: 'Der Ruf nach mehr direkter Demokratie',
    titleAr: 'الدعوة إلى مزيد من الديمقراطية المباشرة',
    categoryDe: 'Gesellschaft',
    categoryAr: 'المجتمع',
    isFreeForGuests: false,
    teil2: {
      instructionDe: TELC_B2_MUENDLICH_T2_INSTRUCTION_DE,
      articleParagraphs: [
        'Der Ruf nach mehr direkter Demokratie hat im Zusammenhang mit einigen aufsehenerregenden Großprojekten, wie beispielsweise dem Flughafen Berlin, zu einer starken Forderung nach einer stärkeren Beteiligung der Bürger geführt. Doch die Frage bleibt: Werden die Bürger tatsächlich stärker eingebunden? Diese Frage scheint berechtigt, denn die direkte Demokratie birgt auch Gefahren. Die direkte Abstimmung durch das Volk legitimiert zweifellos politische Entscheidungen. Wenn Bürger jedoch selbst entscheiden können, sind sie vermutlich eher bereit, die Folgen ihrer Entscheidungen zu tragen. Das setzt jedoch eine breite Wissensbasis und entsprechendes Interesse der Wahlberechtigten voraus, von denen nicht immer erwartet werden kann, dass sie über das erforderliche Wissen verfügen.',
        'Man kann zwar argumentieren, dass Politiker durch diese direkte Beteiligung zu einer gründlicheren Analyse gezwungen werden und öffentliche Debatten angeregt werden. Es besteht jedoch die Befürchtung, dass die öffentliche Diskussion zur Stimmungsmache missbraucht wird und nicht immer mit der erforderlichen Sachlichkeit und Weitsicht geführt wird. Interessengruppen mit ausreichender Medienpräsenz könnten die Meinungsbildung im Volk stärker beeinflussen und politische Entscheidungen weniger unabhängig von parteipolitischen Interessen machen.',
        'Es ist manchmal notwendig, politische Entscheidungen zu treffen, die nicht populär sind. Erforderliche Veränderungen könnten durch direkte Befragungen der Bevölkerung behindert werden und einen Stillstand in der Politik verursachen. Außerdem sind die Instrumente der direkten Demokratie oft langwierig und können die schnelle Handlungsfähigkeit der Politik einschränken.',
        'Instrumente der Bürgerbeteiligung auf kommunaler Ebene scheinen einfacher zu handhaben zu sein, da sie Entscheidungen betreffen, die den Wohnort und dessen Nähe betreffen, was zu einem größeren Interesse an direkter Beteiligung führt. Ob auf Landes- oder kommunaler Ebene, der Ruf nach mehr direkter Demokratie erfordert wohl eine verstärkte politische Bildung.',
      ],
    },
    teil3: {
      titleDe: 'Wochenendtreffen ehemaliger Kursteilnehmer planen',
      titleAr: 'تنظيم لقاء عطلة نهاية أسبوع لخريجي دورة اللغة بعد عام',
      promptDe:
        'Ein Jahr nach Abschluss des Sprachkurses möchten Sie ein Wochenendtreffen für die ehemaligen Kursteilnehmer organisieren. Für dieses Treffen planen Sie Aktivitäten am Vormittag. Denken Sie dabei auch an Überraschungsmöglichkeiten und wie Sie die Teilnehmer dazu bringen können, gemeinsam zu entscheiden, was unternommen werden soll.',
    },
    help: {
      proArguments: [
        {
          de: 'Bürgerentscheide erhöhen die Akzeptanz politischer Projekte und stärken das Vertrauen in die Demokratie.',
          ar: 'ترفع الاستفتاءات الشعبية تقبّل المشاريع السياسية وتعزز الثقة بالديمقراطية.',
        },
        {
          de: 'Politiker müssen Vorhaben transparenter erklären und die Bevölkerung frühzeitig in Debatten einbeziehen.',
          ar: 'يضطر السياسيون لشرح المشاريع بشفافية أكبر وإشراك المواطنين مبكراً في النقاش.',
        },
        {
          de: 'Besonders auf lokaler Ebene kennen die Bürger die Probleme ihres Wohnorts am besten.',
          ar: 'على المستوى المحلي تحديداً يعرف المواطنون مشكلات مدينتهم وحيّهم أكثر من غيرهم.',
        },
      ],
      contraArguments: [
        {
          de: 'Komplexe Themen erfordern Fachwissen; populistische Kampagnen können sachliche Debatten verzerren.',
          ar: 'القضايا المعقدة تحتاج معرفة متخصصة، وقد تشوّه الحملات الشعبوية النقاش الموضوعي.',
        },
        {
          de: 'Notwendige, aber unpopuläre Reformen könnten blockiert werden und zu politischem Stillstand führen.',
          ar: 'قد تتعرقل الإصلاحات الضرورية غير الشعبية مما يؤدي إلى جمود سياسي.',
        },
        {
          de: 'Häufige Volksabstimmungen sind zeitaufwendig und verlangsamen dringende Entscheidungen.',
          ar: 'الاستفتاءات المتكررة تستغرق وقتاً طويلاً وتبطئ اتخاذ القرارات العاجلة.',
        },
      ],
      opinionPhrases: [
        {
          de: 'Meiner Meinung nach eignet sich direkte Demokratie vor allem auf kommunaler Ebene, etwa bei Bau- oder Verkehrsprojekten.',
          ar: 'برأيي تناسب الديمقراطية المباشرة المستوى المحلي خصوصاً، مثل مشاريع البناء أو المواصلات.',
        },
        {
          de: 'Ich teile die Auffassung des Autors, dass mehr Bürgerbeteiligung unbedingt mit besserer politischer Bildung einhergehen muss.',
          ar: 'أشارك الكاتب الرأي بأن زيادة مشاركة المواطنين لا بد أن تقترن بتوعية سياسية أفضل.',
        },
        {
          de: 'Bei sehr komplexen nationalen Fragen halte ich die repräsentative Demokratie weiterhin für die stabilere Lösung.',
          ar: 'في القضايا الوطنية شديدة التعقيد أرى أن الديمقراطية التمثيلية لا تزال الخيار الأكثر استقراراً.',
        },
      ],
      solutionIdeas: [
        {
          de: 'Für den Vormittag schlagen wir zwei bis drei Optionen vor (z. B. gemeinsames Frühstück, Stadtrallye oder Bootsfahrt) und lassen per Online-Umfrage abstimmen.',
          ar: 'لفترة الصباح نقترح خيارين أو ثلاثة (فطور جماعي أو جولة استكشافية أو رحلة قارب) ونصوّت عبر استطلاع سريع.',
        },
        {
          de: 'Als Überraschung könnten wir unsere ehemalige Kursleiterin einladen und eine Fotodiashow aus dem Sprachkurs zeigen.',
          ar: 'كمفاجأة يمكننا دعوة معلمتنا السابقة وعرض شرائح صور من ذكريات الدورة.',
        },
        {
          de: 'Damit sich alle einbringen, bitten wir jeden Teilnehmer um einen Programmvorschlag vorab in der Kursgruppe.',
          ar: 'ولكي يشارك الجميع، نطلب من كل مشارك تقديم مقترح مسبق داخل مجموعة الدورة.',
        },
      ],
    },
  },
  {
    id: 'b2-muendlich-t23-10',
    number: 10,
    numberLabel: '10',
    title: 'Ein Solarium im Winter - Gut für die Gesundheit?',
    titleAr: 'جهاز التسمير (السولاريوم) في الشتاء – هل هو مفيد للصحة؟',
    categoryDe: 'Gesundheit',
    categoryAr: 'الصحة',
    isFreeForGuests: false,
    teil2: {
      instructionDe: TELC_B2_MUENDLICH_T2_INSTRUCTION_DE,
      articleParagraphs: [
        'Menschen brauchen Sonnenlicht, und nicht umsonst neigen wir dazu, uns bei Sonnenlicht wohler zu fühlen. Es wirkt sich positiv auf das Wohlbefinden aus. Wenn die Sonne nur kurz scheint, neigen viele Menschen zu Depressionen und Lustlosigkeit. Dies gilt nicht nur für das emotionale Wohlbefinden, sondern auch für die Produktion von Vitamin D, besonders wichtig im Winter für Menschen in Nordeuropa.',
        'Aber hat ein Solarium nur Vorteile? Nein, es gibt auch Bedenken. Ärzte warnen vor den Risiken, die mit übermäßiger Sonnenexposition einhergehen, wie beispielsweise Hautschäden und das Risiko der Entstehung von Hautkrebs. Organisationen im Gesundheitsbereich und Krankenkassen raten zur Vorsicht bei Sonnenexposition, sei es natürlich oder im Solarium. Das Licht im Solarium kann ähnlich wie natürliches Sonnenlicht auf die Hautzellen wirken, und der übermäßige Besuch von Solarien aus kosmetischen Gründen birgt Risiken.',
        'Manche Solariumgeräte können sogar gefährlich sein, da ihr Anteil an gesundheitsschädlichen Strahlen hoch ist. Es ist ratsam, Geräte mit niedriger Strahlungsintensität zu wählen, um Gesundheitsschäden zu vermeiden. Somit besteht keine Notwendigkeit, Angst vor dem Solarium zu haben, solange man die Risiken kennt und entsprechend vorsichtig ist.',
        'Besonders Kinder, Jugendliche und Menschen mit sehr heller oder empfindlicher Haut sollten dem künstlichen Licht im Solarium nicht ausgesetzt werden. Aus diesen Gründen besuchen viele Deutsche im Winter Sonnenstudios oder Solarien. Die meisten Besucher nutzen das Solarium jedoch, um eine Bräune zu erzielen, die sie an einen Spanienurlaub erinnert.',
      ],
    },
    teil3: {
      titleDe: 'Infoveranstaltung zu Schule, Ausbildung und Beruf',
      titleAr: 'تنظيم فعالية إعلامية حول المدرسة والتدريب المهني والعمل',
      promptDe:
        'Für eine Informationsveranstaltung zur Schule, Ausbildung und Beruf an Ihrer Schule sollten Sie geeignete Referenten wie Lehrer, Berufsberater, Vertreter von Universitäten oder Fachhochschulen, Fachleute aus verschiedenen Berufsfeldern oder ehemalige Schüler einladen. Denken Sie an die Rahmenbedingungen wie den Zeitpunkt, Räumlichkeiten innerhalb der Schule, Dauer der Veranstaltung, Verpflegung und benötigte technische Ausstattung wie Projektoren oder Mikrofone. Prüfen Sie rechtzeitig die Verfügbarkeit der Referenten und kümmern Sie sich um Raumreservierungen sowie eventuelle Genehmigungen. Eine frühzeitige Planung und Kommunikation sind entscheidend für den Erfolg der Veranstaltung.',
    },
    help: {
      proArguments: [
        {
          de: 'Licht und Wärme im grauen Winter können kurzfristig die Stimmung heben und das Wohlbefinden steigern.',
          ar: 'الضوء والدفء في الشتاء المظلم قد يحسّنان المزاج والشعور بالراحة مؤقتاً.',
        },
        {
          de: 'Bei maßvoller Nutzung geprüfter Geräte und vorheriger Beratung lässt sich das Risiko begrenzen.',
          ar: 'مع الاستخدام المعتدل لأجهزة معتمدة وبعد استشارة طبية يمكن تقليل المخاطر.',
        },
        {
          de: 'Viele Menschen verbinden eine leichte Bräune mit Erholung und Selbstvertrauen.',
          ar: 'يربط كثير من الناس السمرة الخفيفة بالاسترخاء والثقة بالنفس.',
        },
      ],
      contraArguments: [
        {
          de: 'Hautärzte warnen klar vor vorzeitiger Hautalterung und einem deutlich erhöhten Hautkrebsrisiko durch UV-Strahlung.',
          ar: 'يحذر أطباء الجلدية بوضوح من الشيخوخة المبكرة للجلد وزيادة خطر سرطان الجلد بسبب الأشعة فوق البنفسجية.',
        },
        {
          de: 'Gegen Wintermüdigkeit und Vitamin-D-Mangel sind Tageslichtspaziergänge, Tageslichtlampen oder ärztlich dosiertes Vitamin D viel sicherer.',
          ar: 'لمواجهة كآبة الشتاء ونقص فيتامين د تُعد نزهات النهار أو مصابيح الضوء النهاري أو مكملات فيتامين د أكثر أماناً.',
        },
        {
          de: 'Besonders für Jugendliche und Menschen mit heller Haut ist das Solarium gesundheitlich unverantwortlich.',
          ar: 'خاصة للمراهقين وأصحاب البشرة الفاتحة يُعد السولاريوم خطراً صحياً غير مبرر.',
        },
      ],
      opinionPhrases: [
        {
          de: 'Ich persönlich halte das Gesundheitsrisiko eines Solariums für zu hoch, nur um im Winter gebräunt auszusehen.',
          ar: 'شخصياً أرى أن المخاطر الصحية للسولاريوم مرتفعة جداً لمجرد الحصول على بشرة سمراء في الشتاء.',
        },
        {
          de: 'Meiner Meinung nach sollte man bei Vitamin-D-Mangel lieber den Hausarzt fragen und im Winter viel an die frische Luft gehen.',
          ar: 'برأيي من الأفضل عند نقص فيتامين د استشارة الطبيب والمشي كثيراً في الهواء الطلق شتاءً.',
        },
        {
          de: 'Aufklärung über UV-Schäden und strenge Altersgrenzen ab 18 Jahren halte ich für absolut richtig.',
          ar: 'أؤيد تماماً التوعية بأضرار الأشعة فوق البنفسجية وتطبيق حد عمر صارم ابتداءً من 18 عاماً.',
        },
      ],
      solutionIdeas: [
        {
          de: 'Wir legen einen Freitagnachmittag (14–18 Uhr) in der Aula fest und holen frühzeitig die Genehmigung der Schulleitung ein.',
          ar: 'نحدد عصر يوم جمعة (14–18) في قاعة المدرسة ونحصل مبكراً على موافقة الإدارة.',
        },
        {
          de: 'Wir laden je einen Berufsberater der Arbeitsagentur, zwei Ausbildungsbetriebe, eine Studienberaterin und ehemalige Schüler ein.',
          ar: 'ندعو مستشاراً مهنياً وممثلين عن شركتين للتدريب ومستشارة جامعية وخريجين سابقين.',
        },
        {
          de: 'Ich kümmere mich um Beamer, Mikrofone und die Raumreservierung, während du Einladungen und eine kleine Getränke-Ecke organisierst.',
          ar: 'أتولى أنا أجهزة العرض والميكروفونات وحجز القاعة، بينما تنظم أنت الدعوات وركن المشروبات الخفيفة.',
        },
      ],
    },
  },
  {
    id: 'b2-muendlich-t23-11',
    number: 11,
    numberLabel: '11',
    title: 'Elektroautos - Verkehrsmittel der nahen Zukunft?',
    titleAr: 'السيارات الكهربائية – وسيلة نقل المستقبل القريب؟',
    categoryDe: 'Alltag & Umwelt',
    categoryAr: 'الحياة اليومية والبيئة',
    isFreeForGuests: false,
    teil2: {
      instructionDe: TELC_B2_MUENDLICH_T2_INSTRUCTION_DE,
      articleParagraphs: [
        'Elektroautos werden in den nächsten Jahren vermehrt auf deutschen Straßen zu sehen sein. Aber was sind eigentlich ihre Vor- und Nachteile? Einer der Vorteile sind die niedrigen Betriebskosten: Mit etwa 1,50 Euro können Sie bis zu 100 Kilometer fahren. Auch andere Kosten wie Kfz-Steuer und Versicherung sind deutlich geringer. Das bedeutet Einsparungen für Käufer von Elektroautos.',
        'Ein weiterer Vorteil liegt in der Umweltfreundlichkeit, da Elektroautos keine schädlichen Abgase produzieren. Zudem reduzieren sie die Lärmbelastung, da sie während der Fahrt kaum Geräusche erzeugen. Hier liegt allerdings auch ein Nachteil: Da wir uns oft auch an Geräuschen im Straßenverkehr orientieren, könnten Elektroautos überhört werden, was zu mehr Unfällen führen könnte.',
        'Ein weiterer Nachteil von Elektroautos ist die begrenzte Akkulaufzeit. Die Akkus halten im Schnitt nur drei bis fünf Jahre, danach müssen sie in der Regel ausgetauscht werden. Die Aufladezeit beträgt zwischen acht und zehn Stunden, es sei denn, man nutzt die Schnellladefunktion, mit der circa 80 Prozent der Akkus in einer halben Stunde aufgeladen werden können. Allerdings sind Ladestationen für das Aufladen der Akkus in Deutschland bisher noch spärlich vorhanden.',
        'Obwohl der Betrieb von Elektroautos kostengünstig ist, ist die Anschaffung anfangs sehr teuer. Selbst für kleinere Modelle können etwa 23.000 Euro anfallen, während größere Fahrzeuge mit vier Sitzen oft sogar mehr als 40.000 Euro kosten. Ein viel diskutierter Nachteil von Elektroautos ist auch ihre begrenzte Reichweite, die je nach Modell zwischen 80 und 300 Kilometern pro Vollladung variiert. Derzeit lohnt sich der Kauf eines Elektroautos vor allem, wenn Sie sich hauptsächlich in einem Radius von etwa 80 Kilometern um Ihren Wohnsitz bewegen.',
      ],
    },
    teil3: {
      titleDe: 'Renovierung eines Kulturzentrums organisieren',
      titleAr: 'تنظيم حملة تبرعات أو عمل تطوعي لترميم مركز ثقافي',
      promptDe:
        'Ein Kulturzentrum in Ihrer Stadt benötigt Renovierungen, jedoch fehlen der Stadt die nötigen finanziellen Mittel. Sie möchten helfen und überlegen, wie Sie vorgehen könnten. Eine Option ist die Sammlung von Spenden für die Renovierung oder die Organisation einer freiwilligen Renovierungsaktion. Für Spenden könnten Sie eine Kampagne starten, Bürger zur finanziellen Unterstützung aufrufen und dazu Crowdfunding nutzen oder lokale Unternehmen um Hilfe bitten. Alternativ könnten Sie Freiwillige mobilisieren, um die Renovierungsarbeiten selbst durchzuführen, eventuell mit Unterstützung von örtlichen Handwerkern oder Baufirmen. Eine klare Planung und Werbung in der Gemeinschaft wären wichtig, um Unterstützung und Bewusstsein für das Projekt zu schaffen.',
    },
    help: {
      proArguments: [
        {
          de: 'Elektroautos stoßen im Betrieb keine Abgase aus und senken Lärm sowie Luftverschmutzung in Innenstädten.',
          ar: 'لا تصدر السيارات الكهربائية عوادم أثناء القيادة وتقلل الضوضاء وتلوث الهواء في المدن.',
        },
        {
          de: 'Laufende Kosten für Energie, Wartung und Kfz-Steuer sind langfristig deutlich niedriger als bei Verbrennern.',
          ar: 'التكاليف الجارية للطاقة والصيانة والضرائب أقل بكثير على المدى الطويل مقارنة بالسيارات التقليدية.',
        },
        {
          de: 'Für Pendler mit kurzen täglichen Strecken ist die Reichweite schon heute völlig ausreichend.',
          ar: 'بالنسبة لمن يتنقلون مسافات يومية قصيرة فإن مدى البطارية كافٍ تماماً اليوم.',
        },
      ],
      contraArguments: [
        {
          de: 'Die hohen Anschaffungskosten sind für viele Familien trotz geringerer Betriebskosten schwer finanzierbar.',
          ar: 'التكلفة الأولية المرتفعة للشراء تصعب على كثير من الأسر رغم انخفاض تكاليف التشغيل.',
        },
        {
          de: 'Ladeinfrastruktur, lange Ladezeiten und die umweltfreundliche Herstellung bzw. das Recycling von Akkus bleiben Herausforderungen.',
          ar: 'البنية التحتية للشحن ووقت الشحن وتصنيع وإعادة تدوير البطاريات لا تزال تمثل تحديات.',
        },
        {
          de: 'Leise Fahrzeuge können von Fußgängern und Radfahrern leichter überhört werden.',
          ar: 'المركبات الهادئة قد لا ينتبه لها المشاة وراكبو الدراجات بسهولة.',
        },
      ],
      opinionPhrases: [
        {
          de: 'Ich bin davon überzeugt, dass Elektroautos ein wichtiger Schritt sind, aber nur in Kombination mit Ökostrom und gutem Nahverkehr.',
          ar: 'أنا مقتنع بأن السيارات الكهربائية خطوة مهمة، لكن فقط مع الكهرباء النظيفة وتطوير النقل العام.',
        },
        {
          de: 'Solange Ladestationen auf dem Land noch rar sind, zögern viele Autofahrer verständlicherweise vor dem Umstieg.',
          ar: 'طالما بقيت محطات الشحن نادرة في الأرياف فمن المفهوم تردد كثير من السائقين في التحول.',
        },
        {
          de: 'Staatliche Förderung für günstigere Modelle und ein flächendeckendes Schnellladenetz wären aus meiner Sicht die beste Lösung.',
          ar: 'الدعم الحكومي للنماذج الاقتصادية وتوسيع شبكة الشحن السريع هما الحل الأفضل في رأيي.',
        },
      ],
      solutionIdeas: [
        {
          de: 'Am wirkungsvollsten kombinieren wir beide Ansätze: eine Online-Crowdfunding-Kampagne für Materialkosten und ein Freiwilligen-Wochenende.',
          ar: 'الأكثر فاعلية دمج الفكرتين: حملة تمويل جماعي عبر الإنترنت لتغطية المواد، مع عطلة نهاية أسبوع تطوعية.',
        },
        {
          de: 'Wir fragen lokale Baumärkte und Handwerksbetriebe nach Farb- und Werkzeugspenden sowie fachlicher Anleitung.',
          ar: 'نتواصل مع متاجر مواد البناء والحرفيين المحليين للتبرع بالطلاء والأدوات وتقديم الإشراف الفني.',
        },
        {
          de: 'Durch ein kleines Benefizkonzert und Berichte in der Lokalzeitung machen wir das Projekt in der ganzen Stadt bekannt.',
          ar: 'عبر حفل خيري بسيط وتغطية في الصحيفة المحلية نُعرّف المدينة بأكملها بالمشروع.',
        },
      ],
    },
  },
  {
    id: 'b2-muendlich-t23-12',
    number: 12,
    numberLabel: '12',
    title: 'Gesund durch leben?',
    titleAr: 'الصحة عبر الضحك والحياة الإيجابية؟',
    categoryDe: 'Gesundheit',
    categoryAr: 'الصحة',
    isFreeForGuests: false,
    teil2: {
      instructionDe: TELC_B2_MUENDLICH_T2_INSTRUCTION_DE,
      articleParagraphs: [
        'Zwei Nachbarinnen unterhalten sich. Die eine sagt: „Ich konnte die ganze Nacht vor Zahnschmerzen nicht schlafen.“ Daraufhin erwidert die andere: „Das kann mir nicht passieren. Ich und meine Zähne schlafen getrennt.“',
        'Ganz ehrlich, wann haben Sie das letzte Mal gelacht? Vor zehn Minuten? Heute noch gar nicht? Gestern Abend, als Sie Ihr Kind ins Bett gebracht haben? Kinder lachen öfter als Erwachsene – bis zu 400 Mal am Tag. Erwachsene hingegen nur etwa 15 Mal am Tag. Lachforscher haben das herausgefunden. In Kinderkrankenhäusern wird Lachen sogar therapeutisch eingesetzt. Bei schmerzhaften Behandlungen sind manchmal Clowns anwesend. Wer lacht, hat weniger Angst, verkrampft nicht so sehr und empfindet dadurch weniger Schmerzen.',
        'Eine Minute Lachen soll so erfrischend sein wie 45 Minuten Entspannungstraining. Beim Lachen werden etwa 80 Muskeln aktiviert. In stressigen Situationen kann Lachen dazu beitragen, den Körper in einen positiven Zustand zu versetzen. Aber warum verkümmert im Laufe unseres Lebens der wichtigste Lachmuskel? Sind wir zu ernst oder ist es das Leben selbst? „Spaß beiseite“ scheint eine der beliebtesten Redewendungen der Deutschen zu sein. Interkulturelle Unterschiede zeigen sich auch beim Lachen. Nicht alle Kulturen lachen gleich viel und nicht über dieselben Dinge.',
        'Das Lachen ist nicht immer und für jeden lustig. Innerhalb einer Gemeinschaft stärkt es das Gemeinschaftsgefühl, während es bei denen, die nicht dazugehören, das Gefühl des Ausgeschlossenseins verstärken kann. Auch kann es zur Waffe werden, wenn es auf Kosten anderer verwendet wird. Lachen kann aus der Sicht des Verlachten demütigend und verletzend sein und ist dann keineswegs erheiternd.',
      ],
    },
    teil3: {
      titleDe: 'Straßenfest mit allen Nachbarn organisieren',
      titleAr: 'تنظيم حفل شارع صيفي مع جميع الجيران',
      promptDe:
        'In vielen deutschen Städten finden im Sommer Straßenfeste statt. Oft werden diese Feste von allen Nachbarn einer Straße organisiert, auch wenn sie sich nicht oder nur wenig kennen. Es werden Bänke und Tische aufgestellt, und alle Nachbarn feiern gemeinsam bei selbstgemachtem Essen, Musik und Spielen für die Kinder. Ein solches Straßenfest kann von morgens bis abends oder auch nur ein paar Stunden dauern. Sie finden diese Idee großartig und möchten auch in Ihrer Straße ein Fest mit allen Nachbarn organisieren. Sammeln Sie Ideen für das Fest und teilen Sie die Aufgaben untereinander auf. Sie haben insgesamt 6 Minuten Zeit.',
    },
    help: {
      proArguments: [
        {
          de: 'Lachen baut Stresshormone ab, aktiviert rund 80 Muskeln und lindert nachweislich Angst sowie Schmerzempfinden.',
          ar: 'يخفض الضحك هرمونات التوتر وينشط نحو 80 عضلة ويخفف القلق والشعور بالألم.',
        },
        {
          de: 'Gemeinsamer Humor stärkt das Miteinander in Familien, Freundeskreisen und sogar am Arbeitsplatz.',
          ar: 'الفكاهة المشتركة تقوّي الروابط داخل الأسرة والأصدقاء وحتى في بيئة العمل.',
        },
        {
          de: 'Klinikclowns zeigen eindrucksvoll, wie heilsam Lachen für kranke Kinder sein kann.',
          ar: 'يُظهر مهرّجو المستشفيات بشكل مؤثر كيف يمكن للضحك أن يساعد في شفاء الأطفال المرضى.',
        },
      ],
      contraArguments: [
        {
          de: 'Lachen auf Kosten anderer (Auslachen oder Spott) ist verletzend und fördert Ausgrenzung statt Gemeinschaft.',
          ar: 'الضحك على حساب الآخرين (السخرية) مؤذٍ ويعزز الإقصاء بدلاً من الألفة.',
        },
        {
          de: 'Humor ist stark kulturabhängig, sodass Witze in internationalen Gruppen leicht missverstanden werden können.',
          ar: 'الحس الفكاهي يرتبط بالثقافة، لذا قد يُساء فهم النكات بسهولة في المجموعات متعددة الثقافات.',
        },
        {
          de: 'Lachen ersetzt bei ernsthaften Erkrankungen keine medizinische Behandlung, sondern kann sie nur ergänzen.',
          ar: 'الضحك لا يغني عن العلاج الطبي في الأمراض الجدية، بل يكمله فقط.',
        },
      ],
      opinionPhrases: [
        {
          de: 'Der Unterschied zwischen 400-mal bei Kindern und nur 15-mal bei Erwachsenen hat mich wirklich erstaunt.',
          ar: 'أدهشني حقاً الفرق بين 400 مرة ضحك يومياً عند الأطفال و15 مرة فقط لدى البالغين.',
        },
        {
          de: 'Meiner Meinung nach sollten wir im hektischen Alltag wieder bewusster über uns selbst lachen können.',
          ar: 'في رأيي ينبغي أن نستعيد القدرة على الضحك وتخفيف التوتر في حياتنا اليومية المزدحمة.',
        },
        {
          de: 'Wichtig finde ich die Unterscheidung im Text: Miteinander lachen verbindet, aber über jemanden lachen verletzt.',
          ar: 'أجد التمييز في النص مهماً جداً: الضحك مع الآخرين يقرّب، أما الضحك على الآخرين فيؤذي.',
        },
      ],
      solutionIdeas: [
        {
          de: 'Wir holen zuerst die Genehmigung der Stadt für eine Straßensperrung ein und verteilen Einladungen mit Rückmeldezettel an alle Häuser.',
          ar: 'نحصل أولاً على تصريح البلدية لإغلاق الشارع مؤقتاً ونوزع دعوات مع استمارة مشاركة على جميع المنازل.',
        },
        {
          de: 'Jede Familie steuert ein Gericht für das lange Nachbarschaftsbuffet bei; wir organisieren Biertischgarnituren und eine Musik-Playlist.',
          ar: 'تشارك كل عائلة بطبق في بوفيه الجيران الطويل، بينما نوفر نحن الطاولات والمقاعد وقائمة الموسيقى.',
        },
        {
          de: 'Ich übernehme die Kinderspiele (Sackhüpfen, Malstation) und die Dekoration, und du koordinierst Getränke sowie die Aufräumhelfer.',
          ar: 'أتولى أنا ألعاب الأطفال والزينة، وتنسق أنت المشروبات وفريق التنظيف بعد الحفل.',
        },
      ],
    },
  },
];
