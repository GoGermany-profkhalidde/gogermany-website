import type { TelcB2MuendlichT23Topic } from '../types/telcB2MuendlichT23';
import { TELC_B2_MUENDLICH_T2_INSTRUCTION_DE } from '../utils/telcB2MuendlichT23Logic';

export const TELC_B2_MUENDLICH_T23_PART2: TelcB2MuendlichT23Topic[] = [
  {
    id: 'b2-muendlich-t23-13',
    number: 13,
    numberLabel: '13',
    title: 'Selbst gekocht schmeckt es am besten',
    titleAr: 'الطعام المطبوخ في المنزل هو الألذ دائماً',
    categoryDe: 'Gesundheit',
    categoryAr: 'الصحة',
    isFreeForGuests: false,
    teil2: {
      instructionDe: TELC_B2_MUENDLICH_T2_INSTRUCTION_DE,
      articleParagraphs: [
        'Kochen am eigenen Herd liegt im Trend: „Selbst gekocht schmeckt besser, und ich weiß, was drin ist.“ Dieser Meinung sind immerhin 84 Prozent aller Deutschen, wie eine Befragung der Gesellschaft für Konsumforschung (GfK) ergab. Das ist jedoch nur einer der Gründe, warum das Selber-Kochen viel Zukunftspotenzial hat.',
        'Warum also noch selbst kochen, wenn doch Fertiggerichte, Fast Food und Essen außer Haus die bequemere Lösung für die tägliche Nahrungsfrage versprechen? Weil schnelles Essen oft mit Einbußen beim Geschmack und der Qualität verbunden ist. Die vielen Vorteile des Selbstkochens liegen auf der Hand. Man weiß, was im Essen drin ist. Beim Einkauf von Zutaten wie Obst, Gemüse und Kartoffeln im Supermarkt, auf dem Wochenmarkt oder beim Erzeuger bleiben Konservierungsstoffe und Zusatzstoffe weitgehend ausgeschlossen. Selbstgekochtes steht für eine weitgehend natürliche Ernährung ohne unerwünschte Fremd- oder Hilfsstoffe.',
        'Gesundheit und Geschmack lassen sich am besten vereinen, wenn man selbst kocht. So hat man die Kontrolle über die eigenen Ernährungsgewohnheiten. Wer mit ernährungsbedingten Einschränkungen zu kämpfen hat, wie Lebensmittelallergien oder andere Unverträglichkeiten, kann bestimmte Risiko-Lebensmittel oder Inhaltsstoffe am eigenen Herd am leichtesten vermeiden.',
        'Selbst-Kochen bringt Qualität und Frische auf den Tisch. Wer regelmäßig kocht, entwickelt schnell einen Blick für Frische und Qualität. Durch bewussten Einkauf lernt man, Frisches und Knackiges zu erkennen.',
      ],
    },
    teil3: {
      titleDe: 'Sportveranstaltung für Kinder planen',
      titleAr: 'التخطيط لفعالية رياضية للأطفال في المدينة',
      promptDe:
        'In Ihrer Stadt möchten Sie bei der Planung helfen. Überlegen Sie, was Sie tun können. Sie planen eine Sportveranstaltung für Kinder. Denken Sie gemeinsam darüber nach, was Sie organisieren können.',
    },
    help: {
      proArguments: [
        {
          de: 'Wer selbst kocht, kontrolliert alle Zutaten und vermeidet unnötigen Zucker, Fett und Konservierungsstoffe.',
          ar: 'من يطبخ بنفسه يتحكم في جميع المكونات ويتجنب السكر والدهون والمواد الحافظة الزائدة.',
        },
        {
          de: 'Selbstgekochtes ist meist deutlich günstiger als tägliches Essen im Restaurant oder Bestellen.',
          ar: 'الطبخ المنزلي أوفر بكثير عادة من تناول الطعام يومياً في المطاعم أو طلب الوجبات.',
        },
        {
          de: 'Für Menschen mit Allergien oder Unverträglichkeiten bietet die eigene Küche maximale Sicherheit.',
          ar: 'بالنسبة لمن يعانون من حساسية غذائية يوفر المطبخ المنزلي أقصى درجات الأمان.',
        },
      ],
      contraArguments: [
        {
          de: 'Nach einem langen Arbeitstag fehlen vielen Berufstätigen Zeit und Energie zum Einkaufen, Kochen und Abwaschen.',
          ar: 'بعد يوم عمل طويل يفتقر كثير من الموظفين إلى الوقت والطاقة للتسوق والطبخ والتنظيف.',
        },
        {
          de: 'Für Single-Haushalte ist das Einkaufen kleiner Mengen frischer Zutaten manchmal unpraktisch oder führt zu Lebensmittelresten.',
          ar: 'للمقيمين بمفردهم قد يكون شراء كميات صغيرة من المكونات الطازجة غير عملي أو يسبب هدر الطعام.',
        },
        {
          de: 'Nicht jeder besitzt gute Kochkenntnisse, sodass Kochen anfangs als anstrengend empfunden werden kann.',
          ar: 'ليس لدى الجميع مهارات طبخ جيدة، مما يجعل الطهي يبدو متعباً في البداية.',
        },
      ],
      opinionPhrases: [
        {
          de: 'Ich kann dem Ergebnis der Umfrage voll zustimmen: Selbstgekochtes schmeckt einfach frischer und persönlicher.',
          ar: 'أتفق تماماً مع نتيجة الاستطلاع: الطعام المنزلي أطيب وأكثر طزاجة وخصوصية.',
        },
        {
          de: 'Um im stressigen Alltag Zeit zu sparen, finde ich Vorkochen für zwei oder drei Tage eine sehr praktische Lösung.',
          ar: 'لتوفير الوقت في الأيام المزدحمة أجد الطبخ المسبق ليومين أو ثلاثة حلاً عملياً للغاية.',
        },
        {
          de: 'Außerdem ist gemeinsames Kochen mit Familie oder Freunden eine schöne soziale Aktivität.',
          ar: 'كما أن الطبخ المشترك مع العائلة أو الأصدقاء نشاط اجتماعي جميل.',
        },
      ],
      solutionIdeas: [
        {
          de: 'Wir planen verschiedene kindgerechte Stationen ohne Leistungsdruck: Staffellauf, Fußball-Parcours, Seilspringen und Hindernisbahn.',
          ar: 'نخطط لمحطات رياضية مناسبة للأطفال دون ضغط تنافسي: سباق تتابع ومضمار كرة قدم ونط الحبل وتجاوز الحواجز.',
        },
        {
          de: 'Für Sicherheit und Energie sorgen wir mit Sanitätern, Wasser- und Obststationen sowie schattigen Pausenplätzen.',
          ar: 'نضمن السلامة والطاقة عبر وجود مسعفين ومحطات ماء وفواكه وأماكن استراحة مظللة.',
        },
        {
          de: 'Jedes teilnehmende Kind erhält am Ende eine kleine Urkunde oder Medaille als Motivation.',
          ar: 'يحصل كل طفل مشارك في النهاية على شهادة مشاركة أو ميدالية صغيرة لتحفيزه.',
        },
      ],
    },
  },
  {
    id: 'b2-muendlich-t23-14',
    number: 14,
    numberLabel: '14',
    title: 'Wahlen schon mit 16?',
    titleAr: 'الانتخاب بدءاً من سن السادسة عشرة؟',
    categoryDe: 'Gesellschaft',
    categoryAr: 'المجتمع',
    isFreeForGuests: false,
    teil2: {
      instructionDe: TELC_B2_MUENDLICH_T2_INSTRUCTION_DE,
      articleParagraphs: [
        'Das Wahlalter, wer wahlberechtigt sein sollte, unterliegt Schwankungen und Veränderungen. Die Auffassung darüber, ab wann Personen an allen Wahlen in Deutschland teilnehmen dürfen, ist nicht unveränderbar. In letzter Zeit wird immer häufiger darüber diskutiert, ob Jugendliche ab 16 Jahren an allen Wahlen teilnehmen sollten. Das aktuelle Wahlalter liegt größtenteils noch bei 18 Jahren, obwohl in einigen Bundesländern wie beispielsweise Bremen bereits das Wahlalter generell auf 16 Jahre gesenkt wurde. Was spricht für das Wählen mit 16?',
        'Zunächst sprechen einige Argumente für eine Absenkung des Wahlalters. Die Senkung könnte dazu führen, dass staatliche Institutionen besser von Jugendlichen anerkannt werden, da diese dann in ihren eigenen Stadt- oder Gemeindeverwaltungen sowie in Regierungen auf allen Ebenen mitwirken könnten. Zudem zeigen Jugendliche ein starkes politisches Interesse und Engagement. Aktuell können sie dieses Engagement und Interesse nur außerhalb der parlamentarischen Arena ausleben. Mit dem Wahlrecht hätten Jugendliche mehr Möglichkeiten, ihre Interessen auszudrücken und sich politisch zu engagieren. Auch würden die Interessen von Jugendlichen stärker wahrgenommen, wenn sie wahlberechtigt wären.',
        'Das Jugendwahlrecht würde die Politik dazu zwingen, langfristige Entscheidungen für die Zukunft zu treffen. Hinzu kommt: Da politische Entscheidungen meist unumkehrbar sind, könnten heutige Jugendliche als Erwachsene die Konsequenzen jener Entscheidungen, an denen sie nicht teilhaben konnten, erleben. Dies widerspricht dem demokratischen Prinzip, wonach jene, die von Regelungen betroffen sind, auch daran teilhaben und mitbestimmen können müssen.',
        'Es wird auch argumentiert, dass Jugendliche sich zwar für Politik interessieren, jedoch dazu neigen könnten, Extrempositionen einzunehmen. Diese Extreme könnten zu einer ungleichen und destabilisierenden politischen Landschaft führen und möglicherweise zu einer Radikalisierung des politischen Systems. Sollte das Wahlalter daher besser bei 18 Jahren bleiben?',
      ],
    },
    teil3: {
      titleDe: 'Infotag zum Thema Neue Medien planen',
      titleAr: 'التخطيط ليوم توعوي حول الإعلام الجديد في معهد تعليمي',
      promptDe:
        'An einem Bildungsinstitut in Ihrer Stadt soll ein Infotag zum Thema Neue Medien, wie Internet, Handys/Smartphones und mehr, stattfinden. Sie sollen bei der Planung helfen. Überlegen Sie, was Sie tun können. Denken Sie beispielsweise an Informationsmaterial oder Poster, Vorträge/Präsentationen, aber auch an Werbung für den Infotag.',
    },
    help: {
      proArguments: [
        {
          de: 'Zukunftsfragen wie Klima, Bildung und Digitalisierung betreffen Jugendliche am längsten – sie sollten mitbestimmen dürfen.',
          ar: 'قضايا المستقبل كالمناخ والتعليم والرقمنة تمس الشباب لأطول فترة، لذا يحق لهم المشاركة في القرار.',
        },
        {
          de: 'Wer mit 16 bereits eine Ausbildung beginnt und Steuern zahlt, sollte auch politisch mitentscheiden können.',
          ar: 'من يبدأ تدريباً مهنياً ويدفع الضرائب في سن 16 ينبغي أن يملك حق المشاركة السياسية.',
        },
        {
          de: 'Ein frühes Wahlrecht fördert demokratisches Verantwortungsbewusstsein und bindet junge Menschen stärker an die Gesellschaft.',
          ar: 'حق الانتخاب المبكر يعزز الوعي الديمقراطي والمسؤولية ويربط الشباب بالمجتمع.',
        },
      ],
      contraArguments: [
        {
          de: 'Viele 16-Jährige sind politisch noch unsicher oder lassen sich stark von Eltern, Freunden oder sozialen Medien beeinflussen.',
          ar: 'كثير من أبناء السادسة عشرة لا يزالون غير متأكدين سياسياً أو يتأثرون بشدة بالوالدين ووسائل التواصل.',
        },
        {
          de: 'Die Volljährigkeit mit vollen Rechten und Pflichten beginnt in Deutschland erst mit 18 Jahren.',
          ar: 'سن الرشد القانوني بكامل الحقوق والواجبات يبدأ في ألمانيا عند الثامنة عشرة.',
        },
        {
          de: 'Es besteht die Sorge vor Protestwahlen oder Anfälligkeit für vereinfachende Extrempositionen.',
          ar: 'هناك مخاوف من التصويت الاحتجاجي أو التأثر بالشعارات المتطرفة المبسطة.',
        },
      ],
      opinionPhrases: [
        {
          de: 'Meiner Ansicht nach ist das Wählen ab 16 auf kommunaler Ebene ein sehr sinnvoller erster Schritt.',
          ar: 'في رأيي، الانتخاب من سن 16 على المستوى المحلي خطوة أولى منطقية جداً.',
        },
        {
          de: 'Entscheidend ist jedoch, dass die Schulen zuvor gründliche und neutrale politische Bildung vermitteln.',
          ar: 'لكن الأهم أن تقدم المدارس قبل ذلك تربية سياسية شاملة ومحايدة.',
        },
        {
          de: 'Auch Erwachsene informieren sich nicht immer perfekt – Alter allein garantiert noch keine kluge Wahlentscheidung.',
          ar: 'حتى البالغون لا يطّلعون دائماً بدقة، فالعمر وحده لا يضمن قراراً انتخابياً صائباً.',
        },
      ],
      solutionIdeas: [
        {
          de: 'Wir planen Workshops zu Datenschutz, Fake News und gesunder Smartphone-Nutzung für verschiedene Altersgruppen.',
          ar: 'نخطط لورش عمل حول حماية البيانات والأخبار الزائفة والاستخدام الصحي للهواتف الذكية لمختلف الأعمار.',
        },
        {
          de: 'Dazu erstellen wir anschauliche Infoposter, Checklisten zum Mitnehmen und eine kleine Ausstellung neuer Lern-Apps.',
          ar: 'نصمم أيضاً ملصقات توضيحية وقوائم نصائح للتوزيع ومعرضاً صغيراً لأحدث تطبيقات التعلم.',
        },
        {
          de: 'Für die Werbung nutzen wir Social Media, das Stadtportal und Flyer an Schulen und Volkshochschulen.',
          ar: 'للترويج نستخدم وسائل التواصل الاجتماعي وبوابة المدينة ومنشورات في المدارس ومعاهد التعليم.',
        },
      ],
    },
  },
  {
    id: 'b2-muendlich-t23-15',
    number: 15,
    numberLabel: '15',
    title: 'Teilzeitarbeit auch für Männer?',
    titleAr: 'العمل بدوام جزئي للرجال أيضاً؟',
    categoryDe: 'Arbeit & Wirtschaft',
    categoryAr: 'العمل والاقتصاد',
    isFreeForGuests: false,
    teil2: {
      instructionDe: TELC_B2_MUENDLICH_T2_INSTRUCTION_DE,
      articleParagraphs: [
        'Teilzeitjobs machen Männer krank. Zu diesem Ergebnis kam jüngst eine Krankenkassen-Studie, der zufolge Teilzeitarbeiter mit 20 Stunden wöchentlicher Arbeitszeit häufiger depressiv werden und mehr Psychopharmaka einnehmen als Männer mit Vollzeitjobs. Ist es also unklug von Unternehmen, Männer in Teilzeitarbeit anzustellen? Durchaus nicht, denn aus Sicht der Unternehmen sprechen eine Reihe von Argumenten dafür, auch Männern halbe Arbeitsstellen anzubieten. Die meisten Teilzeitarbeitenden kümmern sich während der Zeit, die sie nicht am Arbeitsplatz verbringen, um ihre Kinder. Erfahrungen in diesem Bereich äußern sich nach Meinung vieler Experten in besonderen Fähigkeiten, die dem Unternehmen zugutekommen: Organisationstalent, Flexibilität oder die Fähigkeit zur raschen und unkomplizierten Problemlösung.',
        'Wenn Arbeitnehmer weniger Zeit für bestimmte Aufgaben zur Verfügung haben, nutzen sie diese oft viel effizienter, indem sie konzentrierter arbeiten und weniger Leerläufe haben. Dadurch steigt auch die Zufriedenheit mit der eigenen Leistung, was sich wiederum positiv auf das Arbeitsumfeld auswirken kann. Günstig ist für ein Unternehmen unter Umständen auch die Arbeitsplatzteilung, bei der zwei oder mehr Mitarbeiter einen Aufgabenbereich untereinander aufteilen. Damit wird ein spezifisches Know-how geteilt, und das Wissen in diesem bestimmten Bereich bleibt auch dann erhalten, wenn einer der Beteiligten aus dem Unternehmen ausscheidet. Urlaubs- oder Krankheitsfälle sind leichter zu bewältigen, wenn immer eine kompetente Kraft bereitsteht.',
        'Teilzeitarbeit ist freilich mit erhöhten Sozialversicherungskosten und einem zusätzlichen Verwaltungsaufwand in der Personalabteilung verbunden. Auch die Ausgaben für die Weiterbildung der Mitarbeiter steigen mit der Zahl der Beschäftigten. Unternehmen haben jedoch eine ganze Reihe von Vorteilen durch Teilzeitarbeit, die sich langfristig positiv auswirken können. Weniger Stress und mehr Zeit für die Familie sollten Männer selbst anerkennen und sich von klassischen Rollenbildern verabschieden, kommen die Studienleiter zu dem Schluss. Ihre Selbstbestätigung sollte nicht nur aus klassischen Rollenbildern bezogen werden.',
      ],
    },
    teil3: {
      titleDe: 'Tipps für ein wichtiges Vorstellungsgespräch',
      titleAr: 'جمع نصائح لصديق لديه مقابلة عمل مهمة',
      promptDe:
        'Dein Freund hat ein wichtiges Vorstellungsgespräch. Überlegt zusammen, welche Tipps ihr ihm für einen guten Eindruck geben könnt. Achtet auf die Körpersprache: Augenkontakt, aufrechte Haltung und ein fester Händedruck vermitteln Selbstvertrauen. Wichtig ist auch eine klare und ruhige Sprechweise sowie die Bereitschaft, Fragen zu stellen. Positivität zählt: Eine optimistische Einstellung kann einen guten Eindruck hinterlassen.',
    },
    help: {
      proArguments: [
        {
          de: 'Teilzeitarbeit ermöglicht Vätern mehr Zeit für ihre Kinder und eine fairere Aufteilung von Beruf und Familie.',
          ar: 'يتيح الدوام الجزئي للآباء وقتاً أكبر لأطفالهم وتوزيعاً أكثر عدلاً بين العمل والأسرة.',
        },
        {
          de: 'Unternehmen profitieren von höherer Konzentration, Flexibilität und Wissensteilung durch Jobsharing.',
          ar: 'تستفيد الشركات من تركيز أعلى ومرونة وتبادل للمعرفة عبر تقاسم الوظيفة.',
        },
        {
          de: 'Weniger Arbeitsstress fördert langfristig Gesundheit, Motivation und Gleichberechtigung im Job.',
          ar: 'يقلل تخفيف ضغط العمل من الإرهاق ويعزز الصحة والدافعية والمساواة المهنية على المدى الطويل.',
        },
      ],
      contraArguments: [
        {
          de: 'Ein geringeres Gehalt reicht für viele Familien finanziell kaum aus, und spätere Rentenansprüche sinken.',
          ar: 'الراتب الأقل قد لا يكفي مالياً لكثير من الأسر كما يقلل قيمة المعاش التقاعدي مستقبلاً.',
        },
        {
          de: 'Traditionelle Rollenbilder und Vorurteile im Betrieb können die Karrierechancen von Männern in Teilzeit bremsen.',
          ar: 'الأدوار التقليدية والأحكام المسبقة في الشركات قد تعيق فرص الترقية للرجال العاملين بدوام جزئي.',
        },
        {
          de: 'Für Arbeitgeber steigen organisatorischer Aufwand, Abstimmungsbedarf und Weiterbildungskosten.',
          ar: 'تزداد على أصحاب العمل أعباء التنسيق والإدارة وتكاليف التدريب.',
        },
      ],
      opinionPhrases: [
        {
          de: 'Ich finde es hervorragend, wenn Männer genauso selbstverständlich in Teilzeit arbeiten können wie Frauen.',
          ar: 'أرى أنه من الرائع أن يتمكن الرجال من العمل بدوام جزئي بكل طبيعية تماماً مثل النساء.',
        },
        {
          de: 'Die Depressionen aus der Studie hängen meiner Meinung nach oft mit unfreiwilliger Teilzeit und sozialem Druck zusammen.',
          ar: 'الاكتئاب المذكور في الدراسة يرتبط في رأيي غالباً بالدوام الجزئي القسري والضغط الاجتماعي.',
        },
        {
          de: 'Flexible Arbeitsmodelle wie 30-Stunden-Wochen für beide Elternteile wären für viele Familien ideal.',
          ar: 'النماذج المرنة مثل 30 ساعة أسبوعياً لكل من الوالدين تُعد مثالية لكثير من الأسر.',
        },
      ],
      solutionIdeas: [
        {
          de: 'Wir raten ihm, sich gründlich über das Unternehmen zu informieren und seine Stärken an konkreten Beispielen zu üben.',
          ar: 'ننصحه بالبحث الجيد عن الشركة والتدرب على عرض نقاط قوته بأمثلة عملية.',
        },
        {
          de: 'Außerdem machen wir zusammen ein kleines Rollenspiel: Begrüßung, Augenkontakt, ruhige Stimme und eigene Rückfragen am Ende.',
          ar: 'كما نجري معه محاكاة عملية: التحية والتواصل البصري ونبرة الصوت الهادئة والأسئلة الذكية في الختام.',
        },
        {
          de: 'Er sollte passende Kleidung wählen, 10 Minuten früher da sein und alle Bewerbungsunterlagen ordentlich mitbringen.',
          ar: 'ينبغي أن يختار ملابس مناسبة ويصل قبل الموعد بـ 10 دقائق ويحضر ملف أوراقه مرتباً.',
        },
      ],
    },
  },
  {
    id: 'b2-muendlich-t23-16',
    number: 16,
    numberLabel: '16',
    title: 'Arbeiten bis 75 - eine utopische Vorstellung?',
    titleAr: 'العمل حتى سن 75 – فكرة خيالية؟',
    categoryDe: 'Arbeit & Wirtschaft',
    categoryAr: 'العمل والاقتصاد',
    isFreeForGuests: false,
    teil2: {
      instructionDe: TELC_B2_MUENDLICH_T2_INSTRUCTION_DE,
      articleParagraphs: [
        'Das Rentensystem in seiner aktuellen Form ist auf Dauer nicht finanzierbar. Doch ist Arbeiten bis 75 die Lösung?',
        'In der Debatte um das Renteneintrittsalter wird stets darauf hingewiesen, dass in Deutschland wie auch im übrigen Europa die Rente im Durchschnitt deutlich vor dem gesetzlichen Rentenalter angetreten wird. Einige argumentieren, dass es nicht notwendig sei, das Rentenalter zu erhöhen; es würde reichen, es tatsächlich einzuhalten. Dem kann man entgegenhalten, dass das Pensionssystem vor 100 Jahren eingeführt wurde und dringend angepasst werden muss. Die Lebenserwartung ist seit den 1970er Jahren von 70 auf 81 Jahre angestiegen, und der Rentenzeitraum hat sich von damals 13 auf nun 23 Jahre verlängert. Diese veränderten Gegebenheiten sollten berücksichtigt werden.',
        'Schon jetzt haben ältere Arbeitnehmer Schwierigkeiten, eine Beschäftigung zu finden. Spätestens ab 50 Jahren gelten Arbeitslose oft als kaum vermittelbar. Zudem können nicht alle Menschen bis ins hohe Alter arbeiten. Daher empfehlen viele Experten, das Renteneintrittsalter flexibler zu gestalten. Die Menschen sollen selbst entscheiden können, wann sie in Rente gehen, und dies mit entsprechenden Zuschlägen oder Abschlägen. Auf diese Weise könnten Menschen eher dazu motiviert werden, länger zu arbeiten, im Vergleich zu Modellen, die nur die Zahl der Frührentner und Arbeitslosen erhöhen.',
        'Skeptiker bezweifeln, dass eine Flexibilisierung die Lösung sein kann. Bei einer Nichtanpassung des gesetzlichen Rentenantrittsalters an die Lebenserwartung würden dem Staat Milliarden fehlen. Außerdem müsste das Renteneintrittsalter von Frauen an das der Männer angeglichen werden, um ihnen die Chance zu geben, beruflich Karriere zu machen und dennoch eine Familie zu haben. Eine längere Arbeitszeit für Frauen könnte die Geschlechterungleichheit verringern. Ein späterer Renteneintritt könnte auch das Auftreten eines Rentenschocks mindern. Erfahrene Personen könnten ihr Wissen an die jüngere Generation weitergeben und sich noch produktiv einbringen.',
      ],
    },
    teil3: {
      titleDe: 'Einem Freund beim Umzug in eine andere Stadt helfen',
      titleAr: 'مساعدة صديق في الانتقال إلى مدينة أخرى',
      promptDe:
        'Ihr Freund möchte in eine andere Stadt umziehen und Sie wollen beim Umzug helfen. Überlegen Sie, wie Sie helfen können, und machen Sie Ihrem Partner/Ihrer Partnerin Vorschläge.',
    },
    help: {
      proArguments: [
        {
          de: 'Da die Lebenserwartung stark gestiegen ist, entlastet längeres Arbeiten die Rentenkassen spürbar.',
          ar: 'بسبب ارتفاع متوسط العمر المتوقع، يخفف العمل لفترة أطول العبء المالي عن صناديق التقاعد.',
        },
        {
          de: 'Ältere Fachkräfte besitzen wertvolle Erfahrung und können jüngere Kollegen gezielt einarbeiten.',
          ar: 'يمتلك الموظفون الأكبر سناً خبرة قيّمة ويمكنهم تدريب الزملاء الشباب.',
        },
        {
          de: 'Wer gesund ist und gern arbeitet, bleibt durch eine sinnvolle Aufgabe geistig fit und sozial eingebunden.',
          ar: 'من يتمتع بصحة جيدة ويحب عمله يبقى نشيطاً ذهنياً ومنخرطاً اجتماعياً.',
        },
      ],
      contraArguments: [
        {
          de: 'In körperlich harten Berufen wie Pflege, Handwerk oder Bau ist Arbeiten bis 75 gesundheitlich unmöglich.',
          ar: 'في المهن الشاقة بدنياً كالتمريض والحرف والبناء يستحيل العمل صحياً حتى سن 75.',
        },
        {
          de: 'Schon heute finden Arbeitslose ab 50 kaum neue Stellen – ein höheres Rentenalter führt oft zu Rentenkürzungen.',
          ar: 'يجد العاطلون فوق سن الخمسين صعوبة في التوظيف أصلاً، ورفع سن التقاعد يعني عملياً خفض المعاش.',
        },
        {
          de: 'Menschen sollten nach Jahrzehnten harter Arbeit noch gesunde Jahre für Familie und Hobbys genießen dürfen.',
          ar: 'يستحق الإنسان بعد عقود من العمل الشاق سنوات صحية يستمتع فيها مع عائلته وهواياته.',
        },
      ],
      opinionPhrases: [
        {
          de: 'Eine pauschale Pflicht bis 75 lehne ich ab, aber ein flexibles Rentenmodell halte ich für sehr vernünftig.',
          ar: 'أرفض الإلزام العام بالعمل حتى 75، لكنني أرى النموذج التقاعدي المرن فكرة معقولة جداً.',
        },
        {
          de: 'Meiner Meinung nach muss stark zwischen körperlicher Schwerstarbeit und Bürotätigkeiten unterschieden werden.',
          ar: 'برأيي يجب التمييز بوضوح بين الأعمال البدنية الشاقة والأعمال المكتبية.',
        },
        {
          de: 'Wer freiwillig länger arbeiten möchte, sollte dafür attraktive Teilzeitmodelle und Steuervorteile bekommen.',
          ar: 'من يرغب طوعاً في العمل لفترة أطول ينبغي أن يحصل على دوام جزئي مرن ومزايا ضريبية.',
        },
      ],
      solutionIdeas: [
        {
          de: 'Wir können schon eine Woche vorher beim Aussortieren, Kartonpacken und Beschriften der Kisten helfen.',
          ar: 'يمكننا المساعدة قبل أسبوع في فرز الأغراض وتعبئة الكراتين وكتابة محتوياتها.',
        },
        {
          de: 'Ich vergleiche Preise für einen Transporter und organisiere Tragegurte, während du noch zwei Freunde zum Möbeltragen fragst.',
          ar: 'سأقارن أسعار استئجار شاحنة نقل وأحضر أدوات الحمل، بينما تسأل أنت صديقين آخرين للمساعدة في نقل الأثاث.',
        },
        {
          de: 'Am Umzugstag kümmern wir uns um Verpflegung für alle Helfer und helfen beim Aufbauen der wichtigsten Möbel in der neuen Wohnung.',
          ar: 'في يوم الانتقال نوفر الطعام والمشروبات للمساعدين ونساعد في تركيب الأثاث الأساسي في الشقة الجديدة.',
        },
      ],
    },
  },
  {
    id: 'b2-muendlich-t23-17',
    number: 17,
    numberLabel: '17',
    title: 'Die Schuluniform: Pro und Kontra',
    titleAr: 'الزي المدرسي الموحّد: مع أم ضد',
    categoryDe: 'Bildung & Medien',
    categoryAr: 'التعليم والإعلام',
    isFreeForGuests: false,
    teil2: {
      instructionDe: TELC_B2_MUENDLICH_T2_INSTRUCTION_DE,
      articleParagraphs: [
        'Der Gruppenzwang unter Jugendlichen ist ein Problem, gegen das man mit allen möglichen Mitteln ankämpft. Wer nicht die richtige Kleidung trägt, kann schnell zum Außenseiter werden. Könnte die Schuluniform hier eine Lösung sein?',
        'Seit Jahren klagt man über die zunehmende Markenorientierung bei Schülern und die damit einhergehende soziale Ausgrenzung. Der Druck, teure und angesagte Markenkleidung zu tragen, belastet Schüler stark und beeinträchtigt oft das Lernklima. Wer nicht mitmachen kann oder will, riskiert Ausgrenzung und negative Bewertung.',
        'Eine einheitliche Schulbekleidung könnte das Zusammengehörigkeitsgefühl der Schüler stärken. Erfolgreiche Modellversuche zeigen, dass, wenn Äußerlichkeiten weniger wichtig sind, die Integration unterschiedlicher Schülergruppen verbessert werden kann, unabhängig von sozialer oder ökonomischer Herkunft, Nationalität und Religion. Zudem könnten Jugendliche sich mehr über ihre Persönlichkeit und soziale Kompetenz identifizieren und weniger über ihre Kleidung.',
        'Jedoch sind Schuluniformen keine universelle Lösung. Sie werden vorgeschlagen, um viele Jugendprobleme zu entschärfen, jedoch übersehen dabei, dass dieser Konflikt nicht so einfach zu lösen ist. Aggressionen lassen sich nicht durch Uniformen verhindern. Stattdessen sollte der offene Dialog zwischen Schülern und Lehrern gefördert werden, um Konflikte zu besprechen und gemeinsam zu lösen. Die Vermittlung grundlegender Werte wie gegenseitigem Respekt und der Akzeptanz unterschiedlicher Meinungen kann nur durch Gespräche mit allen Beteiligten erfolgen. Aus diesem Grund halten viele die Einführung von Schuluniformen für einen falschen Ansatz.',
      ],
    },
    teil3: {
      titleDe: 'Umzugshilfe für einen Freund koordinieren',
      titleAr: 'تنسيق المساعدة لصديق ينتقل إلى مدينة أخرى',
      promptDe:
        'Ihr Freund möchte in eine andere Stadt umziehen, und Sie möchten beim Umzug helfen. Überlegen Sie, wie Sie helfen können, und machen Sie Ihrem Partner/Ihrer Partnerin Vorschläge.',
    },
    help: {
      proArguments: [
        {
          de: 'Schuluniformen verringern Markendruck und Mobbing gegenüber Kindern aus einkommensschwächeren Familien.',
          ar: 'يقلل الزي المدرسي ضغط الماركات والتنمر تجاه الأطفال من الأسر ذات الدخل المحدود.',
        },
        {
          de: 'Sie stärken das Gemeinschaftsgefühl und lenken die Aufmerksamkeit stärker auf den Unterricht.',
          ar: 'يعزز الشعور بالانتماء الجماعي ويوجه التركيز بشكل أكبر نحو الدراسة.',
        },
        {
          de: 'Morgens spart man Zeit und Diskussionen darüber, was man anziehen soll.',
          ar: 'يوفر الوقت صباحاً ويقلل النقاشات اليومية حول اختيار الملابس.',
        },
      ],
      contraArguments: [
        {
          de: 'Eine Uniform schränkt die individuelle Entfaltung und den persönlichen Stil von Jugendlichen ein.',
          ar: 'يقيد الزي الموحد التعبير الفردي والأسلوب الشخصي للشباب.',
        },
        {
          de: 'Soziale Unterschiede bleiben trotzdem sichtbar – etwa an Smartphones, Schuhen, Rucksäcken oder Hobbys.',
          ar: 'تظل الفوارق الاجتماعية ظاهرة عبر الهواتف والأحذية والحقائب والأنشطة.',
        },
        {
          de: 'Konflikte und Mobbing lassen sich nur durch Werteerziehung und offene Gespräche wirklich lösen.',
          ar: 'لا يمكن حل النزاعات والتنمر حقاً إلا عبر غرس القيم والحوار المفتوح.',
        },
      ],
      opinionPhrases: [
        {
          de: 'Ich sehe die Vorteile für soziale Gleichheit, halte aber schlichte Schulkleidung (z. B. Polo-Shirts) für besser als strenge Uniformen.',
          ar: 'أرى فوائدها للمساواة الاجتماعية، لكنني أفضّل ملابس مدرسية بسيطة على الزي الصارم.',
        },
        {
          de: 'Aus meiner eigenen Schulzeit kenne ich Schuluniformen und fand sie im Alltag tatsächlich recht praktisch.',
          ar: 'من تجربتي المدرسية أعرف الزي الموحد وقد وجدته عملياً فعلاً في الحياة اليومية.',
        },
        {
          de: 'Dennoch stimme ich dem Artikel zu, dass Respekt und Toleranz vor allem durch Gespräche gelernt werden müssen.',
          ar: 'ومع ذلك أتفق مع المقال بأن الاحترام والتسامح يُكتسبان أساساً عبر الحوار والتربية.',
        },
      ],
      solutionIdeas: [
        {
          de: 'Wir erstellen eine Checkliste für den Freund: Umzugskartons besorgen, Halteverbot beantragen, Internet und Adresse ummelden.',
          ar: 'نعد قائمة مهام لصديقنا: توفير الكراتين، طلب تصريح وقوف للشاحنة، ونقل الإنترنت وتغيير العنوان.',
        },
        {
          de: 'Am Vortag bauen wir gemeinsam große Möbel ab und packen zerbrechliche Dinge sicher in Zeitungspapier ein.',
          ar: 'في اليوم السابق نفكك الأثاث الكبير معاً ونغلف الأغراض القابلة للكسر بأمان.',
        },
        {
          de: 'Nach dem Ausladen in der neuen Stadt helfen wir noch beim Endreinigen der alten Wohnung oder beim Einrichten der Küche.',
          ar: 'بعد التفريغ في المدينة الجديدة نساعد في تنظيف الشقة القديمة أو ترتيب المطبخ.',
        },
      ],
    },
  },
  {
    id: 'b2-muendlich-t23-18',
    number: 18,
    numberLabel: '18',
    title: 'Leistungssport und Doping',
    titleAr: 'الرياضة الاحترافية والمنشطات',
    categoryDe: 'Gesundheit',
    categoryAr: 'الصحة',
    isFreeForGuests: false,
    teil2: {
      instructionDe: TELC_B2_MUENDLICH_T2_INSTRUCTION_DE,
      articleParagraphs: [
        'Dass Doping im Hochleistungssport gängige Praxis ist und Dopingkontrollen nicht unbedingt wirksam sind, zeigen zuletzt wieder die negativen Schlagzeilen um die nachträgliche Aberkennung einer Reihe von Siegen in der Tour de France.',
        'Es gibt durchaus Stimmen, die eine Freigabe von Dopingmitteln fordern und dabei argumentieren, dass damit endlich der Verlogenheit ein Ende gesetzt würde. Leistungssteigernde Mittel würden schließlich auch in anderen Bereichen unserer Gesellschaft genutzt – von biochemischen Stimulationsmitteln wie Kaffee, Zigaretten oder Kokain bis hin zum deutlichen Anstieg des Gebrauchs von Psychopharmaka bei Schülern in den vergangenen zehn Jahren. Warum sollte es im Leistungssport verboten sein, wenn die ganze Gesellschaft dopt?',
        'Die Gegner einer Freigabe entgegnen, dass gerade der Sport ein Vorbild sein sollte im Kampf gegen den Gebrauch leistungssteigernder Substanzen. Ihrer Meinung nach ist Drogenkonsum ungesund und mit Sport unvereinbar. Zudem vertreten sie die Ansicht, dass Dopingmittel unfair sind, weil bei ihrer Benutzung keine Chancengleichheit mehr gegeben ist. Im Gegenteil, argumentieren die Befürworter: Einzelne Athleten werden stets Mittel und Wege finden, Kontrollen zu umgehen, und die Chancenungleichheit würde dadurch verstärkt. Offensichtlich seien Kontrollen nicht in der Lage, den Missbrauch zu verhindern, sondern erhöhen lediglich die unkontrollierte Einnahme. Bei sachgemäßer, kontrollierter Einnahme seien die Gesundheitsrisiken überschaubar. Darüber hinaus sei es Privatsache eines jeden Sportlers, ob er chemische Substanzen einnimmt.',
        'Dass die derzeitigen Kontrollen offenbar leicht zu umgehen sind, ist auch den Verfechtern eines drogenfreien Leistungssports klar. Überprüfungen müssen wirksamer gestaltet werden. Die möglichen Nebenwirkungen seien selbst bei einer kontrollierten Einnahme viel zu gefährlich. Wenn man Doping im Leistungssport erlauben würde, würden auch im Freizeitbereich die Sportler vermehrt dopen. Die Folgen einer weit verbreiteten Einnahme von Dopingmitteln wären unabsehbar.',
      ],
    },
    teil3: {
      titleDe: 'Software-Seminar gemeinsam organisieren',
      titleAr: 'التخطيط لتنظيم ندوة تدريبية حول البرمجيات',
      promptDe:
        'Sie planen ein Software-Seminar und möchten Ideen für dessen Organisation sammeln. Überlegen Sie gemeinsam, welche Schritte Sie unternehmen können, und teilen Sie Ihre Vorschläge mit Ihrem Partner oder Ihrer Partnerin. Entwickeln Sie zusammen Ideen für das Seminar, von den Inhalten bis hin zur Organisation. Besprechen Sie mögliche Themen, den Zeitplan, die Auswahl der Referenten und die benötigte Technik. Nutzen Sie die Gelegenheit, um zu entscheiden, wie interaktiv das Seminar sein soll und ob praktische Übungen oder Fallstudien integriert werden sollen. Ihre Zusammenarbeit wird Ihnen helfen, ein durchdachtes und informatives Seminar auf die Beine zu stellen.',
    },
    help: {
      proArguments: [
        {
          de: 'Befürworter einer Freigabe meinen, ärztliche Kontrolle könnte heimliche, extrem gefährliche Experimente eindämmen.',
          ar: 'يرى مؤيدو السماح المقنن أن الإشراف الطبي قد يحد من التجارب السرية شديدة الخطورة.',
        },
        {
          de: 'Sie argumentieren, dass bestehende Kontrollen oft zu spät kommen und die Ungleichheit nicht ganz beseitigen.',
          ar: 'يحتجون بأن الفحوص الحالية تأتي متأخرة أحياناً ولا تمنع غياب التكافؤ تماماً.',
        },
        {
          de: 'Auch außerhalb des Sports greifen Menschen unter Leistungsdruck zu Medikamenten und Aufputschmitteln.',
          ar: 'حتى خارج الرياضة يلجأ البعض تحت ضغط الأداء إلى المنبهات والأدوية.',
        },
      ],
      contraArguments: [
        {
          de: 'Doping gefährdet massiv die Gesundheit und kann zu dauerhaften Organschäden oder Todesfällen führen.',
          ar: 'تهدد المنشطات الصحة بشدة وقد تسبب أضراراً دائمة للأعضاء أو الوفاة.',
        },
        {
          de: 'Eine Freigabe würde den fairen Wettkampf zerstören und Jugendliche im Freizeitsport zum Nachahmen verleiten.',
          ar: 'السماح بها سيدمر المنافسة الشريفة ويدفع الشباب في الرياضة الهاوية إلى تقليد المحترفين.',
        },
        {
          de: 'Sportler würden indirekt gezwungen zu dopen, um überhaupt noch konkurrenzfähig zu bleiben.',
          ar: 'سيُجبر الرياضيون عملياً على تناول المنشطات لمجرد البقاء ضمن المنافسة.',
        },
      ],
      opinionPhrases: [
        {
          de: 'Ich bin strikt gegen eine Freigabe von Doping, weil Gesundheit und Fairness die Grundwerte des Sports sind.',
          ar: 'أعارض بشدة السماح بالمنشطات لأن الصحة واللعب النظيف هما القيمتان الأساسيتان للرياضة.',
        },
        {
          de: 'Statt zu kapitulieren, sollten wir weltweit unangekündigte Kontrollen verschärfen und konsequente Sperren verhängen.',
          ar: 'بدلاً من الاستسلام يجب تشديد الفحوص المفاجئة عالمياً وفرض عقوبات إيقاف صارمة.',
        },
        {
          de: 'Außerdem müssen Medien und Sponsoren aufhören, immer extremere Rekorde um jeden Preis zu fordern.',
          ar: 'كما يجب على الإعلام والرعاة التوقف عن المطالبة بأرقام قياسية مستحيلة بأي ثمن.',
        },
      ],
      solutionIdeas: [
        {
          de: 'Wir gliedern das Eintages-Seminar in drei Module: Grundlagen am Vormittag, praxisnahe Fallstudien nach dem Mittagessen und Q&A am Schluss.',
          ar: 'نقسّم الندوة ذات اليوم الواحد إلى ثلاث وحدات: الأساسيات صباحاً، دراسات حالة عملية بعد الغداء، وجلسة أسئلة في الختام.',
        },
        {
          de: 'Für die Technik sorgen wir vorab für stabiles WLAN, Beamer, Test-Laptops und herunterladbare Übungsdateien.',
          ar: 'للتجهيزات التقنية نضمن مسبقاً إنترنت مستقراً وجهاز عرض وحواسيب تجريبية وملفات تدريب جاهزة للتحميل.',
        },
        {
          de: 'Wir wählen zwei praxiserfahrene Referenten aus und bauen alle 45 Minuten kurze interaktive Übungen ein.',
          ar: 'نختار محاضرَين ذوي خبرة عملية وندمج تمارين تفاعلية قصيرة كل 45 دقيقة.',
        },
      ],
    },
  },
  {
    id: 'b2-muendlich-t23-19',
    number: 19,
    numberLabel: '19',
    title: 'Haushaltsgeräte erleichtern die Hausarbeit',
    titleAr: 'الأجهزة المنزلية تسهّل الأعمال المنزلية',
    categoryDe: 'Alltag & Umwelt',
    categoryAr: 'الحياة اليومية والبيئة',
    isFreeForGuests: false,
    teil2: {
      instructionDe: TELC_B2_MUENDLICH_T2_INSTRUCTION_DE,
      articleParagraphs: [
        'Haushaltsgeräte erleichtern die Hausarbeit erheblich. Elektrische Küchengeräte sind wahre Multitalente! Sie können mixen, kneten, schlagen, erhitzen, kochen und braten. Es gibt kaum eine Küchenarbeit, die nicht durch den Einsatz dieser ausgeklügelten Haushaltsgeräte vereinfacht wird. Selbst Anfänger können damit in kürzester Zeit zu talentierten Küchenprofis werden und dabei weniger Zeit benötigen als erfahrene Köche. Aufgrund ihrer Zeit- und Kraftersparnis sind elektrische Küchengeräte beliebte Geschenke, besonders zu Weihnachten.',
        'Kaffeepad-Maschinen bieten perfekte Dosierung und beste Qualität auf Knopfdruck und zählen zu den beliebtesten Haushaltsgeräten. Sie sind ideal für den Morgenkaffee oder auch für den Nachmittagskuchen. Das Lieblingsgetränk vieler Menschen wird besonders häufig zubereitet! Neben den klassischen Kaffeemaschinen mit Einlegefiltern sind besonders die super komfortablen Pad-Maschinen beliebt. Sie sind leicht zu bedienen und bieten eine bequeme Zubereitung. Mit ihnen ist es nicht mehr erforderlich, große Mengen zu kochen. Sie ermöglichen eine einfachere Dosierung und können ein bis zwei große oder kleine Tassen optimal mit Kaffee füllen – ohne manuelles Eingreifen. Das spart Zeit und Geld.',
        'Auch praktische Küchenmaschinen und leistungsstarke Mixer sind sehr gefragt. Sie sind wahre Multitalente und können viele andere Geräte ersetzen. Innovative Küchenmaschinen können Teig oder Sahne schlagen, besitzen einen Durchlaufschnitzler und einen Fleischwolf. Dabei sind sie stromsparend und erschwinglicher, als viele denken. Sicherheit steht dabei im Vordergrund: Haushaltsgeräte verfügen über integrierte Sicherheitsfunktionen wie Kabel-Staufächer, Schutzdeckel, Einfüllhilfen und eingebaute Schutzmechanismen, die das Gerät vor Überlastung schützen.',
        'Kraftvolle Mixer sind ebenfalls ein wesentlicher Bestandteil vieler Küchengeräte. Dennoch bevorzugen viele Kunden nach wie vor separate Geräte. Haushaltsgeräte sind essentielle Helfer in der Küche, die die Arbeit erleichtern und effizienter gestalten.',
      ],
    },
    teil3: {
      titleDe: 'Ausstellung über das eigene Land planen',
      titleAr: 'التخطيط لمعرض ثقافي عن بلدك في مركز ثقافي',
      promptDe:
        'Sie möchten bei der Planung einer Ausstellung über Ihr Land in einem Kulturzentrum helfen. Sie könnten informative Materialien wie Poster gestalten, interaktive Elemente einbringen und Exponate organisieren, um die Vielfalt Ihrer Kultur zu präsentieren. Zudem wäre eine gezielte Werbung über soziale Medien oder lokale Medien wichtig, um Besucher anzulocken und eine ansprechende Erfahrung zu bieten.',
    },
    help: {
      proArguments: [
        {
          de: 'Moderne Küchen- und Haushaltsgeräte sparen im Berufs- und Familienalltag enorm viel Zeit und körperliche Arbeit.',
          ar: 'توفر أجهزة المطبخ والمنزل الحديثة الكثير من الوقت والجهد البدني في الحياة اليومية.',
        },
        {
          de: 'Multifunktionsgeräte ermöglichen auch Kochanfängern gesunde, selbstgemachte Mahlzeiten mit geringem Aufwand.',
          ar: 'تمكّن الأجهزة متعددة الوظائف حتى المبتدئين من إعداد وجبات منزلية صحية بجهد قليل.',
        },
        {
          de: 'Eingebaute Sicherheitsfunktionen und Energieeffizienz machen neue Geräte zuverlässig und benutzerfreundlich.',
          ar: 'مزايا الأمان المدمجة وكفاءة استهلاك الطاقة تجعل الأجهزة الحديثة موثوقة وسهلة الاستخدام.',
        },
      ],
      contraArguments: [
        {
          de: 'Viele Spezialgeräte kosten viel Geld, verbrauchen Platz in der Küche und stehen oft ungenutzt im Schrank.',
          ar: 'العديد من الأجهزة الخاصة مكلفة وتشغل مساحة كبيرة وتبقى أحياناً في الخزانة دون استخدام.',
        },
        {
          de: 'Kaffeekapseln und kurzlebige Elektrogeräte erzeugen unnötigen Müll und Elektroschrott.',
          ar: 'كبسولات القهوة والأجهزة قصيرة العمر تنتج نفايات ومخلفات إلكترونية غير ضرورية.',
        },
        {
          de: 'Manchmal dauert das Zerlegen und Reinigen einer Maschine länger als die Arbeit von Hand.',
          ar: 'أحياناً يستغرق تفكيك الجهاز وتنظيفه وقتاً أطول من إنجاز العمل يدوياً.',
        },
      ],
      opinionPhrases: [
        {
          de: 'Ich finde wichtige Grundgeräte wie Waschmaschine, Spülmaschine oder Mixer unverzichtbar, aber man braucht nicht jedes Spezialgerät.',
          ar: 'أرى الأجهزة الأساسية كالغسالة والجلاية والخلاط ضرورية، لكن لا نحتاج كل جهاز ثانوي.',
        },
        {
          de: 'Beim Kauf achte ich persönlich auf Langlebigkeit, Reparierbarkeit und niedrigen Stromverbrauch.',
          ar: 'عند الشراء أهتم شخصياً بالمتانة وقابلية الإصلاح وانخفاض استهلاك الكهرباء.',
        },
        {
          de: 'Der Artikel klingt für mich etwas werblich, weshalb man auch den Umweltaspekt von Kaffeepads kritisch ansprechen sollte.',
          ar: 'يبدو لي المقال دعائياً بعض الشيء، لذا ينبغي مناقشة الأثر البيئي لأقراص القهوة بنقد موضوعي.',
        },
      ],
      solutionIdeas: [
        {
          de: 'Wir teilen die Ausstellung in vier Themenbereiche ein: Geschichte & Geografie, Kunsthandwerk, Musik und Kulinarik.',
          ar: 'نقسم المعرض إلى أربعة أركان: التاريخ والجغرافيا، الحرف اليدوية، الموسيقى، وفنون الطهي.',
        },
        {
          de: 'Als interaktive Highlights bieten wir Kalligrafie-Workshops, traditionellen Tee zum Probieren und kurze Videobeiträge an.',
          ar: 'كأنشطة تفاعلية نقدم ورشة خط، وتذوق شاي تقليدي، ومقاطع فيديو قصيرة.',
        },
        {
          de: 'Wir gestalten zweisprachige Poster und kündigen die Eröffnung über lokale Zeitungen, Unis und Social Media an.',
          ar: 'نصمم ملصقات ثنائية اللغة ونعلن عن الافتتاح في الصحف المحلية والجامعات ووسائل التواصل.',
        },
      ],
    },
  },
  {
    id: 'b2-muendlich-t23-20',
    number: 20,
    numberLabel: '20',
    title: 'Trinkgeld geben',
    titleAr: 'تقديم الإكرامية (البقشيش)',
    categoryDe: 'Alltag & Umwelt',
    categoryAr: 'الحياة اليومية والبيئة',
    isFreeForGuests: false,
    teil2: {
      instructionDe: TELC_B2_MUENDLICH_T2_INSTRUCTION_DE,
      articleParagraphs: [
        'Das Geben von Trinkgeld ist in verschiedenen Servicebereichen wie Hotels, Restaurants, Taxis oder Friseursalons üblich. Warum eigentlich? Sollte man Dienstleistungen, die ohnehin bezahlt werden, noch zusätzlich honorieren?',
        'Generell gilt das kleine Extra, das wir neben der Rechnung oder als Anerkennung für guten Service geben, als Dankeschön für Freundlichkeit oder Fachkompetenz. Einige betrachten Trinkgeld als Anreiz für bevorzugte Behandlung oder sogar als Art der Bestechung, insbesondere wenn es im Voraus gegeben wird. Wenn wir Trinkgeld geben, steht die Person im Mittelpunkt – sei es der Kellner, der Taxifahrer oder der Friseur. Es ist eine kleine Anerkennung für persönlichen Service, den wir als Luxus empfinden.',
        'Allerdings kann es verwirrend sein, wer Trinkgeld bekommt und wer nicht. Eine Kellnerin erwartet es vielleicht, aber eine Flugbegleiterin nicht. Früher war es vielleicht üblich, dem Zugbegleiter Trinkgeld zu geben, aber heute würde das niemand mehr verstehen. Tatsächlich hängt in manchen Berufen der Lohn stark von Trinkgeldern ab, da das Grundgehalt eher niedrig ausfällt. Die Mitarbeiter sind also auf die Großzügigkeit der Kunden angewiesen.',
        'Dennoch sollte man nicht automatisch auf mangelnde Großzügigkeit schließen, wenn das Trinkgeld bescheiden ausfällt. Es ist nicht selbstverständlich, und jeder hat das Recht, auf Trinkgeld zu verzichten, wenn er sich nicht angemessen bedient fühlt. Die Höhe des Trinkgeldes kann oft unsicher sein, da es von Land zu Land unterschiedliche Gepflogenheiten gibt. In einigen Ländern ist Trinkgeld nicht üblich. Es ist daher ratsam, sich vor Reisen über die jeweiligen Gepflogenheiten zu informieren.',
      ],
    },
    teil3: {
      titleDe: 'Interviewfragen für einen bekannten Sänger vorbereiten',
      titleAr: 'إعداد أسئلة مقابلة صحفية مع مغنٍ مشهور',
      promptDe:
        'Als Journalisten einer großen Zeitung haben Sie die Chance, ein Interview mit einem sehr bekannten Sänger zu führen. Bereiten Sie gemeinsam eine Liste mit Fragen vor, auf die Sie sich einigen können. Bestimmen Sie zunächst die Person, die Sie interviewen möchten, und überlegen Sie dann gemeinsam, welche beruflichen oder persönlichen Aspekte Sie von dieser Person erfahren möchten.',
    },
    help: {
      proArguments: [
        {
          de: 'Trinkgeld ist eine direkte, freundliche Wertschätzung für aufmerksamen und herzlichen persönlichen Service.',
          ar: 'الإكرامية تقدير مباشر ولطيف للخدمة الشخصية الجيدة والمعاملة الودودة.',
        },
        {
          de: 'In der Gastronomie oder im Lieferdienst bessert es oft niedrige Grundgehälter spürbar auf.',
          ar: 'في قطاع المطاعم والتوصيل تساعد الإكرامية على تحسين الرواتب الأساسية المنخفضة.',
        },
        {
          de: 'Es motiviert Servicekräfte, besonders kundenorientiert zu arbeiten.',
          ar: 'تحفّز العاملين في الخدمات على تقديم أفضل مستوى للزبائن.',
        },
      ],
      contraArguments: [
        {
          de: 'Faire Löhne sollten Aufgabe der Arbeitgeber sein und nicht von der Großzügigkeit der Kunden abhängen.',
          ar: 'الرواتب العادلة مسؤولية أصحاب العمل ولا ينبغي أن تعتمد على كرم الزبائن.',
        },
        {
          de: 'Es wirkt ungerecht, dass manche Berufsgruppen (z. B. Kellner) Trinkgeld bekommen, andere harte Dienstleistungsberufe aber nie.',
          ar: 'يبدو غير عادل أن تحصل بعض المهن على إكرامية بينما لا تحصل مهن خدمية شاقة أخرى عليها أبداً.',
        },
        {
          de: 'Unklare Regeln zwischen Ländern erzeugen oft Unsicherheit oder sozialen Druck beim Bezahlen.',
          ar: 'اختلاف الأعراف بين الدول يسبب غالباً حيرة أو إحراجاً اجتماعياً عند الدفع.',
        },
      ],
      opinionPhrases: [
        {
          de: 'Wenn ich mit dem Service zufrieden bin, gebe ich in Deutschland gern etwa 5 bis 10 Prozent Trinkgeld.',
          ar: 'عندما أكون راضياً عن الخدمة في ألمانيا أقدم بكل سرور نحو 5 إلى 10 بالمئة كإكرامية.',
        },
        {
          de: 'Gleichzeitig bin ich überzeugt, dass Trinkgeld immer freiwillig bleiben muss und kein Ersatz für gute Löhne sein darf.',
          ar: 'في الوقت نفسه أنا مقتنع بأن الإكرامية يجب أن تبقى اختيارية وليست بديلاً عن الأجر العادل.',
        },
        {
          de: 'Vor Auslandsreisen informiere ich mich immer kurz über die dortigen Trinkgeldregeln, um Missverständnisse zu vermeiden.',
          ar: 'قبل السفر للخارج أبحث دائماً عن عادات الإكرامية في ذلك البلد لتجنب أي سوء فهم.',
        },
      ],
      solutionIdeas: [
        {
          de: 'Wir einigen uns zunächst auf einen international bekannten Sänger und strukturieren das Interview in drei Teile: Karriere, aktuelles Album und Privates.',
          ar: 'نتفق أولاً على مغنٍ معروف عالمياً ونقسم المقابلة إلى ثلاثة محاور: المسيرة، الألبوم الجديد، والجانب الشخصي.',
        },
        {
          de: 'Wir formulieren offene Fragen (z. B. „Welche Begegnung hat Ihre Musik am stärksten geprägt?“), statt einfacher Ja/Nein-Fragen.',
          ar: 'نصوغ أسئلة مفتوحة (مثل: ما التجربة التي أثرت في موسيقاك أكثر؟) بدلاً من أسئلة نعم/لا.',
        },
        {
          de: 'Am Ende planen wir eine charmante Abschlussfrage über Zukunftspläne und einen Wunsch an seine Fans.',
          ar: 'في النهاية نضع سؤالاً ختامياً لطيفاً حول خططه المستقبلية ورسالته لجمهوره.',
        },
      ],
    },
  },
  {
    id: 'b2-muendlich-t23-21',
    number: 21,
    numberLabel: '21',
    title: 'Gleiche Chancen für Männer und Frauen – gesetzlich geregelt',
    titleAr: 'تكافؤ الفرص بين الرجال والنساء – بتنظيم قانوني',
    categoryDe: 'Arbeit & Wirtschaft',
    categoryAr: 'العمل والاقتصاد',
    isFreeForGuests: false,
    teil2: {
      instructionDe: TELC_B2_MUENDLICH_T2_INSTRUCTION_DE,
      articleParagraphs: [
        'Das Streben nach beruflicher und gesellschaftlicher Gleichberechtigung zwischen den Geschlechtern wurde von der Frauenbewegung in den siebziger Jahren ins Leben gerufen. In den achtziger und neunziger Jahren des zwanzigsten Jahrhunderts wurde dieses Ziel schrittweise umgesetzt, um die Gleichberechtigung zu erreichen. In vielen europäischen Ländern, einschließlich Deutschland, wurde eine gesetzliche Regelung eingeführt, um dieses Ziel zu erreichen – die Frauenquote.',
        'Die Frauenquote bedeutet, dass bei der Auswahl eines Bewerbers für eine Stelle, wenn mehrere Personen mit gleicher Qualifikation zur Verfügung stehen, eine Frau bevorzugt werden muss, wenn weniger als 50 % der Beschäftigten Frauen sind. Dies gilt auch für Führungspositionen in Unternehmen und in der Politik. Der Hintergrund für die Einführung der Frauenquote liegt darin, dass Frauen in Entscheidungsprozessen benachteiligt werden. Sie haben häufig weniger Chancen auf Neueinstellungen oder beruflichen Aufstieg, weil sie Frauen sind. Dies steht im klaren Widerspruch zum Umstand, dass Frauen und Männer zu gleichen Teilen das Abitur machen.',
        'Frauen sind an Universitäten oft zahlreicher vertreten als Männer und schließen schneller ein Studium erfolgreich ab. Doch trotzdem haben Frauen häufig schlechtere Chancen auf qualifizierte und gut bezahlte Arbeit als Männer. Das Problem könnte in der Vorliebe der Arbeitgeber liegen, Männer gegenüber Frauen zu bevorzugen, möglicherweise aufgrund von Schwangerschaft und Elternurlaub. Die Sorge darüber, dass eine Frau den Elternurlaub in Anspruch nehmen könnte, scheint weniger ausgeprägt zu sein. Die Frauenquote soll Frauen helfen, gleiche Chancen zu erhalten. Doch das Gesetz hat auch Kritiker, die befürchten, dass die Frauenquote auf Kosten der beruflichen Qualifikation gehen könnte.',
        'Trotz des Gesetzes zur Gleichberechtigung von Frauen liegt noch ein weiter Weg vor uns, um das Ziel der Gleichstellung zu erreichen. Die Verwirklichung muss auch in den Köpfen, besonders der Männer, stattfinden.',
      ],
    },
    teil3: {
      titleDe: 'Multikulturelles Fest der Sprachschule planen',
      titleAr: 'التخطيط لحفل متعدد الثقافات في مدرسة اللغات',
      promptDe:
        'Die Sprachschule plant jedes Jahr ein großes, ganztägiges Fest zu veranstalten, und dieses Jahr soll es ein multikulturelles Fest werden. Sie und Ihr Partner/Ihre Partnerin sollen gemeinsam die Planung übernehmen. Überlegen Sie, welche Programmpunkte Sie anbieten können, wer welche Aufgaben übernimmt und welche organisatorischen Schritte erforderlich sind. Bringen Sie Vorschläge ein und entwickeln Sie gemeinsam ein abwechslungsreiches Programm für das Fest.',
    },
    help: {
      proArguments: [
        {
          de: 'Eine gesetzliche Quote beschleunigt den Wandel in Führungsetagen, wo freiwillige Selbstverpflichtungen oft zu langsam wirken.',
          ar: 'تُسرّع الحصة القانونية التغيير في المناصب القيادية حيث تكون الالتزامات الطوعية بطيئة غالباً.',
        },
        {
          de: 'Sie gilt ausdrücklich nur bei gleicher Qualifikation und gleicht bestehende strukturelle Nachteile aus.',
          ar: 'تُطبّق فقط عند تساوي الكفاءة وتُعوّض التمييز الهيكلي القائم.',
        },
        {
          de: 'Gemischte Teams treffen nach Studien oft ausgewogenere und innovativere Entscheidungen.',
          ar: 'تُظهر الدراسات أن الفرق المتنوعة تتخذ قرارات أكثر توازناً وابتكاراً.',
        },
      ],
      contraArguments: [
        {
          de: 'Kritiker befürchten, dass erfolgreiche Frauen als „Quotenfrauen“ abgestempelt werden könnten.',
          ar: 'يخشى المنتقدون أن تُوصم النساء الناجحات بأنهن وصلن عبر الحصة وليس بالكفاءة.',
        },
        {
          de: 'Eine Quote allein löst nicht die Grundprobleme wie fehlende Kinderbetreuung oder ungleiche Bezahlung.',
          ar: 'لا تحل الحصة وحدها المشكلات الجذرية مثل نقص حضانات الأطفال أو فجوة الأجور.',
        },
        {
          de: 'Manche Männer fühlen sich durch bevorzugende Regelungen ihrerseits benachteiligt.',
          ar: 'يشعر بعض الرجال أن قواعد التفضيل قد تضعهم في موقف غير متكافئ.',
        },
      ],
      opinionPhrases: [
        {
          de: 'Ich halte die Frauenquote als Übergangslösung für sinnvoll, bis echte Chancengleichheit selbstverständlich geworden ist.',
          ar: 'أرى الحصة النسائية حلاً انتقالياً مفيداً إلى أن يصبح تكافؤ الفرص أمراً بديهياً.',
        },
        {
          de: 'Mindestens genauso wichtig sind meiner Meinung nach bezahlbare Kita-Plätze, flexible Arbeitszeiten und Elternzeit für Väter.',
          ar: 'بنفس الأهمية في رأيي توفير حضانات ميسورة وساعات عمل مرنة وإجازة أبوة للآباء.',
        },
        {
          de: 'Der letzte Satz des Artikels trifft den Kern: Gesetze helfen, aber entscheidend ist ein Umdenken in der Gesellschaft.',
          ar: 'الجملة الأخيرة في المقال تصيب الجوهر: القوانين تساعد، لكن الحاسم هو تغيير الذهنية في المجتمع.',
        },
      ],
      solutionIdeas: [
        {
          de: 'Wir gestalten ein Tagesprogramm mit Länderständen, internationalem Buffet, Musik- und Tanzbeiträgen sowie einem Sprachen-Quiz.',
          ar: 'نصمم برنامجاً ليوم كامل يشمل أجنحة للدول وبوفيهاً عالمياً وفقرات موسيقية وتراثية ومسابقات لغوية.',
        },
        {
          de: 'Wir teilen die Verantwortung: Ich koordiniere die Klassenbeiträge und Technik, und du übernimmst Raumplan, Werbung und Getränke.',
          ar: 'نوزع المسؤوليات: أنسق أنا مشاركات الصفوف والصوتيات، وتتولى أنت مخطط القاعات والإعلان والمشروبات.',
        },
        {
          de: 'Am Nachmittag laden wir auch Familien und Nachbarn ein, damit ein echter interkultureller Austausch entsteht.',
          ar: 'بعد الظهر ندعو العائلات والجيران أيضاً لخلق تبادل ثقافي حقيقي.',
        },
      ],
    },
  },
  {
    id: 'b2-muendlich-t23-22',
    number: 22,
    numberLabel: '22',
    title: 'Musik statt Bohrgeräusche beim Zahnarzt',
    titleAr: 'الموسيقى بدلاً من صوت الحفّار عند طبيب الأسنان',
    categoryDe: 'Gesundheit',
    categoryAr: 'الصحة',
    isFreeForGuests: false,
    teil2: {
      instructionDe: TELC_B2_MUENDLICH_T2_INSTRUCTION_DE,
      articleParagraphs: [
        'Zukünftige Zahnarztbesuche könnten entspannter werden, dank einer Innovation britischer Wissenschaftler: einem Kopfhörer, der das Bohrgeräusch beim Zahnarzt abmildert. Dieses Gerät namens „Antischall“ soll Patienten helfen, den Besuch ohne Ängste zu meistern. Die Idee ist nicht neu und geht zurück auf den Deutschen Paul Lueg, der bereits 1933 die Schallreduktion durch Gegenschall angemeldet hatte. Doch erst in den letzten Jahren wurden die technischen Möglichkeiten zur Umsetzung dieser Idee verfügbar.',
        'Das Gerät nimmt Außengeräusche über ein Mikrofon auf und erzeugt eine entgegengesetzte Schallwelle, die das Bohrgeräusch neutralisiert. Dieses Prinzip der Interferenz zeigt bereits vielversprechende Ergebnisse in lauten Umgebungen. Patienten erhoffen sich dadurch eine angenehmere Erfahrung bei zukünftigen Zahnarztbesuchen. Das quietschende Geräusch des Bohrers kann vielen Patienten Angst bereiten und sie fühlen sich unwohl, wenn sie es hören.',
        'Die Möglichkeit, während der Behandlung Musik zu hören, könnte den Zahnarztbesuch angenehmer gestalten. Allerdings bestehen Bedenken, dass Patienten trotz des Kopfhörers Schwierigkeiten bei der Kommunikation mit dem Zahnarzt haben könnten. Wenn sie Anweisungen nicht hören, könnte das problematisch sein. Hier bedarf es möglicherweise weiterer Verbesserungen.',
        'Aktuell sind diese Kopfhörer nicht kostengünstig. Eine Weiterentwicklung und Vermarktung erfordert daher möglicherweise einen Partner aus der Wirtschaft. Patienten könnten die neue Technologie nur nutzen, wenn sie dafür zusätzlich bezahlen. Dies stellt eine finanzielle Hürde dar, die für viele Patienten beim Zahnarztbesuch eine Rolle spielen könnte. Wäre es Ihnen eine solche Maßnahme wert?',
      ],
    },
    teil3: {
      titleDe: 'Infotag über den Arbeitsalltag in verschiedenen Berufen',
      titleAr: 'المشاركة في يوم تعريفي بمدرسة حول الحياة اليومية في مختلف المهن',
      promptDe:
        'In einer Schule in Ihrer Stadt ist ein Infotag über Arbeitsalltag in verschiedenen Berufen geplant. Sie möchten daran teilnehmen und überlegen gemeinsam, wie Sie sich einbringen können. Das kann die Gestaltung eines Vortrags, die Vorführung von Videos oder praktische Beispiele beinhalten. Überlegen Sie, welches Material oder welche Gegenstände für die Schülerinnen und Schüler interessant sein könnten. Denken Sie darüber nach, welche Berufe Sie präsentieren möchten und wie Sie den Arbeitsalltag in diesen Berufen darstellen können. Überlegen Sie, welche Informationen Sie überbringen möchten und wie Sie den Schülern einen praxisnahen Einblick in verschiedene Berufsfelder ermöglichen können. Vielleicht haben Sie auch Materialien oder Gegenstände, die Sie für eine anschauliche Präsentation der Berufe mitbringen könnten.',
    },
    help: {
      proArguments: [
        {
          de: 'Antischall-Kopfhörer nehmen Angstpatienten die Furcht vor dem unangenehmen Bohrgeräusch und fördern regelmäßige Vorsorge.',
          ar: 'تخفف سماعات عزل الضوضاء خوف المرضى من صوت الحفار وتشجعهم على المراجعة الدورية.',
        },
        {
          de: 'Entspannende Musik während der Behandlung senkt Stress und lenkt von unangenehmen Empfindungen ab.',
          ar: 'الموسيقى الهادئة أثناء العلاج تقلل التوتر وتصرف الذهن عن الإحساس المزعج.',
        },
        {
          de: 'Auch die Zahnärzte arbeiten entspannter, wenn Patienten ruhiger und weniger verkrampft sind.',
          ar: 'يعمل أطباء الأسنان أيضاً براحة أكبر عندما يكون المرضى أكثر هدوءاً.',
        },
      ],
      contraArguments: [
        {
          de: 'Die Kommunikation mit dem Zahnarzt darf nicht gestört werden – Anweisungen müssen klar hörbar bleiben.',
          ar: 'لا يجوز أن يتأثر التواصل مع الطبيب؛ يجب أن تبقى تعليماته مسموعة بوضوح.',
        },
        {
          de: 'Zusätzliche Kosten für Patienten wären sozial ungerecht, wenn sich nicht jeder den Komfort leisten kann.',
          ar: 'فرض رسوم إضافية على المرضى غير عادل لمن لا يستطيع تحمل هذه التكلفة.',
        },
        {
          de: 'Gegen starke Zahnarztangst hilft oft ein einfühlsames Gespräch genauso viel wie teure Technik.',
          ar: 'في حالات الخوف الشديد يساعد حديث الطبيب المطمئن بنفس قدر التقنية المكلفة.',
        },
      ],
      opinionPhrases: [
        {
          de: 'Ich finde diese Erfindung genial, besonders für Kinder und Menschen mit starker Zahnarztangst.',
          ar: 'أجد هذا الاختراع رائعاً، خاصة للأطفال وللأشخاص الذين يعانون من خوف شديد من طبيب الأسنان.',
        },
        {
          de: 'Meiner Meinung nach sollten moderne Praxen solche Kopfhörer kostenlos als Service anbieten, sobald sie günstiger werden.',
          ar: 'برأيي ينبغي للعيادات الحديثة توفير هذه السماعات مجاناً كخدمة فور انخفاض سعرها.',
        },
        {
          de: 'Technisch ließe sich das Kommunikationsproblem leicht lösen, indem die Stimme des Arztes über ein Mikrofon durchgestellt wird.',
          ar: 'تقنياً يمكن حل مشكلة التواصل بسهولة عبر تمرير صوت الطبيب مباشرة إلى السماعة عبر ميكروفون.',
        },
      ],
      solutionIdeas: [
        {
          de: 'Wir stellen drei vielfältige Berufsfelder vor (z. B. Pflege, IT und Handwerk) und zeigen jeweils einen 2-minütigen Tagesablauf per Video.',
          ar: 'نعرض ثلاثة مجالات مهنية متنوعة (مثل التمريض وتقنية المعلومات والحرف) مع فيديو قصير لمدة دقيقتين لكل مهنة.',
        },
        {
          de: 'Wir bringen echte Arbeitsgegenstände zum Anfassen mit (z. B. Stethoskop, Schaltplan oder Werkzeuge) und eine kleine Mitmach-Aufgabe.',
          ar: 'نحضر أدوات عمل حقيقية للمس والتجربة مع مهمة تفاعلية بسيطة للطلاب.',
        },
        {
          de: 'Auf einem Handout fassen wir Voraussetzungen, Ausbildungsdauer, Gehaltsaussichten und Bewerbungstipps übersichtlich zusammen.',
          ar: 'نلخص في ورقة معلومات شروط القبول ومدة التدريب وآفاق الراتب ونصائح التقديم بوضوح.',
        },
      ],
    },
  },
  {
    id: 'b2-muendlich-t23-23',
    number: 23,
    numberLabel: '23',
    title: 'Hausaufgaben – unnötig oder unvermeidlich?',
    titleAr: 'الواجبات المنزلية – غير ضرورية أم لا غنى عنها؟',
    categoryDe: 'Bildung & Medien',
    categoryAr: 'التعليم والإعلام',
    isFreeForGuests: false,
    teil2: {
      instructionDe: TELC_B2_MUENDLICH_T2_INSTRUCTION_DE,
      articleParagraphs: [
        'Hausaufgaben sind vielen ein bekanntes, manchen ein unliebsames und anderen ein schreckliches Thema. Generationen von Schülern waren es gewohnt, ihre Freizeit mit dieser unangenehmen Pflicht zu verbringen. Doch heute, in einer Zeit, in der moderne Lehrmethoden und neue pädagogische Ansätze Einzug halten, stellt sich vermehrt die Frage, ob Hausaufgaben noch zeitgemäß sind. Sowohl Gegner als auch Befürworter von Hausaufgaben haben gute Argumente. Nicht nur viele Schüler, sondern auch manche Eltern und Pädagogen sind der Meinung, dass Hausaufgaben abgeschafft werden sollten. Ganztagsunterricht, Sportaktivitäten und Vorbereitungen auf Tests und Abschlussprüfungen führen dazu, dass viele Schüler abends müde am Schreibtisch sitzen und der Lerneffekt auf der Strecke bleibt.',
        'Gegner von Hausaufgaben weisen darauf hin, dass es in diesem Bereich wenig Chancengleichheit gibt. Manche Schüler erhalten Hilfe von ihren Eltern, andere sind auf sich allein gestellt und haben entsprechend mehr Schwierigkeiten. Das verringert die Motivation bei diesen Schülern, was wiederum zu schlechteren schulischen Leistungen führt und den Abstand zwischen guten und weniger guten Schülern vergrößert. Befürworter von Hausaufgaben argumentieren, dass das Wiederholen beim Lernen eine bewährte Methode ist und dass ein gewisses Maß an konzentriertem, ungestörtem Lernen zu Hause wichtig ist. Dort bietet sich die Möglichkeit, das im Unterricht Gelernte in neue Zusammenhänge zu setzen und richtig zu durchdenken. Da der Stoff nicht nur vom Lehrer erklärt wird, sondern auch vom Schüler selbst erarbeitet wird, bleibt das Gelernte besser haften.',
        'Unbestritten ist, dass Hausaufgaben auf das Leben nach der Schulzeit vorbereiten. Bereits in jungen Jahren werden Selbstdisziplin und die Fähigkeit, Probleme eigenständig zu lösen, gefördert. Schließlich bringt auch das Erwachsenenleben viele unangenehme und schwierige Aufgaben mit sich, die erledigt werden müssen, bevor man sich seinen Hobbys widmen kann.',
      ],
    },
    teil3: {
      titleDe: 'Kochparty im Deutschkurs planen',
      titleAr: 'التخطيط لحفلة طبخ في دورة اللغة الألمانية',
      promptDe:
        'Sie planen eine Kochparty in Ihrem Deutschkurs und möchten zusammen mit Ihrem Partner/Ihrer Partnerin ein Programm entwickeln. Überlegen Sie gemeinsam, welche Aktivitäten Sie für die Kochparty anbieten können und machen Sie Vorschläge.',
    },
    help: {
      proArguments: [
        {
          de: 'Selbstständiges Wiederholen festigt den Unterrichtsstoff und zeigt den Schülern, was sie wirklich verstanden haben.',
          ar: 'المراجعة المستقلة ترسّخ المادة الدراسية وتوضح للطلاب ما فهموه فعلاً.',
        },
        {
          de: 'Hausaufgaben trainieren Zeitmanagement, Selbstdisziplin und eigenverantwortliches Arbeiten.',
          ar: 'تدرب الواجبات المنزلية على إدارة الوقت والانضباط الذاتي والاعتماد على النفس.',
        },
        {
          de: 'Sie bereiten auf Studium und Berufsleben vor, wo ebenfalls Aufgaben selbstständig erledigt werden müssen.',
          ar: 'تؤهل الطلاب للدراسة الجامعية والعمل حيث يتعين إنجاز المهام باستقلالية.',
        },
      ],
      contraArguments: [
        {
          de: 'Hausaufgaben verstärken soziale Ungleichheit, weil nicht alle Eltern Zeit oder Fachwissen zur Unterstützung haben.',
          ar: 'تزيد الواجبات الفجوة الاجتماعية لأن ليس لكل الآباء الوقت أو المعرفة لمساعدة أبنائهم.',
        },
        {
          de: 'Nach langem Ganztagsunterricht rauben zu viele Aufgaben Kindern Erholung, Sport und Familienzeit.',
          ar: 'بعد الدوام المدرسي الطويل تحرم كثرة الواجبات الأطفال من الراحة والرياضة ووقت العائلة.',
        },
        {
          de: 'Schlecht besprochene oder reine Routine-Aufgaben erzeugen Frust statt echten Lernerfolg.',
          ar: 'الواجبات الروتينية أو غير المصححة تسبب الإحباط بدلاً من التعلم الحقيقي.',
        },
      ],
      opinionPhrases: [
        {
          de: 'Ich spreche mich gegen eine komplette Abschaffung aus, aber für deutlich kürzere und sinnvollere Übungsaufgaben.',
          ar: 'أعارض إلغاءها بالكامل، لكنني أؤيد واجبات أقصر بكثير وأكثر فائدة.',
        },
        {
          de: 'Besonders an Ganztagsschulen sollten Übungszeiten mit Lehrkräften direkt in der Schule stattfinden, um Chancengleichheit zu sichern.',
          ar: 'في مدارس اليوم الكامل ينبغي تخصيص وقت لحل الواجبات بإشراف المعلمين لضمان تكافؤ الفرص.',
        },
        {
          de: 'Beim Sprachenlernen merke ich selbst, dass regelmäßiges kurzes Üben zu Hause unverzichtbar ist.',
          ar: 'عند تعلم اللغات ألاحظ بنفسي أن التدريب القصير المنتظم في المنزل أمر لا غنى عنه.',
        },
      ],
      solutionIdeas: [
        {
          de: 'Wir bilden kleine Kochteams für Vorspeise, Hauptgericht und Dessert und kochen Rezepte aus verschiedenen Ländern auf Deutsch.',
          ar: 'نشكل فرق طبخ صغيرة للمقبلات والطبق الرئيسي والحلويات ونحضر وصفات من بلدان مختلفة باللغة الألمانية.',
        },
        {
          de: 'Vor dem Essen veranstalten wir ein lustiges Zutaten- und Rezept-Quiz, bei dem neue Küchenvokabeln geübt werden.',
          ar: 'قبل الطعام ننظم مسابقة ممتعة حول المكونات والوصفات لتطبيق مفردات المطبخ بالألمانية.',
        },
        {
          de: 'Zum Schluss erstellen wir ein gemeinsames Kurs-Kochbuch mit Fotos und Lieblingsrezepten zum Mitnehmen.',
          ar: 'في الختام نجمع كتاب وصفات مشتركاً للصف مع الصور والوصفات المفضلة للجميع.',
        },
      ],
    },
  },
  {
    id: 'b2-muendlich-t23-24',
    number: 24,
    numberLabel: '24',
    title: 'Gleicher Lohn für alle',
    titleAr: 'دخل أساسي متساوٍ للجميع',
    categoryDe: 'Arbeit & Wirtschaft',
    categoryAr: 'العمل والاقتصاد',
    isFreeForGuests: false,
    teil2: {
      instructionDe: TELC_B2_MUENDLICH_T2_INSTRUCTION_DE,
      articleParagraphs: [
        'Die Idee ist simpel: Der Staat gewährt jedem Bürger von der Wiege bis zum Greisenalter lebenslang ein existenzsicherndes monatliches Einkommen. Das Grundeinkommen wird bedingungslos und ohne bürokratischen Aufwand ausgezahlt. Jeder erhält es, unabhängig von Alter, Beschäftigungsstatus, Familienstand oder Einkommen. Das Grundeinkommen bleibt steuerfrei, während auf alle anderen Einkünfte Steuern erhoben werden. Anstelle der Vielzahl bisheriger Sozialleistungen wie Grundrente, Sozialhilfe, Arbeitslosengeld, Wohn- und Kindergeld soll nur noch das Grundeinkommen existieren.',
        'Ein oft vorgebrachtes Argument gegen das Grundeinkommen ist, dass auch Wohlhabende es erhalten. Auf den ersten Blick erscheint es tatsächlich ungerecht, wenn Gutverdiener und Vermögende staatliche Unterstützung bekommen. Doch dieses Argument lässt sich entkräften: Auch Reiche erhalten das Grundeinkommen, finanzieren es aber durch ihre Steuerbeiträge. Die Sinnhaftigkeit des Grundeinkommens steht und fällt mit der Höhe der Auszahlung. Ein hohes Grundeinkommen erfordert hohe Steuersätze, während ein niedriges Grundeinkommen niedrigere Steuersätze ermöglicht. Aber: Ein hohes Grundeinkommen und hohe Steuersätze könnten den Anreiz zur Arbeit verringern, während niedrigere Werte den Anreiz erhöhen könnten. Daher muss die Höhe des Grundeinkommens gut durchdacht sein.',
        'Natürlich wird ein bedingungsloses Grundeinkommen nicht automatisch eine paradiesische Realität schaffen. Es wird immer Menschen geben, die dieses System umgehen, missbrauchen und zu ihrem Vorteil nutzen. Doch darum geht es nicht. Es geht vielmehr um die Suche nach einer neuen Sozialpolitik.',
      ],
    },
    teil3: {
      titleDe: 'Spendenaktion zur Renovierung eines Kindergartens',
      titleAr: 'تنظيم حملة تبرعات لترميم روضة أطفال',
      promptDe:
        'Ihr Partner/Ihre Partnerin und Sie organisieren eine Spendenaktion zur Renovierung des Kindergartens. Gemeinsam könnten Sie ein Programm entwickeln, das die Aufmerksamkeit auf diese Spendenaktion lenkt und die Gemeinschaft einbezieht. Überlegen Sie, wie Sie das Event gestalten wollen: Möchten Sie eine Spendenkampagne online starten, ein lokales Event organisieren oder vielleicht eine Kombination aus beidem? Könnten Sie Flyer, Plakate oder Social-Media-Kampagnen nutzen, um die Menschen auf die Spendenaktion aufmerksam zu machen? Vielleicht könnten Sie einen Tag der offenen Tür im Kindergarten veranstalten, um den Zustand und die Bedürfnisse des Kindergartens zu zeigen und die direkte Interaktion mit den Spendern zu ermöglichen. Denken Sie darüber nach, wie Sie die Menschen dazu motivieren können, zu spenden: Würden Sie beispielsweise eine Tombola, Verkaufsstände oder spezielle Aufführungen für die Kinder organisieren? Das Ziel ist es, eine kreative und inspirierende Spendenaktion zu gestalten, die die Gemeinschaft mobilisiert und zur Renovierung des Kindergartens beiträgt. Gemeinsam können Sie Wege finden, wie die Menschen motiviert werden können, sich zu engagieren und einen Beitrag zu leisten.',
    },
    help: {
      proArguments: [
        {
          de: 'Ein bedingungsloses Grundeinkommen schützt zuverlässig vor Armut und baut enorme Bürokratie ab.',
          ar: 'يحمي الدخل الأساسي غير المشروط من الفقر ويقلص البيروقراطية الإدارية بشكل كبير.',
        },
        {
          de: 'Es gibt Menschen Sicherheit für Weiterbildung, Ehrenamt, Familienpflege oder eine Unternehmensgründung.',
          ar: 'يمنح الناس أماناً للتعليم المستمر أو العمل التطوعي أو رعاية الأسرة أو تأسيس مشروع.',
        },
        {
          de: 'In Zeiten von Automatisierung und KI könnte es eine moderne Antwort auf den Wandel der Arbeitswelt sein.',
          ar: 'في عصر الأتمتة والذكاء الاصطناعي قد يكون استجابة حديثة لتحولات سوق العمل.',
        },
      ],
      contraArguments: [
        {
          de: 'Die Finanzierung erfordert sehr hohe Steuern und birgt das Risiko steigender Preise (Inflation).',
          ar: 'يتطلب تمويله ضرائب مرتفعة جداً وقد يسبب ارتفاعاً في الأسعار وتضخماً.',
        },
        {
          de: 'In unangenehmen, aber gesellschaftlich wichtigen Berufen könnte der Arbeitsanreiz sinken.',
          ar: 'قد يقل الحافز للعمل في بعض المهن الصعبة والضرورية للمجتمع.',
        },
        {
          de: 'Wenn alle Sozialleistungen wegfallen, könnten Menschen mit besonderem Bedarf (z. B. Krankheit, Behinderung) schlechter dastehen.',
          ar: 'إلغاء جميع الإعانات الخاصة قد يضر بالأشخاص ذوي الاحتياجات الخاصة أو الأمراض المزمنة.',
        },
      ],
      opinionPhrases: [
        {
          de: 'Die Idee klingt auf den ersten Blick faszinierend, aber die Finanzierbarkeit bleibt für mich das größte Fragezeichen.',
          ar: 'تبدو الفكرة جذابة للوهلة الأولى، لكن القدرة على التمويل تبقى علامة الاستفهام الأكبر بالنسبة لي.',
        },
        {
          de: 'Ich finde, man sollte das Modell zunächst in regionalen Pilotprojekten testen, bevor man das gesamte Sozialsystem umstellt.',
          ar: 'أرى أنه ينبغي اختبار النموذج في مشاريع تجريبية إقليمية قبل تغيير النظام الاجتماعي بالكامل.',
        },
        {
          de: 'Besonders überzeugend finde ich den Gedanken, dass Ehrenamt und Familienarbeit dadurch mehr Anerkennung erhielten.',
          ar: 'أجد فكرة تقدير العمل التطوعي ورعاية الأسرة من خلال هذا النظام مقنعة جداً.',
        },
      ],
      solutionIdeas: [
        {
          de: 'Wir kombinieren eine Online-Spendenaktion mit einem Tag der offenen Tür im Kindergarten, damit alle den Renovierungsbedarf direkt sehen.',
          ar: 'ندمج حملة تبرع إلكترونية مع يوم مفتوح في الروضة ليرى الجميع الحاجة الفعلية للترميم.',
        },
        {
          de: 'Mit einer Tombola lokaler Geschäfte, einem Kuchenbasar und einem kleinen Kinder-Theaterstück motivieren wir Familien zum Spenden.',
          ar: 'من خلال سحب جوائز بدعم المتاجر المحلية وبازار كعك وعرض مسرحي للأطفال نشجع العائلات على التبرع.',
        },
        {
          de: 'Auf einer Spendenwand zeigen wir transparent den Fortschritt und danken allen Unterstützern öffentlich.',
          ar: 'نعرض على لوحة تبرعات التقدم المحقق بشفافية ونشكر جميع الداعمين علناً.',
        },
      ],
    },
  },
];
